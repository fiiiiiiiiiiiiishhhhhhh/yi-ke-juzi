(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SoapRecipe=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  // Candidate mould specifications, not approved production dimensions or materials.
  const manufacturing={status:'pending',label:'候选模具规格 · 尺寸、用料与色料待制作方确认'};
  const colors=[{id:'cream',label:'米白',hex:'#F1E5CF'},{id:'orange',label:'浅橘',hex:'#EDB47D'},{id:'yellow',label:'奶黄',hex:'#EBDDAB'},{id:'green',label:'叶绿',hex:'#A9B293'}];
  const shapes=[
    ['rectangle','长方形',80,55,20,8,0,'rounded',false],['square','正方形',65,65,20,6,8,'rounded',false],['waist','腰形',78,52,20,6,9,'waist',false],['disc','圆饼',68,68,20,6,10,'circle',false],
    ['wedge','橘瓣皂',78,42,20,3,1,'wedge',true],['orange','整橘皂',65,65,26,3,2,'orange',true],['leaf','叶形皂',76,48,18,3,3,'leaf',true],['flower','花形皂',65,65,20,4,4,'flower',true],['mountain','雪山皂',78,50,24,3,5,'mountain',true],['layered','双层圆皂',68,68,22,6,6,'circle',false],['oval','椭圆浮雕皂',78,52,20,4,7,'oval',true]
  ].map(([id,label,width,height,depth,textLimit,index,outline,themed])=>({id,label,width,height,depth,textLimit,purchaseId:'shape-'+index,imageIndex:index<8?index:null,outline,themed,reliefHeight:themed ? .8 : 0,maxMain:themed?0:1,maxSmall:themed?1:2}));
  const accessories=[['wedge','橘瓣','wedge'],['slice','橘子切片','circle'],['orange','小整橘','orange'],['leaf','单叶','leaf'],['leaves','双叶','leaves'],['blossom','橘花','flower'],['petal','花瓣','petal'],['sun','太阳','sun'],['cloud','云朵','cloud'],['snow','雪花','snow'],['dot','圆点','circle'],['ring','圆环','ring']].map(([id,label,outline])=>({id,label,outline,mouldId:'SOAP-ADDON-'+id.toUpperCase(),sizes:{main:[18,22,26],small:[8,10,12]},height:{main:3,small:2},material:'皂制配件 · 用料待确认',status:'pending'}));
  const fonts=[{id:'song',label:'宋体',family:'SimSun, serif'},{id:'hei',label:'黑体',family:'Microsoft YaHei, sans-serif'},{id:'kai',label:'楷体',family:'KaiTi, SimSun, serif'}];
  const positions=[{id:'top',label:'上方',y:25},{id:'center',label:'居中',y:50},{id:'bottom',label:'下方',y:75}];
  const shape=id=>shapes.find(s=>s.id===id||s.purchaseId===id)||shapes[0],color=id=>colors.find(c=>c.id===id)||colors[0],accessory=id=>accessories.find(a=>a.id===id),font=id=>fonts.find(f=>f.id===id)||fonts[0];
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number(v)||0));
  function outline(kind,width=1,height=1){
    let points=[];
    if(kind==='rounded'){
      const r=Math.min(width,height)*.14;
      for(const [cx,cy,start] of [[width/2-r,height/2-r,0],[-width/2+r,height/2-r,90],[-width/2+r,-height/2+r,180],[width/2-r,-height/2+r,270]])for(let i=0;i<=8;i++){const a=(start+i*90/8)*Math.PI/180;points.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
    }else if(kind==='wedge'){
      for(let i=0;i<=48;i++){const t=i*Math.PI/48;points.push([width/2*Math.cos(t),height*Math.sin(t)-height/2]);}
    }else if(kind==='mountain')points=[[-.5,-.5],[.5,-.5],[.46,-.06],[.24,.28],[.12,.12],[-.04,.5],[-.24,.13],[-.32,.26]].map(([x,y])=>[x*width,y*height]);
    else if(kind==='cloud'){
      points=[[-.5,-.32],[-.5,0],[-.42,.16],[-.28,.18],[-.24,.34],[-.1,.5],[.1,.5],[.25,.34],[.28,.18],[.4,.18],[.5,0],[.5,-.32]] .map(([x,y])=>[x*width,y*height]);
    }else if(kind==='leaf'||kind==='petal'){
      for(let i=0;i<=48;i++){const a=i*Math.PI*2/48;points.push([Math.cos(a)*width/2,Math.sin(a)*height/2*(kind==='leaf'?Math.abs(Math.sin(a)):.82)]);}
    }else{
      for(let i=0;i<96;i++){const a=i*Math.PI*2/96;let radius=1;
        if(kind==='flower')radius=.84+.16*Math.cos(5*a);
        if(kind==='orange')radius=.96+.04*Math.cos(8*a);
        if(kind==='waist')radius=.72+.4*Math.abs(Math.sin(a));
        if(kind==='sun')radius=i%12<6?1:.76;
        if(kind==='snow')radius=i%16<4?1:.18;
        points.push([Math.cos(a)*width/2*radius,Math.sin(a)*height/2*(kind==='waist'?1:radius)]);
      }
    }
    // Normalize every candidate to its recorded mould envelope.
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    return points.map(([x,y])=>[(x-(minX+maxX)/2)*width/(maxX-minX),(y-(minY+maxY)/2)*height/(maxY-minY)]);
  }
  function inside(point,polygon){let result=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const [xi,yi]=polygon[i],[xj,yj]=polygon[j];if((yi>point[1])!==(yj>point[1])&&point[0]<(xj-xi)*(point[1]-yi)/(yj-yi)+xi)result=!result;}return result;}
  function footprint(item,s){const a=item.rotation*Math.PI/180,r=item.size/2+1.2;return Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return [(item.x-50)/100*s.width+r*Math.cos(t+a),(50-item.y)/100*s.height+r*Math.sin(t+a)];});}
  function fits(item,s){const polygon=outline(s.outline,s.width,s.height);return footprint(item,s).every(p=>inside(p,polygon));}
  function normalizeItem(raw,s){
    const a=accessory(raw?.accessoryId);if(!a)return null;
    const role=s.themed?'small':raw.role==='main'?'main':'small',sizes=a.sizes[role];
    const size=sizes.reduce((best,n)=>Math.abs(n-Number(raw.size))<Math.abs(best-Number(raw.size))?n:best,sizes[0]);
    const item={id:String(raw.id||'part').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,50)||'part',accessoryId:a.id,mouldId:a.mouldId,manufacturingStatus:'pending',role,size,height:a.height[role],rotation:clamp(raw.rotation,-180,180),x:clamp(raw.x??50,8,92),y:clamp(raw.y??50,8,92)};
    for(let i=0;i<40&&!fits(item,s);i++){item.x=50+(item.x-50)*.8;item.y=50+(item.y-50)*.8;}
    return fits(item,s)?item:null;
  }
  function text(raw,s){const value=String(raw?.value||'').normalize('NFC').replace(/[\u0000-\u001f\u007f]/g,'').trim();return {value:Array.from(value).slice(0,s.textLimit).join(''),font:font(raw?.font).id,position:s.themed?'bottom':positions.some(p=>p.id===raw?.position)?raw.position:'bottom',height:.6};}
  function restore(raw={}){
    const s=shape(raw?.shape),used=new Set(),items=[];let main=0,small=0;
    for(const entry of Array.isArray(raw?.items)?raw.items:[]){const item=normalizeItem(entry,s);if(!item||used.has(item.id))continue;if(item.role==='main'?(main>=s.maxMain):(small>=s.maxSmall))continue;used.add(item.id);items.push(item);if(item.role==='main')main++;else small++;}
    return {version:1,shape:s.id,bodySpecification:{mouldId:'SOAP-BODY-'+s.id.toUpperCase(),width:s.width,height:s.height,depth:s.depth,status:'pending'},color:color(raw?.color).id,featureColor:color(raw?.featureColor||'green').id,items,text:text(raw?.text,s)};
  }
  function add(raw,id,role,uid){const recipe=restore(raw),s=shape(recipe.shape),a=accessory(id);if(!a)throw Error('此配件不在皂制模具库中');if(s.themed&&role==='main')throw Error('特色皂型只可添加一个小配件');role=role==='main'?'main':'small';const cap=role==='main'?s.maxMain:s.maxSmall;if(recipe.items.filter(p=>p.role===role).length>=cap)throw Error(role==='main'?'最多放 1 个主装饰':'此皂型最多放 '+cap+' 个小点缀');
    const spots=role==='main'?[[50,43],[38,42],[62,42]]:[[28,64],[73,36],[50,35],[28,35],[70,64]];
    const candidate=spots.map(([x,y])=>normalizeItem({id:uid,accessoryId:id,role,size:a.sizes[role][0],x,y,rotation:0},s)).find(item=>item&&!recipe.items.some(other=>overlap(item,other,s)));
    if(!candidate)throw Error('当前空间不足，请先调整或删除已有配件');recipe.items.push(candidate);return recipe;
  }
  function change(raw,id,patch){const recipe=restore(raw),s=shape(recipe.shape);recipe.items=recipe.items.map(item=>item.id===id?normalizeItem({...item,...patch,id:item.id,accessoryId:item.accessoryId,role:item.role},s):item).filter(Boolean);return recipe;}
  function overlap(a,b,s){return Math.hypot((a.x-b.x)*s.width/100,(a.y-b.y)*s.height/100)<(a.size+b.size)/2+.5;}
  function textBox(recipe){const s=shape(recipe.shape),value=recipe.text.value,position=positions.find(p=>p.id===recipe.text.position);return {x:0,y:(50-position.y)/100*s.height,width:Array.from(value).length*4.2,height:5};}
  function issues(raw){const recipe=restore(raw),s=shape(recipe.shape),result=[];for(let i=0;i<recipe.items.length;i++)for(let j=i+1;j<recipe.items.length;j++)if(overlap(recipe.items[i],recipe.items[j],s))result.push('配件有重叠，请调整位置');if(recipe.text.value){const box=textBox(recipe);for(const item of recipe.items)if(Math.abs((item.x-50)/100*s.width-box.x)<item.size/2+box.width/2&&Math.abs((50-item.y)/100*s.height-box.y)<item.size/2+box.height/2)result.push('文字与配件有重叠，请调整位置');}return [...new Set(result)];}
  function setShape(raw,id){const old=restore(raw),s=shape(id),recipe=restore({...old,shape:s.id});return {recipe,removed:old.items.length-recipe.items.length,shortened:Array.from(old.text.value).length>Array.from(recipe.text.value).length};}
  function totalHeight(raw){const recipe=restore(raw),s=shape(recipe.shape);return s.depth+Math.max(recipe.text.value ? .6 : 0,...recipe.items.map(i=>i.height),s.reliefHeight);}
  function escape(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function svgPath(points){return points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+' '+(-y).toFixed(3)).join(' ')+'Z';}
  function featureSvg(recipe,s){const c=color(recipe.featureColor).hex;
    if(['leaf','orange','oval'].includes(s.id))return `<path d="${svgPath(outline('leaf',s.width*.3,s.height*.14))}" transform="translate(${s.width*.18} ${-s.height*.22}) rotate(-20)" fill="${c}" stroke="#879274" stroke-width=".4"/>`;
    if(s.id==='flower')return `<circle r="${s.width*.08}" fill="${c}"/>`;
    if(s.id==='mountain')return `<path d="${svgPath([[-s.width*.13,s.height*.14],[s.width*.02,s.height*.43],[s.width*.12,s.height*.14],[s.width*.04,s.height*.22],[-s.width*.02,s.height*.18]])}" fill="${c}"/>`;
    if(s.id==='wedge')return Array.from({length:5},(_,i)=>{const a=(i+1)*Math.PI/6;return `<path d="M0 ${s.height*.35}L${Math.cos(a)*s.width*.43} ${s.height*.35-Math.sin(a)*s.height*.8}" stroke="${color('cream').hex}" stroke-width="1"/>`;}).join('');return '';
  }
  function accessorySvg(id,size=28){const a=accessory(id);if(!a)return '';const path=svgPath(outline(a.outline==='ring'?'circle':a.outline==='leaves'?'leaf':a.outline,size,size)),green=['leaf','leaves'].includes(id),fill=green?'#A9B293':['snow','cloud','petal'].includes(id)?'#F1E5CF':'#EDB47D';if(id==='leaves')return `<svg viewBox="${-size*.6} ${-size*.6} ${size*1.2} ${size*1.2}" xmlns="http://www.w3.org/2000/svg">${[-1,1].map(sign=>`<path d="${svgPath(outline('leaf',size*.65,size*.42))}" transform="translate(${sign*size*.18} 0) rotate(${sign*26})" fill="#A9B293" stroke="#667052" stroke-width=".65"/>`).join('')}</svg>`;return `<svg viewBox="${-size*.6} ${-size*.6} ${size*1.2} ${size*1.2}" xmlns="http://www.w3.org/2000/svg"><path d="${path}" fill="${fill}" stroke="#9B744F" stroke-width=".65"/>${id==='ring'?`<circle r="${size*.27}" fill="#FAF7EF" stroke="#9B744F" stroke-width=".65"/>`:id==='slice'?Array.from({length:8},(_,i)=>`<path d="M0 0L${Math.cos(i*Math.PI/4)*size*.42} ${Math.sin(i*Math.PI/4)*size*.42}" stroke="#FFF3DA" stroke-width="1.2"/>`).join(''):green?`<path d="M${-size*.35} 0H${size*.35}" stroke="#667052" stroke-width=".8"/>`:''}</svg>`;}
  function previewSvg(raw,view='front'){
    const recipe=restore(raw),s=shape(recipe.shape),fill=color(recipe.color).hex;
    if(view==='side')return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 190" role="img" aria-label="侧面凸起高度示意"><rect x="75" y="24" width="${s.depth*3}" height="142" rx="9" fill="${fill}" stroke="#B09A7C"/>${s.id==='layered'?`<rect x="75" y="24" width="${s.depth*1.5}" height="142" rx="4" fill="${color(recipe.featureColor).hex}"/>`:''}${recipe.items.map(i=>`<rect x="${75+s.depth*3}" y="${24+i.y/100*142-i.size/s.height*71}" width="${i.height*3}" height="${i.size/s.height*142}" rx="2" fill="#EDB47D" stroke="#B09A7C"/>`).join('')}${recipe.text.value?`<rect x="${75+s.depth*3}" y="${24+(50-textBox(recipe).y/s.height*100)/100*142-5}" width="1.8" height="10" fill="#94754C"/>`:''}<path d="M75 180H${75+s.depth*3}" stroke="#667052"/><text x="120" y="187" text-anchor="middle" font-size="9" fill="#68442F">皂体 ${s.depth}mm · 凸起最高 ${totalHeight(recipe)-s.depth}mm</text></svg>`;
    const scale=2.5;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -110 240 220" role="img" aria-label="正面配件与文字预览"><g transform="scale(${scale})"><path d="${svgPath(outline(s.outline,s.width,s.height))}" fill="${fill}" stroke="#B09A7C" stroke-width=".6"/>${featureSvg(recipe,s)}${recipe.items.map(i=>`<g transform="translate(${(i.x-50)/100*s.width} ${(i.y-50)/100*s.height}) rotate(${i.rotation})">${accessorySvg(i.accessoryId,i.size).replace('<svg ','<svg x="'+(-i.size*.6)+'" y="'+(-i.size*.6)+'" width="'+i.size*1.2+'" height="'+i.size*1.2+'" ')}</g>`).join('')}${recipe.text.value?`<text x="0" y="${-textBox(recipe).y+1.5}" text-anchor="middle" font-family="${font(recipe.text.font).family}" font-size="4.2" fill="#94754C">${escape(recipe.text.value)}</text>`:''}</g></svg>`;
  }
  return {manufacturing,colors,shapes,accessories,fonts,positions,shape,color,accessory,font,outline,inside,footprint,fits,normalizeItem,restore,add,change,issues,setShape,totalHeight,textBox,svgPath,accessorySvg,previewSvg,escape};
});
