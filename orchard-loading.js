/* Shared resource loading: honest progress, failed-resource retry and cancellation. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardLoading=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function plan(v,all){
 const common=['welcome','yangguang','xiaoya','lin','yangguang-curious','xiaoya-curious','lin-curious','yard-v3'];
 const groups={1:['soil-v3','ditch-v3',...Array.from({length:4},(_,i)=>'lin-work-'+i)],2:['cottage-v4','room-back-v6','red-mite-photo','predator-photo',...Array.from({length:4},(_,i)=>'mite-'+(i<2?'pest':'ally')+'-'+i%2)],3:['branches-after-v4','flower-base-v4','branch-before-v4','branch-after-v4'],4:['sorting-v5','weather-v5','drain-v5','fruit-A','fruit-B','fruit-C'],5:['peel-v3','harvest-v3']};
 groups[4].push('lin-review-cycle-v20');
 return{assets:all?all:Array.from(new Set(common.concat(v.screen==='level'?groups[v.current]||[]:[]))),title:v.screen==='prologue'?'正在赴约，走进果园…':v.screen==='level'?'正在前往 · '+v.chapter.name:'正在走进果园…',tip:v.screen==='level'?v.chapter.lesson:'先看看，再行动。和伙伴一起发现橘子的秘密。'};
}
function create(options){
 let token=0,timer=null,finishWait=null,lastPlan=null,dispose=false;
 const later=options.setTimeout||setTimeout,clear=options.clearTimeout||clearTimeout,now=options.now||Date.now;
 let state={active:false,percent:0,completed:0,total:0,failed:[],title:'',tip:''};
 const emit=()=>{if(!dispose)options.onChange(Object.assign({},state,{failed:state.failed.slice()}));};
 function cancel(){token++;if(timer!==null)clear(timer);timer=null;if(finishWait)finishWait();finishWait=null;state.active=false;}
 async function run(request){
  cancel();dispose=false;lastPlan=request;const id=token,start=now(),assets=Array.from(new Set(request.assets||[]));
  state={active:true,runId:id,percent:0,completed:0,total:assets.length,failed:[],title:request.title||'正在准备果园…',tip:request.tip||''};emit();
  const results=await Promise.all(assets.map(async name=>{try{await options.load(name);if(id===token)state.completed++;return true;}catch(e){if(id===token)state.failed.push(name);return false;}finally{if(id===token){state.percent=assets.length?Math.round(state.completed/assets.length*100):100;emit();}}}));
  if(id!==token||dispose)return false;
  if(!assets.length){state.percent=100;emit();}
  if(results.some(x=>!x)){state.percent=Math.round((assets.length-state.failed.length)/Math.max(assets.length,1)*100);emit();return false;}
  const remaining=Math.max(0,(options.minDuration===undefined?320:options.minDuration)-(now()-start));
  if(remaining)await new Promise(resolve=>{finishWait=resolve;timer=later(resolve,remaining);});
  if(id!==token||dispose)return false;timer=null;finishWait=null;state.active=false;emit();if(options.onReady)options.onReady();return true;
 }
 return{run,retry:()=>lastPlan?run(lastPlan):Promise.resolve(false),cancel,destroy(){cancel();dispose=true;},snapshot:()=>Object.assign({},state,{failed:state.failed.slice()})};
}
function changes(before,after){return before.screen!==after.screen&&['prologue','level'].includes(after.screen)||after.screen==='level'&&before.screen==='level'&&before.current!==after.current;}
return{create,plan,changes};
});
