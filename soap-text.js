(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SoapText=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const limit=40;
  const fonts=[{id:'song',label:'宋体',family:'"SimSun", "Noto Serif SC", serif'},{id:'hei',label:'黑体',family:'"Microsoft YaHei", "Noto Sans SC", sans-serif'},{id:'kai',label:'楷体',family:'"KaiTi", "STKaiti", "SimSun", serif'}];
  const positions=[{id:'top',label:'上方',y:.28},{id:'center',label:'居中',y:.5},{id:'bottom',label:'下方',y:.72}];
  const font=id=>fonts.find(f=>f.id===id)||fonts[0],position=id=>positions.find(p=>p.id===id)||positions[2];
  function normalize(raw={}){return {value:Array.from(String(raw?.value??'').normalize('NFC').replace(/[\r\n\t]/g,' ').replace(/[\u0000-\u001f\u007f]/g,'')).slice(0,limit).join(''),font:font(raw?.font).id,position:position(raw?.position).id};}
  return {limit,fonts,positions,font,position,normalize};
});
