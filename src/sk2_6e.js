// 필살기 대개편 (sk2) 6번 몫의 다섯째 묶음. 만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-6.json
//   선덕여왕 설치(첨성대) · 검은 공책 둘(라이토 표식 · 류크 속임수) · 달빛 둘(세일러 문 연쇄 · 새턴 반격) · 프랑스 둘(잔 다르크 북돋움 · 나폴레옹 설치)
//   · 짱구 분신 · 계백 군단 · 퀴리 진 · 항우 휩쓸기 · 타쿠미 돌파
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function hero(id, spec) { K.hero(id, spec); var w = DS.WI && DS.WI[id]; if (w && w.sk) { w.sk.name = spec.base.name; if (w.sk.aw) w.sk.aw.name = spec.aw.name; } return spec; }      // 새 이름을 위인 표에도
function D(m, b, o) { var e = { t: 'dmg', m: m }; if (b) e.b = b; if (o) for (var k in o) e[k] = o[k]; return e; }
function nD(n, m, b0, o) { var a = []; for (var i = 0; i < n; i++) a.push(D(m, b0 + i, o)); return a; }
var MG = { type: 'magic' }, MA = { type: 'magic', stat: 'atk' };

// ═════════ 영웅만의 상태 ═════════
// 류크: 사과가 떨어진 자리의 적마다 굴림 한 번. 셋에 둘은 날개 그림자가 덮쳐 마법 피해를 더 주고, 셋에 하나는 사과를 먹느라 아무 일도 없다
K.state('ry_shadow', { every: 0.1,
  tick: function (sim, v, st) {
    if (st.n) return; st.n = 1;
    var by = sim.byId[st.by]; if (by && !by.dead && sim.rand() >= 1 / 3) { K.deal(sim, by, v, sim.calc(by, v, st.e.m || 1, 'magic'), 'magic'); }
    K.off(sim, v, 'ry_shadow', 'off');
  } });

// ═════════ 소환수 ═════════
K.pet('sd_tower', { size: 1.6, name: '첨성대', base: 'm_sister', sprite: 'sk2_sd_tower', still: 1, idle: 1, hp: 1.4, pulse: { every: 3, first: 1, r: 3, aid: [{ t: 'heal', m: 0.14 }] }, c: ['#e8d8b0', '#5a4a3a', '#bfe0ff'] });
K.pet('sd_tower2', { size: 1.6, name: '첨성대', base: 'm_sister', sprite: 'sk2_sd_tower', still: 1, idle: 1, hp: 1.5, pulse: { every: 3, first: 1, r: 3, aid: [{ t: 'cleanse' }, { t: 'buff', s: 'def', p: 15, dur: 3.5 }] }, c: ['#e8d8b0', '#5a4a3a', '#bfe0ff'] });
K.pet('jn_flag', { name: '꽂은 깃발', base: 'm_sister', sprite: 'sk2_jn_flag', still: 1, idle: 1, hp: 1.2, pulse: { every: 1, first: 0.3, r: 3, aid: [{ t: 'cleanse' }] }, c: ['#f4f4f8', '#3a5ab8', '#ffe07a'] });
K.pet('np_cannon', { size: 1.4, name: '대포', base: 'm2_ballista', sprite: 'sk2_np_cannon', still: 1, hp: 0.8, over: { rng: [2, 6] }, c: ['#3a3a44', '#6a4a2a', '#ff8a2a'] });
K.pet('jj_clone', { name: '장난꾸러기 가짜', base: 'm_sword', sprite: 'sk2_jj_clone', idle: 1, hp: 0.7, taunt: { r: 2, dur: 2, every: 2 }, c: ['#e8302a', '#ffd23a', '#ffe0c0'] });
K.pet('gb_squad', { name: '결사대 병사', base: 'm_sword', sprite: 'sk2_gb_squad', hp: 0.9, c: ['#2a2a34', '#c8303a', '#c8ccd4'] });

// ═════════ 기술 ═════════
// 선덕여왕: 첨성대를 세워 별빛을 모은다. 탑은 남아 3초마다 둘레 아군을 고치고, 아군은 다가오는 공격 하나를 피한다
hero('seondeok', { arch: 'turret', c: ['#bfe0ff', '#2a2a5a', '#ffe07a'],
  base: { name: '별을 읽는 탑', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'sun', beats: [0.5, 1.0],
    eff: [{ t: 'heal', m: 0.42 }, { t: 'wDodge', n: 1, ctr: 0, dur: 15, to: 'ally' }, { t: 'heal', m: 0.42, b: 1 }, { t: 'wPet', pet: 'sd_tower', n: 1, dur: 12, k: 0.5, kh: 1.2, kd: 1.2, b: 1 }],
    desc: '하늘을 올려다보자 둘레에 돌탑 첨성대가 솟는다. 별빛이 두 번 쏟아져 모든 아군을 마공의 85%만큼 회복. 15초 안에 오는 공격 하나를 피하게 한다. 탑은 12초 남아 3초마다 둘레 3칸 아군을 고친다.' },
  aw: { name: '별자리의 여왕', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'sun', beats: [0.4, 0.75, 1.1, 1.45, 1.8],
    eff: [{ t: 'heal', m: 0.22 }, { t: 'cleanse' }, { t: 'heal', m: 0.26, b: 1 }, { t: 'heal', m: 0.29, b: 2 }, { t: 'heal', m: 0.33, b: 3 }, { t: 'heal', m: 0.36, b: 4 }, { t: 'wDodge', n: 2, ctr: 0, dur: 18, to: 'ally', b: 4 }, { t: 'wPet', pet: 'sd_tower2', n: 1, dur: 16, k: 0.5, kh: 1.3, kd: 1.3, b: 4 }],
    desc: '탑 꼭대기에 별자리가 이어지고 별빛이 다섯 번 점점 크게 내린다. 마공의 145%만큼 회복, 상태 이상을 푼다. 18초 안의 공격 둘을 피하게 한다. 탑은 16초 남아 3초마다 둘레 아군의 나쁜 상태를 걷고 방어를 올린다.' } });

// 라이토: 검은 공책에 적어 두면 머리 위 모래시계가 다 떨어질 때 무너진다. 각성은 둘의 이름을 적는다
hero('light', { arch: 'mark', c: ['#c8102a', '#0a0a0a', '#f4f0e0'],
  base: { name: '데스노트', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.5],
    eff: [D(1.0, 0, MG), { t: 'wDoom', m: 2.3, dur: 4, type: 'magic' }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '검은 공책을 펼쳐 펜을 놀린다. 5칸 안 적 하나 머리 위에 모래시계가 뜨고, 적을 때 마법 100%. 4초 뒤 모래가 다 떨어지면 가슴을 쥐고 무너진다 (230%). 게이지 −60, 8초 느리게.' },
  aw: { name: '계획대로', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.5, 0.9],
    eff: [D(1.1, 0, { type: 'magic', drain: 0.3 }), { t: 'wDoom', m: 1.8, dur: 5, type: 'magic' }, { t: 'gauge', v: -80 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'wDoom', m: 0.35, dur: 5.5, type: 'magic', to: 'foe', r: 1, at: 'tgt', b: 1 }],
    desc: '공책의 쪽이 넘어가며 적 하나와 곁의 적 머리 위에 모래시계가 뜬다. 적을 때 110% (준 피해의 30% 회복), 게이지 −80, 공격 −30% (10초). 5초 뒤 첫 적은 180%, 곁의 적은 35%로 무너진다.' } });

// 류크: 공책에 끄적이고 사과를 던진다. 사과가 떨어진 자리에 날개 그림자가 덮치는데, 셋에 하나는 사과를 먹느라 그냥 지나간다
hero('ryuk', { arch: 'trick', c: ['#2a2a34', '#0a0a0a', '#e8302a'],
  base: { name: '사신의 공책', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.6 }, beats: [0.1],
    eff: [D(1.6, 0, MG), { t: 'wState', s: 'ry_shadow', dur: 0.5, m: 1.4, half: 0 }, { t: 'status', s: 'mark', dur: 12, p: 25 }, { t: 'gauge', v: -30 }],
    desc: '검은 날개를 펴고 공책에 끄적인 뒤 사과 하나를 던진다. 2~6칸 땅에 사과가 떨어지면 둘레 2칸에 마법 160%, 표식(+25%, 12초), 게이지 −30. 셋에 둘은 날개 그림자가 덮쳐 140% 더, 셋에 하나는 사과만 먹는다.' },
  aw: { name: '사과 값', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.6 }, beats: [0.1, 0.55],
    eff: [D(1.0, 0, MG), { t: 'wState', s: 'ry_shadow', dur: 0.5, m: 1.0, half: 0 }, D(1.0, 1, MG), { t: 'wState', s: 'ry_shadow', dur: 0.5, m: 1.0, half: 0, b: 1 }, { t: 'status', s: 'mark', dur: 14, p: 30, b: 1 }, { t: 'gauge', v: -40, b: 1 }, { t: 'buff', s: 'def', p: -25, dur: 12, b: 1 }],
    desc: '사과 셋을 저글링하다 하나는 먹고, 둘을 차례로 떨어뜨린다. 사과마다 둘레 2칸 마법 100%, 셋에 둘은 날개 그림자가 100% 더. 표식(+30%, 14초), 게이지 −40, 방어 −25% (12초).' } });

// 세일러 문: 머리띠를 던지면 금빛 원반이 되어 적 사이를 튕기다 돌아온다. 각성은 보름달이 떠 동료를 감싼다
hero('sera', { arch: 'chain', c: ['#ffd23a', '#2a2a6a', '#ffb8d8'],
  base: { name: '달을 대신해 벌을', tg: 'multi', area: 'single', n: 4, fx: 'holy', ic: 'sun', beats: [0.3, 0.6, 0.9, 1.2],
    eff: [D(0.5, 0, MA), D(0.5, 1, MA), D(0.5, 2, MA), D(0.65, 3, MA), { t: 'chain', n: 3, r: 3, m: 0.4, type: 'magic', stat: 'atk', b: 3 }, { t: 'buff', s: 'atk', p: -20, dur: 9, b: 3 }],
    desc: '이마의 머리띠를 벗어 손가락으로 돌린다. 금빛 원반이 적 넷 사이를 세 바퀴 튕기고 (50%씩) 돌아오며 한 번 더 친 뒤 (65%), 셋을 더 튄다 (40%). 공격 −20% (9초).' },
  aw: { name: '달빛 한가득', tg: 'multi', area: 'single', n: 4, fx: 'holy', ic: 'sun', beats: [0.3, 0.55, 0.8, 1.05, 1.5],
    eff: [D(0.5, 0, MA), D(0.5, 1, MA), D(0.5, 2, MA), D(0.5, 3, MA), D(0.85, 4, MA), { t: 'chain', n: 4, r: 3, m: 0.5, type: 'magic', stat: 'atk', b: 4 }, { t: 'buff', s: 'atk', p: -25, dur: 10, b: 4 }, { t: 'heal', m: 0.5, to: 'ally', r: 3, b: 4 }],
    desc: '원반이 적 넷 사이를 네 바퀴 튕기고 (50%씩), 하늘에 보름달이 떠올라 한 번 더 (85%) 친 뒤 넷을 튄다 (50%). 공격 −25% (10초). 분홍 달빛이 둘레 3칸 아군을 조금 회복한다.' } });

// 새턴: 긴 낫창을 꽂아 보랏빛 벽을 둥글게 세운다. 벽 안의 아군은 보호막, 바깥 적은 나를 노리고, 붙은 적은 되친다
hero('saturn', { arch: 'counter', c: ['#8a5ad8', '#1a0a2a', '#e8d8ff'],
  base: { name: '사일런스 월', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.55],
    zone: { dur: 6, every: 1, first: 0.5, k: 'violet', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(1.4), { t: 'taunt', to: 'foe', r: 3, dur: 6 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 2 }, { t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'self' }],
    desc: '긴 낫창을 땅에 꽂자 보랏빛 벽이 둘레 2칸에 둥글게 선다. 140%, 둘레 3칸 적은 6초 동안 나를 노린다. 벽 안 아군에게 공격의 120% 보호막. 10초 동안 붙은 적을 80% 되친다. 벽 위의 적은 느려진다.' },
  aw: { name: '침묵의 글레이브', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.6, 1.14],
    zone: { dur: 6, every: 1, first: 0.5, k: 'violet', to: 'foe', eff: [{ t: 'knock', n: 1 }, { t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(0.7), D(1.1, 1), { t: 'taunt', to: 'foe', r: 4, dur: 8, b: 1 }, { t: 'buff', s: 'shd', m: 1.6, stat: 'atk', dur: 14, to: 'ally', r: 2, b: 1 }, { t: 'buff', s: 'ctr', p: 100, dur: 12, to: 'self', b: 1 }],
    desc: '벽이 두 겹으로 서고 벽 안이 고요해진다. 모두 180%, 둘레 4칸 적이 8초 동안 나를 노린다. 아군 160% 보호막, 12초 동안 붙은 적을 100% 되친다. 벽에 닿은 적은 6초 동안 튕겨 나간다.' } });

// 잔 다르크: 흰 깃발을 높이 흔들어 아군을 감싸고 북돋운다. 각성은 깃대를 꽂아 두어 그 둘레의 나쁜 상태를 걷어 낸다
hero('jeanne', { arch: 'hymn', c: ['#f4f4f8', '#3a5ab8', '#ffe07a'],
  base: { name: '오를레앙의 깃발', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.22, 0.6],
    eff: [{ t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12 }, { t: 'cleanse' }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }, { t: 'buff', s: 'atk', p: 25, dur: 15, b: 1 }],
    desc: '흰 깃발을 높이 들어 세 번 크게 흔든다. 빛의 천이 아군 위로 펼쳐져 공격의 100% 보호막, 상태 이상을 푼다. 이어 모든 아군 공격 +25% (15초). 둘레 3칸 적은 6초 동안 깃발을 노려 나에게 온다.' },
  aw: { name: '빛의 깃발', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.3, 0.8],
    eff: [{ t: 'buff', s: 'shd', m: 1.3, stat: 'atk', dur: 14 }, { t: 'cleanse' }, { t: 'taunt', to: 'foe', r: 4, dur: 8 }, { t: 'buff', s: 'atk', p: 35, dur: 16, b: 1 }, { t: 'wPet', pet: 'jn_flag', n: 1, dur: 8, k: 0.5, kh: 1.2, kd: 1.2, b: 1 }],
    desc: '깃발에 빛이 가득 차 하늘로 솟는다. 아군 공격의 130% 보호막, 상태 이상을 풀고, 공격 +35% (16초). 둘레 4칸 적이 8초 나를 노린다. 깃대를 땅에 꽂아 8초 동안 그 둘레 3칸 아군의 나쁜 상태를 걷어 낸다.' } });

// 나폴레옹: 대포 셋이 줄지어 굴러 나와 정해진 땅에 포탄을 떨어뜨리고, 남아서 계속 쏜다
hero('napoleon', { arch: 'turret', c: ['#3a3a44', '#2a3a8a', '#ff8a2a'],
  base: { name: '아우스터리츠의 해', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.8 }, beats: [0.12],
    eff: [D(2.0), { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }, { t: 'wPet', pet: 'np_cannon', n: 3, dur: 6, k: 0.4, ka: 0.3, kh: 0.6, kd: 1 }],
    desc: '손을 들자 등 뒤로 대포 셋이 줄지어 굴러 나온다. 2~6칸 땅에 포탄이 떨어져 둘레 2칸에 200%, 8초 느리게, 게이지 −30. 대포는 6초 남아 다가오는 적에게 계속 쏜다.' },
  aw: { name: '황제의 대포', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.8 }, beats: [0.12, 0.6],
    eff: [D(1.35), D(1.35, 1), { t: 'status', s: 'slow', dur: 10, b: 1 }, { t: 'gauge', v: -50, b: 1 }, { t: 'wPet', pet: 'np_cannon', n: 5, dur: 8, k: 0.4, ka: 0.26, kh: 0.6, kd: 1 }],
    desc: '안개 속에서 해가 떠오르고 대포 다섯이 줄지어 선다. 같은 땅을 두 번 두드려 둘레 2칸에 모두 270%, 10초 느리게, 게이지 −50. 대포는 8초 남아 계속 쏜다.' } });

// 짱구: 흰 강아지를 타고 달리며 엉덩이를 흔든다. 지나간 길에 똑같이 흔드는 가짜들이 남아 적의 눈길을 다 빼앗는다
hero('jjangi', { arch: 'clone', c: ['#e8302a', '#ffd23a', '#ffe0c0'],
  base: { name: '부리부리 돌진', tg: 'dir', len: 6, ride: null, dash: true, fx: 'charge', ic: 'hoof', beats: [0.3],
    eff: [D(2.3), { t: 'status', s: 'slow', dur: 5 }, { t: 'wPet', pet: 'jj_clone', n: 3, dur: 5, k: 0.5, kh: 0.6, kd: 0.8 }],
    desc: '흰 강아지를 타고 직선 6칸을 달리며 엉덩이를 흔든다. 230%, 5초 느리게. 지나온 자리에 엉덩이를 흔드는 가짜 셋이 5초 남아 둘레 적을 약 올린다. 가짜는 맞으면 사라진다.' },
  aw: { name: '액션 가면 빔', tg: 'dir', len: 6, ride: null, dash: true, fx: 'charge', ic: 'hoof', beats: [0.7, 1.4],
    eff: [D(0.9), D(2.0, 1), { t: 'status', s: 'slow', dur: 7, b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'wPet', pet: 'jj_clone', n: 5, dur: 6, k: 0.5, kh: 0.6, kd: 0.8, b: 1 }],
    desc: '두 팔을 모아 빔 흉내를 내자 가짜 다섯이 나와 같은 자세를 한다. 반짝이는 빛이 일제히 터지고 달려 나가 모두 290%, 7초 느리게, 한 칸 밀기. 가짜 다섯이 6초 남아 적의 눈길을 빼앗는다.' } });

// 계백: 칼을 꽂자 등 뒤로 결사대가 일어선다. 함께 둘레를 베고 병사들은 남아 싸운다. 둘레에 아군이 없으면 한 번 더 벤다
hero('gyebaek', { arch: 'legion', c: ['#c8303a', '#1a1a24', '#c8ccd4'],
  base: { name: '오천 결사대', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.3],
    eff: [D(1.75), { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'self' }, { t: 'wMore', when: 'alone', m: 1.2, say: '혼자 남았다' }, { t: 'wPet', pet: 'gb_squad', n: 4, dur: 12, k: 0.45, ka: 0.34, kh: 0.7, kd: 1 }],
    desc: '칼을 땅에 꽂자 등 뒤에 결사대 병사 넷이 줄지어 일어선다. 함께 둘레를 베어 175%, 내 공격 +25% (12초). 병사들은 12초 남아 싸운다. 둘레에 아군이 없으면 한 번 더 120%.' },
  aw: { name: '황산벌의 마지막 칼', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.62],
    eff: [D(2.4), { t: 'buff', s: 'atk', p: 35, dur: 14, to: 'self' }, { t: 'wMore', when: 'alone', m: 1.5, say: '혼자 남았다' }, { t: 'wPet', pet: 'gb_squad', n: 6, dur: 14, k: 0.45, ka: 0.34, kh: 0.7, kd: 1 }],
    desc: '결사대 여섯이 둥글게 진을 치고 모두 함께 칼을 내리친다. 240%, 내 공격 +35% (14초). 병사들은 14초 남아 싸운다. 둘레에 아군이 없으면 한 번 더 150%.' } });

// 퀴리: 유리병을 깨뜨리면 땅에 푸르스름한 빛이 번지고, 빛이 남아 적을 중독시킨다. 맨손으로 다뤄 대가를 치른다
hero('curie', { arch: 'field', c: ['#7ae8c8', '#1a3a3a', '#e8fff8'],
  base: { name: '라듐', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'poison', ic: 'plague', beats: [0.6], wx: [{ k: 'self', hp: 0.08 }],
    eff: [D(1.8, 0, MG), { t: 'status', s: 'poison', dur: 8, p: 3 }, { t: 'hazard', k: 'poison', dur: 5, p: 3 }],
    desc: '작은 유리병을 높이 든다. 병이 깨지며 둘레 2칸 땅에 푸르스름한 빛이 번져 마법 180%, 8초 중독. 빛은 5초 남아 그 위 적을 중독시킨다. 맨손으로 다뤄 내 체력 8%를 쓴다.' },
  aw: { name: '폴로늄', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'poison', ic: 'plague', beats: [0.7], wx: [{ k: 'self', hp: 0.08 }],
    zone: { dur: 6, every: 1.5, first: 0.8, k: 'glow', to: 'foe', eff: [{ t: 'gauge', v: -5 }], end: [D(0.5, 0, MG)] },
    eff: [D(1.85, 0, MG), { t: 'status', s: 'poison', dur: 10, p: 4 }, { t: 'hazard', k: 'poison', dur: 6, p: 3 }, { t: 'gauge', v: -30 }],
    desc: '빛이 숨 쉬듯 커졌다 작아지며 둘레 2칸에 번진다. 마법 185%, 10초 중독, 게이지 −30. 빛이 6초 남아 기력을 빼앗고, 끝에 한 번 환하게 터진다 (50%). 내 체력 8%를 쓴다.' } });

// 항우: 창을 땅에 꽂아 땅덩이째 들어 올렸다가 엎는다. 각성은 두 번 엎고 무너진 바위가 덮친다
hero('xiangyu', { arch: 'sweep', c: ['#c8302a', '#2a1a0a', '#e8c890'],
  base: { name: '역발산', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', beats: [0.36, 0.7], wx: [{ k: 'healcut', k2: 0.5, dur: 15 }],
    eff: [D(1.0), D(1.4, 1), { t: 'knock', n: 1, b: 1 }],
    desc: '창을 땅에 깊이 꽂는다. 땅을 통째로 들어 올리듯 크게 휘둘러 둘레 2칸이 바위째 들렸다가 뒤집힌다. 모두 240%, 한 칸 밀기. 쓰고 나면 15초 동안 받는 회복이 절반.' },
  aw: { name: '기개세', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', beats: [0.5, 0.91, 1.4], wx: [{ k: 'healcut', k2: 0.5, dur: 15 }],
    eff: [D(1.1), D(1.1, 1), D(1.25, 2), { t: 'knock', n: 2, b: 2 }, { t: 'gauge', v: -30, b: 2 }],
    desc: '창을 두 번 크게 돌려 땅을 두 겹으로 뒤집고, 하늘을 찌른 뒤 무너진 바위가 둘레를 덮는다. 모두 345%, 두 칸 밀기, 게이지 −30. 쓰고 나면 15초 동안 받는 회복이 절반.' } });

// 타쿠미: 앞으로 달리다 옆으로 미끄러지며 굽은 길을 그린다. 지나간 자리엔 두 줄 연기가 남아 적을 느리게 한다
hero('taku', { arch: 'dash', c: ['#f4f4f8', '#2a2a34', '#ffe07a'],
  base: { name: '관성 드리프트', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.2],
    zone: { dur: 3, every: 1, first: 0.3, k: 'smoke', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(2.5), { t: 'status', s: 'slow', dur: 6 }],
    desc: '앞으로 달리다 옆으로 몸을 틀어 미끄러진다. 직선 6칸을 굽은 길로 지나가 250%, 6초 느리게. 지나간 자리에 두 줄 연기가 3초 남아 적을 느리게 한다. 손의 컵 물은 쏟지 않는다.' },
  aw: { name: '배수로 타기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.3],
    zone: { dur: 4, every: 0.8, first: 0.3, k: 'smoke', to: 'foe', eff: [D(0.12), { t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(3.0), { t: 'status', s: 'slow', dur: 9 }, { t: 'knock', n: 1 }],
    desc: '길 가장자리 홈에 발을 걸어 더 빠르게 꺾는다. 직선 6칸 300%, 9초 느리게, 한 칸 밀기. 두 줄 연기가 4초 길게 남아 그 위 적을 조금씩 다치게 하고 느리게 한다.' } });

// ═════════ 소환수 그림 ═════════
// 내리던 별빛이 마지막 박자에 진짜 탑으로 내려앉도록 같은 돌단과 창을 그린다.
function sdStone(g, x, y, n, gold) {
  var d = '#211c45', rim = gold ? '#ffb344' : '#84bcff', top = gold ? '#fff6ae' : '#daffff', i, r;
  function bar(j, h, w, c) { g.fillStyle = c; g.fillRect(x - w, y - j, w * 2, h); }
  for (i = 0; i < n; i++) {
    r = [10,9,8,7,6,6,5,5,6][i];
    bar(i * 3 + 3, 4, r, d); bar(i * 3 + 2, 2, r - 1, '#6864a2');
    bar(i * 3 + 2, 2, r - 3, gold ? '#dd9c66' : '#99b6dc');
    g.fillStyle = top; g.fillRect(x - r + 1, y - i * 3 - 2, r - 1, 1);
    g.fillStyle = '#423968'; g.fillRect(x + (i % 2 ? -2 : 2), y - i * 3 - 2, 1, 2);
  }
  if (n > 5) { bar(17, 8, 4, d); bar(16, 5, 3, '#5548b6'); bar(14, 3, 2, rim); bar(11, 1, 3, top); }
  if (n === 9) { bar(28, 5, 7, d); bar(27, 3, 6, rim); bar(27, 1, 6, top); bar(26, 2, 3, d); }
}
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  A.add('sk2_sd_tower', { g: 'pet', rim: '#fff0c8', glow: function (g) { A.halo(g, 32, 10, 14, '#bfe0ff', 0.5); }, draw: function (g, pose, step) {
    g.save(); g.scale(2, 2); sdStone(g, 16, 30, pose === 'die' ? 2 : 9, false);
    if (pose !== 'die') { g.fillStyle = '#fff6ae'; g.fillRect(13, 1, 6, 1); g.fillRect(15, 0, 2, 4); }
    g.restore();
  } });
  // 큰 깃발의 접힌 자락과 백합을 그대로 줄여, 꽂힌 뒤에도 한눈에 알아보게 한다.
  A.add('sk2_jn_flag', { g: 'pet', rim: '#fff8e0', glow: function (g) { A.halo(g, 32, 30, 24, '#ffe07a', 0.35); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([30, 58, 44, 56, 56, 60, 40, 62]), '#e8e8f0', 1, 0.5); return; }
    g.save(); g.translate(29, 61);
    g.fillStyle = '#222447'; g.fillRect(-9,-2,19,4); g.fillRect(-6,-5,13,3);
    g.fillStyle = '#ffbf45'; g.fillRect(-5,-4,11,2);
    jdStaff(g, 51);
    g.translate(2,-51); g.scale(0.75,0.92);
    jdSilk(g, true, step * 1.6, 42, -10, false);
    g.restore();
  } });
  // 대포: 나무 바퀴 둘 위의 검은 쇠 대포, 포구에서 연기
  A.add('sk2_np_cannon', { g: 'pet', rim: '#e8e0d0', glow: function (g) { A.halo(g, 32, 48, 20, '#ff8a2a', 0.15); }, draw: function (g, pose, step) {
    var atk = pose === 'atk', r = atk ? -3 : 0;
    if (pose === 'die') { P(g, B([10, 60, 20, 56, 44, 56, 54, 60, 32, 62]), '#3a3a44', 1.6, 0.5); return; }
    P(g, V([14, 50, 40, 50, 44, 56, 12, 56]), '#6a4a2a', 1.2, 0.8);      // 나무 받침
    g.save(); g.translate(28 + r, 44); g.rotate(-0.35); P(g, V([-14, -5, 18, -4, 20, -6, 22, -6, 22, 6, 20, 6, 18, 4, -14, 5]), '#2a2a34', 2, 1); P(g, cap(-14, 0, -18, 0, 4.4), '#2a2a34', 1, 0.5); g.restore();      // 검은 쇠 포신
    [16, 38].forEach(function (x) { dot(g, x, 54, 6, '#8a5a2a'); dot(g, x, 54, 1.6, '#3a2a1a'); line(g, [x - 5, 54, x + 5, 54], '#5a3a1a', 0.8); line(g, [x, 49, x, 59], '#5a3a1a', 0.8); });      // 나무 바퀴 둘
    if (atk || step === 1) { g.globalAlpha = atk ? 0.9 : 0.4; dot(g, 52, 32, atk ? 6 : 3.4, atk ? '#ff8a2a' : '#c8c8d0'); dot(g, 57, 28, atk ? 4 : 2.4, '#e8e8f0'); g.globalAlpha = 1; }      // 포구의 불과 연기
  } });
  // 장난꾸러기 가짜: 작은 아이 실루엣, 빨간 윗옷과 노란 바지, 엉덩이를 내밀고 흔드는 자세. 얼굴은 그리지 않는다
  A.add('sk2_jj_clone', { g: 'pet', rim: '#fff0d8', glow: function (g) { A.halo(g, 32, 44, 18, '#ffd23a', 0.2); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([16, 60, 24, 56, 40, 56, 48, 60, 32, 62]), '#e8302a', 1.2, 0.5); return; }
    var sw = step === 1 ? 3 : step === 2 ? -3 : (pose === 'atk' ? 4 : 0);
    P(g, cap(28, 50, 27, 59, 2.6), '#ffe0c0', 0.8, 0.3); P(g, cap(36, 50, 37, 59, 2.6), '#ffe0c0', 0.8, 0.3);      // 다리
    P(g, B([22 + sw, 46, 26 + sw, 40, 38 + sw, 40, 42 + sw, 46, 38 + sw, 52, 26 + sw, 52]), '#ffd23a', 1.6, 0.9);      // 내민 엉덩이 (노란 바지)
    P(g, V([26, 28, 38, 28, 40, 42, 24, 42]), '#e8302a', 1.4, 0.9);      // 빨간 윗옷 (앞으로 숙인 몸)
    P(g, cap(26, 32, 18, 38, 2.4), '#e8302a', 0.8, 0.4); P(g, cap(38, 32, 46, 38, 2.4), '#e8302a', 0.8, 0.4);      // 팔
    P(g, B([24, 22, 28, 14, 36, 14, 40, 22, 36, 28, 28, 28]), '#2a1a14', 1.2, 0.6);      // 뒤통수 (얼굴 없이 실루엣)
  } });
  // 결사대 병사: 검은 비늘 갑옷과 둥근 투구, 붉은 끈, 긴 칼. 이름 없는 병사
  A.add('sk2_gb_squad', { g: 'pet', rim: '#e8e0e0', glow: function (g) { A.halo(g, 32, 40, 22, '#c8303a', 0.18); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([10, 60, 18, 55, 32, 54, 46, 55, 54, 60, 32, 62]), '#2a2a34', 1.6, 0.6); line(g, [14, 58, 50, 55], '#c8ccd4', 1.6); return; }
    A.lean(g, pose, 0.16, function () {
      var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, atk = pose === 'atk', K2 = '#2a2a34', K3 = '#4a4a58', RD = '#c8303a';
      P(g, cap(27.4, 44, 25.6 - s, 58, 3.4), K2, 1.2, 0.5); P(g, cap(36.6, 44, 38.4 + s, 58, 3.4), K2, 1.2, 0.5);
      P(g, V([22, 26, 42, 26, 40, 46, 24, 46]), K2, 2.4, 1); for (var i = 0; i < 4; i++) line(g, [24, 30 + i * 4, 40, 30 + i * 4], K3, 0.8);      // 비늘 갑옷
      line(g, [23, 36, 41, 36], RD, 1.4);      // 붉은 끈
      P(g, B([24, 22, 25, 12, 32, 8, 39, 12, 40, 22, 32, 24]), K3, 2, 1); P(g, V([22, 18, 42, 18, 40, 21, 24, 21]), K2, 0, 0, 0);      // 둥근 투구
      var tx = atk ? 60 : 50, ty = atk ? 34 : 6, bx = atk ? 26 : 44, by = atk ? 40 : 50;
      P(g, cap(22, 30, 24, 42, 2.4), K2, 1, 0.4); line(g, [bx, by, tx, ty], '#c8ccd4', 2.2); line(g, [bx - 3, by - 1, bx + 3, by + 1], '#5a3a1a', 2);      // 긴 칼
      P(g, cap(42, 30, atk ? 42 : 45, atk ? 38 : 40, 2.4), K2, 1, 0.4);
    });
  } });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame, W = '#ffffff', F6 = K.F6;
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function fade(f, a) { return f > a ? Math.max(0, (1 - f) / (1 - a)) : 1; }
function el(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI * 2); }
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); return c; }
function both(id, fn) { [false, true].forEach(function (big) { var S = DS.SKILLS[DS.wiUlt(id, big)]; if (S) fn(big, S, S.beats || [0.3]); }); }
function px(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x * 16 + 8, w.y * 16 + 4] : null; }
function allies(c) { var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); } return to; }

// ── 선덕여왕 (넷째 바퀴에서 다시 그림): 낮이 밤으로 바뀌고 은하수가 화면을 가로지른다. 땅에는 옛 별지도의 둥근 판이 돌고, 그 곁에 첨성대가 한 단씩 쌓여 오른다. 박자마다 별이 꼬리를 끌며 아군에게 내려와 별꽃으로 핀다. 각성은 하늘의 별자리가 이어지며 큰 별 하나가 탑 꼭대기에 내려앉는다 ──
//   시험이 보는 이름과 칸은 그대로다: sd_stars (big count fin land)
function sdTower() { return F6.bake('sd_tw', 90, 150, 45, 140, function (q) {      // 첨성대: 병처럼 배가 부른 돌탑. 돌마다 이음매, 가운데의 창, 꼭대기의 우물 정 돌
  var i, j, n = 15, y, w, h = 7.6; function G0(z) { return z * z * (3 - 2 * z) * 0.6 + z * 0.4; } function W0(z) { return z < 0.62 ? 33 - 15 * G0(z / 0.62) : 18 + 1.5 * (z - 0.62) / 0.38; } q.strokeStyle = '#2a2436'; q.lineWidth = 1.6; q.fillStyle = F6.lg(q, -38, 0, 38, 0, [0, '#fff0cc', 0.4, '#c8b48c', 1, '#54465a']); q.fillRect(-38, -4, 76, 9); q.strokeRect(-38, -4, 76, 9); q.fillRect(-35, -11, 70, 7); q.strokeRect(-35, -11, 70, 7); for (i = 0; i < n; i++) { y = -11 - h * (i + 1); w = W0((i + 0.5) / n); q.fillStyle = F6.lg(q, -w, 0, w, 0, [0, '#b8a890', 0.16, '#fff8dc', 0.42, '#f4e2b4', 0.74, '#c0a884', 1, '#6a5a68']); q.beginPath(); q.moveTo(-W0(i / n), y + h); q.lineTo(-W0((i + 1) / n), y); q.lineTo(W0((i + 1) / n), y); q.lineTo(W0(i / n), y + h); q.closePath(); q.fill(); q.lineWidth = 1; q.stroke(); for (j = -3; j <= 3; j++) { var x = (j + (i % 2 ? 0.5 : 0)) * w * 0.34; if (Math.abs(x) < w * 0.95) { q.beginPath(); q.moveTo(x, y); q.lineTo(x, y + h); q.stroke(); } } }
  q.lineWidth = 1.6; q.fillStyle = '#141028'; q.fillRect(-7.5, -76, 15, 17); q.strokeRect(-7.5, -76, 15, 17); q.fillStyle = F6.rg(q, 0, -67, 0, 10, [0, '#ffe9a0', 1, '#ffb84a00']); q.fillRect(-7, -75.5, 14, 16); q.fillStyle = F6.lg(q, -20, 0, 20, 0, [0, '#fff0cc', 0.5, '#c8b48c', 1, '#54465a']); [[-20, -131, 40, 6.4], [-17, -137, 34, 6]].forEach(function (b) { q.fillRect(b[0], b[1], b[2], b[3]); q.strokeRect(b[0], b[1], b[2], b[3]); }); q.globalCompositeOperation = 'source-atop'; q.fillStyle = F6.lg(q, 0, -140, 0, 4, [0, '#a8d0ff50', 0.5, '#2a2a6a18', 1, '#1a1a4a60']); q.fillRect(-45, -142, 90, 150);
}, 2.8); }
function sdChart() { return F6.bake('sd_ch', 280, 280, 140, 140, function (q) {      // 별지도: 짙푸른 판, 가는 금테와 칸, 점과 줄로 이은 별자리들
  var i, j, k, a, r; q.fillStyle = F6.rg(q, 0, 0, 0, 138, [0, '#2a3a8ad8', 0.5, '#161e5ae0', 0.9, '#0a0e36e0', 1, '#0a0e3600']); q.beginPath(); q.arc(0, 0, 138, 0, PI * 2); q.fill(); q.strokeStyle = '#ffe08a'; [[132, 2], [126, 0.8], [96, 1], [58, 1.3], [26, 1]].forEach(function (c) { q.globalAlpha = 0.9; q.lineWidth = c[1]; q.beginPath(); q.arc(0, 0, c[0], 0, PI * 2); q.stroke(); }); q.globalAlpha = 0.45; q.lineWidth = 0.8; for (i = 0; i < 28; i++) { a = i / 28 * PI * 2 + 0.05 * hs(i, 3); q.beginPath(); q.moveTo(cos(a) * 26, sin(a) * 26); q.lineTo(cos(a) * 126, sin(a) * 126); q.stroke(); } q.globalAlpha = 0.9; for (i = 0; i < 72; i++) { a = i / 72 * PI * 2; q.beginPath(); q.moveTo(cos(a) * 126, sin(a) * 126); q.lineTo(cos(a) * (i % 6 ? 129 : 132), sin(a) * (i % 6 ? 129 : 132)); q.stroke(); }
  q.globalAlpha = 0.5; q.strokeStyle = '#bfe0ff'; q.lineWidth = 9; q.beginPath(); q.arc(38, -18, 88, 2, 4.4); q.stroke(); q.globalAlpha = 1; for (i = 0; i < 17; i++) { a = i * 2.4; r = 36 + 82 * hs(i, 5); var x = cos(a) * r, y = sin(a) * r, P = [], b = hs(i, 7) * 6; for (j = 0; j < 4 + (i % 3); j++) { P.push([x, y]); b += (hs(i * 7 + j, 2) - 0.5) * 2.1; x += cos(b) * (8 + 7 * hs(i, j)); y += sin(b) * (8 + 7 * hs(i, j)); } q.strokeStyle = '#a8d0ff'; q.lineWidth = 1; q.beginPath(); P.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.stroke(); P.forEach(function (p, n) { k = n % 3 ? 1.6 : 2.6; q.fillStyle = '#ffe08a'; q.beginPath(); q.arc(p[0], p[1], k, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(p[0], p[1], k * 0.55, 0, PI * 2); q.fill(); }); } for (i = 0; i < 90; i++) { a = i * 2.4; r = 128 * Math.sqrt(hs(i, 8)); q.fillStyle = i % 4 ? '#c8e0ff' : '#ffe9b0'; q.globalAlpha = 0.5 + 0.5 * hs(i, 9); q.beginPath(); q.arc(cos(a) * r, sin(a) * r, 0.5 + 0.7 * hs(i, 4), 0, PI * 2); q.fill(); }
}, 2.2); }
function sdStar() { return F6.bake('sd_st', 90, 90, 45, 45, function (q) { q.globalCompositeOperation = 'lighter'; q.fillStyle = F6.rg(q, 0, 0, 0, 44, [0, '#fff6d0', 0.2, '#ffd86a90', 0.5, '#7ab8ff40', 1, '#4a8aff00']); q.fillRect(-45, -45, 90, 90); for (var i = 0; i < 8; i++) { var L = i % 2 ? 22 : 43, w = i % 2 ? 2.2 : 3.6; q.save(); q.rotate(i * PI / 4); q.fillStyle = F6.lg(q, 0, 0, L, 0, [0, '#ffffff', 0.5, '#ffe9a0', 1, '#ffd86a00']); q.beginPath(); q.moveTo(0, -w); q.quadraticCurveTo(L * 0.22, -w * 0.3, L, 0); q.quadraticCurveTo(L * 0.22, w * 0.3, 0, w); q.fill(); q.restore(); } }, 2.4); }
X.kind('f6_sdnight', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 밤하늘과 은하수, 땅에서 도는 별지도
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.4) * (1 - G.io((t - last - 1) / 1.4)), al = 1 - G.io((t - last - 2) / (p.dur - last - 2)), i, k, tm = V.calmN ? 0 : t, S = (p.big ? 0.98 : 0.82) * G.out(t / 0.6), a = 0; if (!p.o) p.o = [x, y + 7]; x = p.o[0]; y = p.o[1]; for (i = 0; i < p.at.length; i++) a = Math.max(a, t >= p.at[i] ? 1 - (t - p.at[i]) / 0.5 : 0);
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.76; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, [0, '#0a0c34', 0.5, '#161a56', 1, '#0c1040']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 16; i++) { k = i / 15; G.glow(g, v.x0 - 10 + (v.w + 20) * k, v.y0 + 30 + 76 * k + 15 * sin(k * 7), 30 + 16 * hs(i, 3), i % 3 ? '#4a6ad8' : '#9a7ae0', on * 0.36); } g.restore(); for (i = 0; i < (V.lite ? 40 : 110); i++) { k = hs(i, 2); var sx = v.x0 + k * v.w, sy = i % 2 ? v.y0 + 30 + 76 * k + 15 * sin(k * 7) + (hs(i, 5) - 0.5) * 54 : v.y0 + hs(i, 6) * v.h; G.glow(g, sx, sy, 1.8 + 2.4 * hs(i, 7), i % 5 ? '#ffffff' : '#ffe08a', on * (0.45 + 0.5 * sin(tm * 3 + i * 2))); } }
  G.glow(g, x, y, 140 * S, '#4a7ae8', al * (0.3 + 0.35 * a), 0.64); g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate(tm * 0.16); F6.put(g, sdChart(), 0, 0, 0, S, null, al * 0.92); if (a > 0) F6.put(g, sdChart(), 0, 0, 0, S, null, a * 0.5 * al, true); g.restore(); if (!V.lite) for (i = 0; i < 14; i++) { k = (tm * 0.3 + hs(i, 4)) % 1; var b = i * 2.4; G.glow(g, x + cos(b) * 120 * S * hs(i, 5), y + sin(b) * 74 * S * hs(i, 5) - 40 * k, 3.4, i % 3 ? '#a8d0ff' : '#ffe08a', al * sin(PI * k)); }
} });
X.kind('sd_stars', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, v = F6.view(V), big = p.big, last = p.at[p.at.length - 1], i, j, k, e, tm = V.calmN ? 0 : t, a = fade(f, 0.8), tx = Math.max(v.x0 + 36, Math.min(v.x1 - 36, x + 50 * p.dir)), ty = y + 14, TW = sdTower(), St = sdStar(), up = t / 0.5, land = p.fin == null ? 0 : u01((t - p.fin - 0.5) / 0.3), S = big ? 0.82 : 0.74, top;
  if (land < 1) { if (p.land && land > 0) { e = land * land; tx += (p.land[0] - tx) * e; ty += (p.land[1] - ty) * e; S *= 1 - 0.72 * e; } G.soft(g, tx, ty + 2, 44 * S, '#04041a', 0.6, 0.34); G.glow(g, tx, ty - 60 * S, 76 * S, '#6a9aff', 0.4); for (i = 0; i < 9; i++) { k = u01(up * 1.5 - i * 0.075); if (k <= 0) continue; var y0 = -8 + i * -16, hh = i === 8 ? 24 : 16; e = V.calmN ? 1 : 1 - Math.pow(1 - k, 3); g.save(); g.globalAlpha *= k * (1 - land * land * 0.8); g.translate(tx, ty - (1 - e) * 70); g.scale(S, S); g.beginPath(); g.rect(-46, y0 - (i === 8 ? 12 : 0) - (i ? 0 : 0), 92, i ? hh : 20); g.clip(); F6.put(g, TW, 0, 0); g.restore(); if (k > 0.8 && k < 1) G.puff(g, tx, ty + y0 * S, (k - 0.8) * 5, i, '#d8c8a8', 0.6, { n: 3, r: 24 * S, s: 5, flat: true }); } }      // 돌이 한 단씩 내려와 쌓인다
  top = [tx, ty - 138 * S]; e = G.back(u01((t - 0.3) / 0.25)); var pu = 0; for (i = 0; i < p.at.length; i++) pu = Math.max(pu, t >= p.at[i] ? 1 - (t - p.at[i]) / 0.35 : 0); if (land < 1) F6.put(g, St, top[0], top[1], tm * 0.5, e * ((big ? 0.62 : 0.5) + 0.3 * pu) * (1 - land), null, 1, true);
  // 하늘의 별자리: 박자마다 한 줄씩 이어진다
  var C0 = [[-66, 14], [-44, -6], [-20, 8], [6, -8], [30, 9], [56, -4], [74, 18]], cx = (v.x0 + v.x1) / 2, cy = v.top + 30, n = big ? 7 : 5, m = (p.count + (p.count < p.at.length ? u01(1 + (t - p.at[p.count]) / 0.3) : 0)) / p.at.length * (n - 1), sa = Math.min(1, t * 3) * (p.fin == null ? 1 : 1 - u01((t - p.fin - 0.4) / 0.5)); if (sa > 0) { g.save(); g.globalCompositeOperation = 'lighter'; for (k = 0; k < 2; k++) { g.strokeStyle = k ? '#ffffff' : '#7ab8ff'; g.lineWidth = k ? 1.2 : 4.4; g.globalAlpha = sa * (k ? 0.95 : 0.4); g.beginPath(); for (i = 0; i < n - 1; i++) { e = u01(m - i); if (e <= 0) break; g.moveTo(cx + C0[i][0], cy + C0[i][1]); g.lineTo(cx + C0[i][0] + (C0[i + 1][0] - C0[i][0]) * e, cy + C0[i][1] + (C0[i + 1][1] - C0[i][1]) * e); } g.stroke(); } g.restore(); for (i = 0; i < n; i++) F6.put(g, St, cx + C0[i][0], cy + C0[i][1], 0.3, (0.16 + 0.05 * (i % 2)) * (i <= m + 0.1 ? 1.35 : 0.7), null, sa * (i <= m + 0.1 ? 1 : 0.6), true); }
  // 별이 꼬리를 끌며 아군에게 내려와 별꽃으로 핀다
  p.to.forEach(function (id, q0) { var P = F6.pos(V, p, id); if (!P) return; for (j = 0; j < p.at.length; j++) { k = (t - p.at[j] + 0.3 - q0 * 0.015) / 0.3; if (k <= 0) continue; var s0 = C0[(j + q0) % n], x0 = cx + s0[0], yy = cy + s0[1], s = (big ? 0.15 + 0.035 * j : 0.2); if (k < 1) { e = k * k; var px = x0 + (P[0] - x0) * e + sin(PI * e) * 16 * (q0 % 2 ? 1 : -1), py = yy + (P[1] - 10 - yy) * e, e2 = Math.pow(Math.max(0, k - 0.3), 2), qx = x0 + (P[0] - x0) * e2 + sin(PI * e2) * 16 * (q0 % 2 ? 1 : -1), qy = yy + (P[1] - 10 - yy) * e2; G.streak(g, qx, qy, px, py, 4.4, '#8ac0ff', 0.85); F6.put(g, St, px, py, k * 5, s * 1.5, null, 1, true); continue; }
      k = (t - p.at[j] - q0 * 0.015) / 0.62; if (k >= 1) continue; e = G.out(k * 2); G.glow(g, P[0], P[1] - 6, 24, '#7ab8ff', (1 - k) * 0.45); G.ring(g, P[0], P[1] + 1, 6 + (20 + 2 * j) * e, '#ffe08a', (1 - k) * (1 - k), { w: 2.8 }); for (i = 0; i < 5; i++) { var b = i * PI * 0.4 - PI / 2 + k, r = (9 + 16 * e); F6.put(g, St, P[0] + cos(b) * r, P[1] - 7 + sin(b) * r * 0.62, k * 4, s * 0.62 * (1 - k), null, 1 - k, true); } G.sparks(g, P[0], P[1] - 6, k, q0 + j * 3, '#ffe9b0', { n: 5, r: 18, up: 1.3, grav: -12, len: 5 }); } });
  if (p.fin != null) { var px, py, b; k = (t - p.fin) / 0.8; if (k < 1) { if (big) { e = u01(k * 2.4); px = cx + (top[0] - cx) * e * e; py = v.y0 - 20 + (top[1] - v.y0 + 20) * e * e; F6.put(g, St, px, py, k * 3, 1.5 * (1 - 0.3 * e) * (1 - u01((k - 0.55) / 0.45)), null, 1, true); } G.ring(g, x, y + 7, 20 + 124 * G.out(k), '#ffe9b0', (1 - k) * (1 - k), { w: 7 * (1 - k) + 1, sq: 0.62 }); G.glow(g, top[0], top[1], 84 * (1 - k * 0.4), '#a8d0ff', (1 - k) * 0.8); for (i = 0; i < 8; i++) { b = i * PI / 4 + 0.2; G.streak(g, top[0] + cos(b) * 10, top[1] + sin(b) * 10, top[0] + cos(b) * 76 * G.out(k * 2), top[1] + sin(b) * 76 * G.out(k * 2), 2.6 * (1 - k), '#fff2c0', 1 - k); } } }
} });
both('seondeok', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('seondeok', big, { motion: big ? '별자리를 이어 별을 다섯 번 내리기' : '첨성대를 쌓아 별을 내리기',
    cast: function (c) { open(c).castPose('#bfe0ff').pose('rise', last, 2).sfx('holy').sfx('runeTick'); var V = c.V, dir = V.cam && (c.ux * 16 + 8 - V.cam.x) * V.k > V.W / 2 ? -1 : 1; c.ngt = c.fx('f6_sdnight', { x: c.ux, y: c.uy, at: B.slice(), last: last, big: big, dur: last + 4 }); c.sky = c.fx('sd_stars', { x: c.ux, y: c.uy, to: allies(c), ids: [], at: B, big: big, dir: dir, count: 0, dur: last + 0.95 }); },
    beat: function (c, i, L) { if (K.G) K.G.buzz(c, L ? [40, 30, 90] : 18); c.sfx('heal').sfx(L ? 'starFall' : 'cle_bell'); if (L) c.sfx('shield').flash('#fff2c0', 0.08).wash('#6a9aff', 0.06, 0.6).shake(0.2); var p = c.sky; if (!p) return; p.ids = c.ids || []; p.hit = p.t; p.count = i + 1;
      if (L) { p.fin = p.t; var units = c.V.sim && c.V.sim.units, key = big ? 'sd_tower2' : 'sd_tower'; for (var j = units ? units.length - 1 : -1; j >= 0; j--) { var u = units[j]; if (u.owner === c.u.id && u.pet === key && !u.dead) { p.land = [u.x * 16 + 8, u.y * 16 + 14]; break; } } } },
    cancel: function (c) { if (c.sky) c.sky.dur = c.sky.t; if (c.ngt) c.ngt.dur = c.ngt.t; } });
});
// ── 라이토: 펜 끝에서 튄 먹이 유리 안에 차고, 마지막 모래알과 함께 터진다 ──
var ltInk = '#130f20', ltRed = '#ea1939', ltGold = '#ffbc45', ltPage = '#fff5d4';
function ltBox(g, x, y, w, h, c) {
  g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h);
}
X.kind('lt_book', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var w = DS.ultMotion.visibleCaster(V, p); if (!w) return;
  var still = V.calmN, b = ltBox, t = p.t, big = p.big, i, j, x, y;
  var close = p.fin == null ? 0 : u01((t - p.fin - 0.23) / 0.24);
  var r = Math.round((big ? 21 : 18) * (still ? 1 : out(t / 0.22) * (1 - close)));
  if (!r) return;
  g.save(); g.translate(Math.round(w.x*16+8+p.dir*13),Math.round(w.y*16-14));
  g.globalAlpha *= 1-close;
  // 한 줄씩 굽혀 그린 겹장과 책등. 각성은 첫 박자 뒤에 장이 들려 반대편으로 넘어간다.
  for (i = -r; i <= r; i++) {
    j = Math.abs(i); y = Math.round(-6-3*sin(2.3*j/r));
    b(g,i,y-2,2,22,ltInk);
    if (j > r-2) continue;
    b(g,i,y,2,18,big ? ltGold : '#ba7960');
    b(g,i,y,2,16,j < 2 ? '#ac7866' : j < 5 ? '#ead0a5' : ltPage);
    if (j > 3 && j < r-4) {
      b(g,i,y+4,2,1,i < 0 && big ? ltRed : '#ad907a');
      b(g,i,y+10,2,1,'#ad907a');
      if (i < -5 && i%6) b(g,i,y+7,1,1,'#705065');
    }
  }
  if (r > 6) { b(g,-6,5,4,11,ltInk); b(g,-5,5,2,10,ltRed); b(g,-5,5,1,8,'#ff8654'); }
  var age = p.turn == null ? -1 : t-p.turn;
  if (age >= 0 && age < 0.36 && !still) {
    for (j = 1; j >= 0; j--) {
      var q = PI*u01((age-j*0.07)/0.29);
      for (i = 1; i < r-2; i++) {
        x = i*cos(q); y = -6-3*sin(2.3*i/r)-sin(q)*i*0.82;
        b(g,x,y-1,2,18,ltInk); b(g,x,y,2,15,j ? '#edc389' : '#fffde9');
        if (i>3) b(g,x,y+5,1,1,'#b78671');
      }
    }
  }
  // 펜촉이 지나간 자리에 번진 먹만 남긴다.
  var write = still ? 1 : u01(age < 0 ? (t-0.16)/0.32 : (age-0.24)/0.16);
  x = Math.round(3+write*(r-6)); y = (write > .4 && write < .63 ? 1 : 0);
  if (r > 7 && (age < 0 || age > .24)) {
    for (i = 3; i < x; i++) b(g,i,i%5===0?1:0,1,2,i>x-4 ? ltRed : ltInk);
  }
  if (!still && age>=0 && age<.25) y-=7*sin(age*12);
  for (i = 0; i < 22; i++) {
    var h = i<6 ? 0 : Math.min(4,Math.ceil((22-i)/2),Math.floor((i-4)/2));
    j = x+i*.74;
    b(g,j-h-1,y-i-1,3+2*h,2,ltInk);
    b(g,j-h,y-i,1+h*2,1,i<6 ? ltGold : i===12||i===16 ? ltInk : ltRed);
    if (i>6) b(g,j,y-i,1,1,big ? ltGold : '#ff8975');
  }
  g.restore();
} });
// 두 표식이 같은 적에게 들어갈 수 있다. 남은 예약끼리만 자리를 나눈다.
function ltGlass(g, p, V) {
  var b=ltBox, list=V.sim._wDmL, n=0, slot=0, i, j, r, a=p.a, big=a.big;
  var k=u01(1-(p.mark.t-V.gclk)/a.seed.dur), still=V.calmN, c=p.ctx;
  for (i=0;i<list.length;i++) if (list[i].v===p.mark.v && list[i].by===p.mark.by) {
    if (list[i]===p.mark) slot=n;
    n++;
  }
  var x=Math.round((slot-(n-1)*.5)*14), y=-33, h=big ? 5 : 6;
  // 바로 앞줄에 시계가 있으면 옆으로 비켜서 두 적의 체력 막대를 남긴다.
  var target=V.vu[p.tid];
  for (i=0;i<list.length;i++) {
    var t=V.vu[list[i].v.id];
    if(t && list[i].by===p.mark.by && Math.abs(t.x-target.x)<.8 && target.y-t.y>.6 && target.y-t.y<1.4) {
      x-=17*c.motionState.dir; y=-26; break;
    }
  }
  var w=c.v, q=out(p.t/.31), small=DS.ultMotion.compactCast(V);
  if (!still && q<1 && w && !w.gone && !w.u.dead && !w.u.veil && !c.motionState.cut) {
    var dx=(w.x-target.x)*16+13*c.motionState.dir+11-x, dy=(w.y-target.y)*16-22-y;
    for (i=0;i<=(small?5:16);i++) {
      j=1-q*(1-i/(small?6:17)*.68);
      r=Math.round(2*(1-q)+1);
      var xx=x+dx*j, yy=y+dy*j-13*sin(j*PI);
      b(g,xx-r,yy-r,r*2+1,r*2+1,ltInk); b(g,xx-1,yy,2,1,i%3?ltRed:ltGold);
    }
  }
  g.translate(x,y);
  var sand=big ? '#ff4351' : ltGold, rim=big ? ltGold : '#fae1b4';
  for (i=-1;i<=1;i+=2) {
    for (j=1;j<=h;j++) {
      r=Math.min(j,4);
      b(g,-r-1,i*j,2*r+3,1,ltInk); b(g,-r,i*j,r*2+1,1,'#493051');
      b(g,-r,i*j,1,1,ltPage); b(g,r,i*j,1,1,'#a4bbdb');
      if (i<0 ? j<=Math.ceil(h*Math.sqrt(1-k)) : j>h-Math.round(h*k)) {
        b(g,1-r,i*j,2*r-1,1,sand);
        if (r>2) b(g,2-r,i*j,2,1,big ? '#ffab57' : ltPage);
      }
    }
    b(g,-6,i*(h+2)-1,13,3,ltInk); b(g,-5,i*(h+2),11,1,rim);
    b(g,-2,i*(h+2),5,1,k>.88?ltPage:ltRed);
  }
  b(g,-2,0,5,1,ltInk); b(g,0,0,1,1,sand);
  if (!still) b(g,0,1+Math.floor(V.gclk*14)%4,1,1,W);
  if (big) { b(g,-1,-10,3,2,ltInk); b(g,0,-10,1,2,ltGold); }
}
function ltBreak(g,t,big,small,still) {
  var b=ltBox, i, j, x, y, r, m=still ? .52 : out((t+.04)/.24), u=u01((t-.16)/.36);
  g.globalAlpha*=fade(t,.52);
  // 유리가 깨진 자리에 모래시계 모양으로 먹이 번진다.
  if (u<1) for (i=-14;i<=14;i++) {
    j=Math.abs(i); y=i-3;
    r=Math.round((3+j*1.09+1.6*sin(j*1.6))*m*(big?1.38:1)*(1-u));
    if (r<1) continue;
    var edge=big ? Math.round(7*m*j/14) : 0;
    b(g,-r-edge,y,2*(r+edge)+1,2,ltInk);
    b(g,-r,y,2*r+1,2,ltRed);
    b(g,-r*.56,y,Math.ceil(1.12*r),2,big ? ltGold : ltPage);
    if(big) b(g,-r*.28,y,Math.ceil(.56*r),2,ltInk);
  }
  if (still) return;
  for (i=0;i<(small?9:big?24:16);i++) {
    var q=u01(t/(.54+.45*hs(i,7))), s=i%2?1:-1;
    if(q>=1)continue;
    x=s*(12+hs(i,15)*(big?32:21))*out(q);
    y=-7-(3+26*hs(i,1))*q+38*q*q+Math.round(22*hs(i,23)-11);
    r=Math.ceil((1-q)*(big && i%4===1 ? 4 : 2));
    b(g,x-r,y-r,r*2+1,r*2+1,ltInk);
    b(g,x-r+1,y-r,r*2-1,r*2,i%4===1 ? ltPage : i%3 ? ltRed : ltGold);
    if(r>2) { b(g,x-r+1,y-1,r*2-2,1,ltRed); b(g,x+r-1,y-r,2,2,ltInk); }
  }
}
X.kind('lt_sand',{L:1,ink:true,draw:function(g,p,f,time,V){
  var at=K.doomPoint(V,p); if(!at)return;
  g.save(); g.translate(Math.round(at[0]),Math.round(at[1]));
  if(p.a.breakAt==null)ltGlass(g,p,V);
  else ltBreak(g,u01(V.gclk-p.a.breakAt),p.a.big,DS.ultMotion.compactCast(V),V.calmN);
  g.restore();
}});
function ltBurst(c,w,a){
  // 한 예약의 같은 조각을 전투 정보 아래로 옮겨, 뒤에 선 적과 피해 숫자가 가리지 않게 한다.
  var fx=c.V.skfx;
  for(var i=0;i<fx.length;i++) if(fx[i].a===a) { fx[i].L=0; break; }
  c.boom('frost');
  if(!c.V.calmN)c.shake(a.big ? .21 : .15).light(w.x,w.y,27,ltRed,.44,.27);
}
both('light', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('light', big, { motion: big ? '둘의 이름을 적고 계획대로' : '공책에 적고 모래시계를 띄우기',
    cast: function (c) {
      open(c).dim(last + 0.6).castPose(ltRed).sfx('dark');
      K.trackDoom(c,big,'lt_sand',ltBurst);
      var a=c.motionState={ id:c.u.id, cast:c.v&&c.v.cast, dir:c.dx<0?-1:1, big:big, dur:last+.5 };
      c.fx('lt_book',a);
    },
    beat: function (c, i, end) { if (K.G) K.G.buzz(c, arguments[2] ? [60, 30, 90] : 16);      // 둘째 마당: 박자와 끝내기의 진동
     
      var a=c.motionState;
      if(end)a.fin=a.t; else a.turn=a.t;
      c.sfx(i ? 'curse' : 'slash').shake(0.12);
    }, cancel: DS.ultMotion.cancelCast });
});

// ── 류크 (둘째 마당에서 다시 그림 · 붓은 K.G): 땅에 검붉은 테가 뜨고, 빨간 사과가 빛 꼬리를 끌며 떨어진다. 떨어진 자리를 큰 검은 날개 그림자가 덮치고, 검은 깃이 천천히 내려앉는다 ──
var RY = { k: '#0a0a0a', kd: '#1a0a14', r: '#e8302a', r2: '#ff7a6a', rd: '#8a1014', g: '#5aa83a' };
function ryApple(g) { g.fillStyle = '#3a0608'; g.beginPath(); el(g, 0, 0.4, 5.4, 5); g.fill(); g.fillStyle = RY.rd; g.beginPath(); el(g, 0, 0.4, 4.6, 4.2); g.fill(); g.fillStyle = RY.r; g.beginPath(); el(g, -0.4, -0.2, 4, 3.6); g.fill(); g.fillStyle = RY.r2; g.beginPath(); el(g, -1.6, -1.5, 1.4, 1.2); g.fill(); g.fillStyle = '#5a3a1a'; g.fillRect(-0.5, -6.4, 1, 2.6); g.fillStyle = '#2a5a1a'; poly(g, [0, -5.2, 3.6, -7.6, 2.4, -4]); g.fillStyle = RY.g; poly(g, [0.4, -5.2, 3, -7, 2, -4.6]); }
X.kind('ry_apple', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var x = p.lx * 16 + 8, y = p.ly * 16 + 8, t = f * p.dur, a = fade(f, 0.88), i, tm = G.t(V, time), top = V.cam.y + 60 / (V.k || 2);
  p.at.forEach(function (t0, j) { var q = u01((t - t0 + 0.32) / 0.32), ox = p.at.length > 1 ? (j ? 12 : -10) : 0; if (q <= 0) return;
    if (q < 1) { var ay = top + (y - 10 - top) * q * q, ax = x + ox + (1 - q) * 30 * (j ? -1 : 1); G.streak(g, ax + (j ? -10 : 10) * Math.min(1, (ay - top) / 44), Math.max(top, ay - 44), ax, ay - 4, 2.6, RY.r, 0.7); G.glow(g, ax, ay, 9, RY.r, 0.6); g.save(); g.translate(ax, ay); g.rotate(q * 7); ryApple(g); g.restore(); return; }      // 떨어지는 사과
    var b = (t - t0) / 0.6; if (b >= 1) return; var sp = 38 + 46 * G.out(b), wa = (b < 0.4 ? 1 : (1 - b) / 0.6), dy = -12 + 26 * G.out(b * 1.6);      // 덮치는 날개 그림자: 깃 끝이 갈라진 큰 두 날개와 붉은 눈빛
    if (b < 0.16) G.glow(g, x + ox, y - 6, 34, RY.r, (1 - b / 0.16) * 0.7); G.hit(g, x + ox, y - 6, 34, b, RY.r, j + 4); G.ring(g, x + ox, y + 2, 8 + 60 * G.out(b), RY.r, (1 - b) * (1 - b), { w: 4.4 * (1 - b) + 1 }); G.pillar(g, x + ox, y + 4, 13 * (1 - b), Math.max(84, y + 4 - top) * G.out(b * 2), RY.rd, (1 - b) * 0.8); G.pillar(g, x + ox, y + 4, 4 * (1 - b), Math.max(78, y - top) * G.out(b * 2), RY.r2, (1 - b) * 0.9);
    g.save(); g.globalAlpha *= a * wa * 0.72; for (i = -1; i <= 1; i += 2) { var wx = x + ox, wy = y - 14 + dy; g.fillStyle = RY.kd; g.beginPath(); g.moveTo(wx, wy); g.bezierCurveTo(wx + i * sp * 0.4, wy - sp * 0.9, wx + i * sp * 0.9, wy - sp * 0.7, wx + i * sp * 1.1, wy - sp * 0.15); g.quadraticCurveTo(wx + i * sp * 0.96, wy - sp * 0.1, wx + i * sp * 0.98, wy + sp * 0.12); g.quadraticCurveTo(wx + i * sp * 0.8, wy, wx + i * sp * 0.78, wy + sp * 0.2); g.quadraticCurveTo(wx + i * sp * 0.6, wy + sp * 0.06, wx + i * sp * 0.56, wy + sp * 0.26); g.quadraticCurveTo(wx + i * sp * 0.38, wy + sp * 0.1, wx + i * sp * 0.3, wy + sp * 0.24); g.quadraticCurveTo(wx + i * sp * 0.14, wy + sp * 0.1, wx, wy + sp * 0.16); g.closePath(); g.fill();
      g.fillStyle = RY.k; g.beginPath(); g.moveTo(wx, wy); g.bezierCurveTo(wx + i * sp * 0.36, wy - sp * 0.72, wx + i * sp * 0.8, wy - sp * 0.56, wx + i * sp * 0.98, wy - sp * 0.12); g.quadraticCurveTo(wx + i * sp * 0.5, wy - sp * 0.1, wx, wy + sp * 0.1); g.closePath(); g.fill(); } g.restore();
    G.glow(g, x + ox - 3, y - 18 + dy, 3, RY.r, wa); G.glow(g, x + ox + 3, y - 18 + dy, 3, RY.r, wa);
    G.slash(g, x + ox, y - 4, PI / 2, 26, u01(b * 1.6), RY.r, { arc: 2.8, w: 0.26, dir: j ? -1 : 1, sq: 0.7 }); if (!V.lite) G.sparks(g, x + ox, y - 4, b, j + 5, RY.r2, { n: 8, r: 34, up: 0.5, len: 6 }); });
  if (!V.lite && t > p.at[0]) { g.save(); for (i = 0; i < 13; i++) { var fq = u01((t - p.at[0] - i * 0.05) / (p.dur - p.at[0] - 0.4)); if (fq <= 0 || fq >= 1) continue; g.globalAlpha = (1 - fq * fq) * 0.9; g.save(); g.translate(x + (hs(i, 3) - 0.5) * 110 + sin(fq * 6 + i) * 6, y - 56 + hs(i, 9) * 20 + fq * 50); g.scale(1.5, 1.5); g.rotate(sin(fq * 5 + i) * 0.8 + i); g.fillStyle = RY.k; g.beginPath(); g.ellipse(0, 0, 5, 1.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#2a2a34'; g.fillRect(-4, -0.3, 8, 0.6); g.restore(); } g.restore(); }      // 내려앉는 검은 깃
} });
X.kind('ry_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.6), ch = u01(t / p.go); y += 2; G.soft(g, x, y, 50, '#0a0204', 0.6 * a, 0.85); G.ring(g, x, y, 40 * G.out(t / 0.3), RY.r, 0.6 * a, { w: 1.2, sq: 1, core: false }); if (t < p.go) G.ring(g, x, y, 6 + 34 * (1 - ch), RY.r2, (0.3 + 0.5 * ch) * a, { w: 1 + ch, sq: 1 }); else G.crack(g, x, y - 4, 30, 4, 0.9 * a, RY.r); } });
both('ryuk', function (big, S, B) {
  var dl = 0.6, last = B[B.length - 1], dur = dl + last + 1.6;
  K.reg('ryuk', big, { motion: big ? '사과 셋을 저글링해 둘을 떨어뜨리기' : '공책에 끄적이고 사과를 던지기',
    cast: function (c) { open(c).dim(dl + last + 0.9).castPose(RY.r).pose('rise', 0.4, 3).sfx('dark').sfx('swoosh'); c.fx('ry_mark', { x: c.cx, y: c.cy, go: dl + B[0], dur: dl + last + 2.4 }); c.fx('ry_apple', { lx: c.cx, ly: c.cy, x: c.cx, y: c.cy, at: B.map(function (b) { return dl + b; }), dur: dur }); c.wash(RY.kd, 0.07, dl + last); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; c.boom(L ? 'darkWave' : 'slam').sfx('slash').shake(L ? 0.38 : 0.28).stop(0.06).light(c.cx, c.cy, 40, RY.r, 0.7, 0.3); if (L) c.flash(RY.r2, 0.06); if (G) G.buzz(c, L ? [70, 30, 110] : [50, 30, 60]); c.at(0.16, function (c2) { c2.shake(0.2); }); c.burst(c.cx, c.cy, [RY.k, RY.r], 8, { spd: 70, up: 40, life: 0.5, size: 2 }); } });
});

// ── 세일러 문 (둘째 마당에서 다시 그림 · 붓은 K.G): 금빛 원반이 빛 꼬리를 끌며 적 사이를 튕기고, 닿을 때마다 별빛이 튄다. 뒤에는 초승달이 뜨고, 각성은 화면 위에 보름달이 떠 분홍 달빛이 내린다 ──
var SM = { y: '#ffd23a', yd: '#a87a10', w: '#fff8d0', pk: '#ffb8d8', d: '#2a2a6a' };
X.kind('sm_tiara', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = [[x, y - 8]], i, t = f * p.dur, tm = G.t(V, time); p.to.forEach(function (id, k) { var q = px(V, id); if (q) { p.keep = p.keep || []; p.keep[k] = [q[0], q[1] - 6]; } if (p.keep && p.keep[k]) P.push(p.keep[k]); }); P.push([x, y - 8]);
  var a = fade(f, 0.9), n = P.length - 1, run = (u01(t / p.go) * n * p.laps), seg = Math.min(n * p.laps - 0.001, run), si = Math.floor(seg) % n, z = seg - Math.floor(seg), A0 = P[si], A1 = P[si + 1], e = z * z * (3 - 2 * z), cx = A0[0] + (A1[0] - A0[0]) * e, cy = A0[1] + (A1[1] - A0[1]) * e - sin(PI * z) * 6, spin = V.calmN ? 0 : time * 22, my = Math.max(V.cam.y + 58 / (V.k || 2) + 24, y - 64), m = G.out(t / 0.4);
  if (p.moon) { var fm = u01((t - p.go + 0.5) / 0.5), mo = G.back(fm); if (fm > 0) { G.glow(g, x, my, 50 * mo, SM.pk, 0.45 * a); G.glow(g, x, my, 30 * mo, SM.w, 0.6 * a); g.save(); g.globalAlpha *= a * fm; g.fillStyle = '#d8c890'; g.beginPath(); el(g, x, my, 17 * mo, 17 * mo); g.fill(); g.fillStyle = SM.w; g.beginPath(); el(g, x - 0.8, my - 0.8, 15.6 * mo, 15.6 * mo); g.fill(); g.globalAlpha = a * fm * 0.4; g.fillStyle = '#e8d8a0'; g.beginPath(); el(g, x + 4, my - 3, 3.4, 3); el(g, x - 5, my + 4, 2.4, 2.2); g.fill(); g.restore();      // 보름달과 분홍 달빛
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.26 * fm; g.fillStyle = SM.pk; poly(g, [x - 14, my + 10, x + 14, my + 10, x + 80, y + 18, x - 80, y + 18]); g.restore(); if (!V.lite) G.embers(g, x, y + 10, 110, 70, tm * 0.8, 5, SM.pk, 10, a * fm); } }
  else { g.save(); g.globalAlpha *= a * m; G.glow(g, x - 2, my + 10, 26, SM.y, 0.4); g.fillStyle = SM.yd; g.beginPath(); g.arc(x - 6, my + 12, 16.6, 0, PI * 2); g.arc(x + 2.4, my + 8, 14, 0, PI * 2, true); g.fill('evenodd'); g.fillStyle = SM.y; g.beginPath(); g.arc(x - 6, my + 12, 15.4, 0, PI * 2); g.arc(x + 2.6, my + 8, 14.6, 0, PI * 2, true); g.fill('evenodd'); g.fillStyle = SM.w; g.beginPath(); g.arc(x - 6, my + 12, 15, PI * 0.7, PI * 1.3); g.arc(x - 4.4, my + 12, 14.4, PI * 1.3, PI * 0.7, true); g.fill(); g.restore(); }      // 뒤의 초승달: 그늘 · 금빛 · 밝은 테
  { var tin = t < p.go + 0.12, pq = Math.max(0, z - 0.45), px0 = A0[0] + (A1[0] - A0[0]) * pq, py0 = A0[1] + (A1[1] - A0[1]) * pq; if (tin) { G.streak(g, px0, py0, cx, cy, 3.6, SM.y, 0.8 * a); G.glow(g, cx, cy, 15, SM.y, 0.6 * a); }
    g.save(); g.globalAlpha *= tin ? a : 0; g.translate(cx, cy); g.rotate(spin); g.fillStyle = SM.yd; g.beginPath(); el(g, 0, 0, 10.6, 10.6); g.fill(); g.fillStyle = SM.y; g.beginPath(); el(g, 0, 0, 9.4, 9.4); g.fill(); g.fillStyle = SM.w; g.beginPath(); g.arc(0, 0, 9, -2.4, -0.8); g.arc(0, 0, 7.4, -0.8, -2.4, true); g.fill(); g.fillStyle = SM.d; g.beginPath(); el(g, 0, 0, 5.2, 5.2); g.fill(); g.fillStyle = '#5a5ab8'; g.beginPath(); el(g, -1, -1, 3, 3); g.fill(); g.restore();      // 금빛 원반
    var sq2 = (t - p.go) / 0.8; if (sq2 > 0 && sq2 < 1) { var tp = V.cam.y + 60 / (V.k || 2); for (i = 0; i < (V.lite ? 5 : 10); i++) { var s1 = u01(sq2 * 1.5 - i * 0.05); if (s1 <= 0 || s1 >= 1) continue; var Pt = P[1 + i % Math.max(1, P.length - 2)] || P[0], sx0 = Pt[0] + (hs(i, 3) - 0.5) * 50 - 30, ex0 = Pt[0] + (hs(i, 5) - 0.5) * 26, ey0 = Pt[1] + 8 + (hs(i, 7) - 0.5) * 14, e1 = s1 * s1, cx1 = sx0 + (ex0 - sx0) * e1, cy1 = tp + (ey0 - tp) * e1; G.streak(g, sx0 + (ex0 - sx0) * Math.max(0, e1 - 0.3), tp + (ey0 - tp) * Math.max(0, e1 - 0.3), cx1, cy1, 2.4, i % 2 ? SM.pk : SM.y, 0.9); G.flare(g, cx1, cy1, 6, SM.w, 1, i); if (s1 > 0.9) G.ring(g, ex0, ey0, 4 + 14 * (s1 - 0.9) * 10, SM.y, 1 - (s1 - 0.9) * 10, { w: 1.6 }); } G.ring(g, x, y + 8, 20 + 110 * G.out(sq2), SM.y, (1 - sq2) * (1 - sq2), { w: 4 * (1 - sq2) + 1, sq: 0.6 }); }      // 끝: 달에서 별빛이 줄지어 쏟아지고 금빛 고리가 크게 퍼진다
    var eq = (t - p.go) / 0.55; if (eq > 0 && eq < 1) for (i = 1; i < P.length - 1; i++) { if (!V.lite) G.sparks(g, P[i][0], P[i][1], eq, i + 3, SM.w, { n: 6, r: 22, up: 0.6, len: 6 }); G.ring(g, P[i][0], P[i][1] + 8, 6 + 34 * G.out(eq), SM.pk, (1 - eq) * (1 - eq), { w: 3.4 * (1 - eq) + 1 }); G.flare(g, P[i][0], P[i][1], 7 + 8 * eq, SM.y, (1 - eq) * 0.8, i + PI / 4); G.pillar(g, P[i][0], P[i][1] + 12, 3 * (1 - eq), 44 * G.out(eq * 2), SM.pk, (1 - eq) * 0.5); }      // 끝: 원반이 돌아오면 닿은 자리마다 별빛이 한꺼번에 터진다
    if (tin && z < 0.25 && seg > 0.2) { var hq = z / 0.25; G.flare(g, A0[0], A0[1], 8 + 8 * hq, SM.w, 1 - hq, si); G.ring(g, A0[0], A0[1] + 8, 4 + 16 * G.out(hq), SM.y, (1 - hq) * (1 - hq), { w: 1.8 }); if (!V.lite) G.sparks(g, A0[0], A0[1], hq, si + Math.floor(seg), SM.w, { n: 5, r: 16, up: 0.5, len: 5 }); } }      // 튕기는 자리의 별빛
} });
both('sera', function (big, S, B) {
  var last = B[B.length - 1], dur = last + 0.9;
  K.reg('sera', big, { motion: big ? '원반을 네 바퀴 돌리고 보름달' : '머리띠 원반을 던져 튕기기',
    cast: function (c) { open(c).dim(dur).castPose(SM.y).pose('back', B[0], 2).sfx('swoosh').sfx('holy'); var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 5); if (!to.length) c.who(false, function (x, y, k, u) { if (u && to.length < 4) to.push(u.id); }, 4); if (!to.length) { var t = tgt(c); if (t.id != null) to.push(t.id); }
      c.fx('sm_tiara', { x: c.ux, y: c.uy, to: to, laps: big ? 4 : 3, moon: big, go: last - B[0] + 0.2, d: B[0] - 0.2, dur: dur - B[0] + 0.2 }); if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'holy' : 'swoosh').sfx('tap').shake(L ? 0.28 : 0.1).stop(L ? 0.04 : 0); if (G) G.buzz(c, L ? [50, 30, 80] : 16); if (L) { c.flash(SM.w, 0.06); if (big) c.wash(SM.pk, 0.06, 0.6); c.hits(function (x, y) { c.ring(x, y + 0.3, 18, SM.y, { dur: 0.4 }); }, 5); } } });
});

// ── 새턴 (둘째 마당에서 다시 그림 · 붓은 K.G): 긴 낫창이 꽂히는 자리에서 보랏빛 벽이 둥글게 솟는다. 가장자리가 빛나는 껍질과 발밑의 눈금 고리, 각성은 두 겹으로 서며 밖으로 튕겨 낸다 ──
var ST = { v: '#8a5ad8', v2: '#c8a8ff', vd: '#3a1a7a', k: '#1a0a2a', st: '#e8e0f4', sd: '#9a90b0' };
X.kind('st_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발밑: 어두운 보랏빛 바닥과 눈금이 도는 고리
  var G = K.G; if (!G) return; var t = f * p.dur, e = G.out(t / 0.25), a = Math.min(1, t * 8) * fade(f, 0.9) * (t > p.thin ? 0.6 : 1), R = p.r * e, i, tm = G.t(V, time); y += 6;
  G.soft(g, x, y, R * 1.2, '#0c0420', 0.6 * a, 0.8); G.glow(g, x, y, R, ST.vd, 0.4 * a, 0.8); G.ring(g, x, y, R, ST.v2, 0.8 * a, { w: 1.6, sq: 0.8 }); G.ring(g, x, y, R * 0.8, ST.v, 0.45 * a, { w: 1, sq: 0.8, core: false });
  if (!V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = ST.v2; g.lineWidth = 0.9; g.globalAlpha *= 0.7 * a; g.beginPath(); for (i = 0; i < 16; i++) { var an = i / 16 * PI * 2 + tm * 0.3; g.moveTo(x + cos(an) * R * 0.8, y + sin(an) * R * 0.64); g.lineTo(x + cos(an) * R * (i % 4 ? 0.88 : 0.98), y + sin(an) * R * (i % 4 ? 0.7 : 0.78)); } g.stroke(); g.restore(); }
} });
X.kind('st_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = fade(f, 0.9), thin = t > p.thin ? 0.5 : 1, i, tm = G.t(V, time), gd = u01((t + 0.12) / 0.12), gy = y + 6 - 60 * (1 - gd * gd);
  for (i = 0; i < p.layers; i++) { var e = V.calmN ? u01((t - i * 0.5) / 0.2) : G.back((t - i * 0.5) / 0.2), r = (p.r - i * 7) * e; if (e <= 0.05) continue;
    g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(x, y - r * 0.2, r * 0.35, x, y - r * 0.2, r); gr.addColorStop(0, '#8a5ad800'); gr.addColorStop(0.78, '#8a5ad826'); gr.addColorStop(1, i ? '#c8a8ffa0' : '#8a5ad8a0'); g.globalAlpha *= a * thin; g.fillStyle = gr; g.beginPath(); g.ellipse(x, y - r * 0.2, r, r * 0.86, 0, PI, PI * 2); g.lineTo(x + r, y + 2); g.ellipse(x, y + 2, r, r * 0.3, 0, 0, PI); g.closePath(); g.fill();
    g.strokeStyle = i ? ST.v2 : ST.v; g.lineWidth = 2.2; g.globalAlpha = a * thin * 0.9; g.beginPath(); g.ellipse(x, y - r * 0.2, r, r * 0.86, 0, PI, PI * 2); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.globalAlpha = a * thin * 0.6; g.beginPath(); g.ellipse(x, y - r * 0.2, r * 0.82, r * 0.7, 0, PI * 1.12, PI * 1.4); g.stroke(); g.restore(); }      // 보랏빛 벽: 가장자리가 빛나는 둥근 껍질
  var top = V.cam.y + 60 / (V.k || 2), pl = t + 0.12; if (pl < 0.5) { var pa = 1 - pl / 0.5; G.pillar(g, x + 6, y + 6, 9 * pa + 2, y + 6 - top, ST.v, 0.7 * pa); G.pillar(g, x + 6, y + 6, 3 * pa + 1, y + 6 - top, '#ffffff', 0.8 * pa); G.ring(g, x + 6, y + 6, 6 + 40 * G.out(pl / 0.5), ST.v2, pa * pa, { w: 3 * pa + 1 }); if (!V.lite) G.debris(g, x + 6, y + 6, u01(pl / 0.5), 5, '#5a4a6a', { n: 6, r: 24, h: 20, s: 2.4 }); }      // 하늘에서 내리꽂히는 낫창의 빛줄기
  g.save(); g.globalAlpha *= a; g.translate(x + 6, gy); g.scale(1.45, 1.45); g.translate(-x - 6, -gy); g.lineCap = 'round'; g.strokeStyle = ST.k; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 6, gy); g.lineTo(x + 6, gy - 40); g.stroke(); g.strokeStyle = '#6a4aa8'; g.lineWidth = 1.4; g.stroke(); g.fillStyle = ST.k; poly(g, [x + 5, gy - 41, x + 22, gy - 50, x + 20, gy - 41, x + 6, gy - 34]); g.fillStyle = ST.sd; poly(g, [x + 6, gy - 40, x + 20, gy - 48, x + 18.6, gy - 42, x + 6, gy - 35.4]); g.fillStyle = ST.st; poly(g, [x + 6, gy - 40, x + 20, gy - 48, x + 12, gy - 41.6]); g.restore(); G.flare(g, x + 25, gy - 68, 7 + 2 * sin(tm * 5), ST.v2, 0.8 * a, 0.6);      // 땅에 꽂힌 긴 낫창
  p.at.forEach(function (b, j) { var q = (t - b) / 0.6; if (q < 0 || q >= 1) return; var fin = j === p.at.length - 1; if (fin) { G.pillar(g, x, y + 6, 22 * (1 - q), (y + 6 - top) * G.out(q * 2.5), ST.v, (1 - q) * 0.6); G.pillar(g, x, y + 6, 8 * (1 - q), (y + 6 - top) * G.out(q * 2.5), ST.v2, (1 - q) * 0.8); G.ring(g, x, y + 6, p.r * (0.4 + 1.6 * G.out(q)), '#ffffff', (1 - q) * 0.6, { w: 1.6 }); } G.ring(g, x, y + 6, p.r * (0.6 + (fin ? 1 : 0.6) * G.out(q)), ST.v2, (1 - q) * (1 - q), { w: (fin ? 5 : 3) * (1 - q) + 1 }); if (q < 0.2) G.glow(g, x, y - 6, p.r, '#ffffff', (1 - q / 0.2) * (fin ? 0.5 : 0.3)); if (!V.lite) { G.lines(g, x, y - 4, p.r * 0.9, p.r * (1.2 + 0.5 * q), 14, j + 3, ST.v2, (1 - q) * 0.5, 0.7); G.sparks(g, x, y - 6, q, j + 5, ST.v2, { n: 10, r: p.r * 1.2, up: 0.6, len: 7 }); } });
  if (!V.lite) G.embers(g, x, y + 10, p.r * 1.6, p.r * 1.4, tm * 0.9, 9, ST.v2, 8, a * thin);
} });
both('saturn', function (big, S, B) {
  var last = B[B.length - 1], span = last + 6.3;
  K.reg('saturn', big, { motion: big ? '벽을 두 겹으로 세워 튕겨 내기' : '낫창을 꽂아 보랏빛 벽을 세우기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(ST.v).pose('rise', B[0], 3).sfx('magic').sfx('charge'); var at = B.map(function (b) { return b - B[0] + 0.05; }); c.fx('st_floor', { x: c.ux, y: c.uy, r: 46, thin: 1.2, d: B[0] - 0.05, dur: span }); c.fx('st_wall', { x: c.ux, y: c.uy, r: 46, layers: big ? 2 : 1, at: at, thin: at[at.length - 1] + 0.9, d: B[0] - 0.05, dur: span }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; c.boom(L ? 'slam' : 'quakeHit').sfx('shield').shake(L ? 0.38 : 0.2).stop(L ? 0.07 : 0.02).light(c.ux, c.uy, 44, ST.v, L ? 0.8 : 0.5, 0.3); if (L) c.flash(ST.v2, 0.06).wash(ST.vd, 0.06, 0.5); if (G) G.buzz(c, L ? [70, 30, 110] : 30);
      c.hits(function (x, y) { c.burst(x, y - 0.4, [ST.v, ST.v2], 5, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 8); } });
});

// ── 잔 다르크: 세 번 펄럭이는 흰 깃발(무늬 없이 금빛 띠와 술)과 그 자락에서 아군에게 내려오는 방패 ──
var JD = { ink: '#20214b', blue: '#2352b1', gold: '#ffbb38', light: '#fff6a8' };
function jdStaff(g, h) {
  function r(x,y,w,b,c) { g.fillStyle = c; g.fillRect(x,y-h,w,b); }
  r(-1,-3,3,h+4,JD.ink); r(0,-3,1,h+3,'#e79637');
  r(-2,-5,5,4,JD.ink); r(-1,-7,3,6,JD.gold); r(0,-8,1,6,JD.light);
  r(-2,-4,5,1,JD.light); r(-2,0,5,3,JD.gold); r(-1,0,3,1,W);
  r(-1,5,1,15,JD.light); r(-2,20,5,2,JD.gold);
}
// 깃대에서 멀어질수록 크게 휜다. 끝의 두 갈래와 금실도 같은 주름을 탄다.
function jdSilk(g, big, phase, width, shine, lean) {
  var d = lean ? 2 : 1, rim = big ? JD.gold : JD.ink, i, y, a, fold, col, s, h;
  // 같은 색과 높이의 천은 한 번에 칠해 확대해도 줄 사이가 비치지 않는다.
  var start = 0, lastY, lastCol, lastH, lastTrim;
  for (i = 0; i <= width; i += d) {
    a = i * 0.16 - phase;
    y = Math.round(sin(a) * Math.min(3.2, i * 0.31));
    fold = cos(a) - (i < 4 ? 0.5 : 0);
    col = fold < -0.78 ? '#98abe0' : fold < -0.18 ? '#c6d9fa' : fold < 0.48 ? '#e7f6ff' : W;
    if (Math.abs(shine-i) < 3) col = JD.light;
    if (i < 3 || i > 28) col = JD.blue;
    h = Math.min(11,42-i);
    var trim = fold < 0 ? JD.gold : JD.light;
    if (i && i < width && h === lastH && col === lastCol && y === lastY && (!big || trim === lastTrim)) continue;
    if (i) {
      var len = i-start+0.4;
      g.fillStyle = lastCol;
      if (lastH === 11) g.fillRect(start,lastY+1,len,20);
      else if (lastH > 1) {
        g.fillRect(start,lastY+1,len,lastH-1);
        g.fillRect(start,lastY+22-lastH,len,lastH-1);
      }
      for (s = 0; s < 2; s++) {
        var edge = lastY + (s ? 21 : 0), inc = s ? -1 : 1;
        g.fillStyle = rim; g.fillRect(start,edge,len,1);
        if (lastH > 2) { g.fillStyle = big ? JD.blue : JD.gold; g.fillRect(start,edge+inc,len,1); }
        if (big && lastH > 4) { g.fillStyle = lastTrim; g.fillRect(start,edge+2*inc,len,1); }
      }
    }
    start = i; lastY = y; lastCol = col; lastH = h; lastTrim = trim;
  }
  if (width < 25) return;
  // 문양은 그리지 않는다 (규칙). 무늬 없는 바탕에 금빛 띠 한 줄과 끝의 술만 둔다.
  g.save(); g.translate(0,Math.round(sin(2.72-phase)*2));
  g.fillStyle = JD.gold; g.fillRect(5,10,20,2); g.fillStyle = JD.light; g.fillRect(5,10,20,1);
  g.fillStyle = JD.gold; g.fillRect(3,21,1,4); g.fillRect(6,21,1,3); g.fillRect(9,21,1,4);
  g.restore();
}
X.kind('jd_flag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t, big = p.big, calm = V.calmN, lean = calm || V.lite || V.fxK < 1;
  var age = p.fin == null ? -1 : t-p.fin, a = fade(f,0.75), phase = calm ? 0 : f*6*PI;
  var lift = calm ? 1 : out(t/p.first), h = Math.round(36+lift*10+(big && age < 0 && !calm ? 3*t/p.last : 0));
  var mx = Math.round(x+6*p.dir), my = Math.round(y+3), i, j, u, r, w, dx, dy;
  var gold = JD.gold, light = JD.light, blue = JD.blue;
  function bar(x,y,w,h,c) { g.fillStyle = c; g.fillRect(Math.round(x),Math.round(y),w,h); }
  function star(x,y,s) {
    bar(x-1,y-1,3,3,gold); bar(x-s,y,2*s+1,1,light); bar(x,y-s,1,2*s+1,W);
  }
  g.save();
  // 실제 보호막을 받은 아군만 잇는다. 둘째 박자에 방패가 금빛으로 변하며 솟는다.
  var up = calm ? 0 : out(age/0.42), pulse = age >= 0 ? age : t-p.ward;
  for (i = 0; i < p.ids.length && i < 8 && !(big && age >= 0.24); i++) {
    w = V.vu && V.vu[p.ids[i]]; if (!w || w.gone || w.dying >= 0) continue;
    dx = Math.round(w.x*16+8)-7*p.dir; dy = Math.round(w.y*16+8-3*up);
    if (age < 0.15 && !calm) {
      g.globalAlpha = a * (1-u01(age/0.15)) * 0.67;
      var m = lean ? 10 : 19;
      for (j = 0; j < m; j++) {
        u = j/m;
        var ex = mx+(dx-mx)*u-7*p.dir*sin(u*PI), ey = my-h+6+(dy-my+h-6)*u*u;
        bar(ex-1,ey,3,3,big ? gold : '#83cfff'); bar(ex,ey,1,3,W);
      }
    }
    g.globalAlpha = a * (big ? 1-u01((age-0.04)/0.2) : 1);
    bar(dx-4,dy-4,9,6,JD.ink); bar(dx-3,dy+2,7,2,JD.ink); bar(dx-1,dy+4,3,1,JD.ink);
    bar(dx-3,dy-3,7,5,gold); bar(dx-2,dy+2,5,1,gold); bar(dx,dy+3,1,1,gold);
    bar(dx-2,dy-2,5,3,age < 0 ? blue : '#cc621f'); bar(dx,dy+1,1,1,light);
    bar(dx,dy-3,1,4,W); bar(dx-1,dy-2,3,1,W);
    if (age >= 0) for (j = -1; j <= 1; j += 2) {
      bar(dx+j*5-1,dy-3,3,2,light); bar(dx+j*7-1,dy-4,3,1,W);
    }
    if (!lean && pulse < 0.28) star(dx+3,dy-4,Math.round(4-10*pulse));
  }
  // 각성의 마지막 박자에는 실제로 생긴 깃대에 빛을 내려 보낸다.
  if (p.land && age < 0.62) {
    dx = p.land[0]; dy = p.land[1]; r = calm ? 8 : 3+out(age/0.36)*11;
    g.globalAlpha = a*(calm ? 0.5 : 1-u01(age/0.62));
    for (i = -1; i <= 1; i += 2) {
      for (j = 0; j < (lean ? 6 : 12); j++) {
        u = j/(lean ? 6 : 12);
        var tx = dx+i*(2+u*r), ty = dy-2-u*u*r*0.7;
        bar(tx,ty,2,3,gold); bar(tx,ty,2,1,W);
        if (!lean && j%3 === 0) bar(tx,ty,1,-Math.round(4*(1-u)),light);
      }
      star(dx+i*r,dy-3-r*0.7,3);
    }
    star(dx,dy-15,5);
  }
  g.save(); g.translate(mx,my); g.scale(p.dir,1);
  // 각성은 깃발 뒤에 해가 뜨고 땅에 꽂힐 때 후광이 한 번 넓게 퍼진다.
  if (big) {
    var glow = calm ? 0 : sin(PI*u01(age/0.64)), n = lean ? 16 : 32;
    r = 19*lift+6*glow;
    g.globalAlpha = a*(calm ? 0.5 : 0.85);
    for (i = 0; i < n; i++) {
      u = i*2*PI/n;
      dx = cos(u); dy = sin(u)*0.82;
      var ray = i%2 ? 3 : i%4 ? 6 : 10;
      for (j = 0; j < (lean ? 3 : ray); j++) {
        bar(19+dx*(r+j),11-h+dy*(r+j),j<3 ? 2 : 1,2,j ? gold : W);
      }
      if (!(i%4)) star(19+dx*(r+ray+1),11-h+dy*(r+ray+1),2);
      if (!lean) bar(19+dx*(r-3),11-h+dy*(r-3),2,2,light);
    }
  }
  g.globalAlpha = a;
  jdStaff(g,h);
  g.translate(2,-h);
  jdSilk(g,big,phase,Math.ceil(21*lift)*2,calm || age < 0 ? -10 : age*90,lean);
  if (!lean) for (i = 0; i < (big ? 11 : 4); i++) {
    u = (i*0.38+t*1.4)%1;
    dx = 4+i*19%43+u*4; dy = 26-u*30;
    g.globalAlpha = a*sin(u*PI);
    if (i%3 === 0) star(dx,dy,2); else bar(dx,dy,1,2,light);
  }
  g.restore(); g.restore();
} });
both('jeanne', function (big, S, B) {
  var last = B[B.length - 1], dur = last + 0.9;
  K.reg('jeanne', big, { motion: big ? '빛의 깃발을 꽂아 남기기' : '흰 깃발을 높이 흔들어 북돋우기',
    cast: function (c) {
      open(c).dim(dur).castPose('#ffe07a').pose('rise', 0.3, 3).sfx('shout');
      var V = c.V, dir = V.cam && (c.ux*16+8-V.cam.x)*V.k > V.W/2 ? -1 : 1;
      c.banner = c.fx('jd_flag', { x: c.ux, y: c.uy, first: B[0], last: last, dir: dir, big: big, ids: [], dur: dur, start: V.sim && V.sim.units ? V.sim.units.length : 0 });
    },
    beat: function (c, i, L) { if (K.G) K.G.buzz(c, arguments[2] ? [60, 30, 90] : 16);      // 둘째 마당: 박자와 끝내기의 진동
     
      c.sfx(L ? 'shield' : 'holy');
      var p = c.banner; if (!p) return;
      p.ids = c.ids || [];
      if (!L) { p.ward = p.t; return; }
      p.fin = p.t;
      if (!big) return;
      var units = c.V.sim && c.V.sim.units;
      for (var j = units ? units.length-1 : -1; j >= p.start; j--) {
        var u = units[j];
        if (!u.dead && u.owner === c.u.id && u.pet === 'jn_flag') { p.land = [u.x*16+8,u.y*16+14]; break; }
      }
    },
    cancel: function (c) { if (c.banner) c.banner.dur = c.banner.t; } });
});

// ── 나폴레옹 (넷째 바퀴에서 다시 그림): 들판에 새벽안개가 깔리고, 그 너머로 집채만 한 해가 떠오른다. 안개를 가르고 굴러 나온 청동 대포가 줄지어 불을 뿜으면 포탄이 높이 떠올랐다가 한 점에 떨어져 흙기둥이 솟는다. 구덩이는 검게 그을려 김을 뿜는다. 각성은 대포 다섯이 같은 땅을 두 번 두드린다 ──
//   시험이 보는 이름과 칸은 그대로다: np_barrage (big at count)
function npGun() { return F6.bake('np_gun', 92, 58, 42, 48, function (q) {      // 야전포 (오른쪽을 겨눈다): 청동 포신, 나무 포가, 살 열둘의 큰 바퀴
  q.strokeStyle = '#1c120c'; q.lineWidth = 2; q.fillStyle = F6.lg(q, 0, -18, 0, 6, [0, '#c8824a', 0.5, '#8a4e28', 1, '#45220e']); q.beginPath(); q.moveTo(-38, 4); q.lineTo(-34, -2); q.lineTo(6, -20); q.lineTo(14, -14); q.lineTo(-26, 7); q.closePath(); q.fill(); q.stroke(); q.save(); q.translate(2, -20); q.rotate(-0.3); q.fillStyle = F6.lg(q, 0, -8, 0, 8, [0, '#ffe9a0', 0.28, '#e0a83c', 0.6, '#a06c1c', 1, '#4a2e08']); q.beginPath(); q.moveTo(-22, -8); q.lineTo(34, -5.4); q.lineTo(34, -7.4); q.lineTo(41, -7.4); q.lineTo(41, 7.4); q.lineTo(34, 7.4); q.lineTo(34, 5.4); q.lineTo(-22, 8); q.quadraticCurveTo(-28, 0, -22, -8); q.fill(); q.stroke(); q.beginPath(); q.arc(-28, 0, 3.6, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#1c120c'; q.fillRect(38.6, -4.4, 3.4, 8.8); q.lineWidth = 1.3; [-14, 2, 18].forEach(function (x) { q.fillStyle = '#ffe9a0'; q.fillRect(x, -8, 3, 16); q.strokeRect(x, -8, 3, 16); }); q.strokeStyle = '#ffffffa0'; q.beginPath(); q.moveTo(-18, -5); q.lineTo(32, -3.2); q.stroke(); q.restore();
  q.translate(2, -10); q.strokeStyle = '#1c120c'; q.lineWidth = 7; q.beginPath(); q.arc(0, 0, 15.6, 0, PI * 2); q.stroke(); q.strokeStyle = '#b06a34'; q.lineWidth = 4; q.stroke(); q.strokeStyle = '#e8a868'; q.lineWidth = 1.2; q.beginPath(); q.arc(0, 0, 16.4, PI, PI * 1.7); q.stroke(); for (var i = 0; i < 12; i++) { var a = i * PI / 6; q.strokeStyle = '#1c120c'; q.lineWidth = 3.4; q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(a) * 14, sin(a) * 14); q.stroke(); q.strokeStyle = '#c8824a'; q.lineWidth = 1.6; q.stroke(); } q.strokeStyle = '#1c120c'; q.lineWidth = 1.5; q.fillStyle = '#e0a83c'; q.beginPath(); q.arc(0, 0, 4.4, 0, PI * 2); q.fill(); q.stroke();
}, 2.8); }
function npEarth() { return F6.bake('np_earth', 150, 190, 75, 180, function (q) {      // 솟은 흙기둥: 검은 화약 연기 속의 불, 흙덩이 가지
  var i, k, a; function lobe(x, y, r, C) { for (k = 0; k < 3; k++) { q.fillStyle = C[k]; q.beginPath(); q.arc(x - k * r * 0.17, y - k * r * 0.2, r * (1 - k * 0.25), 0, PI * 2); q.fill(); } } var Sm = ['#201a22', '#4a4048', '#857884'], Er = ['#2a180c', '#6a4424', '#a87a48'], Fi = ['#c8380c', '#ff8a1e', '#ffe48a']; for (i = 0; i < 15; i++) { a = (i - 7) / 7; var h = (150 - 74 * a * a) * (0.8 + 0.3 * hs(i, 2)); q.fillStyle = i % 2 ? '#3a2412' : '#6a4424'; q.beginPath(); q.moveTo(a * 21 - 7, 2); q.quadraticCurveTo(a * 30 - 6, -h * 0.55, a * 62, -h); q.quadraticCurveTo(a * 34 + 7, -h * 0.45, a * 21 + 7, 2); q.fill(); if (i % 2) lobe(a * 62, -h * (0.9 + 0.2 * hs(i, 9)), 4 + 5 * hs(i, 4), Er); } for (i = 0; i < 24; i++) { a = i * 2.4; var r = 12 + 30 * hs(i, 5), y = -28 - 92 * hs(i, 6); lobe(cos(a) * r * (1 + (-y) / 190), y, 15 + 11 * hs(i, 7), i % 4 === 0 ? Er : Sm); } for (i = 0; i < 12; i++) { a = i * 2.4; lobe(cos(a) * 17 * hs(i, 8), -14 - 62 * hs(i, 9), 12 + 7 * hs(i, 3), Fi); } for (i = 0; i < 9; i++) lobe((i - 4) * 9 + 6 * hs(i, 6), -3 - 11 * hs(i, 2) - 4 * (i > 2 && i < 6 ? 1 : 0), 7 + 6 * hs(i, 7), i % 3 ? Er : Fi);
}, 2.2); }
function npPit() { return F6.bake('np_pit', 190, 130, 95, 65, function (q) { q.scale(1, 0.66); var i, a, r; q.fillStyle = F6.rg(q, 0, 0, 0, 94, [0, '#0a0604f8', 0.45, '#1a0e08e0', 0.75, '#2a180e80', 1, '#2a180e00']); q.beginPath(); q.arc(0, 0, 94, 0, PI * 2); q.fill(); for (i = 0; i < 26; i++) { a = i / 26 * PI * 2 + 0.2 * hs(i, 2); r = 44 + 9 * hs(i, 3); q.save(); q.translate(cos(a) * r, sin(a) * r); q.rotate(a); q.fillStyle = ['#6a4828', '#8a6238', '#4a3018'][i % 3]; q.beginPath(); q.ellipse(0, 0, 8 + 7 * hs(i, 4), 7, 0, 0, PI * 2); q.fill(); q.fillStyle = '#c89a62'; q.beginPath(); q.ellipse(-2, -2, 4.4, 3, 0, 0, PI * 2); q.fill(); q.restore(); } q.fillStyle = F6.rg(q, 0, 6, 2, 38, [0, '#ff8a2a', 0.18, '#8a2a0c', 0.5, '#1a0a06', 1, '#0a0604']); q.beginPath(); for (i = 0; i <= 22; i++) { a = i / 22 * PI * 2; r = 36 + 5 * hs(i % 22, 6); q.lineTo(cos(a) * r, sin(a) * r); } q.fill(); q.strokeStyle = '#2a180e'; q.lineWidth = 3; for (i = 0; i < 9; i++) { a = i * 0.7 + 0.3 * hs(i, 5); q.beginPath(); q.moveTo(cos(a) * 52, sin(a) * 52); q.lineTo(cos(a + 0.12) * 68, sin(a + 0.12) * 68); q.lineTo(cos(a) * (76 + 15 * hs(i, 7)), sin(a) * (76 + 15 * hs(i, 7))); q.stroke(); } }, 2.2); }
X.kind('f6_npland', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 새벽빛과 해, 낮게 깔린 안개, 포탄이 판 구덩이
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.at[p.at.length - 1], on = G.io(t / 0.35) * (1 - G.io((t - last - 0.9) / 1.3)), al = 1 - G.io((t - last - 2.3) / (p.dur - last - 2.3)), i, k, a, sx = (v.x0 + v.x1) / 2 - p.dir * 26, rise = G.io(t / (last * 0.95)), sy = v.top + 96 - 46 * rise, R = p.big ? 50 : 42, tm = V.calmN ? 0 : t; y += 6;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.72; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, [0, '#6a3a5a', 0.24, '#e8824a', 0.42, '#a8604a', 1, '#2e2434']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); g.save(); g.globalAlpha *= on; G.glow(g, sx, sy, R * 3.2, '#ff8a3a', 0.75); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 18; i++) { a = i * PI / 9 + tm * 0.12; k = R * (1.35 + (i % 2 ? 1.5 : 0.8) * rise); g.fillStyle = '#ffc86a'; g.globalAlpha = on * 0.3; g.beginPath(); g.moveTo(sx + cos(a - 0.05) * R, sy + sin(a - 0.05) * R); g.lineTo(sx + cos(a) * k * 1.2, sy + sin(a) * k * 1.2); g.lineTo(sx + cos(a + 0.05) * R, sy + sin(a + 0.05) * R); g.fill(); } g.restore(); g.fillStyle = F6.rg(g, sx - R * 0.2, sy - R * 0.3, 2, R, [0, '#ffffff', 0.4, '#fff0a8', 0.8, '#ffb84a', 1, '#ff7a2a']); g.beginPath(); g.arc(sx, sy, R, 0, PI * 2); g.fill(); g.restore(); }
  for (i = 0; i < p.at.length; i++) { k = t - p.at[i]; if (k < 0) continue; a = G.out(k / 0.12); F6.put(g, npPit(), x + (i ? 9 : 0), y + (i ? 3 : 0), i * 2, a * (i ? 1.2 : p.big ? 0.94 : 1.02), null, al); G.glow(g, x, y, 50, '#ff6a1a', al * 0.8 * (1 - u01(k / 1.6)), 0.6); } if (t > last && !V.lite) for (i = 0; i < 7; i++) { k = (tm * 0.4 + hs(i, 3)) % 1; G.soft(g, x + (hs(i, 4) - 0.5) * 62 + 9 * sin(tm + i), y - 54 * k, 9 + 10 * k, '#b8a8a8', al * sin(PI * k) * 0.42); }
  if (on > 0) for (i = 0; i < (V.lite ? 8 : 20); i++) { k = hs(i, 2); var fx0 = v.x0 - 50 + ((k * (v.w + 100) + tm * (8 + 14 * hs(i, 5)) * (i % 2 ? 1 : -1)) % (v.w + 100) + v.w + 100) % (v.w + 100), fy = sy + R * 0.7 + (v.y1 - sy - R) * hs(i, 6); G.soft(g, fx0, fy, 46 + 26 * hs(i, 7), i % 3 ? '#e8c8b8' : '#fff0dc', on * (0.3 - 0.2 * rise) * (t > last ? 1 - u01((t - last) / 0.8) : 1), 0.26); }
} });
X.kind('np_barrage', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var t = p.t, big = p.big, v = F6.view(V), x = p.lx * 16 + 8, y = p.ly * 16 + 12, d = p.dir, n = big ? 5 : 3, i, j, k, e, last = p.at[p.at.length - 1], a = 1 - u01((t - last - 0.5) / 0.4), Gn = npGun(), E = npEarth(), N = [], tm = V.calmN ? 0 : t; for (i = 0; i < n; i++) { var s0 = i - (n - 1) / 2, gx = x - d * (62 + (i % 2) * 15 + 5 * Math.abs(s0)), gy = y + 20 + s0 * (big ? 23 : 32); gx = Math.max(v.x0 + 26, Math.min(v.x1 - 26, gx)); N.push([gx, gy, i]); }
  N.forEach(function (o) { i = o[2]; var roll = V.calmN ? 1 : G.out((t - 0.04 - i * 0.05) / 0.42), rc = 0, S = big ? 0.72 : 0.84, fl = []; if (roll <= 0 || a <= 0) return; for (j = 0; j < p.at.length; j++) { var fire = p.at[j] - 0.44 + i * 0.028; fl.push(fire); k = t - fire; if (k >= 0) rc = Math.max(rc, k < 0.05 ? k / 0.05 : 1 - G.out((k - 0.05) / 0.3)); } var px = o[0] - d * (120 * (1 - roll) + 12 * rc), py = o[1]; G.soft(g, px, py + 1, 30 * S, '#120a0a', 0.55 * a, 0.34); g.save(); g.translate(px, py - 1.5 * rc * sin(t * 90)); g.scale(d * S, S); F6.put(g, Gn, 0, 0, -0.06 * rc, 1, 1, a); g.restore(); if (roll < 1) G.puff(g, px - d * 18, py, roll, i, '#e8d0b8', 0.6, { n: 4, r: 14, s: 7, flat: true }); var mx = px + d * 42 * S, my = py - 34 * S;
    fl.forEach(function (fire, j) { k = t - fire; if (k > -0.16 && k < 0) { G.orb(g, px - d * 18 * S, py - 27 * S, 2 + 2 * hs(Math.floor(time * 30), i), '#ffb84a', 1 + k / 0.16); return; } if (k < 0) return; if (k < 0.16) { e = k / 0.16; G.glow(g, mx, my, 40, '#ff9a3a', 1 - e); g.save(); g.translate(mx, my); g.scale(d, 1); g.rotate(-0.34); g.globalCompositeOperation = 'lighter'; for (var m = 0; m < 3; m++) { g.fillStyle = ['#ff5a14', '#ffc04a', '#ffffff'][m]; g.globalAlpha = (1 - e) * a; for (var q = -1; q <= 1; q++) { g.beginPath(); var L = (q ? 24 : 42) * (1 - m * 0.27) * (0.6 + 0.6 * e); g.save(); g.rotate(q * 0.62); g.moveTo(0, -5 + m); g.lineTo(L, 0); g.lineTo(0, 5 - m); g.restore(); g.fill(); } } g.restore(); } if (k < 1.1) { e = k / 1.1; G.dust(g, mx + d * 16 * G.out(e), my - 9 * e, e, i + j * 7, 0.85 * (1 - e * e), false, ['#8a8088', '#cfc4c8', '#fff8f0']); }
      e = k / (p.at[j] - fire); if (e < 1) { var tx = x + (hs(i + j * 5, 3) - 0.5) * 26, ty = y + (hs(i + j * 5, 4) - 0.5) * 14; function at(z) { return [mx + (tx - mx) * z, my + (ty - my) * z - sin(PI * z) * (my - v.top + 6) * 0.72]; } var A = at(e), B = at(Math.max(0, e - 0.16)); G.streak(g, B[0], B[1], A[0], A[1], 4.4, '#ff9a3a', 0.8); G.soft(g, A[0], A[1], 10, '#00000000', 0); g.fillStyle = '#140e12'; g.beginPath(); g.arc(A[0], A[1], 5.4, 0, PI * 2); g.fill(); g.fillStyle = '#6a6470'; g.beginPath(); g.arc(A[0] - 1.5, A[1] - 1.7, 2.3, 0, PI * 2); g.fill(); } }); });
  for (j = 0; j < p.at.length; j++) { k = t - p.at[j]; if (k < 0 || k > 1.25) continue; var S2 = (big ? (j ? 1.1 : 0.84) : 0.98); e = k / 1.25; var h = k < 0.2 ? G.out(k / 0.2) : 1 - 0.34 * G.io((k - 0.3) / 0.9); if (k < 0.1) G.glow(g, x, y - 12, 96 * S2, '#fff2c0', (1 - k / 0.1) * 0.85); G.glow(g, x, y - 16, 100 * S2, '#ff7a1a', (1 - u01(k / 0.5)) * 0.8); F6.put(g, E, x, y + 3, 0, S2 * (0.72 + 0.34 * G.out(k / 0.4)) * (j ? -1 : 1), S2 * h, Math.pow(1 - e, 0.7)); G.ring(g, x, y + 2, 18 + 118 * S2 * G.out(e * 1.4), '#ffd88a', Math.pow(1 - e, 3), { w: 9 * (1 - e) + 1, sq: 0.6 }); G.debris(g, x, y, u01(k / 0.95), j * 5 + 3, '#8a6238', { n: 15, r: 112 * S2, h: 64, s: 4.6, dark: '#2a180c' }); G.sparks(g, x, y - 10, u01(k / 0.6), j + 4, '#ffd88a', { n: 20, r: 104 * S2, up: 0.9, len: 13, w: 1.9 }); for (i = 0; i < 6; i++) { var b = i * 1.05 + 0.3; G.dust(g, x + cos(b) * 62 * S2 * G.out(e * 1.5), y + 4 + sin(b) * 34 * S2 * G.out(e * 1.5), e, i + j * 9, 0.7 * (1 - e * e), false); } }
} });
both('napoleon', function (big, S, B) {
  var at = B.map(function (b) { return S.fall.delay + b; }), last = at[at.length - 1];
  K.reg('napoleon', big, { motion: big ? '대포 다섯으로 같은 땅을 두 번' : '떠오르는 해 아래 대포 셋으로 포격',
    cast: function (c) { open(c).castPose('#ff8a2a').sfx('shout'); var d = c.dx < 0 ? -1 : 1; c.lnd = c.fx('f6_npland', { x: c.cx, y: c.cy, at: at, dir: d, big: big, dur: last + 4.2 }); c.guns = c.fx('np_barrage', { lx: c.cx, ly: c.cy, x: c.cx, y: c.cy, dir: d, big: big, at: at, count: 0, dur: last + 1.3 }); if (K.G) K.G.buzz(c, 16); at.forEach(function (a) { c.at(a - 0.43, function (c2) { c2.sfx('boom').shake(0.24); if (K.G) K.G.buzz(c2, [30, 20, 30, 20, 30]); }); }); },
    beat: function (c, i, L) { if (K.G) K.G.buzz(c, [90, 30, 130]); var p = c.guns; if (p) { p.hit = p.t; p.count = i + 1; } c.boom('boom').boom('quakeHit').shake(L ? (big ? 0.58 : 0.5) : 0.4).stop(L ? 0.1 : 0.05).flash('#fff2c0', L ? 0.1 : 0.07).wash('#ff8a2a', 0.06, 0.5); c.at(0.16, function (c2) { c2.shake(0.28); }); if (!c.calm) c.burst(c.cx, c.cy, ['#ff7723', '#ffd354', '#3a2412'], 12, { spd: 100, up: 60, grav: 150, life: 0.6, size: 3 }); },
    cancel: function (c) { if (c.guns) c.guns.dur = c.guns.t; if (c.lnd) c.lnd.dur = c.lnd.t; } });
});
// ── 짱구 (둘째 마당에서 다시 그림 · 붓은 K.G): 솜뭉치 같은 흰 강아지가 흙먼지를 일으키며 달리고, 끝에서 노란 별빛이 터진다. 각성은 반짝이는 세 줄기 빔 흉내가 먼저 나간다 ──
var JJ = { r: '#e8302a', y: '#ffd23a', yl: '#fff2a0', w: '#ffffff', ws: '#c8d0e0', sk: '#ffe0c0', k: '#2a1a14' };
function jjStar(g, sx, sy, s) { poly(g, [sx, sy - 3 * s, sx + 1 * s, sy - 1 * s, sx + 3 * s, sy, sx + 1 * s, sy + 1 * s, sx, sy + 3 * s, sx - 1 * s, sy + 1 * s, sx - 3 * s, sy, sx - 1 * s, sy - 1 * s]); }
X.kind('jj_dog', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, run = G.out(t / 0.32), a = 1 - u01((t - 0.45) / 0.25), bob = V.calmN ? 0 : Math.abs(sin(time * 18)) * 2.4, c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16, dx = x + c0 * L * run, dy = y + s0 * L * run, i, s = c0 >= 0 ? 1 : -1;
  for (i = 0; i < 5; i++) { var dq = u01((t - i * 0.05) / 0.9), dd = L * (i + 0.5) / 5; if (dq <= 0 || dq >= 1 || dd > L * run) continue; G.dust(g, x + c0 * dd, y + 6 + s0 * dd, dq, i + 3, 0.5 * (1 - dq * dq), false); }      // 달려온 길의 흙먼지
  if (a > 0) { G.streak(g, dx - c0 * 26, dy - 2 - s0 * 26, dx, dy - 2, 4, JJ.yl, 0.6 * a); G.shadow(g, dx, dy + 4, 7, 0.3 * a);
    g.save(); g.globalAlpha *= a; g.translate(dx, dy + 1 - bob); g.scale(s * 1.45, 1.45); g.fillStyle = JJ.ws; g.beginPath(); el(g, 0, 0.8, 7.6, 5); el(g, 6.2, -2.4, 4.2, 3.8); el(g, -6.4, -1.6, 2, 2); g.fill(); g.fillStyle = JJ.w; g.beginPath(); el(g, 0, 0, 7, 4.4); el(g, 6, -3, 3.6, 3.2); el(g, 3, -6, 1.6, 2.4); el(g, -6.2, -2.4, 1.6, 1.6); el(g, -3, -2.6, 2.6, 2); el(g, 2, -2.4, 2.4, 2); g.fill(); g.fillStyle = JJ.k; g.beginPath(); el(g, 7.6, -3.4, 0.8, 0.8); el(g, 9.4, -2.2, 0.7, 0.6); g.fill(); g.restore(); }      // 달리는 흰 강아지 (솜뭉치): 그늘과 흰 털
  var k = u01((t - 0.28) / 0.6); if (k > 0 && k < 1) { var ex = x + c0 * L, ey = y + s0 * L - 4; G.hit(g, ex, ey, 36, k, JJ.y, 5); G.ring(g, ex, ey + 8, 10 + 64 * G.out(k), JJ.r, (1 - k) * (1 - k), { w: 5 * (1 - k) + 1 }); G.ring(g, ex, ey + 8, 6 + 46 * G.out(k), JJ.yl, (1 - k) * 0.8, { w: 1.8 }); G.pillar(g, ex, ey + 8, 12 * (1 - k), 70 * G.out(k * 2), JJ.y, (1 - k) * 0.7); G.dust(g, ex, ey + 8, k, 17, 0.6 * (1 - k * k), true); if (k < 0.2) G.glow(g, ex, ey, 34, '#ffffff', (1 - k / 0.2) * 0.6);
    g.save(); g.globalAlpha *= 1 - k; for (i = 0; i < 9; i++) { var an = i / 9 * PI * 2 + 0.3, d = 14 + 56 * G.out(k) * (0.6 + 0.4 * hs(i, 3)); g.fillStyle = '#a87a10'; jjStar(g, ex + cos(an) * d, ey + sin(an) * d * 0.7 - 16 * sin(PI * k) + 0.8, 2.5); g.fillStyle = i % 2 ? JJ.y : JJ.yl; jjStar(g, ex + cos(an) * d, ey + sin(an) * d * 0.7 - 16 * sin(PI * k), 2.2); } g.restore(); }      // 끝에서 터지는 별빛
} });
X.kind('jj_beam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = fade(f, 0.6), ch = u01(t / p.go), c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16, i, tm = G.t(V, time), hx = x + c0 * 6, hy = y - 8 + s0 * 6;
  if (t < p.go) { G.orb(g, hx, hy, 1.5 + 4 * ch, JJ.y, 0.5 + 0.5 * ch); if (!V.lite) G.lines(g, hx, hy, 5 + 16 * (1 - ch), 10 + 26 * (1 - ch), 8, 3, JJ.yl, 0.6 * ch); g.save(); g.globalAlpha *= ch; for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2 + tm * 2; g.fillStyle = i % 2 ? JJ.y : JJ.w; jjStar(g, hx + cos(an) * (16 - 8 * ch), hy + sin(an) * (12 - 6 * ch), 1); } g.restore(); return; }      // 두 팔을 모은다
  var q = G.out((t - p.go) / 0.2), on = 1 - u01((t - p.go - 0.25) / 0.3); if (on <= 0) return;
  for (i = -1; i <= 1; i++) G.beam(g, hx - s0 * i * 4, hy + c0 * i * 4, hx + c0 * L * q - s0 * i * 14, hy + s0 * L * q + c0 * i * 14, i ? 2.2 : 3.6, JJ.y, on, tm + i);
  g.save(); g.globalAlpha *= a * on; for (i = 0; i < 9; i++) { var z = hs(i, 3) * q, sx = x + c0 * L * z + (hs(i, 5) - 0.5) * 20, sy = y - 8 + s0 * L * z + (hs(i, 7) - 0.5) * 16, tw = V.calmN ? 1 : 0.6 + 0.4 * sin(time * 12 + i); g.fillStyle = i % 3 ? JJ.yl : JJ.w; jjStar(g, sx, sy, 1.2 * tw); } g.restore();      // 반짝이는 별
} });
both('jjangi', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('jjangi', big, { motion: big ? '가짜 다섯과 함께 빔 흉내' : '강아지를 타고 엉덩이 흔들며 돌진',
    cast: function (c) { open(c).dim(last + 0.5).castPose(JJ.r).pose('shake', 0.4, 2).sfx('shout'); c.o = c.e && c.e.from || [c.ux, c.uy]; if (big) c.fx('jj_beam', { x: c.o[0], y: c.o[1], a: c.ang, len: 6, go: B[0], dur: B[0] + 0.6 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; if (big && !L) { c.sfx('zap').boom('thunderBig').shake(0.2).stop(0.03).flash(JJ.yl, 0.05); if (G) G.buzz(c, [40, 30, 50]); return; }
      c.fx('jj_dog', { x: c.o[0], y: c.o[1], a: c.ang, len: 6, dur: 1.2 }); c.boom('kick').sfx('swoosh').shake(0.32).stop(0.05); if (G) G.buzz(c, [60, 30, 90]); c.at(0.28, function (c2) { c2.boom('slam').shake(0.24).flash('#ffffff', 0.05); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [JJ.r, JJ.y], 5, { spd: 70, up: 40, life: 0.4, size: 2 }); }, 6); } });
});

// ── 계백 (둘째 마당에서 다시 그림 · 붓은 K.G): 칼을 땅에 꽂자 등 뒤에 창과 깃발을 든 결사대의 그림자가 줄지어 일어선다. 함께 내달려 베고 나면 꽂힌 깃발과 칼자국이 남는다 ──
var GB = { k: '#1a1a24', r: '#c8303a', rl: '#ff7a6a', st: '#c8ccd4', d: '#5a4a3a' };
function gbMan(g, x, y, s, dir, low, flag, a, wave) {      // 결사대 한 사람의 그림자: 투구 · 몸 · 다리, 창(내달릴 때 앞으로 눕는다)이나 깃발
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.globalAlpha *= a;
  g.fillStyle = GB.r; g.globalAlpha *= 0.5; g.beginPath(); el(g, 0, 7.4, 5, 1.6); g.fill(); g.globalAlpha /= 0.5;
  g.fillStyle = '#12121c'; g.beginPath(); el(g, 0, -7, 2.3, 2.3); g.fill(); poly(g, [-2.8, -5, 2.8, -5, 3.4, 2, -3.4, 2]); poly(g, [-3, 2, -0.6, 2, -1.2 - low * 2, 7, -3.4 - low * 2, 7]); poly(g, [0.6, 2, 3, 2, 3.6 + low * 2.4, 7, 1.4 + low * 2.4, 7]); poly(g, [-3.2, -9, 3.2, -9, 0, -11.6]);
  g.fillStyle = '#3a2a3a'; poly(g, [-2.2, -4.6, 0, -4.6, 0, 1.4, -2.8, 1.4]);
  var an = -PI / 2 + low * 1.25, c0 = cos(an), s0 = sin(an); g.strokeStyle = '#12121c'; g.lineWidth = 1.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(3 - c0 * 4, -1 - s0 * 4); g.lineTo(3 + c0 * 15, -1 + s0 * 15); g.stroke();
  if (flag) { g.fillStyle = '#6a1018'; poly(g, [3 + c0 * 15, -1 + s0 * 15, 3 + c0 * 15 - 8, -1 + s0 * 15 + 1.4 + wave, 3 + c0 * 15 - 7, -1 + s0 * 15 + 6 + wave, 3 + c0 * 9, -1 + s0 * 9]); g.fillStyle = GB.r; poly(g, [3 + c0 * 15, -1 + s0 * 15, 3 + c0 * 15 - 7, -1 + s0 * 15 + 1.4 + wave, 3 + c0 * 15 - 6.4, -1 + s0 * 15 + 4 + wave, 3 + c0 * 10.6, -1 + s0 * 10.6]); }
  else { g.fillStyle = GB.st; poly(g, [3 + c0 * 15 - s0 * 1.3, -1 + s0 * 15 + c0 * 1.3, 3 + c0 * 19, -1 + s0 * 19, 3 + c0 * 15 + s0 * 1.3, -1 + s0 * 15 - c0 * 1.3]); }
  g.restore();
}
X.kind('gb_rank', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = fade(f, 0.75), i, n = V.lite ? 6 : p.big ? 12 : 9, dir = p.dir || 1, tm = G.t(V, time), d = u01(t / 0.12), hitq = (t - p.go) / 0.6, run = u01((t - p.go + 0.1) / 0.16), gone = u01((t - p.go - 0.12) / 0.3);
  G.pool(g, x, y + 6, 30 * G.out(t / 0.3), GB.r, 0.5 * a); G.ring(g, x, y + 6, 34 * G.out(t / 0.35), GB.r, 0.7 * a * (1 - u01(t / p.go)), { w: 1.4 });
  for (i = 0; i < n; i++) { var row = i % 3, col = Math.floor(i / 3), rise = G.out((t - 0.05 - i * 0.03) / 0.26), ox = x - dir * (row === 1 ? 14 + col * 9 : col * 9 - 4) + dir * run * run * (26 + col * 6), oy = y + 4 + (row - 1) * (15 + col * 3), fa = a * rise * (1 - gone); if (rise <= 0 || fa <= 0) continue;
    if (run > 0 && run < 1) G.streak(g, ox - dir * 16, oy - 4, ox, oy - 4, 2, GB.r, 0.5 * fa);
    gbMan(g, ox, oy + 6 * (1 - rise), 1.05, dir, run, i % 4 === 1, fa * 0.92, V.calmN ? 0 : sin(time * 9 + i) * 1.2); }      // 줄지어 일어서 함께 내달리는 그림자들
  g.save(); g.globalAlpha *= a; g.translate(x + dir * 6, y + 6 - 40 * (1 - d * d)); G.blade(g, 0, -26, PI / 2, 19, 2, GB.st, { hilt: GB.d, guard: GB.r, glint: t < 0.5 ? 0.8 * (1 - t / 0.5) : 0 }); g.restore();      // 땅에 꽂힌 칼
  if (!V.lite) G.embers(g, x, y + 8, 60, 40, tm * 1.6, 5, GB.rl, 8, a * (hitq < 0 ? 1 : 0.5));
  if (hitq >= 0 && hitq < 1) { var R = p.big ? 38 : 30; G.slash(g, x, y - 4, -PI / 2, R, hitq, GB.r, { arc: 6.1, w: 0.3, dir: dir, sq: 0.66, stay: 0.4 }); G.slash(g, x, y - 4, -PI / 2, R * 0.84, u01(hitq * 1.1 - 0.05), GB.st, { arc: 6.1, w: 0.14, dir: dir, sq: 0.66, stay: 0.4 });
    G.ring(g, x, y + 6, 14 + (p.big ? 60 : 46) * G.out(hitq), GB.rl, (1 - hitq) * (1 - hitq), { w: 4.4 * (1 - hitq) + 1 }); G.hit(g, x, y - 4, R, hitq, GB.r, 5); G.pillar(g, x, y + 6, 10 * (1 - hitq), (p.big ? 90 : 64) * G.out(hitq * 2), GB.r, (1 - hitq) * 0.6);
    for (i = 0; i < (p.big ? 6 : 4); i++) { var an = i / (p.big ? 6 : 4) * PI * 2 + 0.5, bq = u01(hitq * 1.6 - i * 0.05); if (bq > 0 && bq < 1) { G.streak(g, x + cos(an) * (R + 14), y - 4 + sin(an) * (R + 14) * 0.7, x + cos(an) * (R - 14), y - 4 + sin(an) * (R - 14) * 0.7, 2.4, GB.st, 1 - bq); } }      // 사방에서 함께 찌르는 창
    if (!V.lite) G.dust(g, x, y + 6, hitq, 9, 0.5 * (1 - hitq * hitq), false); }
} });
// 남는 것: 꽂힌 깃발 둘과 엇갈린 칼자국 (달궈졌다가 식는다)
X.kind('gb_left', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.6), hot = 1 - u01(t / 1.5), i, dir = p.dir, wv = V.calmN ? 0 : sin(time * 5) * 1.4; y += 6;
  G.soft(g, x, y, 34, '#1a0a0a', 0.5 * a, 0.7);
  g.save(); g.globalAlpha *= 0.85 * a; g.lineCap = 'round'; g.strokeStyle = '#140608'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 28, y - 5); g.quadraticCurveTo(x, y - 2, x + 28, y + 5); g.moveTo(x - 24, y + 7); g.quadraticCurveTo(x, y + 2, x + 24, y - 7); g.stroke(); g.strokeStyle = '#6a4a48'; g.lineWidth = 0.7; g.stroke(); g.restore();
  if (hot > 0) { G.streak(g, x - 26, y - 4.6, x + 26, y + 4.6, 1.8, GB.r, 0.8 * a * hot); G.streak(g, x - 22, y + 6.6, x + 22, y - 6.6, 1.8, GB.r, 0.8 * a * hot); }
  for (i = -1; i <= 1; i += 2) { var fx = x + i * 24 + dir * 8, fy = y + i * 4, pl = G.out(t / 0.2); g.save(); g.globalAlpha *= a; g.strokeStyle = '#2a1a14'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + i * 2, fy - 22 * pl); g.stroke(); g.fillStyle = '#6a1018'; poly(g, [fx + i * 2, fy - 22 * pl, fx + i * 2 - dir * 10, fy - 20 * pl + wv, fx + i * 2 - dir * 9, fy - 13 * pl + wv, fx + i * 1.2, fy - 13 * pl]); g.fillStyle = GB.r; poly(g, [fx + i * 2, fy - 22 * pl, fx + i * 2 - dir * 9, fy - 20 * pl + wv, fx + i * 2 - dir * 8.2, fy - 15.4 * pl + wv, fx + i * 1.4, fy - 15 * pl]); g.restore(); G.shadow(g, fx, fy + 1, 4, 0.3 * a); }
} });
X.kind('gb_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞은 이들 (한 조각이 모두 그린다)
  var G = K.G; if (!G) return; var P = p.pts, i; for (i = 0; i < P.length; i++) { var px0 = x + P[i][0] * 16, py0 = y + P[i][1] * 16 - 8; G.slash(g, px0, py0, -0.7 + i * 1.1, 17, f, GB.st, { arc: 2.6, w: 0.32, dir: i % 2 ? -1 : 1 }); G.glow(g, px0, py0, 12, GB.r, (1 - f) * 0.6); if (!V.lite) G.sparks(g, px0, py0, f, i + 3, GB.rl, { n: 5, r: 16, up: 0.4, len: 5 }); }
} });
both('gyebaek', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('gyebaek', big, { motion: big ? '결사대 여섯과 마지막 칼' : '칼을 꽂고 결사대를 일으키기',
    cast: function (c) { open(c).dim(last + 0.7).castPose(GB.r).pose('sink', 0.25, 3).sfx('shout').sfx('pike_thrust'); c.gd = c.dx >= 0 ? 1 : -1; c.fx('gb_rank', { x: c.ux, y: c.uy, dir: c.gd, go: last, big: big, dur: last + 1.4 }); c.shake(0.14); if (K.G) K.G.buzz(c, [20, 40, 30]); },
    beat: function (c) { var G = K.G, P = []; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); }, 8); if (P.length) c.fx('gb_cut', { x: c.ux, y: c.uy, pts: P, dur: 0.4 }); c.fx('gb_left', { x: c.ux, y: c.uy, dir: c.gd, dur: 3.2 });
      c.boom('slam').boom('quakeHit').sfx('slash').shake(big ? 0.44 : 0.34).stop(0.07).flash(GB.st, 0.06).light(c.ux, c.uy, 44, GB.r, 0.7, 0.3); if (big) c.wash(GB.r, 0.06, 0.5); if (G) G.buzz(c, [70, 30, 120]); c.at(0.16, function (c2) { c2.shake(0.2); }); } });
});

// ── 퀴리: 광석을 담은 병이 깨지며 푸른 빛이 땅속으로 번진다 ──
var CU = { k:'#101433', b:'#1954ac', m:'#05c8dc', g:'#81ffdc', y:'#fff393' };
function cuPrism(g, x, y, a, h, w, hot) {
  if (h < 4) return;
  g.save(); g.translate(x, y); g.rotate(a);
  g.fillStyle = CU.k; poly(g, [0,1,-w,-h*.63,0,-h,w,-h*.71,w*.6,-h*.13]);
  g.fillStyle = hot ? CU.m : CU.b; poly(g, [0,-2,-w*.8,-h*.63,0,2-h,w*.82,-h*.7,w*.42,-h*.2]);
  g.fillStyle = hot ? CU.y : CU.g; poly(g, [0,-2,-w*.8,-h*.63,0,2-h,w*.19,-h*.61]);
  g.fillStyle = W; poly(g, [-w*.8,-h*.63,0,2-h,w*.6,-h*.71,0,-h*.55]);
  g.restore();
}
X.kind('cu_vial', { L:1, ink:true, draw:function (g, p, f, time, V, x, y) {
  var calm = V.calmN, lean = calm || V.lite || V.fxK < 1, q = u01(p.t/p.at), i, r, s;
  function bar(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x,y,w,h); }
  // 먼저 치켜들고 포물선을 그린다. 꼬리는 병과 같은 궤적 위에만 남긴다.
  g.save();
  for (i = lean ? 0 : 11; i >= 0; i--) {
    r = u01(q-i*.019); s = u01((r-.16)/.84);
    var bx = x+p.dx*(1-s), by = y+(p.dy-13)*(1-s)-7-4*s*(1-s)*(calm ? 7 : 21);
    if (!i) { g.translate(Math.round(bx),Math.round(by)); break; }
    g.globalAlpha = 1-i/12;
    bar(Math.round(bx)-4,Math.round(by)-2,5,4,i%3 ? CU.g : W);
  }
  g.globalAlpha = 1;
  if (p.big) {
    var a = calm ? 0 : PI*q*2;
    for (i = -1; i <= 1; i += 2) cuPrism(g,17*i*cos(a),6+11*i*sin(a),i*.4*cos(a),16,4,true);
  }
  if (!calm) g.rotate((p.dx > 0 ? -1 : 1)*(.32-r*.96));
  // 코르크 마개와 두꺼운 유리 테, 수면 아래 잠긴 광석
  bar(-4,-16,8,16,CU.k); bar(-3,-15,6,4,'#cf722c'); bar(-3,-15,5,2,CU.y);
  bar(-5,-12,10,4,CU.k); bar(-4,-11,8,2,W); bar(-2,-9,4,7,CU.m); bar(-2,-9,2,6,W);
  bar(-7,-6,14,16,CU.k); bar(-10,-3,20,10,CU.k);
  bar(-6,-5,12,14,CU.g); bar(-9,-2,18,8,CU.g);
  bar(-5,-4,10,12,CU.b); bar(-8,-1,16,6,CU.b);
  bar(-7,1,14,4,CU.m); bar(-5,4,10,3,CU.m); bar(-7,0,14,2,W);
  cuPrism(g,1,7,.23,11,4,p.big);
  bar(-8,-2,2,6,W); bar(-6,-4,3,2,W); bar(6,3,2,2,W); bar(-4,7,5,1,W);
  g.restore();
} });
X.kind('cu_shatter', { L:1, ink:true, draw:function (g, p, f, time, V, x, y) {
  var calm = V.calmN, lean = calm || V.lite || V.fxK < 1, n = p.fin ? 3 : 2;
  var q = calm ? 1 : out(.28+f*3), d = u01((f-.21)/.79), i, a, h, r;
  g.save(); g.translate(Math.round(x),Math.round(y)); g.globalAlpha = fade(f,.44);
  // 병 둘레를 돌던 두 결정이 안으로 접히며 기둥을 끌어낸다. 마지막 빛은 사방으로 터진다.
  if (p.big && !p.fin) {
    var close = calm ? .65 : out((f-.09)*2.4), lift = calm ? 0 : d*d*20;
    r = 35-24*close+11*d;
    h = q*(1-d*.78);
    for (i = -1; i <= 1; i += 2) {
      cuPrism(g,i*r,4+lift,i*(.6+close*.64),21*h,5,false);
      cuPrism(g,i*r,-5+lift,i*.29,23*h,6,false);
      cuPrism(g,i*(r+2),4+lift,-i*.35,36*h,8,true);
    }
    cuPrism(g,0,10+lift,0,(40+22*close)*h,11,true);
  } else for (i = -n; i <= n; i++) {
    a = i*(p.fin ? PI*2/7 : .61);
    h = (p.fin ? 47 : 33)*(i%2 ? .73 : 1)*q;
    r = calm ? 0 : d*(p.fin ? 44 : 22);
    cuPrism(g,sin(a)*r,-cos(a)*r+(calm ? 0 : d*d*21),a+(calm ? 0 : i*d*.22),h*(1-d*.86),q*7,p.fin);
  }
  if (!lean) for (i = 0; i < 15; i++) {
    r = 6+f*(28+hs(i,3)*29);
    a = i*2.4;
    g.fillStyle = i%2 ? CU.g : W;
    var dx = Math.round(cos(a)*r), dy = Math.round(sin(a)*r*.53-f*(1-f)*79);
    g.fillRect(dx,dy,2,3);
    if (!(i%3)) { g.fillRect(dx-2,dy+1,6,1); g.fillRect(dx,dy-2,1,7); }
  }
  if (!calm && f < .38) {
    r = (1-f/.38)*(p.big ? 43 : 34); g.globalAlpha = .85; g.fillStyle = W;
    poly(g, [-r,0,-5,-3,0,-r,5,-3,r,0,5,3,0,r*.54,-5,3]);
  }
  g.restore();
} });
X.kind('cu_glow', { L:0, ink:true, draw:function (g, p, f, time, V, x, y) {
  var still = V.calmN, lean = still || V.lite || V.fxK < 1, t = still ? 0 : p.t;
  var swell = out(p.t*3), r = (22+(p.big ? 3 : 1)*sin(t*4.2))*swell, alpha = fade(f,.9);
  var live = V.sim.hz, i, j = 0, h, u, a, b;
  function pool(s, c, op) { g.globalAlpha = op*alpha; g.fillStyle = c; el(g,x,y,r*s,r*s*.76); g.fill(); }
  g.save();
  // 양쪽 화면에서 독을 놓은 순서가 같다. 같은 칸을 덮어썼거나 밀려난 독은 거둔다.
  g.beginPath();
  for (i = 0; i < p.cells.length; i++) {
    var old = p.cells[i];
    while (j < live.length && live[j].id < old.id) j++;
    h = live[j];
    if (!h || h.id !== old.id || h.t0 !== old.t0 || h.by !== p.uid || h.k !== 'poison') continue;
    g.rect(h.x*16,h.y*16,16,16);
    a = h.x*16+8; b = h.y*16+8;
    g.globalAlpha = alpha*swell*.34; g.fillStyle = CU.k; g.fillRect(a-7,b-7,14,14);
    if (!lean && Math.abs(a-x)+Math.abs(b-y) > 24) {
      u = (t*.74+hs(i,7))%1;
      g.globalAlpha = alpha*swell*(1-u);
      g.fillStyle = CU.m; g.fillRect(a-2,b+4,7,1); g.fillRect(a-3,b+2,4,1);
      a += Math.round(3*sin(i+u*4)); b -= Math.round(u*8);
      g.fillStyle = CU.k; g.fillRect(a-2,b,5,5); g.fillStyle = CU.g; g.fillRect(a-1,b+1,3,3);
      g.fillStyle = W; g.fillRect(a-1,b,2,2);
    }
  }
  g.clip();
  pool(1.1,CU.k,.75); pool(1.02,CU.g,.85); pool(.95,CU.b,.9); pool(.75,CU.k,.64); pool(.51,p.big ? CU.g : CU.m,.8);
  // 파편이 가라앉으면 물결 사이로 모서리만 보인다. 각성은 양옆에 결정이 자란다.
  u = u01((p.t-.78)*5);
  if (u && p.big) {
    for (i = -1; i <= 1; i += 2) {
      a = i*r*.82; b = (13+3*sin(t*4.2))*u;
      if (!lean) cuPrism(g,x+a,y+5,i*.92,b*.75,4,false);
      cuPrism(g,x+a,y+5,i*.23,b,4,true);
    }
  } else if (u) for (i = 0; i < 3; i++) {
    a = i*PI*2/3+.26;
    cuPrism(g,x+cos(a)*r*.84,y+sin(a)*r*.65,cos(a)*.74,(9+2*sin(t*3+i))*u,3,false);
  }
  g.restore();
} });
X.kind('cu_pulse', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {
  if (!V.skZone[p.zid]) return;
  var r = V.calmN ? 19 : 27*(1-f*f);
  g.save(); g.globalAlpha = sin(f*PI)*(V.calmN ? .32 : .87);
  g.lineWidth = 3-f*2; g.strokeStyle = CU.y; el(g,x,y,r,r*.78); g.stroke(); g.restore();
} });
both('curie', function (big, S, B) {
  var last = B[B.length - 1];
  function drop(c) { if (c.vial) c.vial.dur = c.vial.t; }
  K.reg('curie', big, { motion: big ? '숨 쉬듯 번지는 빛의 자리' : '유리병을 깨뜨려 빛을 번지게 하기',
    cast: function (c) {
      open(c).dim(last+.6).castPose(CU.g).sfx('magic');
      c.vial = c.fx('cu_vial',{x:c.cx,y:c.cy,dx:(c.ux-c.cx)*16,dy:(c.uy-c.cy)*16,at:last,big:big,dur:last+.1});
    },
    beat: function (c) { if (K.G) K.G.buzz(c, arguments[2] ? [60, 30, 90] : 16);      // 둘째 마당: 박자와 끝내기의 진동
     
      drop(c);
      var cells = [], live = c.V.sim.hz, h, i, j;
      for (i = 0; i < live.length; i++) {
        h = live[i];
        if (h.by !== c.u.id || h.k !== 'poison') continue;
        for (j = 0; j < c.tiles.length; j++) if (h.x === c.tiles[j][0] && h.y === c.tiles[j][1]) {
          cells.push({id:h.id, t0:h.t0, x:h.x, y:h.y}); break;
        }
      }
      c.fx('cu_glow',{x:c.cx,y:c.cy,big:big,cells:cells,uid:c.u.id,dur:S.eff[2].dur});
      c.fx('cu_shatter',{x:c.cx,y:c.cy,big:big,dur:big ? .77 : .64});
      c.sfx('water').shake(big ? .34 : .25).stop(.04);
    },
    zoneTick: function (c,e) { c.fx('cu_pulse',{x:c.cx,y:c.cy,big:big,zid:e.zid,dur:.49}); },
    zoneEnd: function (c) {
      c.fx('cu_shatter',{x:c.cx,y:c.cy,big:big,fin:true,dur:.63});
      c.sfx('boom').shake(.2);
    },
    cancel: drop });
});

// ── 항우 (넷째 바퀴에서 다시 그림): 붉은 술의 큰 창이 땅에 박히자 둘레가 둥글게 갈라지고, 지렛대처럼 밀어 올린 힘에 소나무와 폭포가 달린 산 하나가 뿌리째 뽑혀 떠오른다. 머리 위까지 들린 산이 뒤집혀 그대로 내리꽂혀 산산이 부서진다. 각성은 산을 한 번 더 높이 쳐올린 뒤 창으로 하늘까지 꿰뚫는다 ──
//   시험이 보는 이름과 칸은 그대로다: xy_pike (big count hit) · xy_lift (pike, 땅의 겹)
var XY = { r: '#c8302a', k: '#29192a', gold: '#ffb739', sun: '#fff6be' };
function xySpear() { return F6.bake('xy_sp', 60, 230, 30, 216, function (q) {      // 패왕의 창 (끝이 아래, 원점이 창끝): 넓은 날, 금 용머리 목, 붉은 술, 검붉은 자루
  q.strokeStyle = '#1a0e14'; q.lineWidth = 2; q.fillStyle = F6.lg(q, -5, 0, 5, 0, [0, '#e0604a', 0.45, '#9a2a26', 1, '#45100f']); q.fillRect(-4, -206, 8, 152); q.strokeRect(-4, -206, 8, 152); q.fillStyle = '#ffce5a'; [-196, -150, -104, -72].forEach(function (y) { q.fillRect(-5, y, 10, 6); q.strokeRect(-5, y, 10, 6); }); for (var i = 0; i < 15; i++) { var a = (i - 7) / 7; q.strokeStyle = i % 2 ? '#e8302a' : '#8a1018'; q.lineWidth = 3.4; q.beginPath(); q.moveTo(a * 5, -60); q.quadraticCurveTo(a * 20, -74, a * 25 + 3 * hs(i, 2), -94 - 15 * hs(i, 3)); q.stroke(); } q.strokeStyle = '#1a0e14'; q.lineWidth = 2; q.fillStyle = F6.lg(q, 0, -66, 0, -48, [0, '#fff0a8', 0.5, '#e0a028', 1, '#7a4a0c']); q.beginPath(); q.moveTo(-9, -66); q.quadraticCurveTo(-14, -56, -7, -47); q.lineTo(7, -47); q.quadraticCurveTo(14, -56, 9, -66); q.closePath(); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, -14, 0, 14, 0, [0, '#5a6478', 0.3, '#c8d2e2', 0.5, '#ffffff', 0.53, '#8a96ac', 1, '#3a4254']); q.beginPath(); q.moveTo(0, 6); q.bezierCurveTo(-8, -10, -16, -24, -13, -38); q.quadraticCurveTo(-10, -48, 0, -50); q.quadraticCurveTo(10, -48, 13, -38); q.bezierCurveTo(16, -24, 8, -10, 0, 6); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = '#1a0e1480'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(0, -46); q.lineTo(0, -2); q.stroke();
}, 2.6); }
function xyMount() { return F6.bake('xy_mt', 190, 190, 95, 95, function (q) {      // 뿌리째 뽑힌 산: 위는 소나무 숲과 폭포, 아래는 거꾸로 선 바위와 늘어진 뿌리
  var i, a, T = [[-82, 6], [-70, -14], [-54, -22], [-40, -46], [-24, -56], [-10, -80], [4, -74], [18, -52], [36, -44], [48, -22], [68, -12], [82, 6]], U = [[82, 6], [62, 22], [54, 40], [36, 46], [26, 66], [8, 62], [-4, 86], [-18, 62], [-36, 58], [-44, 36], [-66, 26], [-82, 6]]; function path(A) { q.beginPath(); A.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); } q.strokeStyle = '#1a1014'; q.lineWidth = 2.6; path(U); q.fillStyle = F6.lg(q, -60, 0, 60, 30, [0, '#b07a4a', 0.4, '#7a4c2c', 1, '#2e1a12']); q.fill(); q.stroke(); q.save(); path(U); q.clip(); for (i = 0; i < 30; i++) { var x = -80 + 160 * hs(i, 2), y = 4 + 76 * hs(i, 3); q.fillStyle = i % 3 ? '#3e2416' : '#c8946a'; q.globalAlpha = 0.5; q.beginPath(); q.moveTo(x, y); q.lineTo(x + 13, y + 3); q.lineTo(x + 7, y + 17); q.lineTo(x - 3, y + 9); q.fill(); } q.restore(); for (i = 0; i < 12; i++) { q.strokeStyle = i % 2 ? '#4a2c18' : '#8a5e3a'; q.lineWidth = 2.6 - 0.12 * i; a = -62 + i * 11; q.beginPath(); q.moveTo(a, 30 + 22 * (1 - Math.abs(a) / 70)); q.quadraticCurveTo(a + 6 * (hs(i, 4) - 0.5), 54 + 14 * hs(i, 6), a + 20 * (hs(i, 5) - 0.5), 66 + 26 * hs(i, 7)); q.stroke(); }
  q.strokeStyle = '#1a1014'; q.lineWidth = 2.6; path(T); q.fillStyle = F6.lg(q, -60, -60, 60, 0, [0, '#a8c878', 0.35, '#5a8a4e', 0.7, '#2e5640', 1, '#16302a']); q.fill(); q.stroke(); q.save(); path(T); q.clip(); for (i = 0; i < 22; i++) { x = -76 + 152 * hs(i, 8); y = -72 + 76 * hs(i, 9); q.fillStyle = i % 2 ? '#8a8e8a' : '#1e3e34'; q.globalAlpha = 0.5; q.beginPath(); q.moveTo(x, y); q.lineTo(x + 11, y + 8); q.lineTo(x + 3, y + 20); q.lineTo(x - 5, y + 9); q.fill(); } q.globalAlpha = 1; q.fillStyle = F6.lg(q, 8, 0, 20, 0, [0, '#8ad0f0', 0.5, '#ffffff', 1, '#6ab0e0']); q.beginPath(); q.moveTo(10, -58); q.lineTo(16, -56); q.lineTo(20, 8); q.lineTo(9, 8); q.fill(); q.restore(); for (i = 0; i < 15; i++) { x = -70 + i * 10; y = -6 - 46 * (1 - Math.abs(x) / 78) + 12 * hs(i, 3); if (x > 2 && x < 24) continue; q.strokeStyle = '#3a2210'; q.lineWidth = 2; q.beginPath(); q.moveTo(x, y + 4); q.lineTo(x, y - 7); q.stroke(); [[0, -7, 8.4], [0, -13, 6.4], [0, -18, 4]].forEach(function (b) { q.fillStyle = '#0e2a1e'; q.beginPath(); q.moveTo(x - b[2] - 1, y + b[1] + 4); q.lineTo(x, y + b[1] - 7); q.lineTo(x + b[2] + 1, y + b[1] + 4); q.fill(); q.fillStyle = '#3a8a50'; q.beginPath(); q.moveTo(x - b[2] + 0.6, y + b[1] + 2.6); q.lineTo(x - 0.6, y + b[1] - 5); q.lineTo(x + b[2] * 0.3, y + b[1] + 2.6); q.fill(); }); }
}, 2.4); }
function xyHole() { return F6.bake('xy_hole', 300, 206, 150, 103, function (q) {      // 산이 뽑힌 자리: 들쭉날쭉한 풀 가장자리, 층진 흙벽, 검은 바닥
  var i, k, n = 34, P = []; q.scale(1, 0.66); for (i = 0; i < n; i++) P.push([i / n * PI * 2, 104 + 26 * (hs(i, 2) - 0.5) + (i % 2 ? 6 : -6)]); q.fillStyle = F6.rg(q, 0, 0, 90, 148, [0, '#1a0e08c0', 0.5, '#1a0e0860', 1, '#1a0e0800']); q.beginPath(); q.arc(0, 0, 148, 0, PI * 2); q.fill(); [['#8ad060', 1.05, -3], ['#2e5a2a', 1.03, 0], ['#b07a48', 1, 3], ['#7a4c2a', 0.93, 8], ['#4a2a16', 0.85, 13], ['#22120a', 0.75, 18], ['#0a0504', 0.62, 23]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); P.forEach(function (p) { q.lineTo(cos(p[0]) * p[1] * c[1], sin(p[0]) * p[1] * c[1] + c[2]); }); q.closePath(); q.fill(); }); for (i = 0; i < 20; i++) { k = i * 2.4; var r = 70 + 26 * hs(i, 4); q.fillStyle = i % 2 ? '#a89a86' : '#6a5a4a'; q.beginPath(); q.ellipse(cos(k) * r, sin(k) * r + 12, 4 + 4 * hs(i, 5), 4, k, 0, PI * 2); q.fill(); }
}, 2); }
function xyChunk(k) { return F6.bake('xy_ck' + k, 50, 44, 25, 22, function (q) { var P = [[[-20, 2], [-12, -15], [5, -18], [20, -6], [16, 12], [-4, 17]], [[-17, 8], [-15, -10], [2, -17], [18, -9], [13, 13]], [[-21, -3], [-6, -14], [13, -13], [20, 4], [4, 16], [-14, 12]]][k]; q.beginPath(); P.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); q.fillStyle = F6.lg(q, -14, -16, 14, 16, [0, '#d8a878', 0.4, '#8a5a36', 1, '#2e1a10']); q.fill(); q.strokeStyle = '#1a1014'; q.lineWidth = 1.8; q.stroke(); q.save(); q.clip(); q.fillStyle = '#5aa850'; q.beginPath(); q.moveTo(-24, -7); q.lineTo(0, -12); q.lineTo(24, -7); q.lineTo(22, -22); q.lineTo(-22, -22); q.fill(); q.fillStyle = '#a8e070'; q.fillRect(-20, -18, 30, 3.4); q.restore(); q.beginPath(); q.moveTo(-4, -8); q.lineTo(2, 3); q.lineTo(-5, 12); q.stroke(); }, 2.6); }
X.kind('xy_lift', { L: 0, ink: true, draw: function (g, part, f, time, V, x, y) {
  var G = K.G, p = part.pike; if (!G || !p) return; var t = part.t, v = F6.view(V), b0 = p.at[0], last = p.at[p.at.length - 1], on = G.io(t / 0.25) * (1 - G.io((t - last - 0.7) / 1.2)), al = 1 - G.io((t - last - 2.3) / (part.dur - last - 2.3)), e, i, S = p.big ? 1 : 0.86, q = t - last; y += 7;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.56; g.fillStyle = '#2e120c'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (t < b0) { e = u01((t - 0.1) / (b0 - 0.1)); if (e > 0) { G.soft(g, x, y, 80 * e, '#160a06', 0.7, 0.6); G.crack(g, x, y - 4, 96 * S * e, 4, 0.95, XY.gold); G.ring(g, x, y, 104 * S * e, XY.gold, 0.7, { w: 2, sq: 0.66 }); } return; }
  e = G.back(u01((t - b0) / 0.2)); F6.put(g, xyHole(), x, y, 0, S * e * 0.92, null, al); if (q < 0) G.glow(g, x, y + 6, 78, '#ff9a3a', 0.5 * on, 0.6); else { G.glow(g, x, y, 110, '#ff8a3a', al * 0.6 * (1 - u01(q / 1.4)), 0.6); for (i = 0; i < 15; i++) { var fl = 0.25 + 0.3 * hs(i, 3); if (q < fl) continue; var a = i * 2.4, r = (36 + 84 * hs(i, 5)) * S; G.soft(g, x + cos(a) * r, y + 4 + sin(a) * r * 0.66, 15 * (0.6 + 0.5 * hs(i, 6)), '#0a0504', 0.5 * al, 0.45); F6.put(g, xyChunk(i % 3), x + cos(a) * r, y - 3 + sin(a) * r * 0.66, i, 0.4 + 0.44 * hs(i, 6), null, al); } }
} });
X.kind('xy_pike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, v = F6.view(V), big = p.big, n = p.at.length, b0 = p.at[0], last = p.at[n - 1], i, k, e, S = big ? 0.94 : 0.8, q, d = p.dir, tm = V.calmN ? 0 : t, M = xyMount(), Sp = xySpear(), up, my, rot, mx = x, hiY = Math.max(v.top + 74, y - 116);
  // 창: 꽂히고, 지렛대로 젖혀 산을 올린다
  k = u01(t / 0.14); var lean = t < b0 ? 0 : G.io((t - b0) / 0.22) * 0.62, sa = 1 - u01((t - last + (big ? 0.34 : 0.1)) / 0.14); if (sa > 0) { e = k * k; var sx = x + d * 15, sy = y + 14 - (1 - e) * 170; if (k < 1) G.streak(g, sx, sy - 200, sx, sy - 40, 11, XY.r, 0.7); G.soft(g, sx, y + 12, 15, '#0a0504', 0.6 * sa, 0.4); g.save(); g.beginPath(); g.rect(sx - 190, v.y0 - 60, 380, y + 13 - v.y0 + 60); g.clip(); F6.put(g, Sp, sx, sy + 12, -d * lean + (t > 0.14 && t < 0.3 ? sin(t * 80) * 0.05 : 0), 0.66, null, sa); g.restore(); q = (t - 0.14) / 0.4; if (q > 0 && q < 1) { G.glow(g, sx, y + 8, 46, XY.sun, 1 - q); G.ring(g, sx, y + 10, 10 + 74 * G.out(q), XY.gold, (1 - q) * (1 - q), { w: 6 * (1 - q) + 1, sq: 0.62 }); G.debris(g, sx, y + 8, q, 3, '#8a6238', { n: 9, r: 52, h: 34, s: 3.4, dark: '#2a180c' }); } }
  // 산: 첫 박자에 뽑혀 떠오르고 (각성은 둘째 박자에 한 번 더), 마지막에 뒤집혀 떨어진다
  if (t >= b0 && t < last + 0.04) { up = V.calmN ? 1 : G.back(u01((t - b0) / 0.26)); my = y + 26 + (hiY - y - 26) * up; rot = 0.05 * sin(tm * 9); if (big) { k = t - p.at[1]; if (k > 0) { my -= 62 * sin(PI * u01(k / (last - p.at[1] - 0.12))) * 0.9; rot += d * PI * 2 * G.io(k / (last - p.at[1] - 0.14)) * 0.5; } } q = u01((t - last + 0.16) / 0.16); if (q > 0) { my += (y - 20 - my) * q * q; if (!big) rot += d * PI * G.out(q); for (i = -2; i <= 2; i++) G.streak(g, mx + i * 30, my - 150, mx + i * 30, my - 30, 7, i % 2 ? '#ffb05a' : '#ffffff', 0.6 * q); } G.soft(g, x, y + 8, 62 + 20 * q, '#0a0504', 0.3 + 0.4 * q, 0.5); G.glow(g, mx, my, 100 * S, '#ff8a3a', 0.3); g.save(); g.beginPath(); g.rect(v.x0 - 20, v.y0 - 90, v.w + 40, y + 32 - v.y0 + 90 + (1 - up < 0 ? 60 : 0)); if (up < 0.9) g.clip(); F6.put(g, M, mx + (t - b0 < 0.3 ? sin(t * 90) * 2 : 0), my, rot, S, null, 1); g.restore(); if (!V.lite) for (i = 0; i < 12; i++) { k = (tm * 1.9 + hs(i, 3)) % 1; G.debris(g, mx + (hs(i, 4) - 0.5) * 130 * S, my + 36 * S + (y - my) * k * k, 0.5, i, i % 2 ? '#8a5e3a' : '#5aa850', { n: 1, r: 3, h: 0, s: 2.8, dark: '#2a180c' }); } }
  for (i = 0; i < n - 1; i++) { q = (t - p.at[i]) / 0.55; if (q <= 0 || q >= 1) continue; G.glow(g, x, y, 90, '#ffb05a', (1 - q) * 0.8); G.ring(g, x, y + 8, 30 + 100 * G.out(q), i ? '#ff6a4a' : XY.gold, (1 - q) * (1 - q), { w: 9 * (1 - q) + 1, sq: 0.64 }); G.debris(g, x, y + 8, q, i + 5, '#8a6238', { n: 14, r: 108, h: 56, s: 4.4, dark: '#2a180c' }); for (k = 0; k < 6; k++) { e = k * 1.05; G.dust(g, x + cos(e) * 92 * S, y + 9 + sin(e) * 58 * S, q, k, 0.8 * (1 - q * q), false); } if (i) { k = G.out(q * 2); G.slash(g, x, y - 6, d > 0 ? 0 : PI, 84, q, '#ff6a4a', { arc: 5.4, w: 0.24, dir: d, sq: 0.62 }); } }
  q = t - last; if (q > 0) { e = q / 1.15; if (q < 0.12) G.glow(g, x, y - 10, 124, '#fff2d0', (1 - q / 0.12) * 0.85); if (e < 1) { G.glow(g, x, y - 8, 120, '#ff7a2a', (1 - e) * 0.7); G.ring(g, x, y + 8, 24 + 136 * G.out(e * 1.3), XY.sun, Math.pow(1 - e, 3), { w: 11 * (1 - e) + 1, sq: 0.64 }); for (i = 0; i < (V.lite ? 9 : 20); i++) { var fl = 0.5 + 0.35 * hs(i, 3), z = u01(q / fl); if (z >= 1) continue; k = i * 2.4; var r = (36 + 92 * hs(i, 5)) * S * z; F6.put(g, xyChunk(i % 3), x + cos(k) * r, y - 6 + sin(k) * r * 0.66 - (46 + 62 * hs(i, 6)) * 4 * z * (1 - z), i + z * 9, 0.44 + 0.5 * hs(i, 7), null, 1); } for (i = 0; i < 9; i++) { k = i * 0.7 + 0.2; r = 44 + 74 * G.out(e * 1.3); G.dust(g, x + cos(k) * r, y + 8 + sin(k) * r * 0.6, e, i + 20, 0.85 * (1 - e * e), i % 2 === 0); } G.sparks(g, x, y - 8, u01(q / 0.7), 6, XY.sun, { n: 22, r: 122, up: 0.8, len: 14, w: 2 }); }
    if (big) { k = u01((q + 0.02) / 0.2); e = 1 - G.io((q - 0.85) / 0.4); if (e > 0) { sy = y - 30 - (y - v.y0 - 60) * G.out(k) * 0.34; g.save(); g.translate(x, sy); g.rotate(PI); F6.put(g, Sp, 0, 108 * 0.86, 0, 0.86, null, e); g.restore(); G.pillar(g, x, y + 8, 21 * e, (y - v.y0 + 40) * G.out(k), XY.r, e * 0.75); G.streak(g, x, y, x, v.y0 - 20, 11 * e, XY.gold, e * 0.8); } } }      // 하늘까지 꿰뚫는 창
} });
both('xiangyu', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('xiangyu', big, { motion: big ? '산을 뽑아 던지고 하늘까지 꿰뚫기' : '창으로 산을 뿌리째 뽑아 엎기',
    cast: function (c) { open(c).castPose(XY.r).pose('sink', B[0], 3).sfx('shout'); c.pike = c.fx('xy_pike', { x: c.ux, y: c.uy, at: B, big: big, dir: c.dx < 0 ? -1 : 1, dur: last + 1.35, count: 0, hit: 0 }); if (c.pike) c.earth = c.fx('xy_lift', { x: c.ux, y: c.uy, pike: c.pike, dur: last + 4.2 }); c.at(0.14, function (c2) { c2.sfx('pike_thrust').shake(0.3); if (K.G) K.G.buzz(c2, 40); }); },
    beat: function (c, i, L) { if (K.G) K.G.buzz(c, L ? [100, 40, 160] : [50, 20, 50]); if (c.pike) { c.pike.hit = c.pike.t; c.pike.count = i + 1; } c.boom(L ? 'slam' : 'quakeHit').shake(L ? 0.6 : 0.38).stop(L ? 0.12 : 0.04); if (L) { c.boom('meteorHit').flash('#fff2d0', 0.1).wash('#ff8a3a', 0.08, 0.6); c.at(0.18, function (c2) { c2.shake(0.36); }); } if (!c.calm) c.hits(function (x, y) { c.burst(x, y, [XY.gold, '#af6141'], L ? 6 : 3, { spd: 90, up: 60, grav: 160, life: 0.5, size: 2 }); }, 8); },
    cancel: function (c) { if (c.pike) c.pike.dur = c.pike.t; if (c.earth) c.earth.dur = c.earth.t; } });
});
// ── 타쿠미 (둘째 마당에서 다시 그림 · 붓은 K.G): 노란 불빛이 굽은 길을 긋고, 그 뒤로 검은 바퀴 자국과 뭉게뭉게 이는 두 줄 흰 연기가 남는다. 각성은 길 가장자리에서 불티가 튄다 ──
var TK = { w: '#f4f4f8', g: '#c8c8d0', gd: '#8a8a98', y: '#ffe07a', o: '#ff9a3a' };
function tkAt(p, x, y, z, o) { var c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16, bend = sin(z * PI) * 14 * (p.big ? 1.3 : 1); return [x + c0 * L * z - s0 * (bend + o), y + s0 * L * z + c0 * (bend + o)]; }
X.kind('tk_marks', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅의 바퀴 자국 두 줄
  var t = f * p.dur, a = Math.min(1, t * 10) * fade(f, 0.5), q = u01(t / 0.22), i, n = 16; y += 6;
  g.save(); g.globalAlpha *= a * 0.55; g.strokeStyle = '#14141a'; g.lineWidth = 2; g.lineCap = 'round'; [-4, 4].forEach(function (o) { g.beginPath(); for (i = 0; i <= n * q; i++) { var P = tkAt(p, x, y, i / n, o); g[i ? 'lineTo' : 'moveTo'](P[0], P[1]); } g.stroke(); }); g.restore();
} });
X.kind('tk_drift', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, q = G.out(t / 0.22), i, n = 5, a = fade(f, 0.7), H = tkAt(p, x, y - 2, q, 0), hl = 1 - u01((t - 0.2) / 0.3);
  if (hl > 0) { var B0 = tkAt(p, x, y - 2, Math.max(0, q - 0.3), 0); G.streak(g, B0[0], B0[1], H[0], H[1], 4.4, TK.y, hl * 0.9); G.streak(g, B0[0], B0[1], H[0], H[1], 1.6, '#ffffff', hl); G.glow(g, H[0], H[1], 12, TK.y, 0.7 * hl); if (t > 0.18) { var k = u01((t - 0.18) / 0.32); G.flare(g, H[0], H[1], 22 + 18 * k, '#ffffff', 1 - k, p.a); G.hit(g, H[0], H[1], 34, k, TK.y, 6); G.ring(g, H[0], H[1] + 8, 12 + 70 * G.out(k), '#ffffff', (1 - k) * 0.7, { w: 1.8 }); if (!V.lite) G.debris(g, H[0], H[1] + 6, k, 9, '#3a3a44', { n: 7, r: 34, h: 22, s: 2.4 }); G.ring(g, H[0], H[1] + 8, 8 + 40 * G.out(k), TK.y, (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 }); } }      // 길을 긋는 불빛과 끝의 번쩍임
  [-4, 4].forEach(function (o, s) { for (i = 0; i < n; i++) { var z = (i + 0.5) / n; if (z > q) continue; var dq = u01((t - z * 0.22) / (p.dur - 0.3)), P = tkAt(p, x, y + 2, z, o * (1 + dq)); if (dq >= 1) continue; G.dust(g, P[0], P[1], 0.12 + 0.3 * dq, i * 2 + s + 3, 0.34 * (1 - dq * dq) * a, false, [TK.gd, TK.g, TK.w]); } });      // 두 줄 흰 연기: 세 겹 덩이가 천천히 걷힌다
  var tl = 1 - u01((t - 0.4) / 1.4); if (tl > 0) { [-3, 3].forEach(function (o) { var j2, m = 12; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = '#ff3a2a'; g.lineWidth = 3; g.globalAlpha = 0.9 * tl; g.beginPath(); for (j2 = 0; j2 <= m * q; j2++) { var Pq = tkAt(p, x, y - 1, j2 / m, o); g[j2 ? 'lineTo' : 'moveTo'](Pq[0], Pq[1]); } g.stroke(); g.strokeStyle = '#ffd0c0'; g.lineWidth = 0.7; g.stroke(); g.restore(); }); }      // 굽은 길에 남는 붉은 꼬리등 두 줄
  if (p.big && !V.lite && t < 0.5) for (i = 0; i < 4; i++) { var sz = (i + 1) / 5; if (sz > q) continue; var SP = tkAt(p, x, y + 4, sz, 7); G.sparks(g, SP[0], SP[1], u01((t - sz * 0.22) / 0.28), i + 5, TK.o, { n: 6, r: 16, up: 1, len: 6 }); }      // 배수로에서 튀는 불티
} });
both('taku', function (big, S, B) {
  K.reg('taku', big, { motion: big ? '배수로에 걸어 더 빠르게 꺾기' : '옆으로 미끄러지며 굽은 길로 돌파',
    cast: function (c) { open(c).dim(B[0] + 0.6).castPose(TK.w).pose('back', B[0], 2).sfx('swoosh'); c.o = c.e && c.e.from || [c.ux, c.uy]; c.light(c.ux, c.uy, 24, TK.y, 0.5, 0.3); if (K.G) K.G.buzz(c, 14); },
    beat: function (c) { var G = K.G, o = { x: c.o[0], y: c.o[1], a: c.ang, len: 6, big: big, dur: big ? 4.3 : 3.3 }; c.fx('tk_marks', { x: o.x, y: o.y, a: o.a, len: 6, big: big, dur: o.dur }); c.fx('tk_drift', o);
      c.boom('kick').sfx('wind').sfx('swoosh').shake(big ? 0.38 : 0.3).stop(0.05).flash('#ffffff', 0.05); if (G) G.buzz(c, [60, 30, 90]); c.at(0.2, function (c2) { c2.boom('slam').shake(0.2); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [TK.w, TK.g], 5, { spd: 80, up: 30, life: 0.4, size: 2 }); }, 6); } });
});

})();
