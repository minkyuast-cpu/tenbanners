// 전민 2.16.0 「오래 하는 것」의 온라인 쪽 공용: 다른 플레이어의 공개 기록 문서(players/{uid})를 가끔 한 번 읽어 쥔다. 주간 도전 기록판(weekly.js)과 길손(visit.js)이 쓴다.
//   쓰는 쪽: 내 문서의 덧붙는 칸 x (online.js pubWrite 가 DS.onlineXP 의 함수들을 불러 모은다). x = { w: [주 번호, 점수, 초, 선 사람, 막은 물결], l: [성별, 살빛, 깃발 말 번호] } — 글자는 하나도 없다 (이름은 기록 줄의 것 그대로).
//   읽는 쪽: 구독하지 않는다. 필요할 때 한 번 (최근에 온 60명), 10분에 한 번까지. 받은 것은 이 기기에 6시간 쥔다 (끊겨도 그것으로 그린다).
//   남의 글은 믿지 않는다: 문서 번호 · 병과 · 단 · 숫자 범위를 거르고, 이름은 길이를 자르고 이름 거르개(DS.nameOK)를 통과한 것만 이름으로 쓴다 (못 통과하면 이름 없이). 그릴 때는 늘 esc.
//   런타임이 없거나(봇 · 머리 없는 시험 · 로그인 안 함) 실패하면 빈 목록. 게임은 아무것도 기다리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var PC = DS.PEERS = { gap: 600000, keep: 21600000, n: 60, wait: 9000, key: 'tenbanners_lt_peers' };
var mem = null, memAt = 0, busy = false, lastTry = 0, fake = null, waiters = [];
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function cleanName(v) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&"'`\\]/g, '').trim()).slice(0, 8).join(''); }
function int(v, lo, hi) { return typeof v === 'number' && isFinite(v) && v === Math.floor(v) && v >= lo && v <= hi ? v : null; }
// 문서 하나 → 믿을 수 있는 줄 { id, name (거르개를 통과한 이름 또는 ''), cls, tier, at, x } 또는 null
function row(id, d) {
  if (!okId(id) || !d || typeof d !== 'object') return null;
  var cls = typeof d.cls === 'string' && own(DS.CLASSES || {}, d.cls) ? d.cls : null; if (!cls) return null;
  var C = DS.CLASSES[cls], tier = int(d.tier, C.start || 1, DS.MAX_TIER || 10); if (tier == null) return null;
  var nm = cleanName(d.name), ok = false; try { ok = !!(nm && DS.nameOK && DS.nameOK(nm)); } catch (e) { ok = false; }
  var at = +d.at; if (!(at > 1.6e12 && at < Date.now() + 864e5)) at = 0;
  var x = d.x && typeof d.x === 'object' && !Array.isArray(d.x) ? d.x : null, xs = null;
  if (x) { try { if (JSON.stringify(x).length <= 400) xs = { w: Array.isArray(x.w) ? x.w.slice(0, 6) : null, l: Array.isArray(x.l) ? x.l.slice(0, 4) : null }; } catch (e) { xs = null; } }
  return { id: id, name: ok ? nm : '', cls: cls, tier: tier, at: at, x: xs };
}
DS.peerRow = row;
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function fromCache() {
  if (mem) return mem;
  try {
    var c = JSON.parse(lsGet(PC.key) || 'null');
    if (c && Array.isArray(c.rows) && +c.at > Date.now() - PC.keep && +c.at <= Date.now() + 60000) { mem = c.rows.map(function (r) { return r && row(r.id, r.d); }).filter(Boolean); memAt = +c.at; }
  } catch (e) { mem = null; }
  return mem || [];
}
function O() { return DS.Online || null; }
function me() { var o = O(); return o && o.uid ? o.uid : null; }
DS.peersMe = me;
// 지금 쥔 것 (나는 뺀다). 시험이 끼워 넣은 것이 있으면 그것
DS.peersNow = function () { var m = me(); return (fake || fromCache()).filter(function (r) { return r && r.id !== m; }); };
DS.peersAge = function () { return fake ? 0 : memAt ? Date.now() - memAt : -1; };
DS.peersState = function () { var o = O(); return fake ? 'ok' : !o || o.st !== 'ready' || !o.db ? 'off' : busy ? 'load' : memAt ? 'ok' : 'none'; };
// 시험 · 미리 보기: 가짜 문서를 끼운다 ([{ id, d }] — 진짜 문서와 같은 거르개를 지난다). null 이면 걷는다
DS.peersFake = function (docs) { fake = docs ? docs.map(function (r) { return r && row(r.id, r.d); }).filter(Boolean) : null; return fake ? fake.length : 0; };
// 읽기: cb(줄들) 을 한 번 부른다. 쥔 것이 새것이면(10분 안) 바로, 아니면 한 번 읽고 (실패 · 꺼짐이면 쥔 것 그대로)
DS.peersGet = function (cb, force) {
  var done = function () { if (cb) { try { cb(DS.peersNow()); } catch (e) { if (DS.DEBUG) throw e; } } };
  if (fake || typeof window === 'undefined') { done(); return; }
  var o = O(), now = Date.now();
  fromCache();
  if (!o || o.st !== 'ready' || !o.db || (memAt && now - memAt < PC.gap && !force) || now - lastTry < (force ? 20000 : PC.gap / 4)) { done(); return; }
  waiters.push(done); if (busy) return;
  busy = true; lastTry = now;
  var unsub = null, fin = false, t = setTimeout(function () { end(null); }, PC.wait);
  function end(rows) {
    if (fin) return; fin = true; clearTimeout(t); busy = false;
    try { if (unsub) unsub(); } catch (e) {}
    if (rows) { mem = rows.map(function (r) { return row(r.id, r.d); }).filter(Boolean); memAt = Date.now(); lsSet(PC.key, JSON.stringify({ at: memAt, rows: rows.slice(0, PC.n).map(function (r) { return { id: r.id, d: slim(r.d) }; }) })); }
    var w = waiters; waiters = []; w.forEach(function (f) { f(); });
  }
  try {
    unsub = o.db.collection('players').orderBy('at', 'desc').limit(PC.n).onSnapshot(function (snap) {
      if (snap && snap.metadata && snap.metadata.fromCache) return;      // 기기에 남은 옛 것 말고 서버 것을 기다린다
      var rows = []; ((snap && snap.docs) || []).forEach(function (d) { try { if (d.exists !== false) rows.push({ id: d.id, d: d.data() }); } catch (e) {} });
      end(rows);
    }, function () { end(null); });
  } catch (e) { end(null); }
};
function slim(d) { d = d || {}; return { name: cleanName(d.name), cls: String(d.cls || '').slice(0, 12), tier: +d.tier || 0, at: +d.at || 0, x: d.x && typeof d.x === 'object' ? d.x : null }; }      // 기기에 쥘 때도 쓸 칸만
// 내 문서에 덧붙일 칸을 모으는 곳 (online.js 가 읽는다)
DS.onlineXP = DS.onlineXP || [];
})();
