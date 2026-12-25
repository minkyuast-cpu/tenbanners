// 손바닥 시계. 다음 습격의 세 갈래와 인원은 실제 대기열을 따른다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var sides = ['왼쪽','가운데','오른쪽'];
function doors(w) {
  var a = [];
  w.units.slice().sort(function (l,r) { return l.x-r.x || l.y-r.y; }).forEach(function (u) {
    var p = a[a.length-1];
    // 두 번째 길에서는 원래 자리의 한 칸 옆에 지원병이 온다.
    if (!p || u.x-p.x > 1) { p={x:u.x,y:u.y,list:[]}; a.push(p); }
    p.list.push(u);
  });
  return a;
}
DS.watchStart = function (sim,sc) {
  if (sc.id !== 17 || sc.pit || sc.stand || sc.boss || sim.mode !== 'scn' || sim.objective !== 'all' || sim.waves.length !== 2) return;
  var sets=sim.waves.map(doors);
  if (sets.some(function (a) { return a.length !== 3; })) return;
  // 같은 칸의 적도 서로 다른 빈칸에 선다. 번호를 넘겨 실제로 나타난 사람만 찾는다.
  sets.forEach(function (a,i) {
    a.forEach(function (p,j) { p.list.forEach(function (u) { u.watchDoor = (i+2)*10+j; }); });
  });
  sim.watch = {sets:sets,now:1,pick:null,ink:null,gen:!!sc.gen};
};
function free(u) {
  return u && !u.dead && u.side === 'ally' && u.role === 'cmd' && !u.rsv && (!u.order || u.order.t === 'attack');
}
DS.watchPick = function (s,u,i) {
  var r=s.watch;
  if (!r || s.result || !r.sets[r.now-1] || !r.sets[r.now-1][i] || !u || s.byId[u.id] !== u || u.dead) return false;
  if (r.pick && r.pick.id === u.id && r.pick.i === i) { r.pick=null; return true; }
  if (!free(u)) return false;
  r.pick={id:u.id,i:i};
  return true;
};
// 별도 공격을 만들지 않는다. 눌러 둔 쪽의 적 하나에게 평소의 기본 공격 명령을 보낸다.
DS.watchWave = function (s,n) {
  var r=s.watch;
  if (!r || n !== r.now+1 || n>3 || s.waves.length !== 3-n) return null;
  var pick=r.pick;
  r.now=n; r.pick=null;
  if (!pick || s.result) return null;
  var u=s.byId[pick.id];
  if (!free(u) || (u.order && s.byId[u.order.tid] && !s.byId[u.order.tid].dead)) return null;
  var target=null, near=Infinity;
  s.units.forEach(function (v) {
    if (v.side !== 'enemy' || v.dead || v.watchDoor !== n*10+pick.i) return;
    var d=DS.fpDist(u,v);
    if (d < near) { target=v; near=d; }
  });
  if (!target) return null;
  var o={t:'attack',tid:target.id};
  s.setOrder(u.id,o);
  if (u.order !== o) return null;
  r.ink=pick.i;
  return {u:u,target:target,i:pick.i};
};
function valid(x) {
  return x && typeof x==='object' && !Array.isArray(x) && typeof x.k==='string' && /^g\d{1,8}r\d{1,8}$/.test(x.k) && [0,1,2].indexOf(x.i)>=0;
}
DS.watchFix = function (s) {
  var x=s.naruInk;
  if (!valid(x)) delete s.naruInk;
  else s.naruInk={k:x.k,i:x.i};
};
if (typeof document==='undefined') return;
var G=DS.G, V=DS.View.prototype, ground=V.drawGround, strip=null, observer=null;
function place() {
  if (!strip) return;
  var el=document.getElementById('quest'), b=el.querySelector('b');
  if (!b) return;
  strip.style.left=(el.offsetLeft+3)+'px'; strip.style.top=el.offsetTop+'px';
  strip.style.width=Math.max(0,el.offsetWidth-b.offsetWidth-13)+'px'; strip.style.height=el.offsetHeight+'px';
}
function clear() {
  if (!strip) return;
  if (observer) observer.disconnect();
  window.removeEventListener('resize',place);
  strip.remove(); strip=null;
  document.getElementById('quest').classList.remove('has-watch');
}
DS.watchHud = function (s) {
  var r=s && s.watch, a=r && r.sets[r.now-1];
  if (!a || G.ending || s.result || G.sim!==s) { clear(); return; }
  if (strip && strip.sim!==s) clear();
  if (!strip) {
    var q=document.getElementById('quest');
    strip=document.createElement('div'); strip.id='watchFace'; strip.sim=s;
    q.classList.add('has-watch'); q.parentNode.appendChild(strip);
    strip.innerHTML='<strong></strong>'+sides.map(function (t,i) {
      return '<button type="button" data-door="'+i+'"><span>'+t+'</span><small></small></button>';
    }).join('');
    strip.addEventListener('pointerdown',function () { this.press={n:r.now,id:G.sel}; });
    strip.addEventListener('click',function (e) {
      var b=e.target.closest('[data-door]'), h=this.press, u=s.byId[G.sel]; this.press=null;
      if (!b || G.sim!==s || G.hold || G.ending || G.aim || G.itemsOpen || (e.detail && h && (h.n!==r.now || h.id!==G.sel))) return;
      if (!DS.watchPick(s,u,+b.dataset.door)) { DS.ui.toast('지금 명령이 끝나면 골라 주세요.'); return; }
      DS.ui.A('tap'); DS.watchHud(s);
    });
    window.addEventListener('resize',place);
    if (window.ResizeObserver) { observer=new ResizeObserver(place); observer.observe(q); observer.observe(q.parentNode); }
    place();
  }
  if (r.pick && (!s.byId[r.pick.id] || s.byId[r.pick.id].dead)) r.pick=null;
  var p=r.pick, key=[r.now,p && p.id,p && p.i].join('/');
  if (strip.key===key) return;
  strip.key=key;
  strip.firstChild.innerHTML='<span>'+(r.now+1)+'차</span>예약';
  a.forEach(function (d,i) {
    var b=strip.children[i+1], on=p && p.i===i, nm=on && s.byId[p.id].name;
    b.setAttribute('aria-pressed',on?'true':'false');
    b.setAttribute('aria-label','다음 습격 '+sides[i]+' '+d.list.length+'명'+(on?' · '+nm+' 취소':' 먼저 공격'));
    b.querySelector('small').textContent=on?'예약':d.list.length+'명';
  });
};
DS.watchChime = function (s,e) {
  var pick=DS.watchWave(s,e.n);
  if (pick && pick.u.id===G.sel) G.view.tgt=pick.target.id;
  DS.watchHud(s);
  var spoken=pick ? ['왼쪽이다. 발소리가 먼저 온다.','가운데다. 지금!','오른쪽. 한 대면 된다.'][pick.i] :
    (e.n===2 ? '아까보다 많다. 뒤는 내가 본다.' : '마지막이다. 등 뒤에 불이 켜져 있다.');
  var line=G.save.opt.bark===false ? '' : '보라매  “'+spoken+'”';
  DS.vban('watch-chime',e.n+'번째 습격',line,1900);
  var el=document.getElementById('vban');
  if (el) {
    var m=document.getElementById('msn'), y=document.getElementById('top').offsetHeight;
    if (m && !m.hidden && innerHeight>480) y=Math.max(y,m.offsetTop+m.offsetHeight+5);
    el.style.setProperty('--watch-y',y+'px');
  }
};
// 바닥의 회중시계는 다음 무리가 들어올 자리다. 애니메이션을 줄이면 바늘도 멈춘다.
V.drawGround=function (g) {
  ground.apply(this,arguments);
  var s=this.sim,r=s && s.watch,a=r && r.sets[r.now-1];
  if (!a || G.sim!==s || this!==G.view || this.aim || G.ending || s.result) return;
  var turn=this.calmN?0:-this.time*1.6;
  a.forEach(function (p,i) {
    var on=r.pick && r.pick.i===i, col=on?'#ffe396':'#a9fcfa';
    g.save(); g.translate(p.x*16+8,p.y*16+8);
    function ring(rad,fill) { g.beginPath();g.arc(0,0,rad,0,Math.PI*2);if(fill)g.fill();else g.stroke(); }
    g.fillStyle=on?'#4d2a12':'#163048'; g.globalAlpha*=on?1:0.85; ring(8,true);
    g.strokeStyle=col; g.lineWidth=1; ring(7);
    g.fillStyle=col; g.fillRect(-2,-10,4,2);
    for(var j=0;j<4;j++){g.fillRect(-0.5,-6,1,1.5);g.rotate(Math.PI/2);}
    g.fillRect(-4,-0.5,4,1);g.rotate(turn);g.fillRect(-0.5,-5,1,6);
    if(on){g.rotate(-turn);ring(10); g.beginPath();g.moveTo(-3,-16);g.lineTo(3,-16);g.lineTo(0,-12);g.fill();}
    g.restore();
  });
};
})();
