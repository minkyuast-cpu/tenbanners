// 연속 처치와 달리 같은 사람이 같은 순간에 쓰러뜨린 수만 센다.
// 결과나 기록은 바꾸지 않는다. 싸움 그림이 지나가는 동안만 발밑에 깃발을 건다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View) return;
var V=DS.View.prototype, handle=V.handle, text=V.drawText;
function active(v) {
  var g=DS.G, s=v.sim;
  return g && g.view===v && s && g.sim===s && !g.quiet && !g.ending && !s.result && !s.expRound &&
    (s.mode==='scn' || s.mode==='zone') && DS.ART==='new' && !v.lite && !v.lowFx && !v.calmN &&
    !v.dz && !(v.finT>0) && !DS.fxLite() && !DS.calmFx() && DS.cineMode()!=='off';
}
V.handle=function (events) {
  var out=handle.apply(this,arguments), s=this.sim, p=this.salute, list, best, i, j, a, b, e, item;
  if (p && p.scene===this.vu && this.time<p.next) return out;
  for (i=0;i<events.length;i++) {
    e=events[i];
    if (e.t!=='die' || e.flee) continue;
    if (!list) {
      if (!active(this)) return out;
      list=[];
    }
    a=this.vu[e.by]; b=s.byId[e.id];
    if (b && (b.side==='ally' || b.role==='boss')) return out;
    if (!a || a.u.dead || a.u.side!=='ally' || a.u.role==='boss' || !b || b.side!=='enemy' ||
        b.fake || b.deadT==null || !this.onScreen(a.x,a.y)) continue;
    // 화면 한 장에 시계가 여러 번 가기도 한다. 서로 다른 순간의 처치를 더하지 않는다.
    for (j=0;j<list.length;j++) if (list[j].owner===a && list[j].stamp===b.deadT) break;
    if (j===list.length) list.push({owner:a,stamp:b.deadT,n:0,ids:Object.create(null)});
    item=list[j];
    if (item.ids[b.id]) continue;
    item.ids[b.id]=true; item.n++;
    if (item.n>=2 && (!best || item.n>best.n || (item.n===best.n && a.u.id===this.sel))) best=item;
  }
  if (best) {
    best.scene=this.vu; best.start=this.time; best.next=this.time+2;
    this.salute=best;
  }
  return out;
};
// 연계 띠, 연속 처치, 이름표에 자리를 내준다. 예고나 유닛에 걸치면 표시를 쉰다.
function room(v,p,x,y) {
  var k=v.k, s=v.sim, i, a, u, xx, yy;
  if (x<49 || x>v.W-49 || y<v.inset.top+128 || y>v.H-v.inset.bottom-25) return false;
  var l=Math.floor((v.cam.x+(x-46)/k)/16), r=Math.floor((v.cam.x+(x+46)/k)/16);
  var t=Math.floor((v.cam.y+(y-18)/k)/16), b=Math.floor((v.cam.y+(y+18)/k)/16);
  for (yy=Math.max(0,t);yy<=Math.min(s.h-1,b);yy++) for (xx=Math.max(0,l);xx<=Math.min(s.w-1,r);xx++) {
    i=yy*s.w+xx;
    if (s.dz.ally[i] || s.dz.enemy[i]) return false;
  }
  for (i=0;i<s.units.length;i++) {
    u=s.units[i]; a=v.vu[u.id];
    if (!a || a===p.owner || u.dead) continue;
    if (Math.abs((a.x*16+8-v.cam.x)*k-x)<46+(u.fw||1)*8*k &&
        Math.abs((a.y*16+8-v.cam.y)*k-y)<19+(u.fh||1)*11*k) return false;
  }
  return true;
}
function pennant(g,p,x,y,t) {
  var k=1-.2*Math.pow(Math.max(0,1-t*9),2);
  g.save();
  g.translate(Math.round(x),Math.round(y)); g.scale(k,k);
  g.globalAlpha*=Math.min(1,t*20,(.8-t)*5);
  function poly(c,d) {
    g.fillStyle=c; g.beginPath(); g.moveTo(d[0],d[1]);
    for (var i=2;i<d.length;i+=2) g.lineTo(d[i],d[i+1]);
    g.fill();
  }
  poly('#140e21',[-43,-11,34,-11,40,0,34,12,-43,12,-37,0]);
  poly('#e9b35c',[-42,-10,27,-10,27,10,-42,10,-36,0]);
  poly('#702235',[-40,-9,27,-9,27,9,-40,9,-35,0]);
  poly('#481526',[-35,0,27,0,27,9,-40,9]);
  poly('#392030',[24,-16,40,-8,40,8,24,16,9,8,9,-8]);
  poly('#f8c460',[24,-15,39,-7,39,7,24,15,10,7,10,-7]);
  poly('#ffedb9',[24,-15,39,-7,24,-4,10,-7]);
  poly('#592335',[24,-12,36,-6,36,6,24,12,13,6,13,-6]);
  g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#fff2cb';
  g.font='bold 12px "TB Body B",sans-serif'; g.fillText('한 번에',-12,1,40);
  g.fillStyle='#ffdb74'; g.font='bold 17px "TB Body B",sans-serif'; g.fillText(p.n,24,1,21);
  if (t<.36) {
    var d=5*Math.sin(t*Math.PI/.36);
    g.translate(37,-7); poly('#fff6d9',[0,-d*1.5,1,-1,d,0,1,1,0,d*1.5,-1,1,-d,0,-1,-1]);
  }
  g.restore();
}
V.drawText=function (g,dt) {
  var p=this.salute;
  if (p) {
    var a=p.owner, t=this.time-p.start;
    if (p.scene!==this.vu || a!==this.vu[a.u.id] || t<0 || this.time>=p.next) this.salute=null;
    else if (t<.8 && !a.u.dead && active(this)) {
      var pt=this.screenOf(a.x,a.y), x=pt.x, y=pt.y+8*this.k+34;
      if (room(this,p,x,y)) pennant(g,p,x,y,t);
    }
  }
  return text.apply(this,arguments);
};
})();
