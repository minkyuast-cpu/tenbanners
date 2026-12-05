// 전민 2.16.0 「길손」: 다른 플레이어의 맹주가 떠돌이 영웅으로 들른다.
//   내보내는 것: 내 공개 기록 문서의 덧붙는 칸 x.l = [성별 0·1·2, 살빛 0~3, 깃발 말 번호]. 글자는 없다. 이름 · 병과 · 단은 기록 줄에 이미 있는 것.
//     깃발 말은 정해진 목록에서 고른다 (DS.VISIT_BAN). 제 손으로 쓰는 글은 맹주 이름뿐이다.
//   읽는 것: peers.js 가 가끔 한 번 읽어 쥔 줄 가운데, 이름이 거르개를 통과했고 x.l 을 실은 사람만 길손이 된다.
//   (가) 마을의 길손: 마을에 들어설 때 가끔 (앞 길손이 온 지 30분이 지났고 열에 여섯) 한 사람이 광장에 선다. 20분쯤 머문다.
//        말을 걸면 셋 가운데 하나를 고른다: 선물 (그 사람에게서 한 번뿐 · 약초 1) · 겨루기 (잃는 것 없는 한 판 · 주간 도전처럼 능력치를 맞춘다 · 마을에서만) · 한마디 (정해진 목록의 한 줄).
//        고르면 길손은 떠난다. 들판의 쉼터에서 쉴 때도 가끔 먼저 와 앉아 있다 (선물 · 한마디만).
//   (나) 마지막 물결의 「이름 잃은 영웅」: 같은 병과의 길손이 있으면 그 사람의 성별 · 살빛을 입는다. 보이는 것만 바뀐다:
//        이름은 「이름 잃은 …」 그대로, 능력치 · 뽑기 · 엔진 난수는 건드리지 않는다 (stand.js 는 고치지 않았다 · DS.standOnHero 를 감싸 화면에서만 입힌다).
//        봇 · 머리 없는 시험에는 화면도 네트워크도 없으니 지금과 똑같다.
//   끄기: 설정 「온라인」의 「길손과 기록 나누기」 하나 (save.opt.vz === false). 끄면 내 것을 싣지 않고 남의 것도 읽지 않는다 (주간 기록판도 혼자 하는 기록이 된다).
//   저장: save.vz = { b 내 깃발 말 번호, t 앞 길손이 온 때 (ms), g [선물을 받은 사람의 표 … 40] }. 없어도 된다.
//   위쪽은 순수 함수. 「── 화면」 아래는 브라우저에서만.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var VZ = DS.VISIT = { gap: 1800000, stay: 1200000, chance: 0.6, rest: 0.35, giftMax: 40, gift: { herb: 1 }, spots: [[12, 8], [11, 7], [5, 8], [14, 13], [6, 13], [12, 13]] };
var BAN = DS.VISIT_BAN = ['깃발은 높이, 고개는 낮게.', '오늘도 한 걸음.', '약초는 넉넉히 챙기자.', '지나는 길이오. 차 한 잔 합시다.', '우리 가문은 밥심으로 싸운다.', '물결은 막으라고 있는 것.', '늦어도 간다.', '칼보다 발이 빨라야 산다.'];
var TIP = DS.VISIT_TIP = ['약초는 쓰는 사람의 체력을 40% 채운다오.', '기운초를 쓰면 15초 동안 부대 모두가 다시 못 쓴다오.', '숲에 서면 받는 피해가 20% 준다오.', '고지에 선 궁병은 사거리가 1 늘어난다오.', '늪에 서면 받는 피해가 10% 는다오.', '물에는 해병과 비병만 들어간다오.', '주간 도전은 월요일마다 새로 바뀐다오.', '마지막 물결에서 쓰러진 이는 그 싸움에서만 빠진다오.', '유품은 같은 가문이 들어야 덤이 붙는다오.'];
var T = DS.VISIT_TXT = {
  tag: '길손', who: '{h} · {t}', hi: ['지나던 길에 깃발이 보여 들렀소.', '먼 길을 왔소. 잠깐 쉬어 가도 되겠소?', '이 마을 국밥이 맛있다 들었소.'], hiRest: '쉼터에 먼저 와 앉은 길손이 있다.',
  gift: '선물을 받는다', giftS: '{r}', giftGot: '지난번에 이미 받았다', giftDone: '{a}{이가} 꾸러미를 주고 갔다. {r}.',
  spar: '겨루어 본다', sparS: '잃는 것 없는 한 판. 능력치를 맞춘다', sparNo: '지금은 겨룰 수 없다',
  tip: '한마디를 듣는다', tipS: '먼 길에서 들은 이야기',
  later: '다음에', bye: '또 봅시다. 깃발 잘 지키시오.', ok: '잘 가시오', left: '{a}{이가} 길을 떠났다',
  optH: '길손과 기록 나누기', optD: '내 맹주의 모습과 주간 도전 점수를 다른 사람에게 보이고, 다른 맹주가 길손으로 들릅니다. 이름 말고는 글을 싣지 않습니다.', on: '켬', off: '끔',
  banH: '내 깃발 말', banD: '길손으로 갔을 때 보이는 한 줄: 「{b}」', banB: '바꾸기',
  heroLike: '「{a}」 맹주를 닮았다',
  sparName: '길손과 겨루기', sparPlace: '마을 빈터', sparBan: '잃는 것은 없다. 솜씨만 본다.', sparWin: '겨루기에서 이겼다', sparLose: '겨루기에서 졌다', sparWinL: '「졌소. 좋은 솜씨요.」', sparLoseL: '「아직 멀었소. 다음에 또 합시다.」'
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bat(w) { w = String(w == null ? '' : w); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0; }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? (bat(w) > 0 ? pair[0] : pair[1]) : ''); }); }
function hsh(t) { t = String(t); var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
DS.ltShare = function (s) { s = s || (DS.G && DS.G.save); return !(s && s.opt && s.opt.vz === false); };

// ── 저장 ──
DS.visitFix = function (s) {
  if (!s) return s;
  if (s.opt && typeof s.opt === 'object' && s.opt.vz != null && s.opt.vz !== false) delete s.opt.vz;
  var v = s.vz; if (v == null) return s;
  if (typeof v !== 'object' || Array.isArray(v)) { delete s.vz; return s; }
  var b = Math.round(+v.b), t = +v.t, g = [];
  (Array.isArray(v.g) ? v.g : []).slice(-VZ.giftMax).forEach(function (x) { x = Math.round(+x); if (x > 0 && x <= 4294967295 && g.indexOf(x) < 0) g.push(x); });
  s.vz = { b: b >= 0 && b < BAN.length ? b : 0, t: t > 0 && t <= Date.now() + 86400000 ? t : 0, g: g };
  return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.visitFix(r); } catch (x) { delete r.vz; if (DS.DEBUG) throw x; } } return r; };
function st(s, make) { if (s && !s.vz && make) s.vz = { b: DS.visitBanOf(s), t: 0, g: [] }; return s ? s.vz || null : null; }
DS.visitBanOf = function (s) { var v = s && s.vz; if (v && v.b >= 0 && v.b < BAN.length) return v.b; var h = s && s.chars && s.chars[s.hero]; return hsh((s && s.name) + ':' + ((h && h.pid) || 0)) % BAN.length; };
// 내 맹주의 모습 [성별, 살빛, 깃발 말]
DS.visitLook = function (s) {
  var h = s && s.chars && s.chars[s.hero]; if (!h || h.vac || !h.ps) return null;
  var p = s.lin && s.lin.P && h.pid ? s.lin.P[h.pid] : null, sx = (p && p.sx) || h.sx || '', v = Math.round(+h.ps.v) || 0;
  return [sx === 'm' ? 1 : sx === 'f' ? 2 : 0, v >= 1 && v <= 3 ? v : 0, DS.visitBanOf(s)];
};
(DS.ltXP = DS.ltXP || {}).l = function (s) { return DS.visitLook(s); };
// 내 문서에 싣는 덧붙는 칸 (online.js 가 DS.onlineXP 를 부른다): 나누기가 꺼져 있으면 싣지 않는다. 올리기가 막힌 동안(평화의 창 · 마지막 물결)에는 앞서 실은 것 그대로
var lastX = null;
DS.ltX = function (s) {
  if (!s || !DS.ltShare(s)) return null;
  if (DS.onlineCanUpload && !DS.onlineCanUpload(s)) return lastX;
  var out = null, P = DS.ltXP || {};
  for (var k in P) { var v = null; try { v = P[k](s); } catch (x) { v = null; } if (v != null) { out = out || {}; out[k] = v; } }
  lastX = out; return out;
};
if (DS.onlineXP && !DS.onlineXP._lt) { DS.onlineXP.push(function (s) { return DS.ltX(s); }); DS.onlineXP._lt = 1; }
// 남의 줄 → 길손 { id, h 표, name, cls, tier, sx, v, ban } 또는 null
DS.visitPeer = function (r) {
  if (!r || !r.name || !r.x || !Array.isArray(r.x.l)) return null;
  var l = r.x.l, ok = function (v, hi) { return typeof v === 'number' && v === Math.floor(v) && v >= 0 && v <= hi; };
  if (!ok(l[0], 2) || !ok(l[1], 3) || !ok(l[2], BAN.length - 1)) return null;
  return { id: r.id, h: hsh(r.id) || 1, name: r.name, cls: r.cls, tier: r.tier, sx: l[0] === 1 ? 'm' : l[0] === 2 ? 'f' : '', v: l[1], ban: BAN[l[2]] };
};
DS.visitPool = function (s) {
  if (!DS.ltShare(s) || !DS.peersNow) return [];
  return DS.peersNow().map(DS.visitPeer).filter(Boolean);
};
DS.visitSprite = function (v) { return DS.lookName && DS.dressName ? DS.dressName(DS.lookName(v.cls, v.tier), { x: v.sx, v: v.v }) : 'npc_0'; };
// 이름 잃은 영웅이 입을 길손: 같은 병과에서 (물결 번호와 몇째인지로 고른다 · 엔진 난수는 쓰지 않는다)
DS.visitHeroPick = function (pool, cls, n, k) {
  var a = (pool || []).filter(function (v) { return v.cls === cls; }); if (!a.length) return null;
  a.sort(function (x, y) { return x.h - y.h; });
  return a[(Math.max(0, n | 0) * 7 + Math.max(0, k | 0) * 3) % a.length];
};

// ── 화면 ──
var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
var cur = null;      // 지금 둘레에 있는 길손 { v, until, done, rest }
function sv() { return (DS.wkLive && DS.wkLive() ? DS.wkLive().real : null) || G.save; }
function around() { return cur && !cur.done && Date.now() < cur.until ? cur : null; }
DS.visitCur = function () { return around(); };
function roll(s) {
  if (around() || !s || !DS.ltShare(s)) return;
  var h = s.chars && s.chars[s.hero]; if (!h || h.vac) return;
  var S = st(s, false), now = Date.now(); if (S && S.t && now - S.t < VZ.gap && now >= S.t) return;
  var pool = DS.visitPool(s);
  if (!pool.length) { if (DS.peersGet) DS.peersGet(null); return; }      // 다음에 들어설 때를 위해 읽어 둔다
  if (Math.random() >= VZ.chance) return;
  var v = pool[Math.floor(Math.random() * pool.length) % pool.length];
  st(s, true).t = now; cur = { v: v, until: now + VZ.stay, done: 0 };
}
// 시험 · 미리 보기: 지금 길손을 세운다 (v 가 없으면 쥔 줄에서 첫 사람)
DS.visitForce = function (v) { v = v || DS.visitPool(sv())[0]; if (!v) return null; cur = { v: v, until: Date.now() + VZ.stay, done: 0 }; return cur; };
function spotOf(z) {
  for (var i = 0; i < VZ.spots.length; i++) {
    var x = VZ.spots[i][0], y = VZ.spots[i][1]; if (!z.rows[y] || x < 1 || x >= z.w - 1) continue;
    var k = DS.TILE_CH[z.rows[y][x]]; if (k !== 'plain' && k !== 'sand') continue;
    if (z.pois.some(function (q) { return (Math.abs(q.x - x) <= 1 && q.y === y) || (q.ax === x && q.y === y) || (q.t === 'shop' && x >= q.bx - 1 && x <= q.bx + 3 && y >= q.by && y <= q.by + 3) || (q.t === 'exit' && Math.abs((q.inx == null ? q.x : q.inx) - x) + Math.abs((q.iny == null ? q.y : q.iny) - y) <= 2); })) continue;
    return [x, y];
  }
  return null;
}
function dropLive(z, p) {      // 서 있는 장면에서 바로 걷는다 (그림 · 막힌 칸)
  try {
    if (G.zone !== z || !G.sim || !G.view || G.scn || G.stand) return;
    var D = G.view.decor || [], i;
    for (i = D.length - 1; i >= 0; i--) if (D[i].poi === p || (D[i].x === p.x && D[i].y === p.y && D[i].sprite === p.sprite)) D.splice(i, 1);
    var B = G.sim.block; if (B) { B[p.y * z.w + p.x] = 0; if (p.ax != null) B[p.y * z.w + p.ax] = 0; }
    if (!U.calm() && G.view.burst) G.view.burst(p.x, p.y, ['#efe6d0', '#c6c0da'], 8, { up: 18, grav: -6, spd: 10, life: 0.6 });
  } catch (x) { if (DS.DEBUG) throw x; }
}
function sync(z, entering) {
  var a = around(), has = false, i;
  for (i = z.pois.length - 1; i >= 0; i--) {
    var p = z.pois[i]; if (p.kind !== 'visit') continue;
    if (a && p.vh === a.v.h && !entering) { has = true; continue; }
    z.pois.splice(i, 1); if (!entering) dropLive(z, p);
  }
  if (!has && entering && a) {
    var sp = spotOf(z); if (!sp) return;
    z.pois.push({ t: 'npc', kind: 'visit', x: sp[0], y: sp[1], look: a.v.h % 4, sprite: DS.visitSprite(a.v), text: '', label: a.v.name, sub: T.tag, lx: sp[0], ly: sp[1] - 1.25, vh: a.v.h });
  }
}
var bz0 = DS.buildZone;
if (bz0) DS.buildZone = function (id) {
  var z = bz0.apply(this, arguments);
  try {
    if (z && z.town && z.pois) {
      var entering = G.zone !== z || !G.sim, s = sv();
      if (entering && !G.scn && !G.stand && s) roll(s);
      if (entering || z.pois.some(function (p) { return p.kind === 'visit'; })) sync(z, entering);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return z;
};
function leave(a, quiet) {
  if (!a) return; a.done = 1;
  if (G.zone && G.zone.town) sync(G.zone, false);
  if (!quiet) U.toast(fill(T.left, { a: a.v.name }), 2200);
}
function itemsTxt(items) { var out = []; for (var k in items) if (items[k] && DS.ITEMS[k]) out.push(DS.ITEMS[k].name + ' ' + items[k]); return out.join(', '); }
function houseOf(v) { return (DS.castHouse && DS.castHouse(v.cls)) || (DS.flagName ? DS.flagName(v.cls) : ''); }
DS.visitOpen = function (p, o) {
  var a = around(), s = sv(); if (!a || !s) { if (p && G.zone) sync(G.zone, false); return null; }
  o = o || {};
  var v = a.v, S = st(s, true), gifted = S.g.indexOf(v.h) >= 0, town = !!(G.zone && G.zone.town) && !o.rest, canSpar = town && DS.wkSpar && !(DS.wkSparWhy && DS.wkSparWhy());
  var hi = o.rest ? T.hiRest : T.hi[v.h % T.hi.length];
  var html = '<div class="result vzs"><small class="eyebrow">' + esc(T.tag) + '</small><div class="vzface" aria-hidden="true">' + U.sprTag(DS.visitSprite(v), '', 4) + '</div><h2>' + esc(v.name) + '</h2><p class="vzwho">' + esc(fill(T.who, { h: houseOf(v), t: DS.tierName(v.cls, v.tier) })) + '</p><q class="vzban">' + esc(v.ban) + '</q><p class="vzsay" id="vzSay">' + esc(hi) + '</p>' +
    '<div class="vzopts" id="vzOpts"><button class="vzo" data-vzdo="gift"' + (gifted ? ' disabled' : '') + '><b>' + esc(T.gift) + '</b><small>' + esc(gifted ? T.giftGot : fill(T.giftS, { r: itemsTxt(VZ.gift) })) + '</small></button>' +
    (town ? '<button class="vzo" data-vzdo="spar"' + (canSpar ? '' : ' disabled') + '><b>' + esc(T.spar) + '</b><small>' + esc(canSpar ? T.sparS : T.sparNo) + '</small></button>' : '') +
    '<button class="vzo" data-vzdo="tip"><b>' + esc(T.tip) + '</b><small>' + esc(T.tipS) + '</small></button></div>' +
    '<button class="btn wide" data-close id="vzClose">' + esc(T.later) + '</button></div>';
  var ov = U.overlay(html, 'modal center vzov'), picked = false; U.hydrate(ov);
  function after(text) {
    picked = true; U.$('#vzSay', ov).textContent = text; U.$('#vzOpts', ov).innerHTML = '<p class="vzbye">「' + esc(T.bye) + '」</p>'; U.$('#vzClose', ov).textContent = T.ok;
  }
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-vzdo]'); if (!b || b.disabled || picked) return;
    var k = b.dataset.vzdo;
    if (k === 'gift') {
      if (S.g.indexOf(v.h) >= 0) return;
      S.g.push(v.h); while (S.g.length > VZ.giftMax) S.g.shift();
      s.items = s.items || {}; for (var it in VZ.gift) s.items[it] = (s.items[it] || 0) + VZ.gift[it];
      U.A('ok'); after(fill(T.giftDone, { a: v.name, r: itemsTxt(VZ.gift) })); U.persist();
    } else if (k === 'tip') {
      U.A('tap'); after('「' + TIP[(v.h + Math.floor(Date.now() / 86400000)) % TIP.length] + '」');
    } else if (k === 'spar' && canSpar) {
      U.A('ok'); picked = true; a.done = 1; ov.onclose = null; ov.close();
      if (!DS.wkSpar({ name: v.name, cls: v.cls, sx: v.sx, v: v.v })) { a.done = 0; }
    }
  });
  ov.onclose = function () { if (picked) leave(a); };
  return ov;
};
// 들판의 쉼터: 쉬고 나면 가끔 길손이 먼저 와 있다
var po0 = DS.playOpen;
if (po0) DS.playOpen = function (p) {
  var was = p && p.t === 'rest' ? !!p.done : true, r = po0.apply(this, arguments);
  try {
    if (p && p.t === 'rest' && !was && !G.scn && !G.stand && G.zone && !G.zone.town && !G.quiet) {
      var s = sv(); if (!around() && s) { var S = st(s, false); if (!(S && S.t && Date.now() - S.t < VZ.gap)) { var pool = DS.visitPool(s); if (pool.length && Math.random() < VZ.rest) { st(s, true).t = Date.now(); cur = { v: pool[Math.floor(Math.random() * pool.length) % pool.length], until: Date.now() + VZ.stay, done: 0 }; } } }
      var a = around(); if (a && !a.rest) { a.rest = 1; setTimeout(function () { if (around() === a && !G.scn && !G.stand && !U.$('.ov:not(.ghost)')) DS.visitOpen(null, { rest: 1 }); }, 1400); }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
// 마지막 물결의 이름 잃은 영웅: 같은 병과의 길손이 있으면 그 사람의 모습으로 (보이는 것만)
var ud0 = DS.unitDress;
if (ud0) DS.unitDress = function (u) { var o = ud0.apply(this, arguments); if (o && u && u.vzV) o.v = u.vzV; return o; };
var oh0 = DS.standOnHero;
DS.standOnHero = function (std, e) {
  try {
    var sim = G.sim, u = sim && sim.byId[e.id];
    if (u && u.std === 'h' && u.stdCls && !u.arSide && !(std && std.plan && std.plan.spar)) {
      var v = DS.visitHeroPick(DS.visitPool(sv()), u.stdCls, e.n, e.k);
      if (v) {
        u.arSide = 1; if (v.sx) u.sx = v.sx; if (v.v) u.vzV = v.v; u.vzN = v.name;
        if (G.view && G.view.float) G.view.float(u.x, u.y, fill(T.heroLike, { a: v.name }), '#c79bff', { dy: -36, life: 2.6, delay: 1.0 + (e.k || 0) * 0.3 });
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return oh0 ? oh0.apply(this, arguments) : undefined;
};

// ── 설정 「온라인」의 한 칸 (online.js optBody 가 부른다) ──
DS.visitOpt = function () {
  var s = G.save, on = DS.ltShare(s), b = s ? BAN[DS.visitBanOf(s)] : BAN[0];
  return '<div class="row vzopt"><div class="tx"><b>' + esc(T.optH) + '</b><small>' + esc(T.optD) + '</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-vz="sw"' + (s ? '' : ' disabled') + '>' + esc(on ? T.on : T.off) + '</button></div>' +
    (on && s ? '<div class="row vzopt"><div class="tx"><b>' + esc(T.banH) + '</b><small>' + esc(fill(T.banD, { b: b })) + '</small></div><button class="btn small" data-vz="ban">' + esc(T.banB) + '</button></div>' : '');
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-vz]'); if (!b || b.disabled) return;
  var s = G.save; if (!s || !s.opt) return;
  if (b.dataset.vz === 'sw') {
    if (DS.ltShare(s)) { s.opt.vz = false; if (cur) leave(cur, true); cur = null; } else { delete s.opt.vz; if (DS.peersGet) DS.peersGet(null); }
  } else if (b.dataset.vz === 'ban') { var S = st(s, true); S.b = (DS.visitBanOf(s) + 1) % BAN.length; }
  U.A('tap'); U.persist();
  if (DS.Online && DS.Online.redraw) DS.Online.redraw();
});
// 처음 켤 때 한 번 읽어 둔다 (온라인이고 나누기가 켜져 있을 때만 · 실패해도 조용히)
setTimeout(function () { try { if (G.save && DS.ltShare(G.save) && DS.peersGet) DS.peersGet(null); } catch (x) {} }, 8000);
})();
