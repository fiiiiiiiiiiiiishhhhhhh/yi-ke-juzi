(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardCompanions=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const KEY='dayi-orchard-wardrobe-v1';
 const names={yangguang:['橘香初见','果园采收日','雪花小披风','春日花信','橘子小围裙','暖橘冬日','冰晶奇遇','花瓣的约定'],xiaoya:['桃花小精灵','雪花旅行家','绿叶探险家','雏菊来信','丰收小园丁','晴日漫步','橘香围裙','冬日巡游','雨中小伙伴','经典橘小芽']};
 const catalog=Object.entries(names).flatMap(([person,list])=>list.map((name,index)=>({id:person+'-'+index,person,name,index,image:'/yi-ke-juzi/assets/orchard-wardrobe/'+person+'-'+index+(person==='xiaoya'&&index<2?'-v2':person==='xiaoya'&&index===4?'-v3':'')+'.webp',special:person==='yangguang'&&index>=6})));
 const lines={yangguang:[['happy','bounce','你来啦！今天也一起发现果园的小秘密吧。'],['happy','wave','看见你真开心！给你一个大大的微笑。'],['curious','tilt','听，风吹过叶子啦！我们去找找新线索。'],['happy','bounce','谢谢你照顾果园，和你一起探险真好！']],xiaoya:[['happy','bounce','橘小芽报到！今天也元气满满！'],['happy','wiggle','嘿嘿，叶子帽也跟着开心地摇起来啦！'],['curious','tilt','你闻到橘子的香气了吗？一起去看看吧！'],['happy','bounce','有你陪着，果园里的每一天都甜甜的！']]};
 function normalize(raw){if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch(_){raw=null;}}const selected={};for(const person of Object.keys(names))selected[person]=catalog.some(x=>x.id===raw?.[person]&&x.person===person)?raw[person]:'';return selected;}
 function select(raw,id){const next=normalize(raw);if(id==='yangguang-original'||id==='xiaoya-original'){next[id.split('-')[0]]='';return next;}const outfit=catalog.find(x=>x.id===id);if(!outfit)throw new Error('没有找到这套服装');next[outfit.person]=outfit.id;return next;}
 function react(person,count,now){const list=lines[person];if(!list)return null;const [mood,motion,text]=list[(Math.max(0,count)||0)%list.length];return {person,name:person==='yangguang'?'阳光一号':'橘小芽',mood,motion,text,start:now};}
 function visual(reaction,now,reduced){if(!reaction||now-reaction.start>4800)return null;return {...reaction,elapsed:reduced?1200:Math.max(0,now-reaction.start)};}
 function expressionOutfit(person,raw){return normalize(raw)[person]||person+'-original';}
 function expressionAssets(raw){return Object.keys(names).flatMap(person=>['happy','curious'].map(mood=>{const outfit=expressionOutfit(person,raw);return {id:'face-v2-'+outfit+'-'+mood,person,mood,outfit,image:'/yi-ke-juzi/assets/orchard-expressions-v2/'+outfit+'-'+mood+'.webp'};}));}
 function expressionSprites(raw,reaction){if(!reaction||!names[reaction.person]||!['happy','curious'].includes(reaction.mood))return {};const outfit=expressionOutfit(reaction.person,raw);return {[reaction.person]:'face-v2-'+outfit+'-'+reaction.mood};}
 return {KEY,catalog,names,normalize,select,react,visual,expressionAssets,expressionSprites};
});
