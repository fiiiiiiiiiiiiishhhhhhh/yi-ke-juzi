(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.DiyModel=model;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const motifs=(typeof module==='object'&&module.exports?require('./diy-symbols').symbols:diySymbols).map(symbol=>symbol.id);
  const profiles={
    'orange-paper':{aspect:1,zone:{x:28,y:19,w:44,h:62},surface:'空白纸本封面'},
    'orange-sachet':{aspect:1,zone:{x:34,y:45,w:32,h:25},surface:'空白香包正面'},
    'orange-soap':{aspect:1,zone:{x:24,y:35,w:52,h:30},surface:'空白皂面'},
    'orange-textile':{aspect:1,zone:{x:23,y:23,w:54,h:54},surface:'空白织物'},
    'snow-card':{aspect:1,zone:{x:29,y:20,w:42,h:60},surface:'空白心意卡'},
    'sharing-stickers':{aspect:1,zone:{x:23,y:23,w:54,h:54},surface:'空白贴纸底板'},
    'orchard-tote':{aspect:1,zone:{x:30,y:48,w:40,h:28},surface:'空白布袋正面'}
  };
  const legacyZones={
    'orange-paper':{x:54,y:16,w:30,h:32},'orange-sachet':{x:26,y:37,w:24,h:20},
    'orange-soap':{x:27,y:50,w:27,h:16},'orange-textile':{x:17,y:57,w:35,h:22},
    'snow-card':{x:24,y:20,w:52,h:64},'sharing-stickers':{x:15,y:15,w:70,h:70},
    'orchard-tote':{x:30,y:45,w:40,h:36}
  };
  for(const [id,p] of Object.entries(profiles)){p.blankImage='/yi-ke-juzi/assets/diy/'+id+'-blank.png';p.legacyZone=legacyZones[id];}
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const number=(v,fallback)=>Number.isFinite(Number(v))?Number(v):fallback;
  const color=v=>v==='original'||/^#[a-f0-9]{6}$/i.test(v||'')?v:'original';
  const profile=id=>profiles[id]||null;
  function normalize(item,p){
    if(!p||!motifs.includes(item?.motif))return null;
    const rotation=clamp(number(item.rotation,0),-180,180);
    const angle=rotation*Math.PI/180, factor=Math.abs(Math.cos(angle))+Math.abs(Math.sin(angle));
    const max=Math.min(36,p.zone.w/factor,p.zone.h/p.aspect/factor);
    const size=clamp(number(item.size,12),Math.min(4,max),max);
    const dx=size*factor/2,dy=dx*p.aspect;
    return {id:String(item.id||'symbol').slice(0,60),motif:item.motif,color:color(item.color),size,rotation,
      x:clamp(number(item.x,p.zone.x+p.zone.w/2),p.zone.x+dx,p.zone.x+p.zone.w-dx),
      y:clamp(number(item.y,p.zone.y+p.zone.h/2),p.zone.y+dy,p.zone.y+p.zone.h-dy)};
  }
  function restore(draft,p){
    if(!p||!Array.isArray(draft?.items))return [];
    return draft.items.slice(0,12).map((item,i)=>{
      if(draft.version===1&&item){const old=p.legacyZone,z=p.zone;item={...item,x:z.x+(number(item.x,old.x+old.w/2)-old.x)/old.w*z.w,y:z.y+(number(item.y,old.y+old.h/2)-old.y)/old.h*z.h,size:number(item.size,12)*z.w/old.w};}
      return normalize({...item,id:'layer-'+i},p);
    }).filter(Boolean);
  }
  function add(items,motif,p,id){if(items.length>=12||!motifs.includes(motif)||!p)return items;const offset=items.length%3;return [...items,normalize({id,motif,color:'original',size:12,x:p.zone.x+p.zone.w/2+offset,y:p.zone.y+p.zone.h/2+offset,rotation:0},p)];}
  function change(items,id,patch,p){return items.map(item=>item.id===id?normalize({...item,...patch,id:item.id,motif:item.motif},p):item);}
  function recolor(svg,value){const chosen=color(value);return chosen==='original'?svg:svg.replace(/(stroke|fill)="#[a-f0-9]{6}"/gi,(_,key)=>`${key}="${chosen}"`);}
  function dataUrl(svg){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}
  function symbolSvg(item,symbols){const symbol=symbols.find(s=>s.id===item.motif);return symbol?recolor(symbol.svg,item.color).replace('<svg ','<svg width="64" height="64" '):'';}
  function composeSvg(width,height,baseHref,items,symbols){
    const xml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image href="${xml(baseHref)}" width="${width}" height="${height}"/>${items.map(item=>{const size=item.size/100*width,svg=symbolSvg(item,symbols);return `<g transform="translate(${item.x/100*width} ${item.y/100*height}) rotate(${item.rotation})"><image href="${xml(dataUrl(svg))}" x="${-size/2}" y="${-size/2}" width="${size}" height="${size}"/></g>`;}).join('')}</svg>`;
  }
  return {motifs,profiles,profile,normalize,restore,add,change,recolor,dataUrl,symbolSvg,composeSvg};
});
