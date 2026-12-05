(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./diy-model'):root.DiyModel);if(typeof module==='object'&&module.exports)module.exports=api;else root.SoapPackagingModel=api;})(typeof globalThis!=='undefined'?globalThis:this,function(DiyModel){
  const views=[{id:'front',label:'正面'},{id:'side',label:'右侧'},{id:'back',label:'背面'}];
  const ids=['sleeve','drawer','flip','window','cylinder','pouch','fold','double'];
  // Percent coordinates inside one view cell. Print areas avoid seams, windows and cords.
  const broad={x:29,y:27,w:42,h:46},narrow={x:46,y:30,w:8,h:40};
  const zones={
    sleeve:[broad,narrow,broad],drawer:[broad,narrow,broad],flip:[broad,narrow,broad],
    window:[{x:29,y:21,w:20,h:19},narrow,broad],
    cylinder:[{x:33,y:47,w:34,h:24},{x:38,y:47,w:24,h:24},{x:33,y:47,w:34,h:24}],
    pouch:[{x:33,y:44,w:34,h:26},{x:54,y:46,w:6,h:23},{x:33,y:44,w:34,h:26}],
    fold:[{x:42,y:42,w:14,h:14},{x:47,y:35,w:6,h:30},{x:42,y:42,w:14,h:14}],
    double:[{x:26,y:39,w:44,h:23},{x:45,y:39,w:10,h:23},{x:26,y:39,w:44,h:23}]
  };
  // Generation dimensions are recorded here after asset inspection.
  const dimensions=Object.fromEntries(ids.map(id=>[id,[2172,724]]));
  function profile(id,view='front'){
    const index=views.findIndex(v=>v.id===view);if(!ids.includes(id)||index<0)return null;
    const [width,height]=dimensions[id]||[3072,1024];
    return {aspect:width/3/height,zone:{...zones[id][index]},surface:views[index].label+'包装白板',blankImage:'/yi-ke-juzi/assets/diy/packaging/'+id+(id==='cylinder'?'-views-v2.png':'-views.png'),crop:{index,columns:3},legacyZone:{...zones[id][index]}};
  }
  function restore(draft){
    const designs={};for(const id of ids){designs[id]={};for(const view of views){const p=profile(id,view.id),items=DiyModel.restore({version:2,items:draft?.[id]?.[view.id]?.items},p);designs[id][view.id]={items,selected:items.at(-1)?.id||null};}}return designs;
  }
  function snapshot(designs){const clean=restore(designs);for(const id of ids)for(const view of views)delete clean[id][view.id].selected;return clean;}
  function attach(session,draft){
    const core={profile:session.profile,items:session.items,selected:session.selected};session.soapCore=core;session.packageDesigns=restore(draft?.packageDesigns);session.editorTarget='soap';session.packView='front';session.soap3dMaterial=draft?.soap3dMaterial==='original'?'original':'blank';
    function active(){return session.editorTarget==='packaging'?session.packageDesigns[session.packaging][session.packView]:core;}
    Object.defineProperties(session,{
      profile:{get:()=>session.editorTarget==='packaging'?profile(session.packaging,session.packView):core.profile,enumerable:true,configurable:true},
      items:{get:()=>active().items,set:value=>{active().items=value;},enumerable:true,configurable:true},
      selected:{get:()=>active().selected,set:value=>{active().selected=value;},enumerable:true,configurable:true}
    });return session;
  }
  return {views,ids,dimensions,zones,profile,restore,snapshot,attach};
});
