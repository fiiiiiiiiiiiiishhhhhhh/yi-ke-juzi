/* Flat illustrated scenes rendered using Canvas 2D on both platforms. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardArt=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const Biology=typeof module==='object'&&module.exports?require('./orchard-biology'):globalThis.OrchardBiology;
const C={cream:'#fff7df',paper:'#fffcf0',green:'#427452',leaf:'#76a453',lime:'#b8cc77',orange:'#f79330',ink:'#4a5034',brown:'#a06c42',water:'#7cbfc4'};
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
function line(c,points,color,width){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
function leaf(c,x,y,w,h,rotation,color){c.save();c.translate(x,y);c.rotate(rotation||0);c.fillStyle=color||C.leaf;c.beginPath();c.moveTo(0,h/2);c.bezierCurveTo(-w,-h/2,w,-h/2,0,h/2);c.fill();line(c,[[0,h/2],[0,-h/3]],'#ffffff50',1.5);c.restore();}
function text(c,t,x,y,size,color,align){c.fillStyle=color||C.ink;c.font=(size||12)+'px "Microsoft YaHei","PingFang SC",sans-serif' ;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(t,x,y);}
function flower(c,x,y,size){for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ellipse(c,x+Math.cos(a)*size*.55,y+Math.sin(a)*size*.55,size*.5,size*.5,C.paper);}ellipse(c,x,y,size*.24,size*.24,'#edb744');}
function fruit(c,x,y,size,green){ellipse(c,x,y,size,size*.93,green?'#83ae58':C.orange);ellipse(c,x-size*.25,y-size*.3,size*.15,size*.08,'#fff2b9');leaf(c,x+size*.2,y-size*.8,size*.5,size*.65,.8,C.green);}
function citrusSection(c,x,y,r){
 ellipse(c,x,y+r*.93,r*.72,r*.12,'#72583a28');
 ellipse(c,x,y,r,r*.94,'#ef8c32');c.strokeStyle='#cc6724';c.lineWidth=1.8;c.beginPath();c.ellipse(x,y,r,r*.94,0,0,Math.PI*2);c.stroke();
 ellipse(c,x,y,r*.8,r*.75,'#fff0c9');ellipse(c,x,y,r*.7,r*.66,'#ffcf65');
 c.save();c.beginPath();c.ellipse(x,y,r*.72,r*.68,0,0,Math.PI*2);c.clip();
 for(let i=0;i<9;i++){const a=i*Math.PI*2/9-.12,b=(i+1)*Math.PI*2/9-.12,rx=r*.67,ry=r*.63;c.beginPath();c.moveTo(x,y);c.ellipse(x,y,rx,ry,0,a,b);c.closePath();c.fillStyle=i%2?'#ffad37':'#ffbe45';c.fill();c.strokeStyle='#fff4d8';c.lineWidth=2.2;c.stroke();
  const m=(a+b)/2;ellipse(c,x+Math.cos(m)*r*.39,y+Math.sin(m)*r*.35,r*.055,r*.045,'#ffd96f');
 }
 c.restore();ellipse(c,x,y,r*.14,r*.14,'#fff1d0');ellipse(c,x,y,r*.07,r*.07,'#f3be56');
 line(c,[[x+r*.04,y-r*.83],[x+r*.1,y-r*1.02],[x+r*.2,y-r*1.06]],'#6e8145',2.4);
 leaf(c,x+r*.36,y-r*.94,r*.45,r*.4,-.92,'#688c4a');leaf(c,x-r*.08,y-r*.99,r*.38,r*.34,-1.35,'#87a85a');
 ellipse(c,x-r*.35,y-r*.45,r*.12,r*.055,'#fff5cf66');
}
function citrusWhole(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r,r);
 ellipse(c,0,.96,.72,.09,'#70563a24');
 const outline=()=>{c.beginPath();c.moveTo(-.06,-.86);c.bezierCurveTo(-.58,-.96,-1.03,-.55,-.99,.03);c.bezierCurveTo(-.96,.57,-.58,.87,0,.88);c.bezierCurveTo(.57,.89,.97,.55,1,.02);c.bezierCurveTo(1.03,-.54,.59,-.96,.08,-.86);c.quadraticCurveTo(0,-.81,-.06,-.86);c.closePath();};
 outline();c.fillStyle='#f6a037';c.fill();
 c.save();c.clip();
 c.fillStyle='#e8892e';c.beginPath();c.moveTo(.66,-.73);c.bezierCurveTo(1.19,-.2,1.02,.61,.4,.86);c.bezierCurveTo(.01,1.01,-.59,.82,-.78,.48);c.bezierCurveTo(-.21,.83,.43,.56,.67,.12);c.bezierCurveTo(.83,-.2,.78,-.48,.66,-.73);c.closePath();c.fill();
 c.fillStyle='#ffb84c';c.beginPath();c.moveTo(-.78,.14);c.bezierCurveTo(-.91,-.16,-.63,-.66,-.19,-.72);c.bezierCurveTo(.14,-.75,.33,-.51,.1,-.29);c.bezierCurveTo(-.13,-.07,-.52,-.1,-.78,.14);c.closePath();c.fill();
 for(let i=0;i<24;i++){const a=i*2.399,rp=.24+(i%5)*.125,px=Math.cos(a)*rp,py=Math.sin(a)*rp*.8;if(px<-.12&&py<-.2)continue;ellipse(c,px,py,.012+(i%3)*.003,.012,'#bd6d293b');}
 c.fillStyle='#ffe1a6';c.beginPath();c.moveTo(-.66,-.36);c.bezierCurveTo(-.56,-.56,-.3,-.65,-.18,-.56);c.bezierCurveTo(-.1,-.48,-.25,-.44,-.39,-.42);c.bezierCurveTo(-.54,-.39,-.62,-.29,-.66,-.36);c.closePath();c.fill();
 c.restore();outline();c.strokeStyle='#ce792c';c.lineWidth=.032;c.stroke();
 c.strokeStyle='#cb782c';c.lineWidth=.018;c.beginPath();c.ellipse(.04,.71,.09,.035,0,0,Math.PI);c.stroke();
 // Both leaves grow from the same node on the fruit's short stem.
 line(c,[[0,-.83],[.025,-.95],[.04,-1.08]],'#718048',.065);
 c.fillStyle='#87a85b';c.beginPath();c.moveTo(.04,-1.08);c.bezierCurveTo(-.08,-1.31,-.37,-1.38,-.57,-1.27);c.bezierCurveTo(-.48,-1.02,-.18,-.96,.04,-1.08);c.closePath();c.fill();
 c.fillStyle='#61874b';c.beginPath();c.moveTo(.04,-1.08);c.bezierCurveTo(.23,-1.33,.59,-1.41,.82,-1.25);c.bezierCurveTo(.65,-.99,.32,-.94,.04,-1.08);c.closePath();c.fill();
 c.fillStyle='#789b53';c.beginPath();c.moveTo(.04,-1.08);c.bezierCurveTo(.28,-1.24,.59,-1.3,.82,-1.25);c.bezierCurveTo(.59,-1.41,.23,-1.33,.04,-1.08);c.fill();
 c.fillStyle='#6d8b48';c.beginPath();c.moveTo(-.15,-.85);c.quadraticCurveTo(-.06,-.96,0,-.86);c.quadraticCurveTo(.08,-.95,.16,-.85);c.quadraticCurveTo(.03,-.79,-.15,-.85);c.fill();
 c.restore();
}
function observationNotebook(c,x,y,scale){
 c.save();c.translate(x,y);c.scale(scale||1,scale||1);
 fieldPanel(c,-50,-31,100,62,'#849766');fieldPanel(c,-46,-27,43,52,'#fffdf0');fieldPanel(c,3,-27,43,52,'#fffdf0');
 line(c,[[-1,-26],[-1,24]],'#87936a',2);line(c,[[0,-26],[0,24]],'#d8d3b6',1);
 line(c,[[-40,-16],[-13,-16]],'#a4b17d',1.6);line(c,[[-40,-8],[-16,-8]],'#c3bd91',1.3);line(c,[[-40,0],[-13,0]],'#c3bd91',1.3);
 line(c,[[8,-16],[38,-16]],'#a4b17d',1.6);line(c,[[8,-8],[36,-8]],'#c3bd91',1.3);line(c,[[8,0],[36,0]],'#c3bd91',1.3);
 ellipse(c,-25,11,5,5,'#ef9839');leaf(c,-21,6,5,7,-.7,'#708d4a');line(c,[[-36,21],[-11,21]],'#d4d0b3',1);line(c,[[11,21],[35,21]],'#d4d0b3',1);
 c.restore();
}
function tree(c,x,y,scale,stage){c.save();c.translate(x,y);c.scale(scale,scale);ellipse(c,0,3,61,12,'#4f7b4220');line(c,[[0,0],[-2,-92]],C.brown,17);line(c,[[-1,-57],[-36,-94]],C.brown,8);line(c,[[0,-41],[36,-87]],C.brown,7);[[-37,-115,43],[-5,-142,50],[35,-111,43],[0,-95,55]].forEach(([a,b,r],i)=>ellipse(c,a,b,r,r*.85,[C.green,'#689651',C.leaf,'#729f55'][i]));if(stage!=='bare')for(let i=0;i<8;i++){let a=[-45,-5,36,-30,20,52,-3,-55][i],b=[-110,-150,-129,-75,-89,-99,-108,-135][i];if(stage==='flower')flower(c,a,b,8);else if(stage==='green')fruit(c,a,b,7,true);else if(stage==='fruit')fruit(c,a,b,11,false);}c.restore();}
function landscape(c,season,t){c.fillStyle=season==='cold'?'#e5eff0':'#f5f0d8';c.fillRect(0,0,400,330);ellipse(c,332,47,26,26,'#f5ce68');for(let i=0;i<3;i++){ellipse(c,55+i*137+Math.sin(t*.0002+i)*5,42+i*12,27,10,'#fffbee');}c.fillStyle='#c7d8b7';c.beginPath();c.moveTo(0,166);c.lineTo(90,67);c.lineTo(150,123);c.lineTo(226,47);c.lineTo(322,133);c.lineTo(400,99);c.lineTo(400,250);c.lineTo(0,250);c.fill();c.fillStyle='#fffbed';c.beginPath();c.moveTo(192,90);c.lineTo(226,47);c.lineTo(269,96);c.lineTo(239,86);c.lineTo(225,96);c.lineTo(213,80);c.fill();c.fillStyle='#a9c894';c.beginPath();c.moveTo(0,186);c.bezierCurveTo(100,106,224,181,400,137);c.lineTo(400,330);c.lineTo(0,330);c.fill();c.fillStyle=season==='cold'?'#d7dfba':'#c4d89a';c.beginPath();c.moveTo(0,248);c.bezierCurveTo(128,162,280,186,400,230);c.lineTo(400,330);c.lineTo(0,330);c.fill();c.fillStyle='#eddaa7';c.beginPath();c.moveTo(180,184);c.bezierCurveTo(158,237,259,243,330,330);c.lineTo(170,330);c.bezierCurveTo(221,271,96,239,180,184);c.fill();for(let i=0;i<6;i++){const x=15+i*76;leaf(c,x,285+(i%3)*13,12,28,i*.8,C.leaf);if(i%2===0)flower(c,x+13,304-i*3,4);}text(c,'西岭山下 · 大邑',319,106,10,'#658463');}
function actor(c,img,x,y,h,t,still){if(!img)return;const w=h*(img.width/img.height);ellipse(c,x,y+1,w*.37,5,'#35452d35');c.drawImage(img,x-w/2,y-h,w,h);}
function portraitActor(c,img,x,y,height,ratio,t){if(!img)return;const width=height*img.width/img.height,hh=height*ratio;ellipse(c,x,y+1,width*.36,5*ratio,'#3c4a303d');c.save();c.translate(x,y);const breathe=Math.sin((t||0)*.0018+x)*.006;c.transform(1,0,Math.sin((t||0)*.0013+x)*.012,1+breathe,0,0);c.drawImage(img,-width/2,-hh,width,hh);c.restore();}
function yardCompanion(c,images,v,id,x,y,height,ratio,t){
 const reaction=v.screen==='yard'&&v.companion&&v.companion.person===id?v.companion:null,outfit=v.screen==='yard'&&v.wardrobe&&v.wardrobe[id],painted=v.screen==='yard'&&v.expressionSprites&&v.expressionSprites[id],base=outfit&&images[outfit]?outfit:id,sprite=painted&&images[painted]?painted:base,img=images[sprite];
 if(!img)return;const elapsed=reaction?reaction.elapsed:1200,k=Math.max(0,1-elapsed/1100),wave=Math.sin(elapsed*.019)*k,width=height*img.width/img.height,hh=height*ratio,layout=(v.spriteLayouts||{})[sprite]||{bottom:1},bottom=layout.bottom;
 c.save();c.translate(x,y);
 // The measured bottom of the shoes is the ground anchor, including transparent outfit padding.
 ellipse(c,0,0,width*.28,3*ratio,'#3c4a3038');
 if(reaction){if(reaction.motion==='bounce')c.scale(1-Math.abs(wave)*.025,1+Math.abs(wave)*.045);else c.transform(1,0,wave*(reaction.motion==='tilt'?.09:.06),1,0,0);}
 c.transform(1,0,Math.sin((t||0)*.0013+x)*.006,1+Math.sin((t||0)*.0018+x)*.003,0,0);c.drawImage(img,-width/2,-hh*bottom,width,hh);
 // Expressions are complete painted figures. No skin patches, eye erasure or feature overlays.
 c.restore();
}
function debris(c,id,x,y,selected){ellipse(c,x,y+10,25,6,'#5b472b33');if(selected)ellipse(c,x,y+1,31,22,'#ffefba99');if(id==='twigs'){for(const points of [[[x-21,y-9],[x+24,y+10]],[[x-11,y+10],[x+17,y-12]],[[x+2,y],[x+5,y-15]]]){line(c,points,'#f8e8b9',12);line(c,points,'#79502e',7);}leaf(c,x+19,y-13,9,16,.8,'#c9ad5a');}else{ellipse(c,x,y+3,25,18,'#f2e1ab');for(let i=0;i<6;i++)leaf(c,x+(i%3)*10-12,y+(i%2)*12-5,13,22,i*1.3,['#a28d40','#cfb74e','#7c843b'][i%3]);}}
function soilWaterPath(c){c.beginPath();c.moveTo(178,327);c.bezierCurveTo(196,315,224,317,246,312);c.bezierCurveTo(271,306,311,314,307,328);c.bezierCurveTo(299,343,323,346,348,352);c.lineTo(400,368);c.lineTo(400,391);c.bezierCurveTo(358,381,317,374,299,362);c.bezierCurveTo(281,347,256,353,233,353);c.bezierCurveTo(207,354,191,348,200,341);c.bezierCurveTo(205,335,186,339,178,332);c.closePath();}
function ditchWaterPath(c){c.beginPath();c.moveTo(107,208);c.bezierCurveTo(131,214,165,229,165,250);c.bezierCurveTo(159,270,155,279,167,293);c.bezierCurveTo(198,324,287,361,420,400);c.lineTo(420,423);c.bezierCurveTo(304,395,212,361,157,327);c.bezierCurveTo(137,315,123,298,129,285);c.bezierCurveTo(142,266,149,248,139,236);c.bezierCurveTo(131,226,116,218,105,214);c.closePath();}
function soilDam(c,x,y,amount){
 if(amount<=0)return;c.save();c.translate(x,y);
 // Keep the entire footprint opaque until the last soil is removed.
 const h=10+14*amount;ellipse(c,0,19,41,13,'#73502f');
 c.fillStyle='#b38b57';c.beginPath();c.moveTo(-42,8);c.bezierCurveTo(-40,-4,-31,-5,-25,-h*.55);c.bezierCurveTo(-19,-h-5,-4,-h-6,6,-h*.7);c.bezierCurveTo(19,-h-2,31,-6,39,6);c.bezierCurveTo(47,20,28,32,4,31);c.bezierCurveTo(-17,30,-40,26,-42,8);c.closePath();c.fill();
 ellipse(c,-13,-h*.25,13,5,'#cba16b');ellipse(c,17,5,12,5,'#a47745');ellipse(c,-25,13,9,4,'#d1ad77');ellipse(c,7,20,15,5,'#967041');
 for(const [px,py,r]of [[-28,3,4],[-7,9,3],[26,12,4],[3,-8,3]])ellipse(c,px,py,r,r*.6,'#dfbc85');c.restore();
}
function soilWater(c,bg,t,active){if(!bg)return;c.save();soilWaterPath(c);c.clip();c.beginPath();c.rect(174,307,157,90);c.clip();const drift=active?1:.25;for(let y=309;y<395;y+=5){c.save();c.beginPath();c.rect(174,y,230,5);c.clip();const dx=Math.sin(t*.0025+y*.15)*2*drift,dy=Math.sin(t*.0018+y*.21)*1.2*drift;c.drawImage(bg,dx,dy,400,720);c.restore();}for(let i=0;i<10;i++){const k=((t*.00012*drift+i*.119)%1),x=186+k*145,y=x<285?330+Math.sin(k*14)*5:340+(x-285)*.36;c.globalAlpha=.17+.13*Math.sin(k*Math.PI);ellipse(c,x,y,4+i%3,1.2,'#effbf0');}c.restore();}
// The broad textured water surface is clipped to the recessed floor of the painted ditch.
function ditchPoint(u){
 const points=[[107,211],[148,238],[146,273],[155,301],[213,337],[278,365],[341,390],[425,416]],k=Math.max(0,Math.min(1,u))*(points.length-1),i=Math.min(points.length-2,Math.floor(k)),t=k-i;
 const a=points[Math.max(0,i-1)],b=points[i],d=points[i+1],e=points[Math.min(points.length-1,i+2)];
 const value=n=>.5*((2*b[n])+(-a[n]+d[n])*t+(2*a[n]-5*b[n]+4*d[n]-e[n])*t*t+(-a[n]+3*b[n]-3*d[n]+e[n])*t*t*t);
 return{x:value(0),y:value(1)};
}
function ditchWater(c,_image,t,reveal){
 const front=.55+.45*Math.max(0,Math.min(1,reveal));c.save();ditchWaterPath(c);c.clip();c.lineCap='round';c.lineJoin='round';
 // A continuous ribbon follows the channel; its rounded leading edge never uses a rectangle crop.
 const steps=Math.ceil(front*96);for(let i=0;i<steps;i++){
  const u=i/steps*front,v=(i+1)/steps*front,a=ditchPoint(u),b=ditchPoint(v);
  line(c,[[a.x,a.y],[b.x,b.y]],'#66afba',7+u*29);
 }
 for(let i=0;i<steps;i++){const u=i/steps*front,v=(i+1)/steps*front,a=ditchPoint(u),b=ditchPoint(v);line(c,[[a.x,a.y-1],[b.x,b.y-1]],'#94ced1',4+u*20);}
 for(let i=0;i<11;i++){const u=(t*.000045+i/11)%1;if(u>front-.02)continue;const aa=ditchPoint(u),bb=ditchPoint(Math.min(front,u+.043)),dx=bb.x-aa.x,dy=bb.y-aa.y,len=Math.max(1,Math.hypot(dx,dy)),off=(i%3-1)*(2+u*4),nx=-dy/len*off,ny=dx/len*off;c.globalAlpha=.18+.25*Math.sin(u*Math.PI);c.strokeStyle='#effaf1';c.lineWidth=.9+u*.6;c.beginPath();c.moveTo(aa.x+nx,aa.y+ny);c.quadraticCurveTo((aa.x+bb.x)/2+nx,(aa.y+bb.y)/2+ny-1.2,bb.x+nx,bb.y+ny);c.stroke();
 }c.restore();
}
function collectionBasket(c,x,y,found){
 c.save();c.translate(x,y);ellipse(c,0,47,47,9,'#6c603c26');
 c.strokeStyle='#88613d';c.lineWidth=7;c.beginPath();c.ellipse(0,-7,33,42,0,Math.PI,Math.PI*2);c.stroke();c.strokeStyle='#dab67b';c.lineWidth=3;c.stroke();
 c.fillStyle='#c69354';c.beginPath();c.moveTo(-47,1);c.bezierCurveTo(-45,23,-39,40,-32,44);c.quadraticCurveTo(0,54,32,44);c.bezierCurveTo(39,40,45,23,47,1);c.closePath();c.fill();
 c.save();c.clip();for(let row=0;row<5;row++){c.strokeStyle=row%2?'#b27e42':'#e0b477';c.lineWidth=4;c.beginPath();c.ellipse(0,row*10+1,49-row*2,9,0,0,Math.PI);c.stroke();}
 for(let j=-36;j<=36;j+=12)line(c,[[j,-1],[j*.76,49]],'#efd09a99',2.5);c.restore();
 ellipse(c,0,1,47,14,'#a57744');ellipse(c,0,0,41,10,'#705039');
 c.save();c.beginPath();c.ellipse(0,0,40,10,0,0,Math.PI*2);c.clip();if(found.includes('twigs')){line(c,[[-21,0],[20,5]],'#9c784b',5);line(c,[[-8,4],[13,-5]],'#c7a36d',4);}if(found.includes('trash')){leaf(c,8,0,11,17,.8,'#a5ad62');leaf(c,-6,3,10,14,-.5,'#c9b86d');}c.restore();
 c.strokeStyle='#edc68b';c.lineWidth=5;c.beginPath();c.ellipse(0,1,46,13,0,0,Math.PI*2);c.stroke();c.strokeStyle='#a87845';c.lineWidth=1.3;c.stroke();
 fieldPanel(c,-28,55,56,19,'#fff8e6');text(c,'收集篮',0,65,10,C.green);c.restore();
}
function teacherPose(elapsed,done){const e=Math.max(0,elapsed||0),ease=x=>x*x*(3-2*x);if(done)return{phase:'done',x:347,y:297,frame:-1,water:1,soil:0};if(e<1400){const k=ease(e/1400);return{phase:'approach',x:373-88*k,y:295+29*k,frame:Math.floor(e/115)%6,water:0,soil:1};}if(e<5000){const cycle=(e-1400)%1200;return{phase:'dig',x:285,y:324,frame:cycle<670?6:7,water:0,soil:1-(e-1400)/3600};}if(e<6300){const k=ease((e-5000)/1300);return{phase:'retreat',x:285+62*k,y:324-27*k,frame:Math.floor(e/115)%6,water:0,soil:0};}return{phase:'release',x:347,y:297,frame:-1,water:Math.min(1,(e-6300)/1700),soil:0};}
function workingTeacher(c,images,pose,t,fix){const atlas=images['lin-rescue-cycle-v12'];if(!atlas){const img=images.lin;if(img)portraitActor(c,img,pose.x,pose.y,150,fix,0);return;}const frame=pose.frame<0?2:pose.frame,sw=atlas.width/4,sh=atlas.height/2,h=169,w=169;ellipse(c,pose.x,pose.y+1,24,4*fix,'#3c4a3033');c.save();c.translate(pose.x,pose.y);if(pose.phase==='retreat')c.scale(-1,1);const bob=['approach','retreat'].includes(pose.phase)?Math.sin(t*.027)*.6:0;c.drawImage(atlas,(frame%4)*sw,Math.floor(frame/4)*sh,sw,sh,-w/2,-h*fix+bob,w,h*fix);c.restore();}
function fieldPanel(c,x,y,w,h,color){c.fillStyle=color;c.beginPath();c.moveTo(x+10,y);c.lineTo(x+w-10,y);c.quadraticCurveTo(x+w,y,x+w,y+10);c.lineTo(x+w,y+h-10);c.quadraticCurveTo(x+w,y+h,x+w-10,y+h);c.lineTo(x+10,y+h);c.quadraticCurveTo(x,y+h,x,y+h-10);c.lineTo(x,y+10);c.quadraticCurveTo(x,y,x+10,y);c.fill();}
function sampleSprite(c,images,id,x,y,size,fix){const img=images['fruit-'+id];ellipse(c,x,y+size*.4*fix,size*.36,4*fix,'#67533825');if(img)c.drawImage(img,x-size/2,y-size*.5*fix,size,size*fix);else fruit(c,x,y,size*.4,id==='A');}
function frostSupply(c,id,x,y,size,fix){c.save();c.translate(x,y);c.scale(size/54,size/54*fix);if(id==='cover'){c.fillStyle='#f9f2da';c.beginPath();c.moveTo(-22,-18);c.quadraticCurveTo(0,-24,22,-18);c.lineTo(17,19);c.quadraticCurveTo(0,13,-17,19);c.closePath();c.fill();line(c,[[-12,-15],[-14,15]],'#b5c399',2);line(c,[[12,-15],[14,15]],'#b5c399',2);for(let yy=-11;yy<15;yy+=8)for(let xx=-8;xx<=8;xx+=8)ellipse(c,xx,yy,1,1,'#9eb08b');}else{line(c,[[-8,20],[1,-22]],'#7c613e',7);line(c,[[7,20],[1,-22]],'#b48d54',6);line(c,[[-6,8],[8,8]],'#edc77d',4);ellipse(c,1,-21,4,3,'#dbc18d');}c.restore();}
function fieldNotebook(c,x,y,scale,fix){c.save();c.translate(x,y);c.scale(scale,scale*fix);fieldPanel(c,-24,-27,48,56,'#fff7df');c.strokeStyle='#9d7748';c.lineWidth=3;c.strokeRect(-24,-27,48,56);line(c,[[-13,-27],[-13,28]],'#b49660',2);for(let i=0;i<3;i++){line(c,[[-5,-10+i*12],[16,-10+i*12]],'#89a367',2);text(c,'✓',-7,-10+i*12,9,C.green);}c.restore();}
function reviewPose(elapsed,weather){
 const e=Math.max(0,Math.min(8800,elapsed||0)),ease=x=>x*x*(3-2*x),target=weather?278:246,y=weather?568:576;
 if(e<1900){const k=ease(e/1900);return{phase:'approach',x:444+(target-444)*k,y,frame:Math.floor(e/140)%4,mirror:false};}
 if(e<6900)return{phase:'record',x:target,y,frame:4+Math.floor((e-1900)/240)%4,mirror:false};
 const k=ease((e-6900)/1900);return{phase:'leave',x:target+(444-target)*k,y,frame:Math.floor((e-6900)/140)%4,mirror:true};
}
function animatedReview(c,v,images,t,fix,weather){
 const pose=reviewPose(v.animationElapsed,weather),checking=pose.phase==='record',atlas=images['lin-review-cycle-v20'];
 if(checking&&!weather){c.strokeStyle='#e6a53e';c.lineWidth=2;c.beginPath();c.ellipse(69,454,24+Math.sin(t*.004)*2,20*fix,0,0,Math.PI*2);c.stroke();}
 if(atlas){const sw=atlas.width/4,sh=atlas.height/2,size=170;ellipse(c,pose.x,pose.y,23,3.2*fix,'#44513135');c.save();c.translate(pose.x,pose.y);if(pose.mirror)c.scale(-1,1);c.drawImage(atlas,pose.frame%4*sw,Math.floor(pose.frame/4)*sh,sw,sh,-size/2,-size*432/448*fix,size,size*fix);c.restore();}
 else portraitActor(c,images.lin,pose.x,pose.y,150,fix,0);
 if(!weather){fieldPanel(c,67,145,266,27,'#fff8dfe8');text(c,checking?'逐项核对：A可采，B观察，C核查':pose.phase==='approach'?'林老师沿草地走近核对':'复核结果已记好，林老师离开检查位置',200,159,11,C.green);}
}
function sortingBasket(c,images,x,sample,fix){
 const pileFruit=(dx,y,r,color)=>{c.save();c.translate(x+dx,y);c.scale(1,fix);ellipse(c,0,0,r,r*.93,color);ellipse(c,-r*.26,-r*.32,r*.17,r*.09,'#ffe4a0');line(c,[[0,-r*.85],[1,-r*1.03]],'#6e8748',1.7);leaf(c,r*.18,-r*.91,r*.25,r*.3,.7,'#789b4e');c.restore();};
 // Back row, recorded sample, front row, then the basket's front lip.
 pileFruit(-29,443,14,'#ee9b32');pileFruit(-2,438,16,'#f3ad3d');pileFruit(28,443,15,'#eda032');
 if(sample){sampleSprite(c,images,sample,x,433,49,fix);text(c,sample,x,439,10,C.paper);}
 pileFruit(-29,456,15,'#f6b244');pileFruit(29,456,15,'#f1a137');pileFruit(0,465,13,'#efa037');
 const bg=images['sorting-v5'];
 if(bg){c.save();c.beginPath();c.moveTo(x-64,453);c.bezierCurveTo(x-42,474,x+42,474,x+64,453);c.lineTo(x+66,537);c.lineTo(x-66,537);c.closePath();c.clip();c.drawImage(bg,0,0,400,720);c.restore();}
}
function drawField(c,v,images,t,fix){const p=v.p||{},f=p.found||[],scene=v.studyScene;
  if(scene==='sorting'){
    const items=v.fruits||[{id:'A',x:18,y:45,sorted:true},{id:'B',x:50,y:45,sorted:true},{id:'C',x:82,y:45,sorted:true}];
    items.forEach((item,i)=>sortingBasket(c,images,[69,200,331][i],item.sorted?item.id:null,fix));
    ['可采收','需观察','待核查'].forEach((label,i)=>{
      const x=[69,200,331][i];c.save();c.beginPath();c.rect(x-22,487,44,21);c.clip();
      c.fillStyle=C.green;c.font='600 10px "Microsoft YaHei","PingFang SC",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x,498,40);c.restore();
    });
    for(const item of items){if(!item.sorted){const ghost=v.dragGhost&&v.dragGhost.id==='fruit-'+item.id?v.dragGhost:null;sampleSprite(c,images,item.id,ghost?ghost.x*4:item.x*4,ghost?ghost.y*7.2:item.y*7.2,91,fix);fieldPanel(c,item.x*4-19,356,38,22,'#fff8df');text(c,item.id,item.x*4,367,13,C.green);}}
    
    if(v.kind==='evidence'){fieldPanel(c,113,382,174,20,'#fff8dfdf');text(c,'已记录 '+(p.sorted||[]).length+' / 3 份样本',200,392,11,C.green);}
    if(v.kind==='handover'){observationNotebook(c,200,335,1.05);fieldPanel(c,121,379,158,24,'#fff8df');text(c,'可采清单与异常记录',200,391,12,C.green);if(v.animation==='harvest-review')animatedReview(c,v,images,t,fix,false);}
    return;
  }
  if(scene==='weather-drain'){
    const bg=images['drain-v5'];if(bg){c.save();c.beginPath();c.moveTo(142,321);c.bezierCurveTo(190,318,263,344,238,376);c.bezierCurveTo(202,403,183,415,240,438);c.bezierCurveTo(286,450,345,449,400,473);c.lineTo(400,525);c.bezierCurveTo(292,506,225,469,174,461);c.bezierCurveTo(128,452,127,428,172,402);c.bezierCurveTo(206,383,215,349,142,328);c.closePath();c.clip();for(let y=320;y<529;y+=6){c.save();c.beginPath();c.rect(110,y,290,6);c.clip();c.drawImage(bg,Math.sin(t*.002+y*.1)*1.3,Math.cos(t*.002+y*.13)*1.2,400,720);c.restore();}c.restore();}return;
  }
  if(scene==='weather'){
    const installed=(id,x)=>{line(c,[[x,425],[x+(x<200?6:-6),146]],'#755e40',7);line(c,[[x+2,425],[x+(x<200?8:-4),146]],'#c5a069',2);line(c,[[x-12,420],[x+12,420]],'#8a714a',4);};
    if(f.includes('left'))installed('left',105);if(f.includes('right'))installed('right',299);
    if(f.includes('top')){c.save();c.fillStyle='#fff5ddc4';c.beginPath();c.moveTo(108,148);c.quadraticCurveTo(201,116,292,148);c.lineTo(315,430);c.quadraticCurveTo(204,445,85,430);c.closePath();c.fill();c.strokeStyle='#d0d7b0';c.lineWidth=2;c.stroke();for(let y=171;y<416;y+=14)for(let x=114;x<293;x+=14)ellipse(c,x,y,1,1,'#8ca78050');line(c,[[108,153],[88,429]],'#d8ddbc',2);line(c,[[292,153],[313,429]],'#d8ddbc',2);c.restore();fieldPanel(c,129,318,143,28,'#fff8df');text(c,'透气园艺布 · 不压叶',200,332,11,C.green);fieldPanel(c,232,455,154,27,'#fff8df');text(c,'沟口外露 · 保持排水',309,469,11,C.green);for(let i=0;i<4;i++){const k=(t*.00014+i*.22)%1,x=118+k*169,y=229+(i%2)*43;c.globalAlpha=Math.sin(k*Math.PI)*.6;ellipse(c,x,y,3,3,'#8fbdb5');c.globalAlpha=1;}}
    if(!v.dialogue&&!v.animation&&(v.dragItems||[]).length){fieldPanel(c,23,484,354,78,'#fff7dfe8');text(c,'防寒道具 · 拖到同名固定点',200,496,10,'#778450');for(const item of v.dragItems||[]){const ghost=v.dragGhost&&v.dragGhost.id===item.id?v.dragGhost:item;frostSupply(c,item.id,ghost.x*4,ghost.y*7.2-3,41,fix);text(c,item.label,item.x*4,554,10,C.green);}}
    if(v.animation==='frost-review')animatedReview(c,v,images,t,fix,true);return;
  }
  if(scene==='sharing'){
    const packed=(p.packed||[]).length===5;
    c.fillStyle='#fbf6e6';c.fillRect(0,0,400,720);
    ellipse(c,200,138,249,72,'#edf0d8');ellipse(c,15,183,53,86,'#d9e5ba');ellipse(c,391,159,55,92,'#e2e9c6');
    for(const x of [12,388]){line(c,[[x,346],[x,170]],'#8b9f62',3);for(let i=0;i<4;i++)leaf(c,x+(x<200?7:-7),185+i*36,10,24,x<200?-.7:.7,'#94b575');}
    // Uncropped completion artwork is the content of all five discovery pages.
    for(let i=0;i<5;i++){
      const x=[72,200,328,136,264][i],y=i<3?216:325;
      fieldPanel(c,x-56,y-45,112,101,'#e3d9b749');fieldPanel(c,x-56,y-49,112,101,'#fffdf3');
      const art=images['complete-'+(i+1)+'-v29'],iw=Math.min(102,102/fix),ih=iw*.75*fix;if(art)c.drawImage(art,x-iw/2,y-44+(76.5-ih)/2,iw,ih);
      text(c,['雨后排水','叶片与伙伴','花到果实','采收与防寒','香气和品种'][i],x,y+42,10.5,C.green);
      ellipse(c,x-43,y-38,10,10,'#f29737');text(c,String(i+1),x-43,y-38,10,'#fffdf2');
      if(packed){ellipse(c,x+44,y-38,10,10,'#648b50');text(c,'✓',x+44,y-38,11,'#fffdf0');}
    }
    // Basket handle and contents are behind the woven front, with a shared contact shadow.
    c.fillStyle='#d9cbb0';c.fillRect(0,400,400,320);c.fillStyle='#c9ad7b';c.fillRect(0,410,400,310);
    for(let i=0;i<6;i++)line(c,[[0,432+i*42],[400,432+i*42]],'#b48e5c55',1.4);
    ellipse(c,200,526,119,13,'#7f654638');
    c.beginPath();c.moveTo(127,457);c.bezierCurveTo(103,363,296,363,273,457);c.strokeStyle='#91683e';c.lineWidth=12;c.stroke();c.strokeStyle='#dbb777';c.lineWidth=6;c.stroke();
    ellipse(c,200,447,117,25,'#9c7042');ellipse(c,200,445,106,19,'#6f5637');
    for(const [x,y,r]of [[132,437,22],[175,425,26],[220,428,24],[264,441,23],[198,448,25]]){citrusWhole(c,x,y,r);}
    if(packed){for(let i=0;i<5;i++){const x=145+i*25;fieldPanel(c,x-13,406+(i%2)*7,28,40,'#fffdf0');const art=images['complete-'+(i+1)+'-v29'];if(art)c.drawImage(art,x-11,410+(i%2)*7,22,16.5);line(c,[[x-7,433+(i%2)*7],[x+7,433+(i%2)*7]],'#9eb275',2);}}
    c.fillStyle='#b88a50';c.beginPath();c.moveTo(84,449);c.quadraticCurveTo(200,472,316,449);c.lineTo(294,517);c.quadraticCurveTo(200,541,106,517);c.closePath();c.fill();
    c.save();c.beginPath();c.moveTo(84,449);c.quadraticCurveTo(200,472,316,449);c.lineTo(294,517);c.quadraticCurveTo(200,541,106,517);c.closePath();c.clip();for(let y=461;y<534;y+=10){line(c,[[80,y],[320,y]],'#dfb67a',4);line(c,[[80,y+4],[320,y+4]],'#9d7445',1);}for(let x=91;x<320;x+=17)line(c,[[x,450],[200+(x-200)*.82,535]],'#987041',2);c.restore();
    c.beginPath();c.moveTo(86,449);c.quadraticCurveTo(200,473,314,449);c.strokeStyle='#e5bd80';c.lineWidth=9;c.stroke();c.strokeStyle='#997142';c.lineWidth=1.5;c.stroke();
    fieldPanel(c,143,483,114,27,'#fff8df');text(c,packed?'五页发现 · 已装好':'丰收分享篮',200,497,11.5,C.green);
    if(packed)for(let i=0;i<4;i++){const k=(t*.0004+i*.25)%1;ellipse(c,107+i*62,421-k*22,2.5,2.5,'#fff3ba');}
    return;
  }
}

function observationPlant(c){Biology.drawPlant(c);}
function leafOutline(c){c.beginPath();c.moveTo(25,144);c.bezierCurveTo(159,160,320,238,338,451);c.bezierCurveTo(187,421,70,396,25,144);c.closePath();}
function cellDiagram(c,v,t){Biology.drawCell(c,v,t);}
function respirationScene(c,v,t){Biology.drawRespiration(c,v,t);}
function ecologyLeaf(c,v){Biology.drawSampleLeaf(c,v);}
function precisionTweezers(c,x,y,fix){c.save();c.translate(x,y);c.scale(1,fix);c.strokeStyle='#526e6b';c.lineWidth=5;c.beginPath();c.moveTo(-5,-59);c.quadraticCurveTo(-18,-36,-9,-3);c.moveTo(-5,-59);c.quadraticCurveTo(15,-37,5,-3);c.stroke();line(c,[[-5,-57],[-9,-33]],'#cedbd1',2);line(c,[[-9,-3],[-2,2]],'#829b91',3);line(c,[[5,-3],[1,2]],'#829b91',3);fieldPanel(c,-12,-58,15,13,'#c4d5ba');c.restore();}

function photosynthesisScene(c,v,t){
 const p=v.p,all=p.light&&p.water&&p.air;c.fillStyle='#fcf8e9';c.fillRect(0,0,400,720);
 ellipse(c,200,350,185,125,'#e4edcc');ellipse(c,200,350,168,107,'#78a465');ellipse(c,200,350,157,97,'#c6dc96');
 for(let i=0;i<4;i++){const x=112+i*58;for(let j=0;j<4;j++){ellipse(c,x,362-j*13,23,7,'#5d915a');ellipse(c,x,359-j*13,23,6,'#91ba70');}if(i<3)line(c,[[x+21,351],[x+36,345]],'#73a35d',4);}
 fieldPanel(c,64,178,272,30,'#fff9e8');text(c,'光给能量 · 水和二氧化碳给原料',200,193,12,C.green);
 if(p.light){ellipse(c,66,237,20,20,'#f5c452');for(let i=0;i<5;i++){const k=(t*.0003+i*.2)%1;line(c,[[74+k*70,256+k*55],[80+k*70,266+k*55]],'#edc35f',3);}}
 if(p.water)for(let i=0;i<4;i++){const k=(t*.0002+i*.25)%1;ellipse(c,48+k*84,420-k*61,3,5,'#69bccc');}
 if(p.air)for(let i=0;i<3;i++){const k=(t*.00015+i/3)%1;c.globalAlpha=Math.sin(k*Math.PI);fieldPanel(c,303-k*47,249+k*42,46,22,'#fffaf0');text(c,'CO₂',326-k*47,260+k*42,11,C.brown);c.globalAlpha=1;}
 if(all){for(let i=0;i<3;i++){const k=(t*.00016+i/3)%1,x=168+k*100,y=398-k*27;c.save();c.translate(x,y);c.rotate(k*.7);fieldPanel(c,-8,-8,16,16,'#f2c656');c.restore();}fieldPanel(c,90,461,220,30,'#f4e4b3');text(c,'制造糖，把光能储存起来',200,476,13,C.green);for(let i=0;i<2;i++){const k=(t*.00019+i*.5)%1;fieldPanel(c,289+k*18,396-k*67,35,21,'#e7f3ea');text(c,'O₂',306+k*18,406-k*67,11,C.green);}}
 else{fieldPanel(c,91,461,218,30,'#f1eddb');text(c,'还缺：'+[!p.light?'光':'',!p.water?'水':'',!p.air?'二氧化碳':''].filter(Boolean).join('、'),200,476,13,C.green);}
 text(c,'叶绿体放大示意 · 不是整片叶子',200,513,11,'#768464');
}

function drawMicroscope(c,v,images,t,fix){const p=v.p,scene=v.studyScene;
  fieldPanel(c,45,146,310,28,'#fff8dfe8');text(c,v.zoomLabel||'',200,160,13,C.green);
  if(scene==='leaf'){Biology.drawLeaf(c,v,t);return;}
  if(scene==='cell'){cellDiagram(c,v,t);return;}
  if(scene==='chloroplast'){Biology.drawChloroplast(c,v,t);return;}
  if(scene==='respiration'){respirationScene(c,v,t);return;}

}
function carriedMite(c,v,images,item,t,fix){const p=v.p;const held=p.grabbed===item.id,ghost=v.dragGhost&&v.dragGhost.id==='mite-'+item.id?v.dragGhost:null;if(!p.grabbed||!item.id||!held||p.captureStage==='delivered')return null;const x=ghost?ghost.x*4:item.x*4,y=ghost?ghost.y*7.2:item.y*7.2;
  mite(c,images,'pest',x,y,53,fix,0);precisionTweezers(c,x,y,fix);return{x,y};
}
function photoOffer(c,v,images,t,fix){const k=v.animation==='photo-offer'?Math.min(1,(v.animationElapsed||0)/1800):1,x=126+(311-126)*k,y=443+19*k;c.save();c.translate(x,y);c.rotate(-.13+.18*k);fieldPanel(c,-32,-31,63,54,'#e6dbbf');fieldPanel(c,-36,-35,63,54,'#fffdf3');const img=images['branch-before-v4'];if(img)c.drawImage(img,-32,-31,55,38);c.restore();}

function drawReproductionV14(c,v,t){
 const stage=v.reproStage||0;c.fillStyle='#fbf7e9';c.fillRect(0,0,400,720);ellipse(c,-25,349,111,180,'#e8edda');ellipse(c,423,394,116,183,'#e4ecd2');
 fieldPanel(c,37,145,326,25,'#edf0d7');text(c,stage===4?'品种观察档案 · 阳光1号桔柚':'花的结构与变化 · 简化放大示意',200,157.5,12,C.green);
 if(stage<3){Biology.drawFlower(c,stage,t,v.reproElapsed||0);return;}
 if(stage===3){
  fieldPanel(c,22,184,168,176,'#f1ead3');fieldPanel(c,210,184,168,176,'#e5edcf');text(c,'胚珠 → 种子',106,205,15,C.green);text(c,'子房 → 果实',294,205,15,C.green);
  Biology.drawOvule(c,106,271,2.8,true);text(c,'种子里的胚',106,335,12,C.brown);
  citrusSection(c,294,272,44);text(c,'包护与帮助传播种子',294,335,11,C.green);
  text(c,'“雄性败育”不能直接理解成“必然无核”',200,382,10,C.brown);
  observationNotebook(c,200,425,1);return;
 }
 fieldPanel(c,29,182,342,183,'#fffcf0');citrusWhole(c,115,253,45);
 text(c,'阳光1号桔柚',266,207,18,C.green);text(c,'红美人 × 春香桔柚',266,230,11,C.brown);
 fieldPanel(c,203,245,126,28,'#fff6de');ellipse(c,218,259,7,7,'#ef9839');text(c,'果肉脆嫩 · 易剥皮',269,259,11,C.green);
 fieldPanel(c,203,280,126,28,'#edf2dd');ellipse(c,218,294,7,7,'#7f9a55');text(c,'无核 · 坐果率高',269,294,11,C.green);
 line(c,[[51,316],[349,316]],'#e1e3c7',1);text(c,'花粉功能、种子形成、果实发育',200,333,13,C.green);text(c,'是三件要分别观察的事',200,351,13,C.green);text(c,'“雄性败育”不能直接理解成“必然无核”',200,378,10,C.brown);observationNotebook(c,197,420,1);
}

function drawReproduction(c,v,images,t,fix){drawReproductionV14(c,v,t);}
function growthRecord(c,id,x,y,fix,selected,image){
  c.save();c.translate(x,y);c.scale(1,fix);c.rotate(selected?-.04:.015);
  fieldPanel(c,-45,-54,90,108,'#9f855d38');fieldPanel(c,-44,-58,88,108,'#fffdf4');
  fieldPanel(c,-39,-52,78,68,'#e4ebd1');
  if(image)c.drawImage(image,-37,-50,74,64);
  else{line(c,[[-31,4],[28,-18]],C.brown,5);leaf(c,-20,-13,15,27,-1,C.green);if(id==='bud'){ellipse(c,5,-13,10,15,'#faf7dc');leaf(c,4,0,12,19,0,C.leaf);}if(id==='flower')flower(c,5,-14,20);if(id==='drop'){fruit(c,5,-14,10,true);for(let i=0;i<3;i++)ellipse(c,15+i*6,0+i*4,6,3,C.paper);}if(id==='fruit')fruit(c,5,-13,19,true);}
  fieldPanel(c,-37,17,74,27,'#f5efdb');text(c,{bud:'花苞出现',flower:'白花开放',drop:'花瓣落下',fruit:'幼果长大'}[id],0,30,10,C.green);
  ellipse(c,31,-46,6,6,selected?'#eaa13b':'#8fa66a');text(c,id==='bud'?'01':id==='flower'?'02':id==='drop'?'03':'04',31,-46,6,C.paper);
  if(selected){c.strokeStyle='#e6a240';c.lineWidth=2;c.beginPath();c.moveTo(-37,-60);c.lineTo(37,-60);c.quadraticCurveTo(46,-60,46,-51);c.lineTo(46,43);c.quadraticCurveTo(46,52,37,52);c.lineTo(-37,52);c.quadraticCurveTo(-46,52,-46,43);c.lineTo(-46,-51);c.quadraticCurveTo(-46,-60,-37,-60);c.stroke();}
  else{fieldPanel(c,-13,-63,26,8,'#eee3bf');}
  c.restore();
}
function drawGrowthRecords(c,v,images,t,fix){
  c.fillStyle=C.cream;c.fillRect(0,0,400,720);ellipse(c,35,330,130,170,'#e1e8bd');ellipse(c,375,440,135,160,'#d9e5b6');
  fieldPanel(c,25,142,350,42,'#edf1db');text(c,'成长记录册 · 花朵到幼果',200,157,15,C.green);text(c,'拖动四张照片，排好时间顺序',200,174,10,'#718361');
  line(c,[[49,414],[351,414]],'#d5c18c',4);
  for(let i=0;i<4;i++){const x=50+i*100;fieldPanel(c,x-46,348,92,112,'#b69a6755');fieldPanel(c,x-44,345,88,111,'#fffdf4');fieldPanel(c,x-39,350,78,72,'#e9edd8');ellipse(c,x,414,10,10,'#d2b66e');ellipse(c,x,414,4,4,C.paper);text(c,String(i+1).padStart(2,'0'),x,473,12,C.green);if(i<3)text(c,'›',x+50,414,17,C.green);}
  const items=v.dragItems||[];for(const item of items){const ghost=v.dragGhost&&v.dragGhost.id===item.id?v.dragGhost:item;growthRecord(c,item.id.replace('growth-',''),ghost.x*4,ghost.y*7.2,fix,item.selected,images[item.id+'-v14']);}
  text(c,'花萼留在外侧 · 子房逐渐膨大',200,524,11,C.green);
}

function drawStudy(c,v,images,t,fix){
  const p=v.p||{},scene=v.studyScene,all=p.light&&p.water&&p.air;
  if(v.dialogue&&v.current===3&&v.kind==='track'&&v.dialogue.text.includes('裂果')){
    const illustration=images['crack-v14'];if(illustration){
      c.fillStyle=C.cream;c.fillRect(0,0,400,720);ellipse(c,0,350,116,184,'#e6edcd');ellipse(c,400,440,108,176,'#e1e9c6');
      // Fit the branch and both fruits with equal on-screen X/Y scaling.
      // The portrait canvas stretches its world coordinates, so compensate with fix.
      const sourceY=illustration.height*.177,sourceH=illustration.height*.552,ratio=sourceH/illustration.width;
      const dw=Math.min(360,265/(ratio*fix)),dh=dw*ratio*fix;
      c.save();fieldPanel(c,20,193,360,265,'#e5edcd');c.clip();
      c.drawImage(illustration,0,sourceY,illustration.width,sourceH,200-dw/2,193+(265-dh)/2,dw,dh);c.restore();
      fieldPanel(c,39,153,322,32,'#fffaf0');text(c,'果实还在树上，果皮却裂开了',200,169,14,C.green);return;
    }
    c.fillStyle=C.cream;c.fillRect(0,0,400,720);ellipse(c,20,400,150,210,'#dbe6bc');ellipse(c,400,440,130,190,'#dbe6bc');
    line(c,[[83,222],[317,243]],C.brown,16);leaf(c,124,228,26,67,-.7,C.green);leaf(c,291,248,26,67,.8,C.green);
    line(c,[[200,236],[200,310]],'#77954a',7);c.save();c.translate(200,365);c.scale(1,fix);fruit(c,0,0,94,false);
    c.fillStyle='#ffe4a2';c.beginPath();c.moveTo(2,-87);c.lineTo(-20,-54);c.lineTo(9,-25);c.lineTo(-16,12);c.lineTo(10,55);c.lineTo(-4,85);c.lineTo(23,54);c.lineTo(3,11);c.lineTo(29,-25);c.lineTo(-1,-55);c.closePath();c.fill();c.restore();
    fieldPanel(c,45,165,310,34,'#fffdf0');text(c,'还没采下，果皮先裂开了',200,182,15,C.green);return;
  }
  if(scene==='reproduction'){drawReproduction(c,v,images,t,fix);return;}
  if(scene==='growth-records'){drawGrowthRecords(c,v,images,t,fix);return;}
  if(scene==='room'||scene==='plant'){
    const bg=images['room-back-v6'],pose=Biology.cameraPose(scene,v.studyCamera,v.studyCameraElapsed,v.reducedMotion);
    c.save();c.translate(pose.x,pose.y);c.scale(pose.scale,pose.scale);
    if(bg)c.drawImage(bg,0,0,400,720);
    if(v.kind==='light'&&!p.light)roomCurtain(c);observationPlant(c,images,false,t);c.restore();
    if(!v.dialogue){portraitActor(c,images.yangguang,59,542,125,fix,t);portraitActor(c,images.xiaoya,339,542,92,fix,t);}return;
  }
  if(scene==='cottage'){if(!v.dialogue){portraitActor(c,images.yangguang,66,495,143,fix,t);portraitActor(c,images.lin,199,495,149,fix,t);portraitActor(c,images.xiaoya,333,495,105,fix,t);}return;}
  if(['leaf','cell','chloroplast','respiration'].includes(scene)){drawMicroscope(c,v,images,t,fix);return;}
  if(scene==='specimens'||scene==='defense'){
    ecologyLeaf(c,v);
    for(let i=0;i<16;i++)ellipse(c,93+(i*31)%210,277+(i*19)%111,2.4,2.4,'#d7cc83');
    const list=(v.spots||[]).filter(x=>x.type),elapsed=v.animationElapsed||0;
    for(const item of list){const phase=t*.0014+item.x,heading=Math.atan2(5*Math.cos(phase),-8*Math.sin(phase))+Math.PI/2;let x=item.x*4+Math.cos(phase)*8,y=item.y*7.2+Math.sin(phase)*5;
      const acted=(p.handled||[]).includes(item.id||item.value),animating=v.animation==='tool'&&p.animTarget===item.value;
      if(item.type==='pest'&&acted)continue;
      if(carriedMite(c,v,images,item,t,fix))continue;
      if(animating&&p.captureStage==='delivered'){mite(c,images,'pest',352,470,25,fix,0);continue;}
      if(animating&&p.animTool==='tweezers'){const k=Math.max(0,Math.min(1,(elapsed-250)/900));x+=(352-x)*k;y+=(470-y)*k;}
      mite(c,images,item.type,x,y,scene==='specimens'?67:53,fix,t,heading);
      if(item.selected&&!acted){c.strokeStyle='#fff5c5';c.lineWidth=2;c.setLineDash([4,5]);c.beginPath();c.ellipse(x,y,35,33*fix,0,0,Math.PI*2);c.stroke();c.setLineDash([]);}
      if(item.type==='ally'&&(acted||animating&&p.animTool==='shield'))shield(c,x+22,y-22,animating?Math.min(1,elapsed/650):1);
      if(item.type==='unknown'&&acted){text(c,'✓',x+23,y-20,15,C.green);}
      if(animating&&p.animTool==='tweezers')precisionTweezers(c,x,y,fix);
      if(animating&&p.animTool==='camera'){const pulse=Math.exp(-Math.pow((elapsed-140)/80,2))*.65+Math.exp(-Math.pow((elapsed-400)/65,2))*.32;c.globalAlpha=pulse;c.fillStyle='#fffdf0';c.fillRect(0,183,400,321);c.globalAlpha=1;c.strokeStyle='#fff7d7';c.lineWidth=3;c.strokeRect(x-37,y-29*fix,74,58*fix);text(c,'咔嚓 · 已记录',x,y+48*fix,11,'#fff8df');}
    }
    if(scene==='defense'){ellipse(c,352,502,35,5,'#60714e22');fieldPanel(c,318,438,67,58,'#a3b99c');fieldPanel(c,322,441,59,49,'#e7f0db');fieldPanel(c,324,444,55,21,'#f8fbef');line(c,[[321,444],[382,444]],'#6f9075',3);for(let i=0;i<5;i++)ellipse(c,332+i*10,439,1,1,'#658771');fieldPanel(c,327,478,50,16,'#fff9df');text(c,'观察盒',352,486,9,C.green);if((p.handled||[]).some(x=>['a','b','d','e'].includes(x)))mite(c,images,'pest',352,470,25,fix,0);}
    return;
  }
  if(scene==='anatomy'){
    c.strokeStyle='#efaa40';c.lineWidth=3;c.beginPath();c.ellipse(199,324,43+Math.sin(t*.003)*2,45,0,0,Math.PI*2);c.stroke();line(c,[[232,312],[297,282]],'#8eac62',3);ellipse(c,326,274,41,18,'#fff6da');text(c,'子房',326,274,18,C.green);line(c,[[162,363],[110,394]],'#8eac62',3);ellipse(c,94,398,65,18,'#fff6da');text(c,'花萼',94,398,15,C.green);text(c,'花萼在外侧，托住中间的子房',194,157,11,'#69874c');line(c,[[199,249],[270,213]],'#8eac62',2);fieldPanel(c,268,195,84,24,'#fff8df');text(c,'花柱',310,207,12,C.green);return;
  }
  if(scene==='branches'){
    if(v.kind==='compare'&&v.dialogue&&v.dialogue.who==='yangguang'&&!v.dialogue.text.startsWith('我们知道花谢后可能结出果实')){portraitActor(c,images.yangguang,66,527,138,fix,t);if(v.photoOffer)photoOffer(c,v,images,t,fix);}
    if(v.kind==='track'){fruit(c,105,201,16,true);}
    if(v.kind==='order'){const labels={bud:'花苞',flower:'开花',drop:'花落',fruit:'幼果'};for(let i=0;i<4;i++){const id=(p.chosen||[])[i],x=18+i*95;c.fillStyle=id?'#fff8e7':'#fff8e788';c.fillRect(x,397,80,81);if(id==='bud')ellipse(c,x+40,424,10,14,C.leaf);if(id==='flower')flower(c,x+40,423,17);if(id==='drop'){fruit(c,x+40,423,9,true);ellipse(c,x+55,432,7,3,C.paper);}if(id==='fruit')fruit(c,x+40,423,15,true);text(c,id?(i+1)+' '+labels[id]:String(i+1),x+40,461,11,C.green);}}
    if(!v.dialogue&&v.kind!=='order'){portraitActor(c,images.yangguang,57,527,121,fix,t);portraitActor(c,images.xiaoya,151,527,90,fix,t);}return;
  }
}
function roomCurtain(c){c.fillStyle='#7b9862';c.fillRect(8,82,183,203);for(let i=0;i<7;i++){c.fillStyle=i%2?'#668454':'#94ad76';c.fillRect(12+i*25,84,14,197);}line(c,[[8,80],[194,80]],'#936b41',6);}
function leafMask(c){c.beginPath();c.moveTo(0,213);c.bezierCurveTo(135,174,321,227,385,344);c.bezierCurveTo(429,443,343,497,252,467);c.bezierCurveTo(101,431,-3,358,0,294);c.closePath();}
function mite(c,images,type,x,y,size,fix,t,heading){Biology.drawMite(c,type,x,y,size,fix,t,heading);}
function shield(c,x,y,scale){c.save();c.translate(x,y);c.scale(scale,scale);c.fillStyle='#fff6dc';c.strokeStyle='#4e7d54';c.lineWidth=3;c.beginPath();c.moveTo(0,-15);c.lineTo(15,-9);c.lineTo(13,7);c.quadraticCurveTo(10,17,0,21);c.quadraticCurveTo(-10,17,-13,7);c.lineTo(-15,-9);c.closePath();c.fill();c.stroke();line(c,[[-7,2],[-1,8],[8,-3]],'#4e7d54',4);c.restore();}
function openingBasket(c,x,y,scale,card){
 c.save();c.translate(x,y);c.scale(scale,scale);ellipse(c,0,61,75,10,'#59462b30');
 c.strokeStyle='#93643e';c.lineWidth=8;c.beginPath();c.ellipse(0,-6,54,46,0,Math.PI,Math.PI*2);c.stroke();
 c.fillStyle='#bd8a50';c.beginPath();c.moveTo(-76,-6);c.lineTo(76,-6);c.lineTo(60,57);c.quadraticCurveTo(0,71,-60,57);c.closePath();c.fill();
 for(let i=0;i<7;i++)line(c,[[-63,-1+i*9],[64,-1+i*9]],'#dbb476',3);for(let i=0;i<9;i++)line(c,[[-62+i*16,-4],[-51+i*13,59]],'#9d6d3e',2);
 line(c,[[-78,-6],[78,-6]],'#edce92',9);if(card){fieldPanel(c,-25,-28,50,45,'#fff9e8');fruit(c,0,-11,10,false);text(c,'给林老师',0,9,8,C.green);}c.restore();
}
function openingTag(c,x,y,name,scale){c.save();c.translate(x,y);c.scale(scale,scale);line(c,[[0,-37],[0,-22]],'#b18d4d',2);fieldPanel(c,-47,-23,94,48,'#fff9e5');c.strokeStyle='#8ca161';c.lineWidth=2;c.strokeRect(-43,-19,86,40);leaf(c,-29,-1,8,15,-.4,C.green);text(c,Array.from(name).slice(0,8).join(''),8,0,11,C.green);c.restore();}
function openingGiftCard(c,x,y,scale){c.save();c.translate(x,y);c.scale(scale,scale);fieldPanel(c,-39,-44,78,88,'#fffaf0');c.strokeStyle='#e5b86e';c.lineWidth=2;c.strokeRect(-34,-39,68,78);fruit(c,0,-15,15,false);text(c,'送给林老师',0,12,10,C.green);text(c,'今年换我送你',0,29,8,C.brown);c.restore();}
function giftCardPose(o,elapsed,ghost){
 const ease=x=>x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k;
 const start=o.giftFrom?{x:o.giftFrom.x*4,y:o.giftFrom.y*6}:{x:232,y:294};
 if(o.done||o.giftStage==='placed')return{x:210,y:374,angle:-.12,scale:.88,clip:true};
 if(o.giftStage!=='moving')return{x:ghost?ghost.x:232,y:ghost?ghost.y:294,angle:.34,scale:1,clip:false};
 const k=Math.max(0,Math.min(1,(elapsed||0)/1400));
 if(k<.18)return{x:start.x,y:start.y-14*ease(k/.18),angle:.34*(1-ease(k/.18)),scale:1,clip:false};
 if(k<.72){const u=ease((k-.18)/.54);return{x:mix(start.x,210,u),y:mix(start.y-14,342,u)-Math.sin(u*Math.PI)*8,angle:mix(0,-.12,u),scale:1,clip:false};}
 const u=ease(Math.min(1,(k-.72)/.22));return{x:210,y:mix(342,374,u)+(k>.94?Math.sin((k-.94)/.06*Math.PI)*1.2:0),angle:-.12,scale:mix(1,.88,u),clip:true};
}
function drawGiftCard(c,pose){
 c.save();if(pose.clip||(pose.x>145&&pose.x<275&&pose.y>356)){c.beginPath();c.rect(125,200,170,178);c.clip();}
 c.translate(pose.x,pose.y);c.rotate(pose.angle);c.scale(pose.scale,pose.scale);
 c.shadowColor='#795e382b';c.shadowBlur=3;c.shadowOffsetY=2;fieldPanel(c,-21,-14.5,42,29,'#fff9e8');c.shadowColor='transparent';
 c.strokeStyle='#d7c59c';c.lineWidth=.65;c.strokeRect(-20,-13.5,40,27);leaf(c,-3,0,5,12,-.5,C.green);leaf(c,3,0,5,12,.8,C.leaf);c.restore();
}
function memoryPhoto(c,images,id,x,y,width,height){
 c.save();c.beginPath();c.rect(x,y,width,height);c.clip();c.translate(x,y);c.scale(width/300,height/210);
 c.fillStyle='#d9e5b9';c.fillRect(0,0,300,210);ellipse(c,260,30,24,24,'#f6d16e');c.fillStyle='#c0d299';c.beginPath();c.moveTo(0,105);c.quadraticCurveTo(130,45,300,104);c.lineTo(300,210);c.lineTo(0,210);c.fill();tree(c,24,137,.48,'fruit');tree(c,280,137,.48,'fruit');
 if(id!==2){
  for(let i=0;i<3;i++){const px=38+i*100;ellipse(c,px,106,12,14,['#edc59e','#d9ad8d','#efceb0'][i]);fieldPanel(c,px-15,119,30,47,['#90aa70','#b5bd81','#d5b47d'][i]);}
  portraitActor(c,images.yangguang,78,184,83,1,0);portraitActor(c,images.lin,231,185,94,1,0);portraitActor(c,images.xiaoya,150,185,63,1,0);
  fieldPanel(c,26,140,247,38,'#b9854b');line(c,[[47,179],[47,204]],'#89613c',5);line(c,[[253,179],[253,204]],'#89613c',5);
  for(let i=0;i<6;i++)fruit(c,58+i*35,145+(i%2)*7,10,false);
  if(id===0){fieldPanel(c,157,119,53,31,'#fff6df');text(c,'观察记录',183,136,9,C.green);}else{fieldPanel(c,114,44,80,26,'#fff6df');text(c,'丰收分享会',154,58,10,C.green);}
 }else{portraitActor(c,images.yangguang,49,190,103,1,0);portraitActor(c,images.lin,215,193,128,1,0);portraitActor(c,images.xiaoya,126,191,84,1,0);openingBasket(c,143,166,.4,true);}
 c.restore();
}
// Six storyboard sets: the camera, props and cast follow the original opening script.
function openingLandscape(c,t,warm){
 c.fillStyle=warm?'#f8edce':'#e8f1df';c.fillRect(0,0,400,720);
 c.fillStyle='#f9f6e3';c.fillRect(0,0,400,220);ellipse(c,331,180,28,28,'#f4d687');
 for(let i=0;i<3;i++){const x=35+i*142+Math.sin(t*.0001+i)*3;ellipse(c,x,171+i%2*18,26,7,'#fffdf2');}
 c.fillStyle='#b9cbb3';c.beginPath();c.moveTo(0,257);c.lineTo(64,190);c.lineTo(119,231);c.lineTo(204,168);c.lineTo(278,235);c.lineTo(340,191);c.lineTo(400,248);c.lineTo(400,350);c.lineTo(0,350);c.fill();
 c.fillStyle='#fffcf0';c.beginPath();c.moveTo(171,194);c.lineTo(204,168);c.lineTo(241,201);c.lineTo(211,190);c.lineTo(202,198);c.lineTo(193,187);c.fill();
 c.fillStyle='#cad5a4';c.beginPath();c.moveTo(0,279);c.bezierCurveTo(111,211,241,275,400,236);c.lineTo(400,720);c.lineTo(0,720);c.fill();
 c.fillStyle='#dce2b6';c.beginPath();c.moveTo(0,352);c.bezierCurveTo(132,285,299,343,400,310);c.lineTo(400,720);c.lineTo(0,720);c.fill();
 c.fillStyle='#efdfb6';c.beginPath();c.moveTo(194,279);c.bezierCurveTo(144,339,200,370,315,520);c.lineTo(67,520);c.bezierCurveTo(138,426,104,334,183,279);c.fill();
 for(const [x,y,s]of [[17,352,.6],[367,331,.49],[-4,460,.85],[414,450,.9]])tree(c,x,y,s,'fruit');
 for(let i=0;i<10;i++){const x=(i*73+21)%400,y=470+(i%3)*20;leaf(c,x,y,5,13,i,C.leaf);if(i%3===0)flower(c,x+8,y-2,3);}
}
function openingFence(c,x,y,width){for(let i=0;i<=width;i+=19)line(c,[[x+i,y],[x+i,y+68]],'#c7a271',9);line(c,[[x-5,y+20],[x+width+5,y+20]],'#dfc08a',8);line(c,[[x-5,y+49],[x+width+5,y+49]],'#dfc08a',7);}
function openingActor(c,images,id,x,y,h,fix,t,v){const speaking=v.dialogue&&v.dialogue.who===id;portraitActor(c,images[speaking?v.dialoguePortrait:id]||images[id],x,y,h,fix,t);}
function openingCloth(c,x,y,angle){c.save();c.translate(x,y);c.rotate(angle);c.fillStyle='#fff9e7';c.beginPath();c.moveTo(-38,-22);c.quadraticCurveTo(0,-13,38,-24);c.lineTo(31,23);c.quadraticCurveTo(0,13,-34,25);c.closePath();c.fill();line(c,[[-27,-12],[-24,15],[23,14],[27,-14]],'#b0c396',1.5);leaf(c,0,1,12,23,.7,C.leaf);c.restore();}
function drawOpening(c,v,images,t,fix){
 const o=v.opening;if(!o)return;
 const art=images[o.id==='secret'?'opening-secret-base-v11':'opening-'+o.id+'-flat'];if(art){
  const aspect=400*fix/(720*.74),sourceAspect=art.width/art.height,anchor=o.id==='album'?0:['tree','secret','memories'].includes(o.id)?.65:.25;
  let sx=0,sy=0,sw=art.width,sh=art.height;
  if(sourceAspect>aspect){sw=sh*aspect;sx=(art.width-sw)/2;}else{sh=sw/aspect;sy=(art.height-sh)*anchor;}
  c.fillStyle='#fff8e6';c.fillRect(0,0,400,720);c.drawImage(art,sx,sy,sw,sh,0,0,400,720*.74);
  // Overlay authored photographs and dynamic names in the illustration's source coordinates.
  c.save();c.beginPath();c.rect(0,0,400,720*.74);c.clip();
  c.translate(-sx/sw*400,-sy/sh*720*.74);c.scale(art.width/sw,art.height/sh*720*.74/600);
  if(o.id==='memories'){
   const positions=[[8,47,37],[60,42,28],[60,59.5,28]];
   positions.forEach(([x,y,w],id)=>{
    const photo=images['opening-photo-'+id+'-flat'];if(!photo)return;
    const px=x*4,py=y*6,pw=w*4,ph=pw*.75;
    c.save();c.shadowColor='#6b4f342b';c.shadowBlur=5;c.shadowOffsetY=3;fieldPanel(c,px-4,py-4,pw+8,ph+20,'#fffcf1');c.restore();
    c.drawImage(photo,px,py,pw,ph);text(c,['一起准备','围坐在长桌旁','第一份分享'][id],px+pw/2,py+ph+9,8,C.green);
    if(o.photos.includes(id)){ellipse(c,px+pw-4,py+6,7,7,'#52784e');text(c,'✓',px+pw-4,py+6,9,'#fff9df');}
   });
  }
  if(o.id==='tree'&&o.done){
   const name=v.name||'小管家';text(c,name,310,233,Math.min(16,125/Math.max(2,Array.from(name).length)),C.green);text(c,'一起记录这一季的成长',310,252,6,'#8f946d');
  }
  if(o.id==='secret'){
   const ghost=v.dragGhost&&v.dragGhost.id==='opening-gift'?{x:(v.dragGhost.x/100*sw+sx)/art.width*400,y:(v.dragGhost.y/74*sh+sy)/art.height*600}:null;
   drawGiftCard(c,giftCardPose(o,v.animationElapsed,ghost));
  }
  c.restore();
  if(o.id==='memories'&&o.photoOpen){
   c.fillStyle='#304633cc';c.fillRect(0,79,400,720*.74-79);
   const photo=images['opening-photo-'+o.photo+'-flat'];
   if(photo){const ph=Math.min(356*.75*fix,320),pw=ph/(.75*fix),left=(400-pw)/2,top=105;fieldPanel(c,left-7,top-7,pw+14,ph+42,'#fffaf0');c.drawImage(photo,left,top,pw,ph);text(c,o.photoCaption,200,top+ph+18,10,C.green);}
  }
  return;
 }
 const phase={gate:0,basket:1,cloth:1,teacher:2,album:3,memories:3,tree:4,secret:5}[o.id];openingLandscape(c,t,phase>=3);const actor=(id,x,y,h)=>openingActor(c,images,id,x,y,h*Math.min(1,1/fix),fix,t,v);
 if(phase===0){
  // Wide entrance: invitation in the foreground, guide beside the openable gate.
  openingFence(c,-8,365,76);openingFence(c,318,365,95);
  line(c,[[106,453],[106,222]],'#9c794b',15);line(c,[[303,453],[303,222]],'#9c794b',15);
  c.strokeStyle='#c5a16c';c.lineWidth=18;c.beginPath();c.moveTo(106,240);c.bezierCurveTo(107,174,299,174,303,240);c.stroke();
  fieldPanel(c,128,213,154,39,'#fff8df');text(c,'果园观察小队',205,232,15,C.green);leaf(c,142,231,8,15,.8,C.leaf);
  openingFence(c,132,335,143);line(c,[[137,389],[267,345]],'#b38b54',5);ellipse(c,254,371,4,4,'#f4d996');
  actor('yangguang',89,499,170);
  c.save();c.translate(304,454);c.rotate(.12);fieldPanel(c,-50,-29,100,65,'#fff9e9');line(c,[[-42,-20],[0,6],[42,-20]],'#dac396',2);fieldPanel(c,-26,-41,57,42,'#fffdf1');text(c,'新队员邀请函',3,-22,8,C.green);fruit(c,2,-6,6,false);c.restore();
 }else if(phase===1){
  // A close view at the threshold: the cloth flies above the oversized empty basket.
  openingFence(c,-5,300,75);line(c,[[344,452],[344,217]],'#bc9863',16);fieldPanel(c,306,220,76,37,'#fff5d8');text(c,'欢迎来到果园',344,239,9,C.green);
  ellipse(c,264,475,92,12,'#7d815228');actor('yangguang',76,495,161);actor('xiaoya',274,430,139);openingBasket(c,263,424,1.29,false);
  if(!o.done){const fly=!v.dialogue||o.talk>=2;openingCloth(c,fly?248+Math.sin(t*.0015)*8:265,fly?253+Math.sin(t*.002)*6:422,fly?-.2+Math.sin(t*.001)*.12:0);if(fly){c.setLineDash([3,7]);c.strokeStyle='#fff7dc';c.lineWidth=2;c.beginPath();c.arc(250,294,40,.15,1.8);c.stroke();c.setLineDash([]);}}
  else openingCloth(c,267,432,.03);
 }else if(phase===2){
  // Record pavilion: roof, photographs, working table and the agronomist's notebook.
  fieldPanel(c,54,225,295,207,'#e7d8ad');line(c,[[58,239],[58,455]],'#ab8150',12);line(c,[[347,239],[347,455]],'#ab8150',12);
  c.fillStyle='#6a8753';c.beginPath();c.moveTo(24,241);c.lineTo(86,190);c.lineTo(319,190);c.lineTo(377,241);c.closePath();c.fill();line(c,[[30,241],[372,241]],'#4f7148',7);
  fieldPanel(c,152,210,104,29,'#fff6dd');text(c,'果园记录亭',204,225,12,C.green);
  for(let i=0;i<3;i++){const x=82+i*91;fieldPanel(c,x,259,72,63,'#fffdf0');memoryPhoto(c,images,i,x+4,263,64,43);text(c,['一起准备','分享收成','第一份礼物'][i],x+36,314,6,C.green);}
  fieldPanel(c,124,347,169,14,'#ad7f4c');line(c,[[139,361],[139,424]],'#947044',7);line(c,[[275,361],[275,424]],'#947044',7);
  c.save();c.translate(242,338);c.rotate(-.12);fieldPanel(c,-29,-19,58,32,'#638257');line(c,[[0,-17],[0,11]],'#ebd7a4',2);leaf(c,13,-3,7,11,.7,'#d9dfba');c.restore();
  actor('yangguang',64,498,143);actor('xiaoya',155,498,100);actor('lin',321,498,176);
 }else if(phase===3){
  // Three separate photographs on an open album, then a full photograph close-up.
  c.fillStyle='#dec8a0';c.fillRect(0,198,400,330);for(let i=0;i<7;i++)line(c,[[0,225+i*45],[400,222+i*45]],'#bc9a6c35',2);
  c.save();c.translate(200,337);c.rotate(-.025);ellipse(c,0,42,178,88,'#6b523d22');fieldPanel(c,-179,-112,358,220,'#9d774c');fieldPanel(c,-173,-119,346,212,'#fff7e0');line(c,[[0,-114],[0,87]],'#e2cba3',2);
  for(let i=0;i<3;i++){const x=-166+i*120,y=-78+i%2*20;c.save();c.translate(x,y);c.rotate((i-1)*.055);fieldPanel(c,0,0,102,108,'#fffdf6');memoryPhoto(c,images,i,5,6,92,65);text(c,['一起准备','围坐长桌','第一份分享'][i],51,90,9,C.green);if(o.photos.includes(i)){ellipse(c,85,13,9,9,'#6d8e57');text(c,'✓',85,13,11,'#fff9df');}c.restore();}
  c.restore();text(c,'丰收分享会 · 往年相册',200,204,12,'#806447');
  if(o.photoOpen){c.fillStyle='#304633e8';c.fillRect(0,153,400,371);c.save();c.translate(200,327);c.rotate(-.025);fieldPanel(c,-174,-140,348,288,'#fffaf0');memoryPhoto(c,images,o.photo,-164,-130,328,225);text(c,o.photoTitle,0,115,16,C.green);text(c,o.photoCaption,0,137,9,C.brown);c.restore();}
 }else if(phase===4){
  // An actual observation tree, with a low, reachable name-tag post.
  tree(c,242,432,1.3,'bare');flower(c,204,286,7);flower(c,275,305,6);ellipse(c,240,438,63,12,'#a2b7744d');
  line(c,[[276,407],[276,314]],'#a9824c',8);openingTag(c,276,346,o.done?v.name:'观察树',1.04);
  actor('yangguang',57,498,137);actor('xiaoya',137,497,92);actor('lin',349,497,146);
  if(!o.done){const ghost=v.dragGhost&&v.dragGhost.id==='opening-tag'?v.dragGhost:null;openingTag(c,ghost?ghost.x*4:92,ghost?ghost.y*7.2:302,v.name,1.04);}
  else{for(let i=0;i<5;i++){const a=i*1.25+t*.0005;leaf(c,276+Math.cos(a)*51,346+Math.sin(a)*37,3,7,a,'#d9af4c');}}
 }else if(phase===5){
  // Intimate secret, then a visible wet patch leading directly to chapter one.
  tree(c,348,350,.83,'bare');ellipse(c,220,472,127,19,'#b9c68b66');actor('yangguang',61,495,154);actor('xiaoya',193,490,134);openingBasket(c,290,381,1.03,o.done);
  if(!o.done){const ghost=v.dragGhost&&v.dragGhost.id==='opening-gift'?v.dragGhost:null;openingGiftCard(c,ghost?ghost.x*4:112,ghost?ghost.y*7.2:270,1);}
  if(o.done&&o.talk>=1){ellipse(c,265,477,61,10,'#94c6c4');for(let i=0;i<5;i++)ellipse(c,228+i*14,476+Math.sin(t*.001+i)*2,7,1,'#edf9e1');}
  if(o.done&&o.talk>=4)actor('lin',356,331,96);
 }
 // Foreground leaves frame the stage without covering interactive props.
 for(const [x,r]of [[-3,.5],[399,-.5]]){leaf(c,x,522,26,66,r,'#79975b');leaf(c,x+15,541,18,44,-r,'#97af70');}
}

// Chapter five is drawn as a live specimen, so its hit targets and moving glands
// share the same coordinates rather than sitting over a static background image.
function peelRibbon(c,bend,time){
 const lift=bend*27;
 const outline=()=>{c.beginPath();c.moveTo(-148,-23-lift);c.bezierCurveTo(-81,-69,54,-65,148,-18-lift);c.lineTo(143,41-lift);c.bezierCurveTo(52,81,-67,68,-144,38-lift);c.closePath();};
 outline();c.fillStyle='#efb65f';c.fill();c.strokeStyle='#ba743b';c.lineWidth=2;c.stroke();
 c.beginPath();c.moveTo(-148,-23-lift);c.bezierCurveTo(-81,-69,54,-65,148,-18-lift);c.lineTo(146,10-lift);c.bezierCurveTo(57,-18,-72,-17,-147,5-lift);c.closePath();c.fillStyle='#f59d36';c.fill();
 c.save();outline();c.clip();
 for(let i=0;i<52;i++){const x=-138+(i*43)%278,y=-56+(i*17)%42;ellipse(c,x,y,2.4,1.5,i%3?'#e48a2d':'#ffd476');}
 c.beginPath();c.moveTo(-147,5-lift);c.bezierCurveTo(-65,-18,61,-15,146,10-lift);c.lineTo(143,35-lift);c.bezierCurveTo(52,68,-67,60,-144,32-lift);c.closePath();c.fillStyle='#fff2ce';c.fill();
 for(let i=0;i<26;i++){const x=-134+(i*39)%268,y=12+(i*13)%35;ellipse(c,x,y,6+(i%3),3.5,i%2?'#efdca5':'#f9e9bf');}
 for(const [x,y,r]of [[-98,-21,14],[-37,-31,18],[39,-29,21],[106,-14,13]]){
  ellipse(c,x,y,r+3,r*.78+3,'#ffe9a1');ellipse(c,x,y,r,r*.78,'#c67e2a');
  ellipse(c,x-r*.28,y+2,r*.41,r*.37,'#f6bf45');ellipse(c,x+r*.31,y-1,r*.38,r*.4,'#ffd96b');ellipse(c,x-r*.1,y-r*.25,r*.15,r*.09,'#fff4bb');
 }
 c.restore();
 if(bend>.12)for(let i=0;i<6;i++){
  const phase=((time/1800+i*.17)%1),rise=phase*76,spread=(i-2.5)*15;
  const alpha=Math.sin(phase*Math.PI)*Math.min(1,bend*3);c.save();c.globalAlpha=alpha;
  const x=34+spread*phase,y=-55-rise;
  c.beginPath();c.moveTo(x,y-7);c.bezierCurveTo(x+9,y+1,x+7,y+9,x,y+9);c.bezierCurveTo(x-7,y+9,x-9,y+1,x,y-7);c.fillStyle='#eeb53a';c.fill();c.strokeStyle='#ce9131';c.lineWidth=1;c.stroke();ellipse(c,x-2,y+2,1.5,2.7,'#fff1a6');c.restore();
 }
}
function peelSample(c,id,x,y,scale){
 c.save();c.translate(x,y);c.scale(scale,scale);
 if(id==='peel'){
  c.beginPath();c.moveTo(-32,-14);c.bezierCurveTo(-17,-27,17,-27,32,-10);c.lineTo(28,14);c.bezierCurveTo(10,3,-14,2,-28,13);c.closePath();c.fillStyle='#fff1c6';c.fill();c.strokeStyle='#db9b40';c.lineWidth=1.3;c.stroke();
  c.beginPath();c.moveTo(-32,-14);c.bezierCurveTo(-17,-27,17,-27,32,-10);c.lineTo(29,6);c.bezierCurveTo(10,-5,-13,-6,-30,6);c.closePath();c.fillStyle='#f49a32';c.fill();
  for(let i=0;i<13;i++)ellipse(c,-24+i*4,-9-Math.sin(i/12*Math.PI)*7,1.4,1.3,i%3?'#d98127':'#ffd56f');
 }else if(id==='pith'){
  c.beginPath();c.moveTo(-33,-3);c.bezierCurveTo(-17,-28,20,-25,33,0);c.lineTo(23,18);c.bezierCurveTo(12,4,-9,4,-24,19);c.closePath();c.fillStyle='#fff7dc';c.fill();c.strokeStyle='#d8c891';c.lineWidth=1.6;c.stroke();
  for(let i=0;i<20;i++)ellipse(c,-23+(i*17)%47,-6+(i*11)%18,2.7,1.4,'#eadfb8');
  for(let i=0;i<5;i++)line(c,[[-22+i*10,5],[-19+i*9,14]],'#fffdf0',1.2);
 }else{
  c.beginPath();c.moveTo(-34,-12);c.bezierCurveTo(-14,-25,17,-24,33,-10);c.bezierCurveTo(27,24,-20,33,-34,-12);c.fillStyle='#fff1ca';c.fill();c.strokeStyle='#df9b44';c.lineWidth=1.3;c.stroke();
  c.save();c.beginPath();c.moveTo(-30,-10);c.bezierCurveTo(-10,-20,14,-19,29,-8);c.bezierCurveTo(21,19,-17,24,-30,-10);c.clip();c.fillStyle='#f8ac3e';c.fillRect(-35,-25,70,60);
  for(let i=0;i<27;i++){c.save();c.translate(-24+(i*13)%48,-9+(i*7)%27);c.rotate(-.45+(i%5)*.2);ellipse(c,0,0,2,5,i%3?'#ffcb66':'#ffe19a');c.restore();}c.restore();
 }
 c.restore();
}
function drawPeelStudy(c,v,t,fix){
 const p=v.p||{},seen=p.seen||[],zoom=v.peelPhase!=='compare';
 c.fillStyle='#faf7e9';c.fillRect(0,0,400,720);
 for(const [x,r]of [[-12,.7],[414,-.7]]){leaf(c,x,260,50,153,r,'#e5ebd2');leaf(c,x,412,42,136,-r,'#edf0dc');}
 c.fillStyle='#ecdbb9';c.fillRect(0,534,400,186);line(c,[[0,535],[400,535]],'#d9c59f',2);for(let i=0;i<5;i++)line(c,[[i*92,536],[i*92-18,720]],'#e3cda5',1);
 fieldPanel(c,22,168,356,351,'#fffdf4');
 text(c,zoom?'02 / 放大果皮，寻找香味的小口袋':'01 / 点点标本，比较三个部位',200,187,12,'#66804f');
 if(!zoom){
  c.save();c.translate(200,300);c.scale(1,fix);citrusSection(c,0,0,72);c.restore();
  // Printed leaders stop at the specimen; they are separate from tappable samples.
  line(c,[[128,288],[86,278],[52,278]],'#aa9c68',1.3);text(c,'外层果皮',66,263,11,'#7f693d');
  line(c,[[270,310],[310,298],[348,298]],'#aa9c68',1.3);text(c,'白色内层',332,283,11,'#7f693d');
  for(const [id,x,label]of [['peel',80,'外层果皮'],['pith',200,'白色内层'],['pulp',320,'果肉']]){
   fieldPanel(c,x-50,398,100,96,p.area===id?'#fff0cb':'#f4f2e3');
   if(p.area===id){c.strokeStyle='#d6ac58';c.lineWidth=1.5;c.stroke();}
   ellipse(c,x,454,33,4,'#b8a77723');c.save();c.translate(x,433);c.scale(1,fix);peelSample(c,id,0,0,.95);c.restore();
   text(c,label,x,477,11,C.green);
   if(seen.includes(id)){ellipse(c,x+35,407,7,7,'#759552');text(c,'✓',x+35,407,10,'#fffdf0');}
  }
  text(c,'已比较 '+seen.length+' / 3 个部位',200,510,11,'#81764f');
 }else{
  const running=v.animation==='peel-bend',elapsed=v.reducedMotion?2600:v.animationElapsed||0;
  const bend=p.bent?.82:running?Math.sin(Math.min(1,elapsed/2600)*Math.PI)*.82:0;
  c.save();c.translate(200,323);c.scale(1,fix);peelRibbon(c,bend,p.bent?t:elapsed);c.restore();
  line(c,[[237,288],[281,230],[344,230]],'#aa9158',1.5);fieldPanel(c,275,206,91,23,'#fff0c6');text(c,'精油腺体',320,218,12,'#7c5b2d');
  line(c,[[90,358],[60,397],[40,397]],'#a69b74',1.3);text(c,'白色内层',77,416,11,'#7a785b');
  if(p.bent){fieldPanel(c,51,442,298,51,p.labeled?'#eaf0d7':'#fff2d4');text(c,p.labeled?'✓  果皮精油液滴 · 已记录':'轻弯后，小口袋中的精油形成液滴',200,458,12,C.green);text(c,'液滴为放大示意，香气本身看不见',200,479,10,'#907849');}
  else{text(c,running?'轻弯中 · 留意从腺体出来的液滴':'轻弯外层果皮，看看会发生什么',200,452,12,C.green);text(c,'果皮切面 · 比例与液滴均为教学示意',200,481,10,'#948363');}
 }
}
function cultivarSpecimen(c,x,y,r,id){
 const red=id==='red',spring=id==='spring';c.save();c.translate(x,y);c.scale(r,r);
 ellipse(c,0,.83,.83,.1,'#7d663e20');
 const shape=()=>{c.beginPath();c.moveTo(-.08,-.8);c.bezierCurveTo(-.62,-.91,-1.02,-.46,-.99,.06);c.bezierCurveTo(-.95,.65,-.51,.87,0,.87);c.bezierCurveTo(.59,.88,1,.54,.99,.01);c.bezierCurveTo(1.01,-.51,.59,-.91,.08,-.8);c.quadraticCurveTo(0,-.74,-.08,-.8);c.closePath();};
 shape();c.fillStyle=red?'#eb873d':spring?'#efbf4b':'#f5a53b';c.fill();c.save();c.clip();
 c.beginPath();c.moveTo(.65,-.7);c.bezierCurveTo(1.01,-.12,.72,.65,-.28,.82);c.bezierCurveTo(.39,1.02,1.2,.6,1.14,-.1);c.closePath();c.fillStyle=red?'#d96e31':spring?'#dca437':'#e58b2e';c.fill();
 c.beginPath();c.moveTo(-.77,.05);c.bezierCurveTo(-.77,-.45,-.32,-.72,.06,-.56);c.bezierCurveTo(.22,-.38,-.37,-.23,-.77,.05);c.fillStyle=red?'#ffb567':spring?'#f9d676':'#ffc566';c.fill();
 for(let i=0;i<24;i++){const a=i*2.4,k=.22+(i%5)*.13;ellipse(c,Math.cos(a)*k,Math.sin(a)*k*.82,.014,.013,red?'#c76b2c55':'#ad7c2b38');}
 c.restore();shape();c.lineWidth=.025;c.strokeStyle=red?'#bc672d':'#bc903b';c.stroke();
 c.beginPath();c.moveTo(-.64,-.36);c.bezierCurveTo(-.5,-.58,-.26,-.65,-.16,-.54);c.bezierCurveTo(-.24,-.4,-.48,-.47,-.64,-.36);c.fillStyle='#fff0b7';c.fill();
 line(c,[[0,-.78],[.02,-1.02],[.05,-1.16]],'#777846',.055);
 c.beginPath();c.moveTo(.03,-1.04);c.bezierCurveTo(.2,-1.38,.58,-1.4,.77,-1.18);c.bezierCurveTo(.57,-.95,.23,-.88,.03,-1.04);c.fillStyle='#6e904c';c.fill();line(c,[[.04,-1.04],[.55,-1.21]],'#94aa66',.022);
 c.beginPath();c.moveTo(.02,-1.05);c.bezierCurveTo(-.12,-1.27,-.4,-1.3,-.52,-1.11);c.bezierCurveTo(-.34,-.93,-.13,-.93,.02,-1.05);c.fillStyle='#87a456';c.fill();
 c.restore();
}
function notebookPaper(c){
 c.fillStyle='#f4f1df';c.fillRect(0,0,400,720);leaf(c,-10,340,52,150,.6,'#e3e9cf');leaf(c,410,437,52,155,-.7,'#e5ead4');
 fieldPanel(c,25,172,353,348,'#c9ccb037');fieldPanel(c,19,162,357,349,'#789061');
 fieldPanel(c,28,165,348,341,'#e2dcc2');fieldPanel(c,27,162,346,339,'#fffbee');
 c.strokeStyle='#dbceaa';c.lineWidth=1;c.stroke();line(c,[[53,173],[53,488]],'#eed8b9',1);
 for(let i=0;i<9;i++){const y=188+i*33;ellipse(c,39,y,4.2,4.2,'#d8ccb1');c.strokeStyle='#a8ac8b';c.lineWidth=2.5;c.beginPath();c.ellipse(29,y,10,4,0,Math.PI*.15,Math.PI*1.85);c.stroke();}
 fieldPanel(c,348,178,35,28,'#ecb963');text(c,'05',365,192,10,'#785d32');
 text(c,'果园观察本  /  品种档案',204,185,10,'#8d906c');line(c,[[67,200],[349,200]],'#ddd2b2',1);
 // Folded lower corner and layered page edges make this a complete notebook.
 line(c,[[64,503],[350,503]],'#f4ecd2',1);c.beginPath();c.moveTo(350,480);c.lineTo(372,478);c.lineTo(350,501);c.closePath();c.fillStyle='#ece3c8';c.fill();
}
function drawCultivarNotebook(c,v,t,fix){
 const p=v.p||{},picked=p.chosen||[],family=v.kind==='family';notebookPaper(c);
 if(family){
  text(c,'两张亲本卡，一段选育历程',206,220,15,C.green);
  for(const [id,x,name,sub]of [['red',112,'红美人','爱媛28'],['spring',288,'春香桔柚','亲本档案']]){
   fieldPanel(c,x-54,237,108,113,'#f4efd9');c.strokeStyle='#d7c99e';c.lineWidth=1;c.stroke();
   fieldPanel(c,x-24,233,48,10,'#e2c27c99');
   c.save();c.translate(x,282);c.scale(1,fix);cultivarSpecimen(c,-5,0,29,id);peelSample(c,'pulp',24,13,.55);c.restore();
   text(c,name,x,324,13,C.green);text(c,sub,x,341,9,'#91805a');
   if(picked.includes(id)){ellipse(c,x+43,246,7,7,'#7c995c');text(c,'✓',x+43,246,10,'#fffdf0');}
  }
  line(c,[[112,354],[112,362],[200,362],[288,362],[288,354]],'#96a16e',1.5);line(c,[[200,362],[200,376]],'#96a16e',1.5);
  fieldPanel(c,74,377,264,26,picked.includes('breeding')?'#e1ebce':'#eee9d5');text(c,'杂交 → 培育、试验与持续选择',206,390,11,'#617847');
  line(c,[[206,403],[206,414]],'#96a16e',1.5);
  c.save();c.translate(113,451);c.scale(1,fix);cultivarSpecimen(c,0,0,24,'sunshine');c.restore();
  text(c,'阳光1号桔柚',248,435,15,C.green);text(c,'新品种来自长期的培育与选择',248,457,9,'#8c7c55');
  text(c,v.ready?'✓ 亲本与选育过程已核对':'点亲本卡，再核对选育过程',207,484,10,'#8b8e65');
 }else{
  text(c,'家乡和品种，分开记',206,220,15,C.green);
  text(c,'果园产地',120,242,10,'#92906b');text(c,'品种名称',288,242,10,'#92906b');
  // A small illustrated location card, rather than an empty "waiting" placeholder.
  fieldPanel(c,65,253,116,81,'#e4ecd4');c.save();c.beginPath();c.rect(67,255,112,77);c.clip();
  c.beginPath();c.moveTo(65,292);c.lineTo(91,259);c.lineTo(115,287);c.lineTo(140,259);c.lineTo(183,301);c.lineTo(183,334);c.lineTo(65,334);c.fillStyle='#acc8ba';c.fill();
  c.beginPath();c.moveTo(79,275);c.lineTo(91,259);c.lineTo(104,275);c.lineTo(93,271);c.lineTo(88,277);c.fillStyle='#fffcef';c.fill();
  c.beginPath();c.moveTo(65,314);c.bezierCurveTo(98,282,142,300,183,312);c.lineTo(183,334);c.lineTo(65,334);c.fillStyle='#b8cc8b';c.fill();
  c.strokeStyle='#f7e3af';c.lineWidth=7;c.beginPath();c.moveTo(144,306);c.bezierCurveTo(103,313,158,327,129,337);c.stroke();
  for(const [x,y]of [[81,307],[105,316],[164,315]]){ellipse(c,x,y,7,9,'#779a57');ellipse(c,x-3,y+2,2,2,'#f5a43e');}
  c.restore();ellipse(c,125,285,8,8,'#cf8050');c.beginPath();c.moveTo(120,289);c.lineTo(125,301);c.lineTo(130,289);c.fillStyle='#cf8050';c.fill();ellipse(c,125,284,3,3,'#fff8dc');
  text(c,'四川成都 · 大邑',123,347,11,C.green);
  c.save();c.translate(286,296);c.scale(1,fix);cultivarSpecimen(c,-7,0,27,'sunshine');peelSample(c,'pulp',24,13,.6);c.restore();text(c,'阳光1号桔柚',287,347,11,C.green);
  if(p.origin){ellipse(c,172,261,7,7,'#7d9c5d');text(c,'✓',172,261,10,'#fffdf0');}
  text(c,'同一品种，也能在适宜的其他产区种植',207,370,9,'#8b845d');line(c,[[68,382],[347,382]],'#e2d8b9',1);
  for(const [id,x,label]of [['easy',105,'较易剥皮'],['tender',207,'果肉脆嫩'],['aroma',307,'略带柚香']]){
   fieldPanel(c,x-43,396,86,76,picked.includes(id)?'#e4ecd2':'#f2edda');
   c.save();c.translate(x,426);c.scale(1,fix);if(id==='easy')peelSample(c,'peel',0,0,.62);else if(id==='tender')peelSample(c,'pulp',0,0,.66);else{
    fieldPanel(c,-10,-15,20,31,'#e0d7ab');fieldPanel(c,-7,-12,14,24,'#f7d26c');fieldPanel(c,-8,-20,16,7,'#95a475');ellipse(c,-3,-6,2,5,'#fff3bd');peelSample(c,'peel',18,12,.36);
   }c.restore();text(c,label,x,459,10,C.green);
   if(picked.includes(id)){ellipse(c,x+31,402,5.5,5.5,'#7b9858');text(c,'✓',x+31,402,8,'#fffdf0');}
  }
  text(c,v.ready?'✓ 家乡与三个品种特点已归档':'把有资料支持的特点记进档案',207,486,9,'#8a8b62');
 }
}
function drawImmersive(c,w,h,v,images,t){
  const p=v.p||{},camera=v.camera||'wide',fix=720*w/(400*h),elapsed=v.animationElapsed||0;
  c.save();c.scale(w/400,h/720);c.clearRect(0,0,400,720);
  if(v.screen==='prologue'){drawOpening(c,v,images,t,fix);c.restore();return;}
  if(v.endingArt&&images[v.endingArt]){const image=images[v.endingArt],iw=image.width||900,ih=image.height||1600;let dw=400,dh=400*ih/iw*fix;if(dh>720){dh=720;dw=720*iw/ih/fix;}c.fillStyle='#dfe7cc';c.fillRect(0,0,400,720);c.drawImage(image,(400-dw)/2,0,dw,dh);c.restore();return;}
  if(v.studyScene==='peel-study'){drawPeelStudy(c,v,t,fix);c.restore();return;}
  if(v.studyScene==='cultivar-notebook'){drawCultivarNotebook(c,v,t,fix);c.restore();return;}
  const leafScene=['light','identify','defense','review','side'].includes(v.kind),growthScene=['compare','order','track'].includes(v.kind),tableScene=['evidence','handover','family','traits','basket'].includes(v.kind);
  const studyBackground={sorting:'sorting-v5',weather:'weather-v5','weather-drain':'drain-v5',sharing:'harvest-v3',cottage:'cottage-v4',room:'room-back-v6',plant:'room-back-v6',leaf:'leaf-v6',cell:'cell-v6',chloroplast:'chloroplast-v6',specimens:'leaf-v6',defense:'leaf-v6',branches:'branches-after-v4',anatomy:'flower-base-v4'};
  const key=studyBackground[v.studyScene]||(v.first&&camera==='soil'?'soil-v3':v.first&&camera==='ditch'?'ditch-v3':leafScene?'leaf-v6':growthScene?'branches-after-v4':v.kind==='peel'?'peel-v3':tableScene?'harvest-v3':'yard-v3'),bg=images[key];
  if(bg)c.drawImage(bg,0,0,400,720);else{c.save();c.scale(1,720/330);landscape(c,'normal',0);c.restore();}
  if(['sorting','weather','weather-drain','sharing'].includes(v.studyScene)){drawField(c,v,images,t,fix);c.restore();return;}
  if(v.studyScene){drawStudy(c,v,images,t,fix);c.restore();return;}
  if(v.first&&camera==='soil'){
    const watching=p.flowStage==='running'||p.flowStage==='done';
    soilWater(c,bg,t,watching);soilDam(c,350,363,1);
    if((p.found||[]).includes('soil')){
      line(c,[[193,349],[166,384]],'#7d5633',12);c.save();c.beginPath();c.arc(215,318,42,0,Math.PI*2);c.clip();
      if(bg){const sw=58,bw=bg.width/400,bh=bg.height/720;c.drawImage(bg,(215-sw/2)*bw,(318-sw/2)*bh,sw*bw,sw*bh,173,276,84,84);}
      c.fillStyle='#e6fff020';c.fillRect(173,276,84,84);c.restore();c.strokeStyle='#f8edba';c.lineWidth=9;c.beginPath();c.arc(215,318,44,0,Math.PI*2);c.stroke();c.strokeStyle='#4c7550';c.lineWidth=4;c.stroke();
    }
    if(watching){const k=p.flowStage==='done'?1:Math.min(1,elapsed/3000);if(k>.85){text(c,'泥土堵住了沟口',319,402,12,'#765534');}}
  }else if(v.first&&camera==='ditch'){
    const f=p.found||[],cleared=f.includes('silt'),teacher=p.teacherStage==='running',pose=teacherPose(elapsed,cleared);
    ditchWater(c,images['soil-v3'],t,teacher||cleared?pose.water:0);
    soilDam(c,229,327,teacher?pose.soil:cleared?0:1);
    if(v.kind==='block'){debris(c,'twigs',222,317,p.answer==='ditch');debris(c,'trash',250,335,false);}
    if(v.kind==='clear'){
      for(const item of v.dragItems||[]){const ghost=v.dragGhost&&v.dragGhost.id===item.id?v.dragGhost:item;debris(c,item.id,ghost.x*4,ghost.y*7.2,item.selected||!!v.dragGhost);}
      collectionBasket(c,72,412,f);
      if(teacher||cleared)workingTeacher(c,images,pose,t,fix);
    }
  }else if(v.first){
    ellipse(c,243,408,24,6,'#83bbc3');
    if(v.kind==='block'||v.kind==='clear')line(c,[[256,410],[294,424],[323,437]],'#a48755',10);
    if(!v.dialogue){portraitActor(c,images.yangguang,71,493,150,fix,t);portraitActor(c,images.xiaoya,334,493,111,fix,t);}
  }else if(v.screen==='yard'||['prologue','ending','complete','celebrate'].includes(v.screen)){
    
    if(!v.dialogue){yardCompanion(c,images,v,'yangguang',78,439,178,fix,t);yardCompanion(c,images,v,'xiaoya',325,439,130,fix,t);}
  }else{
    if(leafScene){
      if(v.kind==='light'){
        if(p.light){c.fillStyle='#ffdb5a40';c.beginPath();c.moveTo(344,123);c.lineTo(102,369);c.lineTo(278,422);c.closePath();c.fill();ellipse(c,344,123,23,23,'#ffbf4b');}
        if(p.water){for(let i=0;i<4;i++)ellipse(c,312-i*18,428-i*27,5,8,'#79c5d3');}
        if(p.air){line(c,[[33,284],[81,302],[111,323]],'#effbf0',4);text(c,'CO₂',40,269,19,'#386548');}
        if(p.light&&p.water&&p.air){for(let i=0;i<3;i++){const x=171+i*26,y=333-(i%2)*17;c.fillStyle='#efc04b';c.beginPath();for(let j=0;j<6;j++){const a=j*Math.PI/3;j?c.lineTo(x+Math.cos(a)*13,y+Math.sin(a)*13):c.moveTo(x+Math.cos(a)*13,y+Math.sin(a)*13);}c.closePath();c.fill();}text(c,'制造养分的条件齐了',200,396,13,'#fdf8db');}
        text(c,'放大观察示意',200,171,11,'#65825a');
      }
      if(v.kind==='identify'){bug(c,145,296,'pest',false,t);bug(c,276,345,'ally',false,t);text(c,'害螨样本',145,329,12,'#fff8df');text(c,'生态伙伴',276,379,12,'#fff8df');}
      if(v.kind==='defense'){const targets=v.spots||[],count=targets.filter(x=>x.done).length;c.fillStyle='#fff7dfe8';c.fillRect(111,154,178,29);text(c,targets.length?'本轮观察 '+count+' / '+targets.length:'两轮巡查已完成',200,169,12,'#44714e');for(const item of targets){const x=item.x*4,y=item.y*7.2;bug(c,x,y,item.type,item.done,t);if(item.done&&item.type==='pest')for(let i=0;i<3;i++){const a=t*.001+i*2.1;leaf(c,x+Math.cos(a)*23,y+Math.sin(a)*23,4,9,a,C.green);}}}
      if(v.kind==='review')for(let i=0;i<12;i++)ellipse(c,100+(i*23)%210,270+(i*17)%125,3,3,'#cbb777');
      if(v.kind==='side')line(c,[[100,310],[129,282],[154,310],[195,291],[183,261],[226,249],[250,286]],'#f7eed1',6);
    }
    if(growthScene){
      [['A',285,349],['B',113,268],['C',354,412]].forEach(([label,x,y])=>{ellipse(c,x,y,13,13,label==='A'?'#f1b952':'#fff7dc');text(c,label,x,y,12,C.green);});
      if(v.kind==='compare'){c.fillStyle='#fff9e7';c.fillRect(16,338,106,112);text(c,p.photo==='after'?'后来 · A 枝':'之前 · A 枝',69,356,11,C.green);if(p.photo==='after')fruit(c,69,395,19,true);else flower(c,69,395,22);text(c,'同一编号 · 同一位置',69,432,9,'#8c8868');}
      if(v.kind==='order'){const labels={bud:'花苞',flower:'开花',drop:'花落',fruit:'幼果'};for(let i=0;i<4;i++){const id=(p.chosen||[])[i],x=20+i*94;c.fillStyle=id?'#fff8e7':'#fff8e766';c.fillRect(x,378,79,83);if(id==='bud')ellipse(c,x+39,405,9,13,C.leaf);if(id==='flower'||id==='drop'){flower(c,x+39,405,id==='drop'?10:17);if(id==='drop')ellipse(c,x+53,422,7,4,C.paper);}if(id==='fruit')fruit(c,x+39,405,15,true);text(c,id?(i+1)+' '+labels[id]:String(i+1),x+39,445,11,C.green);}}
    }
    if(tableScene){
      if(v.kind==='evidence'){const i=p.sample||0,cy=360-58*fix;ellipse(c,200,360,46,5*fix,'#7b5d3433');c.save();c.translate(200,360);c.scale(1,fix);fruit(c,0,-58,62,i===2);c.restore();text(c,['A','B','C','D'][i],200,cy,27,'#fff8de');if(i===3)for(let j=0;j<5;j++)ellipse(c,176+j*12,cy-11+(j%2)*23,4,6,'#87734e');text(c,'已分类 '+(p.sorted||[]).length+' / 4 份',200,384,13,'#71583a');}
      if(v.kind==='family'){fruit(c,109,260,32);fruit(c,290,260,32);line(c,[[139,275],[199,337],[260,275]],'#779858',4);fruit(c,200,339,31);text(c,'红美人',109,214,12,C.green);text(c,'春香桔柚',290,214,12,C.green);text(c,'杂交 · 培育 · 持续选择',200,397,13,'#756038');}
      if(v.kind==='traits'){fruit(c,200,292,65);text(c,p.origin?'家乡：四川成都 · 大邑':'家乡等待记录',200,196,13,C.green);text(c,'品种：阳光1号桔柚',200,390,15,C.green);}
      if(v.kind==='basket'||v.kind==='handover'){c.fillStyle='#a17542';c.fillRect(119,307,162,68);for(let i=0;i<5;i++){c.fillStyle=v.kind==='handover'||(p.packed||[]).includes(i)?'#fff8e5':'#b9a27a';c.fillRect(128+i*29,278,23,67);text(c,['水','叶','花','果','香'][i],140+i*29,301,12,C.green);}text(c,'第一筐丰收故事',200,222,20,C.green);}
    }
    if(v.kind==='peel'){
      text(c,'果皮结构 · 放大观察示意',200,163,11,'#7e6b3d');
      if(p.zoom&&p.area==='peel'){c.strokeStyle='#477552';c.lineWidth=7;c.beginPath();c.arc(251,231,48,0,Math.PI*2);c.stroke();line(c,[[219,268],[197,295]],'#7f5c37',11);}
      if(p.bent)for(let i=0;i<3;i++)ellipse(c,324+i*12,403+i*19,4,7,'#efb637');
      [['peel','外层果皮',92],['pith','白色内层',200],['pulp','果肉',308]].forEach(([id,label,x])=>{ellipse(c,x,447,39,17,p.area===id?'#f4c266':'#fff7e0');text(c,label,x,447,11,'#725532');});
    }
    if(v.kind==='weather'){c.fillStyle='#d6e8ef35';c.fillRect(0,0,400,430);const f=p.found||[];if(f.includes('left'))line(c,[[137,415],[146,197]],'#8a7551',6);if(f.includes('right'))line(c,[[267,415],[257,197]],'#8a7551',6);if(f.includes('top')){c.fillStyle='#f8f7dfaa';c.beginPath();c.moveTo(143,194);c.lineTo(261,194);c.lineTo(282,415);c.lineTo(124,415);c.closePath();c.fill();text(c,'透气覆盖 · 按预设方案',200,307,12,C.green);}}
    if(!v.dialogue){portraitActor(c,images.yangguang,67,482,139,fix,t);portraitActor(c,images.xiaoya,337,482,101,fix,t);}
  }
  c.restore();
}
function bug(c,x,y,type,done,t){c.save();c.translate(x,y);if(done){ellipse(c,0,0,17,17,C.green);text(c,'✓',0,0,22,'white');c.restore();return;}const color=type==='pest'?'#c56b4b':type==='ally'?'#70895a':'#baaa87';for(let i=0;i<4;i++){line(c,[[-3,-6+i*4],[-16,-12+i*8]],color,2);line(c,[[3,-6+i*4],[16,-12+i*8]],color,2);}ellipse(c,0,0,10,13,color);ellipse(c,-3,-4,2,2,'#fff9e5');ellipse(c,4,-4,2,2,'#fff9e5');if(type==='ally'){c.fillStyle=C.paper;c.beginPath();c.moveTo(0,1);c.lineTo(7,3);c.lineTo(5,10);c.lineTo(0,13);c.lineTo(-5,10);c.lineTo(-7,3);c.fill();}if(type==='unknown')text(c,'?',0,5,14,C.paper);c.restore();}
function closeLeaf(c,t,kind){c.fillStyle='#edeed0';c.fillRect(0,112,400,218);c.save();c.translate(200,191);c.rotate(-.43);c.fillStyle='#7b9e54';c.beginPath();c.moveTo(-168,0);c.bezierCurveTo(-55,-143,117,-115,174,0);c.bezierCurveTo(95,123,-67,137,-168,0);c.fill();line(c,[[-160,0],[170,0]],'#ccdb94',5);for(let i=-2;i<4;i++){let x=i*42;line(c,[[x,0],[x+30,-61]],'#b0c77c',2);line(c,[[x,0],[x+27,58]],'#b0c77c',2);}if(kind==='side')line(c,[[-100,42],[-70,13],[-35,30],[0,6],[-10,-23],[24,-30],[43,-65]],'#f4efc9',6);else for(let i=0;i<13;i++)ellipse(c,-90+(i*29)%220,-45+(i*23)%95,3,3,'#cabb7d');c.restore();}

function draw(c,w,h,v,images,t){if(!c||!v)return;t=t||0;images=images||{};if(v.immersive){drawImmersive(c,w,h,v,images,t);return;}c.save();c.scale(w/400,h/330);c.clearRect(0,0,400,330);landscape(c,v.kind==='weather'?'cold':'normal',t);const p=v.p||{},kind=v.kind;const close=['light','identify','defense','review','side'].includes(kind);if(close){closeLeaf(c,t,kind);if(kind==='light'){const full=p.light&&p.water&&p.air;ellipse(c,200,190,73,73,full?'#f6d67b99':'#567b4c44');[['阳光',p.light,75,119],['水',p.water,88,270],['二氧化碳',p.air,310,150]].forEach(([label,on,x,y])=>{ellipse(c,x,y,31,25,on?'#fff5c3':'#d3d5be');text(c,label,x,y,12,on?C.green:'#787d66');});text(c,full?'制造养分的条件齐了':p.everFull?'一项条件改变了':'观察条件怎样配合',200,303,13,C.green);}if(kind==='identify'){bug(c,157,185,'pest',false,t);bug(c,265,222,'ally',false,t);text(c,'害螨样本',150,221,12);text(c,'天敌伙伴',275,258,12);}if(kind==='review')text(c,'旧伤留在记录里 · 后续继续巡查',200,300,12);if(kind==='defense'&&p.wave===2)text(c,'两轮协作完成',200,185,24,C.paper);}else if(['compare','order','track'].includes(kind)){tree(c,205,277,1.05,'flower');line(c,[[180,177],[233,148],[285,150]],C.brown,5);['A','B','C'].forEach((a,i)=>{ellipse(c,140+i*66,137+i*25,15,15,C.paper);text(c,a,140+i*66,137+i*25,12,C.green);fruit(c,147+i*66,166+i*24,8,true);});if(kind==='compare'){c.fillStyle='#fffcf0';c.fillRect(18,160,81,104);text(c,p.photo==='after'?'后来 · 同一枝':'之前 · A 枝',59,181,10);if(p.photo==='after')fruit(c,59,219,15,true);else flower(c,59,219,18);}if(kind==='order'){const names={bud:'花苞',flower:'开花',drop:'花落',fruit:'幼果'};(p.chosen||[]).forEach((id,i)=>{c.fillStyle=C.paper;c.fillRect(25+i*91,271,78,42);text(c,(i+1)+' '+names[id],64+i*91,292,12);});}}
else if(['peel','family','traits','basket','evidence','handover'].includes(kind)){tree(c,48,224,.43,'fruit');tree(c,347,233,.51,'fruit');ellipse(c,200,281,152,24,'#587a4530');c.fillStyle='#e5bd84';c.fillRect(38,255,324,17);line(c,[[70,271],[61,324]],C.brown,9);line(c,[[334,271],[344,324]],C.brown,9);if(kind==='peel'){if(p.zoom&&p.area==='peel'){ellipse(c,201,181,71,65,'#e6b65e');ellipse(c,201,176,64,60,'#f99e3c');for(let i=0;i<14;i++)ellipse(c,160+(i*23)%91,138+(i*19)%74,7,7,'#f7d170');text(c,'外层果皮 · 精油腺体示意',200,90,12);if(p.bent)for(let i=0;i<4;i++)ellipse(c,225+i*19,99-i*15,4,7,'#f2bc49');}else{fruit(c,119,211,37);ellipse(c,204,211,34,34,'#fff8db');ellipse(c,287,211,34,34,'#fbb75a');for(let i=0;i<8;i++){let a=i*Math.PI/4;line(c,[[287,211],[287+Math.cos(a)*31,211+Math.sin(a)*31]],C.paper,2);}['果皮','白色内层','果肉'].forEach((x,i)=>text(c,x,119+i*84,259,11));}}
else if(kind==='evidence'){const i=p.sample||0;fruit(c,200,190,55,i===2);text(c,['A','B','C','D'][i],200,190,23,C.paper);if(i===3)for(let j=0;j<5;j++)ellipse(c,175+j*12,185+j%2*16,4,5,'#8f8153');text(c,'已分类 '+(p.sorted||[]).length+' / 4 份',200,104,12,C.green);}
else if(kind==='family'){fruit(c,113,181,29);fruit(c,290,181,29);line(c,[[143,185],[185,218],[255,185]],'#7b9560',3);fruit(c,200,232,28);text(c,'红美人',113,132,12);text(c,'春香桔柚',290,132,12);text(c,'培育 · 观察 · 选择',200,294,12);}
else if(kind==='traits'){fruit(c,200,195,57);text(c,'四川成都 · 大邑',200,98,13);text(c,'阳光1号桔柚',200,279,15,C.green);}
else {c.fillStyle=C.brown;c.fillRect(126,203,150,59);for(let i=0;i<5;i++){c.fillStyle=(p.packed||[]).includes(i)?C.paper:'#bda179';c.fillRect(134+i*26,179,21,62);text(c,['水','叶','花','果','香'][i],145+i*26,201,12,C.green);}text(c,'第一筐丰收故事',200,123,19,C.green);}}
else{const stage=v.completed>=4?'fruit':v.completed>=2?'green':v.completed>=1?'flower':'bare';tree(c,200,266,1.1,kind==='weather'?'bare':stage);tree(c,20,203,.35,stage);tree(c,370,196,.3,stage);if(['inspect','block','clear'].includes(kind)){line(c,[[209,267],[285,267],[340,244],[400,244]],'#b39262',17);line(c,[[209,266],[285,266],[340,244],[400,244]],C.water,10);ellipse(c,217,257,43,10,C.water);if(!(p.found||[]).includes('twigs'))line(c,[[301,243],[318,269]],C.brown,5);if(!(p.found||[]).includes('silt'))ellipse(c,321,254,12,6,'#9e805b');}if(kind==='weather'){const f=p.found||[];if(f.includes('left'))line(c,[[135,274],[148,120]],'#9b876a',5);if(f.includes('right'))line(c,[[267,274],[253,120]],'#9b876a',5);if(f.includes('top')){c.fillStyle='#f5f2dcbb';c.beginPath();c.moveTo(143,117);c.lineTo(258,117);c.lineTo(282,266);c.lineTo(124,266);c.closePath();c.fill();text(c,'透气覆盖示意',201,203,12,C.green);}text(c,'保护标记幼树',200,86,13,C.green);}}
if(kind==='defense'){
  const targets=v.spots||[],count=targets.filter(x=>x.done).length;
  if(targets.length){c.fillStyle='#fff9e4';c.fillRect(113,68,174,30);text(c,'本轮观察 '+count+' / '+targets.length,200,83,12,C.green);}
  for(const item of targets){const x=item.x*4,y=item.y*3.3;bug(c,x,y+(item.done?0:Math.sin(t*.002+x)*1.5),item.type,item.done,t);if(item.done&&item.type==='pest'){for(let i=0;i<3;i++){const a=t*.001+i*2.1;leaf(c,x+Math.cos(a)*24,y+Math.sin(a)*24,4,9,a,C.green);}}}
}
if(!v.hideActors&&!close&&kind!=='order'&&kind!=='peel'){actor(c,images.yangguang,70,324,128,t);actor(c,images.xiaoya,328,324,92,t);}
if(v.screen==='celebrate'){for(let i=0;i<16;i++){c.fillStyle=[C.orange,C.green,'#deb75d'][i%3];c.fillRect((i*61)%396,25+(i*37)%180,4,9);}text(c,'丰收分享会',200,36,21,C.green);}
c.restore();}
return{draw,teacherPose,reviewPose,giftCardPose,ditchPoint};
});
