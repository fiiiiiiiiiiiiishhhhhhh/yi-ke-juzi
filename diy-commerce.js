// Shopping-oriented editor shell. Editing data remains owned by diy.js and DiyModel.
const diyCommercePanels=[['styles','款式'],['symbols','图案'],['adjust','调整'],['review','方案']];
function diyCommerceSteps(session){return diySachet(session)?[['styles','外观'],['ingredients','香料'],['symbols','图案'],['adjust','调整'],['review','方案']]:diyCommercePanels;}
function diyCommercePanel(session){return diyCommerceSteps(session).some(([id])=>id===session.panel)?session.panel:'styles';}
function diyCommerceConfiguration(session){
  if(session.soapCore)return (session.soapDesigner==='legacy'?'经典方皂':SoapRecipe.shape(session.recipe?.shape).label)+' / '+soapPackaging(session.packaging).label;
  if(diyNotebook(session))return (session.coverMode==='custom'?'DIY 封面':'默认封面')+' / '+NotebookMaterials.format(session.innerPage).label+'内页';
  if(diySachet(session))return '香包外观 / '+sachetSummary(session);
  return session.product.name+' / DIY 图案';
}
function diyCommerceReview(session){
  const soap=!!session.soapCore,notebook=diyNotebook(session);
  const counts=soap?SoapPackagingModel.views.map(view=>[view.label,session.packageDesigns[session.packaging][view.id].items.length]):[];
  return `<div class="diy-review-card"><div class="diy-review-heading"><img src="/yi-ke-juzi/assets/brand/citrus.svg" alt=""><div><b>${session.product.name}</b><span>你的定制方案</span></div><small>价格待定</small></div><dl><div><dt>${soap?'皂型与包装':notebook?'封面与内页':'定制款式'}</dt><dd>${esc(diyCommerceConfiguration(session))}</dd></div><div><dt>${soap?'皂面图案':'设计图案'}</dt><dd>${notebook&&session.coverMode!=='custom'?'使用默认封面':(soap?session.soapCore.items:session.items).length+' 个符号'}</dd></div>${counts.map(([label,count])=>`<div><dt>包装${label}</dt><dd>${count} 个符号</dd></div>`).join('')}${diySachet(session)?sachetReview(session):''}${notebook?'<div><dt>固定配套</dt><dd>年、月、周、日计划 · 全部包含</dd></div>':''}</dl></div><p class="diy-review-note">确认选款时会保存当前设计，并带入数量选择。定价前仅记录选款，暂不付款。</p>${typeof familyReviewNote==="function"?familyReviewNote(session.product.id):""}`;
}
function diyCommerceSurfaces(session){
  if(session.soapCore)return `<div class="diy-commerce-surfaces" role="group" aria-label="定制对象"><button type="button" data-soap-target="soap" aria-pressed="${!diyPackageView(session)}">皂面设计</button><button type="button" data-soap-target="packaging" aria-pressed="${diyPackageView(session)}">包装设计</button><button type="button" data-soap-design-mode="recipe">皂制配件</button></div>${diyPackageView(session)?`<div class="packaging-views diy-commerce-faces"><div id="packaging-three-views">${diyPackagingViews(session)}</div></div>`:''}`;
  if(diyNotebook(session))return `<div class="diy-commerce-surfaces notebook-view-switch" role="group" aria-label="笔记本预览">${[['cover','封面'],['inner','内页'],['plan','配套计划']].map(([id,label])=>`<button type="button" data-notebook-view="${id}" aria-pressed="${session.view===id}">${label}</button>`).join('')}</div>`;
  return '';
}
function diyCommerceExplanation(session){
  if(diySachet(session))return '外观图案与香料选择独立保存。清单内香料可多选，用量、配比、面料与尺寸待制作确认。香料未配置时，可先保存外观设计。';
  if(diyInnerView(session))return '本子常规内页在四种格式中选一种，年、月、周、日计划全部配套。尺寸、页数与装订方式待补充。';
  if(diyDefaultCover(session))return '默认封面使用你提供的原图，保留纸纹、标志与文字。选择白板 DIY 可自由添加符号。';
  if(diyPackageView(session))return '包装三视图为 AI 空白示意，各面独立保存。请在可设计区域内添加图案，避开开窗、系带和结构边缘；曲面和折痕处以打样效果为准。';
  if(session.soapCore)return '当前为经典方皂。3D使用你提供的模型，图案应用在正面。白板材质隐藏原始颜色贴图，模型浮雕仍保留。包装设计与皂面独立保存。';
  return '白板为未印图示意。符号可拖动，方向键微调。各材质实际制作方式待确认。';
}
function diyCommercePage(session){
  if(soapRecipeActive(session))return soapFormatPage(session);
  const id=session.product.id,p=session.product,base=diyBase(session),z=session.profile.zone,editable=diyEditable(session),panel=diyCommercePanel(session),notebook=diyNotebook(session),steps=diyCommerceSteps(session),sachet=diySachet(session);
  return `<section class="section diy-page diy-commerce" data-diy-commerce="${id}" ${sachet?'data-sachet-custom':''}>
    <div class="diy-commerce-header"><a href="#shop/merch/${id}" aria-label="返回商品详情">${productDetailIcon('back')}</a><div><h1>DIY 定制</h1><span>${p.name}</span></div><button type="button" data-diy-panel="review" aria-label="查看完整定制方案">查看方案</button></div>
    <div class="diy-commerce-workspace">
      <div class="diy-preview diy-commerce-preview">
        ${diyCommerceSurfaces(session)}
        <div class="diy-surface-title"><span>${esc(base.label)}</span>${editable?`<button type="button" class="text-link" data-diy-action="clear">${diyPackageView(session)?'清空当前面':'重置为空白'}</button>`:'<span>原图预览</span>'}</div>
        <div class="diy-commerce-canvas">
          ${soap3DMarkup(session)}
          <div ${diySoap3D(session)&&session.soapPreview!=='flat'?'hidden':''} class="diy-stage ${!editable?'notebook-inner-stage':''}" id="diy-stage" data-product="${id}" style="--diy-aspect:${base.aspect}">${diyBaseMarkup(base,p.name)}<div class="diy-zone" id="diy-zone" style="left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%" ${session.guide&&editable?'':'hidden'}><span>可设计区域</span></div><div class="diy-overlay" id="diy-overlay" ${!editable?'hidden':''}></div></div>
        </div>
        <div class="diy-stage-caption"><label ${!editable||(diySoap3D(session)&&session.soapPreview!=='flat')?'hidden':''}><input type="checkbox" id="diy-guide" ${session.guide?'checked':''}> 设计区域</label><span id="diy-count">${diyInnerView(session)?diyPaperCaption(session):diyDefaultCover(session)?'阳光一号默认封面':session.items.length+' 个符号'}</span><button class="diy-selected-chip" type="button" data-diy-panel="adjust" id="diy-selected-chip" ${!diySelected(session)||!editable?'hidden':''}>调整已选图案 ›</button></div>
      </div>
      <aside class="diy-commerce-toolbox" aria-label="定制工具">
        <div class="diy-commerce-tabs" role="tablist" aria-label="定制步骤">${steps.map(([key,label],i)=>`<button type="button" role="tab" id="diy-tab-${key}" data-diy-panel="${key}" aria-selected="${panel===key}" aria-controls="diy-panel-${key}" tabindex="${panel===key?'0':'-1'}"><small>${String(i+1).padStart(2,'0')}</small>${label}</button>`).join('')}</div>
        <div class="diy-commerce-panels">
          <section class="diy-commerce-panel" id="diy-panel-styles" role="tabpanel" aria-labelledby="diy-tab-styles" ${panel==='styles'?'':'hidden'}>
            <div class="diy-panel-heading"><h2>先选好款式</h2><span>切换款式保留设计</span></div>
            ${session.soapCore?'<div class="diy-soap-style"><svg viewBox="0 191 384 315" aria-hidden="true"><image href="/yi-ke-juzi/assets/merch/orange-soap-shapes.png" width="1536" height="1024"/></svg><span><b>经典方皂</b><small>当前皂面定制支持此造型</small></span><a href="#shop/merch/orange-soap">其他皂型 ›</a></div>':''}
            ${diySoapPackaging(session)}${notebook?diyNotebookPicker(session):''}${sachet?sachetStylePicker(session):''}
            ${!session.soapCore&&!notebook&&!sachet?'<p class="diy-panel-intro">从空白底板开始，把喜欢的品牌符号放到商品上。</p>':''}
            <button type="button" class="btn diy-step-next" data-diy-panel="${sachet?'ingredients':editable?'symbols':'review'}">下一步 · ${sachet?'选择香料':editable?'添加图案':'确认方案'}</button>
            <details class="diy-other-products"><summary>换一个商品定制</summary><label class="diy-product-choice">定制商品<select class="input" id="diy-product">${merchDesigns.filter(d=>DiyModel.profile(d.id)).map(d=>`<option value="${d.id}" ${d.id===id?'selected':''}>${d.name}${d.id==='orange-paper'?' · 笔记本':''}</option>`).join('')}</select></label></details>
          </section>
          ${sachet?`<section class="diy-commerce-panel" id="diy-panel-ingredients" role="tabpanel" aria-labelledby="diy-tab-ingredients" ${panel==='ingredients'?'':'hidden'}>${sachetIngredientsPanel(session)}</section>`:''}
          <section class="diy-commerce-panel diy-symbol-panel" id="diy-panel-symbols" role="tabpanel" aria-labelledby="diy-tab-symbols" ${panel==='symbols'?'':'hidden'}>
            ${!editable?`<div class="diy-readonly-prompt"><img src="/yi-ke-juzi/assets/brand/leaf.svg" alt=""><h2>${diyDefaultCover(session)?'想设计自己的封面？':'当前是内页预览'}</h2><p>内页与配套计划保留原有排版。切换白板封面，即可添加品牌符号。</p><button type="button" class="btn" data-notebook-cover="custom">开始白板 DIY</button></div>`:''}
            <div ${!editable?'hidden':''}>${diySymbolLibrary()}<p class="diy-panel-tip">点击添加图案，在预览中拖动位置；点“调整”可改颜色与大小。</p>${sachet?'<button type="button" class="btn diy-step-next" data-diy-panel="adjust">下一步 · 调整图案</button>':''}</div>
          </section>
          <section class="diy-commerce-panel" id="diy-panel-adjust" role="tabpanel" aria-labelledby="diy-tab-adjust" ${panel==='adjust'?'':'hidden'}>
            <div class="diy-controls-top"><h2>调整已选图案</h2><button type="button" class="text-link" data-diy-panel="symbols">再加一个 ↗</button></div>
            <div id="diy-controls-body" ${!editable?'hidden':''}>${diyControls(session)}</div>
            ${!editable?'<p class="diy-panel-tip">当前封面或内页使用原素材，切换白板 DIY 后可以调整图案。</p>':''}${sachet?'<button type="button" class="btn diy-step-next" data-diy-panel="review">下一步 · 确认方案</button>':''}
          </section>
          <section class="diy-commerce-panel" id="diy-panel-review" role="tabpanel" aria-labelledby="diy-tab-review" ${panel==='review'?'':'hidden'}>
            <div class="diy-panel-heading"><h2>确认你的设计</h2><button type="button" class="text-link" data-diy-action="reload">恢复已存方案</button></div>
            <div id="diy-review-summary">${diyCommerceReview(session)}</div>
            <div class="diy-review-actions"><button class="btn light small" type="button" data-diy-action="export" ${session.packExporting?'disabled':''}>${diyExportLabel(session)}</button><button class="text-link" type="button" data-diy-panel="symbols">继续编辑 ↗</button></div>
            <details class="diy-preview-notes"><summary>预览与制作说明</summary><p>${diyCommerceExplanation(session)}</p></details>
          </section>
        </div>
      </aside>
    </div>
    <div class="diy-commerce-footer diy-purchase-bar"><div class="diy-commerce-status"><span id="diy-config-summary">${esc(diyCommerceConfiguration(session))}</span><small>价格待定 · 当前仅保存选款</small><p class="diy-status" id="diy-status" role="status"></p></div><div class="diy-commerce-actions"><button class="diy-save-action" type="button" data-diy-action="save">${productDetailIcon('list')}<span>保存方案</span></button><div><button class="btn light" type="button" data-diy-purchase="${id}" data-purchase-intent="add">加入购物袋</button><button class="btn" type="button" data-diy-purchase="${id}" data-purchase-intent="buy">确认选款</button></div></div></div>
  </section>`;
}
function diyCommerceSync(session){
  const root=document.querySelector('[data-diy-commerce]');if(!root)return;
  const review=root.querySelector('#diy-review-summary'),config=root.querySelector('#diy-config-summary'),chip=root.querySelector('#diy-selected-chip');
  if(review)review.innerHTML=diyCommerceReview(session);if(config)config.textContent=diyCommerceConfiguration(session);
  if(diySachet(session))sachetSync(session);
  if(chip){const item=diySelected(session);chip.hidden=!item||!diyEditable(session);if(item)chip.textContent=(diySymbols.find(s=>s.id===item.motif)?.label||'图案')+' · 调整 ›';}
}
function setDiyCommercePanel(session,panel,focus=false){
  if(!diyCommerceSteps(session).some(([id])=>id===panel))return;
  session.panel=panel;const root=document.querySelector('[data-diy-commerce]');if(!root)return;
  root.querySelectorAll('[role="tab"][data-diy-panel]').forEach(tab=>{const selected=tab.dataset.diyPanel===panel;tab.setAttribute('aria-selected',selected);tab.setAttribute('tabindex',selected?'0':'-1');if(selected&&focus)tab.focus({preventScroll:true});});
  for(const [id] of diyCommerceSteps(session)){const node=root.querySelector('#diy-panel-'+id);if(node)node.hidden=id!==panel;}
  const scroller=root.querySelector('.diy-commerce-panels');if(scroller)scroller.scrollTop=0;
  diyCommerceSync(session);
}
let diyCommerceDispose=null;
function unmountDiyCommerce(){diyCommerceDispose?.();diyCommerceDispose=null;}
function mountDiyCommerce(){
  const root=document.querySelector('[data-diy-commerce]'),viewport=window.visualViewport;if(!root||!viewport)return;
  const resize=()=>{root.style.setProperty('--diy-viewport-height',Math.round(viewport.height)+'px');root.classList.toggle('diy-keyboard-open',window.innerHeight-viewport.height>140);};
  viewport.addEventListener('resize',resize);resize();diyCommerceDispose=()=>viewport.removeEventListener('resize',resize);
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-diy-panel]');if(!button)return;const session=diyCurrent();if(session)setDiyCommercePanel(session,button.dataset.diyPanel);});
document.addEventListener('keydown',event=>{
  const tab=event.target.closest('[role="tab"][data-diy-panel]');if(!tab)return;
  const keys=['ArrowLeft','ArrowRight','Home','End'];if(!keys.includes(event.key))return;
  const session=diyCurrent();if(!session)return;const steps=diyCommerceSteps(session),index=steps.findIndex(([id])=>id===tab.dataset.diyPanel);event.preventDefault();const target=event.key==='Home'?0:event.key==='End'?steps.length-1:(index+(event.key==='ArrowLeft'?-1:1)+steps.length)%steps.length;setDiyCommercePanel(session,steps[target][0],true);
});
