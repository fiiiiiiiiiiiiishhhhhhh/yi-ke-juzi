// Relative layout values only; these are preview settings, not manufacturing dimensions.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SoapComposition=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const ids=['orange-wedge','orange-fruit','orange-flower','bow','snowflake'];
  const clamp=(v,min,max,fallback)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):fallback;
  const themed=shape=>['feature','orange-fruit','orange-wedge','orange-relief'].includes(shape);
  const count=shape=>themed(shape)?1:3;
  function item(shape,raw,slot){return {id:'slot-'+slot,slot,decoration:raw.decoration,x:clamp(raw.x,-100,200,50),y:clamp(raw.y,-100,200,47),rotation:((clamp(raw.rotation,-36000,36000,0)%360)+360)%360,scale:clamp(raw.scale,.5,1.5,1),height:clamp(raw.height,.5,1.8,1),role:themed(shape)||slot>0?'small':'main'};}
  function restore(shape,raw=[]){const result=[],slots=new Set();for(const value of Array.isArray(raw)?raw:[]){if(!value||!ids.includes(value.decoration))continue;const slot=Number(value.slot);if(!Number.isInteger(slot)||slot<0||slot>=count(shape)||slots.has(slot))continue;slots.add(slot);result.push(item(shape,value,slot));}return result.sort((a,b)=>a.slot-b.slot);}
  function put(shape,items,slot,decoration){if(!ids.includes(decoration)||!Number.isInteger(slot)||slot<0||slot>=count(shape))return restore(shape,items);const current=items.find(i=>i.slot===slot),next=item(shape,{...current,decoration,x:current?.x??(slot===1?32:slot===2?67:50),y:current?.y??(slot?62:47)},slot);return restore(shape,[...items.filter(i=>i.slot!==slot),next]);}
  function patch(shape,items,slot,changes){return restore(shape,items.map(i=>i.slot===slot?{...i,...changes,id:i.id,slot:i.slot,decoration:i.decoration}:i));}
  function forShape(shape,items,selected=0){if(themed(shape)){const keep=items.find(i=>i.slot===selected)||items[0];return keep?restore(shape,[{...keep,slot:0}]):[];}return restore(shape,items);}
  function width(item){return (item.role==='main'?.34:.16)*item.scale;}
  return {ids,themed,count,restore,put,patch,forShape,width,clamp};
});
