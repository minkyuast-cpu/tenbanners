// 필살기 대개편 (sk2) 4번 몫 첫 묶음. 설계는 docs/sk2/design-4.json, 만드는 법은 docs/sk2/BUILD.md
//   드라큘라 군단(피박쥐) · 탄지로 휩쓸기 · 존 스노우 진(눈보라) · 대너리스 수호수(용) · 피터 팬 북돋움 · 링크 시간 · 루피 난무
//   나루토 분신 · 요다 반격 · 다스 베이더 끌어모으기 · 웬즈데이 연쇄 · 알라딘 속임수 · 레골라스 연사
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function E(o, b) { if (b) o.b = b; return o; }
// 옛 병과 방향 장면(direction.js)도 그리지 않는다: 틀의 QUIET 에는 scene 이 없어 옛 줄기 그림이 새 장면 위에 남는다
var MUTE = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };

// ── 4번 몫의 도구 (그림이 아니라 그리는 손이다: 굽기, 화면 끝, 번짐 색). 그림은 영웅마다 따로 그린다 ──
K.F4 = {
  bk: (K.G && K.G.store ? K.G.store() : {}),      // 공용 창고: 오래 안 쓴 것은 버린다
  // 한 번 구워 두는 그림: 크기 w × h (칸 좌표), s 배로 또렷하게. fn(q) 는 왼쪽 위가 (0, 0)
  bake: function (key, w, h, s, fn) { var B = K.F4.bk, c = B[key]; if (c) return c; if (typeof document === 'undefined') return null; c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); var q = c.getContext('2d'); q.scale(s, s); q.lineCap = q.lineJoin = 'round'; fn(q); c.bw = w; c.bh = h; return (B[key] = c); },
  // 구운 그림을 (x, y) 를 가운데로 찍는다. kx · ky 배율, rot 기울기, add 더하는 겹
  put: function (g, c, x, y, kx, ky, rot, a, add) { if (a == null) a = 1; if (!c || !(a > 0)) return; g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(kx, ky == null ? kx : ky); g.globalAlpha *= Math.min(1, a); if (add) g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.drawImage(c, -c.bw / 2, -c.bh / 2, c.bw, c.bh); g.restore(); },
  // 지금 보이는 화면의 네 끝 (맨 위는 HUD 아래)
  scr: function (V) { var k = V.k || 2; return { x0: V.cam.x, x1: V.cam.x + V.W / k, y0: V.cam.y + 58 / k, y1: V.cam.y + V.H / k }; },
  lg: function (g, x0, y0, x1, y1, S) { var r = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < S.length; i += 2) r.addColorStop(S[i], S[i + 1]); return r; },
  rg: function (g, x, y, r0, r1, S) { var r = g.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < S.length; i += 2) r.addColorStop(S[i], S[i + 1]); return r; },
  path: function (g, P, open) { g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); if (!open) g.closePath(); },
  // 점들을 지나는 부드러운 선
  curve: function (g, P, open) { var n = P.length, i, a, b; g.beginPath(); if (open) { g.moveTo(P[0][0], P[0][1]); for (i = 1; i < n - 1; i++) { a = P[i]; b = P[i + 1]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.lineTo(P[n - 1][0], P[n - 1][1]); } else { a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); } },
  // 구워 둔 불꽃 한 송이 (48 × 96, 밑이 (x, y)). pal 0 주홍 · 1 푸른 · 2 검붉은. 네 장을 돌려 쓴다
  FP: [['#8a1206', '#e83a0c', '#ff8a1a', '#ffd04a', '#fffbdc'], ['#0c2a8a', '#1a6ae8', '#4ab4ff', '#a8e4ff', '#ffffff'], ['#14060c', '#4a0c14', '#a81a10', '#ff6a1a', '#ffd890']],
  flame: function (g, x, y, w, h, time, seed, a, pal) { if (!(a > 0) || !(h > 1)) return; pal = pal || 0; var F = K.F4, k = Math.floor(time * 11 + seed * 2.7) & 3, c = F.bake('fl' + pal + k, 48, 96, 2.5, function (q) { var C = F.FP[pal], L, j = function (i) { return (K.G.hs(i, k + 3) - 0.5) * 9; }; q.translate(24, 90); for (L = 0; L < 5; L++) { var s = 1 - L * 0.19, v = 1 - L * 0.17, P = [[-15, 0], [-21, -14], [-15 + j(1), -28], [-20 + j(2), -46], [-20 + j(2), -47], [-10, -36], [-8 + j(3), -56], [j(4), -84], [j(4), -85], [5 + j(5), -54], [9, -34], [18 + j(6), -50], [18 + j(6), -51], [15 + j(7), -26], [21, -13], [15, 0], [0, 4]].map(function (b) { return [b[0] * s + j(8) * L * 0.12, b[1] * v]; }); F.curve(q, P); q.globalAlpha = L ? 0.95 : 0.8; q.fillStyle = F.lg(q, 0, -84 * v, 0, 4, [0, C[L], 0.75, C[Math.min(4, L + 1)], 1, C[Math.min(4, L + 1)]]); q.fill(); } }); F.put(g, c, x, y - h * 0.44, w / 48 * (seed % 2 < 1 ? 1 : -1), h / 96, Math.sin(time * 4 + seed * 1.7) * 0.05, a); },
  // 굵기가 변하는 띠 몸통 (P[i] = [x, y, 0 머리 ~ 1 꼬리])
  rib: function (g, P, w0, m) { var A = [], B = [], i, n = P.length - 1; for (i = 0; i <= n; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, w = w0 * Math.pow(Math.max(0, 1 - P[i][2]), 0.55) * (0.72 + 0.28 * Math.min(1, P[i][2] * 7)) * m; A.push([P[i][0] - dy / l * w, P[i][1] + dx / l * w]); B.unshift([P[i][0] + dy / l * w, P[i][1] - dx / l * w]); } K.F4.path(g, A.concat(B)); },
  // 빛나는 길: 바깥 번짐 · 몸 · 흰 심. path(g) 가 길을 놓는다
  neon: function (g, path, w, col, a, core) { if (!(a > 0)) return; var A; g.save(); A = g.globalAlpha * Math.min(1, a); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round'; [[w * 4, 0.16, col], [w * 2.1, 0.4, col], [w, 0.95, col], [w * 0.42, 1, core || '#ffffff']].forEach(function (C) { g.lineWidth = C[0]; g.globalAlpha = A * C[1]; g.strokeStyle = C[2]; path(g); g.stroke(); }); g.restore(); }
};

// ───────── 드라큘라 · 망토가 찢어져 피박쥐 떼가 된다 ─────────
K.pet('dr_bat', { name: '피박쥐', base: 'm_griffin', sprite: 'sk2_dr_bat', size: 1.15, hp: 0.5, leech: 0.5, over: { rng: [1, 1] }, c: ['#e0304a', '#1a0610', '#ffc8d0'] });
K.hero('dracula', { solo: MUTE, arch: 'legion', c: ['#e0304a', '#1a0610', '#ffc8d0'],
  base: { name: '피의 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.55],
    eff: [{ t: 'dmg', m: 0.9, type: 'magic', drain: 0.5 }, { t: 'buff', s: 'def', p: -20, dur: 10 }, { t: 'wPet', pet: 'dr_bat', n: 6, dur: 8, k: 0.35, ka: 0.38, kh: 0.3, kd: 0.8 }],
    desc: '망토를 펴면 붉은 달빛이 깔리고 망토 끝이 찢어져 피박쥐 여섯이 된다. 둘레 2칸 적에게 흑마법 90%, 방어 −20% (10초). 박쥐는 8초 동안 적을 물고, 문 피해의 절반만큼 내가 회복한다.' },
  aw: { name: '영원한 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.6],
    eff: [{ t: 'dmg', m: 1.1, type: 'magic', drain: 0.7 }, { t: 'buff', s: 'def', p: -30, dur: 12 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'wPet', pet: 'dr_bat', n: 9, dur: 9, k: 0.4, ka: 0.44, kh: 0.32, kd: 0.8 }],
    desc: '하늘이 검붉게 물들고 박쥐 떼가 두 배로 쏟아진다. 둘레 2칸 적에게 흑마법 110%, 방어 −30% (12초)와 둔화. 피박쥐 아홉이 9초 동안 물고, 문 피해의 절반만큼 내가 회복한다.' } });

// ───────── 탄지로 · 몸을 비틀어 물결 칼길로 둘레를 휘감는다 ─────────
K.hero('tanjiro', { solo: MUTE, arch: 'sweep', c: ['#3aa8ff', '#0a2a5a', '#e8f8ff'],
  base: { name: '물의 호흡', tg: 'enemy', rng: [1, 2], fx: 'water', ic: 'wave', beats: [0.25, 0.5, 0.8],
    eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.13, to: 'foe', r: 1, at: 'tgt' }, E({ t: 'dmg', m: 0.8 }, 1), E({ t: 'dmg', m: 0.13, to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 0.95 }, 2), E({ t: 'dmg', m: 0.13, to: 'foe', r: 1, at: 'tgt' }, 2),
      E({ t: 'wMore', when: 'water', m: 0.9, say: '물가의 칼' }, 2), E({ t: 'gauge', v: -35, to: 'self' }, 2)],
    desc: '숨을 들이쉬고 몸을 비틀어 물결 같은 칼길로 세 번 감아 돈다. 2칸 안의 적 하나에게 모두 255%, 칼길에 걸린 그 둘레 적에게도 조금씩. 물가에 서 있으면 물줄기가 한 번 더 감아 90%.' },
  aw: { name: '해의 호흡', tg: 'enemy', rng: [1, 2], fx: 'fire', ic: 'wave', beats: [0.25, 0.5, 0.75, 1.1],
    eff: [{ t: 'dmg', m: 0.72 }, { t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, E({ t: 'dmg', m: 0.72 }, 1), E({ t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 0.72 }, 2), E({ t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, 2),
      E({ t: 'dmg', m: 1.05 }, 3), E({ t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, 3), E({ t: 'status', s: 'burn', dur: 6, p: 3 }, 3), E({ t: 'wMore', when: 'water', m: 1.1, say: '물가의 칼' }, 3), E({ t: 'gauge', v: -25, to: 'self' }, 3)],
    desc: '물결 칼길이 붉은 불길로 바뀐다. 네 번 감아 돌며 적 하나에게 모두 320%, 그 둘레 적에게도 조금씩. 마지막 한 바퀴는 칼을 높이 들어 큰 원을 긋고 불태운다. 물가에서는 한 번 더 110%.' } });

// ───────── 존 스노우 · 눈보라가 내려앉아 땅이 언다 ─────────
K.hero('jonsnow', { solo: MUTE, arch: 'field', c: ['#cfe8ff', '#1a2a44', '#ffffff'],
  base: { name: '겨울이 온다', tg: 'self', area: 'r2', side: 'enemy', fx: 'frost', ic: 'gust', beats: [0.35, 1.25],
    eff: [{ t: 'dmg', m: 0.4, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 10 }, E({ t: 'dmg', m: 1.25, type: 'magic', stat: 'atk', vs: 'slow', vx: 1.5 }, 1)],
    zone: { dur: 6, every: 2, to: 'foe', eff: [{ t: 'dmg', m: 0.25, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 3 }] },
    desc: '하늘에서 눈이 쏟아져 둘레 2칸에 눈보라 땅이 6초 동안 깔린다. 처음 40%, 땅 위의 적은 느려지고 2초마다 25%. 이어 얼어붙은 적을 크게 베어 125% (느린 적에게 1.5배).' },
  aw: { name: '긴 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'frost', ic: 'gust', beats: [0.35, 0.9, 1.45],
    eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 12 }, E({ t: 'dmg', m: 0.35, type: 'magic', stat: 'atk' }, 1), E({ t: 'dmg', m: 1.45, type: 'magic', stat: 'atk', vs: 'slow', vx: 1.5 }, 2), E({ t: 'buff', s: 'def', p: 20, dur: 12, to: 'self' }, 2)],
    zone: { dur: 8, every: 2, to: 'foe', eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 3 }] },
    desc: '눈보라가 더 짙어지고 흰 늑대가 눈 속을 한 바퀴 달린다. 둘레 2칸 눈보라 땅 8초. 처음 30%, 늑대 35%, 2초마다 30%. 마지막에 얼어붙은 적을 145% (느린 적 1.5배). 내 방어 +20% (12초).' } });

// ───────── 대너리스 · 검붉은 용이 내려와 곁을 날며 불을 뿜는다 ─────────
K.pet('dn_dragon', { name: '검붉은 용', base: 'm_griffin', sprite: 'sk2_dn_dragon', size: 1.7, rise: 'dn_land', hp: 1.2, over: { rng: [1, 2] }, pulse: { every: 3, first: 3, r: 2, eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 4, p: 3 }] }, c: ['#ff6a2a', '#3a0a06', '#ffd28a'] });
K.pet('dn_whelp', { name: '작은 용', base: 'm_griffin', sprite: 'sk2_dn_whelp', size: 1.25, rise: 'dn_land', hp: 0.6, c: ['#5ad06a', '#0a2a10', '#e8ffe8'] });
K.hero('daenerys', { solo: MUTE, arch: 'beast', c: ['#ff6a2a', '#3a0a06', '#ffd28a'],
  base: { name: '드라카리스', tg: 'dir', len: 5, fx: 'fire', ic: 'gust', beats: [0.7],
    eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'hazard', k: 'fire', dur: 5, p: 3 }, { t: 'buff', s: 'def', p: -35, dur: 10, to: 'self' }, { t: 'wPet', pet: 'dn_dragon', n: 1, dur: 10, k: 0.5, ka: 0.6, kh: 0.8, kd: 1 }],
    desc: '큰 날개 그림자가 땅을 덮고 검붉은 용이 내려와 직선 5칸에 불을 뿜는다. 160%, 불태우고 불탄 땅이 5초 남는다. 용은 10초 동안 곁에서 싸우며 3초마다 둘레에 불을 뿜는다. 그동안 내 방어 −35%.' },
  aw: { name: '세 마리 용', tg: 'dir', len: 6, fx: 'fire', ic: 'gust', beats: [0.8],
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: 4 }, { t: 'hazard', k: 'fire', dur: 6, p: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, to: 'self' }, { t: 'wPet', pet: 'dn_dragon', n: 1, dur: 12, k: 0.55, ka: 0.65, kh: 0.9, kd: 1 }, { t: 'wPet', pet: 'dn_whelp', n: 2, dur: 6, k: 0.4, ka: 0.4, kh: 0.4, kd: 0.8 }],
    desc: '검붉은 용 곁으로 초록 용과 흰 용이 함께 내려와 세 갈래로 불을 뿜는다. 직선 6칸 190%, 크게 불태우고 불탄 땅 6초. 큰 용은 12초, 작은 용 둘은 6초 동안 싸운다. 그동안 내 방어 −25%.' } });

// ───────── 피터 팬 · 요정 가루로 다 함께 떠오른다 ─────────
K.hero('peterpan', { solo: MUTE, arch: 'hymn', c: ['#ffe27a', '#2a5a2a', '#fffbe0'],
  base: { name: '요정 가루', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', beats: [0.2],
    eff: [{ t: 'buff', s: 'quick', p: 20, dur: 10 }, { t: 'wAloft', n: 3, dur: 10 }],
    desc: '작은 빛 요정이 아군 머리 위를 한 바퀴 돌며 금빛 가루를 뿌린다. 모든 아군의 행동 소모 −20% (10초). 가까운 아군 셋이 10초 동안 떠올라 땅의 위험과 붙어 때리는 공격을 피한다.' },
  aw: { name: '네버랜드로', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', beats: [0.35],
    eff: [{ t: 'buff', s: 'quick', p: 30, dur: 14 }, { t: 'wAloft', n: 5, dur: 14 }],
    desc: '요정이 큰 원을 그리며 가루를 흩뿌리고 별빛 길이 열린다. 모든 아군의 행동 소모 −30% (14초). 가까운 아군 다섯이 14초 동안 떠오른다.' } });

// ───────── 링크 · 맞은 적이 시간째 멈춘다 ─────────
K.hero('link', { solo: MUTE, arch: 'time', c: ['#ffd23a', '#2a4a10', '#fff8c8'],
  base: { name: '시간 멈춤 화살', tg: 'enemy', rng: [2, 7], fx: 'mark', ic: 'mark', beats: [0.3],
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'wStasis', dur: 2.5, k: 0.3 }],
    desc: '화살촉이 노랗게 빛난다. 맞은 적이 회색으로 2.5초 동안 멈춘다 (160%). 멈춘 동안 받은 피해가 노란 화살표로 쌓였다가 풀릴 때 30% 더해 한꺼번에 터진다.' },
  aw: { name: '시간의 화살', tg: 'enemy', rng: [2, 7], fx: 'mark', ic: 'mark', beats: [0.42],
    eff: [{ t: 'dmg', m: 2 }, { t: 'wStasis', dur: 2.5, k: 0.5 }, { t: 'knock', n: 2 }],
    desc: '0.4초 모아 쏜다. 맞은 적이 2.5초 동안 멈춘다 (200%). 쌓인 피해가 50% 더해 터지고, 그 힘으로 두 칸 날아간다.' } });

// ───────── 루피 · 한 적 앞에 주먹 구름 ─────────
K.hero('luffy', { solo: MUTE, arch: 'flurry', c: ['#ff3a2a', '#3a0a06', '#ffe0a0'],
  base: { name: '고무고무 총난타', tg: 'enemy', rng: [1, 4], fx: 'fist', fist: true, ic: 'fist', beats: [0.4, 0.54, 0.68, 0.82, 1.0],
    eff: [{ t: 'dmg', m: 0.6 }, E({ t: 'dmg', m: 0.6 }, 1), E({ t: 'dmg', m: 0.6 }, 2), E({ t: 'dmg', m: 0.6 }, 3), E({ t: 'dmg', m: 0.6 }, 4), E({ t: 'knock', n: 1 }, 4)],
    desc: '팔을 고무처럼 뒤로 늘였다가 튕겨 4칸 안의 적 하나에게 주먹 구름을 다섯 묶음 퍼붓는다. 모두 300%. 마지막에 두 손바닥으로 밀어 날린다. 그 적이 쓰러지면 남은 주먹은 곁의 적에게.' },
  aw: { name: '고무고무 화식권', tg: 'enemy', rng: [1, 4], fx: 'fist', fist: true, ic: 'fist', beats: [0.42, 0.6, 0.78, 0.96, 1.2],
    eff: [{ t: 'dmg', m: 0.75 }, E({ t: 'dmg', m: 0.75 }, 1), E({ t: 'dmg', m: 0.75 }, 2), E({ t: 'dmg', m: 0.75 }, 3), E({ t: 'dmg', m: 0.75 }, 4), E({ t: 'knock', n: 2 }, 4), E({ t: 'status', s: 'burn', dur: 6, p: 3 }, 4)],
    desc: '주먹에 불이 붙고 주먹 구름이 붉게 타오른다. 적 하나에게 다섯 묶음 모두 375%. 마지막 손바닥이 불기둥처럼 뻗어 불태우고 2칸 밀어낸다.' } });

// ───────── 나루토 · 연기 넷이 펑, 같은 모습들이 달려든다 ─────────
K.pet('nr_clone', { name: '분신', base: 'm_sword', sprite: 'sk2_nr_clone', clone: true, hp: 0.6, rise: 'nr_pop', c: ['#ff9a2a', '#3a1a06', '#fff2c8'] });
K.hero('naruto', { solo: MUTE, arch: 'clone', c: ['#ff9a2a', '#3a1a06', '#fff2c8'],
  base: { name: '그림자 분신', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, ic: 'fist', beats: [0.35, 0.75], wx: [{ k: 'clone', pop: 10 }],
    eff: [{ t: 'dmg', m: 1, type: 'magic', stat: 'mix' }, { t: 'wPet', pet: 'nr_clone', n: 4, dur: 10, k: 0.45, ka: 0.8, kh: 0.5, kd: 0.8 }, E({ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix' }, 1), E({ t: 'knock', n: 1 }, 1)],
    desc: '연기 넷이 펑펑 터지며 같은 모습의 분신이 선다. 분신이 사방에서 달려들어 둘레 2칸에 100%, 분신 둘이 받친 회오리 주먹 160%. 분신은 10초 동안 싸운다.' },
  aw: { name: '다중 그림자 분신', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, ic: 'fist', beats: [0.4, 0.95], wx: [{ k: 'clone', pop: 10 }],
    eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'mix' }, { t: 'wPet', pet: 'nr_clone', n: 5, dur: 12, k: 0.55, ka: 0.85, kh: 0.6, kd: 0.8 }, E({ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, 1), E({ t: 'knock', n: 2 }, 1)],
    desc: '연기가 열 군데서 터지고 분신 다섯이 달려들어 120%. 분신들이 나를 하늘로 던져 큰 회오리를 내리꽂는다 200%. 분신은 12초 동안 싸운다.' } });

// ───────── 요다 · 작은 손 앞의 초록 막 ─────────
K.hero('yoda', { solo: MUTE, arch: 'counter', c: ['#7aff8a', '#0a3a14', '#e8ffe8'],
  base: { name: '포스', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.45],
    eff: [{ t: 'dmg', m: 1.6, type: 'magic' }, { t: 'wHold', dur: 1 }, { t: 'knock', n: 2 }, { t: 'wDeflect', dur: 6, p: 0.5 }],
    desc: '눈을 감고 손바닥을 펴면 둘레 2칸 적이 천천히 떠오른다. 손을 밀어 내던져 160%, 2칸 밀어낸다. 초록 막이 남아 6초 동안 날아오는 화살과 마법의 절반을 되돌린다.' },
  aw: { name: '포스와 함께하길', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'wHold', dur: 1.5 }, E({ t: 'dmg', m: 1.2, type: 'magic' }, 1), E({ t: 'knock', n: 3 }, 1), E({ t: 'wDeflect', dur: 8, p: 0.7 }, 1)],
    desc: '막이 두 겹으로 커진다. 둘레 2칸 적을 띄워 80%, 내던져 120%, 3칸 밀어낸다. 8초 동안 날아오는 것의 70%를 초록 빛줄기로 되돌린다.' } });

// ───────── 다스 베이더 · 쥔 손에 목이 걸려 끌려온다 ─────────
K.hero('darthvader', { solo: MUTE, arch: 'gather', c: ['#ff3a3a', '#0a0a0e', '#ffd0d0'],
  base: { name: '어둠의 손', tg: 'enemy', rng: [2, 6], fx: 'dark', ic: 'drain', beats: [0.45, 1.0, 1.5],
    eff: [{ t: 'dmg', m: 0.65, type: 'magic' }, { t: 'wPullTo', r: 2, n: 2 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'atk', p: -25, dur: 10, to: 'foe', r: 2, at: 'tgt' },
      E({ t: 'dmg', m: 0.65, type: 'magic' }, 1), E({ t: 'dmg', m: 0.1, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 0.85, type: 'magic' }, 2), E({ t: 'dmg', m: 0.15, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 2)],
    desc: '숨소리가 울리고 검은 손이 천천히 쥐어진다. 멀리 있는 적 하나의 목을 쥐어 띄우고 둘레 2칸 적을 그 곁으로 끌어온다. 세 번 조여 모두 215%, 끌려온 적도 함께 조인다. 둘레 2칸 적의 공격 −25% (10초).' },
  aw: { name: '제국의 손', tg: 'enemy', rng: [2, 6], fx: 'dark', ic: 'drain', beats: [0.5, 1.1, 1.7],
    eff: [{ t: 'dmg', m: 0.85, type: 'magic' }, { t: 'wPullTo', r: 2, n: 2 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'atk', p: -35, dur: 12, to: 'foe', r: 2, at: 'tgt' },
      E({ t: 'dmg', m: 0.85, type: 'magic' }, 1), E({ t: 'dmg', m: 0.1, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 1.1, type: 'magic' }, 2), E({ t: 'dmg', m: 0.18, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 2), E({ t: 'wHold', dur: 1 }, 2)],
    desc: '붉은 빛이 손끝에 감돈다. 적 하나의 목을 쥐어 띄우고 둘레 적을 끌어와 공중에서 부딪친다. 세 번 조여 모두 280%, 마지막에 땅에 내리꽂아 묶는다. 둘레 2칸 적의 공격 −35% (12초).' } });

// ───────── 웬즈데이 · 검은 실이 적을 꿰맨다 ─────────
K.hero('wednesday', { solo: MUTE, arch: 'chain', c: ['#b06aff', '#0a0610', '#efe0ff'],
  base: { name: '검은 실', tg: 'multi', n: 3, area: 'single', fx: 'poison', ic: 'plague', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 1, type: 'magic' }, { t: 'wHold', dur: 1.5 }, E({ t: 'status', s: 'poison', dur: 10, p: 4 }, 1), E({ t: 'dmg', m: 0.8, type: 'magic' }, 1)],
    desc: '무표정하게 바늘을 들면 검은 실이 적에서 적으로 튀며 셋을 꿰어 묶는다 (100%, 1.5초 멈춤). 실을 당기면 보랏빛 독이 실을 타고 번진다 (80%, 중독).' },
  aw: { name: '네버모어', tg: 'multi', n: 4, area: 'single', fx: 'poison', ic: 'plague', beats: [0.6, 1.3],
    eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'wHold', dur: 1.5 }, E({ t: 'status', s: 'poison', dur: 12, p: 5 }, 1), E({ t: 'dmg', m: 1, type: 'magic' }, 1)],
    desc: '실이 넷을 꿰어 묶는다 (120%, 1.5초 멈춤). 검은 까마귀 떼가 실 위에 내려앉아 쪼면 독이 번진다 (100%, 크게 중독).' } });

// ───────── 알라딘 · 양탄자와 램프의 푸른 연기 손 ─────────
K.hero('aladdin', { solo: MUTE, arch: 'trick', c: ['#4ab8ff', '#3a1a5a', '#fff0b0'],
  base: { name: '양탄자와 램프', tg: 'dir', len: 6, fx: 'holy', ic: 'gust', beats: [0.12],
    eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'wWish', n: 1, hp: 15, atk: 25, m: 1.2 }, { t: 'buff', s: 'def', p: -30, dur: 6, to: 'self' }],
    desc: '양탄자에 올라 직선 6칸을 날며 180%. 멈추면 램프를 문지르고, 푸른 연기 손이 손가락 하나를 편다: 아군 모두 체력 15%, 아군 모두 공격 +25%, 맞은 적에게 120% 더 가운데 하나. 내린 뒤 6초 동안 내 방어 −30%.' },
  aw: { name: '세 가지 소원', tg: 'dir', len: 6, fx: 'holy', ic: 'gust', beats: [0.6],
    eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'wWish', n: 2, hp: 15, atk: 25, m: 1.2 }, { t: 'buff', s: 'def', p: -30, dur: 6, to: 'self' }],
    desc: '직선 6칸을 날며 220%. 푸른 연기 손이 두 번 손가락을 펴 선물 둘을 준다. 내린 뒤 6초 동안 내 방어 −30%.' } });

// ───────── 레골라스 · 부챗살 화살비 ─────────
K.hero('legolas', { solo: MUTE, arch: 'barrage', c: ['#9ae86a', '#1a3a10', '#f4ffe0'],
  base: { name: '쉬지 않는 화살', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.2, 0.42],
    eff: [{ t: 'dmg', m: 1.1 }, E({ t: 'dmg', m: 1.1 }, 1), E({ t: 'status', s: 'slow', dur: 6 }, 1)],
    desc: '한쪽 무릎을 꿇고 시위를 연달아 당긴다. 화살이 부챗살처럼 흩어져 네 적에게 두 번씩 꽂힌다. 모두 220%, 둔화.' },
  aw: { name: '방패를 타고', tg: 'multi', n: 5, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.3, 0.7],
    eff: [{ t: 'dmg', m: 1.3 }, E({ t: 'dmg', m: 1.3 }, 1), E({ t: 'status', s: 'slow', dur: 8 }, 1), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 1)],
    desc: '방패를 타고 미끄러지며 다섯 적에게 두 번씩 쏜다. 모두 260%, 둔화와 표식.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, dot = A.dot, line = A.line;
  // 피박쥐: 검은 몸, 날개 안쪽만 붉다. 날갯짓은 걸음 수로
  A.add('sk2_dr_bat', { g: 'pet', rim: '#e0304a', glow: function (g) { A.halo(g, 32, 30, 18, '#b0102a', 0.25); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([22, 58, 32, 54, 42, 58, 32, 61]), '#1a0610', 1, 0.3); return; }
    var up = pose === 'atk' ? 6 : 0, fl = step === 1 ? -7 : step === 2 ? 5 : 0, cy = 28 + up;
    [-1, 1].forEach(function (k) { P(g, V([32 + k * 4, cy - 2, 32 + k * 16, cy - 12 + fl, 32 + k * 27, cy - 6 + fl, 32 + k * 22, cy + 2, 32 + k * 17, cy - 1, 32 + k * 12, cy + 5, 32 + k * 4, cy + 4]), '#1a0610', 1.4, 0.6);
      P(g, V([32 + k * 7, cy - 1, 32 + k * 16, cy - 8 + fl, 32 + k * 22, cy - 4 + fl, 32 + k * 15, cy + 1]), '#7a1024', 0, 0.3); });
    P(g, B([27, cy - 5, 32, cy - 9, 37, cy - 5, 36, cy + 6, 32, cy + 9, 28, cy + 6]), '#22080e', 1.2, 0.6);
    P(g, V([28, cy - 7, 29, cy - 13, 31, cy - 8]), '#22080e', 0.6, 0.3); P(g, V([33, cy - 8, 35, cy - 13, 36, cy - 7]), '#22080e', 0.6, 0.3);
    dot(g, 30, cy - 4, 1.2, '#ff4a5a'); dot(g, 34, cy - 4, 1.2, '#ff4a5a');
  } });
  // 용: 옆모습 (오른쪽을 본다). 몸 · 목 · 뿔 머리 · 박쥐 날개 · 꼬리. k = 빛깔 묶음
  function dragon(g, pose, step, C, s) {
    var fl = step === 1 ? -6 : step === 2 ? 4 : 0, atk = pose === 'atk';
    g.save(); g.translate(32, 60); g.scale(s, s); g.translate(-32, -60);
    P(g, B([6, 40, 14, 36, 22, 40, 14, 44]), C[0], 1, 0.4);      // 꼬리 끝
    line(g, [12, 41, 20, 42, 26, 40], C[0], 3.2);
    P(g, V([28, 30, 22, 14 + fl, 10, 8 + fl, 16, 20 + fl, 8, 24 + fl, 20, 30]), C[1], 1.4, 0.5); P(g, V([26, 30, 21, 17 + fl, 14, 13 + fl, 18, 22 + fl, 13, 26 + fl, 22, 30]), C[2], 0, 0.3);      // 뒷날개
    P(g, B([20, 38, 30, 30, 42, 32, 44, 40, 34, 46, 24, 44]), C[0], 1.6, 0.7);      // 몸
    P(g, B([26, 42, 34, 44, 40, 42, 34, 46]), C[3], 0, 0.4);      // 배
    line(g, [26, 45, 25, 54], C[0], 2.6); line(g, [38, 44, 40, 54], C[0], 2.6);
    P(g, V([40, 34, 48, atk ? 26 : 22, 52, atk ? 28 : 24, 46, 36]), C[0], 1.2, 0.5);      // 목
    P(g, B([46, atk ? 22 : 18, 54, atk ? 21 : 16, 60, atk ? 25 : 20, 54, atk ? 28 : 24, 47, atk ? 27 : 23]), C[0], 1.4, 0.6);      // 머리
    P(g, V([48, atk ? 21 : 17, 46, atk ? 14 : 10, 51, atk ? 20 : 16]), C[1], 0.6, 0.3);
    dot(g, 53, atk ? 23 : 19, 1.1, '#fff2a0');
    if (atk) P(g, V([60, 25, 66, 22, 68, 26, 66, 30, 60, 27]), '#ffb03a', 0, 0.2);
    P(g, V([34, 32, 30, 12 + fl, 20, 4 + fl, 25, 18 + fl, 16, 20 + fl, 28, 32]), C[1], 1.4, 0.5); P(g, V([33, 32, 29, 15 + fl, 23, 9 + fl, 26, 20 + fl, 21, 23 + fl, 30, 32]), C[2], 0, 0.3);      // 앞날개
    g.restore();
  }
  A.add('sk2_nr_clone', { g: 'pet', rim: '#ff9a2a', draw: function (g, pose, step) {      // 분신은 부른 이의 모습으로 서고, 그 모습을 못 읽을 때만 이 그림
    if (pose === 'die') { P(g, B([18, 58, 32, 54, 46, 58, 32, 61]), '#f4f0e8', 1, 0.3); return; }
    A.lean(g, pose, 0.16, function () { var k = step === 1 ? 2 : step === 2 ? -2 : 0;
      line(g, [28, 46, 26 - k, 58], '#3a2a1a', 3); line(g, [36, 46, 38 + k, 58], '#3a2a1a', 3);
      P(g, B([24, 30, 32, 26, 40, 30, 40, 46, 24, 46]), '#ff9a2a', 1.2, 0.6); P(g, V([24, 38, 40, 38, 40, 41, 24, 41]), '#3a1a06', 0, 0.3);
      dot(g, 32, 20, 7, '#ffd8b0'); P(g, V([24, 18, 27, 9, 30, 15, 33, 8, 36, 15, 40, 10, 40, 19]), '#ffd23a', 0.8, 0.4);
      line(g, [40, 32, 46, pose === 'atk' ? 28 : 38], '#ff9a2a', 2.6); });
  } });
  [['sk2_dn_dragon', ['#9a1e14', '#3a0a06', '#e0502a', '#ffb070'], 1, '#ff6a2a'], ['sk2_dn_whelp', ['#2e8a3a', '#0a2a10', '#7ad06a', '#e8ffd0'], 0.72, '#5ad06a']].forEach(function (q) {
    A.add(q[0], { g: 'pet', rim: q[3], glow: function (g) { A.halo(g, 32, 36, 24 * q[2], q[3], 0.22); }, draw: function (g, pose, step) {
      if (pose === 'die') { P(g, B([12, 58, 32, 52, 52, 58, 32, 62]), q[1][1], 1, 0.4); return; }
      dragon(g, pose, step, q[1], q[2]);
    } });
  });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, PI2 = PI * 2;
function ob(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI2); g.fill(); }
function poly(g, P, c) { g.fillStyle = c; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.fill(); }
function lens(g, a, b, w, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a, 0); g.quadraticCurveTo((a + b) / 2, -w, b, 0); g.quadraticCurveTo((a + b) / 2, w, a, 0); g.fill(); }
function fr(g, x, y, an, fn) { g.save(); g.translate(x, y); g.rotate(an); fn(); g.restore(); }
// 판이 끝나면 남은 그림도 그리지 않는다 (t_impactend)
function kind(n, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V) { if (V && V.sim && V.sim.result) return; return d.apply(this, arguments); }; X.kind(n, spec); }
function at(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function face(c) { var ex = 0, n = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; n++; }, 12); return n ? (ex / n < c.ux ? -1 : 1) : (c.dx < -0.01 ? -1 : 1); }

// ───────── 드라큘라 · 붉은 달 아래 망토가 찢겨 박쥐가 된다 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G, 다른 영웅과 같은 화풍으로). 차례: 발밑에 검붉은 달빛이 고이고 (dra_night) 달이 가려진 채 떠오른다 (dra_moon: 그림자가 벗겨지며 붉어진다)
//   → 망토 두 자락이 박쥐 날개처럼 펴진다 (dra_cape) → 박자에 망토 끝이 찢겨 박쥐 떼가 되어 적에게 날아들고, 적마다 붉은 송곳니가 위아래에서 물린다 (dra_bite)
//   → 물린 자리에서 핏줄이 쓰는 이의 가슴으로 당겨진다 (dra_thread) → 붉은 안개가 낮게 깔렸다 걷히고 달이 진다. 흰 덩어리 타격(G.hit)은 쓰지 않는다
function draBat(g, x, y, s, flap, a) {      // 박쥐 한 마리: 검은 몸, 붉은 테, 두 눈
  if (!(a > 0)) return; g.save(); g.translate(x, y); g.globalAlpha = a; var k, h = s * (0.2 + 0.7 * flap);
  for (k = -1; k <= 1; k += 2) { poly(g, [[0, -s * 0.2], [k * s * 0.6, -h - s * 0.25], [k * s * 1.35, -h * 0.8], [k * s * 1.05, -h * 0.2 + s * 0.15], [k * s * 0.8, s * 0.32], [k * s * 0.5, s * 0.05], [k * s * 0.28, s * 0.42], [0, s * 0.3]], '#7a1024'); poly(g, [[0, -s * 0.1], [k * s * 0.58, -h - s * 0.1], [k * s * 1.2, -h * 0.7], [k * s * 0.95, -h * 0.15 + s * 0.1], [k * s * 0.74, s * 0.2], [k * s * 0.48, -s * 0.05], [k * s * 0.24, s * 0.3], [0, s * 0.2]], '#16091e'); }
  ob(g, 0, 0, s * 0.3, s * 0.42, '#16091e'); poly(g, [[-s * 0.26, -s * 0.3], [-s * 0.16, -s * 0.66], [-s * 0.02, -s * 0.34]], '#16091e'); poly(g, [[s * 0.26, -s * 0.3], [s * 0.16, -s * 0.66], [s * 0.02, -s * 0.34]], '#16091e');
  g.fillStyle = '#ff4a5a'; g.fillRect(-s * 0.2, -s * 0.2, s * 0.14, s * 0.12); g.fillRect(s * 0.06, -s * 0.2, s * 0.14, s * 0.12); g.restore(); }
kind('dra_moon', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 가려진 채 떠올라 박자에 붉게 드러나는 달 (이름과 상태 글자를 피해 한쪽 위에)
  var G = K.G, t = f * p.dur, hit = t - p.beat, calm = V.calmN, big = p.big, a = env(f, 0.09, 0.3), rise = out(u01(t / p.beat)), R = big ? 16 : 13, mx = x + p.dir * 30, my = y - 22 - 20 * rise + (hit > 1.2 ? (hit - 1.2) * 8 : 0), open = calm ? 1 : out(u01(hit / 0.3)), i;
  if (!(a > 0)) return;
  G.glow(g, mx, my, R * 2.7, '#c0102e', a * (0.28 + 0.3 * open)); G.glow(g, mx, my, R * 1.5, '#ff5a3a', a * 0.35 * open);
  g.save(); g.globalAlpha = a; ob(g, mx, my, R + 1.6, R + 1.6, '#1a0610'); ob(g, mx, my, R, R, '#c8162e');
  g.beginPath(); g.arc(mx, my, R, 0, PI2); g.clip();
  ob(g, mx - R * 0.22, my - R * 0.26, R * 0.86, R * 0.86, '#e83a3a'); ob(g, mx - R * 0.42, my - R * 0.46, R * 0.46, R * 0.46, '#ff7a52'); ob(g, mx - R * 0.55, my - R * 0.58, R * 0.16, R * 0.16, '#ffd0a0');
  g.globalAlpha = a * 0.4; ob(g, mx + R * 0.3, my + R * 0.1, R * 0.2, R * 0.16, '#7a0c20'); ob(g, mx - R * 0.1, my + R * 0.5, R * 0.14, R * 0.1, '#7a0c20'); ob(g, mx + R * 0.45, my - R * 0.45, R * 0.12, R * 0.1, '#7a0c20');
  g.globalAlpha = a * 0.55; for (i = 0; i < 2; i++) { var cxm = ((time * (4 + i * 2) + i * 19) % (R * 4)) - R * 2; ob(g, mx + cxm, my + (i ? R * 0.42 : -R * 0.2), R * 0.9, R * 0.13, '#3a0614'); }      // 달을 스치는 구름
  g.globalAlpha = a * 0.96; ob(g, mx + (big ? 0 : R * 0.2) + open * R * 2.2, my - open * R * 0.5, R * 1.02, R * 1.02, '#140812');      // 벗겨지는 그림자
  g.restore();
  g.save(); g.globalAlpha = a * (0.5 + 0.5 * open); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ff6a5a'; g.lineWidth = 1; g.beginPath(); g.arc(mx, my, R + 0.6, 0, PI2); g.stroke(); g.restore();
} });
kind('dra_cape', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박쥐 날개처럼 펴지는 망토 두 자락 (몸들 뒤에 깔린다). 박자에 끝이 찢긴다
  var G = K.G, t = f * p.dur, hit = t - p.beat, calm = V.calmN, big = p.big, a = Math.min(1, t / 0.1), sp = out(u01(t / (p.beat * 0.8))), rip = u01(hit / 0.32), lift = sp * sp, kick = calm || hit < 0 ? 0 : sin(PI * u01(hit / 0.24)), S = big ? 1.05 : 0.9, side;
  if (rip < 1) for (side = -1; side <= 1; side += 2) { g.save(); g.translate(x, y - 6); g.scale(side * S * (0.25 + 0.75 * sp) * (1 - rip * 0.5), S * (1 - rip * 0.3)); g.globalAlpha = a * (1 - rip * rip);
    var h = 3 - 21 * lift - 9 * kick, T = [[2, -5], [14, -4 + h * 0.25], [30, h - 3], [46, h]], Bm = [[39, h + 8], [36, 5], [30, 12], [24, 4], [17, 15], [10, 8], [2, 11]];
    poly(g, T.concat(Bm).map(function (q) { return [q[0] * 1.04 + 0.5, q[1] * 1.08 + 0.6]; }), '#0c040c');
    poly(g, T.concat(Bm), '#1c0a18');
    poly(g, [[2, -5], [14, -4 + h * 0.25], [30, h - 3], [46, h], [38, h + 4], [26, h + 3], [12, 1], [2, 0]], '#6a0c26');      // 안감
    g.strokeStyle = '#3a0a1c'; g.lineWidth = 0.9; g.lineCap = 'round'; [[36, 5], [24, 4], [10, 8]].forEach(function (q) { g.beginPath(); g.moveTo(3, -3); g.lineTo(q[0], q[1]); g.stroke(); });      // 날개의 살
    g.strokeStyle = '#e0304a'; g.lineWidth = 1.1; g.beginPath(); T.forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke();
    g.restore(); }
} });
kind('dra_bats', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 찢긴 망토 끝이 박쥐가 되어 적에게 날아든다
  var hit = f * p.dur, calm = V.calmN, big = p.big, S = big ? 1.05 : 0.9, side, i, low = calm || p.lean || V.fxK < 1, n = low ? 5 : big ? 12 : 8, P = p.pts || [];
  for (i = 0; i < n; i++) { var q = u01((hit - i * 0.03) / 0.62); if (q <= 0 || q >= 1) continue; side = i % 2 ? 1 : -1; var sx = x + side * (18 + hs(i, 2) * 26) * S, sy = y - 4 - hs(i, 3) * 14, b = P.length ? P[i % P.length] : [x + side * 60, y - 50], e = q * q * (3 - 2 * q), mx2 = sx + side * 16 + (b[0] - sx) * 0.5, my2 = sy - 34 - hs(i, 5) * 18, bx = (1 - e) * (1 - e) * sx + 2 * e * (1 - e) * mx2 + e * e * b[0], by = (1 - e) * (1 - e) * sy + 2 * e * (1 - e) * my2 + e * e * (b[1] - 8);
    draBat(g, bx, by, 4.2 + 1.6 * hs(i, 7), calm ? 0.5 : 0.5 + 0.5 * sin(time * 26 + i * 2), env(q, 0.1, 0.15)); }
} });
kind('dra_thread', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  // 한 곡선 위에서 앞뒤 끝을 모두 움직여 물린 자리에서 가슴까지 한 방울씩 당긴다.
  var o = at(V, p), v = V.vu && V.vu[p.owner], q = u01((f - p.lag) / 0.73), u = u01((q - 0.48) / 0.52);
  var dx = (v ? v.x * 16 + 8 : x) - o[0], dy = (v ? v.y * 16 + 4 : y - 4) - o[1];
  var h = V.calmN ? 4 : 11 + 0.25 * Math.abs(dy), a = 1 - u01((f - p.lag - 0.73) / 0.13);
  g.save(); g.translate(o[0], o[1] - 3); g.globalAlpha = a;
  var px = dx * q, py = dy * q - h * 4 * q * (1 - q);
  g.beginPath(); g.moveTo(dx * u, dy * u - h * 4 * u * (1 - u));
  g.quadraticCurveTo(dx * (q + u) / 2, dy * (q + u) / 2 - h * 2 * (q + u - 2 * q * u), px, py);
  g.lineCap = 'round'; g.strokeStyle = '#3a0614'; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = '#c8162e'; g.lineWidth = 2; g.stroke(); g.strokeStyle = '#ff8a7a'; g.lineWidth = 0.8; g.stroke();
  ob(g, px, py, 2.6, 2.6, '#3a0614'); ob(g, px, py, 1.9, 1.9, '#ee163d'); ob(g, px - 0.5, py - 0.6, 0.8, 0.8, '#ffd8c8');
  g.restore();
  if (q >= 1 && a > 0 && !V.calmN) K.G.glow(g, o[0] + dx, o[1] - 3 + dy, 7, '#ff4a5a', a * 0.8);      // 가슴에 스미는 빛
} });
kind('dra_night', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발밑에 고이는 검붉은 달빛
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.8), R = 44 * (V.calmN ? 1 : out(el / 0.45)), low = V.calmN || p.lean || V.fxK < 1;
  if (!(a > 0)) return;
  G.soft(g, x, y + 5, R * 1.35, '#14040a', a * 0.66, 0.6); G.glow(g, x, y + 4, R, '#e0304a', a * (0.2 + 0.08 * sin(el * 4)), 0.6);
  G.ring(g, x, y + 5, R, '#ff4a5a', a * 0.65, { w: 1.8, sq: 0.6 });
  if (!low) G.embers(g, x, y + 6, R * 1.7, 30, time * 0.6, 6, '#ff4a5a', 9, a * 0.8);
} });
kind('dra_bite', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자: 붉은 물결, 적마다 위아래에서 물리는 송곳니, 낮게 깔렸다 걷히는 붉은 안개
  var G = K.G, el = f * p.dur, low = V.calmN || p.lean || V.fxK < 1, q = u01(el / 0.55), i, an;
  G.ring(g, x, y + 4, 10 + (p.big ? 60 : 48) * out(q), '#ff4a5a', (1 - q) * 0.9, { w: 3.6 * (1 - q) + 0.8, sq: 0.6 });
  q = u01((el - 0.1) / 0.55); if (q > 0 && q < 1) G.ring(g, x, y + 4, 8 + 36 * out(q), '#c8162e', (1 - q) * 0.7, { w: 2, sq: 0.6 });
  (p.pts || []).forEach(function (b, k) { var d = el - 0.22 - k * 0.03, cl = u01(d / 0.09), hold = u01((d - 0.09) / 0.32), a = d < 0 ? 0 : 1 - hold * hold, gap = 11 * (1 - cl * cl) + 1.5, s, j; if (!(a > 0)) return;      // 박쥐가 닿을 즈음 위아래 턱이 닫힌다
    for (s = -1; s <= 1; s += 2) { g.save(); g.translate(b[0], b[1] - 6 + s * gap); g.scale(1, s); g.globalAlpha = a;
      poly(g, [[-9, -5], [0, -7.5], [9, -5], [8, -1], [-8, -1]], '#3a0614'); poly(g, [[-8, -4.4], [0, -6.6], [8, -4.4], [7, -1.6], [-7, -1.6]], '#a81430');
      for (j = -1; j <= 1; j += 2) { poly(g, [[j * 6.6, -2.4], [j * 2.6, -2.4], [j * 4.4, 4.6]], '#3a0614'); poly(g, [[j * 5.8, -2.2], [j * 3.4, -2.2], [j * 4.4, 3.4]], '#fff2e0'); }
      poly(g, [[-1.8, -2.2], [1.8, -2.2], [0, 1]], '#ffd8c8'); g.restore(); }
    if (cl >= 1 && hold < 0.6 && !V.calmN) { G.ring(g, b[0], b[1] - 2, 3 + 11 * out(hold / 0.6), '#ff4a5a', (1 - hold / 0.6) * 0.9, { w: 1.8 }); if (!low) for (j = 0; j < 5; j++) { var da = hs(j, k + 2) * PI2, dr = 14 * out(hold / 0.6) * (0.5 + hs(j, 5)); ob(g, b[0] + cos(da) * dr, b[1] - 5 + sin(da) * dr * 0.7 + 14 * hold * hold, 1.5, 1.9, '#c8162e'); } } });      // 튀는 핏방울
  q = u01((el - 0.2) / (p.dur - 0.2)); if (q > 0 && !V.calmN) for (i = 0; i < (low ? 3 : 7); i++) { an = i / 7 * PI2 + 0.4; G.puff(g, x + cos(an) * (24 + 14 * hs(i, 3)), y + 4 + sin(an) * 16, q, i * 3 + 2, '#7a1024', 0.42, { n: 3, r: 15, s: 9, rise: 8 }); }      // 붉은 안개
} });
[false, true].forEach(function (big) {
  K.reg('dracula', big, { motion: big ? '하늘을 물들이고 박쥐 떼를 쏟기' : '망토를 펴 박쥐 떼로 흩어지기',
    cast: function (c) { var B = start(c, '#e0304a', 'sink'); c.sfx('dark'); c.draAll = [c.fx('dra_night', { x: c.ux, y: c.uy, lean: c.lite, dur: B[0] + 2.4 }), c.fx('dra_moon', { x: c.ux, y: c.uy, big: big, dir: face(c), lean: c.lite, beat: B[0], dur: B[0] + 2.2 })];
      c.draAll.push(c.fx('dra_cape', { x: c.ux, y: c.uy, big: big, lean: c.lite, beat: B[0], dur: B[0] + 0.5 })); if (big && !c.calm) c.wash('#3a0610', 0.12, 1.2); K.G.buzz(c, 14); },
    cancel: function (c) { (c.draAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) {
      var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); }, 8); (c.draAll = c.draAll || []).push(c.fx('dra_bats', { x: c.ux, y: c.uy, big: big, lean: c.lite, pts: pts, dur: 1 }));
      (c.draAll = c.draAll || []).push(c.fx('dra_bite', { x: c.ux, y: c.uy, pts: pts, big: big, lean: c.lite, dur: 2.4 }));
      c.boom('curse').boom('quakeHit').shake(big ? 0.36 : 0.28).stop(0.06).flash('#c8162e', 0.04); K.G.buzz(c, [80, 40, 150]);
      c.hits(function (tx, ty, j, u) {
        if (!c.calm) c.burst(tx, ty - 0.4, ['#ff4a5a', '#7a1024', '#1a0610'], c.lite ? 1 : 3, { spd: 40, up: 30, life: 0.32 });
        if (j < (c.lite || c.calm ? 2 : 4)) c.fx('dra_thread', { x: c.ux, y: c.uy, owner: c.u && c.u.id, tid: u && u.id, lx: tx, ly: ty, lag: 0.3 + j * 0.05, dur: 1.1 });
      }, 8);
      c.light(c.ux, c.uy, 40, '#ff3a4a', 0.5, 0.5);
    } });
});
// ───────── 탄지로 · 몸을 비틀어 솟구치는 물결 소용돌이 (납작한 고리가 아니라 올라가며 감기는 물줄기와 물마루)
// ── 8.9.30 주인공급 다듬기: 탄지로 · 루피 · 나루토가 함께 쓰는 작은 손 (붓은 sk2_gfx.js 의 K.G. 이름 앞에 f1 을 붙여 남의 것과 겹치지 않게 한다) ──
// 먼지 · 연기 덩이: 세 빛깔(그늘 · 몸 · 밝은 면)의 둥근 덩이가 부풀며 천천히 떠오른다. q 0~1 = 나이, a = 진하기, s = 크기
function f1dust(g, x, y, q, seed, a, s, C) {
  if (!(a > 0.01)) return; var n = s > 1.4 ? 8 : 5, k = 1 - Math.pow(1 - q, 3), i; C = C || ['#a8946e', '#d2c09a', '#efe4c6'];
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * PI2, d = 15 * s * k * (0.45 + 0.55 * hs(i, seed + 1)), r = 7 * Math.sqrt(s) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 14 * hs(i, seed + 3)) * q * s - r * 0.3;
    ob(g, cx, cy + r * 0.22, r * 1.06, r * 0.9, C[0]); ob(g, cx, cy, r, r * 0.84, C[1]); ob(g, cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48, C[2]); }
  g.restore();
}
// 작은 불혀 (더하는 겹 안에서 부른다): 바깥 · 속 두 겹이 흔들린다
function f1lick(g, x, y, w, h, t, k, c1, c2) {
  var j, hh, sw;
  for (j = 0; j < 2; j++) { hh = h * (j ? 0.62 : 1) * (0.7 + 0.3 * Math.abs(sin(t * (5 + k % 3) + k * 1.9 + j))); sw = sin(t * 6 + k * 2.3 + j) * w * 0.5;
    g.fillStyle = j ? c2 : c1; g.beginPath(); g.moveTo(x - w * (j ? 0.55 : 1), y); g.quadraticCurveTo(x - w * 0.7 + sw * 0.4, y - hh * 0.55, x + sw, y - hh); g.quadraticCurveTo(x + w * 0.7 + sw * 0.4, y - hh * 0.55, x + w * (j ? 0.55 : 1), y); g.fill(); }
}
function f1buzz(c, ms) { if (K.G) K.G.buzz(c, ms); }
// 8.9.30 잔손질: 옛 그림책의 파도처럼 (짙은 테 · 푸른 몸 · 밝은 물결 줄 · 흰 물마루) 박자마다 다른 칼길을 긋는다.
//   ① 가로로 크게 감는 물결 ② 세로로 도는 물레방아 ③ 솟구쳐 감기는 소용돌이 (각성의 넷째는 땅에 긋는 큰 원과 떠오르는 해).
//   길잡이(a): n 맞은 박자 수 · at[] 그 시각 · tx ty 맞는 적의 자리(칸) · end 끝난 시각 · cancel 끊김
var TN = { w: { d: '#0a2a6a', m: '#2a8ae8', l: '#bfe6ff', g: '#3aa8ff' }, f: { d: '#5a0a06', m: '#ff5a1a', l: '#ffd05a', g: '#ff6a1a' } };
function tnBand(g, P, wf, col) {      // 길을 따라 굵기가 달라지는 띠 (wf(q) = 반 굵기)
  var n = P.length, i, L = [], R = [], dx, dy, d, w;
  for (i = 0; i < n; i++) { dx = P[Math.min(n - 1, i + 1)][0] - P[Math.max(0, i - 1)][0]; dy = P[Math.min(n - 1, i + 1)][1] - P[Math.max(0, i - 1)][1]; d = Math.sqrt(dx * dx + dy * dy) || 1; w = wf(i / (n - 1)); L.push([P[i][0] - dy / d * w, P[i][1] + dx / d * w]); R.push([P[i][0] + dy / d * w, P[i][1] - dx / d * w]); }
  g.fillStyle = col; g.beginPath(); for (i = 0; i < n; i++) g[i ? 'lineTo' : 'moveTo'](L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
// 물결 칼길 한 줄: 짙은 테, 몸, 밝은 물결 줄 둘, 머리 쪽의 흰 물마루 (불길이면 바깥으로 타는 불혀)
function tnRibbon(g, G, P, W, C, fire, t, al, lite) {
  var n = P.length, i, q, prof = function (k) { return function (q) { return (W * Math.pow(sin(PI * Math.min(1, q * 0.92 + 0.08)), 0.6) + (k > 0 ? 1.5 : 0)) * (k < 0 ? 0.32 : 1); }; };
  if (n < 3 || !(al > 0)) return;
  g.save(); g.globalAlpha *= al;
  tnBand(g, P, prof(1), C.d); tnBand(g, P, prof(0), C.m);
  g.lineCap = 'round'; g.strokeStyle = C.l; g.lineWidth = 0.9;
  [-0.5, 0.42].forEach(function (off) { g.beginPath(); for (i = 1; i < n - 1; i++) { var dx = P[i + 1][0] - P[i - 1][0], dy = P[i + 1][1] - P[i - 1][1], d = Math.sqrt(dx * dx + dy * dy) || 1, w = prof(0)(i / (n - 1)) * off; g[i > 1 ? 'lineTo' : 'moveTo'](P[i][0] - dy / d * w, P[i][1] + dx / d * w); } g.stroke(); });
  tnBand(g, P, prof(-1), '#ffffff');
  if (fire) { g.globalCompositeOperation = 'lighter'; for (i = 2; i < n - 1; i += lite ? 4 : 2) { q = i / (n - 1); f1lick(g, P[i][0], P[i][1] - 1, 3.4, (7 + 9 * hs(i, 3)) * sin(PI * q), t, i, C.m, C.l); } }
  else for (i = Math.max(1, Math.floor(n * 0.55)); i < n; i += lite ? 3 : 2) {      // 물마루: 흰 거품 알 (짙은 테가 있다)
    var dx2 = P[i][0] - P[i - 1][0], dy2 = P[i][1] - P[i - 1][1], d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 1, w2 = prof(0)(i / (n - 1)) + 1.5, r = 1.6 + 2 * hs(i, 5), fx = P[i][0] + dy2 / d2 * w2, fy = P[i][1] - dx2 / d2 * w2;
    ob(g, fx, fy, r + 0.9, r + 0.9, C.d); ob(g, fx, fy, r, r, '#ffffff'); ob(g, fx + 0.5, fy + 0.5, r * 0.45, r * 0.45, C.l); }
  g.restore();
  G.glow(g, P[n - 1][0], P[n - 1][1], W * 2.2, C.g, 0.7 * al);
}
// 바닥: 쓰는 이와 맞는 적 사이에 깔리는 물거울과 잔물결 (각성은 달아오른 땅). 끝나면 웅덩이에 물결이 잦아든다 (각성은 그을린 큰 원에 불이 남는다)
kind('tn_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var C = TN[p.fire ? 'f' : 'w'], el = f * p.dur, now = V.gclk, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 1) / 1), t = G.t(V, time), tx = a.tx * 16 + 8, ty = a.ty * 16 + 10, mx = (x + tx) / 2, my = (y + 2 + ty) / 2, k = G.out(el / 0.35), R = 36, i, q;
  g.save(); g.globalAlpha *= fade;
  G.soft(g, mx, my, R * 1.5 * k, p.fire ? '#1a0604' : '#061a3a', 0.5 * u01(el / 0.2), 0.6);
  G.glow(g, mx, my, R * 1.3 * k, C.g, (p.fire ? 0.3 : 0.22) * (0.8 + 0.2 * sin(t * 4)), 0.55);
  for (i = 0; i < 3; i++) { q = (el * 0.9 + i / 3) % 1; G.ring(g, i ? tx : x, (i ? ty : y + 2), 4 + R * 0.9 * q, p.fire ? C.l : C.l, (1 - q) * 0.5 * k, { w: 1.1, core: false }); }      // 잔물결 (각성은 열기의 고리)
  for (i = 0; i < Math.min(a.n, 4); i++) { q = (now - a.at[i]) / 0.5; if (q < 1) G.ring(g, tx, ty, 6 + 34 * G.out(q), '#ffffff', (1 - q) * 0.8, { w: 2 * (1 - q) + 0.5 }); }
  if (!V.lite) { if (p.fire) G.embers(g, mx, my + 8, R * 2, 40, t, 7, C.l, 10, k); else for (i = 0; i < 9; i++) { q = (t * 0.9 + hs(i, 2)) % 1; G.glow(g, mx + (hs(i, 3) - 0.5) * R * 2.2, my + (hs(i, 4) - 0.5) * R * 0.9, 1.5 + 1.5 * sin(PI * q), '#ffffff', 0.8 * sin(PI * q) * k); } }      // 물비늘
  if (end && p.fire) {      // 그을린 큰 원: 검은 홈에 불씨가 남아 잦아든다
    q = 1 - u01(ue / 2.2);
    g.save(); g.translate(tx, ty - 2); g.scale(1, 0.5); g.strokeStyle = '#1a0a08'; g.lineWidth = 4; g.globalAlpha = fade * 0.75; g.beginPath(); g.arc(0, 0, 30, 0, PI2); g.stroke();
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = C.m; g.lineWidth = 2.2; g.globalAlpha = fade * q; g.beginPath(); g.arc(0, 0, 30, 0, PI2); g.stroke(); g.strokeStyle = C.l; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 0, 30, 0, PI2); g.stroke(); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= q;
    for (i = 0; i < (V.lite ? 6 : 14); i++) { var an = i / 14 * PI2; f1lick(g, tx + cos(an) * 30, ty - 2 + sin(an) * 15, 3.6, (8 + 8 * hs(i, 6)) * (0.4 + 0.6 * q), t, i, C.m, C.l); }
    g.restore();
  }
  g.restore();
} });
// 칼길 한 번. cut: 0 가로로 감는 물결 · 1 세로 물레방아 · 2 솟구치는 소용돌이 · 3 땅에 긋는 큰 원
kind('tn_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = TN[p.fire ? 'f' : 'w'], t = G.t(V, time), tx = x + p.qx * 16, ty = y + p.qy * 16, d = p.dir, an0 = Math.atan2(ty - y, tx - x), D = Math.sqrt((tx - x) * (tx - x) + (ty - y) * (ty - y)), n = V.lite ? 16 : 28, i, P = [];
  var hq = G.out(u01(f / 0.42)), tq = G.out(u01((f - 0.3) / 0.62)) * 0.96, al = f < 0.6 ? 1 : (1 - f) / 0.4, W = p.cut > 1 ? 6.5 : 5.2;
  function pt(u) {
    var an, r;
    if (p.cut === 0) { an = an0 + d * (u - 0.5) * 2.7; r = D + 7; return [x + cos(an) * r, y - 8 + sin(an) * r * 0.66]; }
    if (p.cut === 1) { an = -PI / 2 - d * 0.5 + d * u * PI2 * 1.2; return [tx + cos(an) * 12 * (0.7 + 0.3 * u), ty - 15 + sin(an) * 20 * (0.7 + 0.3 * u)]; }
    if (p.cut === 2) { an = an0 + PI + d * u * PI2 * 1.7; r = 24 * (0.45 + 0.55 * u); return [tx + cos(an) * r, ty - 2 + sin(an) * r * 0.46 - u * 50]; }
    an = an0 + PI + d * u * PI2 * 1.06; return [tx + cos(an) * 30, ty - 2 + sin(an) * 15];
  }
  if (hq <= tq + 0.02) return;
  for (i = 0; i <= n; i++) P.push(pt(tq + (hq - tq) * i / n));
  tnRibbon(g, G, P, W, C, p.fire, t, al, V.lite);
  var h = P[n];
  if (f < 0.45) { G.flare(g, h[0], h[1], 11, p.fire ? C.l : '#ffffff', 1 - f / 0.45, t * 2); if (!V.lite) G.sparks(g, h[0], h[1], f / 0.45, 3 + p.cut, p.fire ? C.l : C.l, { n: 7, r: 20, up: 0.5, len: 6 }); }
  if (!p.fire && !V.calmN) for (i = 0; i < (V.lite ? 4 : 10); i++) { var q2 = pt(tq + (hq - tq) * hs(i, 3 + p.cut)), dr = u01(f * 1.8 - hs(i, 5)); g.save(); g.globalAlpha *= al * (1 - dr); ob(g, q2[0] + (hs(i, 7) - 0.5) * 14, q2[1] + 4 + dr * 16, 1.5, 2.4, '#ffffff'); ob(g, q2[0] + (hs(i, 7) - 0.5) * 14, q2[1] + 5 + dr * 16, 1, 1.5, C.l); g.restore(); }      // 떨어지는 물방울
} });
// 맞은 자리들 (한 조각이 모두 그린다): 물보라나 불티, 어긋난 칼금 하나씩
kind('tn_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, C = TN[p.fire ? 'f' : 'w'], P = p.pts, j; if (!G) return;
  for (j = 0; j < P.length; j++) { var px = x + P[j][0] * 16, py = y + P[j][1] * 16 - 9, an = p.i * 1.3 + j * 0.8, ca = cos(an) * 13, sa = sin(an) * 9;
    if (p.fire) { G.glow(g, px, py, 10 + 8 * f, C.m, (1 - f) * 0.8); if (!V.lite) G.sparks(g, px, py, f, j + 2, C.l, { n: 6, r: 18, up: 0.8, len: 6 }); } else G.splash(g, px, py + 8, 11, f, j + p.i, C.l, 0.9);
    if (f < 0.7) G.streak(g, px - ca, py - sa, px + ca, py + sa, 1.7, '#ffffff', 1 - f / 0.7); }
} });
// 끝내기. 기본: 솟는 물기둥과 큰 물보라, 흰 거품의 고리, 그 뒤에 내리는 빗줄기와 물안개. 각성: 떠오르는 해와 화면 위로 솟는 불기둥
kind('tn_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = TN[p.fire ? 'f' : 'w'], el = f * p.dur, t = G.t(V, time), lite = V.lite, i, q, k, al;
  if (el < 0.14) G.glow(g, x, y - 8, 60, '#ffffff', (1 - el / 0.14) * 0.7);
  if (el < 0.75) { q = el / 0.75; G.ring(g, x, y + 4, 10 + 64 * G.out(q), '#ffffff', (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) G.ring(g, x, y + 4, 8 + 48 * G.out((el - 0.08) / 0.67), C.g, (1 - q) * 0.8, { w: 2.2 }); }
  if (p.fire) {
    var top = Math.max(120, y + 4 - (V.cam.y - 20)), hh = top * G.back(el / 0.22) * (1 - 0.85 * u01((el - 0.75) / 0.5)), sy = y - 40 - 16 * G.out(el / 0.7), sr;
    al = 1 - u01((el - 0.8) / 0.45);
    if (al > 0) { G.pillar(g, x, y + 6, 24 * (0.96 + 0.06 * sin(t * 21)), hh, C.g, al); G.pillar(g, x, y + 6, 12, hh * 0.96, C.l, al * 0.9); }
    sr = 18 * G.back(el / 0.26) * (1 + 0.25 * u01((el - 0.7) / 0.6)); al = 1 - u01((el - 0.7) / 0.6);      // 해: 번짐 · 붉은 테 · 주황 몸 · 밝은 속, 둘레의 햇살
    if (al > 0) { G.glow(g, x, sy, sr * 2.6, C.g, 0.55 * al); G.lines(g, x, sy, sr * 1.15, sr * (1.7 + 0.25 * sin(t * 6)), 18, 9, C.l, 0.8 * al, 1);
      g.save(); g.globalAlpha *= al; ob(g, x, sy, sr + 1.6, sr + 1.6, C.d); ob(g, x, sy, sr, sr, C.m); ob(g, x, sy, sr * 0.78, sr * 0.78, '#ff8a2a'); ob(g, x - sr * 0.12, sy - sr * 0.12, sr * 0.52, sr * 0.52, C.l); g.restore(); G.glow(g, x, sy, sr * 0.8, '#ffffff', 0.6 * al); }
    if (!lite) { G.embers(g, x, y + 8, 70, 120, t * 2.4, 13, C.l, 16, Math.min(1, el * 6) * (1 - u01((el - 1) / 1))); if (el < 0.9) { G.sparks(g, x, y - 6, el / 0.9, 6, C.l, { n: 16, r: 50, up: 1, len: 9 }); G.debris(g, x, y + 4, el / 0.9, 9, '#5a2a1a', { n: 8, r: 36, h: 24, s: 2.6 }); } }
    q = u01((el - 0.5) / (p.dur - 0.5)); if (q > 0) f1dust(g, x, y - 6, q, 41, 0.5 * (1 - Math.pow(q, 2)), 1, ['#3a2a2a', '#6a5650', '#a4928a']);
    return;
  }
  al = 1 - u01((el - 0.35) / 0.35); k = G.back(el / 0.2);      // 물기둥
  if (al > 0) { G.pillar(g, x, y + 6, 18, 86 * k, C.g, al); G.pillar(g, x, y + 6, 8, 76 * k, '#ffffff', al * 0.8); }
  if (el < 0.9) { G.splash(g, x, y + 4, 34, el / 0.9, 4, C.l, 1); q = G.out(el / 0.6);      // 흰 거품의 고리 (짙은 테)
    g.save(); g.globalAlpha *= 1 - u01((el - 0.45) / 0.45); for (i = 0; i < (lite ? 8 : 16); i++) { var an = i / 16 * PI2 + hs(i, 2), r = (12 + 34 * q) * (0.9 + 0.2 * hs(i, 3)), br = 2.2 + 2.4 * hs(i, 4), fx = x + cos(an) * r, fy = y + 4 + sin(an) * r * 0.5 - 12 * sin(PI * Math.min(1, el / 0.6)) * hs(i, 5); ob(g, fx, fy, br + 0.9, br + 0.9, C.d); ob(g, fx, fy, br, br, '#ffffff'); } g.restore(); }
  al = Math.min(1, el * 5) * (1 - u01((el - 1.1) / 0.8));      // 빗줄기: 솟았던 물이 비가 되어 내린다
  if (al > 0 && !V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = C.l; g.lineWidth = 1; g.lineCap = 'round'; g.beginPath();
    for (i = 0; i < (lite ? 10 : 24); i++) { q = (t * 1.9 + hs(i, 6)) % 1; var rx = x + (hs(i, 7) - 0.5) * 96, ry = y - 70 + q * 78; g.moveTo(rx, ry); g.lineTo(rx - 1.5, ry + 7); }
    g.globalAlpha *= al * 0.7; g.stroke(); g.restore(); }
  q = u01(el / p.dur); for (i = 0; i < (lite ? 2 : 5); i++) G.soft(g, x + (hs(i, 8) - 0.5) * 60 + sin(t * 0.7 + i) * 4, y + 2 - 6 * q - 8 * hs(i, 9), 16 + 10 * q, '#e8f6ff', 0.32 * sin(PI * Math.min(1, q * 1.15)));      // 물안개
} });
[false, true].forEach(function (big) {
  K.reg('tanjiro', big, { motion: big ? '불길 칼로 둘레를 감아 돌고 큰 원 긋기' : '몸을 비틀어 물결 칼로 감아 돌기',
    cast: function (c) {
      var B = start(c, big ? '#ff6a1a' : '#3aa8ff', 'back'), T = B[B.length - 1], a = c.tna = { n: 0, at: [], tx: c.cx, ty: c.cy }, s = c.cx < c.ux - 0.05 ? -1 : 1;
      c.dim(T + 1.4).sfx('charge');
      c.fx('tn_pool', { x: c.ux, y: c.uy, a: a, fire: big, dur: T + (big ? 2.8 : 2.4) });
      if (c.u && !c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: s, T: '후우…', c: big ? ['#3a0a06', '#fff0d0'] : ['#0a2a5a', '#f0faff'], dur: Math.max(0.55, B[0] + 0.3) });
      c.ring(c.ux, c.uy + 0.3, 30, big ? '#ffd05a' : '#bfe6ff', { dur: 0.4, inv: true });
      c.light(c.ux, c.uy, 28, big ? '#ff6a1a' : '#3aa8ff', 0.5, 0.3); f1buzz(c, 16);
    },
    beat: function (c, i, L) {
      var a = c.tna || (c.tna = { n: 0, at: [], tx: c.cx, ty: c.cy }), id = c.ids && c.ids[0], q = id != null && c.pos(id) || [a.tx, a.ty], now = c.V.gclk, pts = [], x = c.ux, y = c.uy, C = TN[big ? 'f' : 'w'];
      a.n = i + 1; a.at[i] = now; a.tx = q[0]; a.ty = q[1];
      if (L) { a.end = now; c.fx('tn_fin', { x: q[0], y: q[1], fire: big, dur: big ? 2.3 : 2 }); }      // 끝내기의 큰 조각을 먼저
      c.fx('tn_cut', { x: x, y: y, qx: q[0] - x, qy: q[1] - y, cut: L ? (big ? 3 : 2) : i % 3, dir: i % 2 ? -1 : 1, fire: big, dur: L ? 0.8 : 0.55 });
      c.hits(function (tx, ty) { pts.push([tx - x, ty - y]); }, 6);
      if (pts.length) c.fx('tn_nick', { x: x, y: y, pts: pts, i: i, fire: big, dur: 0.45 });
      c.sfx(big ? 'fire' : 'water').sfx('slash').light(q[0], q[1], 30, C.g, 0.55, 0.25);
      if (!c.calm) c.pose('spin', 0.22, 3);
      if (!L) { c.shake(0.13).stop(0.025); f1buzz(c, 24); return; }
      c.shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash('#ffffff', big ? 0.1 : 0.07).boom('quakeHit').sfx('slam');
      if (big) c.wash('#ff4a1c', 0.1, 0.9);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, big ? ['#ffe08a', '#ff6a1a'] : ['#e8f8ff', '#3aa8ff'], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.45 }); }, 6);
      f1buzz(c, big ? [80, 40, 150, 40, 100] : [70, 40, 130]);
      if (big && !c.calm) [0.25, 0.5].forEach(function (t, j) { c.at(t, function (c2) { if (!a.cancel) c2.shake(0.2 - 0.06 * j); }); });
    },
    cancel: function (c) { if (c.tna) c.tna.cancel = true; } });
});
// ───────── 존 스노우 · 눈보라에 솟은 얼음 능선을 한칼에 가른다 ─────────
// 칸마다 갈라진 빙판. 얼음 아래로 물결이 지나가고, 실제 자리가 걷히면 눈발도 멎는다.
kind('jon_field', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var z = V.skZone[p.zid]; if (!z) return;
  var a = env(f, 0.023, 0.055), glow = V.calmN ? 0 : z.pulse, i, t;
  g.save();
  for (i = 0; i < p.tiles.length; i++) {
    t = p.tiles[i]; g.save(); g.translate(t[0] * 16 + 8, t[1] * 16 + 8); g.scale(i % 2 ? 1 : -1, 1);
    g.globalAlpha = a * 0.74; g.fillStyle = p.big ? '#15437a' : '#286897'; g.fillRect(-7, -7, 14, 14);
    g.globalAlpha = a * (0.8 + glow * 0.2);
    poly(g, [[-7,-7],[7,-7],[6,-3],[0,0],[-2,4],[-7,6]], p.big ? '#54d9ef' : '#acf0ff');
    poly(g, [[-6,7],[-1,4],[1,1],[7,-2],[7,6]], '#73b3e8');
    g.fillStyle = '#f1ffff'; g.fillRect(-7,-7,10,1); g.fillRect(3,-6,3,1);
    if (!p.lean) {
      poly(g, [[-7,6],[-2,3],[0,0],[6,-3],[1,1],[-1,4],[2,7],[-2,5]], '#e6fcff');
      g.fillRect(-4,-4,3,1); g.fillRect(-5,-3,1,1); g.fillRect(4,4,1,1);
    }
    g.restore();
  }
  g.restore();
} });
kind('jon_snow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.zid != null && !V.skZone[p.zid]) return;
  var calm = V.calmN, t = calm ? 0.4 : p.t, a = env(f, 0.06, 0.14);
  var n = p.zid != null ? 15 : p.big ? 48 : 32, i, q, sx, sy;
  if (calm || p.lean) n = Math.ceil(n * 0.45);
  g.save(); g.translate(x, y);
  // 처음 휘몰아친 바람을 따라 눈이 땅까지 쓸려 내려간다.
  if (p.zid == null && !calm && t < 0.58) {
    for (i = 0; i < (p.lean ? 1 : 3); i++) {
      q = u01((t - i * 0.06) / 0.46);
      g.save(); g.translate(23 - q * 50, -38 + q * 55 - 7 * i); g.rotate(-0.31);
      g.globalAlpha = sin(q * PI) * 0.74;
      g.beginPath(); g.moveTo(-48,-10); g.quadraticCurveTo(-22,11,48,-7);
      g.quadraticCurveTo(-34,19,-48,-10); g.fillStyle = i % 2 ? '#7adfff' : '#edffff'; g.fill();
      g.restore();
    }
  }
  // 비스듬한 진눈깨비 사이에서 가까운 눈송이의 결정을 보인다.
  for (i = 0; i < n; i++) {
    q = (hs(i,3) + t * (p.zid != null ? 0.71 : 1.19)) % 1;
    sx = Math.round(78 * (hs(i,5) - 0.5) + (0.5 - q) * 32 + sin(q * 7 + i) * 4);
    sy = Math.round(q * 92 - 62 + hs(i,8) * 12);
    g.globalAlpha = a * sin(PI * q) * (i % 5 ? 0.8 : 1);
    if (!(i % 7)) {
      g.fillStyle = '#60cfff'; g.fillRect(sx-2,sy-2,5,5);
      g.fillStyle = '#fff'; g.fillRect(sx-2,sy,5,1); g.fillRect(sx,sy-4,1,9);
      for (var d = -1; d <= 1; d += 2) {
        g.fillRect(sx-3,sy+d,2,1); g.fillRect(sx+2,sy+d,2,1);
        g.fillRect(sx-1,sy+d*2,3,1); g.fillRect(sx-3,sy+d*2,1,1); g.fillRect(sx+3,sy+d*2,1,1);
      }
    } else {
      g.fillStyle = i % 3 ? '#fff' : '#a2ecff'; g.fillRect(sx,sy,2,2);
      if (!calm && p.zid == null) g.fillRect(sx+1,sy-2,1,2);
    }
  }
  g.restore();
} });
// 눈바람이 흰 늑대 모양으로 말려 달린다. 한 걸음마다 뒷발은 차고 앞발은 접는다.
kind('jon_wolf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, q = calm ? 0.5 : f, a = env(f, 0.08, 0.11), u = q * PI2, stride = sin(u * 4);
  var i, t, d = cos(u) >= 0 ? 1 : -1;
  g.save(); g.translate(x, y);
  if (!p.lean && !calm) for (i = 0; i < 12; i++) {
    t = i * PI / 6; if (u < t || u > t + 2.5) continue;
    g.save(); g.translate(35 * sin(t), 5 - 27 * cos(t)); g.rotate(t + PI / 2);
    g.globalAlpha = a * (1 - (u - t) / 2.5); g.fillStyle = '#b3f9ff';
    g.fillRect(-2,0,4,2); g.fillRect(-1,-3,2,2); g.fillRect(-3,-2,1,2); g.fillRect(2,-2,1,2); g.restore();
  }
  g.translate(Math.round(sin(u) * 35), Math.round(-27 * cos(u) - 5 - stride * 2)); g.scale(d, 1);
  g.globalAlpha = a; g.lineJoin = 'bevel';
  poly(g, [[-10,-3],[-19,-7-stride*3],[-26,-5],[-22,-4],[-28,-1],[-18,-1],[-10,2],
    [-15-stride*4,6],[-19-stride*4,7],[-12-stride*4,8],[-5,3],[3,4],[13+stride*4,8],[17+stride*4,7],[12+stride*4,5],[9,2],
    [14,-2],[19,-3],[21,-6],[15,-7],[13,-10],[13,-14],[9,-10],[5,-14],[6,-10],[-3,-8],[0,-6]], '#f8ffff');
  g.strokeStyle = '#123056'; g.lineWidth = 1.3; g.stroke();
  poly(g, [[15,-5],[9,-3],[4,2],[-6,1],[-13,6],[-8,0],[-20,-3],[-7,-2],[2,-4],[-2,-1]], '#75c7eb');
  poly(g, [[8,-7],[-4,-3],[0,-6],[-15,-5],[-5,-8]], '#d1fcff');
  g.restore();
} });
// 양옆에서 안으로 얼음이 자란다. 칼이 닿으면 능선이 들려 양쪽으로 갈라진다.
kind('jon_ridge', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, hit = p.t - p.beat, n = p.lean || calm ? 3 : p.big ? 7 : 5;
  var i, d, q, rise, split, h, w;
  g.save(); g.translate(x, y); g.lineJoin = 'bevel';
  for (d = -1; d <= 1; d += 2) for (i = 0; i < n; i++) {
    q = i / (n - 1);
    rise = calm ? 1 : out((p.t - q * 0.25) / 0.28);
    split = calm ? 0 : out(hit / 0.5);
    w = p.lean ? 6 : 5;
    h = (i % 2 ? 15 : 24) * rise * (p.big ? 1.31 : 1) * (1 - 0.34 * q + 0.25 * hs(i,d));
    if (h < 1) continue;
    g.save(); g.globalAlpha = env(f, 0.1, 0.33) * (calm ? 0.7 : 1);
    g.translate(d * (35 - q * 29 + 11 * split), 6 - q * 25 - 10 * split);
    g.scale(d,1); g.rotate(0.76 - q * 0.58 + split * 0.44);
    poly(g, [[-w,1],[-w,-h*0.62],[0,-h],[w,-h*0.72],[w,0],[0,4]], '#1b4988');
    g.strokeStyle = '#0b1b42'; g.lineWidth = 1; g.stroke();
    poly(g, [[-w,1],[-w,-h*0.62],[0,-h],[2,-h*0.55],[0,4]], p.big ? '#17bfdc' : '#64b5f9');
    poly(g, [[-w,-h*0.62],[0,-h],[w,-h*0.72],[2,-h*0.55]], '#e4ffff');
    poly(g, [[-w,1],[-w,-h*0.62],[-2,-h*0.58]], '#adffff');
    if (!p.lean) {
      poly(g, [[-w,-h*0.38],[1,-h*0.25],[w,-h*0.44],[1,-h*0.17]], '#83efff');
      g.fillStyle = '#fff'; g.fillRect(-2,-h*0.55,1,3); g.fillRect(2,-h*0.75,1,2);
    }
    g.restore();
  }
  g.restore();
} });
kind('jon_cleave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, a = Math.min(1, (1 - f) / 0.67), go = calm ? 0.7 : out(f), i, q, n = p.lean ? 6 : 22;
  g.save(); g.translate(x,y); g.scale(p.dir,1);
  for (i = 0; i < (p.big ? 2 : 1); i++) {
    g.save(); g.rotate(i ? 0.56 : -0.48); g.scale(0.75 + go * 0.34, i ? -1 : 1);
    g.translate(0, (p.big ? -7 : -2) + go * 18);
    g.globalAlpha = a * (calm ? 0.46 : 0.94);
    g.beginPath(); g.moveTo(-55,-15); g.quadraticCurveTo(2,30,55,-18);
    g.quadraticCurveTo(12,13,-55,-15); g.fillStyle = '#46defd'; g.fill();
    g.strokeStyle = '#0c234c'; g.lineWidth = 1; g.stroke();
    g.beginPath(); g.moveTo(-55,-15); g.quadraticCurveTo(2,30,55,-18);
    g.quadraticCurveTo(5,20,-55,-15); g.fillStyle = '#fff'; g.fill(); g.restore();
  }
  if (!calm) for (i = 0; i < n; i++) {
    q = PI2 * i / n;
    g.save(); g.globalAlpha = a;
    g.rotate(q); g.translate((22 + 29 * go) * (0.7 + hs(i,6) * 0.33), 0);
    poly(g, [[-6,0],[2,-2],[5,0],[1,1]], '#73daff'); poly(g, [[-3,0],[2,-2],[5,0]], '#fff'); g.restore();
  }
  g.restore();
} });
// 둘째 마당 다듬기: 발밑에서 서리가 번지며 찬 김이 깔리고 (jon_frost), 끝 박자에 맞은 자리마다 얼음이 깨져 빛나고 찬 안개가 천천히 걷힌다 (jon_break). 붓은 K.G
// 둘째 마당 다시 그리기: 끝 박자의 타격과 여운을 얼음의 것으로 (깨져 튀는 얼음 조각이 빙판 위에 남고, 찬 안개가 낮게 깔린다). 눈보라 · 늑대 · 능선 · 칼날은 그대로다
kind('jon_frost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 0.6), R = 46 * (V.calmN ? 1 : out(el / 0.4)), low = V.calmN || p.lean || V.fxK < 1, i, an;
  if (!(a > 0)) return;
  G.soft(g, x, y + 5, R * 1.25, '#0c1a30', a * 0.5, 0.6); G.glow(g, x, y + 4, R, '#8ac8ff', a * 0.25, 0.6);
  G.ring(g, x, y + 5, R, '#cfe8ff', a * 0.7, { w: 1.8, sq: 0.6 });
  if (!low) { G.crack(g, x, y + 1, R * 0.9, 11, a * 0.5, '#cfe8ff'); for (i = 0; i < 6; i++) { an = i / 6 * PI2 + time * 0.2; G.soft(g, x + cos(an) * R * 0.7, y + 5 + sin(an) * R * 0.42, 14, '#eaf6ff', a * 0.22, 0.6); } }      // 깔리는 찬 김
} });
function jonShard(g, x, y, s, rot, a, k) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, [[-s, s * 0.3], [-s * 0.3, -s], [s, -s * 0.2], [s * 0.4, s * 0.9]], '#0b1b42'); poly(g, [[-s * 0.8, s * 0.24], [-s * 0.26, -s * 0.8], [s * 0.8, -s * 0.16], [s * 0.3, s * 0.7]], k % 2 ? '#64b5f9' : '#9adcff'); poly(g, [[-s * 0.8, s * 0.24], [-s * 0.26, -s * 0.8], [s * 0.1, -s * 0.2]], '#e4ffff'); }); }      // 깨진 얼음 조각: 어두운 테, 푸른 몸, 밝은 면
kind('jon_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝 박자: 얼어붙은 자리마다 얼음이 깨져 조각이 튀고 빙판 위를 미끄러진다. 찬 안개가 낮게 깔렸다 걷힌다 (흰 덩어리 타격은 쓰지 않는다)
  var G = K.G, el = f * p.dur, low = V.calmN || p.lean || V.fxK < 1, q = u01(el / 0.55), i, an, tail = 1 - u01((el - (p.dur - 0.6)) / 0.6);
  G.ring(g, x, y + 4, 10 + (p.big ? 62 : 50) * out(q), '#cfe8ff', (1 - q) * 0.9, { w: 3.4 * (1 - q) + 0.8, sq: 0.6 });
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.55), n = low ? 3 : 6;
    if (h < 0.7 && !V.calmN) G.ring(g, b[0], b[1] + 4, 4 + 12 * out(h / 0.7), '#9adcff', (1 - h / 0.7) * 0.9, { w: 1.8, sq: 0.55 });
    for (i = 0; i < n; i++) { an = i / n * PI2 + hs(i, k + 2); var d = (8 + 12 * hs(i, 4)) * out(h), hh = 12 * sin(PI * Math.min(1, h * 1.3)) * (1 - h), slide = h >= 1 ? 3 * out(u01((el - 0.55) / 0.5)) : 0;
      jonShard(g, b[0] + cos(an) * (d + slide), b[1] + 4 + sin(an) * (d + slide) * 0.55 - hh - (1 - h) * 6, 2.4 + 2 * hs(i, 6), h < 1 ? h * (6 + 5 * hs(i, 7)) * (i % 2 ? 1 : -1) : hs(i, 8) * 3, tail * (h < 1 ? 1 : 0.85), i); } });
  q = u01((el - 0.15) / (p.dur - 0.15)); if (q > 0 && !V.calmN) for (i = 0; i < (low ? 3 : 7); i++) { an = i / 7 * PI2 + 0.5; G.puff(g, x + cos(an) * (22 + 14 * hs(i, 3)), y + 6 + sin(an) * 17, q, i * 3 + 1, '#eaf6ff', 0.45, { n: 3, r: 15, s: 9, rise: 5 }); }      // 낮게 깔리는 찬 안개
  if (!low && q < 0.8) G.drift(g, x, y + 12, 100, 70, time * 0.7, 8, ['#ffffff', '#cfe8ff'], 14, 1 - q / 0.8, { s: 1.8, fall: 0.5, sway: 5, round: 1 });
} });
[false, true].forEach(function (big) {
  K.reg('jonsnow', big, { motion: big ? '눈보라 땅에 흰 늑대를 달리게 하기' : '눈보라를 불러 땅을 얼리기',
    cast: function (c) {
      var B = start(c, '#cfe8ff', 'rise'); c.sfx('frost');
      c.flurry = c.fx('jon_snow', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: B[B.length - 1] + 0.22 });
      c.jonF = c.fx('jon_frost', { x: c.ux, y: c.uy, lean: c.lite, dur: B[B.length - 1] + 1.4 }); K.G.buzz(c, 14);
      if (big) c.at(B[1] - 0.45, function () {
        if (c.snowStopped) return;
        c.wolf = c.fx('jon_wolf', { x: c.ux, y: c.uy, lean: c.lite, dur: 0.9 }); c.sfx('shout');
      });
    },
    cancel: function (c) {
      // 시전 때 예약한 눈바람만 거둔다. 이미 깔린 눈밭은 땅의 남은 시간을 따른다.
      c.snowStopped = true;
      if (c.flurry) c.flurry.t = c.flurry.dur;
      if (c.wolf) c.wolf.t = c.wolf.dur;
      if (c.ridge) c.ridge.t = c.ridge.dur;
      if (c.jonF) c.jonF.dur = 0;
    },
    beat: function (c, i, L) {
      var B = c.S.beats, gap = B[B.length - 1] - B[0];
      if (!i) c.ridge = c.fx('jon_ridge', { x: c.ux, y: c.uy, big: big, lean: c.lite, beat: gap, dur: gap + 0.48 });
      if (L) c.fx('jon_cleave', { x: c.ux, y: c.uy, big: big, lean: c.lite, dir: face(c), dur: 0.51 });
      var pts = [];
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#9adcff', '#cfe8ff', '#8ab8e8'], c.lite ? 2 : 3, { spd: 40, up: 20, life: 0.5 }); }, 8);
      if (L) { c.fx('jon_break', { x: c.ux, y: c.uy, pts: pts, big: big, lean: c.lite, dur: 2.2 }); c.boom('quakeHit').flash('#9adcff', 0.04); }
      K.G.buzz(c, L ? [80, 40, 150] : 24);
      c.sfx(L ? 'iceBreak' : 'frost'); if (L) c.shake(big ? 0.4 : 0.3).stop(0.07); else c.shake(0.1);
    },
    zone: function (c, e) {
      c.fx('jon_field', { x: c.ux, y: c.uy, tiles: e.tiles, zid: e.zid, big: big, lean: c.lite, dur: e.dur });
      c.fx('jon_snow', { x: c.ux, y: c.uy, zid: e.zid, lean: c.lite, dur: e.dur });
    } });
});

// ───────── 대너리스 · 긴 목을 드리운 용과 줄을 삼키는 불 ─────────
//   큰 날개 그림자가 땅을 훑고 지나간다 (dn_shadow) → 화면 밖에서 비늘 덮인 긴 목이 휘어 내려와 입을 벌리고, 목을 타고 불빛이 올라온다 (dn_head)
//   → 불길이 덩이덩이 부풀며 줄 끝까지 몰아친다 (dn_breath: 흰 불 · 노란 불 · 붉은 불 · 검은 연기로 식는다). 각성은 초록 용과 흰 용이 함께 세 갈래로 뿜어 끝에서 불기둥으로 합쳐진다
//   → 땅이 유리처럼 녹아 붉게 갈라지고 불길이 줄지어 타다 잦아들며 재가 날린다 (dn_scorch, 이 영웅만의 여운)
var DNC = [['#1e0504', '#5e100c', '#a8241a', '#ef6a3c', '#ffd08a'], ['#061408', '#14401e', '#2f7a38', '#7ac85a', '#e4f0a0'], ['#241a10', '#8a6a44', '#d8c098', '#fff4dc', '#ffe08a']];
function dnSkull(k) {      // 용의 위쪽 머리 (100 × 66, 오른쪽을 본다, 목은 왼쪽 30,38 에 닿는다)
  return K.F4.bake('dn_skull' + k, 104, 66, 4, function (q) { var F = K.F4, C = DNC[k], i, j; function horn(a, b, c, w) { q.beginPath(); q.moveTo(a[0], a[1] - w); q.quadraticCurveTo(b[0], b[1] - w, c[0], c[1]); q.quadraticCurveTo(b[0], b[1] + w, a[0], a[1] + w); q.closePath(); q.lineWidth = 2.2; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, c[0], c[1], a[0], a[1], [0, '#f6e6c4', 0.4, '#a8865a', 1, '#3a2416']); q.fill(); }
    horn([36, 24], [20, 20], [3, 2], 4); horn([32, 31], [16, 32], [1, 20], 3.4); horn([33, 40], [20, 45], [8, 40], 2.6);
    q.beginPath(); q.moveTo(20, 30); q.bezierCurveTo(28, 19, 40, 14, 50, 15); q.bezierCurveTo(56, 11, 62, 13, 66, 18); q.bezierCurveTo(78, 20, 90, 24, 98, 30); q.bezierCurveTo(103, 34, 102, 41, 97, 42); q.lineTo(56, 42); q.bezierCurveTo(50, 47, 40, 52, 22, 54); q.closePath(); q.lineWidth = 2.8; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, 0, 14, 0, 52, [0, C[3], 0.2, C[2], 0.55, C[1], 1, C[0]]); q.fill(); q.save(); q.clip();
    for (j = 0; j < 6; j++) for (i = 0; i < 14; i++) { var x = 18 + i * 6 + (j % 2) * 3, y = 17 + j * 6; q.strokeStyle = C[0]; q.globalAlpha = 0.5; q.lineWidth = 0.8; q.beginPath(); q.arc(x, y, 3.3, 0.2, PI - 0.2); q.stroke(); q.strokeStyle = C[3]; q.globalAlpha = 0.28; q.beginPath(); q.arc(x, y - 0.9, 3, 0.4, PI - 0.4); q.stroke(); } q.globalAlpha = 1; q.fillStyle = 'rgba(0,0,0,.35)'; q.beginPath(); q.moveTo(44, 30); q.quadraticCurveTo(64, 34, 98, 38); q.lineTo(98, 46); q.lineTo(30, 56); q.fill(); q.restore();
    q.fillStyle = C[0]; q.beginPath(); q.moveTo(48, 22); q.quadraticCurveTo(58, 18, 68, 25); q.quadraticCurveTo(60, 31, 50, 29); q.fill(); q.fillStyle = C[4]; q.beginPath(); q.ellipse(59, 25.6, 5.2, 2.7, 0.25, 0, PI2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(58, 24.9, 2, 1, 0.25, 0, PI2); q.fill(); q.fillStyle = '#120202'; q.beginPath(); q.ellipse(60, 25.6, 0.9, 2.5, 0.1, 0, PI2); q.fill(); q.strokeStyle = C[3]; q.lineWidth = 1.5; q.beginPath(); q.moveTo(46, 21); q.quadraticCurveTo(57, 15.6, 69, 23.6); q.stroke();
    q.fillStyle = C[0]; q.beginPath(); q.ellipse(93, 31, 2.6, 1.5, 0.5, 0, PI2); q.fill(); [62, 70, 78].forEach(function (x2, n) { q.fillStyle = C[0]; F.path(q, [[x2 - 3, 19 + n * 1.6], [x2 - 1.5, 13 + n * 2.2], [x2 + 3, 20.5 + n * 1.6]]); q.fill(); }); for (i = 0; i < 9; i++) { var tx = 58 + i * 4.5, tl = i === 7 ? 9 : 5 + (i % 2) * 2; q.fillStyle = '#4a2c14'; F.path(q, [[tx - 2, 41], [tx + 2, 41], [tx + 0.2, 42 + tl]]); q.fill(); q.fillStyle = '#fff6dc'; F.path(q, [[tx - 1.4, 41], [tx + 1.4, 41], [tx, 41 + tl - 1]]); q.fill(); } });
}
function dnJaw(k) { return K.F4.bake('dn_jaw' + k, 74, 30, 4, function (q) { var F = K.F4, C = DNC[k], i; q.beginPath(); q.moveTo(2, 4); q.lineTo(68, 9); q.bezierCurveTo(74, 12, 72, 18, 66, 18); q.bezierCurveTo(44, 21, 24, 26, 4, 22); q.closePath(); q.lineWidth = 2.6; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, 0, 4, 0, 26, [0, C[1], 0.4, C[2], 1, C[0]]); q.fill(); q.fillStyle = '#7a1420'; q.beginPath(); q.moveTo(6, 5.4); q.lineTo(64, 10); q.quadraticCurveTo(40, 14, 6, 12); q.fill(); for (i = 0; i < 8; i++) { var x = 26 + i * 5.2, l = i === 7 ? 8 : 4.5 + (i % 2) * 1.6; q.fillStyle = '#4a2c14'; F.path(q, [[x - 2, 8 + i * 0.3], [x + 2, 8.3 + i * 0.3], [x, 7 - l]]); q.fill(); q.fillStyle = '#fff6dc'; F.path(q, [[x - 1.4, 8 + i * 0.3], [x + 1.4, 8.3 + i * 0.3], [x, 8 - l]]); q.fill(); } for (i = 0; i < 4; i++) { q.fillStyle = C[0]; F.path(q, [[12 + i * 9, 22 - i * 0.6], [18 + i * 9, 21 - i * 0.6], [11 + i * 9, 28 - i]]); q.fill(); } }); }
function dnPuff(k) {      // 불덩이 네 단계: 흰 불 · 노란 불 · 붉은 불 · 연기 (가장자리가 뭉게뭉게)
  return K.F4.bake('dn_puff' + k, 64, 64, 2, function (q) { var F = K.F4, C = [['#ffffff', '#fff6c0', '#ffd24a'], ['#ffe67a', '#ffab24', '#ff6a10'], ['#ff7a1c', '#d8300c', '#7a0e06'], ['#4a3a36', '#2a201e', '#140e0e']][k], i, an, d, r, x, y; for (i = 0; i < 17; i++) { an = i * 2.4; d = 15 * Math.sqrt(hs(i, 3)); r = 9 + 8 * hs(i, 5); x = 32 + cos(an) * d; y = 32 + sin(an) * d; q.fillStyle = F.rg(q, x - r * 0.25, y - r * 0.3, 0, r, [0, C[0], 0.45, C[1], 0.8, C[2], 1, 'rgba(0,0,0,0)']); q.globalAlpha = 0.85; q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); } q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F.rg(q, 32, 32, 12, 31, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 64, 64); });
}
function dnFire(g, x, y, r, q, rot) {      // 나이 q 의 불덩이 하나
  var F = K.F4, k = q * 3.2, i = Math.min(3, Math.floor(k)), u = k - i, a = q > 0.8 ? (1 - q) / 0.2 : 1; F.put(g, dnPuff(i), x, y, r / 24, r / 24, rot, a * (i === 3 ? 0.55 : 1)); if (i < 3) F.put(g, dnPuff(i + 1), x, y, r / 24, r / 24, rot + 0.5, a * u * (i === 2 ? 0.55 : 1)); }
kind('dn_shadow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅을 훑고 지나가는 용의 그림자
  var F = K.F4, a = env(f, 0.15, 0.25), c = F.bake('dn_shade', 220, 120, 1, function (q) { q.fillStyle = '#0c0404'; q.beginPath(); q.moveTo(216, 60); q.quadraticCurveTo(196, 50, 172, 54); q.quadraticCurveTo(160, 30, 118, 4); q.quadraticCurveTo(122, 24, 112, 30); q.quadraticCurveTo(100, 18, 80, 14); q.quadraticCurveTo(88, 34, 92, 52); q.quadraticCurveTo(46, 54, 2, 46); q.lineTo(14, 60); q.lineTo(2, 74); q.quadraticCurveTo(46, 66, 92, 68); q.quadraticCurveTo(88, 86, 80, 106); q.quadraticCurveTo(100, 102, 112, 90); q.quadraticCurveTo(122, 96, 118, 116); q.quadraticCurveTo(160, 90, 172, 66); q.quadraticCurveTo(196, 70, 216, 60); q.fill(); }), s = p.big ? 1.15 : 1; g.save(); g.translate(x + cos(p.a) * (-150 + 320 * f), y + sin(p.a) * (-110 + 240 * f) + 4); g.scale(s, s * 0.62); g.rotate(p.a); g.scale(1, 1 - 0.16 * sin(f * 12)); F.put(g, c, 0, 0, 1, 1, 0, a * 0.62); g.restore(); } });
kind('dn_head', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, D = DNC[p.col], ca = cos(p.a), sa = sin(p.a), sd = ca < -0.01 ? -1 : 1, inn = V.calmN ? 1 : G.back(u01(el / 0.36)), go = u01((p.dur - el) / 0.35), k = inn * (1 - (1 - go) * (1 - go)), t = V.calmN ? 0 : time, on = el >= p.hit && el < p.hit + p.blow, jaw = el < p.hit ? u01((el - p.hit + 0.3) / 0.25) : on ? 1 : 1 - u01((el - p.hit - p.blow) / 0.2), s = p.s, i, j; if (k <= 0) return;
  // 머리가 닿는 자리 (쓰는 이 앞쪽 위), 목은 뒤쪽 위 화면 밖에서 휘어 온다
  var hx = x + ca * (4 + p.ox) - sa * p.oy * 0.6, hy = y - 25 + sa * 12 + ca * sd * p.oy - 4, bx = x - sd * (92 + 8 * p.col), by = y - 118 - p.oy * 0.3; hx = bx + (hx - bx) * k; hy = by + (hy - by) * k + sin(t * 2.3 + p.col) * 1.6 + (on ? sin(el * 50) * 1.2 : 0); var rot = p.a * (sd > 0 ? 1 : 1) + (sd < 0 ? PI : 0), nx = hx - cos(p.a) * 24 * s, ny = hy - sin(p.a) * 24 * s + 1, c1 = [bx + sd * 62, by - 14], c2 = [nx - cos(p.a) * 46 * s - 4 * sd, ny - 30 * s - sin(p.a) * 30], N = [], n = 22, u, w;
  for (i = 0; i <= n; i++) { u = i / n; var m = 1 - u; N.push([m * m * m * bx + 3 * m * m * u * c1[0] + 3 * m * u * u * c2[0] + u * u * u * nx, m * m * m * by + 3 * m * m * u * c1[1] + 3 * m * u * u * c2[1] + u * u * u * ny, (17 - 7 * u) * s]); }
  g.save(); g.lineCap = g.lineJoin = 'round'; for (i = 0; i <= n; i += 1) { var A = N[Math.max(0, i - 1)], B = N[Math.min(n, i + 1)], an = Math.atan2(B[1] - A[1], B[0] - A[0]) - PI / 2 * sd; w = N[i][2]; if (i % 2 === 0) { g.fillStyle = D[0]; var q0 = [N[i][0] + cos(an) * w * 0.8, N[i][1] + sin(an) * w * 0.8], tl = [N[i][0] + cos(an - 0.5 * sd) * w * 1.75, N[i][1] + sin(an - 0.5 * sd) * w * 1.75]; F.path(g, [[q0[0] - 4 * s, q0[1]], tl, [q0[0] + 4 * s, q0[1] + 2]]); g.fill(); } }
  [[D[0], 1.16, 0], [D[1], 1, 0], [D[2], 0.66, -0.2], [D[3], 0.24, -0.42]].forEach(function (C) { for (i = 0; i < n; i++) { g.strokeStyle = C[0]; g.lineWidth = N[i][2] * 2 * C[1]; g.beginPath(); g.moveTo(N[i][0], N[i][1] + N[i][2] * C[2]); g.lineTo(N[i + 1][0], N[i + 1][1] + N[i + 1][2] * C[2]); g.stroke(); } });
  g.strokeStyle = D[0]; g.globalAlpha *= 0.5; g.lineWidth = 1; for (i = 1; i < n; i++) { g.beginPath(); g.arc(N[i][0], N[i][1], N[i][2] * 0.86, sd > 0 ? -0.9 : PI - 0.9, sd > 0 ? 1.2 : PI + 1.2); g.stroke(); } g.globalAlpha /= 0.5;
  u = u01((el - p.hit + 0.42) / 0.42); if (u > 0 && el < p.hit + p.blow) { for (i = 0; i <= n; i++) { var gk = el < p.hit ? Math.max(0, 1 - Math.abs(i / n - u) * 5) : 0.65; if (gk > 0) G.glow(g, N[i][0], N[i][1] + 4, N[i][2] * 1.5, '#ff7a1a', gk * 0.8); } }      // 목을 타고 오르는 불빛
  g.save(); g.translate(hx, hy); g.rotate(rot); g.scale(sd * s, s); if (jaw > 0.3) G.glow(g, 22, 14, 26, '#ffb03a', jaw * 0.8); g.save(); g.translate(-12, 3); g.rotate(0.06 + jaw * 0.5); g.imageSmoothingEnabled = true; g.drawImage(dnJaw(p.col), -4, -4, 74, 30); g.restore(); g.rotate(-jaw * 0.14); g.imageSmoothingEnabled = true; g.drawImage(dnSkull(p.col), -42, -36, 104, 66); if (jaw > 0.5) G.glow(g, 17, -10, 7, D[4], 0.9); g.restore(); g.restore();
} });
kind('dn_breath', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄 끝까지 몰아치는 불덩이들
  var G = K.G, el = f * p.dur, L = p.len * 16 + 22, low = V.calmN || V.lite || V.fxK < 1, n = low ? 18 : p.side ? 26 : 46, i, ca = cos(p.a), sa = sin(p.a), T = 0.42, L2 = []; G.beam(g, x + ca * 14, y - 12 + sa * 14, x + ca * L * 0.62 * out(u01(el / 0.2)), y - 8 + sa * L * 0.62 * out(u01(el / 0.2)), 4, '#ffb02a', (1 - u01((el - p.blow) / 0.15)) * 0.7, el);
  for (i = 0; i < n; i++) { var b0 = (i + hs(i, 3)) / n * p.blow, u = (el - b0) / (T * (0.8 + 0.5 * hs(i, 5))); if (u <= 0 || u >= 1) continue; L2.push([u, i]); } L2.sort(function (a, b) { return b[0] - a[0]; });
  L2.forEach(function (o) { var u = o[0], i = o[1], d = 12 + L * (1 - Math.pow(1 - u, 1.7)), wd = (2 + 15 * u) * (p.side ? 0.7 : 1), off = (hs(i, 7) - 0.5) * 2 * wd, r = (5 + 21 * Math.pow(u, 0.7)) * (p.side ? 0.72 : 1) * (0.75 + 0.5 * hs(i, 9)); dnFire(g, x + ca * d - sa * off, y - 12 + sa * d + ca * off * 0.8 - 16 * u * u, r, u * 0.92, i + u * 3); });
  if (!low) for (i = 0; i < 3; i++) G.sparks(g, x + ca * L * (0.3 + i * 0.3), y - 10 + sa * L * (0.3 + i * 0.3), (el * 2 + i * 0.3) % 1, i + Math.floor(el * 2 + i * 0.3), '#ffd28a', { n: 6, r: 32, up: 1, grav: -10, len: 7 });
} });
kind('dn_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝에서 솟는 불기둥: 불덩이가 돌며 화면 위로 오른다
  var G = K.G, el = f * p.dur, i, n = V.calmN || V.lite ? 16 : p.big ? 46 : 26, H = p.big ? 190 : 96, W = p.big ? 21 : 14, q = u01(el / 0.55), L2 = []; y += 5; G.glow(g, x, y - 10, 70, '#ff8a1a', (1 - u01(el / 1.1)) * 0.8, 0.8); G.ring(g, x, y, 12 + (p.big ? 92 : 62) * out(q), '#ffb03a', 1 - q, { w: 7 * (1 - q) + 0.6, sq: 0.5 }); for (i = 0; i < n; i++) { var b0 = hs(i, 3) * 0.62, T = 0.5 + 0.3 * hs(i, 5), u = (el - b0) / T; if (u > 0 && u < 1) L2.push([u, i]); } L2.sort(function (a, b) { return b[0] - a[0]; }); L2.forEach(function (o) { var u = o[0], i = o[1], an = i * 2.4 + u * 7, w = W * (1.3 - 0.9 * u * (1 - u) * 2 + 0.6 * u); dnFire(g, x + cos(an) * w, y - 6 - H * Math.pow(u, 1.15) + sin(an) * w * 0.3, (12 + 17 * u) * (p.big ? 1.1 : 0.85), u * 0.95, an); }); if (q < 1 && !V.calmN) G.sparks(g, x, y - 12, q, 6, '#ffe08a', { n: 18, r: 78, up: 1.2, len: 10 }); } });
kind('dn_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 녹아 갈라진 땅과 줄지어 타는 불
  var G = K.G, F = K.F4, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, L = p.len * 16 + 8, grow = u01(el / 0.22), cool = u01((el - 1) / (p.dur - 1.3)), a = 1 - u01((el - p.dur + 1) / 1), c, i, t = V.calmN ? 0 : time, ca = cos(p.a), sa = sin(p.a);
  function lava(k) { return F.bake('dn_melt' + k, 160, 52, 2.5, function (q) { var i, j, x0, y0; if (!k) { for (i = 0; i < 40; i++) { x0 = 12 + i * 3.5; y0 = 26 + (hs(i, 3) - 0.5) * 16; j = 12 + 7 * hs(i, 5); q.fillStyle = F.rg(q, x0, y0, 0, j, [0, 'rgba(14,6,4,.95)', 0.6, 'rgba(24,10,6,.7)', 1, 'rgba(20,8,4,0)']); q.fillRect(x0 - j, y0 - j, j * 2, j * 2); } return; } var S = []; for (i = 0; i < 26; i++) { x0 = 8 + i * 5.6; y0 = 26 + (hs(i, 7) - 0.5) * 22; for (j = 0; j < 4; j++) { var x1 = x0 + (hs(i * 5 + j, 2) - 0.3) * 13, y1 = y0 + (hs(i * 7 + j, 4) - 0.5) * 11; if (y1 < 6 || y1 > 46) y1 = 26; S.push([x0, y0, x1, y1]); x0 = x1; y0 = y1; } } [['rgba(255,60,10,.28)', 5.5], ['#ff5a14', 2.4], ['#ffc04a', 1], ['#fff4c0', 0.4]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); S.forEach(function (s) { q.moveTo(s[0], s[1]); q.lineTo(s[2], s[3]); }); q.stroke(); }); }); }
  g.save(); g.translate(x + ca * 6, y + 6 + sa * 6); g.rotate(p.a); g.globalAlpha *= a; g.beginPath(); g.rect(-8, -40, (L + 24) * grow, 80); g.clip(); g.imageSmoothingEnabled = true; var W = 23 + (p.big ? 7 : 0), k2 = Math.abs(ca) * 0.72 + 0.28 * 1; g.drawImage(lava(0), 0, -W * k2, L + 12, W * 2 * k2); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - cool) * (0.8 + 0.2 * sin(t * 5)); g.drawImage(lava(1), 0, -W * k2, L + 12, W * 2 * k2); g.restore();
  var n = low ? 4 : 9; for (i = 0; i < n; i++) { var u = (i + 0.5) / n, life = 1 - u01((el - 0.9 - 1.6 * hs(i, 3)) / 1.3), j, px = x + ca * (14 + u * L), py = y + 8 + sa * (14 + u * L) + (i % 2 ? 7 : -6) * Math.abs(ca); if (u > grow * 1.1 || life <= 0) continue; G.glow(g, px, py, 17 * life, '#ff6a14', 0.55 * life * a, 0.5); G.fire(g, px, py + 3, 17, (17 + 9 * hs(i, 4)) * (0.35 + 0.65 * life), t * 0.8 + i, i + 2, life * 0.95 * a, ['#d8240a', '#ff8a1a', '#ffe890']); }
  if (!low) { G.embers(g, x + ca * L * 0.55, y + 8 + sa * L * 0.55, 30 + L * Math.abs(ca), 60 + L * Math.abs(sa) * 0.4, t, 3, '#ff9a3a', 14, a * 0.9); G.drift(g, x + ca * L * 0.55, y + 10 + sa * L * 0.55, 40 + L, 90, t * 0.8, 8, ['#8a8078', '#c8c0b8', '#4a4240'], 14, a * u01(el - 0.8) * 0.8, { s: 1.3, fall: 0.2, sway: 9 }); }
} });
kind('dn_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 용이 내려앉는다: 천천히 나타나고 발밑에 불바람이 인다
  var G = K.G, w = V.vu[p.uid], e = out(u01(f / 0.55)), i; if (w) w.alpha = Math.max(0.05, e); var a = 1 - u01((f - 0.4) / 0.6);
  G.ring(g, x, y + 6, 6 + e * 30, '#ff7a2a', a * 0.85, { w: 3.4 * a + 0.6, sq: 0.45 }); for (i = 0; i < 8; i++) { var an = i * PI / 4; dnFire(g, x + cos(an) * 26 * e, y + 5 + sin(an) * 12 * e - 8 * f, 9 * (1 - f * 0.4), 0.2 + f * 0.78, i + f * 3); } } });
kind('dn_puff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, R = 6 + out(f) * 32, i, n = V.lite ? 6 : 12; G.ring(g, x, y + 2, R, '#ffb03a', (1 - f) * 0.8, { w: 3 * (1 - f) + 0.6, sq: 0.5 }); if (!V.calmN) for (i = 0; i < n; i++) { var an = i / n * PI2 + f; dnFire(g, x + cos(an) * R, y + 2 + sin(an) * R * 0.5 - 7 * f, 11 - 4 * f, 0.1 + 0.88 * f, i + f * 2); } } });
K.PET.dn_dragon.pulse.k = 'dn_puff';
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('daenerys', big)], B0 = S.beats[0];
  K.reg('daenerys', big, { motion: big ? '세 마리 용을 불러 세 갈래로 불 뿜기' : '용을 불러 직선으로 불 뿜기',
    cast: function (c) { start(c, '#ff6a2a', 'rise'); var s = c.dx < -0.01 ? -1 : 1, x = c.ux, y = c.uy, a = c.ang, bl = big ? 0.75 : 0.62; c.sfx('fly_roar'); c.dnA = a;
      c.dnAll = [c.fx('dn_shadow', { x: x, y: y, a: a, big: big, dur: 0.75 })]; (big ? [[1, 0.58, 2, -36], [2, 0.58, 0, 34], [0, 0.8, 4, 0]] : [[0, 0.76, 0, 0]]).forEach(function (h) { c.dnAll.push(c.fx('dn_head', { x: x, y: y, a: a + (h[3] ? (h[3] < 0 ? -0.16 : 0.16) * s : 0), col: h[0], s: h[1], ox: h[2], oy: h[3], hit: B0 - 0.2, blow: bl, d: 0.2, dur: B0 + bl + 0.3 })); });
      c.dnAll.push(c.fx('sk2_say', { x: x, y: y, tid: c.u.id, lx: x, ly: y, T: '태워라!', s: s, c: ['#3a0a06', '#fff4e0', '#9a1e14'], dur: 0.75 })); K.G.buzz(c, 14); },
    beat: function (c) { var a = c.ang, x = c.ux, y = c.uy, L = S.len, bl = big ? 0.7 : 0.58; c.fx('dn_scorch', { x: x, y: y, a: a, len: L, big: big, dur: big ? 5 : 4.4 }); c.fx('dn_breath', { x: x, y: y, a: a, len: L, blow: bl, dur: bl + 0.6 }); if (big) [-0.3, 0.3].forEach(function (o) { c.fx('dn_breath', { x: x, y: y, a: a + o, len: L - 1.2, side: 1, blow: bl - 0.1, dur: bl + 0.5 }); });
      c.at(big ? 0.42 : 0.34, function (c2) { c2.fx('dn_burst', { x: x + cos(a) * (L - 0.6), y: y + sin(a) * (L - 0.6), big: big, dur: 1.45 }); c2.sfx('hf_fire').shake(0.34); K.G.buzz(c, 60); });
      c.sfx('fireRoar').boom('quakeHit').shake(0.42).stop(0.07).flash('#ffd28a', 0.06).light(c.cx, c.cy, 44, '#ffa03a', 0.85, 1.2); K.G.buzz(c, [80, 40, 150]); },
    cancel: function (c) { (c.dnAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 피터 팬 · 아군 머리 위를 한 바퀴 도는 빛 요정과 쏟아지는 금빛 가루 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 피해가 없는 기술이라 「다 함께 떠오르는 순간」을 크게 그린다:
//   요정이 금빛 리본 꼬리를 남기며 아군 머리 위를 돌고 (pp_fairy: 꼬리는 지나간 길에 한동안 남는다), 요정이 닿은 아군은 몸이 잠깐 떠오르며 (그림만) 별가루가 나선으로 감아 오른다.
//   한 바퀴를 다 돌면 쓰는 이 머리 위에서 큰 네 갈래 별이 터지고 금빛 물결이 아군 쪽으로 퍼진다. 각성은 하늘의 큰 별에서 별빛 길이 띠로 내려온다. 가루는 오래 내려앉는다
function ppStar4(g, x, y, r, rot, a, col) { if (!(a > 0) || !(r > 0)) return; var i, P = [], Q = []; for (i = 0; i < 8; i++) { var an = rot + i * PI / 4, q = i % 2 ? r * 0.26 : r; P.push([x + cos(an) * q, y + sin(an) * q]); Q.push([x + cos(an) * q * 0.5, y + sin(an) * q * 0.5]); } g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; poly(g, P, col || '#ffe27a'); poly(g, Q, '#ffffff'); g.restore(); }      // 네 갈래 별 하나
function ppAt(p, t) { var n = p.pts.length, q = u01(t) * Math.max(1, n - 1), i0 = Math.min(n - 1, Math.floor(q)), i1 = Math.min(n - 1, i0 + 1), u = q - i0, P0 = p.pts[i0], P1 = p.pts[i1]; return [(P0[0] + (P1[0] - P0[0]) * u) * 16 + 8, (P0[1] + (P1[1] - P0[1]) * u) * 16 - 26 - sin(u * PI) * 12, i0]; }      // 요정이 나는 길 위의 한 점
kind('pp_fairy', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, fly = p.fly, ff = u01(el / fly), a = Math.min(1, el / 0.1, (p.dur - el) / 0.7), fa = Math.min(1, el / 0.1, (fly - el) / 0.15), F = ppAt(p, ff), fx = F[0], fy = F[1], i0 = F[2], i, k, low = V.calmN || p.lean || V.fxK < 1, t = V.calmN ? 0 : time, done = el - fly;
  if (!(a > 0)) return;
  if (p.big && V.cam) { var sx = V.cam.x + V.W / (V.k || 1) - 30, sy = V.cam.y + 58 / (V.k || 1) + 16, sa2 = a * u01(el / 0.4);      // 하늘의 큰 별과 띠로 내려오는 별빛 길
    G.glow(g, sx, sy, 24, '#ffe27a', sa2 * 0.5); ppStar4(g, sx, sy, 15 + 2 * sin(t * 4), 0.2, sa2, '#fff3b0');
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[9, '#ffb020', 0.1], [4.5, '#ffe27a', 0.28], [1.4, '#ffffff', 0.5]].forEach(function (C) { g.strokeStyle = C[1]; g.lineWidth = C[0]; g.globalAlpha = sa2 * C[2]; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + x) / 2 + 10, Math.min(sy, y - 30) - 26, x, y - 30); g.stroke(); }); g.restore();
    if (!low) for (i = 0; i < 7; i++) { var tq = ((t * 0.35 + i / 7) % 1), ix = (1 - tq) * (1 - tq) * sx + 2 * tq * (1 - tq) * ((sx + x) / 2 + 10) + tq * tq * x, iy = (1 - tq) * (1 - tq) * sy + 2 * tq * (1 - tq) * (Math.min(sy, y - 30) - 26) + tq * tq * (y - 30); ppStar4(g, ix, iy, 2.6 + 1.4 * hs(i, 3), t * 2 + i, sa2 * sin(PI * tq), i % 2 ? '#ffe27a' : '#fff3b0'); } }
  for (k = 0; k <= i0; k++) { var Q = p.pts[k], gx = Q[0] * 16 + 8, gy = Q[1] * 16 + 8, age = u01((ff * Math.max(1, p.pts.length - 1) - k) / 1.2);      // 요정이 닿은 아군: 발밑의 금빛 고리, 나선으로 감아 오르는 별가루, 위에서 내리는 가루
    if (k === p.pts.length - 1) continue;
    G.pool(g, gx, gy, 13, '#ffe27a', a * 0.5); G.ring(g, gx, gy + 4, 9 + 1.5 * sin(t * 3 + k), '#ffe27a', a * 0.7, { w: 1.4, sq: 0.45 });
    if (!V.calmN) { for (i = 0; i < (low ? 3 : 6); i++) { var sp = (t * 0.7 + i / 6 + k * 0.13) % 1, an = sp * PI2 * 1.5 + i; ppStar4(g, gx + cos(an) * (9 - 3 * sp), gy + 2 - sp * 30 + sin(an) * 3, 1.8 + 1.4 * hs(i, k + 2), t * 3 + i, a * sin(PI * sp) * 0.95, i % 2 ? '#ffe27a' : '#fff3b0'); }
      G.drift(g, gx, gy - 2, 24, 40, time * 0.9, k + 3, ['#ffe27a', '#ffffff', '#fff3b0'], low ? 4 : 8, a, { s: 1.6, fall: 0.8, sway: 2.5, round: 1 }); if (age < 1) G.ring(g, gx, gy + 4, 6 + 16 * out(age), '#fff3b0', (1 - age) * 0.9, { w: 2, sq: 0.45 }); } }
  if (!V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';      // 지나간 길에 남는 금빛 리본
    var t0 = Math.max(0, ff - 0.42), fadeAll = done > 0 ? 1 - u01(done / 0.6) : 1; [[6, '#ffb020', 0.18], [2.6, '#ffe27a', 0.7], [1, '#ffffff', 0.8]].forEach(function (C) { for (i = 0; i < 14; i++) { var ta = t0 + (ff - t0) * i / 14, tb = t0 + (ff - t0) * (i + 1) / 14, A = ppAt(p, ta), B2 = ppAt(p, tb); g.strokeStyle = C[1]; g.lineWidth = C[0] * (0.35 + 0.65 * (i + 1) / 14); g.globalAlpha = a * fadeAll * C[2] * (i + 1) / 14; g.beginPath(); g.moveTo(A[0], A[1] + 2); g.lineTo(B2[0], B2[1] + 2); g.stroke(); } }); g.restore();
    if (!low) for (i = 0; i < 8; i++) { var ts = t0 + (ff - t0) * hs(i, 4), S2 = ppAt(p, ts); ppStar4(g, S2[0] + (hs(i, 5) - 0.5) * 8, S2[1] + 4 + (hs(i, 6)) * 10, 1.6 + 1.6 * hs(i, 7), t * 2 + i, a * fadeAll * (0.5 + 0.5 * sin(t * 6 + i)), '#fff3b0'); } }
  if (fa > 0) {
    G.glow(g, fx, fy, 13, '#ffe27a', fa * 0.5); G.orb(g, fx, fy, 4.6, '#ffe27a', fa);
    g.save(); [-1, 1].forEach(function (s2) { var fl = 3.4 + Math.abs(sin(t * 28)) * 4.6;      // 파르르 떠는 두 쌍의 날개: 테가 있는 잎 모양
      g.globalAlpha = fa * 0.6; g.fillStyle = '#5aa8c8'; g.beginPath(); g.ellipse(fx + s2 * 5.6, fy - 3.4, 5.2, fl * 0.5 + 0.7, s2 * 0.5, 0, PI2); g.fill(); g.fillStyle = '#dff6ff'; g.beginPath(); g.ellipse(fx + s2 * 5.6, fy - 3.4, 4.5, fl * 0.5, s2 * 0.5, 0, PI2); g.fill();
      g.globalAlpha = fa * 0.5; g.fillStyle = '#5aa8c8'; g.beginPath(); g.ellipse(fx + s2 * 4, fy + 2.4, 3.4, fl * 0.32 + 0.6, -s2 * 0.5, 0, PI2); g.fill(); g.fillStyle = '#c8ecff'; g.beginPath(); g.ellipse(fx + s2 * 4, fy + 2.4, 2.8, fl * 0.32, -s2 * 0.5, 0, PI2); g.fill(); }); g.restore();
    G.orb(g, fx, fy, 3.2, '#fffbe0', fa);
    if (!low) G.sparks(g, fx, fy, (el * 4) % 1, Math.floor(el * 4), '#fffbe0', { n: 4, r: 10, up: -0.6, grav: 10 });
  }
  if (done > 0 && !V.calmN) { var bq = u01(done / 0.55), hx = x, hy = y - 30;      // 한 바퀴를 마치면: 머리 위의 큰 별과 아군 쪽으로 퍼지는 금빛 물결
    ppStar4(g, hx, hy, (p.big ? 26 : 20) * K.G.back(u01(done / 0.18)) * (1 - bq * 0.4), 0.1 + done * 0.8, 1 - bq * bq, '#ffe27a'); ppStar4(g, hx, hy, (p.big ? 14 : 11) * out(u01(done / 0.18)), PI / 4 + done * 0.8, (1 - bq) * 0.8, '#fff3b0');
    G.ring(g, x, y + 6, 10 + (p.big ? 96 : 76) * out(bq), '#ffe27a', (1 - bq) * 0.9, { w: 3.4 * (1 - bq) + 0.8, sq: 0.5 });
    bq = u01((done - 0.12) / 0.55); if (bq > 0 && bq < 1) G.ring(g, x, y + 6, 8 + (p.big ? 70 : 54) * out(bq), '#fff3b0', (1 - bq) * 0.6, { w: 1.8, sq: 0.5 }); }
} });
function star(g, x, y, r, c) { var P = []; for (var i = 0; i < 8; i++) { var an = i * PI / 4, q = i % 2 ? r * 0.4 : r; P.push([x + cos(an) * q, y + sin(an) * q]); } poly(g, P, c); }
[false, true].forEach(function (big) {
  K.reg('peterpan', big, { motion: big ? '별빛 길을 열고 다섯을 띄우기' : '요정 가루를 뿌려 아군 띄우기',
    cast: function (c) { start(c, '#ffe27a', 'rise'); c.sfx('magic'); var pts = [[c.ux, c.uy]], ids = [c.u && c.u.id], FLY = big ? 2.2 : 1.8; c.who(true, function (x, y, k, u) { if (u && c.u && u.id === c.u.id) return; pts.push([x, y]); ids.push(u && u.id); }, big ? 6 : 4); pts.push([c.ux, c.uy]);
      c.ppF = c.fx('pp_fairy', { x: c.ux, y: c.uy, pts: pts, lean: c.lite, big: big, fly: FLY, dur: FLY + 1.8 }); if (big) c.wash('#ffe27a', 0.08, 1.0); K.G.buzz(c, 12);
      ids.forEach(function (id, k) { if (id == null || c.calm) return; c.at(Math.max(0.02, FLY * k / (pts.length - 1)), function () { var w = c.V.vu[id]; if (c.ppOff || !w) return; if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: 1.1, amp: 7, dx: 0, dy: 0, ox: 0, oy: 0 }; if (k) c.sfx('star'); }); });      // 요정이 닿으면 몸이 잠깐 떠오른다 (그림만)
      c.at(FLY, function (c2) { if (c.ppOff) return; c2.sfx('buff').flash('#ffe27a', 0.04); K.G.buzz(c, [60, 40, 110]); }); },
    cancel: function (c) { c.ppOff = true; if (c.ppF) c.ppF.dur = 0; },
    beat: function (c) { c.sfx('buff').sfx('star'); K.G.buzz(c, [30, 40, 60]); c.who(true, function (x, y) { c.burst(x, y - 0.8, ['#ffe27a', '#fffbe0'], c.lite ? 3 : 6, { spd: 14, up: 36, life: 0.9 }); }, 8); } });
});
// ───────── 링크 · 회색으로 멈춘 적과 커지는 노란 화살표 ─────────
//   둘째 마당 다듬기: 활을 당기면 화살촉에 금빛이 모이고 (lk_bow), 금빛 화살이 꼬리를 끌며 날아가 꽂힌다 (lk_shot).
//   멈춘 적 둘레에 눈금 고리가 서고 쌓이는 화살표가 자란다. 풀리는 순간 멈췄던 시간이 유리처럼 깨지며 금빛으로 터진다 (lk_lock). 붓은 K.G
//   둘째 마당 다시 그리기 (검수: 가장 얇았다): 화살은 촉과 깃이 있는 금빛 화살이 긴 꼬리를 끌고 박자에 맞춰 꽂힌다. 발밑에 큰 시계판이 서고 긴 바늘이 느려지다 멎는다.
//   적은 색이 빠진 유리 기둥 속에 갇히고 빛 티끌과 풀잎이 공중에 멈춘다. 풀리기 직전 유리에 금이 가고, 풀리면 유리 조각이 튀어 떨어지고 바늘이 세차게 돌며 쌓인 힘이 큰 화살로 터져 나간다. 깨진 시계판과 조각은 그 자리에 남았다 사라진다
kind('lk_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, pull = u01(el / p.hit), rel = el >= p.hit, a = Math.min(1, el / 0.06, (p.dur - el) / 0.18), d = rel ? 0 : 5 * out(pull), i;
  fr(g, x, y, p.a, function () { g.globalAlpha = a; g.lineCap = 'round'; g.scale(1.2, 1.2);
    [['#1c1408', 3.6], ['#6a4a1c', 2.2], ['#c89a4a', 0.8]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(5 - d * 0.3, -13); g.quadraticCurveTo(13 + (k === 2 ? -0.8 : 0), 0, 5 - d * 0.3, 13); g.stroke(); });      // 활대
    g.strokeStyle = '#e8e0c8'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(5 - d * 0.3, -13); g.lineTo(4 - d, 0); g.lineTo(5 - d * 0.3, 13); g.stroke();                                                              // 시위
    if (!rel) { g.fillStyle = '#1c1408'; g.fillRect(3 - d, -1.3, 17, 2.6); g.fillStyle = '#d8c8a0'; g.fillRect(4 - d, -0.7, 15, 1.4); poly(g, [[19 - d, -3], [25 - d, 0], [19 - d, 3]], '#ffd23a'); } });
  if (!rel && !V.calmN) { var tx = x + cos(p.a) * (26 - d), ty = y + sin(p.a) * (26 - d); G.orb(g, tx, ty, 1.5 + 3.5 * pull, '#ffd23a', a * (0.4 + 0.6 * pull)); G.lines(g, tx, ty, 6 + 14 * (1 - pull), 12 + 24 * (1 - pull), 7, 3, '#fff8c8', a * pull * 0.7); }
} });
function lkArrow(g, L) { g.fillStyle = '#3a2a04'; g.fillRect(-L - 1, -1.5, L + 2, 3); g.fillStyle = '#e8d8a8'; g.fillRect(-L, -0.8, L, 1.6); poly(g, [[-1, -4], [7, 0], [-1, 4]], '#3a2a04'); poly(g, [[0, -2.8], [5.4, 0], [0, 2.8]], '#ffd23a'); poly(g, [[0, -2.8], [5.4, 0], [0, -0.4]], '#fff8c8'); poly(g, [[-L - 1, 0], [-L - 4, -3.4], [-L + 3, -1]], '#ffd23a'); poly(g, [[-L - 1, 0], [-L - 4, 3.4], [-L + 3, 1]], '#c89a1c'); }      // 금빛 촉과 깃의 화살 (촉 끝이 0)
function lkShard(g, x, y, s, rot, a, k) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, k % 2 ? [[-s, -s * 0.5], [s * 0.7, -s], [s, s * 0.6], [-s * 0.4, s]] : [[-s, s * 0.7], [0, -s], [s, s * 0.5]], '#5a6478'); poly(g, k % 2 ? [[-s * 0.8, -s * 0.35], [s * 0.55, -s * 0.8], [s * 0.8, s * 0.45], [-s * 0.3, s * 0.8]] : [[-s * 0.75, s * 0.55], [0, -s * 0.75], [s * 0.75, s * 0.38]], '#c4d0e4'); g.fillStyle = '#ffffff'; g.fillRect(-s * 0.4, -s * 0.3, s * 0.8, 0.9); }); }      // 깨진 시간의 유리 조각
kind('lk_lock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 멈춘 시간: 발밑의 큰 시계판, 유리 기둥 속에 멈춘 티끌, 쌓이는 화살표. 풀리면 유리가 깨지고 쌓인 힘이 화살로 터져 나간다
  var G = K.G, el = f * p.dur, o = at(V, p), hold = p.hold, brk = el - hold, a = Math.min(1, el / 0.12), grow = out(u01(el / hold)), R = p.big ? 34 : 30, cx = o[0], cy = o[1] + 6, top = cy - 19, low = V.calmN || V.lite || V.fxK < 1, tail = 1 - u01((el - (p.dur - 0.8)) / 0.8), i, q, an, am, A = brk < 0 ? a : tail;
  if (brk >= 0) { cx = p.bx != null ? p.bx : (p.bx = cx); cy = p.by != null ? p.by : (p.by = cy); top = cy - 19; }      // 풀린 뒤에는 그 자리에 남는다 (적이 날아가도)
  G.soft(g, cx, cy, R * 1.3, '#12141c', A * 0.62, 0.5);
  if (brk < 0) G.glow(g, cx, cy, R, '#ffd23a', a * 0.14, 0.5); else if (brk < 1.2) G.crack(g, cx, cy - 4, R * (V.calmN ? 1 : out(brk / 0.15)), 6, A * (1 - brk / 1.2) * 0.9, '#ffd23a');
  g.save(); g.translate(cx, cy); g.scale(1, 0.5); g.lineCap = 'round';      // 시계판: 풀린 뒤에는 군데군데 끊긴다
  if (brk >= 0) g.setLineDash([9, 6, 3, 7]);
  g.globalAlpha = A * (brk < 0 ? 1 : 0.55); g.strokeStyle = '#3a2a04'; g.lineWidth = 4.4; g.beginPath(); g.arc(0, 0, R, 0, PI2); g.stroke(); g.strokeStyle = '#ffd23a'; g.lineWidth = 2.2; g.stroke();
  g.setLineDash([]); g.strokeStyle = '#fff8c8'; g.lineWidth = 0.8; g.globalAlpha = A * 0.55; g.beginPath(); g.arc(0, 0, R * 0.8, 0, PI2); g.stroke();
  for (i = 0; i < 12; i++) { if (brk >= 0 && i % 3 === 1) continue; an = i / 12 * PI2; g.globalAlpha = A * (brk < 0 ? 0.95 : 0.5); g.strokeStyle = i % 3 ? '#fff8c8' : '#ffd23a'; g.lineWidth = i % 3 ? 1.1 : 2.4; g.beginPath(); g.moveTo(cos(an) * R * (i % 3 ? 0.86 : 0.8), sin(an) * R * (i % 3 ? 0.86 : 0.8)); g.lineTo(cos(an) * R * 0.95, sin(an) * R * 0.95); g.stroke(); }
  am = brk < 0 ? -1.2 + 2.6 * out(u01(el / 0.55)) + (V.calmN ? 0 : (el % 0.5 < 0.06 ? 0.05 : 0)) : 1.4 + brk * (26 - 20 * u01(brk / 0.8));      // 긴 바늘: 느려지다 멈추고, 풀리면 세차게 돈다
  if (brk < 0.9) { g.globalAlpha = brk < 0 ? a : 1 - brk / 0.9; [[am, R * 0.78, 2], [brk < 0 ? 2.5 : 2.5 + brk * 3, R * 0.5, 2.6]].forEach(function (H) { g.strokeStyle = '#3a2a04'; g.lineWidth = H[2] + 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(H[0]) * H[1], sin(H[0]) * H[1]); g.stroke(); g.strokeStyle = '#ffd23a'; g.lineWidth = H[2]; g.stroke(); }); g.fillStyle = '#fff8c8'; g.beginPath(); g.arc(0, 0, 2.4, 0, PI2); g.fill(); }
  g.restore();
  if (brk < 0) {
    if (!V.calmN) { q = (el % 0.5) / 0.5; G.ring(g, cx, cy, R * (1 + 0.14 * q), '#ffd23a', a * (1 - q) * 0.4, { w: 1.2, sq: 0.5 }); }      // 멎은 초침의 떨림
    var W = 11; G.glow(g, cx, cy - 9, W * 1.3, '#aab4c8', a * 0.24, 1.1);      // 색이 빠진 유리 기둥
    g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#dfe6f4'; g.lineWidth = 1; g.globalAlpha = a * 0.45;
    g.beginPath(); g.moveTo(cx - W, cy - 2); g.lineTo(cx - W, top); g.moveTo(cx + W, cy - 2); g.lineTo(cx + W, top); g.stroke(); g.beginPath(); g.ellipse(cx, top, W, W * 0.42, 0, 0, PI2); g.stroke(); g.beginPath(); g.ellipse(cx, cy - 2, W, W * 0.42, 0, 0, PI); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.globalAlpha = a * 0.5; g.beginPath(); g.moveTo(cx - W + 2.5, top + 4); g.lineTo(cx - W + 2.5, top + 11); g.stroke(); g.restore();
    for (i = 0; i < (low ? 5 : 11); i++) { var px = cx + (hs(i, 1) - 0.5) * W * 3.4, py = cy - 2 - hs(i, 2) * 22; if (i % 4 === 3) { g.save(); g.globalAlpha = a * 0.9; poly(g, [[px - 2, py], [px, py - 1.6], [px + 2.2, py + 0.4], [px, py + 1.6]], '#6a9a3a'); g.restore(); } else G.glow(g, px, py, 1.6 + hs(i, 3), i % 2 ? '#fff8c8' : '#ffd23a', a * (0.55 + (V.calmN ? 0 : 0.35 * sin(time * 2.4 + i * 1.7)))); }      // 공중에 멈춘 빛 티끌과 풀잎
    fr(g, o[0] - cos(p.a) * 3, o[1] - 2 - sin(p.a) * 3, p.a, function () { g.globalAlpha = a; lkArrow(g, 10); }); if (!V.calmN) G.glow(g, o[0], o[1] - 2, 5, '#ffd23a', a * (0.5 + 0.3 * sin(time * 5)));      // 꽂힌 채 멎은 화살
    fr(g, cx, top - 9, p.a, function () { var L = 6 + 20 * grow; g.globalAlpha = a; g.fillStyle = '#3a2a04'; g.fillRect(-L * 0.5 - 2.6, -3.2, L, 6.4); poly(g, [[L * 0.5 - 3, -8.6], [L * 0.5 + 8.6, 0], [L * 0.5 - 3, 8.6]], '#3a2a04'); g.fillStyle = '#ffd23a'; g.fillRect(-L * 0.5 - 1.4, -1.8, L, 3.6); poly(g, [[L * 0.5 - 2, -6], [L * 0.5 + 5.6, 0], [L * 0.5 - 2, 6]], '#ffd23a'); g.fillStyle = '#fff8c8'; g.fillRect(-L * 0.5 - 1.4, -1.8, L, 1.1); });      // 쌓일수록 커지는 화살표
    if (!V.calmN && el > hold - 0.5) { q = (el - hold + 0.5) / 0.5; G.glow(g, cx, cy - 9, W * (1 + q), '#ffd23a', q * 0.3, 1.1); g.save(); g.globalAlpha = q; G.crack(g, cx, cy - 9, W * 1.2 * q, 11, q * 0.8, '#ffffff'); g.restore(); }      // 풀리기 직전: 유리에 금이 간다
    return;
  }
  q = u01(brk / 0.55); G.ring(g, cx, cy, 8 + (p.big ? 58 : 46) * out(q), '#ffd23a', (1 - q) * 0.95, { w: 4 * (1 - q) + 0.8, sq: 0.5 });
  if (brk < 0.3 && !V.calmN) G.flare(g, cx, cy - 8, 13 * (1 + brk * 2), '#ffd23a', 1 - brk / 0.3, 0.4);
  q = u01(brk / 0.7); for (i = 0; i < (low ? 6 : 13); i++) { an = i / 13 * PI2 + hs(i, 4); var dist = 5 + (20 + 22 * hs(i, 5)) * out(q), h0 = 3 + hs(i, 6) * 22, hh = Math.max(0, h0 + 16 * sin(PI * Math.min(1, q * 1.2)) * (1 - q) - h0 * q * q);      // 유리 조각이 밖으로 튀어 땅에 떨어진다
    lkShard(g, cx + cos(an) * dist, cy + sin(an) * dist * 0.5 - hh, 2.6 + 2.6 * hs(i, 7), q < 1 ? brk * (5 + 6 * hs(i, 8)) * (i % 2 ? 1 : -1) : hs(i, 9) * 3, tail, i); }
  q = u01(brk / 0.3); if (q < 1 && !V.calmN) { var ax = cx + cos(p.a) * (p.big ? 90 : 64) * out(q), ay = top + 10 + sin(p.a) * (p.big ? 90 : 64) * out(q); G.streak(g, cx, top + 10, ax, ay, p.big ? 5 : 3.6, '#ffd23a', 1 - q); fr(g, ax, ay, p.a, function () { g.globalAlpha = 1 - q * q; g.scale(1.5, 1.5); lkArrow(g, 12); }); }      // 쌓인 힘이 화살로 터져 나간다
  q = u01((brk - 0.1) / (p.dur - hold - 0.1)); if (q > 0 && !V.calmN) G.drift(g, cx, cy + 6, 70, 56, time * 0.8, 4, ['#ffd23a', '#fff8c8'], low ? 6 : 14, Math.min(1, (1 - q) * 1.8), { s: 1.8, fall: 0.4, sway: 4, round: 1 });
} });
kind('lk_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 금빛 화살: 긴 꼬리를 끌며 날아가 꽂히고, 지나간 길에 빛 부스러기가 남는다
  var G = K.G, o = at(V, p), el = f * p.dur, q = u01(el / p.fly), x0 = x + cos(p.a) * 14, y0 = y + sin(p.a) * 14, x1 = o[0], y1 = o[1] - 2, px = x0 + (x1 - x0) * q, py = y0 + (y1 - y0) * q, q0 = Math.max(0, q - 0.55), late = u01((el - p.fly) / (p.dur - p.fly)), i;
  if (q < 1) { G.streak(g, x0 + (x1 - x0) * q0, y0 + (y1 - y0) * q0, px, py, 6, '#ffb020', 0.35); G.streak(g, x0 + (x1 - x0) * q0, y0 + (y1 - y0) * q0, px, py, 2.6, '#ffd23a', 1); fr(g, px, py, p.a, function () { g.scale(1.25, 1.25); lkArrow(g, 12); }); G.glow(g, px, py, 6, '#fff8c8', 0.9); }
  else { G.streak(g, x0, y0, x1, y1, 1.6, '#ffd23a', (1 - late) * 0.5); if (late < 0.6) G.ring(g, x1, y1, 4 + 16 * out(late / 0.6), '#ffd23a', 1 - late / 0.6, { w: 2 }); }
  if (!V.calmN) for (i = 1; i < 7; i++) { var t = i / 7; if (t > q) break; G.glow(g, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + (hs(i, 2) - 0.5) * 6 + late * 6, 1.8, i % 2 ? '#fff8c8' : '#ffd23a', (1 - late) * 0.9); }
} });
[false, true].forEach(function (big) {
  K.reg('link', big, { motion: big ? '모아 쏜 화살로 적을 멈추고 날리기' : '노란 화살로 적의 시간을 멈추기',
    cast: function (c) { var B = start(c, '#ffd23a', 'back'), FLY = 0.11, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy]; if (!q) q = [c.cx, c.cy]; c.sfx('charge');
      c.lkAll = [c.fx('lk_bow', { x: c.ux, y: c.uy, a: c.ang, hit: B[0] - FLY, dur: B[0] + 0.35 }),
        c.fx('lk_shot', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], a: Math.atan2(q[1] - c.uy, q[0] - c.ux), fly: FLY, d: B[0] - FLY, dur: 0.6 })];      // 박자에 맞춰 꽂히도록 조금 먼저 떠난다
      c.at(B[0] - FLY, function (c2) { if (!c.lkOff) c2.sfx('arrow'); }); K.G.buzz(c, 12); },
    beat: function (c) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy]; if (!q) return;
      (c.lkAll = c.lkAll || []).push(c.fx('lk_lock', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], a: c.ang, hold: 2.5, big: big, dur: 4.4 })); c.sfx('magic').shake(0.2).stop(0.04); c.light(q[0], q[1], 30, '#ffd23a', 0.6, 0.4); K.G.buzz(c, 30);
      c.at(2.5, function (c2) { if (c.lkOff) return; c2.boom('quakeHit').sfx('thunder').shake(big ? 0.4 : 0.3).flash('#ffd23a', 0.04); K.G.buzz(c, [80, 40, 150]); }); },
    cancel: function (c) { c.lkOff = true; (c.lkAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});
// ───────── 루피 · 번갈아 튀어나오는 주먹, 마지막엔 손바닥을 편다 ─────────
(function () {
var honey = ['#220f26','#6a2037','#b8473e','#f77a45','#ffb861','#ffe8a2','#fffef5'],
    ember = ['#210d23','#701531','#cb1c30','#ff4917','#ff9516','#ffe948','#ffffde'], prints = {};
// 굽힌 네 마디의 높이를 달리하고, 검지와 중지 위에 엄지를 포갠다.
function hand(open, C) {
  var key = C[1] + open, cv = prints[key], row, g, i, j, v;
  if (cv) return cv;
  row = open ? [
    '.........00',
    '........0560',
    '.....00.0560.00',
    '....06600550.060',
    '....05500540.0560',
    '....05400540.0450',
    '....0540054000440.00',
    '....04500540005400560',
    '....04530543045300550',
    '....0344154314530440',
    '....0444344344330440',
    '....0344444444344530',
    '.00.035543333344440',
    '0560034554444334430',
    '0455004555555444430',
    '.045545544445544330',
    '.035565433334444430',
    '..04555444334444330',
    '...0555544434433320',
    '...0455454434333320',
    '....04554443333320',
    '.....0455443222320',
    '......04443222320',
    '.......033222220',
    '........0121110',
    '.........00000'
  ] : [
    '..............00000',
    '........0000005666500000',
    '.......056660566665056650',
    '......05665505555440566550',
    '.....055544305444430455450000',
    '....04454443044444304444305660',
    '...034454443044444304444304550',
    '...034454433044443304443304440',
    '..0345533343033334303344304440',
    '..0455434553044555304555303330',
    '.04554345553045554304554304450',
    '.04544345543045443204443304540',
    '045443234432033332003332034430',
    '05434550000001111011121033320',
    '04345555556650000100000222210',
    '0345566545666650012221011100',
    '03455554345555430111101100',
    '023455544344443201000000',
    '01234444433333201333220',
    '.012334433222201233220',
    '..0123332221111333220',
    '...01122223333332210',
    '.....01122222221100',
    '.......0011111000',
    '.........00000'
  ];
  cv = prints[key] = document.createElement('canvas'); cv.width = open ? 21 : 30; cv.height = row.length;
  g = cv.getContext('2d');
  for (i = 0; i < row.length; i++) for (j = 0; j < row[i].length; j++) {
    v = row[i][j]; if (v !== '.') { g.fillStyle = C[v]; g.fillRect(j, i, 1, 1); }
  }
  return cv;
}
kind('lf_fists', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var u = V.vu[p.uid]; if (!u || u.gone || u.dying >= 0 || u.u && u.u.dead) return;
  var o = at(V, p), dx = o[0] - x, dy = o[1] + 4 - y, D = Math.sqrt(dx * dx + dy * dy);
  var C = p.fire ? ember : honey, calm = V.calmN, lean = p.lean || calm, load = p.i < 0, last = p.fin;
  var t = u01(p.t / p.span), a = load ? u01(t * 3) : last ? u01((1 - t) * 2) : 1;
  var side = p.i % 2 > 0 ? 1 : -1, kick = calm ? 0 : out(t), i, r, h;
  fr(g, x, y - 11, Math.atan2(dy, dx), function () {
    if (dx < 0) g.scale(1, -1);
    // 뒤로 당긴 쪽에서 다음 타를 준비한다. 주먹이 닿은 곳에만 충격선을 남긴다.
    function send(d, z, s, open, flip, alpha) {
      var wrist = d - (open ? 6 : 11) * s, bend = z + flip * (calm ? 0 : 10), j, w;
      g.globalAlpha = a * alpha;
      for (j = 0; j < 4; j++) {
        w = [6, 4.6, 3.2, 1][j] * s;
        g.beginPath(); g.moveTo(0, flip * 2 - w * 0.55);
        g.quadraticCurveTo(wrist * 0.37, bend - w - j, wrist, z - w - j);
        g.lineTo(wrist, z + w - j);
        g.quadraticCurveTo(wrist * 0.37, bend + w - j, 0, flip * 2 + w * 0.55);
        g.fillStyle = C[j * 2]; g.fill();
      }
      g.save(); g.translate(d, z); g.rotate(-flip * (open ? 0.4 : 0.14)); g.scale(s, s);
      if (!lean && !open) for (j = -2; j <= 2; j++) {
        r = j * 4; h = 18 + hs(j, p.i + 2) * 15;
        poly(g, [[-7,r-2],[-h,r+flip*3],[-13,r+2],[4,r]], C[p.fire ? 3 : 5]);
        if (p.fire) poly(g, [[-8,r-1],[-h+7,r+flip*3],[2,r+2]], C[5]);
      }
      g.imageSmoothingEnabled = false;
      if (open) { if (flip > 0) g.scale(-1, 1); g.drawImage(hand(true, C), -10, -15); }
      else g.drawImage(hand(false, C), -15, -12);
      g.restore();
    }
    if (!load) {
      g.globalAlpha = a * (1 - 0.6 * t);
      for (i = 0; i < (lean ? 5 : 11); i++) {
        g.save(); g.translate(D, 0); g.rotate((i / (lean ? 4 : 10) - 0.5) * 4.2);
        r = kick * (last ? 15 : 12); h = (last ? 31 : 25) * (i % 2 ? 0.52 : 1);
        poly(g, [[r,-1],[r+7,-4],[h+r,0],[r+6,3]], C[p.fire ? 3 : 4]);
        poly(g, [[r,-1],[h+r-4,0],[r+2,2]], C[6]); g.restore();
      }
      g.globalAlpha = a;
      if (last && p.fire) for (i = -2; i <= 2; i++) {
        r = i * 6; h = D + (i ? 23 : 42) * (0.5 + kick);
        poly(g, [[D-15,r-6],[h-16,r*1.3-7],[h-20,r*1.5-2],[h,2*r],[D+8,r+6]], C[3]);
        poly(g, [[D-10,r-5],[h-9,r*2],[D+7,r+4]], C[5]);
      }
    }
    if (last) {
      if (p.fire) send(D - 13, 0, 1.58, true, -1, 1);
      else for (i = -1; i <= 1; i += 2) send(D - 8, i * 13, 1, true, i, 1);
    } else {
      if (!calm) {
        r = load ? t : u01((t - 0.35) / 0.65);
        h = u01((r - 0.56) / 0.44);
        if (r > 0) send(-7 - 14 * sin(r * PI) + (D - 10) * h * h, (load ? -1 : -side) * (14 - 9 * h), 0.7 + h * 0.25, false, load ? -1 : -side, load ? 1 : r);
      }
      if (!load) {
        r = calm ? 0 : u01((t - 0.32) / 0.68);
        send(D - 12 - r * r * D, side * (4 + 8 * r), 1.1 - r * 0.4, false, side, 1 - r * r);
      }
    }
  });
} });
// ── 8.9.30 잔손질: 주먹 하나가 아니라 주먹 구름이 보이게 (잔상 주먹과 늘어난 팔), 발밑과 맞는 자리의 땅, 끝내기의 큰 터짐과 오래 남는 먼지 ──
//   한 기술에 길잡이(a) 하나: n 맞은 박자 수 · at[] 그 시각 · tid 지금 맞는 적 · end 끝난 시각 · hx hy ang 마지막에 맞은 자리와 방향 · cancel 끊김
// 바닥: 디딘 발의 먼지, 맞는 자리의 그늘과 테, 박자마다 깊어지는 금. 끝난 뒤에는 밀려난 쪽으로 패인 골 (불주먹은 타는 길)
kind('lf_stage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var C = p.fire ? ember : honey, now = V.gclk, el = f * p.dur, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 0.9) / 0.9), t = G.t(V, time), o, i, q;
  if (!end) { p.tid = a.tid; o = at(V, p); o = [o[0], o[1] + 4]; } else o = [a.hx * 16 + 8, a.hy * 16 + 8];
  if (el < 0.5) { q = el / 0.5; G.ring(g, x, y + 5, 5 + 24 * G.out(q), '#ffffff', (1 - q) * 0.7, { w: 1.4 }); if (!V.lite) G.puff(g, x, y + 7, q, 3, '#d8cdb4', 0.55, { n: 6, r: 20, s: 5, rise: 3, flat: 1 }); }
  g.save(); g.globalAlpha *= fade;
  G.soft(g, o[0], o[1] + 2, 24 + 3 * a.n, '#0a0406', (0.2 + 0.07 * a.n) * u01(el / 0.18), 0.46);
  if (p.fire) G.glow(g, o[0], o[1] + 2, 20 + 4 * a.n, C[3], (0.12 + 0.07 * a.n) * (end ? 1 - u01(ue / 1.6) : 1), 0.46);
  if (!end) G.ring(g, o[0], o[1] + 1, 15 - 2.5 * Math.abs(sin(t * 9)), p.fire ? C[4] : '#ffffff', 0.55 * u01(el / 0.15), { w: 1.2 });
  if (a.n) G.crack(g, o[0], o[1] - 3, 9 + 5 * a.n, 7, Math.min(1, 0.4 + 0.15 * a.n), p.fire ? C[3] : null);
  if (end) {
    var L = (20 + p.kn * 16) * G.out(ue * 5), ca = cos(a.ang), sa = sin(a.ang);
    fr(g, o[0], o[1] + 1, a.ang, function () {      // 밀려난 쪽으로 패인 골: 그늘 · 흙 · 밝은 턱
      g.scale(1, 0.62 + 0.38 * Math.abs(ca));
      G.soft(g, L * 0.5, 0, L * 0.75, p.fire ? '#140606' : '#2a1c0e', 0.5, 0.3);
      poly(g, [[-5, -3.4], [L, -5], [L + 10, 0], [L, 5], [-5, 3.4]], p.fire ? '#1a0a08b0' : '#5a402890');
      poly(g, [[-3, -1.6], [L, -2.6], [L + 6, 0], [L, 2.6], [-3, 1.6]], p.fire ? '#3a1410d0' : '#3a2816b0');
      if (p.fire) G.glow(g, L * 0.5, 0, L * 0.7, C[3], 0.5 * (1 - u01(ue / 2)), 0.25); else poly(g, [[0, -3.2], [L, -4.8], [L, -4], [0, -2.6]], '#d8c89cb0');
    });
    if (p.fire && ue < 2.2) {      // 타는 길: 불혀가 잦아들고 불티가 오른다
      q = 1 - u01((ue - 0.5) / 1.7);
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= q;
      for (i = 0; i < (V.lite ? 3 : 7); i++) { var d = (i + 0.5) / 7 * (L + 8); f1lick(g, o[0] + ca * d + (hs(i, 3) - 0.5) * 5, o[1] + 3 + sa * d, 4.4, (11 + 9 * hs(i, 5)) * (0.5 + 0.5 * q), t, i, C[3], C[5]); }
      g.restore();
      if (!V.lite) G.embers(g, o[0] + ca * L * 0.5, o[1] + 4 + sa * L * 0.5, L + 24, 40, t, 9, C[4], 9, q);
    }
  }
  g.restore();
} });
// 주먹 구름: 박자마다 잔상 주먹 여섯이 늘어난 팔 끝에서 엇갈려 꽂힌다. 맞는 자리마다 별빛, 쓰는 이의 몸에서는 김이 오른다
kind('lf_cloud', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G, u = V.vu[p.uid]; if (!G || a.cancel || !u || u.gone || u.dying >= 0 || u.u && u.u.dead) return;
  var C = p.fire ? ember : honey, now = V.gclk, el = f * p.dur, end = a.end != null, lite = V.lite || V.calmN, t = G.t(V, time), o, i, j, q, age;
  if (!end) { p.tid = a.tid; o = at(V, p); } else o = [a.hx * 16 + 8, a.hy * 16 + 4];
  var dx = o[0] - x, dy = o[1] + 4 - y, D = Math.sqrt(dx * dx + dy * dy) || 1, img = hand(false, C);
  if (!end || now - a.end < 0.3) fr(g, x, y - 11, Math.atan2(dy, dx), function () {
    if (dx < 0) g.scale(1, -1);
    for (i = 0; i < Math.min(a.n, 4); i++) {
      age = now - a.at[i]; if (age < 0 || age > 0.4) continue;
      q = age / 0.3; if (q < 1) { G.ring(g, D, 0, 6 + 24 * G.out(q), C[5], (1 - q) * 0.9, { w: 2.2 * (1 - q) + 0.5, sq: 1 }); if (!lite) G.sparks(g, D, 0, q, i + 3, C[5], { n: 8, r: 30, grav: 0, up: 0, len: 7 }); }
      for (j = 0; j < (lite ? 3 : 6); j++) {
        q = u01((age - j * 0.024) / 0.22); if (q <= 0 || q >= 1) continue;
        var z = (hs(j, i * 7 + 1) - 0.5) * 40, th = G.out(Math.min(1, q / 0.42)), back = q > 0.42 ? (q - 0.42) / 0.58 : 0, d = D - 13 - (1 - th) * D * 0.6 - back * 22, al = 0.92 * (1 - back * back), bend = z * 1.5 + (j % 2 ? 7 : -7);
        g.save(); g.globalAlpha *= al; g.lineCap = 'round';
        [[4.6, C[0]], [3, C[3]], [0.9, C[5]]].forEach(function (s) { g.strokeStyle = s[1]; g.lineWidth = s[0]; g.beginPath(); g.moveTo(0, z * 0.08); g.quadraticCurveTo(d * 0.42, bend, d - 10, z); g.stroke(); });      // 늘어난 팔: 먹 · 살빛 · 밝은 줄
        g.translate(d, z); g.rotate((j % 2 ? 1 : -1) * 0.12); g.scale(0.8, 0.8); g.imageSmoothingEnabled = false; g.drawImage(img, -15, -12);
        g.restore();
        if (back <= 0) G.streak(g, d - 40 - 14 * hs(j, i), z, d - 9, z, p.fire ? 4.2 : 2, p.fire ? C[3] : '#ffffff', (p.fire ? 0.75 : 0.5) * th);      // 주먹 뒤의 바람 (불주먹은 불꼬리)
        if (q > 0.36 && q < 0.8) G.flare(g, D - 2 + (hs(j, i + 9) - 0.5) * 12, z * 0.62, 10 + 5 * hs(j, 2), p.fire ? C[4] : C[5], 1 - (q - 0.36) / 0.44, j * 0.7);      // 꽂힌 자리의 별빛
      }
    }
  });
  if (!a.n && !V.calmN) {      // 여는 장면: 한 팔을 등 뒤 멀리까지 늘인다. 팽팽한 떨림, 뒤로 쓸리는 먼지, 모여드는 바람
    q = u01(el / p.wind); var k2 = G.out(q), Ls = 16 + 62 * k2, tr = sin(time * 70) * 1.2 * q;
    fr(g, x, y - 11, Math.atan2(dy, dx), function () {
      if (dx < 0) g.scale(1, -1);
      g.save(); g.lineCap = 'round'; g.globalAlpha *= u01(q * 5);
      [[5.2 - 2 * k2, C[0]], [3.6 - 1.6 * k2, C[3]], [1, C[5]]].forEach(function (s) { g.strokeStyle = s[1]; g.lineWidth = s[0]; g.beginPath(); g.moveTo(-2, -2); g.quadraticCurveTo(-Ls * 0.5, -9 + tr, -Ls, -5 + tr * 0.5); g.stroke(); });
      g.translate(-Ls - 8, -5 + tr * 0.5); g.scale(-0.95, 0.95); g.imageSmoothingEnabled = false; g.drawImage(img, -15, -12); g.restore();
      for (i = 0; i < (lite ? 3 : 7); i++) { var lx = -Ls * (0.2 + 0.8 * hs(i, 21)), ly = (hs(i, 22) - 0.5) * 30; G.streak(g, lx + 26 * (1 - q), ly, lx - 8, ly, 1.4, '#ffffff', 0.45 * q); }
      G.flare(g, -Ls - 10, -5, 8 + 10 * q, p.fire ? C[3] : C[5], q * 0.9, time * 3);
    });
    G.lines(g, x, y - 11, 14 + 46 * (1 - k2), 30 + 70 * (1 - k2), 12, 5, p.fire ? C[4] : '#ffffff', 0.2 + 0.45 * q, 0.8);
    if (p.fire) G.glow(g, x, y - 11, 12 + 16 * q, C[3], 0.35 + 0.4 * q);
  }
  q = Math.min(1, el / 0.25) * (1 - u01((el - p.dur + 0.8) / 0.8));      // 달아오른 몸에서 오르는 김 (불주먹은 열기)
  for (i = 0; i < (lite ? 3 : 7); i++) { var r = (t * 0.7 + hs(i, 11)) % 1; G.soft(g, x + (hs(i, 12) - 0.5) * 16 + sin(t * 2 + i) * 2, y - 8 - r * 30, 4 + 5 * r, p.fire ? '#ffb070' : '#ffe2e2', 0.42 * q * sin(PI * r)); }
  if (p.fire && !lite) G.embers(g, x, y + 2, 22, 34, t, 5, C[4], 5, q);
} });
// 끝내기: 만화 같은 별 모양 터짐, 밀어내는 쪽으로 뻗는 바람 줄기와 고리, 튀는 흙. 불주먹은 손바닥에서 불기둥이 옆으로 뻗는다. 먼지는 오래 남아 천천히 걷힌다
kind('lf_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = p.fire ? ember : honey, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), lite = V.lite, t = G.t(V, time), hy = y - 12, i, k, q, L, al;
  var DC = p.fire ? ['#3a2a2a', '#6a5650', '#a4928a'] : null;
  q = u01(el / (p.dur - 0.1));                                                                   // 먼지 (별 뒤에 깔린다)
  for (i = 2; i >= 0; i--) { var d = 16 + i * 15, tt = u01((el - 0.04 - i * 0.05) / (p.dur - 0.5)); if (d > p.kn * 16 + 22 || tt <= 0) continue; f1dust(g, x + ca * d, y + 2 + sa * d * 0.8, tt, 21 + i, 0.7 * (1 - Math.pow(tt, 2.2)), 0.7, DC); }
  f1dust(g, x, y + 3, q, 61, 0.8 * (1 - Math.pow(q, 2.4)), 1.3, DC);
  if (p.fire && el < 0.62) {                                                                     // 옆으로 뻗는 불기둥
    L = (p.kn * 16 + 36) * G.out(el / 0.14); al = 1 - u01((el - 0.24) / 0.38);
    G.beam(g, x - ca * 10, hy - sa * 10, x + ca * L, hy + sa * L, 7.5, C[3], al, t); G.beam(g, x - ca * 6, hy - sa * 6, x + ca * L, hy + sa * L, 3, C[5], al, t + 1);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al;
    for (i = 0; i < (lite ? 4 : 9); i++) { k = (i + 0.5) / 9 * L; f1lick(g, x + ca * k, hy + sa * k + 5, 5, 15 + 11 * hs(i, 2), t, i, C[3], C[5]); }
    g.restore();
  }
  if (p.fire && el < 1.5) G.fire(g, x, y + 4, 26, 40 * (1 - el / 1.5), t, 5, 1 - u01((el - 0.9) / 0.6));
  if (el < 0.5) {
    al = 1 - el / 0.5;
    for (i = 0; i < (lite ? 5 : 11); i++) { var an = p.a + ((i + hs(i, 6) * 0.6) / 11 - 0.5) * 1.5, r0 = 16 + (38 + 40 * hs(i, 7)) * G.out(el / 0.3), r1 = r0 + 22 + 26 * hs(i, 8); G.streak(g, x + cos(an) * r0, hy + sin(an) * r0 * 0.85, x + cos(an) * r1, hy + sin(an) * r1 * 0.85, 2.4, i % 3 ? '#ffffff' : C[4], al * al); }      // 밀어내는 쪽의 바람 줄기
  }
  if (el < 0.44) {                                                                               // 별 모양 터짐: 먹 · 빛깔 · 흰 심
    k = V.calmN ? 1 : G.back(el / 0.13); al = el < 0.2 ? 1 : 1 - (el - 0.2) / 0.24;
    g.save(); g.globalAlpha *= al; g.translate(x + ca * 4, hy + sa * 4); g.rotate(p.a); g.scale(1.3 * k, k);
    [[34, C[0]], [31, p.fire ? C[3] : C[4]], [21, p.fire ? C[5] : C[5]], [12, C[6]]].forEach(function (S2) { g.fillStyle = S2[1]; g.beginPath(); for (i = 0; i < 20; i++) { var r = S2[0] * (i % 2 ? 0.5 : 0.8 + 0.4 * hs(i, 4)), a2 = i / 20 * PI2; g[i ? 'lineTo' : 'moveTo'](cos(a2) * r, sin(a2) * r); } g.closePath(); g.fill(); });
    g.restore();
  }
  if (el < 0.6) G.hit(g, x, hy, 32, el / 0.6, p.fire ? C[4] : C[5], 3);
  if (el < 0.7) { q = el / 0.7; G.ring(g, x, y + 4, 10 + 66 * G.out(q), '#ffffff', (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) G.ring(g, x, y + 4, 8 + 50 * G.out((el - 0.08) / 0.62), p.fire ? C[3] : C[4], (1 - q) * 0.7, { w: 2 }); }
  if (!lite && el < 0.8) { G.sparks(g, x, hy, el / 0.8, 5, C[5], { n: 14, r: 44, up: 0.55, len: 9 }); G.debris(g, x, y + 2, el / 0.8, 8, p.fire ? '#5a2a1a' : '#8a7456', { n: 9, r: 36, h: 24, s: 2.8 }); }
} });
function cut(c) { if (c.lf) c.lf.t = c.lf.dur; }
[false, true].forEach(function (big) {
  function strike(c, i, L) {
    cut(c);
    var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy], B = c.S.beats, a = c.lfa;
    if (!q || !c.u) return;
    var span = L ? 0.4 : B[i + 1] - (B[i] || 0);
    if (L) c.fx('lf_blast', { x: q[0], y: q[1], a: Math.atan2(q[1] - c.uy, q[0] - c.ux), fire: big, kn: big ? 2 : 1, dur: big ? 2.5 : 2.1 });      // 끝내기의 큰 조각을 먼저
    c.lf = c.fx('lf_fists', { x: c.ux, y: c.uy, uid: c.u.id, tid: id, lx: q[0], ly: q[1], i: i, fin: L, fire: big, lean: c.lite, span: span, dur: L ? span : span + 0.12, d: L ? 0 : c.V.gdt });
    if (i < 0) return;
    if (a) { a.n = i + 1; a.at[i] = c.V.gclk; a.tid = id; if (L) { a.end = c.V.gclk; a.hx = q[0]; a.hy = q[1]; a.ang = Math.atan2(q[1] - c.uy, q[0] - c.ux); } }
    c.sfx('punch').light(q[0], q[1], 26, big ? '#ff8a2a' : '#ffe8a2', 0.5, 0.2);
    if (!L) { c.shake(0.12).stop(0.02); f1buzz(c, 22); c.burst(q[0], q[1] - 0.4, big ? ['#ff6a1a', '#ffe08a'] : ['#ffe8a2', '#ffffff'], c.lite ? 2 : 4, { spd: 70, up: 24, life: 0.3 }); return; }
    c.shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash('#ffffff', big ? 0.1 : 0.08).boom('quakeHit').sfx('slam').light(q[0], q[1], 40, big ? '#ff6a1a' : '#fff4c8', 0.75, 0.5);
    if (big) { c.wash('#ff4a1c', 0.1, 0.8); c.sfx('fire'); }
    c.burst(q[0], q[1] - 0.3, big ? ['#ff6a1a', '#ffe08a'] : ['#ffd0a8', '#ffffff'], c.lite ? 4 : 8, { spd: 80, up: 20, life: 0.4 });
    f1buzz(c, big ? [80, 40, 150, 40, 90] : [80, 40, 150]);
    if (!c.calm) [0.3, 0.6].forEach(function (t, j) { c.at(t, function (c2) { if (!a || !a.cancel) c2.shake(0.14 - 0.05 * j); }); });      // 먼지가 걷히는 동안 땅이 잠깐 더 운다
  }
  K.reg('luffy', big, { motion: big ? '불붙은 주먹 구름을 퍼붓기' : '고무 팔로 주먹 구름을 퍼붓기',
    cast: function (c) {
      var B = start(c, '#ff3a2a', 'back'), T = B[B.length - 1], a = c.lfa = { n: 0, at: [], tid: null }, s = c.cx < c.ux - 0.05 ? -1 : 1;
      c.dim(T + 1.3).sfx('charge');
      c.fx('lf_stage', { x: c.ux, y: c.uy, lx: c.cx, ly: c.cy, a: a, fire: big, kn: big ? 2 : 1, dur: T + (big ? 2.6 : 2.2) });
      if (c.u) c.fx('lf_cloud', { x: c.ux, y: c.uy, uid: c.u.id, lx: c.cx, ly: c.cy, a: a, fire: big, wind: B[0], dur: T + 1.5 });
      if (c.u && !c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: s, T: big ? '타올라라!' : '간다!', c: big ? ['#3a0a06', '#fff0d0', '#3a0a06'] : null, dur: Math.max(0.6, T) });
      c.light(c.ux, c.uy, 26, big ? '#ff6a1a' : '#ffe0a0', 0.5, 0.3); f1buzz(c, 18);
      strike(c, -1, false);
    },
    beat: strike, cancel: function (c) { cut(c); if (c.lfa) c.lfa.cancel = true; } });
});
})();

// ───────── 나루토 · 펑 터지는 연기와 회오리 주먹 ─────────
// 8.9.30 잔손질: 나뭇잎이 도는 둘레(범위) → 펑 터지는 연기와 사방에서 꽂히는 주황 줄기 → 손에서 자라는 회오리 구슬 → 갈아 내는 큰 구슬과 패인 소용돌이 자국 → 흩날리는 나뭇잎.
//   길잡이(a): s 보는 쪽 · g0 gap 구슬을 모으기 시작한 때와 길이 · end 터진 때 · ix iy 터진 자리(칸) · cancel 끊김
var NR = { a: '#3a8aff', b: '#9ad4ff', d: '#0c2c7a', o: '#ff9a2a', g: '#ffd23a' };
// 회오리 구슬: 바깥 번짐 · 푸른 몸(속이 밝다) · 엇갈려 도는 흰 줄 · 둘레를 감는 바람 (각성은 금빛 바람)
function nrBall(g, G, x, y, R, t, al, gold) {
  if (!(al > 0) || !(R > 0.5)) return; var i, gr, r, a0;
  G.glow(g, x, y, R * 2.6, gold ? NR.o : NR.a, 0.5 * al);
  g.save(); g.globalAlpha *= al;
  gr = g.createRadialGradient(x - R * 0.25, y - R * 0.3, R * 0.1, x, y, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, NR.b); gr.addColorStop(0.8, NR.a); gr.addColorStop(1, NR.d);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, PI2); g.fill();
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = '#ffffff';
  for (i = 0; i < 7; i++) { r = R * (0.22 + 0.11 * i); a0 = t * (13 - i) * (i % 2 ? 1 : -1) + i * 1.7; g.globalAlpha = al * (0.9 - i * 0.08); g.lineWidth = Math.min(2.6, Math.max(0.7, R * 0.09)); g.beginPath(); g.arc(x, y, r, a0, a0 + 1.6 + 0.2 * i); g.stroke(); }
  g.strokeStyle = gold ? NR.g : NR.b; for (i = 0; i < 4; i++) { a0 = -t * 9 + i * PI / 2; g.globalAlpha = al * 0.6; g.lineWidth = Math.min(2.4, Math.max(0.8, R * 0.12)); g.beginPath(); g.ellipse(x, y, R * 1.35, R * (0.5 + 0.2 * (i % 2)), i * 0.8 + t * 2, a0, a0 + 1.1); g.stroke(); }
  g.restore(); G.glow(g, x, y, R * 0.7, '#ffffff', al);
}
function nrLeaf(g, x, y, an, s) { fr(g, x, y, an, function () { g.scale(s, s); lens(g, -3.6, 3.6, 1.9, '#1e5a16'); lens(g, -3, 3, 1.2, '#5aa83a'); lens(g, -2.4, 1, 0.5, '#b6e88a'); }); }
// 분신이 나타나는 연기: 흰 섬광, 세 빛깔 연기 덩이, 퍼지는 고리 (분신의 몸은 연기 속에서 서서히 드러난다)
kind('nr_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.vu[p.uid], G = K.G, i; if (w) w.alpha = Math.min(1, Math.max(0.02, (f - 0.15) / 0.3)); if (!G) return;
  if (f < 0.3) { G.glow(g, x, y - 8, 12 + 40 * f, '#ffffff', (1 - f / 0.3) * 0.9); G.lines(g, x, y - 8, 6 + 30 * f, 14 + 50 * f, 8, 3, '#ffffff', 1 - f / 0.3, 0.8); }
  G.ring(g, x, y + 4, 4 + 18 * G.out(f), '#ffffff', (1 - f) * (1 - f), { w: 1.6 });
  f1dust(g, x, y - 3, f, 5 + (p.uid % 7 || 0), 0.95 * (1 - Math.pow(f, 2)), 0.9, ['#aaa8b4', '#e4e2ea', '#ffffff']);
} });
// 바닥: 둘레(2칸)를 도는 나뭇잎과 테. 구슬을 모으면 나뭇잎이 안으로 빨려 들고, 터진 자리에는 갈려 패인 소용돌이 자국이 남는다
kind('nr_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var el = f * p.dur, now = V.gclk, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 0.9) / 0.9), t = G.t(V, time), R = 40, k = G.out(el / 0.3), gq = a.g0 != null && !end ? u01((now - a.g0) / a.gap) : 0, i, n = V.lite ? 7 : 14;
  g.save(); g.globalAlpha *= fade;
  G.soft(g, x, y, R * 1.55 * k, '#050a16', 0.42 * u01(el / 0.2) * (end ? 1 - u01(ue / 1.3) : 1));
  if (!end) { G.ring(g, x, y, R * k, NR.o, 0.5 + 0.3 * gq, { w: 1.3 + gq, sq: 1 }); G.ring(g, x, y, R * k * (1 - 0.72 * gq), p.big ? NR.g : NR.b, 0.5 * gq, { w: 1.2, sq: 1, core: false }); }
  if (!end || ue < 0.5) for (i = 0; i < n; i++) {      // 도는 나뭇잎 (터지면 바깥으로 날린다)
    var an = i / n * PI2 + t * (1.6 + 0.8 * hs(i, 2)) + gq * 3, r = R * k * (0.55 + 0.45 * hs(i, 3)) * (1 - 0.6 * gq * gq) + (end ? 90 * G.out(ue / 0.5) : 0);
    g.save(); g.globalAlpha *= end ? 1 - ue / 0.5 : u01(el / 0.25); nrLeaf(g, x + cos(an) * r, y + sin(an) * r * 0.9, an + 1.9 + sin(t * 5 + i), 0.8 + 0.5 * hs(i, 4)); g.restore();
  }
  if (end) {
    var ix = a.ix * 16 + 8, iy = a.iy * 16 + 10, S2 = p.big ? 1.7 : 1, gk = G.out(ue / 0.25), lit = 1 - u01(ue / 1.4);
    G.soft(g, ix, iy, 34 * S2 * gk, '#0a0a10', 0.6, 0.6);
    g.save(); g.translate(ix, iy); g.scale(1, 0.58); g.lineCap = 'round';
    for (i = 0; i < 6; i++) { var rr = (6 + i * 5) * S2 * gk, a0 = hs(i, 7) * PI2 + i * 0.9;      // 갈린 자국: 어두운 홈 · 밝은 턱 · 식어 가는 푸른 빛
      g.globalAlpha = fade * 0.55; g.strokeStyle = '#2a2420'; g.lineWidth = 1.8; g.beginPath(); g.arc(0, 0, rr, a0, a0 + 2.2 + 0.5 * hs(i, 8)); g.stroke();
      g.strokeStyle = '#8a7a66'; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 1.4, rr, a0 + 0.2, a0 + 1.9); g.stroke();
      if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= lit * 0.8; g.strokeStyle = NR.a; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, rr, a0, a0 + 2.2); g.stroke(); g.restore(); } }
    g.restore();
    if (lit > 0) G.glow(g, ix, iy, 30 * S2, NR.a, 0.4 * lit, 0.6);
  }
  g.restore();
} });
// 사방에서 달려드는 분신: 적마다 주황 줄기 둘이 엇갈려 지나가고 그 자리에 별빛이 터진다 (한 조각이 모두 그린다)
kind('nr_rush', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.pts, j, m; if (!G) return;
  for (j = 0; j < P.length; j++) {
    var tx = x + P[j][0] * 16, ty = y + P[j][1] * 16 - 10, b = hs(j, 3) * PI2;
    for (m = 0; m < 2; m++) { var an = b + m * 1.9 + 0.3, h = -36 + 74 * G.out(u01((f - m * 0.12) / 0.4)), tl = -36 + 66 * G.out(u01((f - m * 0.12 - 0.22) / 0.5)), ca = cos(an), sa = sin(an) * 0.75;
      if (h > tl + 1) G.streak(g, tx + ca * tl, ty + sa * tl, tx + ca * h, ty + sa * h, 3, NR.o, 1 - u01((f - 0.65) / 0.35));
      if (f < 0.35 && !V.lite) G.puff(g, tx - ca * 36, ty - sa * 36 + 8, f / 0.35, j * 3 + m, '#ffffff', 0.5, { n: 3, r: 8, s: 5 }); }
    if (f > 0.14) G.hit(g, tx, ty, 10, u01((f - 0.14) / 0.7), '#ffc46a', j + 1);
  }
} });
// 회오리 구슬: 손끝에서 자라고 (각성은 머리 위 높이 떠올라 커진다), 박자에 꽂혀 크게 부풀며 갈아 낸다. 그 뒤 바람이 풀리고 나뭇잎이 흩날린다
kind('nr_orb', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, G = K.G, u = V.vu[p.tid]; if (!G || a.cancel || !u || u.gone || u.dying >= 0) return;
  var o = at(V, p), now = V.gclk, el = f * p.dur, end = a.end != null, ue = end ? now - a.end : 0, t = G.t(V, time), lite = V.lite, big = p.big, hx = o[0] + a.s * 9, hy = o[1] - 8, i, q, R;
  if (a.g0 == null) {      // 여는 장면: 맞댄 손끝의 빛과 모여드는 바람
    q = u01(el / 0.3); G.flare(g, o[0] + a.s * 3, o[1] - 10, 6 + 8 * q, NR.g, 0.9 * q, t * 2); G.lines(g, o[0], o[1] - 8, 12 + 36 * (1 - q), 22 + 54 * (1 - q), 10, 4, '#ffffff', 0.5 * q, 0.8); return;
  }
  if (!end) {
    q = u01((now - a.g0) / a.gap); var k = G.io(q); R = big ? 4 + 15 * k : 2.5 + 7.5 * k; if (big) { hx = o[0]; hy = o[1] - 18 - 44 * k; }
    G.pool(g, o[0], o[1] + 6, 18 + 14 * k, NR.a, 0.5 * k);
    G.lines(g, hx, hy, R + 4 + 30 * (1 - k), R + 12 + 52 * (1 - k), lite ? 8 : 16, 6, NR.b, 0.25 + 0.55 * q, 1);
    if (!lite) for (i = 0; i < 8; i++) { var r2 = (t * 1.4 + hs(i, 5)) % 1, an = hs(i, 6) * PI2 + t * 4; nrLeaf(g, hx + cos(an) * (R + 40 * (1 - r2)), hy + sin(an) * (R + 40 * (1 - r2)) * 0.8, an + 2, 0.7); }      // 빨려 드는 나뭇잎
    nrBall(g, G, hx, hy, R, t, 1, big);
    if (q > 0.8) G.flare(g, hx, hy, R + 30 * (q - 0.8), '#ffffff', (q - 0.8) / 0.2, 0.3);
    return;
  }
  var ix = a.ix * 16 + 8, iy = a.iy * 16 + 2, S2 = big ? 1.75 : 1, R0 = big ? 19 : 10, grow = G.out(ue / 0.22), al = 1 - u01((ue - 0.32) / 0.5);
  if (big && ue < 0.5) { G.beam(g, ix, iy - 150 * (1 - u01(ue / 0.1)) - 60, ix, iy, 9 * (1 - ue / 0.5), NR.b, 1 - ue / 0.5, t); }      // 하늘에서 내리꽂힌 자취
  if (ue < 1.3) {      // 갈아 내는 바람: 납작한 고리들이 엇갈려 돌며 풀린다
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.translate(ix, iy + 6);
    for (i = 0; i < (lite ? 5 : 10); i++) { var rr = (14 + i * 5.5) * S2 * (0.5 + 0.5 * grow) * (1 + 0.5 * ue), a1 = t * (9 - i * 0.5) * (i % 2 ? 1 : -1) + i * 2.1;
      g.globalAlpha = (1 - ue / 1.3) * (0.85 - i * 0.05); g.strokeStyle = i % 3 === 0 ? '#ffffff' : big && i % 3 === 1 ? NR.g : NR.b; g.lineWidth = 2.2 - i * 0.12; g.beginPath(); g.ellipse(0, -i * 2.4 * S2, rr, rr * 0.42, 0, a1, a1 + 1.5 + 0.5 * hs(i, 9)); g.stroke(); }
    g.restore();
  }
  nrBall(g, G, ix, iy, R0 * (1 + 1.5 * grow), t, al, big);
  if (ue < 0.16) G.glow(g, ix, iy, 70 * S2, '#ffffff', (1 - ue / 0.16) * 0.8);
  if (ue < 0.7) { q = ue / 0.7; G.ring(g, ix, iy + 6, (10 + 62 * G.out(q)) * S2, '#ffffff', (1 - q) * (1 - q), { w: 3.6 * (1 - q) + 0.6 }); if (ue > 0.09) G.ring(g, ix, iy + 6, (8 + 48 * G.out((ue - 0.09) / 0.61)) * S2, big ? NR.g : NR.b, (1 - q) * 0.8, { w: 2.2 }); G.lines(g, ix, iy, (18 + 30 * G.out(q)) * S2, (34 + 60 * G.out(q)) * S2, 14, 8, '#ffffff', (1 - q) * 0.8, 0.8); }
  if (!lite && ue < 0.9) { G.sparks(g, ix, iy, ue / 0.9, 4, NR.b, { n: 16, r: 50 * S2, up: 0.6, len: 9 }); G.debris(g, ix, iy + 6, ue / 0.9, 6, '#7a6a54', { n: 10, r: 40 * S2, h: 26, s: 2.8 }); }
  q = u01(ue / (p.tail || 1.6)); f1dust(g, ix, iy + 9, q, 31, 0.45 * (1 - Math.pow(q, 2.2)), big ? 1.2 : 0.8);
  if (!lite) G.drift(g, ix, iy + 10, 110 * S2, 90, t + 3, 12, ['#5aa83a', '#b6e88a', '#1e5a16'], big ? 14 : 9, Math.min(1, ue * 4) * (1 - u01((ue - 0.9) / 0.9)), { s: 2.6, fall: 0.45, sway: 9 });      // 흩날리는 나뭇잎
} });
[false, true].forEach(function (big) {
  K.reg('naruto', big, { motion: big ? '분신이 던져 올린 하늘에서 회오리 꽂기' : '연기 속 분신과 회오리 주먹',
    cast: function (c) {
      var B = start(c, '#ff9a2a', 'sink'), T = B[B.length - 1], a = c.nra = { s: face(c) };
      c.dim(T + 1.5).sfx('magic');
      c.fx('nr_field', { x: c.ux, y: c.uy, a: a, big: big, dur: T + (big ? 3 : 2.6) });
      if (c.u) { c.fx('nr_orb', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, a: a, big: big, tail: big ? 1.9 : 1.6, dur: T + (big ? 2.2 : 1.9) });
        if (!c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: a.s, T: '분신술!', c: ['#3a1a06', '#fff6dc', '#3a1a06'], dur: Math.max(0.6, B[0] + 0.3) }); }
      c.light(c.ux, c.uy, 30, '#ff9a2a', 0.5, 0.3); f1buzz(c, [18, 30, 18]);
    },
    beat: function (c, i, L) {
      var a = c.nra || (c.nra = { s: face(c) }), now = c.V.gclk, B = c.S.beats, pts = [], x = c.ux, y = c.uy;
      c.hits(function (tx, ty) { pts.push([tx - x, ty - y]); }, 8);
      if (!L) {
        a.g0 = now; a.gap = B[1] - B[0];
        if (pts.length) c.fx('nr_rush', { x: x, y: y, pts: pts, dur: 0.5 });
        c.sfx('curse').sfx('swoosh').shake(0.16).stop(0.03).light(x, y, 40, '#ffb04a', 0.5, 0.25); f1buzz(c, 26);
        if (!c.calm) c.pose(big ? 'hop' : 'sink', a.gap, big ? 16 : 3);
        c.at(0.08, function (c2) { if (!a.cancel) { c2.sfx('charge'); f1buzz(c2, [10, 60, 10, 60, 10]); } });
        return;
      }
      a.end = now; a.ix = x + (big ? 0 : a.s * 0.85); a.iy = y;
      c.boom('whirl').boom('quakeHit').sfx('slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash('#ffffff', big ? 0.1 : 0.08).light(a.ix, a.iy, 44, NR.b, 0.8, 0.5);
      if (big) c.wash(NR.a, 0.1, 0.8);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [NR.a, '#cfeaff', '#ffffff'], c.lite ? 3 : 6, { spd: 70, up: 20, life: 0.4 }); }, 8);
      f1buzz(c, big ? [90, 40, 160, 40, 100] : [80, 40, 150]);
      if (!c.calm) [0.25, 0.5, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!a.cancel) c2.shake(0.2 - 0.05 * j); }); });      // 구슬이 갈아 내는 동안 땅이 운다
    },
    cancel: function (c) { if (c.nra) c.nra.cancel = true; } });
});
// ───────── 요다 · 초록 막 안에서 적과 돌이 떠오른다 ─────────
//   둘째 마당 다시 그리기 (검수: 내던지는 순간이 큰 흰 덩어리였고 초록 물결과 날아가는 돌이 보이지 않았다).
//   둥근 막이 땅에서 부풀어 오르고 (yd_dome 은 땅의 빛, yd_shell 은 몸 위로 덮이는 둥근 지붕), 적마다 발밑의 땅덩이가 뜯겨 함께 떠오른다 (yd_lift: 몸도 잠깐 뜬다).
//   내던질 때는 흰 빛 대신 초록 초승달이 적마다 밖으로 밀고 나가고, 떠 있던 돌들이 꼬리를 끌며 날아가 막 바깥에 떨어져 남는다 (yd_push). 뜯긴 자리는 천천히 메워진다. 붓은 K.G
function ydRock(g, x, y, s, k) { poly(g, [[x - s, y + s * 0.1], [x - s * 0.3, y - s * 0.9], [x + s * 0.8, y - s * 0.4], [x + s, y + s * 0.5], [x - s * 0.5, y + s * 0.8]], '#3a3226'); poly(g, [[x - s * 0.8, y], [x - s * 0.25, y - s * 0.7], [x + s * 0.65, y - s * 0.3], [x + s * 0.8, y + s * 0.4], [x - s * 0.4, y + s * 0.6]], k ? '#8a7a62' : '#a8987a'); poly(g, [[x - s * 0.7, y - s * 0.05], [x - s * 0.25, y - s * 0.7], [x + s * 0.3, y - s * 0.45], [x - s * 0.2, y - s * 0.15]], '#d8ccb0'); }
function ydSlab(g, x, y, s) { poly(g, [[x - s, y - s * 0.28], [x + s, y - s * 0.28], [x + s * 0.7, y + s * 0.2], [x + s * 0.2, y + s * 0.62], [x - s * 0.35, y + s * 0.5], [x - s * 0.8, y + s * 0.15]], '#2a2218'); poly(g, [[x - s * 0.9, y - s * 0.2], [x + s * 0.9, y - s * 0.2], [x + s * 0.6, y + s * 0.15], [x + s * 0.15, y + s * 0.5], [x - s * 0.3, y + s * 0.4], [x - s * 0.7, y + s * 0.1]], '#7a6a50'); poly(g, [[x - s * 0.95, y - s * 0.32], [x + s * 0.95, y - s * 0.32], [x + s * 0.85, y - s * 0.1], [x - s * 0.85, y - s * 0.1]], '#4f9a44'); poly(g, [[x - s * 0.8, y - s * 0.32], [x + s * 0.5, y - s * 0.32], [x + s * 0.4, y - s * 0.22], [x - s * 0.7, y - s * 0.22]], '#8ad070'); }      // 풀이 붙은 채 뜯긴 땅덩이
function ydCres(g, px, py, ang, R, span, th, a) {      // 밖으로 밀고 나가는 초록 초승달
  var i, n = 12, P = [], q, an; if (!(a > 0)) return;
  for (i = 0; i <= n; i++) { an = -span + 2 * span * i / n; P.push([cos(an) * R - R, sin(an) * R]); }
  for (i = n; i >= 0; i--) { an = -span + 2 * span * i / n; q = 1 - Math.abs(i / n - 0.5) * 2; P.push([cos(an) * (R - th * q) - R - th * 0.25 * q, sin(an) * (R - th * q * 0.4)]); }
  g.save(); g.translate(px, py); g.rotate(ang);
  g.globalAlpha = a * 0.55; g.fillStyle = '#0e7a30'; g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0] * 1.14 + 1, P[i][1] * 1.14); g.fill();
  g.globalAlpha = a * 0.92; g.fillStyle = '#4ae070'; g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.fill();
  g.strokeStyle = '#e8ffe8'; g.lineWidth = 1.3; g.lineCap = 'round'; g.globalAlpha = a; g.beginPath(); for (i = 2; i <= n - 2; i++) { an = -span + 2 * span * i / n; g[i > 2 ? 'lineTo' : 'moveTo'](cos(an) * (R - 1) - R, sin(an) * (R - 1)); } g.stroke(); g.restore();
}
function ydR(p, V, el) { return (p.big ? 46 : 38) * (V.calmN ? 1 : K.G.back(u01(el / 0.3))) * (p.big && el > p.at[0] ? 1 + 0.16 * out(u01((el - p.at[0]) / 0.2)) : 1); }
kind('yd_dome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 비친 막: 어두운 바닥, 초록 빛, 둘레의 고리
  var G = K.G, el = f * p.dur, Z = p.at[p.at.length - 1], a = Math.min(1, el / 0.12, (p.dur - el) / 0.8) * (el > Z ? 0.5 + 0.5 * (1 - u01((el - Z) / 0.1)) : 1), R = ydR(p, V, el), pulse = 0, low = V.calmN || V.lite || V.fxK < 1;
  if (!(a > 0)) return; y += 4;
  p.at.forEach(function (T) { var d = el - T; if (T < Z && d >= 0 && d < 0.4) pulse = Math.max(pulse, 1 - d / 0.4); });
  G.soft(g, x, y, R * 1.3, '#04200e', a * 0.62, 0.6);
  G.glow(g, x, y, R * 1.05, '#2fd060', a * (0.2 + 0.25 * pulse), 0.6);
  G.ring(g, x, y, R, '#5ae87a', a * 0.75, { w: 1.8 + 2 * pulse, sq: 0.6 });
  G.ring(g, x, y, R * 0.62, '#3adf6a', a * 0.4, { w: 1.2, sq: 0.6 });
  if (!low) G.embers(g, x, y, R * 1.7, 40, V.calmN ? 0 : time, 4, '#9affa8', 10, a * 0.9);
} });
kind('yd_shell', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 몸 위로 덮이는 둥근 지붕: 윗막과 세로 줄, 도는 빛 한 줄
  var G = K.G, el = f * p.dur, Z = p.at[p.at.length - 1], a = Math.min(1, el / 0.12, (p.dur - el) / 0.8) * (el > Z ? 0.4 + 0.6 * (1 - u01((el - Z) / 0.1)) : 1), R = ydR(p, V, el), H = R * 0.86, pulse = 0, t = V.calmN ? 0 : time, k;
  if (!(a > 0)) return; y += 4;
  p.at.forEach(function (T) { var d = el - T; if (T < Z && d >= 0 && d < 0.4) pulse = Math.max(pulse, 1 - d / 0.4); });
  G.glow(g, x, y - H * 0.45, R * 0.9, '#3adf6a', a * (0.1 + 0.16 * pulse), 0.8);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  [['#1fae4a', 5, 0.2], ['#5ae87a', 1.8 + pulse * 1.6, 0.7], ['#c8ffd0', 0.7, 0.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); g.ellipse(x, y, R, H, 0, PI, PI2); g.stroke(); });
  g.strokeStyle = '#7aff8a'; g.lineWidth = 1; g.globalAlpha = a * 0.38;
  for (k = 0; k < 3; k++) { var ph = Math.abs(sin(t * 0.5 + k * PI / 3)); g.beginPath(); g.ellipse(x, y, R * ph, H, 0, PI, PI2); g.stroke(); }      // 천천히 도는 세로 줄
  g.globalAlpha = a * 0.3; g.beginPath(); g.ellipse(x, y - H * 0.5, R * 0.86, R * 0.86 * 0.3, 0, 0, PI2); g.stroke();
  g.strokeStyle = '#e8ffe8'; g.lineWidth = 1.6; g.globalAlpha = a * 0.55; g.beginPath(); g.ellipse(x, y, R * 0.8, H * 0.8, 0, PI * 1.2, PI * 1.34); g.stroke();      // 어깨의 빛
  if (pulse > 0 && !V.calmN) { g.strokeStyle = '#e8ffe8'; g.lineWidth = 2.4 * pulse; g.globalAlpha = a * pulse; g.beginPath(); g.ellipse(x, y - H * (1 - pulse), R * Math.sqrt(1 - (1 - pulse) * (1 - pulse)), R * 0.3 * Math.sqrt(1 - (1 - pulse) * (1 - pulse)), 0, 0, PI2); g.stroke(); }      // 박자마다 지붕을 타고 오르는 고리
  g.restore();
  if (p.big && el > p.at[0]) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#c8ffd0'; g.lineWidth = 1.4; g.globalAlpha = a * 0.55 * u01((el - p.at[0]) / 0.2); g.beginPath(); g.ellipse(x, y, R * 0.8, H * 0.8, 0, PI, PI2); g.stroke(); g.restore(); }      // 각성의 둘째 겹
} });
kind('yd_lift', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적 하나마다: 발밑의 땅덩이가 뜯겨 함께 떠오르고, 던진 뒤에는 떨어져 부서진다
  var G = K.G, o = at(V, p), el = f * p.dur, T = p.T, up = out(u01(el / 0.32)) * (p.T2 && el > p.T2 ? 1.5 : 1), held = el < T, a = Math.min(1, el / 0.1), fall = u01((el - T) / 0.16), t = V.calmN ? 0 : time, i, hx = p.hx, hy = p.hy, tail = 1 - u01((el - (p.dur - 0.8)) / 0.8);
  G.soft(g, hx, hy + 7, 10, '#0a1206', a * 0.75 * tail, 0.45);      // 뜯긴 자리
  if (held) { G.pool(g, hx, hy + 6, 12, '#7aff8a', a * 0.7); if (!V.calmN) G.pillar(g, hx, hy + 6, 7, 22 + up * 12, '#7aff8a', a * 0.4);
    g.save(); g.globalAlpha = a; ydSlab(g, o[0], o[1] + 10 - up * 8 - sin(t * 3 + p.k) * 1.2, 9);
    if (!V.calmN) for (i = 0; i < 3; i++) { var q = (t * 0.9 + hs(i, p.k + 2)) % 1; g.globalAlpha = a * (1 - q); g.fillStyle = i % 2 ? '#7a6a50' : '#4f9a44'; g.fillRect(o[0] - 7 + i * 6, o[1] + 12 - up * 8 + q * 12, 1.6, 1.6); }      // 떨어지는 흙 부스러기
    g.globalAlpha = a; for (i = 0; i < (p.lean ? 2 : 3); i++) { var an = i * PI2 / 3 + t * 1.6 + p.k; ydRock(g, o[0] + cos(an) * 15, o[1] - 6 - up * 9 + sin(an) * 5, 2 + hs(i, 7) * 1.4, i % 2); }
    g.restore(); }
  else { g.save(); g.globalAlpha = tail; if (fall < 1) ydSlab(g, hx, hy + 10 - 9 * (1 - fall * fall), 9); else { ydSlab(g, hx - 3, hy + 9, 5.5); ydRock(g, hx + 6, hy + 8, 3, 1); ydRock(g, hx - 8, hy + 10, 2.2, 0); } g.restore();
    if (fall >= 1 && !V.calmN) { var d = u01((el - T - 0.16) / 0.5); if (d < 1) G.dust(g, hx, hy + 9, d, p.k + 2, 0.55 * (1 - d), false, ['#6a5a44', '#a8987a', '#d8ccb0']); } }
} });
kind('yd_push', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내던지기: 적마다 밖으로 밀고 나가는 초록 초승달, 꼬리를 끌며 날아가 떨어지는 돌
  var G = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, R = p.big ? 80 : 64, q = u01(el / 0.5), i, an, d, tail = 1 - u01((el - (p.dur - 0.7)) / 0.7);
  y += 4; G.ring(g, x, y, 12 + R * out(q), '#3adf6a', (1 - q) * 0.75, { w: 3 * (1 - q) + 1, sq: 0.6 });
  q = u01((el - 0.1) / 0.5); if (q > 0 && q < 1) G.ring(g, x, y, 8 + R * 0.7 * out(q), '#3adf6a', (1 - q) * 0.7, { w: 2.4, sq: 0.6 });
  if (el < 0.3 && !V.calmN) { q = el / 0.3; G.flare(g, x + p.s * 6, y - 8, 7 * (1.3 - q * 0.5), '#7aff8a', (1 - q) * 0.8, 0.4); }      // 내민 손바닥 앞의 작은 빛
  (p.pts || []).forEach(function (b, k) { var ang = Math.atan2((b[1] - y) * 1.3, b[0] - x), h = u01(el / 0.36), dd = 26 * out(h);
    ydCres(g, b[0] + cos(ang) * (8 + dd), b[1] - 5 + sin(ang) * (8 + dd), ang, p.big ? 19 : 16, 1.05, p.big ? 8 : 6.5, 1 - h * h);
    if (h < 1 && !V.calmN) { G.streak(g, b[0] - cos(ang) * 6, b[1] - 5 - sin(ang) * 6, b[0] + cos(ang) * dd, b[1] - 5 + sin(ang) * dd, 2, '#3adf6a', (1 - h) * 0.45);  } });
  d = u01(el / 0.5); for (i = 0; i < (low ? 5 : 9); i++) { an = i / 9 * PI2 + 0.4; var r0 = 20 + 10 * hs(i, 3), r1 = R * (0.95 + 0.3 * hs(i, 5)), rr = r0 + (r1 - r0) * out(d), rx = x + cos(an) * rr, ry = y + sin(an) * rr * 0.6 - (1 - d) * 14 - 12 * sin(PI * d), sz = 2.4 + 2 * hs(i, 7);
    if (d < 1 && !V.calmN) G.streak(g, x + cos(an) * (rr - 16 * (1 - d)), y + sin(an) * (rr - 16 * (1 - d)) * 0.6 - (1 - d) * 14 - 12 * sin(PI * Math.max(0, d - 0.12)), rx, ry, 1.8, '#3adf6a', (1 - d) * 0.6);
    if (d >= 1) G.shadow(g, rx, ry + sz * 0.8, sz * 1.3, 0.3 * tail);
    g.save(); g.globalAlpha = tail; ydRock(g, rx, ry, sz, i % 2); g.restore();
    if (d >= 1 && !V.calmN && !low) { q = u01((el - 0.5) / 0.45); if (q < 1) G.dust(g, rx, ry + 3, q, i + 5, 0.5 * (1 - q), false, ['#6a5a44', '#a8987a', '#d8ccb0']); } }
} });
[false, true].forEach(function (big) {
  K.reg('yoda', big, { motion: big ? '두 겹의 막으로 띄우고 내던지기' : '손바닥으로 띄우고 내던지기',
    cast: function (c) { start(c, '#7aff8a', 'sink'); c.sfx('magic'); var B = DS.SKILLS[c.id].beats, Z = B[B.length - 1], s = c.dx < -0.01 ? -1 : 1, k = 0; c.ydS = s; c.ydIds = [];
      c.ydAll = [c.fx('yd_dome', { x: c.ux, y: c.uy, big: big, at: B, dur: Z + 2.4 }), c.fx('yd_shell', { x: c.ux, y: c.uy, big: big, at: B, dur: Z + 2.4 }),
        c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '음…', s: s, c: ['#0a3a14', '#f0fff0', '#0a3a14'], dur: Math.min(0.7, Z - 0.05) })];
      c.who(false, function (tx, ty, j, u) { c.ydAll.push(c.fx('yd_lift', { x: tx, y: ty, tid: u && u.id, lx: tx, ly: ty, hx: tx * 16 + 8, hy: ty * 16 + 4, k: k++, T: Z - 0.08, T2: big ? B[0] - 0.08 : 0, lean: c.lite, d: 0.08, dur: Z + 2.2 }));
        var w = u && c.V.vu[u.id]; if (w && !c.calm) { if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: Z + 0.12, amp: big ? 13 : 11, dx: 0, dy: 0, ox: 0, oy: 0 }; c.ydIds.push(u.id); } }, 8);
      K.G.buzz(c, 12); },
    beat: function (c, i, L) { var pts = [];
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.6, ['#3adf6a', '#8a7a62', '#a8987a'], c.lite ? 2 : 3, { spd: 50, up: 30, life: 0.45 }); if (!L) c.ring(tx, ty + 0.2, 12, '#7aff8a', { dur: 0.4, w: 1.6 }); }, 8);
      if (L) { (c.ydAll = c.ydAll || []).push(c.fx('yd_push', { x: c.ux, y: c.uy, pts: pts, big: big, s: c.ydS || 1, dur: 2.2 })); c.boom('quakeHit').flash('#7aff8a', 0.04).stop(0.07); K.G.buzz(c, [80, 40, 150]); } else K.G.buzz(c, 24);
      c.sfx(L ? 'shieldSlam' : 'wind').shake(L ? (big ? 0.4 : 0.3) : 0.12); },
    cancel: function (c) { (c.ydAll || []).forEach(function (o) { if (o) o.dur = 0; }); (c.ydIds || []).forEach(function (id) { var w = c.V.vu[id]; if (w && w.skp && w.skp.k === 'rise') w.skp = null; }); } });
});
// ───────── 다스 베이더 · 쥔 손 하나에 목이 걸려 떠오른 적들 ─────────
//   둘째 마당 다시 그리기 (통합 세션의 검수: 손이 덩어리로 보였다). 손을 적 머리 위에 띄우지 않는다.
//   쓰는 이가 내민 장갑 낀 손이 천천히 쥐어지고 (dv_aura), 그 손에서 적까지 조이는 힘의 고리가 줄지어 달려간다 (dv_link).
//   적은 공중에 들리고, 비쳐 보이는 큰 손가락들이 그 몸을 둘러 쥔다: 박자마다 더 조이고 잔돌이 함께 떠오른다 (dv_grip).
//   끌려오는 적은 흙먼지 줄을 남긴다 (dv_drag). 끝 박자에 기본은 손이 풀리며 어둠이 터지고, 각성은 내리꽂아 붉은 금이 간다 (dv_crush). 붓은 K.G
function dvLift(c, id, dur, amp) { var w = c.V.vu[id]; if (!w || c.calm) return; if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: dur, amp: amp, dx: 0, dy: 0, ox: 0, oy: 0 }; }      // 적의 몸을 잠깐 띄운다 (그림만)
function dvFist(g, grip, red) {      // 쓰는 이가 내민 작은 손: 쥘수록 손가락이 말린다
  var i, k = '#050508', m = '#34344a', l = red ? '#ff5a4a' : '#9a9ab4';
  ob(g, 0, 0, 5.6, 4.6, k); ob(g, 0, -0.3, 4.6, 3.6, m); ob(g, -1, -1.4, 2.6, 1.2, '#4a4a5c');
  for (i = 0; i < 4; i++) { var fx = 3.4 + (1 - grip) * 3.4, fy = -3 + i * 2; ob(g, fx, fy, 2.4 - grip * 0.6, 1.3, k); ob(g, fx, fy - 0.2, 1.8 - grip * 0.6, 0.9, m); }
  g.fillStyle = k; g.fillRect(-9, -3.4, 4.6, 6.8); g.fillStyle = '#1a1a24'; g.fillRect(-8.6, -2.8, 4, 5.6); g.fillStyle = l; g.fillRect(-5, -2.8, 1, 5.6);
}
kind('dv_aura', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이: 발밑의 검은 숨결, 숨소리의 고리, 내민 손
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.5), i, q, col = p.big ? '#ff3a3a' : '#b0b0c8', n = 0, T = p.at;
  if (!(a > 0)) return; for (i = 0; i < T.length; i++) if (el >= T[i]) n = i + 1;
  G.soft(g, x, y + 6, 24, '#050508', a * 0.75, 0.5); G.glow(g, x, y + 4, 17, col, a * (0.16 + 0.1 * sin(el * 4)), 0.5);
  for (i = 0; i < 2; i++) { q = ((el * 0.7 + i * 0.5) % 1); G.ring(g, x, y + 6, 6 + 22 * q, col, a * (1 - q) * 0.45, { w: 1.3, sq: 0.5, core: false }); }
  var grip = Math.min(1, 0.15 + 0.28 * n + 0.1 * out(u01(el / T[0]))), hx = x + cos(p.a) * 10, hy = y - 11 + sin(p.a) * 6;
  G.glow(g, hx, hy, 9, col, a * (0.3 + 0.25 * grip));
  g.save(); g.translate(hx, hy); g.rotate(p.a); if (cos(p.a) < -0.01) g.scale(1, -1); g.scale(1.5, 1.5); g.globalAlpha = a; dvFist(g, grip, true); g.restore();
} });
kind('dv_link', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 손에서 목으로 달려가는 조이는 힘의 고리
  var G = K.G, el = f * p.dur, o = at(V, p), a = Math.min(1, el / 0.25, (p.dur - el) / 0.25), x0 = x + cos(p.a) * 14, y0 = y - 11 + sin(p.a) * 8, x1 = o[0], y1 = o[1] - 26, an = Math.atan2(y1 - y0, x1 - x0), i, q, col = p.big ? '#ff5a4a' : '#ff8a7a', n = V.lite ? 4 : 7, sq = 1;
  if (!(a > 0) || V.calmN) return; p.at.forEach(function (T) { var d = el - T; if (d >= 0 && d < 0.2) sq = 1.6 - 0.6 * (d / 0.2); });
  for (i = 0; i < n; i++) { q = (el * 1.5 * sq + i / n) % 1; var px = x0 + (x1 - x0) * q, py = y0 + (y1 - y0) * q, r = (10 - 3.5 * q) * (0.8 + 0.2 * sin(el * 9 + i)), al = a * sin(PI * q);
    g.save(); g.translate(px, py); g.rotate(an); g.globalAlpha = al * 0.8; g.strokeStyle = '#050508'; g.lineWidth = 4.4; g.beginPath(); g.ellipse(0, 0, 2.6, r, 0, 0, PI2); g.stroke();
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 2.6, r, 0, 0, PI2); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.7; g.stroke(); g.restore(); }
  K.G.streak(g, x0, y0, x1, y1, 1.4, col, a * 0.35);
} });
// 적을 위에서 덮어 쥔 큰 장갑 손 (검수: 손이 작고 어두워 풀밭에 묻혔다). 소매 · 손등 · 네 손가락이 우리처럼 적을 둘러싼다: 뒤의 두 손가락과 손등은 dv_palm (몸 뒤),
//   앞의 두 손가락은 dv_grip (몸 앞). 어두운 장갑에 밝은 테, 마디와 손끝과 힘줄에 붉은 빛. 박자마다 손끝이 안으로 죄인다
function dvTight(p, el) { var T = p.at, n = 0, last = -9, i; for (i = 0; i < T.length; i++) if (el >= T[i]) { n = i + 1; last = T[i]; } var sq = u01((el - last) / 0.18); return { n: n, sq: sq, t: Math.min(1, 0.26 * n + 0.12 * out(u01(el / 0.3))) - (n ? 0.1 * (1 - out(sq)) : 0) }; }
function dvFinger(g, P, w, a, red, lit) {      // 손가락 하나: 검은 테, 장갑, 밝은 테, 마디, 붉게 빛나는 손끝
  var i; g.lineCap = 'round'; g.lineJoin = 'round';
  [['#050508', w + 2.6, 1], ['#34344a', w, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); });
  g.strokeStyle = '#d8d8f0'; g.lineWidth = 1; g.globalAlpha = a * 0.9; g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0] - w * 0.32, P[i][1] - w * 0.1); g.stroke();
  g.globalAlpha = a; ob(g, P[1][0], P[1][1], w * 0.62, w * 0.62, '#050508'); ob(g, P[1][0], P[1][1], w * 0.36, w * 0.36, red);      // 마디
  var T = P[P.length - 1], Q = P[P.length - 2], an = Math.atan2(T[1] - Q[1], T[0] - Q[0]); fr(g, T[0], T[1], an, function () { g.globalAlpha = a; poly(g, [[-1, -w * 0.62], [w * 1.1, 0], [-1, w * 0.62]], '#050508'); poly(g, [[-0.4, -w * 0.36], [w * 0.74, 0], [-0.4, w * 0.36]], red); });
  if (lit > 0) K.G.glow(g, T[0], T[1], w * 1.5, red, a * lit);
}
kind('dv_palm', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 몸 뒤: 어둠의 자리, 소매와 손등, 뒤의 두 손가락
  var G = K.G, el = f * p.dur, o = at(V, p), a = Math.min(1, el / 0.22, (p.dur - el) / 0.2), D = dvTight(p, el), red = p.big ? '#ff3a3a' : '#ff6a5a', rise = out(u01(el / 0.3)), cx = o[0], cy = o[1] - 6 - 9 * rise + (V.calmN ? 0 : sin(el * 5) * 1.2), drop = 26 * (1 - out(u01(el / 0.22))), i; if (!(a > 0)) return;
  G.shadow(g, o[0], o[1] + 3, 12, 0.5 * a); G.soft(g, cx, cy - 6, 30, '#050508', a * 0.5); G.glow(g, cx, cy - 10, 24, red, a * (0.14 + 0.2 * (D.n ? 1 - D.sq : 0)));
  g.save(); g.translate(cx, cy - drop);
  for (i = -1; i <= 1; i += 2) dvFinger(g, [[i * 5, -17], [i * 9.5, -5], [i * (7.5 - 4.5 * D.t), 8]], 4.4, a * 0.92, red, 0);      // 뒤의 두 손가락
  g.globalAlpha = a; poly(g, [[-11, -42], [11, -42], [11, -30], [-11, -30]], '#050508'); poly(g, [[-9.6, -41], [9.6, -41], [9.6, -31], [-9.6, -31]], '#20202c'); g.fillStyle = red; g.fillRect(-9.6, -34, 19.2, 1.6); g.fillStyle = '#d8d8f0'; g.fillRect(-9.6, -41, 1.2, 10);      // 소매 끝
  poly(g, [[-15, -31.4], [15, -31.4], [19.6, -15], [-19.6, -15]], '#050508'); poly(g, [[-13.4, -30], [13.4, -30], [17.4, -16.4], [-17.4, -16.4]], '#34344a'); poly(g, [[-13.4, -30], [13.4, -30], [14.4, -26.6], [-14.4, -26.6]], '#4e4e68');      // 손등
  g.strokeStyle = '#d8d8f0'; g.lineWidth = 1.1; g.globalAlpha = a * 0.9; g.beginPath(); g.moveTo(-13.4, -30); g.lineTo(-17.4, -16.4); g.stroke();
  g.strokeStyle = red; g.lineWidth = 1; g.globalAlpha = a * (0.6 + 0.4 * (D.n ? 1 - D.sq : 0)); for (i = -1.5; i <= 1.5; i++) { g.beginPath(); g.moveTo(i * 3, -29); g.lineTo(i * 9.4, -17.4); g.stroke(); }      // 힘줄의 붉은 빛
  g.restore();
} });
kind('dv_grip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 몸 앞: 앞의 두 손가락, 함께 떠오른 잔돌, 조이는 순간의 번개
  var G = K.G, el = f * p.dur, o = at(V, p), a = Math.min(1, el / 0.22, (p.dur - el) / 0.2), D = dvTight(p, el), i, low = V.calmN || V.lite || V.fxK < 1, red = p.big ? '#ff3a3a' : '#ff6a5a', rise = out(u01(el / 0.3)), cx = o[0], cy = o[1] - 6 - 9 * rise + (V.calmN ? 0 : sin(el * 5) * 1.2), drop = 26 * (1 - out(u01(el / 0.22)));
  if (!(a > 0)) return;
  if (!low) { g.save(); g.globalAlpha = a; for (i = 0; i < 5; i++) { var an = i * PI2 / 5 + el * 0.9, rr = 25 + 4 * hs(i, 3), px = cx + cos(an) * rr, py = o[1] + 2 - Math.min(1, el / 0.5) * (10 + 16 * hs(i, 5)) + sin(el * 3 + i) * 2 + sin(an) * 5, sz = 1.6 + 1.6 * hs(i, 7); poly(g, [[px - sz, py + sz * 0.3], [px - sz * 0.2, py - sz], [px + sz, py - sz * 0.2], [px + sz * 0.5, py + sz]], '#1a1a22'); poly(g, [[px - sz * 0.8, py + sz * 0.1], [px - sz * 0.2, py - sz * 0.8], [px + sz * 0.7, py - sz * 0.2]], '#7a7a8c'); } g.restore(); }      // 떠오른 잔돌
  g.save(); g.translate(cx, cy - drop);
  for (i = -1; i <= 1; i += 2) dvFinger(g, [[i * 15, -16], [i * (20 - 3 * D.t), -3], [i * (12.5 - 8 * D.t), 10]], 5, a, red, 0.5 + 0.5 * (D.n ? 1 - D.sq : 0));      // 앞의 두 손가락: 박자마다 손끝이 안으로 죈다
  g.restore();
  if (D.n && D.sq < 1 && !V.calmN) { for (i = 0; i < (low ? 1 : 3); i++) { var ba = hs(i, D.n * 7 + Math.floor(el * 30)) * PI2; G.bolt(g, cx + cos(ba) * 14, cy - 4 + sin(ba) * 12, cx + cos(ba) * 30, cy - 4 + sin(ba) * 22, red, a * (1 - D.sq), D.n * 5 + i + Math.floor(el * 30), { jit: 3, w: 1.2, fork: 0, segs: 4 }); }
    G.ring(g, cx, cy - 4, 14 + 16 * (1 - out(D.sq)), red, a * (1 - D.sq) * 0.9, { w: 2, sq: 0.9 }); }      // 조이는 순간
} });
kind('dv_drag', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끌려오는 적이 남기는 흙먼지 줄
  var G = K.G, a = 1 - f, o = at(V, p); if (V.calmN) return;
  (p.pts || []).forEach(function (b, k) { var dx = o[0] - b[0], dy = o[1] - b[1], L = Math.sqrt(dx * dx + dy * dy) || 1, i; if (L < 6) return;
    for (i = 1; i <= 3; i++) G.soft(g, b[0] - dx / L * i * 7, b[1] + 7 - dy / L * i * 7, 6 + i, '#cbb48c', a * 0.5 * (1 - i / 4), 0.5);
    G.streak(g, b[0] - dx / L * 26, b[1] - 6 - dy / L * 26, b[0], b[1] - 6, 1.6, p.big ? '#ff8a7a' : '#d8d8ec', a * 0.7); });
} });
kind('dv_crush', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝 박자: 기본은 풀려나며 터지는 어둠, 각성은 내리꽂힌 자리의 붉은 금과 흙먼지 기둥
  var G = K.G, el = f * p.dur, o = at(V, p), low = V.calmN || V.lite || V.fxK < 1, col = p.big ? '#ff3a3a' : '#c8c8e0', cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, q, i, an, R = p.big ? 46 : 34;
  G.soft(g, o[0], o[1] + 6, R * 1.2, '#050508', a * 0.7, 0.55);
  if (p.big) G.crack(g, o[0], o[1], R * (V.calmN ? 1 : out(el / 0.14)), 7, a, cool < 0.85 ? '#ff3a3a' : null); else G.crack(g, o[0], o[1], R * 0.7 * (V.calmN ? 1 : out(el / 0.14)), 11, a * 0.8, null);
  q = u01(el / 0.5); G.ring(g, o[0], o[1] + 4, 8 + R * 1.25 * out(q), col, (1 - q) * 0.95, { w: 4 * (1 - q) + 1, sq: 0.55 });
  q = u01((el - 0.09) / 0.5); if (q > 0) G.ring(g, o[0], o[1] + 4, 6 + R * 0.8 * out(q), '#050508', (1 - q) * 0.8, { w: 3, sq: 0.55, core: false });      // 뒤따르는 검은 고리
  if (el < 0.3 && !V.calmN) { q = el / 0.3; G.glow(g, o[0], o[1] - 6, 26 * (0.5 + q), col, (1 - q) * 0.7); G.lines(g, o[0], o[1] - 4, 12 + 24 * out(q), 26 + 42 * out(q), low ? 7 : 12, 9, p.big ? '#ffd0d0' : '#ffffff', (1 - q) * 0.7, 0.7); }
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.42); if (h < 1 && !V.calmN) { G.flare(g, b[0], b[1] - 5, 9 * (1 + h), p.big ? '#ffd0d0' : '#ffffff', (1 - h) * 0.85, k); G.ring(g, b[0], b[1] + 4, 4 + 10 * out(h), col, (1 - h) * 0.8, { w: 1.5 }); } });
  if (!low && el < 0.8) G.debris(g, o[0], o[1] + 4, el / 0.8, 5, '#6a6a78', { n: p.big ? 9 : 5, r: R * 0.8, h: p.big ? 28 : 16, s: 2.6, dark: '#15151c' });
  q = u01((el - 0.06) / 0.7); if (q > 0 && q < 1 && !V.calmN) { if (p.big) G.dust(g, o[0], o[1] + 2, q, 3, 0.8 * (1 - q * q), true, ['#3a3a46', '#6a6a7a', '#a4a4b4']); for (i = 0; i < (low ? 2 : 4); i++) { an = i / 4 * PI2 + 0.6; G.dust(g, o[0] + cos(an) * R * 0.7, o[1] + 8 + sin(an) * R * 0.36, q, i * 3 + 2, 0.65 * (1 - q * q), false, ['#3a3a46', '#6a6a7a', '#a4a4b4']); } }      // 흙먼지는 0.7초 안에 걷힌다
  if (!low) G.embers(g, o[0], o[1] + 4, R * 1.4, 26, time, 3, p.big ? '#ff6a4a' : '#b0b0c8', 7, a * 0.8);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('darthvader', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('darthvader', big, { motion: big ? '붉은 손으로 끌어와 내리꽂기' : '보이지 않는 손으로 목을 쥐어 끌기',
    cast: function (c) { start(c, '#ff3a3a', 'rise'); c.sfx('dark'); var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy]; if (!q) q = [c.cx, c.cy];
      var an = Math.atan2(q[1] - c.uy, q[0] - c.ux), tr = { tid: id, lx: q[0], ly: q[1] };
      c.dvAll = [c.fx('dv_aura', { x: c.ux, y: c.uy, a: an, big: big, at: B, dur: Z + 0.9 }),
        c.fx('dv_link', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], a: an, big: big, at: B, dur: Z + 0.1 }),
        c.fx('dv_palm', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], big: big, at: B, dur: Z + 0.12, d: 0.12 }),
        c.fx('dv_grip', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], big: big, at: B, dur: Z + 0.12, d: 0.12 })];
      if (id != null) c.at(0.2, function () { if (!c.dvOff) dvLift(c, id, Z - 0.1, 9); }); K.G.buzz(c, 14); },
    beat: function (c, i, L) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy], pts = []; if (!q) return;
      if (L) (c.dvAll = c.dvAll || []).push(c.fx('dv_crush', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], big: big, pts: pts, dur: 2.3 }));      // 끝내기의 큰 조각을 먼저
      c.hits(function (tx, ty, j, u) { if (!u || u.id !== id) pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.8, big ? ['#ff3a3a', '#ffd0d0'] : ['#9a9aa8', '#ffffff'], c.lite ? 2 : 3, { spd: 30, up: 20, life: 0.4 }); }, 6);
      if (!i) c.fx('dv_drag', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], big: big, pts: pts, dur: 0.6 });
      c.sfx(L ? 'slam' : 'curse').shake(L ? (big ? 0.42 : 0.32) : 0.14).stop(L ? 0.08 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 26);
      if (L) c.boom('quakeHit').flash(big ? '#ff8a7a' : '#e8e8f4', big ? 0.09 : 0.06); },
    cancel: function (c) { c.dvOff = true; (c.dvAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});
// ───────── 웬즈데이 · 적들 사이를 꿰매는 검은 실 ─────────
var wdInk = '#100a20', wdRim = '#ecd5ff', wdViolet = '#b563ff';
function wdSilk(g, w, lit) {
  g.lineWidth = w + 1; g.strokeStyle = lit ? '#faacff' : '#cc9cff'; g.stroke();
  g.lineWidth = w; g.strokeStyle = wdInk; g.stroke();
  if (lit) { g.lineWidth = 0.85; g.strokeStyle = wdViolet; g.stroke(); }
}
function wdPin(g, x, y, angle, size) {
  g.save(); g.translate(x, y); g.rotate(angle); g.scale(size, size);
  poly(g, [[-4,-1],[-2,-3],[3,-3],[6,-2],[27,0],[6,2],[3,3],[-2,3],[-4,1]], wdInk);
  poly(g, [[-3,-1],[-2,-2],[3,-2],[6,-1],[26,0],[6,1],[3,2],[-2,2],[-3,1]], '#a38acb');
  poly(g, [[-3,0],[-2,-2],[3,-2],[6,-1.3],[26,0]], '#fffaf4');
  ob(g, 0.6, 0, 2.7, 1.1, wdInk);
  star(g, 23, 0, 3.2, '#fffbea'); g.restore();
}
kind('wd_needle', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var q = V.calmN ? 1 : out(f / 0.68), snap = V.calmN ? 0 : out((f - 0.72) / 0.28);
  g.save(); g.translate(x, y); g.scale(p.dir, 1); g.globalAlpha *= env(f, 0.2, 0.12);
  var px = -15 - q * 6 + snap * 23, py = 2 - q * 13 + snap * 9;
  if (p.big) {
    // 바늘귀에서 펼친 깃을 당길 때 접어 두 번째 박자의 날갯짓으로 잇는다.
    var spread = q * (1 - snap);
    g.save(); g.translate(px, py); g.scale(-spread, spread);
    for (var k = -1; k <= 1; k++) {
      g.save(); g.rotate(-0.58 + k * (0.18 + 0.31 * spread));
      g.scale(k ? 0.79 : 1, 1);
      poly(g, [[0,0],[9,-3],[17,-4],[15,-2],[20,-4],[27,-2],[23,1],[15,3],[13,2],[14,3],[8,3]], wdInk);
      g.strokeStyle = '#e4deff'; g.lineWidth = 0.74; g.stroke();
      poly(g, [[0,0],[11,-1],[23,-1.6],[10,0.6]], '#9974e4');
      g.restore();
    }
    g.restore();
  }
  g.beginPath(); g.moveTo(-2, 0); g.bezierCurveTo(-28, 7, -45, -16, -23, -11);
  g.bezierCurveTo(-10, -5, -21, 5, px, py); wdSilk(g, 1.6);
  wdPin(g, px, py, -1.48 + 0.9 * q + 0.45 * snap, (p.big ? 1.42 : 1.2) * q);
  g.restore();
} });
kind('wd_thread', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = f * p.dur, n = p.pts.length, calm = V.calmN, lean = calm || V.lite || V.fxK < 1;
  var lit = p.poison, head = lit || calm ? n : t * n / p.span, pull = lit ? out(t / 0.15) : 0;
  var a = lit ? u01((1 - f) * 3) : 1, ax = x + 5 * p.dir, ay = y - 1;
  g.save(); g.globalAlpha *= a; g.lineCap = 'round';
  for (var i = 0; i < n && i < head; i++) {
    // 바늘귀와 실 끝이 같은 곡선을 따라가고, 맞은 이의 허리에서 매듭이 닫힌다.
    var b = at(V, p.pts[i]), dx = b[0] - ax, dy = b[1] + 5 - ay, u = Math.min(1, head - i);
    var sag = (i % 2 ? -1 : 1) * (calm ? 1 : 8 * (1 - pull)), bend = Math.abs(dy) > Math.abs(dx);
    var hx = bend ? sag : 0, hy = bend ? 0 : sag;
    var bx = ax + dx * u + 2 * hx * u * (1 - u), by = ay + dy * u + 2 * hy * u * (1 - u);
    g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + u * (dx / 2 + hx), ay + u * (dy / 2 + hy), bx, by);
    var wave = lit ? u01(t * n / 0.32 - i) : 0;
    wdSilk(g, 1.9, wave > 0);
    if (u < 1) {
      wdPin(g, bx, by, Math.atan2(dy + 2 * hy * (1 - 2*u), dx + 2 * hx * (1 - 2*u)), 0.67);
      break;
    }
    if (wave > 0 && wave < 1 && !calm) star(g, ax + dx * wave, ay + dy * wave, 4, '#fffaff');
    ax = bx; ay = by;
    var age = t - (i + 1) * p.span / n, w = 6.8 - 2.4 * pull;
    g.save(); g.translate(bx, by); g.rotate(i % 2 ? 0.24 : -0.24);
    g.beginPath(); g.moveTo(0, 0);
    for (var j = -1; j <= 1; j += 2) {
      g.bezierCurveTo(j*w, -7, j*w*1.28, 4, 0, 0);
      g.lineTo(j*w*0.6, 4 - pull); g.moveTo(0, 0);
    }
    wdSilk(g, 1.3);
    if (!lit && age < 0.14 && !calm) star(g, 0, 0, 6 * (1 - age / 0.14), '#fffbea');
    if (wave > 0) {
      var drop = calm ? 0 : out((t - 0.25 - i * 0.04) / 0.55);
      g.translate(0, 10 * drop);
      poly(g, [[0,-5],[-3,0],[-2,3],[0,4],[2,3],[3,0]], wdInk);
      ob(g, 0, 0.8, 2.15, 2.45, '#cb55fa'); ob(g, -0.65, 0, 0.85, 1.1, wdRim);
      if (!lean && drop < 1) for (j = -1; j <= 1; j += 2) {
        g.fillStyle = wdRim; g.fillRect(j * (3 + 7 * drop), -3 - 5 * sin(drop * PI), 1.5, 1.5);
      }
    } else ob(g, 0, 0, 1.35, 1.35, wdRim);
    g.restore();
  }
  g.restore();
} });
kind('wd_crows', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var lean = V.lite || V.fxK < 1 || V.calmN;
  p.pts.forEach(function (pt, i) {
    var pos = at(V, pt), q = u01((f - 0.035 * i) / 0.87), fly = V.calmN ? 0 : 1 - out(q / 0.39);
    var peck = V.calmN ? 0 : sin(PI * u01((q - 0.3) / 0.26)), rise = V.calmN ? 0 : u01((q - 0.56) / 0.44);
    g.save(); g.translate(pos[0], pos[1] + 4); g.scale(pt.side, 1);
    g.save(); g.globalAlpha *= env(q, 0.14, 0.31);
    var size = p.pts.length > 2 ? 0.7 : 0.9; g.scale(size, size);
    g.translate(-6 - 14 * fly - 12 * rise, -3 - 30 * fly - rise * rise * 36);
    g.rotate(peck * 0.71 - rise * 0.48);
    // 머리를 숙여 매듭을 쪼는 동안에는 날개를 등으로 접는다.
    poly(g, [[-10,2],[-4,-1],[1,-4],[3,-7],[6,-7],[7,-5],[11,-3],[6,-3],[4,1],[1,3],[-3,2],[-8,5],[-6,2]], wdInk);
    g.lineWidth = 0.73; g.strokeStyle = '#e0bcff'; g.stroke();
    g.fillStyle = '#ffde7b'; g.fillRect(4,-5.6,1.5,1.5);
    g.rotate((fly + rise) * (1 + 0.68 * sin(28*q)));
    poly(g, [[2,0],[-2,1],[-10,-2],[-7,-2],[-12,-5],[-9,-5],[-13,-9],[-5,-6],[0,-4]], wdInk);
    g.stroke(); poly(g, [[0,-3],[-4,-2],[-8,-6],[-4,-4]], '#7453ac'); g.restore();
    if (!lean && q > 0.48) {
      var r = (q - 0.48) / 0.52;
      g.globalAlpha *= env(r, 0.18, 0.3); g.translate(-13 + 7 * sin(5*r+i), -8 + 20*r);
      g.rotate(2*r + i);
      poly(g, [[0,-8],[3,-5],[3,-2],[1,0],[3,-1],[2,2],[0,4],[-2,2],[-2,-3]], wdInk);
      g.strokeStyle = '#d29bff'; g.lineWidth = 0.7; g.stroke();
      g.beginPath(); g.moveTo(0, 6); g.lineTo(0, -5); g.stroke();
    }
    g.restore();
  });
} });
// 둘째 마당 다시 그리기 (바늘 · 실 · 까마귀는 그대로 두고, 타격과 여운을 이 영웅의 것으로): 쓰는 동안 발밑과 적들 밑에 보랏빛 어둠이 깔린다 (wd_gloom).
//   꿰는 박자에는 흰 번쩍임 대신 바늘땀 자국(엇갈린 두 땀)이 몸에 남고, 실을 당기는 박자에는 독이 터져 방울이 떠오르고 발밑에 보랏빛 독 웅덩이가 번져 보글거리다 마른다 (wd_venom). 붓은 K.G
kind('wd_gloom', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.25, (p.dur - el) / 0.6); if (!(a > 0)) return;
  G.soft(g, x, y + 6, 26, '#0c0618', a * 0.6, 0.5); G.ring(g, x, y + 6, 15 + 1.5 * sin(el * 3), '#b06aff', a * 0.5, { w: 1.2, sq: 0.5 });
  (p.pts || []).forEach(function (b) { G.soft(g, b.lx * 16 + 8, b.ly * 16 + 14, 17, '#0c0618', a * 0.55, 0.5); });
  var pe = el - p.poolT, low = V.calmN || V.lite || V.fxK < 1, t = V.calmN ? 0 : time, i; if (pe <= 0) return;      // 끝 박자 뒤: 발밑에 번지는 독 웅덩이 (몸들 밑에 깔린다)
  (p.pts || []).forEach(function (b, k) { var bx = b.lx * 16 + 8, by = b.ly * 16 + 8, grow = out(u01(pe / 0.35)), R = 11 * grow, tail = a;
    g.save(); g.globalAlpha = tail * 0.8; ob(g, bx, by + 7, R + 1.4, (R + 1.4) * 0.42, '#1a0a2a'); ob(g, bx, by + 7, R, R * 0.42, '#5a2a9a'); ob(g, bx - R * 0.25, by + 6.2, R * 0.5, R * 0.14, '#a06ae0');
    if (!V.calmN) for (i = 0; i < (low ? 2 : 4); i++) { var bq = (t * (0.9 + 0.3 * hs(i, k)) + hs(i, k + 3)) % 1, px = bx + (hs(i, k + 5) - 0.5) * R * 1.4; g.globalAlpha = tail * (1 - bq) * 0.95; ob(g, px, by + 6 - bq * 5, 1 + 1.6 * bq, 1 + 1.6 * bq, '#1a0a2a'); ob(g, px, by + 6 - bq * 5, 0.5 + 1.2 * bq, 0.5 + 1.2 * bq, '#e0b8ff'); }
    g.restore(); });
} });
kind('wd_venom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, fin = p.fin, t = V.calmN ? 0 : time, tail = 1 - u01((el - (p.dur - 0.7)) / 0.7), i;
  if (fin && p.pts.length) { var mx = 0, my = 0, ext = 12; p.pts.forEach(function (b) { mx += b.lx * 16 + 8; my += b.ly * 16 + 2; }); mx /= p.pts.length; my /= p.pts.length; p.pts.forEach(function (b) { ext = Math.max(ext, Math.abs(b.lx * 16 + 8 - mx) + 8, Math.abs(b.ly * 16 + 2 - my) + 8); }); ext = Math.min(ext, 40);
    var sq = out(u01(el / 0.14)), sa = (1 - u01((el - 0.5) / 0.6)); if (sa > 0) { g.save(); g.lineCap = 'round'; for (i = -1; i <= 1; i += 2) { var x0 = mx - ext, y0 = my - i * ext * 0.55, x1 = mx - ext + 2 * ext * sq, y1 = my - i * ext * 0.55 + i * 2 * ext * 0.55 * sq, n = 7, j;      // 실을 당기는 순간: 무리 위에 크게 꿰매지는 엇갈린 두 땀
        [['#100a20', 4.4], ['#cb55fa', 2.2], ['#ecd5ff', 0.8]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = sa; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); });
        for (j = 1; j < n; j++) { if (j / n > sq) break; var tx = x0 + (mx + ext - x0) * j / n, ty = y0 + (my + i * ext * 0.55 - y0) * j / n; g.strokeStyle = '#ecd5ff'; g.lineWidth = 1.2; g.globalAlpha = sa; g.beginPath(); g.moveTo(tx + i * 1.6, ty - 3.4); g.lineTo(tx - i * 1.6, ty + 3.4); g.stroke(); } } g.restore(); }      // 실밥
    var rq = u01(el / 0.5); G.ring(g, mx, my + 8, 8 + (ext + 14) * out(rq), '#b06aff', (1 - rq) * 0.85, { w: 2.8 * (1 - rq) + 0.6, sq: 0.5 }); }
  p.pts.forEach(function (b, k) { var bx = b.lx * 16 + 8, by = b.ly * 16 + 8, h = u01(el / 0.42), q = u01((el - 0.1) / (p.dur - 0.1));
    if (!fin) { if (h < 1) { g.save(); g.lineCap = 'round'; for (i = -1; i <= 1; i += 2) { [['#100a20', 3, 1], ['#ecd5ff', 1.3, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - h * h) * C[2]; g.beginPath(); g.moveTo(bx - 4.5, by - 6 + i * 3.4); g.lineTo(bx + 4.5, by - 6 - i * 3.4); g.stroke(); }); } g.restore();      // 몸에 남는 바늘땀 (엇갈린 두 땀)
        if (!V.calmN) G.ring(g, bx, by + 4, 4 + 10 * out(h), '#b06aff', (1 - h) * 0.8, { w: 1.5 }); } return; }
    if (h < 1 && !V.calmN) { G.ring(g, bx, by + 6, 5 + 15 * out(h), '#b06aff', (1 - h) * 0.9, { w: 2.2 * (1 - h) + 0.6, sq: 0.45 });      // 터지는 독: 위로 튀는 방울들
      for (i = 0; i < (low ? 3 : 6); i++) { var an = -PI / 2 + (hs(i, k + 2) - 0.5) * 2.2, d = (10 + 12 * hs(i, 4)) * out(h), dx2 = bx + cos(an) * d, dy2 = by - 4 + sin(an) * d + 14 * h * h, sz = 1.4 + 1.4 * hs(i, 6); g.save(); g.globalAlpha = 1 - h * h; poly(g, [[dx2, dy2 - sz * 1.7], [dx2 + sz, dy2], [dx2, dy2 + sz], [dx2 - sz, dy2]], '#1a0a2a'); ob(g, dx2, dy2, sz * 0.72, sz * 0.72, '#cb55fa'); g.restore(); } }
    if (q > 0 && !V.calmN && !low) G.puff(g, bx, by - 2, q, k * 5 + 1, '#7a3ac8', 0.4, { n: 3, r: 10, s: 7, rise: 18 });      // 보랏빛 김
  });
} });
[false, true].forEach(function (big) {
  K.reg('wednesday', big, { motion: big ? '실로 꿰고 까마귀를 앉히기' : '검은 실로 적을 꿰어 묶기',
    cast: function (c) {
      var B = start(c, '#b06aff', 'back'), ps = []; c.sfx('magic'); c.wdDir = face(c); K.G.buzz(c, 12);
      c.wd = c.fx('wd_needle', { x: c.ux, y: c.uy, dir: c.wdDir, big: big, dur: B[0] });
      c.wdG = c.fx('wd_gloom', { x: c.ux, y: c.uy, pts: ps, poolT: B[B.length - 1], dur: B[B.length - 1] + 2.8 });
    },
    cancel: function (c) { if (c.wd) c.wd.t = c.wd.dur; if (c.wdG) c.wdG.dur = 0; if (c.wdV) c.wdV.dur = 0; },
    beat: function (c, i, L) {
      if (c.wd) c.wd.t = c.wd.dur;
      var pts = [];
      c.hits(function (tx, ty, j, u) { pts.push({ lx: tx, ly: ty, tid: u && u.id }); }, 6);
      if (!pts.length) return;
      var gap = c.S.beats[1] - c.S.beats[0];
      c.wd = c.fx('wd_thread', { x: c.ux, y: c.uy, dir: c.wdDir, pts: pts, poison: L, span: gap * 0.56, dur: L ? 0.94 : gap + 0.1 });
      c.wdV = c.fx('wd_venom', { x: c.ux, y: c.uy, pts: pts, fin: L, dur: L ? 2.8 : 0.5 }); if (c.wdG) c.wdG.pts = pts;
      if (L && !c.calm) pts.forEach(function (pt) { var w = pt.tid != null && c.V.vu[pt.tid]; if (w && !w.skp) { c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: 0.32, amp: 5, dx: 0, dy: 0, ox: 0, oy: 0 }; } });      // 당겨진 몸이 움찔 들린다 (그림만)
      c.shake(L ? (big ? 0.34 : 0.26) : 0.12).stop(L ? 0.06 : 0.025); K.G.buzz(c, L ? [70, 40, 130] : 24); if (L) c.flash('#b06aff', 0.04);
      c.sfx(L ? 'poison' : 'slash');
      if (L && big) {
        // 양쪽에서 안으로 쪼아야 붙어 선 적 사이에서 두 날개가 겹치지 않는다.
        var mid = pts.reduce(function (sum, pt) { return sum + pt.lx; }, 0) / pts.length;
        pts.forEach(function (pt) { pt.side = pt.lx <= mid ? 1 : -1; });
        c.fx('wd_crows', { x: c.ux, y: c.uy, pts: pts, dur: 1.18 });
      }
    } });
});

// ───────── 알라딘 · 무늬 양탄자를 타고 날고, 램프에서 피어오른 큰 푸른 연기 손 (크게)
//   둘째 마당 다듬기: 양탄자는 그림자를 떨구고 별가루 꼬리를 끌며 날고, 지나간 줄의 적마다 번쩍인다. 금빛 램프를 문지르면 번쩍이고
//   세 겹의 푸른 연기가 피어올라 둥근 큰 손이 되어 손가락을 편다. 소원이 이루어지면 금빛 고리와 별가루가 천천히 내린다. 붓은 K.G
function alStar(g, x, y, r, rot, col, a) { var i, P = []; if (!(a > 0)) return; for (i = 0; i < 10; i++) { var an = rot + i * PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([x + cos(an) * rr, y + sin(an) * rr]); } g.save(); g.globalAlpha = a; poly(g, P.map(function (q) { return [x + (q[0] - x) * 1.35, y + (q[1] - y) * 1.35]; }), '#3a2608'); poly(g, P, col); g.restore(); }      // 테가 있는 별 하나
kind('al_ride', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, n = p.len, m = V.sim, i, low = V.calmN || V.lite || V.fxK < 1;      // 길은 맵 끝에서 멈춘다 (맵 밖으로 쏘면 램프와 손이 화면 밖에 핀다)
  if (m && m.w) for (i = 1; i <= p.len; i++) { var gx = Math.round(p.x + cos(p.a) * i), gy = Math.round(p.y + sin(p.a) * i); if (gx < 0 || gy < 0 || gx >= m.w || gy >= m.h) { n = i - 1; break; } }
  var L = Math.max(1, n) * 16, el = f * p.dur, q = out(u01(el / (p.hit + 0.3))),      // 박자에 맞춰 적들 위를 지난다
      a = f < 0.8 ? 1 : (1 - f) / 0.2, hand = u01((f - 0.42) / 0.3), wv = V.calmN ? 0 : time * 10, ca = cos(p.a), sa = sin(p.a), cxp = x + ca * L * q, cyp = y - 8 + sa * L * q;
  G.shadow(g, cxp, cyp + 12, 15, 0.3 * a);
  if (!V.calmN) { G.streak(g, x + ca * L * Math.max(0, q - 0.35), y - 8 + sa * L * Math.max(0, q - 0.35), cxp, cyp, 3.4, '#4ab8ff', a * (1 - hand) * 0.7); for (i = 0; i < (low ? 6 : 12); i++) { var u = q - i * 0.045; if (u <= 0) continue; G.glow(g, x + ca * (L * u - 12) - sa * sin(i * 2) * 5, y - 8 + sa * (L * u - 12) + ca * sin(i * 2) * 5, 2.8, i % 2 ? '#fff0b0' : '#9fdcff', a * (1 - i / 12) * (1 - hand * 0.7)); } }      // 별가루 꼬리
  if (!V.calmN && q < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < (low ? 3 : 6); i++) { var sd = i % 2 ? 1 : -1, bk = 14 + i * 9, wl = 16 + 10 * hs(i, 3), off = sd * (9 + (i >> 1) * 4); g.strokeStyle = i % 3 ? '#9fdcff' : '#ffffff'; g.lineWidth = 1.4; g.globalAlpha = a * (1 - q) * 0.8; g.beginPath(); g.moveTo(cxp - ca * bk - sa * off, cyp - sa * bk + ca * off + 2); g.quadraticCurveTo(cxp - ca * (bk + wl * 0.5) - sa * off * 1.5, cyp - sa * (bk + wl * 0.5) + ca * off * 1.5 + 2, cxp - ca * (bk + wl) - sa * off * 1.2, cyp - sa * (bk + wl) + ca * off * 1.2 + 2); g.stroke(); } g.restore(); }      // 양탄자가 가르는 바람
  fr(g, x, y - 8, p.a, function () {
    g.save(); g.translate(L * q, -6); g.scale(1.3, 1.3); g.globalAlpha = a; g.fillStyle = '#2a0a1c'; g.beginPath(); g.moveTo(-21, -1); for (i = 0; i <= 8; i++) g.lineTo(-21 + i * 5.25, -1 + sin(i + wv) * 2); g.lineTo(21, 7); for (i = 8; i >= 0; i--) g.lineTo(-21 + i * 5.25, 7 + sin(i + wv) * 2); g.closePath(); g.fill();
    g.fillStyle = '#8a2044'; g.beginPath(); g.moveTo(-20, 0); for (i = 0; i <= 8; i++) g.lineTo(-20 + i * 5, sin(i + wv) * 2); g.lineTo(20, 6); for (i = 8; i >= 0; i--) g.lineTo(-20 + i * 5, 6 + sin(i + wv) * 2); g.closePath(); g.fill();
    g.fillStyle = '#d84a6a'; g.fillRect(-18, 1, 36, 2); g.fillStyle = '#c83a5a'; g.fillRect(-18, 3, 36, 1.6); g.fillStyle = '#ffd24a'; for (i = -3; i <= 3; i++) g.fillRect(i * 5 - 0.8, 1, 1.6, 3.6); g.fillStyle = '#4ab8ff'; g.fillRect(-2, 1.6, 4, 2.4); g.fillStyle = '#ffd24a'; for (i = 0; i < 6; i++) { g.fillRect(-21.4, 0.5 + i, 1.2, 1); g.fillRect(20.2, 0.5 + i, 1.2, 1); } g.restore(); });      // 출렁이는 양탄자와 술
  (p.pts || []).forEach(function (b, k) { var h = u01((el - p.hit) / 0.42); if (h > 0 && h < 1 && !V.calmN) { G.ring(g, b[0], b[1] + 4, 4 + 11 * out(h), '#4ab8ff', (1 - h) * 0.8, { w: 1.6 }); for (i = 0; i < (low ? 2 : 3); i++) { var sa2 = hs(i, k + 4) * PI2; alStar(g, b[0] + cos(sa2) * 13 * out(h), b[1] - 7 + sin(sa2) * 8 * out(h) - 9 * sin(PI * h), 2.6 + 1.4 * hs(i, 7), h * 5 + i, i % 2 ? '#fff0b0' : '#ffd24a', 1 - h * h); } } });
  if (hand > 0) { var hx = x + ca * L, hy = y + sa * L - 10, rub = hand < 0.5 && !V.calmN ? sin(hand * 40) * 1.5 : 0;
    g.save(); g.globalAlpha = a; g.translate(hx + rub, hy);      // 램프: 어두운 테 · 금빛 · 밝은 면
    ob(g, 0, 3, 9.4, 4.8, '#3a2608'); ob(g, 0, 3, 8.2, 3.8, '#c8a030'); ob(g, -1.5, 1.8, 5, 1.6, '#ffe9a0'); poly(g, [[6, 1], [15.4, -3.4], [15, -1], [8, 5.4]], '#3a2608'); poly(g, [[6.6, 2], [14, -2], [8, 4.4]], '#c8a030'); ob(g, -1, -0.6, 3.6, 2.4, '#3a2608'); ob(g, -1, -0.6, 2.6, 1.6, '#e8c050'); g.strokeStyle = '#3a2608'; g.lineWidth = 2.6; g.beginPath(); g.arc(-9, 2.4, 3, 0.4 * PI, 1.6 * PI); g.stroke(); g.strokeStyle = '#c8a030'; g.lineWidth = 1.3; g.beginPath(); g.arc(-9, 2.4, 3, 0.4 * PI, 1.6 * PI); g.stroke(); g.restore();
    if (hand < 0.6 && !V.calmN) G.flare(g, hx + 13, hy - 3, 10 * (0.5 + hand), '#fff0b0', a * (1 - hand / 0.6), time * 3);
    for (i = 0; i < (low ? 4 : 7); i++) { var uu = i / 6, sx = hx + (6 - ca * 26) * uu + sin(uu * 4 + time * 3) * 5, sy = hy - 4 - uu * 30 * hand, sr = 5 + uu * 7; G.soft(g, sx, sy + 1.5, sr * 1.5, '#1a4a8a', a * 0.5 * hand); G.soft(g, sx, sy, sr * 1.25, '#4ab8ff', a * 0.6 * hand); G.glow(g, sx - 1, sy - 2, sr * 0.7, '#bfe8ff', a * 0.5 * hand); }      // 피어오르는 푸른 연기
    if (hand > 0.5) { var e = out(u01((hand - 0.5) / 0.5)), cx = hx - ca * 26, cy = hy - 34, s = 1 + e * 0.5, gone = u01((f - 0.8) / 0.2);
      if (V.cam && V.W) { var k = V.k || 1, mg = 30 / k + 18; cx = Math.max(V.cam.x + mg, Math.min(V.cam.x + V.W / k - mg, cx)); cy = Math.max(V.cam.y + mg + 14, Math.min(V.cam.y + V.H / k - mg, cy)); }      // 손은 화면 안으로 당긴다
      G.glow(g, cx, cy - 4 * s, 26 * s, '#4ab8ff', a * e * 0.45);
      g.save(); g.globalAlpha = a * e; g.lineCap = 'round';
      [['#1a4a8a', 1.6], ['#7ad0ff', 0], ['#d8f2ff', -1.6]].forEach(function (C, pass) { var w = 4.6 * s + C[1] * (pass === 2 ? 1.6 : 1); if (pass === 2) w = 1.6 * s; g.strokeStyle = C[0]; g.fillStyle = C[0];
        g.beginPath(); g.ellipse(cx - (pass === 2 ? 2.4 * s : 0), cy - (pass === 2 ? 2 * s : 0), (pass === 2 ? 5 : 11) * s + (pass ? 0 : 1.6), (pass === 2 ? 3 : 9) * s + (pass ? 0 : 1.6), 0, 0, PI2); g.fill();
        for (i = 0; i < 4; i++) { var up = i >= 4 - (p.n || 1), fxp = cx - 7.5 * s + i * 5 * s - (pass === 2 ? 0.8 * s : 0); g.lineWidth = w; g.beginPath(); g.moveTo(fxp, cy - 5 * s); g.lineTo(fxp, cy - (up ? 21 * e + 4 : 8.5) * s); g.stroke(); }
        g.lineWidth = w; g.beginPath(); g.moveTo(cx + 9 * s, cy - 1 * s); g.lineTo(cx + 14 * s, cy - 7 * s); g.stroke(); });
      poly(g, [[cx - 8 * s, cy + 6.4 * s], [cx + 8 * s, cy + 6.4 * s], [cx + 6.4 * s, cy + 11 * s], [cx - 6.4 * s, cy + 11 * s]], '#3a2608'); poly(g, [[cx - 7 * s, cy + 7.2 * s], [cx + 7 * s, cy + 7.2 * s], [cx + 5.6 * s, cy + 10.2 * s], [cx - 5.6 * s, cy + 10.2 * s]], '#e8c050'); g.fillStyle = '#fff0b0'; g.fillRect(cx - 6 * s, cy + 7.6 * s, 12 * s, 0.9 * s);      // 손목의 금팔찌
      g.restore();
      if (gone > 0 && !V.calmN) for (i = 0; i < (low ? 3 : 6); i++) G.puff(g, cx + (hs(i, 2) - 0.5) * 22 * s, cy - 6 * s - hs(i, 3) * 12 * s, gone, i * 3 + 1, '#7ad0ff', 0.6, { n: 3, r: 10, s: 8, rise: 16 });      // 손이 연기로 흩어진다
      if (e >= 1 && !V.calmN) { var wq = u01((f - 0.72) / 0.28); for (i = 0; i < (low ? 4 : 8); i++) { var st = i / 8 * PI2 + 0.3; alStar(g, cx + cos(st) * (12 + 34 * out(wq)), cy - 6 * s + sin(st) * (10 + 26 * out(wq)) + 14 * wq * wq, 2.4 + 1.6 * hs(i, 5), wq * 4 + i, i % 2 ? '#fff0b0' : '#ffd24a', 1 - wq * wq); } G.ring(g, cx, cy - 6 * s, 8 + 30 * out(wq), '#fff0b0', (1 - wq) * 0.9, { w: 2.4, sq: 0.8 }); G.flare(g, cx + 7.5 * s, cy - 26 * s, 12 * (1 - gone * 0.5), '#fff0b0', a, time * 2);
        if (!low) G.drift(g, cx, cy + 30, 90, 60, time * 0.8, 3, ['#fff0b0', '#4ab8ff', '#ffffff'], 14, a, { s: 1.8, fall: 0.5, sway: 4, round: 1 }); } } }      // 소원이 이루어진다: 금빛 고리와 내리는 별가루
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('aladdin', big)];
  K.reg('aladdin', big, { motion: big ? '양탄자로 날고 소원 둘 받기' : '양탄자로 날고 램프 문지르기',
    cast: function (c) { var B = start(c, '#4ab8ff', 'back'); c.sfx('wind'); c.alR = c.fx('al_ride', { x: c.ux, y: c.uy, a: c.ang, len: S.len, pick: (c.ux + c.uy) % 3, n: big ? 2 : 1, hit: B[0], dur: big ? 2.6 : 2.3 }); K.G.buzz(c, 12);
      c.at((big ? 2.6 : 2.3) * 0.72, function (c2) { if (c.alOff) return; c2.sfx('star').flash('#fff0b0', 0.05); K.G.buzz(c, [40, 30, 70]); }); },
    beat: function (c) { var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#fff0b0', '#4ab8ff'], c.lite ? 2 : 5, { spd: 50, up: 20, life: 0.45 }); }, 6); if (c.alR) c.alR.pts = pts;
      c.sfx('star').shake(0.22).stop(0.04); K.G.buzz(c, 28); },
    cancel: function (c) { c.alOff = true; if (c.alR) c.alR.dur = 0; } });
});

// ───────── 레골라스 · 부챗살처럼 흩어지는 화살과 잎사귀 ─────────
//   둘째 마당 다듬기: 발밑에 잎바람이 돌고 흰 활이 당겨진다 (lg_bow, 각성은 발밑의 방패가 불티를 끌며 미끄러진다).
//   화살은 빛줄기를 끌며 날아가 꽂힌 채 남고, 맞은 자리마다 번쩍임과 큰 잎이 튄다. 끝 박자 뒤에는 잎이 천천히 내려앉는다 (lg_volley). 붓은 K.G
//   둘째 마당 다시 그리기 (검수: 화살과 잎뿐이고 끝이 작았다): 놓기 직전 활에 화살 네 대가 부챗살로 메겨진다. 두 박자가 서로 다르다: 첫 박자는 곧게 나는 화살,
//   끝 박자는 기본이 잎바람을 타고 긴 빛꼬리를 끄는 화살, 각성이 하늘로 쏘아 올렸다 (lg_sky) 비처럼 내리꽂히는 화살과 빛줄기다. 맞은 발밑에 풀이 돋아 감았다가 시든다 (lgVine). 흰 번쩍임은 걷었다
function lgLeaf(g, x, y, rot, s, k) { fr(g, x, y, rot, function () { g.fillStyle = '#1a3a10'; g.beginPath(); g.ellipse(0, 0, s * 1.15, s * 0.56, 0, 0, PI2); g.fill(); g.fillStyle = k ? '#9ae86a' : '#5fb84a'; g.beginPath(); g.ellipse(0, 0, s, s * 0.42, 0, 0, PI2); g.fill(); g.fillStyle = '#e4ffc0'; g.fillRect(-s * 0.8, -0.4, s * 1.5, 0.8); }); }
kind('lg_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.08, (p.dur - el) / 0.3), t = V.calmN ? 0 : time, low = V.calmN || V.lite || V.fxK < 1, i, an, pull = 0, d;
  p.at.forEach(function (T) { var q = el - T; if (q < 0 && q > -0.18) pull = Math.max(pull, 1 + q / 0.18); });
  G.soft(g, x, y + 5, 20, '#0c2408', a * 0.5, 0.5); G.glow(g, x, y + 4, 15, '#9ae86a', a * 0.3, 0.5);
  if (p.big) { g.save(); g.globalAlpha = a; ob(g, x, y + 7, 11, 4.6, '#1a1c2a'); ob(g, x, y + 6.4, 10, 4, '#8a94a8'); ob(g, x - 1.5, y + 5.4, 6, 1.8, '#dfe8f4'); ob(g, x, y + 6.6, 2.4, 1.1, '#e8c84a'); g.restore();      // 타고 미끄러지는 방패
    if (!V.calmN) G.sparks(g, x - p.s * 9, y + 7, (el * 3) % 1, Math.floor(el * 3), '#ffe8a0', { n: 4, r: 12, up: 0.2, grav: 4 }); }
  g.save(); g.globalAlpha = a; for (i = 0; i < (low ? 3 : 6); i++) { an = t * 2.2 + i * PI2 / 6; lgLeaf(g, x + cos(an) * 15, y + 3 + sin(an) * 6 - 6 * hs(i, 3), an + 1.2, 2.6, i % 2); } g.restore();      // 발밑을 도는 잎바람
  d = 5 * out(pull);
  fr(g, x + p.s * 2, y - 10, p.a, function () { g.globalAlpha = a; g.lineCap = 'round';
    [['#14220c', 3.4], ['#e8eef0', 2], ['#ffffff', 0.7]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(5 - d * 0.3, -12); g.quadraticCurveTo(12 + (k === 2 ? -0.8 : 0), 0, 5 - d * 0.3, 12); g.stroke(); });
    g.strokeStyle = '#c8f0a8'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(5 - d * 0.3, -12); g.lineTo(4 - d, 0); g.lineTo(5 - d * 0.3, 12); g.stroke();
    g.fillStyle = '#e8c84a'; g.fillRect(8.6, -1.6, 2, 3.2);
    if (pull > 0) [-0.3, -0.1, 0.1, 0.3].forEach(function (da) { g.save(); g.translate(4 - d, 0); g.rotate(da); g.translate(17, 0); g.scale(0.85, 0.85); lgShaft(g, 13); g.restore(); }); });      // 놓기 직전: 메긴 화살 네 대의 부챗살
} });
function lgShaft(g, L) { g.fillStyle = '#14220c'; g.fillRect(-L - 1, -1.2, L + 1, 2.4); g.fillStyle = '#8a5a2a'; g.fillRect(-L - 0.4, -0.6, L, 1.2); poly(g, [[-0.6, -3], [5.6, 0], [-0.6, 3]], '#14220c'); poly(g, [[0, -2.2], [4.6, 0], [0, 2.2]], '#eef4ff'); poly(g, [[-L, 0], [-L - 4, -3], [-L + 2, 0], [-L - 4, 3]], '#14220c'); poly(g, [[-L, 0], [-L - 3, -2.2], [-L + 1.4, 0], [-L - 3, 2.2]], '#9ae86a'); }      // 화살 한 대 (촉 끝이 0)
function lgVine(g, x, y, grow, t, seed, a) {      // 발을 묶는 풀: 땅에서 돋아 발목을 감았다가 시든다 (둔화)
  var i, n = 7; if (!(a > 0) || !(grow > 0)) return; g.save(); g.globalAlpha = a;
  for (i = 0; i < n; i++) { var an = i / n * PI2 + hs(i, seed) * 0.5, bx = x + cos(an) * 8.5, by = y + sin(an) * 3.6, h = (3.5 + 3 * hs(i, seed + 3)) * grow, lean = -cos(an) * 2.6 * grow + sin(t * 2.4 + i) * 0.8;
    poly(g, [[bx - 1.4, by], [bx + 1.4, by], [bx + lean * 0.6 + 0.7, by - h * 0.6], [bx + lean, by - h]], '#14300c'); poly(g, [[bx - 0.7, by], [bx + 0.7, by], [bx + lean, by - h + 0.8]], i % 2 ? '#9ae86a' : '#5fb84a'); }
  g.restore(); }
kind('lg_volley', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  //   첫 박자: 곧게 나는 화살 부챗살. 끝 박자: 기본은 잎바람을 타고 긴 빛꼬리를 끄는 화살, 각성은 하늘로 쏘아 올린 화살이 비처럼 내리꽂힌다. 맞은 발밑에는 풀이 돋아 감는다
  var G = K.G, el = f * p.dur, low = V.calmN || p.lean || V.fxK < 1, fin = p.fin, rain = fin && p.big, i, FLY = rain ? 0.17 : 0.13, t = V.calmN ? 0 : time, tail = 1 - u01((el - p.dur + 0.5) / 0.5), y0 = y - 4;
  if (fin && !rain && !V.calmN && el < 0.45) { var wq = el / 0.45, a0 = 9, a1 = -9; p.pts.forEach(function (q) { var an0 = Math.atan2(q[1] * 16 + 2 - y0, q[0] * 16 + 8 - x); if (a0 > 8) { a0 = a1 = an0; } else { a0 = Math.min(a0, a0 + Math.atan2(sin(an0 - a0), cos(an0 - a0))); a1 = Math.max(a1, a1 + Math.atan2(sin(an0 - a1), cos(an0 - a1))); } });      // 잎바람: 쏘는 쪽으로 퍼지는 바람 줄
    var lo = a0 - 0.3, hi = a1 + 0.3; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (i = 0; i < (low ? 4 : 8); i++) { var an2 = lo + (hi - lo) * (i + 0.5) / 8, r0 = 12 + 70 * out(wq) * (0.6 + 0.4 * hs(i, 2)), ln = 26 * (1 - wq) + 6, bend = (i % 2 ? 1 : -1) * 0.18; g.strokeStyle = i % 3 ? '#9ae86a' : '#e4ffc0'; g.lineWidth = 1.5; g.globalAlpha = (1 - wq) * 0.8; g.beginPath(); g.moveTo(x + cos(an2) * (r0 - ln), y0 + sin(an2) * (r0 - ln)); g.quadraticCurveTo(x + cos(an2 + bend) * (r0 - ln * 0.5), y0 + sin(an2 + bend) * (r0 - ln * 0.5), x + cos(an2) * r0, y0 + sin(an2) * r0); g.stroke(); }
    [[7, '#3a9a2a', 0.3], [3, '#9ae86a', 0.9], [1, '#e4ffc0', 0.9]].forEach(function (C) { g.strokeStyle = C[1]; g.lineWidth = C[0] * (1 - wq * 0.6); g.globalAlpha = (1 - wq * wq) * C[2]; g.beginPath(); g.arc(x, y0, 14 + 74 * out(wq), lo, hi); g.stroke(); });      // 부채꼴로 밀고 나가는 바람의 앞머리
    g.restore(); g.save(); g.globalAlpha = 1 - wq; for (i = 0; i < (low ? 3 : 7); i++) { var an3 = lo + (hi - lo) * hs(i, 6), r3 = 10 + 78 * out(wq) * (0.5 + 0.5 * hs(i, 7)); lgLeaf(g, x + cos(an3) * r3, y0 + sin(an3) * r3 - 5 * sin(PI * wq), an3 + wq * 7, 2.8, i % 2); } g.restore(); }
  p.pts.forEach(function (q, j) { var tx = q[0] * 16 + 8, ty = q[1] * 16 + 2, d = el - j * (rain ? 0.035 : 0.018), u = u01(d / FLY), u0 = Math.max(0, u - (fin ? 0.8 : 0.5)), sx = rain ? tx - p.s * 34 : x, sy = rain ? ty - 150 : y0, arc = rain ? 0 : 7, px = sx + (tx - sx) * u, py = sy + (ty - sy) * u - sin(PI * u) * arc, ox = sx + (tx - sx) * u0, oy = sy + (ty - sy) * u0 - sin(PI * u0) * arc, an = Math.atan2(ty - sy, tx - sx), h = d - FLY, a = tail;
    if (d <= 0) return;
    if (u < 1 || h < 0.14) { var ta = u < 1 ? 0.9 : 1 - h / 0.14; if (fin) G.streak(g, ox, oy, px, py, 4, '#3a9a2a', ta * 0.35); G.streak(g, ox, oy, px, py, fin ? 2 : 1.8, '#9ae86a', ta * (fin ? 0.8 : 1)); }
    if (rain && h >= 0 && h < 0.5 && !V.calmN) G.pillar(g, tx, ty + 8, 4, 70 * (1 - h), '#9ae86a', (1 - h / 0.5) * 0.5);      // 내리꽂힌 자리의 빛줄기
    g.save(); g.globalAlpha = a; fr(g, px, py, an + (h > 0 && !V.calmN ? sin(h * 60) * 0.12 * Math.max(0, 1 - h * 4) : 0), function () { lgShaft(g, 12); }); g.restore();
    if (fin && u < 1 && !V.calmN) G.glow(g, px, py, 5, '#e4ffc0', 0.9);
    if (h < 0) return;
    if (h < 0.4) { var hq = h / 0.4; if (!V.calmN) { G.ring(g, tx, ty + 6, 3 + (fin ? 15 : 8) * out(hq), '#9ae86a', (1 - hq) * 0.85, { w: fin ? 2.2 : 1.4, sq: 0.5 }); if (!low) G.sparks(g, tx, ty - 2, hq, j + 3 + (fin ? 9 : 0), '#e4ffc0', { n: fin ? 6 : 3, r: fin ? 18 : 11, up: 0.5 }); }
      g.save(); g.globalAlpha = 1 - hq * hq; for (i = 0; i < (low ? 2 : fin ? 6 : 3); i++) { var la = hs(i + j, 3) * PI2; lgLeaf(g, tx + cos(la) * (fin ? 19 : 13) * out(hq), ty - 2 + sin(la) * 10 * out(hq) - 8 * sin(PI * hq) + 10 * hq * hq, la + hq * 5, fin ? 3.4 : 2.8, i % 2); } g.restore(); }      // 튀는 잎
    if (fin) lgVine(g, tx, ty + 8, out(u01(h / 0.3)) * (0.35 + 0.65 * tail), t, j + 2, Math.min(1, tail * 1.6));
  });
  if (fin && !V.calmN && el > 0.25) { var q2 = u01((el - 0.25) / (p.dur - 0.25)), cx = 0, cy = 0; p.pts.forEach(function (b) { cx += b[0] * 16 + 8; cy += b[1] * 16 + 8; }); cx /= p.pts.length; cy /= p.pts.length;
    G.drift(g, cx, cy + 10, 90, 64, time * 0.8, 6, ['#5fb84a', '#9ae86a', '#e4ffc0'], low ? 6 : 14, Math.min(1, (1 - q2) * 1.8), { s: 2.8, fall: 0.45, sway: 7 }); }
} });
kind('lg_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성의 끝 박자 앞: 하늘로 쏘아 올리는 화살 다발
  var G = K.G, i, n = p.n || 5; if (V.calmN) return;
  for (i = 0; i < n; i++) { var q = u01(f * 1.25 - i * 0.05); if (q <= 0 || q >= 1) continue; var px = x + p.s * (6 + i * 3 + 24 * q), py = y - 10 - 150 * out(q); G.streak(g, px - p.s * 5, py + 24, px, py, 2, '#c8ffa0', (1 - q) * 0.9); fr(g, px, py, -PI / 2 + p.s * 0.16, function () { g.globalAlpha = 1 - q * q; lgShaft(g, 12); }); }
} });
[false, true].forEach(function (big) {
  K.reg('legolas', big, { motion: big ? '방패를 타고 미끄러지며 쏘기' : '무릎 꿇고 쉬지 않고 쏘기',
    cast: function (c) { var B = start(c, '#9ae86a', 'sink'), s = c.dx < -0.01 ? -1 : 1; c.sfx('charge'); c.lgS = s; c.lgAll = [c.fx('lg_bow', { x: c.ux, y: c.uy, a: c.ang, s: s, at: B, big: big, dur: B[B.length - 1] + 0.5 })];
      if (big) c.lgAll.push(c.fx('lg_sky', { x: c.ux, y: c.uy, s: s, n: 5, d: B[1] - 0.3, dur: 0.28 })); K.G.buzz(c, 12); },
    beat: function (c, i, L) { var pts = []; c.hits(function (tx, ty) { pts.push([tx, ty]); }, 6); if (pts.length) (c.lgAll = c.lgAll || []).push(c.fx('lg_volley', { x: c.ux, y: c.uy, pts: pts, lean: c.lite, fin: L, big: big, s: c.lgS || 1, dur: L ? 2.6 : 0.7 }));
      c.sfx('arrow'); c.shake(L ? 0.28 : 0.12).stop(L ? 0.05 : 0.02); K.G.buzz(c, L ? [60, 30, 110] : 24); if (L) { c.flash('#9ae86a', 0.04).sfx('wind'); if (big) c.boom('quakeHit'); } },
    cancel: function (c) { (c.lgAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});
})();
