// 전설의 성소: 마을 오른쪽 위. 전 서버에서 가장 값진 장비 다섯 점이 땅에 꽂혀 있고, 누르면 그 장비와 주인을 구경한다.
//   · 새로 올리는 것은 없다. 이미 누구나 읽는 두 기록만 읽는다:
//       players/<uid>  x.sq = 맹주와 출전한 사람이 지금 입은 장비 (squadview.js). 옵션은 빠져 있다.
//       champs/<uid>   w, a = 맹주가 지금 입은 장비, 옵션까지 (arena.js)
//     같은 장비면 옵션이 적힌 쪽을 쓴다. 부대 글이 없는 사람은 챔프 기록으로 본다. 구경 허락을 끈 사람(x.nw)은 넣지 않는다.
//   · 가치는 보는 사람의 레벨과 상관없이 늘 100레벨로 잰다. 그래야 누가 봐도 같은 순위다.
//   · 남의 글은 믿지 않는다: 아는 장비, 거른 이름만 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = 5, REF = { L: 100 }, KEEP = 10 * 60000, REGET = 60000, WAIT = 10000, LIM = 200;
var S = { st: 'idle', rows: [], at: 0, raw: null, err: 0 }, MOCK = null;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function strip(id) { return String(id).replace(/~[^+]*/, ''); }
function gearOf(id, slot) { var g = null; try { g = typeof id === 'string' && id.length <= 60 ? DS.gear(id) : null; } catch (x) { g = null; } return g && g.slot === slot && !g.pouch ? g : null; }
function value(g) { var v = 0; try { v = DS.gearScore(g, REF); } catch (x) { v = 0; } return isFinite(v) && v > 0 ? Math.round(v) : 0; }
function ms(t) { t = t && typeof t.toMillis === 'function' ? t.toMillis() : t && t.seconds ? t.seconds * 1000 : +t; return t > 1.6e12 && t < Date.now() + 864e5 ? t : 0; }
function nameOf(n) { n = Array.from(String(n == null ? '' : n).replace(/[<>&"'\u0000-\u001f]/g, '').trim()).slice(0, 12).join(''); return n && DS.shownOK && DS.shownOK(n) ? n : '이름 없는 맹주'; }
function put(out, uid, me, owner, who, g, at) { if (g) out.push({ uid: uid, me: !!me, owner: owner, who: who, id: g.id, g: g, v: value(g), at: at }); }
// players · champs: [{ id, d }] · mine: 지금 이 기기의 내 저장 (로그인했을 때만) { uid, save }
DS.sanctumRank = function (players, champs, mine) {
  var out = [], ch = {}, done = {};
  (champs || []).forEach(function (e) { if (e && e.id && e.d && typeof e.d === 'object') ch[e.id] = e.d; });
  if (mine && mine.uid && mine.save) {
    done[mine.uid] = 1;
    if (!DS.watchAllow || DS.watchAllow(mine.save)) {
      var s = mine.save, ids = [s.hero].concat(s.party || []), seen = {}, nm = nameOf(DS.playerName ? DS.playerName(s) : s.name), sq = DS.squadRead && DS.squadPack ? DS.squadRead(DS.squadPack(s, 1)) : null;
      ids.forEach(function (id) {
        var c = s.chars && s.chars[id]; if (!c || seen[id] || c.vac) return; seen[id] = 1;
        var who = (sq || []).filter(function (p) { return p.cls === c.cls; })[0] || { cls: c.cls, n: '' };
        put(out, mine.uid, 1, nm, who, gearOf(c.w, 'w'), Date.now()); put(out, mine.uid, 1, nm, who, gearOf(c.a, 'a'), Date.now());
      });
    }
  }
  (players || []).forEach(function (e) {
    var d = e && e.d, id = e && e.id; if (!id || done[id] || !d || typeof d !== 'object') return;
    var x = d.x && typeof d.x === 'object' ? d.x : {}; if (x.nw) { done[id] = 1; return; }
    var sq = typeof x.sq === 'string' && DS.squadRead ? DS.squadRead(x.sq) : null, nm = nameOf(d.name), at = ms(d.at), c = ch[id];
    if (!sq) { if (c) { done[id] = 1; champ(id, c, nm); } return; }
    done[id] = 1;
    sq.forEach(function (p) {
      ['w', 'a'].forEach(function (k) {
        var g = p[k]; if (!g || g.slot !== k) return;
        if (p.lord && c) { var full = gearOf(c[k], k); if (full && strip(full.id) === strip(g.id)) g = full; }
        put(out, id, 0, nm, p, gearOf(g.id, k), at);
      });
    });
  });
  function champ(id, c, nm) {
    if (!own(DS.CLASSES, c.cls)) return; var L = Math.max(1, Math.min(200, c.L | 0)), who = { cls: c.cls, n: nameOf(c.name), L: L, tier: DS.tierOfL(L), lv: DS.lvOfL(L), lord: true };
    put(out, id, 0, nm || who.n, who, gearOf(c.w, 'w'), ms(c.at)); put(out, id, 0, nm || who.n, who, gearOf(c.a, 'a'), ms(c.at));
  }
  Object.keys(ch).forEach(function (id) { if (!done[id]) { done[id] = 1; champ(id, ch[id], ''); } });
  return out.filter(function (r) { return r.v > 0; }).sort(function (a, b) { return b.v - a.v || b.g.enh - a.g.enh || a.at - b.at || (a.uid < b.uid ? -1 : 1); });
};
function myself() { var O = DS.Online, s = DS.G && DS.G.save, uid = MOCK ? MOCK.me : O && O.uid; return uid && s ? { uid: uid, save: s } : null; }
function rank() { if (S.raw) S.rows = DS.sanctumRank(S.raw.p, S.raw.c, myself()); return S.rows; }
function docs(snap) { return ((snap && snap.docs) || []).filter(function (d) { return d.exists !== false; }).map(function (d) { var x = null; try { x = d.data(); } catch (e) {} return { id: String(d.id), d: x }; }); }
function read(name) { var O = DS.Online; return Promise.resolve(O.db.collection(name).orderBy('at', 'desc').limit(LIM).get()).then(docs); }
DS.sanctumLoad = function (force) {
  var O = DS.Online, now = Date.now();
  if (S.st === 'loading') return S.job;
  if (S.raw && now - S.at < (force ? REGET : KEEP)) { rank(); return Promise.resolve(S.rows); }
  if (!MOCK && (!O || O.st !== 'ready' || !O.db)) return Promise.resolve(null);
  S.st = 'loading'; S.tryAt = now; changed();
  var get = MOCK ? (MOCK.fail ? Promise.reject({ code: 'x' }) : Promise.resolve([MOCK.p, MOCK.c])) :
    Promise.all([read('players').catch(function () { return null; }), read('champs').catch(function () { return null; })]);
  S.job = Promise.race([get, new Promise(function (_, no) { setTimeout(function () { no({ code: 'timeout' }); }, WAIT); })]).then(function (r) {
    if (!r[0] && !r[1]) throw { code: 'offline' };
    S.raw = { p: r[0] || [], c: r[1] || [] }; S.at = Date.now(); S.st = 'ok'; rank(); cheer(); changed(); return S.rows;
  }).catch(function () { S.st = S.raw ? 'ok' : 'err'; S.err = Date.now(); changed(); return null; });
  return S.job;
};
DS.sanctumMock = function (m) { MOCK = m || null; S = { st: 'idle', rows: [], at: 0, raw: null, err: 0 }; };      // 시험: { me, p: [{id,d}], c: [{id,d}], fail }
DS.sanctumState = function () { return S; };
DS.sanctumValue = value;
var changed = function () {}, cheer = function () {};
if (typeof document === 'undefined' || !DS.ui || !DS.View) return;

// ───────── 창 ─────────
var U = DS.ui, esc = U.esc, sheetOv = null, T = { title: '전설의 성소', sub: '가장 값진 장비 다섯 점 구경' };
function num(n) { return Math.round(n).toLocaleString('ko-KR'); }
function ago(t) { if (!t) return ''; var d = Math.max(0, Date.now() - t) / 1000; return d < 120 ? '방금' : d < 3600 ? Math.floor(d / 60) + '분 전' : d < 86400 ? Math.floor(d / 3600) + '시간 전' : Math.floor(d / 86400) + '일 전'; }
function gname(g) { var n = esc(g.short || g.name), e = g.enh ? ' +' + g.enh : ''; if (e) n = n.replace(e, ''); return '<span class="lg lg' + (g.grade >= 5 ? 5 : g.grade >= 4 ? 4 : 1) + '">' + n + '</span>' + (e ? ' <span class="' + DS.enhClass(g.enh) + '">' + e.trim() + '</span>' : ''); }
function whoTxt(p) { var C = DS.CLASSES[p.cls]; return esc((p.n && p.n !== C.name ? p.n + ', ' : '') + C.name + (p.tier ? ' ' + p.tier + '단' : '')); }
function face(p, px) { try { var nm = DS.dressName(DS.lookName(p.cls, p.tier || 1), { x: p.sx === 'f' ? 'f' : 'm' }); if (p.wi && DS.wiDressAdd) nm = DS.wiDressAdd(nm, p.wi, p.aw); return U.sprTag(nm, '', px); } catch (x) { return ''; } }
function row(r, i) {
  return '<button class="snr' + (r.me ? ' me' : '') + (i === 0 ? ' top' : '') + '" data-sn="' + i + '" style="--ec:' + DS.enhColor(r.g.enh) + '"><b class="snn num">' + (i + 1) + '</b><i class="sni lr' + Math.max(1, Math.min(5, r.g.grade | 0)) + '">' + DS.iconHtml('gear', r.id, { size: i === 0 ? 56 : 44 }) + '</i>' +
    '<span class="snt"><b>' + gname(r.g) + '</b><span class="sno">주인 <b>' + esc(r.owner) + '</b>' + (r.me ? ' <em>나</em>' : '') + '</span><small>' + whoTxt(r.who) + '</small></span><span class="snv"><small>가치</small><b class="num">' + num(r.v) + '</b></span></button>';
}
function mineHtml(rows) {
  var me = myself(), i, best = -1; if (!me) return '<p class="snm">로그인하면 내 장비도 함께 겨룬다.</p>';
  for (i = 0; i < rows.length; i++) if (rows[i].me) { best = i; break; }
  if (best < 0) return '<p class="snm">' + (DS.watchAllow && !DS.watchAllow(me.save) ? '구경 허락을 꺼 두어서 내 장비는 꽂히지 않는다.' : '아직 겨룰 장비가 없다.') + '</p>';
  if (best < N) return '<p class="snm on">내 장비가 <b class="num">' + (best + 1) + '</b>위에 꽂혀 있다!</p>';
  return '<p class="snm">내 가장 값진 장비: ' + gname(rows[best].g) + ' <b class="num">' + (best + 1) + '</b>위. 5위까지 가치 <b class="num">' + num(Math.max(1, rows[N - 1].v - rows[best].v)) + '</b> 남았다.</p>';
}
function html() {
  var rows = S.rows, h = '<p class="lead snl">전 서버에서 가장 값진 장비 다섯 점이 여기 꽂힌다.</p>';
  if (rows.length) h += '<div class="snlist">' + rows.slice(0, N).map(row).join('') + '</div>' + mineHtml(rows);
  else if (S.st === 'loading') h += '<p class="snm" role="status">장비를 불러오는 중이다.</p>';
  else if (S.st === 'ok') h += '<p class="snm">아직 꽂힌 장비가 없다.</p>';
  else h += '<p class="snm warn" role="status">지금은 서버에 닿지 않는다. 잠시 뒤 다시 열어 본다.</p>';
  return h + '<p class="hint sm">맹주와 출전한 사람이 입은 장비로 겨룬다. 가치는 모두 10단 10레벨에 맞춰 잰다.' + (S.at ? ' ' + (Date.now() - S.at < 120000 ? '방금' : ago(S.at) + '에') + ' 살펴봤다.' : '') + '</p>';
}
function detail(i) {
  var r = S.rows[i], g = r && r.g; if (!g) return;
  var blade = DS.asura && (g.core === DS.asura.trueId || g.core === DS.asura.id), h = '<div class="sndt" style="--ec:' + DS.enhColor(g.enh) + '"><div class="snart">' + (blade && DS.asura.panel ? DS.asura.panel(g.core === DS.asura.trueId) : DS.iconHtml('gear', r.id, { size: 112 })) + '</div>' +
    '<h2>' + gname(g) + '</h2><p class="lsub"><span class="snchip"><b class="num">' + (i + 1) + '</b>위</span><span class="snchip">가치 <b class="num">' + num(r.v) + '</b></span><span class="snchip">' + esc(g.kind) + '</span></p><p class="lstat">' + DS.statChips(g.stat) + '</p>';
  (g.affix || []).forEach(function (a) { h += '<p class="lax"><i>' + esc(a.name) + '</i> ' + esc(a.desc) + '</p>'; });
  (g.special || []).forEach(function (t) { h += '<p class="lax"><i>고유</i> ' + esc(t) + '</p>'; });
  h += '<div class="snown"><span>' + face(r.who, 3) + '</span><div><small>주인</small><b>' + esc(r.owner) + (r.me ? ' <em>나</em>' : '') + '</b><small>입은 사람: ' + whoTxt(r.who) + '</small>' + (r.at && !r.me ? '<small>' + ago(r.at) + '의 기록</small>' : '') + '</div></div>';
  if (g.lore) h += '<p class="llore">' + esc(g.lore) + '</p>';
  var o = U.overlay('<header class="sh"><h3>' + (i + 1) + '위의 장비</h3></header><div class="sb">' + h + '</div></div><div class="sfoot"><button class="btn wide" data-close>성소로 돌아가기</button></div>', 'snd'); U.hydrate(o);
}
DS.sanctumOpen = function () {
  DS.sanctumLoad(false); rank();
  var o = sheetOv = U.sheet(T.title, html, 'sanct');
  o.addEventListener('click', function (e) { var b = e.target.closest('[data-sn]'); if (b) { U.A('tap'); detail(+b.dataset.sn); } });
  return o;
};
changed = function () { if (sheetOv && sheetOv.isConnected && !sheetOv.classList.contains('ghost')) { var b = sheetOv.querySelector('.sb'); if (b) { b.innerHTML = html(); U.hydrate(b); } } };
// 내 장비가 처음 다섯 점 안에 들었을 때 한 번 알린다
cheer = function () {
  var mine = S.rows.slice(0, N).filter(function (r) { return r.me; }), i = mine.length ? S.rows.indexOf(mine[0]) : -1, key = 'ds_sanct', sig = mine.map(function (r) { return strip(r.id).replace(/\+.*/, ''); }).sort().join(), old = '';
  if (MOCK && !MOCK.cheer) return; try { old = localStorage.getItem(key) || ''; localStorage.setItem(key, sig); } catch (x) { return; }
  if (sig && sig.split(',').some(function (k) { return old.split(',').indexOf(k) < 0; })) { U.toast('전설의 성소에 내 장비가 꽂혔다! 지금 ' + (i + 1) + '위', 4200); U.A('win'); }
};
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick;
DS.ltTownRows = function (r, s) { return (rows0 ? rows0.apply(this, arguments) : '') + r('shrine', 'tw_medal', T.title, T.sub); };
DS.ltTownClick = function (k, o) { if (k === 'shrine') { DS.sanctumOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };

// ───────── 마을의 모습 ─────────
// 48 x 48 칸 안의 그림: 돌계단 위에 다섯 점. 자리는 [가운데 x, 땅에 닿는 y, 길이, 기울기]
var V = DS.View.prototype, ambient = V.drawAmbient, Q = 6, stone = null, stuck = {};
var SPOT = [[24, 23, 30, 0], [11.5, 26.5, 23, -0.1], [36.5, 26, 23, 0.1], [5, 33.5, 18, -0.16], [43, 34, 18, 0.16]];
var DRAW = [0, 1, 2, 3, 4];
function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function base() {
  if (stone) return stone;
  var c = mk(48 * Q, 48 * Q), g = c.getContext('2d'), i, a; g.scale(Q, Q); g.lineJoin = 'round';
  function el(x, y, rx, ry, f, st) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.2832); g.fillStyle = f; g.fill(); if (st) { g.strokeStyle = st; g.lineWidth = 0.8; g.stroke(); } }
  function lin(y0, y1, a0, b0) { var q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a0); q.addColorStop(1, b0); return q; }
  el(24, 33, 23.5, 11.5, 'rgba(20,24,20,.28)');
  // 부러진 돌기둥 넷 (뒤)
  [[5, 22, 13], [43, 22, 15], [14, 17, 9], [34, 17, 7]].forEach(function (p, j) {
    var w = j < 2 ? 5 : 4.2, x = p[0], y = p[1], h = p[2];
    g.fillStyle = '#4a4453'; g.fillRect(x - w / 2 - 0.9, y - h - 0.6, w + 1.8, h + 2);
    var q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); q.addColorStop(0, '#efe6d2'); q.addColorStop(0.55, '#cfc4b4'); q.addColorStop(1, '#94889a'); g.fillStyle = q; g.fillRect(x - w / 2, y - h, w, h);
    g.fillStyle = '#4a4453'; g.beginPath(); g.moveTo(x - w / 2 - 1, y - h - 0.7); g.lineTo(x - w / 6, y - h + 2.1); g.lineTo(x + w / 5, y - h + 0.5); g.lineTo(x + w / 2 + 1, y - h + 2.6); g.lineTo(x + w / 2 + 1, y - h - 1); g.lineTo(x - w / 2 - 1, y - h - 1); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(x - w / 2 - 1.2, y - h - 1); g.lineTo(x - w / 6, y - h + 1.2); g.lineTo(x + w / 5, y - h - 0.3); g.lineTo(x + w / 2 + 1.2, y - h + 1.7); g.lineTo(x + w / 2 + 1.2, y - h - 2); g.lineTo(x - w / 2 - 1.2, y - h - 2); g.fill(); g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(90,80,100,.35)'; for (i = 1; i < 3; i++) g.fillRect(x - w / 2 + i * w / 3, y - h + 3, 0.5, h - 3);
    g.fillStyle = '#4a4453'; g.fillRect(x - w / 2 - 1.4, y - 1.6, w + 2.8, 3.2); g.fillStyle = '#d9cfbd'; g.fillRect(x - w / 2 - 0.8, y - 1, w + 1.6, 2);
    g.fillStyle = '#6f9a4e'; g.beginPath(); g.ellipse(x - w / 4, y + 0.6, 2, 1, 0, 0, 6.3); g.fill();
  });
  // 둥근 돌단 두 겹
  el(24, 33.2, 23, 10.4, '#575063', '#3d3748'); el(24, 31.6, 23, 10.4, lin(21, 42, '#e6dcc9', '#a99fa9'), '#3d3748');
  for (i = 0; i < 18; i++) { a = i / 18 * 6.2832; g.strokeStyle = 'rgba(84,74,94,.45)'; g.lineWidth = 0.45; g.beginPath(); g.moveTo(24 + Math.cos(a) * 17, 31.6 + Math.sin(a) * 7.6); g.lineTo(24 + Math.cos(a) * 22.4, 31.6 + Math.sin(a) * 10.1); g.stroke(); }
  el(24, 31.4, 17, 7.6, '#8d8395'); el(24, 30.9, 16.6, 7.3, lin(23, 38, '#f0e8d8', '#bdb2b8'));
  // 가운데 한 단 더
  el(24, 26.4, 9, 4.3, '#575063', '#3d3748'); el(24, 24.4, 9, 4.3, lin(20, 29, '#fbf3e2', '#c7bcbf'), '#3d3748');
  // 새긴 고리
  g.strokeStyle = 'rgba(196,142,60,.8)'; g.lineWidth = 0.6; g.beginPath(); g.ellipse(24, 31, 13.6, 5.9, 0, 0, 6.2832); g.stroke();
  g.fillStyle = '#c48e3c'; for (i = 0; i < 12; i++) { a = i / 12 * 6.2832 + 0.2; g.save(); g.translate(24 + Math.cos(a) * 15.1, 31 + Math.sin(a) * 6.5); g.scale(1, 0.55); g.rotate(a); g.fillRect(-0.9, -0.3, 1.8, 0.6); g.fillRect(-0.3, -1, 0.6, 2); g.restore(); }
  // 틈의 이끼와 금
  g.strokeStyle = 'rgba(70,62,80,.6)'; g.lineWidth = 0.4; [[30, 35, 34, 37.6, 37, 37], [12, 30, 9.5, 33, 6.5, 33.4]].forEach(function (p) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.stroke(); });
  g.fillStyle = '#77a552'; [[3, 36, 2.6], [45, 36.4, 2.2], [20, 41.2, 2.4], [33, 40.6, 1.6]].forEach(function (p) { g.beginPath(); g.ellipse(p[0], p[1], p[2], p[2] * 0.42, 0, 0, 6.3); g.fill(); });
  return (stone = c);
}
// 날붙이는 날 끝이 아래로, 지팡이와 성구는 자루가 아래로 꽂힌다. 활, 권갑, 방어구는 받침대에 걸어 둔다.
var TURN = { sword: 2.356, lance: 2.356, staff: -0.785, wand: -0.785, bow: 0 };
function art(r, len) {
  var key = r.id + '|' + len; if (stuck[key] !== undefined) return stuck[key];
  var im = DS.iconCanvas('gear', r.id); if (!im) return (stuck[key] = null);
  var k = r.g.cat, on = own(TURN, k), W = Math.ceil(len * 1.5) * Q, c = mk(W, W), g = c.getContext('2d'), side = on && TURN[k] ? len * 1.14 / 1.3 : len * (k === 'bow' ? 0.86 : 0.7); g.scale(Q, Q); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  var mid = W / Q / 2; g.translate(mid, mid); if (on) g.rotate(TURN[k]); g.drawImage(im, -side / 2, -side / 2, side, side); g.setTransform(1, 0, 0, 1, 0, 0);
  // 실제로 칠해진 아래쪽 끝을 찾아 땅 밑으로 묻는다
  var d = g.getImageData(0, 0, W, W).data, x, y, y0 = W, y1 = 0; for (y = 0; y < W; y += 2) for (x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 150) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
  var bury = on ? (y1 - y0) * 0.17 : 0, cut = Math.round(y1 - bury); if (bury) g.clearRect(0, cut, W, W - cut);
  c._cut = cut / Q; c._mid = mid; c._w = W / Q; c._on = on; var tint = mk(W, W), tg = tint.getContext('2d'); tg.drawImage(c, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = DS.enhColor(r.g.enh); tg.fillRect(0, 0, W, W); c._tint = tint;
  return (stuck[key] = c);
}
var glow = {};
function halo(col) { if (glow[col]) return glow[col]; var c = mk(64, 64), g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, col); q.addColorStop(0.35, col); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 0.8; g.fillStyle = q; g.fillRect(0, 0, 64, 64); return (glow[col] = c); }
function drawShrine(g, ox, oy, t, still) {
  var rows = S.rows, j, i, p, r, im, x, y, col, w, pu;
  g.drawImage(base(), ox, oy - 8, 48, 48);
  for (j = 0; j < DRAW.length; j++) {
    i = DRAW[j]; p = SPOT[i]; r = rows[i]; x = ox + p[0]; y = oy - 8 + p[1]; pu = still ? 0.7 : 0.65 + 0.35 * Math.sin(t * 1.7 + i * 1.9);
    g.fillStyle = 'rgba(40,32,52,.75)'; g.beginPath(); g.ellipse(x, y, r ? 2.6 : 1.8, r ? 1 : 0.7, 0, 0, 6.3); g.fill();
    im = r && art(r, p[2]);
    if (!im) { g.globalAlpha = 0.3 + 0.2 * pu; g.fillStyle = '#ffe9a8'; g.fillRect(x - 0.3, y - 4, 0.6, 4); g.globalAlpha = 1; continue; }
    col = DS.enhColor(r.g.enh); w = p[2];
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.34 * pu; g.drawImage(halo(col), x - w * 0.55, y - w * 1.05, w * 1.1, w * 1.25);
    if (i === 0) { var q = g.createLinearGradient(0, y - 46, 0, y); q.addColorStop(0, 'rgba(255,240,190,0)'); q.addColorStop(1, 'rgba(255,236,170,' + (0.34 * pu).toFixed(3) + ')'); g.globalAlpha = 1; g.fillStyle = q; g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x - 9, y - 46); g.lineTo(x + 9, y - 46); g.lineTo(x + 5, y); g.fill(); }
    g.restore();
    g.save(); g.translate(x, y); g.rotate(p[3]); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    var lift = im._on ? 0 : 1.2, dx = -im._mid, dy = -im._cut - lift;
    if (!im._on) { g.fillStyle = '#4a3a34'; g.fillRect(-0.9, -4, 1.8, 4.4); g.fillStyle = '#8a6a4a'; g.fillRect(-0.5, -4, 1, 4); }
    if (r.g.enh >= 3) { g.globalAlpha = 0.5 * pu; g.globalCompositeOperation = 'lighter'; g.drawImage(im._tint, dx - 0.6, dy, im._w, im._w); g.drawImage(im._tint, dx + 0.6, dy, im._w, im._w); if (r.g.enh >= 21 && !still) { var sw = Math.sin(t * 2.2 + i); g.globalAlpha = 0.28; g.drawImage(im._tint, dx + sw * 2.2, dy, im._w, im._w); g.drawImage(im._tint, dx - sw * 2.2, dy, im._w, im._w); } g.globalCompositeOperation = 'source-over'; }
    g.globalAlpha = 1; g.drawImage(im, dx, dy, im._w, im._w); g.restore();
    if (im._on) { g.fillStyle = '#5a5064'; g.beginPath(); g.moveTo(x - 2.8, y + 0.7); g.lineTo(x - 1.5, y - 0.9); g.lineTo(x - 0.3, y + 0.1); g.lineTo(x + 1.2, y - 1); g.lineTo(x + 2.9, y + 0.7); g.fill(); g.fillStyle = '#d8cdc0'; g.beginPath(); g.moveTo(x - 2.3, y + 0.5); g.lineTo(x - 1.5, y - 0.4); g.lineTo(x - 0.3, y + 0.5); g.fill(); g.beginPath(); g.moveTo(x + 0.4, y + 0.5); g.lineTo(x + 1.2, y - 0.5); g.lineTo(x + 2.3, y + 0.5); g.fill(); }
    if (!still) { g.fillStyle = col; for (var k = 0; k < (i ? 2 : 5); k++) { var ph = (t * 0.35 + k * 0.37 + i * 0.21) % 1; g.globalAlpha = Math.sin(ph * Math.PI) * 0.85; g.fillRect(x + Math.sin(k * 2.4 + i + t * 0.6) * w * 0.28, y - 2 - ph * w * 1.05, 0.8, 0.8); } g.globalAlpha = 1; }
  }
}
DS.sanctumDraw = drawShrine;      // 시험용
V.drawAmbient = function (g, dt) {
  var out = ambient.apply(this, arguments), G = DS.G, z = G && G.zone;
  if (!G || this !== G.view || !this.sim || this.sim.mode !== 'town' || this.sim.combat || G.scn || !z || !z.pois) return out;
  var p = z.pois.filter(function (q) { return q.t === 'shop' && q.kind === 'shrine'; })[0]; if (!p) return out;
  var now = Date.now(); if (S.st !== 'loading' && (!S.raw || now - S.at > KEEP) && now - (S.tryAt || 0) > 30000 && !document.hidden) DS.sanctumLoad(false);
  g.save(); try { drawShrine(g, p.bx * 16, p.by * 16, this.time || 0, !!(this.calmN || this.lowFx || (DS.fxLite && DS.fxLite()))); } finally { g.restore(); }
  return out;
};
var css = document.createElement('style'); css.id = 'snCss';
css.textContent = '.snlist{display:grid;gap:7px}.snl{margin:0 0 8px}' +
  '.snr{display:grid;grid-template-columns:22px auto minmax(0,1fr) auto;gap:9px;align-items:center;width:100%;min-height:60px;padding:7px 10px 7px 8px;text-align:left;color:var(--bone);border-radius:12px;border:1px solid color-mix(in srgb,var(--ec) 42%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--ec) 17%,#151526),#141322 62%)}' +
  '.snr.top{border-width:2px;border-color:#f0b64a;box-shadow:0 0 16px -4px #f0b64a}.snr.me{outline:2px solid #66cde8;outline-offset:-3px}.snn{font-size:20px;text-align:center;color:#f0c874}.sni{display:grid;place-items:center;filter:drop-shadow(0 0 5px var(--ec))}' +
  '.snt{display:grid;gap:2px;min-width:0}.snt>b{font-size:16px;overflow-wrap:anywhere}.sno{font-size:14px}.snt small{font-size:12.5px;color:#b9b2c6;overflow-wrap:anywhere}.snr em,.snown em{font-style:normal;font-size:12px;color:#10202a;background:#66cde8;border-radius:5px;padding:0 5px}' +
  '.snv{display:grid;justify-items:end}.snv small{font-size:12px;color:#b9b2c6}.snv b{font-size:17px;color:#ffe2a0}.snm{margin:10px 0 2px;text-align:center}.snm.on{color:#ffe2a0;font-weight:700}' +
  '.sndt{text-align:center}.snart{display:grid;place-items:center;min-height:124px;filter:drop-shadow(0 0 14px var(--ec))}.snchip{display:inline-block;margin:0 3px;padding:3px 9px;border-radius:99px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);font-size:13.5px}.sndt .lax,.sndt .llore{text-align:left}' +
  '.snown{display:flex;gap:12px;align-items:center;text-align:left;margin:12px 0;padding:10px 12px;border-radius:12px;border:1px solid rgba(240,182,74,.45);background:rgba(240,182,74,.08)}.snown>div{display:grid;gap:2px;min-width:0}.snown b{font-size:17px}.snown small{font-size:13px;color:#c9c2d4}';
document.head.appendChild(css);
})();
