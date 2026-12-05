// Packaging choices live in the purchase sheet; old URLs open the fruit catalog.
const fruitPackagingDesigns=FruitPackaging.designs;
const fruitPackagingWeight=FruitPackaging.weight;
const fruitPackagingMatches=FruitPackaging.choices;
function fruitPackagingPage(){return fruitShopPage();}
document.addEventListener('click',event=>{const button=event.target.closest('[data-fruit-packaging]');if(!button)return;const design=fruitPackagingDesigns.find(item=>item.id===button.dataset.fruitPackaging);if(!design)return;showModal(`<div class="merch-zoom fruit-packaging-zoom"><h2>${design.name} · ${design.net}</h2><img src="${design.image}" alt="阳光一号 ${design.name} 包装方案，图示净含量${design.net}"><p class="muted">你提供的包装效果参考 · ${design.note}</p></div>`);});
