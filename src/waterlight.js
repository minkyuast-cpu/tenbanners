// 물가의 작은 생명은 물결 위, 발밑 표시 아래에만 그려서 전투의 신호를 가리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, draw = V.drawWater;
var marsh = {grass:1,lake:1,jungle:1,swamp:1,ruins:1,highland:1};
var dusk = {tomb:1,styx:1,nether:1,plague:1,rot:1,blood:1,palace:1};
var tint = {moon:'#def2ff',snow:'#cafeff',sky:'#ffe4ff',desert:'#fff0b0',canyon:'#ffdea4',coast:'#fffdeb',swamp:'#dcffa3'};
function ripple(g,x,y,r,a) {
  g.globalAlpha = a;
  g.beginPath();
  g.ellipse(x,y,r,r*.42,0,.15,2.57);
  g.moveTo(x-r*.9991,y+r*.0175); g.ellipse(x,y,r,r*.42,0,3.1,5.7);
  g.stroke();
}
function reeds(g,x,y,w) {
  g.save(); g.translate(x,y);
  g.globalAlpha=.42; g.fillStyle='#0b3141';
  g.beginPath(); g.ellipse(0,0,3.3,1,0,0,6.29); g.fill();
  g.globalAlpha=.60; g.fillStyle='#194c48'; g.beginPath();
  g.moveTo(-1.7,0);g.lineTo(-3+w,-5);g.lineTo(-.4,-1.9);g.lineTo(.3+w,-7.3);
  g.lineTo(1,-2);g.lineTo(3.5+w,-4);g.lineTo(1.3,0);g.fill();
  g.strokeStyle='#a9da72'; g.lineWidth=.55;
  g.beginPath();g.moveTo(-1,0);g.lineTo(-2+w,-3.9);g.moveTo(.1,0);g.lineTo(.25+w,-6);g.moveTo(1,0);g.lineTo(3+w,-3.7);g.stroke();
  g.fillStyle='#ffd585';g.beginPath();g.ellipse(w+.25,-6.5,.63,1.15,0,0,6.29);g.fill();g.restore();
}
// 두 칸에 걸친 타원을 따라 헤엄친다. 넓은 물에서만 물고기가 나오며, 세로로 긴 강에서는 축을 바꾼다.
function fish(g,x,y,t,h,vertical,ink) {
  var a = t*(.48+(h%7)*.047)+h%17, u=Math.sin(a), v=Math.cos(a), tail=Math.sin(t*7+h)*1.25;
  g.save();g.translate(x,y);
  if(vertical)g.rotate(1.5708);
  g.translate(8+8*u,2.1*v);g.rotate(Math.atan2(-2.1*u,8*v));
  g.fillStyle=ink;g.globalAlpha=.42+.09*u;g.beginPath();
  g.moveTo(3,0);g.quadraticCurveTo(2,-2.8,-2.6,0);
  g.lineTo(-4.6,tail-1.6);g.lineTo(-4.1,tail);g.lineTo(-4.6,tail+1.6);
  g.lineTo(-2.6,.15);g.quadraticCurveTo(2,2.7,3,0);g.fill();
  g.globalAlpha=.58;g.fillStyle='#b4e7cd';g.beginPath();g.ellipse(1.1,-.5,.76,.3,0,0,6.29);g.fill();
  g.restore();
}
V.drawWater = function(g) {
  draw.call(this,g);
  if (!DS.G || DS.G.view!==this || !this.wet || this.wetN<=this.lavaN || this.lowFx || this.lite || DS.ART==='pixel' || DS.gfxOpt && DS.gfxOpt.water===0) return;
  var wet=this.wet, w=this.mw, m=this.theme, dark=dusk[m], grass=marsh[m], t=this.calmN || DS.fxFreeze ? 0 : this.time;
  var left=Math.max(0,Math.floor(this.cam.x/16)-1), top=Math.max(0,Math.floor(this.cam.y/16)-1);
  var right=Math.min(w,Math.ceil((this.cam.x+this.W/this.k)/16)), bottom=Math.min(this.mh,Math.ceil((this.cam.y+this.H/this.k)/16));
  var i,x,y,h,X,Y,p,s,n=0,f=0;
  g.save();g.strokeStyle=g.fillStyle=tint[m] || (dark?'#bdabe2':'#b7ffef');g.lineWidth=.43;
  // 칸마다 발동할 때를 고정해 화면을 움직여도 같은 물결이 이어지게 한다.
  for(y=top;y<bottom && n<48;y++)for(x=left;x<right && n<48;x++){
    i=y*w+x;if(wet[i]!==1)continue;
    h=(Math.imul(x+27,73856093)^Math.imul(y+21,19349663))>>>0;
    X=x*16+8;Y=y*16+8;
    if(y>0 && !wet[i-w] && (h&3)!==1){
      s=Math.sin(t*1.25+(h>>8&31));
      if(grass && (h&4))reeds(g,X+(h>>6&3)-2,Y-1,.5*s);
      else {
        g.globalAlpha=(dark ? .21:.47)+.12*s;
        g.beginPath();g.moveTo(X-5,Y-5+s);g.quadraticCurveTo(X-2,Y-4+s,X+1,Y-5+s);
        g.moveTo(X+2,Y-5.5+s);g.lineTo(X+4,Y-6+s);g.stroke();
      }
      n++;
    }
    if(h%17===1 && f<5 && !dark){
      if(x+1<w && wet[i+1]===1){fish(g,X,Y,t,h,false,'#072943');f++;}
      else if(wet[i+w]===1){fish(g,X,Y,t,h,true,'#072943');f++;}
    }
    if(h%5!==2)continue;
    p=(t*.18+(h>>>8)%100*.01)%1;
    if(p<.43){
      s=p/.43;ripple(g,X,Y,1+s*6,(dark ? .38:.60)*(1-s));
      if(s>.28)ripple(g,X,Y,s*5-1,(dark ? .23:.42)*(1-s));
      n++;
    }
  }
  g.restore();
};
})();
