/* Accelerated, turn-based learning model; values are game units, not gardening thresholds. */
(function (root, factory) {
  const api = factory(typeof module === 'object' && module.exports ? require('./orchard-rewards') : root.OrchardRewards);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.OrchardLesson = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Rewards) {
  const weather = [
    { id: 'sun', label: '晴朗，有微风', icon: 'sun', loss: 24, rain: 0, note: '晴天时，土壤中的水会逐渐减少。' },
    { id: 'cloud', label: '云朵遮住了太阳', icon: 'cloud-sun', loss: 12, rain: 0, note: '今天多云，土壤里的水减少得慢一些。' },
    { id: 'rain', label: '下过一阵小雨', icon: 'cloud-sun', loss: 6, rain: 24, note: '小雨给露天花盆补充了一些水。' },
    { id: 'breeze', label: '雨停了，阳光回来', icon: 'sun', loss: 24, rain: 0, note: '虽然天晴了，土壤也可能还湿着，先观察。' }
  ];
  const stages = [
    { name: '在小院安家', caption: '我们第一次见面', message: '认识一下，这是你的专属小橘树。' },
    { name: '冒出小芽点', caption: '枝头的小芽点', message: '枝头冒出了一个嫩嫩的小芽点。' },
    { name: '嫩叶慢慢展开', caption: '嫩叶正在舒展', message: '小芽正在舒展，新叶露出了一点轮廓。' },
    { name: '第一片新叶', caption: '我们的第一片新叶', message: '第一片新叶展开了，留下这份成长的纪念吧。' }
  ];
  const cardIds = ['dry', 'wet', 'new-leaf'];
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const integer = (n, fallback, min, max) => Number.isInteger(n) ? clamp(n, min, max) : fallback;
  function cleanName(value) { return Array.from(typeof value === 'string' ? value.replace(/[\u0000-\u001F\u007F]/g, '').trim() : '').slice(0, 12).join('') || '小橘'; }
  function initial(cards = []) { return { version: 2, adopted: false, name: '', day: 1, weather: 0, moisture: 32, stage: 0, observed: false, watered: false, care: '', feedback: '', cards: cardIds.filter(id => cards.includes(id)), photos: [], history: [], supplies: Rewards.initial() }; }
  function soil(s) { return s.moisture < 45 ? 'dry' : 'wet'; }
  function current(s) { return { weather: weather[s.weather], stage: stages[s.stage], soil: soil(s), soilLabel: soil(s) === 'dry' ? '偏干' : '湿润', evidence: soil(s) === 'dry' ? '土有些松散，摸起来偏干。' : '土湿湿的，手指上粘了一点湿土。' }; }
  function photo(s) { return { stage: s.stage, day: s.day, name: s.name, weather: s.weather, moisture: s.moisture }; }
  function withCard(s, id) { return s.cards.includes(id) ? s.cards : [...s.cards, id]; }
  function canAdvance(s) { return s.adopted && s.observed && ['water', 'wait'].includes(s.care); }
  function normalize(raw, legacyCards = []) {
    const empty = initial(Array.isArray(legacyCards) ? legacyCards : []);
    if (!raw || raw.version !== 2 || raw.adopted !== true) return empty;
    const day = integer(raw.day, 1, 1, 99999), stage = integer(raw.stage, 0, 0, Math.min(3, day - 1));
    const s = { ...empty, adopted: true, name: cleanName(raw.name), day, weather: (day - 1) % weather.length, moisture: integer(raw.moisture, 32, 0, 88), stage,
      observed: raw.observed === true, watered: raw.watered === true,
      cards: cardIds.filter(id => Array.isArray(raw.cards) && raw.cards.includes(id)),
      feedback: ['watered', 'wet-water', 'waiting', 'dry-wait', 'grown', 'rested', 'steady'].includes(raw.feedback) ? raw.feedback : '' };
    s.care = s.observed && ['water', 'wait'].includes(raw.care) ? raw.care : '';
    if (!s.observed) s.watered = false;
    if (s.watered) s.care = 'water';
    if (s.stage === 3) s.cards = withCard(s, 'new-leaf');
    const photos = Array.isArray(raw.photos) ? raw.photos : [];
    s.photos = Array.from({ length: stage + 1 }, (_, n) => {
      const p = photos.find(p => p && p.stage === n && Number.isInteger(p.day) && p.day >= 1 && p.day <= day);
      return p ? { stage: n, day: p.day, name: cleanName(p.name), weather: (p.day - 1) % weather.length, moisture: integer(p.moisture, 50, 0, 88) } : { ...photo(s), stage: n, day: n === 0 ? 1 : day };
    });
    s.history = (Array.isArray(raw.history) ? raw.history : []).filter(h => h && Number.isInteger(h.day) && h.day >= 1 && h.day < day && ['water', 'wait'].includes(h.care) && ['dry', 'wet'].includes(h.soil)).slice(-12).map(h => ({ day: h.day, care: h.care, soil: h.soil, grew: h.grew === true }));
    s.supplies = Rewards.normalize(raw.supplies, s);
    return s;
  }
  function growTransition(s, action, value) {
    if (action === 'adopt' && !s.adopted) {
      const next = { ...s, adopted: true, name: cleanName(value) };
      return { ...next, photos: [photo(next)] };
    }
    if (!s.adopted) return s;
    if (action === 'rename') return { ...s, name: cleanName(value) };
    if (action === 'observe') return { ...s, observed: true };
    if (action === 'water') {
      if (!s.observed || s.watered) return s;
      if (soil(s) === 'wet') return { ...s, feedback: 'wet-water' };
      return { ...s, moisture: clamp(s.moisture + 32, 55, 88), watered: true, care: 'water', feedback: 'watered', cards: withCard(s, 'dry') };
    }
    if (action === 'wait') {
      if (!s.observed || s.watered) return s;
      return { ...s, care: 'wait', feedback: soil(s) === 'dry' ? 'dry-wait' : 'waiting', cards: soil(s) === 'wet' ? withCard(s, 'wet') : s.cards };
    }
    if (action === 'advance' && canAdvance(s) && s.day < 99999) {
      const comfortable = s.moisture >= 45, stage = comfortable ? Math.min(3, s.stage + 1) : s.stage;
      const nextWeather = s.day % weather.length, w = weather[nextWeather];
      const next = { ...s, day: s.day + 1, weather: nextWeather, moisture: clamp(s.moisture - w.loss + w.rain, 0, 88), stage,
        observed: false, watered: false, care: '', feedback: stage > s.stage ? 'grown' : comfortable ? 'steady' : 'rested',
        history: [...s.history, { day: s.day, care: s.care, soil: s.watered ? 'dry' : soil(s), grew: stage > s.stage }].slice(-12) };
      if (stage > s.stage) next.photos = [...s.photos, photo(next)];
      if (stage === 3) next.cards = withCard(next, 'new-leaf');
      return next;
    }
    return s;
  }
  function transition(s, action, value) {
    let next = growTransition(s, action, value);
    if (next === s) next = Rewards.transition(s, action, value);
    if (next.adopted && action === 'observe') next = Rewards.mark(next, 'soil');
    if (next.adopted && (action === 'water' && next.watered || action === 'wait' && next.moisture >= 45)) next = Rewards.mark(next, 'care');
    return next;
  }
  return { initial, normalize, transition, current, soil, canAdvance, cleanName, weather, stages, cardIds };
});
