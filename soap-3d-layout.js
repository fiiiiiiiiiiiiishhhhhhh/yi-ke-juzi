(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Soap3DLayout=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function mapping(zone,width,height){const scale=Math.min(width*.78/zone.w,height*.70/zone.h);return {scale,width:zone.w*scale,height:zone.h*scale,cx:zone.x+zone.w/2,cy:zone.y+zone.h/2};}
  function toWorld(item,map){return {x:(item.x-map.cx)*map.scale,y:(map.cy-item.y)*map.scale,size:item.size*map.scale,rotation:-item.rotation*Math.PI/180};}
  function toLayout(point,map){return {x:map.cx+point.x/map.scale,y:map.cy-point.y/map.scale};}
  function texturePlacement(item,map,width,height){const point=toWorld(item,map);return {x:(point.x/map.width+.5)*width,y:(.5-point.y/map.height)*height,w:point.size/map.width*width,h:point.size/map.height*height,rotation:item.rotation*Math.PI/180};}
  return {mapping,toWorld,toLayout,texturePlacement};
});
