/* Persistent single-tree nursery; illustration helpers live in orchard.js. */
const orchardSaveKey = 'dayi-orchard-tree-v2';
let orchardStorageAvailable = true;
let orchardSaved = null, orchardLegacyCards = [];
try { orchardSaved = JSON.parse(localStorage.getItem(orchardSaveKey)); } catch {}
try { const cards = JSON.parse(localStorage.getItem('dayi-orchard-discoveries-v1')); if (Array.isArray(cards)) orchardLegacyCards = cards; } catch {}
let orchardSession = OrchardLesson.normalize(orchardSaved, orchardLegacyCards);
let orchardCleanup = null;
function orchardText(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function orchardSave() {
  try { localStorage.setItem(orchardSaveKey, JSON.stringify(orchardSession)); orchardStorageAvailable = true; }
  catch { orchardStorageAvailable = false; }
}
function orchardStagePhoto(p, extraClass = '', closeup = false) {
  return `<svg class="og-tree-art ${extraClass}" viewBox="${closeup ? '170 60 450 310' : '0 0 800 650'}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${orchardText(p.name || '小橘树')}：${OrchardLesson.stages[p.stage].name}"><image href="/yi-ke-juzi/assets/orchard-yard.svg" width="800" height="650"/>${orchardTreeArt(p.stage, p.moisture, p.name, extraClass.includes('og-landscape') ? orchardSession.supplies.equipped : {})}</svg>`;
}
function orchardPhotoTile(stage) {
  const p = orchardSession.photos.find(p => p.stage === stage);
  return p ? `<article class="og-photo-tile ${orchardSession.supplies.equipped.frame === 'star-frame' ? 'os-starred' : ''}">${orchardStagePhoto(p)}<div><small>游戏第 ${p.day} 天</small><h3>${OrchardLesson.stages[stage].caption}</h3><p>${orchardText(p.name)} · 成长照片 ${stage + 1}</p></div></article>` : `<article class="og-photo-tile og-photo-pending"><div class="og-photo-empty">${orchardIcon('leaf')}<span>${stage + 1}</span></div><div><small>等待一个新发现</small><h3>${OrchardLesson.stages[stage].caption}</h3><p>新变化出现时，自动留下照片。</p></div></article>`;
}
function orchardFeedback(s) {
  return ({ watered: '水慢慢渗进土里，土色变深了。现在，给小树一点生长的时间。', 'wet-water': '土里还有水，先收好水壶吧。你可以选择“先不浇水”。', waiting: '土壤还湿润，先等等也是合适的照顾。', 'dry-wait': '土壤偏干，你可以补一点水再推进时间；也可以先等等，继续观察变化。', grown: `${OrchardLesson.stages[s.stage].message} 成长照片已放进相册。`, rested: '这一段时间土壤偏干，小芽暂时没有新变化。看看现在的土壤，还可以继续照顾。', steady: '小树在慢慢长，第一片新叶也还在。继续观察，照顾好它吧。' })[s.feedback] || '每次照顾之前，都重新看看土壤。';
}
function orchardPage() { return `<div class="orchard og-growing" data-orchard-root>${orchardContents()}</div>`; }
function orchardContents() {
  const s = orchardSession, info = OrchardLesson.current(s), owned = s.adopted, ready = OrchardLesson.canAdvance(s);
  return `<div class="og-top"><a href="#home" class="og-back">${orchardIcon('arrow-left')}返回橘子铺</a><span class="og-edition">我的橘树 · 成长小院</span><button type="button" class="og-notebook-button" data-og="album">${orchardIcon('book-open')}<span>成长相册</span><b>${s.photos.length}/4</b></button></div>
  <div class="og-heading"><div><p class="og-kicker">一棵属于你的树，一起慢慢长大</p><h1>果园<span>小管家</span><i>新叶篇</i></h1><p class="og-intro">${owned ? `欢迎回来，${orchardText(s.name)}在等你。` : '从第一次见面，到第一片新叶。'}</p></div><div class="og-chapter"><span>${owned ? String(s.day).padStart(2, '0') : '01'}</span><p>${owned ? '游戏里的<br>第 ' + s.day + ' 天' : '领养橘树<br>开始故事'}</p></div></div>
  ${orchardSupplyBar()}
  <div class="og-workspace">
    <section class="og-scene ${s.watered ? 'og-just-watered' : ''}" aria-label="${owned ? orchardText(s.name) + '的成长小院' : '等待领养的橘树'}">
      ${orchardStagePhoto(s, 'og-landscape')}
      <div class="og-weather">${orchardIcon(info.weather.icon)}<span>${info.weather.label}</span></div>
      <div class="og-scene-label"><span>${owned ? orchardText(s.name) + '的小院' : '小橘树，等你来'}</span><small>MY LITTLE ORANGE TREE</small></div>
      <div class="og-tree-message">${!owned ? '给我起个名字吧！' : s.watered ? '喝到水啦，我们慢慢长。' : s.stage === 3 ? '这是我们一起等到的新叶！' : s.stage > 0 ? '你发现枝头的新变化了吗？' : '从今天起，一起长大吧。'}</div>
      ${owned ? `<button type="button" class="og-soil-spot ${s.observed ? 'og-seen' : ''}" data-og="observe" aria-label="观察花盆里的土壤"><span class="og-spot-ring"></span><span class="og-spot-label">${orchardIcon('search')}${s.observed ? '再看看土壤' : '看看土壤'}</span></button><button type="button" class="og-leaf-spot" data-og="leaf">${orchardIcon('search')}看看枝叶</button>` : ''}
      ${s.watered ? '<div class="og-drops" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' : ''}
      <div class="og-garden-sign" aria-hidden="true"><span>${owned ? orchardText(s.name) : '你的专属橘树'}</span></div>
      <div class="og-scene-foot">${orchardIcon('leaf')}${owned ? `${info.stage.name} · 小院中的时间，由你来推进。` : '领养后，成长与照顾记录会保存在这里。'}</div>
      ${s.supplies.equipped.windmill ? `<button type="button" class="os-scene-windmill" data-og="spin-windmill" aria-label="转动小院里的星星风车">${orchardShopArt('windmill')}</button>` : ''}
    </section>
    <section class="og-mission" aria-labelledby="og-mission-title">
    ${!owned ? `<div class="og-adoption"><p class="og-kicker">一段小小的陪伴，从名字开始</p><h2 id="og-mission-title" tabindex="-1">你好，我的小橘树。</h2><p class="og-mission-copy">这棵小树还没有开花结果。给它起个名字，照顾它，等一片新叶慢慢展开。</p><form data-og-form="adopt"><label for="og-tree-name">你想叫它什么？</label><input id="og-tree-name" name="treeName" maxlength="24" placeholder="例如：小橘、阳阳" autocomplete="off"><small>最多 12 个字，留空就叫“小橘”。</small><button type="submit" class="og-primary">领养这棵小橘树${orchardIcon('arrow-right')}</button></form><div class="og-adopt-promise"><span>${orchardIcon('leaf')}观察土壤，再决定怎么照顾</span><span>${orchardIcon('sun')}让游戏时间过去，等待新变化</span><span>${orchardIcon('book-open')}把每次成长，留下照片</span></div><p class="og-local-note">进度保存在当前浏览器。离开小院时，游戏时间会停下来。</p></div>` : `
      <div class="og-mission-top"><span>今天，我来照顾你</span><button type="button" data-og="rename" class="og-rename">修改树名</button></div>
      <ol class="og-progress" aria-label="今天的照顾进度">${['观察', '照顾', '等待'].map((name, i) => { const step = ready ? 2 : s.observed ? 1 : 0; return `<li class="${i < step ? 'og-step-done' : i === step ? 'og-step-active' : ''}" ${i === step ? 'aria-current="step"' : ''}><span>${i < step ? orchardIcon('check') : '0' + (i + 1)}</span>${name}</li>`; }).join('')}</ol>
      ${s.feedback === 'grown' ? `<div class="og-growth-update">${orchardIcon('leaf')}<div><b>${info.stage.name}</b><small>相册里多了一张成长照片</small></div><button type="button" data-og="album">去看看</button></div>` : ''}
      <h2 id="og-mission-title" tabindex="-1">${s.watered ? '水浇好了，慢慢等。' : ready ? '给小树一点时间吧。' : s.observed ? '今天，怎么照顾它？' : '今天的土壤怎么样？'}</h2>
      <p class="og-mission-copy">${info.weather.note}</p>
      <div class="og-evidence ${s.observed ? 'og-evidence-known' : ''}"><span class="og-evidence-icon">${orchardIcon(s.observed ? 'check' : 'search')}</span><div><small>我的观察</small><b>${s.observed ? `土壤${info.soilLabel}` : '还没观察，先去看看'}</b><p>${s.observed ? info.evidence : '点花盆上的“看看土壤”，找到今天的线索。'}</p></div><button type="button" class="og-look-again" data-og="observe" aria-label="观察土壤">${orchardIcon('search')}</button></div>
      <p class="og-choice-caption">${s.watered ? '这一段时间已经浇过水了' : s.observed ? '选一种照顾方式' : '观察之后，就能使用工具'}</p>
      <div class="og-choices"><button type="button" data-og="water" class="og-choice ${s.watered ? 'og-choice-selected' : ''}" ${!s.observed || s.watered ? 'disabled' : ''}>${orchardCanArt()}<b>${s.watered ? '已经浇过水' : '浇一点水'}</b><span>给偏干的土补水</span></button><button type="button" data-og="wait" class="og-choice ${s.care === 'wait' ? 'og-choice-selected' : ''}" ${!s.observed || s.watered ? 'disabled' : ''}><span class="og-wait-art">${orchardIcon('sun')}<span></span>${orchardIcon('leaf')}</span><b>先不浇水</b><span>观察，也耐心等待</span></button></div>
      <div class="og-feedback ${['wet-water', 'dry-wait', 'rested'].includes(s.feedback) ? 'og-feedback-retry' : s.feedback ? 'og-feedback-success' : ''}" role="status" aria-live="polite">${orchardIcon('leaf')}<span>${orchardFeedback(s)}</span></div>
      <button type="button" class="og-primary og-time-button" data-og="advance" ${!ready ? 'disabled' : ''}>让一段游戏时间过去${orchardIcon('arrow-right')}</button>
      <p class="og-time-note">${!ready ? '先观察，再选择照顾方式，就能推进时间。' : '游戏时间已加速，现实中新叶需要更久。'}</p>
    `}
    </section>
  </div>
  ${orchardAdventureBoard()}
  <section class="og-growth-path" aria-label="第一片新叶的成长记录"><div class="og-goal-label"><span>我们的第一个小目标</span><h2>${s.stage === 3 ? '第一片新叶，长出来了！' : '一起养出第一片新叶'}</h2><p>${owned ? '每一个新变化，都值得被记住。' : '领养后，从第一次见面开始记录。'}</p></div><ol>${OrchardLesson.stages.map((stage, i) => `<li class="${owned && i <= s.stage ? 'og-milestone-reached' : ''}"><span>${owned && i <= s.stage ? orchardIcon('check') : i + 1}</span><b>${stage.name}</b></li>`).join('')}</ol><button type="button" data-og="album">${orchardIcon('book-open')}翻开成长相册</button></section>
  <div class="og-bottom-note"><p>${orchardIcon('leaf')}${orchardStorageAvailable ? '树名、成长与照片保存在当前浏览器。' : '当前无法保存：本次可以继续探索，关闭页面后进度可能丢失。'}</p><button type="button" data-og="notebook">我的发现卡 · ${s.cards.length}/3</button></div>
  ${orchardDialogs()}${orchardSupplyDialogs()}`;
}
function orchardDialogs() {
  const s = orchardSession, info = OrchardLesson.current(s);
  const close = (name, label) => `<button type="button" data-og="close" data-close="${name}" aria-label="${label}">${orchardIcon('x')}</button>`;
  return `<dialog class="og-dialog og-observation" data-og-dialog="observe" aria-labelledby="og-observation-title"><div class="og-dialog-top"><span>小小观察站</span>${close('observe', '关闭土壤观察')}</div><div class="og-observation-art">${orchardSoilArt(info.soil === 'wet')}</div><p class="og-kicker">看看颜色，也想象摸一摸</p><h2 id="og-observation-title">土壤${info.soilLabel}</h2><p class="og-observation-description">${info.evidence}</p><div class="og-observation-tip">${orchardIcon('hand')}这是游戏里的观察线索。照顾真实盆栽时，还要结合植物和实际环境判断。</div><button type="button" class="og-primary" data-og="close" data-close="observe">我观察好了，去照顾${orchardIcon('arrow-right')}</button></dialog>
  <dialog class="og-dialog" data-og-dialog="leaf" aria-labelledby="og-leaf-title"><div class="og-dialog-top"><span>把枝头放大看看</span>${close('leaf', '关闭枝叶观察')}</div><div class="og-leaf-closeup">${orchardStagePhoto(s, '', true)}</div><p class="og-kicker">${orchardText(s.name)}的生长发现</p><h2 id="og-leaf-title">${info.stage.name}</h2><p class="og-observation-description">${info.stage.message}</p><p class="og-time-note">叶片帮助植物利用阳光制造生长所需的养分。</p><button type="button" class="og-primary" data-og="close" data-close="leaf">我记住这个样子了</button></dialog>
  <dialog class="og-dialog og-album" data-og-dialog="album" aria-labelledby="og-album-title"><div class="og-dialog-top"><span>我的成长相册 · ${s.photos.length}/4</span>${close('album', '关闭成长相册')}</div><p class="og-kicker">属于我们的小小变化</p><h2 id="og-album-title">${s.adopted ? orchardText(s.name) + '，慢慢长大。' : '第一张照片，等你来。'}</h2><p class="og-album-intro">${s.adopted ? '每个成长阶段自动留影。照片保留拍下时的树名与模样。' : '领养橘树后，会自动拍下第一次见面。'}</p><div class="og-photo-grid">${[0, 1, 2, 3].map(orchardPhotoTile).join('')}</div>${s.history.length ? `<div class="og-care-history"><h3>最近的照顾记录</h3><ol>${s.history.slice().reverse().map(h => `<li><span>游戏第 ${h.day} 天</span><p>土壤${h.soil === 'dry' ? '偏干' : '湿润'} · ${h.care === 'water' ? '浇了一点水' : '选择先等等'}${h.grew ? ' · 发现新变化' : ''}</p></li>`).join('')}</ol></div>` : ''}<button type="button" class="og-primary" data-og="close" data-close="album">回到小院${orchardIcon('arrow-right')}</button></dialog>
  <dialog class="og-dialog og-journal" data-og-dialog="notebook" aria-labelledby="og-journal-title"><div class="og-dialog-top"><span>我的自然发现</span>${close('notebook', '关闭发现卡')}</div><h2 id="og-journal-title">照顾中，发现了……</h2><div class="og-journal-cards">${[{ id: 'dry', title: '偏干时，补一点水', text: '观察到土壤偏干时，可以补充适量的水。', icon: 'droplets' }, { id: 'wet', title: '湿润时，先等等', text: '土壤里还有水，不必重复浇水。', icon: 'leaf' }, { id: 'new-leaf', title: '生长，也需要时间', text: '经过照顾与等待，小芽慢慢展开成新叶。', icon: 'sun' }].map(c => `<article class="og-journal-card ${s.cards.includes(c.id) ? 'og-collected' : ''}">${orchardIcon(s.cards.includes(c.id) ? c.icon : 'search')}<h3>${s.cards.includes(c.id) ? c.title : '等待你的新发现'}</h3><p>${s.cards.includes(c.id) ? c.text : '在照顾与观察中，收集这张发现卡。'}</p></article>`).join('')}</div><button type="button" class="og-primary" data-og="close" data-close="notebook">继续照顾我的树</button></dialog>
  <dialog class="og-dialog" data-og-dialog="rename" aria-labelledby="og-rename-title"><div class="og-dialog-top"><span>小树的名字</span>${close('rename', '关闭修改树名')}</div><h2 id="og-rename-title">给它一个喜欢的名字。</h2><form data-og-form="rename" class="og-name-form"><label for="og-rename-input">树名</label><input id="og-rename-input" name="treeName" maxlength="24" value="${orchardText(s.name)}" autocomplete="off"><small>最多 12 个字。成长照片保留拍下时的名字。</small><button type="submit" class="og-primary">保存树名</button></form></dialog>
  <dialog class="og-dialog og-new-leaf-dialog" data-og-dialog="milestone" aria-labelledby="og-new-leaf-title"><div class="og-dialog-top"><span>我们等到啦</span>${close('milestone', '关闭新叶纪念')}</div><div class="og-leaf-celebration">${orchardStagePhoto(s, '', true)}</div><p class="og-kicker">${orchardText(s.name)}的第一片新叶</p><h2 id="og-new-leaf-title">这一片新绿，属于你们。</h2><p class="og-observation-description">从小芽点，到嫩叶展开。你学会了观察，也给了生长一点时间。</p><p class="og-time-note">纪念照片已自动放进成长相册，还可以回小院继续照顾。</p><button type="button" class="og-primary" data-og="milestone-album">看看我们的成长照片${orchardIcon('book-open')}</button></dialog>`;
}
function unmountOrchard() { if (orchardCleanup) orchardCleanup(); orchardCleanup = null; }
function mountOrchard() {
  unmountOrchard();
  const root = document.querySelector('[data-orchard-root]');
  if (!root) return;
  let returnFocus = null;
  function draw(focus) { root.innerHTML = orchardContents(); if (focus) root.querySelector(focus)?.focus({ preventScroll: true }); }
  function open(name, trigger) { returnFocus = trigger || null; root.querySelector(`[data-og-dialog="${name}"]`).showModal(); }
  function close(name) {
    root.querySelector(`[data-og-dialog="${name}"]`).close();
    if (name === 'observe') {
      root.querySelector(safeCareFocus())?.focus({ preventScroll: true });
      if (window.matchMedia('(max-width: 760px)').matches) root.querySelector('.og-mission').scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  }
  function safeCareFocus() { return orchardSession.watered ? '[data-og="advance"]' : '[data-og="water"]'; }
  function commit(action, value, focus) { orchardSession = OrchardLesson.transition(orchardSession, action, value); orchardSave(); draw(focus); }
  function click(event) {
    const b = event.target.closest('[data-og]'); if (!b || b.disabled) return;
    if (handleOrchardSupplyClick(event, { root, open, close, commit, draw })) return;
    const action = b.dataset.og;
    if (action === 'observe' && orchardSession.adopted) { commit('observe'); open('observe'); }
    else if (action === 'leaf') { commit('inspect-leaf'); open('leaf', root.querySelector('[data-og="leaf"]')); }
    else if (['album', 'notebook', 'rename'].includes(action)) open(action, b);
    else if (action === 'close') close(b.dataset.close);
    else if (action === 'milestone-album') { close('milestone'); open('album', root.querySelector('.og-notebook-button')); }
    else if (action === 'water' || action === 'wait') { commit(action, undefined, action === 'water' && OrchardLesson.soil(orchardSession) === 'dry' || action === 'wait' ? '[data-og="advance"]' : '[data-og="wait"]'); }
    else if (action === 'advance') {
      const beforeStage = orchardSession.stage;
      commit('advance', undefined, '#og-mission-title');
      if (window.matchMedia('(max-width: 760px)').matches) root.querySelector('.og-scene').scrollIntoView({ block: 'start', behavior: 'instant' });
      if (beforeStage < 3 && orchardSession.stage === 3) open('milestone', root.querySelector('[data-og="observe"]'));
    }
  }
  function submit(event) {
    const f = event.target.closest('[data-og-form]'); if (!f) return; event.preventDefault();
    const action = f.dataset.ogForm;
    if (!['adopt', 'rename'].includes(action)) return;
    commit(action, f.elements.treeName.value, '#og-mission-title');
    if (action === 'adopt') root.querySelector('.og-scene').scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function cancel(event) { if (!event.target.matches('[data-og-dialog]')) return; event.preventDefault(); close(event.target.dataset.ogDialog); }
  root.addEventListener('click', click); root.addEventListener('submit', submit); root.addEventListener('cancel', cancel, true);
  const stopSupplyGestures = attachOrchardSupplyGestures(root);
  orchardCleanup = () => { stopSupplyGestures(); root.querySelectorAll('dialog[open]').forEach(d => d.close()); root.removeEventListener('click', click); root.removeEventListener('submit', submit); root.removeEventListener('cancel', cancel, true); };
}
