(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CoCreate=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const KEY='dayi-cocreate-v1',MAX_LAYERS=12,MAX_WORKS=12;
  const stickers=[
    {id:'yangguang',name:'阳光一号',chapter:0,image:'/yi-ke-juzi/assets/orchard-game/yangguang.png'},
    {id:'xiaoya',name:'橘小芽',chapter:0,image:'/yi-ke-juzi/assets/orchard-game/xiaoya.png'},
    {id:'citrus',name:'一瓣橘甜',chapter:0,image:'/yi-ke-juzi/assets/brand/citrus.svg'},
    {id:'leaf',name:'橘园新叶',chapter:0,image:'/yi-ke-juzi/assets/brand/leaf.svg'},
    {id:'mountain',name:'家乡的山',chapter:0,image:'/yi-ke-juzi/assets/brand/mountain.svg'},
    {id:'rain',name:'雨后的小发现',chapter:1,image:'/yi-ke-juzi/assets/orchard-icons/droplets.svg'},
    {id:'sunleaf',name:'绿叶小工坊',chapter:2,image:'/yi-ke-juzi/assets/brand/diy/a-leaf-sun-sprig.svg'},
    {id:'blossom',name:'花果成长记',chapter:3,image:'/yi-ke-juzi/assets/brand/flower.svg'},
    {id:'harvest',name:'丰收纪念章',chapter:4,image:'/yi-ke-juzi/assets/brand/diy/a-citrus-circle.svg'},
    {id:'aroma',name:'橘香小档案',chapter:5,image:'/yi-ke-juzi/assets/brand/diy/a-citrus-crescent.svg'}
  ];
  const papers=[
    {id:'blank',name:'橘乡空白页',chapter:0,color:'#fff9eb',accent:'#d19455',prompt:'今天的发现，由我们来摆一摆。'},
    {id:'rain',name:'雨后观察页',chapter:1,color:'#f3f3e4',accent:'#849877',prompt:'水找到出口，发现留在这里。'},
    {id:'leaf',name:'绿叶方格页',chapter:2,color:'#f1f3df',accent:'#758a5c',prompt:'一片叶子，也藏着大大的工坊。'},
    {id:'flower',name:'花果记录页',chapter:3,color:'#faf1dc',accent:'#b69962',prompt:'把同一根枝条的变化记下来。'},
    {id:'harvest',name:'丰收分享页',chapter:4,color:'#f9edda',accent:'#c58b4e',prompt:'这一季的照料，装进一筐故事。'},
    {id:'aroma',name:'橘香档案页',chapter:5,color:'#f7efd9',accent:'#b8834e',prompt:'气味、家乡与品种，分别留下记忆。'}
  ];
  papers.push(...[{"id":"creative-sun","name":"晴光橘园页","chapter":0,"coin":"creative-sun","price":20,"color":"#fff0c9","accent":"#ca8d38","prompt":"把探索收获留在这一页。"},{"id":"creative-leaf","name":"叶脉手账页","chapter":0,"coin":"creative-leaf","price":25,"color":"#e3efd4","accent":"#6d8e58","prompt":"把探索收获留在这一页。"},{"id":"creative-flower","name":"花果纪念页","chapter":0,"coin":"creative-flower","price":30,"color":"#fae8e1","accent":"#b58275","prompt":"把探索收获留在这一页。"}]);
  const products=[
    {id:'orange-paper',name:'亲子观察手账',chapter:0,note:'保留整页拼贴，作为手账封面设计意向。'},
    {id:'orange-soap',name:'橘香皂包装',chapter:5,note:'保留包装图案与橘香意向；配方、工艺和报价待确认。'}
  ];
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const num=(value,fallback)=>Number.isFinite(Number(value))?Number(value):fallback;
  const clean=(value,max)=>Array.from(typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' ').trim():'').slice(0,max).join('');
  const id=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{1,70}$/.test(value)?value:'';
  const uid=prefix=>prefix+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
  const chapterCount=value=>clamp(Math.floor(num(value&&typeof value==='object'?value.completed:value,0)),0,5);
  const allowed=(item,value)=>item.coin?Array.isArray(value?.owned)&&value.owned.includes(item.coin):item.chapter<=chapterCount(value);
  const sticker=key=>stickers.find(x=>x.id===key);
  const paper=key=>papers.find(x=>x.id===key)||papers[0];
  const image=(key,native=false)=>native?'/yi-ke-juzi/assets/co-create/'+key+'.png':sticker(key)?.image||'';
  function layer(raw,index=0){
    if(!raw||!sticker(raw.motif))return null;
    const rotation=clamp(num(raw.rotation,0),-180,180),a=rotation*Math.PI/180,factor=Math.abs(Math.cos(a))+Math.abs(Math.sin(a));
    const size=clamp(num(raw.size,24),12,34),dx=size*factor/2,dy=dx*.8;
    return {id:id(raw.id)||'layer-'+index,motif:raw.motif,size,rotation,x:clamp(num(raw.x,50),5+dx,95-dx),y:clamp(num(raw.y,58),23+dy,91-dy)};
  }
  function normalize(raw={}){
    raw=raw&&typeof raw==='object'?raw:{};
    const items=[],seen=new Set();
    for(const [index,value] of (Array.isArray(raw.items)?raw.items:[]).slice(0,MAX_LAYERS).entries()){
      const item=layer(value,index);if(!item)continue;if(seen.has(item.id))item.id='layer-'+index+'-copy';seen.add(item.id);items.push(item);
    }
    return {id:id(raw.id),title:clean(raw.title,18)||'我们的橘园手账',paper:paper(raw.paper).id,items};
  }
  function initial(){return normalize({items:[{id:'first-ip',motif:'yangguang',x:30,y:67,size:32},{id:'first-fruit',motif:'citrus',x:66,y:44,size:25,rotation:-12},{id:'first-leaf',motif:'leaf',x:65,y:73,size:20,rotation:18}]});}
  function decode(raw){
    if(raw===null||raw===undefined||raw==='')return {version:1,draft:initial(),works:[],orders:[],modeDrafts:{}};
    if(typeof raw==='string')raw=JSON.parse(raw);
    if(!raw||typeof raw!=='object'||Array.isArray(raw)||raw.version!==1)throw Error('共创存档暂时无法读取，请重试。原作品会保留。');
    const works=(Array.isArray(raw.works)?raw.works:[]).filter(w=>w&&id(w.id)).slice(0,MAX_WORKS).map(w=>({...normalize(w),updatedAt:clean(w.updatedAt,30)}));
    const orders=(Array.isArray(raw.orders)?raw.orders:[]).filter(o=>o&&id(o.id)&&products.some(p=>p.id===o.product)&&o.snapshot).slice(0,20).map(o=>({...o,id:id(o.id),snapshot:normalize(o.snapshot),status:'待确认'}));
    const modeDrafts={};for(const mode of ['notebook','soap'])if(raw.modeDrafts?.[mode])modeDrafts[mode]=normalize(raw.modeDrafts[mode]);
    return {version:1,draft:raw.draft?normalize(raw.draft):initial(),works,orders,modeDrafts};
  }
  function access(count){const n=chapterCount(count);return {completed:n,stickers:stickers.map(s=>({...s,unlocked:s.chapter<=n})),papers:papers.map(p=>({...p,unlocked:allowed(p,count)})),aroma:n>=5,unlocked:stickers.filter(s=>s.chapter<=n).length};}
  function validate(raw,count){
    const d=normalize(raw),n=chapterCount(count);
    if(!d.items.length)throw Error('先选一张贴纸，留下你们的小发现。');
    if(!allowed(paper(d.paper),count)||d.items.some(i=>!allowed(sticker(i.motif),count)))throw Error('作品里还有未解锁的素材。先去探索，或移除它再保存。');
    return d;
  }
  function add(raw,motif,count){
    const d=normalize(raw),s=sticker(motif);if(!s)throw Error('这张贴纸暂不可用。');
    if(s.chapter>chapterCount(count))throw Error('完成第'+s.chapter+'关后解锁「'+s.name+'」。');
    if(d.items.length>=MAX_LAYERS)throw Error('这一页最多放12张贴纸，先整理一下吧。');
    const item=layer({id:uid('L'),motif,x:50+(d.items.length%3-1)*7,y:54+(d.items.length%3)*6,size:26});
    return {...d,items:[...d.items,item]};
  }
  function change(raw,key,patch){const d=normalize(raw);return {...d,items:d.items.map(i=>i.id===key?layer({...i,...patch,id:i.id,motif:i.motif}):i)};}
  function resizeGesture(raw,key,start,distance,angle=start.angle){const ratio=Math.max(.01,distance)/Math.max(1,start.distance);return change(raw,key,{size:start.size*ratio,rotation:(start.rotation||0)+(angle-(start.angle||0))*180/Math.PI});}
  function saveWork(raw,draft,count,now=new Date().toISOString()){
    const data=decode(raw),d=validate(draft,count),work={...d,id:d.id||uid('W'),updatedAt:now};
    return {...data,draft:normalize(work),works:[work,...data.works.filter(w=>w.id!==work.id)].slice(0,MAX_WORKS)};
  }
  function makeOrder(draft,product,count,now=new Date().toISOString()){
    const p=products.find(x=>x.id===product),snapshot=validate(draft,count);
    if(!p)throw Error('请选择已有的定制方向。');
    if(p.chapter>chapterCount(count))throw Error('完成第'+p.chapter+'关，解锁橘香皂包装与香味意向。');
    if(!snapshot.id)throw Error('先保存作品，再关联定制。');
    const aroma=p.id==='orange-soap'?'橘香（配方待确认）':'';
    return {id:uid('C'),workId:snapshot.id,product:p.id,name:p.name,status:'待确认',createdAt:now,aroma,snapshot:JSON.parse(JSON.stringify(snapshot)),fingerprint:JSON.stringify({product:p.id,aroma,snapshot})};
  }
  function dateLabel(value){const d=new Date(value);return Number.isNaN(d.getTime())?'本机保存':new Date(d.getTime()+8*3600000).toISOString().slice(0,10);}
  function draw(ctx,raw,images){
    const d=normalize(raw),p=paper(d.paper),W=900,H=1125;
    ctx.clearRect(0,0,W,H);ctx.fillStyle=p.color;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle=p.accent+'30';ctx.lineWidth=1;
    if(d.paper==='leaf'){for(let x=45;x<W;x+=36){ctx.beginPath();ctx.moveTo(x,235);ctx.lineTo(x,1000);ctx.stroke();}for(let y=235;y<1000;y+=36){ctx.beginPath();ctx.moveTo(45,y);ctx.lineTo(855,y);ctx.stroke();}}
    else {ctx.fillStyle=p.accent+'35';for(let y=260;y<1000;y+=32)for(let x=55;x<870;x+=32){ctx.beginPath();ctx.arc(x,y,1.5,0,Math.PI*2);ctx.fill();}}
    ctx.fillStyle=p.accent;ctx.fillRect(65,70,42,5);ctx.font='20px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('阳光一号  /  亲子观察手账',65,118);
    ctx.fillStyle='#385842';ctx.font='bold 38px Microsoft YaHei, PingFang SC, sans-serif';
    const title=Array.from(d.title),lines=title.length>13?[title.slice(0,13).join(''),title.slice(13).join('')]:[d.title];lines.forEach((line,index)=>ctx.fillText(line,65,180+index*44));
    for(const item of d.items){const img=images[item.motif];if(!img)throw Error('贴纸图片尚未加载完成，请稍后重试。');const box=item.size/100*W,iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,k=Math.min(box/iw,box/ih);ctx.save();ctx.translate(item.x/100*W,item.y/100*H);ctx.rotate(item.rotation*Math.PI/180);ctx.drawImage(img,-iw*k/2,-ih*k/2,iw*k,ih*k);ctx.restore();}
    ctx.fillStyle=p.accent;ctx.fillRect(65,1030,770,1);ctx.font='19px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('和家人一起，把橘园的发现留在这一页。',65,1075);
  }
  return {resizeGesture,allowed,KEY,MAX_LAYERS,MAX_WORKS,stickers,papers,products,chapterCount,sticker,paper,image,layer,normalize,initial,decode,access,validate,add,change,saveWork,makeOrder,dateLabel,draw,uid};
});
