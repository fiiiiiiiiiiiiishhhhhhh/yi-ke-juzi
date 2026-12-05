// Independent accessories and preset shortcuts share the same canonical outfit model.
const plushDressFilters=[['all','全部造型'],['orchard','果园日常'],['flower','花朵心情'],['snow','雪山出游'],['basic','基础款']];
const plushOutfitThemes={'leaf-cape':'orchard','flower-bag':'flower','snow-cape':'snow','daisy-dress':'flower','harvest-basket':'orchard','bucket-overalls':'orchard','beret-apron':'orchard','winter-explorer':'snow',raincoat:'orchard',basic:'basic'};
let plushDressSession=null;
function plushVariant(id){return orangePlushVariants.find(v=>v.id===id)||orangePlushVariants[0];}
function plushDressTitle(){return plushDressSession.style==='mix'?'我的自由搭配':plushVariant(plushDressSession.style).label;}
function plushDressPage(){
  const options=state.purchaseSelections?.['orange-plush']?.options;
  plushDressSession={style:options?.style==='mix'?'mix':plushVariant(options?.style).id,outfit:PlushDress.selection(options),tab:'hat',filter:'all'};
  return `<section class="plush-dress section" aria-labelledby="plush-dress-title"><div class="plush-dress-heading"><a class="text-link" href="#shop/merch/orange-plush">‹ 返回毛绒挂件</a><span>橘园小伙伴 / 自由换装衣橱</span><h1 id="plush-dress-title">把喜欢，搭在一起。</h1><p>帽子、服装、小包，今天都由你来选。</p></div><div id="plush-dress-body">${plushDressBody()}</div><p class="plush-dress-note">原始图片保留；配件图层经 AI 整理，组合为试穿示意。实物适配、可拆换方式与价格待确认。</p></section>`;
}
function plushDressLibrary(){
  const s=plushDressSession;
  if(s.tab==='presets'){
    const options=orangePlushVariants.filter(o=>s.filter==='all'||plushOutfitThemes[o.id]===s.filter);
    return `<div class="plush-dress-filters" role="group" aria-label="按主题挑选造型">${plushDressFilters.map(([id,label])=>`<button type="button" data-plush-filter="${id}" aria-pressed="${s.filter===id}">${label}</button>`).join('')}</div><div class="plush-outfit-grid" role="group" aria-label="选择整套穿搭">${options.map(o=>`<button type="button" data-plush-style="${o.id}" aria-pressed="${s.style===o.id}"><span class="plush-outfit-photo"><img src="${o.image}" alt="" width="1254" height="1254" loading="lazy"></span><span>${o.label}</span></button>`).join('')}</div><p class="plush-library-hint">选一套作为起点，再切到帽子、服装或包袋继续搭配。</p>`;
  }
  const group=PlushDress.group(s.tab);
  return `<p class="plush-library-hint">更换${group.label}会保留其他配件，也可以选择取下。</p><div class="plush-outfit-grid plush-parts-grid" role="group" aria-label="选择${group.label}">${group.items.map(o=>`<button type="button" data-plush-piece-group="${group.id}" data-plush-piece="${o.id}" aria-pressed="${s.outfit[group.id]===o.id}"><span class="plush-outfit-photo">${plushPartThumbnail(group.id,o.id)}${s.outfit[group.id]===o.id?'<span class="plush-outfit-check" aria-hidden="true">✓</span>':''}</span><span>${o.label}</span></button>`).join('')}</div>`;
}
function plushDressBody(){
  const s=plushDressSession,saved=state.purchaseSelections?.['orange-plush']?.options;
  const same=saved&&saved.style===s.style&&PlushDress.key(PlushDress.selection(saved))===PlushDress.key(s.outfit);
  return `<div class="plush-dress-layout"><div class="plush-fitting"><div class="plush-fitting-label"><span>自由叠加试穿</span><span>帽子 × 服装 × 包袋</span></div><figure>${plushPreviewSvg(s.outfit)}<figcaption><span>今日造型</span><h2>${plushDressTitle()}</h2><div class="plush-outfit-parts">${PlushDress.groups.map(g=>`<button type="button" data-plush-tab="${g.id}" aria-label="更换${g.label}：${PlushDress.choice(g.id,s.outfit[g.id]).label}">${PlushDress.choice(g.id,s.outfit[g.id]).label}</button>`).join('')}</div></figcaption></figure><div class="plush-fitting-tools"><button type="button" data-plush-action="random">随机搭一套 ↻</button><button type="button" data-plush-action="reset" ${PlushDress.groups.every(g=>s.outfit[g.id]==='none')?'disabled':''}>恢复基础款</button></div></div><div class="plush-wardrobe"><div class="plush-wardrobe-title"><h2>小橘子的衣橱</h2><span>配件自由组合</span></div><div class="plush-wardrobe-tabs" role="group" aria-label="切换配件类别">${[...PlushDress.groups.map(g=>[g.id,g.label]),['presets','整套搭配']].map(([id,label])=>`<button type="button" data-plush-tab="${id}" aria-pressed="${s.tab===id}">${label}</button>`).join('')}</div><div id="plush-dress-library">${plushDressLibrary()}</div><button type="button" class="text-link plush-parts-reference" data-plush-action="reference">查看原始配件参考 ↗</button><div class="plush-dress-save"><p id="plush-dress-status" role="status" aria-live="polite">${same?'已加载保存的穿搭，可继续自由组合。':'试穿中，保存后会同步完整搭配到选款。'}</p><div><button type="button" class="btn light" data-plush-action="save">保存这套穿搭</button><button type="button" class="btn" data-plush-action="purchase">选好啦 · 选数量</button></div><small>仅保存在当前浏览器；购物袋内已有搭配独立保留。</small></div></div></div>`;
}
function plushDressPaint(focusSelector,message){
  const body=document.getElementById('plush-dress-body');if(!body||!plushDressSession)return;
  body.innerHTML=plushDressBody();if(message)document.getElementById('plush-dress-status').textContent=message;
  if(focusSelector)body.querySelector(focusSelector)?.focus({preventScroll:true});
}
function savePlushDress(){
  if(!plushDressSession)return false;
  const previous=state.purchaseSelections,drafts=state.diyDrafts,saved=previous?.['orange-plush'];
  const outfit=PlushDress.restore(plushDressSession.outfit),style=plushDressSession.style;
  state.purchaseSelections={...previous,'orange-plush':{id:'orange-plush',intent:'add',options:style==='mix'?{style,outfit}:{style},quantity:purchaseQuantity(purchaseProduct('orange-plush'),saved?.quantity||1)}};
  if(style==='mix')state.diyDrafts={...drafts,'orange-plush':{version:1,kind:'plush-outfit',outfit:PlushDress.restore(outfit)}};
  if(!save()){state.purchaseSelections=previous;state.diyDrafts=drafts;return false;}
  return true;
}
document.addEventListener('click',event=>{
  const entry=event.target.closest('[data-plush-entry]');
  if(entry){if(purchaseSelection?.id!=='orange-plush')return;if(!rememberPurchase())return;closePurchase();go('custom/orange-plush');return;}
  if(location.hash!=='#custom/orange-plush'||!plushDressSession)return;
  const s=plushDressSession,style=event.target.closest('[data-plush-style]'),filter=event.target.closest('[data-plush-filter]'),tab=event.target.closest('[data-plush-tab]'),piece=event.target.closest('[data-plush-piece]'),action=event.target.closest('[data-plush-action]');
  if(tab){const id=tab.dataset.plushTab;if(id!=='presets'&&!PlushDress.group(id))return;s.tab=id;plushDressPaint(`.plush-wardrobe-tabs [data-plush-tab="${id}"]`,'选择配件类别，当前穿搭保持不变。');return;}
  if(piece){const group=PlushDress.group(piece.dataset.plushPieceGroup),id=piece.dataset.plushPiece;if(!group?.items.some(o=>o.id===id))return;s.outfit={...s.outfit,[group.id]:id};s.style='mix';plushDressPaint(`[data-plush-piece-group="${group.id}"][data-plush-piece="${id}"]`,'已更换'+group.label+'，其他配件保持不变。');return;}
  if(style){const id=style.dataset.plushStyle;if(!orangePlushVariants.some(v=>v.id===id))return;s.style=id;s.outfit=PlushDress.preset(id);plushDressPaint(`[data-plush-style="${id}"]`,'已穿上'+plushVariant(id).label+'，还可以逐件调整。');return;}
  if(filter){const id=filter.dataset.plushFilter;if(!plushDressFilters.some(f=>f[0]===id))return;s.filter=id;plushDressPaint(`[data-plush-filter="${id}"]`,'衣橱筛选已更新，当前穿搭保持不变。');return;}
  if(!action)return;
  const name=action.dataset.plushAction;
  if(name==='reference'){showModal('<div class="merch-zoom"><h2>原始换装与配件参考</h2><img src="/yi-ke-juzi/assets/merch/orange-plush-accessories.png" alt="原始帽子、包袋、围巾与披肩参考"><p class="muted">自由换装使用经 AI 整理的透明图层，实物适配待确认。</p></div>');return;}
  if(name==='random'||name==='reset'){
    const before=PlushDress.key(s.outfit);s.outfit=name==='reset'?PlushDress.preset('basic'):Object.fromEntries(PlushDress.groups.map(g=>[g.id,g.items[1+Math.floor(Math.random()*(g.items.length-1))].id]));
    if(name==='random'&&PlushDress.key(s.outfit)===before){const hats=PlushDress.group('hat').items;s.outfit.hat=hats[(hats.findIndex(h=>h.id===s.outfit.hat)+1)%hats.length].id;}
    s.style=name==='reset'?'basic':'mix';plushDressPaint(`[data-plush-action="${name}"]`,name==='reset'?'已取下全部配件，回到基础橘子。':'帽子、服装和小包已随机组合，喜欢就保存。');return;
  }
  if(name==='save'||name==='purchase'){
    if(!savePlushDress()){document.getElementById('plush-dress-status').textContent='穿搭保存失败，请检查浏览器存储后重试。';return;}
    document.getElementById('plush-dress-status').textContent='已保存：'+PlushDress.labels(s.outfit).join(' / ');
    if(name==='purchase')openPurchase('orange-plush','add',action);else toast('完整穿搭已保存');
  }
});
