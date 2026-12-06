// 2.25.0 이름 규칙 (뒤쪽): 맹주 자리를 이으면 그 사람의 제 이름 · 옛 저장의 이름을 규칙에 맞게 한 번 새로 짓는다
//   그대로 두는 이름: 위인 · 이야기 속 아홉 집 사람(cast) · 맹주였던 이(가계도 k 'c' — 플레이어가 처음 정한 이름과 그 호)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function okN(n) { return !!(DS.knOK && DS.knOK(n)); }
// ── 맹주 자리: 이은 사람의 이름이 곧 맹주의 이름 (「한울 2세」 같은 호를 붙이지 않는다) ──
var ls0 = DS.linSucceed;
if (ls0) DS.linSucceed = function (s) {
  var r = ls0.apply(this, arguments);
  try {
    var h = r && s.chars[s.hero], p = h && h.pid && s.lin && s.lin.P ? s.lin.P[h.pid] : null;
    if (p && p.n && (okN(p.n) || DS.knFixed(p) || (h.ps && DS.knFixed(h.ps)))) { h.name = p.n; delete p.ttl; }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
// ── 옛 저장: 규칙에 맞지 않는 이름을 새로 (세대 차례로 — 아이가 아버지의 새 성을 받게) ──
//   all = 처음 한 번 (2.24.0 까지의 저장): 규칙에 맞아 보여도(「이슬」 = 이 + 슬) 모두 새로 짓는다 — 옛 이름은 성 없는 이름이었다.
//   그 뒤로는 규칙에 맞지 않는 이름만 (지키는 그물).
DS.knMigrate = function (s, all) {
  if (!s || typeof s !== 'object' || !DS.knMake) return 0;
  var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {}, used = DS.knUsed(s), byP = {}, byM = {}, n = 0, sd = ((+s.mnid || 1) * 2654435761) % 4294967296 || 1;
  var rnd = function () { sd = (sd * 1664525 + 1013904223) % 4294967296; return sd / 4294967296; };      // 제 난수 (공용 Math.random 을 건드리지 않는다 — 불러오기가 싸움 · 해마다의 결과를 흔들지 않게)
  var hero = s.chars && s.chars[s.hero], heroPid = hero && hero.pid;
  var fixedP = function (p) { return !p || p.k === 'c' || +p.id === +heroPid || DS.knFixed(p) || (p.cast); };
  var ids = Object.keys(P).map(Number).filter(function (k) { return P[k] && typeof P[k] === 'object'; }).sort(function (a, b) { return ((P[a].gen || 0) - (P[b].gen || 0)) || a - b; });
  ids.forEach(function (k) {
    var p = P[k];
    if (p.m) { var mm = (s.mercs || []).filter(function (x) { return x && x.id === p.m; })[0]; if (mm && DS.knFixed(mm)) return; }
    if (fixedP(p)) return;
    var cur = p.ya && p.ya.n ? p.ya.n : p.n;
    if (!all && okN(cur) && !(p.ttl && !okN(p.ttl))) return;
    var nm = !all && okN(cur) ? cur : '';
    if (!nm) {
      var pa = (p.pa || []).map(function (q) { return P[q]; }).filter(Boolean), fa = pa.filter(function (q) { return q.sx === 'm'; })[0], mo = pa.filter(function (q) { return q !== fa; })[0];
      var sur = (fa && DS.knSurOfP(s, fa)) || (mo && DS.knSurOfP(s, mo)) || '';
      nm = DS.knMake(sur, p.sx === 'f' ? 'f' : 'm', rnd, used); used[nm] = 1;
    }
    p.n = nm; if (p.ya) p.ya.n = nm; delete p.ttl; delete p.nf; byP[p.id] = nm; if (p.m) byM[p.m] = nm; n++;
  });
  (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) {
    if (!m || typeof m !== 'object' || DS.knFixed(m)) return;
    var nm = m.pid && byP[m.pid] ? byP[m.pid] : '';
    if (!nm && !all && okN(m.n) && !(m.ttl && !okN(m.ttl))) return;
    if (!nm) { nm = !all && okN(m.n) ? m.n : DS.knMake('', m.sx === 'f' ? 'f' : 'm', rnd, used); used[nm] = 1; }
    if (m.n !== nm || m.ttl) n++;
    m.n = nm; delete m.ttl; delete m.nf; byM[m.id] = nm;
    var q = m.pid && P[m.pid]; if (q && q.m === m.id && q.k !== 'c') { q.n = nm; delete q.ttl; }
  });
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) {
    if (!f || typeof f !== 'object' || f.wi || f.lord || f.cast) return;
    var nm = (f.pid && byP[f.pid]) || (f.id != null && byM[f.id]) || '';
    if (!nm && f.pid && P[f.pid] && okN(P[f.pid].n) && (!all || byP[f.pid])) nm = P[f.pid].n;
    if (!nm && !all && okN(f.n)) return;
    if (!nm) { nm = DS.knMake('', f.sx === 'f' ? 'f' : 'm', rnd, used); used[nm] = 1; }
    if (f.n !== nm) { f.n = nm; n++; }
  });
  return n;
};
// 새 판은 처음부터 새 규칙 (불러올 때 다시 짓지 않게)
var ns0 = DS.newSave;
if (ns0) DS.newSave = function () { var s = ns0.apply(this, arguments); if (s && typeof s === 'object') s.kn225 = 1; return s; };
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) {
  var had = !!(s && typeof s === 'object' && s.kn225 === 1);      // 고치기가 새 판의 칸으로 빈칸을 채우기 전에 본다 (save.js 의 기본값 채움)
  var r = fx0.apply(this, arguments);
  if (r) { try { var first = !had, n = DS.knMigrate(r, first); if (n && first) r.news = (Array.isArray(r.news) ? r.news : []).concat(['이름 규칙이 바뀌었다. 사람들은 이제 한국식 성과 이름을 쓴다 (' + n + '명). 이름은 더 바꿀 수 없다.']); r.kn225 = 1; } catch (x) { if (DS.DEBUG) throw x; } }
  return r;
};
})();
