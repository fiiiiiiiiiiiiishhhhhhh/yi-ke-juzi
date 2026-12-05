/* Role-based Mandarin speech for the orchard game. No voice data enters the save. */
(function (host, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else host.OrchardVoice = api;
})(typeof window === 'object' ? window : globalThis, function () {
  'use strict';
  const profiles = {
    yangguang: { rate: 1.02, pitch: 1.08, names: [/huihui|晓伊|xiaoyi|慧慧/i, /xiaoxiao|晓晓|tingting|婷婷|meijia|美嘉/i] },
    xiaoya: { rate: 1.1, pitch: 1.36, names: [/yaoyao|瑶瑶|晓晓|xiaoxiao/i, /tingting|婷婷|meijia|美嘉|huihui|慧慧/i] },
    lin: { rate: .88, pitch: .82, names: [/kangkang|康康|yunxi|云希|yunjian|云健|yunyang|云扬/i, /liangliang|亮亮|yunfeng|云枫|zhiwei|志伟/i] }
  };

  function chineseRank(voice) {
    const lang = String(voice.lang || '').toLowerCase().replace(/_/g, '-');
    if (/cantonese|粤语|廣東話/i.test(voice.name || '')) return 0;
    if (/^zh($|-cn\b|-sg\b|-hans\b)|^cmn\b/.test(lang)) return 2;
    return /^zh(-tw\b|-hant\b)/.test(lang) ? 1 : 0;
  }

  function assignVoices(voices) {
    const candidates = voices.filter(v => chineseRank(v)).slice().sort((a, b) =>
      chineseRank(b) - chineseRank(a) || String(a.voiceURI || a.name).localeCompare(String(b.voiceURI || b.name)));
    // Reserve the teacher's male voice first; use different voices when available.
    const used = new Set(), result = {};
    for (const who of ['lin', 'xiaoya', 'yangguang']) {
      const available = candidates.filter(v => !used.has(v.voiceURI || v.name));
      const pool = available.length ? available : candidates;
      let chosen = null;
      for (const pattern of profiles[who].names) {
        chosen = pool.find(v => pattern.test(v.name));
        if (chosen) break;
      }
      result[who] = chosen || pool[0] || null;
      if (result[who]) used.add(result[who].voiceURI || result[who].name);
    }
    return result;
  }

  function create(options = {}) {
    const env = options.env || (typeof window === 'object' ? window : {});
    const synth = env.speechSynthesis, Utterance = env.SpeechSynthesisUtterance;
    const doc = options.document || env.document;
    const activity = options.onActivity || function () {};
    let disposed = false, current = null, key = '', timer = null, utterance = null;
    let voices = synth && synth.getVoices ? synth.getVoices() : [];
    let assigned = assignVoices(voices);

    function stop() {
      clearTimeout(timer); timer = null;
      const previous = utterance; utterance = null;
      if (previous) { previous.onend = null; previous.onerror = null; }
      if (synth && (previous || synth.pending || synth.speaking)) synth.cancel();
      activity(false);
    }

    function play() {
      clearTimeout(timer); timer = null;
      if (disposed || !current || (doc && doc.hidden) || !synth || !Utterance) return;
      const profile = profiles[current.who] || profiles.yangguang;
      const voice = assigned[current.who] || assigned.yangguang;
      const next = new Utterance(current.text);
      next.lang = voice ? voice.lang : 'zh-CN';
      if (voice) next.voice = voice;
      next.rate = profile.rate;
      next.pitch = profile.pitch;
      next.volume = 1;
      const finished = function () {
        if (utterance !== next) return;
        utterance = null;
        activity(false);
      };
      next.onend = finished; next.onerror = finished;
      utterance = next;
      activity(true);
      try { synth.speak(next); } catch (_) { finished(); }
    }

    function refreshVoices() {
      if (disposed || !synth) return;
      voices = synth.getVoices();
      assigned = assignVoices(voices);
      // Only start a pending line. A late voice-list event must not interrupt speech.
      if (timer !== null && voices.length) play();
    }

    function update(line, enabled) {
      if (disposed) return;
      const next = enabled && line && line.text && !(doc && doc.hidden) ? line : null;
      const nextKey = next ? (next.who || 'yangguang') + ':' + next.text : '';
      if (key === nextKey) return;
      stop(); key = nextKey; current = next;
      if (!next || !synth || !Utterance) return;
      refreshVoices();
      // Some browsers expose their voice list asynchronously on first use.
      if (!voices.length) timer = setTimeout(play, 350);
      else play();
    }

    function visibility() {
      if (doc.hidden) { stop(); current = null; key = ''; }
    }
    if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', refreshVoices);
    if (doc && doc.addEventListener) doc.addEventListener('visibilitychange', visibility);
    return {
      update,
      destroy() {
        disposed = true; current = null; key = ''; stop();
        if (synth && synth.removeEventListener) synth.removeEventListener('voiceschanged', refreshVoices);
        if (doc && doc.removeEventListener) doc.removeEventListener('visibilitychange', visibility);
      }
    };
  }
  return { create, assignVoices };
});
