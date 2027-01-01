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
function kind(name, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 자리를 주지 않고 부르면 (시험) 조각의 칸에서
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
kind('gm_axe',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){
  var big=p.big,calm=V.calmN,lite=V.lite||V.fxK<1,first=p.i<0,fin=p.fin,wind=p.wind;
  var t=p.t-p.tick,u=u01(t/p.span),up=first ? 1 : out((u-0.29)*2.28),drop=u01((u-(wind ? 0.67 : 0.52))/(wind ? 0.33 : 0.48));
  var a=1.75-(wind ? 2.15 : 1.79)*up*(1-drop*drop),z=big ? 0.97 : 0.84;
  var hop=first&&big ? 4*u*(1-u) : 0,turn=p.i%2===0 ? 1 : -1,i;
  if(first)a=big ? -0.18+1.93*u*u : a-0.48*sin(u*PI);
  if(wind||fin)z*=1+0.25*(fin ? 1 : up);
  if(fin)a=1.89-0.1*out(u);
  if(calm)a=fin ? 1.42 : 0.82+(a-0.6)*0.33;
  var alpha=fin ? 1-u*u : u01(p.t*15),heat=big ? '#ff672c' : '#df8428';
  g.save();
  // 직선의 왼쪽과 오른쪽을 번갈아 찍고, 끝나기 전에는 더 높이 치켜든다.
  gyAim(g,x,y-1-hop*(calm ? 2 : 14),p.a);
  g.translate(5+Math.min(16,p.len*0.24)*(first ? out(u)*0.25+hop*(calm ? 0.2 : 2.12-0.82*u) : fin ? 0.45 : 0.25+0.12*p.i),fin ? 4 : turn*2);
  g.scale(z,z);
  var sweep=first ? 0.4+u*0.6 : 1-u,arc=a-PI/2+0.23;
  g.globalAlpha=alpha*(calm ? 0.38 : 0.82);
  luArc(g,35,1,arc,2.35*sweep,11,'#8e3526');
  luArc(g,35,1,arc,2.1*sweep,7,heat);
  luArc(g,35,1,arc,1.8*sweep,2,'#fff49a');
  if(big&&!lite&&!calm)luArc(g,39,1,arc-0.32,1.65*sweep,1.5,'#ffb14e');
  g.globalAlpha=alpha;g.rotate(a);
  g.fillStyle='#21162a';g.fillRect(-2.5,-34,5,40);
  g.fillStyle='#af4a25';g.fillRect(-1.5,-30,3,35);
  g.fillStyle='#f48b37';g.fillRect(0,-30,1,34);
  g.fillStyle='#ffce67';
  for(i=-20;i<=5;i+=5)g.fillRect(-2,i,4,1.4);
  gmBlade(g);
  g.scale(big ? -1 : -0.56,1);
  gmBlade(g);
  gyPoly(g,'#6c2118',[0,-33,4,-28,0,-23,-4,-28]);
  gyPoly(g,big ? '#ffe658' : '#7af2f5',[0,-32,2.5,-28,0,-24,-2.5,-28]);
  g.restore();
  // 날이 닿은 짧은 순간에만 실제 맞은 자리에서 쇳빛이 갈린다.
  if(first||calm||t>0.12)return;
  for(i=0;i<p.pts.length&&i<4;i++){
    g.save();g.translate(p.pts[i][0],p.pts[i][1]);g.rotate(p.a+turn*0.65);
    g.globalAlpha=1-u01(t/0.125);g.scale(fin ? 0.95 : 0.78,0.75);
    gyPoly(g,heat,[-15,0,-2,-2,0,-7,2,-1,16,0,3,2,0,7,-2,2]);
    gyPoly(g,'#fffaac',[-12,0,1,-1,12,0,1,1]);g.restore();
  }
}});
kind('gm_crack',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var q=out(f*4),big=p.big,a=u01((1-f)*3),w=big ? 10 : 5,i,P=[[0,0]],n=big ? 6 : 4;
  g.translate(x,y+6);g.rotate(p.a);
  for(i=1;i<=12;i++)P.push([p.len*(i-0.91*hs(i,26))/12,(i%2 ? 1 : -1)*hs(i,42)*(big ? 6 : 3)]);
  P.push([p.len,0]);
  g.save();g.globalAlpha=a;
  if(q<1){g.beginPath();g.rect(-5,-25,5+p.len*q,50);g.clip();}
  if(big&&!(V.lite||V.fxK<1)){
    for(i=3;i<12;i+=4){
      var j=P[i][0];
      gyPoly(g,'#2d1726',[j-3,2,j+5,10,j+3,11,j+10,19,j+8,12,j+11,11,j+2,1]);
    }
  }
  path(g,P,'#271726',w+2,a);path(g,P,'#ae4122',w,a);
  path(g,P,big ? '#ff7624' : '#ffb048',w*0.64,a*(1-f*f));path(g,P,'#fff692',2,a*(1-f));g.restore();
  if(V.calmN)n=0;else if(V.lite||V.fxK<1)n=4;
  for(i=0;i<n;i++){
    var u=u01((f-i*0.018)*1.6),h=4*u*(1-u),s=i%2 ? -1 : 1,r=hs(i,18);
    if(!u||q<(i+1)/(n+1))continue;
    g.save();g.translate((i+1)*p.len/(n+1),s*(4+out(u)*(5+r*7)));
    g.rotate(-p.a);g.translate(0,-h*(big ? 12+r*14 : 4+r*6));g.rotate(s*u*3);
    g.globalAlpha=a;var z=(big ? 1 : 0.6)*(0.58+r*0.6);g.scale(z,z);
    gyPoly(g,'#321d2d',[-6,-3,2,-5,6,-2,4,4,-4,3]);
    gyPoly(g,'#a85a3a',[-5,-2,1,-4,5,-2,0,0,-3,0]);
    gyPoly(g,big ? '#ffbf3c' : '#d68b4e',[-4,1,0,1,5,-1,3,3]);g.restore();
  }
}});
// 8.9.32 다듬기 (붓은 K.G): 달릴 길이 먼저 그을리고, 찍을 때마다 쇳불이 튄다. 마지막 내리찍기에 갈라진 틈이 달아올라 고리와 돌이 튀고, 틈의 불빛이 천천히 식는다
kind('gm_trail',{L:0,ink:true,draw:function(g,p,f,time,V){
  var G=K.G,P=p.pts,n=P&&P.length;if(!G||!n||V.calmN)return;
  var t=p.t,i,q,age,k,fin=p.fat!=null?t-p.fat:-1,cool=fin>0.4?1-u01((fin-0.4)/1.6)*0.85:1,x0=P[0][0],y0=P[0][1],x1=P[n-1][0],y1=P[n-1][1];
  g.globalAlpha*=Math.min(1,t*9)*u01((p.dur-t)/0.6);
  for(i=0;i<n;i++){k=out(u01((t-i*0.03)/0.2));G.soft(g,P[i][0],P[i][1],14*k,'#140a06',0.6,0.55);}
  G.glow(g,p.sx,p.sy,18,'#ff8a3a',0.3*(fin<0?1:cool),0.5);
  for(q=0;q<p.at.length;q++){age=t-p.at[q];if(age<0||age>0.5)continue;k=age/0.5;i=Math.min(n-1,q);
    G.ring(g,P[i][0],P[i][1],4+18*out(k),'#ffb048',(1-k)*(1-k),{w:2});if(!V.lite){G.sparks(g,P[i][0],P[i][1]-8,k,q+3,'#fff692',{n:7,r:20,up:0.8,len:6});G.puff(g,P[i][0],P[i][1]+4,k,q+7,'#c9b79a',0.5,{n:3,r:10,s:6,rise:6,flat:1});}}
  if(fin>=0){
    G.streak(g,x0,y0+1,x1,y1+1,2+2.4*cool,p.big?'#ff5a1c':'#ff8a3a',0.25+0.7*cool);G.streak(g,x1,y1+1,x0,y0+1,2+2*cool,'#ffb048',0.5*cool);
    for(i=0;i<n;i++)G.glow(g,P[i][0],P[i][1],15,'#ff6a20',0.45*cool,0.5);
    for(i=0;i<3;i++){q=u01((fin-i*0.09)/0.6);if(q>0&&q<1)G.ring(g,x1,y1,8+(p.big?70:52)*out(q),i?'#ffb048':'#fff692',(1-q)*(1-q),{w:(5-i)*(1-q)+1});}
    if(fin<0.16)G.glow(g,x1,y1-6,40,'#fff692',(1-fin/0.16)*0.7);
    if(!V.lite){if(fin<0.6)G.debris(g,x1,y1,fin/0.6,5,'#8a5a3a',{n:p.big?14:9,r:44,h:26,s:3,dark:'#2d1726'});G.embers(g,(x0+x1)/2,(y0+y1)/2+8,Math.abs(x1-x0)+30,Math.abs(y1-y0)+50,time*1.5,9,'#ffb048',p.big?14:9,cool);
      for(i=0;i<n;i+=2)G.puff(g,P[i][0],P[i][1]+3,u01((fin-0.05*i)/1.8),i+9,'#c9b79a',0.6,{n:2,r:10,s:8,rise:10,flat:1});}
  }
}});
both('gimli',function(big){var B=S('gimli',big).beats;
  return { motion: big ? '던져져서 도끼를 일곱 번 휘두르기' : '도끼를 치켜들고 달려가 내리찍기',
    cast:function(c){
      open(c,'#c87a3a',B[B.length-1]+1.6,'swoosh');if(big)c.pose('back',B[0]-0.1,2);
      var T=c.tiles||[];if(T.length)c.gmT=c.fx('gm_trail',{x:T[0][0],y:T[0][1],x1:T[T.length-1][0],y1:T[T.length-1][1],sx:c.ux*16+8,sy:c.uy*16+8,pts:T.map(function(q){return[q[0]*16+8,q[1]*16+8];}),big:big,at:[],dur:B[B.length-1]+2.6});
      K.G.buzz(c,14);
      c.gm=c.fx('gm_axe',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16,big:big,i:-1,tick:0,span:B[0],dur:B[B.length-1]+0.55});
    },
    beat:function(c,i,L){
      var p=c.gm,pts=[];
      if(p){p.tick=p.t;p.i=i;p.span=L ? 0.38 : B[i+1]-B[i];p.wind=i===B.length-2;p.fin=L;p.pts=pts;}
      var tr=c.gmT;if(tr){tr.at.push(tr.t);if(L)tr.fat=tr.t;}
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big?0.45:0.34) : 0.16);K.G.buzz(c,L?[80,40,150]:22);
      if(L){c.fx('gm_crack',{x:c.ux,y:c.uy,a:c.ang,len:c.tiles.length*16+8,big:big,dur:1});c.stop(0.07).boom('quakeHit').flash('#fff692',0.07).wash('#ff6a20',0.06,0.7).light(c.cx,c.cy,44,'#ffb048',0.8,0.5);[0.22,0.44].forEach(function(d,j){c.at(d,function(c2){c2.shake(0.2-0.07*j);});});}
      else c.stop(0.02);
      c.hits(function(tx,ty){pts.push([tx*16+8,ty*16+6]);c.burst(tx,ty-0.3,['#c8ccd4','#c87a3a','#1a1008'],L ? 6 : 3,{spd:60,up:30,life:0.4});},6);
    },
    cancel:function(c){if(c.gm)c.gm.t=c.gm.dur;if(c.gmT)c.gmT.t=c.gmT.dur;}
  };
});

// ── 프로도 (8.9.32 다듬기, 붓은 K.G): 푸르게 빛나는 짧은 칼의 굵은 호, 잿빛으로 가라앉는 둘레, 안개가 되어 사라졌다 다른 자리에 나타나는 작은 몸. 각성은 손끝의 붉은 금빛 고리 ──
var FO = { b: '#7ab8e8', bl: '#e8f4ff', bd: '#1c4a8a', g: '#8a9098', gd: '#22262e', r: '#ff4a2a', y: '#ffd080' };
kind('fr_form', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 변신 동안: 잿빛 안개가 몸을 감싸 돌고 칼끝이 푸르게 빛난다
  var G = K.G, o = follow(V, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.4), t = V.calmN ? 0 : time, w = V.vu && V.vu[p.tid], i, an;
  if (w) w.alpha = 0.55 + 0.15 * sin(t * 3);      // 흐린 몸
  if (f > 0.97 && w) w.alpha = 1;
  if (!G) return; g.globalAlpha *= a;
  G.soft(g, o[0], o[1] + 6, 15, FO.gd, 0.4, 0.5);
  for (i = 0; i < (V.calmN || V.lite ? 3 : 6); i++) { an = t * 0.9 + i / 6 * TAU; G.soft(g, o[0] + cos(an) * 10, o[1] - 8 + sin(an) * 5, 6.5, i % 2 ? FO.g : '#c4c8d0', 0.3, 1); }
  G.orb(g, o[0] + 7, o[1] - 12, 2 + 0.6 * sin(t * 6), FO.b, 0.9); if (!V.calmN) G.flare(g, o[0] + 7, o[1] - 12, 6, FO.bl, 0.5 + 0.4 * sin(t * 6), 0.3);
} });
kind('fr_blade', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 박자의 칼빛 (한 조각이 모두): 제 둘레를 도는 푸른 호와 맞은 자리의 짧은 반달
  var G = K.G; if (!G) return; var P = p.pts, j;
  var RR = p.fin ? 40 : 34;
  G.slash(g, x, y - 6, p.an + 2.6 * p.s, RR, f, FO.bd, { arc: 5.4, w: 0.5, sq: 0.55, dir: p.s, stay: 0.5, tail: 0.6 });
  G.slash(g, x, y - 6, p.an + 2.6 * p.s, RR, f, FO.b, { arc: 5.2, w: 0.34, sq: 0.55, dir: p.s, stay: 0.5, tail: 0.6 }); G.slash(g, x, y - 6, p.an + 2.6 * p.s, RR, f, FO.bl, { arc: 5, w: 0.12, sq: 0.55, dir: p.s, stay: 0.5, tail: 0.6 });
  if (f < 0.62 && G.blade) { var hh = p.an + 2.6 * p.s + p.s * 5.4 * (out(u01(f / 0.5)) - 0.5), ba = Math.atan2(sin(hh) * 0.55, cos(hh)); g.save(); g.globalAlpha *= 1 - u01((f - 0.5) / 0.12); G.glow(g, x + cos(hh) * 24, y - 6 + sin(hh) * 13, 15, FO.b, 0.7); G.blade(g, x + cos(hh) * 6, y - 6 + sin(hh) * 3.3, ba, p.fin ? 30 : 25, p.fin ? 3 : 2.5, FO.bl, { guard: '#c8d8f0', hilt: '#3a4a6a' }); g.restore(); }      // 푸르게 빛나는 짧은 칼이 호의 앞머리를 따라 돈다
  for (j = 0; j < P.length; j++) { G.slash(g, P[j][0], P[j][1] - 8, p.an + j, 11, f, FO.bl, { arc: 2.6, w: 0.34, dir: j % 2 ? 1 : -1, stay: 0.5 }); if (f < 0.4) G.flare(g, P[j][0], P[j][1] - 8, 8, FO.bl, 1 - f / 0.4, 0.5); if (!V.lite) G.sparks(g, P[j][0], P[j][1] - 8, f, j + 3, FO.bl, { n: 4, r: 13, up: 0.5, len: 4 }); }
} });
kind('fr_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 손끝에서 붉게 달아오르는 작은 금빛 고리 (어두운 테 · 금 · 밝은 면), 무게에 눌린 붉은 빛
  var G = K.G; if (!G) return; var o = follow(V, p), a = fade(f, 0.12, 0.25), t = V.calmN ? 0 : time, px = o[0] + p.s * 9, py = o[1] - 22 + sin(t * 2.4) * 1.6, r = 8.4, A = p.at || [], i, q;
  g.globalAlpha *= a;
  G.glow(g, px, py, 30 + 5 * sin(t * 5), FO.r, 0.55); G.glow(g, px, py, 15, FO.y, 0.7);
  for (i = 0; i < A.length; i++) { q = u01((p.t - A[i]) / 0.5); if (q < 1) { G.ring(g, o[0], o[1] + 5, 8 + 46 * out(q), FO.r, (1 - q) * (1 - q), { w: 5 * (1 - q) + 1 }); G.ring(g, px, py, r + 16 * out(q), FO.y, (1 - q) * 0.9, { w: 2 }); } }      // 박자마다 반지가 울리고 그 무게가 땅을 누른다
  g.save(); g.translate(px, py); g.rotate(0.3 * sin(t * 1.7)); g.scale(1, 0.62); g.lineWidth = 6; g.strokeStyle = '#2a1408'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = 4; g.strokeStyle = '#c89020'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = 1.6; g.strokeStyle = '#ffe9a0'; g.beginPath(); g.arc(0, -0.8, r, 3.3, 6.1); g.stroke(); g.lineWidth = 0.9; g.strokeStyle = FO.r; g.beginPath(); g.arc(0, 0, r - 1.6, 0.3, 2.8); g.stroke(); g.restore();
  if (!V.calmN && !V.lite) G.embers(g, px, py + 4, 16, 26, t * 1.5, 7, FO.y, 5, 0.9);
} });
kind('fr_veil', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 가라앉는 잿빛: 발밑에서 번지는 어두운 안개와 조여 드는 고리. 사라지는 순간 안개가 오므라들었다 흩어진다
  var G = K.G; if (!G) return; var t = p.t, R = p.big ? 64 : 44, k = V.calmN ? 1 : out(u01(t / 0.35)), fin = p.fat != null ? t - p.fat : -1, a = Math.min(1, t * 8) * u01((p.dur - t) / 0.8), i, an, q;
  g.globalAlpha *= a; y += 4;
  G.soft(g, x, y, R * 1.4 * k, FO.gd, 0.75, 0.55); G.soft(g, x, y, R * 0.9 * k, '#10141a', 0.55, 0.55);
  if (p.big) G.glow(g, x, y, R * 0.8, FO.r, 0.18 + 0.08 * sin(time * 3), 0.5);
  G.ring(g, x, y, R * k * (fin < 0 ? 1 : 1 - 0.7 * out(u01(fin / 0.3))), p.big ? '#c4a890' : '#c4c8d0', 0.4 * (fin < 0 ? 1 : 1 - u01(fin / 0.5)), { w: 1.4 });
  if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 10); i++) { an = i / 10 * TAU + time * 0.4; q = R * (0.5 + 0.5 * hs(i, 3)) * k; G.soft(g, x + cos(an) * q, y + sin(an) * q * 0.5 - 3, 10 + 5 * hs(i, 5), i % 2 ? FO.g : '#5a6068', 0.32, 0.6); }
  if (fin >= 0 && fin < 0.8 && !V.calmN) { q = fin / 0.8; G.puff(g, x, y - 8, q, 5, '#c4c8d0', 0.8, { n: 9, r: 26, s: 10, rise: 16 }); G.ring(g, x, y, 6 + 50 * out(q), FO.bl, (1 - q) * (1 - q), { w: 3 * (1 - q) + 1 }); if (q < 0.3) G.flare(g, x, y - 10, 16, FO.bl, 1 - q / 0.3, 0.4); }
} });
kind('fr_gone', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 마지막 칼빛이 푸른 십자로 번쩍이고, 몸이 있던 자리에 잿빛 안개 기둥이 섰다가 흩어진다. 옮겨 간 자리에는 안개가 모여든다
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, o = follow(V, p), i, q, top = V.cam.y - 14, k;
  if (t < 0.4) { k = 1 - t / 0.4; G.streak(g, x - 44, y - 8, x + 44 * out(t / 0.12), y - 8, 3, FO.b, k); G.streak(g, x, y - 46, x, y - 8 + 38 * out(t / 0.12), 3, FO.bl, k); G.flare(g, x, y - 8, 20, FO.bl, k, 0.2); }
  if (t < 0.6) { k = 1 - t / 0.6; G.pillar(g, x, y + 4, (p.big ? 28 : 22) * k, y + 4 - top, p.big ? '#7a1408' : FO.bd, 0.7 * k); G.pillar(g, x, y + 4, (p.big ? 17 : 13) * k, y + 4 - top, p.big ? FO.r : FO.b, 0.85 * k); G.pillar(g, x, y + 4, 5 * k, y + 4 - top, p.big ? FO.y : FO.bl, 0.9 * k); }      // 끝내기의 세 겹 기둥 (각성은 반지의 붉은 금빛)
  for (i = 1; i < 3; i++) { q = u01((t - i * 0.09) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y + 4, 8 + (p.big ? 70 : 52) * out(q), i === 1 ? (p.big ? FO.y : FO.bl) : (p.big ? FO.r : FO.b), (1 - q) * (1 - q), { w: (6 - i * 1.6) * (1 - q) + 1 }); }
  if (t < 0.9) { q = t / 0.9; G.pillar(g, x, y + 4, 12 * (1 - q), (y - top) * 0.7, '#c4c8d0', 0.5 * (1 - q)); G.puff(g, x, y - 10, q, 3, '#c4c8d0', 0.85, { n: V.lite ? 6 : 11, r: 30, s: 11, rise: 24 }); G.ring(g, x, y + 4, 8 + (p.big ? 70 : 52) * out(q), FO.bl, (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 }); }
  if (t > 0.15 && (Math.abs(o[0] - x) > 6 || Math.abs(o[1] - y) > 6)) { q = u01((t - 0.15) / 0.6); for (i = 0; i < (V.lite ? 4 : 8); i++) { var an = i / 8 * TAU + q * 2; G.soft(g, o[0] + cos(an) * 26 * (1 - q), o[1] - 8 + sin(an) * 14 * (1 - q), 8, i % 2 ? FO.g : '#c4c8d0', 0.6 * (1 - q * 0.5), 1); } G.ring(g, o[0], o[1] + 4, 30 * (1 - out(q)) + 4, FO.b, 0.8 * (1 - q), { w: 1.6 }); if (q > 0.7) G.flare(g, o[0], o[1] - 10, 12, FO.bl, (1 - q) / 0.3, 0.4); }
} });
both('frodo', function (big) { var Z = last('frodo', big);
  return { motion: big ? '반지의 무게로 세상이 잿빛에' : '흐린 몸이 되어 자리를 옮기기',
    cast: function (c) { var s = c.u && c.u.face < 0 ? -1 : 1; open(c, '#7ab8e8', Z + 1.2, 'dark'); c.wash('#6a7078', 0.3, Z + 0.8); c.frV = c.fx('fr_veil', { x: c.ux, y: c.uy, big: big, dur: Z + 2 }); if (big) c.frR = c.fx('fr_ring', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: s, at: [], dur: Z + 0.6 }); K.G.buzz(c, big ? [14, 70, 14] : 14); },
    cancel: function (c) { if (c.frV) c.frV.t = c.frV.dur; if (c.frR) c.frR.t = c.frR.dur; },
    beat: function (c, i, L) { var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#7ab8e8', '#e8f4ff'], 4, { spd: 60, up: 20, life: 0.4 }); }, 6);
      c.fx('fr_blade', { x: c.ux, y: c.uy, an: i * 1.7 + (c.dx < -0.01 ? PI : 0), s: i % 2 ? -1 : 1, pts: pts, fin: L, dur: 0.5 }); if (c.frR) c.frR.at.push(c.frR.t);
      c.sfx('slash').light(c.ux, c.uy, 34, FO.b, 0.6, 0.25).shake(L ? 0.3 : 0.18).stop(L ? 0.05 : 0.03); K.G.buzz(c, L ? [60, 30, 100] : 24);
      if (L) { if (c.frV) c.frV.fat = c.frV.t; c.fx('fr_gone', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, big: big, dur: 1.1 }); c.flash(FO.bl, 0.07).wash(FO.b, 0.05, 0.6).shake(big ? 0.4 : 0.32).stop(0.06); K.G.buzz(c, [80, 40, 150]); } } };
});

// ── 사우론 (8.9.32 다듬기, 붓은 K.G): 하늘에 뜬 불타는 눈 (얼굴 없이 눈 하나), 땅을 훑는 붉은 빛, 탑이 솟는 순간 내리꽂히는 눈빛과 불의 고리 ──
var SR = { r: '#ff5a1a', d: '#3a0604', y: '#ffd080', k: '#0c0404', g: '#ffb020' };
kind('sr_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 그을린 땅과 훑는 빛. 탑이 솟으면 불의 고리가 퍼지고 금이 붉게 식는다
  var G = K.G; if (!G) return; var t = p.t, R = 42, k = V.calmN ? 1 : out(u01(t / 0.3)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.5 ? 1 - u01((fin - 0.5) / 1.8) * 0.85 : 1, an, i, q, sx, sy;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.7); y += 4;
  G.soft(g, x, y, R * 1.45 * k, SR.k, 0.82, 0.55); G.soft(g, x, y, R * 0.95 * k, SR.k, 0.6, 0.55);
  G.glow(g, x, y, R * 1.15 * k, SR.r, (0.25 + 0.1 * sin(time * 6)) * cool, 0.5);
  G.ring(g, x, y, R * k, SR.r, 0.5 * cool, { w: 1.6 });
  if (fin < 0 && !V.calmN) { an = -PI / 2 + t * 5.2; sx = x + cos(an) * R * 0.62; sy = y + sin(an) * R * 0.3; G.glow(g, sx, sy, 20, SR.r, 0.7, 0.5); G.glow(g, sx, sy, 9, SR.y, 0.8, 0.5); }      // 눈이 훑는 자리
  if (fin >= 0) {
    G.crack(g, x, y - 4, R * (0.45 + 0.5 * out(u01(fin / 0.2))), 4, 0.95, SR.r); if (p.big) G.crack(g, x, y - 4, R * 1.05, 11, 0.8 * cool, SR.g);
    for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 8 + R * 1.6 * out(q), i === 1 ? SR.y : SR.r, (1 - q) * (1 - q), { w: (6 - i * 1.5) * (1 - q) + 1 }); }
    if (!V.calmN) {
      q = fin < 0.15 ? fin / 0.15 : 1 - G.io(u01((fin - 0.5) / 0.9));
      for (i = 0; i < (V.lite ? 6 : 12); i++) { an = i / 12 * TAU; if (sin(an) < 0.2 || !V.lite) G.fire(g, x + cos(an) * R * 0.95, y + sin(an) * R * 0.48, 9, (p.big ? 30 : 22) * q * (0.7 + 0.5 * hs(i, 3)), time, i + 3, 0.9 * Math.min(1, q * 1.5)); }      // 불의 고리
      if (!V.lite) { if (fin < 0.55) G.debris(g, x, y, fin / 0.55, 6, '#3a2a28', { n: 12, r: R * 1.3, h: 22, s: 2.8 }); G.embers(g, x, y + R * 0.4, R * 2.1, R * 1.6, time * 1.4, 9, SR.g, p.big ? 16 : 10, cool); }
    }
    if (p.big && fin < 2.2) { q = u01(fin / 0.35); G.ring(g, x, y, R * (1.5 - 0.5 * out(q)), SR.g, 0.85 * cool, { w: 3.2 }); }      // 조여 드는 금빛 고리 하나
  }
} });
kind('sr_eye', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = fade(f, 0.12, 0.25), t = V.calmN ? 0 : time, fin = p.fat != null ? p.t - p.fat : -1, flare = fin >= 0 ? 1 - u01(fin / 0.5) : 0, op = (V.calmN ? 1 : G.back(u01(p.t / 0.3))) * (1 + 0.25 * flare), k = (p.big ? 1.3 : 1) , ey = y - 44, i, an, r, gy = y + 4;
  g.globalAlpha *= a;
  if (fin >= 0 && fin < 0.6) { G.beam(g, x, ey, x, gy - 4, (p.big ? 6 : 4.5) * (1 - fin / 0.6), SR.r, 1 - fin / 0.6, time); G.glow(g, x, gy - 6, 34, SR.y, (1 - fin / 0.6) * 0.8); }      // 내리꽂히는 눈빛
  else if (fin < 0 && !V.calmN) { an = -PI / 2 + p.t * 5.2; G.beam(g, x, ey, x + cos(an) * 26, gy + sin(an) * 13, 1.2, SR.r, 0.55, time); }
  g.translate(x, ey); g.scale(k, k);
  G.glow(g, 0, 0, 46, SR.r, 0.5 + 0.3 * flare); G.glow(g, 0, 0, 26, SR.g, 0.6);
  g.save(); g.globalCompositeOperation = 'lighter';      // 눈가에서 일렁이는 불꽃
  for (i = 0; i < 14; i++) { an = i / 14 * TAU + t * 0.5; r = (25 + 7 * sin(t * 6 + i * 1.7)) * (1 + 0.3 * flare); g.globalAlpha = a * 0.55; g.fillStyle = i % 2 ? SR.r : SR.g; g.beginPath(); g.moveTo(cos(an - 0.16) * 19, sin(an - 0.16) * 8.5 * op); g.quadraticCurveTo(cos(an) * r * 0.8, sin(an) * r * 0.5 - 3, cos(an + 0.1) * r, sin(an + 0.1) * r * 0.58 - 4); g.lineTo(cos(an + 0.22) * 19, sin(an + 0.22) * 8.5 * op); g.fill(); }
  g.restore(); g.globalAlpha = a;
  [[28, 15, SR.d], [26, 13, SR.r], [20, 9.5, SR.g], [13, 6.5, SR.y]].forEach(function (q) { g.fillStyle = q[2]; g.beginPath(); g.moveTo(-q[0], 0); g.quadraticCurveTo(0, -q[1] * op * 1.5, q[0], 0); g.quadraticCurveTo(0, q[1] * op * 1.5, -q[0], 0); g.fill(); });
  g.fillStyle = SR.k; g.beginPath(); g.ellipse(0, 0, 2.6 + 1.2 * flare, 9.5 * op, 0, 0, TAU); g.fill();
  g.fillStyle = '#fff6d8'; g.beginPath(); g.ellipse(-5, -2.5 * op, 2.2, 1.1, -0.4, 0, TAU); g.fill();
} });
kind('sr_glare', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 탑이 노려볼 때: 꼭대기의 눈빛과 퍼지는 붉은 고리
  var G = K.G; if (!G) return; var R = (p.r + 0.4) * 16, a = 1 - f;
  G.ring(g, x, y + 4, R * out(f), SR.r, a * a, { w: 3 * a + 1 }); G.glow(g, x, y + 4, R * 0.9, SR.r, 0.3 * a, 0.5);
  G.orb(g, x, y - 44, 5 + 4 * a, SR.r, a); if (f < 0.5) G.flare(g, x, y - 44, 12, SR.y, 1 - f / 0.5, 0.3);
} });
both('sauron', function (big) {
  return { motion: big ? '더 높은 탑의 눈이 땅을 훑기' : '눈의 탑을 세워 노려보기',
    cast: function (c) { open(c, '#ff5a1a', 2.4, 'dark'); if (big) c.wash('#5a0a04', 0.12, 1.6); K.G.buzz(c, [14, 60, 14]); },
    mark: function (c, e) { c.srG = c.fx('sr_ground', { x: c.cx, y: c.cy, big: big, dur: e.dur + 3 }); c.srE = c.fx('sr_eye', { x: c.cx, y: c.cy, big: big, dur: e.dur + 1.5 }); },
    cancel: function (c) { if (c.srG) c.srG.t = c.srG.dur; if (c.srE) c.srE.t = c.srE.dur; },
    beat: function (c) { if (c.srG) c.srG.fat = c.srG.t; if (c.srE) c.srE.fat = c.srE.t;
      c.sfx('boom').boom('fireRoar').flash(SR.y, 0.08).wash(SR.r, 0.08, 0.8).shake(big ? 0.45 : 0.34).stop(0.07).light(c.cx, c.cy, 50, SR.r, 0.8, 0.6); K.G.buzz(c, [80, 40, 150]);
      [0.25, 0.5].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#ff5a1a', '#120808', '#ffd080'], 5, { spd: 50, up: 30, life: 0.4 }); }, 8); } };
});

// ── 보로미르 (8.9.32 다듬기, 붓은 K.G): 상아빛 큰 뿔나팔, 앞으로 굵게 퍼지는 세 겹 소리 물결, 싸움터를 넘어가는 금빛 고리. 각성은 뒤에 하얀 성벽이 선다 ──
var BO = { i: '#efe2c0', id: '#a88c5a', il: '#fffaf0', y: '#e8c86a', yl: '#fff4d0', k: '#1c140a' };
kind('br_horn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var o = follow(V, p), a = fade(f, 0.05, 0.2), t = p.t, i, n = p.big ? 5 : 3, blow = p.bat != null ? t - p.bat : -1, hx = o[0] + 3 * p.s, hy = o[1] - 12, q, R, mx = hx + p.s * 22, my = hy - 9, an = p.s > 0 ? -0.18 : PI + 0.18;
  g.globalAlpha *= a;
  G.soft(g, o[0], o[1] + 6, 28, '#14100a', 0.5, 0.5); G.glow(g, o[0], o[1] + 6, 30, BO.y, 0.3, 0.5);
  if (blow >= 0) {
    for (i = 0; i < n; i++) { q = u01(blow * 1.5 - i * 0.14); if (q <= 0 || q >= 1) continue; R = 10 + q * (p.big ? 84 : 64);      // 앞으로 퍼지는 소리 물결: 어두운 금 · 금 · 흰 심
      G.slash(g, mx - cos(an) * R * 0.2, my, an, R, 0.5, BO.id, { arc: 1.9, w: 0.2 * (1 - q) + 0.05, stay: 0.01, lag: 0, tail: 0.02 }); g.save(); g.globalAlpha *= 1 - q; G.slash(g, mx - cos(an) * R * 0.2, my, an, R, 0.5, i % 2 ? BO.yl : BO.y, { arc: 1.8, w: 0.13, stay: 0.01, lag: 0, tail: 0.02 }); g.restore(); }
    for (i = 0; i < 3; i++) { q = u01((blow - i * 0.12) / 0.9); if (q > 0 && q < 1) G.ring(g, o[0], o[1] + 6, 10 + 150 * out(q), i % 2 ? BO.yl : BO.y, (1 - q) * (1 - q), { w: (5 - i) * (1 - q) + 1 }); }
    if (blow < 0.2) G.glow(g, mx, my, 34, BO.yl, (1 - blow / 0.2) * 0.8);
  }
  g.save(); g.translate(hx, hy); g.scale(p.s * 1.05, 1.05); g.rotate(-0.3 - (blow >= 0 && blow < 0.3 ? 0.12 * sin(blow / 0.3 * PI) : 0)); g.transform(1, 0, -0.18, 1, 0, 0);      // 뿔나팔: 어두운 테 · 상아빛 · 밝은 면, 금테 둘
  g.fillStyle = BO.k; g.beginPath(); g.moveTo(-1, -2.2); g.quadraticCurveTo(10, -7.4, 19, -11); g.lineTo(21.4, 4.4); g.quadraticCurveTo(10, 3.4, -1, 3.2); g.closePath(); g.fill();
  g.fillStyle = BO.id; g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(10, -6, 18, -9); g.lineTo(20, 3); g.quadraticCurveTo(10, 2, 0, 2); g.closePath(); g.fill();
  g.fillStyle = BO.i; g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(10, -6, 18, -9); g.lineTo(19, -2); g.quadraticCurveTo(10, -1, 0, 0.6); g.closePath(); g.fill();
  g.fillStyle = BO.il; g.beginPath(); g.moveTo(2, -1.4); g.quadraticCurveTo(10, -5.2, 16, -7.6); g.lineTo(16.2, -6.2); g.quadraticCurveTo(10, -3.8, 2, -0.6); g.fill();
  g.fillStyle = '#8a6a1a'; g.fillRect(5, -3.4, 2, 5.6); g.fillRect(12, -5.6, 2, 8.6); g.fillStyle = BO.y; g.fillRect(5, -3.4, 2, 2.4); g.fillRect(12, -5.6, 2, 3.6); g.fillStyle = BO.k; g.fillRect(19, -10.6, 2.2, 14.6); g.fillStyle = BO.y; g.fillRect(19.4, -10, 1.4, 13.4);
  g.restore();
  if (!V.lite && !V.calmN) G.embers(g, o[0], o[1] + 8, 70, 50, time, 9, BO.yl, 8, 0.9);
} });
kind('br_wall', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하얀 성 (8.9.33 다시 그림): 네모 덩어리 벽 대신 빛으로 그은 성가퀴의 윤곽 한 줄과, 그 위에 솟아 나부끼는 흰 깃발 다섯
  var G = K.G; if (!G) return; var a = fade(f, 0.1, 0.3), up = V.calmN ? 1 : out(u01(p.t / 0.5)), i, j, R = 62, by = y + 2, n = 14, w = V.calmN ? 0 : time;
  g.globalAlpha *= a; G.glow(g, x, by - 30, 90, '#fff4d0', 0.3 * up, 0.5);
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';      // 뒤쪽 반원을 따라 오르내리는 성가퀴의 선 (어두운 테 · 금빛 · 흰 심)
  for (j = 0; j < 3; j++) { g.strokeStyle = j === 0 ? '#2a2210' : j === 1 ? BO.y : '#ffffff'; g.lineWidth = j === 0 ? 4.4 : j === 1 ? 2.6 : 1; g.globalAlpha *= j === 0 ? 0.6 : 1; g.beginPath();
    for (i = 0; i <= n; i++) { var an = PI + i / n * PI, px = x + cos(an) * R, py = by + sin(an) * R * 0.5, hh = (i % 2 ? 15 : 9) * up, an2 = PI + (i + 1) / n * PI; g.lineTo(px, py - hh); if (i < n) { g.lineTo(x + cos(an2) * R, by + sin(an2) * R * 0.5 - hh); } } g.stroke(); if (j === 0) g.globalAlpha /= 0.6; }
  g.restore();
  for (i = 0; i < 5; i++) { var fa = PI + (i + 0.5) / 5 * PI, fx = x + cos(fa) * R, fy = by + sin(fa) * R * 0.5 - 12 * up, fh = 30 * (V.calmN ? 1 : G.back(u01((p.t - 0.08 * i) / 0.35))), s1 = sin(w * 5 + i), s2 = sin(w * 5 + i + 1.2); if (fh <= 0) continue;      // 깃발
    G.pillar(g, fx, fy, 5, fh + 26, BO.y, 0.35); g.fillStyle = '#2a2210'; g.fillRect(fx - 1.4, fy - fh, 2.8, fh); g.fillStyle = BO.y; g.fillRect(fx - 0.7, fy - fh, 1.4, fh);
    g.beginPath(); g.moveTo(fx, fy - fh); g.quadraticCurveTo(fx + 8, fy - fh - 2 + s1 * 2, fx + 16, fy - fh + 2 + s2 * 2.4); g.lineTo(fx + 11, fy - fh + 6 + s2 * 2); g.lineTo(fx + 15, fy - fh + 11 + s2 * 2.4); g.quadraticCurveTo(fx + 8, fy - fh + 9 + s1 * 2, fx, fy - fh + 11); g.closePath(); g.strokeStyle = '#2a2210'; g.lineWidth = 1.8; g.stroke(); g.fillStyle = '#f4f6fa'; g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(fx, fy - fh + 0.8); g.quadraticCurveTo(fx + 8, fy - fh - 1 + s1 * 2, fx + 14, fy - fh + 2.6 + s2 * 2.4); g.lineTo(fx, fy - fh + 4.4); g.fill(); G.glow(g, fx + 7, fy - fh + 5, 12, '#fff4d0', 0.5); }
} });
kind('br_bless', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 (한 조각이 모두): 발밑의 금빛과 둘러서는 빛의 막
  var G = K.G; if (!G) return; var I = p.ids, j, w, px, py, a = fade(f, 0.1, 0.35);
  g.globalAlpha *= a;
  for (j = 0; j < I.length; j++) { w = V.vu[I[j]]; if (!w || w.gone) continue; px = w.x * 16 + 8; py = w.y * 16 + 8;
    G.pool(g, px, py, 14, BO.y, 0.75); G.ring(g, px, py - 8, 11 * out(u01(f * 3)), BO.yl, 0.8 * (1 - f), { w: 1.6, sq: 1.25 }); G.pillar(g, px, py + 4, 5, 44, BO.y, 0.5 * (1 - f * 0.5));
    if (f < 0.5) G.flare(g, px, py - 14, 9, BO.yl, 1 - f / 0.5, 0.3); if (!V.lite && !V.calmN) G.embers(g, px, py + 6, 16, 34, time * 1.6 + j, j + 3, BO.yl, 4, 1); }
} });
both('boromir', function (big) { var Z = last('boromir', big);
  return { motion: big ? '하얀 성 그림자 위로 뿔나팔 불기' : '뿔나팔을 길게 불기',
    cast: function (c) { open(c, '#e8c86a', Z + 1.8, 'shout'); if (big) c.fx('br_wall', { x: c.ux, y: c.uy, dur: Z + 2.2 }); c.brH = c.fx('br_horn', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.u && c.u.face < 0 ? -1 : 1, big: big, dur: Z + 1.6 }); K.G.buzz(c, 16); },
    cancel: function (c) { if (c.brH) c.brH.t = c.brH.dur; },
    beat: function (c) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8), q; if (c.brH) c.brH.bat = c.brH.t;
      if (I.length && (q = c.pos(I[0]))) c.fx('br_bless', { x: q[0], y: q[1], ids: I, dur: 1.3 });
      c.sfx('shieldUp').boom('shieldUp').light(c.ux, c.uy, big ? 90 : 60, big ? '#ffffff' : '#e8c86a', 0.5, 0.8).flash(BO.yl, 0.07).shake(big ? 0.3 : 0.22); if (big) c.wash('#fff4d0', 0.1, 0.8); K.G.buzz(c, [60, 40, 60, 40, 120]);
      [0.2, 0.4].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.14 - 0.05 * j); }); }); } };
});

// ── 에오메르 (8.9.32 다듬기, 붓은 K.G): 뒤에서 몰려와 싸움터를 가로지르는 기병의 줄 (한 번 구워 둔 말 탄 그림자), 말발굽 먼지와 창빛. 마지막에는 모두 한 줄로 내달린다 ──
var EO = { g: '#5a8a4a', gd: '#2a4a24', h: '#6a4a2a', hd: '#2c1c10', hl: '#a8804a', w: '#f0e8c8', k: '#140e08' }, eoCv = null;
function eoRider() {      // 말 탄 기병 한 기 (오른쪽을 본다. 얼굴 없음): 어두운 테 · 제 빛깔 · 밝은 면, 흰 말총 깃과 긴 창
  if (eoCv) return eoCv; var cv = document.createElement('canvas'); cv.width = 112; cv.height = 80; var q = cv.getContext('2d'); q.scale(2, 2); q.translate(26, 32); q.lineCap = 'round';
  function body(m, c1) { q.fillStyle = c1; q.beginPath(); q.ellipse(0, -7, 11 + m, 4.8 + m, 0, 0, TAU); q.fill(); q.beginPath(); q.moveTo(7, -10 - m); q.lineTo(15 + m, -17 - m); q.lineTo(19 + m, -14); q.lineTo(16, -11); q.lineTo(13, -5 + m); q.fill(); q.fillRect(-9 - m, -5, 2.6 + m, 8 + m); q.fillRect(-4, -4, 2.4 + m, 7 + m); q.fillRect(4, -4, 2.4 + m, 7 + m); q.fillRect(8, -5, 2.6 + m, 8 + m); }
  body(1.1, EO.k); body(0, EO.hd); q.fillStyle = EO.h; q.beginPath(); q.ellipse(-0.6, -8, 10, 3.6, 0, 0, TAU); q.fill(); q.beginPath(); q.moveTo(8, -10.4); q.lineTo(15, -16.6); q.lineTo(17.4, -14.6); q.lineTo(13, -9); q.fill(); q.fillStyle = EO.hl; q.beginPath(); q.ellipse(-2, -9.4, 6.4, 1.4, 0, 0, TAU); q.fill();
  q.fillStyle = EO.k; q.beginPath(); q.moveTo(-10, -9); q.quadraticCurveTo(-19, -10, -21, -3); q.lineTo(-10, -5); q.fill(); q.fillStyle = EO.w; q.beginPath(); q.moveTo(-10.4, -8.4); q.quadraticCurveTo(-17.6, -9, -19.6, -4); q.lineTo(-10.4, -6); q.fill();      // 꼬리
  q.fillStyle = EO.k; q.fillRect(-3.2, -19, 7.4, 11); q.beginPath(); q.arc(0.6, -21, 3.6, 0, TAU); q.fill(); q.fillStyle = EO.gd; q.fillRect(-2.4, -18.2, 5.8, 9.6); q.fillStyle = EO.g; q.fillRect(-2.4, -18.2, 3.4, 9.6); q.fillStyle = '#8a8e96'; q.beginPath(); q.arc(0.6, -21, 2.8, 0, TAU); q.fill(); q.fillStyle = '#d8dce4'; q.beginPath(); q.arc(0, -21.6, 1.7, 0, TAU); q.fill();
  q.strokeStyle = EO.k; q.lineWidth = 1.6; q.beginPath(); q.moveTo(0.6, -24); q.quadraticCurveTo(-5, -28, -8, -24); q.stroke(); q.strokeStyle = EO.w; q.lineWidth = 0.9; q.beginPath(); q.moveTo(0.6, -24); q.quadraticCurveTo(-5, -28, -8, -24); q.stroke();      // 흰 말총 깃
  q.strokeStyle = EO.k; q.lineWidth = 2.2; q.beginPath(); q.moveTo(-6, -13); q.lineTo(27, -19); q.stroke(); q.strokeStyle = '#c8b890'; q.lineWidth = 1; q.beginPath(); q.moveTo(-6, -13); q.lineTo(22, -18); q.stroke(); q.fillStyle = '#f4f6fa'; q.beginPath(); q.moveTo(22, -19.4); q.lineTo(29, -19.4); q.lineTo(22, -16.8); q.fill();
  return (eoCv = cv);
}
kind('eo_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발밑: 범위의 테와 그을린 땅, 지나갈 때마다 이는 먼지, 마지막 돌격 뒤의 깊은 골
  var G = K.G; if (!G || V.calmN) return; var t = p.t, R = 42, k = out(u01(t / 0.25)), i, q, age, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.4 ? 1 - u01((fin - 0.4) / 1.5) : 1;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, R * 1.4 * k, '#14100a', 0.7, 0.55); G.ring(g, x, y, R * k, EO.w, 0.4 * cool, { w: 1.4 });
  if (p.big) G.glow(g, x - p.s0 * 90, y - 50, 110, '#ffe8b0', 0.35 * cool);      // 등 뒤에서 트는 동
  for (q = 0; q < p.at.length; q++) { age = t - p.at[q][0]; if (age < 0 || age > 1.6) continue;
    for (i = 0; i < (V.lite ? 4 : 8); i++) { var d = ((i + 0.5) / 8 - 0.5) * 150 * p.at[q][1], pf = u01((age - i * 0.03) / 1.5); if (pf > 0 && pf < 1) G.puff(g, x + d, y + p.at[q][2] + 2, pf, i + q * 9, '#cdbb9c', 0.6, { n: 2, r: 10, s: 7.5, rise: 9, flat: 1 }); } }
  if (fin >= 0) { g.save(); g.lineCap = 'round'; g.strokeStyle = '#1c140c'; g.lineWidth = 2.4; g.globalAlpha *= cool; g.beginPath(); for (i = -1; i <= 1; i++) { g.moveTo(x - 80, y + i * 7); g.lineTo(x + 80, y + i * 7 + 1); } g.stroke(); g.restore();
    for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 8 + R * 1.8 * out(q), i ? EO.w : '#ffffff', (1 - q) * (1 - q), { w: (5 - i) * (1 - q) + 1 }); }
    if (!V.lite && fin < 0.6) G.debris(g, x, y, fin / 0.6, 5, '#7a6240', { n: 12, r: R * 1.4, h: 20, s: 2.6 }); }
} });
kind('eo_riders', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (typeof document === 'undefined') return; var n = p.n, i, gal = V.calmN ? 0 : time * 14, im = eoRider(), q, bx, by, b, P = p.pts || [], j;
  g.imageSmoothingEnabled = true;
  for (i = 0; i < n; i++) { q = u01(f * 1.25 - i * 0.04); if (q <= 0 || q >= 1) continue; bx = x + (q - 0.5) * 230 * p.s; by = y + (p.line ? (i - (n - 1) / 2) * 8 : (i % 3 - 1) * 10) + p.oy; b = sin(gal + i * 1.7) * 1.6;
    if (G && !V.calmN) { G.streak(g, bx - p.s * 46, by - 8, bx - p.s * 8, by - 8, 3.4, '#f0e8c8', 0.35 * fade(q, 0.1, 0.2)); G.shadow(g, bx, by + 2, 11, 0.3 * fade(q, 0.1, 0.2)); }
    g.save(); g.translate(bx, by + b); g.scale(p.s, 1); g.rotate(sin(gal + i * 1.7 + 1) * 0.05); g.globalAlpha *= fade(q, 0.1, 0.15); g.drawImage(im, -26, -32, 56, 40); g.restore(); }
  if (G) for (j = 0; j < P.length; j++) { if (f < 0.4) G.flare(g, P[j][0], P[j][1] - 8, p.line ? 10 : 7, '#f0e8c8', (1 - f / 0.4) * 0.8, 0.3); G.streak(g, P[j][0] - p.s * 12, P[j][1] - 8, P[j][0] + p.s * 10, P[j][1] - 8, 1.6, '#ffffff', (1 - f) * 0.8); if (!V.lite && j < 3) G.sparks(g, P[j][0], P[j][1] - 8, f, j + 5, '#ffffff', { n: 4, r: 15, up: 0.5, len: 5 }); }      // 섬광은 작게 (여럿이 겹쳐도 뭉치지 않게)
} });
both('eomer', function (big) { var Z = last('eomer', big);
  return { motion: big ? '기병 열둘이 동트는 빛을 지고 내달리기' : '뿔피리로 기병 일곱을 부르기',
    cast: function (c) { open(c, '#5a8a4a', Z + 1.6, 'shout'); if (big) c.wash('#ffe8b0', 0.08, Z + 0.4); c.eoF = c.fx('eo_field', { x: c.ux, y: c.uy, big: big, s0: c.u && c.u.face < 0 ? -1 : 1, at: [], dur: Z + 2.5 }); K.G.buzz(c, [14, 50, 14]); },
    cancel: function (c) { if (c.eoF) c.eoF.t = c.eoF.dur; },
    beat: function (c, i, L) { var s = i % 2 ? -1 : 1, pts = [], oy = L ? 0 : (i % 2 ? 10 : -10);
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#f0e8c8', '#5a8a4a', '#4a3420'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8);
      c.fx('eo_riders', { x: c.ux, y: c.uy, s: L ? 1 : s, n: L ? (big ? 7 : 5) : (big ? 4 : 3), oy: oy, line: L, pts: pts, dur: 0.8 });
      if (c.eoF) { c.eoF.at.push([c.eoF.t, L ? 1 : s, oy]); if (L) c.eoF.fat = c.eoF.t; }
      if (!L) { c.sfx('charge').shake(0.18).stop(0.02); K.G.buzz(c, 26); return; }
      c.sfx('charge').boom('slam').boom('quakeHit').flash('#fff4d0', 0.07).shake(big ? 0.45 : 0.34).stop(0.06).light(c.ux, c.uy, 44, '#f0e8c8', 0.7, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.2, 0.4].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.08 * j); }); }); } };
});

// ── 갈라드리엘 (8.9.32 다듬기, 붓은 K.G): 높이 든 유리병의 별빛, 은빛 나무가 둘러선 성역, 고칠 때마다 내리는 별가루. 각성은 가운데의 물 거울에 별빛이 비친다 ──
var GA = { w: '#ffffff', s: '#c8e0ff', sd: '#5a78b0', k: '#141c30', l: '#eef4ff' }, gaTree = null;
function gaSprite() {      // 은빛 나무 한 그루를 한 번 구워 둔다 (밑동 24,60): 어두운 테 · 은빛 줄기 · 밝은 면, 세 겹의 잎 뭉치
  if (gaTree) return gaTree; var cv = document.createElement('canvas'); cv.width = 96; cv.height = 128; var q = cv.getContext('2d'); q.scale(2, 2); q.translate(24, 60); q.lineCap = 'round';
  [[GA.k, 4.6], [GA.sd, 3], [GA.l, 1.1]].forEach(function (L, i) { q.strokeStyle = L[0]; q.lineWidth = L[1]; q.beginPath(); q.moveTo(i === 2 ? -0.8 : 0, 0); q.quadraticCurveTo(-2, -16, 0, -32); q.moveTo(0, -18); q.quadraticCurveTo(-6, -24, -9, -32); q.moveTo(0, -22); q.quadraticCurveTo(6, -28, 9, -37); q.stroke(); });
  [[0, -40, 13, 9], [-10, -34, 9, 6.5], [10, -39, 9, 6.5], [0, -48, 9, 6]].forEach(function (e) { q.fillStyle = GA.k; q.beginPath(); q.ellipse(e[0], e[1], e[2] + 1, e[3] + 1, 0, 0, TAU); q.fill(); });
  [[0, -40, 13, 9], [-10, -34, 9, 6.5], [10, -39, 9, 6.5], [0, -48, 9, 6]].forEach(function (e) { q.fillStyle = GA.sd; q.beginPath(); q.ellipse(e[0], e[1], e[2], e[3], 0, 0, TAU); q.fill(); q.fillStyle = GA.s; q.beginPath(); q.ellipse(e[0] - 1.5, e[1] - 1.5, e[2] * 0.78, e[3] * 0.74, 0, 0, TAU); q.fill(); q.fillStyle = GA.l; q.beginPath(); q.ellipse(e[0] - 3, e[1] - 3, e[2] * 0.4, e[3] * 0.36, 0, 0, TAU); q.fill(); });
  return (gaTree = cv);
}
kind('gl_grove', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || typeof document === 'undefined') return; var el = f * p.dur, up = V.calmN ? 1 : G.back(u01(el / 0.6)), a = Math.min(1, el * 6, (p.dur - el) / 0.8), R = 3.4 * 16, i, n = 8, t = V.calmN ? 0 : time, an, bx, by, im = gaSprite(), pl = 0.8 + 0.2 * sin(t * 2.4);
  g.globalAlpha *= a; y += 4;
  G.soft(g, x, y, R * 1.25, '#0c1224', 0.5, 0.5); G.glow(g, x, y, R * 1.15, GA.s, 0.3 * pl, 0.5);
  G.ring(g, x, y, R * up, GA.s, 0.7 * pl, { w: 1.8 }); G.ring(g, x, y, R * 0.66 * up, GA.l, 0.3, { w: 1 });
  g.imageSmoothingEnabled = true;
  for (i = 0; i < n; i++) { an = i / n * TAU + PI / 8; if (sin(an) >= 0) continue; bx = x + cos(an) * R; by = y + sin(an) * R * 0.46; g.save(); g.globalAlpha *= 0.6; g.drawImage(im, bx - 18 * up, by - 45 * up, 36 * up, 48 * up); g.restore(); }      // 뒤쪽 나무 (옅게)
  if (p.big) {      // 물 거울: 어두운 물 · 하늘빛 · 비친 별
    g.save(); g.translate(x, y); g.scale(1, 0.46); g.fillStyle = GA.k; g.beginPath(); g.arc(0, 0, 16 * up, 0, TAU); g.fill(); g.fillStyle = '#3a5a9a'; g.beginPath(); g.arc(0, 0, 14.4 * up, 0, TAU); g.fill(); g.fillStyle = '#9ac0f0'; g.beginPath(); g.arc(-2, -3, 10 * up, 0, TAU); g.fill(); g.restore();
    G.ring(g, x, y, (4 + 11 * ((el * 0.6) % 1)) * up, GA.l, 0.7 * (1 - (el * 0.6) % 1), { w: 1 }); if (!V.calmN) G.flare(g, x - 3, y - 2, 5, GA.w, 0.6 + 0.4 * sin(t * 5), 0.3);
  }
  for (i = 0; i < n; i++) { an = i / n * TAU + PI / 8; if (sin(an) < 0) continue; bx = x + cos(an) * R; by = y + sin(an) * R * 0.46; G.pool(g, bx, by, 9, GA.s, 0.5); g.drawImage(im, bx - 20 * up, by - 50 * up, 40 * up, 53.3 * up); }      // 앞쪽 나무
  if (!V.calmN && !V.lite) { G.embers(g, x, y + R * 0.4, R * 2, R * 1.2, t * 0.6, 9, GA.w, 12, 0.9); G.drift(g, x, y + 10, R * 2, 90, t, 5, [GA.w, GA.s], 10, 0.8, { s: 1.3, fall: 0.25, sway: 4, round: 1 }); }
} });
kind('gl_vial', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 높이 든 유리병: 하늘까지 서는 가는 별빛, 병의 테 · 유리 · 반짝임. 고칠 때마다 은빛 물결이 퍼진다
  var G = K.G; if (!G) return; var o = follow(V, p), a = fade(f, 0.08, 0.25), t = p.t, up = V.calmN ? 1 : out(u01(t / 0.4)), px = o[0] + 5, py = o[1] - 16 - 12 * up, top = V.cam.y - 14, j, age, tm = V.calmN ? 0 : time;
  g.globalAlpha *= a;
  G.pillar(g, px, py + 4, 4 + 2 * sin(tm * 6), py - top, GA.s, 0.55 * up); G.glow(g, px, py, 22 + 4 * sin(tm * 5), GA.w, 0.55 * up);
  if (!V.calmN) { G.flare(g, px, py, 15 + 3 * sin(tm * 7), GA.w, 0.9 * up, tm * 0.8); G.lines(g, px, py, 10, 26, 10, 3, GA.l, 0.3 * up); }
  for (j = 0; j < p.at.length; j++) { age = t - p.at[j]; if (age >= 0 && age < 1) { G.ring(g, o[0], o[1] + 6, 10 + 120 * out(age), GA.s, (1 - age) * (1 - age), { w: 4 * (1 - age) + 1 }); if (age < 0.3) G.glow(g, px, py, 40, GA.w, (1 - age / 0.3) * 0.7); } }
  g.save(); g.translate(px, py); g.fillStyle = GA.k; g.beginPath(); g.ellipse(0, 2.4, 4.2, 5.2, 0, 0, TAU); g.fill(); g.fillRect(-1.8, -5.6, 3.6, 4.4); g.fillStyle = '#9ac0f0'; g.beginPath(); g.ellipse(0, 2.4, 3.2, 4.2, 0, 0, TAU); g.fill(); g.fillStyle = GA.l; g.beginPath(); g.ellipse(-0.4, 2, 2.2, 3, 0, 0, TAU); g.fill(); g.fillRect(-1, -4.8, 2, 3); g.fillStyle = GA.w; g.fillRect(-1.6, 0, 1, 2.4); g.restore();
} });
kind('gl_stars', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 (한 조각이 모두): 머리 위에서 내려앉는 별빛
  var G = K.G; if (!G) return; var I = p.ids, j, w, px, py, a = fade(f, 0.1, 0.4);
  g.globalAlpha *= a;
  for (j = 0; j < I.length; j++) { w = V.vu[I[j]]; if (!w || w.gone) continue; px = w.x * 16 + 8; py = w.y * 16 + 8;
    G.pool(g, px, py, 13, GA.s, 0.7); G.pillar(g, px, py + 4, 4.5, 44, GA.l, 0.5 * (1 - f * 0.5)); G.ring(g, px, py + 4, 4 + 10 * out(f), GA.w, (1 - f) * 0.9, { w: 1.4 });
    G.flare(g, px, py - 30 + 18 * out(f), 8 * (1 - f * 0.5), GA.w, 1 - f * 0.6, f * 3);
    if (!V.lite && !V.calmN) G.drift(g, px, py - 2, 14, 32, time * 2 + j, j + 3, [GA.w, GA.s], 3, 1, { s: 1.3, fall: 0.8, sway: 3, round: 1 }); }
} });
both('galadriel', function (big) { var Z = last('galadriel', big);
  return { motion: big ? '물 거울과 별빛의 성역 세우기' : '별빛 병을 들어 성역 세우기',
    cast: function (c) { open(c, '#c8e0ff', Z + 0.8, 'holy'); c.glV = c.fx('gl_vial', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, at: [], dur: Z + 1 }); c.light(c.ux, c.uy, 30, GA.s, 0.5, 0.6); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.glV) c.glV.t = c.glV.dur; },
    zone: function (c, e) { c.fx('gl_grove', { x: c.ux, y: c.uy, big: big, dur: e.dur }); },
    beat: function (c, i, L) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8), q; if (c.glV) c.glV.at.push(c.glV.t);
      if (I.length && (q = c.pos(I[0]))) c.fx('gl_stars', { x: q[0], y: q[1], ids: I, dur: L ? 1.2 : 0.9 });
      c.sfx('heal').light(c.ux, c.uy, 60, '#c8e0ff', 0.6, 0.8); K.G.buzz(c, L ? [40, 30, 80] : 20); if (L) c.flash(GA.l, 0.06).wash(GA.s, 0.06, 0.8); } };
});

// ── 사루만: 말소리가 굽이쳐 가서 안으로 감기고, 모인 자리 밑에서 돌과 불이 솟는다 ──
var smInk='#271338',smLilac='#b372ff',smPearl='#fff7ff',smGold='#ffcf48';
function smEdge(g,ink,w) { g.strokeStyle=ink;g.lineWidth=w;g.stroke(); }
kind('sm_voice',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){
  var dx=x-p.sx,dy=y-7-p.sy,len=Math.sqrt(dx*dx+dy*dy),calm=V.calmN,lite=V.lite||V.fxK<1;
  var t=u01(p.t/p.span),a=fade(f,0.09,0.45),q=calm?1:t*(1.65-0.65*t),i,k;
  g.translate(p.sx,p.sy);g.rotate(Math.atan2(dy,dx));g.globalAlpha=a;
  for(k=0;k<2;k++){
    g.beginPath();
    for(i=0;i<=20;i++){
      var u=i*q/20,h=sin(u*10-(calm?0:7*f))*sin(u*PI)*(p.big?10:7);
      g[i?'lineTo':'moveTo'](u*len,k?h:-h);
    }
    smEdge(g,smInk,6);smEdge(g,k?smLilac:'#7645e0',4.5);smEdge(g,k?smPearl:'#ffabe9',1.6);
  }
  // 가까울 때도 소리의 앞머리는 펼쳐지게 한다.
  for(i=0;i<(lite||len<30?1:3);i++){
    var r=(9+q*(p.big?18:12))*(1-0.21*i);
    g.save();g.translate(len*q*(1-i*0.29)-r,0);
    luArc(g,r,0.92,1.03,2.06,7,smInk);luArc(g,r-1,0.92,1,2,5,smLilac);
    luArc(g,r-1,0.92,0.91,1.82,2,smPearl);g.restore();
  }
}});
kind('sm_pull',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var calm=V.calmN,lite=V.lite||V.fxK<1,i,q=calm?0.3:f*f,a=fade(f,0.06,0.22);
  var r=50-35*q,n=lite?2:3;
  g.translate(x,y+4);g.globalAlpha=a*(calm?0.65:0.96);
  for(i=0;i<n;i++){
    var t=i*TAU/n+(calm?0:2.3*f);
    luArc(g,r,0.77,t,1.86,10,smInk);luArc(g,r-1,0.77,t,1.84,8,smLilac);
    luArc(g,r-5,0.77,t,1.72,3,smPearl);
    if(!lite)luArc(g,r+4,0.77,t-0.5,1.45,2,'#ffaeff');
  }
  // 2칸 안쪽으로 금이 모여들고 각성 때만 붉게 달아오른다.
  g.globalAlpha=u01((1-f)*6)*out((f-0.22)*2);
  // 8.9.33: 모난 줄로 긋던 금을 붓의 금(K.G.crack)으로. 어두운 골 위에 달아오른 빛과 밝은 심
  if(K.G){var ca=g.globalAlpha;g.globalAlpha=1;K.G.soft(g,0,0,38,'#10081a',0.6*ca,0.75);K.G.crack(g,0,0,38,5,ca,p.big?'#ff4924':smLilac);K.G.crack(g,0,0,24,9,ca*0.9,p.big?smGold:smPearl);K.G.glow(g,0,0,26,p.big?'#ff6a30':smLilac,0.4*ca,0.75);}
}});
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
function smBlast(g,p,f,time,V,x,y){
  var fire=p.big,fin=fire&&p.fin,calm=V.calmN,lite=V.lite||V.fxK<1;
  var q=calm?0.72:out(f*3),a=u01((1-f)*2.1)*(calm?0.7:1),i,s;
  var R=9+q*(fin?38:32),hot=fire?smGold:smPearl,color=fire?'#ff5224':smLilac;
  g.translate(x,y+5);g.globalAlpha=a*(1-f);
  for(i=0;i<3;i++){
    var arc=i*TAU/3+(calm?0:q);
    luArc(g,R,0.62,arc,2.1,7,smInk);luArc(g,R-0.5,0.62,arc,2,5,color);
    luArc(g,R-1,0.62,arc-0.1,1.9,2,hot);
  }
  g.globalAlpha=a;
  // 1타는 양쪽으로 갈라지고, 마지막에 가운데 큰 불기둥이 치솟는다.
  var z=(0.25+0.75*q)*(1-0.68*f*f);
  if(fire)for(i=-1;i<=1;i++){
    if(!i&&!fin)continue;
    g.save();g.translate(i*(fin?8:10),3);g.rotate(i*(fin?0.78:0.46));
    g.scale((i||1)*z*(i?0.85:1.32),z*(i?0.91:1.25));
    smFlame(g,calm?0:f*13+i);g.restore();
  }
  // 땅이 뒤집히며 솟은 돌은 불기둥에 잘게 부서져 더 높이 튄다.
  for(i=0;i<(lite?6:10);i++){
    var t=i*2.4,h=hs(i,17),b=sin(t),w=cos(t);
    g.save();g.translate(w*R*(0.7+0.32*h),b*R*0.5-(calm?0:sin(PI*f)*(fire?38:15)*h));
    s=z*(fire?0.24:0.64)*(0.6+h);
    g.rotate(w*(fire&&!calm?f*5:0.7));g.scale(s,s);
    gyPoly(g,smInk,[-7,-9,-3,-20,6,-16,7,-6,3,1,-4,1]);
    gyPoly(g,fire?'#9c3740':'#674999',[-5,-9,-2,-18,5,-15,3,-5,-3,-1]);
    gyPoly(g,color,[-5,-9,-2,-18,0,-11,-3,-3]);
    gyPoly(g,hot,[-5,-9,-2,-18,5,-15,0,-13]);g.restore();
  }
  if(!calm&&!lite)for(i=0;i<16;i++){
    var u=hs(i,8),v=f*(1+0.25*hs(i,3));
    g.fillStyle=i%3?hot:color;
    g.fillRect(Math.round((2*u-1)*(14+v*41)),Math.round(v*(v-1.2)*(fire?144:78)*hs(i,4)),2,3);
  }
  g.globalAlpha=a*u01(1.5-3*f);
  for(i=0;i<p.pts.length;i++){
    var pt=p.pts[i];
    g.save();g.translate((pt[0]-p.x)*16,(pt[1]-p.y)*16-7);g.scale(z*0.66,z*0.66);
    gyPoly(g,color,[-10,0,-2,-2,0,-12,2,-2,10,0,2,2,0,6,-2,2]);
    gyPoly(g,'#ffffff',[-6,0,-1,-1,0,-8,1,-1,6,0,0,4]);g.restore();
  }
}
kind('sm_quake',{L:1,ink:true,draw:smBlast});
kind('sm_fire',{L:1,ink:true,draw:smBlast});
// 8.9.32 다듬기 (붓은 K.G): 겨눈 자리에 보랏빛 웅덩이가 번지고, 목소리가 감기는 동안 빛가루가 한 점으로 빨려 든다. 터질 때마다 고리와 빛기둥, 달아오른 금이 천천히 식는다
kind('sm_aura',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var G=K.G;if(!G||V.calmN)return;
  var t=p.t,R=42,k=out(u01(t/0.3)),i,q,age,an,last=p.at.length?t-p.at[p.at.length-1]:-1,hot=last<0?1:1-u01((last-0.4)/1.6)*0.85,col=p.big&&p.at.length?'#ff6a20':'#a87ad8',col2=p.big&&p.at.length?'#ffd080':'#f0e8ff',pull=p.pat!=null&&!p.at.length?u01((t-p.pat)/p.pd):0,top=V.cam.y-14;
  g.globalAlpha*=Math.min(1,t*9)*u01((p.dur-t)/0.7);y+=4;
  G.soft(g,x,y,R*1.45*k,'#0e0818',0.8,0.55);G.soft(g,x,y,R*0.95*k,'#0e0818',0.55,0.55);
  G.glow(g,x,y,R*1.15*k,col,0.3*hot,0.5);G.ring(g,x,y,R*k*(1-0.35*pull),col,0.6*hot,{w:1.6});
  if(pull>0&&pull<1){for(i=0;i<(V.lite?6:12);i++){an=hs(i,3)*TAU+pull*2.4;q=R*1.3*(1-((pull*1.4+hs(i,5))%1));G.glow(g,x+cos(an)*q,y-6+sin(an)*q*0.5,2.6,i%2?'#f0e8ff':'#a87ad8',0.9);}
    G.lines(g,x,y-6,8+30*(1-pull),20+52*(1-pull),14,4,'#f0e8ff',0.25+0.5*pull,0.5);G.orb(g,x,y-8,2+5*pull,'#a87ad8',0.5+0.5*pull);}
  for(q=0;q<p.at.length;q++){age=t-p.at[q];if(age<0||age>1)continue;
    for(i=0;i<3;i++){an=u01((age-i*0.08)/0.6);if(an>0&&an<1)G.ring(g,x,y,8+R*1.6*out(an),i===1?col2:col,(1-an)*(1-an),{w:(5-i)*(1-an)+1});}
    if(age<0.5){G.pillar(g,x,y,(p.big?18:13)*(1-age/0.5),y-top,col,0.8*(1-age/0.5));G.pillar(g,x,y,5*(1-age/0.5),y-top,'#ffffff',0.8*(1-age/0.5));}
    if(age<0.16)G.glow(g,x,y-8,46,col2,(1-age/0.16)*0.7);}
  if(p.at.length){G.crack(g,x,y-4,R*(0.5+0.45*out(u01(last/0.2))),6,0.9,col);if(!V.lite){G.embers(g,x,y+R*0.4,R*2,R*1.6,time*1.4,9,col2,p.big?16:10,hot);if(last>0.3)G.puff(g,x,y-6,u01((last-0.3)/1.6),7,p.big?'#3a3038':'#4a3a68',0.5,{n:6,r:26,s:10,rise:20});}}
}});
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
      c.smA=c.fx('sm_aura',{x:c.smx,y:c.smy,big:big,at:[],dur:last('saruman',big)+2.6});c.dim(last('saruman',big)+1.6);K.G.buzz(c,14);
    },
    beat:function(c,i,L){
      if(!i){
        c.smp=c.fx('sm_pull',{x:c.smx,y:c.smy,big:big,dur:c.S.beats[1]-c.S.beats[0]+0.05});
        if(c.smA){c.smA.pat=c.smA.t;c.smA.pd=c.S.beats[1]-c.S.beats[0];}
        c.sfx('wind').shake(0.1);K.G.buzz(c,[10,60,10,60,10]);return;
      }
      var pts=[];
      c.hits(function(tx,ty){pts.push([tx,ty]);},13);
      c.sm=c.fx(big?'sm_fire':'sm_quake',{x:c.smx,y:c.smy,big:big,fin:L,pts:pts,dur:L?0.66:c.S.beats[i+1]-c.S.beats[i]});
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
    cast: function (c) { open(c, '#3ab878', Bt[Bt.length - 1] + 0.6, 'wind'); blade(c,false);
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
      if (L) { (c.gyAll = c.gyAll || []).push(c.fx('gy_chop',{x:c.ux,y:c.uy,a:c.ang,len:len,gold:big,dur:2.3})); if (c.gyW) c.gyW.scar = c.gyW.t; }      // 끝내기의 큰 조각을 먼저
      if (c.gyG) { c.gyG.brk[i] = c.gyG.t; if (L) for (var j = 0; j < 5; j++) if (c.gyG.brk[j] == null) c.gyG.brk[j] = c.gyG.t; }
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#3ab878', '#d8ffe8'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8);
      (c.gyAll = c.gyAll || []).push(c.fx('gy_hit',{x:c.ux,y:c.uy,a:c.ang,pts:pts,n:i,fin:L,gold:big,dur:L?0.55:0.4}));
      c.sfx(L ? 'slam' : 'wind').sfx('slash').shake(L ? (big ? 0.45 : 0.34) : 0.13).stop(L ? 0.08 : 0.02); GYB.buzz(c, L ? [80,40,150] : 22);
      if (L) c.boom('quakeHit').flash(big ? '#fff3c0' : gyFoam, big ? 0.1 : 0.07); },
    cancel:function(c) { if(c.gyD)c.gyD.t=c.gyD.dur; if(c.gyB)c.gyB.t=c.gyB.dur; (c.gyAll||[]).forEach(function(o){ if(o)o.t=o.dur; }); } };
});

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
kind('zy_horse',{L:1,ink:true,draw:function(g,p,f,time,V,x,y) {
  var calm=V.calmN, thin=calm || V.lite || V.fxK<1, ready=p.tick==null, leap=p.big && p.fin;
  var t=ready ? 0 : p.t-p.tick, u=u01(t/p.span), wind=ready ? u01(p.t/p.span) : 1;
  var q=ready ? 0 : calm ? 0.86 : u01(t/(leap ? 0.32 : 0.24)), run=q+0.1*sin(q*PI), d=p.len*run;
  var inset=Math.min(21,p.len*0.2), pos=d+inset*((p.i ? 1-run : 0)-run);
  var arch=calm ? 0 : (leap ? 28 : 2)*4*q*(1-q), turn=p.fin || calm ? 0 : u01((u-0.7)/0.3);
  var a=Math.min(1,p.t*16,p.fin ? 1-u*u : 1), edge=p.big ? zyGold : zyIce, i,j;
  // 창에 부딪친 빛은 그 박자에 실제로 맞은 적에게만 남긴다.
  if (!thin && t<0.18 && !ready) for(i=0;i<p.pts.length;i++) {
    var h=(1-t/0.18)*(p.fin ? 1.45 : 1);
    g.save(); g.translate(p.pts[i][0],p.pts[i][1]); g.rotate(p.a+(p.back ? -0.46 : 0.46));
    g.scale(h,h);
    gyPoly(g,edge,[-18,0,-3,-2,0,-14,3,-2,18,0,3,2,0,14,-3,2]);
    gyPoly(g,'#fff',[-15,0,-1,-1,0,-10,1,-1,15,0,1,1,0,10,-1,1]);
    g.restore();
  }
  g.translate(x,y-7); g.rotate(p.a);
  if(cos(p.a)<-0.01)g.scale(1,-1);
  if(p.back){g.translate(p.len,0);g.scale(-1,1);}
  if (!ready) {
    var k=1-u*u, len=p.len, s=calm ? 0 : len*u*u*0.8;
    g.globalAlpha=k*(calm ? 0.4 : 0.85);
    gyPoly(g,'#1343ad',[s,0,d*0.7,-6,len+7,0,d*0.8,6]);
    gyPoly(g,zyIce,[s,0,d*0.8,-3,len+7,0,d*0.8,4]);
    gyPoly(g,'#fff',[s,0,len*0.88,-1.5,len+8,0,len*0.88,1.5]);
    if (!thin) {
      // 마지막 도약은 땅에 남은 날빛과 갈라져 휘고 착지할 때 다시 닿는다.
      for(i=-1;i<=1;i+=2) {
        g.save(); g.scale(1,i);
        var bend=leap && i<0 ? 31 : p.big ? 14 : 10, mid=s+(d-s)*0.46, rim=s+(d-s)*0.78;
        gyPoly(g,edge,[s,4,mid,bend,rim,bend-2,d+6,2,rim,bend-6,mid,bend-3]);
        gyPoly(g,'#fff',[s,4,mid,bend,rim,bend-2,mid,bend-1.5]);
        g.restore();
      }
      for(i=0;i<12;i++) {
        j=hs(i,14); g.fillStyle=i%3 ? '#fff' : edge;
        g.fillRect(Math.round(j*d),Math.round((i%2 ? -1 : 1)*(6+hs(i,3)*16*u)),2+Math.round(j*7*k),1);
      }
    }
  }
  var pull=ready ? 7*out(wind*1.8) : 0;
  g.translate(Math.round(pos-pull),-Math.round(arch));
  g.globalAlpha=a*(calm ? 0.65 : 1);
  if(turn>0) g.scale((turn>0.5 ? -1 : 1)*(1-0.33*sin(turn*PI)),1);
  if(!ready) {
    g.save(); g.translate(-4,leap ? -7 : -4);
    if (leap) g.rotate((q-0.5)*0.68);
    if(p.big) {
      gyPoly(g,zyGold,[-2,0,-13,-13,-30,-16,-22,-10,-29,-12,-20,-6,-24,-6,-17,0]);
      gyPoly(g,'#fffbd9',[-4,-1,-13,-11,-26,-15,-18,-9,-24,-10,-14,-5]);
    }
    if (K.G) { K.G.glow(g,0,-2,24,p.big ? zyGold : zyIce,0.4); K.G.streak(g,-46,-5,-14,-5,3,zyBlue,0.7); K.G.streak(g,-40,1,-12,1,2,zyIce,0.8); K.G.streak(g,-30,6,-12,6,1.2,'#ffffff',0.7); }      // 8.9.33: 점으로 찍던 흰 말을 붓의 결로 (luHorse 의 꼴, 흰 몸과 푸른 갈기)
    g.scale(1.3,1.3); luHorse(g,{ k:zyInk, b:'#aed6ff', h:'#ffffff', m:p.big ? zyGold : zyBlue, mh:p.big ? '#fffbd9' : zyIce, e:zyInk });
    g.restore();
  }
  g.translate(ready ? 3 : 0,ready ? 2 : 5);
  if (!ready)g.scale(0.8,0.85);
  if (!calm) g.rotate(ready ? -0.9+0.85*wind*wind : -0.25*turn);
  zySpear(g,p.big,ready ? 1-wind : turn);
  if (ready && !thin) {
    g.translate(32,0); g.scale(wind,wind);
    gyPoly(g,edge,[-12,0,-2,-2,1,-11,2,-2,12,0,2,2,-1,11,-2,2]);
    gyPoly(g,'#fff',[-11,0,-1,-1,1,-8,1,-1,11,0,1,1,-1,8,-1,1]);
  }
} });
// 8.9.32 다듬기 (붓은 K.G): 달릴 길이 은빛으로 먼저 깔리고, 지날 때마다 흰 창빛이 길을 꿰뚫는다. 마지막에는 길 전체가 한 줄기 빛으로 터졌다가 은가루로 흩어진다
kind('zy_lane', { L:0, ink:true, draw:function(g,p,f,time,V) {
  var G=K.G, P=p.pts, n=P&&P.length; if (!G || !n || V.calmN) return;
  var t=p.t, i, q, age, k, d, x0=P[0][0], y0=P[0][1], x1=P[n-1][0], y1=P[n-1][1], fin=p.fat!=null ? t-p.fat-0.16 : -1, cool=fin>1.2 ? 1-u01((fin-1.2)/2.8)*0.75 : 1, ax, ay, bx, by;
  g.globalAlpha*=Math.min(1,t*10)*u01((p.dur-t)/0.6);
  for (i=0;i<n;i++) { k=out(u01((t-i*0.025)/0.2)); G.soft(g,P[i][0],P[i][1],13*k,'#0c1224',0.55,0.55); }
  G.streak(g,x0,y0+2,x1,y1+2,2.2,'#9cc8ff',(0.25+0.1*sin(time*8))*cool); G.streak(g,x1,y1+2,x0,y0+2,2.2,'#9cc8ff',0.2*cool);
  for (q=0;q<p.at.length;q++) {
    age=t-p.at[q]; if (age<0 || age>1.4) continue; k=out(u01(age/0.16));
    ax=q%2 ? x1 : x0; ay=q%2 ? y1 : y0; bx=q%2 ? x0 : x1; by=q%2 ? y0 : y1;
    if (age<0.4) { G.streak(g,ax+(bx-ax)*Math.max(0,k-0.7),ay+(by-ay)*Math.max(0,k-0.7)-9,ax+(bx-ax)*k,ay+(by-ay)*k-9,p.big ? 8 : 6.5,'#cfe6ff',1-age/0.4); if (age<0.22) G.flare(g,ax+(bx-ax)*k,ay+(by-ay)*k-9,13,'#ffffff',1-age/0.22,0.3); }
    for (i=0;i<n;i++) { d=u01((age-(q%2 ? n-1-i : i)*0.02)/1.2); if (d>0 && d<1 && (i+q)%2===0) G.puff(g,P[i][0],P[i][1]+5,d,i+q*5,'#d8dce8',0.5,{ n:2,r:8,s:6,rise:8,flat:1 }); }
  }
  if (fin>=0) {      // 끝내기: 길 전체가 한 줄기 창빛으로
    if (fin<0.5) { k=fin<0.1 ? fin/0.1 : 1-G.io((fin-0.1)/0.4); G.beam(g,x0,y0-9,x1,y1-9,(p.big ? 8.5 : 6.5)*k,'#bfe0ff',Math.min(1,k*1.6),time); G.pillar(g,x1,y1+4,(p.big ? 14 : 10)*k,p.big ? 150 : 110,'#cfe6ff',0.85*k); for (i=0;i<n;i++) G.glow(g,P[i][0],P[i][1]-9,15,'#ffffff',0.5*k); G.ring(g,x0,y0+3,6+30*out(fin/0.5),'#ffffff',Math.pow(1-fin/0.5,2),{ w:2.4 }); G.ring(g,x1,y1+3,6+(p.big ? 46 : 34)*out(fin/0.5),'#ffe9a8',Math.pow(1-fin/0.5,2),{ w:3.4 }); }
    if (!V.lite) { for (i=0;i<n;i+=2) G.sparks(g,P[i][0],P[i][1]-8,u01(fin/0.7),i+3,'#eaf4ff',{ n:5,r:18,up:1.1,grav:-6,len:5 }); G.embers(g,(x0+x1)/2,(y0+y1)/2+6,Math.abs(x1-x0)+24,Math.abs(y1-y0)+50,time*1.3,5,'#eaf4ff',p.big ? 16 : 11,cool); }
  }
} });
kind('c5zy_sky', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {      // 창빛이 화면 끝에서 끝까지 꿰뚫는다 (겨눈 줄을 따라). 끝내기에는 화면 위 끝에서 은빛 창 한 자루가 줄 끝에 내리꽂힌다
  var G=K.G; if (!G || V.calmN) return; var ca=cos(p.a), sa=sin(p.a), D=220, q=out(u01(f/(p.fin ? 0.25 : 0.5))), al=1-u01((f-0.5)/0.5), s=p.back ? -1 : 1, col=p.big ? zyGold : zyIce;
  var x0=x-ca*D*s, y0=y-8-sa*D*s, x1=x0+ca*D*2*s*q, y1=y0+sa*D*2*s*q;
  G.streak(g,x0,y0,x1,y1,p.fin ? 12 : 7,zyBlue,0.7*al); G.streak(g,x0,y0,x1,y1,p.fin ? 6 : 3.4,col,0.9*al); G.streak(g,x0,y0,x1,y1,1.4,'#ffffff',al);
  if (!p.fin) return; var top=V.cam.y-14, ex=x+ca*70, ey=y+6+sa*70, fall=u01((f-0.1)/0.16), by=top+(ey-top)*fall*fall, k=1-u01((f-0.4)/0.6);
  if (f>0.1) { G.streak(g,ex,Math.max(top,by-90),ex,by,10,zyBlue,0.8*k); G.streak(g,ex,Math.max(top,by-60),ex,by,4,'#ffffff',k); if (G.blade && fall<1.05) G.blade(g,ex,by-34,PI/2,30,3,'#dfefff',{ guard:zyGold,hilt:'#c8281a' }); }
  if (fall>=1) { q=u01((f-0.26)/0.74); G.pillar(g,ex,ey,(p.big ? 26 : 20)*(1-q),ey-top,zyBlue,0.7*(1-q)); G.pillar(g,ex,ey,8*(1-q),ey-top,'#ffffff',0.85*(1-q)); for (var i=0;i<3;i++) { var r=u01((q-i*0.1)/0.8); if (r>0 && r<1) G.ring(g,ex,ey,8+80*out(r),i===1 ? '#ffffff' : col,(1-r)*(1-r),{ w:(7-i*2)*(1-r)+1 }); } }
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
      if (fin) c.at(0.16,function (c2) { if (c.zyOff) return; c2.flash('#ffffff',0.08).wash('#bfe0ff',0.06,0.6).boom('slam').shake(big ? 0.42 : 0.32).stop(0.06).light(c.cx,c.cy,44,'#eaf4ff',0.8,0.5); K.G.buzz(c2,[80,40,150]); });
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
kind('zg_fan', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {      // 깃부채: 일곱 깃이 펴지고, 박자마다 크게 휘두르며 굵은 바람의 호를 남긴다
  var G=K.G, calm=V.calmN, u=out(p.t/0.3), b=p.i<0 ? 0 : u01((p.t-p.tick)/0.4), hot=p.i>0||p.fin;
  var sweep=calm ? 0 : p.fin ? out(b*1.6) : sin(PI*b), z=(p.big ? 1.5 : 1.3)*(0.7+0.3*u), a=fade(f,0.08,0.19), i;
  if (G && p.i>=0 && b<0.9 && !calm) { G.slash(g,x,y-10,p.sign>0 ? -0.5 : PI+0.5,p.big ? 38 : 32,Math.min(0.99,b*1.1),hot ? ZG.r : ZG.t,{ arc:1.9,w:0.4,dir:p.sign,stay:0.3 }); G.slash(g,x,y-10,p.sign>0 ? -0.5 : PI+0.5,p.big ? 38 : 32,Math.min(0.99,b*1.1),hot ? ZG.y : ZG.tl,{ arc:1.8,w:0.18,dir:p.sign,stay:0.3 }); }
  g.globalAlpha*=a; g.translate(x+p.sign*(9+3*sweep),y-12); g.scale(p.sign*z,z); g.rotate(0.15+0.82*sweep); g.lineJoin='round';
  if (G) G.glow(g,0,-10,16,hot ? ZG.y : ZG.tl,0.35);
  for (i=-3;i<=3;i++) { if (Math.abs(i)%2===0) continue; g.save(); g.rotate(i*0.36*(calm ? 1 : 0.12+0.88*u)*(1-sweep*0.33)); zgFeather(g,18-Math.abs(i),3.6); g.restore(); }      // 뒤 깃
  for (i=-2;i<=2;i+=2) { g.save(); g.rotate(i*0.36*(calm ? 1 : 0.12+0.88*u)*(1-sweep*0.33)); zgFeather(g,19.4-Math.abs(i),4); g.restore(); }      // 앞 깃
  g.fillStyle=ZG.k; g.fillRect(-2.2,-3,4.4,14); g.fillStyle='#8a4a1c'; g.fillRect(-1.2,-2,2.4,12); g.fillStyle=ZG.g; g.fillRect(-1.2,-2,0.9,12);      // 자루
  g.fillStyle=ZG.k; g.beginPath(); g.arc(0,-1,4.2,0,TAU); g.fill(); g.fillStyle=ZG.t; g.beginPath(); g.arc(0,-1,3.2,0,TAU); g.fill(); g.fillStyle=ZG.g; g.beginPath(); g.arc(0,-1,1.6,0,TAU); g.fill();      // 깃을 묶은 옥 고리
  g.rotate(-sweep); g.strokeStyle='#ff3920'; g.lineWidth=1.4; g.beginPath(); g.moveTo(0,10); g.quadraticCurveTo(-3,14,-2,19); g.stroke(); g.fillStyle='#ff3920'; g.fillRect(-3.6,18,3.2,5); g.fillStyle=ZG.g; g.fillRect(-3.6,18,3.2,1.2);      // 붉은 술
} });
function zgCurlAt(g, G, x, y, r, up, c0, c1, c2, a, spin) {      // 말리는 바람 하나: 안으로 감기는 세 겹의 호
  var i, n=14, an, rr; g.save(); g.translate(x,y); g.scale(1,up); g.lineCap='round'; g.lineJoin='round';
  for (var pass=0;pass<3;pass++) { g.strokeStyle=pass===0 ? c0 : pass===1 ? c1 : c2; g.lineWidth=(pass===0 ? 0.32 : pass===1 ? 0.19 : 0.07)*r; g.globalAlpha*=pass===0 ? 0.8 : 1; g.beginPath();
    for (i=0;i<=n;i++) { an=spin+PI*0.9-i/n*PI*2.1; rr=r*(1-0.62*i/n); g.lineTo(cos(an)*rr-r*0.1*i/n,-r*0.6+sin(an)*rr*0.8); } g.stroke(); }
  g.restore(); }
kind('zg_wind', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {      // 길을 훑는 바람: 긴 바람 줄과 앞머리에서 말려 오르는 소용돌이. 첫 바람은 옥빛, 뒤의 바람은 불빛
  var G=K.G, calm=V.calmN, lite=V.lite||V.fxK<1, fin=p.fin, high=fin&&p.big, hot=fin||p.i>0; if (!G) return;
  var run=calm ? 1 : 0.24+0.76*out(f*(fin ? 2.3 : 1.6)), a=fade(f,0.1,0.44), w=p.len, lead=w*run, ca=cos(p.a), sa=sin(p.a), i, k;
  var c0=hot ? '#7a1410' : ZG.t, c1=hot ? ZG.o : ZG.tl, c2=hot ? '#fff4c0' : '#f0fffa', side=(p.i===1&&!fin) ? -1 : 1, R=(high ? 26 : fin ? 21 : 17)*(0.7+0.3*out(4*f));
  g.globalAlpha*=a; x-=ca*8; y-=sa*8;
  for (i=0;i<(lite ? 2 : 4);i++) { var off=(i-1.5)*5, t0=Math.max(0,lead-w*(0.5+0.1*i)), px=-sa*off, py=ca*off*0.6-6;      // 바람 줄
    G.streak(g,x+ca*t0+px,y+sa*t0+py,x+ca*lead+px,y+sa*lead+py,4.4,c0,0.7); G.streak(g,x+ca*t0+px,y+sa*t0+py,x+ca*lead+px,y+sa*lead+py,2,c1,0.9); if (i%2) G.streak(g,x+ca*t0+px,y+sa*t0+py,x+ca*lead+px,y+sa*lead+py,0.7,c2,0.9); }
  for (i=0;i<(lite ? 1 : fin ? 3 : 2);i++) { k=lead-i*w*0.3; if (k<10) continue;      // 소용돌이
    zgCurlAt(g,G,x+ca*k,y+sa*k-4,R*(1-0.18*i),side,c0,c1,c2,1,(calm ? 0 : -time*5)+i); if (high) zgCurlAt(g,G,x+ca*k,y+sa*k-4,R*0.8*(1-0.18*i),-side,c0,c1,c2,1,(calm ? 0 : time*5)+i);
    G.glow(g,x+ca*k,y+sa*k-8,R*1.1,c1,0.35); if (hot && !calm) G.fire(g,x+ca*k,y+sa*k+4,R*0.7,R*(1.1+0.3*sin(time*9+i)),time,i+5,0.9); }
} });
function zgStone(g, x, y, w, h, c0, c1, c2) { g.fillStyle=ZG.k; g.beginPath(); g.ellipse(x,y,w+1.2,h+1.2,0,0,TAU); g.fill(); g.fillStyle=c0; g.beginPath(); g.ellipse(x,y,w,h,0,0,TAU); g.fill(); g.fillStyle=c1; g.beginPath(); g.ellipse(x-w*0.18,y-h*0.25,w*0.74,h*0.62,0,0,TAU); g.fill(); g.fillStyle=c2; g.beginPath(); g.ellipse(x-w*0.36,y-h*0.46,w*0.34,h*0.26,0,0,TAU); g.fill(); }
kind('zg_stones', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {      // 팔진도의 돌무더기 여덟: 둥근 돌 셋을 쌓고 꼭대기에 작은 불. 진이 울릴 때마다 밝아진다
  var zone=V.skZone&&V.skZone[p.zid], G=K.G;
  if (!zone) { p.t=p.dur; return; }
  var dx=Math.round(cos(p.a)),dy=Math.round(sin(p.a)), pulse=zone.pulse||0, step=p.len/4, al=u01((p.dur-p.t)/0.36), sc=Math.min(1.15,step/11);
  for (var i=0;i<8;i++) {
    var up=V.calmN ? 1 : out((p.t-i*0.026)/0.28), d=(0.5+(i>>1))*step-8, side=i%2 ? 1 : -1;
    if (!up) continue;
    var sx=x+d*dx+side*13*Math.abs(dy), sy=y+d*dy+(dx ? 6+side*13 : 5);
    if (G) { G.shadow(g,sx,sy-2,8*sc,0.4*al); G.glow(g,sx,sy-8,13+8*pulse,p.big ? ZG.o : ZG.y,(0.3+0.5*pulse)*al); }
    g.save(); g.translate(sx,sy); g.scale(sc,up*sc); g.globalAlpha*=al;
    zgStone(g,0,-3,6.4,3.6,'#3e384a','#6c6570','#aca08c'); zgStone(g,0.6,-8.2,4.8,3,'#3e384a','#767082','#c4b89c'); zgStone(g,-0.4,-12.6,3.2,2.3,'#4a4456','#8a8494',pulse>0.2 ? '#fffdb7' : '#e8dcb8');
    g.restore();
    if (G && !V.calmN) { g.save(); g.globalAlpha*=al*up; G.fire(g,sx,sy-14*sc,4.4,(p.big ? 11 : 8)+pulse*8,time,i+3,0.95); g.restore(); }
  }
} });
// 8.9.32 다듬기: 길 위의 빛과 불 (한 조각이 모두 그린다. 붓은 sk2_gfx.js 의 K.G). 깃부채 · 돌무더기 · 말리는 바람도 8.9.33 에 같은 결로 다시 그렸다.
//   먼저 길이 그을리며 범위가 보이고, 바람마다 빛줄기가 길을 훑고, 마지막 바람에 길 전체가 불길로 선다. 끝나면 숯불이 천천히 식는다
kind('zg_blaze', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  var G=K.G, P=p.pts, n=P&&P.length; if (!G || !n || V.calmN) return;
  var t=p.t, tm=time, lite=V.lite, i, q, age, k, d, x0=P[0][0], y0=P[0][1], x1=P[n-1][0], y1=P[n-1][1], fin=p.fat!=null ? t-p.fat : -1, H=p.big ? 74 : 52;
  var a=Math.min(1,t*8)*u01((p.dur-t)/0.7), cool=fin>1.4 ? 1-u01((fin-1.4)/2.6)*0.7 : 1;
  g.globalAlpha*=a;
  for (i=0;i<n;i++) { k=out(u01((t-i*0.035)/0.25)); G.soft(g,P[i][0],P[i][1],15*k,'#120806',0.62,0.6); }      // 그을리는 길 (범위)
  for (i=0;i<n;i+=2) G.glow(g,P[i][0],P[i][1],17,p.big ? '#ff5a24' : '#ff8a3a',(fin>=0 ? 0.5*cool : 0.16+0.1*sin(tm*6+i)),0.55);
  for (q=0;q<p.at.length;q++) {      // 바람 한 번마다: 길을 훑는 빛줄기와 뒤따르는 작은 불
    age=t-p.at[q]; if (age<0 || age>0.7) continue; k=out(u01(age/0.28)); d=1-u01((age-0.25)/0.45);
    var hx=x0+(x1-x0)*k, hy=y0+(y1-y0)*k, bx=x0+(x1-x0)*Math.max(0,k-0.45), by=y0+(y1-y0)*Math.max(0,k-0.45), hot=q>0||p.fat===p.at[q];
    G.streak(g,bx,by-6,hx,hy-6,p.big ? 7 : 5.5,hot ? '#ff7a2a' : '#6af0d0',d);
    if (age<0.3) G.ring(g,hx,hy,6+14*k,hot ? '#ffd080' : '#c8fff0',(1-age/0.3)*0.8,{ w:1.6 });
    if (!lite) for (i=0;i<n;i++) if ((i+0.5)/n<k) G.fire(g,P[i][0],P[i][1]+4,9,(9+5*q)*d,tm,i+q*7,0.8*d,hot ? null : ['#1a8a7a','#4ad8b8','#d8fff0']);
  }
  if (fin>=0) {      // 마지막 바람: 길 전체가 불길로 선다
    k=fin<0.18 ? G.back(fin/0.18) : 1-0.85*G.io(u01((fin-0.9)/0.9));
    for (i=0;i<n;i++) { d=u01((fin-i*0.03)/0.12); if (d>0) { G.glow(g,P[i][0],P[i][1]-H*0.25*k,H*0.5*k,'#ff5a1c',0.5*d*Math.min(1,k*1.5)); G.fire(g,P[i][0],P[i][1]+5,26,H*0.55*k*d,tm*0.8,i+13,0.8*Math.min(1,k*1.5),['#a81410','#e8361c','#ff8a2a']); G.fire(g,P[i][0],P[i][1]+5,17,H*k*d*(0.8+0.3*hs(i,3)),tm,i+3,Math.min(1,k*1.5)); } }
    if (fin<0.2) for (i=0;i<n;i+=2) G.glow(g,P[i][0],P[i][1]-8,26,'#ffe6a0',(1-fin/0.2)*0.55);
    if (fin<0.5) G.ring(g,(x0+x1)/2,(y0+y1)/2,10+(p.len*0.7)*out(fin/0.5),'#ffb050',Math.pow(1-fin/0.5,2),{ w:3 });
    if (p.big && fin<1.1) for (i=1;i<n;i+=3) { d=u01((fin-0.08*i)/0.2)*(1-u01((fin-0.6)/0.5)); G.pillar(g,P[i][0],P[i][1]+4,17,130,'#ff6a20',0.9*d); }      // 적벽: 불기둥이 줄지어 솟는다
    if (!lite) {
      G.embers(g,(x0+x1)/2,(y0+y1)/2+8,Math.abs(x1-x0)+30,Math.abs(y1-y0)+60,tm*1.8,11,'#ffb040',p.big ? 18 : 12,cool);
      if (fin>0.5) for (i=0;i<n;i+=2) G.puff(g,P[i][0],P[i][1]-10,u01((fin-0.5-0.05*i)/1.8),i+5,'#3a3038',0.5,{ n:2,r:9,s:8,rise:22 });      // 걷히는 연기
    }
  }
} });
// 밀린 시전자 대신 실제 판정 칸의 양 끝을 잡아 짧게 끊긴 가장자리도 맞춘다.
function zgLine(c,big,fin,e) {
  var T=c.tiles, first=T[0], tail=T[T.length-1]; if (!first) return;
  var a=T.length>1 ? Math.atan2(tail[1]-first[1],tail[0]-first[0]) : Math.round(c.ang*2/PI)*PI/2;
  return c.fx(e ? 'zg_stones' : 'zg_wind',{x:first[0],y:first[1],x1:tail[0],y1:tail[1],a:a,len:T.length*16,
    i:c.i,big:big,fin:fin,zid:e&&e.zid,dur:e ? e.dur : fin ? 0.69 : 0.4});
}
kind('c5zg_sky', { L: 1, ink: true, draw: function (g,p,f,time,V) {      // 동남풍: 부채를 흔들 때마다 화면 위쪽을 끝에서 끝까지 쓸고 가는 바람 줄 (첫 바람은 옥빛, 뒤는 불빛). 마지막 바람 뒤에는 불티가 하늘에서 오래 내린다
  var G=K.G; if (!G || V.calmN) return; var L0=V.cam.x-10, W0=V.W/V.k+20, top=V.cam.y+60/V.k, t=p.t, A=p.at, i, j, q, fin=p.fat!=null ? t-p.fat : -1;
  for (i=0;i<A.length;i++) { q=u01((t-A[i])/0.7); if (q>=1) continue; var hot=i>0, c0=hot ? '#ff7a2a' : '#6af0d0', c1=hot ? '#fff4c0' : '#f0fffa';
    for (j=0;j<(V.lite ? 3 : 6);j++) { var yy=top+8+j*13+6*sin(j*2+i), hx=L0+W0*out(u01(q*1.3-j*0.05)), tl=90+30*hs(j,3+i), al=(1-q)*(0.5+0.5*hs(j,5)); G.streak(g,Math.max(L0,hx-tl),yy+4,hx,yy,4.4,c0,0.7*al); G.streak(g,Math.max(L0,hx-tl*0.6),yy+3,hx,yy,1.4,c1,0.9*al); } }
  if (fin>=0) { q=1-u01((fin-1.6)/1.8); G.embers(g,L0+W0/2,top+70,W0,150,time*1.2,3,'#ffb040',p.big ? 26 : 16,q); if (fin<1.2) G.glow(g,L0+W0/2,top,W0*0.6,'#ff5a1c',0.25*(1-fin/1.2),0.3); }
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

// ── 유비 (8.9.32 다듬기, 붓은 K.G): 땅에 꽂힌 큰 붉은 깃발에서 금빛 물결이 퍼지고, 아군 발밑마다 따뜻한 빛과 작은 깃발이 선다 ──
var LB = { r: '#c8282a', rd: '#6a1014', rl: '#f0645a', y: '#e8c84a', yl: '#fff4d0', k: '#1c100c' };
kind('lb_banner', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, a = fade(f, 0.04, 0.16), up = V.calmN ? 1 : G.back(u01(t / 0.3)), H = 52 * up, w = V.calmN ? 0 : sin(time * 5), w2 = V.calmN ? 0 : sin(time * 5 + 1.2), top = V.cam.y - 16, i, q, age, px = x - 9, py = y + 5;
  g.globalAlpha *= a;
  G.soft(g, px, py, 40, '#140c06', 0.6, 0.5); G.glow(g, px, py, 44, LB.y, 0.3 + 0.1 * sin(time * 4), 0.5);      // 발밑의 따뜻한 자리
  if (!V.calmN) G.lines(g, px, py, 14, 46, 14, 3, LB.yl, 0.22, 0.5);
  if (t < 0.5) G.pillar(g, px, py, 10, py - top, LB.y, (1 - t / 0.5) * 0.8);      // 꽂는 순간 하늘까지 서는 빛
  for (q = 0; q < p.at.length; q++) {      // 박자마다 퍼지는 금빛 물결
    age = t - p.at[q]; if (age < 0 || age > 1) continue;
    G.ring(g, px, py, 10 + 130 * out(age), LB.y, (1 - age) * (1 - age), { w: 5 * (1 - age) + 1 }); if (age > 0.1) G.ring(g, px, py, 8 + 100 * out(age - 0.1), LB.yl, (1 - age) * 0.7, { w: 2 });
    if (age < 0.3) G.glow(g, px + 10, py - H + 12, 30, LB.yl, (1 - age / 0.3) * 0.7);
  }
  g.save(); g.translate(px, py);
  G.shadow(g, 0, -3, 8, 0.35);
  g.fillStyle = LB.k; g.fillRect(-1.8, -H - 1, 3.6, H + 2); g.fillStyle = '#6a4a2a'; g.fillRect(-1, -H, 2, H); g.fillStyle = '#c09a60'; g.fillRect(-1, -H, 0.8, H); g.fillStyle = LB.y; g.fillRect(-2, -H - 3.4, 4, 3.4); g.fillStyle = LB.yl; g.fillRect(-2, -H - 3.4, 4, 1.2);
  for (i = 0; i < 3; i++) {      // 어두운 테 · 그늘진 천 · 붉은 천 (안에 글자처럼 보이는 것은 두지 않는다)
    var m = i === 0 ? 1.1 : 0, y0 = -H + 1, h2 = 21 * up;
    g.fillStyle = i === 0 ? LB.k : i === 1 ? LB.rd : i === 2 ? LB.r : LB.rl;
    g.beginPath(); g.moveTo(1 - m, y0 - m); g.quadraticCurveTo(12, y0 - 3 + w * 2.6 - m, 26 + m, y0 + 2 + w2 * 2.6 - m); g.lineTo(25 + m, y0 + (i > 1 ? (i === 3 ? 0.4 : 0.8) : 1) * h2 + w2 * 2.6 + m); g.quadraticCurveTo(12, y0 + (i > 1 ? (i === 3 ? 0.36 : 0.74) : 0.94) * h2 + w * 2.6 + m, 1 - m, y0 + (i > 1 ? (i === 3 ? 0.4 : 0.8) : 1) * h2 + m); g.closePath(); g.fill();
  }
  g.fillStyle = LB.y; g.fillRect(25, -H + 2 + w2 * 2.6, 1.6, 20 * up); g.fillStyle = LB.rl; g.beginPath(); g.moveTo(2, -H + 2); g.quadraticCurveTo(12, -H - 1.5 + w * 2.6, 24, -H + 3.5 + w2 * 2.6); g.lineTo(24, -H + 6 + w2 * 2.6); g.quadraticCurveTo(12, -H + 1 + w * 2.6, 2, -H + 4.5); g.fill();      // 금빛 끝단과 윗단의 밝은 면
  g.restore();
  if (!V.lite && !V.calmN) G.embers(g, px, py + 4, 70, 60, time * 0.9, 13, LB.yl, 10, 0.9);
} });
kind('lb_mini', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 (한 조각이 모두): 발밑의 빛 웅덩이, 머리 위로 솟는 가는 빛과 작은 깃발
  var G = K.G; if (!G) return; var I = p.ids, j, w, px, py, up = V.calmN ? 1 : G.back(u01(f / 0.25)), a = fade(f, 0.08, 0.35);
  g.globalAlpha *= a;
  for (j = 0; j < I.length; j++) {
    w = V.vu[I[j]]; if (!w || w.gone) continue; px = w.x * 16 + 8; py = w.y * 16 + 4;
    G.pool(g, px, py + 4, 15, LB.y, 0.7); G.ring(g, px, py + 8, 4 + 12 * out(f), LB.yl, (1 - f) * 0.9, { w: 1.6 });
    G.pillar(g, px, py + 8, 5, 46, LB.y, 0.55 * (1 - f * 0.6));
    g.save(); g.translate(px + 7, py - 26 - up * 5); G.glow(g, 0, -3, 9, LB.y, 0.7);
    g.fillStyle = LB.k; g.fillRect(-0.9, -9, 1.8, 14); g.fillStyle = '#c09a60'; g.fillRect(-0.4, -8.5, 0.8, 13); g.fillStyle = LB.k; g.fillRect(-8.6, -9.6, 8.6, 6.8); g.fillStyle = LB.r; g.fillRect(-8, -9, 8, 5.6); g.fillStyle = LB.rl; g.fillRect(-8, -9, 8, 1.6); g.fillStyle = LB.y; g.fillRect(-8, -4.4, 8, 1); g.restore();
    if (f < 0.5) G.flare(g, px, py - 12, 9, LB.yl, 1 - f / 0.5, 0.3);
    if (!V.lite && !V.calmN) G.embers(g, px, py + 6, 16, 34, time * 1.6 + j, j + 3, LB.yl, 4, 1);
  }
} });
both('liubei', function (big) { var L = last('liubei', big);
  return { motion: big ? '깃발 빛을 세 번 켜기' : '인덕의 깃발을 꽂기',
    cast: function (c) { open(c, '#e8c84a', L + 1.4, 'chant'); c.lbB = c.fx('lb_banner', { x: c.ux, y: c.uy, at: [], dur: L + 2 }); c.light(c.ux, c.uy, 30, LB.y, 0.5, 0.5); c.shake(0.12); K.G.buzz(c, 18); },
    beat: function (c, i, fin) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8); if (c.lbB) c.lbB.at.push(c.lbB.t);
      c.sfx('heal').light(c.ux, c.uy, 40, LB.yl, 0.6, 0.4); K.G.buzz(c, fin ? [40, 30, 80] : 22); if (fin) c.flash(LB.yl, 0.06).wash(LB.y, 0.06, 0.8);
      if (I.length) { var q = c.pos(I[0]); if (q) c.fx('lb_mini', { x: q[0], y: q[1], ids: I, dur: fin ? 1.3 : 0.9 }); } } };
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
kind('lu_ring', { L:1, ink:true, draw:function(g,p,f,time,V) {
  var o=follow(V,p), u=u01((p.t-p.tick)/p.span), calm=V.calmN, lite=V.lite || V.fxK<1;
  var turn=p.fin ? out(u)*0.24 : u*(0.45+0.55*u), a=calm ? -0.74+0.68*out(p.t/p.span) : TAU*turn;
  var r=p.big ? 48 : 41, h=0.47, dx=cos(a), dy=h*sin(a), alpha=Math.min(1,p.t*14,p.fin ? 1-u*u : 1);
  var span=(calm ? 2.4 : 4.8)*out(p.t*4)*(p.fin ? 1-u : 1), s=0.7+0.3*out(p.t*6);
  g.translate(o[0],o[1]-17-5*s); g.rotate(p.a); g.scale(s,s);
  g.globalAlpha=alpha*(calm ? 0.55 : 0.9);
  luArc(g,r,h,a,span,11,'#901236'); luArc(g,r,h,a,span,8,luRed);
  luArc(g,r,h,a,span*0.86,3,p.big ? luGold : '#ff9767');
  if (p.big) {
    luArc(g,r-15,h,a+PI,span,7,luRed); luArc(g,r-15,h,a+PI,span*0.9,2,luHot);
  }
  if (!lite && !calm) luArc(g,r+3,h,a-0.45,span*0.65,1.7,luHot);
  g.globalAlpha=alpha;
  g.rotate(Math.atan2(dy,dx));
  // 비스듬히 돌아 자루만 줄여도 양쪽 초승달 날은 맞닿지 않게 남긴다.
  var l=r*Math.sqrt(dx*dx+dy*dy), w=0.65+0.35*Math.abs(dx), b=l-30*w;
  g.fillStyle='#290f26'; g.fillRect(-l*0.7,-2,l*0.7+b+9,4);
  g.fillStyle='#d23826'; g.fillRect(-l*0.7,-1,l*0.7+b+7,2);
  g.fillStyle=luGold; g.fillRect(-l*0.7,-2,4,4); g.fillRect(b-4,-2,2,4);
  g.translate(b,0); g.scale(w,1);
  var y=calm ? -13 : -14+sin(a)*5;
  gyPoly(g,'#8e0d35',[5,1,-4,-5,-17,y-1,-12,y,-21,y-7,-5,y-4,4,-5]);
  gyPoly(g,luRed,[5,0,-2,-5,-14,y,-7,y+1,-19,y-6,-5,y-3,3,-5]);
  gyPoly(g,luGold,[4,0,0,-4,-8,y+2,0,-7]);
  g.scale(1.15,1.15); luHead(g);
} });
// 적토마가 지나는 줄을 따라 길게 휘는 날빛. 적이 실제로 맞은 자리에만 불똥이 튄다.
kind('lu_sweep',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y) {
  var calm=V.calmN, lite=V.lite || V.fxK<1, q=out(f*1.4), R=p.len, a=(1-f*f)*(calm ? 0.5 : 1), i;
  g.save(); g.translate(x,y-8); g.rotate(p.a); if (p.back) g.scale(1,-1);
  g.translate(R/2,0); g.scale(R/96, (p.back ? 1.25 : 1)*(1-0.5*f));
  g.globalAlpha=a;
  var t=calm ? 0 : q;
  luArc(g,48+3*t,0.39,-0.85+t*1.8,4.8*(1-f),23,'#ad0b38');
  luArc(g,48+3*t,0.39,-0.85+t*1.8,4.6*(1-f),15,luRed);
  luArc(g,48+3*t,0.39,-0.85+t*1.8,4.1*(1-f),6,p.back ? luHot : luGold);
  if (!lite && !calm) luArc(g,53,0.4,-1+t*1.8,3.5*(1-f),2,luHot);
  // 칼날에서 떨어진 금속 가루는 곡선의 바깥쪽으로 흩어진다.
  if (!lite && !calm) for (i=0;i<9;i++) {
    var j=hs(i,17), k=j*3.3-2.4+q, r=45+q*(12+hs(i,25)*14);
    g.save(); g.translate(cos(k)*r,sin(k)*r*0.41); g.rotate(k+PI/2);
    g.scale(1-f,1-f);
    gyPoly(g,i%3 ? luGold : luRed,[0,-1,-5-j*5,0,0,1.6,2,0]); g.restore();
  }
  g.globalAlpha=a*(1-f);
  gyPoly(g,luRed,[-45+65*f,2,26,-6,21,-3,54,-5,38,1,46,1,17,4]);
  gyPoly(g,luHot,[-38+65*f,2,27,-3,23,-1,51,-4,30,1]);
  g.restore();
  // 말 그림자는 칼날의 빈 쪽을 달려 끝에서 잔광과 함께 사라진다.
  if (R>0) {
    var d=R*(calm ? 0.9 : 0.18+0.86*out(f*1.65));
    g.save(); g.translate(x,y-8); g.rotate(p.a); g.translate(d,(p.back ? -1 : 1)*9);
    if (cos(p.a)<-0.01) g.scale(1,-1);
    g.globalAlpha=Math.min(1,f*7,(1-f)*2.7)*(calm ? 0.55 : 0.96);
    if (K.G) { K.G.glow(g,0,-2,22,luRed,0.45); K.G.streak(g,-44,-5,-14,-5,3,luRed,0.7); K.G.streak(g,-38,1,-12,1,2,luGold,0.7); K.G.streak(g,-30,6,-12,6,1.4,luHot,0.6); } g.scale(1.25,1.25); luHorse(g);      // 뒤로 끌리는 바람 줄
    g.restore();
  }
  if (calm) return;
  for (i=0;i<p.pts.length;i++) {
    g.save(); g.translate(p.pts[i][0],p.pts[i][1]); g.rotate(p.a+(p.back ? 0.72 : -0.72));
    g.globalAlpha=a*(1-f); g.scale(1-f,1-f);
    gyPoly(g,luGold,[-15,0,-3,-2,0,-8,2,-2,19,0,2,2,0,8,-2,2]);
    gyPoly(g,luHot,[-12,0,-1,-1,0,-6,1,-1,14,0,1,1,0,6,-1,1]);
    g.restore();
  }
} });
// 8.9.32 다듬기 (붓은 K.G): 달릴 길이 먼저 붉게 그을리고, 쓸 때마다 길을 가르는 붉은 날빛과 말발굽 먼지. 지나간 골이 달아올랐다가 천천히 식는다
kind('lu_trail', { L:0, ink:true, draw:function(g,p,f,time,V) {
  var G=K.G, P=p.pts, n=P&&P.length; if (!G || !n || V.calmN) return;
  var t=p.t, i, q, age, k, d, x0=p.sx, y0=p.sy, x1=P[n-1][0], y1=P[n-1][1], fin=p.fat!=null ? t-p.fat : -1, cool=fin>1.2 ? 1-u01((fin-1.2)/2.8)*0.75 : 1;
  g.globalAlpha*=Math.min(1,t*9)*u01((p.dur-t)/0.6);
  for (i=0;i<n;i++) { k=out(u01((t-i*0.03)/0.22)); G.soft(g,P[i][0],P[i][1],14*k,'#14060a',0.62,0.55); }
  G.glow(g,x0,y0,20,luRed,0.4*(fin<0 ? 1 : cool),0.5);
  if (p.at.length) {      // 창끝이 땅을 긁고 간 골: 어두운 줄 위에 달아오른 빛
    g.save(); g.lineCap='round'; g.strokeStyle='#1c060c'; g.lineWidth=3.6; g.beginPath(); g.moveTo(x0,y0+2); g.lineTo(x1,y1+2); g.stroke(); g.restore();
    G.streak(g,x0,y0+2,x1,y1+2,1.6+1.2*cool,'#ff3a2a',(0.15+0.5*cool)*(fin<0 ? 1 : cool));
    if (!V.lite) G.embers(g,(x0+x1)/2,(y0+y1)/2+8,Math.abs(x1-x0)+24,Math.abs(y1-y0)+34,time*1.5,7,'#ff8a4a',p.big ? 14 : 9,cool);
  }
  for (q=0;q<p.at.length;q++) {
    age=t-p.at[q]; if (age<0 || age>1.5) continue; k=out(u01(age/0.2));
    if (age<0.45) G.streak(g,x0+(x1-x0)*Math.max(0,k-0.6),y0+(y1-y0)*Math.max(0,k-0.6)-8,x0+(x1-x0)*k,y0+(y1-y0)*k-8,p.big ? 9 : 7.5,q ? luGold : luRed,1-age/0.45);
    for (i=0;i<n;i+=1) { d=u01((age-i*0.025)/1.3); if (d>0 && d<1 && (i+q)%2===0) G.puff(g,P[i][0],P[i][1]+5,d,i+q*5,'#c9b79a',0.6,{ n:2,r:9,s:6.5,rise:8,flat:1 }); }      // 말발굽 먼지
  }
} });
// 끝내기 (그림만): 쓸고 지나간 골이 앞에서부터 차례로 붉게 터져 오른다. 각성은 두 겹의 붉은 원이 땅에 찍힌다
kind('lu_burst', { L:1, ink:true, draw:function(g,p,f,time,V) {
  var G=K.G, P=p.pts, n=P&&P.length, i, d, k, t=p.t; if (!G || !n || V.calmN) return;
  for (i=0;i<n;i++) {
    d=(t-i*0.045)/0.55; if (d<=0 || d>=1) continue; k=d<0.2 ? G.back(d/0.2) : 1-G.io((d-0.2)/0.8);
    G.fire(g,P[i][0],P[i][1]+5,12,(p.big ? 46 : 34)*k,time,i+9,Math.min(1,k*1.5),['#c8102a','#ff4a2a','#ffd0a0']);
    if (d<0.3) { G.glow(g,P[i][0],P[i][1]-6,15,luHot,(1-d/0.3)*0.6); G.ring(g,P[i][0],P[i][1]+4,4+15*out(d/0.3),luRed,(1-d/0.3)*0.9,{ w:2 }); }
    if (!V.lite && i%2===0) G.debris(g,P[i][0],P[i][1]+3,d,i+4,'#6a3a30',{ n:4,r:16,h:18,s:2.4 });
  }
  if (p.big && t<0.7) { k=t/0.7; G.ring(g,p.ex,p.ey+4,10+52*out(k),luRed,(1-k)*(1-k),{ w:5*(1-k)+1 }); G.ring(g,p.ex,p.ey+4,6+34*out(k),luGold,(1-k)*0.9,{ w:2.4 }); }
} });
kind('c5lu_sky', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {      // 끝내기: 화극이 그리는 붉은 초승달이 화면 위쪽까지 크게 한 번 돈다. 어두운 붉은 테 · 붉은 몸 · 금빛 심, 날 끝에 화극의 날이 따라간다
  var G=K.G; if (!G || V.calmN) return; var R=p.big ? 118 : 96, q=Math.min(0.99,f*1.15), h=p.a-PI/2+3.6*(out(u01(f/0.6))-0.5);
  G.slash(g,x,y-10,p.a-PI/2,R,q,'#7a0c1c',{ arc:3.6,w:0.34,sq:0.8,stay:0.4,tail:0.5 }); G.slash(g,x,y-10,p.a-PI/2,R,q,luRed,{ arc:3.5,w:0.22,sq:0.8,stay:0.4,tail:0.5 }); G.slash(g,x,y-10,p.a-PI/2,R,q,luGold,{ arc:3.3,w:0.07,sq:0.8,stay:0.4,tail:0.5 });
  if (f<0.62) { g.save(); g.translate(x+cos(h)*(R-26),y-10+sin(h)*(R-26)*0.8); g.rotate(Math.atan2(sin(h)*0.8,cos(h))); g.scale(1.5,1.5); g.globalAlpha*=1-u01((f-0.5)/0.12); luHead(g); g.restore(); }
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
kind('zf_spear',{L:1,ink:true,draw:function(g,p,f,time,V){
  if(!DS.ultMotion.visibleCaster(V,p.castState))return;
  var o=follow(V,p),calm=V.calmN,lite=DS.ultMotion.compact(V),ready=p.tick==null,t=ready ? p.t : p.t-p.tick;
  var up=ready ? out(t/p.span) : 1,wind=ready||p.fin ? 0 : sin(PI*u01((t-0.14)/(p.span-0.14)));
  var a=calm ? 0.62 : 0.66+0.58*(1-up)-0.51*wind,fall=calm||ready ? 0 : out(t/0.09);
  var alpha=fade(f,0.06,0.22),i;
  g.translate(o[0],o[1]+11);
  g.scale(p.face,1);g.imageSmoothingEnabled=false;
  if(wind>0&&!calm){
    g.globalAlpha=alpha*wind;
    for(i=-1;i<=1;i+=2){
      g.save();g.scale(i,1);g.translate(30-20*wind,-7);zfFork(g);g.restore();
    }
  }
  g.globalAlpha=alpha*(calm ? 0.76 : 1);
  g.translate(-3,calm ? 0 : -6+6*fall-5*wind);g.rotate(a);g.scale(1,0.77+0.23*up);
  g.fillStyle=zfInk;g.fillRect(-2,-38,4,40);
  g.fillStyle='#575067';g.fillRect(-1,-38,1,40);
  g.fillStyle=zfGold;g.fillRect(-2,-2,4,2);g.fillRect(-2,-34,4,3);
  for(i=0;i<4;i++)g.fillRect(-1,-26+3*i,2,1);
  var flap=calm ? 0 : 4*sin(p.t*17);
  gyPoly(g,'#850f30',[0,-38,-6,-34,-16,-31+flap,-22,-26+flap,-12,-28+flap,-15,-25+flap,0,-32]);
  gyPoly(g,'#ff4034',[0,-37,-7,-33,-15,-31+flap,-19,-28+flap,-10,-30+flap,-11,-28+flap,0,-33]);
  g.save();g.translate(0,3);g.scale(1.08,1.08);zfHead(g);g.restore();
  if(!lite&&!calm&&wind>0){
    g.globalAlpha=wind;
    gyPoly(g,zfIvory,[2,-63,3,-56,9,-55,3,-54,2,-46,1,-54,-5,-55,1,-56]);
  }
}});
kind('zf_roar',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){
  var calm=V.calmN,lite=DS.ultMotion.compact(V),i,q,r,z,t=p.t;
  for(i=0;i<(p.twice ? 2 : 1);i++){
    q=calm ? 0.66 : u01((t-i*0.075)/0.61);
    if(q<=0)continue;
    r=(0.22+0.78*out(q))*(i ? 0.73 : 1);
    g.globalAlpha=u01((1-f)*1.65)*(calm ? 0.5 : i ? 0.85 : 1);
    g.save();g.translate(x,y-3);g.scale(r,i ? -r : r);zfRing(g);g.restore();
  }
  if(calm||lite||t>0.24)return;
  z=1-t/0.24;
  for(i=0;i<p.pts.length;i++){
    q=p.pts[i];g.save();g.translate(q[0],q[1]);g.rotate(q[2]);g.scale(z,z);
    g.globalAlpha=z;
    gyPoly(g,'#d9471e',[-5,0,7,-8,3,-2,18,0,3,2,7,8]);
    gyPoly(g,zfIvory,[-3,0,5,-5,2,-1,15,0,2,1,5,5]);g.restore();
  }
}});
// 8.9.32 다듬기 (붓은 K.G): 호령의 힘이 땅에 보인다. 먼저 발밑이 그을리고 금이 가며, 호령마다 고리 셋이 밀려 나가고 돌이 튄다. 금은 달아올랐다가 천천히 식는다
kind('zf_quake',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var G=K.G; if(!G||V.calmN)return;
  var t=p.t,R=40,i,q,age,k,last=p.at.length ? t-p.at[p.at.length-1] : -1,hot=last<0 ? 0.35 : 1-u01((last-1.2)/3)*0.7,an;
  g.globalAlpha*=Math.min(1,t*10)*u01((p.dur-t)/0.6); y+=4;
  G.soft(g,x,y,R*1.45*out(u01(t/0.25)),'#0e0908',0.8,0.55); G.soft(g,x,y,R*0.95*out(u01(t/0.25)),'#0e0908',0.55,0.55);
  G.glow(g,x,y,R*1.1,zfGold,0.3*hot,0.5);
  G.crack(g,x,y-4,R*(0.45+0.5*out(u01((last<0 ? t : last+0.3)/0.35))),3,0.9,zfGold); if(p.big&&p.at.length>1)G.crack(g,x,y-4,R*1.1,8,0.8*hot,zfGold);
  G.ring(g,x,y,R,zfGold,0.2+0.25*hot,{w:1.2});
  for(q=0;q<p.at.length;q++){
    age=t-p.at[q];if(age<0||age>1.5)continue;
    for(i=0;i<3;i++){k=u01((age-i*0.07)/0.5);if(k>0&&k<1)G.ring(g,x,y,8+(R*1.5+i*6)*out(k),i===1 ? zfIvory : zfGold,(1-k)*(1-k),{w:(5-i)*(1-k)+1});}
    if(age<0.3)G.lines(g,x,y-8,R*(0.3+age),R*(0.9+2*age),18,q+3,zfIvory,(1-age/0.3)*0.7,0.6);
    if(!V.lite){if(age<0.55)G.debris(g,x,y,age/0.55,q+5,'#7a6a58',{n:12,r:R*1.3,h:20,s:2.8});
      for(i=0;i<8;i++){an=(i+0.5*hs(i,q))/8*TAU;G.puff(g,x+cos(an)*R*(0.9+0.4*out(u01(age/0.7))),y+sin(an)*R*0.5*(0.9+0.4*out(u01(age/0.7))),u01(age/1.45),i+q*9,'#cdbb9c',0.7,{n:2,r:9,s:7.5,rise:9,flat:1});}}
  }
  if(!V.lite)G.embers(g,x,y+R*0.4,R*2,R*1.3,time,21,zfGold,8,hot);
}});
kind('c5zf_sky',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){      // 호령: 소리의 겹이 화면 끝까지 퍼진다. 어두운 테 · 금빛 · 밝은 심의 세 겹 고리가 셋, 끝내기에는 금빛 기둥이 화면 위 끝까지 솟는다
  var G=K.G; if(!G||V.calmN)return; var i,q,R=p.fin ? 230 : 150,top=V.cam.y-14;
  for(i=0;i<3;i++){q=u01((f-i*0.12)/0.7);if(q<=0||q>=1)continue;var r=14+R*out(q),al=(1-q)*(1-q);
    G.ring(g,x,y-6,r,'#3a2408',0.8*al,{w:(p.fin ? 16 : 10)*(1-q)+2,sq:0.8});G.ring(g,x,y-6,r,zfGold,al,{w:(p.fin ? 9 : 6)*(1-q)+1,sq:0.8});G.ring(g,x,y-6,r,zfIvory,al,{w:2*(1-q)+0.6,sq:0.8});}
  if(p.fin){q=1-u01(f/0.6);if(q>0){G.pillar(g,x,y+4,(p.big ? 34 : 26)*q,y+4-top,'#8a5a14',0.7*q);G.pillar(g,x,y+4,(p.big ? 20 : 15)*q,y+4-top,zfGold,0.85*q);G.pillar(g,x,y+4,5*q,y+4-top,zfIvory,0.9*q);}
    if(!V.lite)G.embers(g,x,y-40,200,200,time*1.3,9,zfGold,16,1-u01((f-0.4)/0.6));}
}});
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
kind('c5fr_fall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 프로도: 하늘에서 큰 금빛 고리 하나가 떨어져 땅에 박히고, 달아오른 채 오래 남는다 (글자 없는 민무늬 고리)
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var fall = u01(t / 0.22), ry = (V.cam.y - 20) + (y + 4 - (V.cam.y - 20)) * fall * fall, land = t - 0.22, R = 34, sq = land < 0 ? 0.9 : 0.42, hot = land < 0 ? 1 : 1 - u01(land / 2.6) * 0.7;
  if (land >= 0) { G.soft(g, x, y + 4, R * 1.5, '#140c04', 0.75 * cool, 0.5); G.soft(g, x, y + 4, R, '#140c04', 0.5 * cool, 0.5); G.crack(g, x, y + 2, R * 1.1, 7, 0.9 * cool, '#ffb030'); G.glow(g, x, y + 4, R * 1.3, '#ff8a20', 0.45 * hot * cool, 0.5);
    if (land < 0.5) { q = 1 - land / 0.5; G.pillar(g, x, y + 4, 30 * q, y - V.cam.y + 20, '#a85a10', 0.7 * q); G.pillar(g, x, y + 4, 16 * q, y - V.cam.y + 20, '#ffc040', 0.85 * q); G.pillar(g, x, y + 4, 4 * q, y - V.cam.y + 20, '#fff4c0', 0.9 * q); }
    for (i = 0; i < 3; i++) { q = u01((land - i * 0.09) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y + 4, 10 + 90 * out(q), i === 1 ? '#fff4c0' : '#ffc040', (1 - q) * (1 - q), { w: (8 - i * 2) * (1 - q) + 1 }); }
    if (!V.lite && !V.calmN) G.embers(g, x, y + 8, 110, 110, time * 1.2, 5, '#ffc040', 14, cool); }
  g.save(); g.translate(x, land < 0 ? ry : y + 4); g.globalAlpha *= land < 0 ? 1 : cool; g.scale(1, sq); g.lineJoin = 'round';      // 고리: 어두운 테 · 금 · 달아오른 안쪽 · 밝은 줄
  g.strokeStyle = '#3a2004'; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); g.strokeStyle = '#e0a020'; g.lineWidth = 6.4; g.stroke(); g.strokeStyle = '#ff7a1c'; g.globalAlpha *= hot; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, R - 1.6, 0, TAU); g.stroke(); g.globalAlpha /= hot || 1;
  g.strokeStyle = '#fff0b0'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, R + 1.6, PI * 1.05, PI * 1.7); g.stroke(); g.restore();
  if (land < 0) { G.streak(g, x, Math.max(V.cam.y - 20, ry - 90), x, ry, 12, '#ffc040', 0.6); G.streak(g, x, Math.max(V.cam.y - 20, ry - 60), x, ry, 4, '#fff4c0', 0.9); }
} });
kind('c5lb_oath', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 유비: 복숭아 꽃잎이 화면 위에서 끝까지 흩날리고, 깃발 자리에 금빛 둘레가 오래 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = Math.min(1, t * 3);
  G.soft(g, x, y + 4, 56, '#141008', 0.5 * cool, 0.5); G.glow(g, x, y + 4, 50, '#ffd040', 0.3 * cool, 0.5); G.ring(g, x, y + 4, 46, '#ffd040', 0.7 * cool, { w: 2.2 }); G.ring(g, x, y + 4, 40, '#fff4c0', 0.5 * cool, { w: 1 });
  for (i = 0; i < 3; i++) { q = ((time * 0.5 + i / 3) % 1); G.ring(g, x, y + 4, 10 + 36 * q, '#ffe890', (1 - q) * 0.5 * cool, { w: 1.4 }); }
  if (V.calmN) return; G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time, 13, ['#ffb8cc', '#ffe0ea', '#ff8aa8'], V.lite ? 14 : 30, k * cool, { s: 3.6, fall: 0.5, sway: 12 });
  if (t < 1) G.glow(g, L0 + W0 / 2, top, W0 * 0.6, '#ffd890', 0.22 * (1 - t), 0.3);
} });
kind('c5lu_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여포: 화극이 긁고 간 붉은 초승달 골이 땅에 남아 오래 탄다
  var G = K.G; if (!G || V.calmN) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var R = 44, a0 = p.a - 1.2, n = 9, k = out(u01(t / 0.18)); y += 4;
  G.soft(g, x, y, R * 1.4, '#140606', 0.7 * cool, 0.5);
  g.save(); g.lineCap = 'round'; g.globalAlpha *= 0.4 + 0.6 * cool; g.strokeStyle = '#1a0808'; g.lineWidth = 7; g.beginPath(); for (i = 0; i <= 16; i++) { q = a0 + 2.4 * k * i / 16; g.lineTo(x + cos(q) * R, y + sin(q) * R * 0.5); } g.stroke(); g.strokeStyle = '#e02a1c'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#ffd060'; g.lineWidth = 1; g.globalAlpha *= cool; g.stroke(); g.restore();
  for (i = 0; i < (V.lite ? 3 : n); i++) { q = a0 + 2.4 * (i + 0.5) / n; G.fire(g, x + cos(q) * R, y + sin(q) * R * 0.5, 7, (16 + 10 * hs(i, 3)) * cool, time, i + 2, Math.min(1, cool * 1.5)); }
  if (!V.lite) G.embers(g, x, y, 120, 100, time * 1.3, 4, '#ff6a30', 14, cool);
} });
if (K.w5last) { K.w5last('frodo', function (c) { c.fx('c5fr_fall', { x: c.cx, y: c.cy, dur: 4.2 }); c.at(0.22, function (c2) { c2.shake(0.3).boom('slam'); K.G.buzz(c2, [60, 30, 120]); }); });
  K.w5last('liubei', function (c) { c.fx('c5lb_oath', { x: c.ux, y: c.uy, dur: 4.4 }); });
  K.w5last('lubu', function (c) { c.fx('c5lu_scar', { x: c.ux, y: c.uy, a: c.ang, dur: 4.4 }); }); }

kind('c5sr_ash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 사우론: 눈이 훑고 간 자리가 오래 타고, 붉게 물든 하늘에서 재가 화면 가득 내린다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 4 : 8;
  G.soft(g, x, y + 4, 62, '#140604', 0.75 * cool, 0.5); G.soft(g, x, y + 4, 40, '#140604', 0.5 * cool, 0.5); G.crack(g, x, y + 2, 46, 11, 0.9 * cool, '#ff6a1c'); G.glow(g, x, y + 4, 52, '#ff4a10', 0.4 * cool, 0.5);
  if (V.calmN) return; for (i = 0; i < n; i++) { q = hs(i, 3) * TAU; var d = 14 + 34 * hs(i, 5); G.fire(g, x + cos(q) * d, y + 4 + sin(q) * d * 0.45, 8, (18 + 12 * hs(i, 7)) * cool, time, i + 6, Math.min(1, cool * 1.5)); }
  G.glow(g, L0 + W0 / 2, top - 10, W0 * 0.7, '#c81a08', 0.3 * cool, 0.3);
  G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time, 17, ['#2a1410', '#6a3020', '#ff8a30'], V.lite ? 14 : 28, Math.min(1, t * 3) * cool, { s: 2.6, fall: 0.4, sway: 7 });
} });
kind('c5gl_stars', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 갈라드리엘: 별빛이 화면 위에서 성역으로 오래 쏟아지고, 은빛 물 거울에 동심원이 퍼진다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 6 : 12;
  G.soft(g, x, y + 4, 56, '#0a1020', 0.55 * cool, 0.5); g.save(); g.globalAlpha *= 0.5 * cool; g.fillStyle = '#9ac0e8'; g.beginPath(); g.ellipse(x, y + 5, 42, 19, 0, 0, TAU); g.fill(); g.fillStyle = '#eaf6ff'; g.beginPath(); g.ellipse(x - 9, y + 1, 20, 6, 0, 0, TAU); g.fill(); g.restore();
  for (i = 0; i < 3; i++) { q = ((time * 0.6 + i / 3) % 1); G.ring(g, x, y + 5, 6 + 40 * q, '#ffffff', (1 - q) * 0.7 * cool, { w: 1.4 }); }
  if (V.calmN) return; for (i = 0; i < n; i++) { q = ((time * (0.35 + 0.25 * hs(i, 3)) + hs(i, 5)) % 1); var sx = x + (hs(i, 7) - 0.5) * 150, sy = top + (y - top) * q, al = cool * Math.min(1, t * 3) * (q < 0.85 ? 1 : (1 - q) / 0.15);
    G.streak(g, sx + 6, sy - 26, sx, sy, 2.4, '#bcd8ff', 0.6 * al); G.flare(g, sx, sy, 5 + 3 * hs(i, 9), '#ffffff', al, time * 2 + i); }
} });
if (K.w5last) { K.w5last('sauron', function (c) { c.fx('c5sr_ash', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('galadriel', function (c) { c.fx('c5gl_stars', { x: c.ux, y: c.uy, dur: 4.4 }); }); }
function c5gouge(g, x, y, ang, len, w, hot, a, cool) { var ca = cos(ang), sa = sin(ang) * 0.5, nx = -sa, ny = ca * 0.5, x0 = x - ca * len, y0 = y - sa * len, x1 = x + ca * len, y1 = y + sa * len, b = len * 0.22; function lens(k) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x + nx * (b + k), y + ny * (b + k), x1, y1); g.quadraticCurveTo(x + nx * (b - k), y + ny * (b - k), x0, y0); g.fill(); } g.save(); g.globalAlpha *= a; g.fillStyle = '#140c08'; lens(w); g.fillStyle = hot; g.globalAlpha *= 0.3 + 0.7 * cool; lens(w * 0.4); g.restore(); }
kind('c5gm_gouge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 김리: 도끼가 찍고 간 깊은 골 셋이 달아오른 채 오래 남고, 돌 부스러기가 화면 위에서 떨어진다. 흙먼지
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = out(u01(t / 0.15));
  G.soft(g, x, y + 4, 60, '#140c06', 0.7 * cool, 0.5); for (i = 0; i < 3; i++) c5gouge(g, x + (i - 1) * 16, y + 4 + (i - 1) * 3, -0.9 + i * 0.5, 30 * k, 7, '#ff8a2a', 1, cool);
  G.glow(g, x, y + 4, 44, '#ff7a1c', 0.3 * cool, 0.5); if (V.calmN) return; if (G.dust) G.dust(g, x, y + 8, u01(t / 2.8), 41, 0.6 * cool, 1.3);
  G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time * 1.8, 43, ['#5a4a3c', '#8a7a68', '#c8b8a0'], V.lite ? 10 : 20, Math.min(1, t * 3) * cool, { s: 3, fall: 1, sway: 2 }); G.embers(g, x, y, 110, 90, time * 1.3, 2, '#ffb050', 12, cool);
} });
kind('c5sa_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 사루만: 터진 자리가 보랏빛 불로 오래 타고, 보랏빛 연기가 화면 위까지 말려 오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 4 : 8, j;
  G.soft(g, x, y + 4, 60, '#0e0614', 0.75 * cool, 0.5); G.crack(g, x, y + 2, 44, 45, 0.9 * cool, '#c87aff'); G.glow(g, x, y + 4, 50, '#8a3ad8', 0.4 * cool, 0.5);
  if (V.calmN) return; for (i = 0; i < n; i++) { q = hs(i, 3) * TAU; var d = 10 + 36 * hs(i, 5); G.fire(g, x + cos(q) * d, y + 4 + sin(q) * d * 0.45, 8, (18 + 12 * hs(i, 7)) * cool, time, i + 8, Math.min(1, cool * 1.5), ['#4a1a8a', '#a85aff', '#f0d8ff']); }
  g.save(); g.lineCap = 'round'; for (i = 0; i < (V.lite ? 2 : 3); i++) for (var ps = 0; ps < 2; ps++) { g.beginPath(); for (j = 0; j <= 14; j++) { q = j / 14; g.lineTo(x + (i - 1) * 26 + sin(q * 6 + time * 1.6 + i * 2) * (6 + 22 * q), y - 6 - (y - top + 20) * q * out(u01(t / 0.8))); } g.globalAlpha = (ps ? 0.5 : 0.4) * cool; g.strokeStyle = ps ? '#b890e8' : '#2a1440'; g.lineWidth = ps ? 5 : 13; g.stroke(); } g.restore();
} });
kind('c5bo_horn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 보로미르: 뿔나팔 소리의 흰 겹이 화면 끝까지 거듭 퍼지고, 흰 깃발 천이 화면 위에서 내린다. 발밑의 은빛 둘레
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q;
  G.soft(g, x, y + 4, 56, '#0c1014', 0.55 * cool, 0.5); G.glow(g, x, y + 4, 50, '#d8e8f8', 0.35 * cool, 0.5); G.ring(g, x, y + 4, 46, '#ffffff', 0.7 * cool, { w: 2 });
  for (i = 0; i < 4; i++) { q = ((t * 0.5 + i / 4) % 1); var r = 14 + 200 * q, a0 = p.a - 0.7, al = (1 - q) * (1 - q) * cool; g.save(); g.lineCap = 'round'; g.globalAlpha *= al; g.strokeStyle = '#3a4250'; g.lineWidth = 7 * (1 - q) + 2; g.beginPath(); g.ellipse(x, y - 6, r, r * 0.8, 0, a0, a0 + 1.4); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 3.4 * (1 - q) + 1; g.stroke(); g.restore(); }
  if (V.calmN) return; G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time, 47, ['#ffffff', '#e0e8f0', '#c8a040'], V.lite ? 8 : 16, Math.min(1, t * 3) * cool, { s: 6, fall: 0.35, sway: 18 });
} });
kind('c5eo_dawn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 에오메르: 기병이 지나간 줄에 말발굽 자국과 흙먼지가 오래 남고, 화면 위쪽에 동트는 빛이 번진다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var ca = cos(p.a), sa = sin(p.a), n = 12;
  g.save(); g.globalAlpha *= 0.8 * cool; for (i = 0; i < n; i++) { q = i / n; var hx = x + ca * (10 + 150 * q) + (i % 2 ? 5 : -5) * sa, hy = y + 6 + sa * (10 + 150 * q) * 0.6 - (i % 2 ? 5 : -5) * ca * 0.5; if (q > t * 3) break; g.strokeStyle = '#1c140c'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.arc(hx, hy, 3.4, p.a + 0.9, p.a + TAU - 0.9); g.stroke(); } g.restore();
  if (V.calmN) return; if (G.dust) for (i = 0; i < 3; i++) G.dust(g, x + ca * (30 + i * 50), y + 6 + sa * (30 + i * 50) * 0.6, u01((t - i * 0.12) / 2.6), 51 + i, 0.6 * cool, 1.2);
  g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createLinearGradient(0, V.cam.y - 10, 0, top + 120); gr.addColorStop(0, 'rgba(255,190,90,' + (0.5 * cool * Math.min(1, t * 2)).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(L0, V.cam.y - 10, W0, top + 130 - V.cam.y); g.restore();
  for (i = 0; i < (V.lite ? 3 : 5); i++) G.streak(g, L0 + W0 * (0.1 + 0.2 * i), V.cam.y - 10, L0 + W0 * (0.1 + 0.2 * i) + 30, top + 110, 14, '#ffd890', 0.16 * cool * Math.min(1, t * 2));
  G.embers(g, L0 + W0 / 2, top + 120, W0, 220, time, 53, '#ffe0a0', V.lite ? 8 : 16, cool);
} });
if (K.w5last) { K.w5last('gimli', function (c) { c.fx('c5gm_gouge', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('saruman', function (c) { c.fx('c5sa_smoke', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('boromir', function (c) { c.fx('c5bo_horn', { x: c.ux, y: c.uy, a: c.ang, dur: 4.4 }); });
  K.w5last('eomer', function (c) { c.fx('c5eo_dawn', { x: c.ux, y: c.uy, a: c.ang, dur: 4.4 }); }); }
})();
