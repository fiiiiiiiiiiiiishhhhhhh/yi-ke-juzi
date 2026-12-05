/* Shared, flat 2D teaching diagrams. Coordinates and animation use the same geometry. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrchardBiology=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const ink='#315b43',paper='#fffdf2';
function oval(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
function path(c,points,color,width){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.stroke();}
function box(c,x,y,w,h,color,r){r=r||9;c.fillStyle=color;c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();c.fill();}
function text(c,s,x,y,size,color,align){c.fillStyle=color||ink;c.font='600 '+(size||12)+'px "Microsoft YaHei","PingFang SC",sans-serif';c.textAlign=align||'center';c.textBaseline='middle';c.fillText(s,x,y);}
function background(c){c.fillStyle='#f9f6e8';c.fillRect(0,0,400,720);oval(c,-48,337,100,175,'#eaf0da');oval(c,446,366,100,190,'#edf0dc');}
function heading(c,label,detail){box(c,93,151,214,28,'#e4edcf',14);text(c,label,200,165,13);if(detail)text(c,detail,200,193,10,'#718361');}
function clamp(x){return Math.max(0,Math.min(1,x));}
function cameraPose(scene,transition,elapsed,reduced){
 const target=scene==='plant'?1:0,from=transition&&transition.from==='plant'?1:0;
 const u=!transition||reduced?1:clamp((elapsed||0)/850),e=u*u*(3-2*u),k=!transition?target:from+(target-from)*e;
 // Move the whole room towards the plant, keeping its world size and floor anchor fixed.
 return{scale:1+.42*k,x:-133.7*k,y:-52.54*k,progress:u};
}
function plantPoint(kind,pose){const p=kind==='sample'?[283.65,245]:[190.9,246.75];return{x:(p[0]*pose.scale+pose.x)/4,y:(p[1]*pose.scale+pose.y)/7.2};}
// Traced from the two supplied 853 × 1844 references, rather than redesigning the leaf.
const leafRef=p=>[p[0]*400/853,p[1]*720/1844];
const leafMain=curvePoints([[163,576],[301,708],[513,939],[630,1078]].map(leafRef));
const midrib=[leafRef([699,1174])].concat(leafMain.slice().reverse());
// Paired, gently arcing side veins grow from evenly spaced points on the midrib.
// Their shapes are constructed from the leaf's tangent and width, not hand-bent loops.
const branchControls=[];
for(const [u,halfWidth]of [[.18,58],[.34,88],[.5,104],[.66,94],[.81,58]]){
 const rootIndex=Math.round(u*(leafMain.length-1)),root={x:leafMain[rootIndex][0],y:leafMain[rootIndex][1]},before=leafMain[Math.max(0,rootIndex-1)],after=leafMain[Math.min(leafMain.length-1,rootIndex+1)];
 const dx=after[0]-before[0],dy=after[1]-before[1],n=Math.hypot(dx,dy)||1,tangent=[dx/n,dy/n],normal=[dy/n,-dx/n];
 for(const side of [-1,1]){
  const nx=normal[0]*side,ny=normal[1]*side,end=[root.x+nx*halfWidth,root.y+ny*halfWidth],advance=halfWidth*.2;
  branchControls.push([[root.x,root.y],[root.x+tangent[0]*advance+nx*halfWidth*.35,root.y+tangent[1]*advance+ny*halfWidth*.35],[end[0]-nx*halfWidth*.16+tangent[0]*advance*.6,end[1]-ny*halfWidth*.16+tangent[1]*advance*.6],end]);
 }
}
function pointAt(points,u){const lengths=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1])),total=lengths.reduce((a,b)=>a+b,0);let d=clamp(u)*total;for(let i=0;i<lengths.length;i++){if(d<=lengths[i]||i===lengths.length-1){const k=d/lengths[i];return{x:points[i][0]+(points[i+1][0]-points[i][0])*k,y:points[i][1]+(points[i+1][1]-points[i][1])*k};}d-=lengths[i];}}
function curvePoints(ps){return Array.from({length:49},(_,i)=>{const u=i/48,q=1-u;return[q*q*q*ps[0][0]+3*q*q*u*ps[1][0]+3*q*u*u*ps[2][0]+u*u*u*ps[3][0],q*q*q*ps[0][1]+3*q*q*u*ps[1][1]+3*q*u*u*ps[2][1]+u*u*u*ps[3][1]];});}
// Only roots on the central vein carry animated transport; the remaining veins are fine detail.
const laterals=branchControls.map(curvePoints),veins=[midrib].concat(laterals);
const waterRoutes=laterals.map(branch=>{const at=midrib.findIndex(p=>p[0]===branch[0][0]&&p[1]===branch[0][1]);return midrib.slice(0,at).concat(branch);}).concat([midrib]);
function leafShape(c){
 c.save();c.scale(400/853,720/1844);c.beginPath();c.moveTo(159,574);
 c.bezierCurveTo(245,544,348,547,433,589);c.bezierCurveTo(553,642,611,727,640,842);
 c.bezierCurveTo(660,920,660,979,649,1018);c.bezierCurveTo(639,1050,647,1080,667,1111);
 c.bezierCurveTo(640,1085,624,1078,602,1082);c.bezierCurveTo(496,1104,405,1084,323,1035);
 c.bezierCurveTo(211,968,144,817,159,574);c.closePath();c.restore();
}
function taper(c,points,width,color){
 const left=[],right=[];for(let i=0;i<points.length;i++){const p=points[i],prev=points[Math.max(0,i-1)],next=points[Math.min(points.length-1,i+1)],dx=next[0]-prev[0],dy=next[1]-prev[1],n=Math.hypot(dx,dy)||1,w=width(i/(points.length-1))/2;left.push([p[0]-dy/n*w,p[1]+dx/n*w]);right.push([p[0]+dy/n*w,p[1]-dx/n*w]);}
 c.fillStyle=color;c.beginPath();left.concat(right.reverse()).forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath();c.fill();
}
function refPatch(c,commands,color){c.save();c.scale(400/853,720/1844);c.fillStyle=color;c.beginPath();for(const [kind,...args]of commands)c[kind](...args);c.closePath();c.fill();c.restore();}
function leafPainting(c,spotted){
 // The stalk and woody twig retain the exact angle and joining point of the reference.
 const twig=[[609,1231],[810,1099]].map(leafRef);path(c,twig,'#997443',14);path(c,[[608,1225],[808,1093]].map(leafRef),'#c5a16c',3.7);
 c.save();c.scale(400/853,720/1844);c.fillStyle='#a4c66a';c.strokeStyle='#5e863f';c.lineWidth=4;c.beginPath();c.moveTo(622,1061);c.bezierCurveTo(649,1091,678,1121,707,1163);c.bezierCurveTo(724,1189,697,1197,684,1176);c.bezierCurveTo(658,1131,638,1100,604,1080);c.closePath();c.fill();c.stroke();c.restore();
 c.fillStyle='#749b4d';leafShape(c);c.fill();c.strokeStyle='#50733c';c.lineWidth=1.6;c.stroke();
 c.save();leafShape(c);c.clip();
 // One calm flat green surface keeps the outline and vein structure clear.
 c.fillStyle='#789d4e';leafShape(c);c.fill();
 // Each vein is a tapered, rounded curve that joins the central midrib once.
 laterals.forEach(p=>taper(c,p,u=>5.4*Math.pow(1-u,.8)+.12,'#c4d68a'));
 const main=leafMain;
 taper(c,main,u=>.5+10*Math.sin(u*Math.PI*.75),'#c9da91');
 taper(c,main,u=>.2+6.2*Math.sin(u*Math.PI*.75),'#e0e9a5');
 if(spotted){
  // Reference positions and irregular ochre halos, with darker brown centres.
  const spots=[[242,591,8],[332,632,8],[408,616,7],[403,681,18],[220,709,16],[280,743,7],[493,722,8],[508,761,8],[238,795,16],[341,838,22],[478,823,6],[577,820,18],[568,893,7],[293,911,16],[394,934,18],[462,947,6],[622,932,16],[354,1006,15],[386,1020,7],[445,1017,8],[510,1057,12],[609,996,6]];
  c.save();c.scale(400/853,720/1844);
  spots.forEach(([x,y,r],i)=>{for(const [factor,color]of [[1.43,'#a3ad4f'],[1.12,'#9ba348'],[.77,'#827b34'],[.47,'#71652e']]){c.fillStyle=color;c.beginPath();for(let j=0;j<14;j++){const a=j*Math.PI/7,rr=r*factor*(1+Math.sin(j*2.8+i)*.15),px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.88;c[j?'lineTo':'moveTo'](px,py);}c.closePath();c.fill();}if(r>10)oval(c,x+2,y+1,r*.18,r*.2,'#514e25');});
  for(const [x,y]of [[264,606],[273,615],[239,727],[213,776],[255,812],[286,804],[312,826],[339,907],[367,919],[420,944],[575,775]])oval(c,x,y,2.8,2.5,'#8d853d');
  c.restore();
 }
 c.restore();
}
function drawLeaf(c,v,t){
 background(c);heading(c,'一整片叶子','先看叶片，再沿观察点进入内部');leafPainting(c,false);
 c.save();leafShape(c);c.clip();
 waterRoutes.forEach((route,i)=>{for(let n=0;n<2;n++){const u=(t*.00010+i*.113+n*.5)%1,a=pointAt(route,u),b=pointAt(route,Math.min(1,u+.021)),width=i<8?Math.max(.65,3.2*(1-Math.pow(u,4)*.82)):3.2;path(c,[[a.x,a.y],[b.x,b.y]],'#249cce',width);}});c.restore();
 const route=waterRoutes[8];for(let n=0;n<2;n++){const u=(t*.0001+8*.113+n*.5)%1,a=pointAt(route,u),b=pointAt(route,Math.min(1,u+.021));if(a.y>=midrib[1][1])path(c,[[a.x,a.y],[b.x,b.y]],'#249cce',3.2);}
 const tags=[['叶尖',45,218,[[57,232],[76,224]]],['主脉',42,343,[[62,343],[101,343],[164,291]]],['分支叶脉',337,252,[[312,252],[285,252],[265,267]]],['叶柄',357,393,[[339,401],[312,435]]]];
 tags.forEach(([label,x,y,p])=>{path(c,p,'#5d8556',1.2);const w=label.length>3?72:58;box(c,x-w/2,y-11,w,22,paper);text(c,label,x,y,11);});
 box(c,27,493,346,58,'#e4eff0',12);drop(c,45,511,4,'#288ab7');text(c,'蓝色动态 · 水分运输示意',61,510,12,'#255b72','left');text(c,'叶柄连接树枝，水沿主脉进入分支叶脉。',200,534,11,'#436647');
}
const labels=[
 {id:'wall',name:'细胞壁',x:36,y:229,w:62,anchor:[101,255],line:[[68,229],[79,229],[101,255]]},
 {id:'membrane',name:'细胞膜',x:36,y:276,w:62,anchor:[134.61,242.96],line:[[68,276],[77,276],[77,251],[134.61,242.96]]},
 {id:'nucleus',name:'细胞核',x:36,y:323,w:62,anchor:[134,296],line:[[68,323],[81,323],[134,296]]},
 {id:'cytoplasm',name:'细胞质',x:36,y:404,w:62,anchor:[117,367],line:[[68,404],[80,404],[111,368]]},
 {id:'chloroplast',name:'叶绿体',x:363,y:229,w:62,anchor:[275,281],line:[[331,229],[314,229],[285,276]]},
 {id:'vacuole',name:'液泡',x:363,y:292,w:62,anchor:[235,320],line:[[331,292],[319,292],[254,320]]},
 {id:'cytosol',name:'细胞质基质',x:357,y:362,w:82,anchor:[282,355],line:[[315,362],[303,362],[282,355]]},
 {id:'mitochondrion',name:'线粒体',x:363,y:425,w:62,anchor:[275,398],line:[[331,425],[307,425],[283,401]]}
].map(label=>({...label,line:[...label.line.slice(0,-1),label.anchor]}));
function cellShape(c,inset){const k=1-(inset||0)/115;c.save();c.translate(200,337);c.scale(k,k);c.beginPath();c.moveTo(-73,-105);c.bezierCurveTo(-46,-119,48,-119,79,-103);c.bezierCurveTo(106,-89,113,-59,113,-17);c.bezierCurveTo(113,13,116,54,102,80);c.bezierCurveTo(89,109,48,112,8,112);c.bezierCurveTo(-34,112,-76,110,-94,86);c.bezierCurveTo(-110,64,-112,34,-112,5);c.bezierCurveTo(-112,-27,-117,-61,-102,-85);c.bezierCurveTo(-95,-97,-84,-102,-73,-105);c.closePath();c.restore();}
function vacuoleShape(c){c.beginPath();c.moveTo(180,278);c.bezierCurveTo(205,273,240,276,249,293);c.bezierCurveTo(258,313,246,329,252,352);c.bezierCurveTo(261,385,244,409,218,411);c.bezierCurveTo(192,414,163,406,159,384);c.bezierCurveTo(155,363,167,345,160,325);c.bezierCurveTo(152,302,160,283,180,278);c.closePath();}
function chloroplast(c,x,y,rx,ry,angle){c.save();c.translate(x,y);c.rotate(angle||0);oval(c,0,0,rx,ry,'#3e7e4b');oval(c,0,0,rx-2,ry-2,'#a6cd79');oval(c,0,0,rx-4,ry-4,'#d0e29a');for(let a=-1;a<=1;a++)for(let b=0;b<3;b++)box(c,a*rx*.48-4,-6+b*4,8,2.7,'#629657',1);path(c,[[-rx*.65,3],[rx*.65,3]],'#80ab62',1);c.restore();}
function mitochondrion(c,x,y,angle){c.save();c.translate(x,y);c.rotate(angle||0);oval(c,0,0,16,9,'#b6744d');oval(c,0,0,14.3,7.4,'#f2c38d');oval(c,0,0,12.7,5.9,'#ffe1af');path(c,[[-11,0],[-7,-3.5],[-3,3.5],[1,-3.5],[5,3.5],[9,-2.5]],'#bb7e55',1.4);c.restore();}
const cellOrganelles=[
 {id:'chloroplast',x:275,y:281,rx:17,ry:10,angle:-.45},
 {id:'chloroplast',x:120,y:349,rx:15,ry:9,angle:.7},
 {id:'chloroplast',x:280,y:335,rx:17,ry:10,angle:.5},
 {id:'chloroplast',x:165,y:251,rx:19,ry:10,angle:0},
 {id:'chloroplast',x:212,y:423,rx:17,ry:6.5,angle:0},
 {id:'mitochondrion',x:275,y:398,rx:16,ry:9,angle:-.35},
 {id:'mitochondrion',x:132,y:408,rx:16,ry:9,angle:.3}
];
function drawCell(c,v,t){
 background(c);heading(c,'一个叶肉细胞','点下方名称，找到对应结构');
 c.fillStyle='#739957';cellShape(c,0);c.fill();c.fillStyle='#b7ce81';cellShape(c,5);c.fill();
 c.fillStyle='#f2e8b9';cellShape(c,12);c.fill();c.strokeStyle='#7d9d62';c.lineWidth=2;cellShape(c,12);c.stroke();
 // Clip only the contents; the membrane and wall remain unobstructed outside them.
 c.save();cellShape(c,15);c.clip();
 // A single fluid sac with an organic contour and continuous tonoplast.
 c.fillStyle='#c6e3dc';c.strokeStyle='#6ca9a9';c.lineWidth=2.3;vacuoleShape(c);c.fill();c.stroke();
 c.fillStyle='#dfefe5';c.beginPath();c.moveTo(169,292);c.bezierCurveTo(188,280,218,283,232,290);c.bezierCurveTo(200,287,178,302,169,324);c.closePath();c.fill();
 oval(c,134,296,22,24,'#9c7ca7');oval(c,134,296,18.5,20.5,'#d5bdd4');oval(c,138,297,7,7,'#95709e');
 for(let i=0;i<9;i++){const a=i*Math.PI*2/9;oval(c,134+Math.cos(a)*20,296+Math.sin(a)*22,1.2,1.2,'#765d80');}
 for(const o of cellOrganelles){if(o.id==='chloroplast')chloroplast(c,o.x,o.y,o.rx,o.ry,o.angle);else mitochondrion(c,o.x,o.y,o.angle);}
 // Cytosol is the fluid component of cytoplasm, not a separate enclosed organelle.
 for(let i=0;i<34;i++){const x=106+(i*47)%190,y=242+(i*29)%191;if((x>150&&x<263&&y>263&&y<422)||(x<152&&y<321))continue;oval(c,x,y,1.1,1.1,'#c6b876');}
 c.restore();
 labels.forEach(l=>{const active=l.id===(v.cellPart||'wall');path(c,l.line,active?'#cc8d32':'#89a280',active?1.8:1.1);oval(c,l.anchor[0],l.anchor[1],active?3.2:2,active?3.2:2,active?'#d79534':'#719368');box(c,l.x-l.w/2,l.y-12,l.w,24,active?'#f8e6b8':paper);text(c,l.name,l.x,l.y,l.id==='cytosol'?10:11,active?'#79531f':ink);});

 text(c,'叶片内部 · 结构放大示意，不按真实比例',200,476,10,'#738263');
}
function drawChloroplast(c,v,t){
 const p=v.p||{},all=p.light&&p.water&&p.air;background(c);heading(c,'叶绿体内部','由叶片 → 叶肉细胞 → 叶绿体内部');
 oval(c,200,345,178,115,'#4f8451');oval(c,200,345,173,110,'#a2c677');oval(c,200,345,167,104,'#729954');oval(c,200,345,163,100,p.light?'#d2e3a2':'#aebd9c');
 path(c,[[78,363],[139,352],[200,362],[264,348],[321,360]],'#83ac63',4);
 for(let i=0;i<4;i++){const x=91+i*70,y=348+(i%2)*14;for(let j=0;j<4;j++){oval(c,x,y-j*12,25,7,'#518753');oval(c,x,y-j*12-2,25,6,'#92bb6d');path(c,[[x-18,y-j*12-3],[x+17,y-j*12-3]],'#b8d58d',1);}}
 path(c,[[285,253],[285,217],[332,217]],'#6f8c5b',1.2);box(c,300,206,85,23,paper);text(c,'双层膜',342,218,11);
 path(c,[[196,416],[196,458]],'#6f8c5b',1.2);box(c,145,454,108,24,paper);text(c,'叶绿体基质',199,466,12);
 path(c,[[89,314],[63,270],[51,270]],'#6f8c5b',1.2);box(c,8,252,103,29,paper);text(c,'基粒（膜囊堆叠）',60,267,10);
 if(p.light){
  oval(c,45,222,13,13,'#f2c351');for(let i=0;i<8;i++){const a=i*Math.PI/4;path(c,[[45+Math.cos(a)*17,222+Math.sin(a)*17],[45+Math.cos(a)*21,222+Math.sin(a)*21]],'#e5b448',1.8);}
  for(let i=0;i<3;i++){const sx=57+i*8,sy=236-i*3,ex=119+i*20,ey=306-i*5;c.globalAlpha=.2;c.fillStyle='#edc15b';c.beginPath();c.moveTo(sx-2,sy);c.lineTo(sx+2,sy);c.lineTo(ex+6,ey);c.lineTo(ex-6,ey);c.fill();c.globalAlpha=1;const u=(t*.00023+i/3)%1;star(c,sx+(ex-sx)*u,sy+(ey-sy)*u,3,'#edbd46');}
 }
 if(p.water){for(let i=0;i<4;i++){const u=(t*.00018+i/4)%1;drop(c,37+u*95,424-u*63,4.5,'#429fbe');}box(c,10,425,38,21,paper);text(c,'水',29,436,10,'#2c7f9f');}
 if(p.air){for(let i=0;i<3;i++){const u=(t*.00015+i/3)%1;gas(c,'CO₂',382-u*108,292+u*49,13,'#6b9691');}}
 if(all){box(c,213,390,113,25,'#fff3cb');text(c,'合成糖等有机物',269,403,11);box(c,328,380,47,24,'#eff5dd');text(c,'O₂',352,392,12);}
 box(c,31,493,338,28,paper);text(c,'光提供能量 · 水和 CO₂ 提供原料',200,507,12);
}
function plantLeaf(c,base,tip,width,spotted){
 const dx=tip[0]-base[0],dy=tip[1]-base[1],length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;
 const pt=(u,k)=>[base[0]+dx*u+nx*k,base[1]+dy*u+ny*k];
 const p=(method,u,k)=>c[method](...pt(u,k));
 c.beginPath();p('moveTo',0,0);let a=pt(.25,width),b=pt(.75,width*.7);c.bezierCurveTo(...a,...b,...tip);a=pt(.75,-width*.8);b=pt(.25,-width);c.bezierCurveTo(...a,...b,...base);c.closePath();
 c.fillStyle=spotted?'#729443':'#6c9a4a';c.fill();c.save();c.clip();
 c.fillStyle=spotted?'#86a951':'#82ad60';c.beginPath();p('moveTo',0,0);p('lineTo',1,0);p('lineTo',1.1,width*2);p('lineTo',-.1,width*2);c.fill();
 for(let i=1;i<7;i++){const u=i/8,span=Math.sin(u*Math.PI)*width*.61;for(const side of [-1,1]){const a=pt(u,0),b=pt(u+.07,span*side*.65),d=pt(u+.19,span*side);c.strokeStyle=spotted?'#abc27b':'#b1cc88';c.lineWidth=.85;c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...d);c.stroke();const e=pt(u+.12,span*side*.54),f=pt(u+.21,span*side*.72);c.lineWidth=.4;c.beginPath();c.moveTo(...e);c.quadraticCurveTo(...pt(u+.17,span*side*.58),...f);c.stroke();}}
 if(spotted)for(const [u,k,r]of [[.25,8,4.5],[.39,-9,3.1],[.57,13,4.2],[.73,-5,3.4],[.46,3,2],[.84,4,1.7],[.22,-5,2.3]]){const [x,y]=pt(u,k);oval(c,x,y,r+1.5,r+1,'#bbad57');oval(c,x,y,r,r*.85,'#9e7142');oval(c,x+.3,y,r*.55,r*.43,'#785434');oval(c,x-.5,y-.5,r*.2,r*.15,'#b18a50');}
 path(c,[base,pt(.4,0),tip],'#c8d693',1.2);c.restore();
}
function drawPlant(c){
 // Warm, flat contact shadows belong to the wooden tabletop, directly under the pot.
 oval(c,237,394,40,4.5,'#b17b46');oval(c,235,392,25,2.4,'#8f613a');
 // Every petiole begins at a stem node; leaf bases begin at the petiole endpoints.
 path(c,[[235,348],[234,307],[236,271],[239,226],[238,196]],'#6e8142',5);
 path(c,[[235,346],[235,316]],'#998052',5.5);
 const leaves=[
  {node:[236,277],base:[223,267],tip:[146,225],w:32},
  {node:[236,271],base:[250,261],tip:[328,224],w:32,spotted:true},
  {node:[238,233],base:[230,224],tip:[202,190],w:15},
  {node:[239,221],base:[247,212],tip:[270,177],w:15},
  {node:[234,312],base:[223,303],tip:[199,278],w:15},
  {node:[234,316],base:[247,306],tip:[276,282],w:15},
  {node:[238,198],base:[237,193],tip:[227,170],w:9}
 ];
 for(const l of leaves){path(c,[l.node,l.base],'#6f8c45',2.4);plantLeaf(c,l.base,l.tip,l.w,!!l.spotted);}
 // Complete tapered terracotta body, closed base, oval mouth and front lip.
 c.fillStyle='#b97546';c.beginPath();c.moveTo(201,350);c.lineTo(270,350);c.lineTo(260,384);c.bezierCurveTo(258,396,214,396,211,384);c.closePath();c.fill();
 c.fillStyle='#d8975f';c.beginPath();c.moveTo(205,354);c.lineTo(234,356);c.lineTo(234,390);c.bezierCurveTo(222,390,216,388,214,383);c.closePath();c.fill();
 oval(c,235.5,351,37,9,'#c88c56');oval(c,235.5,348,36,8,'#efbd85');oval(c,235.5,347,29,5.4,'#77533a');
 for(const [x,y,r]of [[215,347,1.8],[224,349,1.5],[245,346,2],[256,348,1.5],[231,344,1.2]])oval(c,x,y,r,r*.6,'#b89a6b');
 path(c,[[235,347],[235,333]],'#7b8242',4.7);
 c.fillStyle='#e5aa72';c.beginPath();c.moveTo(198.5,349);c.bezierCurveTo(203,359,267,359,272.5,349);c.lineTo(272,357);c.bezierCurveTo(261,365,210,365,199,357);c.closePath();c.fill();
 path(c,[[204,359],[209,381]],'#edb780',2);oval(c,235.5,391,23.5,2.1,'#a56b42');
 box(c,218,370,35,14,'#fae4b5',4);text(c,'观察苗',235.5,377,7,'#6d613f');
}
function star(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.35,y-r*.25);c.lineTo(x+r,y);c.lineTo(x+r*.3,y+r*.3);c.lineTo(x,y+r);c.lineTo(x-r*.3,y+r*.3);c.lineTo(x-r,y);c.lineTo(x-r*.3,y-r*.3);c.closePath();c.fill();}
function drop(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.moveTo(x,y-r*1.3);c.bezierCurveTo(x+r*1.3,y,x+r,y+r,x,y+r);c.bezierCurveTo(x-r,y+r,x-r*1.3,y,x,y-r*1.3);c.fill();oval(c,x-r*.25,y,r*.2,r*.35,'#d9f4f9');}
function gas(c,label,x,y,r,color){oval(c,x,y,r,r,'#fafcf0');c.strokeStyle=color;c.lineWidth=1.4;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();oval(c,x-r*.35,y-r*.45,2.5,1.2,'#d9e8df');text(c,label,x,y+1,r<13?8:10,color);}
function respirationBackground(c,night){
 c.fillStyle=night?'#e3e6e2':'#f8f0d9';c.fillRect(0,0,400,720);
 // Quiet observation-room setting, with the same window and landscape in both periods.
 box(c,221,136,160,115,night?'#8c9b99':'#d1b989',12);box(c,227,142,148,103,night?'#233b5c':'#d3e9e5',8);
 c.save();c.beginPath();c.rect(229,143,144,100);c.clip();
 c.fillStyle=night?'#385a68':'#a5c68d';c.beginPath();c.moveTo(226,231);c.quadraticCurveTo(273,186,316,215);c.quadraticCurveTo(347,191,381,217);c.lineTo(381,247);c.lineTo(226,247);c.fill();
 c.fillStyle=night?'#244951':'#7fa772';c.beginPath();c.moveTo(226,241);c.quadraticCurveTo(289,211,377,234);c.lineTo(377,252);c.lineTo(226,252);c.fill();
 if(night){oval(c,340,166,12,12,'#faedb8');oval(c,345,161,11,11,'#233b5c');for(const [x,y]of [[242,159],[262,178],[290,155],[316,187],[357,197]]){path(c,[[x-2,y],[x+2,y]],'#dbe6d1',1);path(c,[[x,y-2],[x,y+2]],'#dbe6d1',1);}}
 else{oval(c,340,166,12,12,'#f5cb61');for(let i=0;i<8;i++){const a=i*Math.PI/4;path(c,[[340+Math.cos(a)*16,166+Math.sin(a)*16],[340+Math.cos(a)*20,166+Math.sin(a)*20]],'#efc974',1.6);}oval(c,263,169,17,6,'#fffdf2');oval(c,277,173,17,5,'#fffdf2');}
 c.restore();path(c,[[301,141],[301,244]],night?'#9ba9a0':'#d1b989',4);box(c,216,246,169,8,night?'#8a9d91':'#ccb384',3);
 path(c,[[35,206],[35,244],[65,244]],night?'#afaf91':'#bda578',3);box(c,25,199,23,8,night?'#d5c88c':'#dfc77d',4);oval(c,36,246,19,4,night?'#d4c99e':'#cbb486');
 // Flat leaf silhouettes and notebook details frame the microscope stage.
 box(c,0,514,400,206,night?'#9ba998':'#dbceaa',1);path(c,[[0,514],[400,514]],night?'#899c8b':'#b8b185',3);
 box(c,21,520,78,45,night?'#d4d9c2':'#f1e7c4',7);path(c,[[59,521],[59,564]],'#afb18a',1);for(let i=0;i<3;i++)path(c,[[29,530+i*9],[50,530+i*9]],'#a3af8c',1.3);
 box(c,332,501,34,29,night?'#858f6c':'#bd9d6f',5);plantLeaf(c,[348,501],[327,476],10,false);plantLeaf(c,[348,503],[370,479],10,false);
 box(c,14,223,372,276,night?'#eff0e5':'#fffaf0',24);
}
function mitoBoundary(c,scale){c.save();c.translate(200,355);c.scale(scale,scale);c.beginPath();c.moveTo(-161,-12);c.bezierCurveTo(-152,-61,-96,-79,-37,-75);c.bezierCurveTo(26,-73,70,-52,116,-47);c.bezierCurveTo(177,-41,181,20,145,49);c.bezierCurveTo(113,79,60,76,8,70);c.bezierCurveTo(-50,68,-112,79,-148,43);c.bezierCurveTo(-162,29,-168,6,-161,-12);c.closePath();c.restore();}
function mitoInner(c){
 c.beginPath();c.moveTo(58,344);c.bezierCurveTo(63,320,79,303,98,296);
 c.bezierCurveTo(100,317,100,351,111,352);c.bezierCurveTo(124,353,121,311,127,289);
 c.bezierCurveTo(137,287,146,287,154,287);c.bezierCurveTo(157,309,155,350,167,351);c.bezierCurveTo(180,352,178,309,183,288);
 c.bezierCurveTo(194,289,204,291,213,293);c.bezierCurveTo(216,310,214,351,226,352);c.bezierCurveTo(239,353,236,317,242,300);
 c.bezierCurveTo(252,303,264,306,274,308);c.bezierCurveTo(275,326,274,360,286,360);c.bezierCurveTo(299,359,295,326,301,312);
 c.bezierCurveTo(339,314,358,335,350,363);c.bezierCurveTo(345,382,326,396,304,402);
 c.bezierCurveTo(302,385,301,361,289,363);c.bezierCurveTo(278,364,279,390,275,410);
 c.bezierCurveTo(264,412,252,413,241,413);c.bezierCurveTo(240,396,238,368,226,368);c.bezierCurveTo(215,369,215,396,211,414);
 c.bezierCurveTo(199,414,187,413,177,413);c.bezierCurveTo(176,393,175,367,163,367);c.bezierCurveTo(152,367,152,391,148,411);
 c.bezierCurveTo(136,410,124,408,114,404);c.bezierCurveTo(113,386,111,365,100,364);c.bezierCurveTo(90,364,89,383,86,391);
 c.bezierCurveTo(66,380,54,363,58,344);c.closePath();
}
function drawRespiration(c,v,t){
 const p=v.p||{},night=p.respPeriod==='night',inputs=p.respInputs||[],done=(p.respDone||[]).includes(night?'night':'day'),working=done&&inputs.includes('sugar')&&inputs.includes('oxygen');
 respirationBackground(c,night);box(c,22,157,174,36,night?'#dce5d6':'#fff8df');text(c,night?'夜晚 · 小树仍在呼吸':'白天 · 小树也在呼吸',109,175,12);
 // Flat frontal section: complete outer membrane, membrane gap and continuous folded inner membrane.
 c.fillStyle='#a86646';mitoBoundary(c,1);c.fill();c.fillStyle='#edb180';mitoBoundary(c,.965);c.fill();
 c.fillStyle='#c88458';mitoBoundary(c,.92);c.fill();
 c.fillStyle='#fae0ac';mitoInner(c);c.fill();c.strokeStyle='#9f6948';c.lineWidth=2.2;c.stroke();
 // Restrained matrix details; no extra cell-shaped outline or unexplained DNA scribble.
 for(const [x,y]of [[81,346],[138,329],[194,373],[256,351],[321,354],[133,383],[253,389]])oval(c,x,y,1.8,1.8,'#b49b68');
 const tags=[['外膜',48,253,[[51,265],[80,304]]],['内膜',352,253,[[351,265],[331,325]]],['膜间隙',47,449,[[52,437],[62,378]]],['嵴（内膜折叠）',326,449,[[325,436],[286,360]]],['线粒体基质',205,443,[[205,431],[199,390]]]];
 tags.forEach(([s,x,y,line])=>{path(c,line,'#a28e6a',1.2);const w=s.length>5?109:s.length>3?86:64;box(c,x-w/2,y-12,w,24,paper);text(c,s,x,y,10.5,'#77563d');});
 if(inputs.includes('sugar')){box(c,30,270,48,25,'#f7e5ae');text(c,'糖',54,283,12,'#856228');}
 if(inputs.includes('oxygen')){box(c,321,270,48,25,'#e0edf0');text(c,'氧气',345,283,12,'#316b7c');}
 if(working){
  for(let i=0;i<5;i++){const u=(t*.00025+i*.2)%1;oval(c,67+u*84,293+u*42,2.5,2.5,'#d4a53f');oval(c,337-u*70,293+u*37,2.5,2.5,'#5e9fac');}
  for(let i=0;i<4;i++){const u=(t*.0002+i*.25)%1,x=161+i*22,y=328-u*60;c.globalAlpha=1-u;oval(c,x,y,3,3,'#e9b74b');c.globalAlpha=1;}
  box(c,22,218,173,26,'#fff0bf');text(c,'释放能量 · 形成 ATP',108,231,11,'#886327');
  for(let i=0;i<3;i++){const u=(t*.00016+i/3)%1;gas(c,'CO₂',245+u*57,284-u*85,12,'#72968c');}
  for(let i=0;i<2;i++){const u=(t*.00017+i/2)%1;drop(c,320+u*44,389-u*30,3.5,'#58a8b8');}
 }
}
function sampleLeafShape(c){c.beginPath();c.moveTo(34,219);c.bezierCurveTo(184,165,351,258,337,402);c.bezierCurveTo(182,451,56,381,34,219);c.closePath();}
function bezierPoint(points,u){const q=1-u;return{x:q*q*q*points[0][0]+3*q*q*u*points[1][0]+3*q*u*u*points[2][0]+u*u*u*points[3][0],y:q*q*q*points[0][1]+3*q*q*u*points[1][1]+3*q*u*u*points[2][1]+u*u*u*points[3][1]};}
const sampleMidrib=[[34,219],[119,280],[231,355],[337,402]];
function drawSampleLeaf(c,v){
 const defense=v&&v.studyScene==='defense',p=v&&v.p||{};background(c);heading(c,defense?'叶面巡查 · 已记录 '+(p.handled||[]).length+' / '+(p.wave?7:3):'放大的斑点叶',defense?'选工具，再按箭头找到对应对象':'轻点样本，看看真实照片与身份卡');
 leafPainting(c,true);
}
function drawMite(c,type,x,y,size,fix,t,heading){
 c.save();c.translate(x,y);c.scale(size/66,size/66*(fix||1));c.rotate(heading||0);
 const pest=type==='pest',ally=type==='ally',leg=pest?'#a94e35':ally?'#978358':'#7e8871',body=pest?'#c95037':ally?'#eddbac':'#a9b098';
 for(const side of [-1,1])for(let i=0;i<4;i++){const sy=-13+i*8,sway=Math.sin((t||0)*.007+i)*1.2,ex=side*(ally?30:27),ey=sy+(i<2?-13:13)+sway;path(c,[[side*8,sy],[side*(17+i%2*3),sy+(i<2?-7:7)],[ex,ey],[ex+side*4,ey+(i<2?-5:5)]],leg,pest?1.7:1.25);oval(c,side*17,sy+(i<2?-7:7),1.4,1.4,leg);}
 oval(c,0,1,ally?11:14,ally?20:18,leg);oval(c,0,0,ally?9.8:12.5,ally?18.5:16.5,body);oval(c,-2,-3,ally?7:9,ally?13:11,pest?'#dd7452':ally?'#f8eccb':'#bdc4aa');
 path(c,[[-7,-11],[0,-14],[7,-11]],pest?'#b44b35':'#c4af7c',.8);
 oval(c,-3,-16,3.2,3.6,body);oval(c,3,-16,3.2,3.6,body);path(c,[[-2,-19],[-3,-23]],leg,1.2);path(c,[[2,-19],[3,-23]],leg,1.2);
 if(pest){for(const [sx,sy]of [[-8,-8],[0,-7],[8,-8],[-9,1],[0,2],[9,1],[-6,10],[5,11]]){oval(c,sx,sy,1.5,1.5,'#efa07b');path(c,[[sx,sy],[sx+(sx<0?-2:2),sy-5]],'#f6d4ac',.75);}oval(c,-5,-13,1,1,'#763b2d');oval(c,5,-13,1,1,'#763b2d');}
 else{c.strokeStyle=ally?'#ccb788':'#87957c';c.lineWidth=.7;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6,2+i*4);c.quadraticCurveTo(0,5+i*4,6,2+i*4);c.stroke();}for(const side of [-1,1])path(c,[[side*7,5],[side*11,7]],'#eee7cd',.7);}
 c.restore();
}
function drawOvule(c,x,y,scale,seed){
 c.save();c.translate(x,y);c.scale(scale,scale);oval(c,0,0,10,15,seed?'#aa8659':'#a8ac70');oval(c,0,0,8.5,13.4,seed?'#d1b585':'#f6efcb');oval(c,0,1,6,10.4,seed?'#e8d5a4':'#dce6bb');
 c.strokeStyle=seed?'#b99b6d':'#b4c084';c.lineWidth=.7;c.beginPath();c.ellipse(0,1,5,9.5,0,0,Math.PI*2);c.stroke();
 if(seed){
  // A recognizable embryo: paired cotyledons, plumule and a curved radicle.
  c.fillStyle='#aeb77a';c.beginPath();c.moveTo(0,5);c.bezierCurveTo(-4,3,-7,0,-6,-3);c.bezierCurveTo(-5,-7,-1,-8,0,-4);c.bezierCurveTo(2,-8,6,-7,6,-3);c.bezierCurveTo(7,0,4,3,0,5);c.closePath();c.fill();
  c.strokeStyle='#71834e';c.lineWidth=1;c.beginPath();c.moveTo(0,7);c.quadraticCurveTo(-1,1,0,-3);c.stroke();
  c.fillStyle='#71834e';c.beginPath();c.moveTo(-1,-4);c.quadraticCurveTo(-6,-8,-5,-11);c.quadraticCurveTo(-1,-10,0,-6);c.quadraticCurveTo(2,-10,5,-10);c.quadraticCurveTo(5,-7,1,-4);c.closePath();c.fill();
  path(c,[[0,6],[1,9],[0,12]],'#866b43',1.1);path(c,[[0,-7],[0,-9]],'#688448',.9);
  oval(c,-3,-3,1.2,1.6,'#c8cf92');oval(c,3,-3,1.2,1.6,'#c8cf92');
 }
 else{oval(c,-1,-6,1.5,1.7,'#c69372');oval(c,2,-7,1,1.2,'#d8b58d');oval(c,-2,2,1.2,1.2,'#bc9f7a');oval(c,2,2,1.2,1.2,'#bc9f7a');for(let i=0;i<3;i++)oval(c,(i-1)*2,9,.9,1.1,'#d0ba91');path(c,[[-6,-12],[-4,-9]],'#89965e',1);path(c,[[-2,-14],[0,-11]],'#89965e',1);}
 c.restore();
}
const pollenTube=Array.from({length:49},(_,i)=>{const p=bezierPoint([[200,210],[197,240],[204,293],[199,325]],i/48);return[p.x,p.y];}).concat(Array.from({length:17},(_,i)=>{const p=bezierPoint([[199,325],[196,331],[184,330],[180,340]],(i+1)/17);return[p.x,p.y];}));
function pollenTubeProgress(elapsed){const u=clamp((elapsed||0)/3400);return u*u*(3-2*u);}
function drawBee(c,x,y,t){c.save();c.translate(x,y);const wing=1+Math.sin(t*.035)*.13;oval(c,-3,-7,6,5*wing,'#e7f1e7');oval(c,5,-8,6,4*wing,'#d7e9e2');oval(c,0,0,9,6,'#e8c05a');for(const k of [-3,2])path(c,[[k,-5],[k,5]],'#886b39',2);oval(c,10,-2,4,4,'#9d7b43');oval(c,11,-3,1,1,'#3c4937');for(const k of [-5,0,5]){path(c,[[k,4],[k-2,9]],'#927a4c',.8);}path(c,[[12,-5],[15,-8]],'#927a4c',.8);c.restore();}
function drawFlower(c,stage,t,elapsed){
 path(c,[[200,400],[200,452]],'#6d8c52',9);path(c,[[198,410],[198,449]],'#a9bb79',2);
 for(const [x,y,r]of [[149,283,-.78],[173,246,-.36],[227,246,.36],[252,283,.78],[200,305,0]]){c.save();c.translate(x,y);c.rotate(r);c.fillStyle='#fffdf0';c.strokeStyle='#dfd8b5';c.lineWidth=1.2;c.beginPath();c.moveTo(0,57);c.bezierCurveTo(-35,22,-35,-45,-5,-57);c.quadraticCurveTo(0,-62,5,-57);c.bezierCurveTo(35,-45,35,22,0,57);c.closePath();c.fill();c.stroke();for(const side of [-1,1])for(let i=0;i<3;i++){c.strokeStyle='#eee7cf';c.lineWidth=.65;c.beginPath();c.moveTo(0,48);c.bezierCurveTo(side*(9+i*4),17,side*(5+i*3),-19,side*(5+i*4),-41);c.stroke();}c.restore();}
 for(const [x,y]of [[123,256],[145,233],[166,224],[234,224],[255,233],[277,256]]){c.strokeStyle='#c8af67';c.lineWidth=2.1;c.beginPath();c.moveTo(x,y+10);c.bezierCurveTo(x+(x<200?7:-7),295,200+(x<200?-22:22),337,200+(x<200?-15:15),370);c.stroke();oval(c,x-3,y,3.8,11,'#d8a541');oval(c,x+3,y,3.8,11,'#e7bc54');path(c,[[x,y-8],[x,y+8]],'#b98c39',.7);for(let j=0;j<4;j++)oval(c,x+(j%2?3:-3),y-6+Math.floor(j/2)*8,.8,.9,'#f5dc87');}
 for(let i=0;i<5;i++){c.save();c.translate(200,401);c.rotate((i-2)*.48);c.fillStyle=i%2?'#7c9d5f':'#94af72';c.beginPath();c.moveTo(-3,5);c.bezierCurveTo(-18,-6,-14,-22,0,-34);c.bezierCurveTo(13,-17,13,-5,3,5);c.fill();path(c,[[0,3],[0,-25]],'#bdd09b',.7);c.restore();}
 oval(c,200,401,27,7,'#6b8b51');oval(c,200,361,38,46,'#789b59');oval(c,200,361,33,41,'#b4c98a');oval(c,200,361,28,36,'#e4e7b5');
 path(c,[[200,333],[200,395]],'#b6c687',1.2);for(const y of [350,378]){path(c,[[200,y],[189,y+7]],'#a1b776',1);path(c,[[200,y],[211,y+7]],'#a1b776',1);}
 for(const [x,y]of [[185,350],[215,350],[185,378],[215,378]])drawOvule(c,x,y,.75,false);
 box(c,193,211,14,119,'#88a663',5);box(c,197,216,6,110,'#c9d69b',3);path(c,[[200,217],[200,328]],'#a7bd7b',.7);for(let i=0;i<5;i++)oval(c,188+i*6,211+Math.abs(i-2),5,4,'#a4ba73');for(let i=0;i<10;i++)oval(c,188+i*2.6,209+(i%2),.7,1,'#d2dba3');
 const label=(s,x,y,a,b,w)=>{path(c,[[x+(x<200?w/2:-w/2),y],[a,b]],'#9eae7f',1);box(c,x-w/2,y-11,w,23,paper);text(c,s,x,y,11);};
 label('花瓣',49,218,148,268,62);label('花药',49,265,123,256,62);label('花丝',49,313,151,307,62);label('花萼',49,410,176,399,62);label('柱头',352,211,211,211,62);label('花柱',352,269,207,272,62);label('子房',352,343,232,351,62);label('胚珠',352,389,219,378,62);label('花梗与花托',94,454,197,413,108);
 if(stage>=1){for(const [x,y]of [[195,204],[201,205],[207,204]]){oval(c,x,y,2.7,2.7,'#e7b446');oval(c,x-.5,y-.5,.7,.7,'#f9dd8a');}if(stage===1){const u=(t%5600)/5600,a=bezierPoint([[124,255],[138,203],[170,186],[190,211]],Math.min(1,u*1.6));drawBee(c,a.x,a.y,t);}}
 if(stage>=2){const progress=pollenTubeProgress(elapsed),count=Math.max(1,Math.ceil(progress*96)),tube=[];for(let i=0;i<=count;i++){const p=pointAt(pollenTube,progress*i/count);tube.push([p.x,p.y]);}path(c,tube,'#af7954',4.6);path(c,tube,'#f2d1a0',2.6);if(progress>.03){const p=pointAt(pollenTube,progress);oval(c,p.x,p.y,2.3,2.5,'#d79960');}for(let i=0;i<2;i++){const k=Math.max(0,progress-.09-i*.05),p=pointAt(pollenTube,k);oval(c,p.x,p.y,1.15,1.8,'#b17d64');}}
}
return{cameraPose,plantPoint,veins,waterRoutes,pointAt,labels,cellOrganelles,drawLeaf,drawCell,drawChloroplast,drawPlant,drawRespiration,drawSampleLeaf,sampleLeafShape,sampleMidrib,drawMite,drawOvule,drawFlower,pollenTube,pollenTubeProgress};
});
