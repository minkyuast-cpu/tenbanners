


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function hero(id, spec) { K.hero(id, spec); var w = DS.WI && DS.WI[id]; if (w && w.sk) { w.sk.name = spec.base.name; if (w.sk.aw) w.sk.aw.name = spec.aw.name; } return spec; }      // 새 이름을 위인 표에도
function D(m, b, o) { var e = { t: 'dmg', m: m }; if (b) e.b = b; if (o) for (var k in o) e[k] = o[k]; return e; }
function nD(n, m, b0, o) { var a = []; for (var i = 0; i < n; i++) a.push(D(m, b0 + i, o)); return a; }
var MG = { type: 'magic' }, MX = { type: 'magic', stat: 'mix' }, MA = { type: 'magic', stat: 'atk' };


K.pet('jg_bird', { size: 1.5, name: '불새', base: 'm_griffin', sprite: 'sk2_jg_bird', hp: 0.8, on: ['burn', 3, 1], c: ['#ff8a2a', '#5a1a08', '#ffe07a'] });
K.pet('fr_circle', { name: '마법진', base: 'm2_ballista', sprite: 'sk2_fr_circle', rise: 'fr_rise', still: 1, hp: 0.5, over: { rng: [1, 4], dtype: 'magic' }, c: ['#f4f8ff', '#5a6a9a', '#bfe0ff'] });
K.pet('au_armor', { name: '빈 갑옷 병사', base: 'm_sword', sprite: 'sk2_au_armor', hp: 0.9, c: ['#c8ccd4', '#3a3a44', '#c8303a'] });



hero('jeangrey', { arch: 'beast', c: ['#ff8a2a', '#5a1a08', '#ffe07a'],
  base: { name: '마음의 손', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', beats: [0.3, 1.0],
    eff: [D(0.4, 0, MX), { t: 'wHold', dur: 1.0 }, D(2.2, 1, MX), { t: 'gauge', v: -40, b: 1 }, { t: 'wPet', pet: 'jg_bird', n: 1, dur: 6, at: 'tgt', k: 0.45, ka: 0.44, kh: 0.7, kd: 0.9, b: 1 }],
    desc: '손을 들자 6칸 안의 적 하나가 보이지 않는 손에 1초 떠오른다. 하늘에서 불새가 내려 덮쳐 마법 모두 260%, 게이지 −40. 불새는 6초 남아 둘레를 날며 쪼고 불을 붙인다.' },
  aw: { name: '불새의 날개', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', beats: [0.3, 1.0],
    eff: [D(0.5, 0, MX), { t: 'wHold', dur: 1.2 }, D(2.5, 1, MX), { t: 'gauge', v: -50, b: 1 }, { t: 'chain', n: 2, r: 2, m: 0.6, type: 'magic', stat: 'mix', b: 1 }, { t: 'wPet', pet: 'jg_bird', n: 1, dur: 10, at: 'tgt', k: 0.45, ka: 0.36, kh: 0.8, kd: 1, b: 1 }],
    desc: '눈이 불처럼 타오르고 등 뒤로 큰 불새의 날개가 펼쳐진다. 적 하나를 띄워 불새로 덮쳐 마법 모두 300%, 게이지 −50, 곁의 적 둘에게 불이 옮아 60%. 불새는 10초 남아 날며 쫀다.' } });


hero('himmel', { arch: 'counter', c: ['#8ad8ff', '#2a3a6a', '#fff0f4'],
  base: { name: '용사의 검', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.3, 0.6],
    eff: [D(0.95), D(1.3, 1), { t: 'knock', n: 2, b: 1 }, { t: 'taunt', dur: 6, b: 1 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self', b: 1 }, { t: 'buff', s: 'ctr', p: 30, dur: 6, to: 'self', b: 1 }, { t: 'wCover', r: 3, dur: 6, k: 1, b: 1 }],
    desc: '검을 크게 두 번 휘둘러 둘레 2칸에 모두 225%, 두 칸 밀어낸다. 발밑에 꽃밭이 핀다. 6초 도발, 공격의 100% 보호막. 6초 동안 가장 다친 아군의 피해를 대신 받고, 붙어 때린 적을 30% 되친다.' },
  aw: { name: '가짜 검의 진짜 용사', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.4, 0.58, 0.76, 0.94, 1.5],
    eff: nD(4, 0.5, 0).concat([D(1.6, 4), { t: 'knock', n: 2, b: 4 }, { t: 'taunt', dur: 7, b: 4 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self', b: 4 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 4 }, { t: 'buff', s: 'ctr', p: 40, dur: 8, to: 'self', b: 4 }, { t: 'wCover', r: 3, dur: 8, k: 1, b: 4 }]),
    desc: '꽃밭이 넓게 피고 네 번 베어 큰 검으로 마무리한다. 둘레 2칸에 모두 360%, 두 칸 밀기. 7초 도발, 140% 보호막, 둘레 3칸 아군 게이지 +25. 8초 동안 가장 다친 아군 대신 맞고 40% 되친다.' } });


hero('stark', { arch: 'snipe', c: ['#ff5a2a', '#3a1a0a', '#ffe0b0'],
  base: { name: '섬천격', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt', beats: [0.45, 0.8],
    eff: [D(1.4, 0, { vs: 'low', vx: 1.3 }), D(1.2, 1, { vs: 'low', vx: 1.3 }), { t: 'buff', s: 'def', p: -20, dur: 8, b: 1 }, { t: 'gauge', v: 20, to: 'ally', r: 2, b: 1 }],
    desc: '도끼를 높이 들고 0.4초 모은다. 직선 5칸을 크게 내리찍고 끝에서 땅이 터진다. 모두 260%, 체력이 절반 아래인 적은 1.3배. 방어 −20% (8초). 둘레 2칸 아군 게이지 +20.' },
  aw: { name: '스승의 한 방', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt', beats: [0.35, 0.6, 1.0],
    eff: [D(0.95, 0, { vs: 'low', vx: 1.3 }), D(0.95, 1, { vs: 'low', vx: 1.3 }), D(1.45, 2, { vs: 'low', vx: 1.3 }), { t: 'buff', s: 'def', p: -25, dur: 10, b: 2 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 2 }],
    desc: '스승이 가르친 대로 두 번 찍고, 마지막에 온몸으로 내리찍는다. 직선 5칸 모두 335%, 체력이 절반 아래인 적은 1.3배. 방어 −25% (10초). 둘레 3칸 아군 게이지 +30.' } });


hero('fern', { arch: 'barrage', c: ['#c8a8ff', '#2a1a4a', '#f4f0ff'],
  base: { name: '일반 공격 마법', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'volley', beats: [0.15, 0.25, 0.35, 0.45, 0.55, 0.65],
    eff: nD(5, 0.37, 0).concat([D(0.55, 5), { t: 'status', s: 'slow', dur: 6, b: 5 }, { t: 'knock', n: 1, b: 5 }]),
    desc: '지팡이를 들자 같은 빛살이 멈추지 않고 나온다. 적 넷에게 여섯 번 쏟아 모두 240%, 6초 느리게, 한 칸 밀어낸다. 말없이 쏘고 말없이 지팡이를 내린다.' },
  aw: { name: '화난 페른', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'volley', beats: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.35],
    eff: nD(8, 0.33, 0).concat([D(0.5, 8), { t: 'wTop', m: 0.7, b: 8 }, { t: 'status', s: 'slow', dur: 8, b: 8 }, { t: 'knock', n: 1, b: 8 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 8 }]),
    desc: '볼이 부풀며 빛살이 비처럼 여덟 번 쏟아지고, 마지막 굵은 한 줄기는 가장 센 적에게 모인다. 모두 315% (가장 센 적은 70% 더), 8초 느리게, 한 칸 밀기, 표식(+20%, 8초).' } });


hero('frieren', { arch: 'turret', c: ['#f4f8ff', '#5a6a9a', '#bfe0ff'],
  base: { name: '졸트라크 진', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', beats: [0.35, 0.9],
    eff: [D(0.5, 0, MG), { t: 'wPet', pet: 'fr_circle', n: 4, dur: 8, k: 0.35, ka: 0.31, kh: 0.5, kd: 0.8 }, D(1.6, 1, MG), { t: 'knock', n: 2, b: 1 }],
    desc: '말없이 손을 든다. 둘레 공중에 하얀 마법진 넷이 떠서 8초 동안 4칸 안의 적을 빛살로 쏜다. 그리고 적 하나에게 굵은 빛줄기를 보내 마법 모두 210%, 두 칸 밀어낸다.' },
  aw: { name: '숨겨 둔 마력', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', beats: [0.35, 0.9, 1.4],
    eff: [D(0.5, 0, MG), { t: 'wPet', pet: 'fr_circle', n: 6, dur: 10, k: 0.32, ka: 0.22, kh: 0.5, kd: 0.8 }, D(1.0, 1, MG), D(1.25, 2, MG), { t: 'knock', n: 3, b: 2 }, { t: 'gauge', v: -40, b: 2 }],
    desc: '숨겨 두던 마력을 푼다. 마법진 여섯이 떠서 10초 동안 쏘고, 굵은 빛줄기와 하늘의 빛기둥이 차례로 꽂힌다. 마법 모두 275%, 세 칸 밀기, 게이지 −40.' } });


hero('heiter', { arch: 'heal', c: ['#ffd23a', '#5a4a1a', '#fff8d8'],
  base: { name: '여신의 축복', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.35, 0.9],
    eff: [{ t: 'heal', m: 0.95 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 20, dur: 12 }, { t: 'heal', m: 0.6, b: 1 }],
    desc: '두 손을 모으자 하늘에서 금빛 방울이 떨어져 아군마다 번진다. 처음에 마공의 95%, 이어 60%만큼 회복하고 상태 이상을 푼다. 방어 +20% (12초). 술 냄새가 조금 난다.' },
  aw: { name: '착한 척의 끝', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.4, 0.85, 1.3],
    eff: [{ t: 'heal', m: 0.5 }, { t: 'cleanse' }, { t: 'heal', m: 0.65, b: 1 }, { t: 'heal', m: 0.85, b: 2 }, { t: 'buff', s: 'def', p: 30, dur: 14, b: 2 }, { t: 'buff', s: 'shd', m: 0.6, dur: 12, b: 2 }],
    desc: '이번만은 진짜로 빈다. 금빛 방울이 세 번 점점 크게 떨어져 마공의 200%만큼 회복하고 상태 이상을 푼다. 방어 +30% (14초), 마공의 60%만큼 보호막 (12초).' } });


hero('denken', { arch: 'gather', c: ['#8ad8c8', '#1a3a3a', '#e8f8f4'],
  base: { name: '돌개바람 마법', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', beats: [0.2, 0.45, 0.7, 0.95],
    eff: [D(0.58, 0, MG), { t: 'wPullTo', r: 1, n: 1 }, { t: 'wHold', dur: 1.0 }, D(0.58, 1, MG), D(0.65, 2, MG), D(1.0, 3, MG), D(0.4, 3, { type: 'magic', to: 'foe', r: 1, at: 'tgt' }), { t: 'knock', n: 2, b: 3 }],
    desc: '4칸 안 적 하나의 발밑에 회오리가 일어 둘레 1칸 적까지 끌어 감아올린다 (1초). 네 번 휘감아 마법 모두 280%, 둘레 1칸 40% 더. 끝에 두 칸 날려 보낸다.' },
  aw: { name: '마지막에는 주먹', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', beats: [0.2, 0.35, 0.5, 0.65, 0.8, 0.95, 1.4],
    eff: [D(0.4, 0, MG), { t: 'wPullTo', r: 2, n: 2 }, { t: 'wHold', dur: 1.4 }].concat(nD(5, 0.4, 1, MG), [D(1.4, 6, MG), D(0.5, 6, { type: 'magic', to: 'foe', r: 1, at: 'tgt' }), { t: 'knock', n: 3, b: 6 }, { t: 'gauge', v: -40, b: 6 }]),
    desc: '큰 회오리가 둘레 2칸 적을 끌어 감아올리고 여섯 번 휘감는다. 마법이 다하면 뛰어올라 직접 주먹으로 친다. 모두 380%, 둘레 1칸 50% 더, 세 칸 날리고 게이지 −40.' } });


hero('aura', { arch: 'legion', c: ['#c8303a', '#2a0a1a', '#f4d8a0'],
  base: { name: '복종의 천칭', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'thunder', ic: 'bolt', beats: [0.4],
    eff: [D(1.4, 0, MG), { t: 'wPet', pet: 'au_armor', n: 2, dur: 12, at: 'aim', k: 0.5, ka: 0.55, kh: 0.8, kd: 1 }, { t: 'wReap', pet: 'au_armor', dur: 12, max: 1, r: 5, k: 0.5, ka: 0.55, kh: 0.8, kd: 1 }],
    desc: '천칭을 들자 접시가 한쪽으로 기운다. 6칸 안 둘레 1칸을 내리쳐 마법 140%. 빈 갑옷 병사 둘이 일어나 12초 싸운다. 그동안 5칸 안에서 처음 쓰러지는 적도 갑옷 병사로 일어난다.' },
  aw: { name: '천칭의 군대', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'thunder', ic: 'bolt', beats: [0.4, 0.75, 1.15],
    eff: [D(0.55, 0, MG), D(0.55, 1, MG), D(0.7, 2, MG), { t: 'wPet', pet: 'au_armor', n: 3, dur: 16, at: 'aim', k: 0.52, ka: 0.5, kh: 0.8, kd: 1, b: 2 }, { t: 'wReap', pet: 'au_armor', dur: 16, max: 2, r: 6, k: 0.52, ka: 0.5, kh: 0.8, kd: 1, b: 2 }],
    desc: '천칭이 세 번 기울며 내리쳐 마법 모두 180%. 빈 갑옷 병사 셋이 줄지어 일어나 16초 싸운다. 그동안 6칸 안에서 쓰러지는 적은 갑옷 병사로 일어난다 (둘까지).' } });


hero('igris', { arch: 'sweep', c: ['#c8102a', '#1a0a0a', '#e8e8f0'],
  base: { name: '기사의 맹세', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.3, 0.55, 0.85],
    eff: [D(0.6), D(0.6, 1), D(1.0, 2), { t: 'taunt', dur: 5, b: 2 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2, b: 2 }],
    desc: '붉은 깃털 투구 아래 눈이 빛난다. 큰 칼을 몸째 돌려 둘레 2칸을 세 번 베어 모두 220%. 5초 동안 적의 눈길을 끌고, 둘레 2칸 아군에게 공격의 80%만큼 보호막.' },
  aw: { name: '임금을 지키는 칼', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.35, 0.55, 0.75, 0.95, 1.4],
    eff: nD(4, 0.45, 0).concat([D(1.1, 4), { t: 'taunt', dur: 6, b: 4 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3, b: 4 }]),
    desc: '칼을 네 번 돌려 베고 땅에 내리꽂는다. 둘레 2칸에 모두 290%. 6초 동안 적의 눈길을 끌고, 둘레 3칸 아군에게 공격의 120%만큼 보호막. 임금 앞에 무릎을 꿇은 기사의 칼이다.' } });


hero('beru', { arch: 'flurry', c: ['#3a2a5a', '#0a0a1a', '#a8e0ff'],
  base: { name: '임금의 포효', tg: 'multi', area: 'single', n: 4, fx: 'holy', ic: 'sun', beats: [0.3, 0.45, 0.6, 0.75, 1.0],
    eff: [D(0.42, 0, MA), { t: 'buff', s: 'atk', p: -20, dur: 9 }].concat(nD(3, 0.42, 1, MA), [D(0.3, 4, MA), { t: 'wTop', m: 0.9, type: 'magic', stat: 'atk', b: 4 }, { t: 'blink', b: 4 }]),
    desc: '날개를 떨며 울부짖어 적 넷의 공격을 20% 낮춘다 (9초). 무리가 적 넷에게 날아붙어 네 번 물고 (모두 200%), 나는 가장 센 적에게 붙어 한 번 더 크게 문다 (90%).' },
  aw: { name: '치유의 손길', tg: 'multi', area: 'single', n: 4, fx: 'holy', ic: 'sun', beats: [0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.25],
    eff: [D(0.36, 0, MA), { t: 'buff', s: 'atk', p: -25, dur: 10 }].concat(nD(5, 0.36, 1, MA), [D(0.4, 6, MA), { t: 'wTop', m: 1.1, type: 'magic', stat: 'atk', b: 6 }, { t: 'heal', m: 0.8, to: 'ally', r: 3, b: 6 }, { t: 'blink', b: 6 }]),
    desc: '울부짖어 적 넷의 공격을 25% 낮춘다 (10초). 적 넷을 여섯 번 몰아 물어 모두 255%, 가장 센 적은 한 번 더 크게 문다 (110%). 문 힘의 일부로 둘레 3칸 아군을 조금 회복한다.' } });


hero('jongin', { arch: 'fall', c: ['#ff5a1a', '#3a0a08', '#ffe08a'],
  base: { name: '불꽃 창', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', fall: { delay: 0.4 }, beats: [0.05, 0.2, 0.35, 0.55],
    eff: [D(0.75, 0, MG), D(0.75, 1, MG), D(0.75, 2, MG), D(0.35, 3, { type: 'magic', to: 'foe', r: 1, at: 'tgt' }), { t: 'knock', n: 2, b: 3 }],
    desc: '안경을 고쳐 쓰고 손가락을 튕긴다. 4칸 안 적 하나 위에 붉은 표시가 뜨고 0.4초 뒤 불 창이 차례로 꽂힌다. 그 적에게 셋 (모두 마법 225%), 둘레 1칸에 하나 (35%). 두 칸 밀어낸다.' },
  aw: { name: '불의 임금', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', fall: { delay: 0.4 }, beats: [0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 1.0],
    zone: { dur: 3, every: 1, first: 0.5, k: 'fire', to: 'foe', eff: [{ t: 'status', s: 'burn', dur: 2, p: 2 }] },
    eff: nD(7, 0.36, 0, MG).concat([D(1.2, 7, MG), D(0.3, 7, { type: 'magic', to: 'foe', r: 1, at: 'tgt' }), { t: 'knock', n: 3, b: 7 }, { t: 'gauge', v: -40, b: 7 }]),
    desc: '하늘이 붉어진다. 불 창 일곱이 쏟아지고 마지막에 큰 창이 꽂힌다. 적 하나에게 마법 모두 370%, 둘레 1칸 30%, 세 칸 밀기, 게이지 −40. 꽂힌 자리는 3초 불기둥이 되어 적을 태운다.' } });


hero('chahaein', { arch: 'dash', c: ['#ffb8d8', '#3a1a2a', '#fff0f8'],
  base: { name: '검무', tg: 'dir', len: 4, dash: true, fx: 'slash', ic: 'skewer', beats: [0.3],
    zone: { dur: 1.3, every: 0.4, first: 0.4, k: 'petal', to: 'foe', eff: [D(0.43)] },
    eff: [D(1.8), { t: 'buff', s: 'def', p: -20, dur: 8 }],
    desc: '칼을 눕혀 쥐고 직선 4칸을 춤추듯 지나가 180%, 방어 −20% (8초). 지나간 길에 꽃잎 같은 칼자국이 남아 0.4초마다 세 번 늦게 피어 터진다 (45%씩).' },
  aw: { name: '검무 · 끝 박자', tg: 'dir', len: 4, dash: true, fx: 'slash', ic: 'skewer', beats: [0.4],
    zone: { dur: 2.1, every: 0.4, first: 0.4, k: 'petal', to: 'foe', eff: [D(0.35)], end: [D(0.85), { t: 'knock', n: 1 }] },
    eff: [D(1.75), { t: 'buff', s: 'def', p: -25, dur: 10 }],
    desc: '직선 4칸을 지나가 175%, 방어 −25% (10초). 길에 남은 칼자국이 다섯 번 늦게 피어 터지고 (35%씩), 끝 박자에 칼을 내리꽂아 85% 더, 한 칸 밀어낸다.' } });


hero('byunggu', { arch: 'heal', c: ['#7ae8ff', '#1a4a5a', '#f0fcff'],
  base: { name: '치유의 빛', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.4, 1.0],
    eff: [{ t: 'heal', m: 0.85 }, { t: 'cleanse' }, { t: 'heal', m: 0.65, b: 1 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10, b: 1 }],
    desc: '두 손을 펴자 둥근 빛의 방벽이 아군을 감싼다. 마공의 85%, 이어 65%만큼 회복하고 상태 이상을 푼다. 방벽이 남아 마공의 50%만큼 보호막 (10초).' },
  aw: { name: '공격대는 내가 지킨다', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.35, 0.65, 0.95, 1.25, 1.55],
    eff: [{ t: 'heal', m: 0.4 }, { t: 'cleanse' }, { t: 'heal', m: 0.4, b: 1 }, { t: 'heal', m: 0.4, b: 2 }, { t: 'heal', m: 0.4, b: 3 }, { t: 'heal', m: 0.4, b: 4 }, { t: 'buff', s: 'shd', m: 0.45, dur: 12, b: 4 }, { t: 'gauge', v: 25, b: 4 }, { t: 'wEndure', dur: 12, b: 4 }],
    desc: '방벽을 두 겹으로 세우고 다섯 번에 나눠 마공의 200%만큼 회복, 상태 이상을 푼다. 마공의 45%만큼 보호막 (12초), 게이지 +25. 12초 안에 쓰러질 아군은 한 번 체력 1로 버틴다.' } });


if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;

  var F1 = '#ff8a2a', F2 = '#ffd23a', F3 = '#c83a0a', FE = '#fff8d0';
  A.add('sk2_jg_bird', { g: 'pet', rim: '#ffe07a', glow: function (g) { A.halo(g, 32, 30, 28, '#ff8a2a', 0.35); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([14, 60, 22, 54, 32, 52, 42, 54, 50, 60, 32, 62]), F3, 1.6, 0.5); return; }
    A.lean(g, pose, 0.14, function () {
      var w = step === 1 ? -6 : step === 2 ? 5 : 0, atk = pose === 'atk';
      P(g, B([24, 34, 12, 44, 6, 58, 14, 52, 20, 56, 26, 46, 32, 40]), F3, 1, 0.5);      // 긴 꼬리 깃
      P(g, B([30, 34, 20, 48, 18, 62, 26, 54, 32, 60, 34, 46]), F1, 1, 0.5);
      P(g, B([30, 30, 6, 20 + w, 2, 8 + w, 14, 14 + w, 20, 10 + w, 30, 22]), F1, 1.4, 0.8);      // 왼 날개
      P(g, B([34, 30, 58, 20 + w, 62, 8 + w, 50, 14 + w, 44, 10 + w, 34, 22]), F1, 1.4, 0.8);      // 오른 날개
      P(g, B([26, 26, 32, 18, 38, 26, 36, 40, 32, 44, 28, 40]), F2, 1.6, 1);      // 몸
      P(g, B([28, 16, 32, atk ? 4 : 8, 36, 16, 34, 22, 30, 22]), F2, 1.2, 0.8);      // 머리
      P(g, V([31, atk ? 4 : 8, 33, atk ? 4 : 8, 32, atk ? -2 : 2]), F3, 0.6, 0.3);      // 볏
      dot(g, 30.4, 15, 1.4, FE); dot(g, 33.6, 15, 1.4, FE);      // 얼굴 없이 빛나는 눈 둘
    });
  } });

  var C1 = '#f4f8ff', C2 = '#bfe0ff', C3 = '#5a6a9a';
  A.add('sk2_fr_circle', { g: 'pet', rim: '#e0f0ff', glow: function (g) { A.halo(g, 32, 30, 24, '#bfe0ff', 0.4); }, draw: function (g, pose, step) {
    var t = step === 1 ? 0.3 : step === 2 ? -0.3 : 0, s = pose === 'die' ? 0.3 : 1, atk = pose === 'atk', i;
    g.save(); g.translate(32, 30); g.scale(s, s * 0.62);
    [[20, 2.2], [15, 1.2], [9, 1]].forEach(function (q) { g.strokeStyle = C3; g.lineWidth = q[1] + 1.6; g.beginPath(); g.arc(0, 0, q[0], 0, Math.PI * 2); g.stroke(); g.strokeStyle = C1; g.lineWidth = q[1]; g.beginPath(); g.arc(0, 0, q[0], 0, Math.PI * 2); g.stroke(); });
    for (i = 0; i < 6; i++) { var an = i / 6 * Math.PI * 2 + t; g.fillStyle = C2; g.beginPath(); g.arc(Math.cos(an) * 17.5, Math.sin(an) * 17.5, 2, 0, Math.PI * 2); g.fill(); }      // 점 여섯
    g.fillStyle = atk ? '#ffffff' : C2; g.beginPath(); g.arc(0, 0, atk ? 6 : 4.4, 0, Math.PI * 2); g.fill();      // 빛나는 가운데
    g.restore();
    if (pose !== 'die') { g.globalAlpha = 0.25; g.fillStyle = C3; g.beginPath(); g.ellipse(32, 60, 10, 2.6, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }      // 땅의 옅은 그림자
  } });

  var S1 = '#a8aeb8', S2 = '#6a707c', S3 = '#3a3e48', RS = '#8a5a3a', RD = '#a8202a';
  A.add('sk2_au_armor', { g: 'pet', rim: '#e8e8f0', glow: function (g) { A.halo(g, 32, 40, 24, '#c8303a', 0.18); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([10, 60, 18, 55, 32, 54, 46, 55, 54, 60, 32, 62]), S2, 1.6, 0.6); line(g, [14, 58, 50, 54], RS, 2); return; }
    A.lean(g, pose, 0.15, function () {
      var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, atk = pose === 'atk';
      P(g, cap(27.4, 44, 25.6 - s, 58, 3.6), S2, 1.2, 0.5); P(g, cap(36.6, 44, 38.4 + s, 58, 3.6), S2, 1.2, 0.5);      // 다리
      P(g, V([25, 44, 39, 44, 41, 52, 32, 49, 23, 52]), S3, 1, 0.5);      // 허리 비늘
      P(g, V([21, 24, 43, 24, 40, 46, 24, 46]), S1, 3, 1); line(g, [32, 26, 32, 44], S2, 1);      // 몸통 갑옷
      P(g, V([16, 22, 27, 19, 28, 28, 18, 31]), S2, 1.6, 0.9); P(g, V([37, 19, 48, 22, 46, 31, 36, 28]), S2, 1.6, 0.9);      // 어깨
      P(g, V([38, 21, 47, 23, 50, 40, 46, 36, 43, 42, 40, 30]), RD, 0.8, 0.4);      // 어깨의 찢긴 붉은 천
      P(g, V([27, 19, 37, 19, 35, 22, 29, 22]), S3, 0, 0, 0);      // 목이 없는 빈 자리 (속이 어둡다)
      var tx = atk ? 60 : 50, ty = atk ? 36 : 6, bx = atk ? 26 : 44, by = atk ? 40 : 52;
      P(g, cap(22, 30, 24, 42, 2.6), S2, 1, 0.4);
      line(g, [bx, by, tx, ty], RS, 2.6); line(g, [bx + (tx - bx) * 0.12, by + (ty - by) * 0.12, tx, ty], '#b08060', 1);      // 녹슨 긴 칼
      line(g, [bx - 3, by - 1, bx + 3, by + 1], S3, 2);
      P(g, cap(42, 30, atk ? 42 : 45, atk ? 38 : 40, 2.6), S2, 1, 0.4);
    });
  } });
})();


if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame, W = '#ffffff', F6 = K.F6;
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function fade(f, a) { return f > a ? Math.max(0, (1 - f) / (1 - a)) : 1; }
function el(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI * 2); }
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); return c; }
function both(id, fn) { [false, true].forEach(function (big) { var S = DS.SKILLS[DS.wiUlt(id, big)]; if (S) fn(big, S, S.beats || [0.3]); }); }
function ids(c, n) { var a = []; c.hits(function (x, y, k, u) { if (u) a.push(u.id); }, n || 8); return a; }
function px(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x * 16 + 8, w.y * 16 + 4] : null; }
function allies(c) { var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); } return to; }


var JG = { o: '#ff8a2a', y: '#ffd23a', r: '#c83a0a', w: '#fff8d0', pk: '#ff5ab8' };
function jgWing() { return F6.bake('jg_wg', 270, 340, 20, 250, function (q) {      // 불새의 오른쪽 날개: 불꽃 깃 열다섯, 안은 희고 밖은 붉다
  var i, k; for (k = 0; k < 3; k++) for (i = 14; i >= 0; i--) { var z = i / 14, a = -1.18 + z * 1.42, l = (k === 0 ? 196 : k === 1 ? 138 : 88) * (1 - 0.42 * z) * (0.94 + 0.1 * hs(i, k)), w = (k === 0 ? 15 : 12) * (1 - 0.25 * z); q.save(); q.translate(10 + 40 * (1 - z) * (1 - k * 0.24), -6 - 34 * (1 - z) + k * 7); q.rotate(a); q.fillStyle = F6.lg(q, 0, 0, l, 0, [['#ffb02a', '#ff5a1a', '#a8140e'], ['#ffe06a', '#ff9a1e', '#f0481a'], ['#fffbe0', '#ffe48a', '#ffb02a']][k].reduce(function (A, c, j) { return A.concat([j / 2, c]); }, [])); q.strokeStyle = '#5a0a10'; q.lineWidth = k ? 1 : 2.2; q.beginPath(); q.moveTo(0, -w * 0.5); q.bezierCurveTo(l * 0.4, -w * 1.5, l * 0.8, -w, l, w * 0.6); q.quadraticCurveTo(l * 0.9, w * 0.3, l * 0.84, w * 0.9); q.bezierCurveTo(l * 0.6, w * 0.5, l * 0.3, w * 1.1, 0, w * 0.5); q.closePath(); q.fill(); q.stroke(); q.restore(); }
}, 1.5); }
function jgBody() { return F6.bake('jg_bd', 130, 250, 65, 90, function (q) {      // 불새의 몸 (위로 선 몸 · 긴 꽁지깃 셋)
  var i; [[-26, 0.24], [26, -0.24], [0, 0]].forEach(function (t) { q.save(); q.translate(t[0] * 0.3, 34); q.rotate(t[1]); q.fillStyle = F6.lg(q, 0, 0, 0, 122, [0, '#ffe06a', 0.5, '#ff7a1e', 1, '#c8201a']); q.strokeStyle = '#5a0a10'; q.lineWidth = 2; q.beginPath(); q.moveTo(-9, 0); q.bezierCurveTo(-15, 50, 3, 84, -7, 108); q.quadraticCurveTo(0, 126, 9, 108); q.bezierCurveTo(13, 80, 15, 46, 9, 0); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#fff2b0'; q.beginPath(); q.ellipse(1, 104, 5, 8, 0, 0, PI * 2); q.fill(); q.restore(); }); q.strokeStyle = '#5a0a10'; q.lineWidth = 2.4; q.fillStyle = F6.lg(q, -24, 0, 24, 0, [0, '#c8301a', 0.3, '#ff9a2a', 0.5, '#fff2b0', 0.7, '#ff9a2a', 1, '#c8301a']); q.beginPath(); q.moveTo(0, -58); q.bezierCurveTo(13, -48, 11, -32, 20, -14); q.bezierCurveTo(28, 10, 15, 42, 0, 50); q.bezierCurveTo(-15, 42, -28, 10, -20, -14); q.bezierCurveTo(-11, -32, -13, -48, 0, -58); q.fill(); q.stroke(); q.beginPath(); q.arc(0, -58, 12.5, 0, PI * 2); q.fill(); q.stroke(); for (i = -1; i <= 1; i++) { q.fillStyle = i ? '#ff7a1e' : '#ffd24a'; q.beginPath(); q.moveTo(i * 4 - 3, -68); q.quadraticCurveTo(i * 9, -78, i * 13, -88); q.quadraticCurveTo(i * 10 + 2, -76, i * 4 + 3, -67); q.fill(); q.stroke(); } q.fillStyle = '#fff2b0'; q.beginPath(); q.moveTo(8, -66); q.quadraticCurveTo(24, -66, 30, -50); q.quadraticCurveTo(18, -56, 9, -52); q.fill(); q.stroke(); q.fillStyle = '#5a0a10'; q.beginPath(); q.arc(4, -60, 2.2, 0, PI * 2); q.fill();
}, 1.9); }
function jgBird(g, x, y, s, flap, rot, a, body) { var i; for (i = -1; i <= 1; i += 2) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(i * s, s); g.translate(8, -10); g.rotate(-0.34 * flap); g.scale(1, 1 - 0.12 * Math.abs(flap)); F6.put(g, jgWing(), 0, 0, 0, 1, 1, a); g.restore(); } if (body !== 0) { g.save(); g.translate(x, y); g.rotate(rot); F6.put(g, jgBody(), 0, 14 * s, 0, s * 0.58, s * 0.8, a); g.restore(); } }
X.kind('jg_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 별구름의 하늘과 날개 꼴로 그을린 불자리
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), on = G.io(t / 0.3) * (1 - G.io((t - p.last - 0.9) / 1.1)), q = t - p.last, al = F6.cool(q, p.dur - p.last), i, k, tm = V.calmN ? 0.3 : t, fire = G.io((t - p.last + 0.5) / 0.4); if (p.o) { x = p.o[0]; y = p.o[1]; } else y += 7; if (on > 0) { g.save(); g.globalAlpha *= on * 0.86; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, [0, '#2a0e4a', 0.5, '#7a1e5e', 1, '#260a36']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.globalAlpha *= fire * 0.85; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, [0, '#8a1a12', 0.5, '#d85a1e', 1, '#5a1210']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); for (i = 0; i < 4; i++) G.glow(g, v.x0 + v.w * ((hs(i, 2) + tm * 0.05) % 1), v.y0 + v.h * hs(i, 3), 64 + 30 * hs(i, 4), i % 3 ? '#ff5ab8' : '#8a6aff', on * 0.4 * (1 - fire * 0.6)); g.save(); for (i = 0; i < (V.lite ? 18 : 46); i++) F6.dot(g, v.x0 + v.w * hs(i, 5), v.y0 + v.h * hs(i, 6), 0.9 + 1.1 * hs(i, 7), i % 3 ? '#ffffff' : '#ffc0e8', on * (0.5 + 0.4 * sin(tm * 4 + i))); g.restore(); } if (q < 0) { k = u01(t / 0.3); for (i = 0; i < 4; i++) G.ring(g, x, y - 5 - i * 12 * k, 34 - 4 * i + 3 * sin(tm * 7 + i), i % 2 ? '#ffffff' : JG.pk, k * on * 0.9, { w: 2.8, sq: 0.44 }); G.pillar(g, x, y, 26, 112 * k, JG.pk, 0.5 * k * on); for (i = 0; i < 10; i++) { var z = (tm * 1.1 + hs(i, 3)) % 1; G.debris(g, x + (hs(i, 4) - 0.5) * 84, y - 84 * z, 0.5, i, '#8a5a7a', { n: 1, r: 2, h: 0, s: 4, dark: '#2a0e2a' }); } return; } k = G.out(q / 0.15); var hot = 1 - u01((q - 0.5) / 2); G.soft(g, x, y, 92 * k, '#140604', 0.9 * al, 0.64); g.save(); g.translate(x, y); g.scale(1, 0.58); g.globalAlpha *= al; for (i = -1; i <= 1; i += 2) for (var j = 0; j < 9; j++) { var a = i > 0 ? -1.1 + j * 0.23 : PI + 1.1 - j * 0.23, l = (136 - 7 * j) * k; g.save(); g.rotate(a); g.fillStyle = '#1a0604'; g.beginPath(); g.moveTo(16, -7); g.quadraticCurveTo(l * 0.6, -16, l, 0); g.quadraticCurveTo(l * 0.6, 10, 16, 7); g.fill(); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot; g.fillStyle = j % 2 ? '#ff5a1a' : '#ff9a2a'; g.beginPath(); g.moveTo(18, -3.4); g.quadraticCurveTo(l * 0.6, -9, l * 0.94, 0); g.quadraticCurveTo(l * 0.6, 5, 18, 3.4); g.fill(); } g.restore(); } g.restore(); G.glow(g, x, y, 112, '#ff6a1e', al * (0.2 + 0.5 * hot), 0.62); for (i = 0; i < (V.lite ? 5 : 11); i++) { a = i * 2.4; var r = 24 + 66 * hs(i, 8); G.fire(g, x + cos(a) * r, y + sin(a) * r * 0.58, 7, (18 + 14 * hs(i, 9)) * (0.4 + 0.6 * hot), G.t(V, time), i, al * 0.9, ['#c8201a', '#ff8a2a', '#ffe48a']); }
} });
X.kind('jg_phoenix', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var o = follow(V, p), x = o[0], y = o[1] + 6, t = f * p.dur, v = F6.view(V), cx = (v.x0 + v.x1) / 2, i, k, q = t - p.last, tm = V.calmN ? 0.4 : t, s = p.big ? 0.82 : 0.68, hy = v.top + 88; if (q < 0) { k = G.back(u01((t - 0.06) / (p.last * 0.5))); var d = u01((t - p.last + 0.24) / 0.24), px = cx + (x - cx) * d * d, py = hy + 60 * (1 - u01((t - 0.06) / 0.35)) - 15 * sin(PI * u01(d * 2)) + (y - 30 - hy) * d * d * d, fl = sin(tm * 8) * (1 - d) + 1.9 * d; G.glow(g, px, py, 150 * s, '#ff7a1e', 0.7 * u01(k)); if (d > 0) { G.streak(g, px, py - 190, px, py, 54 * d, '#ff6a1e', 0.8 * d); G.streak(g, px, py - 150, px, py, 22 * d, '#fff2b0', 0.9 * d); } jgBird(g, px, py, s * k, fl, d > 0.05 ? 0 : 0.05 * sin(tm * 4), u01(t * 5)); for (i = 0; i < (V.lite ? 8 : 22); i++) { var z = (tm * 0.9 + hs(i, 3)) % 1; G.glow(g, px + (hs(i, 4) - 0.5) * 290 * s, py + 90 * z - 20, 5 * (1 - z) + 1, i % 2 ? '#ffb02a' : '#fff2b0', sin(PI * z)); } return; } k = q / 1.1; if (k >= 1) return; if (q < 0.12) G.glow(g, x, y - 10, 165, '#fffbe0', (1 - q / 0.12) * 0.9); G.pillar(g, x, y, (p.big ? 46 : 36) * (1 - u01(q / 0.8)), y - v.y0 + 30, '#ff7a1e', 0.9 * (1 - u01(q / 0.8))); jgBird(g, x, y - 26 - 42 * G.out(k), s * (0.9 + 0.5 * G.out(k)), -1.2 + 1.6 * k, 0, 0.9 * (1 - u01((q - 0.12) / 0.5)), 0); for (i = 0; i < 2; i++) { z = u01(k * 1.2 - i * 0.14); G.ring(g, x, y, 24 + 148 * G.out(z), i ? '#ff7a1e' : '#fff2b0', (1 - z) * (1 - z), { w: 12 * (1 - z) + 1, sq: 0.62 }); } for (i = 0; i < (V.lite ? 10 : 26); i++) { var b = i * 2.4, r = (26 + 112 * hs(i, 5)) * G.out(k * 1.3); g.save(); g.globalAlpha *= 1 - Math.pow(k, 3); g.translate(x + cos(b) * r, y - 30 + sin(b) * r * 0.6 - 72 * hs(i, 6) * sin(PI * Math.min(1, k * 1.3)) + 40 * k * k); g.rotate(b + 2.4 * sin(k * 7 + i)); g.fillStyle = ['#ff5a1a', '#ffb02a', '#ffe48a'][i % 3]; g.strokeStyle = '#5a0a10'; g.lineWidth = 1; g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-2, -6.4, 13, 0); g.quadraticCurveTo(-2, 5, -13, 0); g.fill(); g.stroke(); g.restore(); } G.debris(g, x, y, k, 4, '#8a4a34', { n: 16, r: 124, h: 76, s: 4.8, dark: '#1a0604' }); G.sparks(g, x, y - 8, k, 8, '#ffe48a', { n: 26, r: 130, up: 1, len: 15, w: 2.1 });
} });
both('jeangrey', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('jeangrey', big, { motion: big ? '불새의 날개를 펴고 덮치기' : '마음의 손으로 띄우고 불새로 덮치기',
    cast: function (c) { open(c).castPose(JG.pk).sfx('magic'); var t = F6.one(c), w = t.id != null && c.V.vu[t.id]; c.brn = c.fx('jg_burn', { x: t.x, y: t.y, last: last, dur: last + 4.1 }); c.phx = c.fx('jg_phoenix', { tid: t.id, lx: t.x, ly: t.y, last: last, big: big, dur: last + 1.15 }); if (K.G) K.G.buzz(c, 16);
      if (w && !c.calm && !(w.u && w.u.big)) { if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: last, amp: 8, dx: 0, dy: 0, ox: 0, oy: 0 }; }      // 맞은 적이 떠올랐다가 떨어진다 (그림만)
      c.at(last - 0.32, function (c2) { c2.sfx('fireRoar').sfx('swoosh'); }); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; if (!L) { c.sfx('zap').shake(0.26).wash(JG.pk, 0.07, 0.5); if (G) G.buzz(c, [14, 90, 14, 90, 18]); return; } if (c.brn) c.brn.o = [t.x * 16 + 8, t.y * 16 + 14]; c.boom('fireRoar').boom('quakeHit').shake(big ? 0.64 : 0.56).stop(0.1).flash('#fff2c0', 0.1).wash(JG.o, 0.09, 0.6); if (G) G.buzz(c, [80, 40, 140, 40, 80]); [0.15, 0.3].forEach(function (s, j) { c.at(s, function (c2) { c2.shake(0.34 - 0.1 * j); }); }); },
    cancel: function (c) { if (c.brn) c.brn.dur = c.brn.t; if (c.phx) c.phx.dur = c.phx.t; } });
});

var HM = { b: '#8ad8ff', bd: '#2a5ac0', st: '#e8f6ff', pk: '#ffd0e0' };
function hmFlower(k) { return F6.bake('hm_fl' + k, 26, 34, 13, 30, function (q) {      // 푸른 달의 꽃 한 송이: 줄기와 잎, 겹 꽃잎 여섯, 노란 꽃술 (셋은 흰 꽃)
  var C = k === 3 ? ['#8a9ac0', '#e8f0ff', '#ffffff'] : [['#1a3a9a', '#4a8af0', '#b8e4ff'], ['#2a4ab0', '#6aa8ff', '#d8f2ff'], ['#3a3aa8', '#7a7af0', '#d0d0ff']][k], i, a, cy = -19; q.strokeStyle = '#1c5a2c'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(0, 2); q.quadraticCurveTo(-2, -8, 0, cy); q.stroke(); q.fillStyle = '#3a9a48'; q.beginPath(); q.moveTo(-0.6, -3); q.quadraticCurveTo(-8, -10, -9, -4); q.quadraticCurveTo(-5, -1, -0.6, -3); q.fill(); q.beginPath(); q.moveTo(-0.8, -6); q.quadraticCurveTo(7, -13, 8.6, -7); q.quadraticCurveTo(5, -3.6, -0.8, -6); q.fill();
  for (var L = 0; L < 2; L++) for (i = 0; i < 6; i++) { a = i * PI / 3 + L * 0.5 - 0.3; q.save(); q.translate(0, cy); q.scale(1, 0.82); q.rotate(a); q.fillStyle = F6.lg(q, 1, 0, L ? 7 : 10.4, 0, [0, C[2], 0.5, C[1], 1, C[0]]); q.beginPath(); q.moveTo(0, 0); var r = L ? 7 : 10.4; q.bezierCurveTo(r * 0.3, -r * 0.46, r * 0.85, -r * 0.42, r, 0); q.bezierCurveTo(r * 0.85, r * 0.42, r * 0.3, r * 0.46, 0, 0); q.fill(); q.strokeStyle = C[0]; q.lineWidth = 0.5; q.stroke(); q.restore(); } q.fillStyle = '#a86a10'; q.beginPath(); q.arc(0, cy + 0.4, 2.7, 0, PI * 2); q.fill(); q.fillStyle = '#ffe07a'; q.beginPath(); q.arc(-0.3, cy, 2.1, 0, PI * 2); q.fill();
}, 3.4); }
function hmArc(c) { return F6.bake('hm_arc' + c, 260, 130, 130, 122, function (q) {      // 검의 호: 어두운 뿌리, 빛깔의 몸, 흰 날. 꼬리로 갈수록 가늘게 풀린다
  for (var k = 0; k < 4; k++) { var n = 40, i, a, R = 116, pts = []; q.fillStyle = [c, c, K.G.tone(c, 0.55), '#ffffff'][k]; q.globalAlpha = [0.3, 0.75, 0.9, 1][k]; if (k === 0) { q.shadowColor = c; q.shadowBlur = 18; } else q.shadowBlur = 0; q.beginPath(); for (i = 0; i <= n; i++) { a = PI + i / n * PI; q.lineTo(cos(a) * R, sin(a) * R); } for (i = n; i >= 0; i--) { a = PI + i / n * PI; var w = [40, 29, 16, 6][k] * Math.pow(i / n, 1.5) * Math.pow(Math.max(0, 1 - Math.pow(i / n, 9)), 0.5); q.lineTo(cos(a) * (R - w), sin(a) * (R - w)); } q.fill(); } q.strokeStyle = '#ffffff'; q.globalAlpha = 0.5; for (i = 0; i < 6; i++) { q.lineWidth = 0.9; q.beginPath(); q.arc(0, 0, 92 - i * 7, PI * (1.3 + i * 0.07), PI * (1.9 - i * 0.02)); q.stroke(); }
}, 2); }
function hmLight() { return F6.bake('hm_light', 90, 330, 45, 320, function (q) {      // 빛으로 된 큰 검 (끝이 아래): 속이 비치는 날, 날개 꼴 코등이
  function blade(w) { q.beginPath(); q.moveTo(0, 6); q.lineTo(-w, -26); q.lineTo(-w * 0.82, -226); q.lineTo(w * 0.82, -226); q.lineTo(w, -26); q.closePath(); } q.shadowColor = '#8ad8ff'; q.shadowBlur = 26; q.fillStyle = '#5aa8ff90'; blade(17); q.fill(); q.shadowBlur = 0; q.fillStyle = F6.lg(q, -17, 0, 17, 0, [0, '#8ad8ff80', 0.46, '#d8f2ffd0', 0.5, '#ffffff', 0.54, '#c8ecffd0', 1, '#5aa8ff80']); blade(16); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 1.6; q.stroke(); q.strokeStyle = '#ffffffa0'; q.lineWidth = 2; q.beginPath(); q.moveTo(0, -26); q.lineTo(0, -220); q.stroke();
  q.shadowColor = '#8ad8ff'; q.shadowBlur = 16; q.fillStyle = F6.lg(q, 0, -244, 0, -218, [0, '#ffffff', 1, '#8ad8ff']); [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(0, -220); q.quadraticCurveTo(s * 20, -222, s * 41, -240); q.quadraticCurveTo(s * 32, -226, s * 36, -214); q.quadraticCurveTo(s * 20, -214, s * 10, -212); q.lineTo(0, -210); q.fill(); }); q.fillRect(-4.5, -286, 9, 68); q.beginPath(); q.arc(0, -292, 8, 0, PI * 2); q.fill(); q.shadowBlur = 0; q.fillStyle = '#4a9af0'; q.beginPath(); q.arc(0, -222, 5.6, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(-1.6, -224, 2, 0, PI * 2); q.fill();
}, 2); }
X.kind('hm_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.3) * (1 - G.io((t - last - 0.5) / 1.4)), al = 1 - G.io((t - p.dur + 1.2) / 1.2), n = V.lite ? 60 : p.big ? 170 : 120, R = p.big ? 128 : 104, i, tm = G.t(V, time), gust = 0, S; if (!p.o) p.o = [x, y + 6]; x = p.o[0]; y = p.o[1]; for (i = 0; i < p.at.length; i++) if (t >= p.at[i]) gust = Math.max(gust, 1 - (t - p.at[i]) / 0.6);
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.5; g.fillStyle = '#0a1c44'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, x, y, R * 1.1 * G.out(t / 0.6), HM.b, (0.3 + 0.3 * on) * al, 0.66); S = p.S; if (!S) { S = p.S = []; for (i = 0; i < n; i++) { var r = Math.sqrt((i + 0.6) / n) * R, a = i * 2.39996; S.push([cos(a) * r + (hs(i, 2) - 0.5) * 7, sin(a) * r * 0.66 + (hs(i, 3) - 0.5) * 6, r, i % 11 === 0 ? 3 : i % 3, 0.5 + 0.3 * hs(i, 5), i]); } S.sort(function (A, B) { return A[1] - B[1]; }); }
  var Rg = (t - 0.3) * 260, bed = null; if (Rg > 24) { bed = F6.bake('hm_bed' + (p.big ? 'v' : '') + (V.lite ? 'l' : ''), R * 2 + 30, R * 1.36 + 36, R + 15, R * 0.68 + 20, function (q) { S.forEach(function (o) { F6.put(q, hmFlower(o[3]), o[0], o[1] + 4, 0.1 * sin(o[0] * 0.05 + o[5]), o[4], o[4]); }); }, 2); g.save(); if (Rg < R + 20) { g.beginPath(); g.ellipse(x, y, Rg, Rg * 0.68, 0, 0, PI * 2); g.clip(); } g.translate(x, y); g.transform(1, 0, V.calmN ? 0 : 0.035 * sin(tm * 1.7) + gust * 0.12 * sin(t * 14), 1, 0, 0); F6.put(g, bed, 0, 0, 0, 1, 1, al); g.restore(); }
  for (i = 0; i < S.length; i++) { var s = S[i]; if (bed && s[2] < Rg - 9) continue; var e = u01((t - s[2] / 260 - 0.04 * hs(s[5], 7)) / 0.22); if (e <= 0) continue; e = V.calmN ? 1 : G.back(e); F6.put(g, hmFlower(s[3]), x + s[0], y + s[1] + 4, 0.1 * sin(tm * 1.7 + s[0] * 0.05) + gust * 0.55 * (s[0] > 0 ? 1 : -1) * (1 - s[2] / R * 0.5), s[4], s[4] * e, al); }
  if (!V.lite) for (i = 0; i < 12; i++) { var z = (tm * 0.24 + hs(i, 4)) % 1; G.glow(g, x + (hs(i, 6) - 0.5) * R * 2, y + (hs(i, 8) - 0.5) * R * 1.1 - 34 * z, 3, i % 3 ? HM.b : '#ffffff', al * sin(PI * z)); }
} });
X.kind('hm_arc', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, n = p.at.length, i, k, q, e, a, v = F6.view(V), C = p.big ? ['#4aa8ff', '#5ad88a', '#e8a04a', '#e8f0ff', '#8ad8ff'] : ['#4aa8ff', '#8ad8ff']; if (!p.o) p.o = [x, y]; x = p.o[0]; y = p.o[1];
  for (i = 0; i < n; i++) { var fin = i === n - 1; q = (t - p.at[i] + 0.07) / (fin ? 0.5 : 0.36); if (q <= 0 || q >= 1) continue; a = q < 0.55 ? 1 : 1 - (q - 0.55) / 0.45; e = G.out(q * 2.2); var dir = i % 2 ? -1 : 1, R = (fin ? (p.big ? 1.02 : 0.9) : 0.66), rot = i * 1.9 + dir * (e * 3.6 - 1.8), Ac = hmArc(C[i]); for (k = 0; k < (fin ? 2 : 1); k++) { g.save(); g.translate(x, y - 2); g.scale(1, 0.68); g.rotate(rot + k * PI); g.scale(dir, 1); F6.put(g, Ac, 0, 0, 0, R, null, a); if (q < 0.3) F6.put(g, Ac, 0, 0, 0, R, null, a * 0.5, true); g.restore(); } G.glow(g, x, y, 90 * R, C[i], a * 0.35); for (k = 0; k < (V.lite ? 5 : 14); k++) { var an = rot + PI * (0.2 + hs(k, i) * 0.9) * dir, d = 116 * R * (0.7 + 0.5 * hs(k, i + 5)) * (0.6 + 0.6 * e); hmPetal(g, x + cos(an) * d, y - 4 + sin(an) * d * 0.68 - 22 * q * hs(k, 8), 3.6, an + q * 8, cos(q * 13 + k), a, k % 4 ? C[i] : HM.pk); } }
  q = t - p.at[n - 1]; if (q > 0) { e = q / 0.8; if (e < 1) { G.ring(g, x, y + 5, 20 + (p.big ? 128 : 100) * G.out(e), HM.st, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.66 }); } for (k = 0; k < (V.lite ? 10 : 32); k++) { e = (q - hs(k, 2) * 0.25) / (1.5 + hs(k, 3)); if (e <= 0 || e >= 1) continue; an = k * 2.4 + e * 3.4; d = 24 + 104 * G.out(e) * (0.5 + 0.5 * hs(k, 4)); hmPetal(g, x + cos(an) * d, y + sin(an) * d * 0.66 - (30 + 60 * hs(k, 5)) * sin(PI * Math.min(1, e * 1.1)), 4, e * 11 + k, cos(e * 16 + k), 1 - e * e, k % 4 ? HM.b : HM.pk); } }
  if (p.big) { q = t - p.at[n - 1]; var z = u01((q + 0.26) / 0.26); if (z > 0) { a = 1 - G.io((q - 0.9) / 0.7); if (a > 0) { var by = y + 6 - (1 - z * z) * (y - v.y0 + 40); if (z < 1) G.soft(g, x, y + 7, 34 * z, '#000818', 0.6, 0.4); G.glow(g, x, by - 110, 120, HM.b, 0.45 * a); F6.put(g, hmLight(), x, by, 0, 0.47, null, a * 0.92, true); F6.put(g, hmLight(), x, by, 0, 0.47, null, a * 0.5); if (q > 0) { G.pool(g, x, y + 4, 44, '#ffffff', a * 0.8); for (k = 0; k < 2; k++) for (i = 0; i < 9; i++) { e = (q * 0.9 + i / 9) % 1; an = e * 9 + k * PI + q * 2; hmPetal(g, x + cos(an) * (30 - 8 * e), y + 4 - e * 150 + sin(an) * 8, 3.6, an * 2, sin(an * 3), a * sin(PI * e), i % 3 ? HM.b : HM.pk); } } } if (q > 0 && q < 0.12) G.glow(g, x, y - 20, 120, '#ffffff', (1 - q / 0.12) * 0.7); } }      // 내려선 빛의 검을 꽃잎이 감고 오른다
} });
function hmPetal(g, x, y, s, r, k, a, c) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(r); g.scale(1, 0.3 + 0.7 * Math.abs(k)); g.fillStyle = '#1a3a8a'; g.beginPath(); g.ellipse(0, 0.5, s * 1.12, s * 0.66, 0, 0, PI * 2); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, s, s * 0.56, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.globalAlpha *= 0.75; g.beginPath(); g.ellipse(-s * 0.2, -s * 0.12, s * 0.5, s * 0.2, 0, 0, PI * 2); g.fill(); g.restore(); }
both('himmel', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('himmel', big, { motion: big ? '네 빛깔로 베고 빛의 검을 세우기' : '꽃밭을 피우고 크게 두 번 베기',
    cast: function (c) { open(c).castPose(HM.b).pose('back', B[0], 3).sfx('holy').sfx('wind'); c.fx('hm_field', { x: c.ux, y: c.uy, at: B.slice(), last: last, big: big, dur: last + 5.4 }); c.fx('hm_arc', { x: c.ux, y: c.uy, at: B.slice(), big: big, dur: last + 2.6 }); if (K.G) K.G.buzz(c, 16); if (big) c.at(last - 0.26, function (c2) { c2.sfx('starFall'); }); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'slam' : 'slash').shake(L ? 0.46 : 0.18).stop(L ? 0.09 : 0.02).pose('spin', 0.2, 2); if (G) G.buzz(c, L ? [80, 30, 120] : 24); if (L) { c.boom('slash').flash(HM.st, 0.09).wash(HM.b, 0.06, 0.5); } c.hits(function (x, y) { c.burst(x, y - 0.4, [HM.b, HM.st, HM.pk], L ? 6 : 3, { spd: 80, up: 30, life: 0.45, size: 2 }); }, 8); } });
});


var SK = { d: '#201628', rock: '#75403d', red: '#f2401a', hot: '#ff9a24', lit: '#fffaad' };
function skAxe(red) { return F6.bake('sk_ax' + (red ? 1 : 0), 176, 124, 20, 48, function (q) {      // 전투 도끼 (자루가 오른쪽으로 뻗고 날은 아래): 가죽 감은 자루, 금띠, 반달 날과 등의 송곳
  var i; q.lineJoin = 'round'; q.strokeStyle = red ? '#5a0a14' : '#1c1420'; q.lineWidth = 2.8; q.fillStyle = F6.lg(q, 0, -6, 0, 6, red ? [0, '#ffd88a', 1, '#e0401a'] : [0, '#c88a52', 0.5, '#8a5230', 1, '#4a2614']); q.fillRect(-14, -5, 156, 10); q.strokeRect(-14, -5, 156, 10); q.lineWidth = 1.6; for (i = 0; i < 9; i++) { q.beginPath(); q.moveTo(-8 + i * 7, -5); q.lineTo(-3 + i * 7, 5); q.stroke(); } q.lineWidth = 2.6; q.fillStyle = F6.lg(q, 0, -8, 0, 8, [0, '#fff0a8', 0.5, '#e8a830', 1, '#8a5210']); [[-19, 8], [60, 7], [138, 9]].forEach(function (b) { q.fillRect(b[0], -8, b[1], 16); q.strokeRect(b[0], -8, b[1], 16); }); q.fillStyle = F6.lg(q, 0, -44, 0, -4, red ? [0, '#fff2c0', 1, '#ff5a1e'] : [0, '#e8eef8', 1, '#5a667e']); q.beginPath(); q.moveTo(92, -6); q.quadraticCurveTo(100, -28, 112, -45); q.quadraticCurveTo(118, -26, 130, -6); q.closePath(); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, 0, 4, 0, 72, red ? [0, '#a8161e', 0.5, '#ff5a1e', 0.72, '#ffc04a', 1, '#fffbd0'] : [0, '#3c4660', 0.45, '#6e7c98', 0.7, '#b8c4d8', 0.74, '#ffffff', 1, '#d8e2f2']); q.beginPath(); q.moveTo(90, 5); q.quadraticCurveTo(84, 30, 52, 44); q.quadraticCurveTo(76, 73, 112, 74); q.quadraticCurveTo(146, 72, 168, 42); q.quadraticCurveTo(138, 30, 132, 5); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = red ? '#fff6c8' : '#ffb84a'; q.lineWidth = 2; q.beginPath(); q.moveTo(97, 12); q.quadraticCurveTo(94, 32, 74, 43); q.quadraticCurveTo(110, 56, 146, 42); q.quadraticCurveTo(127, 31, 125, 12); q.closePath(); q.stroke(); q.fillStyle = '#ff5a1e'; q.beginPath(); q.moveTo(111, 15); q.lineTo(119, 27); q.lineTo(111, 41); q.lineTo(103, 27); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = '#ffffff'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(60, 47); q.quadraticCurveTo(82, 68, 112, 69); q.quadraticCurveTo(140, 67, 158, 45); q.stroke();
}, 2.4); }
X.kind('f6_skland', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 달아오른 저녁: 검붉은 어둠과 떠오르는 불티
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), on = G.io(t / 0.3) * (1 - G.io((t - p.last - 0.8) / 1.1)), i, k, tm = V.calmN ? 0 : t; if (on <= 0) return; g.save(); g.globalAlpha *= on * 0.68; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, [0, '#3a1420', 0.5, '#5e2418', 1, '#220c14']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); G.glow(g, x, y + 4, 120, '#ff5a1e', on * 0.36, 0.66); k = u01(t / p.b0); if (k < 1) for (i = 0; i < 12; i++) { var a = i * PI / 6 + 0.2, r = 150 * (1 - k) + 24; G.streak(g, x + cos(a) * (r + 44), y + sin(a) * (r + 44) * 0.7, x + cos(a) * r, y + sin(a) * r * 0.7, 2.8, i % 2 ? SK.lit : SK.hot, k * 0.8); } if (!V.lite) for (i = 0; i < 26; i++) { k = (tm * (0.4 + 0.3 * hs(i, 3)) + hs(i, 4)) % 1; G.glow(g, v.x0 + v.w * hs(i, 5) + 8 * sin(tm * 3 + i), v.y1 - v.h * k, 2.4 + 2 * hs(i, 6), i % 3 ? SK.hot : SK.lit, on * sin(PI * k)); }
} });
X.kind('stark_axe', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 첫 박자 전엔 들어 올리고, 다음 박자까지는 박혔던 날을 뽑아 다시 든다
  var G = K.G; if (!G) return; var t = p.t - p.hit, q = p.done ? 0 : u01(t / p.span), lift = p.done ? 0 : G.out((q - (p.hit ? 0.2 : 0)) / 0.36), drop = u01((q - 0.66) / 0.34), up = lift * (1 - drop * drop), a = (p.hit ? 0 : -0.95 * (1 - lift)) - up * 2.3, shadow = p.big && (p.done || p.n === 2), s = (shadow ? 0.92 : p.big ? 0.72 : 0.84), al = p.done ? 1 - u01((t - 0.3) / 0.28) : 1, i; if (al <= 0) return; if (!V.calmN && !p.hit) a += 0.03 * sin(t * 49); g.save(); g.translate(x, y - 8 - 10 * up); if (p.vert) g.rotate(p.vert * 1.35 * (1 - up)); g.scale(p.flip, 1); if (drop > 0 || p.hit && t < 0.13) { var tr = drop > 0 ? drop : 1 - t / 0.13, a1 = drop > 0 ? a : 0, R = 158 * s; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { g.globalAlpha = tr * [0.5, 0.7, 0.9][i]; g.fillStyle = [SK.red, SK.hot, SK.lit][i]; var sw = (drop > 0 ? 2.3 * drop * drop : 1.9) * (1 - 0.22 * i); g.beginPath(); g.arc(0, 0, R * (1 - 0.03 * i), a1 + 0.3 - sw, a1 + 0.3); g.quadraticCurveTo(cos(a1 + 0.3 - sw * 0.5) * R * (0.56 + 0.1 * i), sin(a1 + 0.3 - sw * 0.5) * R * (0.56 + 0.1 * i), cos(a1 + 0.3 - sw) * R * (1 - 0.03 * i), sin(a1 + 0.3 - sw) * R * (1 - 0.03 * i)); g.fill(); } g.restore(); } if (shadow) { g.save(); g.rotate(a - 0.16 * up); F6.put(g, skAxe(1), 0, 0, 0, s * 1.34, null, al * 0.62 * (p.done ? 1 : lift), true); g.restore(); } g.rotate(a); if (up > 0.5) { var c = 110 * s; G.glow(g, c, 34 * s, 70 * s, SK.hot, 0.8 * up); } F6.put(g, skAxe(0), 0, 0, 0, s, null, al); if (up > 0.5) F6.put(g, skAxe(1), 0, 0, 0, s, null, 0.5 * up * (0.6 + 0.4 * sin(time * 30)), true); g.restore();
} });
X.kind('stark_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쪼개진 골짜기: 들린 흙 가장자리, 검은 벽, 끓는 쇳물
  var G = K.G; if (!G) return; var t = p.t, L = p.len * 16 + (p.fin ? 16 : 4), z = G.out(t / 0.15), n = 18, j, c, tm = V.calmN ? 0 : t, al = p.fin ? 1 - G.io((t - 2.3) / (p.dur - 2.3)) : fade(f, 0.7), hot = 1 - u01((t - 0.9) / 1.9), h = (p.fin ? (p.big ? 31 : 27) : 17), W1, W2; function sh(j, sd) { return sin(PI * 0.5 * Math.min(1, 0.12 + Math.min(j * 0.8, n - j) * 0.24)) * (0.66 + 0.6 * hs(j, sd)); } y += 7; g.save(); g.translate(x, y); g.rotate(p.a); for (c = 0; c < 7; c++) { W1 = h * z * [1.7, 1.24, 1.1, 0.94, 0.66, 0.44, 0.2][c]; g.globalAlpha = al * (c === 0 ? 0.5 : c > 3 ? hot * (c === 4 ? 1 : 0.8 + 0.2 * sin(tm * 12 + c)) : 1); if (g.globalAlpha <= 0) continue; g.fillStyle = ['#140806', '#c8885a', '#8a5038', '#1c0a0e', '#b81e14', '#ff8a1e', '#fff6b0'][c]; W2 = c > 3 ? c : 0; g.beginPath(); for (j = 0; j <= n; j++) g.lineTo(4 + L * z * j / n, -W1 * sh(j, 3 + W2)); for (j = n; j >= 0; j--) g.lineTo(4 + L * z * j / n, W1 * sh(j, 11 + W2)); g.fill(); } g.globalAlpha = al; for (j = 2; j < n && p.fin && z > 0.95; j += 2) { var s = j % 4 ? 1 : -1, bx = 4 + L * z * j / n, by = s * h * 1.1 * sh(j, s > 0 ? 11 : 3), l = 15 + 22 * hs(j, 6); g.strokeStyle = '#1c0a0e'; g.lineWidth = 3; g.beginPath(); g.moveTo(bx, by * 0.9); g.lineTo(bx + 7, by + s * l * 0.5); g.lineTo(bx + 3, by + s * l); g.stroke(); if (hot > 0.2) { g.strokeStyle = SK.hot; g.lineWidth = 1.2; g.stroke(); } } g.restore(); G.glow(g, x + cos(p.a) * L * 0.55, y + sin(p.a) * L * 0.55, L * 0.72, SK.red, al * hot * 0.6, 0.72); if (!p.lite && hot > 0.15) for (j = 1; j < 6; j++) { var d = L * z * j / 6; G.fire(g, x + cos(p.a) * d, y + sin(p.a) * d, 9, (20 + 15 * hs(j, 5)) * hot, G.t(V, time), j, 0.85 * al * hot, [SK.red, SK.hot, SK.lit]); }
} });
X.kind('stark_vent', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 골짜기 끝의 분출: 화면을 뚫는 불기둥, 솟구치는 바위
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), up = G.out(t / 0.14), wn = u01((t - 0.55) / (p.dur - 0.55)), H = (p.big ? y - v.y0 + 30 : Math.min(176, y - v.y0 + 10)) * up, w = (p.big ? 32 : 25) * (1 - 0.7 * wn), i, k, tm = V.calmN ? 0.4 : t; y += 6; for (i = 0; i < 4; i++) { var W1 = w * [1.5, 1.1, 0.7, 0.34][i], n = 24, j; g.save(); g.globalCompositeOperation = i ? 'source-over' : 'lighter'; g.globalAlpha *= (1 - wn) * [0.5, 0.95, 1, 1][i]; g.fillStyle = F6.lg(g, 0, y, 0, y - H, [0.1, ['#ff5a1e', '#d8281a', '#ff8a1e', '#fff6b0'][i], 1, ['#ff2a0a00', '#e8401a30', '#ffb02a40', '#ffe48a60'][i]]); g.beginPath(); g.ellipse(x, y + 2, W1 * 1.5, W1 * 0.56, 0, 0, PI); for (j = 1; j <= n; j++) g.lineTo(x - W1 * (1.5 - 0.7 * Math.sqrt(j / n)) * (1 + 0.16 * sin(j * 0.9 - tm * 22 + i)), y + 2 - H * j / n); for (j = n; j >= 1; j--) g.lineTo(x + W1 * (1.5 - 0.7 * Math.sqrt(j / n)) * (1 + 0.16 * sin(j * 1 - tm * 24 + i + 2)), y + 2 - H * j / n); g.fill(); g.restore(); } if (t < 0.12) G.glow(g, x, y - 8, 130, '#fffbe0', (1 - t / 0.12) * 0.75); k = t / 0.85; if (k < 1) { G.ring(g, x, y + 2, 16 + (p.big ? 128 : 104) * G.out(k), SK.lit, (1 - k) * (1 - k), { w: 10 * (1 - k) + 1, sq: 0.66 }); G.debris(g, x, y, k, 5, '#8a5038', { n: p.lite ? 8 : 20, r: 112, h: 96, s: 5.8, dark: '#1c0a0e' }); G.sparks(g, x, y - 6, k, 8, SK.lit, { n: 24, r: 120, up: 1, len: 14, w: 2 }); for (i = 0; i < 8; i++) { var b = i * 0.8 + 0.3; G.dust(g, x + cos(b) * (44 + 56 * G.out(k)), y + 5 + sin(b) * (28 + 36 * G.out(k)), k, i + 2, 0.75 * (1 - k * k), i % 3 === 0, ['#3a2224', '#8a5a4a', '#e0a880']); } }
} });
both('stark', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('stark', big, { motion: big ? '두 번 찍고 온몸으로 내리찍기' : '도끼를 모아 직선으로 내리찍기',
    cast: function (c) { open(c).castPose(SK.red).pose('rise', B[0], 3).sfx('shout'); var o = c.o = c.e.from || [c.ux, c.uy]; c.lnd = c.fx('f6_skland', { x: o[0], y: o[1], b0: B[0], last: last, dur: last + 2.1 }); c.axe = c.fx('stark_axe', { x: o[0], y: o[1], flip: c.dx < -0.5 ? -1 : 1, vert: Math.round(c.dy) * (c.dx < -0.5 ? -1 : 1), hit: 0, span: B[0], big: big, dur: last + 0.7, battleOnly: true }); },
    beat: function (c, i, L) { var p = c.axe, T = c.tiles, z = T[T.length - 1], o = c.o; if (p && !p.done) { p.hit = p.t; p.done = !big || L; p.n = i + 1; if (p.done) p.dur = p.t + 0.62; else p.span = B[i + 1] - B[i]; } if (c.rift) c.rift.dur = 0; if (z) { c.rift = c.fx('stark_rift', { x: o[0], y: o[1], a: Math.atan2(z[1] - o[1], z[0] - o[0]), len: T.length, fin: L, big: big, lite: c.lite, dur: L ? 4 : 0.68, battleOnly: true }); if (L) c.fx('stark_vent', { x: z[0], y: z[1], big: big, lite: c.lite || c.calm, dur: 1.25, battleOnly: true }); }
      c.boom(L ? 'slam' : 'quakeHit').shake(L ? (big ? 0.6 : 0.52) : 0.3).stop(L ? 0.1 : 0.03); if (K.G) K.G.buzz(c, L ? [90, 40, 150] : 40); if (L) { c.boom('fireRoar').flash(SK.lit, 0.09).wash(SK.red, 0.08, 0.6); c.at(0.17, function (c2) { c2.shake(0.36); }); } c.hits(function (x, y) { c.burst(x, y, [SK.rock, SK.hot], L ? 6 : 3, { spd: 80, up: 60, grav: 160, life: 0.5, size: 2 }); }, 6); },
    cancel: function (c) { if (c.axe) c.axe.dur = 0; if (c.rift) c.rift.dur = 0; if (c.lnd) c.lnd.dur = c.lnd.t; } });
});

var FN = { v: '#b890ff', w: '#f6f0ff', d: '#5a30b0', dd: '#170c30' };
function fnSeal() { return F6.bake('fn_seal', 56, 56, 28, 28, function (q) {      // 마법진: 겹 고리, 여섯 모 별, 눈금과 작은 동그라미
  var i, an, pass; for (pass = 0; pass < 2; pass++) {
    q.strokeStyle = pass ? '#ffffff' : FN.v; q.globalAlpha = pass ? 0.95 : 0.55; var k = pass ? 0.8 : 2.6; if (!pass) { q.shadowColor = FN.v; q.shadowBlur = 8; } else q.shadowBlur = 0;
    q.lineWidth = k * 1.3; q.beginPath(); q.arc(0, 0, 24, 0, PI * 2); q.stroke(); q.lineWidth = k * 0.7; q.beginPath(); q.arc(0, 0, 20.5, 0, PI * 2); q.stroke(); q.beginPath(); q.arc(0, 0, 9, 0, PI * 2); q.stroke();
    q.lineWidth = k * 0.8; for (i = 0; i < 2; i++) { q.beginPath(); for (var j = 0; j < 3; j++) { an = i * PI / 3 + j * PI * 2 / 3 - PI / 2; q[j ? 'lineTo' : 'moveTo'](cos(an) * 20.5, sin(an) * 20.5); } q.closePath(); q.stroke(); }
    for (i = 0; i < 24; i++) { an = i * PI / 12; q.lineWidth = k * (i % 2 ? 0.5 : 1); q.beginPath(); q.moveTo(cos(an) * 21, sin(an) * 21); q.lineTo(cos(an) * 23.6, sin(an) * 23.6); q.stroke(); }
    for (i = 0; i < 6; i++) { an = i * PI / 3 + PI / 6; q.lineWidth = k * 0.7; q.beginPath(); q.arc(cos(an) * 14.6, sin(an) * 14.6, 2.3, 0, PI * 2); q.stroke(); } }
  q.globalAlpha = 1; q.globalCompositeOperation = 'destination-over'; q.fillStyle = F6.rg(q, 0, 0, 0, 25, [0, '#d8c0ff66', 0.6, '#8a5af044', 1, '#8a5af000']); q.beginPath(); q.arc(0, 0, 25, 0, PI * 2); q.fill();
}, 4); }
function fnBolt() { return F6.bake('fn_bolt', 120, 24, 108, 12, function (q) {      // 빛살 하나: 검보랏빛 껍질 속의 흰 심, 끝은 창처럼 뾰족하고 꼬리는 풀린다
  function shp(w, x0, x1) { q.beginPath(); q.moveTo(x0, 0); q.bezierCurveTo(-50, -w * 0.5, -22, -w, -8, -w * 0.94); q.quadraticCurveTo(2, -w * 0.6, x1, 0); q.quadraticCurveTo(2, w * 0.6, -8, w * 0.94); q.bezierCurveTo(-22, w, -50, w * 0.5, x0, 0); q.closePath(); }
  q.fillStyle = F6.lg(q, -106, 0, 11, 0, [0, '#3a1a9000', 0.6, '#4a22b0aa', 1, '#5a30c8']); shp(9.5, -106, 11); q.fill();
  q.fillStyle = F6.lg(q, -98, 0, 10, 0, [0, '#b890ff00', 0.5, '#b890ffcc', 1, '#dcc8ff']); shp(5.6, -98, 9.6); q.fill();
  q.fillStyle = F6.lg(q, -86, 0, 8, 0, [0, '#ffffff00', 0.45, '#ffffffdd', 1, '#ffffff']); shp(2.9, -86, 8); q.fill();
}, 3); }
function fnGroove() { return F6.bake('fn_groove', 128, 20, 0, 10, function (q) {      // 땅의 홈: 그을린 띠, 파인 골, 양옆으로 밀린 흙의 밝은 턱, 바닥에 남은 빛
  var i, y; q.fillStyle = F6.lg(q, 0, -10, 0, 10, [0, '#0c061800', 0.25, '#0c0618a0', 0.5, '#0c0618f0', 0.75, '#0c0618a0', 1, '#0c061800']); q.fillRect(0, -10, 128, 20);
  for (i = 0; i < 46; i++) { y = (i % 2 ? 1 : -1) * (3.4 + 2.6 * hs(i, 3)); q.fillStyle = i % 3 ? '#2a1c44' : '#8a78b0'; q.globalAlpha = 0.75; q.beginPath(); q.ellipse(hs(i, 1) * 128, y, 2 + 2.2 * hs(i, 5), 0.9 + 0.5 * hs(i, 6), (hs(i, 7) - 0.5) * 0.7, 0, PI * 2); q.fill(); }
  q.globalAlpha = 1; q.fillStyle = F6.lg(q, 0, -3, 0, 3, [0, '#8a5af000', 0.5, '#b890ff', 1, '#8a5af000']); q.fillRect(0, -3, 128, 6); q.fillStyle = '#f0e6ffcc'; q.fillRect(0, -0.5, 128, 1); q.globalCompositeOperation = 'destination-in'; q.fillStyle = F6.lg(q, 0, 0, 128, 0, [0, '#00000000', 0.22, '#000000', 0.8, '#000000', 1, '#00000060']); q.fillRect(0, -10, 128, 20);
}, 3); }
function fnRay() { return F6.bake('fn_ray2', 128, 64, 0, 32, function (q) {      // 굵은 줄기: 어두운 껍질, 보랏빛 몸, 흰 심. 위아래 끝은 풀리고 앞머리는 둥글게 벌어진다
  q.beginPath(); q.moveTo(0, -5); q.quadraticCurveTo(6, -31, 26, -31); q.lineTo(128, -31); q.lineTo(128, 31); q.lineTo(26, 31); q.quadraticCurveTo(6, 31, 0, 5); q.closePath(); q.fillStyle = F6.lg(q, 0, -31, 0, 31, [0, '#3a1a9000', 0.1, '#3a1a90b0', 0.2, '#6a3ad8', 0.29, '#b890ff', 0.36, '#f0e4ff', 0.42, '#ffffff', 0.58, '#ffffff', 0.64, '#f0e4ff', 0.71, '#b890ff', 0.8, '#6a3ad8', 0.9, '#3a1a90b0', 1, '#3a1a9000']); q.fill();
}, 2); }

function fnPlan(p) {
  var S = [], i, k, n = p.to.length, M = p.seals; for (i = 0; i < p.at.length - 1; i++) { for (k = 0; k < n; k++) S.push({ at: p.at[i] - 0.06 + k * 0.014, id: p.to[k], j: hs(i * 7 + k, 3) - 0.5 }); for (k = 0; k < (p.big ? 4 : 3); k++) S.push({ at: p.at[i] - 0.045 + k * 0.024, m: (k * 2 + i * 3 + (k > 1 ? 1 : 0)) % M, j: 1 }); }
  if (!p.big) for (k = 0; k < M; k++) S.push({ at: p.last - 0.05 + Math.abs(k - (M - 1) / 2) * 0.012, m: k, j: 1, fat: 1 }); return S;
}
function fnLane(p, m) { return (m - (p.seals - 1) / 2) * 15; }
function fnSealAt(p, x, y, m, t) { var z = p.big ? K.G.io((t - p.last + 0.4) / 0.28) : 0, l = fnLane(p, m), lx = -20 - 0.16 * Math.abs(l), a = p.a, b = p.an == null ? a : p.an, X0 = x + cos(a) * lx - sin(a) * l, Y0 = y - 7 + sin(a) * lx + cos(a) * l; return [X0 + (x + cos(b) * 15 - X0) * z, Y0 + (y - 8 + sin(b) * 15 - Y0) * z]; }
function fnPath(V, p, s, x, y) { if (s.o) return s.o; var q = s.id != null && F6.pos(V, p, s.id), a = p.a, M = p.seals, o, tx, ty, m, back; if (!q) { o = fnSealAt(p, x, y, s.m, 0); s.an = a + fnLane(p, s.m) * 0.0009 * (s.fat ? 0 : 1); return (s.o = [o[0], o[1], s.an, 90]); }
  tx = (q[0] - x) * cos(a) + (q[1] - 8 - y + 7) * sin(a); ty = -(q[0] - x) * sin(a) + (q[1] - 8 - y + 7) * cos(a); back = tx < 4; m = Math.max(0, Math.min(M - 1, Math.round(ty / 15 + (M - 1) / 2 + s.j * 0.9))); s.m = m; o = fnSealAt(p, x, y, m, 0); if (back) { o = [o[0] + cos(a) * 44, o[1] + sin(a) * 44]; s.m = -1; } s.an = Math.atan2(q[1] - 8 - o[1], q[0] - o[0]); return (s.o = [o[0], o[1], s.an, Math.hypot(q[0] - o[0], q[1] - 8 - o[1])]); }
X.kind('fn_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, dk = G.io(t / 0.2) * (1 - G.io((t - last - 0.3) / 1.1)), S = p.plan, i, P, al = F6.cool(t - last, p.dur - last), n = 0, tm = G.t(V, time), q, e;
  if (dk > 0) { g.save(); g.globalAlpha *= dk * 0.5; g.fillStyle = '#160c2c'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); }
  for (i = 0; i < S.length; i++) { q = t - S[i].at; if (q < 0.03 || !S[i].an || (i % 3 && !S[i].fat) || ++n > (V.lite ? 5 : 11)) continue; P = S[i]; e = u01(q / 0.16); g.save(); g.globalAlpha *= al * (P.fat ? 0.95 : 0.7); g.translate(P.o[0] + cos(P.an) * 40, P.o[1] + sin(P.an) * 40 + 12); g.rotate(P.an); g.scale(e * 2.1, P.fat ? 0.95 : 0.6); F6.put(g, fnGroove(), 0, 0); g.restore(); }
  if (p.big && t > last) { q = t - last; e = u01(q / 0.14); g.save(); g.globalAlpha *= al; g.translate(x + cos(p.an || p.a) * 24, y + sin(p.an || p.a) * 24 + 4); g.rotate(p.an || p.a); g.scale(e * 2.4, 2.5); F6.put(g, fnGroove(), 0, 0); g.restore(); }
  if (t > last && !V.lite) for (i = 0; i < 12; i++) { var z = (tm * 0.35 + hs(i, 2)) % 1, d = 30 + hs(i, 4) * 170, a = (p.big ? p.an || p.a : (S[(i * 5) % S.length].an || p.a)), wx = x + cos(a) * d - sin(a) * (hs(i, 6) - 0.5) * 24, wy = y + sin(a) * d + cos(a) * (hs(i, 6) - 0.5) * 24 - z * 26; G.glow(g, wx, wy, 3.4, i % 3 ? FN.v : FN.w, al * sin(PI * z) * 0.9); }      // 홈에서 떠오르는 마력의 가루
} });
X.kind('fn_volley', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, tm = G.t(V, time), M = p.seals; if (p.an == null) p.an = p.a; var S = p.plan, i, m, o, q, P, k, sc, fl, hx, d, A = fnSeal(), B0 = fnBolt(), T, e;
  for (m = 0; m < M; m++) { o = fnSealAt(p, x, y, m, t); k = V.calmN ? 1 : G.back(u01((t - Math.abs(m - (M - 1) / 2) * 0.03) / 0.2)); q = 1 - u01((t - last - 0.25) / 0.45); if (q <= 0 || t <= Math.abs(m - (M - 1) / 2) * 0.03) continue; fl = 0; for (i = 0; i < S.length; i++) if (S[i].m === m && t >= S[i].at && t - S[i].at < 0.1) fl = 1 - (t - S[i].at) / 0.1;
    sc = 0.4 * k * (1 + fl * 0.2); if (p.big) { e = G.io((t - last + 0.4) / 0.28); if (e >= 1 && m) continue; sc *= 1 + e * (m === 0 ? 3.1 : 0.6); }
    g.save(); g.translate(o[0], o[1]); g.rotate(p.big && t > last - 0.3 ? p.an : p.a); g.scale(0.42 * sc, sc); g.rotate(tm * 2.2 * (m % 2 ? -1 : 1) + m); F6.put(g, A, 0, 0, 0, 1, 1, q); if (fl > 0) F6.put(g, A, 0, 0, 0, 1.05, 1.05, fl, true); g.restore(); G.glow(g, o[0], o[1], 14 * sc, FN.v, q * (0.35 + 0.5 * fl)); if (fl > 0.3) G.glow(g, o[0], o[1], 7, '#ffffff', fl); }
  for (i = 0; i < S.length; i++) { q = t - S[i].at; if (q < 0 || q > 0.5) continue; P = fnPath(V, p, S[i], x, y); d = 30 + Math.pow(q / 0.15, 0.9) * 210; sc = S[i].fat ? 1.05 : S[i].id == null ? 0.5 : 0.66;
    if (d < 330) { g.save(); g.translate(P[0], P[1]); g.rotate(P[2]); g.beginPath(); g.rect(0, -40, 460, 80); g.clip(); F6.put(g, B0, d, 0, 0, sc * 1.5, sc, 1); g.restore(); }
    e = 1 - q / (S[i].fat ? 0.5 : 0.26); if (e > 0) { hx = Math.min(330, d); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= e * 0.75; g.strokeStyle = S[i].fat ? FN.w : FN.v; g.lineWidth = (S[i].fat ? 5 : 1.5) * e; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(P[0] + cos(P[2]) * hx, P[1] + sin(P[2]) * hx); g.stroke(); g.restore(); }      // 지나간 길의 잔광
    if (S[i].id != null && d > P[3]) { T = F6.pos(V, p, S[i].id); k = u01((q - P[3] / 1400) / 0.34); if (T && k < 1) { G.glow(g, T[0], T[1] - 8, 15 * (1 - k * 0.4), FN.v, (1 - k) * 0.8); g.save(); g.translate(T[0], T[1] - 8); g.rotate(P[2]); g.scale(0.4, 1); G.ring(g, 0, 0, 5 + 15 * G.out(k), FN.v, (1 - k), { w: 1.6, sq: 1 }); g.restore(); if (!V.lite && i % 2 === 0) { g.save(); g.translate(T[0], T[1] - 8); g.rotate(P[2]); G.sparks(g, 6, 0, k, i, FN.w, { n: 4, r: 24, up: 0, grav: 0, len: 7 }); g.restore(); } } } }      // 꿰뚫은 자리: 빛살의 방향으로 선 고리
  if (p.big) { T = F6.pos(V, p, p.top) || [x + cos(p.a) * 60, y]; if (t < last) p.an = Math.atan2(T[1] - y, T[0] - x); var C = fnSealAt(p, x, y, 0, last), an = p.an; q = (t - last + 0.34) / 0.34;
    if (q > 0 && q < 1) { G.glow(g, C[0], C[1], 30 * q, FN.v, q); for (i = 0; i < 10; i++) { k = (q * 1.6 + i / 10) % 1; var a2 = i * 2.4; G.streak(g, C[0] + cos(a2) * 60 * (1 - k), C[1] + sin(a2) * 60 * (1 - k), C[0] + cos(a2) * 44 * (1 - k), C[1] + sin(a2) * 44 * (1 - k), 1.6, FN.v, k * 0.9); } G.orb(g, C[0] + cos(an) * 8, C[1] + sin(an) * 8, 7 * q, FN.v, 1); }
    q = (t - last + 0.03) / 0.75; if (q > 0 && q < 1) { p.g.an = an; e = Math.min(1, q * 14) * (q < 0.45 ? 1 : Math.pow(1 - (q - 0.45) / 0.55, 1.5)); var L2 = 340 * u01(q * 9), w = 15 * e * (V.calmN ? 1 : 1 + 0.06 * sin(time * 60)); g.save(); g.translate(C[0], C[1]); g.rotate(an);
      F6.put(g, fnRay(), 0, 0, 0, L2 / 128, w / 15, Math.min(1, e * 1.5)); g.globalCompositeOperation = 'lighter';
      for (i = 0; i < 2; i++) { g.strokeStyle = i ? FN.w : FN.v; g.globalAlpha = e * 0.9; g.lineWidth = 1.8; g.beginPath(); for (k = 0; k <= 64; k++) g[k ? 'lineTo' : 'moveTo'](16 + k * L2 / 64, sin(k * 0.25 - time * 34 + i * PI) * w * 1.7); g.stroke(); }      // 굵은 줄기를 감고 도는 두 가닥
      g.restore(); G.glow(g, T[0], T[1] - 8, 46, FN.v, e); G.glow(g, T[0], T[1] - 8, 20, '#ffffff', e * 0.8); k = u01(q * 1.3); g.save(); g.translate(T[0], T[1] - 8); g.rotate(an); g.scale(0.42, 1); for (i = 0; i < 3; i++) { m = u01(k * 1.4 - i * 0.2); if (m > 0 && m < 1) G.ring(g, i * 46, 0, 12 + 60 * G.out(m), i ? FN.v : FN.w, 1 - m, { w: 5 * (1 - m) + 1, sq: 1 }); } g.restore(); if (!V.lite) G.sparks(g, T[0], T[1] - 8, q, 4, FN.w, { n: 18, r: 70, up: 0.2, len: 12, w: 1.8 }); } }
} });
function fnWing() { return F6.bake('fn_wing', 124, 168, 8, 92, function (q) {      // 커다란 나비의 오른쪽 날개 두 장: 보랏빛 유리, 짙은 가장자리와 맥, 흰 점
  function up() { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(8, -46, 50, -92, 104, -84); q.bezierCurveTo(116, -62, 104, -24, 74, -4); q.bezierCurveTo(50, 8, 20, 8, 0, 0); q.closePath(); } function lo() { q.beginPath(); q.moveTo(0, 2); q.bezierCurveTo(26, 4, 62, 6, 76, 26); q.bezierCurveTo(80, 46, 64, 58, 52, 56); q.bezierCurveTo(50, 66, 44, 74, 38, 72); q.bezierCurveTo(32, 60, 8, 40, 0, 2); q.closePath(); } var i;
  [lo, up].forEach(function (path, k) { q.fillStyle = F6.rg(q, 4, 0, 4, k ? 124 : 84, [0, '#fff8ff', 0.22, '#d8b8ff', 0.55, '#8a50e8', 0.85, '#3a1a90', 1, '#160838']); path(); q.fill(); q.save(); path(); q.clip(); q.strokeStyle = '#180a40'; q.lineWidth = 8; path(); q.stroke(); q.strokeStyle = '#f0e0ff'; q.lineWidth = 1.1; for (i = 0; i < 6; i++) { var a = k ? -1.35 + i * 0.25 : 0.2 + i * 0.22, L = k ? 130 : 88; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(cos(a - 0.16) * L * 0.5, sin(a - 0.16) * L * 0.5, cos(a) * L, sin(a) * L); q.stroke(); } q.restore(); q.strokeStyle = '#c8a0ff'; q.lineWidth = 1.3; path(); q.stroke(); });
  q.fillStyle = '#ffffff'; [[97, -76], [104, -64], [102, -50], [95, -36], [84, -22], [70, 30], [68, 42], [56, 51]].forEach(function (o, i) { q.beginPath(); q.arc(o[0], o[1], i < 5 ? 2.6 : 2, 0, PI * 2); q.fill(); });
}, 2); }

X.kind('z6_moth', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.1) / 1.1), op = G.back(u01((t - 0.1) / 0.5)), i, fl = V.calmN ? 0.9 : 0.72 + 0.28 * cos(t * 4.2), W = fnWing(); y -= 30 + 16 * G.io(t / 2.4); g.save(); g.globalAlpha *= al; G.glow(g, x, y, 150, FN.v, 0.6 * u01(t / 0.3), 0.8); if (p.big && op > 0) { var o2 = G.back(u01((t - 0.45) / 0.5)), f2 = V.calmN ? 0.95 : 0.8 + 0.2 * cos(t * 3.1 + 1); [-1, 1].forEach(function (s) { g.save(); g.translate(x, y - 22); g.scale(s * f2 * o2, o2); F6.put(g, W, 2, 0, -0.16, 1.34, 1.34, 0.5); g.restore(); }); G.glow(g, x, y - 20, 170, '#ffffff', 0.16 * o2); } if (op > 0) { [-1, 1].forEach(function (s) { g.save(); g.translate(x, y); g.scale(s * fl * op, op); F6.put(g, W, 2, 0, 0, 0.94, 0.94); g.restore(); });
    g.fillStyle = '#12082c'; g.strokeStyle = '#d8b8ff'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y + 6, 4, 27 * op, 0, 0, PI * 2); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 1, y - 20 * op); g.quadraticCurveTo(x - 8, y - 42 * op, x - 21, y - 47 * op); g.moveTo(x + 1, y - 20 * op); g.quadraticCurveTo(x + 8, y - 42 * op, x + 21, y - 47 * op); g.stroke(); G.glow(g, x - 21, y - 47 * op, 6, '#ffffff', 0.9); G.glow(g, x + 21, y - 47 * op, 6, '#ffffff', 0.9); }
  for (i = 0; i < (V.lite ? 5 : p.big ? 30 : 15); i++) { var z = (tm * 0.3 + i / (p.big ? 30 : 15)) % 1, b = i * 2.4 + z * 5, r = 34 + (p.big ? 96 : 66) * z, bx = x + cos(b) * r, by = y + 52 - 130 * z + sin(b) * r * 0.25, k = 0.35 + 0.65 * Math.abs(sin(tm * 11 + i * 2)), a = sin(PI * z), h = 0.1 + 0.05 * hs(i, 3); [-1, 1].forEach(function (s) { g.save(); g.translate(bx, by); g.rotate(0.3 * sin(b)); g.scale(s * k, 1); F6.put(g, W, 0, 0, 0, h, h, a); g.restore(); }); }
  if (!V.lite) G.embers(g, x, y + 30, 210, 120, tm, 3, '#e8d0ff', 18, al); g.restore();
} });
both('fern', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('fern', big, { motion: big ? '빛살을 비처럼 쏟고 굵은 한 줄기로 끝내기' : '같은 빛살을 멈추지 않고 쏘기',
    cast: function (c) { open(c).castPose(FN.v).sfx('magic').sfx('runeTick'); var to = F6.aims(c, 4), o; if (!to.length) return; o = { to: to, top: F6.top(c, to), at: B.slice(), last: last, big: big, a: c.ang, seals: big ? 8 : 6 }; o.plan = fnPlan(o);
      o.g = c.fx('fn_ground', { x: c.ux, y: c.uy, to: to, plan: o.plan, last: last, big: big, a: o.a, dur: last + 4.2 }); c.fx('fn_volley', { x: c.ux, y: c.uy, to: to, top: o.top, at: o.at, plan: o.plan, last: last, big: big, a: o.a, seals: o.seals, g: o.g || {}, dur: last + 1.1 }); if (K.G) K.G.buzz(c, 14);
      if (big) { c.at(0.02, function (c2) { c2.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '흥.', s: cos(c.ang) < 0 ? -1 : 1, dur: 0.7 }); }); c.at(last - 0.34, function (c2) { c2.sfx('chant'); }); } },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'zap' : i % 2 ? 'arrow' : 'magic').shake(L ? (big ? 0.5 : 0.3) : 0.1).stop(L ? (big ? 0.1 : 0.05) : 0); if (G) G.buzz(c, L ? [70, 30, 130] : 14);
      if (L) { c.boom('thunderBig').flash(FN.w, big ? 0.1 : 0.06).wash(FN.v, big ? 0.08 : 0.04, 0.5); if (big) c.at(0.15, function (c2) { c2.shake(0.3); }); { var w = F6.one(c); c.at(0.35, function (c2) { c2.sfx('magic').sfx('holy').shake(0.18).flash('#e8d8ff', 0.05); c2.fx('z6_moth', { x: w.x, y: w.y, big: big, dur: big ? 3.8 : 3.3 }); if (G) G.buzz(c2, [20, 40, 30, 40, 50]); }); } } } });
});


var FR = { w: '#f4f8ff', b: '#bfe0ff', d: '#5a6a9a', n: '#1a2350', f: '#7fb4ff', fd: '#3f6fd8', y: '#ffe9a8' }, frCv = null, frFl = null;
function frSigil() {
  if (frCv) return frCv;
  var cv = document.createElement('canvas'), q, i, j, an, pass, lw; cv.width = cv.height = 192; q = cv.getContext('2d'); q.translate(96, 96); q.lineJoin = 'round'; q.globalCompositeOperation = 'lighter';
  for (pass = 0; pass < 2; pass++) {
    q.strokeStyle = pass ? '#ffffff' : FR.b; q.globalAlpha = pass ? 1 : 0.5; lw = pass ? 1.8 : 6;
    q.lineWidth = lw * 1.4; q.beginPath(); q.arc(0, 0, 87, 0, PI * 2); q.stroke();
    q.lineWidth = lw; q.beginPath(); q.arc(0, 0, 76, 0, PI * 2); q.stroke(); q.beginPath(); q.arc(0, 0, 40, 0, PI * 2); q.stroke(); q.beginPath(); q.arc(0, 0, 11, 0, PI * 2); q.stroke();
    for (i = 0; i < 24; i++) { an = i / 24 * PI * 2; q.beginPath(); q.moveTo(cos(an) * (i % 2 ? 81 : 78), sin(an) * (i % 2 ? 81 : 78)); q.lineTo(cos(an) * 86, sin(an) * 86); q.stroke(); }
    for (i = 0; i < 2; i++) { q.beginPath(); for (j = 0; j < 4; j++) { an = j / 4 * PI * 2 + i * PI / 4; q[j ? 'lineTo' : 'moveTo'](cos(an) * 76, sin(an) * 76); } q.closePath(); q.stroke(); }
    for (i = 0; i < 8; i++) { an = i / 8 * PI * 2 + PI / 8; q.beginPath(); q.arc(cos(an) * 58, sin(an) * 58, 5.5, 0, PI * 2); q.stroke(); }
  }
  return (frCv = cv);
}

function frSig(g, x, y, r, rot, a, sx, sy, pre) {
  if (!(a > 0) || !(r > 0.5) || typeof document === 'undefined') return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, a); g.imageSmoothingEnabled = true; g.translate(x, y); if (pre) g.rotate(pre); g.scale(sx == null ? 1 : sx, sy == null ? 1 : sy); g.rotate(rot || 0);
  g.drawImage(frSigil(), -r, -r, r * 2, r * 2); g.restore();
}
function frFlower() {
  if (frFl) return frFl;
  var cv = document.createElement('canvas'), q, i, an, pass; cv.width = cv.height = 40; q = cv.getContext('2d'); q.translate(20, 20);
  for (pass = 0; pass < 3; pass++) for (i = 0; i < 5; i++) {
    an = i / 5 * PI * 2 - PI / 2; q.save(); q.rotate(an); q.fillStyle = pass === 0 ? '#1c2a66' : pass === 1 ? FR.fd : FR.f;
    q.beginPath(); q.ellipse(pass === 2 ? 9.5 : 9, 0, pass === 0 ? 9.5 : pass === 1 ? 8 : 5.6, pass === 0 ? 6.5 : pass === 1 ? 5.2 : 3.2, 0, 0, PI * 2); q.fill(); q.restore();
  }
  q.fillStyle = '#ffffff'; for (i = 0; i < 5; i++) { an = i / 5 * PI * 2 - PI / 2; q.beginPath(); q.arc(cos(an) * 12, sin(an) * 12, 1.5, 0, PI * 2); q.fill(); }
  q.fillStyle = '#b8862a'; q.beginPath(); q.arc(0, 0, 4.2, 0, PI * 2); q.fill(); q.fillStyle = FR.y; q.beginPath(); q.arc(-0.6, -0.6, 2.8, 0, PI * 2); q.fill();
  return (frFl = cv);
}

X.kind('fr_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, R = p.big ? 40 : 31, k = V.calmN ? 1 : G.back(u01(t / 0.32)), a = Math.min(1, t * 9) * u01((p.dur - t) / 0.7), tm = G.t(V, time), pl = 0.8 + 0.2 * sin(tm * 5);
  g.save(); g.globalAlpha *= a; y += 4;
  G.soft(g, x, y, R * 1.5 * k, FR.n, 0.55, 0.5);
  G.glow(g, x, y, R * 1.2 * k, FR.b, 0.3 * pl, 0.5);
  if (p.big) { G.crack(g, x, y - 4, R * 0.95 * k, 4, 0.7, FR.b); frSig(g, x, y, R * 1.45 * k, -tm * 0.5, 0.5, 1, 0.46); }
  frSig(g, x, y, R * k, tm * 0.8 + t, 0.95 * pl, 1, 0.46);
  if (t < 0.5) G.ring(g, x, y, R * (0.4 + 1.5 * out(t / 0.5)), FR.w, Math.pow(1 - t / 0.5, 2), { w: 2.4 });
  if (!V.lite) G.embers(g, x, y + 4, R * 2, R * 1.6, tm * 1.2, 7, FR.w, p.big ? 14 : 9, 0.9);
  g.restore();
} });

X.kind('fr_aura', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, a = Math.min(1, t * 10) * u01((1 - f) / 0.4), top = V.cam.y - 20, H = Math.max(120, y - top), k = V.calmN ? 1 : G.back(u01(t / 0.2)), tm = G.t(V, time), i, q, an, d;
  g.save(); g.globalAlpha *= a;
  G.pillar(g, x, y + 5, 15 * k * (1 + 0.08 * sin(tm * 26)), H * k, FR.b, 0.75);
  G.pillar(g, x, y + 5, 6 * k, H * k, '#ffffff', 0.7);
  for (i = 0; i < 3; i++) { q = (t * 1.6 + i / 3) % 1; G.ring(g, x, y + 4 - q * 70, 15 - 5 * q, FR.w, (1 - q) * 0.8, { w: 1.4 }); }      // 타고 오르는 고리
  if (t < 0.45) G.ring(g, x, y + 5, 12 + 86 * out(t / 0.45), FR.w, Math.pow(1 - t / 0.45, 2), { w: 4 * (1 - t / 0.45) + 1 });      // 밀려 나가는 기운
  if (!V.lite) for (i = 0; i < 9; i++) {      // 떠오르는 잔돌
    an = hs(i, 2) * PI * 2; d = 13 + 22 * hs(i, 3); q = u01(t * (0.9 + hs(i, 5)));
    g.save(); g.translate(x + cos(an) * d, y + 8 + sin(an) * d * 0.45 - q * (16 + 30 * hs(i, 7))); g.rotate(i + tm * (i % 2 ? 2 : -2)); g.globalAlpha *= 1 - q * 0.5;
    g.fillStyle = FR.n; g.fillRect(-2.2, -2.2, 4.4, 4.4); g.fillStyle = FR.d; g.fillRect(-1.6, -1.6, 3.2, 3.2); g.fillStyle = FR.b; g.fillRect(-1.6, -1.6, 3.2, 1.1); g.restore();
  }
  g.restore();
} });

X.kind('fr_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, w = V.vu[p.uid]; if (!G || (w && (w.gone || (w.u && w.u.dead)))) return;
  var k = V.calmN ? 1 : G.back(u01(f / 0.45)), a = 1 - u01((f - 0.5) / 0.5);
  y -= 5;
  G.glow(g, x, y, 9 * k, FR.b, 0.6 * a, 0.62);
  G.ring(g, x, y, 3 + 11 * out(f), FR.w, (1 - f) * (1 - f), { w: 1.4, sq: 0.62 });
  if (f < 0.5) G.flare(g, x, y, 6 + 9 * f, FR.w, 1 - f / 0.5, f * 3);
  if (!V.lite) G.sparks(g, x, y, f, (p.sd || 1) + 3, FR.w, { n: 5, r: 13, up: 0.7, len: 4 });
} });

X.kind('fr_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = follow(V, p), k = out(u01(f / 0.3)), a = 1 - u01((f - 0.4) / 0.6), x0 = x + p.s * 6, y0 = y - 10;
  G.beam(g, x0, y0, x0 + (q[0] - x0) * k, y0 + (q[1] - 8 - y0) * k, 1.5, FR.b, a, time);
  if (f > 0.25) G.hit(g, q[0], q[1] - 8, 10, (f - 0.25) / 0.75, FR.b, 3);
} });

X.kind('fr_gate', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var q = follow(V, p), t = f * p.dur, gx = x + p.s * 2, gy = y - 10, ang = Math.atan2(q[1] - 8 - gy, q[0] - gx), tt = t - p.fire, ch = u01(t / p.fire), k = V.calmN ? 1 : G.back(u01(t / 0.3)), R = (p.big ? 19 : 15) * k * (tt > 0 ? 1 + 0.35 * Math.max(0, 1 - tt / 0.18) : 1), a = tt > 0 ? u01(1 - (tt - 0.25) / (p.dur - p.fire - 0.25)) : Math.min(1, t * 8), tm = G.t(V, time), i, an, d;
  gx += cos(ang) * 13; gy += sin(ang) * 13; p.gx = gx; p.gy = gy;
  g.save(); g.globalAlpha *= a;
  G.glow(g, gx, gy, R * 1.2, FR.b, 0.25 + 0.25 * ch);
  frSig(g, gx, gy, R, tm * 3 + t * 2, 1, 0.36, 1, ang);
  if (tt < 0) {
    if (!V.lite) for (i = 0; i < 10; i++) { an = hs(i, 3) * PI * 2; d = (30 + 22 * hs(i, 5)) * (1 - ((ch * 1.6 + hs(i, 7)) % 1)); G.glow(g, gx + cos(an) * d, gy + sin(an) * d * 0.8, 2.2, i % 2 ? FR.w : FR.b, 0.8 * ch); }
    G.lines(g, gx, gy, 6 + 22 * (1 - ch), 14 + 40 * (1 - ch), 12, 5, FR.w, 0.2 + 0.5 * ch, 0.9);
    G.orb(g, gx, gy, 1.5 + (p.big ? 7 : 5.5) * ch, FR.b, 0.6 + 0.4 * ch);
    if (ch > 0.8) G.flare(g, gx, gy, 8 + 40 * (ch - 0.8), '#ffffff', (ch - 0.8) / 0.2, 0.3);
  }
  g.restore();
} });

X.kind('fr_beam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var q = follow(V, p), t = f * p.dur, x0 = x + p.s * 2, y0 = y - 10, x1 = q[0], y1 = q[1] - 8, ang = Math.atan2(y1 - y0, x1 - x0), L, W0 = p.w, head = out(u01(t / 0.07)), wd = W0 * (t < 0.1 ? 0.6 + 0.55 * t / 0.1 : 1.15 - 1.06 * G.io(u01((t - 0.32) / 0.5))), a = u01((p.dur - t) / 0.18), tm = G.t(V, time), i, d, r, s, nx, ny, A, pass, j, on;
  x0 += cos(ang) * 13; y0 += sin(ang) * 13; L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)); nx = -sin(ang); ny = cos(ang);
  var ex = x0 + cos(ang) * L * head, ey = y0 + sin(ang) * L * head;
  g.save(); g.globalAlpha *= a;
  g.save(); g.strokeStyle = FR.n; g.globalAlpha *= 0.4; g.lineCap = 'round'; g.lineWidth = wd * 3.4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(ex, ey); g.stroke(); g.restore();      // 어두운 테: 밝은 풀밭 위에서도 흰 줄기가 읽힌다
  G.beam(g, x0, y0, ex, ey, wd, FR.b, 1, tm);
  if (!V.lite && t < 0.75) {      // 줄기를 감는 두 가닥 (앞으로 도는 쪽만)
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; A = g.globalAlpha;
    for (pass = 0; pass < 2; pass++) {
      g.beginPath();
      for (s = 0; s < 2; s++) { on = false; for (j = 0; j <= 22; j++) { d = j / 22 * L * head; r = d * 0.16 - tm * 16 + s * PI; if (cos(r) < -0.2) { on = false; continue; } i = sin(r) * (wd * 1.5 + 3); if (on) g.lineTo(x0 + cos(ang) * d + nx * i, y0 + sin(ang) * d + ny * i); else { g.moveTo(x0 + cos(ang) * d + nx * i, y0 + sin(ang) * d + ny * i); on = true; } } }
      g.strokeStyle = pass ? '#ffffff' : FR.b; g.lineWidth = pass ? 0.9 : 2.6; g.globalAlpha = A * (pass ? 0.95 : 0.55) * (1 - u01((t - 0.45) / 0.3)); g.stroke();
    }
    g.restore();
  }
  for (i = 0; i < 3; i++) {      // 줄기를 따라 퍼지는 고리 (줄기에 가로로 선 타원)
    s = u01((t - i * 0.05) / 0.45); if (s <= 0 || s >= 1) continue; d = L * (0.12 + 0.26 * i) * out(s) + 6; r = (W0 * 1.6 + 5) * (0.5 + out(s)) * (1 + i * 0.25);
    g.save(); g.translate(x0 + cos(ang) * d, y0 + sin(ang) * d); g.rotate(ang); g.scale(0.32, 1); G.ring(g, 0, 0, r, FR.w, (1 - s) * (1 - s), { w: 2.2, sq: 1 }); g.restore();
  }
  if (t < 0.2) G.flare(g, x0, y0, W0 * 3 + 14 * t, '#ffffff', 0.8 * (1 - t / 0.2), 0.3);
  if (head >= 1) {      // 닿은 자리
    s = u01((t - 0.07) / 0.55);
    G.hit(g, x1, y1, W0 * 2.6 + 8, s, FR.b, 9);
    G.ring(g, x1, q[1] + 4, 6 + (W0 * 4 + 14) * out(s), FR.w, (1 - s) * (1 - s), { w: 2.6 });
    if (t < 0.4) G.glow(g, x1, y1, W0 * 3 + 8, '#ffffff', 0.7 * (1 - t / 0.4));
    if (!V.lite) { G.sparks(g, x1, y1, s, 4, FR.w, { n: 12, r: 26 + W0 * 2, up: 0.5, len: 7 }); G.debris(g, x1, q[1] + 2, s, 6, '#7a8a6a', { n: 7, r: 24, h: 16, s: 2.4 }); }
  }
  if (!V.lite && t > 0.3) for (i = 0; i < 9; i++) { d = hs(i, 3) * L; s = u01((t - 0.3 - 0.3 * hs(i, 5)) / 0.4); if (s > 0 && s < 1) G.flare(g, x0 + cos(ang) * d + nx * (hs(i, 7) - 0.5) * 10, y0 + sin(ang) * d + ny * (hs(i, 7) - 0.5) * 10 - 6 * s, 3.5, FR.w, sin(PI * s), i); }      // 남아 반짝이는 빛가루
  g.restore();
} });

X.kind('fr_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var q = follow(V, p), t = f * p.dur, tt = p.at != null ? V.gclk - p.at : -1; if (p.at != null && p.pin) q = p.pin;      // 꽂히는 때와 자리는 마지막 박자가 적어 준다 (밀려난 대상을 따라가지 않는다)
  var px = q[0], py = q[1] + 4, top = V.cam.y - 24, sy = Math.max(top + 44, py - 118), k = V.calmN ? 1 : G.back(u01(t / 0.3)), tm = G.t(V, time), wane, H, w, i, j, s, yy, an, on, A, pass;
  g.save();
  if (tt < 0) {
    s = u01(t / p.hit); g.globalAlpha *= 1 - u01((t - p.hit - 0.25) / 0.3);      // 끝내 꽂히지 않으면 (중단) 조용히 스러진다
    G.glow(g, px, sy, 46 * k, FR.b, 0.45);
    frSig(g, px, sy, 40 * k, tm * 2.4, 1, 1, 0.34); frSig(g, px, sy + 13, 24 * k, -tm * 3, 0.8, 1, 0.34);
    G.beam(g, px, sy + 6, px, py - 6, 0.7, FR.b, 0.35 + 0.4 * s, tm);
    G.ring(g, px, py, 34 - 22 * s, FR.w, 0.3 + 0.5 * s, { w: 1.2 + s });
    if (!V.lite) G.lines(g, px, sy, 12 + 40 * (1 - s), 26 + 60 * (1 - s), 14, 3, FR.w, 0.25 + 0.5 * s, 0.4);
  } else {
    wane = u01((tt - 0.55) / 0.6); H = py - top; w = 21 * (V.calmN ? 1 : G.back(u01(tt / 0.1))) * (1 - 0.85 * wane * wane) * (1 + 0.06 * sin(tm * 30));
    if (wane < 1) {
      frSig(g, px, sy, 40 * (1 + 0.2 * (1 - u01(tt / 0.2))), tm * 2.4, 1 - wane, 1, 0.34);
      G.soft(g, px, py, 40, FR.n, 0.5 * (1 - wane), 0.5);
      G.pillar(g, px, py, w * 1.5, H * 1.02, FR.b, 0.7 * (1 - wane * 0.6)); G.pillar(g, px, py, w, H * 1.02, FR.w, 1 - wane * 0.5); G.pillar(g, px, py, w * 0.5, H * 1.02, '#ffffff', 1);
      if (!V.lite) {      // 기둥을 감아 내려오는 두 가닥
        g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; A = g.globalAlpha;
        for (pass = 0; pass < 2; pass++) {
          g.beginPath();
          for (s = 0; s < 2; s++) { on = false; for (j = 0; j <= 18; j++) { yy = j / 18 * H; an = yy * 0.09 + tm * 12 + s * PI; if (cos(an) < -0.25) { on = false; continue; } if (on) g.lineTo(px + sin(an) * (w * 0.9 + 3), py - yy); else { g.moveTo(px + sin(an) * (w * 0.9 + 3), py - yy); on = true; } } }
          g.strokeStyle = pass ? '#ffffff' : FR.b; g.lineWidth = pass ? 1 : 3; g.globalAlpha = A * (pass ? 0.95 : 0.6) * (1 - wane); g.stroke();
        }
        g.restore();
      }
    }
    if (tt < 0.7) { s = tt / 0.7; G.ring(g, px, py, 10 + 70 * out(s), FR.w, (1 - s) * (1 - s), { w: 6 * (1 - s) + 1 }); if (tt > 0.08) G.ring(g, px, py, 8 + 52 * out((tt - 0.08) / 0.62), FR.b, (1 - s) * 0.8, { w: 2.4 }); }
    G.crack(g, px, py - 4, 26 * out(u01(tt / 0.15)), 7, 0.6 * (1 - u01((tt - 0.8) / 0.6)));
    if (tt < 0.18) G.glow(g, px, py - 10, 70, '#ffffff', (1 - tt / 0.18) * 0.9);
    if (!V.lite) { if (tt < 0.6) { G.debris(g, px, py, tt / 0.6, 8, '#7a8a6a', { n: 11, r: 44, h: 26, s: 2.8 }); G.sparks(g, px, py - 8, tt / 0.6, 12, FR.w, { n: 12, r: 34, up: 0.9, grav: -6, len: 3.5, w: 1 }); } G.embers(g, px, py + 10, 60, H * 0.8, tm * 2.6, 19, FR.w, 14, 1 - u01((tt - 0.9) / 0.5)); }
  }
  g.restore();
} });

X.kind('fr_bloom', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || typeof document === 'undefined') return;
  var t = f * p.dur, a = Math.min(1, t * 6) * u01((p.dur - t) / 0.7), n = V.lite ? 8 : p.ring ? 18 : 14, tm = G.t(V, time), i, q, px, py, k, s, an, d, im = frFlower();
  g.save(); g.globalAlpha *= a; y += 6;
  for (i = 0; i < n; i++) {
    if (p.ring) { an = (i + hs(i, 3) * 0.7) / n * PI * 2; d = (i % 3 ? 26 : 14) + 10 * hs(i, 5); px = x + cos(an) * d; py = y + sin(an) * d * 0.5; }
    else { q = (i + 0.5) / n; px = x + p.hx * (1 - q) + (hs(i, 3) - 0.5) * 12; py = y + p.hy * (1 - q) + (hs(i, 5) - 0.5) * 9; }
    if (!i || i % 3 === 0) G.soft(g, px, py, p.ring ? 15 : 11, '#10140c', 0.4 * (1 - u01((t - 0.5) / 1.2)), 0.5);      // 그을린 자리 (꽃이 피며 가려진다)
    k = u01((t - p.wait - i * 0.05) / 0.3); if (k <= 0) continue; k = V.calmN ? 1 : G.back(k); s = (3.1 + 1.6 * hs(i, 7)) * k;
    g.fillStyle = '#2e6a3a'; g.fillRect(px - 0.5, py - 1, 1, 3 * k);
    g.save(); g.translate(px, py - 2.5 * k); g.scale(1, 0.72); g.rotate(hs(i, 9) * 2 + sin(tm * 1.6 + i) * 0.12); g.imageSmoothingEnabled = true; g.drawImage(im, -s, -s, s * 2, s * 2); g.restore();
    if (k < 1) G.glow(g, px, py - 2, 5, FR.w, (1 - k) * 0.8);
  }
  if (!V.lite && t > p.wait) G.drift(g, p.ring ? x : x + p.hx * 0.5, (p.ring ? y : y + p.hy * 0.5) + 6, p.ring ? 84 : Math.abs(p.hx) + 40, 56, tm, 23, [FR.f, FR.w, '#a8ccff'], p.ring ? 16 : 11, u01((t - p.wait) / 0.4), { s: 1.7, fall: 0.22, sway: 5 });
  g.restore();
} });
both('frieren', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('frieren', big, { motion: big ? '숨겨 둔 마력으로 진을 여섯 펴기' : '공중에 마법진 넷을 펴고 빛살',
    cast: function (c) {
      open(c).dim(big ? last - 0.35 : 0.35).castPose(FR.b).sfx('holy'); c.frS = c.dx < 0 ? -1 : 1;
      c.fx('fr_floor', { x: c.ux, y: c.uy, big: big, dur: last + 1.3 });
      if (big) { c.fx('fr_aura', { x: c.ux, y: c.uy, dur: 1.05 }); c.shake(0.2).boom('shieldUp'); }
      c.light(c.ux, c.uy, 34, FR.b, 0.55, B[0] + 0.2); K.G.buzz(c, big ? [24, 40, 24, 40, 24] : 16);
    },
    beat: function (c, i, L) {
      var t = tgt(c), s = c.frS || 1, fire = B[1] - B[0];
      if (i === 0) {
        c.sfx('magic').shake(0.08); K.G.buzz(c, 16);
        c.fx('fr_shot', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, s: s, dur: 0.3 });
        c.fx('fr_gate', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, s: s, fire: fire, big: big, dur: fire + 0.7 });
        if (!big) c.fx('p3_fr_rings', { x: t.x, y: t.y, go: fire, dur: fire + 1.9 });
        c.burst(t.x, t.y - 0.4, [FR.w, FR.b], 5, { spd: 60, up: 24, life: 0.35, size: 2 });
        c.at(fire * 0.45, function (c2) { c2.sfx('charge'); K.G.buzz(c2, [10, 50, 10, 50, 10]); });
        return;
      }
      if (i === 1) {
        c.fx('fr_beam', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, s: s, w: big ? 4.4 : 3.7, dur: 1 });
        if (!big) c.fx('p3_fr_field', { x: c.ux, y: c.uy, a: Math.atan2(t.y - c.uy, t.x - c.ux), len: Math.hypot(t.x - c.ux, t.y - c.uy) * 16, d: 0.3, dur: 3.6 });
        else c.fx('fr_bloom', { x: t.x, y: t.y, hx: (c.ux - t.x) * 16 + s * 18, hy: (c.uy - t.y) * 16, wait: 0.45, dur: big ? 3 : 2.7 });
        if (big) c.frSky = c.fx('fr_sky', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, hit: B[2] - B[1], dur: B[2] - B[1] + 1.5 });
        c.boom(L ? 'thunder' : 'zap').sfx('zap').flash(W, 0.08).wash(FR.b, 0.06, 0.6).light(t.x, t.y, 40, FR.w, 0.8, 0.45).shake(L ? 0.32 : 0.24).stop(0.06);
        c.burst(t.x, t.y - 0.4, [FR.w, FR.b], 10, { spd: 90, up: 34, life: 0.45, size: 2 }); K.G.buzz(c, L ? [80, 40, 150] : [50, 30, 60]);
        return;
      }
      if (c.frSky) { c.frSky.at = c.V.gclk; c.frSky.pin = [t.x * 16 + 8, t.y * 16 + 4]; }
      c.fx('p3_trace', { x: t.x, y: t.y, key: 'p3_meadow', open: 0.7, rc: '#e8f4ff', d: 0.15, dur: 3.9 }); c.fx('p3_fr_gates', { x: t.x, y: t.y, d: 0.05, dur: 3.9 });      // 그림은 sk2_3e 의 p3_ 조각
      c.boom('thunder').sfx('holy').flash(W, 0.1).wash(FR.b, 0.1, 0.8).light(t.x, t.y, 44, FR.w, 0.85, 0.6).shake(0.45).stop(0.08);
      c.burst(t.x, t.y - 0.4, [FR.w, FR.b, FR.f], 14, { spd: 100, up: 60, life: 0.6, size: 2 }); K.G.buzz(c, [80, 40, 150, 40, 120]);
      [0.2, 0.4].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.26 - 0.08 * j); }); });
    } });
});


var HT = { y: '#ffd23a', w: '#fff8d8', d: '#a8802a', dd: '#5a4210' };
function htGlass() { return F6.bake('ht_glass', 250, 250, 125, 125, function (q) {      // 색유리 창: 가운데 꽃, 꽃잎 열둘, 둘레의 아치 스물넷. 납 테와 유리마다 다른 빛깔
  var C = ['#ffb83a', '#e8503a', '#3a8ae0', '#4ab86a', '#b05ad0', '#ffe07a', '#38b8c8'], i, an, w, n; q.lineWidth = 2.2; q.strokeStyle = '#3a2408';
  function pane(path, c, x, y, r) { q.beginPath(); path(); q.closePath(); q.fillStyle = F6.rg(q, x, y, 0, r, [0, '#ffffffe0', 0.3, c + 'e0', 1, c + '90']); q.fill(); q.stroke(); }
  n = 24; for (i = 0; i < n; i++) { an = i / n * PI * 2; w = PI / n * 0.94; (function (a) { pane(function () { q.arc(0, 0, 90, a - w, a + w); q.quadraticCurveTo(cos(a + w * 0.9) * 112, sin(a + w * 0.9) * 112, cos(a) * 119, sin(a) * 119); q.quadraticCurveTo(cos(a - w * 0.9) * 112, sin(a - w * 0.9) * 112, cos(a - w) * 90, sin(a - w) * 90); }, C[i % 2 ? 2 : (i / 2) % 7], cos(a) * 102, sin(a) * 102, 17); })(an); }
  n = 12; for (i = 0; i < n; i++) { an = i / n * PI * 2; w = PI / n * 0.95; (function (a) { pane(function () { q.arc(0, 0, 86, a - w, a + w); q.arc(0, 0, 60, a + w, a - w, true); }, C[(i * 3) % 7], cos(a) * 73, sin(a) * 73, 24); pane(function () { q.moveTo(cos(a) * 24, sin(a) * 24); q.quadraticCurveTo(cos(a + w * 1.2) * 44, sin(a + w * 1.2) * 44, cos(a) * 58, sin(a) * 58); q.quadraticCurveTo(cos(a - w * 1.2) * 44, sin(a - w * 1.2) * 44, cos(a) * 24, sin(a) * 24); }, C[i % 2 ? 0 : 1], cos(a) * 42, sin(a) * 42, 18); })(an); }
  for (i = 0; i < 6; i++) { an = i / 6 * PI * 2; (function (a) { pane(function () { q.moveTo(0, 0); q.arc(0, 0, 21, a - 0.52, a + 0.52); }, C[i % 2 ? 4 : 5], cos(a) * 12, sin(a) * 12, 13); })(an); } q.strokeStyle = '#c89a3a'; q.lineWidth = 2.6; [121.5, 88, 59.5, 22].forEach(function (r) { q.beginPath(); q.arc(0, 0, r, 0, PI * 2); q.stroke(); });
  q.globalCompositeOperation = 'destination-in'; q.fillStyle = F6.rg(q, 0, 0, 0, 124, [0, '#000', 0.86, '#000000e0', 1, '#00000060']); q.fillRect(-125, -125, 250, 250);
}, 2); }
function htCup() { return F6.bake('ht_cup', 74, 92, 37, 20, function (q) {      // 금잔 (원점이 입의 가운데): 둥근 몸, 보석 띠, 마디 진 기둥, 굽
  function gold(x0, x1) { return F6.lg(q, x0, 0, x1, 0, [0, '#6a4408', 0.14, '#c8902a', 0.3, '#fff2b8', 0.42, '#f0c048', 0.62, '#b87c1c', 0.84, '#e8b848', 1, '#5a3806']); } q.strokeStyle = '#2c1a04'; q.lineWidth = 1.8;
  q.fillStyle = gold(-20, 20); q.beginPath(); q.ellipse(0, 64, 20, 5.4, 0, 0, PI * 2); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-15, 62); q.quadraticCurveTo(-4, 58, -3.4, 40); q.lineTo(3.4, 40); q.quadraticCurveTo(4, 58, 15, 62); q.closePath(); q.fill(); q.stroke(); q.fillStyle = gold(-8, 8); q.beginPath(); q.ellipse(0, 46, 8, 5, 0, 0, PI * 2); q.fill(); q.stroke();
  q.fillStyle = gold(-30, 30); q.beginPath(); q.moveTo(-29, 0); q.bezierCurveTo(-29, 24, -17, 39, 0, 40); q.bezierCurveTo(17, 39, 29, 24, 29, 0); q.closePath(); q.fill(); q.stroke(); q.save(); q.clip(); q.fillStyle = '#7a4c0cd0'; q.fillRect(-30, 11, 60, 9); q.strokeStyle = '#ffe9a0'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(-30, 11); q.lineTo(30, 11); q.moveTo(-30, 20); q.lineTo(30, 20); q.stroke(); [['#e03048', -19], ['#3a90e8', -6.5], ['#e03048', 6.5], ['#3ab868', 19]].forEach(function (j) { q.fillStyle = F6.rg(q, j[1] - 1, 14.4, 0, 4, [0, '#ffffff', 0.35, j[0], 1, '#200808']); q.beginPath(); q.arc(j[1], 15.5, 3.4, 0, PI * 2); q.fill(); }); for (var i = -4; i <= 4; i++) { q.strokeStyle = '#8a5a12'; q.lineWidth = 1; q.beginPath(); q.moveTo(i * 5.6, 22); q.quadraticCurveTo(i * 4, 33, 0, 40); q.stroke(); } q.restore();
  q.fillStyle = '#4a2c06'; q.beginPath(); q.ellipse(0, 0, 29, 7, 0, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, -24, 0, 24, 0, [0, '#ffb82a', 0.5, '#fff4b0', 1, '#ffa81a']); q.beginPath(); q.ellipse(0, 1.4, 25, 5.2, 0, 0, PI * 2); q.fill(); q.strokeStyle = '#ffe9a0'; q.lineWidth = 1.2; q.beginPath(); q.ellipse(0, 0, 28.4, 6.6, 0, PI * 0.05, PI * 0.95); q.stroke();
}, 3); }
X.kind('f6_htglass', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 비친 색유리의 빛
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, v = F6.view(V), on = G.io(t / 0.35), al = F6.cool(t - last, p.dur - last), dk = on * (1 - G.io((t - last - 0.5) / 1.3)), C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), pu = 0, i, tm = G.t(V, time); for (i = 0; i < p.at.length; i++) pu = Math.max(pu, t >= p.at[i] ? 1 - (t - p.at[i]) / 0.5 : 0);
  if (dk > 0) { g.save(); g.globalAlpha *= dk * 0.52; g.fillStyle = '#2a1a06'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, C[0], C[1], 135, HT.y, on * al * (0.3 + 0.35 * pu), 0.66);
  g.save(); g.translate(C[0], C[1] + 2); g.scale(1, 0.66); g.rotate((1 - G.out(t / 0.8)) * -0.9 + 0.13); var s = 0.94 * (0.8 + 0.2 * G.out(t / 0.5)); F6.put(g, htGlass(), 0, 0, 0, s, s, on * al * 0.66); F6.put(g, htGlass(), 0, 0, 0, s, s, on * al * (0.16 + 0.5 * pu), true); g.restore();
  if (!V.lite) for (i = 0; i < 16; i++) { var z = (tm * 0.22 + hs(i, 3)) % 1; G.glow(g, C[0] + (hs(i, 5) - 0.5) * 210 + sin(tm + i) * 5, C[1] + (hs(i, 7) - 0.5) * 120 - z * 34, 3.2, i % 4 ? HT.y : '#ffffff', sin(PI * z) * al * on); }
} });
X.kind('ht_drops', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, v = F6.view(V), C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), a = G.io(t / 0.25) * (1 - G.io((t - last - 0.45) / 0.5)), tm = G.t(V, time), i, j, k, q, z, e, n = p.at.length, cx = Math.max(v.x0 + 58, Math.min(v.x1 - 40, C[0] + 34)), cy = Math.max(v.top + 30, C[1] - 128), tilt = 0, S = p.big ? 0.98 : 0.8;
  for (i = 0; i < 4; i++) { var bx = C[0] - 92 + i * 52; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = F6.lg(g, 0, v.y0, 0, C[1] + 20, [0, '#ffe9a0', 0.7, '#ffd87055', 1, '#ffd87000']); g.globalAlpha *= (0.16 + 0.05 * sin(tm * 1.7 + i * 2)) * G.io(t / 0.4) * (1 - G.io((t - last - 1.2) / 1.2)); g.beginPath(); g.moveTo(bx + 66, v.y0); g.lineTo(bx + 92, v.y0); g.lineTo(bx + 34, C[1] + 20 + i * 6); g.lineTo(bx - 12, C[1] + 20 + i * 6); g.fill(); g.restore(); }      // 비스듬한 햇살
  for (i = 0; i < n; i++) { q = (t - p.at[i] + 0.24) / 0.46; if (q > 0 && q < 1) tilt = Math.max(tilt, sin(PI * Math.min(1, q * 1.1))); }
  p.to.forEach(function (id, m) { var P = F6.pos(V, p, id); if (!P) return; for (j = 0; j < n; j++) { var w = p.sz[j], t0 = p.at[j] - 0.2 + m * 0.012; q = (t - t0) / 0.2; if (q <= 0) continue; var x0 = cx - 27 * S, y0 = cy + 10, head = Math.min(1, q), tail = u01((t - t0 - 0.2) / 0.16); e = (t - p.at[j]) / 0.7;
      if (tail < 1) { g.save(); g.lineCap = 'round'; for (k = 0; k < 3; k++) { g.globalCompositeOperation = k ? 'lighter' : 'source-over'; g.strokeStyle = ['#8a5a10', HT.y, '#fffbe0'][k]; g.globalAlpha = a * [0.85, 0.9, 1][k]; g.lineWidth = w * [0.72, 0.5, 0.18][k]; g.beginPath(); for (i = 0; i <= 12; i++) { z = tail * tail + (head * head - tail * tail) * i / 12; g[i ? 'lineTo' : 'moveTo'](x0 + (P[0] - x0) * (1 - (1 - z) * (1 - z)) + sin(z * 9 + tm * 8) * 1.3, y0 + (P[1] - 4 - y0) * z * z); } g.stroke(); } g.restore(); }      // 잔에서 흘러내리는 금빛 줄기
      if (e > 0 && e < 1) { G.glow(g, P[0], P[1], w * 4.4, HT.y, (1 - e) * 0.7, 0.55); htCrown(g, P[0], P[1] + 1, w * 1.9, e); if (!V.lite) G.sparks(g, P[0], P[1] - 4, e, m + j * 5, HT.w, { n: 6, r: w * 3, up: 1.1, grav: 14, len: 4 }); } }
    q = (t - last - 0.1) / 1.6; if (q > 0 && q < 1) { G.ring(g, P[0], P[1] + 1, 12 + 3 * sin(tm * 5), HT.y, (1 - q * q) * 0.8, { w: 1.5 }); if (p.big) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - q * q) * 0.55; g.fillStyle = F6.rg(g, P[0], P[1] - 9, 8, 17, [0, '#ffd23a00', 0.8, '#ffd23a66', 1, '#fff4c0cc']); g.beginPath(); g.arc(P[0], P[1] - 9, 17, 0, PI * 2); g.fill(); g.restore(); } } });
  g.save(); g.translate(cx, cy + (1 - G.back(t / 0.3)) * -50 + sin(tm * 2.4) * 2); g.rotate(-tilt * 1.15); G.glow(g, 0, 14, 62, HT.y, 0.5 * a); F6.put(g, htCup(), 0, 0, 0, S, S, a); G.flare(g, -14 * S, 6, 9, '#ffffff', a * (0.5 + 0.5 * sin(tm * 4)), 0.4); g.restore();
  if (p.big) { q = (t - last) / 1.1; if (q > 0 && q < 1) { for (i = 0; i < 12; i++) { e = i / 12 * PI * 2 + 0.13; z = [C[0] + cos(e) * 110, C[1] + 2 + sin(e) * 73]; G.pillar(g, z[0], z[1], 7 * (1 - q * 0.6), 110 * G.out(q * 2.4) * (0.7 + 0.3 * (i % 2)), ['#ffb83a', '#ff6a50', '#5aa8ff', '#6ad88a'][i % 4], (1 - q) * 0.9); } G.ring(g, C[0], C[1] + 2, 24 + 110 * G.out(q), HT.w, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1, sq: 0.66 }); } }      // 창의 살마다 서는 빛
  else { q = (t - last) / 0.8; if (q > 0 && q < 1) G.ring(g, C[0], C[1] + 2, 20 + 105 * G.out(q), HT.w, (1 - q) * (1 - q), { w: 5 * (1 - q) + 1, sq: 0.66 }); }
} });
function htCrown(g, x, y, r, f) {      // 튀어 오른 술의 왕관: 뒤쪽 벽, 앞쪽 벽, 끝마다 방울
  var h = r * 1.15 * 4 * f * (1 - f) + 0.5, R = r * (0.5 + 0.7 * out(f)), n = 9, i, an, s, a = 1 - f * f; g.save(); g.globalAlpha *= a; for (s = 0; s < 2; s++) { g.fillStyle = s ? '#ffd23a' : '#b87c1c'; g.beginPath(); for (i = 0; i <= n * 2; i++) { an = (s ? 0 : PI) + i / (n * 2) * PI; g.lineTo(x + cos(an) * R * (1 + 0.16 * (i % 2)), y + sin(an) * R * 0.36 - (i % 2 ? h : h * 0.45)); } for (i = n * 2; i >= 0; i--) { an = (s ? 0 : PI) + i / (n * 2) * PI; g.lineTo(x + cos(an) * R * 0.86, y + sin(an) * R * 0.34); } g.fill(); }
  for (i = 0; i < n; i++) { an = i / n * PI * 2; g.fillStyle = i % 2 ? '#fff6c8' : '#ffd23a'; g.beginPath(); g.arc(x + cos(an) * R * 1.2, y + sin(an) * R * 0.42 - h * 1.35, 1.5 * (1 - f) + 0.4, 0, PI * 2); g.fill(); } g.restore(); }
both('heiter', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('heiter', big, { motion: big ? '금잔을 기울여 세 번 점점 크게 따르기' : '금잔을 기울여 금빛 축복을 따르기',
    cast: function (c) { open(c).castPose(HT.y).pose('sink', 0.25, 2).sfx('holy'); var to = allies(c); c.fx('f6_htglass', { x: c.ux, y: c.uy, to: to, at: B.slice(), last: last, dur: last + 4.2 }); c.fx('ht_drops', { x: c.ux, y: c.uy, to: to, at: B.slice(), last: last, sz: big ? [5, 7.4, 10.5] : [8, 6.4], big: big, dur: last + 2.5 }); if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { c.sfx('heal').sfx('mar_splash'); if (K.G) K.G.buzz(c, L ? [30, 30, 60] : 16); if (L) { c.flash(HT.w, 0.08).wash(HT.y, 0.06, 0.6).shake(big ? 0.2 : 0.12).sfx('holy'); if (big) c.sfx('shield'); } else c.shake(0.06); } });
});

var DK = { g: '#8ad8c8', w: '#e8f8f4', d: '#1a5a50' };
function dkBand(k) { return F6.bake('dk_band' + k, 200, 70, 100, 35, function (q) {      // 회오리 한 층: 흐르는 바람의 결, 앞쪽은 밝고 뒤쪽은 어둡다
  q.scale(1, 0.32); for (var i = 0; i < 52; i++) { var a = i * 2.4 + k, r = 74 + 22 * (hs(i, k + 2) - 0.5) * 2, L = 0.7 + 1.4 * hs(i, 3), j, n = 12; q.strokeStyle = i % 5 === 0 ? '#ffffff' : i % 3 === 0 ? '#1a5a50' : i % 2 ? '#8ad8c8' : '#c8f0e6'; for (j = 0; j < n; j++) { var b = a + L * j / n; q.globalAlpha = (j / n) * (0.45 + 0.5 * hs(i, 4)) * (sin(b) > 0 ? 1 : 0.5); q.lineWidth = 2 + 9 * hs(i, 5) * j / n; q.beginPath(); q.arc(0, 0, r, b, a + L * (j + 1.2) / n); q.stroke(); } }
}, 1.8); }
function dkGrass() { return F6.bake('dk_grass', 280, 196, 140, 98, function (q) {      // 소용돌이로 누운 풀: 안으로 감기는 풀잎 수백
  var i; q.fillStyle = F6.rg(q, 0, 0, 0, 1, [0, '#000', 1, '#000']); q.save(); q.scale(1, 0.7); q.fillStyle = F6.rg(q, 0, 0, 0, 138, [0, '#0a2414e8', 0.4, '#123a1cb0', 0.8, '#123a1c50', 1, '#123a1c00']); q.beginPath(); q.arc(0, 0, 138, 0, PI * 2); q.fill(); q.restore(); for (i = 0; i < 1500; i++) { var r = Math.sqrt(hs(i, 1)) * 134, a = i * 2.39996, t = a + PI / 2 + 0.55, L = 6 + 7 * hs(i, 3), x = cos(a) * r, y = sin(a) * r * 0.7, dx = cos(t) * L, dy = sin(t) * L * 0.7; q.globalAlpha = Math.min(1, (1 - r / 136) * 2.2) * 0.9; q.strokeStyle = ['#0e3a1a', '#2e8a3a', '#7ad86a', '#c8f8a0', '#1e6a2c'][i % 5]; q.lineWidth = 1.5; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + dx * 0.5, y + dy * 0.5 - 1.6, x + dx, y + dy); q.stroke(); }
}, 2); }
function dkBit(k) { return F6.bake('dk_bit' + k, 50, 70, 25, 40, function (q) {      // 감겨 도는 것: 0 잎 · 1 돌 · 2 뿌리째 뽑힌 나무
  q.strokeStyle = '#12201a'; q.lineWidth = 1.3; if (k === 0) { q.beginPath(); q.moveTo(-9, 0); q.quadraticCurveTo(-2, -7, 10, 0); q.quadraticCurveTo(-2, 7, -9, 0); q.fillStyle = F6.lg(q, 0, -5, 0, 5, [0, '#c8f88a', 0.5, '#5ab84a', 1, '#1e6a2c']); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-9, 0); q.lineTo(7, 0); q.stroke(); } else if (k === 1) { q.beginPath(); [[-10, 2], [-6, -8], [4, -10], [11, -2], [8, 8], [-3, 10]].forEach(function (p) { q.lineTo(p[0], p[1]); }); q.closePath(); q.fillStyle = F6.lg(q, -6, -9, 6, 9, [0, '#e0dcd0', 0.45, '#9a958a', 1, '#46423c']); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-6, -8); q.lineTo(-1, 0); q.lineTo(11, -2); q.moveTo(-1, 0); q.lineTo(-3, 10); q.stroke(); }
  else { q.fillStyle = F6.lg(q, -4, 0, 4, 0, [0, '#a8764a', 0.5, '#7a4e2a', 1, '#3a2210']); q.beginPath(); q.moveTo(-3.4, -8); q.lineTo(-4.4, 16); q.quadraticCurveTo(-10, 20, -13, 27); q.quadraticCurveTo(-5, 22, -2, 22); q.lineTo(0, 29); q.lineTo(3, 22); q.quadraticCurveTo(8, 22, 13, 26); q.quadraticCurveTo(8, 18, 4.4, 16); q.lineTo(3.4, -8); q.fill(); q.stroke(); [['#14482a', 17], ['#2e8a3a', 14.6], ['#7ad86a', 9]].forEach(function (c, n) { q.fillStyle = c[0]; for (var i = 0; i < 6; i++) { q.beginPath(); q.arc(cos(i * 1.05) * c[1] * 0.56 - n * 2, -19 + sin(i * 1.05) * c[1] * 0.5 - n * 2.4, c[1] * 0.56, 0, PI * 2); q.fill(); } }); }
}, 2.8); }
X.kind('dk_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.last, on = G.io(t / 0.25) * (1 - G.io((q - 0.4) / 1.2)), al = F6.cool(q, p.dur - p.last), T = F6.pos(V, p, p.tid) || [x, y + 6], e = G.out(t / 0.55), S = p.big ? 1 : 0.82, i; if (!p.T) p.T = [T[0], T[1]]; T = p.T; if (on > 0) { g.save(); g.globalAlpha *= on * 0.5; g.fillStyle = '#0a241e'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); }
  g.save(); g.beginPath(); g.ellipse(T[0], T[1] + 2, 142 * S * e + 1, 100 * S * e + 1, 0, 0, PI * 2); g.clip(); F6.put(g, dkGrass(), T[0], T[1] + 2, 0, S, null, al); g.restore(); if (q < 0.2) for (i = 0; i < 5; i++) { var r = ((1 - (t * 1.3 + i / 5) % 1)); G.ring(g, T[0], T[1] + 2, 20 + 118 * S * r, DK.g, (1 - r) * 0.8 * on, { w: 2, sq: 0.68 }); } if (q > 0 && p.big) { G.soft(g, T[0], T[1] + 2, 44, '#06120c', 0.85 * al, 0.6); G.crack(g, T[0], T[1] - 2, 58 * G.out(q / 0.12), 5, 0.9 * al, '#ffb84a'); }
} });
X.kind('dk_twist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), T = F6.pos(V, p, p.tid) || [x, y + 6], q = t - p.last, up = G.out(t / 0.42), a = 1 - G.io(q / (p.big ? 0.3 : 0.5)), n = 10, i, k, z, H, S = (p.big ? 1.08 : 0.86), tm = V.calmN ? t * 0.3 : t, D = [], bust = q > 0 ? G.out(q / 0.5) : 0; if (!p.T) p.T = [T[0], T[1]]; x = p.T[0]; y = p.T[1] + 4; H = (y - v.y0 + 30) * up;
  function ax(z) { return x + sin(z * 4.4 - tm * 5) * 13 * z * S; } function rad(z) { return (0.16 + 0.9 * Math.pow(z, 0.8)) * S * (1 + bust * 1.4); }
  for (k = 0; k < (V.lite ? 10 : 26); k++) { z = (hs(k, 2) + tm * (0.22 + 0.16 * hs(k, 3))) % 1; D.push([z, k * 2.4 + tm * (11 - 4 * z), k % 9 === 4 ? 2 : k % 3 === 0 ? 1 : 0, k]); }
  function bits(front) { D.forEach(function (d) { var s = sin(d[1]); if ((s > 0) !== front) return; var R = 96 * rad(d[0]) * 1.06, px = ax(d[0]) + cos(d[1]) * R, py = y - d[0] * H + s * R * 0.3, sc = (d[2] === 2 ? 0.6 : d[2] ? 0.52 : 0.72) * (0.85 + 0.25 * s), al = a * Math.min(1, t * 5) * sin(PI * Math.min(1, d[0] * 1.1 + 0.08)); F6.put(g, dkBit(d[2]), px, py, d[1] * 1.3 + d[3], sc, null, al); }); }
  if (a > 0) { bits(false); for (i = 0; i < n; i++) { z = (i + 0.5) / n; var R = rad(z), r = tm * (15 - 6 * z) + i * 1.3; g.save(); g.translate(ax(z), y - z * H); g.scale(R * (1 + 0.07 * sin(r)), R * 0.94 + 0.2); g.scale(cos(r) < 0 ? -1 : 1, 1); F6.put(g, dkBand(i % 3), 0, 0, 0, 1, 1, a * 0.72); if (i % 3 === 1) { g.scale(-1, 1); F6.put(g, dkBand((i + 1) % 3), 0, 0, 0, 0.95, 1, a * 0.6 * Math.abs(cos(r * 0.6)), true); } g.restore(); } bits(true); }
  for (i = 0; i < p.at.length - (p.big ? 1 : 0); i++) { k = (t - p.at[i]) / 0.3; if (k <= 0 || k >= 1) continue; var an = i * 2.2 + 0.4; T = F6.pos(V, p, p.tid) || [x, y]; G.slash(g, T[0], T[1] - 8, an, 34 * S, k, DK.w, { arc: 2.7, w: 0.34, dir: i % 2 ? 1 : -1 }); G.slash(g, T[0], T[1] - 8, an + PI, 26 * S, k, DK.g, { arc: 2.3, w: 0.3, dir: i % 2 ? 1 : -1 }); G.glow(g, T[0], T[1] - 8, 30, DK.g, (1 - k) * 0.7); G.sparks(g, T[0], T[1] - 8, k, i, '#ffffff', { n: 7, r: 32, up: 0.5, len: 8 }); }
  if (!p.big) { if (q > 0) { k = q / 0.7; if (k < 1) { G.ring(g, x, y, 24 + 110 * G.out(k), DK.w, (1 - k) * (1 - k), { w: 8 * (1 - k) + 1, sq: 0.66 }); for (i = 0; i < 9; i++) { an = i / 9 * PI * 2; G.streak(g, x + cos(an - 0.5) * 60 * G.out(k), y - 20 + sin(an - 0.5) * 40 * G.out(k), x + cos(an) * 124 * G.out(k), y - 26 + sin(an) * 82 * G.out(k), 4 * (1 - k) + 0.3, i % 2 ? DK.g : '#ffffff', 1 - k); } } } return; }

  var im = DS.blImg ? DS.blImg('fx-palmwind') : null, c0 = cos(p.a), s0 = sin(p.a); z = u01((q + 0.16) / 0.16); k = q < 0.24 ? 1 : 1 - (q - 0.24) / 0.3; if (z > 0 && k > 0) { var d = -150 + 138 * z * z * z + (q > 0 ? 24 * G.out(q / 0.3) : 0), px = x + c0 * d, py = y - 14 + s0 * d; G.glow(g, px, py, 96, '#ffb84a', 0.7 * k); for (i = -2; i <= 2; i++) G.streak(g, px - c0 * 150 - s0 * i * 16, py - s0 * 150 + c0 * i * 16, px - c0 * 20 - s0 * i * 14, py - s0 * 20 + c0 * i * 14, 7, i % 2 ? '#ffd88a' : '#ffffff', 0.75 * k); if (im) { g.save(); g.globalAlpha *= k; g.imageSmoothingEnabled = true; g.translate(px, py); g.rotate(p.a); if (c0 < -0.1) g.scale(1, -1); g.drawImage(im, 161, 182, 157, 117, -62, -42, 112, 84); g.restore(); } }
  if (q > 0) { k = q / 0.75; if (k < 1) { if (q < 0.1) G.glow(g, x, y - 12, 110, '#ffffff', (1 - q / 0.1) * 0.85); g.save(); g.translate(x, y - 12); g.rotate(p.a); for (i = 0; i < 3; i++) { var e = u01(k * 1.4 - i * 0.14); if (e > 0 && e < 1) { g.save(); g.translate(10 + i * 48 * G.out(k * 2), 0); g.scale(0.38, 1); G.ring(g, 0, 0, 16 + 78 * G.out(e), i % 2 ? '#ffd88a' : '#ffffff', 1 - e, { w: 8 * (1 - e) + 1, sq: 1 }); g.restore(); } } g.restore(); G.ring(g, x, y, 24 + 120 * G.out(k), '#ffd88a', (1 - k) * (1 - k), { w: 8 * (1 - k) + 1, sq: 0.66 }); G.debris(g, x, y, k, 7, '#8a7456', { n: 13, r: 96, h: 42, s: 4, dark: '#3a2a14' }); G.sparks(g, x, y - 12, k, 5, '#ffe9b0', { n: 20, r: 104, up: 0.5, len: 13, w: 1.8 }); } }
} });
both('denken', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('denken', big, { motion: big ? '회오리로 감고 마지막엔 주먹으로' : '하늘까지 닿는 회오리로 감아올리기',
    cast: function (c) { open(c).castPose(DK.g).pose('rise', 0.3, 2).sfx('whirl').sfx('wind'); var t = F6.one(c); c.fx('dk_ground', { x: t.x, y: t.y, tid: t.id, last: last, big: big, dur: last + 4.4 }); c.fx('dk_twist', { x: t.x, y: t.y, tid: t.id, at: B.slice(), last: last, big: big, a: c.ang, dur: last + 0.85 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'slam' : i % 2 ? 'slash' : 'wind').shake(L ? (big ? 0.55 : 0.4) : 0.16).stop(L ? 0.09 : 0); if (G) G.buzz(c, L ? [90, 30, 130] : 20); if (L) { c.boom(big ? 'quakeHit' : 'slam').sfx('wind').flash(big ? '#ffe9b0' : DK.w, 0.09).wash(big ? '#ffb84a' : DK.g, 0.06, 0.5); if (big) c.sfx('punch'); } c.hits(function (x, y) { c.burst(x, y - 0.4, [DK.g, DK.w, '#5ab84a'], L ? 8 : 3, { spd: 90, up: 50, life: 0.5, size: 2 }); }, 4); } });
});

var AU = { v: '#b07aff', vd: '#3a1a6a', gd: '#e8b84a', gl: '#fff2c0', r: '#c8303a' };
function auGold(q, x0, y0, x1, y1) { return F6.lg(q, x0, y0, x1, y1, [0, '#fff6c8', 0.25, '#ffd868', 0.55, '#c8882a', 0.8, '#7a4a10', 1, '#3a2006']); }
function auBeam() { return F6.bake('au_beam', 230, 70, 115, 30, function (q) {      // 저울대: 가운데가 솟은 막대, 소용돌이 끝, 가운데의 붉은 보석
  q.strokeStyle = '#241404'; q.lineWidth = 2; q.fillStyle = auGold(q, 0, -14, 0, 10); q.beginPath(); q.moveTo(-104, 2); q.bezierCurveTo(-70, -8, -34, -2, -12, -12); q.quadraticCurveTo(0, -18, 12, -12); q.bezierCurveTo(34, -2, 70, -8, 104, 2); q.quadraticCurveTo(70, 2, 40, 7); q.quadraticCurveTo(0, 14, -40, 7); q.quadraticCurveTo(-70, 2, -104, 2); q.fill(); q.stroke(); [-1, 1].forEach(function (s) { q.lineWidth = 7; q.strokeStyle = '#241404'; q.beginPath(); q.arc(s * 102, -6, 7, s > 0 ? PI * 0.5 : PI * 0.5, s > 0 ? -PI * 0.9 : PI * 1.9, s > 0); q.stroke(); q.lineWidth = 3.6; q.strokeStyle = '#ffd868'; q.stroke(); }); q.lineWidth = 2; q.strokeStyle = '#241404'; q.fillStyle = auGold(q, -14, -24, 14, 14); q.beginPath(); q.arc(0, -4, 15, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = F6.rg(q, -3, -8, 1, 11, [0, '#ffffff', 0.3, '#ff7a9a', 0.7, '#c01a48', 1, '#4a0418']); q.beginPath(); q.arc(0, -4, 9.6, 0, PI * 2); q.fill(); q.stroke();
  q.strokeStyle = '#8a5a14'; q.lineWidth = 1.2; for (var i = 1; i < 6; i++) [-1, 1].forEach(function (s) { q.beginPath(); q.arc(s * (16 + i * 13), 0, 2.6, 0, PI * 2); q.stroke(); });
}, 2.4); }
function auPan() { return F6.bake('au_pan', 96, 130, 48, 96, function (q) {      // 접시 (원점이 접시의 바닥 가운데): 세 줄 쇠사슬, 두꺼운 금 접시, 새긴 무늬
  q.lineWidth = 1; [-34, 0, 34].forEach(function (x) { for (var i = 0; i < 12; i++) { var z = i / 12, px = x * z, py = -92 + 76 * z; q.save(); q.translate(px, py); q.rotate(Math.atan2(76, x) + (i % 2 ? 0 : 0)); q.strokeStyle = '#241404'; q.lineWidth = 3.2; q.beginPath(); q.ellipse(3, 0, 4.4, i % 2 ? 1 : 2.4, 0, 0, PI * 2); q.stroke(); q.strokeStyle = '#ffd868'; q.lineWidth = 1.5; q.stroke(); q.restore(); } }); q.strokeStyle = '#241404'; q.lineWidth = 2;
  q.fillStyle = auGold(q, -38, -10, 38, 20); q.beginPath(); q.moveTo(-42, -16); q.bezierCurveTo(-38, 8, -18, 18, 0, 18); q.bezierCurveTo(18, 18, 38, 8, 42, -16); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = '#7a4a10'; q.lineWidth = 1.3; for (var i = -3; i <= 3; i++) { q.beginPath(); q.moveTo(i * 11, -6); q.quadraticCurveTo(i * 10, 6, i * 6, 14); q.stroke(); } q.strokeStyle = '#241404'; q.lineWidth = 2; q.fillStyle = '#3a1a5a'; q.beginPath(); q.ellipse(0, -16, 42, 8.6, 0, 0, PI * 2); q.fill(); q.stroke(); q.strokeStyle = '#ffe9a0'; q.lineWidth = 1.6; q.beginPath(); q.ellipse(0, -15.4, 41, 7.8, 0, 0.1, PI - 0.1); q.stroke(); q.fillStyle = '#ffd868'; q.beginPath(); q.arc(0, -94, 3.4, 0, PI * 2); q.fill();
}, 2.6); }
function auSeal() { return F6.bake('au_seal', 240, 240, 120, 120, function (q) {      // 복종의 무늬: 금으로 메운 고리와 쇠사슬 꼴 띠, 안쪽의 눈, 비어 있는 갑옷 여덟의 표
  var i, k, a; q.fillStyle = F6.rg(q, 0, 0, 0, 118, [0, '#12061ef0', 0.7, '#12061ed0', 1, '#12061e00']); q.beginPath(); q.arc(0, 0, 118, 0, PI * 2); q.fill(); for (k = 0; k < 2; k++) { q.strokeStyle = k ? '#ffe08a' : '#7a3ae0'; q.globalAlpha = k ? 0.95 : 0.55; if (!k) { q.shadowColor = '#9a5aff'; q.shadowBlur = 12; } else q.shadowBlur = 0; var w = k ? 1 : 3.4; q.lineWidth = 2.6 * w; [104, 76, 34].forEach(function (r) { q.beginPath(); q.arc(0, 0, r, 0, PI * 2); q.stroke(); }); q.lineWidth = 1.5 * w; for (i = 0; i < 28; i++) { a = i * PI / 14; q.save(); q.rotate(a); q.beginPath(); q.ellipse(90, 0, i % 2 ? 3 : 7, i % 2 ? 9 : 6, 0, 0, PI * 2); q.stroke(); q.restore(); } for (i = 0; i < 8; i++) { q.save(); q.rotate(i * PI / 4); q.lineWidth = 1.6 * w; q.beginPath(); q.moveTo(34, 0); q.lineTo(48, -7); q.lineTo(72, 0); q.lineTo(48, 7); q.closePath(); q.stroke(); q.beginPath(); q.arc(55, 0, 3, 0, PI * 2); q.stroke(); q.restore(); } q.lineWidth = 2 * w; q.beginPath(); q.moveTo(-26, 0); q.quadraticCurveTo(0, -23, 26, 0); q.quadraticCurveTo(0, 23, -26, 0); q.stroke(); q.beginPath(); q.arc(0, 0, 9, 0, PI * 2); q.stroke(); } q.globalAlpha = 1; q.fillStyle = '#ffe08a'; q.beginPath(); q.ellipse(0, 0, 2.4, 8, 0, 0, PI * 2); q.fill();
}, 2.2); }
function auSoul(g, x, y, h, t, a) { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; for (var L = 0; L < 3; L++) { g.fillStyle = ['#5a2ac0', '#b07aff', '#f4e8ff'][L]; g.globalAlpha = a * [0.5, 0.75, 0.9][L]; for (var i = -2; i <= 2; i++) { var k = 1 - L * 0.28, hh = h * k * (1 - Math.abs(i) * 0.24) * (0.75 + 0.25 * sin(t * (7 + i) + i * 2)), w = 8.4 * k, sw = sin(t * 6 + i * 2.2) * 5; g.beginPath(); g.moveTo(x + i * 12 * k - w, y); g.quadraticCurveTo(x + i * 12 * k - w + sw * 0.4, y - hh * 0.55, x + i * 9 * k + sw, y - hh); g.quadraticCurveTo(x + i * 12 * k + w + sw * 0.4, y - hh * 0.5, x + i * 12 * k + w, y); g.fill(); } } g.restore(); }
X.kind('au_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.25) * (1 - G.io((t - last - 0.6) / 1.2)), al = F6.cool(t - last, p.dur - last), i, n = 0, e, pu = 0; for (i = 0; i < p.at.length; i++) if (t >= p.at[i]) { n++; pu = Math.max(pu, 1 - (t - p.at[i]) / 0.5); } y += 2;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.6; g.fillStyle = '#1c0a2c'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (t < p.at[0]) { e = u01(t / p.at[0]); G.soft(g, x, y, 16 + 34 * e, '#000000', 0.4 + 0.35 * e, 0.5); G.ring(g, x, y, 54 - 8 * e, AU.v, 0.8 * u01(t * 6), { w: 2, sq: 0.6 }); return; }
  e = (0.5 + 0.34 * n / p.at.length) * (p.big ? 1.12 : 1) * G.back(u01((t - p.at[0]) / 0.2)); G.glow(g, x, y, 130 * e, AU.v, al * (0.35 + 0.5 * pu), 0.64); g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate(n * 0.4 + (V.calmN ? 0 : t * 0.06)); F6.put(g, auSeal(), 0, 0, 0, e, null, al); if (pu > 0) F6.put(g, auSeal(), 0, 0, 0, e, null, pu * 0.6, true); g.restore(); G.crack(g, x, y - 4, 46 * e, 8, 0.8 * al, AU.gd);
  if (!V.lite) for (i = 0; i < 12; i++) { var z = (t * 0.45 + hs(i, 2)) % 1, a = i * 2.4, r = 100 * e * hs(i, 3); G.glow(g, x + cos(a) * r, y + sin(a) * r * 0.62 - 40 * z, 3.4, i % 3 ? AU.v : AU.gd, al * sin(PI * z)); }
} });
X.kind('au_scale', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, n = p.at.length, a = G.io(t / 0.2) * (1 - G.io((t - last - 0.75) / 0.5)), i, j, q, S = p.big ? 0.94 : 0.84, cy = Math.max(v.top + 24, y - 136), cx = Math.max(v.x0 + 84, Math.min(v.x1 - 84, x)), tl = 0, W0 = [[0, 0], [0, 0]], e, s; cy += (1 - G.back(t / 0.26)) * -60;
  for (i = 0; i < n; i++) { q = (t - p.at[i] + 0.2) / 0.2; var both2 = p.big && i === n - 1, side = i % 2 ? -1 : 1; if (q <= 0) continue; e = q < 1 ? q * q * q : Math.max(0, 1 - Math.max(0, t - p.at[i] - 0.2) / 0.2); for (s = 0; s < 2; s++) if (both2 || (s ? 1 : -1) === side) W0[s] = [Math.max(W0[s][0], e), t - p.at[i]]; if (!both2) tl += side * (q < 1 ? q * 0.3 : e * 0.34); }
  tl += sin(t * 3) * 0.04; if (a > 0) { G.glow(g, cx, cy + 10, 120, AU.gd, 0.35 * a); var bx = [], px = [], py = []; for (s = 0; s < 2; s++) { var d = s ? 1 : -1, ex = cx + d * 100 * S * cos(tl), ey = cy + d * 100 * S * sin(tl); bx.push([ex, ey]); e = W0[s][0]; px[s] = ex + (x - ex) * e; py[s] = ey + 84 * S + (y + 2 - (p.big && W0[0][0] > 0 && W0[1][0] > 0 ? 12 * s : 0) - ey - 84 * S) * e; }
    for (s = 0; s < 2; s++) { e = W0[s][0]; if (e > 0.02) { g.save(); g.globalAlpha *= a; for (j = 0; j < 2; j++) { g.strokeStyle = j ? '#ffd868' : '#241404'; g.lineWidth = j ? 1.8 : 4; g.setLineDash(j ? [5, 3] : []); g.beginPath(); g.moveTo(bx[s][0], bx[s][1]); g.lineTo(px[s], py[s] - 84 * S); g.stroke(); } g.setLineDash([]); g.restore(); if (e < 1 && W0[s][1] < 0) G.streak(g, px[s], py[s] - 190, px[s], py[s] - 20, 26, AU.v, 0.55 * e); } F6.put(g, auPan(), px[s], py[s], e > 0.02 ? 0 : -tl * 0.3, S * (1 + 0.25 * e), null, a); auSoul(g, px[s], py[s] - 15 * S, (36 + 22 * e) * S, t * 1.2 + s * 3, a); }
    F6.put(g, auBeam(), cx, cy, tl, S, null, a); G.flare(g, cx, cy - 4, 15, '#ffffff', a * (0.45 + 0.4 * sin(t * 5)), 0.4); }
  for (i = 0; i < n; i++) { q = (t - p.at[i]) / 0.62; if (q <= 0 || q >= 1) continue; var L = i === n - 1, R = L ? 1 : 0.72; if (q < 0.16) G.glow(g, x, y - 4, 96 * R, '#ffffff', (1 - q / 0.16) * 0.7); G.glow(g, x, y - 4, 110 * R, AU.v, (1 - q) * 0.8); G.ring(g, x, y + 2, 26 + 112 * R * G.out(q), AU.gd, (1 - q) * (1 - q), { w: 9 * (1 - q) * R + 1, sq: 0.62 }); G.ring(g, x, y + 2, 18 + 84 * R * G.out(q), AU.v, (1 - q), { w: 4, sq: 0.62 }); G.debris(g, x, y + 2, q, i + 5, '#8a7a9a', { n: 11, r: 90 * R, h: 38, s: 3.6, dark: '#2a1a3a' }); G.sparks(g, x, y - 4, q, i, AU.gl, { n: 15, r: 92 * R, up: 0.7, len: 11, w: 1.7 }); }
  q = t - last - 0.1; if (q > 0 && q < 1.1) { e = 1 - u01((q - 0.7) / 0.4); p.S2 = p.S2 || []; var id, c = 0; for (id in V.vu) { var w = V.vu[id]; if (!w.u || w.u.role !== 'summon' || w.u.pk !== undefined && false || c > 4) continue; var ux = w.x * 16 + 8, uy = w.y * 16 - 4; if (Math.hypot(ux - x, uy - y) > 90) continue; c++; for (j = -1; j <= 1; j++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= e * 0.9 * u01(q * 6); g.strokeStyle = j ? AU.v : '#ffffff'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(ux + j * 6, uy + Math.abs(j) * 4); g.quadraticCurveTo(ux + j * 10, (uy + cy) / 2, cx + j * 14, cy + 8); g.stroke(); g.restore(); } } }      // 일어선 갑옷을 매단 실
} });
function auKnight() { return F6.bake('au_kn', 84, 92, 42, 84, function (q) { q.translate(-42, -84);      // 무릎 꿇은 빈 갑옷: 목 위가 비었다. 두 손으로 칼을 짚고, 어깨와 무릎이 번쩍인다
  var st = F6.lg(q, 14, 0, 70, 0, [0, '#e8eaf8', 0.35, '#9098b8', 0.7, '#484c6c', 1, '#1c1c30']); q.lineJoin = 'round'; q.strokeStyle = '#0c0a18'; q.lineWidth = 2; function P(a, c) { q.beginPath(); a.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.fillStyle = c; q.fill(); q.stroke(); }
  P([[24, 32], [60, 32], [72, 84], [14, 84]], F6.lg(q, 0, 30, 0, 84, [0, '#6a3aa8', 1, '#1e0c3c'])); P([[24, 62], [40, 58], [44, 82], [18, 84]], st); P([[46, 58], [64, 60], [66, 76], [48, 74]], st); P([[28, 26], [56, 26], [59, 46], [50, 60], [34, 60], [25, 46]], st); q.strokeStyle = '#e8b84a'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(42, 28); q.lineTo(42, 58); q.moveTo(29, 38); q.quadraticCurveTo(42, 46, 55, 38); q.stroke(); q.strokeStyle = '#0c0a18'; q.lineWidth = 2;
  [[24, 30], [60, 30]].forEach(function (o) { q.beginPath(); q.ellipse(o[0], o[1], 11, 9, 0, 0, PI * 2); q.fillStyle = st; q.fill(); q.stroke(); q.strokeStyle = '#e8b84a'; q.lineWidth = 1.2; q.beginPath(); q.ellipse(o[0], o[1] + 1, 7.6, 5.6, 0, 0, PI); q.stroke(); q.strokeStyle = '#0c0a18'; q.lineWidth = 2; }); q.beginPath(); q.ellipse(42, 24, 10, 4.4, 0, 0, PI * 2); q.fillStyle = '#0a0616'; q.fill(); q.strokeStyle = '#e8b84a'; q.stroke(); q.strokeStyle = '#0c0a18';
  P([[39.4, 52], [44.6, 52], [44, 84], [42, 90], [40, 84]], F6.lg(q, 39, 0, 45, 0, [0, '#ffffff', 0.5, '#c8d0e8', 1, '#68708c'])); P([[32, 49], [52, 49], [52, 53], [32, 53]], '#e8b84a'); P([[22, 36], [30, 34], [43, 44], [41, 50], [34, 50]], st); P([[62, 36], [54, 34], [41, 44], [43, 50], [50, 50]], st);
}, 2); }

X.kind('z6_kneel', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.1) / 1.1), n = 9, I = [], i; y += 6; g.save(); g.globalAlpha *= al; G.soft(g, x, y, 120, '#0c0418', 0.5 * u01(t / 0.4), 0.6); for (i = 0; i < n; i++) { var b = -PI / 2 + (i - (n - 1) / 2) * 0.56; I.push([x + cos(b) * 92, y + 8 + sin(b) * 62, i]); } if (p.big) for (i = 0; i < 7; i++) I.push([x + (i - 3) * 34, y - 84 + 5 * Math.abs(i - 3), 9 + i]); I.sort(function (a, b) { return a[1] - b[1]; });
  I.forEach(function (o) { var T = o[2] > 8 ? 0.5 + Math.abs(o[2] - 12) * 0.08 : 0.06 + Math.abs(o[2] - 4) * 0.1, u = (t - T) / 0.36, h = G.back(u01(u)), z = 0.62 + 0.14 * u01((o[1] - y + 62) / 90), bow = t > T + 0.5 ? 2 * G.io((t - T - 0.5) / 0.3) : 0, fx2 = o[0] < x - 4 ? 1 : o[0] > x + 4 ? -1 : 1; if (u <= 0) return; G.glow(g, o[0], o[1], 28, AU.v, 0.55); g.save(); g.beginPath(); g.rect(o[0] - 44, o[1] - 100, 88, 106); g.clip(); F6.put(g, auKnight(), o[0], o[1] + 4 + 84 * z * (1 - h) + bow, 0, z * fx2, z); g.restore(); if (u < 2.2) G.dust(g, o[0], o[1] + 5, u / 2.2, o[2], 0.7 * (1 - u / 2.2), false, ['#3a2c5c', '#6a5890', '#a890d0']); if (u > 1) { g.save(); g.translate(o[0], o[1] - 54 * z + bow); g.scale(0.27, 0.5); auSoul(g, 0, 0, 52 * u01((t - T - 0.36) / 0.3), tm + o[2], al); g.restore(); G.glow(g, o[0], o[1] - 62 * z + bow, 15, AU.v, 0.6); } });
  if (!V.lite) G.embers(g, x, y, 220, 90, tm, 4, AU.v, 16, al); g.restore();
} });
both('aura', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('aura', big, { motion: big ? '천칭의 접시를 세 번 떨어뜨리기' : '천칭을 기울여 접시로 짓누르기',
    cast: function (c) { open(c).castPose(AU.v).sfx('dark').sfx('holy'); c.fx('au_mark', { x: c.cx, y: c.cy, at: B.slice(), last: last, big: big, dur: last + 4.4 }); c.fx('au_scale', { x: c.cx, y: c.cy, at: B.slice(), last: last, big: big, dur: last + 1.4 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; c.boom(L ? 'darkWave' : 'slam').sfx('shieldSlam').shake(L ? 0.5 : 0.34).stop(L ? 0.09 : 0.04); if (G) G.buzz(c, L ? [90, 30, 130] : 40); if (L) { c.boom('quakeHit').flash(AU.gl, 0.09).wash(AU.v, 0.07, 0.5); c.at(0.38, function (c2) { c2.boom('quakeHit').sfx('dark').shake(0.26); c2.fx('z6_kneel', { x: c.cx, y: c.cy, big: big, dur: big ? 3.9 : 3.3 }); if (G) G.buzz(c2, [20, 30, 20, 30, 20, 30, 20]); c2.at(0.55, function (c3) { c3.sfx('shieldSlam').shake(0.2); }); }); } c.burst(c.cx, c.cy, [AU.v, AU.gd], L ? 10 : 5, { spd: 90, up: 40, life: 0.5, size: 2 }); } });
});

var IG = { r: '#c8102a', rl: '#ff5a5a', dk: '#1a0a0a', st: '#e8e8f0', sd: '#8a8a9a', v: '#8a5af0' };
function igSword(sh) { return F6.bake('ig_sw' + (sh ? 1 : 0), 180, 52, 20, 26, function (q) {      // 기사의 큰 칼 (손잡이가 왼쪽, 원점이 코등이): 넓은 날과 피홈, 붉은 보석. sh = 그림자 칼
  var C = sh ? ['#0a0618', '#2a1a58', '#6a4ad0', '#b8a0ff'] : ['#1a1014', '#5a5868', '#b8bac8', '#ffffff']; q.strokeStyle = C[0]; q.lineWidth = 2; if (sh) { q.shadowColor = '#7a4af0'; q.shadowBlur = 12; } q.beginPath(); q.moveTo(0, -8.4); q.lineTo(126, -7); q.lineTo(150, 0); q.lineTo(126, 7); q.lineTo(0, 8.4); q.closePath(); q.fillStyle = F6.lg(q, 0, -8, 0, 8, [0, C[3], 0.42, C[2], 0.5, C[1], 0.62, C[1], 1, C[0]]); q.fill(); q.shadowBlur = 0; q.stroke(); q.fillStyle = C[0]; q.globalAlpha = 0.55; q.fillRect(4, -2, 104, 4); q.globalAlpha = 1; q.strokeStyle = C[3]; q.lineWidth = 1.1; q.beginPath(); q.moveTo(4, -6.6); q.lineTo(124, -5.4); q.lineTo(143, -0.8); q.stroke(); q.strokeStyle = C[0]; q.lineWidth = 1.8;
  q.fillStyle = sh ? '#3a2a78' : F6.lg(q, 0, -22, 0, 22, [0, '#ffe08a', 0.5, '#b8801c', 1, '#4a2c06']); q.beginPath(); q.moveTo(-4, -22); q.quadraticCurveTo(7, -18, 5, -8); q.lineTo(5, 8); q.quadraticCurveTo(7, 18, -4, 22); q.quadraticCurveTo(1, 12, -4, 7); q.lineTo(-4, -7); q.quadraticCurveTo(1, -12, -4, -22); q.fill(); q.stroke(); q.fillStyle = sh ? '#1a0e38' : '#5a1018'; q.fillRect(-16, -3, 12, 6); q.strokeRect(-16, -3, 12, 6); q.fillStyle = F6.rg(q, 0, -1, 0, 5, [0, '#ffffff', 0.35, sh ? '#a88aff' : '#ff4a5a', 1, sh ? '#2a1468' : '#6a0410']); q.beginPath(); q.arc(0.6, 0, 4.2, 0, PI * 2); q.fill(); q.stroke();
}, 2.8); }
function igSweep() { return F6.bake('ig_sweep', 300, 300, 150, 150, function (q) {      // 칼이 쓴 자리: 검붉은 바람의 부채 (칼끝 쪽이 진하고 뒤로 풀린다. 앞이 각도 0)
  for (var i = 0; i < 60; i++) { var z = i / 60, a = -z * 3.4, w = PI / 90 * 3.2; q.globalAlpha = Math.pow(1 - z, 1.5) * 0.55; q.fillStyle = F6.rg(q, 0, 0, 30, 146, [0, '#3a040c00', 0.45, '#8a0a1c', 0.8, '#e01a34', 0.94, '#ff8a7a', 0.985, '#ffffff', 1, '#ff5a5a00']); q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 148, a - w, a + w * 0.2); q.closePath(); q.fill(); } q.globalCompositeOperation = 'destination-out'; for (i = 0; i < 26; i++) { q.globalAlpha = 0.6; q.strokeStyle = '#000'; q.lineWidth = 0.8 + 2 * hs(i, 2); q.beginPath(); var r = 50 + 92 * hs(i, 3), b = -0.4 - 2.2 * hs(i, 4); q.arc(0, 0, r, b - 0.7 * hs(i, 5) - 0.2, b); q.stroke(); }
}, 1.8); }
function igCloth(g, x, y, t, R, n, al, lift) {      // 감도는 망토 자락: 붉은 겉과 검은 속, 찢긴 끝
  var i, k, A, P = [], Q = []; for (i = 0; i <= 26; i++) { var z = i / 26, a = -t - z * n, r = R * (0.28 + 0.66 * z), w = (5 + 15 * sin(PI * Math.min(1, z * 0.9 + 0.08))) * (1 - 0.3 * z), wv = sin(z * 11 - t * 2.2) * 4 * z; P.push([x + cos(a) * r, y + sin(a) * r * 0.6 - lift * z - w * 0.5 + wv]); Q.push([x + cos(a + 0.05) * (r + 3), y + sin(a + 0.05) * (r + 3) * 0.6 - lift * z + w + wv + (i % 3 === 2 && z > 0.5 ? 5 * z : 0)]); }
  g.save(); g.globalAlpha *= al; for (k = 0; k < 2; k++) { g.fillStyle = k ? '#c8102a' : '#1a0408'; g.beginPath(); P.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1] + (k ? 0 : 1.6)); }); Q.slice().reverse().forEach(function (p) { g.lineTo(p[0], p[1] + (k ? 0 : 2)); }); g.closePath(); g.fill(); } for (k = 0; k < 3; k++) { g.strokeStyle = ['#6a0614', '#ff5a5a', '#8a0a1c'][k]; g.lineWidth = [2.2, 1.2, 1.4][k]; g.beginPath(); P.forEach(function (p, j) { var m = [0.72, 0.16, 0.45][k]; g[j ? 'lineTo' : 'moveTo'](p[0] + (Q[j][0] - p[0]) * m, p[1] + (Q[j][1] - p[1]) * m); }); g.stroke(); } g.restore();
}
X.kind('ig_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 검붉은 빛과 칼이 판 둥근 골, 끝에는 방사로 갈라진 붉은 금
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.25) * (1 - G.io((t - last - 0.6) / 1.2)), al = F6.cool(t - last, p.dur - last), i, j, n = p.big ? p.at.length - 1 : p.at.length, q, e, S = p.big ? 1.04 : 1; if (!p.o) p.o = [x, y + 7]; x = p.o[0]; y = p.o[1];
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.58; g.fillStyle = '#260610'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, x, y, 120, IG.r, al * 0.35 * G.io(t / 0.4), 0.64);
  for (i = 0; i < n; i++) { q = t - p.at[i] + 0.1; if (q < 0) continue; e = u01(q / 0.24); var R = (igR(p, i)) * 0.94, hot = 1 - 0.75 * u01((t - last) / 1.5), a0 = i * 2.1, d = i % 2 ? -1 : 1; for (j = 0; j < 4; j++) { g.save(); g.translate(x, y); g.scale(1, 0.62); g.lineCap = 'round'; if (j > 1) g.globalCompositeOperation = 'lighter'; g.strokeStyle = ['#0c0306', '#3a0a12', IG.r, '#ffb0a0'][j]; g.lineWidth = [9, 4.4, 2.2, 0.8][j]; g.globalAlpha *= al * [0.75, 0.9, 0.9 * hot, 0.85 * hot][j]; g.beginPath(); g.arc(0, 0, R, a0, a0 + d * 5.9 * e, d < 0); g.stroke(); g.restore(); } }
  q = t - last; if (q > 0) { e = G.out(q / 0.16); G.soft(g, x, y, 36, '#0a0204', 0.9 * al, 0.6); g.save(); for (j = 0; j < 3; j++) { if (j) g.globalCompositeOperation = 'lighter'; g.fillStyle = ['#0a0204', IG.r, '#ffc0b0'][j]; g.globalAlpha = al * [0.8, 0.7, 0.7][j]; for (i = 0; i < 9; i++) { var a = i * PI / 4.5 + 0.35 * hs(i, 7), L = (44 + 62 * hs(i, 3)) * S * e, b = a + (hs(i, 2) - 0.5) * 0.5, w = [5.4, 2.8, 0.9][j], mx = x + cos(b) * L * 0.5, my = y + sin(b) * L * 0.31, nx = -sin(a), ny = cos(a) * 0.62; g.beginPath(); g.moveTo(x + cos(a) * 10 - nx * w, y + sin(a) * 6 - ny * w); g.lineTo(mx - nx * w * 0.7, my - ny * w * 0.7); g.lineTo(x + cos(a) * L, y + sin(a) * L * 0.62); g.lineTo(mx + nx * w * 0.7, my + ny * w * 0.7); g.lineTo(x + cos(a) * 10 + nx * w, y + sin(a) * 6 + ny * w); g.fill(); } } g.restore(); }
  if (!V.lite) for (i = 0; i < 12; i++) { q = (t * 0.5 + hs(i, 2)) % 1; a = i * 2.4; G.glow(g, x + cos(a) * 90 * hs(i, 3), y + sin(a) * 56 * hs(i, 3) - 38 * q, 3.2, i % 3 ? IG.rl : '#ffd0a0', al * sin(PI * q)); }
} });
function igR(p, i) { var L = i === p.at.length - 1; return (L && !p.big ? 112 : 72 + 13 * i) * (p.big ? 1.06 : 1); }
X.kind('ig_spin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, n = p.at.length, m = p.big ? n - 1 : n, i, q, e, a, k, ca = G.io(t / 0.2) * (1 - G.io((t - last - 0.5) / 0.6)); if (!p.o) p.o = [x, y]; x = p.o[0]; y = p.o[1];
  if (ca > 0) { igCloth(g, x, y - 4, t * 6.4, 74, 3.3, ca * 0.96, 16); igCloth(g, x, y - 2, t * 6.4 + 2.6, 62, 2.8, ca * 0.9, 24); }
  for (i = 0; i < m; i++) { q = (t - p.at[i] + 0.12) / 0.42; if (q <= 0 || q >= 1) continue; var R = igR(p, i), d = i % 2 ? -1 : 1; e = G.out(q * 1.9); a = i * 2.1 + d * (e * 5.9); k = q < 0.5 ? 1 : 1 - (q - 0.5) / 0.5; g.save(); g.translate(x, y - 2); g.scale(1, 0.62); g.rotate(a); g.scale(R / 146, d * R / 146); F6.put(g, igSweep(), 0, 0, 0, 1, 1, k); F6.put(g, igSweep(), 0, 0, 0, 1, 1, k * 0.35, true); g.scale(146 / R, d * 146 / R); g.scale(R / 112, R / 112); F6.put(g, igSword(), 8, 0, 0, 0.68, null, q < 0.7 ? 1 : (1 - q) / 0.3); g.restore(); var hx = x + cos(a) * R, hy = y - 2 + sin(a) * R * 0.62; if (q < 0.6) { G.flare(g, hx, hy, 24, '#ffe0d0', 1 - q / 0.6, a); G.sparks(g, hx, hy, (q * 4) % 1, i * 3 + Math.floor(q * 4), '#ffb08a', { n: 9, r: 36, up: 0.5, len: 9, w: 1.6 }); } }
  q = t - last; if (!p.big) { if (q > 0.16) { e = u01((q - 0.16) / 0.12); a = 1 - G.io((q - 1.5) / 0.6); G.soft(g, x + 15, y + 8, 12, '#000000', 0.5 * a, 0.4); g.save(); g.beginPath(); g.rect(x - 30, y - 130, 90, 138); g.clip(); F6.put(g, igSword(), x + 15, y - 92 + 22 * e * e, PI / 2, 0.6, null, a); g.restore(); } }
  else { e = u01((q + 0.2) / 0.2); a = 1 - G.io((q - 1.5) / 0.6); if (e > 0 && a > 0) { var sy = y + 8 - 150 * 0.86 * 0.9 - (1 - e * e) * (y - v.y0 + 30); if (e < 1) for (k = -1; k <= 1; k++) G.streak(g, x + k * 10, sy - 60, x + k * 10, sy + 90, 6, k ? IG.r : '#ffffff', 0.7); G.glow(g, x, sy + 70, 80, IG.r, 0.5 * a); g.save(); g.beginPath(); g.rect(x - 60, v.y0 - 60, 120, y + 8 - v.y0 + 60); g.clip(); F6.put(g, igSword(), x, sy, PI / 2, 0.9, null, a); g.restore(); }
    for (i = 0; i < 8; i++) { e = u01((q - 0.1 - i * 0.035) / 0.14); if (e <= 0) continue; k = i * PI / 4 + 0.39; var px = x + cos(k) * 88, py = y + 9 + sin(k) * 55; G.soft(g, px, py, 11, '#000000', 0.5 * a, 0.4); g.save(); g.beginPath(); g.rect(px - 40, v.y0 - 40, 80, py - v.y0 + 40); g.clip(); F6.put(g, igSword(true), px, py - 66 - (1 - e * e) * 130, PI / 2 + cos(k) * 0.1, 0.5, null, a * e); g.restore(); var z = (q - 0.24 - i * 0.035) / 0.4; if (z > 0 && z < 1) { G.glow(g, px, py, 24, IG.v, (1 - z) * 0.9); G.ring(g, px, py, 5 + 22 * G.out(z), IG.v, (1 - z) * (1 - z), { w: 2.6 }); } } }      // 임금의 자리를 지키는 그림자 칼 여덟
  if (q > 0) { e = q / 0.75; if (e < 1) { if (q < 0.1) G.glow(g, x, y, 100, '#ffffff', (1 - q / 0.1) * 0.75); G.glow(g, x, y, 112, IG.r, (1 - e) * 0.65); G.ring(g, x, y + 7, 22 + 122 * G.out(e), IG.rl, (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.62 }); G.sparks(g, x, y, e, 7, '#ffb08a', { n: 20, r: 108, up: 0.7, len: 12, w: 1.8 }); G.debris(g, x, y + 6, e, 4, '#6a4a4a', { n: 10, r: 86, h: 34, s: 3.4, dark: '#1a0a0c' }); }
    (p.al || []).forEach(function (id, j) { var P = F6.pos(V, p, id), z = (q - 0.05 - j * 0.05) / 1.3; if (!P || z <= 0 || z >= 1) return; var s = G.back(u01(z * 6)), b = z < 0.6 ? 1 : (1 - z) / 0.4; g.save(); g.translate(P[0], P[1] - 8); g.scale(s, s); g.globalAlpha *= b; g.beginPath(); g.moveTo(0, 16); g.quadraticCurveTo(-13, 7, -12, -11); g.quadraticCurveTo(-5, -10, 0, -14); g.quadraticCurveTo(5, -10, 12, -11); g.quadraticCurveTo(13, 7, 0, 16); g.fillStyle = '#c8102a50'; g.fill(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = IG.rl; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.stroke(); g.beginPath(); g.moveTo(0, -12); g.lineTo(0, 13); g.moveTo(-10, -3); g.lineTo(10, -3); g.stroke(); g.restore(); }); }      // 아군에게 서는 붉은 방패
} });
function igPole() { return F6.bake('ig_pole', 22, 170, 11, 164, function (q) { q.translate(-11, -164); q.fillStyle = '#0e0608'; q.fillRect(8, 18, 6, 148); q.fillStyle = F6.lg(q, 8, 0, 14, 0, [0, '#9a8a8a', 0.4, '#4a3a40', 1, '#1a1014']); q.fillRect(9, 18, 4, 147); q.fillStyle = F6.lg(q, 3, 0, 19, 0, [0, '#ffffff', 0.5, '#b0b4c8', 1, '#50546c']); q.strokeStyle = '#0e0608'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(11, 0.8); q.lineTo(17, 15); q.lineTo(11, 21); q.lineTo(5, 15); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#e8b84a'; q.fillRect(6, 21, 10, 4); }, 2); }      // 기사단의 깃대 (원점이 아래 끝)

X.kind('z6_flag', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.1) / 1.1), i, m = G.out(t / 0.7), my = y - 70 + 30 * (1 - m); g.save(); g.globalAlpha *= al; G.glow(g, x, my, 150, IG.r, 0.7 * m, 0.9); g.fillStyle = F6.rg(g, x - 12, my - 14, 4, 62, [0, '#ffb090', 0.4, '#e83a30', 0.85, '#8a0c1c', 1, '#4a0410']); g.globalAlpha = al * m; g.beginPath(); g.arc(x, my, p.big ? 74 : 56, 0, PI * 2); g.fill(); if (p.big) for (i = 0; i < 3; i++) { g.strokeStyle = ['#ff5a4a', '#ffb890', '#8a0c1c'][i]; g.lineWidth = [2, 1, 4][i]; g.globalAlpha = al * m * 0.7; for (var z3 = 0; z3 < 5; z3++) { g.beginPath(); g.arc(x, my, 86 + i * 8, z3 * 1.257 + tm * (0.3 - 0.2 * i), z3 * 1.257 + 0.8 + tm * (0.3 - 0.2 * i)); g.stroke(); } } g.globalAlpha = al * m; g.fillStyle = '#7a081860'; [[-22, 10, 11], [14, -20, 8], [24, 16, 13], [-8, 32, 7], [-32, -14, 6]].forEach(function (o) { g.beginPath(); g.ellipse(x + o[0], my + o[1], o[2], o[2] * 0.86, 0, 0, PI * 2); g.fill(); }); g.globalAlpha = al;
  (p.big ? [[-16, -58, 0.62, 0.5], [-66, -40, 0.62, 0.1], [34, -40, 0.62, 0.18], [-114, -10, 0.66, 0.28], [84, -10, 0.66, 0.38]] : [[0, -40, 0.74, 0.1], [-78, -8, 0.68, 0.24], [68, -8, 0.68, 0.34]]).forEach(function (o, n) { var u = u01((t - o[3]) / 0.17), af = t - o[3] - 0.17, z = o[2], bx = x + o[0], by = y + 10 + o[1], r = af > 0 && af < 0.5 && !V.calmN ? 0.05 * sin(af * 50) * Math.exp(-af * 9) : 0, op = G.out((af + 0.05) / 0.4); if (u <= 0) return; G.shadow(g, bx, by - 2, 18, 0.5); g.save(); g.translate(bx, by - 150 * (1 - u * u)); g.rotate(r); g.scale(z, z); F6.put(g, igPole(), 0, 0, 0, 1, 1);
    if (op > 0) { var W = 62 * op, H = 74, N = 14, k, wv = function (s, e) { return V.calmN ? 3 * sin(s * 5) : (2 + 7 * s) * sin(s * 5.4 - t * 7 + n + e); }, top = [], bot = []; for (k = 0; k <= N; k++) { var s = k / N; top.push([2 + W * s, -137 + wv(s, 0)]); bot.push([2 + W * s, -137 + H + wv(s, 0.4) + (k % 2 ? -9 : 3) * (k > 1 ? 1 : 0) - 6 * s]); } g.beginPath(); top.forEach(function (q, k2) { g[k2 ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.lineTo(top[N][0] - 9, (top[N][1] + bot[N][1]) / 2); bot.reverse().forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); g.fillStyle = F6.lg(g, 0, -137, W, -70, [0, '#ff5a4a', 0.3, '#c8102a', 0.55, '#e83040', 0.78, '#7a0818', 1, '#4a0410']); g.fill(); g.strokeStyle = '#180408'; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = '#ffd890'; g.lineWidth = 1.2; g.beginPath(); top.forEach(function (q, k2) { g[k2 ? 'lineTo' : 'moveTo'](q[0], q[1] + 4); }); g.stroke(); var sy = wv(0.5, 0.2); F6.put(g, igSword(0), 2 + W * 0.5, -120 + sy, PI / 2, 0.3, 0.3, 0.95); }
    g.restore(); if (af > 0 && af < 0.6) { G.dust(g, bx - 9, by, af / 0.6, n, 0.9); G.dust(g, bx + 9, by + 1, af / 0.6, n + 4, 0.9); } });
  if (!V.lite) G.embers(g, x, y - 20, 220, 130, tm, 6, IG.rl, 18, al); g.restore();
} });
both('igris', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('igris', big, { motion: big ? '네 번 쓸고 칼을 세워 기사단을 부르기' : '큰 칼을 몸째 돌려 세 번 쓸기',
    cast: function (c) { open(c).castPose(IG.r).pose('back', B[0], 3).sfx('dark').sfx('swoosh'); var o = { x: c.ux, y: c.uy }, al = []; allies(c).forEach(function (id) { var w = c.V.vu[id]; if (w && Math.abs(w.x - c.ux) + Math.abs(w.y - c.uy) <= (big ? 3.01 : 2.01)) al.push(id); }); c.fx('ig_mark', { x: o.x, y: o.y, at: B.slice(), last: last, big: big, dur: last + 4.2 }); c.fx('ig_spin', { x: o.x, y: o.y, at: B.slice(), last: last, big: big, al: al, dur: last + 2.2 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; if (L) { c.boom('slam').boom('quakeHit').sfx('shieldUp').shake(0.52).stop(0.1).flash(IG.st, 0.09).wash(IG.r, 0.07, 0.5); if (big) c.pose('hop', 0.3, 6); if (G) G.buzz(c, [90, 30, 140]); c.at(0.2, function (c2) { c2.shake(0.28).sfx('pike_thrust'); }); c.at(0.38, function (c2) { c2.sfx('dark').sfx('swoosh'); c2.fx('z6_flag', { x: c.ux, y: c.uy, big: big, dur: big ? 3.8 : 3.3 }); [0.27, 0.41, 0.51].forEach(function (d) { c2.at(d, function (c3) { c3.boom('slam').shake(0.24); if (G) G.buzz(c3, 40); }); }); }); } else { c.pose('spin', 0.3, 2).sfx('whirl').sfx('slash').shake(0.22).stop(0.02); if (G) G.buzz(c, 30); } c.hits(function (x, y) { c.burst(x, y - 0.4, [IG.r, IG.st], L ? 6 : 3, { spd: 90, up: 30, life: 0.4, size: 2 }); }, 8); } });
});

var BR = { d: '#2a1a4a', k: '#07060f', b: '#a8e0ff', v: '#9a7af0', r: '#ff5a8a', g: '#7affc8' };
function brAnt() { return F6.bake('br_ant', 44, 30, 22, 15, function (q) {      // 그림자 병정개미 (오른쪽을 본다): 배 · 가슴 · 머리, 굽은 다리 여섯, 큰 턱, 푸른 눈
  var i; q.strokeStyle = '#0a0816'; q.lineWidth = 1.7;
  [[-2, 2, -6, 8, -10, 12], [1, 2, 0, 9, -2, 13], [4, 2, 8, 8, 9, 12]].forEach(function (l) { q.beginPath(); q.moveTo(l[0], l[1]); q.lineTo(l[2], l[3]); q.lineTo(l[4], l[5]); q.stroke(); });
  q.strokeStyle = '#6a52c8'; q.lineWidth = 0.5; [[-2, 2, -6, 8], [1, 2, 0, 9], [4, 2, 8, 8]].forEach(function (l) { q.beginPath(); q.moveTo(l[0] - 0.5, l[1]); q.lineTo(l[2] - 0.5, l[3]); q.stroke(); });
  q.fillStyle = F6.lg(q, 0, -6, 0, 7, [0, '#6a55c0', 0.3, '#2c2056', 1, '#060410']); q.beginPath(); q.moveTo(-4, -1); q.bezierCurveTo(-7, -8, -17, -7, -21, 1); q.bezierCurveTo(-18, 7, -8, 7, -4, 2); q.fill();      // 배
  q.strokeStyle = '#05040c'; q.lineWidth = 0.9; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(-9 - i * 3.6, -5.2 + i * 0.5); q.quadraticCurveTo(-7.6 - i * 3.6, 0.6, -9 - i * 3.6, 5 - i * 0.4); q.stroke(); }
  q.strokeStyle = '#b8a4ff'; q.lineWidth = 0.7; q.beginPath(); q.moveTo(-5.6, -3.6); q.bezierCurveTo(-9, -7, -15, -6, -19, -1.4); q.stroke();
  q.fillStyle = F6.lg(q, 0, -5, 0, 5, [0, '#5a46ac', 0.4, '#20173e', 1, '#05040c']); q.beginPath(); q.ellipse(0.6, -0.4, 5.4, 3.9, 0.1, 0, PI * 2); q.fill();
  q.beginPath(); q.ellipse(9.6, -1.8, 5, 4.2, 0.2, 0, PI * 2); q.fill(); q.strokeStyle = '#b8a4ff'; q.lineWidth = 0.6; q.beginPath(); q.ellipse(9.6, -1.8, 4.6, 3.8, 0.2, PI * 1.1, PI * 1.75); q.stroke();
  q.fillStyle = '#0a0818'; q.beginPath(); q.moveTo(12.6, -3.6); q.quadraticCurveTo(20, -5.4, 20.6, 0.2); q.quadraticCurveTo(18, -2.4, 13.4, -1.2); q.fill(); q.beginPath(); q.moveTo(12.6, 0.6); q.quadraticCurveTo(19, 4.6, 20.4, 0.8); q.quadraticCurveTo(17, 1.6, 13.4, -0.8); q.fill();
  q.strokeStyle = '#8a74e0'; q.lineWidth = 0.5; q.beginPath(); q.moveTo(13.4, -3.6); q.quadraticCurveTo(19, -4.8, 20.3, -0.4); q.stroke(); q.strokeStyle = '#0a0818'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(10, -5); q.quadraticCurveTo(12, -11, 17, -11); q.stroke();
  q.globalCompositeOperation = 'lighter'; q.fillStyle = F6.rg(q, 11.4, -2.6, 0, 5, [0, '#ffffff', 0.25, '#8ad8ff', 1, '#3a8aff00']); q.fillRect(5, -9, 13, 13);
}, 4); }
function brWing(red) { return F6.bake('br_wing' + (red ? 1 : 0), 26, 12, 3, 9, function (q) {      // 얇은 날개 한 장: 잎맥과 밝은 테
  q.fillStyle = F6.lg(q, 0, 0, 21, -4, red ? [0, '#ff5a8acc', 1, '#ffc0d855'] : [0, '#8a78f0cc', 1, '#c8ecff55']); q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(4, -8, 16, -9, 22, -4); q.bezierCurveTo(20, 1, 8, 3, 0, 0); q.fill();
  q.strokeStyle = red ? '#ffd0e0' : '#d8f0ff'; q.lineWidth = 0.5; q.stroke(); q.globalAlpha = 0.6; q.lineWidth = 0.35; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(9, -5, 20, -4); q.moveTo(3, -1); q.quadraticCurveTo(10, -1, 17, -0.6); q.moveTo(8, -4); q.lineTo(10, -7.4); q.moveTo(13, -4.4); q.lineTo(15, -7); q.stroke();
}, 4); }
function brJaw() { return F6.bake('br_jaw', 112, 104, 20, 92, function (q) {      // 큰 턱 한 짝: 밑동(왼쪽 아래)에서 위로 솟아 안으로 굽는 낫. 안쪽에 굵은 이빨 셋
  function body() { q.beginPath(); q.moveTo(-8, 2); q.bezierCurveTo(-18, -34, -2, -78, 40, -78); q.bezierCurveTo(62, -77, 76, -58, 79, -30); q.bezierCurveTo(68, -46, 58, -53, 46, -53); q.lineTo(47, -36); q.lineTo(36, -52); q.lineTo(32, -51); q.lineTo(34, -30); q.lineTo(21, -44); q.lineTo(18, -40); q.lineTo(23, -20); q.lineTo(11, -28); q.bezierCurveTo(7, -18, 9, -6, 13, 4); q.closePath(); }
  q.shadowColor = '#7a5cff'; q.shadowBlur = 24; q.fillStyle = '#0a0718'; body(); q.fill(); q.shadowBlur = 0;
  q.fillStyle = F6.lg(q, 4, -74, 40, -24, [0, '#9a86f4', 0.14, '#55449e', 0.4, '#231a48', 0.75, '#0d0a1c', 1, '#05040c']); body(); q.fill();
  q.save(); body(); q.clip(); q.strokeStyle = '#05040c'; q.lineWidth = 1.6; for (var i = 0; i < 6; i++) { var an = -3.3 + i * 0.36; q.beginPath(); q.moveTo(38 + cos(an) * 58, -22 + sin(an) * 60); q.quadraticCurveTo(38 + cos(an + 0.16) * 46, -22 + sin(an + 0.16) * 46, 38 + cos(an + 0.1) * 34, -22 + sin(an + 0.1) * 32); q.stroke(); }
  q.strokeStyle = '#d8ccff'; q.lineWidth = 2.4; q.globalAlpha = 0.7; q.beginPath(); q.moveTo(-7, -14); q.bezierCurveTo(-9, -44, 8, -71, 40, -72.5); q.bezierCurveTo(56, -72, 67, -61, 72, -48); q.stroke(); q.restore();
  q.strokeStyle = '#a8e0ff'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(79, -30); q.bezierCurveTo(68, -46, 58, -53, 46, -53); q.lineTo(47, -36); q.lineTo(36, -52); q.lineTo(32, -51); q.lineTo(34, -30); q.lineTo(21, -44); q.lineTo(18, -40); q.lineTo(23, -20); q.lineTo(11, -28); q.stroke();
}, 3); }
function brMark() { return F6.bake('br_mark', 190, 110, 95, 55, function (q) {      // 땅에 남는 이빨 자국: 마주 보는 두 줄의 구멍과 그 사이의 찢긴 금
  var i, s, an, x, y, r; q.fillStyle = F6.rg(q, 0, 0, 0, 1, [0, '#05030ce6', 0.55, '#0a0618c0', 1, '#0a061800']); q.save(); q.scale(92, 52); q.fillStyle = F6.rg(q, 0, 0, 0, 1, [0, '#05030cf0', 0.55, '#0a0618c8', 0.82, '#0a061850', 1, '#0a061800']); q.fillRect(-1, -1, 2, 2); q.restore();
  for (s = -1; s <= 1; s += 2) for (i = -4; i <= 4; i++) { an = i * 0.3; x = s * (18 + 46 * cos(an)) ; y = 40 * sin(an); r = 5.4 - Math.abs(i) * 0.6; q.save(); q.translate(x, y); q.rotate(Math.atan2(-y, -x)); q.fillStyle = F6.lg(q, -r * 1.6, 0, r * 2, 0, [0, '#4a2ab0', 0.6, '#9a7af0', 1, '#d8f0ff']); q.beginPath(); q.moveTo(-r * 1.2, -r * 0.62); q.quadraticCurveTo(r, -r * 0.5, r * 2, 0); q.quadraticCurveTo(r, r * 0.5, -r * 1.2, r * 0.62); q.quadraticCurveTo(-r * 1.9, 0, -r * 1.2, -r * 0.62); q.fill(); q.fillStyle = '#040208'; q.beginPath(); q.ellipse(-r * 0.2, 0, r * 0.95, r * 0.4, 0, 0, PI * 2); q.fill(); q.restore(); }
}, 2); }
X.kind('f6_brfield', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 그림자로 물드는 땅 (유닛 아래에 깔려 적과 숫자를 가리지 않는다)
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.3) * (1 - G.io((t - last - 0.5) / 1.3)), c = F6.mid(V, p, p.to, x, y), tm = G.t(V, time), i, j, e, al;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.62; g.fillStyle = '#120a34'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore();
    G.glow(g, c[0], c[1], 120, '#4a2ab8', 0.5 * on, 0.66);
    g.save(); g.lineCap = 'round'; for (i = 0; i < (V.lite ? 5 : 10); i++) { al = i / 10 * PI * 2 + tm * 1.1 + t * 1.6; g.strokeStyle = i % 2 ? '#05030c' : '#3a2490'; g.globalAlpha = on * (i % 2 ? 0.55 : 0.5); g.lineWidth = i % 2 ? 7 : 3; g.beginPath(); for (j = 0; j <= 8; j++) { e = 26 + j * 15; g[j ? 'lineTo' : 'moveTo'](c[0] + cos(al + j * 0.2) * e, c[1] + sin(al + j * 0.2) * e * 0.56); } g.stroke(); } g.restore(); }      // 가운데로 감겨 드는 그림자 결
  var q = t - last; if (q < 0) return; var T = F6.pos(V, p, p.top) || c; if (!p.sp) p.sp = [T[0], T[1]]; al = F6.cool(q, p.dur - last); e = G.back(u01(q / 0.16));
  F6.put(g, brMark(), p.sp[0], p.sp[1] + 2, 0, e * (p.big ? 1.15 : 1), null, al); G.glow(g, p.sp[0], p.sp[1] + 2, 62, p.big ? '#c03a8a' : '#5a3ae0', al * (0.34 + 0.12 * sin(tm * 4)) + Math.max(0, 0.6 - q), 0.55);
  if (!V.lite) for (i = 0; i < 7; i++) { var z = (tm * 0.42 + i * 0.37) % 1, wx = p.sp[0] + (hs(i, 3) - 0.5) * 110 + sin(tm * 2 + i) * 4, wy = p.sp[1] + (hs(i, 8) - 0.5) * 44 - z * 30; G.soft(g, wx, wy, 7 * (1 - z * 0.4), '#1a0f3c', al * sin(PI * z) * 0.8, 1.7); G.glow(g, wx, wy + 3, 3, BR.v, al * sin(PI * z) * 0.7); }
} });
function brAt(p, V, i, t, C, T) {      // 개미 한 마리의 자리: 멀리서 감겨 들고, 제 박자에 적을 훑고, 끝에 한 점으로 뭉쳤다가 흩어진다
  var G = K.G, last = p.last, a0 = hs(i, 5) * PI * 2, R = (34 + 40 * hs(i, 7)) + 170 * Math.pow(1 - u01((t + 0.1 * hs(i, 2)) / 0.46), 2), an = a0 + t * (3.4 + 1.4 * hs(i, 9)) * (i % 5 === 0 ? -1 : 1), x = C[0] + cos(an) * R, y = C[1] - 14 - 12 * hs(i, 4) + sin(an) * R * 0.56, nb = p.at.length - 1, b = p.at[i % nb], q = F6.pos(V, p, p.to[(i + Math.floor(i / nb)) % p.to.length]) || C, e = Math.max(0, 1 - Math.abs(t - b) / 0.15), z;
  e = e * e * (3 - 2 * e); x += (q[0] - x) * e; y += (q[1] - 8 - y) * e;
  if (t < last) { z = Math.pow(u01((t - last + 0.26) / 0.24), 2); x += (T[0] - x) * z; y += (T[1] - 10 - y) * z; }
  else { z = out((t - last) / 0.9); an = a0 * 1.7 + i; x = T[0] + cos(an) * 190 * z; y = T[1] - 10 + sin(an) * 150 * z - 30 * z; }
  return [x, y];
}
X.kind('f6_brswarm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, C = F6.mid(V, p, p.to, x, y), T = F6.pos(V, p, p.top) || C, n = V.lite ? 12 : p.big ? 22 : 17, i, j, q, P, O, D, al, sc, an, A = brAnt(), w = brWing(p.big), fl, k, z, s;
  if (t < 0.5) for (i = 0; i < 3; i++) { z = u01((t - i * 0.09) / 0.38); if (z > 0 && z < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i === 1 ? BR.b : BR.v; g.globalAlpha *= 0.9 * (1 - z); g.lineWidth = 3.4 - i * 0.8; g.beginPath(); for (j = 0; j <= 48; j++) { an = j / 48 * PI * 2; s = 8 + z * 92 + (j % 2 ? 3.6 : -3.6) * (1 - z); g[j ? 'lineTo' : 'moveTo'](x + cos(an) * s, y - 2 + sin(an) * s * 0.6); } g.stroke(); g.restore(); } }      // 울부짖음: 톱니 진 물결
  al = Math.min(1, t * 7) * (1 - u01((t - last - 0.25) / 0.6)); if (al > 0) for (i = 0; i < n; i++) {
    P = brAt(p, V, i, t, C, T); O = brAt(p, V, i, t - 0.03, C, T); D = brAt(p, V, i, t - 0.085, C, T); an = Math.atan2(P[1] - O[1], P[0] - O[0]); s = cos(an) < 0 ? -1 : 1; sc = 0.5 + 0.26 * hs(i, 6) + (P[1] - C[1] + 14) * 0.003;
G.soft(g, O[0], O[1], 9 * sc, '#0a0620', al * 0.5); G.streak(g, D[0], D[1], O[0], O[1], 1.5 * sc, p.big ? '#c04aa8' : '#6a50e0', al * 0.55);      // 그림자 꼬리
    g.save(); g.globalAlpha *= al; g.translate(P[0], P[1]); g.rotate(s < 0 ? an + PI : an); g.scale(s * sc, sc); fl = V.calmN ? 0.5 : sin(time * 46 + i * 2) * 0.5; F6.put(g, w, 0, -3, -2.5 - fl * 0.5, 1, 1, 0.8, true); F6.put(g, A, 0, 0, 0, 1, 1, 1); F6.put(g, w, 1, -3, -2.1 + fl * 0.5, 1.05, 1.05, 0.95, true); g.restore(); }
  for (i = 0; i < p.at.length - 1; i++) { q = (t - p.at[i]) / 0.3; if (q < 0 || q >= 1.4) continue; for (k = 0; k < p.to.length; k++) { P = F6.pos(V, p, p.to[k]); if (!P) continue; brNip(g, V, P[0], P[1] - 7, q - k * 0.1, i * 1.3 + k * 0.8, p.big ? BR.r : BR.v, i * 5 + k); } }      // 박자마다 작게 문다
  q = (t - last) / 0.62; if (q > -0.55 && q < 1) brBite(g, V, T[0], T[1] - 8, q, p.big ? 1.05 : 0.88, p.big ? BR.r : BR.v);      // 큰 턱
  if (p.big && t > last && p.al) { g.save(); p.al.forEach(function (id, a) { var U0 = F6.pos(V, p, id), m; if (!U0) return; for (m = 0; m < (V.lite ? 3 : 7); m++) { z = u01((t - last - 0.12 - m * 0.07) / 0.55); if (z <= 0 || z >= 1) continue; var e2 = z * z * (3 - 2 * z), bx = T[0] + (U0[0] - T[0]) * e2, by = T[1] - 8 + (U0[1] - 2 - T[1]) * e2 - sin(PI * e2) * (26 + 10 * (m % 3)); G.orb(g, bx, by, 2.2, BR.g, 0.9); } z = u01((t - last - 0.6) / 1.1); if (z > 0 && z < 1) { G.ring(g, U0[0], U0[1] + 2, 6 + 13 * G.out(z), BR.g, (1 - z), { w: 2 }); G.glow(g, U0[0], U0[1] - 6, 16, BR.g, 0.6 * (1 - z)); } }); g.restore(); }      // 빼앗은 기운이 아군에게 흘러간다
} });
function brNip(g, V, x, y, q, ang, col, sd) {      // 작은 물기: 마주 오는 발톱 자국 둘
  var G = K.G; if (q < 0 || q >= 1) return; G.glow(g, x, y, 13, col, (1 - q) * 0.6); G.slash(g, x + cos(ang) * 5, y + sin(ang) * 5, ang, 11, q, col, { arc: 2.1, w: 0.34, dir: 1 }); G.slash(g, x - cos(ang) * 5, y - sin(ang) * 5, ang + PI, 11, q, col, { arc: 2.1, w: 0.34, dir: 1 }); if (!V.lite) G.sparks(g, x, y, q, sd, BR.b, { n: 4, r: 17, up: 0.3, len: 5 });
}
function brBite(g, V, x, y, q, sc, col) {      // 큰 턱 한 쌍이 양옆에서 다물린다. q < 0 벌어져 다가옴, 0 다물림, 그 뒤 스러짐
  var G = K.G, op = q < 0 ? Math.pow(-q / 0.55, 0.55) : 0, a = q < 0 ? Math.min(1, (1 - op) * 4) : 1 - u01((q - 0.4) / 0.6), J = brJaw(), s, e = q < 0 ? 0 : G.back(u01(q * 5)) - 1;
  if (q >= 0) { G.glow(g, x, y, 80 * sc, col, a * 0.6); if (q < 0.2) G.glow(g, x, y, 46 * sc, '#ffffff', (0.2 - q) / 0.2 * 0.75); }
  for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x - s * (66 + 34 * op - e * 8) * sc, y + 34 * sc); g.scale(s, 1); g.rotate(-op * 0.62 + e * 0.1); F6.put(g, J, 0, 0, 0, sc, sc, a); g.restore(); }
  if (q < 0) return;
  if (q < 0.45) G.flare(g, x, y - 2, 30 * sc * (0.8 + q), BR.b, 1 - q / 0.45, 0.5); G.sparks(g, x, y, q, 12, BR.b, { n: 20, r: 88, up: 0.3, len: 14, w: 2 }); G.ring(g, x, y + 10, 14 + 104 * G.out(q), col, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1 }); G.lines(g, x, y, 34, 64 + 70 * G.out(q), 22, 5, BR.b, (1 - q) * (1 - q) * 0.4, 0.6);
}
function brNest() { return F6.bake('br_nest', 230, 170, 115, 156, function (q) {      // 그림자 개미탑: 울퉁불퉁한 탑 다섯, 안에서 푸른 불이 새는 굴 구멍들
  var T = [[-66, 58, 30], [64, 66, 32], [-34, 100, 34], [36, 110, 35], [0, 142, 44]], i, j; q.translate(-115, -156); T.forEach(function (o, n) { var cx = 115 + o[0], h = o[1], w = o[2]; function path() { q.beginPath(); q.moveTo(cx - w, 158); for (i = 1; i <= 7; i++) q.lineTo(cx - w * (1 - i / 7.6) * (1 + 0.24 * (hs(i, n) - 0.4)), 158 - h * i / 7); q.lineTo(cx + 2, 158 - h - 7); for (i = 7; i >= 1; i--) q.lineTo(cx + w * (1 - i / 7.6) * (1 + 0.24 * (hs(i, n + 9) - 0.4)), 158 - h * i / 7); q.lineTo(cx + w, 158); q.closePath(); }
    q.fillStyle = F6.lg(q, cx - w, 0, cx + w, 0, [0, '#8a78d8', 0.22, '#4a3a90', 0.6, '#1e1644', 1, '#0a0618']); q.strokeStyle = '#050310'; q.lineWidth = 2.4; path(); q.fill(); q.stroke(); q.save(); path(); q.clip(); q.strokeStyle = '#0a061880'; q.lineWidth = 2; for (i = 0; i < 9; i++) { q.beginPath(); q.moveTo(cx - w, 158 - h * i / 8 + 6); q.quadraticCurveTo(cx, 158 - h * i / 8 + 13, cx + w, 158 - h * i / 8 + 3); q.stroke(); } q.restore();
    for (j = 0; j < 2 + (h > 90 ? 2 : 0); j++) { var hx = cx + (hs(j, n + 20) - 0.5) * w * (0.9 - j * 0.16), hy = 146 - h * (0.16 + j * 0.19), r = 6.4 - j * 0.7; q.fillStyle = '#04020c'; q.beginPath(); q.ellipse(hx, hy, r, r * 1.15, 0, 0, PI * 2); q.fill(); q.fillStyle = F6.rg(q, hx, hy + 1, 0, r, [0, '#ffffff', 0.35, '#a8e0ff', 0.75, '#5a6af0', 1, '#1a105000']); q.beginPath(); q.ellipse(hx, hy + 1, r * 0.72, r * 0.84, 0, 0, PI * 2); q.fill(); } }); q.globalCompositeOperation = 'destination-out'; q.fillStyle = F6.lg(q, 0, 128, 0, 160, [0, '#00000000', 0.6, '#00000080', 1, '#000000']); q.fillRect(0, 126, 230, 44);      // 밑동은 잔디로 녹는다
}, 1.8); }

X.kind('z6_nest', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.1) / 1.1), i, h = G.back(u01(t / 0.5)), ny = y - 22, n = V.lite ? 8 : p.big ? 40 : 20, sh = t < 0.5 && !V.calmN ? 2 * sin(t * 90) : 0; g.save(); g.globalAlpha *= al; G.glow(g, x, ny - 50, 140, BR.v, 0.55 * u01(t / 0.3), 0.8); G.soft(g, x, ny + 2, 110, '#04020c', 0.8, 0.3); g.save(); g.beginPath(); g.rect(x - 130, ny - 190, 260, 196); g.clip(); F6.put(g, brNest(), x + sh, ny + 4 + (p.big ? 132 : 112) * (1 - h), 0, p.big ? 0.84 : 0.7, p.big ? 0.84 : 0.7); g.restore(); if (p.big && t > 0.5) { var jw = u01((t - 0.5) / 0.3), ja = V.calmN ? 0.2 : 0.18 + 0.16 * sin(t * 5); G.glow(g, x, ny - 92, 70, BR.r, 0.6 * jw); [-1, 1].forEach(function (s) { g.save(); g.translate(x + s * 26, ny - 62); g.scale(-s * 0.72 * jw, 0.72 * jw); g.rotate(ja); F6.put(g, brJaw(), 0, 0, 0, 1, 1); g.restore(); }); } G.glow(g, x, ny - 60, 60, BR.b, 0.25 + 0.12 * sin(tm * 5)); for (i = 0; i < (V.lite ? 4 : 9); i++) { var q = t / 1.3; if (q < 1) G.dust(g, x + (i - 4) * 23, ny + 4 + 4 * hs(i, 3), q, i, 0.95 * (1 - q), true, ['#1a1236', '#3a2c6c', '#6a58a8']); }
  for (i = 0; i < n; i++) { var b = i / n * PI * 2 + tm * (p.big && i % 2 ? -0.8 : 0.9), r = p.big ? i % 2 ? 84 : 112 : 96 + 6 * (i % 2), ax = x + cos(b) * r, ay = y + 10 + sin(b) * r * 0.5, hd = Math.atan2(cos(b) * 0.5, -sin(b)) + (p.big && i % 2 ? PI : 0), ba = V.calmN ? 0 : Math.abs(sin(t * 14 + i * 2)) * 1.6, a = u01((t - 0.3 - i * 0.03) / 0.25), lf = cos(hd) < 0; if (a <= 0) continue; G.soft(g, ax, ay + 5, 11, '#000000', 0.45 * a, 0.35); g.save(); g.translate(ax, ay - ba); g.rotate(lf ? hd + PI : hd); g.scale(lf ? -0.52 : 0.52, 0.52); F6.put(g, brAnt(), 0, 0, 0, 1, 1, a); g.restore(); }
  if (!V.lite) G.embers(g, x, y - 20, 210, 120, tm, 8, BR.b, 14, al); g.restore();
} });
both('beru', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('beru', big, { motion: big ? '그림자 떼로 몰아치고 큰 턱으로 물기' : '울부짖어 그림자 떼를 부르고 물기',
    cast: function (c) { open(c).castPose(BR.v).pose('shake', 0.3, 2).sfx('shout').sfx('dark'); var to = F6.aims(c, 4), o; if (!to.length) return; o = { x: c.cx, y: c.cy, to: to, top: F6.top(c, to), at: B.slice(), last: last, big: big };
      c.fx('f6_brfield', { x: c.cx, y: c.cy, to: to, top: o.top, last: last, big: big, dur: last + 4 }); c.fx('f6_brswarm', { x: c.ux, y: c.uy, to: to, top: o.top, at: o.at, last: last, big: big, al: big ? allies(c) : null, dur: last + 1.9 }); c.shake(0.2).wash(BR.d, 0.08, 0.6); if (K.G) K.G.buzz(c, [30, 30, 50]);
      c.at(last - 0.24, function (c2) { c2.sfx('leap'); }); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'slam' : 'slash').shake(L ? 0.5 : 0.12).stop(L ? 0.1 : 0); if (G) G.buzz(c, L ? [80, 40, 150] : 20);
      if (L) { var w = F6.one(c); c.at(0.38, function (c2) { c2.boom('quakeHit').sfx('dark').shake(0.34); c2.fx('z6_nest', { x: w.x, y: w.y, big: big, dur: big ? 3.8 : 3.3 }); if (G) G.buzz(c2, [70, 20, 40, 20, 40]); }); } if (L) c.flash(big ? '#ffc8e0' : BR.b, 0.1).boom('slam').boom('quakeHit').at(0.14, function (c2) { c2.shake(0.25); });
      c.hits(function (x, y) { c.burst(x, y - 0.5, [BR.v, BR.b, '#120a34'], L ? 7 : 3, { spd: L ? 90 : 50, up: 30, life: 0.4, size: 2 }); }, 4); } });
});

var JN = { r: '#ff3a14', o: '#ff8a2a', y: '#ffd86a', d: '#3a0a08' };
function jnSpear(k) { return F6.bake('jn_sp' + k, 60, 190, 30, 180, function (q) {      // 불의 창 (끝이 아래): 0 타는 창 · 1 식은 숯의 창
  var i, C = k ? ['#0c0606', '#2a1210', '#5a2418', '#c8481a'] : ['#8a1404', '#ff5a14', '#ffb83a', '#fff6d0']; if (!k) { q.shadowColor = '#ff6a14'; q.shadowBlur = 20; } q.fillStyle = C[0]; function body(m) { q.beginPath(); q.moveTo(0, 6 - m); q.lineTo(-13 + m, -30); q.lineTo(-5 + m * 0.5, -25); q.lineTo(-3.4 + m * 0.4, -150 + m * 4); q.quadraticCurveTo(0, -172 + m * 5, 3.4 - m * 0.4, -150 + m * 4); q.lineTo(5 - m * 0.5, -25); q.lineTo(13 - m, -30); q.closePath(); } body(-1.4); q.fill(); q.shadowBlur = 0; q.fillStyle = F6.lg(q, 0, -170, 0, 6, [0, C[0], 0.35, C[1], 0.8, C[2], 1, C[3]]); body(0); q.fill(); q.fillStyle = C[2]; body(3); q.fill(); if (!k) { q.fillStyle = C[3]; body(6.4); q.fill(); } else { q.strokeStyle = C[3]; q.lineWidth = 1.1; for (i = 0; i < 8; i++) { q.beginPath(); var y = -6 - i * 18; q.moveTo(-3, y); q.lineTo(1, y - 6); q.lineTo(-1, y - 11); q.lineTo(3, y - 16); q.stroke(); } }
  for (i = 0; i < 2; i++) { q.strokeStyle = i ? C[2] : C[0]; q.lineWidth = i ? 1.8 : 4; for (var s = -1; s <= 1; s += 2) { q.beginPath(); for (var j = 0; j <= 30; j++) { var z = j / 30; q[j ? 'lineTo' : 'moveTo'](s * sin(z * 15) * (7 - 3 * z), -34 - z * 108); } q.stroke(); } }
}, 2.6); }
function jnMelt(big) { return F6.bake('jn_melt' + (big ? 1 : 0), 290, 200, 145, 100, function (q) {      // 녹은 땅: 식은 껍질 판과 그 틈의 쇳물, 가운데는 끓는 못
  var R = 142, i, j, k, n = 16, m = 5, P = [], rr = [0, 24, 50, 80, 110, 142]; q.scale(1, 0.69); for (i = 0; i < n; i++) { P.push([]); for (j = 0; j <= m; j++) { var a = (i + (hs(i * 5 + j, 2) - 0.5) * 0.8) / n * PI * 2, r = rr[j] * (0.86 + 0.28 * hs(i * 3 + j, 4)); P[i].push([cos(a) * r, sin(a) * r]); } }
  q.fillStyle = F6.rg(q, 0, 0, 0, R, [0, '#fff2b0', 0.16, '#ffc24a', 0.42, '#ff6a1a', 0.72, '#b8280cd8', 0.9, '#3a0c0690', 1, '#1a060400']); q.beginPath(); q.arc(0, 0, R, 0, PI * 2); q.fill();
  for (i = 0; i < n; i++) for (j = 1; j < m; j++) { var A = P[i][j], B = P[(i + 1) % n][j], C = P[(i + 1) % n][j + 1], D = P[i][j + 1], cx = (A[0] + B[0] + C[0] + D[0]) / 4, cy = (A[1] + B[1] + C[1] + D[1]) / 4, s = 0.5 + 0.1 * j + 0.12 * hs(i, j); for (k = 0; k < 3; k++) { q.fillStyle = ['#ff9a3a', '#1a0a08', hs(i, j + 7) > 0.5 ? '#3a1a14' : '#2a1210'][k]; q.globalAlpha = k ? 1 - 0.13 * j : 0.5; var s2 = s * [1.12, 1, 0.76][k]; q.beginPath(); [A, B, C, D].forEach(function (p, u) { q[u ? 'lineTo' : 'moveTo'](cx + (p[0] - cx) * s2, cy + (p[1] - cy) * s2 - (k === 2 ? 1.2 : 0)); }); q.closePath(); q.fill(); } } q.globalAlpha = 1;
  q.globalCompositeOperation = 'destination-in'; q.fillStyle = F6.rg(q, 0, 0, 0, R, [0, '#000', 0.68, '#000', 1, '#0000']); q.fillRect(-146, -146, 292, 292);
}, 2); }
function jnFlame(g, x, y, w, h, t, sd, a) {      // 불의 혀 한 묶음
  if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; for (var L = 0; L < 3; L++) { g.fillStyle = [JN.r, JN.o, JN.y][L]; g.globalAlpha = a * [0.55, 0.75, 0.85][L]; for (var i = 0; i < 3; i++) { var k = 1 - L * 0.28, hh = h * k * (0.6 + 0.4 * Math.abs(sin(t * (4 + hs(i, sd) * 3) + i * 1.9 + sd))), ww = w * 0.34 * k, bx = x + (i - 1) * w * 0.3, sw = sin(t * 5 + i * 2.3 + sd) * ww * 0.7; g.beginPath(); g.moveTo(bx - ww, y); g.quadraticCurveTo(bx - ww + sw * 0.4, y - hh * 0.55, bx + sw, y - hh); g.quadraticCurveTo(bx + ww + sw * 0.4, y - hh * 0.5, bx + ww, y); g.quadraticCurveTo(bx, y + ww * 0.9, bx - ww, y); g.fill(); } } g.restore(); }
function jnSpot(p, i, T) { var L = i === p.at.length - 1, a = i * 2.39996 + 0.7, r = L ? 0 : 15 + 21 * hs(i, 4); return [T[0] + cos(a) * r, T[1] + 2 + sin(a) * r * 0.6]; }
X.kind('jn_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, T = F6.pos(V, p, p.tid) || [x, y], q = t - p.at[0], on = G.io(t / 0.3) * (1 - G.io((t - last - 0.8) / 1.2)), al = F6.cool(t - last, p.dur - last), hot, i, e; if (q < 0 || !p.T) p.T = [T[0], T[1]]; T = p.T;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.56; g.fillStyle = '#3a0804'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (q < 0) { e = u01(t / p.at[0]); G.glow(g, T[0], T[1] + 2, 70 * e, JN.r, 0.7 * e, 0.6); for (i = 0; i < 2; i++) G.ring(g, T[0], T[1] + 2, (i ? 62 : 88) - 26 * e, i ? JN.y : JN.r, 0.9 * u01(t * 6), { w: i ? 1.2 : 2.6, sq: 0.6 }); return; }
  e = 0.34 + 0.66 * G.out((t - p.at[0]) / (last - p.at[0] + 0.12)); hot = 1 - 0.7 * G.io((t - last - 0.3) / 2.2); g.save(); if (e < 0.985) { g.beginPath(); g.ellipse(T[0], T[1] + 2, 145 * e, 100 * e, 0, 0, PI * 2); g.clip(); } F6.put(g, jnMelt(), T[0], T[1] + 2, 0, p.big ? 1 : 0.82, null, al); if (hot > 0.35) F6.put(g, jnMelt(), T[0], T[1] + 2, 0, p.big ? 1 : 0.82, null, al * (hot - 0.3) * 0.5, true); g.restore(); G.glow(g, T[0], T[1] + 2, 130 * e, JN.r, al * hot * (0.5 + 0.12 * sin(time * 6)), 0.64); if (!V.lite) G.embers(g, T[0], T[1] + 40, 210, 120, V.calmN ? 0 : time, 21, JN.o, 16, al * hot * 0.9);
} });
function jnDraw(g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, n = p.at.length, T = F6.pos(V, p, p.tid) || [x, y], i, q, z, e, P, a, k, tm = V.calmN ? 0 : time, cold = G.io((t - last - 0.5) / 1.2), out1 = 1 - G.io((t - last - 2) / 0.7); if (t < last || !p.T) p.T = [T[0], T[1]]; T = p.T; var hy = Math.max(v.top + 62, T[1] - 92);
  for (i = 0; i < n; i++) { var L = i === n - 1, big = L && p.big, S = big ? 1.34 : L ? 0.74 : 0.56, land = p.at[i]; P = p['s' + i] || (t >= land ? (p['s' + i] = jnSpot(p, i, T)) : jnSpot(p, i, T)); e = G.back(u01((t - 0.03 - i * 0.03) / 0.22)); z = u01((t - land + 0.15) / 0.15); a = i / Math.max(1, n - 1) * PI * 2 + t * 0.9; var ox = L ? 0 : cos(a) * 56, oy = L ? (big ? -40 : -14) : sin(a) * 17; if (t < land) { if (p.st) continue; var px = T[0] + ox + (P[0] - T[0] - ox) * z, py = hy + oy + (P[1] - hy - oy) * z * z; if (big && z <= 0) py = v.y0 + 60 * e - 30; if (e <= 0) continue; if (z > 0) G.streak(g, px, py - 210 * S, px, py - 90 * S, 13 * S, JN.r, 0.7); G.glow(g, px, py - 50 * S, 50 * S, JN.r, 0.8 * u01(t * 5)); F6.put(g, jnSpear(0), px, py, sin(t * 7 + i) * 0.03, S * e, null, 1); jnFlame(g, px, py - 126 * S, 26 * S, 40 * S, tm, i, 0.9 * u01(t * 4)); continue; }
    q = t - land; a = out1; if (a > 0 && p.st) { k = (L || i % 2 ? 0.16 : -0.2) * hs(i, 6) + (q < 0.3 && !V.calmN ? sin(q * 50) * 0.06 * (1 - q / 0.3) : 0); G.soft(g, P[0], P[1] + 2, 15 * S, '#0a0202', 0.6 * a, 0.45); g.save(); g.beginPath(); g.ellipse(P[0], P[1] + 1 - 200, 120, 200, 0, 0, PI * 2); g.clip(); F6.put(g, jnSpear(1), P[0], P[1] + 13 * S, k, S, null, a * cold); F6.put(g, jnSpear(0), P[0], P[1] + 13 * S, k, S, null, a * (1 - cold)); g.restore(); jnFlame(g, P[0], P[1] + 2, 34 * S, 54 * S * (1 - 0.6 * cold), tm, i + 3, a * (1 - cold * 0.7)); }
    if (!p.st && !L && q < 0.5) { e = q / 0.5; if (q < 0.08) G.glow(g, P[0], P[1] - 6, 40, '#ffffff', (1 - q / 0.08) * 0.9); G.glow(g, P[0], P[1] - 6, 46, JN.o, (1 - e) * 0.9); G.ring(g, P[0], P[1], 8 + 46 * G.out(e), JN.y, (1 - e) * (1 - e), { w: 4.6 * (1 - e) + 1, sq: 0.6 }); G.sparks(g, P[0], P[1] - 6, e, i, JN.y, { n: 11, r: 52, up: 0.9, len: 10, w: 1.7 }); G.debris(g, P[0], P[1], e, i + 9, '#5a2418', { n: 6, r: 42, h: 32, s: 3, dark: '#1a0806' }); } }
  q = t - last; if (q > 0 && !p.st) { var R = p.big ? 128 : 96; e = q / 0.95; if (q < 0.12) G.glow(g, T[0], T[1] - 10, R * 0.8, '#fff2c0', (1 - q / 0.12) * 0.6); if (e < 1) { G.glow(g, T[0], T[1] - 10, R * 1.3, JN.r, (1 - e) * 0.8); var rr = 20 + R * G.out(e), m = V.lite ? 12 : 22, W = []; for (i = 0; i < m; i++) { a = i / m * PI * 2; W.push([cos(a), sin(a), i]); } W.sort(function (A, B) { return A[1] - B[1]; }); W.forEach(function (w) { jnFlame(g, T[0] + w[0] * rr, T[1] + 6 + w[1] * rr * 0.62, 34, (p.big ? 74 : 54) * (1 - e * 0.72) * G.out(q / 0.1), tm * 1.3, w[2], (1 - e) * Math.min(1, 0.12 + q * 4)); }); G.ring(g, T[0], T[1] + 6, rr, JN.y, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); G.sparks(g, T[0], T[1] - 8, e, 3, JN.y, { n: 24, r: 120, up: 1, len: 14, w: 2 }); }      // 둥글게 밀려 나가는 불의 벽
    if (p.big && e < 1.3) { for (i = 0; i < 9; i++) { a = i / 9 * PI * 2 + 0.3; z = u01(q / (0.75 + 0.3 * hs(i, 2))); if (z >= 1) continue; for (k = 0; k < 6; k++) { var z2 = z - k * 0.045; if (z2 <= 0) break; var r = (36 + 70 * hs(i, 3)) * z2, h2 = (96 + 50 * hs(i, 4)) * 4 * z2 * (1 - z2); G.glow(g, T[0] + cos(a) * r, T[1] + sin(a) * r * 0.62 - h2, 15 - k * 1.8, k ? JN.o : '#fff2c0', (1 - k / 7) * (1 - z * z)); G.glow(g, T[0] + cos(a) * r, T[1] + sin(a) * r * 0.62 - h2, 7 - k, JN.y, 1 - z * z); } } } }      // 꽃처럼 터져 오르는 용암 줄기
}
X.kind('jn_hover', { L: 1, ink: true, draw: jnDraw }); X.kind('jn_stuck', { L: 0, ink: true, draw: jnDraw });      // 꽂힌 창은 유닛 뒤에: 앞에 두면 유닛을 비우는 손이 밑동을 지워 적의 위쪽에 떠 보인다
both('jongin', function (big, S, B) {
  var last = B[B.length - 1], D0 = 0.4;
  K.reg('jongin', big, { motion: big ? '불 창 일곱 뒤에 탑만 한 창을 꽂기' : '둥글게 선 불 창을 차례로 꽂기',
    cast: function (c) { open(c).castPose(JN.r).sfx('fire').sfx('tap'); var t = F6.one(c), at = B.map(function (b) { return D0 + b; }); c.fx('jn_scar', { x: t.x, y: t.y, tid: t.id, at: at, last: D0 + last, big: big, dur: D0 + last + 4.2 }); c.fx('jn_hover', { x: t.x, y: t.y, tid: t.id, at: at, last: D0 + last, big: big, dur: D0 + last + 2.75 }); c.fx('jn_stuck', { st: 1, x: t.x, y: t.y, tid: t.id, at: at, last: D0 + last, big: big, dur: D0 + last + 2.75 }); c.wash('#5a0a04', 0.07, D0 + last); if (K.G) K.G.buzz(c, 16); if (big) c.at(D0 + last - 0.3, function (c2) { c2.sfx('fallWhistle'); }); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; c.boom(L ? 'fireRoar' : 'fire').sfx('pike_thrust').shake(L ? (big ? 0.58 : 0.44) : 0.2).stop(L ? 0.1 : 0.01); if (G) G.buzz(c, L ? [90, 40, 150] : 22); if (L) { c.boom('meteorHit').flash('#fff2c0', 0.1).wash(JN.r, 0.09, 0.7); c.at(0.18, function (c2) { c2.shake(0.3); }); } c.burst(t.x, t.y, [JN.r, JN.y, JN.d], L ? 12 : 4, { spd: 90, up: 60, life: 0.5, size: 3 }); } });
});

var CH = { pk: '#ffb8d8', w: '#fff0f8', d: '#c8508a', dd: '#7a2050', st: '#e8ecf4' };
function chBloom(k) { return F6.bake('ch_bl' + k, 200, 200, 100, 100, function (q) {      // 칼자국으로 된 꽃: 휘어진 칼날 꽃잎 (0 여섯 잎 · 1 여덟 잎 두 겹 · 2 땅에 남는 가는 금)
  var L, i, n, r, w, P = k === 1 ? [[9, 96, 0], [9, 68, 0.35], [6, 38, 0.1]] : [[6, 94, 0], [6, 56, 0.52]]; for (L = 0; L < P.length; L++) { n = P[L][0]; r = P[L][1]; for (i = 0; i < n; i++) { q.save(); q.rotate(i / n * PI * 2 + P[L][2]); w = r * 0.34; if (k === 2) { q.strokeStyle = '#3a1028'; q.lineWidth = 4.6; pet(r, w); q.stroke(); q.strokeStyle = '#ffb8d8'; q.lineWidth = 1.5; q.stroke(); q.beginPath(); q.moveTo(8, 0); q.quadraticCurveTo(r * 0.5, -w * 0.3, r * 0.84, 0); q.stroke(); } else { q.shadowColor = '#ff6ab0'; q.shadowBlur = 14; q.fillStyle = F6.lg(q, 4, 0, r, 0, [0, '#ff8ac0', 0.35, '#ffd0e6', 0.8, '#ffffff', 1, '#ffffff']); q.globalAlpha = 0.82; pet(r, w); q.fill(); q.shadowBlur = 0; q.globalAlpha = 1; q.strokeStyle = '#ffffff'; q.lineWidth = 2; q.stroke(); q.strokeStyle = '#e05a9a'; q.globalAlpha = 0.8; q.lineWidth = 1; for (var m = -1; m <= 1; m++) { q.beginPath(); q.moveTo(r * 0.16, 0); q.quadraticCurveTo(r * 0.5, m * w * 0.52 - w * 0.12, r * 0.86, m * w * 0.14); q.stroke(); } } q.restore(); } } q.globalAlpha = 1; if (k !== 2) { q.fillStyle = F6.rg(q, 0, 0, 0, 17, [0, '#ffffff', 0.4, '#fff2b0', 1, '#ffd86a00']); q.fillRect(-18, -18, 36, 36); }
  function pet(r, w) { q.beginPath(); q.moveTo(3, 0); q.bezierCurveTo(r * 0.24, -w * 1.15, r * 0.74, -w * 1.02, r, -w * 0.06); q.bezierCurveTo(r * 0.8, w * 0.5, r * 0.34, w * 0.86, 3, 0); q.closePath(); }
}, 2.2); }
function chFlake() { return F6.bake('ch_flake', 260, 260, 130, 130, function (q) {      // 칼춤의 자취: 여섯 갈래로 얽힌 은빛 칼금. 눈 결정처럼 가지를 친다 (속은 비었다)
  var i, k, j; function cut(x0, y0, mx, my, x1, y1, w) { var dx = y1 - y0, dy = x0 - x1, n = Math.sqrt(dx * dx + dy * dy) || 1; dx *= w / n; dy *= w / n; q.beginPath(); q.moveTo(x0, y0); q.quadraticCurveTo(mx + dx, my + dy, x1, y1); q.quadraticCurveTo(mx - dx, my - dy, x0, y0); q.closePath(); }
  function P(c, e) { q.fillStyle = c; q.fill(); if (e) { q.strokeStyle = e; q.lineWidth = 0.8; q.stroke(); } } for (k = 0; k < 2; k++) for (i = 0; i < 6; i++) { q.save(); q.rotate(i * PI / 3); if (!k) { q.shadowColor = '#ff6ab8'; q.shadowBlur = 20; } var C = k ? '#ffffff' : '#ffb8e0', E2 = k ? '#8a5a9a' : null; for (j = 0; j < 4; j++) { var x = 30 + j * 23, l = [22, 38, 28, 16][j]; [-1, 1].forEach(function (m) { cut(x, 0, x + l * 0.25, m * l * 0.433, x + l * 0.5, m * l * 0.866, 1.9); P(C, E2); }); } cut(4, 0, 65, 0, 127, 0, 3.4); P(C, E2); cut(26, -15, 30, 0, 26, 15, 1.4); P(k ? '#ffd0ea' : C, E2); q.fillStyle = k ? '#ffe8f6' : C; q.beginPath(); q.moveTo(121, 0); q.lineTo(112, 4.6); q.lineTo(103, 0); q.lineTo(112, -4.6); q.fill(); q.restore(); }
}, 2); }
function chBlade() { return F6.bake('ch_blade', 110, 22, 92, 11, function (q) { q.strokeStyle = '#1c1428'; q.lineWidth = 1.5; q.fillStyle = F6.lg(q, 0, -4, 0, 4, [0, '#ffffff', 0.45, '#e0e8f6', 0.55, '#96a4c0', 1, '#5a6684']); q.beginPath(); q.moveTo(14, -2); q.quadraticCurveTo(-20, 4, -66, 3.6); q.lineTo(-66, -2.4); q.quadraticCurveTo(-20, -1.6, 14, -2); q.fill(); q.stroke(); q.fillStyle = '#d8a8c0'; q.fillRect(-70, -6, 4, 12); q.strokeRect(-70, -6, 4, 12); q.fillStyle = '#3a2a4a'; q.fillRect(-88, -2.4, 18, 5); q.strokeRect(-88, -2.4, 18, 5); }, 3); }      // 은빛 칼 (끝이 오른쪽)
function chWay(p, x, y, s) { var c0 = cos(p.a), s0 = sin(p.a), L = p.ln + 22, d = -12 + s * (L + 12), o = sin(s * PI * 2.6) * 19 * sin(PI * Math.min(1, s * 1.1 + 0.05)); return [x + c0 * d - s0 * o, y + s0 * d + c0 * o]; }
function chSpot(p, x, y, i) { var n = p.n, s = (i + 0.6) / n, P = chWay(p, x, y, s * 0.92); return P; }
function chPetal(g, x, y, s, r, k, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(r); g.scale(1, 0.25 + 0.75 * Math.abs(k)); g.fillStyle = CH.d; g.beginPath(); g.moveTo(-s * 1.1, 0); g.bezierCurveTo(-s * 0.3, -s * 0.9, s * 0.8, -s * 0.7, s * 1.3, 0); g.bezierCurveTo(s * 0.6, s * 0.6, -s * 0.4, s * 0.7, -s * 1.1, 0); g.fill(); g.fillStyle = CH.w; g.beginPath(); g.moveTo(-s * 0.9, -s * 0.06); g.bezierCurveTo(-s * 0.3, -s * 0.72, s * 0.7, -s * 0.56, s * 1.06, -s * 0.06); g.bezierCurveTo(s * 0.5, s * 0.3, -s * 0.4, s * 0.36, -s * 0.9, -s * 0.06); g.fill(); g.restore(); }
X.kind('f6_chfloor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.go, fin = p.fin, on = G.io(t / 0.25) * (1 - G.io((t - fin - 0.5) / 1.2)), al = F6.cool(t - fin, p.dur - fin), i, k, e, P; x = p.o[0] * 16 + 8; y = p.o[1] * 16 + 14;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.56; g.fillStyle = '#1c1236'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (q < 0) { G.ring(g, x, y, 34 * G.out(t / p.go), CH.pk, 0.9, { w: 2, sq: 0.6 }); G.glow(g, x, y, 40, CH.d, 0.5, 0.6); return; } e = u01(q / 0.2);
  for (k = 0; k < 4; k++) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; if (k > 1) g.globalCompositeOperation = 'lighter'; g.strokeStyle = ['#140a1e', '#3a1430', '#ff7ab8', '#ffffff'][k]; g.lineWidth = [10, 6, 3, 1][k]; g.globalAlpha *= al * [0.6, 0.9, 0.55, 0.85][k]; g.beginPath(); for (i = 0; i <= 50 * e; i++) { P = chWay(p, x, y, i / 50); g[i ? 'lineTo' : 'moveTo'](P[0], P[1]); } g.stroke(); g.restore(); }
  for (i = 0; i < p.n; i++) { k = t - p.at[i]; if (k < 0) continue; P = chSpot(p, x, y, i); e = G.back(u01(k / 0.2)) * 0.5; G.soft(g, P[0], P[1], 46, '#140a1e', 0.6 * al, 0.6); g.save(); g.translate(P[0], P[1]); g.scale(1, 0.62); g.rotate(i * 0.7); F6.put(g, chBloom(2), 0, 0, 0, e, null, al); g.restore(); G.glow(g, P[0], P[1], 42, CH.d, al * 0.4, 0.6); } k = t - fin; if (p.big && k > 0) { P = chWay(p, x, y, 0.5); g.save(); g.translate(P[0], P[1]); g.scale(1, 0.62); F6.put(g, chFlake(), 0, 0, 0.2, 0.98 * G.out(k / 0.2), null, al * 0.45); g.restore(); }
  if (!V.lite) for (i = 0; i < 20; i++) { k = (t - fin - hs(i, 2) * 0.7) / 1.5; if (k < 1) continue; P = chWay(p, x, y, hs(i, 3)); chPetal(g, P[0] + (hs(i, 4) - 0.5) * 120, P[1] + (hs(i, 5) - 0.5) * 84, 3.4, i * 1.7, 0.5, al); }
} });
X.kind('ch_petals', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, q = t - p.go, fin = p.fin, i, j, k, e, P, Q, a; x = p.o[0] * 16 + 8; y = p.o[1] * 16 + 8; if (q < 0) { for (i = 0; i < 7; i++) { a = i * 0.9 + t * 7; k = 1 - t / p.go; chPetal(g, x + cos(a) * (12 + 34 * k), y - 4 + sin(a) * (8 + 22 * k), 4, a, 1, 1 - k); } G.slash(g, x, y - 2, -PI / 2, 26, u01(t / p.go), CH.pk, { arc: 5.6, w: 0.2, sq: 0.7 }); return; }
  e = u01(q / 0.2); k = 1 - u01((q - 0.22) / 0.5); if (k > 0) { g.save(); for (j = 0; j < 4; j++) { g.globalCompositeOperation = j ? 'lighter' : 'source-over'; g.fillStyle = ['#c8508a', '#ff7ab8', '#ffd0e6', '#ffffff'][j]; g.globalAlpha = k * [0.5, 0.6, 0.85, 1][j]; g.beginPath(); for (var s = 0; s < 2; s++) for (i = 0; i <= 34; i++) { var z = (s ? 34 - i : i) / 34, zz = Math.max(0, e - 0.95 + 0.95 * z) * (z > 0 || e < 1 ? 1 : 1), w = [20, 14, 7, 2][j] * sin(PI * Math.pow(z, 1.4)) * (0.6 + 0.4 * k), A = chWay(p, x, y - 5, zz), B = chWay(p, x, y - 5, Math.min(1, zz + 0.02)), an = Math.atan2(B[1] - A[1], B[0] - A[0]) || p.a, wv = sin(z * 9 - q * 12) * 4 * (1 - z), m = s ? w * 0.45 : -w; g.lineTo(A[0] - sin(an) * (m + wv), A[1] + cos(an) * (m + wv)); } g.closePath(); g.fill(); } g.restore(); P = chWay(p, x, y - 5, e); Q = chWay(p, x, y - 5, Math.max(0, e - 0.03)); if (q < 0.34) { a = Math.atan2(P[1] - Q[1], P[0] - Q[0]); F6.put(g, chBlade(), P[0] + cos(a) * 10, P[1] + sin(a) * 10, a, 0.66, 0.66 * (cos(a) < 0 ? -1 : 1), 1 - u01((q - 0.22) / 0.12)); G.flare(g, P[0] + cos(a) * 16, P[1] + sin(a) * 16, 24, '#ffffff', 1 - q / 0.34, a); } }      // 나부끼는 칼빛과 앞서는 칼
  for (i = 0; i < p.n; i++) { k = (t - p.at[i] + 0.05) / 0.62; if (k <= 0 || k >= 1) continue; P = chSpot(p, x, y - 4, i); e = G.out(k * 2.4); a = k < 0.45 ? 1 : 1 - (k - 0.45) / 0.55; G.glow(g, P[0], P[1], 56, '#ff6ab0', a * 0.6); g.save(); g.translate(P[0], P[1]); g.scale(1, 0.72); g.rotate(i * 0.7 - 0.9 * (1 - e)); F6.put(g, chBloom(0), 0, 0, 0, 0.1 + 0.5 * e, null, a); g.restore(); for (j = 0; j < 6; j++) { var b = i * 0.7 + j * PI / 3; G.streak(g, P[0] + cos(b) * 10, P[1] + sin(b) * 7, P[0] + cos(b) * 74 * e, P[1] + sin(b) * 53 * e, 2.4 * (1 - k) + 0.2, '#ffffff', 1 - k); } G.ring(g, P[0], P[1] + 4, 10 + 56 * e, CH.pk, (1 - k) * (1 - k), { w: 4 * (1 - k) + 0.6, sq: 0.66 }); for (j = 0; j < (V.lite ? 3 : 8); j++) { b = j * 0.79 + i; var d = 14 + 54 * G.out(k); chPetal(g, P[0] + cos(b) * d, P[1] + sin(b) * d * 0.66 - 24 * sin(PI * k) * hs(j, i), 4.4, b + k * 7, cos(k * 12 + j), 1 - k * k); } }
  q = t - fin; P = chWay(p, x, y - 4, 0.5); if (p.big && q > -0.06 && q < 1.15) { k = u01((q + 0.06) / 1.2); e = G.back(u01((q + 0.06) / 0.3)); a = k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5; if (q >= 0 && q < 0.1) G.glow(g, P[0], P[1], 110, '#ffffff', (1 - q / 0.1) * 0.7); G.glow(g, P[0], P[1], 130, '#ff6ab0', a * 0.55); g.save(); g.translate(P[0], P[1]); g.scale(1, 0.7); g.rotate(0.2 - 1.3 * (1 - Math.min(1, e))); F6.put(g, chFlake(), 0, 0, 0, 0.98 * e, null, a); F6.put(g, chFlake(), 0, 0, PI / 6, 0.56 * e, null, a); g.restore(); G.ring(g, P[0], P[1] + 4, 24 + 130 * G.out(k * 1.6), '#ffffff', (1 - k) * (1 - k), { w: 8 * (1 - k) + 1, sq: 0.66 }); }      // 길을 덮는 큰 꽃
  if (q > 0) for (i = 0; i < (V.lite ? 8 : 26); i++) { k = (q - hs(i, 2) * 0.7) / 1.5; if (k <= 0 || k >= 1) continue; Q = chWay(p, x, y + 6, hs(i, 3)); chPetal(g, Q[0] + (hs(i, 4) - 0.5) * 120 + sin(k * 8 + i) * 10 * (1 - k), Q[1] + (hs(i, 5) - 0.5) * 84 - (1 - k) * (46 + 50 * hs(i, 6)) * Math.min(1, k * 8), 4.2, i * 1.7 + (1 - k) * 8, V.calmN ? 0.7 : cos(k * 15 + i), Math.min(1, k * 8)); }
} });
function chSaber() { return F6.bake('ch_saber', 60, 132, 30, 124, function (q) { q.translate(-30, -124);      // 땅에 꽂힌 가는 칼 (원점이 칼끝): 은빛 날, 꽃잎 꼴 코등이, 분홍 술
  q.fillStyle = '#1c1428'; q.beginPath(); q.moveTo(24.6, 44); q.lineTo(25.6, 114); q.lineTo(30, 126); q.lineTo(34.4, 114); q.lineTo(35.4, 44); q.fill(); q.fillStyle = F6.lg(q, 26, 0, 34, 0, [0, '#ffffff', 0.45, '#f0f4ff', 0.5, '#98a0c0', 1, '#d8dcf0']); q.beginPath(); q.moveTo(26, 44); q.lineTo(27, 113); q.lineTo(30, 122); q.lineTo(33, 113); q.lineTo(34, 44); q.fill(); q.fillStyle = '#2a1428'; q.fillRect(26, 12, 8, 30); q.strokeStyle = '#ff9ac8'; q.lineWidth = 1.5; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(26.4, 16 + i * 5.4); q.lineTo(33.6, 19 + i * 5.4); q.stroke(); }
  q.strokeStyle = '#7a2050'; q.lineWidth = 1.2; for (i = 0; i < 5; i++) { q.save(); q.translate(30, 42); q.scale(1, 0.6); q.rotate(i * PI * 0.4 - PI / 2); q.fillStyle = F6.rg(q, 7, 0, 0, 11, [0, '#ffffff', 0.5, '#ffb8d8', 1, '#e8609c']); q.beginPath(); q.ellipse(9, 0, 9, 6.4, 0, 0, PI * 2); q.fill(); q.stroke(); q.restore(); } q.fillStyle = '#ffe890'; q.beginPath(); q.arc(30, 42, 3, 0, PI * 2); q.fill(); q.fillStyle = '#ffd868'; q.beginPath(); q.arc(30, 10, 4, 0, PI * 2); q.fill(); q.strokeStyle = '#c8508a'; q.lineWidth = 2; q.beginPath(); q.moveTo(30, 9); q.bezierCurveTo(44, 2, 50, 16, 46, 30); q.stroke(); q.lineWidth = 1; for (i = -2; i < 3; i++) { q.beginPath(); q.moveTo(46, 29); q.lineTo(46 + i * 2, 44); q.stroke(); } q.globalCompositeOperation = 'destination-out'; q.fillStyle = F6.lg(q, 0, 104, 0, 128, [0, '#00000000', 1, '#000000']); q.fillRect(0, 104, 60, 28);      // 칼끝은 땅에 묻힌다
}, 2); }

X.kind('z6_dance', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.1) / 1.1), n = p.big ? 10 : 7, I = [], i, ca = cos(p.a), sa = sin(p.a), vt = Math.abs(sa) > 0.7, L = p.ln + (p.big ? 100 : 74); for (i = 0; i < n; i++) { var d = -14 + L * (i + 0.3) / n, o = vt ? (i % 2 ? 1 : -1) * 42 : i % 2 ? 44 : -27; I.push([x + ca * d + (vt ? o : 0), y + 8 + sa * d + (vt ? 0 : o), i]); } if (vt) I.sort(function (a, b) { return a[1] - b[1]; });
  g.save(); g.globalAlpha *= al; var rb = u01((t - 0.5) / 0.55); function silk(back) { if (rb <= 0) return; var N = 72, k, c; for (k = 0; k < 3; k++) { g.strokeStyle = ['#7a2050', back ? '#e0609c' : '#ffa0cc', '#fff0f8'][k]; g.lineWidth = [8, 6, 1.4][k]; g.lineCap = 'round'; g.beginPath(); var on = 0; for (c = 0; c <= N * rb; c++) { var s = c / N * (n - 1), j = Math.min(n - 2, Math.floor(s)), m = s - j, w = sin(s * PI + PI / 2), px = I[j][0] + (I[j + 1][0] - I[j][0]) * m, py = I[j][1] + (I[j + 1][1] - I[j][1]) * m - 36 + 9 * sin(s * PI) + (V.calmN ? 0 : 3 * sin(t * 4 + s * 2)) + (k === 2 ? -1.6 : 0); if (w < 0 === back) { g[on ? 'lineTo' : 'moveTo'](px, py); on = 1; } else on = 0; } g.stroke(); } }
  I.forEach(function (o) { G.glow(g, o[0], o[1] - 40, 34, CH.pk, 0.4 * u01((t - o[2] * 0.075) / 0.16)); }); silk(true); I.forEach(function (o) { g.globalAlpha = al * (p.big && !vt && o[2] % 2 ? 1 - 0.5 * u01((t - 2) / 0.5) : 1); var T = o[2] * 0.075, u = u01((t - T) / 0.16), af = t - T - 0.16, r = af > 0 && af < 0.5 && !V.calmN ? 0.07 * sin(af * 55) * Math.exp(-af * 9) : 0; if (u <= 0) return; G.shadow(g, o[0], o[1] - 2, 16, 0.5 * u); F6.put(g, chSaber(), o[0], o[1] - 110 * (1 - u * u), (o[2] - (n - 1) / 2) * 0.035 + r, p.big ? 0.8 : 0.7, p.big ? 0.8 : 0.7); if (af > 0 && af < 0.5) { G.ring(g, o[0], o[1], 5 + 22 * G.out(af * 2), '#ffffff', 1 - af * 2, { w: 2, sq: 0.5 }); G.dust(g, o[0], o[1] + 1, af * 2, o[2], 0.8 * (1 - af * 2)); } }); g.globalAlpha = al; silk(false);
  for (i = 0; i < (V.lite ? 5 : 18); i++) { var z = (tm * 0.35 + hs(i, 3)) % 1, d2 = L * hs(i, 4); chPetal(g, x + ca * d2 + 20 * sin(z * 6 + i), y + sa * d2 - 84 + 96 * z + (vt ? 0 : -10), 4 + 2 * hs(i, 6), z * 7 + i, sin(z * 11 + i), sin(PI * z)); } g.restore();
} });
both('chahaein', function (big, S, B) {
  var n = big ? 5 : 3, dq = 0.12, go = B[0], at = [], i, fin; for (i = 0; i < n; i++) at.push(go + dq + 0.4 + i * 0.4); fin = big ? go + dq + 2.1 : at[n - 1] + 0.1;
  K.reg('chahaein', big, { motion: big ? '칼길에 꽃을 피우고 큰 꽃으로 마치기' : '춤추듯 지나가 칼꽃을 피우기',
    cast: function (c) { open(c).castPose(CH.pk).pose('back', Math.max(0.1, B[0] - 0.05), 2).sfx('swoosh'); c.o = [c.ux, c.uy]; var ln = (c.S.len || 4) * 16; c.fx('f6_chfloor', { x: c.ux, y: c.uy, o: c.o, a: c.ang, ln: ln, n: n, at: at, go: go, fin: fin, big: big, dur: fin + 3.6 }); c.fx('ch_petals', { x: c.ux, y: c.uy, o: c.o, a: c.ang, ln: ln, n: n, at: at, go: go, fin: fin, big: big, dur: fin + 2.3 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c) { c.boom('slash').sfx('swoosh').shake(0.34).stop(0.07).flash(CH.w, 0.08); if (K.G) K.G.buzz(c, [60, 30, 80]); var o = c.o || [c.ux, c.uy]; c.at(big ? fin - go - 0.45 : fin - go + 0.05, function (c2) { c2.fx('z6_dance', { x: o[0], y: o[1], a: c.ang, ln: (c.S.len || 4) * 16, big: big, dur: big ? 3.8 : 3.3 }); for (var k = 0; k < (big ? 10 : 7); k++) c2.at(0.14 + k * 0.075, function (c3) { c3.sfx('pike_thrust').shake(0.1); if (K.G) K.G.buzz(c3, 14); }); }); },
    zoneTick: function (c) { c.sfx('slash').sfx('cle_bell').shake(0.2); if (K.G) K.G.buzz(c, 26); },
    zoneEnd: function (c) { if (big) { c.sfx('slam').boom('slash').shake(0.5).flash(CH.w, 0.09).wash(CH.pk, 0.06, 0.5); if (K.G) K.G.buzz(c, [80, 30, 130]); } else { c.sfx('slash').shake(0.2); if (K.G) K.G.buzz(c, 30); } } });
});

var BG = { c: '#7ae8ff', w: '#f0fcff', d: '#2a7a8a', gd: '#ffe08a' };
function bgHex(k) { return F6.bake('bg_hex' + k, 26, 26, 13, 13, function (q) {      // 육각 유리판 한 장: 빛나는 모서리, 비친 빛, 모서리의 그늘 (0 푸름 · 1 금빛 · 2 번쩍임)
  function hx(r) { q.beginPath(); for (var i = 0; i < 6; i++) q.lineTo(cos(i * PI / 3 + PI / 6) * r, sin(i * PI / 3 + PI / 6) * r); q.closePath(); } var C = [['#1a7aa0', '#7ae8ff', '#e8fcff'], ['#a86a10', '#ffd060', '#fff6d0'], ['#bff4ff', '#ffffff', '#ffffff']][k];
  hx(10.6); q.fillStyle = F6.lg(q, -8, -10, 8, 10, [0, C[1] + (k === 2 ? 'ff' : '90'), 0.42, C[0] + (k === 2 ? 'ff' : '48'), 0.58, C[0] + (k === 2 ? 'e0' : '38'), 1, C[1] + (k === 2 ? 'ff' : '70')]); q.fill(); q.save(); q.clip(); q.fillStyle = '#ffffff50'; q.beginPath(); q.moveTo(-11, -2); q.lineTo(2, -12); q.lineTo(6, -12); q.lineTo(-11, 2); q.fill(); q.restore();
  q.shadowColor = C[1]; q.shadowBlur = 8; q.strokeStyle = C[1]; q.lineWidth = 1.5; hx(10.4); q.stroke(); q.shadowBlur = 0; q.strokeStyle = C[2]; q.lineWidth = 0.6; hx(10.4); q.stroke();
}, 4); }
function bgFloor() { return F6.bake('bg_floor', 290, 200, 145, 100, function (q) {      // 벌집 마루: 가운데가 밝고 가장자리로 풀린다. 군데군데 판 하나가 빛난다
  var s = 11, r, c, x, y, d, i; q.lineWidth = 1; for (r = -10; r <= 10; r++) for (c = -9; c <= 9; c++) { x = c * s * 1.5; y = (r + (c % 2 ? 0.5 : 0)) * s * 1.732 * 0.62; d = Math.hypot(x / 142, y / 98); if (d > 1) continue; q.beginPath(); for (i = 0; i < 6; i++) q.lineTo(x + cos(i * PI / 3) * s * 0.92, y + sin(i * PI / 3) * s * 0.92 * 0.62); q.closePath(); var h = hs(r * 31 + c, 4); q.globalAlpha = (1 - d * d) * (h > 0.82 ? 0.75 : 0.26); q.fillStyle = h > 0.82 ? '#7ae8ff' : '#1c6a88'; q.fill(); q.globalAlpha = (1 - d * d) * 0.95; q.strokeStyle = '#a8f2ff'; q.stroke(); }
}, 2); }
X.kind('f6_bgfloor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, v = F6.view(V), C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), on = G.out(t / 0.5), al = F6.cool(t - last, p.dur - last), dk = G.io(t / 0.3) * (1 - G.io((t - last - 0.6) / 1.4)), i, q, tm = G.t(V, time);
  if (dk > 0) { g.save(); g.globalAlpha *= dk * 0.52; g.fillStyle = '#04222c'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, C[0], C[1], 140, '#1a8ab0', al * on * 0.5, 0.66); g.save(); if (on < 1) { g.beginPath(); g.ellipse(C[0], C[1], 150 * on, 104 * on, 0, 0, PI * 2); g.clip(); } F6.put(g, bgFloor(), C[0], C[1] + 3, 0, 1, 1, al * (0.66 + 0.1 * sin(tm * 2)), true); g.restore();
  for (i = 0; i < p.at.length; i++) { q = (t - p.at[i]) / 0.7; if (q > 0 && q < 1) { G.ring(g, C[0], C[1] + 3, 20 + 120 * G.out(q), p.big && i === p.at.length - 1 ? BG.gd : BG.w, (1 - q) * 0.9, { w: 4 * (1 - q) + 1, sq: 0.68 }); } }
} });
function bgShell(p, R) {      // 지붕의 판 자리를 한 번 셈한다: [x, y, 폭, 높이, 기울기, 높이 순서, 앞뒤, 방위]
  var S = [], r, n, i, el0, N = 6; for (r = 0; r < N; r++) { el0 = (r + 0.35) / N * PI / 2; n = Math.max(1, Math.round(cos(el0) * R * 2 * PI / 21)); for (i = 0; i < n; i++) { var az = (i + (r % 2) * 0.5) / n * PI * 2, d = sin(az); S.push([cos(az) * cos(el0) * R, d * cos(el0) * R * 0.5 - sin(el0) * R * 0.92, Math.max(0.18, Math.sqrt(1 - Math.pow(cos(az) * cos(el0), 2))), Math.max(0.3, Math.abs(d * 0.86 * cos(el0)) + sin(el0) * 0.5), cos(az) * (0.5 - 0.5 * el0), r + hs(i, r) * 0.8, d, az]); } } return S.sort(function (a, b) { return a[6] - b[6]; });
}
X.kind('bg_dome', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), tm = G.t(V, time), L, i, q, z, s, k, e, H = [bgHex(0), bgHex(1), bgHex(2)], fin = t - last, al = 1 - G.io((fin - 0.9) / 1);
  if (!p.R) { var mr = 40; p.to.forEach(function (id) { var P = F6.pos(V, p, id); if (P) mr = Math.max(mr, Math.hypot(P[0] - C[0], (P[1] - C[1]) * 1.9) + 24); }); p.R = Math.min(82, Math.ceil(mr / 6) * 6); }
  for (L = 0; L < (p.big ? 2 : 1); L++) { var R = p.R + L * 17, S = p['sh' + L] || (p['sh' + L] = bgShell(p, R)), t0 = L ? 0.3 : 0.04, cy = C[1] + 9, done = !V.lite && t > t0 + (L ? 0 : 0.54) && fin <= 0.9; if (done) { g.save(); if (L && t < t0 + 0.5) { var rv = G.out((t - t0) / 0.5) * (R * 1.7 + 50); g.beginPath(); g.rect(C[0] - R * 1.4 - 30, cy + R * 0.7 - rv, R * 2.8 + 60, rv); g.clip(); }      // 둘째 겹은 아래에서 위로 드러난다
      var W9 = R * 1.3 + 20, sh9 = F6.bake('bg_roof' + L + '_' + R + (p.big ? 'v' : ''), W9 * 2, R * 1.7 + 50, W9, R * 1.08 + 26, function (q2) { S.forEach(function (o) { q2.save(); q2.translate(o[0], o[1]); q2.rotate(o[4] * 0.8); q2.scale(o[2], o[3] + 0.12); F6.put(q2, H[L], 0, 0, 0, 1, 1, (o[6] > 0 ? 1 : 0.3) * (L ? 0.6 : 0.72)); q2.restore(); }); }, 2); F6.put(g, sh9, C[0], cy, 0, 1, 1, al); g.restore(); } for (i = 0; i < S.length; i++) { s = S[i]; if (V.lite && i % 2) continue; z = u01((t - t0 - s[5] * 0.055) / 0.2); if (z <= 0) continue; e = V.calmN ? 1 : G.back(z); var away = fin > 0.9 ? Math.pow(u01((fin - 0.9 - hs(i, 3) * 0.35) / 0.8), 2) : 0, px = C[0] + s[0] * (1 + (1 - z) * 0.5 + away * 0.2), py = cy + s[1] + (1 - z) * 24 - away * 46, fr = s[6] > 0 ? 1 : 0.3, pul = 0; for (k = 0; k < p.at.length; k++) { q = t - p.at[k]; pul = Math.max(pul, 1 - Math.abs(q - (s[5] + 0.6) * 0.05) / 0.1); } if (fin > 0) pul = Math.max(pul, 1 - Math.abs(fin - (s[0] + R) / (2 * R) * 0.3) / 0.09);
      if (done && pul <= 0) continue; g.save(); g.translate(px, py); g.rotate(s[4] * 0.8); g.scale(s[2] * e, s[3] * e + 0.12); var A = al * (1 - away) * fr * Math.min(1, z * 2); if (!done) F6.put(g, H[L], 0, 0, 0, 1, 1, A * (L ? 0.6 : 0.72)); if (pul > 0) F6.put(g, H[2], 0, 0, 0, 1, 1, A * pul * 0.24, true); g.restore(); } }
  p.to.forEach(function (id, m) { var P = F6.pos(V, p, id); if (!P) return; for (k = 0; k < p.at.length; k++) { q = (t - p.at[k]) / 0.55; if (q <= 0 || q >= 1) continue; G.ring(g, P[0], P[1] + 1, 5 + 14 * G.out(q), BG.w, (1 - q), { w: 1.8 }); g.save(); g.translate(P[0], P[1] + 2 - 30 * G.out(q)); g.scale(0.8, 0.34); F6.put(g, H[p.big && k === p.at.length - 1 ? 1 : 0], 0, 0, 0, 1, 1, (1 - q), true); g.restore(); if (!V.lite) G.sparks(g, P[0], P[1] - 4, q, m + k * 3, BG.w, { n: 4, r: 13, up: 1.4, grav: -14, len: 4 }); } });      // 박자마다 발밑에서 떠오르는 육각 빛
  if (fin > 0 && fin < 0.9) { q = fin / 0.9; G.ring(g, C[0], C[1] + 9, p.R * (0.9 + 0.75 * G.out(q)), p.big ? BG.gd : BG.c, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1, sq: 0.5 }); G.flare(g, C[0] - p.R * 0.42, C[1] - p.R * 0.6, 26 * (1 - q) + 8, '#ffffff', 1 - q, 0.5); G.glow(g, C[0], C[1] - p.R * 0.3, p.R * 1.5, BG.c, (1 - q) * 0.2); }
} });
function bgWing() { return F6.bake('bg_wing', 150, 190, 12, 150, function (q) {      // 육각 유리로 짠 수호 날개 (오른쪽): 깃마다 판이 겹치고 끝은 뾰족하다
  var i, j; function hx(x, y, r, a, k) { q.save(); q.translate(x, y); q.rotate(a); q.beginPath(); for (var z = 0; z < 6; z++) q[z ? 'lineTo' : 'moveTo'](cos(z * PI / 3) * r * 1.25, sin(z * PI / 3) * r * 0.9); q.closePath(); q.fillStyle = F6.lg(q, -r, -r, r, r, [0, '#ffffff', 0.35, k ? '#ffe9a0' : '#9af0ff', 1, k ? '#c88a30' : '#1f7f98']); q.fill(); q.strokeStyle = '#08303c'; q.lineWidth = 1.3; q.stroke(); q.strokeStyle = '#ffffffb0'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(-r * 0.9, -r * 0.2); q.lineTo(-r * 0.4, -r * 0.65); q.lineTo(r * 0.5, -r * 0.65); q.stroke(); q.restore(); }
  for (i = 0; i < 9; i++) { var a = -1.48 + i * 0.235, L = 142 - i * 9.5, n = Math.round(L / 13), tx, ty; q.save(); q.rotate(a + 0.13); q.fillStyle = F6.lg(q, 0, -12, 0, 12, [0, '#e8fdff', 0.5, '#5ad0e8', 1, '#14586c']); q.strokeStyle = '#08303c'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(0, -5); q.quadraticCurveTo(L * 0.6, -19, L + 6, 9); q.quadraticCurveTo(L * 0.5, 17, 0, 5); q.closePath(); q.fill(); q.stroke(); q.restore(); for (j = n; j >= 1; j--) { var s = j / n, d = L * s * 0.96, b = a + 0.24 * s * s; hx(cos(b) * d, sin(b) * d, 9.4 * (1 - 0.36 * s) + (j === n ? -1.4 : 0), b, j === n); } } for (i = 0; i < 6; i++) hx(6 + i * 4, -4 - i * 15, 9, -1.1, i % 2 === 0);
}, 1.8); }

X.kind('z6_guard', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.1) / 1.1), op = G.back(u01(t / 0.55)), fo = G.io((t - 1.05) / 0.6), i, br = V.calmN ? 0 : 0.025 * sin(t * 3); y += 2; g.save(); g.globalAlpha *= al; G.glow(g, x, y - 44, 160, BG.c, 0.6 * u01(t / 0.3), 0.85); for (i = 0; i < 7; i++) { var b = -PI / 2 + (i - 3) * 0.3; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.3 * op; g.fillStyle = F6.lg(g, x, y - 20, x + cos(b) * 190, y + sin(b) * 190, [0, '#c8f8ff', 1, '#7ae8ff00']); g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + cos(b - 0.06) * 190, y + sin(b - 0.06) * 190); g.lineTo(x + cos(b + 0.06) * 190, y + sin(b + 0.06) * 190); g.fill(); g.restore(); }
  if (p.big) { var o3 = G.back(u01((t - 0.4) / 0.5)); G.glow(g, x, y - 70, 120, BG.gd, 0.5 * u01(o3)); if (o3 > 0) [-1, 1].forEach(function (s) { g.save(); g.translate(x + s * 4, y - 46); g.scale(s, 1); g.rotate(-0.42 - 0.5 * (1 - o3) - br); F6.put(g, bgWing(), 0, 0, 0, 0.62 * o3, 0.62 * o3, 0.9); g.restore(); }); }
  [-1, 1].forEach(function (s) { g.save(); g.translate(x + s * 5, y - 12); g.scale(s, 1); g.rotate(-0.15 - 0.6 * (1 - op) + 0.34 * fo + br); F6.put(g, bgWing(), 0, 0, 0, 0.7 * (0.3 + 0.7 * op), 0.7 * op); var sw = (t - 0.5) / 0.7; if (sw > 0 && sw < 1) G.glow(g, 16 + 90 * sw, -24 - 70 * sw, 42, '#ffffff', 0.8 * sin(PI * sw)); g.restore(); });
  if (fo > 0) { var z = (t - 1.55) / 0.9; if (z > 0 && z < 1) G.ring(g, x, y + 6, 24 + 110 * G.out(z), BG.gd, 1 - z, { w: 5 * (1 - z) + 1, sq: 0.62 }); } for (i = 0; i < (V.lite ? 4 : 14); i++) { var u = (tm * 0.32 + hs(i, 3)) % 1; F6.put(g, bgHex(i % 4 ? 0 : 1), x + (hs(i, 5) - 0.5) * 190, y + 16 - 120 * u, u * 3 + i, 0.3 + 0.25 * hs(i, 7), 0.3 + 0.25 * hs(i, 7), sin(PI * u)); } g.restore();
} });
both('byunggu', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('byunggu', big, { motion: big ? '육각 방벽을 두 겹으로 짜 올려 지키기' : '육각 방벽으로 모두를 덮기',
    cast: function (c) { open(c).castPose(BG.c).pose('rise', 0.3, 2).sfx('holy').sfx('shieldUp'); var to = allies(c), o = { x: c.ux, y: c.uy }; c.fx('f6_bgfloor', { x: o.x, y: o.y, to: to, at: B.slice(), last: last, big: big, dur: last + 4 }); c.fx('bg_dome', { x: o.x, y: o.y, to: to, big: big, at: B.slice(), last: last, dur: last + 2.1 }); if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { c.sfx(i ? 'heal' : 'cle_pulse').sfx('runeTick'); if (K.G) K.G.buzz(c, L ? [40, 30, 60] : 12); if (L) { c.boom('shield').sfx('shieldSlam').flash(BG.w, 0.07).wash(BG.c, 0.06, 0.6).shake(0.2); c.at(0.38, function (c2) { c2.sfx('holy').sfx('swoosh'); c2.fx('z6_guard', { x: c.ux, y: c.uy, big: big, dur: big ? 3.9 : 3.4 }); if (K.G) K.G.buzz(c2, [20, 30, 40]); c2.at(1.5, function (c3) { c3.boom('shield').sfx('heal').shake(0.16); if (K.G) K.G.buzz(c3, 60); }); }); } } });
});


var P6 = K.B5 && K.B5.pg, J6 = '#120e16', T6 = PI * 2;
function w6(name, fn, after) { X.kind(name, { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, B = K.B5; if (!G || !B || !B.rise) return; B.rise(g, p, V, x, y - 11, 88, function (tm, q) { fn(q, tm, G, B, p); }); if (after) after(g, p, V, x, y, G); } }); }
function last6(id, k, m, dust, d) { if (K.w5last && P6) K.w5last(id, function (c, big) { if (big) c.fx(k, { x: c.cx, y: c.cy, m: m, dust: dust, dur: 4.6, d: d || 0.3 }); }); }

w6('z6_mill', function (g, tm, G, B) { var i, j; G.glow(g, 0, -84, 110, '#a8f0e0', 0.5); for (i = 0; i < 4; i++) { j = -96 + ((i * 57 + tm * 13) % 210); g.fillStyle = 'rgba(240,255,250,0.85)'; g.beginPath(); g.ellipse(j, -124 + 13 * (i % 3), 21, 6, 0, 0, T6); g.ellipse(j + 9, -129 + 13 * (i % 3), 12, 7, 0, 0, T6); g.fill(); } P6(g, [-108, 3, -106, -30, -70, -48, -30, -40, 10, -58, 54, -46, 84, -52, 108, -30, 108, 3], '#3a8a4c', 3, '#0c2418'); P6(g, [-108, 3, -106, -20, -60, -34, 0, -26, 50, -36, 108, -18, 108, 3], '#5ab85a');
  [[-62, -40, 0.78, 1], [60, -44, 0.86, -1], [0, -30, 1.18, 1]].forEach(function (c, n) { g.save(); g.translate(c[0], c[1]); g.scale(c[2], c[2]); P6(g, [-13, 4, -8.6, -44, 8.6, -44, 13, 4], '#f4ead0', 2.6, J6); P6(g, [-13, 4, -8.6, -44, -3, -44, -5, 4], '#ffffff'); P6(g, [-11, -43, 0, -60, 11, -43], ['#c8583a', '#3a7ac0', '#a8482c'][n], 2.6, J6); g.fillStyle = '#5a3418'; g.fillRect(-4, -11, 8, 15); g.fillStyle = '#ffd86a'; g.fillRect(-2.6, -29, 5.2, 6); g.save(); g.translate(0, -43); g.rotate((tm * 2.6 + n) * c[3]); for (i = 0; i < 4; i++) { g.rotate(PI / 2); g.fillStyle = J6; g.fillRect(-1.7, -36, 3.4, 36); g.fillStyle = J6; g.fillRect(-1, -37, 12.6, 27); g.fillStyle = i % 2 ? '#e8f8f4' : '#8ad8c8'; g.fillRect(1, -35.4, 9, 24); g.strokeStyle = '#5aa898'; g.lineWidth = 0.9; g.beginPath(); for (j = 1; j < 4; j++) { g.moveTo(1, -35.4 + j * 6); g.lineTo(10, -35.4 + j * 6); } g.stroke(); } g.fillStyle = J6; g.beginPath(); g.arc(0, 0, 4, 0, T6); g.fill(); g.fillStyle = '#ffd86a'; g.beginPath(); g.arc(0, 0, 2.5, 0, T6); g.fill(); g.restore(); g.restore(); });
  for (i = 0; i < 46; i++) { var X = -102 + i * 4.6, lean = 7 + 4 * sin(tm * 4 - i * 0.35), h = 14 + 7 * hs(i, 3); g.strokeStyle = ['#c89a2c', '#f0c850', '#ffe69a'][i % 3]; g.lineWidth = 2; g.beginPath(); g.moveTo(X, 2); g.quadraticCurveTo(X + 1, -h * 0.6, X + lean, -h); g.stroke(); g.fillStyle = i % 3 ? '#f0c850' : '#ffe69a'; g.beginPath(); g.ellipse(X + lean, -h, 4, 1.8, -0.5, 0, T6); g.fill(); }
}, function (g, p, V, x, y, G) { if (V.calmN) return; for (var i = 0; i < (V.lite ? 3 : 7); i++) { var q = (p.t * 0.42 + i / 7) % 1; G.streak(g, x - 120 + 230 * q, y - 34 - 74 * hs(i, 3) + 7 * sin(q * 9 + i), x - 92 + 230 * q, y - 36 - 74 * hs(i, 3) + 7 * sin(q * 9 + i + 0.6), 2, '#e8fff8', 0.65 * sin(PI * q) * u01((p.dur - p.t) / 0.9)); } });
last6('denken', 'z6_mill', 'grass', '#c8f0d8', 0.5);

w6('z6_chapel', function (g, tm, G, B) { var i, a, C = ['#ff6a6a', '#ffd84a', '#5ad87a', '#5ab0ff', '#c87aff', '#ff9a4a'], sw = 0.35 * sin(tm * 3.4); G.glow(g, 0, -70, 108, '#ffe6a0', 0.6); P6(g, [-62, 2, -62, -50, -46, -74, 46, -74, 62, -50, 62, 2], '#cfc4ac', 3, J6); P6(g, [-62, 2, -62, -50, -46, -74, -40, -74, -50, -48, -50, 2], '#ece4d0'); for (i = -1; i <= 1; i += 2) { P6(g, [i * 24, -72, i * 70, -44, i * 70, -52, i * 26, -88], '#8a4a3a', 2.6, J6); g.fillStyle = J6; g.beginPath(); g.moveTo(i * 50 - 8, -6); g.lineTo(i * 50 - 8, -32); g.arc(i * 50, -32, 8, PI, 0); g.lineTo(i * 50 + 8, -6); g.fill(); g.fillStyle = i > 0 ? '#5ab0ff' : '#ff9a4a'; g.beginPath(); g.moveTo(i * 50 - 6, -8); g.lineTo(i * 50 - 6, -32); g.arc(i * 50, -32, 6, PI, 0); g.lineTo(i * 50 + 6, -8); g.fill(); g.fillStyle = i > 0 ? '#c8ecff' : '#ffe69a'; g.fillRect(i * 50 - 6, -24, 12, 5); g.strokeStyle = J6; g.lineWidth = 1.2; g.beginPath(); g.moveTo(i * 50, -40); g.lineTo(i * 50, -8); g.stroke(); }
  P6(g, [-28, 2, -28, -98, 28, -98, 28, 2], '#e0d6bc', 3, J6); P6(g, [-28, 2, -28, -98, -19, -98, -19, 2], '#fbf6e6'); P6(g, [-34, -97, 0, -150, 34, -97], '#8a4a3a', 3, J6); P6(g, [-34, -97, 0, -150, -7, -97], '#b86a52'); g.fillStyle = '#3a3040'; g.beginPath(); g.moveTo(-11, -74); g.lineTo(-11, -84); g.arc(0, -84, 11, PI, 0); g.lineTo(11, -74); g.fill(); g.save(); g.translate(0, -93); g.rotate(sw); P6(g, [-3, 2, -5, 10, -8, 15, 8, 15, 5, 10, 3, 2], '#ffc84a', 1.8, J6); g.fillStyle = J6; g.beginPath(); g.arc(-4 * sw, 17, 2, 0, T6); g.fill(); g.restore(); g.fillStyle = J6; g.beginPath(); g.arc(0, -52, 17, 0, T6); g.fill(); for (i = 0; i < 12; i++) { a = i * PI / 6 + 0.1; g.fillStyle = C[i % 6]; g.beginPath(); g.moveTo(0, -52); g.arc(0, -52, 15, a, a + PI / 6 - 0.08); g.fill(); } g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(0, -52, 5, 0, T6); g.fill(); G.glow(g, 0, -52, 30, '#fff0b0', 0.55 + 0.15 * sin(tm * 2)); g.fillStyle = J6; g.beginPath(); g.moveTo(-10, 2); g.lineTo(-10, -18); g.arc(0, -18, 10, PI, 0); g.lineTo(10, 2); g.fill(); g.fillStyle = '#8a5228'; g.beginPath(); g.moveTo(-8, 2); g.lineTo(-8, -18); g.arc(0, -18, 8, PI, 0); g.lineTo(8, 2); g.fill(); g.fillStyle = J6; g.fillRect(-0.7, -25, 1.4, 27);
  [[-88, 0, 1], [-74, 3, 0.8], [-82, -17, 0.8]].forEach(function (c) { g.save(); g.translate(c[0], c[1] - 9 * c[2]); g.scale(c[2], c[2]); g.fillStyle = J6; g.beginPath(); g.arc(0, 0, 12.6, 0, T6); g.fill(); g.fillStyle = '#b8743c'; g.beginPath(); g.arc(0, 0, 11, 0, T6); g.fill(); g.strokeStyle = '#7a4420'; g.lineWidth = 1.2; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(i * 4, -9.6 + Math.abs(i)); g.lineTo(i * 4, 9.6 - Math.abs(i)); } g.stroke(); g.strokeStyle = '#d8dce8'; g.lineWidth = 1.8; g.beginPath(); g.arc(0, 0, 10, 0, T6); g.stroke(); g.fillStyle = J6; g.beginPath(); g.arc(0, 4, 2.2, 0, T6); g.fill(); g.restore(); });
  g.fillStyle = J6; g.fillRect(66, -17, 40, 6.6); g.fillRect(70, -12, 4, 15); g.fillRect(98, -12, 4, 15); g.fillStyle = '#c88a50'; g.fillRect(67.4, -15.6, 37.2, 3.6); P6(g, [73, -17, 73, -29, 75.6, -33, 75.6, -39, 79, -39, 79, -33, 81.6, -29, 81.6, -17], '#5a2a6a', 1.8, J6); [88, 98].forEach(function (X) { P6(g, [X - 4.6, -30, X + 4.6, -30, X + 1, -23, X + 1, -19, X + 3.4, -17, X - 3.4, -17, X - 1, -19, X - 1, -23], '#ffd24a', 1.6, J6); });
}, function (g, p, V, x, y, G) { G.embers(g, x, y - 20, 190, 100, V.calmN ? 0.5 : p.t, 7, '#ffe69a', V.lite ? 4 : 12, u01((p.dur - p.t) / 0.9)); });
last6('heiter', 'z6_chapel', 'petal', '#fff0c8', 0.3);

w6('z6_dragon', function (g, tm, G, B) { var i, br = 2.6 * sin(tm * 2), R = '#c8362c', D = '#7a1a1c', L = '#ff7a52'; G.glow(g, 0, -60, 112, '#ff8a4a', 0.5); P6(g, [-108, 3, -96, -46, -74, -70, -60, -108, -34, -92, -12, -124, 18, -100, 40, -118, 66, -80, 88, -56, 108, 3], '#4a4458', 3, J6); P6(g, [-96, -46, -74, -70, -60, -108, -52, -76, -64, -40, -84, -10, -104, 3], '#6e6880'); P6(g, [-12, -124, 18, -100, 8, -70, -18, -84], '#6e6880');
  P6(g, [-108, 3, -106, -22, -70, -31, 20, -28, 80, -33, 108, -20, 108, 3], '#5a5268', 2.6, J6); P6(g, [-106, -22, -70, -31, 20, -28, 80, -33, 108, -20, 60, -22, -40, -20], '#8a829c'); g.save(); g.translate(14, -25); g.scale(0.92, 0.92);
  B.rib(g, [[40, -18], [74, -12], [96, -20], [98, -38], [82, -46]], function (z) { return 12 * (1 - z) + 2; }, [J6, R, L], 1); P6(g, [82, -46, 70, -54, 82, -60, 90, -50], '#ffb04a', 2, J6); P6(g, [14, -42, 22, -88, 46, -110, 84, -96, 70, -84, 78, -70, 60, -66, 62, -50, 40, -38], D, 3, J6); [[46, -108, 70, -84], [46, -108, 60, -66], [46, -108, 42, -42]].forEach(function (q) { g.strokeStyle = L; g.lineWidth = 2; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); });
  g.fillStyle = J6; g.beginPath(); g.ellipse(6, -24 - br * 0.5, 55, 31 + br, 0, 0, T6); g.fill(); g.fillStyle = R; g.beginPath(); g.ellipse(6, -24 - br * 0.5, 52.6, 28.6 + br, 0, 0, T6); g.fill(); g.fillStyle = L; g.beginPath(); g.ellipse(-2, -38 - br, 36, 11, -0.1, 0, T6); g.fill(); g.strokeStyle = D; g.lineWidth = 1.5; for (i = 0; i < 13; i++) { g.beginPath(); g.arc(-26 + (i % 5) * 15 + (i > 4 ? 7 : 0), -32 + Math.floor(i / 5) * 11 - br * 0.5, 5, 0.3, 2.8); g.stroke(); } for (i = 0; i < 7; i++) { var X = -34 + i * 13, Y = -48 - 7 * sin((i + 0.5) / 7 * PI) - br; P6(g, [X - 5, Y + 4, X + 1, Y - 11, X + 7, Y + 4], '#ffb04a', 2, J6); }
  [[34, 1], [-44, 3], [-74, 3]].forEach(function (c) { g.fillStyle = J6; g.beginPath(); g.ellipse(c[0], c[1] - 4, 18, 8.6, 0, 0, T6); g.fill(); g.fillStyle = R; g.beginPath(); g.ellipse(c[0], c[1] - 4, 15.8, 6.6, 0, 0, T6); g.fill(); for (i = -1; i <= 1; i++) P6(g, [c[0] - 8 + i * 7, c[1] - 1, c[0] - 15 + i * 7, c[1] + 4, c[0] - 4 + i * 7, c[1] + 3], '#fff0d0', 1, J6); });
  B.rib(g, [[-24, -34], [-38, -40], [-50, -32]], function (z) { return 17 - 3 * z; }, [J6, R, L], 1); P6(g, [-44, -42, -30, -66, -35, -40], '#fff0d0', 2.2, J6); P6(g, [-58, -44, -50, -70, -46, -42], '#fff0d0', 2.2, J6); P6(g, [-36, -36, -46, -47, -62, -47, -78, -35, -96, -28, -101, -18, -96, -8, -78, -4, -52, -4, -36, -14], R, 3, J6); P6(g, [-46, -47, -62, -47, -78, -35, -96, -28, -99, -22, -78, -27, -56, -36], L); g.strokeStyle = J6; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.arc(-64, -31, 5.6, 0.25, PI - 0.25); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(-99, -14); g.quadraticCurveTo(-76, -9, -52, -16); g.quadraticCurveTo(-48, -19, -47, -23); g.stroke(); g.fillStyle = J6; g.beginPath(); g.ellipse(-92, -23, 2.5, 1.6, -0.3, 0, T6); g.fill(); P6(g, [-84, -12, -81, -6, -78, -11.4], '#ffffff', 1, J6); P6(g, [-70, -11, -67, -5, -64, -11.6], '#ffffff', 1, J6); g.fillStyle = 'rgba(255,190,150,0.8)'; g.beginPath(); g.ellipse(-52, -24, 5, 3, 0, 0, T6); g.fill(); g.restore();
}, function (g, p, V, x, y, G) { var a = u01((p.dur - p.t) / 0.9) * u01(p.t * 3), i; for (i = 0; i < 4; i++) { var q = ((V.calmN ? 0.4 : p.t * 0.45) + i / 4) % 1; G.soft(g, x - 62 - 12 * q + 5 * sin(q * 7 + i), y - 52 - 40 * q, 5 + 9 * q, '#fff0e0', 0.6 * sin(PI * q) * a); } });
last6('stark', 'z6_dragon', 'stone', '#e0a888', 0.5);

w6('z6_nestfire', function (g, tm, G, B) { var i, j, pu = 0.5 + 0.5 * sin(tm * 3); G.glow(g, 0, -92, 118, '#ff5a9a', 0.55); G.glow(g, 0, -88, 72, '#ffb84a', 0.75); [[-80, 62, 15], [78, 74, 17], [-54, 44, 12], [56, 38, 12]].forEach(function (c, n) { P6(g, [c[0] - c[2], 3, c[0] - c[2] * 0.7, -c[1] * 0.7, c[0] - c[2] * 0.3, -c[1], c[0] + c[2] * 0.4, -c[1] * 0.93, c[0] + c[2] * 0.8, -c[1] * 0.5, c[0] + c[2], 3], '#4a3048', 2.6, J6); P6(g, [c[0] - c[2], 3, c[0] - c[2] * 0.7, -c[1] * 0.7, c[0] - c[2] * 0.3, -c[1], c[0] - c[2] * 0.1, -c[1] * 0.4, c[0] - c[2] * 0.3, 3], '#7a5068'); B.fire(g, c[0], -c[1] + 3, 9, 21, tm + n, n + 3, 0.95, ['#ff3a5a', '#ff9a3a', '#fff0a8'], 3); });
  P6(g, [-44, 3, -30, -30, -35, -50, 35, -50, 29, -28, 44, 3], '#5a3a54', 3, J6); P6(g, [-44, 3, -30, -30, -35, -50, -14, -50, -12, -24, -22, 3], '#8a5e7c'); B.rib(g, [[4, -48], [-3, -34], [7, -20], [0, 0]], function (z) { return 2.6 - 1.4 * z; }, ['#c8281a', '#ff8a2a', '#ffe8a0'], 1); for (i = 0; i < 7; i++) B.fire(g, -36 + i * 12, -55, 15, 40 + 15 * hs(i, 3), tm + i * 0.3, i + 7, 0.95, ['#ff3a5a', '#ff9a3a', '#fff0a8'], 3);
  g.save(); g.translate(0, -84); g.rotate(0.05 * sin(tm * 9) * pu); g.beginPath(); g.moveTo(0, -37); g.bezierCurveTo(19, -35, 27, -6, 24, 8); g.bezierCurveTo(21, 27, -21, 27, -24, 8); g.bezierCurveTo(-27, -6, -19, -35, 0, -37); g.closePath(); g.strokeStyle = J6; g.lineWidth = 4; g.stroke(); g.fillStyle = '#ffb02c'; g.fill(); g.save(); g.clip(); g.fillStyle = '#ffd86a'; g.beginPath(); g.ellipse(-5, -8, 18, 25, 0.1, 0, T6); g.fill(); g.fillStyle = '#fff4c8'; g.beginPath(); g.ellipse(-10, -17, 6, 11, 0.4, 0, T6); g.fill(); g.strokeStyle = '#e8862a'; g.lineWidth = 2; for (i = 0; i < 3; i++) { g.beginPath(); for (j = 0; j <= 10; j++) g.lineTo(-26 + j * 5.2, 4 + i * 8 + (j % 2 ? 3 : -3)); g.stroke(); } B.rib(g, [[3, -36], [9, -24], [1, -14], [9, -4], [4, 6]], function (z) { return 2.4 * (1 - 0.7 * z); }, ['#ff5a2a', '#ffffff', '#ffffff'], 0.6 + 0.4 * pu); g.restore(); g.restore(); G.glow(g, 2, -98, 36 + 10 * pu, '#fff0b0', 0.55 * pu + 0.25);
  for (i = 0; i < 17; i++) { var X = -37 + i * 4.6, Y = -53 - 6 * hs(i, 3); B.rib(g, [[X - 11, Y - 7 * hs(i, 5)], [X, Y + 5], [X + 11, Y - 7 * hs(i, 7)]], function () { return 2; }, [J6, i % 3 ? '#8a5230' : '#c88a4a', null], 1); }
}, function (g, p, V, x, y, G) { var t = V.calmN ? 0.6 : p.t, a = u01((p.dur - p.t) / 0.9) * u01(p.t * 2), i; for (i = 0; i < (V.lite ? 4 : 9); i++) { var b = i / 9 * T6 + t * 1.2, X = x + cos(b) * (62 + 20 * hs(i, 3)), Y = y - 78 + sin(b) * 24 - 10 * sin(t * 2 + i), r = b + PI / 2; g.save(); g.globalAlpha *= a; g.translate(X, Y); g.rotate(r); g.fillStyle = '#7a1a2a'; g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(0, -7, 13, 0); g.quadraticCurveTo(0, 7, -12, 0); g.fill(); g.fillStyle = i % 2 ? '#ff8a3a' : '#ff5a8a'; g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(0, -5, 11, 0); g.quadraticCurveTo(0, 5, -10, 0); g.fill(); g.fillStyle = '#ffe8a0'; g.fillRect(-9, -0.7, 18, 1.4); g.restore(); } });
last6('jeangrey', 'z6_nestfire', 'stone', '#ffc0a0', 0.4);

w6('z6_throne', function (g, tm, G, B) { var i, s, j; G.glow(g, 0, -80, 116, '#ff4a1a', 0.65); P6(g, [-108, 3, -108, -92, -84, -112, -62, -100, -44, -128, -18, -118, 0, -140, 18, -118, 44, -128, 62, -100, 84, -112, 108, -92, 108, 3], '#2a1a20', 3, J6); P6(g, [-44, -128, -18, -118, 0, -140, 18, -118, 30, -84, -30, -84], '#43282e'); for (s = -1; s <= 1; s += 2) { P6(g, [s * 46, 3, s * 46, -92, s * 52, -98, s * 78, -98, s * 84, -92, s * 84, 3], '#16090c', 2.6, J6); g.fillStyle = '#c8300c'; g.fillRect(s > 0 ? 49 : -81, -96, 32, 99); g.fillStyle = '#ff6a1a'; g.fillRect(s > 0 ? 52 : -78, -96, 26, 99); g.fillStyle = '#ff9a2c'; g.fillRect(s > 0 ? 57 : -73, -96, 16, 99); for (i = 0; i < 11; i++) { j = (tm * (0.5 + 0.25 * hs(i, 3)) + hs(i, 5)) % 1; var X = s * (53 + 24 * hs(i, 7)), h6 = 15 + 15 * hs(i, 9); g.fillStyle = i % 3 ? '#ffc84a' : '#fff4c0'; g.beginPath(); g.ellipse(X, -94 + 96 * j, 1.8 + 1.2 * hs(i, 11), h6 * Math.min(1, j * 5, (1 - j) * 5) * 0.6 + 2, 0, 0, T6); g.fill(); } for (i = 0; i < 5; i++) { j = (tm * 0.35 + i / 5 + hs(i, s + 4)) % 1; g.fillStyle = '#4a1a14'; g.beginPath(); g.ellipse(s * (54 + 22 * hs(i, 13)), -94 + 96 * j, 4, 2.6, 0.3, 0, T6); g.fill(); } P6(g, [s * 42, -94, s * 48, -106, s * 82, -106, s * 88, -94], '#5a3a40', 2.6, J6); P6(g, [s * 92, 3, s * 92, -64, s * 104, -64, s * 104, 3], '#3a242a', 2.4, J6); B.fire(g, s * 98, -62, 12, 30, tm + s, s + 5, 1, null, 4); for (i = 0; i < 4; i++) G.soft(g, s * (50 + i * 11), -2 + 2 * sin(tm * 3 + i), 11, '#ffb84a', 0.75, 0.5); }
  for (i = 0; i < 3; i++) { j = 42 - i * 9; P6(g, [-j, 3 - i * 8, -j, -6 - i * 8, j, -6 - i * 8, j, 3 - i * 8], ['#3a262e', '#4a323a', '#5c4048'][i], 2.2, J6); g.fillStyle = '#ff7a2a'; g.fillRect(-j + 3, -6.4 - i * 8, 2 * j - 6, 1.5); } P6(g, [-20, -22, -22, -84, -30, -100, -16, -94, -9, -116, 0, -98, 9, -116, 16, -94, 30, -100, 22, -84, 20, -22], '#3e2a34', 3, J6); P6(g, [-20, -22, -22, -84, -30, -100, -16, -94, -13, -84, -12, -22], '#6a4a56'); P6(g, [-12, -44, -12, -80, 0, -92, 12, -80, 12, -44], '#b8281c', 2, J6); P6(g, [-12, -44, -12, -80, 0, -92, -4, -78, -5, -44], '#e8503a'); G.glow(g, 0, -88, 18, '#ffb84a', 0.6 + 0.3 * sin(tm * 4)); P6(g, [0, -96, 5.4, -88, 0, -80, -5.4, -88], '#ffd84a', 1.8, J6); P6(g, [-17, -34, -17, -44, 17, -44, 17, -34], '#d83a28', 2.2, J6); g.fillStyle = '#ff8a6a'; g.fillRect(-15, -42.6, 30, 3); for (s = -1; s <= 1; s += 2) { P6(g, [s * 15, -24, s * 15, -56, s * 28, -56, s * 28, -24], '#54383f', 2.4, J6); g.fillStyle = J6; g.beginPath(); g.arc(s * 21.5, -58, 7, 0, T6); g.fill(); g.fillStyle = '#ffb84a'; g.beginPath(); g.arc(s * 21.5, -58, 5.2, 0, T6); g.fill(); g.fillStyle = '#fff4c0'; g.beginPath(); g.arc(s * 21.5 - 1.6, -60, 2, 0, T6); g.fill(); }
}, function (g, p, V, x, y, G) { if (!V.calmN) G.embers(g, x, y - 20, 190, 120, p.t, 11, '#ffb04a', V.lite ? 5 : 15, u01((p.dur - p.t) / 0.9)); });
last6('jongin', 'z6_throne', 'stone', '#c87850', 0.8);
})();

;document.getElementById('firstLight').parts++;
