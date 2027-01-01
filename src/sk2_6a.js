// 필살기 대개편 (sk2) 6번 몫의 첫 묶음 (나뭇잎 마을 열셋). 만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-6.json
//   열셋의 갈래가 모두 다르다: 이타치 시간 · 미나토 표식 · 가이 돌파 · 록 리 난무 · 츠나데 살림 · 마다라 낙하 · 사스케 한 방
//   · 카카시 군단 · 키사메 진 · 텐텐 연사 · 사쿠라 휩쓸기 · 네지 반격 · 지라이야 수호수
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
// 새 이름을 위인 표(도감 · 모집 · 기술 구경이 읽는 w.sk.name)에도 적는다. 안 그러면 도감에는 옛 이름이 남는다
function hero(id, spec) { K.hero(id, spec); var w = DS.WI && DS.WI[id]; if (w && w.sk) { w.sk.name = spec.base.name; if (w.sk.aw) w.sk.aw.name = spec.aw.name; } return spec; }
function D(m, b, o) { var e = { t: 'dmg', m: m }; if (b) e.b = b; if (o) for (var k in o) e[k] = o[k]; return e; }

// ═════════ 기술 ═════════
// 이타치: 한 적만 붉은 달에 가둔다 (멈춤 1.2초, 보스는 절반). 그 안에서 세 번
hero('narutto', { arch: 'time', c: ['#e8303a', '#1a0608', '#ffd0d0'],
  base: { name: '붉은 달', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.32, 0.72, 1.12],
    eff: [D(0.95, 0, { type: 'magic' }), { t: 'wHold', dur: 1.2 }, D(0.95, 1, { type: 'magic' }), D(1.1, 2, { type: 'magic' }), { t: 'status', s: 'burn', dur: 10, p: 3, b: 2 }, { t: 'gauge', v: -30, b: 2 }],
    desc: '붉은 눈이 돌고, 5칸 안의 적 하나 둘레만 붉은 달 아래 멈춘다 (1.2초, 큰 적은 절반). 멈춘 동안 까마귀 그림자가 세 번 스쳐 마법 모두 300%. 달이 깨지면 꺼지지 않는 검은 불 10초, 게이지 −30.' },
  aw: { name: '사흘 같은 한순간', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.4, 0.7, 1.0, 1.3, 1.6],
    eff: [D(0.7, 0, { type: 'magic' }), { t: 'wHold', dur: 1.8 }, D(0.7, 1, { type: 'magic' }), D(0.7, 2, { type: 'magic' }), D(0.7, 3, { type: 'magic' }), D(1.0, 4, { type: 'magic' }),
      { t: 'status', s: 'burn', dur: 12, p: 4, b: 4 }, { t: 'gauge', v: -60, b: 4 }, { t: 'status', s: 'slow', dur: 8, b: 4 }, { t: 'status', s: 'burn', dur: 8, p: 2, to: 'foe', r: 1, at: 'tgt', b: 4 }],
    desc: '붉은 달이 하늘을 덮고 적 하나가 십자 그림자에 묶인다 (1.8초, 큰 적은 절반). 칼 그림자가 다섯 번 지나 마법 모두 380%, 검은 불 12초, 게이지 −60, 8초 느리게. 달이 깨지며 검은 불이 둘레 1칸으로 번진다.' } });

// 미나토: 칼을 꽂아 표식을 남기고 표식 사이를 번쩍인다. 이미 표식이 있는 적은 더 깊이 벤다
hero('minato', { arch: 'mark', c: ['#ffd23a', '#2a2208', '#fff6c8'],
  base: { name: '섬광의 칼', tg: 'multi', area: 'single', n: 4, fx: 'slash', ic: 'gust', beats: [0.18, 0.3, 0.42, 0.54],
    eff: [D(0.5, 0, { vs: 'mark', vx: 1.3 }), { t: 'status', s: 'mark', dur: 8, p: 20 }, D(0.5, 1), D(0.5, 2), D(0.9, 3), { t: 'blink', b: 3 }],
    desc: '세 갈래 칼 넷을 부채로 던져 적 넷에게 꽂는다. 꽂힌 칼이 표식이 되고(받는 피해 +20%, 8초), 노란 섬광이 칼에서 칼로 네 번 옮겨 다니며 벤다. 모두 185%. 이미 표식이 있던 적은 첫 칼이 1.3배.' },
  aw: { name: '나선 섬광', tg: 'multi', area: 'single', n: 4, fx: 'slash', ic: 'gust', beats: [0.2, 0.36, 0.52, 0.68, 1.0],
    eff: [D(0.48, 0, { vs: 'mark', vx: 1.3, drain: 0.3 }), { t: 'status', s: 'mark', dur: 10, p: 25 }, D(0.48, 1, { drain: 0.3 }), D(0.48, 2, { drain: 0.3 }), D(0.48, 3, { drain: 0.3 }), D(1.3, 4, { drain: 0.3 }), { t: 'blink', b: 4 }],
    desc: '칼 넷을 꽂고 섬광이 네 번 오간 뒤, 마지막 칼 앞에 나타나 푸른 나선 구슬을 꽂는다. 표식들이 한꺼번에 노랗게 터진다. 모두 240%, 준 피해의 30% 회복, 표식(+25%, 10초). 이미 표식이 있던 적은 첫 칼이 1.3배.' } });

// 가이: 몸을 태워 날아 차 들어간다. 각성은 지난 길에 붉은 김이 남아 적을 느리게 한다
hero('maitogai', { arch: 'dash', c: ['#e8302a', '#2a6a2a', '#ffe0b0'],
  base: { name: '다이너믹 엔트리', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.12],
    eff: [D(2.5), { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '한쪽 다리를 들고 엄지를 세운다. 직선 6칸을 날아 차며 들어가 250%, 한 칸 밀고 표식으로 8초 동안 받는 피해 +20%. 들어올 때 꼭 기술 이름을 외친다.' },
  aw: { name: '붉은 김의 밤', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.58], wx: [{ k: 'self', hp: 0.05 }],
    zone: { dur: 3, every: 1, first: 0.2, k: 'fire', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 2 }] },
    eff: [D(3.2), { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '붉은 김을 용처럼 끌며 직선 6칸을 날아 차 320%, 두 칸 밀고 6초 느리게. 지난 길에 김이 3초 남아 적을 느리게 한다. 내 체력 5%를 태운다.' } });

// 록 리: 한 적을 차올려 공중에 묶고 따라 올라가 몰아친 뒤 내리꽂는다. 곁의 적은 내리꽂을 때 휘말린다
var RL = [D(0.32, 0, { type: 'magic', stat: 'mix' }), { t: 'wHold', dur: 1.1 }];
hero('rocklee', { arch: 'flurry', c: ['#3ac84a', '#1a3a1a', '#f4e8d0'],
  base: { name: '겉연꽃', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'gust', beats: [0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92, 1.2],
    eff: RL.concat([1, 2, 3, 4, 5, 6].map(function (b) { return D(0.32, b, { type: 'magic', stat: 'mix' }); }), [D(1.0, 7, { type: 'magic', stat: 'mix' }), D(1.0, 7, { type: 'magic', stat: 'mix', to: 'foe', r: 1, at: 'tgt' }), { t: 'buff', s: 'def', p: -20, dur: 8, b: 7 }]),
    desc: '발목의 붕대가 풀린다. 붙은 적 하나를 차올려 공중에 묶고(1.1초) 따라 뛰어올라 일곱 번 차고, 붕대로 감아 거꾸로 내리꽂는다. 기공 모두 325%, 방어 −20% (8초). 곁의 적은 내리꽂을 때 100%.' },
  aw: { name: '속연꽃', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'gust', beats: [0.24, 0.34, 0.44, 0.54, 0.64, 0.74, 0.84, 0.94, 1.04, 1.5],
    eff: [D(0.32, 0, { type: 'magic', stat: 'mix' }), { t: 'wHold', dur: 1.5 }].concat([1, 2, 3, 4, 5, 6, 7, 8].map(function (b) { return D(0.32, b, { type: 'magic', stat: 'mix' }); }),
      [D(1.4, 9, { type: 'magic', stat: 'mix' }), D(1.3, 9, { type: 'magic', stat: 'mix', to: 'foe', r: 1, at: 'tgt' }), { t: 'buff', s: 'def', p: -25, dur: 10, b: 9 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 9 }]),
    desc: '몸이 붉어지며 문이 열린다. 띄운 적을 사방에서 보이지 않게 아홉 번 차 올리고(1.5초 묶음) 손발로 감아 땅에 꽂으면 연꽃 금이 핀다. 기공 모두 430%, 방어 −25% (10초), 곁의 적 130%. 둘레 3칸 아군 게이지 +20.' } });

// 츠나데: 민달팽이 조각이 아군마다 붙어 몇 번에 나눠 고친다 (조각이 떨어질 때 각성은 보호막)
hero('tsunade', { arch: 'heal', c: ['#7ad87a', '#1a4a2a', '#f4fff0'],
  base: { name: '민달팽이 나눠 붙이기', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 1.1, 1.7, 2.3],
    eff: [{ t: 'heal', m: 0.315 }, { t: 'cleanse' }, { t: 'gauge', v: 20 }, { t: 'heal', m: 0.315, b: 1 }, { t: 'heal', m: 0.315, b: 2 }, { t: 'heal', m: 0.315, b: 3 }],
    desc: '땅에 손을 짚자 하얀 민달팽이가 솟아 여러 조각으로 갈라진다. 조각이 아군마다 달려가 어깨에 붙고, 붙는 순간 상태 이상을 풀고 게이지 +20. 붙은 동안 네 번에 나눠 마공의 125%만큼 회복한다.' },
  aw: { name: '창조 재생', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.4, 0.75, 1.1, 1.45, 1.8, 2.15, 2.5, 2.85],
    eff: [{ t: 'heal', m: 0.16 }, { t: 'cleanse' }, { t: 'gauge', v: 35 }].concat([1, 2, 3, 4, 5, 6, 7].map(function (b) { return { t: 'heal', m: 0.16, b: b }; }), [{ t: 'buff', s: 'shd', m: 0.5, dur: 10, b: 7 }]),
    desc: '이마의 마름모가 번져 온몸에 무늬가 흐른다. 큰 민달팽이가 일어나 조각이 비처럼 흩날려 붙고, 여덟 번에 나눠 마공의 130%만큼 회복한다. 상태 이상을 풀고 게이지 +35. 조각이 떨어질 때 마공의 50% 보호막.' } });

// 마다라: 하늘의 큰 바위. 각성은 첫 바위의 먼지가 걷히기 전에 더 큰 바위가 하나 더
hero('madara', { arch: 'fall', c: ['#ff6a2a', '#2a0a08', '#ffd8a0'],
  base: { name: '하늘의 돌', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', beats: [0.14], fall: { delay: 0.6 },
    eff: [D(2.4, 0, { type: 'magic' }), { t: 'gauge', v: -40 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '손을 들자 하늘이 어두워지고 땅에 둥근 그림자가 점점 커진다. 불타는 큰 바위가 6칸 안에 떨어져 둘레 2칸에 마법 240%, 게이지 −40, 표식으로 8초 동안 받는 피해 +20%.' },
  aw: { name: '두 번째 별', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', beats: [0.12, 0.95], fall: { delay: 0.6 },
    eff: [D(1.25, 0, { type: 'magic' }), D(1.9, 1, { type: 'magic' }), { t: 'gauge', v: -55, b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }],
    desc: '첫 바위가 떨어지고 먼지가 걷히기 전에 더 큰 그림자가 덮인다. 두 번째 바위가 같은 자리에 떨어져 땅이 두 겹으로 갈라진다. 둘레 2칸에 마법 모두 315%, 게이지 −55, 표식(+25%), 8초 느리게.' } });

// 사스케: 번개를 모아 한 줄로 꿰뚫는다. 다친 적(체력 절반 아래)은 더 깊이
hero('sasuke', { arch: 'snipe', c: ['#7ab8ff', '#141428', '#f0f8ff'],
  base: { name: '치도리', tg: 'enemy', rng: [1, 2], fx: 'slash', ic: 'mark', beats: [0.5, 0.95],
    eff: [D(1.95, 0, { vs: 'low', vx: 1.4 }), D(1.75, 1), { t: 'status', s: 'mark', dur: 10, p: 25, b: 1 }],
    desc: '손에 새소리 같은 번개가 모인다. 한 줄로 뛰어들어 적 하나를 꿰뚫고, 돌아서며 칼로 한 번 더 긋는다. 모두 370%. 체력이 절반 아래인 적은 찌르기가 1.4배. 표식으로 10초 동안 받는 피해 +25%.' },
  aw: { name: '기린', tg: 'enemy', rng: [1, 2], fx: 'slash', ic: 'mark', beats: [0.9, 1.5],
    eff: [D(2.2, 0, { vs: 'low', vx: 1.4 }), D(2.2, 1, { vs: 'low', vx: 1.4 }), { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'buff', s: 'ctr', p: 100, dur: 10, to: 'self', b: 1 }],
    desc: '하늘로 번개를 쏘아 올리자 구름이 모인다. 번개로 된 짐승이 적 하나에게 두 번 내리꽂혀 모두 440%, 체력이 절반 아래인 적은 1.4배. 표식(+30%, 12초). 붉은 눈이 열려 10초 동안 붙어 때린 적을 100%로 되친다.' } });

// 카카시: 닌자견 무리가 한 적을 물고 늘어지고, 그 틈에 뒤로 돌아가 번개로 찌른다. 개들은 남아 문다
K.pet('kk_dog', { size: 1.3, name: '닌자견', base: 'm_sword', sprite: 'sk2_kk_dog', hp: 0.6, over: { mv: 3 }, on: ['slow', 2, 0], c: ['#c8945a', '#3a2614', '#e8e8f0'] });
hero('kakashi', { arch: 'legion', c: ['#8ab8ff', '#2a2a34', '#e8f4ff'],
  base: { name: '닌자견 몰이', tg: 'enemy', rng: [1, 6], fx: 'thrust', ic: 'hunt', beats: [0.3],
    eff: [D(1.9), { t: 'wBehind' }, { t: 'wHold', dur: 2.5 }, { t: 'wPet', pet: 'kk_dog', n: 3, dur: 6, at: 'tgt', k: 0.4, ka: 0.29, kh: 0.5, kd: 0.8 }],
    desc: '두루마리를 땅에 짚자 닌자견 셋이 솟아 6칸 안의 적 하나를 사방에서 물고 늘어진다(2.5초 묶음). 그 틈에 번개를 쥐고 뒤로 돌아가 190%. 개들은 6초 남아 물고, 물린 적은 느려진다.' },
  aw: { name: '보랏빛 번개', tg: 'enemy', rng: [1, 6], fx: 'thrust', ic: 'hunt', beats: [0.35],
    eff: [D(2.3), { t: 'wBehind' }, { t: 'wHold', dur: 2.5 }, { t: 'wPet', pet: 'kk_dog', n: 4, dur: 8, at: 'tgt', k: 0.42, ka: 0.23, kh: 0.5, kd: 0.8 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self' }],
    desc: '닌자견 넷이 한 적을 둘러싸 묶고(2.5초), 보랏빛 번개를 쥐고 개들 사이로 미끄러져 뒤에서 230%. 개들은 8초 남아 둘레를 물고 느리게 한다. 내 공격 +20% (12초).' } });

// 키사메: 둘레에 물 감옥을 세우고 그 안에서 상어가 돈다. 감옥 안의 적은 젖고 느려진다
hero('kisame', { arch: 'field', c: ['#3a8ad8', '#0a2a4a', '#bfe8ff'],
  base: { name: '물 감옥', tg: 'self', area: 'r2', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.5, 1.2],
    zone: { dur: 4, every: 1, k: 'water', to: 'foe', eff: [{ t: 'status', s: 'wet', dur: 3 }, { t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(1.22, 0, { type: 'magic', stat: 'atk' }), { t: 'status', s: 'wet', dur: 12 }, D(1.22, 1, { type: 'magic', stat: 'atk' }), { t: 'gauge', v: -40, b: 1 }],
    desc: '큰 칼을 땅에 꽂자 물이 솟아 둘레 2칸에 물방울 벽이 선다. 안에서 상어 두 마리가 돌며 두 번 물어 모두 245%, 12초 젖게, 둘째 상어가 게이지를 40 먹는다. 감옥은 4초 남아 안의 적을 젖게 하고 느리게 한다.' },
  aw: { name: '상어 떼의 바다', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.6, 1.4],
    zone: { dur: 5, every: 1, k: 'water', to: 'foe', eff: [{ t: 'status', s: 'wet', dur: 3 }, { t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(1.45, 0, { type: 'magic', stat: 'atk' }), { t: 'status', s: 'wet', dur: 14 }, D(1.65, 1, { type: 'magic', stat: 'atk' }), { t: 'gauge', v: -50, b: 1 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', b: 1 }],
    desc: '물 감옥이 3칸으로 커지고 상어 떼가 소용돌이친다. 마지막에 큰 상어가 한가운데를 뚫고 솟구친다. 모두 310%, 14초 젖게, 게이지를 50 먹는다. 배부른 칼이 떨며 모든 아군의 공격 +20% (12초). 감옥은 5초 남는다.' } });

// 텐텐: 두루마리 둘이 용처럼 펼쳐져 무기를 쏟는다. 각성은 꽂힌 무기마다 꼬리표 덫이 남아 다가오면 터진다
hero('tenten', { arch: 'barrage', c: ['#e8a83a', '#3a1e0a', '#f4ecd8'],
  base: { name: '쌍승룡', tg: 'multi', area: 'single', n: 5, fx: 'arrow', ic: 'volley', beats: [0.2, 0.34, 0.48, 0.62],
    eff: [D(0.494), D(0.494, 1), D(0.494, 2), D(0.79, 3), { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }],
    desc: '두루마리 둘을 쥐고 뛰어오르자 두루마리가 용처럼 몸을 감으며 펼쳐진다. 칼, 쇠사슬, 도끼, 표창이 네 번에 걸쳐 적 다섯에게 쏟아져 모두 160%. 마지막에 표식으로 8초 동안 받는 피해 +20%.' },
  aw: { name: '폭탄 꼬리표 비', tg: 'multi', area: 'single', n: 5, fx: 'arrow', ic: 'volley', beats: [0.25, 0.5, 0.75, 1.3],
    eff: [D(0.44), D(0.44, 1), D(0.44, 2), D(1.22, 3), { t: 'status', s: 'mark', dur: 10, p: 25, b: 3 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 3 },
      { t: 'wTrap', at: 'self', n: 4, dur: 6, spread: 3, r: 1, blast: 1, k: 'tt_tag', eff: [D(0.35), { t: 'status', s: 'burn', dur: 3, p: 1 }], b: 2 }],
    desc: '무기를 세 번 쏟는데 무기마다 종이 꼬리표가 달려 있다. 적에게 꽂힌 꼬리표가 1초 뒤 한꺼번에 터진다. 모두 190%, 표식(+25%, 10초), 화상 6초. 땅에 꽂힌 무기 넷은 6초 남아 다가오는 적 앞에서 터진다.' } });

// 사쿠라: 주먹으로 땅을 내리쳐 갈라진 금이 둥글게 세 겹으로 퍼진다. 한가운데가 가장 아프다
hero('sakura', { arch: 'sweep', c: ['#ff8ab8', '#3a1a2a', '#ffe8f0'],
  base: { name: '땅 가르기 주먹', tg: 'enemy', rng: [1, 1], fx: 'fist', ic: 'brace', beats: [0.15, 0.4, 0.65], wx: [{ k: 'self', hp: 0.03 }],
    eff: [D(2.0), { t: 'buff', s: 'def', p: -30, dur: 10 }, D(0.24, 1, { to: 'foe', r: 1, at: 'tgt' }), D(0.24, 2, { to: 'foe', r: 2, at: 'tgt' }), { t: 'knock', n: 1, b: 2, to: 'foe', r: 2, at: 'tgt' }],
    desc: '장갑을 끼며 주먹에 차크라가 모인다. 붙은 적을 내리치자 200%, 방어 −30% (10초). 땅이 사방으로 갈라져 둘레로 두 겹 더 솟구치며 25%씩 치고 둘레 2칸 적을 밀어낸다. 내 체력을 조금 쓴다.' },
  aw: { name: '백호의 인', tg: 'enemy', rng: [1, 1], fx: 'fist', ic: 'brace', beats: [0.59, 0.8, 1.0, 1.2],
    eff: [D(2.25), { t: 'buff', s: 'def', p: -40, dur: 12 }, D(0.24, 1, { to: 'foe', r: 1, at: 'tgt' }), D(0.24, 2, { to: 'foe', r: 2, at: 'tgt' }), D(0.24, 3, { to: 'foe', r: 2, at: 'tgt' }), { t: 'knock', n: 2, b: 3, to: 'foe', r: 2, at: 'tgt' }, { t: 'heal', m: 0.3, to: 'self', b: 3 }],
    desc: '이마의 무늬가 풀려 번진다. 뛰어올라 두 주먹으로 내리치자 225%, 방어 −40% (12초). 땅이 둥글게 꺼지고 큰 금이 세 겹 더 퍼지며 25%씩 치고 두 칸 밀어낸다. 무늬가 쓴 체력을 곧 메운다.' } });

// 네지: 몸을 팽이처럼 돌려 차크라 벽을 세우고 붙어 때린 적을 되친다. 각성은 팔괘 무늬가 남아 곁의 아군도 되친다
hero('neji', { arch: 'counter', c: ['#8ad8ff', '#1a2a4a', '#f0f8ff'],
  base: { name: '회천', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.08, 0.6, 0.78, 1.0],
    eff: [D(0.5, 0, { to: 'foe', r: 1 }), { t: 'buff', s: 'def', p: 45, dur: 8, to: 'self' }, { t: 'buff', s: 'ctr', p: 60, dur: 8, to: 'self' }, D(0.75, 1), D(0.75, 2), D(1.5, 3), { t: 'gauge', v: -40, b: 3 }],
    desc: '두 팔을 벌리고 발끝으로 돌아 푸른 차크라 벽이 둥글게 감싼다. 붙은 적을 50%로 튕기고 8초 동안 방어 +45%, 붙어 때린 적을 60%로 되친다. 멈추며 손바닥 둘과 마지막 일격, 모두 300%, 혈을 막아 게이지 −40.' },
  aw: { name: '팔괘 백스물여덟', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.08, 0.4, 0.55, 0.7, 0.85, 1.0, 1.25],
    eff: [D(0.5, 0, { to: 'foe', r: 1 }), { t: 'buff', s: 'def', p: 60, dur: 10, to: 'self' }, { t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'self' }, D(0.6, 1), D(0.6, 2), D(0.6, 3), D(0.6, 4), D(0.6, 5), D(1.6, 6), { t: 'gauge', v: -50, b: 6 }, { t: 'buff', s: 'ctr', p: 40, dur: 10, to: 'ally', r: 2, b: 6 }],
    desc: '땅에 팔괘 무늬가 깔린다. 돌던 몸이 멈추며 적 하나에게 손바닥을 두 번, 네 번, 여덟 번으로 늘려 꽂고 마지막에 크게 친다. 모두 460%, 게이지 −50. 10초 동안 방어 +60%, 되치기 80%. 무늬 둘레 2칸 아군도 40% 되친다.' } });

// 지라이야: 큰 두꺼비를 떨어뜨린다. 두꺼비가 남아 혀로 2칸 안의 적을 문다. 각성은 두꺼비 둘레에 기름이 깔린다
K.pet('jr_toad', { size: 1.7, name: '큰 두꺼비', base: 'm_pike', sprite: 'sk2_jr_toad', still: 1, hp: 1.6, over: { rng: [1, 2] }, c: ['#e8902a', '#5a2a0a', '#ffe0a0'] });
hero('jiraiya', { arch: 'beast', c: ['#e8902a', '#5a2a0a', '#ffe0a0'],
  base: { name: '두꺼비 부르기', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.5], fall: { delay: 0.5 },
    eff: [D(1.85, 0, { type: 'magic' }), { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }, { t: 'wPet', pet: 'jr_toad', n: 1, dur: 10, at: 'aim', k: 0.6, ka: 0.6, kh: 1.2, kd: 1.2 }],
    desc: '엄지를 깨물고 땅을 짚는다. 하얀 연기와 함께 큰 두꺼비가 6칸 안에 떨어져 둘레 2칸에 마법 185%, 6초 느리게, 한 칸 밀어낸다. 두꺼비는 10초 남아 혀로 2칸 안의 적을 문다.' },
  aw: { name: '선인 모드', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.5, 0.85], fall: { delay: 0.5 },
    zone: { dur: 6, every: 1, k: 'oil', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(1.28, 0, { type: 'magic' }), D(1.28, 1, { type: 'magic' }), { t: 'status', s: 'slow', dur: 8, b: 1 }, { t: 'gauge', v: -30, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'wPet', pet: 'jr_toad', n: 1, dur: 14, at: 'aim', k: 0.66, ka: 0.66, kh: 1.3, kd: 1.3, b: 1 }],
    desc: '어깨에 작은 두꺼비 둘이 올라앉는다. 큰 두꺼비가 떨어지고 그 위에서 뛰어내려 큰 바람 구슬을 꽂는다. 둘레 2칸에 마법 모두 255%, 8초 느리게, 게이지 −30, 두 칸 밀기. 두꺼비는 14초 남고 둘레에 기름이 6초 깔린다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 닌자견: 작은 갈색 개. 등에 두루마리 끈, 이마에 쇠 띠. 엎드려 무는 자세
  var DK = '#3a2614', BR = '#b07a44', LT = '#e0b07a', MT = '#c8ccd4';
  A.add('sk2_kk_dog', { g: 'pet', rim: '#e8d0a0', glow: function (g) { A.halo(g, 32, 50, 18, '#c8945a', 0.22); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([14, 60, 22, 55, 40, 55, 50, 60, 32, 62]), BR, 1.4, 0.5); return; }
    A.lean(g, pose, 0.2, function () {
      var s = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, atk = pose === 'atk', dx = atk ? 4 : 0;
      P(g, cap(22 - s, 50, 21 - s, 59, 2.4), DK, 0.8, 0.3); P(g, cap(42 + s, 50, 43 + s, 59, 2.4), DK, 0.8, 0.3);      // 뒷다리 · 앞다리
      P(g, B([16, 52, 18, 44, 30, 41, 44, 42, 48, 50, 44, 54, 28, 55, 18, 55]), BR, 1.6, 0.8);      // 몸
      P(g, cap(26 + s, 51, 25 + s, 59, 2.2), BR, 0.8, 0.3); P(g, cap(38 - s, 51, 39 - s, 59, 2.2), BR, 0.8, 0.3);
      P(g, V([12, 46, 17, 44, 16, 48]), BR, 0.6, 0.3);      // 꼬리
      line(g, [24, 42, 38, 54], LT, 2.2);      // 두루마리 끈
      P(g, B([42 + dx, 44, 44 + dx, 36, 52 + dx, 35, 58 + dx, 40, 56 + dx, 46, 48 + dx, 48]), BR, 1.6, 0.8);      // 머리
      P(g, V([44 + dx, 37, 45 + dx, 30, 49 + dx, 36]), DK, 0.6, 0.3); P(g, V([50 + dx, 35, 53 + dx, 29, 54 + dx, 36]), DK, 0.6, 0.3);      // 귀
      P(g, V([44 + dx, 38, 55 + dx, 36.6, 55.6 + dx, 39, 44.6 + dx, 40.4]), MT, 0.6, 0.5);      // 이마의 쇠 띠
      P(g, B([55 + dx, 41, 61 + dx, 41, 61 + dx, 45, 55 + dx, 46]), LT, 0.8, 0.4); dot(g, 61 + dx, 42, 1.2, DK); dot(g, 51 + dx, 41.6, 1.1, DK);      // 주둥이 · 코 · 눈
      if (atk) P(g, V([56 + dx, 45, 63 + dx, 46, 57 + dx, 48]), '#ffffff', 0, 0, 0);
    });
  } });
  // 큰 두꺼비: 주황 두꺼비가 꼿꼿이 앉아 있다. 등에 긴 칼집 하나, 누런 배. 그림 높이를 다 써서 사람보다 커 보인다
  var OR = '#e8902a', OD = '#9a4a14', BL = '#ffe0a0', IK = '#2a1408';
  A.add('sk2_jr_toad', { g: 'pet', rim: '#ffd27a', glow: function (g) { A.halo(g, 32, 38, 30, '#e8902a', 0.25); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([4, 60, 14, 50, 32, 47, 50, 50, 60, 60, 32, 63]), OD, 2, 0.6); return; }
    A.lean(g, pose, 0.08, function () {
      var atk = pose === 'atk', sq = step === 1 ? 1 : step === 2 ? -1 : 0;
      line(g, [8, 6 + sq, 50, 40 + sq], '#5a2a0a', 4.4); line(g, [8, 6 + sq, 50, 40 + sq], '#8a5a2a', 2.2); line(g, [6, 4 + sq, 12, 9 + sq], '#c8a24a', 3);      // 등 뒤의 칼집
      P(g, B([4, 61, 4, 46, 9, 32, 16, 22, 32, 18 + sq * 0.5, 48, 22, 55, 32, 60, 46, 60, 61, 32, 62.6]), OR, 3, 1);      // 꼿꼿이 앉은 몸
      P(g, B([15, 61, 15, 46, 22, 36, 32, 34, 42, 36, 49, 46, 49, 61, 32, 62]), BL, 1, 0.6);      // 누런 배
      dot(g, 11, 40, 2.4, OD); dot(g, 54, 38, 2.6, OD); dot(g, 14, 52, 1.8, OD); dot(g, 51, 52, 2, OD);      // 등의 무늬
      P(g, cap(10, 46, 6, 60, 4.4), OD, 1, 0.4); P(g, cap(54, 46, 58, 60, 4.4), OD, 1, 0.4);      // 앞발
      P(g, B([12, 22, 14, 8, 22, 4, 30, 10, 30, 22]), OR, 1.4, 0.7); P(g, B([34, 22, 34, 10, 42, 4, 50, 8, 52, 22]), OR, 1.4, 0.7);      // 툭 튀어나온 눈두덩
      dot(g, 22, 13, 4.4, '#fff8d0'); dot(g, 42, 13, 4.4, '#fff8d0'); P(g, V([21, 10, 23.4, 10, 23.4, 16, 21, 16]), IK, 0, 0, 0); P(g, V([41, 10, 43.4, 10, 43.4, 16, 41, 16]), IK, 0, 0, 0);
      line(g, [12, 28, 22, 31, 32, 31.6, 42, 31, 52, 28], IK, 1.6);      // 큰 입
      if (atk) { line(g, [32, 31, 63, 36], '#e85a7a', 3.4); dot(g, 62, 36, 3.2, '#e85a7a'); }      // 혀
    });
  } });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame, W = '#ffffff';
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function fade(f, a) { return f > a ? Math.max(0, (1 - f) / (1 - a)) : 1; }
function el(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI * 2); }
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function seg(g, x0, y0, x1, y1, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); }
function bolt(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w); px = qx; py = qy; } }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); return c; }
function both(id, fn) { [false, true].forEach(function (big) { var S = DS.SKILLS[DS.wiUlt(id, big)]; if (S) fn(big, S, S.beats || [0.3]); }); }

// ── 이타치: 적 하나 위로 붉은 달, 십자 그림자, 스치는 까마귀 ──
var IT = { red: '#e8303a', dk: '#1a0608', moon: '#c8102a', crow: '#0a0608', pale: '#ffd0d0' };
X.kind('it_moon', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), e = out(u01(f / 0.2)), br = u01((f - p.tq) / 0.18), a = fade(f, 0.85), R = p.r * e, x = t[0], y = t[1] - 46, i;
  g.save(); g.globalAlpha = a * 0.35; g.fillStyle = IT.red; el(g, t[0], t[1] + 2, R * 1.1, R * 0.4); g.fill();      // 붉게 물든 땅
  if (br < 1) { g.globalAlpha = a * (1 - br); g.fillStyle = IT.dk; el(g, x, y, R * 1.06, R * 1.06); g.fill(); g.fillStyle = IT.moon; el(g, x, y, R, R); g.fill(); g.fillStyle = IT.red; el(g, x - R * 0.2, y - R * 0.2, R * 0.6, R * 0.6); g.fill();      // 붉은 달
    if (p.cross) { g.fillStyle = IT.dk; g.beginPath(); seg(g, x, y - R * 0.9, x, y + R * 1.6, 5); seg(g, x - R * 0.7, y - R * 0.3, x + R * 0.7, y - R * 0.3, 5); g.fill(); } }      // 십자 그림자
  else { g.globalAlpha = a * (1 - u01((br - 1) * 3)); g.fillStyle = IT.moon; g.beginPath(); for (i = 0; i < 9; i++) { var an = i / 9 * PI * 2 + hs(i, 3), r0 = R * 0.3 + (f - p.tq) * 160 * hs(i, 4), sx = x + cos(an) * r0, sy = y + sin(an) * r0; g.moveTo(sx, sy - 6); g.lineTo(sx + 6, sy); g.lineTo(sx, sy + 6); g.lineTo(sx - 5, sy); g.closePath(); } g.fill(); }      // 깨지는 달
  g.fillStyle = IT.crow; g.beginPath(); var n = c3(p); for (i = 0; i < n; i++) { var z = (f * 1.6 + i / n) % 1, cx = t[0] + cos(z * PI * 2 + i) * R * 1.3, cy = t[1] - 18 + sin(z * PI * 2 + i) * R * 0.5, fl = V.calmN ? 0 : sin(time * 24 + i) * 4;
    g.moveTo(cx - 9, cy - fl); g.quadraticCurveTo(cx - 3, cy - 3, cx, cy); g.quadraticCurveTo(cx + 3, cy - 3, cx + 9, cy - fl); g.lineTo(cx + 2, cy + 2); g.lineTo(cx, cy + 4); g.lineTo(cx - 2, cy + 2); g.closePath(); } g.fill();      // 까마귀 그림자
  g.restore();
} });
function c3(p) { return p.lean ? 4 : 8; }
both('narutto', function (big, S, B) {
  K.reg('narutto', big, { motion: big ? '붉은 달 아래 사흘을 한순간에' : '붉은 달에 한 적을 가두기',
    cast: function (c) { open(c).dim(B[B.length - 1] + 0.9).castPose(IT.red).sfx('dark'); var t = tgt(c);
      c.fx('it_moon', { tid: t.id, lx: t.x, ly: t.y, r: big ? 27 : 21, cross: big, tq: B[B.length - 1] / (B[B.length - 1] + 0.7), lean: c.lite, dur: B[B.length - 1] + 0.7 }); },
    beat: function (c, i, L) { var t = tgt(c); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -6, a: -0.7 + i * 0.5, len: 34, w: 2.4, core: IT.dk, c: IT.red, dur: 0.25 }); c.sfx(L ? 'darkWave' : 'slash').shake(L ? 0.3 : 0.1);
      if (L) { c.burst(t.x, t.y - 0.5, [IT.crow, IT.red, IT.dk], 14, { spd: 80, up: 60, life: 0.6, size: 3 }); c.light(t.x, t.y, 40, IT.red, 0.6, 0.4); } } });
});

// ── 미나토: 세 갈래 칼이 날아가 꽂히고, 노란 섬광이 칼에서 칼로 꺾인다 ──
var MN = { y: '#ffd23a', core: '#fff8d0', st: '#3a3a44', bl: '#5ab8ff' };
function kunai(g, x, y, an, s) { frame(g, x, y, an, function () { g.scale(s, s); g.fillStyle = MN.st; poly(g, [-10, -1.4, 2, -1.4, 2, 1.4, -10, 1.4]); g.beginPath(); el(g, -12, 0, 2.4, 2.4); g.fill(); poly(g, [2, -4, 12, 0, 2, 4]); poly(g, [2, -4, 4, -7, 6, -3]); poly(g, [2, 4, 4, 7, 6, 3]); g.fillStyle = MN.y; poly(g, [-9, -0.6, -3, -0.6, -3, 0.6, -9, 0.6]); }); }
X.kind('mn_path', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = [[x, y - 8]], i; p.to.forEach(function (id) { var w = V.vu && V.vu[id]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 6]); });
  var a = fade(f, 0.7), thr = out(u01(f / 0.18));
  g.save();
  for (i = 1; i < P.length; i++) { var k = thr; kunai(g, P[0][0] + (P[i][0] - P[0][0]) * k, P[0][1] + (P[i][1] - P[0][1]) * k - (1 - k) * 10, Math.atan2(P[i][1] - P[0][1], P[i][0] - P[0][0]), 1.6); }      // 날아가 꽂히는 칼
  var hd = u01((f - 0.15) / 0.5) * (P.length - 1);
  g.globalAlpha = a; g.lineCap = 'round'; [[MN.y, 7, 0.4], [MN.y, 3.4, 1], [MN.core, 1.4, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var j = 1; j < P.length; j++) { var z = Math.min(1, hd - j + 1); if (z <= 0) break; g.lineTo(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * z, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * z - (z < 1 ? 0 : 0)); } g.stroke(); });      // 칼에서 칼로 꺾이는 섬광
  if (p.ball && f > 0.65) { var L = P[P.length - 1], q = u01((f - 0.65) / 0.2), r = 6 + 16 * out(q), rot = V.calmN ? 0 : time * 14; g.globalAlpha = fade(f, 0.88); g.fillStyle = MN.bl; el(g, L[0], L[1], r, r); g.fill(); g.strokeStyle = W; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 3; i++) g.arc(L[0], L[1], r * (0.4 + i * 0.2), rot + i * 2, rot + i * 2 + 2.2); g.stroke(); }      // 나선 구슬
  g.restore();
} });
both('minato', function (big, S, B) {
  K.reg('minato', big, { motion: big ? '표식 사이를 오가고 나선 구슬로' : '칼을 꽂고 표식 사이를 번쩍이기',
    cast: function (c) { open(c).dim(B[B.length - 1] + 0.7).castPose(MN.y).sfx('swoosh'); c.o = [c.ux, c.uy]; },
    beat: function (c, i, L) { if (i === 0) { var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 4); c.fx('mn_path', { x: c.o[0], y: c.o[1], to: to, ball: big, dur: B[B.length - 1] - B[0] + 0.6 }); }
      c.hits(function (x, y, k, u) { if (k === (i % 4) || L) c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -5, a: 0.6 - i * 0.4, len: 30, w: 2.2, core: MN.st, c: MN.y, dur: 0.22 }); }, 4);
      c.sfx(L ? 'thunder' : 'blink').shake(L ? 0.3 : 0.1); if (L) c.hits(function (x, y) { c.burst(x, y - 0.4, [MN.y, MN.core, big ? MN.bl : MN.y], 8, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 4); } });
});

// ── 가이: 발끝에서 터진 바람과 붉은 김. 전법으로 양옆까지 쳐도 발자국은 곧게 난다 ──
var mgWind = ['#07383f','#087762','#32d690','#c3ffad','#fffce1'], mgHeat = ['#560d31','#ac123b','#ff3826','#ffaf4d','#fff6ce'];
function mgBar(g, C, n, x, y, w, h) {
  g.fillStyle = C[n]; g.fillRect(Math.round(x), Math.round(y), w, h);
}
// 김이 치솟다 안으로 감겨 드는 소용돌이
function mgCurl(g, C, x, y, s) {
  g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, 1);
  mgBar(g,C,1,-5,-2,2,4); mgBar(g,C,2,-4,1,5,2); mgBar(g,C,2,0,-1,2,3);
  mgBar(g,C,3,-4,-4,2,5); mgBar(g,C,3,-3,-5,6,2); mgBar(g,C,4,-2,-5,4,1);
  mgBar(g,C,3,-1,-1,2,1); mgBar(g,C,3,2,-4,2,2); mgBar(g,C,2,3,-3,2,7);
  mgBar(g,C,2,2,4,2,2); mgBar(g,C,1,0,6,3,1); mgBar(g,C,3,-2,1,2,1);
  g.restore();
}
X.kind('mg_coil', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var C = p.big ? mgHeat : mgWind, i, s, q, h = V.calmN ? .45 : f;
  if (p.cut) return;
  g.save(); g.translate(x, y + 5);
  K.G.pool(g,0,-5,21,C[2],.45 + .4*h);
  for (i=0; i<(V.lite || V.calmN ? 2 : 6); i++) {
    s = i%2 ? 1 : -1; q = (h + i*.17)%1;
    g.globalAlpha = (.48 + .48*h)*sin(q*PI);
    mgCurl(g,C,s*(10 + 4*sin(q*5) - h*3),-q*(p.big ? 32 : 16),s);
  }
  g.restore();
} });
// 발끝에서 벌어지는 두 겹의 압력파. 각성은 한 줄로 굽이치다가 갈래진 뿔처럼 벌어진다.
X.kind('mg_steam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var big = p.big, C = big ? mgHeat : mgWind, calm = V.calmN, q = calm ? 1 : out(u01(p.t/.18));
  var d = Math.round(p.len*q), h = big ? 13 : 15, k = calm ? .35 : out(f), i, z, w, b, j, s;
  g.save(); g.translate(x,y-5); g.rotate(p.a);
  g.globalAlpha = fade(f,.32)*(calm ? .55 : .95);
  K.G.glow(g,d,0,2*h,C[2],.58);
  // 뒤부터 실처럼 가늘어져 끊기는 꼬리
  for (i=Math.floor(d*f*f); i<d; i+=2) {
    z=i/d; w=Math.round((big ? 6 : 3)*sin(PI*z)*(1-f)+1);
    b=big ? 8*sin(z*8-5*k)*sin(PI*z) : -5*sin(PI*z);
    mgBar(g,C,1,i,b-w,2,2*w+2); mgBar(g,C,2,i,b-w,2,w+2); mgBar(g,C,3,i,b,2,w);
    if (!V.lite) mgBar(g,C,4,i,b,2,1);
  }
  g.translate(d,0);
  for (s=-1; s<=1; s+=2) {
    g.save(); g.scale(1,s);
    if (!big) {
      // 앞쪽 공기층이 바깥으로 말려 올라가고 두 번째 물결이 밀려온다.
      z=14+9*k;
      g.fillStyle=C[1]; poly(g,[3,0,-5,13,-z,z,-z-5,z-6,-16,9,-12,0]);
      g.fillStyle=C[2]; poly(g,[2,0,-6,13,-z,z,-z-4,z-4,-15,10,-27,10,-11,5,-9,0]);
      g.fillStyle=C[4]; poly(g,[-3,3,-9,13,-z,z,-z-2,z-2,-11,12]);
      mgCurl(g,C,-z-6,z-4,-1);
      if (!V.lite) {
        g.fillStyle=C[3]; poly(g,[-16,1,-24,10,-42,13,-28,8]);
        g.fillStyle=C[4]; poly(g,[-19,3,-26,10,-42,13,-27,9]);
      }
    }
    for (i=0; i<h+Math.round(k*h); i++) {
      j=Math.round(i*i/(h*(1+k))*1.2);
      w=Math.max(1,Math.round((h*.65)*(1-i/(h*(1+k)))));
      mgBar(g,C,0,5-j-w,i,w+2,1); mgBar(g,C,2,5-j-w,i,w,1);
      mgBar(g,C,3,4-j-Math.floor(w/2),i,Math.ceil(w/2)+1,1);
      mgBar(g,C,4,5-j,i,1,1);
    }
    if (big) {
      mgCurl(g,C,-12-6*k,8+4*k,-1);
      g.fillStyle=C[3]; poly(g,[3,2,-14,8,-9,8,-23,17,-6,10,-9,10,1,6]);
      g.fillStyle=C[4]; poly(g,[2,3,-9,7,-1,6]);
    }
    if (!calm && !V.lite) for (i=0;i<5;i++) {
      z=hs(i,s); mgBar(g,C,3+i%2,-d*z,h*(.6+z)+k*(3+8*hs(i,5)),2+Math.floor(11*(1-f)*z),1);
    }
    g.restore();
  }
  if (!calm) K.G.flare(g,3,0,h*1.6,C[3],u01(1-3*f),0);
  g.restore();
} });
X.kind('mg_print', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {
  var C=p.big ? mgHeat : mgWind, i, j, y0;
  g.save(); g.translate(x,y+5); g.rotate(p.a); g.globalAlpha = fade(f,.5);
  for (i=7,j=0; i<p.len && i<=p.len*out(u01(p.t/.18)); i+=13,j++) {
    y0 = j%2 ? -3 : 3;
    mgBar(g,C,0,i-4,y0-1,3,3); mgBar(g,C,0,i,y0-2,5,4);
    mgBar(g,C,3,i+1,y0-1,3,1); mgBar(g,C,2,i-3,y0-1,2,1);
  }
  g.restore();
} });
// 실제 남은 칸에서만 김을 올린다. 다시 쓰거나 쓰러져 장판이 걷히면 함께 걷힌다.
X.kind('mg_haze', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  var z=V.skZone[p.zid], i, x, y, q, s;
  if (!z || z.c && z.c.u && z.c.u.dead) { p.t=p.dur; return; }
  g.save();
  for (i=0; i<p.tiles.length; i++) {
    x=p.tiles[i][0]*16+8; y=p.tiles[i][1]*16+8; s=i%2 ? -1 : 1;
    q=((V.calmN ? 0 : p.t*1.1)+i*.37)%1;
    g.globalAlpha=fade(f,.88)*(.44+(V.calmN ? 0 : .32*z.pulse));
    mgBar(g,mgHeat,0,x-7,y+1,14,5); mgBar(g,mgHeat,2,x-6,y+4,12,1);
    g.globalAlpha=fade(f,.88)*.9;
    mgCurl(g,mgHeat,x-2*s,y-1,s);
    if (!V.lite && !V.calmN) { g.globalAlpha*=sin(q*PI)*.7; mgCurl(g,mgHeat,x+3*s,y-q*14,-s); }
  }
  g.restore();
} });
both('maitogai', function (big, S, B) {
  var C = big ? mgHeat : mgWind;
  function cut(c) { if (c.coil) { c.coil.cut=true; c.coil.t=c.coil.dur; } }
  K.reg('maitogai', big, { motion: big ? '붉은 김을 끌고 휜 길로 날아 차기' : '엄지를 세우고 날아 차 들어가기',
    cast: function (c) {
      open(c).dim(B[0]+.9).castPose(C[2]).pose('back', Math.max(.1,B[0]-.05),3).sfx(big ? 'fireRoar' : 'shout');
      c.o=c.e.from || [c.ux,c.uy];
      c.coil=c.fx('mg_coil',{x:c.o[0],y:c.o[1],big:big,dur:B[0],battleOnly:true});
    },
    cancel: cut,
    beat: function (c) {
      cut(c);
      var x=c.o[0], y=c.o[1], t=c.tiles[0], n=0, i;
      if (t) {
        var dx=t[0]-x, dy=t[1]-y, a=Math.atan2(dy,dx);
        for (i=0; i<c.tiles.length; i++) n=Math.max(n,(c.tiles[i][0]-x)*dx+(c.tiles[i][1]-y)*dy);
        c.fx('mg_steam',{x:x,y:y,a:a,len:n*16,big:big,dur:big ? .74 : .48});
        c.fx('mg_print',{x:x,y:y,a:a,len:16*Math.min(n,(c.u.x-x)*dx+(c.u.y-y)*dy),big:big,dur:1.35});
      }
      c.boom('kick').shake(big ? .44 : .32).stop(.06);
      if (!c.calm) c.hits(function (x,y) { c.burst(x,y-.4,C.slice(2),c.lite ? 3 : 6,{spd:80,up:40,life:.4,size:2}); },6);
    },
    zone: function (c,e) { c.fx('mg_haze',{x:c.cx,y:c.cy,tiles:e.tiles,zid:e.zid,dur:e.dur,battleOnly:true}); }
  });
});

// ── 록 리: 적이 하늘로 솟고 흰 붕대가 감기며, 잔상이 꽃잎처럼 겹친 뒤 내리꽂힌다 ──
var RLc = { g: '#3ac84a', band: '#f4ecd8', dk: '#1a3a1a', red: '#e8302a', lotus: '#ff8ab8' };
X.kind('rl_air', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), up = out(u01(f / 0.15)) * (1 - Math.pow(u01((f - p.tq) / 0.08), 2)), a = fade(f, 0.82), H = 30 * up, x = t[0], y = t[1] - 8 - H, i, n = p.big ? 6 : 4, rot = V.calmN ? 0 : f * 18;
  g.save(); g.globalAlpha = a * 0.3; g.fillStyle = '#000'; el(g, t[0], t[1] + 4, 12, 4); g.fill();
  g.globalAlpha = a; g.strokeStyle = RLc.band; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (i = 0; i <= 24; i++) { var an = i / 24 * PI * 4 + rot, r = 16 + 5 * sin(i), px = x + cos(an) * r, py = y + sin(an) * r * 0.5 - i * 0.6 + 6; g[i ? 'lineTo' : 'moveTo'](px, py); } g.stroke();      // 감기는 흰 붕대
  for (i = 0; i < n; i++) { var an2 = i / n * PI * 2 + rot * 0.5, kx = x + cos(an2) * 22, ky = y + sin(an2) * 14; g.globalAlpha = a * (p.big ? 0.55 : 0.45); g.fillStyle = p.big ? RLc.lotus : RLc.g; frame(g, kx, ky, an2 + PI, function () { poly(g, [0, -3, 14, -1.5, 16, 0, 14, 1.5, 0, 3]); g.beginPath(); el(g, -2, 0, 4, 4); g.fill(); }); }      // 사방의 발차기 잔상 (각성은 꽃잎처럼)
  var sl = u01((f - p.tq) / 0.25); if (sl > 0 && sl < 1) { g.globalAlpha = 1 - sl; g.strokeStyle = p.big ? RLc.lotus : RLc.band; g.lineWidth = 4 * (1 - sl) + 1; g.beginPath(); el(g, t[0], t[1] + 4, 10 + 40 * sl, (10 + 40 * sl) * 0.36); g.stroke(); if (p.big) { g.fillStyle = RLc.lotus; for (i = 0; i < 8; i++) { var b2 = i / 8 * PI * 2; frame(g, t[0] + cos(b2) * 30 * sl, t[1] + 4 + sin(b2) * 11 * sl, b2, function () { g.beginPath(); g.ellipse(0, 0, 9, 3.4, 0, 0, PI * 2); g.fill(); }); } } }      // 내리꽂은 자리 (각성은 연꽃 금)
  g.restore();
} });
both('rocklee', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('rocklee', big, { motion: big ? '문을 열고 띄운 적을 사방에서 차기' : '차올려 띄우고 붕대로 감아 내리꽂기',
    cast: function (c) { open(c).dim(last + 0.8).castPose(RLc.g).pose('sink', 0.15, 3).sfx('kick'); var t = tgt(c), w = t.id != null && c.V.vu[t.id]; c.fx('rl_air', { tid: t.id, lx: t.x, ly: t.y, big: big, tq: last / (last + 0.6), dur: last + 0.6 });
      if (w && !c.calm && !(w.u && w.u.big)) { if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: last + 0.06, amp: big ? 12 : 10, dx: 0, dy: 0, ox: 0, oy: 0 }; }      // 맞은 적이 하늘로 떠올랐다가 내리꽂힌다
      if (big) c.wash('#5a0a08', 0.06, last); },
    beat: function (c, i, L) { var t = tgt(c); if (!L) { c.sfx(i % 2 ? 'kick' : 'punch').shake(0.08); c.burst(t.x, t.y - 3, [RLc.band, RLc.g], 2, { spd: 50, up: 20, life: 0.3, size: 2 }); return; }
      c.boom('slam').shake(big ? 0.5 : 0.38).stop(0.08); c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 32 : 24, n: 8, c: big ? RLc.lotus : RLc.dk, dur: 2 }); c.burst(t.x, t.y, [RLc.band, RLc.g, RLc.dk], 14, { spd: 90, up: 50, grav: 150, life: 0.6, size: 3 }); } });
});

// ── 츠나데: 하얀 민달팽이 조각이 아군마다 달려가 어깨에 붙고, 초록 빛이 번진다 ──
var TS = { slug: '#f4f4ec', sd: '#a8b8a0', g: '#7ad87a', mark: '#7a4ad8' };
X.kind('ts_slug', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.9), i, run = out(u01(f / 0.22));
  g.save();
  if (f < 0.3 || p.big) { var e = out(u01(f / 0.15)) * (p.big ? 1 - 0.5 * u01((f - 0.3) / 0.2) : 1 - u01((f - 0.2) / 0.1)), S = (p.big ? 1.5 : 1.1) * e, wob = V.calmN ? 0 : sin(time * 5) * 1.2; g.globalAlpha = a * (p.big && f > 0.3 ? 0.6 : 1); frame(g, x - 20, y + 2, 0, function () { g.scale(S, S);
    g.fillStyle = TS.sd; g.beginPath(); g.moveTo(-22, 4); g.quadraticCurveTo(-20, -6, -4, -8); g.lineTo(10, -10); g.quadraticCurveTo(18, -12, 20, -4); g.quadraticCurveTo(22, 4, 14, 5); g.closePath(); g.fill();
    g.fillStyle = TS.slug; g.beginPath(); g.moveTo(-20, 3); g.quadraticCurveTo(-18, -5 + wob, -4, -7); g.lineTo(10, -9); g.quadraticCurveTo(17, -10, 18, -4); g.quadraticCurveTo(19, 3, 12, 3.6); g.closePath(); g.fill();      // 낮고 긴 몸
    g.strokeStyle = TS.slug; g.lineWidth = 1.6; g.beginPath(); g.moveTo(13, -9); g.lineTo(15, -17); g.moveTo(17, -8); g.lineTo(21, -15); g.stroke(); g.fillStyle = '#3a4a3a'; el(g, 15, -17.5, 1.4, 1.4); g.fill(); el(g, 21.2, -15.5, 1.4, 1.4); g.fill();      // 더듬이 둘
    g.fillStyle = TS.g; g.globalAlpha *= 0.5; el(g, -2, -3, 10, 2); g.fill(); }); }      // 큰 민달팽이
  p.to.forEach(function (id, k) { var w = V.vu && V.vu[id]; if (!w) return; var tx = w.x * 16 + 8 + 5, ty = w.y * 16 - 14, z = u01((f - k * 0.03) / 0.22), px = x - 18 + (tx - x + 18) * out(z), py = y - 4 + (ty - y + 4) * out(z) - sin(z * PI) * 16, pl = V.calmN ? 0 : sin(time * 6 + k) * 0.8;
    g.globalAlpha = a; g.fillStyle = TS.sd; el(g, px, py + 1, 6.4, 3.8); g.fill(); g.fillStyle = TS.slug; el(g, px, py, 5.8, 3 + pl); g.fill(); g.fillRect(px + 3, py - 5, 1.2, 4); g.fillRect(px + 5, py - 4.4, 1.2, 4);      // 아군 어깨에 붙은 조각
    if (z >= 1) { g.globalAlpha = a * (0.35 + 0.25 * sin(time * 5 + k)); g.fillStyle = TS.g; el(g, tx - 5, ty + 12, 11, 4); g.fill(); } });      // 붙은 동안 초록 빛
  g.restore();
} });
both('tsunade', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('tsunade', big, { motion: big ? '무늬가 번지고 조각이 비처럼 붙기' : '민달팽이 조각을 아군마다 붙이기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(TS.g).pose('sink', 0.2, 2).sfx('holy'); var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); } c.fx('ts_slug', { x: c.ux, y: c.uy, to: to, big: big, dur: last + 0.8 }); },
    beat: function (c, i, L) { c.sfx(i ? 'heal' : 'cle_pulse'); c.hits(function (x, y) { c.burst(x, y - 0.8, [TS.g, TS.slug], c.lite ? 2 : 3, { spd: 20, up: 40, grav: -20, life: 0.6, size: 2 }); }, 10); if (L && big) c.sfx('shield'); } });
});

// ── 마다라: 땅에 커지는 그림자와 불타는 큰 바위 (각성은 두 번) ──
var MD = { rock: '#5a3a2a', rk2: '#8a5a3a', fire: '#ff6a2a', hot: '#ffd27a', sh: '#000000' };
X.kind('md_rock', { L: 1, draw: function (g, p, f, time, V) {
  var x = p.lx * 16 + 8, y = p.ly * 16 + 4, dz = p.land, a = fade(f, 0.92), R = p.r, i;
  g.save();
  var q = u01(f / dz), sh = 0.2 + 0.8 * q; g.globalAlpha = a * 0.45 * (f < dz ? 1 : 1 - u01((f - dz) / 0.2)); g.fillStyle = MD.sh; el(g, x, y + 4, R * 1.3 * sh, R * 0.5 * sh); g.fill();      // 커지는 그림자
  if (f < dz) { var ry = y - 140 * (1 - q * q), rs = R * (0.5 + 0.5 * q); g.globalAlpha = a; g.fillStyle = MD.fire; for (i = 0; i < 5; i++) { el(g, x - 6 + i * 3, ry - rs * (1.2 + i * 0.25), rs * (0.6 - i * 0.08), rs * (0.9 - i * 0.1)); g.fill(); }      // 불꼬리
    g.fillStyle = MD.rock; g.beginPath(); for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2, rr = rs * (0.85 + 0.2 * hs(i, p.sd)); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, ry + sin(an) * rr); } g.closePath(); g.fill(); g.fillStyle = MD.rk2; el(g, x - rs * 0.25, ry - rs * 0.25, rs * 0.4, rs * 0.3); g.fill(); g.fillStyle = MD.hot; el(g, x + rs * 0.2, ry + rs * 0.5, rs * 0.5, rs * 0.2); g.fill(); }      // 큰 바위
  else { var b = u01((f - dz) / 0.3); g.globalAlpha = a * (1 - b); g.fillStyle = MD.fire; el(g, x, y - 6, R * (0.6 + b), R * (0.5 + b * 0.6)); g.fill(); g.fillStyle = MD.hot; el(g, x, y - 6, R * 0.5 * (1 - b * 0.5), R * 0.4); g.fill(); }      // 부딪는 불
  g.restore();
} });
both('madara', function (big, S, B) {
  K.reg('madara', big, { motion: big ? '하늘의 돌을 두 번 떨어뜨리기' : '하늘의 큰 돌을 떨어뜨리기',
    cast: function (c) { open(c).dim(0.6 + B[B.length - 1] + 0.6).castPose(MD.fire).pose('rise', 0.4, 3).sfx('darkWave');
      c.fx('md_rock', { lx: c.cx, ly: c.cy, r: big ? 26 : 30, land: (0.6 + B[0]) / (0.6 + B[0] + 0.5), sd: 3, dur: 0.6 + B[0] + 0.5 });
      if (big) c.fx('md_rock', { lx: c.cx, ly: c.cy, r: 40, land: (0.6 + B[1]) / (0.6 + B[1] + 0.6), sd: 7, dur: 0.6 + B[1] + 0.6 }); },
    beat: function (c, i, L) { c.boom(L ? 'meteorHit' : 'boom').shake(L ? (big ? 0.5 : 0.42) : 0.3).stop(L ? 0.08 : 0.04).light(c.cx, c.cy, 50, MD.fire, 0.7, 0.4);
      c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 34 + i * 10, n: 9, c: MD.rock, dur: 2.2 }); c.burst(c.cx, c.cy, [MD.fire, MD.hot, MD.rock], L ? 16 : 10, { spd: 100, up: 80, grav: 160, life: 0.7, size: 3 }); } });
});

// ── 사스케: 손끝에 새소리 번개, 한 줄의 꿰뚫음 / 각성은 하늘에서 내리꽂는 번개 짐승 ──
var SS = { b: '#7ab8ff', core: '#ffffff', dk: '#141428', red: '#e8243a' };
X.kind('ss_chirp', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.3)), a = fade(f, 0.7), sd = V.calmN ? 2 : Math.floor(time * 24), r = 10 * e, hx = x + p.s * 8, hy = y - 10, i;
  g.save(); g.globalAlpha = a * 0.4; g.fillStyle = SS.b; el(g, hx, hy, r * 2.2, r * 2.2); g.fill(); g.globalAlpha = a; g.fillStyle = SS.core; el(g, hx, hy, r * 0.6, r * 0.6); g.fill();
  g.fillStyle = SS.b; g.beginPath(); for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + hs(i, sd) * 0.6; bolt(g, hx, hy, hx + cos(an) * r * 2.6, hy + sin(an) * r * 2.6, 3, 3, sd + i, 1.4); } g.fill();      // 손에 모이는 번개
  g.restore();
} });
X.kind('ss_kirin', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), q = u01(f / 0.25), a = fade(f, 0.5), x = t[0], top = t[1] - 160, y = top + (t[1] - top) * q, sd = V.calmN ? 3 : Math.floor(time * 20);
  g.save(); g.globalAlpha = a; g.fillStyle = SS.b; g.beginPath(); bolt(g, x, top - 40, x, y, 6, 10, sd, 8); g.fill(); g.fillStyle = SS.core; g.beginPath(); bolt(g, x, top - 40, x, y, 6, 10, sd, 3); g.fill();      // 번개 줄기
  g.fillStyle = SS.b; frame(g, x, y - 18, 0, function () { var s = 1.6; g.scale(s, s); poly(g, [0, 14, -8, 2, -14, -2, -8, -6, -12, -14, -4, -8, 0, -16, 4, -8, 12, -14, 8, -6, 14, -2, 8, 2]); g.fillStyle = SS.core; poly(g, [-4, -6, -2, -9, 0, -6]); poly(g, [4, -6, 2, -9, 0, -6]); });      // 번개 짐승의 머리
  g.restore();
} });
both('sasuke', function (big, S, B) {
  K.reg('sasuke', big, { motion: big ? '하늘의 번개 짐승을 끌어내리기' : '손에 번개를 모아 꿰뚫기',
    cast: function (c) { open(c).dim(B[B.length - 1] + 0.7).castPose(SS.b).sfx('zap'); var t = tgt(c), s = t.x < c.ux ? -1 : 1; c.fx('ss_chirp', { x: c.ux, y: c.uy, s: s, dur: B[0] + 0.1 }); if (big) c.sfx('thunderBig'); },
    beat: function (c, i, L) { var t = tgt(c);
      if (big) { c.fx('ss_kirin', { tid: t.id, lx: t.x, ly: t.y, dur: 0.55 }); c.boom('thunderBig').shake(0.44).stop(0.08).flash(SS.b, 0.06); }
      else if (i === 0) { c.fx('beam', { x0: c.ux, y0: c.uy - 0.6, x1: t.x, y1: t.y - 0.4, w: 3.4, c: SS.b, c2: SS.core, dur: 0.22 }); c.boom('zap').shake(0.34).stop(0.07); }
      else { c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -5, a: -0.4, len: 40, w: 2.6, core: SS.dk, c: SS.core, dur: 0.3 }); c.sfx('slash').shake(0.2); }
      c.burst(t.x, t.y - 0.4, [SS.b, SS.core], L ? 12 : 6, { spd: 90, up: 30, life: 0.4, size: 2 }); if (L && big) c.light(c.ux, c.uy, 26, SS.red, 0.5, 1); } });
});

// ── 카카시: 땅에서 솟는 닌자견들 (소환수 그림) 과 번개의 손 ──
var KK = { b: '#8ab8ff', core: '#ffffff', vio: '#b07aff', smoke: '#e8e8f0' };
both('kakashi', function (big, S, B) {
  K.reg('kakashi', big, { motion: big ? '개들로 묶고 보랏빛 번개로 찌르기' : '닌자견을 풀고 뒤에서 번개로',
    cast: function (c) { open(c).dim(B[0] + 0.8).castPose(big ? KK.vio : KK.b).pose('sink', 0.15, 2).sfx('swoosh'); var t = tgt(c); c.burst(t.x, t.y, [KK.smoke, '#c8945a'], 10, { spd: 40, up: 40, life: 0.6, size: 3 }); },
    beat: function (c) { var t = tgt(c), col = big ? KK.vio : KK.b;
      c.fx('ss_chirp', { x: c.ux, y: c.uy, s: t.x < c.ux ? -1 : 1, dur: 0.35 }); c.fx('zap', { x0: c.ux, y0: c.uy, x1: t.x, y1: t.y, c: col, w: 3, jit: 6, fork: 1, dur: 0.3 }); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -5, a: 0.2, len: 44, w: 3, core: '#141428', c: col, dur: 0.32 });
      c.boom('zap').shake(big ? 0.4 : 0.3).stop(0.07).light(t.x, t.y, 36, col, 0.6, 0.3); c.burst(t.x, t.y - 0.4, [col, KK.core], 10, { spd: 80, up: 30, life: 0.4, size: 2 }); } });
});

// ── 키사메: 물방울 둥근 벽 안을 도는 상어 지느러미 ──
var KS = { w: '#3a8ad8', wd: '#0a2a4a', foam: '#e8f6ff', sh: '#5a7a9a', bel: '#dfe8f0' };
X.kind('ks_dome', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.86), R = p.r * e, rot = V.calmN ? 0 : time * 3, i, n = p.lean ? 2 : p.n;
  var thin = f * p.span < 1 ? 1 : 0.4; g.save(); g.globalAlpha = a * 0.22 * thin; g.fillStyle = KS.w; el(g, x, y - R * 0.3, R, R * 0.9); g.fill();      // 둥근 물 감옥 (1초 뒤로는 옅게)
  g.globalAlpha = a * 0.7; g.strokeStyle = KS.foam; g.lineWidth = 2.4; g.beginPath(); el(g, x, y - R * 0.3, R, R * 0.9); g.stroke();
  g.globalAlpha = a * 0.3 * thin; g.fillStyle = KS.wd; el(g, x, y + 4, R, R * 0.36); g.fill();
  g.globalAlpha = a; g.fillStyle = KS.foam; for (i = 0; i < 14; i++) { var an = i / 14 * PI * 2 + rot * 0.3, bx = x + cos(an) * R * 0.98, by = y - R * 0.3 + sin(an) * R * 0.88; el(g, bx, by, 2.2, 2.2); g.fill(); }      // 테두리의 물방울
  for (i = 0; i < n; i++) { var b = rot + i / n * PI * 2, fx = x + cos(b) * R * 0.6, fy = y + sin(b) * R * 0.22, s = -sin(b) > 0 ? 1 : -1; g.fillStyle = KS.sh; poly(g, [fx - 8 * s, fy, fx + 4 * s, fy - 16, fx + 8 * s, fy]); g.fillStyle = KS.foam; g.fillRect(fx - 10, fy, 20, 1.6); }      // 도는 상어 지느러미
  if (p.big && f > p.tq) { var q = u01((f - p.tq) / 0.3), H = 60 * sin(q * PI); g.globalAlpha = a; g.fillStyle = KS.sh; frame(g, x, y - H, -PI / 2, function () { g.scale(1.6, 1.6); poly(g, [16, 0, 4, -8, -14, -6, -20, -14, -18, 0, -20, 14, -14, 6, 4, 8]); g.fillStyle = KS.bel; poly(g, [14, 1, 4, 6, -12, 5, -12, 2]); }); }      // 한가운데로 솟는 큰 상어
  g.restore();
} });
both('kisame', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('kisame', big, { motion: big ? '상어 떼의 바다를 세우기' : '물 감옥 안에 상어를 풀기',
    cast: function (c) { open(c).dim(last + 1).castPose(KS.w).sfx('water'); var span = last + 1.2 + (big ? 5 : 4); c.fx('ks_dome', { x: c.ux, y: c.uy, r: big ? 56 : 42, n: big ? 5 : 2, big: big, span: span, tq: last / span, lean: c.lite, dur: span }); },
    beat: function (c, i, L) { c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -3, a: 0.3 + i, len: 24, w: 2.4, core: KS.wd, c: KS.foam, dur: 0.24 }); c.burst(x, y, [KS.w, KS.foam], 4, { spd: 50, up: 50, grav: 150, life: 0.5, size: 2 }); }, 8);
      c.sfx(L ? 'mar_surge' : 'mar_splash').shake(L ? 0.36 : 0.18); } });
});

// ── 텐텐: 몸을 감는 두 두루마리와 하늘을 덮는 무기 비 ──
var TT = { pap: '#f4ecd8', red: '#c8302a', st: '#c8ccd4', dk: '#3a3a44', tag: '#ffe07a' };
function weapon(g, k) { g.fillStyle = TT.dk; if (k === 0) poly(g, [-12, -1.2, 8, -1.2, 12, 0, 8, 1.2, -12, 1.2]); else if (k === 1) { poly(g, [-10, -1, 2, -1, 2, 1, -10, 1]); poly(g, [2, -6, 8, -2, 8, 2, 2, 6]); } else if (k === 2) { g.beginPath(); for (var i = 0; i < 8; i++) { var an = i * PI / 4, r = i % 2 ? 2 : 7; g.lineTo(cos(an) * r, sin(an) * r); } g.closePath(); g.fill(); } else { poly(g, [-10, -1.4, 6, -1.4, 6, 1.4, -10, 1.4]); g.fillStyle = TT.st; poly(g, [6, -3, 12, 0, 6, 3]); } }
X.kind('tt_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.8), i, S = out(u01(f / 0.2));
  g.save();
  [-1, 1].forEach(function (s) { g.globalAlpha = a; g.strokeStyle = TT.pap; g.lineWidth = 4.5; g.beginPath(); for (var j = 0; j <= 20; j++) { var z = j / 20 * S, an = z * PI * 3 + s, px = x + s * (8 + z * 20) + cos(an) * 7, py = y - 10 - z * 36 + sin(an) * 6; g[j ? 'lineTo' : 'moveTo'](px, py); } g.stroke(); g.strokeStyle = TT.red; g.lineWidth = 1.4; g.stroke(); });      // 용처럼 감는 두 두루마리
  p.to.forEach(function (id, k) { var w = V.vu && V.vu[id]; if (!w) return; var tx = w.x * 16 + 8, ty = w.y * 16 - 4; for (var j = 0; j < (p.lean ? 2 : 4); j++) { var z = u01((f - 0.1 - j * 0.1 - k * 0.02) / 0.18); if (z <= 0) continue; var sx = x + (hs(j + k * 5, 2) - 0.5) * 40, sy = y - 80, px = sx + (tx + (hs(j, k + 3) - 0.5) * 12 - sx) * z, py = sy + (ty - sy) * z, an = Math.atan2(ty - sy, tx - sx) + (z < 1 ? (V.calmN ? 0 : z * 8) : 0);
    g.globalAlpha = a; frame(g, px, py, an, function () { g.scale(1.4, 1.4); weapon(g, (j + k) % 4); if (p.tag && z >= 1) { g.fillStyle = TT.tag; g.fillRect(-10, 1.4, 4, 5); } }); } });      // 쏟아지는 칼 · 도끼 · 표창 · 창 (각성은 꼬리표)
  g.restore();
} });
X.kind('tt_tag', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = fade(f, 0.9), bl = Math.floor(time * 6) % 2; g.save(); g.globalAlpha = a; frame(g, x, y - 4, -1.2, function () { g.scale(1.3, 1.3); weapon(g, 0); }); g.fillStyle = bl ? TT.tag : TT.red; g.fillRect(x - 3, y - 2, 5, 7); g.restore(); } });
X.kind('tt_tag_go', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = 1 - f, r = 8 + 26 * out(f); g.save(); g.globalAlpha = a; g.fillStyle = '#ff8a2a'; el(g, x, y - 4, r, r * 0.8); g.fill(); g.fillStyle = TT.tag; el(g, x, y - 4, r * 0.5, r * 0.4); g.fill(); g.restore(); } });
both('tenten', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('tenten', big, { motion: big ? '꼬리표 단 무기를 쏟아 한꺼번에 터뜨리기' : '두루마리를 펼쳐 무기를 쏟기',
    cast: function (c) { open(c).dim(last + 0.8).castPose(TT.red).pose('rise', 0.15, 4).sfx('swoosh'); var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 5); c.fx('tt_rain', { x: c.ux, y: c.uy, to: to, tag: big, lean: c.lite, dur: last + 0.5 }); },
    beat: function (c, i, L) { c.sfx(L && big ? 'boom' : 'arc_volley').shake(L ? 0.34 : 0.12); c.hits(function (x, y) { c.burst(x, y - 0.4, L && big ? ['#ff8a2a', TT.tag, TT.dk] : [TT.st, TT.dk], L && big ? 8 : 3, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 5); } });
});

// ── 사쿠라: 둥글게 갈라지는 땅의 금과 솟구치는 바위 조각 ──
var SK = { pink: '#ff8ab8', rock: '#8a7a6a', rk: '#4a3a2a', glow: '#ffd0e8', mark: '#7a4ad8' };
X.kind('sk_quake', { L: 0, draw: function (g, p, f, time, V) {
  var t = follow(V, p), a = fade(f, 0.75), i, j;
  g.save();
  for (j = 0; j < p.n; j++) { var q = u01((f - p.at[j]) / 0.2); if (q <= 0) continue; var R = (16 + j * 16) * out(q) * p.sz, al = a * (1 - u01((f - p.at[j] - 0.2) / 0.4));
    g.globalAlpha = al * 0.4; g.fillStyle = SK.glow; el(g, t[0], t[1] + 4, R, R * 0.4); g.fill();
    g.globalAlpha = al; g.fillStyle = SK.rock; for (i = 0; i < 12; i++) { var an = i / 12 * PI * 2 + j * 0.3, bx = t[0] + cos(an) * R, by = t[1] + 4 + sin(an) * R * 0.4, h = (8 + 6 * hs(i, j)) * sin(q * PI) * p.sz; poly(g, [bx - 5, by, bx - 2, by - h, bx + 3, by - h * 0.8, bx + 5, by]); } }      // 둥글게 솟는 바위 조각
  g.globalAlpha = a; g.strokeStyle = SK.rk; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 10; i++) { var b = i / 10 * PI * 2 + 0.2, L = (30 + 20 * hs(i, 4)) * p.sz * out(u01(f / 0.3)); g.moveTo(t[0], t[1] + 4); g.lineTo(t[0] + cos(b) * L * 0.5 + 4, t[1] + 4 + sin(b) * L * 0.2); g.lineTo(t[0] + cos(b) * L, t[1] + 4 + sin(b) * L * 0.4); } g.stroke();      // 갈라지는 금
  if (p.big) { g.globalAlpha = a * 0.8; g.fillStyle = SK.mark; poly(g, [t[0], t[1] - 54, t[0] + 5, t[1] - 48, t[0], t[1] - 42, t[0] - 5, t[1] - 48]); }      // 이마의 마름모 빛
  g.restore();
} });
both('sakura', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('sakura', big, { motion: big ? '무늬를 풀고 두 주먹으로 땅을 꺼뜨리기' : '주먹으로 땅을 둥글게 가르기',
    cast: function (c) { open(c).dim(last + 0.8).castPose(SK.pink).pose('rise', Math.max(0.1, B[0] - 0.05), big ? 6 : 3).sfx('punch'); var t = tgt(c);
      c.fx('sk_quake', { tid: t.id, lx: t.x, ly: t.y, n: B.length, at: B.map(function (b) { return b / (last + 0.9); }), sz: big ? 1.3 : 1.1, big: big, dur: last + 0.9 }); },
    beat: function (c, i, L) { var t = tgt(c); c.boom(i ? 'quakeHit' : 'slam').shake(i ? 0.24 : (big ? 0.5 : 0.42)).stop(i ? 0.02 : 0.08); c.burst(t.x, t.y, [SK.rock, SK.rk, SK.pink], i ? 6 : 12, { spd: 80, up: 70, grav: 160, life: 0.6, size: 3 }); if (L) c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 44 : 36, n: 10, c: SK.rk, dur: 2.2 }); } });
});

// ── 네지: 둥근 푸른 차크라 지붕과 발밑의 팔괘 무늬 (글자 없이 선과 점만) ──
var NJ = { b: '#8ad8ff', bd: '#2a5a9a', core: '#f0f8ff', dk: '#1a2a4a' };
X.kind('nj_dome', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var spin = 1 - u01((f - p.tq) / 0.1), e = out(u01(f / 0.15)), a = fade(f, 0.85), R = p.r * e, rot = V.calmN ? 0 : time * 12, i, j;
  g.save();
  if (p.big) { g.globalAlpha = a * 0.7; g.strokeStyle = NJ.bd; g.lineWidth = 2; g.beginPath(); for (j = 1; j <= 3; j++) { for (i = 0; i <= 8; i++) { var an = i / 8 * PI * 2 + PI / 8, rr = R * 0.4 * j; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + 4 + sin(an) * rr * 0.4); } } for (i = 0; i < 8; i++) { var b = i / 8 * PI * 2 + PI / 8; g.moveTo(x + cos(b) * R * 0.4, y + 4 + sin(b) * R * 0.16); g.lineTo(x + cos(b) * R * 1.2, y + 4 + sin(b) * R * 0.48); } g.stroke(); }      // 팔각 팔괘 무늬
  if (spin > 0) { g.globalAlpha = a * 0.3 * spin; g.fillStyle = NJ.b; el(g, x, y - R * 0.3, R, R * 0.8); g.fill(); g.globalAlpha = a * spin; g.strokeStyle = NJ.core; g.lineWidth = 2.4; for (i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x, y - R * 0.3, R * (0.5 + i * 0.16), R * (0.42 + i * 0.13), 0, rot + i, rot + i + 2.2); g.stroke(); } }      // 도는 차크라 지붕
  g.restore();
} });
X.kind('nj_palm', { L: 1, draw: function (g, p, f, time, V) { var t = follow(V, p), a = 1 - f, r = 3 + 6 * out(f); g.save(); g.globalAlpha = a; g.fillStyle = NJ.b; el(g, t[0] + p.ox, t[1] - 10 + p.oy, r, r); g.fill(); g.fillStyle = NJ.core; el(g, t[0] + p.ox, t[1] - 10 + p.oy, r * 0.4, r * 0.4); g.fill(); g.restore(); } });
both('neji', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('neji', big, { motion: big ? '팔괘 무늬 위에서 손바닥을 늘려 꽂기' : '팽이처럼 돌아 벽을 세우고 손바닥',
    cast: function (c) { open(c).dim(last + 0.8).castPose(NJ.b).pose('spin', 0.5, 1).sfx('cle_pulse'); c.fx('nj_dome', { x: c.ux, y: c.uy, r: big ? 46 : 38, big: big, tq: 0.55 / (last + 1.2), dur: last + 1.2 }); },
    beat: function (c, i, L) { var t = tgt(c); if (i === 0) { c.sfx('whirl').shake(0.16); return; }
      var n = big ? Math.min(8, 1 << (i - 1)) : 1; for (var k = 0; k < (c.lite ? Math.min(n, 3) : n); k++) c.fx('nj_palm', { tid: t.id, lx: t.x, ly: t.y, ox: (hs(k, i) - 0.5) * 24, oy: (hs(k + 3, i) - 0.5) * 20, dur: 0.3 });
      c.sfx(L ? 'slam' : 'punch').shake(L ? 0.4 : 0.12).stop(L ? 0.07 : 0); if (L) c.burst(t.x, t.y - 0.5, [NJ.b, NJ.core], 12, { spd: 90, up: 30, life: 0.5, size: 2 }); } });
});

// ── 지라이야: 하얀 연기 속에서 떨어지는 큰 두꺼비 (소환수 그림이 그 자리에 선다) ──
var JR = { smoke: '#f4f0e8', sd: '#b8b4ac', wind: '#bfe6ff', oil: '#6a4a1a' };
X.kind('jr_drop', { L: 1, draw: function (g, p, f, time, V) {
  var x = p.lx * 16 + 8, y = p.ly * 16 + 4, q = u01(f / p.land), a = fade(f, 0.8), i;
  g.save();
  if (q < 1) { g.globalAlpha = 0.35; g.fillStyle = '#000'; el(g, x, y + 4, 34 * q, 10 * q); g.fill(); g.globalAlpha = Math.min(1, q * 3); frame(g, x, y - 70 * (1 - q * q) - 20, 0, function () { g.scale(2.2, 2.2); g.fillStyle = '#e8902a'; g.beginPath(); g.moveTo(-28, 14); g.quadraticCurveTo(-26, -14, 0, -16); g.quadraticCurveTo(26, -14, 28, 14); g.closePath(); g.fill(); g.fillStyle = '#ffe0a0'; g.beginPath(); g.ellipse(0, 10, 16, 6, 0, 0, PI * 2); g.fill(); }); }      // 떨어지는 큰 두꺼비
  var s = u01((f - p.land + 0.05) / 0.5); if (s > 0) { [[JR.sd, 1.15], [JR.smoke, 1]].forEach(function (C) { g.globalAlpha = a * 0.7 * (1 - s); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 9; i++) { var an = i / 9 * PI * 2, r = (20 + 18 * out(s)) * C[1]; g.moveTo(x + cos(an) * r + 12, y - 10 + sin(an) * r * 0.5); g.ellipse(x + cos(an) * r, y - 10 + sin(an) * r * 0.5 - s * 10, 9 * C[1], 7 * C[1], 0, 0, PI * 2); } g.fill(); }); }      // 하얀 연기
  if (p.ball && f > p.land) { var b = u01((f - p.land) / 0.4), r2 = 10 + 22 * out(b), rot = V.calmN ? 0 : time * 10; g.globalAlpha = 1 - b * 0.6; g.fillStyle = JR.wind; el(g, x, y - 16, r2, r2); g.fill(); g.strokeStyle = W; g.lineWidth = 2.4; g.beginPath(); for (i = 0; i < 3; i++) g.arc(x, y - 16, r2 * (0.4 + i * 0.2), rot + i * 2, rot + i * 2 + 2.4); g.stroke(); }      // 큰 바람 구슬
  g.restore();
} });
both('jiraiya', function (big, S, B) {
  K.reg('jiraiya', big, { motion: big ? '두꺼비 위에서 바람 구슬을 꽂기' : '큰 두꺼비를 떨어뜨리기',
    cast: function (c) { open(c).dim(0.5 + B[B.length - 1] + 0.6).castPose('#e8902a').pose('sink', 0.2, 3).sfx('magic'); c.fx('jr_drop', { lx: c.cx, ly: c.cy, land: (0.5 + B[0]) / (0.5 + B[B.length - 1] + 0.8), ball: big, dur: 0.5 + B[B.length - 1] + 0.8 }); },
    beat: function (c, i, L) { c.boom(i ? 'quakeHit' : 'slam').shake(big && L ? 0.46 : 0.36).stop(0.07).light(c.cx, c.cy, 50, '#e8902a', 0.5, 0.4); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 36, n: 8, c: '#5a2a0a', dur: 2 }); c.burst(c.cx, c.cy, [JR.smoke, '#e8902a'], 10, { spd: 80, up: 50, life: 0.6, size: 3 }); } });
});
})();
