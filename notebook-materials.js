(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.NotebookMaterials=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const pages=[
    {id:'blank',label:'空白',note:'自由书写与绘画'},
    {id:'grid',label:'方格',note:'整齐记录与排版'},
    {id:'lined',label:'横线',note:'日常书写'},
    {id:'dotted',label:'点阵',note:'手账与自由布局'},
    {id:'year',label:'年度计划',note:'全年目标与安排'},
    {id:'month',label:'月计划',note:'每月日程与目标'},
    {id:'week',label:'周计划',note:'每周重点与待办'},
    {id:'day',label:'日计划',note:'每日安排与记录'}
  ].map(p=>{const sizes={blank:[1053,1493],grid:[1053,1494],lined:[1054,1493],dotted:[1053,1493],year:[1053,1494],month:[1054,1492],week:[1054,1493],day:[1054,1493]},[width,height]=sizes[p.id];return {...p,aspect:width/height,image:'/yi-ke-juzi/assets/notebook/'+p.id+'.png',thumbnail:'/yi-ke-juzi/assets/notebook/'+p.id+'-thumb.webp'};});
  const page=id=>pages.find(p=>p.id===id)||pages[0];
  const formats=pages.slice(0,4),plans=pages.slice(4);
  const format=id=>formats.find(p=>p.id===id)||formats[0];
  const plan=id=>plans.find(p=>p.id===id)||plans[0];
  const configuration=id=>({innerPage:format(id).id,planPages:plans.map(p=>p.id)});
  const coverChoice=draft=>['default','custom'].includes(draft?.coverMode)?draft.coverMode:Array.isArray(draft?.items)&&draft.items.length?'custom':'default';
  const defaultCover={image:'/yi-ke-juzi/assets/notebook/default-cover.jpg',aspect:1053/1494,label:'阳光一号 · 默认封面'};
  return {pages,page,formats,plans,format,plan,configuration,coverChoice,defaultCover,reference:'/yi-ke-juzi/assets/notebook/binding-reference.png'};
});
