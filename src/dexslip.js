// 도감 쪽지 (5.17.0): 도감을 열지 않아도 마주친 몬스터의 기록이 먼저 온다.
//   ① 들판에서 무리와 싸움이 붙으면 그 몬스터의 쪽지가 왼쪽에 잠깐 뜬다 (잡은 수 · 약점까지 남은 수 · 알아낸 약점)
//   ② 처음 잡았을 때와 약점을 알아냈을 때는 금빛 쪽지로 알린다 (예전의 한 줄 알림 자리)
//   ③ 새로 적힌 몬스터는 마을의 도감소 단추에 수가 뜨고, 도감소를 열면 그 칸이 먼저 펼쳐진다 (방금 쪽지로 본 몬스터도)
//   쪽지는 누를 수 없다. 그 밑의 지도와 적을 누르는 손길을 가로채지 않는다
// 저장 칸: save.dxn = [새로 적힌 몬스터 종류] (많아야 12. 몬스터 도감에서 보면 비운다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
var C = DS.SLIP = { show: 3200, gap: 260, queue: 3, keep: 12, recent: 60000 };
function know() { return DS.PLAY.dex.know; }
function fresh(s) { return s && Array.isArray(s.dxn) ? s.dxn : []; }
DS.dexSlipFix = function (s) {
  if (!s || s.dxn == null) return;
  if (!Array.isArray(s.dxn)) { delete s.dxn; return; }
  var seen = {};
  s.dxn = s.dxn.filter(function (k) { if (typeof k !== 'string' || seen[k] || !own(DS.ENEMIES, k)) return false; seen[k] = 1; return true; }).slice(-C.keep);
  if (!s.dxn.length) delete s.dxn;
};
DS.dexFresh = function (s) { return fresh(s).slice(); };
function mark(s, type) {
  var l = fresh(s).filter(function (k) { return k !== type; }); l.push(type);
  s.dxn = l.slice(-C.keep);
}
// 쪽지 한 장에 적을 것. why: 'meet' 마주침 · 'first' 처음 잡음 · 'weak' 약점을 알아냄
DS.dexSlipInfo = function (save, type, why, gold) {
  var E = DS.ENEMIES[type]; if (!E) return null;
  var n = +((save && save.dex) || {})[type] || 0, K = know(), W = DS.foeLook ? DS.foeLook(type) : { n: E.name, s: E.sprite }, o = { type: type, why: why, n: n, sprite: W.s, name: n > 0 ? W.n : '???', pct: Math.min(100, Math.round(n / K * 100)) };
  var weak = n >= K ? DS.dexWeak(type).split('. ').slice(0, 2).join('. ') : '';
  if (why === 'first') { o.tag = '새 기록'; o.line = '골드 +' + (+gold || 0).toLocaleString() + ' · 약점까지 ' + n + ' / ' + K; }
  else if (why === 'weak') { o.tag = '약점 확인'; o.line = weak; }
  else if (!n) { o.tag = '처음 보는 몬스터'; o.line = '잡으면 이름이 남고 골드를 받는다'; }
  else if (weak) { o.tag = '잡은 수 ' + n.toLocaleString(); o.line = weak; }
  else { o.tag = '잡은 수 ' + n.toLocaleString(); o.line = '약점까지 ' + n + ' / ' + K; }
  o.bar = !weak;
  return o;
};
// 처치를 세는 자리 (play.js DS.dexHit) 에 붙는다. 한 줄 알림은 그대로 쌓이고, 화면이 있으면 쪽지로 바꿔 띄운다
var pend = [], hit0 = DS.dexHit;
DS.dexHit = function (save, e) {
  var out = hit0.apply(this, arguments);
  if (out && (out.n === 1 || out.n === know())) {
    mark(save, out.type);
    pend.push({ type: out.type, why: out.n === 1 ? 'first' : 'weak', gold: out.gold, save: save });
    if (pend.length > 8) pend.shift();
  }
  return out;
};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, esc = U.esc, box = null, queue = [], cur = null, timer = 0;
var recent = null;      // 방금 띄운 쪽지: 곧바로 도감소를 열면 그 칸을 펼친다
var seenSim = {}, seenOnce = {};      // 종류마다: 마지막으로 쪽지를 띄운 들판 · 약점을 아는 종류는 한 번만
function el() {
  if (box && box.isConnected) return box;
  var host = document.getElementById('s-game'); if (!host) return null;
  // 누를 수 없다: 쪽지 밑의 지도와 적을 누르는 손길을 가로채지 않는다
  box = document.createElement('div'); box.id = 'dexslip'; box.hidden = true; box.setAttribute('role', 'status');
  host.appendChild(box);
  return box;
}
function hide() { clearTimeout(timer); timer = 0; cur = null; if (box) { box.hidden = true; box.className = ''; } }
function next() {
  clearTimeout(timer); timer = 0; cur = null;
  var G = DS.G, b = el();
  while (queue.length && !cur) {
    var q = queue.shift(), o = G && G.save ? DS.dexSlipInfo(G.save, q.type, q.why, q.gold) : null;
    if (o) cur = o;
  }
  if (!cur || !b) { if (b) { b.hidden = true; b.className = ''; } cur = null; return; }
  var o2 = cur;
  b.dataset.type = o2.type; b.className = 'ds-' + o2.why + (o2.n ? '' : ' ds-new');
  recent = { type: o2.type, at: Date.now() };
  b.innerHTML = '<span class="dsi" aria-hidden="true">' + (o2.sprite && DS.SPR && DS.SPR[o2.sprite] ? U.sprTag(esc(o2.sprite), '', 2) : '<b>?</b>') + '</span>' +
    '<span class="dst"><em>' + esc(o2.tag) + '</em><b>' + esc(o2.name) + '</b><small>' + esc(o2.line) + '</small>' + (o2.bar ? '<u><i style="width:' + o2.pct + '%"></i></u>' : '') + '</span>';
  if (U.hydrate) U.hydrate(b);
  b.hidden = false;
  void b.offsetWidth; b.classList.add('in');
  if (o2.why === 'first') U.A('rare'); else if (o2.why === 'weak') U.A('star');
  timer = setTimeout(function () { if (box) box.classList.remove('in'); timer = setTimeout(next, C.gap); }, C.show + (o2.why === 'meet' ? 0 : 600));
}
function push(q) {
  // 같은 종류의 마주침 쪽지가 떠 있거나 줄에 있으면 새 소식으로 바꾼다
  queue = queue.filter(function (x) { return x.type !== q.type; });
  if (q.why === 'meet') { if (cur && cur.type === q.type) return; queue.push(q); }
  else { var i = 0; while (i < queue.length && queue[i].why !== 'meet') i++; queue.splice(i, 0, q); }
  while (queue.length > C.queue) { var j = queue.length - 1; while (j > 0 && queue[j].why !== 'meet') j--; queue.splice(j, 1); }
  if (!cur || (cur.type === q.type && q.why !== 'meet')) next();
}
DS.dexSlipPush = function (type, why, gold) { push({ type: type, why: why || 'meet', gold: gold }); };
DS.dexSlipNow = function () { return cur ? { type: cur.type, why: cur.why, tag: cur.tag, name: cur.name, line: cur.line, left: queue.length } : null; };
function meet(sim, u) {
  if (!u || u.dead || u.side !== 'enemy' || u.role === 'boss' || u.boss || u.sum || u.fb || u.nmk || u.moonWolf || !own(DS.ENEMIES, u.type)) return;
  var s = DS.G.save, n = +((s.dex || {})[u.type]) || 0;
  if (n >= know()) { if (seenOnce[u.type]) return; seenOnce[u.type] = 1; }
  else if (seenSim[u.type] === sim) return;
  seenSim[u.type] = sim;
  push({ type: u.type, why: 'meet' });
}
var ff0 = DS.fieldFrame;
DS.fieldFrame = function (now, evs) {
  try {
    var G = DS.G, sim = G && G.sim;
    if (G && G.save && sim) {
      // 방금 적힌 기록: 한 줄 알림을 걷고 쪽지로 띄운다
      while (pend.length) {
        var p = pend.shift(); if (p.save !== G.save) continue;
        var nm = DS.foeLook ? DS.foeLook(p.type).n : DS.ENEMIES[p.type].name, head = p.why === 'first' ? '처음 잡았다: ' + nm + '.' : '몬스터 도감: ' + nm + '의 약점을 알아냈다';
        for (var i = 0; i < DS.playQ.length; i++) if (DS.playQ[i].indexOf(head) === 0) { DS.playQ.splice(i, 1); break; }
        push(p);
      }
      if (sim.mode === 'zone' && !G.scn && !G.ending && evs) for (var k = 0; k < evs.length; k++) if (evs[k].t === 'aggro') meet(sim, sim.byId[evs[k].id]);
      if (cur && (G.scn || G.ending)) { queue.length = 0; hide(); }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return ff0 ? ff0.apply(this, arguments) : undefined;
};
// 몬스터 도감이 열렸다 (dex.js). 새로 적힌 칸에 표를 달고, 고른 칸이나 가장 새 칸을 펼친다
DS.dexSlipOpened = function (o, pick) {
  var G = DS.G, s = G && G.save; if (!s || !o) return;
  var l = fresh(s).filter(function (k) { return own(DS.ENEMIES, k); });
  l.forEach(function (k) {
    var b = o.querySelector('[data-mdx="' + k + '"]'); if (!b) return;
    b.classList.add('dxnew'); b.insertAdjacentHTML('beforeend', '<em class="dxnewt">새로</em>');
  });
  var go = pick && own(DS.ENEMIES, pick) ? pick : l[l.length - 1];
  if (!go && recent && Date.now() - recent.at < C.recent && +((s.dex || {})[recent.type]) > 0) go = recent.type;
  recent = null;
  if (go) setTimeout(function () { if (o.isConnected && o.dxShow) o.dxShow(go); }, 0);
  if (l.length || s.dxn) { delete s.dxn; if (U.persist) U.persist(); }
};
})();
