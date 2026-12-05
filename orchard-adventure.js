/* Shared, deterministic story and game rules. No browser or WeChat dependencies. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardAdventure=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const Opening=typeof module==='object'&&module.exports?require('./orchard-opening'):globalThis.OrchardOpening;
const Economy=typeof module==='object'&&module.exports?require('./orchard-economy'):globalThis.OrchardEconomy;
const KEY='dayi-orchard-adventure-v1';
const say=(who,text)=>({who,text});
const step=(id,kind,title,task,lines)=>({id,kind,title,task,lines});
const chapters=[
{id:1,name:'雨后果园救援',short:'水路',season:'春季 · 雨后',reward:40,icon:'water',summary:'沿着水流，找到真正的出口。',lesson:'土已经很湿时，先检查多余的水能不能排走。',steps:[
step('soil','inspect','先看看土壤','走近树下，观察土壤，再顺着水流看一看。',[say('xiaoya','树看起来没精神。我去搬水壶！'),say('yangguang','先别急。点点树下的土壤，我们走近了再看。')]),
step('block','block','沿着水找堵点','检查已有支沟，标记真正的堵点。',[say('xiaoya','水已经够多了。现在要帮它找到出口！'),say('lin','沿原有的水路找。复杂的清淤交给我，你们帮忙标记。')]),
step('route','route','给多余的水找条路','旋转三个沟段，让树盘连到安全出口。',[say('yangguang','这张图是水路规划示意。点一下沟段，改变它的连接方向。'),say('xiaoya','我们把支沟、横沟和出口连起来！')]),
step('clear','clear','伙伴一起疏通','移开沟口杂物，并请林老师处理淤积。',[say('lin','路线确认了。小枝条可以一起移开，清淤由我处理。'),say('xiaoya','我来跑腿，你来指路！')])]},
{id:2,name:'绿叶里的能量工坊',short:'叶片',season:'春季 · 枝叶之间',reward:60,icon:'leaf',summary:'发现叶片的秘密，请生态伙伴来帮忙。',lesson:'光合作用利用光、水和二氧化碳制造糖；呼吸作用白天夜晚都进行，利用糖和氧气释放可用能量。',steps:[
step('light','light','打开叶片小厨房','跟林老师进观察小屋，再放大一片绿叶做实验。',[say('xiaoya','多余的水排走了！等树慢慢恢复，它就能继续长大了吧？'),say('lin','是呀。根需要合适的水分和空气，叶片也在忙着为生长制造养分。'),say('yangguang','原来根和叶片会一起合作！叶片是怎样制造养分的呢？'),say('lin','我们去观察小屋找答案吧。实验材料都准备好了，可以用观察苗看看光、水和空气各有什么用。'),say('yangguang','那我们走吧，去小屋里看看。')]),
step('identify','identify','另一片叶子怎么了','和伙伴一起看看另一片叶子。',[say('lin','第一个实验问题解决好了！现在来看看另一片叶子，为什么有点不一样。'),say('xiaoya','右边这一片，好像有浅色小斑点。'),say('yangguang','让我们一起看看那片叶子，把发现记下来。')]),
step('defense','defense','生态伙伴保卫战','先观察对象，再用镊子、保护标志或相机处理。',[say('lin','螨类里有取食植物的，也有捕食小动物的。只收集已确认的红蜘蛛模型，捕食螨伙伴留在叶片上。'),say('yangguang','先选镊子，点红蜘蛛模型夹住，再拖到观察盒。真实的螨很小，样本采集和处理让老师来做。'),say('xiaoya','先认清，再行动！我们一起完成两轮巡查。')]),
step('review','review','留下巡查记录','比较旧伤与后续观察，提交记录。',[say('xiaoya','我们保护了叶片，也保护了伙伴！'),say('lin','旧斑点不会马上消失。生态支援的效果，还需要继续巡查。')])]},
{id:3,name:'花谢以后，果实来了',short:'成长',season:'这一季 · 开花记录',reward:50,icon:'flower',summary:'用同枝记录，找到花谢后的新变化。',lesson:'子房可以发育成果实，花萼常留在幼果下方；花瓣不会变成果肉，也不是每朵花都结果。',steps:[
step('compare','compare','找到同一根枝条','翻看两张记录照，找出同一根枝条。',[say('xiaoya','为什么花要长成果实时，花瓣会先掉下来呢？'),say('yangguang','我们知道花谢后可能结出果实，可花究竟是怎样变成果实的呢？'),say('lin','把花开放时和花瓣掉落后的两张照片拿出来，对照同一根枝条看看。先观察变化，再找答案。'),say('yangguang','照片递给你！我们一起对照这两张记录看看。'),say('lin','花萼常会留下，但变化不只有花瓣：雄蕊和花柱也会逐渐萎缩，子房则可能开始膨大。不是每朵花都能结出果实。')]),
step('order','order','花怎样长成果实','先看通常的传粉受精，再比较阳光1号，整理成长照。',[say('yangguang','我发现，花萼还留在原来的位置，白花瓣掉落了，中间的鼓包也比以前大了一点！'),say('lin','对。鼓包叫子房，里面有胚珠。我们先把花的各个部分认清楚。'),say('lin','花梗把花连在枝条上，运输水和养分；花托像底座，连接花的其他部分。花萼包住小时候的花蕾，帮助保护它。'),say('lin','白色花瓣和花香能吸引一些传粉昆虫。花开后，花瓣完成了这部分任务，常会慢慢凋落，不会变成果肉。'),say('lin','雄蕊由花丝和花药组成。花丝托起花药，花药里形成花粉。中间的雌蕊包括柱头、花柱和子房。'),say('lin','柱头接住花粉，花柱连接柱头和子房。胚珠在花发育时就在子房里面形成，里面会形成含卵细胞的胚囊。现在先记住：胚珠在子房里面。'),say('yangguang','说到种子，观察档案里写着：阳光1号桔柚果肉脆嫩、容易剥皮，而且是无核品种。'),say('xiaoya','别的橘子里能找到籽，它的籽到哪里去了？'),say('lin','我们可以先了解普通的花朵怎么变成果实，再来研究阳光一号为什么这样特殊。点花药，从传粉开始吧。')]),
step('track','track','发现那颗小绿果','对照旧照片，拍下同一枝上的幼果，留下新记录。',[say('xiaoya','原来花瓣不用粘回去，子房会慢慢长大！'),say('yangguang','阳光1号开过花以后，比较多的花能留下来，开始长成小果子。留下的小果越多就越好吗？'),say('lin','不一定。树能供给的物质有限，果农会合理疏去一些果，让留下的果实更好地发育。不是每朵花都能留下成果。'),say('lin','阳光1号容易裂果，就是果子还没摘，果皮自己裂开的现象。水分忽多忽少会增加风险，我们要按方案均匀供水。'),say('yangguang','还要注意通风和光照，长大需要时间。现在对照照片，找到同一根枝条的小绿果，再用相机记录它；让它继续留在树上长大吧。')])]},
{id:4,name:'谁准备好出发',short:'成熟',season:'秋冬 · 接近采收',reward:60,icon:'fruit',summary:'看记录，做判断，再准备天气防护。',lesson:'采收要结合品种、记录和检查；无法确定的异常先标记并请专业人员核查。',steps:[
step('evidence','evidence','采收小侦探','点果实查三类证据，再拖进对应篮子。',[say('yangguang','分享会快到了！桌上三颗果子，谁准备好出发了？'),say('xiaoya','A有青斑，B金黄金黄，C好像有斑点……只看外表够吗？'),say('lin','不够。点果子，看它旁边的品种身份、生长记录和采前检查。三项看全，再放进对应篮子。'),say('yangguang','笔记本带来了！查证和分类都会自动记下，随时点右上角翻看。')]),
step('weather','weather','寒潮前夜','查水路，拖支架与覆盖布，再请老师复核。',[say('xiaoya','天气预报说寒潮要来了，小树会不会受到影响？'),say('lin','虽然阳光一号具有一定耐寒性，但如果寒潮持续过久，小树可能会冻伤。'),say('yangguang','那我们该怎么办？'),say('lin','先复查树旁原有水路。再按我的方案，用左右支架撑起透气园艺布。'),say('yangguang','覆盖层是什么？有什么作用？'),say('lin','覆盖层像小被子，让树和地面里的热量慢一点跑掉。它不会自己发热。'),say('lin','冷夜里，覆盖层减少植物向冷天空的净辐射散热，也减缓部分冷风带走热量。防护能力还要看天气和材料。'),say('lin','本关用有微孔的园艺无纺布，不是密封塑料膜。罩住树冠和下方区域，支架撑开、不压叶、不绑紧树干、不封排水沟。'),say('lin','布料本身能透气；回暖后我还会掀开覆盖布，调整通风。现在拖材料到标记位置吧！')]),
step('handover','handover','让记录和果实一起出发','翻看笔记本，点击可采篮交接。',[say('xiaoya','三颗样本的调查都记下了，防寒准备也有记录！'),say('lin','只有已核准的A进入本次可采篮。B继续观察，C保留异常记录交给我。等分享会到了，也请邻居和老朋友尝尝大家照顾的果实。'),say('yangguang','翻开笔记本看看，再点绿色可采篮。清单和记录会一起交给林老师。')])]},
{id:5,name:'阳光一号的香气档案',short:'身份',season:'丰收 · 分享之前',reward:80,icon:'book',summary:'从果皮香气出发，查清品种来历，把五页发现装进分享篮。',lesson:'分清果皮精油与果肉汁液，分别记录大邑产地与阳光1号桔柚品种。',steps:[
step('peel','peel','香味的小口袋','比较三种部位，放大果皮并轻弯观察。',[
say('xiaoya','林老师，采收清单交给你了，防寒记录也核对好了。这筐橘子可以准备送去分享会了吗？'),
say('lin','可以准备了。把通过检查的果实和成长档案一起收好，送出去时，也把它们的故事讲清楚。'),
say('yangguang','还差一页！大家闻到橘子的香气时，可能会问：这股香味藏在哪里？'),
say('xiaoya','我猜藏在果肉里，橘子汁也是香香的！'),
say('lin','今天要找的是外层果皮里的精油腺体，像装精油的小口袋。果肉里的汁液要另作记录。'),
say('yangguang','先看看外层果皮、白色内层和果肉，再把外层果皮放大，轻轻弯一下，看看会出现什么。'),
say('lin','图中是放大后的液滴示意，不是把香气画出来。看完后，选一个正确的名字记进档案。')]),
step('family','family','阳光1号桔柚的家族档案','找齐两个亲本与正确的育种过程。',[
say('yangguang','果皮的香气记录好了。阳光一号的名字里既有“橘”又有“柚”，这个品种的名字又藏着什么故事呢？'),
say('xiaoya','是把橘子和柚子的果汁混在一起了吗？'),
say('lin','果汁混合会变成饮料，不能培育出新的果树品种。要找阳光一号的来历，得翻育种档案。'),
say('lin','阳光1号桔柚的两个亲本，是红美人，也叫爱媛28，和春香桔柚。育种人员通过杂交，再经过培育、试验和持续选择，才选出了这个品种。'),
say('yangguang','原来这个品种的来历，要从两张亲本卡和一张选育过程卡里找。一起把它们放进档案吧！')]),
step('traits','traits','家乡与品种，分别记下','先确定家乡，再选择有资料支持的三个特点。',[
say('xiaoya','家族档案齐了！那它的品种就叫“大邑橘子”吗？'),
say('yangguang','大邑是这片果园的家乡，园里的这个品种叫阳光1号桔柚。家乡和品种要分开写。'),
say('lin','对。产地卡记“四川成都·大邑”，品种卡记“阳光1号桔柚”。同一个品种，也能在适宜的其他地方种植。'),
say('xiaoya','香气这页还想添上：容易剥皮、果肉脆嫩，还有一点柚类香气。这样写对吗？'),
say('lin','这些是品种资料支持的特点。每批果实还要看实际记录，不能写成“所有橘子里最甜”。'),
say('yangguang','那就先贴好家乡卡，再把有依据的三个特点选出来。这张介绍卡，要让来分享的朋友看得明白。')]),
step('basket','basket','把发现装进丰收篮','点击分享篮，把五张图文发现卡装好。',[
say('xiaoya','香气、家族和家乡都查清了。这次不只知道橘子好吃，还知道该怎样介绍它！'),
say('yangguang','把这一页和雨后排水、叶片伙伴、花果成长、采收防护放在一起，正好是五页发现。'),
say('lin','这些记录写着你们怎样观察、怎样判断，也写着照顾果树时做过的事。整理好，和果实一起装进分享篮吧。'),
say('xiaoya','以前我想快点看到果实，现在还想把这一季的故事讲给大家听。'),
say('yangguang','小管家，点点分享篮，把五张发现卡装好。果实和成长记录都齐了，一起把春天约好的礼物送给林老师吧。')])]}];
const prologue=Opening.scenes.flatMap(x=>x.lines.concat(x.after));
const ending=[{"who":"yangguang","text":"分享会到了。我们把从春天收好的礼物卡，也放进这筐橘子里吧。"},{"who":"xiaoya","text":"林老师，往年总是你把橘子分给大家。今年这一筐，是我们和小管家一起照顾、挑选后，想送给你的。"},{"who":"yangguang","text":"还有这本观察记录，从雨后的水路一直记到了丰收。约好要一起送出的果实和成长故事，都在这里。"},{"who":"lin","text":"原来春天那个大篮子，是为我准备的。谢谢你们。这份心意和这些认真写下的发现，我都收到了。"},{"who":"xiaoya","text":"那时候我只想赶快浇水，让树长大。后来才知道，先看清楚、耐心等待，也是在好好照顾它。"},{"who":"lin","text":"来，我们把橘子分给大家，也把观察中学会的事慢慢讲给他们听。这一季的收成，是大家一起照顾的结果。"},{"who":"xiaoya","text":"去年我第一次收到果园的分享，觉得自己也是这里的一员。今年，我也能给别人准备一份了！"},{"who":"yangguang","text":"小管家，第一筐丰收礼物送到了。谢谢你陪我们把春天的约定，做到今天。以后有新发现，我们还一起记下来。"}];
const shop=Economy.items;
const samples=[
{id:'A',name:'编号 A',appearance:'黄橙色，仍带青斑',facts:['阳光1号桔柚；外皮带青斑不能单独判定成熟。','本株生长、管理与采样记录齐全，已经进入计划采收期。','林老师记录：本批成熟度与品质检查符合采收要求。'],answer:'harvest',note:'A列入可采清单：三类证据一致。带青斑不等于一定没熟。'},
{id:'B',name:'编号 B',appearance:'金黄色，外观漂亮',facts:['本批教学柑橘样本，外皮金黄；品种身份待补核。','生长记录有缺项，不能确认是否进入计划采收期。','采前检查尚未完成，需要补齐资料再判断。'],answer:'observe',note:'B继续观察：补齐品种、记录和检查，不能因为好看就采。'},
{id:'C',name:'编号 C',appearance:'橙黄色，局部有斑点',facts:['阳光1号桔柚教学样本，表皮出现异常斑点。','巡查记录了斑点和位置，原因尚未确认。','林老师尚未完成异常核查，不进入本批可采清单。'],answer:'teacher',note:'C请老师核查：保留异常记录，不凭斑点直接诊断。'}];
const basketLabels={harvest:'可采收',observe:'需观察',teacher:'待核查'};
const discoveries=[{id:0,title:'雨后排水',detail:'先看土壤，再给多余的水找到出口。',icon:'water'},{id:1,title:'叶片与伙伴',detail:'光、水、CO₂参与制造养分，也要保护捕食螨。',icon:'leaf'},{id:2,title:'花到果实',detail:'同枝照片记录花谢，子房慢慢发育成果实。',icon:'flower'},{id:3,title:'采收与防寒',detail:'根据证据分类，按老师方案保护幼树。',icon:'fruit'},{id:4,title:'香气和品种',detail:'果皮藏着精油；家乡与品种分别记录。',icon:'book'}];
function emptyNotebook(){return{learning:[],classified:[],read:[],weather:[],handed:false,packed:false};}

const waves=[[{id:'a',type:'pest',x:30,y:37},{id:'b',type:'pest',x:66,y:58},{id:'c',type:'ally',x:66,y:29}],[{id:'d',type:'pest',x:27,y:53},{id:'e',type:'pest',x:67,y:36},{id:'f',type:'ally',x:47,y:64},{id:'g',type:'unknown',x:76,y:66}]];
function freshRun(){return{step:0,talk:0,puzzle:{}};}
function initial(){return{version:1,name:'小管家',joined:false,screen:'welcome',current:1,runs:chapters.map(freshRun),completed:[],editorCredit:0,granted:[],owned:[],equipped:[],side:{stage:0,found:[],done:false},prologue:0,intro:Opening.initial(),ending:0,settings:{voice:false,large:false},notice:'',speaker:'yangguang',notebook:emptyNotebook(),notebookOpen:false};}
const unique=(a,allowed)=>(Array.isArray(a)?a:[]).filter((x,i,s)=>allowed.includes(x)&&s.indexOf(x)===i);
const number=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
const cleanName=v=>Array.from(String(v||'小管家').replace(/[\u0000-\u001f<>]/g,'').trim()).slice(0,12).join('')||'小管家';
function normalize(raw){
const s=initial();if(!raw||raw.version!==1)return s;s.name=cleanName(raw.name);s.joined=raw.joined===true;
if(!s.joined)return s;s.editorCredit=Number.isFinite(raw.editorCredit)?Math.max(0,Math.min(100000,Math.floor(raw.editorCredit))):0;
for(let i=1;i<=chapters.length;i++){if(Array.isArray(raw.completed)&&raw.completed.includes(i)&&(i===1||s.completed.includes(i-1)))s.completed.push(i);else break;}
s.current=Math.max(1,Math.min(number(raw.current,chapters.length)||1,s.completed.length+1,chapters.length));
const nb=raw.notebook||{};s.notebook={learning:unique(nb.learning,['respiration','photosynthesis','mites','patrol','photos','reproduction','growth']),classified:unique(nb.classified,['A','B','C']),read:unique(nb.read,['A0','A1','A2','B0','B1','B2','C0','C1','C2']),weather:unique(nb.weather,['drain','left','right','top','handover']),handed:nb.handed===true,packed:nb.packed===true};s.notebookOpen=raw.notebookOpen===true;
if(!raw.notebook&&s.completed.includes(4)){s.notebook={classified:['A','B','C'],read:['A0','A1','A2','B0','B1','B2','C0','C1','C2'],weather:['drain','left','right','top','handover'],handed:true,packed:s.completed.includes(5)};}
s.runs=chapters.map((c,i)=>{const r=raw.runs&&raw.runs[i]||{},p=r.puzzle||{};return{timeSeen:r.timeSeen===true,step:number(r.step,c.steps.length),talk:number(r.talk,40),puzzle:{camera:['soil','ditch','room','plant','leaf','sample-leaf','anatomy','weather-drain','cell','chloroplast','respiration'].includes(p.camera)?p.camera:'wide',organelle:['wall','membrane','cytoplasm','cytosol','nucleus','vacuole','chloroplast','mitochondrion'].includes(p.organelle)?p.organelle:'wall',respPeriod:p.respPeriod==='night'?'night':'day',respInputs:unique(p.respInputs,['sugar','oxygen']),respDone:unique(p.respDone,['day','night']),cellsSeen:p.cellsSeen===true,chloroplastSeen:p.chloroplastSeen===true,trackRecorded:p.trackRecorded===true,photoOpen:p.photoOpen===true,photoDelivered:p.photoDelivered===true,reproStage:number(p.reproStage,4),reproDone:p.reproDone===true,growthSlots:Array.isArray(p.growthSlots)&&p.growthSlots.length===4?p.growthSlots.map(x=>['bud','flower','drop','fruit'].includes(x)?x:''):['','','',''],grabbed:typeof p.grabbed==='string'?p.grabbed.slice(0,2):'',captureStage:p.captureStage==='delivered'?'delivered':'',labEntered:p.labEntered===true,leafOpened:p.leafOpened===true,sceneIntro:['room','plant','cell','chloroplast','respiration','pollination','fertilization','seedfruit','variety'].includes(p.sceneIntro)?p.sceneIntro:'',sceneTalk:number(p.sceneTalk,20),seenSpecimens:unique(p.seenSpecimens,['pest','ally']),specimen:['pest','ally'].includes(p.specimen)?p.specimen:'',tool:['tweezers','shield','camera'].includes(p.tool)?p.tool:'',animTarget:typeof p.animTarget==='string'?p.animTarget.slice(0,2):'',animTool:['tweezers','shield','camera'].includes(p.animTool)?p.animTool:'',actionStage:['running','done'].includes(p.actionStage)?p.actionStage:'idle',flowStage:['running','done'].includes(p.flowStage)?p.flowStage:'idle',teacherStage:['running','done'].includes(p.teacherStage)?p.teacherStage:'idle',selectedDebris:['twigs','trash'].includes(p.selectedDebris)?p.selectedDebris:'',found:unique(p.found,['soil','puddle','flow','twigs','trash','silt','before','after','vein','trail','water','drain','left','right','top','handover']),chosen:unique(p.chosen,['bud','flower','drop','fruit','red','spring','breeding','easy','tender','aroma']),angles:Array.isArray(p.angles)&&p.angles.length===3?p.angles.map(x=>number(x,3)):[0,1,0],answer:typeof p.answer==='string'?p.answer.slice(0,32):'',light:p.light===true,water:p.water===true,air:p.air===true,everFull:p.everFull===true,compared:p.compared===true,wave:number(p.wave,2),locked:typeof p.locked==='string'?p.locked.slice(0,2):'',handled:unique(p.handled,['a','b','c','d','e','f','g']),sample:number(p.sample,2),sampleSelected:p.sampleSelected===true,factIndex:[0,1,2].includes(p.factIndex)?p.factIndex:-1,selectedItem:typeof p.selectedItem==='string'?p.selectedItem.slice(0,16):'',drainChecks:unique(p.drainChecks,['basin','mouth','outlet']),reviewStage:['running','done'].includes(p.reviewStage)?p.reviewStage:'idle',read:unique(p.read,['A0','A1','A2','B0','B1','B2','C0','C1','C2','D0','D1','D2']),sorted:unique(p.sorted,['A','B','C','D']),photo:p.photo==='after'?'after':'before',area:unique([p.area],['peel','pith','pulp'])[0]||'',seen:unique(p.seen,['peel','pith','pulp']),zoom:p.zoom===true,bent:p.bent===true,labeled:p.labeled===true,origin:p.origin===true,packed:unique(p.packed,[0,1,2,3,4]),solved:p.solved===true}};});
if(!raw.notebook&&s.current===4){const r=s.runs[3];if(r.step===0){r.puzzle.sorted=[];r.puzzle.read=[];}else{s.notebook.classified=['A','B','C'];s.notebook.read=['A0','A1','A2','B0','B1','B2','C0','C1','C2'];s.notebook.weather=(r.puzzle.found||[]).filter(x=>['drain','left','right','top','handover'].includes(x));if((r.puzzle.found||[]).includes('drain'))r.puzzle.drainChecks=['basin','mouth','outlet'];}}
const savedHandover=raw.runs&&raw.runs[3]&&raw.runs[3].puzzle||{};s.runs[3].puzzle.handoverReviewed=savedHandover.handoverReviewed===true;
s.side={stage:number(raw.side&&raw.side.stage,2),found:unique(raw.side&&raw.side.found,['trail','record','monitor']),done:!!(raw.side&&raw.side.done&&s.completed.includes(3))};
if(s.side.done){s.side.stage=2;s.side.found=['trail','record','monitor'];}else{s.side.stage=s.side.found.includes('trail')?(s.side.found.includes('record')?2:1):0;}
// Restore the bonus before validating purchases a second time.
s.granted=unique(raw.granted,Economy.outfits.map(x=>x.id));s.owned=[];let funds=balance(s);for(const id of unique(raw.owned,shop.map(x=>x.id))){const item=shop.find(x=>x.id===id);const cost=s.granted.includes(id)?0:item.price;if(funds>=cost){s.owned.push(id);funds-=cost;}}s.equipped=unique(raw.equipped,s.owned);
s.settings={voice:!!(raw.settings&&raw.settings.voice),large:!!(raw.settings&&raw.settings.large)};s.prologue=number(raw.prologue,prologue.length);s.intro=Opening.normalize(raw.intro,raw.screen==='prologue');s.ending=number(raw.ending,ending.length);
const screens=['profile','welcome','prologue','yard','map','level','complete','journal','bag','shop','side','ending','celebrate'];s.screen=screens.includes(raw.screen)?raw.screen:'map';if(s.screen==='welcome')s.screen='map';if(['ending','celebrate'].includes(s.screen)&&s.completed.length<chapters.length)s.screen=s.completed.includes(5)?'yard':'map';if(s.screen==='complete'&&!s.completed.includes(s.current))s.screen='map';if(s.screen==='side'&&!s.completed.includes(3))s.screen='map';
if(Number(raw.current)>5||['culture-hook','culture-create'].includes(raw.screen)){s.current=Math.min(5,s.completed.length+1);s.screen='yard';s.notebookOpen=false;s.ending=0;}
if(s.screen==='level'&&s.runs[s.current-1].step>=chapters[s.current-1].steps.length){if(s.completed.includes(s.current))s.screen='complete';else{s.runs[s.current-1]=freshRun();s.screen='map';}}return s;
}
function balance(s){return (s.editorCredit||0)+s.completed.reduce((n,id)=>n+chapters[id-1].reward,0)+(s.side.done?10:0)-s.owned.reduce((n,id)=>n+((s.granted||[]).includes(id)?0:(shop.find(x=>x.id===id)||{price:0}).price),0);}
function current(s){const c=chapters[s.current-1],r=s.runs[s.current-1];return{chapter:c,run:r,step:c.steps[r.step],p:r.puzzle};}
function ready(s){const {step:t,p}=current(s);if(!t)return false;const f=p.found||[],c=p.chosen||[];switch(t.kind){case'inspect':return['soil','puddle','flow'].every(x=>f.includes(x));case'block':return p.answer==='ditch';case'route':return p.solved===true;case'clear':return['twigs','trash','silt'].every(x=>f.includes(x));case'light':return p.light&&p.water&&p.air&&p.compared&&p.leafOpened&&p.labEntered&&p.cellsSeen&&p.chloroplastSeen&&(p.respDone||[]).length===2;case'identify':return p.answer==='mite'&&['pest','ally'].every(x=>(p.seenSpecimens||[]).includes(x));case'defense':return p.wave===2;case'review':return p.answer==='review';case'compare':return f.includes('before')&&f.includes('after')&&p.answer==='A';case'order':return p.reproDone&&(p.growthSlots||c).join(',')==='bud,flower,drop,fruit';case'track':return p.answer==='A'&&p.trackRecorded===true;case'evidence':return samples.every(x=>(p.sorted||[]).includes(x.id));case'weather':return['drain','left','right','top','handover'].every(x=>f.includes(x));case'handover':return p.answer==='checked';case'peel':return(p.seen||[]).length===3&&p.zoom&&p.bent&&p.labeled;case'family':return['red','spring','breeding'].every(x=>c.includes(x));case'traits':return p.origin&&['easy','tender','aroma'].every(x=>c.includes(x));case'basket':return(p.packed||[]).length===5;default:return false;}}
function baseTransition(original,type,value){
const s=JSON.parse(JSON.stringify(original));s.notice='';const inform=(text,who)=>{s.notice=text;s.speaker=who||'yangguang';return s;};
if(type==='editor-unlock'){s.joined=true;s.intro.finished=true;s.completed=chapters.map(x=>x.id);s.editorCredit=0;s.editorCredit=Math.max(0,9999-balance(s));s.screen='yard';s.notice='编辑测试已就绪：五关开放，橘叶币 9999 枚。';return s;}
if(type==='start'&&!s.joined){s.joined=true;s.name=cleanName(value);s.screen='prologue';return s;}
if(!s.joined){if(type==='setting'&&['voice','large'].includes(value)){s.settings[value]=!s.settings[value];return s;}return original;}
if(type==='setting'&&['voice','large'].includes(value)){s.settings[value]=!s.settings[value];return s;}
if(type==='view-settlement'){const n=Number(value);if(!s.completed.includes(n))return original;s.current=n;s.screen='complete';s.notebookOpen=false;return s;}
if(type==='rename'&&s.screen==='profile'){s.name=cleanName(value);return s;}
if(type==='navigate'&&['profile','yard','map','journal','bag','shop'].includes(value)){s.screen=value;return s;}
if(type==='enter'||type==='replay'){const n=Number(value);if(!Number.isInteger(n)||n<1||n>chapters.length||n>s.completed.length+1)return original;s.current=n;if(type==='replay'||s.runs[n-1].step>=chapters[n-1].steps.length)s.runs[n-1]=freshRun();s.screen='level';return s;}
if(type==='buy'){const item=shop.find(x=>x.id===value);if(!item||s.owned.includes(value))return original;if(balance(s)<item.price)return inform('橘叶币还不够。完成新的发现，再回来挑喜欢的。');s.owned.push(value);if(item.kind)return inform('已兑换'+item.name+'，可以随时使用。','xiaoya');s.equipped.push(value);return inform('已经摆好'+item.name+'，回果园就能看见。','xiaoya');}
if(type==='equip'&&s.owned.includes(value)){s.equipped=s.equipped.includes(value)?s.equipped.filter(x=>x!==value):s.equipped.concat(value);return s;}
if(type==='ending'&&s.completed.length===chapters.length){s.screen=s.ending>=ending.length?'celebrate':'ending';return s;}
if(s.screen==='prologue'){if(type==='talk')s.prologue++;if(type==='skip')s.prologue=prologue.length;if(s.prologue>=prologue.length)s.screen='yard';return s;}
if(s.screen==='ending'){if(type==='talk')s.ending++;if(type==='skip')s.ending=ending.length;if(s.ending>=ending.length)s.screen='celebrate';return s;}
if(type==='side'&&s.completed.includes(3)){s.screen='side';return s;}
if(s.screen==='side'){
if(type==='side-inspect'){if(value!=='trail')return inform('对照正常叶脉，再看看银白色弯曲的路线。');if(!s.side.found.includes('trail'))s.side.found.push('trail');s.side.stage=1;return inform('这个教学样本是潜叶蛾的虫道。幼虫在嫩叶表皮下取食。','lin');}
if(type==='side-record'){if(!s.side.found.includes('trail'))return original;if(value!=='record')return inform('擦去画面不会让叶片长回去。先拍照、标记，再请老师判断。');if(!s.side.found.includes('record'))s.side.found.push('record');s.side.stage=2;return inform('观察点已经记下。按老师安排布设监测位置。');}
if(type==='side-monitor'&&s.side.found.includes('record')){if(value!=='marked')return inform('装置要针对对象和位置使用。请选有标旗的位置。','lin');if(!s.side.done){s.side.done=true;s.side.found.push('monitor');}return inform('巡查记录完成！获得潜叶蛾图鉴与10橘叶币。以后继续观察新梢。','lin');}return s;}
if(s.screen!=='level')return original;
const {chapter:c,run:r,step:t,p}=current(s);if(!t)return original;
if(type==='talk'||type==='skip'){r.talk=type==='skip'?t.lines.length:Math.min(t.lines.length,r.talk+1);return s;}
if(r.talk<t.lines.length)return original;
if(type==='next'){if(!ready(s))return inform('还有一条发现没有完成。看看本关任务和提示。');if(r.step===c.steps.length-1){if(!s.completed.includes(c.id))s.completed.push(c.id);r.step++;s.screen='complete';if(c.id===5)s.ending=0;}else{r.step++;r.talk=0;r.puzzle={};}return s;}
if(type==='hint'){const hints={inspect:'先点树下的土壤，走近后用观察镜看看，再点击“顺着水流看看”。',block:'沿已有支沟找枯枝和淤积，根区不是出口。',route:'从左上方树盘出发，经上中、正中、中右，到右下安全出口。点击三个沟段改变方向。',clear:'点树下沟口进入近景，把小枝条和落叶团拖进收集篮。也可点选杂物再点篮子；最后请林老师清淤。',light:'跟着观察点，从小屋到整株、叶片、叶肉细胞和叶绿体。光给能量，水与CO₂给原料；三项齐全后改变条件再恢复。',identify:'观察样本与身份卡。红蜘蛛属于害螨，不能把捕食螨伙伴当目标。',defense:'先选镊子，再点红蜘蛛模型夹住并拖入观察盒。伙伴点叶盾，未知点拍照。每轮都记录完整后，用同一个按钮继续。',review:'旧伤会留在记录中。请选择提交巡查记录。',compare:'点开两张照片，比较V形分叉、长叶方向和花的位置，再找同一根枝条。',order:'花苞、开花、花瓣脱落、幼果长大。点错可以撤回。',track:'比对档案中的A编号与同一个标记位置。',evidence:'点一颗果子，查看它身边的三类证据。看完后拖到篮子；也可点选果子再点篮子。颜色只是线索。',weather:'点树旁水路进入近景，检查树盘、沟口和出口。返回幼树后拖支架与透气布，最后请老师复核。',handover:'采收清单与异常记录都要交接。',peel:'比较三个部位，选外层果皮放大，轻弯后把液滴标为精油。',family:'找红美人（爱媛28）、春香桔柚与杂交选育。',traits:'家乡是大邑；有资料支持的特点是较易剥皮、脆嫩化渣和略带柚香。',basket:'五张图文卡片写出了你做过的发现。点分享篮，一起装入。'};return inform(hints[t.kind]||'先看看观察标记。');}
const add=(key,v)=>{p[key]=p[key]||[];if(!p[key].includes(v))p[key].push(v);};
switch(t.kind){
case'inspect':
if(type==='focus'&&value==='soil'){p.camera='soil';return s;}
if(type==='back-scene'){p.camera='wide';return s;}
if(type==='soil-observe'&&p.camera==='soil'){add('found','soil');add('found','puddle');return inform('土壤颜色深深的，低处还有积水。土壤还是湿的，现在不用着急加水。');}
if(type==='flow-start'&&p.camera==='soil'){if(!(p.found||[]).includes('soil'))return inform('先用观察镜看看土壤和低处的小水洼。');if(p.flowStage!=='done')p.flowStage='running';return s;}
if(type==='flow-finish'&&p.flowStage==='running'){p.flowStage='done';add('found','flow');return inform('水从树盘低处流出来，来到支沟口，却没有继续向外走。','xiaoya');}
if(type==='water')return inform('先走近看看土壤，我们还没有收集到足够的线索。');break;
case'block':
if(type==='focus'&&value==='ditch'){p.camera='ditch';return s;}
if(type==='back-scene'){p.camera='wide';return s;}
if(type==='choose'&&p.camera==='ditch'){if(value==='ditch'){p.answer=value;return inform('找到了！杂物和淤积挡在原有支沟口。先规划水路，再一起疏通。','lin');}return inform('这里不是堵点。看看水停住的沟口，先不动树根。');}break;
case'route':if(type==='rotate'){const i=Number(value);if([0,1,2].includes(i)){p.angles=p.angles||[0,1,0];p.angles[i]=(p.angles[i]+1)%4;p.solved=false;}return s;}if(type==='route-check'){p.angles=p.angles||[0,1,0];p.solved=p.angles.join(',')==='2,0,2';return inform(p.solved?'路线通了！下一步和伙伴一起清理堵点。':'这条水路还没连上。从树盘顺着沟段，检查每个接口。',p.solved?'xiaoya':'yangguang');}break;
case'clear':
if(type==='focus'&&value==='ditch'){p.camera='ditch';return s;}
if(type==='back-scene'){p.camera='wide';return s;}
if(type==='select-debris'&&p.camera==='ditch'&&['twigs','trash'].includes(value)&&!(p.found||[]).includes(value)){p.selectedDebris=value;return s;}
if(type==='drop-debris'&&p.camera==='ditch'&&['twigs','trash'].includes(value)){add('found',value);p.selectedDebris='';return inform(value==='twigs'?'小枝条已经收进篮子。':'堵沟的落叶团已经收好了。','xiaoya');}
if(type==='collect-selected'&&p.selectedDebris)return transition(s,'drop-debris',p.selectedDebris);
if(type==='teacher-start'&&p.camera==='ditch'){if(!['twigs','trash'].every(x=>(p.found||[]).includes(x)))return inform('先把两处小杂物收进篮子，剩下的淤积交给我。','lin');if(p.teacherStage!=='done')p.teacherStage='running';return s;}
if(type==='teacher-finish'&&p.teacherStage==='running'&&['twigs','trash'].every(x=>(p.found||[]).includes(x))){p.teacherStage='done';add('found','silt');return inform('林老师沿着已有沟渠处理好了淤积。水终于向出口流走了！','lin');}break;
case'light':if(type==='toggle'&&['light','water','air'].includes(value)){p[value]=!p[value];if(p.everFull&&!(p.light&&p.water&&p.air))p.compared=true;if(p.light&&p.water&&p.air)p.everFull=true;return inform(p.light&&p.water&&p.air?(p.compared?'对比完成！光、水和二氧化碳参与制造养分的过程。':'条件齐了！再改变一项看看画面，然后恢复。'):'观察示意怎样改变。真实植物不会点一下就长高。');}break;
case'identify':if(type==='choose'){if(value==='mite'){p.answer=value;return inform('教学样本确认了。柑橘红蜘蛛是害螨，接下来请捕食螨支援。','lin');}return inform(value==='ally'?'捕食螨是生态伙伴，看看两张身份卡的区别。':'不确定时先记录。本次教学样本可以与红蜘蛛身份卡对照。');}break;
case'defense':{p.wave=p.wave||0;p.handled=p.handled||[];const targets=waves[p.wave]||[];if(type==='lock'&&targets.some(x=>x.id===value)){p.locked=value;const obj=targets.find(x=>x.id===value);return inform({pest:'确认是教学害螨观察点，可以选择生态支援。',ally:'这是捕食螨伙伴，请选择保护伙伴。',unknown:'目前无法确定，请拍照求助。'}[obj.type]);}if(['support','protect','report'].includes(type)){const obj=targets.find(x=>x.id===p.locked);if(!obj)return inform('先点一个观察对象，用观察镜确认。');const expected={pest:'support',ally:'protect',unknown:'report'}[obj.type];if(type!==expected)return inform(obj.type==='ally'?'等等，它是来帮忙的！看看身份卡和盾牌。':'先看清对象，选择与身份对应的行动。','xiaoya');add('handled',obj.id);return inform({pest:'生态伙伴正在支援，这处观察点已记录。',ally:'伙伴受到保护，继续巡查。',unknown:'照片已经发送给林老师。先保留观察记录。'}[obj.type]);}if(type==='wave-next'){if(!targets.every(x=>p.handled.includes(x.id)))return inform('这一轮还有观察对象没有处理。也要保护伙伴，并记录未知点。');p.wave++;p.locked='';return inform(p.wave===2?'两轮配合完成！接下来提交巡查记录。':'第一轮完成。下一轮有伙伴和未知点，仔细区分。','xiaoya');}break;}
case'review':if(type==='choose'){if(value==='review'){p.answer=value;return inform('原有受害记录已保留，后续继续巡查。','lin');}return inform('旧斑点不会被擦掉。把前后记录交给老师一起看。');}break;
case'compare':if(type==='photo'&&['before','after'].includes(value)){p.photo=value;add('found',value);return inform(value==='before'?'旧照片记录的是编号A枝条。':'花瓣落下后，绿色花萼还留着，中间的子房开始膨大。');}if(type==='choose'){if((p.found||[]).length<2)return inform('先把之前和后来的照片都看一遍。');if(value==='A'){p.answer=value;return inform('编号和位置都对上了。看看这段变化需要怎样的时间。');}return inform('先看分叉形状、长叶朝向和花的位置，再和旧照片比一比。');}break;
case'order':if(type==='order'&&['bud','flower','drop','fruit'].includes(value)){add('chosen',value);return s;}if(type==='undo'){p.chosen=(p.chosen||[]).slice(0,-1);return s;}if(type==='order-check')return inform(ready(s)?'顺序对了！花瓣落到一边，中间的子房慢慢发育成果实。':'再比较相邻照片。可以撤回一步重新排。');break;
case'track':if(type==='choose'){if(value==='A'){p.answer=value;return inform('找到同一枝的小绿果！不是每朵花都结果，记录变化也需要等待。','lin');}return inform('先对照旧标记，我们找的是编号A的那一枝。');}break;
case'evidence':{p.sample=p.sample||0;const sample=samples[p.sample];if(type==='sample'){const i=Number(value);if(Number.isInteger(i)&&i>=0&&i<samples.length){p.sample=i;return s;}}if(type==='read'&&[0,1,2].includes(Number(value))){add('read',sample.id+Number(value));return inform(sample.facts[Number(value)],'lin');}if(type==='sort'){if(![0,1,2].every(i=>(p.read||[]).includes(sample.id+i)))return inform('先看完品种、记录和检查，再作判断。');if(value!==sample.answer)return inform(sample.note);add('sorted',sample.id);return inform(sample.note,'lin');}break;}
case'weather':if(type==='weather'){if(value==='drain'){add('found','drain');return inform('既有水路已经复查，没有新的堵点。');}if(['left','right','top'].includes(value)){if(!(p.found||[]).includes('drain'))return inform('先查水路，再按方案保护标记幼树。');add('found',value);return inform('这个固定位置已确认。安装和后续调整由老师复核。','lin');}if(value==='handover'){if(!['drain','left','right','top'].every(x=>(p.found||[]).includes(x)))return inform('还有防护固定点没确认，先完成方案。');add('found',value);return inform('三项准备已完成。这是游戏天气演示，之后还要继续巡查。','lin');}}break;
case'handover':if(type==='choose'){if(value==='checked'){p.answer=value;return inform('采收清单与异常样本记录都已交接，分享篮准备进入下一步。','lin');}return inform('赶时间也要完成检查，未知样本先交给老师。');}break;
case'peel':if(type==='area'&&['peel','pith','pulp'].includes(value)){p.area=value;add('seen',value);return inform({peel:'外层果皮有细小的点，可以再放大。',pith:'这是白色内层，记下它与外层的区别。',pulp:'果肉里有装着汁液的汁囊。这次要找果皮的精油小口袋。'}[value]);}if(type==='zoom'){if((p.seen||[]).length<3)return inform('先点画面里的外层果皮、白色内层和果肉，比较三个部位。');p.area='peel';p.zoom=true;return inform('圆形的小口袋是精油腺体。点果皮上的光圈，轻弯观察。','lin');}if(type==='bend'){if(!p.zoom)return inform('先放大观察外层果皮。');if(p.bent||p.actionStage==='running')return original;p.actionStage='running';return inform('果皮正在轻弯，看看小口袋里的液滴怎样被挤出来。');}if(type==='peel-bend-finish'&&p.actionStage==='running'){p.actionStage='done';p.bent=true;return inform('看见金黄色液滴了吗？这是果皮精油的放大示意，香气本身看不见。','lin');}if(type==='label'){if(!p.bent)return inform('先轻弯果皮，观察示意变化。');if(value!=='oil')return inform('我们弯的是果皮，和果肉汁液要分清。');p.labeled=true;return inform('记录正确！果皮精油液滴已记入档案，继续查找阳光一号的家族来历吧。');}break;
case'family':if(type==='choose'){if(['red','spring','breeding'].includes(value)){add('chosen',value);return inform({red:'红美人也叫爱媛28，是档案中的一个亲本。',spring:'春香桔柚是档案中的另一个亲本。',breeding:'育种需要培育、试验和选择，不是把果汁混在一起。'}[value],'lin');}return inform(value==='juice'?'把果汁混在一起只会得到饮料，不能得到新品种树。':'雪山是家乡风景，品种来历要看育种档案。');}break;
case'traits':if(type==='origin'){if(value==='dayi'){p.origin=true;return inform('家乡卡写四川成都·大邑，品种卡单独记录。');}return inform('我们故事里的果园来自大邑。');}if(type==='choose'){if(['easy','tender','aroma'].includes(value)){add('chosen',value);return inform('这是品种资料支持的特点。每批果实还要看实际记录。','lin');}return inform(value==='sweetest'?'不同品种各有风味，我们没有比较所有橘子的证据。':'这里种植的品种，也可以在适宜的其他产区种植。');}break;
case'basket':if(type==='pack'){const i=Number(value);if(Number.isInteger(i)&&i>=0&&i<5&&(i===4||s.completed.includes(i+1))){add('packed',i);return inform('“'+chapters[i].short+'”这一页，已经装进分享篮。','xiaoya');}}break;
}return s;
}
const cellParts={
wall:{name:'细胞壁',text:'细胞膜外侧的厚边界，支撑并保护细胞。',x:25.25,y:35.42},
membrane:{name:'细胞膜',text:'紧贴细胞壁内侧的薄膜，有选择地管理物质进出。',x:33.65,y:33.74},
nucleus:{name:'细胞核',text:'紫色的结构，保存遗传信息；内部的小圆点是核仁。',x:33.5,y:41.11},
cytoplasm:{name:'细胞质',text:'细胞膜以内、细胞核以外的区域，包括细胞器和细胞质基质。',x:29.25,y:50.97},
chloroplast:{name:'叶绿体',text:'绿色小椭圆，内部有堆叠的膜囊和基质，是光合作用的场所。',x:68.75,y:39.03},
vacuole:{name:'液泡',text:'中央的浅蓝色大空间，外有液泡膜，内有细胞液，帮助细胞保持饱满。',x:58.75,y:44.44},
cytosol:{name:'细胞质基质',text:'细胞器周围的液体部分，也叫胞质溶胶。它与叶绿体内部的基质不同。',x:70.5,y:49.31},
mitochondrion:{name:'线粒体',text:'橙色小椭圆，内膜折叠成嵴，参与呼吸作用并释放可用能量。',x:68.75,y:55.28}
};
const sceneLines={
room:[say('lin','欢迎来到观察小屋，桌上是实验用的观察苗，和果园里的树是一个品种。'),say('yangguang','为什么桌上的小树有不一样的叶片？'),say('lin','有的叶片完整，有的带着小斑点。我们先选一片完整的绿叶观察，弄懂它怎样工作，再调查另一片叶子的变化。')],
plant:[say('yangguang','这株苗有完整绿叶，也有带小斑点的叶子。先一起看看左边完整的这一片。')],
cell:[say('yangguang','叶子里面，原来有这么多小小的部分！'),say('lin','这是一个叶肉细胞的放大示意。细胞壁像支撑外墙，细胞膜管理物质进出，细胞质是许多活动发生的地方。'),say('lin','细胞核保存生长活动需要的信息；大液泡储存细胞液，也帮助细胞保持饱满。绿色的叶绿体负责光合作用，线粒体参与呼吸作用、释放能量。'),say('yangguang','点点这些部分认识它们，再去绿色的叶绿体看看！')],
respiration:[say('yangguang','叶绿体制造了糖，树怎样用上糖里的能量呢？'),say('lin','植物细胞会进行呼吸作用。我们用糖和氧气作原料，观察释放可用能量的示意；同时会产生二氧化碳和水。线粒体参与其中的大部分能量释放过程。'),say('xiaoya','太阳落山以后，树还需要能量吗？'),say('lin','需要！白天和夜晚，活的植物细胞都需要呼吸作用。没有光时，光合作用不能进行，呼吸作用却仍会继续。'),say('yangguang','我们分别在白天和夜晚送对材料，让小树的生长活动继续吧！')],
chloroplast:[say('yangguang','现在我们看到的就是叶绿体内部了吗？'),say('lin','对，我们已经进入叶肉细胞里的一个叶绿体内部了。绿色膜囊上的叶绿素能吸收光。叶片制造糖等有机物的光合作用，就在叶绿体里完成。'),say('yangguang','太阳光的能量，到底是什么？光也是原料吗？'),say('lin','光带来光能，为反应提供动力。它不是水那样的物质原料。植物把吸收的部分光能，转存为糖等有机物里的化学能。'),say('yangguang','那根送来的水和空气里的二氧化碳，分别做什么？'),say('lin','水从根进入，经过茎和叶脉送到叶内，参与光合作用的反应。释放出来的氧气来自水。蓝色水滴只表示运输方向。'),say('lin','二氧化碳从叶片上的气孔进入，为制造糖提供碳。可以把碳想成搭糖分子的材料之一；不是把二氧化碳原封不动塞进果子。'),say('yangguang','所以，光给动力，水和二氧化碳给材料，少一种就不行？'),say('lin','对，缺少它们，完整的光合作用就不能持续。真实植物还需要适宜温度、健康叶片等条件。开关是加速示意，不代表树会立刻停止生长。'),say('yangguang','来比较吧：先让三项齐全，再只关掉一项，看看少了什么，最后恢复。完成后，我们再看看树怎样使用糖里的能量。')]
};

// The typical seeded route precedes the cultivar comparison. They are not synonyms.
const reproductionLines={
pollination:[say('yangguang','花粉怎样从花药到达柱头？'),say('lin','有些花借昆虫搬运花粉，有些借风，也有些能让自己的花粉落到本花柱头上。人还可以用工具辅助授粉。不同植物的办法不一样。'),say('lin','柑橘的花瓣、花香和花蜜能吸引昆虫；这里用小蜜蜂示意搬运。花粉到达柱头叫传粉，先别把它和受精混在一起。'),say('xiaoya','原来花瓣还能帮助请来送花粉的伙伴！')],
fertilization:[say('yangguang','花粉粘在柱头上以后，还会发生什么？'),say('lin','柑橘柱头上有黏黏的分泌物，还有像小突起一样的乳突，帮助接住花粉。遇到相容、合适的花粉，它会吸水萌发，长出花粉管。'),say('lin','花粉管沿花柱向下生长，进入子房，最后到达胚珠。精细胞借这条通道送到里面，与卵细胞结合，才叫受精。'),say('xiaoya','所以，花粉管是送精细胞的通道，胚珠不是花粉掉进去变成的！'),say('lin','对。开花植物还有另一次结合，用来形成支持胚生长的胚乳，合起来叫双受精。先看清“传粉在前，受精在后”就很好。')],
seedfruit:[say('yangguang','图里的小白点是胚珠，包住它们的绿色鼓包是子房，对吗？'),say('lin','对。通常受精以后，胚珠发育成种子，受精卵发育成里面的小植物胚；子房发育成果实，子房壁参与形成果皮。'),say('lin','果实包护种子，也常帮助种子传播。这是植物繁殖的过程，不是花瓣换了颜色。'),say('xiaoya','花萼没有变成种子，也没有变成果肉，它常留在柑橘果实的果蒂附近。')],
variety:[say('yangguang','普通的过程看懂了。现在来读阳光1号的档案：无核，雄性败育，坐果率高。'),say('lin','“雄性败育”说的是花粉这一侧：不能正常提供有功能的花粉。可以想成送花粉这一环出了问题，不是整朵花都没有用了。'),say('xiaoya','可是，没有正常的花粉，怎么还长出橘子呢？'),say('lin','种子形成和果实长大是两件事。有些品种具有单性结实能力，也就是子房不经过受精就能长成果实，不必先长出完整种子。'),say('lin','阳光1号的品种论文记录了无核、雄性败育和高坐果率。不过“雄性不育”不等于“雌性不育”，也不能只凭没有籽，就断定所有品种都用了同一种办法。'),say('yangguang','我记住了：花粉功能、有没有种子、能不能长果实，要分别观察。现在用四张照片整理成长过程吧！')]
};
Object.assign(sceneLines,reproductionLines);
function reproductionTransition(original,type,value){
  if(original.screen!=='level'||original.notebookOpen)return null;
  const {step:t,run:r}=current(original);if(!t||t.kind!=='order'||r.talk<t.lines.length||r.puzzle.sceneIntro)return null;
  const s=JSON.parse(JSON.stringify(original)),p=s.runs[s.current-1].puzzle;
  const tell=message=>{s.notice=message;s.speaker='lin';return s;};
  if(type==='repro-next'&&!p.reproDone){const stage=p.reproStage||0;if(String(stage)!==String(value))return original;p.reproStage=stage+1;p.sceneIntro=['pollination','fertilization','seedfruit','variety'][stage]||'';p.sceneTalk=0;s.notice='';return s;}
  if(type==='repro-finish'&&p.reproStage===4){p.reproDone=true;p.camera='wide';return tell('两条变化分别记：胚珠通常形成种子，子房发育成果实。现在拖动照片，整理花到幼果的记录。');}
  if(type==='repro-review'){p.reproDone=false;p.reproStage=0;s.notice='';return s;}
  if(!p.reproDone&&['order','drop-item','drop-selected','order-check','next'].includes(type))return tell('先把通常的传粉、受精过程看清楚，再比较阳光1号。');
  if(p.reproDone){
    if(type==='select-item'&&/^growth-(bud|flower|drop|fruit)$/.test(value)){p.selectedItem=value;return s;}
    if(type==='drop-selected'&&p.selectedItem)return reproductionTransition(s,'drop-item',p.selectedItem+':'+value);
    if(type==='drop-item'){
      const m=/^growth-(bud|flower|drop|fruit):slot-([0-3])$/.exec(String(value));if(!m)return original;
      const id=m[1],slot=Number(m[2]),slots=p.growthSlots||(p.growthSlots=['','','','']),previous=slots.indexOf(id),displaced=slots[slot];
      if(previous>=0)slots[previous]=displaced;slots[slot]=id;p.chosen=slots.filter(Boolean);p.selectedItem='';
      return tell(slots.join(',')==='bud,flower,drop,fruit'?'时间线对上了！花瓣落下后，花萼常留着，中间的子房逐渐膨大。':'照片已放好。看看花瓣有没有展开、落下，再比较前后顺序；还可以交换位置。');
    }
  }
  return null;
}
function reproductionView(v,s){
  if(v.screen!=='level'||v.current!==3||v.kind!=='order')return;
  const p=v.p;v.groups=[];v.exploration=true;v.spots=[];v.dragItems=[];v.dropZones=[];
  if(!p.reproDone){
    v.studyScene='reproduction';v.anatomy=true;v.reproStage=p.reproStage||0;
    const labels=['从花药到柱头：看看传粉','沿花粉管：看看受精','胚珠和子房分别变成什么','再看看阳光1号的特点','记住区别，整理成长照'];
    v.caption=labels[v.reproStage];
    if(!v.dialogue){const positions=[[30.75,35.56],[50,29.31],[46.25,48.61],[50,59.03],[49.25,58.33]];v.spots=[{label:['看看花药','看看柱头','看看胚珠','打开品种档案','整理成长照'][v.reproStage],action:v.reproStage===4?'repro-finish':'repro-next',value:String(v.reproStage),x:positions[v.reproStage][0],y:positions[v.reproStage][1],ripple:true}];}
    v.primaryEnabled=false;v.primaryLabel='点击场景中的观察光圈';
  }else{
    v.studyScene='growth-records';v.anatomy=false;v.caption='把四张成长照片拖入下方时间线；也可点照片再点位置。';
    v.fieldKit.push({id:'reproduction',label:'再看花果课堂',action:'repro-review',value:'',icon:'book'});
    const slots=p.growthSlots||['','','',''];
    if(!v.dialogue){v.dragItems=['bud','flower','drop','fruit'].map((id,i)=>{const slot=slots.indexOf(id);return{id:'growth-'+id,label:{bud:'花苞出现',flower:'白花开放',drop:'花瓣落下',fruit:'幼果长大'}[id],kind:'growth',action:'select-item',value:'growth-'+id,x:slot>=0?12.5+slot*25:12.5+[2,0,3,1][i]*25,y:slot>=0?56:34,selected:p.selectedItem==='growth-'+id};});v.dropZones=Array.from({length:4},(_,i)=>({id:'slot-'+i,label:'第 '+(i+1)+' 张成长记录',action:'drop-selected',value:'slot-'+i,x:12.5+i*25,y:56,w:24,h:17}));}
    v.primaryEnabled=v.ready;v.primaryLabel=v.ready?'时间线完成，继续 →':'把照片放入时间线';
  }
}

function fieldTransition(original,type,value){
  const s=JSON.parse(JSON.stringify(original));s.notebook=s.notebook||emptyNotebook();const n=s.notebook;n.read=n.read||[];
  const note=(message,who)=>{s.notice=message;s.speaker=who||'lin';return s;};
  const add=(arr,key)=>{if(!arr.includes(key))arr.push(key);};
  if(type==='notebook'&&s.screen==='level'&&[current(s).p.reviewStage,current(s).p.actionStage,current(s).p.flowStage,current(s).p.teacherStage].includes('running'))return note('先看完这段操作动画，再翻笔记。','yangguang');
  if(type==='notebook'){s.notebookOpen=!s.notebookOpen;if(s.notebookOpen&&s.screen==='level'&&current(s).step.kind==='handover')current(s).p.handoverReviewed=true;return s;}
  if(type==='close-notebook'){s.notebookOpen=false;return s;}
  if(original.notebookOpen)return original;
  if(type==='replay'&&Number(value)===4&&s.completed.length>=3){const next=baseTransition(s,type,value);next.notebook=emptyNotebook();return next;}
  if(s.screen!=='level')return null;
  const {run:r,step:t,p}=current(s);if(!t||r.talk<t.lines.length||p.sceneIntro||p.specimen)return null;
  if(type==='drop-selected'&&p.selectedItem)return fieldTransition(s,'drop-item',p.selectedItem+':'+value);
  if(t.kind==='evidence'){
    const index=Number(value),sample=samples[p.sample||0];
    if(type==='sample'&&Number.isInteger(index)&&index>=0&&index<samples.length){p.sample=index;p.sampleSelected=true;p.selectedItem='fruit-'+samples[index].id;p.factIndex=-1;return note('点果子身边的三个证据图标。查完三项，再拖到对应篮子。','yangguang');}
    if(type==='read'&&!p.sampleSelected)return note('先点一颗果子，再查看它的三类证据。');
    if(type==='read'&&p.sampleSelected&&[0,1,2].includes(index)){p.factIndex=index;p.read=p.read||[];add(p.read,sample.id+index);add(n.read,sample.id+index);return note('已记录 '+sample.name+' · '+['品种身份','生长记录','采前检查'][index],'yangguang');}
    if(type==='close-evidence'){p.sampleSelected=false;p.factIndex=-1;return s;}
    if(type==='select-item'&&/^fruit-[ABC]$/.test(value))return fieldTransition(s,'sample',String(samples.findIndex(x=>'fruit-'+x.id===value)));
    if(type==='drop-item'||type==='sort'){
      const parts=String(value||'').split(':'),id=type==='sort'?sample.id:parts[0].replace('fruit-',''),target=type==='sort'?value:parts[1],item=samples.find(x=>x.id===id);if(!item||!basketLabels[target])return original;
      if(![0,1,2].every(i=>(p.read||[]).includes(item.id+i)))return note('先看完这颗果子的三类证据，再分类。它已回到桌上。');
      if(target!==item.answer)return note('先别放进这个篮子。'+item.note);
      p.sorted=p.sorted||[];add(p.sorted,item.id);add(n.classified,item.id);p.sampleSelected=false;p.selectedItem='';p.factIndex=-1;return note('笔记本新增：'+item.note,'yangguang');
    }
  }
  if(t.kind==='weather'){
    const f=p.found=p.found||[];
    if(p.reviewStage==='running'){if(type==='frost-review-finish'){p.reviewStage='done';add(f,'handover');add(n.weather,'handover');return note('复核完成：水路畅通，支架稳固，覆盖层不压叶、材料透气；回暖后继续调整巡查。');}return original;}
    if(type==='drain-view'){if(f.includes('drain'))return original;p.camera='weather-drain';return note('沿着原有水路，依次检查树盘、沟口和出口。','yangguang');}
    if(type==='drain-inspect'&&p.camera==='weather-drain'&&['basin','mouth','outlet'].includes(value)){p.drainChecks=p.drainChecks||[];add(p.drainChecks,value);if(p.drainChecks.length===3){add(f,'drain');add(n.weather,'drain');return note('三处对上了，原有水路畅通！笔记已写好，返回幼树开始准备。');}return note({basin:'树盘低处能连接原有支沟，没有新的积水堵点。',mouth:'沟口没有落叶团或淤泥堵住。',outlet:'出口通向原有安全排水方向。'}[value]);}
    if(type==='back-weather'){p.camera='wide';return f.includes('drain')?note('水路已复查完成。接下来用支架撑起透气布。','yangguang'):s;}
    if(type==='select-item'&&['left','right','cover'].includes(value)){p.selectedItem=value;return note('道具已选中。拖到同名标记，也可以点击对应固定点。','yangguang');}
    if(type==='drop-item'){
      const [id,target]=String(value||'').split(':');if(!['left','right','cover'].includes(id)||!['left','right','top'].includes(target))return original;
      if(!f.includes('drain'))return note('先走近树旁的水路，完成三处复查。');
      if(({left:'left',right:'right',cover:'top'})[id]!==target)return note('位置还没对上，材料回到道具栏。找找同名标记。');
      if(target==='top'&&!['left','right'].every(x=>f.includes(x)))return note('先固定左右支架，再把覆盖布撑起来，避免直接压在叶片上。');
      add(f,target);add(n.weather,target);p.selectedItem='';return note(target==='top'?'覆盖布已撑起：覆盖树冠，不压叶；沟口外露，布料微孔透气。':(target==='left'?'左':'右')+'侧支架已放到固定点，留给老师复核。','yangguang');
    }
    if(type==='frost-review'){if(!['drain','left','right','top'].every(x=>f.includes(x)))return note('先查水路、装好两个支架，再撑起覆盖布。');if(p.reviewStage!=='done')p.reviewStage='running';return note('林老师走近检查固定点，再核对通风和排水。','yangguang');}
    if(type==='weather')return note('请直接点场景里的水路，或拖动道具到固定点。');
  }
  if(t.kind==='handover'){
    if(p.reviewStage==='running'){if(type==='harvest-review-finish'){p.reviewStage='done';p.answer='checked';n.handed=true;return note('交接完成！A在可采清单，B留园观察，C的异常记录交给林老师。');}return original;}
    if(type==='handover-basket'){if(p.answer==='checked')return original;if(!p.handoverReviewed)return note('先点桌上的笔记本核对记录，再点绿色可采篮。','yangguang');if(!samples.every(x=>n.classified.includes(x.id)))return note('样本记录还没齐全，请从菜单重玩第四关补齐调查。');p.reviewStage='running';return note('林老师正在逐项核对果实编号、可采清单和异常记录。','yangguang');}
    if(type==='choose')return note('点绿色可采篮交接。其他果实留在各自记录中。');
  }
  if(t.kind==='basket'){
    if(type==='pack-basket'){p.packed=[0,1,2,3,4];n.packed=true;return note('五张发现卡已装进分享篮！每一张都有你亲手完成的观察。','xiaoya');}
    if(type==='pack')return note('点场景里的分享篮，把五张图文发现卡一起装好。');
  }
  return null;
}

function microscopeTransition(original,type,value){
  if(original.screen!=='level')return null;
  const s=JSON.parse(JSON.stringify(original)),{run:r,step:t,p}=current(s);if(!t)return null;
  const tell=(text,who)=>{s.notice=text;s.speaker=who||'lin';return s;};
  const add=(key,x)=>{p[key]=p[key]||[];if(!p[key].includes(x))p[key].push(x);};
  if(original.notebookOpen)return null;
  if(t.kind==='compare'&&type==='photo-offer-finish'){p.photoDelivered=true;return s;}
  if(p.photoOpen){
    if(type==='close-photo'){p.photoOpen=false;return tell('看看枝条的分叉和叶片方向，找回照片中的那一枝。','yangguang');}
    if(type==='flip-photo'){p.photo=p.photo==='after'?'before':'after';add('found',p.photo);return s;}
    return original;
  }
  if(r.talk<t.lines.length||p.sceneIntro||p.specimen)return null;
  if(t.kind==='light'){
    if(type==='open-cell'&&p.camera==='leaf'){p.camera='cell';p.cellsSeen=true;p.sceneIntro='cell';p.sceneTalk=0;s.notice='';return s;}
    if(type==='open-chloroplast'&&p.camera==='cell'){p.camera='chloroplast';p.chloroplastSeen=true;p.sceneIntro='chloroplast';p.sceneTalk=0;s.notice='';return s;}
    if(type==='organelle'&&p.camera==='cell'&&cellParts[value]){p.organelle=value;return s;}
    if(type==='open-respiration'&&p.everFull&&p.compared){p.camera='respiration';p.sceneIntro='respiration';p.sceneTalk=0;s.notice='';return s;}
    if(type==='resp-period'&&p.camera==='respiration'&&['day','night'].includes(value)){if((p.respPeriod||'day')===value)return s;p.respPeriod=value;p.respInputs=[];s.notice='';return s;}
    if(type==='resp-input'&&p.camera==='respiration'){if(!['sugar','oxygen'].includes(value))return tell('这里研究呼吸作用：需要糖和氧气。二氧化碳和水是这个过程产生的物质。');p.respInputs=p.respInputs||[];p.respInputs=p.respInputs.includes(value)?p.respInputs.filter(x=>x!==value):p.respInputs.concat(value);return s;}
    if(type==='resp-run'&&p.camera==='respiration'){if(!(p.respInputs||[]).includes('sugar')||!p.respInputs.includes('oxygen'))return tell('先送入糖和氧气两份材料，再点击线粒体，让它开始工作。');const period=p.respPeriod||'day';p.respDone=p.respDone||[];if(!p.respDone.includes(period))p.respDone.push(period);return tell(p.respDone.length===2?'白天和夜晚都观察到了！呼吸作用利用糖和氧气，释放可用能量，同时产生二氧化碳和水。':(period==='day'?'白天也会呼吸！再切换到夜晚，重新送入糖和氧气，比较没有阳光时的结果。':'夜晚没有光，呼吸作用仍在进行！再切换到白天，重新送入糖和氧气比较。'));}
    if(type==='back-zoom'){p.camera=['chloroplast','respiration'].includes(p.camera)?'cell':'leaf';return s;}
    if(type==='science-talk'&&p.camera==='chloroplast'){p.sceneIntro='chloroplast';p.sceneTalk=0;return s;}
    if(type==='toggle'&&p.camera!=='chloroplast')return tell('先观察叶片，再进入叶肉细胞，找到里面的叶绿体。我们在叶绿体示意中比较条件。');
  }
  if(t.kind==='defense'){
    if(type==='select-item'&&value==='mite-'+p.grabbed)return s;
    if(type==='drop-item'||type==='box-captured'){
      const parts=String(value||'').split(':'),id=type==='box-captured'?p.grabbed:parts[0].replace('mite-',''),target=type==='box-captured'?'box':parts[1];
      if(p.actionStage==='running')return original;
      if(!p.grabbed||id!==p.grabbed||target!=='box'||p.tool!=='tweezers')return tell('先用镊子夹住已确认的红蜘蛛模型，再拖到观察盒。');
      p.animTarget=id;p.animTool='tweezers';p.captureStage='delivered';p.actionStage='running';return tell('模型已放入观察盒，正在保存这条观察记录。','yangguang');
    }
  }
  if(['compare','track'].includes(t.kind)&&type==='open-photo'){
    p.photoOpen=true;p.photo=p.photo||'before';add('found',p.photo);s.notice='';return s;
  }
  if(t.kind==='compare'&&type==='photo'){
    if(!['before','after'].includes(value))return original;p.photo=value;add('found',value);return tell(value==='before'?'花开的时候，白花长在这处分叉旁。记住长叶朝向和花的位置。':'花瓣落下了，绿色花萼还托在下方；中间小小的子房会继续长大。','yangguang');
  }
  return null;
}

const fieldGuide={
  pest:{id:'pest',name:'柑橘红蜘蛛',scientific:'Panonychus citri',subtitle:'也叫柑橘全爪螨 · 本图为成螨',photo:'red-mite-photo',zoom:2.8,origin:'57% 42%',sprite:'mite-pest-0',features:['它是螨类，不是昆虫。成螨四对足、共八条，幼螨只有三对足；这里观察的是成螨。','身体很小，成雌螨约半毫米，红色近椭圆；背部小突起上长着浅色刚毛。游戏把它放大，现实中要借助观察工具。','常在柑橘叶面，尤其叶片正面和主脉附近活动，也能出现在嫩枝和果面。具体发生情况随果园与天气变化。','它用口器刺破植物细胞并取食，叶面可能出现灰白、黄白小点，严重时叶片发灰脱落，影响叶片工作；数量多时也会伤到果面。','发现异常先拍照、记录枝位和时间，交给老师核查。不能只凭一张斑点图断定病虫害，也不要自己抓未知生物或喷药。','正确管理要持续巡查、识别并保护天敌，保持适当水分；是否需要其他处理，由专业人员按本地监测结果决定。'],role:'本关用可拖动模型练习认对象、留记录。把已确认的红蜘蛛模型放进观察盒；这不是现实果园逐只用镊子治虫的方法。',credit:'真实照片：the natural moment / iNaturalist，CC BY 4.0；界面局部放大展示，原照片未改动。',source:'https://www.inaturalist.org/observations/345268296',license:'https://creativecommons.org/licenses/by/4.0/',facts:'https://ask.ifas.ufl.edu/publication/IN1367'},
  ally:{id:'ally',name:'加州新小绥螨',scientific:'Neoseiulus californicus',subtitle:'一种捕食螨伙伴 · 本图为成螨',photo:'predator-photo',zoom:1.85,origin:'50% 50%',sprite:'mite-ally-0',features:['它也属于螨类，成螨同样有八条足。螨类很大，其中既有取食植物的害螨，也有捕食其他小动物的伙伴。','加州新小绥螨常呈浅桃、淡橙或淡粉色，体形较修长、足细长。颜色会随食物等改变，不能只凭颜色判断。','它会寻找、捕食部分叶螨等小动物，能帮助减少有害螨的数量，因此可以成为果园生态管理的帮手。','它能在多种作物上活动，包括柑橘；对不同害螨的作用、能否在果园发挥效果，需要持续观察，不能保证一放就清零。','看到伙伴先保护和记录，别把所有螨都夹走。是否释放捕食螨、怎样使用和评估效果，由老师与专业人员安排。'],role:'它帮助果树，是通过捕食部分害螨，减少取食压力；并不是给树治好所有病。点叶盾留下保护标记，继续保留巡查记录。',credit:'真实照片：余世文（naturalist8102）/ Wikimedia Commons，CC0；界面局部放大展示，原照片未改动。',source:'https://commons.wikimedia.org/wiki/File:Neoseiulus_californicus.jpg',license:'https://creativecommons.org/publicdomain/zero/1.0/',facts:'https://ask.ifas.ufl.edu/publication/IN639'}
};
function storyTransition(original,type,value){
  const openingResult=Opening.transition(original,type,value);if(openingResult)return openingResult;
  const reproductionResult=reproductionTransition(original,type,value);if(reproductionResult)return reproductionResult;
  const microscopeResult=microscopeTransition(original,type,value);if(microscopeResult)return microscopeResult;
  const fieldResult=fieldTransition(original,type,value);if(fieldResult)return fieldResult;
  if(original.screen!=='level')return baseTransition(original,type,value);
  const before=current(original);if(!before.step)return baseTransition(original,type,value);
  const s=JSON.parse(JSON.stringify(original)),{run:r,step:t,p}=current(s);
  const tell=(message,who)=>{s.notice=message;s.speaker=who||'lin';return s;};
  if(r.talk<t.lines.length)return baseTransition(original,type,value);
  if(p.sceneIntro){const lines=sceneLines[p.sceneIntro]||[];if(type==='talk')p.sceneTalk=(p.sceneTalk||0)+1;if(type==='skip')p.sceneTalk=lines.length;if((p.sceneTalk||0)>=lines.length){p.sceneIntro='';p.sceneTalk=0;}return s;}
  if(type==='close-specimen'){p.specimen='';
 if(t.kind==='identify'&&['pest','ally'].every(x=>(p.seenSpecimens||[]).includes(x)))p.answer='mite';return tell('身份卡已记下。回到叶面，继续观察。');}
  if(type==='open-guide'&&p.actionStage!=='running'&&fieldGuide[value]&&['identify','defense'].includes(t.kind)){p.specimen=value;return s;}
  if(p.specimen)return original;
  if(t.kind==='light'){
    if(type==='enter-cottage'&&(p.camera||'wide')==='wide'){p.camera='room';p.labEntered=true;p.sceneIntro='room';p.sceneTalk=0;s.notice='';return s;}
    if(type==='focus-plant'&&p.camera==='room'){p.camera='plant';p.sceneIntro='plant';p.sceneTalk=0;s.notice='';return s;}
    if(type==='open-leaf'&&p.camera==='plant'&&value==='healthy'){p.camera='leaf';p.leafOpened=true;return tell('现在看到的是整片叶子和叶脉。点观察点，进入叶肉细胞，再寻找叶绿体。');}
    if(type==='back-plant'&&p.labEntered){p.camera='plant';return s;}
    if(type==='toggle'&&['light','water','air'].includes(value)){
      if(p.camera!=='chloroplast'||!p.leafOpened)return tell('先走进小屋，点击观察苗，再放大左边的完整绿叶。');
      p[value]=!p[value];const missing=['light','water','air'].filter(x=>!p[x]);
      if(p.everFull&&missing.length>0&&missing.length<=2)p.compared=true;
      if(!missing.length){p.everFull=true;return tell(p.compared?'对比完成！三项条件恢复，叶片继续制造养分。真实过程需要持续适宜的条件。':'三项条件齐了！现在关掉一项或两项比较，再全部恢复。');}
      const why={light:'少了光能，叶绿素就不能继续吸收这份驱动反应的能量',water:'少了水，光合作用就缺少反应原料，释放氧气所需的水也不足',air:'少了二氧化碳，就缺少用来搭建糖等有机物的碳原料'};
      return tell(missing.map(x=>why[x]).join('；')+'。本画面用开关加速示意，真实植物的反应需要时间。');
    }
  }
  if(t.kind==='identify'){
    if(type==='open-leaf'&&value==='sample'){p.camera='sample-leaf';return tell('叶片已放大。直接点会动的样本，打开真实照片身份卡。');}
    if(type==='back-plant'){p.camera='plant';return s;}
    if(type==='inspect-mite'&&p.camera==='sample-leaf'&&fieldGuide[value]){p.seenSpecimens=p.seenSpecimens||[];if(!p.seenSpecimens.includes(value))p.seenSpecimens.push(value);p.specimen=value;return s;}
    if(type==='choose')return tell('直接点击叶面上的两种样本，分别看完身份卡，再作判断。');
  }
  if(t.kind==='defense'){
    const targets=waves[p.wave||0]||[],obj=targets.find(x=>x.id===(type==='lock'?value:p.locked));
    if(type==='tool-finish'&&p.actionStage==='running'){
      p.handled=p.handled||[];if(!p.handled.includes(p.animTarget))p.handled.push(p.animTarget);p.actionStage='done';p.tool='';p.grabbed='';p.captureStage='';
      return tell({tweezers:'教学害螨样本已夹入观察盒。真实处理方法由老师制定。',shield:'捕食螨伙伴已有保护标志，继续留在叶片上。',camera:'照片已收进巡查夹，交给林老师核查；先不处理这个未知点。'}[p.animTool]);
    }
    if(p.actionStage==='running')return original;
    if(type==='patrol-next'){
      if(!targets.length)return baseTransition(original,'next');
      if(!targets.every(x=>(p.handled||[]).includes(x.id)))return tell('本轮还有观察点。确认害螨、保护伙伴，并拍照记录未知对象。');
      p.wave=(p.wave||0)+1;p.locked='';p.tool='';p.grabbed='';p.captureStage='';p.actionStage='idle';
      if(p.wave===2)return baseTransition(s,'next');
      return tell('第一轮记录好了。第二轮多了一个未知点，先看清，再选择工具。','xiaoya');
    }
    if(type==='tool'&&['tweezers','shield','camera'].includes(value)){p.tool=value;if(value!=='tweezers')p.grabbed='';if(obj&&(p.handled||[]).includes(obj.id))p.locked='';}
    if(type==='lock'&&obj)p.locked=obj.id;
    if(type==='tool'||type==='lock'){
      if(!obj)return tell('工具准备好了，现在点叶面上的一个观察对象。');
      if((p.handled||[]).includes(obj.id))return tell('这个观察点已经记录，换一个继续看看。');
      const expected={pest:'tweezers',ally:'shield',unknown:'camera'}[obj.type];
      if(!p.tool)return tell({pest:'身份已确认：柑橘红蜘蛛教学样本。点镊子夹取。',ally:'这是加州新小绥螨伙伴，点保护标志；也可以再看一次身份卡。',unknown:'这个小点的身份还不确定，选择相机拍照求助。'}[obj.type]);
      if(p.tool!==expected)return tell(obj.type==='ally'?'别夹走伙伴！它是捕食螨，请改用保护标志。':'这件工具不适合当前对象。先确认身份，再选工具。','xiaoya');
      if(obj.type==='pest'&&p.tool==='tweezers'){p.grabbed=obj.id;p.captureStage='';return tell('夹住了！按住红蜘蛛模型，把镊子和模型一起拖到右下观察盒。也可点观察盒收好。','yangguang');}
      p.animTarget=obj.id;p.animTool=p.tool;p.actionStage='running';return tell('观察工具正在工作……');
    }
  }
  if(t.kind==='order'&&type==='show-anatomy'){p.camera='anatomy';return s;}
  if(t.kind==='order'&&type==='close-anatomy'){p.camera='wide';return s;}
  return baseTransition(original,type,value);
}
const learningFacts={respiration:'白天和夜晚，植物都进行呼吸作用：利用糖和氧气，释放可用能量，同时产生二氧化碳和水。',photosynthesis:'叶片 → 叶肉细胞 → 叶绿体。光提供能量，水与CO₂参与反应；已经完成改变条件再恢复的比较。',mites:'看过柑橘红蜘蛛和加州新小绥螨的身份卡：螨类不全有害，要先认清对象。',patrol:'两轮巡查：确认的害螨模型入盒，伙伴受保护，未知点拍照交老师核查。',photos:'比较同枝的两张记录：分叉、叶片方向和花的位置能帮助认出同一根枝条。',reproduction:'通常先传粉、受精，胚珠形成种子、子房发育成果实。雄性不育与单性结实是不同概念。',growth:'成长记录已排好：花苞、白花、花瓣落下、幼果长大。花萼留在外侧，子房逐渐膨大。'};
function transition(original,type,value){

 if(type==='chapter-begin'&&original.screen==='level'){const n=JSON.parse(JSON.stringify(original));n.runs[n.current-1].timeSeen=true;return n;}
 if(type==='record-fruit'&&original.screen==='level'&&current(original).step.kind==='track'&&current(original).p.answer==='A'&&!original.notebookOpen&&!current(original).p.photoOpen&&current(original).run.talk>=current(original).step.lines.length){const n=JSON.parse(JSON.stringify(original));n.runs[2].puzzle.trackRecorded=true;n.notice='咔嚓！同枝幼果照片已收进观察笔记。小绿果继续留在树上生长。';return n;}
 const s=storyTransition(original,type,value);if(s===original)return s;s.notebook=s.notebook||emptyNotebook();s.notebook.learning=s.notebook.learning||[];
 const record=id=>{if(!s.notebook.learning.includes(id))s.notebook.learning.push(id);};
 for(const source of [original,s]){if(source.screen!=='level')continue;const {step:t,p}=current(source);if(!t)continue;
 if(t.kind==='light'&&p.compared&&p.light&&p.water&&p.air&&p.chloroplastSeen)record('photosynthesis');
 if(t.kind==='light'&&(p.respDone||[]).length===2)record('respiration');
 if(t.kind==='identify'&&['pest','ally'].every(x=>(p.seenSpecimens||[]).includes(x)))record('mites');
 if(t.kind==='defense'&&p.wave===2||t.kind==='review'&&source.current===2)record('patrol');
 if(t.kind==='compare'&&['before','after'].every(x=>(p.found||[]).includes(x)))record('photos');
 if(t.kind==='order'&&p.reproDone){record('reproduction');if((p.growthSlots||[]).join(',')==='bud,flower,drop,fruit')record('growth');}}
 return s;
}
const option=(label,action,value,detail,extra)=>Object.assign({label,action,value,detail:detail||'',disabled:false,selected:false},extra||{});
function basicView(s){
const c=chapters[s.current-1],r=s.runs[s.current-1],t=c.steps[r.step],p=r.puzzle;const v={screen:s.screen,name:s.name,coins:balance(s),completed:s.completed.length,current:s.current,chapter:c,step:t||null,stepIndex:r.step,stepCount:c.steps.length,notice:s.notice||'',speaker:s.speaker||'yangguang',large:s.settings.large,voice:s.settings.voice,progress:chapters.map(x=>({id:x.id,name:x.name,short:x.short,season:x.season,summary:x.summary,lesson:x.lesson,icon:x.icon,done:s.completed.includes(x.id),unlocked:x.id<=s.completed.length+1,reward:x.reward})),groups:[],spots:[],ready:false,dialogue:null,caption:'',kind:'orchard',p:p,owned:s.owned,equipped:s.equipped};
if(s.screen==='prologue')v.dialogue=prologue[s.prologue]||null;if(s.screen==='ending')v.dialogue=ending[s.ending]||null;
if(s.screen==='side'){v.kind='side';v.caption='可选探索 · 嫩叶上的银色路线';v.groups=[{title:s.side.done?'支线已归档':s.side.stage===0?'对照叶片，找出虫道':s.side.stage===1?'接下来怎么做？':'监测位置由老师安排',options:s.side.done?[]:s.side.stage===0?[option('正常叶脉','side-inspect','vein'),option('银白弯曲虫道','side-inspect','trail'),option('叶面水滴','side-inspect','water')]:s.side.stage===1?[option('拍照并标记新梢','side-record','record'),option('擦掉虫道','side-record','wipe')]:[option('放到标旗位置','side-monitor','marked'),option('随便挂一个地方','side-monitor','any')]}];return v;}
if(s.screen!=='level'||!t)return v;v.kind=t.kind;v.caption=t.task;v.ready=!!ready(s);if(r.talk<t.lines.length){v.dialogue=t.lines[r.talk];return v;}
const group=(title,options)=>v.groups.push({title,options});const has=(key,x)=>(p[key]||[]).includes(x);const inspect=(id,label,x,y)=>v.spots.push({id,label,action:'inspect',value:id,x,y,done:has('found',id)});
switch(t.kind){
case'inspect':inspect('soil','看看湿土',32,64);inspect('puddle','看看积水',54,68);inspect('flow','看看水流',77,70);group('观察之前先选择',[option('现在浇水','water','','土还是湿的，要先看线索。')]);break;
case'block':group('哪里才是本次的堵点？',[option('支沟口的枯枝与淤积','choose','ditch','沿现有沟渠检查',{selected:p.answer==='ditch'}),option('树根附近','choose','root'),option('沟外健康草带','choose','grass')]);break;
case'route':group('点沟段旋转，水路从树盘通向右下出口',[]);break;
case'clear':group('分工完成，不挖开树根',[option('移开沟口小枝条','clear','twigs','小芽协作',{selected:has('found','twigs')}),option('收集堵沟杂物','clear','trash','只清理沟内堵点',{selected:has('found','trash')}),option('请林老师处理淤积','clear','silt','专业清淤',{selected:has('found','silt')})]);break;
case'light':group('点按切换条件，观察前后变化',[option('阳光窗','toggle','light',p.light?'已经拉开':'布幕挡着光',{selected:!!p.light}),option('根送来的水','toggle','water',p.water?'已经接通':'从叶柄方向进入',{selected:!!p.water}),option('空气中的二氧化碳','toggle','air',p.air?'已经加入':'从叶片周围进入',{selected:!!p.air})]);break;
case'identify':group('对照已确认的教学样本',[option('柑橘红蜘蛛（害螨）','choose','mite','小型螨类，不织蜘蛛网',{selected:p.answer==='mite'}),option('捕食螨伙伴','choose','ally','天敌身份卡带盾牌'),option('暂时无法确认','choose','unknown','先保留观察记录')]);break;
case'defense':{const targets=waves[p.wave||0]||[];v.spots=targets.map(x=>Object.assign({},x,{label:(p.handled||[]).includes(x.id)?'已记录':x.type==='pest'?'观察害螨':x.type==='ally'?'观察伙伴':'观察未知点',action:'lock',value:x.id,done:has('handled',x.id),selected:p.locked===x.id}));group((p.wave||0)<2?'第 '+((p.wave||0)+1)+' 轮 · 先选画面中的对象':'两轮巡查已完成',[option('生态支援','support','','确认害螨后使用'),option('保护伙伴','protect','','确认天敌伙伴后使用'),option('拍照求助','report','','未知点先记录'),option('完成本轮巡查','wave-next','','所有对象都已记录后继续',{disabled:targets.length===0,selected:(p.wave||0)===2})]);break;}
case'review':group('管理后怎样确认结果？',[option('保留旧伤，提交后续巡查记录','choose','review','效果需要持续观察',{selected:p.answer==='review'}),option('把旧斑点擦掉就算治好','choose','wipe')]);break;
case'compare':group('翻看两张照片，再核对枝条',[option('查看之前：花开时的 A 枝','photo','before','过去的同一位置',{selected:has('found','before')}),option('查看花谢后的花萼与子房','photo','after','一段成长时间过去',{selected:has('found','after')})]);group('哪一枝与旧照片匹配？',['A','B','C'].map(x=>option(x+' 枝条','choose',x,'核对编号和分枝',{selected:p.answer===x})));break;
case'order':group('依次点照片，排列成长顺序',[['bud','花苞'],['flower','开花'],['drop','花瓣脱落'],['fruit','幼果长大']].map(([id,label])=>option(label,'order',id,'',{selected:has('chosen',id),disabled:has('chosen',id)})));group('顺序可以调整',[option('撤回最后一张','undo'),option('回放成长记录','order-check')]);break;
case'track':group('回到同一棵树，找编号与位置一致的小果',['A','B','C'].map(x=>option('观察 '+x+' 枝','choose',x,'同枝记录',{selected:p.answer===x})));break;
case'evidence':{const sample=samples[p.sample||0];group('选择一份样本，核对完整证据',samples.map((x,i)=>option(x.name,'sample',String(i),has('sorted',x.id)?'已分类':'待调查',{selected:(p.sample||0)===i})));group(sample.name+' · 点开三类证据',['品种身份','生长记录','采前检查'].map((label,i)=>option(label,'read',String(i),has('read',sample.id+i)?sample.facts[i]:'点击查看',{selected:has('read',sample.id+i)})));group('证据看完后再分类',[option(basketLabels.harvest,'sort','harvest'),option(basketLabels.observe,'sort','observe'),option(basketLabels.teacher,'sort','teacher')]);break;}
case'weather':group('游戏天气 · 按林老师预设方案准备',[option('① 复查已有水路','weather','drain','第一关的知识又用上了',{selected:has('found','drain')}),option('② 固定左侧支架','weather','left','保护标记幼树',{selected:has('found','left')}),option('② 固定右侧支架','weather','right','按固定点安装',{selected:has('found','right')}),option('② 确认透气覆盖','weather','top','后续还需调整',{selected:has('found','top')}),option('③ 请老师复核交接','weather','handover','检查清单与材料',{selected:has('found','handover')})]);break;
case'handover':group('采收前最后一查',[option('交接可采清单与异常记录','choose','checked','未检查果实继续观察',{selected:p.answer==='checked'}),option('把所有好看的果实都装上','choose','all')]);break;
case'peel':group('比较三个部位',[option('外层果皮','area','peel','细小的点',{selected:p.area==='peel'}),option('白色内层','area','pith','与外层比较',{selected:p.area==='pith'}),option('果肉','area','pulp','装汁液的汁囊',{selected:p.area==='pulp'})]);group('观察变化',[option('放大外层果皮','zoom','','先选择外层果皮',{selected:!!p.zoom}),option('轻弯一下果皮','bend','','液滴是放大示意',{selected:!!p.bent}),option('记录：果皮精油液滴','label','oil','香气本身看不见',{selected:!!p.labeled}),option('记录：果肉汁液','label','juice')]);break;
case'family':group('选择两张亲本卡与一张过程卡',[['red','红美人（爱媛28）'],['spring','春香桔柚'],['breeding','杂交、培育与持续选择'],['juice','把两杯果汁混在一起'],['magic','雪山魔法立即变出新品种']].map(([id,label])=>option(label,'choose',id,'育种档案',{selected:has('chosen',id)})));break;
case'traits':group('家乡与品种要分开记录',[option('家乡：四川成都·大邑','origin','dayi','这里的果园',{selected:!!p.origin}),option('家乡：未知产地','origin','unknown')]);group('找出三项有资料支持的特点',[['easy','较易剥皮'],['tender','脆嫩化渣'],['aroma','酸甜风味、略带柚类香气'],['sweetest','所有橘子中最甜'],['exclusive','只有大邑能种']].map(([id,label])=>option(label,'choose',id,'品种：阳光1号桔柚',{selected:has('chosen',id)})));break;
case'basket':group('把五页发现装进分享篮',chapters.slice(0,5).map((x,i)=>option(x.short+'档案','pack',String(i),x.lesson,{selected:has('packed',i)})));break;
}return v;
}
function view(s){
const v=basicView(s),p=v.p,f=p.found||[];
v.immersive=['yard','level','prologue','ending','complete','side','celebrate'].includes(v.screen);
v.camera=p.camera||'wide';v.first=v.screen==='level'&&v.current===1;v.dragItems=[];
v.animation=v.first&&v.kind==='inspect'&&v.camera==='soil'&&p.flowStage==='running'?'flow':v.first&&v.kind==='clear'&&v.camera==='ditch'&&p.teacherStage==='running'?'teacher':'';
v.animationDuration=v.animation==='flow'?3600:8200;
// Expression follows the spoken meaning; the saved story and reward state are unchanged.
const words=v.dialogue?v.dialogue.text:'';
v.dialogueMood=/没精神|堵|积水|寒潮|受伤|害螨|担心|糟糕/.test(words)?'worried':/谢谢|终于|太好|完成|准备好|出发|找到|记下|欢迎|一起/.test(words)?'happy':/？|为什么|看看|观察|注意|先|比较|发现/.test(words)?'curious':'neutral';
v.dialoguePortrait=v.dialogue?v.dialogue.who+(v.dialogueMood==='neutral'?'':'-'+v.dialogueMood):'';
v.showNav=['yard','map','journal','bag','shop'].includes(v.screen);
v.homeChapter=Math.min(s.completed.length+1,chapters.length);v.homeTitle=chapters[v.homeChapter-1].name;
v.panelTitle=v.step?v.step.title:v.screen==='prologue'?'一筐橘子的约定':v.screen==='ending'?'带着发现，去分享':v.screen==='side'?'嫩叶上的银色路线':'成长果园';
if(v.first){
v.groups=[];v.spots=[];v.caption=v.kind==='inspect'?(v.camera==='soil'?'点观察镜看看土壤，再沿着水流看看。':'点点树下，走近观察土壤。'):v.kind==='block'?(v.camera==='ditch'?'点一下真正挡住水流的位置。':'点树下的沟口，走近找找堵点。'):v.kind==='clear'?(v.camera==='ditch'?'把小枝条和落叶团拖进收集篮。':'点树下沟口，和伙伴一起疏通。'):v.caption;
if(!v.dialogue){
if(v.kind==='inspect'){if(v.camera==='wide')v.spots=[{label:'看看土壤',action:'focus',value:'soil',x:51,y:55}];else{v.spots=[{label:f.includes('soil')?'再观察土壤':'用观察镜看看',action:'soil-observe',value:'',x:48,y:43,done:f.includes('soil')}];if(f.includes('soil'))v.groups=[{title:'沿着低处的水找线索',options:[option(p.flowStage==='done'?'水流已观察 ✓':p.flowStage==='running'?'正在顺着水流看…':'顺着水流看看','flow-start','','',{disabled:p.flowStage==='running',selected:p.flowStage==='done'})]}];}}
if(v.kind==='block'){v.spots=v.camera==='wide'?[{label:'走近沟口找堵点',action:'focus',value:'ditch',x:56,y:57}]:[{label:'沟口杂物',action:'choose',value:'ditch',x:56,y:44,done:p.answer==='ditch'},{label:'树根旁',action:'choose',value:'root',x:25,y:29},{label:'沟外草地',action:'choose',value:'grass',x:81,y:35}];}
if(v.kind==='clear'){if(v.camera==='wide')v.spots=[{label:'走近沟口一起疏通',action:'focus',value:'ditch',x:56,y:57}];else{v.dragItems=[{id:'twigs',label:'小枝条',x:49,y:42},{id:'trash',label:'落叶团',x:64,y:47}].filter(x=>!f.includes(x.id)).map(x=>Object.assign(x,{selected:p.selectedDebris===x.id}));v.dropZone={x:18,y:58,w:27,h:13};v.groups=[{title:v.dragItems.length?'拖到收集篮；也可点选杂物再点篮子':'小杂物已收好，专业清淤请老师处理',options:v.dragItems.length?[]:[option(p.teacherStage==='running'?'林老师正在清淤…':p.teacherStage==='done'?'水路疏通了 ✓':'请林老师处理淤积','teacher-start','','',{disabled:p.teacherStage==='running',selected:p.teacherStage==='done'})]}];}}
}
}else if(v.immersive&&v.screen==='level')v.spots=v.spots.map(x=>Object.assign({},x,{y:(105+x.y*3.3)/720*100}));
if(v.kind==='defense'){const positions={a:[28,38],b:[68,48],c:[44,56],d:[28,43],e:[69,46],f:[48,57],g:[78,40]};v.spots=v.spots.map(x=>Object.assign({},x,{x:positions[x.id][0],y:positions[x.id][1]}));}
if(v.screen==='yard'){v.kind='yard';v.caption='和伙伴一起，照顾地栽果树。';v.spots=v.equipped.length?[]:[{label:'继续我们的发现',action:'enter',value:String(v.homeChapter),x:52,y:52}];}
if(v.first&&v.kind==='clear'&&v.camera==='ditch')v.caption=p.teacherStage==='running'?'林老师正在沿原有沟渠清淤，看看水流会怎样变化。':p.teacherStage==='done'?'沟口疏通了！水正在流向安全出口。':(p.found||[]).includes('twigs')&&(p.found||[]).includes('trash')?'小杂物都收好了，剩下的淤积请林老师处理。':v.caption;
const tabs={compare:['前后照片','核对枝条'],order:['排列成长','撤回与检查'],evidence:['选样本','看证据','做判断'],peel:['比较部位','放大观察'],traits:['家乡档案','品种特点']};v.groups.forEach((g,i)=>{g.tab=tabs[v.kind]&&tabs[v.kind][i]||g.title;});
explorationView(v,s);microscopeView(v,s);reproductionView(v,s);refinementView(v,s);
 v.endingArt=v.screen==='ending'?(s.ending===0?'ending-prepare-v34':s.ending<4?'ending-gift-v34':'ending-share-v34'):v.screen==='celebrate'?'ending-share-v34':'';
 v.chapterIntro=v.screen==='level'&&v.stepIndex===0&&s.runs[s.current-1].talk===0&&!s.runs[s.current-1].timeSeen;
 if(v.current===3&&v.kind==='track'&&!v.dialogue&&p.answer==='A'&&!p.trackRecorded){v.primaryAction='record-fruit';v.primaryLabel='拍下同枝幼果 📷';v.primaryEnabled=true;v.caption='认出同一枝了！拍照记录，让小绿果继续留在树上。';}

v.learningNotes=((s.notebook||{}).learning||[]).map(id=>({id,text:learningFacts[id]}));Opening.view(s,v);v.naturalCompleted=s.completed.length;
if(s.name&&s.name!=='小管家'){if(v.dialogue)v.dialogue=Object.assign({},v.dialogue,{text:v.dialogue.text.replace(/小管家/g,()=>s.name)});v.notice=v.notice.replace(/小管家/g,()=>s.name);}
return v;
}
function explorationView(v,s){
  const p=v.p,n=s.notebook||emptyNotebook();v.notebookOpen=!!s.notebookOpen;v.notebookRows=samples.map(x=>({id:x.id,name:x.name,appearance:x.appearance,facts:x.facts.map((fact,i)=>({text:n.classified.includes(x.id)||n.read.includes(x.id+i)?fact:'这项证据还没查看'})),status:n.classified.includes(x.id)?basketLabels[x.answer]:'等待调查',done:n.classified.includes(x.id)}));v.weatherNotes=n.weather.map(x=>({drain:'水路三处复查完成',left:'左侧支架到位',right:'右侧支架到位',top:'透气布撑起，不压叶、不封沟',handover:'林老师复核完成'})[x]);v.logHanded=n.handed;v.discoveries=discoveries.map(x=>Object.assign({},x,{done:s.completed.includes(x.id+1)||x.id===4&&v.kind==='basket',packed:(p.packed||[]).includes(x.id)}));v.dropZones=[];v.evidenceMenu=false;v.evidenceCard=null;v.fieldKit=[];v.primaryAction='next';v.primaryEnabled=v.ready;v.primaryLabel=v.ready?(v.stepIndex===v.stepCount-1?'记下发现 ✓':'下一段 →'):v.animation?'观察动画中…':'完成观察后继续';v.backAction=v.first&&v.camera!=='wide'?'back-scene':'navigate';v.backValue='yard';v.backLabel=v.backAction==='back-scene'?'远景':'主界面';v.guide=p.specimen?fieldGuide[p.specimen]:null;v.exploration=false;v.tools=[];v.branchPhoto=false;v.anatomy=false;
  if(v.screen!=='level')return;
  if(p.sceneIntro&&!v.dialogue){v.dialogue=(sceneLines[p.sceneIntro]||[])[p.sceneTalk||0]||null;if(v.dialogue){v.dialogueMood='curious';v.dialoguePortrait=v.dialogue.who+'-curious';}}
  if(v.current===2){
    v.exploration=v.kind!=='review';if(v.exploration){v.groups=[];v.spots=[];}
    if(v.kind==='light'){
      v.studyScene=p.camera==='room'?'room':p.camera==='plant'?'plant':p.camera==='leaf'?'leaf':'cottage';
      v.caption={cottage:'点小屋的门，跟林老师走进观察小屋。',room:'先点击桌上的观察苗。',plant:'点左侧完整的绿叶，进入叶片小厨房。',leaf:p.everFull?'改变一项或两项，再恢复三项条件作比较。':'先让光、水和二氧化碳三项条件齐全。'}[v.studyScene];
      if(!v.dialogue){if(v.studyScene==='cottage')v.spots=[{label:'走进观察小屋',action:'enter-cottage',value:'',x:59,y:44}];if(v.studyScene==='room')v.spots=[{label:'看看观察苗',action:'focus-plant',value:'',x:59,y:38}];if(v.studyScene==='plant')v.spots=[{label:'放大完整绿叶',action:'open-leaf',value:'healthy',x:34.34,y:41.37}];if(v.studyScene==='leaf')v.tools=[{id:'light',action:'toggle',icon:'sun',label:p.light?'拉上窗帘':'拉开阳光窗',selected:p.light},{id:'water',action:'toggle',icon:'water',label:p.water?'暂停供水':'根送来的水',selected:p.water},{id:'air',action:'toggle',icon:'air',label:p.air?'暂停 CO₂':'空气中 CO₂',selected:p.air}];}
      if(v.studyScene==='leaf'){v.backAction='back-plant';v.backLabel='整株观察';v.backValue='';}
    }
    if(v.kind==='identify'){
      v.studyScene=p.camera==='sample-leaf'?'specimens':'plant';v.caption=v.studyScene==='plant'?'点击右侧带斑点的另一片叶子。':'直接点会动的样本，看真实照片和身份卡。';
      if(!v.dialogue){if(v.studyScene==='plant')v.spots=[{label:'看看这片斑点叶',action:'open-leaf',value:'sample',x:67.27,y:41.02}];else v.spots=[{label:'观察柑橘红蜘蛛教学样本',action:'inspect-mite',value:'pest',type:'pest',x:36,y:38,done:(p.seenSpecimens||[]).includes('pest')},{label:'观察捕食螨伙伴',action:'inspect-mite',value:'ally',type:'ally',x:67,y:48,done:(p.seenSpecimens||[]).includes('ally')}];}
      if(v.studyScene==='specimens'){v.backAction='back-plant';v.backValue='';v.backLabel='整株观察';}
    }
    if(v.kind==='defense'){
      v.studyScene='defense';const positions={a:[28,38],b:[67,48],c:[44,55],d:[27,42],e:[69,44],f:[47,56],g:[79,38]},targets=waves[p.wave||0]||[];
      if(!v.dialogue)v.spots=targets.map(x=>({id:x.id,label:(p.handled||[]).includes(x.id)?'已记录':x.type==='pest'?'观察害螨':x.type==='ally'?'观察捕食螨伙伴':'观察未知点',action:'lock',value:x.id,type:x.type,x:positions[x.id][0],y:positions[x.id][1],done:(p.handled||[]).includes(x.id),selected:p.locked===x.id}));
      v.tools=[{id:'tweezers',action:'tool',icon:'tweezers',label:'镊子夹取',selected:p.tool==='tweezers'},{id:'shield',action:'tool',icon:'shield',label:'保护伙伴',selected:p.tool==='shield'},{id:'camera',action:'tool',icon:'camera',label:'拍照求助',selected:p.tool==='camera'}];
      v.animation=p.actionStage==='running'?'tool':'';v.animationDuration=1250;
      v.primaryAction=(p.wave||0)>=2?'next':'patrol-next';v.primaryEnabled=!v.animation&&(!targets.length||targets.every(x=>(p.handled||[]).includes(x.id)));v.primaryLabel=(p.wave||0)===0?'完成本轮巡查 →':'完成巡查并继续 →';
      v.caption='第 '+Math.min((p.wave||0)+1,2)+' 轮 · 先点对象，再选工具；也可先选工具再点对象。';
    }
    if(v.kind==='review'){v.studyScene='specimens';v.exploration=false;}
  }
  if(v.current===3){
    if(['compare','track'].includes(v.kind)){v.exploration=true;v.studyScene='branches';v.groups=[];v.branchPhoto=true;if(!v.dialogue)v.spots=[['A',26,28],['B',74,24],['C',74,44]].map(([id,x,y])=>({label:id+' 枝条',action:'choose',value:id,x,y,selected:p.answer===id}));v.caption=v.kind==='compare'?'查看右下角前后记录，再点场景中对应的枝条。':'对照右下角旧照片，找到同一根枝条的小绿果。';}
    if(v.kind==='order'){v.anatomy=p.camera==='anatomy'||!!(v.dialogue&&v.dialogue.who==='lin');v.studyScene=v.anatomy?'anatomy':'branches';if(!v.dialogue){if(v.anatomy){v.groups=[];v.spots=[];v.exploration=true;v.backAction='close-anatomy';v.backValue='';v.backLabel='回成长记录';v.caption='子房在花柱下端，可以发育成果实；绿色花萼在外侧。';}else v.spots=[{label:'看看花萼和子房',action:'show-anatomy',value:'',x:27,y:29}];}}
  }
  if(v.current===4){
    const f=p.found||[];v.exploration=true;v.groups=[];v.spots=[];v.studyScene=v.kind==='weather'?(p.camera==='weather-drain'?'weather-drain':'weather'):'sorting';
    if(v.kind==='evidence'){
      v.caption='点果实查三类证据，再拖进篮子；结论自动记入笔记本。';
      v.fruits=samples.map((x,i)=>Object.assign({},x,{x:[18,50,82][i],y:45,sorted:(p.sorted||[]).includes(x.id)}));
      if(!v.dialogue){v.dragItems=v.fruits.filter(x=>!x.sorted).map(x=>({id:'fruit-'+x.id,label:x.name,x:x.x,y:x.y,action:'sample',value:String(samples.findIndex(z=>z.id===x.id)),kind:'fruit',selected:p.selectedItem==='fruit-'+x.id}));v.evidenceMenu=!!p.sampleSelected;const fruit=samples[p.sample||0];v.evidenceSample=fruit.name;v.evidenceOptions=['品种身份','生长记录','采前检查'].map((label,i)=>({id:i,label,read:(p.read||[]).includes(fruit.id+i),active:p.factIndex===i}));if(p.factIndex>=0&&p.sampleSelected)v.evidenceCard={title:fruit.name+' · '+v.evidenceOptions[p.factIndex].label,text:fruit.facts[p.factIndex]};}
    }
    if(['evidence','handover'].includes(v.kind))v.dropZones=[['harvest',18],['observe',50],['teacher',82]].map(([id,x])=>({id,x,y:65,w:28,h:15,label:basketLabels[id],action:v.kind==='handover'?'handover-basket':'drop-selected',value:id}));
    if(v.kind==='handover'){
      v.caption=v.ready?'清单与异常记录已交接完成。':p.handoverReviewed?'记录已核对，点击绿色可采篮交给林老师。':'点击桌上的笔记本，先核对采收记录。';
      v.animation=p.reviewStage==='running'?'harvest-review':'';v.animationDuration=8800;
      v.spots=!v.dialogue&&!v.animation&&!v.ready?[{label:'核对笔记本',action:'notebook',value:'',x:50,y:46.53,notebook:true,ripple:!p.handoverReviewed,done:!!p.handoverReviewed}]:[];
      v.dropZones=v.dialogue||v.animation||v.ready||!p.handoverReviewed?[]:v.dropZones.filter(x=>x.id==='harvest').map(x=>({...x,guide:true}));
      v.primaryEnabled=v.ready&&!v.animation;v.primaryLabel=v.animation?'林老师正在核对…':v.ready?'交接完成，收好记录 ✓':p.handoverReviewed?'点击绿色可采篮交接':'先点笔记本核对记录';
    }
    if(v.kind==='weather'){
      v.caption=p.camera==='weather-drain'?'点树盘、沟口和出口，复查同一条水路。':'拖动材料到同名位置；也可以点选材料，再点固定点。';
      if(p.camera==='weather-drain'){v.backAction='back-weather';v.backValue='';v.backLabel='返回幼树';v.backGuide=f.includes('drain');if(v.backGuide)v.caption='三处水路已复查完成，点击“返回幼树”继续。';if(!v.dialogue&&!f.includes('drain'))v.spots=[['basin','树盘低处',32,44],['mouth','支沟口',54,53],['outlet','安全出口',87,65]].map(([id,label,x,y])=>({label,action:'drain-inspect',value:id,x,y,done:(p.drainChecks||[]).includes(id)}));}
      else if(!v.dialogue){v.spots=f.includes('drain')?[]:[{label:'复查树旁水路',action:'drain-view',value:'',x:77,y:59}];v.dragItems=[{id:'left',label:'左支架',x:18,y:72},{id:'right',label:'右支架',x:50,y:72},{id:'cover',label:'透气布',x:82,y:72}].filter(x=>!f.includes(x.id==='cover'?'top':x.id)).map(x=>Object.assign(x,{kind:'supply',action:'select-item',value:x.id,selected:p.selectedItem===x.id}));v.dropZones=(f.includes('drain')?[['left','左支架',27,53,16,21],['right','右支架',74,53,16,21],['top','覆盖位置',50,35,38,20]]:[]).filter(x=>!f.includes(x[0])).map(([id,label,x,y,w,h])=>({id,label,x,y,w,h,action:'drop-selected',value:id}));}
      v.animation=p.reviewStage==='running'?'frost-review':'';v.animationDuration=8800;if(v.animation){v.dragItems=[];v.dropZones=[];v.spots=[];}v.primaryAction=ready(s)?'next':'frost-review';v.primaryEnabled=!v.animation&&(ready(s)||['drain','left','right','top'].every(x=>f.includes(x)));v.primaryGuide=v.primaryEnabled&&v.primaryAction==='frost-review';v.primaryLabel=v.animation?'林老师正在复核…':ready(s)?'防护完成，继续 →':'请林老师复核交接';
    }
  }
  if(v.kind==='basket'){v.studyScene='sharing';v.exploration=true;v.groups=[];v.spots=v.dialogue?[]:[{label:(p.packed||[]).length===5?'五张发现卡已装好 ✓':'点击分享篮装好发现卡',action:'pack-basket',value:'',x:50,y:61}];v.caption='五张图文发现卡，记着你一路完成的观察。';}
  if(v.screen==='level'&&!v.dialogue){v.fieldKit=[{id:'notebook',label:'观察笔记',action:'notebook',value:'',icon:'book'}];if(v.first&&v.kind==='inspect'&&v.camera==='soil')v.fieldKit.push({id:'glass',label:'观察镜',action:'soil-observe',value:'',icon:'search'});if(v.current===3&&v.branchPhoto)v.fieldKit.push({id:'photo',label:'同枝记录',action:'photo',value:p.photo==='before'?'after':'before',icon:'camera'});}

  if(v.animation==='tool')v.primaryEnabled=false;
  if(v.exploration&&!['defense','weather','handover'].includes(v.kind)){v.primaryEnabled=v.ready;v.primaryLabel=v.ready?'下一段 →':v.animation?'观察动画中…':'完成观察后继续';}
}
function microscopeView(v,s){
  const p=v.p;v.photoOpen=!!p.photoOpen;v.photoCaption=p.photo==='after'?'花谢后：花萼常会留下，子房开始膨大。花瓣凋落，雄蕊、花柱也会逐渐萎缩；不只是少了花瓣。':'花开时：五片白花瓣围着雄蕊和雌蕊，花萼在花的基部。先记住同一处枝条分叉和叶片方向。';v.photoTitle=p.photo==='after'?'第二张记录 · 花谢以后':'第一张记录 · 花开的时候';
  if(v.screen!=='level')return;
  if(v.current===2&&v.kind==='light'){
    v.studyScene={room:'room',plant:'plant',leaf:'leaf',cell:'cell',chloroplast:'chloroplast',respiration:'respiration'}[p.camera]||'cottage';v.tools=[];v.spots=[];v.exploration=true;
    v.zoomLabel={cottage:'果园观察小屋',room:'观察小屋 · 实验准备',plant:'整株观察苗',leaf:'一整片叶子',cell:'叶片内部 · 一个叶肉细胞',chloroplast:'叶绿体内部 · 光合作用'}[v.studyScene];
    const prompts={cottage:'跟林老师走进观察小屋。',room:'一起看看桌上的观察苗。',plant:'从左边完整绿叶开始。',leaf:'这是整片叶子。放大以后，才能看到内部细胞。',cell:'这是一个叶肉细胞。点里面的绿色小椭圆。',chloroplast:p.everFull?'只改变一项或两项，再恢复。光给能量，水和CO₂给原料。':'找齐光、水和CO₂，观察叶绿体制造有机物的示意。'};v.caption=prompts[v.studyScene];
    if(!v.dialogue){
      if(v.studyScene==='cottage')v.spots=[{label:'走进观察小屋',action:'enter-cottage',value:'',x:59,y:44}];
      if(v.studyScene==='room')v.spots=[{label:'看看观察苗',action:'focus-plant',value:'',x:59,y:38}];
      if(v.studyScene==='plant')v.spots=[{label:'一起看看完整绿叶',action:'open-leaf',value:'healthy',x:34.34,y:41.37}];
      if(v.studyScene==='leaf')v.spots=[{label:'放大到叶肉细胞',action:'open-cell',value:'',x:48,y:45}];
      if(v.studyScene==='cell'){v.cellParts=cellParts;v.cellPart=p.organelle||'wall';v.spots=[];}
      if(v.studyScene==='chloroplast')v.tools=[{id:'light',action:'toggle',icon:'sun',label:p.light?'遮住阳光':'让光照进来',selected:p.light},{id:'water',action:'toggle',icon:'water',label:p.water?'停止水的供给':'根送来的水',selected:p.water},{id:'air',action:'toggle',icon:'air',label:p.air?'停止 CO₂供给':'空气中的 CO₂',selected:p.air}];
    }
    if(['cell','chloroplast','respiration'].includes(v.studyScene)){v.backAction='back-zoom';v.backValue='';v.backLabel=v.studyScene==='cell'?'回到叶片':'回到细胞';}
    if(v.studyScene==='leaf'){v.backAction='back-plant';v.backValue='';v.backLabel='回到整株';}
    if(v.studyScene==='cell'){v.fieldKit=[];v.cellParts=cellParts;v.cellPart=p.organelle||'wall';v.caption='点名称认识细胞的分工，再进入叶绿体做实验。';v.primaryAction='open-chloroplast';v.primaryEnabled=true;v.primaryLabel='进入叶绿体实验 →';}
    if(v.studyScene==='chloroplast'&&p.compared&&p.light&&p.water&&p.air){v.primaryAction='open-respiration';v.primaryEnabled=true;v.primaryLabel='糖怎样变成可用能量？ →';}
    if(v.studyScene==='respiration'){v.zoomLabel='呼吸作用 · 白天夜晚都需要';v.caption='分别完成白天和夜晚两次观察：送入糖和氧气，再点线粒体开始工作。';v.respiration=true;v.tools=[];v.spots=v.dialogue?[]:[{label:(p.respDone||[]).includes(p.respPeriod||'day')&&(p.respInputs||[]).includes('sugar')&&(p.respInputs||[]).includes('oxygen')?'线粒体正在工作 · 再观察':'点击线粒体，开始工作',action:'resp-run',value:'',x:50,y:49.3}];v.primaryEnabled=v.ready;v.primaryLabel=v.ready?'两种作用都认识了，继续 →':'完成白天与夜晚的观察';}
    if(v.studyScene==='chloroplast')v.fieldKit.push({id:'science',label:'再听讲解',action:'science-talk',value:'',icon:'book'});
  }
  if(v.current===2&&v.kind==='identify'&&v.studyScene==='plant')v.spots=v.dialogue?[]:[{label:'一起看看斑点叶',action:'open-leaf',value:'sample',x:67.27,y:41.02}];
  if(v.current===2&&v.kind==='defense'){
    const positions={a:[28,33],b:[63,48],c:[44,42],d:[32,39],e:[68,52],f:[49,47],g:[69,43]};v.spots=v.spots.map(x=>Object.assign({},x,{x:positions[x.id][0],y:positions[x.id][1]}));
    if(p.grabbed&&!v.animation&&!v.dialogue){const obj=v.spots.find(x=>x.id===p.grabbed);if(obj){v.dragItems=[{id:'mite-'+obj.id,label:'镊子夹住的红蜘蛛模型',kind:'mite',x:obj.x,y:obj.y,action:'lock',value:obj.id,selected:true}];v.dropZones=[{id:'box',label:'把夹住的模型放进观察盒',action:'box-captured',value:'',x:88,y:65.5,w:18,h:10}];}}
    if(p.grabbed)v.spots=v.spots.map(x=>x.id===p.grabbed?Object.assign({},x,{grabbed:true}):x);
    v.caption=p.grabbed?'已经夹住了，拖动到右下观察盒。':'镊子选中后点害螨夹住，再拖进观察盒；伙伴点叶盾，未知点拍照。';
  }
  if(v.current===3){
    if(v.kind==='compare'&&v.dialogue&&v.dialogue.text.startsWith('照片递给你')&&!p.photoDelivered){v.animation='photo-offer';v.animationDuration=1800;}
    if(v.branchPhoto){v.caption='比较两张记录照片，找到同一根枝条。';v.fieldKit=v.fieldKit.filter(x=>x.id!=='photo');}
    if(v.kind==='order'&&!v.dialogue){v.caption=v.anatomy?'花萼在子房外侧；子房可以发育成果实。':'看清花萼和子房的区别，再排列四张成长记录。';if(!v.anatomy)v.spots=[{label:'看看花萼和子房',action:'show-anatomy',value:'',x:27,y:29}];}
    if(v.kind==='order'&&v.dialogue)v.studyScene=['lin'].includes(v.dialogue.who)?'anatomy':'branches';
  }
}

function refinementView(v,s){
 const p=v.p;if(v.screen!=='level')return;
 if(v.current===2){
  if(v.studyScene==='cell'){v.cellParts=cellParts;}
  if(v.respiration)v.respWorking=(p.respDone||[]).includes(p.respPeriod||'day')&&(p.respInputs||[]).includes('sugar')&&(p.respInputs||[]).includes('oxygen');
  if(v.studyScene==='specimens')v.spots=v.spots.map(x=>({...x,guide:!x.done&&!v.dialogue,ripple:!x.done&&!v.dialogue&&!v.guide}));
  if(v.kind==='defense'){
   const expected={pest:'tweezers',ally:'shield',unknown:'camera'},obj=v.spots.find(x=>x.id===p.locked),done=p.handled||[];
   v.spots=v.spots.map(x=>({...x,guide:!v.animation&&!done.includes(x.id)&&!x.grabbed&&expected[x.type]===p.tool}));
   v.tools=v.tools.map(x=>({...x,guide:!v.animation&&obj&&!done.includes(obj.id)&&!p.grabbed&&x.id===expected[obj.type]}));
  }
 }
 if(v.current===5&&v.kind==='peel'){
  v.studyScene='peel-study';v.exploration=true;v.groups=[];v.spots=[];
  const seen=p.seen||[],compared=seen.length===3,zoom=compared&&!!p.zoom;
  v.peelPhase=!compared?'compare':p.labeled?'recorded':p.bent?'label':zoom?'zoom':'compare';
  v.caption=!compared?'直接点图中的三个部位，比较它们有什么不同。':p.labeled?'精油液滴已记入档案，可以继续了。':p.bent?'给刚才看到的液滴选一个正确的名字。':p.zoom?'点果皮上的光圈，轻弯一下，观察精油腺体。':compared?'三个部位都看过了，点击放大外层果皮。':'直接点图中的三个部位，比较它们有什么不同。';
  if(!v.dialogue){
   if(!zoom)v.spots=[['peel','观察外层果皮',20],['pith','观察白色内层',50],['pulp','观察果肉',80]].map(([value,label,x])=>({label,action:'area',value,x,y:60.3,ripple:!seen.includes(value),done:seen.includes(value),selected:p.area===value}));
   else if(!p.bent&&p.actionStage!=='running')v.spots=[{label:'轻弯果皮，观察液滴',action:'bend',value:'',x:50,y:43,ripple:true}];
   if(compared&&p.bent&&!p.labeled)v.groups=[{title:'这些液滴是什么？',options:[option('果皮精油液滴','label','oil'),option('果肉汁液','label','juice')]}];
   v.animation=zoom&&!p.bent&&p.actionStage==='running'?'peel-bend':'';v.animationDuration=2600;
   v.primaryAction=v.ready?'next':zoom?'bend':'zoom';
   v.primaryEnabled=v.ready||(!zoom&&compared)||!!(zoom&&!p.bent&&!v.animation);
   v.primaryLabel=!compared?'放大外层果皮':v.ready?'记录完成，继续 →':v.animation?'观察果皮轻弯…':p.bent?'选出液滴的名字':p.zoom?'轻弯果皮':'放大外层果皮';
  }
 }
 if(v.current===5&&['family','traits'].includes(v.kind)){
  v.studyScene='cultivar-notebook';v.exploration=true;v.spots=[];
  if(!v.dialogue){
   if(v.kind==='family'){
    const picked=p.chosen||[],parents=['red','spring'].every(x=>picked.includes(x));v.groups=[];
    v.caption=v.ready?'两张亲本卡和选育过程已归档。':parents?'两张亲本卡齐了，选出培育新品种的正确过程。':'点笔记本里的两张亲本卡，核对品种来历。';
    v.spots=[['red','红美人亲本卡',28],['spring','春香桔柚亲本卡',72]].map(([value,label,x])=>({label,action:'choose',value,x,y:39.2,ripple:!picked.includes(value),done:picked.includes(value)}));
    if(parents&&!v.ready)v.groups=[{title:'怎样培育出新品种？',options:[option('杂交、培育与持续选择','choose','breeding'),option('把两杯果汁混在一起','choose','juice')]}];
   }else{
    v.caption=v.ready?'产地与品种特点已分别记好。':p.origin?'翻看资料，选出三项有依据的品种特点。':'先点笔记本里的家乡卡，记下这片果园的位置。';
    if(!p.origin){v.groups=[];v.spots=[{label:'记录家乡：四川成都·大邑',action:'origin',value:'dayi',x:30,y:39,ripple:true}];}
    else v.groups=v.ready?[]:[v.groups[1]];
   }
  }
 }
 if(v.current===3){v.photoOffer=!!(v.kind==='compare'&&v.dialogue&&v.dialogue.text.startsWith('照片递给你'));if(v.kind==='order'&&v.dialogue&&v.dialogue.who==='xiaoya'&&v.dialogue.text.includes('籽')){v.dialogueMood='curious';v.dialoguePortrait='xiaoya-curious';}}
}

const assets=['yangguang','xiaoya','lin','welcome','yard-v3','soil-v3','ditch-v3','harvest-v3','peel-v3',...['yangguang','xiaoya','lin'].flatMap(x=>['curious','worried','happy'].map(m=>x+'-'+m)),...Array.from({length:4},(_,i)=>'lin-work-'+i),'sorting-v5','weather-v5','drain-v5','fruit-A','fruit-B','fruit-C','room-back-v6','cottage-v4','branches-after-v4','flower-base-v4','branch-before-v4','branch-after-v4','red-mite-photo','predator-photo',...Array.from({length:4},(_,i)=>'mite-'+(i<2?'pest':'ally')+'-'+i%2)];
assets.push('lin-review-cycle-v20','ending-prepare-v34','ending-gift-v34','ending-share-v34','souvenir-v34',...Array.from({length:5},(_,i)=>'complete-'+(i+1)+'-v29')); 
const assetFile=name=>name+(/^(ending-|souvenir-v34|complete-[1-5]-v29)/.test(name)?'.jpg':name==='plant-front-v6'?'.png':(['welcome','red-mite-photo','predator-photo'].includes(name)||/-v[3456]$/.test(name)?'.jpg':'.png'));
const animationFinish=name=>({flow:'flow-finish',teacher:'teacher-finish',tool:'tool-finish','frost-review':'frost-review-finish','harvest-review':'harvest-review-finish','photo-offer':'photo-offer-finish','opening-gift':'opening-gift-finish','peel-bend':'peel-bend-finish'}[name]);
return{cellParts,KEY,chapters,shop,samples,waves,prologue,ending,initial,normalize,transition,view,ready,balance,cleanName,assets,assetFile,animationFinish,fieldGuide,discoveries,basketLabels};
});
