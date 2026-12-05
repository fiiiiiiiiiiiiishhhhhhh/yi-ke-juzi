// Shared selection sheet. Unpriced merchandise stays a local selection, separate from fruit orders.
const soapShapeOptions = ['经典方皂','橘瓣皂','整橘皂','叶形皂','花形皂','雪山皂','双层圆皂','椭圆浮雕皂'].map((label,index)=>({id:'shape-'+index,label,index}));
function purchaseSoapRecipe(){return null;} // Concrete moulded designs are inactive in the format-only prototype.
function purchaseSoapShape(){const recipe=purchaseSoapRecipe(state.diyDrafts?.['orange-soap']);return recipe?SoapRecipe.shape(recipe.shape).purchaseId:'shape-0';}
let purchaseSelection=null, purchaseTrigger=null;
function purchaseProduct(id){
  const design=merchDesigns.find(p=>p.id===id);
  if(design)return {...design,merch:true};
  const fruit=state.products.find(p=>p.id===id&&p.active);
  return fruit?{...fruit,image:productImage(fruit),merch:false}:null;
}
function purchaseGroups(p){
  if(!p.merch){const boxes=FruitPackaging.choices(p);return [{id:'style',label:'鲜果规格',options:[{id:p.id,label:p.spec}]},{id:'packaging',label:'选择橘子包装',options:boxes.length?boxes.map(d=>({...d,label:d.name})): [{id:'pending',label:'包装待确认'}]}];}
  if(p.id==='orange-plush')return [{id:'style',label:'款式',options:[...p.variants,{id:'mix',label:'自由搭配'}]}];
  if(p.customizable===false)return [{id:'style',label:p.saleMode?'规格':'款式',options:p.variants}];
  const design={id:'design',label:'图案',options:[{id:'standard',label:'原图款'},{id:'custom',label:'DIY 定制款'}]};
  if(p.id==='orange-soap')return [{id:'shape',label:'皂型',options:soapShapeOptions},{id:'packaging',label:'包装',options:soapPackagingOptions},design];
  if(p.id==='orange-sachet')return [{id:'style',label:'款式',options:[{id:'citrus',label:'橘瓣图案款'},{id:'leaf',label:'叶片图案款'},{id:'custom',label:'自定义图案'}]},design];
  if(p.id==='orange-paper')return [{...design,label:'封面',options:[{id:'standard',label:'阳光一号默认封面'},{id:'custom',label:'白板 DIY 封面'}]},{id:'innerPage',label:'本子内页',options:NotebookMaterials.formats}];
  return [design];
}
function cleanPurchaseOptions(p,raw={}){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))raw={};
  if(p.id==='orange-plush'&&raw?.style==='mix')return {style:'mix',outfit:PlushDress.restore(raw.outfit)};
  return Object.fromEntries(purchaseGroups(p).map(g=>[g.id,g.options.some(o=>o.id===raw[g.id])?raw[g.id]:g.options[0].id]));
}
function purchaseLabels(p,options){if(p.id==='orange-plush'&&options.style==='mix')return ['自由搭配',...PlushDress.labels(options.outfit)];return purchaseGroups(p).map(g=>g.options.find(o=>o.id===options[g.id])?.label).filter(Boolean);}
function purchaseQuantity(p,value){const cap=p.merch?99:Math.max(0,Math.min(99,p.stock-(state.cart[p.id]||0)));return Math.min(cap,Math.max(1,Math.trunc(Number(value))||1));}
function purchaseSavedDesign(p,options){
  if(p.id==='orange-plush'&&options.style==='mix')return {version:1,kind:'plush-outfit',outfit:PlushDress.restore(options.outfit)};
  if(options.design!=='custom')return null;
  const draft=state.diyDrafts?.[p.id];if(!draft)return null;
  const result={version:draft.version,items:DiyModel.restore(draft,DiyModel.profile(p.id))};
  if(p.id==='orange-soap')Object.assign(result,{soapRecipe:purchaseSoapRecipe(draft),soapDesignMode:draft.soapDesignMode==='legacy'?'legacy':'recipe',manufacturingStatus:'pending',packaging:options.packaging,packageDesigns:SoapPackagingModel.snapshot(draft.packageDesigns),soap3dMaterial:draft.soap3dMaterial==='original'?'original':'blank'});
  if(p.id==='orange-sachet')result.sachet=Sachet.snapshot(draft.sachet);
  if(p.id==='orange-paper')Object.assign(result,NotebookMaterials.configuration(options.innerPage),{coverMode:'custom'});
  return result;
}
function purchaseVisual(p,options,recipeSnapshot=null,designSnapshot=null){
  if(p.id==='orange-plush'&&options.style==='mix')return plushPreviewSvg(designSnapshot?.kind==='plush-outfit'?designSnapshot.outfit:options.outfit);
  if(p.customizable===false){const variant=p.variants.find(v=>v.id===options.style)||p.variants[0];return `<img src="${variant.image}" alt="${esc(p.name+' · '+variant.label)}">`;}
  if(p.id==='orange-soap'){
    const recipe=recipeSnapshot||(options.design==='custom'?purchaseSoapRecipe(state.diyDrafts?.[p.id]):null);if(recipe)return SoapRecipe.previewSvg(recipe);
    const shape=soapShapeOptions.find(o=>o.id===options.shape)||soapShapeOptions[0];if(shape.index===null)return SoapRecipe.previewSvg({shape:shape.shape});
    return `<svg viewBox="${(shape.index%4)*384} ${shape.index<4?191:562} 384 315" role="img" aria-label="${shape.label}造型参考"><image href="/yi-ke-juzi/assets/merch/orange-soap-shapes.png" width="1536" height="1024"/></svg>`;
  }
  if(p.id==='orange-sachet'&&options.design==='custom')return sachetPurchasePreview(designSnapshot||state.diyDrafts?.[p.id]);
  const src=options.design==='custom'?DiyModel.profile(p.id)?.blankImage:p.id==='orange-paper'?NotebookMaterials.defaultCover.image:p.image;
  return `<img src="${src||p.image}" alt="${esc(p.name)}${options.design==='custom'?'定制白板':''}">`;
}
function purchaseDialog(){
  let sheet=document.getElementById('purchase-sheet');
  if(!sheet){sheet=document.createElement('dialog');sheet.id='purchase-sheet';sheet.className='purchase-sheet';sheet.setAttribute('aria-labelledby','purchase-title');document.body.appendChild(sheet);
    sheet.addEventListener('close',()=>{document.body.classList.remove('purchase-open');purchaseSelection=null;const trigger=purchaseTrigger;purchaseTrigger=null;if(trigger?.isConnected)trigger.focus({preventScroll:true});});
    sheet.addEventListener('click',e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();});
  }
  return sheet;
}
function openPurchase(id,intent='buy',trigger=null,fromDiy=false){
  const p=purchaseProduct(id);if(!p)return toast('商品暂不可用');
  const saved=state.purchaseSelections?.[id]||{},draft=state.diyDrafts?.[id];
  const options=cleanPurchaseOptions(p,saved.options);
  if(fromDiy&&p.customizable!==false){if(p.id==='orange-sachet')options.style=Sachet.appearance(draft?.items);options.design=p.id==='orange-paper'&&draft?.coverMode!=='custom'?'standard':'custom';if(p.id==='orange-soap'){options.shape=purchaseSoapShape();options.packaging=soapPackaging(draft?.packaging).id;}if(p.id==='orange-paper')options.innerPage=NotebookMaterials.format(draft?.innerPage).id;}
  purchaseSelection={id,intent:intent==='add'?'add':'buy',options,quantity:purchaseQuantity(p,saved.quantity||1)};
  purchaseTrigger=trigger;const sheet=purchaseDialog();paintPurchase();document.body.classList.add('purchase-open');sheet.showModal();
}
function closePurchase(){const sheet=document.getElementById('purchase-sheet');if(sheet?.open)sheet.close();}
function paintPurchase(focusSelector){
  if(!purchaseSelection)return;const s=purchaseSelection,p=purchaseProduct(s.id);if(!p){closePurchase();return;}
  const sheet=purchaseDialog(),scroll=sheet.querySelector('.purchase-scroll')?.scrollTop||0;
  s.quantity=purchaseQuantity(p,s.quantity);const custom=s.options.design==='custom';if(p.id==='orange-soap'&&custom)s.options.shape=purchaseSoapShape();const draft=purchaseSavedDesign(p,s.options);if(p.id==='orange-sachet'&&custom&&draft)s.options.style=Sachet.appearance(draft.items);
  const address=state.addresses[0],sachetBlocked=p.id==='orange-sachet'&&custom&&draft?.sachet&&['selection','unavailable'].includes(draft.sachet.status);
  sheet.innerHTML=`<div class="purchase-handle" aria-hidden="true"></div><header class="purchase-heading"><div><span class="eyebrow">先选好，再带走</span><h2 id="purchase-title">${p.saleMode?'选择数量':'选择款式'}</h2></div><button type="button" class="purchase-close" data-purchase-close aria-label="关闭款式选择" autofocus>×</button></header><div class="purchase-scroll">${p.merch?`<a class="purchase-address" href="#addresses" data-purchase-address><span>收货信息</span><b>${address?esc(address.name+' · '+address.region):'添加收货地址'}</b><span aria-hidden="true">›</span></a>`:""}<div class="purchase-summary"><div class="purchase-photo">${purchaseVisual(p,s.options)}</div><div><span class="purchase-price">${p.merch?'价格待定':'¥'+money(p.price*s.quantity)}</span><h3>${esc(p.name)}</h3><p class="purchase-selected" role="status" aria-live="polite">已选：${purchaseLabels(p,s.options).map(esc).join(' / ')}</p><small>${p.merch?'款式为设计参考，尺寸与制作方式待确认':'演示价格 · '+esc(p.spec)+' / 箱'}</small></div></div>${p.id==='orange-soap'&&custom?'<p class="purchase-plan-note">定制皂型与保存方案一致，颜色、皂制配件和文字一起保留。</p>':''}${purchaseGroups(p).map(g=>`<fieldset class="purchase-options"><legend>${g.label}</legend><div>${g.options.map(o=>`<button type="button" data-choice-group="${g.id}" data-choice-value="${o.id}" aria-pressed="${s.options[g.id]===o.id}" ${(p.id==='orange-soap'&&custom&&g.id==='shape'&&o.id!==purchaseSoapShape()||p.id==='orange-sachet'&&custom&&draft&&g.id==='style'&&o.id!==Sachet.appearance(draft.items))?`disabled title="${p.id==='orange-soap'?'需与已存定制皂体一致':'需与已存香包外观一致'}"`:''}>${g.id==='packaging'?(p.merch?soapPackagingPhoto(o):o.image?`<img class="fruit-packaging-option-image" src="${o.image}" alt="${esc(o.label)} · ${esc(o.net)}">`:'<span class="fruit-packaging-pending">款式待确认</span>'):g.id==='shape'?purchaseVisual(p,{shape:o.id,design:'standard'}):''}<span>${esc(o.label)}</span></button>`).join('')}</div></fieldset>`).join('')}${p.id==='orange-sachet'&&custom?sachetPurchaseNote(draft):''}${p.id==='orange-paper'?'<p class="purchase-plan-note">每本固定配套：年 / 月 / 周 / 日计划，全部包含。</p>':''}${p.merch&&p.customizable!==false?`<div class="purchase-custom"><div><b>${custom?'你的 DIY 方案':'想要自己的图案？'}</b><p>${custom?(draft?'已关联保存的定制方案；确认选款时保留设计快照。':'先进入定制页，完成设计后保存。'):'橘瓣、叶片、雪花…自由搭配喜欢的品牌符号。'}</p></div><button type="button" class="text-link" data-purchase-custom>${custom&&draft?'编辑定制':'进入 DIY 定制'} ↗</button></div>`:''}${p.id==='orange-plush'?'<div class="purchase-custom"><div><b>小橘子的换装衣橱</b><p>帽子、服装和包袋跨套组合，保存完整穿搭。</p></div><button type="button" class="text-link" data-plush-entry>进入换装 ↗</button></div>':''}<div class="purchase-quantity"><b>数量</b><div class="stepper"><button type="button" data-purchase-delta="-1" aria-label="减少购买数量" ${s.quantity<=1?'disabled':''}>−</button><input type="number" id="purchase-quantity" aria-label="购买数量" min="1" max="${p.merch?99:Math.max(0,Math.min(99,p.stock-(state.cart[p.id]||0)))}" step="1" value="${s.quantity}"><button type="button" data-purchase-delta="1" aria-label="增加购买数量" ${s.quantity>=purchaseQuantity(p,99)?'disabled':''}>+</button></div></div><p class="purchase-limit">${p.merch?'每个选款最多记录99件；实际可售数量待确认。':'剩余可加入 '+purchaseQuantity(p,99)+' 箱，最多99箱。'}</p><p id="purchase-error" class="error" role="alert"></p></div><footer class="purchase-footer"><p>${p.merch?'周边尚未定价，当前保存选款，不会付款或通知商家。':'确认后可核对收货信息并提交模拟订单。'}</p><button type="button" class="btn" data-purchase-confirm ${(!s.quantity||(custom&&!draft)||sachetBlocked)?'disabled':''}>${custom&&!draft?'请先完成并保存 DIY':sachetBlocked?'请先选择并保存香料':p.merch?'确认选款 · 放入购物袋':s.intent==='add'?'确认加入购物袋':'下一步 · 填写收货信息'}</button></footer>`;
  const scroller=sheet.querySelector('.purchase-scroll');if(scroller)scroller.scrollTop=scroll;
  if(focusSelector)sheet.querySelector(focusSelector)?.focus({preventScroll:true});
}
function rememberPurchase(){
  if(!purchaseSelection)return false;const previous=state.purchaseSelections;
  state.purchaseSelections={...previous,[purchaseSelection.id]:JSON.parse(JSON.stringify(purchaseSelection))};
  if(!save()){state.purchaseSelections=previous;return false;}return true;
}
function merchandiseBag(){
  if(!Array.isArray(state.merchBag))return [];
  return state.merchBag.filter(line=>merchDesigns.some(p=>p.id===line.id)&&typeof line.lineId==='string'&&Number.isInteger(line.quantity)&&line.quantity>0&&line.quantity<=99&&line.options&&typeof line.options==='object');
}
function purchaseCount(){return Object.values(state.cart).reduce((n,q)=>n+q,0)+merchandiseBag().reduce((n,line)=>n+line.quantity,0);}
function confirmPurchase(){
  if(!purchaseSelection)return;
  const s=purchaseSelection,p=purchaseProduct(s.id);if(!p)return;
  s.options=cleanPurchaseOptions(p,s.options);if(p.id==='orange-soap'&&s.options.design==='custom')s.options.shape='shape-0';s.quantity=purchaseQuantity(p,s.quantity);
  const designSnapshot=purchaseSavedDesign(p,s.options);
  const familyCard=p.merch&&typeof familyNoteFor==='function'?familyNoteFor(p.id):null;
  if(p.id==='orange-sachet'&&designSnapshot)s.options.style=Sachet.appearance(designSnapshot.items);
  if(s.options.design==='custom'&&!designSnapshot)return toast('请先完成并保存 DIY 方案');
  const previous={cart:{...state.cart},variants:state.fruitCartVariants,bag:state.merchBag,selections:state.purchaseSelections};
  try{
    if(p.id==='orange-sachet'&&designSnapshot?.sachet&&['selection','unavailable'].includes(designSnapshot.sachet.status))throw Error('请进入香包定制页，选择并保存可用香料');
    if(designSnapshot?.soapRecipe&&SoapRecipe.issues(designSnapshot.soapRecipe).length)throw Error(SoapRecipe.issues(designSnapshot.soapRecipe).join('；'));
    if(!s.quantity)throw Error('已达到库存或数量上限');
    if(p.merch){
      const lines=merchandiseBag().map(line=>({...line}));
      const key=JSON.stringify({id:s.id,options:s.options,designSnapshot,...(familyCard?{familyCard}:{})});
      const same=lines.find(line=>line.key===key);
      if(same){if(same.quantity+s.quantity>99)throw Error('这款选款最多记录99件');same.quantity+=s.quantity;}
      else lines.push({lineId:'M'+Date.now()+Math.random().toString(36).slice(2,7),id:s.id,name:p.name,options:JSON.parse(JSON.stringify(s.options)),labels:[...purchaseLabels(p,s.options),...sachetPurchaseLabels(designSnapshot),...(designSnapshot?.soapRecipe?[SoapRecipe.color(designSnapshot.soapRecipe.color).label,designSnapshot.soapRecipe.items.length+' 个皂制配件',designSnapshot.soapRecipe.text.value||'不加文字']:[])],quantity:s.quantity,designSnapshot,...(familyCard?{familyCard:JSON.parse(JSON.stringify(familyCard))}:{}),key});
      state.merchBag=lines;
    }else S.add(state,s.id,s.quantity,s.options.packaging);
    state.purchaseSelections={...state.purchaseSelections,[s.id]:JSON.parse(JSON.stringify(s))};
    if(!save())throw Error('保存未完成，请重试');
    const route=p.merch?'cart':s.intent==='add'?null:'checkout';closePurchase();if(route)go(route);else render();toast(p.merch?'已保存款式到购物袋':'已放进购物袋');
  }catch(error){state.cart=previous.cart;state.fruitCartVariants=previous.variants;state.merchBag=previous.bag;state.purchaseSelections=previous.selections;const target=document.getElementById('purchase-error');if(target)target.textContent=error.message;else toast(error.message);}
}
function merchBagMarkup(){
  const lines=merchandiseBag();if(!lines.length)return '';
  return `<section class="merch-bag"><div class="section-head"><div><span class="eyebrow">你的橘香小物</span><h2>周边选款</h2></div><span class="concept-label">价格待定</span></div><p class="muted">款式与定制方案已记下，价格确认后再购买。此处选款不计入鲜果模拟订单。</p>${lines.map(line=>{const p=purchaseProduct(line.id),options=cleanPurchaseOptions(p,line.options);return `<article class="merch-bag-line"><a class="purchase-photo" href="#shop/merch/${p.id}">${purchaseVisual(p,options,line.designSnapshot?.soapRecipe,line.designSnapshot)}</a><div><h3><a href="#shop/merch/${p.id}">${esc(p.name)}</a></h3><p>${(Array.isArray(line.labels)?line.labels:purchaseLabels(p,options)).map(esc).join(' / ')}</p>${line.coCreation&&typeof coBagAttachment==='function'?coBagAttachment(line.coCreation):''}${line.familyCard?`<div class="family-attachment"><b>这份礼物的随礼留言</b><br>${esc(line.familyCard.child)}${line.familyCard.adult?"<br>"+esc(line.familyCard.adult):""}${line.familyCard.from?"<br>—— "+esc(line.familyCard.from):""}<br><small>文字已留存 · 实物印制待确认</small></div>`:""}${line.designSnapshot?'<small>已保留定制设计快照</small>':''}${line.familyCard?`<div class="family-attachment"><b>这份礼物的随礼留言</b><br>${esc(line.familyCard.child)}${line.familyCard.adult?"<br>"+esc(line.familyCard.adult):""}${line.familyCard.from?"<br>—— "+esc(line.familyCard.from):""}<br><small>文字已留存 · 实物印制待确认</small></div>`:""}${line.designSnapshot?.sachet?.note?`<small>定制备注：${esc(line.designSnapshot.sachet.note)}</small>`:''}<div class="row"><div class="stepper"><button type="button" data-merch-bag-delta="-1" data-line-id="${esc(line.lineId)}" aria-label="减少${esc(p.name)}选款数量" ${line.quantity<=1?'disabled':''}>−</button><span>${line.quantity}</span><button type="button" data-merch-bag-delta="1" data-line-id="${esc(line.lineId)}" aria-label="增加${esc(p.name)}选款数量" ${line.quantity>=99?'disabled':''}>+</button></div><button type="button" class="text-link" data-merch-bag-remove="${esc(line.lineId)}">移除</button></div></div><b>价格待定</b></article>`;}).join('')}<a class="text-link" href="#shop/merch">继续挑选周边 ↗</a></section>`;
}
document.addEventListener('click',event=>{
  const target=event.target;
  const open=target.closest('[data-purchase]');if(open){openPurchase(open.dataset.purchase,open.dataset.purchaseIntent,open);return;}
  if(target.closest('[data-purchase-close]')){closePurchase();return;}
  if(target.closest('[data-purchase-address]')){closePurchase();return;}
  const choice=target.closest('[data-choice-group]');
  if(choice&&purchaseSelection){const p=purchaseProduct(purchaseSelection.id),g=p&&purchaseGroups(p).find(g=>g.id===choice.dataset.choiceGroup);if(g?.options.some(o=>o.id===choice.dataset.choiceValue)){if(p.id==='orange-sachet'&&g.id==='style'&&purchaseSelection.options.design==='custom'){const draft=purchaseSavedDesign(p,purchaseSelection.options);if(draft&&choice.dataset.choiceValue!==Sachet.appearance(draft.items)){toast('请在香包定制页切换外观并保存');return;}}if(p.id==='orange-soap'&&g.id==='shape'&&purchaseSelection.options.design==='custom'&&choice.dataset.choiceValue!==purchaseSoapShape()){toast('请在定制页更换皂体，保留配件与文字检查');return;}purchaseSelection.options[g.id]=choice.dataset.choiceValue;if(p.id==='orange-plush'&&g.id==='style'){if(choice.dataset.choiceValue==='mix')purchaseSelection.options.outfit=PlushDress.restore(purchaseSelection.options.outfit||state.diyDrafts?.[p.id]?.outfit);else delete purchaseSelection.options.outfit;}if(p.id==='orange-sachet'){if(g.id==='style'&&choice.dataset.choiceValue==='custom')purchaseSelection.options.design='custom';if(g.id==='design'&&choice.dataset.choiceValue==='standard'&&purchaseSelection.options.style==='custom')purchaseSelection.options.style='citrus';}paintPurchase(`[data-choice-group="${g.id}"][data-choice-value="${choice.dataset.choiceValue}"]`);}return;}
  const delta=target.closest('[data-purchase-delta]');if(delta&&purchaseSelection){purchaseSelection.quantity+=Number(delta.dataset.purchaseDelta);paintPurchase('[data-purchase-delta="'+delta.dataset.purchaseDelta+'"]');return;}
  if(target.closest('[data-purchase-custom]')&&purchaseSelection){if(purchaseProduct(purchaseSelection.id)?.customizable===false)return;purchaseSelection.options.design='custom';if(!rememberPurchase())return;const id=purchaseSelection.id;closePurchase();go('custom/'+id);return;}
  if(target.closest('[data-purchase-confirm]')){confirmPurchase();return;}
  const diy=target.closest('[data-diy-purchase]');if(diy){const session=diySession(diy.dataset.diyPurchase);if(!session)return;if(soapRecipeActive(session)&&SoapRecipe.issues(session.recipe).length){toast(SoapRecipe.issues(session.recipe).join('；'));return;}const previous=state.diyDrafts?.[session.product.id];diyAction('save',session);if(state.diyDrafts?.[session.product.id]===previous)return;openPurchase(session.product.id,diy.dataset.purchaseIntent||'buy',diy,true);return;}
  const remove=target.closest('[data-merch-bag-remove]'),change=target.closest('[data-merch-bag-delta]');
  if(remove||change){const previous=state.merchBag;state.merchBag=merchandiseBag().filter(line=>!remove||line.lineId!==remove.dataset.merchBagRemove).map(line=>change&&line.lineId===change.dataset.lineId?{...line,quantity:Math.max(1,Math.min(99,line.quantity+Number(change.dataset.merchBagDelta)))}:line);if(!save()){state.merchBag=previous;return;}render();}
});
document.addEventListener('change',event=>{if(event.target.id==='purchase-quantity'&&purchaseSelection){purchaseSelection.quantity=Number(event.target.value);paintPurchase('#purchase-quantity');}});
window.addEventListener('hashchange',closePurchase);
