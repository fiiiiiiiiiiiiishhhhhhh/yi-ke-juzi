/* Opening story: six playable scenes. Replaying it never resets the orchard. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardOpening=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const line=(who,text,mood='happy')=>({who,text,mood});
const scenes=[
 {id:'gate',title:'受邀来到果园',task:'open-gate',prompt:'推开果园的门，认识新伙伴。',lines:[
  line('yangguang','你终于来啦！你就是收到邀请、今天第一次参加果园观察活动的新队员吧？'),
  line('yangguang','我是阳光一号，大邑橘乡的小使者，也是这里的果园小向导。'),
  line('yangguang','这里是四川成都的大邑县。远处的西岭雪山，也在大邑境内。带上好奇心，来认识我们的果园吧！'),
  line('yangguang','我经常跟着林老师观察果树。今年，由我带你认识果园！'),
  line('yangguang','从春天到丰收，我们会一起照顾果树，记录橘子的变化。先推开门吧，里面还有一个特别忙的伙伴。')],after:[]},
 {id:'basket',title:'会走路的大篮子',task:'peek-basket',prompt:'篮子后面是谁？点一下，看看这个忙碌的伙伴。',lines:[
  line('xiaoya','借过、借过！今年最重要的丰收任务，正在经过——'),
  line('yangguang','咦？这么大的空篮子，怎么自己走过来了？','curious')],after:[]},
 {id:'cloth',title:'接住小布巾',task:'catch-cloth',prompt:'布巾飞出来了！轻点布巾，伸手接住它。',lines:[
  line('yangguang','小心门槛！','worried'),line('xiaoya','哎呀！我的布巾……帮我接一下！','worried')],after:[
  line('xiaoya','谢谢你！我叫橘小芽，是住在这片果园里的橘子小精灵！'),
  line('yangguang','他熟悉果园里的小路，最喜欢跑腿、搬东西，还有发现秘密。'),
  line('xiaoya','就是有时候跑得太快，还没看清就开始行动了……你来仔细看，我来跑腿，怎么样？'),
  line('yangguang','这么大的空篮子，你准备拿来做什么？','curious'),line('xiaoya','现在还不能说！先去见林老师吧。') ]},
 {id:'teacher',title:'认识林老师',task:'read-notebook',prompt:'点桌上的观察本，接下今年的观察任务。',lines:[
  line('yangguang','林老师，新队员到了！'),line('lin','欢迎你。我姓林，你可以叫我林老师。我是这里的农艺师，平时照料果树，也带大家观察它们怎样生长。'),
  line('xiaoya','果树有问题，我们找林老师；我们有问题，也找林老师！'),
  line('lin','我也需要你们帮忙。多一双认真观察的眼睛，就可能多发现一条线索。'),
  line('lin','认真看看果树，记下发现，遇到不明白的地方，我们一起想办法。')],after:[line('yangguang','桌上是往年的相册。小芽，这张有你！')]},
 {id:'album',title:'翻开去年的相册',task:'open-album',prompt:'点相册的页角，翻开去年的丰收回忆。',lines:[
  line('xiaoya','那时我还抱不稳篮子呢。我们把相册打开看看吧。'),line('yangguang','去年，我们在这里分享收成，也分享照顾果园的故事。')],after:[]},
 {id:'memories',title:'往年的丰收分享会',task:'close-album',prompt:'翻看三张照片，认识我们为什么相聚。',lines:[
  line('yangguang','我们每个丰收季都会在果园办一次分享会。三张老照片里，藏着它的故事。')],after:[
  line('lin','分享会是我们这座果园自己的年度活动。大家尝一尝当季收成，交流发现，也感谢一起照料果园的人。'),
  line('yangguang','今年多了你，分享会上又会多一个新的故事！') ]},
 {id:'tree',title:'你的小管家树牌',task:'hang-tag',prompt:'点树干上的挂牌，写下你的名字。',lines:[
  line('lin','今年，你愿意和阳光一号、橘小芽一起，持续观察这棵果树吗？'),
  line('lin','看看它什么时候开花，叶片有什么变化，果实又怎样慢慢长大。'),
  line('yangguang','我陪你找线索。不明白的地方，我们一起问林老师。'),
  line('xiaoya','我帮你搬观察本！'),line('yangguang','对了，还不知道你叫什么名字呢？点一下树干上的挂牌，把你希望我们称呼的名字写上去吧！','curious')],after:[
  line('yangguang','记住啦，小管家！以后我们就这样叫你。这块树牌和今年的观察记录，都有你的名字了。'),
  line('lin','这棵观察树，接下来就有你们的陪伴了。'),
  line('lin','昨晚雨不小，我先去看看水路。你们慢慢过来。') ]},
 {id:'secret',title:'橘小芽的第一份礼物',task:'place-gift',prompt:'把礼物卡放进篮子，接下你们的秘密约定。',lines:[
  line('xiaoya','等一下……我想告诉你们一个秘密。'),
  line('yangguang','送给林老师，今年换我送你一筐橘子……原来大篮子是为这个准备的！'),
  line('xiaoya','往年都是林老师把橘子分给大家。今年，我想送他一份。'),
  line('xiaoya','我想参与照顾它们，再认真挑选。这样就能告诉他，这筐橘子是怎样长大的。'),
  line('yangguang','那要从春天一直观察到丰收呢。'),
  line('xiaoya','我知道，一个人可能忙不过来。你愿意帮我一起准备吗？先别告诉林老师。','curious')],after:[
  line('yangguang','约好了。我们把每次发现都收起来，等到分享会，果实和成长故事一起送出去。'),
  line('xiaoya','第一件事——给树浇水，快快长大！'),line('xiaoya','咦？这里怎么已经这么湿了？','curious'),
  line('yangguang','先等等。它现在真的需要水吗？','curious'),line('lin','你们来得正好。这棵树旁的水还没有排出去。小管家，先带大家看看土壤。') ]}
];
const photos=[
 {id:0,title:'一起准备',caption:'采前检查、摆好长桌、整理记录',lines:[line('yangguang','到了这一季的果实可以采收时，我们就开始准备分享会。'),line('lin','果农和我先检查哪些果实可以采。大家留出一部分，准备分享。'),line('yangguang','我们负责摆桌子、准备介绍牌，整理这一年的观察记录。'),line('xiaoya','去年我负责搬空篮子！后来……也帮忙吃了一瓣。')]},
 {id:1,title:'围坐在长桌旁',caption:'一起品尝收成，也讲讲这一年的发现',lines:[line('lin','这一年的收成，有很多人一起照料。大家围坐在这里，尝尝果实，也谢谢彼此的帮忙。'),line('yangguang','果农、邻居，还有参加观察活动的小朋友，都会来长桌旁坐一坐。'),line('yangguang','大家也会拿出观察画，讲讲什么时候见过白花、哪次发现了新叶。我们分享的不只是果实，还有这一年的发现和相聚的快乐。')]},
 {id:2,title:'小芽收到第一份分享',caption:'一小篮果实，一张合照，一个新伙伴',lines:[line('xiaoya','去年我刚来到这里，什么都不懂。林老师带我认识果园，大家还给我留了一份。'),line('yangguang','我把我们的第一张合照，插进了他的篮子。'),line('xiaoya','那天，我第一次觉得……自己也是这里的一员。')]}
];
const returns=['profile','yard','map','level','complete','journal','bag','shop','side','ending','celebrate'];
const initial=returnTo=>({revision:10,scene:0,talk:0,done:[],photos:[],photo:0,photoTalk:0,photoOpen:false,selected:'',giftStage:'idle',giftFrom:null,tagNamed:false,finished:false,returnTo:returns.includes(returnTo)?returnTo:''});
function normalize(raw,active){
 const p=initial();if(!raw||![7,9,10].includes(raw.revision)){p.finished=!active;return p;}
 if(raw.revision===7){const oldIds=['gate','cloth','teacher','memories','tree','secret'];raw=Object.assign({},raw,{scene:scenes.findIndex(x=>x.id===oldIds[raw.scene||0]),talk:0,done:(raw.done||[]).flatMap(id=>id==='basket'?['basket','cloth']:[id])});if(raw.scene>0)raw.done.push('gate','basket');if(raw.scene>=5)raw.done.push('album');}
 p.scene=Number.isInteger(raw.scene)&&raw.scene>=0&&raw.scene<scenes.length?raw.scene:0;
 p.talk=Number.isInteger(raw.talk)?Math.max(0,Math.min(raw.talk,scenes[p.scene].lines.length+scenes[p.scene].after.length)):0;
 p.done=scenes.map(x=>x.id).filter(x=>Array.isArray(raw.done)&&raw.done.includes(x));p.photos=[0,1,2].filter(x=>Array.isArray(raw.photos)&&raw.photos.includes(x));
 p.photo=[0,1,2].includes(raw.photo)?raw.photo:0;p.photoTalk=Number.isInteger(raw.photoTalk)?Math.max(0,Math.min(raw.photoTalk,photos[p.photo].lines.length-1)):0;
 p.photoOpen=raw.photoOpen===true&&scenes[p.scene].id==='memories';p.finished=raw.finished===true;p.returnTo=returns.includes(raw.returnTo)?raw.returnTo:'';
 p.tagNamed=raw.tagNamed===true||p.done.includes('tree');
 p.giftStage=p.done.includes('secret')?'placed':scenes[p.scene].id==='secret'&&raw.giftStage==='moving'?'moving':'idle';
 p.giftFrom=p.giftStage==='moving'&&raw.giftFrom&&Number.isFinite(raw.giftFrom.x)&&Number.isFinite(raw.giftFrom.y)?{x:Math.max(0,Math.min(100,raw.giftFrom.x)),y:Math.max(0,Math.min(100,raw.giftFrom.y))}:null;
 if(raw.revision!==10&&scenes[p.scene].id==='tree'&&!p.done.includes('tree'))p.talk=0;
 p.selected=['opening-gift'].includes(raw.selected)?raw.selected:'';return p;
}
function transition(original,type,value){
 if(type==='replay-opening'&&original.joined){const s=JSON.parse(JSON.stringify(original));s.intro=initial(original.screen==='prologue'?(original.intro||{}).returnTo:original.screen);s.screen='prologue';s.notebookOpen=false;s.notice='';return s;}
 if(original.screen!=='prologue'){
  if(original.joined&&['enter','replay'].includes(type)&&original.intro&&!original.intro.finished){const s=JSON.parse(JSON.stringify(original));s.screen='prologue';return s;}
  return null;
 }
 if(['navigate','setting'].includes(type))return null;
 const s=JSON.parse(JSON.stringify(original)),p=s.intro||(s.intro=initial()),scene=scenes[p.scene];s.notice='';
 const tell=text=>{s.notice=text;s.speaker='yangguang';return s;};
 const advance=()=>{p.selected='';if(p.scene<scenes.length-1){p.scene++;p.talk=0;}else{p.finished=true;if(p.returnTo){s.screen=p.returnTo;}else{s.current=1;s.runs[0]={step:0,talk:0,puzzle:{}};s.screen='level';}}return s;};
 if(p.photoOpen){if(type==='talk')p.photoTalk++;else if(type==='skip')p.photoTalk=photos[p.photo].lines.length;else return original;if(p.photoTalk>=photos[p.photo].lines.length){if(!p.photos.includes(p.photo))p.photos.push(p.photo);p.photoOpen=false;p.photoTalk=0;}return s;}
 const completed=p.done.includes(scene.id),total=scene.lines.length+scene.after.length;
 if(scene.id==='secret'&&p.giftStage==='moving'){
  if(type==='opening-gift-finish'){p.giftStage='placed';p.giftFrom=null;p.done.push('secret');p.selected='';}
  return type==='opening-gift-finish'?s:original;
 }
 if(type==='talk'||type==='skip'){
  if(!completed){p.talk=type==='skip'?scene.lines.length:Math.min(scene.lines.length,p.talk+1);return s;}
  p.talk=type==='skip'?total:p.talk+1;return p.talk>=total?advance():s;
 }
 if(p.talk<scene.lines.length||completed)return original;
 if(type==='opening-name'&&scene.id==='tree'){
  const name=Array.from(String(value||'').replace(/[\u0000-\u001f<>]/g,'').trim()).slice(0,12).join('');
  if(!name)return tell('写下一个名字，我们就知道该怎样称呼你啦。');
  s.name=name;p.tagNamed=true;p.done.push('tree');p.selected='';return s;
 }
 if(type==='opening-photo'&&scene.id==='memories'&&[0,1,2].includes(Number(value))){p.photo=Number(value);p.photoTalk=0;p.photoOpen=true;return s;}
 if(type==='select-item'&&((scene.task==='hang-tag'&&value==='opening-tag')||(scene.task==='place-gift'&&value==='opening-gift'))){p.selected=value;return s;}
 let action=type==='opening-task'?value:'';
 if(type==='opening-gift-release'&&scene.id==='secret'){
  if(p.selected!=='opening-gift'||!value||!Number.isFinite(value.x)||!Number.isFinite(value.y)||value.x<35.5||value.x>68.5||value.y<53.5||value.y>68.5)return original;
  p.giftFrom={x:value.x,y:value.y};action=scene.task;
 }
 if(type==='drop-item'){
  const expected=scene.task==='hang-tag'?'opening-tag:tag-holder':scene.task==='place-gift'?'opening-gift:gift-holder':'';
  if(!expected||value!==expected||p.selected!==expected.split(':')[0])return tell('先拿起这件小物，再放到对应的光圈位置。');action=scene.task;
 }
 if(type==='opening-place'){
  const expected=scene.task==='hang-tag'?'opening-tag':'opening-gift';if(p.selected!==expected)return tell(scene.task==='hang-tag'?'先点一下写着你名字的树牌，再点树旁的挂牌位置。':'先点礼物卡，再点篮子上的卡槽。');action=scene.task;
 }
 if(action!==scene.task)return original;
 if(scene.id==='tree')return tell('点树干上的挂牌，先写下你希望伙伴称呼的名字吧。');
 if(scene.id==='memories'&&p.photos.length!==3)return tell('三张照片还有没看过的。一起看看大家怎样准备、分享，还有小芽的第一份礼物。');
 if(scene.id==='secret'){p.giftStage='moving';p.selected='';return s;}
 p.done.push(scene.id);p.selected='';return scene.after.length?s:advance();
}
function view(s,v){
 if(s.screen!=='prologue')return;
 const p=s.intro||initial(),scene=scenes[p.scene],completed=p.done.includes(scene.id);
 v.opening={scene:p.scene,id:scene.id,title:scene.title,number:p.scene<5?p.scene+2:p.scene-4,total:p.scene<5?6:3,part:p.scene<5?'赴约篇':'回忆与约定',task:scene.task,done:completed,photos:p.photos,photo:p.photo,photoOpen:p.photoOpen,photoTitle:photos[p.photo].title,photoCaption:photos[p.photo].caption,selected:p.selected,talk:p.photoOpen?p.photoTalk:completed?p.talk-scene.lines.length:p.talk,lineCount:p.photoOpen?photos[p.photo].lines.length:completed?scene.after.length:scene.lines.length,location:{gate:'四川 · 成都 · 大邑县',basket:'果园门边 · 一个忙碌的伙伴',cloth:'伸出手 · 第一次默契',teacher:'果园观察站 · 认识农艺师',album:'翻开相册 · 一起走进回忆',memories:'去年 · 丰收的回忆',tree:'春日 · 我们的观察树',secret:'树下 · 悄悄话时间'}[scene.id]};
 v.caption=scene.prompt;v.kind='opening';v.spots=[];v.dragItems=[];v.dropZones=[];v.fieldKit=[];v.groups=[];
 v.opening.giftStage=p.giftStage||'idle';v.opening.giftFrom=p.giftFrom||null;
 if(scene.id==='secret'&&p.giftStage==='moving'){v.dialogue=null;v.animation='opening-gift';v.animationDuration=1400;v.caption='贺卡正在落进篮子，秘密约定收好啦。';return;}
 v.dialogue=p.photoOpen?photos[p.photo].lines[p.photoTalk]:(completed?scene.after[p.talk-scene.lines.length]:scene.lines[p.talk])||null;
 v.dialogueMood=v.dialogue?v.dialogue.mood:'happy';v.dialoguePortrait=v.dialogue?v.dialogue.who+'-'+v.dialogueMood:'';
 if(v.dialogue){v.openingSkip=p.photoOpen?'这张看好了':completed?'快进这段对白':'先开始互动';return;}
 if(scene.id==='memories'){
  v.spots=[0,1,2].map((id,i)=>({label:photos[id].title,action:'opening-photo',value:String(id),x:[26.5,74,74][i],y:[56,49,66.5][i],done:p.photos.includes(id)}));
  if(p.photos.length===3)v.spots.push({label:'收好往年照片',action:'opening-task',value:scene.task,x:50,y:81});
 }else if(scene.id==='tree'){
  v.spots=[{label:'点击挂牌写名字',action:'name-tree',value:'',x:77.5,y:39}];
 }else if(scene.id==='secret'){
  v.dragItems=[{id:'opening-gift',label:'给林老师的礼物卡',kind:'opening',action:'select-item',value:'opening-gift',x:58,y:48,selected:!!p.selected}];
  v.dropZones=[{id:'gift-holder',label:'把礼物卡插进篮子',action:'opening-place',value:'',x:52,y:61,w:33,h:15}];
 }else{const point={gate:[18,48],basket:[51,54],cloth:[61,42],teacher:[50,73],album:[79,62]}[scene.id];v.spots=[{label:{gate:'推开果园门',basket:'看看篮子后面',cloth:'接住布巾',teacher:'翻开观察本',album:'翻开相册'}[scene.id],action:'opening-task',value:scene.task,x:point[0],y:point[1]}];}
}
return{scenes,photos,initial,normalize,transition,view};
});
