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
K.pet('kk_dog', { size: 1.3, name: '닌자견', rise: 'kk_rise', base: 'm_sword', sprite: 'sk2_kk_dog', hp: 0.6, over: { mv: 3 }, on: ['slow', 2, 0], c: ['#c8945a', '#3a2614', '#e8e8f0'] });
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

// ── 몫 6 이 함께 쓰는 도구 (그림이 아니라 셈만: 영웅마다 그림은 저마다 그린다). 6a 가 먼저 실리므로 6b ~ 6e 도 K.F6 으로 부른다 ──
var F6 = K.F6 = (function () {
  var B = {}, F = {};
  // 무거운 그림을 한 번만 굽는다. 단위는 게임 칸의 px, (ox, oy) 가 그림 속의 원점. 구울 때는 그라디언트를 마음껏 써도 된다
  F.bake = function (key, w, h, ox, oy, fn, s) {
    var b = B[key]; if (b !== undefined) return b; if (typeof document === 'undefined') return (B[key] = null);
    s = s || 3; var cv = document.createElement('canvas'); cv.width = Math.ceil(w * s); cv.height = Math.ceil(h * s); var q = cv.getContext('2d'); q.scale(s, s); q.translate(ox, oy); q.lineCap = 'round'; q.lineJoin = 'round'; fn(q);
    return (B[key] = { c: cv, w: w, h: h, ox: ox, oy: oy });
  };
  F.put = function (g, S, x, y, rot, sx, sy, a, add) {
    if (!S || a <= 0) return; g.save(); if (add) g.globalCompositeOperation = 'lighter'; if (a != null) g.globalAlpha *= Math.min(1, a); g.imageSmoothingEnabled = true; g.translate(x, y); if (rot) g.rotate(rot); if (sx != null) g.scale(sx, sy == null ? sx : sy); g.drawImage(S.c, -S.ox, -S.oy, S.w, S.h); g.restore();
  };
  // 지금 보이는 화면 (게임 칸의 px). top 은 맨 위 줄(HUD) 아래
  F.view = function (V) { var k = V.k || 2, c = V.cam || { x: 0, y: 0 }; return { x0: c.x, y0: c.y, x1: c.x + V.W / k, y1: c.y + V.H / k, top: c.y + 58 / k, w: V.W / k, h: V.H / k }; };
  F.lg = function (q, x0, y0, x1, y1, st) { var r = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) r.addColorStop(st[i], st[i + 1]); return r; };
  F.rg = function (q, x, y, r0, r1, st) { var r = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < st.length; i += 2) r.addColorStop(st[i], st[i + 1]); return r; };
  // 겨눈 이들 (쏘는 순간에는 아직 맞은 이가 없다: 그때는 겨눈 칸에 선 이)
  F.aims = function (c, n) { var to = []; c.hits(function (x, y, k, u) { if (u && to.indexOf(u.id) < 0) to.push(u.id); }, n); if (!to.length) c.who(false, function (x, y, k, u) { if (u && to.length < n && to.indexOf(u.id) < 0) to.push(u.id); }, n); return to; };
  // 겨눈 한 사람 (쏘는 순간용): 아직 맞은 이가 없으니 겨눈 칸에 선 적을 찾는다. 이 id 로 따라가야 끌려오거나 밀려도 그림이 맞는다
  F.one = function (c) { var id = F.aims(c, 1)[0], q = id != null ? c.pos(id) : null; return { id: id, x: q ? q[0] : c.cx, y: q ? q[1] : c.cy }; };
  // 그 가운데 가장 센 이 (엔진의 wTop 과 같은 잣대)
  F.top = function (c, to) { var b = null; to.forEach(function (id) { var w = c.V.vu[id], u = w && w.u; if (!u) return; if (!b || (u.role === 'boss') > (b.role === 'boss') || ((u.role === 'boss') === (b.role === 'boss') && (u.mhp || 0) > (b.mhp || 0))) b = u; }); return b ? b.id : to[0]; };
  // 움직이는 이의 자리 (쓰러지면 마지막 자리를 기억한다): [가운데 x, 발밑 쪽 y]
  F.pos = function (V, p, id) { var w = V.vu && V.vu[id], K0 = p.kp || (p.kp = {}); if (w) K0[id] = [w.x * 16 + 8, w.y * 16 + 6]; return K0[id] || null; };
  F.mid = function (V, p, ids, x, y) { var n = 0, sx = 0, sy = 0; ids.forEach(function (id) { var q = F.pos(V, p, id); if (q) { n++; sx += q[0]; sy += q[1]; } }); return n ? [sx / n, sy / n] : [x, y]; };
  return F;
})();

// ── 이타치 (둘째 마당에서 다시 그림 · 붓은 K.G): 발밑이 붉게 물들고 붉은 달이 뜬다. 까마귀 그림자가 박자마다 다른 쪽에서 스치고, 달이 깨지면 검은 불이 남는다 ──
var IT = { red: '#e8303a', dk: '#1a0608', moon: '#c8102a', mh: '#ff6a70', crow: '#0a0608', pale: '#ffd0d0', pur: '#3a0a2a' };
function itCrow(g, x, y, s, fl, an) { frame(g, x, y, an || 0, function () { g.fillStyle = IT.crow; g.beginPath(); g.moveTo(-s * 1.5, -fl * s); g.quadraticCurveTo(-s * 0.6, -s * 0.7 - fl * s * 0.3, 0, -s * 0.1); g.quadraticCurveTo(s * 0.6, -s * 0.7 - fl * s * 0.3, s * 1.5, -fl * s); g.quadraticCurveTo(s * 0.7, s * 0.1, s * 0.3, s * 0.3); g.lineTo(s * 0.9, s * 0.1); g.lineTo(s * 0.2, s * 0.55); g.lineTo(0, s * 0.8); g.lineTo(-s * 0.3, s * 0.4); g.quadraticCurveTo(-s * 0.7, s * 0.1, -s * 1.5, -fl * s); g.fill(); g.fillStyle = IT.red; g.fillRect(s * 0.42, s * 0.12, Math.max(0.8, s * 0.14), Math.max(0.8, s * 0.14)); }); }
function itFlame(g, x, y, w, h, t, k) { var j; for (j = 0; j < 3; j++) { var hh = h * (1 - j * 0.28) * (0.7 + 0.3 * Math.abs(sin(t * (5 + k % 3) + k * 1.9 + j))), sw = sin(t * 6 + k * 2.3 + j) * w * 0.5, ww = w * (1 - j * 0.28); g.fillStyle = j === 0 ? IT.crow : j === 1 ? IT.pur : IT.moon; g.beginPath(); g.moveTo(x - ww, y); g.quadraticCurveTo(x - ww * 0.7 + sw * 0.4, y - hh * 0.55, x + sw, y - hh); g.quadraticCurveTo(x + ww * 0.7 + sw * 0.4, y - hh * 0.55, x + ww, y); g.fill(); } }
X.kind('it_moon', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), t = f * p.dur, e = V.calmN ? u01(t / 0.25) : G.back(t / 0.25), br = t - p.tq, a = Math.min(1, t * 8) * fade(f, 0.8), R = p.r * e, x = q[0], y = Math.max(V.cam.y + 58 / (V.k || 2) + p.r + 4, q[1] - 52), tm = G.t(V, time), i, n = G.n(V, 7);
  g.save(); g.globalAlpha *= a;
  if (br < 0) {      // 붉은 달: 어두운 테 · 몸 · 밝은 면, 둘레의 붉은 번짐
    G.glow(g, x, y, R * 2.6, IT.red, 0.55); g.fillStyle = IT.dk; g.beginPath(); el(g, x, y, R * 1.08, R * 1.08); g.fill(); g.fillStyle = IT.moon; g.beginPath(); el(g, x, y, R, R); g.fill(); g.fillStyle = IT.red; g.beginPath(); el(g, x - R * 0.16, y - R * 0.16, R * 0.74, R * 0.74); g.fill(); g.fillStyle = IT.mh; g.globalAlpha = a * 0.5; g.beginPath(); el(g, x - R * 0.34, y - R * 0.36, R * 0.34, R * 0.26); g.fill(); g.globalAlpha = a * 0.35; g.fillStyle = IT.dk; g.beginPath(); el(g, x + R * 0.3, y + R * 0.2, R * 0.2, R * 0.16); el(g, x - R * 0.1, y + R * 0.5, R * 0.12, R * 0.1); g.fill(); g.globalAlpha = a;
    G.ring(g, x, y, R * (1.25 + 0.1 * sin(tm * 4)), IT.red, 0.5, { w: 1, sq: 1, core: false });
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.16; g.fillStyle = IT.red; poly(g, [x - R * 0.7, y + R * 0.6, x + R * 0.7, y + R * 0.6, q[0] + 20, q[1] + 6, q[0] - 20, q[1] + 6]); g.restore();      // 달빛 기둥
  } else if (br < 0.7) { var b = br / 0.7;      // 깨지는 달: 조각이 흩어진다
    if (br < 0.15) G.glow(g, x, y, R * 2.4, '#ffffff', (1 - br / 0.15) * 0.8); G.ring(g, x, y, R * (1 + 2.6 * G.out(b)), IT.red, (1 - b) * (1 - b), { w: 4 * (1 - b) + 1, sq: 1 });
    for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 + hs(i, 3), d = R * 0.4 + 70 * G.out(b) * (0.5 + 0.5 * hs(i, 4)), sx = x + cos(an) * d, sy = y + sin(an) * d + 30 * b * b, s = 5 + 4 * hs(i, 5); g.globalAlpha = a * (1 - b * b); frame(g, sx, sy, an + b * 6, function () { g.fillStyle = IT.dk; poly(g, [-s, 0, 0, -s * 0.8, s * 1.1, 0.4, 0, s * 0.9]); g.fillStyle = IT.moon; poly(g, [-s * 0.8, 0, 0, -s * 0.62, s * 0.86, 0.3, 0, s * 0.7]); g.fillStyle = IT.mh; poly(g, [-s * 0.6, -0.4, 0, -s * 0.5, s * 0.4, -0.2]); }); }
    g.globalAlpha = a; }
  g.restore();
  for (i = 0; i < n; i++) { var z = (t * 0.5 + i / n) % 1, cx = q[0] + cos(z * PI * 2 + i) * p.r * 1.7, cy = q[1] - 26 + sin(z * PI * 2 + i) * p.r * 0.6 - (br > 0 ? br * 26 : 0); g.save(); g.globalAlpha *= a * (br > 0 ? 1 - u01(br / 0.8) : Math.min(1, t * 4)); itCrow(g, cx, cy, 5 + 2 * hs(i, 7), V.calmN ? 0.3 : sin(time * 16 + i * 2), cos(z * PI * 2 + i) > 0 ? 0.2 : -0.2); g.restore(); }      // 맴도는 까마귀
} });
// 발밑: 붉게 물드는 땅과 (각성) 십자 그림자. 달이 깨진 뒤에는 검은 불이 오래 탄다
X.kind('it_floor', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), t = f * p.dur, a = Math.min(1, t * 6) * fade(f, 0.7), tm = G.t(V, time), br = t - p.tq, x = q[0], y = q[1] + 6, R = p.big ? 44 : 34, i;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 1.3 * G.out(t / 0.4), '#120206', 0.8, 0.8); G.glow(g, x, y, R * G.out(t / 0.4), IT.red, 0.3 + 0.1 * sin(tm * 5), 0.8); G.ring(g, x, y, R * 0.9 * G.out(t / 0.4), IT.red, 0.6, { w: 1.2, sq: 0.8, core: false });
  if (p.big && br < 0) { g.globalAlpha = a * 0.75 * u01(t / 0.3); g.fillStyle = IT.crow; g.beginPath(); seg(g, x, y - 34, x, y + 26, 7); seg(g, x - 22, y - 14, x + 22, y - 14, 7); g.fill(); g.globalAlpha = a; }
  if (br > 0) { g.globalAlpha = a * Math.min(1, br * 6); for (i = 0; i < (V.lite ? 3 : 6); i++) { var an = hs(i, 11) * PI * 2, d = (p.big ? 22 : 10) * hs(i, 12) * (i ? 1 : 0); itFlame(g, x + cos(an) * d, y + sin(an) * d * 0.7, 5 + 2 * hs(i, 13), (16 + 10 * hs(i, 14)) * fade(f, 0.75), tm, i); } G.glow(g, x, y - 6, 16, IT.moon, 0.45 * a); }
  g.restore();
} });
// 스치는 그림자 한 번: 까마귀(기본)나 칼 그림자(각성)가 대상을 가로지르고 붉은 칼자국이 남는다
X.kind('it_pass', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), x = q[0], y = q[1] - 6, ca = cos(p.an), sa = sin(p.an), e = G.out(f * 1.8), d = -46 + 92 * e, a = 1 - u01((f - 0.5) / 0.5), i;
  G.streak(g, x + ca * (d - 40), y + sa * (d - 40) * 0.8, x + ca * d, y + sa * d * 0.8, 3.2, IT.red, a * 0.8);
  g.save(); g.globalAlpha *= a; if (p.big) frame(g, x + ca * d, y + sa * d * 0.8, Math.atan2(sa * 0.8, ca), function () { g.fillStyle = IT.crow; poly(g, [-26, -2.6, 8, -2.6, 16, 0, 8, 2.6, -26, 2.6]); g.fillStyle = IT.moon; poly(g, [-24, -0.6, 8, -0.6, 14, 0, 8, 0.6, -24, 0.6]); }); else itCrow(g, x + ca * d, y + sa * d * 0.8, 9, V.calmN ? 0.3 : sin(time * 26), Math.atan2(sa, ca) * 0.3); g.restore();
  if (f > 0.25) { var k = (f - 0.25) / 0.75; G.slash(g, x, y, p.an + PI / 2, 16, k, IT.red, { arc: 2.4, w: 0.3, dir: p.dir }); if (!V.lite) G.sparks(g, x, y, k, p.sd || 3, IT.pale, { n: 5, r: 16, up: 0.4, len: 5 }); }
  if (!V.lite) for (i = 0; i < 3; i++) { var fq = u01(f * 1.2 - i * 0.1); if (fq <= 0 || fq >= 1) continue; g.save(); g.globalAlpha *= 1 - fq; frame(g, x + ca * (-10 + i * 12) + sin(fq * 5 + i) * 5, y + sa * (-10 + i * 12) + fq * 22, fq * 3 + i, function () { g.fillStyle = IT.crow; g.beginPath(); g.ellipse(0, 0, 4.5, 1.5, 0, 0, PI * 2); g.fill(); }); g.restore(); }      // 떨어지는 깃
} });
both('narutto', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('narutto', big, { motion: big ? '붉은 달 아래 사흘을 한순간에' : '붉은 달에 한 적을 가두기',
    cast: function (c) { open(c).dim(last + 1).castPose(IT.red).sfx('dark'); var t = tgt(c);
      c.fx('it_floor', { tid: t.id, lx: t.x, ly: t.y, big: big, tq: last, dur: last + 2.6 }); c.fx('it_moon', { tid: t.id, lx: t.x, ly: t.y, r: big ? 24 : 19, tq: last, dur: last + 0.9 });
      c.wash(IT.dk, 0.09, last + 0.3).light(t.x, t.y, 36, IT.red, 0.5, 0.5); if (K.G) K.G.buzz(c, 18); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; c.fx('it_pass', { tid: t.id, lx: t.x, ly: t.y, an: [-0.5, 2.5, 1.2, -2.2, 0.3][i % 5], dir: i % 2 ? -1 : 1, big: big, sd: i + 3, dur: 0.42 });
      c.sfx(L ? 'darkWave' : 'slash').shake(L ? 0.34 : 0.14).stop(L ? 0.07 : 0.02).light(t.x, t.y, 30, IT.red, 0.5, 0.2); if (G) G.buzz(c, L ? [70, 40, 120] : 22);
      if (L) { c.boom('curse').flash(IT.pale, 0.08).wash(IT.red, 0.08, 0.6); c.burst(t.x, t.y - 0.5, [IT.crow, IT.red, IT.dk], 14, { spd: 80, up: 60, life: 0.6, size: 3 }); c.ring(t.x, t.y + 0.3, big ? 44 : 34, IT.red, { dur: 0.5, w: 2 }); } } });
});

// ── 미나토 (둘째 마당에서 다시 그림 · 붓은 K.G): 세 갈래 칼이 노란 꼬리를 끌며 꽂히고, 섬광이 칼에서 칼로 꺾이며 벤다. 각성은 푸른 나선 구슬과 함께 표식이 한꺼번에 터진다 ──
var MN = { y: '#ffd23a', core: '#fff8d0', st: '#3a3a44', sl: '#8a8a9a', dk: '#14141c', bl: '#5ab8ff', bd: '#2a6ad8' };
function kunai(g, x, y, an, s) { frame(g, x, y, an, function () { g.scale(s, s);      // 세 갈래 칼: 어두운 테 · 쇠빛 · 밝은 날, 손잡이의 노란 띠
  g.fillStyle = MN.dk; poly(g, [-11, -2.2, 2, -2.2, 3, -5, 5, -8, 7, -3.4, 13.4, 0, 7, 3.4, 5, 8, 3, 5, 2, 2.2, -11, 2.2]); g.beginPath(); el(g, -12, 0, 3.2, 3.2); g.fill();
  g.fillStyle = MN.st; poly(g, [-10, -1.4, 2, -1.4, 2, 1.4, -10, 1.4]); poly(g, [2, -4, 12, 0, 2, 4]); poly(g, [2, -4, 4, -7, 6, -3]); poly(g, [2, 4, 4, 7, 6, 3]); g.beginPath(); el(g, -12, 0, 2.4, 2.4); g.fill(); g.fillStyle = MN.dk; g.beginPath(); el(g, -12, 0, 1.1, 1.1); g.fill();
  g.fillStyle = MN.sl; poly(g, [2, -3, 11, 0, 2, 0]); g.fillStyle = MN.y; poly(g, [-9, -1, -3, -1, -3, 1, -9, 1]); g.fillStyle = MN.core; poly(g, [-9, -1, -3, -1, -3, -0.2, -9, -0.2]); }); }
X.kind('mn_path', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = [[x, y - 8]], i, t = f * p.dur; p.to.forEach(function (id, k) { var w = V.vu && V.vu[id]; if (w) { p.keep = p.keep || []; p.keep[k] = [w.x * 16 + 8, w.y * 16 - 6]; } if (p.keep && p.keep[k]) P.push(p.keep[k]); });
  var a = fade(f, 0.78), thr = u01(t / 0.14), e = thr * thr;
  for (i = 1; i < P.length; i++) {      // 날아가 꽂히는 칼과 발밑의 표식 고리
    var kx = P[0][0] + (P[i][0] - P[0][0]) * e, ky = P[0][1] + (P[i][1] - P[0][1]) * e - sin(PI * thr) * 9, an = Math.atan2(P[i][1] - P[0][1], P[i][0] - P[0][0]);
    if (thr < 1) G.streak(g, P[0][0] + (P[i][0] - P[0][0]) * Math.max(0, e - 0.4), P[0][1] + (P[i][1] - P[0][1]) * Math.max(0, e - 0.4), kx, ky, 1.6, MN.y, 0.9);
    else { var st = t - 0.14; G.pool(g, P[i][0], P[i][1] + 12, 11, MN.y, 0.5 * a); G.ring(g, P[i][0], P[i][1] + 14, 8 + (st < 0.2 ? 8 * (1 - st / 0.2) : 0), MN.y, 0.7 * a, { w: 1.1 }); if (st < 0.18) G.flare(g, P[i][0], P[i][1], 7, MN.core, 1 - st / 0.18, i); }
    g.save(); g.globalAlpha *= a; kunai(g, kx, ky, thr < 1 ? an : an * 0.3 + 1.1, 0.8); g.restore(); }
  for (i = 0; i < p.at.length; i++) {      // 칼에서 칼로 꺾이는 섬광: 박자마다 한 마디씩 번쩍이고 옅게 남는다
    var q = t - p.at[i], A = P[Math.min(P.length - 1, i % P.length)], B2 = P[Math.min(P.length - 1, i % (P.length - 1) + 1)]; if (q < 0 || !A || !B2 || A === B2) continue; var z = G.out(q / 0.07), al = q < 0.1 ? 1 : Math.max(0.22 * a, 1 - (q - 0.1) / 0.3);
    var fin = i === p.at.length - 1, ex = fin ? (B2[0] - A[0]) * 5 : 0, ey = fin ? (B2[1] - A[1]) * 5 : 0; g.save(); g.globalAlpha *= 0.6 * a * u01(q * 8); g.lineCap = 'round'; g.strokeStyle = '#1a1404'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(A[0], A[1] + 12); g.lineTo(B2[0], B2[1] + 12); g.stroke(); g.restore(); if (fin && q < 0.5) { G.streak(g, A[0] - ex, A[1] - ey, A[0] + (B2[0] - A[0] + 2 * ex) * z - ex, A[1] + (B2[1] - A[1] + 2 * ey) * z - ey, 9 * (1 - q / 0.5), MN.y, 1 - q / 0.5); G.streak(g, A[0] - ex, A[1] - ey, B2[0] + ex, B2[1] + ey, 2.6 * (1 - q / 0.5), '#ffffff', 1 - q / 0.5); } G.streak(g, A[0], A[1], A[0] + (B2[0] - A[0]) * z, A[1] + (B2[1] - A[1]) * z, fin ? 5 : 3.8, MN.y, al); G.streak(g, A[0], A[1], A[0] + (B2[0] - A[0]) * z, A[1] + (B2[1] - A[1]) * z, 1.2, MN.core, al);
    if (q < 0.25) { G.slash(g, B2[0], B2[1], i * 2.3 + 0.6, fin ? 24 : 18, q / 0.25, MN.y, { arc: 2.8, w: 0.38, dir: i % 2 ? -1 : 1 }); G.glow(g, B2[0], B2[1], fin ? 22 : 14, MN.core, (1 - q / 0.25) * 0.7); if (!V.lite) G.sparks(g, B2[0], B2[1], q / 0.25, i + 3, MN.core, { n: 5, r: 15, up: 0.4, len: 5 }); } }
} });
// 푸른 나선 구슬과 한꺼번에 터지는 표식들 (pts)
X.kind('mn_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, k = G.back(t / 0.16), a = 1 - u01((t - 0.35) / (p.dur - 0.35)), r = (7 + 12 * G.out(t / 0.35)) * k, rot = V.calmN ? 0 : time * 16, i, P = p.pts; y -= 8;
  if (p.nb) { for (i = 0; i < P.length; i++) { var q0 = u01(t / 0.5 - i * 0.12); if (q0 <= 0 || q0 >= 1) continue; var ax = p.cx + P[i][0] * 16, ay = p.cy + P[i][1] * 16 - 10; G.hit(g, ax, ay, 19, q0, MN.y, i + 2); G.ring(g, ax, ay + 10, 6 + 24 * G.out(q0), MN.y, (1 - q0) * (1 - q0), { w: 2.4 }); G.pillar(g, ax, ay + 12, 5 * (1 - q0), 46 * G.out(q0 * 2), MN.y, (1 - q0) * 0.9); } return; }
  G.glow(g, x, y, r * 2.4, MN.bl, 0.6 * a); G.orb(g, x, y, r * 0.8, MN.bl, a);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 4; i++) { g.strokeStyle = i % 2 ? '#ffffff' : MN.bl; g.globalAlpha = a * 0.9; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r * (0.35 + i * 0.2), rot + i * 1.6, rot + i * 1.6 + 2.3); g.stroke(); } g.restore();
  G.ring(g, x, y + 10, r * (0.6 + 2.2 * G.out(t / 0.5)), MN.bl, (1 - u01(t / 0.5)) * 0.9, { w: 2.6 }); if (t < 0.2) G.glow(g, x, y, r * 2.2, '#ffffff', (1 - t / 0.2) * 0.6);
  if (!V.lite) { G.lines(g, x, y, r * 1.2, r * 2.6, 12, 4, '#ffffff', 0.5 * a * (1 - u01(t / 0.4))); G.sparks(g, x, y, u01(t / 0.6), 8, MN.bl, { n: 12, r: 34, up: 0.6, len: 7 }); }
  for (i = 0; i < P.length; i++) { var q = u01((t - 0.06) / 0.45); if (q <= 0 || q >= 1) continue; var px = p.cx + P[i][0] * 16, py = p.cy + P[i][1] * 16 - 10; G.hit(g, px, py, 17, q, MN.y, i + 2); G.ring(g, px, py + 10, 6 + 20 * G.out(q), MN.y, (1 - q) * (1 - q), { w: 2 }); }
} });
both('minato', function (big, S, B) {
  K.reg('minato', big, { motion: big ? '표식 사이를 오가고 나선 구슬로' : '칼을 꽂고 표식 사이를 번쩍이기',
    cast: function (c) { open(c).dim(B[B.length - 1] + 0.9).castPose(MN.y).pose('back', B[0], 3).sfx('swoosh'); c.o = [c.ux, c.uy]; if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G;
      if (i === 0) { var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 4); c.fx('mn_path', { x: c.o[0], y: c.o[1], to: to, at: B.slice(0, big ? 4 : B.length).map(function (b) { return b - B[0] + 0.14; }), dur: B[B.length - 1] - B[0] + 1.5 }); c.sfx('arrow'); }
      if (big && L) { var t = tgt(c), P = []; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); }, 6); c.fx('mn_ball', { x: t.x, y: t.y, cx: c.ux * 16 + 8, cy: c.uy * 16 + 8, pts: P, dur: 0.9 }); c.boom('thunder').boom('boom').shake(0.42).stop(0.08).flash(MN.core, 0.09).wash(MN.bl, 0.07, 0.5).light(t.x, t.y, 44, MN.bl, 0.8, 0.5); if (G) G.buzz(c, [70, 30, 120]); c.hits(function (x, y) { c.burst(x, y - 0.4, [MN.y, MN.core, MN.bl], 8, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 4); return; }
      c.hits(function (x, y, k) { if (k === (i % 4)) { c.ghost(x - c.ux + (i % 2 ? 0.6 : -0.6), y - c.uy, MN.y, 0.28, 0.55); c.light(x, y, 26, MN.y, 0.6, 0.2); } }, 4);
      c.sfx(L ? 'thunder' : 'blink').sfx('slash').shake(L ? 0.3 : 0.14).stop(L ? 0.05 : 0.02); if (G) G.buzz(c, L ? [40, 20, 60] : 20);
      if (L) { var P2 = []; c.hits(function (x, y) { P2.push([x - c.ux, y - c.uy]); c.burst(x, y - 0.4, [MN.y, MN.core], 8, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 4); c.at(0.1, function (c2) { c2.fx('mn_ball', { x: c.ux, y: c.uy, cx: c.ux * 16 + 8, cy: c.uy * 16 + 8, pts: P2, nb: 1, dur: 0.9 }); c2.boom('thunder').shake(0.26).flash(MN.core, 0.06); if (G) G.buzz(c2, [40, 30, 70]); }); } } });
});

// ── 가이 (넷째 바퀴에서 다시 그림): 햇살이 사방으로 터지고, 푸른 회오리를 뚫고 집채만 한 발바닥이 날아와 꽂힌다. 각성은 붉은 달이 뜬 밤, 온몸의 붉은 김이 용이 되어 몸을 휘감았다가 길을 태우며 화면 끝까지 날아간다. 지난 자리는 타 버린 골짜기로 남는다 ──
//   시험이 보는 이름과 칸은 그대로다: mg_coil (big dur) · mg_steam (big len) · mg_haze (zid dur tiles)
var mgWind = ['#07383f','#087762','#32d690','#c3ffad','#fffce1'], mgHeat = ['#560d31','#ac123b','#ff3826','#ffaf4d','#fff6ce'];
function mgBoot() { return F6.bake('mg_bt', 178, 92, 128, 46, function (q) {      // 날아드는 발 (오른쪽으로 찬다): 초록 바지, 주황 각반, 파란 신발의 바닥
  q.lineJoin = 'round'; q.strokeStyle = '#0e1a24'; q.lineWidth = 3; q.fillStyle = F6.lg(q, 0, -30, 0, 30, [0, '#7ae08a', 0.4, '#2e9a4e', 1, '#0e4a30']); q.beginPath(); q.moveTo(-124, -36); q.bezierCurveTo(-96, -36, -84, -24, -66, -22); q.lineTo(-66, 20); q.bezierCurveTo(-86, 24, -98, 36, -124, 36); q.closePath(); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, 0, -24, 0, 24, [0, '#ffe0a0', 0.4, '#ff9a3a', 1, '#a84a14']); q.beginPath(); q.moveTo(-70, -24); q.lineTo(-22, -21); q.lineTo(-22, 20); q.lineTo(-70, 23); q.closePath(); q.fill(); q.stroke(); q.lineWidth = 1.8; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-66 + i * 9, -23); q.lineTo(-60 + i * 9, 21); q.stroke(); } q.lineWidth = 3; q.fillStyle = F6.lg(q, 0, -30, 0, 30, [0, '#6ab0e0', 0.5, '#2a6aa8', 1, '#123458']); q.beginPath(); q.moveTo(-26, -24); q.lineTo(4, -33); q.lineTo(4, 33); q.lineTo(-26, 23); q.closePath(); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, 6, -40, 26, 40, [0, '#fff2d0', 0.5, '#d8b88a', 1, '#8a6a4a']); q.beginPath(); q.ellipse(12, 0, 19, 43, 0, 0, PI * 2); q.fill(); q.stroke(); q.strokeStyle = '#7a5a3a'; q.lineWidth = 3.4; q.lineCap = 'round'; for (i = -3; i <= 3; i++) { q.beginPath(); q.moveTo(4, i * 10 - 3); q.lineTo(13, i * 10 + 3); q.lineTo(22, i * 10 - 3); q.stroke(); } q.strokeStyle = '#ffffffb0'; q.lineWidth = 2; q.beginPath(); q.ellipse(11, -1, 15, 38, 0, PI * 1.05, PI * 1.5); q.stroke();
}, 2.4); }
function mgHead() { return F6.bake('mg_hd', 150, 120, 66, 62, function (q) {      // 김으로 빚은 용의 머리 (오른쪽을 본다): 날리는 갈기, 두 뿔, 벌린 입과 이빨
  var i; q.lineJoin = 'round'; for (i = 0; i < 11; i++) { var a = PI + (i - 5) * 0.2, l = 46 + 18 * hs(i, 2); q.fillStyle = ['#8a1030', '#e0281e', '#ff7a2a'][i % 3]; q.beginPath(); q.moveTo(-6 + cos(a + 0.3) * 12, sin(a + 0.3) * 22); q.quadraticCurveTo(cos(a) * l * 0.7, sin(a) * l * 0.8 - 6, cos(a) * l - 4, sin(a) * l * 0.9 + 6 * sin(i * 2)); q.quadraticCurveTo(cos(a) * l * 0.6, sin(a) * l * 0.6 + 6, -6 + cos(a - 0.3) * 12, sin(a - 0.3) * 22); q.fill(); } q.strokeStyle = '#3a0616'; q.lineWidth = 2.6; [[-4, -18, -22, -46, -46, -50, 7], [8, -22, -2, -50, -22, -58, 6]].forEach(function (h) { q.fillStyle = F6.lg(q, h[0], h[1], h[4], h[5], [0, '#ffb84a', 1, '#fff6ce']); q.beginPath(); q.moveTo(h[0] - h[6], h[1]); q.quadraticCurveTo(h[2] - 5, h[3] + 8, h[4], h[5]); q.quadraticCurveTo(h[2] + 9, h[3] + 5, h[0] + h[6], h[1] - 2); q.closePath(); q.fill(); q.stroke(); }); q.fillStyle = F6.lg(q, 0, 8, 0, 42, [0, '#e0281e', 1, '#6a0a26']); q.beginPath(); q.moveTo(-22, 10); q.lineTo(6, 14); q.lineTo(52, 28); q.quadraticCurveTo(50, 40, 30, 39); q.quadraticCurveTo(0, 42, -24, 26); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffe48a'; q.beginPath(); q.moveTo(2, 6); q.lineTo(62, -2); q.lineTo(50, 28); q.lineTo(6, 16); q.fill(); q.fillStyle = F6.lg(q, 0, -32, 0, 14, [0, '#ff8a3a', 0.4, '#e8321e', 1, '#8a0e2a']); q.beginPath(); q.moveTo(-30, 14); q.quadraticCurveTo(-36, -18, -8, -27); q.quadraticCurveTo(14, -32, 24, -20); q.quadraticCurveTo(46, -24, 66, -14); q.quadraticCurveTo(72, -4, 64, 4); q.lineTo(20, 9); q.quadraticCurveTo(10, 17, -2, 13); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffffff'; q.lineWidth = 1.5; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(22 + i * 9, 8 - i); q.lineTo(26 + i * 9, 18 - i + (i === 4 ? 5 : 0)); q.lineTo(30 + i * 9, 7 - i); q.closePath(); q.fill(); q.stroke(); q.beginPath(); q.moveTo(18 + i * 7, 20 + i * 1.9); q.lineTo(21 + i * 7, 11 + i * 2); q.lineTo(24 + i * 7, 21 + i * 1.9); q.closePath(); q.fill(); q.stroke(); } q.fillStyle = '#fffbd0'; q.beginPath(); q.moveTo(8, -9); q.quadraticCurveTo(18, -19, 30, -12); q.quadraticCurveTo(20, -5, 8, -9); q.fill(); q.stroke(); q.fillStyle = '#3a0616'; q.beginPath(); q.ellipse(21, -11.5, 2, 4, 0, 0, PI * 2); q.fill(); q.beginPath(); q.ellipse(60, -8, 3, 2, -0.4, 0, PI * 2); q.fill(); q.strokeStyle = '#ffd88a'; q.lineWidth = 2.4; q.beginPath(); q.moveTo(-24, -4); q.quadraticCurveTo(-18, -20, 2, -24); q.stroke(); q.lineWidth = 3; q.lineCap = 'round'; q.beginPath(); q.moveTo(60, 2); q.bezierCurveTo(70, 20, 50, 34, 30, 50); q.stroke();
}, 2.4); }
function mgSeg() { return F6.bake('mg_sg', 60, 60, 30, 30, function (q) { q.fillStyle = '#3a0616'; q.beginPath(); q.arc(0, 0, 23, 0, PI * 2); q.fill(); q.fillStyle = '#ffb84a'; q.beginPath(); q.moveTo(-10, -18); q.lineTo(-7, -29); q.lineTo(7, -20); q.fill(); q.fillStyle = F6.lg(q, 0, -22, 0, 22, [0, '#ff8a3a', 0.35, '#e8321e', 0.62, '#a8122e', 0.66, '#ffd88a', 1, '#ff9a4a']); q.beginPath(); q.arc(0, 0, 20.6, 0, PI * 2); q.fill(); q.strokeStyle = '#8a0e2a'; q.lineWidth = 1.8; [[-8, -8], [6, -8], [-1, -1]].forEach(function (c) { q.beginPath(); q.arc(c[0], c[1], 7, 0.2, PI - 0.2); q.stroke(); }); q.fillStyle = '#ffe9a070'; q.beginPath(); q.ellipse(-3, -14, 11, 3.4, 0, 0, PI * 2); q.fill(); }, 2.2); }
function mgBody(g, P, s, a) { var i, n = P.length; for (i = n - 1; i > 0; i--) { var k = i / n; F6.put(g, mgSeg(), P[i][0], P[i][1], P[i][2], s * (1 - 0.72 * k * k) * 0.8, null, a); } F6.put(g, mgHead(), P[0][0], P[0][1], P[0][2], s, cos(P[0][2]) < -0.01 ? -s : s, a); }      // 꼬리부터 머리까지
X.kind('f6_mgland', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), big = p.big, C = big ? mgHeat : mgWind, on = G.io(t / (big ? 0.3 : 0.1)) * (1 - G.io((t - p.hit - 0.8) / 1)), al = 1 - G.io((t - p.hit - 2.2) / (p.dur - p.hit - 2.2)), i, k, tm = V.calmN ? 0 : t, L = p.len || 90, h = t - p.hit, ca = cos(p.a), sa = sin(p.a); y += 6;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.72; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, big ? [0, '#1a0620', 0.5, '#4a0c28', 1, '#2a0616'] : [0, '#0e5a6a', 0.5, '#1e8a6a', 1, '#0a3a44']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); if (big) { var mx = (v.x0 + v.x1) / 2 + 34 * (ca < 0 ? -1 : 1), my = v.top + 52; G.glow(g, mx, my, 104, '#ff2a1a', on * 0.6); g.save(); g.globalAlpha *= on; g.fillStyle = F6.rg(g, mx - 10, my - 12, 4, 41, [0, '#ffd8a0', 0.5, '#ff6a3a', 1, '#b81426']); g.beginPath(); g.arc(mx, my, 40, 0, PI * 2); g.fill(); g.fillStyle = '#8a0e2a50'; [[-14, 8, 9], [12, -13, 7], [15, 15, 11], [-7, -19, 5]].forEach(function (c) { g.beginPath(); g.arc(mx + c[0], my + c[1], c[2], 0, PI * 2); g.fill(); }); g.restore(); for (i = 0; i < (V.lite ? 5 : 12); i++) { k = (tm * 0.3 + hs(i, 3)) % 1; G.soft(g, v.x0 + v.w * hs(i, 4) + 12 * sin(tm * 2 + i), v.y1 - v.h * k, 26 + 22 * k, '#c8203a', on * 0.3 * sin(PI * k)); } } else { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#c3ffad'; for (i = 0; i < 14; i++) { k = i * PI / 7 + tm * 0.5; g.globalAlpha = on * 0.28; g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x + cos(k - 0.11) * 420, y - 8 + sin(k - 0.11) * 420); g.lineTo(x + cos(k + 0.11) * 420, y - 8 + sin(k + 0.11) * 420); g.fill(); } g.restore(); } }
  if (h < 0) return; var hot = 1 - u01((h - 0.3) / 2), z = G.out(h / 0.12), n = 16, c, W1, j; g.save(); g.translate(x, y); g.rotate(p.a); for (c = 0; c < 5; c++) { W1 = z * (big ? 27 : 19) * [1.5, 1.12, 0.92, 0.5, 0.22][c]; g.globalAlpha = al * (c > 2 ? hot * (0.75 + 0.25 * sin(tm * 11)) : [0.5, 1, 1][c]); if (g.globalAlpha <= 0) continue; g.fillStyle = ['#1a0a08', big ? '#8a4a2a' : '#7a8a4a', big ? '#2a0a0c' : '#1e2a18', C[2], C[4]][c]; g.beginPath(); for (j = 0; j <= n; j++) g.lineTo(6 + (L + 14) * z * j / n, -W1 * sin(PI * 0.5 * Math.min(1, 0.2 + Math.min(j, n - j) * 0.22)) * (0.72 + 0.5 * hs(j, 3 + (c > 2 ? c : 0)))); for (j = n; j >= 0; j--) g.lineTo(6 + (L + 14) * z * j / n, W1 * sin(PI * 0.5 * Math.min(1, 0.2 + Math.min(j, n - j) * 0.22)) * (0.72 + 0.5 * hs(j, 9 + (c > 2 ? c : 0)))); g.fill(); } g.restore(); var ex = x + ca * L, ey = y + sa * L; G.soft(g, ex, ey, big ? 60 : 48, '#120806', 0.75 * al, 0.66); if (h > 0.05) G.crack(g, ex, ey - 4, big ? 84 : 66, 7, al, hot > 0.1 ? C[2] : null); G.glow(g, ex, ey, 62, C[2], al * hot * 0.7, 0.66);
} });
X.kind('mg_coil', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 모으기: 기본은 솟는 바람 고리, 각성은 몸을 휘감아 오르는 붉은 용
  var G = K.G; if (!G || p.cut) return; var t = f * p.dur, C = p.big ? mgHeat : mgWind, i, tm = V.calmN ? 0.5 : t; y += 6; G.glow(g, x, y - 12, 50 + 24 * f, C[2], 0.7); if (!p.big) { for (i = 0; i < 4; i++) G.ring(g, x, y - i * 11 * f, (52 - 8 * i) * (1 - 0.5 * f), C[i % 2 ? 4 : 2], 0.9, { w: 3.4 - 0.5 * i, sq: 0.4 }); return; } var P = [], n = 24, up = G.io(u01(f * 1.25)); for (i = 0; i < n; i++) { var q = up * 1.5 - i * 0.05, a = q * 8.6 + 0.5; if (q < 0) break; P.push([x + cos(a) * (36 - 9 * q), y + 4 - q * 58 + sin(a) * 15, sin(a) > 0 ? PI * 0.97 : 0.04, sin(a)]); } if (P.length) { P.forEach(function (o) { o[0] += 1.4 * sin(tm * 40 + o[1]); }); mgBody(g, P, 0.62, 1); } G.fire(g, x, y, 18, 34 + 22 * f, G.t(V, time), 3, 0.9, [C[1], C[2], C[3]]); G.embers(g, x, y, 50, 84, tm * 2, 5, C[3], V.lite ? 5 : 16, 1);
} });
X.kind('mg_steam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 돌파: 발바닥과 회오리 / 길을 태우며 화면 밖으로 날아가는 용
  var G = K.G; if (!G) return; var t = p.t, v = F6.view(V), C = p.big ? mgHeat : mgWind, L = p.ln, ca = cos(p.a), sa = sin(p.a), ex = x + ca * (L + 12), ey = y - 4 + sa * (L + 12), i, k, e, d = ca < -0.01 ? -1 : 1, s; y -= 4; k = 1 - u01((t - 0.06) / 0.4); if (k > 0) for (i = -3; i <= 3; i++) { var o = i * 9; G.streak(g, x - sa * o - ca * 20, y + ca * o - sa * 20, x + ca * (L + 60) * G.out(t / 0.1) - sa * o * 1.4, y + sa * (L + 60) * G.out(t / 0.1) + ca * o * 1.4, i ? 4 : 12, i % 2 ? C[4] : C[2], k * 0.8); }
  if (!p.big) { s = 0.8; k = G.back(u01(t / 0.1)); var fa = 1 - u01((t - 0.42) / 0.2); for (i = 0; i < 5; i++) { e = u01((t - i * 0.03) / 0.5); if (e < 1) { g.save(); g.translate(ex - ca * i * 22, ey - sa * i * 22); g.rotate(p.a); g.globalAlpha *= (1 - e) * 0.9; g.globalCompositeOperation = 'lighter'; g.strokeStyle = i % 2 ? C[4] : C[2]; g.lineWidth = 7 * (1 - e) + 1; g.beginPath(); g.ellipse(0, 0, 13 + 12 * e, 34 + (52 - 7 * i) * G.out(e), 0, 0, PI * 2); g.stroke(); g.restore(); } } if (fa > 0) { g.save(); g.translate(ex - ca * 90 * (1 - k), ey - sa * 90 * (1 - k)); g.rotate(p.a); F6.put(g, mgBoot(), 0, 0, 0, s, s * d, fa); g.restore(); } }
  else { var far = Math.max(v.w, v.h) + 190, hd = t < 0.1 ? (L + 12) * G.out(t / 0.1) : L + 12 + (far - L) * G.io((t - 0.1) / 0.75) , P = [], n = 30; for (i = 0; i < n; i++) { var q = hd - i * 11.5; if (q < -30) break; var w = 13 * sin(q * 0.045 - t * 9) * u01(i / 3) * (1 + i * 0.02), dq = 13 * 0.045 * cos(q * 0.045 - t * 9) * u01(i / 3); P.push([x + ca * q - sa * w, y - 6 + sa * q + ca * w, p.a + dq]); } if (P.length) { G.glow(g, P[0][0], P[0][1], 84, C[2], 0.7); mgBody(g, P, 0.95, 1 - u01((t - 0.95) / 0.2)); } if (!V.lite) for (i = 0; i < 12; i++) { e = (t * 1.5 + hs(i, 4)) % 1; q = hs(i, 5) * Math.min(hd, 260); G.puff(g, x + ca * q - sa * (hs(i, 6) - 0.5) * 50, y + sa * q + ca * (hs(i, 6) - 0.5) * 50 - 34 * e, e, i, '#ff8a7a', 0.45 * (1 - u01((t - 0.7) / 0.4)), { n: 3, r: 13, s: 8 }); } }
  k = t - 0.05; if (k > 0) { e = k / 0.7; if (k < 0.1) G.glow(g, ex, ey, 126, '#ffffff', (1 - k / 0.1) * 0.75); if (e < 1) { G.ring(g, ex, ey + 10, 18 + 118 * G.out(e), C[3], (1 - e) * (1 - e), { w: 10 * (1 - e) + 1, sq: 0.66 }); G.debris(g, ex, ey + 10, e, 4, p.big ? '#8a4a3a' : '#8a8a5a', { n: 15, r: 104, h: 62, s: 4.8, dark: '#1e1210' }); G.sparks(g, ex, ey, e, 6, C[4], { n: 22, r: 112, up: 0.8, len: 14, w: 2 }); for (i = 0; i < 7; i++) { var b = i * 0.9 + 0.2; G.dust(g, ex + cos(b) * (42 + 48 * G.out(e)), ey + 12 + sin(b) * (30 + 30 * G.out(e)), e, i + 3, 0.75 * (1 - e * e), false); } } }
} });
// 실제 남은 칸에서만 김을 올린다. 다시 쓰거나 쓰러져 장판이 걷히면 함께 걷힌다
X.kind('mg_haze', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, z = V.skZone[p.zid], i, x, y, q, a = fade(f, 0.88), tm; if (!z || z.c && z.c.u && z.c.u.dead) { p.t = p.dur; return; } if (!G) return; tm = G.t(V, time); for (i = 0; i < p.tiles.length; i++) { x = p.tiles[i][0] * 16 + 8; y = p.tiles[i][1] * 16 + 12; q = ((V.calmN ? 0 : p.t * 0.9) + i * 0.37) % 1; G.glow(g, x, y, 17, '#ff2a1a', (0.5 + (V.calmN ? 0 : 0.35 * z.pulse)) * a, 0.7); if (!V.lite) { G.fire(g, x, y + 1, 7, 15 + 7 * hs(i, 3), tm, i, 0.85 * a, [mgHeat[1], mgHeat[2], mgHeat[3]]); G.soft(g, x + 4 * sin(tm * 2 + i), y - 32 * q, 9 + 9 * q, '#ff8a7a', 0.34 * sin(PI * q) * a); } }
} });
both('maitogai', function (big, S, B) {
  var C = big ? mgHeat : mgWind;
  function cut(c) { if (c.coil) { c.coil.cut = true; c.coil.t = c.coil.dur; } }
  K.reg('maitogai', big, { motion: big ? '붉은 용을 휘감고 길을 태우며 날아 차기' : '엄지를 세우고 날아 차 들어가기',
    cast: function (c) { open(c).castPose(C[2]).pose('back', Math.max(0.1, B[0] - 0.05), 3).sfx(big ? 'fireRoar' : 'shout'); c.o = c.e.from || [c.ux, c.uy]; c.lnd = c.fx('f6_mgland', { x: c.o[0], y: c.o[1], a: c.ang, hit: B[0], big: big, dur: B[0] + 4 }); c.coil = c.fx('mg_coil', { x: c.o[0], y: c.o[1], big: big, dur: B[0], battleOnly: true }); if (K.G) K.G.buzz(c, big ? [14, 80, 14, 80, 18] : 16); },
    cancel: function (c) { cut(c); if (c.lnd) c.lnd.dur = c.lnd.t; },
    beat: function (c) { cut(c); var x = c.o[0], y = c.o[1], t = c.tiles[0], n = 0, i; if (t) { var dx = t[0] - x, dy = t[1] - y, a = Math.atan2(dy, dx); for (i = 0; i < c.tiles.length; i++) n = Math.max(n, (c.tiles[i][0] - x) * dx + (c.tiles[i][1] - y) * dy); var ln = 16 * Math.max(1, Math.min(n, (c.u.x - x) * dx + (c.u.y - y) * dy)) + 10; if (c.lnd) { c.lnd.a = a; c.lnd.len = ln; } c.fx('mg_steam', { x: x, y: y, a: a, len: n * 16, ln: ln, big: big, dur: big ? 1.2 : 0.8 }); }
      c.boom('kick').boom('quakeHit').shake(big ? 0.58 : 0.46).stop(0.07).flash('#ffffff', big ? 0.09 : 0.06).wash(C[2], 0.07, 0.5); if (big) c.sfx('thunderBig'); if (K.G) K.G.buzz(c, big ? [80, 40, 140, 40, 80] : [70, 30, 100]); c.at(0.16, function (c2) { c2.shake(big ? 0.36 : 0.24); }); if (!c.calm) c.hits(function (x, y) { c.burst(x, y - 0.4, C.slice(2), c.lite ? 3 : 6, { spd: 80, up: 40, life: 0.4, size: 2 }); }, 6); },
    zone: function (c, e) { c.fx('mg_haze', { x: c.cx, y: c.cy, tiles: e.tiles, zid: e.zid, dur: e.dur, battleOnly: true }); }
  });
});
// ── 록 리 (둘째 마당에서 다시 그림 · 붓은 K.G): 차올려 띄운 적을 사방에서 초승달 발차기로 몰아치고, 흰 붕대로 감아 내리꽂는다. 각성은 내리꽂은 자리에 큰 연꽃이 핀다 ──
var RLc = { g: '#3ac84a', gl: '#b8ffb0', band: '#f4ecd8', bs: '#b8ac90', dk: '#1a3a1a', red: '#e8302a', lotus: '#ff8ab8', ld: '#c83a78', ll: '#ffd8ea' };
function rlUp(p, t) { return (V0(t / 0.12)) * (1 - Math.pow(u01((t - p.tq) / 0.07), 2)); }
function V0(v) { v = u01(v); return 1 - (1 - v) * (1 - v); }
X.kind('rl_air', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), t = f * p.dur, up = rlUp(p, t), H = p.amp * up, x = q[0], y = q[1] - 6 - H, a = fade(f, 0.86), col = p.big ? RLc.lotus : RLc.g, i, tm = G.t(V, time);
  g.save(); g.globalAlpha *= a;
  G.shadow(g, q[0], q[1] + 4, 10 - 3 * up, 0.35);
  if (t < 0.3) { var k = t / 0.3; G.streak(g, x, q[1] + 6, x, y - 4, 4, col, (1 - k) * 0.9); G.ring(g, q[0], q[1] + 8, 6 + 22 * G.out(k), RLc.band, 1 - k, { w: 2 }); if (!V.lite) G.dust(g, q[0], q[1] + 6, k, 5, 0.8 * (1 - k * k), false); }      // 차올리는 순간
  var wrap = u01((t - p.tw) / (p.tq - p.tw)); if (wrap > 0 && t < p.tq + 0.1) {      // 감기는 흰 붕대: 뒤쪽 반 바퀴는 어둡게
    var rot = V.calmN ? 0 : t * 22, n = 22, z; g.lineCap = 'round';
    for (z = 0; z < 2; z++) { g.strokeStyle = z ? RLc.band : RLc.bs; g.lineWidth = z ? 3.2 : 4.4; g.beginPath(); var on = false; for (i = 0; i <= n * wrap; i++) { var an = i / n * PI * 5 + rot, fr = cos(an) > -0.1; if ((z === 1) !== fr) { on = false; continue; } var px = x + sin(an) * (10 - i * 0.12), py = y - 10 + i / n * 20; if (on) g.lineTo(px, py); else { g.moveTo(px, py); on = true; } } g.stroke(); }
    G.glow(g, x, y, 14, '#ffffff', 0.25 * wrap); }
  if (p.big && t < p.tq) G.embers(g, x, y + 8, 30, 34, tm * 2, 9, RLc.lotus, G.n(V, 8), 0.8);
  g.restore();
} });
// 발차기 한 번: 제 쪽에서 날아든 초승달과 맞는 순간의 빛
X.kind('rl_kick', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), x = q[0], y = q[1] - 6 - p.amp * 0.7, col = p.big ? RLc.lotus : RLc.g;
  G.slash(g, x - cos(p.an) * 3, y - sin(p.an) * 3, p.an, 22, f, col, { arc: 3, w: 0.4, dir: p.dir, stay: 0.5 }); G.glow(g, x, y, 14, col, 0.5 * (1 - f));
  if (f < 0.5) { G.flare(g, x, y, 6 + 8 * f, '#ffffff', 1 - f / 0.5, p.an); G.streak(g, x - cos(p.an) * 34, y - sin(p.an) * 26, x - cos(p.an) * 8, y - sin(p.an) * 6, 2.2, col, (1 - f / 0.5) * 0.8); }
  if (!V.lite) G.sparks(g, x, y, f, p.sd, p.big ? RLc.ll : RLc.gl, { n: 4, r: 15, up: 0.3, len: 5 });
} });
// 내리꽂은 자리: 곧게 떨어지는 빛줄기, 흰 섬광, 먼지와 튀는 흙. 각성은 큰 연꽃(그림판 fx-palmwind)이 피었다가 천천히 진다
X.kind('rl_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, k = G.out(u01(t / 0.55)), a = 1 - u01(t / 0.6), col = p.big ? RLc.lotus : RLc.g, R = p.big ? 40 : 30, i; y += 4;
  if (t < 0.2) { G.streak(g, x, y - 90, x, y - 4, 7, '#ffffff', 1 - t / 0.2); G.glow(g, x, y - 6, R * (0.5 + t * 3), '#ffffff', (0.2 - t) / 0.2 * 0.7); }
  if (a > 0) { G.glow(g, x, y - 4, R * (0.5 + 0.6 * k), col, a * 0.6); G.ring(g, x, y, R * (0.3 + 1.1 * k), col, a * a, { w: 4.5 * a + 1 }); if (t > 0.08) G.ring(g, x, y, R * (0.2 + 0.9 * G.out(u01((t - 0.08) / 0.5))), '#ffffff', a * 0.7, { w: 1.8 }); G.lines(g, x, y - 6, R * 0.5, R * (1 + 0.6 * k), 10, 4, '#ffffff', a * 0.5, 0.7);
    if (!V.lite) { G.sparks(g, x, y - 6, u01(t / 0.6), 6, p.big ? RLc.ll : RLc.gl, { n: 12, r: R * 1.3, up: 0.8, len: 8 }); G.debris(g, x, y, u01(t / 0.7), 8, '#8a7456', { n: 9, r: R * 1.1, h: 26, s: 2.8 }); } }
  var dq = u01(t / 1.3); G.dust(g, x, y, dq, 13, 0.7 * (1 - dq * dq), false); G.dust(g, x - 14, y + 3, u01(dq * 1.15), 17, 0.55 * (1 - dq * dq), false); G.dust(g, x + 15, y + 1, u01(dq * 1.1), 19, 0.55 * (1 - dq * dq), false);
  if (p.big) { var o = V.calmN ? u01(t / 0.3) : G.back(t / 0.3), pa = Math.min(1, t * 8) * fade(f, 0.55);      // 연꽃: 꽃잎 여덟이 열리고 가운데가 빛난다
    var im = DS.blImg ? DS.blImg('fx-palmwind') : null; G.pool(g, x, y, 40 * o, RLc.lotus, 0.5 * pa); g.save(); g.globalAlpha *= pa; if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, 0, 0, 160, 158, x - 34 * o, y - 40 * o, 68 * o, 67 * o); } g.restore(); G.glow(g, x, y - 8, 14 * o, '#fff2c0', 0.6 * pa * (1 - u01((t - 0.3) / 0.5))); }
} });
X.kind('rl_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var a = Math.min(1, f * p.dur * 10) * fade(f, 0.6); G.soft(g, x, y + 4, p.r * 1.2, '#140e08', 0.65 * a, 0.7); G.crack(g, x, y, p.r, 6, 0.9 * a, p.big ? RLc.lotus : null); } });
both('rocklee', function (big, S, B) {
  var last = B[B.length - 1], AMP = big ? 16 : 14;
  K.reg('rocklee', big, { motion: big ? '문을 열고 띄운 적을 사방에서 차기' : '차올려 띄우고 붕대로 감아 내리꽂기',
    cast: function (c) { open(c).dim(last + 0.9).castPose(big ? RLc.red : RLc.g).pose('sink', 0.15, 3).sfx('kick'); var t = tgt(c), w = t.id != null && c.V.vu[t.id]; c.fx('rl_air', { tid: t.id, lx: t.x, ly: t.y, big: big, amp: AMP, tq: last, tw: B[B.length - 2] + 0.04, dur: last + 0.3 });
      if (w && !c.calm && !(w.u && w.u.big)) { if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: last + 0.06, amp: AMP, dx: 0, dy: 0, ox: 0, oy: 0 }; }      // 맞은 적이 하늘로 떠올랐다가 내리꽂힌다
      c.ring(c.ux, c.uy + 0.3, 24, big ? RLc.red : RLc.g, { dur: 0.4, w: 2 }).light(c.ux, c.uy, 26, big ? RLc.red : RLc.g, 0.5, 0.4); if (big) c.wash('#5a0a08', 0.06, last); if (K.G) K.G.buzz(c, 18); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G;
      if (!L) { if (i) c.fx('rl_kick', { tid: t.id, lx: t.x, ly: t.y, amp: AMP, an: i * 2.4 + 0.5, dir: i % 2 ? 1 : -1, big: big, sd: i + 2, dur: 0.24 }); if (i && i % 3 === 1) c.ghost(t.x - c.ux + (i % 2 ? 0.8 : -0.8), t.y - c.uy - 0.8, big ? RLc.lotus : RLc.g, 0.24, 0.5);
        c.sfx(i % 2 ? 'kick' : 'punch').shake(i ? 0.1 : 0.2).stop(i ? 0 : 0.03); if (G) G.buzz(c, 16); if (i === B.length - 2) c.at(0.05, function (c2) { c2.sfx('hf_whip'); }); return; }
      c.fx('rl_slam', { x: t.x, y: t.y, big: big, dur: big ? 2.8 : 2 }); c.fx('rl_pit', { x: t.x, y: t.y, r: big ? 32 : 24, big: big, dur: big ? 3.2 : 2.6 });
      c.boom('slam').boom('quakeHit').shake(big ? 0.5 : 0.38).stop(0.08).flash('#ffffff', big ? 0.1 : 0.07).light(t.x, t.y, 44, big ? RLc.lotus : RLc.g, 0.7, 0.4); if (big) c.wash(RLc.lotus, 0.07, 0.6); if (G) G.buzz(c, big ? [80, 40, 150, 40, 90] : [70, 30, 100]);
      c.at(0.18, function (c2) { c2.shake(0.2); }); c.burst(t.x, t.y, [RLc.band, big ? RLc.lotus : RLc.g, RLc.dk], 14, { spd: 90, up: 50, grav: 150, life: 0.6, size: 3 }); } });
});

// ── 츠나데 (넷째 바퀴에서 다시 그림): 땅에 짚은 손에서 검은 술식 무늬가 뻗고, 흰 연기 속에서 집채만 한 민달팽이가 솟는다. 몸이 흰 물방울로 갈라져 아군마다 날아가 작은 민달팽이로 붙고, 지나간 땅은 초록빛으로 젖어 풀이 돋는다. 각성은 마름모 무늬가 땅을 덮고 민달팽이가 더 크다 ──
var TS = { g: '#7ad87a', gd: '#2a8a4a', gl: '#d8ffd0', mark: '#7a4ad8' };
function tsSlug() { return F6.bake('ts_slug', 150, 120, 78, 112, function (q) {      // 큰 민달팽이 (오른쪽을 본다): 고개를 든 몸, 배의 주름, 푸른 줄, 더듬이 넷
  function body() { q.beginPath(); q.moveTo(-74, 0); q.bezierCurveTo(-66, -18, -48, -26, -30, -34); q.bezierCurveTo(-8, -45, 2, -58, 8, -74); q.bezierCurveTo(14, -92, 46, -94, 52, -74); q.bezierCurveTo(56, -58, 46, -48, 44, -36); q.bezierCurveTo(42, -20, 50, -10, 58, 0); q.quadraticCurveTo(-8, 7, -74, 0); q.closePath(); }
  q.strokeStyle = '#4a6a6a'; q.lineWidth = 5; [[22, -84, 12, -104], [38, -86, 44, -108], [44, -66, 60, -64], [42, -60, 57, -53]].forEach(function (a) { q.strokeStyle = '#3c5656'; q.lineWidth = 6; q.beginPath(); q.moveTo(a[0], a[1]); q.quadraticCurveTo(a[0], (a[1] + a[3]) / 2 - 2, a[2], a[3]); q.stroke(); q.strokeStyle = '#eef6f2'; q.lineWidth = 3.6; q.stroke(); q.fillStyle = '#3c5656'; q.beginPath(); q.arc(a[2], a[3], 4, 0, PI * 2); q.fill(); q.fillStyle = F6.rg(q, a[2] - 1, a[3] - 1, 0, 3.4, [0, '#ffffff', 0.4, '#8ac8e8', 1, '#2a5a7a']); q.beginPath(); q.arc(a[2], a[3], 3, 0, PI * 2); q.fill(); });
  q.fillStyle = F6.lg(q, 0, -94, 0, 6, [0, '#ffffff', 0.4, '#f0f6f0', 0.72, '#c2d4ca', 1, '#7a968c']); body(); q.fill(); q.strokeStyle = '#3c5656'; q.lineWidth = 2; q.stroke(); q.save(); body(); q.clip();
  q.fillStyle = F6.lg(q, 20, 0, 60, 0, [0, '#a8beb400', 1, '#7a968cb0']); q.fillRect(20, -95, 50, 100); q.strokeStyle = '#8aa49a'; q.lineWidth = 1.3; for (var i = 0; i < 9; i++) { q.beginPath(); q.moveTo(36 + i * 0.8, -50 + i * 6); q.quadraticCurveTo(46, -47 + i * 6, 58, -51 + i * 6); q.stroke(); }
  [['#3a8ac0', 9, 0], ['#8ad0f0', 5.4, -1.4], ['#d8f4ff', 1.4, -3]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(-68, -4 + c[2]); q.bezierCurveTo(-44, -18 + c[2], -8, -30 + c[2], 14, -52 + c[2]); q.bezierCurveTo(22, -62, 26, -72, 27, -82); q.stroke(); });
  q.strokeStyle = '#ffffff'; q.globalAlpha = 0.9; q.lineWidth = 3; q.beginPath(); q.moveTo(-50, -25); q.bezierCurveTo(-20, -40, 2, -58, 11, -80); q.stroke(); q.globalAlpha = 0.35; q.fillStyle = '#ffffff'; [[-20, -10, 5], [-40, -7, 3.4], [2, -14, 6], [28, -18, 4]].forEach(function (b) { q.beginPath(); q.ellipse(b[0], b[1], b[2] * 1.5, b[2] * 0.7, -0.2, 0, PI * 2); q.fill(); }); q.restore();
  q.strokeStyle = '#3c5656'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(44, -73); q.quadraticCurveTo(48, -69, 52, -71); q.stroke();
}, 2.6); }
function tsSeal(big) { return F6.bake('ts_seal' + (big ? 1 : 0), 300, 220, 150, 110, function (q) {      // 땅의 술식: 겹 고리와 붓으로 그은 살, 고리 사이의 눈 (각성은 가운데에 마름모). 그 아래로 비치는 초록빛
  var i, k, n = big ? 12 : 10, an, r, x, y; q.scale(1, 0.7); n = big ? 16 : 12; for (k = 0; k < 2; k++) { q.fillStyle = q.strokeStyle = [big ? '#a87af8' : '#8af08a', '#0c1812'][k]; q.globalAlpha = k ? 0.9 : 0.6; var ex = k ? 0 : 2.4; if (!k) { q.shadowColor = q.fillStyle; q.shadowBlur = 10; } else q.shadowBlur = 0;
    [[132, 2.2], [126, 0.9], [84, 3.4], [78, 0.9], [big ? 52 : 34, 2.6]].forEach(function (c) { q.lineWidth = c[1] + ex; q.beginPath(); q.arc(0, 0, c[0], 0, PI * 2); q.stroke(); });
    for (i = 0; i < n; i++) { an = i / n * PI * 2; q.save(); q.rotate(an); r = big ? 56 : 38; var w = (i % 2 ? 2.6 : 4.4) + ex * 0.5, e = i % 2 ? 76 : 122; q.beginPath(); q.moveTo(r, -w * 0.5); q.quadraticCurveTo((r + e) / 2, -w * 1.25, e, 0); q.quadraticCurveTo((r + e) / 2, w * 1.25, r, w * 0.5); q.closePath(); q.fill(); if (i % 2) { q.beginPath(); q.arc(105, 0, 7 + ex * 0.5, 0, PI * 2); q.fill(); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(105, 0, 4 - ex * 0.4, 0, PI * 2); q.fill(); q.globalCompositeOperation = 'source-over'; q.beginPath(); q.arc(105, 0, 1.6 + ex * 0.3, 0, PI * 2); q.fill(); } else { q.lineWidth = 1.8 + ex; q.beginPath(); q.arc(0, 0, 105, -0.1, 0.1); q.stroke(); q.beginPath(); q.arc(0, 0, 113, -0.06, 0.06); q.stroke(); } q.restore(); } } q.shadowBlur = 0; q.globalAlpha = 1;
    if (big) { q.strokeStyle = '#0c1812'; q.lineWidth = 5; q.beginPath(); q.moveTo(0, -46); q.lineTo(34, 0); q.lineTo(0, 46); q.lineTo(-34, 0); q.closePath(); q.stroke(); } if (big) { q.fillStyle = F6.lg(q, 0, -34, 0, 34, [0, '#c8a8ff', 0.5, '#7a4ad8', 1, '#3a1a8a']); q.globalAlpha = 0.9; q.beginPath(); q.moveTo(0, -32); q.lineTo(23, 0); q.lineTo(0, 32); q.lineTo(-23, 0); q.closePath(); q.fill(); }
}, 2); }
X.kind('f6_tsground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, v = F6.view(V), al = 1 - G.io((t - last - 1.7) / (p.dur - last - 1.7)), dk = G.io(t / 0.3) * (1 - G.io((t - last - 0.4) / 1.3)), gr = G.out(t / 0.5), i, q, pu = 0, tm = G.t(V, time), z; if (!p.o) p.o = [x, y + 6]; x = p.o[0]; y = p.o[1]; for (i = 0; i < p.at.length; i++) pu = Math.max(pu, t >= p.at[i] ? 1 - (t - p.at[i]) / 0.5 : 0);
  if (dk > 0) { g.save(); g.globalAlpha *= dk * 0.5; g.fillStyle = p.big ? '#140c2e' : '#06240f'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, x, y, 140, TS.g, al * gr * (0.34 + 0.34 * pu), 0.68);
  g.save(); if (gr < 1) { g.beginPath(); g.ellipse(x, y, 152 * gr, 108 * gr, 0, 0, PI * 2); g.clip(); } F6.put(g, tsSeal(p.big), x, y, 0, 1, 1, al * 0.85 * (1 - 0.5 * G.io((t - last) / 1.2))); g.restore();
  for (i = 0; i < (V.lite ? 16 : 46); i++) { z = Math.sqrt(hs(i, 2)) * 132; var an = i * 2.4, px = x + cos(an) * z, py = y + sin(an) * z * 0.68, e = u01((t - 0.5 - z * 0.006) / 0.5); if (e <= 0) continue; e = G.back(e) * (0.7 + 0.6 * hs(i, 3)); g.save(); g.translate(px, py); g.globalAlpha *= al; g.rotate(sin(tm * 2 + i) * 0.08); for (q = -1; q <= 1; q++) { g.fillStyle = q ? '#3aa848' : '#8af07a'; g.beginPath(); g.moveTo(-1.5 + q * 1.8, 0); g.quadraticCurveTo(q * 3.4, -5 * e, q * 5.4 * e, -(q ? 7.5 : 11) * e); g.quadraticCurveTo(q * 3.6 + 2, -4 * e, 1.5 + q * 1.8, 0); g.fill(); } if (i % 5 === 0) { g.fillStyle = '#ffffff'; for (q = 0; q < 5; q++) { g.beginPath(); g.arc(cos(q * 1.26) * 2, -11 * e + sin(q * 1.26) * 2, 1.4 * e, 0, PI * 2); g.fill(); } g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, -11 * e, 1.1, 0, PI * 2); g.fill(); } g.restore(); }      // 돋는 풀과 흰 꽃
  for (i = 0; i < p.at.length; i++) { q = (t - p.at[i]) / 0.6; if (q > 0 && q < 1) G.ring(g, x, y, 14 + 130 * G.out(q), TS.gl, (1 - q) * 0.8, { w: 3.4 * (1 - q) + 0.8, sq: 0.68 }); }
} });
X.kind('ts_slug', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, last = p.last, tm = G.t(V, time), S = tsSlug(), s = p.s, i, k, q, z, e, sz = (p.big ? 1.2 : 0.92), up = u01((t - 0.06) / 0.26), br = u01((t - p.split) / 0.34), v = F6.view(V); if (!p.o) p.o = [x - s * 44, y + 14]; var bx = Math.max(v.x0 + 34, Math.min(v.x1 - 34, p.o[0])), by = p.o[1] - 6, wob = V.calmN ? 0 : sin(t * 9);
  if (up > 0 && br < 1) { e = G.back(up); g.save(); g.translate(bx, by); G.soft(g, 0, 2, 66 * sz, '#04140a', 0.5 * (1 - br), 0.3); g.scale(s * sz * (1 + 0.035 * wob) * (1 + br * 0.24), sz * e * (1 - 0.035 * wob) * (1 - br * 0.5)); F6.put(g, S, 0, 0, 0, 1, 1, 1 - br); g.restore(); if (br > 0) G.glow(g, bx, by - 30, 70 * sz, '#ffffff', sin(PI * br) * 0.7); }
  q = t / 0.75; if (q < 1) { for (i = 0; i < 5; i++) { e = i / 5 * PI * 2; G.dust(g, bx + cos(e) * 34 * sz * G.out(q), by + 2 + sin(e) * 11, q, i + 3, 0.95 * (1 - q * q), true, ['#b8c4c8', '#e8f0f2', '#ffffff']); } }      // 솟는 흰 연기
  p.to.forEach(function (id, m) { var P = F6.pos(V, p, id); if (!P) return; var tx = P[0] - 7 * s, ty = P[1] - 9, t0 = p.split + 0.04 + m * 0.05, n = V.lite ? 3 : 7, dn = u01((t - t0) / 0.34), a = 1 - G.io((t - last - 0.5) / 0.5);
    for (k = 0; k < n; k++) { z = u01((t - t0 - k * 0.03) / 0.3); if (z <= 0 || z >= 1) continue; var sx = bx + (hs(k, m) - 0.5) * 70 * sz, sy = by - 16 - 50 * sz * hs(k, m + 3), px = sx + (tx - sx) * z, py = sy + (ty - sy) * z * z - sin(PI * z) * (34 + 20 * hs(k, 8)), r = 4.6 - k * 0.4; G.soft(g, px, py, r * 2.2, '#ffffff', 0.5); g.fillStyle = '#5a7a72'; g.beginPath(); g.arc(px, py, r + 0.9, 0, PI * 2); g.fill(); g.fillStyle = '#eef8f2'; g.beginPath(); g.arc(px, py, r, 0, PI * 2); g.fill(); g.fillStyle = '#8ac8e8'; g.beginPath(); g.ellipse(px + 0.6, py + r * 0.3, r * 0.6, r * 0.24, 0, 0, PI * 2); g.fill(); }      // 갈라져 날아가는 조각
    if (dn >= 1 && a > 0) { e = V.calmN ? 1 : G.back(u01((t - t0 - 0.34) / 0.2)); g.save(); g.translate(tx, ty + 5); g.scale(s * 0.125 * (1 + 0.06 * sin(t * 7 + m)), 0.125 * e * (1 - 0.06 * sin(t * 7 + m))); F6.put(g, S, 0, 0, 0, 1.15, 1.15, a); g.restore(); G.glow(g, tx, ty, 10, TS.gl, 0.4 * a); }
    for (k = 0; k < p.at.length; k++) { q = (t - p.at[k]) / 0.55; if (q <= 0 || q >= 1) continue; G.glow(g, P[0], P[1], 20, TS.g, (1 - q) * 0.8, 0.5); G.ring(g, P[0], P[1] + 1, 5 + 15 * G.out(q), TS.gl, 1 - q, { w: 2 }); if (!V.lite) G.sparks(g, P[0], P[1] - 4, q, m + k * 3, TS.gl, { n: 5, r: 15, up: 1.5, grav: -16, len: 5 }); }
    q = (t - last - 0.04) / 1; if (q > 0 && q < 1) { for (i = 0; i < 2; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i ? '#ffffff' : TS.g; g.lineWidth = i ? 1 : 3.4; g.globalAlpha *= (1 - q) * (i ? 0.6 : 0.45); for (e = 0; e < 2; e++) { g.beginPath(); for (k = 0; k <= 44; k++) { z = k / 44; var an = z * 7 + e * PI + q * 7; g[k ? 'lineTo' : 'moveTo'](P[0] + cos(an) * 11, P[1] + 2 - z * 46 * G.out(q * 1.6) + sin(an) * 3.4); } g.stroke(); } g.restore(); }      // 몸을 감고 오르는 두 가닥의 생기
      if (p.big) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 1 - q; g.fillStyle = TS.mark; g.strokeStyle = '#e8d8ff'; g.lineWidth = 1; z = 20 * G.back(u01(q * 4)); g.beginPath(); g.moveTo(P[0], P[1] - 9 - z); g.lineTo(P[0] + z * 0.8, P[1] - 9); g.lineTo(P[0], P[1] - 9 + z); g.lineTo(P[0] - z * 0.8, P[1] - 9); g.closePath(); g.globalAlpha *= 0.35; g.fill(); g.globalAlpha = 1 - q; g.stroke(); g.restore(); } } });
  q = (t - last) / 0.9; if (q > 0 && q < 1) { G.ring(g, x, y + 6, 20 + 140 * G.out(q), TS.gl, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1, sq: 0.68 }); }
} });
both('tsunade', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('tsunade', big, { motion: big ? '무늬를 펼쳐 큰 민달팽이를 나누기' : '큰 민달팽이를 불러 아군마다 나눠 붙이기',
    cast: function (c) { open(c).castPose(TS.g).pose('sink', 0.25, 4).sfx('hf_pop').sfx('quakeHit'); var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); }
      c.fx('f6_tsground', { x: c.ux, y: c.uy, at: B.slice(), last: last, big: big, dur: last + 3.6 }); c.fx('ts_slug', { x: c.ux, y: c.uy, to: to, at: B.slice(), last: last, split: big ? 0.55 : 0.62, s: c.u.face < 0 ? -1 : 1, big: big, dur: last + 1.3 }); c.shake(0.2); if (K.G) K.G.buzz(c, [40, 20, 40]); c.at(big ? 0.56 : 0.62, function (c2) { c2.sfx('mar_splash'); }); },
    beat: function (c, i, L) { c.sfx(i % 2 ? 'cle_pulse' : 'heal'); if (K.G) K.G.buzz(c, L ? [30, 30, 60] : 12); if (L) { c.sfx('holy').flash(TS.gl, 0.07).wash(TS.g, 0.06, 0.6).shake(0.14); if (big) c.sfx('shield'); } } });
});
// ── 마다라 (둘째 마당에서 다시 그림 · 붓은 K.G): 땅에 붉은 테와 커지는 그림자, 불꼬리를 끄는 큰 바위, 터지는 불과 패인 자리 (각성은 두 번, 둘째는 불기둥이 솟는다) ──
var MD = { rock: '#5a3a2a', rk2: '#8a5a3a', rk3: '#b88a5a', rkd: '#2a1810', fire: '#ff6a2a', red: '#ff3a1c', hot: '#ffd27a', sh: '#000000', fl: ['#ff3a1c', '#ff8a2a', '#ffe27a'] };
function mdStone(g, rs, sd) {      // 울퉁불퉁한 바위: 어두운 테 · 몸 · 밝은 면 · 달아오른 아랫면
  var i, P = [], an, rr; for (i = 0; i < 11; i++) { an = i / 11 * PI * 2; rr = rs * (0.84 + 0.22 * hs(i, sd)); P.push(cos(an) * rr, sin(an) * rr); }
  g.save(); g.fillStyle = MD.rkd; g.scale(1.08, 1.08); poly(g, P); g.restore(); g.fillStyle = MD.rock; poly(g, P);
  g.fillStyle = MD.rk2; poly(g, [P[14], P[15], P[16] * 0.9, P[17] * 0.9, P[18] * 0.8, P[19] * 0.8, P[20] * 0.5, P[21] * 0.5, -rs * 0.1, -rs * 0.1, P[12] * 0.6, P[13] * 0.6]);
  g.fillStyle = MD.rk3; poly(g, [P[16] * 0.86, P[17] * 0.86, P[18] * 0.78, P[19] * 0.78, P[18] * 0.4, P[19] * 0.4, P[16] * 0.5, P[17] * 0.5]);
  g.strokeStyle = MD.rkd; g.lineWidth = 1; g.beginPath(); g.moveTo(-rs * 0.5, rs * 0.1); g.lineTo(-rs * 0.1, rs * 0.3); g.lineTo(rs * 0.1, -rs * 0.1); g.moveTo(rs * 0.2, rs * 0.5); g.lineTo(rs * 0.5, rs * 0.1); g.stroke();
}
X.kind('md_rock', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var x = p.lx * 16 + 8, y = p.ly * 16 + 8, t = f * p.dur, q = u01(t / p.land), R = p.r, tm = G.t(V, time), top = V.cam.y - 40;
  if (q >= 1) return;
  G.soft(g, x, y, R * 1.5 * (0.25 + 0.75 * q), '#000000', 0.25 + 0.45 * q, 0.5);      // 커지는 그림자
  var ry = top + (y - 10 - top) * q * q, rx = x + p.sl * (1 - q * q) * 46, rs = R * (0.55 + 0.45 * q), dx = -p.sl * 0.5, i;
  for (i = 0; i < 3; i++) G.streak(g, rx + dx * (120 - i * 26) + sin(tm * 9 + i) * 3, ry - (120 - i * 26), rx, ry - rs * 0.3, rs * (0.46 - i * 0.12), MD.fl[i], 0.8);      // 불꼬리
  G.glow(g, rx, ry, rs * 2.1, MD.fire, 0.55);
  g.save(); g.translate(rx, ry); g.rotate(tm * 1.4 + p.sd); mdStone(g, rs, p.sd); g.restore();
  G.glow(g, rx, ry + rs * 0.5, rs * 0.9, MD.hot, 0.7); if (!V.lite) G.sparks(g, rx, ry - rs, (t * 5) % 1, 3 + Math.floor(t * 5), MD.hot, { n: 6, r: rs * 1.2, up: 1.6, grav: -20, len: 6 });
} });
// 겨눈 자리의 붉은 테: 그림자가 지기 전에 범위를 보인다
X.kind('md_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.86), ch = u01(t / p.dur), R = 40;
  G.soft(g, x, y, R * 1.2, '#140404', 0.45 * a); G.glow(g, x, y, R * (0.6 + 0.4 * ch), MD.red, (0.15 + 0.3 * ch) * a);
  G.ring(g, x, y, R * G.out(t / 0.3), MD.fire, 0.7 * a, { w: 1.3, sq: 1 }); G.ring(g, x, y, R * (1 - 0.8 * ch), MD.hot, (0.3 + 0.5 * ch) * a, { w: 1 + ch, sq: 1, core: false });
  if (!V.lite) G.embers(g, x, y + 14, R * 1.5, 30, G.t(V, time) * 1.5, 3, MD.fire, 7, a * ch);
} });
// 부딪는 불: 흰 섬광, 불덩이, 퍼지는 고리 둘, 튀는 바위와 불티. big 이면 불기둥이 화면 위 끝까지 솟는다
function mdPyre(G) { if (MD.spr) return MD.spr; var cv = document.createElement('canvas'); cv.width = 96; cv.height = 512; var q = cv.getContext('2d'); q.scale(2, 2); G.pillar(q, 24, 250, 19, 240, MD.red, 0.6); G.pillar(q, 24, 250, 12, 246, MD.fire, 1); G.pillar(q, 24, 250, 13, 116, MD.hot, 0.85); return (MD.spr = cv); }
X.kind('md_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, R = p.r, k = G.out(u01(t / 0.6)), a = 1 - u01(t / 0.7), tm = G.t(V, time);
  if (p.big) { var wane = u01((t - 0.6) / (p.dur - 0.6)), H = Math.max(130, y - V.cam.y + 30) * (V.calmN ? u01(t / 0.14) : G.back(t / 0.14)) * (1 - 0.82 * wane * wane), ws = (1.9 - 0.7 * wane) * (1 + 0.06 * sin(tm * 17)), spr = mdPyre(G);
    g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.globalAlpha *= 1 - wane * wane; g.drawImage(spr, x - 24 * ws, y + 4 - H * 1.016, 48 * ws, H * 1.04); g.globalAlpha *= 0.5; g.drawImage(spr, x - 44 * ws, y + 4 - H * 0.6, 88 * ws, H * 0.62); g.restore();
    if (!V.lite) G.embers(g, x, y + 8, R * 2, 150, tm * 3, 43, MD.fire, 14, 1 - wane); }
  if (a <= 0) return;
  if (t < 0.2) G.glow(g, x, y - 4, R * (0.5 + t * 3), '#ffffff', (0.2 - t) / 0.2 * 0.7);
  G.glow(g, x, y - 6, R * (0.6 + 0.6 * k), MD.fire, a * 0.8); G.glow(g, x, y - 6, R * (0.3 + 0.4 * k), MD.hot, a);
  G.ring(g, x, y + 2, R * (0.3 + 1.2 * k), MD.fire, a * a, { w: 5 * a + 1 }); if (t > 0.07) G.ring(g, x, y + 2, R * (0.15 + 1 * G.out(u01((t - 0.07) / 0.6))), MD.hot, a * 0.8, { w: 2 });
  if (!V.lite) { G.sparks(g, x, y - 6, u01(t / 0.7), 6, MD.hot, { n: p.big ? 20 : 14, r: R * 1.5, up: 0.9, len: 9 }); G.debris(g, x, y, u01(t / 0.8), 9, MD.rk2, { n: p.big ? 12 : 9, r: R * 1.3, h: 34, s: 3.6, dark: MD.rkd }); }
} });
// 패인 자리: 검게 탄 땅, 박힌 바위 조각, 끓는 금, 잔불과 연기가 천천히 잦아든다
X.kind('md_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, R = p.r, a = Math.min(1, t * 10) * fade(f, 0.62), cool = u01((t - 0.3) / (p.dur - 1)), tm = G.t(V, time), i, n = G.n(V, 6);
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 1.35, '#0a0404', 0.85, 0.85); G.soft(g, x, y, R * 0.8, '#050202', 0.85, 0.85);
  G.crack(g, x, y - 4, R, p.sd || 4, 0.95, MD.fire); G.glow(g, x, y, R * 0.7, MD.red, 0.6 * (1 - cool) * (0.85 + 0.15 * sin(tm * 7)), 0.85);
  for (i = 0; i < 4; i++) { var an = hs(i, 21) * PI * 2, d = R * (0.2 + 0.4 * hs(i, 22)); g.save(); g.translate(x + cos(an) * d, y + sin(an) * d * 0.8); g.rotate(i * 1.7); mdStone(g, 4 + 3 * hs(i, 23), i + 5); g.restore(); }
  for (i = 0; i < n; i++) { var a2 = hs(i, 31) * PI * 2, d2 = R * (0.3 + 0.55 * hs(i, 32)), life = 1 - u01((t - p.dur * (0.3 + 0.35 * hs(i, 33))) / (p.dur * 0.25)); if (life > 0) G.fire(g, x + cos(a2) * d2, y + 2 + sin(a2) * d2 * 0.8, 5 + 3 * hs(i, 34), (10 + 8 * hs(i, 35)) * life * Math.min(1, t * 5), tm, i, 0.9 * life, MD.fl); }
  if (!V.lite) for (i = 0; i < 3; i++) { var sq = (t / p.dur * 1.25 + i * 0.22) % 1; G.soft(g, x + (hs(i, 41) - 0.5) * R + sin(tm * 0.7 + i) * 3, y - 8 - sq * 44, 8 + 13 * sq, '#3a3238', 0.34 * sin(PI * sq), 0.9); }
  g.restore();
} });
both('madara', function (big, S, B) {
  var T0 = 0.6 + B[0], T1 = big ? 0.6 + B[1] : 0;
  K.reg('madara', big, { motion: big ? '하늘의 돌을 두 번 떨어뜨리기' : '하늘의 큰 돌을 떨어뜨리기',
    cast: function (c) { open(c).dim(0.6 + B[B.length - 1] + 1).castPose(MD.fire).pose('rise', 0.4, 3).sfx('darkWave');
      c.fx('md_mark', { x: c.cx, y: c.cy, dur: (big ? T1 : T0) + 0.1 });
      c.fx('md_rock', { lx: c.cx, ly: c.cy, r: big ? 20 : 24, land: T0, sl: c.cx < c.ux ? 1 : -1, sd: 3, dur: T0 + 0.05 });
      if (big) c.fx('md_rock', { lx: c.cx, ly: c.cy, r: 30, land: T1 - 0.3, sl: c.cx < c.ux ? -1 : 1, sd: 7, d: 0.3, dur: T1 - 0.25 });
      c.wash('#1a0604', 0.08, T0); if (K.G) K.G.buzz(c, [14, 120, 14, 120, 18]); c.at(0.25, function (c2) { c2.sfx('wind'); }); },
    beat: function (c, i, L) { var fin = big && L;
      c.fx('md_boom', { x: c.cx, y: c.cy, r: fin ? 46 : big ? 34 : 42, big: fin || !big, dur: fin || !big ? 1.3 : 0.8 });
      if (i === 0) c.fx('md_pit', { x: c.cx, y: c.cy, r: big ? 30 : 36, sd: 4, dur: big ? 4.4 : 3.4 });
      c.boom(L ? 'meteorHit' : 'boom').boom('quakeHit').shake(L ? (big ? 0.5 : 0.42) : 0.3).stop(L ? 0.08 : 0.04).flash('#ffffff', L ? 0.1 : 0.06).wash(MD.fire, L ? 0.1 : 0.05, 0.7).light(c.cx, c.cy, 50, MD.fire, 0.8, 0.5);
      [0.15, 0.3, 0.45].forEach(function (t, j) { c.at(t, function (c2) { c2.shake((L ? 0.3 : 0.18) - 0.05 * j); }); }); if (K.G) K.G.buzz(c, L ? [80, 40, 150, 40, 100, 50, 70] : [60, 30, 80]);
      c.burst(c.cx, c.cy, [MD.fire, MD.hot, MD.rock], L ? 16 : 10, { spd: 100, up: 80, grav: 160, life: 0.7, size: 3 }); } });
});

// ── 사스케 (8.9.30 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 손끝에 새소리 번개를 모아 한 줄로 꿰뚫고 돌아서며 긋는다 / 각성은 먹구름을 모아 번개 짐승을 두 번 끌어내린다.
//   박자와 숫자는 그대로, 그림만 바꿨다 ──
var SS = { b: '#7ab8ff', d: '#3a6aff', core: '#ffffff', dk: '#141428', red: '#e8243a', p: '#d8ecff' };
function ssLift(V, p) { var w = p.uid != null && V.vu ? V.vu[p.uid] : null; return w ? [w.x * 16 + 8, w.y * 16 + 8] : null; }
// 손의 번개: 빛 덩이에서 잔번개가 사방으로 튀고, 몇 가닥은 땅을 때린다. 새소리처럼 잔 고리가 빠르게 퍼진다
X.kind('ss_chirp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, e = G.back(t / 0.22), a = fade(f, 0.86), sd = V.calmN ? 2 : Math.floor(time * 22), q = u01(t / p.full), r = (4 + 5 * q) * e, hx = x + p.s * 8, hy = y - 9, i, an, k, L;
  g.save(); g.globalAlpha *= a;
  G.pool(g, x, y + 4, 22 + 8 * q, SS.d, 0.5 + 0.3 * q);
  for (i = 0; i < 3; i++) { k = (t * 4.5 + i / 3) % 1; G.ring(g, hx, hy, r + 30 * k, SS.b, (1 - k) * 0.5 * e, { w: 0.9, sq: 1, core: false }); }      // 새소리의 잔 고리
  for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * PI * 2 + hs(i, sd) * 0.9; L = r * (1.8 + 2.2 * hs(i, sd + 1)) + 4; G.bolt(g, hx, hy, hx + cos(an) * L, hy + sin(an) * L, i % 3 ? SS.b : SS.p, 0.9, sd * 7 + i, { jit: 3, segs: 4, w: 0.9, fork: 1 }); }
  if (!V.lite) for (i = 0; i < 2; i++) { k = hs(i, sd + 5); if (k < 0.7) { an = hx + (hs(i, sd + 6) - 0.5) * 34; G.bolt(g, hx, hy, an, y + 8 + 4 * hs(i, sd + 7), SS.p, 0.85, sd * 3 + i, { jit: 4, segs: 5, w: 1, fork: 1 }); G.glow(g, an, y + 9, 6, SS.b, 0.8, 0.5); } }      // 땅을 때리는 가닥
  G.orb(g, hx, hy, r * (1 + 0.1 * sin(tm * 50)), SS.b, 1);
  if (!V.lite) G.sparks(g, hx, hy, (t * 2.5) % 1, 3 + Math.floor(t * 2.5), SS.core, { n: 6, r: 18, up: 0.2, len: 4, w: 0.9 });
  if (q > 0.75) G.flare(g, hx, hy, r + 26 * (q - 0.75), SS.core, (q - 0.75) * 4, tm * 2);
  g.restore();
} });
// 땅: 쓰는 이 발밑의 그늘, 꿰뚫고 간 길의 긁힌 자국(푸르게 빛나다 식는다)과 그 위를 기는 잔번개, 맞은 자리의 금
X.kind('ss_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, now = V.gclk, fo = u01((p.dur - t) / 0.8), ex = x + p.ex, ey = y + p.ey, sd = V.calmN ? 1 : Math.floor(time * 14), age, hot, i, k, q;
  g.save(); g.globalAlpha *= u01(t * 8) * fo;
  G.soft(g, x, y + 4, 26, '#05060c', 0.55, 0.6);
  if (a.n >= 1) {
    age = now - a.at[0]; hot = 1 - u01(age / 1.3);
    for (i = 0; i <= 6; i++) { k = i / 6; G.soft(g, x + (ex - x) * k, y + (ey - y) * k + 5, 7, '#05060c', 0.7, 0.55); }
    G.streak(g, x, y + 5, ex, ey + 5, 1.6 + 1.6 * hot, SS.d, 0.25 + 0.75 * hot);
    if (!V.lite && hot > 0) for (i = 0; i < 3; i++) { k = hs(i, sd); q = Math.min(1, k + 0.22); G.bolt(g, x + (ex - x) * k, y + (ey - y) * k + 5, x + (ex - x) * q + (hs(i, sd + 2) - 0.5) * 14, y + (ey - y) * q + 5 + (hs(i, sd + 3) - 0.5) * 8, SS.p, hot * 0.8, sd * 5 + i, { jit: 3, segs: 4, w: 0.7, fork: 0 }); }
    G.soft(g, ex, ey + 4, 15, '#05060c', 0.75, 0.6);
  }
  if (a.n >= 2) { age = now - a.at[1]; hot = 1 - u01(age / 1.5); G.crack(g, ex, ey, 24, 5, 0.8); if (hot > 0) { g.globalAlpha *= hot; G.crack(g, ex, ey, 24, 5, 0.9, SS.d); G.glow(g, ex, ey + 4, 18, SS.b, 0.5, 0.6); } }
  g.restore();
} });
// 꿰뚫음: 한 줄의 흰 빛이 적을 지나 뒤까지 뻗는다. 곁을 달리는 가는 줄, 줄을 감는 번개, 맞는 자리의 터짐. 가늘어지며 사라진다
X.kind('ss_pierce', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, q = G.out(t / 0.08), al = t < 0.16 ? 1 : 1 - u01((t - 0.16) / (p.dur - 0.16)), x0 = x, y0 = y - 8, x1 = x0 + p.qx, y1 = y0 + p.qy, L = Math.sqrt(p.qx * p.qx + p.qy * p.qy) || 1, ca = p.qx / L, sa = p.qy / L, fx = x1 + ca * 46, fy = y1 + sa * 46, hx = x0 + (fx - x0) * q, hy = y0 + (fy - y0) * q, sd = V.calmN ? 4 : Math.floor(time * 24), i, o, e;
  g.save(); g.globalAlpha *= al;
  G.streak(g, x0, y0, hx, hy, 5.5 * (0.35 + 0.65 * al), SS.b, 1); G.streak(g, hx, hy, x0 + ca * 6, y0 + sa * 6, 2.2 * al, SS.p, 0.8);
  for (i = 0; i < 4; i++) { o = (i < 2 ? -1 : 1) * (5 + 4 * (i % 2)); G.streak(g, x0 - sa * o + ca * 10 * (i % 2), y0 + ca * o + sa * 10 * (i % 2), hx - sa * o - ca * 14 * (i % 2), hy + ca * o - sa * 14 * (i % 2), 0.8, SS.core, 0.6); }
  if (!V.lite) for (i = 0; i < 2; i++) G.bolt(g, x0, y0, hx, hy, SS.p, 0.8, sd * 3 + i, { jit: 7, segs: 7, w: 1, fork: 2 });
  g.restore();
  if (t < 0.4) { e = t / 0.4; G.hit(g, x1, y1, 24, e, SS.b, 7); if (!V.lite) { G.sparks(g, x1, y1, e, 11, SS.core, { n: 12, r: 40, up: 0.3, len: 7 }); G.sparks(g, fx, fy, e, 17, SS.b, { n: 6, r: 20, up: 0.4, len: 5 }); } }
  if (t < 0.12) G.glow(g, x1, y1, 40, '#ffffff', 1 - t / 0.12);
} });
// 꿰인 자리에 남아 지직거리는 번개 (다음 박자까지 적을 따라간다)
X.kind('ss_arc', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.track.cancel) return;
  var q = follow(V, p), x = q[0], y = q[1] - 8, sd = V.calmN ? 6 : Math.floor(time * 20), a = fade(f, 0.8), i, an, r;
  G.glow(g, x, y, 13 + 3 * sin(time * 30), SS.b, 0.45 * a);
  for (i = 0; i < (V.lite ? 2 : 4); i++) { an = hs(i, sd) * PI * 2; r = 8 + 7 * hs(i, sd + 1); G.bolt(g, x + cos(an) * 3, y + sin(an) * 3, x + cos(an + 0.9) * r, y + sin(an + 0.9) * r, i % 2 ? SS.b : SS.p, 0.85 * a, sd * 9 + i, { jit: 3, segs: 4, w: 0.8, fork: 1 }); }
} });
// 돌아서며 긋는 칼: 큰 초승달 하나와 화면을 가로지르는 가는 흰 줄, 적에게서 사방으로 터져 나가는 번개, 떠오르는 푸른 빛가루
X.kind('ss_cut', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.track.cancel) return;
  var q = follow(V, p), x = q[0], y = q[1] - 8, t = f * p.dur, tm = V.calmN ? 0 : time, ca = cos(p.a), sa = sin(p.a), sd = V.calmN ? 8 : Math.floor(time * 22), i, an, r, e, k;
  if (t < 0.5) G.slash(g, x, y, p.a + PI / 2, 28, t / 0.5, SS.b, { arc: 2.6, w: 0.34, dir: p.s, stay: 0.5 });
  if (t < 0.34) { k = G.out(t / 0.07); e = 1 - t / 0.34; G.streak(g, x, y, x + ca * 260 * k, y + sa * 260 * k, 2.4 * e + 0.4, SS.p, e); G.streak(g, x, y, x - ca * 260 * k, y - sa * 260 * k, 2.4 * e + 0.4, SS.p, e); }      // 화면을 가르는 한 줄
  if (t < 0.1) G.glow(g, x, y, 46, '#ffffff', 1 - t / 0.1);
  if (t < 0.45) {
    e = t / 0.45; G.ring(g, x, y + 6, 8 + 44 * G.out(e), SS.b, (1 - e) * (1 - e), { w: 3.4 * (1 - e) + 0.8, sq: 1 });
    for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * PI * 2 + hs(i, sd) * 0.5; r = (26 + 34 * hs(i, 3)) * G.out(e * 1.6); G.bolt(g, x, y, x + cos(an) * r, y + sin(an) * r * 0.8, i % 2 ? SS.b : SS.p, (1 - e) * 0.95, sd * 5 + i, { jit: 5, segs: 6, w: 1.1, fork: 2 }); }
    if (!V.lite) { G.sparks(g, x, y, e, 23, SS.core, { n: 14, r: 46, up: 0.4, len: 7 }); G.debris(g, x, y + 6, e, 29, '#3a4058', { n: 6, r: 30, h: 16, s: 2.2 }); }
  }
  if (t > 0.2 && !V.lite) G.embers(g, x, y + 12, 44, 46, tm * 1.3, 31, SS.b, 9, u01((t - 0.2) * 5) * u01((p.dur - t) / 0.7));
} });
// 먹구름 (화면 위 끝에 붙는다): 양옆에서 몰려와 덮고, 속에서 번개가 번쩍인다. 끝나면 천천히 갈라져 걷힌다
X.kind('ss_sky', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.k || 2, x0 = V.cam.x, y0 = V.cam.y, w = V.W / k, come = G.io(u01(t / 0.75)), go = G.io(u01((t - (p.dur - 1.5)) / 1.5)), al = u01(t / 0.3) * (1 - go), sd = V.calmN ? 3 : Math.floor(time * 12), n = V.lite ? 9 : 16, i, cx, cy, s, side, gr, lit = a.fl != null ? 1 - u01((V.gclk - a.fl) / 0.35) : 0;
  g.save(); g.globalAlpha *= al;
  gr = g.createLinearGradient(0, y0, 0, y0 + 110); gr.addColorStop(0, '#080a18e6'); gr.addColorStop(0.5, '#0c1024a0'); gr.addColorStop(1, '#0c102400'); g.fillStyle = gr; g.fillRect(x0 - 4, y0 - 4, w + 8, 114);
  for (i = 0; i < n; i++) {
    side = i % 2 ? 1 : -1; s = 20 + 14 * hs(i, 2); cx = x0 + w * (0.5 + (hs(i, 1) - 0.5) * 1.1) + side * (1 - come) * w * 0.7 + side * go * w * 0.5 + sin(tm * 0.6 + i) * 3; cy = y0 + 14 + 44 * hs(i, 3) * hs(i, 3);
    G.soft(g, cx + 2, cy + 5, s * 1.15, '#04050c', 0.8, 0.7); G.soft(g, cx, cy, s, '#1c2238', 0.85, 0.7); G.soft(g, cx - s * 0.2, cy - s * 0.22, s * 0.55, '#46527a', 0.55, 0.7);
    if (hs(i, sd) < 0.16 + 0.5 * lit) G.glow(g, cx, cy + 3, s * 1.3, SS.b, 0.28 + 0.45 * lit, 0.7);      // 구름 속의 번쩍임
  }
  if (!V.lite && come > 0.6) for (i = 0; i < 2; i++) if (hs(i, sd + 9) < 0.35) { cx = x0 + w * hs(i, sd + 4); G.bolt(g, cx, y0 + 26, cx + (hs(i, sd + 5) - 0.5) * 50, y0 + 56 + 20 * hs(i, sd + 6), SS.p, 0.7, sd * 3 + i, { jit: 6, segs: 5, w: 0.9, fork: 2 }); }
  g.restore();
} });
// 하늘로 쏘아 올리는 번개 한 줄
X.kind('ss_up', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var sd = V.calmN ? 2 : Math.floor(time * 24), hx = x + p.s * 6, hy = y - 14, q = G.out(f / 0.3), top = V.cam.y - 10, a = fade(f, 0.5);
  G.bolt(g, hx, hy, hx + p.s * 10, hy + (top - hy) * q, SS.b, a, sd, { jit: 5, segs: 9, w: 1.8, fork: 2 }); G.flare(g, hx, hy, 12 * a + 3, SS.core, a, time * 3); G.pool(g, x, y + 4, 24, SS.d, 0.6 * a);
} });
// 겨눈 자리: 조여 오는 고리와 떠는 잔번개. 맞은 뒤에는 그을린 자리에 푸른 금이 빛나다 식는다
X.kind('ss_mark', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var q = follow(V, p), x = q[0], y = q[1] + 2, t = f * p.dur, now = V.gclk, fo = u01((p.dur - t) / 0.9), sd = V.calmN ? 1 : Math.floor(time * 16), i, an, hot, k;
  g.save(); g.globalAlpha *= u01(t * 6) * fo;
  G.soft(g, x, y, 30 + (a.n ? 12 : 0), '#04050c', a.n ? 0.8 : 0.5, 0.7);
  if (a.n < 2) { k = a.n ? 0.4 : 1 - G.io(u01(t / p.z)); G.ring(g, x, y, 12 + 30 * k, SS.b, 0.7, { w: 1.3, sq: 0.7 }); G.ring(g, x, y, 8 + 14 * ((t * 2.4) % 1), SS.p, 0.5 * (1 - ((t * 2.4) % 1)), { w: 0.9, sq: 0.7, core: false });
    if (!V.lite) for (i = 0; i < 3; i++) { an = hs(i, sd) * PI * 2; G.bolt(g, x + cos(an) * 6, y + sin(an) * 4, x + cos(an + 0.8) * 20, y + sin(an + 0.8) * 13, SS.p, 0.6, sd * 3 + i, { jit: 2.5, segs: 4, w: 0.7, fork: 0 }); } }
  for (i = 0; i < Math.min(2, a.n); i++) { hot = 1 - u01((now - a.at[i]) / 1.6); G.crack(g, x, y - 4, 24 + 14 * i, 5 + i * 4, 0.8); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y - 4, 24 + 14 * i, 5 + i * 4, 0.9, SS.d); g.restore(); } }
  if (a.n && !V.lite) { hot = 1 - u01((now - a.at[a.n - 1]) / 1.6); G.embers(g, x, y + 8, 56, 40, V.calmN ? 0 : time * 1.2, 13, SS.b, 8, hot); }
  g.restore();
} });
// 번개 짐승: 구름에서 몸을 틀며 내려와 머리부터 꽂힌다. 굵은 몸통 세 겹과 갈기처럼 튀는 곁가지, 뿔 달린 머리. 꽂히면 빛기둥과 땅을 기는 번개
function ssHead(g, s, al) {      // 아래를 본다: 뿔 둘, 갈기, 벌린 턱. 글자나 무늬는 없다
  g.save(); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = SS.d; poly(g, [0, 20, -4.6, 11, -8.4, 3, -7.4, -4, -15, -24, -4.4, -11, 0, -16, 4.4, -11, 15, -24, 7.4, -4, 8.4, 3, 4.6, 11]);      // 길쭉한 주둥이와 뒤로 젖힌 긴 뿔
  g.fillStyle = SS.b; poly(g, [0, 17, -3.4, 10, -6.4, 2.6, -5.6, -3.4, -11.6, -19, -3.6, -8.6, 0, -12.6, 3.6, -8.6, 11.6, -19, 5.6, -3.4, 6.4, 2.6, 3.4, 10]);
  g.fillStyle = SS.p; poly(g, [0, 14, -2.2, 8, -3.6, 1, -2, -6, 0, -9, 2, -6, 3.6, 1, 2.2, 8]);
  g.fillStyle = SS.core; poly(g, [0, 11, -1.2, 6, -1.6, 0, 0, -5, 1.6, 0, 1.2, 6]);
  g.fillStyle = SS.dk; poly(g, [-5.6, -2.4, -1.8, 1, -4.4, 1.6]); poly(g, [5.6, -2.4, 1.8, 1, 4.4, 1.6]);      // 치켜뜬 눈
  g.fillStyle = SS.core; poly(g, [-1.6, 12.4, -0.6, 15.4, -0.2, 12.4]); poly(g, [1.6, 12.4, 0.6, 15.4, 0.2, 12.4]);      // 송곳니
  g.restore();
}
X.kind('ss_kirin', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.track.cancel) return;
  var q = follow(V, p), x = q[0], y = q[1], t = f * p.dur, tm = V.calmN ? 0 : time, sd = V.calmN ? 3 : Math.floor(time * 20), top = V.cam.y + 30, H = y - 8 - top, dive = Math.pow(u01(t / p.hit), 2.2), hit = t >= p.hit, h = hit ? t - p.hit : 0, al = hit ? 1 - u01((h - 0.16) / 0.3) : 1, n = 16, P = [], i, k, px, py, amp, A, pass, e, an, r, big = p.n ? 1.3 : 1;
  for (i = 0; i <= n; i++) { k = i / n * dive; amp = (22 + 10 * p.n) * sin(PI * Math.min(1, k * 1.15)) * (1 - k * 0.55); px = x + p.s * 46 * (1 - k) * (1 - k) + sin(k * 7.5 + p.n * 2 + (hit ? 0 : tm * 6)) * amp + (i && i < n ? (hs(i, sd) - 0.5) * 11 : 0); py = top + H * k; P.push([px, py]); }
  if (al > 0) {
    g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineJoin = 'round'; g.lineCap = 'round';
    for (pass = 0; pass < 3; pass++) { g.strokeStyle = pass === 2 ? '#ffffff' : pass ? SS.b : SS.d; g.globalAlpha = A * al * (pass ? 1 : 0.3);      // 꼬리는 가늘고 머리 쪽이 굵다
      for (i = 1; i <= n; i++) { g.lineWidth = (pass === 0 ? 15 : pass === 1 ? 6 : 2.4) * big * (0.3 + 0.7 * i / n) * (hit ? 0.55 + 0.45 * al : 1); g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.stroke(); } }
    g.restore();
    if (!V.lite) for (i = 2; i < n; i += 3) { an = (i % 2 ? 0.5 : PI - 0.5) + (hs(i, sd) - 0.5); r = 12 + 14 * hs(i, sd + 1); G.bolt(g, P[i][0], P[i][1], P[i][0] + cos(an) * r, P[i][1] + sin(an) * r, SS.p, 0.8 * al, sd * 7 + i, { jit: 3, segs: 4, w: 0.9, fork: 1 }); }      // 갈기
    px = P[n][0]; py = P[n][1]; G.glow(g, px, py - 6, 26 * big, SS.b, 0.8 * al); G.glow(g, px, py - 6, 12 * big, '#ffffff', 0.8 * al);
    if (!hit || h < 0.2) { g.save(); g.translate(px, py - 12); g.rotate(-Math.atan2(x - px + (P[n][0] - P[n - 1][0]) * 2, Math.max(8, y - py) + 12)); ssHead(g, 0.9 * big * (hit ? 1 + h * 2.4 : 1), hit ? 1 - h / 0.2 : 1); g.restore(); G.glow(g, px, py - 10, 9 * big, SS.p, 0.5 * al); }
  }
  if (!hit) return;
  e = u01(h / 0.5);
  if (h < 0.12) G.glow(g, x, y - 8, 60 * big, '#ffffff', 1 - h / 0.12);
  if (h < 0.55) G.pillar(g, x, y + 4, (8 + 10 * p.n) * (1 - e * 0.7), Math.max(100, y - V.cam.y + 20) * G.back(h / 0.1), SS.b, (1 - e) * 0.9);
  G.hit(g, x, y - 6, 26 * big, e, SS.b, 5 + p.n); G.ring(g, x, y + 4, 10 + (50 + 34 * p.n) * G.out(e), SS.b, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.7 });
  if (h < 0.45) for (i = 0; i < (V.lite ? 4 : 6 + 4 * p.n); i++) { an = i / (6 + 4 * p.n) * PI * 2 + hs(i, 4) * 0.5; r = (30 + 44 * hs(i, 6) * big) * G.out(h / 0.16); G.bolt(g, x, y + 4, x + cos(an) * r, y + 4 + sin(an) * r * 0.62, i % 2 ? SS.b : SS.p, 1 - h / 0.45, sd * 5 + i, { jit: 5, segs: 6, w: 1.1, fork: 2 }); }      // 땅을 기는 번개
  if (!V.lite && e < 1) { G.sparks(g, x, y - 4, e, 41 + p.n, SS.core, { n: 12 + 6 * p.n, r: 50 * big, up: 0.8, len: 8 }); G.debris(g, x, y + 4, u01(h / 0.8), 47 + p.n, '#3a4058', { n: 6 + 3 * p.n, r: 40 * big, h: 24, s: 2.6 }); }
} });
// 붉은 눈: 머리께의 붉은 빛 둘과 발밑으로 번지는 붉은 고리
X.kind('ss_eye', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, q = ssLift(V, p); if (!G || !q || p.track.cancel) return;
  var a = G.env(f, 0.08, 0.5), x = q[0], y = q[1] - 12, e = u01(f * p.dur / 0.6);
  G.glow(g, x, y + 4, 18, SS.red, 0.35 * a); G.flare(g, x - 2.6, y, 5 + 6 * (1 - e), SS.red, a, 0); G.flare(g, x + 2.6, y, 5 + 6 * (1 - e), SS.red, a, 0);
  if (e < 1) G.ring(g, x, y + 18, 6 + 30 * G.out(e), SS.red, (1 - e) * 0.8, { w: 1.6 });
} });
both('sasuke', function (big, S, B) {
  var Z = B[B.length - 1];
  K.reg('sasuke', big, { motion: big ? '하늘의 번개 짐승을 끌어내리기' : '손에 번개를 모아 꿰뚫기',
    cast: function (c) {
      var t = tgt(c), s = t.x < c.ux ? -1 : 1, a = c.ss = { n: 0, at: [], s: s }, id = c.u ? c.u.id : null;
      open(c).dim(Z + (big ? 1.2 : 0.8)).castPose(SS.b).sfx('zap'); c.shake(0.08); K.G.buzz(c, [8, 30, 8, 30, 8, 30, 8, 30, 8]);
      if (!big) {
        c.fx('ss_ground', { x: c.ux, y: c.uy, track: a, ex: (t.x - c.ux) * 16, ey: (t.y - c.uy) * 16, dur: Z + 2.0 });
        c.fx('ss_chirp', { x: c.ux, y: c.uy, track: a, s: s, full: B[0], dur: B[0] + 0.06 }); c.pose('sink', B[0], 4);
        return;
      }
      c.wash('#101838', 0.1, Z + 0.8).sfx('thunderBig');
      c.fx('ss_mark', { tid: t.id, lx: t.x, ly: t.y, x: t.x, y: t.y, track: a, z: B[0], dur: Z + 2.2 });
      c.fx('ss_sky', { x: c.ux, y: c.uy, track: a, dur: Z + 2.4 });
      c.fx('ss_chirp', { x: c.ux, y: c.uy, track: a, s: s, full: 0.3, dur: 0.34 });
      c.at(0.14, function (c2) { if (a.cancel) return; c2.fx('ss_up', { x: c.ux, y: c.uy, track: a, s: s, dur: 0.5 }); c2.sfx('zap').pose('hop', 0.3, 3); a.fl = c2.V.gclk; });
      c.at(B[0] - 0.13, function (c2) { if (a.cancel) return; c2.fx('ss_kirin', { tid: t.id, lx: t.x, ly: t.y, x: t.x, y: t.y, track: a, n: 0, s: -s, hit: 0.13, dur: 0.75 }); a.fl = c2.V.gclk; });
      c.at(Z - 0.16, function (c2) { if (a.cancel) return; c2.fx('ss_kirin', { tid: t.id, lx: t.x, ly: t.y, x: t.x, y: t.y, track: a, n: 1, s: s, hit: 0.16, dur: 0.9 }); a.fl = c2.V.gclk; });
    },
    cancel: function (c) { if (c.ss) c.ss.cancel = true; },
    beat: function (c, i, L) {
      var t = tgt(c), a = c.ss || (c.ss = { n: 0, at: [], s: 1 }), s = a.s, id = c.u ? c.u.id : null;
      a.n = i + 1; a.at[i] = c.V.gclk;
      if (big) {
        c.boom('thunderBig').shake(L ? 0.45 : 0.34).stop(L ? 0.09 : 0.06).flash(SS.p, L ? 0.1 : 0.06).light(t.x, t.y, 44, SS.b, 0.8, 0.5);
        c.burst(t.x, t.y - 0.4, [SS.b, SS.core], L ? 12 : 7, { spd: 90, up: 40, life: 0.45, size: 2 }); K.G.buzz(c, L ? [90, 30, 160, 40, 110] : [60, 30, 90]);
        if (!L) { c.fx('ss_arc', { tid: t.id, lx: t.x, ly: t.y, x: t.x, y: t.y, track: a, dur: Z - B[0] - 0.14 }); return; }
        c.fx('ss_eye', { uid: id, x: c.ux, y: c.uy, track: a, dur: 1.6 }); c.light(c.ux, c.uy, 26, SS.red, 0.5, 1);
        [0.14, 0.3].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.24 - 0.08 * j); }); }); c.at(0.25, function (c2) { c2.boom('quakeHit'); });
        return;
      }
      if (i === 0) {
        c.fx('ss_pierce', { x: c.ux, y: c.uy, track: a, qx: (t.x - c.ux) * 16, qy: (t.y - c.uy) * 16, dur: 0.5 }); c.lunge().ghost(-c.dx * 0.7, -c.dy * 0.7, SS.b, 0.3, 0.5);
        c.fx('ss_arc', { tid: t.id, lx: t.x, ly: t.y, x: t.x, y: t.y, track: a, dur: Z - B[0] });
        c.boom('zap').sfx('thunder').shake(0.34).stop(0.07).flash(SS.p, 0.05).light(t.x, t.y, 36, SS.b, 0.7, 0.4); K.G.buzz(c, [50, 20, 70]);
      } else {
        c.fx('ss_cut', { tid: t.id, lx: t.x, ly: t.y, x: t.x, y: t.y, track: a, a: Math.atan2(c.dy, c.dx) + s * 0.9, s: -s, dur: 1.5 }); c.pose('spin', 0.25, 3);
        c.sfx('slash').boom('thunderBig').shake(0.32).stop(0.07).flash(SS.core, 0.08).light(t.x, t.y, 40, SS.b, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      }
      c.burst(t.x, t.y - 0.4, [SS.b, SS.core], L ? 12 : 6, { spd: 90, up: 30, life: 0.4, size: 2 });
    } });
});

// ── 카카시 (넷째 바퀴에서 다시 그림): 폭풍빛으로 어두워진 땅에서 그림자 사냥개 여덟이 솟아 사방에서 한 적에게 달려든다. 번개를 쥔 손이 땅을 긁으며 달려가 꿰뚫고, 번개가 나뭇가지처럼 땅을 타고 화면 가득 번진다. 그 무늬는 그을린 채 남아 파르르 튄다. 각성은 보랏빛 번개가 개들 사이를 이어 그물로 조인다 ──
var KK = { b: '#8ab8ff', d: '#3a6aff', core: '#ffffff', vio: '#b98aff', vd: '#6a2ad8', earth: '#8a6a4a', ed: '#3a2a1c' };
function kkC(big) { return big ? [KK.vio, KK.vd] : [KK.b, KK.d]; }
function kkHound(k, big) { return F6.bake('kk_hound' + k + (big ? 'v' : ''), 76, 46, 40, 30, function (q) {      // 달려드는 사냥개 (오른쪽을 본다): 길게 뻗은 몸, 세운 귀, 드러난 이, 번개빛 테와 눈
  var C = kkC(big); function body() { q.beginPath(); q.moveTo(-20, -6); q.bezierCurveTo(-10, -13, 2, -13, 10, -13); q.lineTo(15, -23); q.lineTo(19, -16); q.lineTo(25, -21); q.lineTo(25, -13); q.bezierCurveTo(30, -11, 34, -9, 35.6, -6.6); q.lineTo(33, -4.4); q.lineTo(26, -4.6); q.lineTo(33, -2); q.lineTo(30, 0.4); q.bezierCurveTo(24, 1, 19, 0, 16, 1); if (k) { q.lineTo(28, 7); q.lineTo(26, 10.4); q.lineTo(12, 6); q.bezierCurveTo(4, 3, -4, 1, -10, 2); q.lineTo(-24, 11); q.lineTo(-30, 10); q.lineTo(-21, 0); } else { q.lineTo(17, 11); q.lineTo(12, 12); q.lineTo(9, 3); q.bezierCurveTo(2, 2, -4, 1, -9, 2); q.lineTo(-6, 12); q.lineTo(-11.6, 12); q.lineTo(-18, 2); } q.bezierCurveTo(-26, -4, -30, -12, -36, -17); q.bezierCurveTo(-28, -16, -24, -10, -20, -6); q.closePath(); }
  q.shadowColor = C[0]; q.shadowBlur = 16; q.fillStyle = '#0a0c18'; body(); q.fill(); q.shadowBlur = 0; q.fillStyle = F6.lg(q, 0, -20, 0, 12, [0, big ? '#8a6ac8' : '#6a8ac8', 0.3, big ? '#3a2a68' : '#2a3a68', 0.7, '#10142a', 1, '#06070f']); body(); q.fill(); q.strokeStyle = C[0]; q.lineWidth = 1; q.stroke(); q.save(); body(); q.clip(); q.strokeStyle = '#e8f4ffb0'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(-34, -16); q.bezierCurveTo(-22, -4, -10, -11.6, 10, -11.6); q.stroke(); q.restore();
  q.fillStyle = C[1]; q.fillRect(11, -12.6, 3.4, 12); q.fillStyle = '#ffffff'; q.beginPath(); q.moveTo(27, -5); q.lineTo(28.4, -2.4); q.lineTo(29.6, -5); q.lineTo(31, -2.8); q.lineTo(32, -4.8); q.fill(); q.globalCompositeOperation = 'lighter'; q.fillStyle = F6.rg(q, 24.6, -11, 0, 6, [0, '#ffffff', 0.3, C[0], 1, C[1] + '00']); q.fillRect(17, -18, 15, 14);
}, 3); }
function kkTree(big) { return F6.bake('kk_tree' + (big ? 'v' : ''), 330, 240, 165, 120, function (q) {      // 땅에 번진 번개 무늬: 가지가 갈라질수록 가늘어진다 (그을음 · 빛 번짐 · 몸 · 흰 심)
  var C = kkC(big), L = [], i; function br(x, y, an, len, w, d, sd) { var n = 4, j, P = [[x, y]]; for (j = 1; j <= n; j++) { an += (hs(sd + j, 3) - 0.5) * 0.95; x += cos(an) * len / n; y += sin(an) * len / n * 0.7; P.push([x, y]); if (d < 4 && hs(sd + j, 7) < 0.78) br(x, y, an + (hs(sd + j, 9) < 0.5 ? -1 : 1) * (0.45 + 0.6 * hs(sd + j, 11)), len * (0.5 + 0.2 * hs(sd, 13)), w * 0.6, d + 1, sd * 2.3 + j * 17); } L.push({ p: P, w: w }); }
  for (i = 0; i < 8; i++) br(0, 0, i * PI / 4 + 0.5 * hs(i, 2), 118 + 36 * hs(i, 4), 2, 0, i * 31 + 5);
  [['#05060c', 4, 0.7, 0], [C[1], 3, 0.4, 1], [C[0], 1.1, 0.75, 1], ['#ffffff', 0.36, 0.8, 1]].forEach(function (s) { q.globalCompositeOperation = s[3] ? 'lighter' : 'source-over'; q.strokeStyle = s[0]; q.globalAlpha = s[2]; L.forEach(function (b) { q.lineWidth = Math.max(0.4, b.w * s[1]); q.beginPath(); b.p.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.stroke(); }); });
}, 2); }
X.kind('kk_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 어두워진 땅, 긁고 지나간 골, 땅에 번진 번개 무늬
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), C = kkC(p.big), T = F6.pos(V, p, p.tid) || [p.qx * 16 + 8, p.qy * 16 + 6], on = G.io(t / 0.2) * (1 - G.io((t - p.go - 0.9) / 1.2)), q = t - p.go - 0.12, sd = V.calmN ? 2 : Math.floor(time * 11), i, e, al = 1 - G.io((q - 2.2) / (p.dur - p.go - 2.3)), hot = 1 - G.io((q - 0.3) / 2); if (!p.T || q < 0) p.T = [T[0], T[1]]; T = p.T;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.66; g.fillStyle = p.big ? '#150a2e' : '#081430'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); }
  if (q > -0.12) { e = u01((q + 0.12) / 0.12); var dx = T[0] - x, dy = T[1] - y - 6, n = 12, k; for (k = 0; k < 3; k++) { g.save(); g.lineJoin = 'round'; if (k) g.globalCompositeOperation = 'lighter'; g.strokeStyle = ['#07080e', C[0], '#ffffff'][k]; g.lineWidth = [7, 3, 1][k]; g.globalAlpha *= al * (k ? 0.35 + 0.65 * hot : 0.85); g.beginPath(); g.moveTo(x, y + 6); for (i = 1; i <= n * e; i++) g.lineTo(x + dx * i / n + (i < n ? (hs(i, 4) - 0.5) * 9 : 0), y + 6 + dy * i / n + (i < n ? (hs(i, 6) - 0.5) * 7 : 0)); g.stroke(); g.restore(); } }      // 손이 긁고 간 골
  if (q > 0) { e = G.out(q / 0.22); G.soft(g, T[0], T[1], 60, '#04050c', 0.9 * al, 0.62); G.glow(g, T[0], T[1], 120, C[1], al * (0.2 + 0.6 * hot), 0.66); g.save(); if (e < 1) { g.beginPath(); g.ellipse(T[0], T[1], 168 * e, 122 * e, 0, 0, PI * 2); g.clip(); } F6.put(g, kkTree(p.big), T[0], T[1], 0, p.big ? 1.08 : 0.94, null, al * (0.5 + 0.5 * hot)); if (q < 0.3) F6.put(g, kkTree(p.big), T[0], T[1], 0, p.big ? 1.08 : 0.94, null, (1 - q / 0.3) * 0.5, true); g.restore();
    if (!V.lite) for (i = 0; i < 4; i++) { var an = hs(i, sd) * PI * 2, r = 24 + 80 * hs(i, sd + 5); if (hs(i, sd + 2) > 0.45) G.bolt(g, T[0] + cos(an) * r, T[1] + sin(an) * r * 0.66, T[0] + cos(an + 0.3) * (r + 26), T[1] + sin(an + 0.3) * (r + 26) * 0.66 - 7, C[0], al * 0.9, sd + i, { jit: 4, w: 1, segs: 5, fork: 1 }); } }
} });
X.kind('kk_rise', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 개(소환수)가 솟는 흙
  var G = K.G; if (!G) return; var w = V.vu && V.vu[p.uid]; if (w && !w.gone && f < 0.25) w.alpha = 0.02; y += 6; G.soft(g, x, y, 12, '#0a0c16', 0.7 * fade(f, 0.5), 0.55); G.ring(g, x, y, 4 + 14 * G.out(f), KK.b, (1 - f) * 0.8, { w: 1.4 }); G.debris(g, x, y, f, (p.sd || 1) + 3, KK.earth, { n: 6, r: 15, h: 20, s: 2.6, dark: KK.ed }); if (!V.lite) G.puff(g, x, y - 2, f, (p.sd || 1) + 7, '#c8b8a0', 0.55, { n: 5, r: 12, s: 6, rise: 9 });
} });
X.kind('kk_bolt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, C = kkC(p.big), v = F6.view(V), T = F6.pos(V, p, p.tid) || [p.qx * 16 + 8, p.qy * 16 + 6], q = t - p.go, sd = V.calmN ? 2 : Math.floor(time * 26), i, k, e, z, n = V.lite ? 5 : 8, D = [], a, an; if (q > 0.1 && !p.T) p.T = [T[0], T[1]]; if (p.T) T = p.T; var ty = T[1] - 8;
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + 0.3; z = u01((t - 0.02 - (i % 4) * 0.03) / (p.go + 0.02)); e = z * z * (3 - 2 * z); var R = 104 - 78 * e, hop = sin(PI * z) * 20, px = T[0] + cos(an) * R, py = T[1] - 3 + sin(an) * R * 0.62 - hop; D.push([px, py]); a = Math.min(1, z * 6) * (1 - u01((q - 0.55) / 0.35)); if (a <= 0) continue; if (z < 0.22) G.debris(g, T[0] + cos(an) * 104, T[1] + sin(an) * 65, z / 0.22, i + 3, KK.earth, { n: 5, r: 15, h: 18, s: 2.6, dark: KK.ed }); G.soft(g, px, py + hop + 7, 15, '#000000', 0.4 * a, 0.35); if (z < 1) G.streak(g, px + cos(an) * 34, py + sin(an) * 21 + 4, px, py, 1.3, C[1], 0.6 * a); g.save(); g.translate(px, py + (z >= 1 && !V.calmN ? sin(time * 46 + i) * 1 : 0)); g.scale(cos(an) > 0 ? -1 : 1, 1); g.rotate(sin(an) * (cos(an) > 0 ? -1 : 1) * -0.5); F6.put(g, kkHound(z < 1 ? 1 : 0, p.big), 0, 0, 0, 0.64, 0.64, a); g.restore(); }      // 사방에서 달려드는 개들
  if (p.big && q > -0.08 && q < 0.6) { a = 1 - u01((q - 0.25) / 0.35); for (i = 0; i < n; i++) { G.bolt(g, D[i][0], D[i][1], D[(i + 3) % n][0], D[(i + 3) % n][1], C[0], a * 0.9, sd + i, { jit: 6, w: 1.5, segs: 6, fork: 1 }); G.bolt(g, D[i][0], D[i][1], D[(i + 1) % n][0], D[(i + 1) % n][1], '#ffffff', a * 0.7, sd + i + 20, { jit: 4, w: 1, segs: 5, fork: 0 }); } }      // 개들 사이를 잇는 번개 그물
  if (q < 0) { z = u01(t / p.go); G.glow(g, x, y - 2, 30 * z, C[1], 0.8); G.orb(g, x + 6, y, 5 * z, C[0], 1); for (i = 0; i < 6; i++) { an = hs(i, sd) * PI * 2; G.bolt(g, x + 6, y, x + 6 + cos(an) * 26 * z, y + sin(an) * 20 * z, i % 2 ? '#ffffff' : C[0], z, sd + i, { jit: 4, w: 1.1, segs: 4, fork: 1 }); } return; }      // 손끝에 모이는 번개
  z = u01(q / 0.11); e = z * z; var dx = T[0] - x, dy = ty - y, L = Math.hypot(dx, dy) || 1, c0 = dx / L, s0 = dy / L, end = L + 60; a = 1 - u01((q - 0.3) / 0.3);
  if (a > 0) { G.streak(g, x - c0 * 10, y - s0 * 10, x + c0 * end * e, y + s0 * end * e, 6 * a + 1, C[0], a); G.streak(g, x, y, x + c0 * end * e, y + s0 * end * e, 2.2 * a, '#ffffff', a); for (i = 0; i < 2; i++) G.bolt(g, x, y, x + c0 * end * e, y + s0 * end * e, i ? C[0] : '#ffffff', a, sd + i * 7, { jit: 15, w: 1.9, segs: 10, fork: 4 }); if (z < 1) G.orb(g, x + c0 * L * e, y + s0 * L * e, 9, C[0], 1); }
  q -= 0.1; if (q > 0 && q < 0.8) { k = q / 0.8; a = 1 - k; if (q < 0.1) G.glow(g, T[0], ty, 60, '#ffffff', (1 - q / 0.1) * 0.8); G.glow(g, T[0], ty, 90, C[1], a * 0.6); n = V.lite ? 5 : 8; for (i = 0; i < n; i++) { an = i / n * PI * 2 + hs(i, sd) * 0.5; var r = (60 + 56 * hs(i, sd + 3)) * G.out(k * 3); G.bolt(g, T[0], ty, T[0] + cos(an) * r, ty + sin(an) * r * 0.72, i % 3 ? C[0] : '#ffffff', a, sd + i, { jit: 10, w: 1.4 * a + 0.3, segs: 7, fork: 2 }); } for (i = 0; i < (p.big ? 5 : 3); i++) { var ox = (i - (p.big ? 2 : 1)) * 34 * G.out(k * 2); G.bolt(g, T[0] + ox, T[1] + Math.abs(ox) * 0.12, T[0] + ox * 1.5 + (hs(i, sd) - 0.5) * 30, v.y0 - 10, i % 2 ? '#ffffff' : C[0], a, sd + i * 3, { jit: 15, w: (i === 1 ? 2.4 : 1.4) * a + 0.3, segs: 11, fork: 3 }); } G.ring(g, T[0], T[1] + 2, 14 + 116 * G.out(k), C[0], a * a, { w: 8 * a + 1, sq: 0.62 }); G.sparks(g, T[0], ty, k, 5, '#ffffff', { n: 24, r: 100, up: 0.5, len: 13, w: 1.8 }); G.debris(g, T[0], T[1], k, 9, '#4a4a5c', { n: 9, r: 64, h: 32, s: 3.4, dark: '#14141e' }); }
} });
both('kakashi', function (big, S, B) {
  K.reg('kakashi', big, { motion: big ? '개들 사이로 보랏빛 번개를 이어 찌르기' : '닌자견을 풀고 번개의 손으로 꿰뚫기',
    cast: function (c) { open(c).castPose(big ? KK.vio : KK.b).pose('sink', B[0], 3).sfx('quakeHit').sfx('charge'); var t = F6.one(c); c.fx('kk_scar', { x: c.ux, y: c.uy, qx: t.x, qy: t.y, tid: t.id, big: big, go: B[0], dur: B[0] + 4.4 }); c.fx('kk_bolt', { x: c.ux, y: c.uy, qx: t.x, qy: t.y, tid: t.id, big: big, go: B[0], dur: B[0] + 1.1 }); c.shake(0.12); if (K.G) K.G.buzz(c, 18); },
    beat: function (c) { var t = tgt(c), C = kkC(big); c.boom('zap').sfx('slash').shake(0.2); c.at(0.1, function (c2) { c2.boom('thunderBig').shake(big ? 0.5 : 0.42).stop(0.09).flash(KK.core, 0.1).wash(C[0], 0.07, 0.5); if (K.G) K.G.buzz(c2, [80, 30, 120]); c2.burst(t.x, t.y - 0.4, [C[0], KK.core], 10, { spd: 90, up: 30, life: 0.4, size: 2 }); }); c.at(0.34, function (c2) { c2.sfx('zap').shake(0.24); if (K.G) K.G.buzz(c2, 40); }); } });
});
// ── 키사메 (둘째 마당에서 다시 그림 · 붓은 K.G): 꽂은 칼에서 물이 솟아 둥근 물 감옥이 선다. 지느러미가 물살을 가르며 돌고, 박자마다 상어의 턱이 문다. 각성은 큰 상어가 물기둥과 함께 솟구친다 ──
var KS = { w: '#3a8ad8', wl: '#8fd0ff', wd: '#0a2a4a', foam: '#e8f6ff', sh: '#5a7a9a', shd: '#2a3e58', shl: '#9ab4cc', bel: '#dfe8f0' };
function ksFin(g, fx, fy, s, k) {      // 물 위로 나온 등지느러미: 뒤로 휜 곡선, 어두운 테 · 몸 · 밝은 앞날
  function fin(m, c) { g.fillStyle = c; g.beginPath(); g.moveTo(fx - 7 * s * m, fy + 1); g.quadraticCurveTo(fx - 3 * s, fy - 8 * k * m, fx + 5 * s * m, fy - 13 * k * m); g.quadraticCurveTo(fx + 3 * s, fy - 5 * k, fx + 6.5 * s * m, fy + 1); g.closePath(); g.fill(); }
  fin(1.12, KS.shd); fin(1, KS.sh); g.fillStyle = KS.shl; g.beginPath(); g.moveTo(fx - 5 * s, fy); g.quadraticCurveTo(fx - 2 * s, fy - 7 * k, fx + 4.4 * s, fy - 12 * k); g.quadraticCurveTo(fx - 0.5 * s, fy - 6 * k, fx - 3 * s, fy); g.fill(); }
X.kind('ks_dome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = V.calmN ? u01(t / 0.3) : G.back(t / 0.3), a = Math.min(1, t * 8) * fade(f, 0.86), R = p.r * e, tm = G.t(V, time), rot = tm * 2.6, i, n = p.lean ? 2 : p.n, thin = t < p.tq + 0.6 ? 1 : 0.55; y += 4;
  g.save(); g.globalAlpha *= a;
  var sh = g.createRadialGradient(x, y, 0, x, y, R * 1.1); sh.addColorStop(0, '#0a2a4ac0'); sh.addColorStop(0.75, '#124a86a0'); sh.addColorStop(1, '#124a8600'); g.globalAlpha = a * thin; g.fillStyle = sh; g.beginPath(); el(g, x, y, R * 1.1, R * 1.1 * 0.8); g.fill();      // 깊은 물바닥
  g.globalAlpha = a; for (i = 0; i < 3; i++) { var rq = (tm * 0.45 + i / 3) % 1; G.ring(g, x, y, R * rq, KS.wl, 0.4 * (1 - rq) * thin, { w: 1, sq: 0.8, core: false }); }      // 번지는 물결
  G.ring(g, x, y, R, KS.foam, 0.8, { w: 2.2, sq: 0.8 });
  if (t < 0.5) { for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2; G.splash(g, x + cos(an) * R, y + sin(an) * R * 0.8, 9, u01(t / 0.5), i, KS.wl, 1); } }      // 둘레에서 솟는 물
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = KS.wl; g.lineWidth = 1.2; g.lineCap = 'round'; g.globalAlpha = a * 0.55; g.beginPath(); for (i = 0; i < n; i++) { var b0 = rot + i / n * PI * 2; g.moveTo(x + cos(b0 - 0.9) * R * 0.62, y + sin(b0 - 0.9) * R * 0.5); g.ellipse(x, y, R * 0.62, R * 0.5, 0, b0 - 0.9, b0 - 0.15); } g.stroke(); g.restore();      // 지느러미 뒤의 물살
  for (i = 0; i < n; i++) { var b = rot + i / n * PI * 2, fx = x + cos(b) * R * 0.62, fy = y + sin(b) * R * 0.5, s = -sin(b) > 0 ? 1 : -1; ksFin(g, fx, fy, s, 1); g.fillStyle = KS.foam; g.globalAlpha = a * 0.85; g.beginPath(); el(g, fx, fy + 1, 9, 1.8); g.fill(); g.globalAlpha = a; }
  g.restore();
} });
// 둥근 물벽의 윗부분 (몸 위에 옅게): 빛나는 테와 떠오르는 물방울
X.kind('ks_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = V.calmN ? u01(t / 0.3) : G.back(t / 0.3), a = Math.min(1, t * 8) * fade(f, 0.86) * (t < p.tq + 0.6 ? 1 : 0.5), R = p.r * e, tm = G.t(V, time); y += 4;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; g.strokeStyle = KS.wl; g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, y - R * 0.16, R, R * 0.96, 0, PI, PI * 2); g.globalAlpha = a * 0.3; g.stroke(); g.lineWidth = 1; g.strokeStyle = '#ffffff'; g.globalAlpha = a * 0.55; g.beginPath(); g.ellipse(x, y - R * 0.16, R * 0.86, R * 0.82, 0, PI * 1.15, PI * 1.45); g.stroke(); g.restore();
  if (!V.lite) G.embers(g, x, y + R * 0.5, R * 1.7, R * 1.5, tm * 0.8, 13, KS.foam, 9, a * 0.8);
} });
// 무는 순간 (한 조각이 모두 그린다): 위아래 턱이 닫히고 물이 튄다
X.kind('ks_bite', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = p.pts, i, cl = G.out(f * 2.2), a = 1 - u01((f - 0.5) / 0.5), r = p.big ? 15 : 12;
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 8, gap = r * (1 - cl);
    G.slash(g, px, py - gap - r * 0.55, -PI / 2, r, Math.min(0.55, f), KS.foam, { arc: 2.4, w: 0.42, stay: 0.45, dir: 1 }); G.slash(g, px, py + gap + r * 0.55, PI / 2, r, Math.min(0.55, f), KS.foam, { arc: 2.4, w: 0.42, stay: 0.45, dir: -1 });
    if (f > 0.2) { G.splash(g, px, py + 10, r, (f - 0.2) / 0.8, i + 3, KS.wl, a); G.glow(g, px, py, r, KS.wl, 0.6 * a); } if (f > 0.2 && f < 0.5) G.flare(g, px, py, r * 0.9, '#ffffff', 1 - (f - 0.2) / 0.3, 0.4); }
} });
// 한가운데로 솟구치는 큰 상어와 물기둥
X.kind('ks_leap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, q = u01(t / 0.7), H = 74 * sin(q * PI), a = 1 - u01((t - 0.8) / (p.dur - 0.8)), top = V.cam.y - 30, up = G.out(t / 0.2), ph = Math.max(110, y - top) * up * (1 - 0.8 * u01((t - 0.5) / 0.6)), tm = G.t(V, time); y += 4;
  G.pillar(g, x, y, 20 * a + 4, ph, KS.w, 0.6 * a); G.pillar(g, x, y, 11 * a + 2, ph * 0.96, KS.wl, 0.85 * a);
  G.ring(g, x, y, 14 + 56 * G.out(t / 0.6), KS.foam, (1 - u01(t / 0.6)) * 0.9, { w: 3 }); G.splash(g, x, y, 34, u01(t / 0.8), 5, KS.wl, 1);
  if (q < 1) { g.save(); g.globalAlpha *= Math.min(1, q * 6) * (1 - u01((q - 0.8) / 0.2)); frame(g, x, y - H - 8, -PI / 2 + (q - 0.5) * 0.5, function () { g.scale(1.7, 1.7);      // 큰 상어: 곡선의 몸, 어두운 등 · 흰 배 · 밝은 옆줄, 벌린 입의 이빨
      function body(m, c) { g.fillStyle = c; g.beginPath(); g.moveTo(18 * m, 0); g.bezierCurveTo(12, -9 * m, -6, -8 * m, -15, -3 * m); g.lineTo(-23 * m, -11 * m); g.quadraticCurveTo(-18, 0, -23 * m, 11 * m); g.lineTo(-15, 3 * m); g.bezierCurveTo(-6, 8 * m, 12, 9 * m, 18 * m, 0); g.fill(); }
      body(1.1, KS.shd); body(1, KS.sh); g.fillStyle = KS.bel; g.beginPath(); g.moveTo(17, 0.6); g.bezierCurveTo(12, 8, -6, 7.4, -14, 2.8); g.bezierCurveTo(-6, 3, 8, 3.4, 17, 0.6); g.fill(); g.fillStyle = KS.shl; g.beginPath(); g.moveTo(14, -3); g.bezierCurveTo(8, -7.6, -4, -7, -12, -3.4); g.bezierCurveTo(-4, -5, 8, -5.4, 14, -3); g.fill();
      g.fillStyle = KS.shd; g.beginPath(); g.moveTo(2, -7.4); g.quadraticCurveTo(-3, -13, -9, -16); g.quadraticCurveTo(-6, -9, -7, -6.8); g.fill(); g.beginPath(); g.moveTo(3, 6); g.quadraticCurveTo(0, 11, -5, 13); g.quadraticCurveTo(-3, 8, -3, 6.6); g.fill();
      g.fillStyle = '#7a1a24'; g.beginPath(); g.moveTo(17, 0.4); g.quadraticCurveTo(12, 2.4, 8, 1.4); g.quadraticCurveTo(12, 5.6, 16.4, 2); g.fill(); g.fillStyle = '#ffffff'; poly(g, [15.6, 0.8, 14.4, 3, 13.4, 1.2]); poly(g, [13, 1.4, 11.8, 3.6, 10.8, 1.6]); poly(g, [10.4, 1.6, 9.4, 3.4, 8.6, 1.5]); g.fillStyle = '#10141c'; g.beginPath(); el(g, 10.6, -3, 1.1, 1.1); g.fill(); g.strokeStyle = KS.shd; g.lineWidth = 0.6; g.beginPath(); g.moveTo(5, -2); g.lineTo(5, 2.4); g.moveTo(3.4, -2); g.lineTo(3.4, 2.4); g.moveTo(1.8, -2); g.lineTo(1.8, 2.4); g.stroke(); }); g.restore(); }
  if (!V.lite) { G.sparks(g, x, y - 10, u01(t / 0.8), 7, KS.foam, { n: 14, r: 50, up: 1.2, len: 8 }); G.embers(g, x, y, 40, 120, tm * 3, 9, KS.wl, 10, a); }
} });
both('kisame', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('kisame', big, { motion: big ? '상어 떼의 바다를 세우기' : '물 감옥 안에 상어를 풀기',
    cast: function (c) { open(c).dim(last + 1).castPose(KS.w).pose('sink', 0.2, 3).sfx('water').sfx('pike_thrust'); var span = last + 1.2 + (big ? 5 : 4), o = { x: c.ux, y: c.uy, r: big ? 56 : 42, n: big ? 5 : 2, tq: last, lean: c.lite, dur: span };
      c.fx('ks_dome', o); c.fx('ks_wall', { x: c.ux, y: c.uy, r: o.r, tq: last, dur: span }); c.shake(0.16).light(c.ux, c.uy, 40, KS.w, 0.5, 0.5); if (K.G) K.G.buzz(c, [20, 40, 30]); },
    beat: function (c, i, L) { var P = [], G = K.G; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); c.burst(x, y, [KS.w, KS.foam], 4, { spd: 50, up: 50, grav: 150, life: 0.5, size: 2 }); }, 10);
      if (big && L) c.fx('ks_leap', { x: c.ux, y: c.uy, dur: 1.4 });
      if (P.length) c.fx('ks_bite', { x: c.ux, y: c.uy, pts: P, big: L, dur: 0.5 });
      c.sfx(L ? 'mar_surge' : 'mar_splash').shake(L ? (big ? 0.46 : 0.36) : 0.2).stop(L ? 0.07 : 0.03).light(c.ux, c.uy, 44, KS.wl, 0.6, 0.3); if (L) c.flash(KS.foam, big ? 0.09 : 0.05); if (big && L) { c.boom('quakeHit').wash(KS.w, 0.08, 0.7); c.at(0.2, function (c2) { c2.shake(0.24); }); } if (G) G.buzz(c, L ? [70, 30, 110] : 26); } });
});

// ── 텐텐 (넷째 바퀴에서 다시 그림): 두 두루마리가 땅에서 화면 위 끝까지 용처럼 굽이치며 솟고, 종이의 둥근 봉인에서 연기와 함께 온갖 무기가 쏟아져 땅에 숲처럼 꽂힌다. 끝에는 큰 칼 한 자루가 떨어진다. 각성은 모든 무기의 꼬리표가 타들어 가다 한꺼번에 터진다 ──
var TT = { pap: '#f4ecd8', red: '#c8302a', sl: '#ffffff', tag: '#ffe07a', fire: '#ff8a2a' };
function ttSteel(q, y0, y1) { return F6.lg(q, 0, y0, 0, y1, [0, '#f8fbff', 0.28, '#d4dbe6', 0.5, '#98a2b4', 0.52, '#6a7488', 1, '#394154']); }
function ttArm(k) { return F6.bake('tt_arm' + k, 84, 44, 60, 22, function (q) {      // 무기 여섯: 끝이 오른쪽(원점 근처)을 본다. 0 쿠나이 · 1 도끼 · 2 낫 · 3 칼 · 4 창 · 5 수리검
  function P(a, fill) { q.beginPath(); q.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) q.lineTo(a[i], a[i + 1]); q.closePath(); if (fill) q.fillStyle = fill; q.fill(); q.strokeStyle = '#12121c'; q.lineWidth = 1.3; q.stroke(); }
  function wood(x0, x1, w) { q.fillStyle = F6.lg(q, 0, -w, 0, w, [0, '#c89a62', 0.45, '#8a5a30', 1, '#45280f']); q.beginPath(); q.rect(x0, -w, x1 - x0, w * 2); q.fill(); q.strokeStyle = '#12121c'; q.lineWidth = 1.2; q.stroke(); }
  function wrap(x0, x1, w) { q.fillStyle = TT.red; q.fillRect(x0, -w, x1 - x0, w * 2); q.strokeStyle = '#6a1210'; q.lineWidth = 0.7; for (var x = x0; x < x1; x += 2.4) { q.beginPath(); q.moveTo(x, -w); q.lineTo(x + 2, w); q.stroke(); } q.strokeStyle = '#12121c'; q.lineWidth = 1; q.strokeRect(x0, -w, x1 - x0, w * 2); }
  var i, an;
  if (k === 0) { q.strokeStyle = '#12121c'; q.lineWidth = 3.4; q.beginPath(); q.arc(-37, 0, 4, 0, PI * 2); q.stroke(); q.strokeStyle = '#a8b2c4'; q.lineWidth = 1.6; q.stroke(); wrap(-33, -20, 1.9); P([-20, -2, -14, -7.4, 8, 0, -14, 7.4, -20, 2], ttSteel(q, -7, 7)); q.strokeStyle = '#ffffff'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(-14, -5.6); q.lineTo(5, -0.5); q.stroke(); }
  else if (k === 1) { wood(-50, 4, 1.9); wrap(-48, -36, 2.3); q.beginPath(); q.moveTo(-12, -3); q.bezierCurveTo(-10, -8, -14, -15, -18, -18); q.bezierCurveTo(-4, -21, 8, -16, 12, -10); q.bezierCurveTo(8, -6, 6, -4, 4, -2.6); q.closePath(); q.fillStyle = F6.lg(q, 0, -20, 0, -2, [0, '#ffffff', 0.22, '#dfe6f0', 0.3, '#9aa4b6', 1, '#465066']); q.fill(); q.strokeStyle = '#12121c'; q.lineWidth = 1.4; q.stroke(); P([-12, 2, 2, 2, -2, 9, -9, 9], ttSteel(q, 2, 9)); q.fillStyle = '#d8b450'; q.beginPath(); q.arc(-4, 0, 1.7, 0, PI * 2); q.fill(); }
  else if (k === 2) { wood(-50, 2, 1.7); wrap(-46, -36, 2.1); q.beginPath(); q.moveTo(-4, -2); q.bezierCurveTo(8, -6, 12, -18, -6, -21); q.bezierCurveTo(-18, -22, -28, -16, -31, -8); q.bezierCurveTo(-24, -14, -16, -15, -9, -12.6); q.bezierCurveTo(-2, -10, -4, -5, -8, -1.6); q.closePath(); q.fillStyle = F6.lg(q, 0, -21, 0, -2, [0, '#6a7488', 0.4, '#aab4c6', 0.62, '#eef3fa', 1, '#98a2b4']); q.fill(); q.strokeStyle = '#12121c'; q.lineWidth = 1.3; q.stroke(); }
  else if (k === 3) { wrap(-54, -40, 1.9); P([-40, -5, -37, -5, -37, 5, -40, 5], '#d8b450'); P([-37, -3, 0, -3.6, 9, 1.4, -2, 3, -37, 3], ttSteel(q, -3.6, 3)); q.strokeStyle = '#ffffff'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(-36, -2); q.lineTo(0, -2.5); q.stroke(); }
  else if (k === 4) { wood(-58, -14, 1.5); wrap(-22, -14, 2); P([-14, -2, -8, -6, 10, 0, -8, 6, -14, 2], ttSteel(q, -6, 6)); q.strokeStyle = TT.red; q.lineWidth = 1.6; for (i = -2; i <= 2; i++) { q.beginPath(); q.moveTo(-15, i * 0.8); q.quadraticCurveTo(-21, i * 2.6, -26, i * 3.4 + 3); q.stroke(); } }
  else { q.translate(-12, 0); q.beginPath(); for (i = 0; i < 4; i++) { an = i * PI / 2; q.lineTo(cos(an) * 17, sin(an) * 17); q.quadraticCurveTo(cos(an + 0.5) * 6, sin(an + 0.5) * 6, cos(an + PI / 4 + 0.16) * 6, sin(an + PI / 4 + 0.16) * 6); } q.closePath(); q.fillStyle = ttSteel(q, -15, 15); q.fill(); q.strokeStyle = '#12121c'; q.lineWidth = 1.3; q.stroke(); q.fillStyle = '#12121c'; q.beginPath(); q.arc(0, 0, 3, 0, PI * 2); q.fill(); q.strokeStyle = '#c8d0dc'; q.lineWidth = 0.9; q.stroke(); }
}, 3); }
function ttGreat() { return F6.bake('tt_great', 60, 172, 30, 166, function (q) {      // 마지막에 떨어지는 큰 칼 (끝이 아래, 원점이 칼끝)
  q.save(); q.beginPath(); q.moveTo(0, 2); q.lineTo(-15, -22); q.lineTo(-13, -112); q.lineTo(13, -112); q.lineTo(15, -22); q.closePath(); q.fillStyle = F6.lg(q, -15, 0, 15, 0, [0, '#39435a', 0.2, '#7e8aa2', 0.47, '#b4bfd2', 0.5, '#f8fbff', 0.72, '#dbe3ee', 1, '#8b97ae']); q.fill(); q.strokeStyle = '#10101a'; q.lineWidth = 2; q.stroke(); q.clip(); q.fillStyle = '#4a556c'; q.fillRect(-3, -104, 6, 74); q.fillStyle = '#2b3346'; q.fillRect(-3, -104, 2.4, 74);
  q.strokeStyle = '#ffffffaa'; q.lineWidth = 1; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(6, -96 + i * 18); q.lineTo(13, -106 + i * 18); q.stroke(); } q.restore();
  q.fillStyle = F6.lg(q, 0, -122, 0, -110, [0, '#ffe9a0', 0.5, '#d8a83a', 1, '#7a5212']); q.beginPath(); q.moveTo(-26, -118); q.quadraticCurveTo(0, -126, 26, -118); q.lineTo(23, -109); q.quadraticCurveTo(0, -115, -23, -109); q.closePath(); q.fill(); q.strokeStyle = '#10101a'; q.lineWidth = 1.6; q.stroke(); q.fillStyle = F6.rg(q, -1, -117, 0, 5, [0, '#ff9a8a', 0.5, '#c8302a', 1, '#5a0c0a']); q.beginPath(); q.arc(0, -116, 4.6, 0, PI * 2); q.fill(); q.stroke();
  q.fillStyle = F6.lg(q, -5, 0, 5, 0, [0, '#7a1a16', 0.4, '#e0483c', 1, '#5a0e0c']); q.fillRect(-4.6, -152, 9.2, 31); q.strokeStyle = '#10101a'; q.lineWidth = 1.4; q.strokeRect(-4.6, -152, 9.2, 31); q.lineWidth = 0.9; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(-4.6, -149 + i * 5); q.lineTo(4.6, -146 + i * 5); q.moveTo(4.6, -149 + i * 5); q.lineTo(-4.6, -146 + i * 5); q.stroke(); } q.fillStyle = '#d8a83a'; q.beginPath(); q.arc(0, -156, 5.4, 0, PI * 2); q.fill(); q.stroke();
}, 2.5); }
function ttPaper() { return F6.bake('tt_paper', 64, 26, 0, 13, function (q) {      // 두루마리의 종이 한 토막: 금테, 결, 붓으로 찍은 둥근 봉인 (글자는 없다)
  q.fillStyle = F6.lg(q, 0, -13, 0, 13, [0, '#8a7448', 0.07, '#e8c66a', 0.13, '#fff6e2', 0.5, '#f4ead2', 0.86, '#d8c8a2', 0.93, '#c89a3a', 1, '#5a4216']); q.fillRect(0, -13, 64, 26); q.globalAlpha = 0.16; q.fillStyle = '#7a6238'; for (var i = 0; i < 26; i++) q.fillRect(hs(i, 2) * 64, -9 + hs(i, 3) * 18, 7 * hs(i, 4) + 2, 0.5);
  q.globalAlpha = 0.9; q.strokeStyle = '#2a1a1a'; q.lineWidth = 1.5; q.beginPath(); q.arc(32, 0, 7, 0.3, PI * 2); q.stroke(); q.lineWidth = 0.9; q.beginPath(); q.arc(32, 0, 4, 0, PI * 2); q.stroke(); q.fillStyle = TT.red; q.beginPath(); q.arc(32, 0, 2, 0, PI * 2); q.fill(); q.strokeStyle = '#2a1a1a'; for (i = 0; i < 4; i++) { q.lineWidth = 1.1 - i * 0.15; q.beginPath(); q.moveTo(6 + i * 4, -6); q.quadraticCurveTo(4 + i * 4, 0, 7 + i * 4, 6); q.moveTo(46 + i * 4, -6); q.quadraticCurveTo(44 + i * 4, 0, 47 + i * 4, 6); q.stroke(); }
}, 3); }
function ttFire() { return F6.bake('tt_ball', 120, 120, 60, 60, function (q) {      // 불덩이 구름: 검은 연기 겉, 붉고 노란 속
  var L = [['#2a1a1a', 50, 15, 15], ['#8a2410', 42, 14, 14], ['#f0601a', 34, 13, 12], ['#ffb03a', 24, 11, 10], ['#fff0b0', 13, 9, 8]], i, j, an; L.forEach(function (l, k) { for (i = 0; i < l[3]; i++) { an = i / l[3] * PI * 2 + k; j = l[1] * (0.68 + 0.16 * hs(i, k)); q.fillStyle = F6.rg(q, cos(an) * j - 3, sin(an) * j - 5, 1, l[2] * 1.15, [0, G0(l[0], 0.28), 0.55, l[0], 1, G0(l[0], -0.3)]); q.beginPath(); q.arc(cos(an) * j, sin(an) * j, l[2] * (0.8 + 0.3 * hs(i, k + 7)), 0, PI * 2); q.fill(); } q.fillStyle = l[0]; q.beginPath(); q.arc(0, 0, l[1] * 0.78, 0, PI * 2); q.fill(); });
  function G0(c, k) { return K.G.tone(c, k); }
}, 2); }
function ttPit() { return F6.bake('tt_pit', 72, 44, 36, 22, function (q) {      // 꼬리표가 터진 자리 하나: 그을음, 패인 구덩이, 뜨거운 테
  q.scale(1, 0.6); var i, an, r; q.fillStyle = F6.rg(q, 0, 0, 0, 35, [0, '#080402f2', 0.45, '#140a06d8', 0.75, '#1c100860', 1, '#1c100800']); q.beginPath(); q.arc(0, 0, 35, 0, PI * 2); q.fill();
  q.fillStyle = '#0c0604'; for (i = 0; i < 16; i++) { an = i / 16 * PI * 2 + hs(i, 3) * 0.3; r = 18 + 15 * hs(i, 4); q.globalAlpha = 0.65; q.beginPath(); q.moveTo(cos(an - 0.13) * 11, sin(an - 0.13) * 11); q.lineTo(cos(an) * r, sin(an) * r); q.lineTo(cos(an + 0.13) * 11, sin(an + 0.13) * 11); q.fill(); } q.globalAlpha = 1;
  q.fillStyle = F6.rg(q, 0, 2, 0, 13, [0, '#020101', 0.6, '#1a0a04', 0.84, '#5a1c08', 0.93, '#d8621c', 1, '#3a1608']); q.beginPath(); for (i = 0; i <= 18; i++) { an = i / 18 * PI * 2; r = 11 + 2.4 * hs(i % 18, 7); q[i ? 'lineTo' : 'moveTo'](cos(an) * r, sin(an) * r); } q.fill();
}, 2.5); }
function ttTag(g, x, y, r, bl, a) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(r); g.fillStyle = '#1a1014'; g.fillRect(-3.6, -0.6, 7.2, 12.2); g.fillStyle = bl ? '#ffb04a' : '#fff2d0'; g.fillRect(-2.9, 0, 5.8, 11); g.fillStyle = TT.red; g.fillRect(-1.6, 2, 3.2, 1.3); g.fillRect(-0.7, 2, 1.4, 6.6); g.fillRect(-1.8, 5.4, 3.6, 1.2); g.restore(); }
// 두루마리의 길: 발밑 옆에서 화면 위 끝까지 굽이친다. z 0~1
function ttWay(s, z, x, y, top, t) { var H = y + 8 - (top - 30), w = 20 + 26 * sin(z * PI * 0.9); return [x + s * (16 + z * 34) + sin(z * 8.4 + s * 0.8 - t * 2.2) * w * 0.6, y + 8 - H * z + sin(z * 8.4 + s * 0.8 - t * 2.2 + 1.5) * 6]; }
function ttScroll(g, s, S0, x, y, top, t, a, back) { var P = ttPaper(), n = 30, j, A, B, dx, sh; if (!P) return; g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true;      // 종이를 잘게 잘라 길을 따라 붙인다: 돌아선 쪽은 뒷면(그늘)
  for (j = 0; j < n; j++) { var z0 = j / n, z1 = Math.min(S0, (j + 1.3) / n); if (z0 >= S0) break; var c = cos(z0 * 8.4 + s * 0.8 - t * 2.2), bk = c * s < 0; if (bk !== back) continue; A = ttWay(s, z0, x, y, top, t); B = ttWay(s, z1, x, y, top, t); dx = Math.hypot(B[0] - A[0], B[1] - A[1]); g.save(); g.translate(A[0], A[1]); g.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); sh = 0.42 + 0.58 * Math.abs(c); g.drawImage(P.c, (j % 6) / 6 * P.c.width * 0.999, 0, P.c.width / 6, P.c.height, 0, -9 * sh, dx + 0.6, 18 * sh); g.fillStyle = bk ? '#3a2410' : '#5a3a18'; g.globalAlpha = a * (bk ? 0.5 : 0.28 * (1 - Math.abs(c))); g.fillRect(0, -9 * sh, dx + 0.6, 18 * sh); g.restore(); }
  if (S0 < 1 && !back) { A = ttWay(s, S0, x, y, top, t); g.translate(A[0], A[1]); g.fillStyle = F6.lg(g, 0, -5, 0, 5, [0, '#fff6e2', 0.5, '#e0d0a8', 1, '#8a7448']); g.fillRect(-12, -5, 24, 10); g.fillStyle = TT.red; g.fillRect(-15, -4, 3, 8); g.fillRect(12, -4, 3, 8); } g.restore(); }
// 무기마다의 때와 자리를 미리 정한다
function ttPlan(p) { var S = [], i, k, n = p.to.length, nb = p.waves, m = p.big ? 10 : 9; for (i = 0; i < nb; i++) { for (k = 0; k < n; k++) S.push({ at: p.at[i] + k * 0.008, id: p.to[k], dx: (i === 1 ? -1 : i === 2 ? 0.2 : 1) * (7 + hs(i * 5 + k, 2) * 4), dy: i === 2 ? -5 : 3 + hs(i * 5 + k, 4) * 3, w: (i * 2 + k) % 6, s: (i + k) % 2 ? 1 : -1, j: hs(i + k * 3, 6) }); for (k = n; k < m; k++) S.push({ at: p.at[i] - 0.05 + hs(i * 9 + k, 1) * 0.12, a: hs(i * 9 + k, 2) * PI * 2, r: 50 + 44 * hs(i * 9 + k, 3), w: (i * 2 + k) % 6, s: k % 2 ? 1 : -1, j: hs(i + k * 3, 6) }); } return S; }
X.kind('tt_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 꽂힌 무기의 그림자와 갈라진 흙, 각성은 터진 뒤의 그을음
  var G = K.G; if (!G) return; var t = f * p.dur, C = F6.mid(V, p, p.to, x, y), q, al = 1 - G.io((t - p.last - 2) / (p.dur - p.last - 2)), i, v = F6.view(V), on = G.io(t / 0.25) * (1 - G.io((t - p.last - 0.4) / 1)); if (!p.c0) p.c0 = C; C = p.c0;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.42; g.fillStyle = p.big ? '#2a1408' : '#1e1a10'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); }
  q = t - p.last; if (q < 0) return; G.soft(g, C[0], C[1], p.big ? 118 : 74, p.big ? '#150a06' : '#2a1e10', al * (p.big ? 0.85 : 0.6), 0.56); g.save(); g.globalAlpha *= al; if (!p.crk) { p.crk = []; for (i = 0; i < 9; i++) { var an = i * 0.7 + hs(i, 4) * 0.5, L = (p.big ? 62 : 48) * (0.6 + 0.6 * hs(i, 5)), pt = [0, 0], r = 0; for (var j = 1; j <= 4; j++) { an += (hs(i * 4 + j, 6) - 0.5) * 0.7; r = L / 4; pt.push(pt[pt.length - 2] + cos(an) * r, pt[pt.length - 1] + sin(an) * r * 0.55); } p.crk.push(pt); } }
  if (p.big) p.plan.forEach(function (s, m) { if (s.tx == null || (V.lite && m % 2)) return; var e = u01((q - hs(m, 5) * 0.16) / 0.12); if (e > 0) { F6.put(g, ttPit(), s.tx, s.ty + 2, 0, (0.5 + 0.35 * hs(m, 9)) * e * (m % 2 ? 1 : -1), (0.5 + 0.35 * hs(m, 9)) * e, 1); G.glow(g, s.tx, s.ty + 2, 15, '#ff6a1a', al * al * (0.6 + 0.2 * sin(time * 5 + m)), 0.6); } });
  for (var k = 0; k < 2; k++) { g.strokeStyle = k ? (p.big ? '#ff7a2a' : '#0e0a06') : (p.big ? '#3a1206' : '#8a7448'); g.lineWidth = k ? 1.2 : 3.2; g.globalAlpha = al * (k && p.big ? 0.5 + 0.3 * sin(time * 5) : 0.9); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); p.crk.forEach(function (c) { var e = u01(q / 0.16), n = c.length / 2; g.moveTo(C[0], C[1] + 2); for (var m = 1; m < n; m++) g.lineTo(C[0] + c[m * 2] * e, C[1] + 2 + c[m * 2 + 1] * e); }); g.stroke(); } g.restore();
} });
X.kind('tt_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, tm = V.calmN ? 0 : t, S0 = G.out(t / 0.36), sa = 1 - G.io((t - last - (p.big ? 0.1 : 0.35)) / (p.big ? 0.3 : 0.7)), i, S = p.plan, z, e, q, tx, ty, sx, sy, px, py, an, rest, al, C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), gone = p.big && t > last, bl, T, drop = G.io((t - last - 0.35) / 0.7) * 30;
  if (sa > 0) { ttScroll(g, -1, S0, x, y + drop, v.y0, tm, sa, true); ttScroll(g, 1, S0, x, y + drop, v.y0, tm, sa, true); ttScroll(g, -1, S0, x, y + drop, v.y0, tm, sa, false); ttScroll(g, 1, S0, x, y + drop, v.y0, tm, sa, false); }
  if (t < 0.4) { G.puff(g, x - 16, y + 8, t / 0.4, 3, '#e8e0cc', 0.8, { n: 6, r: 20, s: 9 }); G.puff(g, x + 16, y + 8, t / 0.4, 5, '#e8e0cc', 0.8, { n: 6, r: 20, s: 9 }); }
  al = 1 - G.io((t - last - 2.3) / 1); rest = S.slice().sort(function (a, b) { return (a.py || 0) - (b.py || 0); });
  for (i = 0; i < rest.length; i++) { var s = rest[i], ix = S.indexOf(s); if (V.lite && ix % 2 && s.id == null) continue; z = (t - s.at + 0.2) / 0.2; if (z <= 0 || (gone && t > last + 0.06)) continue; if (s.tx == null) { T = s.id != null && F6.pos(V, p, s.id); s.tx = T ? T[0] + s.dx : C[0] + cos(s.a) * s.r; s.ty = s.py = T ? T[1] + s.dy : C[1] + sin(s.a) * s.r * 0.6; sx = ttWay(s.s, 0.55 + 0.3 * s.j, x, y, v.y0, tm); s.sx = sx[0]; s.sy = sx[1]; s.an = Math.atan2(s.ty - s.sy, s.tx - s.sx); }
    if (z < 1) { e = z * z; px = s.sx + (s.tx - s.sx) * e; py = s.sy + (s.ty - s.sy) * e; if (z < 0.5) G.soft(g, s.sx, s.sy, 11 * (0.5 + z), '#fff8e8', (0.5 - z) * 1.8); G.streak(g, s.sx + (s.tx - s.sx) * Math.max(0, e - 0.3), s.sy + (s.ty - s.sy) * Math.max(0, e - 0.3), px, py, 2, '#ffe9b0', 0.7); an = s.an + (s.w === 5 || s.w === 1 || s.w === 2 ? (1 - z) * -11 : 0); F6.put(g, ttArm(s.w), px, py, an, 0.72, 0.72 * (s.w === 2 || s.w === 1 ? (cos(s.an) < 0 ? -1 : 1) : 1)); continue; }
    var a2 = s.id != null && !p.big ? al * (1 - u01((t - last - 0.3) / 0.4)) : al, W2 = s.id != null ? 0.56 : 0.72; if (a2 <= 0) continue; q = (t - s.at) / 0.3; e = q < 1 && !V.calmN ? sin(q * 26) * 0.16 * (1 - q) : 0; an = PI / 2 + (s.an - PI / 2) * 0.55 + e; G.soft(g, s.tx, s.ty + 1, 8, '#000000', 0.42 * a2, 0.4); g.save(); g.beginPath(); g.rect(s.tx - 70, s.ty - 90, 140, 90.5); g.clip(); F6.put(g, ttArm(s.w), s.tx, s.ty + (s.w === 5 ? 8 : 5), an, W2, W2 * (s.an > PI / 2 ? -1 : 1), a2); g.restore();      // 땅에 박힌 무기: 끝은 흙에 묻힌다
    G.soft(g, s.tx, s.ty + 1, 4.5, '#5a4424', 0.9 * a2, 0.5);
    if (q < 1 && (s.id != null || !V.lite)) { G.puff(g, s.tx, s.ty, q, ix, '#cdb98e', 0.6, { n: 4, r: 11, s: 5, flat: true }); if (s.id != null) { G.glow(g, s.tx, s.ty - 6, 15, '#fff0c8', (1 - q) * 0.8); G.sparks(g, s.tx, s.ty - 5, q, ix, TT.tag, { n: 6, r: 18, up: 0.5, len: 6 }); } }
    if (p.big) { bl = Math.sin(t * (10 + 26 * u01((t - p.at[2]) / (last - p.at[2])))) > 0; ttTag(g, s.tx - cos(an) * 37 * W2, s.ty - sin(an) * 37 * W2, V.calmN ? 0 : sin(t * 9 + ix) * 0.35, bl && t > p.at[2], al); if (t > p.at[2] && !V.lite) G.glow(g, s.tx - cos(an) * 37 * W2 , s.ty - sin(an) * 37 * W2 + 11, 4 + 3 * (bl ? 1 : 0), TT.fire, 0.95); } }
  if (!p.big) { z = (t - last + 0.24) / 0.24; if (z > 0) { q = (t - last) / 0.5; e = z < 1 ? z * z : 1; py = C[1] - 2 - (1 - e) * (C[1] - v.y0 + 20); if (z < 1) { G.soft(g, C[0], C[1] + 5, 10 + 26 * z, '#000000', 0.5 * z, 0.4); for (i = -1; i <= 1; i++) G.streak(g, C[0] + i * 13, py - 210, C[0] + i * 13, py - 40, 4, '#ffe9b0', 0.5); } g.save(); g.beginPath(); g.rect(C[0] - 60, py - 220, 120, z < 1 ? 240 : 214); g.clip(); F6.put(g, ttGreat(), C[0], py + (z < 1 ? 0 : 12), q > 0 && q < 1 && !V.calmN ? sin(q * 30) * 0.05 * (1 - q) : 0.02, 0.66, 0.66, al * (1 - G.io((t - last - 1) / 0.7))); g.restore();
      if (q > 0) { G.soft(g, C[0], C[1], 15, '#4a3618', 0.95 * al * (1 - G.io((t - last - 1) / 0.7)), 0.45); if (q < 1) { G.glow(g, C[0], C[1] - 4, 60, '#fff0c8', (1 - q) * 0.8); G.ring(g, C[0], C[1] + 5, 14 + 92 * G.out(q), '#ffe0a0', (1 - q) * (1 - q), { w: 7 * (1 - q) + 1 }); G.debris(g, C[0], C[1] + 4, q, 8, '#a88a58', { n: 13, r: 76, h: 34, s: 4, dark: '#4a3618' }); } q = u01((t - last) / 1.7); if (q < 1) { G.dust(g, C[0] - 26, C[1] + 8, q, 5, 0.8 * (1 - q * q), false); G.dust(g, C[0] + 26, C[1] + 8, q, 9, 0.8 * (1 - q * q), false); } } } }
  else if (t > last) { q = t - last; for (i = 0; i < S.length; i += V.lite ? 3 : 2) { s = S[i]; e = u01((q - hs(i, 5) * 0.16) / 0.7); if (e <= 0 || e >= 1) continue; k2(s.tx, s.ty - 12 - 18 * e, 0.3 + 0.5 * G.out(e) * (0.7 + 0.5 * hs(i, 6)), e, i); } e = u01(q / 0.95); if (e < 1) { k2(C[0], C[1] - 18 - 26 * e, 0.5 + 1.1 * G.out(e), e, 3); G.glow(g, C[0], C[1] - 10, 130, TT.fire, (1 - e) * 0.7); if (q < 0.14) G.glow(g, C[0], C[1] - 10, 100, '#ffffff', (1 - q / 0.14) * 0.8); G.ring(g, C[0], C[1] + 4, 20 + 120 * G.out(e), '#ffd27a', (1 - e) * (1 - e), { w: 9 * (1 - e) + 1 }); G.sparks(g, C[0], C[1] - 8, e, 6, TT.tag, { n: 26, r: 120, up: 0.7, len: 12, w: 2 }); }
    for (i = 0; i < (V.lite ? 5 : 12); i++) { e = (t - last - 0.1) / (2 + hs(i, 3)); if (e <= 0 || e >= 1) continue; px = C[0] + (hs(i, 7) - 0.5) * 170 + sin(t * 2.4 + i) * 9; py = C[1] - 70 - 40 * hs(i, 8) + e * 110; g.save(); g.globalAlpha *= 1 - e * e; g.translate(px, py); g.rotate(sin(t * 3 + i) * 1.2); g.scale(1, 0.3 + 0.7 * Math.abs(cos(t * 4 + i))); g.fillStyle = '#2a1a10'; g.fillRect(-4, -3, 8, 6); g.fillStyle = '#e8d8b0'; g.fillRect(-4, -3, 6.4, 5); g.restore(); G.glow(g, px + 2.5, py + 1, 4, TT.fire, 0.9 * (1 - e)); } }      // 타다 남은 종잇조각이 내려앉는다
  function k2(bx, by, sc, e0, sd) { F6.put(g, ttFire(), bx, by, sd + e0 * 0.5, sc, sc, e0 < 0.45 ? 1 : Math.pow(1 - (e0 - 0.45) / 0.55, 1.3)); if (e0 < 0.6) G.glow(g, bx, by, 46 * sc, '#ffd27a', (0.6 - e0) * 1.2); }
} });
X.kind('tt_tag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, a = Math.min(1, f * p.dur * 8) * fade(f, 0.9), bl = Math.floor(time * 6) % 2; if (!G) return; G.soft(g, x, y + 5, 8, '#000000', 0.4 * a, 0.4); g.save(); g.beginPath(); g.rect(x - 40, y - 60, 80, 65); g.clip(); F6.put(g, ttArm(0), x, y + 9, 1.4, 0.72, 0.72, a); g.restore(); ttTag(g, x - 3, y - 15, sin(time * 5) * 0.3, bl, a); G.glow(g, x - 3, y - 4, 5 + 3 * bl, TT.fire, 0.8 * a); } });
X.kind('tt_tag_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; y -= 8; F6.put(g, ttFire(), x, y - 12 * f, f, 0.25 + 0.4 * G.out(f), null, Math.pow(1 - f, 0.8)); G.glow(g, x, y, 34, TT.fire, (1 - f) * 0.8); if (f < 0.25) G.glow(g, x, y, 24, '#ffffff', (0.25 - f) * 3); G.ring(g, x, y + 10, 8 + 30 * G.out(f), '#ffd27a', (1 - f) * (1 - f), { w: 3 }); if (!V.lite) G.sparks(g, x, y, f, 7, TT.tag, { n: 9, r: 34, up: 0.7, len: 7 }); } });
both('tenten', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('tenten', big, { motion: big ? '꼬리표 단 무기를 쏟아 한꺼번에 터뜨리기' : '두루마리를 펼쳐 무기를 쏟기',
    cast: function (c) { open(c).castPose(TT.red).pose('rise', 0.2, 5).sfx('swoosh').sfx('flip'); var to = F6.aims(c, 5), o; if (!to.length) return; o = { to: to, at: B.slice(), waves: 3, big: big }; o.plan = ttPlan(o);
      c.fx('tt_field', { x: c.ux, y: c.uy, to: to, plan: o.plan, last: last, big: big, dur: last + 4 }); c.fx('tt_rain', { x: c.ux, y: c.uy, to: to, at: o.at, plan: o.plan, last: last, big: big, dur: last + 3.3 }); if (K.G) K.G.buzz(c, 16); if (!big) c.at(last - 0.24, function (c2) { c2.sfx('fallWhistle'); }); },
    beat: function (c, i, L) { var G = K.G;
      if (L && big) { c.boom('boom').boom('fireRoar').shake(0.5).stop(0.1).flash('#fff2c0', 0.1).wash(TT.fire, 0.08, 0.6); if (G) G.buzz(c, [80, 40, 150]); c.at(0.14, function (c2) { c2.shake(0.3); }); }
      else if (L) { c.boom('slam').boom('quakeHit').shake(0.5).stop(0.09).flash(TT.sl, 0.08); if (G) G.buzz(c, [80, 40, 130]); }
      else { c.sfx('arc_volley').sfx(i % 2 ? 'slash' : 'pike_thrust').shake(0.16); if (G) G.buzz(c, 22); }
      c.hits(function (x, y) { c.burst(x, y - 0.4, L && big ? [TT.fire, TT.tag, '#3a3a44'] : ['#c8ccd4', '#8a7448'], L ? 7 : 3, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 5); } });
});
// ── 사쿠라 (넷째 바퀴에서 다시 그림): 분홍빛이 주먹에 모여 꽃봉오리처럼 부풀다가, 큰 주먹이 내리꽂히며 꽃잎이 터진다. 땅이 접시처럼 산산이 갈라지고, 박자마다 풀 덮인 흙판이 한 겹씩 바깥으로 들고 일어선다. 벚꽃잎이 회오리로 날리다 내려앉는다. 각성은 두 주먹과 더 깊은 구덩이 ──
var SK = { p: '#ff8ab8', h: '#ff4a8a', w: '#ffe8f0', dk: '#3a1a2a' };
function skPlate(k) { return F6.bake('sk_plate' + k, 54, 58, 27, 48, function (q) {      // 들린 흙판: 풀 덮인 윗면, 층이 진 흙 옆면, 드러난 뿌리와 박힌 돌
  var W0 = [24, 20, 25][k], H = [34, 30, 22][k], i, top = [[[-24, -30], [-9, -41], [17, -37], [26, -22], [6, -17], [-15, -19]], [[-18, -25], [1, -37], [22, -33], [17, -19], [-2, -13], [-20, -15]], [[-26, -19], [-4, -29], [20, -27], [27, -17], [10, -9], [-17, -10]]][k], bot = [[[-9, 1], [3, 8], [15, 1], [22, -5]], [[-15, 3], [-3, 6], [7, 0], [13, -4]], [[-20, 1], [-5, 7], [13, 4], [23, -4]]][k]; function P(a) { q.beginPath(); a.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); } q.strokeStyle = '#1c0f08'; q.lineWidth = 1.6;
  var side = [top[0], top[5], top[4], top[3], bot[3], bot[2], bot[1], bot[0]]; P(side); q.fillStyle = F6.lg(q, 0, -H, 0, 6, [0, '#8a5a30', 0.3, '#6a4022', 0.62, '#8a6238', 0.66, '#4a2a14', 1, '#2a1608']); q.fill(); q.stroke(); q.save(); P(side); q.clip(); q.fillStyle = '#00000050'; q.beginPath(); q.moveTo(W0 * 0.3, -H + 13); q.lineTo(W0 + 4, -H + 6); q.lineTo(W0, 8); q.lineTo(W0 * 0.3, 8); q.fill(); for (i = 0; i < 7; i++) { q.fillStyle = i % 2 ? '#a89a8a' : '#c8baa4'; q.beginPath(); q.ellipse((hs(i, k) - 0.5) * W0 * 1.5, -H + 18 + hs(i, k + 3) * (H - 16), 2 + 1.6 * hs(i, 5), 1.5, i, 0, PI * 2); q.fill(); } q.lineWidth = 1.5; for (i = 0; i < 4; i++) { q.strokeStyle = i % 2 ? '#3a200e' : '#b08858'; q.globalAlpha = 0.7; q.beginPath(); q.moveTo(-W0 - 4, -H + 17 + i * 6); q.lineTo(-W0 * 0.3, -H + 20 + i * 6); q.lineTo(W0 * 0.4, -H + 15 + i * 6); q.lineTo(W0 + 4, -H + 10 + i * 6); q.stroke(); } q.globalAlpha = 1; q.restore();
  P(top); q.fillStyle = F6.lg(q, -W0, -H - 5, W0, -H + 13, [0, '#a8e878', 0.5, '#5cb84c', 1, '#2e7a34']); q.fill(); q.strokeStyle = '#163c18'; q.stroke(); q.strokeStyle = '#c8ff9a'; q.lineWidth = 0.9; for (i = 0; i < 8; i++) { var gx = -W0 * 0.6 + hs(i, 7) * W0 * 1.2, gy = -H + 2 + hs(i, 8) * 7; q.beginPath(); q.moveTo(gx, gy); q.lineTo(gx - 1, gy - 3.6); q.moveTo(gx, gy); q.lineTo(gx + 1.6, gy - 3); q.stroke(); }
}, 3); }
function skBreak() { return F6.bake('sk_break', 300, 210, 150, 105, function (q) {      // 접시처럼 갈라진 땅: 거미줄 꼴의 틈. 틈은 깊고 검고, 가장자리 흙이 밝다. 가운데로 갈수록 분홍빛이 샌다
  var n = 13, m = 5, i, j, R = [0, 15, 38, 68, 102, 142], P = [], k; q.scale(1, 0.68); for (i = 0; i < n; i++) { P.push([]); for (j = 0; j <= m; j++) { var a = (i + (hs(i * 7 + j, 2) - 0.5) * 0.55) / n * PI * 2, r = R[j] * (0.9 + 0.2 * hs(i * 3 + j, 5)); P[i].push([cos(a) * r, sin(a) * r]); } }
  q.fillStyle = F6.rg(q, 0, 0, 0, 148, [0, '#12060af0', 0.3, '#2a140ec0', 0.7, '#2a180e70', 1, '#2a180e00']); q.beginPath(); q.arc(0, 0, 148, 0, PI * 2); q.fill();
  for (i = 0; i < n; i++) for (j = 1; j < m; j++) { var A = P[i][j], B = P[(i + 1) % n][j], C = P[(i + 1) % n][j + 1], D = P[i][j + 1], cx = (A[0] + B[0] + C[0] + D[0]) / 4, cy = (A[1] + B[1] + C[1] + D[1]) / 4, s = 0.84, h = hs(i * 5 + j, 9); q.globalAlpha = (1 - j / m * 0.75) * 0.9; for (k = 0; k < 2; k++) { q.fillStyle = k ? (h > 0.66 ? '#8a6a44' : h > 0.33 ? '#6a4c30' : '#7a8a4a') : '#c8a470'; q.beginPath(); [A, B, C, D].forEach(function (p, u) { q[u ? 'lineTo' : 'moveTo'](cx + (p[0] - cx) * s, cy + (p[1] - cy) * s - (k ? 0 : 1.6)); }); q.closePath(); q.fill(); } }
  q.globalCompositeOperation = 'lighter'; for (k = 0; k < 2; k++) { q.strokeStyle = k ? '#ffe0ee' : SK.h; for (i = 0; i < n; i++) for (j = 0; j < m; j++) { q.globalAlpha = (k ? 0.9 : 0.55) * Math.max(0, 1 - j / 3.6); q.lineWidth = (k ? 1.1 : 5) * (1 - j * 0.16); q.beginPath(); q.moveTo(P[i][j][0], P[i][j][1]); q.lineTo(P[i][j + 1][0], P[i][j + 1][1]); if (j) { q.moveTo(P[i][j][0], P[i][j][1]); q.lineTo(P[(i + 1) % n][j][0], P[(i + 1) % n][j][1]); } q.stroke(); } }
  q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F6.rg(q, 0, 0, 0, 149, [0, '#000', 0.7, '#000', 1, '#0000']); q.fillRect(-150, -155, 300, 310);
}, 2); }
function skPetal(g, x, y, s, r, k, a) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(r); g.scale(1, 0.3 + 0.7 * Math.abs(k)); for (var i = 0; i < 2; i++) { g.fillStyle = i ? '#ffd0e2' : '#e0608e'; var m = s * (i ? 0.86 : 1.06); g.beginPath(); g.moveTo(-m, 0); g.bezierCurveTo(-m * 0.5, -m * 0.9, m * 0.6, -m * 0.9, m, -m * 0.3); g.lineTo(m * 0.66, 0); g.lineTo(m, m * 0.3); g.bezierCurveTo(m * 0.6, m * 0.9, -m * 0.5, m * 0.9, -m, 0); g.fill(); } g.fillStyle = '#ff8ab8'; g.beginPath(); g.ellipse(-s * 0.45, 0, s * 0.3, s * 0.16, 0, 0, PI * 2); g.fill(); g.restore(); }
function skRing(p, j) {      // j 번째 겹의 흙판 자리
  var n = [6, 9, 12][j], R = [25, 52, 80][j], S = [], i; for (i = 0; i < n; i++) { var a = (i + 0.3 * j + 0.3 * hs(i, j)) / n * PI * 2; S.push([cos(a) * R, sin(a) * R * 0.66, a, (i + j) % 3, 0.8 + 0.35 * hs(i, j + 4)]); } return S.sort(function (A, B) { return A[1] - B[1]; });
}
function skPlates(g, p, t, tx, ty, front) { var j, i, S, s, z, e, a; for (j = 0; j < p.rings; j++) { S = p['r' + j] || (p['r' + j] = skRing(p, j)); for (i = 0; i < S.length; i++) { s = S[i]; if ((s[1] > 0) !== front) continue; z = u01((t - p.at[Math.min(p.at.length - 1, j + 1)] - hs(i, j) * 0.05 + 0.03) / 0.16); if (z <= 0) continue; e = K.G.back(z); a = 1 - K.G.io((t - p.last - 0.6 - hs(i, 6) * 0.5) / 0.5); if (a <= 0) continue; var sz = s[4] * (0.5 + 0.09 * j); g.save(); g.translate(tx + s[0], ty + s[1] + 2 + (1 - a) * 12); K.G.soft(g, 0, 1, 20 * sz, '#1a0a06', 0.6 * a, 0.4); g.rotate(cos(s[2]) * 0.72 * e); F6.put(g, skPlate(s[3]), 0, 0, 0, sz * (cos(s[2]) < 0 ? -1 : 1), sz * e, a); g.restore(); } } }
X.kind('sk_quake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), T = F6.pos(V, p, p.tid) || [x, y], q = t - p.at[0], on = G.io(t / 0.12) * (1 - G.io((t - p.last - 0.5) / 1.1)), al = 1 - G.io((t - p.last - 1.9) / (p.dur - p.last - 1.9)), e, i; if (q < 0 || !p.T) p.T = [T[0], T[1]]; T = p.T;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.5; g.fillStyle = '#2e0c20'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (q < 0) return;
  e = 0.34 + 0.66 * G.out((t - p.at[0]) / (p.last - p.at[0] + 0.1)); g.save(); g.beginPath(); g.ellipse(T[0], T[1] + 2, 150 * e, 104 * e, 0, 0, PI * 2); g.clip(); F6.put(g, skBreak(), T[0], T[1] + 2, 0, p.big ? 1.06 : 0.9, null, al); g.restore(); G.glow(g, T[0], T[1] + 2, 90, SK.h, al * (0.35 + 0.5 * (1 - u01((t - p.last) / 1.6))), 0.62);
  if (p.big) { G.soft(g, T[0], T[1] + 3, 40, '#080206', 0.9 * al, 0.6); G.ring(g, T[0], T[1] + 3, 33, SK.p, 0.7 * al, { w: 2, sq: 0.6 }); } skPlates(g, p, t, T[0], T[1] + 2, false);
  for (i = 0; i < (V.lite ? 10 : 34); i++) { var z = u01((t - p.last - hs(i, 2) * 0.8) / 1.7); if (z >= 1) { var r = 120 * Math.sqrt(hs(i, 3)); skPetal(g, T[0] + cos(i * 2.4) * r, T[1] + 4 + sin(i * 2.4) * r * 0.66, 3.6, i * 1.9, 0.6, al); } }
} });
X.kind('sk_front', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, T = F6.pos(V, p, p.tid) || [x, y], i, j, k, q; if (t < p.at[0] || !p.T) p.T = [T[0], T[1]]; T = p.T; skPlates(g, p, t, T[0], T[1] + 2, true);
  for (j = 1; j < p.at.length; j++) { q = (t - p.at[j]) / 0.5; if (q <= 0 || q >= 1) continue; var R = [0, 30, 58, 86][j]; G.ring(g, T[0], T[1] + 3, R * (0.5 + 0.9 * G.out(q)), SK.p, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1, sq: 0.66 }); for (i = 0; i < 7; i++) { var a = i * 0.9 + j; G.debris(g, T[0] + cos(a) * R, T[1] + sin(a) * R * 0.66, q, i + j * 9, i % 2 ? '#8a6238' : '#5cb84c', { n: 3, r: 24, h: 34, s: 3, dark: '#2a1608' }); } }
  q = t - p.at[0]; if (q > 0) for (i = 0; i < (V.lite ? 14 : 44); i++) { k = u01((q - hs(i, 5) * 0.1) / 0.55); if (k <= 0) continue; var z = u01((t - p.last - hs(i, 2) * 0.8) / 1.7); if (z >= 1) continue; var r0 = 120 * Math.sqrt(hs(i, 3)), an = i * 2.4 - (1 - G.out(u01(q / (p.last - p.at[0] + 1.6)))) * 5, rr = r0 * G.out(k), h = (30 + 74 * hs(i, 6)) * G.out(k * 1.4) * (1 - z) * (1 - z * 0.3); skPetal(g, T[0] + cos(an) * rr + sin(t * 3 + i) * 5 * (1 - z), T[1] + 4 + sin(an) * rr * 0.66 - h, 4.6, i * 1.9 + (1 - z) * 7, V.calmN ? 0.8 : cos(t * 7 + i), Math.min(1, k * 4)); }      // 회오리로 날리는 벚꽃잎
} });
X.kind('sk_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), T = F6.pos(V, p, p.tid) || [x, y], im = DS.blImg ? DS.blImg('fx-palmwind') : null, S = p.big ? 1.02 : 0.84, d = p.big ? 0.26 : 0.13, q = t - p.hit, z = 1 - u01(-q / d), i, n, a; if (q < 0 || !p.T) p.T = [T[0], T[1]]; T = p.T;
  if (q < 0) { n = u01(t / p.hit); G.glow(g, x + 5, y, 44 * n, SK.p, 0.9); G.orb(g, x + 5, y, 5 * n, SK.h, 1); for (i = 0; i < 8; i++) { a = i * 0.79 + t * 5; var r = 30 * (1 - ((t * 2.6 + i / 8) % 1)); skPetal(g, x + 5 + cos(a) * r, y + sin(a) * r, 4.4, a, 1, n); } }      // 모이는 꽃봉오리
  function fist(ox, rot, e, al) { var fy = T[1] - 20 - (1 - e * e) * (T[1] - v.y0 + 70); G.glow(g, T[0] + ox, fy, 84 * S, SK.h, 0.7 * al); for (var m = -1; m <= 1; m++) G.streak(g, T[0] + ox + m * 20, fy - 170, T[0] + ox + m * 20, fy - 20, 8, m ? SK.p : '#ffffff', 0.7 * al * (q < 0 ? 1 : 0.3)); if (!im) return; var F = F6.bake('sk_fistart', 157, 117, 78, 58, function (c) { c.drawImage(im, 161, 182, 157, 117, -78, -58, 157, 117); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.34; c.fillStyle = SK.h; c.fillRect(-79, -59, 159, 119); c.globalAlpha = 1; }, 1.5); g.save(); g.translate(T[0] + ox, fy); g.rotate(PI / 2 + rot); F6.put(g, F, -14, 0, 0, 0.7 * S, 0.7 * S, al); g.restore(); }
  a = 1 - u01((q - 0.1) / 0.2); if (z > 0 && a > 0) { if (p.big) { fist(-24, 0.16, z, a); fist(24, -0.16, z, a); } else fist(0, 0, z, a); }
  if (q > 0) { n = q / 0.7; if (n < 1) { if (q < 0.1) G.glow(g, T[0], T[1] - 6, 100 * S, '#ffffff', (1 - q / 0.1) * 0.9); G.glow(g, T[0], T[1] - 6, 100 * S, SK.h, (1 - n) * 0.7); for (i = 0; i < 10; i++) { a = i / 10 * PI * 2 + 0.2; var L = 88 * S * G.out(n * 2.4), w = 15 * (1 - n); g.save(); g.translate(T[0], T[1] - 2); g.scale(1, 0.7); g.rotate(a); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - n) * 0.85; g.fillStyle = i % 2 ? SK.p : '#ffd0e2'; g.beginPath(); g.moveTo(L * 0.25, 0); g.bezierCurveTo(L * 0.5, -w, L * 0.85, -w, L, -2); g.lineTo(L * 0.92, 0); g.lineTo(L, 2); g.bezierCurveTo(L * 0.85, w, L * 0.5, w, L * 0.25, 0); g.fill(); g.restore(); } G.ring(g, T[0], T[1] + 2, 16 + 96 * S * G.out(n), '#ffffff', (1 - n) * (1 - n), { w: 8 * (1 - n) + 1, sq: 0.66 }); G.sparks(g, T[0], T[1] - 6, n, 5, SK.w, { n: 20, r: 96, up: 0.7, len: 12, w: 1.8 }); } }      // 꽃잎 꼴로 터지는 빛
} });
both('sakura', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('sakura', big, { motion: big ? '무늬를 풀고 두 주먹으로 땅을 꺼뜨리기' : '주먹으로 땅을 갈라 세우기',
    cast: function (c) { open(c).castPose(SK.p).pose(big ? 'hop' : 'back', B[0] + 0.06, big ? 12 : 4).sfx('charge'); var t = F6.one(c), o = { x: t.x, y: t.y }; c.fx('sk_quake', { x: o.x, y: o.y, tid: t.id, at: B.slice(), last: last, rings: big ? 3 : 2, big: big, dur: last + 3.9 }); c.fx('sk_front', { x: o.x, y: o.y, tid: t.id, at: B.slice(), last: last, rings: big ? 3 : 2, big: big, dur: last + 2.6 }); c.fx('sk_fist', { x: c.ux, y: c.uy, tid: t.id, hit: B[0], big: big, dur: B[0] + 0.75 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; if (i === 0) { c.boom('slam').sfx('punch').boom('quakeHit').shake(0.55).stop(0.1).flash(SK.w, 0.1).wash(SK.h, 0.07, 0.5); if (G) G.buzz(c, [90, 30, 130]); c.burst(t.x, t.y, [SK.p, SK.w, '#8a6238'], 12, { spd: 100, up: 50, life: 0.6, size: 3 }); return; } c.sfx('quakeHit').shake(0.3 + 0.07 * i).stop(0.03); if (G) G.buzz(c, L ? [60, 30, 90] : 34); if (L) { c.boom('boom'); if (big) c.sfx('heal'); } } });
});
// ── 네지 (넷째 바퀴에서 다시 그림): 땅에 팔괘 판이 펼쳐지고, 팽이처럼 돌자 푸른 차크라가 겹겹의 소용돌이 벽으로 솟는다. 벽이 걷히며 푸른 손바닥이 박자마다 늘어나 적의 혈을 찍고, 등 뒤로 바늘 같은 기운이 뚫고 나간다. 끝은 사람 키를 훌쩍 넘는 큰 손바닥 하나가 공기를 밀어낸다 ──
var NJ = { c: '#8ad8ff', d: '#2a6ae0', w: '#f0f8ff', k: '#0a1830' };
function njBoard() { return F6.bake('nj_board', 270, 270, 135, 135, function (q) {      // 팔괘 판: 가운데 태극, 여덟 괘의 막대, 겹 고리와 눈금
  var i, j, k, B0 = [[1, 1, 1], [0, 1, 1], [1, 0, 1], [0, 0, 1], [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0]]; q.fillStyle = F6.rg(q, 0, 0, 0, 133, [0, '#0a1830e8', 0.8, '#0a1830c0', 0.96, '#0a183060', 1, '#0a183000']); q.beginPath(); q.arc(0, 0, 133, 0, PI * 2); q.fill(); q.fillStyle = '#12305ab0'; for (i = 0; i < 8; i += 2) { q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 126, i * PI / 4 - PI / 8, i * PI / 4 + PI / 8); q.fill(); }
  for (k = 0; k < 2; k++) { q.strokeStyle = q.fillStyle = k ? '#eaf8ff' : '#3a9af0'; if (!k) { q.shadowColor = '#3a9af0'; q.shadowBlur = 10; } else q.shadowBlur = 0; var w = k ? 1 : 3; [[128, 1.6], [122, 0.7], [84, 1.3], [46, 1.3], [41, 0.6]].forEach(function (c) { q.lineWidth = c[1] * w; q.beginPath(); q.arc(0, 0, c[0], 0, PI * 2); q.stroke(); }); for (i = 0; i < 8; i++) { q.save(); q.rotate(i * PI / 4); for (j = 0; j < 3; j++) { var x = 92 + j * 9.4, h = 21 + j * 1.6, m = k ? 0 : 1; if (B0[i][j]) q.fillRect(x - m, -h - m, 5 + 2 * m, h * 2 + 2 * m); else { q.fillRect(x - m, -h - m, 5 + 2 * m, h - 4 + 2 * m); q.fillRect(x - m, 4 - m, 5 + 2 * m, h - 4 + 2 * m); } } q.rotate(PI / 8); q.lineWidth = 0.9 * w; q.beginPath(); q.moveTo(46, 0); q.lineTo(122, 0); q.stroke(); q.restore(); } for (i = 0; i < 64; i++) { q.save(); q.rotate(i * PI / 32); q.lineWidth = 0.7 * w; q.beginPath(); q.moveTo(i % 8 ? 80 : 76, 0); q.lineTo(84, 0); q.stroke(); q.restore(); } }
  q.fillStyle = '#eaf8ff'; q.beginPath(); q.arc(0, 0, 36, 0, PI * 2); q.fill(); q.fillStyle = '#12305a'; q.beginPath(); q.arc(0, 0, 35, -PI / 2, PI / 2); q.arc(0, 17.5, 17.5, PI / 2, -PI / 2, true); q.arc(0, -17.5, 17.5, PI / 2, -PI / 2); q.fill(); q.beginPath(); q.arc(0, 17.5, 4.6, 0, PI * 2); q.fillStyle = '#12305a'; q.fill(); q.fillStyle = '#eaf8ff'; q.beginPath(); q.arc(0, -17.5, 4.6, 0, PI * 2); q.fill();
}, 2.2); }
function njHand(cut) { return F6.bake('nj_hand2' + (cut ? 1 : 0), 100, 168, 50, 84, function (q) {      // 차크라의 손바닥 (그림판의 손바닥을 푸른 빛으로 물들인다. 손끝이 위)
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im) return; q.drawImage(im, 186, 0, 93, cut ? 104 : 159, -46, -80, 93, cut ? 104 : 159); q.globalCompositeOperation = 'source-atop'; q.fillStyle = F6.lg(q, 0, -80, 0, 80, [0, '#e0f6ffb0', 0.4, '#3a9af0d0', 1, '#1a4ac0e8']); q.fillRect(-50, -84, 100, 168); q.globalCompositeOperation = 'lighter'; q.globalAlpha = 0.5; q.drawImage(im, 186, 0, 93, cut ? 104 : 159, -46, -80, 93, cut ? 104 : 159); q.globalAlpha = 0.75; q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#4aa8ff'; q.fillRect(-50, -84, 100, 168);
}, 1.6); }
function njWhirl() { return F6.bake('nj_whirl', 190, 60, 95, 30, function (q) {      // 도는 벽의 한 띠: 흐르는 결이 감긴 납작한 고리
  q.scale(1, 0.3); for (var i = 0; i < 46; i++) { var a = i * 2.4, r = 78 + 13 * (hs(i, 2) - 0.5) * 2, L = 0.5 + 1.1 * hs(i, 3), j, n = 12; q.strokeStyle = i % 4 === 0 ? '#ffffff' : i % 2 ? '#8ad8ff' : '#2a7af0'; for (j = 0; j < n; j++) { q.globalAlpha = (j / n) * (0.5 + 0.5 * hs(i, 4)); q.lineWidth = 1 + 5 * hs(i, 5) * j / n; q.beginPath(); q.arc(0, 0, r, a + L * j / n, a + L * (j + 1.1) / n); q.stroke(); } }
}, 2); }
X.kind('nj_dome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), on = G.io(t / 0.1) * (1 - G.io((t - p.last - 0.6) / 1.1)), al = 1 - G.io((t - p.last - 2) / (p.dur - p.last - 2)), e = V.calmN ? 1 : G.back(t / 0.2), i, q, pu = 0, S = p.big ? 1 : 0.76; if (!p.o) p.o = [x, y + 6]; x = p.o[0]; y = p.o[1]; for (i = 0; i < p.at.length; i++) pu = Math.max(pu, t >= p.at[i] ? 1 - (t - p.at[i]) / 0.3 : 0);
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.6; g.fillStyle = '#061026'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, x, y, 130 * S, NJ.d, al * (0.35 + 0.4 * pu), 0.66); g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate((1 - G.out(t / 0.5)) * 2.4 + (V.calmN ? 0 : t * 0.1)); F6.put(g, njBoard(), 0, 0, 0, S * e, null, al * 0.92); if (pu > 0) F6.put(g, njBoard(), 0, 0, 0, S * e, null, pu * 0.5 * al, true); g.restore();
  if (!V.lite) for (i = 0; i < 12; i++) { q = (t * 0.5 + hs(i, 2)) % 1; var a = i * PI / 6, r = 122 * S; G.glow(g, x + cos(a) * r, y + sin(a) * r * 0.62 - 30 * q, 3.4, i % 3 ? NJ.c : NJ.w, al * sin(PI * q)); }
} });
X.kind('nj_spin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 회천: 띠가 층층이 쌓여 도는 둥근 벽. 튕겨 낸 자리의 물결
  var G = K.G; if (!G) return; var t = f * p.dur, up = G.out(t / 0.16), a = 1 - G.io((t - p.go + 0.2) / 0.22), n = 9, i, W0 = njWhirl(), R = p.big ? 1.02 : 0.84; if (a <= 0) return; y += 8; G.glow(g, x, y - 28, 96 * R, NJ.d, 0.55 * a);
  for (i = 0; i < n; i++) { var z = i / (n - 1), w = Math.sqrt(1 - Math.pow(z * 1.0 - 0.1, 2) * 0.96), yy = y - z * 74 * R * up, r = t * (17 + i * 1.4) + i * 1.9; g.save(); g.translate(x, yy); g.scale(w * R * (0.5 + 0.5 * up), w * R * (0.9 + 0.25 * sin(r * 0.5))); g.scale(cos(r) < 0 ? -1 : 1, 1); g.rotate(sin(r) * 0.03); F6.put(g, W0, 0, 0, 0, 1, 1, a * 0.62, true); g.scale(-1, 1); F6.put(g, W0, 0, 0, sin(r * 1.3) * 0.05, 0.96, 1, a * 0.4 * Math.abs(cos(r * 0.7)), true); g.restore(); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 6; i++) { var a0 = t * 19 + i * 1.05, h = y - 10 - i * 11 * R; g.strokeStyle = i % 2 ? '#ffffff' : NJ.c; g.globalAlpha = a; g.lineWidth = 3.2 - i * 0.3; w = 78 * R * Math.sqrt(1 - Math.pow(i / 7, 2)); g.beginPath(); g.ellipse(x, h, w, w * 0.3, 0, a0, a0 + 1.5); g.stroke(); } g.restore();
  var q = (t - 0.06) / 0.4; if (q > 0 && q < 1) { G.ring(g, x, y, 60 + 74 * G.out(q), NJ.w, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1, sq: 0.5 }); G.lines(g, x, y - 12, 70, 84 + 50 * G.out(q), 16, 3, NJ.c, (1 - q) * 0.8, 0.6); }
} });
X.kind('nj_palm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, T = F6.pos(V, p, p.tid) || [x + 20, y + 6], H = njHand(), i, j, n, q, a, k, last = p.at.length - 1; if (!p.T || t < p.at[last]) p.T = [T[0], T[1]]; T = p.T; var ty = T[1] - 8, dx = T[0] - x, dy = ty - y, L = Math.hypot(dx, dy) || 1, an = L < 4 ? 0 : Math.atan2(dy, dx), c0 = cos(an), s0 = sin(an);
  for (i = 1; i < last; i++) { n = p.cnt[i]; for (j = 0; j < n; j++) { q = t - p.at[i] + 0.07 - j * 0.1 / n; if (q < 0) continue; k = q / 0.34; if (k >= 1) continue; var off = an + PI + (n > 1 ? (j / (n - 1) - 0.5) * 2.5 : (i % 2 ? 0.5 : -0.5)), R0 = 62 * (1 - G.out(Math.min(1, q / 0.075))) + 9 + 5 * hs(j, i), px = T[0] + cos(off) * R0 + (hs(j, i + 4) - 0.5) * 11, py = ty + sin(off) * R0 * 0.8 + (hs(j, i + 8) - 0.5) * 11, S = (n > 4 ? 0.25 : n > 2 ? 0.3 : 0.38); a = q < 0.16 ? 1 : 1 - (q - 0.16) / 0.18; G.streak(g, T[0] + cos(off) * (R0 + 40), ty + sin(off) * (R0 + 40) * 0.8, px, py, 4.5, NJ.c, a * 0.7); g.save(); g.translate(px, py); g.rotate(off + PI + PI / 2); F6.put(g, njHand(true), 0, 16, 0, S * 1.16, S * 1.16, a); g.restore(); if (q > 0.06) { k = (q - 0.06) / 0.28; var ex = px - cos(off) * 7, ey = py - sin(off) * 6; if (k < 1) { G.ring(g, ex, ey, 3 + 12 * G.out(k), NJ.w, 1 - k, { w: 1.8, sq: 1 }); G.glow(g, ex, ey, 12, NJ.c, 1 - k); G.streak(g, ex, ey, ex - cos(off) * (26 + 30 * G.out(k)), ey - sin(off) * (26 + 30 * G.out(k)) * 0.8, 1.5 * (1 - k), '#ffffff', 1 - k); } } } }      // 손바닥마다 등 뒤로 뚫고 나가는 기운
  q = t - p.at[last]; if (q > -0.16) { var big = p.big ? 1.08 : 0.86, z = u01((q + 0.16) / 0.16); a = q < 0.2 ? 1 : 1 - (q - 0.2) / 0.34; if (a > 0) { var d = -66 + 58 * z * z * z + (q > 0 ? 16 * G.out(q / 0.3) : 0); px = T[0] + c0 * d; py = ty + s0 * d; G.glow(g, px, py, 92 * big, NJ.d, 0.75 * a); for (j = -2; j <= 2; j++) G.streak(g, px - c0 * 110 - s0 * j * 17, py - s0 * 110 + c0 * j * 17, px - c0 * 20 - s0 * j * 15, py - s0 * 20 + c0 * j * 15, 5, j % 2 ? NJ.c : '#ffffff', 0.7 * a); g.save(); g.translate(px, py); if (c0 < -0.1) { g.rotate(an + PI); g.scale(-0.62, 1); } else { g.rotate(an); g.scale(0.62, 1); } F6.put(g, H, 0, 0, 0, big, big, a); F6.put(g, H, 0, 0, 0, big, big, a * 0.25, true); g.restore(); }
    if (q > 0) { k = q / 0.85; if (k < 1) { if (q < 0.1) G.glow(g, T[0], ty, 92, '#ffffff', (1 - q / 0.1) * 0.85); g.save(); g.translate(T[0], ty); g.rotate(an); for (j = 0; j < 4; j++) { var e = u01(k * 1.5 - j * 0.13); if (e > 0 && e < 1) { g.save(); g.translate(14 + j * 42 * G.out(k * 2), 0); g.scale(0.36, 1); G.ring(g, 0, 0, 16 + (62 + j * 12) * G.out(e), j % 2 ? NJ.w : NJ.c, 1 - e, { w: 7 * (1 - e) + 1, sq: 1 }); g.restore(); } } g.globalCompositeOperation = 'lighter'; for (j = 0; j < (V.lite ? 7 : 17); j++) { var aa = (hs(j, 2) - 0.5) * 1.3, L2 = 190 * G.out(k * 1.8) * (0.5 + 0.5 * hs(j, 3)); g.fillStyle = j % 3 ? NJ.c : '#ffffff'; g.globalAlpha = (1 - k) * 0.9; g.save(); g.rotate(aa); g.beginPath(); g.moveTo(L2 * 0.3, 0); g.lineTo(L2 * 0.8, -3.2 * (1 - k)); g.lineTo(L2, 0); g.lineTo(L2 * 0.8, 3.2 * (1 - k)); g.fill(); g.restore(); } g.restore(); G.sparks(g, T[0], ty, k, 6, NJ.w, { n: 16, r: 80, up: 0.3, len: 11, w: 1.6 }); } } }
} });
both('neji', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('neji', big, { motion: big ? '팔괘 판 위에서 손바닥을 늘려 꽂기' : '돌며 벽을 세우고 손바닥으로 치기',
    cast: function (c) { open(c).castPose(NJ.c).pose('spin', 0.4, 2).sfx('whirl').sfx('wind'); var t = F6.one(c), o = { x: c.ux, y: c.uy }; c.fx('nj_dome', { x: o.x, y: o.y, at: B.slice(), last: last, big: big, dur: last + 4 }); c.fx('nj_spin', { x: o.x, y: o.y, go: B[1], big: big, dur: B[1] + 0.1 }); c.fx('nj_palm', { x: o.x, y: o.y, tid: t.id, at: B.slice(), cnt: big ? [0, 2, 4, 8, 8, 12] : [0, 2, 4], big: big, dur: last + 0.95 }); if (K.G) K.G.buzz(c, [20, 20, 20, 20, 20]); },
    beat: function (c, i, L) { var G = K.G; if (i === 0) { c.sfx('shieldSlam').shake(0.24); if (G) G.buzz(c, 30); return; } if (!L) { c.sfx('punch').sfx('qi').shake(0.14); if (G) G.buzz(c, 18); return; } c.boom('slam').boom('qi').sfx('wind').shake(big ? 0.5 : 0.42).stop(0.1).flash(NJ.w, 0.1).wash(NJ.d, 0.07, 0.5); if (G) G.buzz(c, [90, 30, 130]); c.hits(function (x, y) { c.burst(x, y - 0.4, [NJ.c, NJ.w], 8, { spd: 90, up: 20, life: 0.4, size: 2 }); }, 2); } });
});
// ── 지라이야 (넷째 바퀴에서 다시 그림): 땅에 둥근 그림자가 커지다가 산만 한 두꺼비가 하늘에서 떨어져 철퍼덕 앉는다. 땅이 출렁 꺼지고 흰 연기가 밀려나며 물갈퀴 발자국 둘이 깊이 남는다. 각성은 그 뒤로 집채만 한 바람 구슬이 내려와 땅을 소용돌이 꼴로 갈아 낸다 ──
var JR = { smoke: '#f4f0e8', wind: '#bfe6ff', wd: '#5aa8e8', or: '#e8902a' };
function jrToad() { return F6.bake('jr_toad', 190, 150, 95, 138, function (q) {      // 큰 두꺼비 (앞을 본다): 넓은 턱과 흰 배, 툭 튀어나온 눈, 붉은 무늬, 짧은 겉옷
  function E(x, y, rx, ry, r) { q.beginPath(); q.ellipse(x, y, rx, ry, r || 0, 0, PI * 2); } var K0 = '#2c1206', sk = function (y0, y1) { return F6.lg(q, 0, y0, 0, y1, [0, '#ffb85a', 0.35, '#e88426', 0.75, '#b85412', 1, '#6e2c08']); }; q.strokeStyle = K0; q.lineWidth = 2.6;
  [-1, 1].forEach(function (s) { q.fillStyle = sk(-60, 6); q.beginPath(); q.moveTo(s * 30, -44); q.bezierCurveTo(s * 84, -66, s * 96, -22, s * 74, -8); q.lineTo(s * 88, 4); q.lineTo(s * 74, 1); q.lineTo(s * 72, 9); q.lineTo(s * 60, 2); q.lineTo(s * 50, 8); q.lineTo(s * 44, -4); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#c8381c'; E(s * 68, -36, 8, 11, s * 0.5); q.fill(); });
  q.fillStyle = sk(-124, 2); q.beginPath(); q.moveTo(-46, -2); q.bezierCurveTo(-72, -28, -74, -70, -58, -92); q.bezierCurveTo(-44, -112, 44, -112, 58, -92); q.bezierCurveTo(74, -70, 72, -28, 46, -2); q.quadraticCurveTo(0, 10, -46, -2); q.fill(); q.stroke();
  q.fillStyle = F6.lg(q, 0, -66, 0, 6, [0, '#fff6e0', 0.6, '#f0dcb0', 1, '#b89058']); q.beginPath(); q.moveTo(-36, -2); q.bezierCurveTo(-54, -26, -54, -52, -44, -62); q.quadraticCurveTo(0, -48, 44, -62); q.bezierCurveTo(54, -52, 54, -26, 36, -2); q.quadraticCurveTo(0, 7, -36, -2); q.fill(); q.lineWidth = 1.4; q.strokeStyle = '#c09a60'; for (var i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-40 + i * 3, -40 + i * 11); q.quadraticCurveTo(0, -30 + i * 11, 40 - i * 3, -40 + i * 11); q.stroke(); }
  q.strokeStyle = K0; q.lineWidth = 2.4; q.fillStyle = F6.lg(q, 0, -76, 0, 0, [0, '#4a6ab0', 1, '#1a2450']); [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(s * 64, -66); q.quadraticCurveTo(s * 40, -60, s * 34, -52); q.bezierCurveTo(s * 42, -30, s * 40, -14, s * 30, 0); q.quadraticCurveTo(s * 42, 2, s * 50, -4); q.bezierCurveTo(s * 70, -26, s * 74, -50, s * 64, -66); q.fill(); q.stroke(); }); q.strokeStyle = '#e8c04a'; q.lineWidth = 1.8; [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(s * 35.6, -51); q.bezierCurveTo(s * 43.6, -30, s * 41.6, -14, s * 32, 0); q.stroke(); });
  q.strokeStyle = K0; q.lineWidth = 2.6; q.beginPath(); q.moveTo(-62, -82); q.bezierCurveTo(-44, -66, -18, -72, 0, -70); q.bezierCurveTo(18, -72, 44, -66, 62, -82); q.stroke(); q.fillStyle = K0; E(-5, -86, 1.8, 2.4, 0.4); q.fill(); E(5, -86, 1.8, 2.4, -0.4); q.fill(); q.fillStyle = '#c8381c'; [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(s * 30, -98); q.quadraticCurveTo(s * 22, -88, s * 26, -78); q.quadraticCurveTo(s * 34, -84, s * 36, -96); q.fill(); });
  [-1, 1].forEach(function (s) { q.fillStyle = sk(-132, -92); E(s * 32, -108, 18, 17); q.fill(); q.stroke(); q.fillStyle = F6.rg(q, s * 32 - 3, -112, 1, 13, [0, '#fffce0', 0.6, '#ffe05a', 1, '#c8901a']); E(s * 32, -108, 12.6, 12); q.fill(); q.lineWidth = 1.6; q.stroke(); q.fillStyle = '#14060a'; E(s * 32, -107.4, 9, 3.4); q.fill(); q.fillStyle = '#ffffff'; E(s * 32 - 5, -113, 2.6, 2); q.fill(); q.lineWidth = 2.6; q.fillStyle = sk(-132, -104); q.beginPath(); q.arc(s * 32, -108, 17, PI * 1.08, PI * 1.92); q.quadraticCurveTo(s * 32, -115, s * 32 - 16, -113); q.fill(); });
  q.globalAlpha = 0.5; q.strokeStyle = '#ffe9b0'; q.lineWidth = 3; q.beginPath(); q.moveTo(-60, -74); q.bezierCurveTo(-60, -90, -50, -98, -44, -100); q.stroke(); q.globalAlpha = 1; q.fillStyle = '#a84a10'; [[-50, -60, 3], [52, -72, 2.6], [12, -98, 2.6], [-12, -100, 2], [-62, -30, 3], [64, -54, 2.2]].forEach(function (w) { E(w[0], w[1], w[2], w[2] * 0.8); q.fill(); });
}, 2.2); }
function jrFoot() { return F6.bake('jr_foot', 84, 66, 42, 33, function (q) {      // 깊이 팬 물갈퀴 발자국: 안은 어둡고 아래 턱은 밝다
  function pr(dy) { var T = [[-33, -12], [-13, -27], [12, -27], [33, -11]], i; q.beginPath(); q.ellipse(0, 13 + dy, 13, 13, 0, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(-12, 15 + dy); T.forEach(function (t, n) { q.lineTo(t[0], t[1] + dy); if (n < 3) q.quadraticCurveTo((t[0] + T[n + 1][0]) * 0.36, (t[1] + T[n + 1][1]) * 0.34 + dy, T[n + 1][0], T[n + 1][1] + dy); }); q.lineTo(12, 15 + dy); q.closePath(); q.fill(); T.forEach(function (t) { q.beginPath(); q.ellipse(t[0], t[1] + dy, 5.6, 5, 0, 0, PI * 2); q.fill(); }); }
  q.fillStyle = '#c8a66a'; pr(2.6); q.fillStyle = F6.lg(q, 0, -30, 0, 28, [0, '#120a04', 0.5, '#2c1c0c', 1, '#4a3218']); pr(0);
}, 2.6); }
function jrOrb() { return F6.bake('jr_orb', 130, 130, 65, 65, function (q) {      // 바람 구슬의 한 겹: 안으로 감기는 흰 결들
  q.fillStyle = F6.rg(q, 0, 0, 0, 62, [0, '#ffffff', 0.25, '#d8f2ffe0', 0.7, '#4a9ae8a0', 0.93, '#bfe6ffc0', 1, '#5aa8e800']); q.beginPath(); q.arc(0, 0, 62, 0, PI * 2); q.fill(); for (var i = 0; i < 22; i++) { var a0 = i * 2.4, r0 = 58 - 26 * hs(i, 2), j; q.beginPath(); for (j = 0; j <= 16; j++) { var z = j / 16, r = r0 * (1 - 0.72 * z), a = a0 + z * 2.3; q[j ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.strokeStyle = i % 3 ? '#ffffff' : '#2a7ad0'; q.globalAlpha = 0.35 + 0.5 * hs(i, 5); q.lineWidth = 0.8 + 2.2 * hs(i, 4); q.stroke(); }
}, 2.2); }
function jrSwirl() { return F6.bake('jr_swirl', 250, 176, 125, 88, function (q) {      // 소용돌이로 갈린 땅: 팬 골 다섯 가닥과 밀려난 흙
  q.scale(1, 0.7); q.fillStyle = F6.rg(q, 0, 0, 0, 122, [0, '#120a04f4', 0.5, '#1c1208c8', 0.85, '#1c120850', 1, '#1c120800']); q.beginPath(); q.arc(0, 0, 122, 0, PI * 2); q.fill(); for (var k = 0; k < 3; k++) for (var i = 0; i < 5; i++) { q.beginPath(); for (var j = 0; j <= 40; j++) { var z = j / 40, r = 6 + z * 112, a = i * PI * 2 / 5 - z * 3.4; q[j ? 'lineTo' : 'moveTo'](cos(a) * r + (k === 0 ? 2.4 : 0), sin(a) * r + (k === 0 ? 3 : 0)); } q.strokeStyle = ['#c8a66a', '#070402', '#5aa8e8'][k]; q.globalAlpha = [0.75, 0.95, 0.8][k]; q.lineWidth = [9, 8, 1.8][k]; q.stroke(); }
  q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F6.rg(q, 0, 0, 0, 123, [0, '#000', 0.72, '#000', 1, '#0000']); q.fillRect(-125, -126, 250, 252);
}, 2); }
X.kind('jr_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.land, on = G.io(t / 0.3) * (1 - G.io((t - p.fin - 0.6) / 1.1)), al = 1 - G.io((t - p.fin - 2) / (p.dur - p.fin - 2)), e, i, w;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.5; g.fillStyle = '#1e1206'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (q < 0) { e = u01(t / p.land); G.soft(g, x, y + 6, 20 + 74 * e * e, '#000000', 0.35 + 0.5 * e, 0.5); G.ring(g, x, y + 6, 84 - 10 * e, JR.or, 0.8 * u01(t * 5), { w: 1.6, sq: 0.55 }); G.ring(g, x, y + 6, 84 * (1 - (t * 1.9) % 1), JR.smoke, 0.5 * ((t * 1.9) % 1), { w: 1, sq: 0.55 }); return; }
  e = G.out(q / 0.12); G.soft(g, x, y + 6, 92 * e, '#140c04', 0.8 * al, 0.55); if (!p.big || q < p.fin - p.land) G.crack(g, x, y + 2, 84 * e, 6, 0.9 * al); g.save(); g.globalAlpha *= al; [-1, 1].forEach(function (s) { g.save(); g.translate(x + s * 46, y + 22); g.scale(s, 0.72); g.rotate(-0.24); F6.put(g, jrFoot(), 0, 0, 0, 0.66 * G.back(q / 0.14), null, 1); g.restore(); }); g.restore();
  w = t - p.fin; if (p.big && w > 0) { e = G.out(w / 0.3); g.save(); g.beginPath(); g.ellipse(x, y + 6, 126 * e + 2, 89 * e + 2, 0, 0, PI * 2); g.clip(); F6.put(g, jrSwirl(), x, y + 6, 0, 0.94, null, al); g.restore(); G.glow(g, x, y + 6, 110, JR.wd, al * (0.25 + 0.55 * (1 - u01(w / 1.6))), 0.6); }
} });
X.kind('jr_drop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.land, S = 0.74, z, i, a, sx = 1, sy = 1, py = y + 14; x += 0;
  if (q < 0) { z = 1 - (-q) / 0.34; if (z > 0) { py = y + 14 - (1 - z * z) * (y - v.y0 + 190); sx = 0.9; sy = 1.14; for (i = -2; i <= 2; i++) G.streak(g, x + i * 30, py - 250, x + i * 30, py - 100, 5, JR.smoke, 0.5); F6.put(g, jrToad(), x, py, 0, S * sx, S * sy, 1); } return; }
  a = 1 - u01((q - p.stay) / 0.16); var wob = V.calmN ? 0 : Math.exp(-q * 5) * cos(q * 24); sx = 1 + 0.24 * wob; sy = 1 - 0.32 * wob; if (a > 0) { F6.put(g, jrToad(), x, py, 0, S * sx, S * sy, a); }
  z = u01(q / 0.85); if (z < 1) { if (q < 0.1) G.glow(g, x, y, 110, '#ffffff', (1 - q / 0.1) * 0.6, 0.6); for (i = 0; i < 2; i++) { var e = u01(z * 1.3 - i * 0.18); if (e > 0 && e < 1) G.ring(g, x, y + 8, 46 + 110 * G.out(e), i ? JR.or : JR.smoke, (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.55 }); } G.debris(g, x, y + 8, z, 7, '#a8864e', { n: 15, r: 104, h: 46, s: 4.4, dark: '#4a3214' }); }
  z = u01(q / 1.25); if (z < 1) for (i = 0; i < (V.lite ? 6 : 11); i++) { var an = i / 11 * PI * 2 + 0.2, d = 52 + 56 * G.out(z * 1.4); G.dust(g, x + cos(an) * d, y + 12 + sin(an) * d * 0.5, z, i + 5, 0.9 * (1 - z * z), false, ['#b8b0a0', '#e4dccc', '#fffaf0']); }      // 밀려나는 먼지
  z = (q - p.stay) / 0.8; if (z > 0 && z < 1) { for (i = 0; i < 7; i++) { var an2 = i / 7 * PI * 2; G.dust(g, x + cos(an2) * 34 * G.out(z), y - 26 + sin(an2) * 26 * G.out(z), z, i + 31, 0.95 * (1 - z * z), i < 4, ['#b8b4ac', '#e8e4dc', '#ffffff']); } }      // 펑, 하고 작아진다
} });
X.kind('jr_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내려오는 바람 구슬. hit 에서 땅에 닿아 갈아 낸다
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.hit, z = u01(t / p.hit), R = (0.3 + 0.75 * G.out(z)) * (q > 0 ? 1 + 0.45 * G.out(q / 0.45) : 1), cy = q < 0 ? v.y0 - 30 + (y - 34 - v.y0 + 30) * Math.pow(z, 2.6) : y - 30, a = 1 - u01((q - 0.42) / 0.34), r = V.calmN ? 0.4 : time * 15, i, an, e; if (a > 0) { G.glow(g, x, cy, 130 * R, JR.wd, 0.7 * a); if (q < 0) G.streak(g, x, cy - 130, x, cy, 26, JR.wind, 0.5); F6.put(g, jrOrb(), x, cy, r, R, R, a); g.save(); g.translate(x, cy); g.scale(1, 0.55); F6.put(g, jrOrb(), 0, 0, -r * 1.3, R * 1.12, null, 0.55 * a, true); g.restore(); F6.put(g, jrOrb(), x, cy, r * 1.7, R * 0.55, null, 0.9 * a, true);
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 5; i++) { g.strokeStyle = i % 2 ? '#ffffff' : JR.wind; g.globalAlpha = a * 0.8; g.lineWidth = 2.6 - i * 0.3; g.beginPath(); g.ellipse(x, cy, 62 * R * (1.1 + i * 0.12), 62 * R * (0.28 + i * 0.05), 0.3 - i * 0.16, r * 0.8 + i * 1.3, r * 0.8 + i * 1.3 + 2.1); g.stroke(); } g.restore(); }
  if (q > 0) { for (i = 0; i < (V.lite ? 8 : 20); i++) { e = (q * 1.5 + hs(i, 3)) % 1; if (q - e / 1.5 > 0.5 || q - e / 1.5 < 0) continue; an = i * 2.4 + q * 9; var d = 30 + 110 * G.out(e); G.streak(g, x + cos(an - 0.35) * d * 0.8, y + 6 + sin(an - 0.35) * d * 0.44 - 26 * e, x + cos(an) * d, y + 6 + sin(an) * d * 0.55 - 30 * e, 3 * (1 - e) + 0.4, i % 3 ? JR.wind : '#ffffff', 1 - e); if (i % 2 === 0) G.debris(g, x + cos(an) * d, y - 20 * e, e, i, '#a8864e', { n: 1, r: 8, h: 20, s: 4, dark: '#4a3214' }); } e = u01(q / 0.9); if (e < 1) { G.ring(g, x, y + 6, 30 + 130 * G.out(e), JR.wind, (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.6 }); if (q < 0.12) G.glow(g, x, y - 10, 130, '#ffffff', (1 - q / 0.12) * 0.7); } }
} });
both('jiraiya', function (big, S, B) {
  var T0 = 0.5 + B[0], F0 = 0.5 + B[B.length - 1];
  K.reg('jiraiya', big, { motion: big ? '큰 두꺼비 뒤로 바람 구슬을 꽂기' : '산만 한 두꺼비를 떨어뜨리기',
    cast: function (c) { open(c).castPose(JR.or).pose('sink', 0.2, 3).sfx('runeTick'); c.fx('jr_pit', { x: c.cx, y: c.cy, land: T0, fin: F0, big: big, dur: F0 + 3.6 }); c.fx('jr_drop', { x: c.cx, y: c.cy, land: T0, stay: big ? 0.3 : 0.62, dur: T0 + 2 }); if (big) c.fx('jr_ball', { x: c.cx, y: c.cy, d: F0 - 0.34, hit: 0.34, dur: 1.5 }); if (K.G) K.G.buzz(c, 16); c.at(T0 - 0.36, function (c2) { c2.sfx('fallWhistle'); }); },
    beat: function (c, i, L) { var G = K.G;
      if (i === 0) { c.boom('slam').boom('quakeHit').sfx('hf_pop').shake(0.5).stop(0.1).flash(JR.smoke, 0.08); if (G) G.buzz(c, [90, 30, 120]); c.at(0.16, function (c2) { c2.shake(0.32); }); c.burst(c.cx, c.cy, [JR.smoke, JR.or], 10, { spd: 90, up: 50, life: 0.6, size: 3 }); if (big) c.at(0.06, function (c2) { c2.sfx('charge'); }); return; }
      c.boom('quakeHit').sfx('wind').sfx('thunder').shake(0.55).stop(0.08).flash('#ffffff', 0.09).wash(JR.wind, 0.08, 0.6); if (G) G.buzz(c, [60, 20, 60, 20, 60, 20, 120]); [0.15, 0.3, 0.45].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.34 - 0.08 * j); }); }); } });
});

})();
