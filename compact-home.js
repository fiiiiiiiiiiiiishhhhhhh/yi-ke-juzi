function homeProductCard(product) {
  return `<article class="product compact-product">${art(product)}<h3><a href="#product/${encodeURIComponent(product.id)}">${esc(product.name)}</a></h3><div class="muted">${esc(product.spec)}</div><div class="product-bottom"><span class="price">¥${money(product.price)} <small>/ 箱</small></span><button class="add" data-action="add" data-id="${esc(product.id)}" aria-label="加入${esc(product.name)}购物袋" ${product.stock<1?'disabled':''}>+</button></div></article>`;
}
const homeFunctions=[
  {id:'fresh',label:'当季鲜果',description:'挑一箱日常的甜',href:'#shop/self',icon:'b-citrus-wheel'},
  {id:'gifts',label:'心意礼赠',description:'寄给惦记的人',href:'#shop/gift',icon:'a-tag-citrus'},
  {id:'merch',label:'橘香周边',description:'把橘香带进日常',href:'#shop/merch',icon:'b-leaf-seal'},
  {id:'diy',label:'DIY 定制',description:'设计喜欢的小物',href:'#custom/orange-paper',icon:'a-corner-citrus'},
  {id:'orders',label:'我的订单',description:'查看订单记录',href:'#orders',icon:'a-sun-hills'},
  {id:'addresses',label:'收货地址',description:'记下心意的去处',href:'#addresses',icon:'a-frame-leaf'},
  {id:'shipping',label:'寄送说明',description:'从大邑寄往外地',action:'shipping-info',icon:'b-cloud-flow'},
  {id:'about',label:'关于橘子铺',description:'了解这间橘子铺',href:'#story',icon:'b-mountain-seal'}
];
function homeFunctionArea(){
  return `<nav class="home-functions" aria-label="首页功能分区">${homeFunctions.map(entry=>{const symbol=diySymbols.find(s=>s.id===entry.icon),content=`<span class="home-function-icon"><img src="${symbol.image}" alt="" aria-hidden="true" width="46" height="46"></span><span class="home-function-copy"><b>${entry.label}</b><small>${entry.description}</small></span>`;return entry.action?`<button class="home-function" type="button" data-action="${entry.action}" data-home-function="${entry.id}">${content}</button>`:`<a class="home-function" href="${entry.href}" data-home-function="${entry.id}">${content}</a>`;}).join('')}</nav>`;
}
function compactHome() { return studyHomePage(); }

function myPage() {
  if(location.hash==='#my/works')return myWorksPage()+studyAppNavigation('my');
  return `<section class="section my-links">${accountPanel()}${ownerPanel()}<a href="#orders"><b>我的订单</b><span>查看心意的去处 ›</span></a><a href="#addresses"><b>收货地址</b><span>管理寄送目的地 ›</span></a><a href="#my/works"><b>我的共创作品</b><span>查看保存的作品 ›</span></a><a href="#family"><b>保存的随礼卡</b><span>查看已选礼物的留言 ›</span></a><a href="#shop/merch"><b>阳光一号周边</b><span>主题设计与收藏 ›</span></a><a href="#story"><b>关于橘子铺</b><span>认识橘子姑娘 ›</span></a><a href="#admin"><b>商家工作台</b><span>本地管理演示 ›</span></a><p class="muted">本地演示版，数据保存在当前浏览器。</p></section>${studyAppNavigation('my')}`;
}
function myWorksPage(){const read=coRead();return head('我的共创作品','把亲手留下的橘园灵感，收进自己的作品集。')+'<section class="section"><a class="text-link" href="#my">‹ 返回我的</a>'+(read.error?'<p class="error" role="alert">'+esc(read.error)+'</p>':'')+'<div class="co-work-grid">'+read.data.works.map(w=>'<a class="my-work-card" href="#create/'+encodeURIComponent(w.id)+'"><div class="co-mini">'+coSheet(w)+'</div><b>'+esc(w.title)+'</b><small>'+CoCreate.dateLabel(w.updatedAt)+' · 继续编辑 →</small></a>').join('')+'</div>'+(!read.data.works.length?'<div class="box empty"><h2>第一份作品，等你来留下。</h2><p class="muted">在共创工坊保存后，就会收进这里。</p></div>':'')+'<a class="btn" href="#create">进入共创工坊 →</a></section>';}
function updateBottomNav(route) {
  document.body.classList.toggle('family-route',route==='family');document.body.classList.toggle('my-route',route==='my');document.body.classList.toggle('home-route',route==='home');document.body.classList.toggle('assistant-route',route==='assistant');
  const active = ['orders','addresses','story','admin','my','order','success'].includes(route)?'my':['product','merch','custom','family'].includes(route)?'shop':route==='checkout'?'cart':route;
  document.querySelectorAll('.bottom-nav a').forEach(link=>{
    const selected=link.dataset.tab===active;link.classList.toggle('selected',selected);
    if(selected)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  const badge=document.getElementById('bottom-cart-count');const count=purchaseCount();badge.textContent=count;badge.hidden=count===0;
}
document.addEventListener('click',event=>{
  const purposeButton=event.target.closest('[data-home-purpose]');
  if(purposeButton){const purpose=purposeButton.dataset.homePurpose;state.homePurpose=purpose;if(purpose!=='all'){state.intent=purpose;state.giftDraft=Object.assign({message:'',from:''},state.giftDraft,{enabled:purpose==='gift'});}save();render();}
  if(event.target.closest('[data-action="shipping-info"]'))showModal('<h2>寄送说明</h2><p class="muted">从大邑发货，面向外地寄送。可配送地区、快递、运费及发货时间待确认。</p><div class="notice">演示运费为0元，不代表包邮承诺。当前不会收款或安排真实发货。</div>');
});
