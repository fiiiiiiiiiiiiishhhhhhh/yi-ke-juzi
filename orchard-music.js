/* Original local score. One loop per mounted game; audio never enters the save. */
(function () {
  'use strict';
  const KEY = 'dayi-orchard-music-enabled-v1';
  let current = null;

  function mount(root) {
    // The app owns one music session across every game route.
    if (current && current.root === root) { current.update(); return; }
    unmount();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const session = { root, enabled: true, unlocked: false, disposed: false,
      context: null, gain: null, source: null, buffer: null, loading: null,
      offset: 0, started: 0, error: false, dialogue: false, abort: new AbortController() };
    current = session;
    try { session.enabled = localStorage.getItem(KEY) !== 'false'; } catch (_) {}

    function update() {
      const button = root.querySelector('[data-orchard-music]');
      if (!button) return;
      button.disabled = !AudioContext;
      button.textContent = !AudioContext ? '音乐不可用' : session.error ? '♫ 重试音乐' :
        session.source ? '♫ 音乐开' : session.enabled ? '♫ 点开音乐' : '♫ 音乐关';
      button.setAttribute('data-playback', session.source ? 'playing' : session.enabled ? 'waiting' : 'off');
      button.setAttribute('aria-pressed', String(session.enabled && !session.error && !!AudioContext));
      button.setAttribute('aria-label', session.error ? '音乐加载失败，点击重试' :
        session.source ? '关闭背景音乐：橘园晴日' : '开启背景音乐：橘园晴日');
    }

    function stop() {
      if (!session.source) return;
      session.offset = (session.offset + session.context.currentTime - session.started) % session.buffer.duration;
      session.source.stop();
      session.source.disconnect();
      session.source = null;
    }

    function volume() {
      if (!session.gain) return;
      const param = session.gain.gain;
      param.cancelScheduledValues(session.context.currentTime);
      param.setTargetAtTime(session.dialogue ? .16 : .45, session.context.currentTime, .18);
    }

    async function load() {
      if (session.buffer) return session.buffer;
      if (!session.loading) session.loading = (async () => {
        for (const ext of ['ogg', 'mp3']) {
          try {
            const response = await fetch('/yi-ke-juzi/assets/audio/orchard-sunny-day.' + ext, { signal: session.abort.signal });
            if (!response.ok) throw new Error('Audio HTTP ' + response.status);
            return await session.context.decodeAudioData(await response.arrayBuffer());
          } catch (error) {
            if (session.disposed || ext === 'mp3') throw error;
          }
        }
      })();
      try { session.buffer = await session.loading; return session.buffer; }
      catch (error) { session.loading = null; throw error; }
    }

    async function play() {
      if (session.disposed || !session.enabled || !session.unlocked || document.hidden || !AudioContext) return;
      try {
        if (!session.context) {
          session.context = new AudioContext();
          session.gain = session.context.createGain();
          session.gain.gain.value = 0;
          session.gain.connect(session.context.destination);
        }
        // Resume directly in the gesture, before waiting for the audio download.
        await session.context.resume();
        const buffer = await load();
        if (session.disposed || !session.enabled || document.hidden || session.source) return;
        const source = session.context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(session.gain);
        session.source = source;
        session.started = session.context.currentTime;
        source.start(0, session.offset);
        session.error = false;
        volume();
        update();
      } catch (_) {
        if (!session.disposed) { session.error = true; update(); }
      }
    }

    function gesture(event) {
      if (event.target.closest('[data-orchard-music]')) return;
      session.unlocked = true;
      void play();
    }

    function click(event) {
      if (!event.target.closest('[data-orchard-music]')) return;
      event.preventDefault();
      session.unlocked = true;
      session.enabled = session.error || session.enabled && !session.source ? true : !session.enabled;
      session.error = false;
      try { localStorage.setItem(KEY, String(session.enabled)); } catch (_) {}
      if (session.enabled) void play(); else stop();
      update();
    }

    function visibility() { if (document.hidden) stop(); else void play(); }
    function key(event) { if (event.key === 'Enter' || event.key === ' ') gesture(event); }
    root.addEventListener('pointerdown', gesture);
    root.addEventListener('keydown', key);
    root.addEventListener('click', click);
    document.addEventListener('visibilitychange', visibility);
    session.update = update;
    session.volume = volume;
    session.destroy = function () {
      session.disposed = true;
      session.abort.abort();
      stop();
      root.removeEventListener('pointerdown', gesture);
      root.removeEventListener('keydown', key);
      root.removeEventListener('click', click);
      document.removeEventListener('visibilitychange', visibility);
      if (session.context) void session.context.close().catch(() => {});
    };
    update();
  }

  function unmount() { if (current) current.destroy(); current = null; }
  function update(dialogue) {
    if (!current) return;
    current.dialogue = !!dialogue;
    current.volume();
    current.update();
  }
  function refresh() { if (current) current.update(); }
  window.OrchardMusic = { mount, unmount, update, refresh };
})();
