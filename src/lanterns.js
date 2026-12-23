// 발자국을 따라. 수배는 이번 길 안내에만 매인다. 세이브와 처치 판정은 원래 게시판의 몫이다.
(function () {
'use strict';
var DS = globalThis.DS;
DS.warrantRank = function (b, v) {
  if (!b || !v || v.side !== 'enemy' || v.dead || v.gone || v.veil || v.summoned || v.role === 'boss') return 0;
  if (b.k === 'hunt') return v.type === b.t ? 2 : 0;
  if (b.k !== 'elite') return 0;
  if (v.elite === b.id) return 2;
  // 들판에 나온 뒤 새로 붙은 수배라면 지금 있는 무리부터 지나야 정예가 나온다.
  return b.g != null && v.grp === b.g ? 1 : 0;
};
// 길을 막지는 않는다. 다른 무리의 눈에 들어가는 칸마다 세 걸음만큼 돌아갈 여지를 준다.
// 연막과 큰 적의 발밑은 적이 실제로 아군을 알아보는 셈과 같다. 지형 비용과 이동 속도는 그대로다.
DS.warrantDanger = function (s,b) {
  var prey = s.units.some(function (v) { return DS.warrantRank(b,v) && !(v.calmT > s.t || v.skipT > s.t); });
  if (!prey) return null;
  var w = s.w, danger = s._warrantCost || (s._warrantCost = new Uint8Array(w*s.h));
  danger.fill(0);
  s.units.forEach(function (v) {
    if (v.dead || v.gone || v.veil || v.side !== 'enemy' || v.calmT > s.t || DS.warrantRank(b,v)) return;
    var r = s.noticeRange(v), right = Math.min(w, v.x+(v.fw || 1)+r), bottom = Math.min(s.h, v.y+(v.fh || 1)+r);
    for (var y=Math.max(0,v.y-r); y<bottom; y++) {
      for (var x=Math.max(0,v.x-r); x<right; x++) {
        if (DS.fpTile(x,y,v) <= r) danger[y*w+x] = 3;
      }
    }
  });
  return danger;
};
DS.warrantSync = function (s, sv, hb) {
  if (!s) return;
  var b = null;
  if (hb && s.mode === 'zone' && sv.zone === hb.zone && sv.bty) {
    b = sv.bty.list.filter(function (x) { return x.id === hb.id && x.z === sv.zone && (x.k === 'hunt' || x.k === 'elite'); })[0] || null;
  }
  if ((s.warrant || null) === b) return;
  s.warrant = b;
  s.cmds().forEach(function (u) { u.trail = null; });      // 직접 내린 이동 명령과 예약 기술은 건드리지 않는다
};
if (typeof document === 'undefined' || !DS.View) return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
function trail(s) {
  if (!s.hunt || s.combat || G.aim || G.ending || G.goal) return null;
  var u = s.byId[s.leader], a = u && !u.dead && !u.order && u.trail;
  return a && a.warrant === s.warrant.id && DS.warrantRank(s.warrant,s.byId[a.tid]) ? a : null;
}
// 작은 지도에는 살아 있는 표적과 실제로 걷는 길. 무리의 처음 자리가 아니라 지금 서 있는 칸이다.
DS.warrantMini = function (g,s,S,big) {
  var a = trail(s), w = s.w, u = s.byId[s.leader];
  g.save(); g.lineJoin = 'round';
  if (a) {
    g.beginPath(); g.moveTo((u.x+.5)*S,(u.y+.5)*S);
    a.path.forEach(function (p) { g.lineTo((p%w+.5)*S,(Math.floor(p/w)+.5)*S); });
    g.strokeStyle = '#47251b'; g.lineWidth = big ? 5 : 3; g.stroke();
    g.strokeStyle = '#ffdf72'; g.lineWidth = big ? 2.6 : 1.4; g.stroke();
  }
  s.units.forEach(function (v) {
    if (DS.warrantRank(s.warrant,v) !== 2) return;
    var x = (v.x+.5)*S, y = (v.y+.5)*S, r = a && a.tid === v.id ? 4 : 2;
    g.beginPath(); g.arc(x,y,r*(big ? 1.6 : 1),0,Math.PI*2);
    g.lineWidth = 3; g.strokeStyle = '#462014'; g.stroke();
    g.lineWidth = 1.5; g.strokeStyle = '#ffec88'; g.stroke();
  });
  g.restore();
};
// 짐승의 발자국은 다음 굽이 쪽을 향한다. 조준과 전투 중에는 표적 밑의 금테만 남긴다.
V.drawGround = function (g) {
  ground.call(this,g);
  var s = this.sim;
  if (!s || !s.warrant || s !== G.sim || G.scn) return;
  var a = trail(s), p = a && a.path, w = s.w, lead = s.byId[s.leader], x, y, i;
  var t = this.calmN || this.lowFx || DS.fxFreeze || DS.fxLite() ? 0 : this.time;
  g.save();
  for (i=0; p && i<p.length && i<12; i++) {
    var j = p[i], k = i ? p[i-1] : lead.y*w+lead.x;
    g.save(); g.translate(j%w*16+8, Math.floor(j/w)*16+8);
    g.rotate(Math.atan2(j%w-k%w,Math.floor(k/w)-Math.floor(j/w)));
    g.translate(i%2 ? 1.65 : -1.65,0);
    g.globalAlpha = (.95-i*.04)*(t ? .9+.1*Math.cos(t*5-i) : 1);
    g.beginPath();
    for (var n=-1; n<=1; n++) { g.moveTo(n*2.55+1,-3+Math.abs(n)); g.arc(n*2.55,-3+Math.abs(n),1,0,Math.PI*2); }
    g.moveTo(2.5,1.6); g.ellipse(0,1.6,2.5,2,0,0,Math.PI*2);
    g.strokeStyle = '#482518'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#ffe08a'; g.fill();
    g.restore();
  }
  for (i=0; i<s.units.length; i++) {
    var v = s.units[i];
    if (DS.warrantRank(s.warrant,v) !== 2) continue;
    var pos = this.vu[v.id] || v;
    x = pos.x*16+8; y = pos.y*16+11;
    g.beginPath(); g.ellipse(x,y,9,5,0,0,Math.PI*2);
    g.lineWidth = 2.7; g.strokeStyle = '#54280f'; g.stroke();
    g.lineWidth = 1.4; g.strokeStyle = '#ffdd69'; g.stroke();
  }
  g.restore();
};
})();
