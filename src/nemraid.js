// 8.3.0 숙적 난입 (nemraid.js): 시나리오 싸움 한가운데로 숙적(nemesis.js)이 뛰어든다.
//   언제: 살아 있는 숙적이 있고, 덮칠 때가 되었고(R.at), 싸움이 어느 만큼 풀렸을 때(적이 Z.kill 만큼 쓰러짐 · 우두머리가 아직 나서지 않음 · 우리 체력 Z.hp 이상).
//         판마다 한 번, 그 판에 오는지는 숙적의 번호와 판과 만난 횟수의 해시로 정한다 (엔진 난수는 설 자리를 고를 때만 쓴다).
//   세기: 숙적의 레벨과 그 판의 권장 레벨 가운데 높은 쪽 (우리 평균 + Z.over 까지). 저장의 레벨은 그대로 둔다.
//   끝:   Z.stay 초 안에 쓰러뜨리면 복수다: 원래의 복수 보상(nemDown)에 더해 함께 싸운 가주의 필살 게이지가 가득 찬다. 못 하면 비웃으며 달아난다. 가주를 쓰러뜨려도 떠난다(원래 규칙).
//   오지 않는 곳: 갱도 · 물결 · 32화의 마지막 싸움 · 연무장 · 첫 두 판 · 약한 부대 (DS.halfOfL)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var Z = DS.NEMRAID = { from: 3, p: 0.5, kill: [0.3, 0.65], t: 18, hp: 0.5, stay: 60, stare: 2.5, warn: 15, over: 3, back: 2, cd: 420 };
var K = DS.nemKit, P = DS.Sim && DS.Sim.prototype; if (!K || !P) return;
DS.nemRaidStat = { in: 0, out: 0, down: 0 };
var ST = DS.nemRaidStat;
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function pick(sim) {      // 이 판에 올 숙적: { R, L } 또는 null
  var C = K.ctx(sim), s = C && C.save, sc = C && C.sc; if (!s || !sc || sc.pit || sc.stand || !(sc.id >= Z.from)) return null;
  if (sim.fin || sim.std || sim.safe || sim.units.some(function (u) { return u.arena; }) || (DS.egPassOn && DS.egPassOn(s))) return null;
  var S = K.peek(s); if (!S || !S.live.length) return null;
  DS.nemSync(s);
  var now = K.now(s).t, pl = DS.partyL ? DS.partyL(s) : 1, best = null;
  S.live.forEach(function (R) {
    if (!sim.raidForce && (now < (R.at || 0) || DS.hash2(R.id * 17 + (R.n || 0), sc.id, 53) >= Z.p)) return;
    var L = Math.max(1, Math.min(100, Math.max(R.L, (DS.recL ? DS.recL(sc) : 1) - Z.back), Math.max(R.L, pl + Z.over)));
    if (!sim.raidForce && (pl < DS.halfOfL(L) || pl < L - Z.over)) return;
    if (!best || R.w > best.R.w || (R.w === best.R.w && L > best.L)) best = { R: R, L: L, save: s, zone: C.zone };
  });
  return best;
}
function mobs(sim) { return sim.units.filter(function (u) { return u.side === 'enemy' && u.role !== 'boss' && !u.summoned && !u.dead; }).length; }
function ripe(sim) {      // 싸움이 어느 만큼 풀렸는가. 쓰러진 적은 명부에서 곧 지워지니 처음 수(raidN)에서 남은 수를 뺀다
  if (sim.raidForce) return true;
  if (!sim.combat || sim.t < Z.t || K.hpAvg(sim) < Z.hp) return false;
  if (sim.units.some(function (u) { return u.side === 'enemy' && u.role === 'boss' && !u.dead && u.aggro; })) return false;
  var n = mobs(sim); return sim.raidN >= 5 && n > 0 && 1 - n / sim.raidN >= Z.kill[0] + (Z.kill[1] - Z.kill[0]) * DS.hash2(sim.raidB.R.id, sim.seed0 | 0, 61);      // 오는 때는 판마다 다르다
}
function come(sim, B) {
  var l = K.lead(sim); if (!l) return false;
  var tiles = K.ring(sim, l, 4, 6); if (tiles.length < 3) tiles = K.ring(sim, l, 3, 9); if (!tiles.length) return false;
  var at = tiles[Math.floor(sim.rand() * tiles.length)], R = B.R, L0 = R.L, X;
  R.L = B.L; try { X = K.spawn(sim, B.save, R, at, B.zone, true); } finally { R.L = L0; }
  if (!X) return false;
  X.L = B.L; X.raid = 1; X.t0 = sim.t; sim.nmF = X; sim.raid = X;
  [X.u].concat(X.esc).forEach(function (q) { q.home = { x: l.x, y: l.y }; q.busy = Math.max(q.busy || 0, Z.stare); });      // 컷인이 뜨는 동안에는 덤비지 않는다
  R.at = Math.round(K.now(B.save).t) + Z.cd; ST.in++;
  sim.emit({ t: 'nem', k: 'raid', id: X.u.id, rid: R.id, name: X.u.name, nm: R.nm, L: B.L, x: X.u.x, y: X.u.y, vic: (R.v[R.v.length - 1] || {}).n || '' });
  return true;
}
function go(sim, X) {      // 시간이 다 되면 무리를 데리고 떠난다
  X.off = 1; ST.out++;
  sim.emit({ t: 'nem', k: 'raidOut', id: X.u.id, name: X.u.name, x: X.u.x, y: X.u.y });
  X.esc.concat([X.u]).forEach(function (q) { if (!q.dead && !sim.result) K.leave(sim, q); });
}
var tick0 = P.tick;
P.tick = keep(function () {
  var r = tick0.apply(this, arguments), X = this.raid;
  if (this.result || this.mode !== 'scn' || !this.nmx && !(DS.G && DS.G.sim === this)) return r;
  if (X) {
    if (X.off) return r;
    if (X.u.dead) {
      X.off = 1;
      if (X.u.fled) { X.esc.forEach(function (q) { if (!q.dead && !this.result) K.leave(this, q); }, this); return r; }      // 가주를 쓰러뜨리고 떠났다: 무리도 떠난다
      ST.down++;
      this.units.forEach(function (u) { if (u.side === 'ally' && u.role === 'cmd' && !u.dead && u.ult) { u.uc = 100; } });
      this.emit({ t: 'nem', k: 'raidDown', id: X.u.id, name: X.u.name });
      return r;
    }
    var left = Z.stay - (this.t - X.t0);
    if (!X.warned && left <= Z.warn) { X.warned = 1; this.emit({ t: 'nem', k: 'raidWarn', id: X.u.id, name: X.u.name, left: Math.round(left) }); }
    if (left <= 0 && X.u.nmT == null) go(this, X);
    return r;
  }
  if (this.raidNo || this.t < (this.raidAt || 0)) return r;
  this.raidAt = this.t + 0.5; if (this.raidN == null) this.raidN = mobs(this);
  if (this.raidB === undefined || this.raidForce) { this.raidB = pick(this); if (!this.raidB) { this.raidNo = 1; return r; } }
  if (ripe(this) && !come(this, this.raidB)) this.raidAt = this.t + 3;
  return r;
}, tick0);
// 싸움이 먼저 끝나면 (우두머리를 쓰러뜨려 이김) 숙적은 살아서 달아난다. 저장의 숙적은 그대로 남는다
var win0 = P.win;
P.win = keep(function () { var X = this.raid; if (X && !X.off && !X.u.dead && !this.result) { X.off = 1; ST.out++; this.emit({ t: 'nem', k: 'raidOut', id: X.u.id, name: X.u.name, x: X.u.x, y: X.u.y, end: 1 }); } return win0.apply(this, arguments); }, win0);
// 시험: 지금 싸움에 난입시킨다
DS.nemRaidForce = function (sim) { sim = sim || (DS.G && DS.G.sim); if (!sim || sim.raid) return false; sim.raidForce = 1; sim.raidNo = 0; sim.raidAt = 0; sim.raidB = undefined; return true; };

if (typeof document === 'undefined' || !DS.ui) return;
// ───────── 화면 ─────────
var G = DS.G, T = DS.NEMRAID_TXT = {
  tag: '숙적 난입', sub: '{v}의 원수가 제 발로 왔다', ban: '{L}, {n}초 안에 쓰러뜨려라',
  us: ['저놈이다. {v}의 원수다!', '잘 왔다. 찾던 참이다!', '한 발도 물러서지 마라!'], foe: ['또 만났군.', '아직 덜 끝났다.', '네 차례다.'],
  warn: '{a} 곧 달아난다. {n}초 남았다', bye: '오늘은 여기까지다.', out: '{a} 달아났다. 다음에 또 온다', down: '원수를 갚은 기세! 모두의 필살기가 가득 찼다', hud: '{a} {n}초'
};
function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? '' : o[k]; }); }
function snd(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function say(id, t, d) { try { if (G.view && G.view.bark) G.view.bark(id, t, d || 2.2); } catch (x) {} }
function bgm(boss) { try { DS.Audio.bgm(boss ? 'boss' : 'battle'); } catch (x) {} }
function bossUp(sim) { return sim.units.some(function (u) { return u.side === 'enemy' && u.role === 'boss' && !u.dead && u.aggro; }); }
function on(sim, e) {
  var v = G.view, X = sim.raid, l = K.lead(sim), n = (sim.seed0 | 0) + (e.rid | 0);
  if (e.k === 'raid') {
    var foe = sim.byId[e.id], cut = DS.cutin ? DS.cutin('raid', { by: l, foe: foe, tag: T.tag, name: e.nm || e.name, sub: e.vic ? fill(T.sub, { v: e.vic }) : '' }) : 0;
    if (!cut) snd('slam');
    snd('warn');
    if (DS.nemBan) setTimeout(function () { if (G.sim === sim && !sim.result && !X.off) DS.nemBan('amb', T.tag, e.name, fill(T.ban, { L: K.cap(e.L), n: Z.stay }), 1900); }, cut ? cut + 60 : 0);
    if (DS.ui.haptic) DS.ui.haptic(40);
    if (v && !v.calmN) v.shake = Math.max(v.shake || 0, 0.5);
    say(e.id, T.foe[n % T.foe.length], 2.4);
    if (l) setTimeout(function () { if (G.sim === sim && !l.dead) say(l.id, fill(T.us[e.vic ? n % 3 : 1 + n % 2], { v: e.vic }), 2.4); }, 1500);
    bgm(true); K.hud(sim, foe);
  } else if (e.k === 'raidWarn') { DS.ui.toast(fill(T.warn, { a: K.jo(e.name, '이가'), n: e.left }), 2800); snd('warn'); }
  else if (e.k === 'raidOut') { say(e.id, T.bye, 1.6); DS.ui.toast(fill(T.out, { a: K.jo(e.name, '이가') }), 3600); if (!bossUp(sim)) bgm(false); }
  else if (e.k === 'raidDown') { DS.ui.toast(T.down, 3600); snd('ultReady'); if (!bossUp(sim)) bgm(false); }
}
var hudN = -1;
var ff0 = DS.fieldFrame;
DS.fieldFrame = function (now, evs) {
  var r = ff0 ? ff0.apply(this, arguments) : undefined;
  try {
    var sim = G && G.sim, X = sim && sim.raid, i;
    for (i = 0; sim && evs && i < evs.length; i++) if (evs[i].t === 'nem' && /^raid/.test(evs[i].k)) on(sim, evs[i]);
    if (X && !X.off && G.bossId === X.u.id && !G.bcast) {
      i = Math.max(0, Math.ceil(Z.stay - (sim.t - X.t0)));
      if (i !== hudN) { hudN = i; var nb = document.querySelector('#boss b'); if (nb) nb.textContent = fill(T.hud, { a: X.R.nm, n: i }); }      // 세로 화면의 막대에는 부제가 숨는다. 이름 옆에 남은 시간을 적는다
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();
