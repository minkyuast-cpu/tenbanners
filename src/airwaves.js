// 32화 다섯 막의 대답과 약초 단추. 갈림길을 고른 사람만 대답이 하나 더 온다.
(function () {
'use strict';
var DS = globalThis.DS;
// 갈림길에서 만난 이가 막마다 한마디씩 대답한다. 띠의 글(FINAL_TXT)은 그대로 두고 끝에 한 줄만 붙인다.
//   글은 원고의 고비마다 pick 칸에 있다: { 화: { a: [이름, 말], b: [이름, 말] } } (7.3.0 docs/story6/ep/final.js). 다음 세대의 장에는 없다
DS.airPick = function (sv, sim, base) {
  var P = base && base.pick; if (!P || !sim || !sim.fin || sim.fin.gen >= 2 || !DS.chPick) return null;
  for (var id in P) { var k = DS.chPick(sv, +id), a = k && P[id][k]; if (a) return a; }
  return null;
};
DS.airAct = function (sv, sim, n, base) {
  var a = DS.airPick(sv, sim, base), o, q; if (!a) return base;
  o = {}; for (q in base) o[q] = base[q];
  o.l = (base.l || []).concat([['radio', a[1], a[0]]]); return o;
};

// 폭발을 넘긴 당사자가 답한다. 약초를 건넨 동료가 보이지 않아도 부를 수 있게 이름을 넣는다.
DS.airThanks = function (sv,v,donor) {
  var ch=sv.chars[v.ch], cls=ch && ch.cls, nm=donor.name;
  if (cls==='mar') return '악! '+nm+'! 약초 잘 먹었습니다!';
  var words={
    inf:'다음엔 내 방패 뒤로 와!', cav:'돌아갈 땐 내 말 타!', fly:'위에서 네 손만 보였어.',
    pike:'한 손으로도 받았다!', arc:'내가 쏜 것보다 빨랐어!', cle:'오늘은 내가 신세 졌네.',
    mon:'이 쓴맛, 아직 살아 있군.', mag:'잠깐, 이거 뿌리째야?', sha:'쉿. 나 죽은 줄 알아.'
  };
  return nm+'! '+(words[cls] || '약초 고마워. 진짜 쓰다!');
};

// 피해를 직접 굴리지 않는다. 장비가 가로채거나 버티기 전의 위험을 살핀다.
function risk(s,v) {
  var c=s.fin.cnt, f=DS.FINAL.p5, sh=v.buffs && v.buffs.shd;
  if (v.dead || v.veil || v._invT>c.end || v.hp>=v.mhp) return -1;
  var p=sh && sh.t>c.end-s.t ? sh.p : 0;
  if (!c.ward) p=Math.max(p,Math.round(v.mhp*s.fin.wardP()));      // 7.3.0: 방패는 서 있는 줄의 수만큼
  var hit=Math.max(1,Math.round(v.mhp*f.blast));
  if (s.heroId===v.id && s.tac && s.tac.a && s.tac.a.heroTake) hit=Math.round(hit*s.tac.a.heroTake);
  return (hit-v.hp-p)/v.mhp;
}
function ready(s,u,v) {
  return !u.dead && !u.veil && !u.casting && !u.rsv && !u.rsvU && !u.evadeAim &&
    u.gauge>=s.itemCost(u) && u.busy<s.fin.cnt.end-s.t && DS.fpDist(u,v)<=2;
}
DS.airValid = function (s,u,v,tid) {
  var c=s.fin && s.fin.cnt;
  return !!(c && c.tid===tid && c.end>s.t && !s.result && v && risk(s,v)>=0 && ready(s,u,v));
};
DS.airAid = function (s) {
  var c=s.fin && s.fin.cnt;
  if (!c || s.result || c.end<=s.t || !(s.inv.herb>0)) return null;
  var team=s.cmds(), best=null, danger=-1;
  if (team.some(function (u) { return u.order && u.order.t==='item' && u.order.key==='herb'; })) return null;
  team.forEach(function (v) {
    var d=risk(s,v), score=-1;
    if (d<0 || d<=danger) return;
    team.forEach(function (u) {
      if (u.order || !ready(s,u,v)) return;
      var rank=(u.fx && u.fx.itemUp || 0)*100+(u===v?1:0);
      if (rank<=score) return;
      score=rank; danger=d; best={from:u,to:v,tid:c.tid};
    });
  });
  return best;
};

function option(g) {
  if (g.hold || g.ending || g.aim || g.itemsOpen || !g.sim) return null;
  return DS.airAid(g.sim);
}
function sign(a) { return a && [a.tid,a.from.id,a.to.id].join('/'); }
function wire(g,el,give) {
  var b=el.querySelector('button'), pressed=null;
  b.addEventListener('pointerdown',function () { pressed=b.dataset.aid; });
  b.addEventListener('pointercancel',function () { pressed=null; });
  b.addEventListener('click',function (ev) {
    ev.stopPropagation();
    var mark=pressed || b.dataset.aid, a=option(g);
    pressed=null;
    if (!a || !el.isConnected || b.hidden || sign(a)!==mark || el._airSim!==g.sim) return;
    give(a.from,'herb',a.to,a.tid);
    b.hidden=true; el._airKey=null;
  });
  el._airSim=g.sim;
}
// 한 번 연 단추는 숫자가 바뀌어도 바꾸지 않는다. 손을 뗄 때 대상과 사용자를 다시 확인한다.
DS.airHud = function (g,give) {
  var s=g.sim, el=document.getElementById('fincount');
  if (!el || !el.classList.contains('on')) return;
  if (!el._airSim) wire(g,el,give);
  var c=s.fin.cnt, b=el.querySelector('button'), a=option(g), key=sign(a);
  var msg=c.ward ? (el._airWard ? '전원 방패 발동' : '방패 없음') : s.fin.hands() ? '줄 '+s.fin.hands()+'가닥만큼 방패' : '방패 없음';
  if (el._airLine!==msg) { el.querySelector('.airWard').textContent=msg; el._airLine=msg; }
  if (key===el._airKey) return;
  el._airKey=key;
  b.hidden=!a;
  if (!a) return;
  b.dataset.aid=key;
  var label=(a.from===a.to?'':a.from.name+' → ')+a.to.name;
  b.querySelector('strong').textContent=label;
  b.setAttribute('aria-label',label+' 약초 1개 사용');
};
})();
