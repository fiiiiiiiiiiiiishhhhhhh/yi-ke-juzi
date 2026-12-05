(function(root){
  'use strict';
  const key='dayi-family-studio-v1';
  const themes=[
    {id:'leaf',label:'新叶的发现',color:'#537653',light:'#E6EDDC',prompt:'仔细看看一片叶子：它的形状、颜色，哪里最特别？',talk:'问问家人：你小时候见过什么样的果树？'},
    {id:'flower',label:'橘花的问候',color:'#9B7845',light:'#F2E8D3',prompt:'想象给一朵橘花画张名片，你会怎样介绍它？',talk:'一起聊聊：什么气味会让你想起一个地方？'},
    {id:'fruit',label:'丰收的分享',color:'#BF642F',light:'#F7E3CA',prompt:'如果有一篮橘子，你想把它分享给谁？为什么？',talk:'问问家人：你最想感谢谁？一起留一句话。'}
  ];
  const sources={gift:'心意礼盒装',daily:'日常分享装',family:'家庭囤货装','orange-paper':'DIY 笔记本','orange-sachet':'橘香香包','orange-soap':'橘香清洁皂'};
  const limits={child:36,adult:48,recipient:12,from:20};
  function clean(value,max){return Array.from(typeof value==='string'?value.replace(/[\u0000-\u001f\u007f]/g,' '):'').slice(0,max).join('');}
  function normalize(raw){raw=raw&&typeof raw==='object'?raw:{};const out={theme:themes.some(t=>t.id===raw.theme)?raw.theme:'fruit',source:Object.prototype.hasOwnProperty.call(sources,raw.source)?raw.source:''};for(const field of Object.keys(limits))out[field]=clean(raw[field],limits[field]);return out;}
  function theme(card){return themes.find(t=>t.id===normalize(card).theme);}
  function validate(card){if(!normalize(card).child.trim())throw Error('先写一句孩子的发现或心意，再保存作品。');}
  function restore(raw){raw=raw&&typeof raw==='object'?raw:{};return {draft:normalize(raw.draft),works:Array.isArray(raw.works)?raw.works.filter(w=>w&&typeof w.id==='string'&&w.id.length<80&&typeof w.child==='string'&&w.child.trim()).slice(0,8).map(w=>({...normalize(w),id:w.id,date:clean(w.date,10)})):[]};}
  function saved(raw,card,now){validate(card);const data=restore(raw),date=new Date(now||Date.now()),work={...normalize(card),id:'F'+date.getTime().toString(36)+Math.random().toString(36).slice(2,6),date:new Date(date.getTime()+8*3600000).toISOString().slice(0,10)};const signature=c=>JSON.stringify(normalize(c));return {draft:normalize(card),works:[work,...data.works.filter(w=>signature(w)!==signature(card))].slice(0,8)};}
  function gift(card){const c=normalize(card);validate(c);const message=[c.recipient.trim()?'送给'+c.recipient.trim()+'：':'', '我的心意：'+c.child.trim(),c.adult.trim()?'家人的话：'+c.adult.trim():''].filter(Boolean).join('\n');if(message.length>120)throw Error('共创文字较长，订单心意卡最多120字。请精简后再带入，原作品仍可完整保存。');return {enabled:true,message,from:c.from.trim()};}
  function draw(ctx,raw){
    const c=normalize(raw),t=theme(c),W=1200,H=900;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#FFF9ED';ctx.fillRect(0,0,W,H);ctx.fillStyle=t.light;ctx.fillRect(0,0,W,220);ctx.fillStyle=t.color;ctx.fillRect(50,265,5,530);
    const circle=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();};
    const leaf=(x,y,scale)=>{ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.fillStyle='#638554';ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-5,-70,100,-90,100,-90);ctx.bezierCurveTo(110,-20,40,5,0,0);ctx.fill();ctx.restore();};
    if(c.theme==='fruit'){circle(1035,125,64,'#EE913D');leaf(1030,65,.6);}
    else if(c.theme==='flower'){for(let i=0;i<5;i++){const a=i*Math.PI*2/5;circle(1035+Math.cos(a)*40,120+Math.sin(a)*40,30,'#FFFEF7');}circle(1035,120,16,'#E7B554');}
    else{leaf(980,175,1.2);leaf(980,140,-.65);}
    ctx.fillStyle=t.color;ctx.font='22px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('邑颗橘子  /  一起做的礼物',65,68);ctx.font='bold 52px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('把我们的话，放进礼物里',65,145);ctx.font='24px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText(c.source?'为「'+sources[c.source]+'」而作':t.label+' · 橘乡随礼卡',68,193);
    ctx.fillStyle='#73543A';ctx.font='27px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText(c.recipient.trim()?'送给 '+c.recipient.trim():'送给我们惦记的人',90,300);
    function text(value,y,maxLines){ctx.font='32px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillStyle='#304B36';const lines=[];let line='';for(const ch of Array.from(value)){if(ctx.measureText(line+ch).width>990){lines.push(line);line=ch;}else line+=ch;}if(line)lines.push(line);lines.slice(0,maxLines).forEach((s,i)=>ctx.fillText(s,90,y+i*48));}
    ctx.fillStyle=t.color;ctx.font='22px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('孩子想说的话',90,370);text(c.child.trim()||'告诉收到礼物的人：这是我们一起选的。',425,2);
    ctx.fillStyle=t.color;ctx.font='22px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('家人的一句话',90,565);text(c.adult.trim()||'一起聊一聊，留下一句共同的回忆。',620,2);
    ctx.fillStyle='#73543A';ctx.font='25px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText(c.from.trim()?'一起创作：'+c.from.trim():'一次探索，一份共同的心意。',90,790);ctx.fillStyle='#7D816E';ctx.font='20px Microsoft YaHei, PingFang SC, sans-serif';ctx.fillText('从一颗橘子开始，认识乡土，学会分享。',90,850);
  }
  const api={key,themes,sources,limits,normalize,theme,validate,restore,saved,gift,draw};if(typeof module==='object'&&module.exports)module.exports=api;else root.FamilyStudio=api;
})(typeof globalThis!=='undefined'?globalThis:this);
