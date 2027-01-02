// 필살기 대개편 (sk2) 6번 몫의 넷째 묶음. 만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-6.json
//   바다 넷(아쿠아맨 군단 · 블랙 만타 끌어모으기 · 오션 마스터 진 · 메라 설치) · 영국 넷(로빈 후드 연쇄 · 나이팅게일 살림 · 뉴턴 끌어모으기 · 아서 설치)
//   · 슈렉 셋(동키 반격 · 슈렉 진 · 장화 신은 고양이 한 방) · 김유신 돌파 · 장보고 수호수(무역선)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function hero(id, spec) { K.hero(id, spec); var w = DS.WI && DS.WI[id]; if (w && w.sk) { w.sk.name = spec.base.name; if (w.sk.aw) w.sk.aw.name = spec.aw.name; } return spec; }      // 새 이름을 위인 표에도
function D(m, b, o) { var e = { t: 'dmg', m: m }; if (b) e.b = b; if (o) for (var k in o) e[k] = o[k]; return e; }
function nD(n, m, b0, o) { var a = []; for (var i = 0; i < n; i++) a.push(D(m, b0 + i, o)); return a; }
var MG = { type: 'magic' }, MA = { type: 'magic', stat: 'atk' };

// ═════════ 소환수 ═════════
K.pet('ak_fish', { name: '물고기 떼', base: 'm_sword', sprite: 'sk2_ak_fish', hp: 0.6, over: { mv: 3 }, c: ['#c8dcf0', '#2a4a6a', '#ffffff'] });
K.pet('ak_shark', { size: 1.5, name: '큰 상어', base: 'm_merman', sprite: 'sk2_ak_shark', hp: 1.1, c: ['#6a8aa8', '#1a2a3a', '#e8f0f4'] });
K.pet('mr_spike', { size: 1.3, name: '물기둥', base: 'm_pike', sprite: 'sk2_mr_spike', still: 1, hp: 0.6, c: ['#7ae8d8', '#1a5a5a', '#e8fffc'] });
K.pet('mr_spike2', { size: 1.3, name: '물기둥', base: 'm_pike', sprite: 'sk2_mr_spike', still: 1, hp: 0.6, end: { r: 2, aid: [{ t: 'buff', s: 'shd', m: 0.4, stat: 'atk', dur: 8 }] }, c: ['#7ae8d8', '#1a5a5a', '#e8fffc'] });
K.pet('ar_sword', { size: 1.4, name: '바위 칼', base: 'm_pike', sprite: 'sk2_ar_sword', rise: 'ar_set', still: 1, idle: 1, hp: 1.2, pulse: { every: 3, first: 1, r: 2, eff: [{ t: 'dmg', m: 0.42, type: 'magic', stat: 'atk' }], aid: [{ t: 'buff', s: 'def', p: 20, dur: 3.5 }] }, c: ['#ffe07a', '#5a5a64', '#e8f0ff'] });
K.pet('ar_sword2', { size: 1.4, name: '바위 칼', base: 'm_pike', sprite: 'sk2_ar_sword', rise: 'ar_set', still: 1, idle: 1, hp: 1.3, pulse: { every: 3, first: 1, r: 2, eff: [{ t: 'dmg', m: 0.5, type: 'magic', stat: 'atk' }], aid: [{ t: 'buff', s: 'def', p: 30, dur: 3.5 }] }, c: ['#ffe07a', '#5a5a64', '#e8f0ff'] });
K.pet('jb_ship', { size: 1.8, name: '무역선', base: 'm_merman', sprite: 'sk2_jb_ship', idle: 1, hp: 1.2, pulse: { k: 'jb_wake', dur: 2, every: 2, first: 0.5, r: 3, aid: [{ t: 'gauge', v: 6 }] }, c: ['#c8a46a', '#4a2a14', '#f4ecd8'] });
K.pet('jb_ship2', { size: 1.8, name: '무역선', base: 'm_merman', sprite: 'sk2_jb_ship2', idle: 1, hp: 1.3, pulse: { k: 'jb_wake', dur: 2, every: 2, first: 0.5, r: 3, aid: [{ t: 'gauge', v: 6 }], push: 1 }, c: ['#c8a46a', '#4a2a14', '#f4ecd8'] });

// ═════════ 기술 ═════════
// 아쿠아맨: 물고기 떼가 직선으로 쏟아져 지나가고, 떼는 남아 둘레를 쪼아 문다. 각성은 큰 상어도 함께
hero('akua', { arch: 'legion', c: ['#ffb83a', '#1a5a3a', '#c8dcf0'],
  base: { name: '물고기야 도와줘', tg: 'dir', len: 5, fx: 'water', ic: 'wave', beats: [0.4, 0.7, 1.05],
    eff: [D(0.87), D(0.87, 1), D(1.23, 2), { t: 'status', s: 'wet', dur: 10, b: 2 }, { t: 'knock', n: 1, b: 2 }, { t: 'wPet', pet: 'ak_fish', n: 1, dur: 8, at: 'aim', k: 0.5, ka: 0.4, kh: 0.6, kd: 0.8, b: 2 }],
    desc: '삼지창으로 땅을 치자 물고기 떼가 직선 5칸으로 세 번 쏟아져 지나간다. 모두 295%, 10초 젖게, 한 칸 밀기. 물고기 떼는 8초 남아 둘레 적을 쪼아 문다.' },
  aw: { name: '바다가 일어선다', tg: 'dir', len: 5, fx: 'water', ic: 'wave', beats: [0.35, 0.65, 0.95, 1.35],
    eff: [D(0.72), D(0.72, 1), D(0.72, 2), D(1.3, 3), { t: 'status', s: 'wet', dur: 14, b: 3 }, { t: 'status', s: 'slow', dur: 7, b: 3 }, { t: 'knock', n: 2, b: 3 },
      { t: 'wPet', pet: 'ak_fish', n: 1, dur: 12, at: 'aim', k: 0.5, ka: 0.36, kh: 0.6, kd: 0.8, b: 3 }, { t: 'wPet', pet: 'ak_shark', n: 1, dur: 12, at: 'aim', k: 0.55, ka: 0.42, kh: 0.9, kd: 1, b: 3 }],
    desc: '바다가 일어서 직선 5칸에 물마루가 네 번 덮친다. 모두 345%, 14초 젖게, 7초 느리게, 두 칸 밀기. 물고기 떼와 큰 상어가 12초 남아 함께 싸운다.' } });

// 블랙 만타: 작살을 꽂아 끌어오고, 투구의 붉은 눈빛으로 끌려온 적과 그 곁을 지진다
hero('blackmanta', { arch: 'gather', c: ['#c8102a', '#1a1a1a', '#ff8a8a'],
  base: { name: '작살 감기', tg: 'enemy', rng: [2, 5], fx: 'thrust', ic: 'skewer', beats: [0.5, 1.2],
    eff: [D(1.5), { t: 'pull', n: 3 }, D(0.95, 1), D(0.45, 1, { to: 'foe', r: 1, at: 'tgt' }), { t: 'status', s: 'mark', dur: 10, p: 20, b: 1 }],
    desc: '2~5칸 적 하나에게 작살을 꽂아 150%, 줄을 감아 3칸 끌어온다. 투구의 두 눈에서 붉은 빛줄기를 쏘아 95%, 곁의 적도 45%. 표식으로 10초 동안 받는 피해 +20%.' },
  aw: { name: '투구의 붉은 눈', tg: 'enemy', rng: [2, 6], fx: 'thrust', ic: 'skewer', beats: [0.5, 1.0, 1.9],
    eff: [D(0.9), { t: 'pull', n: 4 }, { t: 'wPullTo', r: 2, n: 1, b: 1 }, D(0.57, 1), D(0.98, 2), D(0.57, 2, { to: 'foe', r: 1, at: 'tgt' }), { t: 'status', s: 'mark', dur: 12, p: 25, b: 2 }],
    desc: '작살을 꽂아 90%, 4칸 끌어오고 곁의 적까지 줄에 감아 당긴다 (55%). 투구의 눈빛이 굵어져 모인 적을 한꺼번에 지진다. 그 적 100%, 곁의 적 55%, 표식(+25%, 12초).' } });

// 오션 마스터: 삼지창으로 물기둥을 세워 직선을 쓸고, 그 길이 얕은 물이 되어 적을 적시고 느리게 한다
hero('orm', { arch: 'field', c: ['#3a8ad8', '#2a1a4a', '#c8e8ff'],
  base: { name: '임금의 삼지창', tg: 'dir', len: 5, fx: 'water', ic: 'wave', beats: [0.8],
    zone: { dur: 6, every: 1, first: 0.5, k: 'water', to: 'foe', eff: [{ t: 'status', s: 'wet', dur: 3 }, { t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(2.3), { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }],
    desc: '삼지창을 땅에 꽂자 직선 5칸에 물기둥이 줄지어 솟는다. 230%, 10초 젖게, 한 칸 밀기. 그 길은 6초 동안 얕은 물이 되어 지나는 적을 적시고 느리게 한다.' },
  aw: { name: '바다가 땅을 덮는다', tg: 'dir', len: 4, fan: 1, fx: 'water', ic: 'wave', beats: [0.5, 0.75, 1.0, 1.25, 1.55],
    zone: { dur: 8, every: 1, first: 0.5, k: 'water', to: 'foe', eff: [{ t: 'status', s: 'wet', dur: 3 }, { t: 'status', s: 'slow', dur: 1.5 }] },
    eff: nD(4, 0.73, 0).concat([D(1.32, 4), { t: 'status', s: 'wet', dur: 14, b: 4 }, { t: 'status', s: 'slow', dur: 7, b: 4 }, { t: 'knock', n: 2, b: 4 }]),
    desc: '삼지창을 들어 올리자 앞의 부채꼴 4칸으로 물결이 다섯 번 밀려든다. 모두 425%, 14초 젖게, 7초 느리게, 두 칸 밀기. 그 땅은 8초 동안 물에 잠겨 적을 적시고 느리게 한다.' } });

// 메라: 물을 굳혀 땅에서 물기둥을 솟게 한다. 기둥은 남아 붙은 적을 찌르고, 각성은 무너질 때 곁의 아군을 감싼다
hero('mera', { arch: 'turret', c: ['#7ae8d8', '#1a5a5a', '#e8484a'],
  base: { name: '굳은 물', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 }, beats: [0.3],
    eff: [D(1.82, 0, MG), { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }, { t: 'wPet', pet: 'mr_spike', n: 3, dur: 8, at: 'aim', k: 0.4, ka: 0.3, kh: 0.6, kd: 1 }],
    desc: '붉은 머리를 넘기며 손을 쥔다. 6칸 안 둘레 2칸의 물이 굳어 솟구쳐 마법 180%, 10초 젖게, 한 칸 밀기. 굳은 물기둥 셋이 8초 남아 붙은 적을 찌른다.' },
  aw: { name: '일곱 바다의 물기둥', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 }, beats: [0.3],
    eff: [D(2.3, 0, MG), { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 2 }, { t: 'wPet', pet: 'mr_spike2', n: 5, dur: 10, at: 'aim', k: 0.4, ka: 0.28, kh: 0.6, kd: 1 }],
    desc: '둘레 2칸의 물이 솟아 마법 230%, 14초 젖게, 8초 느리게, 두 칸 밀기. 물기둥 다섯이 10초 남아 찌르고, 무너질 때 둘레 2칸 아군에게 공격의 40%만큼 보호막을 남긴다.' } });

// 로빈 후드: 멀리 한 발을 꽂으면 화살이 곁의 적에게 튄다. 각성은 둘째 화살이 같은 길을 다시 지난다
hero('robinhood', { arch: 'chain', c: ['#5aa83a', '#2a3a14', '#e8d8a0'],
  base: { name: '셔우드의 화살', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.35],
    eff: [D(3.1, 0, { vs: 'mark', vx: 1.4 }), { t: 'chain', n: 2, r: 3, m: 0.6 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '깃털 모자를 고쳐 쓰고 시위를 끝까지 당긴다. 8칸 안 적 하나에게 310% (표식이 있으면 1.4배). 화살이 튕겨 곁의 적 둘에게 60%씩. 둘레 2칸 아군 게이지 +20.' },
  aw: { name: '화살을 가르는 화살', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.3, 0.75],
    eff: [D(1.4, 0, { vs: 'mark', vx: 1.4 }), { t: 'chain', n: 3, r: 3, m: 0.6 }, D(2.3, 1, { vs: 'mark', vx: 1.4 }), { t: 'chain', n: 3, r: 3, m: 0.6, b: 1 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 1 }],
    desc: '첫 화살이 적 하나에 꽂혀 셋을 튀고, 둘째 화살이 첫 화살을 가르며 같은 길을 다시 지난다. 그 적에게 모두 370% (표식이면 1.4배), 튄 적에게 60%씩 두 번. 둘레 3칸 아군 게이지 +30.' } });

// 나이팅게일: 등불을 들고 가장 다친 아군부터 찾아가 세 번 크게 고치고, 모두를 조금씩 고친다
hero('nightingale', { arch: 'heal', c: ['#ffd27a', '#3a3a5a', '#fff8e8'],
  base: { name: '등불을 든 여인', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.4, 0.85, 1.3],
    eff: [{ t: 'mend', r: 6, m: 0.9 }, { t: 'heal', m: 0.25 }, { t: 'buff', s: 'quick', p: 20, dur: 12 }, { t: 'mend', r: 6, m: 0.9, b: 1 }, { t: 'heal', m: 0.25, b: 1 }, { t: 'mend', r: 6, m: 0.9, b: 2 }, { t: 'heal', m: 0.25, b: 2 }],
    desc: '등불을 들고 밤의 병실을 돈다. 가장 다친 아군을 세 번 찾아가 크게 고치고 (모두 마공의 270%), 모든 아군을 조금씩 고친다 (75%). 12초 동안 기술 쓰는 기력이 20% 덜 든다.' },
  aw: { name: '꺼지지 않는 등불', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.4, 0.8, 1.2, 1.6],
    eff: [{ t: 'mend', r: 7, m: 0.9 }, { t: 'heal', m: 0.25 }, { t: 'cleanse' }, { t: 'buff', s: 'quick', p: 30, dur: 14 }, { t: 'mend', r: 7, m: 0.9, b: 1 }, { t: 'heal', m: 0.25, b: 1 }, { t: 'mend', r: 7, m: 0.9, b: 2 }, { t: 'heal', m: 0.25, b: 2 }, { t: 'mend', r: 7, m: 0.9, b: 3 }, { t: 'heal', m: 0.25, b: 3 }],
    desc: '등불이 여럿으로 늘어 다친 아군 곁마다 켜진다. 가장 다친 아군을 네 번 크게 고치고 (모두 360%), 모두를 조금씩 고치며 상태 이상을 푼다. 14초 동안 기술 쓰는 기력이 30% 덜 든다.' } });

// 뉴턴: 둘레의 적이 가운데로 끌려와 서로 부딪히고, 그 위로 큰 사과가 떨어진다
hero('newton', { arch: 'gather', c: ['#e8302a', '#3a2a1a', '#a8e05a'],
  base: { name: '만유인력', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', beats: [0.3, 1.0],
    eff: [D(0.8, 0, MG), { t: 'wPullTo', n: 2, r: 3 }, D(1.6, 1, MG), { t: 'gauge', v: -20, b: 1 }],
    desc: '나무 밑에서 책을 덮는다. 2~6칸 땅으로 둘레 3칸 적이 끌려와 서로 부딪혀 마법 80%. 그 위로 큰 사과가 떨어져 둘레 2칸에 160%, 게이지 −20. 우두머리는 거의 끌리지 않는다.' },
  aw: { name: '프린키피아', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', beats: [0.3, 0.95, 1.5],
    eff: [D(1.0, 0, MG), { t: 'wPullTo', n: 3, r: 4 }, D(1.2, 1, MG), D(0.8, 2, MG), { t: 'gauge', v: -35, b: 2 }],
    desc: '둘레 4칸 적이 가운데로 끌려와 부딪혀 마법 100%. 사과가 두 번 떨어진다. 큰 사과 120%, 이어 작은 사과 80%. 게이지 −35. 떨어진 사과를 하나 주워 든다.' } });

// 아서: 바위에서 칼을 뽑아 직선을 두 번 베고, 칼을 바위에 다시 꽂아 둔다. 칼은 남아 둘레를 베고 아군을 지킨다
hero('arthur', { arch: 'turret', c: ['#ffe07a', '#2a3a8a', '#e8f0ff'],
  base: { name: '엑스칼리버', tg: 'dir', len: 5, fx: 'holy', ic: 'charge', beats: [0.35, 0.7],
    eff: [D(0.98, 0, MA), D(0.98, 1, MA), { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 1 }, { t: 'wPet', pet: 'ar_sword', n: 1, dur: 10, k: 0.5, kh: 1.2, kd: 1.2, b: 1 }],
    desc: '바위에서 금빛 칼을 뽑아 직선 5칸을 두 번 벤다. 모두 195%. 둘레 2칸 아군 방어 +20% (12초). 칼은 다시 바위에 꽂혀 10초 남아, 3초마다 둘레 2칸 적을 빛으로 베고 곁의 아군을 지킨다.' },
  aw: { name: '원탁의 맹세', tg: 'dir', len: 6, fx: 'holy', ic: 'charge', beats: [0.4, 1.0],
    eff: [D(1.05, 0, MA), D(1.05, 1, MA), { t: 'gauge', v: -30, b: 1 }, { t: 'buff', s: 'def', p: 30, dur: 14, to: 'ally', r: 3, b: 1 }, { t: 'wPet', pet: 'ar_sword2', n: 1, dur: 12, k: 0.5, kh: 1.3, kd: 1.3, b: 1 }],
    desc: '칼을 높이 들자 땅에 둥근 빛 고리가 생긴다. 직선 6칸을 두 번 베어 모두 210%, 게이지 −30. 둘레 3칸 아군 방어 +30% (14초). 꽂아 둔 칼이 12초 동안 3초마다 둘레를 베고 아군을 지킨다.' } });

// 동키: 쉬지 않고 떠들며 달려가 적의 눈길을 모은다. 눈길을 끄는 동안 붙어 때린 적을 뒷발로 걷어찬다
hero('donkey', { arch: 'counter', c: ['#a8a8b0', '#3a3a44', '#ffe07a'],
  base: { name: '끝없는 수다', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.55],
    eff: [D(2.45), { t: 'taunt', dur: 5 }, { t: 'status', s: 'slow', dur: 5 }, { t: 'buff', s: 'ctr', p: 30, dur: 5, to: 'self' }],
    desc: '쉬지 않고 떠들며 직선 6칸을 달려 245%, 5초 느리게. 5초 동안 둘레 적이 듣다 못해 나만 노린다. 그동안 붙어 때린 적은 뒷발에 걷어차여 30%를 돌려받는다.' },
  aw: { name: '아직 멀었어?', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.65],
    eff: [D(3.05), { t: 'taunt', dur: 6 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'ctr', p: 40, dur: 6, to: 'self' }, { t: 'buff', s: 'def', p: 20, dur: 6, to: 'self' }],
    desc: '「아직 멀었어?」를 백 번 묻으며 직선 6칸을 달려 305%, 7초 느리게, 한 칸 밀기. 6초 동안 적의 눈길을 모으고 방어 +20%. 붙어 때린 적은 뒷발에 40%를 돌려받는다.' } });

// 슈렉: 둘레를 굴러다니며 들이받고 으르렁거린다. 지나간 자리는 늪이 되어 적이 빠져 느려진다
hero('shrek', { arch: 'field', c: ['#8ac83a', '#3a2a14', '#c8a46a'],
  base: { name: '내 늪에서 나가', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.25, 0.5, 0.85],
    zone: { dur: 6, every: 1, first: 0.5, k: 'swamp', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(0.75), D(0.75, 1), D(1.3, 2), { t: 'knock', n: 1, b: 2 }],
    desc: '둘레 2칸을 두 번 굴러다니며 들이받고, 크게 으르렁거린다. 모두 280%, 한 칸 밀기. 지나간 자리는 6초 동안 늪이 되어 적이 빠져 느려진다. 우리 편은 그대로 걷는다.' },
  aw: { name: '괴물의 포효', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3, 0.6, 0.9, 1.4, 1.8],
    zone: { dur: 8, every: 2, first: 1, k: 'swamp', to: 'foe', eff: [D(0.15), { t: 'status', s: 'slow', dur: 2.5 }] },
    eff: [D(0.68), D(0.68, 1), D(0.68, 2), D(0.75, 3), D(1.4, 4), { t: 'knock', n: 2, b: 4 }, { t: 'status', s: 'slow', dur: 6, b: 4 }],
    desc: '세 번 구르고 두 번 크게 포효한다. 둘레 2칸 모두 420%, 두 칸 밀기, 6초 느리게. 늪이 8초 남고, 2초마다 거품이 터져 그 위 적을 조금 다치게 하고 느리게 한다.' } });

// 장화 신은 고양이: 큰 눈망울로 방심을 사고 번개처럼 찌른다. 다친 적은 더 깊이, 쓰러뜨리면 기운이 솟는다
hero('puss', { arch: 'snipe', c: ['#e8902a', '#3a1a0a', '#ffd23a'],
  base: { name: '번개 찌르기', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.35],
    eff: [D(2.25, 0, { vs: 'low', vx: 1.3 }), { t: 'wKillG', v: 30 }, { t: 'buff', s: 'def', p: -40, dur: 6, to: 'self' }],
    desc: '큰 눈망울을 반짝여 적을 방심하게 한 뒤, 모자를 벗어 들고 직선 5칸을 번개처럼 찌른다. 225%, 체력이 절반 아래인 적은 1.3배. 쓰러뜨린 적마다 게이지 +30. 6초 동안 신이 나서 방어 −40%.' },
  aw: { name: '아홉 번째 목숨', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', beats: [0.4],
    eff: [D(2.85, 0, { vs: 'low', vx: 1.3 }), { t: 'wKillG', v: 40 }, { t: 'wFlurry', n: 1, m: 0.6, r: 2 }, { t: 'buff', s: 'def', p: -40, dur: 5, to: 'self' }],
    desc: '직선 6칸을 찔러 285%, 체력이 절반 아래인 적은 1.3배. 끝자리에서 곁의 적을 한 번 더 찌른다 (60%). 쓰러뜨린 적마다 게이지 +40. 5초 동안 방어 −40%.' } });

// 김유신: 칼로 땅을 가르며 바위를 솟게 하고 그 길을 돌파한다. 각성은 갈라진 길이 남아 아군이 빨라진다
hero('kimyusin', { arch: 'dash', c: ['#c8a46a', '#2a2a3a', '#e8f0ff'],
  base: { name: '삼국을 가르는 칼', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', beats: [0.25, 0.45, 0.65],
    eff: [D(0.62), D(0.62, 1), D(1.35, 2), { t: 'gauge', v: -40, b: 2 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 2, b: 2 }],
    desc: '칼로 땅을 긋자 직선 4칸에 바위가 두 번 솟고, 그 길을 말처럼 돌파한다. 모두 260%, 게이지 −40. 끝자리에서 둘레 2칸 아군의 공격 +20% (12초).' },
  aw: { name: '삼국을 잇는 칼', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.4, 0.6, 0.8, 1.3],
    zone: { dur: 6, every: 1, first: 0.3, k: 'road', to: 'ally', eff: [{ t: 'buff', s: 'quick', p: 20, dur: 1.5 }] },
    eff: [D(0.55), D(0.55, 1), D(0.55, 2), D(1.6, 3), { t: 'gauge', v: -50, b: 3 }, { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'ally', r: 3, b: 3 }],
    desc: '직선 5칸에 바위 봉우리 셋이 솟고 그 길을 돌파한다. 모두 325%, 게이지 −50. 둘레 3칸 아군 공격 +30% (14초). 갈라진 길은 6초 남아 그 위 아군의 기력이 덜 든다.' } });

// 장보고: 큰 무역선이 아군 곁의 바닷길을 따라 지나가며 짐을 나눠 준다 (배는 싸우지 않는다)
hero('jangbogo', { arch: 'beast', c: ['#c8a46a', '#1a3a5a', '#f4ecd8'],
  base: { name: '청해진 바닷길', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', beats: [0.4],
    eff: [{ t: 'buff', s: 'quick', p: 35, dur: 15 }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 12 }, { t: 'wPet', pet: 'jb_ship', n: 1, dur: 6, k: 0.5, kh: 1.2, kd: 1.2 }],
    desc: '뱃고동이 울리고 큰 무역선이 바닷길을 연다. 모든 아군의 기술 기력이 35% 덜 든다 (15초). 게이지 +40, 공격의 80%만큼 보호막. 배는 6초 동안 아군 곁을 지나며 2초마다 둘레 3칸 아군 게이지 +6.' },
  aw: { name: '세 나라의 바닷길', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', beats: [0.4],
    eff: [{ t: 'buff', s: 'quick', p: 45, dur: 16 }, { t: 'gauge', v: 55 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14 }, { t: 'wPet', pet: 'jb_ship2', n: 3, dur: 8, k: 0.5, kh: 1.3, kd: 1.3 }],
    desc: '세 나라로 가는 배 셋이 줄지어 나타난다. 모든 아군 기력 45% 덜 든다 (16초), 게이지 +55, 공격의 120% 보호막. 배 셋이 8초 동안 지나며 아군 게이지를 채우고, 곁의 적을 한 칸 밀어낸다.' } });

// 뽑는 칼과 꽂힌 칼은 같은 도안. 코등이가 원점, 칼끝은 아래로 15.
var AR = { y: '#ffdf63', w: '#fffde0', b: '#2455c4', k: '#19162d', o: '#df842c', ice: '#83efff' };
function arBlade(g) {
  function bar(x,y,w,h,c) { g.fillStyle = c; g.fillRect(x,y,w,h); }
  bar(-2,-9,4,22,AR.k); bar(-3,-8,6,3,AR.k); bar(-1,13,2,2,AR.k);
  bar(-2,-8,4,2,AR.o); bar(-1,-8,2,2,AR.w); bar(-1,-5,2,5,AR.b);
  bar(-2,1,4,10,AR.y); bar(-1,2,2,11,AR.w); bar(0,2,1,9,AR.ice); bar(-1,11,2,2,AR.y);
  bar(-7,-1,14,3,AR.k); bar(-9,-3,3,4,AR.k); bar(6,-3,3,4,AR.k);
  bar(-8,-2,2,2,AR.y); bar(6,-2,2,2,AR.y); bar(-7,-1,14,2,AR.o); bar(-6,-1,12,1,AR.w);
  bar(-3,-2,6,4,AR.o); bar(-2,-2,4,5,AR.y); bar(-2,-1,4,3,AR.b); bar(-1,-1,2,2,AR.ice);
}
function arRock(g) {
  g.fillStyle = AR.k; g.fillRect(-10,17,20,4); g.fillRect(-8,14,15,4); g.fillRect(-5,12,9,2);
  g.fillStyle = '#484568'; g.fillRect(-9,17,18,3); g.fillRect(-7,15,13,3);
  g.fillStyle = '#8899bb'; g.fillRect(-8,17,5,2); g.fillRect(-6,15,9,2); g.fillRect(-4,13,7,2);
  g.fillStyle = '#e9e3ca'; g.fillRect(-4,13,6,1); g.fillRect(-6,15,2,1);
  g.fillStyle = AR.y; g.fillRect(0,13,1,2); g.fillRect(1,15,3,1); g.fillRect(4,16,1,2);
}
// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 물고기 떼: 은빛 작은 물고기 스무 마리쯤이 하나의 띠처럼
  A.add('sk2_ak_fish', { g: 'pet', rim: '#e8f4ff', glow: function (g) { A.halo(g, 32, 44, 22, '#8ac8f0', 0.25); }, draw: function (g, pose, step) {
    var i, sw = step === 1 ? 2 : step === 2 ? -2 : 0, atk = pose === 'atk';
    if (pose === 'die') { for (i = 0; i < 6; i++) P(g, B([12 + i * 7, 60, 16 + i * 7, 58, 18 + i * 7, 60]), '#8a9ab0', 0.6, 0.3); return; }
    for (i = 0; i < 18; i++) { var t = i / 18, x = 8 + t * 48 + (atk ? 6 : 0), y = 44 + Math.sin(t * 6.3 + sw * 0.4) * 8 - (i % 3) * 4; P(g, B([x - 3.4, y, x, y - 1.8, x + 3, y, x, y + 1.8]), i % 2 ? '#c8dcf0' : '#9ab8d8', 0.6, 0.6); P(g, V([x - 3.4, y, x - 5.6, y - 1.6, x - 5.6, y + 1.6]), '#6a8aa8', 0, 0, 0); }
  } });
  // 큰 상어: 회청색 상어, 흰 배, 등지느러미가 물 위로 솟는다 (반쯤 물에 잠긴 모습)
  A.add('sk2_ak_shark', { g: 'pet', rim: '#d8e8f4', glow: function (g) { A.halo(g, 32, 50, 26, '#4a8ab8', 0.25); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([8, 60, 20, 55, 44, 55, 56, 60, 32, 62]), '#5a7a98', 1.6, 0.5); return; }
    A.lean(g, pose, 0.12, function () {
      var atk = pose === 'atk', s = step === 1 ? 1.4 : step === 2 ? -1.4 : 0;
      P(g, B([4, 58, 10, 52, 22, 50, 34, 50, 42, 54, 34, 60, 14, 61]), '#4a8ab8', 0.6, 0.3, 0);      // 물결
      P(g, B([6, 48 + s, 14, 42, 34, 38, 52, 42, 60, 48, 52, 52, 30, 54, 14, 52]), '#6a8aa8', 2, 1);      // 몸
      P(g, B([16, 50, 34, 50, 52, 50, 44, 53, 26, 54]), '#e8f0f4', 0.6, 0.6);      // 흰 배
      P(g, V([28, 40, 34, 20 + s, 40, 40]), '#5a7a98', 1.4, 0.8);      // 솟은 등지느러미
      P(g, V([6, 48 + s, 0, 38 + s, 2, 50 + s, -1, 58 + s]), '#5a7a98', 1, 0.5);      // 꼬리
      dot(g, 52, 44, 1.4, '#1a2a3a');
      if (atk) { P(g, V([54, 48, 62, 46, 62, 52, 54, 51]), '#1a1a1a', 0, 0, 0); line(g, [55, 48, 61, 47], '#ffffff', 1); line(g, [55, 50.6, 61, 51.4], '#ffffff', 1); }      // 벌린 입과 이
    });
  } });
  // 물기둥: 사람 키의 투명한 청록 기둥, 끝이 창처럼 뾰족하다. 안에 물방울이 맴돈다
  A.add('sk2_mr_spike', { g: 'pet', rim: '#d8fff8', glow: function (g) { A.halo(g, 32, 34, 22, '#7ae8d8', 0.35); }, draw: function (g, pose, step) {
    var h = pose === 'die' ? 10 : pose === 'atk' ? 58 : 52, t = step === 1 ? 2 : step === 2 ? -2 : 0;
    g.globalAlpha = 0.85; P(g, V([22, 60, 26, 60 - h * 0.6, 32, 60 - h, 38, 60 - h * 0.6, 42, 60]), '#5ac8c0', 1.4, 1); g.globalAlpha = 1;
    line(g, [28, 58, 30, 60 - h * 0.55, 32, 60 - h + 2], '#e8fffc', 1.2);      // 빛나는 결
    if (pose !== 'die') { dot(g, 31 + t, 44, 1.6, '#e8fffc'); dot(g, 34 - t, 32, 1.2, '#e8fffc'); dot(g, 30, 22 + t, 1, '#e8fffc'); }      // 맴도는 물방울
    P(g, B([18, 60, 24, 57, 40, 57, 46, 60, 32, 62]), '#2a8a88', 0.6, 0.4);      // 발밑 물
  } });
  A.add('sk2_ar_sword', { g: 'pet', rim: '#fff0b0', glow: function (g) { A.halo(g, 32, 30, 22, AR.y, 0.35); }, draw: function (g, pose) {
    g.save(); g.translate(32, 18); g.scale(2, 2);
    if (pose !== 'die') arBlade(g);
    arRock(g); g.restore();
  } });
  // 멀리서도 한 척과 세 척이 갈리도록 돛빛과 깃발을 바꾼다. 뱃전은 위아래 칸을 덜 가리게 낮춘다.
  [false, true].forEach(function (big) {
    A.add(big ? 'sk2_jb_ship2' : 'sk2_jb_ship', { g: 'pet', rim: '#ffefb4', draw: function (g, pose, step) {
      var r = step === 1 ? 1 : step === 2 ? -1 : 0, k = '#191932', gold = '#ffbf48', ivory = '#fff8ce', i;
      function b(x,y,w,h,c) { g.fillStyle = c; g.fillRect(x,y,w,h); }
      b(5,56,54,4,'#117aa0'); b(12,59,39,2,'#72fdec'); b(3,55,10,2,ivory); b(48,55,13,2,ivory);
      if (pose === 'die') { b(19,55,24,3,k); return; }
      function sail(x,y,n,w) {
        b(x+5,y-6,3,50-y,k); b(x+6,y-6,1,49-y,gold);
        b(x-6,y-5,12,4,k); b(x-8,y-5+r,6,4,k); b(x-7,y-4+r,13,2,big?'#56ffee':'#ff4846');
        for (var j=0;j<n;j++) {
          var u=x+(j===0||j===n-1?0:2+r), v=y+j*6;
          b(u-2,v-1,w+4,8,k); b(u,v,w,5,big?'#b02b39':'#c78a51');
          b(u+3,v,w-4,5,big?'#fe563c':'#ffe191'); b(u+w-7,v,6,5,big?'#ffab47':ivory);
          b(u,v,w,1,big?gold:ivory);
        }
      }
      sail(12,15,4,18); sail(36,21,3,14);
      b(6,42,52,9,k); b(3,40,10,7,k); b(51,39,10,8,k); b(10,51,44,5,k);
      b(6,42,6,2,gold); b(53,41,6,2,gold); b(8,45,48,4,'#bc5527'); b(12,51,40,3,'#76354a');
      b(8,44,48,2,gold);
      for (i=14;i<=47;i+=11) {
        b(i-4,46,8,6,k); b(i-3,45,6,8,k); b(i-3,47,6,4,gold); b(i-2,46,4,6,gold);
        b(i-2,47,4,4,big?'#aa1630':'#146bb0'); b(i-1,48,2,2,ivory);
      }
    } });
  });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame, W = '#ffffff', F6 = K.F6;
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function fade(f, a) { return f > a ? Math.max(0, (1 - f) / (1 - a)) : 1; }
function el(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI * 2); }
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); return c; }
function both(id, fn) { [false, true].forEach(function (big) { var S = DS.SKILLS[DS.wiUlt(id, big)]; if (S) fn(big, S, S.beats || [0.3]); }); }
function px(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x * 16 + 8, w.y * 16 + 4] : null; }

// ── 아쿠아맨 (둘째 마당에서 다시 그림 · 붓은 K.G): 삼지창으로 친 자리에서 물길이 열리고, 박자마다 흰 물마루가 은빛 물고기 떼를 싣고 달려간다. 각성의 끝에는 큰 상어가 물마루 위로 솟는다 ──
var AK = { s: '#c8dcf0', s2: '#9ab8d8', d: '#2a4a6a', w: '#4a8ab8', wl: '#8fd0ff', fo: '#e8f6ff', gd: '#ffb83a' };
X.kind('ak_lane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 물길: 가장자리가 풀리는 푸른 띠와 잔물결
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.6), c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16, grow = G.out(t / 0.3), i, n = 7, tm = G.t(V, time); y += 6;
  for (i = 0; i <= n * grow; i++) { var d = L * i / n; G.soft(g, x + c0 * d, y + s0 * d, 15, '#0c2a4a', 0.55 * a, 0.75); G.glow(g, x + c0 * d, y + s0 * d, 12, AK.w, 0.3 * a, 0.7); }
  if (!V.lite) for (i = 0; i < 4; i++) { var q = (tm * 0.5 + i / 4) % 1; G.ring(g, x + c0 * L * (0.15 + 0.7 * hs(i, 3)), y + s0 * L * (0.15 + 0.7 * hs(i, 3)), 3 + 9 * q, AK.fo, 0.4 * (1 - q) * a * grow, { w: 0.9, core: false }); }
} });
X.kind('ak_school', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16 + 8, nx = -s0, ny = c0, n = p.lean ? 6 : 11, i, j, last = p.at.length - 1;
  if (t < 0.3) { G.flare(g, x + c0 * 8, y + s0 * 8 + 4, 8 + 10 * (1 - t / 0.3), AK.gd, 1 - t / 0.3, 0.4); G.splash(g, x + c0 * 8, y + s0 * 8 + 6, 14, t / 0.3, 3, AK.wl, 1); }      // 삼지창이 땅을 친 자리
  for (j = 0; j < p.at.length; j++) { var q = (t - p.at[j] + 0.16) / 0.42, fin = j === last; if (q <= 0 || q >= 1) continue; var d = L * G.out(q), cx = x + c0 * d, cy = y - 2 + s0 * d, al = q < 0.75 ? 1 : (1 - q) / 0.25, W = fin ? 30 : 20;
    G.slash(g, cx - c0 * W * 0.9, cy - s0 * W * 0.9, p.a, W, 0.45, AK.fo, { arc: 2.2, w: 0.5, stay: 0.5, sq: 1 }); G.slash(g, cx - c0 * (W + 5), cy - s0 * (W + 5), p.a, W, 0.45, AK.wl, { arc: 1.9, w: 0.4, stay: 0.5 }); G.slash(g, cx - c0 * (W + 11), cy - s0 * (W + 11), p.a, W * 0.9, 0.45, AK.w, { arc: 1.6, w: 0.5, stay: 0.5 });      // 달려가는 물마루
    G.glow(g, cx, cy, W * 1.2, AK.wl, 0.4 * al); G.pillar(g, cx, cy + 8, W * 0.5, W * 1.5 * sin(PI * Math.min(1, q * 1.3)), AK.w, 0.5 * al); G.splash(g, cx, cy + 8, W, (q * 2) % 1, j + 17, AK.fo, al); if (!V.lite) G.sparks(g, cx, cy, (q * 3) % 1, j * 5 + Math.floor(q * 3), AK.fo, { n: 5, r: W, up: 1, len: 4 });
    g.save(); g.globalAlpha *= al; for (i = 0; i < n; i++) { var bd = d - 6 - hs(i, j + 3) * 26, o = (hs(i, j + 5) - 0.5) * 30 + sin(q * 14 + i) * 2; if (bd < 0) continue; g.save(); g.translate(x + c0 * bd + nx * o, y - 4 + s0 * bd + ny * o - hs(i, 7) * 6 - sin(PI * q) * 5); g.rotate(p.a + sin(q * 20 + i) * 0.2); g.scale(1.5, 1.5); g.fillStyle = AK.d; g.beginPath(); g.ellipse(0, 0.4, 4.4, 2.2, 0, 0, PI * 2); g.fill(); poly(g, [-3.6, 0, -7, -2.2, -7, 2.2]); g.fillStyle = i % 2 ? AK.s : AK.s2; g.beginPath(); g.ellipse(0, 0, 3.6, 1.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0.6, -0.6, 2, 0.5, 0, 0, PI * 2); g.fill(); g.fillStyle = AK.d; g.fillRect(2.2, -0.5, 0.8, 0.8); g.restore(); } g.restore();      // 은빛 물고기 떼: 테 · 몸 · 밝은 등줄기
    if (fin && q > 0.55) { var wq = (q - 0.55) / 0.45, ex = x + c0 * L, ey = y + 4 + s0 * L; var tp = V.cam.y + 60 / (V.k || 2); for (i = -1; i <= 1; i++) { var ph = i ? 64 : Math.max(96, ey - tp); G.pillar(g, ex - s0 * i * 16 - c0 * Math.abs(i) * 8, ey + c0 * i * 16, (i ? 11 : 16) * (1 - wq), ph * G.out(wq * 2), AK.w, (1 - wq) * 0.8); G.pillar(g, ex - s0 * i * 16 - c0 * Math.abs(i) * 8, ey + c0 * i * 16, (i ? 5 : 7) * (1 - wq), ph * 0.95 * G.out(wq * 2), AK.fo, (1 - wq) * 0.9); } G.hit(g, ex, ey - 6, 34, wq, AK.wl, 7); if (!V.lite) G.sparks(g, ex, ey - 10, wq, 13, AK.fo, { n: 14, r: 50, up: 1.2, len: 8 }); G.splash(g, ex, ey, 30, wq, 11, AK.wl, 1); G.ring(g, ex, ey, 10 + 50 * G.out(wq), AK.fo, (1 - wq) * (1 - wq), { w: 4 * (1 - wq) + 1 }); }      // 끝: 물길 끝에서 크게 부서지는 물기둥 셋
    if (fin && p.shark) { var sk = sin(PI * q), hx = x + c0 * d * 0.8, hy = y - 6 + s0 * d * 0.8 - 26 * sk; g.save(); g.globalAlpha *= al; g.translate(hx, hy); g.rotate(p.a - 0.5 + q * 1); g.scale(1.5, 1.5); [[1.1, '#1a2a3a'], [1, '#6a8aa8']].forEach(function (m) { g.fillStyle = m[1]; g.beginPath(); g.moveTo(18 * m[0], 0); g.bezierCurveTo(12, -9 * m[0], -6, -8 * m[0], -15, -3 * m[0]); g.lineTo(-23 * m[0], -11 * m[0]); g.quadraticCurveTo(-18, 0, -23 * m[0], 11 * m[0]); g.lineTo(-15, 3 * m[0]); g.bezierCurveTo(-6, 8 * m[0], 12, 9 * m[0], 18 * m[0], 0); g.fill(); }); g.fillStyle = '#e8f0f4'; g.beginPath(); g.moveTo(17, 0.6); g.bezierCurveTo(12, 8, -6, 7.4, -14, 2.8); g.bezierCurveTo(-6, 3, 8, 3.4, 17, 0.6); g.fill(); g.fillStyle = '#1a2a3a'; g.beginPath(); g.moveTo(2, -7.4); g.quadraticCurveTo(-3, -13, -9, -16); g.quadraticCurveTo(-6, -9, -7, -6.8); g.fill(); g.beginPath(); el(g, 10.6, -3, 1.1, 1.1); g.fill(); g.restore(); G.splash(g, x + c0 * d * 0.8, y + 4 + s0 * d * 0.8, 20, q, 9, AK.wl, 1); } }      // 물마루 위로 솟는 큰 상어
} });
both('akua', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('akua', big, { motion: big ? '바다를 일으켜 상어까지 부르기' : '삼지창으로 땅을 쳐 물고기 떼 부르기',
    cast: function (c) { open(c).dim(last + 0.7).castPose(AK.w).pose('sink', 0.2, 3).sfx('water').sfx('pike_thrust'); c.fx('ak_lane', { x: c.ux, y: c.uy, a: c.ang, len: 5, dur: last + 2.4 }); c.fx('ak_school', { x: c.ux, y: c.uy, a: c.ang, len: 5, at: B.slice(), shark: big, lean: c.lite, dur: last + 0.5 }); c.shake(0.14); if (K.G) K.G.buzz(c, [20, 30, 30]); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'mar_surge' : 'mar_splash').shake(L ? (big ? 0.4 : 0.32) : 0.14).stop(L ? 0.06 : 0.02).light(c.cx, c.cy, 40, AK.wl, L ? 0.7 : 0.4, 0.25); if (G) G.buzz(c, L ? [70, 30, 110] : 24); if (L) { c.flash(AK.fo, 0.06); if (big) c.boom('quakeHit').wash(AK.w, 0.07, 0.5); }
      c.hits(function (x, y) { c.burst(x, y, [AK.s, AK.fo, AK.w], L ? 6 : 3, { spd: 60, up: 50, grav: 150, life: 0.45, size: 2 }); }, 6); } });
});

// ── 블랙 만타 (넷째 바퀴에서 다시 그림): 땅이 깊은 바다 빛으로 잠기고 거품이 오른다. 묵직한 쇠 작살이 꽂혀 밧줄이 팽팽히 당겨진 뒤, 투구의 두 눈이 어둠 속에서 벌겋게 달아올라 굵은 빛줄기 둘이 꼬이며 적을 지진다. 땅에는 녹아내린 골이 벌겋게 남아 김을 뿜으며 식는다 ──
var BM = { r: '#ff2a2a', r2: '#ff8a8a', o: '#ff7a3a' };
function bmSpear() { return F6.bake('bm_spear', 92, 34, 78, 17, function (q) {      // 작살 (원점이 촉 끝 쪽): 갈고리 진 세 날, 나사 홈의 자루, 꼬리의 고리
  q.strokeStyle = '#0c1014'; q.fillStyle = F6.lg(q, 0, -3, 0, 3, [0, '#dfe6ee', 0.35, '#8a94a2', 0.6, '#4a525e', 1, '#1c2026']); q.beginPath(); q.rect(-66, -2.7, 62, 5.4); q.fill(); q.lineWidth = 1.5; q.stroke(); q.lineWidth = 0.9; for (var i = 0; i < 7; i++) { q.beginPath(); q.moveTo(-40 + i * 3, -2.7); q.lineTo(-38 + i * 3, 2.7); q.stroke(); } q.fillStyle = '#c8102a'; q.fillRect(-60, -2.7, 6, 5.4); q.strokeRect(-60, -2.7, 6, 5.4);
  q.lineWidth = 4.6; q.beginPath(); q.arc(-71, 0, 4.4, 0, PI * 2); q.stroke(); q.strokeStyle = '#9aa4b2'; q.lineWidth = 2; q.stroke(); q.strokeStyle = '#0c1014'; q.lineWidth = 1.5;
  [1, -1].forEach(function (s) { q.fillStyle = s > 0 ? '#5a6472' : '#c8d2de'; q.beginPath(); q.moveTo(12, 0); q.quadraticCurveTo(-2, s * 4, -10, s * 14); q.quadraticCurveTo(-13, s * 11, -12, s * 6); q.quadraticCurveTo(-10, s * 3, -12, 0); q.closePath(); q.fill(); q.stroke(); }); q.strokeStyle = '#ffffff'; q.lineWidth = 1; q.beginPath(); q.moveTo(10, -0.7); q.quadraticCurveTo(-1, -4, -8, -11.6); q.stroke();
}, 3); }
function bmLens() { return F6.bake('bm_lens', 64, 84, 32, 42, function (q) {      // 투구의 눈 하나: 검은 쇠 테와 나사, 겹진 붉은 유리
  function egg(rx, ry) { q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, PI * 2); } q.fillStyle = F6.lg(q, -26, -36, 26, 36, [0, '#8a949e', 0.25, '#3a4048', 0.6, '#14181c', 1, '#4a525c']); egg(26, 36); q.fill(); q.strokeStyle = '#05070a'; q.lineWidth = 2.4; q.stroke(); for (var i = 0; i < 8; i++) { var an = i * PI / 4 + 0.4; q.fillStyle = '#a8b2be'; q.beginPath(); q.arc(cos(an) * 22, sin(an) * 31.5, 1.9, 0, PI * 2); q.fill(); q.strokeStyle = '#05070a'; q.lineWidth = 0.7; q.stroke(); }
  q.fillStyle = F6.rg(q, 0, 2, 2, 27, [0, '#fff0e0', 0.22, '#ff8a5a', 0.5, '#f01a1a', 0.8, '#7a0408', 1, '#2a0004']); egg(18, 27); q.fill(); q.strokeStyle = '#05070a'; q.lineWidth = 1.8; q.stroke(); q.save(); egg(18, 27); q.clip(); q.strokeStyle = '#ffffff30'; q.lineWidth = 1; for (i = 1; i < 4; i++) { egg(4.5 * i, 6.8 * i); q.stroke(); } q.fillStyle = '#ffffff90'; q.beginPath(); q.ellipse(-7, -14, 4, 8, 0.5, 0, PI * 2); q.fill(); q.restore();
}, 2.6); }
function bmRay() { return F6.bake('bm_ray', 64, 48, 0, 24, function (q) { q.fillStyle = F6.lg(q, 0, -24, 0, 24, [0, '#8a000000', 0.2, '#c8101066', 0.34, '#ff2a1a', 0.43, '#ffb090', 0.5, '#ffffff', 0.57, '#ffb090', 0.66, '#ff2a1a', 0.8, '#c8101066', 1, '#8a000000']); q.fillRect(0, -24, 64, 48); }, 2); }
function bmMelt() { return F6.bake('bm_melt', 150, 34, 0, 17, function (q) {      // 녹은 골: 그을린 둑, 굳어 가는 검은 껍질, 그 틈의 주황 쇳물
  var i, k, up = [], dn = []; for (i = 0; i <= 20; i++) { up.push([i * 7.4, -5.5 - 3 * hs(i, 2)]); dn.push([i * 7.4, 5.5 + 3 * hs(i, 3)]); } q.fillStyle = F6.lg(q, 0, -17, 0, 17, [0, '#06080a00', 0.3, '#06080ae0', 0.7, '#06080ae0', 1, '#06080a00']); q.fillRect(0, -17, 150, 34);
  function shp(s) { q.beginPath(); up.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1] * s); }); dn.slice().reverse().forEach(function (p) { q.lineTo(p[0], p[1] * s); }); q.closePath(); } q.fillStyle = '#7a1606'; shp(1.15); q.fill(); q.fillStyle = F6.lg(q, 0, -7, 0, 7, [0, '#ff4a14', 0.5, '#ffe08a', 1, '#ff4a14']); shp(0.82); q.fill(); for (k = 0; k < 54; k++) { q.fillStyle = k % 3 ? '#2a1410' : '#5a2418'; q.beginPath(); var x = hs(k, 5) * 146, e0 = hs(k, 6) < 0.5 ? -1 : 1, y = e0 * (2.6 + 3.2 * hs(k, 8)), r = 1.4 + 2.2 * hs(k, 7); q.moveTo(x - r * 2.6, y); q.lineTo(x - r, y - r * 0.55); q.lineTo(x + r * 1.6, y - r * 0.4); q.lineTo(x + r * 2.6, y + r * 0.2); q.lineTo(x, y + r * 0.6); q.closePath(); q.fill(); }
  q.globalCompositeOperation = 'destination-in'; q.fillStyle = F6.lg(q, 0, 0, 150, 0, [0, '#0000', 0.16, '#000', 0.9, '#000', 1, '#0000']); q.fillRect(0, -17, 150, 34);
}, 2.4); }
function bmGush() { return F6.bake('bm_gush', 120, 170, 60, 160, function (q) {      // 솟구친 물기둥: 아래는 굵고 결이 지고, 위는 흰 포말이 뭉게뭉게 갈라진다
  var i, k, an, r, C = ['#2a86a4', '#6ac8de', '#c8f2fa', '#ffffff']; function lobe(x, y, s, n) { var i, k, an, r; for (k = 0; k < 4; k++) for (i = 0; i < n; i++) { an = i / n * PI * 2 + s; r = s * (0.62 + 0.36 * hs(i, n + s)); q.fillStyle = C[k]; q.beginPath(); q.arc(x + cos(an) * s * 0.72 * (1 - k * 0.13) - k * 0.8, y + sin(an) * s * 0.66 * (1 - k * 0.13) - k * 1.7, r * (1 - k * 0.24), 0, PI * 2); q.fill(); } }
  q.fillStyle = F6.lg(q, -24, 0, 24, 0, [0, '#0e3c58', 0.2, '#3a9ab4', 0.42, '#d0f4fa', 0.55, '#7ac8dc', 0.8, '#2a7e9c', 1, '#0e3c58']); q.beginPath(); q.moveTo(-34, 2); q.bezierCurveTo(-16, -8, -17, -50, -19, -98); q.lineTo(21, -98); q.bezierCurveTo(18, -50, 18, -8, 36, 2); q.closePath(); q.fill(); q.lineWidth = 2; for (i = 0; i < 9; i++) { q.strokeStyle = i % 2 ? '#ffffffb0' : '#1a5a7a90'; var x = -15 + i * 3.8; q.beginPath(); q.moveTo(x * 1.7, 0); q.bezierCurveTo(x, -20, x * 1.1, -50, x * 0.9 + (i % 3) * 2, -60 - 34 * hs(i, 3)); q.stroke(); }
  for (i = 1; i < 12; i++) { var u = (i - 6) / 6, tx = u * 52, ty = -150 + 74 * u * u + 12 * hs(i, 5); q.fillStyle = i % 2 ? '#8ad8ea' : '#d8f6fc'; q.beginPath(); q.moveTo(u * 15 - 6, -84); q.quadraticCurveTo(u * 24 - 5, ty + 18, tx, ty); q.quadraticCurveTo(u * 24 + 6, ty + 30, u * 15 + 6, -84); q.fill(); lobe(tx, ty, 3.4 + 2.4 * hs(i, 7), 6); }
  lobe(-13, -98, 8, 8); lobe(13, -96, 8, 8); lobe(0, -108, 9, 8); lobe(-28, -3, 9, 7); lobe(29, -3, 9, 7); lobe(-10, 0, 9, 7); lobe(11, 0, 9, 7); [[-46, -112, 4], [47, -106, 3.4], [-36, -132, 3], [30, -144, 4], [-8, -153, 3], [50, -84, 2.6], [-51, -86, 2.8]].forEach(function (d) { q.fillStyle = C[1]; q.beginPath(); q.arc(d[0], d[1], d[2] + 1, 0, PI * 2); q.fill(); q.fillStyle = C[3]; q.beginPath(); q.arc(d[0] - 0.5, d[1] - 0.6, d[2] * 0.72, 0, PI * 2); q.fill(); });
}, 2.4); }
function bmBub(g, x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = '#bff0ff'; g.lineWidth = Math.max(0.6, r * 0.16); g.fillStyle = '#5ac8e030'; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x - r * 0.36, y - r * 0.4, r * 0.26, r * 0.16, -0.7, 0, PI * 2); g.fill(); g.restore(); }
X.kind('f6_bmsea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 깊은 바다의 빛과 물결 그물, 녹은 골
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q0 = follow(V, p), on = G.io(t / 0.35) * (1 - G.io((t - p.eye - p.hold - 0.7) / 1.4)), i, j, tm = G.t(V, time), q = t - p.eye, al = 1 - G.io((q - 2.2) / (p.dur - p.eye - 2.2)), hot = 1 - G.io((q - 0.5) / 2.4);
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.7; g.fillStyle = '#021c2a'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#2a8aa0'; g.globalAlpha = on * 0.3; g.lineWidth = 1.5; for (i = 0; i < (V.lite ? 5 : 11); i++) { g.beginPath(); for (j = 0; j <= 36; j++) { var wx = v.x0 - 10 + j * (v.w + 20) / 36, wy = v.y0 + 20 + i * 24 + (sin(j * 0.5 + tm * 1.6 + i * 2.1) + 0.5 * sin(j * 0.23 - tm + i * 4)) * 6; g[j ? 'lineTo' : 'moveTo'](wx, wy); } g.stroke(); } g.restore(); }
  if (q > 0) { if (!p.m) p.m = [x, y + 7, Math.atan2(q0[1] + 3 - y - 7, q0[0] - x), Math.max(34, Math.hypot(q0[0] - x, q0[1] + 3 - y - 7)) + 70]; var e = u01(q / 0.18), L = p.m[3]; g.save(); g.translate(p.m[0], p.m[1]); g.rotate(p.m[2]); g.globalAlpha *= al; F6.put(g, bmMelt(), 6, 0, 0, L * e / 150, p.big ? 1.25 : 0.95, 1); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot; F6.put(g, bmMelt(), 6, 0, 0, L * e / 150, p.big ? 1.25 : 0.95, 0.8); g.restore(); var ex = p.m[0] + cos(p.m[2]) * (L - 70), ey = p.m[1] + sin(p.m[2]) * (L - 70); G.soft(g, ex, ey, 38, '#05080a', 0.85 * al, 0.6); G.glow(g, ex, ey, 46, BM.o, al * (0.25 + 0.7 * hot), 0.55); G.crack(g, ex, ey - 4, p.big ? 50 : 36, 5, 0.9 * al, hot > 0.15 ? BM.o : null); }
} });
X.kind('bm_harpoon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q0 = follow(V, p), t = f * p.dur, tx = q0[0], ty = q0[1] - 4, sx = x, sy = y - 4, q = u01(t / (p.go * 0.62)), e = Math.pow(q, 2.4), a = 1 - G.io((t - p.eye - p.hold - 0.1) / 0.5), an = Math.atan2(ty - sy, tx - sx), d = Math.hypot(tx - sx, ty - sy), i, k, tm = V.calmN ? 0 : time, hit = t - p.go * 0.62, pull = t - p.go, v = F6.view(V), z;
  if (d < 6) { an = p.an == null ? 0 : p.an; } else p.an = an; var hx = sx + (tx - sx) * e, hy = sy + (ty - sy) * e;
  for (i = 0; i < (V.lite ? 8 : 22); i++) { z = (tm * (0.3 + 0.25 * hs(i, 2)) + hs(i, 3)) % 1; bmBub(g, v.x0 + hs(i, 5) * v.w + sin(tm * 3 + i) * 3, v.y1 - 30 - z * (v.h - 90), 1.4 + 3.4 * hs(i, 6) * (0.6 + 0.5 * z), sin(PI * z) * 0.7 * Math.min(1, t * 4) * (1 - u01((t - p.eye - p.hold - 0.9) / 0.8))); }
  if (a > 0) { var rx = hx - cos(an) * 38, ry = hy - sin(an) * 38, L = (rx - sx) * cos(an) + (ry - sy) * sin(an), sag = hit < 0 ? 9 : 9 * (1 - u01(hit / 0.14)), vib = pull > 0 && pull < 0.5 ? sin(t * 90) * 2 * (1 - pull / 0.5) : 0; if (L > 4) { g.save(); g.globalAlpha *= a; g.lineCap = 'round'; for (k = 0; k < 3; k++) { g.strokeStyle = ['#0a0c0e', '#9a8452', '#e8d8a0'][k]; g.lineWidth = [4.6, 3, 1][k]; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + rx) / 2, (sy + ry) / 2 + sag + vib, rx, ry); g.stroke(); } g.strokeStyle = '#5a4824'; g.lineWidth = 0.9; for (i = 1; i < L / 4; i++) { z = i * 4 / L; var ox = sx + (rx - sx) * z, oy = sy + (ry - sy) * z + (sag + vib) * 2 * z * (1 - z) ; g.beginPath(); g.moveTo(ox - 1, oy - 1.6); g.lineTo(ox + 1.4, oy + 1.6); g.stroke(); } g.restore(); }
    if (q < 1) G.streak(g, hx - (tx - sx) * 0.5, hy - (ty - sy) * 0.5, hx, hy, 5, '#a8e8f4', 0.7); F6.put(g, bmSpear(), hx - cos(an) * 3, hy - sin(an) * 3, an, 0.72, 0.72, a); }
  if (hit > 0 && hit < 0.4) { z = hit / 0.4; G.glow(g, tx, ty, 34, '#c8f4ff', (1 - z) * 0.9); g.save(); g.translate(tx, ty); g.rotate(an); g.scale(0.5, 1); G.ring(g, 0, 0, 8 + 38 * G.out(z), '#a8e8f4', 1 - z, { w: 3.4, sq: 1 }); g.restore(); G.sparks(g, tx, ty, z, 5, '#ffffff', { n: 12, r: 40, up: 0.3, len: 9 }); if (!V.lite) for (i = 0; i < 9; i++) bmBub(g, tx + cos(i * 0.7) * 32 * G.out(z), ty + sin(i * 0.7) * 24 * G.out(z) - 14 * z, 2 + 3 * hs(i, 3), 1 - z); }
  if (p.big && t > p.at1 - 0.1 && t < p.eye) { z = u01((t - p.at1 + 0.1) / 0.4); for (i = 0; i < 3; i++) { g.save(); g.globalAlpha *= (1 - u01((t - p.at1 - 0.35) / 0.3)) * 0.95; g.lineWidth = 3.6; g.strokeStyle = '#0a0c0e'; var R = 46 * (1 - 0.66 * G.out(z)); g.beginPath(); g.ellipse(tx, ty + 6 - i * 7, R, R * 0.36, 0, i + t * 9, i + t * 9 + 5); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#d8c488'; g.stroke(); g.restore(); } }      // 곁의 적까지 감아 조이는 밧줄
  // 투구의 두 눈: 쓰는 이의 양옆 어둠 속에서 떠올라 달아오른다
  var t0 = p.eye - (p.big ? 0.75 : 0.5), u = u01((t - t0) / 0.22), ch = u01((t - t0) / (p.eye - t0)), on = t < p.eye ? 0 : t < p.eye + p.hold ? 1 : Math.max(0, 1 - (t - p.eye - p.hold) / 0.14), la = u * (1 - G.io((t - p.eye - p.hold - 0.15) / 0.45)); if (la > 0) { var S = p.big ? 0.78 : 0.62, px = -sin(an), py = cos(an), ly = y - 9, hz = Math.abs(cos(an)) > 0.5, w = (p.big ? 15 : 10.5) * on * (1 + 0.08 * sin(tm * 70)); for (i = -1; i <= 1; i += 2) { var ex = x - cos(an) * 15 + px * i * (hz ? 27 : 24), ey = ly - sin(an) * 15 + py * i * (hz ? 25 : 27); G.soft(g, ex, ey, 46 * S, '#01060a', 0.75 * la); G.glow(g, ex, ey, 58 * S, BM.r, la * (0.25 + 0.75 * ch)); g.save(); g.translate(ex, ey); g.rotate(an); F6.put(g, bmLens(), 0, 0, 0, 0.66 * S, S * G.back(u), la); g.restore(); G.glow(g, ex, ey, 24 * S, '#ffb090', la * ch * (0.8 + 0.2 * sin(tm * 40)));
      if (ch > 0.3 && ch < 1 && !V.lite) for (k = 0; k < 5; k++) { z = (ch * 3 + k / 5) % 1; var aa = k * 1.26 + i; G.glow(g, ex + cos(aa) * 30 * (1 - z), ey + sin(aa) * 30 * (1 - z), 3.6, BM.r2, z); }
      if (on > 0) { var dd = Math.hypot(tx - ex, ty + 4 - ey), ba = Math.atan2(ty + 4 - ey, tx - ex); g.save(); g.translate(ex, ey); g.rotate(ba); F6.put(g, bmRay(), 4, 0, 0, (dd - 4) / 64, w / 9, on, true); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffd0b0'; g.lineWidth = 1.5; g.globalAlpha *= on; g.beginPath(); for (k = 0; k <= 30; k++) g[k ? 'lineTo' : 'moveTo'](4 + k * (dd - 4) / 30, sin(k * 0.7 - tm * 50) * w * 0.7); g.stroke(); g.restore(); } } }
  if (on > 0) { G.glow(g, tx, ty + 2, 60, BM.r, on); G.glow(g, tx, ty + 2, 24, '#ffffff', on * (0.75 + 0.25 * sin(tm * 60))); z = ((t - p.eye) * 5) % 1; G.sparks(g, tx, ty + 2, z, 3 + Math.floor((t - p.eye) * 5), '#ffd0a0', { n: 14, r: 56, up: 0.8, len: 12, w: 1.8 }); if (!V.lite) G.puff(g, tx, ty - 6, z, 8, '#cfe4ea', 0.5 * on, { n: 5, r: 26, s: 10, rise: 30 }); }
} });
X.kind('bm_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끓어오른 물이 터진다: 흰 물기둥과 김, 쏟아지는 거품
  var G = K.G; if (!G) return; var t = f * p.dur, k = u01(t / 0.75), a = 1 - k, R = p.big ? 60 : 44, i, z, h = (p.big ? 150 : 108) * Math.pow(sin(PI * Math.min(1, 0.12 + k * 0.88)), 0.8); y += 4;
  if (a > 0) { if (t < 0.12) G.glow(g, x, y - 8, R * 1.3, '#ffffff', (1 - t / 0.12) * 0.8); G.glow(g, x, y - 10, R * 1.4, BM.r, a * 0.8); F6.put(g, bmGush(), x, y, 0, (p.big ? 1.12 : 0.84) * (0.8 + 0.35 * k), h / 138, Math.pow(a, 0.55)); G.ring(g, x, y, R * (0.3 + 1.7 * G.out(k)), '#bff0ff', a * a, { w: 7 * a + 1 }); G.ring(g, x, y, R * (0.2 + 1.2 * G.out(k)), BM.r2, a * 0.8, { w: 3 }); G.splash(g, x, y, R, k, 4, '#a8e8f4', 1); }
  for (i = 0; i < (V.lite ? 7 : 18); i++) { z = u01((t - 0.05 - hs(i, 2) * 0.15) / (0.9 + 0.7 * hs(i, 3))); if (z <= 0 || z >= 1) continue; var an = i * 2.4; bmBub(g, x + cos(an) * R * (0.3 + hs(i, 5)) * G.out(z), y - (40 + 70 * hs(i, 6)) * sin(PI * z * 0.8) + 14 * z, 2.2 + 4 * hs(i, 7), 1 - z * z); }
  z = u01(t / p.dur); G.puff(g, x, y - 12, z, 6, '#dcecf0', 0.55, { n: 8, r: R * 0.9, s: 17, rise: 46 });
} });
both('blackmanta', function (big, S, B) {
  var last = B[B.length - 1], hold = big ? 0.55 : 0.36;
  K.reg('blackmanta', big, { motion: big ? '작살로 모으고 투구의 눈빛으로 녹이기' : '작살로 끌어와 붉은 눈빛 쏘기',
    cast: function (c) { open(c).castPose(BM.r).sfx('swoosh').sfx('arrow'); var t = F6.one(c), o = { tid: t.id, lx: t.x, ly: t.y, go: B[0], at1: B[1], eye: last, hold: hold, big: big }; c.fx('f6_bmsea', { x: c.ux, y: c.uy, tid: o.tid, lx: o.lx, ly: o.ly, eye: last, hold: hold, big: big, dur: last + 4.4 }); c.fx('bm_harpoon', { x: c.ux, y: c.uy, tid: o.tid, lx: o.lx, ly: o.ly, go: o.go, at1: o.at1, eye: last, hold: hold, big: big, dur: last + hold + 1.7 }); if (K.G) K.G.buzz(c, 16); c.at(B[0] * 0.62, function (c2) { c2.sfx('pike_thrust').shake(0.26); if (K.G) K.G.buzz(c2, 30); }); c.at(last - 0.45, function (c2) { c2.sfx('charge'); }); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; c.sfx(L ? 'hf_laser' : i ? 'hf_whip' : 'hook').shake(L ? 0.4 : 0.2).stop(L ? 0.05 : 0.02); if (G) G.buzz(c, L ? (big ? [60, 20, 60, 20, 60] : [50, 20, 50]) : 28);
      if (L) { c.boom('thunderBig').flash(BM.r2, 0.07).wash(BM.r, 0.07, 0.5); c.at(hold, function (c2) { var p = c2.pos(t.id); c2.fx('bm_pop', { x: p ? p[0] : t.x, y: p ? p[1] : t.y, big: big, dur: 1.9 }); c2.boom('boom').sfx('mar_splash').shake(big ? 0.5 : 0.42).stop(0.06).flash('#d8f4ff', 0.09); if (G) G.buzz(c2, [80, 40, 140]); }); } } });
});
// ── 오션 마스터 (둘째 마당에서 다시 그림 · 붓은 K.G): 꽂은 삼지창에서 물기둥이 줄지어 솟구친다. 각성은 물마루가 부채꼴로 다섯 번 밀려들고 마지막에 크게 덮친다 ──
var OM = { w: '#3a8ad8', w2: '#8ac8f0', fo: '#e8f6ff', v: '#2a1a4a', vl: '#9a7af0' };
X.kind('om_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, c0 = cos(p.a), s0 = sin(p.a), i, tm = G.t(V, time);
  if (t < p.go) { var ch = u01(t / p.go); G.ring(g, x, y + 8, 6 + 22 * (1 - ch), OM.w2, 0.4 + 0.5 * ch, { w: 1 + ch }); G.pool(g, x, y + 8, 16, OM.vl, 0.5 * ch); G.streak(g, x + c0 * 4, y - 30 + 22 * ch, x + c0 * 4, y + 6, 2, OM.fo, ch); if (!V.lite) G.embers(g, x, y + 8, 30, 26, tm * 1.6, 3, OM.w2, 6, ch); return; }      // 삼지창을 꽂는다
  if (!p.fan) { for (i = 1; i <= p.len; i++) { var q = (t - p.go - i * 0.05) / 0.9; if (q <= 0 || q >= 1) continue; var up = G.back(u01(q * 4)), dn = u01((q - 0.45) / 0.55), H = (62 + 12 * (i % 2)) * up * (1 - dn * dn), bx = x + c0 * i * 16, by = y + 6 + s0 * i * 16, a = 1 - dn;
      G.pillar(g, bx, by, 13 * (1 - 0.4 * dn), H, OM.w, 0.75 * a); G.pillar(g, bx, by, 6 * (1 - 0.4 * dn), H * 0.96, OM.fo, 0.8 * a); G.ring(g, bx, by, 6 + 20 * G.out(u01(q * 2)), OM.fo, (1 - u01(q * 2)) * 0.9, { w: 2.2 }); G.glow(g, bx, by - H, 8, OM.fo, 0.7 * a); G.splash(g, bx, by, 13, u01(q * 1.6), i + 3, OM.w2, 1); if (!V.lite) G.sparks(g, bx, by - H * 0.8, u01(q * 2), i + 7, OM.fo, { n: 4, r: 12, up: 0.6, len: 4 }); } }      // 줄지어 솟구치는 물기둥
  else { for (i = 0; i < p.at.length; i++) { var z = (t - p.at[i] + 0.12) / 0.5, fin = i === p.at.length - 1; if (z <= 0 || z >= 1) continue; var R = 10 + G.out(z) * p.len * 16, al = z < 0.7 ? 1 : (1 - z) / 0.3;
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[OM.w, fin ? 11 : 7, 0.35], [OM.w2, fin ? 5 : 3.4, 0.9], [OM.fo, fin ? 1.8 : 1.2, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = al * C[2]; g.beginPath(); g.arc(x, y + 2, R, p.a - 0.6, p.a + 0.6); g.stroke(); }); g.restore();      // 밀려드는 물마루
      for (var k = -2; k <= 2; k++) { var an = p.a + k * 0.27; G.glow(g, x + cos(an) * R, y + 2 + sin(an) * R, fin ? 9 : 6, OM.fo, 0.6 * al); if (!V.lite && (k + i) % 2 === 0) G.sparks(g, x + cos(an) * R, y + sin(an) * R, (z * 3) % 1, i * 7 + k + Math.floor(z * 3), OM.fo, { n: 3, r: 9, up: 1.2, len: 4 }); }
      if (fin && z < 0.5) G.glow(g, x + c0 * R * 0.6, y + s0 * R * 0.6, 50, '#ffffff', (1 - z / 0.5) * 0.35); } }
} });
X.kind('om_wet', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 젖은 땅: 부채꼴이나 길을 따라 어둡게 젖고 잔물결이 인다
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 6) * fade(f, 0.5), c0 = cos(p.a), s0 = sin(p.a), i, L = p.len * 16, tm = G.t(V, time); y += 6;
  for (i = 1; i <= 5; i++) { var d = L * i / 5, sp = p.fan ? 0.45 * d : 0, k; for (k = -1; k <= 1; k++) { if (!p.fan && k) continue; G.soft(g, x + c0 * d - s0 * sp * k, y + s0 * d + c0 * sp * k, 15, '#0c2a4a', 0.5 * a, 0.75); } }
  if (!V.lite) for (i = 0; i < 4; i++) { var q = (tm * 0.5 + i / 4) % 1, dd = L * (0.2 + 0.7 * hs(i, 3)), oo = p.fan ? (hs(i, 5) - 0.5) * dd * 0.8 : 0; G.ring(g, x + c0 * dd - s0 * oo, y + s0 * dd + c0 * oo, 3 + 9 * q, OM.fo, 0.4 * (1 - q) * a, { w: 0.9, core: false }); }
} });
both('orm', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('orm', big, { motion: big ? '삼지창을 들어 땅을 물에 잠그기' : '삼지창을 꽂아 물기둥을 줄지어 세우기',
    cast: function (c) { open(c).dim(last + 0.7).castPose(OM.w).pose('sink', B[0], 3).sfx('water').sfx('charge'); c.fx('om_wet', { x: c.ux, y: c.uy, a: c.ang, len: big ? 4 : 5, fan: big, d: B[0], dur: last - B[0] + 2.6 }); c.fx('om_wall', { x: c.ux, y: c.uy, a: c.ang, len: big ? 4 : 5, fan: big, go: B[0] - 0.05, at: B.slice(), dur: last + 1 }); if (K.G) K.G.buzz(c, [12, 100, 16]); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'mar_surge' : 'mar_splash').shake(L ? (big ? 0.42 : 0.36) : 0.14).stop(L ? 0.07 : 0.02).light(c.cx, c.cy, 40, OM.w2, L ? 0.7 : 0.4, 0.25); if (G) G.buzz(c, L ? [70, 30, 120] : 24); if (L) { c.boom('quakeHit').flash(OM.fo, 0.07).wash(OM.w, 0.07, 0.5); c.at(0.16, function (c2) { c2.shake(0.2); }); }
      c.hits(function (x, y) { c.burst(x, y, [OM.w2, OM.fo], L ? 6 : 2, { spd: 60, up: 60, grav: 160, life: 0.45, size: 2 }); }, 6); } });
});

// ── 메라 (둘째 마당에서 다시 그림 · 붓은 K.G): 겨눈 자리에 물이 고여 빙 돌다가, 굳은 청록 기둥이 모난 면을 빛내며 솟구친다. 물보라가 가라앉으면 기둥(소환수)이 그 자리에 선다 ──
var MR = { c: '#7ae8d8', cd: '#2a9a9a', d: '#1a5a5a', w: '#e8fffc', r: '#e8484a' };
X.kind('mr_rise', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var x = p.lx * 16 + 8, y = p.ly * 16 + 10, t = f * p.dur, i, n = p.n, tm = G.t(V, time), b = t - p.land;
  if (b < 0) { var ch = u01(t / p.land); G.soft(g, x, y, 38 * G.out(ch), '#08302e', 0.6, 0.8); G.glow(g, x, y, 34 * ch, MR.cd, 0.35, 0.8); G.ring(g, x, y, 36 * G.out(t / 0.3), MR.c, 0.7, { w: 1.3 }); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = MR.w; g.lineWidth = 1; g.lineCap = 'round'; g.globalAlpha *= 0.6 * ch; g.beginPath(); for (i = 0; i < 3; i++) g.ellipse(x, y, 10 + i * 9, (10 + i * 9) * 0.46, 0, tm * 5 + i * 2, tm * 5 + i * 2 + 2); g.stroke(); g.restore(); if (!V.lite) G.embers(g, x, y, 60, 24, tm * 2, 5, MR.c, 7, ch); return; }      // 고여 도는 물
  var a = fade(f, 0.7), k = u01(b / 0.6);
  if (b < 0.14) G.glow(g, x, y - 8, 46, '#ffffff', (1 - b / 0.14) * 0.6); if (k < 1) { G.ring(g, x, y, 14 + 46 * G.out(k), MR.c, (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 }); G.splash(g, x, y, 34, k, 7, MR.w, 1); }
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + 0.3, r = i ? 10 + 14 * hs(i, 3) : 0, q = u01((b - i * 0.03) / 0.14), h = (i ? 26 + 16 * hs(i, 5) : 46) * (V.calmN ? q : G.back(q)) * (1 - u01((t - p.dur + 0.5) / 0.5)), bx = x + cos(an) * r, by = y + sin(an) * r * 0.46, w = i ? 4.4 : 6.4; if (q <= 0) continue;
    g.save(); g.globalAlpha *= a; g.fillStyle = '#0c2e2e'; poly(g, [bx - w - 1, by + 1, bx - w * 0.3, by - h * 0.7, bx, by - h - 5, bx + w * 0.3, by - h * 0.7, bx + w + 1, by + 1]); g.fillStyle = MR.cd; poly(g, [bx - w, by, bx - w * 0.3, by - h * 0.7, bx, by - h - 4, bx, by]); g.fillStyle = MR.c; poly(g, [bx, by, bx, by - h - 4, bx + w * 0.3, by - h * 0.7, bx + w, by]); g.fillStyle = MR.w; poly(g, [bx - 0.8, by - h * 0.25, bx, by - h - 3, bx + 0.8, by - h * 0.25]); g.restore();      // 굳은 물기둥: 어두운 면 · 밝은 면 · 흰 모서리
    if (q < 1 || (i % 3 === 0 && !V.calmN && (tm * 0.8 + i * 0.3) % 1 < 0.2)) G.flare(g, bx, by - h - 3, 6, '#ffffff', 0.9 * a, i); }
  G.pool(g, x, y, 34, MR.c, 0.45 * a);
} });
both('mera', function (big, S, B) {
  var T0 = 0.5 + B[0];
  K.reg('mera', big, { motion: big ? '일곱 바다의 물기둥을 세우기' : '물을 굳혀 기둥을 솟게 하기',
    cast: function (c) { open(c).dim(T0 + 0.8).castPose(MR.c).sfx('water'); c.fx('mr_rise', { lx: c.cx, ly: c.cy, x: c.cx, y: c.cy, n: big ? 10 : 7, land: T0, dur: T0 + 1.1 }); if (K.G) K.G.buzz(c, [12, 90, 12, 90, 16]); c.at(T0 - 0.3, function (c2) { c2.sfx('charge'); }); },
    beat: function (c) { c.boom('mar_surge').boom('quakeHit').sfx('iceShot').shake(big ? 0.42 : 0.34).stop(0.07).flash(MR.w, 0.07).light(c.cx, c.cy, 44, MR.c, 0.8, 0.4); if (big) c.wash(MR.cd, 0.07, 0.5); if (K.G) K.G.buzz(c, [70, 30, 120]); c.at(0.16, function (c2) { c2.shake(0.2); }); c.burst(c.cx, c.cy, [MR.c, MR.w], 12, { spd: 80, up: 70, grav: 150, life: 0.6, size: 3 }); } });
});

// ── 로빈 후드: 꽂힌 화살에서 튀어 가는 화살 (각성은 둘째 화살이 첫 화살을 가른다) ──
// 둘째 마당에서 덧댄 것 (붓은 K.G · 아래의 활과 화살은 그대로 둔다): 날아간 길의 빛줄기, 꽂힌 자리의 빛과 고리
X.kind('rh_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var col = p.gold ? '#ffcf43' : '#baff69', sx = p.sx * 16 + 8, sy = p.sy * 16 + 2, a = 1 - u01(f * 2.2); y -= 6;
  if (a > 0) { G.streak(g, sx, sy, x, y, p.fin ? 3 : 2, col, a * 0.8); G.streak(g, sx + (x - sx) * 0.5, sy + (y - sy) * 0.5, x, y, 1, '#ffffff', a); }
  G.hit(g, x, y, p.fin ? 22 : 15, f, col, 3); G.ring(g, x, y + 8, 5 + (p.fin ? 30 : 18) * G.out(f), col, (1 - f) * (1 - f), { w: p.fin ? 2.6 : 1.6 });
  if (!V.lite) G.sparks(g, x, y, f, 5, '#fffde0', { n: p.fin ? 9 : 5, r: p.fin ? 26 : 16, up: 0.5, len: 6 });
} });
var RH = { k:'#112332', g:'#158367', l:'#baff69', w:'#fffde0', o:'#e37a28', y:'#ffcf43' };
// 촉을 원점으로 둔다. 둘째 화살이 들어오면 깃을 단 채로 화살대가 양쪽으로 벌어진다.
function rhShaft(g, gold, split) {
  var i, c=gold?RH.o:RH.g, h=gold?RH.y:RH.l;
  for(i=-1;i<=1;i+=2) {
    g.save(); g.scale(1,i); g.rotate(-split);
    g.fillStyle=RH.k; g.fillRect(-31,0,26,1.8);
    poly(g,[-23,0,-28,5,-35,5,-32,0]);
    g.fillStyle=c; poly(g,[-24,0,-28,4,-33,4,-30,0]);
    g.fillStyle=h; g.fillRect(-32,3,4,1); g.fillRect(-30,2,4,1);
    g.fillStyle=i<0?RH.w:RH.y; g.fillRect(-31,0,26,.85);
    g.fillStyle=RH.o; g.fillRect(-22,0,2,1.6); g.fillRect(-9,0,2,1.6);
    g.restore();
  }
  if(split) return;
  g.fillStyle=RH.k; poly(g,[2,0,-10,-5,-8,0,-10,5]);
  g.fillStyle=h; poly(g,[0,0,-8,-3,-6,0,-8,3]);
  g.fillStyle=RH.w; poly(g,[0,0,-8,-3,-6,0]);
}
X.kind('rh_bow', { L:1, ink:true, draw:function(g,p,f,time,V,x,y) {
  var w=V.vu[p.uid], t=p.tid!=null&&px(V,p.tid);
  if(!w||w.gone||w.u.dead||(p.tid!=null&&(!t||V.vu[p.tid].gone||V.vu[p.tid].u.dead))) return;
  x=w.x*16+8; y=w.y*16+6;
  var dx=(t?t[0]:p.x1*16+8)-x, dy=(t?t[1]+2:p.y1*16+6)-y;
  var pull=V.calmN?1:out(f/.56), fly=V.calmN?0:u01((f-.56)/.44), nock=5-pull*12;
  var d=Math.sqrt(dx*dx+dy*dy), reach=Math.min(10,d*.14), tip=nock+31+reach, i;
  g.save(); g.translate(x,y); g.rotate(Math.atan2(dy,dx));
  g.save(); g.translate(reach,0); g.globalAlpha*=Math.min(1,f*6)*fade(f,.72);
  for(i=-1;i<=1;i+=2) {
    g.save(); g.scale(1,i);
    g.strokeStyle=RH.w; g.lineWidth=.8; g.beginPath(); g.moveTo(nock+(11-nock)*out(fly*3),0); g.lineTo(8,24); g.stroke();
    g.fillStyle=RH.k; poly(g,[15,0,14,8,7,20,9,27,4,23,4,17,9,7,10,0]);
    g.fillStyle=p.gold?RH.o:RH.g; poly(g,[14,0,13,8,6,20,7,24,5,22,5,17,10,7,11,0]);
    g.fillStyle=p.gold?RH.w:RH.l; poly(g,[13,8,6,20,7,16,12,7]);
    g.fillStyle=RH.y; g.fillRect(10,3,5,2); g.fillRect(5,19,3,2);
    g.restore();
  }
  g.restore();
  tip+=(d-tip)*fly;
  if(fly>0&&!V.lite) {
    g.fillStyle=p.gold?RH.y:RH.l;
    poly(g,[5,-3,tip-8,-1,tip,0,5,3,14,0]);
  }
  rhShaftAt(g,tip,0,0,1,p.gold);
  g.restore();
} });
function rhShaftAt(g,x,y,a,s,gold) {
  g.save(); g.translate(x,y); g.rotate(a); g.scale(s,s); rhShaft(g,gold,0); g.restore();
}
// 길은 판정 때의 자리로 고정한다. 쓰러진 적이 사라져도 지나온 길이 펴지지 않는다.
X.kind('rh_shot', { L:1, ink:true, draw:function(g,p,f,time,V,x,y) {
  var P=p.pts, T=P[0], tx=T[0]*16+8, ty=T[1]*16+6, i, dx, dy, run=V.calmN?P.length:p.t/.084;
  var h=p.gold?RH.y:RH.l, c=p.gold?RH.o:RH.g, a=p.hold?1:fade(f/.8,.45), k=V.calmN?.8:out(p.t/.28);
  g.save(); g.translate(tx,ty); g.globalAlpha=a;
  g.save(); g.rotate(p.a);
  if(!V.calmN) {
    g.globalAlpha*=1-u01(p.t/.34);
    g.fillStyle=c; poly(g,[-p.dist,0,-2,-4,10,0,-2,4]);
    g.fillStyle=RH.w; poly(g,[-p.dist,0,-1,-1,12,0,-1,1]); g.globalAlpha=a;
  }
  if(p.split) { g.globalAlpha*=fade(f,.15); rhShaft(g,false,.62*k); g.globalAlpha=a; }
  rhShaft(g,p.gold,0); g.restore();
  for(i=1;i<P.length&&run>i-1;i++) {
    var q=u01(run-i+1), A=P[i-1], B=P[i];
    dx=(B[0]-A[0])*16; dy=(B[1]-A[1])*16;
    g.save(); g.translate((A[0]-T[0])*16,(A[1]-T[1])*16);
    g.beginPath(); g.moveTo(0,0); g.lineTo(dx*q,dy*q);
    g.lineWidth=3.3; g.strokeStyle=c; g.stroke();
    g.lineWidth=1.3; g.strokeStyle=h; g.stroke();
    if(q<1||i===P.length-1) rhShaftAt(g,dx*q,dy*q,Math.atan2(dy,dx),.51,p.gold);
    g.restore();
  }
  g.globalAlpha=fade(f,.52);
  if(!V.calmN) for(i=0;i<(V.lite?3:p.gold?10:7);i++) {
    var b=i*2.4, r=(12+hs(i,5)*19)*k+6*f;
    g.save(); g.translate(cos(b)*r,sin(b)*r+17*f*f); g.rotate(b+f*4);
    g.fillStyle=c; poly(g,[-4,0,-1,-2,4,0,1,2]);
    g.fillStyle=h; poly(g,[-4,0,-1,-2,4,0]); g.restore();
  }
  g.restore();
} });
both('robinhood', function (big, S, B) {
  var last = B[B.length - 1];
  function drawBow(c,d,t) {
    c.bow=c.fx('rh_bow',{x:c.ux,y:c.uy,x1:t?t.x:c.cx,y1:t?t.y:c.cy,uid:c.u.id,tid:t&&t.id,gold:!!t,dur:d,battleOnly:true});
  }
  K.reg('robinhood', big, { motion: big ? '화살로 화살을 가르기' : '멀리 한 발 꽂아 튕기기',
    cast: function (c) { open(c).dim(last + 0.7).castPose(RH.g).pose('back', B[0], 2).sfx('swoosh'); drawBow(c,B[0]); },
    beat: function (c, i, L) {
      var t=tgt(c), prev=c.shot, gold=big&&L;
      if(c.bow) c.bow.t=c.bow.dur;
      c.shot=null;
      if(t.id==null) return;
      if(prev) prev.t=prev.dur;
      c.shot=c.fx('rh_shot',{x:t.x,y:t.y,pts:[[t.x,t.y]],tid:t.id,gold:gold,split:!!prev&&prev.tid===t.id,
        a:Math.atan2(t.y-c.uy,t.x-c.ux),dist:c.dist*16,hold:!L,dur:L?1.05:B[1]-B[0]+.12,battleOnly:true});
      if(!L) drawBow(c,B[1]-B[0],t);
      c.sfx('arrow').shake(L ? 0.3 : 0.14).stop(L ? 0.05 : 0.02);
      c.fx('rh_glow',{x:t.x,y:t.y,sx:c.ux,sy:c.uy,gold:gold,fin:L,dur:L ? 0.7 : 0.45}); c.light(t.x,t.y,30,gold ? RH.y : RH.l,L ? 0.7 : 0.5,0.25); if(K.G)K.G.buzz(c,L ? [60,30,90] : 24); if(L)c.flash(RH.w,0.05);
    },
    chain: function (c,a,b) { if(c.shot) c.shot.pts.push(b); c.ring(b[0],b[1]+0.3,14,RH.l,{dur:0.35}); },
    cancel: function (c) { if(c.bow) c.bow.t=c.bow.dur; if(c.shot) c.shot.t=c.shot.dur; c.shot=null; }
  });
});

// ── 나이팅게일: 첫 불은 손잡이에 달린 한 등. 각성하면 빛살 사이로 작은 등이 갈라진다 ──
var ngGold='#ffcd55', ngHot='#ffffda', ngMint='#7cfff3', ngBrass='#2b1934';
// 유리와 등갓은 구워 두고, 심지 끝만 바람에 따라 기울인다.
function ngLamp(g,x,y,s,lean,big) {
  var cv=big ? ngLamp.blue : ngLamp.red, i, j, k;
  if(!cv) {
    var rows=['.....00000.....','....0300030....','....0.....0....','....0.....0....','.....00000.....',
      '....0355220....','...032111220...','.0035333332200.','032222222222210','.0014444444100.',
      '..02544444420..','.0205444444020.','.0305444444010.','.0304444444010.','.0204444444020.',
      '..01444044410..','..00333222200..','...011111110...','..03533222210..','.0322221111120.','.0000000000000.'];
    var pal=[ngBrass,big?'#185070':'#7a3626',big?'#1aacbb':'#d67026',ngGold,big?ngMint:'#ffab36',ngHot];
    cv=document.createElement('canvas'); cv.width=15; cv.height=21;
    var h=cv.getContext('2d');
    for(i=0;i<21;i++) for(j=0;j<15;j++) if((k=rows[i][j])!=='.'){h.fillStyle=pal[k];h.fillRect(j,i,1,1);}
    if(big) ngLamp.blue=cv; else ngLamp.red=cv;
  }
  g.save(); g.translate(x,y); g.scale(s,s); g.rotate(lean); g.imageSmoothingEnabled=false;
  g.fillStyle=big?'#6cefff26':'#ffa12f36';
  el(g,0,0,12,12); g.fill(); el(g,0,0,9,9); g.fill();
  g.drawImage(cv,-7.5,-12);
  g.fillStyle=ngHot; g.fillRect(-1.5,0,3,3); g.fillRect(-.5,-2,1,4);
  g.fillRect(lean>0?.5:-1.5,-1,1,2); g.restore();
}
function ngLive(V,id) {
  var w=V.vu[id]; return w&&w.u&&!w.gone&&!w.u.dead&&!w.u.veil ? w : null;
}
// 지난 박자에서 새 자리까지 금실을 당긴다. 같은 이가 다시 받으면 등불만 살짝 튄다.
function ngFlight(g,V,p,u,x,y,q,index,back) {
  var v=ngLive(V,u), a=V.calmN?1:out(u01(q)), big=p.big;
  if(!v) return;
  if(back) a=1-back*back*(3-2*back);
  var dx=v.x*16+8+(v.x<=p.x?-16:16)-x, dy=v.y*16+4+(v.y>p.y?13:-12)-y;
  var bx=dx*.5-10, by=dy*.5-(index%2?-12:15);
  if(!V.calmN&&(q<1.6||back)) {
    g.save(); g.globalAlpha*=back?sin(back*PI):u01(1.6-q); g.beginPath(); g.moveTo(x,y);
    g.quadraticCurveTo(x+bx,y+by,x+dx,y+dy);
    g.strokeStyle=big?'#259fa9':'#d97326'; g.lineWidth=2.5; g.stroke();
    g.strokeStyle=ngHot; g.lineWidth=.8; g.stroke(); g.restore();
  }
  x+=2*a*(1-a)*bx+a*a*dx; y+=2*a*(1-a)*by+a*a*dy;
  ngLamp(g,x,y,big?.77:1.15,V.calmN?0:sin(PI*q)*.3/(1+q),big);
  if(!big) {p.lx=x;p.ly=y;}
}
X.kind('ng_lamps',{L:1,ink:true,draw:function(g,p,f,time,V){
  var w=ngLive(V,p.by); if(!w) return;
  var big=p.big, calm=V.calmN, t=p.t, up=calm?1:out(u01(t/.32)), a=fade(f,.81);
  var x=w.x*16+8+p.dir*(11+up*(big?25:15)), y=w.y*16+1-18*up;
  var pulse=calm?0:1-u01((t-p.beat)*2.7), i;
  // 끝 박자에 회복할 이가 없어도, 나간 불은 거두되 새로 빛을 쏘지 않는다.
  var back=calm||!p.recall?0:u01((t-p.recall)/.38);
  g.save(); g.globalAlpha=a;
  if(big) {
    for(i=0;i<p.to.length;i++) ngFlight(g,V,p,p.to[i],x,y,(t-p.at[i])/.29,i,back);
    // 여덟 면 렌즈가 벌어지며 각 면의 긴 빛과 짧은 빛이 번갈아 뻗는다.
    g.save(); g.translate(x,y); g.rotate(calm?0:t*1.4+back*back*1.7);
    var m=(V.lite||calm)?4:8;
    for(i=0;i<m;i++) {
      var r=up*((i%2?21:28)+(p.fin?18:9)*pulse+8*sin(back*PI))*(1-back*back);
      g.rotate(2*PI/m); g.fillStyle='#17577c'; g.globalAlpha=.8*a;
      poly(g,[5,-6,r*.72,-4,r,0,r*.72,4,5,6]);
      g.globalAlpha=a; g.fillStyle=i%2?ngGold:ngMint;
      poly(g,[8,-4,r*.72,-3,r,0,8,1]); g.fillStyle=ngHot;
      g.fillRect(r-2,-1,4,2);
      if(!calm&&!V.lite){g.fillRect(r+3,-.5,2,1);g.fillRect(r*.6,3,5,1);}
    }
    g.restore();
  }
  if(!big && p.at.length) {
    ngFlight(g,V,p,p.tid,back?x:p.sx,back?y:p.sy,(t-p.at[0])/.28,p.round,back);
  } else {
    p.lx=x; p.ly=y;
    ngLamp(g,x,y,(big?1.55:1.27)*(.4+.6*up)+pulse*.16,calm?0:sin(t*11)*.12,big);
  }
  g.restore();
}});
// 빛 웅덩이는 실제로 체력이 오른 발밑에만. 집중 치료는 빛이 한 번 더 솟는다.
X.kind('ng_mend',{L:0,ink:true,draw:function(g,p,f,time,V){
  var a=fade(f,.2), r=V.calmN?11:6+out(f)*(p.fin?20:11);
  g.save();
  for(var i=0;i<p.to.length;i++){
    var w=ngLive(V,p.to[i]); if(!w) continue;
    var x=w.x*16+8,y=w.y*16+13;
    el(g,x,y,r,r*.36); g.fillStyle=p.big?ngMint:ngGold; g.globalAlpha=.32*a; g.fill();
    g.strokeStyle=ngHot; g.lineWidth=1.2; g.globalAlpha=a; g.stroke();
    g.globalAlpha=.2*a; poly(g,[x-r*.65,y,x-5,y-24,x+5,y-24,x+r*.65,y]);
  }
  g.restore();
}});
X.kind('night_glow',{L:1,ink:true,draw:function(g,p,f,time,V){
  var w=ngLive(V,p.tid); if(!w) return;
  var a=fade(f,.45), q=V.calmN?.5:out(f), r=(p.fin?20:13)*q;
  g.save(); g.translate(w.x*16+8,w.y*16+10);
  for(var i=-1;i<=1;i+=2){
    var x=i*(6+r*.7), y=-q*(p.fin?31:21);
    g.globalAlpha=.7*a; g.fillStyle=p.big?ngMint:ngGold;
    poly(g,[i*4,1,x+i*2,y,x,y+10,i*9,2]);
    g.globalAlpha=a; g.fillStyle=ngHot;
    g.fillRect(x-1,y-3,2,7); g.fillRect(x-3,y-1,6,2);
  }
  g.restore();
}});
// 가호가 다른 것으로 바뀌면 남은 시간과 관계없이 발치의 불씨도 거둔다.
X.kind('ng_quick',{L:1,ink:true,draw:function(g,p,f,time,V){
  g.save();
  var alive=false;
  for(var i=0;i<p.to.length;i++){
    var w=ngLive(V,p.to[i]), b=p.buffs[i]; if(!w||w.u.buffs.quick!==b||b.t<=0) continue;
    alive=true;
    var x=w.x*16+15,y=w.y*16+10;
    g.globalAlpha=.86*u01(b.t*2); g.fillStyle=ngBrass;
    poly(g,[x-2,y-4,x+2,y-1,x-2,y+2]);
    g.fillStyle=p.big?ngMint:ngGold; poly(g,[x-1,y-3,x+2,y-1,x-1,y+1]);
  }
  if(!alive) p.t=p.dur;
  g.restore();
}});
function ngRead(c,ev,i) {
  var b=ev[i], big=!!c.S.wa, to=[], quick=[], buffs=[], tid=null, hit=null, lamp=c.lamp, e, w;
  if(!b.ids||!b.ids.length) return;
  for(i++;i<ev.length;i++){
    e=ev[i]; if(DS.ultMotion.beatBoundary(e.t)) break;
    if(e.t==='mend') {
      if(e.id!==c.u.id||e.dark||e.ward) break;
      tid=e.tid;continue;
    }
    w=ngLive(c.V,e.id);
    if(!w||w.u.side!==c.u.side||b.ids.indexOf(e.id)<0) continue;
    if(e.t==='heal'&&e.v>0&&!e.drain){
      if(tid===e.id) hit=w;
      if(to.indexOf(e.id)<0&&to.length<8) to.push(e.id);
    }
    if(!b.i&&e.t==='buff'&&e.s==='quick'&&e.p>0&&w.u.buffs.quick&&w.u.buffs.quick.p===e.p&&quick.length<8){
      quick.push(e.id); buffs.push(w.u.buffs.quick);
    }
  }
  if(quick.length) c.fx('ng_quick',{big:big,to:quick,buffs:buffs,dur:buffs[0].t});
  if(!to.length) return;
  c.sfx('heal');
  c.beams.push(c.fx('ng_mend',{big:big,fin:b.last,to:to,dur:b.last?.66:.38}));
  if(hit) c.beams.push(c.fx('night_glow',{x:hit.x,y:hit.y,big:big,tid:tid,fin:b.last,dur:b.last?.68:.4}));
  if(!lamp) return;
  lamp.beat=lamp.t; lamp.fin=b.last;
  if(big) {
    for(i=0;i<to.length&&lamp.to.length<3;i++) if(lamp.to.indexOf(to[i])<0) {
      lamp.to.push(to[i]); lamp.at.push(lamp.t);
    }
  } else {
    lamp.tid=hit?tid:to[0]; lamp.round=b.i; lamp.at[0]=lamp.t;
    lamp.sx=lamp.lx; lamp.sy=lamp.ly;
  }
}
both('nightingale', function (big, S, B) {
  var dur=B[B.length-1]+.75;
  K.reg('nightingale', big, { motion: big ? '다친 이마다 등불을 켜 두기' : '등불을 들고 병실을 돌기',
    cast:function(c){
      open(c).dim(dur).castPose(ngGold).sfx('holy');
      c.lamp=c.fx('ng_lamps',{x:c.ux,y:c.uy,lx:c.ux*16+8,ly:c.uy*16+4,by:c.u.id,tid:c.u.id,dir:c.u.face<0?-1:1,big:big,beat:-1,to:[],at:[],dur:dur});
      c.readBeat=ngRead; c.beams=[c.lamp]; c.grip={cast:c.v&&c.v.cast};
    },
    beat:function(c,i,last){ if (K.G) K.G.buzz(c, arguments[2] ? [60, 30, 90] : 16);      // 둘째 마당: 박자와 끝내기의 진동
     if(last&&c.lamp) c.lamp.recall=c.lamp.t+.22;},
    cancel:function(c){
      DS.ultMotion.cancelPose(c,c.grip);
      c.beams.forEach(function(p){if(p) p.t=p.dur;});
    }
  });
});

// ── 뉴턴: 끌려가는 땅의 눈금과 사과. 껍질과 잘린 단면을 같은 팔레트로 찍는다 ──
var ntSkin = ['#29162d','#851239','#d7233e','#ff4434','#ff8155','#ffdc7d','#fffde2','#71411d','#227343','#89c92c','#dcff68'];
function ntPrint(rows, small) {
  var key=small ? 'gold' : 'red';
  if (rows[key]) return rows[key];
  var c = document.createElement('canvas'), i, j, g = c.getContext('2d');
  c.width=rows[0].length; c.height=rows.length;
  for (i=0;i<rows.length;i++) for (j=0;j<rows[i].length;j++) {
    var k=rows[i][j]; if (k==='.') continue;
    g.fillStyle = (small && ['','#ad3923','#ef721d','#ffb322','#ffdb50','#fff895'][k]) || ntSkin[parseInt(k,11)];
    g.fillRect(j,i,1,1);
  }
  rows[key]=c; return c;
}
var ntFruit = [
  '.............0000000.',
  '......00....09aaa90..',
  '......070..09aa9980..',
  '.......070.0998880...',
  '.......0700880000....',
  '....000077000.000....',
  '..00444407010033300..',
  '.0455544311234444320.',
  '.0544433322333333320.',
  '045663333333333433210',
  '046643333333333333210',
  '046433333333333332210',
  '044333333333333322210',
  '043333333333233222110',
  '023333333332222222140',
  '.0233333222222221140.',
  '.0123222222222211140.',
  '..01222222222111130..',
  '..01122222111111330..',
  '...011111111113330...',
  '....0333110113300....',
  '.....00000.0000......'
];
var ntCut = ['..00000.','.0256650','01566660','02666660','02665560','02660550','02667550','03566660','.0366650','..03550.','...000..'];
// 눈금이 안으로 갈수록 가라앉는다. 끌림이 끝나면 바깥 테도 함께 오므린다.
X.kind('nt_well', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {
  var calm=V.calmN, a=u01(f*12)*fade(f,0.73), r=p.r*(calm ? 0.85 : 1-0.36*out(u01((p.t-0.3)*2))), i, z;
  g.save(); g.translate(x,y+4);
  for (i=0;i<5;i++) {
    z=1-i*0.19;
    el(g,0,8*(1-z),r*z,r*z*0.42);
    g.fillStyle=i ? '#151035' : '#332563'; g.globalAlpha=a*0.53; g.fill();
    g.strokeStyle=i ? '#bba5ff' : '#86ffee'; g.globalAlpha=a*(i ? 0.64 : 0.95); g.lineWidth=i ? 0.7 : 1.6; g.stroke();
  }
  if (!p.lean) {
    g.beginPath();
    for (i=0;i<12;i++) {
      var u=cos(i*PI/6)*r, v=sin(i*PI/6)*r*0.42;
      g.moveTo(u,v); g.quadraticCurveTo(u*0.35,v*0.35,0,9);
    }
    g.strokeStyle='#c0cbff'; g.globalAlpha=a*0.38; g.stroke();
  }
  g.globalAlpha=a; g.fillStyle='#fff6a1';
  for(i=0;i<8;i++) {
    z=calm ? 0.88 : 1-0.73*((p.t*2+(i%2)*0.5)%1);
    g.save(); g.translate(r*z*cos(i*PI/4),r*z*sin(i*PI/4)*0.42+6*(1-z)); g.rotate(i*PI/4);
    g.fillRect(-2,-1,3,2); g.fillRect(0,-3,2,2); g.fillRect(0,1,2,2); g.restore();
  }
  g.restore();
} });
// 첫 사과는 잠시 매달렸다 떨어지고 각성의 작은 사과는 부딪힌 자리에서 튀어 오른다.
X.kind('nt_apple', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var q=u01(p.t/p.flight), b=p.small, calm=V.calmN, h=b ? 4*q*(1-q) : 1-Math.pow(u01((q-0.22)/0.78),2);
  if (calm) h=0.86;
  var dx=(b ? 30 : -21)*h, dy=-(b ? 5+32*h : 8+27*h), s=(b ? 0.94 : 1.36)*(calm ? 1 : out(u01(q*5)));
  g.save(); g.translate(x+dx,y+dy);
  if (!p.lean && !calm && q>0.5) {
    g.globalAlpha=q-0.46; g.fillStyle='#ffeb94';
    for (var i=-1;i<=1;i+=2) { g.save(); g.translate(i*s*8,-5); g.rotate(b ? 0.6 : -0.6); g.fillRect(0,-17*q,1.3,17*q); g.restore(); }
  }
  g.globalAlpha=calm ? 0.85 : 1; g.rotate(calm ? 0 : (b ? 0.55 : -0.34)*(1-q));
  g.imageSmoothingEnabled=false; g.scale(s,s);
  g.drawImage(ntPrint(ntFruit,b),-10,-13);
  g.restore();
} });
// 두 쪽이 갈라져 씨가 드러나고 과즙이 튄다. 한가운데는 바로 비워 다음 타격이 보이게 한다.
X.kind('nt_split', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var b=p.small, a=fade(f,0.45), z=V.calmN ? 0.72 : out(f), s=(b ? 1.13 : 1.71)*(1-z*0.46);
  g.save(); g.translate(x,y); g.imageSmoothingEnabled=false;
  for (var i=-1;i<=1;i+=2) {
    g.save(); g.scale(i,1); g.globalAlpha=a;
    if (!V.calmN && z<0.84) {
      var r=(b ? 28 : 39)*(0.51+z), d=r*z, w=6*(1-z);
      g.fillStyle=b ? ntSkin[3] : ntSkin[2];
      poly(g,[d,3,r*0.85,-w,r,0,d,8]);
      g.fillStyle=ntSkin[5];
      poly(g,[d,2,r*0.67,-3*w,r*0.48,-w,r+3,-w,d,5]);
      g.fillStyle=ntSkin[6];
      poly(g,[d,3,r*0.74,-w,r*0.60,0,r,0,d,4]);
    }
    if (!p.lean && !V.calmN) for(var j=0;j<6;j++) {
      var u=(12+hs(j,3+i)*32)*z, v=(j-3)*z*6;
      g.fillStyle=j%2 ? '#ffe485' : '#fffbdc';
      g.fillRect(u,v-8*sin(f*PI),3,1.7);
    }
    g.translate(6+(b ? 29 : 39)*z,V.calmN ? 2 : 17*f-12*sin(f*PI));
    g.rotate(V.calmN ? 0 : f*2.8); g.scale(-s,s); g.drawImage(ntPrint(ntCut,b),-4,-6);
    g.restore();
  }
  g.restore();
} });
both('newton', function (big, S, B) {
  var last=B[B.length-1], dur=last+0.6;
  K.reg('newton', big, { motion: big ? '끌어 모으고 사과를 두 번 떨어뜨리기' : '끌어당겨 부딪히게 하고 사과 떨어뜨리기',
    cast:function (c) {
      open(c).dim(dur).castPose('#7a6aa8').sfx('magic');
      c.well=c.fx('nt_well',{x:c.cx,y:c.cy,r:big ? 64 : 48,lean:c.lite,dur:dur});
    },
    beat:function (c,i,L) { if (K.G) K.G.buzz(c, arguments[2] ? [60, 30, 90] : 16);      // 둘째 마당: 박자와 끝내기의 진동
     
      c.boom(i ? 'meteorHit' : 'slam').shake(i ? 0.36 : 0.18).stop(i ? 0.06 : 0.02);
      if (c.apple) c.apple.t=c.apple.dur;
      if (i) c.fx('nt_split',{x:c.cx,y:c.cy,small:i===2,lean:c.lite,dur:0.55});
      if (!L) {
        var flight=B[i+1]-B[i];
        c.apple=c.fx('nt_apple',{x:c.cx,y:c.cy,small:i===1,lean:c.lite,flight:flight,dur:flight+0.1});
      }
      if (!c.calm) c.burst(c.cx,c.cy,i ? [ntSkin[2],ntSkin[4],ntSkin[9]] : ['#c8c0e0'],i ? 10 : 6,{spd:80,up:50,grav:150,life:0.5,size:2});
    },
    cancel:function (c) { if (c.apple) c.apple.t=c.apple.dur; if (c.well) c.well.t=c.well.dur; } });
});

// ── 아서 (넷째 바퀴에서 다시 그림): 구름이 갈라지고 금빛 햇살이 바위 하나에 쏟아진다. 사람 키를 훌쩍 넘는 바위에서 집채만 한 금빛 칼이 뽑혀 오르고, 크게 한 번 휘두른 뒤 앞으로 길게 내리쳐 빛이 땅을 가른다. 각성은 발밑에 열두 자리 원탁이 펼쳐지고, 자리마다 빛의 칼이 서서 마지막 한 칼에 힘을 모아 준다 ──
//   시험이 보는 이름과 칸은 그대로다: ar_draw (둘) · ar_slash (fin) · ar_ring (각성) · ar_set
function arSword() { return F6.bake('ar_sw', 76, 226, 38, 176, function (q) {      // 금빛 칼 (위를 겨눈다, 원점이 코등이): 빛나는 칼날, 푸른 칠보 코등이, 둥근 자루 끝
  q.strokeStyle = '#2a1a40'; q.lineWidth = 2.4; q.lineJoin = 'round'; q.fillStyle = F6.lg(q, -13, 0, 13, 0, [0, '#ffc23a', 0.2, '#fff6c8', 0.47, '#ffffff', 0.5, '#e8a428', 0.8, '#ffdf7a', 1, '#a8640c']); q.beginPath(); q.moveTo(-12, -6); q.lineTo(-10, -140); q.quadraticCurveTo(-8, -158, 0, -172); q.quadraticCurveTo(8, -158, 10, -140); q.lineTo(12, -6); q.closePath(); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, 0, -130, 0, -8, [0, '#8ae8ff00', 0.3, '#5ab8ff', 1, '#2455c4']); q.fillRect(-2.4, -128, 4.8, 120); q.fillStyle = '#ffffff'; for (var i = 0; i < 7; i++) { q.save(); q.translate(0, -24 - i * 14); q.rotate(PI / 4); q.fillRect(-1.7, -1.7, 3.4, 3.4); q.restore(); } q.fillStyle = F6.lg(q, -4, 0, 4, 0, [0, '#5a86f0', 0.5, '#2455c4', 1, '#101e5a']); q.fillRect(-4.4, 4, 8.8, 30); q.strokeRect(-4.4, 4, 8.8, 30); q.strokeStyle = '#ffdf63'; q.lineWidth = 1.5; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-4, 9 + i * 5.4); q.lineTo(4, 6.4 + i * 5.4); q.stroke(); } q.strokeStyle = '#2a1a40'; q.lineWidth = 2.2; q.fillStyle = F6.lg(q, 0, -10, 0, 8, [0, '#fff6c8', 0.45, '#ffc83a', 1, '#8a4e0c']); q.beginPath(); q.moveTo(-34, -13); q.quadraticCurveTo(-26, -3, -12, -7); q.lineTo(12, -7); q.quadraticCurveTo(26, -3, 34, -13); q.quadraticCurveTo(35, 3, 13, 6); q.lineTo(-13, 6); q.quadraticCurveTo(-35, 3, -34, -13); q.fill(); q.stroke(); q.beginPath(); q.arc(0, 39, 7.4, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = F6.rg(q, -1, 37, 0, 5, [0, '#d8f8ff', 1, '#2455c4']); q.beginPath(); q.arc(0, 39, 3.8, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(0, -8); q.lineTo(7, 0); q.lineTo(0, 7); q.lineTo(-7, 0); q.closePath(); q.fillStyle = '#3a7af0'; q.fill(); q.lineWidth = 1.4; q.stroke(); q.fillStyle = '#d8f8ff'; q.beginPath(); q.moveTo(0, -5); q.lineTo(3, 0); q.lineTo(-3, -1); q.fill();
}, 2.6); }
function arBoulder() { return F6.bake('ar_bo', 110, 74, 55, 62, function (q) {      // 바위: 세 면으로 갈린 큰 돌, 이끼, 칼이 꽂혔던 금빛 틈
  var F = [[[-48, 6], [-42, -18], [-22, -36], [-8, -30], [-16, 8], [-34, 11]], [[-22, -36], [4, -45], [26, -36], [14, -26], [-8, -30]], [[-8, -30], [14, -26], [26, -36], [43, -16], [49, 5], [26, 11], [-16, 8]]], C = [['#6a6a8a', '#3a3854'], ['#eceaf4', '#a8a8c4'], ['#9a9ab8', '#4a4868']]; q.strokeStyle = '#1e1a30'; q.lineWidth = 2.2; q.lineJoin = 'round'; F.forEach(function (P, k) { q.beginPath(); P.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); q.fillStyle = F6.lg(q, 0, -40, 0, 11, [0, C[k][0], 1, C[k][1]]); q.fill(); q.stroke(); }); q.lineWidth = 1.5; [[-34, -12, -27, -2, -31, 8], [22, -18, 30, -8, 27, 6], [2, -20, 7, -9, 1, 3]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(b[2], b[3]); q.lineTo(b[4], b[5]); q.stroke(); }); for (var i = 0; i < 20; i++) { q.fillStyle = i % 3 ? '#4a8a4e' : '#9ad06a'; q.beginPath(); q.ellipse(-44 + 90 * hs(i, 2), 4 + 7 * hs(i, 3) - 2, 5 + 4 * hs(i, 5), 2.8, 0, 0, PI * 2); q.fill(); } q.fillStyle = '#fff6c0'; q.beginPath(); q.moveTo(-9, -37); q.lineTo(3, -40); q.lineTo(12, -36); q.lineTo(1, -33); q.closePath(); q.fill(); q.strokeStyle = '#ffb82a'; q.stroke(); q.beginPath(); q.moveTo(1, -33); q.lineTo(-3, -20); q.lineTo(4, -10); q.stroke();
}, 2.6); }
function arTable() { return F6.bake('ar_tb', 300, 300, 150, 150, function (q) {      // 원탁: 짙은 참나무 결, 금테 셋, 가운데의 푸른 별꽃, 열두 자리와 방패
  var i, a; q.fillStyle = F6.rg(q, 0, 0, 120, 149, [0, '#00000090', 1, '#00000000']); q.beginPath(); q.arc(0, 0, 149, 0, PI * 2); q.fill(); q.fillStyle = F6.rg(q, -20, -20, 10, 138, [0, '#b8783c', 0.6, '#8a5228', 1, '#4a2812']); q.beginPath(); q.arc(0, 0, 136, 0, PI * 2); q.fill(); for (i = 0; i < 24; i++) { a = i * PI / 12; q.save(); q.rotate(a); q.fillStyle = i % 2 ? '#ffffff10' : '#00000024'; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 134, 0, PI / 12); q.fill(); q.strokeStyle = '#3a1e0c80'; q.lineWidth = 1; for (var j = 0; j < 3; j++) { q.beginPath(); q.moveTo(50, 2 + j * 4); q.lineTo(132, 5 + j * 10); q.stroke(); } q.restore(); } [[136, 7], [98, 3.4], [46, 4.4]].forEach(function (c) { q.strokeStyle = '#4a2a08'; q.lineWidth = c[1] + 2.4; q.beginPath(); q.arc(0, 0, c[0], 0, PI * 2); q.stroke(); q.strokeStyle = '#ffc83a'; q.lineWidth = c[1]; q.stroke(); q.strokeStyle = '#fff6c8'; q.lineWidth = c[1] * 0.3; q.stroke(); }); q.fillStyle = F6.rg(q, 0, 0, 0, 44, [0, '#5ab0ff', 0.6, '#2455c4', 1, '#122464']); q.beginPath(); q.arc(0, 0, 43.5, 0, PI * 2); q.fill(); for (i = 0; i < 12; i++) { q.save(); q.rotate(i * PI / 6); q.fillStyle = i % 3 ? '#ffc83a' : '#fff6c8'; q.beginPath(); q.moveTo(0, -5); q.lineTo(i % 3 ? 27 : 40, 0); q.lineTo(0, 5); q.fill(); q.restore(); }
  for (i = 0; i < 12; i++) { q.save(); q.rotate(i * PI / 6 + PI / 12); q.translate(117, 0); q.rotate(PI / 2); q.strokeStyle = '#2a1408'; q.lineWidth = 2; q.fillStyle = ['#c8342e', '#2e6ac8', '#2e9a5a', '#e8a42a', '#7a4ac0', '#e8e4d8'][i % 6]; q.beginPath(); q.moveTo(-11, -12); q.lineTo(11, -12); q.quadraticCurveTo(12, 6, 0, 14); q.quadraticCurveTo(-12, 6, -11, -12); q.fill(); q.stroke(); q.strokeStyle = '#ffe9a0'; q.lineWidth = 1.6; q.beginPath(); if (i % 2) { q.moveTo(0, -11); q.lineTo(0, 12); q.moveTo(-10, -3); q.lineTo(10, -3); } else { q.moveTo(-10, -9); q.lineTo(5, 8); q.moveTo(10, -9); q.lineTo(-5, 8); } q.stroke(); q.restore(); }
}, 2); }
X.kind('f6_arland', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 구름 사이의 금빛 햇살, 칼이 가른 빛의 골짜기
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.25) * (1 - G.io((t - last - 0.8) / 1.2)), al = 1 - G.io((t - last - 2.3) / (p.dur - last - 2.3)), i, k, tm = V.calmN ? 0 : t, ca = cos(p.a), sa = sin(p.a), L = p.len * 16 + 26, a2; if (!p.o) p.o = [x, y + 6]; x = p.o[0]; y = p.o[1];
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.66; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, [0, '#3a2a6a', 0.4, '#5a3e74', 1, '#241a44']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 9; i++) { k = (i - 4) / 4; a2 = 0.16 + 0.1 * sin(tm * 2.2 + i * 1.9); var tx = x + k * 130, sx = x + k * 46, hw = 9 + 10 * hs(i, 3); g.globalAlpha = on * a2; g.fillStyle = F6.lg(g, 0, v.y0, 0, y + 50, [0, '#fff0b0', 0.6, '#ffc84a90', 1, '#ffb82a00']); g.beginPath(); g.moveTo(sx - hw * 0.4, v.y0 - 8); g.lineTo(sx + hw * 0.4, v.y0 - 8); g.lineTo(tx + hw, y + 50); g.lineTo(tx - hw, y + 50); g.fill(); } g.restore(); if (!V.lite) for (i = 0; i < 24; i++) { k = (tm * 0.35 + hs(i, 4)) % 1; G.glow(g, v.x0 + v.w * hs(i, 5), v.y1 - v.h * k, 2.6 + 2 * hs(i, 6), '#ffe08a', on * sin(PI * k)); } }
  for (i = 0; i < p.at.length; i++) { k = t - p.at[i]; if (k < 0) continue; a2 = al; var z = G.out(k / 0.14), w = (i ? 19 : 8) * (p.big ? 1.15 : 1), hot = 1 - u01((k - 0.4) / 2.2); g.save(); g.translate(x, y); g.rotate(p.a); if (!i) g.rotate(-0.1); for (var c = 0; c < 4; c++) { g.globalAlpha = a2 * (c === 3 ? hot * (0.7 + 0.3 * sin(tm * 9)) : 1) * (c ? 1 : 0.55); g.fillStyle = ['#1a1020', '#4a3a5a', '#ffb02a', '#fffbe0'][c]; if (c === 2) g.globalAlpha = a2 * (0.3 + 0.7 * hot); g.beginPath(); var W1 = w * [1.5, 1, 0.55, 0.26][c], n = 14, j; for (j = 0; j <= n; j++) g.lineTo(12 + (L - 2) * z * j / n, -W1 * sin(PI * Math.pow(j / n, 0.7)) * (0.8 + 0.4 * hs(j, i + 2))); for (j = n; j >= 0; j--) g.lineTo(12 + (L - 2) * z * j / n, W1 * sin(PI * Math.pow(j / n, 0.7)) * (0.8 + 0.4 * hs(j, i + 7))); g.fill(); } g.restore(); if (i) G.glow(g, x + ca * L * 0.55, y + sa * L * 0.55, L * 0.62, '#ffb83a', al * hot * 0.55, 0.7); }
} });
X.kind('ar_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 열두 자리 원탁과 자리마다 선 빛의 칼
  var G = K.G; if (!G) return; var t = f * p.dur, e = G.back(u01(t / 0.3)), al = 1 - G.io((t - p.last - 2) / (p.dur - p.last - 2)), i, k, hot = 1 - u01((t - p.last - 0.2) / 0.5), tm = V.calmN ? 0 : t, T = arTable(), Sw = arSword(), R = 104; if (!p.o) p.o = [x, y + 7]; x = p.o[0]; y = p.o[1]; g.save(); g.translate(x, y); g.scale(1, 0.66); g.rotate((1 - u01(t / 0.3)) * -0.9); F6.put(g, T, 0, 0, 0, 0.92 * e, null, al); k = Math.max(0, 1 - Math.abs(t - p.last) / 0.3); if (k > 0) F6.put(g, T, 0, 0, 0, 0.92 * e, null, al * k * 0.8, true); g.restore();
  for (i = 0; i < 12; i++) { var a = (i * 5 % 12) * PI / 6 + PI / 12, px = x + cos(a) * R, py = y + sin(a) * R * 0.66; k = u01((t - 0.12 - i * 0.02) / 0.16); if (k <= 0 || hot <= 0) continue; G.glow(g, px, py, 22, '#ffd85a', k * hot * 0.8, 0.6); F6.put(g, Sw, px, py - 20 - 50 * (1 - k) + 1.6 * sin(tm * 4 + i), PI, 0.27, null, k * hot * (0.92)); if (t > p.last - 0.42 && t < p.last + 0.1) { var z = u01((t - p.last + 0.42 - i * 0.012) / 0.24); G.streak(g, px, py - 18, px + (x - px) * z, py - 18 + (y - 70 - py + 18) * z, 3.4, '#ffe08a', 0.85 * (1 - u01((t - p.last) / 0.1))); } }
} });
X.kind('ar_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바위에서 뽑혀 오르는 칼 → 휘두르고 난 칼을 높이 치켜든다
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), Sw = arSword(), s = (p.big ? 0.98 : 0.84), d = cos(p.a) < 0 ? -1 : 1, e, k, i, bx = x - d * 3, by = y + 10; if (!p.back) { k = u01(t / 0.1); F6.put(g, arBoulder(), bx, by + 14 * (1 - k), 0, s * (0.7 + 0.3 * G.back(k)), null, k); e = V.calmN ? 1 : G.io((t - 0.08) / (p.dur - 0.14)); var hy = by - 46 * s - 62 * s * e; G.glow(g, bx, by - 34 * s, 50, '#ffe08a', 0.5 + 0.5 * e); g.save(); g.beginPath(); g.rect(v.x0 - 20, v.y0 - 90, v.w + 40, by - 35 * s - v.y0 + 90); g.clip(); g.globalAlpha *= k; F6.put(g, Sw, bx, hy - 10 + 20 * (1 - e), PI, s * 0.86); g.restore(); F6.put(g, Sw, bx, hy - 10 + 20 * (1 - e), PI, s * 0.86, null, 0); if (e > 0.1) { G.pillar(g, bx, by - 30 * s, 17 * e, by - v.y0 + 20, '#ffc83a', 0.5 * e); for (i = 0; i < 10; i++) { var a = i * PI / 5 + 0.3; G.streak(g, bx + cos(a) * 16, by - 38 * s + sin(a) * 11, bx + cos(a) * (28 + 56 * e), by - 38 * s + sin(a) * (20 + 40 * e), 2.6, '#fff0b0', e * 0.8); } } G.sparks(g, bx, by - 36 * s, u01(t / p.dur), 5, '#ffe9a0', { n: 14, r: 70, up: 1.2, len: 9 }); return; }
  e = G.io(t / (p.dur * 0.72)); var a0 = p.a + d * 1.5, a1 = (d > 0 ? -PI / 2 - 0.35 : -PI / 2 + 0.35), da = a1 - a0; while (da > PI) da -= PI * 2; while (da < -PI) da += PI * 2; a = a0 + da * e; k = u01((t - p.dur + 0.1) / 0.1); a += (p.a - a) * 0 + (function () { var z = p.a - a; while (z > PI) z -= PI * 2; while (z < -PI) z += PI * 2; return z; })() * k * k; var hx = x + cos(a) * 20, hy2 = y - 8 + sin(a) * 20, s2 = s * (0.8 + 0.22 * e); G.glow(g, hx + cos(a) * 90 * s2, hy2 + sin(a) * 90 * s2, 84 * s2, '#ffc83a', 0.6 * e); var va = u01((t - p.dur * 0.34) / 0.07); F6.put(g, Sw, hx, hy2, a + PI / 2, s2, null, va); F6.put(g, Sw, hx, hy2, a + PI / 2, s2, null, 0.5 * e * va, true); if (e > 0.5 && va > 0.9) for (i = 0; i < 12; i++) { k = (t * 2.6 + hs(i, 4)) % 1; var b = i * 2.4, tx = hx + cos(a) * 100 * s2, ty = hy2 + sin(a) * 100 * s2; G.streak(g, tx + cos(b) * 86 * (1 - k), ty + sin(b) * 86 * (1 - k), tx + cos(b) * 66 * (1 - k), ty + sin(b) * 66 * (1 - k), 2.2, '#fff0b0', sin(PI * k)); }
} });
X.kind('ar_slash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 첫 칼: 크게 휘두른 금빛 초승달. 둘째 칼: 앞으로 내리친 빛의 큰 칼
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), L = p.len * 16 + 22, ca = cos(p.a), sa = sin(p.a), d = ca < 0 ? -1 : 1, big = p.big ? 1.12 : 1, i, k, e, Sw = arSword(); if (!p.fin) { k = t / 0.42; if (k >= 1) return; e = G.out(k * 1.6); G.glow(g, x + ca * L * 0.5, y + sa * L * 0.5, L * 0.8, '#ffc83a', (1 - k) * 0.5); g.save(); g.globalAlpha *= 1 - u01((k - 0.28) / 0.22); for (i = 0; i < 2; i++) G.slash(g, x + ca * 8, y - 8 + sa * 8, p.a, (L * 0.94 - i * 14) * big, k * (i ? 1 : 0.92), i ? '#7ae0ff' : '#ffc83a', { arc: 3.5, w: i ? 0.12 : 0.36, dir: d, sq: 0.84 }); g.restore(); var a = p.a + d * (-1.6 + 3.2 * e); if (k < 0.55) F6.put(g, Sw, x + cos(a) * 18, y - 8 + sin(a) * 18, a + PI / 2, 0.56 * big, null, 1 - u01((k - 0.32) / 0.2)); for (i = 0; i < 9; i++) { a = p.a - d * 1.5 + d * 3 * i / 8; G.sparks(g, x + cos(a) * L * 0.8, y - 8 + sin(a) * L * 0.68, u01(k * 1.2 - i * 0.03), i, '#ffe9a0', { n: 3, r: 30, up: 0.7, len: 10 }); } return; }
  k = t / p.dur; e = G.out(t / 0.1); var fa = 1 - u01((t - 0.34) / 0.42), ex = x + ca * L, ey = y + sa * L; g.save(); g.translate(x, y + 2); g.rotate(p.a); g.globalCompositeOperation = 'lighter'; var far = 320; for (i = 0; i < 3; i++) { g.globalAlpha = fa * [0.5, 0.75, 1][i]; var w = [44, 25, 10][i] * big * (0.35 + 0.65 * fa); g.fillStyle = F6.lg(g, 0, 0, far, 0, [0, ['#ffb02a00', '#ffd85a00', '#ffffff00'][i], 0.07, ['#ff9a1a', '#ffd85a', '#ffffff'][i], 0.42, ['#ffb02a', '#ffe48a', '#ffffff'][i], 1, '#ffb02a00']); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.3, -w, L * e, -w * 0.72); g.lineTo(far * e, 0); g.lineTo(L * e, w * 0.72); g.quadraticCurveTo(L * 0.3, w, 0, 0); g.fill(); } g.restore(); F6.put(g, Sw, x + ca * 14, y - 2 + sa * 14, p.a + PI / 2, 0.68 * big * (1 + 0.06 * u01(t / 0.3)), null, fa); if (t < 0.12) G.glow(g, x + ca * L * 0.6, y + sa * L * 0.6, 130, '#fffbe0', (1 - t / 0.12) * 0.7);
  for (i = 0; i < 8; i++) { var q = (i + 1) / 8, k2 = u01((t - 0.02 * i) / 0.75); if (k2 <= 0 || k2 >= 1) continue; var bx = x + ca * L * q, by = y + 4 + sa * L * q, sd = i % 2 ? 1 : -1; G.debris(g, bx, by, k2, i + 3, '#8a86a8', { n: 4, r: 52, h: 50, s: 4.6, dark: '#2a2440' }); G.dust(g, bx - sa * sd * 42 * G.out(k2), by + ca * sd * 36 * G.out(k2), k2, i, 0.7 * (1 - k2 * k2), false, ['#8a7a9a', '#e0cfd8', '#fff8e8']); } k2 = u01(t / 0.7); if (k2 < 1) { G.ring(g, ex, ey, 14 + 92 * big * G.out(k2), '#ffe08a', (1 - k2) * (1 - k2), { w: 8 * (1 - k2) + 1, sq: 0.66 }); G.sparks(g, ex, ey - 4, k2, 9, '#fff0b0', { n: 22, r: 96, up: 0.8, len: 13, w: 1.9 }); for (i = 0; i < 6; i++) { a = p.a + (i - 2.5) * 0.34; G.streak(g, ex, ey, ex + cos(a) * 110 * G.out(k2), ey + sin(a) * 100 * G.out(k2), 3.4 * (1 - k2), '#ffd85a', 1 - k2); } }
} });
X.kind('ar_set', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 칼이 하늘에서 돌며 내려와 다시 꽂힌다
  var G = K.G, w = V.vu[p.uid]; if (!G || !w || w.gone || !w.u || w.u.dead) return; var t = f * p.dur, big = w.u.pet === 'ar_sword2', k = V.calmN ? 1 : u01(t / 0.26), i; y += 6; if (k < 1) { F6.put(g, arSword(), x, y - 20 - 120 * (1 - k * k), PI + (1 - k) * 7, 0.34, null, 1); G.streak(g, x, y - 190 * (1 - k * k) - 40, x, y - 120 * (1 - k * k) - 20, 6, '#ffe08a', 0.8 * k); return; } t = (t - 0.26) / (p.dur - 0.26); if (t < 0) t = f; if (t >= 1) return; G.glow(g, x, y - 14, 54, '#ffe08a', (1 - t) * 0.9); G.ring(g, x, y, 8 + (big ? 50 : 36) * G.out(t), '#ffe08a', (1 - t) * (1 - t), { w: 5 * (1 - t) + 1 }); G.pillar(g, x, y, 11 * (1 - t), big ? 150 : 100, '#ffc83a', (1 - t) * 0.7); G.debris(g, x, y, t, 5, '#8a86a8', { n: 9, r: 34, h: 30, s: 3.4, dark: '#2a2440' }); for (i = 0; i < 6; i++) { var a = i * PI / 3 + 0.4; G.streak(g, x + cos(a) * 8, y - 14 + sin(a) * 8, x + cos(a) * 46 * G.out(t), y - 14 + sin(a) * 40 * G.out(t), 2.6 * (1 - t), '#fff0b0', 1 - t); }
} });
both('arthur', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('arthur', big, { motion: big ? '원탁 위에서 칼을 두 번 베기' : '바위에서 칼을 뽑아 두 번 베기',
    cast: function (c) { open(c).castPose('#ffdf63').pose('rise', B[0], 3).sfx('holy').sfx('runeTick'); c.o = [c.ux, c.uy]; c.lnd = c.fx('f6_arland', { x: c.ux, y: c.uy, a: c.ang, len: S.len, at: B.slice(), last: last, big: big, dur: last + 4.2 }); if (big) c.table = c.fx('ar_ring', { x: c.ux, y: c.uy, last: last, dur: last + 3.4 }); c.sword = c.fx('ar_draw', { x: c.ux, y: c.uy, big: big, a: c.ang, dur: B[0] + 0.05 }); if (K.G) K.G.buzz(c, [10, 30, 20, 30, 40]); },
    beat: function (c, i) { var L = i === B.length - 1; if (K.G) K.G.buzz(c, L ? [80, 30, 140] : 40); if (c.sword) c.sword.t = c.sword.dur; c.fx('ar_slash', { x: c.o[0], y: c.o[1], a: c.ang, len: S.len, big: big, fin: i, dur: i ? 0.95 : 0.44 }); if (!i) c.sword = c.fx('ar_draw', { x: c.o[0], y: c.o[1], big: big, a: c.ang, back: 1, dur: last - B[0] + 0.05 });
      c.boom(L ? 'slam' : 'slash').shake(L ? (big ? 0.55 : 0.48) : 0.26); if (L) { c.boom('holy').stop(0.1).flash('#fff6c8', 0.1).wash('#ffc83a', 0.07, 0.6); c.at(0.16, function (c2) { c2.shake(0.3); }); } c.hits(function (x, y) { c.burst(x, y - 0.4, [AR.y, AR.w], 5, { spd: 80, up: 36, life: 0.4, size: 2 }); }, 6); },
    cancel: function (c) { if (c.sword) c.sword.t = c.sword.dur; if (c.table) c.table.t = c.table.dur; if (c.lnd) c.lnd.dur = c.lnd.t; } });
});
// ── 동키 (넷째 바퀴에서 다시 그림): 노을 진 시골길이 펼쳐지고, 쉬지 않는 수다가 말풍선으로 화면을 가득 메운다 (와플, 양파, 달, 물음표…). 흙먼지를 구름처럼 일으키며 달려간 끝에서 집채만 한 뒷발굽 두 짝이 튀어나와 걷어찬다. 차인 자리에는 편자 모양 구덩이가 남는다. 각성은 말풍선이 더 커지고 두 번 걷어찬다 ──
var DN = { g: '#a8a8b0', w: '#ffffff', sh: '#c8ccd8', k: '#2a2a34', y: '#ffe07a' };
function dnBub(k) { return F6.bake('dn_bu' + k, 84, 76, 42, 38, function (q) {      // 말풍선 여섯 가지: 속마다 다른 그림
  var i, a; q.lineJoin = 'round'; q.strokeStyle = DN.k; q.lineWidth = 3; q.fillStyle = F6.lg(q, 0, -30, 0, 26, [0, '#ffffff', 0.6, '#fffaf0', 1, '#d8d4e8']); q.beginPath(); q.moveTo(-4, 23); q.lineTo(-20, 35); q.lineTo(-15, 20); q.bezierCurveTo(-46, 14, -44, -28, -6, -31); q.bezierCurveTo(44, -34, 50, 18, 10, 23); q.closePath(); q.fill(); q.stroke(); q.lineWidth = 2; q.translate(0, -4); if (k === 0) { for (i = -1; i <= 1; i++) { q.fillStyle = DN.k; q.beginPath(); q.arc(i * 14, 0, 4.6, 0, PI * 2); q.fill(); } }
  else if (k === 1) { q.fillStyle = '#e0983a'; q.beginPath(); q.arc(0, 0, 16, 0, PI * 2); q.fill(); q.stroke(); q.save(); q.clip(); q.strokeStyle = '#9a5a1a'; for (i = -2; i <= 2; i++) { q.beginPath(); q.moveTo(i * 7 - 16, -16); q.lineTo(i * 7 + 16, 16); q.moveTo(i * 7 + 16, -16); q.lineTo(i * 7 - 16, 16); q.stroke(); } q.restore(); q.fillStyle = '#ffe98a'; q.fillRect(-5, -6, 9, 8); q.lineWidth = 1.4; q.strokeRect(-5, -6, 9, 8); }
  else if (k === 2) { q.fillStyle = F6.lg(q, -14, 0, 14, 0, [0, '#fff0e0', 0.5, '#e8b8d0', 1, '#a85a8a']); q.beginPath(); q.moveTo(0, -18); q.bezierCurveTo(5, -10, 18, -6, 15, 5); q.bezierCurveTo(12, 16, -12, 16, -15, 5); q.bezierCurveTo(-18, -6, -5, -10, 0, -18); q.fill(); q.stroke(); q.lineWidth = 1.3; [-7, 0, 7].forEach(function (x) { q.beginPath(); q.moveTo(0, -14); q.quadraticCurveTo(x * 1.7, 0, x * 0.5, 13); q.stroke(); }); }
  else if (k === 3) { q.fillStyle = '#ffcf43'; q.beginPath(); q.arc(0, 0, 16, 0.6, PI * 2 - 1.2); q.bezierCurveTo(-3, -12, -3, 8, 13, 9); q.closePath(); q.fill(); q.stroke(); [[11, -4], [14, 5]].forEach(function (s) { q.fillStyle = '#ff9a2a'; q.beginPath(); for (i = 0; i < 10; i++) { a = i * PI / 5 - PI / 2; q.lineTo(s[0] + cos(a) * (i % 2 ? 1.6 : 4), s[1] + sin(a) * (i % 2 ? 1.6 : 4)); } q.fill(); }); }
  else if (k === 4) { q.strokeStyle = DN.k; q.lineWidth = 10; q.lineCap = 'round'; function qm() { q.beginPath(); q.moveTo(-8, -8); q.bezierCurveTo(-8, -21, 11, -19, 9, -7); q.bezierCurveTo(8, -1, 0, -1, 0, 5); q.stroke(); q.beginPath(); q.moveTo(0, 14); q.lineTo(0, 14.2); q.stroke(); } qm(); q.strokeStyle = '#ff6a3a'; q.lineWidth = 6; qm(); }
  else { q.strokeStyle = DN.k; q.lineWidth = 2.4; for (i = 0; i < 3; i++) { q.fillStyle = ['#ff6a5a', '#5ac87a', '#4aa8ff'][i]; var x = -14 + i * 13, y = 4 - (i % 2) * 8; q.beginPath(); q.ellipse(x, y + 7, 5, 4, -0.4, 0, PI * 2); q.fill(); q.stroke(); q.beginPath(); q.moveTo(x + 4.4, y + 6); q.lineTo(x + 4.4, y - 11); q.lineTo(x + 10, y - 7); q.stroke(); } }
}, 2.6); }
function dnLeg() { return F6.bake('dn_leg', 168, 64, 118, 32, function (q) {      // 뒷다리 (오른쪽으로 찬다, 원점이 발굽): 잿빛 털, 밝은 발목, 편자 박힌 발굽
  q.lineJoin = 'round'; q.strokeStyle = '#1e1e28'; q.lineWidth = 2.6; q.fillStyle = F6.lg(q, 0, -24, 0, 22, [0, '#d8d8e4', 0.35, '#a8a8b8', 0.8, '#6a6a80', 1, '#45455a']); q.beginPath(); q.moveTo(-116, -25); q.bezierCurveTo(-80, -26, -66, -10, -44, -12); q.lineTo(-8, -13); q.lineTo(-8, 12); q.lineTo(-40, 11); q.bezierCurveTo(-62, 12, -76, 27, -116, 26); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffffff50'; q.beginPath(); q.ellipse(-62, -9, 34, 3.4, 0.22, 0, PI * 2); q.fill(); q.lineWidth = 1.6; for (var i = 0; i < 9; i++) { var x = -104 + i * 9; q.beginPath(); q.moveTo(x, 4 + 6 * hs(i, 2)); q.lineTo(x + 8, 5 + 6 * hs(i, 2)); q.stroke(); } q.lineWidth = 2.4; q.fillStyle = '#eceaf2'; q.beginPath(); q.moveTo(-26, -15); for (i = 0; i < 5; i++) { q.lineTo(-31 + (i % 2) * 8, -15 + 30 * (i + 0.5) / 5); } q.lineTo(-26, 15); q.lineTo(-5, 15); q.lineTo(-5, -15); q.closePath(); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, 0, -20, 0, 20, [0, '#7a6a62', 0.4, '#4a3c3a', 1, '#1e1618']); q.beginPath(); q.moveTo(-7, -15); q.lineTo(17, -22); q.quadraticCurveTo(25, 0, 17, 22); q.lineTo(-7, 15); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = '#1e1e28'; q.lineWidth = 11; q.beginPath(); q.ellipse(20, 0, 9, 17, 0, -2.5, 2.5); q.stroke(); q.strokeStyle = '#d8e0ee'; q.lineWidth = 6.6; q.stroke(); q.strokeStyle = '#ffffff'; q.lineWidth = 2; q.beginPath(); q.ellipse(19, -1, 9, 17, 0, -2.3, 0.2); q.stroke(); q.fillStyle = '#3a3a4a'; [-1.9, -1, 0, 1, 1.9].forEach(function (a) { q.beginPath(); q.arc(20 + cos(a) * 9, sin(a) * 17, 1.4, 0, PI * 2); q.fill(); });
}, 2.6); }
function dnPow() { return F6.bake('dn_pow', 240, 210, 120, 105, function (q) { [['#1e1e28', 1.05], ['#ff5a2a', 1], ['#ffb82a', 0.8], ['#fff4b0', 0.58], ['#ffffff', 0.34]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); for (var i = 0; i < 30; i++) { var a = i / 30 * PI * 2, r = (i % 2 ? 60 : 92 + 24 * hs(i, 3)) * c[1]; q.lineTo(cos(a) * r, sin(a) * r * 0.86); } q.closePath(); q.fill(); }); }, 2); }
function dnPit() { return F6.bake('dn_pit', 130, 96, 65, 48, function (q) { q.scale(1, 0.7); q.fillStyle = F6.rg(q, 0, 0, 10, 64, [0, '#2a180cd0', 0.6, '#3a22126a', 1, '#3a221200']); q.beginPath(); q.arc(0, 0, 64, 0, PI * 2); q.fill(); [['#c89a62', 27, 0], ['#6a4426', 24, 2], ['#1e1008', 17, 4]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.lineCap = 'round'; q.beginPath(); q.ellipse(0, c[2], 31, 30, 0, -2.45, 2.45); q.stroke(); }); q.fillStyle = '#8a6238'; for (var i = 0; i < 6; i++) { var a = -2.1 + i * 0.84; q.beginPath(); q.arc(cos(a) * 31, 4 + sin(a) * 30, 3, 0, PI * 2); q.fill(); } }, 2.2); }
X.kind('f6_dnroad', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 노을 진 시골길: 굽은 언덕, 달려갈 길, 남은 발굽 자국과 편자 구덩이
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), on = G.io(t / 0.3) * (1 - G.io((t - p.hit - 0.8) / 1)), al = 1 - G.io((t - p.hit - 2.2) / (p.dur - p.hit - 2.2)), i, k, ca = cos(p.a), sa = sin(p.a), tm = V.calmN ? 0 : t, L = p.len || 104, hz = v.top + 62; y += 7;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.74; g.fillStyle = F6.lg(g, 0, v.y0, 0, hz + 40, [0, '#5a4a9a', 0.45, '#f0808a', 0.8, '#ffc46a', 1, '#ffe49a']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); var sx = (v.x0 + v.x1) / 2 + 52 * (ca < 0 ? -1 : 1); g.fillStyle = '#fff2b0'; g.beginPath(); g.arc(sx, hz - 8, 25, 0, PI * 2); g.fill(); ['#a8788a', '#8a9a5a', '#6a8a4a', '#54783e'].forEach(function (c, n) { g.fillStyle = c; g.beginPath(); g.moveTo(v.x0 - 8, v.y1 + 8); for (k = 0; k <= 16; k++) g.lineTo(v.x0 - 8 + (v.w + 16) * k / 16, hz + 6 + n * 17 + 9 * sin(k * 0.62 + n * 2.3) + 4 * sin(k * 1.4 + n)); g.lineTo(v.x1 + 8, v.y1 + 8); g.fill(); }); g.restore(); G.glow(g, sx, hz - 8, 78, '#ffd88a', on * 0.6); }
  g.save(); g.translate(x, y); g.rotate(p.a); g.globalAlpha *= al * G.io(t / 0.2); for (k = 0; k < 3; k++) { g.fillStyle = ['#5a3a20', '#a87a48', '#c89a62'][k]; g.globalAlpha = al * [0.55, 0.9, 0.7][k] * G.io(t / 0.2); g.beginPath(); var w = [25, 20, 9][k]; for (i = 0; i <= 14; i++) g.lineTo(-26 + (L + 66) * i / 14, -w * sin(PI * Math.min(1, 0.18 + Math.min(i, 14 - i) * 0.24) * 0.5) * (0.9 + 0.2 * hs(i, k))); for (i = 14; i >= 0; i--) g.lineTo(-26 + (L + 66) * i / 14, w * sin(PI * Math.min(1, 0.18 + Math.min(i, 14 - i) * 0.24) * 0.5) * (0.9 + 0.2 * hs(i, k + 5))); g.fill(); } g.globalAlpha = al; if (t > p.hit - 0.05) for (i = 0; i * 12 < L; i++) for (k = -1; k <= 1; k += 2) { g.strokeStyle = '#3a2010'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(i * 12 + k * 2, k * 7, 3.6, 3.2, 0, -2.3, 2.3); g.stroke(); } g.restore();
  for (i = 0; i < p.kicks.length; i++) { k = t - p.kicks[i]; if (k < 0) continue; for (var s = -1; s <= 1; s += 2) { g.save(); g.translate(x + ca * (L + 14 + i * 12) - sa * s * 20, y + sa * (L + 14 + i * 12) + ca * s * 20); F6.put(g, dnPit(), 0, 0, 0, (p.big ? 0.62 : 0.54) * G.back(u01(k / 0.14)), null, al); g.restore(); } }
} });
X.kind('dn_chatter', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 쉬지 않는 수다: 처음에는 화면을 메우고, 찬 뒤로는 머리 위에서 몇 개만 오래 떠든다
  var q = follow(V, p), G = K.G, v, t = f * p.dur, i, k, tm = V.calmN ? 0.8 : t; if (!G || !q) return; v = F6.view(V); var n = V.lite ? 7 : p.big ? 17 : 13, all = 1 - G.io((t - p.hit - 0.05) / 0.25); if (all > 0) for (i = 0; i < n; i++) { var t0 = 0.02 + i * (p.hit - 0.12) / n; k = V.calmN ? 1 : u01((t - t0) / 0.13); if (k <= 0) continue; var a = i * 2.4 + 0.6, r = 34 + 21 * Math.sqrt(i) * 1.45, bx = Math.max(v.x0 + 20, Math.min(v.x1 - 20, q[0] + cos(a) * r)), by = Math.max(v.top + 14, Math.min(v.y1 - 24, q[1] - 30 + sin(a) * r * 0.92)), s = (0.52 + 0.34 * hs(i, 3)) * (p.big ? 1.1 : 1); bx = q[0] + (bx - q[0]) * G.out(k); by = q[1] - 14 + (by - q[1] + 14) * G.out(k); if (all < 1) { bx += (bx - q[0]) * (1 - all) * 0.7; by += (by - q[1]) * (1 - all) * 0.7; } F6.put(g, dnBub((i * 5 + (p.big ? 4 : 1)) % 6), bx, by + 1.6 * sin(tm * 9 + i * 2), 0.09 * sin(tm * 11 + i), (i % 3 === 1 ? -1 : 1) * s * G.back(k), s * G.back(k), all); }
  if (t > p.hit + 0.2) for (i = 0; i < 3; i++) { k = (tm * 0.42 + i / 3) % 1; var e = sin(PI * Math.min(1, k * 1.1)), sd = i % 2 ? 1 : -1, nn = Math.floor(tm * 0.42 + i / 3); F6.put(g, dnBub((nn * 2 + i * 3) % 6), q[0] + sd * (15 + 9 * hs(i, 3)) + 3 * sin(k * 6), q[1] - 20 - 24 * k, 0.1 * sin(tm * 8 + i), sd * 0.4 * G.back(Math.min(1, k * 6)), 0.4 * G.back(Math.min(1, k * 6)), e * fade(f, 0.88)); }
} });
X.kind('dn_run', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 달려온 흙먼지 구름과 튀어나오는 두 뒷발굽
  var G = K.G; if (!G) return; var t = f * p.dur, ca = cos(p.a), sa = sin(p.a), L = p.len, i, j, k, e, d = ca < -0.01 ? -1 : 1, n = Math.max(4, Math.round(L / 13)), s = p.big ? 0.8 : 0.72, Lg = dnLeg(); for (i = 0; i < n; i++) { k = u01((t - i * 0.006) / (0.75 + 0.3 * hs(i, 2))); if (k >= 1) continue; var q = (i + 0.5) / n, sd = i % 2 ? 1 : -1; G.dust(g, x + ca * L * q - sa * sd * (8 + 22 * G.out(k)) - ca * 14 * k, y + 5 + sa * L * q + ca * sd * (8 + 18 * G.out(k)) - 16 * G.out(k) * hs(i, 4), k, i + 3, 0.85 * (1 - k * k), i % 3 === 0, ['#a87a4a', '#e0b880', '#fff0d0']); } k = 1 - u01(t / 0.3); if (k > 0) for (i = -2; i <= 2; i++) G.streak(g, x - sa * i * 8 + ca * 10, y - 3 + ca * i * 8 + sa * 10, x + ca * L - sa * i * 6, y - 3 + sa * L + ca * i * 6, i ? 3 : 7, i % 2 ? '#ffffff' : DN.y, k * 0.8);
  for (j = 0; j < p.kicks.length; j++) { k = t - p.kicks[j]; if (k < 0) continue; var re = 15 + j * 12, ex = x + ca * (L + re), ey = y - 5 + sa * (L + re), out1 = G.back(u01(k / 0.09)), bk = G.io((k - 0.3) / 0.22), fa = 1 - u01((k - 0.36) / 0.2), last = j === p.kicks.length - 1, S2 = s * (last ? 1.08 : 0.9); e = k / 0.5; if (e < 1) { F6.put(g, dnPow(), ex + ca * 12, ey + sa * 12, j * 0.7 + 0.2, S2 * (0.55 + 0.6 * G.out(e * 2)), null, 1 - u01((e - 0.55) / 0.45)); } if (k < 0.1) G.glow(g, ex, ey, 110, '#ffffff', (1 - k / 0.1) * 0.7); if (fa > 0) for (i = -1; i <= 1; i += 2) { g.save(); g.translate(ex - ca * (66 * (1 - out1) + 50 * bk) - sa * i * 19 * S2, ey - sa * (66 * (1 - out1) + 50 * bk) + ca * i * 19 * S2); g.rotate(p.a + i * 0.09); g.scale(S2, S2 * d); F6.put(g, Lg, 0, 0, 0, 1, 1, fa); g.restore(); } e = k / 0.75; if (e < 1) { G.ring(g, ex, ey + 8, 14 + 96 * S2 * G.out(e), '#fff0c0', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.68 }); G.debris(g, ex, ey + 8, e, j * 3 + 9, '#a87a48', { n: 12, r: 90 * S2, h: 56, s: 4.4, dark: '#4a2c16' }); G.sparks(g, ex, ey, u01(e * 1.3), 7 + j, DN.y, { n: 16, r: 92 * S2, up: 0.8, len: 12, w: 1.9 }); for (i = 0; i < 5; i++) { var a = p.a + (i - 2) * 0.36; G.flare(g, ex + cos(a) * 100 * G.out(e), ey + sin(a) * 88 * G.out(e) - 20 * sin(PI * e), 11 * (1 - e) + 2, i % 2 ? '#ffffff' : DN.y, 1 - e, e * 6 + i); } for (i = 0; i < 6; i++) { a = i * 1.05; G.dust(g, ex + cos(a) * (50 + 50 * G.out(e)), ey + 12 + sin(a) * (40 + 30 * G.out(e)), e, i + j * 8, 0.75 * (1 - e * e), false, ['#a87a4a', '#e0b880', '#fff0d0']); } } }
} });
both('donkey', function (big, S, B) {
  var dur = B[0] + (big ? 6 : 5);
  K.reg('donkey', big, { motion: big ? '아직 멀었냐며 달려가 두 번 뒷발차기' : '떠들며 달려가 뒷발로 걷어차기',
    cast: function (c) { open(c).castPose(DN.g).pose('shake', B[0], 2).sfx('shout'); c.o = c.e && c.e.from || [c.ux, c.uy]; c.tk = c.fx('dn_chatter', { tid: c.u.id, lx: c.ux, ly: c.uy, hit: B[0], big: big, dur: dur }); c.rd = c.fx('f6_dnroad', { x: c.ux, y: c.uy, a: c.ang, hit: B[0], kicks: [], big: big, dur: B[0] + 4 }); if (K.G) K.G.buzz(c, [12, 40, 12, 40, 12]); },
    beat: function (c) { var o = c.o || [c.ux, c.uy], G = K.G, T = c.tiles || [], t0 = T[0] || [o[0] + c.dx, o[1] + c.dy], dx = t0[0] - o[0], dy = t0[1] - o[1], n = 0, i; for (i = 0; i < T.length; i++) n = Math.max(n, (T[i][0] - o[0]) * dx + (T[i][1] - o[1]) * dy); var ln = 16 * Math.max(1, Math.min(n, (c.u.x - o[0]) * dx + (c.u.y - o[1]) * dy)) + 8, ks = big ? [0, 0.24] : [0];
      if (c.rd) { c.rd.len = ln; c.rd.a = Math.atan2(dy, dx); c.rd.kicks = ks.map(function (k) { return B[0] + k; }); } c.fx('dn_run', { x: o[0], y: o[1], a: Math.atan2(dy, dx), len: ln, big: big, kicks: ks, dur: 1.3 }); c.boom('kick').boom('quakeHit').shake(big ? 0.44 : 0.46).stop(0.07).flash('#ffffff', 0.06).wash('#ffc46a', 0.06, 0.5); if (big) c.at(ks[1], function (c2) { c2.sfx('kick').sfx('slam').shake(0.55); if (G) G.buzz(c2, [70, 20, 110]); }); if (G) G.buzz(c, [60, 30, 90]);
      c.hits(function (x, y) { c.burst(x, y - 0.4, [DN.g, DN.w], 6, { spd: 80, up: 40, life: 0.4, size: 2 }); }, 6); },
    cancel: function (c) { if (c.tk) c.tk.dur = c.tk.t; if (c.rd) c.rd.dur = c.rd.t; } });
});
// ── 슈렉 (둘째 마당에서 다시 그림 · 붓은 K.G): 발밑이 세 겹 진흙 늪으로 번지고 거품이 터진다. 구를 때마다 진흙이 튀고, 포효는 겹겹의 물결로 퍼진다 ──
var SR = { g: '#6a8a2a', g2: '#8ac83a', gl: '#c8e88a', m: '#4a3a1a', md: '#2a2010', bub: '#c8e88a' };
X.kind('sr_swamp', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = G.out(t / 0.4), a = Math.min(1, t * 8) * fade(f, 0.9), R = p.r * e, i, tm = G.t(V, time); y += 6;
  g.save(); g.globalAlpha *= a;
  [[SR.md, 1.08, 0.75], [SR.m, 1, 0.8], [SR.g, 0.78, 0.7], ['#7a9a3a', 0.5, 0.5]].forEach(function (C, k) { g.fillStyle = C[0]; g.globalAlpha = a * C[2]; g.beginPath(); for (i = 0; i <= 24; i++) { var an = i / 24 * PI * 2, r = R * C[1] * (1 + 0.09 * sin(an * 5 + 2 + k) + 0.04 * sin(an * 9 + tm)); g.lineTo(x + cos(an) * r, y + sin(an) * r * 0.8); } g.fill(); });      // 늪: 어두운 테 · 진흙 · 이끼빛 · 밝은 속
  g.globalAlpha = a; for (i = 0; i < (p.lean ? 4 : 9); i++) { var z = (tm * 0.45 + hs(i, 3)) % 1, an2 = hs(i, 5) * PI * 2, r2 = R * 0.8 * hs(i, 7), bx = x + cos(an2) * r2, by = y + sin(an2) * r2 * 0.8; if (z < 0.8) { var s = 1 + z * 3.4; g.fillStyle = '#3a4a14'; g.beginPath(); el(g, bx, by, s + 0.8, s * 0.8 + 0.8); g.fill(); g.fillStyle = SR.g2; g.beginPath(); el(g, bx, by - 0.4, s, s * 0.8); g.fill(); g.fillStyle = SR.gl; g.beginPath(); el(g, bx - s * 0.3, by - s * 0.4, s * 0.34, s * 0.24); g.fill(); } else G.ring(g, bx, by, 3 + 6 * (z - 0.8) / 0.2, SR.gl, (1 - (z - 0.8) / 0.2) * 0.8, { w: 0.9, core: false }); }      // 부풀다 터지는 거품
  g.restore();
} });
X.kind('sr_roll', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 구르는 한 바퀴: 튀는 진흙과 초록 호
  var G = K.G; if (!G) return; y -= 2; G.slash(g, x, y, p.an, p.r, f, SR.g2, { arc: 5.6, w: 0.28, dir: p.dir, sq: 0.7, stay: 0.4 }); G.slash(g, x, y, p.an, p.r * 0.84, u01(f * 1.1 - 0.05), SR.gl, { arc: 5.6, w: 0.12, dir: p.dir, sq: 0.7, stay: 0.4 });
  if (!V.lite) { G.debris(g, x, y + 8, f, p.sd, SR.m, { n: 8, r: p.r * 1.1, h: 18, s: 2.6, dark: SR.md }); G.dust(g, x + cos(p.an) * p.r * 0.6, y + 10 + sin(p.an) * p.r * 0.4, f, p.sd + 3, 0.5 * (1 - f * f), false, [SR.md, '#6a5a30', '#a89a60']); }
} });
X.kind('sr_roar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i; y -= 8;
  for (i = 0; i < 3; i++) { var z = u01(f * 1.3 - i * 0.15); if (z <= 0 || z >= 1) continue; G.ring(g, x, y, 12 + z * (p.big ? 120 : 70), i % 2 ? SR.g2 : '#f0f8c8', (1 - z) * 0.9, { w: (p.big ? 7 : 4.4) - i, sq: 0.66 }); }
  if (p.big) { var m, mq = u01(f * 1.2); for (m = 0; m < (V.lite ? 5 : 10); m++) { var ma = m / 10 * PI * 2 + 0.3, md = 24 + 70 * G.out(mq), mx = x + cos(ma) * md, my = y + 14 + sin(ma) * md * 0.66; G.pillar(g, mx, my, 5 * (1 - mq), (16 + 14 * hs(m, 3)) * sin(PI * mq), SR.m, (1 - mq) * 0.9); G.dust(g, mx, my, mq, m + 21, 0.45 * (1 - mq * mq), false, [SR.md, '#6a5a30', '#a89a60']); } }      // 끝의 포효: 진흙이 둥글게 솟으며 밀려 나간다
  if (f < 0.5) { G.lines(g, x, y, 14, 30 + 50 * f, 14, 3, '#f0f8c8', (1 - f / 0.5) * 0.6, 0.7); G.glow(g, x, y, 26, SR.g2, (1 - f / 0.5) * 0.6); if (f < 0.2) G.glow(g, x, y, 40, '#ffffff', (1 - f / 0.2) * 0.4); }
  if (p.big && !V.lite) G.debris(g, x, y + 14, f, 9, SR.m, { n: 14, r: 86, h: 34, s: 3.4, dark: SR.md });
} });
both('shrek', function (big, S, B) {
  var last = B[B.length - 1], span = last + 0.3 + (big ? 8 : 6);
  K.reg('shrek', big, { motion: big ? '굴러다니고 두 번 포효하기' : '굴러다니며 들이받고 으르렁',
    cast: function (c) { open(c).dim(last + 0.5).castPose(SR.g2).pose('sink', 0.2, 3).sfx('shout'); c.fx('sr_swamp', { x: c.ux, y: c.uy, r: 54, lean: c.lite, dur: span }); if (K.G) K.G.buzz(c, 18); },
    beat: function (c, i, L) { var roar = big ? i >= 3 : L, G = K.G;
      if (roar) { c.fx('sr_roar', { x: c.ux, y: c.uy, big: L, dur: L ? 1 : 0.7 }); c.sfx('shout').boom(L ? 'quakeHit' : 'slam').shake(L ? 0.42 : 0.34).stop(L ? 0.07 : 0.03).pose('shake', 0.3, 2); if (L) c.flash('#f0f8c8', 0.06).wash(SR.g, 0.06, 0.5); if (G) G.buzz(c, L ? [80, 40, 130] : [50, 30, 70]); }
      else { c.fx('sr_roll', { x: c.ux, y: c.uy, r: 30 + (i % 2) * 6, an: i * 2.1, dir: i % 2 ? -1 : 1, sd: i + 3, dur: 0.45 }); c.pose('spin', 0.25, 3); c.sfx('quakeHit').sfx('water').shake(0.2).stop(0.02); if (G) G.buzz(c, 28); }
      c.hits(function (x, y) { c.burst(x, y, [SR.g2, SR.m], roar ? 4 : 2, { spd: 60, up: 40, life: 0.4, size: 2 }); }, 8); } });
});

// ── 장화 신은 고양이 (넷째 바퀴에서 다시 그림): 불이 꺼진 무대에 커다란 눈망울 한 쌍이 글썽인다. 깜빡, 하는 순간 모자가 하늘로 던져지고 은빛 세검이 길을 한 줄로 꿰뚫는다. 땅에는 곧은 칼길이 금빛으로 남고 장미 꽃잎이 흩날리며, 모자는 빙글 돌아 제자리에 내려온다. 각성은 아홉 목숨의 주황 고양이 넋이 차례로 달려 나간다 ──
var PS = { o: '#e8902a', y: '#ffd23a', k: '#1a1a1a', w: '#ffffff', st: '#e0e8f4' };
function psEye() { return F6.bake('ps_eye', 52, 56, 26, 28, function (q) {      // 눈 하나: 초록 홍채의 결, 크게 열린 눈동자, 겹친 빛 셋, 아래에 고인 눈물
  function E(x, y, rx, ry) { q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, PI * 2); } q.fillStyle = '#1c0e06'; E(0, 0, 24, 26); q.fill(); q.fillStyle = F6.rg(q, 0, 3, 6, 24, [0, '#e8ff8a', 0.5, '#7ad04a', 0.85, '#2a7a2a', 1, '#0e3a14']); E(0, 0.6, 21.6, 23.4); q.fill(); q.save(); E(0, 0.6, 21.6, 23.4); q.clip(); for (var i = 0; i < 40; i++) { var an = i / 40 * PI * 2; q.strokeStyle = i % 2 ? '#1a5a2060' : '#eaffb060'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(cos(an) * 15, 1 + sin(an) * 16); q.lineTo(cos(an + 0.05) * 22, 1 + sin(an + 0.05) * 24); q.stroke(); }
  q.fillStyle = F6.rg(q, 0, 4, 3, 18, [0, '#1c2a3a', 0.6, '#05060a', 1, '#000000']); E(0, 1.4, 17, 19); q.fill(); q.fillStyle = F6.lg(q, 0, 8, 0, 24, [0, '#8ad8ff00', 0.5, '#8ad8ff80', 1, '#e8faff']); E(0, 15, 19, 10); q.fill(); q.fillStyle = '#ffffff'; E(-7, -7, 6.4, 7.4); q.fill(); E(7.4, 7, 3.2, 3.6); q.fill(); E(4, -12, 2, 2.2); q.fill(); q.fillStyle = '#ffe9b0a0'; E(0, 11, 8, 3); q.fill(); q.restore();
  q.strokeStyle = '#1c0e06'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(-23, -10); q.quadraticCurveTo(0, -37, 23, -10); q.stroke();
}, 3); }
function psHat() { return F6.bake('ps_hat', 86, 54, 43, 34, function (q) {      // 넓은 챙의 모자: 가죽의 결, 금 고리쇠의 띠, 노란 깃
  q.strokeStyle = '#1a0c04'; q.lineWidth = 2; q.fillStyle = F6.lg(q, 20, -30, 42, 0, [0, '#fff6c0', 0.5, '#ffd23a', 1, '#c87a10']); q.beginPath(); q.moveTo(8, -12); q.bezierCurveTo(14, -34, 36, -36, 41, -22); q.bezierCurveTo(34, -24, 30, -18, 24, -12); q.closePath(); q.fill(); q.stroke(); q.lineWidth = 0.9; q.beginPath(); q.moveTo(11, -12); q.quadraticCurveTo(22, -28, 38, -25); for (var i = 0; i < 5; i++) { q.moveTo(15 + i * 4, -18 - i * 1.6); q.lineTo(18 + i * 4.4, -13 - i * 2.4); } q.stroke(); q.lineWidth = 2;
  q.fillStyle = F6.lg(q, 0, -2, 0, 14, [0, '#8a4a1c', 0.5, '#5a2c0e', 1, '#2c1406']); q.beginPath(); q.moveTo(-41, -2); q.bezierCurveTo(-30, 10, -14, 15, 0, 15); q.bezierCurveTo(16, 15, 32, 9, 41, -4); q.bezierCurveTo(30, -3, 20, -4, 0, -4); q.bezierCurveTo(-20, -4, -32, -2, -41, -2); q.fill(); q.stroke(); q.fillStyle = F6.lg(q, -18, -24, 18, 0, [0, '#a86028', 0.45, '#743a14', 1, '#3a1a08']); q.beginPath(); q.moveTo(-19, 1); q.bezierCurveTo(-19, -18, -15, -27, -6, -26); q.quadraticCurveTo(0, -22, 6, -26); q.bezierCurveTo(15, -27, 19, -16, 19, 1); q.quadraticCurveTo(0, 7, -19, 1); q.fill(); q.stroke(); q.fillStyle = '#1c0e06'; q.beginPath(); q.moveTo(-19.4, -5); q.quadraticCurveTo(0, 1, 19.4, -5); q.lineTo(19, 1.4); q.quadraticCurveTo(0, 7.4, -19, 1.4); q.fill(); q.strokeStyle = '#ffd23a'; q.lineWidth = 1.8; q.strokeRect(-4, -3.4, 8, 6.6); q.strokeStyle = '#d89a5a'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(-15, -8); q.quadraticCurveTo(-15, -20, -8, -23); q.moveTo(-36, 1); q.quadraticCurveTo(-18, 10, 0, 11); q.stroke();
}, 3); }
function psRapier() { return F6.bake('ps_rap', 190, 40, 176, 20, function (q) {      // 세검 (원점이 칼끝): 곧은 날, 금빛 둥근 손막이, 감은 손잡이
  q.strokeStyle = '#14100c'; q.lineWidth = 1.5; q.fillStyle = F6.lg(q, 0, -3, 0, 3, [0, '#ffffff', 0.48, '#dfe8f4', 0.5, '#8a98ac', 1, '#55627a']); q.beginPath(); q.moveTo(2, 0); q.lineTo(-20, -1.7); q.lineTo(-140, -3.1); q.lineTo(-140, 3.1); q.lineTo(-20, 1.7); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = '#5a1a14'; q.fillRect(-166, -2.6, 22, 5.2); q.strokeRect(-166, -2.6, 22, 5.2); q.strokeStyle = '#e8b848'; q.lineWidth = 1; for (var i = 0; i < 6; i++) { q.beginPath(); q.moveTo(-164 + i * 3.6, -2.6); q.lineTo(-162 + i * 3.6, 2.6); q.stroke(); } q.strokeStyle = '#14100c'; q.lineWidth = 1.5; q.fillStyle = F6.rg(q, -169, -1, 0, 5, [0, '#fff6c0', 0.5, '#e8b040', 1, '#7a4a0c']); q.beginPath(); q.arc(-169, 0, 4.4, 0, PI * 2); q.fill(); q.stroke();
  q.fillStyle = F6.lg(q, 0, -15, 0, 15, [0, '#fff6c0', 0.35, '#e8b040', 0.7, '#a86c18', 1, '#5a3408']); q.beginPath(); q.moveTo(-137, 0); q.bezierCurveTo(-137, -11, -143, -16, -149, -15); q.bezierCurveTo(-145, -8, -145, 8, -149, 15); q.bezierCurveTo(-143, 16, -137, 11, -137, 0); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-142, 11); q.quadraticCurveTo(-158, 17, -168, 4); q.strokeStyle = '#14100c'; q.lineWidth = 4; q.stroke(); q.strokeStyle = '#e8b848'; q.lineWidth = 2; q.stroke();
}, 2.6); }
function psGhost(k) { return F6.bake('ps_ghost' + k, 72, 44, 40, 24, function (q) {      // 달리는 고양이의 넋 (큰 머리와 귀, 꼬리, 칼. 발만 둘로 갈린다)
  function body() { q.beginPath(); q.moveTo(-15, -5); q.bezierCurveTo(-8, -9, 2, -8, 9, -7); q.lineTo(12, 2); if (k) { q.quadraticCurveTo(20, 6, 27, 9); q.lineTo(25, 12.4); q.quadraticCurveTo(14, 11, 5, 4.4); q.lineTo(-7, 4.4); q.quadraticCurveTo(-15, 11, -26, 12); q.lineTo(-27, 8.6); q.quadraticCurveTo(-18, 6, -15, -5); } else { q.quadraticCurveTo(13, 8, 10, 13); q.lineTo(5.6, 13); q.quadraticCurveTo(6, 8, 3, 4.6); q.lineTo(-5, 4.6); q.quadraticCurveTo(-3, 9, -5, 13); q.lineTo(-10, 13); q.quadraticCurveTo(-13, 6, -15, -5); } q.closePath(); }
  function head() { q.beginPath(); q.moveTo(9, -13); q.lineTo(6.6, -22); q.lineTo(13.4, -18.6); q.quadraticCurveTo(17, -19.6, 20.6, -18.6); q.lineTo(27, -22); q.lineTo(25.4, -12.6); q.bezierCurveTo(28, -6, 24, -1.6, 17.4, -1.6); q.bezierCurveTo(10.4, -1.6, 7, -6.6, 9, -13); q.closePath(); }
  q.lineCap = 'round'; [['#ff8a1a60', 9], ['#ffb03a', 4.6], ['#fff2b0', 1.6]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(-14, -4); q.bezierCurveTo(-26, -2, -24, k ? -14 : -20, -36, k ? -15 : -17); q.stroke(); });
  q.shadowColor = '#ff8a1a'; q.shadowBlur = 14; q.fillStyle = F6.lg(q, 0, -14, 0, 13, [0, '#fff2b0', 0.45, '#ffb03a', 1, '#ff7a1a']); body(); q.fill(); head(); q.fill(); q.shadowBlur = 0; q.strokeStyle = '#8a3a08'; q.lineWidth = 1; body(); q.stroke(); head(); q.fill(); q.stroke(); q.fillStyle = '#8a3a08'; [[-9, 0.3], [-3, 0], [3, -0.2]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], -7.6); q.quadraticCurveTo(b[0] + 2.4, -3, b[0] + b[1], -1); q.quadraticCurveTo(b[0] + 0.4, -4, b[0] - 1.6, -7.4); q.fill(); });
  q.fillStyle = '#5a2008'; q.beginPath(); q.ellipse(15, -9.6, 1.5, 2.4, 0, 0, PI * 2); q.ellipse(22, -9.6, 1.5, 2.4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(14.6, -10.4, 0.7, 0, PI * 2); q.arc(21.6, -10.4, 0.7, 0, PI * 2); q.fill(); q.fillStyle = '#d8404a'; q.beginPath(); q.ellipse(18.8, -6, 1.3, 0.9, 0, 0, PI * 2); q.fill(); q.strokeStyle = '#fff6d0'; q.lineWidth = 0.7; q.beginPath(); q.moveTo(24, -6.4); q.lineTo(31, -8); q.moveTo(24, -5); q.lineTo(31, -4.6); q.moveTo(12.6, -6.4); q.lineTo(5, -8); q.stroke();
  q.strokeStyle = '#ffffff'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(12, 0); q.lineTo(33, -2); q.stroke(); q.strokeStyle = '#e8b040'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(13, -2.4); q.lineTo(13.4, 2.4); q.stroke();
}, 3); }
function psRose(g, x, y, r, s, k, a) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(r); g.scale(1, 0.35 + 0.65 * Math.abs(k)); g.fillStyle = '#7a0a1a'; g.beginPath(); g.moveTo(-s * 1.2, 0.8); g.bezierCurveTo(-s * 0.6, -s * 1.1, s * 0.9, -s * 1.2, s * 1.2, -s * 0.2); g.quadraticCurveTo(s * 0.7, 0.2, s * 1.1, s * 0.5); g.bezierCurveTo(s * 0.4, s * 1.2, -s * 0.8, s * 0.9, -s * 1.2, 0.8); g.fill(); g.fillStyle = '#e83050'; g.beginPath(); g.moveTo(-s, 0); g.bezierCurveTo(-s * 0.5, -s, s * 0.8, -s * 1.05, s, -s * 0.3); g.quadraticCurveTo(s * 0.5, 0, s * 0.9, s * 0.3); g.bezierCurveTo(s * 0.3, s * 0.9, -s * 0.7, s * 0.7, -s, 0); g.fill(); g.strokeStyle = '#ffa0a8'; g.lineWidth = s * 0.22; g.beginPath(); g.moveTo(-s * 0.7, -0.1); g.quadraticCurveTo(0, -s * 0.5, s * 0.6, -s * 0.5); g.stroke(); g.restore(); }
X.kind('f6_psfloor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꺼진 무대와 둥근 조명, 땅의 칼길과 꽃잎
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.go, on = G.io(t / 0.16) * (1 - G.io((q - 0.7) / 1.1)), al = 1 - G.io((q - 2.6) / (p.dur - p.go - 2.6)), i, e, c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16 + 26, tm = G.t(V, time), z;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.72; g.fillStyle = '#1a0a04'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); if (q < 0.2) { G.glow(g, x, y + 8, 46, '#ffe0a0', on * 0.75, 0.5); G.ring(g, x, y + 8, 34, '#ffd88a', on * 0.5, { w: 1.4 }); } }
  if (q > 0) { e = u01(q / 0.07); g.save(); g.translate(x - c0 * 10, y + 8 - s0 * 10); g.rotate(p.a); g.globalAlpha *= al; var n, k; for (k = 0; k < 4; k++) { if (k > 1) g.globalCompositeOperation = 'lighter'; n = [7, 4, 2.4, 0.8][k]; g.fillStyle = ['#1a0e06', '#050302', '#ffb03a', '#fff6d0'][k]; g.globalAlpha = al * [0.6, 1, 0.55 + 0.35 * sin(tm * 4), 0.9][k] * (k > 1 ? 1 - 0.5 * u01(q / 3) : 1); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * e * 0.5, -n, L * e, 0); g.quadraticCurveTo(L * e * 0.5, n, 0, 0); g.fill(); } g.restore();
    (p.pts || []).forEach(function (P, m) { var px = x + P[0] * 16, py = y + P[1] * 16 + 7; for (k = 0; k < 3; k++) { g.save(); g.translate(px + (k - 1) * 3.6, py); g.rotate(-0.9 + 0.1 * k); g.scale(0.62, 0.8); g.globalAlpha *= al; g.fillStyle = '#0a0503'; g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(0, -2.2, 13, 0); g.quadraticCurveTo(0, 2.2, -13, 0); g.fill(); g.fillStyle = '#ffb03a'; g.globalAlpha *= 0.8; g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(0, -0.8, 10, 0); g.quadraticCurveTo(0, 0.8, -10, 0); g.fill(); g.restore(); } });      // 맞은 자리의 세 줄 발톱 자국
    for (i = 0; i < (V.lite ? 8 : 19); i++) { z = u01((q - 0.1 - hs(i, 2) * 0.5) / 1.5); var d = hs(i, 3) * L, lat = (hs(i, 4) - 0.5) * 70, px = x + c0 * d - s0 * lat, py = y + 8 + s0 * d + Math.abs(c0) * lat * 0.55; if (z >= 1) psRose(g, px, py, i * 1.7, 3.4, 0.5, al); } }
} });
X.kind('ps_eyes', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), u = V.calmN ? u01(t / 0.1) : G.back(t / 0.14), bl = t > p.dur - 0.1 ? 1 - u01((t - p.dur + 0.1) / 0.07) : 1, S = p.big ? 1.02 : 0.86, cy = Math.max(v.top + 30, y - 82), cx = Math.max(v.x0 + 62, Math.min(v.x1 - 62, x + p.s * 34)), tm = G.t(V, time), i, w = V.calmN ? 0 : sin(t * 26) * 0.5; if (u <= 0) return;
  G.glow(g, cx, cy + 4, 92 * S, '#ffb84a', 0.4 * bl); [-1, 1].forEach(function (s) { g.save(); g.translate(cx + s * 27 * S, cy + w); g.scale(1, 0.06 + 0.94 * bl); g.rotate(s * 0.05); F6.put(g, psEye(), 0, 0, 0, s * S * u, S * u, 1); g.restore(); });
  for (i = 0; i < 9; i++) { var an = i * 0.7 + tm * 0.8, r = 62 * S + 6 * sin(tm * 7 + i); G.flare(g, cx + cos(an) * r, cy + sin(an) * r * 0.56, 6 + 3.5 * sin(tm * 11 + i * 2), i % 2 ? PS.y : PS.w, bl * u * 0.95, an); }
} });
X.kind('ps_thrust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, c0 = cos(p.a), s0 = sin(p.a), L = p.len * 16 + 20, P = p.pts || [], i, q, e, z, a, v = F6.view(V), ex = x + c0 * L, ey = y - 5 + s0 * L, tm = V.calmN ? 0 : t;
  q = t / 0.5; if (q < 1) { e = G.out(q * 5); a = q < 0.3 ? 1 : 1 - (q - 0.3) / 0.7; g.save(); g.translate(x, y - 5); g.rotate(p.a); g.globalCompositeOperation = 'lighter'; [[13, '#ff7a1a', 0.35], [6.4, '#ffc04a', 0.85], [2, '#ffffff', 1]].forEach(function (r) { g.fillStyle = r[1]; g.globalAlpha = a * r[2]; g.beginPath(); g.moveTo(-26, 0); g.quadraticCurveTo(L * e * 0.6, -r[0] * a, L * e + 34, 0); g.quadraticCurveTo(L * e * 0.6, r[0] * a, -26, 0); g.fill(); }); for (i = 0; i < (V.lite ? 5 : 12); i++) { var ly = (hs(i, 3) - 0.5) * 54, lx = hs(i, 5) * L * 0.8; g.fillStyle = i % 2 ? '#ffe0a0' : '#ffffff'; g.globalAlpha = a * 0.7; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + 52 * e, ly - 0.9); g.lineTo(lx + 52 * e, ly + 0.9); g.fill(); } g.restore(); F6.put(g, psRapier(), ex + c0 * 12 * e, ey + s0 * 12 * e, p.a, 0.62, 0.62 * (c0 < 0 ? -1 : 1), a); }
  for (i = 0; i < P.length; i++) { q = (t - 0.03 - i * 0.035) / 0.42; if (q <= 0 || q >= 1) continue; var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 6; G.glow(g, px, py, 30, PS.o, (1 - q) * 0.9); for (z = -1; z <= 1; z++) { var an = -0.9 + z * 0.1, ox = z * 7; e = 27 * G.out(q * 3); G.streak(g, px + ox - cos(an) * e, py - sin(an) * e, px + ox + cos(an) * e, py + sin(an) * e, 2.6 * (1 - q) + 0.3, z ? PS.y : '#ffffff', 1 - q); } G.sparks(g, px, py, q, i + 11, PS.y, { n: 8, r: 34, up: 0.5, len: 9 }); }
  q = (t - 0.04) / 0.55; if (q > 0 && q < 1) { G.glow(g, ex, ey, 64, PS.y, (1 - q) * 0.9); G.flare(g, ex, ey, 46 * (1 - q * 0.5), '#ffffff', 1 - q, p.a); G.ring(g, ex, ey + 10, 10 + 66 * G.out(q), PS.y, (1 - q) * (1 - q), { w: 6 * (1 - q) + 1 }); g.save(); g.translate(ex, ey); g.rotate(p.a); g.scale(0.42, 1); G.ring(g, 0, 0, 8 + 52 * G.out(q), '#fff0c0', 1 - q, { w: 4, sq: 1 }); g.restore(); }
  if (p.big) { for (i = 0; i < 8; i++) { q = (t - 0.14 - i * 0.07) / 0.34; if (q <= 0 || q >= 1) continue; e = q * q * (3 - 2 * q); var lat = ((i * 5) % 8 - 3.5) * 8, d = -30 + e * (L + 84), gx = x + c0 * d - s0 * lat, gy = y - 3 + s0 * d + c0 * lat - Math.abs(sin(q * PI * 2)) * 7; a = sin(PI * Math.min(1, q * 1.15)); G.streak(g, gx - c0 * 52, gy - s0 * 52, gx, gy, 5, PS.o, a * 0.7); g.save(); g.translate(gx, gy); if (Math.abs(c0) > 0.5) g.scale(c0 < 0 ? -1 : 1, 1); else g.rotate(p.a); F6.put(g, psGhost(Math.floor(tm * 14 + i) % 2), 0, 0, 0, 0.92, 0.92, a); g.restore(); }      // 목숨마다 하나씩 달려 나가는 넋
    q = (t - p.fl) / 0.5; if (q > 0 && q < 1) { G.glow(g, ex, ey, 74, PS.o, (1 - q)); for (i = 0; i < 9; i++) { an = i / 9 * PI * 2 + 0.3; e = G.out(q * 2.5); G.streak(g, ex + cos(an) * 12 * e, ey + sin(an) * 9 * e, ex + cos(an) * 64 * e, ey + sin(an) * 48 * e, 3 * (1 - q) + 0.3, i % 2 ? PS.y : '#ffffff', 1 - q); } G.ring(g, ex, ey + 10, 12 + 84 * G.out(q), PS.y, (1 - q) * (1 - q), { w: 8 * (1 - q) + 1 }); } }
  for (i = 0; i < (V.lite ? 8 : 19); i++) { z = (t - 0.1 - hs(i, 2) * 0.5) / 1.5; if (z <= 0 || z >= 1) continue; d = hs(i, 3) * (L + 6); lat = (hs(i, 4) - 0.5) * 70; var gx2 = x + c0 * d - s0 * lat, gy2 = y + 8 + s0 * d + Math.abs(c0) * lat * 0.55, h = (44 + 44 * hs(i, 6)) * (1 - z); psRose(g, gx2 + sin(z * 9 + i) * 11 * (1 - z), gy2 - h * Math.min(1, z * 9), i * 1.7 + (1 - z) * 8, 3.8, V.calmN ? 0.7 : cos(z * 14 + i), Math.min(1, z * 8)); }      // 내려앉는 장미 꽃잎
  q = t / 1.25; if (q < 1 && p.w) { var wv = V.vu && V.vu[p.w], hx0 = x, hy0 = y - 16, hx1 = wv ? wv.x * 16 + 8 : ex, hy1 = (wv ? wv.y * 16 + 8 : ey) - 13; e = G.io(q); var hh = sin(PI * q) * Math.min(96, hy0 - v.top - 18); F6.put(g, psHat(), hx0 + (hx1 - hx0) * e, hy0 + (hy1 - hy0) * e - hh, V.calmN ? 0 : G.out(q) * PI * 6 * (c0 < 0 ? -1 : 1), 0.62 - 0.22 * q * q, null, q > 0.9 ? (1 - q) * 10 : 1); }      // 던진 모자가 돌아온다
} });
both('puss', function (big, S, B) {
  K.reg('puss', big, { motion: big ? '아홉 목숨의 넋과 함께 꿰뚫기' : '눈망울로 방심시키고 한 줄로 꿰뚫기',
    cast: function (c) { open(c).castPose(PS.o).pose('sink', B[0], 2).sfx('holy'); c.fx('ps_eyes', { x: c.ux, y: c.uy, big: big, s: cos(c.ang) < -0.01 ? -1 : 1, dur: B[0] + 0.02 }); c.o = c.e && c.e.from || [c.ux, c.uy]; c.flo = c.fx('f6_psfloor', { x: c.o[0], y: c.o[1], a: c.ang, len: big ? 6 : 5, go: B[0], dur: B[0] + 4.4 }); if (K.G) K.G.buzz(c, 14); },
    beat: function (c) { var G = K.G, P = [], o = c.o; c.hits(function (x, y) { P.push([x - o[0], y - o[1]]); }, 6); c.fx('ps_thrust', { x: o[0], y: o[1], a: c.ang, len: big ? 6 : 5, pts: P, big: big, w: c.u.id, fl: 0.8, dur: 2.2 }); if (c.flo) c.flo.pts = P;
      c.boom('slash').sfx('pike_thrust').shake(0.42).stop(0.09).flash(PS.w, 0.09); if (G) G.buzz(c, [70, 30, 110]); if (big) { [0.2, 0.34, 0.48, 0.62].forEach(function (d) { c.at(d, function (c2) { c2.sfx('swoosh').shake(0.08); if (G) G.buzz(c2, 14); }); }); c.at(0.8, function (c2) { c2.boom('slash').shake(0.4).flash('#ffe0a0', 0.07); if (G) G.buzz(c2, [60, 30, 100]); }); } } });
});
// ── 김유신 (넷째 바퀴에서 다시 그림): 새벽빛이 깔린 땅을 고리자루칼로 긋자 금맥이 달려가고, 소나무를 인 바위 봉우리가 줄지어 솟는다. 마지막에 큰 칼이 봉우리 허리를 한 줄로 베어 윗동이 미끄러져 내린다. 갈라진 골에는 금빛이 오래 흐른다 ──
//   시험이 보는 이름과 칸은 그대로다: ky_peaks (big n at fin) · ky_road (zid dur tiles)
function kyPeak(k, jade) { return F6.bake('ky_pk' + k + (jade ? 'j' : ''), 84, 122, 42, 112, function (q) {      // 봉우리 셋: 깎인 바위 면, 이끼와 소나무, 금맥. 원점은 밑동의 가운데
  var P = [[[-34, 4], [-30, -28], [-20, -46], [-17, -72], [-6, -84], [2, -104], [9, -82], [17, -66], [20, -40], [31, -24], [35, 4]], [[-36, 4], [-31, -22], [-24, -58], [-12, -72], [-6, -94], [6, -90], [12, -66], [24, -54], [27, -24], [36, 4]], [[-33, 4], [-26, -36], [-15, -54], [-9, -88], [3, -98], [12, -76], [14, -50], [27, -34], [34, 4]]][k], C = jade ? ['#0c1434', '#223c7a', '#4a78b8', '#9ad0ea', '#e4fbff'] : ['#1e1230', '#57344a', '#94603e', '#d89a5c', '#ffe6b0'], i, x, y, rd = [[2, -104], [-3, -62], [4, -30], [-2, 4]]; function path() { q.beginPath(); P.forEach(function (p, n) { q[n ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); }
  q.lineWidth = 2.4; q.strokeStyle = C[0]; path(); q.fillStyle = F6.lg(q, -30, 0, 32, 0, [0, C[3], 0.44, C[2], 0.5, C[1], 1, C[0]]); q.fill(); q.stroke(); q.save(); path(); q.clip(); for (i = 0; i < 26; i++) { x = -34 + 68 * hs(i, k + 2); y = -96 + 100 * hs(i, k + 4); q.fillStyle = x < 0 ? (i % 2 ? C[4] : C[2]) : (i % 2 ? C[0] : C[2]); q.globalAlpha = 0.42; q.beginPath(); q.moveTo(x, y); q.lineTo(x + 9 + 6 * hs(i, 6), y + 4); q.lineTo(x + 4, y + 17 + 8 * hs(i, 7)); q.lineTo(x - 4, y + 9); q.fill(); } q.globalAlpha = 1; q.strokeStyle = C[0]; q.lineWidth = 1.3; for (i = 0; i < 7; i++) { x = -26 + 9 * i; q.beginPath(); q.moveTo(x, -78 + 11 * Math.abs(i - 3)); q.lineTo(x + 3, -46 + 5 * i); q.lineTo(x - 2, -20); q.stroke(); }
  q.strokeStyle = jade ? '#1affd8' : '#ff9a18'; q.lineWidth = 3.6; q.globalAlpha = 0.6; for (i = 0; i < 2; i++) { q.beginPath(); q.moveTo(-8 + i * 15, -76 + i * 20); q.lineTo(-13 + i * 17, -48 + i * 12); q.lineTo(-4 + i * 9, -27 + i * 6); q.lineTo(-12 + i * 19, 4); q.stroke(); } q.globalAlpha = 1; q.strokeStyle = jade ? '#e8fffa' : '#fff2b0'; q.lineWidth = 1.2; for (i = 0; i < 2; i++) { q.beginPath(); q.moveTo(-8 + i * 15, -76 + i * 20); q.lineTo(-13 + i * 17, -48 + i * 12); q.lineTo(-4 + i * 9, -27 + i * 6); q.lineTo(-12 + i * 19, 4); q.stroke(); } q.restore();
  [[[-22, -50, 1], [15, -66, 0.8], [-28, -26, 0.9]], [[-20, -66, 0.9], [20, -54, 1], [-29, -22, 0.8]], [[-19, -52, 1], [12, -74, 0.8], [25, -34, 0.9]]][k].forEach(function (t) { q.save(); q.translate(t[0], t[1]); q.scale(t[2], t[2]); q.strokeStyle = '#3a2210'; q.lineWidth = 2.2; q.beginPath(); q.moveTo(0, 3); q.quadraticCurveTo(-3, -5, 1, -12); q.stroke(); [[-4, -8, 8], [4, -13, 7.4], [-1, -18, 6]].forEach(function (b) { q.fillStyle = '#0e2c1c'; q.beginPath(); q.ellipse(b[0], b[1] + 1, b[2] + 1, 4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#2e7a44'; q.beginPath(); q.ellipse(b[0], b[1], b[2], 3.2, 0, 0, PI * 2); q.fill(); q.fillStyle = '#7ac86a'; q.beginPath(); q.ellipse(b[0] - 1.6, b[1] - 1, b[2] * 0.6, 1.4, 0, 0, PI * 2); q.fill(); }); q.restore(); });
}, 2.8); }
function kyBlade(jade) { return F6.bake('ky_bl' + (jade ? 1 : 0), 190, 40, 30, 20, function (q) {      // 고리자루칼: 둥근 고리의 자루 끝, 곧은 외날, 금 상감
  q.strokeStyle = '#14101c'; q.lineWidth = 1.8; q.fillStyle = F6.lg(q, 0, -6, 0, 6, [0, '#5a6680', 0.3, '#a8b4c8', 0.55, '#eef4fc', 0.8, '#ffffff', 1, jade ? '#7af0e0' : '#ffe08a']); q.beginPath(); q.moveTo(4, -5.4); q.lineTo(140, -4.8); q.quadraticCurveTo(152, -1, 156, 5.4); q.lineTo(4, 5.4); q.closePath(); q.fill(); q.stroke(); q.fillStyle = jade ? '#1ad8c0' : '#e8a830'; for (var i = 0; i < 9; i++) { q.beginPath(); q.moveTo(14 + i * 13, -2.6); q.lineTo(20 + i * 13, -3.8); q.lineTo(24 + i * 13, -2.6); q.lineTo(20 + i * 13, -1.2); q.fill(); } q.fillStyle = F6.lg(q, 0, -9, 0, 9, [0, '#fff0b0', 0.5, '#d89a28', 1, '#5a3408']); q.fillRect(0, -9, 5, 18); q.strokeRect(0, -9, 5, 18); q.fillStyle = '#4a1c18'; q.fillRect(-15, -3.6, 15, 7.2); q.strokeRect(-15, -3.6, 15, 7.2); q.strokeStyle = '#14101c'; q.lineWidth = 6; q.beginPath(); q.arc(-21, 0, 6, 0, PI * 2); q.stroke(); q.strokeStyle = '#ffd25a'; q.lineWidth = 3; q.stroke();
}, 2.8); }
X.kind('f6_kyland', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 새벽빛과 금맥이 흐르는 골
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, off = p.stop ? 0 : 1, on = off * G.io(t / 0.3) * (1 - G.io((t - last - 0.7) / 1.2)), al = off * (1 - G.io((t - last - 2) / (p.dur - last - 2))), e = G.out(t / p.pre), c0 = cos(p.a), s0 = sin(p.a), L = (p.ln + 34) * e, C = p.big ? ['#06182e', '#1ad8c8', '#e8fffa'] : ['#2a1408', '#ff9a18', '#fff2b0'], i, k, n = 16, q = t - last; if (off <= 0) return; y += 8;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.55; g.fillStyle = p.big ? '#0a1a3a' : '#3a1c10'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y0 + 150, [0, p.big ? '#3a8ad0' : '#ff9a4a', 1, '#00000000']); g.globalAlpha *= on * 0.42; g.fillRect(v.x0, v.y0, v.w, 150); g.restore(); }
  function pt(i, w) { var z = i / n, o = (hs(i, 4) - 0.5) * 11 * (i && i < n ? 1 : 0); return [x + c0 * (p.ln + 34) * z - s0 * (o + w), y + s0 * (p.ln + 34) * z + c0 * (o + w) * 0.8]; } var m = Math.max(1, Math.floor(n * e)), open = q > 0 ? 1 + 0.9 * G.out(q / 0.2) : 1; for (k = 0; k < 4; k++) { g.save(); if (k > 1) g.globalCompositeOperation = 'lighter'; g.fillStyle = ['#00000080', C[0], C[1], C[2]][k]; g.globalAlpha *= al * [1, 1, 0.62 + 0.22 * sin(time * 4), 0.9][k]; g.beginPath(); for (i = 0; i <= m; i++) { var w = [11, 7.4, 4.6, 1.3][k] * open * sin(PI * Math.min(1, 0.12 + 0.88 * i / n)) * (0.7 + 0.5 * hs(i, 7)), P = pt(i, -w); g[i ? 'lineTo' : 'moveTo'](P[0], P[1]); } for (i = m; i >= 0; i--) { w = [11, 7.4, 4.6, 1.3][k] * open * sin(PI * Math.min(1, 0.12 + 0.88 * i / n)) * (0.7 + 0.5 * hs(i, 9)); P = pt(i, w); g.lineTo(P[0], P[1]); } g.fill(); g.restore(); }
  for (i = 2; i < n && i <= m; i += 2) { P = pt(i, 0); var a = p.a + (i % 4 ? 1 : -1) * (0.8 + 0.4 * hs(i, 3)), l = 20 + 22 * hs(i, 5); G.streak(g, P[0] + cos(a) * l, P[1] + sin(a) * l * 0.7, P[0], P[1], 1.5, C[1], al * 0.8); } G.glow(g, x + c0 * L, y + s0 * L, 26, C[1], on * (e < 1 ? 1 : 0)); if (!V.lite) for (i = 0; i < 16; i++) { k = ((V.calmN ? 0 : time) * 0.4 + hs(i, 2)) % 1; var d = (p.ln + 30) * hs(i, 3) * e; G.glow(g, x + c0 * d - s0 * (hs(i, 6) - 0.5) * 24, y + s0 * d - 44 * k, 3.4, i % 3 ? C[1] : C[2], al * sin(PI * k)); }
} });
X.kind('ky_peaks', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var big = p.big, calm = V.calmN, c0 = cos(p.a), s0 = sin(p.a), cut = p.fin == null ? -1 : p.t - p.fin, C1 = big ? '#1ad8c8' : '#ffb02a', i, q, d, bx, by, h, S, N = [], a, sd = c0 < -0.1 ? -1 : 1, v = F6.view(V);
  for (i = 0; i < p.n; i++) { d = p.ln * (i + 1) / (p.n + 0.7); N.push([i, x + c0 * d + (i % 2 ? 1 : -1) * 5 * Math.abs(s0), y + 9 + s0 * d + (i % 2 ? 1 : -1) * 4 * Math.abs(c0), d]); } N.sort(function (A, B) { return A[2] - B[2]; });
  N.forEach(function (n) { i = n[0]; bx = n[1]; by = n[2]; if (p.at[i] == null) { q = u01(p.t / p.pre); G.glow(g, bx, by, 18 * q, C1, 0.8 * q, 0.6); return; } q = p.t - p.at[i]; h = calm ? 1 : G.back(u01(q / 0.17)); S = (big ? 0.68 : 0.72) + 0.07 * i; var sl = cut < 0 ? 0 : Math.max(0, cut - 0.05 - 0.12 * n[3] / p.ln), ca = 1 - u01((sl - 0.5) / 0.4), Pk = kyPeak(i % 3, big), hh = 50 * S; if (ca <= 0) return; G.soft(g, bx, by + 2, 42 * S, '#0a0610', 0.6 * ca, 0.36); var jx = q < 0.2 && !calm ? sin(q * 90) * 1.6 : 0;
    function part(top, ox, oy, rot, al) { g.save(); g.translate(bx + jx + ox, by + oy); if (rot) { g.translate(0, -hh); g.rotate(rot); g.translate(0, hh); } g.beginPath(); if (top) { g.moveTo(-60, -hh - 11 * sd - 160); g.lineTo(60, -hh - 160); g.lineTo(60, -hh + 11 * sd * -1); g.lineTo(-60, -hh + 11 * sd); } else { g.moveTo(-60, -hh + 11 * sd); g.lineTo(60, -hh - 11 * sd); g.lineTo(60, 8); g.lineTo(-60, 8); } g.closePath(); g.clip(); F6.put(g, Pk, 0, (1 - h) * 112 * S, 0, S * (i % 2 ? -1 : 1), S, al); g.restore(); }
    if (sl <= 0) { g.save(); g.beginPath(); g.rect(bx - 70, by - 170, 140, 174); g.clip(); F6.put(g, Pk, bx + jx, by + (1 - h) * 112 * S, 0, S * (i % 2 ? -1 : 1), S, 1); g.restore(); } else { var z = u01(sl / 0.62); part(false, 0, 0, 0, ca); part(true, sd * (4 + 40 * z * z), 7 * z + 26 * z * z * z, sd * 0.42 * z * z, ca); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.globalAlpha *= 1 - z; g.lineWidth = 3.4 * (1 - z) + 0.4; g.beginPath(); g.moveTo(bx - 32 * S, by - hh + 6 * sd); g.lineTo(bx + 32 * S, by - hh - 6 * sd); g.stroke(); g.restore(); if (sl < 0.6) G.debris(g, bx, by - hh * 0.6, sl / 0.6, i + 3, big ? '#4a78b8' : '#94603e', { n: 9, r: 54, h: 26, s: 4, dark: '#1a1020' }); }
    if (q < 0.55) { d = q / 0.55; G.ring(g, bx, by, 14 + 48 * G.out(d), C1, (1 - d) * (1 - d), { w: 4.6 * (1 - d) + 1, sq: 0.5 }); G.debris(g, bx, by, d, i + 7, big ? '#4a78b8' : '#94603e', { n: 9, r: 52, h: 42, s: 3.6, dark: '#1a1020' }); if (q < 0.1) G.glow(g, bx, by - 20, 50, '#ffffff', (1 - q / 0.1) * 0.7); } if (q > 0.02 && q < 1.1 && cut < 0) { d = q / 1.1; G.dust(g, bx - 20, by + 2, d, i + 4, 0.75 * (1 - d * d), false); G.dust(g, bx + 20, by + 2, d, i + 9, 0.75 * (1 - d * d), false); } });
  if (cut < 0) { q = u01(p.t / p.pre); a = p.a - sd * (1.9 - 1.5 * G.out(q)); F6.put(g, kyBlade(big), x + c0 * 4, y - 3, a, 0.5, 0.5 * sd, 1); if (q < 1) G.slash(g, x, y - 3, p.a - sd * 0.7, 62, q, C1, { arc: 2.2, w: 0.2, dir: sd }); return; }
  // 마지막 한 칼: 허리를 한 줄로 가른다
  q = cut / 0.55; if (q < 1) { var e = calm ? 1 : G.out(q * 3), L = (p.ln + 54) * e; a = q < 0.35 ? 1 : 1 - (q - 0.35) / 0.65; var oy = Math.abs(c0) > 0.5 ? -26 : -4; g.save(); g.translate(x, y + oy); g.rotate(p.a); g.globalCompositeOperation = 'lighter'; [[17, C1, 0.4], [8, big ? '#8afff0' : '#ffd86a', 0.9], [2.6, '#ffffff', 1]].forEach(function (r) { g.fillStyle = r[1]; g.globalAlpha = a * r[2]; g.beginPath(); g.moveTo(-40, 0); g.quadraticCurveTo(L * 0.62, -r[0] * a, L + 30, 0); g.quadraticCurveTo(L * 0.62, r[0] * a * 0.6, -40, 0); g.fill(); }); g.restore(); F6.put(g, kyBlade(big), x + c0 * (L - 92), y + oy + s0 * (L - 92), p.a, 0.74, 0.74 * sd, a); G.flare(g, x + c0 * (L + 26), y + oy + s0 * (L + 26), 40 * a, '#ffffff', a, p.a); }
  q = (cut - 0.06) / 0.7; if (q > 0 && q < 1) { bx = x + c0 * p.ln; by = y + s0 * p.ln; G.glow(g, bx, by - 6, 80, C1, (1 - q) * 0.8); G.ring(g, bx, by + 7, 14 + 96 * G.out(q), big ? '#8afff0' : '#ffe08a', (1 - q) * (1 - q), { w: 8 * (1 - q) + 1 }); G.sparks(g, bx, by - 6, q, 5, '#fff2c0', { n: 18, r: 84, up: 0.7, len: 11, w: 1.8 }); }
} });
X.kind('ky_road', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 이어진 길: 옥빛이 흐르는 판석
  var z = V.skZone[p.zid], G = K.G; if (!z || !G) return; var a = Math.min(1, f * p.dur * 4) * fade(f, 0.93), i; for (i = 0; i < p.tiles.length; i++) { var t = p.tiles[i], x = t[0] * 16 + 8, y = t[1] * 16 + 10, k = ((V.calmN ? 0 : time) * 1.2 - i * 0.22) % 1; if (k < 0) k += 1; g.save(); g.translate(x, y); g.rotate(p.a); g.globalAlpha *= a; g.fillStyle = '#0c1a3a'; g.fillRect(-7.6, -6.6, 15.2, 13.2); g.fillStyle = F6.lg(g, 0, -6, 0, 6, [0, '#6aa8d8', 0.5, '#2e5a94', 1, '#1a3466']); g.fillRect(-7, -6, 14, 12); g.fillStyle = '#ffd25a'; g.fillRect(-7, -6, 14, 1); g.fillRect(-7, 5, 14, 1); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#8afff0'; g.lineWidth = 1.8; g.globalAlpha *= 0.35 + 0.65 * sin(PI * k) * (z.pulse < 0.4 ? 1 : 1); g.beginPath(); g.moveTo(-3, -3.4); g.lineTo(2, 0); g.lineTo(-3, 3.4); g.stroke(); g.restore(); }
} });
both('kimyusin', function (big, S, B) {
  var n = B.length - 1, last = B[n];
  K.reg('kimyusin', big, { motion: big ? '봉우리 셋을 솟게 하고 허리를 베기' : '땅을 그어 봉우리를 세우고 베기',
    cast: function (c) { var from = c.e && c.e.from || [c.ux, c.uy], tip = c.tiles[c.tiles.length - 1]; open(c).castPose('#c8a46a').sfx('slash').sfx('quakeHit'); if (!tip) return; var dx = tip[0] - from[0], dy = tip[1] - from[1], a = Math.atan2(dy, dx), ln = Math.hypot(dx, dy) * 16;
      c.kl = c.fx('f6_kyland', { x: from[0], y: from[1], a: a, ln: ln, big: big, pre: B[0], last: last, dur: last + 4 }); c.ky = c.fx('ky_peaks', { x: from[0], y: from[1], a: a, ln: ln, big: big, pre: B[0], n: n, at: [], dur: last + 1.2, battleOnly: true }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { if (K.G) K.G.buzz(c, L ? [80, 30, 130] : 40); if (c.ky) { if (L) { c.ky.fin = c.ky.t; c.ky.dur = c.ky.t + 1.1; } else c.ky.at[i] = c.ky.t; }
      if (L) c.boom('slam').boom('slash').shake(0.5).stop(0.1).flash('#fff2c0', 0.09).wash(big ? '#1ad8c8' : '#ffb02a', 0.06, 0.5).at(0.3, function (c2) { c2.boom('quakeHit').shake(0.34); }); else c.boom('quakeHit').shake(0.28).stop(0.02);
      c.hits(function (x, y) { c.burst(x, y, [big ? '#8ad0ea' : '#d89a5c', '#ffd25a', '#fff2c0'], L ? 5 : 3, { spd: 70, up: 52, grav: 210, life: 0.45, size: 2 }); }, 6); },
    cancel: function (c) { if (c.ky) c.ky.dur = 0; if (c.kl) c.kl.stop = true; },
    zone: function (c, e) { var T = e.tiles, a = T[0], b = T[T.length - 1]; if (a) c.fx('ky_road', { tiles: T, a: Math.atan2(b[1] - a[1], b[0] - a[0]), dur: e.dur, zid: e.zid, battleOnly: true }); } });
});

// ── 장보고 (넷째 바퀴에서 다시 그림): 깃발이 오르고 뱃고동이 울리면 들판이 푸른 바다로 잠긴다. 돛을 부풀린 큰 무역선이 물마루를 가르며 화면을 지나가고, 비단과 궤짝이 아군에게 날아가 금빛 방패가 된다. 물은 반짝이며 천천히 빠진다. 각성은 해가 떠오르는 바다로 세 나라의 배 셋이 나란히 달린다 ──
//   시험이 보는 이름과 칸은 그대로다: jb_horn (big) · jb_strait (n) · jb_wake (uid r)
function jbShip(k) { return F6.bake('jb_ship' + k, 170, 150, 84, 132, function (q) {      // 무역선 (오른쪽으로 간다): 널을 댄 배, 부푼 돛 둘, 깃발과 등, 실은 짐. 돛의 빛깔이 셋
  var S = [['#fff6e0', '#e0c894', '#a8864a'], ['#ff8a5a', '#d8402c', '#8a1c18'], ['#6ad0e8', '#2a86b8', '#123e6a']][k], i, j; q.strokeStyle = '#1c0f08'; q.lineWidth = 2.2; [[-28, -118], [22, -126]].forEach(function (m) { q.fillStyle = F6.lg(q, m[0] - 3, 0, m[0] + 3, 0, [0, '#c8905a', 0.5, '#8a5a30', 1, '#45280f']); q.fillRect(m[0] - 2.6, m[1], 5.2, -m[1] - 20); q.strokeRect(m[0] - 2.6, m[1], 5.2, -m[1] - 20); });
  [[-28, -108, 50, 62], [22, -116, 58, 72]].forEach(function (s, n) { var x = s[0], y = s[1], w = s[2], h = s[3]; q.beginPath(); q.moveTo(x - w * 0.42, y); q.quadraticCurveTo(x + w * 0.1, y - 5, x + w * 0.5, y + 3); q.bezierCurveTo(x + w * 0.86, y + h * 0.3, x + w * 0.84, y + h * 0.72, x + w * 0.44, y + h); q.quadraticCurveTo(x, y + h - 7, x - w * 0.5, y + h - 2); q.bezierCurveTo(x - w * 0.22, y + h * 0.66, x - w * 0.2, y + h * 0.3, x - w * 0.42, y); q.closePath(); q.fillStyle = F6.lg(q, x - w * 0.5, 0, x + w * 0.8, 0, [0, S[2], 0.3, S[1], 0.68, S[0], 0.86, '#ffffff', 1, S[1]]); q.fill(); q.stroke(); q.save(); q.clip(); q.strokeStyle = S[2]; q.lineWidth = 2; for (i = 1; i < 6; i++) { q.beginPath(); q.moveTo(x - w * 0.6, y + h * i / 6 - 3); q.quadraticCurveTo(x + w * 0.2, y + h * i / 6 - 7, x + w, y + h * i / 6 + 3); q.stroke(); } q.restore(); q.fillStyle = '#8a5a30'; q.save(); q.translate(x - w * 0.42, y); q.rotate(0.04); q.fillRect(-3, -4, w * 0.98, 4.4); q.strokeRect(-3, -4, w * 0.98, 4.4); q.restore(); });
  q.fillStyle = F6.lg(q, 0, -34, 0, 10, [0, '#d89a58', 0.3, '#a8682f', 0.7, '#6a3c18', 1, '#341a08']); q.beginPath(); q.moveTo(-72, -40); q.lineTo(-56, -38); q.lineTo(-52, -26); q.quadraticCurveTo(0, -18, 52, -28); q.quadraticCurveTo(66, -34, 76, -46); q.lineTo(80, -42); q.bezierCurveTo(72, -14, 58, 6, 40, 9); q.lineTo(-46, 9); q.bezierCurveTo(-64, 4, -72, -16, -72, -40); q.closePath(); q.fill(); q.stroke(); q.save(); q.clip(); q.strokeStyle = '#4a2810'; q.lineWidth = 1.5; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-76, -22 + i * 9); q.quadraticCurveTo(0, -13 + i * 8, 78, -28 + i * 9); q.stroke(); } for (i = 0; i < 9; i++) { q.fillStyle = '#2a1408'; q.beginPath(); q.arc(-44 + i * 11, -11, 2.6, 0, PI * 2); q.fill(); q.fillStyle = '#ffc24a'; q.beginPath(); q.arc(-44 + i * 11, -11, 1.5, 0, PI * 2); q.fill(); } q.restore(); q.strokeStyle = '#ffd25a'; q.lineWidth = 2.4; q.beginPath(); q.moveTo(-54, -27); q.quadraticCurveTo(0, -19, 52, -29); q.quadraticCurveTo(66, -35, 76, -46); q.stroke(); q.strokeStyle = '#1c0f08'; q.lineWidth = 1.5;
  [[-12, '#c8402c'], [0, '#e8b848'], [10, '#3a7ac8'], [44, '#a8682f']].forEach(function (c) { q.fillStyle = c[1]; q.fillRect(c[0], -33, 10, 9); q.strokeRect(c[0], -33, 10, 9); q.fillStyle = '#ffffff60'; q.fillRect(c[0] + 1, -32, 8, 2); }); q.fillStyle = '#e03a2c'; [[-28, -118], [22, -126]].forEach(function (m) { q.beginPath(); q.moveTo(m[0], m[1]); q.quadraticCurveTo(m[0] + 9, m[1] - 5, m[0] + 16, m[1] + 1); q.quadraticCurveTo(m[0] + 22, m[1] + 5, m[0] + 28, m[1] + 1); q.lineTo(m[0] + 25, m[1] + 9); q.quadraticCurveTo(m[0] + 12, m[1] + 12, m[0], m[1] + 9); q.fill(); q.stroke(); }); q.fillStyle = F6.rg(q, -64, -48, 0, 7, [0, '#ffffff', 0.4, '#ffd25a', 1, '#c8701a']); q.beginPath(); q.arc(-64, -48, 5.4, 0, PI * 2); q.fill(); q.stroke();
}, 2.6); }
function jbCrest() { return F6.bake('jb_crest', 90, 70, 20, 58, function (q) {      // 말려 넘어가는 물마루 (오른쪽으로 친다)
  q.beginPath(); q.moveTo(-18, 10); q.bezierCurveTo(0, 2, 6, -40, 34, -50); q.bezierCurveTo(56, -54, 66, -36, 56, -24); q.bezierCurveTo(50, -34, 38, -34, 34, -22); q.bezierCurveTo(30, -8, 40, 6, 58, 10); q.closePath(); q.fillStyle = F6.lg(q, 0, -50, 10, 10, [0, '#c8f8ff', 0.3, '#4ac0e0', 0.7, '#1a6ab0', 1, '#0e3a70']); q.fill(); q.strokeStyle = '#0a2a58'; q.lineWidth = 1.5; q.stroke(); q.strokeStyle = '#a8f0ff'; q.lineWidth = 1.8; for (var i = 0; i < 4; i++) { q.globalAlpha = 0.8 - i * 0.14; q.beginPath(); q.moveTo(-4 + i * 7, 8); q.bezierCurveTo(8 + i * 5, -4, 12 + i * 5, -32 + i * 5, 34 + i, -43 + i * 5); q.stroke(); } q.globalAlpha = 1; q.fillStyle = '#ffffff'; [[32, -51, 7], [42, -52, 7.6], [52, -48, 7], [59, -40, 6], [60, -31, 5], [56, -24, 4], [24, -45, 5], [62, -22, 2.4], [67, -33, 2.6], [55, -58, 2.8]].forEach(function (c) { q.beginPath(); q.arc(c[0], c[1], c[2], 0, PI * 2); q.fill(); }); q.fillStyle = '#b8ecf8'; [[36, -47, 4.4], [46, -47, 4.6], [54, -42, 4]].forEach(function (c) { q.beginPath(); q.arc(c[0], c[1], c[2], 0, PI * 2); q.fill(); });
}, 2.6); }
X.kind('jb_horn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 오르는 깃발과 뱃고동의 물결
  var G = K.G; if (!G) return; var t = f * p.dur, a = fade(f, 0.72), i, k, e, tm = V.calmN ? 0 : t; for (i = 0; i < 3; i++) { k = u01(t / 0.5 - i * 0.2); if (k > 0 && k < 1) G.ring(g, x, y - 2, 12 + 78 * k, i % 2 ? '#8ae8ff' : '#ffe08a', (1 - k) * 0.9, { w: 4 - i, sq: 0.66 }); }
  for (i = 0; i < (p.big ? 3 : 1); i++) { var px = x - p.dir * (26 + i * 15), h = (62 - i * 6) * G.back(u01(t / 0.24 - i * 0.16)), C = [['#1a9ac0', '#8ae8ff'], ['#d8402c', '#ffb08a'], ['#e8a830', '#fff0b0']][i]; if (h <= 0) continue; g.save(); g.globalAlpha *= a; g.fillStyle = '#1c0f08'; g.fillRect(px - 1.8, y + 8 - h, 3.6, h); g.fillStyle = '#d8a060'; g.fillRect(px - 0.9, y + 8 - h, 1.8, h); g.fillStyle = '#ffd25a'; g.beginPath(); g.arc(px, y + 7 - h, 2.8, 0, PI * 2); g.fill(); for (k = 0; k < 3; k++) { g.fillStyle = ['#12080a', C[0], C[1]][k]; g.beginPath(); for (e = 0; e <= 10; e++) g.lineTo(px + p.dir * e * 2.9, y + 11 - h + sin(tm * 11 - e * 0.7) * e * 0.3 + (k === 2 ? 5 : k ? 0 : -1)); for (e = 10; e >= 0; e--) g.lineTo(px + p.dir * (e * 2.9 - (e === 10 ? 4 : 0)), y + 11 - h + sin(tm * 11 - e * 0.7) * e * 0.3 + (k === 2 ? 8 : k ? 17 : 18)); g.fill(); } g.restore(); }
} });
X.kind('jb_strait', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 들판이 바다가 된다: 밀려드는 물가, 물결의 그물, 햇살길, 배 뒤의 흰 물살. 그리고 빠지며 남는 젖은 반짝임
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), d = p.dir, big = p.n === 3, W = v.w + 90, inn = G.io(t / 0.5), ebb = G.io((t - p.hold) / 1.5), i, j, tm = V.calmN ? 0 : time, fr = d > 0 ? v.x0 - 45 + W * inn : v.x1 + 45 - W * inn, bk = d > 0 ? v.x0 - 45 + W * ebb : v.x1 + 45 - W * ebb, a = 1 - 0.55 * ebb; if (inn <= 0 || ebb >= 1) return;
  function edge(yy, o, q) { return q + d * (sin(yy * 0.055 + tm * 2.2 + o) * 7 + sin(yy * 0.13 - tm * 1.4) * 4); } g.save(); g.beginPath(); for (j = 0; j <= 24; j++) { var yy = v.y0 - 8 + j * (v.h + 16) / 24; g.lineTo(edge(yy, 0, fr), yy); } for (j = 24; j >= 0; j--) { yy = v.y0 - 8 + j * (v.h + 16) / 24; g.lineTo(edge(yy, 2, bk), yy); } g.closePath(); g.save(); g.clip(); g.globalAlpha *= a; g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, big ? [0, '#d87a4ad8', 0.22, '#4a7ab0e0', 0.6, '#16528ae8', 1, '#0c2f62f0'] : [0, '#2a86c0d8', 0.5, '#16589ae8', 1, '#0c2f66f0']); g.fillRect(v.x0 - 10, v.y0 - 10, v.w + 20, v.h + 20);
  if (big) { var sx = x + d * 46, sy = v.top + 30 + 34 * (1 - G.out(t / 1)); G.glow(g, sx, sy, 90, '#ff9a4a', 0.9); g.fillStyle = F6.rg(g, sx, sy, 2, 29, [0, '#ffffff', 0.5, '#ffe89a', 1, '#ff9a3a']); g.beginPath(); g.arc(sx, sy, 29, 0, PI * 2); g.fill(); for (i = 0; i < 11; i++) { j = sy + 36 + i * 13; var w = 20 + i * 3.4 + 7 * sin(tm * 3 + i * 1.7); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffd88a'; g.globalAlpha = a * (0.55 - i * 0.035); g.beginPath(); g.ellipse(sx + 4 * sin(tm * 2 + i), j, w, 2.2, 0, 0, PI * 2); g.fill(); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; }
  for (i = 0; i < (V.lite ? 26 : 74); i++) { var px = v.x0 - 20 + ((hs(i, 2) * (v.w + 40) + d * tm * (14 + 12 * hs(i, 3))) % (v.w + 40) + v.w + 40) % (v.w + 40), py = v.y0 + 20 + hs(i, 4) * v.h, s = 0.5 + 0.5 * sin(tm * 2.4 + i * 2); g.globalAlpha = a * (0.25 + 0.5 * s); g.strokeStyle = i % 4 ? '#6ad0f0' : '#ffffff'; g.lineWidth = i % 4 ? 1.5 : 1; g.beginPath(); w = 6 + 9 * hs(i, 5); g.moveTo(px - w, py); g.quadraticCurveTo(px - w * 0.5, py - 3.4, px, py); g.quadraticCurveTo(px + w * 0.5, py - 3.4, px + w, py); g.stroke(); }
  for (i = 0; i < p.n; i++) { var S = jbLane(p, i, t, v, y); if (S[0] == null) continue; g.globalAlpha = a * 0.9; for (j = 0; j < 2; j++) { g.fillStyle = j ? '#ffffff' : '#8ae0f4'; g.beginPath(); g.moveTo(S[0] + d * 50 * S[2], S[1] + 2); g.lineTo(S[0] - d * 230, S[1] - (j ? 7 : 17)); g.lineTo(S[0] - d * 190, S[1]); g.lineTo(S[0] - d * 230, S[1] + (j ? 11 : 24)); g.closePath(); g.globalAlpha = a * (j ? 0.5 : 0.4); g.fill(); } } g.restore();
  for (i = 0; i < 2; i++) { g.strokeStyle = i ? '#ffffff' : '#8ae0f4'; g.lineWidth = i ? 2.6 : 7; g.globalAlpha = a * (i ? 0.95 : 0.55); g.beginPath(); for (j = 0; j <= 24; j++) { yy = v.y0 - 8 + j * (v.h + 16) / 24; g[j ? 'lineTo' : 'moveTo'](edge(yy, ebb > 0 ? 2 : 0, ebb > 0 ? bk : fr), yy); } g.stroke(); } g.restore();
  if (ebb > 0) for (i = 0; i < (V.lite ? 10 : 30); i++) { px = v.x0 + hs(i, 7) * v.w; if ((px - bk) * d > 0) continue; py = v.top + hs(i, 8) * (v.h - 60); G.flare(g, px, py, 5 + 3 * sin(tm * 6 + i * 2), i % 3 ? '#c8f4ff' : '#ffe9a0', (1 - ebb) * (0.5 + 0.5 * sin(tm * 5 + i)), 0.3); }
} });
function jbLane(p, i, t, v, y) { var d = p.dir, q = (t - 0.12 - i * 0.16) / 1.9; if (q <= 0 || q >= 1) return [null]; var W = v.w + 220, e = q + 0.06 * sin(q * PI * 2), px = d > 0 ? v.x0 - 110 + W * e : v.x1 + 110 - W * e; return [px, y + (p.n === 3 ? [-46, 62, 8][i] : 34) + 4, p.n === 3 ? [0.62, 0.84, 0.74][i] : 0.92]; }
X.kind('f6_jbfleet', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지나가는 배와 물마루, 아군에게 날아가는 짐
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), d = p.dir, i, j, k, e, tm = V.calmN ? 0 : t, Q = []; for (i = 0; i < p.n; i++) { var S = jbLane(p, i, t, v, y); if (S[0] != null) Q.push([S[1], S, i]); } Q.sort(function (A, B) { return A[0] - B[0]; });
  Q.forEach(function (o) { var S = o[1], s = S[2], bob = sin(tm * 5 + o[2] * 2) * 2.2, rk = sin(tm * 4.2 + o[2] * 2) * 0.045; g.save(); g.translate(S[0], S[1] + bob); g.scale(d * s, s); g.rotate(rk - 0.03); F6.put(g, jbShip(p.n === 3 ? [1, 0, 2][o[2]] : 0), 0, 0, 0, 1, 1, 0.97); g.restore(); F6.put(g, jbCrest(), S[0] + d * 50 * s, S[1] + 10 * s, 0, d * s * (0.92 + 0.1 * sin(tm * 9)), s * (0.84 + 0.14 * sin(tm * 9 + 1)), 0.97); for (j = 0; j < (V.lite ? 5 : 13); j++) { e = (tm * 2.1 + hs(j, 3)) % 1; var px = S[0] + d * (66 + 30 * e * hs(j, 4) - 12) * s, py = S[1] - (18 + 56 * hs(j, 5)) * 4 * e * (1 - e) * s + 6; g.save(); g.globalAlpha *= 1 - e; g.fillStyle = j % 3 ? '#ffffff' : '#a8ecff'; g.beginPath(); g.arc(px, py, (1.4 + 2 * hs(j, 6)) * s, 0, PI * 2); g.fill(); g.restore(); } for (j = -3; j < 4; j++) { g.save(); g.fillStyle = '#ffffff'; g.globalAlpha *= 0.85; g.beginPath(); g.ellipse(S[0] + j * 15 * s, S[1] + 10 * s + bob * 0.3, 11 * s, 3.6 * s, 0, 0, PI * 2); g.fill(); g.restore(); } });
  p.al.forEach(function (id, n) { var P = F6.pos(V, p, id); if (!P) return; for (k = 0; k < 3; k++) { e = (t - 0.5 - n * 0.05 - k * 0.09) / 0.45; if (e <= 0 || e >= 1) continue; var S = jbLane(p, n % p.n, t, v, y), sx = S[0] == null ? P[0] - d * 90 : S[0], sy = S[0] == null ? P[1] - 60 : S[1] - 34; if (!p['g' + n + k]) p['g' + n + k] = [sx, sy]; S = p['g' + n + k]; var px = S[0] + (P[0] - S[0]) * e, py = S[1] + (P[1] - 10 - S[1]) * e - sin(PI * e) * 46; G.streak(g, px - (P[0] - S[0]) * 0.1, py - (P[1] - S[1]) * 0.1 + 6, px, py, 2.6, '#ffe08a', 0.8); g.save(); g.translate(px, py); g.rotate(e * 8 + k); g.fillStyle = '#1c0f08'; g.fillRect(-6, -5.4, 12, 10.8); g.fillStyle = ['#d8402c', '#e8b848', '#2a86b8'][k]; g.fillRect(-5, -4.4, 10, 8.8); g.fillStyle = '#fff2c0'; g.fillRect(-1, -4.4, 2, 8.8); g.fillRect(-5, -1, 10, 2); g.restore(); }
    e = (t - 0.96 - n * 0.05) / 1.25; if (e > 0 && e < 1) { var b = e < 0.6 ? 1 : (1 - e) / 0.4, s2 = G.back(u01(e * 6)); G.ring(g, P[0], P[1] + 1, 8 + 18 * G.out(e * 2), '#ffe08a', 1 - e, { w: 2.4 }); g.save(); g.translate(P[0], P[1] - 8); g.scale(s2, s2); g.globalAlpha *= b; g.fillStyle = F6.rg(g, 0, 0, 7, 17, [0, '#ffd25a00', 0.75, '#ffd25a50', 1, '#fff2c0c0']); g.beginPath(); g.arc(0, 0, 17, 0, PI * 2); g.fill(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffe9a0'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 17, 0, PI * 2); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 17, tm * 4, tm * 4 + 1.1); g.stroke(); g.restore(); } });
  if (p.n === 3) for (i = 0; i < 5; i++) { var px, py, a; px = x + d * (-60 + i * 34 + t * 24); py = v.top + 44 + 15 * hs(i, 3) + sin(tm * 2 + i) * 4; k = sin(tm * 10 + i * 2) * 4; a = Math.min(1, t * 2) * (1 - u01((t - 1.8) / 0.5)); if (a <= 0) continue; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; for (j = 0; j < 2; j++) { g.strokeStyle = j ? '#ffffff' : '#1a2a4a'; g.lineWidth = j ? 2 : 3.6; g.beginPath(); g.moveTo(px - 9, py - k); g.quadraticCurveTo(px - 4, py - 5, px, py); g.quadraticCurveTo(px + 4, py - 5, px + 9, py - k); g.stroke(); } g.restore(); }      // 갈매기
} });
X.kind('jb_wake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남은 배가 기력을 나눌 때 퍼지는 물결. 배가 먼저 사라지면 함께 거둔다
  var w = V.vu[p.uid], G = K.G; if (!w || w.gone || !w.u || w.u.dead || w.u.life <= 0) { p.t = p.dur; return; } if (!G) return; var q = V.calmN ? 1 : u01(f * 3), a = 0.9 * fade(f, 0.85) * u01(w.u.life * 3), i, tm = V.calmN ? 0 : time; x = w.x * 16 + 8; y = w.y * 16 + 14; for (i = 0; i < 3; i++) { g.save(); g.globalAlpha *= a * [0.7, 0.75, 0.9][i]; g.fillStyle = ['#0e3a70', '#2a86c0', '#8ae0f4'][i]; g.beginPath(); g.ellipse(x, y, [22, 19, 10][i] + sin(tm * 3 + i), [7.4, 5.8, 1.6][i], 0, 0, PI * 2); g.fill(); g.restore(); } for (i = -1; i <= 1; i += 2) { g.save(); g.globalAlpha *= a; g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, 17 + sin(tm * 4) * 1.5, 5, 0, i > 0 ? -0.6 : PI - 0.6, i > 0 ? 0.6 : PI + 0.6); g.stroke(); g.restore(); } if (q < 1) { G.ring(g, x, y, 12 + p.r * 16 * G.out(q), '#8ae8ff', (1 - q) * a, { w: 4 * (1 - q) + 1, sq: 0.6 }); G.ring(g, x, y, 8 + p.r * 12 * G.out(q), '#ffe08a', (1 - q) * a * 0.9, { w: 2, sq: 0.6 }); }
} });
function jbMates(c) { var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); } return to; }
both('jangbogo', function (big, S, B) {
  K.reg('jangbogo', big, { motion: big ? '세 나라로 가는 배 셋을 띄우기' : '들판을 바다로 바꿔 무역선을 부르기',
    cast: function (c) { open(c).castPose('#ffd467').sfx('shout').sfx('wind'); c.flag = c.fx('jb_horn', { x: c.ux, y: c.uy, big: big, dir: c.ally ? 1 : -1, dur: B[0] + 0.5 }); if (K.G) K.G.buzz(c, [60, 30, 60]); },
    cancel: function (c) { if (c.flag) c.flag.t = c.flag.dur; },
    beat: function (c) { var d = c.ally ? 1 : -1, n = big ? 3 : 1; if (K.G) K.G.buzz(c, [60, 30, 90]); c.sfx('mar_splash').sfx('water').shake(0.26); c.fx('jb_strait', { x: c.ux, y: c.uy, n: n, dir: d, hold: big ? 2.3 : 2, dur: big ? 3.9 : 3.6 }); c.fx('f6_jbfleet', { x: c.ux, y: c.uy, n: n, dir: d, al: jbMates(c), dur: big ? 2.6 : 2.3 }); c.at(0.55, function (c2) { c2.sfx('mar_splash').shake(0.3); if (K.G) K.G.buzz(c2, 40); }); c.at(0.98, function (c2) { c2.sfx('shield').flash('#fff2c0', 0.07).wash('#ffd25a', 0.05, 0.5); if (K.G) K.G.buzz(c2, [40, 30, 60]); }); } });
});
})();
