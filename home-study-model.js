(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardHomeModel=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const Economy=typeof module==='object'&&module.exports?require('./orchard-economy'):globalThis.OrchardEconomy;
  const KEY='dayi-orchard-adventure-v1';
  const chapters=[
    {id:1,name:'雨后果园救援',short:'雨后救援',icon:'water',reward:40,summary:'沿着水流，找到真正的出口。',action:'观察湿土，接通水路',discovery:'雨后排水',lesson:'先看土壤，再给多余的水找到出口。',steps:['先看看土壤','沿着水找堵点','给多余的水找条路','伙伴一起疏通'],x:17,y:56},
    {id:2,name:'绿叶里的能量工坊',short:'绿叶工坊',icon:'leaf',reward:60,summary:'发现叶片的秘密，请生态伙伴来帮忙。',action:'对比实验，保护叶片',discovery:'叶片与伙伴',lesson:'光、水和二氧化碳参与制造养分；认清害螨，也保护生态伙伴。',steps:['打开叶片小厨房','另一片叶子怎么了','生态伙伴保卫战','留下巡查记录'],x:36,y:44},
    {id:3,name:'花谢以后，果实来了',short:'花果记录',icon:'flower',reward:50,summary:'用同枝记录，找到花谢后的新变化。',action:'翻看照片，排列成长记录',discovery:'花到果实',lesson:'对照同一枝条的照片，记录子房发育成果实的变化。',steps:['找到同一根枝条','花怎样长成果实','发现那颗小绿果'],x:58,y:62},
    {id:4,name:'谁准备好出发',short:'丰收调查',icon:'fruit',reward:60,summary:'看记录，做判断，再准备天气防护。',action:'查看证据，给果实分类',discovery:'采收与防寒',lesson:'根据观察证据分类，按老师的方案保护幼树。',steps:['采收小侦探','寒潮前夜','让记录和果实一起出发'],x:77,y:39},
    {id:5,name:'阳光一号的香气档案',short:'香气档案',icon:'book',reward:80,summary:'调查香气，装好第一筐丰收故事。',action:'观察果皮，整理品种档案',discovery:'香气和品种',lesson:'分清果皮精油与果肉汁液，分别记录家乡与品种。',steps:['香味的小口袋','阳光1号桔柚的家族档案','家乡与品种，分别记下','把发现装进丰收篮'],x:86,y:70}
  ];
  const decorations=Economy.items;
  const gameNav=[{id:'yard',label:'果园',route:'orchard/home',icon:'game-garden'},{id:'map',label:'探险',route:'tasks',icon:'game-compass'},{id:'journal',label:'观察本',route:'orchard/journal',icon:'game-book'},{id:'shop',label:'装扮',route:'orchard/shop',icon:'game-decor'}];
  function decode(raw){if(raw===null||raw===undefined||raw==='')return null;const value=typeof raw==='string'?JSON.parse(raw):raw;if(!value||typeof value!=='object'||Array.isArray(value)||value.version!==1)throw Error('游戏存档暂时无法读取。请重试，原存档会保留。');return value;}
  function cleanName(value){return Array.from(String(value||'小管家').replace(/[\u0000-\u001f<>]/g,'').trim()).slice(0,12).join('')||'小管家';}
  function project(input){
    const raw=input||{},joined=raw.version===1&&raw.joined===true,completed=[];
    for(let n=1;n<=chapters.length;n++){if(joined&&Array.isArray(raw.completed)&&raw.completed.includes(n))completed.push(n);else break;}
    const count=completed.length,allDone=count===chapters.length,introDone=joined&&raw.intro?.finished===true,nextId=allDone?chapters.length:count+1;
    const owned=[];let coins=(joined&&Number.isFinite(raw.editorCredit)?Math.max(0,Math.min(100000,Math.floor(raw.editorCredit))):0)+completed.reduce((total,id)=>total+chapters[id-1].reward,0)+(completed.includes(3)&&raw.side?.done===true?10:0);
    for(const id of joined&&Array.isArray(raw.owned)?raw.owned:[]){const d=decorations.find(x=>x.id===id);const cost=Economy.outfits.some(x=>x.id===id)&&raw.granted?.includes(id)?0:d?.price;if(d&&!owned.some(x=>x.id===id)&&coins>=cost){owned.push(d);coins-=cost;}}
    const levels=chapters.map(c=>{const done=completed.includes(c.id),unlocked=c.id<=count+1,run=raw.runs?.[c.id-1],step=Number.isInteger(run?.step)?Math.max(0,Math.min(c.steps.length-1,run.step)):0,started=introDone&&c.id===nextId&&(step>0||(raw.current===c.id&&raw.screen==='level'));return {...c,done,unlocked,status:done?'已完成':!unlocked?'未解锁':started?'进行中':introDone?'待探索':'待赴约',condition:c.id===1?'接受邀请，完成果园赴约':'完成第'+(c.id-1)+'关后开启',stepIndex:step,stepLabel:c.steps[step],state:done?'done':unlocked?'current':'locked'};});
    const next=levels[nextId-1];
    return {name:cleanName(joined?raw.name:''),joined,introDone,completed:count,percent:Math.round(count/chapters.length*100),naturalCompleted:Math.min(5,count),naturalPercent:Math.min(5,count)*20,naturalLevels:levels,allDone,nextId,levels,coins,owned,discoveryCount:Math.min(5,count),levelName:['观察新队员','水路发现员','叶片守护员','花果记录员','丰收调查员','橘园小管家'][count],missionTitle:allDone?'五页发现，丰收礼物齐了！':!joined?'一封来自大邑的邀请':!introDone?'认识伙伴，接下丰收约定':next.name,missionText:allDone?'回看一路的发现，和家人分享这季的成长。':!joined?'阳光一号和橘小芽在果园门口等你。':!introDone?'接布巾、翻相册，为观察树挂上你的名字。':next.action,stepText:allDone?'五关已完成 · 随时回看':!introDone?'赴约篇 · 尚未完成':next.stepLabel,cta:allDone?'回到果园，分享丰收':!joined?'接受邀请，走进果园':!introDone?'继续果园赴约':'继续第'+nextId+'关',nextReward:allDone?'五页发现已归档':!introDone?'先认识伙伴，再开启五关探索':'首次完成可得 '+next.reward+' 橘叶币',discoveries:levels.slice(0,5).map(c=>({id:c.id,title:c.discovery,detail:c.lesson,done:c.done,icon:c.icon}))};
  }
  // Only a user-requested, unlocked chapter can change navigation; puzzles and rewards are preserved.
  function prepareEntry(raw,id){const v=project(raw);if(!v.introDone||v.allDone)return raw;const chapter=v.levels.find(c=>c.id===Number(id));if(!chapter||!chapter.unlocked||chapter.done)throw Error('请先完成上一关，再开启这一页发现。');const next=JSON.parse(JSON.stringify(raw));next.current=chapter.id;next.screen='level';next.notebookOpen=false;return next;}
  // Task links use the game's own enter/replay transitions, including chapter-specific reset rules.
  function prepareTaskEntry(raw,id,game){
    const v=project(raw),chapter=v.levels.find(c=>c.id===Number(id));
    if(!chapter||!chapter.unlocked)throw Error('请先完成上一关，再开启这一页发现。');
    if(!v.introDone)return raw;
    const state=game.normalize(raw);state.notebookOpen=false;state.screen='map';
    return game.transition(state,chapter.done?'replay':'enter',chapter.id);
  }
  function prepareGameScreen(raw,screen){
    if(!raw||raw.version!==1)throw Error('游戏存档暂时无法读取，请重试。');
    if(!['profile','yard','journal','shop','bag'].includes(screen))throw Error('这个游戏页面暂时无法打开。');
    const next=JSON.parse(JSON.stringify(raw));
    next.joined=true;next.screen=screen;next.notebookOpen=false;next.notice='';
    return next;
  }
  function prepareGameHome(raw){return prepareGameScreen(raw,'yard');}
  const observationTopics=[
    [
      ['先看土壤，再决定浇水','土已经很湿时，要先检查排水；根也需要合适的水分和空气。','soil'],
      ['多余的水要有出口','沿原有水路查堵点，让树盘、支沟和安全出口接通。','water-route'],
      ['和伙伴分工合作','小枝叶可以在老师带领下移开；复杂清淤交给专业人员。','safety']
    ],
    [
      ['从叶片看到叶绿体','观察尺度依次是叶片、叶肉细胞、叶绿体；放大后才能认识内部结构。','photosynthesis'],
      ['叶片怎样制造养分','光合作用利用光、水和二氧化碳制造糖；改变条件并比较，才能找出影响。','photosynthesis'],
      ['白天夜晚都要呼吸','呼吸作用利用糖和氧气释放可用能量，同时产生二氧化碳和水，白天和夜晚都进行。','respiration'],
      ['不是所有螨都有害','认清取食植物的柑橘红蜘蛛，也保护捕食害螨的生态伙伴；不确定的对象拍照交老师核查。','mites'],
      ['保护以后，还要巡查','旧斑点不会立刻消失，需留下记录，继续观察后续变化。','patrol']
    ],
    [
      ['对照同一根枝条','用分叉、叶片方向和花的位置核对照片，才能可靠地比较前后变化。','photos'],
      ['花瓣不会变成果肉','通常先传粉、受精，胚珠发育成种子、子房发育成果实；花萼常留在幼果外侧。','reproduction'],
      ['把成长按顺序记下','花苞、开放的花、花瓣凋落、幼果长大。不是每朵花都能结果，小绿果要留在树上观察。','growth'],
      ['认识这个品种的特点','阳光1号是无核品种，也容易出现裂果；供水和留果要由果农按方案管理。']
    ],
    [
      ['采收不能只看颜色','结合品种身份、生长记录和采前检查判断；证据不足就继续观察，异常先请老师核查。','evidence'],
      ['寒潮前先复查水路','检查树盘、沟口和出口，保证原有排水通畅。','drain'],
      ['防寒布让热量慢点散失','用支架撑起透气园艺布，不压叶、不封沟；覆盖物不会自己发热，防护能力也有限。','weather'],
      ['记录和果实一起交接','只把老师核准的果实放进可采篮，同时交接调查清单和防寒记录。','handover']
    ],
    [
      ['果皮精油和果肉汁液不同','香气与果皮里的精油有关；果肉汁液是另一回事。屏幕上的放大图是教学示意。','peel'],
      ['桔柚有育种的故事','阳光1号由红美人（爱媛28）与春香桔柚杂交选育而来，需要持续培育、观察和选择。','family'],
      ['产地和品种分开记录','大邑是故事里的家乡与产地，阳光1号桔柚是品种；介绍特点要有资料支持。','traits'],
      ['把五关发现整理成礼物','将排水、叶片、花果、采收防寒与香气品种的发现，一起收进丰收故事。']
    ]
  ];
  function observationNotes(raw){
    const v=project(raw),book=raw?.notebook||{},learning=Array.isArray(book.learning)?book.learning:[],step=Number.isInteger(raw?.runs?.[4]?.step)?raw.runs[4].step:0,weather=Array.isArray(book.weather)?book.weather:[],first=raw?.runs?.[0]||{},found=Array.isArray(first.puzzle?.found)?first.puzzle.found:[];
    const recorded={soil:found.includes('soil'),'water-route':first.step>=3||first.puzzle?.solved===true,safety:first.puzzle?.teacherStage==='done',evidence:Array.isArray(book.classified)&&book.classified.length===3,drain:weather.includes('drain'),weather:weather.includes('handover'),handover:book.handed===true,peel:step>=1,family:step>=2,traits:step>=3};
    const pages=v.levels.slice(0,5).map((c,i)=>{const points=observationTopics[i].filter(topic=>c.done||v.joined&&(learning.includes(topic[2])||recorded[topic[2]]===true)&&c.unlocked).map(topic=>({title:topic[0],text:topic[1]}));return {id:c.id,name:c.name,icon:c.icon,done:c.done,unlocked:c.unlocked,summary:c.done?c.lesson:'',points,total:observationTopics[i].length,status:c.done?'本关总结':points.length?'观察记录中':c.unlocked?'等待第一次发现':'完成前一关后探索'};});
    return {pages,completed:v.naturalCompleted,count:pages.reduce((n,p)=>n+p.points.length,0),sideDone:v.completed>=3&&raw?.side?.done===true};
  }
  return {KEY,chapters,decorations,gameNav,decode,project,prepareEntry,prepareTaskEntry,prepareGameHome,prepareGameScreen,observationNotes};
});
