// 필살기 전용 그림 붓. 기술이 만든 경로를 그대로 써서 면마다 입체감을 주고 가느다란 날의 등과 날끝을 가른다.
// 배경이나 인물을 다시 그리지 않는다. 조각이나 난수를 추가하지 않고 같은 캔버스에 한 번에 그린다.
(function (K) {
'use strict';
if (!K || typeof document==='undefined') return;
var pens=new WeakMap(), tones=new Map();
function tint(c,r,g,b,a){
  return 'rgb('+Math.round((c>>16)*(1-a)+r*a)+','+Math.round(((c>>8)&255)*(1-a)+g*a)+','+Math.round((c&255)*(1-a)+b*a)+')';
}
function ramp(color){
  var v=tones.get(color);
  if(v)return v;
  if(typeof color!=='string' || !/^#[0-9a-f]{6}$/i.test(color))return null;
  var rgb=parseInt(color.slice(1),16);
  // 실루엣의 먹선과 흰 섬광을 덧칠하지 않는다.
  var luma=(rgb>>16)*.3+((rgb>>8)&255)*.59+(rgb&255)*.11;
  if(luma<46 || luma>238)return null;
  v={top:tint(rgb,255,255,240,.48),lit:tint(rgb,255,250,226,.19),
     shade:tint(rgb,33,18,59,.18),deep:tint(rgb,14,14,40,.39)};
  if(tones.size>=256)tones.clear();
  tones.set(color,v);
  return v;
}
function Pen(g){
  this.g=g;
  this.canvas=g.canvas;
  this.reset();
  // 기울이기와 자르기는 원래 경로의 좌표계를 쓴다.
  var a=['save','restore','clip','scale','rotate','translate','transform','setTransform','getTransform',
    'closePath','fillRect','strokeRect','drawImage','setLineDash','createLinearGradient','createRadialGradient'];
  for(var i=0;i<a.length;i++)if(g[a[i]])this[a[i]]=g[a[i]].bind(g);
}
var P=Pen.prototype;
['fillStyle','strokeStyle','globalAlpha','globalCompositeOperation','lineWidth','lineCap','lineJoin','lineDashOffset','imageSmoothingEnabled'].forEach(function(k){
  Object.defineProperty(P,k,{get:function(){return this.g[k];},set:function(v){this.g[k]=v;}});
});
P.reset=function(){this.x0=this.y0=Infinity;this.x1=this.y1=-Infinity;};
P.beginPath=function(){this.reset();this.g.beginPath();};
P.point=function(x,y){
  if(x<this.x0)this.x0=x;
  if(x>this.x1)this.x1=x;
  if(y<this.y0)this.y0=y;
  if(y>this.y1)this.y1=y;
};
P.moveTo=function(x,y){this.point(x,y);this.g.moveTo(x,y);};
P.lineTo=function(x,y){this.point(x,y);this.g.lineTo(x,y);};
P.quadraticCurveTo=function(a,b,x,y){this.point(a,b);this.point(x,y);this.g.quadraticCurveTo(a,b,x,y);};
P.bezierCurveTo=function(a,b,c,d,x,y){this.point(a,b);this.point(c,d);this.point(x,y);this.g.bezierCurveTo(a,b,c,d,x,y);};
P.ellipse=function(x,y,w,h,rot,a,b,ccw){this.point(x-w,y-h);this.point(x+w,y+h);this.g.ellipse(x,y,w,h,rot,a,b,ccw);};
P.arc=function(x,y,r,a,b,ccw){this.point(x-r,y-r);this.point(x+r,y+r);this.g.arc(x,y,r,a,b,ccw);};
P.rect=function(x,y,w,h){this.point(x,y);this.point(x+w,y+h);this.g.rect(x,y,w,h);};
P.fill=function(){
  var g=this.g, w=this.x1-this.x0, h=this.y1-this.y0, a=g.globalAlpha;
  if(w<4 || h<4 || w+h<13 || a<.08 || this.left<=0 || arguments.length)return g.fill.apply(g,arguments);
  var color=g.fillStyle, ink=ramp(color);
  if(!ink)return g.fill();
  this.left--;
  // 고유색이 가운데를 차지한다. 윗모서리의 얇은 반사광과 아랫면의 경계는 또렷하게 끊는다.
  // 긴 물결이나 펼친 날개는 양 끝까지 같은 빛이 닿게 기울기를 줄인다.
  var x=(this.x0+this.x1)*.5, dx=Math.min(w*.38,h*.6,h*h*.55/w);
  var grad=g.createLinearGradient(x-dx*.5,this.y0,x+dx*.5,this.y1);
  grad.addColorStop(0,ink.top);grad.addColorStop(.12,ink.top);
  grad.addColorStop(.125,ink.lit);grad.addColorStop(.34,ink.lit);
  grad.addColorStop(.345,color);grad.addColorStop(.65,color);
  grad.addColorStop(.655,ink.shade);grad.addColorStop(.84,ink.shade);
  grad.addColorStop(.845,ink.deep);grad.addColorStop(1,ink.deep);
  g.fillStyle=grad;g.fill();g.fillStyle=color;
};
P.stroke=function(){
  var g=this.g,w=g.lineWidth,a=g.globalAlpha;
  if(w<1.2 || a<.12 || this.left<=0 || this.x1-this.x0+this.y1-this.y0<9 || arguments.length)return g.stroke.apply(g,arguments);
  var c=g.strokeStyle,ink=ramp(c);
  if(!ink)return g.stroke();
  this.left--;
  g.save();
  g.lineJoin='round';g.lineWidth=w+Math.min(1.35,w*.74);
  g.globalAlpha=a*a*.8;g.strokeStyle=ink.deep;g.stroke();
  g.restore();g.stroke();
  if(w>=2.2){
    g.strokeStyle=ink.top;g.lineWidth=w*.32;g.stroke();
    g.strokeStyle=c;g.lineWidth=w;
  }
};
K.paint=function(g,W){
  if(g instanceof Pen || !W || DS.ultMotion.compact(W) || !g.canvas || !g.createLinearGradient)return g;
  var pen=pens.get(g);
  if(!pen){pen=new Pen(g);pens.set(g,pen);}
  if(pen.left===undefined || pen.clock!==W.time){pen.clock=W.time;pen.left=40;}
  pen.reset();
  return pen;
};
})(DS.sk2);
