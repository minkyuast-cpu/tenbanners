// 한 대에 마지막 맹주 한 명. 기록은 세대별로 남기고 출전할 다섯 자리만 따로 고른다.
// save.five = { v:1, book:[{g,c,old?}], team:[{g,p}] }. c는 전당의 맹주 기록이고 p는 앞줄 왼쪽부터 0~14.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(n, lo, hi) { return Number.isInteger(n) && n >= lo && n <= hi; }
function gen(g) { return num(g, 1, 999999); }
function str(s, n) { return typeof s === 'string' && s.length <= n; }
function cls(k) { return str(k, 16) && own(D.CLASSES, k) && !D.CLASSES[k].master; }

// 받은 문서에서 읽어도 되는 칸만 새로 쓴다. 전당이 거른 기술·장비와 실제 싸움에 쓰는 수치로만 돌려준다.
var fields = ['hp','mp','atk','mag','def','res','spd','cr','dr','r0','r1','bs','up','ur'];
function snap(c) {
  if (!obj(c) || c.k !== 'lord' || !cls(c.cls) || !num(c.L, 1, 110) || !num(c.g, 1, 5) ||
      !str(c.name, 24) || !c.name.trim() || !str(c.house, 32) || !str(c.sk, 200) ||
      !str(c.ul, 40) || !str(c.w, 40) || !str(c.a, 40) || !cls(c.hs)) return null;
  var o = { name:c.name, house:c.house, cls:c.cls, hs:c.hs, L:c.L, g:c.g, k:'lord', pl:'맹주', sk:c.sk, ul:c.ul, w:c.w, a:c.a };
  for (var i = 0; i < fields.length; i++) {
    var k = fields[i]; if (!num(c[k], 0, 1000000)) return null;
    o[k] = c[k];
  }
  if (!o.hp || !o.spd || !num(o.r1, 1, 6) || o.r0 > o.r1 || !num(o.bs, 50, 300) ||
      !num(o.up, 100, 250) || !num(o.ur, 50, 250) || o.cr > 2000 || o.dr > 500) return null;
  if (o.L > 100) {
    if (!str(c.tk, 24) || !D.ascCls(c.tk) || c.tk.split('+').indexOf(o.cls) < 0) return null;
    o.tk = c.tk;
  } else if (c.tk != null) return null;
  if (c.wi != null) {
    if (!str(c.wi, 32) || !own(D.WI, c.wi)) return null;
    o.wi = c.wi;
    if (c.wa === 1) o.wa = 1;
  }
  if (c.wa != null && !o.wa) return null;
  if (o.ul && (!own(D.ULTS, o.ul) || (o.ul.slice(0, 2) === 'w_' && o.ul !== 'w_' + o.wi + (o.wa ? '_x' : '')))) return null;
  // 전당은 모든 병과의 기술 이름을 안다. 여기서는 배운 병과의 기술과 초월로 물려받은 셋만 고른다.
  var skills = D.charSkills({ cls:o.cls, L:Math.min(o.L, 100) }), inherited = 0;
  if (o.tk) skills.push(D.ASC[o.tk].sk);
  o.sk = o.sk.split(',').filter(function (id) {
    return skills.indexOf(id) >= 0 || (o.tk && /^xu_/.test(id) && ++inherited <= 3);
  }).join(',');
  var pc = c.pc, lk = c.lk;
  if (pc != null) {
    if (!Array.isArray(pc) || pc.length !== 5 || !Number.isFinite(pc[0]) || !Number.isFinite(pc[1]) ||
        !Number.isFinite(pc[2]) || !str(pc[3], 10) || pc[4] !== '') return null;
    o.pc = pc.slice();
  }
  if (lk != null) {
    if (!Array.isArray(lk) || lk.length !== 3 || !str(lk[0], 160) || !str(lk[1], 24) || !Number.isFinite(lk[2])) return null;
    if (D.hallLookOK(lk[0])) o.lk = lk.slice();
  }
  var doc = D.hallRow('five', { v:1, c:o }), r = doc && doc.champ;
  if (!r || r.k !== 'lord' || r.L !== o.L || r.w !== o.w || r.a !== o.a || !Number.isFinite(r.pow)) return null;
  o.name = r.name; o.house = r.house; o.pow = Math.round(r.pow);
  o.hp = r.hp; o.mp = r.mp; o.atk = r.atk; o.mag = r.mag; o.def = r.def; o.res = r.res;
  o.spd = Math.round(r.spd * 100); o.cr = Math.round(r.crit * 1000); o.dr = Math.round(r.drain * 1000);
  o.pc = [r.spd, r.crit, r.drain, r.personal || '', ''];
  o.sk = r.skills.join(',');
  if (r.lk) o.lk = r.lk;
  return o;
}
function safeSnap(c) { try { return snap(c); } catch (x) { return null; } }
function lord(s) {
  // 옛 저장 일부가 깨져도 다음 세대로 가는 길은 막지 않는다.
  try { return snap(D.hallSnap(s, 'h')); } catch (x) { if (D.DEBUG) throw x; return null; }
}

// 공개 명단은 한 줄이라도 비었거나 겹치면 그 판을 받지 않는다. 개인 명단은 빈 명단으로 되돌릴 수도 있다.
function positions(a, read) {
  if (!Array.isArray(a) || a.length > 5 || (read && !a.length)) return null;
  var out = [], used = {}, cells = {};
  for (var i = 0; i < a.length; i++) {
    var q = a[i];
    if (!obj(q) || !gen(q.g) || !num(q.p, 0, 14) || used[q.g] || cells[q.p]) return null;
    used[q.g] = cells[q.p] = 1;
    var t = { g:q.g, p:q.p };
    if (read) { t.c = safeSnap(q.c); if (!t.c) return null; }
    out.push(t);
  }
  return out;
}
D.fiveRead = function (list) { return positions(list, true); };

// 옛 판은 마지막 물결의 맹주 번호와 평화의 기록을 맞춘다. 도중에 물려준 맹주나 전당의 다른 챔프는 넣지 않는다.
// 평화에 후계자가 섰다면 peace의 레벨은 후계자의 것이다. 이때는 떠난 이의 기록을 본다.
function oldSnap(s, g, pid, kept) {
  var p = pid && s.lin && s.lin.P && s.lin.P[pid], sn = p && p.snap || {};
  if (!obj(p) && !kept) return null;
  if (!p) p = {};
  var film = s.film && s.film.g && s.film.g[g], scene = film && Array.isArray(film.sc) &&
    film.sc.filter(function (q) { return q && q.k === 'stand'; })[0];
  var face = scene && scene.f && scene.f[0], look = face && str(face[0], 160) ? face[0] : '';
  var name = scene && scene.n && scene.n[0] || kept && kept.name || p.ttl || p.n;
  var job = kept && kept.cls || sn.cls || p.cls, L = kept && kept.L0 || sn.L || p.L;
  if (!str(name, 24) || !name || !cls(job) || !num(L, 1, 110)) return null;
  var wi = /[#,]wi=([A-Za-z0-9_]+)/.exec(look), id = wi ? wi[1] : p && p.wi;
  var aw = wi ? /[#,]wa=1(,|$)/.test(look) : p && p.wa;
  var tk = sn.tk;
  if (L > 100) {
    var z = look.split('#')[0].replace(/_11$/, '');
    if (own(D.CLASSES, z) && D.CLASSES[z].asc) tk = D.CLASSES[z].asc;
    if (!str(tk, 24) || !D.ascCls(tk) || tk.split('+').indexOf(job) < 0) L = 100;
  }
  var h = { id:1, name:name, cls:job, L:L }, ps = h.ps = { L:L, g:3 };
  if (L > 100) { h.tk = ps.tk = tk; h.tz = ps.tz = 1; }
  if (str(id, 32) && own(D.WI, id)) {
    ps.wi = id; ps.g = 5; if (aw) ps.wa = 1;
    ps.ul = 'w_' + id + (aw ? '_x' : '');
  }
  // 옛 기록에 없는 장비·성장은 기본값으로만 채운다. 실제 부대와 전당의 한 자리는 그대로 둔다.
  D.stdGear(h, D.tierOfL(L));
  return lord({ hero:1, chars:{ 1:h }, mercs:[], name:name });
}
function recover(s, book, seen) {
  var e = s.eg, ids = {}, keep = {}, pass = e.pass, hero = s.chars && s.chars[s.hero];
  function want(g) { return gen(g) && g < e.gen && !seen[g]; }
  function add(g, c) { if (c) { book.push({ g:g, c:c, old:1 }); seen[g] = 1; } }
  function note(g, pid) { if (want(g) && Number.isSafeInteger(pid) && pid > 0) ids[g] = pid; }
  if (s.lin && Array.isArray(s.lin.log)) s.lin.log.forEach(function (x) { if (x && x.t === 'stand' && x.x) note(x.x.g, x.a); });
  if (e.stand && !e.stand.on) note(e.stand.g, e.stand.lp);
  if (Array.isArray(e.hist)) e.hist.forEach(function (h) { if (h && h.w != null) note(h.g, h.lp); });
  // 평화가 막 시작된 옛 판을 열었다. 아직 한 해도 지나지 않았다면 옛 맹주를 그대로 읽을 수 있다.
  var prev = e.gen - 1;
  if (pass && pass.g === e.gen && pass.y === 0 && !pass.hd && !pass.hand && hero && want(prev) &&
      (!ids[prev] || ids[prev] === hero.pid)) add(prev, lord(s));
  if (Array.isArray(e.roll)) e.roll.forEach(function (r) {
    if (!r || !gen(r.g) || !want(r.g - 1) || r.how !== 'keep' || !Array.isArray(r.peace)) return;
    var h = r.peace.filter(function (q) { return q && q.k === 'c'; })[0];
    if (h) { keep[r.g - 1] = h; if (!ids[r.g - 1]) ids[r.g - 1] = 0; }
  });
  Object.keys(ids).forEach(function (k) {
    if (want(+k)) add(+k, oldSnap(s, +k, ids[k], keep[k]));
  });
}
D.fiveBook = function (s) {
  var a = s && s.five && s.five.book, b = [], seen = {}, g = s && s.eg && s.eg.gen;
  if (!gen(g) || g < 2) return b;
  if (Array.isArray(a)) a.forEach(function (r) {
    if (!obj(r) || !gen(r.g) || r.g >= g || seen[r.g]) return;
    var c = safeSnap(r.c); if (!c) return;
    var row = { g:r.g, c:c }; if (r.old === 1) row.old = 1;
    seen[r.g] = 1; b.push(row);
  });
  if (b.length < g - 1) recover(s, b, seen);
  return b.sort(function (x, y) { return y.g - x.g; });
};
function fromBook(b, t) {
  if (!t) return null;
  var rows = {};
  b.forEach(function (r) { rows[r.g] = r.c; });
  for (var i = 0; i < t.length; i++) if (!rows[t[i].g]) return null;
  return t.map(function (q) { return { g:q.g, p:q.p, c:rows[q.g] }; });
}
D.fiveTeam = function (s) {
  var t = positions(s && s.five && s.five.team, false);
  return t && t.length ? fromBook(D.fiveBook(s), t) || [] : [];
};
D.fiveSet = function (s, a) {
  var t = positions(a, false);
  if (!obj(s) || !t) return false;
  var b = D.fiveBook(s);
  if (!fromBook(b, t)) return false;
  s.five = { v:1, book:b, team:t };
  return true;
};
D.fiveFix = function (s) {
  var b = D.fiveBook(s), t = positions(s.five && s.five.team, false);
  if (b.length) s.five = { v:1, book:b, team:fromBook(b, t) ? t : [] };
  else delete s.five;
};
D.fiveKeep = function (s) {
  var g = s.eg.gen, h = s.chars && s.chars[s.hero];
  if (!gen(g) || !h || h.down || h.vac) return;
  var c = lord(s); if (!c) return;
  D.fiveFix(s);
  if (!s.five) s.five = { v:1, book:[], team:[] };
  s.five.book.unshift({ g:g, c:c });
};
})(DS);
