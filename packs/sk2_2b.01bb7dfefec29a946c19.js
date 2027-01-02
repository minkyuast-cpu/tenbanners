

var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, Q = K && K.two; if (!Q) return;
var some = Q.some, foes = Q.foes, hero = Q.hero;
function by(sim, st) { var u = sim.byId[st.by]; return u && !u.dead ? u : null; }


K.state('kt_draw', { every: 0.02, tick: function (sim, u, st) { if (!st.pick) st.pick = [0, 0, 0].map(function () { return Math.floor(sim.rand() * 3) % 3; }); } });
K.state('kt_tip', { end: function (sim, v, st, why) { var u = by(sim, st), D = u && K.has(u, 'kt_draw'); if (why === 'dead' || !D || !D.pick) return; var k = D.pick[st.e.i], z = D.pick[0] === D.pick[1] && D.pick[1] === D.pick[2] ? 2 : 1; if (k === 0) some(sim, u, st, [v], [{ t: 'status', s: 'slow', dur: 6 * z }]); else if (k === 1) K.away(sim, u, v, z); else some(sim, u, st, [v], [{ t: 'gauge', v: -10 * z }]); } });
hero('kate', { arch: 'trick', c: ['#b060e8', '#2c1444', '#fff0ff'],
  base: { name: '뽑고 나서 읽기', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.5, 0.95, 1.4], eff: [{ t: 'dmg', m: 0.74 }, { t: 'wState', s: 'kt_draw', dur: 2, to: 'self' }, { t: 'wState', s: 'kt_tip', dur: 0.06, i: 0 }, { t: 'dmg', m: 0.74, b: 1 }, { t: 'wState', s: 'kt_tip', dur: 0.06, i: 1, b: 1 }, { t: 'dmg', m: 0.74, b: 2 }, { t: 'wState', s: 'kt_tip', dur: 0.06, i: 2, b: 2 }],
    desc: '이름표를 안 보고 화살 셋을 뽑아 적 넷에게 쏜다. 모두 170%. 한 발마다 끈끈이(6초 느리게), 용수철(한 칸 밀기), 비눗방울(게이지 10 깎기) 가운데 하나가 나온다. 셋이 다 같으면 두 배다.' },
  aw: { name: '이번엔 읽고 쏜다', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.45, 0.85, 1.25, 1.95], eff: [{ t: 'dmg', m: 0.6 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'wHold', dur: 0.6, b: 2 }, { t: 'dmg', m: 1.12, b: 3 }, { t: 'knock', n: 1, b: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }],
    desc: '이름표를 읽고 차례대로 쏜다. 끈끈이로 붙이고, 용수철로 띄우고, 비눗방울에 가둔 뒤 바늘로 터뜨린다. 적 넷에게 모두 220%, 8초 느리게 하고 한 칸 밀며 표식을 건다.' } });


hero('shangchi', { arch: 'sweep', c: ['#48a8f0', '#102844', '#fff0c8'],
  base: { name: '팔에서 팔로', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace', beats: [0.45, 0.85], eff: [{ t: 'dmg', m: 0.76, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.76, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'gauge', v: 25, to: 'ally', r: 2, b: 1 }, { t: 'wOrbit', dur: 6, every: 1.5, r: 2, k: 'sc_rings', eff: [{ t: 'dmg', m: 0.28, type: 'magic', stat: 'mix' }], b: 1 }],
    desc: '고리 열 개를 풀어 넓혔다 좁히며 둘레 2칸을 두 번 친다. 모두 기공 110%, 한 칸 밀어낸다. 고리는 6초 동안 나를 따라 맴돌며 1.5초마다 20%씩 더 친다. 둘레 2칸 아군은 게이지 +25.' },
  aw: { name: '바람을 안는 법', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace', beats: [0.5, 0.95, 1.6], eff: [{ t: 'dmg', m: 0.68, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.68, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 1.05, type: 'magic', stat: 'mix', b: 2 }, { t: 'knock', n: 2, b: 2 }, { t: 'status', s: 'slow', dur: 6, b: 2 }, { t: 'gauge', v: 35, to: 'ally', r: 3, b: 2 }, { t: 'wOrbit', dur: 8, every: 1.6, r: 2, k: 'sc_rings2', eff: [{ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }], b: 2 }],
    desc: '힘을 빼고 고리를 두 겹으로 돌린다. 둘레 2칸을 세 번 쳐 모두 기공 135%, 두 칸 밀고 6초 느리게 한다. 고리는 8초 동안 나를 따라 맴돌며 1.6초마다 25%씩 더 친다. 둘레 3칸 아군은 게이지 +35.' } });


hero('peggy', { arch: 'hymn', c: ['#e04848', '#2c1c24', '#fff0d0'],
  base: { name: '첫째, 둘째, 셋째', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.45, 0.85, 1.25], eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, b: 2 }, { t: 'cleanse' }, { t: 'gauge', v: 25, b: 1 }],
    desc: '지도를 펴고 짧게 명령한다. 첫째, 모든 아군의 상태 이상을 푼다. 둘째, 게이지 +25. 셋째, 공격을 12초 동안 20% 올린다. 말한 대로 된다.' },
  aw: { name: '늦었지만 한 곡', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.4, 0.75, 1.1, 1.8, 2.5], eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14, b: 2 }, { t: 'cleanse' }, { t: 'gauge', v: 35, b: 1 }, { t: 'heal', m: 0.6, b: 3 }, { t: 'heal', m: 0.6, b: 4 }],
    desc: '명령 셋으로 모든 아군의 상태 이상을 풀고 게이지 +35, 공격을 14초 동안 25% 올린다. 그리고 낡은 전축을 튼다. 한 곡이 흐르는 동안 두 번, 모두 마공의 120%만큼 회복한다.' } });


hero('gamora', { arch: 'flurry', c: ['#58d8a0', '#103028', '#f0fff4'],
  base: { name: '한 마디씩', tg: 'enemy', rng: [1, 2], side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.35, 0.65, 1.1], eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 1.05, b: 1 }, { t: 'dmg', m: 1.6, b: 2 }, { t: 'knock', n: 2, b: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 2 }],
    desc: '접힌 칼을 한 마디씩 펴며 한 적을 앞에서, 옆에서, 뒤에서 벤다. 2칸 안의 적 하나에게 세 번 모두 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.' },
  aw: { name: '소리 없는 끝마디', tg: 'enemy', rng: [1, 2], side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.4, 0.62, 0.84, 1.06, 1.75], eff: [{ t: 'dmg', m: 0.72 }, { t: 'dmg', m: 0.72, b: 1 }, { t: 'dmg', m: 0.72, b: 2 }, { t: 'dmg', m: 0.72, b: 3 }, { t: 'dmg', m: 1.68, b: 4 }, { t: 'knock', n: 2, b: 4 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 4 }, { t: 'gauge', v: -30, b: 4 }],
    desc: '불이 꺼진 어둠 속에서 칼 펴는 소리만 난다. 2칸 안의 적 하나를 네 번 베고 크게 한 번 더 가른다. 모두 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } });


K.pet('vk_horse', { size: 1.6, name: '날개 말', base: 'm_griffin', sprite: 'sk2_vk_horse', hp: 1.1, c: ['#a8d8ff', '#1c2c4c', '#ffffff'] });
K.pet('vk_horse2', { size: 1.7, name: '날개 말', base: 'm_griffin', sprite: 'sk2_vk_horse', hp: 1.3, c: ['#a8d8ff', '#1c2c4c', '#ffffff'], pulse: { every: 5, r: 2, aid: [{ t: 'buff', s: 'shd', m: 0.22, stat: 'atk', dur: 6 }], k: 'vk_veil', dur: 0.9 } });
hero('valkyrie', { arch: 'beast', c: ['#a8d8ff', '#1c2c4c', '#ffffff'],
  base: { name: '하얀 날개', tg: 'dir', len: 6, ride: 'save', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.62], eff: [{ t: 'dmg', m: 2.0 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'gauge', v: 25, to: 'ally', r: 2 }, { t: 'wPet', pet: 'vk_horse', n: 1, dur: 12, k: 0.8, ka: 0.8, kh: 0.8 }],
    desc: '날개 달린 하얀 말을 불러 직선 6칸을 내리꽂아 200%, 표식 8초(받는 피해 +20%). 둘레 2칸 아군의 게이지 +25. 말은 12초 남아 발굽으로 싸운다.' },
  aw: { name: '빛으로 된 언니들', tg: 'dir', len: 6, ride: 'save', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.7, 1.2], eff: [{ t: 'dmg', m: 0.95 }, { t: 'dmg', m: 1.65, b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 1 }, { t: 'gauge', v: 40, to: 'ally', r: 3, b: 1 }, { t: 'wPet', pet: 'vk_horse2', n: 1, dur: 14, k: 0.8, ka: 0.78, kh: 0.9, b: 1 }],
    desc: '빛으로 된 언니들과 직선 6칸을 내리꽂아 두 번 모두 245%, 표식 10초(+25%). 둘레 3칸 아군의 게이지 +40. 날개 말이 14초 남아 싸우고 아군을 덮어 준다.' } });


function star(name, every, m, r) { K.state(name, { every: every, k: 'cr_glow', tick: function (sim, u, st) { var L = foes(sim, u, 7); if (!L.length) return; st.n++; st.shot = [L[0].x, L[0].y]; st.at = sim.t; K.sub(sim, u, st.sid, L[0], { r: r, eff: [{ t: 'dmg', m: m }] }); } }); }
star('cr_star', 1.6, 0.42, 1); star('cr_star2', 1.6, 0.42, 1);
hero('carol', { arch: 'form', c: ['#ffc848', '#4c1c38', '#fffbe0'],
  base: { name: '별을 켜다', tg: 'tile', rng: [2, 6], area: 'r2', side: 'enemy', fx: 'meteor', ic: 'meteor', beats: [0.8, 1.1], eff: [{ t: 'dmg', m: 0.72 }, { t: 'dmg', m: 0.88, b: 1 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 1 }, { t: 'wState', s: 'cr_star', dur: 8.1, to: 'self', b: 1 }, { t: 'wForm', dur: 8, r: 1, k: 'cr_none', hit: [{ t: 'dmg', m: 0.1 }], b: 1 }],
    desc: '두 주먹에 별빛을 모아 2~6칸 밖, 둘레 2칸에 두 번 쏘아 모두 155%와 화상 6초. 그 뒤 8초 동안 몸이 별처럼 타올라 1.6초마다 가까운 적과 그 곁에 빛줄기를 쏜다. 한 줄기에 40%.' },
  aw: { name: '작은 해 하나', tg: 'tile', rng: [2, 6], area: 'r2', side: 'enemy', fx: 'meteor', ic: 'meteor', beats: [0.6, 0.9, 1.75], eff: [{ t: 'dmg', m: 0.52 }, { t: 'dmg', m: 0.52, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }, { t: 'wState', s: 'cr_star2', dur: 9.7, to: 'self', b: 2 }, { t: 'wForm', dur: 9.6, r: 1, k: 'cr_none', hit: [{ t: 'dmg', m: 0.1 }], b: 2 }],
    desc: '하늘에 빛의 고리를 그리고 그 가운데를 온몸으로 뚫는다. 둘레 2칸에 세 번 모두 205%, 화상과 표식 8초. 그 뒤 10초 가까이 1.6초마다 빛줄기를 쏜다. 한 줄기에 40%.' } });


hero('quill', { arch: 'hymn', c: ['#ff5c98', '#28143c', '#fff0a0'],
  base: { name: '한쪽 면', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'retreat', beats: [0.5, 0.9, 1.3, 1.7], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.68, b: 3 }, { t: 'status', s: 'slow', dur: 6, b: 3 }, { t: 'buff', s: 'quick', p: 30, dur: 10, to: 'self', b: 3 }],
    desc: '이어폰을 꽂고 노래를 튼다. 쿵 하면 왼손, 짝 하면 오른손. 네 박자에 맞춰 적 넷을 쏘아 모두 200%. 6초 느리게 한다. 신이 나서 10초 동안 내 행동 소모가 30% 준다.' },
  aw: { name: '뒤집어 다른 면', tg: 'multi', area: 'single', n: 6, side: 'enemy', fx: 'arrow', ic: 'retreat', beats: [0.45, 0.75, 1.05, 1.35, 1.65, 2.3], eff: [{ t: 'dmg', m: 0.42 }, { t: 'dmg', m: 0.42, b: 1 }, { t: 'dmg', m: 0.42, b: 2 }, { t: 'dmg', m: 0.42, b: 3 }, { t: 'dmg', m: 0.42, b: 4 }, { t: 'dmg', m: 0.9, b: 5 }, { t: 'status', s: 'slow', dur: 8, b: 5 }, { t: 'buff', s: 'quick', p: 40, dur: 12, to: 'self', b: 5 }],
    desc: '테이프를 뒤집는다. 더 신나는 곡이다. 다섯 박자를 쏘고, 끝박에 떠올라 두 총을 모아 쏜다. 적 여섯에게 모두 240%, 8초 느리게 한다. 12초 동안 내 행동 소모가 40% 준다.' } });


K.pet('rc_turret', { size: 1.5, name: '고철 포탑', base: 'm_archer', still: true, over: { rng: [1, 5], kite: 0, mv: 9 }, sprite: 'sk2_rc_turret', hp: 1.2, c: ['#ffa040', '#2c2420', '#fff0a8'], rise: 'rc_build', end: { r: 2, eff: [{ t: 'dmg', m: 1.12 }, { t: 'status', s: 'burn', dur: 8, p: 2 }], k: 'rc_boom', dur: 0.9 } });
K.pet('rc_turret2', { size: 1.7, name: '포신 셋 포탑', base: 'm_archer', still: true, over: { rng: [1, 6], kite: 0, mv: 9 }, sprite: 'sk2_rc_turret2', hp: 1.4, c: ['#ffa040', '#2c2420', '#fff0a8'], rise: 'rc_build', end: { r: 2, eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.85 }, { t: 'status', s: 'burn', dur: 10, p: 3 }, { t: 'gauge', v: -30 }], k: 'rc_boom', dur: 1.2 } });
hero('rocket', { arch: 'turret', c: ['#ffa040', '#2c2420', '#fff0a8'],
  base: { name: '고철 한 자루', tg: 'tile', rng: [2, 7], area: 'r2', side: 'enemy', fx: 'arrowRain', ic: 'volley', beats: [0.9], eff: [{ t: 'dmg', m: 0.35 }, { t: 'wPet', pet: 'rc_turret', n: 1, dur: 10, at: 'aim', k: 0.8, ka: 1.02, kh: 0.9 }],
    desc: '2~7칸 밖에 고철 자루를 던져 포탑을 세운다. 떨어지며 둘레 2칸에 35%. 포탑은 10초 동안 저 혼자 쏘다가, 다 되면 부풀어 터져 둘레 2칸에 110%와 화상 8초. 부서져도 터진다.' },
  aw: { name: '만지지 마', tg: 'tile', rng: [2, 7], area: 'r2', side: 'enemy', fx: 'arrowRain', ic: 'volley', beats: [0.9], eff: [{ t: 'dmg', m: 0.45 }, { t: 'wPet', pet: 'rc_turret2', n: 1, dur: 12, at: 'aim', k: 0.9, ka: 1.08, kh: 1 }],
    desc: '남은 부품을 몽땅 끼운 포신 셋짜리 포탑을 세운다. 떨어지며 둘레 2칸에 45%. 12초 동안 쏘다가 두 번 겹쳐 터져 둘레 2칸에 모두 165%, 화상 10초, 게이지를 30 깎는다. 만지지 마.' } });


K.state('wd_pin', { k: 'wd_dot', end: function (sim, v, st, why) { var u = by(sim, st); if (why === 'dead' || !u) return; some(sim, u, st, [v], [{ t: 'dmg', m: 1.32, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }]); } });
K.state('wd_pin2', { k: 'wd_dot', every: 1.1, tick: function (sim, v, st) { var u = by(sim, st); if (!u || st.n) return; st.n = 1; some(sim, u, st, [v], [{ t: 'dmg', m: 0.85, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 10 }]); }, end: function (sim, v, st, why) { var u = by(sim, st); if (why === 'dead' || !u) return; some(sim, u, st, [v], [{ t: 'dmg', m: 0.98, type: 'magic', stat: 'mix' }, { t: 'gauge', v: -40 }]); } });
hero('widow', { arch: 'mark', c: ['#f04858', '#1c1020', '#c8f0ff'],
  base: { name: '이미 붙였어', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.6], eff: [{ t: 'dmg', m: 0.5, type: 'magic', stat: 'mix' }, { t: 'wState', s: 'wd_pin', dur: 1.6, half: 0 }],
    desc: '적들 사이를 그냥 걸어 지나간다. 둘레 3칸 적에게 45%. 장갑을 고쳐 끼면 목덜미에 붙여 둔 침이 한꺼번에 울려 125%, 8초 느리게 하고 게이지를 30 깎는다. 도망가도 울린다.' },
  aw: { name: '한 번 더 걸어서', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.55, 1.0], eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.35, type: 'magic', stat: 'mix', b: 1 }, { t: 'wState', s: 'wd_pin2', dur: 1.62, half: 0, b: 1 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 1 }],
    desc: '같은 길을 두 번 걸어 침을 둘씩 붙인다. 둘레 3칸 적에게 60%. 침끼리 붉은 실로 이어져 두 번 울린다. 모두 160%, 10초 느리게 하고 게이지를 40 깎는다. 둘레 3칸 아군은 게이지 +20.' } });


hero('mantis', { arch: 'field', c: ['#a8d878', '#28401c', '#fff8d8'],
  base: { name: '솜이불 자리', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', beats: [0.8], zone: { dur: 6, every: 1.9, first: 0.6, k: 'gold', to: 'foe', eff: [{ t: 'gauge', v: -7 }, { t: 'heal', m: 0.44, to: 'ally', r: 2 }] }, eff: [{ t: 'gauge', v: -40 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -20, to: 'ally', r: 2 }],
    desc: '땅을 토닥여 솜꽃 이불을 편다. 둘레 2칸 적을 재워 게이지를 40 깎고 10초 느리게 한다. 이불은 6초 남아 적의 게이지를 세 번 더 깎고, 둘레 2칸 아군을 모두 마공의 130%만큼 회복한다. 아군도 졸려 게이지 -20.' },
  aw: { name: '모두 꿈나라', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', beats: [0.9], zone: { dur: 8, every: 2.1, first: 0.6, k: 'gold', to: 'foe', eff: [{ t: 'gauge', v: -5 }, { t: 'heal', m: 0.43, to: 'ally', r: 3 }] }, eff: [{ t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 12 }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 3 }],
    desc: '달빛 가루를 뿌려 둘레 2칸 적을 깊이 재운다. 게이지를 60 깎고 12초 느리게 한다. 꽃밭은 8초 남아 게이지를 네 번 더 깎고, 둘레 3칸 아군을 모두 마공의 170%만큼 회복한다. 아군 방어 12초 +25%.' } });


hero('wanda', { arch: 'gather', c: ['#ff4868', '#38081c', '#ffd8e0'],
  base: { name: '거꾸로 선 땅', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.55, 1.25], eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'wPullTo', r: 3, n: 1 }, { t: 'wHold', dur: 0.6 }, { t: 'dmg', m: 1.3, type: 'magic', b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 1 }],
    desc: '손을 뒤집으면 돌과 적이 함께 떠오른다. 둘레 3칸 적을 붉은 공처럼 뭉쳤다가 튕겨 낸다. 두 번 모두 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.' },
  aw: { name: '울지 않으려고', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.5, 0.95, 1.4, 2.2], eff: [{ t: 'dmg', m: 0.42, type: 'magic' }, { t: 'dmg', m: 0.42, type: 'magic', b: 1 }, { t: 'wPullTo', r: 3, n: 1, b: 1 }, { t: 'dmg', m: 0.42, type: 'magic', b: 2 }, { t: 'wHold', dur: 0.7, b: 2 }, { t: 'dmg', m: 1.66, type: 'magic', b: 3 }, { t: 'knock', n: 2, b: 3 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 3 }, { t: 'gauge', v: -30, b: 3 }],
    desc: '땅이 조각조각 떠올라 적을 싣고 돈다. 세 번 조인 뒤 한 점에 모아 하얗게 터뜨린다. 둘레 3칸 적에게 모두 마법 270%, 두 칸 밀고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } });


hero('hela', { arch: 'field', c: ['#58e0b0', '#081814', '#d8fff0'],
  base: { name: '칼이 돋는 길', tg: 'dir', len: 6, side: 'enemy', fx: 'dark', ic: 'mark', wx: [{ k: 'busy', v: 1.5 }], beats: [0.5], zone: { dur: 4, every: 1.8, k: 'dark', to: 'foe', eff: [{ t: 'dmg', m: 0.24, type: 'magic' }] }, eff: [{ t: 'dmg', m: 0.76, type: 'magic' }, { t: 'wHold', dur: 1.5 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'status', s: 'mark', dur: 10, p: 30 }],
    desc: '발을 구르면 검은 칼이 줄지어 돋는다. 직선 6칸의 적을 1.5초 박아 두고 75%, 6초 느리게 한다. 10초 동안 받는 피해가 30% 는다. 칼 숲은 4초 남아 안의 적을 두 번 더 찌른다. 쏘고 나서 투구를 고쳐 쓴다.' },
  aw: { name: '검은 옥좌', tg: 'dir', len: 7, side: 'enemy', fx: 'dark', ic: 'mark', wx: [{ k: 'busy', v: 1.5 }], beats: [0.5, 1.5], zone: { dur: 6, every: 1.9, k: 'dark', to: 'foe', eff: [{ t: 'dmg', m: 0.21, type: 'magic' }] }, eff: [{ t: 'dmg', m: 0.42, type: 'magic' }, { t: 'wHold', dur: 1.5 }, { t: 'status', s: 'mark', dur: 12, p: 40 }, { t: 'dmg', m: 0.46, type: 'magic', b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }],
    desc: '칼 숲 끝에 검은 옥좌를 세워 앉는다. 직선 7칸의 적을 1.5초 박아 두고, 숲이 한 번 더 자라 모두 90%, 8초 느리게 한다. 12초 동안 받는 피해가 40% 는다. 숲은 6초 남아 세 번 더 찌른다.' } });


K.state('cw_toss', { end: function (sim, u, st, why) { if (why === 'dead') return; var L = foes(sim, u, 2).filter(function (v) { return v.role !== 'boss' && !v.big; }); if (L.length) K.away(sim, u, L[0], 2); } });
hero('chewie', { arch: 'sweep', c: ['#b87840', '#2c1810', '#ffe8c0'],
  base: { name: '잡히는 대로', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.65, 1.0, 1.35], eff: [{ t: 'dmg', m: 0.72 }, { t: 'dmg', m: 0.72, b: 1 }, { t: 'dmg', m: 1.12, b: 2 }, { t: 'knock', n: 1, b: 2 }, { t: 'wState', s: 'cw_toss', dur: 0.06, to: 'self', b: 2 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self', b: 2 }],
    desc: '악! 크게 우는 것이다! 가까운 적의 발목을 잡고 두 바퀴 돌려 둘레 2칸을 휩쓴다. 모두 220%, 한 칸 밀고 잡힌 적은 더 멀리 던진다. 신이 나서 내 공격이 10초 동안 25% 오른다.' },
  aw: { name: '놓아줄 생각이 없는', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.6, 0.85, 1.1, 1.35, 1.85], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.6, b: 3 }, { t: 'dmg', m: 1.25, b: 4 }, { t: 'knock', n: 2, b: 4 }, { t: 'wState', s: 'cw_toss', dur: 0.06, to: 'self', b: 4 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self', b: 4 }],
    desc: '악! 두 손에 하나씩 잡는 것이다! 회오리가 될 때까지 네 바퀴를 돌리고 던져 버린다. 둘레 2칸에 모두 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다. 놓을 생각이 없는 것이다!' } });


if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  A.add('sk2_vk_horse', { g: 'pet', rim: '#ffffff', glow: function (g) { A.halo(g, 32, 36, 27, '#a8d8ff', 0.3); }, draw: function (g, pose, st) {      // 어깨에서 큰 깃 날개가 난 흰 말. 갈기 끝이 푸르다
    var C = '#f4f8ff', D = '#c0d0e8', B1 = '#6cacf0', N = '#5c4430', s = st === 1 ? 1.6 : st === 2 ? -1.6 : 0, up = pose === 'atk' ? -0.2 : 0, w = pose === 'atk' || pose === 'cast' ? -8 : st === 1 ? 4 : 0;
    if (pose === 'die') { P(g, B([10, 60, 14, 50, 32, 47, 48, 51, 54, 60, 32, 62]), C, 2, 1); P(g, V([20, 50, 6, 44, 24, 56]), D, 1, 0.6); return; }
    g.save(); g.translate(30, 46); g.rotate(up); g.translate(-30, -46);
    P(g, V([26, 32, 10, 18 + w, 2, 22 + w, 4, 28 + w, 0, 31 + w, 6, 36 + w, 5, 40 + w * 0.6, 22, 42]), D, 2, 1);
    P(g, V([13, 38, 4, 42, 2, 54, 8, 50, 12, 46]), B1, 1, 0.8);
    [[18, 48, 15 - s, 60], [24, 49, 25 + s, 60], [40, 48, 39 - s, 60], [44, 46, 47 + s + (pose === 'atk' ? 6 : 0), pose === 'atk' ? 52 : 60]].forEach(function (q, i) { P(g, cap(q[0], q[1], q[2], q[3] - 2, 2.5), i % 2 ? C : D, 1.2, 0.8); P(g, V([q[2] - 2.6, q[3] - 3, q[2] + 2.6, q[3] - 3, q[2] + 3, q[3], q[2] - 3, q[3]]), N, 0.6, 0.4); });
    P(g, B([12, 44, 16, 36, 30, 35, 44, 36, 48, 43, 44, 51, 28, 52, 15, 51]), C, 3, 1.4); P(g, V([38, 40, 46, 20, 53, 17, 53, 26, 49, 40]), C, 2.4, 1.2);
    P(g, V([46, 18, 52, 12, 62, 21, 61, 26, 55, 26, 49, 27]), C, 2, 1.2); P(g, V([48, 15, 49, 7, 52, 13]), C, 1, 0.8); dot(g, 54, 19, 1.4, '#203050');
    P(g, V([46, 12, 40, 18, 42, 22, 36, 26, 39, 30, 34, 36, 42, 36, 48, 24]), B1, 1.4, 1); P(g, V([24, 36, 34, 36, 35, 43, 25, 43]), N, 1.2, 0.8);
    P(g, V([32, 36, 20, 12 + w, 26, 14 + w, 24, 4 + w, 32, 10 + w, 34, 1 + w, 39, 12 + w, 44, 8 + w, 42, 24 + w * 0.4, 38, 38]), C, 2.4, 1.6); line(g, [34, 34, 30, 13 + w], D, 1.2); line(g, [36, 34, 37, 14 + w], D, 1.2);
    g.restore();
  } });
  [['sk2_rc_turret', 1], ['sk2_rc_turret2', 3]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#ffd8a0', draw: function (g, pose) {      // 냄비 몸통에 삐딱한 포신. 다리 셋의 길이가 다 다르다
    var S = '#98a4b0', D = '#5c6874', R = '#c06838', E = '#ffd060', a = pose === 'atk', n = q[1], i;
    if (pose === 'die') { P(g, V([14, 60, 20, 50, 34, 54, 46, 48, 52, 60]), D, 1, 0.6); P(g, el(40, 50, 6, 4), R, 1, 0.6); return; }
    [[26, 46, 14, 60], [32, 48, 34, 61], [40, 44, 52, 57]].forEach(function (l) { P(g, cap(l[0], l[1], l[2], l[3], 1.9), D, 1, 0.6); P(g, el(l[2], l[3], 3, 1.8), R, 0.8, 0.6); });
    g.save(); g.translate(32, 38); g.rotate(-0.1 + (a ? -0.06 : 0)); g.translate(-32, -38);
    for (i = 0; i < n; i++) { var y = 30 + (i - (n - 1) / 2) * 9, k = a ? -4 : 0; P(g, V([36 + k, y - 4, 56 + k, y - 5, 57 + k, y + 5, 36 + k, y + 4]), i % 2 ? R : S, 1.6, 1); P(g, V([55 + k, y - 6.4, 60 + k, y - 6.4, 60 + k, y + 6.4, 55 + k, y + 6.4]), D, 1, 0.8); if (a) { P(g, V([60 + k, y - 4, 72, y, 60 + k, y + 4, 66, y]), E, 0, 0, 0); } }
    P(g, B([14, 34, 16, 24, 32, 21, 46, 25, 47, 38, 42, 47, 22, 48, 15, 43]), S, 3, 1.4); P(g, V([13, 28, 47, 26, 47.6, 31, 13, 33]), R, 1.2, 0.8); dot(g, 22, 39, 3.2, D); dot(g, 22, 39, 1.8, a ? '#fff4c0' : E); dot(g, 36, 41, 1.6, D); dot(g, 41, 37, 1.4, D);
    P(g, cap(18, 24, 8, 12, 1.5), D, 0.8, 0.6); P(g, el(6, 9, 4, 5), S, 1, 0.8); line(g, [28, 22, 26, 12, 30, 8], R, 1.4); dot(g, 30, 7, 2, '#ff5040');
    g.restore();
  } }); });
})();
if (typeof document === 'undefined' && !Q.b) return;
var b0 = Q.b, kind = b0.kind, sg = b0.sg, pts = b0.pts, poly = b0.poly, ell = b0.ell, disc = b0.disc, bf = b0.bf, pk = b0.pk, dk = b0.dk, lim = b0.lim, sil = b0.sil, kn = b0.kn, put = b0.put, star4 = b0.star4, con = b0.con, marks = b0.marks, mid = b0.mid, pals = b0.pals, bits = b0.bits, trail = b0.trail, at = b0.at, volt = b0.volt, zig = b0.zig, puffs = b0.puffs, st = b0.st, hs = b0.hs, u01 = b0.u01, out = b0.out, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, W = '#ffffff', X = b0.X, U = b0.U;
function reg(id, big, o) { K.reg(id, big, o); }
function two(id, fn) { fn(id, false, DS.SKILLS[DS.wiUlt(id, false)].beats); fn(id, true, DS.SKILLS[DS.wiUlt(id, true)].beats); }

function ik(name, L, fn) { kind(name, { L: L, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; g.save(); try { fn(G, g, p, f, time, V, x, y); } finally { g.restore(); } } }); }

function bbScar(G, g, x, y, R, sd, a, col, dark) { if (!(a > 0.01)) return; G.soft(g, x, y + 4, R * 2.7, dark, a, 0.6); G.soft(g, x, y + 4, R * 1.9, dark, a, 0.6); G.crack(g, x, y, R, sd, a, col); }
function bbFade(el, dur, tail) { return 1 - u01((el - (dur - tail)) / tail); }      // 마지막 tail 초에 걸쳐 옅어진다

function bbEnd(c, col, big, flag) { c.flash(W, 0.1).wash(col, big ? 0.1 : 0.08, 0.6); if (K.G) K.G.buzz(c, [80, 40, 150]); c.at(0.2, function () { if (!c[flag]) c.shake(0.16); }); c.at(0.42, function () { if (!c[flag]) c.shake(0.08); }); }
function bbTap(c, x, y, r, col) { c.light(x, y, r, col, 0.7, 0.3); if (K.G) K.G.buzz(c, 24); }      // 박자의 손맛

function bbPop(G, g, x, y, r, f, col, rot) { var a = 1 - u01(f), k = G.out(f); G.glow(g, x, y, r * (0.6 + k * 0.5), col, a * 0.6); G.ring(g, x, y + 3, r * (0.25 + k * 0.9), col, a * a, { w: 2.2 * (1 - f) + 0.5 }); if (f < 0.5) G.flare(g, x, y, r * (0.5 + f), col, 0.9 * (1 - f * 2), rot || 0.4); }
function bbCut(key, flag) { return function (c) { c[flag] = true; (c[key] || []).forEach(function (p) { if (p) p.t = p.dur; }); }; }
function bbSay(c, T, C, d) { return c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, T: T, dur: d || 0.9, s: c.s0, c: C }); }

function bbRock(g, z, C) { pk(g, C[0], C[1], [[-z, -z * 0.4], [z * 0.7, -z * 0.6], [z, z * 0.2], [z * 0.2, z * 1.1], [-z * 0.7, z * 0.7]], 1.6); poly(g, C[2], [[-z, -z * 0.4], [z * 0.7, -z * 0.6], [z * 0.5, z * 0.1], [-z * 0.6, z * 0.3]]); poly(g, C[3], [[-z * 0.8, -z * 0.3], [z * 0.5, -z * 0.5], [z * 0.3, -z * 0.2], [-z * 0.6, -z * 0.05]]); }




var KT = { ink: '#28103c', v: '#a050d8', lit: '#f0c8ff', st: '#e8ecf4', goo: '#8cd850', spr: '#c8d0dc', bub: '#a8f0ff', tag: '#fff4d0', k: '#140828', gooD: '#4c9028', gooL: '#d0ff98' };
var KTC = [KT.goo, KT.spr, KT.bub];
function ktip(g, k) { if (k === 0) { disc(g, KT.ink, 2, 0, 6.4, 5.4); disc(g, KT.gooD, 2, 0.6, 5, 4); disc(g, KT.goo, 1.6, -0.4, 4.4, 3.2); disc(g, W, 0, -1.6, 1.4, 1); } else if (k === 1) { g.strokeStyle = KT.ink; g.lineWidth = 3.2; g.beginPath(); for (var i = 0; i < 9; i++) g[i ? 'lineTo' : 'moveTo'](-2 + i * 1.5, i % 2 ? -4.6 : 4.6); g.stroke(); g.strokeStyle = KT.spr; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = W; g.lineWidth = 0.6; g.stroke(); } else { g.strokeStyle = KT.ink; g.lineWidth = 3; ell(g, 3, 0, 5.4, 5.4); g.stroke(); g.strokeStyle = KT.bub; g.lineWidth = 1.7; g.stroke(); disc(g, W, 1, -2, 1.3, 0.9); } }
function pickOf(V, p, d) { var B = st(V, { tid: p.uid }, 'kt_draw'); if (B && B.pick) p.pk = B.pick[p.im]; return p.pk != null ? p.pk : d; }
function wdFoes4(c) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side !== c.u.side && c.vis(w.x, w.y)) Q.push([w.x, w.y, id]); } return Q.sort(function (a, b) { return Math.hypot(a[0] - c.ux, a[1] - c.uy) - Math.hypot(b[0] - c.ux, b[1] - c.uy); }).slice(0, 4); }      // 쓰는 순간의 가까운 적 넷 (과녁을 미리 보이려고. 맞는 이는 박자에서 다시 읽는다)
function ktArrow(g, l) { bf(g, KT.ink, [[-l, 0], [0, 0]], 1.7); bf(g, '#b89060', [[-l, 0], [0, 0]], 0.8); bf(g, '#e8c898', [[-l, -0.4], [0, -0.4]], 0.3); [-1, 1].forEach(function (s) { pk(g, KT.ink, s > 0 ? KT.v : KT.lit, [[-l, 0], [-l - 4, s * 4.4], [-l + 5, s * 4], [-l + 8, 0]], 1); }); }      // 화살: 자루와 보랏빛 깃
ik('kt_field', 0, function (G, g, p, f, time, V, x, y) {      // 겨눈 적의 발밑마다 보랏빛 과녁. 끝난 뒤에는 떠오르는 비눗방울
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, i, da = b < 0 ? 1 : 1 - u01(b / 0.4), k = G.back(u01(el / 0.3)), L = p.pts.map(function (q) { return wdPos(V, q); }); g.globalAlpha *= u01(el / 0.12);
  L.forEach(function (P, j) { if (da > 0) { G.soft(g, P[0], P[1] + 4, 34, KT.k, 0.75 * da, 0.6); G.ring(g, P[0], P[1] + 4, 15 * k, KT.v, 0.8 * da, { w: 1.6 }); G.ring(g, P[0], P[1] + 4, 8 * k, KT.lit, 0.6 * da, { w: 1.2 }); G.glow(g, P[0], P[1] + 4, 4, W, 0.8 * da, 0.5); }
    if (b >= 0) { var fade = bbFade(el, p.dur, 1.1); G.soft(g, P[0], P[1] + 4, 30, KT.k, 0.6 * fade, 0.6); G.pool(g, P[0], P[1], 16, KT.v, 0.5 * fade); G.embers(g, P[0], P[1] + 2, 26, 44, t * 0.7, 3 + j, j % 2 ? KT.bub : KT.lit, V.lite ? 2 : 4, fade); } });
});
ik('kt_pull', 1, function (G, g, p, f, time, V, x, y) {      // 화살통에서 이름표 달린 화살을 뽑아 든다. 이름표가 팔랑인다
  var u = X.ease(sg(f, 0, 0.5)), a = min(1, f * 9) * min(1, (1 - f) * 7), A = g.globalAlpha, kk = p.known != null ? p.known : pickOf(V, p, 0), show = p.known != null || u > 0.7;
  put(g, x - p.s * 9, y - 16, p.s, 1, 0, function () { g.globalAlpha = A * a; pk(g, KT.ink, KT.v, [[-6, -8], [6, -11], [9, 14], [-3, 17]], 2); poly(g, '#6c2c9c', [[-6, -8], [-1, -9.2], [2, 15.6], [-3, 17]]); poly(g, KT.lit, [[4, -10.4], [6, -11], [9, 14], [7.4, 14.4]]); bf(g, '#e8b850', [[-5.4, -3], [7, -5.6]], 1.1); for (var i = 0; i < 4; i++) bf(g, KT.lit, [[-3 + i * 2.6, -9], [-5 + i * 3.4, -19]], 0.9); });
  put(g, x + p.s * 5, y - 18 - u * 14, p.s, 1, -0.5 + u * 0.3, function () { g.globalAlpha = A * a; g.save(); g.translate(18, 0); ktArrow(g, 38); if (show) { G.glow(g, 2, 0, 12, KTC[kk], 0.7); ktip(g, kk); G.flare(g, 2, 0, 7, W, 0.8 * (1 - f), f * 6); } g.restore(); g.save(); g.translate(-4, 1); g.rotate(1.2 + (V.calmN ? 0 : sin(time * 14) * 0.4)); bf(g, KT.ink, [[0, 0], [5, 0]], 0.6); pk(g, KT.ink, KT.tag, [[5, -4.6], [18, -4.6], [18, 4.6], [5, 4.6]], 1.4); poly(g, '#e0cc98', [[5, 2], [18, 2], [18, 4.6], [5, 4.6]]); g.strokeStyle = KT.v; g.lineWidth = 1.1; g.beginPath(); g.moveTo(8, -1.4); g.lineTo(15, -1.6); g.moveTo(8, 1.2); g.lineTo(13, 1.2); g.stroke(); g.restore(); });
});
ik('kt_shot', 1, function (G, g, p, f, time, V, x, y) {      // 날아가는 화살들: 한 조각이 넷을 모두 그린다
  var u = Math.pow(u01(f / 0.75), 1.6), a = 1 - sg(f, 0.75, 1), A = g.globalAlpha, kk = p.known != null ? p.known : pickOf(V, p, p.im);
  if (p.pts.length) { var q1 = wdPos(V, p.pts[0]), ba = Math.atan2(q1[1] - 6 - (y - 22), q1[0] - (x + p.s * 6)), pull = 1 - u01(f / 0.25); g.save(); g.translate(x + p.s * 6, y - 22); g.rotate(ba); g.lineCap = 'round'; [[KT.ink, 4.6], ['#6c2c9c', 3], [KT.v, 2], [KT.lit, 0.7]].forEach(function (m, j) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * a; g.beginPath(); g.arc(-12 - (j === 3 ? 0.8 : 0), 0, 19, -1.05, 1.05); g.stroke(); }); [-1, 1].forEach(function (s2) { disc(g, '#e8b850', -12 + cos(1.05) * 19, s2 * sin(1.05) * 19, 1.8); }); g.strokeStyle = W; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-12 + cos(1.05) * 19, -sin(1.05) * 19); g.lineTo(-2.5 - pull * 9, 0); g.lineTo(-12 + cos(1.05) * 19, sin(1.05) * 19); g.stroke(); g.restore(); g.globalAlpha = A; G.glow(g, x + p.s * 6, y - 22, 16, KT.v, 0.5 * a); }      // 활: 어두운 테 · 보랏빛 세 겹 · 금빛 끝, 놓는 순간 시위가 튕긴다
  p.pts.forEach(function (q0) { var q = wdPos(V, q0), X0 = x + p.s * 6, Y0 = y - 22, X1 = X0 + (q[0] - X0) * u, Y1 = Y0 + (q[1] - 6 - Y0) * u, ub = max(0, u - 0.35), an = Math.atan2(q[1] - 6 - Y0, q[0] - X0);
    G.streak(g, X0 + (q[0] - X0) * ub, Y0 + (q[1] - 6 - Y0) * ub, X1, Y1, p.big ? 3 : 2, p.big ? KT.lit : KT.v, a * 0.8); U.frame(g, X1, Y1, an, function () { g.globalAlpha = A * a; ktArrow(g, 16); ktip(g, kk); }); g.globalAlpha = A; G.glow(g, X1, Y1, 8, KTC[kk], a * 0.7); });
});
ik('kt_hit', 1, function (G, g, p, f, time, V, x, y) {      // 저마다 다르게 터진다: 끈끈이가 철퍽 · 용수철이 튀고 · 비눗방울이 퐁. 한 조각이 넷을 모두 그린다
  var k = p.known != null ? p.known : pickOf(V, p, p.im), a = 1 - sg(f, 0.72, 1), o = out(f * 5), i, A = g.globalAlpha;
  p.pts.forEach(function (q0, j) { var q = wdPos(V, q0), X0 = q[0], Y0 = q[1] - 4; g.globalAlpha = A * a;
    if (f < 0.4) bbPop(G, g, X0, Y0, 14, f / 0.4, KTC[k], j);
    if (k === 0) { G.glow(g, X0, Y0 + 6, 20, KT.goo, 0.35 * a); [[KT.ink, 1.4, 0], [KT.gooD, 0, 1], [KT.goo, -1, 0]].forEach(function (m) { g.fillStyle = m[0]; puffs(g, [0, 1, 2, 3, 4, 5, 6].map(function (i) { var b = i * 0.9 + j, d = 10 * o; return [X0 + cos(b) * d, Y0 + 8 + sin(b) * d * 0.5 - (m[1] < 0 ? 1 : 0), max(0.5, 5.4 - (i % 3) + m[1])]; })); for (i = -1; i <= 1; i++) bf(g, m[0], [[X0 + i * 8, Y0 + 7], [X0 + i * 6, Y0 - 6 - sin(f * 8 + i) * 2]], function (v) { return max(0.3, (3 - v * 2) + m[1] * 0.6); }); }); disc(g, KT.gooL, X0 - 5, Y0 + 5, 3, 1.6); disc(g, W, X0 - 5.6, Y0 + 4.4, 1.6, 0.9); disc(g, W, X0 + 6, Y0 + 9, 1.2, 0.7); }
    else if (k === 1) { var h = 22 * Math.abs(sin(PI * min(1, f * 1.7))) + 8; [[KT.ink, 4], ['#8c98a8', 2.4], [KT.spr, 1.6], [W, 0.5]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); for (i = 0; i <= 12; i++) g[i ? 'lineTo' : 'moveTo'](X0 + (i % 2 ? 7 : -7) - (m[1] < 1 ? 1.5 : 0), Y0 + 10 - h * i / 12); g.stroke(); }); pk(g, KT.ink, KT.v, [[X0 - 10, Y0 + 10 - h], [X0 + 10, Y0 + 10 - h], [X0 + 10, Y0 + 5 - h], [X0 - 10, Y0 + 5 - h]], 1.6); poly(g, KT.lit, [[X0 - 10, Y0 + 5 - h], [X0 + 10, Y0 + 5 - h], [X0 + 10, Y0 + 6.6 - h], [X0 - 10, Y0 + 6.6 - h]]); if (f < 0.5) G.lines(g, X0, Y0 + 8, 6, 22, 6, j + 2, W, 0.6 * (1 - f * 2), 0.5); }
    else { var r = 15 * o, b2 = V.calmN ? 0 : sin(time * 7 + j) * 1.6; g.globalAlpha = A; G.glow(g, X0, Y0 - b2, r * 1.5, KT.bub, 0.3 * a); G.ring(g, X0, Y0 - b2, r, KT.bub, a, { w: 2, sq: 1 }); g.save(); g.globalCompositeOperation = 'lighter'; g.lineWidth = 1.4; g.lineCap = 'round'; [['#ff9ad0', 0.3], ['#fff2a0', 1.3], ['#a0ffc8', 2.3]].forEach(function (m) { g.strokeStyle = m[0]; g.globalAlpha = A * a * 0.7; g.beginPath(); g.arc(X0, Y0 - b2, r * 0.8, m[1] + time * 0.6, m[1] + 0.8 + time * 0.6); g.stroke(); }); g.restore(); g.globalAlpha = A * a; disc(g, W, X0 - r * 0.4, Y0 - b2 - r * 0.45, r * 0.22, r * 0.14); disc(g, W, X0 + r * 0.4, Y0 + r * 0.46 - b2, 1.4); } });
});
ik('kt_fin', 1, function (G, g, p, f, time, V, x, y) {      // 끝내기: 큰 과녁이 서고, 한가운데가 꿰뚫리면 고리가 화면 끝까지 퍼지며 깨진다
  var el = f * p.dur, k = G.back(u01(el / 0.16)), br = el - 0.22, i, A = g.globalAlpha, R = p.big ? 52 : 44;
  for (i = 0; i < 4; i++) { var rr = R * (1 - i * 0.24) * k + (br > 0 ? G.out(br / 0.6) * (150 - i * 26) : 0), a = br > 0 ? 1 - u01(br / 0.6) : 1; G.ring(g, x, y, rr, i % 2 ? W : KT.v, a * (i % 2 ? 0.7 : 1), { w: (i % 2 ? 2.4 : 5) * (br > 0 ? 1 - u01(br / 0.6) * 0.6 : 1), sq: 0.7 }); }
  if (br < 0) { G.glow(g, x, y, 7, '#ff5878', 1); G.flare(g, x, y, 10, W, 0.8, el * 6); }
  else { if (br < 0.12) G.glow(g, x, y, 34, W, 0.8 * (1 - br / 0.12)); bbPop(G, g, x, y, 40, u01(br / 0.5), KT.lit, 0.3); G.lines(g, x, y, 14, 40 + 60 * G.out(br / 0.5), 14, 5, KT.lit, 0.55 * (1 - u01(br / 0.5)), 0.7);
    if (br < 0.8) { G.sparks(g, x, y, br / 0.8, 7, KT.lit, { n: G.n(V, 16), r: 80, len: 9, up: 0.5 }); if (p.big) G.splash(g, x, y + 4, 50, br / 0.8, 3, KT.bub, 1); } }
});
ik('b2kt_bolt', 1, function (G, g, p, f, time, V, x, y) {      // 8.9.39 케이트만의 끝내기: 이름표 달린 큰 화살이 화면 위에서 과녁 한가운데로 내리꽂히고, 보랏빛 기둥이 화면 위로 솟은 뒤 박힌 화살이 떨며 비눗방울이 오래 떠오른다
  var el = f * p.dur, u = u01(el / 0.2), st = el - 0.2, top = V.cam.y - 20, s = p.s, ax = x - s * 46 * (1 - u), ay = top + (y - top) * u * u, ang = Math.atan2(y - top, s * 46), a = 1 - sg(f, 0.82, 1), i, q;
  function arrow(tx, ty, an, sc, al) { put(g, tx, ty, sc, sc, an, function () { g.globalAlpha = al;
    bf(g, KT.ink, [[-62, 0], [-6, 0]], 3.4); bf(g, KT.v, [[-62, 0], [-6, 0]], 2.2); bf(g, KT.lit, [[-60, -0.8], [-8, -0.8]], 0.6);
    pk(g, KT.ink, KT.st, [[-13, -6.5], [0, 0], [-13, 6.5], [-9, 0]], 1.4); poly(g, '#ffffff', [[-11, -4.4], [-2, 0], [-9, 0]]); poly(g, '#8890a8', [[-11, 4.4], [-2, 0], [-9, 0]]);
    pk(g, KT.ink, KT.v, [[-62, 0], [-70, -8], [-56, -8], [-50, 0]], 1.2); pk(g, KT.ink, '#6c2ca8', [[-62, 0], [-70, 8], [-56, 8], [-50, 0]], 1.2);
    var w = sin(time * 9) * 2.5; bf(g, KT.ink, [[-40, 0], [-42, 7 + w]], 0.7); pk(g, KT.ink, KT.tag, [[-46, 6 + w], [-38, 7 + w], [-37, 14 + w], [-45, 13 + w]], 0.9); }); g.globalAlpha = 1; }
  if (st < 0) { G.streak(g, ax - cos(ang) * 120, ay - sin(ang) * 120, ax, ay, 7, KT.v, 0.9); arrow(ax, ay, ang, 1, 1); return; }
  q = u01(st / 0.7); G.pillar(g, x, y + 4, 34 * (1 - q * 0.5), y - top + 40, KT.v, (1 - q) * 0.95); G.pillar(g, x, y + 4, 12 * (1 - q * 0.5), y - top + 40, '#ffffff', (1 - q) * 0.9);
  G.ring(g, x, y + 3, 14 + 240 * G.out(q), KT.v, (1 - q) * 0.9, { w: 4, sq: 0.6 }); G.ring(g, x, y + 3, 8 + 160 * G.out(q), KT.lit, (1 - q) * 0.7, { w: 2, sq: 0.6 }); if (!V.lite) G.lines(g, x, y, 30 + 90 * q, 70 + 170 * q, 16, 9, KT.lit, (1 - q) * 0.8);
  G.glow(g, x, y, 40 * (1 - q) + 12, KT.lit, a * (0.5 + 0.5 * (1 - q)));
  arrow(x + s * 2, y + 3, ang + (V.calmN ? 0 : sin(st * 46) * 0.09 * Math.exp(-st * 3.2)), 1, a);
  for (i = 0; i < (V.lite ? 5 : 12); i++) { var t0 = (i * 0.137) % 0.9, bt = st - t0; if (bt <= 0 || bt > 1.5) continue; var bx = x + ((i * 53) % 90 - 45) + sin(bt * 3 + i) * 5, by = y - 4 - bt * (26 + (i % 4) * 9), br = 2.2 + (i % 3) * 1.3, ba = a * sin(PI * u01(bt / 1.5));
    g.globalAlpha = ba; g.beginPath(); g.arc(bx, by, br, 0, PI * 2); g.strokeStyle = i % 2 ? KT.bub : KT.lit; g.lineWidth = 0.9; g.stroke(); g.beginPath(); g.arc(bx - br * 0.35, by - br * 0.35, br * 0.28, 0, PI * 2); g.fillStyle = '#ffffff'; g.fill(); } g.globalAlpha = 1;
});

ik('a2kt_mark', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), A = g.globalAlpha * a, i, j, t = G.t(V, time), C = ['#3c1468', '#a88cd0', '#54208c', '#9c7cc8', '#6c2ca8', '#e8b850']; y += 7; g.globalAlpha = A * 0.55 * u01(el / 0.25); g.fillStyle = KT.k; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = A; G.soft(g, x, y, p.R * 1.9, KT.k, 1, 0.6);
  for (i = 0; i < 6; i++) { var r = p.R * (1 - i * 0.172) * G.back(u01((el - i * 0.045) / 0.24)); if (r <= 0) continue; disc(g, KT.ink, x, y + 2, r + 2, (r + 2) * 0.58); disc(g, C[i], x, y, r, r * 0.58); g.lineWidth = 1; g.strokeStyle = i % 2 ? '#b898d8' : '#d8a8ff'; g.beginPath(); g.ellipse(x, y, max(0.1, r - 2.2), max(0.1, (r - 2.2) * 0.58), 0, PI * 0.95, PI * 1.9); g.stroke(); for (j = 0; j < 16; j++) { var b = j * 0.3927 + i * 0.2, q = [[x + cos(b) * (r - 2), y + sin(b) * (r - 2) * 0.58], [x + cos(b + 0.1) * (r - 8), y + sin(b + 0.1) * (r - 8) * 0.58]]; g.globalAlpha = A * 0.3; bf(g, KT.ink, q, 0.7); g.globalAlpha = A; } }
  var z = (t * 0.8) % 1; G.ring(g, x, y, p.R * (1 - z), KT.lit, 0.7 * a * sin(PI * z), { w: 2, sq: 0.58 }); G.glow(g, x, y, 18, KT.v, 0.5); g.globalAlpha = A;
});

ik('a2kt_volley', 1, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), A0 = g.globalAlpha, n = V.lite ? 9 : p.big ? 22 : 18, i, L = [], a = 1 - u01((el - p.dur + 0.7) / 0.7), s = p.s; for (i = 0; i < n; i++) { var b = i * 2.4 + 0.4, r = 52 + (p.R - 56) * hs(i, 2); L.push([x + cos(b) * r, y + 8 + sin(b) * r * 0.58, i]); } L.sort(function (A, B) { return A[1] - B[1]; }); L.forEach(function (o) {
    var i = o[2], T = 1.15 * hs(i, 3), u = (el - T) / 0.2, k = i % 3, an = PI / 2 + s * (0.3 - 0.12 * hs(i, 4)), af = el - T - 0.2, d; if (u <= 0) return; d = u < 1 ? (1 - u) * 260 : 0; var wob = af > 0 && !V.calmN ? sin(af * 46) * 0.16 * Math.exp(-af * 6) : 0, hx = o[0] - cos(an) * d, hy = o[1] - sin(an) * d; g.globalAlpha = A0 * a; if (u < 1) bf(g, KT.v, [[hx, hy], [hx - cos(an) * 74, hy - sin(an) * 74]], function (v) { return 3 * (1 - v); });
    put(g, hx, hy, 0.54, 0.54, an + wob, function () { bf(g, KT.ink, [[-46, 0], [0, 0]], 2.6); bf(g, KT.v, [[-46, 0], [0, 0]], 1.5); bf(g, KT.lit, [[-44, -0.6], [-4, -0.6]], 0.4); pk(g, KT.ink, KT.v, [[-42, 0], [-49, -6], [-36, -6], [-31, 0]], 1.3); pk(g, KT.ink, '#6c2ca8', [[-42, 0], [-49, 6], [-36, 6], [-31, 0]], 1.3); if (af < 0) pk(g, KT.ink, KT.st, [[-8, -5], [3, 0], [-8, 5]], 1.3); });
    if (af > 0) { var z = u01(af / 0.5); if (z < 1) { G.ring(g, o[0], o[1], 4 + 17 * G.out(z), k ? KT.lit : KT.v, 1 - z, { w: 2, sq: 0.58 }); if (z < 0.4) G.flare(g, o[0], o[1] - 2, 14 * (1 - z), W, 1 - z, i); } } }); g.globalAlpha = A0;
});
two('kate', function (id, big, B) { reg(id, big, { motion: big ? '이름표를 읽고 순서대로 쏘기' : '이름표도 안 보고 뽑아 쏘기',
  cast: function (c) { con(c); var o = c.o, e = B[B.length - 1], H = wdFoes4(c); c.dim(e + (big ? 0.7 : 0.15)).castPose(KT.lit).sfx('open');
    c.kt = [c.fx('kt_field', { x: o[0], y: o[1], pts: H, go: e, dur: e + 2.2 }), bbSay(c, big ? '이번엔 읽었어.' : '뭐가 나올까?', [KT.ink, W, KT.ink])];
    B.forEach(function (t, i) { c.at(max(0, t - 0.34), function () { if (c.ktCut) return; if (!big || i < 3) c.kt.push(c.fx('kt_pull', { x: o[0], y: o[1], s: c.s0, im: i, known: big ? i : null, uid: c.u.id, dur: 0.36 })); });
      c.at(t - 0.13, function () { if (c.ktCut) return; var M = marks(c).slice(0, 4); if (!M.length || M[0][2] == null) M = H; c.sfx('arrow'); c.kt.push(c.fx('kt_shot', { x: o[0], y: o[1], s: c.s0, pts: M, im: i, known: big ? min(i, 2) : null, uid: c.u.id, big: big && i === 3, dur: 0.2 })); }); }); },
  beat: function (c, i, L) { var n = ['poison', 'leap', 'water'], M = marks(c).slice(0, 4), m = mid(M, c); if (M.length && M[0][2] != null && c.kt[0]) c.kt[0].pts = M;
    c.sfx(n[i] || 'iceBreak').shake(L ? 0.3 : 0.12).stop(L ? 0.06 : 0.01); bbTap(c, m[0], m[1], 36, big ? KTC[min(i, 2)] : KT.v);
    if (L) { c.kt.push(c.fx('kt_fin', { x: m[0], y: m[1], big: big, dur: 1.1 })); c.kt.push(c.fx('b2kt_bolt', { x: m[0], y: m[1], s: c.s0, dur: 2.6 })); c.at(0.22, function () { if (c.ktCut) return; c.boom('iceBreak').shake(0.4).light(m[0], m[1], 60, KT.v, 0.9, 0.8); bbEnd(c, KT.v, big, 'ktCut'); c.kt.push(c.fx('a2kt_mark', { x: m[0], y: m[1], R: big ? 86 : 78, dur: 4.5 }), c.fx('a2kt_volley', { x: m[0], y: m[1], s: c.s0, R: big ? 86 : 78, big: big, dur: 3.8 })); [0.3, 0.6, 0.9, 1.2].forEach(function (t3, j3) { c.at(t3, function () { if (!c.ktCut) { c.sfx(j3 % 2 ? 'leap' : 'arrow').shake(0.07); if (K.G) K.G.buzz(c, 14); } }); }); }); }
    if (big && i === 3) { c.hits(function (x, y) { bits(c, x, y, [KT.bub, KT.goo, KT.lit], 6); }, 4); return; }
    if (M.length) c.kt.push(c.fx('kt_hit', { x: c.ux, y: c.uy, pts: M, im: i, known: big ? i : null, uid: c.u.id, dur: big ? 0.62 : 0.6 })); },
  cancel: bbCut('kt', 'ktCut') }); });



var SC = ['#23c7fe', '#ff762c'], scLight = ['#bcffff', '#ffed94'], scBands = [];
function scBand(g, x, y, w, h, tilt, gold) {
  var cv = scBands[gold];
  if (!cv) {
    cv = scBands[gold] = document.createElement('canvas'); cv.width = 34; cv.height = 22;
    var pen = cv.getContext('2d'), pal = ['', '#171733', gold ? '#872d35' : '#214393', SC[gold], scLight[gold], '#ffffff', '#ffb73c'];
    ['00000111111100000','00011455544411000','00145223333224100','01421001110012410','15210000000001241','14210000000001231','16321100000112361','01234411611443210','00122346564322100','00011122622111000','00000011111000000'].forEach(function (row, j) {
      for (var i = 0; i < 17; i++) if (+row[i]) { pen.fillStyle = pal[row[i]]; pen.fillRect(i * 2, j * 2, 2, 2); }
    });
  }
  g.save(); g.translate(x, y); g.rotate(tilt); g.drawImage(cv, -w, -h, w * 2, h * 2); g.restore();
}

function scWind(g, r, t, gold, a, w) {
  for (var j = 0; j < 2; j++) {
    var b = t + PI * j, s = gold ? -1 : 1;
    g.beginPath(); g.ellipse(0, 0, r, r * 0.61, 0, b - s * 2.85, b, gold === 1);
    g.ellipse(0, 0, r - w, r * 0.61 - w, 0, b, b - s * 2.05, gold === 0);
    g.globalAlpha = a * 0.7; g.fillStyle = SC[gold]; g.fill();
    g.beginPath(); g.ellipse(0, 0, r + 0.6, r * 0.61 + 0.6, 0, b - s * 1.85, b, gold === 1);
    g.globalAlpha = a; g.strokeStyle = scLight[gold]; g.lineWidth = 1; g.stroke();
  }
}

function scSpin(g, V, q, big, r, t, a, size, pair, bell, heat) {
  var lean = V.lite || V.fxK < 1, spin = V.calmN ? 0.2 : t, i, j, gold, b, z, u, v;
  g.save(); g.translate(q[0], q[1]); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low';
  for (j = 0; j <= (big ? 1 : 0); j++) {
    gold = +(big && !j && heat);
    var tilt = big ? (j ? -0.38 : 0.31) : -0.1, R = r * (j ? 0.61 : 1), phase = (big && !j ? -spin : spin) + j * 0.6;
    g.save(); g.rotate(tilt);
    scWind(g, R, phase, gold, a * (1 - pair) * (1 - bell), size * (j ? 2 : 3));
    if (big && !lean && !V.calmN) for (i = 0; i < 5; i++) {
      b = phase + i * 1.257; z = R + 5 + sin(b + i) * 4;
      g.save(); g.translate(cos(b) * z, sin(b) * z * 0.61 - 4); g.rotate(b + spin);
      g.globalAlpha = a; g.fillStyle = i % 2 ? '#91ed6c' : '#ffb53b'; g.fillRect(-3, -1, 5, 2); g.fillRect(1, -2, 2, 1);
      g.fillStyle = '#fff7ac'; g.fillRect(-2, -1, 3, 1); g.restore();
    }
    g.restore();
    var n = big ? (j ? 4 : 6) : 10;
    for (i = 0; i < n; i++) {
      var k = i + j * 6, side = k < 5 ? 1 : -1, d = k % 5;
      b = phase + i * 2 * PI / n; z = sin(b);
      u = cos(b) * R; v = z * R * 0.61;
      var x = (u * cos(tilt) - v * sin(tilt)) * (1 - pair) + side * (11 + d * 4.5) * pair;
      var y = (v * cos(tilt) + u * sin(tilt)) * (1 - pair) + (5 - d * 3) * pair;
      var w = size * (6.8 + z * 0.9), lip = 12 + k * 0.85 + (k === 9 ? 5 : 0);
      g.globalAlpha = a * (1 - 0.13 * (1 - z) * (1 - bell));
      scBand(g, x * (1 - bell), y * (1 - bell) + (k * 4.9 - 30) * bell, w + (lip - w) * bell, w * 0.68 + bell, (0.48 * cos(b) + tilt + side * pair) * (1 - bell), bell > 0.65 ? +(k !== 2 && k !== 7) : gold);
    }
  }
  g.restore();
}
kind('sc_go', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var t = p.t, B = p.ts, release = X.ease(sg(t, p.big ? 0 : 0.14, B[0])), pull = sg(t, B[0] + 0.07, B[1]), bell = p.big ? sg(t, B[1] + 0.18, B[2] - 0.07) : 0;
  var r = 25 + 25 * release - 20 * pull * pull;
  scSpin(g, V, U.follow(V, p), p.big, r, t * 3.5, min(1, t * 10), 1.09, 1 - release + (p.big ? 0 : pull * pull), bell, t > B[0] * 0.22);
} });

function scorb(name, big) { kind(name, { L: 0, ink: true, draw: function (g, p, f, time, V) {
  if (p.L === 1) { p.L = 0; return; }      // 첫 장은 아래 겹에서 시전의 끝 모양을 유지한다
  var O = V.sim && V.sim._sk2O, w, t = p.t, left = p.dur - t, q = U.follow(V, p);
  for (var i = 0; O && i < O.length; i++) if (O[i].u.id === p.tid && O[i].e.k === name) { w = O[i]; break; }
  var hit = p.hitT == null ? 0 : 1 - sg(t - p.hitT, 0.06, 0.45);
  var draw = w ? 1 - sg(w.next - V.sim.t, 0, 0.32) : 0, start = 1 - sg(t, big ? 0.14 : 0, big ? 0.54 : 0.26);
  var closing = 1 - sg(left, 0, 0.2), a = min(1, left * 7) * (0.64 + 0.36 * max(draw, hit, start));
  scSpin(g, V, q, big, 33 + (big ? 4 : 0) - 8 * draw + hit * 10,
    t * 2.45 + (big ? 5.6 : 2.98), a, 0.74 + 0.27 * max(start, hit), big ? 0 : max(start, closing), big ? max(start, closing) : 0, true);
  if (hit && !V.calmN) { g.save(); g.translate(q[0], q[1]); scWind(g, 40 + 14 * (1 - hit), t * 3, +big, hit * a, 3 * hit); g.restore(); }
} }); }
scorb('sc_rings', false); scorb('sc_rings2', true);
kind('sc_bell', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  g.save(); g.translate(x, y + (p.big ? 11 : 0));
  var n = V.lite || V.calmN ? 1 : p.big ? 3 : 2;
  for (var i = 0; i < n; i++) {
    var u = sg(f, i * 0.13, 1);
    if (u > 0) scWind(g, 20 + (p.big ? 46 : 31) * out(u), i + (V.calmN ? 0 : u * 3), +(p.big && i !== 1), 1 - u, (1 - u) * 5);
  }
  g.restore();
} });


var SCK = '#08142c', SCD = ['#34506c', '#7c9cb8', '#d0e4f4'];
ik('sc_aura', 0, function (G, g, p, f, time, V, x, y) {
  var q = U.follow(V, p), el = f * p.dur, t = G.t(V, time), B = p.ts, e = B[B.length - 1], b = el - e, X0 = q[0], Y0 = q[1] + 2, i, A; g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  var release = X.ease(sg(el, p.big ? 0 : 0.14, B[0])), pull = sg(el, B[0] + 0.07, B[1]), r = 25 + 25 * release - 20 * pull * pull, da = b < 0 ? 1 : 1 - u01(b / 0.4), k = G.out(el / 0.3);
  if (da > 0) { G.soft(g, X0, Y0, 84 * k, SCK, 0.8 * da, 0.62); G.soft(g, X0, Y0, 58 * k, SCK, 0.7 * da, 0.62); G.ring(g, X0, Y0, 42, SC[0], 0.4 * da * k, { w: 1.2, sq: 0.61 });
    g.save(); g.translate(X0, Y0 - 2); g.globalCompositeOperation = 'lighter'; [[SC[+p.big], 7, 0.16], [scLight[+p.big], 2, 0.35]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * da * m[2]; g.beginPath(); g.ellipse(0, 0, r, r * 0.61, p.big ? 0.31 : -0.1, 0, PI * 2); g.stroke(); }); g.restore(); g.globalAlpha = A;
    G.glow(g, X0, Y0 - 8, 30, SC[0], 0.25 * da); }
  B.forEach(function (bt, j) { var v = (el - bt) / 0.45; if (v > 0 && v < 1 && j < B.length - 1) G.ring(g, X0, Y0, 16 + G.out(v) * 44, j % 2 ? SC[1] : SC[0], (1 - v) * 0.9, { w: 2.6, sq: 0.61 }); });
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.2), q2 = u01(b / (p.dur - e)), hot = 1 - u01(b / 1.2);
    G.soft(g, X0, Y0, 84, SCK, 0.7 * fade, 0.62); G.soft(g, X0, Y0, 58, SCK, 0.6 * fade, 0.62);
    G.ring(g, X0, Y0, 40, SC[0], fade * (0.35 + 0.5 * hot), { w: 2.2, sq: 0.61, core: hot > 0.3 }); G.ring(g, X0, Y0, 24, SC[1], fade * (0.35 + 0.5 * hot), { w: 1.8, sq: 0.61, core: hot > 0.3 });
    G.embers(g, X0, Y0, 84, 30, t * 1.1, 3, scLight[1], G.n(V, 8), fade);
    for (i = 0; i < (V.lite ? 2 : 4); i++) G.dust(g, X0 + cos(i * 1.571 + 0.7) * 46, Y0 + sin(i * 1.571 + 0.7) * 22, q2, 40 + i, 0.5 * (1 - Math.pow(q2, 2.2)), false, SCD); }
});
ik('sc_fin', 1, function (G, g, p, f, time, V, x, y) {
  var q = U.follow(V, p), el = f * p.dur, X0 = q[0], Y0 = q[1], i, A = g.globalAlpha, n = V.lite ? 5 : 10;
  for (i = 0; i < n; i++) { var v = u01((el - i * (0.9 / n)) / 0.7); if (v <= 0 || v >= 1) continue; var R = 14 + G.out(v) * 190, gold = i % 2; G.ring(g, X0, Y0 + 2, R, SC[gold], (1 - v) * 0.9, { w: 4.2 * (1 - v) + 1.2, sq: 0.61 }); G.ring(g, X0, Y0 + 2, R - 3, '#ffb73c', (1 - v) * 0.5, { w: 0.9, sq: 0.61, core: false }); }      // 열 겹의 물결: 화면 끝까지
  if (!p.big && el < 1.1) { var fv = el / 1.1, Rr = 26 + 96 * sin(PI * fv); g.save(); g.imageSmoothingEnabled = true; for (i = 0; i < 10; i++) { var ba = i * 0.6283 + el * 3.4, bx2 = X0 + cos(ba) * Rr, by2 = Y0 + 2 + sin(ba) * Rr * 0.61; G.glow(g, bx2, by2, 11, SC[i % 2], 0.6); g.globalAlpha = A * (1 - sg(fv, 0.85, 1)); scBand(g, bx2, by2, 8.6, 5.8, 0.48 * cos(ba), i % 2); g.globalAlpha = A; if (fv < 0.6) G.streak(g, X0 + cos(ba - 0.5) * Rr, Y0 + 2 + sin(ba - 0.5) * Rr * 0.61, bx2, by2, 2.2, SC[i % 2], 0.6); } g.restore(); }      // 고리 열 개가 물결을 타고 날아갔다 돌아온다
  if (el < 0.5) { bbPop(G, g, X0, Y0 - 8, 38, el / 0.5, scLight[+p.big], 0.4); G.sparks(g, X0, Y0 - 8, el / 0.5, 6, scLight[1], { n: G.n(V, 14), r: 60, len: 7, up: 0.4 }); }
  if (p.big) { var a = min(1, el * 9) * (1 - sg(el, 0.7, 1.2)), sw = V.calmN ? 0 : sin(el * 16) * 0.1 * (1 - u01(el / 1.1)), H = 58, Wd = 30;      // 빛의 종: 좌우로 흔들리며 울린다
    g.save(); g.translate(X0, Y0 - 70); g.rotate(sw); g.globalCompositeOperation = 'lighter';
    [[SC[1], 1.12, 0.22], ['#ffb73c', 1, 0.5], [scLight[1], 0.8, 0.45]].forEach(function (m) { g.fillStyle = m[0]; g.globalAlpha = A * a * m[2]; g.beginPath(); g.moveTo(-Wd * 0.28 * m[1], 0); g.bezierCurveTo(-Wd * 0.8 * m[1], H * 0.15, -Wd * 0.7 * m[1], H * 0.7, -Wd * 1.1 * m[1], H); g.lineTo(Wd * 1.1 * m[1], H); g.bezierCurveTo(Wd * 0.7 * m[1], H * 0.7, Wd * 0.8 * m[1], H * 0.15, Wd * 0.28 * m[1], 0); g.fill(); });
    g.globalAlpha = A * a; g.strokeStyle = W; g.lineWidth = 1; g.beginPath(); g.ellipse(0, H, Wd * 1.1, 5, 0, 0, PI * 2); g.stroke(); for (i = 1; i < 4; i++) { g.globalAlpha = A * a * 0.6; g.strokeStyle = SC[0]; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, H * i / 4, Wd * (0.45 + i * 0.13), 3.4, 0, 0, PI); g.stroke(); }
    g.restore(); g.globalAlpha = A; G.flare(g, X0, Y0 - 72, 12, W, a, el * 3); G.glow(g, X0, Y0 - 40, 50, SC[1], 0.35 * a); }
});

function scHoop(G, g, x, y, R, h, c, back, glow) { var P0 = back ? PI : 0, i, n = 22, A = [], B = []; for (i = 0; i <= n; i++) { var b = P0 + PI * i / n; A.push([x + cos(b) * R, y + sin(b) * R * 0.5 - h / 2]); B.push([x + cos(b) * R, y + sin(b) * R * 0.5 + h / 2]); } pk(g, '#0c0c20', back ? '#4c3c34' : '#c88c3c', A.concat(B.slice().reverse()), 2.4); if (!back) { bf(g, '#ffe8a0', A.map(function (o) { return [o[0], o[1] + h * 0.22]; }), h * 0.1); bf(g, '#7c4c1c', B.map(function (o) { return [o[0], o[1] - h * 0.16]; }), h * 0.1); } bf(g, c, A.map(function (o, j) { return [o[0], (o[1] + B[j][1]) / 2]; }), h * (0.07 + 0.1 * glow)); if (glow > 0.3) bf(g, '#ffffff', A.map(function (o, j) { return [o[0], (o[1] + B[j][1]) / 2]; }), h * 0.05 * glow); }

ik('a2sc_groove', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), A = g.globalAlpha * a, i, j, t = V.calmN ? 0 : G.t(V, time); y += 7; g.globalAlpha = A * 0.6 * u01(el / 0.25); g.fillStyle = '#080a20'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = A; G.soft(g, x, y, 160, '#04061a', 1, 0.6); for (i = 9; i >= 0; i--) { var T = p.t0 + (9 - i) * p.dt, k = el - T, R = 15 + i * 7.6, hot, kp = i % 3 === 0 && i; if (k < 0) continue; hot = (1 - u01(k / (kp ? 1.5 : 0.5))) * (kp ? 1 : 0.7) + (kp ? 0.28 : 0); g.globalAlpha = A * (kp ? 1 : 1 - u01((k - 0.25) / 0.6)); if (g.globalAlpha < 0.01) continue; disc(g, '#04061a', x, y + 1.4, R + 2.6, (R + 2.6) * 0.58); disc(g, i % 2 ? '#2c2c4c' : '#1c1e3a', x, y, R, R * 0.58); g.save(); g.globalCompositeOperation = 'lighter'; [[5, 0.35], [2, 0.9], [0.8, 1]].forEach(function (m, n) { g.globalAlpha = A * hot * m[1] * (kp ? 1 : 1 - u01((k - 0.25) / 0.6)); g.lineWidth = m[0]; g.strokeStyle = n === 2 ? '#ffffff' : SC[i % 2]; g.beginPath(); g.ellipse(x, y, R, R * 0.58, 0, 0, PI * 2); g.stroke(); }); g.restore(); g.globalAlpha = A * 0.6; if (kp) for (j = 0; j < 8 + i * 2; j++) { var b = j / (8 + i * 2) * PI * 2 + (i % 2 ? 1 : -1) * t * 0.25; bf(g, scLight[i % 2], [[x + cos(b) * (R - 2.6), y + sin(b) * (R - 2.6) * 0.58], [x + cos(b + 0.05) * (R - 5), y + sin(b + 0.05) * (R - 5) * 0.58]], 0.5); } } g.globalAlpha = A;
});

ik('a2sc_ten', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, i, pass, H = y - S.top - 20, L = []; for (i = 0; i < 10; i++) { var T = p.t0 + (9 - i) * p.dt, R = 15 + i * 7.6, app = G.back(u01((el - (9 - i) * 0.025) / 0.25)), hy = y - 44 - (9 - i) / 9 * (H - 32), u = u01((el - T + 0.13) / 0.13), yy = hy + (y + 7 - hy) * u * u, af = el - T; if (app <= 0 || af > 0.45) continue; L.push([i, R * app, yy + (V.calmN || u > 0 ? 0 : sin(el * 7 + i) * 1.6), af]); } for (pass = 1; pass >= 0; pass--) L.forEach(function (o) { var i = o[0], af = o[3]; g.globalAlpha = A * (af > 0 ? 1 - af / 0.45 : pass ? 0.9 : 1); scHoop(G, g, x, o[2], o[1], 8, SC[i % 2], !!pass, af < 0 ? 0.6 + 0.4 * sin(el * 14 - i) : 1); if (!pass && af < 0) { var b = el * (i % 2 ? 6 : -6) + i; if (sin(b) > 0) G.flare(g, x + cos(b) * o[1], o[2] + sin(b) * o[1] * 0.5, 12, scLight[i % 2], 0.95, 0.3); } });
  g.globalAlpha = A; L.forEach(function (o) { var af = o[3], i = o[0]; if (af < 0) return; var z = af / 0.45; G.ring(g, x, y + 7, o[1] + 46 * G.out(z), SC[i % 2], 1 - z, { w: 4 * (1 - z) + 0.8, sq: 0.58 }); if (!V.lite) for (var j = 0; j < 8; j++) { var b = j * 0.785 + i, d = o[1] + 20 * G.out(z); bf(g, scLight[i % 2], [[x + cos(b) * d, y + 7 + sin(b) * d * 0.58 - 30 * sin(PI * z) * (0.5 + 0.5 * hs(i, j))], [x + cos(b) * (d - 4), y + 9 + sin(b) * (d - 4) * 0.58 - 26 * sin(PI * z) * (0.5 + 0.5 * hs(i, j))]], 0.9 * (1 - z)); } }); g.globalAlpha = A;
});
two('shangchi', function (id, big, B) { reg(id, big, { motion: big ? '한 발로 서서 두 겹 고리 돌리기' : '고리 열 개를 넓혔다 좁히기',
  cast: function (c) {
    con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.6 : 0.15)).castPose(SC[+big]).sfx('ready');
    c.scx = [c.fx('sc_aura', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, ts: B, big: big, dur: e + 2.4 })];
    c.sc = c.fx('sc_go', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, ts: B, big: big, dur: e + 0.1 });
    c.scx.push(bbSay(c, big ? '힘을 빼고.' : '돌아라.', ['#171733', W, '#171733'], 0.8));
  },
  cancel: function (c) { c.scCut = true; if (c.sc) c.sc.dur = 0; (c.scx || []).forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) {
    c.sfx('guard').shake(L ? 0.3 : 0.14).stop(L ? 0.06 : 0.02); bbTap(c, c.ux, c.uy, 40, SC[i % 2]);
    if (L) {
      if (c.sc) c.sc.dur = c.sc.t + c.V.gdt + 0.0001;
      c.scx.push(c.fx('sc_fin', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, big: big, dur: 1.7 }));
      c.boom(big ? 'shield' : 'qi').light(c.ux, c.uy, 52, SC[+big], 0.7, 0.5); bbEnd(c, SC[+big], big, 'scCut');
      c.scx.push(c.fx('a2sc_groove', { x: c.ux, y: c.uy, t0: 0.6, dt: 0.13, dur: 4.6 }), c.fx('a2sc_ten', { x: c.ux, y: c.uy, t0: 0.6, dt: 0.13, dur: 2.4 }));
      [0, 2, 4, 6, 9].forEach(function (j) { c.at(0.6 + j * 0.13, function () { if (c.scCut) return; c.sfx(j === 9 ? 'slam' : 'guard').shake(j === 9 ? 0.26 : 0.1); if (K.G) K.G.buzz(c, j === 9 ? 40 : 14); }); });
    }
    c.fx('sc_bell', { x: c.ux, y: c.uy, big: big && L, dur: L ? 0.68 : 0.34 });
    c.hits(function (x, y) { c.shape({ k: 'impact', x: x, y: y - 0.2, dur: 0.18, c: scLight[+big], r: 8 }); if (!c.calm && !c.lite) bits(c, x, y, [scLight[+big], SC[+big]], 3); }, 6);
  } }); });




var PG = { ink: '#2c1a20', red: '#d83c44', pap: '#f4e4bc', papD: '#c8ac78', gold: '#e8b850', lit: '#fff4d8', sea: '#8cb0b8', wood: '#6c4028', redD: '#8c1c2c', redL: '#ff8c84', k: '#1c1410' };
ik('pg_map', 0, function (G, g, p, f, time, V, x, y) {      // 발밑에 펼친 큰 지도. 셋째 명령에 도장이 찍히면 금빛으로 빛났다가 말려 들어간다
  var el = f * p.dur, o = X.ease(sg(el, 0, 0.26)) * (1 - X.ease(sg(el, p.dur - 0.5, p.dur - 0.1))), a = min(1, (1 - f) * 8), w = 64 * o, h = 34, i, A, st = el - p.ts[2], hot = st > 0 ? 1 - u01(st / 0.8) : 0; g.globalAlpha *= a; A = g.globalAlpha; if (w < 2) return;
  G.soft(g, x, y + 8, w * 1.9, PG.k, 0.8, 0.6); G.soft(g, x, y + 8, w * 1.3, PG.k, 0.6, 0.6);
  g.globalAlpha = A * 0.9; pk(g, PG.ink, PG.pap, [[x - w, y - h + 6], [x + w, y - h], [x + w, y + h], [x - w, y + h + 5]], 2); poly(g, PG.papD, [[x - w, y + h - 3], [x + w, y + h - 8], [x + w, y + h], [x - w, y + h + 5]]); poly(g, PG.lit, [[x - w, y - h + 6], [x + w, y - h], [x + w, y - h + 4], [x - w, y - h + 10]]);
  [-1, 1].forEach(function (s) { pk(g, PG.ink, PG.papD, [[x + s * w - 3, y - h + (s < 0 ? 5 : -1)], [x + s * w + 3, y - h + (s < 0 ? 5 : -1)], [x + s * w + 3, y + h + (s < 0 ? 6 : 1)], [x + s * w - 3, y + h + (s < 0 ? 6 : 1)]], 1.6); bf(g, PG.lit, [[x + s * w - 1, y - h + 6], [x + s * w - 1, y + h]], 0.6); });      // 말린 양 끝
  if (o > 0.9) { g.globalAlpha = A * 0.55; poly(g, PG.sea, [[x - 50, y - 20], [x - 26, y - 24], [x - 18, y - 8], [x - 34, y + 4], [x - 54, y - 2]]); poly(g, PG.sea, [[x + 20, y + 4], [x + 48, y], [x + 54, y + 20], [x + 28, y + 24]]); g.strokeStyle = PG.papD; g.lineWidth = 1; g.beginPath(); for (i = -3; i <= 3; i++) { g.moveTo(x + i * 17, y - h + 4); g.lineTo(x + i * 17, y + h); } g.moveTo(x - w, y); g.lineTo(x + w, y - 2); g.stroke();
    g.globalAlpha = A * 0.8; g.strokeStyle = PG.wood; g.lineWidth = 1; ell(g, x - p.s * 44, y + 20, 7, 7); g.stroke(); star4(g, PG.redD, x - p.s * 44, y + 20, 4.4); }
  g.globalAlpha = A; if (hot > 0) { G.glow(g, x, y, 80, PG.gold, 0.45 * hot, 0.55); G.ring(g, x, y + 4, 70, PG.gold, 0.6 * hot, { w: 2 }); }
});
function pgArrowPts(p, k, u, x, y) { var r = k - 1, s = p.s, Y0 = y + 3 + r * 9, Y1 = y + 3 + r * 25, L = 12 + 58 * u, Ym = Y0 + (Y1 - Y0) * u; return [[x + s * 10, Y0], [x + s * (10 + (L - 10) * 0.45), Y0 + (Ym - Y0) * 0.2], [x + s * L, Ym]]; }
ik('pg_arrow', 1, function (G, g, p, f, time, V, x, y) {      // 명령마다 하나씩 뻗는 붉은 화살표: 그늘 · 붉은 몸 · 밝은 줄. 넓은 촉이 끝에서 톡 커지고 빛난다
  var el = f * p.dur, a = min(1, (1 - f) * 5), A = g.globalAlpha;
  [0, 1, 2].forEach(function (k) { var u = X.ease(sg(el, p.ts[k] - 0.06, p.ts[k] + 0.2)); if (!u) return; var r = k - 1, s = p.s, e2 = el - p.ts[k], z = 1 + 0.3 * sin(PI * sg(el, p.ts[k] + 0.1, p.ts[k] + 0.32)), P = pgArrowPts(p, k, u, x, y), X1 = P[2][0], Ym = P[2][1], hot = 1 - u01(e2 / 0.5);
    G.glow(g, X1, Ym, 22, PG.red, a * (0.3 + 0.5 * hot)); g.globalAlpha = A * a; bf(g, PG.ink, P, function (v) { return 2 + v * 1.8; }); bf(g, PG.redD, P, function (v) { return 1.2 + v * 1.8; }); bf(g, PG.red, P.map(function (q) { return [q[0], q[1] - 0.6]; }), function (v) { return 0.7 + v * 1.3; }); bf(g, PG.redL, P.map(function (q) { return [q[0], q[1] - 1.2]; }), function (v) { return 0.25 + v * 0.3; });
    put(g, X1, Ym, s * z, z, r * 0.42, function () { g.globalAlpha = A * a; pk(g, PG.ink, PG.red, [[-3, -12], [18, 0], [-3, 12], [1, 0]], 2.2); poly(g, PG.redD, [[1, 0], [18, 0], [-3, 12]]); poly(g, PG.redL, [[-1, -9], [12, -1.4], [2, -1.4]]); }); g.globalAlpha = A;
    if (e2 > 0 && e2 < 0.45) { G.ring(g, X1 + s * 10, Ym, 4 + 20 * G.out(e2 / 0.45), PG.redL, 1 - e2 / 0.45, { w: 2, sq: 0.7 }); G.flare(g, X1 + s * 14, Ym, 12 * (1 - e2 / 0.45) + 2, PG.lit, 1 - e2 / 0.45, k); G.sparks(g, X1 + s * 12, Ym, e2 / 0.45, k + 3, PG.gold, { n: 6, r: 22, len: 5 }); } });
});
ik('pg_rod', 1, function (G, g, p, f, time, V, x, y) {      // 딱, 딱, 딱 짚는 지시봉 (놋쇠 끝이 반짝인다)과 붉은 모자
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), h = 0, k = 0, A = g.globalAlpha; p.ts.forEach(function (bt, i) { if (el > bt - 0.12) k = i; h = max(h, el < bt ? sg(el, bt - 0.12, bt) : 1 - sg(el, bt + 0.06, bt + 0.2)); });
  var tx = x + p.s * (6 + k * 12), ty = y + [-18, 2, 18][k] * 0.7, bx = x - p.s * 12, by = y - 34, ex = tx, ey = ty - 14 * (1 - h); g.globalAlpha = A * a;
  bf(g, PG.ink, [[bx, by], [ex, ey]], function (v) { return 2.6 - v * 1.2; }); bf(g, PG.wood, [[bx, by], [ex, ey]], function (v) { return 1.6 - v * 0.8; }); bf(g, '#a87850', [[bx, by - 0.5], [ex, ey - 0.5]], 0.4); disc(g, PG.ink, ex, ey, 3); disc(g, PG.gold, ex, ey, 2.2); disc(g, W, ex - 0.6, ey - 0.7, 0.8);
  g.globalAlpha = A; if (h > 0.6) { G.flare(g, tx, ty, 12 * h, PG.lit, a * h, 0.4); G.ring(g, tx, ty + 2, 3 + 9 * (1 - h), PG.gold, a * h, { w: 1.4 }); }
  put(g, bx - p.s * 3, by - 3, p.s * 0.62, 0.62, -0.1, function () { g.globalAlpha = A * a; g.beginPath(); g.moveTo(-13, 4); g.bezierCurveTo(-12, -14, 12, -14, 12, 3); g.closePath(); g.lineWidth = 2.6; g.strokeStyle = PG.ink; g.stroke(); g.fillStyle = PG.red; g.fill(); poly(g, PG.redD, [[2, -9], [12, -2], [12, 3], [0, 4]]); pk(g, PG.ink, PG.red, [[-20, 5], [18, 1], [22, 5], [-14, 9]], 2.4); poly(g, PG.redD, [[-14, 7.4], [22, 4], [22, 5], [-14, 9]]); poly(g, PG.ink, [[-13, 2], [12, 0], [12, 3], [-13, 5]]); bf(g, PG.redL, [[-8, -7], [0, -10]], 0.8); });
});
ik('pg_seal', 1, function (G, g, p, f, time, V, x, y) {      // 끝내기: 붉은 도장이 쾅. 금빛 물결이 화면 끝까지 퍼지고 종이 조각이 날린다
  var el = f * p.dur, dn = u01(el / 0.14), hit = el - 0.14, i, A = g.globalAlpha, t = G.t(V, time), a = 1 - sg(f, 0.6, 1);
  if (hit < 0) { var hy = y - 70 * (1 - dn * dn); G.shadow(g, x, y + 2, 10 + 6 * dn, 0.4); put(g, x, hy, 1.7, 1.7, 0, function () { pk(g, PG.ink, PG.wood, [[-5, -22], [5, -22], [6, -8], [-6, -8]], 1.8); poly(g, '#a87850', [[-5, -22], [-2, -22], [-2.4, -8], [-6, -8]]); disc(g, PG.ink, 0, -23, 7, 5); disc(g, PG.wood, 0, -23.6, 5.6, 3.8); pk(g, PG.ink, PG.gold, [[-11, -8], [11, -8], [12, 0], [-12, 0]], 1.8); poly(g, PG.redD, [[-12, 0], [12, 0], [12, 2], [-12, 2]]); }); return; }
  g.save(); g.translate(x, y + 2); g.scale(1.7, 1.05); g.globalAlpha = A * a; g.strokeStyle = PG.redD; g.lineWidth = 3.4; g.beginPath(); g.arc(0, 0, 15, 0, PI * 2); g.stroke(); g.strokeStyle = PG.red; g.lineWidth = 2; g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(0, 0, 11, 0, PI * 2); g.stroke(); star4(g, PG.red, 0, 0, 6); g.restore(); g.globalAlpha = A;      // 찍힌 자국: 두 겹 고리와 별
  if (hit < 0.12) G.glow(g, x, y, 40, W, 0.8 * (1 - hit / 0.12)); bbPop(G, g, x, y, 34, u01(hit / 0.5), PG.red, 0.3);
  for (i = 0; i < 3; i++) { var v = u01((hit - i * 0.1) / 0.8); if (v > 0 && v < 1) G.ring(g, x, y + 4, 20 + G.out(v) * (170 + i * 14), i === 1 ? PG.lit : PG.gold, (1 - v) * 0.9, { w: 4.4 - i }); }
  if (hit < 0.6) G.debris(g, x, y, hit / 0.6, 4, PG.pap, { n: G.n(V, 8), r: 50, h: 30, s: 3, dark: PG.papD });
  G.drift(g, x, y + 10, 150, 110, t, 9, [PG.pap, PG.red, PG.gold], G.n(V, 14), a * min(1, hit * 4), { s: 2.8, fall: 0.5 });
});
ik('pg_buff', 0, function (G, g, p, f, time, V, x, y) {      // 명령을 받은 아군 발밑: 돌며 서는 금빛 테와 솟는 빛. 한 조각이 모두 그린다
  var a = min(1, f * 6) * min(1, (1 - f) * 3), t = V.calmN ? 0 : time * 1.6;
  p.pts.forEach(function (q0, j) { var q = wdPos(V, q0); G.pool(g, q[0], q[1], 15, p.col, 0.5 * a); G.ring(g, q[0], q[1] + 5, 8 + 6 * G.out(f), p.col, a * 0.9, { w: 1.6 }); G.glow(g, q[0] + cos(t + j) * 13, q[1] + 5 + sin(t + j) * 6, 3.4, PG.lit, a); if (f < 0.6) G.pillar(g, q[0], q[1] + 6, 5 * (1 - f / 0.6), 34, p.col, (1 - f / 0.6) * 0.7); });
});
ik('pg_disc', 1, function (G, g, p, f, time, V, x, y) {      // 도는 전축과 놋쇠 나팔. 곡이 흐르는 동안 금빛 소리 고리가 화면으로 퍼지고 음표가 떠오른다
  var a = min(1, f * 6) * min(1, (1 - f) * 5), t = V.calmN ? 0 : time, i, A = g.globalAlpha, el = f * p.dur;
  G.shadow(g, x, y + 8, 24, 0.4 * a); G.glow(g, x - 8, y - 40, 30, PG.gold, 0.4 * a);
  for (i = 0; i < 4; i++) { var v = (el * 0.7 + i / 4) % 1; G.ring(g, x - 12, y - 42, 10 + v * 170, i % 2 ? PG.lit : PG.gold, a * (1 - v) * 0.55, { w: 2.4 * (1 - v) + 0.6, sq: 0.8, core: false }); }
  put(g, x, y - 14, 1, 1, 0, function () { g.globalAlpha = A * a; pk(g, PG.ink, PG.wood, [[-24, 8], [24, 8], [22, 24], [-22, 24]], 2.4); poly(g, '#8c5c3c', [[-24, 8], [24, 8], [23.6, 11], [-23.6, 11]]); poly(g, '#4c2c1c', [[-22.6, 19], [22.6, 19], [22, 24], [-22, 24]]); poly(g, PG.gold, [[-22, 12], [22, 12], [22, 14], [-22, 14]]); dk(g, PG.ink, '#2c2430', -4, 6, 19, 6.6, 2); g.strokeStyle = '#5c5060'; g.lineWidth = 1; ell(g, -4, 6, 13, 4.4); g.stroke(); ell(g, -4, 6, 16, 5.4); g.stroke(); disc(g, PG.red, -4, 6, 6, 2.2); disc(g, PG.lit, -4 + cos(t * 5) * 14, 6 + sin(t * 5) * 4.6, 2, 0.9); bf(g, PG.ink, [[18, 10], [24, -6], [14, -14]], 3); bf(g, PG.gold, [[18, 10], [24, -6], [14, -14]], 1.7); pk(g, PG.ink, PG.gold, [[14, -10], [16, -18], [4, -40], [-26, -34], [-18, -14]], 2.2); poly(g, '#a87828', [[14, -10], [16, -18], [4, -40], [-6, -26]]); poly(g, PG.lit, [[2, -36], [-22, -31], [-16, -18]]); poly(g, '#3c2818', [[-4, -31], [-19, -28.6], [-15, -20]]); });
  g.globalAlpha = A; G.flare(g, x - 12, y - 46, 8 + 3 * sin(t * 9), W, a * 0.8, t);
  for (i = 0; i < 5; i++) { var u = (f * 2.4 + i / 5) % 1, col = i % 2 ? PG.red : PG.gold, nx = x - 26 - u * 26 + sin(u * 7 + i) * 6, ny = y - 52 - u * 24; G.glow(g, nx, ny, 7, col, a * (1 - u) * 0.6); g.globalAlpha = A * a * (1 - u); put(g, nx, ny, 1, 1, sin(u * 6) * 0.3, function () { disc(g, PG.ink, 0, 0, 4.4, 3.6); disc(g, col, 0, 0, 3.4, 2.6); bf(g, PG.ink, [[2.6, 0], [2.6, -12], [8, -9]], 1.8); bf(g, col, [[2.6, 0], [2.6, -12], [8, -9]], 1.1); }); g.globalAlpha = A; }
});

function pgPlane() { return b0.bake('pgPlane', 200, 120, function (q) { q.translate(100, 60); q.lineJoin = 'round'; function sh(P, c) { pts(q, P); q.lineWidth = 5; q.strokeStyle = '#16120e'; q.stroke(); q.fillStyle = c; q.fill(); } var gr = q.createLinearGradient(0, -54, 0, 54); gr.addColorStop(0, '#8c9878'); gr.addColorStop(0.5, '#5c6850'); gr.addColorStop(1, '#38402e'); sh([[-6, -54], [10, -54], [20, 0], [10, 54], [-6, 54], [-12, 0]], gr); sh([[-76, -20], [-66, -20], [-58, 0], [-66, 20], [-76, 20]], '#5c6850'); gr = q.createLinearGradient(0, -11, 0, 11); gr.addColorStop(0, '#c4ceac'); gr.addColorStop(0.45, '#7c8a68'); gr.addColorStop(1, '#3c4632'); q.beginPath(); q.ellipse(-8, 0, 72, 11, 0, 0, PI * 2); q.lineWidth = 5; q.stroke(); q.fillStyle = gr; q.fill(); q.fillStyle = '#a8d8e8'; q.beginPath(); q.ellipse(38, 0, 10, 6, 0, 0, PI * 2); q.fill(); [-26, 26].forEach(function (y) { q.fillStyle = '#16120e'; q.fillRect(2, y - 7, 30, 14); q.fillStyle = '#98a484'; q.fillRect(4, y - 5, 26, 5); q.fillStyle = '#4c5640'; q.fillRect(4, y, 26, 5); q.globalAlpha = 0.45; q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(35, y, 2.4, 18, 0, 0, PI * 2); q.fill(); q.globalAlpha = 1; }); q.fillStyle = '#f4e4bc'; [-46, 46].forEach(function (y) { q.fillRect(-4, y - 2, 12, 4); }); }); }
function pgDrop() { return b0.bake('pgDrop', 150, 210, function (q) { var i, C = ['#fff4d8', '#d83c44', '#fff4d8', '#d83c44', '#fff4d8', '#d83c44']; q.translate(75, 74); q.lineJoin = 'round'; q.strokeStyle = '#2c1a20'; q.lineWidth = 1.6; for (i = 0; i <= 6; i++) { q.beginPath(); q.moveTo(-64 + i * 21.3, 2); q.lineTo(-10 + i * 3.4, 84); q.stroke(); } for (i = 0; i < 6; i++) { var a = -1 + i / 3, b = -1 + (i + 1) / 3; q.fillStyle = C[i]; q.beginPath(); q.moveTo(0, -66); q.quadraticCurveTo(a * 74, -58, a * 66, 2); q.quadraticCurveTo((a + b) * 33, -11, b * 66, 2); q.quadraticCurveTo(b * 74, -58, 0, -66); q.fill(); q.lineWidth = 2.6; q.stroke(); } var gr = q.createRadialGradient(-24, -44, 4, 0, -20, 74); gr.addColorStop(0, '#ffffffb0'); gr.addColorStop(0.5, '#ffffff00'); gr.addColorStop(1, '#4c102060'); q.fillStyle = gr; q.beginPath(); q.moveTo(-66, 2); q.quadraticCurveTo(-74, -66, 0, -66); q.quadraticCurveTo(74, -66, 66, 2); q.quadraticCurveTo(0, -20, -66, 2); q.fill(); q.fillStyle = '#2c1a20'; q.fillRect(-21, 80, 42, 38); q.fillStyle = '#b88048'; q.fillRect(-18, 83, 36, 32); q.fillStyle = '#e0b078'; q.fillRect(-18, 83, 36, 6); q.fillStyle = '#7c5028'; q.fillRect(-18, 97, 36, 3); q.fillRect(-3, 83, 6, 32); q.fillStyle = '#e8b850'; q.beginPath(); q.arc(0, 99, 6, 0, PI * 2); q.fill(); }); }

ik('a2pg_night', 0, function (G, g, p, f, time, V, x, y) { var S = b0.scr(V), el = f * p.dur, a = min(1, el / 0.4) * bbFade(el, p.dur, 1.3), gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#0c1830f0'); gr.addColorStop(0.45, '#1c2c4ca0'); gr.addColorStop(0.75, '#2c2418a0'); gr.addColorStop(1, '#14100cc0'); g.globalAlpha *= a * 0.85; g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); });
ik('a2pg_drop', 1, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.3) * bbFade(el, p.dur, 0.8), t = V.calmN ? el * 0.3 : el, i, A = g.globalAlpha, ip = pgPlane(), id = pgDrop(); if (!ip || !id) return; g.imageSmoothingEnabled = true;
  for (i = 0; i < 4; i++) { var bx = S.x + S.w * (0.08 + i * 0.28), by = S.y + S.h * 0.86 + 20, an = -PI / 2 + 0.42 * sin(t * (0.7 + i * 0.17) + i * 2.1), L = S.h * 1.05, w = 0.055; g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(bx, by, 20, bx, by, L); gr.addColorStop(0, '#fff4d070'); gr.addColorStop(0.6, '#fff0c030'); gr.addColorStop(1, '#fff0c000'); g.fillStyle = gr; g.globalAlpha = A * a * 0.8; [1, 0.45].forEach(function (m) { pts(g, [[bx, by], [bx + cos(an - w * m) * L, by + sin(an - w * m) * L], [bx + cos(an + w * m) * L, by + sin(an + w * m) * L]]); g.fill(); }); g.restore(); }
  for (i = 0; i < 5; i++) { var q = el / 2.1 - 0.02, row = [0, 1, 1, 2, 2][i], sd = [0, -1, 1, -1, 1][i], px = x + p.s * (-150 + q * 330 - row * 30), py = S.top + 34 + sd * row * 14 + sin(t * 2 + i) * 1.5; if (q > 1.3) continue; G.streak(g, px - p.s * 62, py - 5, px - p.s * 12, py - 4, 1.6, '#e8f0ff', 0.35 * a); G.streak(g, px - p.s * 62, py + 5, px - p.s * 12, py + 4, 1.6, '#e8f0ff', 0.35 * a); g.save(); g.globalAlpha = A * a; g.translate(px, py); g.scale(p.s * 0.3, 0.3); g.drawImage(ip, -100, -60); g.restore(); if (sin(t * 8 + i) > 0.6) G.glow(g, px - p.s * 3, py - 14, 5, '#ff5040', a); if (sin(t * 8 + i) > 0.6) G.glow(g, px - p.s * 3, py + 14, 5, '#60ff80', a); }
  p.pts.forEach(function (o, j) { var T = 0.5 + j * 0.2, u = u01((el - T) / 1.7), tx = x + o[0], ty = y + 8 + o[1]; if (u <= 0) return; var dy = (1 - u) * (ty - S.top - 30), sw = sin(t * 2.4 + j * 2) * 0.16 * (1 - u), z = 0.3 * G.back(u01((el - T) / 0.35)), land = u01((el - T - 1.7) / 0.5), al = 1 - u01((land - 0.3) / 0.7); G.shadow(g, tx, ty - 4, 5 + 9 * u, 0.45 * u * al); g.save(); g.globalAlpha = A * a * al; g.translate(tx + sin(sw) * 60, ty - dy - 192 * z + 8); g.rotate(sw); g.scale(z, z); g.drawImage(id, -75, 0); g.restore(); G.glow(g, tx + sin(sw) * 60, ty - dy - 20, 24, PG.gold, 0.4 * a * al);
    if (land > 0 && land < 1) { G.ring(g, tx, ty, 6 + 30 * G.out(land), PG.gold, 1 - land, { w: 2.4, sq: 0.6 }); G.pillar(g, tx, ty, 8 * (1 - land) + 1, 54, PG.gold, 1 - land); G.sparks(g, tx, ty - 8, land, j + 3, PG.lit, { n: 8, r: 26, len: 6, up: 0.9 }); } });
});
two('peggy', function (id, big, B) { reg(id, big, { motion: big ? '명령을 마치고 전축 틀기' : '지도를 짚으며 세 번 명령하기',
  cast: function (c) { con(c); var T = B.slice(0, 3), nd = 1e9, e = B[B.length - 1]; Object.keys(c.V.vu).forEach(function (k) { var u = c.V.vu[k].u; if (!u || u.dead || u.side === c.u.side || u.side === 'neutral') return; var d = K.dist(u, c.u); if (d < nd && u.x !== c.u.x) { nd = d; c.s0 = u.x < c.u.x ? -1 : 1; } });
    c.dim(e + (big ? 0.8 : 0.15), 0.7).castPose(PG.red).sfx('open');
    c.pg = [c.fx('pg_map', { x: c.o[0], y: c.o[1] + 0.5, s: c.s0, ts: T, dur: T[2] + 4.2 }), c.fx('pg_arrow', { x: c.o[0], y: c.o[1], s: c.s0, ts: T, dur: T[2] + 2.6 }), c.fx('pg_rod', { x: c.o[0], y: c.o[1] + 0.5, s: c.s0, ts: T, dur: T[2] + 0.36 })];
    if (big) c.at(T[2] + 0.4, function () { if (c.pgCut) return; c.sfx('coinLand'); c.pg.push(c.fx('pg_disc', { x: c.o[0] - c.s0 * 1.4, y: c.o[1] - 0.2, dur: e - T[2] + 0.5 })); }); },
  beat: function (c, i, L) { var P = pals(c, 8);
    if (i < 3) { c.pg.push(c.fx('pg_buff', { x: c.ux, y: c.uy, pts: P, col: [PG.lit, PG.gold, PG.red][i], dur: 0.8 })); if (i === 2) c.pg.push(bbSay(c, '셋째!', [PG.ink, W, PG.redD], 0.6));
      c.sfx('tellTick').sfx(i === 2 ? 'shout' : 'guard').shake(0.1 + i * 0.05).stop(i === 2 ? 0.05 : 0.01); bbTap(c, c.ux, c.uy, 40, i === 2 ? PG.red : PG.gold);
      if (i === 2) { c.pg.push(c.fx('pg_seal', { x: c.o[0] + c.s0 * 2.6, y: c.o[1] + 0.6, dur: 1.5 })); c.at(0.14, function () { if (c.pgCut) return; c.boom('slam').shake(0.3).stop(0.06).light(c.ux, c.uy, 56, PG.gold, 0.8, 0.5); bbEnd(c, PG.gold, big, 'pgCut'); c.sfx('fly_gale'); c.pg.push(c.fx('a2pg_night', { x: c.ux, y: c.uy, dur: 4.2 })); c.pg.push(c.fx('a2pg_drop', { x: c.ux, y: c.uy, s: c.s0, pts: P.slice(0, 5).map(function (q, qi) { return [(q[0] - c.ux) * 16 + (qi % 2 ? -1 : 1) * (14 + qi * 9), (q[1] - c.uy) * 16 + 6]; }), dur: 3.9 })); }); }
      c.hits(function (x, y) { c.burst(x, y, [PG.red, PG.gold], 4, { spd: 40, up: 60, life: 0.5, size: 2 }); }, 8); }
    else { c.pg.push(c.fx('pg_buff', { x: c.ux, y: c.uy, pts: P, col: PG.gold, dur: 0.9 })); c.sfx('heal').shake(L ? 0.16 : 0.08).light(c.ux, c.uy, 50, PG.gold, 0.6, 0.5).wash(PG.gold, L ? 0.1 : 0.06, 0.8); if (K.G) K.G.buzz(c, L ? [40, 40, 80] : 24); c.hits(function (x, y) { c.burst(x, y, [PG.lit, PG.gold], 6, { spd: 40, up: 70, grav: -20, life: 0.8, size: 2.2 }); }, 8); } },
  cancel: bbCut('pg', 'pgCut') }); });



var GM = { ink: '#0c2420', st: '#d0e8e0', lit: '#a0ffd8', g: '#40c890', h: '#5c3448', dark: '#050c0c', k: '#04100c' };
function fold(g, n, op, gl) {      // 접는 칼: 마디마다 어두운 등에서 밝은 날로 넘어가는 쇠의 빛, 이음매의 둥근 못. gl (0~1) 은 날을 따라 달리는 빛의 자리
  var i, tot = 0, run = 0, L, w, o, gr; for (i = 0; i < n; i++) tot += 15 - i;
  g.save(); pk(g, GM.ink, GM.h, [[-14, -3], [0, -3.4], [0, 3.4], [-14, 3]], 2); poly(g, '#8c5870', [[-13, -2.4], [-1, -2.8], [-1, -1], [-13, -0.8]]); for (i = 0; i < 3; i++) bf(g, GM.ink, [[-11 + i * 4, -3], [-11 + i * 4, 3]], 0.5); disc(g, '#d8b450', -14, 0, 2.2, 3.4);
  for (i = 0; i < n; i++) { L = 15 - i; w = 4.6 - i * 0.5; o = i === n - 1 ? op : 1; g.rotate((1 - o) * (i % 2 ? -2.9 : 2.9)); var tip = i === n - 1 ? 7 : 0, P = [[0, -w], [L, -w * 0.9], [L + tip, i === n - 1 ? w * 0.5 : -w * 0.9], [L, w * 0.85], [0, w]];
    gr = g.createLinearGradient(0, -w, 0, w); gr.addColorStop(0, '#2c3c40'); gr.addColorStop(0.3, '#6c8488'); gr.addColorStop(0.55, '#b8d0d0'); gr.addColorStop(0.8, '#ffffff'); gr.addColorStop(1, GM.lit);
    pts(g, P); g.lineJoin = 'round'; g.lineWidth = 1.6; g.strokeStyle = GM.ink; g.stroke(); g.fillStyle = gr; g.fill(); bf(g, '#1c2c30', [[1, -w * 0.45], [L - 1, -w * 0.42]], 0.35);      // 피홈
    if (gl != null) { var q = gl * tot - run; if (q > -3 && q < L + 3) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = W; g.globalAlpha *= 0.9; g.beginPath(); g.ellipse(q, w * 0.3, 4.4, w * 0.9, 0.5, 0, PI * 2); g.fill(); g.restore(); } }
    disc(g, GM.ink, 0, 0, 2.1); disc(g, '#98b0b0', 0, 0, 1.3); disc(g, W, -0.4, -0.4, 0.5); run += L; g.translate(L, 0); }
  g.restore(); }
ik('gm_field', 0, function (G, g, p, f, time, V, x, y) {      // 겨눈 적의 발밑: 어두운 자리와 초록 테, 벨 때마다 하나씩 남는 칼자국. 끝마디 뒤에는 길게 갈라진 자리
  var q = U.follow(V, p), el = f * p.dur, t = G.t(V, time), b = el - p.go, X0 = q[0], gy = q[1] + 6, i, A; g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  var da = b < 0 ? 1 : 1 - u01(b / 0.4), k = G.out(el / 0.3);
  if (da > 0) { G.soft(g, X0, gy, 56 * k, GM.k, 0.8 * da, 0.6); G.soft(g, X0, gy, 38 * k, GM.k, 0.7 * da, 0.6); G.ring(g, X0, gy, 17 + 16 * (1 - k), GM.g, 0.7 * da * k, { w: 1.4 });
    p.bt.forEach(function (bt, j) { var e2 = el - bt; if (e2 < 0) return; var an = j * 1.9 + 0.5, L = 20 + j * 2, fr = 0.55 + 0.45 * (1 - u01(e2 / 0.3)); G.streak(g, X0 - cos(an) * L, gy - sin(an) * L * 0.5, X0 + cos(an) * L, gy + sin(an) * L * 0.5, 1.6, GM.g, da * fr); G.streak(g, X0 + cos(an) * L, gy + sin(an) * L * 0.5, X0 - cos(an) * L, gy - sin(an) * L * 0.5, 1.6, GM.lit, da * fr * 0.7); }); }
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.2), q2 = u01(b / (p.dur - p.go)), L2 = p.r * G.out(b / 0.12), ca = cos(p.a), sa = sin(p.a) * 0.5, hot = 1 - u01(b / 1.1);
    bbScar(G, g, X0, gy - 4, 24, 4, 0.8 * fade, GM.g, GM.k);
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[GM.g, 5, 0.25 + 0.3 * hot], [GM.lit, 1.6, 0.5 + 0.4 * hot], [W, 0.7, hot]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * fade * m[2]; g.beginPath(); g.moveTo(X0 - ca * L2, gy - sa * L2); g.lineTo(X0 + ca * L2, gy + sa * L2); g.stroke(); }); g.restore(); g.globalAlpha = A;
    G.embers(g, X0, gy, Math.abs(ca) * L2 * 1.6 + 16, 30, t * 1.2, 7, GM.lit, G.n(V, 8), fade);
  }
});
ik('gm_cut', 1, function (G, g, p, f, time, V, x, y) {      // 둘레를 돌며 마디 하나를 더 펴고 긋는다
  var q = U.follow(V, p), u = sg(f, 0, 0.35), s = X.ease(sg(f, 0.25, 0.6)), a = min(1, f * 9) * (1 - sg(f, 0.75, 1)), b = p.b, R = 25, hx = q[0] + cos(b) * R, hy = q[1] - 6 + sin(b) * R * 0.7, c0 = b + PI - 1.1 * p.w, c1 = b + PI + 1.1 * p.w, c = c0 + (c1 - c0) * s, l = 14 + p.n * 13, A = g.globalAlpha, i;
  if (s) { var P = []; for (i = 0; i <= 12; i++) { var v = c0 + (c - c0) * i / 12; P.push([hx + cos(v) * l, hy + sin(v) * l * 0.85]); }
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * a * 0.28; bf(g, GM.g, P, function (v) { return (6 + p.n * 2.4) * v; }); g.globalAlpha = A * a * 0.9; bf(g, GM.g, P, function (v) { return (3 + p.n * 1.6) * v; }); bf(g, W, P, function (v) { return (1 + p.n * 0.6) * v; }); g.restore(); g.globalAlpha = A;
    if (s > 0.35 && f < 0.9) bbPop(G, g, q[0], q[1] - 6, 15 + p.n * 2, sg(f, 0.4, 0.9), GM.lit, p.b); }
  U.frame(g, hx, hy, c, function () { g.globalAlpha = A * a; fold(g, p.n, u, sg(f, 0.2, 0.65)); }); g.globalAlpha = A;
  G.flare(g, hx + cos(c) * l, hy + sin(c) * l * 0.85, 8 + 6 * s * (1 - s) * 4, GM.lit, a * 0.9, c);
  if (f < 0.3) G.flare(g, hx + cos(c0) * 8, hy + sin(c0) * 8, 11 * (1 - f / 0.3), W, 1 - f / 0.3, 0.78);
});
ik('gm_split', 1, function (G, g, p, f, time, V, x, y) {      // 끝마디: 화면을 가로지르는 한 줄. 잠깐 멈췄다가 갈라진다
  var q = U.follow(V, p), el = f * p.dur, o = G.out(el / 0.1), a = 1 - sg(f, 0.4, 1), L = p.r, ca = cos(p.a), sa = sin(p.a), X0 = q[0], Y0 = q[1] - 6, i;
  G.streak(g, X0 - ca * L, Y0 - sa * L, X0 - ca * L + ca * L * 2.3 * o, Y0 - sa * L + sa * L * 2.3 * o, 4.5 * (1 - f * 0.6), GM.g, a); G.streak(g, X0 + ca * L * 1.3, Y0 + sa * L * 1.3, X0 - ca * L, Y0 - sa * L, 2.2 * (1 - f * 0.6), GM.lit, a * o);
  bbPop(G, g, X0, Y0, 40, u01(el / 0.5), GM.g, p.a); if (el < 0.12) G.glow(g, X0, Y0, 22, W, 0.7 * (1 - el / 0.12));
  if (el > 0.1 && el < 0.7) { var v = (el - 0.1) / 0.6; G.sparks(g, X0, Y0, v, 5, GM.lit, { n: G.n(V, 16), r: 60, len: 9, up: 0.3 }); for (i = -3; i <= 3; i++) if (i) G.flare(g, X0 + ca * i * 44, Y0 + sa * i * 44, 12 * (1 - v), i % 2 ? GM.lit : W, (1 - v) * 0.9, i); for (i = -1; i <= 1; i += 2) G.slash(g, X0, Y0, p.a + i * PI / 2, 14 + 30 * G.out(v), v, GM.g, { arc: 1.5, w: 0.22, dir: i, sq: 0.8 }); }
});
ik('gm_night', 1, function (G, g, p, f, time, V, x, y) {      // 불이 꺼진다. 벨 때마다 잠깐 걷혀 칼빛이 보인다
  var el = f * p.dur, a = min(1, f * 7) * (f < 0.86 ? 1 : (1 - f) / 0.14), lift = 0; p.bt.forEach(function (bt) { var e2 = el - bt; if (e2 > -0.03 && e2 < 0.18) lift = max(lift, 1 - Math.abs(e2 - 0.03) / 0.15); });
  g.globalAlpha *= a * (0.58 - 0.3 * lift); g.fillStyle = GM.dark; g.fillRect(V.cam.x - 20, V.cam.y - 20, V.W / (V.k || 2) + 40, V.H / (V.k || 2) + 40);
});

function gmSky() { return b0.bake('gmSky', 512, 160, function (q) { var i, gr; q.fillStyle = '#04060f'; q.fillRect(0, 0, 512, 160); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 34; i++) { var x = hs(i, 1) * 512, y = 80 + (hs(i, 2) - 0.5) * 110, r = 30 + 60 * hs(i, 3), c = ['20,150,110', '60,40,150', '16,90,120', '120,40,110'][i % 4]; gr = q.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(' + c + ',0.34)'); gr.addColorStop(1, 'rgba(' + c + ',0)'); q.fillStyle = gr; q.fillRect(x - r, y - r, r * 2, r * 2); } for (i = 0; i < 260; i++) { q.fillStyle = ['#ffffff', '#c8ffe8', '#ffe8c0', '#c0d8ff'][i % 4]; q.globalAlpha = 0.35 + 0.65 * hs(i, 7); var z = i % 17 === 0 ? 2.6 : 0.7 + 1.1 * hs(i, 8); q.beginPath(); q.arc(hs(i, 5) * 512, hs(i, 6) * 160, z, 0, PI * 2); q.fill(); } q.globalAlpha = 1; for (i = 0; i < 9; i++) { var sx = hs(i, 21) * 512, sy = hs(i, 22) * 160, l = 9 + 9 * hs(i, 23); q.fillStyle = '#ffffff'; pts(q, [[sx - l, sy], [sx, sy - 0.9], [sx + l, sy], [sx, sy + 0.9]]); q.fill(); pts(q, [[sx, sy - l], [sx + 0.9, sy], [sx, sy + l], [sx - 0.9, sy]]); q.fill(); } }); }
function gmRift(g, G, x, y, a, L, w, al, t) { var im = gmSky(), i, n = 22, T = [], B2 = []; if (!im || w < 0.3) return; for (i = 0; i <= n; i++) { var u = i / n * 2 - 1, h = w * Math.pow(1 - u * u, 0.7) * (0.82 + 0.3 * hs(i, 3)), k = w * Math.pow(1 - u * u, 0.7) * (0.82 + 0.3 * hs(i, 7)); T.push([u * L, -h]); B2.unshift([u * L, k]); }
  U.frame(g, x, y, a, function () { g.save(); g.globalAlpha *= al; pts(g, T.concat(B2)); g.save(); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(im, -L * 1.1 - t * 5, -L * 0.34, L * 2.3, L * 0.72); g.restore(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; [[7, GM.g, 0.3], [2.6, GM.g, 0.9], [1, W, 0.95]].forEach(function (m) { g.lineWidth = m[0]; g.strokeStyle = m[1]; g.globalAlpha = al * m[2]; pts(g, T.concat(B2)); g.stroke(); }); g.restore(); }); }
ik('a2gm_rift', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, t = G.t(V, time), op = G.back(el / 0.3), cl = X.ease(sg(el, p.dur - 1.9, p.dur - 0.1)), a = 1 - u01((el - p.dur + 0.4) / 0.4), i; y += 4; g.save(); g.globalAlpha *= a; G.soft(g, x, y, p.r * 1.3, GM.k, 1, 0.6); G.glow(g, x, y, p.r, GM.g, 0.35 * (1 - cl), 0.5);
  p.as.forEach(function (o, j) { gmRift(g, G, x + o[1], y + o[2], o[0], p.r * o[3] * min(1, op), o[4] * op * (1 - cl), 1, t + j * 7); });
  if (!V.lite) for (i = 0; i < 16; i++) { var q = (t * 0.45 + hs(i, 3)) % 1, d = (hs(i, 5) - 0.5) * 2 * p.r, an = p.as[i % p.as.length][0]; G.flare(g, x + cos(an) * d, y + sin(an) * d - q * 64, 5 * sin(PI * q), i % 3 ? GM.lit : W, sin(PI * q) * (1 - cl), i); } g.restore();
});

kind('a2gm_flora', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var n = V.lite ? 9 : 17, I = b0.ring(x, y, n, 84, 51, 0.1).map(function (o) { return [o[0], o[1], o[2], 1]; }); if (p.big) I = b0.ring(x, y - 6, 3, 66, 40, -PI / 2).map(function (o) { return [o[0], o[1], o[2] + 30, 1.35]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; G.glow(g, x, y, 110, '#20a0a0', 0.4, 0.6); I.forEach(function (o) { var k = o[2], T = 0.06 + (k % 30) * 0.05 + (k > 29 ? 0.7 : 0), u = G.out((t - T) / 0.6), bl = G.back((t - T - 0.45) / 0.4), z = (o[1] < y ? 1 : 0.72) * o[3], h = (30 + 24 * hs(k, 3)) * z * u, d = (hs(k, 4) - 0.5) * 2, sw = 2.6 * sin(tm * 1.7 + k), c = [['#8c1868', '#ff58c0', '#ffd0f0'], ['#0c6878', '#38e0e8', '#d8ffff'], ['#585010', '#e8e048', '#ffffd0']][k % 3], C = []; if (t < T) return; G.shadow(g, o[0], o[1] + 1, 11 * z, 0.45); for (j = 0; j <= 10; j++) { var v = j / 10; C.push([o[0] + d * 15 * z * v * v + sw * v + 2.4 * sin(v * 7 + k), o[1] - h * v]); } bf(g, '#04282c', C, function (v) { return 3.2 * z * (1 - v * 0.55); }); bf(g, '#18a098', C, function (v) { return 2.1 * z * (1 - v * 0.55); }); bf(g, '#90fff0', C.map(function (q) { return [q[0] - 0.7, q[1]]; }), 0.5); [3, 6].forEach(function (m, n2) { var q = C[m], s2 = n2 ? 1 : -1, L = 13 * z * u01((t - T - 0.25) / 0.3), lf = [[q[0], q[1]], [q[0] + s2 * L * 0.6, q[1] - L * 0.55], [q[0] + s2 * L, q[1] - L * 0.2 + sw * 0.3]]; bf(g, '#04282c', lf, function (v) { return 2.8 * sin(PI * (0.12 + v * 0.85)) + 0.5; }); bf(g, '#28c8b0', lf, function (v) { return 1.9 * sin(PI * (0.12 + v * 0.85)); }); }); var E = C[10], R = 9.5 * z * bl; if (bl <= 0) return; G.glow(g, E[0], E[1], R * 3, c[1], 0.7 + 0.25 * sin(tm * 3 + k)); for (i = 0; i < 7; i++) { var a = PI + (i + 0.5) / 7 * PI, pt = [[E[0], E[1] + 2], [E[0] + cos(a) * R * 0.8, E[1] + sin(a) * R * 0.5], [E[0] + cos(a) * R * 1.5, E[1] + sin(a) * R * 1.25 + 1.4 * sin(tm * 2 + i)]]; bf(g, c[0], pt, function (v) { return 3.5 * z * 0.8 * sin(PI * (0.16 + v * 0.84)) + 0.7; }); bf(g, c[1], pt, function (v) { return 2.5 * z * 0.8 * sin(PI * (0.16 + v * 0.84)); }); } disc(g, c[0], E[0], E[1], R * 0.56, R * 0.44); disc(g, c[2], E[0], E[1] - 0.6, R * 0.42, R * 0.32); G.flare(g, E[0], E[1] - 2, R * 1.5 * (0.7 + 0.3 * sin(tm * 4 + k)), '#ffffff', 0.9, tm + k); });
  for (i = 0; i < (V.lite ? 8 : 30); i++) { var q3 = (tm * 0.3 + hs(i, 5)) % 1, sx = x + (hs(i, 6) - 0.5) * 180 + 9 * sin(q3 * 6 + i), sy = y + 30 - 120 * q3; G.glow(g, sx, sy, 7, ['#ff70d0', '#50f0f0', '#f0f060'][i % 3], sin(PI * q3) * u01(t - 0.5)); g.globalAlpha = al * sin(PI * q3) * u01(t - 0.5); star4(g, '#ffffff', sx, sy, 2.6); g.globalAlpha = al; } if (p.big) for (i = 0; i < (V.lite ? 3 : 7); i++) { var q4 = (tm * 0.2 + i / 7) % 1, b6 = i * 2.4 + tm * 0.5, jx = x + cos(b6) * 68, jy = y - 20 - 84 * q4, z6 = 6 + 3 * hs(i, 7), pu = 1 + 0.15 * sin(tm * 6 + i); g.globalAlpha = al * sin(PI * q4) * u01(t - 1); G.glow(g, jx, jy, z6 * 3, '#60f0e0', 0.8); for (j = -1; j < 2; j++) bf(g, '#ff90e0', [[jx + j * z6 * 0.45, jy], [jx + j * z6 * 0.5 + 2 * sin(tm * 5 + j + i), jy + z6], [jx + j * z6 * 0.4, jy + z6 * 2]], 0.7); g.fillStyle = '#90fff0d0'; g.beginPath(); g.ellipse(jx, jy, z6 * pu, z6 * 0.86 / pu, 0, PI, PI * 2); g.quadraticCurveTo(jx, jy + z6 * 0.35, jx - z6 * pu, jy); g.fill(); g.globalAlpha = al; } g.restore(); g.globalAlpha = 1;
} });
two('gamora', function (id, big, B) { reg(id, big, { motion: big ? '어둠 속에서 소리 없이 다섯 번' : '접힌 칼을 한 마디씩 펴며 베기',
  cast: function (c) { con(c); var e = B[B.length - 1], q = marks(c)[0] || [c.cx, c.cy, null], n = B.length, fa = c.s0 > 0 ? -0.5 : PI + 0.5; c.dim(e + (big ? 0.6 : 0.15)).castPose(GM.lit).sfx('ready');
    c.gm = [c.fx('gm_field', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], bt: B.slice(0, -1), go: e, a: fa, r: big ? 150 : 130, dur: e + 2.4 })]; if (big) c.gm.push(c.fx('gm_night', { x: c.cx, y: c.cy, bt: B, dur: e }));
    c.gm.push(bbSay(c, big ? '쉿.' : '한 마디씩.', [GM.ink, W, GM.ink], 0.8));
    B.forEach(function (t, i) { if (i === n - 1) return; c.at(max(0, t - 0.22), function () { if (c.gmCut) return; q = marks(c)[0] || q; c.sfx('tellTick'); c.gm.push(c.fx('gm_cut', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], b: (c.s0 > 0 ? PI : 0) + i * (big ? 2.2 : 1.9), w: i % 2 ? -1 : 1, n: min(4, i + 1), dur: 0.42 })); }); });
    c.at(e - 0.3, function () { if (c.gmCut) return; q = marks(c)[0] || q; c.sfx('ready'); c.gm.push(c.fx('gm_cut', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], b: c.s0 > 0 ? PI * 0.9 : 0.1, w: 1.3, n: 4, dur: 0.62 })); }); },
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null]; c.sfx('slash').shake(L ? (big ? 0.42 : 0.3) : 0.12).stop(L ? 0.09 : 0.02); bbTap(c, q[0], q[1], 34, GM.g);
    if (L) { c.gm.push(c.fx('gm_split', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], a: c.s0 > 0 ? -0.5 : PI + 0.5, r: big ? 210 : 180, dur: 0.9 })); c.boom('slash').light(q[0], q[1], 46, GM.g, 0.7, 0.4); bbEnd(c, GM.g, big, 'gmCut'); c.at(0.95, function (c2) { if (c.gmCut) return; c2.sfx('cle_bell').sfx('magic'); c.gm.push(c2.fx('a2gm_flora', { x: q[0], y: q[1], big: big, dur: big ? 5 : 4.4 })); if (K.G) K.G.buzz(c2, [12, 40, 12, 40, 12, 40, 12]); }); var fa = c.s0 > 0 ? -0.5 : PI + 0.5; c.gm.push(c.fx('a2gm_rift', { x: q[0], y: q[1], r: big ? 128 : 112, as: big ? [[fa, 0, 0, 1, 21], [-fa * 0.9, 6, 4, 0.72, 12], [fa + 1.25, -6, 0, 0.5, 8]] : [[fa, 0, 0, 1, 19], [fa + 1.1, 0, 2, 0.45, 7]], dur: 4.3 })); }
    bits(c, q[0], q[1], [GM.lit, GM.st], L ? 12 : 4); },
  cancel: bbCut('gm', 'gmCut') }); });


var VK = { ink: '#1c2c48', w: '#f8fbff', sh: '#b8cce8', b: '#6cb0f0', gold: '#ffe090', lit: '#e0f4ff' };
function pega(g, u) {      // 내리꽂는 흰 말 (앞이 +x). u: 날개를 접은 정도
  bf(g, VK.b, [[-24, 0], [-40, -6], [-54, 2]], function (v) { return 5 * (1 - v * 0.7); }); [[-14, 8, -26, 18, -36, 16], [-8, 9, -16, 21, -26, 22], [12, 8, 24, 14, 34, 10], [16, 5, 30, 6, 38, 0]].forEach(function (q) { lim(g, VK.ink, VK.sh, [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], 2.4); }); pk(g, VK.ink, VK.sh, [[0, -4], [-14 - 20 * u, -20 - 26 * (1 - u)], [-26 - 24 * u, -16 - 30 * (1 - u)], [-22 - 20 * u, -8 - 16 * (1 - u)], [-30 - 18 * u, -4 - 12 * (1 - u)], [-14, 4]], 2.4); g.beginPath(); g.moveTo(-24, 2); g.bezierCurveTo(-24, -12, 10, -13, 18, -8); g.bezierCurveTo(24, -4, 22, 10, 8, 11); g.bezierCurveTo(-8, 13, -24, 13, -24, 2); g.closePath(); g.lineWidth = 3; g.strokeStyle = VK.ink; g.stroke(); g.fillStyle = VK.w; g.fill(); pk(g, VK.ink, VK.w, [[10, -9], [28, -22], [42, -17], [47, -10], [40, -7], [32, -10], [21, 3]], 2.6); pk(g, VK.ink, VK.w, [[27, -21], [26, -30], [32, -22]], 1.8); disc(g, VK.ink, 36, -15, 1.6); poly(g, VK.b, [[28, -22], [20, -24], [18, -18], [10, -20], [9, -13], [2, -12], [12, -6]]); pk(g, VK.ink, VK.w, [[6, -6], [-6 - 26 * u, -24 - 34 * (1 - u)], [-18 - 30 * u, -22 - 38 * (1 - u)], [-16 - 24 * u, -12 - 26 * (1 - u)], [-26 - 22 * u, -10 - 18 * (1 - u)], [-22 - 14 * u, -2 - 8 * (1 - u)], [-6, 5]], 2.6);
}

var VKD = ['#5c7498', '#a8bcd8', '#e8f0fc'];
function vkPega(G, g, u, t) {      // 흰 말에 그늘과 빛을 입힌다: 배의 그늘, 등의 밝은 면, 깃의 결, 금빛 굽, 빛나는 갈기
  pega(g, u); disc(g, VK.sh, -4, 7, 15, 3.6); disc(g, W, -2, -6, 13, 2.6); [[-30, 16], [-22, 22], [30, 12], [36, 2]].forEach(function (q) { disc(g, VK.gold, q[0], q[1], 2.6, 2); });
  for (var i = 0; i < 4; i++) bf(g, VK.b, [[-2 - i * 3, -8 - i * 3], [-10 - (6 + i * 5) * (0.4 + u * 0.6), -16 - i * 5 - 14 * (1 - u)]], 0.7);
  G.glow(g, 16, -16, 12, VK.b, 0.5); G.glow(g, 30, -14, 18, VK.lit, 0.35); G.flare(g, 36, -15, 4, W, 0.9, t * 3);
  bf(g, VK.ink, [[6, -12], [52, 5]], 2.2); bf(g, '#d8b860', [[6, -12], [40, 0.6]], 1.2); pk(g, VK.ink, VK.lit, [[38, -3], [58, 7], [41, 4]], 1.2); G.streak(g, 30, -3, 58, 7, 2, VK.lit, 0.9); G.flare(g, 57, 7, 9, W, 1, t * 5);      // 창: 금빛 자루와 빛나는 날
}
ik('vk_field', 0, function (G, g, p, f, time, V, x, y) {      // 바닥: 하늘빛이 비추는 길과 커지는 그림자, 꽂힌 뒤의 긴 자국과 내리는 깃털
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, C = cos(p.a), S = sin(p.a), D = p.D, i, A, gy = y + 6; g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  var da = b < 0 ? 1 : 1 - u01(b / 0.35), k = G.out(el / 0.3);
  if (da > 0) { for (i = 0; i < 6; i++) G.soft(g, x + C * (i + 0.8) * 17 * k, gy + S * (i + 0.8) * 17 * k, 24, '#101c34', 0.6 * da, 0.6);
    G.streak(g, x + C * 8, gy + S * 8, x + C * D * k, gy + S * D * k, 5, VK.b, 0.45 * da); G.streak(g, x + C * 8, gy + S * 8, x + C * D * k, gy + S * D * k, 1.4, VK.lit, 0.8 * da);
    for (i = 0; i < 5; i++) { var v = (t * 1.4 + i * 0.2) % 1; G.flare(g, x + C * D * v, gy + S * D * v, 5, VK.lit, 0.8 * da * sin(PI * v), i); }
    G.shadow(g, x + C * 14, gy - 4 + S * 14, 8 + 18 * u01(el / p.go), 0.45 * da * u01(el / p.go)); }
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.2), q = u01(b / (p.dur - p.go)), hot = 1 - u01(b / 1), L = D * G.out(b / 0.25);
    for (i = 0; i < 5; i++) G.soft(g, x + C * (i + 1) * 20, gy + S * (i + 1) * 20, 22, '#101c34', 0.7 * fade, 0.55);
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[VK.b, 6, 0.22 + 0.3 * hot], [VK.lit, 2, 0.45 + 0.45 * hot], [W, 0.8, hot]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * fade * m[2]; g.beginPath(); g.moveTo(x + C * 6, gy + S * 6); g.lineTo(x + C * L, gy + S * L); g.stroke(); }); g.restore(); g.globalAlpha = A;
    G.crack(g, x + C * D, gy - 4 + S * D, 22, 3, 0.8 * fade, VK.b);
    G.drift(g, x + C * D * 0.55, gy + 6, Math.abs(C) * D + 70, 120, t, 8, [W, VK.lit, VK.gold], G.n(V, 12), fade * min(1, b * 3), { s: 3.4, fall: 0.32, sway: 9 }); }
});
ik('vk_dive', 1, function (G, g, p, f, time, V, x, y) {      // 하늘빛을 타고 곧장 떨어져 길을 긋는다. 각성은 빛으로 된 말들이 쐐기꼴로 뒤따른다
  var el = f * p.dur, t = V.calmN ? 0.3 : el, i, n = p.n, A = g.globalAlpha, top = V.cam.y + 58 / (V.k || 2), C = cos(p.a), S = sin(p.a);
  if (el < p.go + 0.2) { var sa = min(1, el * 6) * (1 - sg(el, p.go - 0.1, p.go + 0.2)); g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createLinearGradient(0, top, 0, y); gr.addColorStop(0, VK.lit); gr.addColorStop(1, 'rgba(160,210,255,0)'); g.fillStyle = gr; g.globalAlpha = A * sa * 0.34; g.beginPath(); g.moveTo(x - C * 70 - 14, top); g.lineTo(x - C * 70 + 14, top); g.lineTo(x + C * 10 + 30, y + 6); g.lineTo(x + C * 10 - 30, y + 6); g.fill(); g.restore(); g.globalAlpha = A; }      // 구름이 열린 빛살
  for (i = n - 1; i >= 0; i--) { var k = Math.ceil(i / 2), s = i % 2 ? 1 : -1, d = k * 0.05, u = sg(el, d, p.go + d), v = X.ease(sg(el, p.go - 0.1 + d, p.go + 0.4 + d)), a = min(1, u * 6) * (1 - sg(v, 0.75, 1)), D = p.D, bk = -k * 17, sd = s * k * 17, X0 = x - C * 60 * (1 - u * u) + C * (v * D + bk) - S * sd, Y0 = y - 8 - (1 - u * u) * 130 + S * (v * D + bk) + C * sd * 0.7; if (u <= 0) continue;
    g.globalAlpha = A * a; if (v) { G.streak(g, X0 - C * 90 * v, Y0 - S * 90 * v, X0, Y0, i ? 5 : 9, i ? VK.gold : VK.b, 0.6); G.streak(g, X0 - C * 60 * v, Y0 - S * 60 * v - 5, X0, Y0 - 5, i ? 2 : 4, W, 0.7); }
    put(g, X0, Y0, p.s * (i ? 0.62 : 1), i ? 0.62 : 1, (1 - u) * 0.9 + (C * p.s < 0.3 ? (S > 0 ? 0.5 : -0.5) : 0), function () {
      if (i) { g.globalAlpha = A * a * 0.42; pega(g, 0.8); g.globalAlpha = A * a; G.glow(g, 0, -4, 34, VK.gold, 0.55); G.glow(g, 30, -14, 12, W, 0.6); G.streak(g, 6, -12, 50, 4, 1.6, VK.gold, 0.9); }
      else { g.globalAlpha = A * a * 0.22; g.save(); g.translate(-13, -3); pega(g, 1 - v * 0.7); g.restore(); g.globalAlpha = A * a; G.glow(g, -4, -6, 44, VK.b, 0.3); vkPega(G, g, 1 - v * 0.7, t); } }); g.globalAlpha = A; }
});
ik('b2vk_wings', 1, function (G, g, p, f, time, V, x, y) {      // 끝내기: 빛의 큰 날개 한 쌍이 펴진다. 위로 뻗은 날개 뼈대에서 깃이 줄지어 늘어지고, 한 번 크게 친 뒤 깃털이 되어 흩어진다
  var el = f * p.dur, op = G.back(u01(el / 0.3)), fl = V.calmN ? 0 : sin(u01((el - 0.3) / 0.5) * PI) * 0.28, a = 1 - sg(f, 0.55, 1), R = p.big ? 128 : 106, s, i, n = V.lite ? 7 : 11, A = g.globalAlpha, cy = y - 14;
  if (el < 0.12) G.glow(g, x, y - 8, 40, W, 0.8 * (1 - el / 0.12)); bbPop(G, g, x, y - 4, 40, u01(el / 0.5), VK.lit, 0.3); G.glow(g, x, cy - 20, 70, VK.b, 0.3 * a);
  function arm(s, q) { var lift = 0.62 - fl; return [x + s * q * R * 0.98 * op, cy - (q * R * lift + sin(PI * q) * R * 0.2) * op]; }
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (s = -1; s <= 1; s += 2) { for (i = n - 1; i >= 0; i--) { var q = (i + 0.6) / n, P0 = arm(s, q), an = 0.15 + q * 1.05 + fl, L = R * (0.3 + 0.52 * sin(PI * (0.18 + q * 0.7))) * op, w = 8.5 - q * 3.4, tx = P0[0] + s * sin(an) * L, ty = P0[1] + cos(an) * L, mx = P0[0] + s * sin(an - 0.35) * L * 0.55, my = P0[1] + cos(an - 0.35) * L * 0.55, nx = cos(an) * s, ny = -sin(an);      // 깃 하나: 뼈대에서 아래 바깥으로 휘어 늘어진다
      [[VK.b, 1.5, 0.2], [VK.lit, 1, 0.42], [W, 0.36, 0.75]].forEach(function (m) { g.fillStyle = m[0]; g.globalAlpha = A * a * m[2] * (0.3 + 0.7 * q); g.beginPath(); g.moveTo(P0[0], P0[1]); g.quadraticCurveTo(mx + nx * w * m[1], my + ny * w * m[1], tx, ty); g.quadraticCurveTo(mx - nx * w * m[1], my - ny * w * m[1], P0[0], P0[1]); g.fill(); }); }
    [[VK.b, 9, 0.25], [VK.lit, 4.4, 0.7], [W, 1.6, 0.95]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * a * m[2]; g.beginPath(); g.moveTo(x, cy); for (i = 1; i <= 8; i++) { var P1 = arm(s, i / 8); g.lineTo(P1[0], P1[1]); } g.stroke(); }); }      // 날개 뼈대
  g.restore(); g.globalAlpha = A; G.flare(g, x, cy, 16, W, a, el * 2);
  for (i = 0; i < 3; i++) { var r = u01((el - 0.3 - i * 0.1) / 0.7); if (r > 0 && r < 1) G.ring(g, x, y + 4, G.out(r) * (110 + i * 34), i % 2 ? W : VK.b, (1 - r) * 0.8, { w: 3.4 - i }); }      // 날갯짓의 바람
  if (el < 0.7) G.sparks(g, x, y - 6, el / 0.7, 8, VK.gold, { n: G.n(V, 14), r: 70, up: 0.7, len: 7, grav: 8 });
});
ik('vk_hits', 1, function (G, g, p, f, time, V, x, y) {      // 발굽과 창에 스친 적마다 한 번에: 길을 따라 그어지는 흰 줄
  p.pts.forEach(function (q, j) { var X1 = q[0] * 16 + 8, Y1 = q[1] * 16 + 2, an = p.a + (j % 2 ? 0.45 : -0.4), L = 19 * G.out(f * 3); G.streak(g, X1 - cos(an) * L, Y1 - sin(an) * L, X1 + cos(an) * L, Y1 + sin(an) * L, 2.6 * (1 - f), VK.lit, 1 - f); bbPop(G, g, X1, Y1, 13, f, VK.b, j); });
});
ik('vk_veil', 1, function (G, g, p, f, time, V, x, y) { var o = X.ease(sg(f, 0, 0.4)), a = min(1, (1 - f) * 3), s, i, A = g.globalAlpha; G.glow(g, x, y - 18, 34 * o, VK.b, 0.45 * a); G.ring(g, x, y + 4, 34 * G.out(f), VK.lit, (1 - f) * 0.8, { w: 2 }); for (s = -1; s <= 1; s += 2) for (i = 0; i < 6; i++) put(g, x, y - 20, 1, 1, 0, function () { g.rotate(PI / 2 - s * (0.2 + i * 0.24) * o); g.globalAlpha = A * a * 0.8; pk(g, VK.b, VK.w, [[4, -3], [30 + i, -3], [35 + i, 0], [30 + i, 3], [4, 3]], 1); poly(g, VK.sh, [[4, 0], [33 + i, 0], [30 + i, 3], [4, 3]]); }); g.globalAlpha = A; G.embers(g, x, y, 40, 40, f * 2, 4, VK.lit, 5, a); });

var vkHue = ['#ff4c6c', '#ff9a3c', '#ffe45c', '#5cf09c', '#4cc0ff', '#8c7cff', '#e87cff'];
ik('a2vk_beam', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), t = V.calmN ? 0 : el, o = G.out(el / 0.16), a = 1 - u01((el - 0.9) / (p.dur - 0.9)), H = y - S.y + 30, X0 = x - p.s * H * 0.34, Y0 = y - H, w = (p.big ? 36 : 28) * (0.55 + 0.45 * a), i, j, n = 7, A = g.globalAlpha, nx, ny, L = Math.hypot(x - X0, y - Y0); nx = (y - Y0) / L; ny = -(x - X0) / L; y += 6;
  function pt(u, e) { var k = 0.42 + 0.58 * u; return [X0 + (x - X0) * u + nx * e * w * k, Y0 + (y - Y0) * u + ny * e * w * k]; }
  g.save(); g.globalCompositeOperation = 'lighter'; G.glow(g, (x + X0) / 2, (y + Y0) / 2, w * 2.4, '#a8d0ff', 0.45 * a, H / (w * 5));
  for (i = 0; i < n; i++) { var e0 = i / n * 2 - 1, e1 = (i + 1) / n * 2 - 1, P = [pt(0, e0), pt(o, e0), pt(o, e1), pt(0, e1)]; g.fillStyle = vkHue[i]; g.globalAlpha = A * a * 0.62; pts(g, P); g.fill(); for (j = 0; j < (V.lite ? 2 : 6); j++) { var q = (t * (1.5 + 0.7 * hs(i, j)) + hs(i * 7 + j, 3)) % 1, q2 = min(o, q + 0.1); if (q > o) continue; g.globalAlpha = A * a * 0.55 * sin(PI * q); g.fillStyle = W; pts(g, [pt(q, e0 + 0.03), pt(q2, e0 + 0.03), pt(q2, e0 + 0.03 + 0.2 * hs(j, i)), pt(q, e0 + 0.03 + 0.2 * hs(j, i))]); g.fill(); } }
  g.strokeStyle = W; g.lineWidth = 1.3; g.globalAlpha = A * a * 0.95; [-1, 1].forEach(function (e) { var B = pt(0, e), C = pt(o, e); g.beginPath(); g.moveTo(B[0], B[1]); g.lineTo(C[0], C[1]); g.stroke(); }); for (j = 0; j < 9; j++) { var v = (j / 9 + t * 0.35) % 1; if (v > o) continue; var B2 = pt(v, -1), C2 = pt(v, 1); g.globalAlpha = A * a * 0.4 * sin(PI * v); g.beginPath(); g.moveTo(B2[0], B2[1]); g.lineTo(C2[0], C2[1]); g.stroke(); } g.restore(); g.globalAlpha = A;
  if (el < 0.6) { var h = el / 0.6; for (i = 0; i < 4; i++) G.ring(g, x, y, 12 + (150 - i * 22) * G.out(h), vkHue[i * 2], (1 - h) * 0.9, { w: 3 * (1 - h) + 0.8, sq: 0.55 }); G.flare(g, x, y - 6, 54 * (1 - h), W, 1 - h, 0.2); }
  if (!V.lite) for (i = 0; i < 16; i++) { var z = (t * 0.8 + hs(i, 31)) % 1, pz = pt(z, (hs(i, 32) - 0.5) * 3); G.flare(g, pz[0], pz[1], 7 * sin(PI * z), i % 2 ? W : vkHue[i % 7], a * sin(PI * z), i); }
});
ik('a2vk_road', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, a = 1 - u01((el - p.dur + 1.6) / 1.6), t = V.calmN ? 0 : el, D = p.D, n = 11, i, j, w = p.big ? 30 : 24, A; g.globalAlpha *= a; A = g.globalAlpha;
  U.frame(g, x, y + 6, p.a, function () { var v = Math.abs(sin(p.a)) > 0.7 ? 1 : 0.62; G.soft(g, D / 2, 0, D * 0.95, '#0c1430', 1, 0.62); G.soft(g, D / 2, 0, D * 0.75, '#0c1430', 0.9, 0.55); g.globalCompositeOperation = 'lighter';
    for (i = 0; i < n; i++) { var T = i * 0.035, o = G.back((el - T) / 0.2), x0 = i / n * D, x1 = (i + 0.9) / n * D; if (el < T) continue; var hot = 1 - u01((el - T) / 1.4); for (j = 0; j < 7; j++) { var e0 = (j / 7 * 2 - 1) * w * v * o, e1 = ((j + 0.94) / 7 * 2 - 1) * w * v * o, sh = 0.5 + 0.5 * sin(t * 3 - i * 0.8 + j * 0.5); g.fillStyle = vkHue[j]; g.globalAlpha = A * (0.5 + 0.3 * sh + 0.2 * hot); pts(g, [[x0 + 2, e0], [x1 + 2, e0], [x1, e1], [x0, e1]]); g.fill(); if (hs(i * 7 + j, 4) > 0.66) { g.fillStyle = W; g.globalAlpha = A * 0.5 * sh; pts(g, [[x0 + 3, e0 + 0.6], [x0 + (x1 - x0) * 0.6, e0 + 0.6], [x0 + 2, e1 - 0.6]]); g.fill(); } } }
    var L = D * u01(el / 0.4); g.strokeStyle = W; g.lineWidth = 1.2; g.globalAlpha = A * 0.9; [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(0, s * (w * v + 1.6)); g.lineTo(L, s * (w * v + 1.6)); g.stroke(); }); });
  g.globalAlpha = A; var ex = x + cos(p.a) * D * 0.6, ey = y + 6 + sin(p.a) * D * 0.6; if (!V.lite) for (i = 0; i < 14; i++) { var q = (t * 0.4 + hs(i, 3)) % 1, d = hs(i, 5) * D; G.flare(g, x + cos(p.a) * d + (hs(i, 6) - 0.5) * 30, y + 6 + sin(p.a) * d + (hs(i, 7) - 0.5) * 30 - q * 46, 5 * sin(PI * q), vkHue[i % 7], sin(PI * q), i); }
});
b0.scene('a2vk_hall', { sky: ['#1c2468', '#6c5cb8', '#f0a890'], gnd: ['#c8b0e0', '#8c7cb8', '#504c8c'], gl: '#fff4c0', bake: function (q) {      // 구름 위의 금빛 전당: 높은 탑들이 층층이 선다
  var i; [[0, '#d8a8c8', 0.7], [1, '#ffc860', 1]].forEach(function (m) { for (i = 0; i < 9; i++) { var d = Math.abs(i - 4) / 4, h = [84, 62, 128, 92, 186, 100, 136, 66, 90][i] * (m[0] ? 1 : 0.9) + (m[0] ? 0 : 30), x = 220 + (i - 4) * 44 + (m[0] ? 0 : 23), w = m[0] ? [12, 8, 14, 9, 19, 9, 14, 8, 12][i] : 9, y = 224 - h; q.fillStyle = m[0] ? '#8c5828' : '#a880b0'; q.fillRect(x - w - 1.5, y, w * 2 + 3, h); var gr = q.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, m[1]); gr.addColorStop(0.35, m[0] ? '#fff8c8' : '#f4d8e8'); gr.addColorStop(1, m[0] ? '#c87c28' : '#b888b8'); q.fillStyle = gr; q.fillRect(x - w, y, w * 2, h); q.beginPath(); q.moveTo(x - w - 3, y + 1); q.quadraticCurveTo(x - 3, y - 12, x, y - 36); q.quadraticCurveTo(x + 3, y - 12, x + w + 3, y + 1); q.fill(); if (m[0]) { q.fillStyle = '#a86420'; for (var j = 1; j < h / 24; j++) { q.fillRect(x - w, y + j * 24 - 8, w * 2, 2.4); q.fillRect(x - 2, y + j * 24, 4, 8); } } } }); for (i = 0; i < 40; i++) { var cx = 440 * hs(i, 21), cy = 206 + 16 * hs(i, 23), r = 11 + 13 * hs(i, 25); q.fillStyle = i < 20 ? '#e0d0f4' : '#ffffff'; q.beginPath(); q.arc(cx, cy, r, 0, PI * 2); q.fill(); } } });
function vkCup(k) { return b0.bake('vkCup' + k, 130, 170, function (q) {      // 잔칫상 (원점 60, 158): 열매 음료를 담은 금잔 · 접시에 담긴 만화 고기
  q.translate(60, 158); q.lineJoin = q.lineCap = 'round'; q.strokeStyle = '#1c1008'; q.lineWidth = 5; function gr(a, b, c) { var r = q.createLinearGradient(-36, 0, 36, 0); r.addColorStop(0, a); r.addColorStop(0.5, b); r.addColorStop(1, c); return r; } if (k) { q.fillStyle = gr('#ffffff', '#d8e0f0', '#7888a8'); q.beginPath(); q.ellipse(0, -8, 54, 13, 0, 0, PI * 2); q.fill(); q.stroke(); q.save(); q.translate(0, -48); q.rotate(-0.16); [-1, 1].forEach(function (s) { q.fillStyle = '#fffbec'; q.beginPath(); q.moveTo(s * 32, -7); q.lineTo(s * 50, -7); q.bezierCurveTo(s * 54, -22, s * 70, -14, s * 62, -1); q.bezierCurveTo(s * 72, 12, s * 54, 20, s * 50, 8); q.lineTo(s * 32, 8); q.closePath(); q.fill(); q.stroke(); }); var m = q.createRadialGradient(-10, -14, 3, 0, 0, 42); m.addColorStop(0, '#ffb070'); m.addColorStop(0.5, '#c8602c'); m.addColorStop(1, '#702808'); q.fillStyle = m; q.beginPath(); q.ellipse(0, 0, 40, 32, 0, 0, PI * 2); q.fill(); q.stroke(); q.strokeStyle = '#581c08'; q.lineWidth = 3.4; [-14, 2, 17].forEach(function (x) { q.beginPath(); q.moveTo(x, -18); q.quadraticCurveTo(x + 7, 0, x, 18); q.stroke(); }); q.fillStyle = '#fff0d0b0'; q.beginPath(); q.ellipse(-15, -16, 10, 5, -0.5, 0, PI * 2); q.fill(); q.restore(); q.fillStyle = '#38983c'; q.strokeStyle = '#103c14'; q.lineWidth = 2.6; [[-38, -14, -0.4], [38, -13, 0.5], [-24, -8, 0.3], [22, -7, -0.3]].forEach(function (o) { q.beginPath(); q.ellipse(o[0], o[1], 13, 6, o[2], 0, PI * 2); q.fill(); q.stroke(); }); return; }
  q.fillStyle = gr('#fff4b8', '#f0b838', '#8c5010'); q.beginPath(); q.ellipse(0, -5, 30, 9, 0, 0, PI * 2); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-7, -8); q.quadraticCurveTo(-4, -40, -9, -50); q.lineTo(9, -50); q.quadraticCurveTo(4, -40, 7, -8); q.closePath(); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-37, -112); q.bezierCurveTo(-38, -62, -20, -48, 0, -48); q.bezierCurveTo(20, -48, 38, -62, 37, -112); q.closePath(); q.fill(); q.stroke(); [-20, 0, 20].forEach(function (x, i) { q.fillStyle = ['#58b0ff', '#ff5870', '#58b0ff'][i]; q.beginPath(); q.arc(x, -84, 5.6, 0, PI * 2); q.fill(); q.lineWidth = 2.4; q.stroke(); }); q.lineWidth = 5; q.fillStyle = '#ffe48c'; q.beginPath(); q.ellipse(0, -112, 38, 11, 0, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#e83878'; q.beginPath(); q.ellipse(0, -111, 31, 7.4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ff90b8'; q.beginPath(); q.ellipse(-9, -113, 11, 2.4, 0, 0, PI * 2); q.fill(); q.lineWidth = 3; [[-15, -122, 11, '#7c48d8'], [5, -127, 12, '#e84858'], [19, -119, 9, '#7c48d8']].forEach(function (o) { q.fillStyle = o[3]; q.beginPath(); q.arc(o[0], o[1], o[2], 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#ffffffa0'; q.beginPath(); q.arc(o[0] - o[2] * 0.35, o[1] - o[2] * 0.35, o[2] * 0.28, 0, PI * 2); q.fill(); }); q.fillStyle = '#ffffff90'; q.beginPath(); q.ellipse(-24, -96, 4, 11, 0.1, 0, PI * 2); q.fill(); }); }

kind('a2vk_feast', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var n = V.lite ? 7 : 12, I = b0.ring(x, y, n, 85, 51, 0.26).map(function (o) { return [o[0], o[1], o[2], 0]; }), ch = V.calmN ? 0 : Math.pow(max(0, sin(t * 3.4 - 2.6)), 6); if (p.big) I = b0.ring(x, y, 9, 104, 65, 0.6).map(function (o) { return [o[0], o[1], o[2], 1]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); al *= 1 - 0.42 * u01((t - 2.7) / 0.8); g.save(); g.globalAlpha *= al; G.glow(g, x, y, 108, '#ffd860', 0.4, 0.6); I.forEach(function (o) { var k = o[2] + o[3] * 5, T = 0.05 + o[2] * 0.055 + o[3] * 0.5, u = (t - T) / 0.22, z = (o[1] < y ? 0.34 : 0.27), lean = ch * 0.22 * (o[2] % 2 ? 1 : -1); if (u <= 0) return; var h = u < 1 ? -90 * (1 - u * u) : -7 * ch, sq = u > 1 ? 1 - 0.14 * Math.exp(-(u - 1) * 1.6) * cos((u - 1) * 6) : 1; G.shadow(g, o[0], o[1] + 2, 15, 0.45); b0.stamp(g, vkCup(k % 2), o[0], o[1] + 3 + h, 60, 158, lean, z * (2 - sq), z * sq); var ty = o[1] - 116 * z + h; if (u > 1) { if (k % 2) for (i = 0; i < 2; i++) { var q = (tm * 0.5 + i / 2 + hs(k, 3)) % 1, S3 = []; for (j = 0; j < 7; j++) S3.push([o[0] + (i ? 9 : -9) * z * 2 + 3 * sin(j * 0.9 + tm * 3 + k), ty + 20 * z - 14 * q - j * 3]); g.globalAlpha = al * 0.6 * sin(PI * q); bf(g, '#ffffff', S3, function (v) { return 2.2 * sin(PI * v); }); } g.globalAlpha = al; } if (ch > 0.2) for (i = 0; i < 7; i++) { var b = -PI * (0.15 + 0.7 * i / 6), d = 26 * (1 - ch) + 8; if (k % 2) continue; disc(g, '#901848', o[0] + cos(b) * d, ty + sin(b) * d, 2.5 * ch); disc(g, '#ff70a8', o[0] + cos(b) * d, ty + sin(b) * d, 1.7 * ch); } if (Math.pow(max(0, sin(tm * 2.5 + k * 1.8)), 10) > 0.3) G.flare(g, o[0] - 9 * z * 3, o[1] - 80 * z, 13, '#ffffff', 1, 0.4); });
  if (p.big) { var fo = u01((t - 1.1) / 0.3) * (1 - u01((t - 3.6) / 0.6)); if (fo > 0) b0.ring(x, y, 6, 64, 38, 0).forEach(function (o) { for (i = 0; i < (V.lite ? 7 : 16); i++) { var w = (tm * 1.15 + i / 16 + o[2] * 0.1) % 1, dx = (hs(i, o[2]) - 0.5) * 34 * w, hy = o[1] - (o[1] < y ? 84 : 54) * 4 * w * (1 - w) * (0.8 + 0.3 * hs(i, 7)) * fo; disc(g, '#a06810', o[0] + dx, hy, 2.9 * fo, 3.5 * fo); disc(g, i % 3 ? '#ffc838' : '#fff4b0', o[0] + dx - 0.3, hy - 0.5, 2.1 * fo, 2.7 * fo); } G.glow(g, o[0], o[1], 16, '#ffd050', fo); }); } for (i = 0; i < (V.lite ? 6 : 20); i++) { var q2 = (tm * 0.2 + hs(i, 4)) % 1, fx2 = x + (hs(i, 5) - 0.5) * 190 + 16 * sin(q2 * 7 + i), fy = y - 112 + 146 * q2; g.globalAlpha = al * sin(PI * q2); put(g, fx2, fy, 1, 1, 1.1 * sin(q2 * 8 + i), function () { bf(g, '#7890b8', [[-8, 0], [0, -1.4], [8, 0]], function (v) { return 3.5 * sin(PI * v) + 0.4; }); bf(g, '#ffffff', [[-7, 0], [0, -1.4], [7, 0]], function (v) { return 2.6 * sin(PI * v); }); bf(g, '#a8b8d8', [[-9, 0.4], [7, -0.4]], 0.35); }); } g.restore(); g.globalAlpha = 1;
} });
two('valkyrie', function (id, big, B) { reg(id, big, { motion: big ? '언니들과 쐐기꼴로 내리꽂기' : '날개 말을 타고 내리꽂기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.7 : 0.15)).castPose(VK.lit).sfx('ready'); c.at(0.14, function () { if (!c.vkCut) c.sfx('fallWhistle'); });
    c.vk = [c.fx('vk_field', { x: c.o[0], y: c.o[1], a: c.a0, D: 104, go: e, dur: e + 2.5 }), c.fx('vk_dive', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, D: 104, n: big ? 5 : 1, go: B[0] - 0.12, dur: B[0] + 0.6 }), bbSay(c, big ? '언니들, 가자!' : '내려와!', [VK.ink, W, VK.ink])];
    if (big) c.at(B[0] + 0.1, function () { if (!c.vkCut) c.vk.push(c.fx('vk_dive', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, D: 110, n: 3, go: B[1] - B[0] - 0.2, dur: B[1] - B[0] + 0.45 })); }); },
  beat: function (c, i, L) { var P = []; c.hits(function (x, y) { P.push([x, y]); bits(c, x, y, [VK.w, VK.lit, VK.gold], 4, { spd: 70, up: 60, grav: 40, life: 0.7, size: 2.4 }); }, 8);
    if (L) { if (big) c.vk.push(c.fx('a2vk_hall', { x: c.o[0] + cos(c.a0) * 3.5, y: c.o[1] + sin(c.a0) * 3.5, dur: 3 })); c.vk.push(c.fx('a2vk_road', { x: c.o[0] + cos(c.a0) * 0.6, y: c.o[1] + sin(c.a0) * 0.6, a: c.a0, D: 104, big: big, dur: 4.3 })); c.vk.push(c.fx('a2vk_beam', { x: c.o[0] + cos(c.a0) * 4, y: c.o[1] + sin(c.a0) * 4, s: c.s0, big: big, dur: big ? 2.6 : 2.2 })); c.sfx('hf_holy'); } if (L) c.at(1.3, function (c2) { if (c.vkCut) return; c2.sfx('shout').sfx('coinLand'); c.vk.push(c2.fx('a2vk_feast', { x: c.o[0] + cos(c.a0) * 3.5, y: c.o[1] + sin(c.a0) * 3.5, big: big, dur: big ? 5 : 4.4 })); if (K.G) K.G.buzz(c2, [20, 40, 20, 40, 20, 40, 20]); [0.3, 0.5, 0.7, 1.25].forEach(function (d) { c2.at(d, function (c3) { if (!c.vkCut) c3.sfx('coinLand').shake(0.08); }); }); }); if (L) c.vk.push(c.fx('b2vk_wings', { x: c.o[0] + cos(c.a0) * 4, y: c.o[1] + sin(c.a0) * 4, big: big, dur: 1.6 })); if (P.length) c.vk.push(c.fx('vk_hits', { x: c.ux, y: c.uy, pts: P, a: c.a0, dur: 0.3 }));
    c.boom(L ? 'slam' : 'kick').shake(L ? (big ? 0.42 : 0.3) : 0.2).stop(L ? 0.07 : 0.03); bbTap(c, c.cx, c.cy, 42, VK.b); if (L) bbEnd(c, VK.b, big, 'vkCut'); },
  cancel: bbCut('vk', 'vkCut') }); });



var CR = { ink: '#4c1c30', o: '#ff9c30', g: '#ffd050', hot: '#fffbe0', red: '#e84858', k: '#2c1408' };
var CRD = ['#5c3420', '#a87448', '#ecc890'];
function flame(g, V, x, y, r, n, t, C, sd) { g.fillStyle = C; g.beginPath(); for (var i = 0; i <= n * 2; i++) { var b = i / n * PI, d = r * (i % 2 ? 0.72 : 1.05 + hs(i + kn(V, t, 14), sd) * 0.35); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * d, y + sin(b) * d - (i % 2 ? 0 : max(0, -sin(b)) * r * 0.5)); } g.closePath(); g.fill(); }
kind('cr_none', { L: 0, draw: function () {} });
ik('cr_field', 0, function (G, g, p, f, time, V, x, y) {      // 겨눈 자리의 바닥: 금빛 테가 조여들고, 박자마다 물결, 끝나면 그을린 자리에 잔불
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, gy = y + 4, i, z, A; g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  if (b < 0.3) { var k = G.out(el / 0.35), da = b < 0 ? 1 : 1 - b / 0.3;
    G.soft(g, x, gy, 74 * k, CR.k, 0.75 * da, 0.62); G.soft(g, x, gy, 52 * k, CR.k, 0.6 * da, 0.62); G.ring(g, x, gy, 42 + 36 * (1 - k), CR.g, 0.8 * da * k, { w: 1.8 });
    for (i = 0; i < 4; i++) { z = i * PI / 2 + t * 1.2; G.flare(g, x + cos(z) * 42, gy + sin(z) * 42 * 0.46, 6, CR.hot, 0.8 * da * k, z); }
    (p.bt || []).forEach(function (bt) { var q = (el - bt) / 0.4; if (q > 0 && q < 1) G.ring(g, x, gy, 10 + G.out(q) * 46, CR.o, 1 - q, { w: 2.6 }); }); }
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.2), q = u01(b / (p.dur - p.go));
    bbScar(G, g, x, y, p.big ? 44 : 34, 8, 0.85 * fade, CR.o, CR.k);
    if (b < 0.5) G.ring(g, x, gy, 16 + G.out(b / 0.5) * (p.big ? 84 : 64), CR.g, 1 - b / 0.5, { w: 3.2 });
    for (i = 0; i < (V.lite ? 2 : 4); i++) { z = i * 1.7 + 0.4; G.fire(g, x + cos(z) * 22, gy + sin(z) * 11, 9, 13 * (1 - q * 0.7), t + i, 3 + i, 0.8 * fade * (1 - q * 0.6)); }
    G.embers(g, x, gy, 64, 36, t * 1.1, 4, CR.g, G.n(V, 7), fade);
    }
});
ik('cr_fist', 1, function (G, g, p, f, time, V, x, y) {      // 두 주먹에 켜진 별. 번갈아 내지르면 빛줄기가 뻗어 겨눈 자리에서 터진다
  var el = f * p.dur, t = V.calmN ? 0.3 : el, ch = X.ease(sg(el, 0.02, p.ts[0] - 0.12)), a = min(1, f * 9) * min(1, (1 - f) * 7), tx = p.tx * 16 + 8, ty = p.ty * 16 + 2, b = Math.atan2(ty - y + 16, tx - x), i, v, z, im = DS.blImg ? DS.blImg('fx-palmwind') : null; g.globalAlpha *= a;
  [-1, 1].forEach(function (s, k) { var fi = 0; p.ts.forEach(function (bt, j) { if (j % 2 === k) fi = max(fi, el < bt ? sg(el, bt - 0.07, bt) : 1 - sg(el, bt + 0.04, bt + 0.26)); });
    var bx = x + cos(b) * (12 + fi * 12) - sin(b) * s * 12, by = y - 10 + sin(b) * (12 + fi * 12) + cos(b) * s * 10, r = 3 + ch * 2.4 + fi * 3;
    if (ch < 1 && !V.lite) for (i = 0; i < 5; i++) { v = (t * 2.2 + hs(i, k + 3)) % 1; z = i * 1.3 + k; G.streak(g, bx + cos(z) * (24 - 18 * v), by + sin(z) * (24 - 18 * v), bx + cos(z) * (14 - 12 * v), by + sin(z) * (14 - 12 * v), 0.8, CR.g, 0.8 * sin(PI * v)); }
    if (fi > 0.3) G.streak(g, tx, ty, bx + cos(b) * 12, by + sin(b) * 12, 2.6 * fi, k ? CR.o : CR.g, fi * 0.9); G.streak(g, bx + cos(b) * 12, by + sin(b) * 12, tx, ty, 1.6 * fi, CR.hot, fi * 0.8);
    G.glow(g, bx, by, r * 3.4, k ? CR.o : CR.g, 0.6); if (im) { var iw = 20 + fi * 7 + ch * 3, ih = iw * 117 / 157, fa = Math.abs(b) > PI / 2; g.save(); g.translate(bx, by); g.rotate(b); g.scale(1, fa ? -1 : 1); g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, -iw * 0.56, -ih / 2, iw, ih); g.restore(); G.glow(g, bx + cos(b) * iw * 0.3, by + sin(b) * iw * 0.3, r * 1.6, CR.hot, 0.5 + 0.4 * fi); } else G.orb(g, bx, by, r * 0.8, k ? CR.o : CR.g, 0.9); G.flare(g, bx + cos(b) * 9, by + sin(b) * 9, r * 2.2, CR.hot, 0.7, t * 3 * s); });
  p.ts.forEach(function (bt, j) { var q = (el - bt) / 0.42; if (q <= 0 || q >= 1) return; bbPop(G, g, tx, ty, 30, q, j % 2 ? CR.o : CR.g, j + 0.4); G.lines(g, tx, ty, 12, 26 + 20 * G.out(q), 8, j + 2, CR.g, 0.5 * (1 - q), 0.8); G.sparks(g, tx, ty, q, 5 + j, CR.hot, { n: G.n(V, 10), r: 40, len: 7 }); });
});
ik('b2cr_nova', 1, function (G, g, p, f, time, V, x, y) {      // 끝내기: 별이 켜진다. 금빛 빛살이 사방으로 화면 끝까지 뻗고, 머리 위 하늘에 빛의 고리가 넓어진다
  var q = U.follow(V, p), el = f * p.dur, t = V.calmN ? 0.3 : el, X0 = q[0], Y0 = q[1] - 8, i, u, n = V.lite ? 8 : 12, a = 1 - sg(f, 0.28, 0.8), go = G.out(el / 0.22), A = g.globalAlpha;
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + 0.26 + t * 0.25, big2 = i % 3 === 0, L = (big2 ? 230 : 150) * go; G.streak(g, X0 + cos(an) * L, Y0 + sin(an) * L * 0.86, X0 + cos(an) * 9, Y0 + sin(an) * 8, big2 ? 6 : 3.4, big2 ? CR.g : CR.o, a * (big2 ? 0.75 : 0.5)); if (big2) G.streak(g, X0 + cos(an) * L * 0.9, Y0 + sin(an) * L * 0.78, X0 + cos(an) * 9, Y0 + sin(an) * 8, 1.6, CR.hot, a * 0.9); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = CR.hot; g.globalAlpha = A * a; g.translate(X0, Y0); var S2 = (p.big ? 40 : 32) * G.back(u01(el / 0.18)); g.beginPath(); for (i = 0; i < 8; i++) { var r2 = i % 2 ? S2 * 0.16 : (i % 4 ? S2 * 0.72 : S2 * 1.3), b2 = i * PI / 4 - PI / 2; g[i ? 'lineTo' : 'moveTo'](cos(b2) * r2, sin(b2) * r2); } g.fill(); g.restore(); g.globalAlpha = A;      // 네 갈래 큰 별
  G.glow(g, X0, Y0, 46, CR.g, 0.6 * a); G.glow(g, X0, Y0, 16, W, 0.8 * a);
  var hy = max(V.cam.y + 58 / (V.k || 2) + 10, Y0 - 74), hr = 20 + 130 * G.out(el / 0.9), ha = 1 - u01(el / 1.1); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[CR.o, 9, 0.25], [CR.g, 4, 0.8], [W, 1.4, 0.9]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1] * (0.4 + 0.6 * ha); g.globalAlpha = A * ha * m[2]; g.beginPath(); g.ellipse(X0, hy, hr, hr * 0.3, 0, 0, PI * 2); g.stroke(); }); g.restore(); g.globalAlpha = A;      // 하늘의 고리
  for (i = 0; i < 2; i++) { u = u01((el - i * 0.1) / 0.6); if (u > 0 && u < 1) G.ring(g, X0, Y0 + 12, G.out(u) * (56 + i * 22), i ? CR.hot : CR.g, (1 - u) * (1 - u), { w: 3.4 - i }); }
  if (el < 0.6) G.sparks(g, X0, Y0, el / 0.6, 21, CR.g, { n: G.n(V, 16), r: 70, up: 0.5, len: 9 });
  G.embers(g, X0, Y0 + 10, 30, 60, t * 1.6, 6, CR.g, G.n(V, 8), 1 - f);
});
ik('cr_glow', 1, function (G, g, p, f, time, V, x, y) {      // 타오르는 몸: 머리 위까지 일렁이는 불꽃과, 저절로 뻗는 빛줄기
  var q = U.follow(V, p), B = st(V, p, 'cr_star') || st(V, p, 'cr_star2'), a = min(1, p.t * 4, max(0, (p.dur - p.t) * 3)), X0 = q[0], Y0 = q[1] - 6, t = V.calmN ? 0 : p.t; g.globalAlpha *= a; var A = g.globalAlpha;
  G.pool(g, X0, Y0 + 8, 24, CR.o, 0.5); G.glow(g, X0, Y0 - 2, 24 + 2 * sin(t * 6), CR.o, 0.42);
  g.globalAlpha = A * 0.3; flame(g, V, X0, Y0 - 2, 19, 11, t, CR.o, 2); g.globalAlpha = A * 0.34; flame(g, V, X0, Y0 - 1, 13, 9, t + 1, CR.g, 4); g.globalAlpha = A;
  G.embers(g, X0, Y0 + 8, 28, 40, t, 3, CR.hot, V.lite ? 3 : 5, 0.9);
  if (B && B.shot) { if (p.sn !== B.n) { p.sn = B.n; p.sT = p.t; p.sh = B.shot; } }
  if (p.sh) { var z = 1 - (p.t - p.sT) / 0.36; if (z > 0) { var tx = p.sh[0] * 16 + 8, ty = p.sh[1] * 16 + 4; G.beam(g, X0, Y0, tx, ty, 2.4 * z, CR.g, min(1, z * 2), t); G.hit(g, tx, ty, 22, 1 - z, CR.o, p.sn || 1); } }
});
ik('cr_sun', 1, function (G, g, p, f, time, V, x, y) {      // 하늘에 그린 빛의 고리. 그 한가운데를 온몸으로 뚫고 내려온다
  var el = f * p.dur, u = X.ease(sg(el, 0, 0.44)), d = sg(el, p.go - 0.2, p.go), b = el - p.go, H = 66, a = b < 0 ? 1 : 1 - u01(b / 0.5), i, A = g.globalAlpha, hy = y - H, he = -PI / 2 + PI * 2 * u;
  G.glow(g, x, hy, 52, CR.o, 0.3 * u * a, 0.4);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[CR.o, 8, 0.3], [CR.g, 4, 0.9], [W, 1.4, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * a * m[2]; g.beginPath(); g.ellipse(x, hy, 40 + (b > 0 ? 30 * G.out(b / 0.5) : 0), 15 + (b > 0 ? 11 * G.out(b / 0.5) : 0), 0, -PI / 2, he); g.stroke(); }); g.restore(); g.globalAlpha = A;
  if (u < 1) { G.orb(g, x + cos(he) * 40, hy + sin(he) * 15, 4.5, CR.g, 1); G.flare(g, x + cos(he) * 40, hy + sin(he) * 15, 13, CR.hot, 1, el * 6); G.sparks(g, x + cos(he) * 40, hy + sin(he) * 15, (el * 5) % 1, Math.floor(el * 5), CR.g, { n: 4, r: 12, len: 4 }); }
  else if (b < 0) { var Y1 = y - 150 + d * d * 150 - 4; G.streak(g, x, Y1 - 96, x, Y1, 8, CR.o, 1); G.streak(g, x, Y1 - 60, x, Y1, 4.4, CR.g, 1); G.orb(g, x, Y1, 7, CR.g, 1); G.flare(g, x, Y1, 20, CR.hot, 1, el * 5); if (d > 0.5) G.ring(g, x, hy, 40 + 20 * (d - 0.5), CR.hot, 1 - d, { w: 2, sq: 0.38 }); }
  else { if (b < 0.14) { G.glow(g, x, y - 4, 26 + 24 * (1 - b / 0.14), W, 0.8 * (1 - b / 0.14)); }
    G.hit(g, x, y - 2, 52, u01(b / 0.55), CR.o, 6); G.lines(g, x, y, 18, 40 + 50 * G.out(b / 0.5), 14, 9, CR.g, 0.7 * (1 - u01(b / 0.5)), 0.6);
    if (b < 0.7) { G.sparks(g, x, y - 4, b / 0.7, 13, CR.hot, { n: G.n(V, 18), r: 78, len: 9, up: 0.5, grav: 30 }); G.debris(g, x, y, b / 0.7, 5, '#a88458', { n: G.n(V, 7), r: 50, h: 26 }); } }
});

function crGal() { return b0.bake('crGal', 420, 420, function (q) { var i, gr; q.translate(210, 210); q.globalCompositeOperation = 'lighter'; gr = q.createRadialGradient(0, 0, 0, 0, 0, 205); gr.addColorStop(0, '#ffe0a0'); gr.addColorStop(0.12, '#ff9c40b0'); gr.addColorStop(0.45, '#8c305070'); gr.addColorStop(0.8, '#2c286040'); gr.addColorStop(1, '#14184000'); q.fillStyle = gr; q.fillRect(-210, -210, 420, 420); for (i = 0; i < 900; i++) { var v = Math.pow(hs(i, 3), 0.75), arm = i % 4, b = arm * PI / 2 + v * 4.4 + (hs(i, 5) - 0.5) * (0.9 - 0.45 * v), r = 12 + 188 * v, px = cos(b) * r, py = sin(b) * r, c = ['#ffd870', '#ff7c5c', '#8cc8ff', '#ffffff'][(i * 7 + (v * 3 | 0)) % 4], z = i % 23 ? 1 + 2 * hs(i, 7) : 4.5; if (i % 3 === 0) { gr = q.createRadialGradient(px, py, 0, px, py, 15); gr.addColorStop(0, c + '50'); gr.addColorStop(1, c + '00'); q.fillStyle = gr; q.fillRect(px - 15, py - 15, 30, 30); } q.fillStyle = c; q.beginPath(); q.arc(px, py, z * 0.6, 0, PI * 2); q.fill(); } }); }
ik('a2cr_gal', 0, function (G, g, p, f, time, V, x, y) {
  var im = crGal(); if (!im) return; var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, a = 1 - u01((el - p.dur + 1.5) / 1.5), t = V.calmN ? 0.3 : G.t(V, time), R = 98 * G.back(u01(el / 0.5)), i; y += 7; g.globalAlpha = A * a * 0.86 * u01(el / 0.3); g.fillStyle = '#080a24'; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = A * a; if (p.lo) G.soft(g, x, y, 185, '#080a24', 1, 0.6); else for (i = 0; i < 46; i++) star4(g, i % 3 ? '#fff4d0' : '#a0c8ff', S.x + S.w * hs(i, 3), S.y + S.h * hs(i, 5), 1 + 1.6 * hs(i, 7) * (0.5 + 0.5 * sin(t * 3 + i * 2))); g.imageSmoothingEnabled = true; g.save(); g.translate(x, y); g.scale(1, 0.58); g.rotate(-t * 0.5); g.globalCompositeOperation = 'lighter'; g.drawImage(im, -R * 1.05, -R * 1.05, R * 2.1, R * 2.1); g.globalAlpha = A * a * 0.55; g.rotate(0.15); g.drawImage(im, -R * 1.05, -R * 1.05, R * 2.1, R * 2.1); g.restore(); G.ring(g, x, y, R, CR.g, 0.6 * a, { w: 1.6, sq: 0.58 }); if (!p.lo) b0.edge(g, S, A * a); g.globalAlpha = A;
});

ik('a2cr_comet', 1, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, H = y - S.top, i, j, T = p.big ? 1.75 : 1.5; function at3(v) { var q = v / T, b, r; if (q > 1) { q = q - 1; return [x + 10 * sin(q * 9), y - H * 0.55 - q * H * 2.6, 1]; } b = -PI / 2 + q * PI * 2 * 2.5; r = 74 - 26 * q; return [x + sin(b) * r * p.s, y - 20 - H * 0.5 * q - cos(b) * 30, -cos(b)]; }
  var C = [], n = V.lite ? 16 : 34; for (j = 0; j <= n; j++) { var v = el - j * 0.014; if (v < 0) break; C.push(at3(v)); } if (C.length > 2 && el < T + 0.75) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * 0.55; bf(g, CR.red, C, function (v) { return 12 * (1 - v); }); g.globalAlpha = A * 0.8; bf(g, CR.o, C, function (v) { return 7 * (1 - v); }); g.globalAlpha = A; bf(g, CR.hot, C, function (v) { return 3 * (1 - v); }); g.globalCompositeOperation = 'source-over'; var h = C[0]; G.glow(g, h[0], h[1], 30, CR.g, 1); G.flare(g, h[0], h[1], 34, CR.hot, 1, el * 3); disc(g, '#ffffff', h[0], h[1], 4.6); for (j = 2; j < C.length; j += 3) star4(g, j % 2 ? CR.hot : '#8cc8ff', C[j][0] + (hs(j, 3) - 0.5) * 15, C[j][1] + (hs(j, 5) - 0.5) * 15 + j * 0.5, 3.4 * (1 - j / n)); }
  for (i = 0; i < (V.lite ? 5 : 17); i++) { var u = (el - T - 0.18 - 0.9 * hs(i, 3)) / 0.5; if (u <= 0 || u >= 1) continue; var ex = S.x + S.w * hs(i, 5), ey = y - 30 + 88 * hs(i, 7), dx = (ex - x) * 0.5 + 26 * p.s, D = ey - S.top + 20, px = ex - dx * (1 - u), py = ey - D * (1 - u); g.globalAlpha = A * sin(PI * min(1, u * 1.2 + 0.1) * 0.95); g.globalCompositeOperation = 'lighter'; bf(g, CR.g, [[px, py], [px - dx * 0.28, py - D * 0.28]], function (v) { return 2.4 * (1 - v); }); bf(g, '#ffffff', [[px, py], [px - dx * 0.12, py - D * 0.12]], function (v) { return 1.2 * (1 - v); }); g.globalCompositeOperation = 'source-over'; if (u > 0.86) G.flare(g, ex, ey, 15, CR.hot, 1, i); } g.globalAlpha = A;
});
two('carol', function (id, big, B) { reg(id, big, { motion: big ? '빛의 고리를 온몸으로 뚫기' : '두 주먹에 별을 켜고 쏘기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.7 : 0.15)).castPose(CR.g).sfx('charge');
    c.cr = [c.fx('cr_field', { x: c.cx, y: c.cy, go: e, bt: B.slice(0, -1), big: big, dur: e + 2.4 }), c.fx('cr_fist', { x: c.o[0], y: c.o[1], tx: c.cx, ty: c.cy, ts: B.slice(0, 2), dur: B[1] + 0.45 }), bbSay(c, big ? '해가 뜬다!' : '불 켤게.', [CR.ink, W, CR.ink])];
    if (big) c.at(B[1] + 0.08, function () { if (c.crCut) return; c.sfx('whirl'); c.cr.push(c.fx('cr_sun', { x: c.cx, y: c.cy, go: B[2] - B[1] - 0.08, dur: B[2] - B[1] + 0.75 })); }); },
  beat: function (c, i, L) { c.boom(L ? 'boom' : 'thunder').shake(L ? (big ? 0.45 : 0.3) : 0.18).stop(L ? 0.07 : 0.03); bbTap(c, c.cx, c.cy, 42, CR.g);
    if (L) { c.cr.push(c.fx('b2cr_nova', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, big: big, dur: 1.5 })); bbEnd(c, CR.g, big, 'crCut'); c.cr.push(c.fx('a2cr_gal', { lo: !big,  x: c.cx, y: c.cy, dur: 3.8 }), c.fx('a2cr_comet', { x: c.cx, y: c.cy, s: c.s0, big: big, dur: big ? 3.5 : 3.2 })); [0.35, 0.95, big ? 1.75 : 1.5].forEach(function (t3, j3) { c.at(t3, function () { if (!c.crCut) { c.sfx(j3 === 2 ? 'boom' : 'swoosh').shake(j3 === 2 ? 0.22 : 0.08); if (K.G) K.G.buzz(c, j3 === 2 ? 36 : 14); } }); }); }
    c.hits(function (x, y) { bits(c, x, y, [CR.g, CR.hot, CR.o], L ? 5 : 3); }, 6); },
  cancel: bbCut('cr', 'crCut') }); });



var QL = { ink: '#1c0c30', p: '#ff5c98', y: '#ffe060', c: '#58e0f0', g: '#8cf078', o: '#ff9840', gun: '#5c6478', red: '#b83440', k: '#0c0618' };
var FLO = [QL.p, QL.y, QL.c, QL.g, QL.o];
ik('ql_floor', 0, function (G, g, p, f, time, V, x, y) {      // 알록달록한 네모 불판. 박자마다 빛깔이 바뀐다. 끝박 뒤에는 천천히 꺼진다
  var el = f * p.dur, a = min(1, f * 9) * bbFade(el, p.dur, 1.2), n = 0, h = 0, i, k, R = p.r, A, t = G.t(V, time), b = el - p.go; p.ts.forEach(function (bt) { if (el >= bt) { n++; h = max(0, 1 - (el - bt) / 0.24); } }); if (V.calmN) n = 1;
  g.globalAlpha *= a; A = g.globalAlpha; G.soft(g, x, y + 4, (R + 2) * 26, QL.k, 0.85, 0.62); G.soft(g, x, y + 4, (R + 1.4) * 19, QL.k, 0.8, 0.62);
  for (k = -R; k <= R; k++) for (i = -R - 1; i <= R + 1; i++) { if (Math.abs(i) + Math.abs(k) > R + 1) continue; var on = (i + k + n + 20) % 2 === 0, col = FLO[(i * 2 + k * 3 + n * 2 + 50) % 5], ed = 1 - 0.55 * (Math.abs(i) + Math.abs(k)) / (R + 1), tx = x + i * 16, ty = y + k * 12 + 4;
    g.globalAlpha = A * ed * (on ? 0.5 + h * 0.3 : 0.16); g.fillStyle = col; g.fillRect(tx - 7.2, ty - 5.2, 14.4, 10.4); g.globalAlpha = A * ed * (on ? 0.9 : 0.3); g.fillStyle = G.tone(col, 0.5); g.fillRect(tx - 7.2, ty - 5.2, 14.4, 1.2);
    g.globalAlpha = A; if (on && !V.lite) G.glow(g, tx, ty, 13, col, ed * (0.28 + 0.5 * h), 0.7); }
  g.globalAlpha = A;
  if (b >= 0 && b < 0.9) for (i = 0; i < 5; i++) { var v = u01((b - i * 0.09) / 0.5); if (v > 0 && v < 1) G.ring(g, x, y + 4, G.out(v) * (30 + R * 22), FLO[i], (1 - v) * 0.9, { w: 3 }); }
  if (b >= 0) G.drift(g, x, y + 10, (R + 2) * 30, 110, t, 6, FLO, G.n(V, 16), min(1, b * 3), { s: 2.8, fall: 0.45 });      // 색종이
});
ik('ql_spot', 1, function (G, g, p, f, time, V, x, y) {      // 위에서 내려와 바닥을 훑는 색 조명 셋
  var el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 4), t = V.calmN ? 0.3 : el, top = V.cam.y + 58 / (V.k || 2), i, A = g.globalAlpha; g.globalCompositeOperation = 'lighter';
  for (i = 0; i < (V.lite ? 2 : 3); i++) { var sx = x + (i - 1) * 46, fx2 = x + sin(t * 2.2 + i * 2.1) * (24 + p.r * 9) + (i - 1) * 12, fy = y + 6 + cos(t * 1.7 + i) * 8, gr = g.createLinearGradient(0, top, 0, fy); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, FLO[(i * 2) % 5]);
    g.globalAlpha = A * a * 0.2; g.fillStyle = gr; g.beginPath(); g.moveTo(sx - 3, top); g.lineTo(sx + 3, top); g.lineTo(fx2 + 17, fy); g.lineTo(fx2 - 17, fy); g.fill(); g.globalAlpha = A; G.glow(g, fx2, fy, 22, FLO[(i * 2) % 5], a * 0.4, 0.45); }
});
ik('ql_guns', 0, function (G, g, p, f, time, V, x, y) {      // 까딱이는 두 총. 쿵은 왼손, 짝은 오른손. 끝박에는 둘을 모아
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), n = p.ts.length, bob = V.calmN ? 0 : Math.abs(sin(el * PI / p.per)) * 4, last = p.ts[n - 1], jn = p.join ? X.ease(sg(el, last - 0.4, last - 0.1)) : 0, up = jn * 20, A = g.globalAlpha;
  [0, 1].forEach(function (z) { var fi = 0, k = 0; p.ts.forEach(function (bt, i) { var me = i % 2 === z || (p.join && i === n - 1); if (me && el >= bt - 0.02) { fi = max(0, 1 - (el - bt) / 0.2); k = i; } });
    var s = z ? 1 : -1, b = p.a - s * 0.22 * (1 - jn), hx = x + cos(p.a) * 12 - sin(p.a) * s * 15 * (1 - jn * 0.7), hy = y - 14 - bob - up + sin(p.a) * 12 + cos(p.a) * s * 13 * (1 - jn * 0.7), sc = cos(p.a) < 0 ? -1 : 1, an = b * (1 - fi * 0.4) + p.a * fi * 0.4;
    U.frame(g, hx, hy, an, function () { g.scale(0.82, 0.82 * sc); g.rotate(-fi * 0.35); g.globalAlpha = A * a; pk(g, QL.ink, QL.red, [[-8, 2], [-1, 2], [-4, 14], [-10, 12]], 2); pk(g, QL.ink, QL.gun, [[-11, -5], [10, -5], [14, -3], [14, 2], [-3, 4], [-11, 3]], 2.2); poly(g, '#8c94a8', [[-10, -4], [10, -4], [13, -2.4], [-10, -2.4]]); bf(g, QL.c, [[-6, -1], [9, -1]], 1.1); }); g.globalAlpha = A * a;
    if (fi) { var mx = hx + cos(an) * 15, my = hy + sin(an) * 15; G.flare(g, mx, my, 16 * fi + 3, FLO[k % 5], fi, an); G.streak(g, mx, my, mx + cos(an) * 22 * fi, my + sin(an) * 22 * fi, 3.4 * fi, QL.y, fi); } });
  g.globalAlpha = A * a; if (up > 1) [-1, 1].forEach(function (s) { G.streak(g, x + s * 6, y + 24, x + s * 5, y + 6 - up * 0.4, 3.4, QL.o, 0.9); G.glow(g, x + s * 6, y + 22, 9, QL.y, 0.6); });
  put(g, x - 2, y - 36 - bob - up, p.join ? 1 : 1.5, p.join ? 1 : 1.5, 0, function () { g.globalAlpha = A * a; g.strokeStyle = QL.ink; g.lineWidth = 3.6; g.beginPath(); g.arc(0, 2, 9, PI, 0); g.stroke(); g.strokeStyle = QL.o; g.lineWidth = 1.8; g.stroke(); [-9, 9].forEach(function (q) { dk(g, QL.ink, QL.o, q, 4, 3.6, 4.4, 2); }); });
});
ik('ql_note', 1, function (G, g, p, f, time, V, x, y) {      // 총알이 음표가 되어 날아간다. 한 박자의 음표를 한 조각이 모두 그린다
  var u = min(1, f / 0.4), a = 1 - sg(f, 0.5, 1), A = g.globalAlpha;
  p.pts.forEach(function (q0, j) { var q = wdPos(V, q0), c1 = FLO[(p.ci + j) % 5], X1 = x + (q[0] - x) * u, Y1 = y - 16 + (q[1] - 4 - y + 16) * u, ub = max(0, u - 0.3), hv = sg(f, 0.4, 1);
    if (u < 1) G.streak(g, x + (q[0] - x) * ub, y - 16 + (q[1] - 4 - y + 16) * ub, X1, Y1, 2.2 * p.sz, c1, 0.8); else { bbPop(G, g, q[0], q[1] - 4, 13 * p.sz, hv, c1, j); if (j < 4) G.sparks(g, q[0], q[1] - 4, hv, j + p.ci, c1, { n: 4, r: 16 * p.sz, len: 4 }); }
    G.glow(g, X1, Y1 - hv * 16, 9 * p.sz, c1, a * 0.55);
    put(g, X1, Y1 - hv * 16, p.sz, p.sz, sin(f * 9) * 0.3, function () { g.globalAlpha = A * a; [[QL.ink, 1.6], [c1, 0]].forEach(function (m) { disc(g, m[0], -3, 4, 4.4 + m[1], 3.4 + m[1]); bf(g, m[0], [[0.6, 4], [0.6, -10]], 1.1 + m[1] * 0.7); bf(g, m[0], [[0.6, -10], [7, -7], [8, -2]], 1.6 + m[1] * 0.7); }); disc(g, W, -4.4, 3, 1.3, 0.9); }); g.globalAlpha = A; });
});
ik('ql_fin', 0, function (G, g, p, f, time, V, x, y) {      // 끝박: 거울 공이 내려와 오색 빛살이 화면 끝까지 돈다. 각성은 모아 쏜 두 줄기가 한 점에서 터진다
  var el = f * p.dur, t = V.calmN ? 0.3 : el, tx = p.tx * 16 + 8, ty = p.ty * 16 + 2, R = p.big ? 13 : 16, dn = G.back(u01(el / 0.22)), a = min(1, el * 8) * (1 - sg(f, 0.7, 1)), bx = x + (p.mx || 0), by = V.cam.y + 58 / (V.k || 2) + (y - (p.big ? 58 : 66) - V.cam.y - 58 / (V.k || 2)) * dn, i, k, A = g.globalAlpha;
  if (p.big && el < 0.3) { G.beam(g, x - 3, y - 34, tx, ty, 2.2 * (1 - el / 0.3), QL.p, 1 - el / 0.3, el); G.beam(g, x + 3, y - 34, tx, ty, 1.6 * (1 - el / 0.3), QL.y, 1 - el / 0.3, el + 1); }
  if (p.big) { bbPop(G, g, tx, ty, 46, u01(el / 0.55), QL.y, 0.3); if (el < 0.7) G.sparks(g, tx, ty, el / 0.7, 9, QL.c, { n: G.n(V, 16), r: 66, len: 8, up: 0.5 }); }
  for (i = 0; i < (V.lite ? 6 : 10); i++) { var an = i * 0.6283 + t * 0.9, L = 200 * G.out(el / 0.3); G.streak(g, bx + cos(an) * L, by + sin(an) * L, bx + cos(an) * R, by + sin(an) * R, 3.2, FLO[i % 5], a * 0.42); }      // 빛살: 화면 끝까지
  g.globalAlpha = A * a; g.strokeStyle = QL.ink; g.lineWidth = 1.2; g.beginPath(); g.moveTo(bx, V.cam.y); g.lineTo(bx, by - R); g.stroke();
  G.glow(g, bx, by, R * 2.6, '#c8d8ff', a * 0.5); disc(g, QL.ink, bx, by, R + 1.4); disc(g, '#4c5878', bx, by, R);
  for (k = -3; k <= 3; k++) for (i = -3; i <= 3; i++) { var u = (i + 0.5 + (t * 2.4) % 1) / 3.6, v = (k + 0.5) / 3.6, d = u * u + v * v; if (d > 0.86) continue; var sh = hs(i + Math.floor(t * 2.4) * 7, k + 3); g.globalAlpha = A * a; g.fillStyle = sh > 0.8 ? W : sh > 0.5 ? FLO[(i + k + 10) % 5] : sh > 0.25 ? '#a8b8d8' : '#6c7898'; g.fillRect(bx + u * R - 1.3 * (1 - d * 0.5), by + v * R - 1.3, 2.6 * (1 - d * 0.5), 2.6); }
  g.globalAlpha = A; disc(g, 'rgba(255,255,255,0.5)', bx - R * 0.35, by - R * 0.4, R * 0.3, R * 0.22); G.flare(g, bx - R * 0.4, by - R * 0.45, 9 + 4 * sin(t * 14), W, a * 0.9, t * 2); G.flare(g, bx + R * 0.5, by + R * 0.2, 6, FLO[Math.floor(t * 8) % 5], a * 0.8, -t * 3);
});
ik('b2ql_eq', 0, function (G, g, p, f, time, V, x, y) {      // 8.9.40 스타로드만의 끝내기: 무대 뒤의 소리 막대가 박자마다 뛰다가 끝박에 화면 위 끝까지 한꺼번에 솟는다. 꼭대기의 흰 눈금이 천천히 내려오며 여운이 된다
  var el = f * p.dur, b = el - p.go, a = min(1, f * 12) * bbFade(el, p.dur, 0.9), n = V.lite ? 11 : 17, bw = 11, base = y - 27, top = V.cam.y + 58 / (V.k || 2), H = base - top + 30, t = V.calmN ? 0.3 : el, i, j, A = g.globalAlpha, last = p.ts.length - 1;
  for (i = 0; i < n; i++) { var bx = x + (i - (n - 1) / 2) * (bw + 2) - bw / 2, col = FLO[i % 5], h = 7 + 5 * sin(t * 7 + i * 1.3), cap = 0, q, k;
    for (k = 0; k < last; k++) { q = el - p.ts[k]; if (q >= 0) { var pkh = 18 + 40 * hs(i, k + 2); h = max(h, pkh * Math.exp(-q * 4.5)); cap = max(cap, pkh * (1 - q * 0.7)); } }
    if (b >= 0) { var dl = hs(i, 9) * 0.08; h = max(h, H * (b < 0.12 + dl ? G.out(b / (0.12 + dl)) : Math.exp(-(b - 0.12 - dl) * (1.5 + hs(i, 11) * 1.5)))); cap = max(cap, H * min(1, b / 0.12) * (1 - max(0, b - 0.5) / 1.9)); }
    cap = max(cap, h);
    g.globalAlpha = A * a * 0.82; g.fillStyle = G.tone(col, -0.45); g.fillRect(bx, base - h, bw, h); g.fillStyle = col; g.fillRect(bx, base - h, bw - 2.5, h); g.fillStyle = G.tone(col, 0.5); g.fillRect(bx, base - h, 2.5, h);
    g.globalAlpha = A * a * 0.5; g.fillStyle = QL.k; for (j = 6; j < h; j += 6) g.fillRect(bx, base - j, bw, 1.2);
    g.globalAlpha = A * a; g.fillStyle = W; g.fillRect(bx, base - cap - 3.4, bw, 2.2);
    if (b >= 0 && b < 0.7 && !V.lite) G.glow(g, bx + bw / 2, base - h, 16, col, a * (1 - b / 0.7) * 0.7); }
  g.globalAlpha = A; if (b >= 0 && b < 0.5) { G.ring(g, x, y + 4, 20 + 250 * G.out(b / 0.5), QL.p, (1 - b / 0.5) * 0.9, { w: 4, sq: 0.6 }); G.ring(g, x, y + 4, 10 + 170 * G.out(b / 0.5), QL.c, (1 - b / 0.5) * 0.7, { w: 2.4, sq: 0.6 }); }
});

ik('a2ql_club', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha * (1 - u01((el - p.dur + 1.4) / 1.4)), t = V.calmN ? 0.35 : el, i, j, k, by = y - 42, C = ['#ff4890', '#ffb030', '#40d878', '#38b8ff', '#a860ff'], bt = t * 2.6, pu = Math.exp(-(bt % 1) * 3.4); g.globalAlpha = A * u01(el / 0.25); g.fillStyle = '#0c0620'; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); if (!p.lo) G.glow(g, x, by, 150, '#8c38d8', 0.6);
  var nb = p.lo ? 0 : 17, bw = (S.w + 6) / 17, mx = by - S.top - 14; for (i = 0; i < nb; i++) { var h = mx * (0.36 + 0.64 * Math.abs(sin(i * 1.37 + Math.floor(bt) * 2.1)) * (0.45 + 0.55 * pu)) * G.out(el / 0.3), n = Math.floor(h / 6); for (j = 0; j < n; j++) { var c = j / (mx / 6) > 0.72 ? '#ff4890' : j / (mx / 6) > 0.45 ? '#ffb030' : i % 2 ? '#40d8c8' : '#38b8ff'; g.globalAlpha = A * 0.35; g.fillStyle = c; g.fillRect(S.x - 3 + i * bw, by - 6 - j * 6, bw - 0.6, 5.4); g.globalAlpha = A; g.fillRect(S.x - 2 + i * bw, by - 5 - j * 6, bw - 2.6, 3.6); } }
  g.globalAlpha = A; var rows = 8, H2 = S.y + S.h - by, vx = x; for (j = 0; j < rows; j++) { var v0 = Math.pow(j / rows, 1.45), v1 = Math.pow((j + 1) / rows, 1.45), y0 = by + H2 * v0, y1 = by + H2 * v1, s0 = 13 + 21 * v0, s1 = 13 + 21 * v1; for (i = -9; i < 9; i++) { var X0 = vx + i * s0, X1 = vx + (i + 1) * s0, X2 = vx + (i + 1) * s1, X3 = vx + i * s1; if (X1 < S.x - 20 || X0 > S.x + S.w + 20) continue; var cx2 = (X0 + X2) / 2 - x, cy2 = ((y0 + y1) / 2 - y) * 1.7, d = Math.sqrt(cx2 * cx2 + cy2 * cy2), wv = Math.pow(0.5 + 0.5 * cos(d * 0.07 - t * 6), 3), ci = (Math.floor(d / 26 - t * 0.9) % 5 + 5) % 5; k = 0.25 + 0.62 * wv; var lf = p.lo ? 1 - u01((d - 40) / 24) : 1; if (lf <= 0) continue; g.globalAlpha = A * lf; poly(g, '#080414', [[X0, y0], [X1, y0], [X2, y1], [X3, y1]]); g.globalAlpha = A * lf * k * (d < 44 ? 0.6 : 1); poly(g, C[ci], [[X0 + 1, y0 + 0.8], [X1 - 1, y0 + 0.8], [X2 - 1, y1 - 0.8], [X3 + 1, y1 - 0.8]]); if (wv > 0.75) { g.globalAlpha = A * 0.5; poly(g, '#ffffff', [[X0 + 2, y0 + 1.4], [X1 - 2, y0 + 1.4], [X1 - 4, y0 + 2.6], [X0 + 3, y0 + 2.6]]); } } } if (!p.lo) b0.seam(g, S, by, '#4c2878', A * 0.8, t); if (!p.lo) b0.edge(g, S, A); g.globalAlpha = A;
});
ik('a2ql_notes', 1, function (G, g, p, f, time, V, x, y) {      // 빛깔 음표가 춤추며 떠오르고, 거울 공이 뿌린 네모 빛 조각이 돈다
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, a = 1 - u01((el - p.dur + 0.7) / 0.7), n = V.lite ? 8 : 24, i, C = ['#ff78a8', '#ffc860', '#78f0a0', '#78d0ff', '#c898ff']; for (i = 0; i < n; i++) { var T = 2 * hs(i, 2), u = (el - T) / 1.5; if (u <= 0 || u >= 1) continue; var px = S.x + S.w * hs(i, 3) + sin(u * 9 + i) * 9, py = y + 40 - (y - S.top + 50) * u - 5 * Math.abs(sin(el * 8 + i)), z = 0.8 + 0.6 * hs(i, 5), c = C[i % 5]; if (py > y - 40 && Math.abs(px - x) < 44) continue; g.globalAlpha = A * a * min(1, u * 6, (1 - u) * 5); G.glow(g, px, py, 13 * z, c, 0.5); put(g, px, py, z, z, 0.2 * sin(el * 8 + i), function () { function st2(x0) { bf(g, '#140828', [[x0 + 2.6, 2], [x0 + 2.6, -10]], 1.9); disc(g, '#140828', x0, 3, 4.2, 3.4); bf(g, c, [[x0 + 2.6, 2], [x0 + 2.6, -10]], 0.9); disc(g, c, x0, 3, 3, 2.3); } if (i % 2) { bf(g, '#140828', [[-2.4, -10], [7.6, -11]], 2.6); st2(-5); st2(5); bf(g, c, [[-2.4, -10], [7.6, -11]], 1.6); } else { st2(0); bf(g, '#140828', [[2.6, -10], [7, -7], [6.4, -2]], 2); bf(g, c, [[2.6, -10], [7, -7], [6.4, -2]], 1.1); } }); } g.globalAlpha = A;
});
two('quill', function (id, big, B) { reg(id, big, { motion: big ? '박자를 타다 떠올라 끝박 쏘기' : '노래 박자에 맞춰 번갈아 쏘기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.6 : 0.15)).castPose(QL.p).sfx('tellTick');
    c.ql = [big ? null : c.fx('b2ql_eq', { x: (c.o[0] + c.cx) / 2, y: c.o[1], ts: B, go: e, dur: e + 2.6 }), c.fx('ql_floor', { x: c.o[0], y: c.o[1], r: big ? 4 : 2, ts: B, go: e, dur: e + 1.9 }), c.fx('ql_spot', { x: c.o[0], y: c.o[1], r: big ? 4 : 2, dur: e + 0.5 }), c.fx('ql_guns', { x: c.o[0], y: c.o[1], a: c.a0, ts: B, per: B[1] - B[0], join: big, dur: e + 0.4 }), bbSay(c, big ? '다음 곡!' : '노래 틀게.', [QL.ink, W, QL.ink])]; },
  beat: function (c, i, L) { var M = marks(c).slice(0, 6); if (L) c.ql.push(c.fx('a2ql_club', { lo: !big,  x: c.cx, y: c.cy, dur: 3.7 }), c.fx('a2ql_notes', { x: c.cx, y: c.cy, dur: 3.2 })); if (L) [0.4, 0.8, 1.2, 1.6].forEach(function (t3, j3) { c.at(t3, function () { if (!c.qlCut) { c.sfx(j3 % 2 ? 'guard' : 'quakeHit').shake(0.06); if (K.G) K.G.buzz(c, 14); } }); }); if (L) c.ql.push(c.fx('ql_fin', { x: c.o[0], y: c.o[1], tx: c.cx, ty: c.cy, big: big, mx: big ? 0 : (c.cx - c.o[0]) * 8, dur: big ? 1.7 : 2.2 }));
    if (M.length) c.ql.push(c.fx('ql_note', { x: c.o[0], y: c.o[1], pts: M, ci: i, sz: big ? (L ? 1.6 : 1) : 1.5, dur: 0.42 }));
    c.sfx(i % 2 ? 'guard' : 'quakeHit').sfx('hf_laser').shake(L ? 0.28 : 0.1).stop(L ? 0.06 : 0.01); bbTap(c, c.o[0], c.o[1], 36, FLO[i % 5]);
    if (L) { c.boom('boom').light(c.cx, c.cy, 46, QL.p, 0.7, 0.4); bbEnd(c, QL.p, big, 'qlCut'); }
    c.hits(function (x, y) { bits(c, x, y, [FLO[i % 5], QL.y], L ? 5 : 2); }, 6); },
  cancel: bbCut('ql', 'qlCut') }); });



var RC = { ink: '#2c2018', st: '#98a4b0', d: '#5c6874', o: '#ff9838', y: '#ffe080', r: '#c86038', sack: '#b89058', smoke: '#6c645c', k: '#1c140c', w: '#c8e8ff' };
var RCD = ['#3c3630', '#6c645c', '#a8a098'];
function junk(g, i) { if (i === 0) { pk(g, RC.ink, RC.st, [[-8, -5], [8, -5], [6, 6], [-6, 6]], 2); poly(g, '#d8e0e8', [[-7, -4], [7, -4], [6.6, -2], [-6.6, -2]]); poly(g, RC.d, [[-6.2, 3], [6.2, 3], [6, 5], [-6, 5]]); bf(g, RC.ink, [[8, -3], [16, -4]], 1.6); } else if (i === 1) { dk(g, RC.ink, '#c89830', 0, 0, 7, 7, 2); disc(g, RC.y, -0.8, -0.8, 5.4); disc(g, '#fff4c0', -2.4, -2.6, 1.8); disc(g, RC.ink, 0, 0, 2.6); for (var k = 0; k < 6; k++) { g.save(); g.rotate(k * PI / 3); g.fillStyle = RC.y; g.fillRect(6, -2, 4, 4); g.restore(); } } else if (i === 2) { bf(g, RC.ink, [[-10, 0], [6, 0]], 2); bf(g, RC.st, [[-10, 0], [6, 0]], 1); dk(g, RC.ink, RC.st, 9, 0, 5, 3.6, 1.8); } else if (i === 3) { pk(g, RC.ink, RC.r, [[-9, -3], [9, -3], [9, 3], [-9, 3]], 2); poly(g, '#f09868', [[-8, -2.2], [8, -2.2], [8, -0.8], [-8, -0.8]]); } else { bf(g, RC.ink, [[-6, 5], [0, -5], [6, 5]], 2.6); bf(g, RC.d, [[-6, 5], [0, -5], [6, 5]], 1.4); } }
ik('rc_field', 0, function (G, g, p, f, time, V, x, y) {      // 떨어질 자리: 주황 테와 어두운 바닥. 포탑이 서면 땅이 울리고 그을린 자리와 먼지가 남는다
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, gy = y + 4, i, z, k = G.out(el / 0.35), da = b < 0 ? 1 : 1 - u01(b / 0.4); g.globalAlpha *= u01(el / 0.12);
  if (da > 0) { G.soft(g, x, gy, 74 * k, RC.k, 0.75 * da, 0.6); G.soft(g, x, gy, 50 * k, RC.k, 0.65 * da, 0.6); G.ring(g, x, gy, 42 + 30 * (1 - k), RC.o, 0.75 * da * k, { w: 1.6 }); G.ring(g, x, gy, 10 + 4 * sin(t * 9), RC.y, 0.6 * da * k, { w: 1.2 });
    for (i = 0; i < 4; i++) { z = i * PI / 2 + PI / 4; G.streak(g, x + cos(z) * 42, gy + sin(z) * 19, x + cos(z) * 30, gy + sin(z) * 14, 1.3, RC.y, 0.7 * da * k); } }
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.1), q = u01(b / (p.dur - p.go));
    bbScar(G, g, x, y, 26, 6, 0.8 * fade, RC.o, RC.k);
    if (b < 0.5) { G.ring(g, x, gy, 12 + G.out(b / 0.5) * 62, RC.y, 1 - b / 0.5, { w: 3 }); G.debris(g, x, gy, b / 0.5, 4, '#8c7458', { n: G.n(V, 7), r: 44, h: 22 }); }
  }
});
ik('rc_toss', 1, function (G, g, p, f, time, V, x, y) {      // 던진 자루가 떨어져 고철이 와르르. 부품들이 튀어 올랐다 한데 모인다
  var A = g.globalAlpha, el = f * p.dur, tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 6, u = sg(el, 0, p.go * 0.5), i, n = p.n; if (u < 1) { var ub = max(0, u - 0.22), sx = x + (tx - x) * u, sy = y - 12 + (ty - y + 12) * u - sin(PI * u) * 54; G.shadow(g, sx, y + (ty - y) * u, 8, 0.35); G.streak(g, x + (tx - x) * ub, y - 12 + (ty - y + 12) * ub - sin(PI * ub) * 54, sx, sy, 5, '#d8c8a8', 0.45); put(g, sx, sy, 1, 1, u * 7, function () { g.beginPath(); g.moveTo(-4, -13); g.bezierCurveTo(-20, 2, -15, 14, 0, 14); g.bezierCurveTo(15, 14, 20, 2, 4, -13); g.closePath(); g.lineWidth = 3; g.strokeStyle = RC.ink; g.stroke(); g.fillStyle = RC.sack; g.fill(); pk(g, RC.ink, RC.sack, [[-7, -20], [7, -20], [4, -12], [-4, -12]], 2.2); bf(g, RC.r, [[-6, -12], [6, -12]], 1.4); }); return; } var v = sg(el, p.go * 0.5, p.go); for (i = 0; i < n; i++) { var b = -PI * (0.08 + 0.84 * i / (n - 1)), R = sin(PI * v) * (26 + hs(i, 3) * 22); put(g, tx + cos(b) * R, ty - 8 + sin(b) * R * 1.1, 1, 1, v * 9 + i, function () { junk(g, i % 5); }); } g.globalAlpha = A; if (v < 0.35) { bbPop(G, g, tx, ty, 24, v / 0.35, RC.y, 0.5); G.puff(g, tx, ty + 2, v / 0.35, 3, '#c8b898', 0.5, { n: 6, r: 26, s: 8, flat: 1 }); }
  if (v > 0.45) { var kk = kn(V, el, 12), wa = 1 - sg(f, 0.94, 1); for (i = 0; i < 3; i++) { var wx = tx + (hs(i + kk, 3) - 0.5) * 24, wy = ty - 10 + (hs(i, 5 + kk) - 0.5) * 20; G.flare(g, wx, wy, 9, i ? RC.y : RC.w, wa, kk + i); G.sparks(g, wx, wy, (el * 12) % 1, kk + i, i ? RC.y : RC.w, { n: 4, r: 14, len: 4, grav: 30 }); } G.glow(g, tx, ty - 8, 26, RC.o, 0.4 * wa); }
});
function rig(g, n, rot) {      // 크게 보이는 고철 포탑: 짝짝이 다리 셋, 냄비 몸통, 삐딱한 포신. 8.9.48 rot 을 주면 포신만 그쪽으로 돈다 (몸통은 좌우 그림 그대로)
  var i; function tw(on) { if (!rot) return; if (on) { g.save(); g.translate(2, -20); g.rotate(rot); g.translate(-2, 20); } else g.restore(); } [[-8, -8, -22, 8], [0, -6, 2, 10], [8, -8, 21, 6]].forEach(function (l) { bf(g, RC.ink, [[l[0], l[1]], [l[2], l[3]]], 3.2); bf(g, RC.d, [[l[0], l[1]], [l[2], l[3]]], 1.8); dk(g, RC.ink, RC.r, l[2], l[3], 4, 2.6, 1.8); }); tw(1); for (i = 0; i < n; i++) { var y = -20 + (i - (n - 1) / 2) * 11; pk(g, RC.ink, i % 2 ? RC.r : RC.st, [[8, y - 4.6], [36, y - 6.6], [37, y + 5], [8, y + 4.6]], 2.4); pk(g, RC.ink, RC.d, [[35, y - 8], [41, y - 8], [41, y + 7], [35, y + 7]], 2); } tw(0); pk(g, RC.ink, RC.st, [[-20, -24], [-16, -36], [4, -40], [16, -32], [17, -14], [8, -4], [-14, -4], [-20, -12]], 3); poly(g, RC.r, [[-20, -28], [16, -31], [16.6, -25], [-20, -22]]); poly(g, '#c4ccd8', [[-15, -35], [4, -38.6], [13, -32], [-17, -28]]); poly(g, RC.d, [[-19, -13], [16, -15], [8, -5], [-14, -5]]); poly(g, '#8c3c24', [[-20, -24], [16, -27], [16.6, -25], [-20, -22]]); tw(1); for (i = 0; i < n; i++) { var y2 = -20 + (i - (n - 1) / 2) * 11; poly(g, '#d8e0e8', [[9, y2 - 3.6], [35, y2 - 5.6], [35, y2 - 3.4], [9, y2 - 1.6]]); poly(g, '#3c4450', [[9, y2 + 2.4], [36, y2 + 3], [36, y2 + 4.2], [9, y2 + 3.8]]); disc(g, '#14100c', 40.4, y2 - 0.5, 1.4, 5); } tw(0); [[-14, -20], [10, -22], [12, -8], [-16, -9]].forEach(function (q) { disc(g, RC.ink, q[0], q[1], 1.5); disc(g, '#e8ecf0', q[0] - 0.4, q[1] - 0.4, 0.6); }); dk(g, RC.ink, '#b88820', -6, -14, 5, 5, 2); disc(g, RC.y, -6.6, -14.6, 3.6); disc(g, '#fff8d0', -7.6, -15.8, 1.5); bf(g, RC.ink, [[-8, -38], [-12, -52], [-6, -57]], 1.4); disc(g, RC.ink, -6, -58, 3.8); disc(g, '#ff5040', -6, -58, 3); disc(g, '#ffc0b0', -6.8, -59, 1.1); disc(g, RC.ink, 10, -12, 1.8);
}

ik('rc_big', 1, function (G, g, p, f, time, V, x, y) { var A = g.globalAlpha, el = f * p.dur; if (p.rot === undefined) { var ax = p.ax || 0, ay = p.ay || 0; if (Math.abs(ax) > 0.5) p.s = ax < 0 ? -1 : 1; p.rot = Math.abs(ay) > Math.abs(ax) * 0.7 && Math.abs(ay) > 0.5 ? Math.atan2(ay, Math.abs(ax) + 0.01) : 0; } var rt = p.rot || 0, cr = cos(rt), sr = sin(rt); G.shadow(g, x, y + 4, 26 * (1 - sg(f, 0.72, 1) * 0.6), 0.4 * (1 - sg(f, 0.9, 1))); if (el < 0.45) { G.ring(g, x, y + 6, 10 + 50 * G.out(el / 0.45), RC.y, 1 - el / 0.45, { w: 3 }); G.lines(g, x, y - 20, 26, 44 + 26 * G.out(el / 0.45), 10, 3, RC.y, 0.6 * (1 - el / 0.45), 0.8); } var u = X.ease(sg(f, 0, 0.14)), sh = X.ease(sg(f, 0.72, 1)), z = (1.35 + 0.25 * sin(PI * sg(f, 0.08, 0.26))) * u * (1 - sh * 0.62), j = V.calmN ? 0 : sin(f * 60) * 0.03 * (1 - sg(f, 0.2, 0.4)), i; put(g, x, y + 4, p.s * z, z, j, function () { g.globalAlpha = A * (1 - sg(f, 0.9, 1)); rig(g, p.n, rt); }); g.globalAlpha = A; G.glow(g, x - p.s * 6 * z, y + 4 - 58 * z, 7 + 3 * sin(f * 40), '#ff5040', 0.9 * (1 - sg(f, 0.9, 1))); if (f < 0.4) G.sparks(g, x, y - 18, f / 0.4, 6, RC.y, { n: G.n(V, 12), r: 50, len: 7, up: 0.5 });
  if (el > 0.34 && el < 0.86) { var sh = (el - 0.34) / 0.52, kk = V.calmN ? 0 : Math.floor(el * 16), n2 = p.n; for (i = 0; i < n2; i++) { var yo = (i - (n2 - 1) / 2) * 11, my = y + 4 + (-20 + sr * 40 + cr * yo) * z, mx = x + p.s * (2 + cr * 40 - sr * yo) * z, on2 = n2 === 1 ? kk % 2 === 0 || sh < 0.2 : (kk + i) % 2 === 0, far = p.s * 250 * cr, fy = 250 * sr;      // 첫 일제 사격: 포신마다 번갈아 불을 뿜고 빛줄이 화면 끝까지 간다
      if (on2) { G.flare(g, mx, my, 15, RC.y, 0.95, kk); G.glow(g, mx, my, 20, RC.o, 0.7); G.streak(g, mx + far, my + fy + (i - (n2 - 1) / 2) * 16 * cr, mx, my, 4.2, RC.o, 0.7); G.streak(g, mx, my, mx + far, my + fy + (i - (n2 - 1) / 2) * 16 * cr, 2, RC.y, 0.9); G.streak(g, mx + far * 0.25, my + fy * 0.25, mx + far * (0.25 + 0.5 * ((el * 9 + i * 0.3) % 1)), my + fy * (0.25 + 0.5 * ((el * 9 + i * 0.3) % 1)) + (i - (n2 - 1) / 2) * 10 * cr, 3.6, '#fff4d0', 0.9); } }
    G.sparks(g, x - p.s * 6, y - 26, sh, 31, RC.y, { n: G.n(V, 8), r: 30, up: 0.8, len: 4, grav: 40 }); }
});
ik('rc_build', 1, function (G, g, p, f, time, V, x, y) { var w = V.vu[p.uid], i; if (w) w.alpha = f > 0.12 ? 1 : 0.02; G.dust(g, x, y + 8, f, 7, 0.4 * (1 - f), false, RCD); for (i = 0; i < 4; i++) G.flare(g, x + (hs(i, 3) - 0.5) * 32, y - 8 - f * 14 + (hs(i, 5) - 0.5) * 18, 9 * (1 - f), RC.y, 1 - f, i); G.ring(g, x, y + 4, 8 + 26 * G.out(f), RC.o, 1 - f, { w: 2 }); });
ik('rc_boom', 1, function (G, g, p, f, time, V, x, y) {      // 버섯구름. 날아가는 나사와 냄비. 불덩이가 부풀고 불기둥이 화면 위까지 솟는다
  var A = g.globalAlpha, o = out(f * 1.6), a = 1 - sg(f, 0.6, 1), R = (p.r + 0.6) * 16, i; bbScar(G, g, x, y, R * 0.8, 9, 0.8 * (1 - sg(f, 0.7, 1)), RC.o, RC.k); if (f < 0.2) G.glow(g, x, y - 6, 70 * (1 - f / 0.2) + 30, '#fff4d0', 0.8 * (1 - f / 0.2)); g.globalAlpha = A * a * 0.9; g.fillStyle = RC.smoke; puffs(g, [[x, y - 40 * o, 17 * o], [x - 15 * o, y - 34 * o, 13 * o], [x + 15 * o, y - 34 * o, 13 * o], [x - 7, y - 48 * o, 11 * o], [x + 8, y - 47 * o, 12 * o], [x, y - 16 * o, 7 * o], [x, y - 6, 9 * o], [x - R * 0.6 * o, y + 4, 9 * o], [x + R * 0.6 * o, y + 4, 9 * o]]); G.glow(g, x, y - 6, R * 1.5 * o, RC.o, max(0, 1 - f * 1.5) * 0.8); [[RC.o, 1], [RC.y, 0.66], ['#fff4d0', 0.3]].forEach(function (m) { g.globalAlpha = A * max(0, 1 - f * 1.9); g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 20; i++) { var b = i * PI / 10, r = R * o * m[1] * (i % 2 ? 0.62 : 1); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y - 4 + sin(b) * r * 0.7); } g.closePath(); g.fill(); }); for (i = 0; i < 9; i++) { var c = -PI * (0.05 + 0.9 * i / 8), d = R * 1.3 * o; put(g, x + cos(c) * d, y - 6 + sin(c) * d + f * f * 60, 0.8, 0.8, f * 12 + i, function () { g.globalAlpha = A * a; junk(g, i % 5); }); } g.globalAlpha = A;
  for (i = 0; i < 3; i++) { var v = u01((f - i * 0.08) / 0.6); if (v > 0 && v < 1) G.ring(g, x, y + 4, G.out(v) * (R * (1 + i * 0.3)), i % 2 ? RC.y : RC.o, (1 - v) * (1 - v), { w: 3.6 - i }); }
  if (f < 0.7) { G.sparks(g, x, y - 6, f / 0.7, 12, RC.y, { n: G.n(V, 18), r: R * 1.5, len: 9, up: 0.6, grav: 30 }); G.fire(g, x - R * 0.4, y + 4, 12, 20 * (1 - f), f * 3, 3, 0.9 * (1 - f / 0.7)); G.fire(g, x + R * 0.45, y + 2, 10, 16 * (1 - f), f * 3 + 1, 5, 0.9 * (1 - f / 0.7)); }
});

function rcMis() { return b0.bake('rcMis', 120, 52, function (q) { var gr; q.translate(56, 26); q.lineJoin = 'round'; function sh(P, c, w) { q.beginPath(); P.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.lineWidth = w || 5; q.strokeStyle = RC.ink; q.stroke(); q.fillStyle = c; q.fill(); } sh([[-34, -20], [-20, -9], [-20, 9], [-34, 20], [-38, 8], [-38, -8]], RC.r); gr = q.createLinearGradient(0, -11, 0, 11); gr.addColorStop(0, '#f4f8fc'); gr.addColorStop(0.4, '#b0bcc8'); gr.addColorStop(1, '#4c5864'); sh([[-34, -10], [22, -11], [22, 11], [-34, 10]], gr); gr = q.createLinearGradient(0, -11, 0, 11); gr.addColorStop(0, '#ffb070'); gr.addColorStop(0.45, '#e06830'); gr.addColorStop(1, '#7c2c10'); q.beginPath(); q.moveTo(22, -11); q.quadraticCurveTo(46, -8, 54, 0); q.quadraticCurveTo(46, 8, 22, 11); q.closePath(); q.stroke(); q.fillStyle = gr; q.fill(); q.fillStyle = RC.y; q.fillRect(-12, -10, 7, 20); q.fillStyle = '#ffffffb0'; q.fillRect(-30, -8, 48, 2.6); q.fillStyle = RC.ink; for (var i = 0; i < 4; i++) { q.beginPath(); q.arc(-26 + i * 14, 5, 1.6, 0, PI * 2); q.fill(); } }); }

ik('a2rc_rain', 1, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), n = V.lite ? 6 : p.n, i, j, im = rcMis(), A = g.globalAlpha; if (!im) return; g.imageSmoothingEnabled = true;
  function mis(px, py, an, z, al) { g.save(); g.globalAlpha = A * al; g.translate(px, py); g.rotate(an); g.drawImage(im, -56 * z, -26 * z, 120 * z, 52 * z); g.restore(); G.glow(g, px - cos(an) * 44 * z, py - sin(an) * 44 * z, 42 * z, RC.o, al); G.streak(g, px - cos(an) * 120 * z, py - sin(an) * 120 * z, px - cos(an) * 36 * z, py - sin(an) * 36 * z, 11 * z, RC.y, al); }
  for (i = 0; i < n; i++) { var T0 = i * 0.055, up = u01((el - T0) / 0.42), T1 = 0.72 + i * 0.1, dn = u01((el - T1 + 0.3) / 0.3), b = (el - T1) / 0.75, an = i * 2.4 + 0.5, d = p.r * (0.35 + 0.65 * hs(i, 3)), tx = x + cos(an) * d, ty = y + 5 + sin(an) * d * 0.6, k, sx = x + (i - n / 2) * 5;
    if (up > 0 && el < T0 + 1.1) { var H = y - 30 - S.y + 50, side = (i / (n - 1) - 0.5) * 2, fa = 1 - u01((el - T0 - 0.3) / 0.8); for (j = 0; j < 13; j++) { var v = j / 12 * up, sz = 3.5 + 8 * u01((el - T0) * 1.4) * (1 - v * 0.4); G.soft(g, sx + side * v * v * 76 + (hs(j, i) - 0.5) * 12 * u01((el - T0) * 1.5), y - 30 - v * H + (hs(j, i + 9) - 0.5) * 14, sz * (1.1 + 0.9 * hs(j, i + 3)), j % 2 ? '#d8d0c4' : '#9c948c', 0.5 * fa); } if (up < 1) mis(sx + side * up * up * 76, y - 30 - up * H, -PI / 2 + side * up * 0.5, 0.2, 1); }
    if (dn > 0 && b < 0) { var fx0 = tx - p.s * 60 * (1 - dn), fy0 = S.y - 30 + (ty - S.y + 30) * dn; G.shadow(g, tx, ty - 4, 6 + 10 * dn, 0.5 * dn); G.ring(g, tx, ty, 20 * (1.5 - dn), '#ff5040', 0.8 * dn, { w: 1.4, sq: 0.6 }); mis(fx0, fy0, Math.atan2(ty - S.y + 30, p.s * 60), 0.26, 1); }
    if (b >= 0 && b < 1) { k = G.out(b * 1.6); G.glow(g, tx, ty - 8, 34 * (0.5 + k * 0.6), RC.o, (1 - b) * 0.95); if (b < 0.25) { G.glow(g, tx, ty - 8, 26, '#ffffff', 1 - b * 4); G.flare(g, tx, ty - 8, 34 * (1 - b * 4), RC.y, 1 - b * 4, i); } G.fire(g, tx, ty + 2, 20, 42 * (1 - b) * G.back(b * 6), el * 1.4, i, 1 - b); G.ring(g, tx, ty, 6 + 34 * k, RC.y, (1 - b) * (1 - b), { w: 2.8, sq: 0.6 }); for (j = 0; j < 5; j++) { var c2 = j * 1.26 + i, r2 = 14 * k; G.soft(g, tx + cos(c2) * r2, ty - 10 - 34 * b + sin(c2) * r2 * 0.6, 7 + 8 * k, j % 2 ? '#4c443c' : '#7c7066', (1 - b) * 0.75); } G.sparks(g, tx, ty - 6, b, i + 7, RC.y, { n: G.n(V, 8), r: 40, len: 8, up: 0.9, grav: 34 }); G.debris(g, tx, ty, b, i + 2, '#8c7458', { n: 4, r: 30, h: 26, s: 2.6 }); } }
});
ik('a2rc_pits', 0, function (G, g, p, f, time, V, x, y) {      // 남는 자리: 군데군데 파인 구덩이에서 불씨가 살아 있고, 나사와 톱니가 흩어져 있다
  var el = f * p.dur, a = bbFade(el, p.dur, 1.6), t = G.t(V, time), i, n = V.lite ? 6 : p.n, A = g.globalAlpha; G.soft(g, x, y + 5, p.r * 1.9, RC.k, a, 0.6); G.soft(g, x, y + 5, p.r * 1.4, RC.k, 0.8 * a, 0.6);
  for (i = 0; i < n; i++) { var T1 = 0.72 + i * 0.1, an = i * 2.4 + 0.5, d = p.r * (0.35 + 0.65 * hs(i, 3)), tx = x + cos(an) * d, ty = y + 5 + sin(an) * d * 0.6, e = el - T1, hot, r = 11 + 5 * hs(i, 5); if (e < 0) continue; hot = 1 - u01(e / (2 + hs(i, 6))); g.globalAlpha = A * a; G.soft(g, tx, ty, r * 2, '#0c0806', 1, 0.6); g.fillStyle = '#5c4a38'; g.beginPath(); g.ellipse(tx, ty - 0.6, r * 1.12, r * 0.66, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8c745a'; g.beginPath(); g.ellipse(tx, ty - 1.6, r * 1.08, r * 0.6, 0, PI * 1.02, PI * 1.98); g.fill(); g.fillStyle = '#140c08'; g.beginPath(); g.ellipse(tx, ty + 0.4, r * 0.9, r * 0.5, 0, 0, PI * 2); g.fill(); G.glow(g, tx, ty + 1, r * 1.1, '#ff5418', 0.35 + 0.65 * hot, 0.55); G.glow(g, tx, ty + 1, r * 0.5, RC.y, hot, 0.55); if (hot > 0.2) G.fire(g, tx, ty + 2, r * 0.9, 13 * hot, t + i, i + 3, hot); }
  g.globalAlpha = A * a; if (el > 0.9) for (i = 0; i < 9; i++) { var b2 = i * 2.1 + 1, d2 = p.r * (0.3 + 0.8 * hs(i, 8)); put(g, x + cos(b2) * d2, y + 6 + sin(b2) * d2 * 0.6, 0.62, 0.42, i * 1.7, function () { g.globalAlpha = A * a * u01((el - 0.9) * 2); junk(g, i % 5); }); } g.globalAlpha = A * a; G.embers(g, x, y + 10, p.r * 1.8, 70, t * 1.1, 8, RC.o, G.n(V, 14), a * 0.9);
});

function rcMega() { return b0.bake('rcMega', 300, 120, function (q) { var i, gr = q.createLinearGradient(0, 22, 0, 98); q.lineJoin = 'round'; gr.addColorStop(0, '#fff4e0'); gr.addColorStop(0.4, '#e8a060'); gr.addColorStop(1, '#8c3c20'); function P2(A, c) { q.beginPath(); A.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.lineWidth = 7; q.strokeStyle = '#1c0c08'; q.stroke(); q.fillStyle = c; q.fill(); } P2([[56, 36], [20, 4], [4, 4], [18, 42]], '#c83c24'); P2([[56, 84], [20, 116], [4, 116], [18, 78]], '#8c2018'); q.beginPath(); q.moveTo(26, 34); q.lineTo(196, 26); q.quadraticCurveTo(262, 34, 294, 60); q.quadraticCurveTo(262, 86, 196, 94); q.lineTo(26, 86); q.closePath(); q.lineWidth = 7; q.strokeStyle = '#1c0c08'; q.stroke(); q.fillStyle = gr; q.fill(); q.save(); q.clip(); q.fillStyle = '#d83c24'; q.fillRect(206, 0, 100, 120); q.fillStyle = '#ff9070'; q.fillRect(206, 30, 100, 11); q.fillStyle = '#1c0c08'; [70, 128, 200].forEach(function (x) { q.fillRect(x, 0, 5, 120); }); for (i = 0; i < 7; i++) { q.fillStyle = i % 2 ? '#ffd040' : '#1c0c08'; q.beginPath(); q.moveTo(136 + i * 9, 0); q.lineTo(145 + i * 9, 0); q.lineTo(133 + i * 9, 120); q.lineTo(124 + i * 9, 120); q.fill(); } q.fillStyle = '#ffffff90'; q.fillRect(30, 36, 176, 5); q.restore(); P2([[30, 52], [10, 48], [10, 72], [30, 68]], '#4c4440'); P2([[56, 54], [14, 57], [14, 63], [56, 66]], '#c83c24'); }); }
ik('a2rc_mega', 1, function (G, g, p, f, time, V, x, y) {
  var im = rcMega(); if (!im) return; var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, T = 0.42, u = el / T, s = p.s, ex = x + s * 30, ey = y - 58, an = PI / 2 - s * 0.42, D = ey - S.y + 130, a = 1 - u01((el - p.dur + 0.7) / 0.7), i, z = 0.44; g.imageSmoothingEnabled = true;
  if (u < 1) { var d = (1 - u * u) * D, px = ex - cos(an) * d, py = ey - sin(an) * d; G.soft(g, ex, ey + 12, 40 * u, '#0c0404', 0.7 * u, 0.5); G.ring(g, ex, ey + 12, 50 * (1 - u) + 12, '#ff5030', u, { w: 2, sq: 0.5 }); for (i = 0; i < 3; i++) bf(g, ['#ff5020', '#ffb040', '#fff4c8'][i], [[px - cos(an) * 62, py - sin(an) * 62], [px - cos(an) * (150 - i * 26), py - sin(an) * (150 - i * 26)]], function (v) { return (15 - i * 4.4) * (1 - v); }); put(g, px, py, z, z, an, function () { g.drawImage(im, -190, -60); }); g.globalAlpha = A; return; }
  var af = el - T, k = af < 0.5 ? sin(af * 50) * 0.05 * (1 - af * 2) : 0; g.globalAlpha = A * a; G.soft(g, ex, ey + 12, 52, '#0c0404', 0.9, 0.5); g.save(); g.beginPath(); g.rect(S.x - 20, S.y - 20, S.w + 40, ey + 15 - S.y + 20); g.clip(); put(g, ex + cos(an) * 24, ey + 6 + sin(an) * 24, z, z, an + k, function () { g.globalAlpha = A * a; g.drawImage(im, -190, -60); }); g.restore(); g.globalAlpha = A * a; for (i = 0; i < 9; i++) { var b = PI * i / 8, cx2 = ex + cos(b) * (23 + 4 * hs(i, 2)), cy2 = ey + 13 + sin(b) * 7, cz = 5 + 4 * hs(i, 3); pk(g, '#180a06', i % 2 ? '#8c5c38' : '#b07c4c', [[cx2 - cz, cy2 + cz * 0.5], [cx2 - cz * 0.6, cy2 - cz * 0.8], [cx2 + cz * 0.5, cy2 - cz], [cx2 + cz, cy2 + cz * 0.4]], 1.8); } var tx = ex - cos(an) * 72, ty = ey - sin(an) * 72; if (!V.lite) for (i = 0; i < 6; i++) { var q = (af * 0.5 + i / 6) % 1; g.globalAlpha = A * a * 0.5 * (1 - q); disc(g, i % 2 ? '#5c4c48' : '#8c7c74', tx + sin(q * 6 + i) * 5 - s * 10 * q, ty - 34 * q, 4 + 9 * q, 3.4 + 7 * q); } g.globalAlpha = A * a; G.glow(g, tx, ty, 15, '#ff7030', 0.9 - 0.6 * u01(af / 1.5)); if (af < 0.7) { var r = af / 0.7; G.ring(g, ex, ey + 12, 20 + 210 * G.out(r), '#ffe0a0', 1 - r, { w: 6 * (1 - r) + 1, sq: 0.56 }); G.ring(g, ex, ey + 12, 14 + 140 * G.out(r), '#ff7030', 1 - r, { w: 4 * (1 - r) + 1, sq: 0.56 }); if (r < 0.3) { G.glow(g, ex, ey, 74, '#fff0c0', 1 - r / 0.3); G.flare(g, ex, ey, 110 * (1 - r), '#ffe0a0', 1 - r / 0.3, 0.2); } G.debris(g, ex, ey + 10, r, 5, '#8c5c38', { n: V.lite ? 6 : 15, r: 110, h: 84, s: 4.6 }); } g.globalAlpha = A;
});
function rcBomb(k) { return b0.bake('rcBomb' + k, 130, 130, function (q) {      // 고철로 만든 동그란 폭탄 (원점 65, 114): 이어 붙인 판, 나사, 눈금판
  q.translate(65, 114); q.lineJoin = q.lineCap = 'round'; q.strokeStyle = '#14100c'; q.lineWidth = 6; [[-26, 0, -18, -14], [26, 0, 18, -14]].forEach(function (o) { q.lineWidth = 13; q.beginPath(); q.moveTo(o[0], o[1]); q.lineTo(o[2], o[3]); q.stroke(); }); q.fillStyle = '#14100c'; q.beginPath(); q.arc(0, -46, 47, 0, PI * 2); q.fill(); var C = [['#ffc078', '#e87828', '#803008'], ['#c0d8e8', '#708ca4', '#2c3c50'], ['#ffe890', '#e0b030', '#785008']][k], gr = q.createRadialGradient(-16, -64, 4, 0, -46, 44); gr.addColorStop(0, C[0]); gr.addColorStop(0.5, C[1]); gr.addColorStop(1, C[2]); q.fillStyle = gr; q.beginPath(); q.arc(0, -46, 41, 0, PI * 2); q.fill(); q.lineWidth = 3.4; q.beginPath(); q.moveTo(-40, -52); q.quadraticCurveTo(0, -66, 40, -52); q.moveTo(-2, -58); q.quadraticCurveTo(8, -30, 2, -6); q.stroke(); [[-30, -62], [28, -66], [-22, -20], [26, -22]].forEach(function (o) { q.fillStyle = '#14100c'; q.beginPath(); q.arc(o[0], o[1], 4.6, 0, PI * 2); q.fill(); q.fillStyle = '#f0f0e0'; q.beginPath(); q.arc(o[0] - 0.7, o[1] - 0.7, 2.7, 0, PI * 2); q.fill(); }); q.fillStyle = '#14100c'; q.beginPath(); q.arc(-9, -38, 17, 0, PI * 2); q.fill(); q.fillStyle = '#fff8e0'; q.beginPath(); q.arc(-9, -38, 13, 0, PI * 2); q.fill(); q.lineWidth = 2; for (var i = 0; i < 8; i++) { q.beginPath(); q.moveTo(-9 + cos(i * 0.785) * 10, -38 + sin(i * 0.785) * 10); q.lineTo(-9 + cos(i * 0.785) * 12.6, -38 + sin(i * 0.785) * 12.6); q.stroke(); } q.lineWidth = 10; q.beginPath(); q.moveTo(10, -88); q.quadraticCurveTo(20, -104, 34, -98); q.stroke(); q.strokeStyle = '#98a8b0'; q.lineWidth = 4.6; q.stroke(); }); }

kind('a2rc_tick', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var n = p.big ? 13 : 8, C = ['#ff6838', '#50c8ff', '#ffe040', '#ff70c0', '#80f060']; g.save(); g.globalAlpha *= al; b0.ring(x, y, n, 84, 51, 0.24).forEach(function (o) { var k = o[2], T = 0.04 + k * 0.05, u = G.out((t - T) / 0.55), boomT = p.big ? 1.9 + 0.28 * hs(k, 3) : 1.5 + k * 0.16, e = t - boomT, sx = o[0] + (o[0] - x) * 1.1 * (1 - u), sy = o[1] + (o[1] - y) * 1.1 * (1 - u), hop = 15 * Math.abs(sin((1 - u) * 6)) * (1 - u), z = o[1] < y ? 0.34 : 0.28, c = C[k % 5]; if (t < T) return; if (e < 0) { var left = -e, bk = V.calmN ? 0.6 : Math.pow(0.5 + 0.5 * sin(40 / (left + 0.45)), 3), sh = left < 0.5 ? 1.1 * sin(t * 90 + k) : 0, sw = 1 + (left < 0.16 ? (0.16 - left) * 2.4 : 0); G.shadow(g, sx, sy + 2, 15, 0.5); b0.stamp(g, rcBomb(k % 3), sx + sh, sy + 2 - hop, 65, 114, (1 - u) * 7 * (o[0] < x ? -1 : 1), z * sw); if (u > 0.98) { G.glow(g, sx + 34 * z, sy - 98 * z, 13 + 9 * bk, '#ff3020', 0.3 + 0.7 * bk); disc(g, bk > 0.5 ? '#ffe0c0' : '#c02018', sx + 34 * z + sh, sy - 98 * z, 2.6); var a = -PI / 2 + t * 5; bf(g, '#c02018', [[sx - 9 * z + sh, sy + 2 - 38 * z], [sx - 9 * z + cos(a) * 10 * z + sh, sy + 2 - 38 * z + sin(a) * 10 * z]], 0.8); } return; } g.fillStyle = '#20140c'; g.beginPath(); for (i = 0; i < 20; i++) { var b = i / 20 * PI * 2, r = (i % 2 ? 8 : 15) * (0.8 + 0.4 * hs(i, k)); g[i ? 'lineTo' : 'moveTo'](o[0] + cos(b) * r, o[1] + sin(b) * r * 0.58); } g.fill(); disc(g, c, o[0], o[1], 5 * (1 - u01(e / 2.4)) + 1, 2.9 * (1 - u01(e / 2.4)) + 0.6); var w = e / 0.95; if (w < 1) { var oy = o[1] - 15; if (w < 0.22) { G.glow(g, o[0], oy, 62, c, 1); G.flare(g, o[0], oy, 58 * (1 - w * 4), '#ffffff', 1, k); } G.ring(g, o[0], o[1], 8 + 50 * G.out(w), c, 1 - w, { w: 4 * (1 - w) + 0.6, sq: 0.58 }); g.globalCompositeOperation = 'lighter'; for (i = 0; i < (V.lite ? 10 : 22); i++) { var b3 = i * 2.4, L = (30 + 26 * hs(i, 5)) * G.out(w * 1.3), dy = 34 * w * w; g.globalAlpha = al * Math.pow(1 - w, 1.1); bf(g, i % 3 ? c : '#fff4d0', [[o[0] + cos(b3) * L * 0.62, oy + sin(b3) * L * 0.55 + dy * 0.7], [o[0] + cos(b3) * L, oy + sin(b3) * L * 0.9 + dy]], function (v) { return 0.4 + 1.7 * v; }); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; for (i = 0; i < 6; i++) { var b4 = i * 1.05 + k, d4 = 42 * G.out(w) * (0.6 + 0.4 * hs(i, 6)); put(g, o[0] + cos(b4) * d4, oy + sin(b4) * d4 * 0.7 - 34 * w * (1 - w) + 26 * w * w, 1, 1, w * 12 + i, function () { pk(g, '#14100c', i % 2 ? '#98a8b0' : '#e0a040', [[-3, -2], [3, -2.4], [2, 2.4], [-2.6, 2]], 1.3); }); } } }); g.restore(); g.globalAlpha = 1;
} });
two('rocket', function (id, big, B) { reg(id, big, { motion: big ? '남은 부품을 다 끼운 포탑 세우기' : '고철 자루를 던져 포탑 세우기',
  cast: function (c) { con(c); c.dim(big ? 1.4 : 1.1).castPose(RC.y).sfx('swoosh'); c.rc = [c.fx('rc_field', { x: c.cx, y: c.cy, go: B[0], dur: B[0] + 2.3 }), c.fx('rc_toss', { x: c.o[0], y: c.o[1], x1: c.cx, y1: c.cy, n: big ? 12 : 8, go: B[0], dur: B[0] + 0.04 }), bbSay(c, big ? '만지지 마.' : '받아라, 고철!', [RC.ink, W, RC.ink])];
    [0.45, 0.58, 0.7, 0.8].forEach(function (t, j) { c.at(t, function () { if (c.rcCut) return; c.sfx('guard').shake(0.06); if (K.G) K.G.buzz(c, 16); c.light(c.cx, c.cy, 24, j % 2 ? RC.y : RC.w, 0.6, 0.12); }); }); },
  beat: function (c) { c.rc.push(c.fx('rc_big', { x: c.cx, y: c.cy, s: c.s0, ax: c.cx - c.ux, ay: c.cy - c.uy, n: big ? 3 : 1, dur: 1.2 })); [0.36, 0.5, 0.64, 0.78].forEach(function (t2) { c.at(t2, function () { if (c.rcCut) return; c.sfx('arrow').shake(0.12); c.light(c.cx + c.s0 * 3, c.cy - 1, 30, RC.y, 0.7, 0.1); if (K.G) K.G.buzz(c, 18); }); }); c.at(0.75, function () { if (c.rcCut) return; c.sfx('fallWhistle'); c.rc.push(c.fx('a2rc_mega', { x: c.cx, y: c.cy, s: c.s0, dur: 3.9 })); }); c.at(1.55, function (c2) { if (c.rcCut) return; var nb = big ? 13 : 8; c2.sfx('coinLand'); c.rc.push(c2.fx('a2rc_tick', { x: c.cx, y: c.cy, big: big, dur: big ? 5 : 4.6 })); [0.4, 0.8, 1.1, 1.3, 1.45].forEach(function (d) { c2.at(d + (big ? 0.35 : 0), function (c3) { if (!c.rcCut) c3.sfx('tellTick'); }); }); for (var q = 0; q < nb; q += big ? 3 : 1) c2.at(big ? 1.9 + q * 0.024 : 1.5 + q * 0.16, function (c3) { if (!c.rcCut) { c3.sfx('boom').shake(big ? 0.3 : 0.16); if (K.G) K.G.buzz(c3, big ? 50 : 24); } }); }); c.at(1.17, function () { if (c.rcCut) return; c.boom('boom').shake(0.34); if (K.G) K.G.buzz(c, [60, 30, 90]); }); c.rc.push(c.fx('a2rc_pits', { x: c.cx, y: c.cy, n: big ? 11 : 8, r: big ? 70 : 60, dur: 4.6 })); c.rc.push(c.fx('a2rc_rain', { x: c.cx, y: c.cy, s: c.s0, n: big ? 11 : 8, r: big ? 70 : 60, dur: big ? 2.6 : 2.3 })); for (var mi = 0; mi < (big ? 11 : 8); mi++) c.at(0.72 + mi * 0.1, function () { if (c.rcCut) return; c.sfx('boom').shake(0.2); if (K.G) K.G.buzz(c, 20); }); c.at(0.05, function () { if (!c.rcCut) c.sfx('fallWhistle'); }); c.boom('slam').shake(big ? 0.34 : 0.26).stop(0.05).light(c.cx, c.cy, 40, RC.o, 0.7, 0.4); bbEnd(c, RC.o, big, 'rcCut'); c.hits(function (x, y) { bits(c, x, y, [RC.st, RC.y], 3); }, 6); },
  cancel: bbCut('rc', 'rcCut') }); });



var WD = { ink: '#140c18', body: '#241c2c', red: '#f03c50', lit: '#c8f4ff', b: '#48b8ff', k: '#0c0814', pale: '#ffc0c8' };
function wdPos(V, q) { var w = q[2] != null && V.vu ? V.vu[q[2]] : null; return w && !w.gone ? [w.x * 16 + 8, w.y * 16 + 4] : [q[0] * 16 + 8, q[1] * 16 + 4]; }
function wdFoes(c) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side !== c.u.side && Math.hypot(w.x - c.ux, w.y - c.uy) < 3.6) Q.push([w.x, w.y, id]); } return Q; }      // 둘레 3칸의 적 (쓰는 순간에는 맞는 이를 아직 모른다)
ik('wd_field', 0, function (G, g, p, f, time, V, x, y) {      // 바닥: 어두워진 둘레를 붉은 빛이 훑는다. 터진 뒤에는 맞은 자리마다 푸른 금이 남는다
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, gy = y + 4, i, z, A; g.globalAlpha *= u01(el / 0.15); A = g.globalAlpha;
  var da = b < 0 ? 1 : 1 - u01(b / 0.5), k = G.out(el / 0.35);
  if (da > 0) { G.soft(g, x, gy, 100 * k, WD.k, 0.8 * da, 0.6); G.soft(g, x, gy, 72 * k, WD.k, 0.7 * da, 0.6); G.ring(g, x, gy, 58, WD.red, 0.55 * da * k, { w: 1.2 }); G.ring(g, x, gy, 30, WD.red, 0.25 * da * k, { w: 0.8, core: false });
    g.save(); g.translate(x, gy); g.scale(1, 0.46); g.globalCompositeOperation = 'lighter'; z = t * 3.2;
    for (i = 0; i < 7; i++) { g.globalAlpha = A * da * k * 0.5 * (1 - i / 7); g.strokeStyle = i ? WD.red : WD.pale; g.lineWidth = i ? 2.4 : 1.2; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(z - i * 0.09) * 58, sin(z - i * 0.09) * 58); g.stroke(); }
    g.restore(); g.globalAlpha = A;
    if (el > p.tg) p.pts.forEach(function (q, j) { var P = wdPos(V, q), v = (t * 1.6 + j * 0.3) % 1; G.ring(g, P[0], P[1] + 2, 5 + 8 * v, WD.red, 0.8 * da * (1 - v), { w: 1.4 }); }); }
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.1), q2 = u01(b / (p.dur - p.go));
    p.pts.slice(0, V.lite ? 3 : 6).forEach(function (q, j) { var P = wdPos(V, q); bbScar(G, g, P[0], P[1] - 2, 15, 3 + j, 0.75 * fade, WD.b, WD.k); });
    if (b < 0.5) G.ring(g, x, gy, 20 + G.out(b / 0.5) * 70, WD.lit, 1 - b / 0.5, { w: 2.6 });
    G.embers(g, x + p.mx, gy + p.my, 70, 30, t * 1.3, 2, WD.lit, G.n(V, 6), fade * 0.9); }
});
ik('wd_dot', 1, function (G, g, p, f, time, V, x, y) {      // 목덜미의 붉은 불빛. 점점 빨리 깜빡이고, 각성은 침끼리 붉은 실로 이어진다
  var q = U.follow(V, p), X1 = q[0], Y1 = q[1] - 15, two2 = st(V, p, 'wd_pin2'), t = p.t, k = V.calmN ? 1 : sin(t * t * 9 + 1) > 0 ? 1 : 0.35, a = min(1, t * 8), A;
  g.globalAlpha *= a; A = g.globalAlpha;
  if (two2) { var best = null, bd = 1e9, id, w; for (id in V.vu) { w = V.vu[id]; if (id === String(p.tid) || !w.u || !w.u.sk2S || !w.u.sk2S.wd_pin2 || w.x < q[0] / 16 - 0.49) continue; var d = Math.hypot(w.x * 16 + 8 - X1, (w.y - 1) * 16 + 9 - Y1); if (d > 1 && d < bd) { bd = d; best = w; } }
    if (best) G.bolt(g, X1, Y1, best.x * 16 + 8, best.y * 16 - 7, WD.red, 0.85, two2.n && !V.calmN ? Math.floor(t * 24) : 3, { jit: two2.n ? 3 : 1.2, w: 0.8, fork: 0, segs: 5 }); }
  G.glow(g, X1, Y1, 9 + 3 * k, WD.red, 0.7 * k); g.globalAlpha = A; dk(g, WD.ink, k > 0.5 ? WD.red : '#80202c', X1, Y1, 2.6, 2.6, 1.4); disc(g, W, X1 - 0.8, Y1 - 0.9, 0.8); if (k > 0.5) G.flare(g, X1, Y1, 8, WD.pale, 0.8, 0.78);
});
ik('wd_walk', 1, function (G, g, p, f, time, V, x, y) {      // 적들 사이를 스쳐 지나간다: 사람은 그리지 않는다. 바닥을 미끄러지는 그림자와 붉은 잔상, 스친 자리의 손끝 빛만 남는다
  var P = p.P, n = P.length - 1, u = min(1, f / 0.94) * n, i, fa = min(1, f * 8) * min(1, (1 - f) * 7), a0, b0, hd = at(P, min(n - 0.001, u)), A = g.globalAlpha;
  for (i = 0; i < 7; i++) { a0 = at(P, min(n - 0.001, max(0, u - (i + 1) * 0.55))); b0 = at(P, min(n - 0.001, max(0, u - i * 0.55))); G.streak(g, a0[0], a0[1] - 9, b0[0], b0[1] - 9, 3.4 * (1 - i / 7), WD.red, fa * 0.85 * (1 - i / 7)); G.streak(g, a0[0], a0[1] - 2, b0[0], b0[1] - 2, 2 * (1 - i / 7), '#481c30', fa * 0.5 * (1 - i / 7)); }
  for (i = 0; i < 3; i++) { b0 = at(P, min(n - 0.001, max(0, u - i * 0.35))); g.globalAlpha = A * fa * (0.75 - i * 0.22); g.fillStyle = WD.ink; g.beginPath(); g.ellipse(b0[0], b0[1] + 2, 9 - i * 1.5, 3.6 - i * 0.6, 0, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(b0[0] - p.s * 3, b0[1] - 7, 4.4 - i * 0.8, 9 - i * 1.4, p.s * 0.35, 0, PI * 2); g.fill(); }      // 그림자 덩이: 앞으로 기운 몸의 자취만
  g.globalAlpha = A; G.glow(g, hd[0], hd[1] - 8, 13, WD.red, fa * 0.6); G.flare(g, hd[0] + p.s * 7, hd[1] - 10, 7, WD.pale, fa * 0.9, u * 2);
});
ik('wd_tag', 1, function (G, g, p, f, time, V, x, y) {      // 침이 붙는 순간: 목덜미마다 붉은 빛이 조여든다
  p.pts.forEach(function (q, j) { var P = wdPos(V, q); G.ring(g, P[0], P[1] - 15, 4 + 16 * (1 - G.out(f)), WD.red, 1 - f, { w: 1.6, sq: 1 }); G.flare(g, P[0], P[1] - 15, 12 * (1 - f) + 3, WD.pale, 1 - f, j); });
});
ik('wd_wrist', 1, function (G, g, p, f, time, V, x, y) {      // 손목의 장치: 검은 팔찌에 푸른 칸 셋이 하나씩 켜지고, 다 켜지면 번개가 튄다
  var a = min(1, f * 7) * min(1, (1 - f) * 5), k = V.calmN ? 0 : kn(V, f, 14), wx = x + p.s * 24, wy = y - 24, i, A, on = Math.floor(f * 5); g.globalAlpha *= a; A = g.globalAlpha;
  G.glow(g, wx, wy, 24, WD.b, 0.25 + 0.4 * f);
  put(g, wx, wy, p.s * 1.25, 1.25, -0.32, function () { g.globalAlpha = A;
    pk(g, WD.ink, '#1c1624', [[-17, -6], [13, -6], [15, 0], [13, 6], [-17, 6]], 2); poly(g, '#3c3048', [[-16, -5], [12, -5], [13, -2.4], [-16, -2.4]]); poly(g, '#0c0810', [[-16, 3.4], [13.6, 3.4], [12, 5], [-16, 5]]);      // 팔찌: 밝은 윗면 · 몸 · 그늘
    [-17, 13].forEach(function (bx) { pk(g, WD.ink, '#6c6478', [[bx - 2, -7.4], [bx + 2, -7.4], [bx + 2, 7.4], [bx - 2, 7.4]], 1.2); bf(g, '#c8c0d8', [[bx - 0.8, -6], [bx - 0.8, 6]], 0.5); });      // 쇠 테 둘
    for (i = 0; i < 3; i++) { var cx = -10 + i * 8, lit = i <= on; pk(g, WD.ink, lit ? WD.b : '#243448', [[cx - 2.8, -3.6], [cx + 2.8, -3.6], [cx + 2.8, 3.6], [cx - 2.8, 3.6]], 1.1); if (lit) { poly(g, WD.lit, [[cx - 2, -3], [cx + 2, -3], [cx + 2, -1], [cx - 2, -1]]); G.glow(g, cx, 0, 6.5, WD.b, 0.9); } }
    pk(g, WD.ink, WD.red, [[-2, -10], [2, -10], [2.6, -6.6], [-2.6, -6.6]], 1); });      // 누르는 붉은 단추
  g.globalAlpha = A;
  if (f > 0.5) { G.bolt(g, wx, wy, wx + p.s * 18, wy - 15, WD.b, 0.9, k, { jit: 4, w: 1, fork: 1, segs: 4 }); G.bolt(g, wx, wy, wx + p.s * 20, wy + 7, WD.lit, 0.7, k + 5, { jit: 4, w: 0.8, fork: 0, segs: 4 }); G.flare(g, wx, wy - 6, 10, WD.lit, 0.9, f * 9); }
});
function wdBaton(g, G, l, t) {      // 전기가 흐르는 곤봉 한 자루 (손잡이가 원점, +x 로 뻗는다): 검은 자루 세 겹, 푸른 띠 둘, 빛나는 끝
  pk(g, WD.ink, '#1c1624', [[-5, -2.4], [l, -1.9], [l + 2, 0], [l, 1.9], [-5, 2.4]], 1.6); poly(g, '#4c4258', [[-4, -1.8], [l, -1.4], [l, -0.4], [-4, -0.6]]); poly(g, '#08060c', [[-4, 1], [l, 0.9], [l, 1.5], [-4, 1.9]]);
  pk(g, WD.ink, '#3c3048', [[-5, -3], [1, -3], [1, 3], [-5, 3]], 1.2); [0.45, 0.8].forEach(function (q) { pk(g, WD.ink, WD.b, [[l * q - 1.8, -2.6], [l * q + 1.8, -2.6], [l * q + 1.8, 2.6], [l * q - 1.8, 2.6]], 0.9); poly(g, WD.lit, [[l * q - 1.2, -2], [l * q + 1.2, -2], [l * q + 1.2, -0.6], [l * q - 1.2, -0.6]]); G.glow(g, l * q, 0, 6, WD.b, 0.8); });
  G.bolt(g, l * 0.3, 0, l + 3, 0, WD.lit, 0.9, Math.floor(t * 30), { jit: 2.6, w: 0.7, fork: 0, segs: 5 }); G.glow(g, l + 2, 0, 9, WD.b, 0.9); G.flare(g, l + 2, 0, 8, W, 0.9, t * 6);
}
ik('wd_baton', 1, function (G, g, p, f, time, V, x, y) {      // 곤봉 한 번: 굵은 푸른 호가 0.3초 남고, 호의 머리에 곤봉이 보인다
  var R = p.R, st = 0.5, gr = G.out(f / (1 - st)), hd = p.ang + p.dir * 2.7 * (gr - 0.5), a = f < 1 - st ? 1 : max(0, (1 - f) / st), cy = y - 8, A = g.globalAlpha;
  G.slash(g, x, cy, p.ang, R, f, WD.b, { arc: 2.7, w: 0.3, dir: p.dir, sq: 0.72, stay: st }); G.slash(g, x, cy, p.ang, R * 0.82, f, p.red ? WD.red : WD.lit, { arc: 2.3, w: 0.12, dir: p.dir, sq: 0.72, stay: st });
  if (f < 0.75) { g.save(); g.translate(x + cos(hd) * R * 0.42, cy + sin(hd) * R * 0.42 * 0.72); g.rotate(Math.atan2(sin(hd) * 0.72, cos(hd))); g.globalAlpha = A * min(1, (0.75 - f) * 6); wdBaton(g, G, R * 0.62, f * p.dur); g.restore(); g.globalAlpha = A; }
  if (f < 0.6) G.sparks(g, x + cos(hd) * R, cy + sin(hd) * R * 0.72, f / 0.6, p.dir + 3, WD.lit, { n: G.n(V, 8), r: 26, len: 6 });
});
ik('b2wd_hold', 1, function (G, g, p, f, time, V, x, y) {      // 손에 든 두 자루: 쓰는 내내 몸 앞에서 엇갈려 들고 있다가, 휘두를 때(호가 그리는 동안)는 비켜 준다. 끝에서 끝으로 전기가 튄다
  var q = U.follow(V, p), el = f * p.dur, a = min(1, el * 6) * min(1, (p.dur - el) * 5), sw = 0, A = g.globalAlpha, t = V.calmN ? 0.3 : el; p.ts.forEach(function (bt) { var e2 = el - bt; if (e2 > -0.05 && e2 < 0.42) sw = 1; });
  if (sw) return; var X0 = q[0], Y0 = q[1] - 6, bob = sin(t * 7) * 1.2;
  [-1, 1].forEach(function (s2) { g.save(); g.translate(X0 + s2 * 7, Y0 + 2 + bob * s2); g.rotate(-PI / 2 + s2 * (0.62 + 0.08 * sin(t * 5 + s2))); g.globalAlpha = A * a; wdBaton(g, G, 30, t + s2); g.restore(); });
  g.globalAlpha = A * a; if (!V.lite) G.bolt(g, X0 - 24, Y0 - 24 + bob, X0 + 24, Y0 - 24 - bob, WD.lit, 0.8, Math.floor(t * 18), { jit: 5, w: 0.8, fork: 1, segs: 6 }); G.glow(g, X0, Y0 - 16, 30, WD.b, 0.3);
});
ik('wd_zap', 1, function (G, g, p, f, time, V, x, y) {      // 울린다: 침마다 0.05초씩 어긋나 차례로 튀고, 끝내기는 번개가 화면 끝까지 뻗어 그물이 된다. 맞은 자리의 섬광은 작게
  var el = f * p.dur, k = V.calmN ? 2 : Math.floor(el * 24), L = p.pts.map(function (q) { return wdPos(V, q); }), lite = V.lite, mx = 0, my = 0;
  L.forEach(function (P) { mx += P[0] / L.length; my += P[1] / L.length; });
  L.forEach(function (P, j) { var e2 = el - j * 0.05; if (e2 < 0) return; var a = 1 - u01(e2 / (p.fin ? 0.6 : 0.4)), X1 = P[0], Y1 = P[1] - 13, an = Math.atan2(Y1 + 13 - my, X1 - mx) + (hs(j, 3) - 0.5) * 0.6, far = (p.fin ? 230 : 46) * G.out(e2 / 0.16); if (!(a > 0)) return;
    G.bolt(g, X1, Y1, X1 + cos(an) * far, Y1 + sin(an) * far * 0.85, p.zn ? WD.red : WD.b, a * 0.9, k + j * 5, { jit: p.fin ? 12 : 5, w: p.fin ? 1.4 : 0.8, fork: lite || !p.fin ? 0 : 2, segs: p.fin ? 11 : 5 });
    if (j) G.bolt(g, L[j - 1][0], L[j - 1][1] - 13, X1, Y1, WD.lit, a * 0.75, k + j, { jit: 5, w: 0.8, fork: 0 });
    G.glow(g, X1, Y1, 7, WD.b, a * 0.6); G.flare(g, X1, Y1, 5 * a + 2, WD.lit, a, j); G.ring(g, X1, P[1] + 4, 4 + 13 * G.out(u01(e2 / 0.4)), WD.b, a * 0.8, { w: 1.3, core: false }); });
  if (p.fin && el < 0.7) G.ring(g, mx, my + 4, 16 + G.out(el / 0.7) * 150, WD.b, (1 - el / 0.7) * 0.5, { w: 2, core: false });
});
ik('b2wd_fin', 1, function (G, g, p, f, time, V, x, y) {      // 8.9.39 위도우만의 끝내기: 붙여 둔 침마다 화면 위에서 푸른 벼락이 내리꽂히고, 전기 고리 둘이 화면 끝까지 번진다
  var a = 1 - sg(f, 0.45, 1), k = out(u01(f * 1.5)), sd = Math.floor(f * 9), top = V.cam.y - 10, i, q, qx, qy;
  for (i = 0; i < p.pts.length && i < (V.lite ? 3 : 6); i++) { q = p.pts[i]; qx = q[0] * 16 + 8; qy = q[1] * 16 + 6; if (f < 0.55) { G.bolt(g, qx + ((i * 37) % 23 - 11), top, qx, qy, WD.b, a, 7 + i * 3 + sd, { w: 2.4, jit: 9, segs: 9, fork: V.lite ? 0 : 2 }); G.glow(g, qx, qy, 16, '#ffffff', a * 0.8); } G.ring(g, qx, qy, 5 + 26 * k, WD.b, a * 0.8); }
  G.ring(g, x, y, 20 + 230 * k, WD.b, a * 0.9); G.ring(g, x, y, 10 + 150 * k, '#ffffff', a * 0.6); if (!V.lite) G.lines(g, x, y, 30 + 120 * k, 60 + 190 * k, 14, 5, WD.b, a * 0.7);
});

function wdLeg(k) { return b0.bake('wdLeg' + k, 70, 240, function (q) { var gr = q.createLinearGradient(10, 0, 60, 0), i; gr.addColorStop(0, '#08060e'); gr.addColorStop(0.3, '#7c7490'); gr.addColorStop(0.5, '#3c344c'); gr.addColorStop(1, '#0c0814'); q.beginPath(); if (k) { q.moveTo(17, 8); q.quadraticCurveTo(20, 130, 34, 236); q.quadraticCurveTo(50, 130, 53, 8); } else { q.moveTo(22, 4); q.quadraticCurveTo(6, 60, 16, 236); q.lineTo(54, 236); q.quadraticCurveTo(64, 60, 48, 4); } q.closePath(); q.lineWidth = 7; q.lineJoin = 'round'; q.strokeStyle = '#04020a'; q.stroke(); q.fillStyle = gr; q.fill(); q.save(); q.clip(); for (i = 0; i < 7; i++) { q.fillStyle = '#04020a'; q.fillRect(0, 26 + i * 30, 70, 4); q.fillStyle = '#8c84a0'; q.fillRect(14, 31 + i * 30, 30, 2); } q.restore(); q.strokeStyle = WD.red; q.lineWidth = 2.6; q.beginPath(); q.moveTo(35, 16); q.lineTo(35, k ? 190 : 226); q.stroke(); q.strokeStyle = '#ffd8dc'; q.lineWidth = 1.4; q.stroke(); for (i = 0; i < 12; i++) { q.strokeStyle = '#14101c'; q.lineWidth = 2; q.beginPath(); var yy = 24 + i * 17, w = k ? 17 - i * 1.2 : 20; q.moveTo(35 - w, yy); q.lineTo(35 - w - 8, yy + 9); q.moveTo(35 + w, yy); q.lineTo(35 + w + 8, yy + 9); q.stroke(); } }); }

ik('a2wd_legs', 1, function (G, g, p, f, time, V, x, y) {
  var A0 = wdLeg(0), A1 = wdLeg(1); if (!A0 || !A1) return; var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, i, up = X.ease(u01((el - p.dur + 0.6) / 0.6)), sd = V.calmN ? 2 : Math.floor(el * 16), bx = x, by = S.top - 46; g.imageSmoothingEnabled = true;
  [5, 6, 4, 7, 3, 0, 2, 1].forEach(function (i, n) { var b = (i + 0.5) / 8 * PI * 2, T = n * 0.06, u = u01((el - T) / 0.16), fx2 = x + cos(b) * 66, fy = y + 9 + sin(b) * 41, lift = (1 - u * u) * 130 + up * 260; if (el < T) return; fy -= lift; var kx = x + cos(b) * 71 + (cos(b) > 0 ? 1 : -1) * (b > PI ? -9 : 3), ky = (b > PI ? y - 104 : y - 74) - Math.abs(cos(b)) * 12 - lift * 0.3, tr = V.calmN ? 0 : sin(el * 50 + i) * 1.2 * Math.exp(-max(0, el - T - 0.16) * 6); kx += tr;
    function seg(im, x0, y0, x1, y1, w) { var L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)); g.save(); g.translate(x0, y0); g.rotate(Math.atan2(y1 - y0, x1 - x0) - PI / 2); g.drawImage(im, -w / 2, -3, w, L + 6); g.restore(); } G.shadow(g, x + cos(b) * 66, y + 11 + sin(b) * 41, 10, 0.4 * (1 - up)); g.globalAlpha = A; seg(A0, bx + cos(b) * 20, by, kx, ky, 20); seg(A1, kx, ky, fx2, fy, 18); dk(g, '#04020a', '#3c3448', kx, ky, 6, 6, 1.6); disc(g, WD.red, kx, ky, 2.8); disc(g, '#ffe0e4', kx - 0.8, ky - 0.8, 1); var af = el - T - 0.16; if (af > 0 && up <= 0) { if (af < 0.4) { G.ring(g, fx2, y + 10 + sin(b) * 41, 4 + 26 * af / 0.4, i % 2 ? WD.red : WD.b, 1 - af / 0.4, { w: 2.4, sq: 0.58 }); if (!V.lite) G.sparks(g, fx2, fy, af / 0.4, i, WD.lit, { n: 7, r: 22, up: 1, len: 6 }); } if (hs(i, sd) > 0.45) { G.bolt(g, kx, ky, fx2, fy, WD.b, 0.9, i + sd, { jit: 4, segs: 6, w: 1.1, fork: 1 }); G.glow(g, fx2, fy, 9, WD.b, 0.9); } } });
});
ik('a2wd_pit', 0, function (G, g, p, f, time, V, x, y) {      // 남는 자리: 검게 내려앉은 바닥에 여덟 발자국이 푸르게 지글거리고, 붉은 실이 발자국을 잇는다
  var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), A = g.globalAlpha * a, i, j, sd = V.calmN ? 2 : Math.floor(el * 12), hot = 1 - u01((el - 2) / 2), F = []; y += 9; g.globalAlpha = A * 0.62 * u01(el / 0.25); g.fillStyle = '#0a0614'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = A; G.soft(g, x, y, 150, WD.k, 1, 0.6); G.glow(g, x, y, 100, WD.red, 0.22 + 0.2 * hot, 0.58); for (i = 0; i < 8; i++) { var b = (i + 0.5) / 8 * PI * 2; F.push([x + cos(b) * 66, y + sin(b) * 41]); }
  for (i = 0; i < 8; i++) [3, 2].forEach(function (d, m) { if (m) return; var q = F[(i + d) % 8], k = G.out((el - 0.4 - i * 0.04) / 0.3); if (!(k > 0)) return; var E = [F[i], [F[i][0] + (q[0] - F[i][0]) * k, F[i][1] + (q[1] - F[i][1]) * k]]; bf(g, '#14040c', E, 1.5); bf(g, WD.red, E, 0.7); bf(g, '#ffd0d4', E, 0.2); }); for (i = 0; i < 8; i++) { var X1 = F[i][0], Y1 = F[i][1]; if (el < i * 0.03 + 0.16) continue; for (j = 0; j < 6; j++) { b = j * 1.05 + i; bf(g, '#04020a', [[X1, Y1], [X1 + cos(b) * 8, Y1 + sin(b) * 5], [X1 + cos(b + 0.3) * (14 + 7 * hs(i, j)), Y1 + sin(b + 0.3) * 10]], function (v) { return 2.6 * (1 - v) + 0.2; }); } disc(g, '#04020a', X1, Y1, 7, 4.4); disc(g, WD.b, X1, Y1, 4, 2.4); disc(g, W, X1, Y1, 2, 1.2); G.glow(g, X1, Y1, 17, WD.b, 0.45 + 0.5 * hot); if (hot > 0.1 && hs(i, sd) > 0.5) G.bolt(g, X1, Y1, X1 + (hs(i, sd + 1) - 0.5) * 50, Y1 + (hs(i, sd + 2) - 0.5) * 30, WD.b, hot, i + sd, { jit: 4, segs: 5, w: 1, fork: 1 }); } g.globalAlpha = A;
});
two('widow', function (id, big, B) { reg(id, big, { motion: big ? '두 번 걸어 붉은 실로 잇기' : '그냥 걸어 지나가며 침 붙이기',
  cast: function (c) { con(c); var o = c.o, s = c.s0, H = wdFoes(c).sort(function (a, b) { return (a[0] - b[0]) * s; }), M = mid(H, c), e = B[B.length - 1], T = big ? 1.62 : 1.6; c.wdH = H.slice(0, 10);
    function go(rev) { var P = [[o[0] - (rev ? -s * 3 : s * 0.5), o[1]]].concat(H.slice(0, 5).map(function (q, i) { return [q[0] + (i % 2 ? 0.5 : -0.5), q[1] + (i % 2 ? 0.5 : -0.3)]; })); P.push([M[0] + s * 3, M[1]]); if (rev) P = P.reverse(); return trail(P.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }), 5); }
    c.at(0.1, function () { wdLeg(0); }); c.at(0.22, function () { wdLeg(1); }); c.dim(e + (big ? 2 : 0.15)).castPose(WD.red).sfx('step'); [0.15, 0.3, 0.45].forEach(function (t) { c.at(t, function () { if (!c.wdCut) c.sfx('step'); }); });
    c.wd = [c.fx('b2wd_hold', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], ts: B, dur: e + T - 0.75 }), c.fx('wd_field', { x: o[0], y: o[1], pts: c.wdH, mx: (M[0] - o[0]) * 16, my: (M[1] - o[1]) * 16, tg: B[0], go: e + T, dur: e + T + 2.2 }), c.fx('wd_walk', { x: o[0], y: o[1], s: s, P: go(0), dur: B[0] + 0.12 })];
    if (big) c.at(B[0] + 0.02, function () { if (!c.wdCut) c.wd.push(c.fx('wd_walk', { x: o[0], y: o[1], s: -s, P: go(1), dur: B[1] - B[0] + 0.12 })); }); },
  beat: function (c, i, L) { c.sfx('tellTick').shake(0.08); bbTap(c, c.cx, c.cy, 30, WD.red); var M = marks(c); if (M.length && M[0][2] != null) { c.wdH = M.slice(0, 10); if (c.wd[1]) c.wd[1].pts = c.wdH; } c.wd.push(c.fx('wd_tag', { x: c.ux, y: c.uy, pts: c.wdH, dur: 0.3 }), c.fx('wd_baton', { x: c.ux, y: c.uy, ang: c.a0 + (i ? 2.2 : -0.5), dir: i ? -1 : 1, R: 62, red: i, dur: 0.6 })); c.stop(0.03).sfx('slash'); c.at(0.09, function () { if (!c.wdCut) { c.wd.push(c.fx('wd_baton', { x: c.ux, y: c.uy, ang: c.a0 + (i ? -1 : 2.4), dir: i ? 1 : -1, R: 48, red: !i, dur: 0.6 })); c.sfx('slash').shake(0.12); if (K.G) K.G.buzz(c, 24); } }); if (!L) return;
    function ring(t, n, fin) { c.at(t, function () { if (c.wdCut) return; c.wd.push(c.fx('wd_zap', { x: c.ux, y: c.uy, pts: c.wdH, zn: n, fin: fin, dur: fin ? 1.25 : 0.9 })); c.boom('zap').shake(fin ? 0.36 : 0.24).stop(fin ? 0.07 : 0.04); c.wdH.forEach(function (q) { c.light(q[0], q[1], 22, WD.b, 0.6, 0.25); }); if (fin) { c.wd.push(c.fx('a2wd_pit', { x: c.cx, y: c.cy, dur: 4.5 }), c.fx('a2wd_legs', { x: c.cx, y: c.cy, dur: 2.9 })); [0.16, 0.34, 0.52].forEach(function (t3) { c.at(t3, function () { if (!c.wdCut) { c.sfx('hf_wood').shake(0.14); if (K.G) K.G.buzz(c, 18); } }); }); c.wd.push(c.fx('b2wd_fin', { x: c.cx, y: c.cy, pts: c.wdH, dur: 0.9 })); bbEnd(c, WD.b, big, 'wdCut'); } else if (K.G) K.G.buzz(c, 40); }); }
    var T = big ? 1.1 : 1.6; c.at(T - 0.7, function () { if (c.wdCut) return; c.sfx('ready'); c.wd.push(c.fx('wd_wrist', { x: c.ux, y: c.uy, s: c.s0, dur: 0.85 }), bbSay(c, big ? '둘, 하나.' : '이미 붙였어.', [WD.ink, W, WD.ink], 0.8)); }); ring(T, 0, !big); if (big) ring(1.62, 1, true); },
  cancel: bbCut('wd', 'wdCut') }); });




var MT = { ink: '#3c4c28', puff: '#fffaf0', sh: '#d8d0e8', g: '#8cc850', y: '#ffe898', moon: '#fff4c0', zz: '#c8e8ff', k: '#14200c', night: '#0c1434', gd: '#4c7c2c' };
ik('mt_bed', 0, function (G, g, p, f, time, V, x, y) {      // 솜털 꽃이 둥글게 피어 이불이 된다. 찌를 때가 아니라 쉴 때마다 포근하게 빛난다
  var a = min(1, (1 - f) * 4), i, n = p.n, t = V.calmN ? 0 : time, A, el = p.t, pu = 0, zt = (el - p.z0) / p.ev; if (zt > -0.1) pu = 1 - u01(Math.abs(zt - Math.round(zt)) * p.ev / 0.4);
  g.globalAlpha *= a * min(1, f * 12); A = g.globalAlpha; G.soft(g, x, y + 4, p.r * 2.2, MT.k, 0.8, 0.62); G.soft(g, x, y + 4, p.r * 1.5, MT.gd, 0.55, 0.62); G.pool(g, x, y, p.r * 1.3, MT.y, 0.22 + 0.3 * pu); G.ring(g, x, y + 4, p.r * (1 + 0.1 * pu), MT.y, 0.3 + 0.5 * pu, { w: 1.4 });
  for (i = 0; i < n; i++) { var u = Math.sqrt((i + 0.5) / n), b = i * 2.4, o = G.back(sg(el, u * 0.5, u * 0.5 + 0.3)), sw = sin(t * 1.4 + i) * 1.4, X1 = x + cos(b) * u * p.r, Y1 = y + 4 + sin(b) * u * p.r * 0.62, r = (4.4 + hs(i, 3) * 2.6) * o * (1 + 0.12 * pu); if (!(o > 0)) continue;
    g.globalAlpha = A; bf(g, MT.gd, [[X1, Y1 + 4], [X1 + sw, Y1 - 4]], 1); disc(g, '#b0a8c8', X1 + sw + 1.2, Y1 - 4.6, r, r * 0.9); disc(g, MT.sh, X1 + sw + 0.5, Y1 - 5.4, r, r * 0.9); disc(g, MT.puff, X1 + sw - 0.4, Y1 - 6.2, r * 0.86, r * 0.76); disc(g, W, X1 + sw - r * 0.3, Y1 - 6.4 - r * 0.3, r * 0.34, r * 0.26); disc(g, MT.y, X1 + sw, Y1 - 5.4, r * 0.26); }
  g.globalAlpha = A; G.embers(g, x, y + 2, p.r * 1.7, 46, t * 0.6, 5, MT.y, G.n(V, 10), 0.9);
  if (f > 0.8) G.drift(g, x, y + 6, p.r * 2.2, 60, t, 4, [MT.puff, MT.sh, MT.y], G.n(V, 10), (f - 0.8) / 0.1, { s: 2.6, fall: 0.4, round: 1 });
});
ik('mt_pat', 1, function (G, g, p, f, time, V, x, y) {      // 땅을 토닥이는 금빛 두 손바닥과 머리에서 빛나는 더듬이
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), A = g.globalAlpha, im = DS.blImg ? DS.blImg('fx-palmwind') : null;
  [-1, 1].forEach(function (s, i) { var ph = el * 9 + i * PI / 2, h = Math.abs(sin(ph)) * 11, hx = x + s * 13, hy = y + 8 - h, tap = 1 - u01(h / 4);
    G.shadow(g, hx, y + 6, 7, 0.3 * a); if (tap > 0) G.ring(g, hx, y + 10, 5 + 12 * (1 - tap), MT.y, 0.7 * a * tap, { w: 1.6 });
    g.globalAlpha = A * a; if (im) { g.save(); g.translate(hx, hy - 6); g.rotate(PI + s * 0.2); g.imageSmoothingEnabled = true; g.drawImage(im, 186, 0, 93, 159, -7, -12, 14, 24); g.restore(); } else { dk(g, MT.ink, MT.y, hx, hy - 6, 6, 9, 1.6); }
    g.globalAlpha = A; var X2 = x + s * 12, Y2 = y - 44 - sin(el * 5) * 2; g.globalAlpha = A * a; bf(g, MT.ink, [[x + s * 3, y - 26], [x + s * 9, y - 36], [X2, Y2]], 0.8); g.globalAlpha = A; G.orb(g, X2, Y2, 3, MT.y, a); G.flare(g, X2, Y2, 7, W, a * 0.8, el * 3 * s); });
});
ik('mt_doze', 1, function (G, g, p, f, time, V, x, y) {      // 꾸벅 조는 적의 머리 위로 부푸는 숨방울. 한 조각이 모두 그린다
  var a = min(1, f * 6) * min(1, (1 - f) * 6), A = g.globalAlpha;
  p.pts.forEach(function (q0, j) { if (q0[2] == null) return; var q = wdPos(V, q0), t = V.calmN ? 1 : p.t * 1.3 + j * 0.3, u = t % 1, r = 3 + u * 6.4, bx = q[0] + 7 + u * 3, by = q[1] - 21 - u * 5;
    G.glow(g, bx, by, r * 1.6, MT.zz, a * 0.4); G.ring(g, bx, by, r, MT.zz, a * (1 - u * 0.5), { w: 1.2, sq: 1 }); g.globalAlpha = A * a; disc(g, W, bx - r * 0.35, by - r * 0.4, r * 0.24, r * 0.16);
    g.strokeStyle = MT.ink; g.lineWidth = 2; g.lineJoin = 'round'; var zx = q[0] - 9, zy = q[1] - 24 - u * 6; g.beginPath(); g.moveTo(zx, zy); g.lineTo(zx + 4, zy); g.lineTo(zx, zy + 4); g.lineTo(zx + 4, zy + 4); g.globalAlpha = A * a * (1 - u); g.stroke(); g.strokeStyle = MT.zz; g.lineWidth = 0.9; g.stroke(); g.globalAlpha = A; });
});
ik('mt_moon', 1, function (G, g, p, f, time, V, x, y) {      // 각성: 달이 뜬다. 달빛이 자리를 비추고 밤하늘이 내려앉는다
  var el = f * p.dur, a = min(1, f * 5) * min(1, (1 - f) * 4), i, top = V.cam.y + 58 / (V.k || 2), Y = max(top + 24, y - 78), sw = V.calmN ? 0 : sin(time * 2) * 0.12, A = g.globalAlpha, vw = V.W / (V.k || 2), b = el - p.go, t = G.t(V, time);
  var gr = g.createLinearGradient(0, V.cam.y, 0, y + 20); gr.addColorStop(0, MT.night); gr.addColorStop(1, 'rgba(12,20,52,0)'); g.globalAlpha = A * a * 0.7; g.fillStyle = gr; g.fillRect(V.cam.x, V.cam.y, vw, y + 20 - V.cam.y); g.globalAlpha = A;
  for (i = 0; i < (V.lite ? 8 : 16); i++) G.flare(g, V.cam.x + hs(i, 3) * vw, top + hs(i, 5) * (Y - top + 30), 2.5 + 2.5 * (0.5 + 0.5 * sin(t * 3 + i * 1.7)), i % 3 ? MT.moon : W, a * 0.8, i);
  g.save(); g.globalCompositeOperation = 'lighter'; var g2 = g.createLinearGradient(0, Y, 0, y + 8); g2.addColorStop(0, 'rgba(255,244,192,0.5)'); g2.addColorStop(1, 'rgba(255,244,192,0.05)'); g.fillStyle = g2; g.globalAlpha = A * a * 0.55; g.beginPath(); g.moveTo(x - 7, Y); g.lineTo(x + 7, Y); g.lineTo(x + 46, y + 8); g.lineTo(x - 46, y + 8); g.fill(); g.restore(); g.globalAlpha = A;
  G.glow(g, x, Y, 46, MT.moon, 0.5 * a); G.glow(g, x, Y, 26, W, 0.3 * a);
  put(g, x, Y, 1, 1, sw, function () { g.globalAlpha = A * a; g.beginPath(); g.arc(0, 0, 17, -PI * 0.5, PI * 0.75, false); g.bezierCurveTo(2, 6, 0, -10, 0, -17); g.closePath(); g.lineWidth = 2; g.strokeStyle = '#8c7c48'; g.stroke(); g.fillStyle = '#e8d490'; g.fill(); g.beginPath(); g.arc(-0.8, -0.8, 15.4, -PI * 0.5, PI * 0.72, false); g.bezierCurveTo(3, 5, 1, -9, 0, -16); g.closePath(); g.fillStyle = MT.moon; g.fill(); g.beginPath(); g.arc(0, 0, 14, -PI * 0.45, PI * 0.1, false); g.lineWidth = 1.6; g.strokeStyle = W; g.stroke(); g.strokeStyle = '#8c7c48'; g.lineWidth = 1.2; g.beginPath(); g.arc(8, -2, 2.6, 0.2, PI - 0.2); g.stroke(); });
  g.globalAlpha = A; G.drift(g, x, y + 6, 96, y + 6 - Y - 10, t, 7, [MT.moon, W], G.n(V, 14), a, { s: 1.5, fall: 0.5, round: 1 });
  if (b > 0) for (i = 0; i < 3; i++) { var v = u01((b - i * 0.12) / 0.8); if (v > 0 && v < 1) G.ring(g, x, y + 4, 20 + G.out(v) * 180, i % 2 ? W : MT.moon, (1 - v) * 0.7, { w: 3 - i * 0.6 }); }
});
ik('mt_poof', 1, function (G, g, p, f, time, V, x, y) {      // 끝내기: 이불이 한 번 부풀고 솜털 물결이 화면 끝까지 퍼진다
  var el = f * p.dur, i, n = V.lite ? 10 : 18, A = g.globalAlpha;
  for (i = 0; i < 3; i++) { var v = u01((el - i * 0.1) / 0.8); if (v > 0 && v < 1) G.ring(g, x, y + 4, 24 + G.out(v) * (150 + i * 20), i % 2 ? MT.y : MT.puff, (1 - v) * 0.8, { w: 4 - i, core: false }); }
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + hs(i, 2), u = G.out(u01(el / 0.9)), d = 20 + u * (60 + 90 * hs(i, 4)), X1 = x + cos(an) * d, Y1 = y + 2 + sin(an) * d * 0.6 - 26 * sin(PI * u01(el / 1.2)), r = 3 + 3 * hs(i, 6), a = 1 - sg(f, 0.55, 1); g.globalAlpha = A * a; disc(g, MT.sh, X1 + 0.8, Y1 + 0.8, r, r * 0.9); disc(g, MT.puff, X1, Y1, r, r * 0.9); disc(g, W, X1 - r * 0.3, Y1 - r * 0.3, r * 0.4, r * 0.3); }
  g.globalAlpha = A; if (el < 0.4) { G.glow(g, x, y, 60 * (1 - el / 0.4) + 20, MT.puff, 0.5 * (1 - el / 0.4)); G.glow(g, x, y, 40, MT.y, 0.4 * (1 - el / 0.4)); }
});

function mtSheep() { return b0.bake('mtSheep', 130, 110, function (q) { var i; q.lineJoin = q.lineCap = 'round'; function ci(c, x, y, r) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, PI * 2); q.fill(); } var P2 = [[30, 46, 17], [44, 32, 17], [62, 28, 18], [78, 36, 16], [84, 52, 16], [72, 64, 17], [52, 67, 18], [34, 61, 16], [57, 48, 26]]; [[38, 74], [50, 78], [68, 78], [80, 73]].forEach(function (o) { q.strokeStyle = MT.ink; q.lineWidth = 11; q.beginPath(); q.moveTo(o[0], o[1]); q.lineTo(o[0], o[1] + 18); q.stroke(); q.strokeStyle = '#5c4c60'; q.lineWidth = 6; q.stroke(); }); P2.forEach(function (o) { ci(MT.ink, o[0], o[1], o[2] + 4); }); P2.forEach(function (o) { ci('#c8c0e0', o[0], o[1], o[2]); }); P2.forEach(function (o) { ci('#fffaf4', o[0] - 1, o[1] - 3, o[2] * 0.84); }); q.strokeStyle = '#d8d0e8'; q.lineWidth = 2.4; for (i = 0; i < 9; i++) { q.beginPath(); q.arc(32 + 50 * hs(i, 3), 32 + 32 * hs(i, 5), 5, 0.4, 3.4); q.stroke(); } q.save(); q.translate(99, 46); q.fillStyle = MT.ink; q.beginPath(); q.ellipse(0, 0, 19, 16, 0.35, 0, PI * 2); q.fill(); q.fillStyle = '#6c5870'; q.beginPath(); q.ellipse(0, 0, 15, 12, 0.35, 0, PI * 2); q.fill(); q.strokeStyle = '#fff4d8'; q.lineWidth = 2.2; q.beginPath(); q.arc(4, -1, 4, 0.3, 2.8); q.stroke(); q.restore(); ci(MT.ink, 92, 30, 10); ci('#fffaf4', 92, 29, 7); q.fillStyle = MT.ink; q.beginPath(); q.ellipse(84, 41, 9, 5.4, 2.5, 0, PI * 2); q.fill(); q.fillStyle = '#8c7090'; q.beginPath(); q.ellipse(84, 41, 6, 3, 2.5, 0, PI * 2); q.fill(); }); }
ik('a2mt_night', 0, function (G, g, p, f, time, V, x, y) {      // 남는 자리: 잠든 꽃밭의 밤. 별이 총총하고 민들레 솜털이 땅 가득 빛난다
  var el = f * p.dur, S = b0.scr(V), a = X.ease(u01(el / 0.8)) * (1 - u01((el - p.dur + 1.5) / 1.5)), A = g.globalAlpha * a, t = G.t(V, time), i, j, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#0a0c38f4'); gr.addColorStop(0.42, '#2c2c78c8'); gr.addColorStop(0.7, '#1c3c50a0'); gr.addColorStop(1, '#0c1c34b0'); g.globalAlpha = A; g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); if (p.lo) G.soft(g, x, y + 8, 175, '#182050', 0.95, 0.6); else for (i = 0; i < 34; i++) { var sx = S.x + S.w * hs(i, 3), sy = S.y + (y - 60 - S.y) * hs(i, 5), tw = 0.5 + 0.5 * sin(t * 2.4 + i * 2); g.globalAlpha = A * (0.4 + 0.6 * tw); star4(g, i % 4 ? '#fff8d8' : '#b0c8ff', sx, sy, 1.2 + 2.2 * hs(i, 7)); } g.globalAlpha = A; G.glow(g, x, y + 6, 110, '#8c98ff', 0.35, 0.58);
  for (i = 0; i < 38; i++) { var b = i * 2.4, r = 42 + 52 * Math.sqrt(hs(i, 9)), px = x + cos(b) * r, py = y + 10 + sin(b) * r * 0.58, k = G.back(u01((el - 0.3 - 0.8 * hs(i, 11)) / 0.4)), h = (11 + 8 * hs(i, 13)) * k, w = sin(t * 1.4 + i) * 2; if (k <= 0) continue; bf(g, '#14302c', [[px, py], [px + w * 0.4, py - h * 0.5], [px + w, py - h]], 1.1); bf(g, '#70b890', [[px, py], [px + w * 0.4, py - h * 0.5], [px + w, py - h]], 0.55); var rr = 3.4 * k; G.glow(g, px + w, py - h, rr * 2.6, i % 3 ? '#fff4c0' : '#c8d8ff', 0.5); for (j = 0; j < 9; j++) { var c = j * 0.698 + i; bf(g, '#ffffff', [[px + w, py - h], [px + w + cos(c) * rr, py - h + sin(c) * rr]], 0.35); } disc(g, '#fffbe8', px + w, py - h, 1.1); } g.globalAlpha = A;
});

ik('a2mt_sheep', 1, function (G, g, p, f, time, V, x, y) {
  var im = mtSheep(); if (!im) return; var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, a = min(1, el / 0.4) * (1 - u01((el - p.dur + 0.6) / 0.6)), t = V.calmN ? el * 0.7 : el, i, j, s = p.s, n = p.n, base = y - 74, cx = S.x + S.w / 2; g.imageSmoothingEnabled = true; if (!p.lo) for (i = 0; i < 7; i++) { var fx2 = cx + (i - 3) * 12, fy = base + 12 + Math.abs(i - 3) * 1.2; g.globalAlpha = A * a; disc(g, '#8c90c8', fx2, fy + 1.5, 10, 6.5); } if (!p.lo) for (i = 0; i < 7; i++) { fx2 = cx + (i - 3) * 12; fy = base + 12 + Math.abs(i - 3) * 1.2; disc(g, '#c8c4ec', fx2, fy, 9, 5.4); disc(g, '#ece8ff', fx2 - 2, fy - 1.6, 5.4, 2.8); }
  for (i = 0; i < n; i++) { var u = (t - 0.15 - i * 0.46) / 1.25; if (u <= 0 || u >= 1) continue; var px = cx - s * (S.w / 2 + 24) + s * (S.w + 48) * u, j2 = u01((u - 0.3) / 0.4), hop = j2 > 0 && j2 < 1 ? 44 * 4 * j2 * (1 - j2) : 4 * Math.abs(sin(u * 30)), py = base - hop, rot = j2 > 0 && j2 < 1 ? (j2 - 0.5) * 0.9 : 0, z = 0.33; g.globalAlpha = A * a; G.glow(g, px, py - 4, 25, '#c8d0ff', 0.5); g.save(); g.translate(px, py); g.scale(s, 1); g.rotate(rot); g.drawImage(im, -60 * z, -62 * z, 130 * z, 110 * z); g.restore(); for (j = 0; j < (V.lite ? 2 : 6); j++) { var q = (el * 1.3 + j * 0.167 + i * 0.3) % 1; g.globalAlpha = A * a * (1 - q); star4(g, j % 2 ? '#fff0a0' : '#ffffff', px - s * (8 + q * 24) + (hs(i, j) - 0.5) * 12, py + 4 + q * 34, 2.9 * (1 - q * 0.5)); } } g.globalAlpha = A;
});
two('mantis', function (id, big, B) { var Z = DS.SKILLS[DS.wiUlt(id, big)].zone; reg(id, big, { motion: big ? '달빛 가루를 뿌려 모두 재우기' : '땅을 토닥여 솜이불 펴기',
  cast: function (c) { con(c); var D = Z.dur; c.dim(big ? 1.6 : 1, 0.6).castPose(MT.y).sfx('chant'); c.mt = [];
    c.at(0.3, function () { if (c.mtCut) return; c.mt.push(c.fx('mt_bed', { x: c.o[0], y: c.o[1], r: 44, n: c.lite ? 14 : 28, z0: B[0] - 0.3 + (Z.first || 0), ev: Z.every, dur: D + B[0] - 0.3 + 0.8 })); });
    c.mt.push(c.fx('mt_pat', { x: c.o[0], y: c.o[1], dur: B[0] + 0.25 }), bbSay(c, big ? '잘 자요.' : '토닥토닥.', [MT.ink, W, MT.ink]));
    [0.2, 0.4, 0.6].forEach(function (t) { c.at(t, function () { if (c.mtCut) return; c.sfx('step'); if (K.G) K.G.buzz(c, 14); }); });
    if (big) c.at(0.2, function () { if (!c.mtCut) c.mt.push(c.fx('mt_moon', { x: c.o[0], y: c.o[1], go: B[0] - 0.2, dur: 3 })); }); },
  beat: function (c) { var M = marks(c).slice(0, 8); c.mt.push(c.fx('mt_poof', { x: c.o[0], y: c.o[1], dur: 1.4 }), c.fx('a2mt_night', { lo: !big,  x: c.o[0], y: c.o[1], dur: 4.2 }), c.fx('a2mt_sheep', { lo: !big, x: c.o[0], y: c.o[1], s: c.s0, n: big ? 7 : 6, dur: big ? 4.6 : 4.2 })); c.sfx('ward').shake(0.14).stop(0.03).light(c.ux, c.uy, 50, MT.y, 0.6, 0.6).flash(big ? MT.moon : MT.puff, 0.08).wash(big ? '#5068c8' : MT.y, 0.07, 0.8); if (K.G) K.G.buzz(c, [30, 60, 30]);
    if (M.length) c.mt.push(c.fx('mt_doze', { x: c.ux, y: c.uy, pts: M, dur: big ? 5 : 4 })); },
  zoneTick: function (c) { c.sfx('heal'); pals(c, 7).forEach(function (q) { c.burst(q[0], q[1], [MT.puff, MT.y], 3, { spd: 24, up: 50, grav: -16, life: 0.8, size: 2 }); }); },
  cancel: bbCut('mt', 'mtCut') }); });



var WA = { ink: '#300818', r: '#f03050', lit: '#ff98b0', pale: '#ffe0e8', rock: '#8c7468', rockD: '#584840', grass: '#6c9c48', k: '#1c040c', hot: '#ff5c78' };
var WAR = [WA.ink, WA.rockD, WA.rock, '#c0a898'], WAD = ['#3c1420', '#7c4454', '#c890a0'];
ik('wa_field', 0, function (G, g, p, f, time, V, x, y) {      // 바닥: 붉게 깔리는 범위와 빨려드는 물결 → 터진 뒤 그을린 자리
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, gy = y + 4, i, v, z, A; g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  if (b < 0.4) {
    var k = G.out(el / 0.32), da = b < 0 ? 1 : 1 - b / 0.4;
    G.soft(g, x, gy, 96 * k, WA.k, 0.8 * da, 0.62); G.soft(g, x, gy, 70 * k, WA.k, 0.7 * da, 0.62); G.ring(g, x, gy, 56 + 30 * (1 - k), WA.r, 0.7 * da * k, { w: 1.6 });
    g.save(); g.translate(x, gy); g.scale(1, 0.5); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (i = 0; i < G.n(V, 10); i++) { v = (t * 0.8 + hs(i, 3)) % 1; z = i * 0.785 + v * 2.4; g.globalAlpha = A * da * k * 0.6 * sin(PI * v); g.strokeStyle = i % 2 ? WA.r : WA.lit; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 58 * (1 - v) + 6, z, z + 0.9); g.stroke(); }
    g.restore(); g.globalAlpha = A;
    G.crack(g, x, y, 12 + 34 * G.out(el / p.go), 5, 0.85 * da, WA.r);
  }
  if (b >= 0) {
    var fade = bbFade(el, p.dur, 1.2), q = u01(b / (p.dur - p.go));
    bbScar(G, g, x, y, p.big ? 40 : 34, 5, 0.8 * fade, WA.hot, WA.k);
    if (b < 0.5) G.ring(g, x, gy, 18 + G.out(b / 0.5) * 80, WA.lit, 1 - b / 0.5, { w: 3 });
    G.embers(g, x, gy, 70, 34, t * 1.2, 9, WA.lit, G.n(V, 7), fade * 0.9);
    for (i = 0; i < (V.lite ? 3 : 5); i++) { z = i * 1.257 + 0.5; G.dust(g, x + cos(z) * 44, gy + sin(z) * 22, q, 31 + i, 0.55 * (1 - Math.pow(q, 2.2)), i === 0, WAD); }
  }
});
ik('wa_core', 1, function (G, g, p, f, time, V, x, y) {      // 위: 손끝의 붉은 빛과 실, 떠오르는 돌, 뭉치는 붉은 공, 터지는 고리
  var el = f * p.dur, t = V.calmN ? 0.3 : el, up = X.ease(sg(el, 0.05, p.go * 0.6)), ga = X.ease(sg(el, p.go * 0.5, p.go - 0.05)), b = el - p.go, bo = u01(b / (p.dur - p.go)), cy = y - 8 - 12 * up, n = p.n, i, v, z, A = g.globalAlpha, lite = V.lite || V.calmN;
  if (b < 0) {
    [-1, 1].forEach(function (s) { var hx = x + s * 10, hy = y - 2; G.flare(g, hx, hy, 6 + 1.5 * sin(t * 18 + s), WA.lit, 0.9 * u01(el / 0.15), t * 2 * s); if (!lite) G.bolt(g, hx, hy, x + s * (30 - 22 * ga), cy - 6, WA.r, 0.55 * up, Math.floor(t * 12) + s + 2, { jit: 5, w: 0.9, fork: 0 }); });
  }
  for (i = 0; i < n; i++) {      // 돌: 떠올라 돌다가 조여들고, 터지면 사방으로 날아 떨어진다
    var an = i / n * PI * 2 + t * (0.8 + ga * 4), R0 = 24 + hs(i, 3) * 30, R = R0 * (1 - ga * 0.74) + G.out(bo * 2.2) * 70, X1 = x + cos(an) * R, Y1 = y + 4 + sin(an) * R * 0.56 - up * (16 + hs(i, 5) * 24) * (1 - ga * 0.3) * (1 - bo) + (b > 0 ? -22 * sin(PI * u01(bo * 2.2)) : 0), zz = 3.6 + hs(i, 7) * 3.6, ra = b > 0 ? 1 - u01((bo - 0.3) / 0.25) : u01(el / 0.15);
    if (!(ra > 0)) continue; g.globalAlpha = A * ra;
    if (b < 0) G.glow(g, X1, Y1, zz * 2.6, WA.r, 0.5 * (0.4 + ga));
    put(g, X1, Y1, 1, 1, PI * up + t * 0.6 + bo * 8 + i, function () { g.globalAlpha = A * ra; bbRock(g, zz, WAR); }); g.globalAlpha = A * ra;
    if (ga > 0 && b < 0 && i % 2 && !lite) G.streak(g, X1, Y1, x, cy, 0.8, WA.lit, 0.5 * ga);
  }
  g.globalAlpha = A;
  if (b < 0) {      // 붉은 공: 박자마다 움찔하며 커진다
    var r = 3 + 11 * ga + 4 * up, pu = 0; (p.bt || []).forEach(function (bt) { var q = el - bt; if (q > 0 && q < 0.3) { pu = max(pu, sin(PI * q / 0.3)); G.ring(g, x, cy, r + 52 * (1 - G.out(q / 0.3)), WA.lit, q / 0.3, { w: 2, sq: 0.8 }); } });
    r *= 1 + 0.3 * pu; G.soft(g, x, cy, r * 2, WA.k, 0.45 * up); G.glow(g, x, cy, r * 3.2, WA.r, 0.5 * up);
    g.save(); g.translate(x, cy); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (i = 0; i < (lite ? 2 : 4); i++) for (v = 0; v < 2; v++) { g.strokeStyle = v ? W : i % 2 ? WA.r : WA.lit; g.globalAlpha = A * up * (v ? 0.7 : 0.6); g.lineWidth = v ? 0.6 : 2; g.beginPath(); g.ellipse(0, 0, r * 1.9, r * 0.62, i * PI / 4 + t * 3, 0, PI * 2); g.stroke(); }
    g.restore(); g.globalAlpha = A; G.orb(g, x, cy, r * 0.8, WA.r, up); G.flare(g, x, cy, r * 1.5, WA.lit, 0.7 * up, t * 1.5);
  } else {
    if (b < 0.16) { G.glow(g, x, cy, 22 + 22 * (1 - b / 0.16), W, 0.8 * (1 - b / 0.16)); G.flare(g, x, cy, 70 * (1 - b / 0.16) + 10, W, 1 - b / 0.16, 0.3); }
    G.hit(g, x, cy, 44, u01(b / 0.5), WA.r, 3);
    for (i = 0; i < 3; i++) { v = u01((b - i * 0.07) / 0.55); if (v > 0 && v < 1) G.ring(g, x, y - 2, G.out(v) * (62 + i * 16), i === 1 ? WA.lit : WA.r, (1 - v) * (1 - v), { w: 4.5 - i, sq: 0.6 }); }
    if (b < 0.6) G.sparks(g, x, cy, b / 0.6, 11, WA.lit, { n: G.n(V, 16), r: 74, len: 9, grav: 26 });
    if (p.big && b < 0.9) { v = b / 0.9; for (i = 0; i < (V.lite ? 5 : 9); i++) { z = i * 0.698 + 0.3; var L2 = 190 * G.out(b / 0.16); G.bolt(g, x + cos(z) * 14, cy + sin(z) * 12, x + cos(z) * L2, cy + sin(z) * L2 * 0.8, i % 2 ? WA.lit : WA.r, (1 - v) * 0.95, i * 7 + 3, { jit: 11, w: 2.2 * (1 - v) + 0.5, fork: 2, segs: 9 }); } }      // 각성: 하얗게 터지며 붉은 금이 화면 끝까지 갈라진다
  }
});
ik('b2wa_fin', 1, function (G, g, p, f, time, V, x, y) {      // 8.9.40 완다만의 끝내기: 붉은 기둥이 화면 위로 솟고, 뜯긴 땅덩이들이 풀을 아래로 한 채 붉은 실에 매달려 있다가 하나씩 쿵쿵 떨어진다
  var el = f * p.dur, q = u01(el / 0.7), top = V.cam.y - 20, n = V.lite ? 4 : 7, t = V.calmN ? 0.3 : el, i, A = g.globalAlpha;
  if (q < 1) { G.pillar(g, x, y + 4, 38 * (1 - q * 0.5), y - top + 40, WA.r, (1 - q) * 0.95); G.pillar(g, x, y + 4, 13 * (1 - q * 0.5), y - top + 40, W, (1 - q) * 0.9);
    G.ring(g, x, y + 3, 14 + 250 * G.out(q), WA.r, (1 - q) * 0.9, { w: 4.5, sq: 0.6 }); G.ring(g, x, y + 3, 8 + 170 * G.out(q), WA.lit, (1 - q) * 0.7, { w: 2.2, sq: 0.6 }); if (!V.lite) G.lines(g, x, y, 30 + 90 * q, 70 + 170 * q, 16, 9, WA.lit, (1 - q) * 0.8); }
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + 0.5, R = 44 + hs(i, 4) * 50, gx = x + cos(an) * R, gy = y + 6 + sin(an) * R * 0.5, hh = 30 + hs(i, 6) * 24, td = 0.6 + i * (1.5 / n) + hs(i, 8) * 0.1, k = G.out(u01(el / 0.2)), fl = u01((el - td) / 0.2), ld = el - td - 0.2, z = 7 + hs(i, 2) * 4;
    var px = x + (gx - x) * k, py = (y - 12) + (gy - hh - y + 12) * k + hh * fl * fl + (fl > 0 || V.calmN ? 0 : sin(t * 3 + i * 2) * 2.5);
    if (ld > 0.95) continue;
    if (ld < 0) { G.shadow(g, gx, gy - 4, z * (1.2 + fl), 0.3 * k); if (fl <= 0) { g.globalAlpha = A * 0.8; g.strokeStyle = WA.lit; g.lineWidth = 0.8; g.beginPath(); g.moveTo(px, py - z); g.lineTo(px + (x - px) * 0.25, top); g.stroke(); g.globalAlpha = A; G.glow(g, px, py, z * 2.6, WA.r, 0.45 + 0.15 * sin(t * 6 + i)); } else G.streak(g, px, py - 26 * fl, px, py, z * 0.9, WA.r, 0.8 * fl); }
    else { var lf = min(1, ld / 0.55); bbPop(G, g, gx, gy, 20 + z, u01(ld / 0.35), WA.hot, i); if (ld < 0.3) G.debris(g, gx, gy, ld / 0.3, i + 3, WA.rock, { n: 4, r: 22 }); }
    put(g, px, py, 1, ld > 0 ? 1 - 0.3 * u01(ld / 0.1) : 1, (1 - fl) * (hs(i, 5) - 0.5) * 0.5, function () { g.globalAlpha = A * (ld > 0 ? 1 - u01((ld - 0.5) / 0.45) : k); pk(g, WA.ink, WA.rockD, [[-z * 1.3, -z * 0.5], [-z * 0.5, -z * 1.1], [z * 0.6, -z], [z * 1.3, -z * 0.3], [z * 1.2, z * 0.5], [-z * 1.2, z * 0.5]], 1.6); poly(g, WA.rock, [[-z * 1.2, -z * 0.45], [-z * 0.5, -z], [z * 0.5, -z * 0.9], [z * 0.3, z * 0.1], [-z * 1.1, z * 0.2]]); poly(g, '#c0a898', [[-z * 1.05, -z * 0.4], [-z * 0.45, -z * 0.88], [z * 0.2, -z * 0.8], [-z * 0.3, -z * 0.45]]); pk(g, WA.ink, WA.grass, [[-z * 1.3, z * 0.2], [z * 1.3, z * 0.2], [z * 1.2, z * 0.75], [z * 0.6, z * 0.55], [z * 0.1, z * 0.9], [-z * 0.5, z * 0.6], [-z * 1.1, z * 0.8]], 1.2); poly(g, '#a4d070', [[-z * 1.2, z * 0.25], [z * 1.2, z * 0.25], [z * 1.15, z * 0.42], [-z * 1.15, z * 0.42]]); }); g.globalAlpha = A; }
});

function waHouse(k) { return b0.bake('waHouse' + k, 120, 170, function (q) { var i, j, wd = [70, 54, 82, 60][k], h = [70, 104, 62, 84][k], x0 = 60 - wd / 2, y0 = 166 - h, gr = q.createLinearGradient(0, y0, 0, 166); q.lineJoin = 'round'; gr.addColorStop(0, '#8c2040'); gr.addColorStop(1, '#3c0c20'); function P2(A, c) { q.beginPath(); A.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.lineWidth = 6; q.strokeStyle = '#1c0410'; q.stroke(); q.fillStyle = c; q.fill(); q.lineWidth = 1.8; q.strokeStyle = WA.hot; q.stroke(); } if (k === 2) P2([[88, y0 - 34], [100, y0 - 34], [100, y0], [88, y0]], '#6c1830'); P2([[x0, y0], [x0 + wd, y0], [x0 + wd, 166], [x0, 166]], gr); if (k === 1) P2([[x0 - 6, y0 + 3], [60, y0 - 52], [x0 + wd + 6, y0 + 3]], '#c8304c'); else if (k === 3) P2([[x0 - 7, y0 + 3], [x0 + 6, y0 - 28], [x0 + wd - 6, y0 - 28], [x0 + wd + 7, y0 + 3]], '#a82848'); else P2([[x0 - 8, y0 + 3], [60, y0 - 34], [x0 + wd + 8, y0 + 3]], '#d83c54'); q.strokeStyle = '#5c1028'; q.lineWidth = 2; for (i = 1; i < 4; i++) { q.beginPath(); q.moveTo(60 - i * 9, y0 - 4 - 0 * i); q.lineTo(60 - i * 2, y0 - 24); q.moveTo(60 + i * 9, y0 - 4); q.lineTo(60 + i * 2, y0 - 24); q.stroke(); } var rows = Math.floor((h - 34) / 26) + 1, cols = k === 1 ? 2 : 3; for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) { var wx = x0 + (i + 0.5) * wd / cols - 6, wy = y0 + 10 + j * 26; if (j === rows - 1 && i === 1) { q.fillStyle = '#1c0410'; q.fillRect(wx - 2, 136, 16, 30); q.fillStyle = '#ff9c70'; q.fillRect(wx, 138, 12, 28); continue; } q.fillStyle = '#1c0410'; q.fillRect(wx - 2, wy - 2, 16, 18); q.fillStyle = (i + j + k) % 3 ? '#ffe0a0' : '#ff5c78'; q.fillRect(wx, wy, 12, 14); q.fillStyle = '#1c0410'; q.fillRect(wx + 5, wy, 2, 14); q.fillRect(wx, wy + 6, 12, 2); } }); }

ik('a2wa_town', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, a = 1 - u01((el - p.dur + 0.9) / 0.9), t = V.calmN ? 0 : G.t(V, time), i, j, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#2c0418f4'); gr.addColorStop(0.45, '#8c1838c0'); gr.addColorStop(0.7, '#4c0c24a0'); gr.addColorStop(1, '#1c0410b0'); g.globalAlpha = A * a * u01(el / 0.3); g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = A * a; if (!p.lo) G.glow(g, x, y - 46, 120, WA.r, 0.5); g.imageSmoothingEnabled = true; var gone = u01((el - p.dur + 1.5) / 1.1);
  (p.lo ? [] : [[-34, 0.5, 9, 0.62], [-26, 0.62, 7, 1]]).forEach(function (m, r) { for (i = 0; i < m[2]; i++) { var k = (i * 3 + r * 2) % 4, px = S.x + S.w * (i + (r ? 0.5 : 0)) / (m[2] - (r ? 0 : 1)), u = G.back(u01((el - 0.1 - Math.abs(i - m[2] / 2) * 0.05 - r * 0.15) / 0.35)), fl = V.calmN ? 0 : sin(t * 2 + i * 2) * 1.6, z = m[1]; if (u <= 0) continue; g.save(); g.globalAlpha = A * a * m[3] * (1 - gone); g.translate(px, y + m[0] + fl - gone * 26); g.scale(z * (1 + 0.1 * (1 - u)), z * u); g.drawImage(waHouse(k), -60, -168); g.restore(); if (gone > 0 && gone < 1) for (j = 0; j < 7; j++) { g.globalAlpha = A * (1 - gone); g.fillStyle = j % 2 ? WA.hot : WA.pale; var s2 = 2 + 3 * hs(i, j); g.fillRect(px + (hs(i, j + 3) - 0.5) * 44, y + m[0] - 60 * hs(i, j + 7) - gone * 60, s2, s2); } } }); g.globalAlpha = A * a; y += 7; G.soft(g, x, y, 150, WA.k, 1, 0.6); G.glow(g, x, y, 98, WA.r, 0.45, 0.58); for (i = 0; i < 6; i++) { var C = [], k2 = G.out((el - i * 0.03) / 0.5); for (j = 0; j <= 20; j++) { var v = j / 20 * k2, b = i * 1.047 - v * 2.7 + t * 0.6, r2 = 14 + 74 * v; C.push([x + cos(b) * r2, y + sin(b) * r2 * 0.58]); } bf(g, '#1c0410', C, function (v) { return 4 * sin(PI * (0.1 + 0.9 * v)) + 0.5; }); bf(g, '#a81c3c', C, function (v) { return 2.2 * sin(PI * (0.1 + 0.9 * v)); }); bf(g, WA.hot, C, function (v) { return 0.7 * sin(PI * (0.1 + 0.9 * v)); }); } G.ring(g, x, y, 90, WA.hot, 0.8, { w: 1.8, sq: 0.58 }); if (!p.lo) b0.edge(g, S, A * a); g.globalAlpha = A;
});
ik('a2wa_wisp', 1, function (G, g, p, f, time, V, x, y) {      // 붉은 기운이 실타래처럼 감겨 올라 화면 위에서 왕관처럼 펼쳐진다
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, a = 1 - u01((el - p.dur + 0.8) / 0.8), i, j, H = y - S.top - 10, n = V.lite ? 5 : 11; for (i = 0; i < n; i++) { var k = G.out((el - i * 0.04) / 0.6), C = [], tail = u01((el - 0.9 - i * 0.05) / 1.1); if (!(k > 0) || tail >= 1) continue; for (j = 0; j <= 22; j++) { var v = tail + (k - tail) * j / 22, b = i * 0.571 * 2 + v * 5 + (V.calmN ? 0 : el * 1.6), r = (58 - 40 * sin(PI * min(1, v * 1.15)) + 40 * max(0, v - 0.75) * 4 * 0.6); C.push([x + cos(b) * r, y - 8 - H * v + sin(b) * r * 0.28]); } g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * a * 0.5; bf(g, WA.r, C, function (v) { return 5 * sin(PI * v); }); g.globalAlpha = A * a; bf(g, WA.hot, C, function (v) { return 1.9 * sin(PI * v); }); bf(g, '#ffffff', C, function (v) { return 0.6 * sin(PI * v); }); g.globalCompositeOperation = 'source-over'; G.glow(g, C[22][0], C[22][1], 9, WA.lit, a); } g.globalAlpha = A;
});
two('wanda', function (id, big, B) { reg(id, big, { motion: big ? '땅 조각째 띄워 한 점에 모으기' : '손을 뒤집어 띄웠다 튕겨 내기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.8 : 0.15)).castPose(WA.r).sfx('charge'); c.at(0.1, function () { if (!c.waCut) c.sfx('magic'); });
    c.wa = [c.fx('wa_field', { x: c.o[0], y: c.o[1], go: e, big: big, dur: e + 2.4 }), c.fx('wa_core', { x: c.o[0], y: c.o[1], n: c.lite ? 7 : big ? 14 : 10, go: e, bt: B.slice(0, -1), big: big, dur: e + 0.9 }), bbSay(c, big ? '이제 그만.' : '떠올라.', [WA.ink, W, WA.ink])]; },
  beat: function (c, i, L) { if (!L) { c.sfx('dark').shake(0.12).stop(0.02); bbTap(c, c.o[0], c.o[1], 40, WA.r); c.hits(function (x, y) { c.burst(x, y, [WA.r, WA.lit], 3, { spd: 20, up: 60, grav: -40, life: 0.6, size: 2.2 }); }, 6); return; }
    c.boom('boom').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).light(c.o[0], c.o[1], 56, WA.r, 0.8, 0.5); bbEnd(c, WA.r, big, 'waCut'); c.wa.push(c.fx('a2wa_town', { lo: !big,  x: c.o[0], y: c.o[1], dur: 3.7 }), c.fx('a2wa_wisp', { x: c.o[0], y: c.o[1], dur: 2.8 })); [0.25, 0.45, 0.65].forEach(function (t3) { c.at(t3, function () { if (!c.waCut) { c.sfx('wallUp').shake(0.09); if (K.G) K.G.buzz(c, 14); } }); }); c.hits(function (x, y) { bits(c, x, y, [WA.lit, WA.r, WA.rock], 5); }, 6); if (!big) { c.wa.push(c.fx('b2wa_fin', { x: c.o[0], y: c.o[1], dur: 3.2 })); (c.lite ? [0.8, 1.55] : [0.8, 1.23, 1.66, 2.1]).forEach(function (t2) { c.at(t2, function () { if (c.waCut) return; c.sfx('quakeHit').shake(0.14); if (K.G) K.G.buzz(c, 24); }); }); } },
  cancel: bbCut('wa', 'waCut') }); });



var HL = { ink: '#0c0a14', blk: '#2c2838', e: '#b8a0f8', lit: '#f4f0ff', dust: '#5c5868', gr: '#58e0b0', grl: '#c8ffe8', k: '#06080c' };
var HLD = ['#1c1c28', '#44445c', '#8c8ca8'];
function sword(g, x, y, h, w, l) {      // 끝을 하늘로 세운 검은 칼 한 자루: 가는 날, 가로 날밑, 손잡이와 끝의 구슬까지 다 보인다
  put(g, x, y, 1, 1, l, function () { pk(g, HL.lit, HL.ink, [[-w, -11], [-w * 0.86, -h * 0.84], [0, -h], [w * 0.86, -h * 0.84], [w, -11]], 1.2); poly(g, HL.blk, [[0, -11], [0, -h], [w * 0.86, -h * 0.84], [w, -11]]); bf(g, HL.gr, [[0, -13], [0, -h * 0.8]], 0.6); bf(g, HL.lit, [[0, -10], [0, 0]], 2.3); bf(g, HL.blk, [[0, -10], [0, 0]], 1.5); pk(g, HL.lit, HL.blk, [[-w * 2.7, -13], [0, -11.4], [w * 2.7, -13], [w * 2.5, -9.4], [-w * 2.5, -9.4]], 1.2); dk(g, HL.lit, HL.gr, 0, 0.6, 2, 2, 1.2); });
}
ik('hl_field', 0, function (G, g, p, f, time, V, x, y) {      // 바닥: 발을 구른 자리의 금, 칼보다 먼저 달려가는 검은 안개의 길, 찌를 때마다 길을 타고 흐르는 초록 빛
  var el = f * p.dur, t = G.t(V, time), C = cos(p.a), S = sin(p.a), n = p.len, i, fade = bbFade(el, p.dur, 1.1), A; g.globalAlpha *= u01(el / 0.1) * fade; A = g.globalAlpha;
  var run = G.out(sg(el, p.go - 0.42, p.go - 0.05)) * n * 16, zt = (el - p.z0) / p.ev, near = zt > 0.6 ? Math.abs(zt - Math.round(zt)) * p.ev : el > p.z0 - 0.05 && el < p.z0 + 0.3 ? 0 : 9, pu = 1 - u01(near / 0.35);
  for (i = 0; i < n; i++) { var o = (i + 0.5) * 16; if (o > run + 8) break; G.soft(g, x + C * o, y + 6 + S * o, 30, HL.k, 0.8, 0.62); }
  for (i = 0; i < n; i++) { o = (i + 0.5) * 16; if (o > run + 8) break; G.soft(g, x + C * o, y + 6 + S * o, 19, HL.k, 0.85, 0.6); G.pool(g, x + C * o, y + 4 + S * o, 13 + 6 * pu, HL.gr, 0.28 + 0.5 * pu); }
  if (run > 4) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[HL.gr, 3.4, 0.25], [HL.grl, 1, 0.55]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = A * m[2] * (0.5 + 0.5 * pu); g.beginPath(); g.moveTo(x, y + 8); for (i = 1; i <= n * 2; i++) { var d = i * 8; if (d > run) break; g.lineTo(x + C * d - S * (hs(i, 4) - 0.5) * 7, y + 8 + S * d + C * (hs(i, 4) - 0.5) * 5); } g.stroke(); }); g.restore(); g.globalAlpha = A; }
  if (el > 0.2) G.crack(g, x + p.s * 8, y + 2, 10 + 12 * G.out((el - 0.2) / 0.3), 6, 0.8 * (1 - u01((el - 1.6) / 0.8)), HL.gr);
  if (el > 0.2 && el < 0.6) G.ring(g, x + p.s * 8, y + 7, 6 + 34 * G.out((el - 0.2) / 0.4), HL.gr, 1 - (el - 0.2) / 0.4, { w: 2 });
  G.embers(g, x + C * run * 0.5, y + 8 + S * run * 0.5, Math.abs(C) * run + 20, 30, t * 0.9, 5, HL.gr, G.n(V, 8), 0.8);
  if (el > p.dur - 1.3) { var q = u01((el - (p.dur - 1.3)) / 1.3); g.globalAlpha = A / max(0.01, fade); for (i = 0; i < (V.lite ? 2 : 4); i++) { o = (i + 0.5) / 4 * n * 16; G.dust(g, x + C * o, y + 6 + S * o, q, 60 + i, 0.55 * (1 - q * q), false, HLD); } }      // 숲이 스러지며 재가 날린다
});
ik('hl_wood', 1, function (G, g, p, f, time, V, x, y) {      // 발끝에서 한 자루씩 돋아 달려가는 검은 칼. 곧 옅어졌다가 찌를 때마다 다시 짙어진다
  var el = f * p.dur, k, n = p.n, C = cos(p.a), S = sin(p.a), L = [], g2 = sg(el, p.g2 || 99, (p.g2 || 99) + 0.16), z0 = p.g2 || p.go, zt = (el - z0) / p.ev, near = zt > 0.6 ? Math.abs(zt - Math.round(zt)) * p.ev : 9, pu = 1 - sg(near, 0.08, 0.35), a = max(1 - 0.6 * sg(el, z0 + 0.45, z0 + 0.85), 0.4 + 0.45 * pu) * (1 - sg(f, 0.9, 1)), A = g.globalAlpha;
  for (k = 0; k < p.len * n; k++) { var c = (k + 0.5) / n, u0 = sg(el, p.go - 0.3 + c * 0.045, p.go - 0.14 + c * 0.045), u = X.ease(u0); if (!u) continue; var o = c * 16, sd = (k % 2 ? 1 : -1) * (4 + hs(k, 3) * 5); L.push([x + C * o - S * sd, y + 9 + S * o + C * sd * 0.8, (33 + hs(k, 5) * 12) * u * (1 + g2 * 0.35), 2.5 + hs(k, 7) * 0.8, (hs(k, 9) - 0.5) * 0.44, el - (p.go - 0.3 + c * 0.045), k]); }
  L.sort(function (m, q) { return m[1] - q[1]; });
  L.forEach(function (q) { var h = max(6, q[2]), b = q[5]; g.globalAlpha = A * a; G.glow(g, q[0], q[1] - h * 0.5, h * 0.55, HL.gr, 0.22 + 0.3 * pu, 1.6);
    sword(g, q[0], q[1], h, q[3], q[4]); g.globalAlpha = A;
    if (b < 0.45) { G.debris(g, q[0], q[1], b / 0.45, q[6] + 3, '#6c5c48', { n: 4, r: 12, h: 14, s: 2 }); G.flare(g, q[0] + sin(q[4]) * h, q[1] - cos(q[4]) * h, 9 * (1 - b / 0.45) + 2, HL.grl, 1 - b / 0.45, q[6]); }
    if (pu > 0.05 || g2 > 0 && g2 < 1) G.flare(g, q[0] + sin(q[4]) * h, q[1] - cos(q[4]) * h, 5, HL.gr, max(pu, g2 < 1 ? g2 : 0) * 0.8, 0.78); });
});
ik('b2hl_forest', 0, function (G, g, p, f, time, V, x, y) {      // 끝내기: 화면 가득 칼의 숲이 돋는다. 가운데에서 바깥으로 물결처럼 솟았다가, 잠깐 서 있다, 재가 되어 가라앉는다
  var el = f * p.dur, n = V.lite ? 12 : p.big ? 22 : 18, i, A = g.globalAlpha, L = [], vw = V.W / (V.k || 2);
  G.soft(g, x, y + 8, 120, HL.k, 0.7 * (1 - sg(f, 0.6, 1)), 0.5);
  for (i = 0; i < n; i++) { var dx = (hs(i, 3) - 0.5) * (vw + 20), dy = (hs(i, 5) - 0.5) * 84, d = Math.abs(dx) / (vw * 0.5), u0 = el - d * 0.22 - hs(i, 7) * 0.06, up = G.back(u01(u0 / 0.16)), dn = sg(el, p.dur - 0.5 + hs(i, 9) * 0.2, p.dur); if (u0 <= 0) continue; L.push([x + dx, y + 12 + dy, (52 + hs(i, 11) * 58 + (p.big ? 14 : 0)) * up * (1 - dn), 3 + hs(i, 13) * 2.2, (hs(i, 15) - 0.5) * 0.5 + dx * 0.0016, u0, i]); }
  L.sort(function (m, q) { return m[1] - q[1]; });
  L.forEach(function (q) { var h = q[2]; if (h < 4) return; G.glow(g, q[0], q[1] - h * 0.45, h * 0.5, HL.gr, 0.26, 1.7); g.globalAlpha = A; sword(g, q[0], q[1], h, q[3], q[4]); g.globalAlpha = A; G.pool(g, q[0], q[1] - 4, 12, HL.gr, 0.5);
    if (q[5] < 0.4) { G.debris(g, q[0], q[1], q[5] / 0.4, q[6] + 3, '#6c5c48', { n: 3, r: 14, h: 16, s: 2.4 }); G.flare(g, q[0] + sin(q[4]) * h, q[1] - cos(q[4]) * h, 12 * (1 - q[5] / 0.4) + 2, HL.grl, 1 - q[5] / 0.4, q[6]); } });
  for (i = 0; i < 3; i++) { var r = u01((el - i * 0.1) / 0.7); if (r > 0 && r < 1) G.ring(g, x, y + 8, G.out(r) * (130 + i * 30), i % 2 ? HL.grl : HL.gr, (1 - r) * 0.8, { w: 3.2 - i }); }
  if (el > p.dur - 0.7) { var q2 = (el - (p.dur - 0.7)) / 0.7; for (i = 0; i < (V.lite ? 2 : 5); i++) G.dust(g, x + (i - 2) * 38, y + 8 + (i % 2) * 12, q2, 70 + i, 0.5 * (1 - q2 * q2), false, HLD); }
  G.embers(g, x, y + 10, vw, 60, G.t(V, time), 8, HL.gr, G.n(V, 12), 1 - sg(f, 0.7, 1));
});
ik('hl_throne', 1, function (G, g, p, f, time, V, x, y) {      // 칼을 부채꼴로 등에 두른 높은 옥좌: 곧은 등받이, 팔걸이 둘, 앉는 자리
  var u = X.ease(sg(f, 0, 0.25)), a = 1 - sg(f, 0.84, 1), i, A = g.globalAlpha;
  G.soft(g, x, y + 10, 40, HL.k, 0.8 * a * u, 0.6); G.glow(g, x, y - 26, 58, HL.gr, 0.42 * a * u);
  put(g, x, y + 10, 1, max(0.05, u), 0, function () { g.globalAlpha = A * a; for (i = -3; i <= 3; i++) sword(g, i * 4, -24, 56 - Math.abs(i) * 6, 3, i * 0.26); pk(g, HL.lit, HL.ink, [[-15, 0], [-17, -46], [0, -58], [17, -46], [15, 0]], 1.6); poly(g, HL.blk, [[-11, -6], [-12, -42], [0, -50], [12, -42], [11, -6]]); poly(g, '#3c3850', [[-11, -6], [-12, -42], [0, -50], [0, -6]]); poly(g, HL.gr, [[0, -44], [4, -37], [0, -30], [-4, -37]]); [-1, 1].forEach(function (s) { pk(g, HL.lit, HL.blk, [[s * 14, -22], [s * 25, -22], [s * 25, -16], [s * 22, -16], [s * 22, 3], [s * 15, 3]], 1.5); }); pk(g, HL.lit, HL.blk, [[-17, -13], [17, -13], [19, -6], [-19, -6]], 1.5); pk(g, HL.lit, HL.ink, [[-17, -6], [17, -6], [18, 4], [-18, 4]], 1.5); });
  g.globalAlpha = A; G.flare(g, x, y + 10 - 37 * u, 10 + 3 * sin(f * 30), HL.grl, a * u, f * 4);
});
ik('hl_foot', 1, function (G, g, p, f, time, V, x, y) { var h = 1 - X.ease(sg(f, 0.2, 0.5)), a = min(1, f * 8) * min(1, (1 - f) * 4), A = g.globalAlpha; put(g, x + p.s * 8, y + 7 - h * 13, p.s, 1, -h * 0.4, function () { g.globalAlpha = A * a; pk(g, HL.gr, HL.ink, [[-6, -30], [5, -29], [5, -9], [14, -3], [15, 0], [-4, 0]], 1.6); bf(g, HL.gr, [[-2, -26], [1, -10], [8, -3]], 0.8); }); g.globalAlpha = A; if (f > 0.45) G.hit(g, x + p.s * 10, y + 7, 16, (f - 0.45) / 0.55, HL.gr, 2); });
ik('hl_stab', 1, function (G, g, p, f, time, V, x, y) {      // 찌르는 순간: 맞은 적마다 아래에서 위로 솟는 초록 줄기
  p.pts.forEach(function (q, j) { var X1 = q[0] * 16 + 8, Y1 = q[1] * 16 + 8, u = G.out(f * 2.2); G.streak(g, X1, Y1 + 4, X1 + (hs(j, 2) - 0.5) * 5, Y1 - (p.big ? 40 : 30) * u, 2.4 * (1 - f), HL.gr, 1 - f); G.ring(g, X1, Y1 + 4, 4 + 12 * u, HL.grl, (1 - f) * 0.8, { w: 1.4 }); if (f < 0.5) G.flare(g, X1, Y1 - 8, 9 * (1 - f * 2) + 2, HL.grl, 1 - f * 2, j); });
});

function hlStrip(k) { return b0.bake('hlStrip' + k, 4, 64, function (q) { var gr = q.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#2c50c800'); gr.addColorStop(0.5, k ? '#30c8b0a0' : '#28d878a0'); gr.addColorStop(0.95, '#a8ffc8'); gr.addColorStop(1, '#a8ffc800'); q.fillStyle = gr; q.fillRect(0, 0, 4, 64); }); }
ik('a2hl_veil', 0, function (G, g, p, f, time, V, x, y) {
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha * u01(el / 0.4) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = V.calmN ? 0.4 : G.t(V, time), i, j, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); g.globalAlpha = A; gr.addColorStop(0, '#02060cf8'); gr.addColorStop(0.5, '#08201ce0'); gr.addColorStop(1, '#020c0cd8'); g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); if (!p.lo) for (i = 0; i < 24; i++) star4(g, '#c8ffe8', S.x + S.w * hs(i, 3), S.y + (y - 70 - S.y) * hs(i, 5), 1 + 1.3 * hs(i, 7)); g.save(); g.globalCompositeOperation = 'lighter'; if (!p.lo) for (j = 0; j < 3; j++) { var n = 40, by = S.top + 46 + j * 21; for (i = 0; i < n; i++) { var u = i / n, px = S.x + S.w * u, yy = by + 15 * sin(u * 6 + t * 0.7 + j * 2) + 6 * sin(u * 15 - t), h = (52 + 26 * sin(u * 9 + t * 1.3 + j)) * (1 - j * 0.14), al = 0.5 + 0.5 * sin(u * 21 + t * 2 + j * 3); g.globalAlpha = A * (0.2 + 0.4 * al); g.drawImage(hlStrip(j % 2), px, yy - h, S.w / n + 0.6, h + 5); } } g.restore(); g.globalAlpha = A; y += 7; G.soft(g, x, y, 170, '#010604', 1, 0.6); G.glow(g, x, y, 105, HL.gr, 0.4, 0.58);
  for (i = 0; i < 16; i++) { var b = i * 0.3927 + 0.1, C = [[x + cos(b) * 10, y + sin(b) * 6]], k = G.out(el / 0.3); for (j = 1; j < 7; j++) { var b2 = b + (hs(i, j) - 0.5) * 0.4, r = 10 + j * 15 * (0.8 + 0.4 * hs(i, 9)) * k; C.push([x + cos(b2) * r, y + sin(b2) * r * 0.58]); } bf(g, '#010604', C, function (v) { return 3.4 * (1 - v) + 0.4; }); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * (0.6 + 0.4 * sin(t * 2.4 + i)); bf(g, '#20c070', C, function (v) { return 1.7 * (1 - v) + 0.2; }); bf(g, '#d0ffe0', C, function (v) { return 0.5 * (1 - v); }); g.globalCompositeOperation = 'source-over'; g.globalAlpha = A; } if (!p.lo) b0.edge(g, S, A); g.globalAlpha = 1;
});
ik('a2hl_souls', 1, function (G, g, p, f, time, V, x, y) {      // 땅에서 도깨비불 같은 혼불이 줄줄이 떠올라 오로라로 빨려 든다
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, n = V.lite ? 9 : 30, i, j, a = 1 - u01((el - p.dur + 0.8) / 0.8); for (i = 0; i < n; i++) { var T = 1.9 * hs(i, 2), u = (el - T) / (1.3 + 0.5 * hs(i, 3)); if (u <= 0 || u >= 1) continue; var b = i * 2.4, r = 34 + 58 * hs(i, 4), C = []; for (j = 0; j <= 9; j++) { var v = max(0, u - j * 0.022), H = (y - S.top + 10) * v * (0.5 + 0.5 * v); C.push([x + cos(b) * r * (1 - v * 0.3) + sin(v * 9 + i) * 10 * v, y + 9 + sin(b) * r * 0.58 - H]); } g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * a * sin(PI * u); bf(g, '#20b868', C, function (v) { return 6 * (1 - v); }); bf(g, '#90ffc0', C, function (v) { return 3.2 * (1 - v); }); g.globalCompositeOperation = 'source-over'; G.glow(g, C[0][0], C[0][1], 14, HL.gr, 0.8 * sin(PI * u)); disc(g, '#f0fff4', C[0][0], C[0][1], 2.7, 3.2); disc(g, '#043c20', C[0][0] - 1, C[0][1] - 0.3, 0.6, 0.9); disc(g, '#043c20', C[0][0] + 1, C[0][1] - 0.3, 0.6, 0.9); } g.globalAlpha = A;
});
two('hela', function (id, big, B) { var Z = DS.SKILLS[DS.wiUlt(id, big)].zone.dur; reg(id, big, { motion: big ? '칼 숲 끝에 검은 옥좌 세우기' : '발을 굴러 칼 숲 돋우기',
  cast: function (c) { con(c); var e = B[B.length - 1], len = big ? 7 : 6, ex = c.o[0] + cos(c.a0) * (len + 0.4), ey = c.o[1] + sin(c.a0) * (len + 0.4); c.dim(e + (big ? 1 : 0.15)).castPose(HL.gr).sfx('curse'); c.at(0.22, function () { if (c.hlCut) return; c.sfx('wallUp').shake(0.14); if (K.G) K.G.buzz(c, 30); });
    c.hl = [c.fx('hl_field', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, len: len, ev: big ? 1.9 : 1.8, go: B[0], z0: e, dur: e + Z + 1.2 }), c.fx('hl_foot', { x: c.o[0], y: c.o[1], s: c.s0, dur: 0.6 }), c.fx('hl_wood', { x: c.o[0], y: c.o[1], a: c.a0, len: len, n: 1, ev: big ? 1.9 : 1.8, go: B[0], g2: big ? B[1] : 0, dur: e + Z + 0.2 }), bbSay(c, big ? '내 자리다.' : '돋아나라.', [HL.ink, W, HL.ink])];
    if (big) c.at(B[1] - 0.45, function () { if (c.hlCut) return; c.sfx('wallUp'); c.hl.push(c.fx('hl_throne', { x: c.o[0] + cos(c.a0) * 7.4, y: c.o[1] + sin(c.a0) * 7.4, dur: 2.4 })); });
    else c.at(B[0] + 0.3, function () { if (c.hlCut) return; c.hl.push(c.fx('b2hl_forest', { x: c.o[0] + cos(c.a0) * 3.4, y: c.o[1] + sin(c.a0) * 3.4, dur: 1.5 }), c.fx('a2hl_veil', { lo: !big,  x: c.o[0] + cos(c.a0) * 3.4, y: c.o[1] + sin(c.a0) * 3.4, dur: 3.7 }), c.fx('a2hl_souls', { x: c.o[0] + cos(c.a0) * 3.4, y: c.o[1] + sin(c.a0) * 3.4, dur: 4 })); c.boom('slam').shake(0.34).stop(0.06).light(ex, ey, 50, HL.gr, 0.8, 0.5); bbEnd(c, HL.gr, false, 'hlCut'); }); },
  beat: function (c, i, L) { var P = []; c.hits(function (x, y) { P.push([x, y]); bits(c, x, y, [HL.dust, HL.gr], 3); }, 9); c.hl.push(c.fx('hl_stab', { x: c.ux, y: c.uy, pts: P, big: L && big, dur: 0.3 })); c.boom(L ? 'slam' : 'slash').shake(L ? 0.32 : 0.24).stop(0.05); bbTap(c, c.cx, c.cy, 42, HL.gr);
    if (L && big) { var tx = c.o[0] + cos(c.a0) * 7.4, ty = c.o[1] + sin(c.a0) * 7.4; c.hl.push(c.fx('b2hl_forest', { x: c.o[0] + cos(c.a0) * 3.4, y: c.o[1] + sin(c.a0) * 3.4, big: 1, dur: 1.7 }), c.fx('a2hl_veil', { lo: !big,  x: c.o[0] + cos(c.a0) * 3.4, y: c.o[1] + sin(c.a0) * 3.4, dur: 3.7 }), c.fx('a2hl_souls', { x: c.o[0] + cos(c.a0) * 3.4, y: c.o[1] + sin(c.a0) * 3.4, dur: 4 })); c.light(tx, ty, 56, HL.gr, 0.8, 0.5); bbEnd(c, HL.gr, true, 'hlCut'); } },
  zoneTick: function (c) { var P = []; c.sfx('slash'); c.hits(function (x, y) { P.push([x, y]); bits(c, x, y, [HL.lit, HL.gr], 3); }, 9); if (P.length) c.fx('hl_stab', { x: c.ux, y: c.uy, pts: P, dur: 0.28 }); },
  cancel: bbCut('hl', 'hlCut') }); });



var CW = { ink: '#28140c', fur: '#a86c38', lit: '#d8a060', dark: '#6c4020', dust: '#d8c8a0', foe: '#3c2c5c', foeL: '#a088d0', k: '#20140c', pale: '#fff0d0', hot: '#ffc870' };
function furarm(g, l) {      // 털북숭이 팔뚝 하나: 그늘 · 갈색 · 밝은 등 세 겹, 팔을 따라 손 쪽으로 흐르는 짧은 털 결, 가장자리의 털 뭉치, 움켜쥔 손
  var i, P = [[-9, 0], [l * 0.45, -2], [l, 0]], w = function (v) { return 9 - v * 3.2; }, up = function (d) { return P.map(function (q) { return [q[0], q[1] + d]; }); };
  for (i = 0; i < 8; i++) { var X1 = -6 + i * (l + 4) / 8, h = 8.2 - i * 0.4; [-1, 1].forEach(function (s) { pk(g, CW.ink, s > 0 ? CW.dark : CW.fur, [[X1 - 3, s * h * 0.6], [X1 + 3.4, s * h * 0.6], [X1 + 5.5, s * (h + 3.6)]], 1.1); }); }
  bf(g, CW.ink, P, function (v) { return w(v) + 1.2; }); bf(g, CW.dark, P, w); bf(g, CW.fur, up(-1.4), function (v) { return w(v) * 0.78; }); bf(g, CW.lit, up(-3.6), function (v) { return w(v) * 0.36; }); bf(g, '#f0c890', up(-5), function (v) { return w(v) * 0.1; });
  for (i = 0; i < 14; i++) { var fx2 = -6 + hs(i, 3) * (l + 2), fy = (hs(i, 5) - 0.5) * 11, c1 = fy < -1.5 ? '#f0c890' : fy > 2.5 ? '#4c2c14' : CW.dark; bf(g, c1, [[fx2, fy], [fx2 + 4.4, fy + 0.9]], 0.45); }
  dk(g, CW.ink, CW.dark, l + 3, 0, 6.2, 6.6, 1.8); disc(g, CW.fur, l + 2.4, -1.4, 4.6, 4.4); disc(g, CW.lit, l + 1.2, -3, 2, 1.5); for (i = -1; i <= 1; i++) { bf(g, CW.ink, [[l + 5, i * 3.4], [l + 9.4, i * 3]], 1.9); bf(g, CW.fur, [[l + 5, i * 3.4], [l + 9, i * 3]], 1.1); }
}
function cwFoe(g) {      // 잡힌 것: 이름 없는 적의 그림자. 두건 쓴 검은 몸에 놀란 두 눈만 빛난다 (발목이 손 쪽)
  var K2 = '#120c20', C = '#2c2048';
  [[-2.6, 0], [2.6, 0]].forEach(function (q) { bf(g, K2, [[0, q[0]], [11, q[0] * 1.2]], 1.9); });
  pts(g, [[9, -7], [24, -9], [31, -6], [31, 6], [24, 9], [9, 7]]); g.fillStyle = K2; g.fill(); poly(g, C, [[11, -5], [24, -7], [29, -4.6], [29, -1], [11, -1]]);
  pts(g, [[27, -7.5], [38, -5], [46, 0], [38, 5], [27, 7.5]]); g.fillStyle = K2; g.fill(); poly(g, C, [[29, -5.4], [37, -3.6], [42, -0.6], [29, -1]]);      // 뾰족한 두건
  [[22, -8, 31, -17], [22, 8, 32, 16]].forEach(function (q) { bf(g, K2, [[q[0], q[1]], [q[2], q[3]]], 1.7); });      // 허우적대는 두 팔
  disc(g, '#ffe070', 35, -2.4, 1.5, 1.8); disc(g, '#ffe070', 35, 2.4, 1.5, 1.8); disc(g, W, 35.4, -2.8, 0.6); disc(g, W, 35.4, 2, 0.6);
}
ik('cw_field', 0, function (G, g, p, f, time, V, x, y) {      // 바닥: 울음에 눕는 둘레, 돌 때마다 이는 먼지 고리, 던진 뒤 꺼진 땅과 오래 남는 흙먼지
  var el = f * p.dur, t = G.t(V, time), b = el - p.go, gy = y + 4, i, z, A; g.globalAlpha *= u01(el / 0.12); A = g.globalAlpha;
  if (b < 0.3) { var k = G.out(el / 0.4), da = b < 0 ? 1 : 1 - b / 0.3;
    G.soft(g, x, gy, 76 * k, CW.k, 0.7 * da, 0.6); G.soft(g, x, gy, 54 * k, CW.k, 0.6 * da, 0.6); G.ring(g, x, gy, 44 * k, CW.hot, 0.5 * da * (1 - 0.5 * k), { w: 1.6 });
    (p.bt || []).forEach(function (bt, j) { var q = (el - bt) / 0.45; if (q > 0 && q < 1) { G.ring(g, x, gy, 14 + G.out(q) * 40, CW.pale, (1 - q) * 0.8, { w: 2.4 }); G.puff(g, x, gy, q, 3 + j, CW.dust, 0.45, { n: 7, r: 46, s: 8, flat: 1 }); } });
    if (el > 0.3) for (i = 0; i < G.n(V, 8); i++) { z = i * 0.785 + t * 5; G.soft(g, x + cos(z) * 42, gy + sin(z) * 19, 7, CW.dust, 0.35 * da, 0.6); } }
  if (b >= 0) { var fade = bbFade(el, p.dur, 1.2), q2 = u01(b / (p.dur - p.go));
    bbScar(G, g, x, y, p.big ? 42 : 34, 12, 0.85 * fade, null, CW.k);
    if (b < 0.5) G.ring(g, x, gy, 16 + G.out(b / 0.5) * (p.big ? 88 : 66), CW.pale, 1 - b / 0.5, { w: 3.4 });
  }
});
ik('cw_spin', 1, function (G, g, p, f, time, V, x, y) {      // 털북숭이 팔이 적의 발목을 잡고 크게 돌린다. 굵은 바람 자국이 남는다. 각성은 두 손에 하나씩, 회오리가 선다. 놓으면 화면 위로 날아간다
  var el = f * p.dur, T = p.ts, u = max(0, el - p.t0), sp = 6.283 / (T[1] - T[0]), th = V.calmN ? 0.6 : u * sp * (0.4 + 0.6 * sg(el, p.t0, T[0])), end = T[T.length - 1], fl = u01((el - end) / 0.5), a = min(1, f * 9), n = p.big ? 2 : 1, k, i, j, A = g.globalAlpha, on = min(1, u * 3), top = V.cam.y;
  if (p.big && on > 0) { var ta = on * (1 - sg(fl, 0.2, 0.9));      // 회오리: 위로 갈수록 넓어지는 바람 고리 (기둥은 그리지 않는다)
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (j = 0; j < (V.lite ? 4 : 7); j++) { var hy = y - 20 - j * 22 - ((V.calmN ? 0 : el * 40) % 22), hr = 26 + j * 5; for (k = 0; k < 2; k++) { g.strokeStyle = k ? W : CW.pale; g.lineWidth = k ? 0.8 : 3; g.globalAlpha = A * ta * (k ? 0.6 : 0.3) * (1 - j / 8); g.beginPath(); g.ellipse(x, hy, hr, hr * 0.3, 0, th * 1.4 + j * 1.9, th * 1.4 + j * 1.9 + 2.4); g.stroke(); } } g.restore(); g.globalAlpha = A; }
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';      // 바람 자국: 굵고 길게, 꼬리로 갈수록 가늘게
  for (i = 0; i < n; i++) for (j = 0; j < 6; j++) for (k = 0; k < 3; k++) { var a1 = th + i * PI - 0.12 - j * 0.5, tp = 1 - j / 6; g.globalAlpha = A * a * [0.2, 0.55, 0.85][k] * on * (1 - fl) * tp; g.strokeStyle = [CW.hot, CW.pale, W][k]; g.lineWidth = [17, 7, 1.8][k] * tp; g.beginPath(); g.ellipse(x, y - 14, 52, 23, 0, a1 - 0.54, a1); g.stroke(); }
  g.restore(); g.globalAlpha = A;
  for (i = 0; i < n; i++) { var b = th + i * PI, X1 = cos(b), Y1 = sin(b) * 0.44, l = 22 * (0.7 + 0.3 * Math.abs(X1));
    if (!fl) { U.frame(g, x, y - 16, Math.atan2(Y1, X1), function () { g.globalAlpha = A * a; furarm(g, l); g.translate(l + 9, 0); g.globalAlpha = A * a * 0.28; g.save(); g.rotate(-0.22); cwFoe(g); g.restore(); g.globalAlpha = A * a; cwFoe(g); }); g.globalAlpha = A; if (on > 0) G.flare(g, x + X1 * 64, y - 16 + Y1 * 64, 8, CW.pale, 0.7 * on, b); }
    else { var ld = p.s * (i ? -1 : 1), lx = x + ld * 70, fx2 = x + X1 * 40 + (lx - x - X1 * 40) * fl, fy = y - 16 + Y1 * 40 * (1 - fl) + 20 * fl - (y - top + 90) * sin(PI * fl), fb = max(0, fl - 0.12), bx = x + X1 * 40 + (lx - x - X1 * 40) * fb, by = y - 16 + Y1 * 40 * (1 - fb) + 20 * fb - (y - top + 90) * sin(PI * fb);      // 놓는 순간: 화면 위로 날아갔다가 앞쪽에 떨어진다
      G.streak(g, bx, by, fx2, fy, 5, CW.pale, 0.7); g.save(); g.translate(fx2, fy); g.rotate(fl * 14); g.translate(-22, 0); g.globalAlpha = A; cwFoe(g); g.restore(); G.shadow(g, lx, y + 2, 5 + 9 * fl, 0.4 * fl);
      if (fl < 0.3) U.frame(g, x, y - 16, Math.atan2(Y1, X1), function () { g.globalAlpha = A * (1 - fl / 0.3); furarm(g, l); }); g.globalAlpha = A; } }
});
ik('cw_dirt', 1, function (G, g, p, f, time, V, x, y) {      // 던진 것이 떨어진 자리: 흙기둥이 솟았다 무너지고 돌이 튄다
  var el = f * p.dur, up = G.out(el / 0.18), dn = u01((el - 0.35) / 0.6), H = (p.big ? 124 : 104) * up * (1 - dn * 0.7), a = 1 - sg(f, 0.6, 1), i, A = g.globalAlpha;
  bbScar(G, g, x, y, 24, 14, 0.8 * a, null, CW.k); for (i = 0; i < 3; i++) { var rv = u01((el - i * 0.1) / 0.7); if (rv > 0 && rv < 1) G.ring(g, x, y + 4, 10 + G.out(rv) * (150 + i * 24), i % 2 ? CW.pale : CW.hot, (1 - rv) * 0.8, { w: 3.4 - i }); }      // 땅울림이 화면 끝까지
  if (el < 0.7) G.lines(g, x, y + 2, 18, 40 + 40 * G.out(el / 0.5), 9, 6, CW.pale, 0.5 * (1 - el / 0.7), 0.5);
  for (var cr = 0; cr < 2; cr++) { var cw2 = cr ? 21 : 29, ch = H * (cr ? 0.24 : 0.36), Q = [], nn = 9; for (i = 0; i <= nn * 2; i++) { var v = i / (nn * 2), tip = i % 2, env2 = 0.35 + 0.65 * sin(PI * v), lean = (v - 0.5) * 2; Q.push([x + lean * cw2 * (tip ? 1.35 : 0.9), y + (cr ? 7 : 4) - (tip ? ch * env2 * (0.35 + 0.95 * hs(i, cr + 3)) : ch * env2 * 0.34)]); } Q.push([x + cw2 * 0.6, y + 11], [x - cw2 * 0.6, y + 11]); g.globalAlpha = A * a * (1 - dn); pk(g, '#1c0e08', cr ? '#a8804c' : '#6c4828', Q, 2.4); }      // 삐죽삐죽 튀어 오른 흙 왕관
  for (i = 0; i < (V.lite ? 6 : 16); i++) { var fq = u01(el / (0.75 + 0.4 * hs(i, 7))), fb = (hs(i, 8) - 0.5) * 2; if (fq >= 1) continue; put(g, x + fb * 62 * fq, y - 4 * 92 * (0.4 + 0.6 * hs(i, 9)) * fq * (1 - fq) + 8 * fq, 1, 1, fq * 9 + i, function () { g.globalAlpha = A * (1 - fq * fq * fq); var z = 2.4 + 3.4 * hs(i, 11); pk(g, '#1c0e08', i % 3 ? '#8c6038' : '#c8a060', [[-z, -z * 0.5], [z * 0.3, -z * 0.9], [z, 0.1 * z], [z * 0.2, z * 0.8], [-z * 0.8, z * 0.6]], 1.6); }); }
  g.globalAlpha = A; G.debris(g, x, y + 2, u01(el / 0.8), 21, '#8c7458', { n: G.n(V, 10), r: 46, h: 44, s: 3.2, dark: '#4c3c2c' });
});
ik('cw_roar', 1, function (G, g, p, f, time, V, x, y) {      // 울음이 털 결처럼 물결쳐 나가고 풀이 눕는다
  var i, j, A = g.globalAlpha; for (i = 0; i < 4; i++) { var u = sg(f, i * 0.12, i * 0.12 + 0.6); if (!u || u >= 1) continue; var R = 14 + u * 56, P = []; for (j = 0; j <= 36; j++) { var b = j / 36 * PI * 2, r = R * (1 + (j % 2 ? 0.07 : -0.05)); P.push([x + cos(b) * r, y - 6 + sin(b) * r * 0.6]); } g.globalAlpha = A * (1 - u); bf(g, CW.ink, P, 2.6 * (1 - u) + 0.5); bf(g, i % 2 ? CW.lit : CW.pale, P, 1.7 * (1 - u) + 0.3); g.globalAlpha = A; G.ring(g, x, y - 6, R, CW.hot, (1 - u) * 0.5, { w: 3, sq: 0.6, core: false }); }
  if (f < 0.6) G.lines(g, x, y - 12, 12, 24 + 30 * G.out(f / 0.6), 10, 5, CW.pale, 0.6 * (1 - f / 0.6), 0.7);
});
ik('cw_hits', 1, function (G, g, p, f, time, V, x, y) {      // 휩쓸린 적마다 한 번에 그린다: 번쩍, 튀는 불티. 끝내기에는 쓰는 이의 발밑이 꺼지며 돌이 튄다
  p.pts.forEach(function (q, j) { var X1 = q[0] * 16 + 8, Y1 = q[1] * 16 + 2; bbPop(G, g, X1, Y1, p.fin ? 20 : 15, f, CW.hot, j + p.sdn); if (j < 5) G.sparks(g, X1, Y1, f, j + 2, CW.pale, { n: 4, r: 18, len: 4 }); });
  if (p.fin) { var el = f * p.dur; bbPop(G, g, x, y + 2, p.big ? 56 : 44, u01(el / 0.55), CW.hot, 0.3); G.lines(g, x, y, 20, 36 + 40 * G.out(el / 0.5), 10, 9, CW.pale, 0.5 * (1 - u01(el / 0.5)), 0.6); G.debris(g, x, y + 4, f, 8, '#8c7458', { n: G.n(V, p.big ? 12 : 8), r: 58, h: 34, s: 3.4, dark: '#4c3c2c' }); G.sparks(g, x, y, f, 17, CW.pale, { n: G.n(V, 14), r: 64, len: 8, up: 0.5 }); }
});

function cwLog() { return b0.bake('cwLog', 420, 130, function (q) { var i, gr = q.createLinearGradient(0, 6, 0, 124); gr.addColorStop(0, '#b88450'); gr.addColorStop(0.25, '#8c5c34'); gr.addColorStop(0.7, '#5c3820'); gr.addColorStop(1, '#341c10'); q.lineJoin = 'round'; q.beginPath(); q.moveTo(20, 10); q.lineTo(372, 6); q.lineTo(372, 124); q.lineTo(20, 120); q.quadraticCurveTo(4, 66, 20, 10); q.lineWidth = 6; q.strokeStyle = '#1c0e08'; q.stroke(); q.fillStyle = gr; q.fill(); q.save(); q.clip(); for (i = 0; i < 70; i++) { var y = 8 + 114 * hs(i, 3), x = -20 + 380 * hs(i, 5), l = 30 + 70 * hs(i, 7); q.strokeStyle = i % 3 ? '#341c10' : '#c89860'; q.globalAlpha = 0.6; q.lineWidth = 1.5 + 2.6 * hs(i, 9); q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + l / 2, y + 5 * (hs(i, 11) - 0.5), x + l, y + 2); q.stroke(); } q.globalAlpha = 1; for (i = 0; i < 12; i++) { q.fillStyle = i % 2 ? '#5c9c40' : '#8cc858'; q.globalAlpha = 0.75; q.beginPath(); q.ellipse(30 + 330 * hs(i, 13), 10 + 10 * hs(i, 15), 15 + 9 * hs(i, 17), 5, 0, 0, PI * 2); q.fill(); } q.globalAlpha = 1; q.restore(); gr = q.createRadialGradient(364, 52, 4, 372, 65, 62); gr.addColorStop(0, '#ffe8b8'); gr.addColorStop(0.7, '#e0b070'); gr.addColorStop(1, '#a87440'); q.beginPath(); q.ellipse(372, 65, 32, 59, 0, 0, PI * 2); q.stroke(); q.fillStyle = gr; q.fill(); q.strokeStyle = '#8c5c30'; q.lineWidth = 2; for (i = 1; i < 6; i++) { q.beginPath(); q.ellipse(372 - i * 0.4, 65 - i, 32 * i / 6.4, 59 * i / 6.4, 0, 0, PI * 2); q.stroke(); } q.lineWidth = 1.6; q.beginPath(); q.moveTo(372, 62); q.lineTo(396, 90); q.moveTo(370, 62); q.lineTo(354, 22); q.stroke(); [70, 300].forEach(function (x2) { q.fillStyle = '#1c0e08'; q.fillRect(x2 - 3, 2, 26, 126); for (i = 0; i < 3; i++) { q.fillStyle = '#d8b880'; q.fillRect(x2 + i * 7, 4, 5.4, 122); q.fillStyle = '#8c6c40'; for (var j = 0; j < 12; j++) q.fillRect(x2 + i * 7, 8 + j * 10, 5.4, 2); } }); }); }

ik('a2cw_logs', 1, function (G, g, p, f, time, V, x, y) {
  var im = cwLog(); if (!im) return; var el = f * p.dur, T = p.hit, S = b0.scr(V), A = g.globalAlpha, af = el - T, i, th = af < 0 ? 1.15 * (1 - Math.pow(u01(el / T), 1.7)) : 0.55 * sin(PI * u01(af / 1.1) * 0.5) + 0.35 * u01((af - 0.9) / 0.5), a = 1 - u01((af - 0.9) / 0.5), rope = y - S.y + 70, z = p.big ? 0.43 : 0.38, t = V.calmN ? 0.4 : el; g.imageSmoothingEnabled = true;
  [-1, 1].forEach(function (s) { var px = x + s * (412 * z * 0.5), sw = s * th, ex = px + sin(sw) * rope, ey = y - 8 - rope + cos(sw) * rope, j; for (i = (af < 0 ? 3 : 0); i >= 0; i--) { var sw2 = s * (th + i * 0.09), qx = px + sin(sw2) * rope, qy = y - 8 - rope + cos(sw2) * rope; if (i) { g.save(); g.globalAlpha = A * a * 0.14; } else { g.save(); g.globalAlpha = A * a; G.shadow(g, qx, y + 6, 70, 0.4); [-1, 1].forEach(function (k) { var rx = qx + k * 115 * z; bf(g, '#1c0e08', [[px + k * 115 * z, y - 8 - rope], [rx, qy]], 2); bf(g, '#d8b880', [[px + k * 115 * z, y - 8 - rope], [rx, qy]], 1.1); }); } g.translate(qx, qy); g.rotate(-sw2 * 0.28); g.scale(-s * z, z); g.drawImage(im, -206, -65); g.restore(); } });
  if (af >= 0) { var b = u01(af / 0.7); if (b < 1) { G.ring(g, x, y - 8, 10 + 190 * G.out(b), CW.pale, 1 - b, { w: 5 * (1 - b) + 1, sq: 0.8 }); G.ring(g, x, y + 4, 12 + 150 * G.out(b), CW.hot, (1 - b) * 0.8, { w: 3, sq: 0.55 }); if (b < 0.3) { G.glow(g, x, y - 10, 56, W, (1 - b / 0.3) * 0.7); G.flare(g, x, y - 10, 96 * (1 - b / 0.3), CW.pale, 1 - b / 0.3, 0.2); } G.lines(g, x, y - 10, 26, 60 + 90 * b, 16, 4, CW.pale, 1 - b, 0.9); }
    for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = u01(af / (0.9 + 0.5 * hs(i, 3))), c = hs(i, 4) * PI * 2, d = (40 + 110 * hs(i, 5)) * G.out(q); if (q >= 1) continue; put(g, x + cos(c) * d, y - 10 + sin(c) * d * 0.5 - 66 * 4 * q * (1 - q) * hs(i, 6) + 20 * q, 1, 1, q * 13 + i, function () { g.globalAlpha = A * (1 - q * q); pk(g, '#1c0e08', i % 2 ? '#8c5c34' : '#e0b070', [[-6, -1.8], [5, -2.6], [7, 1.2], [-5, 2.4]], 1.8); }); } g.globalAlpha = A; }
});
ik('a2cw_leaf', 1, function (G, g, p, f, time, V, x, y) {      // 쏟아지는 나뭇잎: 팔랑이며 내려와 땅에 깔린다
  var el = f * p.dur, S = b0.scr(V), A = g.globalAlpha, n = V.lite ? 10 : 23, i, a = 1 - u01((el - p.dur + 0.9) / 0.9), t = V.calmN ? el : el; for (i = 0; i < n; i++) { var T = 1.1 * hs(i, 2), u = u01((t - T) / (1.3 + 0.9 * hs(i, 3))), px = x + (i % 2 ? 1 : -1) * (46 + 62 * hs(i, 4)) + sin(u * 8 + i) * 14 * (1 - u), y1 = y + 8 + (hs(i, 5) - 0.5) * 96, py = S.top - 20 + (y1 - S.top + 20) * u, z = 1 + 0.6 * hs(i, 6), C = [['#7cc048', '#c8f080'], ['#e8a838', '#ffe080'], ['#4c9440', '#90d868'], ['#d86c30', '#ffb070']][i % 4]; if (u <= 0) continue; put(g, px, py, z, z * (u < 1 ? 0.35 + 0.65 * Math.abs(cos(u * 12 + i)) : 0.55), u < 1 ? u * 7 + i : i, function () { g.globalAlpha = A * a; pts(g, [[-6, 0], [-2, -3.4], [3, -2.8], [7, 0], [3, 2.8], [-2, 3.4]]); g.lineJoin = 'round'; g.lineWidth = 1.8; g.strokeStyle = '#2c1c0c'; g.stroke(); g.fillStyle = C[0]; g.fill(); bf(g, C[1], [[-5, 0], [6, 0]], 0.5); }); } g.globalAlpha = A;
});
ik('a2cw_pit', 0, function (G, g, p, f, time, V, x, y) {      // 남는 자리: 둥글게 꺼진 흙과 드러난 뿌리, 흩어진 나뭇조각
  var el = f * p.dur, a = bbFade(el, p.dur, 1.5), A = g.globalAlpha * a, R = p.R * G.out(el / 0.2), i; y += 6; g.globalAlpha = A; G.soft(g, x, y, R * 2, CW.k, 1, 0.6); G.soft(g, x, y, R * 1.6, CW.k, 1, 0.6); [[1, '#5c4028'], [0.84, '#44301c'], [0.62, '#302012']].forEach(function (m, k) { g.fillStyle = m[1]; g.beginPath(); for (i = 0; i <= 30; i++) { var b = i / 30 * PI * 2, r = R * m[0] * (0.9 + 0.16 * hs(i % 30, k + 2)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + k * 1.6 + sin(b) * r * 0.57); } g.fill(); }); for (i = 0; i < 13; i++) { var c = i * 0.483 + 0.2, r0 = R * (0.2 + 0.2 * hs(i, 3)), r1 = R * (0.85 + 0.35 * hs(i, 5)), Q = [], j; for (j = 0; j <= 7; j++) { var v = j / 7, r2 = r0 + (r1 - r0) * v, w = c + 0.28 * sin(v * 5 + i); Q.push([x + cos(w) * r2, y + sin(w) * r2 * 0.57]); } bf(g, '#180e06', Q, function (v2) { return 3.4 * (1 - v2) + 0.5; }); bf(g, '#a87c4c', Q.map(function (q) { return [q[0], q[1] - 1]; }), function (v2) { return 1.7 * (1 - v2) + 0.2; }); } for (i = 0; i < 12; i++) { var d = i * 2.4, e = R * (0.3 + 0.7 * hs(i, 9)); put(g, x + cos(d) * e, y + sin(d) * e * 0.57, 1, 0.6, i * 1.9, function () { g.globalAlpha = A; pk(g, '#1c0e08', i % 2 ? '#c89860' : '#8c5c34', [[-8, -1.6], [7, -2.4], [8, 1.4], [-7, 2.2]], 1.5); }); } g.globalAlpha = A; G.ring(g, x, y, R * 0.9, CW.hot, (1 - u01(el / 1.2)) * 0.8, { w: 2, sq: 0.57 });
});
two('chewie', function (id, big, B) { reg(id, big, { motion: big ? '둘을 잡고 회오리치기' : '발목을 잡고 붕붕 돌리기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.7 : 0.15)).castPose(CW.lit).sfx('shout').shake(0.14);
    c.cw = [c.fx('cw_field', { x: c.o[0], y: c.o[1], go: e, bt: B.slice(0, -1), big: big, dur: e + 2.5 }), c.fx('cw_roar', { x: c.o[0], y: c.o[1], dur: 0.6 }), c.fx('cw_spin', { x: c.o[0], y: c.o[1], t0: 0.3, ts: B, big: big, s: c.s0, dur: e + 0.5 }), bbSay(c, big ? '우어어어!' : '우어!', [CW.ink, CW.pale, CW.ink], 0.8)];
    c.at(e - 0.45, function () { if (c.cwCut) return; c.sfx('swoosh'); c.cw.push(c.fx('a2cw_logs', { x: c.o[0], y: c.o[1], big: big, hit: 0.45, dur: 1.9 })); });
    if (big) c.at(e - 0.55, function () { if (c.cwCut) return; c.sfx('shout'); c.cw.push(c.fx('cw_roar', { x: c.o[0], y: c.o[1], dur: 0.6 })); }); },
  beat: function (c, i, L) { var P = []; c.hits(function (x, y) { P.push([x, y]); bits(c, x, y, [CW.dust, CW.lit], 4, { spd: 90, up: 70, grav: 190, life: 0.5, size: 2.4 }); }, 8);
    c.cw.push(c.fx('cw_hits', { x: c.ux, y: c.uy, pts: P, fin: L, big: big, sdn: i, dur: L ? 0.7 : 0.32 })); c.sfx('whirl').shake(L ? (big ? 0.42 : 0.3) : 0.16).stop(L ? 0.07 : 0.02); bbTap(c, c.ux, c.uy, 40, CW.hot);
    if (L) { c.cw.push(c.fx('a2cw_pit', { x: c.o[0], y: c.o[1], R: big ? 88 : 76, dur: 4.5 })); c.cw.push(c.fx('a2cw_leaf', { x: c.o[0], y: c.o[1], dur: 4 })); c.sfx('hf_wood'); c.boom('slam'); bbEnd(c, CW.hot, big, 'cwCut'); c.at(0.48, function () { if (c.cwCut) return; [1, -1].slice(0, big ? 2 : 1).forEach(function (d) { c.cw.push(c.fx('cw_dirt', { x: c.o[0] + c.s0 * d * 4.375, y: c.o[1], big: big, dur: 1.6 })); c.light(c.o[0] + c.s0 * d * 4.375, c.o[1], 40, CW.hot, 0.6, 0.3); }); c.boom('slam').shake(0.3).stop(0.04); if (K.G) K.G.buzz(c, [60, 30, 90]); }); } },
  cancel: bbCut('cw', 'cwCut') }); });
})();

;document.getElementById('firstLight').parts++;
