(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FruitPackaging=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const designs=[
    {id:'carry-5',name:'纸质手提箱',weight:5,net:'2.5 kg / 5斤',image:'/yi-ke-juzi/assets/fruit-packaging/carry-5.png',note:'纸质提手 · 橘色山形图案'},
    {id:'gift-5',name:'橘香礼盒',weight:5,net:'2.5 kg / 5斤',image:'/yi-ke-juzi/assets/fruit-packaging/gift-5.png',note:'叶绿丝带 · 分格果托'},
    {id:'carry-10',name:'织带手提箱',weight:10,net:'5 kg / 10斤',image:'/yi-ke-juzi/assets/fruit-packaging/carry-10.png',note:'叶绿织带 · 橘色底边'},
    {id:'carry-15',name:'加宽织带手提箱',weight:15,net:'7.5 kg / 15斤',image:'/yi-ke-juzi/assets/fruit-packaging/carry-15.png',note:'加宽织带 · 橘色底边'}
  ];
  function weight(spec){const matches=[...String(spec??'').matchAll(/(\d+(?:\.\d+)?)\s*(斤|kg|千克|公斤)/gi)];if(!matches.length||/[-~～至到]/.test(String(spec)))return null;const values=[...new Set(matches.map(([,n,u])=>Number(n)*(u==='斤'?1:2)))];return values.length===1&&[5,10,15].includes(values[0])?values[0]:null;}
  function choices(product){return designs.filter(d=>d.weight===weight(product.spec));}
  function snapshot(product,key){const list=choices(product);if(!list.length){if(key&&key!=='pending')throw Error('此规格包装待确认，请重新选择。');return {id:'pending',name:'包装待确认',net:product.spec,image:''};}const found=list.find(d=>d.id===key)||(!key?list[0]:null);if(!found)throw Error('包装与鲜果规格不一致，请重新选择。');return {...found};}
  function variants(state,product){
    const total=state.cart[product.id]||0;if(!total)return [];
    const result=[];let sum=0;
    for(const raw of Array.isArray(state.fruitCartVariants?.[product.id])?state.fruitCartVariants[product.id]:[]){try{if(!Number.isInteger(raw?.quantity)||raw.quantity<1)continue;const packaging=snapshot(product,raw.packaging?.id),same=result.find(r=>r.packaging.id===packaging.id);if(same)same.quantity+=raw.quantity;else result.push({packaging,quantity:raw.quantity});sum+=raw.quantity;}catch{}}
    return sum===total?result:[{packaging:snapshot(product),quantity:total}];
  }
  return {designs,weight,choices,snapshot,variants};
});
