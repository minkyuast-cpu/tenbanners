// 필살기 대개편 (sk2) 2번 몫, 셋째 묶음: 만달로리안 · 그로구 · 루크 · 그리버스 · 보바 펫 · 다스 몰 · 한 솔로 · 팰퍼틴 · 버키 · 레드 가디언 · 존 워커 · 옐레나 · 센트리
//   설계는 docs/sk2/design-2.json, 만드는 법은 docs/sk2/BUILD.md. 붓은 sk2_2a.js 가 K.two.b 에 두었다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, Q = K && K.two; if (!Q) return;
var some = Q.some, foes = Q.foes, hero = Q.hero;
function by(sim, st) { var u = sim.byId[st.by]; return u && !u.dead ? u : null; }

// ── 만달로리안: 한 명에게 값을 매긴다. 그 적이 쓰러지면 값이 돌아온다
K.state('md_bounty', { k: 'md_tag', end: function (sim, v, st, why) { var u = by(sim, st); if (why === 'dead' && u) K.sub(sim, u, st.sid, u, { r: 3, aid: [{ t: 'gauge', v: 15 }] }); } });
function bounty(name, n, m) { K.state(name, { end: function (sim, u, st, why) { if (why === 'dead') return; var L = sim.units.filter(function (v) { return !v.dead && !v.veil && v.side !== u.side && v.side !== 'neutral' && K.dist(u, v) <= 5; }).sort(function (a, b) { return (b.role === 'boss' ? 1 : 0) - (a.role === 'boss' ? 1 : 0) || b.hp - a.hp || (a.id < b.id ? -1 : 1); }).slice(0, n); L.forEach(function (v) { K.put(sim, v, 'md_bounty', { dur: 8, by: u, sid: st.sid }); }); if (m) some(sim, u, st, L, [{ t: 'dmg', m: m }]); if (L.length) some(sim, u, st, [L[0]], [{ t: 'pull', n: 3 }]); } }); }
bounty('md_call', 1, 0); bounty('md_call3', 3, 0.9);
hero('mando', { arch: 'mark', c: ['#c8d0dc', '#28303c', '#ff7050'],
  base: { name: '값이 매겨졌다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.45, 1.05, 1.5], eff: [{ t: 'dmg', m: 0.45 }, { t: 'wState', s: 'md_call', dur: 0.1, to: 'self' }, { t: 'dmg', m: 1.0, b: 1 }, { t: 'dmg', m: 1.08, b: 2 }, { t: 'knock', n: 2, b: 2 }, { t: 'gauge', v: -30, b: 2 }],
    desc: '5칸 안의 가장 튼튼한 적에게 값을 매기고 줄로 끌어온다. 쇠 창으로 둘레 2칸을 세 번 쳐 모두 215%, 두 칸 밀고 게이지를 30 깎는다. 8초 안에 그 적이 쓰러지면 둘레 3칸 아군은 게이지 +15.' },
  aw: { name: '맡은 일은 끝낸다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.5, 1.2, 1.7], eff: [{ t: 'dmg', m: 0.45 }, { t: 'wState', s: 'md_call3', dur: 0.4, to: 'self' }, { t: 'dmg', m: 1.1, b: 1 }, { t: 'dmg', m: 1.28, b: 2 }, { t: 'knock', n: 2, b: 2 }, { t: 'gauge', v: -45, b: 2 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 2 }],
    desc: '적 셋에게 값을 매기면 작은 화살이 휘파람을 불며 날아가 90%. 쇠 창으로 둘레 2칸을 세 번 쳐 모두 195%, 두 칸 밀고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25, 값진 적이 쓰러질 때마다 +15.' } });

// ── 그로구: 가장 다친 이에게 온 힘을 쏟고 존다
hero('grogu', { arch: 'heal', c: ['#a0d890', '#2c3828', '#e8fff0'],
  base: { name: '작은 손', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.75, 1.2], eff: [{ t: 'heal', m: 0.55 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'mend', m: 0.7, r: 9, b: 1 }],
    desc: '아장아장 걸어가 작은 손을 댄다. 모든 아군을 마공의 55%만큼 회복하고 보호막(90%)을 치며 상태 이상을 푼다. 가장 다친 한 사람은 70%를 더 회복한다. 힘을 다 쓰면 존다.' },
  aw: { name: '바구니에 담아 온 별', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', wx: [{ k: 'busy', v: 2.5 }], beats: [0.8, 1.3, 1.8], eff: [{ t: 'heal', m: 0.8 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'mend', m: 0.5, r: 9, b: 1 }, { t: 'mend', m: 0.5, r: 9, b: 2 }, { t: 'gauge', v: 20, b: 2 }],
    desc: '두 손을 번쩍 들면 날아오던 것이 모두 멈춘다. 모든 아군을 마공의 80%만큼 회복하고 보호막(130%), 상태 이상 풀기, 게이지 +20. 가장 다친 이를 두 번, 50%씩 더 고친다. 그리고 곯아떨어진다.' } });

// ── 루크: 눈을 감고 멀리서 오는 것을 튕겨 돌려보낸다
K.state('lk_ward', { k: 'lk_dot', pre: function (sim, v, dmg, src, o, st) { var lim = st.e.lim || 1; if (!src || src.dead || src.side === v.side || K.dist(src, v) < 2 || st.v >= lim || (o && (o.type === 'burn' || o.type === 'poison'))) return dmg; st.v++; st.at = sim.t; var u = by(sim, st); K.deal(sim, u || v, src, dmg * 0.6, 'phys'); sim.emit({ t: 'chain', id: v.id, a: v.id, b: src.id }); return 0; } });
hero('luke', { arch: 'counter', c: ['#58b0ff', '#102840', '#e8f6ff'],
  base: { name: '눈 감고 한 번', tg: 'dir', len: 5, side: 'enemy', fx: 'holy', ic: 'charge', beats: [0.6, 1.1], eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk' }, { t: 'wState', s: 'lk_ward', dur: 5, lim: 2, to: 'self' }, { t: 'dmg', m: 1.2, type: 'magic', stat: 'atk', b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 1 }],
    desc: '눈을 감고 푸른 칼을 세운다. 직선 5칸을 두 번 베어 모두 240%. 5초 동안 멀리서 날아오는 공격 둘을 튕겨 돌려보낸다. 둘레 2칸 아군의 방어 +20% (12초).' },
  aw: { name: '들리는 대로', tg: 'dir', len: 6, side: 'enemy', fx: 'holy', ic: 'charge', beats: [0.6, 1.15], eff: [{ t: 'dmg', m: 1.45, type: 'magic', stat: 'atk' }, { t: 'wState', s: 'lk_ward', dur: 6, lim: 1, to: 'ally', r: 2 }, { t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', b: 1 }, { t: 'gauge', v: -30, b: 1 }, { t: 'buff', s: 'def', p: 30, dur: 14, to: 'ally', r: 3, b: 1 }],
    desc: '힘을 빼고 들리는 대로 움직인다. 직선 6칸을 두 번 베어 모두 295%, 게이지를 30 깎는다. 6초 동안 둘레 2칸 아군마다 멀리서 오는 공격 하나를 튕겨 돌려보낸다. 둘레 3칸 아군 방어 +30% (14초).' } });

// ── 그리버스: 네 팔로 칼을 돌리고, 깡통 병사들이 줄 맞춰 온다
K.pet('gv_tin', { size: 1.1, name: '깡통 병사', base: 'm_archer', sprite: 'sk2_gv_tin', hp: 0.7, c: ['#d8b880', '#40301c', '#fff0c8'] });
hero('grievous', { arch: 'legion', c: ['#68d8f0', '#202430', '#c8ff90'],
  base: { name: '줄 서라, 깡통들', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'retreat', beats: [0.5, 0.9], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.72, b: 1 }, { t: 'wDodge', n: 2, ctr: 0.7, dur: 12, expose: 0.15, to: 'self', b: 1 }, { t: 'wPet', pet: 'gv_tin', n: 3, dur: 12, k: 0.5, ka: 0.42, kh: 0.5, b: 1 }],
    desc: '네 팔로 칼을 돌려 둘레 적을 두 번 베어 모두 120%. 12초 동안 공격을 두 번 막아 내고 70%로 되친다. 깡통 병사 셋이 발맞춰 와 12초 동안 함께 쏜다. 하나는 거꾸로 서 있다.' },
  aw: { name: '네 자루와 한 소대', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'retreat', beats: [0.45, 0.75, 1.15], eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5, b: 1 }, { t: 'dmg', m: 0.72, b: 2 }, { t: 'wDodge', n: 3, ctr: 0.9, dur: 14, expose: 0.15, to: 'self', b: 2 }, { t: 'wPet', pet: 'gv_tin', n: 5, dur: 14, k: 0.5, ka: 0.38, kh: 0.5, b: 2 }],
    desc: '네 자루를 바퀴처럼 돌려 둘레 적을 세 번 베어 모두 145%. 14초 동안 공격을 세 번 막아 내고 90%로 되친다. 깡통 병사 다섯이 줄 맞춰 와 14초 동안 함께 쏜다.' } });

// ── 보바 펫: 낮게 날며 길 따라 로켓을 떨군다
hero('boba', { arch: 'barrage', c: ['#ff9040', '#24382c', '#ffe8a0'],
  base: { name: '한 번 훑기', tg: 'dir', len: 8, side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.55, 0.8, 1.05], eff: [{ t: 'dmg', m: 0.82 }, { t: 'dmg', m: 0.82, b: 1 }, { t: 'dmg', m: 0.92, b: 2 }, { t: 'gauge', v: 20, to: 'self', b: 2 }],
    desc: '등의 불꽃을 켜고 낮게 날며 직선 8칸에 작은 로켓을 줄줄이 떨군다. 세 번 모두 250%. 다 날면 내 게이지 +20.' },
  aw: { name: '무릎에도 하나', tg: 'dir', len: 9, side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.5, 0.72, 0.94, 1.8], eff: [{ t: 'dmg', m: 0.64 }, { t: 'dmg', m: 0.64, b: 1 }, { t: 'dmg', m: 0.64, b: 2 }, { t: 'dmg', m: 1.4, b: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }, { t: 'gauge', v: 30, to: 'self', b: 3 }],
    desc: '직선 9칸을 훑고 돌아서서 무릎, 손목, 등의 로켓을 한꺼번에 쏟는다. 모두 310%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 다 날면 내 게이지 +30.' } });

// ── 다스 몰: 양날을 돌리며 달려 닿은 적을 끌고 간다
hero('maul', { arch: 'dash', c: ['#ff3c48', '#1c0c10', '#ffd8d0'],
  base: { name: '붉은 바퀴', tg: 'dir', len: 6, dash: true, side: 'enemy', fx: 'thrust', ic: 'skewer', beats: [0.55, 1.0], eff: [{ t: 'dmg', m: 1.15 }, { t: 'dmg', m: 1.4, b: 1 }, { t: 'knock', n: 1, row: 1, b: 1 }, { t: 'wHold', dur: 1.2, b: 1 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self', b: 1 }],
    desc: '양날을 바퀴처럼 돌리며 직선 6칸을 달린다. 닿은 적을 앞으로 끌고 가 튕겨 낸다. 두 번 모두 240%, 1.2초 동안 움직이지 못하게 한다. 내 공격 +20% (12초).' },
  aw: { name: '두 동강이 나도', tg: 'dir', len: 7, dash: true, side: 'enemy', fx: 'thrust', ic: 'skewer', beats: [0.5, 0.75, 1.0, 1.5], eff: [{ t: 'dmg', m: 0.76 }, { t: 'dmg', m: 0.76, b: 1 }, { t: 'dmg', m: 0.76, b: 2 }, { t: 'dmg', m: 1.45, b: 3 }, { t: 'knock', n: 1, row: 1, b: 3 }, { t: 'wHold', dur: 1.5, b: 3 }, { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'self', b: 3 }],
    desc: '달리다 칼자루가 둘로 갈라진다. 갈지자로 세 번 긋고 다시 이어 돌린다. 직선 7칸의 적을 끌고 가며 네 번 모두 300%, 1.5초 동안 묶는다. 내 공격 +30% (14초).' } });

// ── 한 솔로: 누가 먼저 뽑았는지 아무도 못 봤다
hero('hansolo', { arch: 'snipe', c: ['#ffb060', '#2c2018', '#fff4d8'],
  base: { name: '탁자 밑에서', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'thunder', ic: 'hunt', beats: [0.12], eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -50 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '비스듬히 앉아 이야기하는 척하다 탁자 밑에서 쏜다. 5칸 안의 적 하나에게 320%. 게이지를 50 깎고 8초 동안 느리게 한다. 누가 먼저였는지는 묻지 마.' },
  aw: { name: '고물이라 부르지 마', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'thunder', ic: 'hunt', beats: [0.12, 1.3, 1.45, 1.6, 1.75], eff: [{ t: 'dmg', m: 2.0 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.6, b: 3 }, { t: 'dmg', m: 0.68, b: 4 }, { t: 'blink', b: 4 }],
    desc: '먼저 쏘고 통신기를 두드린다. 덜덜거리는 고물 배가 내려와 네 번 더 쏜다. 5칸 안의 적 하나에게 모두 400%. 게이지를 70 깎고 10초 느리게 한다. 나는 배를 타고 자리를 옮긴다.' } });

// ── 팰퍼틴: 묶인 적에서 곁의 적으로 번개가 가지를 친다
hero('palpatine', { arch: 'chain', c: ['#8cb0ff', '#181428', '#f0f4ff'],
  base: { name: '손가락 열 개', tg: 'enemy', rng: [2, 6], side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.5, 0.95, 1.4, 1.9], eff: [{ t: 'dmg', m: 0.6, type: 'magic' }, { t: 'wHold', dur: 1.6 }, { t: 'dmg', m: 0.6, type: 'magic', b: 1 }, { t: 'dmg', m: 0.6, type: 'magic', b: 2 }, { t: 'dmg', m: 0.7, type: 'magic', b: 3 }, { t: 'chain', n: 3, r: 2, m: 0.2, type: 'magic', b: 3 }, { t: 'buff', s: 'atk', p: -25, dur: 10, to: 'foe', at: 'tgt', r: 2, b: 3 }],
    desc: '손가락마다 푸른 번개를 뽑아 적 하나를 1.6초 묶고 네 번 지진다. 모두 마법 250%. 넘친 번개는 곁의 적 셋까지 가지를 쳐 20%. 그 둘레 2칸 적의 공격을 10초 동안 25% 낮춘다.' },
  aw: { name: '더, 더', tg: 'enemy', rng: [2, 6], side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.5, 0.85, 1.2, 1.55, 1.9, 2.5], eff: [{ t: 'dmg', m: 0.46, type: 'magic' }, { t: 'wHold', dur: 2.2 }, { t: 'dmg', m: 0.46, type: 'magic', b: 1 }, { t: 'dmg', m: 0.46, type: 'magic', b: 2 }, { t: 'dmg', m: 0.46, type: 'magic', b: 3 }, { t: 'dmg', m: 0.46, type: 'magic', b: 4 }, { t: 'dmg', m: 0.95, type: 'magic', b: 5 }, { t: 'chain', n: 4, r: 2, m: 0.2, type: 'magic', b: 5 }, { t: 'buff', s: 'atk', p: -35, dur: 12, to: 'foe', at: 'tgt', r: 2, b: 5 }],
    desc: '두 손으로 번개를 퍼붓는다. 적 하나를 2초 넘게 묶고 여섯 번 지져 모두 마법 325%. 번개가 하늘로 솟았다 곁의 적 넷까지 떨어져 20%. 그 둘레 2칸 적의 공격을 12초 동안 35% 낮춘다.' } });

// ── 버키: 쇠팔을 끝까지 감았다 한 번
hero('bucky', { arch: 'snipe', c: ['#c8d4e0', '#20283a', '#ff5048'],
  base: { name: '다 감긴 팔', tg: 'enemy', rng: [1, 2], side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.95], eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '쇠팔의 판이 손목부터 어깨까지 착착 잠긴다. 다 감기면 한 번만 친다. 2칸 안의 적 하나에게 340%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.' },
  aw: { name: '하얀 겨울', tg: 'enemy', rng: [1, 2], side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.35, 1.45], eff: [{ t: 'dmg', m: 0.75 }, { t: 'wHold', dur: 1 }, { t: 'dmg', m: 3.7, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
    desc: '눈이 내린다. 단검으로 적의 그림자를 꽂아 두고 걸어가 쇠팔로 친다. 2칸 안의 적 하나에게 모두 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } });

// ── 레드 가디언: 배를 내밀고 버티면 때린 쪽이 튕겨 난다
function belly(name, lim, m) { K.state(name, { k: 'rg_belly', took: function (sim, u, d, src, o, st) { if (!src || src.dead || src.side === u.side || K.dist(src, u) > 2 || st.v >= lim || (o && (o.type === 'burn' || o.type === 'poison'))) return; st.v++; st.at = sim.t; K.deal(sim, u, src, (u.atk || 0) * m, 'phys'); if (!src.dead) K.away(sim, u, src, 1); } }); }
belly('rg_tum', 4, 0.22); belly('rg_tum2', 5, 0.26);
hero('redg', { arch: 'counter', c: ['#e84840', '#341014', '#ffe8c8'],
  base: { name: '때려 봐, 때려 봐', tg: 'dir', len: 4, side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.4, 1.7], eff: [{ t: 'dmg', m: 0.6 }, { t: 'taunt', dur: 6 }, { t: 'wState', s: 'rg_tum', dur: 5, to: 'self' }, { t: 'dmg', m: 1.95, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '왕년 이야기를 하며 배를 내민다. 직선 4칸의 적이 6초 동안 나를 노린다. 5초 동안 나를 때린 적은 배에 튕겨 나가며 다친다 (네 번까지). 이야기 끝에 온 배를 던져 모두 250%, 한 칸 밀어낸다.' },
  aw: { name: '그때 그 자세', tg: 'dir', len: 4, side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.4, 1.5, 2.1], eff: [{ t: 'dmg', m: 0.6 }, { t: 'taunt', dur: 7 }, { t: 'wState', s: 'rg_tum2', dur: 6, to: 'self' }, { t: 'dmg', m: 1.1, b: 1 }, { t: 'dmg', m: 1.72, b: 2 }, { t: 'knock', n: 2, row: 1, b: 2 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 2 }],
    desc: '숨을 참고 배를 북처럼 부풀린다. 직선 4칸의 적이 7초 동안 나를 노리고, 6초 동안 때리면 튕겨 나간다 (다섯 번까지). 배치기 두 번까지 모두 320%, 뒤의 적까지 두 칸 민다. 내 방어 10초 +30%.' } });

// ── 존 워커: 달려가 한 적을 방패 모서리로 내리찍고 또 찍는다
function edge(name, every, m) { K.state(name, { every: every, tick: function (sim, u, st) { var v = st.t0 && !st.t0.dead ? st.t0 : foes(sim, u, 2)[0]; if (!v) return; st.t0 = v; st.n++; st.p = [v.x, v.y]; some(sim, u, st, [v], [{ t: 'dmg', m: m }]); sim.emit({ t: 'wiStab', id: u.id, tid: v.id, i: st.n }); }, k: 'jw2_chop' }); }
edge('jk_edge', 0.4, 0.9); edge('jk_edge2', 0.3, 0.66);
hero('walker', { arch: 'flurry', c: ['#c84048', '#1c2438', '#e8eef8'],
  base: { name: '모서리', tg: 'dir', len: 5, ride: 'save', dash: true, side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.4], eff: [{ t: 'dmg', m: 2.05 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self' }, { t: 'wState', s: 'jk_edge', dur: 0.85, to: 'self' }],
    desc: '방패를 앞세워 직선 5칸을 달려 205%. 끝에서 가까운 적 하나를 모난 방패로 두 번 더 내리찍어 90%씩. 5초 동안 나를 노리게 하고 공격의 80%만큼 보호막을 두른다.' },
  aw: { name: '한 번만 더', tg: 'dir', len: 5, ride: 'save', dash: true, side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.4], eff: [{ t: 'dmg', m: 2.6 }, { t: 'taunt', dur: 6 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'self' }, { t: 'wState', s: 'jk_edge2', dur: 1.25, to: 'self' }],
    desc: '직선 5칸을 달려 260%, 한 칸 민다. 가까운 적 하나를 찌그러진 방패로 네 번 찍어 65%씩. 6초 동안 나를 노리게 하고 보호막(공격의 120%).' } });

// ── 옐레나: 조끼 주머니마다 덫 하나
hero('yelena', { arch: 'turret', c: ['#a8e858', '#28381c', '#f4ffd8'],
  base: { name: '주머니가 많으면', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'thunder', ic: 'hunt', beats: [0.55], eff: [{ t: 'dmg', m: 1.4 }, { t: 'gauge', v: -50 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'wTrap', n: 4, dur: 15, spread: 1, r: 0, k: 'ye_trap', eff: [{ t: 'dmg', m: 0.68 }, { t: 'status', s: 'slow', dur: 4 }] }],
    desc: '조끼 주머니에서 단추 덫을 꺼내 5칸 안의 적 발밑에 던진다. 적 하나에게 140%, 게이지를 50 깎고 8초 느리게 한다. 덫 넷이 그 둘레에 15초 숨어, 밟은 적마다 70%. 적이 선 자리의 덫은 바로 터진다.' },
  aw: { name: '언니가 가르친 자세', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'thunder', ic: 'hunt', beats: [0.5, 0.95], eff: [{ t: 'dmg', m: 0.7 }, { t: 'dmg', m: 1.2, b: 1 }, { t: 'gauge', v: -70, b: 1 }, { t: 'status', s: 'slow', dur: 10, b: 1 }, { t: 'wTrap', n: 6, dur: 15, spread: 1, r: 0, k: 'ye_trap', eff: [{ t: 'dmg', m: 0.68 }, { t: 'status', s: 'slow', dur: 4 }], b: 1 }, { t: 'blink', b: 1 }],
    desc: '덫을 여섯 깔고 무릎을 꿇어 멋진 자세를 잡는다. 적 하나에게 모두 185%, 게이지를 70 깎고 10초 느리게 한다. 덫은 15초 숨어, 밟은 적마다 65%. 연막 덫으로 나는 자리를 옮긴다.' } });

// ── 센트리: 눈부신 나와 새까만 내가 같이 나온다
K.pet('se_dark', { size: 1.25, name: '까만 반쪽', base: 'm_sword', sprite: 'sk2_se_dark', hp: 1, c: ['#ffd850', '#08060c', '#ffffff'], rise: 'se_stand' });
hero('sentry', { arch: 'clone', c: ['#ffd850', '#100c18', '#fffbe0'],
  base: { name: '저는 그냥 밥이에요', tg: 'enemy', rng: [1, 4], side: 'enemy', fx: 'holy', ic: 'sun', beats: [0.6, 0.95], eff: [{ t: 'dmg', m: 1.85, type: 'magic' }, { t: 'dmg', m: 0.9, type: 'magic', b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'wPet', pet: 'se_dark', n: 1, dur: 8, at: 'tgt', k: 0.6, ka: 0.42, kh: 0.7, b: 1 }],
    desc: '금빛 주먹을 내지르면 등 뒤 그림자가 혼자 일어나 함께 친다. 4칸 안의 적 하나에게 모두 마법 275%, 두 칸 밀어낸다. 까만 반쪽이 8초 남아 제멋대로 싸운다. 본인이 더 놀란다.' },
  aw: { name: '불을 끄지 마', tg: 'enemy', rng: [1, 4], side: 'enemy', fx: 'holy', ic: 'sun', beats: [0.45, 0.7, 0.95, 1.2, 1.85], eff: [{ t: 'dmg', m: 0.45, type: 'magic' }, { t: 'dmg', m: 0.45, type: 'magic', b: 1 }, { t: 'dmg', m: 0.45, type: 'magic', b: 2 }, { t: 'dmg', m: 0.45, type: 'magic', b: 3 }, { t: 'dmg', m: 2.35, type: 'magic', b: 4 }, { t: 'knock', n: 3, b: 4 }, { t: 'gauge', v: -40, b: 4 }, { t: 'wPet', pet: 'se_dark', n: 1, dur: 10, at: 'tgt', k: 0.6, ka: 0.5, kh: 0.7, b: 4 }],
    desc: '빛과 그림자가 번갈아 치고, 한 점에서 함께 친다. 4칸 안의 적 하나에게 모두 마법 380%, 세 칸 밀고 게이지를 40 깎는다. 까만 반쪽이 10초 남아 싸운다. 불을 끄면 큰일 난다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  A.add('sk2_gv_tin', { g: 'pet', rim: '#fff0c8', draw: function (g, pose, st) {      // 젓가락 팔다리의 모래빛 쇠 병사. 주걱꼴 머리, 두 손으로 든 작은 총
    var C = '#d8b070', D = '#8c6838', N = '#30241c', s = st === 1 ? 3 : st === 2 ? -3 : 0, a = pose === 'atk';
    if (pose === 'die') { P(g, V([12, 58, 28, 52, 30, 58, 14, 62]), C, 1, 0.8); P(g, el(42, 56, 6, 4), C, 1, 0.8); line(g, [22, 50, 48, 60], D, 1.8); return; }
    A.lean(g, pose, -0.06, function () {
      [[29, 28 - s], [35, 36 + s]].forEach(function (q) { line(g, [q[0], 42, q[1], 50, q[1] - 1, 59], D, 2.2); P(g, V([q[1] - 4, 58, q[1] + 4, 58, q[1] + 4, 61, q[1] - 4, 61]), C, 0.8, 0.6); dot(g, q[1], 50, 1.7, C); });
      P(g, V([26, 26, 38, 26, 36, 40, 28, 40]), C, 2, 1.2); P(g, V([28, 40, 36, 40, 35, 44, 29, 44]), D, 0.8, 0.6); line(g, [29, 31, 35, 31], D, 1); P(g, V([37, 24, 43, 22, 43, 34, 38, 34]), D, 0.8, 0.6);
      P(g, cap(32, 26, 31, 19, 1.5), D, 0.6, 0.4); P(g, V([27, 6, 34, 5, 38, 12, 34, 20, 29, 20, 26, 13]), C, 2, 1.2); dot(g, 30, 11, 1.7, N); dot(g, 35, 11, 1.5, N); dot(g, 30, 10.6, 0.7, '#ff9040');
      line(g, [26, 28, 23, 35, a ? 40 : 32, 36], D, 2); line(g, [38, 28, 41, 33, a ? 46 : 40, 35], D, 2); P(g, V([a ? 34 : 26, 33, a ? 58 : 50, 32, a ? 58 : 50, 35, a ? 44 : 36, 36, a ? 42 : 34, 40, a ? 38 : 30, 39]), N, 0.8, 0.6); if (a) { dot(g, 60, 33.4, 2.6, '#ff7048'); dot(g, 60, 33.4, 1.3, '#fff0c0'); }
    });
  } });
  A.add('sk2_se_dark', { g: 'pet', rim: '#ffd850', glow: function (g) { A.halo(g, 32, 36, 25, '#ffd850', 0.18); }, draw: function (g, pose, st) {      // 빛을 빨아들이는 까만 사람 그림자. 눈 자리만 흰 점 둘
    var C = '#08060c', S = '#1c1828', s = st === 1 ? 2 : st === 2 ? -2 : 0, a = pose === 'atk';
    if (pose === 'die') { P(g, B([10, 60, 18, 55, 32, 53, 46, 55, 54, 60, 32, 63]), C, 1, 0.4); dot(g, 28, 57, 1.2, '#fff'); dot(g, 35, 57, 1.2, '#fff'); return; }
    A.lean(g, pose, 0.16, function () {
      P(g, V([20, 26, 10, 52 + s, 18, 50, 16, 60, 26, 54, 32, 61, 38, 54, 48, 60, 46, 50, 54, 52 - s, 44, 26]), S, 1, 0.3, 0); P(g, cap(28, 42, 26 - s, 57, 3.6), C, 0.6, 0.2, 0); P(g, cap(36, 42, 38 + s, 57, 3.6), C, 0.6, 0.2, 0); P(g, V([21, 24, 43, 24, 39, 44, 25, 44]), C, 1, 0.3, 0);
      P(g, a ? cap(42, 27, 58, 28, 3.6) : cap(43, 27, 46, 42, 3.2), C, 0.6, 0.2, 0); if (a) P(g, el(60, 28, 5, 5), C, 0.6, 0.4, 0); P(g, cap(21, 27, a ? 14 : 18, a ? 34 : 42, 3.2), C, 0.6, 0.2, 0);
      P(g, el(32, 15, 8, 9), C, 1, 0.4, 0); P(g, V([24, 12, 26, 3, 30, 7, 33, 1, 36, 7, 40, 4, 40, 13]), C, 0.4, 0.2, 0); dot(g, 29, 15, 1.7, '#ffffff'); dot(g, 36, 15, 1.7, '#ffffff');
    });
  } });
})();
if (typeof document === 'undefined' && !Q.b) return;
var b0 = Q.b, kind = b0.kind, sg = b0.sg, pts = b0.pts, poly = b0.poly, ell = b0.ell, disc = b0.disc, bf = b0.bf, pk = b0.pk, dk = b0.dk, lim = b0.lim, sil = b0.sil, kn = b0.kn, put = b0.put, star4 = b0.star4, con = b0.con, marks = b0.marks, mid = b0.mid, pals = b0.pals, bits = b0.bits, trail = b0.trail, at = b0.at, volt = b0.volt, zig = b0.zig, puffs = b0.puffs, st = b0.st, hs = b0.hs, u01 = b0.u01, out = b0.out, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, W = '#ffffff', X = b0.X, U = b0.U;
function reg(id, big, o) { K.reg(id, big, o); }
function two(id, fn) { fn(id, false, DS.SKILLS[DS.wiUlt(id, false)].beats); fn(id, true, DS.SKILLS[DS.wiUlt(id, true)].beats); }
// ── 둘째 마당 (8.9.32): 이 묶음의 열세 명이 함께 쓰는 덧붓. 붓은 sk2_gfx.js 의 K.G 를 그릴 때 찾는다 (여기서 받아 두지 않는다)
function c3env(el, dur, i, o) { return max(0, min(1, el / i, (dur - el) / o)); }
function c3far(V) { return V.W / (V.k || 2) * 0.8; }      // 화면 끝까지 닿는 거리 (칸px)
function c3keep(c, key, p) { (c[key] = c[key] || []).push(p); return p; }
function c3cut(key) { return function (c) { c[key + 'Cut'] = true; (c[key] || []).forEach(function (p) { if (p) p.t = p.dur; }); }; }
function c3saber(g, l, w, col, a, fl) { var A; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; A = g.globalAlpha * a; [[w * 4.4, col, 0.22], [w * 2.1, col, 0.85], [w * 0.95, W, 1]].forEach(function (m) { g.globalAlpha = A * m[2]; g.strokeStyle = m[1]; g.lineWidth = m[0] * (1 + 0.08 * sin((fl || 0) * 44)); g.beginPath(); g.moveTo(2, 0); g.lineTo(l, 0); g.stroke(); }); g.restore(); }      // 빛의 칼: 번짐 · 몸 · 흰 심 (손잡이 끝이 원점, +x 쪽으로 선다)
// 끝내기의 손: 흰 섬광 한 장, 빛깔 씻김, 큰 진동, 잦아드는 흔들림
function c3fin(c, key, col) { c.flash(W, 0.1).wash(col, 0.09, 0.6); K.G.buzz(c, [80, 40, 150]); [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!c[key + 'Cut']) c2.shake(0.22 - 0.06 * j); }); }); }
// 박자마다 찍히는 글씨 한 자 (기술 이름의 글자나 우리가 지은 짧은 말). 화면 밖으로 나갈 자리는 화면 안으로 당긴다. p: { txt, T [찍히는 때 …], cols, sz, gap, last 마지막 글자의 배율, up, dk 테 빛깔 }
kind('c3_glyph', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, n = p.T.length, k = V.k || 2, sz = p.sz, gap = p.gap || sz * 1.2, half = gap * (n - 1) / 2 + sz * 0.7, dk2 = p.dk || '#0a0c18', i;
  var cx = max(V.cam.x + 6 / k + half, min(V.cam.x + V.W / k - 6 / k - half, x)), cy = max(V.cam.y + 96 / k + sz, y - p.up), gone = 1 - u01((el - p.dur + 0.6) / 0.6);
  for (i = 0; i < n; i++) {
    var age = el - p.T[i]; if (age < 0) continue;
    var z = V.calmN ? 1 : u01(age * 7), s = sz * (i === n - 1 ? p.last || 1 : 1) * (1 + (1 - z) * 0.9), px = cx + (i - (n - 1) / 2) * gap, c0 = p.cols[i % p.cols.length];
    g.save(); g.translate(px, cy); g.globalAlpha *= gone * u01(age * 12);
    G.soft(g, 0, 0, s * 0.95, dk2, 0.8); G.glow(g, 0, 0, s * (1 + 0.5 * (1 - z)), c0, age < 0.3 ? 0.95 : 0.5);
    g.rotate((i % 2 ? 0.05 : -0.06) * (1 + (1 - z) * 2));
    g.font = '900 ' + s.toFixed(1) + 'px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = dk2; g.lineWidth = s * 0.24; g.strokeText(p.txt[i], 0, 0); g.strokeStyle = c0; g.lineWidth = s * 0.1; g.strokeText(p.txt[i], 0, 0);
    g.fillStyle = '#fbfdff'; g.fillText(p.txt[i], 0, 0);
    g.restore();
    if (age < 0.3) { G.ring(g, px, cy, s * (0.5 + 0.9 * G.out(age / 0.3)), c0, gone * (1 - age / 0.3), { w: 1.8, sq: 1 }); if (!V.lite) G.sparks(g, px, cy, age / 0.3, i + 13, c0, { n: 6, r: 16, up: 0.5, len: 5 }); }
  }
} });
// 맞은 자리마다 한 수 (한 조각이 모두 그린다). p: { pts, cc, an 벤 방향, R } 칼자국 + 섬광 + 불티
kind('c3_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = p.pts || [[0, 0]], R = p.R || 13, i;
  for (i = 0; i < P.length; i++) { var px = x + P[i][0], py = y - 5 + P[i][1]; if (p.an != null) G.slash(g, px, py, p.an + (i % 2 ? 0.3 : -0.3), R, f, i % 2 ? W : p.cc, { arc: 1.9, w: 0.36, dir: i % 2 ? 1 : -1 }); G.glow(g, px, py, R * (0.7 + f), p.cc, (1 - f) * 0.7); G.ring(g, px, py + 6, R * (0.3 + G.out(f)), p.cc, (1 - f) * (1 - f), { w: 1.6 }); if (f < 0.4) G.flare(g, px, py, R * 0.8, p.cc, 1 - f / 0.4, 0.4); if (!V.lite) G.sparks(g, px, py, f, i + 5, p.c2 || p.cc, { n: 5, r: R * 1.5, up: 0.4, len: 5 }); }
} });

// ───────── 만달로리안 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 둘레에 추적기의 붉은 고리가 먼저 돈다. 쇠 창이 빛나는 호를 남기며 세 번 쓸고, 마지막에 땅에 내리꽂혀 고리가 퍼진다. 깨진 땅과 먼지가 오래 남는다
var MD = { ink: '#181e28', st: '#c0ccd8', lit: '#f4f8ff', d: '#5c6878', r: '#ff5038', y: '#ffd070', br: '#6c4830', k: '#0a0e16' };
function mdSpear(g, R) {      // 장난감 같은 창: 하늘빛 자루에 노란 띠, 주황 손잡이, 둥근 금빛 촉
  bf(g, MD.ink, [[-22, 0], [R - 4, 0]], 3.4); bf(g, '#2c68c0', [[-22, 0.6], [R - 4, 0.6]], 2.3); bf(g, '#60b8ff', [[-22, -0.3], [R - 4, -0.3]], 1.6); bf(g, '#d8f4ff', [[-20, -1], [R - 6, -1]], 0.5); for (var i = -17; i < R - 8; i += 9) if (i < -8 || i > 10) bf(g, '#ffd840', [[i, -2.2], [i, 2.2]], 1.3); dk(g, MD.ink, '#ff5868', -23, 0, 4, 4, 1.6); pk(g, MD.ink, '#ffc830', [[R - 9, -6], [R - 2, -4.6], [R + 9, 0], [R - 2, 4.6], [R - 9, 6], [R - 6, 0]], 2.2); poly(g, '#fff4b0', [[R - 7, -4.2], [R - 1, -3], [R + 7, 0], [R - 4, 0]]); bf(g, MD.ink, [[-7, 0], [9, 0]], 3.9); bf(g, '#ff8c30', [[-6, 0], [8, 0]], 2.9); bf(g, '#ffc890', [[-5, -1.3], [7, -1.3]], 0.6); }
kind('md_tag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 머리 위에 뜬 붉은 고리와 동전 표. 값이 매겨졌다
  var G = K.G; if (!G) return; var q = U.follow(V, p), a = min(1, p.t * 6, max(0, (p.dur - p.t) * 4)), t = V.calmN ? 0.4 : time * 2.4, Y = q[1] - 27, s = 1 + 0.9 * (1 - X.ease(sg(p.t, 0, 0.3)));
  g.save(); g.globalAlpha *= a; g.strokeStyle = MD.ink; g.lineWidth = 3.6; ell(g, q[0], Y, 9 * s, 3.8 * s); g.stroke(); G.ring(g, q[0], Y, 9 * s, MD.r, 1, { w: 1.8, sq: 0.42 }); G.orb(g, q[0] + cos(t) * 9 * s, Y + sin(t) * 3.8 * s, 1.8, MD.r, 1); if (p.t < 0.35) G.flare(g, q[0], Y, 18 * (1 - p.t / 0.35), MD.r, 1 - p.t / 0.35, 0.3);
  put(g, q[0], Y - 10, Math.abs(cos(t * 1.2)) * 0.8 + 0.2, 1, 0, function () { dk(g, MD.ink, MD.y, 0, 0, 5, 5, 1.8); disc(g, '#fff0b0', -1, -1.2, 2.6, 2.2); disc(g, MD.br, 0, 0, 1.7); }); g.restore();
} });
kind('c2md_scan', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 추적기가 둘레를 훑는다: 어두워진 바닥, 눈금이 박힌 테, 부채꼴로 도는 붉은 빛. 빛이 지나간 적의 발밑에 모난 표적이 찍힌다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.12, 0.4), R = p.r * G.out(el * 3.4), t = G.t(V, el), b = t * 5.2 - 1.2, i, P = p.pts || [], bl = V.calmN ? 1 : 0.6 + 0.4 * sin(el * 18); y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 1.8, MD.k, 0.85, 0.6); G.soft(g, x, y, R * 1.3, MD.k, 0.7, 0.6);
  g.save(); g.translate(x, y); g.scale(1, 0.6); g.strokeStyle = '#a01c10'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < 12; i++) { g.globalAlpha = a * 0.62 * (1 - i / 12) * (1 - i / 12); g.fillStyle = MD.r; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, b - (i + 1) * 0.1, b - i * 0.1 + 0.01); g.closePath(); g.fill(); }      // 부채꼴 잔상
  g.globalAlpha = a; g.strokeStyle = MD.r; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.globalAlpha = a * 0.4; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 0, R * 0.66, 0, PI * 2); g.stroke(); g.beginPath(); g.arc(0, 0, R * 0.33, 0, PI * 2); g.stroke();
  for (i = 0; i < 24; i++) { var c = i * PI / 12, r0 = R * (i % 6 ? 0.93 : 0.86); g.globalAlpha = a * (i % 6 ? 0.55 : 1); g.strokeStyle = i % 6 ? MD.r : MD.y; g.lineWidth = i % 6 ? 0.9 : 1.6; g.beginPath(); g.moveTo(cos(c) * r0, sin(c) * r0); g.lineTo(cos(c) * R * 1.03, sin(c) * R * 1.03); g.stroke(); }
  g.globalAlpha = a; g.strokeStyle = '#ffd0c0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(b) * R, sin(b) * R); g.stroke();
  g.restore();
  G.glow(g, x + cos(b) * R, y + sin(b) * R * 0.6, 4, MD.r, 0.9); i = (el * 1.8) % 1; G.ring(g, x, y, R * i, MD.r, (1 - i) * 0.45, { w: 1, sq: 0.6 });
  for (i = 0; i < P.length; i++) { var z = u01((el - 0.1 - i * 0.07) / 0.18); if (z <= 0) continue; var px = x + P[i][0], py = y + P[i][1], r = 9 * (2.2 - 1.2 * G.back(z)), k;      // 찍힌 표적: 네 귀의 꺾쇠
    G.soft(g, px, py, 13, MD.k, 0.6, 0.6); g.save(); g.translate(px, py); g.scale(1, 0.6); g.rotate(PI / 4 + (1 - z) * 1.2); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    [[3.2, MD.r, 0.3], [1.5, MD.r, 1], [0.6, '#fff0e0', 1]].forEach(function (m) { g.globalAlpha = a * z * m[2] * (m[0] > 1 ? 1 : bl); g.strokeStyle = m[1]; g.lineWidth = m[0]; for (k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cos(k * PI / 2 - 0.45) * r, sin(k * PI / 2 - 0.45) * r); g.lineTo(cos(k * PI / 2) * r * 1.16, sin(k * PI / 2) * r * 1.16); g.lineTo(cos(k * PI / 2 + 0.45) * r, sin(k * PI / 2 + 0.45) * r); g.stroke(); } });
    g.restore(); if (z < 1) G.flare(g, px, py, 10, MD.r, 1 - z, 0.3); }
  g.restore();
} });
kind('md_rope', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 손목에서 날아간 줄이 적을 낚아챈다
  var G = K.G; if (!G) return; var q = U.follow(V, p), u = X.ease(sg(f, 0, 0.35)), a = 1 - sg(f, 0.8, 1), X1 = x + (q[0] - x) * u, Y1 = y - 14 + (q[1] - y + 10) * u, P = [], i; for (i = 0; i <= 10; i++) { var v = i / 10; P.push([x + (X1 - x) * v, y - 14 + (Y1 - y + 14) * v + sin(v * 9 + f * 12) * 4 * (1 - sg(f, 0.35, 0.5))]); }
  g.save(); g.globalAlpha *= a; bf(g, MD.ink, P, 1.8); bf(g, MD.st, P, 1); bf(g, MD.lit, P, 0.45); G.orb(g, X1, Y1, 2.6, MD.y, 1); G.flare(g, x, y - 14, 10 * (1 - u) + 2, MD.y, 1 - u, 0.3);
  if (u >= 1) { var h = sg(f, 0.35, 0.7); g.strokeStyle = MD.ink; g.lineWidth = 3; for (i = 0; i < 2; i++) { ell(g, q[0], q[1] - 6 + i * 6, 9, 3.4); g.stroke(); } g.strokeStyle = MD.lit; g.lineWidth = 1.4; for (i = 0; i < 2; i++) { ell(g, q[0], q[1] - 6 + i * 6, 9, 3.4); g.stroke(); } if (h < 1) { G.hit(g, q[0], q[1] - 4, 12, h, MD.y, 3); G.sparks(g, q[0], q[1] - 4, h, 5, MD.lit, { n: 6, r: 18, len: 5 }); } }
  g.restore();
} });
kind('md_spear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 장식 없는 쇠 창이 크게 쓸고 지나간다. 창끝이 지나간 자리에 굵은 호가 남는다
  var G = K.G; if (!G) return; var u = X.ease(sg(f, 0, 0.46)), a = min(1, f * 10) * (1 - sg(f, 0.62, 1)), b = p.b + p.s * u * 5.2, P = [], i, R = p.r; for (i = 0; i <= 18; i++) { var c = b - p.s * (1 - i / 18) * min(2.8, u * 5.2); P.push([x + cos(c) * (R + 6), y - 6 + sin(c) * (R + 6) * 0.6]); }
  g.save(); g.globalAlpha *= a;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.25; bf(g, '#8cb4e0', P, function (v) { return 19 * v; }); g.globalAlpha *= 3.2; bf(g, MD.st, P, function (v) { return 9.5 * v; }); bf(g, W, P, function (v) { return 4 * v * v; }); g.restore();
  U.frame(g, x, y - 6, Math.atan2(sin(b) * 0.6, cos(b)), function () { g.scale((0.64 + 0.36 * Math.abs(cos(b))) * 1.25, 1.5); mdSpear(g, R / 1.25); });
  G.flare(g, x + cos(b) * (R + 7), y - 6 + sin(b) * (R + 7) * 0.6, 9, MD.lit, 0.9, b); if (!V.lite) G.sparks(g, x + cos(b) * (R + 6), y - 2 + sin(b) * (R + 6) * 0.6, (f * 5) % 1, Math.floor(f * 5) + p.sd, MD.y, { n: 4, r: 14, len: 5 });
  g.restore();
} });
kind('c2md_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 창날이 스친 자리: 쓸고 간 쪽으로 누운 짧은 쇠빛 한 줄과 금빛 불티 (한 조각이 모두 그린다. 흰빛은 작게)
  var G = K.G; if (!G) return; var P = p.pts || [], i, o = G.out(f * 2.2), fa = (1 - f) * (1 - f);
  for (i = 0; i < P.length; i++) { var px = x + P[i][0], py = y - 6 + P[i][1], b = Math.atan2(P[i][1], P[i][0]) + p.s * PI / 2, dx = cos(b) * 13, dy = sin(b) * 13 * 0.7;
    G.streak(g, px - dx * o, py - dy * o, px + dx * o, py + dy * o, 3.2 * (1 - f) + 0.4, MD.st, fa); G.streak(g, px - dx * o * 0.6, py - dy * o * 0.6, px + dx * o * 0.6, py + dy * o * 0.6, 1, W, fa);
    G.glow(g, px, py, 6, MD.y, fa * 0.6); if (!V.lite) G.sparks(g, px + dx * 0.5, py + dy * 0.5, f, i + 5, MD.y, { n: 5, r: 18, up: 0.5, len: 6 }); }
} });
kind('md_bird', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 휘파람 부는 새끼 화살: 어깨에서 꼬불꼬불 올랐다 내리꽂힌다
  var G = K.G; if (!G) return; var q = U.follow(V, p), u = min(1, f / 0.7), P = [], i, n = 9; for (i = 0; i <= n; i++) { var v = max(0, u - (n - i) * 0.035), m = 1 - v, cx = x + p.b * 46, cy = y - 74; P.push([m * m * x + 2 * m * v * cx + v * v * q[0] + sin(v * 22 + p.b) * 5 * m, m * m * (y - 16) + 2 * m * v * cy + v * v * (q[1] - 5)]); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - sg(f, 0.7, 1)) * 0.3; bf(g, MD.y, P, function (v) { return 5 * v; }); g.globalAlpha *= 3.3; bf(g, MD.y, P, function (v) { return 2.2 * v; }); bf(g, W, P, function (v) { return 0.9 * v; }); g.restore();
  if (u < 1) G.orb(g, P[n][0], P[n][1], 2.2, MD.y, 1); else { var h = sg(f, 0.7, 1); G.hit(g, q[0], q[1] - 5, 13, h, MD.y, p.b + 3); if (!V.lite) G.sparks(g, q[0], q[1] - 5, h, p.b + 6, MD.lit, { n: 6, r: 18, len: 5 }); }
} });
kind('md_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 화면 위 끝에서 창이 내리꽂힌다. 쇠빛 줄기가 위로 솟고, 땅을 가르는 빛살과 붉은 고리가 화면 끝까지 퍼진다
  var G = K.G; if (!G) return; var el = f * p.dur, dn = u01(el / 0.1), h = u01((el - 0.1) / 0.7), a = 1 - sg(f, 0.85, 1), R = p.r, X1 = x + p.s * 12, Y1 = y + 6, top = V.cam.y - 10, far = c3far(V), i, yy = top + (Y1 - top) * dn * dn;
  g.save(); g.globalAlpha *= a;
  if (el >= 0.1) { var o = G.out(h), fa = (1 - h) * (1 - h);
    G.pillar(g, X1, Y1 + 2, 10 * (1 - h) + 2, Y1 - top, MD.st, fa * 0.55); G.pillar(g, X1, Y1 + 2, 3.4 * (1 - h), Y1 - top, MD.lit, fa * 0.8);
    g.save(); g.translate(X1, Y1); g.scale(1, 0.6); for (i = 0; i < (V.lite ? 6 : 10); i++) { var b = i * PI * 2 / 10 + 0.2 + (hs(i, 4) - 0.5) * 0.3, r0 = 10 + far * 0.25 * o, r1 = 16 + far * (0.75 + 0.4 * hs(i, 7)) * o; G.streak(g, cos(b) * r0, sin(b) * r0, cos(b) * r1, sin(b) * r1, 2.6 * (1 - h) + 0.5, i % 3 ? MD.st : MD.y, fa); } g.restore();      // 땅을 가르는 빛살
    G.ring(g, X1, Y1, R * (0.15 + 1.1 * o), MD.st, fa, { w: 3.4 * (1 - h) + 0.6, sq: 0.6 }); G.ring(g, X1, Y1, R * 0.3 + far * o, MD.r, fa, { w: 3 * (1 - h) + 0.6, sq: 0.6 }); G.ring(g, X1, Y1, R * 0.2 + far * 0.62 * o, MD.y, (1 - h) * 0.6, { w: 1.6, sq: 0.6 });
    if (h < 0.25) { G.glow(g, X1, Y1 - 4, 11, W, (0.25 - h) / 0.25 * 0.45); G.flare(g, X1, Y1 - 2, 22, MD.y, 1 - h / 0.25, 0.2); }
    if (!V.lite) { G.sparks(g, X1, Y1 - 2, h, 6, MD.y, { n: 16, r: R * 1.3, up: 0.8, len: 9 }); G.debris(g, X1, Y1, h, 8, '#6c7484', { n: 10, r: R * 1.1, h: 30, s: 3.2, dark: '#1c2028' }); } }
  if (dn < 1) { g.save(); g.globalCompositeOperation = 'lighter'; bf(g, '#8cb4e0', [[X1 + p.s * 8, top], [X1 + p.s * 1, yy - 50]], function (v) { return 7 * v; }); g.globalAlpha *= 0.9; bf(g, W, [[X1 + p.s * 8, top], [X1 + p.s * 1, yy - 50]], function (v) { return 2.4 * v; }); g.restore();
    U.frame(g, X1, yy, PI / 2 - p.s * 0.12, function () { g.scale(1.35, 1.35); g.translate(-33, 0); mdSpear(g, 30); }); }
  g.restore();
} });
kind('md_stuck', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 박힌 쇠 창: 부르르 떨며 쇠 울리는 고리를 내다 잦아든다
  var G = K.G; if (!G) return; var el = f * p.dur - 0.1; if (el < 0) return; var a = 1 - u01((el - p.dur + 0.7) / 0.5), dec = Math.exp(-el * 1.7), tr = V.calmN ? 0 : sin(el * 40) * 0.12 * dec, X1 = x + p.s * 12, Y1 = y + 6, i, tx = X1 - p.s * 5.5, ty = Y1 - 48;
  g.save(); g.globalAlpha *= a; G.soft(g, X1 + 8, Y1 + 2, 16, '#000000', 0.4, 0.3);
  for (i = 0; i < 3; i++) { var z = (el * 2.6 - i * 0.33) % 1; if (el * 2.6 - i * 0.33 < 0 || dec < 0.08) continue; G.ring(g, tx + (X1 - tx) * (i / 3), ty + (Y1 - ty) * (i / 3), 5 + 22 * z, i % 2 ? MD.y : MD.lit, (1 - z) * dec * 0.9, { w: 1.3, sq: 0.45, core: false }); }      // 쇠가 우는 고리
  g.save(); g.translate(X1, Y1); g.rotate(PI / 2 - p.s * 0.12 + tr); g.scale(1.35, 1.35); g.translate(-33, 0); mdSpear(g, 30); if (el < 1.1) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - el / 1.1) * 0.8; bf(g, '#ffb070', [[14, 0], [37, 0]], function (v) { return 1 + 2.4 * v; }); bf(g, '#fff0d0', [[24, 0], [38, 0]], function (v) { return 1.4 * v; }); } g.restore();
  G.soft(g, X1, Y1 + 1, 8, '#05070c', 0.9, 0.5); if (el < 0.8) G.glow(g, X1, Y1, 9, '#ffb070', 0.9 * (1 - el / 0.8)); if (Math.abs(tr) > 0.02) G.flare(g, tx, ty - 4, 7, MD.lit, min(1, Math.abs(tr) * 9), 0.3);
  g.restore();
} });
kind('c2md_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 창 둘레의 갈라진 금과 쇠빛 불티. 금에서 새는 빛이 천천히 식는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 1.7), o = G.out(el * 6), q = u01(el / (p.dur - 0.2)), R = p.r, i, X1 = x + p.s * 12, Y1 = y + 6;
  g.save(); g.globalAlpha *= a; G.soft(g, X1, Y1, R * 2.6, MD.k, 1, 0.6); G.soft(g, X1, Y1, R * 1.8, MD.k, 0.95, 0.6);
  for (i = 0; i < 9; i++) { var b = i * 0.7 + 0.2, P = [[X1, Y1]], j; for (j = 1; j <= 4; j++) { var bb = b + (hs(i * 5 + j, 6) - 0.5) * 0.7, d = R * (0.5 + 0.7 * hs(i, 2)) * j / 4 * o; P.push([X1 + cos(bb) * d, Y1 + sin(bb) * d * 0.56]); } bf(g, '#04060a', P, function (v) { return 2.8 * (1 - v); }); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot; bf(g, '#ff9c50', P, function (v) { return 1.2 * (1 - v); }); g.restore(); } }
  g.strokeStyle = '#8c98a8'; g.lineWidth = 1; for (i = 0; i < 2; i++) { g.beginPath(); g.ellipse(X1, Y1, R * (0.36 + i * 0.3) * o, R * (0.2 + i * 0.17) * o, 0, 0.2 + i, 2.7 + i); g.stroke(); }
  if (hot > 0) { G.pool(g, X1, Y1 - 4, R * 0.8, '#ffb070', 0.55 * hot); G.embers(g, X1, Y1 + 2, R * 1.6, 40, G.t(V, time) * 1.5, 4, MD.y, V.lite ? 5 : 10, hot); if (!V.lite) G.sparks(g, X1, Y1 - 2, (el * 1.6) % 1, Math.floor(el * 1.6) + 3, MD.lit, { n: 4, r: 18, up: 0.9, len: 4 }); }
  g.restore();
} });
// 남는 자리: 바닥이 물결무늬 강철로 굳는다. 처음엔 쇳물처럼 벌겋게 흐르다 은빛으로 식고, 결이 나이테처럼 번진다
function mdPlate(h) { return b0.bake('mdPlate' + h, 660, 400, function (q) {      // 겹겹이 물결진 쇠판 (h 1 은 달군 물결만). 매 장 그리던 것을 구워 쓴다
  q.translate(330, 200); q.scale(3, 3); var R = 100, i, j; function edge(m, e) { q.beginPath(); for (i = 0; i <= 48; i++) { var b = i / 48 * PI * 2, r = R * m * (1 + 0.07 * sin(b * 3 + e) + 0.045 * sin(b * 7 - e * 2)); q[i ? 'lineTo' : 'moveTo'](cos(b) * r, sin(b) * r * 0.58); } q.closePath(); } if (!h) { edge(1.03, 1); q.fillStyle = '#080c14'; q.fill(); edge(0.99, 1); var gr = q.createLinearGradient(-R, -R * 0.5, R, R * 0.5); ['#8490a4', '#d0dcec', '#94a0b4', '#f0f8ff', '#98a4b8', '#c8d4e4', '#8490a4'].forEach(function (c, i) { gr.addColorStop(i / 6, c); }); q.fillStyle = gr; q.fill(); } edge(0.99, 1); q.clip();
  for (j = 1; j < 13; j++) { var m = j / 12.4, C = []; for (i = 0; i <= 54; i++) { var b2 = i / 54 * PI * 2, r2 = R * m * (1 + 0.13 * sin(b2 * 4 + j * 0.5) + 0.07 * sin(b2 * 9 - j)); C.push([cos(b2) * r2, sin(b2) * r2 * 0.58]); } if (h) { bf(q, '#c83408', C, 3.6); bf(q, '#ff8420', C, 2); bf(q, '#ffe090', C, 0.7); } else { bf(q, j % 2 ? '#586478' : '#7c889c', C, j % 2 ? 1.4 : 0.8); bf(q, '#ffffff', C.map(function (o) { return [o[0], o[1] + 1.7]; }), 0.36); } } }); }
kind('a2md_steel', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01((el - 0.2) / 1.9), R = p.R * G.out(el / 0.4), i, j, t = V.calmN ? 0 : G.t(V, time), gr; y += 7; function edge(m, e) { g.beginPath(); for (i = 0; i <= 48; i++) { var b = i / 48 * PI * 2, r = R * m * (1 + 0.07 * sin(b * 3 + e) + 0.045 * sin(b * 7 - e * 2)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + sin(b) * r * 0.58); } g.closePath(); } g.save(); g.globalAlpha = a * 0.5 * hot; g.fillStyle = '#080c18'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, R * 1.9, MD.k, 1, 0.6); g.imageSmoothingEnabled = true; var zs = R / 100; b0.stamp(g, mdPlate(0), x, y, 330, 200, 0, zs / 3); if (hot > 0) b0.stamp(g, mdPlate(1), x, y, 330, 200, 0, zs / 3, zs / 3, hot); g.save(); edge(0.99, 1); g.clip();
  var sx = x - R * 1.3 + ((t * 0.55) % 1.6) / 1.6 * R * 2.8; g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.32 * (1 - hot); gr = g.createLinearGradient(sx - 22, 0, sx + 22, 0); gr.addColorStop(0, '#c8e0ff00'); gr.addColorStop(0.5, '#f4f8ff'); gr.addColorStop(1, '#c8e0ff00'); g.fillStyle = gr; pts(g, [[sx - 8, y - R], [sx + 36, y - R], [sx + 8, y + R], [sx - 36, y + R]]); g.fill(); g.restore(); if (hot > 0) { G.glow(g, x, y, R * 1.2, '#ff8a3c', hot * 0.55, 0.58); G.embers(g, x, y, R * 1.7, 60, t * 1.3, 4, MD.y, V.lite ? 5 : 14, hot); } g.restore();
} });
// 끝내기: 손목에서 튀어나온 불씨 새 수십 마리가 휘파람을 불며 소용돌이쳐 오르고, 둥글게 퍼졌다가 둘레에 차례로 내리꽂혀 터진다
kind('a2md_birds', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), n = V.lite ? 12 : p.big ? 38 : 30, i, j, H = y - S.top - 8; g.save(); for (i = 0; i < n; i++) { var T0 = i * 0.016, D = 1 + 0.55 * i / n, b0a = i * 2.4, r1 = 62 + 26 * hs(i, 3), ex = x + cos(b0a) * r1, ey = y + 9 + sin(b0a) * r1 * 0.58, u = (el - T0) / D, C = []; if (u <= 0) continue; var at2 = function (v) { v = max(0, v); if (v < 0.62) { var q = v / 0.62, a = b0a + q * 7.4, r = (8 + 70 * Math.pow(q, 1.2)) * (0.8 + 0.3 * hs(i, 4)); return [x + cos(a) * r, y - 6 - H * (0.62 + 0.38 * hs(i, 5)) * G.out(q) + sin(a) * r * 0.24]; } var z = (v - 0.62) / 0.38, A = at2(0.6199), zz = z * z; return [A[0] + (ex - A[0]) * z, A[1] + (ey - A[1]) * zz]; };
    if (u < 1) { for (j = 0; j <= 9; j++) C.push(at2(u - j * 0.021)); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.55; bf(g, '#ff8a3c', C, function (v) { return 3 * (1 - v); }); g.globalAlpha = 1; bf(g, i % 3 ? '#ffd070' : '#98e0ff', C, function (v) { return 1.5 * (1 - v) + 0.1; }); g.globalCompositeOperation = 'source-over'; var h = C[0], h2 = C[1], an = Math.atan2(h[1] - h2[1], h[0] - h2[0]); G.glow(g, h[0], h[1], 8, MD.y, 0.9); b0.put(g, h[0], h[1], 1, 1, an, function () { pk(g, MD.ink, MD.lit, [[6, 0], [-3, -2.6], [-1.5, 0], [-3, 2.6]], 1.6); }); } else { var q2 = (el - T0 - D) / 0.42; if (q2 < 1) { G.ring(g, ex, ey, 3 + 21 * G.out(q2), MD.y, 1 - q2, { w: 2.4, sq: 0.58 }); G.glow(g, ex, ey - 3, 20 * (1 - q2), '#ff8a3c', 1 - q2); if (q2 < 0.4) G.flare(g, ex, ey - 4, 17 * (1 - q2), MD.lit, 1 - q2, i); if (!V.lite && i % 2) G.sparks(g, ex, ey - 2, q2, i, MD.y, { n: 5, r: 18, up: 1, len: 5 }); } } } g.restore(); g.globalAlpha = 1;
} });
two('mando', function (id, big, B) { var e = B[2], R = 42; reg(id, big, { motion: big ? '셋에게 값을 매기고 창 돌리며 걷기' : '값을 매기고 줄로 끌어와 창 휘두르기',
  cast: function (c) { con(c); c.md = []; c.dim(e + (big ? 0.7 : 0.15)).castPose(MD.st).sfx('tellTick'); K.G.buzz(c, 16);
    var sp = []; K.near({ units: Object.keys(c.V.vu).map(function (k) { return c.V.vu[k].u; }).filter(Boolean) }, c.u, 5, c.u, true).slice(0, 8).forEach(function (v) { sp.push([(v.x - c.ux) * 16, (v.y - c.uy) * 16]); });
    c3keep(c, 'md', c.fx('c2md_scan', { x: c.ux, y: c.uy, r: R, pts: sp, dur: e + 0.5 }));
    c3keep(c, 'md', c.fx('c3_glyph', { x: c.ux, y: c.uy, txt: big ? '끝낸다' : '사냥감', T: B, cols: [MD.r, MD.y, MD.lit], sz: 12, last: 1.35, up: -44, dk: MD.k, dur: e + 1.3 }));
    B.forEach(function (t, i) { c.at(max(0, t - 0.26), function (c2) { if (c.mdCut) return; c2.sfx('swoosh'); c3keep(c, 'md', c2.fx('md_spear', { x: c.ux, y: c.uy, s: i % 2 ? -1 : 1, b: i * 1.9 + (c.s0 > 0 ? 2 : -1), r: 36 + i * 4, dur: i === B.length - 1 ? 0.3 : 0.62 })); }); }); },
  cancel: c3cut('md'),
  beat: function (c, i, L) { var G = K.G, P = [];
    if (L) { c3keep(c, 'md', c.fx('a2md_steel', { x: c.ux, y: c.uy, R: big ? 84 : 74, dur: 4.5 })); c3keep(c, 'md', c.fx('a2md_birds', { x: c.ux, y: c.uy, big: big, dur: 2.7 })); c.sfx('fallWhistle'); [1.05, 1.3, 1.55].forEach(function (t) { c.at(t, function (c2) { if (c.mdCut) return; c2.sfx('emberPop').shake(0.12); K.G.buzz(c2, 18); }); }); c3keep(c, 'md', c.fx('c2md_pit', { x: c.ux, y: c.uy, s: c.s0, r: 34, dur: 2.8 })); c3keep(c, 'md', c.fx('md_stuck', { x: c.ux, y: c.uy, s: c.s0, dur: 2.7 })); c3keep(c, 'md', c.fx('md_slam', { x: c.ux, y: c.uy, s: c.s0, r: R + 8, dur: 1.0 })); }
    if (!i) c.at(big ? 0.06 : 0.02, function (c2) { if (c.mdCut) return; var F = K.near({ units: Object.keys(c.V.vu).map(function (k) { return c.V.vu[k].u; }).filter(Boolean) }, c.u, 5, c.u, true).sort(function (a, b) { return (b.role === 'boss') - (a.role === 'boss') || b.hp - a.hp; }).slice(0, big ? 3 : 1); F.forEach(function (v, j) { if (big) c3keep(c, 'md', c2.fx('md_bird', { x: c.ux, y: c.uy, tid: v.id, lx: v.x, ly: v.y, b: j - 1, dur: 0.5 })); if (!j) c3keep(c, 'md', c2.fx('md_rope', { x: c.ux, y: c.uy, tid: v.id, lx: v.x, ly: v.y, dur: big ? 0.6 : 0.55 })); }); c2.sfx(big ? 'whirl' : 'hook'); });
    c.hits(function (x, y) { P.push([(x - c.ux) * 16, (y - c.uy) * 16]); bits(c, x, y, [MD.st, MD.y], 2); }, 6);
    if (P.length) c3keep(c, 'md', c.fx('c2md_cut', { x: c.ux, y: c.uy, pts: P, s: i % 2 ? -1 : 1, dur: 0.3 }));
    c.sfx('guard').shake(L ? (big ? 0.4 : 0.32) : 0.14).stop(L ? 0.07 : 0.02); G.buzz(c, 24);
    if (!L) return; c.boom('slam').light(c.ux, c.uy, 40, MD.st, 0.5, 0.3); c3fin(c, 'md', MD.st); } }); });

// ───────── 그로구 ─────────
var GG = { ink: '#2c3420', g: '#a8d088', gd: '#6c9c58', robe: '#c8b490', rd: '#947c58', lit: '#e8fff0', b: '#98e8d0', st: '#a8b0bc' };
function tiny(g, up, zz) {      // 뒤에서 본 작은 그림자. 큰 귀와 자루 옷만 보인다
  var e = zz * 7, L = [['p', [[-8, 0], [-7, -13], [7, -13], [8, 0]]], ['d', 0, -19, 7.4, 6.6]]; [-1, 1].forEach(function (s) { L.push(['l', [[s * 5, -20], [s * 12, -22 + up + e * 0.6]], 3.8]); L.push(['l', [[s * 12, -22 + up + e * 0.6], [s * 18, -23 + up + e]], 2]); L.push(['l', [[s * 6, -10], [s * (9 + up * 3), -13 - up * 8]], 2]); }); sil(g, L, '#34402c', GG.g, 1.3); bf(g, GG.rd, [[-5, -11], [-5.6, -2]], 0.7); bf(g, GG.rd, [[4, -11], [5, -2]], 0.7);
}
// 8.9.41 옛 gg_lift (큰 귀 그림자와 자갈)의 그림은 거뒀다. 이름과 칸은 아래의 새 요람 조각이 이어받는다 (화면 시험 t_sk2ember 가 gg_lift 의 big 과 a.party 를 본다)

// 각성 때는 놋쇠 화살촉이 비취 막에 걸린다. 마지막 박자가 와야 낙하한다.
kind('gg_still', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, calm = V.calmN, lite = DS.ultMotion.compact(V);
  if (!DS.ultMotion.visibleCaster(V, a)) return;
  var fall = a.end ? u01((V.gclk - a.end.at) / .42) : 0;
  for (var i = 0; i < (lite ? 3 : 6); i++) {
    var side = i % 2 ? -1 : 1, b = i < 2 ? -.6 : i < 4 ? .6 : .03;
    var t = calm ? 1 : sg(p.t, .02, .29 + .046 * i);
    var r = (i < 4 ? 49 : 38) + (1 - t) * (1 - t) * 36, dy = calm ? 0 : fall * fall;
    g.save(); g.translate(x + side * cos(b) * r, y - 3 + sin(b) * r * 1.16 + dy * 36);
    g.scale(side * .84, .84); g.rotate(b * .66 - dy * 1.4);
    g.globalAlpha = t * (1 - fall * fall);
    g.fillStyle = '#261e2d'; g.fillRect(-8, -1.5, 23, 3);
    g.fillStyle = '#ffda80'; g.fillRect(-7, -.8, 22, 1);
    pk(g, '#43282a', '#ee8338', [[-12,0],[-4,-4],[-5,0],[-4,4]], 1.4);
    poly(g, '#fff5bb', [[-12,0],[-4,-4],[-5,-1]]);
    pk(g, '#412632', '#f05532', [[7,0],[10,-3],[16,-3],[14,0],[16,3],[10,3]], 1);
    g.fillStyle = '#ffe580'; g.fillRect(9, -1, 5, 1.5);
    if (t === 1 && !fall) {
      g.globalAlpha = .34; poly(g, '#29efcc', [[-10,-9],[-13,-3],[-13,4],[-10,9],[-7,0]]);
      g.globalAlpha = 1; bf(g, '#adffec', [[-10,-9],[-13,-3],[-13,4],[-10,9]], .8);
      star4(g, '#fffabb', -12, 0, calm ? 2 : 3 + sin(i + p.t * 6));
    }
    g.restore();
  }
} });
// 박힌 별은 남은 보호막만큼만 빛난다. 실제로 막아 낸 순간 보석이 빛난다.
function ggWard(g, a, w, V, front, spn, pose, step) {
  var v = w.vow, h = u01(v.shd.p / v.full), hit = !V.calmN && v.block != null ? 1 - u01((V.gclk - v.block) * 4) : 0;
  g.translate(6 + hit * 2, -5);
  if (!V.calmN) g.rotate((step === 1 ? -.22 : step === 2 ? .22 : 0) + (pose === 'atk' ? -.4 : 0));
  g.scale(.62 + .4 * h, .72 + .35 * h);
  pk(g, '#112f36', '#2b766d', [[-3,-2],[0,-4],[3,-2],[3,1],[0,4],[-3,1]], 1.5);
  poly(g, a.big ? '#fec549' : '#60f2b8', [[0,-4],[3,-2],[0,4],[-1,0]]);
  star4(g, W, 0, -.5, 1.5 + hit * 4);
}
// 첫 박자의 보호막과 회복을 구분한다. 두 번째부터는 실제로 회복한 자리만 크게 펼친다.
kind('gg_glow', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var w = V.vu[p.tid], a = p.a, lite = DS.ultMotion.compact(V), calm = V.calmN;
  if (!w || w.gone || w.u.dead || w.u.veil || !DS.ultMotion.visibleCaster(V, a)) return;
  var q = U.follow(V, p), t = calm ? .45 : X.ease(u01(f * 2.3)), r = p.focus ? 15 : 11;
  var col = a.big ? '#ffd258' : '#55f1c2', fade = 1 - sg(f, .55, 1);
  g.save(); g.translate(Math.round(q[0]), Math.round(q[1] + 2));
  // 옥빛 꼬리는 닿은 곳부터 사라져, 나중 회복을 첫 박자와 구별할 수 있다.
  if (!lite && p.heal && f < .56) {
    var dx = (p.sx - w.x) * 16, dy = (p.sy - w.y) * 16, path = [];
    for (var j = 0; j <= 9; j++) {
      var u = j / 9 * (1 - f / .56);
      path.push([dx * u + a.s * sin(PI * u) * 16, dy * u + sin(PI * u) * (a.big ? 9 : 6)]);
    }
    g.globalAlpha = (1 - f / .56) * .72;
    bf(g, col, path, function (u) { return (1 - u) * 2; });
    bf(g, W, path, function (u) { return (1 - u) * .8; });
  }
  g.scale(.85,.81);
  for (var s = -1; s <= 1; s += 2) {
    g.save(); g.scale(s, 1); g.globalAlpha = fade;
    var k = 7 + t * (r - 7);
    if (p.ward || p.focus) {
      var edge = [[k - 5,-9],[k,-5],[k,3],[k - 6,9],[k - 3,1]];
      pk(g, '#16494a', '#309585', edge, 1.5);
      poly(g, col, [[k - 5,-9],[k,-5],[k,3],[k - 2,-4]]);
      bf(g, GG.lit, [[k,3],[k - 6,9]], .8);
    }
    if (p.heal && !lite) star4(g, GG.lit, k + 2, 6 - f * 21, 2.4 * (1 - f));
    g.restore();
  }
  if (p.heal) {
    g.globalAlpha = fade;
    var y = calm ? -1 : 3 - f * 11;
    if (!calm) g.translate(a.s * t * t * 7, 0);
    if (a.big) {
      star4(g, '#8e5822', 0, y, 8 - t * 3);
      star4(g, col, 0, y, 7 - t * 3);
      star4(g, W, 0, y, 5 - t * 2);
    } else {
      g.fillStyle = '#116055'; g.fillRect(-5,y-2,10,4); g.fillRect(-2,y-5,4,10);
      g.fillStyle = GG.lit; g.fillRect(-4,y-1,8,2); g.fillRect(-1,y-4,2,8);
    }
  }
  g.restore();
} });
function ggRead(c, ev, i) {
  var a = c.motionState, e = ev[i];
  DS.ultMotion.careBeat(c, ev, i, ggWard);
  var b = a.beats[a.beats.length - 1], ids = e.i ? [] : a.party.slice();
  b.heal.forEach(function (h) { if (ids.indexOf(h.id) < 0) ids.push(h.id); });
  var n = 0;
  ids.forEach(function (id) {
    var w = c.V.vu[id];
    if (!w || w.gone || w.u.dead || w.u.veil || !c.vis(w.x, w.y) || n++ >= 10) return;
    var heal = b.heal.some(function (h) { return h.id === id; });
    c.fx('gg_glow', { a: a, sx: c.ux, sy: c.uy, tid: id, x: w.x, y: w.y, ward: !e.i && a.party.indexOf(id) >= 0, heal: heal, focus: !!e.i, dur: e.last ? .76 : .46 });
  });
}
// 8.9.32 덧그림 (붓은 K.G, 앞의 그림은 그대로 두고 그 위에 얹는다): 발밑에 비취빛 못이 번지고 잔물결이 퍼진다. 박자마다 빛이 동료에게 건너가 (각성은 별이 내려앉아) 빛기둥으로 서고, 빛가루가 오래 떠오른다
kind('gg2_aura', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.3, 1.1), t = G.t(V, time), i, q, P = p.pts || []; y += 5;
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, 70 * G.out(el * 2), '#0c2418', 0.5, 0.6); G.pool(g, x, y - 4, 64 * G.out(el * 2), GG.b, 0.5); G.pool(g, x, y - 4, 26, GG.lit, 0.5);
  for (i = 0; i < 3; i++) { q = (el * 0.55 + i / 3) % 1; G.ring(g, x, y, 8 + 84 * q, GG.b, sin(PI * q) * 0.5, { w: 1.2 }); }      // 잔물결
  p.ts.forEach(function (T, j) { var z = (el - T) / 0.7; if (z > 0 && z < 1) G.ring(g, x, y, 10 + (j === p.ts.length - 1 ? 150 : 110) * G.out(z), j % 2 ? GG.lit : GG.b, (1 - z) * (1 - z), { w: 3 * (1 - z) + 0.6 }); });
  for (i = 0; i < P.length; i++) { G.pool(g, x + P[i][0], y - 4 + P[i][1], 15, GG.b, 0.55); G.embers(g, x + P[i][0], y + P[i][1], 16, 30, t * 1.1, 3 + i, i % 2 ? GG.lit : GG.b, V.lite ? 2 : 4, 0.9); }
  G.embers(g, x, y, 110, 46, t, 9, GG.lit, V.lite ? 5 : 11, 0.8);
  g.restore();
} });
kind('gg2_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 빛이 동료에게 건너가 (각성은 별이 내려와) 빛기둥으로 선다
  var G = K.G; if (!G) return; var el = f * p.dur, P = p.pts || [], i;
  if (p.fin) { var far = c3far(V), z0 = u01(el / 0.9), wv; G.glow(g, x, y, far * 1.2, GG.b, (1 - z0) * 0.32);
    for (wv = 0; wv < 3; wv++) { var zw = u01((el - wv * 0.16) / 0.9); if (zw > 0 && zw < 1) { G.ring(g, x, y + 5, 14 + far * 1.1 * G.out(zw), GG.b, (1 - zw) * 0.5, { w: 9 * (1 - zw) + 1, sq: 0.6 }); G.ring(g, x, y + 5, 14 + far * 1.1 * G.out(zw), wv ? GG.b : GG.lit, (1 - zw) * (1 - zw), { w: 3 * (1 - zw) + 0.6, sq: 0.6 }); } }      // 비취빛 물결이 세 번 화면 끝까지
    if (p.star) for (i = 0; i < (V.lite ? 5 : 10); i++) { var su = u01((el - i * 0.05) / 0.55), sx = x + (hs(i, 3) - 0.5) * far * 1.8, sy0 = V.cam.y + 58 / (V.k || 2), sy1 = y + (hs(i, 5) - 0.5) * 60; if (su > 0 && su < 1) { G.streak(g, sx + 8, sy0 + (sy1 - sy0) * max(0, su - 0.2), sx, sy0 + (sy1 - sy0) * su, 1.6, GG.lit, 0.9); G.flare(g, sx, sy0 + (sy1 - sy0) * su, 6, GG.lit, 1, i); } else if (su >= 1) { var sz = u01((el - i * 0.05 - 0.55) / 0.5); if (sz < 1) G.ring(g, sx, sy1 + 4, 3 + 12 * sz, GG.b, 1 - sz, { w: 1.2 }); } } }      // 별이 화면 가득 내린다
  for (i = 0; i < P.length; i++) { var tx = x + P[i][0], ty = y + P[i][1], u = u01((el - i * 0.04) / 0.3), h = u01((el - 0.3 - i * 0.04) / (p.dur - 0.5)), m = 1 - u;
    if (u > 0 && u < 1) { var sx = p.star ? tx + 14 : x, sy = p.star ? ty - 74 : y - 12, px = sx + (tx - sx) * G.io(u), py = sy + (ty - 8 - sy) * G.io(u) - (p.star ? 0 : sin(PI * u) * 22); G.streak(g, px - (tx - sx) * 0.16 * m - 0.01, py - (ty - 8 - sy) * 0.16 * m - 3 * m, px, py, 1.6, GG.b, 0.9); if (p.star) G.flare(g, px, py, 7, GG.lit, 1, el * 3 + i); else G.orb(g, px, py, 2.6, GG.b, 1); }
    if (h > 0 && h < 1) { G.pillar(g, tx, ty + 6, 7, (p.fin ? 52 : 36) * G.out(h * 3), GG.b, (1 - h) * (p.fin ? 0.8 : 0.55)); G.ring(g, tx, ty + 6, 5 + 13 * G.out(h * 2), GG.lit, (1 - h) * 0.9, { w: 1.3 }); if (h < 0.5) G.flare(g, tx, ty - 16, (p.fin ? 12 : 8) * (1 - h), GG.lit, 1 - h * 2, 0.4); if (!V.lite) G.sparks(g, tx, ty - 6, h, i + 3, GG.lit, { n: 5, r: 16, grav: -14, up: 0.8, len: 3 }); } }
} });
// 떠 있는 요람과 둥둥 뜬 바위 (8.9.32 둘째 손질): 이 기술의 주인공 물체를 새로 그렸다. 바위는 어두운 면 · 돌빛 · 밝은 면 세 겹에 비취빛 테가 돌고, 힘이 풀리면 툭 떨어져 먼지가 인다
function gg2Pod(g, G, t, up, zz) {      // 떠 있는 요람 (8.9.34 다시 그렸다): 둥근 쇠 껍데기 세 겹, 안쪽의 어둠과 천, 그 속에 작은 그림자 하나. 두 귀 끝과 든 손만 보인다. 잠들면 가라앉는다
  var i, hy = -12.6 + zz * 3.6, ed = zz * 5, F = '#5e7448';
  G.pool(g, 0, 19, 17, GG.b, 0.7 * (1 - zz * 0.6)); G.glow(g, 0, 12, 10, GG.lit, (0.5 + 0.2 * sin(t * 6)) * (1 - zz * 0.7));
  dk(g, GG.ink, '#1a1612', 0, -5, 14.6, 4.6, 2.2);      // 안쪽의 어둠
  [-1, 1].forEach(function (s) { bf(g, GG.ink, [[s * 3.4, hy + 0.6], [s * 8, hy - 0.4 + ed * 0.5], [s * 13, hy - 1.8 + ed]], function (v) { return 3.1 - 2 * v; }); });
  dk(g, GG.ink, F, 0, hy, 5, 4.4, 1.6);
  [-1, 1].forEach(function (s) { bf(g, F, [[s * 3.4, hy + 0.6], [s * 8, hy - 0.4 + ed * 0.5], [s * 12.4, hy - 1.8 + ed]], function (v) { return 2.2 - 1.7 * v; }); bf(g, '#3c4c30', [[s * 4.4, hy + 1.2], [s * 8, hy + 0.4 + ed * 0.5], [s * 11, hy - 0.8 + ed]], function (v) { return 0.8 - 0.5 * v; }); });
  disc(g, '#86a068', -1.2, hy - 1.4, 2.8, 1.8); disc(g, '#3c4c30', 0.6, hy + 2.6, 3.6, 1.4);
  if (up > 0.02) { lim(g, GG.ink, F, [[5.4, -7], [7, -9 - up * 3], [7.6, -10 - up * 6.6]], 0.9); for (i = -1; i <= 1; i++) lim(g, GG.ink, F, [[7.6, -10 - up * 6.6], [7.6 + i * 1.8, -12.6 - up * 6.6]], 0.35); G.glow(g, 7.6, -12 - up * 6.6, 5 * up, GG.b, 0.9 * up); }      // 든 작은 손
  g.beginPath(); g.moveTo(-9.6, -3); g.bezierCurveTo(-8.6, -8.4, -4, -10.6 + zz * 1.6, 0, -10.4 + zz * 1.6); g.bezierCurveTo(4.4, -10.6 + zz * 1.6, 8.6, -8.4, 9.6, -3); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 1.8; g.strokeStyle = GG.ink; g.stroke(); g.fillStyle = GG.robe; g.fill();      // 몸을 감싼 천
  g.save(); g.clip(); disc(g, GG.rd, 4.4, -3, 6.4, 4.6); disc(g, '#ece0c4', -3.4, -7.4, 3.6, 1.8); g.strokeStyle = GG.rd; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-1, -10); g.quadraticCurveTo(-3, -6, -2, -2); g.stroke(); g.restore();
  g.beginPath(); g.moveTo(-14.6, -5); g.bezierCurveTo(-15.4, 4, -10, 11.4, 0, 11.6); g.bezierCurveTo(10, 11.4, 15.4, 4, 14.6, -5); g.ellipse(0, -5, 14.6, 5.2, 0, 0, PI); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 2.4; g.strokeStyle = GG.ink; g.stroke(); g.fillStyle = '#8c98a6'; g.fill();
  g.save(); g.clip(); disc(g, '#5a6674', 2, 11, 15, 5.4); disc(g, '#c8d0da', -4, 1.6, 9.4, 5); disc(g, '#f4f8fc', -6.4, 0.4, 4, 2); disc(g, '#6c7886', 11, 3, 4, 7);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.5 * (1 - zz * 0.6); disc(g, GG.b, 0, 12.6, 11, 3); g.restore();
  g.strokeStyle = '#eef2f6'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(0, -4.4, 14, 5.2, 0, 0.12, PI - 0.12); g.stroke(); g.strokeStyle = '#4c5866'; g.lineWidth = 0.7; g.beginPath(); g.ellipse(0, -2.6, 13.4, 5.4, 0, 0.2, PI - 0.2); g.stroke();
  for (i = 0; i < 3; i++) { disc(g, '#203830', 6.4 + i * 2.6, 5.6 - i * 1.5, 1, 1); G.glow(g, 6.4 + i * 2.6, 5.6 - i * 1.5, 2.4, GG.b, (c2ggBlink(t, i)) * (1 - zz * 0.7)); }
  dk(g, GG.ink, '#2c3840', 0, 11.8, 5, 1.5, 1.2); G.glow(g, 0, 12.6, 5, GG.b, 0.9 * (1 - zz * 0.7));
}
function c2ggBlink(t, i) { return 0.5 + 0.5 * sin(t * 5 + i * 2.1); }
function gg2Rock(g, G, sd, z, rot, rim) { var n = 6, P = [], Q = [], i, b, r; for (i = 0; i < n; i++) { b = i / n * PI * 2 + rot; r = z * (0.78 + 0.4 * hs(i, sd)); P.push([cos(b) * r, sin(b) * r * 0.86]); }
  G.glow(g, 0, 0, z * 2.1, GG.b, rim * 0.5); pk(g, '#1c241c', '#5c6458', P, 2); for (i = 0; i < n; i++) Q.push([P[i][0] * 0.86 - z * 0.12, P[i][1] * 0.8 - z * 0.16]); poly(g, '#98a090', Q); poly(g, '#d4dccc', [Q[3], Q[4], [(Q[4][0] + Q[5][0]) / 2, (Q[4][1] + Q[5][1]) / 2], [-z * 0.1, -z * 0.1]]); poly(g, '#3c4438', [P[0], P[1], [P[1][0] * 0.6, P[1][1] * 0.6], [P[0][0] * 0.7, P[0][1] * 0.5]]);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= rim; g.strokeStyle = GG.b; g.lineWidth = 1.1; g.beginPath(); P.forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.stroke(); g.restore(); }
kind('gg_lift', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 요람 둘레로 바위가 뜬다. 마지막 박자 앞에 더 높이 떴다가, 박자에 한꺼번에 떨어져 자리마다 비취빛 물결과 먼지를 낸다. 그 뒤 요람은 가라앉아 존다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 10) * min(1, (1 - f) * 5), t = V.calmN ? 0 : el, n = V.lite ? 4 : 7, i, drop = el - p.go + 0.13, pre = p.ts.length > 1 ? p.ts[p.ts.length - 2] : p.go - 0.4, hi = X.ease(sg(el, pre, p.go - 0.1)), up = X.ease(sg(el, 0.2, 0.5)) * (1 - X.ease(sg(el, p.go + 0.1, p.go + 0.4))), zz = X.ease(sg(el, p.go + 0.3, p.go + 0.8));
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var b = i / n * PI * 2 + 0.5, d = 46 + 10 * hs(i, 2), rise = X.ease(sg(el, 0.15 + i * 0.05, 0.6 + i * 0.05)), fall = drop > i * 0.012 ? min(1, (drop - i * 0.012) / 0.13) : 0, h = ((22 + 14 * hs(i, 5)) * (1 + 0.9 * hi) * rise) * (1 - fall * fall) + (fall ? 0 : sin(t * 2.4 + i * 1.7) * 2.4 * rise), z = 6 + 3.6 * hs(i, 7), rx = x + cos(b) * d, ry = y + 6 + sin(b) * d * 0.5, land = drop - i * 0.012 - 0.13;
    G.shadow(g, rx, ry - 3, z * (1.3 - h / 110), 0.4);
    if (land > 0) { G.soft(g, rx, ry, z * 2.2, '#0c2418', 0.7 * (1 - u01((land - 0.8) / 0.6)), 0.6); if (land < 1.1) G.pool(g, rx, ry - 2, z * 2, GG.b, 0.8 * (1 - land / 1.1)); if (land < 0.5) { G.ring(g, rx, ry, z + 26 * G.out(land * 2), GG.b, (1 - land * 2) * 0.9, { w: 2.4 * (1 - land * 2) + 0.5, sq: 0.55 }); if (i % 2) G.dust(g, rx, ry, land * 2, i + 4, 0.4 * (1 - land * 2), i % 4 > 1); if (!V.lite) G.debris(g, rx, ry, land * 2, i + 2, '#98a090', { n: 3, r: 14, h: 12, s: 1.8 }); } }
    if (rise > 0 && !fall) { G.streak(g, rx, ry, rx, ry - h + z, 1 + hi, GG.b, (0.35 + 0.3 * hi) * rise); }      // 들어 올리는 힘의 줄
    if (fall > 0 && fall < 1) G.streak(g, rx, ry - h - 26, rx, ry - h, z * 0.5, GG.lit, 0.7);
    g.save(); g.translate(rx, ry - h - z * 0.5); gg2Rock(g, G, i + 3, z, t * (0.4 + 0.5 * hs(i, 9)) * (i % 2 ? 1 : -1) * (fall ? 0 : 1), rise * (1 - fall) * (1 + hi * 0.8)); g.restore(); }
  put(g, x - p.s * 22, y - 19 + (V.calmN ? 0 : sin(t * 2.2) * 2.4 * (1 - zz)) + zz * 11, p.s * 0.95, 0.95, sin(t * 1.4) * 0.06 * (1 - zz), function () { gg2Pod(g, G, t, up, zz); });
  if (zz > 0.5) for (i = 0; i < 2; i++) { var u = (el * 0.7 + i * 0.5) % 1; G.ring(g, x - p.s * 12 + u * 7, y - 24 - u * 16, 1.6 + u * 3.4, GG.lit, (1 - u) * (zz - 0.5) * 2, { w: 1, core: false }); }      // 새근새근
  p.ts.forEach(function (T, j) { var q = (el - T) / 0.5; if (q <= 0 || q >= 1) return; G.ring(g, x - p.s * 15, y - 34, 6 + 44 * G.out(q), GG.b, (1 - q) * 0.75, { w: 2 * (1 - q) + 0.6, sq: 0.8 }); });      // 손끝에서 번지는 힘의 물결
  g.restore();
} });
// 마지막: 깊은 숲의 밤. 아름드리나무들이 뒤에 어렴풋이 서고 비취빛 빛줄기가 새어 들며, 반딧불이 수십 마리가 피어올라 동료 곁을 맴돈다 (큰 나무 한 그루씩 한 번 구워 둔다)
function ggTrunk(k) { return b0.bake('ggTrunk' + k, 130, 420, function (q) { var i, gr = q.createLinearGradient(20, 0, 110, 0); gr.addColorStop(0, '#0c1c18'); gr.addColorStop(0.3, '#2c5040'); gr.addColorStop(0.55, '#1c3830'); gr.addColorStop(1, '#081410'); q.fillStyle = gr; q.beginPath(); q.moveTo(40, 0); q.quadraticCurveTo(38 + k * 3, 260, 34, 340); q.quadraticCurveTo(26, 392, 2, 418); q.quadraticCurveTo(28, 404, 42, 410); q.quadraticCurveTo(64, 398, 80, 412); q.quadraticCurveTo(104, 400, 128, 418); q.quadraticCurveTo(102, 388, 94, 340); q.quadraticCurveTo(88 - k * 3, 240, 88, 0); q.fill(); q.save(); q.clip(); for (i = 0; i < 26; i++) { var x = 34 + 60 * hs(i, k + 1), y0 = 400 * hs(i, k + 3); q.strokeStyle = i % 3 ? '#061210' : '#4c8068'; q.globalAlpha = 0.5; q.lineWidth = 1 + 2.4 * hs(i, k + 5); q.beginPath(); q.moveTo(x, y0); q.quadraticCurveTo(x + 7 * (hs(i, k + 7) - 0.5), y0 + 60, x + 3, y0 + 130); q.stroke(); } q.globalAlpha = 1; for (i = 0; i < 16; i++) { var mx = 36 + 20 * hs(i, k + 9), my = 190 + 220 * hs(i, k + 11); var gm = q.createRadialGradient(mx, my, 0, mx, my, 14); gm.addColorStop(0, '#70d8a8a0'); gm.addColorStop(1, '#70d8a800'); q.fillStyle = gm; q.fillRect(mx - 14, my - 14, 28, 28); } q.restore(); q.globalCompositeOperation = 'destination-in'; gr = q.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, '#0004'); gr.addColorStop(1, '#000'); q.fillStyle = gr; q.fillRect(0, 0, 130, 420); }); }
function ggFern() { return b0.bake('ggFern', 150, 100, function (q) { q.translate(75, 92); q.scale(6, 6); var h = 13.3, j; for (j = -1; j <= 1; j++) { var P = [[0, 0], [j * h * 0.5, -h * 0.7], [j * h * 0.9, -h * (0.9 - 0.25 * Math.abs(j))]]; bf(q, '#0c3020', P, function (v) { return 1.9 * (1 - v) + 0.3; }); bf(q, j ? '#50b888' : '#a8f0c8', P, function (v) { return 1 * (1 - v) + 0.1; }); } }); }      // 고사리 한 포기
kind('a2gg_wood', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.7) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = G.t(V, time), i, by = y - 30, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); g.save(); gr.addColorStop(0, '#04140ef0'); gr.addColorStop(0.5, '#0c3024b8'); gr.addColorStop(1, '#061810c8'); g.globalAlpha = a * 0.85; g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.imageSmoothingEnabled = true;
  if (!p.lo) for (i = 0; i < 9; i++) { var far = i < 5, im = ggTrunk(i % 3), z = far ? 0.44 : 0.7, px = S.x + S.w * (far ? 0.06 + i * 0.22 : [0.0, 0.26, 0.72, 1.0][i - 5]), ty = by + (far ? -14 : 6); if (!im) break; g.globalAlpha = a * (far ? 0.5 : 0.95); var hh = max(420 * z, ty - S.y + 10); g.drawImage(im, px - 65 * z, ty - hh, 130 * z, hh); }
  g.globalCompositeOperation = 'lighter'; if (!p.lo) for (i = 0; i < 5; i++) { var bx = S.x + S.w * (0.12 + i * 0.2), sw = 9 + 9 * hs(i, 3), dx = 46; gr = g.createLinearGradient(0, S.y, 0, y + 20); gr.addColorStop(0, '#98e8d080'); gr.addColorStop(1, '#98e8d000'); g.fillStyle = gr; g.globalAlpha = a * (0.4 + 0.25 * sin(t * 0.9 + i * 2)); pts(g, [[bx, S.y], [bx + sw, S.y], [bx + sw * 2.4 + dx, y + 20], [bx + dx, y + 20]]); g.fill(); } g.restore();
  g.save(); g.globalAlpha = a; G.glow(g, x, y + 6, 105, GG.b, 0.3, 0.55); for (i = 0; i < 26; i++) { var b = i * 2.4, r = 24 + 74 * hs(i, 5), px2 = x + cos(b) * r, py2 = y + 8 + sin(b) * r * 0.56, k = G.back(u01((el - 0.3 - r / 130) / 0.4)), h = (7 + 7 * hs(i, 7)) * k; if (h <= 0) continue; b0.stamp(g, ggFern(), px2, py2, 75, 92, 0, h / 80); if (i % 4 === 0) { disc(g, '#0c3020', px2, py2 - h - 1, 2.8); disc(g, '#e8fff0', px2, py2 - h - 1, 2); G.glow(g, px2, py2 - h - 1, 8, GG.b, 0.8); } } g.restore();      // 돋아나는 고사리와 빛나는 꽃
} });
kind('a2gg_fly', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.5) * (1 - u01((el - p.dur + 1) / 1)), t = V.calmN ? el * 0.4 : el, i, n = V.lite ? 20 : 64, P = p.pts.length ? p.pts : [[0, 0]]; g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var px, py, tw = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * sin(t * (2.4 + 2 * hs(i, 3)) + i * 1.7), 2), z = 2.2 + 2.4 * hs(i, 4), c = i % 4 ? '#c8ff90' : '#98f0e0'; if (i % 3 === 0) { var o = P[(i / 3) % P.length | 0], b = t * (1.4 + hs(i, 5)) + i, r = 19 + 13 * hs(i, 6); px = x + o[0] + cos(b) * r; py = y - 2 + o[1] + sin(b) * r * 0.5 - 9 * hs(i, 7) - 6 * sin(t + i); } else { var q = (t * (0.13 + 0.1 * hs(i, 8)) + hs(i, 9)) % 1; px = S.x + S.w * hs(i, 10) + sin(t * 1.3 + i) * 9; py = y + 50 - q * (y - S.top + 50) + cos(t * 1.7 + i * 2) * 5; tw *= sin(PI * q); } G.glow(g, px, py, z * 3.2, c, 0.34 * tw); G.glow(g, px, py, z * 1.5, c, tw); G.glow(g, px, py, z * 0.7, '#ffffff', tw); } g.restore();
} });
two('grogu', function (id, big, B) { reg(id, big, { motion: big ? '모든 것을 멈추고 두 손 들기' : '작은 손을 대고 눈 감기',
  cast: function (c) {
    con(c); var e = B[B.length - 1];
    c.dim(e + (big ? 1 : 0.15), .6).castPose(GG.b).sfx('step');
    var a = DS.ultMotion.bindCast(c, 'jade', ggRead, { big: big, s: c.s0, beats: [], party: [] });
    [.12,.24,.4].forEach(function (t) { c.at(t, function () { if (!a.cut && !c.u.dead) c.sfx(t === .4 ? 'chant' : 'step'); }); });
    if (big) c.fx('gg_still', { a: a, x: c.o[0], y: c.o[1], dur: e + .44 });
    c.gg2 = []; var A = []; pals(c, 8).forEach(function (q) { if (q[0] !== c.ux || q[1] !== c.uy) A.push([(q[0] - c.ux) * 16, (q[1] - c.uy) * 16]); }); c.gg2P = A;
    c3keep(c, 'gg2', c.fx('gg2_aura', { x: c.ux, y: c.uy, pts: A, ts: B, dur: e + 2.4 })); c3keep(c, 'gg2', c.fx('gg_lift', { a: a, big: big, x: c.ux, y: c.uy, s: c.s0, ts: B, go: e, dur: e + 1.2 })); K.G.buzz(c, 14);
  },
  cancel: function (c) { DS.ultMotion.cancelCast(c); c3cut('gg2')(c); },
  beat: function (c, i, L) { c.sfx(i ? 'heal' : 'ward').light(c.ux, c.uy, 42, GG.b, .5, .5);
    c3keep(c, 'gg2', c.fx('gg2_bloom', { x: c.ux, y: c.uy, pts: c.gg2P || [], star: big ? 1 : 0, fin: L ? 1 : 0, dur: L ? 1.5 : 0.9 })); K.G.buzz(c, L ? [30, 40, 60] : 18);
    if (!i) c3keep(c, 'gg2', c.fx('a2gg_wood', { lo: !big,  x: c.ux, y: c.uy, dur: B[B.length - 1] - B[0] + 4.2 })); if (!i) c3keep(c, 'gg2', c.fx('a2gg_fly', { x: c.ux, y: c.uy, pts: c.gg2P || [], dur: B[B.length - 1] - B[0] + 4.1 })); if (L) { c.wash(GG.b, 0.07, 0.8).shake(0.08); [0.25, 0.5].forEach(function (t) { c.at(t, function (c2) { if (!c.gg2Cut) c2.light(c.ux, c.uy, 60, GG.lit, 0.35, 0.5); }); }); } }
}); });

// ───────── 루크 ─────────
// 8.9.32 다시 그렸다 (붓은 sk2_gfx.js 의 K.G): 겨눈 길이 먼저 깔리고, 세 겹으로 빛나는 칼이 붉은 빛을 톡톡 받아 낸다. 두 번의 초승달이 길을 달리고, 길에는 달아오른 칼자국이 남아 천천히 식는다
var LK = { ink: '#102438', b: '#48a8ff', lit: '#e0f4ff', st: '#a8b4c4', cloth: '#e8dcc0', k: '#061222', r: '#ff5a48' };
function blade(g, l, w, C, a) { g.globalAlpha = a * 0.36; bf(g, C, [[0, 0], [l + 3, 0]], w * 2.6); g.globalAlpha = a; bf(g, C, [[0, 0], [l, 0]], w * 1.35); bf(g, W, [[1, 0], [l - 2, 0]], w * 0.7); }      // 옛 납작한 빛 칼 (다른 영웅의 구역이 아직 쓴다)
function lkSaber(g, l, w, a, fl) { c3saber(g, l, w, LK.b, a, fl); }
function lkHilt(g) { bf(g, LK.ink, [[-11, 0], [1.5, 0]], 3); bf(g, LK.st, [[-10.4, 0], [1, 0]], 1.9); bf(g, W, [[-9, -0.8], [-1, -0.8]], 0.5); bf(g, LK.ink, [[-6, 0], [-4.6, 0]], 2.2); }
function lkCres(g, d, w, a, th) { var pass, j, v, k, A; g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; for (pass = 0; pass < 3; pass++) { k = pass === 0 ? 2.1 : pass === 1 ? 1 : 0.42; g.fillStyle = pass === 2 ? W : LK.b; g.globalAlpha = A * a * (pass === 0 ? 0.25 : pass === 1 ? 0.9 : 1); g.beginPath(); for (j = 0; j <= 12; j++) { v = j / 6 - 1; g[j ? 'lineTo' : 'moveTo'](d - v * v * w * 0.62 + (pass === 0 ? 2.5 : 0), v * w); } for (j = 12; j >= 0; j--) { v = j / 6 - 1; g.lineTo(d - v * v * w * 0.62 - th * k * (1 - v * v), v * w); } g.fill(); } g.restore(); }      // 앞으로 달리는 초승달
kind('lk_dot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 막을 자리마다 뜬 푸른 점. 튕겨 내면 칼이 번쩍인다
  var G = K.G; if (!G) return; var q = U.follow(V, p), B = st(V, p, 'lk_ward'), a = min(1, p.t * 5, max(0, (p.dur - p.t) * 4)), n = B ? max(0, (B.e.lim || 1) - B.v) : 0, t = V.calmN ? 0.5 : time * 2, i; if (B && p.vv !== B.v) { if (p.vv != null) p.fT = p.t; p.vv = B.v; }
  if (n) G.ring(g, q[0], q[1] - 2, 14, LK.b, a * 0.3, { w: 0.8, sq: 0.62, core: false });
  for (i = 0; i < n; i++) { var b = t + i * PI; G.orb(g, q[0] + cos(b) * 14, q[1] - 2 + sin(b) * 8.6, 2.4, LK.b, a); }
  if (p.fT != null && p.t - p.fT < 0.34) { var u = (p.t - p.fT) / 0.34; U.frame(g, q[0], q[1] - 6, -2.4 + G.out(u) * 3.4, function () { lkSaber(g, 26, 2.2, 1 - u, 0); }); G.hit(g, q[0] + 10, q[1] - 12, 13, u, LK.b, 3); G.sparks(g, q[0] + 10, q[1] - 12, u, 7, LK.lit, { n: 6, r: 20, len: 5 }); }
} });
kind('lk_guard', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 눈가리개를 한 채 세운 푸른 칼. 날아온 붉은 빛을 톡, 톡 받아 낸다. 받은 점들이 줄이 되어 앞으로 나간다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), t = V.calmN ? 0 : el, pr = [0.16, 0.3, 0.44], k = 0, i; pr.forEach(function (T, j) { if (el > T - 0.08) k = j + 1; });
  var A = [-PI / 2, -2.2, -0.9, -1.9], b = A[k] * p.s + (p.s < 0 ? PI : 0), cut = 0; p.ts.forEach(function (T) { cut = max(cut, el > T - 0.14 && el < T + 0.2 ? 1 : 0); });
  g.save(); g.globalAlpha *= a;
  G.pool(g, x, y + 2, 30, LK.b, 0.55); if (el < 0.5) G.ring(g, x, y + 5, 8 + 44 * G.out(el / 0.5), LK.b, 0.7 * (1 - el / 0.5), { w: 1.4 });      // 웅, 소리가 낮아진다
  if (!cut) U.frame(g, x + p.s * 8, y - 14, b, function () { lkHilt(g); lkSaber(g, 44, 2.7, 1, t); });
  for (i = 0; i < 3; i++) {
    var bx = x + p.s * (24 + i * 4), by = y - 32 + i * 13, u = sg(el, pr[i] - 0.16, pr[i]), h = (el - pr[i]) / 0.2;
    if (u > 0 && u < 1) G.streak(g, bx + p.s * ((1 - u) * 96 + 26), by - (1 - u) * 26 - 5, bx + p.s * (1 - u) * 96, by - (1 - u) * 20, 1.5, LK.r, 1);      // 날아오는 붉은 빛
    if (h >= 0 && h < 1) { G.hit(g, bx, by, 12, h, LK.b, i + 2); G.streak(g, bx, by, bx - p.s * 30 * G.out(h) * (i % 2 ? 0.4 : 1), by - 40 * G.out(h), 1.2 * (1 - h), LK.r, 1 - h); if (!V.lite) G.sparks(g, bx, by, h, i + 9, LK.lit, { n: 6, r: 20, len: 5 }); }      // 톡: 튕겨 난 빛은 위로 날아간다
    if (el >= pr[i]) { var go = X.ease(sg(el, p.ts[0] - 0.1, p.ts[0] + 0.1)); G.orb(g, bx + p.s * go * 60, by + (y - 6 - by) * go, 2.8, LK.b, 1 - go); }
  }
  put(g, x, y - 34, p.s, 1, 0, function () { pk(g, LK.ink, LK.cloth, [[-10, -3], [10, -4], [10, 3], [-10, 4]], 2); bf(g, G.tone(LK.cloth, -0.25), [[-9, 2], [9, 2]], 1); bf(g, LK.ink, [[-9, 0], [-19, 3 + sin(t * 6) * 2], [-27, 1 + sin(t * 6 + 1) * 3]], 2.8); bf(g, LK.cloth, [[-9, 0], [-19, 3 + sin(t * 6) * 2], [-27, 1 + sin(t * 6 + 1) * 3]], 1.8); });
  g.restore();
} });
kind('lk_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 크게 휘두른 호와, 길을 달려 나가는 푸른 초승달
  var G = K.G; if (!G) return; var u = G.out(f / 0.55), a = 1 - sg(f, 0.55, 1), D = (p.D + (p.fin ? c3far(V) : 0)) * u, i, ww = p.w * (1 + (p.fin ? 2.4 * u : 0.3 * u));
  U.frame(g, x, y - 6, p.a, function () {
    G.slash(g, 2, 0, 0, p.fin ? 30 : 24, u01(f / 0.6), LK.b, { arc: 2.7, w: 0.4, dir: p.s, stay: 0.5 });
    G.beam(g, 10, 0, D, 0, p.fin ? 3.6 : 2.6, LK.b, a * 0.85, G.t(V, time));
    for (i = 0; i < 3; i++) { var d = D - i * 14; if (d < 10) continue; lkCres(g, d, ww * (1 - i * 0.12), a * (1 - i * 0.32), (p.fin ? 13 + 10 * u : 9) - i * 1.5); }
    if (!V.lite) G.sparks(g, D, 0, f, 3, LK.lit, { n: p.fin ? 9 : 5, r: 22, up: 0.2, len: 6 });
  });
} });
kind('c2lk_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 칼빛이 화면 끝까지 길게 뻗어 길을 통째로 긋고, 칼을 끄듯 끝에서부터 거둬진다. 거둬지는 끝에서 푸른 불티가 쏟아진다
  var G = K.G; if (!G) return; var el = f * p.dur, far = p.D + c3far(V), on = G.out(el / 0.1), off = G.io(sg(el, 0.32, p.dur)), l = far * on * (1 - off), a = min(1, (p.dur - el) * 9), t = G.t(V, time), i, n = V.lite ? 4 : 8;
  if (l < 6) return;
  U.frame(g, x, y - 7, p.a, function () {
    G.glow(g, l * 0.5, 0, l * 0.56, LK.b, 0.5 * a, 34 / (l * 0.56)); c3saber(g, l, 4.2, LK.b, a, t); lkHilt(g);
    G.flare(g, l, 0, 22, LK.lit, a, 0.2 + el * 3); if (off > 0 && off < 1) G.sparks(g, l, 0, (el * 9) % 1, Math.floor(el * 9), LK.lit, { n: n, r: 26, up: 0.5, len: 7 });
    for (i = 0; i < n; i++) { var q = (hs(i, 6) + el * 1.6) % 1; if (q * far < l) G.glow(g, q * far, (hs(i, 8) - 0.5) * 18, 2.6, i % 2 ? LK.lit : LK.b, a * sin(PI * q)); }
  });
} });
kind('lk_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 길에 남은 칼자국: 푸르게 달았다가 천천히 식는다. 끝에는 터진 자리
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 3.8), D = p.D, q = u01(el / (p.dur - 0.2)), i;
  g.save(); g.globalAlpha *= a;
  U.frame(g, x, y + 2, p.a, function () {
    G.soft(g, D / 2, 0, D * 0.7, LK.k, 1, 40 / (D * 0.7)); G.soft(g, D / 2, 0, D * 0.62, LK.k, 1, 26 / (D * 0.62)); G.soft(g, D / 2, 0, D * 0.58, LK.k, 1, 16 / (D * 0.58));
    g.lineCap = 'round'; g.strokeStyle = '#04080f'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(8, 0); for (i = 1; i <= 8; i++) g.lineTo(8 + (D - 8) * i / 8, (hs(i, 4) - 0.5) * 2.4); g.stroke();
    if (hot > 0) { G.glow(g, D / 2, 0, D * 0.6, LK.b, hot * 0.55, 18 / (D * 0.6)); G.streak(g, 6, 0, D + 4, 0, 2.6, LK.b, hot); G.streak(g, D + 4, 0, 6, 0, 1.5, LK.lit, hot * 0.8); lkCres(g, D + 12, 24, hot * 0.85, 5); lkCres(g, D + 24, 17, hot * 0.5, 3.5); }
    G.soft(g, D, 0, 40, LK.k, 0.9, 0.7);
  });
  var ex = x + cos(p.a) * D, ey = y + 2 + sin(p.a) * D; G.crack(g, ex, ey - 4, 22 * G.out(el * 6), 5, 0.95, hot > 0.05 ? LK.b : null); if (hot > 0) G.pool(g, ex, ey, 26, LK.b, 0.7 * hot);
  if (hot > 0) for (i = 0; i < 3; i++) G.embers(g, x + cos(p.a) * D * (0.25 + i * 0.3), y + 4 + sin(p.a) * D * (0.25 + i * 0.3), 34, 56, G.t(V, time) * 1.3, 4 + i, i % 2 ? LK.lit : LK.b, V.lite ? 3 : 7, hot);
  G.dust(g, ex, ey, q, 9, 0.45 * (1 - q * q), false, ['#5c7090', '#a8bcd8', '#e8f2ff']);
  g.restore();
} });
kind('lk_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 높이 든 칼의 빛이 하늘에 닿고, 곁의 동료마다 옅은 빛이 선다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.1, 0.5), h = y - V.cam.y + 40, i;
  G.pillar(g, x, y + 4, 36 * (0.6 + 0.4 * a), h * G.out(el * 5), LK.b, a * 0.85); G.pillar(g, x, y + 4, 15 * a + 2, h * G.out(el * 5), W, a * 0.9); G.ring(g, x, y + 5, 10 + c3far(V) * G.out(el / 0.8), LK.b, max(0, 1 - el / 0.8), { w: 2.6 }); G.ring(g, x, y + 5, 10 + c3far(V) * 0.6 * G.out(el / 0.8), LK.lit, max(0, 1 - el / 0.8) * 0.7, { w: 1.4 });
  (p.pts || []).forEach(function (q, j) { var u = u01((el - 0.12 - j * 0.04) / 0.3); if (u <= 0) return; G.pillar(g, x + q[0], y + 4 + q[1], 5, 38 * G.out(u), LK.lit, a * 0.7); G.ring(g, x + q[0], y + 5 + q[1], 5 + 9 * u, LK.b, a * 0.8, { w: 1 }); });
} });
// 끝내기 뒤의 저녁: 화면 위에 해가 둘, 나란히 진다. 땅에는 긴 노을빛이 깔린다
kind('a2lk_dusk', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var S = b0.scr(V), el = f * p.dur, a = c3env(el, p.dur, 0.35, 1.5), gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#ff9a48b0'); gr.addColorStop(0.35, '#d8505480'); gr.addColorStop(0.7, '#40286880'); gr.addColorStop(1, '#181438c0'); g.save(); g.globalAlpha = a * 0.72; g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.restore(); } });
kind('a2lk_suns', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var S = b0.scr(V), el = f * p.dur, a = c3env(el, p.dur, 0.35, 1.4), y0 = S.top, H = min(112, S.h * 0.34), dn = 10 * u01(el / p.dur), cx = S.x + S.w * 0.5, gr = g.createLinearGradient(0, y0 - 20, 0, y0 + H), i, t = G.t(V, time);
  gr.addColorStop(0, '#3a2468f0'); gr.addColorStop(0.3, '#a83c60d8'); gr.addColorStop(0.62, '#ff8844a8'); gr.addColorStop(1, '#ffc06000'); g.save(); g.globalAlpha = a; g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, y0 + H - S.y + 4);
  [[-0.17, 0.44, 17, '#fff4c8', '#ffb040'], [0.14, 0.62, 11.5, '#ffd0a0', '#ff5a38']].forEach(function (o, j) { var sx = cx + o[0] * S.w, sy = y0 + H * o[1] + dn * (j ? 1.3 : 1), r = o[2]; G.glow(g, sx, sy, r * 4.6, o[4], 0.8); G.glow(g, sx, sy, r * 2.2, o[3], 0.7); var q = g.createRadialGradient(sx - r * 0.3, sy - r * 0.35, 1, sx, sy, r); q.addColorStop(0, '#ffffff'); q.addColorStop(0.5, o[3]); q.addColorStop(1, o[4]); disc(g, q, sx, sy, r); });
  for (i = 0; i < 7; i++) { var cy = y0 + H * (0.3 + 0.1 * i) + 4 * hs(i, 2), cw = 34 + 40 * hs(i, 3), px = S.x + ((hs(i, 4) * 1.3 + t * 0.006 * (1 + i % 3)) % 1.3 - 0.15) * S.w; g.globalAlpha = a * 0.5; G.soft(g, px, cy, cw, i % 2 ? '#5c2c60' : '#8c3c58', 1, 0.09); G.soft(g, px + 4, cy - 1.4, cw * 0.8, '#ffc888', 0.75, 0.05); }      // 길게 누운 저녁 구름
  g.restore();
} });
// 각성: 고요한 힘에 돌과 흙이 스르르 떠올라 푸른 빛을 받고, 마지막에 한꺼번에 툭 내려앉는다
kind('a2lk_rocks', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, n = V.lite ? 7 : 15, i, t = V.calmN ? 0 : el; for (i = 0; i < n; i++) {
    var s = i % 2 ? 1 : -1, d = -24 + (i / n) * (p.D + 44), e = s * (26 + 34 * hs(i, 3)), bx = x + cos(p.a) * d - sin(p.a) * e, by = y + 8 + sin(p.a) * d + cos(p.a) * e * 0.9, T = 0.05 + hs(i, 5) * 0.5, u = G.io((el - T) / 1.1), fall = p.dur - 0.55 + hs(i, 6) * 0.12, v = u01((el - fall) / 0.24), h = (24 + 46 * hs(i, 7)) * u * (1 - v * v) + sin(t * 2 + i) * 2 * u * (1 - v), z = 4 + 6 * hs(i, 8), a = min(1, (el - T) * 6) * (1 - u01((el - p.dur + 0.2) / 0.2)), an = i + t * (i % 3 - 1) * 0.5 * (1 - v);
    if (!(a > 0)) continue; g.save(); g.globalAlpha *= a; G.shadow(g, bx, by, z * 1.5, 0.45 * (1 - h / 110)); G.glow(g, bx, by - h, z * 2.3, LK.b, 0.55 * u * (1 - v)); g.save(); g.translate(bx, by - h); g.rotate(an); var P = [], j; for (j = 0; j < 7; j++) P.push([cos(j * 0.9) * z * (0.75 + 0.35 * hs(j, i)), sin(j * 0.9) * z * (0.6 + 0.3 * hs(j, i + 4))]); pk(g, '#14181f', '#5a6470', P, 1.8); g.rotate(-an); poly(g, '#8c98a8', [[-z * 0.6, -z * 0.1], [-z * 0.1, -z * 0.55], [z * 0.5, -z * 0.35], [z * 0.1, z * 0.05]]); poly(g, '#dff0ff', [[-z * 0.45, -z * 0.2], [-z * 0.1, -z * 0.5], [z * 0.3, -z * 0.38], [0, -z * 0.22]]); g.restore(); if (v > 0 && v < 1) G.puff(g, bx, by, v, i, '#b8b0a0', 0.5, { n: 4, r: 11, s: 5, flat: 1 }); g.restore(); }
} });
function lkCrys(k) { return b0.bake('lkCrys' + k, 120, 200, function (q) {      // 땅에서 솟는 빛 수정 (원점 60, 188)
  var C = [['#0c2c6c', '#3c98f0', '#a8e4ff', '#ffffff'], ['#0c5040', '#38c890', '#b0ffdc', '#ffffff']][k], i; q.translate(60, 188); q.lineJoin = 'round'; [[-26, -84, 15, -0.3], [27, -98, 16, 0.26], [0, -164, 21, 0], [-11, -52, 11, -0.55], [16, -46, 10, 0.6]].forEach(function (o) { q.save(); q.translate(o[0] * 0.5, 0); q.rotate(o[3]); var h = o[1], w = o[2]; q.beginPath(); q.moveTo(-w, 0); q.lineTo(-w, h + w * 1.5); q.lineTo(0, h); q.lineTo(w, h + w * 1.5); q.lineTo(w, 0); q.closePath(); q.lineWidth = 7; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = C[1]; q.fill(); q.fillStyle = C[2]; q.beginPath(); q.moveTo(-w, 0); q.lineTo(-w, h + w * 1.5); q.lineTo(0, h); q.lineTo(-w * 0.2, h + w * 1.9); q.lineTo(-w * 0.2, 0); q.fill(); q.fillStyle = C[3]; q.beginPath(); q.moveTo(-w * 0.8, -4); q.lineTo(-w * 0.8, h + w * 1.8); q.lineTo(-w * 0.5, h + w * 1.5); q.lineTo(-w * 0.5, -4); q.fill(); q.restore(); }); }); }
// 끝내기: 모래 물결이 둥글게 번지고 그 둘레에서 푸른 수정들이 쑥쑥 솟아 노래하듯 빛난다. 각성은 수정 위로 작은 조각들이 떠올라 빛의 고리를 이룬다
kind('a2lk_kyber', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var n = V.lite ? 9 : 15, I = b0.ring(x, y, n, 85, 51, 0.15), ca = Math.cos(p.a), sa = Math.sin(p.a); al *= 1 - 0.5 * u01((t - 2.1) / 0.8); g.save(); g.globalAlpha *= al; G.soft(g, x, y, 116, '#181008', 0.6, 0.6); for (i = 0; i < 7; i++) { var C = [], r = (18 + i * 11) * G.out((t - i * 0.05) / 0.4); for (j = 0; j <= 44; j++) { var b = j / 44 * PI * 2; C.push([x + cos(b) * (r + 2.4 * sin(b * 7 + i)), y + sin(b) * (r + 2.4 * sin(b * 7 + i)) * 0.6]); } bf(g, '#70502c', C, 2.1); bf(g, i % 2 ? '#e8c484' : '#d0a464', C.map(function (q) { return [q[0], q[1] - 1]; }), 1.4); }
  I.forEach(function (o) { var k = o[2], T = 0.15 + Math.abs(k - n / 2) * 0.06, u = G.back((t - T) / 0.34), z = (0.24 + 0.12 * hs(k, 3)) * (o[1] < y ? 1.15 : 0.85), gl = 0.55 + 0.35 * sin(tm * 2.4 + k * 1.1), c = k % 4 === 3 ? '#60f0b8' : '#50b0ff'; if (t < T) return; G.shadow(g, o[0], o[1] + 2, 15, 0.5); G.glow(g, o[0], o[1] - 20, 36 * z * 3, c, gl); b0.stamp(g, lkCrys(k % 4 === 3 ? 1 : 0), o[0], o[1] + 3, 60, 188, (hs(k, 5) - 0.5) * 0.3, z, z * u); var tw = Math.pow(max(0, sin(tm * 2.4 + k * 1.7)), 8); if (tw > 0.1) G.flare(g, o[0] - 2, o[1] - 130 * z, 22 * tw, '#ffffff', tw, 0.3); if (t - T < 0.5 && !V.lite) G.debris(g, o[0], o[1], (t - T) * 2, k, '#c89858', { n: 5, r: 20, h: 20, s: 2.4 }); });
  if (p.big) { n = V.lite ? 10 : 22; for (i = 0; i < n; i++) { var u2 = G.out((t - 0.7 - i * 0.03) / 0.7), b2 = i / n * PI * 2 - tm * 0.8, rr = 74 * u2, hx = x + cos(b2) * rr, hy = y - 78 * u2 + sin(b2) * rr * 0.3 + 2 * sin(tm * 3 + i), s2 = 2.6 + 2.6 * hs(i, 4); if (t < 0.7 + i * 0.03) continue; G.glow(g, hx, hy, 12, '#70c8ff', 0.9); put(g, hx, hy, 1, 1, tm * 2 + i, function () { pk(g, '#0c2c6c', '#a8e4ff', [[0, -s2 * 1.7], [s2 * 0.8, 0], [0, s2 * 1.7], [-s2 * 0.8, 0]], 1.3); }); } g.globalCompositeOperation = 'lighter'; G.ring(g, x, y - 78 * G.out((t - 0.7) / 0.7), 74 * G.out((t - 0.7) / 0.7), '#58b0ff', 0.8 * u01((t - 0.8) / 0.4), { w: 2.4, sq: 0.3 }); g.globalCompositeOperation = 'source-over'; } g.restore(); g.globalAlpha = 1;
} });
two('luke', function (id, big, B) { var D = big ? 106 : 92; reg(id, big, { motion: big ? '들리는 대로 동료의 것까지 튕기기' : '눈 감고 받아 낸 뒤 두 번 긋기',
  cast: function (c) { con(c); c.lk = []; c.dim(B[1] + (big ? 0.8 : 0.15)).castPose(LK.b).sfx('hf_laser');
    c3keep(c, 'lk', c.fx('c2lk_open', { x: c.o[0], y: c.o[1], an: c.a0, D: D, dur: B[1] + 0.45 }));
    c3keep(c, 'lk', c.fx('lk_guard', { x: c.o[0], y: c.o[1], s: c.s0, ts: B, dur: B[1] + 0.6 }));
    c3keep(c, 'lk', c.fx('c3_glyph', { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, txt: big ? '고요' : '한번', T: [B[0], B[1]], cols: [LK.b, LK.lit], sz: 12, last: 1.3, up: 58, dk: LK.k, dur: B[1] + 1.3 }));
    K.G.buzz(c, 20); [0.16, 0.3, 0.44].forEach(function (t) { c.at(t, function (c2) { if (c.lkCut) return; c2.sfx('guard').shake(0.06); K.G.buzz(c2, 12); }); }); },
  cancel: c3cut('lk'),
  beat: function (c, i, L) { var P = [], G = K.G; c.hits(function (x, y) { P.push([(x - c.o[0]) * 16, (y - c.o[1]) * 16]); }, 6);
    if (L) c.at(0.35, function (c2) { if (c.lkCut) return; c2.sfx('quakeHit').sfx('cle_bell').shake(0.24); c3keep(c, 'lk', c2.fx('a2lk_kyber', { B: (big ? 1.5 : 1.1), x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, a: c.a0, big: big, dur: big ? 5 : 4.4 })); K.G.buzz(c2, [40, 30, 20, 30, 20, 30, 20]); }); if (L) { c3keep(c, 'lk', c.fx('a2lk_dusk', { lo: !big, x: c.o[0], y: c.o[1], dur: big ? 1.9 : 1.5 })); c3keep(c, 'lk', c.fx('lk_scar', { x: c.o[0], y: c.o[1], a: c.a0, D: D, dur: 4.4 })); c3keep(c, 'lk', c.fx('a2lk_suns', { lo: !big, x: c.o[0], y: c.o[1], dur: big ? 1.9 : 1.5 })); if (big) c3keep(c, 'lk', c.fx('a2lk_rocks', { x: c.o[0], y: c.o[1], a: c.a0, D: D, dur: 1.9 })); }
    if (L) c3keep(c, 'lk', c.fx('c2lk_fin', { x: c.o[0], y: c.o[1], a: c.a0, D: D, dur: 0.8 }));
    c3keep(c, 'lk', c.fx('lk_wave', { x: c.o[0], y: c.o[1], a: c.a0, D: D, w: L ? 27 : 20, s: i ? -1 : 1, fin: L ? 1 : 0, dur: 0.55 }));
    if (P.length) c3keep(c, 'lk', c.fx('c3_nick', { x: c.o[0], y: c.o[1], pts: P, cc: LK.b, c2: LK.lit, an: c.a0 + (i ? 0.9 : -0.9), R: L ? 15 : 12, dur: 0.3 }));
    c.boom('slash').shake(L ? 0.32 : 0.18).stop(L ? 0.07 : 0.03).light(c.cx, c.cy, 42, LK.b, 0.6, 0.4); G.buzz(c, 24);
    if (!L) return;
    var A = []; pals(c, 7).forEach(function (q) { A.push([(q[0] - c.o[0]) * 16, (q[1] - c.o[1]) * 16]); });
    c.at(0.16, function (c2) { if (c.lkCut) return; c3keep(c, 'lk', c2.fx('lk_rise', { x: c.o[0], y: c.o[1], pts: A, dur: big ? 1.2 : 1 })); c2.sfx('holy'); });
    c.burst(c.o[0] + cos(c.a0) * D / 16, c.o[1] + sin(c.a0) * D / 16, [LK.b, LK.lit, W], big ? 14 : 9, { spd: 110, up: 40, life: 0.5, size: 2 }); c3fin(c, 'lk', LK.b); } }); });

// ───────── 그리버스 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 망토와 팔은 거두고 손잡이와 빛의 칼만 남겼다. 발밑이 어두워지고 네 자루가 차례로 켜진다. 푸른 칼과 풀빛 칼이 세 겹으로 빛나는 바퀴가 되어 돌고, 마지막에 네 획이 한꺼번에 엇갈린다. 땅에는 네 줄 긁힌 자국이 달았다 식는다
var GV = { ink: '#181c28', bone: '#e8e0d0', b: '#58c8ff', g: '#a0f058', cape: '#5c2c38', capeL: '#a85058', k: '#0a0c14' };
function gvHand(p, i, x, y, op) { var s = i % 2 ? 1 : -1, hi = i < 2; return [x + s * (12 + op * (hi ? 20 : 27)), y - (hi ? 34 : 14) - op * (hi ? 8 : -3), s, hi]; }
var c2gvC = ['#4c9cff', '#7cf050', '#ffd84a', '#c490ff'], c2gvA = [0.42, 1.2, 1.98, 2.76];      // 네 자루의 빛깔 (푸른 · 풀빛 · 노란 · 보랏빛)과 끝내기 네 획의 방향
function c2gvBand(g, P, w, C, A) { g.save(); g.globalCompositeOperation = 'lighter'; [[2.3, C, 0.24], [1, C, 0.9], [0.36, W, 0.95]].forEach(function (m) { g.globalAlpha = A * m[2]; bf(g, m[1], P, function (v) { return w(v) * m[0]; }); }); g.restore(); }      // 빛의 띠 세 겹: 번짐 · 몸 · 흰 심
kind('gv_blades', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 칼 네 자루가 바퀴가 된다: 자루마다 제 빛깔, 지나간 자리에 칼 쪽이 굵고 꼬리가 가는 빛의 부채가 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, op = X.ease(sg(el, 0.06, 0.34)), sp = X.ease(sg(el, 0.3, 0.5)), a = min(1, f * 8) * min(1, (1 - f) * 6), t = V.calmN ? 0.3 : max(0, el - 0.3), i, j, A;
  g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  for (i = 0; i < 4; i++) { var h = gvHand(p, i, x, y, op), s = h[2], C = c2gvC[i], b = (h[3] ? -PI / 2 + s * 0.5 : s > 0 ? 0.3 : PI - 0.3) + s * t * (17 + i * 2.3) * sp, on = u01((el - 0.05 - i * 0.06) / 0.12), P = [], Q = [];
    if (sp > 0.2) { for (j = 0; j <= 12; j++) { var bb = b - s * 2.5 * (1 - j / 12); P.push([h[0] + cos(bb) * 24, h[1] + sin(bb) * 24]); Q.push([h[0] - cos(bb) * 24, h[1] - sin(bb) * 24]); } c2gvBand(g, P, function (v) { return 3.6 * v * v; }, C, A * sp * 0.7); c2gvBand(g, Q.slice(6), function (v) { return 2 * v * v; }, C, A * sp * 0.45); G.glow(g, h[0], h[1], 26, C, 0.16 * sp); }
    U.frame(g, h[0], h[1], b, function () { bf(g, GV.ink, [[-9, 0], [6, 0]], 3.4); bf(g, '#4c5464', [[-8, 0.9], [5, 0.9]], 1.5); bf(g, '#a8b0c0', [[-8, -0.4], [5, -0.4]], 1.4); bf(g, W, [[-7, -1.3], [3, -1.3]], 0.45); [-5.4, -3.2, -1].forEach(function (q) { bf(g, GV.ink, [[q, 0], [q + 0.9, 0]], 2.7); }); bf(g, GV.ink, [[4.2, 0], [6.4, 0]], 3.8); bf(g, '#d8b450', [[4.8, 0], [5.8, 0]], 2.9); bf(g, '#fff0b0', [[4.8, -1.2], [5.8, -1.2]], 0.8); disc(g, C, -7.4, 0, 1.1, 1.1); g.translate(5, 0); c3saber(g, 28 * G.back(on), 1.8, C, on, el + i); });
    var z = (el - 0.05 - i * 0.06) / 0.2; if (z > 0 && z < 1) G.flare(g, h[0], h[1], 14 * (1 - z) + 3, C, 1 - z, i);      // 한 자루씩 켜진다
  }
  g.restore();
} });
kind('c2gv_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자의 한 수: 두 자루가 서로 다른 쪽으로 크게 벤다. 굵은 초승달이 0.3초 남는다 (다음 박자는 남은 두 자루가 다른 방향으로)
  var G = K.G; if (!G) return; var pr = G.out(u01(f / 0.38)), fa = 1 - u01((f - 0.45) / 0.55), R = p.R, S = p.odd ? [[1, -1.35, 1.3, 1.08], [2, PI + 1.35, PI - 1.3, 0.92]] : [[0, -2.75, -0.2, 1], [3, 0.35, 2.9, 1.12]], i, j; y -= 8;
  S.forEach(function (q) { var P = [], e = q[1] + (q[2] - q[1]) * pr, st0 = q[1] + (q[2] - q[1]) * max(0, pr - 0.8 - (1 - fa) * 0.2), n = 14; for (j = 0; j <= n; j++) { var bb = st0 + (e - st0) * j / n; P.push([x + cos(bb) * R * q[3], y + sin(bb) * R * q[3] * 0.66]); }
    c2gvBand(g, P, function (v) { return 7.5 * sin(PI * min(1, v * 1.15)) * (0.35 + 0.65 * v); }, c2gvC[q[0]], fa * g.globalAlpha);
    if (f < 0.42) { var tx = x + cos(e) * R * q[3], ty = y + sin(e) * R * q[3] * 0.66; g.save(); g.translate(tx, ty); g.rotate(Math.atan2(sin(e) * 0.66, cos(e))); c3saber(g, 17, 1.8, c2gvC[q[0]], 1, f * 3); g.restore(); if (!V.lite) G.sparks(g, tx, ty, (f * 6) % 1, Math.floor(f * 6) + q[0], c2gvC[q[0]], { n: 4, r: 14, len: 5 }); } });
} });
kind('gv_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발밑: 먼저 어두워지고, 끝에는 네 획이 그은 자리가 제 빛깔로 달았다 식는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.15, 1.1), fin = el - p.tE, hot = fin < 0 ? 0 : 1 - u01(fin / 1.7), o = G.out(el * 3), t = G.t(V, el), i, q, far = c3far(V); y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, 78 * o, GV.k, 0.9, 0.6); G.soft(g, x, y, 52 * o, GV.k, 0.8, 0.6);
  if (fin < 0) { G.ring(g, x, y, 30 * (1.5 - 0.5 * o), c2gvC[0], 0.5, { w: 1.1 }); for (i = 0; i < 4; i++) { q = t * 5 + i * PI / 2; G.streak(g, x + cos(q - 0.5) * 30, y + sin(q - 0.5) * 14, x + cos(q) * 30, y + sin(q) * 14, 1.3, c2gvC[i], 0.8); } }
  g.restore();
} });
kind('gv_cross', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 네 자루가 제 빛깔로 한 획씩, 서로 엇갈려 화면 끝까지 긋는다
  var G = K.G; if (!G) return; var i, j, R = p.r, far = c3far(V) * 1.05, el = f * p.dur; y -= 8;
  for (i = 0; i < 4; i++) { var z = u01((el - i * 0.035) / 0.12), fa = 1 - u01((el - 0.22 - i * 0.035) / (p.dur - 0.36)), sgn = i % 2 ? -1 : 1, P = []; if (z <= 0) continue;
    for (j = 0; j <= 12; j++) { var v = (j / 12 * 2 - 1), d = -sgn * far + (v + 1) * far * z * sgn; var of = [-10, 8, -7, 11][i] + sin((j / 12) * PI) * sgn * 4; P.push([x + cos(c2gvA[i]) * d - sin(c2gvA[i]) * of, y + (sin(c2gvA[i]) * d + cos(c2gvA[i]) * of) * 0.66]); }
    c2gvBand(g, P, function (v) { return (5 * fa + 0.7) * Math.pow(sin(PI * min(1, v * 1.04)), 0.6) * (0.4 + 0.6 * Math.abs(2 * v - 1)); }, c2gvC[i], fa * g.globalAlpha);
    if (z < 1) G.flare(g, P[12][0], P[12][1], 12, c2gvC[i], 1, i); }
  G.ring(g, x, y + 10, R * 0.3 + far * G.out(f), c2gvC[0], (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.6, sq: 0.62 }); G.ring(g, x, y + 10, R * (0.2 + 1.1 * G.out(f)), c2gvC[1], (1 - f) * 0.7, { w: 1.4, sq: 0.62 });
  if (!V.lite) { G.sparks(g, x, y, f, 6, c2gvC[1], { n: 8, r: R * 1.6, up: 0.5, len: 8 }); G.sparks(g, x, y, f, 9, c2gvC[2], { n: 8, r: R * 1.6, up: 0.5, len: 8 }); }
} });
// 끝내기: 빛의 칼 네 자루가 사람 키의 몇 배로 길어져 바람개비처럼 땅 위를 돈다. 처음에는 눈에 안 보일 만큼 빠르다가 천천히 멎는다
kind('a2gv_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, u = u01(el / (p.dur - 0.35)), an = V.calmN ? 0.4 : 15 * (1 - Math.pow(1 - u, 2.4)), sp = Math.pow(1 - u, 1.4), L = p.R * G.back(el / 0.2) * (1 - u01((el - p.dur + 0.3) / 0.3)), a = min(1, el * 10) * (1 - u01((el - p.dur + 0.25) / 0.25)), i, j, n = V.lite ? 8 : 16, sq = 0.56; y += 2; if (L < 3) return; g.save(); g.globalAlpha *= a;
  for (i = 0; i < 4; i++) { var b = an + i * PI / 2, C = c2gvC[i], ar = 0.25 + 1.15 * sp, A = g.globalAlpha; g.save(); g.globalCompositeOperation = 'lighter'; for (j = 0; j < n; j++) { var b0a = b - ar * j / n, b1a = b - ar * (j + 1) / n, al = (1 - j / n) * (0.16 + 0.34 * sp); g.globalAlpha = A * al; g.fillStyle = C; g.beginPath(); g.moveTo(x + cos(b0a) * L * 0.16, y + sin(b0a) * L * 0.16 * sq); g.lineTo(x + cos(b0a) * L, y + sin(b0a) * L * sq); g.lineTo(x + cos(b1a) * L, y + sin(b1a) * L * sq); g.lineTo(x + cos(b1a) * L * 0.16, y + sin(b1a) * L * 0.16 * sq); g.fill(); } g.restore();
    var P = []; for (j = 0; j <= 10; j++) { var bb = b - ar * 1.15 * (1 - j / 10); P.push([x + cos(bb) * L, y + sin(bb) * L * sq]); } c2gvBand(g, P, function (v) { return 3.2 * v * v + 0.1; }, C, A); }
  for (i = 0; i < 4; i++) { var b2 = an + i * PI / 2, ex = cos(b2), ey = sin(b2) * sq, d = Math.hypot(ex, ey), h = Math.atan2(ey, ex); g.save(); g.translate(x + ex * L * 0.14, y + ey * L * 0.14); g.rotate(h); bf(g, GV.ink, [[-9, 0], [3, 0]], 3); bf(g, '#a8b0c0', [[-8, -0.4], [2, -0.4]], 1.5); bf(g, '#d8b450', [[1.6, 0], [3, 0]], 2.8); c3saber(g, L * 0.86 * d, 2.7, c2gvC[i], 1, el * 3 + i); g.restore(); G.flare(g, x + ex * L, y + ey * L, 9 + 9 * sp, c2gvC[i], 0.9, b2); if (!V.lite && sp > 0.08) G.sparks(g, x + ex * L, y + ey * L, (el * 7 + i * 0.25) % 1, Math.floor(el * 7) + i, c2gvC[i], { n: 5, r: 20, up: 0.7, len: 7 }); }
  g.restore();
} });
// 남는 자리: 네 빛깔로 녹은 자국이 소용돌이를 그리며 천천히 식는다
kind('a2gv_swirl', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = (1 - u01((el - p.dur + 1.6) / 1.6)) * (1 - 0.55 * u01((el - 1.7) / 1)), i, j, t = G.t(V, time), sq = 0.56; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, p.R * 2.1, GV.k, 1, 0.58); G.soft(g, x, y, p.R * 1.7, GV.k, 1, 0.58); G.soft(g, x, y, p.R * 1.3, GV.k, 1, 0.58);
  for (i = 0; i < 4; i++) { var P = [], grow = G.out(el / 0.5), C = c2gvC[i], hot = 1 - u01((el - 0.6) / 2.6); for (j = 0; j <= 26; j++) { var v = j / 26 * grow, b = i * PI / 2 + 0.5 + v * 3.9, r = p.R * (0.1 + 0.88 * v) + 2.4 * sin(v * 31 + i); P.push([x + cos(b) * r, y + sin(b) * r * sq]); } bf(g, '#030408', P, function (v) { return 5 * sin(PI * min(1, v * 0.85 + 0.12)) + 0.3; }); for (j = 2; j < 26; j += 4) G.glow(g, P[j][0], P[j][1], 15, C, 0.3 + 0.4 * hot, 0.7); g.save(); g.globalCompositeOperation = 'lighter'; [[5, 0.3], [2.3, 1]].forEach(function (m) { g.globalAlpha = a * m[1] * (0.7 + 0.3 * hot); bf(g, C, P, function (v) { return m[0] * (2 * sin(PI * min(1, v * 0.85 + 0.12)) + 0.2) * (0.7 + 0.3 * sin(v * 20 - t * 4)); }); }); g.globalAlpha = a * (0.3 + 0.7 * hot); bf(g, W, P, function (v) { return 1.5 * sin(PI * min(1, v * 0.85 + 0.12)); }); g.restore(); }
  for (i = 0; i < 4; i++) G.embers(g, x + cos(i * 1.57 + 0.8) * p.R * 0.5, y + 6 + sin(i * 1.57 + 0.8) * p.R * 0.28, p.R * 0.9, 52, t * 1.1, i * 3 + 2, c2gvC[i], V.lite ? 2 : 5, 0.8); g.restore();
} });
// 끝내기: 빼앗아 모은 빛의 칼들이 하늘에서 내리꽂혀 둘레에 빙 선다. 칼마다 땅이 녹고, 웅웅 울리며 이웃 칼과 빛을 주고받는다. 각성은 안쪽에 한 겹이 더 서고 모두 함께 돈다
kind('a2gv_trophy', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var C = ['#50a8ff', '#60f070', '#c070ff', '#ffe050'], n = V.lite ? 8 : 12, I = b0.ring(x, y, n, 84, 50, 0.2 + (p.big ? tm * 0.22 : 0)); if (p.big) I = b0.ring(x, y, 8, 108, 70, -tm * 0.3).map(function (o) { return [o[0], o[1], o[2] + 12]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; G.soft(g, x, y, 118, '#080c18', 0.7, 0.6);
  I.forEach(function (o) { var k = o[2], T = 0.06 + (k % 12) * 0.06 + (k > 11 ? 0.55 : 0), u = (t - T) / 0.17, c = C[k % 4], L = (o[1] < y ? 50 : 40) * (k > 11 ? 0.74 : 1), hum = 1 + 0.12 * sin(tm * 30 + k * 2); if (u <= 0) return; var h = u < 1 ? -180 * (1 - u * u) : 0, sw = u > 1 ? 0.16 * sin((u - 1) * 7) * Math.exp(-(u - 1) * 1.3) : 0; if (u > 1) { G.glow(g, o[0], o[1], 26, c, 0.9, 0.55); disc(g, '#180c08', o[0], o[1] + 1, 9, 4.6); disc(g, '#ff7828', o[0], o[1] + 1, 7, 3.4); disc(g, '#fff0b0', o[0], o[1] + 1, 4.4, 2); if (u < 4) { G.ring(g, o[0], o[1], 5 + 32 * G.out((u - 1) / 3), c, 1 - (u - 1) / 3, { w: 2.6, sq: 0.55 }); if (!V.lite) G.sparks(g, o[0], o[1], (u - 1) / 3, k, '#ffe0a0', { n: 6, r: 22, up: 1.1, len: 6 }); } } g.save(); g.translate(o[0], o[1] + h); g.rotate(sw + 0.1 * (hs(k, 3) - 0.5)); g.globalCompositeOperation = 'lighter'; [[c, 5.4 * hum, 0.3], [c, 3.1 * hum, 0.9], ['#ffffff', 1.5, 1]].forEach(function (m) { g.globalAlpha = al * m[2]; bf(g, m[0], [[0, 0], [0, -L]], m[1]); }); g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; bf(g, '#101418', [[0, -L + 1], [0, -L - 15]], 3.3); bf(g, '#98a4b4', [[0, -L], [0, -L - 14]], 2.1); bf(g, '#ffffff', [[-0.8, -L - 1], [-0.8, -L - 13]], 0.5); [-4, -8, -11].forEach(function (d) { bf(g, '#20262e', [[-2, -L + d], [2, -L + d]], 0.7); }); g.restore(); if (u > 3) { var nb = I.filter(function (q) { return q[2] === (k < 12 ? (k + 1) % n : 12 + (k - 11) % 8); })[0]; if (nb && hs(k, V.calmN ? 1 : Math.floor(tm * 7)) > 0.5) G.bolt(g, o[0], o[1] - L * 0.55, nb[0], nb[1] - L * 0.55, c, 0.85, k + Math.floor(tm * 14), { jit: 4, segs: 6, w: 1.2, fork: 0 }); } }); g.restore(); g.globalAlpha = 1;
} });
two('grievous', function (id, big, B) { var e = B[B.length - 1]; reg(id, big, { motion: big ? '네 자루 바퀴를 돌리며 소대 부르기' : '망토를 젖혀 네 칼을 돌리고 병사 부르기',
  cast: function (c) { con(c); c.gv = []; c.dim(e + (big ? 0.7 : 0.15)).castPose(GV.b).sfx('curse'); K.G.buzz(c, [12, 40, 12, 40, 12, 40, 12]); c.at(0.3, function (c2) { if (!c.gvCut) c2.sfx('whirl'); });
    c3keep(c, 'gv', c.fx('gv_floor', { x: c.o[0], y: c.o[1], tE: e, dur: e + 1.4 }));
    c3keep(c, 'gv', c.fx('gv_blades', { x: c.o[0], y: c.o[1], s: c.s0, dur: e + 0.45 }));
    c3keep(c, 'gv', c.fx('c3_glyph', { x: c.o[0], y: c.o[1], txt: big ? '한소대' : '줄서', T: B, cols: [c2gvC[0], c2gvC[1], c2gvC[2]], sz: 12, last: 1.4, up: -40, dk: GV.k, dur: e + 1.3 }));
    [0.5, 0.65, 0.8].forEach(function (t) { c.at(t, function (c2) { if (!c.gvCut) c2.sfx('step'); }); }); },
  cancel: c3cut('gv'),
  beat: function (c, i, L) { var P = [], G = K.G;
    if (L) c.at(0.35, function (c2) { if (c.gvCut) return; c3keep(c, 'gv', c2.fx('a2gv_trophy', { B: (big ? 1.5 : 1), x: c.ux, y: c.uy, big: big, dur: big ? 5 : 4.4 })); [0.22, 0.4, 0.58, 0.76].forEach(function (d) { c2.at(b0.unw(d, (big ? 1.5 : 1)), function (c3) { if (!c.gvCut) { c3.sfx('hf_laser').shake(0.12); K.G.buzz(c3, 20); } }); }); }); if (L) { c3keep(c, 'gv', c.fx('a2gv_swirl', { x: c.ux, y: c.uy, R: big ? 92 : 78, dur: 2.8 })); c3keep(c, 'gv', c.fx('a2gv_fan', { x: c.ux, y: c.uy, R: big ? 96 : 82, dur: 1.1 })); c3keep(c, 'gv', c.fx('gv_cross', { x: c.ux, y: c.uy, r: big ? 42 : 36, dur: 0.8 })); c.sfx('whirl'); c.at(0.3, function (c2) { if (!c.gvCut) c2.sfx('hf_laser').shake(0.14); }); } else c3keep(c, 'gv', c.fx('c2gv_sweep', { x: c.ux, y: c.uy, R: big ? 40 : 36, odd: i % 2, dur: 0.42 }));
    c.hits(function (x, y) { P.push([(x - c.ux) * 16, (y - c.uy) * 16]); bits(c, x, y, [GV.b, GV.g], 2); }, 6);
    if (P.length && !L) c3keep(c, 'gv', c.fx('c3_nick', { x: c.ux, y: c.uy, pts: P, cc: c2gvC[i % 2 ? 1 : 0], c2: c2gvC[i % 2 ? 2 : 3], an: i * 1.2, R: 11, dur: 0.28 }));
    c.sfx('slash').shake(L ? 0.3 : 0.14).stop(L ? 0.06 : 0.02); G.buzz(c, 24);
    if (!L) return; c.boom('shout').light(c.ux, c.uy, 38, GV.g, 0.5, 0.4); c3fin(c, 'gv', GV.b); } }); });

// ───────── 보바 펫 ─────────
var BF = { ink: '#18241c', g: '#58785c', gl: '#90b088', r: '#b84838', y: '#ffd060', o: '#ff8830', hot: '#fff4c8', st: '#a0a8a8', smoke: '#786c64' };
function jet(g, t) {      // 등에 메는 로켓 통 (사람은 그리지 않는다): 두 통과 가운데의 붉은 촉 로켓, 늘어진 끈. 어두운 면 · 풀빛 · 밝은 면
  [4, -5].forEach(function (yy, k) { pk(g, BF.ink, k ? '#38a8e8' : '#f08828', [[-16, yy - 4.4], [8, yy - 4.4], [13, yy], [8, yy + 4.4], [-16, yy + 4.4]], 2.2); poly(g, k ? '#b0e8ff' : '#ffd088', [[-14, yy - 3.2], [7, yy - 3.2], [9.4, yy - 1.4], [-14, yy - 1.4]]); poly(g, '#1c4878', [[-15, yy + 2], [8, yy + 2], [7, yy + 3.4], [-15, yy + 3.4]]); pk(g, BF.ink, BF.st, [[-21, yy - 2.8], [-16, yy - 3.6], [-16, yy + 3.6], [-21, yy + 2.8]], 1.6); poly(g, '#e0e6e6', [[-20, yy - 2], [-17, yy - 2.6], [-17, yy - 0.8], [-20, yy - 0.6]]); });
  pk(g, BF.ink, '#ffd838', [[-10, -14], [8, -14], [8, -9.4], [-10, -9.4]], 1.8); poly(g, '#fff8c0', [[-9, -13.2], [7, -13.2], [7, -12], [-9, -12]]); pk(g, BF.ink, '#ff4858', [[8, -14.8], [18, -11.7], [8, -8.6]], 1.8); poly(g, '#f09080', [[9, -13.6], [15, -11.8], [9, -11.6]]);
  poly(g, BF.y, [[-7, -6.6], [-2, -6.6], [-2, -4.6], [-7, -4.6]]); bf(g, BF.ink, [[2, 8], [0, 14], [4, 19]], 1.5); bf(g, '#a88450', [[2, 8], [0, 14], [4, 19]], 0.7); bf(g, BF.ink, [[-8, 8], [-11, 16]], 1.5); bf(g, '#a88450', [[-8, 8], [-11, 16]], 0.7);
}
function bfToy(g, k) {      // 장난감 로켓: 동글동글한 몸, 줄무늬, 빨간 코와 날개
  var C = [['#ffd838', '#ff4858'], ['#58c8ff', '#ff8828'], ['#fff8e8', '#38a8e8']][k % 3]; [[-1, 0], [1, 0]].forEach(function (q) { pk(g, BF.ink, C[1], [[-7, q[0] * 2], [-11, q[0] * 6.4], [-3, q[0] * 3]], 1.4); }); bf(g, BF.ink, [[-7, 0], [0, 0], [8, 0]], function (v) { return 4.4 * (1 - v * v * 0.7); }); bf(g, C[0], [[-6.4, 0], [0, 0], [7, 0]], function (v) { return 3.5 * (1 - v * v * 0.7); }); bf(g, C[1], [[4, 0], [8.4, 0]], function (v) { return 2.4 * (1 - v * 0.9); }); bf(g, C[1], [[-2.6, -3.2], [-2.6, 3.2]], 0.9); bf(g, '#ffffff', [[-5, -1.7], [3, -1.5]], 0.6);
}
kind('bf_fly', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 닿을 듯 훑고 지나가며 로켓을 떨군다. 그림자가 먼저 간다
  var el = f * p.dur, u = sg(el, 0.1, p.go), h = 30 + 24 * (1 - X.ease(sg(el, 0, 0.3))), s = cos(p.a) < -0.1 ? -1 : 1, D = -10 + u * (p.D + 14), X1 = x + cos(p.a) * D, Y1 = y + sin(p.a) * D, a = min(1, f * 9) * (1 - sg(f, 0.94, 1)), tn = p.turn ? X.ease(sg(el, p.go, p.go + 0.3)) : 0; g.globalAlpha = a * 0.36; disc(g, BF.ink, X1 + cos(p.a) * 14, Y1 + 7 + sin(p.a) * 14, 19, 6); put(g, X1, Y1 - h - tn * 12, s * (1 - 2 * tn) * 1.3, 1.3, (Math.abs(cos(p.a)) < 0.3 ? 0 : 0.1) * (1 - tn), function () { g.globalAlpha = a; jet(g, V.calmN ? 0 : el); }); if (!tn) for (var i = 0; i < p.n; i++) { var d = (i + 0.5) / p.n, v = sg(el, 0.1 + d * (p.go - 0.1), 0.1 + d * (p.go - 0.1) + 0.2); if (!v || v >= 1) continue; put(g, x + cos(p.a) * d * p.D, y + sin(p.a) * d * p.D - 26 * (1 - v * v), 1.7, 1.7, PI / 2, function () { g.globalAlpha = 1; bfToy(g, i); bf(g, BF.o, [[-6, 0], [-14, 0]], function (m) { return 2.4 * (1 - m); }); }); } g.globalAlpha = 1;
} });
kind('bf_pop', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = out(f * 2.4), a = 1 - f, i; g.globalAlpha = a * 0.8; g.fillStyle = BF.smoke; puffs(g, [0, 1, 2, 3, 4].map(function (i) { var b = i * 1.26 + p.sd; return [x + cos(b) * p.r * 0.8 * o, y - 2 + sin(b) * p.r * 0.5 * o - f * 9, p.r * 0.44 * (1 - f * 0.4)]; })); [[BF.o, 1], [BF.y, 0.66], [BF.hot, 0.34]].forEach(function (m) { g.globalAlpha = max(0, 1 - f * 1.7); g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 14; i++) { var b = i * PI / 7 + p.sd, r = p.r * o * m[1] * (i % 2 ? 0.58 : 1); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y - 2 + sin(b) * r * 0.75); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });
// 8.9.32 덧그림 (붓은 K.G): 길이 먼저 깔리고, 등의 불꽃이 빛나는 꼬리를 끈다. 폭발은 불덩이 · 연기 · 고리 · 불티가 도미노처럼 이어지고, 마지막에는 불기둥이 줄지어 솟는다. 그을린 길이 오래 남는다
kind('bf_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등의 불꽃과 떨어지는 로켓의 빛 (자리는 bf_fly 와 같은 셈)
  var G = K.G; if (!G) return; var el = f * p.dur, u = sg(el, 0.1, p.go), h = 30 + 24 * (1 - X.ease(sg(el, 0, 0.3))), s = cos(p.a) < -0.1 ? -1 : 1, D = -10 + u * (p.D + 14), X1 = x + cos(p.a) * D, Y1 = y + sin(p.a) * D, a = min(1, f * 9) * (1 - sg(f, 0.94, 1)), tn = p.turn ? X.ease(sg(el, p.go, p.go + 0.3)) : 0, k = s * (1 - 2 * tn), nx = X1 - k * 28, ny = Y1 - h - tn * 12, fl = V.calmN ? 0 : sin(el * 40) * 2, i;
  g.save(); g.globalAlpha *= a;
  G.pool(g, X1, Y1 + 6, 30, BF.o, 0.45); G.streak(g, nx - k * (46 + fl * 2), ny + 7, nx, ny, 3.2, BF.o, 0.75); G.streak(g, nx - k * 22, ny + 3, nx, ny, 1.6, BF.hot, 0.9); G.glow(g, nx, ny, 13 + fl, BF.o, 0.9); G.glow(g, nx, ny, 5, W, 0.9);
  if (!V.lite && u > 0 && u < 1) G.sparks(g, nx - k * 10, ny + 4, (el * 8) % 1, Math.floor(el * 8), BF.y, { n: 4, r: 14, len: 4 });
  if (!tn) for (i = 0; i < p.n; i++) { var d = (i + 0.5) / p.n, v = sg(el, 0.1 + d * (p.go - 0.1), 0.1 + d * (p.go - 0.1) + 0.2); if (!v || v >= 1) continue; var rx = x + cos(p.a) * d * p.D, ry = y + sin(p.a) * d * p.D - 26 * (1 - v * v); G.streak(g, rx, ry - 20, rx, ry - 5, 1.8, BF.o, 0.8); G.glow(g, rx, ry - 7, 5, BF.y, 0.9); }
  g.restore();
} });
kind('bf_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄지어 터지는 폭발 (한 조각이 모두 그린다)
  var G = K.G; if (!G) return; var el = f * p.dur, P = p.pts, r = p.r, i, t = G.t(V, time);
  for (i = 0; i < P.length; i++) { var z = u01((el - i * p.gap) / p.life); if (z <= 0 || z >= 1) continue; var o = G.out(z * 1.6), px = x + P[i][0], py = y + P[i][1];
    G.puff(g, px, py, z, i + p.sd, '#2a221c', 0.75, { n: 5, r: r, s: r * 0.46, rise: 16 });
    if (p.fin) G.fire(g, px, py + 6, r * 1.1, r * 2.6 * sin(PI * min(1, z * 1.4)), t * 1.4, i + 2, (1 - z) * 0.95);
    var dn = P.length > 3 ? 0.5 : 1; G.glow(g, px, py - 4, r * (0.8 + o), BF.o, (1 - z) * 0.9 * dn); G.glow(g, px, py - 4, r * (0.42 + 0.5 * o), BF.y, (1 - z) * dn); if (z < 0.25 && dn === 1) G.glow(g, px, py - 4, r * 0.6, W, 1 - z * 4);
    G.ring(g, px, py + 6, r * (0.3 + 1.3 * o), BF.o, (1 - z) * (1 - z), { w: 2.4 * (1 - z) + 0.5 }); if (z < 0.4) G.flare(g, px, py - 4, r * (0.9 + z), BF.y, 1 - z / 0.4, i + p.sd);
    if (!V.lite) { G.sparks(g, px, py - 4, z, i + p.sd + 6, BF.y, { n: p.fin ? 8 : 6, r: r * 1.6, up: 0.7, len: 7 }); if (p.fin) G.debris(g, px, py + 6, z, i + 8, '#5c4c3c', { n: 4, r: r * 1.3, h: 24, s: 2.6 }); } }
} });
kind('bf_all', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 무릎, 손목, 등에서 피어오른 로켓이 꽃처럼 벌어졌다 한 줄로 쏟아진다
  var G = K.G; if (!G) return; x += cos(p.a) * p.D; y += sin(p.a) * p.D; var i, n = p.n; if (f < 0.3) { G.glow(g, x, y - 40, 26 * (1 - f / 0.3) + 6, BF.y, 1 - f / 0.3); G.flare(g, x, y - 40, 30 * (1 - f / 0.3), BF.hot, 1 - f / 0.3, 0.3); }
  for (i = 0; i < n; i++) { var u = sg(f, i * 0.014, 0.72 + i * 0.02), v = u * u * 0.6 + u * 0.4, m = 1 - v, b = -PI * (0.1 + 0.8 * i / (n - 1)), tx = x + cos(p.a) * p.D * (0.15 - 1 + (i + 0.5) / n * 0.9), ty = y + sin(p.a) * p.D * (0.15 - 1 + (i + 0.5) / n * 0.9), cx = x + cos(b) * 80, cy = y - 40 + sin(b) * 60, X1 = m * m * x + 2 * m * v * cx + v * v * tx, Y1 = m * m * (y - 40) + 2 * m * v * cy + v * v * ty, dx = 2 * m * (cx - x) + 2 * v * (tx - cx), dy = 2 * m * (cy - y + 40) + 2 * v * (ty - cy); if (!u || u >= 1) continue;
    U.frame(g, X1, Y1, Math.atan2(dy, dx), function () { G.streak(g, -34, 0, -6, 0, 2.4, BF.o, 0.8); G.streak(g, -18, 0, -6, 0, 1.2, BF.hot, 0.9); bfToy(g, i); G.glow(g, -7, 0, 5, BF.y, 0.9); }); }
} });
kind('c2bf_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 훑고 간 길의 구덩이마다 불기둥이 차례로 화면 위까지 솟아 불의 담이 된다. 꺼지며 검은 연기로 바뀐다
  var G = K.G; if (!G) return; var el = f * p.dur, n = 6, t = G.t(V, time), i; y += 5;
  G.ring(g, x + cos(p.a) * p.D / 2, y + sin(p.a) * p.D / 2, 20 + c3far(V) * G.out(f * 1.3), BF.y, (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.6 });
  for (i = 0; i < n; i++) { var d = (i + 0.5) / n * p.D, px = x + cos(p.a) * d, py = y + sin(p.a) * d, z = u01((el - i * 0.045) / 0.8); if (z <= 0 || z >= 1) continue;
    var H = (py - V.cam.y + 30) * (0.62 + 0.38 * hs(i, 3)) * G.out(z * 3.4), al = 1 - u01((z - 0.45) / 0.55), sm = u01((z - 0.3) / 0.7);
    if (sm > 0) G.puff(g, px, py - H * 0.3 * sm - 10, sm, i + 4, '#1c1612', 0.7 * (1 - sm), { n: V.lite ? 3 : 5, r: 12, s: 13, rise: 40 });
    G.pillar(g, px, py, 15, H, BF.o, al * 0.75); G.fire(g, px, py + 3, 15, H * 0.7 + 14, t * 1.7, i + 3, al, ['#c83410', BF.o, BF.y]); G.fire(g, px, py + 3, 8, H * 0.4 + 8, t * 2.1, i + 9, al, [BF.o, BF.y, BF.hot]);
    G.glow(g, px, py - 6, 24, BF.hot, al * 0.8); if (z < 0.25) { G.glow(g, px, py - 6, 20, W, 1 - z * 4); G.flare(g, px, py - 6, 30, BF.y, 1 - z * 4, i); }
    if (!V.lite) G.sparks(g, px, py - 10, z, i + 11, BF.y, { n: 7, r: 44, up: 1.2, len: 8 }); }
} });
kind('c2bf_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 보바 펫이 훑고 간 길: 줄지은 구덩이마다 잔불이 타다 꺼지고 검은 연기가 오른다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 2), P = p.pts, R = p.R, i, t = G.t(V, time), q = u01(el / (p.dur - 0.2)); y += 5;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < P.length; i++) G.soft(g, x + P[i][0], y + P[i][1], R * 2.6, '#120a05', 1, 0.6);
  for (i = 0; i < P.length; i++) { var px = x + P[i][0], py = y + P[i][1], o = G.out((el - i * 0.05) * 6);
    g.fillStyle = '#080402'; g.beginPath(); g.ellipse(px, py, R * 0.62 * o, R * 0.34 * o, 0, 0, PI * 2); g.fill(); g.fillStyle = '#2a1a0e'; g.beginPath(); g.ellipse(px, py + 1.4, R * 0.42 * o, R * 0.2 * o, 0, 0, PI * 2); g.fill(); g.strokeStyle = '#6c5840'; g.lineWidth = 1; g.beginPath(); g.ellipse(px, py, R * 0.62 * o, R * 0.34 * o, 0, 0.2, PI - 0.2); g.stroke();
    if (hot > 0) { G.ring(g, px, py, R * 0.62 * o, BF.o, hot * 0.8, { w: 1.2, sq: 0.55 }); G.fire(g, px + (i % 2 ? 3 : -3), py + 1, 7, (10 + 4 * hs(i, 3)) * hot, t * 1.2, i + 2, hot); }
    if (!V.lite || i % 2 === 0) for (var k2 = 0; k2 < 4; k2++) { var q2 = (t * 0.45 + k2 / 4 + hs(i, 9)) % 1; G.soft(g, px + sin(q2 * 4 + i) * (3 + 6 * q2), py - 6 - q2 * 62, 8 + 13 * q2, '#100c0a', min(1, 1.5 * (1 - q2)) * (1 - q * q)); G.soft(g, px + sin(q2 * 4 + i) * (3 + 6 * q2) - 1.5, py - 8 - q2 * 62, 2.6 + 4.5 * q2, '#9c8c78', 0.4 * (1 - q2) * (1 - q * q)); } }
  if (hot > 0) G.embers(g, x + P[Math.floor(P.length / 2)][0], y, 110, 34, t * 1.4, 4, BF.y, V.lite ? 5 : 10, hot);
  g.restore();
} });
// 끝내기: 마지막에 떨군 둥근 폭탄 하나. 소리도 빛도 쑥 빨려 들었다가, 얇고 푸른 빛의 원반이 화면을 가로로 자르며 끝까지 퍼진다
kind('a2bf_seis', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), t0 = 0.3, t1 = 0.62, B = '#48a8ff', L2 = '#d8f2ff', i, t = V.calmN ? 0 : el; g.save();
  if (el < t1) { var d = u01(el / t0), py = S.top + 20 + (y - 22 - S.top - 20) * d * d, dk2 = sg(el, t0, t1); if (dk2 > 0) { g.save(); g.globalAlpha *= dk2 * 0.7; g.fillStyle = '#02040c'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.restore(); for (i = 0; i < 14; i++) { var b = i / 14 * PI * 2 + 0.2, r1 = 130 * (1 - dk2) + 14, r0 = r1 + 46 * (1 - dk2); G.streak(g, x + cos(b) * r0, py + sin(b) * r0 * 0.8, x + cos(b) * r1, py + sin(b) * r1 * 0.8, 1.8, i % 2 ? B : L2, dk2); } G.ring(g, x, py, 60 * (1 - dk2) + 6, B, dk2, { w: 2, sq: 1 }); }
    put(g, x, py, 1, 1, t * 7, function () { var sq = 1 - dk2 * 0.4; g.scale(sq, sq); [-1, 1].forEach(function (s2) { pk(g, BF.ink, '#98a4ac', [[s2 * 3, -9], [s2 * 9, -7], [s2 * 9, 7], [s2 * 3, 9]], 2.4); poly(g, '#e0e8ec', [[s2 * 3, -8], [s2 * 8, -6], [s2 * 8, -3], [s2 * 3, -4]]); }); dk(g, BF.ink, '#1c4c8c', 0, 0, 5.4, 9.4, 2.2); disc(g, B, 0, 0, 4, 7.6); disc(g, W, -1, -2.6, 1.8, 3); }); G.glow(g, x, py, 20 + 14 * dk2, B, 0.9); G.glow(g, x, py, 7, W, dk2); }
  else { var q = u01((el - t1) / (p.dur - t1)), R = 300 * G.out(q * 1.35), a = 1 - q * q, cy = y - 22; if (q < 0.16) { G.glow(g, x, cy, 120, W, (1 - q / 0.16) * 0.7); } G.flare(g, x, cy, 90 * (1 - q), L2, a, 0); g.globalCompositeOperation = 'lighter'; var A0 = g.globalAlpha; for (i = 0; i < 3; i++) { var gr = g.createRadialGradient(0, 0, R * 0.55, 0, 0, R); gr.addColorStop(0, '#48a8ff00'); gr.addColorStop(0.86, i ? '#48a8ff60' : '#48a8ff30'); gr.addColorStop(1, '#ffffff'); g.save(); g.translate(x, cy); g.scale(1, [0.34, 0.2, 0.09][i]); g.globalAlpha = A0 * a * [0.45, 0.5, 0.9][i]; g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill(); g.restore(); } G.ring(g, x, cy, R, B, a, { w: 5 * a + 1, sq: 0.2 }); G.streak(g, x, cy, x + R * 1.1, cy, 5 * a, L2, a); G.streak(g, x, cy, x - R * 1.1, cy, 5 * a, L2, a); for (i = 1; i < 4; i++) { var q2 = u01(q * 1.2 - i * 0.12); if (q2 > 0 && q2 < 1) G.ring(g, x, cy, 260 * G.out(q2), i % 2 ? L2 : B, (1 - q2) * 0.7, { w: 1.6, sq: 0.34 }); } }
  g.restore();
} });
kind('a2bf_scar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 푸른 울림이 벽처럼 서서 양옆으로 줄줄이 지나간다. 지나간 줄에는 길게 팬 금이 남아 식는다
  var G = K.G; if (!G) return; var el = f * p.dur - 0.62, S = b0.scr(V), i, j, W2 = S.w / 2 + 30, a; if (el < 0) return; y += 6; g.save(); for (i = 0; i < 4; i++) { var u = (el - i * 0.3) / 0.95; if (u <= 0 || u >= 1) continue; var d = W2 * G.out(u) * 1.05, h = (104 - i * 17) * sin(PI * min(1, 0.22 + u * 0.78)), w = 15 - i * 2; [-1, 1].forEach(function (s) { var n = 9, A = [], B = [], bx = x + s * d; for (j = 0; j <= n; j++) { var v = j / n, yy = y - 34 + 74 * v, cv = s * 13 * sin(PI * v), wob = V.calmN ? 0 : sin(v * 9 - el * 22 + i) * 2.4; A.push([bx + cv, yy]); B.push([bx + cv - s * w * 0.5 + wob, yy - h * (0.62 + 0.38 * sin(PI * v))]); } var gr = g.createLinearGradient(0, y - h - 20, 0, y + 30); gr.addColorStop(0, '#48a8ff00'); gr.addColorStop(0.45, '#48a8ff60'); gr.addColorStop(1, '#a8dcffd0'); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - u) * 0.8 * u01(u * 5); pts(g, A.concat(B.slice().reverse())); g.fillStyle = gr; g.fill(); bf(g, '#48a8ff', A, 4 * (1 - u) + 1); bf(g, '#f0faff', A, 1.5 * (1 - u) + 0.4); g.globalAlpha = (1 - u) * 0.7; bf(g, '#a8dcff', B, 0.9); for (j = 1; j < n; j += 2) bf(g, '#d8f2ff', [A[j], B[j]], function (v) { return 1.1 * (1 - v); }); g.globalCompositeOperation = 'source-over'; if (!V.lite && u < 0.8) G.debris(g, bx, y + 12, (el * 3 + i * 0.3) % 1, i + Math.floor(el * 3), '#8c7c5c', { n: 4, r: 15, h: 20, s: 2.4 }); }); } g.restore(); g.globalAlpha = 1;
} });
kind('a2bf_rut', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur - 0.62, S = b0.scr(V), i, j, hot, a, D = (S.w / 2 + 14) * G.out(el / 0.5); if (el < 0) return; a = 1 - u01((el + 0.62 - p.dur + 1.5) / 1.5); hot = 1 - u01(el / 1.9); y += 6; g.save(); g.globalAlpha = a; for (i = 0; i < 3; i++) { var yy = y + [-26, 2, 32][i], C = [], n = 26; for (j = 0; j <= n; j++) { var v = j / n * 2 - 1; C.push([x + v * D * (1 - 0.1 * Math.abs(i - 1)), yy + (hs(j, i + 3) - 0.5) * 5]); } var wd = (i === 1 ? 4.6 : 2.8), fn = function (k) { return function (v) { return wd * k * sin(PI * (0.06 + v * 0.88)); }; }; g.globalAlpha = a * (1 - 0.5 * u01((el - 1.3) / 1)); bf(g, '#141820', C, fn(1.1)); bf(g, '#5c5034', C.map(function (o) { return [o[0], o[1] + wd * 0.9]; }), fn(0.3)); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; bf(g, '#48a8ff', C, fn(0.9)); bf(g, '#e8f8ff', C, fn(0.3)); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; } } g.restore();
} });
// 끝내기: 갈라진 땅이 모래 구덩이로 꺼지고, 그 안에서 이빨이 빙빙 난 커다란 입이 벌어진다. 촉수들이 꿈틀거리며 모래를 휘젓는다. 각성은 입이 한 번 꽉 다물렸다 다시 벌어지고 촉수가 두 배다
kind('a2bf_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var k0 = G.out(t / 0.5), R = (p.big ? 92 : 82) * k0, bite = p.big ? G.io((t - 1.6) / 0.12) * (1 - G.io((t - 1.95) / 0.5)) : 0, C = ['#e8c888', '#d0a868', '#b08850', '#8c6438', '#64402a']; function el2(c, r, dy, wb) { g.fillStyle = c; g.beginPath(); for (i = 0; i <= 46; i++) { var b = i / 46 * PI * 2, q = r * (1 + wb * sin(b * 7 + r)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * q, y + sin(b) * q * 0.6 + dy); } g.fill(); } g.save(); g.globalAlpha *= al; el2('#50341c', R * 1.07, 1, 0.03); C.forEach(function (c, n) { el2(c, R * (1.03 - n * 0.13), n * 1.6, 0.025); }); for (i = 0; i < (V.lite ? 14 : 40); i++) { var q2 = (tm * 0.45 + hs(i, 3)) % 1, b2 = i * 2.4 + q2 * 1.2, rr = R * (1 - 0.5 * q2); g.globalAlpha = al * sin(PI * q2); disc(g, i % 2 ? '#fff0c0' : '#70502c', x + cos(b2) * rr, y + sin(b2) * rr * 0.6 + 5 * q2, 1.5, 1); } g.globalAlpha = al; var m0 = R * 0.5; el2('#302048', m0 * 1.06, 8, 0.02); el2('#7c58b0', m0, 8, 0.02); el2('#b090e0', m0 * 0.9, 8, 0.02); el2('#503480', m0 * 0.8 * (1 - 0.8 * bite), 9, 0.02); el2('#2c1850', m0 * 0.5 * (1 - 0.9 * bite), 10, 0.02);
  for (j = 0; j < 2; j++) { if (j) break; var nt = 11, r0 = m0 * (j ? 0.68 : 0.97), ln = (j ? 9 : 13) * (1 + 0.1 * sin(tm * 3)) + 15 * bite; for (i = 0; i < nt; i++) { var b3 = i / nt * PI * 2 + j * 0.2, cx = x + cos(b3) * r0, cy = y + 8 + sin(b3) * r0 * 0.6, ex = cx - cos(b3) * ln, ey = cy - sin(b3) * ln * 0.6 - (sin(b3) > 0 ? 4 : -2), D5 = [[cx, cy], [(cx + ex) / 2, (cy + ey) / 2], [ex, ey]]; bf(g, '#48345c', D5, function (v) { return 6.4 * Math.sqrt(1 - v * v * 0.9) + 1; }); bf(g, '#fffaf0', D5, function (v) { return 5 * Math.sqrt(1 - v * v * 0.95); }); } }
  var ne = V.lite ? 4 : p.big ? 11 : 6; b0.ring(x, y + 8, ne, R * 0.62, R * 0.37, 0.4).forEach(function (o) { var T = 0.45 + o[2] * 0.08, u = G.out((t - T) / 0.5), D = [], d = o[0] < x ? -1 : 1, L = (o[1] < y + 8 ? 58 : 36) * u * (p.big ? 1.15 : 1); if (t < T) return; for (j = 0; j <= 16; j++) { var v = j / 16; D.push([o[0] + d * (16 * v + 20 * sin(v * 3 + tm * 2.1 + o[2]) * v), o[1] - L * sin(v * 1.9) + 5 * cos(v * 6 + tm * 2.6 + o[2]) * v]); } bf(g, '#503818', D, function (v) { return 7.4 * (1 - v * 0.8) + 0.6; }); bf(g, '#d0a058', D, function (v) { return 5.8 * (1 - v * 0.84); }); bf(g, '#f8e0a8', D.map(function (q) { return [q[0] - 1.2, q[1] - 1]; }), function (v) { return 1.9 * (1 - v); }); for (j = 2; j < 15; j += 3) { var w5 = 5.6 * (1 - j / 19), nx5 = D[j + 1][1] - D[j - 1][1], ny5 = D[j - 1][0] - D[j + 1][0], l5 = Math.hypot(nx5, ny5) || 1; bf(g, '#8c6030', [[D[j][0] - nx5 / l5 * w5, D[j][1] - ny5 / l5 * w5], [D[j][0] + nx5 / l5 * w5, D[j][1] + ny5 / l5 * w5]], 1.3); } }); if (bite > 0.5) { G.ring(g, x, y + 8, 30 + 80 * (1 - bite), '#fff0c0', bite, { w: 4, sq: 0.6 }); } if (t < 0.9) for (i = 0; i < 12; i++) G.dust(g, x + cos(i * 0.524) * R, y + sin(i * 0.524) * R * 0.6, t / 0.9, i, 0.9, 0, ['#fff0c8', '#e0c080', '#b08850']); g.restore(); g.globalAlpha = 1;
} });
two('boba', function (id, big, B) { var e = B[B.length - 1]; reg(id, big, { motion: big ? '돌아서서 온몸의 로켓 쏟기' : '낮게 날며 로켓 줄줄이 떨구기',
  cast: function (c) { con(c); var D = (big ? 9 : 8) * 16, o = { x: c.o[0], y: c.o[1], a: c.a0, D: D, n: 6, turn: big, go: B[2] + 0.02, dur: big ? B[3] + 0.3 : B[2] + 0.2 }, o2 = {}, k; for (k in o) o2[k] = o[k]; c.D = D; c.bf = []; c.dim(e + (big ? 0.7 : 0.15)).castPose(BF.o).sfx('fireRoar'); K.G.buzz(c, [20, 30, 40]);
    c3keep(c, 'bf', c.fx('c2bf_open', { x: c.o[0], y: c.o[1], an: c.a0, D: D, dur: B[2] + 0.1 }));
    c3keep(c, 'bf', c.fx('bf_fly', o)); c3keep(c, 'bf', c.fx('bf_glow', o2));
    c3keep(c, 'bf', c.fx('c3_glyph', { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, txt: '펑펑쾅', T: big ? [B[0], B[2], B[3]] : B, cols: [BF.o, BF.y], sz: 12, last: 1.5, up: 60, dk: '#1c0c04', dur: e + 1.3 }));
    if (big) c.at(B[2] + 0.3, function (c2) { if (c.bfCut) return; c2.sfx('ready'); K.G.buzz(c2, [10, 50, 10, 50, 10]); c.at(0.1, function (c3) { if (c.bfCut) return; c3.sfx('swoosh'); c3keep(c, 'bf', c3.fx('bf_all', { x: c.o[0], y: c.o[1], a: c.a0, D: D, n: c.lite ? 8 : 16, dur: B[3] - B[2] - 0.36 })); }); }); },
  cancel: c3cut('bf'),
  beat: function (c, i, L) { var a = c.a0, last = big && L, n = last ? 6 : 2, k, G = K.G, P = [], M = [];
    for (k = 0; k < n; k++) { var d = last ? 0.8 + k * 1.5 : (i * 2 + k + 0.6) * (c.D / 16 / 6); P.push([cos(a) * d * 16, sin(a) * d * 16]); }
    if (L) { for (k = 0; k < 4; k++) M.push([cos(a) * c.D * (0.14 + k * 0.25), sin(a) * c.D * (0.14 + k * 0.25)]); c3keep(c, 'bf', c.fx('c2bf_burn', { x: c.o[0], y: c.o[1], pts: M, R: 18, dur: 2.8 })); }
    if (L) { var sx = c.o[0] + cos(a) * c.D / 32, sy = c.o[1] + sin(a) * c.D / 32; c.at(0.45, function (c2) { if (c.bfCut) return; c2.boom('quakeHit').sfx('hf_roar').shake(0.4); c3keep(c, 'bf', c2.fx('a2bf_pit', { B: 1.2, x: sx, y: sy - 0.7, big: big, dur: big ? 5 : 4.4 })); G.buzz(c2, [80, 30, 40, 30, 40]); if (big) c2.at(b0.unw(1.6, 1.2), function (c3) { if (!c.bfCut) { c3.boom('slam').shake(0.44); G.buzz(c3, 100); } }); }); c.at(0.02, function (c2) { if (c.bfCut) return; c3keep(c, 'bf', c2.fx('a2bf_rut', { x: sx, y: sy, dur: 4.6 })); c3keep(c, 'bf', c2.fx('a2bf_scar', { x: sx, y: sy, dur: 1.4 })); c3keep(c, 'bf', c2.fx('a2bf_seis', { x: sx, y: sy, dur: 1.7 })); c2.sfx('fallWhistle'); }); c.at(0.64, function (c2) { if (c.bfCut) return; c2.boom('thunderBig').sfx('hf_laser').shake(0.45).stop(0.08).flash('#d8f2ff', 0.08).light(sx, sy, 60, '#48a8ff', 0.9, 0.6); G.buzz(c2, [90, 40, 140]); }); }
    if (L) c3keep(c, 'bf', c.fx('c2bf_wall', { x: c.o[0], y: c.o[1], a: a, D: c.D, dur: 1.15 }));
    c3keep(c, 'bf', c.fx('bf_boom', { x: c.o[0], y: c.o[1], pts: P, r: last ? 24 : L ? 21 : 17, gap: last ? 0.06 : 0.09, life: L ? 0.6 : 0.5, sd: i, fin: L ? 1 : 0, dur: L ? 1 : 0.62 }));
    c.boom(last ? 'boom' : 'emberPop').shake(last ? 0.45 : L ? 0.32 : 0.2).stop(last ? 0.08 : L ? 0.05 : 0.02).light(c.o[0] + P[0][0] / 16, c.o[1] + P[0][1] / 16, 40, BF.o, 0.7, 0.3); G.buzz(c, 24);
    c.hits(function (x, y) { bits(c, x, y, [BF.y, BF.o, BF.smoke], 3); }, 6);
    if (L) c3fin(c, 'bf', BF.o); } }); });

// ───────── 다스 몰 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 붉은 길이 먼저 깔리고 두 날이 차례로 켜진다. 세 겹으로 빛나는 바퀴가 땅을 긁으며 달리고, 끝에서 엇갈린 두 획과 함께 터진다. 땅에는 달아오른 바퀴 자국과 붉은 원이 남아 천천히 식는다
var ML = { ink: '#1c080c', r: '#ff3040', lit: '#ffc8c0', st: '#9098a4', foe: '#30243c', foeL: '#907ca8', k: '#1a0408', hot: '#ff9a70' };
function mlAt(p, v, k, x, y) { var d = v * p.D, s2 = p.zz ? sin(v * PI * 3) * 24 * (k ? -1 : 1) : 0; return [x + cos(p.a) * d - sin(p.a) * s2, y + sin(p.a) * d + cos(p.a) * s2 * 0.7]; }
function mlArc(g, x, y, R, b0, b1, a) { var A = g.globalAlpha; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[7, ML.r, 0.25], [3.6, ML.r, 0.9], [1.3, W, 0.9]].forEach(function (m) { g.globalAlpha = A * a * m[2]; g.strokeStyle = m[1]; g.lineWidth = m[0]; g.beginPath(); g.ellipse(x, y, R, R * 0.8, 0, b0, b1); g.stroke(); }); g.restore(); }
kind('ml_wheel', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 붉은 양날이 바퀴가 되어 굴러가고, 걸린 적들이 바퀴살에 매달려 끌려간다. 각성은 둘로 갈라져 갈지자로
  var G = K.G; if (!G) return; var el = f * p.dur, u = sg(el, p.t0, p.go), lit1 = sg(el, 0.04, 0.12), lit2 = sg(el, 0.2, 0.28), a = 1 - sg(f, 0.9, 1), n = p.zz ? 2 : 1, i, k;
  g.save(); g.globalAlpha *= a;
  if (!u) { G.pool(g, x, y + 2, 26, ML.r, 0.5 * lit1);
    U.frame(g, x, y - 8, -0.5 * p.s, function () { bf(g, ML.ink, [[-10, 0], [10, 0]], 3); bf(g, ML.st, [[-10, 0], [10, 0]], 1.8); bf(g, W, [[-8, -0.8], [8, -0.8]], 0.5); if (lit1) { g.save(); g.translate(9, 0); c3saber(g, 34 * G.back(lit1), 2.5, ML.r, 1, el); g.restore(); } if (lit2) { g.save(); g.translate(-9, 0); g.scale(-1, 1); c3saber(g, 34 * G.back(lit2), 2.5, ML.r, 1, el); g.restore(); } });
    [[0.04, 1], [0.2, -1]].forEach(function (m) { var h = (el - m[0]) / 0.22; if (h > 0 && h < 1) { G.flare(g, x + cos(-0.5 * p.s) * 10 * m[1], y - 8 + sin(-0.5 * p.s) * 10 * m[1], 16 * (1 - h) + 4, ML.r, 1 - h, 0.3); G.sparks(g, x + cos(-0.5 * p.s) * 24 * m[1], y - 8 + sin(-0.5 * p.s) * 24 * m[1], h, m[1] + 4, ML.lit, { n: 6, r: 16, len: 4 }); } });      // 한쪽이 켜지고, 뜸을 들였다가 다른 쪽
    g.restore(); return; }
  for (k = 0; k < n; k++) { var v = X.ease(u), sf = 1 - sg(u, 0.86, 1), q = mlAt(p, v, k, x, y - 6), X1 = p.zz ? x + cos(p.a) * v * p.D + (q[0] - x - cos(p.a) * v * p.D) * sf : q[0], Y1 = p.zz ? y - 6 + sin(p.a) * v * p.D + (q[1] - y + 6 - sin(p.a) * v * p.D) * sf : q[1], P = []; for (i = 0; i <= 14; i++) P.push(mlAt(p, max(0, v - (14 - i) * 0.05), k, x, y - 2));
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.3; bf(g, ML.r, P, function (m) { return (p.zz ? 9 : 15) * m; }); g.globalAlpha *= 2.6; bf(g, ML.r, P, function (m) { return (p.zz ? 4.4 : 8) * m; }); bf(g, ML.lit, P, function (m) { return (p.zz ? 1.8 : 3) * m; }); g.restore();
    var th = V.calmN ? 0.5 : el * 26, R = p.zz ? 26 : 36; G.glow(g, X1, Y1, R * 1.5, ML.r, 0.5); G.soft(g, X1, Y1 + R * 0.75, R * 0.9, ML.k, 0.5, 0.3);
    mlArc(g, X1, Y1, R, th - 2.3, th, 1); mlArc(g, X1, Y1, R, th + PI - 2.3, th + PI, 1); if (!p.zz) { mlArc(g, X1, Y1, R * 0.66, th - 1.2, th + 0.4, 0.5); mlArc(g, X1, Y1, R * 0.66, th + PI - 1.2, th + PI + 0.4, 0.5); }
    U.frame(g, X1, Y1, th, function () { g.scale(1, 0.9); bf(g, ML.ink, [[-8, 0], [8, 0]], 2.6); bf(g, ML.st, [[-7, 0], [7, 0]], 1.5); g.save(); g.translate(7, 0); c3saber(g, R - 7, 2.3, ML.r, 1, el); g.restore(); if (!p.zz) { g.save(); g.translate(-7, 0); g.scale(-1, 1); c3saber(g, R - 7, 2.3, ML.r, 1, el); g.restore(); } });
    if (!V.lite) G.sparks(g, X1 - cos(p.a) * R * 0.5, Y1 + R * 0.7, (el * 7) % 1, Math.floor(el * 7) + k, ML.hot, { n: 5, r: 18, up: 0.6, len: 6 });      // 땅을 긁는 불티
  }
  g.restore();
} });
kind('ml_brand', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 남는 것: 바퀴가 긁고 간 달아오른 줄과, 끝에 새겨진 붉은 원. 천천히 식는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), u = X.ease(sg(el, p.t0, p.go)), fin = el - p.tE, hot = fin < 0 ? 1 : 1 - u01(fin / 3.6), n = p.zz ? 2 : 1, k, i, D = p.D * u;
  g.save(); g.globalAlpha *= a; if (u > 0) {
    U.frame(g, x, y + 3, p.a, function () { G.soft(g, D / 2, 0, D * 0.7 + 4, ML.k, 1, 34 / (D * 0.7 + 4)); G.soft(g, D / 2, 0, D * 0.6 + 4, ML.k, 1, 20 / (D * 0.6 + 4)); });
    for (k = 0; k < n; k++) { var P = []; for (i = 0; i <= 36; i++) P.push(mlAt(p, u * i / 36, k, x, y + 3)); g.globalAlpha = a * 0.8; bf(g, '#0c0204', P, 1.5); g.globalAlpha = a; if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot * 0.3; bf(g, ML.r, P, 4.5); g.globalAlpha = a * hot; bf(g, ML.r, P, 1.6); bf(g, ML.hot, P, 0.6); g.restore(); } }
  }
  if (fin >= 0) { var ex = x + cos(p.a) * p.D, ey = y + 5 + sin(p.a) * p.D, o = G.out(fin / 0.25), R = p.r, q = u01(fin / (p.dur - p.tE - 0.2));
    G.soft(g, ex, ey, R * 2.7, ML.k, 1, 0.6); G.soft(g, ex, ey, R * 1.9, ML.k, 1, 0.6);
    g.strokeStyle = '#0c0204'; g.lineWidth = 4.5; g.beginPath(); g.ellipse(ex, ey, R, R * 0.56, 0, 0, PI * 2 * o); g.stroke();
    if (hot > 0) { G.ring(g, ex, ey, R * o, ML.r, hot, { w: 2.6, sq: 0.56 }); G.pool(g, ex, ey - 4, R * 1.1, ML.r, 0.6 * hot); G.embers(g, ex, ey, R * 2, 40, G.t(V, time) * 1.4, 4, ML.hot, V.lite ? 5 : 10, hot); }
    G.crack(g, ex, ey - 4, R * 0.8 * o, 7, 0.9, hot > 0.1 ? ML.r : null);
    if (hot > 0) for (i = 0; i < (V.lite ? 4 : 8); i++) { var fb = i * PI / 4 + 0.3; G.fire(g, ex + cos(fb) * R * o, ey + sin(fb) * R * 0.56 * o, 7, (9 + 7 * hs(i, 5)) * hot, G.t(V, time) * 1.3, i + 3, hot, ['#c01020', ML.r, ML.hot]); }
  }
  g.restore();
} });
kind('c2ml_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 멈춰 선 자리에서 두 날이 화면 끝까지 길어지며 크게 한 바퀴 돈다. 붉은 날개가 화면을 통째로 쓸고, 지나간 자리에 굵은 호가 겹겹이 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, o = G.out(f * 2.4), a = 1 - f * f, len = 30 + c3far(V) * 1.15 * o, th = p.a + 0.6 + (V.calmN ? 1.2 : G.out(f) * 3.3), i; y -= 6;
  g.save(); g.translate(x, y); g.scale(1, 0.8);
  for (i = 0; i < 4; i++) { var R2 = len * (0.28 + i * 0.22), sw = 1.5 - i * 0.22; mlArc(g, 0, 0, R2, th - sw, th, a * (0.85 - i * 0.12)); mlArc(g, 0, 0, R2, th + PI - sw, th + PI, a * (0.85 - i * 0.12)); }
  g.rotate(th); bf(g, ML.ink, [[-9, 0], [9, 0]], 3.4); bf(g, ML.st, [[-8, 0], [8, 0]], 2); bf(g, W, [[-6, -0.8], [6, -0.8]], 0.6);
  g.save(); g.translate(8, 0); c3saber(g, len, 3.4 * (1 - f * 0.4), ML.r, a, el); g.restore(); g.save(); g.translate(-8, 0); g.scale(-1, 1); c3saber(g, len, 3.4 * (1 - f * 0.4), ML.r, a, el); g.restore();
  g.restore();
  G.glow(g, x, y, 26 + 30 * (1 - f), ML.r, a * 0.8); if (!V.lite) G.sparks(g, x, y, f, 12, ML.hot, { n: 12, r: 70, up: 0.4, len: 9 });
} });
kind('ml_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝에서 한 번에 튕겨 낸다: 엇갈린 붉은 두 획과 퍼지는 고리
  var G = K.G; if (!G) return; var R = p.r; y -= 6;
  G.slash(g, x, y, p.a - 0.7, R, u01(f * 1.5), ML.r, { arc: 2.8, w: 0.34, dir: 1, sq: 0.8 }); G.slash(g, x, y, p.a + PI + 0.7, R * 0.92, u01(f * 1.5 - 0.1), ML.r, { arc: 2.8, w: 0.34, dir: 1, sq: 0.8 });
  G.ring(g, x, y + 8, R * 0.4 + c3far(V) * G.out(f), ML.r, (1 - f) * (1 - f), { w: 3.4 * (1 - f) + 0.6 }); [1, -1].forEach(function (d) { G.streak(g, x, y, x + cos(p.a + 0.5 * d) * c3far(V) * 1.2 * G.out(f * 1.4) * d, y + sin(p.a + 0.5 * d) * c3far(V) * 1.2 * G.out(f * 1.4) * d, 5 * (1 - f), ML.r, (1 - f) * 0.9); }); if (p.zz) G.ring(g, x, y + 8, R * (0.2 + 2.3 * G.out(f)), ML.lit, (1 - f) * 0.6, { w: 1.4 });
  if (f < 0.35) { G.glow(g, x, y, R * (0.8 + f), W, (0.35 - f) / 0.35 * 0.7); G.flare(g, x, y, R * 1.3, ML.r, 1 - f / 0.35, 0.5); }
  G.lines(g, x, y, R * (0.5 + 0.5 * G.out(f)), R * (1.1 + G.out(f)), 10, 4, ML.lit, (1 - f) * 0.45, 0.8);
  if (!V.lite) { G.sparks(g, x, y, f, 6, ML.hot, { n: 14, r: R * 1.5, up: 0.6, len: 8 }); G.debris(g, x, y + 8, f, 8, '#5a3038', { n: 7, r: R * 1.2, h: 22, s: 2.6 }); }
} });
// 끝내기: 붉은 빛의 벽들이 길을 따라 쿵, 쿵, 하늘에서 내려와 선다. 벽은 웅웅 울리며 출렁이다가 한 장씩 꺼진다
kind('a2ml_gate', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), n = p.n, k, i, t = V.calmN ? 0 : el, vert = Math.abs(sin(p.a)) > 0.7, H0 = y - S.y + 60, W2 = 46;
  for (k = 0; k < n; k++) { var H = vert && k ? 20 : H0, o = vert ? k : cos(p.a) < 0 ? k : k, d = p.D * (0.12 + 0.94 * o / (n - 1)), T = k * 0.09, u = u01((el - T) / 0.12), off = u01((el - p.dur + 0.28 + (n - 1 - k) * 0.17) / 0.24), a = (1 - off) * (0.62 + 0.38 * (1 - u01((el - T - 0.3) / 0.5))), cx2 = x + cos(p.a) * d, cy2 = y + 6 + sin(p.a) * d, A, B, h = H * u, j = off > 0 ? (hs(Math.floor(el * 40), k) > 0.5 ? 1 : 0.3) : 1; if (u <= 0 || off >= 1) continue;
    A = vert ? [cx2 - 62, cy2] : [cx2 - 13, cy2 - 20]; B = vert ? [cx2 + 62, cy2] : [cx2 + 13, cy2 + 24]; var yt = H * (1 - u); g.save(); g.globalCompositeOperation = 'lighter'; var A0 = g.globalAlpha * a * j;
    function q4(u0, v0, u1, v1) { function P2(uu, vv) { return [A[0] + (B[0] - A[0]) * uu, A[1] + (B[1] - A[1]) * uu - vv * H - yt * 0]; } pts(g, [P2(u0, v0), P2(u1, v0), P2(u1, v1), P2(u0, v1)]); g.fill(); }
    var v0 = 1 - u, gr = g.createLinearGradient(0, cy2 - H, 0, cy2); gr.addColorStop(0, '#ff304070'); gr.addColorStop(0.6, '#ff304080'); gr.addColorStop(1, '#ff505060'); g.fillStyle = gr; g.globalAlpha = A0 * (vert ? 0.22 : 1); q4(0, v0, 1, 1);
    for (i = 0; i < (V.lite ? 3 : 8); i++) { var z = (hs(i, k + 2) + t * (0.5 + hs(i, 4)) * (i % 2 ? 1 : -1)) % 1; z = (z + 1) % 1; if (z < v0) continue; g.fillStyle = i % 3 ? ML.r : ML.lit; g.globalAlpha = A0 * 0.5 * sin(PI * z); q4(0, z, 1, min(1, z + 0.008 + 0.02 * hs(i, 7))); }      // 벽을 타고 흐르는 결
    for (i = 0; i <= 6; i++) { g.fillStyle = ML.r; g.globalAlpha = A0 * (0.2 + 0.15 * sin(t * 9 + i * 2 + k)); q4(i / 6 - 0.008, v0, i / 6 + 0.008, 1); } g.restore();
    g.save(); g.globalAlpha *= a * j; [A, B].forEach(function (e) { bf(g, ML.r, [[e[0], e[1] - H], [e[0], e[1] - v0 * H]], 1.3); bf(g, ML.lit, [[e[0], e[1] - H], [e[0], e[1] - v0 * H]], 0.5); G.flare(g, e[0], e[1] - v0 * H, 9, ML.lit, 0.9, t * 3); }); G.streak(g, A[0], A[1] - v0 * H, B[0], B[1] - v0 * H, 2.8, ML.r, 1); G.streak(g, B[0], B[1] - v0 * H, A[0], A[1] - v0 * H, 1.6, W, 0.9); G.glow(g, cx2, cy2, 40, ML.r, 0.5, 0.6); var e2 = (el - T - 0.12) / 0.4; if (e2 > 0 && e2 < 1) { G.ring(g, cx2, cy2, 10 + 54 * G.out(e2), ML.lit, 1 - e2, { w: 3 * (1 - e2) + 0.5, sq: 0.6 }); if (!V.lite) G.sparks(g, cx2, cy2, e2, k + 3, ML.hot, { n: 9, r: 46, up: 0.6, len: 8 }); } g.restore(); }
} });
// 끝내기: 집채만 한 붉은 양날 검이 길 위를 팽글팽글 돌며 훑고 지나가고, 지나간 땅이 길게 녹아 갈라진다
kind('a2ml_twin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, u = el / p.dur, d = -20 + (p.D + 60) * X.ease(u01(u * 1.05)), cx = x + cos(p.a) * d, cy = y - 26 + sin(p.a) * d, L = 84, i, j, an = el * 15, a = min(1, el * 9) * (1 - u01((u - 0.84) / 0.16)); g.save(); g.globalCompositeOperation = 'lighter'; [0, PI].forEach(function (o) { for (i = 9; i >= 0; i--) { var b0a = an + o - i * 0.16, A = [[cx + cos(b0a) * 13, cy + sin(b0a) * 8], [cx + cos(b0a) * L, cy + sin(b0a) * L * 0.6], [cx + cos(b0a - 0.17) * L, cy + sin(b0a - 0.17) * L * 0.6], [cx + cos(b0a - 0.17) * 13, cy + sin(b0a - 0.17) * 8]]; g.globalAlpha = a * 0.5 * Math.pow(1 - i / 10, 1.6); poly(g, '#e81c28', A); } var B = [[cx + cos(an + o) * 12, cy + sin(an + o) * 7.2], [cx + cos(an + o) * L, cy + sin(an + o) * L * 0.6]]; g.globalAlpha = a * 0.5; bf(g, ML.r, B, 7.5); g.globalAlpha = a; bf(g, ML.r, B, 3.8); bf(g, '#ffffff', B, 1.7); G.flare(g, B[1][0], B[1][1], 17, ML.lit, a, an); }); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; var H = [[cx - cos(an) * 14, cy - sin(an) * 8.4], [cx + cos(an) * 14, cy + sin(an) * 8.4]]; bf(g, '#08060a', H, 4.4); bf(g, '#8c8c9c', H, 2.8); bf(g, '#e8e8f4', H, 0.9); g.restore(); g.globalAlpha = 1;
} });
kind('a2ml_melt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), ca = cos(p.a), sa = sin(p.a), i, j, t = V.calmN ? 0 : G.t(V, time), k = X.ease(u01(el / 0.8)), sq = Math.abs(sa) > 0.7 ? 1 : 0.62; y += 7; g.save(); g.globalAlpha = a; for (i = 0; i < 3; i++) { var C = [], n = 20, o = (i - 1) * 21; for (j = 0; j <= n * k; j++) { var d = -14 + (p.D + 44) * j / n, e = o + (hs(j, i + 3) - 0.5) * 8 + (j % 2 ? 2 : -2); C.push([x + ca * d - sa * e, y + sa * d + ca * e * sq]); } if (C.length < 2) continue; var w = i === 1 ? 5 : 3.2, hot = 1 - 0.85 * u01((el - 0.9) / 1.9), fn = function (m) { return function (v) { return w * m * sin(PI * (0.08 + v * 0.86)); }; }; g.globalAlpha = a * (1 - 0.55 * u01((el - 1.7) / 1)); bf(g, '#1c0c0c', C, fn(1.15)); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot * (0.85 + 0.15 * sin(t * 7 + i)); bf(g, '#ff7a20', C, fn(0.85)); bf(g, '#ffe0a0', C, fn(0.34)); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; } G.embers(g, x + ca * p.D * 0.5, y + sa * p.D * 0.5, 150, 66, t * 1.3, 5, ML.hot, V.lite ? 5 : 15, a * (1 - u01((el - 2) / 1.6))); g.restore();
} });
// 끝내기: 붉은 양날이 빛 바퀴가 되어 둘레를 줄지어 굴러 돈다. 지나간 자리는 쇳물 고랑이 되어 이글거리고 불티가 튄다. 각성은 안쪽 고리를 거꾸로 도는 바퀴가 더해져 서로 스칠 때마다 번쩍인다
kind('a2ml_mill', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var O = p.big ? [[86, 52, 3, 1], [58, 35, 2, -1]] : [[82, 49, 3, 1]], I = [], dr = u01(t / 0.8); g.save(); g.globalAlpha *= al; O.forEach(function (o, k) { var C = [], hot = 1 - 0.6 * u01((t - 2.4) / 1.4); for (i = 0; i <= 60 * dr; i++) { var b = -PI / 2 + o[3] * i / 60 * PI * 2; C.push([x + cos(b) * o[0], y + sin(b) * o[1]]); } if (C.length > 2) { bf(g, '#1c0c08', C, 5); bf(g, '#5c3018', C.map(function (q) { return [q[0], q[1] + 2.6]; }), 1.5); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * hot; bf(g, '#ff5010', C, 3.5); bf(g, '#ffb040', C, 1.8 + 0.4 * sin(tm * 9)); bf(g, '#fff8d0', C, 0.6); g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; } for (j = 0; j < o[2]; j++) { var b2 = -PI / 2 + o[3] * ((V.calmN ? 0.6 : t * 1.9) + j / o[2] * PI * 2), T = 0.1 + j * 0.16 + k * 0.4; if (t > T) I.push([x + cos(b2) * o[0], y + sin(b2) * o[1], j + k * 5, o[3], b2, G.back((t - T) / 0.3), o]); } }); I.sort(function (A, B) { return A[1] - B[1]; });
  I.forEach(function (o) { var R = (o[1] < y ? 25 : 21) * o[5], cy = o[1] - R, sp = (V.calmN ? 0.6 : t * 15) * o[3] + o[2], sx = 0.62 + 0.3 * Math.abs(sin(o[4])); G.glow(g, o[0], cy, R * 2, '#ff2030', 0.7); g.globalCompositeOperation = 'lighter'; for (i = 1; i < 6; i++) { var b3 = o[4] - o[3] * i * 0.085; g.globalAlpha = al * 0.28 * (1 - i / 6); G.ring(g, x + cos(b3) * o[6][0], y + sin(b3) * o[6][1] - R, R, '#ff4040', 1 - i / 6, { w: 2, sq: 1 }); } g.globalAlpha = al; g.save(); g.translate(o[0], cy); g.scale(sx, 1); for (j = 0; j < 2; j++) { for (i = 0; i < 10; i++) { var a = sp + j * PI - o[3] * i * 0.17; g.globalAlpha = al * (1 - i / 10) * 0.55; bf(g, '#ff2838', [[cos(a) * R * 0.3, sin(a) * R * 0.3], [cos(a) * R, sin(a) * R]], 3.2); } } g.globalAlpha = al; g.globalCompositeOperation = 'source-over'; for (j = 0; j < 2; j++) { var a2 = sp + j * PI, A = [[cos(a2) * R * 0.28, sin(a2) * R * 0.28], [cos(a2) * R, sin(a2) * R]]; bf(g, '#c80c20', A, 3.2); bf(g, '#ff6060', A, 2.2); bf(g, '#ffffff', A, 1.1); } var D = [[-cos(sp) * R * 0.3, -sin(sp) * R * 0.3], [cos(sp) * R * 0.3, sin(sp) * R * 0.3]]; bf(g, '#101014', D, 2.9); bf(g, '#a8b0bc', D, 1.7); g.restore(); if (!V.lite) { G.sparks(g, o[0], o[1], (tm * 5 + o[2] * 0.3) % 1, Math.floor(tm * 5) + o[2], '#ffc050', { n: 8, r: 30, up: 1.1, len: 8 }); } G.flare(g, o[0], o[1], 15 + 5 * sin(tm * 30 + o[2]), '#fff0c0', 0.9, tm * 4); }); if (p.big) I.forEach(function (A, m) { I.forEach(function (B, m2) { if (m2 > m && A[3] !== B[3]) { var d = Math.hypot(A[0] - B[0], A[1] - B[1]); if (d < 46) { var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - 20, q = 1 - d / 46; G.flare(g, mx, my, 54 * q, '#ffffff', q, tm * 3); G.glow(g, mx, my, 50 * q, '#ff6050', q); } } }); }); G.embers(g, x, y, 170, 80, tm * 1.3, 5, '#ff9040', V.lite ? 5 : 20, 1); g.restore(); g.globalAlpha = 1;
} });
two('maul', function (id, big, B) { var D = (big ? 7 : 6) * 16, e = B[B.length - 1]; reg(id, big, { motion: big ? '둘로 갈라 긋고 다시 이어 돌리기' : '양날을 바퀴처럼 돌리며 끌고 가기',
  cast: function (c) { con(c); c.ml = []; c.dim(e + (big ? 0.7 : 0.15)).castPose(ML.r).sfx('hf_laser'); K.G.buzz(c, 20); c.at(0.2, function (c2) { if (!c.mlCut) { c2.sfx('hf_laser'); K.G.buzz(c2, 20); } });
    c3keep(c, 'ml', c.fx('c2ml_open', { x: c.o[0], y: c.o[1], an: c.a0, D: D + 10, wd: big ? 20 : 13, dur: 0.75 }));
    c3keep(c, 'ml', c.fx('ml_brand', { x: c.o[0], y: c.o[1], a: c.a0, D: D, zz: big, t0: 0.34, go: big ? B[2] + 0.1 : e, tE: e, r: big ? 42 : 32, dur: e + 4.2 }));
    c3keep(c, 'ml', c.fx('ml_wheel', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, D: D, zz: big, t0: 0.34, go: big ? B[2] + 0.1 : e, dur: big ? B[2] + 0.2 : e + 0.12 }));
    c3keep(c, 'ml', c.fx('c3_glyph', { x: c.o[0] + cos(c.a0) * 3.5, y: c.o[1] + sin(c.a0) * 3.5, txt: big ? '갈지자' : '바퀴', T: big ? [B[0], B[1], B[2]] : B, cols: [ML.r, ML.hot, ML.r], sz: 12, last: big ? 1 : 1.3, up: 62, dk: ML.k, dur: e + 1.2 }));
    if (big) c.at(B[3] - 0.34, function (c2) { if (c.mlCut) return; c2.sfx('whirl'); K.G.buzz(c2, [10, 40, 10, 40, 10]); c3keep(c, 'ml', c2.fx('ml_wheel', { x: c.o[0] + cos(c.a0) * 5, y: c.o[1] + sin(c.a0) * 5, a: c.a0, s: c.s0, D: 24, t0: 0, go: 0.34, dur: 0.5 })); }); },
  cancel: c3cut('ml'),
  beat: function (c, i, L) { var P = [], G = K.G, X1 = c.o[0] + cos(c.a0) * D / 16, Y1 = c.o[1] + sin(c.a0) * D / 16;
    if (L && !big) c3keep(c, 'ml', c.fx('c2ml_fan', { x: X1, y: Y1, a: c.a0, dur: 0.62 }));
    if (L) c.at(0.4, function (c2) { if (c.mlCut) return; c2.sfx('hf_laser').sfx('whirl').shake(0.24); c3keep(c, 'ml', c2.fx('a2ml_mill', { x: c.o[0] + cos(c.a0) * D / 32, y: c.o[1] + sin(c.a0) * D / 32, big: big, dur: big ? 5 : 4.4 })); G.buzz(c2, [30, 20, 30, 20, 30, 20, 30, 20, 30]); [0.5, 1, 1.5, 2].forEach(function (d) { c2.at(d, function (c3) { if (!c.mlCut) { c3.sfx('whirl').shake(0.08); G.buzz(c3, 16); } }); }); }); if (L) { c3keep(c, 'ml', c.fx('a2ml_melt', { x: c.o[0], y: c.o[1], a: c.a0, D: D, dur: 4.4 })); c3keep(c, 'ml', c.fx('a2ml_twin', { x: c.o[0], y: c.o[1], a: c.a0, D: D, dur: 1.15 })); c3keep(c, 'ml', c.fx('a2ml_gate', { x: c.o[0], y: c.o[1], a: c.a0, D: D, n: big ? 4 : 3, dur: big ? 1.5 : 1.3 })); [0.12, 0.21, 0.3, 0.39].forEach(function (t) { c.at(t, function (c2) { if (c.mlCut) return; c2.sfx('hf_laser').shake(0.16); G.buzz(c2, 22); }); }); } if (L) c3keep(c, 'ml', c.fx('ml_burst', { x: X1, y: Y1, a: c.a0, r: big ? 40 : 32, zz: big, dur: 0.55 }));
    c.hits(function (x, y) { P.push([(x - c.o[0]) * 16, (y - c.o[1]) * 16]); }, 6);
    if (P.length) c3keep(c, 'ml', c.fx('c3_nick', { x: c.o[0], y: c.o[1], pts: P, cc: ML.r, c2: ML.hot, an: c.a0 + (i % 2 ? 0.8 : -0.8), R: L ? 15 : 12, dur: 0.28 }));
    c.sfx('slash').shake(L ? (big ? 0.42 : 0.32) : 0.16).stop(L ? 0.07 : 0.02); G.buzz(c, 24);
    if (!L) return;
    c.boom('slam').light(X1, Y1, 42, ML.r, 0.7, 0.4).burst(X1, Y1, [ML.r, ML.lit, ML.hot], big ? 14 : 9, { spd: 120, up: 50, life: 0.5, size: 2 }); c3fin(c, 'ml', ML.r); } }); });

// ───────── 한 솔로 ─────────
var HS = { ink: '#1c1410', wood: '#7c5030', woodL: '#b07c48', gun: '#4c4440', y: '#ffd070', o: '#ff7838', st: '#a8a49c', stD: '#6c6860', dust: '#d0b888', lit: '#fff4d8' };
kind('hs_table', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둥근 나무 탁자 (어두운 면 · 나뭇빛 · 밝은 면)와 쇠 잔. 밑에는 총 한 자루: 쏘고 나면 총구가 벌겋다. 금빛 동전이 튕겨 오른다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 14) * min(1, (1 - f) * 5), fi = 1 - sg(el, p.go, p.go + 0.2), X0 = x + p.s * 17, shot = el >= p.go, hot = shot ? 1 - sg(el, p.go, p.go + 0.9) : 0, pop = G.back(u01(el / 0.14)), cxp = X0 - p.s * 12;
  g.save(); g.globalAlpha *= a; G.shadow(g, X0, y + 9, 22, 0.45);
  bf(g, HS.ink, [[X0, y - 2], [X0, y + 13]], 4.2); bf(g, HS.wood, [[X0, y - 2], [X0, y + 13]], 2.8); bf(g, '#54341c', [[X0 + 1.6, y - 2], [X0 + 1.6, y + 13]], 1); bf(g, HS.woodL, [[X0 - 1.6, y - 1], [X0 - 1.6, y + 12]], 0.5); dk(g, HS.ink, '#54341c', X0, y + 13, 8, 2.6, 1.8); disc(g, HS.wood, X0 - 1, y + 12.4, 6, 1.6);
  put(g, X0 + p.s * (3 - fi * (shot ? 4 : 0)), y + 3, p.s, 1, shot ? -fi * 0.3 : 0, function () { pk(g, HS.ink, HS.gun, [[-9, -3], [9, -3], [15, -2], [15, 1], [0, 2.6], [-3, 9], [-9, 8]], 2); poly(g, '#7c746c', [[-8, -2.2], [14, -1.6], [14, -0.6], [-8, -1]]); poly(g, '#2c2824', [[-8, 1.2], [0, 1.6], [-3.6, 8], [-8, 7.4]]); poly(g, HS.wood, [[-7.4, 2.4], [-2.4, 2.8], [-4.4, 7.2], [-7.4, 6.8]]); pk(g, HS.ink, '#6c6460', [[-3, -5.6], [6, -5.6], [6, -3.4], [-3, -3.4]], 1.2);
    if (hot > 0) { G.glow(g, 15, -0.5, 7, HS.o, hot); G.glow(g, 15, -0.5, 2.6, W, hot); } if (shot && fi) { G.flare(g, 19, -0.5, 24 * fi, HS.y, fi, 0.2); G.streak(g, 15, -0.5, 15 + 26 * fi, -0.5, 4 * fi, HS.y, fi); } });
  var kick = shot ? sin(PI * u01((el - p.go) / 0.32)) : 0; put(g, X0, y - 5 - kick * 7, pop, pop, -p.s * kick * 0.14, function () { dk(g, HS.ink, '#54341c', 0, 2.2, 23, 8, 3); disc(g, HS.wood, 0, 0, 23, 8); disc(g, HS.woodL, -2, -1.4, 19, 5.6); disc(g, '#d09c60', -5, -2.6, 10, 2.4); g.strokeStyle = '#8c5c34'; g.lineWidth = 0.7; [[-3, 0.6, 15, 4], [2, -0.4, 9, 2.4]].forEach(function (m) { g.beginPath(); g.ellipse(m[0], m[1], m[2], m[3], 0, 0.4, 2.6); g.stroke(); }); g.strokeStyle = HS.ink; g.lineWidth = 2.6; g.beginPath(); g.ellipse(0, 0, 23, 8, 0, 0, PI * 2); g.stroke(); });
  g.save(); g.translate(0, -kick * 15); pk(g, HS.ink, HS.st, [[cxp - 3, y - 14], [cxp + 3, y - 14], [cxp + 2.4, y - 6], [cxp - 2.4, y - 6]], 1.8); poly(g, HS.stD, [[cxp + 0.6, y - 13.4], [cxp + 2.6, y - 13.4], [cxp + 2, y - 6.6], [cxp + 0.4, y - 6.6]]); poly(g, W, [[cxp - 2.2, y - 13.2], [cxp - 1, y - 13.2], [cxp - 1, y - 8], [cxp - 1.9, y - 8]]); disc(g, '#2c2824', cxp, y - 14, 2.6, 0.9); g.restore();
  var q = sg(el, p.go + 0.2, p.go + 0.8); if (q >= 1 && !p.nocoin) { dk(g, HS.ink, '#c89830', X0 + p.s * 2, y - 6.6, 4, 1.8, 1.4); disc(g, HS.y, X0 + p.s * 2, y - 7, 3.4, 1.4); disc(g, '#fff4c0', X0 + p.s * 2 - 0.8, y - 7.4, 1.5, 0.5); var gl = 1 - u01((el - p.go - 0.8) / 0.3); if (gl > 0) { G.flare(g, X0 + p.s * 2, y - 7, 6 + 16 * gl, W, gl, 0.4); G.ring(g, X0 + p.s * 2, y - 7, 4 + 14 * (1 - gl), HS.y, gl, { w: 1.2 }); } }
  if (q && q < 1) { var cy = y - 10 - sin(PI * q) * 34, fl = Math.abs(cos(q * 14)); G.glow(g, X0 + p.s * 2, cy, 8, HS.y, 0.6); put(g, X0 + p.s * 2, cy, fl * 0.8 + 0.2, 1, 0, function () { dk(g, HS.ink, '#c89830', 0, 0.4, 4, 4, 1.7); disc(g, HS.y, 0, 0, 3.4, 3.4); disc(g, '#fff4c0', -0.8, -1, 1.5, 1.2); }); if (fl > 0.9) G.flare(g, X0 + p.s * 2, cy, 9, W, 0.9, 0.4); }
  g.restore();
} });
kind('hs_weed', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바람에 굴러가는 마른 풀 뭉치: 어두운 속 · 마른 풀빛 · 밝은 겉가지 세 겹, 튈 때마다 먼지
  var G = K.G; if (!G) return; var i, a = min(1, f * 6) * min(1, (1 - f) * 4), X1 = x - p.s * 40 + p.s * f * 130, hop = Math.abs(sin(f * 13)), Y1 = y + 5 - hop * 9, r = f * 14 * p.s;
  g.save(); g.globalAlpha *= a; G.shadow(g, X1, y + 6, 9 * (1 - hop * 0.3), 0.4); if (hop < 0.25) G.dust(g, X1 - p.s * 6, y + 9, 0.3 + hop, Math.floor(f * 13 / PI), 0.5, false);
  g.save(); g.translate(X1, Y1); g.rotate(r); disc(g, HS.ink, 0, 0, 9.4, 9.4); disc(g, '#5c4424', 0, 0, 8.4, 8.4); g.lineCap = 'round';
  [['#8c6c38', 1.5, 0], [HS.dust, 1, 0.5], ['#f0dca8', 0.6, 1.1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; for (i = 0; i < 5; i++) { g.beginPath(); g.ellipse(0, 0, 8, 3.2 + i * 1.1, i * 0.63 + m[2], 0.2, PI * 2 - 0.5 - i * 0.3); g.stroke(); } });
  [0.4, 2.1, 3.9, 5.2].forEach(function (b) { g.strokeStyle = '#d8c088'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(cos(b) * 7, sin(b) * 7); g.lineTo(cos(b + 0.2) * 11.4, sin(b + 0.2) * 11.4); g.stroke(); }); g.restore();
  g.restore();
} });
kind('hs_ship', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 덜덜거리는 납작한 고물 배: 접시 몸통(어두운 배 · 쇠빛 · 밝은 등)에 앞니 둘, 옆구리의 조종칸에는 불이 켜져 있고, 꽁무니의 푸른 불꽃이 꼬리를 끈다
  var G = K.G; if (!G) return; var el = f * p.dur, inn = X.ease(sg(el, 0, 0.42)), ou = X.ease(sg(el, p.go, p.dur)), j = V.calmN ? 0 : sin(el * 62) * 1.2, X1 = x - p.s * (1 - inn) * 170 + p.s * ou * 210, Y1 = y - 38 - (1 - inn) * 46 - ou * 66 + j, a = min(1, f * 8), i, fl = V.calmN ? 0 : sin(el * 40);
  g.save(); g.globalAlpha *= a; G.soft(g, X1, y + 10, 44, '#000000', 0.4 * inn * (1 - ou), 0.26);
  put(g, X1, Y1, p.s, 1, (1 - inn) * 0.3 - ou * 0.34 + 0.05, function () {
    G.streak(g, -98 - fl * 6, 3, -36, 2, 6, '#58b8ff', 0.75); G.streak(g, -70 - fl * 4, 2, -36, 2, 3, '#d8f4ff', 0.9); G.glow(g, -38, 2, 15, '#58b8ff', 0.9);      // 푸른 불꽃의 꼬리
    [[-9, -1], [3, 12]].forEach(function (m, k) { pk(g, HS.ink, HS.st, [[14, m[0]], [48, m[0] + 2], [48, m[0] + 8], [20, m[0] + 9]], 2.6); poly(g, HS.stD, [[17, m[0] + 5.4], [47, m[0] + 5.8], [47, m[0] + 7.4], [20.6, m[0] + 8.2]]); poly(g, '#e4e0d8', [[17, m[0] + 1], [46, m[0] + 2.8], [46, m[0] + 3.8], [18, m[0] + 2.4]]); });
    dk(g, HS.ink, '#56524c', 0, 2.6, 38, 17, 3); disc(g, HS.st, 0, 0.4, 37.4, 15.6); disc(g, HS.stD, 0, 2, 28, 11); disc(g, '#bcb8b0', 0, 0, 24, 9); disc(g, '#dcd8d0', -4, -2.4, 17, 5.4); disc(g, '#f4f0e8', -9, -4.4, 8, 2);
    g.strokeStyle = '#6c6860'; g.lineWidth = 0.8; [[30, 12.4], [18, 6.6]].forEach(function (m) { g.beginPath(); g.ellipse(0, 1, m[0], m[1], 0, 0.3, 2.9); g.stroke(); }); [-0.9, -0.2, 0.5].forEach(function (b) { g.beginPath(); g.moveTo(cos(b) * 24, 1 + sin(b) * 9.4); g.lineTo(cos(b) * 36, 1 + sin(b) * 14.6); g.stroke(); });
    dk(g, HS.ink, HS.stD, -3, -2, 8, 4, 1.8); disc(g, '#8c8880', -3.6, -2.6, 5.4, 2.4); disc(g, '#d8d4cc', -5, -3.4, 2.4, 1);
    pk(g, HS.ink, HS.wood, [[-26, -7], [-14, -11], [-12, -5], [-24, -2]], 1.4); poly(g, HS.woodL, [[-24.6, -6.6], [-14.6, -9.8], [-14, -8.4], [-24.2, -5.2]]); pk(g, HS.ink, HS.o, [[10, 7], [20, 5], [21, 9], [11, 11]], 1.2); poly(g, '#ffb080', [[11, 7.6], [19.4, 5.8], [19.6, 6.8], [11.2, 8.6]]);
    pk(g, HS.ink, HS.stD, [[16, 13], [30, 14], [36, 19], [30, 23], [16, 19]], 2.2); poly(g, '#9c9890', [[17.4, 14], [29.6, 14.8], [31, 16], [17.4, 15.4]]); G.glow(g, 31, 18.6, 7, '#a8e0f0', 0.9); poly(g, '#d8f6ff', [[29, 16], [34, 19], [29, 21]]);      // 조종칸의 불빛
    [-20, -8, 6, 16].forEach(function (q) { disc(g, HS.ink, q, 9, 1.3); disc(g, '#e4e0d8', q - 0.3, 8.7, 0.5); }); G.glow(g, -12, -5, 12, W, 0.35);
    for (i = 0; i < 2; i++) G.glow(g, -34, -4 + i * 12, 5, '#58b8ff', 0.9);
  });
  for (i = 0; i < 3; i++) { var u = (el * 1.6 + i / 3) % 1; G.soft(g, X1 - p.s * (30 + u * 26), Y1 - 8 - u * 18, 5 + u * 8, '#3c3834', 0.6 * (1 - u)); }      // 덜덜거리며 새는 검은 연기
  g.restore();
} });
kind('hs_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 것: 맞은 자리의 그을음, 식어 가는 빛줄기 자국, 그리고 탁자가 있던 자리의 그을린 나뭇조각
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 1.8), q = u01(el / (p.dur - 0.2)), sx = x + p.sx, sy = y + p.sy + 6, d = Math.hypot(p.sx, p.sy) || 1, ux = -p.sx / d, uy = -p.sy / d, L2 = d + (p.big ? 0 : 70), i, R = p.r; y += 5;
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 2.6, '#140c06', 1, 0.6); G.soft(g, x, y, R * 1.8, '#140c06', 0.95, 0.6);
  g.save(); g.translate(sx, sy); g.rotate(Math.atan2(uy, ux)); G.soft(g, L2 / 2, 0, L2 * 0.6, '#140c06', 0.9, 12 / (L2 * 0.6)); g.strokeStyle = '#0a0604'; g.lineWidth = 1.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(8, 0); g.lineTo(L2, 0); g.stroke(); if (hot > 0) { G.streak(g, 8, 0, L2, 0, 1.3, HS.o, hot); G.streak(g, L2, 0, 8, 0, 0.8, HS.y, hot * 0.7); } g.restore();      // 빛줄기가 지나간 자리
  g.fillStyle = '#0a0604'; g.beginPath(); g.ellipse(x, y, R * 0.5, R * 0.28, 0, 0, PI * 2); g.fill(); if (hot > 0) { G.ring(g, x, y, R * 0.5, HS.o, hot, { w: 1.6, sq: 0.56 }); G.pool(g, x, y - 4, R * 0.9, HS.o, 0.6 * hot); G.embers(g, x, y, R * 1.6, 36, G.t(V, time) * 1.4, 4, HS.y, V.lite ? 4 : 8, hot); }
  (p.pk || []).forEach(function (m, k) { g.fillStyle = '#0a0604'; g.beginPath(); g.ellipse(x + m[0], y + m[1], 5, 2.8, 0, 0, PI * 2); g.fill(); if (hot > 0) G.ring(g, x + m[0], y + m[1], 5, HS.o, hot * 0.9, { w: 1, sq: 0.56 }); });      // 고물 배가 훑고 간 자리
  for (i = 0; i < 5; i++) { var b = i * 1.3 + 0.4, cx = sx - ux * 6 + cos(b) * (9 + 5 * hs(i, 3)), cy = sy + sin(b) * (5 + 2 * hs(i, 5)), z = 3 + 2 * hs(i, 7); g.save(); g.translate(cx, cy); g.rotate(b * 2); pk(g, '#140c06', i % 2 ? '#3c2414' : HS.wood, [[-z, -1.2], [z, -0.8], [z * 0.6, 1.4], [-z * 0.8, 1]], 1); poly(g, i % 2 ? '#6c4828' : HS.woodL, [[-z * 0.8, -0.9], [z * 0.8, -0.6], [z * 0.7, -0.1], [-z * 0.7, -0.3]]); g.restore(); if (hot > 0 && i % 2) G.glow(g, cx, cy, 3, HS.o, hot * 0.8); }

  g.restore();
} });
// 8.9.32 덧그림 (붓은 K.G): 탁자 밑에서 나간 붉은 빛줄기가 적을 꿰뚫고 뒤로 샌다. 맞은 자리는 터지고 그을리며, 탁자 밑에서는 연기 한 줄이 오래 오른다. 고물 배의 포는 빛줄기로, 마지막 한 발은 크게
kind('hs_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, X0 = x + p.s * 31, Y0 = y + 2, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 2, d = Math.hypot(tx - X0, ty - Y0) || 1, ux = (tx - X0) / d, uy = (ty - Y0) / d, z = 1 - u01(el / 0.26), q, i;
  var z2 = 1 - u01(el / 0.9); if (z2 > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= z2 * 0.7; g.strokeStyle = HS.o; g.lineWidth = 1.4; g.setLineDash([9, 5]); g.lineDashOffset = -el * 60; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(tx + ux * c3far(V) * 1.3, ty + uy * c3far(V) * 1.3); g.stroke(); g.restore(); }
  if (z > 0) { G.beam(g, X0, Y0, tx, ty, 4.6 * z, HS.o, z, G.t(V, time)); var fr = c3far(V) * 1.3; G.streak(g, tx, ty, tx + ux * fr * G.out(el / 0.2), ty + uy * fr * G.out(el / 0.2), 5 * z, HS.y, z * 0.9); G.streak(g, tx + ux * fr, ty + uy * fr, tx, ty, 1.4 * z, HS.lit, z * 0.5); G.flare(g, X0, Y0, 20 * z + 4, HS.y, z, 0.2); if (!V.lite) G.sparks(g, X0, Y0, 1 - z, 3, HS.y, { n: 7, r: 18, len: 5 }); }      // 꿰뚫고 뒤로 새는 빛
  G.pool(g, X0 - p.s * 12, y + 8, 18, HS.o, 0.6 * (1 - u01(el / 0.7)));
  for (i = 0; i < 2; i++) { q = u01((el - 0.1 - i * 0.3) / (p.dur - 0.6)); if (q > 0 && q < 1) G.dust(g, X0 - p.s * 8 + sin(q * 5 + i) * 3, y + 4 - q * 34, q * 0.7, 5 + i, 0.55 * (1 - q * q), false, ['#6c6458', '#b8b0a0', '#f4ecd8']); }      // 탁자 밑의 연기 한 줄
} });
kind('c2hs_exit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 꿰뚫고 나간 쪽으로만 불티가 부채꼴로 화면 끝까지 쏟아진다 (둥근 폭발이 아니라 한쪽으로 뚫린 구멍)
  var G = K.G; if (!G) return; var o = G.out(f * 1.5), far = c3far(V) * 1.25, n = V.lite ? 7 : 13, i, a = 1 - f; y -= 6;
  g.save(); g.translate(x, y); g.rotate(p.an);
  G.glow(g, far * 0.32 * o, 0, far * 0.5 * o + 4, HS.o, 0.55 * a, 0.42); G.glow(g, far * 0.2 * o, 0, far * 0.3 * o + 4, HS.y, 0.5 * a, 0.36);
  for (i = 0; i < n; i++) { var b = (hs(i, 3) - 0.5) * 0.9, l = far * (0.3 + 0.7 * hs(i, 5)) * o; G.streak(g, cos(b) * 10, sin(b) * 10, cos(b) * l, sin(b) * l, (1.6 + 2.2 * hs(i, 7)) * a, i % 3 ? HS.o : HS.y, a); }
  G.streak(g, -4, 0, -26 * o, 0, 5 * a, HS.lit, a); g.restore();
  G.glow(g, x, y, 12 + 26 * a, W, a); G.flare(g, x, y, 30 + 40 * o, HS.lit, a * a, 0.12);
} });
kind('c2hs_wisp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 맞은 자리에서 가는 연기 한 줄이 화면 위까지 길게 오른다. 밑동은 한동안 벌겋다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.2, 1), H = (y - V.cam.y + 30) * G.out(el / 1.5), n = V.lite ? 12 : 24, t = G.t(V, time), hot = 1 - u01(el / 1.6), i; y -= 2;
  for (i = 0; i < n; i++) { var q = i / (n - 1), px = x + sin(q * 5.5 + t * 1.1) * (2 + 13 * q), py = y - q * H, r = 3.6 + 8.5 * q; G.soft(g, px, py, r * 1.5, '#2c2620', a * 0.7 * (1 - q * 0.5)); G.soft(g, px - 1, py - 1, r * 0.85, '#d8ccb8', a * 0.5 * (1 - q * 0.5)); }
  if (hot > 0) { G.glow(g, x, y, 12, HS.o, hot * 0.9); G.glow(g, x, y, 4.5, HS.lit, hot); G.embers(g, x, y, 14, 44, t * 1.5, 6, HS.y, V.lite ? 3 : 6, hot); }
} });
kind('hs_bang', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var r = p.r, o = G.out(f * 1.6); y -= 6;
  G.puff(g, x, y + 4, f, p.sd + 2, '#2c241c', 0.75, { n: 6, r: r * 1.1, s: r * 0.5, rise: 12 });
  G.glow(g, x, y, r * (0.8 + o), HS.o, (1 - f) * 0.9); G.glow(g, x, y, r * (0.4 + o * 0.5), HS.y, 1 - f); if (f < 0.3) G.glow(g, x, y, r * 0.7, W, 1 - f / 0.3);
  G.ring(g, x, y + 8, r * (0.3 + 1.4 * o), HS.o, (1 - f) * (1 - f), { w: 2.6 * (1 - f) + 0.5 }); if (p.fin) G.ring(g, x, y + 8, r + c3far(V) * G.out(f), HS.y, (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.6 }); if (f < 0.45) G.flare(g, x, y, r * (1 + f), HS.y, 1 - f / 0.45, p.sd);
  G.lines(g, x, y, r * (0.4 + 0.5 * o), r * (0.9 + o), 8, p.sd + 1, HS.lit, (1 - f) * 0.5, 0.8);
  if (!V.lite) { G.sparks(g, x, y, f, p.sd + 6, HS.y, { n: p.fin ? 14 : 7, r: r * 1.7, up: 0.6, len: 7 }); if (p.fin) G.debris(g, x, y + 8, f, 8, '#6c5038', { n: 8, r: r * 1.5, h: 24, s: 2.8 }); }
} });
kind('hs_fire', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고물 배의 포와 꽁무니의 불, 땅을 훑는 불빛 (배의 자리는 hs_ship 과 같은 셈)
  var G = K.G; if (!G) return; var el = f * p.dur, inn = X.ease(sg(el, 0, 0.42)), ou = X.ease(sg(el, p.go, p.dur)), j = V.calmN ? 0 : sin(el * 62) * 1.2, X1 = x - p.s * (1 - inn) * 170 + p.s * ou * 210, Y1 = y - 38 - (1 - inn) * 46 - ou * 66 + j, a = min(1, f * 8) * (1 - ou), tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4;
  G.pool(g, X1, y + 8, 46, HS.lit, 0.3 * inn * (1 - ou));
  p.ts.forEach(function (T, i) { var z = el >= T ? 1 - sg(el, T, T + 0.17) : 0, mx = X1 + p.s * (44 + (i % 2) * 4), my = Y1 + (i % 2 ? 8 : -3); if (!z) return; G.streak(g, mx, my, tx + (i - 1.5) * 5, ty, (i === 3 ? 3.6 : 2.4) * z, i % 2 ? HS.y : HS.o, z); G.flare(g, mx, my, 15 * z + 3, HS.y, z, 0.3); });
} });
kind('c2hs_aim', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.48 쏘기 앞의 겨눔: 탁자 밑에서 붉은 겨눔 줄이 뻗고, 겨눈 자리의 과녁 테가 죄어든다 (박자는 그대로, 쏘기 전 잠깐)
  var G = K.G; if (!G) return; var u = G.out(u01(f * 1.4)), a = 1 - sg(f, 0.8, 1), tx = x + p.dx, ty = y + p.dy, R = 26 - 16 * u, i;
  G.streak(g, x, y, x + p.dx * u, y + p.dy * u, 1.6, '#ff4030', a * 0.9); G.glow(g, x, y, 6 + 4 * u, HS.y, a); G.flare(g, x, y, 7, HS.lit, a * u, f * 9);
  G.ring(g, tx, ty, R, '#ff4030', a, { w: 1.6 }); for (i = 0; i < 4; i++) { var b = i * PI / 2 + (V.calmN ? 0 : f * 2.4); bf(g, '#ff6050', [[tx + cos(b) * (R + 2), ty + sin(b) * (R + 2)], [tx + cos(b) * (R + 9), ty + sin(b) * (R + 9)]], 1.4); } G.glow(g, tx, ty, 4, '#ffffff', a * u);
} });
kind('c2hs_cup', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.48 쏜 뒤에 남는 것: 탁자에서 떨어진 쇠 잔이 쏜 반대쪽으로 떼굴떼굴 굴러가다 멎고, 쏟아진 자국이 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el * 8) * (1 - sg(f, 0.82, 1)), u = G.out(u01(el / 1.5)), hop = el < 0.5 ? Math.abs(sin(el * PI * 4)) * 9 * (1 - el / 0.5) : 0, cx = x - p.s * (10 + 58 * u), cy = y + 9 - hop, rot = V.calmN ? 0 : -p.s * u * 11, A = g.globalAlpha, q;
  g.globalAlpha = A * a * 0.55; g.fillStyle = '#3c2410'; g.beginPath(); g.ellipse(x - p.s * (14 + 26 * u), y + 13, 6 + 24 * u, 2.4 + 1.4 * u, 0, 0, PI * 2); g.fill();      // 쏟아진 자국
  g.globalAlpha = A * a; G.shadow(g, cx, y + 13, 7, 0.4);
  put(g, cx, cy, 1.25, 1.25, rot, function () { q = g.createLinearGradient(-5, 0, 5, 0); q.addColorStop(0, HS.stD); q.addColorStop(0.35, '#e4e0d8'); q.addColorStop(1, '#4c4844');
    g.beginPath(); g.moveTo(-4.6, -5); g.lineTo(4.6, -5); g.lineTo(3.6, 5); g.lineTo(-3.6, 5); g.closePath(); g.fillStyle = q; g.fill(); g.lineWidth = 1.2; g.strokeStyle = HS.ink; g.stroke();
    g.beginPath(); g.ellipse(0, -5, 4.6, 1.5, 0, 0, PI * 2); g.fillStyle = '#2c2420'; g.fill(); g.stroke(); bf(g, '#ffffff', [[-2.6, -3], [-2.2, 3.4]], 0.7); });
  g.globalAlpha = A; if (el < 0.5 && !V.lite) G.sparks(g, x - p.s * 8, y + 4, el / 0.5, 19, HS.y, { n: 6, r: 18, len: 4, up: 0.6 }); if (u < 1 && !V.calmN) G.dust(g, cx + p.s * 6, y + 12, u01(el / 1.5), 23, 0.45 * (1 - u), false);
} });
// 고물 화물선 (우리가 지은 모양: 둥근 등딱지에 덧댄 철판, 옆에 조종실. 오른쪽을 본다. 한 번 구워 둔다)
function hsHulk() { return b0.bake('hsHulk', 260, 170, function (q) { var i, gr = q.createRadialGradient(100, 50, 10, 120, 85, 110); q.lineJoin = 'round'; gr.addColorStop(0, '#f0ece0'); gr.addColorStop(0.6, '#a8a49c'); gr.addColorStop(1, '#5c5850'); function P2(A, c, w) { q.beginPath(); A.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.lineWidth = w || 6; q.strokeStyle = HS.ink; q.stroke(); q.fillStyle = c; q.fill(); } [[34, 50], [20, 72], [18, 94], [32, 116]].forEach(function (o) { q.fillStyle = HS.ink; q.fillRect(o[0] - 14, o[1] - 7, 26, 16); q.fillStyle = '#ff9c50'; q.fillRect(o[0] - 12, o[1] - 4, 9, 10); }); P2([[150, 40], [214, 34], [224, 48], [224, 60], [160, 66]], '#c0bcb0'); P2([[150, 104], [160, 122], [206, 132], [218, 124], [212, 110], [170, 100]], '#8c887c'); q.beginPath(); q.ellipse(110, 85, 84, 62, 0, 0, PI * 2); q.lineWidth = 8; q.strokeStyle = HS.ink; q.stroke(); q.fillStyle = gr; q.fill(); q.save(); q.clip(); for (i = 0; i < 26; i++) { q.globalAlpha = 0.65; q.fillStyle = ['#8c887c', '#d8d4c4', '#a85838', '#6c6860'][i % 4]; q.fillRect(30 + 150 * hs(i, 3), 26 + 110 * hs(i, 5), 9 + 17 * hs(i, 7), 5 + 11 * hs(i, 9)); } q.globalAlpha = 1; q.strokeStyle = '#4c4840'; q.lineWidth = 2; for (i = 0; i < 9; i++) { q.beginPath(); q.moveTo(110, 85); q.lineTo(110 + cos(i * 0.7) * 90, 85 + sin(i * 0.7) * 66); q.stroke(); } q.restore(); q.fillStyle = HS.ink; q.beginPath(); q.ellipse(110, 85, 27, 21, 0, 0, PI * 2); q.fill(); q.fillStyle = '#c8c4b4'; q.beginPath(); q.ellipse(109, 83, 22, 17, 0, 0, PI * 2); q.fill(); P2([[104, 70], [150, 74], [150, 79], [104, 79]], HS.stD, 4); P2([[104, 88], [150, 90], [150, 95], [104, 97]], HS.stD, 4); q.fillStyle = '#ff5c38'; q.fillRect(64, 60, 20, 6); q.fillRect(64, 104, 20, 6); q.fillStyle = '#90e8ff'; q.fillRect(203, 114, 11, 11); q.strokeStyle = HS.ink; q.lineWidth = 3; q.strokeRect(203, 114, 11, 11); }); }
// 남는 자리: 땅이 통째로 우주가 된다. 별이 가운데에서 바깥으로 점점 길게 늘어지며 빨려 나가고, 바위가 떠다닌다
kind('a2hs_space', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = u01(el / 0.25) * (1 - u01((el - p.dur + 1.2) / 1.2)), i, n = V.lite ? 45 : 140, sp = V.calmN ? 0.14 : 0.22 + 0.7 * X.ease(u01((el - 0.9) / 1.2)), ph = V.calmN ? el * 0.14 : el < 0.9 ? el * 0.22 : 0.2 + (el - 0.9) * (0.22 + 0.3 * min(1.2, el - 0.9)), st = 0.02 + 0.3 * sp * sp; y += 4; g.save(); g.globalAlpha = a * 0.95; g.fillStyle = '#04061a'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.glow(g, x, y, 150, '#2c50c8', 0.55); G.glow(g, x + 30, y - 60, 80, '#8c3c98', 0.4); g.globalCompositeOperation = 'lighter'; for (i = 0; i < n; i++) { var b = hs(i, 3) * PI * 2, v = (hs(i, 5) + ph * (0.6 + 0.7 * hs(i, 7))) % 1, r = 44 + 190 * v * v, r2 = 44 + 190 * Math.pow(max(0, v - st), 2), c = i % 5 ? '#d8ecff' : '#70b0ff', z = 0.25 + 0.85 * v; g.globalAlpha = a * min(1, v * 3); bf(g, c, [[x + cos(b) * r, y + sin(b) * r], [x + cos(b) * (r2 + (r - r2) * 0.4), y + sin(b) * (r2 + (r - r2) * 0.4)], [x + cos(b) * max(40, min(r - 1, r2)), y + sin(b) * max(40, min(r - 1, r2))]], function (v2) { return z * (1 - v2) + 0.1; }); } g.globalCompositeOperation = 'source-over';
  for (i = 0; i < 9; i++) { b = i * 0.698 + 0.2 + el * 0.06; r = 74 + 30 * hs(i, 11); var z2 = 6 + 7 * hs(i, 13), px = x + cos(b) * r, py = y + sin(b) * r * 0.72; if (py < y - 30 && Math.abs(px - x) < 30) continue; g.globalAlpha = a; b0.put(g, px, py, z2 / 10, z2 / 10, el * (hs(i, 2) - 0.5) + i, function () { pk(g, '#08060c', '#6c6460', [[-10, -3], [-4, -9], [5, -8], [10, -1], [7, 7], [-2, 10], [-9, 6]], 3); poly(g, '#b0a494', [[-9, -3], [-4, -8], [5, -7], [7, -2], [-2, -1]]); disc(g, '#4c4440', 2, 4, 2.6, 2); disc(g, '#4c4440', -4, 2, 1.8, 1.3); }); } b0.edge(g, S, a); g.restore();
} });
// 끝내기: 고물 배가 화면 위를 비스듬히 가로지르며 붉은 포를 퍼붓는다. 땅에 불꽃이 두 줄로 달려가고, 배는 빛줄기를 끌며 튀어 나간다
kind('a2hs_run', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = hsHulk(); if (!G || !im) return; var el = f * p.dur, S = b0.scr(V), s = p.s, W2 = S.w, i, j, T1 = 1.5, jp = u01((el - T1) / 0.22), at4 = function (v) { var q = min(1, v / T1), e = q * q * (3 - 2 * q); return [x - s * (W2 * 0.5 + 60) + s * (W2 * 0.78) * e + 0, S.top + 44 + 16 * sin(q * 5) - 8 * q]; }, P = at4(el), sz = 0.46; g.save(); g.imageSmoothingEnabled = true; if (jp < 1) { var px = P[0] + s * jp * jp * 320, py = P[1] - jp * jp * 50; for (j = 0; j < 3; j++) { var fl = V.calmN ? 0.8 : 0.7 + 0.3 * sin(el * 40 + j); G.glow(g, px - s * 50, py - 9 + j * 9, 20 * fl, '#70c8ff', 0.9); bf(g, '#a8e8ff', [[px - s * 46, py - 9 + j * 9], [px - s * (74 + 200 * jp + 14 * fl), py - 9 + j * 9 + 14 * jp]], function (v) { return 4 * (1 - v) * fl; }); } g.save(); g.translate(px, py); g.scale(s * sz * (1 + jp * 0.9), sz * (1 - jp * 0.3)); g.rotate(-0.12 + 0.1 * sin(el * 3)); g.drawImage(im, -130, -85); g.restore(); } else { var fz = u01((el - T1 - 0.22) / 0.4); if (fz < 1) { bf(g, '#c8f0ff', [[x - s * 30, S.top + 50], [x + s * (W2 * 0.6), S.top + 8]], function (v) { return 5 * (1 - fz) * sin(PI * v); }); G.flare(g, x + s * (W2 * 0.46), S.top + 12, 44 * (1 - fz), W, 1 - fz, 0); } }
  var n = V.lite ? 7 : p.big ? 20 : 15; for (i = 0; i < n; i++) { var T = 0.35 + i * (1.1 / n), ln = i % 2 ? 1 : -1, vt = Math.abs(sin(p.a || 0)) > 0.7, al = -74 + 148 * (i + 0.5) / n, ex = vt ? x + ln * 37 : x + s * al, ey = vt ? y + 8 + al * 0.8 * (sin(p.a) > 0 ? 1 : -1) : y + 8 + ln * 27 + (hs(i, 3) - 0.5) * 9, u = (el - T) / 0.13; if (u <= 0) continue; if (u < 1) { var Q = at4(T), hx = Q[0] + (ex - Q[0]) * u, hy = Q[1] + 14 + (ey - Q[1] - 14) * u, dx = (ex - Q[0]) * 0.28, dy = (ey - Q[1]) * 0.28; g.globalCompositeOperation = 'lighter'; bf(g, '#ff4020', [[hx, hy], [hx - dx, hy - dy]], 3.4); bf(g, '#ffffff', [[hx, hy], [hx - dx, hy - dy]], 1.1); g.globalCompositeOperation = 'source-over'; G.glow(g, Q[0], Q[1] + 12, 14, '#ff6030', 1); } else { var z = (el - T - 0.13) / 0.55; if (z < 1) { G.glow(g, ex, ey - 6 * z, 24 * (1 - z * 0.5), HS.o, (1 - z)); G.ring(g, ex, ey, 4 + 24 * G.out(z), HS.y, 1 - z, { w: 3 * (1 - z) + 0.5, sq: 0.58 }); if (z < 0.35) G.flare(g, ex, ey - 4, 24 * (1 - z), HS.lit, 1, i); if (!V.lite) G.sparks(g, ex, ey - 3, z, i, HS.y, { n: 7, r: 26, up: 1.1, len: 6 }); } } } g.restore(); g.globalAlpha = 1;
} });
kind('a2hs_row', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 포가 훑고 간 구덩이가 두 줄로 늘어서 벌겋게 식고, 그 사이에 금화가 흩어져 반짝인다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.4) / 1.4), t = V.calmN ? 0 : el, i, j, n = 7; y += 8; g.save(); g.globalAlpha = a; for (j = 0; j < 2; j++) for (i = 0; i < n; i++) { var T = 0.48 + (i * 2 + j) * (1.1 / (n * 2)), k = G.back(u01((el - T) / 0.14)), al = -76 + 152 * (i + 0.5) / n + (j ? 7 : 0), ac = (j ? 30 : -25) + 5 * (hs(i, j + 3) - 0.5), vt = Math.abs(sin(p.a || 0)) > 0.7, px = vt ? x + ac * 1.35 : x + p.s * al, py = vt ? y + al * 0.8 * (sin(p.a) > 0 ? 1 : -1) : y + ac, r = (9.5 + 3 * hs(i, j + 5)) * k, hot = 1 - u01((el - T) / 2.3); if (k <= 0) continue; for (var m = 0; m < 7; m++) { var b = m * 0.898 + i, z = 2.6 + 2.2 * hs(m, i); pk(g, '#140c06', m % 2 ? '#7c5c3c' : '#a07c50', [[px + cos(b) * r * 1.15 - z, py + sin(b) * r * 0.66 + 1], [px + cos(b) * r * 1.3, py + sin(b) * r * 0.75 - z], [px + cos(b) * r * 1.15 + z, py + sin(b) * r * 0.66 + 1]], 1.4); } disc(g, '#140c06', px, py, r * 1.1, r * 0.64); disc(g, '#2c1a10', px, py + 1, r * 0.86, r * 0.48); if (hot > 0) { G.glow(g, px, py, r * 1.7, '#ff6020', hot * 0.95, 0.58); disc(g, '#ffb050', px, py + 1, r * 0.5 * hot, r * 0.27 * hot); } }
  for (i = 0; i < 16; i++) { var c = i * 2.4, d = 30 + 52 * hs(i, 7), u = u01((el - 0.25 - 0.3 * hs(i, 8)) / 0.5), cx2 = x + cos(c) * d * u, cy2 = y + sin(c) * d * 0.45 * u - 90 * u * (1 - u), sp = u < 1 ? Math.abs(sin(el * 16 + i)) : 0.55; if (u <= 0) continue; disc(g, '#4c2808', cx2, cy2 + 0.8, 3.4, 3.4 * sp + 0.5); disc(g, '#ffc840', cx2, cy2, 2.7, 2.7 * sp); disc(g, '#fff4b0', cx2 - 0.6, cy2 - 0.5 * sp, 1.2, 0.8 * sp); if (u >= 1 && sin(t * 4 + i * 2.3) > 0.93) G.flare(g, cx2, cy2 - 1, 8, W, 0.9, 0); } g.restore();
} });
// 끝내기: 바닥이 여덟모 쇠살 무대로 바뀌고 밑에서 주황빛이 새어 나온다. 치익! 둘레의 구멍마다 하얀 김이 기둥으로 뿜고, 서리가 바닥을 덮는다. 각성은 김이 하늘까지 솟고 얼음꽃이 핀다
kind('a2hs_freeze', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var k0 = G.out(t / 0.3), hot = 1 - 0.65 * u01((t - 1.3) / 1.2), S = b0.scr(V), n = 8, R = 92 * k0; function oct(m, dy) { g.beginPath(); for (i = 0; i < 8; i++) { var b = (i + 0.5) / 8 * PI * 2; g[i ? 'lineTo' : 'moveTo'](x + cos(b) * R * m, y + sin(b) * R * m * 0.6 + dy); } g.closePath(); } g.save(); g.globalAlpha *= al; oct(1.05, 7); g.fillStyle = '#080a0e'; g.fill(); oct(1.02, 0); g.fillStyle = '#48505c'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#10141a'; g.stroke(); oct(0.95, 0); g.fillStyle = '#9098a8'; g.fill(); oct(0.9, 0); g.fillStyle = '#1c0c06'; g.fill(); g.save(); g.clip(); G.glow(g, x, y, R * 1.25, '#ff6818', hot, 0.62); G.glow(g, x, y, R * 0.6, '#ffe080', hot * 0.9, 0.62); for (i = -9; i <= 9; i++) { bf(g, '#10141a', [[x + i * 10.4, y - 62], [x + i * 10.4, y + 62]], 2.5); bf(g, i % 2 ? '#788294' : '#8c98a8', [[x + i * 10.4 - 0.5, y - 62], [x + i * 10.4 - 0.5, y + 62]], 1.5); } for (i = -3; i <= 3; i++) { bf(g, '#10141a', [[x - 98, y + i * 15], [x + 98, y + i * 15]], 2.2); bf(g, '#a8b4c4', [[x - 98, y + i * 15 - 0.6], [x + 98, y + i * 15 - 0.6]], 1.2); } var fr = u01((t - 0.9) / 1.2); if (fr > 0) for (i = 0; i < (V.lite ? 10 : 26); i++) { var fb = i * 2.4, fd = 88 * Math.sqrt(hs(i, 3)), fx2 = x + cos(fb) * fd, fy = y + sin(fb) * fd * 0.58, fz = (7 + 9 * hs(i, 4)) * G.out(fr * 1.6 - hs(i, 5) * 0.6); for (j = 0; j < 6; j++) { var a6 = j * PI / 3 + i; bf(g, '#e0f6ff', [[fx2, fy], [fx2 + cos(a6) * fz, fy + sin(a6) * fz * 0.7]], function (v) { return 1.1 * (1 - v) + 0.2; }); } } g.restore();
  b0.ring(x, y, n, 88, 53, PI / 8).forEach(function (o) { var T = 0.28 + o[2] * 0.07, e = t - T, H2 = (p.big ? 150 : 84) * (o[1] < y ? 1 : 0.6) * G.out(e / 0.35) * (1 - 0.55 * u01((e - 1.6) / 1.4)); disc(g, '#10141a', o[0], o[1], 8, 4.6); disc(g, '#ffb050', o[0], o[1], 5, 2.8); if (e < 0) return; for (i = 0; i < (V.lite ? 5 : 11); i++) { var q = (tm * 1.3 + i / 11 + o[2] * 0.17) % 1, w = 4 + 13 * q; g.globalAlpha = al * 0.62 * (1 - q) * u01(e * 5); disc(g, '#98b8d0', o[0] + 5 * sin(q * 6 + i + o[2]), o[1] - H2 * q, w + 1.3, w * 0.86 + 1.3); disc(g, '#f4fcff', o[0] + 5 * sin(q * 6 + i + o[2]) - 0.8, o[1] - H2 * q - 0.8, w, w * 0.86); } g.globalAlpha = al; });
  if (p.big) for (i = 0; i < (V.lite ? 5 : 11); i++) { var T3 = 1.3 + i * 0.07, b3 = i * 2.4 + 0.4, r3 = 40 + 42 * hs(i, 7), ix = x + cos(b3) * r3, iy = y + sin(b3) * r3 * 0.58, kz = G.back((t - T3) / 0.34); if (t < T3) continue; for (j = 0; j < 5; j++) { var a7 = -PI / 2 + (j - 2) * 0.42, L7 = (22 - Math.abs(j - 2) * 5) * kz; pk(g, '#305878', j % 2 ? '#88d0f8' : '#d8f6ff', [[ix - 3, iy], [ix + cos(a7) * L7, iy + sin(a7) * L7], [ix + 3, iy]], 1.4); } } for (i = 0; i < (V.lite ? 6 : 20); i++) { var q9 = (tm * 0.35 + hs(i, 3)) % 1; g.globalAlpha = al * sin(PI * q9) * u01(t - 0.8); star4(g, '#ffffff', x + (hs(i, 5) - 0.5) * 180, y - 70 + 100 * q9, 3.4); } g.restore(); g.globalAlpha = 1;
} });
two('hansolo', function (id, big, B) { var e = B[B.length - 1]; reg(id, big, { motion: big ? '먼저 쏘고 고물 배에 매달리기' : '탁자 밑에서 먼저 쏘기',
  cast: function (c) { con(c); var q = marks(c)[0] || [c.cx, c.cy, null]; c.hs = []; c.dim(big ? 2.4 : 0.65).castPose(HS.y);
    c3keep(c, 'hs', c.fx('hs_table', { x: c.o[0], y: c.o[1], s: c.s0, x1: q[0], y1: q[1], go: B[0], dur: big ? 1.1 : 1.7 }));
    c3keep(c, 'hs', c.fx('c3_glyph', { x: q[0], y: q[1], txt: big ? '탕탕탕' : '탕', T: big ? [B[0], B[1], B[4]] : B, cols: [HS.o, HS.y], sz: big ? 12 : 17, gap: big ? 15 : 0, last: big ? 1.5 : 1, up: -40, dk: '#1c0c04', dur: e + 1.3 }));
    if (!big) c3keep(c, 'hs', c.fx('c2hs_aim', { x: c.o[0] + c.s0 * 31 / 16, y: c.o[1], dx: (q[0] - c.o[0]) * 16 - c.s0 * 31, dy: (q[1] - c.o[1]) * 16, dur: B[0] + 0.06 }));
    if (!big) c.at(0.3, function (c2) { if (!c.hsCut) c3keep(c, 'hs', c2.fx('hs_weed', { x: c.o[0], y: c.o[1] + 0.8, s: c.s0, dur: 1.3 })); });
    else { [0.45, 0.62].forEach(function (t) { c.at(t, function (c2) { if (!c.hsCut) { c2.sfx('guard'); K.G.buzz(c2, 10); } }); });
      c.at(B[1] - 0.52, function (c2) { if (c.hsCut) return; q = marks(c)[0] || q; c2.sfx('fireRoar'); var o = { x: c.o[0] + c.s0, y: c.o[1], s: c.s0, x1: q[0], y1: q[1], ts: [0.52, 0.67, 0.82, 0.97], go: 1.15, dur: 1.9 }, o2 = {}, k; for (k in o) o2[k] = o[k]; c3keep(c, 'hs', c2.fx('hs_ship', o)); c3keep(c, 'hs', c2.fx('hs_fire', o2)); }); } },
  cancel: c3cut('hs'),
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null], G = K.G, fin = L || !big;
    if (fin) c.at(0.4, function (c2) { if (c.hsCut) return; c2.sfx('open').sfx('quakeHit').shake(0.3); c3keep(c, 'hs', c2.fx('a2hs_freeze', { B: (big ? 1.7 : 1.1), x: q[0], y: q[1], big: big, dur: big ? 5 : 4.4 })); G.buzz(c2, [60, 30, 120]); c2.at(b0.unw(0.3, (big ? 1.7 : 1.1)), function (c3) { if (!c.hsCut) c3.sfx('wind').sfx('frost'); }); }); if (fin) { if (!big) c3keep(c, 'hs', c.fx('a2hs_row', { x: q[0], y: q[1], s: c.s0, a: c.a0, dur: 1.1 })); if (big) c3keep(c, 'hs', c.fx('a2hs_space', { x: q[0], y: q[1], dur: 2.4 })); c3keep(c, 'hs', c.fx('a2hs_run', { x: q[0], y: q[1], s: c.s0, a: c.a0, big: big, dur: 2.6 })); [0.4, 0.65, 0.9, 1.15, 1.5].forEach(function (t, j) { c.at(t, function (c2) { if (c.hsCut) return; c2.sfx(j === 4 ? 'fireRoar' : 'hf_laser').shake(j === 4 ? 0.22 : 0.1); G.buzz(c2, j === 4 ? 30 : 14); }); }); }
    if (fin) c3keep(c, 'hs', c.fx('hs_scar', { x: q[0], y: q[1], sx: (c.o[0] - q[0]) * 16 + c.s0 * 31, sy: (c.o[1] - q[1]) * 16, r: big ? 30 : 24, big: big, pk: big ? [[-18, -5], [-7, 6], [9, -6], [19, 5]] : null, dur: 2.6 }));
    c3keep(c, 'hs', c.fx('hs_bang', { x: q[0], y: q[1], r: fin ? (big ? 30 : 28) : i ? 15 : 20, sd: i, fin: fin ? 1 : 0, dur: fin ? 0.6 : 0.42 }));
    if (!big) { c3keep(c, 'hs', c.fx('c2hs_exit', { x: q[0], y: q[1], an: Math.atan2((q[1] - c.o[1]) * 16, (q[0] - c.o[0]) * 16 - c.s0 * 31), dur: 0.6 })); c3keep(c, 'hs', c.fx('c2hs_wisp', { x: q[0], y: q[1], dur: 2.8 })); c.at(0.8, function (c2) { if (!c.hsCut) c2.sfx('coinLand'); }); c3keep(c, 'hs', c.fx('c2hs_cup', { x: c.o[0], y: c.o[1], s: c.s0, dur: 2.8 })); [0.12, 0.25, 0.38].forEach(function (t) { c.at(t, function (c2) { if (!c.hsCut) c2.sfx('guard'); }); }); }
    if (!i) c3keep(c, 'hs', c.fx('hs_shot', { x: c.o[0], y: c.o[1], s: c.s0, x1: q[0], y1: q[1], dur: 1.5 }));
    c.boom(i ? 'thunder' : 'hf_laser').shake(fin ? 0.34 : i ? 0.2 : 0.24).stop(i ? (L ? 0.06 : 0.03) : 0.08).light(q[0], q[1], 34, HS.o, 0.7, 0.3); bits(c, q[0], q[1], [HS.y, HS.o, HS.dust], i ? 4 : 8); G.buzz(c, i ? 24 : 40);
    if (fin) c3fin(c, 'hs', HS.o); } }); });

// ───────── 팰퍼틴 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 두건 쓴 몸은 거두고 어둠에서 뻗은 두 손끝만 남겼다. 번개는 세 겹으로 빛나는 줄기가 되고, 묶인 적의 발밑이 먼저 어두워진다. 박자마다 번쩍이고, 마지막에는 굵은 줄기가 내리꽂혀 거미줄 같은 탄 자국과 남은 전기가 오래 남는다
var PP = { ink: '#100c1c', robe: '#201c2c', b: '#78a0ff', lit: '#e8f0ff', v: '#a890ff', skin: '#c8c0b0', k: '#07051a' };
function root(g, V, x0, y0, x1, y1, w, t, sd, a) { var k = kn(V, t, 22), P = zig(x0, y0, x1, y1, 9, 11, sd, k), i; volt(g, P, w, W, PP.b, a); for (i = 2; i < 9; i += 2) { var b = Math.atan2(y1 - y0, x1 - x0) + (hs(i + k, sd) - 0.5) * 2.4; volt(g, zig(P[i][0], P[i][1], P[i][0] + cos(b) * 22, P[i][1] + sin(b) * 18, 3, 5, i + sd, k), w * 0.5, PP.lit, PP.v, a * 0.9); } }
function c2ppTip(hx, hy, s, i) { return [hx + s * 1.15 * (10 - Math.abs(i - 2) * 1.7), hy + 1.15 * ((i - 2) * 4.7 + 0.8)]; }      // 손가락 끝의 자리 (번개가 여기서 나온다)
function c2ppHand(g, G, hx, hy, s, lit, sw) {      // 늘어진 넓은 소매와 뼈마디가 선 손. 소매 뒤쪽은 어둠에 풀리고, 번개가 밝을수록(lit) 앞쪽 가장자리가 푸르게 빛난다
  var i, gr; g.save(); g.translate(hx, hy); g.scale(s * 1.15, 1.15); g.lineJoin = 'round'; g.lineCap = 'round';
  G.soft(g, -26, 2, 20, PP.k, 0.8, 0.7);
  gr = g.createLinearGradient(-38, 0, -17, 0); gr.addColorStop(0, 'rgba(20,16,34,0)'); gr.addColorStop(1, 'rgba(20,16,34,1)');
  g.beginPath(); g.moveTo(-7, -9.4); g.quadraticCurveTo(-24, -9, -44, -4.5); g.lineTo(-44, 8); g.quadraticCurveTo(-30, 11, -20, 12.5); g.quadraticCurveTo(-18 + sw, 21, -13 + sw, 25.5); g.quadraticCurveTo(-8 + sw * 0.5, 18, -6.4, 9.6); g.closePath();
  g.strokeStyle = gr; g.lineWidth = 2.6; g.stroke(); g.fillStyle = gr; g.fill();
  g.save(); g.clip();      // 옷 주름: 밝은 면과 어두운 골
  gr = g.createLinearGradient(-34, 0, -14, 0); gr.addColorStop(0, 'rgba(58,50,92,0)'); gr.addColorStop(1, 'rgba(58,50,92,1)'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(-8, -8.4); g.quadraticCurveTo(-24, -8.4, -42, -4); g.lineTo(-42, -0.5); g.quadraticCurveTo(-24, -4.6, -9, -3.6); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-10, 2.5); g.quadraticCurveTo(-24, 2, -40, 4); g.lineTo(-40, 6); g.quadraticCurveTo(-24, 5, -11, 6.6); g.closePath(); g.fill();
  g.fillStyle = '#3a325c'; g.beginPath(); g.moveTo(-9, 10); g.quadraticCurveTo(-13 + sw * 0.6, 17, -13.4 + sw, 24); g.quadraticCurveTo(-15 + sw * 0.6, 17, -13, 10.5); g.closePath(); g.fill();
  g.fillStyle = 'rgba(6,4,14,0.8)'; g.beginPath(); g.moveTo(-10, -2.6); g.quadraticCurveTo(-24, -3.4, -38, 0.4); g.quadraticCurveTo(-24, -1, -10, 1.4); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-14, 11); g.quadraticCurveTo(-17 + sw, 17, -17 + sw, 22); g.quadraticCurveTo(-19.5 + sw, 16, -18, 11.6); g.closePath(); g.fill();
  g.restore();
  g.fillStyle = '#05040e'; g.beginPath(); g.ellipse(-6.8, 0.2, 2.9, 9.4, 0, 0, PI * 2); g.fill();      // 소매 안의 어둠
  g.strokeStyle = '#5a5088'; g.lineWidth = 1; g.beginPath(); g.ellipse(-6.8, 0.2, 2.9, 9.4, 0, -PI / 2, PI / 2); g.stroke();
  if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= lit; g.strokeStyle = PP.b; g.lineWidth = 1.5; g.beginPath(); g.ellipse(-6.8, 0.2, 2.9, 9.4, 0, -PI / 2, PI / 2); g.stroke(); g.lineWidth = 0.9; g.beginPath(); g.moveTo(-6.4, 9.6); g.quadraticCurveTo(-8 + sw * 0.5, 18, -13 + sw, 25.5); g.stroke(); g.restore(); }
  lim(g, PP.ink, '#8a8296', [[-7.5, 0.6], [-3, 0.4], [0, 0.2]], 1.9); bf(g, '#b8b0b4', [[-7, -0.2], [-3, -0.4], [0, -0.4]], 0.8);      // 가는 손목
  for (i = 4; i >= 0; i--) { var ty = (i - 2) * 4.7 + 0.8, tx = 10 - Math.abs(i - 2) * 1.7, by = (i - 2) * 1.5, P = [[1.2, by], [4.4, by + (i - 2) * 1.5 - 1], [7.4, ty - 0.9], [tx, ty]];      // 마디가 꺾인 가는 손가락
    lim(g, PP.ink, '#8a8296', P, 1.05); bf(g, PP.skin, [[1.2, by - 0.3], [4.4, by + (i - 2) * 1.5 - 1.3], [7.4, ty - 1.2], [tx, ty - 0.2]], 0.55); disc(g, '#ece6dc', 4.4, by + (i - 2) * 1.5 - 1.3, 0.75); disc(g, '#ece6dc', 7.4, ty - 1.2, 0.6); }
  dk(g, PP.ink, '#8a8296', 0.6, 0.2, 2.9, 3.9, 1.3); disc(g, PP.skin, 0.9, -0.5, 2.1, 2.7); disc(g, '#ece6dc', 1.3, -1.4, 1, 1.1);
  if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= lit * 0.55; g.strokeStyle = PP.b; g.lineWidth = 0.8; g.beginPath(); g.ellipse(0.6, 0.2, 3.3, 4.3, 0, -1.2, 1.2); g.stroke(); g.restore(); }
  g.restore();
}
kind('pp_hands', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 어둠 속에서 뻗어 나온 주름진 두 손 (몸은 그리지 않는다). 번개는 pp_volt 가 그린다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 7), hands = p.big ? 2 : 1, h, sh = V.calmN ? 0 : sin(el * 40) * 0.8, rch = G.back(u01(el * 3.4)), lit = sg(el, 0.2, 0.34), sw = V.calmN ? 0 : sin(el * 7) * 1.4;
  g.save(); g.globalAlpha *= a;
  for (h = hands - 1; h >= 0; h--) c2ppHand(g, G, x + p.s * (21 - 12 * (1 - rch)), y - 26 + h * 19 + sh * (h ? -1 : 1), p.s, lit * (V.calmN ? 0.8 : 0.6 + 0.4 * sin(el * 31 + h)), sw * (h ? -1 : 1));
  g.restore();
} });
kind('pp_volt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 열 손가락에서 나무뿌리처럼 뻗는 번개. 하나를 감아 들고, 박자마다 번쩍인다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 7), on = sg(el, 0.26, p.t0), q = U.follow(V, p), lift = X.ease(sg(el, p.t0, p.t0 + 0.4)) * 6 * (1 - sg(f, 0.88, 1)), sky = p.sky && el > p.sky, hands = p.big ? 2 : 1, h, i, sh = V.calmN ? 0 : sin(el * 40) * 0.8, sd = V.calmN ? 3 : Math.floor(el * 20), cy = q[1] - 6 - lift, top = max(y - 96, V.cam.y + 58 / (V.k || 2) + 6);
  g.save(); g.globalAlpha *= a;
  G.soft(g, q[0], q[1] + 8, 52 * G.out(el * 3), PP.k, 0.85, 0.6); G.soft(g, q[0], q[1] + 8, 36 * G.out(el * 3), PP.k, 0.8, 0.6); G.ring(g, q[0], q[1] + 8, 34 * (1.4 - 0.4 * G.out(el * 2.5)), PP.v, 0.45, { w: 1.1 });      // 발밑이 먼저 어두워진다
  for (h = 0; h < hands; h++) { var hx = x + p.s * 21, hy = y - 26 + h * 19 + sh * (h ? -1 : 1); G.glow(g, hx + p.s * 12, hy, 13, PP.b, 0.4 * on);
    for (i = 0; i < 5; i++) { var tp = c2ppTip(hx, hy, p.s, i), fx = tp[0], fy = tp[1]; if (on <= i / 5) continue; G.glow(g, fx, fy, 2.6, PP.lit, 0.9);
      if (el > p.t0 * 0.8 && (sky ? i % 2 === 0 : i === 2 || (!p.big && i === 0))) G.bolt(g, fx, fy, sky ? x + p.s * (26 + (i - 2) * 13 + h * 6) : q[0] - p.s * 7, sky ? top : cy - 2 + (i - 2) * 2 + h * 5, (i + h) % 4 ? PP.b : PP.v, 0.9, sd + i * 3 + h * 7, { jit: 8, segs: 9, w: 1.3, fork: V.lite ? 1 : 2 });
      else G.bolt(g, fx, fy, fx + p.s * 13, fy + (i - 2) * 5, PP.b, 0.9, sd + i, { jit: 3, segs: 3, w: 0.8, fork: 0 }); } }
  if (el > p.t0) { G.glow(g, q[0], cy, 17, PP.b, 0.22);
    for (i = 0; i < (V.lite ? 2 : 3); i++) { var b = i * 2.1 + el * 3; G.bolt(g, q[0] + cos(b) * 11, cy + sin(b) * 12, q[0] + cos(b + 1.1) * 15, cy + sin(b + 1.1) * 16, i % 2 ? PP.v : PP.b, 0.8, sd + i, { jit: 3, segs: 4, w: 0.8, fork: 0 }); }
    p.ts.forEach(function (T, j) { var z = (el - T) / 0.22; if (z < 0 || z >= 1) return; G.ring(g, q[0], cy, 8 + 16 * G.out(z), j % 2 ? PP.v : PP.b, (1 - z) * 0.9, { w: 1.8, sq: 1 }); if (z < 0.4) G.flare(g, q[0], cy, 9, PP.b, 1 - z / 0.4, j); if (!V.lite) G.sparks(g, q[0], cy, z, j + 5, PP.lit, { n: 6, r: 22, up: 0.4, len: 6 }); }); }
  g.restore();
} });
kind('pp_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 솟은 번개가 먹구름이 되고, 굵은 줄기가 비처럼 차례로 내리꽂힌다
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 5), i, n = Math.floor(p.dur / 0.12), H = p.H = p.H || max(34, min(66, q[1] - V.cam.y - 58 / (V.k || 2) - 12)), sd = V.calmN ? 3 : Math.floor(el * 22), cyy = q[1] - H, fl = V.calmN ? 0.5 : hs(sd, 4);
  g.save(); g.globalAlpha *= a;
  for (i = -3; i <= 3; i++) { G.soft(g, q[0] + i * 17, cyy + Math.abs(i) * 3 + 3, 34 - Math.abs(i) * 3, '#0c0a1c', 1, 0.62); G.soft(g, q[0] + i * 17, cyy + Math.abs(i) * 3 + 3, 24 - Math.abs(i) * 2, '#0c0a1c', 1, 0.7); }
  for (i = -3; i <= 3; i++) G.soft(g, q[0] + i * 16 + 3, cyy + Math.abs(i) * 3 - 3, 20 - Math.abs(i) * 1.6, '#4a4678', 1, 0.7);
  for (i = -2; i <= 2; i++) G.soft(g, q[0] + i * 18 - 2, cyy + Math.abs(i) * 3 - 8, 9, '#8a86b8', 0.7, 0.6);
  G.glow(g, q[0] + (fl - 0.5) * 60, cyy, 26, PP.b, 0.35 + 0.5 * fl);      // 구름 속이 번쩍인다
  for (i = 0; i < n; i++) { var z = (el - 0.16 - i * 0.12) / 0.22; if (z < 0 || z > 1) continue; var X1 = q[0] + (i % 3 ? (hs(i, 3) - 0.5) * 60 : 0), Y1 = q[1] + (i % 3 ? (hs(i, 5) - 0.3) * 32 : 0) + 6;
    G.bolt(g, X1 + (hs(i, 7) - 0.5) * 20, cyy + 6, X1, Y1, i % 2 ? PP.b : PP.v, (1 - z) * (i % 3 ? 0.6 : 0.8), i + (z < 0.5 ? sd : 0), { jit: 8, segs: 7, w: i % 3 ? 0.9 : 1.7, fork: i % 3 ? 0 : 1 });
    G.ring(g, X1, Y1, 4 + z * 15, PP.v, (1 - z) * 0.9, { w: 1.2 }); G.glow(g, X1, Y1 - 2, 6, PP.b, (1 - z) * 0.6); }
  g.restore();
} });
kind('pp_fork', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var x1 = p.x1 * 16 + 8, y1 = p.y1 * 16 + 2, sd = V.calmN ? 3 : Math.floor(f * p.dur * 22); G.bolt(g, x, y - 6 - (p.sky || 0), x1, y1, PP.b, 1 - f, p.sd + sd, { jit: 8, segs: 8, w: 1.3 * (1 - f) + 0.5, fork: 1 }); G.ring(g, x1, y1 + 2, 4 + 12 * f, PP.v, 1 - f, { w: 1.2 }); if (!V.lite) G.sparks(g, x1, y1 - 4, f, p.sd + 3, PP.lit, { n: 5, r: 18, len: 5 }); } });
kind('pp_strike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 굵은 줄기가 화면 위 끝에서 내리꽂히고 (각성은 세 줄기), 번개가 땅을 타고 화면 끝까지 달린다
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, big = p.big, X1 = q[0], Y1 = q[1] + 2, top = V.cam.y - 12, a = 1 - u01((el - 0.16) / (p.dur - 0.16)), sd = V.calmN ? 3 : Math.floor(el * 24), fl = V.calmN ? 1 : 0.7 + 0.3 * (sd % 2), h = u01(el / 0.7), i, j, x0 = X1 + (big ? 12 : -p.s * 16), far = c3far(V), dn = G.out(el / 0.07), ye = top + (Y1 - 4 - top) * dn, xe = x0 + (X1 - x0) * dn;
  G.pillar(g, X1, Y1 + 6, (big ? 17 : 12) * (0.4 + 0.6 * a), Y1 - top, PP.b, a * 0.4 * fl); G.pillar(g, X1, Y1 + 6, (big ? 7 : 5) * a, Y1 - top, PP.lit, a * 0.5 * fl);
  G.bolt(g, x0, top, xe, ye, PP.v, a * 0.5 * fl, sd, { jit: big ? 11 : 9, segs: 11, w: (big ? 8 : 6.4) * (0.5 + 0.5 * a), fork: 0 });      // 보랏빛 번짐
  G.bolt(g, x0, top, xe, ye, PP.b, a * fl, sd, { jit: big ? 11 : 9, segs: 11, w: (big ? 4.4 : 3.6) * (0.5 + 0.5 * a), fork: V.lite ? 1 : 3 });
  if (big && !V.lite) for (i = -1; i <= 1; i += 2) G.bolt(g, x0 + i * 30, top, X1 + i * 5, ye, PP.v, a * 0.7 * fl, sd + 5 + i, { jit: 10, segs: 10, w: 2.2, fork: 1 });
  if (h < 1) { var run = G.out(h), n = V.lite ? 5 : (big ? 10 : 8), fa = (1 - h) * (1 - h * h);
    G.glow(g, X1, Y1 - 6, 10, PP.b, (1 - h) * 0.5); if (h < 0.15) G.flare(g, X1, Y1 - 6, 10, PP.lit, 1 - h / 0.15, 0.3);
    G.ring(g, X1, Y1 + 4, 12 + far * G.out(h), PP.v, fa, { w: 3.4 * (1 - h) + 0.6 });
    for (i = 0; i < n; i++) { var fb = i * PI * 2 / n + 0.3 + (hs(i, 5) - 0.5) * 0.3, fr = 14 + far * (0.8 + 0.3 * hs(i, 9)) * run, pr = [[X1 + cos(fb) * 8, Y1 + 4 + sin(fb) * 5]], m = 7;      // 땅을 타는 번개: 가지마다 제 길로 꺾이며 화면 끝까지
      for (j = 1; j <= m; j++) { var rr = fr * j / m, wob = (hs(i * 7 + j, 3 + (j > m * run - 1 ? sd : 0)) - 0.5) * 0.34; pr.push([X1 + cos(fb + wob) * rr, Y1 + 4 + sin(fb + wob) * rr * 0.6]); }
      g.save(); g.globalCompositeOperation = 'lighter'; volt(g, pr, 2.2 * (1 - h) + 0.5, W, i % 2 ? PP.b : PP.v, fa * g.globalAlpha); g.restore();
      if (!V.lite && i % 2 === 0) { var k2 = 3 + i % 3, bb = fb + (i % 4 ? 0.7 : -0.7); G.bolt(g, pr[k2][0], pr[k2][1], pr[k2][0] + cos(bb) * fr * 0.28, pr[k2][1] + sin(bb) * fr * 0.17, PP.b, fa * 0.8, sd + i, { jit: 4, segs: 4, w: 1, fork: 0 }); }
      G.glow(g, pr[m][0], pr[m][1], 5, PP.lit, fa); }
    if (!V.lite) { G.sparks(g, X1, Y1 - 4, h, 6, PP.lit, { n: 14, r: big ? 54 : 44, up: 0.7, len: 9 }); G.debris(g, X1, Y1 + 4, h, 8, '#4a4670', { n: 8, r: big ? 42 : 32, h: 24, s: 2.6 }); } }
} });
kind('pp_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 거미줄 같은 탄 자국. 틈에서 푸른빛이 새다 식고, 남은 전기가 이따금 튄다
  var G = K.G; if (!G) return; var el = f * p.dur, i, j, a = 1 - u01((el - p.dur + 1.2) / 1.2), o = G.out(el / 0.3), hot = 1 - u01(el / 1.6), R = p.r, sd = V.calmN ? 3 : Math.floor(el * 12), q = u01(el / (p.dur - 0.2));
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 5, R * 2.4, PP.k, 1, 0.6); G.soft(g, x, y + 5, R * 1.7, PP.k, 1, 0.6);
  for (i = 0; i < 9; i++) { var b = i * 0.7, P = [[x, y + 5]]; for (j = 1; j <= 5; j++) P.push([x + cos(b + (hs(i * 5 + j, 3) - 0.5) * 0.6) * R * j / 5 * o, y + 5 + sin(b + (hs(i * 5 + j, 3) - 0.5) * 0.6) * R * 0.58 * j / 5 * o]); bf(g, '#05040c', P, function (v) { return 2.6 * (1 - v); }); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * 0.35; bf(g, PP.b, P, function (v) { return 4.4 * (1 - v); }); g.globalAlpha *= 2.6; bf(g, PP.b, P, function (v) { return 1.3 * (1 - v); }); bf(g, W, P, function (v) { return 0.5 * (1 - v); }); g.restore(); } }
  if (hot > 0) { G.pool(g, x, y + 2, R * 0.9, PP.b, 0.6 * hot); G.embers(g, x, y + 5, R * 1.5, 38, G.t(V, time) * 1.4, 4, PP.lit, V.lite ? 4 : 9, hot);
    for (i = 0; i < (V.lite ? 1 : 3); i++) { if (hs(i, sd + 9) > 0.55) continue; var z = hs(i, sd) * PI * 2, r = R * (0.3 + 0.5 * hs(i, sd + 1)); G.bolt(g, x + cos(z) * r, y + 5 + sin(z) * r * 0.58, x + cos(z + 0.9) * r * 1.1, y + 5 + sin(z + 0.9) * r * 0.6, i ? PP.b : PP.v, 0.85 * hot, sd + i, { jit: 3, segs: 4, w: 0.9, fork: 1 }); } }
  G.puff(g, x, y, q, 9, '#b8b4dc', 0.7, { n: 8, r: R * 1.1, s: 11, rise: 18 });
  g.restore();
} });
// 먹구름 천장 (한 번 구워 둔다): 겹겹이 뭉친 검보랏빛 구름, 아래쪽은 푸른빛이 비친다
function ppSky() { return b0.bake('ppSky', 640, 190, function (q) { var i, L = []; for (i = 0; i < 90; i++) L.push([640 * hs(i, 3), 8 + 120 * Math.pow(hs(i, 5), 1.3), 24 + 30 * hs(i, 7)]); L.sort(function (A, B) { return B[1] - A[1]; }).forEach(function (o, j) { var gr = q.createRadialGradient(o[0] - o[2] * 0.2, o[1] + o[2] * 0.25, o[2] * 0.1, o[0], o[1], o[2]), d = o[1] / 130; gr.addColorStop(0, d > 0.55 ? '#5c5ca8' : d > 0.3 ? '#343060' : '#1c1838'); gr.addColorStop(0.6, d > 0.5 ? '#2c2858e0' : '#181430e8'); gr.addColorStop(1, '#0c0a1c00'); q.fillStyle = gr; q.beginPath(); q.arc(o[0], o[1], o[2], 0, PI * 2); q.fill(); }); q.globalCompositeOperation = 'destination-in'; var g2 = q.createLinearGradient(0, 90, 0, 188); g2.addColorStop(0, '#000'); g2.addColorStop(1, '#0000'); q.fillStyle = g2; q.fillRect(0, 0, 640, 190); }); }
// 끝내기: 하늘이 통째로 먹구름이 되고, 번개가 쉬지 않고 쏟아져 땅 여기저기를 때린다. 땅에는 번개 그물이 지글거리며 기어 다닌다
kind('a2pp_storm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = ppSky(); if (!G || !im) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.25) * (1 - u01((el - p.dur + 0.9) / 0.9)), t = V.calmN ? 0 : el, i, tk = Math.floor(el * 11), sd = V.calmN ? 3 : Math.floor(el * 22), y0 = S.top - 24, n = p.big ? 3 : 2, H = 122; g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true; g.fillStyle = '#0c0a1c'; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, y0 - S.y + 30);
  for (i = 0; i < 2; i++) { var off = ((t * (i ? 9 : -6)) % 60); g.globalAlpha = a * (i ? 0.85 : 1); g.drawImage(im, S.x - 90 + off - i * 40, y0 - i * 12, S.w + 180, H); } g.globalAlpha = a; for (i = 0; i < 4; i++) if (hs(i, tk) > 0.5) G.glow(g, S.x + S.w * hs(i, tk + 3), y0 + 40 + 30 * hs(i, tk + 5), 50, i % 2 ? PP.v : PP.b, 0.9, 0.7);
  if (el < p.dur - 0.7) for (i = 0; i < n + 2; i++) { var T = 0.1 + i * 0.13, ph = (el - T) / 0.26, k = Math.floor(ph), z = ph - k; if (ph < 0) continue; var bx = x + (hs(k * 5 + i, 7) - 0.5) * 168, by = y + 8 + (hs(k * 5 + i, 9) - 0.5) * 92, sx = bx + (hs(k, i + 2) - 0.5) * 56, al = z < 0.55 ? 1 : (1 - z) / 0.45, c = (k + i) % 3 ? PP.b : PP.v; G.bolt(g, sx, y0 + 62, bx, by, c, al, k * 7 + i + (z < 0.3 ? sd % 3 : 0), { jit: 12, segs: 9, w: 2.3 * (1 - z * 0.6), fork: V.lite ? 1 : 3 }); G.glow(g, bx, by - 3, 22, c, al * 0.9); G.glow(g, bx, by - 3, 9, W, al); G.ring(g, bx, by, 4 + 26 * z, PP.lit, (1 - z) * 0.9, { w: 1.8, sq: 0.6 }); if (!V.lite) G.sparks(g, bx, by - 4, z, k + i, PP.lit, { n: 6, r: 24, up: 0.9, len: 7 }); } g.restore();
} });
kind('a2pp_web', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01((el - 1.6) / 2.2), R = p.R * G.out(el / 0.35), i, j, sd = V.calmN ? 3 : Math.floor(el * 13); y += 6; g.save(); g.globalAlpha = a * 0.62; g.fillStyle = '#06041a'; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, R * 1.9, PP.k, 1, 0.6); G.glow(g, x, y, R * 1.1, PP.v, 0.2 + 0.4 * hot, 0.56);
  for (i = 0; i < (V.lite ? 6 : 11); i++) { var b = i * 0.571 + 0.2, px = x, py = y; for (j = 1; j <= 4; j++) { var r = R * j / 4, w = (hs(i * 5 + j, 3 + (hs(i, sd) > 0.6 ? sd : 0)) - 0.5) * 0.42, nx = x + cos(b + w) * r, ny = y + sin(b + w) * r * 0.58; bf(g, '#03020c', [[px, py], [nx, ny]], 2.6 - j * 0.45); G.bolt(g, px, py, nx, ny, (i + j) % 3 ? PP.b : PP.v, (0.3 + 0.7 * hot) * (hs(i + j, sd) > 0.25 ? 1 : 0.35), i * 7 + j + sd, { jit: 3.4, segs: 4, w: 1.4 - j * 0.22, fork: j > 1 && !V.lite && hot > 0.3 ? 1 : 0 }); px = nx; py = ny; } } G.embers(g, x, y + 8, R * 1.8, 60, G.t(V, time) * 1.2, 5, PP.lit, V.lite ? 5 : 14, 0.3 + 0.7 * hot); g.restore();
} });
function ppCloud(k) { return b0.bake('ppCloud' + k, 160, 110, function (q) {      // 몽실한 먹구름 한 덩이 (원점 80, 55). k 1 은 속에서 번개가 켜진 것
  q.translate(80, 55); var C = [[-44, 10, 22], [-22, -10, 28], [10, -16, 31], [40, 0, 25], [14, 14, 28], [-20, 16, 25]]; C.forEach(function (o) { var gr = q.createRadialGradient(o[0], o[1], o[2] * 0.3, o[0], o[1], o[2] * 1.3); gr.addColorStop(0, '#140c28'); gr.addColorStop(0.7, '#140c28d0'); gr.addColorStop(1, '#140c2800'); q.fillStyle = gr; q.fillRect(-80, -55, 160, 110); }); C.forEach(function (o) { var gr = q.createRadialGradient(o[0] - 5, o[1] - 9, 1, o[0], o[1] - 3, o[2]); gr.addColorStop(0, k ? '#f0e8ff' : '#7464a4'); gr.addColorStop(0.5, k ? '#8070e0c0' : '#40306cb0'); gr.addColorStop(1, '#2c204800'); q.fillStyle = gr; q.fillRect(-80, -55, 160, 110); }); }); }
function ppObel(k) { return b0.bake('ppObel' + k, 90, 210, function (q) {      // 검은 돌기둥 (원점 45, 198): 세 면, 안에서 새는 푸른 금
  q.translate(45, 198); q.lineJoin = 'round'; function F(P, c) { q.beginPath(); P.forEach(function (o, n) { q[n ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.fillStyle = c; q.fill(); } F([[-33, 5], [-24, -158], [-3, -192], [22, -152], [33, 5]], '#05030a'); F([[-27, 0], [-19, -154], [-3, -182], [-5, 0]], '#4c4468'); F([[-5, 0], [-3, -182], [17, -150], [27, 0]], '#1c162c'); F([[-27, 0], [-19, -154], [-3, -182], [-8, -152], [-15, 0]], '#8478a8'); [['#3048c8', 7], ['#90b8ff', 3.4], ['#ffffff', 1.3]].forEach(function (m) { q.strokeStyle = m[0]; q.lineWidth = m[1]; q.beginPath(); var C = k ? [[4, -148], [-4, -118], [9, -94], [0, -66], [11, -38], [3, -14]] : [[2, -156], [10, -126], [-1, -102], [8, -72], [-3, -44], [7, -12]]; C.forEach(function (o, n) { q[n ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.stroke(); }); }); }
// 끝내기: 검은 돌기둥들이 둘레에 솟고, 번개가 기둥에서 기둥으로 돌아가며 감옥을 짠다. 각성은 먹구름이 소용돌이치며 그 속에서 번개 눈이 뜨고, 눈이 푸른 빛줄기를 내리꽂는다
kind('a2pp_cage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - G.io((t - p.dur + 1.2) / 1.2)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; var n = V.lite ? 6 : 9, I = b0.ring(x, y, n, 86, 52, 0.18).map(function (o) { var dx = o[0] - x; return p.big && o[1] < y - 24 && Math.abs(dx) < 70 ? [x + (dx < 0 ? -70 : 70), o[1], o[2]] : o; }), N = I.slice().sort(function (A, B) { return A[2] - B[2]; }), sd = V.calmN ? 1 : Math.floor(t * 13), on = u01((t - 0.7) / 0.3), S = b0.scr(V); g.save(); g.globalAlpha *= al; G.soft(g, x, y, 118, '#080414', 0.7, 0.6); G.glow(g, x, y, 92, '#5868ff', 0.4 * on, 0.6);
  if (p.big) { var u5 = G.out((t - 0.1) / 0.7), R = 24 * u5, my = S.top + 52, op = G.back((t - 0.6) / 0.35) * (V.calmN ? 1 : 1 - 0.9 * Math.pow(max(0, sin(t * 1.9 + 1.2)), 30)); if (u5 > 0) { G.glow(g, x, my, 84 * u5, '#7858ff', 0.75, 0.5); for (i = 0; i < (V.lite ? 9 : 16); i++) { var ca = i * 2.4 + tm * (1.5 - (i % 3) * 0.35), cr = (38 + 34 * hs(i, 3)) * (1.5 - 0.5 * u5), cs = (0.4 + 0.24 * hs(i, 4)) * u5; b0.stamp(g, ppCloud(hs(i, sd) > 0.85 ? 1 : 0), x + cos(ca) * cr, my + sin(ca) * cr * 0.42, 80, 55, 0, (i % 2 ? cs : -cs), cs); } if (op > 0) { g.save(); g.translate(x, my); var ew = 33, eh = 15 * max(0.05, op); g.beginPath(); g.moveTo(-ew, 2); g.quadraticCurveTo(0, -eh * 1.7, ew, 2); g.quadraticCurveTo(0, eh * 1.5, -ew, 2); g.closePath(); g.fillStyle = '#e8e0ff'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#0a0614'; g.stroke(); g.clip(); var gr = g.createRadialGradient(0, 0, 1, 0, 0, 13); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#a8b8ff'); gr.addColorStop(0.8, '#5038d8'); gr.addColorStop(1, '#180c48'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 13, 0, PI * 2); g.fill(); g.fillStyle = '#0a0614'; g.beginPath(); g.ellipse(0, 0, 2.6, 11, 0, 0, PI * 2); g.fill(); g.restore(); G.glow(g, x, my, 44, '#90a0ff', 0.4 * op); for (i = 0; i < 4; i++) { var ba = hs(i, sd) * PI * 2; G.bolt(g, x + cos(ba) * 30, my + sin(ba) * 12, x + cos(ba) * 78, my + sin(ba) * 34, '#c0b0ff', 0.8, i + sd, { jit: 6, segs: 6, w: 1.3 }); } } var fire = t > 1.35 ? 1 - 0.75 * u01((t - 1.7) / 1.6) : 0; if (t > 1 && t < 1.4) G.glow(g, x, my + R * 0.4, 30 * (t - 1) / 0.4, '#80c0ff', 1); if (fire > 0) { G.beam(g, x, my + R * 0.8, x, y, 11 * fire, '#70a0ff', fire, tm); G.flare(g, x, y - 2, 74 * fire, '#ffffff', fire, 0.2); G.ring(g, x, y, 16 + 96 * G.out((t - 1.35) / 0.6), '#c8d8ff', 1 - u01((t - 1.35) / 0.6), { w: 5, sq: 0.6 }); } } }
  I.forEach(function (o) { var T = 0.05 + o[2] * 0.06, u = G.back((t - T) / 0.28), z = (o[1] < y ? 0.34 : 0.25) * (0.9 + 0.25 * hs(o[2], 3)); if (t < T) return; G.shadow(g, o[0], o[1] + 2, 16, 0.55); g.save(); g.beginPath(); g.rect(o[0] - 24, o[1] - 90, 48, 94); g.clip(); b0.stamp(g, ppObel(o[2] % 2), o[0], o[1] + 3 + 200 * z * (1 - min(1.04, u)), 45, 198, 0, z); g.restore(); if (t - T < 0.5) G.dust(g, o[0], o[1] + 4, (t - T) * 2, o[2], 0.7); if (on > 0) { G.glow(g, o[0], o[1] - 186 * z, 13 + 7 * hs(o[2], sd), '#90b0ff', on); G.flare(g, o[0], o[1] - 186 * z, 14 * hs(o[2], sd + 3) + 5, '#ffffff', on, tm * 5); } });
  if (on > 0) for (i = 0; i < n; i++) { var A = N[i], B = N[(i + 1) % n], zA = (A[1] < y ? 0.34 : 0.25) * (0.9 + 0.25 * hs(A[2], 3)), zB = (B[1] < y ? 0.34 : 0.25) * (0.9 + 0.25 * hs(B[2], 3)); G.bolt(g, A[0], A[1] - 186 * zA, B[0], B[1] - 186 * zB, i % 2 ? '#a0b8ff' : '#c8a8ff', on * 0.95, i + sd, { jit: 7, segs: 8, w: 1.7, fork: V.lite ? 0 : 1 }); if (hs(i, sd) > 0.68) { var ex = x + (hs(i, sd + 1) - 0.5) * 90, ey = y + (hs(i, sd + 2) - 0.5) * 50; G.bolt(g, A[0], A[1] - 186 * zA, ex, ey, '#d0d8ff', on, i + sd + 5, { jit: 9, segs: 9, w: 1.5, fork: 1 }); G.flare(g, ex, ey, 18, '#ffffff', on, i); } } g.restore(); g.globalAlpha = 1;
} });
two('palpatine', function (id, big, B) { var e = B[B.length - 1]; reg(id, big, { motion: big ? '두 손으로 번개를 퍼부어 비처럼 떨구기' : '열 손가락으로 번개 뿜기',
  cast: function (c) { con(c); var q = marks(c)[0] || [c.cx, c.cy, null]; c.pp = []; c.dim(e + (big ? 0.8 : 0.15)).castPose(PP.b).sfx('curse'); K.G.buzz(c, 20); c.at(0.28, function (c2) { if (!c.ppCut) c2.sfx('zap'); });
    c3keep(c, 'pp', c.fx('pp_hands', { x: c.o[0], y: c.o[1], s: c.s0, big: big, dur: e + 0.3 }));
    c3keep(c, 'pp', c.fx('pp_volt', { x: c.o[0], y: c.o[1], s: c.s0, tid: q[2], lx: q[0], ly: q[1], big: big, sky: big ? B[2] - 0.05 : 0, t0: B[0], ts: B.slice(0, B.length - 1), dur: e + 0.3 }));
    c3keep(c, 'pp', c.fx('c3_glyph', { x: q[0], y: q[1], txt: big ? '더더더' : '지직', T: big ? [B[0], B[3], B[5]] : [B[0], B[3]], cols: [PP.b, PP.v], sz: 12, gap: 15, last: 1.6, up: -36, dk: PP.k, dur: e + 1.3 }));
    if (big) c.at(B[2], function (c2) { if (c.ppCut) return; c2.sfx('thunder'); c3keep(c, 'pp', c2.fx('pp_rain', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: e - B[2] + 0.35 })); }); },
  cancel: c3cut('pp'),
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null], G = K.G;
    if (L) c.at(big ? 0.1 : 0.3, function (c2) { if (c.ppCut) return; c2.boom('quakeHit').sfx('dark').shake(0.3); c3keep(c, 'pp', c2.fx('a2pp_cage', { B: (big ? 1.6 : 1.1), x: q[0], y: q[1], big: big, dur: big ? 5 : 4.4 })); G.buzz(c2, [40, 30, 20, 30, 20, 30, 20]); [0.75, 1.3, 1.9].forEach(function (d) { c2.at(b0.unw(d, (big ? 1.6 : 1.1)), function (c3) { if (!c.ppCut) { c3.sfx('zap').shake(0.12); G.buzz(c3, 20); } }); }); if (big) c2.at(b0.unw(1.35, (big ? 1.6 : 1.1)), function (c3) { if (!c.ppCut) { c3.boom('thunderBig').shake(0.5); G.buzz(c3, 110); } }); }); if (L) { c3keep(c, 'pp', c.fx('a2pp_web', { lo: !big, x: q[0], y: q[1], R: big ? 94 : 80, dur: 4.5 })); c3keep(c, 'pp', c.fx('a2pp_storm', { lo: !big, x: q[0], y: q[1], big: big, dur: 1.2 })); [0.4, 0.8, 1.2, 1.6].forEach(function (t, j2) { c.at(t, function (c2) { if (c.ppCut) return; c2.sfx(j2 % 2 ? 'zap' : 'thunder').shake(0.17).flash(PP.lit, 0.03); G.buzz(c2, 20); }); }); c3keep(c, 'pp', c.fx('pp_burn', { x: q[0], y: q[1], r: big ? 46 : 34, dur: 2.6 })); c3keep(c, 'pp', c.fx('pp_strike', { x: c.o[0], y: c.o[1], s: c.s0, tid: q[2], lx: q[0], ly: q[1], big: big, dur: big ? 0.95 : 0.85 })); }
    c.sfx('zap').shake(L ? (big ? 0.42 : 0.3) : 0.12).stop(L ? 0.07 : 0.02).light(q[0], q[1], 34, PP.b, 0.7, 0.25); bits(c, q[0], q[1], [PP.lit, PP.b], 3); G.buzz(c, 20);
    if (i === B.length - 2) c.at(0.08, function (c2) { if (!c.ppCut) { c2.sfx('charge'); G.buzz(c2, [10, 50, 10, 50, 10]); } });
    if (!L) return;
    c.boom('thunderBig'); c3fin(c, 'pp', PP.b); [0.12, 0.26].forEach(function (t) { c.at(t, function (c2) { if (!c.ppCut) c2.flash(PP.lit, 0.05).sfx('zap'); }); }); },
  chain: function (c, a, b, n) { c.fx('pp_fork', { x: big ? b[0] + 0.4 : a[0], y: big ? b[1] - 5 : a[1], x1: b[0], y1: b[1], sd: n + 2, dur: 0.5 }); } }); });

// ───────── 버키 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 쇠팔은 판마다 어두운 면 · 쇠빛 · 밝은 면 세 겹이고, 감기는 동안 빛 한 줄이 팔을 훑는다. 잠기는 판마다 붉은 불이 번쩍 켜지고, 다 감기면 숨을 죽였다가 나간다.
//   주먹 앞으로 충격의 고리가 화면 끝까지 밀려가고, 땅은 곧게 갈라져 찬 빛이 샌다. 각성의 눈밭은 가장자리가 풀리고, 눈송이는 주먹 바람에 쓸려 간다
var BK = { ink: '#141a28', st: '#c0ccdc', lit: '#f4f8ff', d: '#58647c', r: '#ff4840', snow: '#ffffff', sl: '#28304c', dd: '#3a4660', ice: '#cfe4ff', k: '#0a0e18' };
function bkArm(g, G, pr, glint) { var n = 7, i;
  pk(g, BK.ink, BK.sl, [[-52, -15], [-39, -14], [-39, 14], [-54, 17]], 2.8); poly(g, '#3c4868', [[-51, -13], [-40, -12.4], [-40, -4], [-52, -4]]);
  for (i = n - 1; i >= 0; i--) { var X1 = -38 + (n - 1 - i) * 7.4, u = sg(pr, i / n, i / n + 0.1), gap = (1 - X.ease(u)) * 3.4, w = 13 - (n - 1 - i) * 0.7;
    pk(g, BK.ink, BK.st, [[X1, -w - gap], [X1 + 6.8, -w + 1 - gap], [X1 + 6.8, -1], [X1, -1]], 1.8); pk(g, BK.ink, BK.d, [[X1, 1], [X1 + 6.8, 1], [X1 + 6.8, w - 1 + gap], [X1, w + gap]], 1.8);
    poly(g, BK.lit, [[X1 + 1, -w + 2 - gap], [X1 + 5.6, -w + 3 - gap], [X1 + 5.6, -w + 5.4 - gap], [X1 + 1, -w + 5.4 - gap]]); poly(g, '#98a8c0', [[X1 + 1, -5], [X1 + 5.8, -5], [X1 + 5.8, -2], [X1 + 1, -2]]); poly(g, BK.dd, [[X1 + 1, w - 4.4 + gap], [X1 + 5.8, w - 5 + gap], [X1 + 5.8, w - 2.4 + gap], [X1 + 1, w - 1.6 + gap]]);
    if (u >= 1) { G.glow(g, X1 + 3.4, 0, 7, BK.r, 0.95); disc(g, BK.r, X1 + 3.4, 0, 2.4); disc(g, W, X1 + 3, -0.6, 1); } else disc(g, BK.sl, X1 + 3.4, 0, 1.6); }
  pk(g, BK.ink, BK.st, [[13, -9], [20, -13], [33, -12], [38, -6], [38, 7], [32, 13], [19, 12], [13, 8]], 2.8); poly(g, BK.d, [[14, 2], [37, 2], [37, 6.4], [31.4, 11.6], [19.4, 10.6], [14, 7.4]]); poly(g, BK.dd, [[19.6, 8], [31, 9], [31, 11.4], [19.6, 10.4]]);
  g.strokeStyle = BK.ink; g.lineWidth = 1.7; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(27, -6 + i * 6); g.lineTo(37.4, -5.4 + i * 5.4); } g.stroke(); poly(g, BK.lit, [[20, -11], [31.6, -10], [31.6, -6.6], [20, -7.6]]); poly(g, W, [[33, -10], [36.4, -6], [36.4, -3], [33.6, -7]]); lim(g, BK.ink, BK.d, [[16, 6], [24, 8], [30, 5]], 2.8);
  if (glint > 0 && glint < 1) { var gx = -50 + glint * 92; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= sin(PI * glint) * 0.85; g.fillStyle = W; g.beginPath(); g.moveTo(gx, -13); g.lineTo(gx + 5, -13); g.lineTo(gx - 1, 13); g.lineTo(gx - 6, 13); g.fill(); g.restore(); G.glow(g, gx, -9, 9, W, sin(PI * glint) * 0.7); }      // 팔을 훑는 빛 한 줄
}
kind('bk_arm', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤로 당긴 쇠팔. 손목부터 어깨까지 판이 착착 잠기며 붉은 불이 켜진다. 다 잠기면 소리가 뚝 끊기고, 한 번 나간다
  var G = K.G; if (!G) return; var el = f * p.dur, n = 7, pr = sg(el, 0.1, p.go - 0.18), hit = sg(el, p.go - 0.06, p.go), re = sg(el, p.go + 0.12, p.dur), a = min(1, f * 8) * (1 - sg(re, 0.6, 1)), j = V.calmN ? 0 : sin(el * 70) * pr * 0.9 * (1 - hit), i, D = -20 * X.ease(sg(el, 0.05, p.go * 0.7)) * (1 - hit) + 36 * hit, hush = sg(el, p.go - 0.2, p.go - 0.06);
  g.save(); g.globalAlpha *= a;
  U.frame(g, x, y - 12, p.a, function () { if (cos(p.a) < 0) g.scale(1, -1);
    if (hit) { [-14, 14].forEach(function (q, k) { G.streak(g, -74 - k * 8, q, D - 30, q * 0.8, 1.3, BK.st, (1 - re) * 0.6); }); for (i = 1; i < 4; i++) { g.save(); g.globalAlpha *= (1 - re) * (0.3 - i * 0.07); g.translate(D - i * 13, 0); g.scale(p.sz, p.sz); bkArm(g, G, 1, 0); g.restore(); } }      // 잔상
    g.translate(D + j, 0); g.scale(p.sz, p.sz); bkArm(g, G, pr, hit ? 0 : (el * 1.5) % 1.25);
    for (i = n - 1; i >= 0; i--) { var X1 = -38 + (n - 1 - i) * 7.4, T = i / n + 0.1, z = (pr - T) / 0.1; if (z >= 0 && z < 1 && pr < 1) { G.flare(g, X1 + 3.4, 0, 13 * (1 - z) + 2, BK.r, 1 - z, 0.2); G.sparks(g, X1 + 3.4, -12, z, i + 3, BK.lit, { n: 3, r: 10, len: 3 }); } }
    if (pr >= 1 && !hit) { G.ring(g, 26, 0, 40 * (1 - hush) + 12, BK.r, 0.7 * hush, { w: 1.4, sq: 1 }); G.glow(g, 26, 0, 16, BK.r, 0.25 * hush); }      // 다 잠겼다: 소리가 뚝 끊긴다
    if (hit && re < 0.4) G.flare(g, 40, 0, 24 * (1 - re), W, 1 - re / 0.4, 0.2); });
  g.restore();
} });
kind('c2bk_vent', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 내지른 쇠팔이 그대로 멈춰 있고, 어깨부터 손목까지 판이 하나씩 풀리며 붉은 불이 꺼진다. 풀리는 판마다 흰 김이 칙 하고 솟는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el / 0.12) * min(1, (p.dur - el) / 0.35), pr = 1 - sg(el, 0.2, 0.95), n = 7, fl = cos(p.a) < 0 ? -1 : 1, D = 36 - 10 * X.ease(sg(el, 0.1, 1.2)), i;
  g.save(); g.globalAlpha *= a;
  U.frame(g, x, y - 12, p.a, function () { if (fl < 0) g.scale(1, -1); g.translate(D, 0); g.scale(p.sz, p.sz); bkArm(g, G, pr, 0); });
  for (i = 0; i < n; i++) { var ti = 0.2 + (1 - (i / n + 0.1)) * 0.75, age = el - ti; if (age <= 0 || age >= 0.75) continue; var z = age / 0.75, lx = D + (-38 + (n - 1 - i) * 7.4 + 3.4) * p.sz, ly = -13 * p.sz * fl, wx = x + cos(p.a) * lx - sin(p.a) * ly, wy = y - 12 + sin(p.a) * lx + cos(p.a) * ly;
    G.streak(g, wx, wy, wx + (i % 2 ? 2 : -2), wy - 24 * G.out(z * 3), 2.4 * (1 - z), BK.lit, 1 - z); G.soft(g, wx + sin(z * 6 + i) * 3, wy - 8 - z * 34, 6 + 11 * z, '#f4f8ff', min(1, 1.6 * (1 - z))); G.glow(g, wx + sin(z * 6 + i) * 3, wy - 8 - z * 34, 5 + 8 * z, '#dce8f8', 0.5 * (1 - z)); if (!V.lite) G.soft(g, wx - sin(z * 5 + i) * 4, wy - 4 - z * 22, 4 + 7 * z, '#c8d4e4', 0.6 * (1 - z)); if (z < 0.2) G.glow(g, wx, wy, 7, W, 1 - z * 5); }
  g.restore();
} });
kind('bk_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 짧은 주먹 하나: 충격의 고리가 겹겹이 화면 끝까지 밀려간다
  var G = K.G; if (!G) return; var o = G.out(f), i, R = p.r, far = V.W / (V.k || 2); y -= 6;
  U.frame(g, x, y, p.a, function () { for (i = 0; i < 5; i++) { var z = u01(f * 1.25 - i * 0.09); if (z <= 0 || z >= 1) continue; g.save(); g.translate(6 + G.out(z) * (30 + i * far * 0.22), 0); g.scale(0.36, 1); G.ring(g, 0, 0, 10 + G.out(z) * (26 + i * 20), i % 2 ? BK.st : W, (1 - z) * (1 - z), { w: (4.4 - i * 0.6) * (1 - z) + 0.6, sq: 1 }); g.restore(); }
    G.streak(g, far * 0.9 * o, 0, 0, 0, 7 * (1 - f), p.big ? BK.ice : BK.lit, (1 - f) * 0.7); G.lines(g, 0, 0, R * 0.5, R * (1.2 + o), 7, 3, BK.lit, (1 - f) * 0.45, 0.5); });
  G.ring(g, x, y + 8, R * (0.3 + 1.5 * o), BK.st, (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.6 }); if (f < 0.25) G.glow(g, x, y, R * 0.45, W, (0.25 - f) / 0.25 * 0.5); if (f < 0.45) G.flare(g, x, y, R * (1 + f), p.big ? BK.ice : BK.lit, 1 - f / 0.45, 0.3);
  if (!V.lite) { G.sparks(g, x, y, f, 6, BK.lit, { n: 12, r: R * 1.6, up: 0.5, len: 8 }); G.debris(g, x, y + 8, f, 8, p.big ? '#e8f0fc' : '#6c7484', { n: 9, r: R * 1.4, h: 26, s: 3 }); }
} });
kind('bk_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쿵: 주먹이 지나간 쪽으로 땅이 곧게 갈라진다. 틈에서 찬 빛이 새다 식고, 먼지가 천천히 걷힌다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), grow = G.out(el / 0.28), hot = 1 - u01(el / 1.7), D = p.D * grow, P = [], i, n = 12, q = u01(el / (p.dur - 0.2)), C = p.big ? BK.ice : '#ffb08c';
  for (i = 0; i <= n; i++) P.push([D * i / n, (i && i < n ? (hs(i, p.sd) - 0.5) * 9 : 0)]);
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 4, 62, BK.k, 1, 0.6); G.soft(g, x, y + 4, 44, BK.k, 1, 0.6);
  U.frame(g, x, y + 4, p.a, function () { G.soft(g, D / 2, 0, D * 0.62 + 6, BK.k, 1, 30 / (D * 0.62 + 6)); G.soft(g, D / 2, 0, D * 0.56 + 6, BK.k, 0.9, 18 / (D * 0.56 + 6));
    bf(g, '#04060c', P, function (v) { return 4.4 * (1 - v * 0.8); }); for (i = 2; i < n; i += 3) { var b = (i % 2 ? 1 : -1) * (0.7 + hs(i, 3) * 0.5); bf(g, '#04060c', [P[i], [P[i][0] + cos(b) * 16, P[i][1] + sin(b) * 13]], function (v) { return 2 * (1 - v); }); }
    if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * 0.3; bf(g, C, P, function (v) { return 8 * (1 - v * 0.8); }); g.globalAlpha *= 3; bf(g, C, P, function (v) { return 2 * (1 - v * 0.8); }); bf(g, W, P, function (v) { return 0.8 * (1 - v); }); g.restore(); }
    for (i = 1; i < n; i += 2) { var s = i % 4 === 1 ? 1 : -1, bx = P[i][0], by = P[i][1] + s * (7 + hs(i, 5) * 4), z = 3 + hs(i, 7) * 3; pk(g, '#0c0f18', p.big ? '#c8d4e8' : '#6c6458', [[bx - z, by + z * 0.5], [bx - z * 0.2, by - z * 0.8], [bx + z, by + z * 0.4]], 1.2); poly(g, p.big ? W : '#a89c88', [[bx - z * 0.6, by], [bx - z * 0.2, by - z * 0.6], [bx + z * 0.3, by - z * 0.1]]); }      // 밀려 올라온 돌
  });
  G.crack(g, x, y, 26 * grow, p.sd, 0.95, hot > 0.05 ? C : null); if (hot > 0) { G.pool(g, x, y, 30, C, 0.6 * hot); for (i = 0; i < 3; i++) G.embers(g, x + cos(p.a) * D * (0.1 + i * 0.3), y + 4 + sin(p.a) * D * (0.1 + i * 0.3), 30, 34, G.t(V, time) * 1.3, 4 + i, C, V.lite ? 2 : 5, hot); }
  g.restore();
} });
kind('bk_snow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내리는 눈. 주먹이 나가면 그 바람에 쓸려 간다
  var G = K.G; if (!G) return; var i, a = min(1, f * 5) * min(1, (1 - f) * 4), el = f * p.dur, t = V.calmN ? 0 : el, bl = max(0, el - p.go), w = G.out(bl / 0.5) * 120;
  g.save(); g.globalAlpha *= a * (1 - u01(bl / 0.9)); for (i = 0; i < p.n; i++) { var u = (hs(i, 3) + t * (0.24 + hs(i, 5) * 0.2)) % 1, px = x + (hs(i, 7) - 0.5) * 190 + sin(t * 1.6 + i) * 6 + cos(p.a) * w * (0.5 + hs(i, 11)), py = y - 80 + u * 130 + sin(p.a) * w * (0.5 + hs(i, 11)), r = 1 + hs(i, 9) * 1.4; if (i % 3 === 0) G.glow(g, px, py, r * 3.4, BK.ice, 0.5); if (bl > 0 && bl < 0.5) G.streak(g, px - cos(p.a) * 14, py - sin(p.a) * 14, px, py, r * 0.8, W, 0.7); g.fillStyle = BK.snow; g.beginPath(); g.arc(px, py, r, 0, PI * 2); g.fill(); } g.restore();
} });
function bkSnow() { return b0.bake('bkSnow', 256, 160, function (q) { var G = K.G, i; q.translate(128, 80); G.soft(q, 0, 0, 120, '#eaf2fc', 0.9, 0.6); G.soft(q, 0, 0, 96, '#eaf2fc', 0.9, 0.6); for (i = 0; i < 12; i++) { var b = i * PI / 6; G.soft(q, cos(b) * 56, sin(b) * 30, 44, '#eaf2fc', 0.85, 0.6); G.soft(q, cos(b + 0.3) * 26, sin(b + 0.3) * 14, 40, '#f6faff', 0.7, 0.6); } }); }      // 스물여섯 겹의 번짐을 한 장으로 굽는다
kind('bk_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 눈밭: 가장자리가 풀린 흰 바닥. 주먹이 닿으면 눈이 둥글게 밀려나 맨땅이 드러난다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 4) * min(1, (1 - f) * 3), h = sg(el, p.go, p.go + 0.25), r = X.ease(h) * 44, i, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 8;
  g.save(); g.globalAlpha *= a; b0.stamp(g, bkSnow(), x, y + 4, 128, 80, 0, 1); G.glow(g, x, y + 4, 80, '#9cc0ff', 0.12, 0.6);
  if (r > 1) { G.soft(g, tx, ty, r * 1.7, '#2c261c', 0.95, 0.6); G.soft(g, tx, ty, r * 1.2, '#3a3020', 0.9, 0.6); G.ring(g, tx, ty, r, W, 0.8 * (1 - h * 0.5), { w: 3, sq: 0.6, core: false }); }
  if (h && h < 1) for (i = 0; i < 10; i++) { var c = i * PI / 5; G.soft(g, tx + cos(c) * r, ty + sin(c) * r * 0.6 - sin(PI * h) * 12, 7, W, 1 - h); }
  g.restore();
} });
kind('bk_knife', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 던진 단검이 적의 그림자를 땅에 꽂는다
  var G = K.G; if (!G) return; var q = U.follow(V, p), u = min(1, f * p.dur / p.go), X1 = x + (q[0] - x) * u, Y1 = y - 14 + (q[1] + 8 - y + 14) * u, a = 1 - sg(f, 0.9, 1), z = (f * p.dur - p.go) / 0.25;
  g.save(); g.globalAlpha *= a; if (u < 1) G.streak(g, x, y - 14, X1, Y1, 1.6, BK.lit, 0.7); else { G.soft(g, q[0], q[1] + 7, 15, '#04060c', 0.85, 0.4); G.ring(g, q[0], q[1] + 8, 12, '#8090c0', 0.35, { w: 0.8 }); if (z < 1) { G.hit(g, q[0], q[1] + 6, 12, z, BK.lit, 3); G.sparks(g, q[0], q[1] + 6, z, 5, W, { n: 6, r: 16, len: 5 }); } }
  put(g, X1, Y1, 1, 1, u < 1 ? (V.calmN ? 1.2 : f * p.dur * 40) : PI / 2 + 0.3, function () { pk(g, BK.ink, BK.st, [[0, -2.4], [13, -1.6], [16, 0.4], [0, 2.4]], 1.7); poly(g, BK.d, [[1, 0.4], [14, 0.4], [1, 1.6]]); poly(g, BK.lit, [[1, -1.6], [12, -1], [13, -0.2], [1, -0.2]]); pk(g, BK.ink, BK.sl, [[-9, -2], [0, -2.4], [0, 2.4], [-9, 2]], 1.7); });
  g.restore();
} });
// 얼음 가시 한 무더기 (세 꼴, 한 번 구워 둔다): 안이 비치는 푸른 면과 흰 모서리
function bkIce(k) { return b0.bake('bkIce' + k, 120, 200, function (q) { var i, S2 = [[60, 0, 24, 178], [34, -0.34, 17, 110], [88, 0.38, 18, 122], [47, -0.14, 15, 140], [74, 0.17, 14, 96]]; q.lineJoin = 'round'; for (i = S2.length - 1; i >= 0; i--) { var o = S2[(i + (i ? k : 0)) % 5], w = o[2] * (0.85 + 0.3 * hs(i, k)), h = o[3] * (0.8 + 0.25 * hs(i, k + 4)); q.save(); q.translate(i ? o[0] : 60, 196); q.rotate(i ? o[1] * (0.7 + 0.6 * hs(i, k + 8)) : 0.05 - 0.1 * hs(k, 3)); var gr = q.createLinearGradient(0, -h, 0, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#bfe4ffe8'); gr.addColorStop(0.75, '#5c9ce8d0'); gr.addColorStop(1, '#2c5cb0c0'); pts(q, [[-w / 2, 0], [-w * 0.42, -h * 0.72], [0, -h], [w * 0.46, -h * 0.66], [w / 2, 0]]); q.strokeStyle = '#14284c'; q.lineWidth = 3.4; q.stroke(); q.fillStyle = gr; q.fill(); pts(q, [[-w / 2, 0], [-w * 0.42, -h * 0.72], [0, -h], [-w * 0.08, -h * 0.64], [-w * 0.1, 0]]); q.fillStyle = '#ffffff70'; q.fill(); pts(q, [[w * 0.18, 0], [w * 0.16, -h * 0.62], [0, -h], [w * 0.46, -h * 0.66], [w / 2, 0]]); q.fillStyle = '#183c8060'; q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(-w * 0.1, 0); q.lineTo(-w * 0.08, -h * 0.64); q.lineTo(0, -h); q.stroke(); q.restore(); } }); }
// 끝내기: 주먹이 지나간 쪽으로 얼음 가시가 두 줄로 우르르 솟아 화면 끝까지 달린다. 적이 선 길은 비운다
kind('a2bk_ice', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, n = V.lite ? 10 : 20, i, L = [], off; for (i = 0; i < n; i++) { var s = i % 2 ? 1 : -1, d = -8 + Math.floor(i / 2) * 20 + 6 * hs(i, 2), e = s * (s * cos(p.a) > 0 ? 60 : 44) + s * (14 * hs(i, 3) + d * 0.08), px = x + cos(p.a) * d - sin(p.a) * e, py = y + 8 + sin(p.a) * d + cos(p.a) * e * 0.82; L.push([px, py, 0.02 + d / 620, i, (0.26 + 0.2 * hs(i, 5)) * (p.big ? 1.15 : 1) * (s * cos(p.a) > 0 ? 0.72 : 1.1)]); } L.sort(function (A, B) { return A[1] - B[1]; });
  L.forEach(function (o) { var T = el - o[2], k = G.back(T / 0.16), i2 = o[3], im = bkIce(i2 % 3), z = o[4], m, br; if (T <= 0 || !im) return; off = u01((el - p.dur + 0.75 + 0.35 * hs(i2, 9) - 0.35) / 0.4); br = 1 - off; if (br <= 0) return; m = sin(el * 2.4 + i2 * 1.7);
    G.glow(g, o[0], o[1] - 20, 30, '#58a8ff', 0.35 * br); g.save(); g.globalAlpha *= br; g.translate(o[0], o[1]); g.rotate((hs(i2, 6) - 0.5) * 0.3); g.scale(z, z * k); g.imageSmoothingEnabled = true; g.drawImage(im, -60, -196); g.restore(); if (m > 0.8) G.flare(g, o[0] + 2, o[1] - 180 * z * 0.85, 13 * (m - 0.8) * 5, W, br, 0.3);
    if (T < 0.45) { var h = T / 0.45; G.puff(g, o[0], o[1], h, i2, '#eaf4ff', 0.8, { n: 5, r: 18, s: 7, flat: 1 }); G.debris(g, o[0], o[1] - 4, h, i2 + 3, '#dff0ff', { n: 5, r: 24, h: 26, s: 2.6, dark: '#3c6cb0' }); } if (off > 0) G.debris(g, o[0], o[1] - 16, off, i2 + 5, '#dff0ff', { n: 6, r: 26, h: 16, s: 3, dark: '#3c6cb0' }); });
} });
kind('a2bk_frost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 서리 낀 땅: 고사리 꼴 결정이 길을 따라 번져 오래 반짝인다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), D = p.D * G.out(el / 0.5), i, j, t = V.calmN ? 0 : el; g.save(); g.globalAlpha *= a; U.frame(g, x, y + 5, p.a, function () { var q = Math.abs(sin(p.a)) > 0.7 ? 1 : 0.62; G.soft(g, D * 0.42, 0, D * 0.8 + 10, '#0c1c3c', 1, 0.62); G.soft(g, D * 0.42, 0, D * 0.66 + 10, '#d8ecff', 0.8, 0.56); G.glow(g, D * 0.42, 0, D * 0.6, '#5ca8ff', 0.4, 0.5); g.lineCap = 'round';
    for (i = 0; i < 12; i++) { var d0 = D * (0.02 + 0.9 * i / 12), s = i % 2 ? 1 : -1, an = s * (0.8 + 0.5 * hs(i, 3)), L = (28 + 22 * hs(i, 5)) * u01(el * 3 - d0 / 90), C = cos(an), Sn = sin(an) * q; [[2.6, '#8cc4ff', 0.5], [1, W, 0.95]].forEach(function (m) { g.strokeStyle = m[1]; g.lineWidth = m[0]; g.globalAlpha = a * m[2]; g.beginPath(); g.moveTo(d0, 0); g.lineTo(d0 + C * L, Sn * L); for (j = 1; j < 6; j++) { var u = j / 6 * L, b = 9 * (1 - j / 7); [-0.75, 0.75].forEach(function (z) { g.moveTo(d0 + C * u, Sn * u); g.lineTo(d0 + C * u + cos(an + z) * b, Sn * u + sin(an + z) * b * q); }); } g.stroke(); }); } });
  g.globalAlpha = a; for (i = 0; i < (V.lite ? 5 : 14); i++) { var tw = sin(PI * ((t * 0.8 + hs(i, 21)) % 1)), d = hs(i, 22) * D, e = (hs(i, 23) - 0.5) * 70; G.flare(g, x + cos(p.a) * d - sin(p.a) * e, y + 5 + sin(p.a) * d + cos(p.a) * e * 0.7, 7 * tw, W, tw, 0.3); } g.restore();
} });
function bkPine() { return b0.bake('bkPine', 120, 180, function (q) {      // 눈 덮인 전나무 (원점 60, 170)
  q.translate(60, 170); q.lineJoin = 'round'; q.fillStyle = '#181014'; q.fillRect(-9, -26, 18, 28); q.fillStyle = '#6c4834'; q.fillRect(-5, -24, 10, 24); [[-16, 46], [-56, 38], [-94, 28]].forEach(function (o) { var b = o[0], w = o[1], h = 62; function T(m) { q.beginPath(); q.moveTo(0, b - h - m); q.lineTo(w + m, b + m * 0.6); q.quadraticCurveTo(w * 0.6, b - 6, w * 0.34, b + 3 + m * 0.6); q.quadraticCurveTo(0, b - 5, -w * 0.34, b + 3 + m * 0.6); q.quadraticCurveTo(-w * 0.6, b - 6, -w - m, b + m * 0.6); q.closePath(); } T(4); q.fillStyle = '#0c1c24'; q.fill(); T(0); q.fillStyle = '#2c6460'; q.fill(); q.fillStyle = '#eef8ff'; q.beginPath(); q.moveTo(0, b - h); q.lineTo(w * 0.72, b - 15); q.quadraticCurveTo(w * 0.42, b - 27, w * 0.2, b - 15); q.quadraticCurveTo(0, b - 31, -w * 0.24, b - 13); q.quadraticCurveTo(-w * 0.5, b - 25, -w * 0.76, b - 13); q.closePath(); q.fill(); q.fillStyle = '#a8c8e4'; q.beginPath(); q.moveTo(0, b - h); q.lineTo(w * 0.72, b - 15); q.quadraticCurveTo(w * 0.42, b - 27, w * 0.3, b - 19); q.closePath(); q.fill(); }); }); }
function bkWolf() { return b0.bake('bkWolf', 170, 110, function (q) {      // 달리는 은빛 늑대 (오른쪽을 본다, 원점 84, 98)
  q.translate(84, 98); q.lineJoin = q.lineCap = 'round'; function B(m, c) { q.strokeStyle = q.fillStyle = c; [[[-36, -40], [-54, -22], [-68, -4], 9], [[-26, -36], [-30, -18], [-46, -4], 8], [[28, -38], [46, -24], [64, -14], 9], [[18, -36], [24, -18], [44, -4], 8]].forEach(function (o) { q.lineWidth = o[3] + m * 2; q.beginPath(); q.moveTo(o[0][0], o[0][1]); q.quadraticCurveTo(o[1][0], o[1][1], o[2][0], o[2][1]); q.stroke(); }); q.lineWidth = 13 + m * 2; q.beginPath(); q.moveTo(-40, -50); q.quadraticCurveTo(-58, -62, -74, -52); q.stroke(); q.beginPath(); q.ellipse(-4, -48, 42 + m, 17 + m, -0.06, 0, PI * 2); q.fill(); q.beginPath(); q.ellipse(28, -54, 21 + m, 19 + m, -0.4, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(34 - m, -60); q.lineTo(39 - m * 0.6, -89 - m); q.lineTo(51 + m * 0.4, -76); q.lineTo(74 + m, -62); q.lineTo(73 + m, -52 + m * 0.6); q.lineTo(46, -46 + m); q.closePath(); q.fill(); } B(4, '#18202c'); B(0, '#8ca6c8'); q.fillStyle = '#f4f9ff'; q.beginPath(); q.ellipse(-4, -38, 36, 7, -0.04, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(40, -84); q.lineTo(46, -74); q.lineTo(39, -70); q.fill(); q.fillStyle = '#18202c'; q.beginPath(); q.arc(73, -59, 3.2, 0, PI * 2); q.fill(); q.fillStyle = '#2878d0'; q.beginPath(); q.ellipse(54, -66, 3.4, 2.2, 0.3, 0, PI * 2); q.fill(); }); }
// 끝내기: 얼음이 부서진 자리에 함박눈이 쌓이고 눈 덮인 전나무들이 둘러선다. 각성은 은빛 늑대 떼가 눈보라를 일으키며 둘레를 달린다
kind('a2bk_wild', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - G.io((t - p.dur + 1.2) / 1.2)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; var R = G.out(t / 0.5), I = b0.ring(x, y, V.lite ? 8 : 14, 92, 56, 0.2).map(function (o) { return [o[0], o[1], o[2], 0]; }), nw = p.big ? 7 : 0, S = b0.scr(V); for (i = 0; i < nw; i++) { var b = tm * 1.5 + i * 0.36 + (i > 3 ? PI - 0.5 : 0); I.push([x + cos(b) * 72, y + sin(b) * 44, i, 1, -sin(b) < 0 ? -1 : 1, cos(b)]); } I.sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; [[1.05, '#7c98b8'], [1, '#c4d8ec'], [0.9, '#dfebf7']].forEach(function (m) { g.fillStyle = m[1]; g.beginPath(); for (i = 0; i <= 50; i++) { var b2 = i / 50 * PI * 2, r = 98 * R * m[0] * (1 + 0.035 * sin(b2 * 7) + 0.025 * sin(b2 * 11)); g[i ? 'lineTo' : 'moveTo'](x + cos(b2) * r, y + sin(b2) * r * 0.61); } g.fill(); }); for (i = 0; i < 16; i++) { var b3 = i * 2.4, r3 = 82 * Math.sqrt(hs(i, 3)) * R; bf(g, '#b8d0e8', [[x + cos(b3) * r3 - 9, y + sin(b3) * r3 * 0.6], [x + cos(b3) * r3, y + sin(b3) * r3 * 0.6 - 2.4], [x + cos(b3) * r3 + 9, y + sin(b3) * r3 * 0.6]], function (v) { return 1.2 * sin(PI * v); }); } for (i = 0; i < 15; i++) if (t > 0.5 + i * 0.07) { var px2 = x - 66 + i * 9.4, py = y + 17 + 7 * sin(i * 0.5) + (i % 2 ? 2.6 : -2.6); disc(g, '#90acc8', px2, py, 2.8, 1.5); }
  I.forEach(function (o) { var k = o[2], T, u, z; if (o[3]) { T = 0.9 + k * 0.1; if (t < T) return; u = G.out((t - T) / 0.3); var hop = Math.abs(sin(tm * 9 + k * 1.3)); G.shadow(g, o[0], o[1] + 1, 15, 0.4); g.save(); g.globalAlpha *= u; for (i = 1; i < 4; i++) disc(g, '#ffffffa0', o[0] - o[4] * (11 + i * 6), o[1] - 2 - 4 * hs(k, i + Math.floor(tm * 12)), 4.6 - i, 3.2 - i * 0.6); b0.stamp(g, bkWolf(), o[0], o[1] + 1 - hop * 5, 84, 98, (0.16 * cos(tm * 9 + k * 1.3)) * o[4], 0.28 * o[4], 0.28); g.restore(); return; } T = 0.15 + k * 0.05; u = G.back((t - T) / 0.36); z = (o[1] < y ? 0.34 : 0.25) * (0.85 + 0.35 * hs(k, 5)); if (t < T) return; G.shadow(g, o[0], o[1] + 2, 17, 0.35); b0.stamp(g, bkPine(), o[0], o[1] + 2, 60, 170, 0.02 * sin(tm * 1.6 + k), z * (1.3 - 0.3 * min(1, u)), z * u); });
  for (i = 0; i < (V.lite ? 16 : p.big ? 80 : 46); i++) { var q = (tm * (0.24 + 0.2 * hs(i, 3)) + hs(i, 4)) % 1, sx = S.x + ((S.w * hs(i, 5) + (p.big ? 90 : 26) * q + 8 * sin(tm * 2 + i)) % S.w), sy = S.top + (y + 56 - S.top) * q; g.globalAlpha = al * u01(t * 2) * min(1, (1 - q) * 6); disc(g, '#ffffff', sx, sy, 1 + 1.9 * hs(i, 6)); } g.restore(); g.globalAlpha = 1;
} });
two('bucky', function (id, big, B) { var e = B[B.length - 1]; reg(id, big, { motion: big ? '그림자를 꽂고 눈 속을 걸어가 치기' : '쇠팔을 끝까지 감았다 한 번 치기',
  cast: function (c) { con(c); var q = marks(c)[0] || [c.cx, c.cy, null], o = c.o, t0 = big ? B[0] + 0.08 : 0; c.bk = []; c.dim(e + (big ? 0.8 : 0.15)).castPose(BK.st); K.G.buzz(c, 14);
    if (big) { c.sfx('wind'); c3keep(c, 'bk', c.fx('bk_ground', { x: c.cx, y: c.cy, x1: q[0], y1: q[1], go: e, dur: e + 2.2 })); c3keep(c, 'bk', c.fx('bk_snow', { x: c.cx, y: c.cy, a: c.a0, go: e, n: c.lite ? 14 : 34, dur: e + 1 })); c.at(0.1, function (c2) { if (c.bkCut) return; c2.sfx('swoosh'); c3keep(c, 'bk', c2.fx('bk_knife', { x: o[0], y: o[1], tid: q[2], lx: q[0], ly: q[1], go: B[0] - 0.1, dur: e - 0.1 })); }); }
    c3keep(c, 'bk', c.fx('c2bk_open', { x: o[0], y: o[1], x1: q[0], y1: q[1], d: t0, dur: e - t0 - 0.04 }));
    c3keep(c, 'bk', c.fx('c3_glyph', { x: q[0], y: q[1], txt: big ? '탁쿵' : '쿵', T: big ? [B[0], e + 0.05] : [e + 0.05], cols: big ? [BK.ice, BK.r] : [BK.r], sz: big ? 13 : 18, gap: 18, last: big ? 1.5 : 1, up: 52, dk: BK.k, dur: e + 1.4 }));
    c.at(t0, function (c2) { if (c.bkCut) return; var n = 7, G = e - t0, i; for (i = 0; i < n; i++) c.at(0.1 + (G - 0.28) * (i + 0.5) / n, function (c3) { if (c.bkCut) return; c3.sfx('tellTick'); K.G.buzz(c3, 10); }); c3keep(c, 'bk', c2.fx('bk_arm', { x: o[0], y: o[1], a: c.a0, sz: big ? 0.96 : 0.9, go: G, dur: G + 0.5 })); }); },
  cancel: c3cut('bk'),
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null]; if (!L) { c.sfx('arrow').shake(0.12); K.G.buzz(c, 20); return; }
    c.at(0.4, function (c2) { if (c.bkCut) return; c2.sfx('wind').sfx('frost'); c3keep(c, 'bk', c2.fx('a2bk_wild', { B: (big ? 1.6 : 1.1), x: q[0], y: q[1], big: big, dur: big ? 5 : 4.4 })); K.G.buzz(c2, [12, 40, 12, 40, 12, 40, 12]); if (big) c2.at(b0.unw(0.9, (big ? 1.6 : 1.1)), function (c3) { if (!c.bkCut) { c3.sfx('hf_roar').shake(0.16); K.G.buzz(c3, [20, 50, 20, 50, 20, 50, 20]); } }); }); c3keep(c, 'bk', c.fx('a2bk_frost', { x: q[0], y: q[1], a: c.a0, D: big ? 170 : 150, dur: 2 })); c3keep(c, 'bk', c.fx('bk_rift', { x: q[0], y: q[1], a: c.a0, D: big ? 150 : 120, big: 1, sd: 8, dur: 3.6 })); c3keep(c, 'bk', c.fx('a2bk_ice', { x: q[0], y: q[1], a: c.a0, big: big, dur: 1.4 })); c.sfx('iceBreak');
    c3keep(c, 'bk', c.fx('bk_hit', { x: q[0], y: q[1], a: c.a0, r: big ? 34 : 28, big: big, dur: 0.7 }));
    if (!big) { c.at(0.32, function (c2) { if (c.bkCut) return; c3keep(c, 'bk', c2.fx('c2bk_vent', { x: c.o[0], y: c.o[1], a: c.a0, sz: 0.9, dur: 1.5 })); }); [0.55, 0.8, 1.05].forEach(function (t) { c.at(t, function (c2) { if (!c.bkCut) c2.sfx('tellTick'); }); }); }
    c.at(0.05, function (c2) { if (!c.bkCut) c2.boom('slam'); }); c.shake(big ? 0.45 : 0.36).stop(big ? 0.1 : 0.09).light(q[0], q[1], 42, BK.st, 0.7, 0.35); bits(c, q[0], q[1], [BK.lit, BK.st, W], 12); c3fin(c, 'bk', big ? BK.ice : BK.st); } }); });

// ───────── 레드 가디언 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 사람 모습은 거두고, 허리띠를 두른 커다란 붉은 배 하나가 고무공처럼 나온다 (어두운 면 · 붉은빛 · 밝은 면 세 겹, 금빛 버클).
//   퉁 하고 울려 적을 부르고, 두 걸음 물러났다 통째로 날아가 꽂힌다. 흙먼지의 물결이 화면 끝까지 밀려가고, 땅에는 둥근 배 자국이 남는다
var RG = { ink: '#2c0c10', r: '#d83838', rl: '#ff8068', rd: '#8c1c24', st: '#d8dce4', skin: '#f0c098', dust: '#d8c8a0', y: '#ffd878', k: '#1a0a08' };
var RGD = ['#9c8458', '#d8c8a0', '#f4ecd0'];
function rgBall(g, G, R, tilt) { var P = [], i, v;
  dk(g, RG.ink, RG.rd, 0, 0, R, R, 2.8); disc(g, RG.r, -R * 0.07, -R * 0.1, R * 0.9, R * 0.87); disc(g, RG.rl, -R * 0.28, -R * 0.36, R * 0.46, R * 0.34); disc(g, '#ffd4c4', -R * 0.38, -R * 0.46, R * 0.17, R * 0.1);
  g.strokeStyle = RG.rd; g.lineWidth = 1.2; g.beginPath(); g.arc(0, -R * 1.5, R * 1.6, 1.2, 1.94); g.stroke(); g.beginPath(); g.moveTo(0, -R * 0.96); g.lineTo(0, R * 0.2); g.stroke();      // 터질 듯한 옷의 솔기
  for (i = 0; i <= 12; i++) { v = i / 6 - 1; P.push([v * R * 0.97, R * 0.3 + (1 - v * v) * R * 0.2]); }
  bf(g, RG.ink, P, 3.6); bf(g, '#9ca4b4', P, 2.4); bf(g, RG.st, P.map(function (q) { return [q[0], q[1] - 0.8]; }), 1.2);
  pk(g, RG.ink, '#c89830', [[-4.4, R * 0.5 - 4], [4.4, R * 0.5 - 4], [4.4, R * 0.5 + 4], [-4.4, R * 0.5 + 4]], 1.8); poly(g, RG.y, [[-3.4, R * 0.5 - 3], [3.4, R * 0.5 - 3], [3.4, R * 0.5], [-3.4, R * 0.5]]); poly(g, '#fff4c0', [[-2.6, R * 0.5 - 2.4], [0.6, R * 0.5 - 2.4], [-0.4, R * 0.5 - 1], [-2.6, R * 0.5 - 1]]);
  G.glow(g, -R * 0.34, -R * 0.4, R * 0.5, '#ffe0d0', 0.45);
}
kind('rg_belly', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 버티는 동안 앞을 막는 둥근 배의 빛. 맞으면 고무공처럼 출렁이고 고리가 퍼진다
  var G = K.G; if (!G) return; var o = U.follow(V, p), B = st(V, p, 'rg_tum') || st(V, p, 'rg_tum2'), a = min(1, p.t * 5, max(0, (p.dur - p.t) * 3)); if (B && p.vv !== B.v) { if (p.vv != null) p.fT = p.t; p.vv = B.v; }
  var z = p.fT != null ? max(0, 1 - (p.t - p.fT) / 0.4) : 0, vu = V.vu[p.tid], s = vu && vu.u && vu.u.face < 0 ? -1 : 1, R = 18 + z * 7 * Math.abs(cos(z * 9)), cx = o[0] + s * 9, cy = o[1] - 3;
  g.save(); g.globalAlpha *= a; G.glow(g, cx, cy, R * 1.5, RG.r, 0.32); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[6, RG.r, 0.25], [2.6 + z * 2, RG.rl, 0.85], [1, W, 0.8]].forEach(function (m) { g.globalAlpha = a * m[2]; g.strokeStyle = m[1]; g.lineWidth = m[0]; g.beginPath(); g.ellipse(cx, cy, R, R * 0.92, 0, s > 0 ? -1.2 : PI - 1.2, s > 0 ? 1.2 : PI + 1.2); g.stroke(); }); g.restore();
  G.glow(g, cx + s * R * 0.5, cy - R * 0.5, 5, W, 0.7); if (z) { G.ring(g, cx + s * 3, cy, 20 + (1 - z) * 30, RG.y, z, { w: 3 * z + 0.5, sq: 0.9 }); G.sparks(g, cx + s * R, cy, 1 - z, 4, RG.y, { n: 6, r: 22, len: 5 }); }
  g.restore();
} });
kind('rg_man', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 커다란 배: 출렁이며 이야기하다, 두 걸음 물러나 통째로 날아간다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 6), t = V.calmN ? 0 : el, D = 0, h = 0, w = p.big ? X.ease(sg(el, 0.4, 1.1)) : 0.2, hit = 0, fly = 0, i, slap = max(0, 1 - Math.abs(el - p.t0) / 0.16); (p.sl || []).forEach(function (T) { slap = max(slap, 1 - Math.abs(el - T) / 0.16); }); if (p.cutA) a *= 1 - sg(el, p.cutA, p.cutA + 0.06);
  p.ts.forEach(function (T) { var b = X.ease(sg(el, T - 0.42, T - 0.18)) * (1 - sg(el, T - 0.16, T - 0.1)), g1 = X.ease(sg(el, T - 0.16, T)); if (el > T - 0.42) { D = -18 * b + 54 * g1 - 54 * X.ease(sg(el, T + 0.1, T + 0.36)); h = sin(PI * g1) * 14; if (g1 > 0 && g1 < 1) fly = sin(PI * g1); } hit = max(hit, el >= T ? 1 - sg(el, T, T + 0.2) : 0); });
  var R = (17 + w * 6) * p.sz, q = Math.abs(sin(t * 9)) * 0.06 + hit * 0.2 + slap * 0.14, ux = p.ax == null ? p.s : p.ax, uy = p.ay || 0, bx = x + ux * (8 + D), gy = y + uy * (8 + D), by = gy - 6 - h - (p.sl ? slap * 5 : 0);      // 8.9.44 배가 겨눈 쪽으로 난다 (위 · 아래를 겨눠도 옆으로만 날던 것을 고쳤다). ax · ay 가 없으면 예전처럼 바라보는 쪽
  g.save(); g.globalAlpha *= a;
  G.shadow(g, bx, gy + 2, R * (1 - h / 40), 0.45);
  if (fly > 0.1) { for (i = 1; i <= 3; i++) { g.save(); g.globalAlpha *= fly * (0.3 - i * 0.07); g.translate(bx - ux * i * 11, by + i * 1.5 - uy * i * 11); g.scale(p.s, 1); rgBall(g, G, R); g.restore(); } G.streak(g, bx - ux * 56 + uy * R * 0.5, by - uy * 56 - ux * R * 0.5, bx - ux * R * 0.6 + uy * R * 0.4, by - uy * R * 0.6 - ux * R * 0.4, 2.2, RG.rl, fly * 0.6); G.streak(g, bx - ux * 50 - uy * R * 0.5, by - uy * 50 + ux * R * 0.5, bx - ux * R * 0.6 - uy * R * 0.4, by - uy * R * 0.6 + ux * R * 0.4, 1.8, RG.y, fly * 0.5); }
  put(g, bx, by, p.s * (1 - q * 0.9), 1 + q, D > 4 ? -0.1 : 0, function () { rgBall(g, G, R); });
  if (p.big && w > 0 && w < 1) G.ring(g, bx, by, R * (1.6 - 0.6 * w), RG.y, 0.6 * (1 - w), { w: 1.4, sq: 1 });      // 숨을 참고 부풀린다
  if (el < p.ts[0] - 0.4) { var u = (t * 1.4) % 1; for (i = 0; i < 3; i++) { var r = 2.4 + i * 2, cx = x + p.s * (26 + i * 8 + u * 5), cy = y - 36 - i * 6 - u * 5; g.globalAlpha = a * (1 - u) * 0.95; disc(g, RG.ink, cx, cy + 0.6, r + 1.3, r + 1); disc(g, '#d8d8e0', cx, cy + 0.5, r, r * 0.86); disc(g, W, cx - r * 0.1, cy - r * 0.12, r * 0.84, r * 0.68); } }      // 왕년 이야기의 말풍선 방울
  g.restore();
} });
kind('rg_thud', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 퉁: 배가 울린다 (작게). 쿵: 통째로 꽂히면 흙먼지의 물결이 화면 끝까지 밀려간다
  var G = K.G; if (!G) return; var o = G.out(f), R = p.r, far = V.W / (V.k || 2) * 0.8, i; y += 2;
  if (!p.fin) { G.ring(g, x, y, R * (0.3 + 1.1 * o), RG.y, (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.5 }); G.ring(g, x, y, R * (0.2 + 0.8 * o), RG.rl, (1 - f) * 0.7, { w: 1.4 }); if (f < 0.4) G.flare(g, x, y - 8, R * 0.7, RG.y, 1 - f / 0.4, 0.3); return; }
  G.ring(g, x, y, 12 + far * 0.7 * o, '#f4e4b8', (1 - f) * (1 - f), { w: 4 * (1 - f) + 0.6 }); G.ring(g, x, y, 8 + far * 0.45 * o, RG.y, (1 - f) * 0.8, { w: 2 });
  if (f < 0.3) { G.glow(g, x, y - 6, R, W, (0.3 - f) / 0.3 * 0.7); G.flare(g, x, y - 6, R * 1.5, RG.y, 1 - f / 0.3, 0.5); }
  if (!V.lite) { G.debris(g, x, y, f, 5, RG.y, { n: 6, r: R * 1.7, h: 34, s: 2.2, dark: '#8c6420' }); G.debris(g, x, y, f, 8, '#8c7450', { n: 8, r: R * 1.4, h: 26, s: 3 }); G.sparks(g, x, y - 6, f, 6, RG.y, { n: 10, r: R * 1.8, up: 0.7, len: 7 }); }      // 튀어 나간 금빛 단추와 흙덩이
} });
kind('c2rg_bounce', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기와 여운: 꽂힌 배가 고무공처럼 화면 위로 튀어 올랐다가, 한참 뒤 제자리에 퉁 떨어져 출렁이다 멎는다
  var G = K.G; if (!G) return; var el = f * p.dur, top = y - V.cam.y + 70, up = G.out(sg(el, 0, 0.42)), dn = sg(el, p.land - 0.26, p.land), hop = el > p.land ? sin(PI * u01((el - p.land) / 0.3)) * 15 : 0, H = el < p.land - 0.26 ? top * up : el < p.land ? top * (1 - dn * dn) : hop, a = min(1, (p.dur - el) / 0.3), R = 17 * p.sz, sq = el > p.land ? max(0, 1 - (el - p.land) / 0.5) * cos((el - p.land) * 22) * 0.24 : 0, st = el < p.land ? 0.16 * (el < 0.42 ? 1 - up : dn) : 0, rot = V.calmN ? 0 : (el < p.land ? el * 5 : 0) * p.s, gl = el - p.land;
  g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 8, R * max(0.25, 1 - H / 90), 0.45 * max(0.3, 1 - H / 160));
  if (el < 0.4) { G.streak(g, x - 7, y, x - 5, y - H, 3 * (1 - el / 0.4), RG.rl, (1 - el / 0.4) * 0.8); G.streak(g, x + 7, y, x + 5, y - H, 2.4 * (1 - el / 0.4), RG.y, (1 - el / 0.4) * 0.7); }
  if (dn > 0 && dn < 1) G.streak(g, x, y - H - 60, x, y - H - R, 3, RG.rl, 0.7);
  g.save(); g.translate(x, y - 2 - H); g.rotate(rot); g.scale(p.s * (1 + sq - st), 1 - sq + st); rgBall(g, G, R); g.restore();
  if (gl > 0 && gl < 0.45) { var z = gl / 0.45; G.ring(g, x, y + 6, R * (0.6 + 2.4 * G.out(z)), RG.y, (1 - z) * (1 - z), { w: 3 * (1 - z) + 0.5 }); G.ring(g, x, y + 6, R * (0.4 + 1.5 * G.out(z)), RG.rl, (1 - z) * 0.7, { w: 1.4 }); G.dust(g, x - R, y + 6, z, 4, 0.8 * (1 - z), false, RGD); G.dust(g, x + R, y + 6, z, 7, 0.8 * (1 - z), false, RGD); }
  g.restore();
} });
kind('rg_dent', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 남은 둥근 배 자국: 오목하게 눌린 그릇 꼴. 먼지가 천천히 걷힌다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), o = G.out(el / 0.16), R = p.r * o, q = u01(el / (p.dur - 0.2)), i; y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2.3, RG.k, 0.9, 0.6);
  g.fillStyle = '#241408'; g.beginPath(); g.ellipse(x, y, R, R * 0.56, 0, 0, PI * 2); g.fill(); g.fillStyle = '#3c2612'; g.beginPath(); g.ellipse(x, y + R * 0.07, R * 0.86, R * 0.44, 0, 0, PI * 2); g.fill(); g.fillStyle = '#5c3e20'; g.beginPath(); g.ellipse(x, y + R * 0.13, R * 0.6, R * 0.28, 0, 0, PI * 2); g.fill();
  g.strokeStyle = '#120a04'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, R, R * 0.56, 0, PI * 1.05, PI * 1.95); g.stroke(); g.strokeStyle = '#c8a870'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y, R, R * 0.56, 0, 0.15, PI - 0.15); g.stroke();      // 위쪽 턱은 그늘, 아래쪽 턱은 밝다
  for (i = 0; i < 7; i++) { var b = i * 0.9 + 0.3, r0 = R * 1.04, r1 = R * (1.25 + 0.3 * hs(i, 4)); g.strokeStyle = '#1c1008'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x + cos(b) * r0, y + sin(b) * r0 * 0.56); g.lineTo(x + cos(b + 0.08) * r1, y + sin(b + 0.08) * r1 * 0.56); g.stroke(); }
  g.restore();
} });
// 끝내기: 하늘로 튀어 올랐던 배가 몇 배로 커져 떨어진다. 땅이 물처럼 출렁여 둥근 물결이 여러 겹 번진다
kind('a2rg_drop', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), T = p.hit, u = u01(el / T), k = u * u * u, R = 46 * p.sz, top = S.y - R - 20, af = el - T, bo = af > 0.13 ? (y - S.y + 90) * G.out((af - 0.13) / 0.5) : 0, sq = af > 0 ? (af < 0.13 ? 0.34 * sin(PI * u01(af / 0.13)) : -0.14 * (1 - u01((af - 0.13) / 0.4))) : -0.16 * k, a = 1, by = af < 0 ? top + (y - R * 0.72 - top) * k : y - R * 0.72 - bo, i; g.save(); g.globalAlpha *= a; G.shadow(g, x, y + 4, R * (0.4 + 0.9 * u) * max(0.1, 1 - bo / 130), 0.6 * u * max(0, 1 - bo / 160));
  if (af < 0 && u > 0.3) { for (i = -2; i <= 2; i++) G.streak(g, x + i * R * 0.4, by - R * 2.6 - 20 * hs(i + 3, 2), x + i * R * 0.34, by - R * 0.6, 3.4, i % 2 ? RG.y : RG.rl, k); } if (af >= 0 && af < 0.7) { var b = af / 0.7; G.ring(g, x, y + 4, R * 0.7 + 200 * G.out(b), '#fff0c8', 1 - b, { w: 6 * (1 - b) + 1, sq: 0.58 }); if (b < 0.25) G.flare(g, x, y - 6, 110 * (1 - b * 4), W, 1 - b * 4, 0.2); G.debris(g, x, y, b, 5, '#8c7450', { n: V.lite ? 7 : 16, r: 120, h: 62, s: 4.6 }); G.sparks(g, x, y - 8, b, 6, RG.y, { n: 16, r: 110, up: 0.6, len: 11 }); }
  g.save(); g.translate(x, by + R * sq * 0.7); g.scale(1 + sq, 1 - sq); g.rotate(af < 0 ? (V.calmN ? 0 : el * 7 * p.s) : 0.06 * sin(af * 9) * Math.exp(-af)); rgBall(g, G, R); g.restore(); g.restore();
} });
kind('a2rg_ripple', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 엉덩방아 자리처럼 한가운데가 움푹 꺼지고, 들린 땅 조각과 튄 흙덩이가 멀리까지 흩어진다
  var G = K.G; if (!G) return; var el = f * p.dur - p.hit, a, i, R = p.R * 0.6, k; if (el < 0) return; a = 1 - u01((el + p.hit - p.dur + 1.4) / 1.4); k = G.out(el / 0.1); y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2.1, RG.k, 0.8, 0.6); function rim(m, dy, c, sd) { g.fillStyle = c; g.beginPath(); for (i = 0; i <= 26; i++) { var b = i / 26 * PI * 2, r = R * m * k * (0.9 + 0.2 * hs(i % 26, sd)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + dy + sin(b) * r * 0.56); } g.fill(); } for (i = 0; i < 15; i++) { var b2 = i * 0.4189 + 0.2, r0 = R * 0.95, tl = (9 + 9 * hs(i, 7)) * k, px = x + cos(b2) * r0, py = y + sin(b2) * r0 * 0.56, w = 9 + 5 * hs(i, 8), nx = -sin(b2) * w, ny = cos(b2) * w * 0.56, ox = cos(b2) * 15, oy = sin(b2) * 9 - tl; pk(g, '#140c06', '#6c5434', [[px - nx, py - ny], [px - nx * 0.8 + ox, py - ny * 0.8 + oy], [px + nx * 0.7 + ox * 1.1, py + ny * 0.7 + oy], [px + nx, py + ny]], 2.2); bf(g, '#c8a870', [[px - nx * 0.8 + ox, py - ny * 0.8 + oy], [px + nx * 0.7 + ox * 1.1, py + ny * 0.7 + oy]], 1); } rim(1, 0, '#140c06', 3); rim(0.95, 1, '#4c3820', 3); rim(0.8, 3, '#38281a', 5); rim(0.6, 5, '#281b10', 6); rim(0.38, 7, '#1a1008', 8); g.strokeStyle = '#8c6c40'; g.lineWidth = 1.3; g.globalAlpha = a * 0.7; g.beginPath(); g.ellipse(x, y + 4, R * 0.78, R * 0.42, 0, 0.35, PI - 0.35); g.stroke(); g.beginPath(); g.ellipse(x, y + 7, R * 0.5, R * 0.26, 0, 0.45, PI - 0.45); g.stroke(); g.globalAlpha = a;
  for (i = 0; i < (V.lite ? 12 : 30); i++) { var b = i * 2.4, d = R * (1.25 + 0.95 * hs(i, 11)), u = u01(el / (0.4 + 0.35 * hs(i, 12))), z = 2.6 + 5 * hs(i, 13) * hs(i, 14), qx = x + cos(b) * d * u, qy = y + sin(b) * d * 0.56 * u, h = 44 * hs(i, 15) * 4 * u * (1 - u); G.shadow(g, qx, qy + z * 0.5, z * 1.2, 0.35); g.save(); g.translate(qx, qy - h); g.rotate(u < 1 ? u * 9 + i : i); pk(g, '#140c06', i % 3 ? '#7c603c' : '#a8885c', [[-z, 0], [-z * 0.4, -z * 0.9], [z * 0.7, -z * 0.7], [z, z * 0.3], [z * 0.1, z * 0.9]], 1.6); g.restore(); } G.glow(g, x, y + 4, R * 0.8, RG.y, 0.4 * (1 - u01(el / 0.9)), 0.58); g.restore();
} });
function rgBell() { return b0.bake('rgBell', 150, 180, function (q) {      // 무쇠 주전자 추 (원점 75, 168)
  q.translate(75, 168); q.lineJoin = q.lineCap = 'round'; [['#14080a', 27], ['#8c98a8', 16]].forEach(function (m) { q.strokeStyle = m[0]; q.lineWidth = m[1]; q.beginPath(); q.moveTo(-31, -84); q.bezierCurveTo(-50, -152, 50, -152, 31, -84); q.stroke(); }); q.strokeStyle = '#e8f0f8'; q.lineWidth = 4; q.beginPath(); q.moveTo(-34, -96); q.bezierCurveTo(-42, -134, -18, -142, 0, -142); q.stroke(); q.fillStyle = '#14080a'; q.beginPath(); q.arc(0, -52, 61, 0, PI * 2); q.fill(); q.fillRect(-36, -14, 72, 18); var gr = q.createRadialGradient(-22, -76, 6, 0, -52, 60); gr.addColorStop(0, '#ff9078'); gr.addColorStop(0.5, '#d83028'); gr.addColorStop(1, '#70101c'); q.fillStyle = gr; q.beginPath(); q.arc(0, -52, 54, 0, PI * 2); q.fill(); q.fillStyle = '#48101c'; q.fillRect(-30, -10, 60, 8); q.fillStyle = '#f0f4f8'; q.beginPath(); q.arc(0, -50, 25, 0, PI * 2); q.fill(); q.fillStyle = '#d83028'; q.beginPath(); q.arc(0, -50, 17, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff90'; q.beginPath(); q.ellipse(-26, -82, 15, 9, -0.7, 0, PI * 2); q.fill(); }); }
// 끝내기: 몸풀기가 끝났다는 듯 무쇠 추들이 쿵, 쿵, 쿵 떨어져 둘레를 돌아가며 땅을 울린다. 각성은 집채만 한 역기가 마지막에 떨어져 휘청 튀어 오른다
kind('a2rg_gym', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var n = p.big ? 9 : 7, im = rgBell(); g.save(); g.globalAlpha *= al; if (p.big) { var T0 = 0.95, u0 = (t - T0) / 0.26; if (u0 > 0) { var e0 = t - T0 - 0.26, by = y - 44 - (u0 < 1 ? 150 * (1 - u0 * u0) : 20 * Math.abs(sin(e0 * 7)) * Math.exp(-e0 * 2.4)), bd = u0 > 1 ? 7 * sin(e0 * 16) * Math.exp(-e0 * 2.2) : -5, B = [[x - 84, by + bd], [x - 40, by - bd * 0.3], [x, by - bd], [x + 40, by - bd * 0.3], [x + 84, by + bd]]; G.shadow(g, x - 58, y - 22, 30, 0.5); G.shadow(g, x + 58, y - 22, 30, 0.5); bf(g, '#14080a', B, 4); bf(g, '#c0ccd8', B, 2.6); bf(g, '#ffffff', B.map(function (q) { return [q[0], q[1] - 1]; }), 0.6); [-1, 1].forEach(function (s) { [[50, 30, '#d83028'], [59, 27, '#384858'], [67, 20, '#f0b830']].forEach(function (d) { var px = x + s * d[0], py = by + bd * d[0] / 84; disc(g, '#14080a', px, py, 6.6, d[1] + 2); disc(g, d[2], px, py, 5, d[1]); disc(g, '#ffffff50', px - 1.6, py - d[1] * 0.35, 1.4, d[1] * 0.42); }); }); if (u0 > 1 && e0 < 0.7) { G.ring(g, x, y - 16, 20 + 120 * G.out(e0 / 0.7), '#ffe0a0', 1 - e0 / 0.7, { w: 5, sq: 0.55 }); for (i = 0; i < 8; i++) G.dust(g, x + (i < 4 ? -58 : 58) + 20 * (hs(i, 3) - 0.5), y - 16, e0 / 0.7, i, 0.9); } } }
  b0.ring(x, y, n, 82, 50, 0.45).forEach(function (o) { if (p.big && o[1] < y - 22) return; var T = 0.06 + o[2] * 0.1, u = (t - T) / 0.22, e = t - T - 0.22, z = o[1] < y ? 0.27 : 0.22; if (u <= 0) return; var h = u < 1 ? -150 * (1 - u * u) : -11 * Math.abs(sin(e * 9)) * Math.exp(-e * 4.6), rk = e > 0 ? 0.2 * sin(e * 11 + o[2]) * Math.exp(-e * 2.6) : 0; G.shadow(g, o[0], o[1] + 2, 19, 0.55); if (e > 0) G.crack(g, o[0], o[1], 24 * G.out(e * 5), o[2], 1, '#ff9048'); b0.stamp(g, im, o[0], o[1] + 3 + h, 75, 168, rk, z); if (e > 0 && e < 0.7) { G.ring(g, o[0], o[1], 8 + 42 * G.out(e / 0.7), '#ffe8c0', 1 - e / 0.7, { w: 3, sq: 0.55 }); G.dust(g, o[0] - 12, o[1] + 4, e / 0.7, o[2], 0.8); G.dust(g, o[0] + 12, o[1] + 4, e / 0.7, o[2] + 9, 0.8); } }); g.restore(); g.globalAlpha = 1;
} });
two('redg', function (id, big, B) { var T = B.slice(1), e = B[B.length - 1]; reg(id, big, { motion: big ? '배를 북처럼 부풀려 두 번 던지기' : '배를 내밀고 버티다 온몸 던지기',
  cast: function (c) { con(c); c.rg = []; c.dim(e + (big ? 0.7 : 0.15)).castPose(RG.rl).sfx('shout'); K.G.buzz(c, 16);
    c3keep(c, 'rg', c.fx('c2rg_open', { x: c.o[0], y: c.o[1], an: c.a0, D: 4.4 * 16, dur: e + 0.1 }));
    c3keep(c, 'rg', c.fx('rg_man', { x: c.o[0] - cos(c.a0) * 0.3, y: c.o[1] - sin(c.a0) * 0.3, ax: cos(c.a0), ay: sin(c.a0), s: c.s0, sz: big ? 1.12 : 1, big: big, t0: B[0], ts: T, sl: big ? null : [0.72, 1.02], cutA: big ? 0 : e + 0.08, dur: e + 0.45 }));
    if (!big) [0.72, 1.02].forEach(function (t) { c.at(t, function (c2) { if (c.rgCut) return; c3keep(c, 'rg', c2.fx('rg_thud', { x: c.ux + cos(c.a0) * 0.6, y: c.uy + sin(c.a0) * 0.6, r: 26, dur: 0.4 })); c2.sfx('quakeHit').shake(0.08); K.G.buzz(c2, 16); }); });
    c3keep(c, 'rg', c.fx('c3_glyph', { x: c.o[0] + cos(c.a0) * 2.5, y: c.o[1] + sin(c.a0) * 2.5, txt: big ? '퉁쿵쾅' : '퉁쾅', T: B, cols: [RG.y, RG.rl, RG.y], sz: 13, last: 1.5, up: 60, dk: RG.k, dur: e + 1.3 }));
    if (big) c.at(0.5, function (c2) { if (!c.rgCut) { c2.sfx('charge'); K.G.buzz(c2, [10, 50, 10, 50, 10]); } }); },
  cancel: c3cut('rg'),
  beat: function (c, i, L) { var G = K.G, X1 = c.o[0] + cos(c.a0) * 2.6, Y1 = c.o[1] + sin(c.a0) * 2.6;
    if (!i) { c3keep(c, 'rg', c.fx('rg_thud', { x: c.ux + cos(c.a0) * 0.6, y: c.uy + sin(c.a0) * 0.6, r: 34, dur: 0.45 })); c.sfx('quakeHit').shake(0.14); G.buzz(c, 30); return; }
    if (L) c3keep(c, 'rg', c.fx('rg_dent', { x: X1, y: Y1, r: big ? 26 : 22, dur: 1 }));
    c3keep(c, 'rg', c.fx('rg_thud', { x: X1, y: Y1, r: L ? 30 : 22, fin: L ? 1 : 0, dur: L ? 0.9 : 0.45 }));
    c.boom('slam').shake(L ? (big ? 0.45 : 0.36) : 0.28).stop(0.07).light(c.cx, c.cy, 40, RG.rl, 0.5, 0.3); G.buzz(c, 30);
    c.hits(function (x, y) { bits(c, x, y, [RG.dust, RG.y, RG.rl], 5, { spd: 100, up: 80, grav: 190, life: 0.5, size: 2.5 }); }, 5);
    if (L) c.at(0.3, function (c2) { if (c.rgCut) return; c3keep(c, 'rg', c2.fx('a2rg_gym', { B: (big ? 1.3 : 1), x: X1, y: Y1, big: big, dur: big ? 5 : 4.4 })); for (var q = 0; q < (big ? 9 : 7); q++) c2.at(b0.unw(0.28 + q * 0.1, (big ? 1.3 : 1)), function (c3) { if (!c.rgCut) { c3.boom('quakeHit').shake(0.2); G.buzz(c3, 40); } }); if (big) c2.at(b0.unw(1.21, (big ? 1.3 : 1)), function (c3) { if (!c.rgCut) { c3.boom('slam').shake(0.5); G.buzz(c3, [110, 40, 60]); } }); }); if (L) { c.at(0.34, function (c2) { if (c.rgCut) return; c2.sfx('fallWhistle'); c3keep(c, 'rg', c2.fx('a2rg_ripple', { x: X1, y: Y1, hit: 0.5, R: big ? 96 : 84, dur: 4.7 })); c3keep(c, 'rg', c2.fx('a2rg_drop', { x: X1, y: Y1, s: c.s0, hit: 0.5, sz: big ? 1.15 : 1, dur: 1.5 })); }); c.at(0.84, function (c2) { if (c.rgCut) return; c2.boom('quakeHit').shake(0.5).stop(0.09).flash('#f4e4b8', 0.07).light(X1, Y1, 56, RG.y, 0.7, 0.5); K.G.buzz(c2, [90, 40, 140]); }); c.at(0.98, function (c2) { if (!c.rgCut) c2.sfx('leap'); }); }
    if (L) c3fin(c, 'rg', '#f4e4b8'); } }); });

// ───────── 존 워커 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 모난 쇠 방패를 어두운 면 · 쇠빛 · 밝은 면으로 다시 그리고 (무늬 없음), 찍을수록 우그러지며 모서리가 벌겋게 단다.
//   앞세워 달리면 뱃머리 같은 바람 물결이 서고, 마지막 한 번은 화면 위 끝에서 내리꽂혀 쇠빛 줄기가 서고 물결이 화면 끝까지 퍼진다. 땅에는 쐐기꼴로 팬 자국이 남는다
var JK = { ink: '#141c30', st: '#d0d8e4', d: '#7c889c', dd: '#4a5468', y: '#ffd070', dust: '#d8c8a0', hot: '#ff8a3c', k: '#0a0e18' };
function kite2(g, r, dent, hot, gl) { var G = K.G, by = r * 1.15 - dent * 2;      // 모난 쇠 방패. 무늬 없이 빛과 그늘뿐이다. hot: 모서리가 단 정도
  pk(g, JK.ink, JK.d, [[-r * 0.72, -r * 0.9], [r * 0.72, -r * 0.9], [r * 0.8, r * 0.1 - dent], [0, by], [-r * 0.8, r * 0.1]], 3); poly(g, JK.dd, [[0, -r * 0.9], [r * 0.72, -r * 0.9], [r * 0.8, r * 0.1 - dent], [0, by]]); poly(g, '#a4b0c4', [[-r * 0.72, -r * 0.9], [-r * 0.5, -r * 0.9], [-r * 0.6, r * 0.06], [-r * 0.8, r * 0.1]]);
  pk(g, JK.ink, JK.st, [[-r * 0.5, -r * 0.66], [r * 0.5, -r * 0.66], [r * 0.55, r * 0.04 - dent * 0.6], [0, r * 0.8 - dent * 1.4], [-r * 0.55, r * 0.04]], 1.4); poly(g, '#a8b2c6', [[0, -r * 0.66], [r * 0.5, -r * 0.66], [r * 0.55, r * 0.04 - dent * 0.6], [0, r * 0.8 - dent * 1.4]]);
  poly(g, W, [[-r * 0.42, -r * 0.58], [-r * 0.1, -r * 0.58], [-r * 0.36, r * 0.02]]); poly(g, '#eef2f8', [[-r * 0.04, -r * 0.58], [r * 0.06, -r * 0.58], [-r * 0.26, r * 0.2], [-r * 0.32, r * 0.1]]);
  [[-r * 0.62, -r * 0.78], [r * 0.62, -r * 0.78], [0, r * 0.98 - dent * 1.8]].forEach(function (q) { disc(g, JK.ink, q[0], q[1], 1.5); disc(g, '#eef2f8', q[0] - 0.3, q[1] - 0.3, 0.7); });
  g.save(); pts(g, [[-r * 0.72, -r * 0.9], [r * 0.72, -r * 0.9], [r * 0.8, r * 0.1 - dent], [0, by], [-r * 0.8, r * 0.1]]); g.clip(); var gr = g.createLinearGradient(-r * 0.8, -r, r * 0.8, r); gr.addColorStop(0, 'rgba(255,255,255,0.34)'); gr.addColorStop(0.42, 'rgba(255,255,255,0)'); gr.addColorStop(0.6, 'rgba(10,16,34,0)'); gr.addColorStop(1, 'rgba(10,16,34,0.5)'); g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2.4);      // 둥근 명암
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-r * 0.74, r * 0.06); g.lineTo(-r * 0.67, -r * 0.84); g.lineTo(r * 0.5, -r * 0.84); g.stroke(); g.strokeStyle = 'rgba(8,12,28,0.6)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(r * 0.72, r * 0.1 - dent); g.lineTo(r * 0.04, by - r * 0.1); g.stroke();
  if (gl != null) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.5; g.fillStyle = W; g.beginPath(); g.moveTo(-r + gl * r * 1.6, -r); g.lineTo(-r + gl * r * 1.6 + r * 0.28, -r); g.lineTo(-r + gl * r * 1.6 - r * 0.4, r * 1.2); g.lineTo(-r + gl * r * 1.6 - r * 0.68, r * 1.2); g.closePath(); g.fill(); } g.restore();      // 훑고 지나는 빛
  if (dent) { bf(g, JK.ink, [[r * 0.1, r * 0.2], [r * 0.4, r * 0.4], [r * 0.3, r * 0.7]], 1.3); if (dent > 2) bf(g, JK.ink, [[-r * 0.3, r * 0.3], [-r * 0.1, r * 0.5]], 1.1); }
  if (hot > 0 && G) { G.streak(g, -r * 0.8, r * 0.1, 0, by, 1.6, JK.hot, hot); G.streak(g, r * 0.8, r * 0.1 - dent, 0, by, 1.6, JK.hot, hot); G.glow(g, 0, by, r * 0.5, JK.y, hot); }
}
kind('jk_stand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 동료 앞에 쿵 세운 방패: 빛의 벽이 잠깐 선다
  var G = K.G; if (!G) return; var u = X.ease(sg(f, 0, 0.2)), a = 1 - sg(f, 0.8, 1), z = sg(f, 0.2, 0.7);
  g.save(); g.globalAlpha *= a * min(1, f * 9); G.shadow(g, x, y + 10, 16, 0.45);
  if (u >= 1) { G.pillar(g, x, y + 14, 16, 58 * G.out(z * 2), '#9cc4ff', (1 - z) * 0.7); G.ring(g, x, y + 14, 12 + z * 40, JK.st, (1 - z) * (1 - z), { w: 2.6 }); if (z < 0.5) { G.dust(g, x - 14, y + 12, z * 2, 3, 0.8 * (1 - z * 2), false); G.dust(g, x + 14, y + 12, z * 2, 5, 0.8 * (1 - z * 2), false); } }
  put(g, x, y - 6 - (1 - u) * 20, 1, 1, 0, function () { kite2(g, 23, 4, 1 - z, f * 3); }); g.restore();
} });
kind('jk_rush', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 방패를 앞세운 돌진: 앞에는 뱃머리 같은 바람 물결, 뒤에는 쇠빛 줄과 흙먼지
  var G = K.G; if (!G) return; var u = X.ease(sg(f, 0.2, 0.86)), a = min(1, f * 9) * (1 - sg(f, 0.9, 1)), D = -8 + u * p.D, X1 = x + cos(p.a) * D, Y1 = y - 8 + sin(p.a) * D, s = cos(p.a) < -0.1 ? -1 : 1, i, mv = sin(PI * u);
  g.save(); g.globalAlpha *= a;
  [-9, 0, 9].forEach(function (o, k) { G.streak(g, X1 - cos(p.a) * (70 - k * 8) * u - sin(p.a) * o, Y1 - sin(p.a) * (70 - k * 8) * u + cos(p.a) * o, X1 - sin(p.a) * o * 0.6, Y1 + cos(p.a) * o * 0.6, k === 1 ? 3 : 1.6, k === 1 ? JK.st : '#9cc4ff', 0.7 * mv); });
  if (mv > 0.1) U.frame(g, X1, Y1, p.a, function () { for (i = 0; i < 2; i++) G.slash(g, -16 - i * 8, 0, 0, 30 + i * 8, 0.5, i ? '#9cc4ff' : W, { arc: 1.7, w: 0.16, stay: 0.0001, sq: 1 }); });
  put(g, X1, Y1, s * 0.56, 1, 0, function () { kite2(g, 19, 0, 0, u * 1.6); }); G.glow(g, X1 + cos(p.a) * 6, Y1 - 6, 6, W, 0.4 * mv);
  g.restore();
} });
kind('c2jk_bash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 들이받는 한 수: 달려온 끝에서 방패가 한 번 크게 밀치고, 쇠빛 충격이 앞으로 부채꼴로 터진다. 맞은 자리마다 짧은 쇠빛 금 (한 조각이 모두 그린다. 흰빛은 작게)
  var G = K.G; if (!G) return; var o = G.out(u01(f / 0.5)), fa = (1 - f) * (1 - f), s = cos(p.an) < -0.1 ? -1 : 1, i, j, P = p.pts || [], pop = 1 + 0.5 * sin(PI * u01(f / 0.45)); y -= 8;
  g.save(); g.translate(x, y); g.rotate(p.an);
  for (i = 0; i < 3; i++) { var Q = [], r = 14 + (30 + i * 20) * o; for (j = 0; j <= 12; j++) { var b = -1.15 + 2.3 * j / 12; Q.push([cos(b) * r - 8, sin(b) * r * 0.8]); } g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= fa * (0.9 - i * 0.25) * 0.3; bf(g, '#9cc4ff', Q, function (v) { return (9 - i * 2.4) * sin(PI * v); }); g.globalAlpha *= 3; bf(g, i ? '#9cc4ff' : JK.st, Q, function (v) { return (4 - i) * sin(PI * v); }); if (!i) bf(g, W, Q, function (v) { return 1.3 * sin(PI * v); }); g.restore(); }
  G.lines(g, 0, 0, 18 + 20 * o, 40 + 50 * o, 7, 3, JK.st, fa * 0.7, 0.5);
  g.restore();
  if (f < 0.6) { g.save(); g.globalAlpha *= 1 - u01((f - 0.4) / 0.2); put(g, x + cos(p.an) * 6 * o, y + sin(p.an) * 6 * o, s * 0.62 * pop, pop, 0, function () { kite2(g, 19, 0, 0.5 * (1 - f), f * 3); }); g.restore(); }
  for (i = 0; i < P.length; i++) { var px = x - p.ox2 + P[i][0], py = y + 3 - p.oy2 + P[i][1], dx = -sin(p.an) * 11, dy = cos(p.an) * 11; G.streak(g, px - dx * o, py - dy * o, px + dx * o, py + dy * o, 3 * (1 - f) + 0.4, JK.st, fa); G.glow(g, px, py, 6, JK.y, fa * 0.6); if (!V.lite) G.sparks(g, px, py, f, i + 5, JK.y, { n: 5, r: 18, up: 0.5, len: 6 }); }
} });
kind('jw2_chop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 적 위로 치켜들었다 모서리로 내리찍기를 되풀이한다. 찍을수록 방패가 우그러지고 모서리가 단다. 마지막은 화면 위 끝에서
  var G = K.G; if (!G) return; var B = st(V, p, 'jk_edge2') || st(V, p, 'jk_edge'), big = !!st(V, p, 'jk_edge2'), o = U.follow(V, p); if (big) p.bg = 1; if (B && B.p) p.tp = B.p; if (B) p.nn = B.n;
  var ev2 = p.bg ? 0.3 : 0.4, N = p.bg ? 4 : 2, k = p.t / ev2, u = k % 1, idx = Math.floor(k), done = k >= N, last = idx === N - 1, X1 = p.tp ? p.tp[0] * 16 + 8 : o[0] + 14, Y1 = p.tp ? p.tp[1] * 16 + 6 : o[1], a = done ? max(0, 1 - (k - N) * 2.4) : 1, h = done ? 0 : u < 0.72 ? X.ease(u / 0.72) : 1 - (u - 0.72) / 0.28; h = done ? 0 : h * (u < 0.72 ? 1 : h);
  var up = last ? max(32, Y1 - V.cam.y - 30) : 32, fall = !done && u > 0.72, z = done ? (k - N) * ev2 / 0.3 : idx > 0 && u < 0.5 ? u * ev2 / 0.2 : 2, sy = Y1 - 10 - h * up;
  g.save(); g.globalAlpha *= a * min(1, p.t * 9);
  G.shadow(g, X1, Y1 + 6, 12 * (1 - h * 0.5), 0.45);
  if (fall) { G.streak(g, X1, sy - (last ? 120 : 52), X1, sy + 8, last ? 7 : 4.4, JK.st, 0.85); if (last) G.pillar(g, X1, Y1 + 8, 10, Y1 - V.cam.y + 40, '#9cc4ff', 0.5); }
  put(g, X1, sy, 1, 1, h * -0.5 + (idx % 2 ? 0.16 : -0.16), function () { kite2(g, 16, min(4, (p.nn || 0) * 1.2), min(1, (p.nn || 0) / N + (fall ? 0.3 : 0)), done ? null : u * 1.6); });
  if (!done && u < 0.72) G.flare(g, X1 - 5, sy - 10, 7 * sin(PI * u / 0.72), W, sin(PI * u / 0.72) * 0.9, 0.4);      // 치켜든 방패에 도는 빛
  if (z >= 0 && z < 1) { G.hit(g, X1, Y1 + 2, 12 + idx * 2, z, JK.hot, idx + 2); if (!V.lite) G.sparks(g, X1, Y1 + 2, z, idx + 5, JK.y, { n: 8, r: 24, up: 0.8, len: 6 }); }
  g.restore();
} });
kind('jk_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마지막 한 번: 쇠빛 줄기가 서고 물결이 화면 끝까지 퍼진다. 불티가 분수처럼 솟는다
  var G = K.G; if (!G) return; var el = f * p.dur, o = G.out(f), far = V.W / (V.k || 2) * 0.8, a = 1 - u01((el - 0.1) / (p.dur - 0.1)), i; y += 4;
  G.pillar(g, x, y + 4, 20 * (0.4 + 0.6 * a), y - V.cam.y + 40, '#9cc4ff', a * 0.5); G.pillar(g, x, y + 4, 4.4 * a + 1.4, y - V.cam.y + 40, JK.st, a * 0.75);
  for (i = 0; i < 3; i++) { var z = u01(f * 1.2 - i * 0.12); if (z > 0 && z < 1) G.ring(g, x, y, 10 + far * G.out(z) * (1 - i * 0.2), i % 2 ? JK.y : JK.st, (1 - z) * (1 - z), { w: (3.6 - i) * (1 - z) + 0.6 }); }
  if (f < 0.2) { G.glow(g, x, y - 6, 10, JK.y, (0.2 - f) / 0.2 * 0.45); G.flare(g, x, y - 4, 22, JK.y, 1 - f / 0.2, 0.2); }
  g.save(); g.translate(x, y); for (i = -1; i <= 1; i += 2) { var zs = u01(f * 1.6); G.streak(g, i * 12, -2, i * (12 + far * 1.05 * G.out(zs)), -2 - 14 * G.out(zs), 5 * (1 - zs) + 0.6, JK.hot, (1 - zs) * 0.9); G.streak(g, i * 12, -2, i * (12 + far * 0.9 * G.out(zs)), -2 - 10 * G.out(zs), 1.6 * (1 - zs) + 0.3, '#fff0d0', (1 - zs)); } g.restore();      // 쐐기가 벌린 쪽으로 불길 두 줄이 화면 끝까지
  if (!V.lite) { G.sparks(g, x, y - 2, f, 6, JK.y, { n: 16, r: 50, up: 1.5, grav: 40, len: 9 }); G.sparks(g, x, y - 2, f, 11, JK.hot, { n: 10, r: 36, up: 1.2, grav: 40, len: 7 }); G.debris(g, x, y, f, 8, '#6c7484', { n: 9, r: 44, h: 30, s: 3 }); }
} });
kind('jk_notch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쐐기꼴로 팬 자국: 모서리가 찍힌 자리. 벌겋게 달았다 식는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), o = G.out(el / 0.14), hot = 1 - u01(el / 1.6), R = p.r * o, q = u01(el / (p.dur - 0.2)), i; y += 6;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2.8, JK.k, 1, 0.6); G.soft(g, x, y, R * 1.9, JK.k, 0.9, 0.6);
  poly(g, '#05070c', [[x - R, y - R * 0.2], [x + R, y - R * 0.2], [x + R * 0.16, y + R * 0.6], [x, y + R * 0.72], [x - R * 0.16, y + R * 0.6]]); poly(g, '#1c2230', [[x - R * 0.78, y - R * 0.12], [x, y - R * 0.12], [x, y + R * 0.52]]); poly(g, '#2e3648', [[x, y - R * 0.12], [x + R * 0.78, y - R * 0.12], [x, y + R * 0.52]]);
  g.strokeStyle = '#8c98ac'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - R, y - R * 0.2); g.lineTo(x + R, y - R * 0.2); g.stroke();
  for (i = 0; i < 6; i++) { var b = -0.3 + i * (PI + 0.6) / 5, r1 = R * (1.3 + 0.5 * hs(i, 4)); bf(g, '#05070c', [[x + cos(b) * R * 0.5, y + 0.2 * R + sin(b) * R * 0.3], [x + cos(b) * r1, y + 0.2 * R + sin(b) * r1 * 0.5]], function (v) { return 1.6 * (1 - v); }); }
  var far = c3far(V), gw = G.out(u01(el / 0.25)), sdn; [-1, 1].forEach(function (sdn) { var P = [[x + sdn * R, y - R * 0.2]], j; for (j = 1; j <= 8; j++) P.push([x + sdn * (R + (far - R) * gw * j / 8), y - R * 0.2 - 10 * gw * j / 8 + (hs(j, sdn + 5) - 0.5) * 7]); bf(g, '#05070c', P, function (v) { return 2.6 * (1 - v) + 0.3; }); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * 0.3; bf(g, JK.hot, P, function (v) { return 5 * (1 - v); }); g.globalAlpha *= 3; bf(g, JK.hot, P, function (v) { return 1.3 * (1 - v); }); bf(g, '#fff0d0', P, function (v) { return 0.5 * (1 - v); }); g.restore(); } });
  if (hot > 0) { G.streak(g, x - R, y - R * 0.2, x, y + R * 0.7, 1.5, JK.hot, hot); G.streak(g, x + R, y - R * 0.2, x, y + R * 0.7, 1.5, JK.hot, hot); G.glow(g, x, y + R * 0.6, R * 0.6, JK.y, hot * 0.8); G.pool(g, x, y, R * 1.2, JK.hot, 0.5 * hot); G.embers(g, x, y + 4, R * 2, 36, G.t(V, time) * 1.4, 4, JK.y, V.lite ? 4 : 9, hot); }

  g.restore();
} });
kind('c2jk_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.39 내리찍은 뒤의 여운: 굵은 쇠빛 기둥이 화면 위로 솟고 둘째 물결이 화면 끝까지 간다. 팬 자리는 벌겋게 식어 가며 불티가 오래 오른다
  var G = K.G; if (!G) return; var el = f * p.dur, top = V.cam.y - 20, q = u01(el / 0.55), q2 = u01((el - 0.22) / 0.7), a = 1 - sg(f, 0.75, 1), cool = 1 - u01(el / 2);
  if (q < 1) { G.pillar(g, x, y + 4, 40 * (1 - q * 0.6), y - top + 40, JK.st, (1 - q) * 0.9); G.pillar(g, x, y + 4, 14 * (1 - q * 0.6), y - top + 40, '#ffffff', (1 - q) * 0.9); }
  if (q2 > 0 && q2 < 1) { G.ring(g, x, y + 3, 20 + 250 * G.out(q2), JK.y, (1 - q2) * 0.8, { w: 3.5, sq: 0.6 }); G.ring(g, x, y + 3, 10 + 170 * G.out(q2), JK.st, (1 - q2) * 0.6, { w: 2, sq: 0.6 }); }
  G.glow(g, x, y + 2, 16 + 14 * cool, JK.hot, a * (0.25 + 0.6 * cool)); G.glow(g, x, y + 2, 7, '#ffffff', a * cool * 0.8);
  if (!V.calmN) G.embers(g, x, y + 2, 46, 70, time, 31, cool > 0.5 ? JK.y : JK.hot, V.lite ? 6 : 14, a * (0.4 + 0.6 * cool));
} });
// 방패 꼴의 점들 (위가 평평하고 아래가 뾰족하다)
function jkSh(R) { var Q = [], i; [[-0.8, -0.86], [0, -1], [0.8, -0.86], [0.84, 0.05], [0.56, 0.6], [0, 1.08], [-0.56, 0.6], [-0.84, 0.05]].forEach(function (o) { Q.push([o[0] * R, o[1] * R * 0.6]); }); return Q; }
// 남는 자리: 땅이 커다란 방패 꼴로 겹겹이 꺼진다. 모서리마다 벌겋게 달았다가 식고, 망치로 친 듯한 자국이 남는다
kind('a2jk_seal', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01((el - 0.3) / 2.8), k = G.out(el / 0.18), i, j; y += 6; g.save(); g.globalAlpha = a * 0.5; g.fillStyle = '#0c0a14'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, p.R * 2, JK.k, 1, 0.6); g.translate(x, y); g.lineJoin = 'round'; var wn = 1 - 0.6 * u01((el - 1.8) / 1); g.globalAlpha = a * wn; a *= wn;
  [[1, '#4c4c5c', '#8c90a4'], [0.78, '#34343f', '#6c7088'], [0.55, '#22222c', '#50546c'], [0.3, '#14141c', '#3c4054']].forEach(function (m, n) { var Q = jkSh(p.R * m[0] * k), t = n * 2.4; g.save(); g.translate(0, t); pts(g, Q); g.lineWidth = 5; g.strokeStyle = '#08080e'; g.stroke(); g.fillStyle = m[1]; g.fill(); g.lineWidth = 1.5; g.strokeStyle = m[2]; g.stroke(); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot * (1 - n * 0.16) * (0.85 + 0.15 * sin(el * 12 + n)); g.lineWidth = 7; g.globalAlpha *= 0.55; g.strokeStyle = '#ff5c1c'; g.stroke(); g.globalAlpha /= 0.55; g.lineWidth = 3.6; g.strokeStyle = '#ff7c2c'; g.stroke(); g.lineWidth = 1.7; g.strokeStyle = '#ffe0a0'; g.stroke(); } g.restore(); });
  for (i = 0; i < 20; i++) { var b = i * 2.4, r = p.R * 0.78 * Math.sqrt((i + 1) / 20), px = cos(b) * r, py = sin(b) * r * 0.5; disc(g, '#0a0a12', px, py, 4.4, 2.6); g.strokeStyle = '#8c94ac'; g.lineWidth = 0.9; g.beginPath(); g.ellipse(px, py + 0.5, 4.2, 2.4, 0, 0.3, PI - 0.3); g.stroke(); }
  g.restore(); g.save(); g.globalAlpha = a; for (i = 0; i < 9; i++) { b = i * 0.698 + 0.25; var C = [[x + cos(b) * p.R * 0.8, y + sin(b) * p.R * 0.46]]; for (j = 1; j < 5; j++) C.push([x + cos(b + (hs(i, j) - 0.5) * 0.3) * p.R * (0.8 + j * 0.15 * k), y + sin(b + (hs(i, j) - 0.5) * 0.3) * p.R * 0.58 * (0.8 + j * 0.15 * k)]); bf(g, '#08080e', C, function (v) { return 3.6 * (1 - v) + 0.3; }); if (hot > 0) bf(g, '#ff8a3c', C, function (v) { return 1.5 * (1 - v) * hot; }); } G.embers(g, x, y, p.R * 1.7, 70, G.t(V, time) * 1.3, 4, JK.hot, V.lite ? 5 : 14, hot); g.restore();
} });
// 끝내기: 방패 모서리에서 쇳불이 분수처럼 솟아 화면 꼭대기에서 우산처럼 쏟아지고, 둘레의 땅판이 들썩 일어섰다 내려앉는다
kind('a2jk_forge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), i, n = V.lite ? 40 : p.big ? 230 : 180, H = y - S.top + 6, tm = V.calmN ? el * 0.6 : el; g.save();
  for (i = 0; i < 10; i++) { var b = i * 0.628 + 0.2, r = p.R * 0.92, px = x + cos(b) * r, py = y + 7 + sin(b) * r * 0.6, u = sin(PI * u01((el - 0.03 - 0.02 * (i % 4)) / 0.8)), w = 11 + 5 * hs(i, 3), h = (20 + 12 * hs(i, 5)) * u; if (u <= 0.02) continue; var lx = cos(b) * h * 0.5; var sk = (hs(i, 6) - 0.5) * 9, tp = [[px - w * 1.05, py + 2], [px - w * 1.15 + lx * 0.5, py - h * 0.5], [px - w * 0.6 + lx, py - h * (0.8 + 0.2 * hs(i, 8))], [px + sk + lx * 1.1, py - h * 1.12], [px + w * 0.75 + lx, py - h * (0.7 + 0.25 * hs(i, 9))], [px + w * 1.1 + lx * 0.4, py - h * 0.35], [px + w, py + 3]]; pk(g, '#08080e', '#4c4c5e', tp, 2.4); poly(g, '#8c90a8', [tp[1], tp[2], tp[3], [px + sk * 0.5 + lx * 0.6, py - h * 0.55]]); bf(g, '#d8dcec', [tp[2], tp[3], tp[4]], 0.9); bf(g, '#ff8a3c', [tp[0], [px, py + 4], tp[6]], 1.6); }
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < n; i++) { var T0 = 1.15 * Math.pow(hs(i, 7), 1.4), T = 1.05 + 0.5 * hs(i, 8), v = (tm - T0) / T; if (v <= 0 || v >= 1) continue; var dx = (hs(i, 9) - 0.5) * 2, up = H * (0.55 + 0.5 * hs(i, 11)), w2 = 96 * dx, pos = function (z) { return [x + w2 * z * (1.25 - z * 0.2), y - 4 * up * z * (1 - z) + 14 * z * hs(i, 12)]; }, A = pos(v), B = pos(max(0, v - 0.045)), c = v < 0.35 ? '#fff4c8' : v < 0.7 ? '#ffb848' : '#ff6c28'; g.globalAlpha = min(1, (1 - v) * 2.4); g.strokeStyle = c; g.lineWidth = (i % 5 ? 1.3 : 2.4) * (1 - v * 0.5); g.beginPath(); g.moveTo(B[0], B[1]); g.lineTo(A[0], A[1]); g.stroke(); if (i % 9 === 0) G.flare(g, A[0], A[1], 9 * (1 - v), c, 0.9 * (1 - v), i); }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; var fl = 1 - u01(el / 1.3); if (fl > 0) { G.glow(g, x, y - 2, 40 * fl + 12, '#ff8a3c', fl * 0.8); } g.restore();
} });
function jkShield() { return b0.bake('jkShield', 150, 220, function (q) {      // 뾰족한 강철 방패 (원점 75, 210). 표식은 없다
  q.translate(75, 210); q.lineJoin = 'round'; function S(m) { q.beginPath(); q.moveTo(-58 * m, -176 + 20 * (1 - m)); q.quadraticCurveTo(0, -204 * m - 8 * (1 - m), 58 * m, -176 + 20 * (1 - m)); q.lineTo(54 * m, -84); q.quadraticCurveTo(44 * m, -36, 0, -4 - 20 * (1 - m)); q.quadraticCurveTo(-44 * m, -36, -54 * m, -84); q.closePath(); } S(1.06); q.fillStyle = '#0c0e16'; q.fill(); S(1); var gr = q.createLinearGradient(-58, -170, 58, -30); gr.addColorStop(0, '#f4f8ff'); gr.addColorStop(0.45, '#a0acc0'); gr.addColorStop(0.55, '#68748c'); gr.addColorStop(1, '#343c50'); q.fillStyle = gr; q.fill(); S(0.78); q.lineWidth = 5; q.strokeStyle = '#1c2434'; q.stroke(); S(0.74); gr = q.createLinearGradient(-40, -150, 40, -40); gr.addColorStop(0, '#5c6c88'); gr.addColorStop(0.5, '#8c9cb4'); gr.addColorStop(1, '#3c4860'); q.fillStyle = gr; q.fill(); q.strokeStyle = '#dce6f4'; q.lineWidth = 6; q.beginPath(); q.moveTo(0, -176); q.lineTo(0, -22); q.stroke(); q.strokeStyle = '#1c2434'; q.lineWidth = 2; q.beginPath(); q.moveTo(4, -176); q.lineTo(4, -22); q.stroke(); [[-46, -160], [46, -160], [-44, -92], [44, -92], [0, -34]].forEach(function (o) { q.fillStyle = '#0c0e16'; q.beginPath(); q.arc(o[0], o[1], 7, 0, PI * 2); q.fill(); q.fillStyle = '#f0d070'; q.beginPath(); q.arc(o[0] - 1, o[1] - 1, 5, 0, PI * 2); q.fill(); }); }); }
// 끝내기: 달군 자국 둘레에서 강철 방패들이 철컥철컥 솟아 어깨를 맞대고 벽을 이룬다. 빛이 방패를 차례로 타고 흐른다. 각성은 두 겹이 되고 마지막에 안쪽으로 쾅 조여든다
kind('a2jk_phalanx', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var n = V.lite ? 9 : 15, im = jkShield(), sq = p.big ? 1 - 0.1 * G.out((t - 1.5) / 0.16) : 1, I = b0.ring(x, y, n, 86 * sq, 51 * sq, 0.1).map(function (o) { return [o[0], o[1], o[2], 0]; }); if (p.big) I = b0.ring(x, y, n, 104 * sq, 64 * sq, 0.31).map(function (o) { return [o[0], o[1], o[2], 1]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; if (p.big && t > 1.5 && t < 2.2) { var e5 = (t - 1.5) / 0.7; G.ring(g, x, y, 92 - 78 * G.out(e5), '#ffe8b0', 1 - e5, { w: 5, sq: 0.6 }); G.glow(g, x, y, 90, '#ffb040', 1 - e5, 0.6); } I = I.map(function (o) { return o[1] > y + 6 ? [o[0], o[1] + 9, o[2], o[3]] : o; }); I.forEach(function (o) { var T = 0.06 + o[2] * 0.05 + o[3] * 0.5, u = G.back((t - T) / 0.22), z = (o[1] < y ? 0.3 : 0.17) * (o[3] ? 1.1 : 1), run = Math.pow(max(0, cos(tm * 2.2 - o[2] / n * PI * 2 + o[3])), 16); if (t < T) return; G.shadow(g, o[0], o[1] + 2, 18, 0.5); g.save(); g.beginPath(); g.rect(o[0] - 30, o[1] - 90, 60, 94); g.clip(); b0.stamp(g, im, o[0], o[1] + 3 + 210 * z * (1 - Math.min(1.05, u)), 75, 210, (o[0] - x) * 0.0016, z); g.restore(); if (run > 0.05) { G.glow(g, o[0], o[1] - 105 * z, 34 * z * 3, '#ffe8b0', run); G.flare(g, o[0] - 6, o[1] - 160 * z, 26 * run, '#ffffff', run, 0.4); } if (t - T < 0.5) { G.dust(g, o[0], o[1] + 4, (t - T) * 2, o[2], 0.6); if (!V.lite) G.sparks(g, o[0], o[1], (t - T) * 2, o[2], '#ffc060', { n: 4, r: 18, up: 1, len: 5 }); } }); g.restore(); g.globalAlpha = 1;
} });
two('walker', function (id, big, B) { var ev = big ? 0.3 : 0.4, n = big ? 4 : 2; reg(id, big, { motion: big ? '찌그러진 방패를 펴서 또 내리찍기' : '방패로 들이받고 모서리로 내리찍기',
  cast: function (c) { con(c); var T = [], i; for (i = 1; i <= n; i++) T.push(B[0] + ev * i); if (!big) T.unshift(B[0]); c.jk = []; c.dim(big ? 2.4 : 0.9).castPose(JK.st).sfx('step'); K.G.buzz(c, 16);
    c3keep(c, 'jk', c.fx('c2jk_open', { x: c.o[0], y: c.o[1], an: c.a0, D: 88, dur: B[0] + 0.5 }));
    c3keep(c, 'jk', c.fx('jk_rush', { x: c.o[0], y: c.o[1], a: c.a0, D: 82, dur: B[0] + 0.16 }));
    c3keep(c, 'jk', c.fx('c3_glyph', { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, txt: big ? '한번만더' : '모서리', T: T, cols: [JK.st, JK.y, JK.hot, JK.y], sz: 12, last: 1.5, up: -44, dk: JK.k, dur: B[0] + ev * n + 1.3 }));
    [0.1, 0.2, 0.3].forEach(function (t) { c.at(t, function (c2) { if (!c.jkCut) c2.sfx('step'); }); }); },
  cancel: c3cut('jk'),
  beat: function (c) { var i, G = K.G, P0 = [];
    c.hits(function (x, y) { P0.push([(x - c.ux) * 16, (y - c.uy) * 16]); bits(c, x, y, [JK.dust, JK.st], 4); }, 6);
    c3keep(c, 'jk', c.fx('c2jk_bash', { x: c.o[0] + cos(c.a0) * 5, y: c.o[1] + sin(c.a0) * 5, an: c.a0, pts: P0, ox2: (c.ux - c.o[0] - cos(c.a0) * 5) * 16, oy2: (c.uy - c.o[1] - sin(c.a0) * 5) * 16, dur: 0.4 }));
    c.boom('shieldSlam').shake(0.24).stop(0.05).light(c.cx, c.cy, 38, JK.st, 0.5, 0.3); G.buzz(c, 30);
    for (i = 1; i <= n; i++) (function (i) { c.at(ev * i, function (c2) { if (c.jkCut) return; var B2 = c.u.sk2S && (c.u.sk2S.jk_edge || c.u.sk2S.jk_edge2), P = B2 && B2.p || [c.ux + c.s0, c.uy], fin = i === n;
      if (fin) c2.at(0.35, function (c3) { if (c.jkCut) return; c3.sfx('shieldSlam').shake(0.2); c3keep(c, 'jk', c3.fx('a2jk_phalanx', { B: (big ? 1.6 : 1), x: P[0], y: P[1], big: big, dur: big ? 5 : 4.4 })); G.buzz(c3, [20, 30, 20, 30, 20, 30, 20]); if (big) c3.at(b0.unw(1.5, (big ? 1.6 : 1)), function (c4) { if (!c.jkCut) { c4.boom('shieldSlam').shake(0.44); G.buzz(c4, 90); } }); }); if (fin) { c3keep(c, 'jk', c2.fx('a2jk_seal', { x: P[0], y: P[1], R: big ? 82 : 70, dur: 4.5 })); c3keep(c, 'jk', c2.fx('a2jk_forge', { x: P[0], y: P[1], R: big ? 82 : 70, big: big, dur: 1.6 })); c2.sfx('fire'); c3keep(c, 'jk', c2.fx('jk_notch', { x: P[0], y: P[1], r: big ? 17 : 14, dur: 2.6 })); c3keep(c, 'jk', c2.fx('jk_slam', { x: P[0], y: P[1], dur: 0.8 })); c3keep(c, 'jk', c2.fx('c2jk_after', { x: P[0], y: P[1], dur: 2.6 })); c2.at(0.22, function (c3) { if (!c.jkCut) c3.shake(0.2); }); }
      c2.boom('shieldSlam').shake(fin ? 0.42 : 0.2 + i * 0.05).stop(fin ? 0.08 : 0.03); bits(c, P[0], P[1], [JK.y, JK.st, JK.dust], 5); G.buzz(c2, fin ? 30 : 24); if (fin) c3fin(c2, 'jk', JK.st); }); })(i);
    if (big) c.at(ev * n + 0.3, function (c2) { if (c.jkCut) return; c2.sfx('shieldUp'); c3keep(c, 'jk', c2.fx('jk_stand', { x: c.ux + c.s0 * 0.9, y: c.uy, dur: 1.1 })); }); } }); });

// ───────── 옐레나 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 덫이 놓일 자리가 먼저 어두워지며 점으로 찍힌다. 조끼는 세 겹으로 칠하고 주머니마다 풀빛 불이 켜진다. 단추 덫은 빛 꼬리를 끌고 날아가고,
//   터지면 덫과 덫 사이를 전기 줄이 이어 거미줄이 되며 풀빛 물결이 화면 끝까지 퍼진다. 각성의 자세는 인물 대신 연막통과 큰 연기로 바꿨다
var YE = { ink: '#1c2814', vest: '#6c7c48', vl: '#a8b878', vd: '#465230', g: '#b8f060', lit: '#f8ffd8', st: '#9ca490', smoke: '#c8ccbc', k: '#0a1206' };
function yeBtn(g, G, on) {      // 납작한 단추 덫 (8.9.34 다시 그렸다): 어두운 쇠 몸 세 겹, 테를 도는 풀빛 불, 단춧구멍 넷과 가운데 불
  var i; dk(g, YE.ink, '#2c3424', 0, 1.1, 7.6, 7.6, 2.4); disc(g, '#5c6850', 0, 0, 7.2, 7.2); disc(g, '#8c987c', -1, -1.2, 5.6, 5); disc(g, '#5c6850', 0.6, 0.8, 5, 4.6); disc(g, '#c4ccb4', -3, -3.4, 2.4, 1.4);
  g.strokeStyle = on > 0 ? '#d8ff40' : '#3c4830'; g.lineWidth = 1.1; ell(g, 0, 0, 5.4, 5.4); g.stroke(); if (on > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= on; g.strokeStyle = YE.g; g.lineWidth = 2.6; ell(g, 0, 0, 5.4, 5.4); g.stroke(); g.restore(); }
  for (i = 0; i < 4; i++) disc(g, YE.ink, cos(i * PI / 2 + PI / 4) * 2.7, sin(i * PI / 2 + PI / 4) * 2.7, 0.8);
  if (on > 0) { G.glow(g, 0, 0, 8, '#d8ff40', on * 0.7); disc(g, '#f0ff80', 0, 0, 1.5); disc(g, W, -0.3, -0.3, 0.7); } else disc(g, '#3c4830', 0, 0, 1.3); }
function c2yeRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
function c2yeVest(g, G, el) {      // 조끼: 어깨끈과 브이 목, 둥근 밑단, 허리끈과 지퍼. 세 줄 주머니의 덮개가 하나씩 젖혀지며 안에서 풀빛이 샌다
  var i; g.lineJoin = 'round'; g.lineCap = 'round';
  [-1, 1].forEach(function (s) { g.save(); g.scale(s, 1);
    g.beginPath(); g.moveTo(1, -7); g.lineTo(6, -21); g.quadraticCurveTo(10, -25, 15, -22.4); g.quadraticCurveTo(14, -14, 18.4, -9); g.quadraticCurveTo(21, 2, 20, 15); g.quadraticCurveTo(12, 19.6, 1, 18.6); g.closePath(); g.lineWidth = 2.8; g.strokeStyle = YE.ink; g.stroke(); g.fillStyle = YE.vest; g.fill();
    g.save(); g.clip(); disc(g, YE.vd, 10, 20, 14, 7); disc(g, YE.vd, 22, 2, 4, 14); disc(g, YE.vl, 10, -22, 5.4, 4); g.fillStyle = YE.vl; g.beginPath(); g.moveTo(1, -7); g.lineTo(6, -21); g.lineTo(8.4, -20); g.lineTo(3.4, -6); g.closePath(); g.fill(); g.fillStyle = '#3a4428'; g.fillRect(1, 10.6, 20, 3); g.fillStyle = '#8c9c60'; g.fillRect(1, 10.6, 20, 0.8); g.restore();
    pk(g, YE.ink, '#c8b868', [[15.4, 9.8], [18.6, 9.8], [18.6, 14.4], [15.4, 14.4]], 1); g.restore(); });
  bf(g, YE.ink, [[0, -7], [0, 18.4]], 1.1); bf(g, '#d8c878', [[0, -6], [0, 17.6]], 0.36); disc(g, '#f0e4a0', 0, -5.4, 1.1, 1.4);
  for (i = 0; i < 6; i++) { var X1 = i % 2 ? 10.4 : -10.4, Y1 = -10.6 + Math.floor(i / 2) * 9.2 - (i > 3 ? 1.6 : 0), op = X.ease(sg(el, 0.06 + i * 0.06, 0.14 + i * 0.06)), z = (el - 0.06 - i * 0.06) / 0.2, w = i > 3 ? 6.4 : 5.6;
    c2yeRR(g, X1 - w, Y1 - 1.6, w * 2, 6.6, 1.6); g.lineWidth = 1.5; g.strokeStyle = YE.ink; g.stroke(); g.fillStyle = '#7c8c54'; g.fill(); g.fillStyle = YE.vl; g.fillRect(X1 - w + 1, Y1 - 0.4, w * 2 - 2, 1.5); g.fillStyle = '#56622e'; g.fillRect(X1 - w + 1, Y1 + 3, w * 2 - 2, 1.4);
    if (op > 0) { g.fillStyle = '#10180a'; g.fillRect(X1 - w + 1, Y1 - 1.2, w * 2 - 2, 2.2 * op); G.glow(g, X1, Y1 - 0.4, 6 * op, YE.g, 0.9 * op); }
    g.save(); g.translate(X1, Y1 - 1.8); g.scale(1, 1 - 1.75 * op); c2yeRR(g, -w - 0.6, 0, w * 2 + 1.2, 3.4, 1.4); g.lineWidth = 1.4; g.strokeStyle = YE.ink; g.stroke(); g.fillStyle = op > 0.5 ? YE.vd : YE.vest; g.fill(); g.restore(); disc(g, op > 0.5 ? W : '#c8b868', X1, Y1 + 0.4 - 4.4 * op, 0.8);
    if (z > 0 && z < 1) G.flare(g, X1, Y1 - 3, 9 * (1 - z), YE.lit, 1 - z, 0.3); }
}
kind('ye_trap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 붙은 납작한 단추. 가운데 불이 밝게 깜빡이고 빛 고리가 퍼진다
  var G = K.G; if (!G) return; var a = min(1, f * p.dur / 0.25, (1 - f) * p.dur / 0.2), t = V.calmN ? 0.2 : (time * 0.9 + p.sd * 0.37) % 1, k = V.calmN ? 0.8 : t < 0.5 ? 1 : 0.3;
  g.save(); g.globalAlpha *= a; G.shadow(g, x, y - 3, 9, 0.4); G.ring(g, x, y, 6 + t * 10, YE.g, (1 - t) * 0.7, { w: 1.1, sq: 0.6, core: false }); put(g, x, y, 1, 0.62, 0, function () { yeBtn(g, G, k); }); g.restore();
} });
kind('ye_trap_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 봉오리처럼 솟아 감싸는 전기 그물
  var G = K.G; if (!G) return; var o = X.ease(sg(f, 0, 0.4)), a = 1 - sg(f, 0.6, 1), i, j, sd = V.calmN ? 3 : Math.floor(f * p.dur * 18), z = p.z || 1, R = 15 * z, H = 32 * z;
  g.save(); g.globalAlpha *= a; G.glow(g, x, y - 6, R * 1.6 * o, YE.g, 0.18); G.pool(g, x, y + 4, R * 1.5, YE.g, 0.5);
  for (i = 0; i < 6; i++) { var b = i * PI / 3, px = x, py = y + 7; for (j = 1; j <= 5; j++) { var v = j / 5 * o, r = R * sin(PI * min(1, v * 0.86 + 0.14)), nx = x + cos(b) * r, ny = y + 7 + sin(b) * r * 0.4 - v * H; G.bolt(g, px, py, nx, ny, YE.g, 0.6, sd + i * 7 + j, { jit: 1.6, segs: 2, w: 0.6, fork: 0 }); px = nx; py = ny; } }
  for (j = 1; j < 4; j++) { var h = j / 4 * o, rr = R * sin(PI * (h * 0.86 + 0.14)); G.ring(g, x, y + 7 - h * H, rr, YE.g, 0.8, { w: 0.9, sq: 0.34 }); }
  if (f < 0.3) { G.flare(g, x, y - 8, R * 0.7 * (1 - f), YE.g, (1 - f / 0.3) * 0.45, 0.4); G.ring(g, x, y + 6, R * (0.5 + 2.4 * f / 0.3), YE.g, 1 - f / 0.3, { w: 2 }); } if (!V.lite) G.sparks(g, x, y - 8, f, 5, YE.lit, { n: 8, r: R * 1.8, up: 0.5, len: 6 });
  g.restore();
} });
kind('ye_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 덫이 놓일 자리: 어두워진 풀밭과 깜빡이는 점. 터진 뒤에는 덫 사이를 전기 줄이 이어 거미줄이 된다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.12, 1), o = G.out(el * 3), web = el - p.go, sd = V.calmN ? 3 : Math.floor(el * 14), Q = p.Q, i, j, hot = web < 0 ? 0 : 1 - u01(web / (p.dur - p.go - 0.3)); y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, 72 * o, YE.k, 0.9, 0.62); G.soft(g, x, y, 50 * o, YE.k, 0.8, 0.62); G.ring(g, x, y, 40 * (1.4 - 0.4 * o), YE.g, 0.4, { w: 1, sq: 0.62 });
  for (i = 0; i < Q.length; i++) { var px = x + Q[i][0], py = y + Q[i][1], bl = V.calmN ? 1 : 0.5 + 0.5 * sin(el * 14 + i * 2); var zq = u01((el - 0.05 - i * 0.05) / 0.16); G.soft(g, px, py, 12, YE.k, 0.7 * zq, 0.6); if (web < 0 && zq > 0) { var rq = 8 * (2 - G.back(zq)), kq; G.ring(g, px, py, rq, YE.g, 0.85 * zq, { w: 1.4, sq: 0.6, core: false }); g.save(); g.translate(px, py); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= zq * (0.5 + 0.5 * bl); g.strokeStyle = YE.g; g.lineWidth = 1.2; for (kq = 0; kq < 4; kq++) { g.beginPath(); g.moveTo(cos(kq * PI / 2) * rq * 0.7, sin(kq * PI / 2) * rq * 0.7); g.lineTo(cos(kq * PI / 2) * rq * 1.3, sin(kq * PI / 2) * rq * 1.3); g.stroke(); } g.restore(); G.glow(g, px, py, 3, YE.lit, bl * zq); } }
  if (web >= 0 && hot > 0) { for (i = 0; i < Q.length; i++) for (j = i + 1; j < Q.length; j++) { if (Math.hypot(Q[i][0] - Q[j][0], Q[i][1] - Q[j][1]) > 26 || (V.lite && (i + j) % 2)) continue; if (hs(i * 7 + j, sd) > 0.3 + 0.7 * hot) continue; G.bolt(g, x + Q[i][0], y + Q[i][1], x + Q[j][0], y + Q[j][1], (i + j) % 2 ? YE.g : YE.lit, 0.9 * hot, sd + i * 5 + j, { jit: 3, segs: 4, w: 0.9, fork: 0 }); }
    G.pool(g, x, y - 4, 50, YE.g, 0.45 * hot); G.embers(g, x, y, 84, 34, G.t(V, time) * 1.3, 4, YE.g, V.lite ? 4 : 9, hot); }
  g.restore();
} });
kind('c2ye_chain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 덫이 차례로 터진다: 한 자리씩 풀빛 불꽃이 솟고, 앞 덫에서 다음 덫으로 굵은 전기 줄이 건너간다 (한 조각이 모두 그린다)
  var G = K.G; if (!G) return; var el = f * p.dur, Q = p.Q, i, sd = V.calmN ? 3 : Math.floor(el * 20); y += 5;
  for (i = 0; i < Q.length; i++) { var z = (el - i * 0.07) / 0.34; if (z <= 0 || z >= 1) continue; var px = x + Q[i][0], py = y + Q[i][1], fa = (1 - z) * (1 - z);
    if (i) G.bolt(g, x + Q[i - 1][0], y + Q[i - 1][1] - 3, px, py - 3, YE.lit, fa, sd + i * 3, { jit: 4, segs: 5, w: 2.2 * (1 - z) + 0.6, fork: 1 });
    G.pillar(g, px, py + 2, 4 * (1 - z) + 1, 30 * G.out(z * 2.5), YE.g, fa * 0.7); G.ring(g, px, py, 5 + 17 * G.out(z), YE.g, fa, { w: 2.2 * (1 - z) + 0.5, sq: 0.6 }); G.glow(g, px, py - 4, 6, YE.g, fa * 0.5);
    G.bolt(g, px, py, px + (hs(i, 3) - 0.5) * 16, py - 24 - 8 * hs(i, 5), YE.lit, fa, sd + i, { jit: 4, segs: 4, w: 1.2, fork: 1 }); if (!V.lite) G.sparks(g, px, py - 4, z, i + 4, YE.lit, { n: 5, r: 18, up: 0.8, len: 5 }); }
} });
kind('ye_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 풀빛 물결이 화면 끝까지 퍼진다
  var G = K.G; if (!G) return; var far = V.W / (V.k || 2) * 0.75, o = G.out(f), i, sd = V.calmN ? 3 : Math.floor(f * p.dur * 20); y += 4;
  for (i = 0; i < 3; i++) { var z = u01(f * 1.2 - i * 0.13); if (z > 0 && z < 1) G.ring(g, x, y, 12 + far * G.out(z) * (1 - i * 0.18), i % 2 ? YE.lit : YE.g, (1 - z) * (1 - z), { w: (3.4 - i) * (1 - z) + 0.6, sq: 0.6 }); }
  if (f < 0.6) for (i = 0; i < (V.lite ? 4 : 8); i++) { var b = i * PI / 4 + 0.3, r0 = 14 + far * 0.5 * o, r1 = r0 + 26; G.bolt(g, x + cos(b) * r0, y + sin(b) * r0 * 0.6, x + cos(b + 0.14) * r1, y + sin(b + 0.14) * r1 * 0.6, YE.g, (1 - f / 0.6) * 0.9, sd + i, { jit: 4, segs: 4, w: 1, fork: 1 }); }
} });
kind('ye_vest', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 주머니가 줄줄이 달린 조끼. 주머니마다 하나씩 열려 단추가 빛 꼬리를 끌고 날아간다
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), i, n = p.n, pop = G.back(u01(el / 0.18));
  g.save(); g.globalAlpha *= a;
  put(g, x - p.s * 4, y - 20, pop * 0.78, pop * 0.78, V.calmN ? 0 : sin(el * 5) * 0.03, function () { G.soft(g, 0, 2, 30, YE.k, 0.6, 0.8); G.glow(g, 0, 0, 30, YE.g, 0.2); c2yeVest(g, G, el); });
  for (i = 0; i < n; i++) { var t0 = 0.1 + i * 0.05, u = sg(el, t0, p.go); if (!u || u >= 1) continue; var q = p.Q[i % p.Q.length], tx = q[0] * 16 + 8, ty = q[1] * 16 + 11, u0 = max(0, u - 0.12), bx = x + (tx - x) * u, by = y - 24 + (ty - y + 24) * u - sin(PI * u) * 34; G.streak(g, x + (tx - x) * u0, y - 24 + (ty - y + 24) * u0 - sin(PI * u0) * 34, bx, by, 1.8, YE.g, 0.8); put(g, bx, by, 1, Math.abs(cos(u * 11)) * 0.8 + 0.2, u * 6, function () { g.scale(0.72, 0.72); yeBtn(g, G, 1); }); }
  g.restore();
} });
kind('ye_pose', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 연막 덫: 통이 데굴 구르고 큰 연기가 쓰는 이를 삼킨다 (인물은 그리지 않는다)
  var G = K.G; if (!G) return; var el = f * p.dur, roll = u01(el / 0.45), s = sg(f, 0.4, 1), a = 1 - sg(f, 0.85, 1), i, cx = x - p.s * (14 - 14 * G.out(roll)), cy = y + 8 - Math.abs(sin(roll * PI * 2)) * 8 * (1 - roll);
  g.save(); g.globalAlpha *= a;
  if (s < 0.5) { G.shadow(g, cx, y + 5, 7, 0.4); put(g, cx, cy, 1, 1, roll * 7 * p.s, function () { pk(g, YE.ink, YE.st, [[-6, -3.4], [6, -3.4], [6, 3.4], [-6, 3.4]], 1.8); poly(g, '#d8dccc', [[-5, -2.6], [5, -2.6], [5, -1], [-5, -1]]); poly(g, '#646c5c', [[-5, 1.4], [5, 1.4], [5, 2.6], [-5, 2.6]]); poly(g, YE.g, [[-1.4, -3], [1.4, -3], [1.4, 3], [-1.4, 3]]); }); G.glow(g, cx, cy, 6, YE.g, 0.8 * (V.calmN ? 1 : 0.5 + 0.5 * sin(el * 30))); }
  if (s) { for (i = 0; i < 3; i++) { var q = u01(s * 1.15 - i * 0.12); if (q > 0) G.dust(g, x + (i - 1) * 13, y + 4 - i * 5, q, 4 + i, 0.95 * (1 - q * q), i !== 1 ? false : true, ['#7c8470', '#c8ccbc', '#f4f6ea']); } G.glow(g, x, y - 6, 30, YE.g, 0.3 * (1 - s)); }
  g.restore();
} });
// 끝내기: 덫들이 큰 거미줄 하나로 이어진다. 땅에 여덟 줄기와 나선이 깔리고, 줄마다 전기 알갱이가 달린다. 줄기 끝은 하늘의 한 점으로 모여 빛의 천막이 된다
kind('a2ye_web', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 둘레에 흩어져 박힌 전기 말뚝을 꺾인 전깃줄이 이웃끼리 잇는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01((el - 0.4) / 1.8), R = p.R, t = V.calmN ? 0 : el, n = V.lite ? 6 : 9, i, j, N = []; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 1.7, YE.k, 0.8, 0.6); var A0 = g.globalAlpha; for (i = 0; i < n; i++) { var b = i / n * PI * 2 + 0.5 * hs(i, 3), r = R * (0.66 + 0.5 * hs(i, 5)); N.push([x + cos(b) * r, y + sin(b) * r * 0.58, i]); }
  for (i = 0; i < n; i++) { var A = N[i], B = N[(i + 1) % n], k = u01((el - i * 0.04) / 0.12), m = 6, C = [[A[0], A[1] - 11]], bx = (A[0] + B[0]) / 2, by = (A[1] + B[1]) / 2, fl = hs(i, Math.floor(t * 9)) > 0.22 ? 1 : 0.35; if (!k) continue; for (j = 1; j < m; j++) { var v = j / m, e = (j % 2 ? 1 : -1) * (4 + 7 * hs(i * 7 + j, 9)); C.push([A[0] + (B[0] - A[0]) * v * k + e * 0.5, A[1] - 11 + (B[1] - A[1]) * v * k + e]); } C.push([A[0] + (B[0] - A[0]) * k, A[1] - 11 + (B[1] - A[1]) * k]); g.globalAlpha = A0 * 0.5; bf(g, '#02060a', C.map(function (o) { return [o[0], o[1] + 11]; }), 1.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A0 * fl * (0.3 + 0.3 * hot); bf(g, YE.g, C, 3.2); g.globalAlpha = A0 * fl * (0.55 + 0.45 * hot); bf(g, YE.lit, C, 0.9); g.globalCompositeOperation = 'source-over'; }
  g.globalAlpha = A0; N.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var i = o[2], dn = u01((el - i * 0.04) / 0.1), h = (1 - dn * dn) * 60; G.shadow(g, o[0], o[1] + 1, 8, 0.5); pk(g, YE.k, '#4c5458', [[o[0] - 3.4, o[1] + 2 - h], [o[0] - 2.4, o[1] - 12 - h], [o[0] + 2.4, o[1] - 12 - h], [o[0] + 3.4, o[1] + 2 - h]], 2); bf(g, '#a8b4b8', [[o[0] - 1, o[1] - 10 - h], [o[0] - 1.6, o[1] - h]], 0.6); disc(g, YE.k, o[0], o[1] - 14 - h, 4); disc(g, YE.g, o[0], o[1] - 14 - h, 2.8); disc(g, '#ffffff', o[0] - 0.7, o[1] - 14.8 - h, 1); G.glow(g, o[0], o[1] - 14 - h, 11, YE.g, 0.4 + 0.4 * hot); }); g.restore();
} });
kind('a2ye_tent', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 0.6) / 0.6), R = p.R, n = 5, i, j, up = G.out(el / 0.3), sd = V.calmN ? 3 : Math.floor(el * 14), ty = S.top + 30, hot = 1 - u01((el - 0.5) / 0.9), t = V.calmN ? 0 : el; y += 6; g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var b = i / n * PI * 2 + 0.2 + (hs(i, 3) - 0.5) * 0.2, k = R * 1.06 * (0.9 + 0.2 * hs(i, 5)), bx = x + cos(b) * k, by = y + sin(b) * k * 0.6, fr = sin(b) > 0 ? 0.5 : 0.8; G.bolt(g, bx, by, bx + (x - bx) * up, by + (ty - by) * up, YE.g, fr * (0.5 + 0.5 * hot), (i % 3 ? 0 : sd) + i * 7, { jit: 5, segs: 9, w: 0.7 + 1 * hot, fork: hot > 0.3 ? 1 : 0 }); }
  if (up > 0.9) { for (j = 1; j < 4; j++) { var v = (j / 4 + t * 0.35) % 1; G.ring(g, x, y + (ty - y) * v, R * 1.02 * (1 - v), YE.g, sin(PI * v) * 0.7, { w: 1.3, sq: 0.5 }); } G.orb(g, x, ty, 5 + 2 * sin(t * 17), YE.g, 0.9); G.flare(g, x, ty, 18 + 16 * hot, YE.lit, 0.8, t); for (i = 0; i < 4; i++) G.bolt(g, x, ty, x + (hs(i, sd) - 0.5) * 90, ty + (hs(i, sd + 5) - 0.3) * 50, YE.lit, 0.7, sd + i, { jit: 6, segs: 5, w: 0.9, fork: 1 }); }
  if (hot > 0 && el > 0.3 && el < 0.9) { var h = (el - 0.3) / 0.6; G.beam(g, x, ty, x, y - 4, 7 * (1 - h) + 0.5, YE.g, 1 - h, t); G.ring(g, x, y, 14 + 180 * G.out(h), YE.lit, 1 - h, { w: 4 * (1 - h) + 0.8, sq: 0.6 }); } g.restore();
} });
function yeJar() { return b0.bake('yeJar', 90, 130, function (q) {      // 반딧불이를 담은 유리병 (원점 45, 120). 빛은 따로 켠다
  q.translate(45, 120); q.lineJoin = 'round'; q.strokeStyle = '#142414'; q.lineWidth = 5; q.beginPath(); q.moveTo(-22, -84); q.quadraticCurveTo(-34, -76, -34, -60); q.lineTo(-34, -12); q.quadraticCurveTo(-34, 0, -22, 0); q.lineTo(22, 0); q.quadraticCurveTo(34, 0, 34, -12); q.lineTo(34, -60); q.quadraticCurveTo(34, -76, 22, -84); q.closePath(); q.fillStyle = '#b8e8d050'; q.fill(); q.stroke(); q.strokeStyle = '#ffffffd0'; q.lineWidth = 4; q.beginPath(); q.moveTo(-25, -60); q.lineTo(-25, -18); q.stroke(); q.strokeStyle = '#142414'; q.lineWidth = 5; q.fillStyle = '#48803c'; q.beginPath(); q.moveTo(-28, -3); q.quadraticCurveTo(-14, -26, -8, -4); q.quadraticCurveTo(4, -30, 12, -4); q.quadraticCurveTo(22, -20, 28, -3); q.closePath(); q.fill(); q.fillStyle = '#d8a848'; q.fillRect(-26, -100, 52, 17); q.strokeRect(-26, -100, 52, 17); q.fillStyle = '#fff0a8'; q.fillRect(-22, -97, 44, 4); }); }
function yeTree() { return b0.bake('yeTree', 300, 260, function (q) {      // 밤의 큰 나무와 타이어 그네 (원점 120, 248)
  q.translate(120, 248); q.lineJoin = q.lineCap = 'round'; q.strokeStyle = '#101c14'; q.lineWidth = 40; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(-8, -70, 4, -130); q.stroke(); q.lineWidth = 22; q.beginPath(); q.moveTo(0, -96); q.quadraticCurveTo(50, -128, 118, -120); q.stroke(); q.strokeStyle = '#6c4c30'; q.lineWidth = 31; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(-8, -70, 4, -130); q.stroke(); q.lineWidth = 13; q.beginPath(); q.moveTo(0, -96); q.quadraticCurveTo(50, -128, 118, -120); q.stroke(); q.strokeStyle = '#9c7048'; q.lineWidth = 6; q.beginPath(); q.moveTo(-9, -8); q.quadraticCurveTo(-15, -70, -4, -122); q.stroke(); [[5, '#101c14', 0, 0], [0, '#1c5830', 0, 0], [-8, '#349048', -5, -8], [-17, '#70c860', -9, -14]].forEach(function (m) { q.fillStyle = m[1]; [[-66, -150, 38], [-24, -192, 46], [36, -190, 44], [88, -156, 38], [0, -154, 46], [56, -148, 36]].forEach(function (o) { for (var i = 0; i < 9; i++) { var a = i * 0.698 + o[0]; q.beginPath(); q.arc(o[0] + m[2] + cos(a) * o[2] * 0.62, o[1] + m[3] + sin(a) * o[2] * 0.5, max(2, o[2] * 0.42 + m[0]), 0, PI * 2); q.fill(); } q.beginPath(); q.arc(o[0] + m[2], o[1] + m[3], max(2, o[2] * 0.7 + m[0]), 0, PI * 2); q.fill(); }); }); }); }
// 끝내기: 어릴 때 살던 집의 뒷마당. 둘레에 반딧불이 유리병이 놓이고 하얀 나무 울타리가 선다. 각성은 뒤에 그네 달린 큰 나무가 서고, 뚜껑이 열리며 반딧불이 수백 마리가 소용돌이쳐 오른다
kind('a2ye_yard', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 3) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var S = b0.scr(V), n = V.lite ? 6 : 9, nf = V.lite ? 16 : 34, open = p.big ? G.back((t - 0.85) / 0.25) : 0, I = b0.ring(x, y, n, 82, 50, 0.35).map(function (o) { return [o[0], o[1], o[2], 1]; }).concat(b0.ring(x, y, nf, 106, 67, 0).map(function (o) { return [o[0], o[1], o[2], 0]; })).sort(function (A, B) { return A[1] - B[1]; }); G.soft(g, x, y, 128, '#0c2414', 0.6, 0.62); G.glow(g, x, y, 100, '#c0ff60', 0.22, 0.6); if (p.big) { var ut = G.back((t - 0.1) / 0.45), tx = x - 30, ty = y - 40; if (t > 0.1) { G.shadow(g, tx, ty, 36, 0.5); b0.stamp(g, yeTree(), tx, ty + 2, 120, 248, 0.01 * sin(tm * 1.4), 0.46 * (1.3 - 0.3 * min(1, ut)), 0.46 * ut); if (ut > 0.8) { var sa = 0.42 * sin(tm * 2.6), ax = tx + 46, ay = ty - 52, ex = ax + sin(sa) * 34, ey = ay + cos(sa) * 34; bf(g, '#281c10', [[ax, ay], [ex, ey - 6]], 1.3); bf(g, '#d8b878', [[ax, ay], [ex, ey - 6]], 0.6); g.lineWidth = 5.4; g.strokeStyle = '#0c1010'; g.beginPath(); g.ellipse(ex, ey, 6.2, 7.6, sa, 0, PI * 2); g.stroke(); g.lineWidth = 1.2; g.strokeStyle = '#78888c'; g.beginPath(); g.ellipse(ex, ey, 7.6, 9, sa, 3.4, 5.2); g.stroke(); } } }
  I.forEach(function (o) { var k = o[2], T, u; if (!o[3]) { T = 0.1 + (k / nf) * 0.5; u = G.back((t - T) / 0.2); if (t < T) return; var h = 17 * u * (o[1] < y ? 1 : 0.8), b = (k + 1) / nf * PI * 2, nx = x + cos(b) * 106, ny = y + sin(b) * 67; bf(g, '#283428', [[o[0], o[1] - h * 0.62], [nx, ny - h * 0.62]], 2); bf(g, '#e8f0e0', [[o[0], o[1] - h * 0.62], [nx, ny - h * 0.62]], 1.1); pk(g, '#283428', '#fbfff4', [[o[0] - 3.3, o[1]], [o[0] - 3.3, o[1] - h], [o[0], o[1] - h - 4.4], [o[0] + 3.3, o[1] - h], [o[0] + 3.3, o[1]]], 1.3); return; } T = 0.05 + k * 0.05; u = (t - T) / 0.22; if (u <= 0) return; var z = o[1] < y ? 0.36 : 0.3, hh = u < 1 ? -70 * (1 - u * u) : 0, tw = 0.7 + 0.3 * sin(tm * 3 + k * 1.7); G.shadow(g, o[0], o[1] + 1, 12, 0.4); G.glow(g, o[0], o[1] - 42 * z + hh, 34, '#d8ff60', tw); b0.stamp(g, yeJar(), o[0], o[1] + 2 + hh, 45, 120, 0, z); for (j = 0; j < 5; j++) { var fx = o[0] + 20 * z * sin(tm * (1.3 + hs(j, k)) + j * 2), fy = o[1] - (40 + 24 * sin(tm * (1.1 + hs(j, k + 3)) + j)) * z + hh; G.glow(g, fx, fy, 6, '#e0ff70', 1); disc(g, '#ffffe0', fx, fy, 1.2); } }); var m = V.lite ? 20 : p.big ? 130 : 44; for (i = 0; i < m; i++) { var px, py, a2; if (p.big && i > 30) { var q = (t - 0.9 - hs(i, 2) * 0.9) / 2.6; if (q <= 0) continue; q = V.calmN ? hs(i, 9) : q % 1; var an = i * 2.4 + q * 7, r = 82 - 40 * sin(PI * q) + 16 * q; px = x + cos(an) * r; py = y - 6 + sin(an) * r * 0.45 - (y - S.top - 6) * q; a2 = sin(PI * q); } else { px = x + cos(i * 2.4) * (34 + 76 * hs(i, 3)) + 7 * sin(tm * 1.2 + i); py = y - 12 + sin(i * 2.4) * (20 + 48 * hs(i, 3)) + 7 * sin(tm * 1.6 + i * 2); a2 = Math.pow(max(0, sin(tm * 2 + i * 1.7)), 1.5) * u01(t * 2); } if (a2 < 0.06) continue; G.glow(g, px, py, 9, '#d0ff58', a2); disc(g, '#ffffd8', px, py, 1.3 * a2); } g.restore();
} });
two('yelena', function (id, big, B) { var S = DS.SKILLS[DS.wiUlt(id, big)], n = S.eff.filter(function (e) { return e.t === 'wTrap'; })[0].n, e = B[B.length - 1]; reg(id, big, { motion: big ? '덫을 깔고 멋진 자세 뒤 연막' : '조끼 주머니에서 단추 덫 던지기',
  cast: function (c) { if (K.G && K.G.warm) K.G.warm(c, [function () { yeJar(); }, function () { if (big) yeTree(); }]); con(c); var q = marks(c)[0] || [c.cx, c.cy], R = [[0, 0], [-1, 0], [1, 0], [0, 1], [0, -1], [-1, 1]].slice(0, n); c.ye = []; c.dim(big ? 1.8 : 0.9).castPose(YE.g).sfx('open'); K.G.buzz(c, 14);
    c3keep(c, 'ye', c.fx('ye_field', { x: q[0], y: q[1], Q: R.map(function (r) { return [r[0] * 16, r[1] * 16]; }), go: e, dur: e + 2.4 }));
    c3keep(c, 'ye', c.fx('ye_vest', { x: c.o[0], y: c.o[1], s: c.s0, n: n, Q: R.map(function (r) { return [q[0] + r[0], q[1] + r[1]]; }), go: e - 0.02, dur: e + 0.12 }));
    c3keep(c, 'ye', c.fx('c3_glyph', { x: q[0], y: q[1], txt: '찌릿', T: big ? B : [e - 0.22, e], cols: [YE.g, YE.lit], sz: 13, last: 1.4, up: 58, dk: YE.k, dur: e + 1.3 }));
    [0.12, 0.2, 0.28, 0.36].forEach(function (t) { c.at(t, function (c2) { if (!c.yeCut) { c2.sfx('tellTick'); K.G.buzz(c2, 8); } }); });
    if (big) c.at(B[1] - 0.2, function (c2) { if (!c.yeCut) c3keep(c, 'ye', c2.fx('ye_pose', { x: c.o[0], y: c.o[1], s: c.s0, dur: 1.5 })); }); },
  cancel: c3cut('ye'),
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy], G = K.G;
    if (L) c.at(0.36, function (c2) { if (c.yeCut) return; c2.sfx('tap').sfx('wind'); c3keep(c, 'ye', c2.fx('a2ye_yard', { x: q[0], y: q[1], big: big, dur: 4.5 })); G.buzz(c2, [12, 30, 12, 30, 12]); if (big) c2.at(0.88, function (c3) { if (!c.yeCut) { c3.sfx('magic').sfx('holy'); G.buzz(c3, [10, 20, 10, 20, 10, 20, 10]); } }); }); if (L) { c3keep(c, 'ye', c.fx('a2ye_web', { x: q[0], y: q[1], R: big ? 92 : 78, dur: 2 })); c3keep(c, 'ye', c.fx('a2ye_tent', { x: q[0], y: q[1], R: big ? 92 : 78, dur: big ? 1.5 : 1.3 })); c.at(0.3, function (c2) { if (c.yeCut) return; c2.boom('thunder').shake(0.34).light(q[0], q[1], 50, YE.g, 0.8, 0.4); G.buzz(c2, [60, 30, 80]); }); c3keep(c, 'ye', c.fx('ye_wave', { x: q[0], y: q[1], dur: 0.75 })); c3keep(c, 'ye', c.fx('c2ye_chain', { x: q[0], y: q[1], Q: [[0, 0], [-1, 0], [0, -1], [1, 0], [0, 1], [-1, 1]].slice(0, n).map(function (r) { return [r[0] * 16, r[1] * 16]; }), dur: 0.8 })); [0.07, 0.14, 0.21, 0.28].forEach(function (t) { c.at(t, function (c2) { if (!c.yeCut) { c2.sfx('zap'); K.G.buzz(c2, 10); } }); }); }
    c3keep(c, 'ye', c.fx('ye_trap_go', { x: q[0], y: q[1], z: L ? 1.35 : 1, dur: L ? 0.8 : 0.55 }));
    c.boom('zap').shake(L ? 0.3 : 0.16).stop(L ? 0.06 : 0.02).light(q[0], q[1], 32, YE.g, 0.6, 0.3); bits(c, q[0], q[1], [YE.g, YE.lit], 5); G.buzz(c, 24);
    if (L) { c3fin(c, 'ye', YE.g); [0.1, 0.22].forEach(function (t) { c.at(t, function (c2) { if (!c.yeCut) c2.sfx('zap').flash(YE.lit, 0.04); }); }); } } }); });

// ───────── 센트리 ─────────
// 8.9.32 다시 그렸다 (붓은 K.G): 사람 모습은 거두고 두 주먹으로 바꿨다. 금빛 주먹(그림판 fx-palmwind) 뒤에는 작은 해가, 똑같이 생긴 새까만 주먹 뒤에는 보랏빛 테의 검은 해가 뜬다.
//   바닥은 반은 금빛, 반은 어둠. 번갈아 치다가 한 점에서 만나면 화면이 반은 환하게 반은 까맣게 갈라지고, 가운데로 흰 빛줄기가 화면 위 끝까지 선다. 금 간 자리는 반쪽만 빛난다
var SE = { ink: '#2c1c08', y: '#ffd040', hot: '#fffbe0', o: '#ff9c28', k: '#08060c', kl: '#584c78', v: '#9a7cff' };
function lone(g, C, R, ar) { [[R, 2.2], [C, 0]].forEach(function (m) { [[0, -52, 13], [-9, -34, 8], [10 + ar * 4, -38, 8]].forEach(function (q, k) { bf(g, m[0], [[q[0] * 0.5, 2], [q[0] - 3, q[1] * 0.45], [q[0] + 4, q[1] * 0.75], [q[0] + (k ? 2 : -2), q[1] - m[1]]], function (v) { return (q[2] * Math.pow(1 - v, 0.75) * (0.75 + 0.5 * sin(PI * v)) + 0.3) + m[1]; }); }); }); }      // 사람 꼴이 아니라 선 채로 타는 까만 불꽃
var seInk = null;
function seFist(g, G, x, y, s, R, dark, a) {      // 구워 둔 주먹 (오른쪽을 본다). 까만 쪽은 같은 그림을 한 번 어둡게 물들여 둔다
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null, iw = R * 2.7, ih = iw * 117 / 157, src = im, sx = 161, sy = 182;
  if (im && dark) { if (!seInk && typeof document !== 'undefined') { seInk = document.createElement('canvas'); seInk.width = 157; seInk.height = 117; var q = seInk.getContext('2d'); q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(16,6,40,0.94)'; q.fillRect(0, 0, 157, 117); } src = seInk; sx = 0; sy = 0; }
  G.glow(g, x, y, R * 2, dark ? SE.v : SE.y, a * (dark ? 0.5 : 0.7));
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, 1);
  if (src) { g.imageSmoothingEnabled = true; g.drawImage(src, sx, sy, 157, 117, -iw * 0.56, -ih / 2, iw, ih); }
  else { [[dark ? SE.kl : SE.o, 1.12], [dark ? SE.k : SE.y, 1], [dark ? '#181028' : SE.hot, 0.6]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); g.ellipse(0, 0, R * m[1], R * 0.8 * m[1], 0, 0, PI * 2); g.fill(); }); }
  g.restore();
}
function seSun(g, G, x, y, R, dark, a, t) { if (dark) { G.glow(g, x, y, R * 1.9, SE.v, a * 0.45); G.soft(g, x, y, R * 1.5, SE.k, a); G.soft(g, x, y, R * 1.1, SE.k, a); G.ring(g, x, y, R * 0.8, SE.v, a * 0.9, { w: 1.6, sq: 1, core: false }); } else { G.lines(g, x, y, R * 0.9, R * 2, 12, 3 + Math.floor(t * 6), SE.y, a * 0.5, 1); G.orb(g, x, y, R * 0.7, SE.y, a); } }
kind('se_two', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 금빛 주먹과 새까만 주먹. 똑같은 자세로 번갈아 치다, 마지막은 함께
  var G = K.G; if (!G) return; var el = f * p.dur, q = U.follow(V, p), a = min(1, f * 8) * min(1, (1 - f) * 5), up = X.ease(sg(el, 0.08, p.ts[0] - 0.05)), n = p.ts.length, t = V.calmN ? 0 : el, R = p.big ? 17 : 15, cy = q[1] - 8;
  g.save(); g.globalAlpha *= a;
  [1, 0].forEach(function (z) { var pu = 0, hitT = -1; p.ts.forEach(function (T, i) { var me = i === n - 1 ? 1 : i % 2 === z; if (!me) return; pu = max(pu, el < T ? sg(el, T - 0.1, T) : 1 - sg(el, T + 0.05, T + 0.2)); if (el >= T && el < T + 0.24 && i < n - 1) hitT = (el - T) / 0.24; });
    var s = z ? -p.s : p.s, ap = z ? up : min(1, f * 9), k = pu * pu, bx = q[0] - s * (44 - k * 26), by = cy + (z ? 0 : 0);
    seSun(g, G, q[0] - s * 52, cy - 16, 13, z, ap, t);
    if (pu > 0.05) { G.streak(g, bx - s * (26 + 20 * pu), by - 5, bx - s * 8, by - 2, 3, z ? SE.v : SE.y, 0.6 * pu * ap); G.streak(g, bx - s * (22 + 16 * pu), by + 6, bx - s * 8, by + 3, 2.2, z ? SE.kl : SE.o, 0.5 * pu * ap); }
    seFist(g, G, bx, by + (1 - ap) * 14, s, R * (0.8 + 0.2 * ap) * (1 + 0.12 * k), z, ap);
    if (hitT >= 0) { if (z) { G.soft(g, q[0], cy, 20 * (0.6 + hitT), SE.k, (1 - hitT) * 0.8); G.ring(g, q[0], cy, 8 + 22 * G.out(hitT), SE.v, (1 - hitT), { w: 2.2, sq: 1 }); G.lines(g, q[0], cy, 8, 26 + 14 * hitT, 8, 5, SE.v, (1 - hitT) * 0.7, 1); } else { G.hit(g, q[0], cy, 15, hitT, SE.y, 3); if (!V.lite) G.sparks(g, q[0], cy, hitT, 5, SE.hot, { n: 7, r: 24, len: 6 }); } }
  });
  g.restore();
} });
kind('se_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바닥: 반은 금빛, 반은 어둠. 끝난 뒤에는 금 간 자리가 반쪽만 빛나다 식는다
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, a = c3env(el, p.dur, 0.15, 1.2), o = G.out(el * 3), fin = el - p.tE, hot = fin < 0 ? 0 : 1 - u01(fin / 1.7), s = p.s, R = p.r, i; x = q[0]; y = q[1] + 9;
  g.save(); g.globalAlpha *= a;
  G.soft(g, x + s * 24, y, 58 * o, SE.k, 0.95, 0.6); G.soft(g, x + s * 30, y, 40 * o, SE.k, 0.9, 0.6); G.glow(g, x - s * 26, y, 56 * o, SE.y, 0.4, 0.6); G.glow(g, x - s * 20, y, 30 * o, SE.hot, 0.3, 0.6);
  if (fin < 0) { G.ring(g, x, y, 44 * (1.4 - 0.4 * o), SE.y, 0.4, { w: 1, sq: 0.6 }); G.embers(g, x - s * 30, y, 50, 30, G.t(V, time) * 1.2, 3, SE.y, V.lite ? 3 : 6, 0.8); }
  else { var w = G.out(fin * 6); G.soft(g, x, y, R * 2.6, SE.k, 1, 0.6); G.soft(g, x, y, R * 1.8, SE.k, 0.9, 0.6); G.crack(g, x, y - 4, R * w, 7, 0.95, null);
    if (hot > 0) { g.save(); g.beginPath(); g.rect(s > 0 ? x - 200 : x, y - 100, 200, 200); g.clip(); G.crack(g, x, y - 4, R * w, 7, 0.95, SE.y); G.embers(g, x - s * R * 0.6, y, R * 1.3, 38, G.t(V, time) * 1.4, 4, SE.hot, V.lite ? 4 : 9, hot); g.restore(); }
    var z = u01(fin / (p.dur - p.tE - 0.2)); G.puff(g, x + s * R * 0.6, y - 2, z, 9, '#120c24', 0.8, { n: 7, r: R, s: 11, rise: 22 });  }
  g.restore();
} });
kind('se_stand', { L: 1, draw: function (g, p, f, time, V, x, y) { var w = V.vu[p.uid], o = X.ease(sg(f, 0, 0.6)); if (w) w.alpha = max(0.02, sg(f, 0.4, 0.8)); g.globalAlpha = 0.8 * (1 - sg(f, 0.7, 1)); disc(g, SE.k, x, y + 6, 18 * (1 - o * 0.4), 7); put(g, x, y + 7, 1, o * 0.7, 0, function () { g.globalAlpha = 1 - sg(f, 0.6, 1); lone(g, SE.k, SE.kl, 0); }); g.globalAlpha = 1; } });
kind('se_both', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 점에서 만난다: 화면이 반은 환하게 반은 까맣게 갈라지고, 가운데로 흰 빛줄기가 선다
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, o = G.out(f * 2.2), a = 1 - sg(f, 0.35, 1), i, k, s = p.s, far = V.W / (V.k || 2), top = V.cam.y - 10, veil = 1 - u01(el / 0.45); x = q[0]; y = q[1] - 6;
  if (veil > 0) { G.soft(g, x + s * far * 0.42, y, far * 0.8, SE.k, veil); G.soft(g, x + s * far * 0.36, y, far * 0.6, SE.k, veil); G.soft(g, x + s * far * 0.3, y, far * 0.45, SE.k, veil); G.glow(g, x - s * far * 0.42, y, far * 0.7, SE.y, veil * 0.6); G.glow(g, x - s * far * 0.3, y, far * 0.4, SE.hot, veil * 0.5); }      // 화면이 둘로 갈라진다
  [0, 1].forEach(function (z) { g.save(); g.beginPath(); g.rect((z ? s > 0 : s < 0) ? x : x - 160, y - 160, 160, 320); g.clip();
    if (z) { G.soft(g, x, y, p.r * 1.7 * o, SE.k, a); G.soft(g, x, y, p.r * 1.2 * o, '#1c1040', a); } else { G.glow(g, x, y, p.r * 1.9 * o, SE.o, a); G.glow(g, x, y, p.r * 1.2 * o, SE.hot, a); }
    g.globalAlpha = 1; if (z) { G.ring(g, x, y, p.r * (0.5 + 1.6 * o), SE.v, a * 0.9, { w: 2.4, sq: 1 }); G.lines(g, x, y, p.r * 0.9, p.r * (1.5 + o), 9, 4, SE.v, a * 0.6, 1); } else { G.glow(g, x, y, p.r * 1.6, SE.y, a * 0.6); G.ring(g, x, y, p.r * (0.5 + 1.6 * o), SE.hot, a * 0.9, { w: 2.4, sq: 1 }); G.lines(g, x, y, p.r * 0.9, p.r * (1.5 + o), 9, 4, SE.hot, a * 0.7, 1); }
    g.restore(); });
  G.pillar(g, x, y + 12, 5 + 9 * (1 - f), (y - top) * G.out(el * 6), W, (1 - u01((el - 0.15) / (p.dur - 0.15))) * 0.95);      // 가운데의 흰 빛줄기
  G.ring(g, x, y + 10, 12 + far * 0.6 * G.out(f), SE.hot, (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.6 });
  if (p.big) for (k = 0; k < 6; k++) { var c = k * PI / 3 + 0.3, d = p.r * (0.8 + o * 0.7), dz = cos(c) * s > 0; seSun(g, G, x + cos(c) * d, y + sin(c) * d * 0.8, 7 * (1 - f * 0.6), dz, a, 0); }
  if (!V.lite) { G.sparks(g, x - s * 6, y, f, 6, SE.hot, { n: 10, r: p.r * 1.6, up: 0.5, len: 8 }); G.debris(g, x + s * 6, y + 8, f, 8, '#2c2048', { n: 7, r: p.r * 1.3, h: 24, s: 3, dark: '#000000' }); }
} });
// 끝내기: 해가 먹힌다. 화면 위에 까만 해가 뜨고 둘레로 금빛 불꽃이 너울거린다. 가장자리에서 빛 한 점이 반지의 보석처럼 번쩍인다
kind('a2se_dusk', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var S = b0.scr(V), el = f * p.dur, a = min(1, el / 0.3) * (1 - u01((el - p.dur + 1.5) / 1.5)), R = p.r, t = V.calmN ? 0 : el, i, b; y += 7; g.save(); g.globalAlpha = a * 0.78; g.fillStyle = '#08041a'; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a;
  var cool = 1 - 0.68 * u01((el - 1.7) / 1); G.glow(g, x, y, R * 1.7, SE.o, 0.55 * cool, 0.58); G.glow(g, x, y, R * 1.25, SE.y, 0.4 * cool, 0.58); g.save(); g.translate(x, y); g.scale(1, 0.58); g.fillStyle = '#050309'; g.beginPath(); g.arc(0, 0, R * 0.82 * G.back(el / 0.4), 0, PI * 2); g.fill(); var gr = g.createRadialGradient(0, 0, 0, 0, 0, R * 0.82); gr.addColorStop(0, '#3c2478c0'); gr.addColorStop(1, '#3c247800'); g.fillStyle = gr; g.fill(); g.restore();
  for (i = 0; i < (V.lite ? 12 : 30); i++) { b = i / 30 * PI * 2 + t * 0.25; var l = R * (0.2 + 0.34 * Math.pow(0.5 + 0.5 * sin(i * 2.7 + t * 2.2), 2)), r0 = R * 0.84; G.streak(g, x + cos(b + 0.12) * (r0 + l), y + sin(b + 0.12) * (r0 + l) * 0.58, x + cos(b) * r0, y + sin(b) * r0 * 0.58, 2 * (0.5 + 0.5 * cool), i % 3 ? SE.y : SE.hot, 0.8 * cool); } G.ring(g, x, y, R * 0.83, SE.hot, 0.95 * cool, { w: 2.6, sq: 0.58 });
  for (i = 0; i < 12; i++) { var q = (t * 0.45 + hs(i, 3)) % 1, bb = hs(i, 5) * PI * 2; G.glow(g, x + cos(bb) * R * (1 - q) * 1.3, y + sin(bb) * R * (1 - q) * 0.75 - 6 * q, 3.4, i % 2 ? SE.y : SE.v, sin(PI * q)); } g.restore();      // 빛이 까만 자리로 빨려 든다
} });
kind('a2se_eclipse', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 하늘이 한가운데서 갈라진다. 한쪽에서는 금빛 불길이, 다른 쪽에서는 보랏빛 어둠이 솟아 맞부딪친다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.2) * (1 - u01((el - p.dur + 0.9) / 0.9)), t = V.calmN ? 0.3 : el, H = y - S.top + 24, gw = G.out(el / 0.45) * (1 - 0.35 * u01((el - 1.6) / 1.8)), i, j, d, n = V.lite ? 4 : 8, pu = V.calmN ? 0 : 7 * sin(el * 2.1) * Math.exp(-el * 0.4); y += 4; g.save();
  for (d = -1; d <= 1; d += 2) { var gold = d * p.s < 0; for (var m = 0; m < 3; m++) for (i = n - 1; i >= 0; i--) { var bx = x + pu * 0.4 + d * (5 + i * 88 / n), h = H * gw * (1.02 - 0.5 * i / n) * (0.84 + 0.16 * sin(t * 3.1 + i * 1.9)), w = (17 - i * 0.9) * [1, 0.66, 0.3][m], yb = y + 6 - 38 * Math.sqrt(max(0, 1 - Math.pow((8 + i * 88 / n) / 92, 2))), C = []; for (j = 0; j <= 12; j++) { var v = j / 12; C.push([bx + pu * v + d * 15 * v * v * (i / n) + sin(v * 5 - t * (gold ? 7 : 4) + i * 2 + d) * (4 + 7 * v), yb - h * v]); } g.globalAlpha = a * (gold ? [0.55, 0.75, 0.95] : [0.95, 0.85, 0.9])[m]; bf(g, (gold ? ['#e87818', '#ffb838', '#fff4b8'] : ['#0c0618', '#2c1858', '#8c68f0'])[m], C, function (v) { return w * Math.pow(1 - v, 0.8) * (gold || m < 2 ? 1 : 0.5) + 0.2; }); } }
  g.globalAlpha = a; for (i = 0; i < 3; i++) G.bolt(g, x + pu + (i - 1) * 5, S.top - 20, x + (i - 1) * 3, y, i === 1 ? '#ffffff' : i ? SE.v : SE.y, a * (i === 1 ? 1 : 0.8), i + (V.calmN ? 1 : Math.floor(el * 15)), { jit: 9, segs: 11, w: i === 1 ? 2.2 : 1.5, fork: V.lite ? 0 : 2 }); G.glow(g, x, y - H * 0.42, 44, '#ffffff', a * 0.4 * (1 - u01(el / 2.2))); for (i = 0; i < (V.lite ? 6 : 22); i++) { var q = (t * 0.7 + hs(i, 3)) % 1, sd = i % 2 ? 1 : -1, yy = y - H * (0.12 + 0.8 * hs(i, 5)), xx = x + sd * (4 + 62 * q); g.globalAlpha = a * sin(PI * q); star4(g, (sd * p.s > 0) ? SE.hot : '#c8a8ff', xx, yy - 14 * q, 4.4 * (1 - q * 0.5)); G.glow(g, xx, yy - 14 * q, 7, (sd * p.s > 0) ? SE.y : SE.v, 0.8); } if (el < 0.7) { var z = el / 0.7; g.globalAlpha = 1; G.ring(g, x, y - 20, 14 + 190 * G.out(z), SE.hot, 1 - z, { w: 5 * (1 - z) + 1, sq: 0.8 }); } g.restore(); g.globalAlpha = 1;
} });
two('sentry', function (id, big, B) { var e = B[B.length - 1]; reg(id, big, { motion: big ? '빛과 그림자가 마주 보고 한 점 치기' : '일어선 그림자와 함께 치기',
  cast: function (c) { con(c); var q = marks(c)[0] || [c.cx, c.cy, null]; c.se = []; c.dim(e + (big ? 0.8 : 0.15)).castPose(SE.y).sfx('charge'); K.G.buzz(c, 16);
    c3keep(c, 'se', c.fx('se_floor', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, tE: e, r: big ? 40 : 30, dur: e + 2.5 }));
    c3keep(c, 'se', c.fx('se_two', { L: 0, x: c.o[0], y: c.o[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, big: big, ts: B, dur: e + 0.3 }));
    c3keep(c, 'se', c.fx('c3_glyph', { x: q[0], y: q[1], txt: big ? '빛밤쾅' : '빛밤', T: big ? [B[0], B[1], B[4]] : B, cols: big ? [SE.y, SE.v, SE.hot] : [SE.y, SE.v], sz: big ? 12 : 14, gap: big ? 15 : 18, last: big ? 1.7 : 1.3, up: -42, dk: SE.k, dur: e + 1.3 })); },
  cancel: c3cut('se'),
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null], dk2 = i % 2, G = K.G;
    if (L) { c3keep(c, 'se', c.fx('a2se_dusk', { lo: !big, x: q[0], y: q[1], r: big ? 78 : 64, dur: 4.3 })); c3keep(c, 'se', c.fx('a2se_eclipse', { x: q[0], y: q[1], s: c.s0, big: big, dur: 3.9 })); } if (L) c3keep(c, 'se', c.fx('se_both', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, big: big, r: big ? 48 : 34, dur: big ? 0.85 : 0.65 }));
    if (L || !big) c.boom(L ? 'boom' : dk2 ? 'dark' : 'holy').shake(L ? (big ? 0.45 : 0.34) : 0.24).stop(L ? 0.08 : 0.04).light(q[0], q[1], 44, SE.y, 0.8, 0.4); else c.sfx(dk2 ? 'dark' : 'punch').shake(0.14).stop(0.02);
    bits(c, q[0], q[1], dk2 && !L ? [SE.k, SE.kl] : [SE.y, SE.hot], L ? 9 : 4); G.buzz(c, 24);
    if (i === B.length - 2) c.at(0.08, function (c2) { if (!c.seCut) { c2.sfx('charge'); G.buzz(c2, [10, 50, 10, 50, 10]); } });
    if (L) c3fin(c, 'se', SE.hot); } }); });
// ── 여는 장면은 영웅마다 제 것 (8.9.33): 공용 길(c3_lane)을 거두고 여섯으로 갈랐다 ──
kind('c2lk_open', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 루크: 칼이 켜지며 발밑에서 푸른 빛이 번져 겨눈 쪽으로 길게 흐른다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.12, 0.4), o = G.out(el * 2.6), t = G.t(V, time), i, q; y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, 60 * o, LK.k, 0.85, 0.6); G.pool(g, x, y - 4, 44 * o, LK.b, 0.7); G.pool(g, x, y - 4, 18, LK.lit, 0.6);
  for (i = 0; i < 3; i++) { q = (el * 0.9 + i / 3) % 1; G.ring(g, x, y, 6 + 50 * q, LK.b, sin(PI * q) * 0.5, { w: 1 }); }
  g.translate(x, y); g.rotate(p.an); G.soft(g, p.D * 0.5 * o, 0, p.D * 0.62 * o + 4, LK.k, 0.8, 26 / (p.D * 0.62 * o + 4)); G.glow(g, p.D * 0.45 * o, 0, p.D * 0.6 * o + 2, LK.b, 0.4, 14 / (p.D * 0.6 * o + 2));
  for (i = 0; i < (V.lite ? 4 : 8); i++) { q = (t * 0.7 + hs(i, 2)) % 1; G.glow(g, p.D * q * o, (hs(i, 4) - 0.5) * 22 * (1 - q * 0.5), 2.2, i % 2 ? LK.lit : LK.b, sin(PI * q) * 0.9); }
  g.restore();
} });
kind('c2ml_open', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 다스 몰: 땅을 긁고 간 자리에 붉은 불꽃이 줄지어 붙는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.08, 0.3), n = V.lite ? 5 : 9, i, t = G.t(V, time); y += 5;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(p.an);
  G.soft(g, p.D / 2, 0, p.D * 0.64, ML.k, 0.9, 30 / (p.D * 0.64));
  [-1, 1].forEach(function (s) { var d = p.D * G.out(el * 3.4); g.strokeStyle = '#0c0204'; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(6, s * p.wd); g.lineTo(d, s * p.wd); g.stroke(); G.streak(g, 6, s * p.wd, d, s * p.wd, 1, ML.r, 0.8); G.flare(g, d, s * p.wd, 7, ML.hot, d < p.D - 1 ? 1 : 0, 0.3); });
  for (i = 0; i < n; i++) { var z = u01((el - 0.05 - i * 0.03) / 0.16), s2 = i % 2 ? 1 : -1; if (z > 0) { g.save(); g.translate(p.D * (i + 0.5) / n, s2 * p.wd); g.rotate(-p.an); G.fire(g, 0, 0, 7, (9 + 5 * hs(i, 3)) * G.back(z), t * 1.3, i, 0.9, ['#c01020', ML.r, ML.hot]); g.restore(); } }
  g.restore();
} });
kind('c2bf_open', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 보바 펫: 조준선이 길을 훑고, 떨굴 자리마다 표적이 찍힌다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.08, 0.3), o = G.out(el * 3), i, n = 6, bl = V.calmN ? 1 : 0.55 + 0.45 * sin(el * 22); y += 5;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(p.an);
  G.soft(g, p.D / 2, 0, p.D * 0.62, '#120a05', 0.8, 28 / (p.D * 0.62));
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = BF.o; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.lineDashOffset = -el * 40; g.beginPath(); g.moveTo(8, 0); g.lineTo(p.D * o, 0); g.stroke(); g.setLineDash([]); g.restore();
  for (i = 0; i < n; i++) { var d = (i + 0.5) / n * p.D, z = u01((el - 0.06 - i * 0.04) / 0.14); if (z <= 0) continue; var r = 9.5 * (2 - G.back(z)); G.soft(g, d, 0, 13, '#120a05', 0.7, 0.6); g.save(); g.translate(d, 0); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.6 + 0.4 * bl; g.strokeStyle = i % 2 ? BF.y : BF.o; g.lineWidth = 2; [0, 1, 2, 3].forEach(function (k) { g.beginPath(); g.arc(0, 0, r, k * PI / 2 + 0.3, k * PI / 2 + PI / 2 - 0.3); g.stroke(); g.beginPath(); g.moveTo(cos(k * PI / 2) * r * 0.5, sin(k * PI / 2) * r * 0.5); g.lineTo(cos(k * PI / 2) * r * 1.35, sin(k * PI / 2) * r * 1.35); g.stroke(); }); g.restore(); G.glow(g, d, 0, 2.4, BF.hot, bl); }
  g.restore();
} });
kind('c2bk_open', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 버키: 쇠팔 둘레에 톱니가 돌며 조여들고, 붉은 조준 한 줄이 적의 가슴에 점을 찍는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.1, 0.12), tx = p.x1 * 16 + 8, ty = p.y1 * 16 - 2, ax = x, ay = y - 12, i, n = 12, step = V.calmN ? 0 : Math.floor(el * 9) * 0.26, R = 30 - 8 * u01(el / p.dur), bl = V.calmN ? 1 : 0.6 + 0.4 * sin(el * 30);
  g.save(); g.globalAlpha *= a;
  G.soft(g, ax, ay + 18, 34, BK.k, 0.7, 0.5);
  g.save(); g.translate(ax, ay); g.scale(1, 0.62); g.rotate(step); g.strokeStyle = BK.ink; g.lineWidth = 4.4; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.strokeStyle = BK.d; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.strokeStyle = BK.st; g.lineWidth = 0.9; g.beginPath(); g.arc(0, 0, R - 0.8, 0, PI * 2); g.stroke();
  for (i = 0; i < n; i++) { var b = i / n * PI * 2; g.save(); g.rotate(b); pk(g, BK.ink, BK.st, [[R + 1, -2.4], [R + 5.4, -1.6], [R + 5.4, 1.6], [R + 1, 2.4]], 1.2); poly(g, BK.lit, [[R + 1.6, -1.8], [R + 4.6, -1.2], [R + 4.6, -0.2], [R + 1.6, -0.4]]); g.restore(); } g.restore();
  G.streak(g, ax, ay, tx, ty, 0.8, BK.r, 0.9 * bl); G.glow(g, tx, ty, 6, BK.r, bl); G.glow(g, tx, ty, 2, W, 1); G.ring(g, tx, ty, 9 - 3 * sin(el * 8), BK.r, 0.6, { w: 0.9, sq: 1, core: false });
  g.restore();
} });
kind('c2rg_open', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 레드 가디언: 달려올 길에 둥근 배의 그림자가 먼저 깔린다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.15, 0.3), o = G.out(el * 2.4), i, t = G.t(V, time), pl = V.calmN ? 0 : sin(el * 9) * 0.06; y += 6;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(p.an);
  for (i = 0; i < 4; i++) { var d = p.D * (0.16 + i * 0.27) * o, r = (19 - i * 3) * (1 + pl); G.soft(g, d, 0, r * 1.7, '#0c0604', 1, 0.62); g.fillStyle = 'rgba(14,6,4,' + (0.6 - i * 0.08) + ')'; g.beginPath(); g.ellipse(d, 0, r, r * 0.56, 0, 0, PI * 2); g.fill(); }
  G.ring(g, p.D * 0.94 * o, 0, 15, RG.y, 0.55, { w: 1.2, sq: 0.56 }); for (i = 0; i < (V.lite ? 3 : 6); i++) { var q = (t * 0.9 + hs(i, 3)) % 1; G.soft(g, p.D * hs(i, 5), (hs(i, 7) - 0.5) * 26 - q * 6, 3 + 3 * q, RG.dust, 0.5 * sin(PI * q)); }
  g.restore();
} });
kind('c2jk_open', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 존 워커: 방패 모서리로 땅에 선 하나를 긋는다. 긋는 끝에서 불티가 튄다
  var G = K.G; if (!G) return; var el = f * p.dur, a = c3env(el, p.dur, 0.06, 0.3), o = G.out(el / 0.3), d = p.D * o, i; y += 6;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(p.an);
  G.soft(g, d / 2, 0, d * 0.6 + 6, JK.k, 0.85, 20 / (d * 0.6 + 6)); g.lineCap = 'round'; g.strokeStyle = '#05070c'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(6, 0); for (i = 1; i <= 8; i++) g.lineTo(6 + (d - 6) * i / 8, (hs(i, 3) - 0.5) * 1.6); g.stroke(); g.strokeStyle = '#98a4b8'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(6, -1.6); g.lineTo(d, -1.6); g.stroke();
  G.streak(g, 6, 0, d, 0, 1.2, JK.st, 0.7 * (1 - u01((el - 0.3) / 0.4)) + 0.2);
  if (o < 1) { G.flare(g, d, 0, 12, JK.y, 1, 0.3); g.save(); g.translate(d, 0); g.rotate(-p.an); G.sparks(g, 0, 0, (el * 12) % 1, Math.floor(el * 12), JK.y, { n: 6, r: 16, up: 0.8, len: 5 }); g.restore(); }
  for (i = 1; i <= 4; i++) { var tx = p.D * i / 4.4; if (tx < d) { g.strokeStyle = '#05070c'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(tx, -4); g.lineTo(tx + 2, 4); g.stroke(); } }
  g.restore();
} });
})();
