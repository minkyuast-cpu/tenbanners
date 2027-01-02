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

// ── 가이 (둘째 마당에서 붓의 결로 다시 그림 · 조각 이름과 칸은 그대로): 발밑에서 김이 소용돌이쳐 오르고, 날아 찬 발끝에서 두 겹의 바람이 초승달로 벌어진다. 각성은 붉은 김이 굽이치고 지나간 칸에 열기가 남는다 ──
var mgWind = ['#07383f','#087762','#32d690','#c3ffad','#fffce1'], mgHeat = ['#560d31','#ac123b','#ff3826','#ffaf4d','#fff6ce'];
function mgSwirl(g, x, y, r, rot, C, a, w) {      // 감겨 오르는 김 한 가닥: 어두운 테 · 빛깔 · 밝은 심
  var i; g.save(); g.lineCap = 'round'; for (i = 0; i < 3; i++) { g.strokeStyle = C[[1, 2, 4][i]]; g.lineWidth = [w + 2, w, w * 0.35][i]; g.globalAlpha *= i ? 1 : a * 0.8; if (i === 1) g.globalCompositeOperation = 'lighter'; g.beginPath(); g.ellipse(x, y, r, r * 0.45, 0, rot, rot + 2.5); g.stroke(); } g.restore(); }
X.kind('mg_coil', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.cut) return; var C = p.big ? mgHeat : mgWind, i, h = V.calmN ? 0.45 : f, a = Math.min(1, f * 8), tm = G.t(V, time), n = V.lite || V.calmN ? 2 : 5; y += 5;
  G.pool(g, x, y, 21, C[2], 0.45 + 0.4 * h);
  for (i = 0; i < n; i++) { var q = (h * 1.6 + i / n) % 1, r = (16 - 9 * q) * (0.6 + 0.4 * h); mgSwirl(g, x, y - q * (p.big ? 36 : 24), r, tm * 7 + i * 2.1, C, sin(q * PI) * a, 2.6 - q); }
  if (p.big) G.fire(g, x, y, 12, 18 + 12 * h, tm, 5, 0.7 * a, [C[1], C[2], C[3]]);
} });
// 발끝에서 벌어지는 두 겹의 바람. 각성은 한 줄로 굽이치는 붉은 꼬리가 붙는다
X.kind('mg_steam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var big = p.big, C = big ? mgHeat : mgWind, calm = V.calmN, q = calm ? 1 : out(u01(p.t / 0.18)), d = p.len * q, k = calm ? 0.35 : out(f), a = fade(f, 0.32) * (calm ? 0.55 : 1), ca = cos(p.a), sa = sin(p.a), fx = x + ca * d, fy = y - 5 + sa * d, i, n = 14, R = big ? 26 : 22;
  g.save(); g.globalAlpha *= a;
  g.lineCap = 'round'; for (i = 0; i < 3; i++) { g.strokeStyle = C[[1, 2, 4][i]]; g.lineWidth = [big ? 9 : 6, big ? 6 : 4, 1.4][i] * (1 - 0.6 * f); if (i === 1) g.globalCompositeOperation = 'lighter'; g.beginPath(); for (var j = Math.floor(n * f * f); j <= n; j++) { var z = j / n, b = big ? 8 * sin(z * 8 - 5 * k) * sin(PI * z) : -4 * sin(PI * z), px = x + ca * d * z - sa * b, py = y - 5 + sa * d * z + ca * b; g[j === Math.floor(n * f * f) ? 'moveTo' : 'lineTo'](px, py); } g.stroke(); }      // 뒤부터 가늘어지는 꼬리
  g.restore();
  G.glow(g, fx, fy, R * 1.3, C[2], 0.55 * a);
  G.slash(g, fx - ca * 6, fy - sa * 6, p.a, R * (0.8 + 0.5 * k), k, C[2], { arc: 2.5, w: 0.42, stay: 0.6 }); G.slash(g, fx - ca * 16, fy - sa * 16, p.a, R * (0.55 + 0.4 * k), u01(k * 1.1), C[4], { arc: 2.1, w: 0.26, stay: 0.6 });      // 앞쪽 공기층과 뒤따르는 둘째 물결
  if (big) G.slash(g, fx + ca * 6, fy + sa * 6, p.a, R * (1.1 + 0.6 * k), k, C[3], { arc: 1.5, w: 0.3, stay: 0.5 });
  if (!calm) { G.flare(g, fx + ca * 3, fy + sa * 3, R * 0.9, C[4], u01(1 - 3 * f), p.a); if (!V.lite) G.lines(g, fx, fy, R * 0.5, R * (1.2 + k), 9, 4, C[4], 0.6 * (1 - f)); }
} });
X.kind('mg_print', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 곧게 난 발자국: 그을린 자리와 식어 가는 테
  var G = K.G; if (!G) return; var C = p.big ? mgHeat : mgWind, i, j, a = fade(f, 0.5), ca = cos(p.a), sa = sin(p.a); y += 5;
  for (i = 7, j = 0; i < p.len && i <= p.len * out(u01(p.t / 0.18)); i += 13, j++) { var o = j % 2 ? -3 : 3, px = x + ca * i - sa * o, py = y + sa * i + ca * o; G.soft(g, px, py, 5, '#120a08', 0.7 * a, 0.7); G.ring(g, px, py, 4, C[2], 0.6 * a * (1 - f), { w: 1, sq: 0.7, core: false }); }
} });
// 실제 남은 칸에서만 김을 올린다. 다시 쓰거나 쓰러져 장판이 걷히면 함께 걷힌다
X.kind('mg_haze', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, z = V.skZone[p.zid], i, x, y, q, a = fade(f, 0.88), tm;
  if (!z || z.c && z.c.u && z.c.u.dead) { p.t = p.dur; return; } if (!G) return; tm = G.t(V, time);
  for (i = 0; i < p.tiles.length; i++) { x = p.tiles[i][0] * 16 + 8; y = p.tiles[i][1] * 16 + 12; q = ((V.calmN ? 0 : p.t * 1.1) + i * 0.37) % 1;
    G.soft(g, x, y, 9, '#1a0808', 0.6 * a, 0.7); G.pool(g, x, y, 8, mgHeat[2], (0.4 + (V.calmN ? 0 : 0.3 * z.pulse)) * a);
    if (!V.lite && !V.calmN) mgSwirl(g, x, y - 2 - q * 14, 6 - 3 * q, tm * 5 + i, mgHeat, sin(q * PI) * a, 1.8); }
} });
// 모으는 기운, 날아 차는 빛줄기와 맞는 순간, 끝에 솟는 기둥, 길에 남는 그을음
X.kind('mg_aura', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var C = p.big ? mgHeat : mgWind, a = Math.min(1, f * 6) * fade(f, 0.85), tm = G.t(V, time), k = G.io(f); y += 6;
  G.pool(g, x, y, 14 + 8 * k, C[2], 0.6 * a); G.ring(g, x, y, 20 * (1 - k) + 6, C[3], (0.3 + 0.5 * k) * a, { w: 1.2 + k });
  if (p.big) G.fire(g, x, y, 13, 22 + 10 * k, tm, 3, 0.8 * a, [C[1], C[2], C[3]]); else if (!V.lite) G.lines(g, x, y - 10, 8 + 20 * (1 - k), 16 + 34 * (1 - k), 10, 3, C[4], 0.5 * k * a);
  if (!V.lite) G.embers(g, x, y, 22, 34, tm * 2.2, 7, C[3], p.big ? 9 : 5, a);
  if (f > 0.7) G.flare(g, x + p.s * 4, y - 15, 5 + 12 * (f - 0.7), '#ffffff', (f - 0.7) / 0.3, 0.4);      // 번쩍
} });
X.kind('mg_entry', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var C = p.big ? mgHeat : mgWind, t = f * p.dur, ca = cos(p.a), sa = sin(p.a), L = p.len, ex = x + ca * L, ey = y + sa * L - 4, k = G.out(t / 0.1), a = 1 - u01((t - 0.12) / 0.3), hit = t - 0.06, R = p.big ? 40 : 32, i;
  if (a > 0) { G.streak(g, x, y - 4, x + ca * L * k, y - 4 + sa * L * k, p.big ? 8 : 6, C[2], a * 0.8); G.streak(g, x + ca * L * k * 0.3, y - 4 + sa * L * k * 0.3, x + ca * L * k, y - 4 + sa * L * k, 2.6, C[4], a);
    if (!V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = C[4]; for (i = 0; i < 9; i++) { var q = hs(i, 3) * k, o = (hs(i, 5) - 0.5) * 22; g.globalAlpha = a * 0.6; g.fillRect(x + ca * L * q - sa * o - 9 * ca, y - 4 + sa * L * q + ca * o, 18 * Math.abs(ca) + 1.2, 18 * Math.abs(sa) + 1.2); } g.restore(); } }
  if (hit > 0 && hit < 0.6) { var h = hit / 0.6; G.hit(g, ex, ey, R, h, C[3], 4); G.ring(g, ex, ey + 8, R * (0.3 + 1.3 * G.out(h)), C[2], (1 - h) * (1 - h), { w: 5 * (1 - h) + 1 }); if (hit < 0.14) G.glow(g, ex, ey, R * 1.2, '#ffffff', (1 - hit / 0.14) * 0.65); if (!V.lite) { G.sparks(g, ex, ey, h, 6, C[4], { n: 12, r: R * 1.3, up: 0.7, len: 8 }); G.debris(g, ex, ey + 8, h, 8, '#8a7456', { n: 7, r: R, h: 22, s: 2.6 }); } }
  var up = u01((t - 0.14) / 0.16); if (up > 0) { var wane = u01((t - 0.5) / (p.dur - 0.5)), H = Math.max(p.big ? 130 : 70, p.big ? ey - V.cam.y + 30 : 70) * G.out(up) * (1 - 0.8 * wane); G.pillar(g, ex, ey + 8, (p.big ? 16 : 10) * (1 - 0.5 * wane), H, C[2], 0.7 * (1 - wane)); G.pillar(g, ex, ey + 8, (p.big ? 8 : 5) * (1 - 0.5 * wane), H * 0.96, C[4], 0.8 * (1 - wane)); if (!V.lite) G.embers(g, ex, ey + 8, 30, H, G.t(V, time) * 3, 9, C[3], p.big ? 12 : 6, 1 - wane); }
  var dq = u01((t - 0.06) / (p.dur - 0.06)); if (t > 0.06) G.dust(g, ex, ey + 10, dq, 11, 0.8 * (1 - dq * dq), p.big);
} });
X.kind('mg_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var C = p.big ? mgHeat : mgWind, t = f * p.dur, a = Math.min(1, t * 10) * fade(f, 0.6), ca = cos(p.a), sa = sin(p.a), L = p.len, i, n = Math.max(2, Math.round(L / 12)); y += 6;
  for (i = 0; i <= n; i++) G.soft(g, x + ca * L * i / n, y + sa * L * i / n, 10 + (i === n ? 12 : 0), '#120a08', 0.7 * a, 0.7);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = C[2]; g.globalAlpha *= 0.6 * a * (1 - u01(t / 1.4)); g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + ca * L, y + sa * L); g.stroke(); g.strokeStyle = C[4]; g.lineWidth = 1; g.stroke(); g.restore();
  G.crack(g, x + ca * L, y + sa * L - 4, p.big ? 30 : 22, 5, 0.9 * a, p.big ? C[2] : null);
} });
both('maitogai', function (big, S, B) {
  var C = big ? mgHeat : mgWind;
  function cut(c) { if (c.coil) { c.coil.cut=true; c.coil.t=c.coil.dur; } }
  K.reg('maitogai', big, { motion: big ? '붉은 김을 끌고 휜 길로 날아 차기' : '엄지를 세우고 날아 차 들어가기',
    cast: function (c) {
      open(c).dim(B[0]+.9).castPose(C[2]).pose('back', Math.max(.1,B[0]-.05),3).sfx(big ? 'fireRoar' : 'shout');
      c.o=c.e.from || [c.ux,c.uy];
      c.coil=c.fx('mg_coil',{x:c.o[0],y:c.o[1],big:big,dur:B[0],battleOnly:true});
      c.fx('mg_aura',{x:c.o[0],y:c.o[1],big:big,s:c.u && c.u.face < 0 ? -1 : 1,dur:B[0]+.04}); if (K.G) K.G.buzz(c, big ? [14,80,14,80,18] : 16);
    },
    cancel: cut,
    beat: function (c) {
      cut(c);
      var x=c.o[0], y=c.o[1], t=c.tiles[0], n=0, i;
      if (t) {
        var dx=t[0]-x, dy=t[1]-y, a=Math.atan2(dy,dx);
        for (i=0; i<c.tiles.length; i++) n=Math.max(n,(c.tiles[i][0]-x)*dx+(c.tiles[i][1]-y)*dy);
        var ln=16*Math.min(n,(c.u.x-x)*dx+(c.u.y-y)*dy)+10;
        c.fx('mg_entry',{x:x,y:y,a:a,len:ln,big:big,dur:big ? 1.5 : 1.1}); c.fx('mg_scar',{x:x,y:y,a:a,len:ln,big:big,dur:big ? 3.2 : 2.4});
        c.fx('mg_steam',{x:x,y:y,a:a,len:n*16,big:big,dur:big ? .74 : .48});
        c.fx('mg_print',{x:x,y:y,a:a,len:16*Math.min(n,(c.u.x-x)*dx+(c.u.y-y)*dy),big:big,dur:1.35});
      }
      c.boom('kick').boom('quakeHit').shake(big ? .44 : .32).stop(.06).flash('#ffffff', big ? .09 : .06).light(c.ux,c.uy,44,C[2],.8,.4);
      if (big) c.wash(C[2],.07,.5); if (K.G) K.G.buzz(c, big ? [80,40,140,40,80] : [70,30,100]); c.at(.16,function (c2) { c2.shake(big ? .26 : .16); });
      if (!c.calm) c.hits(function (x,y) { c.burst(x,y-.4,C.slice(2),c.lite ? 3 : 6,{spd:80,up:40,life:.4,size:2}); },6);
    },
    zone: function (c,e) { c.fx('mg_haze',{x:c.cx,y:c.cy,tiles:e.tiles,zid:e.zid,dur:e.dur,battleOnly:true}); }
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

// ── 카카시 (둘째 마당에서 다시 그림 · 붓은 K.G): 땅에 짚은 손에서 금이 달려가 개들이 솟고, 번개를 쥔 손이 뒤에서 꿰뚫는다. 끝에는 번개가 하늘로 빠진다 ──
var KK = { b: '#8ab8ff', d: '#3a6aff', core: '#ffffff', vio: '#b07aff', vd: '#6a2ad8', smoke: '#e8e8f0', earth: '#8a6a4a', ed: '#3a2a1c' };
function kkC(big) { return big ? [KK.vio, KK.vd] : [KK.b, KK.d]; }
// 짚은 자리의 둥근 무늬와 달려가는 땅의 금, 대상 발밑의 고리 (글자 없이 선과 점만)
X.kind('kk_seal', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 10) * fade(f, 0.7), C = kkC(p.big), tm = G.t(V, time), run = G.out(t / p.go), tx = p.qx * 16 + 8, ty = p.qy * 16 + 10, sx = x, sy = y + 4, i, n = 9;
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  G.soft(g, sx, sy, 16, '#0a0a14', 0.5, 0.6); G.ring(g, sx, sy, 11 * G.back(t / 0.14), C[0], 0.8, { w: 1.2 }); G.ring(g, sx, sy, 6.5 * G.back(t / 0.14), KK.core, 0.6, { w: 0.8, core: false });
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = C[0]; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 8; i++) { var an = i * PI / 4 + tm * 0.8; g.moveTo(sx + cos(an) * 6.5, sy + sin(an) * 3); g.lineTo(sx + cos(an) * 11, sy + sin(an) * 5.1); } g.stroke(); g.restore();
  var px = sx, py = sy, dx = tx - sx, dy = ty - sy, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;      // 달려가는 금: 흙이 들리며 나아간다
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (var pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? KK.ed : C[0]; g.lineWidth = pass ? 1.6 : 4; g.globalAlpha = a * (pass ? 0.9 : 0.35); if (!pass) g.globalCompositeOperation = 'lighter'; else g.globalCompositeOperation = 'source-over'; g.beginPath(); g.moveTo(sx, sy);
    for (i = 1; i <= n; i++) { var q = i / n; if (q > run) break; var o = i < n ? (hs(i, 4) - 0.5) * 9 : 0; g.lineTo(sx + dx * q + nx * o, sy + dy * q + ny * o); } g.stroke(); }
  g.restore();
  if (run < 1) { px = sx + dx * run; py = sy + dy * run; G.glow(g, px, py, 8, C[0], 0.8); G.debris(g, px, py, (t * 6) % 1, 3 + Math.floor(t * 6), KK.earth, { n: 4, r: 9, h: 9, s: 2 }); if (!V.lite) G.puff(g, px, py, (t * 5) % 1, 5, '#b8a890', 0.4, { n: 3, r: 8, s: 5, flat: 1 }); }
  var k = u01((t - p.go * 0.6) / (p.go * 0.4)); if (k > 0) { G.soft(g, tx, ty, 20 * k, '#0a0a14', 0.5, 0.6); G.ring(g, tx, ty, 17 * G.back(k), C[0], 0.8, { w: 1.4 }); G.ring(g, tx, ty, 23 - 6 * k, KK.core, 0.4 * k, { w: 0.8, core: false }); }
  g.restore();
} });
// 솟아오르는 개 (소환수의 등장 조각): 흙이 터지고 먼지가 인다. 몸은 View 가 밝힌다
X.kind('kk_rise', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var w = V.vu && V.vu[p.uid]; if (w && !w.gone && f < 0.25) w.alpha = 0.02;
  y += 6; G.soft(g, x, y, 11, '#1a120c', 0.6 * fade(f, 0.5), 0.55);
  if (f < 0.5) G.glow(g, x, y - 4, 9 + 8 * f, KK.smoke, (0.5 - f) * 1.2);
  G.ring(g, x, y, 4 + 13 * G.out(f), '#d8c8b0', (1 - f) * 0.8, { w: 1.4 });
  G.debris(g, x, y, f, (p.sd || 1) + 3, KK.earth, { n: 6, r: 14, h: 20, s: 2.6, dark: KK.ed });
  if (!V.lite) G.puff(g, x, y - 2, f, (p.sd || 1) + 7, '#c8b8a0', 0.55, { n: 5, r: 12, s: 6, rise: 9 });
} });
// 번개를 쥔 손: 제자리에서 모은 빛이 잔상을 끌며 대상의 뒤로 돌아가 꿰뚫는다. 꿰뚫은 뒤 번개가 하늘로 빠져나간다
X.kind('kk_bolt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, C = kkC(p.big), sd = V.calmN ? 2 : Math.floor(time * 24), tx = p.qx * 16 + 8, ty = p.qy * 16 + 2, bx = p.bx * 16 + 8, by = p.by * 16 + 2, sx = x, sy = y - 6, i;
  var dash = u01(t / 0.1), e = dash * dash, k = u01((t - 0.1) / 0.16), hold = fade(u01(t / 0.62), 0.6) * (t < 0.62 ? 1 : 0), up = u01((t - 0.3) / 0.12), wane = u01((t - 0.62) / (p.dur - 0.62));
  if (t < 0.3) { var hx = sx + (bx - sx) * e, hy = sy + (by - sy) * e - sin(PI * dash) * 10; G.streak(g, sx + (bx - sx) * Math.max(0, e - 0.6), sy + (by - sy) * Math.max(0, e - 0.6), hx, hy, 3, C[0], 0.9 * (1 - k)); if (dash < 1) { G.orb(g, hx, hy, 4, C[0], 1); G.bolt(g, sx, sy, hx, hy, C[0], 0.6, sd, { jit: 5, w: 1 }); } }
  if (dash >= 1 && t < 0.62) {      // 뒤에서 앞으로 꿰뚫는 번개의 손
    var fx2 = tx + (tx - bx) * 0.9, fy2 = ty + (ty - by) * 0.9, q = G.out(k); G.streak(g, bx, by, bx + (fx2 - bx) * q, by + (fy2 - by) * q, 4.2, C[0], hold); G.streak(g, bx, by, bx + (fx2 - bx) * q, by + (fy2 - by) * q, 1.6, KK.core, hold);
    G.orb(g, bx + (tx - bx) * Math.min(1, q * 1.2), by + (ty - by) * Math.min(1, q * 1.2), 5.5, C[0], hold);
    for (i = 0; i < (V.lite ? 3 : 6); i++) { var an = hs(i, sd) * PI * 2, r = 16 + 16 * hs(i, sd + 3); G.bolt(g, tx, ty, tx + cos(an) * r, ty + sin(an) * r * 0.75, i % 2 ? KK.core : C[0], hold * 0.9, sd + i, { jit: 4, w: 1.1, fork: 1, segs: 5 }); }
    if (k < 1) G.hit(g, tx, ty, 24, k, C[0], 4);
  }
  if (up > 0 && wane < 1) {      // 하늘로 빠지는 번개
    var top = V.cam.y - 20, hgt = (ty - top) * G.out(up); G.bolt(g, tx, ty, tx + (hs(sd, 1) - 0.5) * 14, ty - hgt, C[0], 1 - wane, sd, { jit: 9, w: 2.6 * (1 - wane * 0.6), segs: 9, fork: 3 }); G.bolt(g, tx, ty, tx + (hs(sd, 2) - 0.5) * 22, ty - hgt, KK.core, (1 - wane) * 0.8, sd + 5, { jit: 12, w: 1.1, segs: 9, fork: 2 });
    G.glow(g, tx, ty - 4, 18 + 6 * sin(time * 40), KK.core, 0.7 * (1 - wane)); G.ring(g, tx, ty + 8, 10 + 34 * G.out(u01((t - 0.3) / 0.4)), C[0], 1 - u01((t - 0.3) / 0.4), { w: 2.4 });
    if (!V.lite) G.sparks(g, tx, ty - 4, (t * 3) % 1, 5 + Math.floor(t * 3), C[0], { n: 9, r: 26, up: 1, len: 6 });
  }
} });
// 그을린 자리: 검게 탄 땅에 번개 금이 남아 튀다가 잦아든다
X.kind('kk_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.55), C = kkC(p.big), sd = V.calmN ? 2 : Math.floor(time * 9), i; y += 4;
  G.soft(g, x, y, 26, '#08080e', 0.8 * a, 0.7); G.soft(g, x, y, 15, '#040408', 0.8 * a, 0.7); G.crack(g, x, y - 4, 22, 5, 0.9 * a, C[0]);
  if (!V.lite && f < 0.7) for (i = 0; i < 2; i++) { var an = hs(i, sd) * PI * 2; G.bolt(g, x, y, x + cos(an) * 20, y + sin(an) * 11, C[0], a * (hs(i, sd + 2) > 0.45 ? 0.8 : 0), sd + i, { jit: 3, w: 0.9, segs: 4, fork: 0 }); }
  if (!V.lite) G.embers(g, x, y, 34, 30, G.t(V, time) * 1.2, 7, C[0], 5, a * 0.8);
} });
both('kakashi', function (big, S, B) {
  K.reg('kakashi', big, { motion: big ? '개들로 묶고 보랏빛 번개로 찌르기' : '닌자견을 풀고 뒤에서 번개로',
    cast: function (c) { open(c).dim(B[0] + 1).castPose(big ? KK.vio : KK.b).pose('sink', B[0], 3).sfx('swoosh').sfx('quakeHit'); var t = tgt(c); c.kk = [c.ux, c.uy];
      c.fx('kk_seal', { x: c.ux, y: c.uy, qx: t.x, qy: t.y, big: big, go: B[0], dur: B[0] + 0.9 }); if (K.G) K.G.buzz(c, 18); c.at(B[0] - 0.12, function (c2) { c2.sfx('charge'); }); },
    beat: function (c) { var t = tgt(c), C = kkC(big), o = c.kk || [c.ux, c.uy], dx = t.x - o[0], dy = t.y - o[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      c.fx('kk_bolt', { x: o[0], y: o[1], qx: t.x, qy: t.y, bx: t.x + dx / L * 0.9, by: t.y + dy / L * 0.9, big: big, dur: 1.1 }); c.fx('kk_scar', { x: t.x, y: t.y, big: big, dur: 2.6 });
      c.boom('zap').sfx('slash').shake(0.18).light(t.x, t.y, 36, C[0], 0.7, 0.4);
      c.at(0.1, function (c2) { c2.boom('thunder').shake(big ? 0.42 : 0.32).stop(0.07).flash(KK.core, 0.07); if (K.G) K.G.buzz(c2, [60, 30, 90]); c2.burst(t.x, t.y - 0.4, [C[0], KK.core], 10, { spd: 80, up: 30, life: 0.4, size: 2 }); });
      c.at(0.3, function (c2) { c2.boom('zap').shake(0.24); if (big) c2.wash(KK.vio, 0.07, 0.5); if (K.G) K.G.buzz(c2, 40); }); } });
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
// ── 사쿠라 (둘째 마당에서 다시 그림 · 붓은 K.G): 분홍빛을 모은 주먹(그림판의 금빛 주먹)이 내리꽂히고, 땅이 둥글게 겹겹이 솟구친다. 끝에는 꺼진 자리에서 흙먼지가 천천히 걷힌다 ──
var SK = { pink: '#ff8ab8', pd: '#c83a78', rock: '#8a7a6a', rl: '#b8a898', rk: '#4a3a2a', glow: '#ffd0e8', mark: '#7a4ad8' };
function skRock(g, bx, by, h, w, i) { g.fillStyle = '#1a120c'; poly(g, [bx - w - 1, by + 1, bx - w * 0.4, by - h - 1.4, bx + w * 0.5, by - h * 0.8 - 1, bx + w + 1, by + 1]); g.fillStyle = SK.rk; poly(g, [bx - w, by, bx - w * 0.4, by - h, bx + w * 0.5, by - h * 0.8, bx + w, by]); g.fillStyle = SK.rock; poly(g, [bx - w * 0.4, by - h, bx + w * 0.5, by - h * 0.8, bx + w * 0.5, by, bx - w * 0.2, by]); g.fillStyle = SK.rl; poly(g, [bx - w * 0.4, by - h, bx + w * 0.5, by - h * 0.8, bx + w * 0.2, by - h * 0.5, bx - w * 0.2, by - h * 0.6]); }
X.kind('sk_quake', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q0 = follow(V, p), x = q0[0], y = q0[1] + 6, t = f * p.dur, a = fade(f, 0.7), i, j, t0 = p.at[0];
  if (t < t0) return; g.save(); g.globalAlpha *= a;
  var R0 = 46 * p.sz; G.soft(g, x, y, R0 * 1.25 * G.out((t - t0) / 0.3), '#140c08', 0.75, 0.8); G.soft(g, x, y, R0 * 0.5, '#080404', 0.8, 0.8);      // 꺼진 자리
  G.crack(g, x, y - 4, R0 * (0.4 + 0.6 * G.out((t - t0) / 0.4)), 4, 0.95, SK.pink); G.glow(g, x, y, R0 * 0.5, SK.pink, 0.45 * (1 - u01((t - t0) / 1.2)), 0.8);
  for (j = 1; j < p.n; j++) { var q = u01((t - p.at[j]) / 0.28); if (q <= 0) continue; var R = (14 + j * 15) * p.sz, al = 1 - u01((t - p.at[j] - 0.35) / 0.6), n = 6 + j * 2; if (al <= 0) continue;
    G.ring(g, x, y, R * (0.8 + 0.3 * G.out(q)), SK.pink, (1 - q) * 0.8, { w: 2.4, sq: 0.8 });
    g.save(); g.globalAlpha *= al; for (i = 0; i < n; i++) { var an = (i + 0.5 * (j % 2)) / n * PI * 2, bx = x + cos(an) * R, by = y + sin(an) * R * 0.8; if (sin(an) > 0.2) continue; skRock(g, bx, by, (6 + 5 * hs(i, j)) * sin(Math.min(1, q * 1.2) * PI * 0.5 + (q > 0.8 ? 0 : 0)) * p.sz * (1 - 0.35 * u01((t - p.at[j] - 0.4) / 0.8)), 4 + 2 * hs(i, j + 3), i); } g.restore(); }      // 둥글게 솟는 바위 (뒤쪽 반)
  g.restore();
} });
X.kind('sk_front', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 앞쪽 반의 바위, 튀는 돌, 흙먼지 (몸 앞에 그린다)
  var G = K.G; if (!G) return; var q0 = follow(V, p), x = q0[0], y = q0[1] + 6, t = f * p.dur, a = fade(f, 0.7), i, j, last = p.at[p.n - 1];
  g.save(); g.globalAlpha *= a;
  for (j = 1; j < p.n; j++) { var q = u01((t - p.at[j]) / 0.28); if (q <= 0) continue; var R = (14 + j * 15) * p.sz, al = 1 - u01((t - p.at[j] - 0.35) / 0.6), n = 6 + j * 2; if (al <= 0) continue;
    g.save(); g.globalAlpha *= al; for (i = 0; i < n; i++) { var an = (i + 0.5 * (j % 2)) / n * PI * 2, bx = x + cos(an) * R, by = y + sin(an) * R * 0.8; if (sin(an) <= 0.2) continue; skRock(g, bx, by, (6 + 5 * hs(i, j)) * sin(Math.min(1, q * 1.2) * PI * 0.5) * p.sz * (1 - 0.35 * u01((t - p.at[j] - 0.4) / 0.8)), 4 + 2 * hs(i, j + 3), i); } g.restore();
    if (q < 1 && !V.lite) G.debris(g, x, y, q, j + 5, SK.rock, { n: 6, r: R * 1.2, h: 22, s: 2.8, dark: SK.rk }); }
  var dq = u01((t - last) / 1.4); if (t > last && dq < 1) { G.dust(g, x, y, dq, 9, 0.65 * (1 - dq * dq), false); G.dust(g, x - 26 * p.sz, y + 4, u01(dq * 1.1), 12, 0.7 * (1 - dq * dq), false); G.dust(g, x + 28 * p.sz, y - 2, u01(dq * 1.1), 15, 0.7 * (1 - dq * dq), false); }
  g.restore();
} });
// 내리꽂는 주먹: 그림판의 금빛 주먹을 아래로 돌려 쓴다 (없으면 분홍 빛줄기만). 모으는 빛 → 내리침 → 분홍 섬광
X.kind('sk_fist', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q0 = follow(V, p), x = q0[0], y = q0[1] - 2, t = f * p.dur, ch = u01(t / p.go), hit = t - p.go, im = DS.blImg ? DS.blImg('fx-palmwind') : null, i;
  if (hit < 0) { var hx = p.hx * 16 + 8, hy = p.hy * 16 - 2 - (p.big ? 10 * ch : 0); G.orb(g, hx, hy, 1.5 + 4 * ch, SK.pink, 0.5 + 0.5 * ch); if (!V.lite) G.lines(g, hx, hy, 4 + 14 * (1 - ch), 9 + 24 * (1 - ch), 8, 3, SK.glow, 0.6 * ch); if (p.big) G.flare(g, hx, hy - 12, 5 + 3 * ch, SK.mark, ch, PI / 4); }
  var dz = u01((t - p.go + 0.1) / 0.1), e = dz * dz, a = hit < 0.12 ? 1 : Math.max(0, 1 - (hit - 0.12) / 0.16), sz = p.big ? 46 : 38;
  if (dz > 0 && a > 0) { var fy = y - 70 * (1 - e) - 6; G.streak(g, x, fy - 56, x, fy - 8, 7, SK.pink, 0.8 * a); g.save(); g.globalAlpha *= a; g.translate(x, fy); g.rotate(PI / 2); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, -sz * 0.6, -sz * 0.37, sz, sz * 117 / 157); } g.restore(); G.glow(g, x, fy + 8, 16, SK.pink, 0.7 * a); }
  if (hit >= 0 && hit < 0.6) { var k = hit / 0.6; G.hit(g, x, y + 2, p.big ? 34 : 28, k, SK.pink, 5); G.ring(g, x, y + 6, 10 + 50 * G.out(k), SK.glow, (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 }); if (hit < 0.14) G.glow(g, x, y, 40, '#ffffff', (1 - hit / 0.14) * 0.7); if (!V.lite) G.sparks(g, x, y, k, 7, SK.glow, { n: 12, r: 40, up: 0.8, len: 8 }); }
} });
both('sakura', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('sakura', big, { motion: big ? '무늬를 풀고 두 주먹으로 땅을 꺼뜨리기' : '주먹으로 땅을 둥글게 가르기',
    cast: function (c) { open(c).dim(last + 0.8).castPose(SK.pink).pose('rise', Math.max(0.1, B[0] - 0.05), big ? 6 : 3).sfx(big ? 'charge' : 'punch'); var t = tgt(c), o = { tid: t.id, lx: t.x, ly: t.y, n: B.length, at: B.slice(), sz: big ? 1.25 : 1.05, big: big, dur: last + 2.4 };
      c.fx('sk_quake', o); c.fx('sk_front', { tid: t.id, lx: t.x, ly: t.y, n: B.length, at: B.slice(), sz: o.sz, dur: last + 2.4 }); c.fx('sk_fist', { tid: t.id, lx: t.x, ly: t.y, hx: c.ux + (t.x < c.ux ? -0.4 : 0.4), hy: c.uy, go: B[0], big: big, dur: B[0] + 0.62 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; c.boom(i ? 'quakeHit' : 'slam').shake(i ? (L ? 0.32 : 0.22) : (big ? 0.5 : 0.42)).stop(i ? 0.02 : 0.08).light(t.x, t.y, 40, SK.pink, i ? 0.4 : 0.8, 0.3); if (!i) c.flash('#ffffff', 0.08).wash(SK.pink, 0.06, 0.4); if (G) G.buzz(c, i ? 28 : [80, 30, 110]);
      c.burst(t.x, t.y, [SK.rock, SK.rk, SK.pink], i ? 6 : 12, { spd: 80, up: 70, grav: 160, life: 0.6, size: 3 }); } });
});

// ── 네지 (둘째 마당에서 다시 그림 · 붓은 K.G): 팽이처럼 돌아 푸른 차크라 지붕이 서고, 손바닥(그림판의 금빛 손바닥)이 둘, 넷, 여덟으로 늘어 꽂힌다. 발밑의 팔괘 무늬는 글자 없이 선과 점만 ──
var NJ = { b: '#8ad8ff', bd: '#2a5a9a', core: '#f0f8ff', dk: '#1a2a4a' };
X.kind('nj_dome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = V.calmN ? u01(t / 0.2) : G.back(t / 0.2), a = Math.min(1, t * 10) * fade(f, 0.8), R = p.r * e, tm = G.t(V, time), i, j; y += 6;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 1.3, '#08101c', 0.6, 0.8); G.glow(g, x, y, R, NJ.bd, 0.35, 0.8);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
  for (var pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? NJ.core : NJ.b; g.lineWidth = pass ? 0.7 : 2; g.globalAlpha = a * (pass ? 0.9 : 0.55); g.beginPath();
    for (j = 1; j <= 3; j++) for (i = 0; i <= 8; i++) { var an = i / 8 * PI * 2 + PI / 8 + (p.big ? tm * 0.15 * (j % 2 ? 1 : -1) : 0), rr = R * 0.36 * j; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + sin(an) * rr * 0.8); }
    for (i = 0; i < 8; i++) { var b = i / 8 * PI * 2 + PI / 8; g.moveTo(x + cos(b) * R * 0.36, y + sin(b) * R * 0.29); g.lineTo(x + cos(b) * R * 1.08, y + sin(b) * R * 0.86); } g.stroke(); }
  g.restore();
  for (i = 0; i < 8; i++) { var c2 = i / 8 * PI * 2; G.glow(g, x + cos(c2) * R * 0.9, y + sin(c2) * R * 0.72, 3 + 1.5 * sin(tm * 4 + i), NJ.core, 0.8); }      // 여덟 점
  g.restore();
} });
X.kind('nj_spin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 도는 차크라 지붕: 둥근 빛의 껍질과 바람 줄. 멈출 때 바깥으로 터진다
  var G = K.G; if (!G) return; var t = f * p.dur, spin = 1 - u01((t - p.tq) / 0.12), e = G.out(t / 0.15), R = p.r * e, rot = V.calmN ? 0 : time * 13, i, out2 = t - p.tq; y -= 4;
  if (spin > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= spin; var gr = g.createRadialGradient(x, y - R * 0.2, R * 0.2, x, y - R * 0.2, R); gr.addColorStop(0, '#8ad8ff00'); gr.addColorStop(0.75, '#8ad8ff30'); gr.addColorStop(1, '#8ad8ffa0'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y - R * 0.2, R, R * 0.9, 0, 0, PI * 2); g.fill();
    g.lineCap = 'round'; for (i = 0; i < 6; i++) { g.strokeStyle = i % 2 ? NJ.core : NJ.b; g.lineWidth = i % 2 ? 1.2 : 2.4; g.globalAlpha = spin * (0.5 + 0.4 * (i % 2)); g.beginPath(); g.ellipse(x, y - R * 0.2 + (i - 2.5) * R * 0.22, R * Math.sqrt(Math.max(0.05, 1 - Math.pow((i - 2.5) / 3.2, 2))), R * 0.2, 0, rot + i * 1.1, rot + i * 1.1 + 2.4); g.stroke(); } g.restore();
    if (!V.lite) G.embers(g, x, y + R * 0.6, R * 1.8, R * 1.6, G.t(V, time) * 2.4, 5, NJ.b, 9, spin); }
  if (out2 > 0 && out2 < 0.5) { var k = out2 / 0.5; G.ring(g, x, y + 8, R * (0.9 + 0.8 * G.out(k)), NJ.b, (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 }); G.lines(g, x, y, R * 0.8, R * (1.2 + 0.6 * k), 14, 3, NJ.core, (1 - k) * 0.6, 0.8); }
} });
// 손바닥 한 묶음: n 개가 대상 둘레의 제 자리에서 차례로 꽂힌다. fin 이면 큰 손바닥 하나와 혈자리의 빛
X.kind('nj_palm', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q0 = follow(V, p), x = q0[0], y = q0[1] - 6, im = DS.blImg ? DS.blImg('fx-palmwind') : null, i, n = p.n, t = f * p.dur;
  for (i = 0; i < n; i++) { var d0 = n > 1 ? i / n * (p.dur - 0.22) : 0, q = u01((t - d0) / 0.22); if (q <= 0 || q >= 1) continue; var an = p.fin ? p.an : p.an + (hs(i, p.sd) - 0.5) * 2.4, px = x + (p.fin ? 0 : (hs(i, p.sd + 3) - 0.5) * 16), py = y + (p.fin ? 0 : (hs(i, p.sd + 5) - 0.5) * 14), sz = p.fin ? 34 : 17, th = G.out(q * 2.4), d = (p.fin ? 30 : 20) * (1 - th) + 5, a = q < 0.5 ? 1 : (1 - q) * 2, hx = px - cos(an) * d, hy = py - sin(an) * d;
    G.streak(g, hx - cos(an) * (p.fin ? 30 : 16), hy - sin(an) * (p.fin ? 30 : 16), hx, hy, p.fin ? 5 : 2.6, NJ.b, a * 0.8);
    if (im) { g.save(); g.globalAlpha *= a; g.translate(hx, hy); g.rotate(an + PI / 2); g.imageSmoothingEnabled = true; g.drawImage(im, 186, 0, 93, 159, -sz * 0.29, -sz * 0.5, sz * 0.585, sz); g.restore(); }
    G.glow(g, hx, hy, sz * 0.5, NJ.b, 0.6 * a);
    if (q > 0.3) { var k = (q - 0.3) / 0.7; G.ring(g, px, py, (p.fin ? 10 : 4) + (p.fin ? 34 : 12) * G.out(k), NJ.core, (1 - k) * (1 - k), { w: p.fin ? 3 : 1.4, sq: 1 }); G.glow(g, px, py, p.fin ? 22 : 9, NJ.core, (1 - k) * 0.8); if (p.fin && !V.lite) G.sparks(g, px, py, k, 5, NJ.b, { n: 12, r: 38, up: 0.5, len: 8 }); } }
  if (p.fin) { var fq = u01((t - 0.1) / (p.dur - 0.1)); for (i = 0; i < 8; i++) { var pa = i / 8 * PI * 2 + 0.3, pr = 6 + 5 * hs(i, 7), bq = u01(fq * 2 - i * 0.08); if (bq > 0 && bq < 1) G.flare(g, x + cos(pa) * pr, y + sin(pa) * pr * 1.3, 5, NJ.core, 1 - bq, pa); } }
} });
both('neji', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('neji', big, { motion: big ? '팔괘 무늬 위에서 손바닥을 늘려 꽂기' : '팽이처럼 돌아 벽을 세우고 손바닥',
    cast: function (c) { open(c).dim(last + 0.8).castPose(NJ.b).pose('spin', B[1] - 0.05, 1).sfx('cle_pulse').sfx('wind'); c.fx('nj_dome', { x: c.ux, y: c.uy, r: big ? 46 : 38, big: big, dur: last + (big ? 2.6 : 1.8) }); c.fx('nj_spin', { x: c.ux, y: c.uy, r: big ? 40 : 34, tq: B[1] - 0.08, dur: B[1] + 0.5 }); if (K.G) K.G.buzz(c, [12, 40, 12, 40, 12]); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G, an = Math.atan2(t.y - c.uy, t.x - c.ux); if (i === 0) { c.sfx('whirl').shake(0.18).light(c.ux, c.uy, 40, NJ.b, 0.6, 0.4); c.ring(c.ux, c.uy + 0.3, 36, NJ.b, { dur: 0.4, w: 2 }); return; }
      var n = L ? 1 : big ? Math.min(8, 1 << i) : 1; c.fx('nj_palm', { tid: t.id, lx: t.x, ly: t.y, n: c.lite ? Math.min(n, 3) : n, an: an, sd: i, fin: L, dur: L ? 0.6 : Math.min(0.34, (B[i + 1] - B[i]) + 0.16) });
      c.sfx(L ? 'slam' : 'punch').shake(L ? 0.42 : 0.14).stop(L ? 0.08 : 0.02).light(t.x, t.y, 34, NJ.b, L ? 0.8 : 0.5, 0.25).lunge(); if (G) G.buzz(c, L ? [70, 30, 110] : 18);
      if (L) { c.boom('quakeHit').flash(NJ.core, 0.08); c.burst(t.x, t.y - 0.5, [NJ.b, NJ.core], 12, { spd: 90, up: 30, life: 0.5, size: 2 }); } } });
});

// ── 지라이야 (둘째 마당에서 다시 그림 · 붓은 K.G): 땅의 둥근 무늬에서 흰 연기가 피고, 큰 두꺼비(소환수 그림)가 하늘에서 떨어진다. 각성은 그 위에서 큰 바람 구슬을 꽂아 바람 기둥이 솟는다 ──
var JR = { smoke: '#f4f0e8', sd: '#b8b4ac', sk: ['#9a968e', '#d8d4cc', '#f8f6f0'], wind: '#bfe6ff', wd: '#5aa8e8', oil: '#6a4a1a', or: '#e8902a' };
X.kind('jr_drop', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var x = p.lx * 16 + 8, y = p.ly * 16 + 8, t = f * p.dur, q = u01(t / p.land), tm = G.t(V, time), i, cv = null;
  if (q < 1) {      // 떨어지는 큰 두꺼비: 그림자가 커지고, 몸이 길게 늘어났다가 닿는다
    G.soft(g, x, y + 2, 34 * (0.3 + 0.7 * q), '#000000', 0.25 + 0.4 * q, 0.42);
    G.ring(g, x, y + 2, 36 * G.out(t / 0.3), JR.or, 0.6 * (1 - q * 0.5), { w: 1.2 }); if (!V.lite) G.ring(g, x, y + 2, 36 * (1 - (t * 2.4) % 1), JR.smoke, 0.35 * ((t * 2.4) % 1), { w: 0.9, core: false });
    try { cv = DS.spriteCanvas('sk2_jr_toad', null, { hd: 1, flip: p.fl }); } catch (e) {}
    var top = V.cam.y - 50, cy = top + (y - 12 - top) * q * q, w = 46, sx = 1 - 0.12 * q, sy = 1 + 0.2 * q;
    G.streak(g, x, cy - 70, x, cy - 6, 9, JR.smoke, 0.5 * q); 
    if (cv) { g.save(); g.globalAlpha *= Math.min(1, q * 4); g.imageSmoothingEnabled = true; g.drawImage(cv, x - w * sx / 2, cy - w * sy * 0.62, w * sx, w * sy); g.restore(); }
    else { g.save(); g.translate(x, cy); g.fillStyle = JR.or; g.beginPath(); g.ellipse(0, 0, 20, 14, 0, 0, PI * 2); g.fill(); g.restore(); }
  }
  var s = u01((t - p.land) / 1.1); if (t >= p.land && s < 1) {      // 하얀 연기: 세 겹 덩이가 크게 일어 천천히 걷힌다
    var k = G.out(s * 2.5); if (s < 0.25) { G.glow(g, x, y - 6, 30 + 40 * s, '#ffffff', (0.25 - s) * 2.6); G.ring(g, x, y + 4, 12 + 60 * G.out(s / 0.25), JR.smoke, 1 - s / 0.25, { w: 4 * (1 - s / 0.25) + 1 }); }
    G.dust(g, x, y + 2, s, 11, 0.8 * (1 - s * s), true, JR.sk); for (i = 0; i < (V.lite ? 2 : 4); i++) { var an = i * PI / 2 + 0.6; G.dust(g, x + cos(an) * 26 * k, y + 2 + sin(an) * 12 * k, u01(s * 1.15), 21 + i, 0.8 * (1 - s * s), false, JR.sk); }
    if (!V.lite && s < 0.5) G.debris(g, x, y + 2, s * 2, 7, '#8a7456', { n: 8, r: 36, h: 24, s: 2.8 });
  }
} });
// 큰 바람 구슬: 두꺼비 머리 위에서 내리꽂힌다. 도는 흰 줄, 퍼지는 고리, 화면 위 끝까지 솟는 바람 기둥
X.kind('jr_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = 1 - u01((t - 0.5) / (p.dur - 0.5)), k = G.back(t / 0.14), r = (12 + 16 * G.out(t / 0.4)) * k, rot = V.calmN ? 0 : time * 13, i, tm = G.t(V, time), cy = y - 14, top = V.cam.y - 30;
  var up = u01((t - 0.06) / 0.2), H = Math.max(120, y - top) * G.out(up) * (1 - 0.7 * (1 - a));
  G.pillar(g, x, y + 4, 15 * a + 4, H, JR.wd, 0.55 * a); G.pillar(g, x, y + 4, 8 * a + 2, H * 0.96, JR.wind, 0.8 * a);
  if (!V.lite && H > 20) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 1.2; g.lineCap = 'round'; g.globalAlpha *= 0.8 * a; g.beginPath(); for (i = 0; i < 2; i++) { var on = false, j; for (j = 0; j <= 16; j++) { var yy = j / 16 * H, an = yy * 0.09 - tm * 11 + i * PI; if (cos(an) < -0.2) { on = false; continue; } var px = x + sin(an) * (12 - 6 * yy / H), py = y + 4 - yy; if (on) g.lineTo(px, py); else { g.moveTo(px, py); on = true; } } } g.stroke(); g.restore(); }
  G.glow(g, x, cy, r * 2.2, JR.wd, 0.55 * a); G.orb(g, x, cy, r * 0.85, JR.wind, a);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 4; i++) { g.strokeStyle = i % 2 ? '#ffffff' : JR.wind; g.globalAlpha = a; g.lineWidth = 2; g.beginPath(); g.arc(x, cy, r * (0.35 + i * 0.2), rot + i * 1.6, rot + i * 1.6 + 2.4); g.stroke(); } g.restore();
  G.ring(g, x, y + 4, r * (0.6 + 2.4 * G.out(t / 0.55)), JR.wind, (1 - u01(t / 0.55)) * 0.9, { w: 3 }); if (t > 0.1) G.ring(g, x, y + 4, r * (0.4 + 1.9 * G.out((t - 0.1) / 0.55)), '#ffffff', (1 - u01((t - 0.1) / 0.55)) * 0.7, { w: 1.6 });
  if (!V.lite) { G.lines(g, x, cy, r * 1.3, r * 3, 14, 6, '#ffffff', 0.5 * (1 - u01(t / 0.45)), 0.7); G.sparks(g, x, cy, u01(t / 0.7), 9, JR.wind, { n: 12, r: 46, up: 0.5, len: 8 }); }
} });
// 자국: 내려앉은 자리의 금과 옅은 그늘
X.kind('jr_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var a = Math.min(1, f * p.dur * 10) * fade(f, 0.6); G.soft(g, x, y + 2, 38, '#140c06', 0.6 * a, 0.7); G.crack(g, x, y - 2, 34, 6, 0.9 * a); } });
both('jiraiya', function (big, S, B) {
  var T0 = 0.5 + B[0];
  K.reg('jiraiya', big, { motion: big ? '두꺼비 위에서 바람 구슬을 꽂기' : '큰 두꺼비를 떨어뜨리기',
    cast: function (c) { open(c).dim(0.5 + B[B.length - 1] + 0.8).castPose(JR.or).pose('sink', 0.2, 3).sfx('magic'); c.fx('jr_drop', { lx: c.cx, ly: c.cy, land: T0, fl: c.cx < c.ux, dur: T0 + 1.7 }); if (K.G) K.G.buzz(c, 16); c.at(T0 - 0.3, function (c2) { c2.sfx('wind'); }); },
    beat: function (c, i, L) { var G = K.G;
      if (i === 0) { c.fx('jr_pit', { x: c.cx, y: c.cy, dur: 3 }); c.boom('slam').boom('quakeHit').sfx('hf_pop').shake(0.38).stop(0.07).flash(JR.smoke, 0.07).light(c.cx, c.cy, 50, JR.or, 0.5, 0.4); if (G) G.buzz(c, [70, 30, 100]); c.at(0.18, function (c2) { c2.shake(0.18); }); c.burst(c.cx, c.cy, [JR.smoke, JR.or], 10, { spd: 80, up: 50, life: 0.6, size: 3 }); if (big) c.at(B[1] - B[0] - 0.25, function (c2) { c2.sfx('charge'); }); return; }
      c.fx('jr_ball', { x: c.cx, y: c.cy, dur: 1.2 }); c.boom('quakeHit').sfx('wind').sfx('thunder').shake(0.46).stop(0.08).flash('#ffffff', 0.09).wash(JR.wind, 0.08, 0.6).light(c.cx, c.cy, 50, JR.wind, 0.8, 0.5); if (G) G.buzz(c, [80, 40, 150, 40, 90]);
      [0.15, 0.3].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.26 - 0.08 * j); }); }); c.burst(c.cx, c.cy, [JR.wind, '#ffffff'], 12, { spd: 100, up: 40, life: 0.5, size: 2 }); } });
});

})();
