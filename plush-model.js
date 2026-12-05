// Wardrobe IDs are the only data accepted from storage or purchase options.
const PlushDress=(()=>{
  const asset='/yi-ke-juzi/assets/merch/plush-layers-v1/';
  const item=(id,label,rect,box,extra={})=>({id,label,rect,box,...extra}),none=label=>({id:'none',label});
  const groups=[
    {id:'hat',label:'帽子',sheet:asset+'hats.png',items:[none('不戴帽子'),
      item('leaf','叶片帽',[10,90,410,300],[295,350,680,340]),
      item('flower','粉色花帽',[423,90,407,290],[285,350,700,340]),
      item('snow','雪花针织帽',[45,270,1160,760],[290,330,690,370],{image:asset+'beanie.png'}),
      item('daisy','雏菊花帽',[10,465,420,320],[275,330,720,370]),
      item('straw','采橘草帽',[425,475,418,315],[230,330,810,365]),
      item('bucket','奶油渔夫帽',[840,480,410,315],[275,340,720,360]),
      item('beret','叶芽贝雷帽',[15,875,400,295],[300,340,675,340]),
      item('winter','雪花护耳帽',[425,825,410,360],[270,325,730,420]),
      item('rain','晴黄雨帽',[840,835,414,350],[265,330,740,380])]},
    {id:'clothes',label:'服装',sheet:asset+'clothes.png',items:[none('不穿服装'),
      item('leaf-cape','奶油叶片披肩',[10,135,420,250],[285,845,710,220]),
      item('snow-cape','蓝色雪花披肩',[430,135,410,245],[285,845,710,220]),
      item('daisy-dress','紫色雏菊裙',[840,75,405,330],[335,805,620,310]),
      item('gingham','采橘格纹背带裤',[35,430,390,360],[345,815,600,300]),
      item('overalls','绿色花朵背带裤',[440,430,390,360],[345,815,600,300]),
      item('apron','橘瓣小围裙',[840,430,405,360],[335,815,620,300]),
      item('vest','蓝色棉背心',[10,830,420,345],[305,840,680,280]),
      item('raincoat','晴黄雨衣',[435,830,405,340],[295,835,700,280]),
      item('scarf','叶绿小围巾',[850,865,395,310],[350,845,590,220])]},
    {id:'bag',label:'包袋',sheet:asset+'bags.png',items:[none('不带包袋'),
      item('orange','橘瓣小包',[10,135,410,250],[360,945,300,190],{color:'#e9a25b'}),
      item('lime','青橘小包',[430,135,400,250],[360,945,300,190],{color:'#8d9a69'}),
      item('flower','紫色花朵包',[845,90,400,310],[365,925,290,230],{color:'#b7a1c7'}),
      item('daisy','雏菊小挎包',[30,480,390,295],[370,925,285,220],{color:'#8b9c70'}),
      item('cream','奶油小挎包',[455,480,375,300],[370,925,275,220],{color:'#e6d1aa'}),
      item('cloud','云朵小包',[850,485,390,290],[370,925,285,220],{color:'#9dab7b'}),
      item('basket','采橘篮',[15,800,400,390],[300,865,300,280],{color:'#bb9570'}),
      item('backpack','探险背包',[430,800,400,390],[855,790,260,300],{color:'#596643',back:true}),
      item('cream-flower','奶油花朵包',[850,860,390,325],[365,925,290,230],{color:'#e6d1aa'})]}
  ];
  const presets={
    'leaf-cape':['leaf','leaf-cape','orange'],'flower-bag':['flower','none','flower'],
    'snow-cape':['snow','snow-cape','lime'],'daisy-dress':['daisy','daisy-dress','daisy'],
    'harvest-basket':['straw','gingham','basket'],'bucket-overalls':['bucket','overalls','cream'],
    'beret-apron':['beret','apron','none'],'winter-explorer':['winter','vest','backpack'],
    raincoat:['rain','raincoat','cloud'],basic:['none','none','none']
  };
  function group(id){return groups.find(g=>g.id===id);}
  function choice(groupId,id){return group(groupId)?.items.find(i=>i.id===id)||group(groupId)?.items[0];}
  function restore(raw){return Object.fromEntries(groups.map(g=>[g.id,choice(g.id,raw?.[g.id]).id]));}
  function preset(id){const values=presets[id]||presets['leaf-cape'];return Object.fromEntries(groups.map((g,i)=>[g.id,values[i]]));}
  function selection(options){return options?.style==='mix'?restore(options.outfit):preset(options?.style);}
  function labels(outfit){const clean=restore(outfit);return groups.map(g=>g.label+'：'+choice(g.id,clean[g.id]).label);}
  function key(outfit){return JSON.stringify(restore(outfit));}
  return {groups,group,choice,restore,preset,selection,labels,key};
})();
let plushLayerId=0;
function plushPieceSvg(groupId,id,box=null){
  const group=PlushDress.group(groupId),part=PlushDress.choice(groupId,id);if(!part?.rect)return '';
  const [x,y,w,h]=box||part.box;
  // Reveal the original body through garment neck openings while composing the UI layers.
  const necks={'leaf-cape':[.50,.19,.22,.10],'snow-cape':[.50,.19,.22,.10],'daisy-dress':[.50,.40,.22,.055],gingham:[.50,.35,.24,.06],overalls:[.50,.35,.24,.06],apron:[.50,.35,.24,.06],vest:[.50,.19,.25,.09],raincoat:[.50,.15,.22,.07],scarf:[.50,.18,.20,.09]};
  const neck=groupId==='clothes'&&necks[part.id],maskId='plush-neck-'+(++plushLayerId),[sx,sy,sw,sh]=part.rect;
  const mask=neck?`<defs><mask id="${maskId}" maskUnits="userSpaceOnUse" x="${sx}" y="${sy}" width="${sw}" height="${sh}"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="white"/><ellipse cx="${sx+sw*neck[0]}" cy="${sy+sh*neck[1]}" rx="${sw*neck[2]}" ry="${sh*neck[3]}" fill="black"/></mask></defs>`:'';
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${part.rect.join(' ')}" preserveAspectRatio="none" overflow="hidden" data-plush-layer="${groupId}" data-plush-part-id="${part.id}">${mask}<image href="${part.image||group.sheet}" width="1254" height="1254" ${neck?`mask="url(#${maskId})"`:''}/></svg>`;
}
function plushPartThumbnail(groupId,id){
  const part=PlushDress.choice(groupId,id);if(!part?.rect)return '<span class="plush-none-icon" aria-hidden="true">－</span>';
  return `<svg viewBox="0 0 200 160" aria-hidden="true" focusable="false">${plushPieceSvg(groupId,id,[12,10,176,140])}</svg>`;
}
function plushPreviewSvg(raw){
  const outfit=PlushDress.restore(raw),bag=PlushDress.choice('bag',outfit.bag);
  const strap=outfit.bag==='none'?'':bag.back?'<path d="M865 850 Q1000 920 900 1080"/>':'<path d="M870 855 Q760 940 472 1030"/>';
  return `<svg class="plush-composite" viewBox="180 0 940 1220" role="img" aria-label="橘子毛绒挂件自由搭配：${PlushDress.labels(outfit).join('，')}" xmlns="http://www.w3.org/2000/svg"><image href="/yi-ke-juzi/assets/merch/orange-plush-basic.png" x="0" y="0" width="1254" height="1254"/>${plushPieceSvg('clothes',outfit.clothes)}<g fill="none" stroke="${bag.color||'#aaa'}" stroke-width="22" stroke-linecap="round">${strap}</g>${plushPieceSvg('hat',outfit.hat)}${plushPieceSvg('bag',outfit.bag)}</svg>`;
}
