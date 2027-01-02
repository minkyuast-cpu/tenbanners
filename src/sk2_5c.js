// 필살기 대개편 (sk2) 5번 몫 셋째 묶음. 설계는 docs/sk2/design-5.json, 만드는 법은 docs/sk2/BUILD.md
//   김리(난무) · 프로도(변신: 흐린 몸) · 사우론(설치: 눈의 탑) · 보로미르(북돋움: 뿔나팔) · 에오메르(군단: 지나가는 기병, 박자 타격) · 갈라드리엘(진: 성역)
//   · 사루만(끌어모으기) · 관우(수호수: 칼바람 용, 박자 타격) · 조운(돌파) · 제갈량(진: 팔진도) · 유비(북돋움: 인덕의 깃발) · 여포(휩쓸기) · 장비(반격: 호령)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function D(m, b, o) { var e = { t: 'dmg', m: m, b: b || 0 }; if (o) for (var k in o) e[k] = o[k]; return e; }
var MAG = { type: 'magic' }, SL = { vs: 'slow', vx: 1.3 };

// ───────── 김리: 도끼를 치켜들고 달려가 내리찍는다 ─────────
K.hero('gimli', { arch: 'flurry', c: ['#c87a3a', '#2a1a0a', '#ffe0b0'],
  base: { name: '도끼 돌진', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', beats: [0.2, 0.38, 0.56, 0.8],
    eff: [D(0.55, 0), D(0.55, 1), D(0.55, 2), D(1.1, 3), { t: 'taunt', dur: 6, b: 3 }, { t: 'knock', n: 1, b: 3 }],
    desc: '도끼를 높이 치켜들고 직선 4칸을 달려가 세 번 찍고, 땅이 갈라지도록 한 번 더 내리찍는다. 모두 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 다리는 짧아도 먼저 닿는다.' },
  aw: { name: '던져 줘', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', beats: [0.6, 0.75, 0.9, 1.05, 1.2, 1.35, 1.75],
    eff: [D(0.44, 0), D(0.44, 1), D(0.44, 2), D(0.44, 3), D(0.44, 4), D(0.44, 5), D(1.2, 6), { t: 'taunt', dur: 7, b: 6 }, { t: 'knock', n: 2, b: 6 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 6 }],
    desc: '높이 던져져 직선 4칸에 떨어지며 도끼를 여섯 번 휘두르고, 마지막에 크게 내리찍어 땅을 가른다. 모두 355%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어 +30% (10초).' } });

// ───────── 프로도: 잿빛으로 흐려진 몸, 평타가 찌르기가 된다 ─────────
K.hero('frodo', { arch: 'form', c: ['#7ab8e8', '#1a222a', '#e8f4ff'],
  base: { name: '보이지 않는 걸음', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.3, 0.7],
    eff: [D(1.4, 0), D(1.3, 1), { t: 'blink', b: 1 }, { t: 'wDodge', n: 2, ctr: 0.4, dur: 8, to: 'self', b: 1 }, { t: 'wForm', dur: 8, r: 0, k: 'fr_form', hit: [D(0.3, 0)], to: 'self', b: 1 }],
    desc: '푸르게 빛나는 칼로 둘레 적을 두 번 베어 270%, 몸이 잿빛으로 흐려지며 다른 자리로 옮긴다. 8초 동안 흐린 몸: 공격을 두 번 비껴 40%로 되찌르고, 평타마다 칼끝이 한 번 더 찌른다.' },
  aw: { name: '반지가 무겁다', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.4, 0.8, 1.2],
    eff: [D(1.5, 0), { t: 'gauge', v: -30 }, D(1.5, 1), D(1.6, 2), { t: 'blink', b: 2 }, { t: 'wDodge', n: 3, ctr: 0.5, dur: 10, to: 'self', b: 2 }, { t: 'wForm', dur: 10, r: 0, k: 'fr_form', hit: [D(0.36, 0)], to: 'self', b: 2 }],
    desc: '반지의 무게에 세상이 잿빛으로 가라앉는다. 둘레 적을 세 번 베어 460%, 게이지 30 깎기, 다른 자리로 옮긴다. 10초 동안 흐린 몸: 공격을 세 번 비껴 50%로 되찌르고, 평타마다 칼끝이 한 번 더 찌른다.' } });

// ───────── 사우론: 눈의 탑이 솟아 노려본다 ─────────
K.pet('sr_tower', { name: '눈의 탑', size: 1.6, base: 'm2_ballista', sprite: 'sk2_sr_tower', still: 1, idle: 1, bare: 1, hp: 1.5, c: ['#ff5a1a', '#120808', '#ffd080'],
  pulse: { every: 3, r: 2, eff: [D(0.85, 0, MAG)], k: 'sr_glare' } });
K.pet('sr_tower2', { name: '눈의 탑', size: 1.8, base: 'm2_ballista', sprite: 'sk2_sr_tower', still: 1, idle: 1, bare: 1, hp: 1.7, c: ['#ff5a1a', '#120808', '#ffd080'],
  pulse: { every: 3, r: 2, eff: [D(0.8, 0, MAG), { t: 'status', s: 'slow', dur: 3 }], k: 'sr_glare' } });
K.hero('sauron', { arch: 'turret', c: ['#ff5a1a', '#120808', '#ffd080'],
  base: { name: '불타는 눈', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 }, beats: [0.1],
    eff: [D(1.2, 0, MAG), { t: 'gauge', v: -40 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'wPet', pet: 'sr_tower', n: 1, dur: 7, at: 'aim', k: 0.6, kh: 1, kd: 1.4 }],
    desc: '6칸 안에 가시 돋은 검은 탑이 솟고, 꼭대기의 불타는 눈이 둘레 2칸을 훑는다. 마법 120%, 게이지 40 깎기, 표식 (8초 동안 피해 +20%). 탑은 7초 동안 3초마다 노려봐 85%.' },
  aw: { name: '반지 하나', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 }, beats: [0.1],
    eff: [D(1.5, 0, MAG), { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'wPet', pet: 'sr_tower2', n: 1, dur: 10, at: 'aim', k: 0.6, kh: 1, kd: 1.4 }],
    desc: '탑이 더 높이 솟고 눈의 불길이 땅을 붉게 훑는다. 둘레 2칸에 마법 150%, 게이지 55 깎기, 표식, 8초 둔화. 탑은 10초 동안 3초마다 노려봐 80%와 짧은 둔화.' } });

// ───────── 보로미르: 뿔나팔의 세 겹 소리 물결 ─────────
K.hero('boromir', { arch: 'hymn', c: ['#e8c86a', '#2a1e10', '#fff4d0'],
  base: { name: '곤도르의 뿔나팔', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'shout', beats: [0.4],
    eff: [{ t: 'buff', s: 'atk', p: 25, dur: 15 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12 }, { t: 'cleanse' }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }],
    desc: '뿔나팔을 길게 불면 소리 물결이 세 겹으로 퍼진다. 모든 아군의 공격 +25% (15초), 보호막 (공격의 100%, 12초), 상태 이상을 푼다. 둘레 3칸 적은 6초 동안 나를 노린다.' },
  aw: { name: '하얀 성의 뿔나팔', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'shout', beats: [0.6],
    eff: [{ t: 'buff', s: 'atk', p: 35, dur: 16 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 14 }, { t: 'cleanse' }, { t: 'taunt', to: 'foe', r: 4, dur: 8 }],
    desc: '하얀 성벽 그림자 위로 뿔나팔 소리가 산을 넘는다. 모든 아군의 공격 +35% (16초), 보호막 (공격의 140%, 14초), 상태 이상을 푼다. 둘레 4칸 적은 8초 동안 나를 노린다.' } });

// ───────── 에오메르: 뒤에서 몰려온 기병들이 둘레를 가르고 지나간다 ─────────
K.hero('eomer', { arch: 'legion', c: ['#5a8a4a', '#1a2410', '#f0e8c8'],
  base: { name: '에오레드 돌격', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'charge', beats: [0.35, 0.65, 0.95],
    eff: [D(0.649, 0), D(0.649, 1), D(1.233, 2), { t: 'knock', n: 1, b: 2 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 2 }],
    desc: '뿔피리를 불면 뒤에서 기병 일곱이 몰려와 둘레를 두 차례 스쳐 가고, 셋이 나란히 내달린다. 둘레 2칸 적에게 모두 210%, 한 칸 밀기. 둘레 3칸 아군 게이지 +30.' },
  aw: { name: '흰 말총의 돌격', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'charge', beats: [0.4, 0.6, 0.8, 1.35],
    eff: [D(0.591, 0), D(0.591, 1), D(0.591, 2), D(1.536, 3), { t: 'knock', n: 2, b: 3 }, { t: 'gauge', v: 45, to: 'ally', r: 4, b: 3 }],
    desc: '동트는 빛을 지고 기병 열둘이 세 차례 스쳐 가고, 모두 한 줄로 함께 내달린다. 둘레 2칸 적에게 모두 270%, 두 칸 밀기. 둘레 4칸 아군 게이지 +45.' } });

// ───────── 갈라드리엘: 은빛 나무 그림자가 둘러선 성역 ─────────
K.hero('galadriel', { arch: 'field', c: ['#c8e0ff', '#1a2438', '#ffffff'],
  base: { name: '별빛 병', tg: 'self', area: 'r3', side: 'ally', fx: 'heal', ic: 'sun', beats: [0.7, 1.9],
    zone: { dur: 8, every: 2, to: 'ally', eff: [{ t: 'buff', s: 'def', p: 10, dur: 2.5 }] },
    eff: [{ t: 'heal', m: 0.65 }, { t: 'wDodge', n: 1, ctr: 0, dur: 15, to: 'ally' }, { t: 'heal', m: 0.65, b: 1 }],
    desc: '작은 유리병의 별빛을 높이 들면 둘레 3칸에 은빛 나무 그림자가 둘러선 성역이 8초 동안 선다. 아군을 두 번에 나눠 마공의 130%만큼 고치고, 성역에 선 아군은 방어 +10%. 15초 안에 오는 공격 하나를 미리 보여 막는다.' },
  aw: { name: '거울 속의 내일', tg: 'self', area: 'r3', side: 'ally', fx: 'heal', ic: 'sun', beats: [0.7, 1.5, 2.3],
    zone: { dur: 10, every: 2, to: 'ally', eff: [{ t: 'buff', s: 'def', p: 15, dur: 2.5 }] },
    eff: [{ t: 'heal', m: 0.56 }, { t: 'cleanse' }, { t: 'wDodge', n: 2, ctr: 0, dur: 18, to: 'ally' }, { t: 'heal', m: 0.5, b: 1 }, { t: 'heal', m: 0.5, b: 2 }],
    desc: '성역 가운데에 물 거울이 놓이고 별가루가 내린다. 아군을 세 번에 나눠 마공의 155%만큼 고치고 상태 이상을 푼다. 성역은 10초 동안 남아 방어 +15%. 18초 안에 오는 공격 둘을 막는다.' } });

// ───────── 사루만: 굽이치는 보랏빛 목소리가 적을 한 점에 모은다 ─────────
K.hero('saruman', { arch: 'gather', c: ['#a87ad8', '#1a1028', '#f0e8ff'],
  base: { name: '달콤한 목소리', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.3, 0.9],
    eff: [D(1.9, 1, MAG), { t: 'wPullTo', r: 3, n: 2, b: 0 }, { t: 'status', s: 'slow', dur: 9, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
    desc: '부드러운 목소리가 보랏빛으로 굽이쳐 6칸 안까지 퍼지고, 들은 적은 둘레 3칸에서 한 점으로 2칸 끌려와 머뭇거린다. 마법 190%, 9초 둔화, 게이지 30 깎기.' },
  aw: { name: '오르상크의 불', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.3, 0.9, 1.35],
    eff: [D(1.3, 1, MAG), { t: 'wPullTo', r: 3, n: 2, b: 0 }, D(1.3, 2, MAG), { t: 'status', s: 'slow', dur: 12, b: 2 }, { t: 'gauge', v: -45, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }],
    desc: '목소리로 끌어모은 자리 밑에서 불길이 두 번 터진다. 마법 260%, 12초 둔화, 게이지 45 깎기, 표식.' } });

// ───────── 관우: 칼끝에서 풀려 나온 푸른 바람 용이 줄을 따라 굽이친다 ─────────
K.hero('guanyu', { arch: 'beast', c: ['#3ab878', '#0a2418', '#d8ffe8'],
  base: { name: '청룡 언월도', tg: 'dir', len: 4, fx: 'thrust', ic: 'skewer', beats: [0.35, 0.75],
    eff: [D(1.288, 0, SL), D(1.574, 1, SL), { t: 'knock', n: 1, b: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '큰 칼을 한 번 휘두르면 칼끝에서 푸른 바람 용이 풀려 나와 직선 4칸을 굽이치며 지나간다. 모두 270% (둔화된 적에게 1.3배). 밀어내고 게이지를 깎는다.' },
  aw: { name: '오관을 지나며', tg: 'dir', len: 5, fx: 'thrust', ic: 'skewer', beats: [0.4, 0.58, 0.76, 0.94, 1.35],
    eff: [D(0.62, 0, SL), D(0.62, 1, SL), D(0.62, 2, SL), D(0.62, 3, SL), D(1.65, 4, SL), { t: 'knock', n: 1, b: 4 }, { t: 'gauge', v: -50, b: 4 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 4 }],
    desc: '용이 몸을 네 번 꺾으며 직선 5칸을 휘감고, 마지막에 큰 칼이 내리친다. 모두 375% (둔화된 적에게 1.3배). 밀어내고 게이지를 깎고 표식(+25%).' } });

// ───────── 조운: 적진 사이를 오가는 흰 말 ─────────
K.hero('zhaoyun', { arch: 'dash', c: ['#e8f0ff', '#1a2030', '#ffffff'],
  base: { name: '장판파 단기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', beats: [0.25, 0.6],
    eff: [D(1.049, 0), D(1.283, 1), { t: 'buff', s: 'def', p: 40, dur: 10, to: 'self', b: 1 }, { t: 'taunt', to: 'foe', r: 2, dur: 5, b: 1 }],
    desc: '흰 말을 타고 직선 6칸을 홀로 뚫고 갔다가 되돌아 한 번 더 뚫는다. 길 위의 적에게 모두 220%, 내 방어 +40% (10초). 둘레 2칸 적은 나를 노린다.' },
  aw: { name: '일신시담', tg: 'dir', len: 8, dash: true, fx: 'charge', ic: 'charge', beats: [0.3, 0.6, 0.95],
    eff: [D(0.742, 0), D(0.742, 1), D(1.484, 2), { t: 'buff', s: 'def', p: 60, dur: 12, to: 'self', b: 2 }, { t: 'taunt', to: 'foe', r: 3, dur: 6, b: 2 }],
    desc: '아기를 품에 안은 채 흰 말로 직선 8칸을 세 번 꿰뚫고 끝으로 빠져나간다. 모두 280%, 내 방어 +60% (12초). 둘레 3칸 적은 나를 노린다.' } });

// ───────── 제갈량: 돌무더기 여덟의 팔진도와 붉은 바람 ─────────
K.hero('zhugeliang', { arch: 'field', c: ['#e85a3a', '#1a1410', '#fff0d0'],
  base: { name: '팔진도', tg: 'dir', len: 6, fx: 'fire', ic: 'gust', beats: [0.4, 0.8],
    zone: { dur: 6, every: 2, to: 'foe', eff: [D(0.3, 0, MAG), { t: 'status', s: 'slow', dur: 2.5 }] },
    eff: [D(0.72, 0, MAG), D(0.82, 1, MAG), { t: 'knock', n: 1, b: 1 }, { t: 'status', s: 'burn', dur: 10, p: 3, b: 1 }],
    desc: '부채를 흔들면 직선 6칸에 돌무더기 여덟이 줄지어 서서 진이 된다. 동남풍이 두 번 불어 모두 마법 145%, 화상, 밀기. 진은 6초 동안 남아 안의 적이 길을 잃고 느리게 맴돌며 2초마다 30%.' },
  aw: { name: '적벽의 불바람', tg: 'dir', len: 8, fx: 'fire', ic: 'gust', beats: [0.4, 0.8, 1.2],
    zone: { dur: 8, every: 2, to: 'foe', eff: [D(0.3, 0, MAG), { t: 'status', s: 'slow', dur: 2.5 }] },
    eff: [D(0.63, 0, MAG), D(0.63, 1, MAG), D(0.76, 2, MAG), { t: 'knock', n: 1, b: 2 }, { t: 'status', s: 'burn', dur: 12, p: 4, b: 2 }, { t: 'gauge', v: -30, b: 2 }],
    desc: '직선 8칸의 진 위로 붉은 불바람이 세 번 휘감는다. 모두 마법 190%, 긴 화상, 밀기, 게이지 깎기. 진은 8초 동안 남아 안의 적이 느리게 맴돌며 2초마다 30%.' } });

// ───────── 유비: 땅에 꽂힌 큰 깃발과 아군마다 켜지는 작은 깃발 빛 ─────────
K.hero('liubei', { arch: 'hymn', c: ['#e8c84a', '#3a1a10', '#fff4d0'],
  base: { name: '인덕의 깃발', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'shout', beats: [0.5, 1.2],
    eff: [{ t: 'heal', m: 0.3 }, { t: 'wHealPct', p: 6 }, { t: 'wEndure', dur: 12 }, { t: 'buff', s: 'def', p: 15, dur: 12 }, { t: 'heal', m: 0.3, b: 1 }, { t: 'wHealPct', p: 6, b: 1 }],
    desc: '큰 깃발을 땅에 꽂자 아군 머리 위마다 작은 깃발 빛이 켜진다. 두 번에 나눠 체력을 12% 채우고 방어 +15% (12초). 12초 안에 쓰러질 아군은 한 번 체력 1로 버틴다.' },
  aw: { name: '삼고초려의 깃발', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'shout', beats: [0.5, 1.0, 1.5],
    eff: [{ t: 'heal', m: 0.27 }, { t: 'wHealPct', p: 6 }, { t: 'wEndure', dur: 15 }, { t: 'buff', s: 'def', p: 25, dur: 14 }, { t: 'heal', m: 0.27, b: 1 }, { t: 'wHealPct', p: 6, b: 1 }, { t: 'heal', m: 0.26, b: 2 }, { t: 'wHealPct', p: 6, b: 2 }],
    desc: '세 번 찾아간 마음처럼 깃발 빛이 세 번 켜진다. 체력을 18% 채우고 방어 +25% (14초). 15초 안에 쓰러질 아군은 한 번 체력 1로 버틴다.' } });

// ───────── 여포: 말 위에서 머리 위로 도는 긴 창의 붉은 원 ─────────
K.hero('lubu', { arch: 'sweep', c: ['#e8283a', '#2a0808', '#ffd0c0'],
  base: { name: '천하무쌍', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', beats: [0.4],
    eff: [D(2.2, 0), { t: 'wTop', m: 1.2 }, { t: 'gauge', v: -30 }],
    desc: '적토마 위에서 긴 창을 크게 돌리며 직선 6칸을 쓴다. 닿은 적 모두에게 220%, 게이지 깎기. 가장 센 적에게 120% 더.' },
  aw: { name: '방천화극', tg: 'dir', len: 7, dash: true, fx: 'charge', ic: 'charge', beats: [0.4, 0.8],
    eff: [D(1.35, 0), D(1.35, 1), { t: 'wTop', m: 1.5, b: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '붉은 원이 두 겹으로 돌며 직선 7칸을 두 번 쓸어 낸다. 모두 270%, 게이지 깎기. 가장 센 적에게 150% 더.' } });

// ───────── 장비: 창을 비스듬히 세우고 호령 ─────────
K.hero('zhangfei', { arch: 'counter', c: ['#3a3a3a', '#0a0a0a', '#ffe0a0'],
  base: { name: '장판교의 호령', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'shout', beats: [0.3], wx: [{ k: 'hoarse', k2: 0.5, dur: 20 }],
    eff: [D(1.4, 0), { t: 'gauge', v: -50 }, { t: 'wHold', dur: 1.2, narrow: 1.5 }, { t: 'buff', s: 'ctr', p: 40, dur: 6, to: 'self' }],
    desc: '창을 비스듬히 세우고 크게 소리치면 둥근 소리 고리가 둘레 2칸을 덮는다. 140%, 게이지 깎기, 1.2초 얼어붙게 (좁은 길이면 1.5초). 그 뒤 6초 동안 붙어 때린 적을 40%로 되친다.' },
  aw: { name: '만인을 막는 호령', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'shout', beats: [0.3, 0.9], wx: [{ k: 'hoarse', k2: 0.5, dur: 20 }],
    eff: [D(1.0, 0), { t: 'gauge', v: -70 }, { t: 'wHold', dur: 1.5 }, D(1.0, 1), { t: 'buff', s: 'ctr', p: 60, dur: 8, to: 'self', b: 1 }],
    desc: '두 번 호령해 둘레 2칸에 모두 200%, 게이지를 크게 깎고 1.5초 얼어붙게 한다. 그 뒤 8초 동안 붙어 때린 적을 60%로 되친다.' } });

// ═════════ 소환수 그림: 눈의 탑 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, dot = A.dot;
  A.add('sk2_sr_tower', { g: 'pet', rim: '#ff5a1a', glow: function (g) { A.halo(g, 32, 10, 18, '#ff5a1a', 0.45); }, draw: function (g, pose, step) {
    var C = '#120808', C2 = '#2a1414', C3 = '#3a2020', fl = step === 1 ? 1.2 : step === 2 ? -1.2 : 0, atk = pose === 'atk' || pose === 'cast';
    if (pose === 'die') { P(g, V([16, 60, 48, 60, 42, 50, 22, 50]), C2, 1, 0.4); return; }
    P(g, V([18, 60, 46, 60, 40, 30, 38, 14, 26, 14, 24, 30]), C, 2.4, 1);      // 좁고 높은 탑
    P(g, V([20, 42, 14, 38, 22, 34]), C2, 1, 0.5); P(g, V([44, 42, 50, 38, 42, 34]), C2, 1, 0.5); P(g, V([24, 26, 18, 20, 26, 22]), C2, 1, 0.5); P(g, V([40, 26, 46, 20, 38, 22]), C2, 1, 0.5);      // 가시
    P(g, V([26, 14, 22, 4, 28, 10, 32, 2, 36, 10, 42, 4, 38, 14]), C3, 1.4, 0.8);      // 꼭대기의 두 뿔
    A.halo(g, 32, 10, 14, '#ff7a2a', 0.6); P(g, B([18, 10, 32, 2 + fl, 46, 10, 32, 18 - fl]), atk ? '#ffb040' : '#ff5a1a', 0, 0, 0);      // 불길로 감싼 눈
    P(g, B([24, 10, 32, 5, 40, 10, 32, 15]), '#ffd080', 0, 0, 0); P(g, V([30.8, 5.6, 33.2, 5.6, 33.2, 14.4, 30.8, 14.4]), '#120808', 0, 0, 0);
    for (var i = 0; i < 3; i++) dot(g, 28 + i * 4, 22 + i * 10, 1, '#ff5a1a');
  } });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame;
function kind(name, spec) { var d = spec.src = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 자리를 주지 않고 부르면 (시험) 조각의 칸에서
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function path(g, P, c, w, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function S(id, big) { return DS.SKILLS[DS.wiUlt(id, big)]; }
function last(id, big) { var B = S(id, big).beats; return B[B.length - 1]; }
function open(c, col, dur, sfx) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.dim(dur).castPose(col).sfx(sfx || 'magic'); }
function both(id, fn) { [false, true].forEach(function (big) { K.reg(id, big, fn(big)); }); }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function uid(c) { return c.u && c.u.id; }

// ── 김리: 청동 테 안에 벼린 날. 각성하면 두 번째 날이 펴지고, 솟구쳤다가 땅을 쪼갠다 ──
// 8.9.33 다시 그림 (붓의 결): 점으로 찍던 도끼날을 부드러운 꼴의 세 겹 (어두운 테 · 쇳빛 · 밝은 날) 으로.
function gmBlade(g) {      // 자루 꼭대기 (0,-28) 에서 오른쪽으로 펴지는 도끼날: 청동 테와 넓게 벌어진 초승달 날
  g.lineJoin = 'round';
  g.beginPath(); g.moveTo(1, -32); g.quadraticCurveTo(9, -33, 14, -38); g.quadraticCurveTo(22, -28, 14, -18); g.quadraticCurveTo(9, -23, 1, -24); g.closePath();
  g.strokeStyle = '#23192c'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#566989'; g.fill();
  g.fillStyle = '#88a8c4'; g.beginPath(); g.moveTo(6, -31.6); g.quadraticCurveTo(10.4, -33, 13.6, -36.6); g.quadraticCurveTo(19.4, -28, 13.6, -19.6); g.quadraticCurveTo(10.4, -23, 6, -24.4); g.fill();
  g.fillStyle = '#c7eff4'; g.beginPath(); g.moveTo(13.8, -36.6); g.quadraticCurveTo(20.4, -28, 13.8, -19.4); g.quadraticCurveTo(17, -28, 13.8, -36.6); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(14.6, -36.4); g.quadraticCurveTo(20.6, -28, 14.6, -19.6); g.stroke();
  g.fillStyle = '#23192c'; g.fillRect(-0.6, -33.4, 6, 10.8); g.fillStyle = '#c8762a'; g.fillRect(0.2, -32.4, 4.4, 8.8); g.fillStyle = '#ffce67'; g.fillRect(0.2, -32.4, 1.4, 8.8); g.fillStyle = '#23192c'; g.fillRect(0.2, -28.6, 4.4, 1.2); }
// 이어받은 바퀴: 크고 무거운 두 날 도끼가 길을 찍으며 나아가고, 마지막에 하늘에서 거꾸로 떨어져 땅을 둘로 가른다. 갈라진 틈에서 난쟁이 광맥의 보석 기둥이 솟아 오래 빛난다
var GMC = { k: '#1c1420', g: '#ffb83a', gl: '#fff2b8', o: '#ff7a1c', m: '#7c8ca8', ml: '#e8f2ff', w: '#8a4a22' };
function gmAxe(g, k, glow) {      // 두 날 도끼: 자루 (0,0) 이 쥔 자리, 위(-y)로 뻗어 끝에 날. 금 감은 자루, 새김 결이 있는 넓은 날
  g.save(); g.scale(k, k); g.lineJoin = 'round'; g.fillStyle = GMC.k; g.fillRect(-3.4, -52, 6.8, 64); g.fillStyle = GMC.w; g.fillRect(-2.2, -51, 4.4, 62); g.fillStyle = '#d08a4a'; g.fillRect(-2.2, -51, 1.4, 62); g.fillStyle = GMC.g; [8, -4, -16, -28].forEach(function (y) { g.fillRect(-3, y, 6, 3); }); function S1(P, c, w) { g.beginPath(); P.forEach(function (q, i) { if (!i) g.moveTo(q[0], q[1]); else if (q.length > 2) g.quadraticCurveTo(q[0], q[1], q[2], q[3]); else g.lineTo(q[0], q[1]); }); g.closePath(); if (w) { g.strokeStyle = GMC.k; g.lineWidth = w; g.stroke(); } g.fillStyle = c; g.fill(); }
  for (var s = -1; s <= 1; s += 2) { S1([[s * 3, -52], [s * 11, -55, s * 21, -67], [s * 37, -45, s * 21, -21], [s * 11, -34, s * 3, -36]], '#4c5a78', 2.6); S1([[s * 5, -50], [s * 12, -53, s * 20, -63], [s * 32, -45, s * 20, -26], [s * 12, -36, s * 5, -38]], GMC.m); S1([[s * 21, -67], [s * 37, -45, s * 21, -21], [s * 29, -44, s * 21, -67]], GMC.ml); g.strokeStyle = glow ? GMC.g : '#c8a050'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(s * 8, -48); g.lineTo(s * 14, -44); g.lineTo(s * 9, -41); g.moveTo(s * 15, -51); g.lineTo(s * 19, -44); g.lineTo(s * 15, -37); g.stroke(); if (glow) K.G.glow(g, s * 14, -44, 13, GMC.o, glow); }
  S1([[-6, -57], [6, -57], [7, -32], [-7, -32]], '#3a3040', 2); S1([[-4.6, -55.6], [4.6, -55.6], [5, -33.4], [-5, -33.4]], GMC.g); g.fillStyle = '#e03a2a'; g.beginPath(); g.arc(0, -44.5, 3.2, 0, TAU); g.fill(); g.fillStyle = '#ffc0a0'; g.beginPath(); g.arc(-1, -45.5, 1.1, 0, TAU); g.fill(); S1([[-4, -57], [0, -68], [4, -57]], GMC.ml, 1.8); g.restore(); }
kind('gm_axe', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 도끼 한 자루가 처음부터 끝까지: 치켜들고, 길을 찍으며 나아가고, 하늘에서 떨어진다
  var G = K.G, B = K.B5; if (!G || !B) return; var ca = cos(p.a), sa = sin(p.a), fl = ca < -0.01 ? -1 : 1, t = p.t - p.tick, calm = V.calmN, n = S('gimli', p.big).beats.length, i, al = Math.min(1, p.t * 10) * (p.fin ? 1 - u01((t - 0.42) / 0.16) : 1), D = function (k) { return p.len * Math.min(1, (k + 0.6) / (n - 1)) * 0.95; }; if (al <= 0) return; g.globalAlpha *= al;
  if (p.i < 0) { var r = calm ? 1 : out(u01(p.t / (p.span * 0.8))); g.save(); g.translate(x + fl * 2, y + 2 - (p.big ? 46 * sin(r * PI * 0.5) : 8 * r)); g.scale(fl, 1); g.rotate(-0.5 * r); gmAxe(g, 0.95 + 0.2 * r, r); g.restore(); G.flare(g, x - fl * 20, y - 60 * r - (p.big ? 40 : 0), 18 * r, GMC.gl, 0.9 * r, time * 3); return; }
  if (!p.fin) { var d = D(p.i), sw = u01((t + 0.02) / 0.1), px = x + ca * (d - 6), py = y + sa * (d - 6) + 3, sd = p.i % 2 ? -1 : 1, vt = Math.abs(ca) < 0.3 ? (sa > 0 ? 1.45 : -1.2) : 0, an = vt + (sd > 0 ? -1.3 + 2.9 * out(sw) : 2.5 - 1.9 * out(sw));      // 위아래를 겨눌 때는 호를 그쪽으로 돌린다
    if (!calm) { var tl = out(u01((t - 0.05) / 0.22)); for (i = 0; i < 2; i++) B.rib(g, B.tr(function (u) { var z = -PI / 2 + (vt + (sd > 0 ? -1.3 + 2.9 * u : 2.5 - 1.9 * u)) * fl; return [px + cos(z) * (48 - i * 15), py - 4 + sin(z) * (48 - i * 15) * 0.9]; }, tl, Math.max(tl + 0.02, out(sw)), 18), function (z) { return (i ? 4 : 10) * Math.pow(z, 1.2); }, i ? [GMC.g, GMC.gl, '#ffffff'] : [GMC.o, GMC.g, GMC.gl], 1 - u01(t / 0.3), 1); } g.save(); g.translate(px, py); g.scale(fl, 1); g.rotate(an); gmAxe(g, 0.92, 0.4); g.restore(); }
  else { var fall = u01(t / 0.07), L = p.len * 0.6, hx = x + ca * L, hy = y + sa * L + 8; g.save(); g.translate(hx, hy - (p.big ? 122 : 106) - 190 * (1 - fall * fall) * (calm ? 0 : 1)); g.scale(1, -1); if (!calm && fall < 1) for (i = -2; i <= 2; i++) B.rib(g, [[i * 15, 150], [i * 12, 20]], function (z) { return 3.4 * z; }, [GMC.o, GMC.g, GMC.gl], 0.9, 1); G.glow(g, 0, -40, 52, GMC.o, 0.6); gmAxe(g, p.big ? 1.9 : 1.65, 1); g.restore(); if (t > 0.07 && t < 0.25) G.glow(g, hx, hy - 4, 74, GMC.gl, (1 - (t - 0.07) / 0.18) * 0.9); }
  var P = p.pts || []; if (!calm && t < 0.3) for (i = 0; i < P.length; i++) { G.flare(g, P[i][0], P[i][1] - 10, 22 * (1 - t / 0.3), GMC.gl, 1 - t / 0.3, i); G.sparks(g, P[i][0], P[i][1] - 10, t / 0.3, i + p.i * 3, GMC.g, { n: 7, r: 28, up: 0.8, len: 7, w: 1.4 }); }
} });
function gmGem(g, x, y, h, w, ln, C) { if (h < 1) return; g.save(); g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w * 0.9 + ln * 0.7, y - h * 0.72); g.lineTo(x + ln, y - h); g.lineTo(x + w * 0.9 + ln * 0.7, y - h * 0.66); g.lineTo(x + w, y); g.closePath(); g.strokeStyle = C[0]; g.lineWidth = 2; g.stroke(); g.fillStyle = C[1]; g.fill(); g.fillStyle = C[2]; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w * 0.9 + ln * 0.7, y - h * 0.72); g.lineTo(x + ln, y - h); g.lineTo(x - w * 0.1 + ln * 0.6, y - h * 0.6); g.lineTo(x - w * 0.2, y); g.fill(); g.fillStyle = C[3]; g.beginPath(); g.moveTo(x - w * 0.9 + ln * 0.7, y - h * 0.72); g.lineTo(x + ln, y - h); g.lineTo(x - w * 0.1 + ln * 0.6, y - h * 0.6); g.fill(); g.restore(); }
var GMG = [['#0c2a4a', '#1c7ac8', '#5ac0ff', '#e0f6ff'], ['#4a2408', '#d88a14', '#ffc83a', '#fff6c8'], ['#3a0c3a', '#a83ac0', '#e08aff', '#ffe4ff'], ['#0c3a2a', '#1ca070', '#5ae8b0', '#e0fff0']];
kind('gm_crack', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 갈라진 틈에서 솟는 보석 기둥들과 튀는 바윗덩이
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur - 0.07, ca = cos(p.a), sa = sin(p.a), n = V.lite ? 8 : 16, i, L = [], q = u01(t / 0.8), end = u01((p.dur - 0.07 - t) / 0.7); if (t < 0) return; y += 5;
  for (i = 0; i < n; i++) { var d = 12 + p.len * (i + 0.5) / n, sd = i % 2 ? 1 : -1, of = sd * (13 + 7 * hs(i, 3)); L.push([x + ca * d - sa * of, y + sa * d + ca * of * 0.72, i, sd]); } L.sort(function (a, b) { return a[1] - b[1]; }); L.forEach(function (c) { var i = c[2], up = (V.calmN ? 1 : G.back(u01((t - 0.012 * i) / 0.13))) * (0.15 + 0.85 * G.io(end)), h = (c[3] * (ca < 0 ? -1 : 1) < 0 ? 17 : 9) * (0.7 + 0.7 * hs(i, 5)) * up, C = GMG[Math.floor(hs(i, 7) * 4)]; if (up <= 0) return; g.save(); g.globalAlpha *= Math.min(1, end * 3); G.glow(g, c[0], c[1] - h * 0.5, 17, C[1], 0.5); gmGem(g, c[0] + 5, c[1] + 1, h * 0.6, 3, 6 * c[3], C); gmGem(g, c[0], c[1] + 2, h, 4.4, (hs(i, 9) - 0.5) * 12, C); if (sin(time * 2.6 + i * 1.9) > 0.6) G.flare(g, c[0], c[1] - h * 0.85, 9, '#ffffff', (sin(time * 2.6 + i * 1.9) - 0.6) * 2.4, i); g.restore(); });
  if (q < 1 && !V.calmN) for (i = 0; i < (V.lite ? 6 : 15); i++) { var dd = p.len * hs(i, 11), v = (hs(i, 13) - 0.5) * 92; B.rock(g, x + ca * dd - sa * v * q * 0.7 + v * q * 0.5, y + sa * dd + ca * v * q * 0.4 - (40 + 56 * hs(i, 15)) * 4 * q * (1 - q), 3.4 + 4.4 * hs(i, 17), i, q * 8); } for (i = 0; i < 2; i++) { var k = u01((t - i * 0.1) / 0.6); if (k < 1 && k > 0) G.ring(g, x + ca * p.len * 0.6, y + sa * p.len * 0.6, 16 + 110 * out(k), i ? GMC.g : '#ffffff', (1 - k) * (1 - k), { w: 7 * (1 - k) + 0.7 }); }
} });
// 8.9.32 다듬기 (붓은 K.G): 달릴 길이 먼저 그을리고, 찍을 때마다 쇳불이 튄다. 마지막 내리찍기에 갈라진 틈이 달아올라 고리와 돌이 튀고, 틈의 불빛이 천천히 식는다
kind('gm_trail', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 길: 도끼가 찍은 자국이 하나씩 남고, 마지막에 땅이 두 쪽으로 벌어져 속이 달아오른다
  var G = K.G, B = K.B5, P = p.pts, n = P && P.length; if (!G || !B || !n || V.calmN) return; var t = p.t, x0 = p.sx, y0 = p.sy + 4, x1 = P[n - 1][0], y1 = P[n - 1][1] + 4, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, fin = p.fat != null ? t - p.fat - 0.07 : -1, end = u01((p.dur - t) / 0.9), hot = fin < 0 ? 0.7 : 1 - u01((fin - 1.4) / 2.2), i; g.globalAlpha *= Math.min(1, t * 9) * end; for (i = 0; i < n; i++) G.soft(g, P[i][0], P[i][1] + 3, 18 * out(u01((t - i * 0.03) / 0.2)), '#120a06', 0.6, 0.55);
  for (i = 0; i < p.at.length - 1 + (fin < 0 ? 1 : 0); i++) { var ag = t - p.at[i], d = L * Math.min(1, (i + 0.9) / Math.max(3, S('gimli', p.big).beats.length - 1)), cx = x0 + ux * d, cy = y0 + uy * d, sd = i % 2 ? 1 : -1; B.rib(g, [[cx - 13, cy - 5 * sd], [cx, cy], [cx + 13, cy + 5 * sd]], function (z) { return 3.4 * sin(PI * z); }, ['#0c0608', '#0c0608', null], 0.9); B.rib(g, [[cx - 11, cy - 4 * sd], [cx, cy], [cx + 11, cy + 4 * sd]], function (z) { return 1.7 * sin(PI * z); }, [GMC.o, GMC.g, GMC.gl], hot, 1); }
  if (fin < 0) return; L += 26; var op = out(u01(fin / 0.2)) * (0.45 + 0.55 * hot), W = function (sg, m) { return B.tr(function (u) { var w = sg * m * op * Math.pow(sin(PI * (0.03 + 0.94 * u)), 0.6) * (0.75 + 0.5 * hs(Math.round(u * 22), 5)); return [x0 + ux * L * u - uy * w, y0 + uy * L * u + ux * w * 0.75 + (Math.abs(ux) > 0.5 ? 0 : 0)]; }, 0, out(u01(fin / 0.14)), 22); }; function band(m, c, al, add) { var A = W(-1, m), C2 = W(1, m), j; g.save(); g.globalAlpha *= al; if (add) g.globalCompositeOperation = 'lighter'; g.fillStyle = c; g.beginPath(); A.forEach(function (q) { g.lineTo(q[0], q[1]); }); for (j = C2.length - 1; j >= 0; j--) g.lineTo(C2[j][0], C2[j][1]); g.closePath(); g.fill(); g.restore(); } band(21, '#8a7a6a', 0.9); band(18.5, '#3a2a22', 1); band(15, '#0c0506', 1); band(10, '#c83a08', hot, 1); band(6, '#ff9a20', hot, 1); band(2.6, '#fff0b0', hot, 1); G.glow(g, (x0 + x1) / 2, (y0 + y1) / 2, L * 0.55, GMC.o, 0.35 * hot, 0.45);
} });
both('gimli',function(big){var B=S('gimli',big).beats;
  return { motion: big ? '던져져서 도끼를 일곱 번 휘두르기' : '도끼를 치켜들고 달려가 내리찍기',
    cast:function(c){
      open(c,'#c87a3a',B[B.length-1]+1.6,'swoosh');if(big)c.pose('back',B[0]-0.1,2);
      var T=c.tiles||[];if(T.length)c.gmT=c.fx('gm_trail',{x:T[0][0],y:T[0][1],x1:T[T.length-1][0],y1:T[T.length-1][1],sx:c.ux*16+8,sy:c.uy*16+8,pts:T.map(function(q){return[q[0]*16+8,q[1]*16+8];}),big:big,at:[],dur:B[B.length-1]+4.6});
      K.G.buzz(c,14);
      c.gm=c.fx('gm_axe',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16,big:big,i:-1,tick:0,span:B[0],dur:B[B.length-1]+0.55});
    },
    beat:function(c,i,L){
      var p=c.gm,pts=[];
      if(p){p.tick=p.t;p.i=i;p.span=L ? 0.38 : B[i+1]-B[i];p.wind=i===B.length-2;p.fin=L;p.pts=pts;}
      var tr=c.gmT;if(tr){tr.at.push(tr.t);if(L)tr.fat=tr.t;}
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big?0.45:0.34) : 0.16);K.G.buzz(c,L?[80,40,150]:22);
      if(L){c.fx('gm_crack',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16+8,big:big,dur:4.4});c.stop(0.07).boom('quakeHit').flash('#fff692',0.07).wash('#ff6a20',0.06,0.7).light(c.cx,c.cy,44,'#ffb048',0.8,0.5);[0.22,0.44].forEach(function(d,j){c.at(d,function(c2){c2.shake(0.2-0.07*j);});});}
      else c.stop(0.02);
      c.hits(function(tx,ty){pts.push([tx*16+8,ty*16+6]);c.burst(tx,ty-0.3,['#c8ccd4','#c87a3a','#1a1008'],L ? 6 : 3,{spd:60,up:30,life:0.4});},6);
    },
    cancel:function(c){if(c.gm)c.gm.t=c.gm.dur;if(c.gmT)c.gmT.t=c.gmT.dur;}
  };
});

// ── 프로도 (이어받은 바퀴에 새로 그림): 세상이 잿빛으로 가라앉고 거대한 금빛 반지가 몸을 둘러 돈다 (안쪽 결이 불처럼 달아오른다) → 푸른 칼이 십자로 번쩍인다 → 반지가 한 점으로 조여들며 몸이 사라진다
//    → 땅에 불의 고리가 새겨져 천천히 식는다. 잿빛 바람이 화면을 훑고 지나간다 ──
var FO = { b: '#4aa8ff', bl: '#e4f4ff', g: '#f0a820', gl: '#fff0b0', k: '#14181e' };
function frHoop(g, x, y, R, sq, tilt, part, a, heat, time) {      // 금반지: part -1 은 뒤쪽 반, 1 은 앞쪽 반. 굵은 금테와 불타는 결
  var B = K.B5, P = [], Q = [], i, n = 30, T = R * 0.13; g.save(); g.translate(x, y); g.rotate(tilt); for (i = 0; i <= n; i++) { var an = (part > 0 ? 0 : PI) + i / n * PI; P.push([cos(an) * R, sin(an) * R * sq]); Q.push([cos(an) * R * 0.99, sin(an) * R * sq - (part > 0 ? T * 0.15 : -T * 0.1)]); }
  var w = function (z) { return T * (part > 0 ? 0.75 + 0.35 * sin(z * PI) : 0.75 - 0.22 * sin(z * PI)); }; B.rib(g, P, w, part > 0 ? ['#3a1a06', '#d88a14', '#fff2b8'] : ['#2a1204', '#8a5210', '#c88a28'], a); if (part > 0) B.rib(g, P.map(function (q) { return [q[0], q[1] + T * 0.55]; }), function (z) { return T * 0.2 * sin(z * PI); }, ['#8a4a08', '#8a4a08', null], a * 0.7);
  if (heat > 0) for (i = 1; i < n; i++) { if (hs(i, 3) < 0.25) continue; var q = Q[i], h = T * (0.3 + 0.35 * hs(i, 5)), fl = heat * (0.65 + 0.35 * sin(time * 9 + i)); B.rib(g, [[q[0] - 1.2, q[1] - h], [q[0] + 1.6 * (hs(i, 7) - 0.5), q[1]], [q[0] + 1.2, q[1] + h]], function () { return 0.75; }, ['#ff3a08', '#ff7a1c', '#ffe08a'], a * fl, 1); } g.restore(); }
kind('fr_form', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 흐린 몸인 동안: 잿빛 자락이 바람에 뜯기듯 흘러가고 칼끝만 푸르다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.4), tm = V.calmN ? 0 : time, i; for (i = 0; i < 5; i++) { var of = -12 + i * 4.6; B.rib(g, B.tr(function (u) { return [o[0] + 7 - 34 * u, o[1] + of + 3.4 * sin(u * 6 - tm * 7 + i * 1.6) * u]; }, 0, 1, 9), function (z) { return 2.8 * (1 - z); }, ['#5a6470', '#a8b4c0', '#dce4ec'], 0.34 * a, 1); } G.glow(g, o[0] + 8, o[1] - 2, 9, FO.b, 0.7 * a); G.flare(g, o[0] + 9, o[1] - 3, 6, FO.bl, a * (0.5 + 0.3 * sin(tm * 5)), 0.4);
} });
kind('fr_veil', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 잿빛 땅과, 반지가 사라진 자리에 새겨지는 불의 고리
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fin = p.fat != null ? t - p.fat - 0.2 : -1, end = u01((p.dur - t) / 0.9), R = 50, i, hot = 1 - u01((fin - 0.7) / 2.6); y += 6; g.globalAlpha *= Math.min(1, t * 6) * end; G.soft(g, x, y, R * 1.6, '#0c0e12', 0.72 * (fin < 0 ? 1 : 0.4 + 0.6 * hot), 0.5); if (fin < 0) return; var dr = V.calmN ? 1 : u01(fin / 0.28);
  [[R, 3.4], [R * 0.82, 1.3]].forEach(function (q, k) { var P = B.tr(function (u) { var an = -1.6 + u * TAU; return [x + cos(an) * q[0], y + sin(an) * q[0] * 0.48]; }, 0, dr, 48); B.rib(g, P, function () { return q[1] + 1.4; }, ['#0e0604', '#0e0604', null], 0.35 + 0.5 * hot); B.rib(g, P, function (z) { return q[1] * (0.75 + 0.35 * sin(z * 34 + k)); }, ['#ff3a08', '#ff8a1c', FO.gl], hot, 1); });
  for (i = 0; i < 40; i++) { if (i / 40 > dr || hs(i, 3) < 0.22) continue; var an = -1.6 + i / 40 * TAU, r0 = R * 0.86, r1 = R * (0.9 + 0.05 * hs(i, 5)), sk = (hs(i, 7) - 0.5) * 0.1; B.rib(g, [[x + cos(an) * r0, y + sin(an) * r0 * 0.48], [x + cos(an + sk) * r1, y + sin(an + sk) * r1 * 0.48], [x + cos(an + sk * 0.4) * R * 0.96, y + sin(an + sk * 0.4) * R * 0.46]], function (z) { return 1.1 * sin(PI * (0.15 + 0.7 * z)); }, ['#ff3a08', '#ff9a2c', FO.gl], hot * (0.7 + 0.3 * sin(time * 6 + i)), 1); }      // 읽을 수 없는 불의 결
  if (!V.calmN) for (i = 0; i < (V.lite ? 4 : 9); i++) { an = i / 9 * TAU; B.fire(g, x + cos(an) * R, y + sin(an) * R * 0.48 + 2, 13, 24 * hot, time + i * 0.3, i + 3, hot, ['#fff0b0', '#ffb030', '#ff5a0c'], 3); }
} });
kind('fr_wind', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 그림자 세상의 바람: 잿빛 띠가 화면을 가로지르며 모든 것을 뒤로 끌어간다
  var B = K.B5; if (!B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 3) * u01((p.dur - t) / 0.8), n = V.lite ? 6 : p.big ? 17 : 11, i; for (i = 0; i < n; i++) { var q = (time * (0.55 + 0.5 * hs(i, 3)) + hs(i, 5)) % 1, L = 90 + 70 * hs(i, 7), hx = S.x1 + 30 - (S.w + L + 60) * q, yy = S.top + (S.y1 - S.top) * (0.02 + 0.68 * hs(i, 9)); B.rib(g, B.tr(function (u) { return [hx + L * (1 - u), yy + 6 * sin(u * 5 + time * 3 + i * 2)]; }, 0, 1, 12), function (z) { return (1.2 + 3.6 * hs(i, 11)) * sin(PI * z); }, ['#3a424c', '#8a96a4', '#d0dae4'], a * 0.42, 1); }
} });
kind('fr_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 몸을 둘러 도는 큰 반지. 박자마다 한 번 조이고, 마지막에 한 점으로 줄어들며 사라진다
  var G = K.G; if (!G) return; var o = [x, y], t = p.t, up = V.calmN ? 1 : G.back(u01(t / 0.3)), fin = p.fat != null ? u01((t - p.fat) / 0.2) : 0, tm = V.calmN ? 0 : time, sq = 0.34 + 0.16 * sin(tm * 2.6), tilt = 0.3 * sin(tm * 1.9), last = p.at.length ? t - p.at[p.at.length - 1] : 9, R = (p.big ? 58 : 50) * up * (1 - 0.14 * Math.max(0, 1 - last / 0.2)) * (1 - fin * fin), heat = 0.45 + 0.55 * u01(t / 0.6); if (fin >= 1) return; y -= 8; G.glow(g, x, y, R * 1.25, FO.g, 0.22 + 0.4 * fin); frHoop(g, x, y, R, sq, tilt, -1, 1, heat, tm); frHoop(g, x, y, R, sq, tilt, 1, 1, heat, tm); G.flare(g, x + cos(tm * 2) * R * 0.9, y + sin(tm * 2) * R * sq, 12, FO.gl, 0.8, tm);
} });
kind('fr_blade', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 푸른 칼: 박자마다 어긋난 두 줄이 길게 그어진다. 맞은 자리에 작은 십자
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, cy = y - 6, L = p.fin ? 68 : 56, j, i, C = ['#1c6ad8', FO.b, '#ffffff']; for (j = 0; j < 2; j++) { var an = p.an + (j ? 0.95 : -0.55), q = t - j * 0.06, hd = out(u01(q / 0.11)), tl = G.io(u01((q - 0.1) / 0.3)), a = 1 - u01((q - 0.2) / 0.3); if (q < 0) continue; var c = cos(an), s = sin(an) * 0.72, P = B.tr(function (u) { var d = (u - 0.5) * 2 * L, b = 15 * (1 - Math.pow(u * 2 - 1, 2)) * (j ? -1 : 1); return [x + c * d - s * b, cy + s * d + c * b]; }, tl, Math.max(hd, tl + 0.01), 18); B.rib(g, P, function (z) { return 6.4 * sin(PI * Math.pow(z, 0.75)) + 0.3; }, C, a, 1); if (hd < 1 || q < 0.16) { var e = P[18]; g.save(); g.translate(e[0], e[1]); g.rotate(Math.atan2(s, c)); G.glow(g, -14, 0, 20, FO.b, 0.9); G.blade(g, -34, 0, 0, 30, 2.8, '#bfe2ff', { glint: 1, guard: '#8a98a8' }); g.restore(); } }
  for (i = 0; i < p.pts.length; i++) { q = u01(t / 0.35); if (q < 1) { G.flare(g, p.pts[i][0], p.pts[i][1] - 8, 19 * (1 - q) + 3, FO.bl, 1 - q, 0.78); G.sparks(g, p.pts[i][0], p.pts[i][1] - 8, q, i + 3, FO.b, { n: 7, r: 26, up: 0.5, len: 7 }); } }
} });
kind('fr_gone', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 반지가 점이 되는 순간 금빛이 가로로 길게 터지고, 몸은 잿빛 자락으로 풀려 흩어진다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = f * p.dur - 0.19, i, S = B.scr(V); if (t < 0) return; var q = u01(t / 0.55), cy = y - 8; if (t < 0.18) G.glow(g, x, cy, 74, FO.gl, (1 - t / 0.18) * 0.9); var w = 1 - q; B.rib(g, [[S.x0 - 10, cy], [x - 40, cy], [x, cy], [x + 40, cy], [S.x1 + 10, cy]], function (z) { return 8 * Math.pow(sin(PI * z), 3) * w + 0.3 * w; }, ['#ff8a1c', FO.g, '#ffffff'], w, 1); B.rib(g, [[x, S.y0], [x, cy - 30], [x, cy], [x, cy + 26], [x, cy + 60]], function (z) { return 5 * Math.pow(sin(PI * z), 2) * w; }, ['#ff8a1c', FO.g, '#ffffff'], w, 1);
  for (i = 0; i < 3; i++) { var k = u01((t - i * 0.07) / 0.5); if (k > 0 && k < 1) G.ring(g, x, y + 4, 8 + 112 * out(k), i === 1 ? FO.b : FO.g, (1 - k) * (1 - k), { w: 7 * (1 - k) + 0.7 }); }
  for (i = 0; i < (V.lite ? 5 : 11); i++) { var yy = y - 24 + i * 3.4, e = out(u01(t / 0.9)), L = 30 + 30 * hs(i, 3); B.rib(g, B.tr(function (u) { var d = (24 + 110 * hs(i, 5)) * e - L * u; return [x - d, yy - 12 * e * hs(i, 7) + 5 * sin(u * 5 + time * 6 + i)]; }, 0, 1, 9), function (z) { return 4.6 * sin(PI * z) * (1 - u01(t / 0.9)); }, ['#4a545e', '#a0acb8', '#e4ecf2'], 0.7 * (1 - u01(t / 0.9)), 1); }
  G.sparks(g, x, cy, q, 5, FO.gl, { n: V.lite ? 8 : 20, r: 84, up: 0.5, len: 10, w: 1.6 });
} });
both('frodo', function (big) { var Z = last('frodo', big);
  return { motion: big ? '반지의 무게로 세상이 잿빛에' : '흐린 몸이 되어 자리를 옮기기',
    cast: function (c) { open(c, '#7ab8e8', Z + 1.4, 'dark'); c.wash('#6a7078', 0.3, Z + 0.8); c.frV = c.fx('fr_veil', { x: c.ux, y: c.uy, big: big, dur: Z + 4.4 }); c.frR = c.fx('fr_ring', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 0.5 }); c.fx('fr_wind', { x: c.ux, y: c.uy, big: big, dur: Z + 2.6 }); K.G.buzz(c, big ? [14, 70, 14] : 14); },
    cancel: function (c) { if (c.frV) c.frV.t = c.frV.dur; if (c.frR) c.frR.t = c.frR.dur; },
    beat: function (c, i, L) { var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#4aa8ff', '#e4f4ff'], 4, { spd: 70, up: 20, life: 0.4 }); }, 6);
      c.fx('fr_blade', { x: c.ux, y: c.uy, an: [0.25, -0.5, 0.05][i % 3] + (c.dx < -0.01 ? PI : 0), pts: pts, fin: L, dur: 0.6 }); if (c.frR) c.frR.at.push(c.frR.t);
      c.sfx('slash').boom('hf_blade').light(c.ux, c.uy, 40, FO.b, 0.7, 0.3).shake(L ? 0.3 : 0.22).stop(L ? 0.05 : 0.04); K.G.buzz(c, L ? [60, 30, 100] : 26);
      if (L) { if (c.frV) c.frV.fat = c.frV.t; if (c.frR) c.frR.fat = c.frR.t; c.fx('fr_gone', { x: c.ux, y: c.uy, big: big, dur: 1.2 }); c.at(0.19, function (c2) { c2.sfx('cle_bell').boom('slam').flash(FO.gl, 0.08).wash(FO.g, 0.07, 0.8).shake(big ? 0.44 : 0.36).stop(0.07).light(c2.ux, c2.uy, 60, FO.g, 0.9, 0.6); K.G.buzz(c2, [80, 40, 150]); }); } } };
});

// ── 사우론 (8.9.32 다듬기, 붓은 K.G): 하늘에 뜬 불타는 눈 (얼굴 없이 눈 하나), 땅을 훑는 붉은 빛, 탑이 솟는 순간 내리꽂히는 눈빛과 불의 고리 ──
var SR = { r: '#ff5a1a', d: '#3a0604', y: '#ffd080', k: '#0c0404', g: '#ffb020' };
// 이어받은 바퀴: 땅이 갈라지며 가시 돋은 검은 탑이 화면 위까지 솟는다. 두 뿔 사이에서 불의 눈이 열리고, 눈빛이 땅을 훑다가 한 점에 멎으면 그 자리가 터지며 쇠가시와 불이 둘레를 친다. 탑은 가라앉고 붉은 재가 내린다
kind('sr_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 탑 밑의 검은 자리와 불의 금. 눈빛이 지나간 자리가 그을린 줄로 남는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fin = p.fat != null ? t - p.fat : -1, R = p.big ? 56 : 50, end = u01((p.dur - t) / 0.9), hot = fin < 0 ? 0.6 : 1 - u01((fin - 1) / 2.8), i, k = V.calmN ? 1 : out(u01(t / 0.35)); y += 5; g.globalAlpha *= Math.min(1, t * 8) * end; B.blot(g, x, y, R * k, 0, 6, ['#0c0404', '#140806'], 0.82, 0.11); B.crk(g, x, y, R * 1.5, 121, 0.95, hot, '#ff3c0a', '#ffd080', { n: 10, r0: fin < 0 ? 0.5 * k : 0.5 + 0.5 * out(u01(fin / 0.14)) }); G.glow(g, x, y, R * 1.2, '#ff3c0a', 0.32 * hot, 0.5);
  B.rib(g, B.tr(function (u) { return [x - 62 + 124 * u, y + 5 + 13 * sin(u * 7.5)]; }, 0, u01((t - 0.32) / 0.3), 24), function (z) { return 3 * sin(PI * z) + 0.6; }, ['#ff3c0a', '#ff8a2a', '#fff0b0'], hot * 0.9, 1);
  if (fin >= 0) for (i = 0; i < 2; i++) { var q = u01((fin - i * 0.1) / 0.65); if (q > 0 && q < 1) G.ring(g, x, y, 14 + R * 2 * out(q), i ? '#ff5a1a' : '#ffd080', (1 - q) * (1 - q), { w: (8 - 3 * i) * (1 - q) + 0.8 }); }
} });
function srEye(g, x, y, k, open, look, time, a) {      // 불의 눈: 불꽃 눈꺼풀, 겹겹의 홍채, 세로로 찢어진 눈동자
  var G = K.G, B = K.B5, i, w = 30 * k, h = 17 * k * open; if (open <= 0.02) return; g.save(); g.globalAlpha *= a; G.glow(g, x, y, w * 1.9, '#ff3c0a', 0.8); for (i = 0; i < 11; i++) { var q = i / 10, ex = x - w * 1.05 + w * 2.1 * q; B.fire(g, ex, y + h * 0.5 - Math.abs(q - 0.5) * 4, 11 * k, (17 + 19 * sin(q * PI)) * k * open, time + i * 0.23, i + 3, 0.9, null, 3); }
  g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - h * 2, x + w, y); g.quadraticCurveTo(x, y + h * 2, x - w, y); g.closePath(); g.save(); g.clip(); var gr = g.createRadialGradient(x, y, 1, x, y, w); gr.addColorStop(0, '#fff6c0'); gr.addColorStop(0.25, '#ffc030'); gr.addColorStop(0.6, '#ff5a0a'); gr.addColorStop(1, '#8a1004'); g.fillStyle = gr; g.fillRect(x - w, y - w, w * 2, w * 2); g.strokeStyle = 'rgba(120,16,0,0.55)'; g.lineWidth = 0.9 * k; g.beginPath(); for (i = 0; i < 26; i++) { var an = i / 26 * TAU; g.moveTo(x + cos(an) * 7 * k, y + sin(an) * 7 * k); g.lineTo(x + cos(an) * w, y + sin(an) * w); } g.stroke(); var lx = x + look * w * 0.34; g.fillStyle = '#0a0202'; g.beginPath(); g.moveTo(lx, y - h * 1.1); g.quadraticCurveTo(lx + 5 * k, y, lx, y + h * 1.1); g.quadraticCurveTo(lx - 5 * k, y, lx, y - h * 1.1); g.fill(); g.restore();
  g.strokeStyle = '#2a0804'; g.lineWidth = 2.4 * k; g.stroke(); g.restore(); }
function srTower(g, H, time) {      // 검은 탑 (밑동 0, 0): 층층이 좁아지는 몸, 삐죽한 쇠가시, 불빛 새는 창, 눈을 받치는 두 뿔
  var i, T = [[-27, 4], [-25, -H * 0.07], [-20, -H * 0.1], [-19, -H * 0.3], [-23, -H * 0.36], [-15, -H * 0.37], [-13, -H * 0.6], [-17, -H * 0.66], [-10, -H * 0.66], [-9, -H * 0.79], [-21, -H * 0.86], [-27, -H * 1.08], [-16, -H * 0.94], [0, -H * 0.88]]; g.lineJoin = 'round'; g.beginPath(); T.forEach(function (q) { g.lineTo(q[0], q[1]); }); for (i = T.length - 2; i >= 0; i--) g.lineTo(-T[i][0], T[i][1]); g.closePath(); g.strokeStyle = '#ff4a14'; g.lineWidth = 2.2; g.stroke(); g.fillStyle = '#120a0c'; g.fill(); g.save(); g.clip();
  g.fillStyle = '#2c2024'; for (i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-26 + i * 3, 4 - H * 0.19 * i); g.lineTo(-17 + i * 2, 4 - H * 0.19 * i); g.lineTo(-11 + i * 1.6, -H * 0.19 * (i + 1)); g.lineTo(-20 + i * 2.6, -H * 0.19 * (i + 1)); g.fill(); } g.strokeStyle = '#3c2c30'; g.lineWidth = 1; g.beginPath(); for (i = 1; i < 9; i++) { g.moveTo(-24, -H * 0.095 * i); g.lineTo(24, -H * 0.095 * i + 2); } g.stroke(); g.fillStyle = '#ff6a1c'; for (i = 0; i < 8; i++) { var wy = -H * (0.13 + 0.088 * i), wx = (i % 2 ? 1 : -1) * (7 - i * 0.6); g.globalAlpha = 0.7 + 0.3 * sin(time * 9 + i * 2); g.beginPath(); g.moveTo(wx - 1.3, wy + 4); g.lineTo(wx - 1.3, wy - 1); g.lineTo(wx, wy - 3.4); g.lineTo(wx + 1.3, wy - 1); g.lineTo(wx + 1.3, wy + 4); g.fill(); } g.restore();
  g.fillStyle = '#120a0c'; g.strokeStyle = '#a83414'; g.lineWidth = 1; [[0.1, 20, 15], [0.36, 21, 13], [0.66, 15, 11]].forEach(function (q) { for (var s = -1; s <= 1; s += 2) { g.beginPath(); g.moveTo(s * (q[1] - 6), -H * q[0] + 5); g.lineTo(s * (q[1] + q[2]), -H * q[0] - q[2] * 0.9); g.lineTo(s * (q[1] - 5), -H * q[0] - 3); g.closePath(); g.fill(); g.stroke(); } }); }
kind('sr_eye', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 탑이 솟고, 눈이 열리고, 눈빛이 훑고, 멎은 자리가 터진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, S = B.scr(V), fin = p.fat != null ? t - p.fat : -1, H = Math.min(p.big ? 150 : 124, y - S.top - 34), up = V.calmN ? 1 : out(u01(t / 0.3)), sink = u01((fin - 0.75) / 0.6), ty = y - 16, op = u01((t - 0.24) / 0.14), i, k = p.big ? 1.15 : 1, tm = V.calmN ? 0 : time, sw = u01((t - 0.32) / 0.34), tx = x - 62 + 124 * sw, gy = y + 9 + 13 * sin(sw * 7.5), ey = ty - H * 1.0; if (fin >= 0) { tx = x; gy = y + 6; }
  if (!V.calmN) for (i = 0; i < 9; i++) { var q = u01(t / 0.5), dd = 20 + 34 * q; if (q < 1) { B.rock(g, x + (i - 4) * 8 * (1 + q), ty + 4 - (18 + 26 * hs(i, 3)) * 4 * q * (1 - q), 3 + 3 * hs(i, 5), i, q * 6, ['#0c0606', '#3a2a2a', '#6a4a40', '#1c1212']); G.soft(g, x + (i - 4) * 9 * (1 + q), ty + 6, 12 + 8 * q, '#3a2a26', 0.6 * (1 - q)); } }
  if (op > 0 && sink < 0.3 && (fin < 0.28) && !V.calmN) { var bw = fin >= 0 ? 30 : 15, A = (fin >= 0 ? 1 - fin / 0.28 : 0.75) * op; g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createLinearGradient(x, ey, tx, gy); gr.addColorStop(0, 'rgba(255,240,170,' + (0.85 * A).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,90,20,' + (0.4 * A).toFixed(3) + ')'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 3, ey); g.lineTo(x + 3, ey); g.lineTo(tx + bw, gy); g.lineTo(tx - bw, gy); g.closePath(); g.fill(); g.restore(); G.glow(g, tx, gy, bw * 2, '#ff6a1c', 0.9 * A, 0.5); B.fire(g, tx, gy + 4, bw * 1.3, 26, tm, 5, A, null, 4); }      // 땅을 훑는 눈빛
  if (sink < 1) { g.save(); g.globalAlpha *= (1 - sink * sink) * (fin > 0.25 ? 0.92 : 1); g.beginPath(); g.rect(x - 90, V.cam.y - 30, 180, ty + 8 - V.cam.y + 30); g.clip(); g.translate(x + (fin >= 0 && fin < 0.3 ? 1.6 * sin(tm * 80) : 0), ty + H * 1.15 * (1 - up) + H * sink * sink); srTower(g, H, tm); g.restore(); srEye(g, x, ey + H * 1.15 * (1 - up) + H * sink * sink, k * (fin >= 0 ? 1 + 0.25 * (1 - u01(fin / 0.4)) : 1), op * (1 - sink), fin >= 0 ? 0 : sw * 2 - 1, tm, 1 - sink); G.soft(g, x, ty + 7, 36, '#0c0404', 0.9 * (1 - sink), 0.4); }
  if (fin < 0 || fin > 1.3) return; if (fin < 0.16) G.glow(g, x, y - 4, 66, '#ffe0a0', (1 - fin / 0.16) * 0.8); var n = V.lite ? 7 : 12; for (i = 0; i < n; i++) { var an = i / n * TAU + 0.26, kk = (V.calmN ? 1 : G.back(u01((fin - 0.015 * (i % 4)) / 0.1))) * (1 - G.io(u01((fin - 0.6) / 0.5))), rx = 38 + 12 * (i % 2), bx = x + cos(an) * rx, by = y + 6 + sin(an) * rx * 0.48, hh = (26 + 16 * hs(i, 3)) * kk * (sin(an) > 0.4 ? 0.72 : 1), ln = cos(an) * 16 * kk; if (hh < 1) continue; B.fire(g, bx, by + 3, 15, hh * 0.95, tm + i * 0.3, i + 3, Math.min(1, kk), null, 3); g.beginPath(); g.moveTo(bx - 5.4, by + 2); g.quadraticCurveTo(bx - 1 + ln * 0.2, by - hh * 0.5, bx + ln, by - hh); g.quadraticCurveTo(bx + 4 + ln * 0.4, by - hh * 0.4, bx + 5.4, by + 2); g.closePath(); g.strokeStyle = '#ff5a1a'; g.lineWidth = 1.8; g.stroke(); g.fillStyle = '#160c0e'; g.fill(); g.fillStyle = '#54403e'; g.beginPath(); g.moveTo(bx - 4, by + 1); g.quadraticCurveTo(bx - 0.6 + ln * 0.2, by - hh * 0.5, bx + ln, by - hh); g.quadraticCurveTo(bx + 0.6 + ln * 0.3, by - hh * 0.4, bx - 0.6, by + 1); g.fill(); }      // 둘레의 쇠가시
} });
kind('sr_glare', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 탑이 노려볼 때: 꼭대기에서 눈이 번쩍 열리고 땅에 붉은 물결이 퍼진다
  var G = K.G, B = K.B5; if (!G || !B) return; var q = sin(f * PI), a = 1 - f; srEye(g, x, y - 44, 0.55, q, sin(time * 5) * 0.5, V.calmN ? 0 : time, 1); G.ring(g, x, y + 5, 8 + 40 * out(f), '#ff5a1a', a * a, { w: 4 * a + 0.6 }); G.ring(g, x, y + 5, 5 + 27 * out(f), '#ffd080', a * a, { w: 2 }); for (var i = 0; i < 6; i++) { var an = i / 6 * TAU, d = 30 * out(f); B.fire(g, x + cos(an) * d, y + 6 + sin(an) * d * 0.48, 10, 17 * a, time + i, i + 3, a, null, 3); }
} });
both('sauron', function (big) {
  return { motion: big ? '더 높은 탑의 눈이 땅을 훑기' : '눈의 탑을 세워 노려보기',
    cast: function (c) { open(c, '#ff5a1a', 2.4, 'dark'); if (big) c.wash('#5a0a04', 0.12, 1.6); K.G.buzz(c, [14, 60, 14]); },
    mark: function (c, e) { c.srG = c.fx('sr_ground', { x: c.cx, y: c.cy, big: big, dur: e.dur + 4.8 }); c.srE = c.fx('sr_eye', { x: c.cx, y: c.cy, big: big, dur: e.dur + 1.6 }); },
    cancel: function (c) { if (c.srG) c.srG.t = c.srG.dur; if (c.srE) c.srE.t = c.srE.dur; },
    beat: function (c) { if (c.srG) c.srG.fat = c.srG.t; if (c.srE) c.srE.fat = c.srE.t;
      c.sfx('boom').boom('fireRoar').flash(SR.y, 0.08).wash(SR.r, 0.08, 0.8).shake(big ? 0.45 : 0.34).stop(0.07).light(c.cx, c.cy, 50, SR.r, 0.8, 0.6); K.G.buzz(c, [80, 40, 150]);
      [0.25, 0.5].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#ff5a1a', '#120808', '#ffd080'], 5, { spd: 50, up: 30, life: 0.4 }); }, 8); } };
});

// ── 보로미르 (이어받은 바퀴에 새로 그림): 은테를 두른 커다란 상아 뿔나팔이 들린다 → 숨을 모으고, 길게 분다: 금빛 소리 결이 입구에서 쏟아져 화면 끝까지 거듭 밀려간다 → 아군마다 금테 방패가 서고 적은 머리를 돌린다
//    → 소리의 메아리가 오래 번진다. 각성은 뒤로 하얀 성이 층층이 솟아 불을 밝힌다 ──
var BO = { y: '#ffc84a', yl: '#fff4d0', k: '#1e140c', i: '#e8d8b0', il: '#fffbe8', id: '#a88a58', s: '#c8d4e4' }, boCity = null;
kind('br_horn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뿔나팔: 굽은 상아 몸, 은테 셋, 붉은 끈. 불 때 떨리고 입구에서 소리 결이 쏟아진다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, up = V.calmN ? 1 : G.back(u01(t / 0.28)), a = Math.min(1, t * 9) * u01((p.dur - t) / 0.5), bl = p.bat == null ? -1 : t - p.bat, on = bl >= 0 ? 1 - u01((bl - 1.1) / 0.4) : 0, s = p.s, i, q, k = (p.big ? 1.0 : 0.92) * up, hx = o[0] + s * 8, hy = o[1] - 9, mx = hx + s * 34 * k, my = hy - 66 * k; if (bl < 0 && !V.calmN) for (i = 0; i < 9; i++) { q = (time * 2.2 + i / 9) % 1; var an = i * 2.4; B.rib(g, [[hx + cos(an) * (50 - 50 * q + 12), hy + sin(an) * (40 - 40 * q + 9)], [hx + cos(an) * (50 - 50 * q), hy + sin(an) * (40 - 40 * q)]], function (z) { return 1.6 * z; }, [BO.y, BO.y, '#ffffff'], q * a, 1); }
  if (on > 0 && !V.calmN) { var dir = Math.atan2(-1.5, -s * 0.15); for (i = 0; i < 6; i++) { q = (bl * 1.15 + i / 6) % 1; if (bl * 1.15 + i / 6 < 1 && i / 6 > bl * 1.15) continue; var R = 20 + 175 * q, sp = 0.75 + 0.35 * q; B.rib(g, B.tr(function (u) { var an = dir - sp + 2 * sp * u, r = R * (1 + 0.02 * sin(u * 20 + time * 30)); return [mx + cos(an) * r, my + sin(an) * r * 0.9]; }, 0, 1, 30), function (z) { return (5 * (1 - q) + 1) * Math.pow(sin(PI * z), 0.8); }, ['#c87a14', i % 2 ? BO.y : '#ffe090', '#ffffff'], (1 - q) * on, 1); } G.glow(g, mx, my, 34, BO.yl, 0.8 * on); }
  g.save(); g.globalAlpha *= a; g.translate(hx, hy); g.scale(s * k, k); g.rotate(-0.55 + 0.02 * sin(time * 70) * on); G.glow(g, 32, -18, 40, BO.y, 0.3 + 0.3 * on); var C = B.tr(function (u) { return [64 * u - 4 * sin(u * PI), 15 * sin(u * 2.6) - 42 * u * u]; }, 0, 1, 22), wf = function (z) { return 2.2 + 11 * Math.pow(z, 1.5); }; B.rib(g, C, wf, [BO.k, BO.i, null], 1); B.rib(g, C.map(function (c, i) { return [c[0] + wf(i / 22) * 0.36, c[1] + wf(i / 22) * 0.34]; }), function (z) { return wf(z) * 0.5; }, [BO.id, BO.id, null], 0.8); B.rib(g, C.map(function (c, i) { return [c[0] - wf(i / 22) * 0.38, c[1] - wf(i / 22) * 0.36]; }), function (z) { return wf(z) * 0.26; }, [BO.il, BO.il, null], 1); [3, 11, 19].forEach(function (j) { var c = C[j], n2 = C[j + 1], an = Math.atan2(n2[1] - c[1], n2[0] - c[0]), w = wf(j / 22) + 1.6; g.save(); g.translate(c[0], c[1]); g.rotate(an); g.fillStyle = BO.k; g.fillRect(-3.4, -w - 0.8, 6.8, w * 2 + 1.6); g.fillStyle = '#8a9ab0'; g.fillRect(-2.4, -w, 4.8, w * 2); g.fillStyle = '#ffffff'; g.fillRect(-2.4, -w, 4.8, w * 0.6); g.restore(); }); var e = C[22], e0 = C[20], ea = Math.atan2(e[1] - e0[1], e[0] - e0[0]); g.save(); g.translate(e[0] + cos(ea) * 9, e[1] + sin(ea) * 9); g.rotate(ea); g.fillStyle = BO.k; g.beginPath(); g.ellipse(0, 0, 5.6, 15.4, 0, 0, TAU); g.fill(); g.fillStyle = BO.s; g.beginPath(); g.ellipse(0, 0, 4.6, 14, 0, 0, TAU); g.fill(); g.fillStyle = '#3a2410'; g.beginPath(); g.ellipse(0.8, 0, 3.2, 11, 0, 0, TAU); g.fill(); g.restore(); B.rib(g, B.tr(function (u) { return [C[3][0] + (C[19][0] - C[3][0]) * u, C[3][1] + 8 + (C[19][1] - C[3][1] + 6) * u + 20 * sin(u * PI) + 2 * sin(time * 9 + u * 5) * on]; }, 0, 1, 14), function () { return 1.4; }, [BO.k, '#c8281e', '#ff8a70'], 1); g.restore();
} });
function boWall() {      // 하얀 성을 한 번 구워 둔다: 일곱 층의 둥근 성벽과 높은 탑, 불 켜진 창
  if (boCity) return boCity; var c = document.createElement('canvas'), q, i, j, y = 236, W; c.width = 520; c.height = 480; q = c.getContext('2d'); q.scale(2, 2); q.lineJoin = 'round'; function box(x, yy, w, h, l, m, d) { q.fillStyle = '#4a5a78'; q.fillRect(x - w / 2 - 1, yy - h - 1, w + 2, h + 2); var gr = q.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, l); gr.addColorStop(0.5, m); gr.addColorStop(1, d); q.fillStyle = gr; q.fillRect(x - w / 2, yy - h, w, h); } for (i = 0; i < 7; i++) { W = 244 - i * 31; box(130, y, W, 24, '#ffffff', '#dfe8f4', '#8c9cb8'); for (j = 0; j <= W / 8; j++) { q.fillStyle = '#f4f8ff'; q.fillRect(130 - W / 2 + j * 8, y - 28, 4.6, 5); } for (j = 1; j < W / 17; j++) { q.fillStyle = hs(j, i) < 0.6 ? '#ffce6a' : '#5a6a88'; q.fillRect(130 - W / 2 + j * 17, y - 15, 2.6, 6); } for (j = -1; j <= 1; j += 2) { var tx = 130 + j * (W / 2 - 9); box(tx, y - 20, 13, 22, '#ffffff', '#d4deec', '#8090ac'); q.fillStyle = '#4a5a78'; q.beginPath(); q.moveTo(tx - 8.4, y - 41); q.lineTo(tx, y - 57); q.lineTo(tx + 8.4, y - 41); q.fill(); q.fillStyle = '#b4c4dc'; q.beginPath(); q.moveTo(tx - 6.6, y - 42); q.lineTo(tx, y - 54); q.lineTo(tx, y - 42); q.fill(); } y -= 23; } box(130, y + 3, 15, 46, '#ffffff', '#e4ecf8', '#8c9cb8'); q.fillStyle = '#4a5a78'; q.beginPath(); q.moveTo(120, y - 42); q.lineTo(130, y - 74); q.lineTo(140, y - 42); q.fill(); q.fillStyle = '#dce8f8'; q.beginPath(); q.moveTo(122, y - 43); q.lineTo(130, y - 70); q.lineTo(131, y - 43); q.fill(); q.fillStyle = '#ffce6a'; q.fillRect(128, y - 28, 4, 9); return (boCity = c); }
kind('br_wall', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 뒤쪽에서 하얀 성이 솟는다
  var G = K.G; if (!G || typeof document === 'undefined') return; var t = p.t, a = Math.min(1, t * 3) * u01((p.dur - t) / 1.1), up = V.calmN ? 1 : out(u01(t / 0.8)), im = boWall(), w = 168, h = 155, by = y - 22; g.save(); g.globalAlpha *= 0.9 * a; G.glow(g, x, by - 74, 130, BO.yl, 0.4); g.beginPath(); g.rect(x - 130, V.cam.y - 20, 260, by - V.cam.y + 20); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(im, x - w / 2, by - h * 0.985 + h * 0.8 * (1 - up), w, h); g.restore(); for (var i = -3; i <= 3; i++) G.soft(g, x + i * 31, by, 26, '#dfe6f0', 0.4 * a, 0.45);
} });
kind('br_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅을 밀고 나가는 메아리: 풀이 눕는 둥근 결
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, end = u01((p.dur - t) / 1), i; y += 6; G.soft(g, x, y, 70, '#140c04', 0.5 * end * Math.min(1, t * 5), 0.5); G.glow(g, x, y, 62, BO.y, 0.3 * end, 0.5); if (V.calmN) return; for (i = 0; i < 5; i++) { var q = (t * 0.42 + i / 5) % 1; if (t * 0.42 < i / 5 - 0.001 && t < 1) { if (i / 5 > t * 0.42 + 0.8) continue; } B.rib(g, B.tr(function (u) { var an = u * TAU, r = 14 + 150 * q; return [x + cos(an) * r, y + sin(an) * r * 0.48]; }, 0, 1, 56), function (z) { return (3.4 * (1 - q) + 0.4) * (0.6 + 0.4 * sin(z * 44 + i)); }, ['#c87a14', BO.y, '#ffffff'], (1 - q) * 0.75 * end, 1); }
} });
kind('br_bless', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 (한 조각이 모두): 몸 앞에 금테 두른 맑은 방패가 서고 발밑에 빛이 고인다
  var G = K.G, B = K.B5, i, j; if (!G || !B) return; var k = V.calmN ? 1 : G.back(u01(f / 0.16)), a = 1 - u01((f - 0.65) / 0.35); for (i = 0; i < p.ids.length; i++) { var w = V.vu && V.vu[p.ids[i]]; if (!w || w.gone || (w.u && w.u.dead)) continue; var cx = w.x * 16 + 8, cy = w.y * 16 + 4, R = 13.5 * k; G.glow(g, cx, cy, 24, BO.y, 0.16 * a); G.pool(g, cx, cy + 8, 18, BO.y, 0.4 * a); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.08 * a; g.fillStyle = BO.y; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.restore(); g.save(); g.translate(cx, cy); g.scale(k, k); g.globalAlpha *= a; g.lineJoin = 'round'; var SH = function (z) { g.beginPath(); g.moveTo(-12 * z, -13 * z); g.quadraticCurveTo(-6 * z, -12 * z, 0, -16 * z); g.quadraticCurveTo(6 * z, -12 * z, 12 * z, -13 * z); g.quadraticCurveTo(14 * z, 6 * z, 0, 17 * z); g.quadraticCurveTo(-14 * z, 6 * z, -12 * z, -13 * z); g.closePath(); }; SH(1); g.strokeStyle = BO.k; g.lineWidth = 4; g.stroke(); g.fillStyle = 'rgba(190,214,246,0.3)'; g.fill(); g.strokeStyle = '#e0a030'; g.lineWidth = 2.4; g.stroke(); g.strokeStyle = BO.yl; g.lineWidth = 0.8; g.stroke(); SH(0.74); g.strokeStyle = 'rgba(255,240,190,0.8)'; g.lineWidth = 0.8; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.32)'; g.beginPath(); g.moveTo(-9, -10); g.lineTo(-1, -11); g.lineTo(-7, 6); g.quadraticCurveTo(-10, 0, -9, -10); g.fill(); g.restore(); var sh = u01((f - 0.16) / 0.3); if (sh < 1) G.flare(g, cx - R * 0.5 + R * sh, cy - R * 0.5, 14 * sin(sh * PI), '#ffffff', 1, 0.3); }
} });
both('boromir', function (big) { var Z = last('boromir', big);
  return { motion: big ? '하얀 성 그림자 위로 뿔나팔 불기' : '뿔나팔을 길게 불기',
    cast: function (c) { open(c, '#e8c86a', Z + 1.9, 'shout'); if (big) c.brW = c.fx('br_wall', { x: c.ux, y: c.uy, dur: Z + 3.8 }); c.brH = c.fx('br_horn', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.u && c.u.face < 0 ? -1 : 1, big: big, dur: Z + 2 }); K.G.buzz(c, 16); },
    cancel: function (c) { if (c.brH) c.brH.t = c.brH.dur; if (c.brW) c.brW.t = c.brW.dur; },
    beat: function (c) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8), q; if (c.brH) c.brH.bat = c.brH.t; c.fx('br_ground', { x: c.ux, y: c.uy, dur: 4.2 });
      if (I.length && (q = c.pos(I[0]))) c.fx('br_bless', { x: q[0], y: q[1], ids: I, dur: 1.9 });
      c.sfx('bossIn').boom('shieldUp').light(c.ux, c.uy, big ? 90 : 64, '#ffc84a', 0.22, 0.7).flash(BO.yl, 0.07).wash(BO.y, 0.08, 1).shake(big ? 0.34 : 0.28); K.G.buzz(c, [60, 40, 60, 40, 120]);
      [0.2, 0.4, 0.6].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.16 - 0.04 * j); }); }); } };
});

// ── 에오메르 (이어받은 바퀴에 새로 그림): 뿔피리 소리에 지평선이 밝아 온다 → 흰 말총 투구의 기병들이 위쪽과 아래쪽을 엇갈려 스쳐 가며 창으로 훑는다 → 모두 한 줄로 나란히 서서 화면을 가로질러 내달린다
//    → 밟힌 풀밭에 말발굽 길이 남고 아침 해가 비스듬히 비춘다 ──
var EO = { g: '#3c8a44', gd: '#1c3a20', w: '#fff6dc', y: '#ffd070', k: '#1c140c' }, EOH = [{ c: ['#1c0e08', '#6a3c20', '#c08a54'], far: '#4a2814', b: '#8a522c', d: '#5a3018', h: '#c48a50', solid: 1, f: ['#2a1810', '#e8d4a8', '#fffbe8'], e: '#1c0e08', r: '#ffd070' }, { c: ['#1c1a1c', '#8a8680', '#e8e4dc'], far: '#6a6660', b: '#b8b4ac', d: '#84807a', h: '#f0ece4', solid: 1, f: ['#3a3838', '#f4f0e8', '#ffffff'], e: '#1c1a1c', r: '#3c8a44' }, { c: ['#120a08', '#3a201a', '#7a4a38'], far: '#24120e', b: '#4a2a20', d: '#2c1612', h: '#7c4c38', solid: 1, f: ['#120a08', '#8a5a3a', '#d8a878'], e: '#ffd070', r: '#c8c0a8' }];
function eoRider(g, k, run, time, i, low) {      // 기병 하나: 말, 초록 망토, 둥근 방패, 말총 투구, 앞으로 겨눈 긴 창
  var B = K.B5; g.save(); g.scale(k, k); luSteed(g, run, time, EOH[i % 3]); B.rib(g, B.tr(function (u) { return [-2 - 27 * u, -31 + 9 * u + 4 * sin(u * 5 - time * 15 + i) * u]; }, 0, 1, 8), function (z) { return 4 + 5 * z; }, [EO.gd, EO.g, '#7ac87a'], 1); g.lineJoin = 'round'; g.fillStyle = EO.k; g.beginPath(); g.ellipse(1, -27, 7.4, 11, 0.2, 0, TAU); g.fill(); g.fillStyle = '#8a7a58'; g.beginPath(); g.ellipse(1, -27, 6, 9.6, 0.2, 0, TAU); g.fill(); g.fillStyle = '#c8b488'; g.beginPath(); g.ellipse(-1, -30, 3, 5, 0.2, 0, TAU); g.fill();
  B.rib(g, B.tr(function (u) { return [3 - 19 * u, -47 - 6 * sin(u * 3) + 7 * u + 2.6 * sin(u * 6 - time * 17 + i) * u]; }, 0, 1, 7), function (z) { return 3.2 * sin(PI * (0.15 + 0.85 * z)); }, [EO.k, '#fffaf0', '#ffffff'], 1); g.fillStyle = EO.k; g.beginPath(); g.ellipse(5, -41.5, 6.6, 7.4, 0, 0, TAU); g.fill(); g.fillStyle = '#c8a850'; g.beginPath(); g.ellipse(5, -42, 5.2, 6, 0, 0, TAU); g.fill(); g.fillStyle = '#fff0b0'; g.beginPath(); g.ellipse(3.6, -44.4, 2.4, 2.4, 0, 0, TAU); g.fill(); g.fillStyle = EO.k; g.fillRect(5.6, -42.6, 4.6, 2);
  g.lineCap = 'round'; g.strokeStyle = EO.k; g.lineWidth = 3.8; g.beginPath(); g.moveTo(-17, -20); g.lineTo(62, -24); g.stroke(); g.strokeStyle = '#b07a44'; g.lineWidth = 2; g.stroke(); g.beginPath(); g.moveTo(60, -28); g.lineTo(77, -24.6); g.lineTo(60, -20.4); g.closePath(); g.strokeStyle = EO.k; g.lineWidth = 2; g.stroke(); g.fillStyle = '#f4f8ff'; g.fill(); g.fillStyle = EO.k; g.beginPath(); g.arc(7, -24, 8.2, 0, TAU); g.fill(); g.fillStyle = EO.g; g.beginPath(); g.arc(7, -24, 6.8, 0, TAU); g.fill(); g.strokeStyle = EO.y; g.lineWidth = 1.5; g.beginPath(); g.arc(7, -24, 5.4, 0, TAU); g.stroke(); g.fillStyle = EO.y; g.beginPath(); g.arc(7, -24, 2, 0, TAU); g.fill(); g.restore(); }
kind('eo_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 밟힌 풀밭: 기병이 지나간 줄마다 말발굽 자국이 화면을 가로질러 찍혀 남는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, end = u01((p.dur - t) / 1), i, j, S = B.scr(V); y += 6; g.globalAlpha *= Math.min(1, t * 8) * end; G.soft(g, x, y, 72, '#0e120a', 0.5, 0.5); for (i = 0; i < p.at.length; i++) { var q = p.at[i], ag = t - q[0], line = q[3], rows = line ? 3 : 2, sp = S.w + 60; for (j = 0; j < 20; j++) { var r = j % rows, u = (Math.floor(j / rows) + 0.5 * (r % 2)) / (20 / rows), px = q[1] > 0 ? S.x0 - 10 + sp * u : S.x1 + 10 - sp * u, yy = y + q[2] * 1.5 + (r - (rows - 1) / 2) * (line ? 24 : 18) + 3 * (hs(j, i) - 0.5); if (ag < 0.05 + u * 0.45) continue; g.save(); g.globalAlpha *= 0.75; g.translate(px, yy); g.scale(q[1], 0.62); for (var h2 = 0; h2 < 2; h2++) { g.fillStyle = '#1c1408'; g.beginPath(); g.ellipse(h2 * 10, h2 * 8 - 4, 4.6, 4, 0, 0, TAU); g.fill(); g.fillStyle = '#6a5430'; g.beginPath(); g.moveTo(h2 * 10 - 5, h2 * 8 - 6.4); g.lineTo(h2 * 10 + 1.4, h2 * 8 - 4); g.lineTo(h2 * 10 - 5, h2 * 8 - 1.6); g.fill(); } g.restore(); } }
  if (p.fat != null && !V.calmN) for (i = 0; i < 15; i++) { var k = u01((t - p.fat - 0.02 * i) / 1.7); if (k > 0 && k < 1) G.soft(g, S.x0 + S.w * (i + 0.5) / 15, y + (hs(i, 3) - 0.5) * 62 - 15 * k, 17 + 16 * k, '#d8c48c', 0.55 * (1 - k), 0.7); }
} });
kind('eo_riders', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 스쳐 가는 기병들 (한 조각이 모두). line = 마지막의 나란한 돌격
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, S = B.scr(V), n = V.lite ? Math.min(3, p.n) : p.n, i, L = [], W = S.w + 190, k = p.line ? 0.92 : 0.8; for (i = 0; i < n; i++) { var oy = p.line ? (i - (n - 1) / 2) * (74 / n) * 1.25 : p.oy * 1.5 + (i - (n - 1) / 2) * 11, lag = p.line ? Math.abs(i - (n - 1) / 2) * 11 : i * 44 * (i % 2 ? 1 : 0.8), d = -90 - lag + (W + 120) * Math.pow(u01(t / 0.66), 0.92); L.push([p.s > 0 ? S.x0 + d : S.x1 - d, y + 8 + oy, i]); } L.sort(function (a, b) { return a[1] - b[1]; });
  L.forEach(function (q) { if (q[0] < S.x0 - 110 || q[0] > S.x1 + 110) return; var al = 1; if (V.calmN) al = 0.6 * (1 - f); g.save(); g.globalAlpha *= al; if (!V.calmN) { for (i = 0; i < 4; i++) { var b = (time * 2.6 + i / 4 + q[2] * 0.3) % 1; G.soft(g, q[0] - p.s * (22 + 50 * b), q[1] + 7 - 8 * b, 8 + 11 * b, '#cdb684', 0.6 * (1 - b), 0.8); } B.rib(g, [[q[0] - p.s * 105, q[1] - 20 * k], [q[0] - p.s * 24, q[1] - 21 * k]], function (z) { return 2.6 * z; }, [EO.y, EO.w, '#ffffff'], 0.6, 1); } G.soft(g, q[0], q[1] + 9, 26, '#0e0a04', 0.6, 0.35); g.translate(q[0], q[1] - 2 - 3.4 * Math.abs(sin(t * 22 + q[2]))); g.scale(p.s, 1); eoRider(g, k, t * 34 + q[2] * 1.7, time, q[2]); g.restore(); });
  var h = u01((t - 0.06) / 0.4); if (h > 0 && h < 1 && !V.calmN) for (i = 0; i < p.pts.length; i++) { var c = p.pts[i]; B.rib(g, [[c[0] - p.s * 34, c[1] - 13], [c[0], c[1] - 9], [c[0] + p.s * 40, c[1] - 6]], function (z) { return 2.2 * sin(PI * z) * (1 - h); }, [EO.y, EO.y, '#ffffff'], 1 - h, 1); G.flare(g, c[0], c[1] - 9, 12 * (1 - h), EO.w, 1 - h, i); G.sparks(g, c[0], c[1] - 9, h, i + 3, EO.y, { n: 6, r: 28, up: 0.7, len: 7 }); }
} });
kind('eo_dawn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 동트는 빛: 화면 위쪽 끝에 해가 떠오르고, 넓은 빛살이 천천히 펼쳐진다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 1.5) * u01((p.dur - t) / 1.6), sx = (S.x0 + S.x1) / 2 - p.s * S.w * 0.3, sy = S.top + 34 - 26 * out(u01(t / 1.8)), i; G.glow(g, sx, sy, 120, '#ffb040', 0.45 * a, 0.7); G.glow(g, sx, sy, 46, '#fff0c0', 0.8 * a); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < (V.lite ? 5 : 9); i++) { var an = PI / 2 + (i - 4) * 0.27 + 0.04 * sin(time * 0.6 + i), L = 290, w = 0.05 + 0.035 * hs(i, 3), m = a * (0.2 + 0.1 * sin(time * 0.8 + i * 2)), gr = g.createRadialGradient(sx, sy, 8, sx, sy, L); gr.addColorStop(0, 'rgba(255,226,150,' + m.toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + cos(an - w) * L, sy + sin(an - w) * L); g.lineTo(sx + cos(an + w) * L, sy + sin(an + w) * L); g.closePath(); g.fill(); } g.restore(); G.embers(g, x, y + 10, 190, 120, time * 0.5, 7, EO.y, V.lite ? 8 : 18, a);
} });
both('eomer', function (big) { var Z = last('eomer', big);
  return { motion: big ? '기병 열둘이 동트는 빛을 지고 내달리기' : '뿔피리로 기병 일곱을 부르기',
    cast: function (c) { var s = c.u && c.u.face < 0 ? -1 : 1; open(c, '#5a8a4a', Z + 1.6, 'shout'); if (big) c.wash('#ffe8b0', 0.08, Z + 0.4); c.eoF = c.fx('eo_field', { x: c.ux, y: c.uy, big: big, s0: s, at: [], dur: Z + 4.4 }); c.eoD = c.fx('eo_dawn', { x: c.ux, y: c.uy, s: s, dur: Z + 4.2 }); K.G.buzz(c, [14, 50, 14]); },
    cancel: function (c) { if (c.eoF) c.eoF.t = c.eoF.dur; if (c.eoD) c.eoD.t = c.eoD.dur; },
    beat: function (c, i, L) { var s = i % 2 ? -1 : 1, pts = [], oy = L ? 0 : (i % 2 ? 13 : -13);
      c.hits(function (tx, ty) { if (pts.length < 8) pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#fff6dc', '#3c8a44', '#4a3420'], 4, { spd: 70, up: 24, life: 0.4 }); }, 8);
      c.fx('eo_riders', { x: c.ux, y: c.uy, s: L ? 1 : s, n: L ? (big ? 7 : 5) : (big ? 4 : 3), oy: oy, line: L, pts: pts, dur: 0.85 });
      if (c.eoF) { c.eoF.at.push([c.eoF.t, L ? 1 : s, oy, L]); if (L) c.eoF.fat = c.eoF.t; }
      if (!L) { c.sfx('charge').boom('cav_gallop').shake(0.24).stop(0.03); K.G.buzz(c, 30); return; }
      c.sfx('charge').boom('cav_stomp').boom('quakeHit').flash('#fff4d0', 0.07).wash(EO.y, 0.07, 0.9).shake(big ? 0.5 : 0.4).stop(0.07).light(c.ux, c.uy, 60, '#fff6dc', 0.8, 0.6); K.G.buzz(c, [80, 40, 150]);
      [0.2, 0.4].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.24 - 0.08 * j); }); }); } };
});

// ── 갈라드리엘 (이어받은 바퀴에 새로 그림): 유리병을 들면 하늘에 별강이 열리고 가는 별빛이 병으로 내려온다 → 둘레에 은빛 줄기와 금빛 잎의 높은 나무가 자라고, 땅에는 별자리가 이어진다 → 고칠 때마다 별빛 띠가 아군을 감싸 오른다
//    → 금빛 잎이 오래 내려앉는다. 각성은 가운데의 물 거울에 하늘이 비친다. 조용한 기술이라 위로 터뜨리지 않고 오래 머물게 한다 ──
var GA = { w: '#ffffff', s: '#a8ccff', sd: '#4a6aa8', k: '#101830', l: '#eef4ff', g: '#ffd878' }, gaTree = [];
function gaSprite(v) {      // 나무 한 그루를 한 번 구워 둔다 (밑동 100,218): 매끈한 은빛 줄기와 갈라지는 가지, 금빛 잎 뭉치
  if (gaTree[v]) return gaTree[v]; var cv = document.createElement('canvas'), q, i, j, B = K.B5, T = [['#1c2848', '#8ea6cc', '#f4f8ff']], L = []; cv.width = 300; cv.height = 345; q = cv.getContext('2d'); q.scale(1.5, 1.5); function br(x0, y0, an, len, w, d) { var P = B.tr(function (u) { return [x0 + cos(an) * len * u + 5 * sin(u * 4 + v + d) * u, y0 + sin(an) * len * u]; }, 0, 1, 9); B.rib(q, P, function (z) { return w * (1 - 0.6 * z) + (d ? 0 : 3.4 * Math.pow(1 - z, 8)); }, T[0], 1); var e = P[9]; L.push([e[0], e[1], 8 + 5 * hs(L.length, v)]); if (d < 3) for (var n = 0; n < (d ? 2 : 4); n++) { var s = P[d ? 5 + n * 3 : 4 + Math.round(n * 1.5)]; br(s[0], s[1], an + (n % 2 ? 0.62 : -0.62) * (0.8 + 0.5 * hs(n + d * 3, v + 5)), len * (0.5 + 0.12 * hs(n, v + 7)), w * 0.52, d + 1); } }
  br(100, 218, -PI / 2, 112, 5.6, 0); L.sort(function (a, b) { return b[1] - a[1]; }); [['#4a3410', 1.25, 0, 2], ['#b88424', 1.05, 0, 0], ['#f0bc48', 0.78, -1.5, -2], ['#ffe9a0', 0.42, -3, -4]].forEach(function (C, k) { q.fillStyle = C[0]; L.forEach(function (c, i) { for (j = 0; j < 5; j++) { var a = j / 5 * TAU + i, r = c[2] * C[1]; q.beginPath(); q.ellipse(c[0] + cos(a) * c[2] * 0.7 + C[2], c[1] + sin(a) * c[2] * 0.48 + C[3], r * 0.62, r * 0.42, a * 0.3, 0, TAU); q.fill(); } }); }); return (gaTree[v] = cv); }
var GLW = {};
function glStars() { var c = document.createElement('canvas'), q, i, W = [], an, r; c.width = 396; c.height = 216; q = c.getContext('2d'); q.scale(3, 3); q.translate(66, 36); for (i = 0; i < 13; i++) { an = i * 2.4 + 0.5; r = 60 * (0.3 + 0.64 * Math.sqrt(hs(i, 3))); W.push([cos(an) * r, sin(an) * r * 0.48]); } for (i = 0; i < 12; i++) K.B5.rib(q, [W[i], W[i + 1]], function () { return 0.45; }, [GA.s, GA.s, GA.w], 0.45, 1); return c; }      // 다 이어진 별자리 줄 (한 번 굽는다)
kind('gl_grove', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 성역: 별자리가 그려진 땅, 뒤쪽에 둘러선 나무들, (각성) 가운데의 물 거울
  var G = K.G, B = K.B5; if (!G || !B || typeof document === 'undefined') return; var el = f * p.dur, up = V.calmN ? 1 : out(u01(el / 0.9)), a = Math.min(1, el * 4, (p.dur - el) / 1), R = 60, i, t = V.calmN ? 0 : time, an, pl = 0.8 + 0.2 * sin(t * 2), W = []; g.globalAlpha *= a; y += 5; G.soft(g, x, y, R * 1.45, '#0a1228', 0.62, 0.5); G.glow(g, x, y, R * 1.25, GA.s, 0.3 * pl, 0.5);
  for (i = 0; i < 13; i++) { an = i * 2.4 + 0.5; var r = R * (0.3 + 0.64 * Math.sqrt(hs(i, 3))); W.push([x + cos(an) * r, y + sin(an) * r * 0.48]); } var gk = up > 0.999 && B.rib ? GLW.c || (GLW.c = glStars()) : null, k; if (gk) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= pl; g.drawImage(gk, x - 66, y - 36, 132, 72); g.restore(); } else for (i = 0; i < 12; i++) { k = u01(up * 13 - i); if (k > 0) B.rib(g, [W[i], [W[i][0] + (W[i + 1][0] - W[i][0]) * k, W[i][1] + (W[i + 1][1] - W[i][1]) * k]], function () { return 0.45; }, [GA.s, GA.s, GA.w], 0.45 * pl, 1); } W.forEach(function (q, i) { if (up * 13 > i) G.flare(g, q[0], q[1], 5 + 3 * hs(i, 5) + 1.6 * sin(t * 3 + i * 2), GA.l, 0.85, i); });
  B.rib(g, B.tr(function (u) { return [x + cos(u * TAU) * R, y + sin(u * TAU) * R * 0.48]; }, 0, up, 50), function (z) { return 1.1 + 0.5 * sin(z * 50 + t * 2); }, [GA.s, GA.s, GA.w], 0.8, 1);
  var T = [[-76, -3, 1], [-52, -19, 0], [-24, -29, 1], [25, -29, 0], [52, -19, 1], [76, -3, 0]]; g.imageSmoothingEnabled = true; T.forEach(function (q, i) { var gr = V.calmN ? 1 : out(u01((el - 0.07 * i) / 0.9)); if (gr <= 0) return; var im = gaSprite(q[2] + (i % 3)), h = (118 + 26 * hs(i, 7)) * (0.35 + 0.65 * gr), w = h * 400 / 460 * (0.5 + 0.5 * gr), sx = x + q[0], sy = y + q[1]; g.save(); g.globalAlpha *= Math.min(1, gr * 1.6) * (Math.abs(q[0]) < 60 ? 0.62 : 0.95); G.glow(g, sx, sy, 20, GA.g, 0.35, 0.5); g.translate(sx, sy); g.transform(1, 0, 0.018 * sin(t * 0.9 + i), 1, 0, 0); g.drawImage(im, -w / 2, -h * 0.948, w, h); g.restore(); });
  if (p.big) { g.save(); g.translate(x, y + 2); g.scale(1, 0.48); [[27, GA.k], [25.4, '#b8ccec'], [22.4, '#1a2c5c']].forEach(function (q) { g.fillStyle = q[1]; g.beginPath(); g.arc(0, 0, q[0] * up, 0, TAU); g.fill(); }); g.beginPath(); g.arc(0, 0, 22 * up, 0, TAU); g.clip(); g.fillStyle = '#4a78c8'; g.beginPath(); g.ellipse(-3, -5, 20, 9, 0.4 + 0.1 * sin(t), 0, TAU); g.fill(); g.restore(); for (i = 0; i < 9; i++) { an = hs(i, 3) * TAU; r = 18 * hs(i, 5); G.flare(g, x + cos(an) * r, y + 2 + sin(an) * r * 0.48, 3 + 2 * sin(t * 4 + i), GA.w, 0.9 * up, i); } for (i = 0; i < 2; i++) { k = (t * 0.45 + i / 2) % 1; G.ring(g, x, y + 2, 22 * k * up, GA.l, 0.8 * (1 - k), { w: 1, core: false }); } }
} });
kind('gl_vial', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 높이 든 유리병: 깎인 유리 속에서 별 하나가 탄다. 하늘의 별빛이 가늘게 내려오고 여덟 갈래 빛살이 돈다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), a = fade(f, 0.06, 0.2), t = p.t, up = V.calmN ? 1 : out(u01(t / 0.45)), px = o[0] + p.sx * 20, py = o[1] - 8 - 24 * up, S = B.scr(V), i, tm = V.calmN ? 0 : time, last = p.at.length ? t - p.at[p.at.length - 1] : 9, pu = Math.max(0, 1 - last / 0.5); g.globalAlpha *= a; B.rib(g, B.tr(function (u) { return [px + 2 * sin(u * 9 + tm * 3) * u, py - (py - S.y0 + 10) * u]; }, 0, up, 14), function (z) { return 0.7 + 1.3 * z + 0.9 * pu; }, [GA.s, GA.s, GA.w], 0.5, 1); G.glow(g, px, py, 40 + 26 * pu, GA.s, 0.6 * up + 0.3 * pu); for (i = 0; i < 8; i++) { var an = i / 8 * TAU + tm * 0.35, l = (i % 2 ? 24 : 42) * up * (1 + 0.5 * pu + 0.1 * sin(tm * 5 + i)); B.rib(g, [[px, py], [px + cos(an) * l * 0.5, py + sin(an) * l * 0.5], [px + cos(an) * l, py + sin(an) * l]], function (z) { return 1.3 * (1 - z); }, [GA.s, GA.s, GA.w], 0.6, 1); }
  g.save(); g.translate(px, py); g.scale(1.35, 1.35); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-2, -8); g.lineTo(2, -8); g.lineTo(2, -4.6); g.lineTo(5.4, 1); g.lineTo(3.4, 7.4); g.lineTo(-3.4, 7.4); g.lineTo(-5.4, 1); g.lineTo(-2, -4.6); g.closePath(); g.strokeStyle = GA.k; g.lineWidth = 2; g.stroke(); g.fillStyle = '#8ab4f0'; g.fill(); g.fillStyle = '#e4f0ff'; g.beginPath(); g.moveTo(-2, -4.6); g.lineTo(0, 1); g.lineTo(-3.4, 7.4); g.lineTo(-5.4, 1); g.fill(); g.fillStyle = '#c8d4e8'; g.fillRect(-2.6, -9.6, 5.2, 2.4); g.restore(); G.flare(g, px, py + 1, 15 + 9 * pu, GA.w, 1, tm * 0.8);
} });
kind('gl_stars', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 고칠 때: 병에서 나온 별빛 띠가 아군마다 이어지고, 몸을 감싸며 오른다
  var G = K.G, B = K.B5, i, j; if (!G || !B) return; var hd = out(u01(f / 0.3)), a = 1 - u01((f - 0.6) / 0.4); for (i = 0; i < p.ids.length; i++) { var w = V.vu && V.vu[p.ids[i]]; if (!w || w.gone || (w.u && w.u.dead)) continue; var cx = w.x * 16 + 8, cy = w.y * 16 + 12, dx = cx - p.hx, dy = cy - 10 - p.hy; if (f < 0.55) B.rib(g, B.tr(function (u) { return [p.hx + dx * u, p.hy + dy * u - 26 * sin(u * PI)]; }, u01((f - 0.2) / 0.35), Math.max(hd, 0.02 + u01((f - 0.2) / 0.35)), 16), function (z) { return 2.2 * B.drop(z); }, [GA.sd, GA.s, GA.w], 0.9);
    var q = u01((f - 0.2) / 0.8); if (q > 0) { G.glow(g, cx, cy - 8, 24, GA.s, 0.3 * a); for (j = 0; j < 2; j++) B.rib(g, B.tr(function (u) { var an = u * 7.5 + j * PI + time * 2; return [cx + cos(an) * (12 - 4 * u), cy - 42 * u + sin(an) * 4]; }, u01((q - 0.45) / 0.55), Math.max(u01(q / 0.5), 0.02 + u01((q - 0.45) / 0.55)), 22), function (z) { return 1.9 * B.drop(z); }, j ? ['#8a5a14', GA.g, '#fff8e0'] : [GA.sd, GA.s, GA.w], a); G.ring(g, cx, cy, 5 + 16 * out(q), GA.l, 1 - q, { w: 2 }); G.flare(g, cx, cy - 46 * out(q), 11 * a + 2, GA.w, a, time * 2); } }
} });
kind('gl_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘의 별강과 내려앉는 금빛 잎
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 1.6) * u01((p.dur - t) / 1.6), i, n = V.lite ? 16 : 46, W = S.w; function yy(u) { return S.top + 20 - 16 * sin(u * 3.1 + 0.4); } for (i = 0; i < 5; i++) { var u = i / 4; G.glow(g, S.x0 + W * u, yy(u), 46 + 14 * hs(i, 3), i % 2 ? '#8a7ae8' : '#5a8ae8', 0.26 * a, 0.5); } for (i = 0; i < n; i++) { u = (hs(i, 5) + time * 0.006) % 1; var sz = 0.9 + 2.4 * Math.pow(hs(i, 7), 3), tw = 0.55 + 0.45 * sin(time * (2 + 2 * hs(i, 9)) + i), px = S.x0 + W * u, py = yy(u) + (hs(i, 11) - 0.5) * 46; g.globalAlpha = a * tw; g.fillStyle = i % 4 ? GA.l : GA.s; g.beginPath(); g.arc(px, py, sz * 0.62, 0, TAU); g.fill(); g.globalAlpha = 1; if (sz > 2) G.flare(g, px, py, sz * 3.6, GA.w, a * tw, 0.4); }
  for (i = 0; i < (V.lite ? 7 : 17); i++) { var q = (time * (0.09 + 0.06 * hs(i, 13)) + hs(i, 15)) % 1, lx = x + (hs(i, 17) - 0.5) * 190 + 13 * sin(time * 1.1 + i), ly = y - 92 + 112 * q, w = Math.abs(cos(time * 1.9 + i)); g.save(); g.globalAlpha *= a * Math.min(1, q * 6) * Math.min(1, (1 - q) * 6); g.translate(lx, ly); g.rotate(time * 0.7 + i); g.scale(1, 0.3 + 0.7 * w); g.fillStyle = '#8a5a14'; g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(0, -4, 5.4, 0); g.quadraticCurveTo(0, 4, -5, 0); g.fill(); g.fillStyle = i % 3 ? '#ffd060' : '#fff0b0'; g.beginPath(); g.moveTo(-4.2, 0); g.quadraticCurveTo(0, -3, 4.4, 0); g.quadraticCurveTo(0, 3, -4.2, 0); g.fill(); g.restore(); }
} });
both('galadriel', function (big) { var Z = last('galadriel', big);
  return { motion: big ? '물 거울과 별빛의 성역 세우기' : '별빛 병을 들어 성역 세우기',
    cast: function (c) { var s = c.u.face < 0 ? -1 : 1; open(c, '#c8e0ff', Z + 0.8, 'holy'); c.glS = s; c.glV = c.fx('gl_vial', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, sx: s, at: [], dur: Z + 1.6 }); c.glG = c.fx('gl_grove', { x: c.ux, y: c.uy, big: big, dur: Z + S('galadriel', big).zone.dur }); c.glY = c.fx('gl_sky', { x: c.ux, y: c.uy, dur: Z + 4.6 }); c.light(c.ux, c.uy, 34, GA.s, 0.6, 0.7); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.glV) c.glV.t = c.glV.dur; if (c.glY) c.glY.t = c.glY.dur; if (c.glG) c.glG.t = c.glG.dur; },
    zone: function (c, e) { var q = c.glG; if (q) q.dur = Math.max(q.dur, q.t + e.dur); else c.fx('gl_grove', { x: c.ux, y: c.uy, big: big, dur: e.dur }); },
    beat: function (c, i, L) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8), q; if (c.glV) c.glV.at.push(c.glV.t);
      if (I.length && (q = c.pos(I[0]))) c.fx('gl_stars', { x: q[0], y: q[1], ids: I, hx: c.ux * 16 + 8 + c.glS * 20, hy: c.uy * 16 - 28, dur: 1.3 });
      c.sfx('heal').boom('cle_bell').light(c.ux, c.uy, 64, '#c8e0ff', 0.7, 0.9); K.G.buzz(c, L ? [40, 30, 80] : 20); if (L) c.flash(GA.l, 0.06).wash(GA.s, 0.07, 0.9).shake(0.08); } };
});

// ── 사루만: 말소리가 굽이쳐 가서 안으로 감기고, 모인 자리 밑에서 돌과 불이 솟는다 ──
var smInk='#271338',smLilac='#b372ff',smPearl='#fff7ff',smGold='#ffcf48';
function smEdge(g,ink,w) { g.strokeStyle=ink;g.lineWidth=w;g.stroke(); }
// 이어받은 바퀴: 목소리는 여러 빛깔 비단 띠가 되어 굽이쳐 간다. 겨눈 자리 위에 검은 수정 구슬이 떠올라 속에서 불이 돌고, 적이 그리로 끌려온다. 구슬이 깨지며 보랏빛 번개와 불이 터진다 (각성은 화약 불이 두 번). 까마귀 떼가 흩어져 날아간다
var SMV = ['#2a1050', '#9a5ae8', '#f0e0ff'], SMF = ['#f8e8ff', '#b06aff', '#4a14a8'];
function smRaven(g, x, y, k, s, fl, a) {      // 까마귀: 두 날개의 깃 끝이 갈라지고 부리와 꽁지가 뾰족하다. 검은 몸에 보랏빛 윗면
  g.save(); g.translate(x, y); g.scale(s * k, k); g.rotate(-0.16); g.globalAlpha *= a; var w = sin(fl), i, e, j; function wing(z, col, q) { g.fillStyle = col; g.beginPath(); g.moveTo(5, -1); g.quadraticCurveTo(4 + z * 2, -9 * w * q, -3 + z, -19 * w * q - 1); for (j = 0; j < 5; j++) { e = j / 4; g.lineTo(-7 + z - 5 * e - 1, (-18 + 13 * e) * w * q + 1.5); g.lineTo(-4.4 + z - 3.4 * e, (-13 + 11 * e) * w * q + 1); } g.lineTo(-4, 1.6); g.closePath(); g.fill(); }
  wing(3, '#2c2048', 0.8); g.fillStyle = '#0c0816'; g.beginPath(); g.moveTo(-15, -1.6); g.lineTo(-6, -2); g.quadraticCurveTo(2, -4.4, 7, -3); g.quadraticCurveTo(10.6, -4.4, 12, -1.6); g.lineTo(16, 0); g.lineTo(11, 0.8); g.quadraticCurveTo(4, 4.4, -5, 1.8); g.lineTo(-14, 2.6); g.lineTo(-11.6, 0.6); g.closePath(); g.fill(); g.fillStyle = '#8a6ad0'; g.beginPath(); g.moveTo(-5, -1.8); g.quadraticCurveTo(3, -4.2, 8, -2.8); g.quadraticCurveTo(3, -2.6, -5, -1.2); g.fill(); g.fillStyle = '#ffb040'; g.fillRect(9, -2.4, 1.3, 1.1); wing(0, '#0c0816', 1); g.strokeStyle = '#8a6ad0'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(5, -1); g.quadraticCurveTo(4, -9 * w, -3, -19 * w - 1); g.stroke(); g.restore(); }
function smOrb(g, x, y, r, time, heat) {      // 검은 수정 구슬: 유리 속에서 타오르는 불, 가장자리의 보랏빛, 윗면의 비친 빛
  var G = K.G, B = K.B5, i; if (r < 1) return; G.glow(g, x, y, r * 2.2, '#7a3ae0', 0.45 + 0.3 * heat); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = '#07040f'; g.fill(); g.clip(); G.glow(g, x, y + r * 0.3, r * (0.8 + 0.5 * heat), '#ff5a14', 0.35 + 0.5 * heat); for (i = -1; i <= 1; i++) B.fire(g, x + i * r * 0.42, y + r * 0.86, r * 0.62, r * (i ? 1 : 1.55) * (0.6 + 0.4 * heat), time + i, i + 5, 0.9, null, 4); G.soft(g, x - r * 0.1, y + r * 1.15, r * 0.9, '#1a0830', 0.8, 0.5); for (i = 0; i < 3; i++) { var an = time * 1.7 + i * 2.1; B.rib(g, B.tr(function (u) { return [x + cos(an + u * 2.4) * r * 0.84, y + sin(an + u * 2.4) * r * 0.84]; }, 0, 1, 10), function (z) { return r * 0.09 * sin(PI * z); }, ['#4a14a8', '#9a5ae8', '#e8d0ff'], 0.9, 1); } g.restore(); g.strokeStyle = '#1a0e30'; g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, r + 0.6, 0, TAU); g.stroke(); g.strokeStyle = '#c8a0ff'; g.lineWidth = 1.1; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(x - r * 0.42, y - r * 0.54, r * 0.24, r * 0.11, -0.7, 0, TAU); g.fill(); }
kind('sm_voice', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 목소리: 입에서 나온 비단 띠 다섯이 굽이쳐 가서 겨눈 자리에 감긴다
  var G = K.G, B = K.B5; if (!G || !B) return; var hd = V.calmN ? 1 : out(u01(p.t / p.span)), dx = x - p.sx, dy = y - 8 - p.sy, L = Math.sqrt(dx * dx + dy * dy) || 1, a = 1 - u01((p.t - p.span) / 0.2), i, C = [SMV, ['#102a5a', '#5a9ae8', '#e0f0ff'], ['#5a2410', '#e8a85a', '#fff0d8'], ['#104a3a', '#5ad8b0', '#e0fff4'], SMV]; for (i = 0; i < 5; i++) B.rib(g, B.tr(function (u) { var b = (17 - 2 * i) * sin(u * 9 - time * 9 + i * 1.3) * sin(PI * Math.min(1, u * 1.1)); return [p.sx + dx * u - dy / L * b, p.sy + dy * u + dx / L * b * 0.8 - 12 * sin(u * PI)]; }, u01((p.t - p.span * 0.7) / (p.span * 0.9)), Math.max(0.02, hd), 24), function (z) { return 3.6 * sin(PI * (0.1 + 0.85 * z)); }, C[i], a * 0.92); G.glow(g, p.sx, p.sy, 20, SMV[1], a * 0.8);
} });
kind('sm_pull', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끌어모으기: 구슬이 떠오르고, 둘레의 모든 것이 소용돌이 띠를 타고 안으로 빨려 든다
  var G = K.G, B = K.B5; if (!G || !B) return; var up = V.calmN ? 1 : out(u01(f / 0.4)), i, cy = y - 34 - 14 * up; if (!V.calmN) for (i = 0; i < (V.lite ? 7 : 14); i++) { var q = (f * 2.2 + hs(i, 3)) % 1, a0 = i * 2.4; B.rib(g, B.tr(function (u) { var z = Math.min(1, q + u * 0.22), an = a0 + z * 3.4, r = 84 * (1 - z); return [x + cos(an) * r, y + 4 + sin(an) * r * 0.48 - z * z * (y - cy)]; }, 0, 1, 9), function (z) { return 1.7 * B.drop(z); }, i % 3 ? SMV : ['#4a14a8', '#b88aff', '#ffffff'], 0.85 * Math.min(1, q * 5, (1 - q) * 6), 1); } smOrb(g, x, cy, (p.big ? 23 : 20) * up * (1 + 0.04 * sin(time * 30) * f), V.calmN ? 0 : time, f);
} });
function smBlast2(g, p, f, time, V, x, y) {      // 구슬이 깨지며 터진다: 수정 조각, 보랏빛 번개 (각성은 화약 불덩이와 불기둥)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, i, S = B.scr(V), fk = Math.floor(time * 17), C = p.big ? null : ['#fff0ff', '#b87aff', '#5a18c8', '#1a1028'], a = 1 - u01((t - 0.3) / 0.35), cy = y - 30 * (1 - u01(t / 0.1)); y += 5; if (V.calmN) { G.ring(g, x, y, 40, SMV[1], 1 - f, { w: 3 }); return; }
  B.blast(g, x, y - 12, p.fin ? 62 : 48, u01(t / 0.62), 5 + (p.fin ? 9 : 0), C, V.lite ? 9 : 17); if (!p.big) for (i = 0; i < (V.lite ? 4 : 8); i++) { var an = -PI * (i + 0.5) / 8, l = 64 + 54 * hs(fk, i); B.rib(g, B.zig(x, y - 8, x + cos(an) * l, y - 8 + sin(an) * l, fk * 3 + i, 11, 9), function (z) { return 3.6 * (1 - z) + 0.4; }, [SMV[1], '#c89aff', '#ffffff'], a, 1); } else { var w = t < 0.07 ? t / 0.07 : 1 - G.io(u01((t - 0.18) / 0.42)), H = (y - S.y0 + 10) * (p.fin ? 1 : 0.55); [[15, '#a81c08', '#ff4a12', '#ff8a2a', 0.6], [7, '#ff8a2a', '#ffb040', '#fff0c0', 0.9]].forEach(function (q, k) { B.rib(g, B.tr(function (u) { return [x + sin(u * 9 - time * 18 + k) * 6 * u, y - H * u]; }, 0, 1, 16), function (z) { return w * (q[0] * (1 + 0.7 * z) + 3 * sin(z * 19 - time * 30)) * Math.min(1, z * 8 + 0.3); }, [q[1], q[2], q[3]], q[4], 1); }); for (i = 0; i < 5; i++) B.fire(g, x + (i - 2) * 17, y + 3, 20, 54 * w, time + i * 0.3, i + 3, w, null, 4); }
  var q2 = u01(t / 0.66); for (i = 0; i < (V.lite ? 6 : 14); i++) { var a2 = i / 14 * TAU, D = (30 + 60 * hs(i, 3)) * out(q2), sx = x + cos(a2) * D, sy = y - 20 + sin(a2) * D * 0.5 - 40 * 4 * q2 * (1 - q2) * hs(i, 5) + 22 * q2 * q2; g.save(); g.translate(sx, sy); g.rotate(a2 + q2 * 8); g.globalAlpha *= 1 - q2 * q2; g.fillStyle = '#1a0e30'; g.beginPath(); g.moveTo(-6, 2); g.lineTo(1, -6); g.lineTo(6, 3); g.closePath(); g.fill(); g.fillStyle = i % 2 ? '#b88aff' : '#5a3a9a'; g.beginPath(); g.moveTo(-4, 1.4); g.lineTo(1, -4.6); g.lineTo(2, 1.6); g.closePath(); g.fill(); g.restore(); }
  for (i = 0; i < 2; i++) { var k2 = u01((t - i * 0.08) / 0.5); if (k2 < 1) G.ring(g, x, y, 14 + 104 * out(k2), i ? (p.big ? '#ff8a2a' : SMV[1]) : '#ffffff', (1 - k2) * (1 - k2), { w: 7 * (1 - k2) + 0.7 }); } }
function smFlame(g,t){
  var d=6*sin(t),w=3*cos(t);
  g.beginPath();g.moveTo(-7,1);
  g.quadraticCurveTo(-17,-7,-11,-23);
  g.quadraticCurveTo(-11,-17,-7,-16);
  g.bezierCurveTo(-12,-30,6+d,-36,d,-46);
  g.bezierCurveTo(13+d,-34,-3,-26,5,-15);
  g.quadraticCurveTo(10,-18,9,-26);
  g.quadraticCurveTo(17+w,-10,7,1);
  g.closePath();g.fillStyle='#ff4917';g.fill();smEdge(g,'#8b192a',1.6);
  g.beginPath();g.moveTo(-5,1);
  g.quadraticCurveTo(-12,-6,-9,-13);
  g.lineTo(-5,-9);g.quadraticCurveTo(-7,-22,3+d,-34);
  g.bezierCurveTo(-1,-24,5,-20,4,-8);
  g.lineTo(9,-14);g.lineTo(5,1);g.fillStyle=smGold;g.fill();
  gyPoly(g,'#fffdda',[-4,1,w,-15,2,-6,5,-8,3,1]);
  gyPoly(g,smGold,[d,-48,d-4,-51,d-1,-56,d-1,-53]);
}
kind('sm_quake', { L: 1, ink: true, draw: smBlast2 });
kind('sm_fire', { L: 1, ink: true, draw: smBlast2 });
// 8.9.32 다듬기 (붓은 K.G): 겨눈 자리에 보랏빛 웅덩이가 번지고, 목소리가 감기는 동안 빛가루가 한 점으로 빨려 든다. 터질 때마다 고리와 빛기둥, 달아오른 금이 천천히 식는다
kind('sm_aura', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 보랏빛으로 물든 소용돌이 무늬. 터진 뒤에는 금과 낮은 불이 남는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, last = p.at.length ? t - p.at[p.at.length - 1] : -1, hot = last < 0 ? 0.8 : 1 - u01((last - 0.9) / 2.6), end = u01((p.dur - t) / 0.9), R = 52, i, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : out(u01(t / 0.35)), fire = p.big && last >= 0, c1 = fire ? '#ff5a14' : SMV[1], c2 = fire ? '#ffd080' : SMV[2]; y += 5; g.globalAlpha *= Math.min(1, t * 9) * end; B.blot(g, x, y, R * k, tm * 0.5, 9, ['#0c0618', '#120a22'], 0.8 * (0.35 + 0.65 * hot), 0.09); G.glow(g, x, y, R * 1.2, c1, 0.3 * hot, 0.5);
  for (i = 0; i < 6; i++) B.rib(g, B.tr(function (u) { var an = i / 6 * TAU - tm * (last < 0 ? 2.2 : 0.4) + u * 2.6, r = R * k * (1 - 0.86 * u); return [x + cos(an) * r, y + sin(an) * r * 0.48]; }, 0, 1, 14), function (z) { return 2.1 * sin(PI * z); }, [c1, c1, c2], 0.75 * hot, 1); if (last >= 0) B.crk(g, x, y, 82, fire ? 151 : 153, 0.9 * (0.4 + 0.6 * hot), hot, c1, c2, { n: 9, r0: out(u01(last / 0.14)) });
} });
both('saruman',function(big){
  return { motion: big ? '목소리로 모은 자리에 불길 터뜨리기' : '보랏빛 목소리로 적을 끌어모으기',
    cast:function(c){
      open(c,'#a87ad8',last('saruman',big)+0.6,'chant');
      // 가장자리에서 잘린 마름모는 온전한 쪽 끝에서 두 칸 들어간 곳이 중심이다.
      function aim(j,v){
        var T=c.tiles,lo=Infinity,hi=-Infinity;
        if(T.length<6||T.length===13)return v;
        for(var i=0;i<T.length;i++){lo=Math.min(lo,T[i][j]);hi=Math.max(hi,T[i][j]);}
        return lo?lo+2:hi-2;
      }
      c.smx=aim(0,c.cx);c.smy=aim(1,c.cy);
      c.sm=c.fx('sm_voice',{x:c.smx,y:c.smy,sx:c.ux*16+8,sy:c.uy*16-5,big:big,span:c.S.beats[0],dur:c.S.beats[0]+0.21});
      c.smA=c.fx('sm_aura',{x:c.smx,y:c.smy,big:big,at:[],dur:last('saruman',big)+4.4});c.dim(last('saruman',big)+1.6);K.G.buzz(c,14);
    },
    beat:function(c,i,L){
      if(!i){
        c.smp=c.fx('sm_pull',{x:c.smx,y:c.smy,big:big,dur:c.S.beats[1]-c.S.beats[0]+0.05});
        if(c.smA){c.smA.pat=c.smA.t;c.smA.pd=c.S.beats[1]-c.S.beats[0];}
        c.sfx('wind').shake(0.1);K.G.buzz(c,[10,60,10,60,10]);return;
      }
      var pts=[];
      c.hits(function(tx,ty){pts.push([tx,ty]);},13);
      c.sm=c.fx(big?'sm_fire':'sm_quake',{x:c.smx,y:c.smy,big:big,fin:L,pts:pts,dur:L?0.9:0.62});
      if(c.smA)c.smA.at.push(c.smA.t);
      c.sfx(big?'fire':'magic').boom(big?'fireRoar':'quakeHit').shake(L?(big?0.45:0.34):0.22).stop(L?0.07:0.04).light(c.smx,c.smy,44,big?'#ffd080':'#f0e8ff',0.8,0.5);K.G.buzz(c,L?[80,40,150]:40);
      if(L){c.flash(big?'#ffd080':'#f0e8ff',0.08).wash(big?'#ff6a20':'#a87ad8',0.07,0.7);[0.22,0.44].forEach(function(d,j){c.at(d,function(c2){c2.shake(0.2-0.07*j);});});}
    },
    cancel:function(c){if(c.sm)c.sm.t=c.sm.dur;if(c.smp)c.smp.t=c.smp.dur;if(c.smA)c.smA.t=c.smA.dur;}
  };
});

// ── 관우: 금빛 초승달 날에서 청룡이 풀려나고, 네 굽이 뒤에 칼이 따라 내리꽂힌다 ──
var gyInk = '#052438', gyFoam = '#eaffef', gyGold = '#ffcf63', gyJade = '#4fffc8', gyFace;
function gyPoly(g, col, pts) {
  g.fillStyle = col; g.beginPath(); g.moveTo(pts[0], pts[1]);
  for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i+1]);
  g.closePath(); g.fill();
}
function gyAim(g, x, y, a) {
  g.translate(x, y); g.rotate(a); if (cos(a) < -0.01) g.scale(1, -1);
}
// 뿔, 갈기와 송곳니는 한 번만 찍고, 수염과 아랫턱은 박자에 따라 움직인다.
function gyHead() {
  var P = { k:gyInk, b:'#096077', t:'#00ad96', j:gyJade, w:gyFoam, o:'#d57928', g:gyGold, r:'#c73927' };
  var rows = [
    '  gg    gg',
    '   wgg  ogg     kk',
    '    owggggggg  kjk',
    '       ooowgggkjtk  kk',
    ' jj       kkogjjtkkkjk',
    '  jtjjjjkkbtjjtjwwjjtk',
    '   ktbttbttjtjgggwwjjtkk',
    'jjjjjjjjtjjjwwwwgggttjjtkk   kk',
    '  ktttbttjjtkkkrrwwktjjjtkkkjjjk',
    '    kbttjjtbbkkgggkkbtjjwjjwkbtk',
    '  kjjjjtjtjtttkkkkbtjjtjtjjjtttk',
    'kjjttbbtjtjgggtttjtttggwwwwwwgk',
    '   kbttjjtkgwwwwwwwwwwgkkwkkwk',
    '  ktjjttbkkkwwkkwwkwkkkrkwkkwk',
    ' kkjjtbbkoorrwkrwkkkrkkkkwkkk',
    ' kjttbbkkoorrrrrkkkkk',
    'kjtkktbkkoorkkkk',
    'jk  kbkkookk'
  ];
  var c = document.createElement('canvas'); c.width = 33; c.height = rows.length;
  var g = c.getContext('2d');
  rows.forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (P[row[i]]) { g.fillStyle = P[row[i]]; g.fillRect(i, j, 1, 1); } });
  return c;
}
kind('gwu_dragon', { L: 1, ink:true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t - p.tick, u = u01(t / p.span), b = p.big, lite = V.lite || V.fxK < 1;
  var q = p.i + (p.fin ? 0 : u*u*(3-2*u)), k = b ? q : q*3;
  var head = Math.min(16, p.len) + (p.len-16)*(b ? q/4 : q), a = p.fin ? 1-u*u : 1;
  var s = (b ? 1 : 0.86) * (0.65 + 0.35*out(p.t/0.18)), amp = V.calmN ? 3 : b ? 8 : 6;
  var i, d, h, w, top = [], low = [], fin = [], scale = [];
  gyAim(g, x, y, p.a);
  if (p.fin && b) a *= 1-0.5*out(t/0.18);
  if (p.fin) head += (V.calmN ? 6 : 22)*u*u;
  // 용의 등마루가 각 칸을 지날 때마다 마루와 골을 뒤집는다.
  for (i = 0; i <= 36; i++) {
    d = head - 7*s - i*3; if (d < 2) break;
    w = (b ? 5.5 : 4.6)*Math.min(1,(d-1)/23)*(1-i/50);
    h = 3 + amp*sin(PI*(d/18-k)) * Math.min(1, i/3);
    top.push(d,h-w); low.push([d,h+w]); fin.push(d,h-w*0.45);
    if (i%2 && !lite) scale.push([d,h,w]);
  }
  if (!lite && !V.calmN) { for (i = 0; i < low.length; i += 4) GYB.glow(g, low[i][0], low[i][1] - 3, 11, gyJade, a * 0.22); GYB.glow(g, head, 1, 24, gyJade, a * 0.4); GYB.glow(g, head + 8, 2, 9, gyFoam, a * 0.5 * (p.fin ? 1 : Math.abs(sin(k * PI)))); }
  g.globalAlpha = a*0.91;
  if (low.length > 1) {
    for (i = low.length-1; i >= 0; i--) { top.push(low[i][0], low[i][1]); fin.push(low[i][0],low[i][1]-1); }
    gyPoly(g,'#048178',top); g.lineJoin='round'; g.strokeStyle=gyInk; g.lineWidth=1.6; g.stroke();
    gyPoly(g,'#0b535e',fin);
    for (i=0; i<scale.length; i++) {
      d=scale[i][0]; h=scale[i][1]; w=scale[i][2];
      gyPoly(g,gyJade,[d+2,h-w/2,d-4,h-w-2,d-2,h-w/2,d-3,h+1]);
      gyPoly(g,gyGold,[d+2,h+w-2,d,h+w,d-2,h+w-2,d,h+w-1]);
    }
  }
  g.globalAlpha = a;
  g.translate(head, 1 + (V.calmN ? 0 : 4*sin(k*PI))); g.scale(s,s);
  g.rotate((p.fin ? 0.15 : -0.23*sin(k*PI)));
  g.translate(-29,-12);
  g.save(); g.translate(0,V.calmN ? 0 : 1.6*sin(PI*u)-0.7);
  gyPoly(g,gyInk,[7,13,19,16,30,15,26,20,14,22,8,19,4,22]);
  gyPoly(g,gyGold,[9,15,18,17,28,16,25,19,13,20]);
  gyPoly(g,gyFoam,[19,18,21,14,22,18,25,14,25,18]);
  g.restore();
  if (!gyFace) gyFace = gyHead();
  g.imageSmoothingEnabled=false; g.drawImage(gyFace,0,0);
  if (!lite) {
    h = V.calmN ? 0 : 3*sin(k*PI);
    gyPoly(g,gyGold,[27,10,33,10,35,14,29,21,16,23+h,6,28+h,15,22+h,28,20,34,14,32,11]);
  }
} });
kind('gy_blade', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var wind = u01(p.t/p.raise), t = p.hit == null ? 0 : p.t-p.hit, u = u01(t/0.32), end = p.chop;
  var q = p.hit == null ? Math.min(0.9,u01((wind-0.63)/0.37)) : 1, a = -1.1 - 0.92*out(wind*1.5) + 1.98*q*q + 0.45*out(u*2);
  var s = (end ? 1.12+(Math.max(1.12,p.len/36)-1.12)*q*q : 0.92)*(0.68+0.32*out(wind*2)), alpha = Math.min(1,wind*5,1-u*u);
  gyAim(g, x, y - 3, p.a); g.scale(s,s);
  if (a > -2+1.8*u) {
    g.globalAlpha = alpha*(V.calmN ? 0.2 : end ? 0.42 : 0.58);
    g.fillStyle = end ? gyGold : gyJade; g.beginPath();
    g.arc(0,0,36,-2+1.8*u,a); g.arc(0,0,26,a,-2+1.8*u,true); g.fill();
    g.strokeStyle=gyFoam; g.lineWidth=1.2; g.beginPath(); g.arc(0,0,37,-2+1.8*u,a); g.stroke();
  }
  if (end && t>0 && u<0.7 && !V.calmN && !V.lite && !(V.fxK < 1)) {
    g.globalAlpha = 1-u/0.7;
    gyPoly(g,gyGold,[2,3,30,0,42,2,31,4,39,7,23,4]);
    gyPoly(g,gyFoam,[5,3,31,1,40,2,29,3]);
    gyPoly(g,gyGold,[33,3,32,-5,35,0,41,-4,37,3,42,11,35,6,32,11]);
    gyPoly(g,gyFoam,[31,3,34,2,35,-3,36,2,40,3,36,4,35,8,34,4]);
  }
  g.rotate(a); g.globalAlpha=alpha;
  g.fillStyle=gyInk; g.fillRect(-10,-1.5,30,3);
  g.fillStyle='#c84021'; g.fillRect(-9,-0.7,27,1.4);
  g.fillStyle=gyGold; g.fillRect(-10,-1.5,3,3); g.fillRect(9,-1.5,2,3);
  gyPoly(g,'#ec472a',[13,0,7,6,-1,8,5,5,2,5,9,2]);
  gyPoly(g,gyInk,[13,-2,18,-3,16,-6,23,-4,30,-4,37,-9,35,-1,32,4,27,7,22,7,15,3,12,3]);
  gyPoly(g,gyFoam,[16,-1,21,-2,29,-2,36,-7,34,-1,31,3,26,6,22,6,16,3]);
  gyPoly(g,'#177476',[15,-1,18,-2,18,-4,24,-3,30,-3,34,-5,29,1,25,3,21,3,15,1]);
  gyPoly(g,gyJade,[17,0,26,0,32,-3,28,1,24,2]);
  gyPoly(g,gyGold,[11,0,14,-4,19,0,14,4]);
  g.fillStyle=gyInk; g.fillRect(13,-1,2,2);
  if (!V.calmN) {
    if (end && p.hit == null) { GYB.orb(g,33,-3,1.5+4.5*wind,gyGold,alpha*wind); GYB.lines(g,33,-3,8+16*(1-wind),16+26*(1-wind),7,3,gyGold,alpha*wind*0.7); }      // 내리치기 앞의 숨 고르기
    else if (p.hit != null && t < 0.2) GYB.flare(g,34,-4,16,gyFoam,alpha*(1-t/0.2),0.6);
    else if (p.hit == null && wind > 0.45 && wind < 0.8) GYB.flare(g,34,-4,10,gyFoam,alpha*(1-Math.abs(wind-0.62)/0.18),0.4);
  }
} });
// ── 8.9.29 뒤 다듬기: 바람길이 먼저 열리고 (gy_wind), 각성은 줄 위에 다섯 관문이 서서 (gy_gates) 용이 꺾일 때마다 하나씩 부서진다.
//   박자마다 맞은 자리에 칼바람 (gy_hit), 끝 박자에는 줄을 따라 달리는 큰 칼빛과 땅의 칼자국, 오래 남는 흙먼지와 잎 (gy_chop). 붓은 sk2_gfx.js 의 K.G
var GYB = K.G;
// 숫자 한 자 (一 二 三 四 五): 굵은 획으로 직접 긋는다 (글꼴에 기대지 않는다)
function gyNum(g, n, col) {
  g.fillStyle = col; function R(x, y, w, h) { g.fillRect(x, y, w, h); }
  if (n === 0) R(-4, -0.8, 8, 1.8);
  else if (n === 1) { R(-3, -2.6, 6, 1.5); R(-4.2, 1.2, 8.4, 1.7); }
  else if (n === 2) { R(-3.4, -3.4, 6.8, 1.4); R(-2.6, -0.6, 5.2, 1.3); R(-4.4, 2.2, 8.8, 1.6); }
  else if (n === 3) { R(-4.2, -3.4, 8.4, 1.3); R(-4.2, 2.4, 8.4, 1.3); R(-4.2, -3.4, 1.3, 7); R(2.9, -3.4, 1.3, 7); R(-1.6, -2.2, 1.1, 3); R(0.6, -2.2, 1.1, 2.4); R(0.6, 0, 2.4, 1); }
  else { R(-3.6, -3.6, 7.2, 1.3); R(-0.9, -3.6, 1.3, 7); R(-3, -0.8, 5.6, 1.2); R(1.6, -0.8, 1.2, 3.4); R(-4.4, 2.5, 8.8, 1.5); }
}
// 바람길: 줄을 따라 어두운 옥빛 그늘이 깔리고 바람 줄기가 앞으로 흐른다. 끝 박자 뒤에는 칼자국이 남아 천천히 식는다
kind('gy_wind', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t, calm = V.calmN, low = calm || V.lite || V.fxK < 1, grow = calm ? 1 : out(t / 0.3), a = Math.min(1, t / 0.12) * u01((p.dur - t) / 0.8), n = Math.ceil(p.len / 11), i, q, d, lat, w, st = p.scar == null ? -1 : t - p.scar;
  if (!(a > 0)) return;
  g.save(); gyAim(g, x, y + 3, p.a);
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow) break; GYB.soft(g, 8 + q * p.len, 0, 22, '#04261f', a * (st < 0 ? 0.6 : 0.6 * (1 - u01(st / 1.6))), 0.62); }
  g.lineCap = 'round';
  if (st < 0.5) for (i = 0; i < (low ? 7 : 15); i++) {      // 흐르는 바람 줄기
    q = (hs(i, 3) + (calm ? 0 : t * (0.9 + 0.7 * hs(i, 4)))) % 1; if (q > grow) continue; d = 4 + q * (p.len + 6); lat = (hs(i, 5) - 0.5) * 24; w = 7 + 9 * hs(i, 6);
    g.globalAlpha = a * Math.sin(PI * q) * (0.45 + 0.4 * hs(i, 7)) * (st < 0 ? 1 : 1 - st / 0.5);
    g.strokeStyle = i % 3 ? '#4fffc8' : '#eaffef'; g.lineWidth = i % 3 ? 1.5 : 0.9; g.beginPath(); g.moveTo(d - w, lat); g.quadraticCurveTo(d - w * 0.4, lat - 2.2, d, lat + 0.6); g.stroke();
  }
  if (st >= 0) {      // 땅에 남은 칼자국: 검게 패이고 틈에서 빛이 샌다
    q = calm ? 1 : out(st / 0.14); w = 1 - u01((st - 0.5) / 1.7);
    g.globalAlpha = a * 0.9; g.strokeStyle = '#03161c'; g.lineWidth = 3.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(6, 0);
    for (i = 1; i <= 12; i++) { if (i / 12 > q) break; g.lineTo(6 + i / 12 * (p.len + 6), (hs(i, 9) - 0.5) * (i % 2 ? 5 : 2.4)); } g.stroke();
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * w * 0.9; g.strokeStyle = p.gold ? '#ffcf63' : '#4fffc8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(6, 0);
    for (i = 1; i <= 12; i++) { if (i / 12 > q) break; g.lineTo(6 + i / 12 * (p.len + 6), (hs(i, 9) - 0.5) * (i % 2 ? 5 : 2.4)); } g.stroke();
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i <= 4; i++) GYB.glow(g, 10 + i / 4 * p.len, 0, 13, p.gold ? '#ffcf63' : '#4fffc8', a * w * 0.38, 0.5);
  }
  g.restore();
} });
// 다섯 관문: 줄을 가로지른 두 기둥과 들보, 숫자 현판. 용이 꺾일 때마다 하나씩 부서져 양쪽으로 날아간다
kind('gy_gates', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t, calm = V.calmN, low = calm || V.lite || V.fxK < 1, ca = cos(p.a), sa = sin(p.a), nx = -sa, ny = ca * 0.8, j, s, q, cx, cy, bx, by, up, bt, a, off, tilt;
  for (j = 0; j < 5; j++) {
    up = calm ? 1 : GYB.back(u01((t - 0.05 - j * 0.045) / 0.2)); if (up <= 0) continue;
    bt = p.brk[j] == null ? -1 : t - p.brk[j]; if (bt > 0.7) continue; q = bt < 0 ? 0 : out(bt / 0.7); a = bt < 0 ? Math.min(1, (p.dur - t) / 0.3) : 1 - q * q;
    cx = x + ca * (j + 0.5) * p.step; cy = y + 4 + sa * (j + 0.5) * p.step;
    if (bt >= 0 && bt < 0.5 && !calm) { GYB.hit(g, cx, cy - 8, j === 4 ? 24 : 17, bt / 0.5, j === 4 ? '#ffcf63' : '#4fffc8', j + 3); if (!low) GYB.debris(g, cx, cy, bt / 0.5, j * 7 + 2, '#8a5a34', { n: 6, r: 24, h: 20, s: 2.6, dark: '#2a1810' }); }
    for (s = -1; s <= 1; s += 2) {
      off = 15 + q * 20; tilt = s * q * 1.1; bx = cx + nx * s * off + ca * q * 12; by = cy + ny * s * off + sa * q * 12 - 14 * Math.sin(PI * q);
      GYB.shadow(g, bx, cy + ny * s * off, 5, 0.3 * a);
      g.save(); g.translate(Math.round(bx), Math.round(by)); g.rotate(tilt); g.scale(1, up * 0.8); g.globalAlpha = a;
      g.fillStyle = '#1c0f0c'; g.fillRect(-3, -19, 6, 20); g.fillStyle = '#7a2a1e'; g.fillRect(-2, -18, 4, 18); g.fillStyle = '#c04a2c'; g.fillRect(-2, -18, 1.4, 18);      // 붉은 기둥
      g.fillStyle = '#1c0f0c'; g.fillRect(-5, -22, 10, 4); g.fillStyle = '#2f6f62'; g.fillRect(-4, -21, 8, 2); g.fillStyle = '#ffcf63'; g.fillRect(-4, -21, 8, 0.8);            // 기와 머리
      g.restore();
    }
    if (bt < 0) {      // 들보와 현판 (부서지기 전)
      g.globalAlpha = a * up; g.lineCap = 'butt';
      g.strokeStyle = '#1c0f0c'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - nx * 16, cy - ny * 16 - 13 * up); g.lineTo(cx + nx * 16, cy + ny * 16 - 13 * up); g.stroke();
      g.strokeStyle = '#2f6f62'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - nx * 15, cy - ny * 15 - 13 * up); g.lineTo(cx + nx * 15, cy + ny * 15 - 13 * up); g.stroke();
      g.strokeStyle = '#6fd8b4'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(cx - nx * 15, cy - ny * 15 - 14.2 * up); g.lineTo(cx + nx * 15, cy + ny * 15 - 14.2 * up); g.stroke();
      g.save(); g.translate(Math.round(cx), Math.round(cy - 13 * up)); g.fillStyle = '#1c0f0c'; g.fillRect(-7, -6, 14, 12); g.fillStyle = '#0b3a34'; g.fillRect(-6, -5, 12, 10); gyNum(g, j, '#ffcf63'); g.restore();
    } else if (!calm) {   // 부서진 현판: 숫자가 금빛으로 커지며 떠오른다
      g.save(); g.translate(cx, cy - 13 - 16 * q); g.scale(1 + 1.4 * q, 1 + 1.4 * q); g.globalAlpha = a; GYB.glow(g, 0, 0, 9, '#ffcf63', 0.6); gyNum(g, j, '#fff3c0'); g.restore();
    }
  }
  g.globalAlpha = 1;
} });
// 박자의 칼바람: 맞은 적마다 엇갈리는 초승달 바람과 불티
kind('gy_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var low = V.calmN || V.lite || V.fxK < 1, col = p.fin && p.gold ? '#ffcf63' : '#4fffc8';
  (p.pts || []).forEach(function (b, k) {
    var d = u01(f * 1.1 - k * 0.04); if (d <= 0 || d >= 1) return;
    GYB.slash(g, b[0], b[1] - 5, p.a + ((k + p.n) % 2 ? 1.2 : -1.2), p.fin ? 19 : 13, d, col, { arc: 2.5, w: 0.34, dir: (k + p.n) % 2 ? 1 : -1, sq: 0.8 });
    if (!low) GYB.sparks(g, b[0], b[1] - 5, d, k * 3 + p.n, '#eaffef', { n: p.fin ? 7 : 4, r: p.fin ? 26 : 17, up: 0.5 });
    if (p.fin && !V.calmN) GYB.hit(g, b[0], b[1] - 4, 18, d, col, k + 5);
  });
} });
// 끝 박자: 줄을 따라 달려 나가는 큰 칼빛, 양쪽으로 이는 흙먼지, 흩날리는 잎. 흙먼지와 잎은 천천히 사라진다
kind('gy_chop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t, calm = V.calmN, low = calm || V.lite || V.fxK < 1, ca = cos(p.a), sa = sin(p.a), col = p.gold ? '#ffcf63' : '#4fffc8', i, s, q, d, a;
  if (t < 0.42 && !calm) {
    q = out(t / 0.3); a = 1 - u01((t - 0.18) / 0.24); d = 10 + q * p.len;
    GYB.slash(g, x + ca * (d - 26), y + 2 + sa * (d - 26), p.a, 30 + 8 * q, Math.min(0.5, t / 0.42), col, { arc: p.gold ? 2.3 : 1.9, w: p.gold ? 0.5 : 0.4, stay: 0.5, sq: 0.9 });
    for (i = 0; i <= 5; i++) GYB.glow(g, x + ca * d * i / 5, y + 2 + sa * d * i / 5, p.gold ? 24 : 18, i % 2 ? '#ffffff' : col, a * 0.5, 0.7);
    if (p.gold) GYB.lines(g, x + ca * d, y + sa * d, 10, 44 * q, 12, 4, '#fff3c0', a * 0.9, 0.8);
  }
  if (t < 0.7 && !calm) { a = 1 - u01((t - 0.2) / 0.5); q = out(t / 0.2); for (i = 0; i <= (low ? 5 : 10); i++) { d = i / (low ? 5 : 10) * (p.len + 8); GYB.glow(g, x + ca * d, y - 4 + sa * d - (p.gold ? 16 : 10) * q, 7, col, a * 0.55, (p.gold ? 3.4 : 2.4) * q + 0.3); GYB.glow(g, x + ca * d, y - 2 + sa * d - 8 * q, 3, '#ffffff', a * 0.7, 2.6 * q + 0.3); } }      // 줄을 따라 솟는 칼빛
  d = u01((t - 0.06) / (p.dur - 0.06));
  if (d > 0 && !calm) for (i = 0; i < (low ? 3 : 5); i++) for (s = -1; s <= 1; s += 2) {
    q = (i + 0.5) / (low ? 3 : 5);
    GYB.puff(g, x + ca * q * p.len - sa * s * 11, y + 6 + sa * q * p.len + ca * s * 9, d, i * 5 + s + 3, p.gold ? '#cdb893' : '#bfe6d4', 0.85, { n: 3, r: 15, s: p.gold ? 10 : 8, rise: 14 });
  }
  if (!low && d > 0 && d < 0.85) GYB.drift(g, x + ca * p.len * 0.5, y + 10 + sa * p.len * 0.5, p.len + 50, 64, t * 0.9 + 2, 7, ['#3ab878', '#8fe8b8', '#eaffef', '#ffcf63'], 24, Math.min(1, (1 - d / 0.85) * 1.6), { s: 3, fall: 0.5, sway: 7 });
} });
both('guanyu', function (big) { var Bt = S('guanyu', big).beats;
  function blade(c,end) {
    var r = end ? Bt[4]-Bt[3] : Bt[0];
    c.gyB = c.fx('gy_blade',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16,chop:end,raise:r,dur:r+0.36});
  }
  return { motion: big ? '바람 용이 네 번 꺾이고 큰 칼로' : '칼끝에서 바람 용을 풀어 보내기',
    cast: function (c) { open(c, '#3ab878', Bt[Bt.length - 1] - 0.35, 'wind'); blade(c,false);
      var len = c.tiles.length * 16;
      c.gyW = c.fx('gy_wind',{x:c.ux,y:c.uy,a:c.ang,len:len,gold:big,dur:Bt[Bt.length-1]+2.5});
      c.gyAll = [c.gyW, c.fx('sk2_say',{x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:big?'지나가겠다.':'물러서라!',s:c.dx<-0.01?-1:1,c:[gyInk,gyFoam,'#0b535e'],dur:0.8})];
      if (big) { c.gyG = c.fx('gy_gates',{x:c.ux,y:c.uy,a:c.ang,step:16,brk:[],dur:Bt[Bt.length-1]+0.75}); c.gyAll.push(c.gyG); }
      GYB.buzz(c,14); },
    beat: function (c, i, L) {
      if (!i) c.gyD = c.fx('gwu_dragon',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16,big:big,dur:Bt[Bt.length-1]-Bt[0]+0.52});
      var p = c.gyD;
      if (p) { p.tick=p.t; p.i=i; p.fin=L; p.span=L ? 0.4 : Bt[i+1]-Bt[i]; }
      if (big && i===3) blade(c,true);
      if (c.gyB && (!i || big && L)) c.gyB.hit=c.gyB.t;
      var pts = [], len = c.tiles.length * 16;
      if (L && big) { var gT = DS.sk2w.b.tail(c, 6) / 16; (c.gyAll = c.gyAll || []).push(c.fx('p3_gy_gate', { x: c.ux + c.dx * (c.dy * c.dy > 0.5 ? 0 : gT), y: c.uy + (c.dy * c.dy > 0.5 ? c.dy * gT + (c.dy > 0 ? 1.2 : 2.4) : 1.4), dur: 3.9 })); c.at(0.32, function (c2) { c2.boom('quakeHit').shake(0.3); }); }
      if (L && !big) { (c.gyAll = c.gyAll || []).push(c.fx('p3_gy_drake', { x: c.ux, y: c.uy, a: c.ang, len: len, dur: 3.5 })); c.at(0.2, function (c2) { c2.sfx('slam').shake(0.24); GYB.buzz(c2, 40); }); }
      if (L) { (c.gyAll = c.gyAll || []).push(c.fx('gy_chop',{x:c.ux,y:c.uy,a:c.ang,len:len,gold:big,dur:2.3})); if (c.gyW) c.gyW.scar = c.gyW.t; }      // 끝내기의 큰 조각을 먼저
      if (c.gyG) { c.gyG.brk[i] = c.gyG.t; if (L) for (var j = 0; j < 5; j++) if (c.gyG.brk[j] == null) c.gyG.brk[j] = c.gyG.t; }
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#3ab878', '#d8ffe8'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8);
      (c.gyAll = c.gyAll || []).push(c.fx('gy_hit',{x:c.ux,y:c.uy,a:c.ang,pts:pts,n:i,fin:L,gold:big,dur:L?0.55:0.4}));
      c.sfx(L ? 'slam' : 'wind').sfx('slash').shake(L ? (big ? 0.45 : 0.34) : 0.13).stop(L ? 0.08 : 0.02); GYB.buzz(c, L ? [80,40,150] : 22);
      if (L) c.boom('quakeHit').flash(big ? '#fff3c0' : gyFoam, big ? 0.1 : 0.07); },
    cancel:function(c) { if(c.gyD)c.gyD.t=c.gyD.dur; if(c.gyB)c.gyB.t=c.gyB.dur; (c.gyAll||[]).forEach(function(o){ if(o)o.t=o.dur; }); } };
});

K.luSteed = luSteed;      // 곽재우 (sk2_5a) 도 이 말을 탄다
function luSteed(g, run, time, Q) {      // 목을 뻗고 내닫는 큰 말 (기본은 적토마, Q 로 빛깔을 바꾸면 조운의 흰 말). 근육의 밝은 결, 가는 다리와 굽, 금빛 굴레. 갈기와 꼬리는 불이다
  var B = K.B5, W = Q || { c: ['#240610', '#7a1614', '#c8352a'], far: '#4e0e10', b: '#9a1e18', d: '#5c0f12', h: '#d8442e', f: ['#f22037', '#ff7a1c', '#ffe08a'], e: '#fff6d6', r: '#ffc44d' }, C = W.c, sw = sin(run) * 5, i; g.lineJoin = 'round';
  function leg(P, far) { B.rib(g, P, function (z) { return 4.6 - 3.2 * Math.min(1, z * 1.5) + (z > 0.88 ? 1.2 : 0); }, far ? [C[0], W.far, null] : C, 1); var e = P[P.length - 1]; g.fillStyle = '#1a0a0c'; g.beginPath(); g.ellipse(e[0], e[1], 2.6, 1.9, 0.5, 0, TAU); g.fill(); }
  leg([[13, -4], [22, 3 - sw * 0.5], [33, 6 - sw], [42, 9 - sw]], 1); leg([[-16, -2], [-26, 6 + sw * 0.5], [-35, 5 + sw], [-45, 10 + sw]], 1);
  g.beginPath(); g.moveTo(-26, -3); g.bezierCurveTo(-27, -14, -18, -18, -8, -16); g.bezierCurveTo(0, -14.5, 5, -16, 9, -18); g.bezierCurveTo(16, -24, 19, -31, 25, -37); g.lineTo(25.5, -43); g.lineTo(29.5, -38); g.bezierCurveTo(34, -36.5, 39, -30, 45, -25.5); g.bezierCurveTo(47.5, -22.5, 45, -19, 41.5, -19.5); g.lineTo(39, -20.5); g.bezierCurveTo(35, -22, 31, -23, 29, -22); g.bezierCurveTo(26, -15, 26, -8, 21, 0); g.bezierCurveTo(14, 5, 4, 2, -4, 1.5); g.bezierCurveTo(-11, 1, -15, 5, -21, 4); g.bezierCurveTo(-26, 3, -26, 0, -26, -3); g.closePath(); g.strokeStyle = C[0]; g.lineWidth = 2.4; g.stroke(); g.fillStyle = W.b; g.fill(); g.save(); g.clip();
  g.fillStyle = W.d; g.beginPath(); g.moveTo(-28, 0); g.quadraticCurveTo(-8, -8, 6, -5); g.quadraticCurveTo(18, -3, 24, -14); g.lineTo(32, -24); g.lineTo(46, -19); g.lineTo(40, 10); g.lineTo(-28, 10); g.fill(); g.fillStyle = W.h; g.beginPath(); g.ellipse(-17, -11, 8, 4.4, -0.3, 0, TAU); g.fill(); g.beginPath(); g.ellipse(13, -12, 6.4, 3.6, -0.9, 0, TAU); g.fill(); g.beginPath(); g.moveTo(12, -19); g.quadraticCurveTo(20, -29, 27, -36); g.lineTo(28, -33); g.quadraticCurveTo(22, -24, 16, -17); g.fill(); g.beginPath(); g.moveTo(30, -36); g.lineTo(44, -25); g.lineTo(42, -24); g.lineTo(31, -32); g.fill(); g.restore();
  leg([[17, -5], [29, -2 + sw * 0.6], [40, -7 + sw], [49, -3 + sw]]); leg([[-19, -3], [-31, 1 - sw * 0.6], [-40, -4 - sw], [-50, 0 - sw]]);
  g.fillStyle = W.e; g.beginPath(); g.moveTo(32.5, -32.5); g.lineTo(36, -31); g.lineTo(33, -30.5); g.fill(); g.fillStyle = C[0]; g.beginPath(); g.ellipse(43.6, -22.6, 1, 0.7, 0.5, 0, TAU); g.fill(); g.strokeStyle = W.r; g.lineWidth = 1.3; g.beginPath(); g.moveTo(39.6, -30); g.lineTo(37.5, -21.5); g.moveTo(31, -37); g.lineTo(29.5, -23); g.moveTo(38, -23); g.quadraticCurveTo(20, -14, 2, -16); g.stroke();
  for (i = 0; i < 7; i++) { var q = i / 6; B.rib(g, B.tr(function (u) { return [26 - 17 * q - 22 * u, -39 + 19 * q - 7 * u + 3 * sin(u * 7 - time * 20 + i)]; }, 0, 1, 7), function (z) { return 4.4 * (1 - z) + 0.3; }, W.f, 0.95, W.solid ? 0 : 1); }
  for (i = 0; i < 5; i++) B.rib(g, B.tr(function (u) { return [-25 - 34 * u, -12 + (i - 2) * 5 * u + 4 * sin(u * 6 - time * 18 + i)]; }, 0, 1, 8), function (z) { return 5 * Math.pow(sin(PI * (0.15 + 0.85 * z)), 0.8); }, W.f, 0.95, W.solid ? 0 : 1); }
// ── 조운: 흰 말 무늬가 창술에서 풀려나고 되짚는 길마다 창끝에 다시 모인다 ──
var zyBlue='#2879ed', zyIce='#81edff', zyInk='#10234e', zyGold='#ffbe45';
// 창날 가운데의 하얀 능선과 붉은 술이 방향을 짚어 준다.
function zySpear(g,big,wind) {
  g.fillStyle=zyInk; g.fillRect(-23,-2,39,4);
  g.fillStyle=zyBlue; g.fillRect(-22,-1,37,2);
  g.fillStyle=zyGold; g.fillRect(-22,-1,4,2); g.fillRect(6,-2,2,4);
  var w=wind*9;
  gyPoly(g,'#9e153b',[12,-1,4,1,-6,5+w,-16,4+w,-10,8+w,-14,9+w,-4,10+w,6,6,13,2]);
  gyPoly(g,'#ff4654',[12,0,5,2,-5,6+w,-12,6+w,-6,8+w,-10,9+w,-4,9+w,6,5]);
  gyPoly(g,zyGold,[12,0,5,4,-3,6+w,5,2]);
  gyPoly(g,zyInk,[9,0,15,-6,20,-4,35,0,20,4,15,6]);
  gyPoly(g,'#fff',[10,0,15,-5,21,-3,33,0,21,3,15,5]);
  gyPoly(g,big ? zyGold : zyIce,[12,0,16,-3,29,0,16,3]);
  gyPoly(g,zyBlue,[12,0,30,0,16,3]);
  g.fillStyle=zyGold; g.fillRect(10,-3,3,6);
}
// 돌진의 길이는 맞은 적 수와 무관하다. 첫 겨눔을 간직해야 돌아올 때도 같은 길을 탄다.
// 이어받은 바퀴: 흰 말이 창을 앞세우고 길을 꿰뚫는다 (은빛 갈기와 긴 창빛). 맞은 자리마다 창끝이 여러 갈래로 번쩍인다. 끝내기에는 창날 열두 자루가 배꽃처럼 둥글게 펼쳐졌다가 흰 꽃잎으로 흩어진다
var ZYC = { c: ['#1c2a44', '#a8bcd8', '#ffffff'], far: '#6a80a4', b: '#dfe9f7', d: '#94abcc', h: '#f8fbff', solid: 1, f: ['#2a4a8a', '#a9c8f4', '#ffffff'], e: '#2a4a8a', r: '#4a7ad8' };
function zyLance(g, L, k) {      // 은빛 긴 창 (0, 0 이 쥔 자리, 오른쪽이 끝): 푸른 자루, 푸른 술, 긴 마름모 날
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#101c34'; g.lineWidth = 4.6 * k; g.beginPath(); g.moveTo(-L * 0.5, 0); g.lineTo(L - 24 * k, 0); g.stroke(); g.strokeStyle = '#3a5aa0'; g.lineWidth = 2.8 * k; g.stroke(); g.strokeStyle = '#a8c8ff'; g.lineWidth = 0.9 * k; g.beginPath(); g.moveTo(-L * 0.5, -0.8 * k); g.lineTo(L - 24 * k, -0.8 * k); g.stroke();
  for (var i = -2; i <= 2; i++) { g.strokeStyle = i % 2 ? '#8ab8ff' : '#e8f2ff'; g.lineWidth = 1.6 * k; g.beginPath(); g.moveTo(L - 25 * k, 0); g.quadraticCurveTo(L - 32 * k, i * 3 * k, L - 38 * k, i * 4.6 * k + 3 * k); g.stroke(); }
  g.beginPath(); g.moveTo(L - 25 * k, -2.4 * k); g.lineTo(L - 17 * k, -5.4 * k); g.lineTo(L + 6 * k, 0); g.lineTo(L - 17 * k, 5.4 * k); g.lineTo(L - 25 * k, 2.4 * k); g.closePath(); g.strokeStyle = '#101c34'; g.lineWidth = 2 * k; g.stroke(); g.fillStyle = '#8ea8cc'; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(L - 24 * k, 0); g.lineTo(L - 17 * k, -4.4 * k); g.lineTo(L + 4 * k, 0); g.fill(); }
kind('zy_horse', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 흰 말과 창. 박자마다 길을 한 번 꿰뚫는다 (홀수 박자는 되돌아온다)
  var G = K.G, B = K.B5, calm = V.calmN, ready = p.tick == null, t = ready ? p.t : p.t - p.tick, D = 0.34, q = ready ? 0 : u01(t / D), R = p.len + 24, ca = cos(p.a), sa = sin(p.a), i, k = p.big ? 1.3 : 1.16; if (!G || !B) return;
  if (ready) { var r = calm ? 1 : out(u01(p.t / (p.span || 0.25))); g.save(); g.translate(x - ca * 6, y - 12); g.rotate(p.a); g.globalAlpha *= r; G.glow(g, 20, 0, 34, '#9cc8ff', 0.6); zyLance(g, 46 * r + 10, 1.15); G.flare(g, 50 * r + 8, 0, 20 * r, '#dcecff', 0.9, time * 3); g.restore(); return; }
  if (q >= 1 && t > D + 0.25) return; var bk = p.back, e = out(Math.min(1, q * 1.05)), d = bk ? R * (1 - e) - 6 : -14 + R * e, al = Math.min(1, q * 9) * (1 - u01((t - D * 0.72) / 0.22)), dir = bk ? -1 : 1, px = x + ca * d, py = y + sa * d, hd = bk ? p.a + PI : p.a, hc = cos(hd), flip = hc < -0.01 ? -1 : 1, th = Math.abs(hc) > 0.3 ? 1 : 0.5;
  if (!calm) { for (i = 0; i < 7; i += 2) { var of = (i - 3) * 7, l0 = bk ? R : 0, a2 = 1 - u01((t - 0.16) / 0.3); B.rib(g, B.tr(function (u) { var w = l0 + (d - l0) * (0.25 * u01(t / 0.4) + (1 - 0.25 * u01(t / 0.4)) * u); return [x + ca * w - sa * of, y - 14 + sa * w + ca * of * 0.8]; }, 0, 1, 6), function (z) { return (i === 3 ? 2.6 : 0.9 + 1.1 * hs(i, 3)) * z; }, ['#2a6ae0', '#5a9cff', '#dcecff'], a2 * 0.75, 1); } G.soft(g, px, py + 9, 32, '#0c1424', 0.5 * al, 0.4); }
  g.save(); g.globalAlpha *= al; g.translate(px, py - 2 - 4 * Math.abs(sin(t * 22))); g.rotate(flip > 0 ? hd * th : (hd - PI * (hd > 0 ? 1 : -1)) * th); g.scale(flip * k, k); G.glow(g, 0, -12, 40, '#4a8cff', 0.35); luSteed(g, t * 34, time, ZYC); g.save(); g.translate(16, -13); g.rotate(-0.05); zyLance(g, 58, 0.95); G.flare(g, 60, 0, 12, '#ffffff', 0.9, time * 6); g.restore(); g.restore();
  var P = p.pts || [], h = u01(t / 0.42); if (h < 1 && !calm) for (i = 0; i < P.length; i++) { var cx = P[i][0], cy = P[i][1] - 4; for (var j = -1; j <= 1; j++) { var an = hd + j * 0.5, ln = (34 - Math.abs(j) * 5) * out(u01(h * 3)); B.rib(g, [[cx - cos(an) * ln * 0.5, cy - sin(an) * ln * 0.5], [cx + cos(an) * ln * 0.3, cy + sin(an) * ln * 0.3], [cx + cos(an) * ln, cy + sin(an) * ln]], function (z) { return (j ? 1.5 : 2.6) * sin(PI * (0.05 + 0.9 * z)) * (1 - h); }, ['#2a6ae0', '#6aa8ff', '#ffffff'], 1 - h, 1); } }
} });
// 8.9.32 다듬기 (붓은 K.G): 달릴 길이 은빛으로 먼저 깔리고, 지날 때마다 흰 창빛이 길을 꿰뚫는다. 마지막에는 길 전체가 한 줄기 빛으로 터졌다가 은가루로 흩어진다
kind('zy_lane', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 길: 은빛으로 얼비치는 창 자국이 박자마다 한 줄씩 늘고, 흰 꽃잎이 내려앉아 남는다
  var G = K.G, B = K.B5, P = p.pts, n = P && P.length; if (!G || !B || !n || V.calmN) return; var t = p.t, i, q, x0 = P[0][0], y0 = P[0][1], x1 = P[n - 1][0], y1 = P[n - 1][1], dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, fin = p.fat != null ? t - p.fat : -1, hot = fin < 0 ? 1 : 1 - u01((fin - 0.8) / 2.8), end = u01((p.dur - t) / 0.9); x0 -= ux * 8; y0 -= uy * 8; L += 16; g.globalAlpha *= Math.min(1, t * 9) * end;
  for (i = 0; i < n; i++) G.soft(g, P[i][0], P[i][1] + 3, 16 * out(u01((t - i * 0.02) / 0.2)), '#0a1222', 0.55, 0.55);
  for (q = 0; q < p.at.length; q++) { var gr = u01((t - p.at[q]) / 0.2), of = [-4, 5, 0][q % 3], bk = q % 2; if (gr <= 0) continue; var W = B.tr(function (u) { var d = bk ? L * (1 - u) : L * u, w = of + (hs(Math.round(u * 20), q + 5) - 0.5) * 2.4; return [x0 + ux * d - uy * w, y0 + 5 + uy * d + ux * w * 0.7]; }, 0, gr, 20), wf = function (z) { return 2.6 * Math.pow(sin(PI * (0.02 + 0.96 * z)), 0.5); }; B.rib(g, W, function (z) { return wf(z) + 1.6; }, ['#0a1222', '#0a1222', null], 0.3 + 0.55 * hot); B.rib(g, W, wf, ['#4a8cff', '#a8d0ff', '#ffffff'], hot * (0.75 + 0.25 * sin(time * 5 + q)), 1); }
  if (fin > 0.25) for (i = 0; i < (V.lite ? 12 : 30); i++) { var a = u01((fin - 0.25 - 0.5 * hs(i, 3)) / 0.3); if (a <= 0) continue; var d2 = L * (0.1 + 0.95 * hs(i, 5)), w2 = (hs(i, 7) - 0.5) * 58; g.save(); g.globalAlpha *= a; g.translate(x0 + ux * d2 - uy * w2, y0 + 6 + uy * d2 + ux * w2 * 0.7); g.rotate(hs(i, 9) * 6); g.fillStyle = i % 4 ? '#f4f8ff' : '#c8dcff'; g.beginPath(); g.ellipse(0, 0, 2.8, 1.5, 0, 0, TAU); g.fill(); g.restore(); }
} });
kind('c5zy_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 줄 끝에서 창날 열두 자루가 배꽃처럼 펼쳐졌다가 꽃잎이 되어 화면 가득 흩날린다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN || !p.fin) return; var t = f * p.dur, S = B.scr(V), d = p.big ? 92 : 76, cx = Math.max(S.x0 + 62, Math.min(S.x1 - 62, x + cos(p.a) * d)), cy = y - 14 + sin(p.a) * d, op = V.calmN ? 1 : G.back(u01((t - 0.1) / 0.16)), a = 1 - u01((t - 0.36) / 0.3), i, r = p.big ? 1.2 : 1, tw = t * 0.8; if (t < 0.1) return;
  if (t < 0.28) G.glow(g, cx, cy, 64, '#dcecff', (1 - (t - 0.1) / 0.18) * 0.3); G.glow(g, cx, cy, 70 * r, '#7ab4ff', 0.22 * a);
  for (var lay = 0; lay < 2; lay++) for (i = 0; i < (lay ? 6 : 12); i++) { var an = i / (lay ? 6 : 12) * TAU + tw * (lay ? -1 : 1) + lay * 0.2, L = (lay ? 42 : 76) * r * op * (1 + 0.5 * u01((t - 0.55) / 0.4)); g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.rotate(an); g.lineJoin = 'round'; g.beginPath(); g.moveTo(L * 0.16, 0); g.quadraticCurveTo(L * 0.45, -L * 0.15, L, 0); g.quadraticCurveTo(L * 0.45, L * 0.15, L * 0.16, 0); g.closePath(); g.strokeStyle = '#1c2a44'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#9cb8dc'; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(L * 0.16, 0); g.quadraticCurveTo(L * 0.45, -L * 0.13, L * 0.97, 0); g.closePath(); g.fill(); g.restore(); }
  G.flare(g, cx, cy, 20 * a * r, '#dcecff', a, 0.4); for (i = 0; i < 2; i++) { var q = u01((t - 0.1 - i * 0.08) / 0.55); if (q > 0 && q < 1) G.ring(g, cx, cy, 20 + 110 * r * out(q), i ? '#7ab4ff' : '#ffffff', (1 - q) * (1 - q), { w: 6 * (1 - q) + 0.8, sq: 0 }); }
} });
kind('c5zy_petal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 흰 배꽃 꽃잎이 바람을 타고 화면을 비스듬히 지난다
  var B = K.B5; if (!B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 2) * u01((p.dur - t) / 1.1), n = V.lite ? 14 : 36, i; for (i = 0; i < n; i++) { var q = (time * (0.16 + 0.12 * hs(i, 3)) + hs(i, 5)) % 1, px = S.x0 - 10 + (S.w + 60) * ((hs(i, 7) + q * 0.5 * p.s + 1) % 1), py = S.y0 + (S.y1 - S.y0) * 0.74 * q + 7 * sin(time * 2 + i), w = Math.abs(cos(time * 2.6 + i * 1.7)); g.save(); g.globalAlpha *= a * Math.min(1, q * 8) * Math.min(1, (1 - q) * 6); g.translate(px, py); g.rotate(time * 1.2 + i); g.fillStyle = '#8eb0e0'; g.beginPath(); g.ellipse(0.4, 0.5, 3.9, 2.3 * w + 0.5, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0, 0, 3.4, 2 * w + 0.3, 0, 0, TAU); g.fill(); g.restore(); }
} });
both('zhaoyun',function(big) {
  var B=S('zhaoyun',big).beats, L=B[B.length-1];
  return { motion: big ? '흰 말로 직선 8칸을 세 번 꿰뚫기' : '흰 말로 적진을 오가며 뚫기',
    cast:function(c) {
      open(c,'#e8f0ff',L+1.5,'swoosh'); var T=c.tiles||[];
      if (T.length) c.zyLane=c.fx('zy_lane',{x:T[0][0],y:T[0][1],x1:T[T.length-1][0],y1:T[T.length-1][1],pts:T.map(function (q) { return [q[0]*16+8,q[1]*16+8]; }),big:big,at:[],dur:L+4.6});
      c.light(c.ux,c.uy,26,'#cfe6ff',0.5,0.3); K.G.buzz(c,14);
      c.zy=c.fx('zy_horse',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16,big:big,span:B[0],dur:L+0.55});
    },
    beat:function(c,i,fin) {
      var p=c.zy, pts=[];
      if(p) { p.tick=p.t; p.i=i; p.span=fin ? 0.5 : B[i+1]-B[i]; p.fin=fin; p.back=i%2===1; p.pts=pts; }
      var ln=c.zyLane; if (ln) { ln.at.push(ln.t); if (fin) ln.fat=ln.t; } c.fx('c5zy_sky',{x:c.ux,y:c.uy,a:c.ang,big:big,fin:fin,back:i%2,dur:fin ? 1.2 : 0.5});
      c.sfx(fin ? 'slam' : 'charge').shake(fin ? 0.28 : 0.16).stop(fin ? 0.05 : 0.02); K.G.buzz(c,fin ? 40 : 24);
      if (fin) c.at(0.16,function (c2) { if (c.zyOff) return; c2.fx('c5zy_petal',{x:c.ux,y:c.uy,s:c.dx<0 ? -1 : 1,dur:3.9}); c2.flash('#ffffff',0.08).wash('#bfe0ff',0.06,0.6).boom('slam').shake(big ? 0.42 : 0.32).stop(0.06).light(c.cx,c.cy,44,'#eaf4ff',0.8,0.5); K.G.buzz(c2,[80,40,150]); });
      c.hits(function(tx,ty) {
        pts.push([tx*16+8,ty*16]);
        c.burst(tx,ty-0.3,['#ffffff','#e8f0ff'],4,{spd:60,up:20,life:0.4});
      },10);
    },
    cancel:function(c) { c.zyOff=true; if(c.zy)c.zy.t=c.zy.dur; if(c.zyLane)c.zyLane.t=c.zyLane.dur; } };
});

// ── 제갈량: 깃부채가 바람을 접어 보낼 때마다 돌 사이로 불길이 말려 오른다 ──
// 8.9.33 다시 그림 (붓의 결, K.G): 점으로 찍던 깃부채 · 말리는 바람 · 돌무더기를 부드러운 꼴의 세 겹 (어두운 테 · 몸 · 밝은 면) 으로 바꿔 길 위의 불과 한 그림이 되게 했다. 조각 이름과 칸, 박자는 그대로.
var ZG = { k: '#132238', w: '#fffbe9', a: '#a9d8d8', t: '#137674', tl: '#6af0d0', g: '#ffba42', r: '#dc2020', o: '#ff7a2a', y: '#ffd080' };
function zgFeather(g, len, w) {      // 깃 하나: 남빛 테 · 흰 깃 · 한쪽 옥빛 그늘 · 가운데 깃대
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-w, -len * 0.45, -w * 0.55, -len * 0.86); g.quadraticCurveTo(0, -len * 1.06, w * 0.55, -len * 0.86); g.quadraticCurveTo(w, -len * 0.45, 0, 0); g.closePath();
  g.strokeStyle = ZG.k; g.lineWidth = 1.6; g.stroke(); g.fillStyle = ZG.w; g.fill();
  g.fillStyle = ZG.a; g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(w * 0.8, -len * 0.45, w * 0.42, -len * 0.84); g.quadraticCurveTo(0.3, -len * 0.6, 0, -1); g.fill();
  g.strokeStyle = '#65a0aa'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, -1); g.lineTo(0, -len * 0.92); g.stroke(); }
// 이어받은 바퀴: 깃부채를 크게, 돌무더기는 깎인 돌탑으로 세우고 진의 줄로 잇는다. 첫 바람은 옥빛 돌개바람, 뒤의 바람은 불을 머금는다. 마지막에 길 전체가 타오르고 (각성은 불붙은 배 셋이 길을 밀고 들어간다)
function zgPlume(g, len, w, hot) {      // 큰 깃 하나: 먹빛 테, 흰 깃, 그늘진 한쪽, 갈라진 결, 짙은 깃끝
  g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w * 1.25, -len * 0.3, -w * 1.1, -len * 0.82, 0, -len); g.bezierCurveTo(w * 1.1, -len * 0.82, w * 1.25, -len * 0.3, 0, 0); g.closePath(); g.strokeStyle = ZG.k; g.lineWidth = 1.5; g.stroke(); g.fillStyle = ZG.w; g.fill(); g.save(); g.clip();
  g.fillStyle = '#b6cfd2'; g.fillRect(0, -len, w * 1.3, len); g.fillStyle = hot ? '#d8452a' : ZG.t; g.beginPath(); g.moveTo(-w * 1.3, -len * 0.84); g.quadraticCurveTo(0, -len * 0.7, w * 1.3, -len * 0.84); g.lineTo(w, -len * 1.1); g.lineTo(-w, -len * 1.1); g.fill(); g.strokeStyle = 'rgba(40,70,90,0.4)'; g.lineWidth = 0.6; g.beginPath(); for (var i = 1; i < 9; i++) { g.moveTo(0, -len * i / 9); g.lineTo(-w * 1.2, -len * (i / 9 + 0.1)); g.moveTo(0, -len * i / 9); g.lineTo(w * 1.2, -len * (i / 9 + 0.1)); } g.stroke(); g.restore(); g.strokeStyle = '#4a6a7a'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -len * 0.95); g.stroke(); }
kind('zg_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 깃부채: 아홉 깃이 펴지고, 박자마다 크게 휘두르며 바람의 띠를 세 가닥 남긴다
  var G = K.G, B = K.B5, calm = V.calmN, u = out(p.t / 0.3), b = p.i < 0 ? 0 : u01((p.t - p.tick) / 0.42), hot = p.i > 0 || p.fin, a = fade(f, 0.08, 0.16), i, s = p.sign, sw = calm || p.i < 0 ? 0 : G.io(u01(b / 0.5)), R = p.big ? 66 : 58, dir = p.i % 2 ? -1 : 1, th = p.i < 0 ? -0.85 : dir > 0 ? -0.95 + 1.9 * sw : 0.95 - 1.9 * sw; if (!G || !B) return; g.globalAlpha *= a; g.translate(x - s * 4, y + 1); g.scale(s, 1);
  if (p.i >= 0 && b < 1 && !calm) for (i = 0; i < 4; i++) { var t0 = Math.max(0, G.io(u01((b - 0.16) / 0.6))); B.rib(g, B.tr(function (q) { var an = -PI / 2 + (dir > 0 ? -0.95 + 1.9 * q : 0.95 - 1.9 * q); return [cos(an) * (R + 6 - i * 13), sin(an) * (R + 6 - i * 13)]; }, t0, Math.max(t0 + 0.01, sw), 16), function (z) { return (6.5 - i) * B.drop(z); }, hot ? [ZG.r, i % 2 ? ZG.y : ZG.o, '#fff4d0'] : [ZG.t, ZG.tl, '#f0fffa'], 1 - b * b, 1); }
  g.rotate(th); G.glow(g, 0, -R * 0.55, R * 0.6, hot ? ZG.o : ZG.tl, 0.3); for (i = -4; i <= 4; i++) { var o = Math.abs(i) % 2 ? i : i; g.save(); g.rotate(o * 0.17 * (calm ? 1 : 0.15 + 0.85 * u)); g.translate(0, -13); zgPlume(g, R - 15 - Math.abs(i) * 2.4, 6.2, hot); g.restore(); }
  g.fillStyle = ZG.k; g.beginPath(); g.moveTo(-3.2, 9); g.lineTo(-2.4, -8); g.lineTo(2.4, -8); g.lineTo(3.2, 9); g.fill(); g.fillStyle = '#8a4a1c'; g.fillRect(-1.7, -8, 3.4, 16); g.fillStyle = ZG.g; g.fillRect(-1.7, -8, 1.1, 16); g.beginPath(); g.arc(0, -12, 7.5, 0, TAU); g.fillStyle = ZG.k; g.fill(); g.beginPath(); g.arc(0, -12, 6.2, 0, TAU); g.fillStyle = ZG.t; g.fill(); g.beginPath(); g.arc(-1, -13, 3.4, 0, TAU); g.fillStyle = ZG.tl; g.fill(); g.rotate(-th);
  B.rib(g, B.tr(function (q) { return [sin(q * 3 + time * 5) * 4 * q - 4 * q * dir * b, 9 + 20 * q]; }, 0, 1, 7), function (z) { return 0.9 + 0.9 * z; }, ['#4a0c0c', '#e82a1c', '#ff9a7a'], 1);
} });
function zgCurlAt(g, G, x, y, r, up, c0, c1, c2, a, spin) {      // 말리는 바람 하나: 안으로 감기는 세 겹의 호
  var i, n=14, an, rr; g.save(); g.translate(x,y); g.scale(1,up); g.lineCap='round'; g.lineJoin='round';
  for (var pass=0;pass<3;pass++) { g.strokeStyle=pass===0 ? c0 : pass===1 ? c1 : c2; g.lineWidth=(pass===0 ? 0.32 : pass===1 ? 0.19 : 0.07)*r; g.globalAlpha*=pass===0 ? 0.8 : 1; g.beginPath();
    for (i=0;i<=n;i++) { an=spin+PI*0.9-i/n*PI*2.1; rr=r*(1-0.62*i/n); g.lineTo(cos(an)*rr-r*0.1*i/n,-r*0.6+sin(an)*rr*0.8); } g.stroke(); }
  g.restore(); }
kind('zg_wind', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 길을 훑는 바람: 길게 물결치는 띠 여섯과 앞머리의 큰 돌개바람 (뒤의 바람은 불길이 감긴다)
  var G = K.G, B = K.B5, calm = V.calmN, lite = V.lite || V.fxK < 1, hot = p.fin || p.i > 0, high = p.fin && p.big; if (!G || !B) return; var hd = calm ? 1 : out(u01(f * (p.fin ? 1.9 : 1.5))), tl = u01((f - 0.35) / 0.65), a = 1 - u01((f - 0.6) / 0.4), ca = cos(p.a), sa = sin(p.a), W = p.len + 10, i, C = hot ? [ZG.r, ZG.o, '#fff0b8'] : [ZG.t, ZG.tl, '#f4fffc']; x -= ca * 8; y -= sa * 8; g.globalAlpha *= a;
  for (i = 0; i < (lite ? 3 : 7); i++) { var of = (i - 3) * 6.5, ph = i * 1.9; B.rib(g, B.tr(function (u) { var d = W * u, w = of * (0.5 + 0.7 * u) + sin(u * 8 - time * 13 + ph) * 6; return [x + ca * d - sa * w, y - 10 + sa * d + ca * w * (Math.abs(ca) > 0.5 ? 0.9 : 1)]; }, Math.max(0, tl), Math.max(tl + 0.02, hd - 0.03 * (i % 3)), 20), function (z) { return (2.2 + (i % 3) * 1.5) * B.drop(z); }, C, 0.85, 1); }
  var dd = W * hd, tx = x + ca * dd * 0.94, ty = y + sa * dd * 0.94 + 8, H = (high ? 118 : p.fin ? 92 : 62), n = lite ? 5 : 9; if (calm) return;
  for (i = 0; i < n; i++) { var q = i / (n - 1), rr = (5 + 21 * q) * (high ? 1.25 : 1), cy = ty - H * q, sx = tx + sin(q * 4 + time * 7) * 5 * q; B.rib(g, B.tr(function (u) { var an = time * (15 - 5 * q) + i * 1.3 + u * 4.6; return [sx + cos(an) * rr, cy + sin(an) * rr * 0.34]; }, 0, 1, 18), function (z) { return (1.6 + 3 * q) * B.drop(z); }, C, 0.9, 1); if (hot && i % 2 === 0) B.fire(g, sx, cy + 6, rr * 1.5, 30 + 14 * q, time + i * 0.3, i + 5, 0.75, null, 4); }
  G.soft(g, tx, ty, 26, '#0c0a08', 0.5, 0.45); for (i = 0; i < 9; i++) { var qq = (time * 2.2 + hs(i, 3)) % 1, aa = time * 12 + i * 2.2; B.rock(g, tx + cos(aa) * (12 + 24 * qq), ty - H * 0.75 * qq + sin(aa) * 6, 1.6 + 1.6 * hs(i, 5), i, aa); }
} });
function zgStone(g, x, y, w, h, c0, c1, c2) { g.fillStyle=ZG.k; g.beginPath(); g.ellipse(x,y,w+1.2,h+1.2,0,0,TAU); g.fill(); g.fillStyle=c0; g.beginPath(); g.ellipse(x,y,w,h,0,0,TAU); g.fill(); g.fillStyle=c1; g.beginPath(); g.ellipse(x-w*0.18,y-h*0.25,w*0.74,h*0.62,0,0,TAU); g.fill(); g.fillStyle=c2; g.beginPath(); g.ellipse(x-w*0.36,y-h*0.46,w*0.34,h*0.26,0,0,TAU); g.fill(); }
kind('zg_stones', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 팔진도: 깎인 돌탑 여덟이 땅을 뚫고 서고, 사이를 잇는 진의 줄이 빛난다. 진이 울릴 때마다 밝아진다
  var zone = V.skZone && V.skZone[p.zid], G = K.G, B = K.B5, i, j; if (!zone) { p.t = p.dur; return; } if (!G || !B) return;
  var ca = cos(p.a), sa = sin(p.a), pulse = zone.pulse || 0, step = p.len / 4, al = u01((p.dur - p.t) / 0.6), P = [], tm = V.calmN ? 0 : time; x -= ca * 8; y -= sa * 8;
  for (i = 0; i < 8; i++) { var d = (0.5 + (i >> 1)) * step, sd = i % 2 ? 1 : -1; P.push([x + ca * d - sa * sd * 19, y + sa * d + ca * sd * 15 + 6, i]); }
  var L = [0, 2, 4, 6, 7, 5, 3, 1, 0, 3, 4, 7, 6, 5, 2, 1], dr = V.calmN ? 1 : u01(p.t / 0.6) * (L.length - 1); for (i = 0; i < L.length - 1 && i < dr; i++) { var q0 = P[L[i]], q1 = P[L[i + 1]], k = Math.min(1, dr - i); B.rib(g, [[q0[0], q0[1]], [q0[0] + (q1[0] - q0[0]) * k, q0[1] + (q1[1] - q0[1]) * k]], function () { return 0.9 + 1.1 * pulse; }, [p.big ? ZG.r : ZG.o, p.big ? ZG.o : ZG.y, '#fff4d0'], al * (0.35 + 0.15 * sin(tm * 3 + i) + 0.5 * pulse), 1); }
  P.sort(function (a, b) { return a[1] - b[1]; }); P.forEach(function (s) { i = s[2]; var up = V.calmN ? 1 : G.back(u01((p.t - i * 0.035) / 0.2)), h = 0.92 * Math.min(1.1, step / 20); if (up <= 0) return; g.save(); g.globalAlpha *= al; G.soft(g, s[0], s[1] + 1, 14, '#080604', 0.75, 0.45); G.glow(g, s[0], s[1] - 12, 20 + 12 * pulse, p.big ? ZG.r : ZG.o, 0.25 + 0.5 * pulse); g.translate(s[0], s[1]); g.scale(h, h * up); var C = ['#17130f', '#756a62', '#c4b8a4', '#3e3732']; B.rock(g, 0, -3, 9, i + 3, 0, C); B.rock(g, (i % 2 ? 1 : -1), -11, 7, i + 13, 1, C); B.rock(g, 0, -18, 5.4, i + 23, 2, C); B.rock(g, (i % 2 ? -0.8 : 0.8), -24, 3.8, i + 33, 3, C); g.restore(); B.fire(g, s[0], s[1] - 25 * h * up, 8, (17 + 15 * pulse) * up, tm + i * 0.3, i + 3, al, null, 3); });
} });
function zgBoat(g, x, y, k, s, time, i) {      // 불붙은 싸움배: 판자 선체, 돛대, 타들어 가는 돛
  var B = K.B5; g.save(); g.translate(x, y); g.scale(s * k, k); g.lineJoin = 'round'; function S1(P, c, w) { g.beginPath(); P.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); if (w) { g.strokeStyle = '#140a06'; g.lineWidth = w; g.stroke(); } g.fillStyle = c; g.fill(); }
  S1([[-1, -46], [1.5, -46], [1.5, -8], [-1, -8]], '#6a4226', 1.6); S1([[2, -44], [20, -37 + 2 * sin(time * 9 + i)], [23, -18], [2, -13]], '#b83a22', 1.8); S1([[2, -30], [22, -26], [23, -18], [2, -13]], '#7a1c14'); S1([[-2, -42], [-15, -33], [-16, -16], [-2, -12]], '#d8a070', 1.6);
  S1([[-31, -12], [-24, -9], [20, -9], [36, -16], [27, 3], [18, 7], [-20, 7], [-28, 1]], '#5a3420', 2.2); S1([[-30, -11], [-24, -8], [20, -8], [34, -14], [30, -7], [18, -4], [-24, -4]], '#b07a48'); g.strokeStyle = '#2a160c'; g.lineWidth = 1; g.beginPath(); g.moveTo(-26, 0); g.lineTo(28, -2); g.stroke(); g.restore(); B.fire(g, x - s * 12 * k, y - 6 * k, 30 * k, 50 * k, time + i, i + 3, 1, null, 5); B.fire(g, x + s * 10 * k, y - 16 * k, 26 * k, 56 * k, time + i + 0.5, i + 9, 1, null, 5); }
// 8.9.32 다듬기: 길 위의 빛과 불 (한 조각이 모두 그린다. 붓은 sk2_gfx.js 의 K.G). 깃부채 · 돌무더기 · 말리는 바람도 8.9.33 에 같은 결로 다시 그렸다.
//   먼저 길이 그을리며 범위가 보이고, 바람마다 빛줄기가 길을 훑고, 마지막 바람에 길 전체가 불길로 선다. 끝나면 숯불이 천천히 식는다
kind('zg_blaze', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 길 위의 불: 먼저 그을리며 범위가 보이고, 바람마다 불이 따라 번지고, 마지막에 길 전체가 불의 벽으로 선다. 끝나면 낮게 타다 숯불로 식는다
  var G = K.G, B = K.B5, P = p.pts, n = P && P.length; if (!G || !B || !n || V.calmN) return; var t = p.t, i, k, x0 = P[0][0], y0 = P[0][1], x1 = P[n - 1][0], y1 = P[n - 1][1], fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 1.2), S = B.scr(V), ca = cos(Math.atan2(y1 - y0, x1 - x0)), H = p.big ? 98 : 74;
  if (fin < 0) for (i = 1; i < p.at.length; i++) { var ag = t - p.at[i]; for (k = 0; k < n; k++) if (ag > k * 0.03 && ag < 0.5) B.fire(g, P[k][0], P[k][1] + 7, 19, 34 * (1 - ag / 0.5), time + k * 0.3, k + 3, 1, null, 4); }
  if (fin < 0) return; var w = fin < 0.1 ? fin / 0.1 : 1 - 0.8 * G.io(u01((fin - 0.45) / 0.7));
  G.glow(g, (x0 + x1) / 2, S.y0, S.w * 0.8, ZG.r, 0.35 * (1 - u01(fin / 2)), 0.5); B.smoke(g, (x0 + x1) / 2, (y0 + y1) / 2 - 20, p.len * 0.9 * Math.abs(ca) + 50, (y0 + y1) / 2 - S.y0, time * 1.1, 9, ['#140c0a', '#50382e'], 0.5 * Math.min(1, fin * 3) * end, V.lite ? 6 : 15);
  for (i = 0; i < n; i++) { k = u01((fin - i * 0.028) / 0.1); if (k <= 0) continue; var hh = H * (0.72 + 0.5 * hs(i, 3)) * w * k; B.fire(g, P[i][0] + 5, P[i][1] - 1, 24, hh * 1.1, time + i * 0.37, i + 21, 0.55 * end, ['#ffb040', '#ff4a12', '#8a0c04'], V.lite ? 3 : 5); B.fire(g, P[i][0], P[i][1] + 7, 20, hh * 0.78, time + i * 0.23, i + 5, 0.9 * end, null, V.lite ? 3 : 5); }
  if (p.big && fin < 1.3) for (i = 0; i < 3; i++) { var q = u01((fin + 0.12 - i * 0.16) / 0.75), e = out(q), al = Math.min(1, q * 6) * (1 - u01((fin - 0.75 - i * 0.08) / 0.4)); if (al <= 0) continue; g.save(); g.globalAlpha *= al; zgBoat(g, x0 + (x1 - x0) * (e * 1.05 - 0.1), y0 + (y1 - y0) * (e * 1.05 - 0.1) + (i - 1) * 15 + 2 * sin(time * 9 + i), 0.92, ca < -0.3 ? -1 : 1, time, i); g.restore(); }
  G.embers(g, (x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) + 60, y0 - S.y0, time * 1.3, 11, '#ffb040', V.lite ? 10 : 26, end);
} });
// 밀린 시전자 대신 실제 판정 칸의 양 끝을 잡아 짧게 끊긴 가장자리도 맞춘다.
function zgLine(c,big,fin,e) {
  var T=c.tiles, first=T[0], tail=T[T.length-1]; if (!first) return;
  var a=T.length>1 ? Math.atan2(tail[1]-first[1],tail[0]-first[0]) : Math.round(c.ang*2/PI)*PI/2;
  return c.fx(e ? 'zg_stones' : 'zg_wind',{x:first[0],y:first[1],x1:tail[0],y1:tail[1],a:a,len:T.length*16,
    i:c.i,big:big,fin:fin,zid:e&&e.zid,dur:e ? e.dur : fin ? 0.69 : 0.4});
}
kind('c5zg_sky', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 동남풍: 부채를 흔들 때마다 하늘을 끝에서 끝까지 휘돌아 가는 바람 띠
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var S = B.scr(V), W = S.w + 40, t = p.t, i, j; for (i = 0; i < p.at.length; i++) { var q = u01((t - p.at[i]) / 0.95); if (q >= 1) continue; var hot = i > 0; for (j = 0; j < (V.lite ? 3 : 6); j++) { var yy = S.top + 4 + j * 15, hd = out(u01(q * 1.5 - j * 0.05)), tl = out(u01((q - 0.3) / 0.7)); if (hd <= tl) continue; B.rib(g, B.tr(function (u) { return [S.x0 - 20 + W * u, yy + sin(u * 6 + j * 2.1 + i) * 11 + sin(u * 13 + j) * 3]; }, tl, hd, 34), function (z) { return (1.6 + 1.5 * hs(j, 3)) * B.drop(z); }, hot ? [ZG.r, ZG.o, ZG.y] : [ZG.t, ZG.tl, '#f0fffa'], 0.75 * (1 - q * q), 1); } }
} });
both('zhugeliang', function (big) {
  return { motion: big ? '진 위로 붉은 불바람 세 번' : '돌무더기로 팔진도를 펴기',
    cast: function (c) {
      var t=last('zhugeliang',big), T=c.tiles||[]; open(c,'#e85a3a',t+2,'wind');
      if (T.length) c.zgBlaze=c.fx('zg_blaze',{x:T[0][0],y:T[0][1],x1:T[T.length-1][0],y1:T[T.length-1][1],pts:T.map(function (q) { return [q[0]*16+8,q[1]*16+8]; }),len:T.length*16,big:big,at:[],dur:t+4.6}); c.zgSky=c.fx('c5zg_sky',{x:c.ux,y:c.uy,big:big,at:[],dur:t+3.6});
      c.zgFan=c.fx('zg_fan',{x:c.ux,y:c.uy,sign:c.dx<-0.5 ? -1 : 1,big:big,i:-1,tick:0,dur:t+0.36});
      c.light(c.ux,c.uy,26,'#ffd080',0.45,0.4); K.G.buzz(c,14);
    },
    cancel: function (c) { if (c.zgFan) c.zgFan.t=c.zgFan.dur; if (c.zgWind) c.zgWind.t=c.zgWind.dur; if (c.zgBlaze) c.zgBlaze.t=c.zgBlaze.dur; if (c.zgSky) c.zgSky.t=c.zgSky.dur; },
    zone: function (c,e) { zgLine(c,big,true,e); },
    beat: function (c,i,L) {
      var fan=c.zgFan; if (fan) { fan.tick=fan.t; fan.i=i; fan.fin=L; }
      var bz=c.zgBlaze; if (bz) { bz.at.push(bz.t); if (L) bz.fat=bz.t; } if (c.zgSky) { c.zgSky.at.push(c.zgSky.t); if (L) c.zgSky.fat=c.zgSky.t; }
      c.zgWind=zgLine(c,big,L); c.sfx(L ? 'fire' : 'wind').shake(L ? (big ? 0.42 : 0.32) : 0.14).stop(L ? 0.06 : 0.02); K.G.buzz(c,L ? [80,40,150] : 24);
      if (L) { c.flash('#ffe6a0',0.07).wash('#ff5a24',0.07,0.8).boom('fireRoar').light(c.cx,c.cy,44,'#ffb050',0.8,0.6); [0.3,0.6].forEach(function (d,j) { c.at(d,function (c2) { c2.shake(0.2-0.06*j); }); }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#e85a3a', '#ffd080'], 3, { spd: 50, up: 30, life: 0.4 }); }, 8); } };
});

// ── 유비 (이어받은 바퀴에 새로 그림): 큰 붉은 깃발이 땅에 꽂히고 금빛 술이 나부낀다 → 아군마다 발밑에 커다란 복숭아꽃이 피고 금빛이 몸을 감싸 오른다, 박자마다 꽃이 한 겹씩 벌어진다 → 마지막에 모든 꽃이 금실로 이어진다
//    → 복숭아 꽃잎이 오래 흩날린다. 싸우는 기술이 아니라 조용하고 따뜻하게 오래 남는다 ──
var LB = { r: '#d8281e', rd: '#7a1014', rl: '#ff7a5a', y: '#ffc848', yl: '#fff4c8', k: '#26100c', p: '#ff9ab4', pl: '#ffe4ea' };
kind('lb_banner', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 깃발 (무늬 없음): 붉은 천의 접힌 빛, 금빛 테두리와 술, 구슬 달린 깃대
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = Math.min(1, t * 9) * u01((p.dur - t) / 0.6), up = V.calmN ? 1 : G.back(u01(t / 0.26)), tm = V.calmN ? 0 : time, last = p.at.length ? t - p.at[p.at.length - 1] : 9, pu = Math.max(0, 1 - last / 0.5), H = 92, px = x - p.s * 13, py = y + 8 - 34 * (1 - up), i, n = 16, T = [], Bo = [], q, s = -p.s; g.globalAlpha *= a; G.glow(g, px + s * 26, py - H + 24, 54, LB.y, 0.25 + 0.35 * pu); G.soft(g, px, y + 9, 13, LB.k, 0.7, 0.45); g.fillStyle = LB.k; g.fillRect(px - 2.6, py - H - 2, 5.2, H + 4); g.fillStyle = '#8a4a1c'; g.fillRect(px - 1.6, py - H, 3.2, H); g.fillStyle = '#e0a050'; g.fillRect(px - 1.6, py - H, 1.1, H); g.fillStyle = LB.y; [0.2, 0.55].forEach(function (v) { g.fillRect(px - 2.6, py - H * v, 5.2, 2.6); }); g.beginPath(); g.arc(px, py - H - 4, 4.4, 0, TAU); g.fillStyle = LB.k; g.fill(); g.beginPath(); g.arc(px, py - H - 4, 3.4, 0, TAU); g.fillStyle = LB.y; g.fill(); g.beginPath(); g.arc(px - 1, py - H - 5, 1.1, 0, TAU); g.fillStyle = LB.yl; g.fill();
  for (i = 0; i <= n; i++) { q = i / n; var w = sin(q * 6.4 - tm * 5.4) * 5.6 * q, w2 = sin(q * 6.4 - tm * 5.4 - 0.7) * 5.6 * q, l = 52 * q * up; T.push([px + s * (2 + l), py - H + 4 + w]); Bo.push([px + s * (2 + l * 0.97), py - H + 45 + w2 - 7 * q]); } g.lineJoin = 'round'; function P0() { g.beginPath(); T.forEach(function (c) { g.lineTo(c[0], c[1]); }); for (var j = n; j >= 0; j--) g.lineTo(Bo[j][0], Bo[j][1]); g.closePath(); } P0(); g.strokeStyle = LB.k; g.lineWidth = 3; g.stroke(); g.fillStyle = LB.r; g.fill(); g.save(); g.clip(); for (i = 0; i < n; i++) { var sl = T[i + 1][1] - T[i][1]; g.globalAlpha = a * Math.min(0.8, Math.abs(sl) * 0.42); g.fillStyle = sl > 0 ? LB.rd : LB.rl; g.beginPath(); g.moveTo(T[i][0], T[i][1] - 2); g.lineTo(T[i + 1][0], T[i + 1][1] - 2); g.lineTo(Bo[i + 1][0], Bo[i + 1][1] + 2); g.lineTo(Bo[i][0], Bo[i][1] + 2); g.fill(); } g.restore(); g.strokeStyle = LB.y; g.lineWidth = 2; g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(T[i][0], T[i][1] + 3); g.lineTo(Bo[n][0] - s * 3, Bo[n][1] - 3); for (i = n; i >= 0; i--) g.lineTo(Bo[i][0], Bo[i][1] - 3); g.stroke(); for (i = 1; i <= n; i++) B.rib(g, [[Bo[i][0], Bo[i][1]], [Bo[i][0] - s * 1.4, Bo[i][1] + 5], [Bo[i][0] - s * (2 + 2 * sin(tm * 7 + i)), Bo[i][1] + 10]], function () { return 0.8; }, [LB.k, LB.y, LB.yl], 1);
} });
function lbFlower(g, x, y, R, op, a, rot) {      // 땅에 누운 복숭아꽃: 겹마다 다섯 잎, 끝이 살짝 파인 꽃잎과 결, 금빛 꽃술. op 는 벌어진 겹 (0~3)
  var lay, i, j; g.save(); g.translate(x, y); g.scale(1, 0.5); g.globalAlpha *= a; for (lay = 2; lay >= 0; lay--) { var k = u01(op - (2 - lay) * 0.0 - lay * 0.72); if (k <= 0) continue; var L = R * (1 - (2 - lay) * 0.0) * [0.52, 0.78, 1][lay] * G1(k); for (i = 0; i < 5; i++) { g.save(); g.rotate(i / 5 * TAU + rot + lay * 0.63); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * 0.25, -L * 0.52, L * 0.86, -L * 0.5, L * 0.97, -L * 0.12); g.lineTo(L * 0.88, 0); g.lineTo(L * 0.97, L * 0.12); g.bezierCurveTo(L * 0.86, L * 0.5, L * 0.25, L * 0.52, 0, 0); g.closePath(); g.strokeStyle = '#a83a58'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = [LB.pl, '#ffbccc', LB.p][lay]; g.fill(); g.strokeStyle = 'rgba(216,80,120,0.55)'; g.lineWidth = 0.9; g.beginPath(); for (j = -1; j <= 1; j++) { g.moveTo(L * 0.15, 0); g.quadraticCurveTo(L * 0.45, j * L * 0.2, L * 0.72, j * L * 0.24); } g.stroke(); g.restore(); } } var c = R * 0.15 * Math.min(1, op * 2); for (i = 0; i < 10; i++) { var an = i / 10 * TAU + rot; g.strokeStyle = '#e8a020'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(an) * c * 1.9, sin(an) * c * 1.9); g.stroke(); g.fillStyle = LB.yl; g.beginPath(); g.arc(cos(an) * c * 1.9, sin(an) * c * 1.9, 1.5, 0, TAU); g.fill(); } g.fillStyle = LB.y; g.beginPath(); g.arc(0, 0, c, 0, TAU); g.fill(); g.restore(); }
function G1(k) { k -= 1; return 1 + 2.4 * k * k * k + 1.4 * k * k; }
kind('lb_bloom', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군 발밑의 꽃들 (한 조각이 모두). 마지막 박자에 금실로 이어진다
  var G = K.G, B = K.B5, i, t = p.t, E = []; if (!G || !B) return; var end = u01((p.dur - t) / 1), op = 0; for (i = 0; i < p.at.length; i++) op += (3 / p.n) * (V.calmN ? 1 : out(u01((t - p.at[i]) / 0.5))); for (i = 0; i < p.ids.length; i++) { var w = V.vu && V.vu[p.ids[i]]; if (!w || w.gone || (w.u && w.u.dead)) continue; E.push([w.x * 16 + 8, w.y * 16 + 12, i]); } if (p.fat != null && E.length > 1) for (i = 0; i < E.length; i++) { var b = E[(i + 1) % E.length], e = E[i], k = V.calmN ? 1 : out(u01((t - p.fat) / 0.5)); if (E.length === 2 && i) break; B.rib(g, B.tr(function (u) { return [e[0] + (b[0] - e[0]) * u, e[1] + (b[1] - e[1]) * u + 9 * sin(u * PI)]; }, 0, k, 12), function (z) { return 1.2 + 0.5 * sin(z * 30 - time * 6); }, [LB.y, LB.y, '#ffffff'], 0.9 * end, 1); } E.forEach(function (e) { G.soft(g, e[0], e[1], 27, '#1c0c08', 0.5 * end, 0.5); G.glow(g, e[0], e[1], 31, LB.y, 0.25 * end, 0.5); lbFlower(g, e[0], e[1], 24, op, end, e[2] + 0.1 * sin(time + e[2])); });
} });
kind('lb_mini', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 고칠 때: 금빛 띠 둘이 몸을 감싸 오르고, 머리 위에 작은 붉은 깃발 빛이 켜진다
  var G = K.G, B = K.B5, i, j; if (!G || !B) return; for (i = 0; i < p.ids.length; i++) { var w = V.vu && V.vu[p.ids[i]]; if (!w || w.gone || (w.u && w.u.dead)) continue; var cx = w.x * 16 + 8, cy = w.y * 16 + 12, hd = out(u01(f / 0.45)), tl = u01((f - 0.35) / 0.65), a = 1 - u01((f - 0.7) / 0.3); G.glow(g, cx, cy - 10, 22, LB.y, 0.3 * (1 - f)); for (j = 0; j < 2; j++) B.rib(g, B.tr(function (u) { var an = u * 6.6 + j * PI + time * 1.6; return [cx + cos(an) * (12 - 4 * u), cy - 34 * u + sin(an) * 4.4]; }, tl, Math.max(hd, tl + 0.02), 20), function (z) { return 1.7 * B.drop(z); }, j ? ['#d84a78', '#ff8aaa', '#ffe0ea'] : ['#c88a14', LB.y, '#fff0b0'], a * 0.62, 1); var fy = cy - 36 - 4 * hd, k = G1(u01(f / 0.25)) * a; if (k > 0) { g.save(); g.translate(cx - 5, fy); g.scale(k * 0.62, k * 0.62); g.globalAlpha *= a; G.glow(g, 5, 3, 13, LB.y, 0.5); g.fillStyle = LB.k; g.fillRect(-1.3, -5, 2.6, 18); g.fillStyle = LB.y; g.fillRect(-0.6, -4.4, 1.2, 17); g.fillStyle = LB.k; g.beginPath(); g.moveTo(1, -5); g.quadraticCurveTo(7, -7 + 2 * sin(time * 8), 14, -3); g.lineTo(12.6, 4.6); g.quadraticCurveTo(6, 2 + 2 * sin(time * 8), 1, 4.6); g.fill(); g.fillStyle = LB.r; g.beginPath(); g.moveTo(1, -4); g.quadraticCurveTo(7, -6 + 2 * sin(time * 8), 12.8, -2.4); g.lineTo(11.6, 3.6); g.quadraticCurveTo(6, 1 + 2 * sin(time * 8), 1, 3.6); g.fill(); g.restore(); } }
} });
both('liubei', function (big) { var Bt = S('liubei', big).beats, L = Bt[Bt.length - 1];
  return { motion: big ? '깃발 빛을 세 번 켜기' : '인덕의 깃발을 꽂기',
    cast: function (c) { open(c, '#e8c84a', L + 1.4, 'chant'); c.lbB = c.fx('lb_banner', { x: c.ux, y: c.uy, s: c.u.face < 0 ? -1 : 1, at: [], dur: L + 4 }); c.light(c.ux, c.uy, 34, LB.y, 0.6, 0.5); c.shake(0.16); K.G.buzz(c, 20); },
    cancel: function (c) { if (c.lbB) c.lbB.t = c.lbB.dur; if (c.lbF) c.lbF.t = c.lbF.dur; },
    beat: function (c, i, fin) { var I = (c.ids || []).slice(0, c.lite ? 5 : 8), q; if (c.lbB) c.lbB.at.push(c.lbB.t); if (!i && I.length && (q = c.pos(I[0]))) c.lbF = c.fx('lb_bloom', { x: q[0], y: q[1], ids: I, at: [], n: Bt.length, dur: L - Bt[0] + 4.2 }); if (c.lbF) { c.lbF.at.push(c.lbF.t); if (fin) c.lbF.fat = c.lbF.t; }
      c.sfx('heal').boom('cle_bell').light(c.ux, c.uy, 50, LB.y, 0.25, 0.4); K.G.buzz(c, fin ? [40, 30, 80] : 22); if (fin) c.flash(LB.yl, 0.06).wash(LB.y, 0.08, 0.9).shake(0.08);
      if (I.length && (q = c.pos(I[0]))) c.fx('lb_mini', { x: q[0], y: q[1], ids: I, dur: fin ? 1.4 : 1 }); } };
});

// ── 여포: 방천화극을 돌리면 날을 따라 감긴 붉은 띠가 박자마다 길 위로 풀려나간다 ──
var luGold = '#ffc44d', luHot = '#fff6d6', luRed = '#f22037';
// 두 실루엣을 처음 꺼낼 때만 픽셀로 찍는다.
function luStamp(rows,C) {
  var c=document.createElement('canvas'); c.width=rows.reduce(function(w,r){return Math.max(w,r.length);},0); c.height=rows.length;
  var g=c.getContext('2d');
  rows.forEach(function (r,j) { for (var i=0;i<r.length;i++) if (C[r[i]]) { g.fillStyle = C[r[i]]; g.fillRect(i,j,1,1); } });
  return c;
}
// 8.9.33 다시 그림 (붓의 결): 점으로 찍던 적토마와 화극의 날을 부드러운 꼴의 세 겹 (어두운 테 · 몸 · 밝은 면) 으로 바꿨다. 붉은 띠와 같은 결이 된다.
function luHorse(g, C) {      // 달리는 말 (오른쪽을 본다): 기본은 적토마의 붉은 몸과 불꽃 같은 갈기. C 로 빛깔을 바꿔 조운의 흰 말에도 쓴다
  var pass; C = C || { k: '#4b0d27', b: '#a12a1e', h: '#ff5a25', m: luGold, mh: luHot, e: luHot }; g.lineJoin='round'; g.lineCap='round';
  for (pass=0;pass<2;pass++) { g.strokeStyle=pass ? C.b : C.k; g.lineWidth=pass ? 1.5 : 3.2;      // 다리 넷 (앞으로 뻗고 뒤로 찬다)
    g.beginPath(); g.moveTo(7,2); g.quadraticCurveTo(11,2,15,6.5); g.moveTo(5,3); g.quadraticCurveTo(8,6,12,9); g.moveTo(-7,2); g.quadraticCurveTo(-11,2,-15,6); g.moveTo(-5,3); g.quadraticCurveTo(-8,7,-13,8.6); g.stroke(); }
  g.beginPath(); g.moveTo(-10,-1); g.quadraticCurveTo(-9,-5.4,-2,-5); g.quadraticCurveTo(4,-5.4,7,-4.4); g.lineTo(11.4,-10); g.quadraticCurveTo(13,-12.4,15.4,-10.6); g.lineTo(18.6,-7.4); g.quadraticCurveTo(19,-5.4,16.6,-5.6); g.lineTo(13.6,-6.4); g.quadraticCurveTo(12,-1,9,2.6); g.quadraticCurveTo(0,5.4,-8,3.4); g.quadraticCurveTo(-11,2,-10,-1); g.closePath();      // 몸 · 목 · 머리
  g.strokeStyle=C.k; g.lineWidth=2; g.stroke(); g.fillStyle=C.b; g.fill();
  g.fillStyle=C.h; g.beginPath(); g.moveTo(-9,-1.4); g.quadraticCurveTo(-8,-4.6,-2,-4.2); g.quadraticCurveTo(4,-4.6,7.4,-3.4); g.lineTo(11.6,-9); g.quadraticCurveTo(13,-11,14.6,-9.8); g.lineTo(11,-3); g.quadraticCurveTo(2,-1.4,-9,-1.4); g.fill();
  g.fillStyle=C.k; g.beginPath(); g.moveTo(12.6,-11.4); g.lineTo(13.4,-14.4); g.lineTo(14.8,-11); g.fill(); g.fillStyle=C.e; g.fillRect(15.4,-9.4,1.3,1.1);
  for (pass=0;pass<2;pass++) { g.fillStyle=pass ? C.mh : C.m; var k=pass ? 0.55 : 1;      // 갈기와 꼬리
    g.beginPath(); g.moveTo(12,-11); g.quadraticCurveTo(8-3*k,-13*k-1,4,-9.4); g.quadraticCurveTo(6,-8,2-2*k,-6.4); g.quadraticCurveTo(6,-5.4,8,-5); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-9.4,-2.4); g.quadraticCurveTo(-14*k-2,-7*k-1,-19*k-1,-4.4*k-1); g.quadraticCurveTo(-14,-2.4,-17*k-2,0.6); g.quadraticCurveTo(-12,0,-9.4,0.4); g.closePath(); g.fill(); }
}
function luHead(g) {      // 방천화극의 날 (자루 끝에서 오른쪽으로): 긴 창끝과 위아래의 초승달 날, 금빛 테와 붉은 술
  g.lineJoin='round';
  function moon(s) { g.beginPath(); g.moveTo(9,s*2); g.quadraticCurveTo(10,s*9.4,21,s*9); g.quadraticCurveTo(14,s*6.6,15,s*2.6); g.closePath(); g.strokeStyle='#310f25'; g.lineWidth=1.8; g.stroke(); g.fillStyle='#a6c3e9'; g.fill(); g.fillStyle=luHot; g.beginPath(); g.moveTo(9.6,s*2.6); g.quadraticCurveTo(10.6,s*8.6,19,s*8.6); g.quadraticCurveTo(12.4,s*7,11.4,s*2.6); g.fill(); }
  moon(-1); moon(1);
  g.beginPath(); g.moveTo(8,-2.6); g.lineTo(20,-3.2); g.lineTo(33,0); g.lineTo(20,3.2); g.lineTo(8,2.6); g.closePath(); g.strokeStyle='#310f25'; g.lineWidth=1.8; g.stroke(); g.fillStyle='#45527b'; g.fill();      // 창끝
  g.fillStyle='#a6c3e9'; g.beginPath(); g.moveTo(8,-2.2); g.lineTo(20,-2.8); g.lineTo(32,0); g.lineTo(8,0); g.fill(); g.fillStyle=luHot; g.beginPath(); g.moveTo(9,-1.6); g.lineTo(20,-2.2); g.lineTo(29,-0.4); g.lineTo(9,-0.6); g.fill();
  g.fillStyle='#310f25'; g.fillRect(2.4,-3.6,6.6,7.2); g.fillStyle=luGold; g.fillRect(3.4,-2.6,4.6,5.2); g.fillStyle=luHot; g.fillRect(3.4,-2.6,4.6,1.4);
  g.fillStyle=luRed; g.beginPath(); g.moveTo(4,3); g.quadraticCurveTo(1,8,3.4,12); g.quadraticCurveTo(6.4,8,7,3); g.fill();
}
// 끝으로 갈수록 가늘어지는 비단. 바깥 테두리와 안감이 함께 돌아야 날이 그린 궤적이 보인다.
function luArc(g,r,h,a,span,w,col) {
  var i, t, d, k;
  g.beginPath();
  for (i=0;i<=40;i++) {
    t = i<=20 ? i/20 : 2-i/20; d = a-span*t;
    k = r-(i>20 ? w*(1-t)*(1+1.6*t)*out(t*3) : 0);
    g[i?'lineTo':'moveTo'](cos(d)*k,sin(d)*k*h);
  }
  g.fillStyle = col; g.fill();
}
// 이어받은 바퀴: 화극은 크게, 날이 지나간 자리는 불붙은 붉은 비단처럼 굵다가 가늘어지는 띠로. 적토마는 갈기와 발굽에 불을 달고 길을 내달린다. 땅에는 화극이 파헤친 골이 이글거리며 남는다
function luSweep(g, R, a0, a1, h, w, hot, a, time) { var B = K.B5; function arc(r) { return B.tr(function (u) { var an = a0 + (a1 - a0) * u; return [cos(an) * r, sin(an) * r * h]; }, 0, 1, 26); } B.rib(g, arc(R - w * 0.9), function (z) { return w * Math.pow(z, 1.25); }, ['#7a0a1c', '#c8142c', '#ff3a3a'], 0.75 * a, 1); B.rib(g, arc(R), function (z) { return w * 0.34 * z; }, [luRed, hot ? luGold : '#ff8a5a', luHot], a, 1); B.rib(g, arc(R - w * 1.7), function (z) { return w * 0.16 * z; }, [luRed, luRed, luGold], 0.9 * a, 1); }
function luHal(g, L, k) {      // 방천화극 한 자루 (가운데를 쥐고 오른쪽이 날)
  g.lineCap = 'round'; g.strokeStyle = '#1c0a14'; g.lineWidth = 5.4; g.beginPath(); g.moveTo(-L * 0.7, 0); g.lineTo(L - 22 * k, 0); g.stroke(); g.strokeStyle = '#a8241c'; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = '#ff7a4a'; g.lineWidth = 1; g.beginPath(); g.moveTo(-L * 0.7, -1); g.lineTo(L - 22 * k, -1); g.stroke(); g.fillStyle = luGold; g.fillRect(-L * 0.72, -2.6, 6, 5.2); g.save(); g.translate(L - 30 * k, 0); g.scale(k, k); luHead(g); g.restore(); }
kind('lu_ring', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 머리 위에서 도는 화극 (각성은 두 겹의 원)
  var G = K.G, B = K.B5, o = follow(V, p), u = u01((p.t - p.tick) / p.span), calm = V.calmN; if (!G || !B) return; var turn = p.fin ? 0.3 * out(u) : u * (0.5 + 0.9 * u), an = calm ? -0.7 : -0.9 + TAU * turn * 1.1, al = Math.min(1, p.t * 14, p.fin ? 1 - u * u : 1), R = p.big ? 66 : 58, h = 0.46, tail = (p.fin ? 2.6 * (1 - u) : 4.4 * Math.min(1, p.t * 5)); g.translate(o[0], o[1] - 20); g.globalAlpha *= al;
  if (!calm) { luSweep(g, R, an - tail, an, h, 13, 1, 1, time); if (p.big) luSweep(g, R * 0.66, an + PI - tail, an + PI, h, 9, 0, 0.9, time); for (var i = 0; i < 7; i++) { var q = an - tail * hs(i, 3); B.fire(g, cos(q) * R, sin(q) * R * h + 6, 12, 22, time + i * 0.3, i + 3, 0.7 * (1 - (an - q) / 4.6), null, 3); } }
  g.save(); g.scale(1, h + 0.1); g.rotate(an); G.glow(g, R * 0.8, 0, 24, luRed, 0.7); luHal(g, R + 8, 1.35); g.restore();
} });
// 적토마가 지나는 줄을 따라 길게 휘는 날빛. 적이 실제로 맞은 자리에만 불똥이 튄다.
kind('lu_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적토마가 길을 내달리고, 화극이 길 전체를 덮는 초승달로 쓸어 낸다
  var G = K.G, B = K.B5, calm = V.calmN, i; if (!G || !B) return; var R = p.len, hd = calm ? 1 : out(u01(f / 0.5)), tl = calm ? 0 : G.io(u01((f - 0.25) / 0.75)), a = 1 - u01((f - 0.55) / 0.45), sd = p.back ? -1 : 1, ca = cos(p.a), flip = ca < -0.01 ? -1 : 1;
  g.save(); g.translate(x, y - 8); g.rotate(p.a); g.translate(R * 0.5, 0); g.scale(R / 100, sd * 0.72); luSweep(g, 58, -2.9 + 5.2 * tl, -2.9 + 5.4 * hd, 0.72, 17, p.back, a, time); g.restore();
  if (R > 0) { var d = R * (calm ? 0.9 : -0.05 + 1.12 * out(f * 1.35)), px = x + cos(p.a) * d, py = y + sin(p.a) * d + 1, ha = Math.min(1, f * 7, (1 - f) * 2.6), k = 1.3; g.save(); g.globalAlpha *= ha; if (!calm) { for (i = 0; i < 6; i++) B.rib(g, [[px - cos(p.a) * (78 + 20 * hs(i, 3)), py - sin(p.a) * 78 - 20 + i * 6], [px - cos(p.a) * 14, py - sin(p.a) * 14 - 20 + i * 6]], function (z) { return (1 + 2 * hs(i, 5)) * z; }, [luRed, i % 2 ? luGold : luRed, luHot], 0.8, 1); G.soft(g, px, py + 9, 34, '#14060a', 0.6, 0.4); }
    g.save(); g.translate(px, py - 2 - 4 * Math.abs(sin(f * 14))); g.rotate(flip > 0 ? p.a * (Math.abs(ca) > 0.3 ? 1 : 0.45) : (p.a - PI) * (Math.abs(ca) > 0.3 ? 1 : 0.45)); g.scale(flip * k, k); G.glow(g, 0, -2, 20, luRed, 0.5); luSteed(g, f * 16, time); g.restore();
    if (!calm) { for (i = 0; i < 3; i++) B.fire(g, px + flip * [-34, -4, 26][i], py + 12, 14, 17, time + i * 0.4, i + 15, 0.9, null, 3); } g.restore(); }
  if (calm) return; for (i = 0; i < p.pts.length; i++) { var q = p.pts[i], an = p.a + sd * (i % 2 ? 0.95 : -0.7), ln = 30 * out(u01(f / 0.3)); B.rib(g, [[q[0] - cos(an) * ln, q[1] - 8 - sin(an) * ln], [q[0], q[1] - 8], [q[0] + cos(an) * ln, q[1] - 8 + sin(an) * ln]], function (z) { return 4.6 * sin(PI * (0.06 + 0.88 * z)) * (1 - f); }, [luRed, luGold, luHot], 1 - f, 1); G.sparks(g, q[0], q[1] - 8, f, i + 5, luGold, { n: 7, r: 34, up: 0.7, len: 8, w: 1.5 }); }
} });
// 8.9.32 다듬기 (붓은 K.G): 달릴 길이 먼저 붉게 그을리고, 쓸 때마다 길을 가르는 붉은 날빛과 말발굽 먼지. 지나간 골이 달아올랐다가 천천히 식는다
kind('lu_trail', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 길: 먼저 그을리고, 화극이 지나가면 땅이 갈라진 골이 이글거리며 남는다. 골 양쪽으로 흙덩이가 들린다
  var G = K.G, B = K.B5, P = p.pts, n = P && P.length; if (!G || !B || !n || V.calmN) return; var t = p.t, i, q, x0 = p.sx, y0 = p.sy, x1 = P[n - 1][0], y1 = P[n - 1][1], fin = p.fat != null ? t - p.fat : -1, hot = fin < 0 ? 0.8 : 1 - u01((fin - 1) / 2.6), dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, end = u01((p.dur - t) / 0.9); g.globalAlpha *= Math.min(1, t * 9) * end;
  for (i = 0; i < n; i++) G.soft(g, P[i][0], P[i][1] + 2, 17 * out(u01((t - i * 0.03) / 0.22)), '#14060a', 0.6, 0.55);
  for (q = 0; q < p.at.length; q++) { var gr = u01((t - p.at[q]) / 0.2), sd = q ? -1 : 1; if (gr <= 0) continue; var W = B.tr(function (u) { var w = (hs(Math.round(u * 26), q + 3) - 0.5) * 9 + sd * 7 * sin(u * PI); return [x0 + dx * u - dy / L * w, y0 + 4 + dy * u + dx / L * w * 0.6]; }, 0, gr, 26); B.rib(g, W, function (z) { return 6.6 * Math.pow(sin(PI * (0.03 + 0.94 * z * gr)), 0.6) * (0.7 + 0.5 * hs(Math.round(z * 26), 7)); }, ['#0c0406', '#0c0406', null], 0.35 + 0.55 * hot); B.rib(g, W, function (z) { return 3 * Math.pow(sin(PI * (0.03 + 0.94 * z * gr)), 0.6) * (0.6 + 0.6 * hs(Math.round(z * 26), 9)); }, ['#ff3a12', '#ff6a1c', '#ffe08a'], hot * (0.85 + 0.15 * sin(time * 6)), 1);
    for (i = 0; i < n * 2; i++) { var u = (i + 0.5) / (n * 2); if (u > gr) break; var s2 = i % 2 ? 1 : -1, w2 = s2 * (11 + 5 * hs(i, q + 11)); B.rock(g, x0 + dx * u - dy / L * w2, y0 + 5 + dy * u + dx / L * w2 * 0.65, 2.6 + 2.6 * hs(i, q + 13), i + q * 9, i, ['#1a0a0c', '#5a3430', '#a8705a', '#301a1a']); } }
  var fz = fin - 0.66; if (fz > 0) { var ba = Math.atan2(dy, dx), g2 = u01(fz / 0.12), h2 = 1 - u01((fz - 0.6) / 2.4), R2 = p.big ? 104 : 88, AC = B.tr(function (u) { var an = -1.05 + 2.1 * u, rr = R2 * (1 + 0.03 * (hs(Math.round(u * 30), 21) - 0.5)), ux = cos(an) * rr, uy = sin(an) * rr * 0.75; return [x0 + cos(ba) * ux - sin(ba) * uy, y0 + 4 + (sin(ba) * ux + cos(ba) * uy) * (Math.abs(cos(ba)) > 0.5 ? 0.72 : 0.9)]; }, 0, g2, 30);      // 마지막에 큰 화극이 파고 간 초승달 골
    B.rib(g, AC, function (z) { return 7.5 * Math.pow(sin(PI * (0.02 + 0.96 * z)), 0.9); }, ['#0c0406', '#0c0406', null], 0.3 + 0.6 * h2); B.rib(g, AC, function (z) { return 4 * Math.pow(sin(PI * (0.02 + 0.96 * z)), 0.9) * (0.75 + 0.4 * hs(Math.round(z * 30), 9)); }, ['#ff3a12', '#ff6a1c', '#ffe08a'], h2, 1); for (i = 0; i < 9; i++) { var c = AC[Math.floor((i + 0.5) / 9 * 30)]; if (i % 3 === 0 && h2 > 0.05) B.fire(g, c[0], c[1] + 2, 15, 26 * h2, time + i, i + 31, h2, null, 3); } }
  if (fin >= 0) { G.embers(g, (x0 + x1) / 2, (y0 + y1) / 2 + 8, Math.abs(dx) + 90, 90, time, 7, '#ff8a4a', V.lite ? 9 : 20, hot); }
} });
// 끝내기 (그림만): 쓸고 지나간 골이 앞에서부터 차례로 붉게 터져 오른다. 각성은 두 겹의 붉은 원이 땅에 찍힌다
kind('lu_burst', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 쓸고 간 골이 앞에서부터 차례로 폭발한다: 불과 흙덩이가 솟는다
  var G = K.G, B = K.B5, P = p.pts, n = P && P.length, i, j, d, t = p.t; if (!G || !B || !n || V.calmN) return;
  for (i = 0; i < n; i++) { d = (t - i * 0.045) / 0.55; if (d <= 0 || d >= 1) continue; var k = d < 0.16 ? d / 0.16 : 1 - G.io((d - 0.16) / 0.84), px = P[i][0], py = P[i][1] + 6; B.fire(g, px, py, 20, (p.big ? 92 : 70) * k * (0.75 + 0.5 * hs(i, 3)), time + i * 0.3, i + 9, Math.min(1, k * 1.6), ['#ffe9a0', '#ff5a1c', '#c8081c'], V.lite ? 3 : 6); if (d < 0.25) G.glow(g, px, py - 12, 30, luHot, (1 - d / 0.25) * 0.7);
    for (j = 0; j < (V.lite ? 1 : 3); j++) { var vx = (hs(i * 3 + j, 5) - 0.5) * 60; B.rock(g, px + vx * d, py - (38 + 40 * hs(i * 3 + j, 7)) * 4 * d * (1 - d), 3 + 2.6 * hs(i * 3 + j, 9), i * 3 + j, d * 8, ['#1a0a0c', '#5a3430', '#a8705a', '#301a1a']); } }
  if (p.big && t < 0.7) for (i = 0; i < 2; i++) { d = u01((t - i * 0.1) / 0.6); if (d < 1) G.ring(g, p.ex, p.ey + 4, 12 + 90 * out(d), i ? luGold : luRed, (1 - d) * (1 - d), { w: 7 * (1 - d) + 1 }); }
} });
kind('c5lu_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 거대한 화극이 화면 위쪽까지 크게 한 바퀴 돌아 내려찍힌다. 날 끝이 불꼬리를 끈다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var R = p.big ? 128 : 108, e = u01(f / 0.42), hd = e * e * (3 - 2 * e), tl = G.io(u01((f - 0.2) / 0.6)), a = 1 - u01((f - 0.58) / 0.42), ca = cos(p.a), s = ca < -0.01 ? -1 : 1, A = function (u) { return -2.75 + 2.95 * u; }; g.translate(x, y - 6); g.scale(s, 1); if (Math.abs(ca) < 0.5) g.rotate(s * (sin(p.a) > 0 ? 0.9 : -0.9)); g.globalAlpha *= a;
  luSweep(g, R, A(tl), A(Math.max(hd, tl + 0.02)), 0.86, 23, 1, 1, time); for (var i = 0; i < 9; i++) { var u = tl + (hd - tl) * hs(i, 3); B.fire(g, cos(A(u)) * R, sin(A(u)) * R * 0.86 + 8, 20, 36, time + i * 0.3, i + 3, 0.8 * u01((hd - tl) * 3), ['#ffe9a0', '#ff5a1c', '#c8081c'], 3); }
  g.save(); g.scale(1, 0.86); g.rotate(A(hd)); G.glow(g, R - 16, 0, 42, luRed, 0.7); luHal(g, R + 12, 2.5); if (e < 1) G.flare(g, R + 10, 0, 26, luHot, 0.9, time * 4); g.restore();
} });
both('lubu', function (big) { var B=S('lubu',big).beats, L=B[B.length-1];
  return { motion: big ? '붉은 원 두 겹으로 두 번 쓸기' : '말 위에서 긴 창을 돌리며 쓸기',
    cast: function(c) {
      open(c,'#e8283a',L+1.6,'swoosh'); var T=c.tiles||[];
      if (T.length) c.luTrail=c.fx('lu_trail',{x:T[0][0],y:T[0][1],x1:T[T.length-1][0],y1:T[T.length-1][1],sx:c.ux*16+8,sy:c.uy*16+8,pts:T.map(function (q) { return [q[0]*16+8,q[1]*16+8]; }),big:big,at:[],dur:L+4.6});
      c.light(c.ux,c.uy,26,luRed,0.5,0.4); K.G.buzz(c,16);
      c.lu=c.fx('lu_ring',{x:c.ux,y:c.uy,tid:uid(c),lx:c.ux,ly:c.uy,a:c.ang,big:big,tick:0,span:B[0],dur:L+0.4});
    },
    beat: function(c,i,fin) {
      var p=c.lu, pts=[];
      if (p) { p.tick=p.t; p.span=fin ? 0.4 : B[i+1]-B[i]; p.fin=fin; }
      c.luCut=c.fx('lu_sweep',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16,back:!!i,pts:pts,dur:0.35});
      var tr=c.luTrail; if (tr) { tr.at.push(tr.t); if (fin) tr.fat=tr.t; }
      c.streak(5,c.ang,'#e8283a',0.35,0.3).sfx(fin ? 'slam' : 'slash').shake(fin ? 0.3 : 0.18).stop(fin ? 0.05 : 0.03); K.G.buzz(c,fin ? 40 : 26);
      if (fin && tr && !c.luCutOff) c.at(0.26,function (c2) {
        if (c.luCutOff) return; var Q=tr.pts, e=Q[Q.length-1];
        c.luBurst=c2.fx('lu_burst',{x:tr.x,y:tr.y,x1:tr.x1,y1:tr.y1,pts:Q,ex:e[0],ey:e[1],big:big,dur:0.55+Q.length*0.045});
        c2.fx('c5lu_sky',{x:c.ux,y:c.uy,a:c.ang,big:big,dur:1.1});
        c2.flash(luHot,0.07).wash(luRed,0.07,0.7).boom('slam').boom('fireRoar').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06).light(tr.x1,tr.y1,44,luRed,0.8,0.5); K.G.buzz(c2,[80,40,150]);
        c2.at(0.22,function (c3) { c3.shake(0.18); });
      });
      c.hits(function(tx,ty) {
        pts.push([tx*16+8,ty*16]);
        c.burst(tx,ty-0.3,['#e8283a','#ffd0c0'],5,{spd:60,up:30,life:0.4});
      },10);
    },
    cancel:function(c) { c.luCutOff=true; if(c.lu)c.lu.t=c.lu.dur; if(c.luCut)c.luCut.t=c.luCut.dur; if(c.luTrail)c.luTrail.t=c.luTrail.dur; if(c.luBurst)c.luBurst.t=c.luBurst.dur; } };
});

// ── 장비: 장팔사모를 세우면 호령이 퍼지고, 각성 때는 다리 널이 다시 한번 들썩인다 ──
var zfWood, zfInk='#201928', zfGold='#ffb72f', zfIvory='#fffbc5';
// 8.9.33 다시 그림 (붓의 결): 점으로 찍던 사모의 날과 호령의 마디를 부드러운 꼴의 세 겹으로 바꿨다.
function zfHead(g) {      // 장팔사모의 날 (자루 끝 y=-38 에서 위로): 뱀처럼 굽이치는 날, 금빛 코등이와 붉은 구슬
  var i, n = 20, L = [], R = [], q, cx, w; g.lineJoin = 'round';
  for (i = 0; i <= n; i++) { q = i / n; cx = 1.7 * sin(q * PI * 5) * (1 - q); w = 2.7 * (1 - Math.pow(q, 1.6)) + 0.2; L.push([cx - w, -41 - q * 27]); R.push([cx + w, -41 - q * 27]); }
  function path(k) { g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(L[i][0] + (k ? (R[i][0] - L[i][0]) * k : 0), L[i][1]); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); }
  path(0); g.strokeStyle = zfInk; g.lineWidth = 2; g.stroke(); g.fillStyle = '#abe6f4'; g.fill(); path(0.55); g.fillStyle = '#5072a1'; g.fill();
  g.strokeStyle = '#fffeef'; g.lineWidth = 0.9; g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(L[i][0] + 0.9, L[i][1]); g.stroke();
  g.fillStyle = zfInk; g.beginPath(); g.moveTo(-7.4, -42); g.lineTo(-5, -37); g.lineTo(5, -37); g.lineTo(7.4, -42); g.lineTo(3.4, -40.4); g.lineTo(-3.4, -40.4); g.closePath(); g.fill(); g.fillRect(-4, -41.4, 8, 6.4);
  g.fillStyle = zfGold; g.beginPath(); g.moveTo(-6, -41); g.lineTo(-4, -38); g.lineTo(4, -38); g.lineTo(6, -41); g.lineTo(3, -39.6); g.lineTo(-3, -39.6); g.closePath(); g.fill(); g.fillRect(-3, -40.4, 6, 4.4); g.fillStyle = '#ff2939'; g.beginPath(); g.arc(0, -38.4, 1.6, 0, TAU); g.fill(); }
function zfRing(g) {      // 호령의 마디: 뾰족하게 솟는 소리 고리 (먹 테 · 붉은 띠 · 금빛 · 상아빛 심). 가운데를 (0,0) 에 두고 가로로 긴 둥근 꼴
  var i, n = 180, a, h, r, pass; g.lineJoin = 'round';
  for (pass = 0; pass < 4; pass++) { g.strokeStyle = [zfInk, '#cb4321', zfGold, zfIvory][pass]; g.lineWidth = [8.4, 5.6, 3, 1.1][pass]; g.beginPath();
    for (i = 0; i <= n; i++) { a = i / n * TAU; h = Math.pow(Math.abs(cos(9 * a)), 12) * (7 + 4 * cos(6 * a)); r = 47 + h * 0.5 + 0.7 * sin(13 * a); g.lineTo(cos(a) * r, sin(a) * r / 1.732); } g.closePath(); g.stroke(); }
  g.strokeStyle = zfIvory; g.lineWidth = 1.2; g.setLineDash([9, 6]); g.beginPath(); g.ellipse(0, 0, 37.6, 37.6 / 1.732, 0, 0, TAU); g.stroke(); g.setLineDash([]); }
// 난간과 널빤지는 미리 그려 놓고, 호령이 닿은 널만 들어 올린다.
function zfDeck() {
  var c=document.createElement('canvas');c.width=91;c.height=40;
  var g=c.getContext('2d'),i,j,s;
  for(i=0;i<13;i++){
    j=i*7;
    g.fillStyle=zfInk;g.fillRect(j,8,7,32);
    g.fillStyle=i%2 ? '#87432d' : '#ab5a32';g.fillRect(j+1,9,6,28);
    g.fillStyle='#df8950';g.fillRect(j+1,9,1,27);
    g.fillStyle='#5c2f2a';g.fillRect(j+5,13+i%3,1,13);g.fillRect(j+3,31,1,4);
    for(s=0;s<=26;s+=26){
      g.fillStyle=zfInk;g.fillRect(j,s+7,7,5);
      g.fillStyle='#db3426';g.fillRect(j,s+8,7,2);
      g.fillStyle=zfGold;g.fillRect(j,s+7,7,1);
      if(i%3===0){
        g.fillStyle=zfInk;g.fillRect(j+1,s+1,6,11);
        g.fillStyle='#d54923';g.fillRect(j+2,s+4,4,6);
        g.fillStyle=zfGold;g.fillRect(j+1,s+1,6,3);
        g.fillStyle=zfIvory;g.fillRect(j+2,s,3,2);
      }
    }
  }
  return c;
}
kind('zf_bridge',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var still=DS.ultMotion.compact(V),u=still ? 1 : out(p.t/0.29),i,h,t=p.tick==null ? 0 : p.t-p.tick;
  if(!zfWood)zfWood=zfDeck();
  g.imageSmoothingEnabled=false;g.translate(x-46,y-18);
  g.globalAlpha=fade(f,0.14,0.36)*(V.calmN ? 0.55 : 0.83);
  if(still||u===1&&(t===0||t>0.41)){g.drawImage(zfWood,0,0);return;}
  for(i=0;i<13;i++){
    if(Math.abs(i-6)>u*6.5)continue;
    h=Math.round((p.fin ? 5 : 2)*sin(PI*u01((t-Math.abs(i-6)*0.024)/0.26)));
    g.drawImage(zfWood,i*7,0,7,40,i*7,-h,7,40);
  }
}});
function zfFork(g){
  gyPoly(g,zfInk,[-8,6,0,1,2,-9,5,-6,6,-9,6,-2,3,5,-1,7]);
  gyPoly(g,zfGold,[-6,6,1,2,2,-6,4,-3,5,-5,4,1,1,5]);
  gyPoly(g,zfIvory,[-5,6,1,3,2,-5,3,1,1,4]);
}
// 남은 되치기와 같은 가호에만 발치의 두 갈래를 붙인다. 튀어 오르는 순간은 실제 반격에서 읽는다.
function zfGuard(g,a,w,V,front){
  if(!front||a.cut)return;
  var calm=V.calmN,q=w.attire.riposte,t=V.gclk-a.lock;
  var kick=!calm&&q ? 1-out((V.gclk-q.at)/0.23) : 0;
  var z=calm ? 0.4 : 0.39+0.54*(1-out(t/0.58))+0.32*kick;
  g.globalAlpha*=u01(w.attire.buff.t*4)*(calm ? 0.64 : 0.94);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.translate(6+z*2,-2-2*kick);g.scale(z,z);zfFork(g);g.restore();
  }
}
function zfRead(c,events,i){
  if(!events[i].last)return;
  c.motionState.lock=c.V.gclk;
  while(++i<events.length&&!DS.ultMotion.beatBoundary(events[i].t))
    DS.ultMotion.wearEvent(c,events,i,'ctr',zfGuard);
}
// 이어받은 바퀴: 장팔사모를 크게 세운다. 호령은 범의 얼굴로 터진다: 먹빛 얼굴에 금빛 눈, 벌린 입과 송곳니. 소리는 톱니 물결로 땅을 밀고 나가고, 땅은 부챗살로 쓸려 흙이 날린다
function zfTiger(g, op, time) {      // 포효하는 범의 얼굴 (정면): 귀, 넓은 이마, 세 줄 무늬, 부릅뜬 눈, 크게 벌린 입. op 는 입 벌림 0~1
  var B = K.B5, G = K.G, s, i, m = 9 + 25 * op; g.lineJoin = 'round'; function S1(P, c, ln) { g.beginPath(); P.forEach(function (q, j) { if (!j) g.moveTo(q[0], q[1]); else if (q.length > 2) g.quadraticCurveTo(q[0], q[1], q[2], q[3]); else g.lineTo(q[0], q[1]); }); g.closePath(); if (ln) { g.strokeStyle = zfGold; g.lineWidth = ln; g.stroke(); } g.fillStyle = c; g.fill(); }
  for (i = 0; i < 18; i++) { var an = i / 18 * TAU + 0.1; if (sin(an) < -0.75) continue; B.rib(g, [[cos(an) * 30, -6 + sin(an) * 30], [cos(an) * 45, -5 + sin(an) * 43], [cos(an) * (58 + 9 * hs(i, 3)), -2 + sin(an) * (52 + 9 * hs(i, 5)) + 3 * sin(time * 14 + i)]], function (z) { return 8 * (1 - z); }, [zfGold, '#1a1018', '#5a3a1c'], 1); }      // 갈기
  for (s = -1; s <= 1; s += 2) { S1([[s * 16, -34], [s * 24, -58, s * 40, -50], [s * 46, -38, s * 36, -22]], '#1a1018', 2); S1([[s * 22, -34], [s * 28, -48, s * 37, -44], [s * 39, -36, s * 33, -28]], '#8a3a1c'); }
  S1([[-38, -14], [-36, -42, 0, -44], [36, -42, 38, -14], [40, 4, 28, 14], [22, 20 + m * 0.5, 13, 20 + m], [0, 27 + m, -13, 20 + m], [-22, 20 + m * 0.5, -28, 14], [-40, 4, -38, -14]], '#1a1018', 2.4); S1([[-32, -14], [-30, -36, 0, -38], [30, -36, 32, -14], [32, -2, 20, 2], [0, -6, -20, 2], [-32, -2, -32, -14]], '#4a2c18');
  for (i = 0; i < 3; i++) B.rib(g, [[-13 + i * 2, -34 + i * 7], [0, -31 + i * 7], [13 - i * 2, -34 + i * 7]], function (z) { return 2.6 * sin(PI * z); }, [zfGold, zfGold, zfIvory], 1, 1); B.rib(g, [[0, -38], [0, -14]], function (z) { return 2 * sin(PI * z); }, [zfGold, zfGold, zfIvory], 1, 1); for (s = -1; s <= 1; s += 2) for (i = 0; i < 3; i++) B.rib(g, [[s * 37, -12 + i * 8], [s * 29, -8 + i * 7], [s * 20, -5 + i * 6]], function (z) { return 2.5 * (1 - z); }, [zfGold, zfGold, zfIvory], 0.9, 1);
  for (s = -1; s <= 1; s += 2) { G.glow(g, s * 16, -16, 15, zfGold, 1); S1([[s * 6, -11], [s * 14, -22, s * 27, -22], [s * 24, -11, s * 6, -11]], zfIvory); g.fillStyle = '#1a0c08'; g.beginPath(); g.ellipse(s * 15, -15, 1.7, 3.6, 0, 0, TAU); g.fill(); S1([[s * 4, -15], [s * 14, -28, s * 31, -26], [s * 16, -22, s * 4, -15]], '#1a1018'); }
  S1([[-8, -3], [0, -6, 8, -3], [5, 4, 0, 6], [-5, 4, -8, -3]], '#8a3a2a', 1.2); S1([[-19, 8], [-10, 4, 0, 9], [10, 4, 19, 8], [19, 14 + m * 0.6, 11, 15 + m], [0, 20 + m, -11, 15 + m], [-19, 14 + m * 0.6, -19, 8]], '#5a0c10', 1.6); S1([[-9, 13 + m], [0, 4 + m * 0.6, 9, 13 + m], [0, 18 + m, -9, 13 + m]], '#e85a4a');
  g.fillStyle = zfIvory; for (s = -1; s <= 1; s += 2) { g.beginPath(); g.moveTo(s * 15, 7); g.lineTo(s * 12, 7 + 7 + 8 * op); g.lineTo(s * 8, 7); g.fill(); g.beginPath(); g.moveTo(s * 12, 15 + m); g.lineTo(s * 10, 8 + m * 0.75); g.lineTo(s * 6.5, 16.5 + m); g.fill(); for (i = 0; i < 2; i++) { g.beginPath(); g.moveTo(s * (1 + i * 3), 8); g.lineTo(s * (2.4 + i * 3), 12); g.lineTo(s * (3.8 + i * 3), 8); g.fill(); } } }
kind('zf_spear', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 장팔사모: 쿵 찍어 세우면 붉은 술이 튀고, 날이 금빛으로 운다
  if (!DS.ultMotion.visibleCaster(V, p.castState)) return; var G = K.G, B = K.B5, o = follow(V, p), calm = V.calmN, ready = p.tick == null, t = ready ? p.t : p.t - p.tick, al = fade(f, 0.05, 0.2), up = ready && !calm ? out(u01(t / p.span)) : 1, hit = ready ? 0 : 1 - u01(t / 0.35), i; if (!G || !B) return; g.globalAlpha *= al; g.translate(o[0] - p.face * 15, o[1] + 13 - 16 * (1 - up) * (ready ? 1 : 0)); g.scale(p.face, 1); g.rotate(-0.55 * (1 - up) - 0.07 + 0.02 * sin(time * 60) * hit); g.scale(1.5, 1.5);
  if (!ready) { G.glow(g, 0, -52, 26, zfGold, 0.35 + 0.5 * hit); G.soft(g, 0, 1, 9, '#0e0908', 0.7, 0.5); } g.fillStyle = zfInk; g.fillRect(-2.3, -38, 4.6, 40); g.fillStyle = '#3c2c3c'; g.fillRect(-1.4, -38, 2.8, 39); g.fillStyle = '#8a6a78'; g.fillRect(-1.4, -38, 0.9, 39); g.fillStyle = zfGold; g.fillRect(-2.2, -3, 4.4, 2.4); g.fillRect(-2.2, -34, 4.4, 2.6); g.fillRect(-2.2, -20, 4.4, 1.4);
  for (i = 0; i < 4; i++) B.rib(g, B.tr(function (u) { return [-u * (15 + 3 * i) - 2, -36 + i * 1.6 + 9 * u * u - 5 * hit * u + 2.4 * sin(u * 6 - time * 9 + i) * u]; }, 0, 1, 7), function (z) { return 1.9 * sin(PI * (0.2 + 0.8 * z)); }, ['#5a0c1c', '#e8302c', '#ff9a7a'], 1); g.save(); g.translate(0, 1); g.scale(1.25, 1.25); g.translate(0, 7.6); zfHead(g); g.restore(); if (!ready) G.flare(g, 0, -66, 14 * hit + 3, zfIvory, 0.4 + 0.6 * hit, 0.3);
} });
kind('zf_roar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 호령: 등 뒤에서 범의 얼굴이 입을 벌리며 터져 나온다. 맞은 적에게는 소리의 쐐기가 박힌다
  var G = K.G, B = K.B5, calm = V.calmN, t = p.t, i, j, q; if (!G || !B) return; var k = calm ? 1 : G.back(u01(t / 0.13)), a = (1 - u01((t - 0.34) / 0.26)) * 0.96, sz = (p.twice ? 1.28 : 1.08) * (0.55 + 0.45 * k) * (1 + 0.5 * u01((t - 0.34) / 0.3)); if (a > 0) { g.save(); g.translate(x + (calm ? 0 : 2 * sin(time * 70)), y - (p.twice ? 66 : 58)); g.scale(sz, sz); g.globalAlpha *= a; G.glow(g, 0, 0, 62, zfGold, 0.55); zfTiger(g, calm ? 0.8 : out(u01(t / 0.16)), time); g.restore(); }
  if (calm) return; for (i = 0; i < p.pts.length; i++) { q = p.pts[i]; var h = u01((t - 0.03) / 0.45); if (h >= 1) continue; for (j = -1; j <= 1; j++) { var an = q[2] + j * 0.5, r0 = -16 + 26 * out(h); B.rib(g, [[q[0] + cos(an) * r0, q[1] - 6 + sin(an) * r0], [q[0] + cos(an) * (r0 + 9), q[1] - 6 + sin(an) * (r0 + 9)], [q[0] + cos(an) * (r0 + 30), q[1] - 6 + sin(an) * (r0 + 30)]], function (z) { return 4.4 * (1 - z) * (1 - h); }, ['#ff7a1c', zfGold, zfIvory], 1 - h, 1); } }
} });
// 8.9.32 다듬기 (붓은 K.G): 호령의 힘이 땅에 보인다. 먼저 발밑이 그을리고 금이 가며, 호령마다 고리 셋이 밀려 나가고 돌이 튄다. 금은 달아올랐다가 천천히 식는다
kind('zf_quake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 발밑이 꺼지고, 호령마다 풀과 흙이 부챗살로 쓸린 자국이 남는다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, R = 46, i, q, age, last = p.at.length ? t - p.at[p.at.length - 1] : -1, hot = last < 0 ? 0.3 : 1 - u01((last - 0.7) / 2.8), end = u01((p.dur - t) / 0.9); g.globalAlpha *= Math.min(1, t * 10) * end; y += 5; G.soft(g, x, y, R * 1.5 * out(u01(t / 0.25)), '#0e0908', 0.7, 0.5);
  if (p.at.length) { for (i = 0; i < 34; i++) { var an = (i + 0.7 * hs(i, 3)) / 34 * TAU, r0 = 44 + 30 * hs(i, 5), r1 = r0 + (12 + 26 * hs(i, 7)) * out(u01((t - p.at[0]) / 0.2)); B.rib(g, [[x + cos(an) * r0, y + sin(an) * r0 * 0.48], [x + cos(an) * (r0 + r1) / 2, y + sin(an) * (r0 + r1) * 0.24], [x + cos(an) * r1, y + sin(an) * r1 * 0.48]], function (z) { return 1.5 * sin(PI * z); }, ['#3a2c18', i % 3 ? '#5a4828' : '#8a7448', null], 0.5); } B.crk(g, x, y, R * 1.45, 91, 0.9 * (0.4 + 0.6 * hot), hot, '#ff8a1c', zfIvory, { n: p.big && p.at.length > 1 ? 10 : 8, r0: out(u01((t - p.at[0]) / 0.14)) }); G.glow(g, x, y, R, zfGold, 0.35 * hot, 0.5); var D6 = []; for (i = 0; i < 13; i++) { var a7 = i / 13 * TAU + 0.15, r7 = 54 + 15 * hs(i, 21); D6.push([y + sin(a7) * r7 * 0.5, x + cos(a7) * r7, i]); } D6.sort(function (u, v) { return u[0] - v[0]; }); var kq = G.back(u01((t - p.at[0]) / 0.18)); D6.forEach(function (c) { var i6 = c[2]; if (i6 % 3 === 1) { g.save(); g.translate(c[1], c[0]); g.rotate((hs(i6, 23) - 0.5) * 1.3); g.scale(kq, kq); g.fillStyle = '#1a0e08'; g.fillRect(-4.6, -24, 9.2, 27); g.fillStyle = '#8a5a30'; g.fillRect(-3.2, -22.6, 6.4, 25); g.fillStyle = '#d8a468'; g.fillRect(-3.2, -22.6, 2, 25); g.fillStyle = '#1a0e08'; g.fillRect(-0.4, -20, 1.2, 15); g.restore(); } else B.rock(g, c[1], c[0] - 3, (7 + 5 * hs(i6, 25)) * (c[0] > y ? 0.65 : 1) * kq, i6 + 3, i6); }); }
  for (q = 0; q < p.at.length; q++) { age = t - p.at[q]; if (age > 1) continue; for (i = 0; i < 11; i++) { var aa = i / 11 * TAU + q, u = u01(age / 0.75); if (u >= 1) continue; var dd = 26 + (34 + 46 * hs(i, q + 3)) * u; B.rock(g, x + cos(aa) * dd, y + sin(aa) * dd * 0.48 - (22 + 30 * hs(i, q + 5)) * 4 * u * (1 - u), 2.6 + 3 * hs(i, q + 7), i, u * 7); G.soft(g, x + cos(aa) * (40 + 70 * out(u)), y + sin(aa) * (40 + 70 * out(u)) * 0.48 - 8 * u, 13 + 9 * u, '#c8b28c', 0.55 * (1 - u), 0.7); } }
} });
kind('c5zf_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 소리의 겹: 톱니처럼 떨리는 굵은 물결이 화면 끝까지 거듭 밀려 나간다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var i, j, n = p.fin ? 5 : 3, RR = p.fin ? 190 : 140; for (i = 0; i < n; i++) { var q = u01((f - i * 0.1) / 0.6); if (q <= 0 || q >= 1) continue; var r = 30 + RR * out(q), al = (1 - q) * (1 - q), P = B.tr(function (u) { var an = u * TAU, rr = r * (1 + 0.05 * (1 - q) * ((Math.round(u * 72) % 2) * 2 - 1)); return [x + cos(an) * rr, y - 10 + sin(an) * rr * 0.62]; }, 0, 1, 72); if (i % 2 === 0) B.rib(g, P, function () { return 7 * (1 - q) + 0.5; }, ['#2a1408', '#2a1408', null], 0.5 * al); B.rib(g, P, function (z) { return (4.4 * (1 - q) + 0.4) * (0.6 + 0.4 * sin(z * 40 + i)); }, ['#ff8a1c', zfGold, zfIvory], al, 1); }
} });
both('zhangfei',function(big){
  var B=S('zhangfei',big).beats,L=B[B.length-1];
  return { motion: big ? '두 번 호령해 만인을 막기' : '창을 세우고 크게 호령하기',
    cast:function(c){
      open(c,'#3a3a3a',L+1.6,'shout');
      DS.ultMotion.bindCast(c,'zfCast',zfRead,{});
      c.zfQuake=c.fx('zf_quake',{x:c.ux,y:c.uy,big:big,at:[],dur:L+4.6}); c.light(c.ux,c.uy,26,zfGold,0.45,0.3); K.G.buzz(c,14);
      if(big)c.zfDeck=c.fx('zf_bridge',{x:c.ux,y:c.uy,dur:L+0.6});
      c.zf=c.fx('zf_spear',{castState:c.zfCast,x:c.ux,y:c.uy,tid:uid(c),lx:c.ux,ly:c.uy,face:c.u&&c.u.face<0 ? -1 : 1,span:B[0],dur:L+0.8});
    },
    beat:function(c,i,fin){
      var p=c.zf,pts=[];
      if(p){p.tick=p.t;p.fin=fin;if(!fin)p.span=B[i+1]-B[i];}
      if(c.zfDeck){c.zfDeck.tick=c.zfDeck.t;c.zfDeck.fin=fin;}
      c.zfEcho=c.fx('zf_roar',{x:c.ux,y:c.uy,twice:big&&fin,pts:pts,dur:fin ? 0.8 : B[i+1]-B[i]});
      var qk=c.zfQuake; if(qk)qk.at.push(qk.t); c.fx('c5zf_sky',{x:c.ux,y:c.uy,big:big,fin:fin,dur:fin ? 1.3 : 0.8});
      c.sfx('boom').boom('quakeHit').shake(fin ? (big ? 0.45 : 0.32) : 0.22).stop(fin ? 0.07 : 0.04).light(c.ux,c.uy,44,zfGold,0.7,0.4); K.G.buzz(c,fin ? [80,40,150] : [40,30,60]);
      if(!i)c.fx('sk2_say',{x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:big ? '다 덤벼라!' : '덤벼라!',s:c.u&&c.u.face<0 ? -1 : 1,big:1,dur:0.9});
      if(fin)[0.2,0.4].forEach(function(d,j){c.at(d,function(c2){c2.shake(0.2-0.07*j);});});
      if(!i&&!c.calm)c.flash('#ffe0a0',0.06);
      c.hits(function(tx,ty){pts.push([tx*16+8,ty*16+3,Math.atan2(ty-c.uy,tx-c.ux)]);},12);
    },
    cancel:function(c){
      DS.ultMotion.cancelCast(c);
      if(c.zf)c.zf.t=c.zf.dur;
      if(c.zfDeck)c.zfDeck.t=c.zfDeck.dur;
      if(c.zfEcho)c.zfEcho.t=c.zfEcho.dur;
      if(c.zfQuake)c.zfQuake.t=c.zfQuake.dur;
    } };
});

// ── 8.9.42 뒤 (본보기와 나란히 놓고 다시 매긴 바퀴): 끝내기 뒤에 화면 위까지 쓰는 한 수와 오래 남는 자리를 영웅의 물건으로 더한다. K.w5last 는 sk2_5a.js (그림 없는 도구: 마지막 박자에 한 번 더 부른다)
kind('c5lb_oath', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 유비: 복숭아 꽃잎이 화면 위에서 끝까지 흩날리고, 깃발 자리가 금빛으로 은은하다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = Math.min(1, t * 3);
  G.glow(g, x, y + 4, 60, '#ffc848', 0.22 * cool, 0.5);
  if (V.calmN) return; G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time, 13, ['#ffb8cc', '#ffe0ea', '#ff8aa8'], V.lite ? 14 : 30, k * cool, { s: 3.6, fall: 0.5, sway: 12 });
  if (t < 1) G.glow(g, L0 + W0 / 2, top, W0 * 0.6, '#ffd890', 0.22 * (1 - t), 0.3);
} });
if (K.w5last) { 
  K.w5last('liubei', function (c) { c.fx('c5lb_oath', { x: c.ux, y: c.uy, dur: 4.4 }); });
}

kind('c5sr_ash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 붉게 물든 하늘에서 불씨 섞인 재가 오래 내린다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 2) * u01((p.dur - t) / 1.3), n = V.lite ? 14 : 38, i; G.glow(g, (S.x0 + S.x1) / 2, S.y0 - 8, S.w * 0.85, '#ff2a08', 0.38 * a, 0.5); for (i = 0; i < n; i++) { var q = (time * (0.1 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1, px = S.x0 + S.w * hs(i, 7) + 13 * sin(time * 0.9 + i * 2), py = S.y0 + (S.y1 - S.y0) * 0.78 * q, r = 1.3 + 1.9 * hs(i, 9), al = a * Math.min(1, q * 8) * Math.min(1, (1 - q) * 5); if (i % 3) { g.save(); g.globalAlpha *= 0.8 * al; g.translate(px, py); g.rotate(time + i); g.fillStyle = i % 2 ? '#4a3a38' : '#8a7a74'; g.fillRect(-r, -r * 0.5, r * 2, r); g.restore(); } else { G.glow(g, px, py, r * 3, '#ff5a14', al); G.glow(g, px, py, r * 1.1, '#ffe0a0', al); } }
} });
if (K.w5last) { K.w5last('sauron', function (c) { c.fx('c5sr_ash', { x: c.cx, y: c.cy, dur: 4.4 }); });
  }
function c5gouge(g, x, y, ang, len, w, hot, a, cool) { var ca = cos(ang), sa = sin(ang) * 0.5, nx = -sa, ny = ca * 0.5, x0 = x - ca * len, y0 = y - sa * len, x1 = x + ca * len, y1 = y + sa * len, b = len * 0.22; function lens(k) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x + nx * (b + k), y + ny * (b + k), x1, y1); g.quadraticCurveTo(x + nx * (b - k), y + ny * (b - k), x0, y0); g.fill(); } g.save(); g.globalAlpha *= a; g.fillStyle = '#140c08'; lens(w); g.fillStyle = hot; g.globalAlpha *= 0.3 + 0.7 * cool; lens(w * 0.4); g.restore(); }
kind('c5sa_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 까마귀 떼가 사방으로 흩어져 날아가고, 터진 자리에 낮은 불이 탄다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, a = Math.min(1, t * 4) * u01((p.dur - t) / 1), i, C = p.big ? null : SMF; for (i = 0; i < 5; i++) { var an = i / 5 * TAU + 0.5; B.fire(g, x + cos(an) * 29, y + 8 + sin(an) * 13, 14, 25 * a * (0.8 + 0.4 * hs(i, 3)), time + i * 0.3, i + 3, a, C, V.lite ? 3 : 4); } if (V.calmN) return; B.smoke(g, x, y - 8, 74, 120, time, 11, p.big ? ['#140e0c', '#5a4034'] : ['#140c22', '#5a3a8a'], 0.45 * a, V.lite ? 5 : 11);
  for (i = 0; i < (V.lite ? 5 : 12); i++) { var q = u01((t - 0.05 - 0.05 * i) / (1.7 + 0.9 * hs(i, 5))); if (q <= 0 || q >= 1) continue; var s = i % 2 ? 1 : -1, px = x + s * (12 + 150 * q * (0.6 + 0.6 * hs(i, 7))), py = y - 22 - 130 * q * (0.5 + 0.6 * hs(i, 9)) + 9 * sin(q * 9 + i); smRaven(g, px, py, 0.85 + 0.45 * hs(i, 11), s, time * 17 + i * 2, Math.min(1, q * 8) * Math.min(1, (1 - q) * 4)); }
} });
if (K.w5last) { K.w5last('saruman', function (c, big) { c.fx('c5sa_smoke', { x: c.smx, y: c.smy, big: big, dur: 4.2 }); });
  
  }
})();
