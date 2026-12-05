(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SachetModel=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const cleanId=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(value)?value:null;
  const text=(value,max)=>Array.from(typeof value==='string'?value:'').slice(0,max).join('');
  function create(source=[]){
    function materials(){const seen=new Set();return (Array.isArray(source)?source:[]).filter(m=>m&&cleanId(m.id)&&typeof m.name==='string'&&m.name.trim()&&!seen.has(m.id)&&(seen.add(m.id),true)).map(m=>({id:m.id,name:text(m.name.trim(),40),description:text(m.description,160),aroma:text(m.aroma,100),traditionalEffects:text(m.traditionalEffects,240),effectSourceUrl:typeof m.effectSourceUrl==='string'&&/^https:\/\/sys01\.lib\.hkbu\.edu\.hk\/cmed\/(?:mmid|mpid)\/detail\.php\?[a-zA-Z0-9_=&-]+$/.test(m.effectSourceUrl)?m.effectSourceUrl:null,effectSourceTitle:text(m.effectSourceTitle,80),image:typeof m.image==='string'&&/^\/assets\/sachet\/[a-z0-9_-]+\.jpg$/.test(m.image)?m.image:null,sourceIndex:Number.isInteger(m.sourceIndex)&&m.sourceIndex>0?m.sourceIndex:null,nameStatus:['tentative','image-inferred'].includes(m.nameStatus)?m.nameStatus:'owner-provided',available:m.available!==false}));}
    function restore(raw){return {version:1,ingredientIds:[...new Set((Array.isArray(raw?.ingredientIds)?raw.ingredientIds:[]).map(cleanId).filter(Boolean))].sort().slice(0,50),note:text(raw?.note,120)};}
    function status(raw){const draft=restore(raw),catalog=materials();if(!catalog.length)return 'pending';if(draft.ingredientIds.some(id=>!catalog.some(m=>m.id===id&&m.available))||!catalog.some(m=>m.available))return 'unavailable';return draft.ingredientIds.length?'ready':'selection';}
    function toggle(raw,id){const draft=restore(raw);if(!materials().some(m=>m.id===id&&m.available))return draft;return restore({...draft,ingredientIds:draft.ingredientIds.includes(id)?draft.ingredientIds.filter(i=>i!==id):[...draft.ingredientIds,id]});}
    function snapshot(raw){const draft=restore(raw),catalog=materials();return {...draft,status:status(draft),ingredients:draft.ingredientIds.flatMap(id=>{const m=catalog.find(m=>m.id===id);return m?[{id,name:m.name,nameStatus:m.nameStatus}]:[];})};}
    function displayName(material){return material.name+(material.nameStatus==='tentative'?'（暂定）':'');}
    function label(raw){const value=snapshot(raw);return value.status==='pending'?'香料待配置':value.status==='unavailable'?'香料需重新确认':value.status==='selection'?'待选择香料':value.ingredients.map(displayName).join('、');}
    function appearance(items){return items?.length===1&&['citrus','leaf'].includes(items[0].motif)?items[0].motif:'custom';}
    return {materials,restore,status,toggle,snapshot,label,appearance,displayName};
  }
  return {create};
});
