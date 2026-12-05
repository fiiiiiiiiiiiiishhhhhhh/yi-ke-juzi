// Shared, local catalog suggestions. Rendering does not track or change shopping data.
function recommendationProducts(route){
  let current='';
  try{current=decodeURIComponent(route[0]==='shop'&&route[1]==='merch'?(route[2]||''):(route[1]||''));}catch{}
  const fruitDetail=route[0]==='product';
  const merchDetail=route[0]==='merch'||route[0]==='custom'||(route[0]==='shop'&&route[1]==='merch');
  const fruits=state.products.filter(p=>p.active&&p.stock>0&&!(fruitDetail&&p.id===current)).map(p=>({id:p.id,name:p.name,image:productImage(p),url:'#product/'+encodeURIComponent(p.id),category:fruitCatalogCategory(p),description:p.spec,price:'¥'+money(p.price),note:'演示价格 / 箱'}));
  const merchandise=merchDesigns.filter(p=>!(merchDetail&&p.id===current)).map(p=>({id:p.id,name:p.name,image:p.image,url:'#shop/merch/'+encodeURIComponent(p.id),category:p.kind,description:p.series+' · '+p.form,price:'价格待定',note:'可选款式'}));
  const groups=merchDetail?[merchandise,fruits]:[fruits,merchandise],products=[];
  for(let i=0;i<Math.max(...groups.map(g=>g.length));i++)for(const group of groups)if(group[i])products.push(group[i]);
  return products.slice(0,6);
}
function productRecommendations(route){
  const products=recommendationProducts(route);if(!products.length)return '';
  return `<section class="recommendations" aria-labelledby="recommendations-title" data-product-recommendations><div class="recommendations-heading"><span></span><h2 id="recommendations-title">${productDetailIcon('star')}猜你喜欢</h2><span></span></div><p class="recommendations-subtitle">挑一份橘甜，也带一点喜欢的小物</p><div class="recommendations-grid">${products.map(p=>`<article class="recommendation-card"><a href="${p.url}" aria-label="查看推荐商品：${esc(p.name)}"><div class="recommendation-image"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy" decoding="async"><span>${esc(p.category)}</span></div><div class="recommendation-copy"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="recommendation-price"><strong>${p.price}</strong><small>${p.note}</small></div></div></a></article>`).join('')}</div><a class="recommendations-more" href="#shop">去逛全部商品 ${productDetailIcon('chevron')}</a></section>`;
}
