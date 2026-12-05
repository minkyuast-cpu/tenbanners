// 전민 — 싸움 알림 (2.14.0 「보이는 싸움」). 기술마다의 연출(skfx_<병과>.js)이 아니라, 어느 기술 · 어느 편이든 같은 일이 일어나면 같은 모습으로 알린다.
//   · 게이지가 깎였다 / 찼다 (엔진 'gauge')        · 맞물림이 터졌다 ('weak')            · 보호막이 깨졌다 ('shd' end)
//   · 안 통했다: 안 밀림 · 안 끌림 ('resist') · 가득 ('healFull')                         · 상태가 풀렸다 ('cleanse' · 'statusEnd' · 'buffEnd')
//   · 시전을 끊었다 ('castEnd' cancel)              · 내 손으로 끝냈다 ('die' by)         · 같은 상태 글자는 한 줄로 (V.fbStatus)
//   · 머리 위 상태 표시(V.fbPips) · 도발당한 적 표시 · 곧 쓸 기술 표시(V.fbTell — 예고 없이 바로 나가는 적의 기술)
// view.js 의 handle1 · drawUnit · drawBig 이 부른다. 화면 밖의 유닛에는 아무것도 하지 않는다 (부르는 쪽이 on 을 넘긴다).
// 가볍게(lite): 알갱이 · 덧고리 없이 글자와 표시만. 움직임 줄이기(calm): 멈칫 · 흔들림 · 깜빡임 없이.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var VP = DS.View && DS.View.prototype, X = DS.skfx; if (!VP) return;
var FXC = (DS.VX && DS.VX.FXC) || {};
var STC = { poison: '#9ccc3c', slow: '#9fe8ec', burn: '#ff9a3c', mark: '#ff6a5a', wet: '#6fb0e6' };
var BFC = { atk: '#ff6a7a', def: '#62b0ee', quick: '#f6cf57', ctr: '#ffb35a', shd: '#d6ecff' };
var FB = DS.fb214 = { stat: { gauge: 0, weak: 0, shd: 0, resist: 0, full: 0, cut: 0, kill: 0, merge: 0, skip: 0, tell: 0, pips: 0, cleanse: 0, end: 0, drop: 0 } };      // 시험이 읽는다 (tools/t_sk214.js)
var ST = FB.stat;

// ── 소리 (짧고 작게 — 싸움 소리 위에 얹힌다) ──
if (X && X.sound) {
  X.sound('gaugeCut', function (tone, noise) { tone(660, 330, 0.08, 'square', 0.05); noise(0.05, 0.06, 1800, 1.5); }, 2.4);
  X.sound('weakPop', function (tone) { tone(784, 1175, 0.07, 'triangle', 0.06); tone(1175, 1568, 0.06, 'triangle', 0.05, 0.05); }, 2.6);
  X.sound('shdBreak', function (tone, noise) { noise(0.08, 0.14, 3600, 1.6); noise(0.06, 0.08, 2200, 1.2, 0.05); tone(1320, 880, 0.09, 'triangle', 0.04); }, 2.8);
  X.sound('castCut', function (tone, noise) { tone(520, 260, 0.1, 'square', 0.05); noise(0.06, 0.08, 1200, 1.2, 0.02); }, 2.4);
  X.sound('killOk', function (tone) { tone(880, 1320, 0.06, 'triangle', 0.05); tone(1320, 1760, 0.08, 'sine', 0.04, 0.05); }, 2.2);
  X.sound('tellTick', function (tone) { tone(440, 440, 0.05, 'square', 0.04); }, 2.2);
  X.sound('darkWave', function (tone, noise) { tone(110, 55, 0.3, 'sawtooth', 0.07); noise(0.25, 0.08, 300, 0.8); }, 1.6);
  X.sound('warnBig', function (tone) { tone(440, 440, 0.12, 'square', 0.07); tone(440, 440, 0.12, 'square', 0.07, 0.18); }, 1.4);
}

// 알림 글자 하나. 그 유닛 머리 위에 글자가 이미 셋이면 덜 중요한 것(pri 0)은 버린다. 둘이면 작게, 그리고 한 박자씩 늦춰 차례로 뜬다 (한꺼번에 포개져 읽히지 않던 것). 줄 쌓기는 V.float 가 한다
function note(V, ux, uy, text, col, o, pri) {
  var fx = ux * 16 + 8, fy = uy * 16 - 2, n = 0, i, q;
  for (i = 0; i < V.floats.length; i++) { q = V.floats[i]; if (q.num || q.call || q.leg || q.t > q.life * 0.7) continue; if (Math.abs(q.x - fx) < 12 && q.y < fy + 6 && q.y > fy - 60) n++; }
  if (n >= 3 && !pri) { ST.drop++; return null; }
  if (n >= 2) o.small = true;
  if (n) o.delay = (o.delay || 0) + Math.min(n, 3) * 0.1;
  return V.float(ux, uy, text, col, o);
}
FB.note = note;
// ── 한 번의 일을 알린다 (view.js handle1) ──
VP.fb = function (e, v, u, on, ux, uy, sim) {
  if (!v || !u || !on) return;
  var now = this.time, lite = !!this.lite;
  switch (e.t) {
    case 'gauge':
      if (e.v < 0) {
        v.gFlash = 0.14;
        if (now - (v.ggT == null ? -9 : v.ggT) < 0.6) return;      // 자리(남는 기술)가 초마다 깎을 때 글자가 쌓이지 않게
        v.ggT = now; ST.gauge++;
        this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.25, c: '#f6cf57', r: 9, inv: true });
        if (u.role === 'boss' || u.role === 'cmd' || (e.by && e.by === this.sel)) {      // 글자는 보스 · 가주 · 내가 고른 가주가 깎았을 때만
          note(this, ux, uy, '게이지 −' + (-e.v), u.side === 'ally' ? '#ffb0bc' : '#f6cf57', { dy: -10, life: 0.7, s: 1 }, u.role === 'boss' || (e.by && e.by === this.sel) ? 1 : 0);
          this.sfx('gaugeCut');
        }
      } else {
        if (now - (v.ggU == null ? -9 : v.ggU) < 1) return;
        v.ggU = now; v.gFlash = 0.14; ST.gauge++;
        if (!lite) this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#f6cf57', r: 7, rise: true });
      }
      return;
    case 'resist':      // 보스 · 큰 몸은 밀리지도 끌리지도 않는다: 기술이 고장 난 것이 아니라고 알린다
      if (e.k !== 'knock' && e.k !== 'pull') return;
      if (now - (v.rsT == null ? -99 : v.rsT) < 4) return;
      v.rsT = now; ST.resist++;
      note(this, ux, uy, e.k === 'pull' ? '안 끌림' : '안 밀림', '#c9cfdb', { dy: -10, life: 0.7, s: 1 }, 0);
      return;
    case 'healFull':
      ST.full++;
      note(this, ux, uy, '가득', '#8fd98a', { dy: -8, life: 0.6, s: 1 }, 0);
      return;
    case 'cleanse':      // 상태 이상이 풀렸다 (어느 편이든)
      if (now - (v.clT == null ? -9 : v.clT) < 1) return;
      v.clT = now; ST.cleanse++;
      this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.35, c: '#ffffff', r: 9, rise: true });
      if (u.role === 'cmd' || u.role === 'boss') note(this, ux, uy, '풀림', '#e6f6ff', { dy: -8, life: 0.7, s: 1 }, 1);
      return;
    case 'statusEnd': case 'buffEnd':      // 끝났다: 가주와 보스만, 옅은 고리 하나 (글자 · 소리 없이)
      if (lite || this.calmN || !(u.role === 'cmd' || u.role === 'boss')) return;
      if (e.t === 'buffEnd' && e.s === 'shd' && now - (v.sbT == null ? -9 : v.sbT) < 0.3) return;      // 깨진 보호막은 깨짐 연출이 이미 말했다
      if (now - (v.enT == null ? -9 : v.enT) < 0.5) return;
      v.enT = now; ST.end++;
      this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: (e.t === 'statusEnd' ? STC[e.s] : BFC[e.s]) || '#cdd5e3', r: 8, rise: true });
      return;
  }
};
// 맞물림: 「약점」 글자에 그 상태 빛깔의 충격과 고리, 짧은 소리. 바로 뒤따르는 피해 숫자는 크게 (v.wkHit 을 hit 가 읽는다)
VP.fbWeak = function (e, v, u, ux, uy) {
  var now = this.time, ks = String(e.k || '').split('|'), c = '#ffd75e', i;
  v.wkHit = now;
  if (now - (v.wkT == null ? -9 : v.wkT) < 1.2) return;
  v.wkT = now; ST.weak++;
  for (i = 0; i < ks.length; i++) if (STC[ks[i]] && u.st && u.st[ks[i]]) { c = STC[ks[i]]; break; }
  note(this, ux, uy, '약점', '#ffd75e', { dy: -14, life: 0.7 }, 1);
  this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.22, c: c, r: 11 });
  if (!this.lite && !this.calmN) this.shape({ k: 'impact', x: v.x, y: v.y, dur: 0.22, c: c, r: u.big ? 9 : 6 });
  this.sfx('weakPop');
};
// 보호막이 다 깨졌다: 조각이 튀고 고리, 가주는 글자와 소리까지
VP.fbShdBreak = function (v, u, ux, uy) {
  v.sbT = this.time; v.barFlash = Math.max(v.barFlash || 0, 0.1); ST.shd++;
  this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#d6ecff', r: 13 });
  if (!this.calmN) this.burst(v.x, v.y, ['#d6ecff', '#ffffff', '#9fd0ff'], this.lite ? 4 : 9, { spd: 46, up: 18, life: 0.35 });
  if (u.role === 'cmd' || u.role === 'boss') { note(this, ux, uy, '보호막 깨짐', '#bfe8ff', { dy: -12, life: 0.8, s: 1 }, 1); this.sfx('shdBreak'); }
};
// 시전을 끊었다: 예고 중이던 적을 쓰러뜨려 그 기술이 나가지 않았다 (T = 지워지기 직전의 예고 칸 묶음)
VP.fbCut = function (T, sim) {
  if (!T || !T.uid) return;
  var cu = sim && sim.byId ? sim.byId[T.uid] : null, cv = this.vu[T.uid], n = 0, i, p;
  if (!cu || !cv || !cu.dead || cu.side !== 'enemy' || !this.onScreen(cu.x, cu.y)) return;      // 격노로 스스로 거둔 시전은 알리지 않는다
  ST.cut++;
  note(this, cv.x, cv.y, '끊었다!', '#9fe8ec', { dy: -12, life: 0.9 }, 1);
  this.sfx('castCut');
  if (this.lite || this.calmN) return;
  for (i = 0; i < (T.tiles || []).length && n < 6; i += Math.max(1, Math.floor(T.tiles.length / 6))) { p = T.tiles[i]; if (!this.onScreen(p[0], p[1])) continue; this.rings.push({ x: p[0], y: p[1], t: 0, dur: 0.25, c: '#9fe8ec', r: 8, inv: true }); n++; }
};
// 내 손으로 끝냈다: 고른 가주(또는 손으로 모는 가주)가 적을 쓰러뜨리면 금빛이 섞이고 짧은 소리. 기술로 끝냈으면 아주 짧게 멈칫
VP.fbKill = function (e, v, u, sim) {
  if (!e.by || u.side !== 'enemy') return;
  var k = sim && sim.byId ? sim.byId[e.by] : null; if (!k || k.side !== 'ally' || k.role !== 'cmd' || !(e.by === this.sel || !k.auto)) return;
  var ls = this.lastSk && this.lastSk[e.by], bySkill = !!(ls && this.time - ls.t < 1.5);
  ST.kill++;
  this.burst(v.x, v.y, ['#ffe9a8', '#ffffff'], this.lite ? 2 : 5, { spd: 40, up: 22, life: 0.45 });
  if (!this.lite) this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#ffe9a8', r: 10, rise: true });
  if (bySkill && !this.calmN && u.role !== 'boss') this.hitStop(0.03);
  this.sfx('killOk');
};
// 같은 상태 글자: 다시 걸린 상태는 4초에 한 번만, 한 기술이 여럿에게 건 같은 상태는 첫 글자에 「x4」로 모은다. true 면 새 글자를 띄우지 않는다
VP.fbStatus = function (e, v, u) {
  var now = this.time, T = v.stT || (v.stT = {}), A = this.stAgg || (this.stAgg = {}), a = A[e.s];
  if (e.re && T[e.s] != null && now - T[e.s] < 4) { ST.skip++; return true; }
  T[e.s] = now;
  if (a && a.side === u.side && now - a.t < 0.12 && this.floats.indexOf(a.f) >= 0) { a.n++; a.f.text = a.name + ' x' + a.n; ST.merge++; return true; }
  return false;
};
VP.fbStNew = function (e, u, f, name) { (this.stAgg || (this.stAgg = {}))[e.s] = { t: this.time, f: f, n: 1, name: name, side: u.side }; };

// ── 머리 위 표시 (drawUnit · drawBig 이 체력 막대를 그린 뒤 부른다). 돌려주는 값 = 그린 표시 수 (보스 표식이 비켜 앉는다) ──
// 상태는 빛깔만이 아니라 모양으로도 가른다 (7×7 한 칸: 어두운 바탕 + 5×5 무늬: 들판 배율에서도 모양이 읽히게 3×3 에서 키웠다). 한 장에 미리 그려 두고 찍는다
//   둔화 = 아래로 뾰족한 세모 · 화상 = 위로 뾰족한 세모(불꽃) · 젖음 = 십자 · 중독 = 빈 네모 · 표식 = 가위표
var PIP = { slow: ['xxxxx', 'xxxxx', '.xxx.', '.xxx.', '..x..'], burn: ['..x..', '.xxx.', '.xxx.', 'xxxxx', 'xxxxx'], wet: ['..x..', '..x..', 'xxxxx', '..x..', '..x..'], poison: ['xxxxx', 'x...x', 'x...x', 'x...x', 'xxxxx'], mark: ['x...x', '.x.x.', '..x..', '.x.x.', 'x...x'] };
var PIDX = { slow: 0, burn: 1, wet: 2, poison: 3, mark: 4 }, atlas = null, PW = 7;
function pipAtlas() {
  if (atlas) return atlas;
  var c = document.createElement('canvas'), g, k, r, q; c.width = PW * 5; c.height = PW; g = c.getContext('2d');
  for (k in PIDX) {
    g.fillStyle = 'rgba(16,13,24,.9)'; g.fillRect(PIDX[k] * PW, 0, PW, PW);
    g.fillStyle = STC[k];
    for (r = 0; r < 5; r++) for (q = 0; q < 5; q++) if (PIP[k][r].charAt(q) === 'x') g.fillRect(PIDX[k] * PW + 1 + q, 1 + r, 1, 1);
  }
  return (atlas = c);
}
FB.pipShape = PIP;
VP.fbPips = function (g, u, v, x0, top, w, t) {
  var n = 0, x = x0 - 1, k, b, i, A;
  if (v.gFlash > 0) { v.gFlash -= 1 / 60; g.fillStyle = '#ffffff'; g.fillRect(x0, top + 2, w, 1); }      // 게이지가 깎이거나 찬 순간: 게이지 줄이 한 번 하얗게
  for (k in u.st) {
    i = PIDX[k];
    if (i == null) { g.fillStyle = '#9fe8ec'; g.fillRect(x + 2, top - 6, 3, 3); }
    else { A = A || pipAtlas(); g.drawImage(A, i * PW, 0, PW, PW, x, top - 8, PW, PW); }
    x += PW; n++;
    if ((k === 'burn' || k === 'poison') && !this.lite && !this.calmN && t - (v.stP || 0) > 0.9) {      // 타거나 중독된 몸에서 알갱이 하나 (한 프레임에 셋까지)
      if (this._spT !== t) { this._spT = t; this._spN = 0; }
      if (this._spN < 3) { this._spN++; v.stP = t + Math.random() * 0.4; this.burst(v.x, v.y - 0.2, [STC[k]], 1, { up: 14, grav: -8, spd: 5, life: 0.5, spread: 6 }); }
    }
  }
  if (n) x += 1;
  for (k in u.buffs) { b = u.buffs[k]; g.fillStyle = b.p < 0 ? '#b181e6' : BFC[k] || '#f6cf57'; g.fillRect(x, top - 4, 2, 2); if (b.p < 0) g.fillRect(x, top - 2, 2, 1); x += 3; n++; }      // 깎인 능력치는 보랏빛에 한 줄 더 (아래로 처진 모양)
  if (u.hate && u.hateT > (this.sim ? this.sim.t : 0) && u.side === 'enemy') { g.fillStyle = '#ff8a5a'; g.fillRect(x0 + w + 1, top - 1, 3, 2); g.fillRect(x0 + w + 2, top + 1, 1, 1); }      // 도발당한 적: 막대 오른쪽의 작은 방패
  if (n) ST.pips++;
  return n;
};
// 곧 쓸 기술: 예고(붉은 칸) 없이 바로 나가는 적의 기술이 준비되면 몸 양옆에 그 기술 빛깔의 꺾쇠가 안쪽을 가리킨다. 때는 바뀌지 않는다 (보여 주기만)
function tellList(sk) {
  var out = [], i, id, S, j, e, dmg, deb, wide;
  for (i = 0; i < sk.length; i++) {
    id = typeof sk[i] === 'string' ? sk[i] : sk[i] && sk[i][0]; S = id && DS.SKILLS[id];
    if (!S || S.cast || S.fall || !S.eff || S.side === 'ally') continue;
    dmg = deb = false; wide = (S.area && S.area !== 'single') || S.tg === 'dir' || S.tg === 'self' || S.tg === 'multi' || !!S.leap;
    for (j = 0; j < S.eff.length; j++) { e = S.eff[j]; if (e.to === 'self' || e.to === 'ally') continue; if (e.t === 'dmg') dmg = true; else if (e.t === 'status' || e.t === 'pull' || e.t === 'knock' || (e.t === 'gauge' && e.v < 0) || (e.t === 'buff' && e.p < 0)) deb = true; }
    if (deb || (dmg && wide)) out.push({ id: id, tick: S.tick || 40, c: (FXC[S.fx] || ['#ffb0bc'])[0] });      // 한 명을 그냥 세게 치는 기술은 알리지 않는다 (거의 모든 적이 늘 켜져 있게 된다)
  }
  return out;
}
FB.tellList = tellList;
VP.fbTell = function (g, u, v, px, py, w, h, t) {
  if (u.side !== 'enemy' || !u.aggro || !u.skills || !u.skills.length) return;
  var L = v.tlL, i, S, hit = null;
  if (!L || v.tlK !== u.skills) { v.tlK = u.skills; L = v.tlL = tellList(u.skills); }
  for (i = 0; i < L.length; i++) { S = L[i]; if (u.gauge >= S.tick - 12 && !(u.cd && u.cd[S.id] > 0)) { hit = S; break; } }
  if (!hit) { v.tlOn = 0; return; }
  if (!v.tlOn) { v.tlOn = 1; ST.tell++; if (u.role === 'boss') this.sfx('tellTick'); }
  // 들판 배율에서도 보이게: 한 줄짜리 꺾쇠(3×5)를 속이 찬 쐐기(4×7)로, 어두운 테를 둘러 밝은 땅에서도 읽힌다
  var p = this.lite || this.calmN ? 0 : (Math.sin(t * 9 + v.bob) > 0 ? 1 : 0), cy = Math.round(py + h / 2), a = px - 5 + p, b = px + w + 4 - p, i2;
  g.globalAlpha = 0.95; g.fillStyle = '#14101e';
  for (i2 = 0; i2 < 5; i2++) { g.fillRect(a - 1 + i2, cy - 4 + i2, 2, 9 - i2 * 2); g.fillRect(b - i2, cy - 4 + i2, 2, 9 - i2 * 2); }
  g.fillStyle = hit.c;
  for (i2 = 0; i2 < 4; i2++) { g.fillRect(a + i2, cy - 3 + i2, 1, 7 - i2 * 2); g.fillRect(b - i2, cy - 3 + i2, 1, 7 - i2 * 2); }
  g.globalAlpha = 1;
};
// 소리를 낼지: 그 기술의 칸이나 쓴 자리가 화면 안일 때만 (들판의 먼 싸움 소리가 끊임없이 들리지 않게). 칸도 자리도 없으면 낸다
VP.fbHear = function (tiles, from) {
  var i, n;
  if (from && this.onScreen(from[0], from[1])) return true;
  if (!tiles || !tiles.length) return !from;
  for (i = 0, n = Math.min(tiles.length, 40); i < n; i++) if (tiles[i] && this.onScreen(tiles[i][0], tiles[i][1])) return true;
  return false;
};
// 공용 연출의 소리: 넓은 기술은 같은 빛깔이어도 더 큰 소리로 가른다 (어둠 32 가지가 한 소리였다)
var BIGS = { dark: 'darkWave', fire: 'fireRoar', quake: 'quakeHit', thunder: 'thunderBig', frost: 'freeze' };
VP.fbSnd = function (name, tiles, base) { return tiles && tiles.length >= 9 && BIGS[name] && DS.Audio && DS.Audio.has && DS.Audio.has(BIGS[name]) ? BIGS[name] : base; };
})();
