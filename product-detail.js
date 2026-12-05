// Marketplace-style detail layout; existing purchase.js owns options and local selections.
function productDetailIcon(name){
  const paths={history:'<path d="M3 11a9 9 0 1 1 2.5 7M3 4v7h7M12 7v5l3 2"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M15 14h3"/>',back:'<path d="m14 5-7 7 7 7"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',bag:'<path d="M5 7h14l2 14H3zM8 7V5a4 4 0 0 1 8 0v2"/>',shop:'<path d="M3 9 5 3h14l2 6M4 13v8h16v-8M9 21v-6h6v6"/><path d="M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9Z"/>',chat:'<path d="M21 11a9 9 0 0 1-9 9H4l-2 2v-9a9 9 0 1 1 19-2Z"/><path d="M7 11h.01M12 11h.01M17 11h.01"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',truck:'<path d="M3 5h11v11H3zM14 9h4l3 4v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"/>',list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v4H9zM9 12h6M9 16h6"/>',chevron:'<path d="m9 5 7 7-7 7"/>'};
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.chevron}</svg>`;
}
function productSelectionText(design){
  const selected=state.purchaseSelections?.[design.id];
  if(selected&&typeof purchaseProduct==='function'){
    const p=purchaseProduct(design.id),options=cleanPurchaseOptions(p,selected.options);
    return purchaseLabels(p,options).join(' / ');
  }
  if(design.customizable===false)return design.variants.length>3?design.variants.length+' 款造型可选':design.variants.map(v=>v.label).join(' / ');
  return design.id==='orange-soap'?'8 款皂型 · 8 款包装 · 支持 DIY':design.id==='orange-paper'?'默认封面 / DIY 封面 · 内页可选':design.id==='orange-sachet'?'图案 DIY · 香料选择':'原图款 / DIY 定制款';
}
function fruitPurchaseDetail(product){return merchPurchaseDetail(product,true);}
function fruitDetailPhotos(product){return [{image:productImage(product),label:product.name},...fruitPackagingMatches(product).map(p=>({image:p.image,label:p.name+' · 包装参考'}))];}
function merchPurchaseDetail(design,fruit=false){
  const id=esc(design.id),photos=fruit?fruitDetailPhotos(design):merchPhotos(design),shopUrl=fruit?'#shop':'#shop/merch';
  const index=Math.max(0,Math.min(merchPhotoSelection.get(design.id)||0,photos.length-1));
  const soap=id==='orange-soap',paper=id==='orange-paper',customizable=!fruit&&design.customizable!==false;
  const attributes=fruit?[['规格',design.spec],['品类',design.category],['发货地','大邑']]:design.saleMode?[['品类',design.kind],['售卖方式',design.saleMode],['净含量','待补充']]:!customizable?[['品类',design.kind],['款式',design.variantSummary||design.variants.length+' 款造型'],['规格','待补充']]:soap?[['皂型','8 款造型'],['包装','8 款方案'],['定制','皂面 / 包装']]:paper?[['封面','默认 / DIY'],['内页','4 种格式'],['计划','年 / 月 / 周 / 日']]:[['品类',design.kind],['图案','原图 / DIY'],['规格','待补充']];
  return `<section class="section merch-detail purchase-detail product-detail" data-product-detail="${id}">
    <div class="product-detail-grid">
      <div class="product-gallery">
        <div class="product-gallery-viewport" data-product-gallery="${id}" role="region" aria-roledescription="轮播" aria-label="${esc(design.name)}商品图片" tabindex="0">
          <button class="product-main-photo ${index?'reference-photo':''}" type="button" ${fruit?'data-fruit-detail-photo':index?`data-merch-gallery="${id}" data-gallery-index="${index-1}"`:`data-merch-image="${id}"`} aria-label="放大${esc(photos[index].label)}"><img src="${photos[index].image}" alt="${esc(photos[index].label)}"></button>
          <nav class="product-photo-toolbar" aria-label="商品页导航"><a href="${shopUrl}" aria-label="${fruit?'返回挑选橘子':'返回周边小铺'}">${productDetailIcon('back')}</a><div><a href="${shopUrl}" ${fruit?'data-fruit-search':'data-product-search'} aria-label="${fruit?'搜索鲜果商品':'搜索周边商品'}">${productDetailIcon('search')}</a><a href="#cart" aria-label="查看购物袋">${productDetailIcon('bag')}<span class="product-bag-count" data-product-bag-count ${typeof purchaseCount==='function'&&purchaseCount()?'':'hidden'}>${typeof purchaseCount==='function'?purchaseCount():0}</span></a></div></nav>
          ${photos.length>1?`<div class="product-gallery-controls"><button type="button" data-product-step="-1" aria-label="上一张商品图片">${productDetailIcon('back')}</button><button type="button" data-product-step="1" aria-label="下一张商品图片">${productDetailIcon('chevron')}</button></div>`:''}
          <span class="product-image-counter" data-product-counter>${index+1}/${photos.length}</span>
        </div>
      </div>
      <div class="product-information">
        <div class="product-overview">
          <div class="product-price-line"><strong>${fruit?'¥'+money(design.price):'价格待定'}</strong><span>${fruit?'演示价格 / 箱 · 大邑发货':esc(design.series.startsWith('阳光一号')?design.series:'阳光一号 · '+design.series)}</span></div>
          <h1>${esc(design.name)}${soap?' · 造型与包装可选':paper?' · 封面与内页可选':''}</h1>
          <p class="product-subtitle">${soap?'选一块喜欢的皂，装进自己的设计。':paper?'写日常，也安排每一份小计划。':esc(fruit?design.subtitle:design.line)}</p>
          <div class="product-tags">${fruit?`<span>${esc(design.spec)}</span><span>${esc(design.category)}</span>`:`<span>${customizable?'支持 DIY 定制':design.id==='yangguang-blind-box'?'系列盲盒':design.saleMode?'单块选购':'款式可选'}</span>${soap?'<span>皂面与包装分开设计</span>':paper?'<span>四种计划全部配套</span>':`<span>${esc(design.series)}系列</span>`}`}</div>
          <p class="product-price-note">${fruit?`模拟可售库存：${design.stock} 箱 · ${design.stock>0?'可选择规格与数量':'暂时售罄'}`:'商品资料完善中 · 目前可选款并保存方案'}</p>
        </div>
        <div class="product-detail-card product-service-card">
          <button type="button" class="product-info-row" data-product-info="delivery">${productDetailIcon('truck')}<b>配送</b><span>大邑发货<br><small>配送范围、运费与发货时间待确认</small></span>${productDetailIcon('chevron')}</button>
          <button type="button" class="product-info-row" data-product-info="service">${productDetailIcon('shield')}<b>服务</b><span>${fruit?'鲜果寄送 · 模拟下单':customizable?'定制预览 · 本地保存':'款式选择 · 本地保存'}<br><small>${fruit?'保鲜、寄送与售后规则待确认':'制作与售后规则待补充'}</small></span>${productDetailIcon('chevron')}</button>
          <button type="button" class="product-attribute-row" data-product-info="parameters" aria-label="查看商品参数">${productDetailIcon('list')}<span class="product-attribute-values">${attributes.map(([label,value])=>`<span><b>${esc(value)}</b><small>${label}</small></span>`).join('')}</span>${productDetailIcon('chevron')}</button>
        </div>
        <div class="product-detail-card product-options-card">
          <button class="product-sku-entry" type="button" data-purchase="${id}" data-purchase-intent="buy" ${fruit&&design.stock<1?'disabled':''}><b>选择</b><span><strong>${esc(fruit?design.spec:productSelectionText(design))}</strong><small>${fruit||design.saleMode?'选择规格与数量':customizable?'选择款式、定制方式与数量':'选择款式与数量'}</small></span>${productDetailIcon('chevron')}</button>
          ${soap?`<div class="product-style-strip" aria-label="部分皂型预览">${[0,1,2,3].map(i=>`<svg viewBox="${i*384} 191 384 315" aria-hidden="true"><image href="/yi-ke-juzi/assets/merch/orange-soap-shapes.png" width="1536" height="1024"/></svg>`).join('')}<button type="button" data-purchase="${id}" data-purchase-intent="buy">共 8 款 ›</button></div>`:''}
          ${id==='orange-plush'?'<a href="#custom/orange-plush" class="product-diy-link plush-dress-entry"><span><img src="/yi-ke-juzi/assets/brand/leaf.svg" alt="">给小橘子换套穿搭</span><span>进入换装 ↗</span></a>':''}
          ${fruit?'':customizable?`<a href="#custom/${id}" class="product-diy-link"><span><img src="/yi-ke-juzi/assets/brand/citrus.svg" alt="">设计我的${soap?'皂制配件与包装':paper?'笔记本封面':'专属图案'}</span><span>进入 DIY ↗</span></a>`:''}
        </div>
        <a class="product-shop-card" href="${shopUrl}"><img src="/yi-ke-juzi/assets/brand/citrus.svg" alt=""><span><b>邑颗橘子 · ${fruit?'大邑鲜果':'橘香小物'}</b><small>把大邑的阳光，带进日常</small></span><span>逛逛店铺 ›</span></a>
      </div>
    </div>
    ${fruit&&design.id==='gift'?'<a class="product-diy-link family-product-link" href="#family/gift"><span>准备送人？和孩子一起附一句话</span><span>添加随礼卡（选填） ↗</span></a>':''}<div class="product-details-heading"><span></span><h2>商品详情</h2><span></span></div>
    <section class="product-description"><p class="asset-note">${fruit?'AI 生成写实示意图 · 非实际商品照片':merchImageNote(design)}</p><p>${esc(design.description)}</p><dl><div><dt>${fruit?'商品规格':'展示形式'}</dt><dd>${esc(fruit?design.spec:design.form)}</dd></div><div><dt>${fruit?'商品说明':'规格与材质'}</dt><dd>${fruit?'演示商品。品种、净重、包装、可配送地区、运费与售后规则均待确认。':esc(design.material)}</dd></div></dl></section>
    ${fruit?`<details class="tips-fold"><summary>姑娘的挑选小贴士与寄送说明</summary>${productTips(design)}</details>`:merchDetailSupplement(design)}
    <div class="merch-buy-bar product-buy-bar" role="group" aria-label="购买操作">
      <a class="product-utility" href="#assistant" aria-label="客服：进入阳光助手">${productDetailIcon('chat')}<span>客服</span></a>
      <div class="product-purchase-buttons"><button type="button" data-purchase="${id}" data-purchase-intent="add" ${fruit&&design.stock<1?'disabled':''}>加入购物袋</button><button type="button" data-purchase="${id}" data-purchase-intent="buy" ${fruit&&design.stock<1?'disabled':''}>${fruit&&design.stock<1?'暂时售罄':'立即购买'}</button></div>
    </div>
  </section>`;
}

let merchDetailCleanup=null;
function unmountMerchDetail(){merchDetailCleanup?.();merchDetailCleanup=null;}
function mountMerchDetail(){
  const root=document.querySelector('[data-product-detail]');if(!root)return;
  const id=root.dataset.productDetail,merch=merchDesigns.find(d=>d.id===id),design=merch||state.products.find(p=>p.id===id&&p.active);if(!design)return;
  const fruit=!merch,viewport=root.querySelector('[data-product-gallery]'),photos=fruit?fruitDetailPhotos(design):merchPhotos(design);
  let index=Math.max(0,Math.min(merchPhotoSelection.get(design.id)||0,photos.length-1)),start=null,swiped=false;
  function paint(){
    const photo=photos[index],button=root.querySelector('.product-main-photo'),img=button.querySelector('img');
    img.src=photo.image;img.alt=photo.label;button.classList.toggle('reference-photo',index>0);
    button.setAttribute('aria-label','放大'+photo.label);
    button.removeAttribute('data-merch-image');button.removeAttribute('data-merch-gallery');button.removeAttribute('data-gallery-index');
    if(fruit)button.setAttribute('data-fruit-detail-photo','');else{button.setAttribute(index?'data-merch-gallery':'data-merch-image',design.id);if(index)button.setAttribute('data-gallery-index',index-1);}
    root.querySelector('[data-product-counter]').textContent=(index+1)+'/'+photos.length;
    merchPhotoSelection.set(design.id,index);
  }
  function select(value){if(!Number.isInteger(value)||value<0||value>=photos.length)return;index=value;paint();}
  function step(delta){select((index+delta+photos.length)%photos.length);}
  function click(event){
    if(fruit&&event.target.closest('[data-fruit-detail-photo]')){const photo=photos[index];showModal(`<div class="merch-zoom"><h2>${esc(photo.label)}</h2><img src="${photo.image}" alt="${esc(photo.label)}"><p class="muted">${index?'图片由你提供 · 包装效果参考':'AI 生成写实示意图 · 非实际商品照片'}</p></div>`);return;}
    const arrow=event.target.closest('[data-product-step]'),info=event.target.closest('[data-product-info]');
    if(arrow){step(Number(arrow.dataset.productStep));return;}
    if(info){
      const type=info.dataset.productInfo;
      const body=type==='delivery'?'<h2>配送信息</h2><p>大邑发货。</p><p>配送范围、运费、发货与预计送达时间待确认。</p>':type==='service'?`<h2>服务说明</h2><p>${fruit?'鲜果商品支持选择规格与数量，并提交本地模拟订单。':design.customizable===false?'支持选择款式与数量，选款记录保存在此浏览器。':'支持 DIY 预览与保存设计方案，当前保存在此浏览器。'}</p><p>${fruit?'品种、保鲜建议、包装与售后规则待确认。当前演示不会收款或通知商家。':'实际制作方式、定制审核与售后规则待补充。'}</p><a class="text-link" href="#assistant" data-product-assistant>进入阳光助手 ↗</a>`:fruit?`<h2>商品参数</h2><dl class="product-modal-specs"><dt>商品</dt><dd>${esc(design.name)}</dd><dt>品类</dt><dd>${esc(design.category)}</dd><dt>规格</dt><dd>${esc(design.spec)}</dd><dt>演示价格</dt><dd>¥${money(design.price)} / 箱</dd><dt>模拟库存</dt><dd>${design.stock} 箱</dd></dl>`:`<h2>商品参数</h2><dl class="product-modal-specs"><dt>商品</dt><dd>${design.name}</dd><dt>展示形式</dt><dd>${design.form}</dd><dt>规格与材质</dt><dd>${design.material}</dd><dt>价格与发售</dt><dd>待补充</dd></dl>${design.id==='orange-paper'?'<p>本子内页格式可选；年、月、周、日计划全部配套。</p>':''}`;
      showModal('<div class="product-info-modal">'+body+'</div>');
    }
  }
  function key(event){if(event.target!==viewport)return;if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();step(event.key==='ArrowLeft'?-1:1);}}
  function touchStart(event){start=null;swiped=false;if(event.touches.length===1)start={x:event.touches[0].clientX,y:event.touches[0].clientY};}
  function touchEnd(event){if(!start)return;const touch=event.changedTouches[0];if(!touch){start=null;return;}const dx=touch.clientX-start.x,dy=touch.clientY-start.y;start=null;if(photos.length>1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){step(dx<0?1:-1);swiped=true;}}
  function cancel(){start=null;}
  function blockSwipeClick(event){if(swiped&&event.target.closest('.product-main-photo')){event.preventDefault();event.stopPropagation();swiped=false;}}
  root.addEventListener('click',click);viewport.addEventListener('click',blockSwipeClick,true);viewport.addEventListener('keydown',key);viewport.addEventListener('touchstart',touchStart,{passive:true});viewport.addEventListener('touchend',touchEnd,{passive:true});viewport.addEventListener('touchcancel',cancel,{passive:true});
  merchDetailCleanup=()=>{root.removeEventListener('click',click);viewport.removeEventListener('click',blockSwipeClick,true);viewport.removeEventListener('keydown',key);viewport.removeEventListener('touchstart',touchStart);viewport.removeEventListener('touchend',touchEnd);viewport.removeEventListener('touchcancel',cancel);};
}
document.addEventListener('click',event=>{
  if(event.target.closest('[data-fruit-search]')){search='';filter='全部';fruitCatalogFilter='all';setTimeout(()=>document.querySelector('#search-form input[name="search"]')?.focus(),0);}
  if(event.target.closest('[data-product-search]')){merchSearch='';merchCategory='all';merchFilter='all';setTimeout(()=>document.querySelector('#merch-search-form input')?.focus(),0);}
  if(event.target.closest('[data-product-assistant]'))document.getElementById('modal')?.close();
});
