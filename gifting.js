// The mascot helps choose a purpose, write a greeting, and read actual local order state.
let lastPurposeRoute = '';
function pickPurpose(purpose) {
  state.intent = purpose === 'gift' ? 'gift' : 'self';
  state.giftDraft = Object.assign({message:'',from:''}, state.giftDraft, {enabled:state.intent==='gift'});
  save();
  filter = state.intent === 'gift' ? '心意礼赠' : '日常分享';
  search = '';
  go('shop/' + state.intent);
}
function giftForm() {
  const draft = state.giftDraft || {enabled:state.intent==='gift',message:'',from:''};
  return `<section class="gift-station"><div class="gift-heading"><span class="ip-portrait"><img src="/yi-ke-juzi/assets/girl-with-card.png" alt="递出心意卡的橘子姑娘"></span><div><div class="eyebrow">03 / 留一份心意</div><h3>橘子替你问候，卡片替你说话。</h3></div></div><label class="gift-toggle"><input type="checkbox" name="giftEnabled" ${draft.enabled?'checked':''}> 为这箱橘子写一张心意卡（选填）</label><p class="muted gift-help">自己吃可以跳过。当前仅保存卡片内容，实物卡片服务待确认。</p><a class="text-link" href="#family/gift/checkout">和孩子一起写一句，返回时保留这份订单 →</a><div id="gift-fields" ${draft.enabled?'':'hidden'}>${greetingSuggestions()}<div class="form-grid"><label class="full">想说的话<textarea class="input" name="giftMessage" maxlength="120" rows="3" placeholder="愿你每天，都有一点甜。">${esc(draft.message)}</textarea></label><label>落款<input class="input" name="giftFrom" maxlength="30" placeholder="如：惦记你的朋友" value="${esc(draft.from)}"></label></div><div class="greeting-preview"><div class="eyebrow">一份橘子的心意</div><p id="gift-preview-message">${esc(draft.message||'愿你每天，都有一点甜。')}</p><small id="gift-preview-from">${esc(draft.from||'来自惦记你的人')}</small><span>邑颗橘子 · 从大邑出发</span></div></div></section>`;
}
function greetingCard(order) {
  if (!order.giftCard) return '';
  return `<article class="box saved-greeting"><div class="eyebrow">随订单记下的心意</div><h3>这一箱里，还有一句话。</h3><p>${esc(order.giftCard.message)}</p>${order.giftCard.from?`<small>—— ${esc(order.giftCard.from)}</small>`:''}<div class="muted asset-note">已保存的模拟卡片内容 · 实物卡片服务待确认</div></article>`;
}
function mascotStatus(order) {
  const messages = {'待处理':['心意已记下，等待处理。','订单已保存，尚未模拟发货。'], '已发货':['这份心意，已标记寄出。','工作台已填写模拟物流，请在订单中查看。'], '已完成':['这份心意，已经抵达。','你已确认模拟收货，谢谢这一次分享。'], '已取消':['这次先放下，下次再相逢。','模拟订单已取消，库存已恢复。']};
  const text = messages[order.status] || ['正在查看这份心意。','请以订单状态为准。'];
  return `<div class="mascot-status"><span class="ip-portrait"><img src="/yi-ke-juzi/assets/girl-with-box.png" alt="抱着橘子箱和心意卡的橘子姑娘"></span><div><span class="badge">${esc(order.status)} · 模拟订单</span><h2>${text[0]}</h2><p class="muted">${text[1]}</p><small>${esc(order.id)}</small></div></div>`;
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-purpose]');
  if (button) pickPurpose(button.dataset.purpose);
});
document.addEventListener('input', event => {
  if(!['giftEnabled','giftMessage','giftFrom'].includes(event.target.name)) return;
  const form = document.getElementById('checkout-form');
  if(!form) return;
  const draft = {enabled:form.elements.giftEnabled.checked,message:form.elements.giftMessage.value,from:form.elements.giftFrom.value};
  state.giftDraft = draft;
  save();
  document.getElementById('gift-fields').hidden = !draft.enabled;
  document.getElementById('gift-preview-message').textContent = draft.message || '愿你每天，都有一点甜。';
  document.getElementById('gift-preview-from').textContent = draft.from || '来自惦记你的人';
});
