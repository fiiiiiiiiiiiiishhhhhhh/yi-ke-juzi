/* Finite discovery rewards: no clock, random drops, consumable essentials or repeat-click income. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.OrchardRewards = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const shop = [
    { id: 'leaf-pot', name: '叶纹花盆', price: 18, slot: 'pot', description: '把花盆换成叶绿色，添上小叶纹。' },
    { id: 'orange-sign', name: '橘瓣门牌', price: 16, slot: 'sign', description: '小树的名字，挂在一瓣橘子上。' },
    { id: 'windmill', name: '星星风车', price: 26, slot: 'windmill', description: '放在小院里，点一点就能转动。' },
    { id: 'picnic', name: '格子野餐垫', price: 30, slot: 'picnic', description: '在树旁铺一个属于你的分享角。' },
    { id: 'star-frame', name: '星光相册贴纸', price: 12, slot: 'frame', description: '给成长相册加上手绘星光边框。' }
  ];
  const chapters = [
    { id: 'drain', name: '水壶今天休息', description: '找出积水的原因，把排水口疏通。', tool: '叶片小铲', reward: 15, fragment: '水滴镜片' },
    { id: 'light', name: '叶片的小厨房', description: '打开阳光窗，找齐叶片制造养分的条件。', tool: '口袋观察镜', reward: 20, fragment: '叶脉镜片' },
    { id: 'scent', name: '香味的小口袋', description: '比较果皮与果肉，找到藏着精油的腺体。', tool: '口袋观察镜', reward: 25, fragment: '橘香镜片' }
  ];
  const quests = [
    { id: 'welcome', name: '第一次见面', hint: '领养并给橘树起名。', coins: 12, done: s => s.adopted },
    { id: 'soil', name: '先看看土壤', hint: '用观察镜查看一次土壤。', coins: 6, done: s => s.supplies.seen.includes('soil') },
    { id: 'leaf', name: '枝头也有秘密', hint: '打开一次枝叶观察。', coins: 6, done: s => s.supplies.seen.includes('leaf') },
    { id: 'care', name: '合适的照顾', hint: '补水，或在湿土时选择等待。', coins: 8, done: s => s.supplies.seen.includes('care') || s.watered || s.care === 'wait' && s.moisture >= 45 || s.history.some(h => h.care === 'water' || h.soil === 'wet') },
    { id: 'bud', name: '小芽点出现了', hint: '照顾并等待第一个小芽点。', coins: 10, done: s => s.stage >= 1 },
    { id: 'unfold', name: '嫩叶在舒展', hint: '继续观察，让嫩叶慢慢展开。', coins: 12, done: s => s.stage >= 2 },
    { id: 'new-leaf', name: '我们的第一片新叶', hint: '完成新叶篇的成长目标。', coins: 20, done: s => s.stage >= 3 },
    { id: 'rain', name: '记下一场小雨', hint: '下过小雨时，查看晴雨记录。', coins: 8, done: s => s.supplies.seen.includes('rain') },
    ...chapters.map(c => ({ id: c.id, name: c.name, hint: c.description, coins: c.reward, done: s => s.supplies.solved.includes(c.id) })),
    { id: 'mirror', name: '观察镜修好啦', hint: '集齐三枚镜片，在背包里修复观察镜。', coins: 10, done: s => s.supplies.assembled }
  ];
  function initial() { return { seen: [], solved: [], claimed: [], owned: [], equipped: { pot: 'default', sign: 'default', windmill: false, picnic: false, frame: 'default' }, assembled: false, play: { drain: { inspected: false, cleared: false }, light: { open: false, water: false, air: false }, scent: { area: '', zoomed: false, released: false } } }; }
  function balance(s) { return quests.filter(q => s.supplies.claimed.includes(q.id)).reduce((n, q) => n + q.coins, 0) - shop.filter(p => s.supplies.owned.includes(p.id)).reduce((n, p) => n + p.price, 0); }
  function ready(s) { return quests.filter(q => s.adopted && q.done(s) && !s.supplies.claimed.includes(q.id)); }
  function unlocked(s, chapter) { return s.adopted && (chapter === 'drain' || chapter === 'light' && s.supplies.solved.includes('drain') || chapter === 'scent' && s.supplies.solved.includes('light')); }
  function tools(s) {
    return [
      { id: 'mirror', name: '口袋观察镜', description: '查看土壤和枝叶，随时找线索。', unlocked: s.adopted, action: 'observe', icon: 'search' },
      { id: 'camera', name: '成长相机', description: '翻看小树每个阶段的留影。', unlocked: s.adopted, action: 'album', icon: 'book-open' },
      { id: 'trowel', name: '叶片小铲', description: '在微观关卡里移开堵住出口的落叶。', unlocked: s.adopted, action: 'chapter', chapter: 'drain', icon: 'hand' },
      { id: 'compare', name: '双窗对比镜', description: '并排比较偏干与湿润的土壤。', unlocked: s.supplies.seen.includes('soil') && s.supplies.seen.includes('leaf'), action: 'compare', icon: 'droplets', condition: '观察一次土壤和枝叶' },
      { id: 'veins', name: '叶脉透镜', description: '打开叶片示意，看看水怎样送到叶片。', unlocked: s.stage >= 1, action: 'veins', icon: 'leaf', condition: '等到第一个小芽点' },
      { id: 'weather', name: '晴雨记录板', description: '记录天气，也对照最近的照顾选择。', unlocked: s.adopted, action: 'weather', icon: 'cloud-sun' },
      { id: 'repaired', name: '完整观察镜', description: '三枚镜片拼好，微观观察台永久开放。', unlocked: s.supplies.assembled, action: 'expeditions', icon: 'sun', condition: '完成三段微观探索并修复' }
    ];
  }
  function normalize(raw, s) {
    const n = initial();
    if (!raw || typeof raw !== 'object') return n;
    n.seen = [...new Set((Array.isArray(raw.seen) ? raw.seen : []).filter(id => ['soil', 'leaf', 'rain', 'care'].includes(id)))];
    const solved = Array.isArray(raw.solved) ? raw.solved : [];
    if (solved.includes('drain')) n.solved.push('drain');
    if (n.solved.includes('drain') && solved.includes('light')) n.solved.push('light');
    if (n.solved.includes('light') && solved.includes('scent')) n.solved.push('scent');
    n.assembled = n.solved.length === 3 && raw.assembled === true;
    const p = raw.play || {}, d = p.drain || {}, l = p.light || {}, a = p.scent || {};
    n.play.drain = { inspected: d.inspected === true, cleared: d.inspected === true && d.cleared === true };
    n.play.light = { open: l.open === true, water: l.water === true, air: l.air === true };
    n.play.scent = { area: ['peel', 'pulp', 'pith'].includes(a.area) ? a.area : '', zoomed: a.area === 'peel' && a.zoomed === true, released: a.area === 'peel' && a.zoomed === true && a.released === true };
    const state = { ...s, supplies: n };
    n.claimed = [...new Set((Array.isArray(raw.claimed) ? raw.claimed : []).filter(id => s.adopted && quests.some(q => q.id === id && q.done(state))))];
    let coins = balance(state);
    for (const id of Array.isArray(raw.owned) ? raw.owned : []) {
      const item = shop.find(p => p.id === id);
      if (item && !n.owned.includes(id) && coins >= item.price) { n.owned.push(id); coins -= item.price; }
    }
    const e = raw.equipped || {};
    n.equipped.pot = e.pot === 'leaf-pot' && n.owned.includes('leaf-pot') ? 'leaf-pot' : 'default';
    n.equipped.sign = e.sign === 'orange-sign' && n.owned.includes('orange-sign') ? 'orange-sign' : 'default';
    n.equipped.windmill = e.windmill === true && n.owned.includes('windmill');
    n.equipped.picnic = e.picnic === true && n.owned.includes('picnic');
    n.equipped.frame = e.frame === 'star-frame' && n.owned.includes('star-frame') ? 'star-frame' : 'default';
    return n;
  }
  function mark(s, id) { return s.supplies.seen.includes(id) ? s : { ...s, supplies: { ...s.supplies, seen: [...s.supplies.seen, id] } }; }
  function transition(s, action, value) {
    if (!s.adopted) return s;
    const u = s.supplies;
    if (action === 'inspect-leaf') return mark(s, 'leaf');
    if (action === 'inspect-weather') return s.weather === 2 ? mark(s, 'rain') : s;
    if (action === 'claim') {
      const quest = quests.find(q => q.id === value);
      return !quest || !quest.done(s) || u.claimed.includes(value) ? s : { ...s, supplies: { ...u, seen: value === 'care' && !u.seen.includes('care') ? [...u.seen, 'care'] : u.seen, claimed: [...u.claimed, value] } };
    }
    if (action === 'buy') {
      const item = shop.find(p => p.id === value);
      if (!item || u.owned.includes(value) || balance(s) < item.price) return s;
      const equipped = { ...u.equipped, [item.slot]: ['windmill', 'picnic'].includes(item.slot) ? true : value };
      return { ...s, supplies: { ...u, owned: [...u.owned, value], equipped } };
    }
    if (action === 'equip') {
      const item = shop.find(p => p.id === value); if (!item || !u.owned.includes(value)) return s;
      const old = u.equipped[item.slot], next = ['windmill', 'picnic'].includes(item.slot) ? !old : old === value ? 'default' : value;
      return { ...s, supplies: { ...u, equipped: { ...u.equipped, [item.slot]: next } } };
    }
    if (action === 'assemble') return u.solved.length !== 3 || u.assembled ? s : { ...s, supplies: { ...u, assembled: true } };
    const play = { drain: { ...u.play.drain }, light: { ...u.play.light }, scent: { ...u.play.scent } };
    let completed = '';
    if (action === 'drain-inspect' && unlocked(s, 'drain')) play.drain.inspected = true;
    else if (action === 'drain-clear' && unlocked(s, 'drain') && play.drain.inspected) { play.drain.cleared = true; completed = 'drain'; }
    else if (action === 'light-cover' && unlocked(s, 'light')) play.light.open = !play.light.open;
    else if (action === 'light-input' && unlocked(s, 'light') && ['water', 'air'].includes(value)) play.light[value] = !play.light[value];
    else if (action === 'scent-area' && unlocked(s, 'scent') && ['peel', 'pulp', 'pith'].includes(value)) play.scent = { area: value, zoomed: false, released: false };
    else if (action === 'scent-zoom' && unlocked(s, 'scent') && play.scent.area === 'peel') play.scent.zoomed = true;
    else if (action === 'scent-press' && unlocked(s, 'scent') && play.scent.zoomed) { play.scent.released = true; completed = 'scent'; }
    else if (action === 'chapter-reset' && unlocked(s, value)) play[value] = initial().play[value];
    else return s;
    if (['light-cover', 'light-input'].includes(action) && unlocked(s, 'light') && play.light.open && play.light.water && play.light.air) completed = 'light';
    return { ...s, supplies: { ...u, play, solved: completed && !u.solved.includes(completed) ? [...u.solved, completed] : u.solved } };
  }
  return { shop, chapters, quests, initial, balance, ready, unlocked, tools, normalize, transition, mark };
});
