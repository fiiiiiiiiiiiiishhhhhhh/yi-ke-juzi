function cartCompanion(items) {
  const count=items.reduce((sum,item)=>sum+item.quantity,0);
  const gift=state.giftDraft?.enabled || false;
  const unavailable=items.some(item=>!item.active || item.quantity>item.stock);
  return `<section class="bag-companion"><span class="ip-portrait"><img src="/yi-ke-juzi/assets/girl-with-box.png" alt="帮你挑橘子的姑娘"></span><div><span class="eyebrow">姑娘帮你记着</span><h3>${unavailable?'先确认这箱橘子还可选。':`已挑好 ${count} 箱橘子。`}</h3><p>${unavailable?'有商品下架或数量超出库存，请先调整购物袋。':gift?'下一步选好地址，再写一句问候。':'下一步填好地址，把橘香寄到你身边。'}</p></div></section><div class="bag-purpose" role="group" aria-label="这次购买用途"><button data-bag-purpose="self" aria-pressed="${!gift}" class="${!gift?'selected':''}">自己吃</button><button data-bag-purpose="gift" aria-pressed="${gift}" class="${gift?'selected':''}">送给人 · 写心意卡</button></div>`;
}
function ownerPanel() {
  const statuses=['待处理','已发货','已完成'];
  return `<section class="owner-panel"><div class="owner-greeting"><span class="ip-portrait"><img src="/yi-ke-juzi/assets/girl-with-box.png" alt="橘子铺的姑娘"></span><div><div class="eyebrow">阳光一号的小铺</div><h2>每一份惦记，都在这里。</h2><a href="#story">认识橘子铺 ›</a></div></div><div class="owner-order-shortcuts" role="group" aria-label="订单状态快捷入口">${statuses.map(status=>`<button data-my-order-status="${status}"><b>${state.orders.filter(order=>order.status===status).length}</b><span>${status}</span></button>`).join('')}</div></section>`;
}
function emptyOrdersView() {
  const filtered=orderFilter!=='全部';
  return `<div class="ip-orders-empty"><img src="/yi-ke-juzi/assets/girl-with-card.png" alt="递出一张心意卡的姑娘"><h2>${filtered?'这一类还没有订单。':'还没有寄出的心意。'}</h2><p class="muted">${filtered?'其他订单仍在原来的分类里。':'挑一箱橘子，给自己或远方的人。'}</p>${filtered?'<button class="btn light" data-action="order-filter" data-filter="全部">查看全部订单</button>':'<a class="btn" href="#shop">去挑橘子 ↗</a>'}</div>`;
}
function greetingSuggestions() {
  return `<div class="greeting-suggestions"><span>不知道写什么？试试这句</span><div>${['愿你每天，都有一点甜。','一箱橘子，代我问候你。','好好吃饭，记得想我。'].map(text=>`<button type="button" data-greeting="${esc(text)}">${text}</button>`).join('')}</div></div>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.dataset.bagPurpose){state.intent=button.dataset.bagPurpose;state.giftDraft=Object.assign({message:'',from:''},state.giftDraft,{enabled:state.intent==='gift'});save();render();}
  if(button.dataset.myOrderStatus){orderFilter=button.dataset.myOrderStatus;go('orders');}
  if(button.dataset.greeting){const form=document.getElementById('checkout-form');if(!form)return;form.elements.giftMessage.value=button.dataset.greeting;form.elements.giftMessage.dispatchEvent(new Event('input',{bubbles:true}));toast('已填入，可以继续修改');}
});
