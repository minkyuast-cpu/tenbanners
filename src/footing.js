// 한 칸의 각도. 적을 직접 짚으면 첫 평타가 닿는 마지막 한 걸음에서 장비와 지형을 함께 본다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var dir=[[1,0],[-1,0],[0,1],[0,-1]];
var words={
  pierce:['관통 · 뒤 한 명','한 발에 둘','화살은 한 발 썼는데 장부엔 둘이네.'],
  hill:['고지 · 사거리 +1','한 칸 더 멀리','발끝은 여기. 화살 끝은 저기.'],
  water:['물 위 · 공격 +25%','물살을 타다','물 만났다는 게 이 맛이지.'],
  cover:['곁에서 엄호','어깨를 맞대고','비 맞을 땐 나도 좀 씌워 줘.'],
  lone:['홀로 · 두 칸 밖','혼자 선 자리','무서워서 그래. 거기서 응원 좀 해 줘.'],
  banner:['깃발 곁으로','같은 깃발 아래','한 뼘만 더 이쪽으로. 그래, 거기야.']
};
function clear(s,u,j) {
  return !s.dz.ally[j] && !(s.kind[j]==='lava' && s.burns(u)) &&
    !s.hz.some(function(h){return h.t>0 && h.side!==u.side && h.y*s.w+h.x===j;});
}
function benefit(s,u,v,x,y) {
  var edge=DS.fpNear(v,x,y), fx=u.fx || {}, land=s.kindAt(x,y), k, other;
  var back=fx.pierce && s.pierceAt(u,x,y,edge,v);
  if(back && !back.unit.veil) { k='pierce'; other=back.unit; }
  else if(u.atkKind==='arrow' && land==='hill' && DS.fpTile(x,y,v)>s.reachAt(u,x,y)-1) k='hill';
  else if(u.passive==='marine' && (land==='ford'||land==='water')) k='water';
  else {
    var close=false, friend, flag;
    for(var i=0;i<s.units.length;i++) {
      var a=s.units[i];
      if(a===u||a.dead||a.side!=='ally'||a.role!=='cmd')continue;
      var dist=DS.fpTile(x,y,a);
      if(dist<=2)close=true;
      if(a.veil)continue;
      if(dist===1 && (fx.cover || a.fx && a.fx.cover) && (!friend || a.hp/a.mhp<friend.hp/friend.mhp)) friend=a;
      if(dist<=2 && (fx.banner || a.fx && a.fx.banner))flag=a;
    }
    if(fx.lone && !close)k='lone';
    else if(friend){ k='cover';other=friend; }
    else if(flag){ k='banner';other=flag; }
  }
  if(!k)return null;
  return {k:k,x:x,y:y,tx:edge.x,ty:edge.y,other:other && other.id,
    bx:other && (back && k==='pierce'?back.x:other.x),by:other && (back && k==='pierce'?back.y:other.y)};
}
// 미리 볼 때도 실제로 걸을 때도 같은 네 이웃만 읽는다. 이동 중 다른 사람의 길이나 난수는 건드리지 않는다.
DS.footPlan=function(s,u,v) {
  if(!s||s.mode!=='scn'||s.result||s.expRound||!u||u.dead||u.veil||u.role!=='cmd'||u.side!=='ally'||
      !v||v.dead||v.veil||v.side!=='enemy'||u.leash||u.casting||DS.fpBig(u)||!clear(s,u,u.y*s.w+u.x))return null;
  var d=DS.fpDist(u,v);
  if(d<=s.reach(u))return benefit(s,u,v,u.x,u.y);
  var base=u.rng[1]+(u.trP?u.trP.g:0), arrow=u.atkKind==='arrow';
  if(d>base+(arrow?2:1))return null;
  var cost=s.cst[DS.MT[u.mt]], best=null, price=Infinity;
  for(var i=0;i<4;i++) {
    var x=u.x+dir[i][0],y=u.y+dir[i][1],j=y*s.w+x;
    if(!s.pass(u.mt,x,y)||s.occ[j]||!clear(s,u,j)||DS.fpTile(x,y,v)>s.reachAt(u,x,y))continue;
    // 같은 한 걸음이면 더 비싼 칸으로 보내지 않는다. 고지에서 한 걸음을 아끼는 경우도 여기에 든다.
    if(cost[j]>price)continue;
    if(cost[j]<price){best=null;price=cost[j];}
    var p=benefit(s,u,v,x,y);
    if(!p)continue;
    if(!best || (p.k==='pierce' && best.k!=='pierce') || (p.k==='lone' && best.k==='banner') ||
        (p.k==='cover' && best.k==='banner'))best=p;
  }
  return best;
};
// 필름에 남긴 말은 그때의 병과와 실제로 선 자리를 따른다.
function voice(s,u,p){
  if(u.cls==='mar')return p.k==='water'?'악! 물은 제 허리까지만 옵니다!':'악! 장화는 제가 말리겠습니다!';
  if(p.k==='cover'){
    if(!(u.fx && u.fx.cover))return '잠깐만. 네 갑옷 안쪽이 훨씬 조용해.';
    var peer=s.byId[p.other];
    if(peer && peer.hp*2<peer.mhp)return '내 쪽으로 기대. 무거우면 내가 말할게.';
    if(u.cls==='cav')return '붙어. 얘 뒷발만 조심하고.';
  }
  if(p.k==='lone' && u.cls==='cav')return '혼자 가랬더니 말이 뒤를 보네.';
  if(p.k==='banner' && u.fx && u.fx.banner)return '깃대 좀 잡아 줘. 나도 한 대 치게.';
  return words[p.k][2];
}
// 실제 피해가 있는 첫 공격만 필름에 남긴다. 관통은 효과 알림 다음의 두 번째 피해까지 확인한다.
function record(s,u,v,p,start) {
  var first, back, second;
  for(var i=start;i<s.ev.length;i++) {
    var e=s.ev[i];
    if(e.t==='gearfx' && e.id===u.id && e.k==='pierce' && e.tid===p.other)back=true;
    if(e.t!=='hit'||e.by!==u.id||!(e.v>0))continue;
    if(!first && e.id===v.id)first=e;
    if(back && e.id===p.other){second=e;break;}
  }
  if(!first || (p.k==='pierce' && !second))return;
  if(second)second.through={x:p.tx,y:p.ty};
  var w=words[p.k];
  first.foot={k:p.k,title:w[1],line:voice(s,u,p),extra:second?second.v:0,x:p.tx,y:p.ty,bx:p.bx,by:p.by};
}
DS.footOrder=function(s,u,v,o) {
  var p=DS.footPlan(s,u,v);
  if(DS.fpDist(u,v)<=s.reach(u)){
    if(u.gauge>=s.atkCost(u)){
      delete o.footing;
      if(p){
        var start=s.ev.length;
        s.attack(u,v);
        record(s,u,v,p,start);
        return true;
      }
    }
    return false;
  }
  if(!p)return false;
  var j=p.y*s.w+p.x;
  if(u.gauge<s.stepCost(u,j))return false;
  return s.step(u,j);
};
if(typeof document==='undefined'||!DS.View||!DS.ui)return;
var V=DS.View.prototype, G=DS.G, text=V.drawText, handle=V.handle1;
var gold='#ffda84', blue='#82ecff';
function ink(g,x,y,w,h,c) {
  g.beginPath();g.moveTo(x+5,y);g.lineTo(x+w-5,y);g.lineTo(x+w,y+5);g.lineTo(x+w,y+h-5);
  g.lineTo(x+w-5,y+h);g.lineTo(x+5,y+h);g.lineTo(x,y+h-5);g.lineTo(x,y+5);g.closePath();
  g.fillStyle='rgba(12,19,32,.96)';g.fill();g.strokeStyle=c;g.lineWidth=1;g.stroke();
}
// 저지선과 화살표는 손가락을 가리지 않도록 캔버스에만 그린다.
function stroke(g,a,b,c,dash) {
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.setLineDash(dash?[4,5]:[]);
  g.lineWidth=4;g.strokeStyle='#142334';g.stroke();
  g.lineWidth=1.9;g.strokeStyle=c;g.stroke();g.setLineDash([]);
}
function ring(g,b,c,size) {
  g.beginPath();
  for(var i=0;i<4;i++){
    var a=i*Math.PI/2+.25;
    g.moveTo(b.x+size*Math.cos(a),b.y+size*Math.sin(a));
    g.arc(b.x,b.y,size,a,(i+1)*Math.PI/2-.25);
  }
  g.lineWidth=4;g.strokeStyle='#142334';g.stroke();g.lineWidth=2;g.strokeStyle=c;g.stroke();
}
function tag(view,g,a,b,c,label,done) {
  g.font=DS.cvFont(12);
  var w=Math.ceil(g.measureText(label).width)+33, h=24, x=Math.round(Math.max(4,Math.min(view.W-w-4,a.x-w/2)));
  var y=Math.round(a.y+(b.y>a.y+12?-60:42)), top=view.inset.top, bottom=view.H-view.inset.bottom;
  if(y+h>bottom)y=a.y-58;
  if(y<top)y=a.y+38;
  if(y<top||y+h>bottom)return;
  ink(g,x+.5,y+.5,w,h,c);
  g.fillStyle='#fffae9';g.textAlign='left';g.textBaseline='middle';g.fillText(label,x+23,y+12);
  g.translate(x+13,y+12);
  if(!done)g.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  g.beginPath();
  if(done){g.moveTo(-5,0);g.lineTo(-2,3);g.lineTo(4,-4);}
  else{g.moveTo(-4,0);g.lineTo(5,0);g.moveTo(1,-4);g.lineTo(5,0);g.lineTo(1,4);}
  g.strokeStyle=c;g.lineWidth=2;g.stroke();
}
// 전장 위에는 예약 중인 일반 공격 기술 한 가지만. 쓸 때는 이 그림을 믿지 않고 새로 겨눈다.
function paintSignal(view,g,s,u,o,v,a,r) {
  var S=DS.SKILLS[u.rsv];
  if(!o.signal||!u.auto||!DS.signalAttack(S)||!v||v.dead||v.veil||!view.onScreen(v.x,v.y))return false;
  var last=view.signalLast;
  if(!last||last.sim!==s||last.order!==o||last.sk!==S||last.until<=view.time||
      last.x!==u.x||last.y!==u.y||last.vx!==v.x||last.vy!==v.y) {
    last=view.signalLast={sim:s,order:o,sk:S,until:view.time+.10,x:u.x,y:u.y,vx:v.x,vy:v.y,plan:s.signalPlan(u,S,v)};
  }
  var b=view.screenOf(v.x,v.y), p=last.plan;
  if(p){
    stroke(g,a,b,blue,true);
    p.ids.forEach(function(id){
      var m=s.byId[id];
      if(m&&!m.dead&&!m.veil)ring(g,view.screenOf(m.x,m.y),m===v?gold:blue,r);
    });
  }
  tag(view,g,a,b,p?blue:gold,S.name+(p?' · '+p.ids.length+'명':' · 조준 대기'),false);
  return true;
}
function paint(view,g) {
  var s=view.sim;
  if(!s||s!==G.sim||G.aim||G.hold||G.ending||G.itemsOpen||s.result)return;
  var u=s.byId[view.sel],o=u&&u.order;
  if(!o||o.t!=='attack'||u.dead||u.veil||u.casting||view.tgt!==o.tid)return;
  var a=view.screenOf(u.x,u.y), v=s.byId[o.tid], r=Math.max(9,view.k*7);
  if(!view.onScreen(u.x,u.y))return;
  if(u.rsv && paintSignal(view,g,s,u,o,v,a,r))return;
  if(!G.scn)return;
  var last=view.footLast;
  if(last&&last.sim===s&&last.order===o&&last.until>view.time){
    var f=last.hit.foot;
    tag(view,g,a,view.screenOf(f.x,f.y),f.k==='cover'||f.k==='banner'?blue:gold,
      f.extra?'관통 '+last.hit.v+' + '+f.extra:f.title,true);
    return;
  }
  if(!o.footing)return;
  var p=DS.footPlan(s,u,v);
  if(!p)return;
  var start=view.screenOf(p.x,p.y), b=view.screenOf(p.tx,p.ty), help=p.k==='cover'||p.k==='banner', c=help?blue:gold;
  if(!view.onScreen(p.tx,p.ty))return;
  if(p.x!==u.x||p.y!==u.y) {
    g.fillStyle='rgba(12,27,42,.65)';g.fillRect(start.x-r*.82,start.y-r*.82,r*1.64,r*1.64);
    ring(g,start,c,r*.8);
  }
  stroke(g,start,b,gold,true);
  if(p.other){
    var end=view.screenOf(p.bx,p.by);
    stroke(g,help?start:b,end,c,false);ring(g,end,c,r);
  }
  tag(view,g,a,p.x===u.x&&p.y===u.y?b:start,c,words[p.k][0],false);
}
V.handle1=function(e,s){
  if(e.foot && e.by===this.sel){
    var u=s.byId[e.by];
    if(u && u.order && u.order.tid===e.id)this.footLast={sim:s,order:u.order,until:this.time+1.05,hit:e};
  }
  return handle.apply(this,arguments);
};
V.drawText=function(g,dt){
  if(this.signalLast && (this.signalLast.sim!==this.sim||this.signalLast.until<=this.time))this.signalLast=null;
  if(this.footLast && (this.footLast.sim!==this.sim||this.footLast.until<=this.time))this.footLast=null;
  if(this.tgt){
    g.save();
    try{g.lineCap='round';g.lineJoin='round';paint(this,g);}finally{g.restore();}
  }
  return text.apply(this,arguments);
};
})();
