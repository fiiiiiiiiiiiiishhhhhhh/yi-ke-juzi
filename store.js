(function(root){
const Packaging=typeof module==='object'&&module.exports?require('./fruit-packaging-model'):FruitPackaging;
const defaults=[
 {id:'daily',name:'日常分享装',subtitle:'把日子过得有滋有味',spec:'5斤装',price:2990,stock:100,category:'日常分享',description:'一箱橘子，一家人的分享时刻。具体品种、甜度与采摘时间待确认。',active:true},
 {id:'gift',name:'心意礼盒装',subtitle:'给想念的人，寄一份心意',spec:'10斤装',price:5990,stock:60,category:'心意礼赠',description:'送给亲友的橘子礼盒。包装样式、净重与具体商品资料待确认。',active:true},
 {id:'family',name:'家庭囤货装',subtitle:'多一点分享，多一点欢喜',spec:'15斤装',price:7990,stock:80,category:'日常分享',description:'适合多人分享的演示规格。实际售卖规格及保鲜建议待确认。',active:true}
];
function initial(){return {products:JSON.parse(JSON.stringify(defaults)),cart:{},addresses:[],orders:[]};}
function total(state){return Object.entries(state.cart).reduce((sum,[id,q])=>{const p=state.products.find(p=>p.id===id);return sum+(p&&p.active?p.price*q:0);},0);}
function add(state,id,delta,packagingId){
 const p=state.products.find(p=>p.id===id&&(delta<0||p.active));if(!p)throw Error('商品已下架');
 const current=state.cart[id]||0,variants=Packaging.variants(state,p).map(v=>({...v}));
 const selected=Packaging.snapshot(p,packagingId),line=variants.find(v=>v.packaging.id===selected.id);
 if(delta<0&&packagingId&&!line)return;
 const available=delta<0&&packagingId?(line?.quantity||0):current;
 const actual=delta<0?-Math.min(-delta,available):Math.min(delta,99-current,p.stock-current);
 if(delta>0&&actual<=0)throw Error('已达到库存或数量上限');
 if(actual>0){if(line)line.quantity+=actual;else variants.push({packaging:selected,quantity:actual});}
 else if(actual<0){let left=-actual;const targets=packagingId?[line]:variants;for(const v of targets){const take=Math.min(v.quantity,left);v.quantity-=take;left-=take;if(!left)break;}}
 const q=current+actual;if(q)state.cart[id]=q;else delete state.cart[id];
 state.fruitCartVariants={...state.fruitCartVariants,[id]:variants.filter(v=>v.quantity>0)};if(!q)delete state.fruitCartVariants[id];
}
function lines(state){return Object.entries(state.cart).flatMap(([id,quantity])=>{const p=state.products.find(x=>x.id===id);if(!p)return [];return Packaging.variants(state,p).map(v=>({...p,quantity:v.quantity,packaging:{...v.packaging}}));});}

function place(state,addressId,note,giftCard=null){if(giftCard){if(typeof giftCard.message!=='string'||!giftCard.message.trim()||giftCard.message.length>120||typeof giftCard.from!=='string'||giftCard.from.length>30)throw Error('请填写120字以内的心意卡内容，落款最多30字');giftCard={message:giftCard.message.trim(),from:giftCard.from.trim()};}const address=state.addresses.find(a=>a.id===addressId);if(!address)throw Error('请选择收货地址');const entries=Object.entries(state.cart);if(!entries.length)throw Error('购物袋为空');const items=entries.map(([id,quantity])=>{const p=state.products.find(p=>p.id===id);if(!p||!p.active||quantity<1||quantity>p.stock||!Number.isInteger(quantity))throw Error('商品库存或状态变化，请重新确认购物袋');return Packaging.variants(state,p).map(v=>({id,name:p.name,spec:p.spec,price:p.price,quantity:v.quantity,packaging:{...v.packaging}}));}).flat();const order={id:'DY'+Date.now().toString()+Math.random().toString(36).slice(2,5).toUpperCase(),createdAt:new Date().toISOString(),status:'待处理',items,address:{...address},note:note||'',giftCard,total:items.reduce((s,p)=>s+p.price*p.quantity,0),shipping:0};items.forEach(i=>state.products.find(p=>p.id===i.id).stock-=i.quantity);state.orders.unshift(order);state.cart={};state.fruitCartVariants={};return order;}
function cancel(state,id){const order=state.orders.find(o=>o.id===id);if(!order||order.status!=='待处理')throw Error('此订单无法取消');order.status='已取消';order.items.forEach(i=>{const p=state.products.find(p=>p.id===i.id);if(p)p.stock+=i.quantity;});}
const api={initial,total,add,lines,place,cancel};if(typeof module!=='undefined')module.exports=api;else root.OrangeStore=api;
})(typeof window!=='undefined'?window:globalThis);
