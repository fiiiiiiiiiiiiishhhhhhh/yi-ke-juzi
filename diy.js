const diySessions=new Map();
let diyLayerCounter=0;
const diyColors=[['original','原色'],['#68442F','栗棕'],['#667052','叶绿'],['#C5753F','柔橘'],['#FAF7EF','米白']];
let diySymbolCategory='全部',diySymbolQuery='';
function diySymbolButtons(){const symbols=diyFilterSymbols(diySymbolCategory,diySymbolQuery);return symbols.length?symbols.map(s=>`<button type="button" data-diy-add="${s.id}" aria-label="添加${s.label}符号" title="${s.label}"><img src="${s.image}" alt="" width="32" height="32" loading="lazy"><span>${s.label}</span></button>`).join(''):'<p class="diy-symbol-empty">没有找到图标。<button class="text-link" type="button" data-diy-symbol-reset>清除筛选</button></p>';}
function diySymbolLibrary(){return `<div class="diy-library"><div class="diy-library-heading"><h2>添加图标</h2><span>${diySymbols.length} 款 · 最多添加12个</span></div><label class="diy-symbol-search"><input class="input" type="search" id="diy-symbol-search" value="${esc(diySymbolQuery)}" placeholder="搜索橘子、叶片、雪花…" aria-label="搜索DIY图标" maxlength="40"></label><div class="diy-symbol-categories" aria-label="图标分类">${diySymbolGroups.map(group=>`<button type="button" data-diy-symbol-category="${group}" aria-pressed="${diySymbolCategory===group}">${group}</button>`).join('')}</div><div class="diy-symbol-list" id="diy-symbol-list">${diySymbolButtons()}</div><p class="diy-symbol-results" id="diy-symbol-results" role="status">${diyFilterSymbols(diySymbolCategory,diySymbolQuery).length} 款图标</p></div>`;}
function diyRefreshSymbolLibrary(){const list=document.getElementById('diy-symbol-list');if(!list)return;list.innerHTML=diySymbolButtons();document.getElementById('diy-symbol-results').textContent=diyFilterSymbols(diySymbolCategory,diySymbolQuery).length+' 款图标';document.querySelectorAll('[data-diy-symbol-category]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.diySymbolCategory===diySymbolCategory));}
function diySession(id){
  const product=merchDesigns.find(d=>d.id===id),profile=DiyModel.profile(id);
  if(!product||!profile)return null;
  if(!diySessions.has(id)){const draft=state.diyDrafts?.[id],selection=state.purchaseSelections?.[id]?.options||{},items=DiyModel.restore(draft,profile);diySessions.set(id,{product,profile,items,selected:items.at(-1)?.id||null,guide:false,packaging:soapPackaging(draft?.packaging??selection.packaging).id,view:'cover',coverMode:draft?NotebookMaterials.coverChoice(draft):selection.design==='custom'?'custom':'default',innerPage:NotebookMaterials.format(draft?.innerPage??selection.innerPage).id,planPreview:NotebookMaterials.plan(draft?.innerPage).id});}
  const session=diySessions.get(id);if(id==='orange-soap'&&!session.soapCore)SoapPackagingModel.attach(session,state.diyDrafts?.[id]);
  if(id==='orange-soap')initSoapRecipe(session,state.diyDrafts?.[id],state.purchaseSelections?.[id]?.options);
  if(id==='orange-sachet')sachetDraft(session);
  return diySessions.get(id);
}
function diyCurrent(){const id=document.querySelector('#diy-stage')?.dataset.product;return id?diySession(id):null;}
function diySelected(session){return session.items.find(item=>item.id===session.selected);}
function diyNotebook(session){return session.product.id==='orange-paper';}
function diyInnerView(session){return diyNotebook(session)&&['inner','plan'].includes(session.view);}
function diyDefaultCover(session){return diyNotebook(session)&&session.view==='cover'&&session.coverMode!=='custom';}
function diyPackageView(session){return session.product.id==='orange-soap'&&session.editorTarget==='packaging';}
function diyExportLabel(session){if(soapRecipeActive(session))return '导出正面与侧面';return diyPackageView(session)?'导出包装三视图':session.product.id==='orange-soap'?'导出皂面图':'导出预览图';}
function diyEditable(session){return !diyInnerView(session)&&!diyDefaultCover(session);}
function diyBase(session){if(diyPackageView(session))return {image:session.profile.blankImage,aspect:session.profile.aspect,crop:session.profile.crop,label:soapPackaging(session.packaging).label+' · '+session.profile.surface};const paper=diyInnerView(session),plan=session.view==='plan',page=plan?NotebookMaterials.plan(session.planPreview):NotebookMaterials.format(session.innerPage);return paper?{image:page.image,aspect:page.aspect,label:page.label+(plan?'配套页':'内页')}:diyDefaultCover(session)?NotebookMaterials.defaultCover:{image:session.profile.blankImage,aspect:session.profile.aspect,label:session.profile.surface};}
function diyBaseMarkup(base,name){return base.crop?`<div class="diy-base diy-pack-base"><img class="packaging-sheet" src="${base.image}" alt="${esc(name+' · '+base.label)}" style="left:${-100*base.crop.index}%"></div>`:`<img class="diy-base" src="${base.image}" alt="${esc(name+' · '+base.label)}">`;}
function diyPackagingViewPicture(session,view){const p=SoapPackagingModel.profile(session.packaging,view),items=session.packageDesigns[session.packaging][view].items;return `<span class="packaging-view-surface" style="aspect-ratio:${p.aspect}"><img class="packaging-sheet" src="${p.blankImage}" alt="" style="left:${-100*p.crop.index}%">${items.map(item=>`<span class="packaging-view-symbol" style="left:${item.x}%;top:${item.y}%;width:${item.size}%;transform:translate(-50%,-50%) rotate(${item.rotation}deg)"><img src="${DiyModel.dataUrl(DiyModel.symbolSvg(item,diySymbols))}" alt=""></span>`).join('')}</span>`;}
function diyPackagingViews(session){return SoapPackagingModel.views.map(view=>`<button type="button" data-soap-view="${view.id}" aria-pressed="${session.packView===view.id}" aria-label="编辑包装${view.label}">${diyPackagingViewPicture(session,view.id)}<span>${view.label}<small>${session.packageDesigns[session.packaging][view.id].items.length} 个图案</small></span></button>`).join('');}
function diySoapEditorSwitch(session){if(session.product.id!=='orange-soap')return '';return `<div class="soap-editor-switch" role="group" aria-label="定制对象"><button type="button" data-soap-target="soap" aria-pressed="${!diyPackageView(session)}">皂面 DIY</button><button type="button" data-soap-target="packaging" aria-pressed="${diyPackageView(session)}">包装 DIY</button></div>${diyPackageView(session)?`<section class="packaging-views" aria-label="包装三视图"><div class="diy-library-heading"><h2>三视图 · 分面设计</h2><span>点击一面开始编辑</span></div><div id="packaging-three-views">${diyPackagingViews(session)}</div><p>当前编辑：${SoapPackagingModel.views.find(view=>view.id===session.packView).label}，各面的图案独立保留。</p></section>`:''}`;}
function diyPaperCaption(session){return session.view==='plan'?'固定配套 · 年、月、周、日计划全部包含':'本子内页：'+NotebookMaterials.format(session.innerPage).label;}
function diyNotebookPicker(session){
  const page=NotebookMaterials.format(session.innerPage);
  return `<section class="notebook-picker notebook-cover-picker"><div class="diy-library-heading"><h2>本子封面</h2><span>默认 / 自定义</span></div><div class="notebook-cover-options"><button type="button" data-notebook-cover="default" aria-pressed="${session.coverMode!=='custom'}">阳光一号默认封面</button><button type="button" data-notebook-cover="custom" aria-pressed="${session.coverMode==='custom'}">白板 DIY</button></div></section>
  <section class="notebook-picker"><div class="diy-library-heading"><h2>本子内页</h2><span>4 种格式选一种</span></div><div class="notebook-options">${NotebookMaterials.formats.map(p=>`<button type="button" data-notebook-page="${p.id}" aria-pressed="${page.id===p.id}"><img src="${p.thumbnail}" alt="" width="50" height="71" loading="lazy"><span>${p.label}</span></button>`).join('')}</div><p class="notebook-selection">已选：${page.label} · ${page.note}</p><button class="text-link" type="button" data-diy-action="reference">查看装订与纸张参考 ↗</button></section>
  <section class="notebook-picker notebook-plan-set"><div class="diy-library-heading"><h2>配套计划</h2><span>全部包含</span></div><div class="notebook-options">${NotebookMaterials.plans.map(p=>`<button type="button" data-notebook-plan="${p.id}" aria-label="预览${p.label}，已包含" aria-pressed="${session.view==='plan'&&session.planPreview===p.id}"><img src="${p.thumbnail}" alt="" width="50" height="71" loading="lazy"><span>${p.label}</span><small>✓ 已包含</small></button>`).join('')}</div><p class="notebook-selection">年、月、周、日计划都带。点击只切换预览。</p></section>`;
}
function diyNotebookUpdate(session,view){session.view=view;render();document.querySelector(`[data-notebook-view="${view}"]`)?.focus({preventScroll:true});}
function diySoapPackaging(session){
  if(session.product.id!=='orange-soap')return '';
  const selected=soapPackaging(session.packaging);
  return `<section class="soap-packaging-picker" aria-labelledby="soap-packaging-title"><div class="diy-library-heading"><h2 id="soap-packaging-title">包装方案</h2><span>8 款可选</span></div><div class="soap-packaging-layout"><figure class="soap-packaging-selected">${soapPackagingPhoto(selected)}<figcaption><span>已选包装</span><b>${selected.label}</b></figcaption></figure><div class="soap-packaging-options" role="group" aria-label="选择香皂包装">${soapPackagingOptions.map(option=>`<button type="button" data-soap-packaging="${option.id}" aria-pressed="${option.id===selected.id}">${soapPackagingPhoto(option)}<span><small>${String(option.index+1).padStart(2,'0')}</small>${option.label}</span></button>`).join('')}</div></div><p>包装支持正面、右侧、背面 DIY。每款各面独立保存，切换款式保留已有设计。</p><button type="button" class="text-link" data-diy-action="packaging-reference">放大查看完整包装方案 ↗</button></section>`;
}
function diyPage(id){
  if(id==='orange-plush')return plushDressPage();
  const session=diySession(id);
  if(!session)return head('这款商品暂不支持预览')+'<section class="section"><a class="btn" href="#shop/merch">返回周边商品</a></section>';
  return diyCommercePage(session);
}
function diyControls(session){
  const item=diySelected(session);
  if(!item)return '<div class="diy-no-selection"><img src="/yi-ke-juzi/assets/brand/leaf.svg" alt="" width="40" height="40"><p>白板已就绪。<br>选择符号，开始你的设计。</p></div>';
  const z=session.profile.zone;
  const sliders=[['size','大小',4,36,1,'%'],['rotation','旋转',-180,180,1,'°'],['x','左右',z.x,z.x+z.w,.5,'%'],['y','上下',z.y,z.y+z.h,.5,'%']];
  return `<label>当前图层<select class="input" id="diy-layer">${session.items.map((layer,i)=>`<option value="${esc(layer.id)}" ${layer.id===item.id?'selected':''}>${i+1} · ${diySymbols.find(s=>s.id===layer.motif).label}</option>`).join('')}</select></label><div class="diy-color-picker"><span>颜色</span><div>${diyColors.map(([color,label])=>`<button type="button" data-diy-color="${color}" aria-label="${label}" aria-pressed="${item.color===color}" class="diy-swatch ${item.color===color?'selected':''}" style="--swatch:${color==='original'?'linear-gradient(135deg,#68442F 33%,#667052 33% 66%,#C5753F 66%)':color}"></button>`).join('')}<label class="diy-custom-color">自选<input type="color" id="diy-color" value="${item.color==='original'?'#68442F':item.color}"></label></div></div>${sliders.map(([field,label,min,max,step,unit])=>`<label class="diy-slider">${label}<span id="diy-value-${field}">${Math.round(item[field])}${unit}</span><input type="range" data-diy-field="${field}" min="${min}" max="${max}" step="${step}" value="${item[field]}" aria-label="${label}"></label>`).join('')}<div class="diy-layer-actions"><button class="btn light small" type="button" data-diy-action="duplicate">复制符号</button><button class="btn light small" type="button" data-diy-action="delete">删除符号</button></div><button class="text-link" type="button" data-diy-action="clear">清空本次预览</button>`;
}
function diyPaint(session,controls=false){
  updateSoap3D(session);diyCommerceSync(session);
  const overlay=document.getElementById('diy-overlay');if(!overlay)return;
  overlay.innerHTML=!diyEditable(session)?'':session.items.map(item=>`<button class="diy-layer ${item.id===session.selected?'selected':''}" type="button" data-diy-item="${esc(item.id)}" style="left:${item.x}%;top:${item.y}%;width:${item.size}%;transform:translate(-50%,-50%) rotate(${item.rotation}deg)" aria-label="${diySymbols.find(s=>s.id===item.motif).label}符号，可拖动或用方向键移动" aria-pressed="${item.id===session.selected}"><img src="${DiyModel.dataUrl(DiyModel.symbolSvg(item,diySymbols))}" alt="" draggable="false"></button>`).join('');
  document.getElementById('diy-count').textContent=diyInnerView(session)?diyPaperCaption(session):diyDefaultCover(session)?'阳光一号默认封面':session.items.length+' 个符号';
  if(controls)document.getElementById('diy-controls-body').innerHTML=diyControls(session);
  if(diyPackageView(session)){const views=document.getElementById('packaging-three-views');if(views)views.innerHTML=diyPackagingViews(session);}
  const item=diySelected(session);
  if(item)for(const field of ['size','rotation','x','y']){const input=document.querySelector(`[data-diy-field="${field}"]`),label=document.getElementById('diy-value-'+field);if(input)input.value=item[field];if(label)label.textContent=Math.round(item[field])+(field==='rotation'?'°':'%');}
  document.getElementById('diy-status').textContent='预览已更新，点击“保存方案”可保留。';
}
function mountDiy(id){
  const stage=document.querySelector('#diy-stage'),session=diySession(id);if(!stage||!session)return;if(soapRecipeActive(session)){mountSoapFormat(session);return;}
  diyPaint(session,true);mountSoap3D(session);document.getElementById('diy-status').textContent=diyInnerView(session)?(session.view==='plan'?'配套计划全部包含，查看页面不会改变配置。':'当前选择'+NotebookMaterials.format(session.innerPage).label+'本子内页，点击“保存方案”保留。'):state.diyDrafts?.[id]?.version===1?'旧方案已适配到白板，请检查位置后保存。':state.diyDrafts?.[id]?'已加载白板上的保存方案。':'当前为空白底板，选择符号开始设计。';
  if(diyDefaultCover(session))document.getElementById('diy-status').textContent='当前使用阳光一号默认封面，可保存配置或切换白板 DIY。';
  if(diyNotebook(session)&&NotebookMaterials.plans.some(p=>p.id===state.diyDrafts?.[id]?.innerPage))document.getElementById('diy-status').textContent='旧计划选款已归入固定配套，本子暂用空白格式，请确认后保存。';
  if(diyPackageView(session))document.getElementById('diy-status').textContent='正在设计'+soapPackaging(session.packaging).label+'的'+SoapPackagingModel.views.find(view=>view.id===session.packView).label+'，其他面的设计保留。';
  (stage.querySelector('.diy-base img')||stage.querySelector('.diy-base')).addEventListener('error',()=>{document.getElementById('diy-status').textContent='预览素材加载失败，请刷新后重试。';});
  let drag=null;
  stage.addEventListener('pointerdown',event=>{if(event.button!==0)return;const target=event.target.closest('[data-diy-item]');if(!target)return;const item=session.items.find(i=>i.id===target.dataset.diyItem);if(!item)return;session.selected=item.id;diyPaint(session,true);stage.querySelector(`[data-diy-item="${item.id}"]`)?.focus({preventScroll:true});const rect=stage.getBoundingClientRect();drag={pointer:event.pointerId,x:event.clientX,y:event.clientY,item:{...item},rect};stage.setPointerCapture(event.pointerId);event.preventDefault();});
  stage.addEventListener('pointermove',event=>{if(!drag||drag.pointer!==event.pointerId)return;session.items=DiyModel.change(session.items,drag.item.id,{x:drag.item.x+(event.clientX-drag.x)/drag.rect.width*100,y:drag.item.y+(event.clientY-drag.y)/drag.rect.height*100},session.profile);diyPaint(session);});
  const stop=event=>{if(drag?.pointer===event.pointerId){if(stage.hasPointerCapture(event.pointerId))stage.releasePointerCapture(event.pointerId);drag=null;}};
  stage.addEventListener('pointerup',stop);stage.addEventListener('pointercancel',stop);
  stage.addEventListener('keydown',event=>{const item=diySelected(session);if(!item||!event.target.closest('[data-diy-item]'))return;const step=event.shiftKey?5:1,moves={ArrowLeft:{x:item.x-step},ArrowRight:{x:item.x+step},ArrowUp:{y:item.y-step},ArrowDown:{y:item.y+step}};if(moves[event.key]){event.preventDefault();session.items=DiyModel.change(session.items,item.id,moves[event.key],session.profile);diyPaint(session);stage.querySelector(`[data-diy-item="${item.id}"]`)?.focus();}else if(event.key==='Delete'||event.key==='Backspace'){event.preventDefault();diyAction('delete',session);}});
}
function diyAction(action,session){
  const item=diySelected(session);
  if(!diyEditable(session)&&['clear','delete','duplicate'].includes(action))return;
  if(action==='save'){const previous=state.diyDrafts;state.diyDrafts={...(previous&&typeof previous==='object'&&!Array.isArray(previous)?previous:{}),[session.product.id]:{version:session.soapCore?4:2,items:(session.soapCore?session.soapCore.items:session.items).map(i=>({...i})),...(session.soapCore?{packaging:soapPackaging(session.packaging).id,packageDesigns:SoapPackagingModel.snapshot(session.packageDesigns),soapRecipe:previous?.[session.product.id]?.soapRecipe||null,soapDesignMode:session.soapDesigner==='legacy'?'legacy':'format',soap3dMaterial:session.soap3dMaterial==='original'?'original':'blank'}:{}),...(diySachet(session)?{sachet:Sachet.restore(sachetDraft(session))}:{}),...(diyNotebook(session)?{...NotebookMaterials.configuration(session.innerPage),coverMode:session.coverMode==='custom'?'custom':'default'}:{}),updatedAt:new Date().toISOString()}};if(!save()){state.diyDrafts=previous;return;}document.getElementById('diy-status').textContent=diyNotebook(session)?'已保存封面与本子格式，年／月／周／日计划全部包含。':'方案已保存在当前浏览器。';toast('DIY方案已保存');return;}
  if(action==='export'){exportDiy(session);return;}
  if(action==='packaging-reference'&&session.product.id==='orange-soap'){showModal(`<div class="merch-zoom"><h2>橘香皂 · 八款包装方案</h2><img src="${soapPackagingImage}" alt="纸套包装、抽屉纸盒、翻盖纸盒、开窗纸盒、圆筒纸罐、布袋包装、折纸包封、双皂礼盒"><p class="muted">你提供的包装方案参考。</p></div>`);return;}
  if(action==='reference'&&diyNotebook(session)){showModal(`<div class="merch-zoom"><h2>装订与纸张参考</h2><img src="${NotebookMaterials.reference}" alt="用户提供的笔记本装订与纸张参考"><p class="muted">你提供的效果参考，实际装订、尺寸与页数待确认。</p></div>`);return;}
  if(action==='reload'){const draft=state.diyDrafts?.[session.product.id];if(diySachet(session))session.sachet=Sachet.restore(draft?.sachet);if(session.soapCore){session.recipe=SoapRecipe.restore(draft?.soapRecipe);session.recipeSelected=null;session.soapDesigner=draft?.soapDesignMode==='legacy'?'legacy':'recipe';session.soapCore.items=DiyModel.restore(draft,session.soapCore.profile);session.soapCore.selected=session.soapCore.items.at(-1)?.id||null;session.packaging=soapPackaging(draft?.packaging).id;session.packageDesigns=SoapPackagingModel.restore(draft?.packageDesigns);session.soap3dMaterial=draft?.soap3dMaterial==='original'?'original':'blank';render();document.getElementById('diy-status').textContent='已恢复皂面、包装款式与各面设计。';return;}session.items=DiyModel.restore(draft,session.profile);session.selected=session.items.at(-1)?.id||null;session.innerPage=NotebookMaterials.format(draft?.innerPage).id;session.coverMode=NotebookMaterials.coverChoice(draft);if(diyNotebook(session)){render();document.getElementById('diy-status').textContent='已恢复封面与本子格式，配套计划仍全部包含。';return;}}
  if(action==='clear'){session.items=[];session.selected=null;}
  if(action==='delete'&&item){session.items=session.items.filter(i=>i.id!==item.id);session.selected=session.items.at(-1)?.id||null;}
  if(action==='duplicate'&&item){if(session.items.length>=12){toast('最多添加12个符号');return;}const id='diy-'+(++diyLayerCounter);session.items=DiyModel.add(session.items,item.motif,session.profile,id);session.items=DiyModel.change(session.items,id,{...item,x:item.x+1,y:item.y+1},session.profile);session.selected=id;}
  diyPaint(session,true);
  if(action==='clear')document.getElementById('diy-status').textContent='已重置为空白。点击“保存方案”可覆盖已存设计。';
}
async function exportSoapPackaging(session){
  if(session.packExporting)return;session.packExporting=true;
  const button=document.querySelector('[data-diy-action="export"]'),id=session.packaging,option=soapPackaging(id),p=SoapPackagingModel.profile(id),snapshot=SoapPackagingModel.snapshot(session.packageDesigns)[id];
  if(button){button.disabled=true;button.textContent='正在导出…';}
  try{
    const load=src=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('包装素材加载失败，请重试'));image.src=src;});
    const entries=SoapPackagingModel.views.flatMap((view,index)=>snapshot[view.id].items.map(item=>({item,index}))),[base,...symbols]=await Promise.all([load(p.blankImage),...entries.map(({item})=>load(DiyModel.dataUrl(DiyModel.symbolSvg(item,diySymbols))))]);
    const cellWidth=base.naturalWidth/3,height=base.naturalHeight,canvas=document.createElement('canvas');canvas.width=base.naturalWidth;canvas.height=height+64;const ctx=canvas.getContext('2d');ctx.drawImage(base,0,0);
    entries.forEach(({item,index},i)=>{const size=item.size/100*cellWidth;ctx.save();ctx.translate(index*cellWidth+item.x/100*cellWidth,item.y/100*height);ctx.rotate(item.rotation*Math.PI/180);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.94;ctx.drawImage(symbols[i],-size/2,-size/2,size,size);ctx.restore();});
    ctx.fillStyle='#FAF7EF';ctx.fillRect(0,height,canvas.width,64);ctx.fillStyle='#68442F';ctx.font='18px Microsoft YaHei, sans-serif';SoapPackagingModel.views.forEach((view,index)=>ctx.fillText(option.label+' · '+view.label+' · DIY位置示意',index*cellWidth+20,height+37));
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('导出失败，请重试')),'image/png'));const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='阳光一号-'+option.label+'-DIY三视图.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('包装三视图已导出');
  }catch(error){toast(error.message||'导出失败，请重试');}finally{session.packExporting=false;if(button){button.disabled=false;button.textContent=diyExportLabel(session);}}
}
async function exportDiy(session){
  if(soapRecipeActive(session))return exportSoapRecipe(session);
  if(diyPackageView(session))return exportSoapPackaging(session);
  const button=document.querySelector('[data-diy-action="export"]');if(button?.disabled)return;if(button){button.disabled=true;button.textContent='正在导出…';}
  try{
    const load=src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('图片加载失败，请重试'));img.src=src;});
    const view=diyBase(session),editable=diyEditable(session),items=!editable?[]:session.items.map(i=>({...i})),[base,...symbols]=await Promise.all([load(view.image),...items.map(i=>load(DiyModel.dataUrl(DiyModel.symbolSvg(i,diySymbols))))]);
    const canvas=document.createElement('canvas');canvas.width=base.naturalWidth;canvas.height=base.naturalHeight;const ctx=canvas.getContext('2d');ctx.drawImage(base,0,0);
    items.forEach((item,index)=>{const size=item.size/100*canvas.width;ctx.save();ctx.translate(item.x/100*canvas.width,item.y/100*canvas.height);ctx.rotate(item.rotation*Math.PI/180);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.94;ctx.drawImage(symbols[index],-size/2,-size/2,size,size);ctx.restore();});
    ctx.fillStyle='rgba(250,247,239,.9)';ctx.fillRect(0,canvas.height-40,canvas.width,40);ctx.fillStyle='#68442F';ctx.font='18px Microsoft YaHei, sans-serif';ctx.fillText(!editable?'阳光一号 · '+view.label+'预览示意':'阳光一号 · DIY位置示意',20,canvas.height-13);
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('导出失败，请重试')),'image/png'));
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=session.product.name+'-'+(!editable?view.label:'DIY')+'预览.png';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('预览图已导出');
  }catch(error){toast(error.message||'导出失败，请重试');}finally{if(button){button.disabled=false;button.textContent=diyExportLabel(session);}}
}
document.addEventListener('click',event=>{
  const session=diyCurrent();if(!session)return;
  const target=event.target.closest('[data-soap-target]');if(target&&session.soapCore&&['soap','packaging'].includes(target.dataset.soapTarget)){session.editorTarget=target.dataset.soapTarget;if(diyPackageView(session))session.guide=true;render();document.querySelector(`[data-soap-target="${session.editorTarget}"]`)?.focus({preventScroll:true});return;}
  const packView=event.target.closest('[data-soap-view]');if(packView&&session.soapCore&&SoapPackagingModel.views.some(view=>view.id===packView.dataset.soapView)){session.editorTarget='packaging';session.packView=packView.dataset.soapView;session.guide=true;render();document.querySelector(`[data-soap-view="${session.packView}"]`)?.focus({preventScroll:true});return;}
  const packaging=event.target.closest('[data-soap-packaging]');if(packaging&&session.product.id==='orange-soap'&&soapPackagingOptions.some(option=>option.id===packaging.dataset.soapPackaging)){session.packaging=packaging.dataset.soapPackaging;session.panel='symbols';session.editorTarget='packaging';session.guide=true;render();document.querySelector(`[data-soap-packaging="${session.packaging}"]`)?.focus({preventScroll:true});document.getElementById('diy-status').textContent='正在设计'+soapPackaging(session.packaging).label+'，点击“保存方案”保留各面图案。';return;}
  const category=event.target.closest('[data-diy-symbol-category]');if(category&&diySymbolGroups.includes(category.dataset.diySymbolCategory)){diySymbolCategory=category.dataset.diySymbolCategory;diyRefreshSymbolLibrary();return;}
  if(event.target.closest('[data-diy-symbol-reset]')){diySymbolCategory='全部';diySymbolQuery='';document.getElementById('diy-symbol-search').value='';diyRefreshSymbolLibrary();return;}
  const cover=event.target.closest('[data-notebook-cover]');if(cover&&diyNotebook(session)&&['default','custom'].includes(cover.dataset.notebookCover)){session.coverMode=cover.dataset.notebookCover;session.panel=session.coverMode==='custom'?'symbols':'styles';diyNotebookUpdate(session,'cover');document.querySelector(`[data-notebook-cover="${session.coverMode}"]`)?.focus({preventScroll:true});return;}
  const view=event.target.closest('[data-notebook-view]');if(view&&diyNotebook(session)&&['cover','inner','plan'].includes(view.dataset.notebookView)){diyNotebookUpdate(session,view.dataset.notebookView);return;}
  const page=event.target.closest('[data-notebook-page]');if(page&&diyNotebook(session)&&NotebookMaterials.formats.some(p=>p.id===page.dataset.notebookPage)){session.innerPage=page.dataset.notebookPage;diyNotebookUpdate(session,'inner');document.querySelector(`[data-notebook-page="${session.innerPage}"]`)?.focus({preventScroll:true});return;}
  const plan=event.target.closest('[data-notebook-plan]');if(plan&&diyNotebook(session)){session.planPreview=NotebookMaterials.plan(plan.dataset.notebookPlan).id;diyNotebookUpdate(session,'plan');document.querySelector(`[data-notebook-plan="${session.planPreview}"]`)?.focus({preventScroll:true});return;}
  if(!diyEditable(session)&&event.target.closest('[data-diy-add], [data-diy-color], [data-diy-item]'))return;
  const add=event.target.closest('[data-diy-add]');if(add){if(!DiyModel.motifs.includes(add.dataset.diyAdd))return;if(session.items.length>=12){toast('最多添加12个符号');return;}const id='diy-'+(++diyLayerCounter);session.items=DiyModel.add(session.items,add.dataset.diyAdd,session.profile,id);session.selected=id;diyPaint(session,true);}
  const action=event.target.closest('[data-diy-action]');if(action)diyAction(action.dataset.diyAction,session);
  const color=event.target.closest('[data-diy-color]');if(color&&session.selected){session.items=DiyModel.change(session.items,session.selected,{color:color.dataset.diyColor},session.profile);diyPaint(session,true);}
  const layer=event.target.closest('[data-diy-item]');if(layer&&session.selected!==layer.dataset.diyItem){session.selected=layer.dataset.diyItem;diyPaint(session,true);document.querySelector(`[data-diy-item="${session.selected}"]`)?.focus({preventScroll:true});}
});
document.addEventListener('input',event=>{
  if(event.target.id==='diy-symbol-search'){diySymbolQuery=event.target.value.slice(0,40);diyRefreshSymbolLibrary();return;}
  const session=diyCurrent();if(!session||!diyEditable(session))return;const field=event.target.dataset?.diyField;
  if(field&&session.selected){session.items=DiyModel.change(session.items,session.selected,{[field]:Number(event.target.value)},session.profile);diyPaint(session);}
  if(event.target.id==='diy-color'&&session.selected){session.items=DiyModel.change(session.items,session.selected,{color:event.target.value},session.profile);diyPaint(session);document.querySelectorAll('[data-diy-color]').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false');});}
});
document.addEventListener('change',event=>{
  if(event.target.id==='diy-product'){go('custom/'+encodeURIComponent(event.target.value));return;}
  const session=diyCurrent();if(!session)return;
  if(event.target.id==='diy-layer'){session.selected=event.target.value;diyPaint(session,true);}
  if(event.target.id==='diy-guide'){session.guide=event.target.checked;document.getElementById('diy-zone').hidden=!diyEditable(session)||!session.guide;}
});
