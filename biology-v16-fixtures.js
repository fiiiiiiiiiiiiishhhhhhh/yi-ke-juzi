/* UI regression fixtures use memory storage in this document only. Player saves are untouched. */
(function(){
const G=OrchardAdventure,scene=new URLSearchParams(location.search).get('scene')||'cell',s=G.initial();s.joined=true;s.intro.finished=true;s.screen='level';s.current=['peel','family','traits','sharing'].includes(scene)?5:scene==='story-ending'?5:['sorting','sorting-filled','weather','weather-check','weather-ready','handover','handover-ready'].includes(scene)?4:['photo-first','photo-give','photos','flower','pollen','ovules','seeds-question','crack'].includes(scene)?3:2;s.completed=Array.from({length:s.current-1},(_,i)=>i+1);
let step=scene==='sharing'?3:scene==='family'?1:scene==='traits'?2:['specimens'].includes(scene)?1:['defense','crack','handover','handover-ready'].includes(scene)?2:['flower','pollen','ovules','seeds-question','weather','weather-check','weather-ready'].includes(scene)?1:0;
const r=s.runs[s.current-1];r.step=step;r.timeSeen=true;r.talk=G.chapters[s.current-1].steps[step].lines.length;r.puzzle={camera:{room:'room',plant:'plant',leaf:'leaf',cell:'cell',chloroplast:'chloroplast',respiration:'respiration',night:'respiration',specimens:'sample-leaf'}[scene]||'wide',light:true,water:true,air:true,everFull:true,compared:true,cellsSeen:true,chloroplastSeen:true,labEntered:true,leafOpened:true};
if(['respiration','night'].includes(scene)){r.puzzle.respPeriod=scene==='night'?'night':'day';r.puzzle.respInputs=['sugar','oxygen'];r.puzzle.respDone=[r.puzzle.respPeriod];}
if(scene==='plant')r.step=1;if(scene==='story-ending'){s.screen='ending';s.completed=[1,2,3,4,5];s.ending=0;}
if(scene==='photo-first')r.talk=1;if(scene==='photo-give')r.talk=3;
if(scene==='photos'){r.puzzle.photoOpen=true;r.puzzle.photo='before';r.puzzle.photoDelivered=true;}
if(['flower','pollen','ovules'].includes(scene))r.puzzle.reproStage={flower:0,pollen:2,ovules:3}[scene];
if(scene==='seeds-question')r.talk=7;
if(scene==='crack')r.talk=3;
if(scene==='sorting-filled')r.puzzle.sorted=['A','B','C'];
if(scene==='weather')r.talk=0;
if(['weather-check','weather-ready'].includes(scene)){r.puzzle.drainChecks=['basin','mouth','outlet'];r.puzzle.found=scene==='weather-check'?['drain']:['drain','left','right','top'];r.puzzle.camera=scene==='weather-check'?'weather-drain':'wide';}
if(['handover','handover-ready'].includes(scene)){s.notebook.classified=['A','B','C'];s.notebook.read=['A0','A1','A2','B0','B1','B2','C0','C1','C2'];r.puzzle.handoverReviewed=scene==='handover-ready';}
if(['opening-prep','opening-table'].includes(scene)){s.screen='prologue';s.current=1;s.completed=[];s.intro.finished=false;s.intro.scene=5;s.intro.talk=0;s.intro.done=['gate','basket','cloth','teacher','album'];s.intro.photos=[];s.intro.photo=scene==='opening-table'?1:0;s.intro.photoTalk=0;s.intro.photoOpen=true;}
if(['removal-home','removal-map','removal-complete'].includes(scene)){s.current=5;s.completed=[1,2,3,4,5];s.runs[4].step=4;s.screen=scene==='removal-home'?'yard':scene==='removal-map'?'map':'complete';}
if(/^(settlement|season)-[1-5]$/.test(scene)){const n=Number(scene.at(-1));s.current=n;s.completed=Array.from({length:scene.startsWith('settlement')?n:n-1},(_,i)=>i+1);s.screen=scene.startsWith('settlement')?'complete':'level';s.runs[n-1].step=0;s.runs[n-1].timeSeen=false;s.runs[n-1].talk=0;}
if(scene==='decor-yard'){s.screen='yard';s.current=5;s.completed=[1,2,3,4,5];s.owned=['sign','cloth','windmill','mat','frame'];s.equipped=s.owned.slice();}
localStorage.setItem(G.KEY,JSON.stringify(s));
})();
