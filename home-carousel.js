const homeAds=[
  {id:'picking',title:['周末，一起摘橘子'],image:'/yi-ke-juzi/assets/home-picking-poster-v2.png',alt:'阳光一号·橘园时光。周末，一起摘橘子。牵着小手，把阳光装进果篮。阳光一号与叶帽橘子角色在果园采摘。',project:'orchard',cta:'预约采摘'},
  {id:'fresh',title:['把一箱阳光带回家'],image:'/yi-ke-juzi/assets/home-fresh-poster-v2.png',alt:'阳光一号·橘园时光。把一箱阳光带回家。挑一份甜橘，分享果园好滋味。阳光一号、叶帽橘子角色与鲜橘礼箱插画。',href:'#shop',cta:'选购鲜橘'},
  {id:'adventure',title:['果园小管家：丰收的秘密约定'],image:'/yi-ke-juzi/assets/home-orchard-promise-poster-v3.png',alt:'剧情互动小游戏。果园小管家：丰收的秘密约定。从春天到丰收，一起准备第一份礼物。阳光一号和橘小芽把叶纹礼物卡放进空果篮，新叶、橘花和成熟橘子串起成长线索。开启冒险。',href:'#orchard',cta:'开启冒险'}
];
function homeProjectMarkup(project){
  return `<div class="eyebrow">线下果园体验</div><h2>周末，一起摘橘子</h2><p>牵着小手，把阳光装进果篮。和家人一起认识果树、体验采摘。</p><p class="notice">采摘项目筹备中，暂未开放预约。具体时间、地点、费用及预约方式待公布。</p>`;
}
function homeAdLink(ad){
  const content=`<img class="home-ad-poster-image" src="${ad.image}" alt="${ad.alt}" width="1672" height="941" ${ad.id==='picking'?'fetchpriority="high"':'loading="lazy"'} draggable="false">`;
  return ad.project?`<button class="home-ad-poster" type="button" data-home-project="${ad.project}" aria-label="${ad.cta}">${content}</button>`:`<a class="home-ad-poster" href="${ad.href}" aria-label="${ad.cta}">${content}</a>`;
}
function homeAdIndex(index,delta=0){const number=Number(index)+Number(delta);return Number.isFinite(number)?((Math.trunc(number)%homeAds.length)+homeAds.length)%homeAds.length:0;}
let homeAdCurrent=0,homeCarouselDispose=null;
function homeCarouselMarkup(){return `<section class="home-carousel home-carousel-posters" id="home-carousel" aria-roledescription="轮播" aria-label="大邑橘子铺广告"><div class="home-ad-viewport">${homeAds.map((ad,i)=>`<article class="home-ad-slide home-ad-${ad.id}" data-home-slide="${i}" aria-roledescription="幻灯片" aria-label="${i+1} / ${homeAds.length}" ${i===homeAdCurrent?'':'hidden'}>${homeAdLink(ad)}</article>`).join('')}</div><div class="home-ad-controls"><div class="home-ad-dots" aria-label="选择广告">${homeAds.map((ad,i)=>`<button type="button" data-home-ad-to="${i}" aria-label="查看第${i+1}幅广告：${ad.title.join('')}" aria-pressed="${i===homeAdCurrent}"><span></span></button>`).join('')}</div><div class="home-ad-transport"><span id="home-ad-count">${String(homeAdCurrent+1).padStart(2,'0')} / ${String(homeAds.length).padStart(2,'0')}</span><button type="button" data-home-ad-prev aria-label="上一幅广告"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><button type="button" data-home-ad-next aria-label="下一幅广告"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button></div></div><p class="sr-only" id="home-ad-announcement" role="status" aria-live="polite"></p></section>`;}
function unmountHomeCarousel(){if(homeCarouselDispose)homeCarouselDispose();homeCarouselDispose=null;}
function mountHomeCarousel(){
  unmountHomeCarousel();const root=document.querySelector('#home-carousel');if(!root)return;
  const media=window.matchMedia?.('(prefers-reduced-motion: reduce)'),projectDialog=document.querySelector('#modal');let reduced=!!media?.matches,hover=false,focused=false,visible=true,drag=null,timer=null,disposed=false,swipeClickBlocked=false;
  const listeners=[];const listen=(el,type,fn)=>{el.addEventListener(type,fn);listeners.push(()=>el.removeEventListener(type,fn));};
  const stop=()=>{if(timer!==null){clearTimeout(timer);timer=null;}};
  const canPlay=()=>!disposed&&!reduced&&!hover&&!focused&&!drag&&visible&&!document.hidden&&!projectDialog?.open;
  function schedule(){stop();if(canPlay())timer=setTimeout(()=>{timer=null;show(homeAdCurrent+1,false);},6000);}
  function paint(){root.querySelectorAll('[data-home-slide]').forEach((slide,i)=>{slide.hidden=i!==homeAdCurrent;});root.querySelectorAll('[data-home-ad-to]').forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===homeAdCurrent)));root.querySelector('#home-ad-count').textContent=String(homeAdCurrent+1).padStart(2,'0')+' / '+String(homeAds.length).padStart(2,'0');}
  function show(index,announce=true){homeAdCurrent=homeAdIndex(index);paint();if(announce)root.querySelector('#home-ad-announcement').textContent='第'+(homeAdCurrent+1)+'幅：'+homeAds[homeAdCurrent].title.join('');schedule();}
  listen(root,'click',event=>{if(swipeClickBlocked&&event.target.closest('.home-ad-poster')){swipeClickBlocked=false;event.preventDefault();return;}const project=event.target.closest('[data-home-project]');if(project){showModal(homeProjectMarkup(project.dataset.homeProject));stop();return;}const to=event.target.closest('[data-home-ad-to]');if(to){show(Number(to.dataset.homeAdTo));return;}if(event.target.closest('[data-home-ad-prev]'))show(homeAdCurrent-1);if(event.target.closest('[data-home-ad-next]'))show(homeAdCurrent+1);});
  if(projectDialog)listen(projectDialog,'close',schedule);
  listen(root,'keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(homeAdCurrent+(event.key==='ArrowLeft'?-1:1));}else if(event.key==='Home'||event.key==='End'){event.preventDefault();show(event.key==='Home'?0:homeAds.length-1);}});
  listen(root,'pointerenter',event=>{if(event.pointerType==='mouse'){hover=true;stop();}});listen(root,'pointerleave',event=>{if(event.pointerType==='mouse'){hover=false;schedule();}});
  listen(root,'focusin',()=>{focused=true;stop();});listen(root,'focusout',event=>{if(!root.contains(event.relatedTarget)){focused=false;schedule();}});
  listen(document,'visibilitychange',schedule);
  const viewport=root.querySelector('.home-ad-viewport');
  listen(viewport,'pointerdown',event=>{swipeClickBlocked=false;const poster=event.target.closest('.home-ad-poster');if(event.pointerType!=='touch'||(event.target.closest('a,button')&&!poster))return;const capture=poster||viewport;drag={id:event.pointerId,x:event.clientX,y:event.clientY,capture};capture.setPointerCapture?.(event.pointerId);stop();});
  listen(viewport,'pointerup',event=>{if(!drag||drag.id!==event.pointerId)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y,capture=drag.capture;drag=null;if(capture.hasPointerCapture?.(event.pointerId))capture.releasePointerCapture(event.pointerId);if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swipeClickBlocked=true;show(homeAdCurrent+(dx<0?1:-1));}else{swipeClickBlocked=Math.abs(dx)>10||Math.abs(dy)>10;schedule();}});
  listen(viewport,'pointercancel',()=>{drag=null;schedule();});
  // Let vertical page scrolling work normally during a touch gesture.
  const mediaChange=event=>{reduced=event.matches;paint();schedule();};media?.addEventListener?.('change',mediaChange);
  let observer=null;if(typeof IntersectionObserver==='function'){observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;schedule();},{threshold:.1});observer.observe(root);}
  homeCarouselDispose=()=>{disposed=true;stop();listeners.forEach(remove=>remove());media?.removeEventListener?.('change',mediaChange);observer?.disconnect();};
  paint();schedule();
}
if(typeof module==='object'&&module.exports)module.exports={ads:homeAds,index:homeAdIndex};
