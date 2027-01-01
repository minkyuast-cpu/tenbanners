// 필살기 대개편 (sk2) 4번 몫 넷째 묶음. 설계는 docs/sk2/design-4.json, 만드는 법은 docs/sk2/BUILD.md
//   오코예 돌파 · 유중혁 표식(깨지는 하늘) · 김독자 시간(되감기) · 한수영 분신(펜) · 이설화 살림(약비) · 성돌 군단(마을 방패꾼) · 달마루 돌파(달빛 길)
//   빛나 북돋움(종) · 별하 낙하(쌍둥이 별) · 조니 연사(불덩이) · 벤 그림 반격(모았다 내려찍기) · 수 스톰 살림(방울) · 리드 끌어모으기(늘어나는 팔)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function E(o, b) { if (b) o.b = b; return o; }
// 옛 병과 방향 장면(direction.js)도 그리지 않는다: 틀의 QUIET 에는 scene 이 없어 옛 줄기 그림이 새 장면 위에 남는다
var MUTE = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };

// 벤 그림 · 3초 동안 덜 아프게 맞고 받은 피해의 절반을 모았다가, 끝나면 둘레 2칸을 내려찍는다
K.state('th_store', { k: 'th_glow',
  pre: function (sim, v, dmg, src, o, st) { return dmg * (1 - (st.e.cut || 0.3)); },
  took: function (sim, v, dmg, src, o, st) { st.v += dmg * 0.5; },
  end: function (sim, u, st, why) {
    if (why !== 'time' || u.dead) return;
    var e = st.e, ids = K.sub(sim, u, st.sid, u, { r: 2, eff: [{ t: 'dmg', m: e.m || 2 }, { t: 'knock', n: e.push || 1 }] });
    var cap = Math.round((u.atk || 1) * (e.cap || 0.4)), add = Math.min(cap, Math.round(st.v));      // 모은 몫은 공격의 40% (각성 50%)를 넘지 않는다
    if (add >= 1) K.near(sim, u, 2, u, true).forEach(function (v) { K.deal(sim, u, v, add, 'phys'); });
    sim.emit({ t: 'sk2Pulse', id: u.id, ids: ids, x: u.x, y: u.y, r: 2 });
  } });

// ───────── 오코예 · 보랏빛 자취를 끌며 뚫고 달려 창을 세운다 ─────────
K.hero('okoye', { solo: MUTE, arch: 'dash', c: ['#b06aff', '#2a0a3a', '#f0e0ff'],
  base: { name: '왕좌 앞의 창', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', beats: [0.3],
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'buff', s: 'def', p: 40, dur: 10, to: 'self' }, { t: 'taunt', to: 'foe', r: 2, dur: 5 }],
    desc: '창을 한 바퀴 돌려 겨누고 몸을 낮춘다. 보랏빛 자취를 끌며 직선 6칸을 뚫고 달려 길 위의 적을 꿴다 (220%). 끝에서 창을 땅에 세워 박으면 보랏빛 울림이 퍼져 둘레 2칸 적이 5초 동안 나를 노려본다. 내 방어 +40% (10초).' },
  aw: { name: '한 발도 물러서지 마라', tg: 'dir', len: 8, dash: true, fx: 'charge', ic: 'charge', beats: [0.45],
    eff: [{ t: 'dmg', m: 2.8 }, { t: 'buff', s: 'def', p: 60, dur: 12, to: 'self' }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }],
    desc: '직선 8칸을 뚫고 달린다 (280%). 창을 세우면 울림이 둘레 3칸에 퍼져 6초 동안 나를 노려보게 한다. 내 방어 +60% (12초).' } });

// ───────── 유중혁 · 한 적 위 허공에 번지는 금, 쏟아지는 하늘 조각 ─────────
K.hero('junghyuk', { solo: MUTE, arch: 'mark', c: ['#dfe8ff', '#14182a', '#7ab0ff'],
  base: { name: '파천검도', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.35, 1.35],
    eff: [{ t: 'dmg', m: 0.95 }, E({ t: 'dmg', m: 1.75 }, 1), E({ t: 'dmg', m: 0.25, to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'knock', n: 2 }, 1), E({ t: 'buff', s: 'def', p: -25, dur: 8 }, 1)],
    desc: '칼을 뽑아 2칸 안의 적을 한 번 긋고 지나친다. 그 적 머리 위 허공에 가는 금이 생기고, 1초 뒤 금이 사방으로 번지며 깨진 하늘 조각이 쏟아진다 (둘레 1칸에도 조금). 두 칸 밀어내고 방어 −25% (8초).' },
  aw: { name: '파천강기', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.3, 0.45, 0.6, 1.6],
    eff: [{ t: 'dmg', m: 0.6 }, E({ t: 'dmg', m: 0.6 }, 1), E({ t: 'dmg', m: 0.6 }, 2), E({ t: 'dmg', m: 2.1 }, 3), E({ t: 'dmg', m: 0.3, to: 'foe', r: 1, at: 'tgt' }, 3), E({ t: 'knock', n: 2 }, 3), E({ t: 'buff', s: 'def', p: -30, dur: 10 }, 3), E({ t: 'gauge', v: -30 }, 3)],
    desc: '한 적을 쉬지 않고 그어 하늘에 금을 새기고, 1초 뒤 하늘째 깨져 쏟아진다 (둘레 1칸에도). 두 칸 밀어내고 방어 −30% (10초), 게이지 −30.' } });

// ───────── 김독자 · 펼친 책과 거꾸로 흐르는 빛의 선 ─────────
//   설계: 4초 전 체력으로 되돌리되 마공의 130%까지, 모자라면 그만큼 회복 → 늘 그 한도만큼 돌아오므로 회복과 같다 (쓰러진 이는 되돌리지 않는다)
K.hero('dokja', { solo: MUTE, arch: 'time', c: ['#ffe8a0', '#2a2a3a', '#ffffff'],
  base: { name: '책갈피', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.6],
    eff: [{ t: 'heal', m: 1.3 }, { t: 'gauge', v: 30 }, { t: 'buff', s: 'atk', p: 15, dur: 10 }],
    desc: '책을 펼쳐 한 장을 거꾸로 넘긴다. 살아 있는 아군 몸 둘레로 빛의 선이 거꾸로 흐르고 몸이 몇 초 전 모습으로 돌아간다 (마공의 130%까지 되돌린다). 책갈피가 반짝이며 게이지 +30, 공격 +15% (10초).' },
  aw: { name: '전지적 독자 시점', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.8],
    eff: [{ t: 'heal', m: 1.8 }, { t: 'cleanse' }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'atk', p: 20, dur: 12 }],
    desc: '책장이 바람처럼 거꾸로 넘어간다. 살아 있는 아군을 마공의 180%까지 되돌리고 나쁜 효과를 지운다. 게이지 +40, 공격 +20% (12초).' } });

// ───────── 한수영 · 검은 펜 선으로 그려져 일어서는 같은 모습들 ─────────
K.pet('sy_ink', { name: '펜 분신', base: 'm_archer', sprite: 'sk2_sy_ink', clone: true, hp: 0.5, over: { rng: [1, 3], dtype: 'magic' }, rise: 'sy_draw', c: ['#14141c', '#5a5a6a', '#e0e0ea'] });
K.hero('sooyoung', { solo: MUTE, arch: 'clone', c: ['#14141c', '#5a5a6a', '#ff5a3a'],
  base: { name: '분신', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.3, 0.5, 0.7, 1.0],
    eff: [{ t: 'dmg', m: 0.55, type: 'magic' }, { t: 'wPet', pet: 'sy_ink', n: 2, dur: 8, k: 0.4, ka: 0.3, kh: 0.5, kd: 0.8 }, E({ t: 'dmg', m: 0.55, type: 'magic' }, 1), E({ t: 'dmg', m: 0.55, type: 'magic' }, 2), E({ t: 'dmg', m: 1.15, type: 'magic' }, 3), E({ t: 'buff', s: 'atk', p: -30, dur: 10 }, 3), E({ t: 'blink' }, 3)],
    desc: '펜을 허공에 대고 빠르게 그으면 검은 선이 사람 꼴이 되어 나와 똑같은 분신 둘이 선다. 셋이 3칸 안의 적 하나를 둘러싸고 번갈아 검은 선을 긋다가 함께 엇갈려 크게 긋는다. 공격 −30% (10초). 분신은 8초 동안 멀리서 선을 긋는다. 나는 자리를 옮긴다.' },
  aw: { name: '흑염', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.3, 0.5, 0.7, 1.2],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic' }, { t: 'wPet', pet: 'sy_ink', n: 4, dur: 8, k: 0.4, ka: 0.22, kh: 0.5, kd: 0.8 }, E({ t: 'dmg', m: 0.45, type: 'magic' }, 1), E({ t: 'dmg', m: 0.45, type: 'magic' }, 2), E({ t: 'dmg', m: 1.8, type: 'magic' }, 3), E({ t: 'buff', s: 'atk', p: -35, dur: 12 }, 3), E({ t: 'gauge', v: -40 }, 3), E({ t: 'blink' }, 3)],
    desc: '분신 넷이 적 하나를 에워싸 검은 불로 세 번 태우고 불기둥을 세운다. 공격 −35% (12초), 게이지 −40. 분신은 8초 동안 싸운다. 끝나면 자리를 옮긴다.' } });

// ───────── 이설화 · 하늘에서 깨지는 약병과 초록 약비 ─────────
K.hero('seolhwa', { solo: MUTE, arch: 'heal', c: ['#7ae87a', '#1a3a1a', '#f0fff0'],
  base: { name: '해독제 한 병', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 0.85, 1.2],
    eff: [{ t: 'heal', m: 0.49 }, { t: 'cleanse' }, E({ t: 'heal', m: 0.48 }, 1), E({ t: 'heal', m: 0.48 }, 2), E({ t: 'gauge', v: 25 }, 2)],
    desc: '약병의 마개를 이로 뽑아 하늘로 던진다. 병이 깨지며 초록 구름이 퍼지고 굵은 약비가 세 번 내린다. 모든 아군이 마공의 145%만큼 나누어 회복하고 나쁜 효과가 하얗게 날아간다. 게이지 +25.' },
  aw: { name: '독을 아는 의사', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 0.8, 1.1, 1.4],
    eff: [{ t: 'heal', m: 0.48 }, { t: 'cleanse' }, E({ t: 'heal', m: 0.48 }, 1), E({ t: 'heal', m: 0.48 }, 2), E({ t: 'heal', m: 0.48 }, 3), E({ t: 'gauge', v: 40 }, 3), E({ t: 'buff', s: 'shd', m: 0.6, dur: 10 }, 3)],
    desc: '약비가 네 번 내린다. 모든 아군이 마공의 190%만큼 나누어 회복하고 나쁜 효과가 풀린다. 게이지 +40, 보호막 (10초).' } });

// ───────── 성돌 · 돌문 앞에 방패를 맞대고 늘어선 마을 사람들 ─────────
K.pet('sd_guard', { name: '마을 방패꾼', base: 'm_sword', sprite: 'sk2_sd_guard', size: 1.2, hp: 1.0, still: true, taunt: { r: 1, dur: 2, every: 3 }, c: ['#c8a060', '#3a2a1a', '#f0e0c0'] });
K.hero('seongdol', { solo: MUTE, arch: 'legion', c: ['#a8a090', '#3a2a1a', '#f0e8d8'],
  base: { name: '돌문 닫기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 0.7 }, E({ t: 'dmg', m: 1.1 }, 1), E({ t: 'taunt', dur: 5 }, 1), E({ t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'ally', r: 2 }, 1), E({ t: 'wPet', pet: 'sd_guard', n: 3, dur: 10, k: 0.5, ka: 0.15, kh: 0.9, kd: 1.2 }, 1)],
    desc: '돌문 두 짝을 쿵, 쿵 닫아 둘레 2칸 적을 친다. 5초 동안 나를 노려보게 하고, 둘레 2칸 아군에게 보호막. 문 뒤에서 방패를 든 마을 사람 셋이 달려와 양옆에 서서 10초 동안 벽이 된다 (적을 막고 작게 친다).' },
  aw: { name: '사람이 성이다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.4, 0.7, 1.2],
    eff: [{ t: 'dmg', m: 0.65 }, E({ t: 'dmg', m: 0.65 }, 1), E({ t: 'dmg', m: 1.35 }, 2), E({ t: 'taunt', dur: 6 }, 2), E({ t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'ally', r: 3 }, 2), E({ t: 'wPet', pet: 'sd_guard', n: 5, dur: 12, k: 0.5, ka: 0.15, kh: 0.9, kd: 1.2 }, 2)],
    desc: '돌문을 두 번 닫고 발을 굴러 땅을 울린다. 6초 동안 나를 노려보게 하고 둘레 3칸 아군에게 큰 보호막. 마을 방패꾼 다섯이 12초 동안 둥근 성벽이 된다.' } });

// ───────── 달마루 · 땅에 깔린 반달 빛 길과 그 위를 달리는 말 ─────────
K.hero('dalma', { solo: MUTE, arch: 'dash', c: ['#ffe8a0', '#1a2a4a', '#ffffff'],
  base: { name: '반달 길', tg: 'dir', len: 6, dash: true, ride: 'save', fx: 'charge', ic: 'hoof', beats: [0.35],
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'gauge', v: 25, to: 'ally', r: 2 }],
    desc: '반달 빛 길을 따라 말이 직선 6칸을 달려 적을 꿰뚫는다 (250%, 표식). 둘레 2칸 아군 게이지 +25. 길 위의 크게 다친 동료는 말에 태워 내려 준다.' },
  aw: { name: '보름달 길', tg: 'dir', len: 6, dash: true, ride: 'save', fx: 'charge', ic: 'hoof', beats: [0.5],
    eff: [{ t: 'dmg', m: 3.1 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 40, to: 'ally', r: 3 }],
    desc: '보름달 빛의 길을 달려 적을 꿰뚫는다 (310%, 표식). 둘레 3칸 아군 게이지 +40. 길 위의 다친 동료를 태워 구한다.' } });

// ───────── 빛나 · 큰 종에서 겹겹이 퍼지는 금빛 소리 물결 ─────────
K.hero('bitna', { solo: MUTE, arch: 'hymn', c: ['#ffd84a', '#5a3a0a', '#fff8d8'],
  base: { name: '첫 종소리', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'horn', beats: [0.4, 0.8, 1.2],
    eff: [{ t: 'dmg', m: 0.51, type: 'magic', stat: 'mix' }, E({ t: 'dmg', m: 0.51, type: 'magic', stat: 'mix' }, 1), E({ t: 'dmg', m: 0.92, type: 'magic', stat: 'mix' }, 2), E({ t: 'gauge', v: -35 }, 2), E({ t: 'cleanse', to: 'ally', r: 3 }, 2)],
    desc: '큰 종 앞에 서서 주먹으로 세 번 친다. 종이 울릴 때마다 금빛 둥근 물결이 둘레 3칸으로 퍼져 적을 흔들고 (게이지 −35), 물결이 지나간 아군의 나쁜 효과가 깨어나듯 사라진다.' },
  aw: { name: '온 마을이 깬다', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'horn', beats: [0.3, 0.55, 0.8, 1.1],
    eff: [{ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }, E({ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }, 1), E({ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }, 2), E({ t: 'dmg', m: 1.2, type: 'magic', stat: 'mix' }, 3), E({ t: 'gauge', v: -45 }, 3), E({ t: 'cleanse', to: 'ally', r: 3 }, 3), E({ t: 'gauge', v: 25, to: 'ally', r: 3 }, 3), E({ t: 'buff', s: 'quick', p: 10, dur: 8, to: 'ally', r: 3 }, 3)],
    desc: '종이 네 번 울려 온 마을이 깬다. 둘레 3칸 적 게이지 −45. 아군의 나쁜 효과를 풀고 게이지 +25, 8초 동안 행동 소모 −10%.' } });

// ───────── 별하 · 꼬리를 끌며 나란히 떨어지는 두 별 ─────────
K.hero('byeol', { solo: MUTE, arch: 'fall', c: ['#fff0a0', '#1a1a4a', '#a8c8ff'],
  base: { name: '쌍둥이 별', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 }, beats: [0.05, 0.45],
    eff: [{ t: 'dmg', m: 1, type: 'magic' }, { t: 'status', s: 'slow', dur: 7 }, E({ t: 'dmg', m: 1.4, type: 'magic' }, 1)],
    desc: '손가락으로 하늘의 별 둘을 가리킨다. 땅에 작은 별 그림자 둘이 겹쳐 그려지고, 0.4초 뒤 첫 별이 둘레 2칸에 떨어져 느리게 한 뒤 (마법 100%, 7초 둔화) 둘째 별이 크게 떨어진다 (140%).' },
  aw: { name: '새벽 별자리', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 }, beats: [0.05, 0.25, 0.45, 0.65, 0.95],
    eff: [{ t: 'dmg', m: 0.5, type: 'magic' }, { t: 'status', s: 'slow', dur: 10 }, E({ t: 'dmg', m: 0.5, type: 'magic' }, 1), E({ t: 'dmg', m: 0.5, type: 'magic' }, 2), E({ t: 'dmg', m: 0.5, type: 'magic' }, 3), E({ t: 'dmg', m: 1.0, type: 'magic' }, 4), E({ t: 'gauge', v: -30 }, 4)],
    desc: '별 다섯이 별자리 선을 그으며 차례로 떨어진다. 둘레 2칸에 모두 마법 300%, 10초 둔화, 게이지 −30.' } });

// ───────── 조니 · 하늘에 뜬 불붙은 사람에서 사방으로 떨어지는 불덩이 ─────────
K.hero('johnny', { solo: MUTE, arch: 'barrage', c: ['#ff7a1a', '#3a0a06', '#ffe0a0'],
  base: { name: '불이야!', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun', beats: [0.45, 0.9, 1.35, 1.8],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 1), E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 2), E({ t: 'dmg', m: 0.9, type: 'magic', stat: 'atk' }, 3), E({ t: 'status', s: 'burn', dur: 8, p: 3 }, 3)],
    desc: '외치며 온몸에 불이 붙어 하늘로 떠오른다. 공중에서 두 손을 번갈아 뻗어 불덩이 여덟을 둘레 3칸으로 쏟아붓고, 떨어진 자리마다 작게 터진다 (공격의 200%만큼 마법 피해). 불태운다.' },
  aw: { name: '초신성', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun', beats: [0.3, 0.5, 0.7, 0.9, 1.45],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 1), E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 2), E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 3), E({ t: 'dmg', m: 1.25, type: 'magic', stat: 'atk' }, 4), E({ t: 'status', s: 'burn', dur: 10, p: 4 }, 4), E({ t: 'knock', n: 1 }, 4)],
    desc: '불덩이 열을 쏟아부은 뒤 불을 한 점에 모았다가 크게 터뜨린다 (모두 공격의 270%). 크게 불태우고 한 칸 밀어낸다.' } });

// ───────── 벤 그림 · 두 팔 벌려 버티는 바위 몸에 차오르는 빛 ─────────
K.hero('thing', { solo: MUTE, arch: 'counter', c: ['#e08a3a', '#3a1a0a', '#ffe0a0'],
  base: { name: '두들겨 팰 시간', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3],
    eff: [{ t: 'taunt', dur: 5 }, { t: 'wState', s: 'th_store', dur: 3, cut: 0.3, m: 2.2, push: 1, cap: 0.4, to: 'self' }],
    desc: '두 팔을 벌리고 서서 둘레 2칸 적을 부른다 (5초 도발). 3초 동안 받는 피해 −30%, 그 사이 받은 피해의 절반을 모은다. 바위 몸에 빛이 차오르고, 3초 뒤 두 주먹으로 둘레 2칸을 내려찍는다 (220% + 모은 피해, 한 칸 밀어낸다).' },
  aw: { name: '돌은 안 부서진다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3],
    eff: [{ t: 'taunt', dur: 6 }, { t: 'wState', s: 'th_store', dur: 3, cut: 0.4, m: 2.8, push: 2, cap: 0.5, to: 'self' }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
    desc: '6초 동안 나를 노려보게 하고, 3초 동안 받는 피해 −40%, 받은 피해의 절반을 모은다. 3초 뒤 둘레 2칸을 내려찍는다 (280% + 모은 피해, 두 칸 밀어낸다). 내 방어 +30% (10초).' } });

// ───────── 수 스톰 · 아군을 감싼 거의 투명한 방울 ─────────
K.hero('sue', { solo: MUTE, arch: 'heal', c: ['#c8e8ff', '#1a2a5a', '#ffffff'],
  base: { name: '보이지 않는 방벽', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.4, 3.0],
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'cleanse' }, E({ t: 'heal', m: 0.9 }, 1)],
    desc: '두 손을 펴면 모든 아군 몸 둘레로 거의 투명한 방울이 생긴다 (보호막, 나쁜 효과 풀기). 방울은 맞을 때마다 연한 무지개빛으로 출렁이고, 3초 뒤 터지며 흩어진 빛이 몸으로 스며든다 (마공의 90% 회복).' },
  aw: { name: '식구는 건드리지 마', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.5, 3.1],
    eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'cleanse' }, E({ t: 'heal', m: 1.3 }, 1), E({ t: 'gauge', v: 20 }, 1)],
    desc: '방울이 더 두껍게 감싼다 (큰 보호막, 나쁜 효과 풀기). 3초 뒤 터지며 마공의 130%만큼 회복하고 게이지 +20.' } });

// ───────── 리드 · 고무줄처럼 늘어난 팔에 감겨 한데 묶인 적 다발 ─────────
K.hero('reed', { solo: MUTE, arch: 'gather', c: ['#3a7aff', '#0a1a3a', '#e0ecff'],
  base: { name: '쭉 늘려 묶기', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 }, beats: [0.05, 0.55],
    eff: [E({ t: 'dmg', m: 1.9, type: 'magic' }, 1), { t: 'wPullTo', r: 2, n: 2 }, E({ t: 'status', s: 'slow', dur: 9 }, 1), E({ t: 'gauge', v: -30 }, 1)],
    desc: '팔을 늘이면 팔이 고무줄처럼 6칸까지 뻗어 한 점 둘레 2칸의 적을 휘감는다. 감은 적들을 한가운데로 끌어당겨 한 다발로 묶는다 (마법 190%, 9초 둔화, 게이지 −30).' },
  aw: { name: '계산은 끝났다', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 }, beats: [0.05, 0.55, 1.0],
    eff: [E({ t: 'dmg', m: 1.9, type: 'magic' }, 1), { t: 'wPullTo', r: 2, n: 2 }, E({ t: 'status', s: 'slow', dur: 12 }, 1), E({ t: 'gauge', v: -45 }, 1), E({ t: 'dmg', m: 0.7, type: 'magic' }, 2), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 2)],
    desc: '끌어모아 묶고 (마법 190%, 12초 둔화, 게이지 −45), 늘어난 팔로 다발을 내려친다 (70%, 표식).' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, dot = A.dot, line = A.line;
  // 펜 분신: 부른 이의 모습으로 서고, 모습을 못 읽을 때만 이 검은 펜 선 사람
  A.add('sk2_sy_ink', { g: 'pet', rim: '#5a5a6a', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([20, 58, 32, 55, 44, 58, 32, 61]), '#14141c', 0.6, 0.3); return; }
    A.lean(g, pose, 0.12, function () { var k = step === 1 ? 2 : step === 2 ? -2 : 0;
      line(g, [29, 44, 27 - k, 58], '#14141c', 2); line(g, [35, 44, 37 + k, 58], '#14141c', 2); P(g, V([26, 28, 38, 28, 37, 45, 27, 45]), '#14141c', 0, 0.5);
      dot(g, 32, 21, 6, '#14141c'); line(g, [38, 32, 46, pose === 'atk' ? 26 : 36], '#14141c', 1.6); dot(g, 46, pose === 'atk' ? 26 : 36, 1.4, '#ff5a3a'); });
  } });
  // 마을 방패꾼: 이름 없는 마을 사람, 둥근 나무 방패를 앞으로 든다
  A.add('sk2_sd_guard', { g: 'pet', rim: '#c8a060', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([18, 58, 32, 54, 46, 58, 32, 61]), '#8a6a3a', 0.8, 0.3); return; }
    A.lean(g, pose, 0.1, function () { var k = step === 1 ? 1.5 : step === 2 ? -1.5 : 0;
      line(g, [29, 46, 28 - k, 58], '#3a2a1a', 3); line(g, [35, 46, 36 + k, 58], '#3a2a1a', 3);
      P(g, B([25, 30, 32, 27, 39, 30, 39, 47, 25, 47]), '#8a7a5a', 1.2, 0.6); dot(g, 32, 21, 6, '#e8c8a0'); P(g, B([26, 18, 32, 13, 38, 18, 32, 17]), '#5a4028', 0, 0.4);
      var sx = pose === 'atk' ? 42 : 40; dot(g, sx, 36, 9, '#a87a3a'); dot(g, sx, 36, 6.5, '#c8a060'); dot(g, sx, 36, 2, '#5a4028'); });
  } });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, PI2 = PI * 2;
function ob(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI2); g.fill(); }
function poly(g, P, c) { g.fillStyle = c; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.fill(); }
function fr(g, x, y, an, fn) { g.save(); g.translate(x, y); g.rotate(an); fn(); g.restore(); }
function stroke(g, c, w, P) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function ring(g, x, y, R, c, w) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, Math.max(0.1, R), Math.max(0.1, R * 0.5), 0, 0, PI2); g.stroke(); }
function star(g, x, y, r, c) { var P = []; for (var i = 0; i < 10; i++) { var a = -PI / 2 + i * PI / 5, q = i % 2 ? r * 0.45 : r; P.push([x + cos(a) * q, y + sin(a) * q]); } poly(g, P, c); }
// 판이 끝나면 남은 그림도 그리지 않는다 (t_impactend)
function kind(n, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V) { if (V && V.sim && V.sim.result) return; return d.apply(this, arguments); }; X.kind(n, spec); }
function at(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function tgt(c) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; return { id: id, q: q || [c.cx, c.cy] }; }
function burstAll(c, cols, n) { c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, cols, c.lite ? Math.max(1, n >> 1) : n, { spd: 50, up: 24, life: 0.4 }); }, 8); }

// ── 둘째 마당: 이 파일의 영웅들이 함께 쓰는 작은 손 (붓은 sk2_gfx.js 의 K.G. 이름 앞에 w4 를 붙인다) ──
function w4pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, n || 8); return o; }
function w4low(V) { return V.calmN || V.lite || V.fxK < 1; }
// ── 둘째 마당 다시 그리기: 함께 쓰던 타격 · 여운 조각(w4pop · w4_after · w4_pop · w4_mend)을 걷고 영웅마다 제 것을 그린다 ──
// 이설화: 약비가 닿은 아군. 발밑에 초록 물결이 번지고 굵은 빗방울이 튀며, 끝 박자에는 작은 새싹 둘이 돋았다 사라진다
kind('sh_drops', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, q = out(f), a = 1 - f, i; (p.pts || []).forEach(function (b, k) { G.ring(g, b[0], b[1] + 5, 3 + 11 * q, '#56ffad', a * 0.85, { w: 1.6, sq: 0.45 }); if (f > 0.25) G.ring(g, b[0], b[1] + 5, 2 + 7 * out((f - 0.25) / 0.75), '#f5ffda', a * 0.6, { w: 1, sq: 0.45 });
    if (V.calmN) return; g.save(); g.globalAlpha = a; for (i = 0; i < 4; i++) { var an = -PI / 2 + (i - 1.5) * 0.6, d = 9 * q, px = b[0] + cos(an) * d, py = b[1] + 2 + sin(an) * d + 8 * f * f; poly(g, [[px, py - 3], [px + 1.4, py], [px, py + 1.4], [px - 1.4, py]], '#103946'); ob(g, px, py, 0.9, 0.9, '#56ffad'); }
    if (p.fin) for (i = -1; i <= 1; i += 2) { var sx = b[0] + i * 6, gh = 6 * sin(PI * f); poly(g, [[sx - 0.8, b[1] + 7], [sx + 0.8, b[1] + 7], [sx + i * 1.4, b[1] + 7 - gh]], '#103946'); poly(g, [[sx + i * 1.4, b[1] + 7 - gh], [sx + i * 4.6, b[1] + 5.4 - gh], [sx + i * 1.8, b[1] + 8.4 - gh * 0.7]], '#56ffad'); } g.restore(); }); } });
// 성돌: 돌문을 닫은 자리. 네모난 돌 자국 둘과 튀는 네모 돌 조각, 낮은 돌가루. 맞은 적 발밑에는 네모난 울림
kind('sd_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V), cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, q, i, k, R = p.rad; y += 5;
  G.soft(g, x, y, R * 1.2, '#161008', a * 0.55, 0.5);
  for (k = -1; k <= 1; k += 2) { g.save(); g.globalAlpha = a * 0.8; poly(g, [[x + k * 3, y - 6], [x + k * 19, y - 6], [x + k * 19, y + 4], [x + k * 3, y + 4]], '#1c140c'); poly(g, [[x + k * 4.4, y - 4.8], [x + k * 17.6, y - 4.8], [x + k * 17.6, y + 2.8], [x + k * 4.4, y + 2.8]], '#4a3a28'); g.restore(); }      // 돌문 두 짝이 찍은 네모 자국
  q = u01(el / 0.5); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#eaa249'; g.lineWidth = 3 * (1 - q) + 0.8; g.globalAlpha = (1 - q) * 0.9; var hw = 10 + R * 1.1 * out(q); g.strokeRect(x - hw, y - hw * 0.5, hw * 2, hw); g.restore();      // 네모로 퍼지는 울림
  if (!V.calmN) for (i = 0; i < (low ? 4 : 9); i++) { var u = u01(el / 0.6), an = i / 9 * PI2 + hs(i, 2), d = (12 + 22 * hs(i, 3)) * out(u), hh = 16 * sin(PI * Math.min(1, u * 1.2)) * (1 - u), sz = 2 + 1.6 * hs(i, 5); g.save(); g.translate(x + cos(an) * d, y + sin(an) * d * 0.5 - hh); g.rotate(u < 1 ? u * 6 + i : hs(i, 7)); g.globalAlpha = a; g.fillStyle = '#1c140c'; g.fillRect(-sz - 0.8, -sz - 0.8, sz * 2 + 1.6, sz * 2 + 1.6); g.fillStyle = i % 2 ? '#8a7458' : '#b09a78'; g.fillRect(-sz, -sz, sz * 2, sz * 2); g.fillStyle = '#d8c8a8'; g.fillRect(-sz, -sz, sz * 2, 1); g.restore(); }      // 네모 돌 조각
  (p.pts || []).forEach(function (b, k2) { var h = u01(el / 0.42); if (h >= 1 || V.calmN) return; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#eaa249'; g.lineWidth = 1.6; g.globalAlpha = 1 - h; var w2 = 4 + 9 * out(h); g.strokeRect(b[0] - w2, b[1] + 4 - w2 * 0.5, w2 * 2, w2); g.restore(); });
  q = u01((el - 0.03) / 0.6); if (q > 0 && q < 1 && !V.calmN) for (i = 0; i < (low ? 2 : 4); i++) G.dust(g, x + (i - 1.5) * 12, y + 3, q, i * 3 + 2, 0.45 * (1 - q * q), false, ['#6a5a44', '#a8987a', '#d8ccb0']); } });
// 빛나: 종소리에 맞은 적. 몸 양옆에서 떨리는 금빛 소리 줄. 끝 박자에는 종의 울림이 겹고리로 남아 잦아든다
kind('bn_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, i, k;
  (p.pts || []).forEach(function (b, j) { var h = u01(el / 0.45); if (h >= 1 || V.calmN) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (k = -1; k <= 1; k += 2) for (i = 0; i < 3; i++) { var r = 7 + i * 3.4 + 4 * out(h), sh = sin(el * 70 + i) * 0.8; g.strokeStyle = i ? '#ffd84a' : '#fff8d8'; g.lineWidth = 1.6 - i * 0.3; g.globalAlpha = (1 - h) * (1 - i * 0.25); g.beginPath(); g.arc(b[0] + sh, b[1] - 6, r, k > 0 ? -0.7 : PI - 0.7, k > 0 ? 0.7 : PI + 0.7); g.stroke(); } g.restore(); });
  if (p.fin) for (i = 0; i < 3; i++) { var q = u01((el - i * 0.28) / 1.1); if (q > 0 && q < 1) G.ring(g, x, y + 5, 10 + p.rad * out(q), i % 2 ? '#fff8d8' : '#ffd84a', (1 - q) * 0.6, { w: 1.8 * (1 - q) + 0.5, sq: 0.5 }); } } });
// 별하: 별이 떨어진 자리. 별 모양으로 그을린 땅이 노랗게 달아올랐다 식고, 작은 별 조각이 튀어 반짝인다
function byStar(g, x, y, r, rot, sq, col, a) { var i; if (!(a > 0) || !(r > 0)) return; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); for (i = 0; i < 10; i++) { var an = rot + i * PI / 5, rr = i % 2 ? r * 0.45 : r; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + sin(an) * rr * sq); } g.closePath(); g.fill(); g.restore(); }
kind('by_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V), cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, q, i, R = p.rad; y += 5;
  G.soft(g, x, y, R * 1.2, '#161008', a * 0.55, 0.5); byStar(g, x, y, R * 0.62 * (V.calmN ? 1 : out(el / 0.14)), -PI / 2, 0.5, '#1c140c', a * 0.8); if (cool < 0.7) byStar(g, x, y, R * 0.44 * (V.calmN ? 1 : out(el / 0.14)), -PI / 2, 0.5, '#ffd84a', (1 - cool / 0.7) * 0.5);      // 별 모양 그을음
  q = u01(el / 0.5); G.ring(g, x, y, 8 + R * 1.2 * out(q), '#fff0a0', (1 - q) * 0.9, { w: 3.6 * (1 - q) + 0.8, sq: 0.5 });
  if (!V.calmN) for (i = 0; i < (low ? 4 : 9); i++) { var u = u01(el / 0.7), an = i / 9 * PI2 + hs(i, 2), d = (10 + 26 * hs(i, 3)) * out(u), hh = 20 * sin(PI * Math.min(1, u * 1.2)) * (1 - u); byStar(g, x + cos(an) * d, y + sin(an) * d * 0.5 - hh - 2, 1.6 + 2 * hs(i, 5), u * 6 + i, 1, '#3a2a04', a); byStar(g, x + cos(an) * d, y + sin(an) * d * 0.5 - hh - 2, 1 + 1.6 * hs(i, 5), u * 6 + i, 1, i % 2 ? '#fff0a0' : '#ffd84a', a * (0.6 + 0.4 * sin(time * 8 + i))); }      // 튀어 반짝이는 별 조각
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.45); if (h >= 1 || V.calmN) return; byStar(g, b[0], b[1] - 6, 7 * G.back(u01(h / 0.3)), h * 3 + k, 1, '#3a2a04', 1 - h * h); byStar(g, b[0], b[1] - 6, 5.2 * G.back(u01(h / 0.3)), h * 3 + k, 1, '#fff0a0', 1 - h * h); });
  if (!low) G.embers(g, x, y, R * 1.4, 30, time, 4, '#ffd84a', 8, a * (1 - cool) * 0.9); } });
kind('by_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { (p.pts || []).forEach(function (b, k) { var h = u01(f * 1.1 - k * 0.05); if (h <= 0 || h >= 1 || V.calmN) return; byStar(g, b[0], b[1] - 6, 5.6 * K.G.back(u01(h / 0.3)), h * 3 + k, 1, '#3a2a04', 1 - h * h); byStar(g, b[0], b[1] - 6, 4 * K.G.back(u01(h / 0.3)), h * 3 + k, 1, '#fff0a0', 1 - h * h); K.G.ring(g, b[0], b[1] + 4, 4 + 9 * out(h), '#fff0a0', (1 - h) * 0.8, { w: 1.4, sq: 0.5 }); }); } });

// ───────── 오코예 · 보랏빛 자취와 땅에 세운 창의 울림 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 차례: 창을 머리 위에서 크게 한 바퀴 돌린다 (ok_twirl: 창대와 날이 보이는 회전, 발밑의 보랏빛 원)
//   → 보랏빛 창끝이 줄을 뚫고 달린다 (ok_trail: 앞머리의 쐐기, 뒤로 남는 잔상 셋, 적마다 꿰뚫린 금빛 마름모 자국)
//   → 끝에서 큰 창이 위에서 내리꽂혀 서고, 발밑에 왕좌의 깔개 같은 보랏빛 무늬 원이 펼쳐지며 울림이 세 번 퍼진다 (ok_spear) → 창의 금테 고리들이 반짝이다 옅어진다
function okSpear(g, x, y, H) { g.fillStyle = '#1a0a24'; g.fillRect(x - 1.8, y - H, 3.6, H + 2); g.fillStyle = '#6a4a2c'; g.fillRect(x - 1, y - H, 2, H + 1); g.fillStyle = '#b08a5e'; g.fillRect(x - 1, y - H, 0.7, H + 1); g.fillStyle = '#e8c84a'; g.fillRect(x - 2, y - H - 1, 4, 2.4); g.fillRect(x - 1.6, y - H * 0.55, 3.2, 1.6); g.fillRect(x - 1.6, y - H * 0.3, 3.2, 1.6); poly(g, [[x - 4.4, y - H], [x, y - H - 14], [x + 4.4, y - H]], '#1a0a24'); poly(g, [[x - 3, y - H - 0.6], [x, y - H - 12], [x + 3, y - H - 0.6]], '#dfe0ea'); poly(g, [[x - 3, y - H - 0.6], [x, y - H - 12], [x - 0.4, y - H - 0.6]], '#ffffff'); poly(g, [[x - 1, y - H - 2], [x, y - H - 7], [x + 1, y - H - 2]], '#b06aff'); }
kind('ok_twirl', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, an = -PI / 2 + out(f) * PI * 2.2, a = Math.min(1, f / 0.1, (1 - f) / 0.12), i;
  G.soft(g, x, y + 5, 20, '#1a0a24', a * 0.55, 0.5); G.ring(g, x, y + 5, 15, '#b06aff', a * 0.7, { w: 1.5, sq: 0.5 });
  if (!V.calmN) for (i = 1; i <= 5; i++) { g.save(); g.translate(x, y - 14); g.rotate(an - i * 0.28); g.globalAlpha = a * (1 - i / 6) * 0.5; g.fillStyle = '#b06aff'; g.fillRect(-17, -1, 34, 2); g.restore(); }      // 도는 창의 잔상
  g.save(); g.translate(x, y - 14); g.rotate(an + PI / 2); g.globalAlpha = a; okSpear(g, 0, 15, 26); g.restore();
  if (!V.calmN) G.puff(g, x, y + 6, f, 3, '#cbb8e0', 0.4, { n: 4, r: 14, s: 5, rise: 4, flat: 1 }); } });
kind('ok_trail', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, q = out(u01((el - p.go) / 0.16)), LL = p.len * 16, L = LL * q, a = 1 - u01((el - p.go - 0.5) / (p.dur - p.go - 0.5)), ca = cos(p.a), sa = sin(p.a), i, n = Math.ceil(p.len * 1.2), low = w4low(V);
  if (el < p.go) return;
  for (i = 0; i <= n; i++) { if (i / n > q) break; G.soft(g, x + ca * LL * (i / n), y + 6 + sa * LL * (i / n), 10, '#1a0a24', a * 0.45, 0.5); }
  g.save(); g.lineCap = 'round'; g.globalAlpha = a * 0.8; g.strokeStyle = '#3a1a5a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + ca * 8, y + 6 + sa * 8); g.lineTo(x + ca * L, y + 6 + sa * L); g.stroke(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.7; g.strokeStyle = '#b06aff'; g.lineWidth = 1.2; g.stroke(); g.restore();      // 땅에 남는 달린 줄
  if (q < 1 && !V.calmN) { var hx = x + ca * L, hy = y - 5 + sa * L; G.streak(g, x + ca * L * 0.3, y - 5 + sa * L * 0.3, hx, hy, 7, '#6a2ab8', 0.4); G.streak(g, x + ca * L * 0.5, y - 5 + sa * L * 0.5, hx, hy, 3, '#b06aff', 0.95); fr(g, hx, hy, p.a, function () { poly(g, [[-6, -6], [12, 0], [-6, 6], [-2, 0]], '#1a0a24'); poly(g, [[-4, -4], [9.6, 0], [-4, 4], [-1, 0]], '#f0e0ff'); }); }      // 창끝의 쐐기
  if (!V.calmN && !low) for (i = 1; i <= 3; i++) { var gq = u01((el - p.go - 0.04 * i) / 0.5); if (gq <= 0 || gq >= 1) continue; G.soft(g, x + ca * LL * (i / 4), y - 6 + sa * LL * (i / 4), 8, '#6a2ab8', (1 - gq) * 0.55); }      // 달리는 몸의 잔상
  (p.pts || []).forEach(function (b, k) { var h = u01((el - p.go - 0.03 * k) / 0.45); if (h <= 0 || h >= 1) return; var r = 6 * G.back(u01(h / 0.3)); g.save(); g.globalAlpha = 1 - u01((h - 0.5) / 0.5); poly(g, [[b[0] - r * 1.5, b[1] - 6], [b[0], b[1] - 6 - r], [b[0] + r * 1.5, b[1] - 6], [b[0], b[1] - 6 + r]], '#1a0a24'); poly(g, [[b[0] - r * 1.2, b[1] - 6], [b[0], b[1] - 6 - r * 0.72], [b[0] + r * 1.2, b[1] - 6], [b[0], b[1] - 6 + r * 0.72]], '#e8c84a'); poly(g, [[b[0] - r * 0.7, b[1] - 6], [b[0], b[1] - 6 - r * 0.36], [b[0] + r * 0.7, b[1] - 6], [b[0], b[1] - 6 + r * 0.36]], '#ffffff'); g.restore(); if (!low) G.sparks(g, b[0], b[1] - 6, h, k + 3, '#f0e0ff', { n: 4, r: 15, up: 0.4 }); });      // 꿰뚫린 자리의 금빛 마름모
} });
kind('ok_spear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 0.5) / 0.5), dn = V.calmN ? 1 : Math.pow(u01(el / 0.12), 2), R = p.r * 16 + 8, low = w4low(V), cool = u01((el - 0.5) / (p.dur - 0.5)), i, e, j, o = at(V, p); if (p.px == null || el < 0.1) { p.px = o[0] + p.s * 9; p.py = o[1]; } x = p.px; y = p.py + 4;      // 달려가 멈춘 쓰는 이의 곁에 꽂힌다
  G.soft(g, x, y, R * 0.8, '#1a0a24', a * 0.6, 0.5);
  if (dn >= 1) { var grow = V.calmN ? 1 : out(u01((el - 0.12) / 0.3)), RR = R * 0.62 * grow;      // 발밑에 펼쳐지는 무늬 원: 테 둘과 세모 띠
    g.save(); g.translate(x, y); g.scale(1, 0.5); g.globalAlpha = a * 0.85; g.strokeStyle = '#3a1a5a'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, RR, 0, PI2); g.stroke(); g.strokeStyle = '#b06aff'; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = '#e8c84a'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, RR * 0.72, 0, PI2); g.stroke();
    for (j = 0; j < 12; j++) { var ta = j / 12 * PI2 + time * 0.3; g.fillStyle = j % 2 ? '#b06aff' : '#e8c84a'; g.beginPath(); g.moveTo(cos(ta - 0.1) * RR * 0.76, sin(ta - 0.1) * RR * 0.76); g.lineTo(cos(ta) * RR * 0.96, sin(ta) * RR * 0.96); g.lineTo(cos(ta + 0.1) * RR * 0.76, sin(ta + 0.1) * RR * 0.76); g.fill(); } g.restore();
    G.crack(g, x, y - 4, R * 0.4 * (V.calmN ? 1 : out((el - 0.12) / 0.14)), 7, (1 - cool) * 0.9, cool < 0.8 ? '#b06aff' : null);
    for (i = 0; i < 3; i++) { e = u01((el - 0.12 - i * 0.22) / 0.6); if (e > 0 && e < 1) G.ring(g, x, y, 6 + e * R, i === 1 ? '#e8c84a' : '#b06aff', (1 - e) * 0.9, { w: 3 * (1 - e) + 0.8, sq: 0.5 }); }      // 세 번 퍼지는 울림
    if (el < 0.5 && !V.calmN) { e = (el - 0.12) / 0.38; G.pillar(g, x, y, 6 * (1 - e), 90, '#b06aff', (1 - e) * 0.6); if (!low) G.debris(g, x, y, e, 5, '#7a6a8a', { n: 6, r: 24, h: 16, s: 2.2, dark: '#2a0a3a' }); }
    if (!low) G.embers(g, x, y, R, 26, time, 4, '#b06aff', 7, a * 0.8); }
  g.save(); g.globalAlpha = a; g.translate(x, y - 1 - 70 * (1 - dn)); g.scale(1.35, 1.35); okSpear(g, 0, 0, 27); g.restore();
  if (dn >= 1 && !V.calmN) G.glow(g, x, y - 48, 5, '#e8c84a', a * (0.5 + 0.5 * sin(el * 9)));
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('okoye', big)];
  K.reg('okoye', big, { motion: big ? '여덟 칸을 뚫고 창을 세워 버티기' : '창으로 뚫고 달려 땅에 세우기',
    cast: function (c) { var B = start(c, '#b06aff', 'sink'); c.sfx('charge'); c.okAll = [c.fx('ok_twirl', { x: c.ux, y: c.uy, dur: B[0] }), c.okT = c.fx('ok_trail', { x: c.ux, y: c.uy, a: c.ang, len: S.len, go: B[0], dur: B[0] + 2 })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.okAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { if (c.okT) c.okT.pts = w4pts(c, 8); (c.okAll = c.okAll || []).push(c.fx('ok_spear', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: c.dx < -0.01 ? -1 : 1, r: big ? 3 : 2, dur: 2.6, d: 0.2 }));
      c.boom('slam').boom('quakeHit').shake(big ? 0.42 : 0.32).stop(0.07).flash('#b06aff', 0.04); K.G.buzz(c, [80, 40, 150]); burstAll(c, ['#b06aff', '#e8c84a'], 3); } });
});

// ───────── 유중혁 · 허공에 번지는 금과 쏟아지는 하늘 조각 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 차례: 긋는 박자마다 어두운 테를 두른 푸른 초승달이 엇갈리고 몸에 가는 칼자국이 남는다 (jh_cut)
//   → 그 머리 위 허공이 깨진 유리처럼 금이 가고, 금 사이로 별이 뜬 밤하늘이 비친다. 긋는 박자마다 금이 한 마디씩 더 번진다 (jh_crack)
//   → 끝 박자에 하늘이 통째로 깨져 별이 박힌 큰 밤하늘 조각이 쏟아져 땅에 비스듬히 꽂힌다 → 꽂힌 조각 속의 별이 반짝이다 사라진다 (이 영웅만의 여운)
function jhShard(g, x, y, rot, s, k, a) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, [[-s * 1.15, -s * 0.75], [s * 1.15, -s * 0.45], [s * 0.55, s * 1.2], [-s * 0.75, s * 0.65]], '#dfe8ff'); poly(g, [[-s, -s * 0.6], [s, -s * 0.3], [s * 0.4, s], [-s * 0.6, s * 0.5]], k % 2 ? '#14284a' : '#1c3a6a'); poly(g, [[-s, -s * 0.6], [s * 0.2, -s * 0.42], [-s * 0.3, s * 0.1], [-s * 0.75, 0]], '#3a6ab0'); g.fillStyle = '#ffffff'; g.fillRect(s * 0.2, 0, 1.2, 1.2); g.fillRect(-s * 0.2, s * 0.4, 1, 1); if (s > 4) g.fillRect(s * 0.5, -s * 0.2, 1, 1); }); }      // 밤하늘 조각: 밝은 테, 짙은 하늘, 별 두셋
function jhLine(g, P, a, w) { var i; if (!(a > 0) || P.length < 2) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'bevel'; [['#0a1428', w + 2.2, 0.85], ['#7ab0ff', w, 1], ['#ffffff', w * 0.4, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); }); g.restore(); }
kind('jh_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, o = at(V, p), cx = o[0], cy = o[1] - 7, sd = p.n % 2 ? -1 : 1, base = p.n * 2.1 + 0.5, sw = out(u01(f / 0.4)), R = 18, n = 8, P = [], Q = [], i;
  for (i = 0; i <= n; i++) { var t = base - 1.3 * sd + 2.6 * sw * sd * i / n, th = sin(PI * i / n) * 5; P.push([cx + cos(t) * R, cy + sin(t) * R * 0.85]); Q.unshift([cx + cos(t) * (R - th), cy + sin(t) * (R - th) * 0.85]); }
  g.save(); g.globalAlpha = 1 - f * f; poly(g, P.concat(Q).map(function (q) { return [cx + (q[0] - cx) * 1.07, cy + (q[1] - cy) * 1.07]; }), '#0a1428'); poly(g, P.concat(Q), p.n % 2 ? '#dfe8ff' : '#7ab0ff'); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.beginPath(); P.forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); g.restore();
  var h = u01(f * 1.3); jhLine(g, [[cx - cos(base) * 8 * out(h * 3), cy - sin(base) * 6 * out(h * 3)], [cx + cos(base) * 8 * out(h * 3), cy + sin(base) * 6 * out(h * 3)]], 1 - h * h, 1.4);      // 몸에 남는 가는 칼자국
  if (!V.calmN) G.sparks(g, cx, cy, h, p.n + 3, '#dfe8ff', { n: 3, r: 13, up: 0.3 }); } });
kind('jh_crack', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, o = at(V, p), cx = o[0], cy = o[1] - 42, wait = p.wait, brk = el - wait, low = w4low(V), W = p.big ? 1.35 : 1, i, j, q, k, t = V.calmN ? 0 : time, grow = 0.25 + 0.75 * out(u01(el / wait));
  if (p.cuts) { var st = 0; p.cuts.forEach(function (T) { if (el >= T) st++; }); grow = Math.min(1, (st + out(u01(el / 0.2))) / (p.cuts.length + 1) + 0.25 * u01(el / wait)); }      // 긋는 박자마다 한 마디씩 더 번진다
  if (brk <= 0) { var R = 20 * W * grow, pulse = V.calmN ? 0.8 : 0.6 + 0.4 * sin(el * 12 * (0.5 + grow)), RAY = 7;
    G.soft(g, cx, cy, R * 1.3, '#0a1428', 0.75 * grow); G.glow(g, cx, cy, R * 0.9, '#3a6ab0', 0.35 * pulse);      // 금 사이로 비치는 밤하늘
    if (!low) for (i = 0; i < 5; i++) { var sa = hs(i, 3) * PI2, sr = R * 0.7 * hs(i, 5); g.save(); g.globalAlpha = grow * (0.5 + 0.5 * sin(t * 6 + i * 2)); g.fillStyle = '#ffffff'; g.fillRect(cx + cos(sa) * sr, cy + sin(sa) * sr * 0.8, 1.3, 1.3); g.restore(); }      // 별
    for (i = 0; i < RAY; i++) { var an = i * PI2 / RAY + hs(i, 3) * 0.6, L = (10 + hs(i, 5) * 14) * grow * W, P = [[cx, cy]]; for (k = 1; k <= 3; k++) P.push([cx + cos(an) * L * k / 3 + cos(an + PI / 2) * (hs(k, i + 2) - 0.5) * 6 * (k < 3 ? 1 : 0), cy + (sin(an) * L * k / 3 + sin(an + PI / 2) * (hs(k, i + 2) - 0.5) * 6 * (k < 3 ? 1 : 0)) * 0.8]); jhLine(g, P, 0.95, 1.3); if (i % 2 && grow > 0.5) jhLine(g, [P[2], [P[2][0] + cos(an + 0.9) * L * 0.4, P[2][1] + sin(an + 0.9) * L * 0.32]], 0.9, 0.9); }      // 깨진 유리 같은 금
    if (!low) G.sparks(g, cx, cy, (el * 2) % 1, Math.floor(el * 2), '#dfe8ff', { n: 3, r: 14, up: -0.8, grav: 14 });
    return; }
  var tail = 1 - u01((brk - (p.dur - wait - 0.6)) / 0.6);
  G.soft(g, o[0], o[1] + 5, 30 * W, '#0a1428', tail * 0.6, 0.5);
  q = u01(brk / 0.5); G.ring(g, o[0], o[1] + 4, 8 + (p.big ? 54 : 40) * out(q), '#7ab0ff', (1 - q) * 0.95, { w: 3.6 * (1 - q) + 0.8, sq: 0.5 });
  if (brk < 0.4 && !V.calmN) { q = brk / 0.4; G.pillar(g, cx, o[1] + 4, (p.big ? 15 : 11) * (1 - q * 0.6), 150, '#7ab0ff', (1 - q) * 0.7); G.glow(g, cx, cy, 26 * (0.5 + q), '#3a6ab0', (1 - q) * 0.6); }      // 깨진 하늘에서 쏟아지는 빛
  for (j = 0; j < (low ? 6 : p.big ? 14 : 10); j++) { var dly = hs(j, 4) * 0.2, fq = u01((brk - dly) / 0.26), sx = cx + (hs(j, 7) - 0.5) * 56 * W, land = o[1] + 4 + (hs(j, 9) - 0.5) * 18, sy = cy - 14 + (land - cy + 14) * fq * fq, s = 3.6 + hs(j, 2) * 4.6; if (brk < dly) continue;
    jhShard(g, sx, sy - (fq >= 1 ? s * 0.5 : 0), fq < 1 ? j + brk * 9 : (hs(j, 11) - 0.5) * 1.2, s, j, tail);      // 쏟아져 비스듬히 꽂히는 밤하늘 조각
    if (fq >= 1 && !V.calmN && !low && j % 3 === 0) G.glow(g, sx, sy - s * 0.5, 3, '#ffffff', tail * (0.4 + 0.5 * sin(t * 7 + j))); }
  (p.pts || []).forEach(function (b, k2) { var h = u01((brk - 0.2) / 0.42); if (h <= 0 || h >= 1 || V.calmN) return; G.ring(g, b[0], b[1] + 4, 4 + 11 * out(h), '#7ab0ff', (1 - h) * 0.85, { w: 1.7, sq: 0.5 }); jhShard(g, b[0] + (k2 % 2 ? 4 : -4), b[1] - 4 - 10 * (1 - h), k2 + h * 6, 3, k2, 1 - h * h); });
  q = u01((brk - 0.3) / (p.dur - wait - 0.3)); if (q > 0 && !V.calmN && !low) G.embers(g, o[0], o[1] + 4, 50, 30, time, 5, '#7ab0ff', 7, (1 - q) * 0.9);
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('junghyuk', big)].beats, wait = B[B.length - 1] - B[0];
  K.reg('junghyuk', big, { motion: big ? '쉬지 않고 그어 하늘째 깨뜨리기' : '한 번 긋고 하늘을 깨뜨리기',
    cast: function (c) { start(c, '#7ab0ff', 'back'); c.sfx('charge'); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.jhC) c.jhC.dur = 0; },
    beat: function (c, i, L) { var t = tgt(c); if (!i) c.jhC = c.fx('jh_crack', { x: t.q[0], y: t.q[1], tid: t.id, lx: t.q[0], ly: t.q[1], big: big, wait: wait, cuts: B.slice(1, -1).map(function (T) { return T - B[0]; }), lean: c.lite, dur: wait + 2.6 });
      if (!L) c.fx('jh_cut', { x: t.q[0], y: t.q[1], tid: t.id, lx: t.q[0], ly: t.q[1], n: i, dur: 0.34 }); else if (c.jhC) c.jhC.pts = w4pts(c, 6);
      c.sfx(L ? 'iceBreak' : 'slash').shake(L ? (big ? 0.42 : 0.34) : 0.12).stop(L ? 0.08 : 0.025); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) c.boom('quakeHit').flash('#7ab0ff', 0.05); burstAll(c, ['#dfe8ff', '#7ab0ff'], L ? 4 : 2); } });
});

// ───────── 김독자 · 머리 위에 크게 펼친 책 (글자 없이 빛줄만), 아군마다 거꾸로 감기는 시간 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 피해가 없는 기술이라 「되감기」가 읽히는 것이 먼저다.
//   차례: 발밑에 큰 시계판이 깔리고 바늘이 거꾸로 돈다 (dj_dial) → 머리 위에 책이 펼쳐지고 책장이 한 장씩 거꾸로 넘어간다 (dj_book: 표지 · 종이 · 밝은 면, 붉은 책갈피)
//   → 박자에 책에서 아군마다 금빛 줄이 이어지고, 아군 둘레에서 눈금 고리와 바늘이 거꾸로 돌며 되감기 화살 둘이 위로 오른다 (dj_rewind)
//   → 책이 덮이며 책장 몇 장이 날려 팔랑이며 내려앉아 땅에 잠깐 남는다 (이 영웅만의 여운)
function djPage(g, x, y, s, rot, flip, a) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; var w = s * Math.max(0.15, Math.abs(flip)); g.fillStyle = '#3a2a1c'; g.fillRect(-w - 0.7, -s * 1.3 - 0.7, w * 2 + 1.4, s * 2.6 + 1.4); g.fillStyle = flip < 0 ? '#e8d8a0' : '#fff8e0'; g.fillRect(-w, -s * 1.3, w * 2, s * 2.6); g.fillStyle = '#c8b070'; if (Math.abs(flip) > 0.4) for (var i = -1; i <= 1; i++) g.fillRect(-w * 0.7, i * s * 0.6 - 0.3, w * 1.4, 0.6); }); }      // 책장 한 장 (글자 대신 가는 줄)
kind('dj_dial', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.25, (p.dur - el) / 0.7), R = (p.big ? 58 : 46) * (V.calmN ? 1 : out(u01(el / 0.4))), i, sp = V.calmN ? 0 : -el * (p.big ? 5 : 3.4); y += 5; if (!(a > 0)) return;
  G.soft(g, x, y, R * 1.2, '#1c180c', a * 0.5, 0.5); G.glow(g, x, y, R * 0.8, '#ffe8a0', a * 0.14, 0.5);
  g.save(); g.translate(x, y); g.scale(1, 0.5); g.lineCap = 'round'; g.globalAlpha = a * 0.8; g.strokeStyle = '#3a2a1c'; g.lineWidth = 3.6; g.beginPath(); g.arc(0, 0, R, 0, PI2); g.stroke(); g.strokeStyle = '#ffe8a0'; g.lineWidth = 1.6; g.stroke();
  for (i = 0; i < 12; i++) { var an = i / 12 * PI2; g.strokeStyle = i % 3 ? '#fff4d0' : '#ffe8a0'; g.lineWidth = i % 3 ? 1 : 2.2; g.beginPath(); g.moveTo(cos(an) * R * (i % 3 ? 0.88 : 0.82), sin(an) * R * (i % 3 ? 0.88 : 0.82)); g.lineTo(cos(an) * R * 0.95, sin(an) * R * 0.95); g.stroke(); }
  [[sp, R * 0.76, 2], [sp / 12 + 2, R * 0.48, 2.8]].forEach(function (H) { g.strokeStyle = '#3a2a1c'; g.lineWidth = H[2] + 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(H[0]) * H[1], sin(H[0]) * H[1]); g.stroke(); g.strokeStyle = '#ffe8a0'; g.lineWidth = H[2]; g.stroke(); });      // 거꾸로 도는 바늘
  if (!V.calmN) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 2.4; g.globalAlpha = a * 0.5; g.beginPath(); g.arc(0, 0, R * 0.76, sp, sp + 1.1); g.stroke(); }      // 긴 바늘의 잔상
  g.restore();
} });
kind('dj_book', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 0.7), op = V.calmN ? 1 : G.back(u01(el / 0.25)), cl = u01((el - p.open) / 0.25), ba = Math.min(1, el / 0.12) * (1 - cl), by = y - 50, W = (p.big ? 26 : 22) * op * (1 - cl * 0.7), i, low = w4low(V), t = V.calmN ? 0 : time;
  if (el > p.hit && !V.calmN) for (i = 0; i < (low ? 3 : p.big ? 8 : 5); i++) { var d = el - p.hit - i * 0.05, T = 1.3 + 0.5 * hs(i, 3), u = u01(d / T); if (d <= 0) continue; var sd = i % 2 ? 1 : -1, gx = x + sd * (14 + 40 * hs(i, 4)), gy = y + 6 + (hs(i, 5) - 0.5) * 26, px = x + (gx - x) * out(u01(u * 1.6)) + sin(u * 9 + i) * 5 * (1 - u), py = u < 1 ? by + (gy - by) * u * u - 16 * sin(PI * u01(u * 2)) : gy;      // 날려 내려앉는 책장
    djPage(g, px, py, 3.4, u < 1 ? sin(u * 8 + i) * 0.8 : hs(i, 6) * 1.5, u < 1 ? cos(u * 13 + i) : 1, a * Math.min(1, d / 0.06) * (u < 1 ? 1 : 0.8)); }
  if (!(ba > 0)) return;
  G.glow(g, x, by + 6, W * 2, '#ffe8a0', ba * 0.45, 0.6);
  if (el > p.hit && el < p.hit + 0.6 && !V.calmN) (p.pts || []).forEach(function (b, k) { var lq = (el - p.hit) / 0.6, mx = (x + b[0]) / 2, my = Math.min(by, b[1]) - 14; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [['#ffb020', 4, 0.25], ['#ffe8a0', 1.8, 0.9], ['#ffffff', 0.7, 0.9]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - lq) * C[2]; g.beginPath(); g.moveTo(x, by + 8); g.quadraticCurveTo(mx, my, b[0], b[1] - 12); g.stroke(); }); g.restore(); var hq = u01(lq * 2.2), hx = (1 - hq) * (1 - hq) * x + 2 * hq * (1 - hq) * mx + hq * hq * b[0], hy = (1 - hq) * (1 - hq) * (by + 8) + 2 * hq * (1 - hq) * my + hq * hq * (b[1] - 12); if (hq < 1) G.glow(g, hx, hy, 4, '#ffffff', 1); });      // 책에서 아군으로 이어지는 금빛 줄과 달리는 빛
  g.save(); g.globalAlpha = ba;
  poly(g, [[x, by + 1], [x - W - 2.4, by - 6], [x - W - 2.4, by + 16], [x, by + 22], [x + W + 2.4, by + 16], [x + W + 2.4, by - 6]], '#3a2a1c');      // 표지
  poly(g, [[x, by + 2], [x - W - 1, by - 4.4], [x - W - 1, by + 14.6], [x, by + 20.4]], '#6a4a2c'); poly(g, [[x, by + 2], [x + W + 1, by - 4.4], [x + W + 1, by + 14.6], [x, by + 20.4]], '#8a6238');
  poly(g, [[x, by], [x - W, by - 5], [x - W, by + 13], [x, by + 18]], '#e8d8a0'); poly(g, [[x, by], [x + W, by - 5], [x + W, by + 13], [x, by + 18]], '#fff4d0'); poly(g, [[x, by], [x + W, by - 5], [x + W, by - 1], [x, by + 4]], '#ffffff');
  for (i = 1; i < 4; i++) { g.globalAlpha = ba * 0.6; stroke(g, '#c8b070', 1, [[x - W + 3, by - 4 + i * 4.4], [x - 3, by + i * 4.4]]); stroke(g, '#c8b070', 1, [[x + 3, by + i * 4.4], [x + W - 3, by - 4 + i * 4.4]]); }      // 글자 대신 빛줄
  for (i = 0; i < (p.big ? 3 : 1); i++) { var fl = ((el * (p.big ? 3.4 : 2.4)) + i / 3) % 1, px2 = x - W * cos(fl * PI), lift = sin(fl * PI) * 11; g.globalAlpha = ba * 0.95; poly(g, [[x, by], [px2, by - 5 - lift], [px2, by + 13 - lift], [x, by + 18]], '#3a2a1c'); poly(g, [[x, by + 0.8], [px2, by - 4.2 - lift], [px2, by + 12.2 - lift], [x, by + 17.2]], i ? '#fff8e0' : '#ffffff'); }      // 오른쪽에서 왼쪽으로, 거꾸로 넘어가는 책장
  g.globalAlpha = ba; g.fillStyle = '#7a1420'; g.fillRect(x + 3.4, by + 15, 4.2, 13 + sin(t * 8) * 2); g.fillStyle = '#e0304a'; g.fillRect(x + 4, by + 15, 3, 12 + sin(t * 8) * 2); poly(g, [[x + 4, by + 27 + sin(t * 8) * 2], [x + 5.5, by + 24 + sin(t * 8) * 2], [x + 7, by + 27 + sin(t * 8) * 2]], '#fff4d0'); g.restore();      // 책갈피
  if (!V.calmN) G.glow(g, x + 5.5, by + 22, 5 + 2 * sin(t * 8), '#ff8a9a', ba * 0.7);
} });
kind('dj_rewind', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군 둘레: 거꾸로 도는 눈금 고리와 바늘, 위로 오르는 되감기 화살 둘
  var G = K.G, o = at(V, p), a = env(f, 0.1, 0.25), cx = o[0], cy = o[1] - 8, R = 14, sp = -f * PI2 * 2.5, i;
  G.pool(g, o[0], o[1] + 2, 13, '#ffe8a0', a * 0.6);
  g.save(); g.lineCap = 'round'; g.globalAlpha = a * 0.85; g.strokeStyle = '#3a2a1c'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, PI2); g.stroke(); g.strokeStyle = '#ffe8a0'; g.lineWidth = 1.4; g.stroke();
  for (i = 0; i < 8; i++) { var an = i / 8 * PI2 + sp * 0.3; g.strokeStyle = '#fff4d0'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + cos(an) * (R - 2.4), cy + sin(an) * (R - 2.4)); g.lineTo(cx + cos(an) * (R + 1.6), cy + sin(an) * (R + 1.6)); g.stroke(); }
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 2.2; g.beginPath(); g.arc(cx, cy, R, sp, sp + 1.7); g.stroke(); g.restore();
  var hx = cx + cos(sp) * R, hy = cy + sin(sp) * R; fr(g, hx, hy, sp - PI / 2, function () { g.globalAlpha = a; poly(g, [[-3.6, -3.4], [3.6, 0], [-3.6, 3.4]], '#3a2a1c'); poly(g, [[-2.4, -2.2], [2.2, 0], [-2.4, 2.2]], '#ffffff'); });      // 거꾸로 도는 화살촉
  if (!V.calmN) for (i = 0; i < 2; i++) { var q = (f * 2.2 + i * 0.5) % 1, ay = o[1] + 6 - q * 34, k; g.save(); g.globalAlpha = a * sin(PI * q); for (k = 0; k < 2; k++) { poly(g, [[cx - 5, ay + 4 + k * 4.4], [cx, ay - 1 + k * 4.4], [cx + 5, ay + 4 + k * 4.4], [cx + 5, ay + 6.4 + k * 4.4], [cx, ay + 1.4 + k * 4.4], [cx - 5, ay + 6.4 + k * 4.4]], k ? '#ffe8a0' : '#ffffff'); } g.restore(); }      // 위로 오르는 되감기 화살 둘
} });
[false, true].forEach(function (big) {
  K.reg('dokja', big, { motion: big ? '책장을 거꾸로 넘겨 모두 되감기' : '책을 거꾸로 넘겨 아군 되감기',
    cast: function (c) { var B = start(c, '#ffe8a0', 'rise'); c.sfx('magic'); c.djB = c.fx('dj_book', { x: c.ux, y: c.uy, big: big, hit: B[0], open: B[0] + 1, dur: B[0] + 3 }); c.djAll = [c.djB, c.fx('dj_dial', { x: c.ux, y: c.uy, big: big, dur: B[0] + 1.8 })]; if (big) c.wash('#ffe8a0', 0.06, 1.0); K.G.buzz(c, 12); },
    cancel: function (c) { (c.djAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { var P = []; c.sfx('heal').sfx('star').flash('#ffe8a0', 0.04); K.G.buzz(c, [60, 40, 110]); c.who(true, function (x, y, n, u) { P.push([x * 16 + 8, y * 16 + 8]); c.fx('dj_rewind', { x: x, y: y, tid: u && u.id, lx: x, ly: y, dur: big ? 1.5 : 1.2 }); }, 8); if (c.djB) c.djB.pts = P; } });
});
// ───────── 한수영 · 펜 선으로 그려져 일어서는 분신 ─────────
//   둘째 마당 다듬기: 겨눈 적 발밑에 먹이 번지고 (sy_pool), 박자마다 굵은 먹빛 획이 흰 테를 두르고 엇갈린다 (sy_lines).
//   끝 박자는 크게 엇갈린 두 획과 튀는 먹 (각성은 검붉은 불기둥), 먹 자국과 종이 조각이 천천히 옅어진다 (sy_fin). 붓은 K.G
kind('sy_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, w = V.vu[p.uid], q = out(u01(f / 0.6)), i, a = 1 - u01((f - 0.7) / 0.3); if (w) w.alpha = Math.max(0.02, u01((f - 0.4) / 0.4));
  var P = [[x - 4, y + 4], [x - 3, y - 8], [x - 6, y - 14], [x, y - 22], [x + 6, y - 14], [x + 3, y - 8], [x + 4, y + 4]], n = Math.ceil(q * (P.length - 1));
  g.save(); g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round'; [['#ffffff', 3.4], ['#14141c', 1.8]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (i = 1; i <= n; i++) g.lineTo(P[i][0], P[i][1]); g.stroke(); }); g.restore();
  if (n < P.length && !V.calmN) G.flare(g, P[Math.min(n, P.length - 1)][0], P[Math.min(n, P.length - 1)][1], 5, '#ffffff', a, 0.3); } });      // 사람 꼴로 그어지는 선과 펜끝의 빛
function syStroke(g, x, y, an, L, w, col) { var i, n = 10, T = [], Bt = [], q, ww, px, py, ca = cos(an), sa = sin(an) * 0.7; for (i = 0; i <= n; i++) { q = i / n; ww = w * Math.pow(sin(PI * Math.min(1, q * 1.15 + 0.03)), 0.7) * (1 - 0.45 * q); px = x + ca * L * (q - 0.5) * 2; py = y + sa * L * (q - 0.5) * 2 - 5 * sin(PI * q); T.push([px - sa * ww, py + ca * ww]); Bt.push([px + sa * ww, py - ca * ww]); }
  g.fillStyle = '#ffffff'; g.beginPath(); T.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0] - sa * 1.3, v[1] + ca * 1.3); }); for (i = n; i >= 0; i--) g.lineTo(Bt[i][0] + sa * 1.3, Bt[i][1] - ca * 1.3); g.fill();
  g.fillStyle = col; g.beginPath(); T.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0], v[1]); }); for (i = n; i >= 0; i--) g.lineTo(Bt[i][0], Bt[i][1]); g.fill(); }
// 둘째 마당 다시 그리기: 글 쓰는 사람이다. 겨눈 적 발밑에 붉은 칸이 쳐진 원고지 한 장이 펼쳐지고 (sy_pool), 박자마다 다른 쪽에서 굵은 먹 획이 그어져 원고지에 먹 자국이 하나씩 남는다 (sy_lines).
//   끝 박자는 크게 엇갈린 두 획과 튀어 번지는 먹. 각성은 원고지가 가장자리부터 검붉게 타들어 가며 검은 불기둥이 선다 (sy_fin). 흰 번쩍임과 함께 쓰던 타격 조각은 쓰지 않는다
function syBlot(g, x, y, r, seed, a) { var i, P = []; if (!(a > 0) || !(r > 0)) return; for (i = 0; i < 10; i++) { var an = i / 10 * PI2, q = r * (0.6 + 0.5 * hs(i, seed)); P.push([x + cos(an) * q, y + sin(an) * q * 0.55]); } g.save(); g.globalAlpha = a; poly(g, P, '#0c0c12'); for (i = 0; i < 3; i++) { var da = hs(i, seed + 4) * PI2; ob(g, x + cos(da) * r * 1.3, y + sin(da) * r * 0.7, r * 0.16, r * 0.12, '#0c0c12'); } g.restore(); }      // 번진 먹 자국
kind('sy_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, o = at(V, p), el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 0.8), op = V.calmN ? 1 : G.back(u01(el / 0.28)), W = 19 * op, H = 10.5 * op, cx = o[0], cy = o[1] + 7, i, burn = p.fire && p.fin != null ? u01((el - p.fin) / 1.2) : 0;
  if (!(a > 0)) return; G.soft(g, cx, cy, 28, '#0a0a10', a * 0.55, 0.5);
  g.save(); g.translate(cx, cy); g.rotate(-0.06); g.globalAlpha = a * 0.9;
  poly(g, [[-W - 1.4, -H - 1.4], [W + 1.4, -H - 1.4], [W + 1.4, H + 1.4], [-W - 1.4, H + 1.4]], '#14141c'); poly(g, [[-W, -H], [W, -H], [W, H], [-W, H]], '#f4ecd8'); poly(g, [[-W, -H], [W, -H], [W, -H + 3], [-W, -H + 3]], '#fffaf0');      // 원고지
  g.strokeStyle = '#d8867a'; g.lineWidth = 0.6; g.globalAlpha = a * 0.8; for (i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * W / 5, -H + 2); g.lineTo(i * W / 5, H - 2); g.stroke(); } for (i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(-W + 2, i * H / 2); g.lineTo(W - 2, i * H / 2); g.stroke(); }      // 붉은 칸 (글자는 없다)
  if (burn > 0) { g.globalAlpha = a; var bw = W * burn * 0.9, bh = H * burn * 0.9; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (k, j) { poly(g, [[k[0] * W, k[1] * H], [k[0] * (W - bw), k[1] * H], [k[0] * (W - bw * 0.5), k[1] * (H - bh * 0.6)], [k[0] * W, k[1] * (H - bh)]], '#14080a'); g.fillStyle = '#ff5a3a'; g.fillRect(k[0] * (W - bw * 0.55) - 1, k[1] * (H - bh * 0.6) - 1, 2, 2); }); }      // 가장자리부터 타들어 간다
  g.restore();
  (p.blots || []).forEach(function (B2, k) { var d = el - B2[2]; if (d > 0) syBlot(g, cx + B2[0], cy + B2[1], (B2[3] || 5) * out(u01(d / 0.25)), k + 2, a * 0.9); });      // 박자마다 남는 먹 자국
} });
kind('sy_lines', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, o = at(V, p), a = 1 - u01((f - 0.5) / 0.5), q = V.calmN ? 1 : out(u01(f / 0.25)), i, n = p.fin ? 2 : 1;
  g.save(); g.globalAlpha = a; for (i = 0; i < n; i++) syStroke(g, o[0], o[1] - 8, p.seed + i * 1.5 + (p.fin ? 0.8 : 0), (p.fin ? 28 : 19) * q, p.fin ? 5 : 3.4, p.fire ? '#3a0a0a' : '#14141c'); g.restore();
  if (!V.calmN) { G.ring(g, o[0], o[1] + 4, 4 + (p.fin ? 15 : 10) * out(f), p.fire ? '#ff5a3a' : '#5a5a6a', (1 - f) * 0.8, { w: 1.6, sq: 0.5 });
    g.save(); g.fillStyle = p.fire ? '#3a0a0a' : '#14141c'; for (i = 0; i < (w4low(V) ? 4 : p.fin ? 11 : 6); i++) { var an = p.seed + PI / 2 + (hs(i, p.seed * 7 + 1) - 0.5) * 2.4 * (i % 2 ? 1 : -1) + (i % 2 ? 0 : PI), r = 6 + (p.fin ? 28 : 18) * out(f) * (0.4 + 0.6 * hs(i, 5)); g.globalAlpha = (1 - f * f) * 0.95; g.beginPath(); g.ellipse(o[0] + cos(an) * r, o[1] - 8 + sin(an) * r * 0.7 + 12 * f * f, (1.2 + 2.2 * hs(i, 8)) * (1 - f * 0.5), (0.8 + 1.4 * hs(i, 8)) * (1 - f * 0.5), an, 0, PI2); g.fill(); } g.restore(); } } });      // 획이 튀긴 먹방울
kind('sy_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, o = at(V, p), el = f * p.dur, low = w4low(V), q = u01(el / 0.5), cool = u01((el - 0.4) / (p.dur - 0.4));
  G.ring(g, o[0], o[1] + 4, 8 + (p.fire ? 48 : 36) * out(q), p.fire ? '#ff5a3a' : '#5a5a6a', (1 - q) * 0.9, { w: 3.4 * (1 - q) + 0.8, sq: 0.5 });
  if (p.fire && el < 1.3 && !V.calmN) { var k = 1 - el / 1.3, i; G.pillar(g, o[0], o[1] + 4, 10, 120 * out(el * 4) * (0.5 + 0.5 * k), '#c8281a', k * 0.7); for (i = -1; i <= 1; i++) G.fire(g, o[0] + i * 10, o[1] + 6, 15, (96 - Math.abs(i) * 30) * (0.4 + 0.6 * k), time, 4 + i, Math.min(1, k * 1.6), ['#0c0c12', '#8a1a1a', '#ff7a4a']); }      // 검붉은 불기둥 (속이 검다)
  (p.pts || []).forEach(function (b, k2) { var h = u01(el / 0.45); if (h >= 1) return; syBlot(g, b[0], b[1] + 5, 7 * out(h), k2 + 5, 1 - u01((h - 0.6) / 0.4)); if (!V.calmN) G.ring(g, b[0], b[1] + 4, 4 + 10 * out(h), p.fire ? '#ff5a3a' : '#5a5a6a', (1 - h) * 0.8, { w: 1.5, sq: 0.5 }); });      // 곁의 적에게 튄 먹
  if (!V.calmN && cool > 0) { if (p.fire) G.puff(g, o[0], o[1], cool, 4, '#2a1a1a', 0.45, { n: 4, r: 16, s: 8, rise: 18 }); if (!low) G.drift(g, o[0], o[1] + 12, 70, 56, time * 0.7, 8, p.fire ? ['#14141c', '#ff5a3a', '#8a1a1a'] : ['#f4ecd8', '#14141c', '#d8867a'], 12, Math.min(1, (1 - cool) * 1.8), { s: 2.4, fall: 0.45, sway: 5 }); } } });      // 종이 조각 (각성은 재)
[false, true].forEach(function (big) {
  K.reg('sooyoung', big, { motion: big ? '넷이 에워싸 검은 불로 태우기' : '펜으로 분신을 그려 함께 긋기',
    cast: function (c) { var B = start(c, '#14141c', 'back'), t = tgt(c); c.sfx('magic'); c.syP = c.fx('sy_pool', { x: t.q[0], y: t.q[1], tid: t.id, lx: t.q[0], ly: t.q[1], fire: big, fin: B[B.length - 1], blots: [], dur: B[B.length - 1] + 2.2 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.syP) c.syP.dur = 0; },
    beat: function (c, i, L) { var t = tgt(c);
      if (L) c.fx('sy_fin', { x: t.q[0], y: t.q[1], tid: t.id, lx: t.q[0], ly: t.q[1], fire: big, pts: w4pts(c, 6), dur: 2.2 });
      c.fx('sy_lines', { x: t.q[0], y: t.q[1], tid: t.id, lx: t.q[0], ly: t.q[1], seed: i * 1.3, fire: big && L, fin: L, dur: L ? 0.7 : 0.4 }); if (c.syP) c.syP.blots.push([(i % 2 ? 1 : -1) * (4 + i * 3), (i % 3 - 1) * 4, c.S.beats[i], L ? 6 : 3.6]);
      c.sfx(L ? (big ? 'fireRoar' : 'slash') : 'slash').shake(L ? (big ? 0.4 : 0.32) : 0.12).stop(L ? 0.07 : 0.025); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) c.boom('quakeHit').flash(big ? '#c8281a' : '#5a5a6a', 0.04); } });
});

// ───────── 이설화 · 하늘에서 깨지는 약병과 초록 약비 ─────────
// 병을 띄울 때만 마개와 병을 따로 움직인다. 구름은 시전 위치에 남고 약비는 매 박자 실제로 회복한 이에게 내린다.
var shInk = '#103946', shMint = '#56ffad', shLight = '#f5ffda', shGold = '#ffd369';
function shBar(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function shCross(g, x, y, r, c) {
  shBar(g, x - r, y, 1 + 2 * r, 1, c); shBar(g, x, y - r, 1, 1 + 2 * r, c);
}
kind('sh_flask', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var still = V.calmN, lean = still || V.lite || V.fxK < 1, t = p.t, d = p.dir, aw = p.big;
  var u = still ? 1 : out((t - 0.06) / 0.28), a = env(f, 0.04, 0.19), i, h, r, j;
  function b(x, y, w, h, c) { shBar(g, x, y, w, h, c); }
  g.save(); g.globalAlpha = a;
  g.translate(Math.round(x + d * (10 + 14 * u)), Math.round(y - 17 - u * 20));
  if (t < 0.36) {
    var pop = still ? 0 : out((t - 0.14) / 0.22);
    if (!lean) {
      for (i = 0; i < 4; i++) b(-d * (6 + i * 2), 4 + i * 3, 1, 2, i % 2 ? shLight : shMint);
      shCross(g, 10, -3, 2, shLight);
    }
    g.save(); g.translate(Math.round(d * pop * 12), Math.round(-11 - sin(pop * PI) * 4 + 5 * pop));
    b(-3, -2, 7, 4, shInk); b(-2, -1, 5, 3, '#ad512f'); b(-2, -1, 4, 1, shGold); g.restore();
    b(-4,-10,9,4,shInk); b(-3,-9,7,2,shLight); b(-3,-6,7,4,shInk); b(-2,-7,5,5,'#66d4d7');
    b(-5,-4,11,13,shInk); b(-7,-2,15,9,shInk); b(-8,0,17,5,shInk);
    b(-4,-3,9,11,'#97fff5'); b(-6,-1,13,7,'#5197b2'); b(-7,0,15,5,'#88d4dc');
    b(-5,0,11,6,'#009772'); b(-4,6,9,1,'#007676'); b(-4,0,8,5,'#3ee67a');
    b(-4,-1,5,1,'#aaff67'); b(1,0,5,1,shMint); b(-6,0,1,3,shLight); b(-4,-2,2,2,shLight);
    b(-4,-6,9,2,aw ? shGold : '#0a948a'); b(-2,-6,3,1,shLight);
    if (aw) {
      b(-7,5,3,2,shGold); b(5,5,3,2,shGold); b(-4,7,9,1,shGold);
      b(-5,-1,11,5,'#007766'); b(-4,-1,3,2,shGold); b(2,-1,3,2,shGold);
      b(-4,1,9,2,shGold); b(-3,3,7,1,shGold); b(-2,4,5,1,shGold);
      b(-1,5,3,1,'#ff9a50'); b(0,6,1,1,shGold); b(-3,0,2,2,shLight);
    } else shCross(g,0,3,2,shLight);
  } else {
    var z = still ? 1 : out((t - 0.36) / 0.28), kick = still ? 0 : u01(1 - (t - p.strike) / 0.24);
    // 구름 아래를 물들이는 박자마다 물방울이 맺힌다.
    for (i = -3; i <= 3; i++) {
      j = i * (aw ? 8 : 10) - d * 18; r = 10 - Math.abs(i);
      h = (aw ? 4 - i*i*0.8 : i*i*0.45 - 2) + (still ? 0 : sin(2*i + 5*t)) + kick;
      b(j*z-r,h-2,2*r,5,shInk); b(j*z-r+2,h-5,2*r-4,9,'#087669');
      b(j*z-r+4,h-7,2*r-8,9,'#2ac288'); b(j*z-r+5,h-7,2*r-10,2,shMint);
      b(j*z-r+2,h-5,3,2,shLight); b(j*z-3,h+3,7,1,aw ? shGold : shMint);
      if (!lean) {
        b(j*z,h+4,2,1+Math.round(3*kick),shLight);
        b(j*z-4,h,7,1,'#14a784'); b(j*z+1,h-2,3,1,shMint);
      }
    }
    if (aw) {
      // 양쪽 약줄기가 바깥으로 솟고 다시 안으로 말린다.
      g.save(); g.translate(Math.round(-18*d*z),0);
      for (i = -1; i <= 1; i += 2) {
        for (j = 0; j <= 18*z; j += lean ? 2 : 1) {
          var arc = (j-6)*0.42;
          r = i*(j <= 6 ? j*3 : 18+7*sin(arc)+arc);
          h = (j <= 6 ? 4-j : -7+(5-arc*0.45)*cos(arc))-kick*2;
          b(r-2,h-1,5,3,'#06999b'); b(r-2,h-2,5,2,j%5 ? shGold : shLight);
        }
      }
      b(-3,-2,7,8,shGold); b(-4,-1,9,5,shGold); b(-3,-1,7,5,shInk);
      shCross(g,0,1,2,shLight);
      g.restore();
    }
    if (!lean && t < 0.72) {
      g.globalAlpha = a * u01((0.72-t)*6);
      for (i = 0; i < 11; i++) {
        j = i*PI2/11; r = cos(j)*z*25; h = sin(j)*z*13 + 9*z*z;
        b(r,h,3,2,i % 3 ? '#86fff9' : shGold); b(r+1,h-1,2,1,shLight);
      }
      shCross(g,0,0,Math.round(9*(1-z)),shLight);
    }
  }
  g.restore();
} });
kind('sh_pool', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var q = V.calmN ? 0.7 : out(f*1.6), r = 4 + q*(p.fin ? 8 : 6);
  g.save();
  for (var i = 0; i < p.pts.length; i++) {
    var o = at(V, p.pts[i]), x = o[0], y = o[1]+8;
    g.globalAlpha = (1-f*f)*0.55; ob(g,x,y,r,r*0.5,'#00c980');
    g.globalAlpha = 1-f*f; ring(g,x,y,r,p.fin && p.big ? shGold : shMint,1);
    if (p.fin && p.big && !V.calmN) {
      ring(g,x,y,r-2,shLight,0.7);
      if (!V.lite && !(V.fxK < 1)) for (var j = -1; j <= 1; j += 2)
        shCross(g,x+j*(r-1),y-10*q,1,shGold);
    }
  }
  g.restore();
} });
kind('sh_rain', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var calm = V.calmN, lean = calm || V.lite || V.fxK < 1, t = p.t, n = lean ? 2 : 5;
  g.save();
  for (var i = 0; i < p.pts.length; i++) {
    var o = at(V,p.pts[i]), x = o[0], y = o[1]+7, dir = (i+p.i)%2 ? -1 : 1;
    var j, q, dx, dy, h = Math.min(50,Math.max(26,y-p.top));
    for (j = 0; j < n; j++) {
      q = calm ? 0.72 : (t - j*0.027) / 0.21 + 0.17;
      if (q < 0 || q > 1) continue;
      dx = x + dir * ((j%2 ? 1 : -1)*(7-j*0.55)+3*(1-q)); dy = y - h*(1-q*q);
      g.globalAlpha = calm ? 0.4*(1-f) : 0.68;
      shBar(g,dx,dy-6,1,6,'#35dc94'); shBar(g,dx-1,dy-2,3,3,shMint);
      shBar(g,dx,dy-2,1,2,shLight);
    }
    // 첫 방울은 독을 씻어 하얗게 띄우고, 각성의 마지막 웅덩이에서만 방패가 솟는다.
    q = calm ? 0.6 : out(f); dx = x + dir*6; dy = y-1-8*q;
    g.globalAlpha = 1-f*f;
    if (p.big && p.fin) {
      shBar(g,dx-4,dy-4,9,8,shInk); shBar(g,dx-3,dy-3,7,6,shGold);
      shBar(g,dx-2,dy+3,5,1,shGold); shBar(g,dx-1,dy+4,3,1,shGold);
      shBar(g,dx-2,dy-2,5,4,'#009574'); shBar(g,dx-1,dy+2,3,1,'#009574');
      shCross(g,dx,dy,1,shLight);
    } else {
      shCross(g,dx,dy,p.fin ? 3 : 2,!p.i && f<0.36 ? '#bf75f8' : shLight);
    }
    if (!lean) {
      shCross(g,x-dir*7,y-2-5*q,1,!p.i && f<0.3 ? '#c280ff' : p.big ? shGold : shMint);
      shBar(g,x-dir*(4+q*5),y+1-4*sin(q*PI),2,2,shLight);
    }
  }
  g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('seolhwa', big, { motion: big ? '약비를 네 번 내리기' : '약병을 깨 약비 내리기',
    cast: function (c) {
      var B = start(c, '#7ae87a', 'rise'), V = c.V; c.dim(B[0]+0.25).sfx('magic');
      var d = V.cam && c.ux*16+8 > V.cam.x+V.W/V.k/2 ? -1 : 1;
      c.flask = c.fx('sh_flask', { x: c.ux, y: c.uy, dir: d, big: big, strike: -1, dur: B[B.length-1]+0.34 });
      c.drops = [c.flask]; c.rainTop = c.uy*16-23;
    },
    beat: function (c, i, L) {
      var pts = []; c.sfx('heal'); K.G.buzz(c, L ? [30, 40, 60] : 16);
      c.fx('sh_drops', { x: c.ux, y: c.uy, pts: w4pts(c, 8), fin: L, dur: L ? 1 : 0.55 });      // 둘째 마당: 약비가 닿은 아군 발밑의 빛
      // 비가 내리기 시작하면 구름을 체력 막대와 회복 숫자 뒤로 보낸다.
      if (c.flask) { c.flask.L = 0; c.flask.strike = c.flask.t; }
      c.hits(function (x, y, n, w) { pts.push({ tid: w.id, lx: x, ly: y }); }, c.ids.length);
      if (!pts.length) return;
      ['sh_rain','sh_pool'].forEach(function (k) {
        c.drops.push(c.fx(k, { pts: pts, i: i, big: big, fin: L, top: c.rainTop, dur: L ? (big ? 0.94 : 0.68) : 0.38 }));
      });
    },
    cancel: function (c) { c.drops.forEach(function (p) { if (p) p.t = p.dur; }); } });
});

// ───────── 성돌 · 맞물리는 돌문 두 짝 ─────────
(function () {
var M = DS.ultMotion, ink = '#211e2b', iron = '#534953', gold = '#eaa249', sun = '#fff1ac', jade = '#78ffe2';
function cut(g,x,y,w,h,c) { g.fillStyle = c; g.fillRect(x,y,w,h); }
function block(g,x,y,w,h,mid,top) {
  cut(g,x,y,w,h,ink); cut(g,x+1,y+1,w-2,h-2,iron);
  cut(g,x+1,y+1,w-3,h-3,mid); cut(g,x+1,y+1,w-3,1,top);
}
// 한쪽씩 새긴 산등성이와 빗장. 양쪽의 반쪽 마름모가 닫힐 때 한 자물쇠가 된다.
function leaf(g,aw,hot,lock,lean) {
  var face = aw ? '#678899' : '#b09e87', rim = aw ? '#c9e9df' : '#fbe0ae', glint = hot ? '#fffdec' : aw ? jade : gold, i;
  cut(g,0,-40,27,40,ink);
  for (i=0;i<4;i++) {
    block(g,0,-39+i*9,20,10,face,rim); block(g,19,-38+i*9,8,10,face,rim);
    if (!lean) { cut(g,13,-34+i*9,3,1,iron); cut(g,21,-35+i*9,1,3,rim); }
  }
  block(g,0,-5,29,6,face,rim); block(g,0,-43,29,6,face,rim);
  block(g,0,-47,10,6,face,rim); block(g,8,-45,10,5,face,rim); block(g,21,-46,7,6,face,rim);
  cut(g,1,-39,2,35,ink); cut(g,2,-38,1,33,glint);
  // 문짝의 깊은 홈에는 두 줄의 계단 무늬를 남긴다.
  for (i=0;i<4;i++) {
    cut(g,3+i*3,-38+i*2,4,3,ink); cut(g,3+i*3,-38+i*2,3,1,glint);
    cut(g,3+i*3,-8-i*2,4,3,ink); cut(g,3+i*3,-6-i*2,3,1,rim);
  }
  block(g,1+lock,-30,17-lock,6,gold,sun);
  cut(g,12,-29,2,3,iron); cut(g,12,-29,1,1,sun);
  block(g,4,-24,9,9,gold,sun); cut(g,6,-22,5,5,ink);
  cut(g,6,-24,5,3,gold); cut(g,7,-24,3,1,sun);
  for (i=0;i<5;i++) {
    cut(g,0,-33+i,i+2,13-2*i,ink);
    cut(g,0,-32+i,i+1,11-2*i,lock ? iron : glint);
  }
  if (aw) {
    cut(g,20,-39,6,23,ink); cut(g,21,-38,4,20,'#aa3037'); cut(g,21,-38,1,18,'#ff6247');
    cut(g,22,-19,2,4,ink); cut(g,20,-38,6,2,gold); cut(g,21,-26,4,1,gold); cut(g,22,-28,2,5,sun);
  }
}
function shield(g,x,y,aw) {
  block(g,x-5,y-5,10,9,gold,sun); cut(g,x-4,y+3,8,2,ink); cut(g,x-2,y+5,4,1,ink);
  cut(g,x-3,y+2,6,2,gold); cut(g,x-3,y-3,6,5,aw ? '#116060' : '#943a24');
  cut(g,x-1,y-3,2,6,aw ? jade : sun); cut(g,x-2,y-2,4,2,sun);
}
// 문은 체력 막대 뒤에 둔다. 박자를 받기 전에는 틈을 남기고, 첫 충격의 반동으로 다시 벌어진다.
kind('sd_gate', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {
  var aw=p.big, calm=V.calmN, lean=M.compact(V), i=p.i, t=p.t-p.strike, hit=i>=0;
  var q=u01(t/p.span), open=hit ? i ? 0 : out((q-0.18)*3)*(1-q*q*q) : 1-q*q*q;
  var gap=(i<0 || i===0 && t>0.095) ? 1+Math.round(open*(calm ? 5 : hit ? 15 : 18)) : 0;
  var lift=aw && i===1 && !calm ? 6*sin(PI*q) : 0, hot=!calm && hit && t<0.12;
  var fade=p.fin ? u01((t-0.17)/0.41) : 0, n, a, v;
  g.save(); g.translate(Math.round(x),Math.round(y+3));
  g.globalAlpha=u01(p.t*7)*(1-fade);
  for (n=-1;n<=1;n+=2) {
    g.save(); g.scale(n,1); g.translate(gap,Math.round(calm ? 0 : 15*(1-out(p.t*5))-lift+fade*9));
    leaf(g,aw,hot,i<1 ? 4 : 0,lean); g.restore();
  }
  if (hit && !gap) {
    if (hot) cut(g,-1,-46,2,43,sun);
    if (i>=1) {
      cut(g,-2,-41,4,14,ink); cut(g,-1,-39,2,12,gold); shield(g,0,-41,aw);
    }
    if (!lean && t<0.28) for (n=0;n<12;n++) {
      v=t/0.28; g.globalAlpha=(1-v)*(1-fade);
      cut(g,Math.round((n%2 ? -1 : 1)*v*(7+n)),Math.round(-39+n*3-18*v+22*v*v),2,2,n%3 ? sun : gold);
    }
  }
  // 각성은 다섯 방패가 차례로 솟고 발을 구르면 한꺼번에 땅에 박힌다.
  if (aw && i>=1) for (n=-2;n<=2;n++) {
    v=i===1 ? u01((t-(n+2)*0.065)*6) : 1;
    a=n*0.57; g.globalAlpha=v*(1-fade);
    shield(g,Math.round(sin(a)*37),Math.round(cos(a)*25+(calm ? 0 : i===1 ? 5-10*out(v) : 2*(1-out(t*5)))),true);
  }
  g.restore();
} });
kind('sd_stone', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {
  var calm=V.calmN, n=M.compact(V) ? 5 : 10, q=calm ? 0.85 : out(f*1.8);
  var r=(p.stomp ? 51 : p.fin ? 40 : 32)*q, a, i;
  g.save(); g.translate(x,y+6); g.globalAlpha=1-f*f;
  for (i=0;i<n;i++) {
    a=i*PI2/n; g.save(); g.scale(1,0.64); g.rotate(a); g.scale(r/36,1);
    g.beginPath(); g.moveTo(3,0); g.lineTo(16,1); g.lineTo(21,-2); g.lineTo(26,1); g.lineTo(33+hs(i,4)*6,0);
    g.lineWidth=p.stomp ? 4 : 2; g.strokeStyle=ink; g.stroke();
    g.lineWidth=p.stomp ? 2 : 1; g.strokeStyle=p.stomp ? jade : sun; g.stroke(); g.restore();
  }
  g.globalAlpha=1-f; ring(g,0,0,r+4,p.stomp ? jade : gold,2); g.restore();
} });
// 적에게는 안을 향한 붉은 쐐기, 보호막을 받은 아군에게는 작은 빗장 방패.
kind('sd_chip', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var calm=V.calmN, lean=M.compact(V), t=p.t, q=u01(t/0.36), i,j,u,b,k;
  g.save();
  for (i=0;i<p.pts.length;i++) {
    u=p.pts[i]; b=at(V,u);
    g.save(); g.translate(Math.round(b[0]),Math.round(b[1])); g.globalAlpha=1-f*f;
    if (u.ward) {
      g.translate(6,calm ? 4 : 9-6*out(f*2)); g.scale(0.7,0.7); shield(g,0,0,p.big);
    } else {
      if (q<1) {
        g.globalAlpha=1-q*q; k=calm ? 3 : Math.round(out(q)*9);
        for (j=-1;j<=1;j+=2) {
          cut(g,j*k-2,3,4,2,gold); cut(g,j*k,3,2,1,sun);
          if (!lean) block(g,j*(k+2)-2,Math.round(3-32*q+40*q*q),4,4,'#a28665',sun);
        }
      }
      if (u.lure && t>0.08) {
        g.globalAlpha=1-f*f; g.rotate(Math.atan2(y+4-b[1],x-b[0])); g.translate(calm ? 7 : 11-5*out(f*2),4);
        g.beginPath(); g.moveTo(-2,-2); g.lineTo(1,0); g.lineTo(-2,2);
        g.lineWidth=3; g.strokeStyle=ink; g.stroke(); g.lineWidth=1.6; g.strokeStyle='#ff6545'; g.stroke();
      }
    }
    g.restore();
  }
  g.restore();
} });
// 마지막 박자에서 실제로 새로 받은 보호막과 도발만 잇는다. 소환 직후의 다른 기술은 세지 않는다.
function sdRead(c,ev,i) {
  var a=c.sd, e=ev[i], pts=[], j,h,w;
  if (e.t!=='beat' || a.cut) return;
  c.hits(function (x,y,n,u) { pts.push({ tid:u.id, lx:x, ly:y }); },e.ids.length);
  if (e.last) {
    for (j=i+1;j<ev.length;j++) {
      h=ev[j]; if (M.beatBoundary(h.t)) break;
      if (h.t==='taunt') M.readTaunt(c,h,e.ids);
      if (h.t!=='buff' || h.s!=='shd' || !(h.p>0) || !M.lastBuff(ev,j)) continue;
      w=c.V.vu[h.id];
      if (w && !w.gone && !w.u.dead && w.u.side===c.u.side && c.V.onScreen(w.x,w.y))
        pts.push({ tid:h.id, lx:w.x, ly:w.y, ward:true });
    }
    a.calls.forEach(function (h) {
      for (var k=0;k<pts.length;k++) if (pts[k].tid===h.id) pts[k].lure=true;
    });
  }
  if (pts.length) c.stones.push(c.fx('sd_chip',{ x:c.ux,y:c.uy,pts:pts,big:a.big,dur:e.last ? 0.64 : 0.32 }));
}
[false,true].forEach(function (big) {
  K.reg('seongdol', big, { motion: big ? '돌문 둘에 발을 굴러 성벽 세우기' : '돌문을 닫고 방패꾼 부르기',
    cast:function (c) {
      var B=start(c,'#a8a090'); c.dim(B[0]+0.18).sfx('charge');
      M.bindCast(c,'sd',sdRead,{ big:big, calls:[] }); M.windup(c,'rise',B[0]*0.8,2);
      c.gate=c.fx('sd_gate',{ x:c.ux, y:c.uy, i:-1, big:big, strike:0, span:B[0], dur:B[B.length-1]+0.75 });
      c.stones=[c.gate];
    },
    beat:function (c,i,L) {
      var p=c.gate, B=c.S.beats;
      if (p) { p.i=i; p.strike=p.t; p.x=c.ux; p.y=c.uy; p.fin=L; p.span=L ? 1 : B[i+1]-B[i]; }
      c.stones.push(c.fx('sd_stone',{ x:c.ux,y:c.uy,stomp:big && L,fin:L,dur:L ? 0.62 : 0.29 }));
      K.G.buzz(c, L ? [80,40,150] : 26); if (L) { c.fx('sd_after',{ x:c.ux, y:c.uy, rad:big?48:40, pts:w4pts(c,8), dur:2.3 }); c.boom('quakeHit').flash('#eaa249',0.04).stop(0.06); }      // 둘째 마당: 진동과 끝 박자의 여운
      c.boom('slam').shake(L ? (big ? 0.4 : 0.32) : 0.18);
    },
    cancel:function (c) { M.cancelCast(c); c.stones.forEach(function (p) { if (p) p.t=p.dur; }); } });
});
})();

// ───────── 달마루 · 땅에 깔린 반달 빛 길 ─────────
//   둘째 마당 다듬기: 줄 위 하늘에 달이 뜨고 (각성은 보름달), 달빛 길은 짙은 남빛 · 금빛 · 흰 심의 세 겹으로 깔려 별이 반짝인다 (dm_road).
//   흰 말의 빛 그림자가 별가루를 끌며 길을 달리고 지나간 적마다 번쩍인다. 길은 별빛을 남기며 천천히 옅어진다. 붓은 K.G
function dmHorse(g, t) { var k = '#1a2a4a', m = '#eef4ff', leg = sin(t * 26) * 4;      // 달리는 말 (오른쪽을 본다)
  [[k, 1.5], [m, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0];
    g.beginPath(); g.ellipse(0, -9, 9.4 + o, 4.8 + o, 0, 0, PI2); g.fill();
    poly(g, [[6 - o, -11 - o], [12, -18 - o], [15.6 + o, -18 - o], [17 + o, -14], [13, -12], [9, -6 + o]], C[0]); poly(g, [[13, -18 - o], [13.6, -22 - o], [15.4 + o, -18]], C[0]);
    g.lineCap = 'round'; g.strokeStyle = C[0]; g.lineWidth = 2.2 + o * 2; [[-6, -leg], [-3, leg], [4, leg], [7, -leg]].forEach(function (q) { g.beginPath(); g.moveTo(q[0], -6); g.lineTo(q[0] + q[1] * 0.9, 1); g.stroke(); });
    g.lineWidth = 2.6 + o * 2; g.beginPath(); g.moveTo(-9, -10); g.quadraticCurveTo(-15, -12 + leg * 0.3, -17, -6); g.stroke(); });
  g.fillStyle = '#ffe8a0'; poly(g, [[7, -12], [11, -17.6], [9, -10]], '#ffe8a0'); ob(g, 14.6, -16, 0.9, 0.9, k); }
kind('dm_road', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, L = p.len * 16, grow = V.calmN ? 1 : out(u01(el / 0.25)), a = Math.min(1, el / 0.12) * (1 - u01((el - p.dur + 1.2) / 1.2)), ca = cos(p.a), sa = sin(p.a), n = Math.ceil(L / 10), i, q, low = w4low(V), run = Math.max(0, (el - p.go) / 0.3), flip = ca < -0.01;
  if (!(a > 0)) return;
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow) break; G.soft(g, x + ca * L * q, y + 5 + sa * L * q, 15, '#0c1630', a * 0.55, 0.55); }
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow) break; G.glow(g, x + ca * L * q, y + 4 + sa * L * q - 5 * sin(PI * q), 9, '#ffe8a0', a * 0.32, 0.5); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [['#ffe8a0', 3.4, 0.45], ['#ffffff', 1.1, 0.9]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); for (i = 0; i <= n; i++) { q = i / n; if (q > grow) break; g[i ? 'lineTo' : 'moveTo'](x + ca * L * q, y + 4 + sa * L * q - 5 * sin(PI * q)); } g.stroke(); }); g.restore();      // 반달 꼴로 휜 빛 길
  if (!V.calmN) for (i = 0; i < (low ? 4 : 8); i++) { q = (i + 0.5) / 8; if (q < grow) G.flare(g, x + ca * L * q, y + 2 + sa * L * q - 5 * sin(PI * q) + sin(i * 2.3) * 3, 4.5, p.big ? '#ffffff' : '#fff4c0', a * Math.max(0.15, sin(time * 3.4 + i * 1.9)), i); }
  // 하늘의 달
  var mx = x + ca * L * 0.5, my = y - 52, mr = p.big ? 11 : 9, ma = a * u01(el / 0.3); G.glow(g, mx, my, mr * 2.6, '#ffe8a0', ma * 0.4); g.save(); g.globalAlpha = ma; ob(g, mx, my, mr, mr, '#fff4c0'); ob(g, mx - mr * 0.25, my - mr * 0.25, mr * 0.6, mr * 0.55, '#ffffff'); if (!p.big) { g.globalCompositeOperation = 'destination-out'; } g.restore();
  if (!p.big) { g.save(); g.globalAlpha = ma * 0.92; ob(g, mx + mr * 0.55, my - mr * 0.2, mr * 0.92, mr * 0.92, '#16203a'); g.restore(); }      // 반달은 그늘로 가린다
  // 달리는 말
  if (el >= p.go && run < 1.25) { var hq = Math.min(1, run), hx = x + ca * L * hq, hy = y + 4 + sa * L * hq - 5 * sin(PI * hq), ha = a * (run < 1 ? 1 : 1 - (run - 1) / 0.25);
    if (!V.calmN) { G.streak(g, hx - ca * 34, hy - 8 - sa * 34, hx, hy - 8, 3, '#ffe8a0', ha * 0.7); if (!low) G.sparks(g, hx - ca * 10, hy, (el * 5) % 1, Math.floor(el * 5), '#fff4c0', { n: 4, r: 12, up: 0.4, grav: 8 }); }
    G.glow(g, hx, hy - 9, 16, '#ffffff', ha * 0.45);
    g.save(); g.translate(hx, hy); g.rotate(flip ? p.a - PI : p.a); if (flip) g.scale(-1, 1); g.globalAlpha = ha; dmHorse(g, V.calmN ? 0 : el); g.restore(); }
  (p.pts || []).forEach(function (b, k) { var h = u01((el - p.go - 0.05 - k * 0.03) / 0.45), j, r = 8 * G.back(u01(h / 0.3)); if (h <= 0 || h >= 1) return; g.save(); g.globalAlpha = 1 - u01((h - 0.5) / 0.5); [['#3a2a04', 1.25], ['#ffe8a0', 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(b[0], b[1] - 6, r * C[1], 0.6, PI2 - 0.6); g.arc(b[0] + r * 0.55, b[1] - 6, r * 0.78 * (2 - C[1]), PI2 - 0.9, 0.9, true); g.closePath(); g.fill(); }); g.restore(); if (!V.calmN) G.ring(g, b[0], b[1] + 4, 4 + 10 * out(h), '#ffe8a0', (1 - h) * 0.8, { w: 1.5, sq: 0.5 }); });      // 꿰뚫린 자리의 반달 자국
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('dalma', big)];
  K.reg('dalma', big, { motion: big ? '보름달 길을 달려 동료 구하기' : '반달 빛 길을 깔고 말로 달리기',
    cast: function (c) { var B = start(c, '#ffe8a0', 'back'); c.sfx('charge'); c.dmR = c.fx('dm_road', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, go: B[0], dur: B[0] + 2.6 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.dmR) c.dmR.dur = 0; },
    beat: function (c) { if (c.dmR) c.dmR.pts = w4pts(c, 8); c.sfx('cav_gallop').boom('quakeHit').shake(big ? 0.38 : 0.3).stop(0.06).flash('#fff4c0', big ? 0.08 : 0.06); K.G.buzz(c, [80, 40, 150]); burstAll(c, ['#ffe8a0', '#ffffff'], 4); } });
});

// ───────── 빛나 · 큰 종과 겹겹이 퍼지는 금빛 물결 ─────────
// 종은 한 줄씩 기울이고, 안쪽 추는 반 박자 늦게 흔들린다.
var bellRows = [
  'kkk','kgwgk','kgkgk','kkgggggkk','kgwwgggobk','kkgyyyyyggobbkk',
  'kbggggoooooobbk','kwwyyyyyggggobk','kywgggggggooobk',
  'kgygoootttooobk','kgygootwttooobk','kgygotwywtoooobk',
  'kgygtwywywtoobbk','kgygotwywtooobbk','kgygootttoooobbk',
  'kgwygggggggooobbk','kkggtttttttttttobbkk','kywwyyyyyyygggggobbbk',
  'kgggggggooooooooobbbk','kkywwwyyyyyyggggggobbkk','kbbboooooooooooooobbbbk',
  'kkkbbbbbbbbbbbbbkkk','kkkkkkkkkkk'
].map(function (row) {
  var runs = [];
  for (var j = 0, k; j < row.length; j = k) {
    for (k = j + 1; row[k] === row[j]; k++) {}
    runs.push([j - (row.length >> 1), k - j, row[j]]);
  }
  return runs;
});
kind('bn_bell', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, lite = V.lite || V.fxK < 1, aw = p.big, t = p.t - p.strike;
  var lift = calm ? 0 : 1 - out(u01(p.t / 0.22)) + u01((f - 0.83) / 0.17);
  var kick = calm ? 0 : (p.fin ? 7 : 5) * Math.exp(-6 * t), swing = kick * sin(23 * t);
  var hot = !calm && t < 0.1, a = env(f, 0.07, 0.18);
  var pal = { k: '#321d35', b: '#712f30', o: hot ? '#ffa52c' : '#bd5d22', g: hot ? '#fff290' : '#f89d20',
    y: hot ? '#ffffff' : '#ffdf56', w: '#ffffdf', t: aw ? '#087e87' : '#a33d29' };
  g.save(); g.translate(Math.round(x + 16 * p.dir), Math.round(y - 36 - 7 * lift)); g.globalAlpha = a;
  function bar(i, j, w, h, c) { g.fillStyle = pal[c]; g.fillRect(Math.round(i), Math.round(j), w, h); }
  if (aw) { // 지붕 끝의 작은 종들
    g.save(); g.translate(0, -9);
    for (var side = -1; side <= 1; side += 2) {
      var d = side * 34, z = d + p.dir * swing * 0.56;
      bar(d - 3, 3, 7, 3, 'k'); bar(d - 6, 5, 13, 3, 'k'); bar(d - 8, 6, 17, 3, 'k');
      bar(d - 5, 5, 11, 2, 't'); bar(d - 7, 7, 15, 1, 'g'); bar(d - 2, 4, 5, 1, 'y');
      bar(d, 8, 1, 3, 'g'); bar(z - 3, 10, 7, 6, 'k'); bar(z - 4, 14, 9, 3, 'k');
      bar(z - 2, 11, 5, 4, 'g'); bar(z - 1, 11, 2, 3, 'w'); bar(z - 3, 15, 7, 1, 'y'); bar(z, 17, 1, 2, 'y');
      if (hot && !lite) { bar(z - 7, 12, 2, 3, 'y'); bar(z + 6, 12, 2, 3, 'y'); }
    }
    g.restore();
  }
  var dx = p.dir * swing, cl = dx - p.dir * kick * cos(23 * t) * 0.65;
  bar(cl - 2, 21, 5, 4, 'k'); bar(cl - 1, 22, 3, 2, 'g'); bar(cl - 1, 22, 1, 1, 'w');
  for (var j = 0; j < bellRows.length; j++) {
    var row = bellRows[j];
    for (var i = 0; i < row.length; i++) bar(row[i][0] + dx * j / 21, j, row[i][1], 1, row[i][2]);
  }
  if (!lite && kick > 0.3) {
    for (var h = -1; h <= 1; h += 2) {
      var r = 13 + out(u01(t / 0.35)) * 9;
      g.globalAlpha = a * u01(kick / 2);
      bar(h * r, 12, 1, 5, 'w'); bar(h * (r - 1), 10, 1, 2, 'y'); bar(h * (r - 1), 17, 1, 2, 'y');
      bar(h * (r + 3), 13, 1, 3, 'g');
    }
  }
  g.restore();
} });
kind('bn_wave', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var quiet = V.calmN || V.lite || V.fxK < 1, q = out(u01(f * 1.18)), R = 10 + 44 * q;
  g.save(); g.translate(Math.round(x + p.dir * 16 * (1 - q)), Math.round(y + 2));
  function ripple(r, w, color, alpha) {
    g.fillStyle = color; g.globalAlpha = alpha * (1 - f * f);
    for (var j = -Math.floor(r / 2); j <= r / 2; j++) {
      var d = 4 * j * j, hi = Math.round(Math.sqrt(r * r - d));
      var lo = Math.abs(j) === Math.floor(r / 2) ? 0 : Math.round(Math.sqrt(Math.max(0, (r - w) * (r - w) - d)));
      g.fillRect(-hi, j, hi - lo + 1, 1); g.fillRect(lo, j, hi - lo + 1, 1);
    }
  }
  if (!quiet) ripple(R, p.fin ? 9 : 5, '#ffa01e', 0.34);
  ripple(R, quiet ? 1 : 3, '#ffb526', quiet ? 0.65 : 0.94);
  if (!quiet) {
    ripple(R - 1, 1.6, '#fffcd1', 1);
    ripple(R * 0.77, 1, p.big ? '#8effed' : '#ffed79', 0.82);
    if (p.fin) for (var i = 0; i < 20; i++) {
      var a = i * PI / 10, bx = Math.round(cos(a) * R), by = Math.round(sin(a) * R / 2 - 15 * f);
      g.fillStyle = i % 2 ? '#ffca37' : '#fffde5'; g.fillRect(bx, by - 2, 1, 5); g.fillRect(bx - 1, by, 3, 1);
    }
  }
  g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('bitna', big, { motion: big ? '종을 네 번 울려 마을 깨우기' : '큰 종을 세 번 쳐 물결 퍼뜨리기',
    cast: function (c) {
      var B = start(c, '#ffd84a', 'back'); c.sfx('cle_bell');
      c.bellDir = c.u && c.u.face < 0 ? -1 : 1;
      c.bell = c.fx('bn_bell', { x: c.ux, y: c.uy, dir: c.bellDir, big: big, strike: -1, dur: B[B.length - 1] + 0.8 });
    },
    beat: function (c, i, L) {
      var b = c.bell;
      if (b) { b.x = c.ux; b.y = c.uy; b.strike = b.t; b.fin = L; }
      c.fx('bn_wave', { x: c.ux, y: c.uy, dir: c.bellDir, big: big, fin: L, dur: L ? 0.8 : big ? 0.36 : 0.46 });
      K.G.buzz(c, L ? [80, 40, 150] : 24); var bnP = w4pts(c, 8);      // 둘째 마당: 진동, 맞은 자리의 번쩍임, 끝 박자의 여운
      c.fx('bn_ring', { x: c.ux, y: c.uy, pts: bnP, fin: L, rad: big ? 52 : 44, dur: L ? 2.2 : 0.5 }); if (L) c.flash('#ffd84a', 0.04).stop(0.05);
      c.sfx('cle_bell').shake(L ? 0.3 : 0.1); burstAll(c, ['#ffd84a', '#fff8d8'], 2);
    },
    cancel: function (c) { if (c.bell) c.bell.t = c.bell.dur; } });
});

// ───────── 별하 · 쌍둥이 별과 새벽 별자리 ─────────
(function () {
var blue = ['#16154c','#5046bc','#4694ff','#83efff','#fffff3'],
    gold = ['#431d52','#e25663','#ff9933','#ffe967','#ffffea'];
// 위쪽은 희게, 아래 두 갈래는 그늘지게 깎은 별. 같은 빛깔은 한 줄로 묶어 둔다.
var facets = [];
['0','040','0430','04330','04430','000004443300000','044444443333220',
 '0333444333210','03344433210','043332210','043322210','04332112210',
 '03210001210','010     010','0         0'].forEach(function (s, j) {
  for (var i = 0, k; i < s.length; i = k) {
    for (k = i + 1; s[k] === s[i]; k++) {}
    if (s[i] !== ' ') facets.push([i - (s.length >> 1), j - 7, k - i, +s[i]]);
  }
});
function glint(g, x, y, r, c) {
  g.fillStyle = c; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1);
}
// 지면에 맺힌 두 그림자. 낙하 지점이 조금씩 달라도 물결은 겨눈 두 칸에 함께 번진다.
kind('by_shadow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = env(f, 0.06, 0.22), i, j, h = p.hit.length, s = p.stars;
  var low = V.calmN || V.lite || V.fxK < 1, t = h ? p.t - p.hit[h - 1] : 0, last = h === s.length;
  g.save(); g.translate(Math.round(x), Math.round(y + 4));
  g.globalAlpha = a * 0.55;
  for (j = -9; j <= 9; j++) {
    var d = Math.round(34 * Math.sqrt(1 - j * j / 91));
    g.fillStyle = j < -5 ? '#352b84' : j < 2 ? '#131348' : j < 7 ? '#252063' : '#6b378c';
    g.fillRect(-d, 2 * j, 2 * d, 2);
  }
  if (!low) for (i = 0; i < 22; i++) {
    var b = i * 2.4, r = 7 + 24 * hs(i, 3);
    g.globalAlpha = a * (0.6 + 0.3 * sin(8 * p.t + i));
    glint(g, Math.round(cos(b) * r), Math.round(sin(b) * r * 0.55), i % 5 ? 0 : 1, blue[3]);
  }
  for (i = 0; i < s.length; i++) {
    var v = s[i];
    if (h > v[4]) continue;
    g.globalAlpha = a; star(g, v[0], v[1] - 4, p.big ? 5 : 8, v[4] === s.length - 1 ? gold[3] : blue[3]);
    star(g, v[0], v[1] - 4, p.big ? 4 : 7, '#171133');
  }
  if (h && !V.calmN) {
    var q = u01(t / (last ? 0.55 : 0.24)), col = last ? gold : blue;
    r = 6 + 28 * out(q);
    for (j = -Math.floor(r / 2); j <= r / 2; j++) {
      d = Math.round(Math.sqrt(r * r - j * j * 4));
      var w = Math.min(d, Math.round((last ? 5 : 3) * (1 - q) + 1 + 8 / (d + 1)));
      g.globalAlpha = a * (1 - q * q); g.fillStyle = col[2];
      g.fillRect(-d, j, w, 1); g.fillRect(d - w, j, w, 1);
      if (!low) { g.fillStyle = col[4]; g.fillRect(-d, j, 1, 1); g.fillRect(d, j, 1, 1); }
    }
  }
  g.restore();
} });
// 하늘에서 잇던 선을 끊지 않고 양끝부터 떨어뜨린다. 마지막 가운데 별이 닿을 때 다섯 개가 함께 켜진다.
kind('by_star', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, low = calm || V.lite || V.fxK < 1, a = env(f, 0.05, 0.19);
  var s = p.stars, n = s.length, fin = p.hit[n - 1], done = fin != null, i, j, u, v, k, d, m, pts = [];
  g.save(); g.translate(Math.round(x), Math.round(y));
  for (i = 0; i < n; i++) {
    v = s[i]; k = v[4];
    d = p.hit[k] == null ? u01(1 - (p.delay + p.beats[k] - p.t) / 0.36) : 1;
    var h = calm ? 0 : 1 - d * d;
    pts.push([Math.round(v[0] + v[2] * h), Math.round(v[1] - v[3] * h), d]);
  }
  if (p.big) {
    g.globalAlpha = a * (done ? 1 : 0.78);
    g.lineJoin = 'round';
    stroke(g, done ? gold[2] : blue[0], 2, pts);
    stroke(g, done ? gold[4] : blue[3], done ? 1 : 0.8, pts);
  }
  for (i = 0; i < n; i++) {
    v = s[i]; k = v[4]; d = pts[i][2];
    var hot = k === n - 1, c = hot || (done && p.big) ? gold : blue;
    var age = p.hit[k] == null ? -1 : p.t - p.hit[k], sx = pts[i][0], sy = pts[i][1];
    if (!calm && d > 0 && age < 0.13) {
      var len = Math.round((hot ? 45 : 34) * d), step = low ? 3 : 2;
      for (j = 0; j < len; j += step) {
        u = 1 - j / len;
        var dx = sx + Math.round(j * v[2] / v[3]), dy = sy - j;
        var w = 1 + Math.round((hot ? 5 : 3) * u);
        g.globalAlpha = a * (1 - u01(age / 0.13)) * u;
        g.fillStyle = c[1]; g.fillRect(dx - w, dy, 2 * w + 1, step);
        g.fillStyle = c[u > 0.65 ? 4 : 3]; g.fillRect(dx - (w >> 1), dy, w, step);
        if (!low && j % 6 === 2) glint(g, dx + (j % 4 ? -1 : 1) * (w + 2), dy, 1, c[3]);
      }
    }
    if (!low && (age < 0.2 || done)) {
      var flare = hot ? 11 : 8;
      g.globalAlpha = a * 0.17; ob(g, sx, sy, flare, flare, c[2]);
      g.globalAlpha = a * 0.5; glint(g, sx, sy, flare, c[3]);
    }
    if (!calm && age >= 0 && age < (hot ? 0.6 : 0.31)) {
      var q = age / (hot ? 0.6 : 0.31), reach = out(q) * (hot ? 32 : 16);
      g.globalAlpha = a * (1 - q);
      glint(g, sx, sy, Math.round(reach), c[3]);
      for (j = 0; j < (low ? 4 : hot ? 16 : 7); j++) {
        var b = j * 2.4, r = reach * (0.5 + 0.55 * hs(j, k));
        dx = sx + Math.round(cos(b) * r); dy = sy + Math.round(sin(b) * r * 0.62 - 42 * q * (1 - q));
        glint(g, dx, dy, j % 3 ? 1 : 2, c[j % 2 ? 3 : 4]);
      }
    }
    g.globalAlpha = a;
    m = calm ? 0.65 : age < 0 ? (hot ? 1 : 0.68) + d * 0.28 :
      (done && p.big ? 0.7 : hot ? 0.8 : 0.47) + (hot ? 1 : 0.55) * (1 - out(age / 0.5));
    if (!calm && done && p.big && !hot) {
      var pulse = u01((p.t - fin - Math.abs(i - 2) * 0.08) / 0.32);
      m += 0.26 * sin(PI * pulse);
    }
    if (low && !hot) {
      star(g, sx, sy, 5, c[0]); star(g, sx, sy, 4, c[3]); glint(g, sx, sy, 1, c[4]);
    } else {
      g.save(); g.translate(sx, sy); g.scale(m, m);
      for (j = 0; j < facets.length; j++) {
        u = facets[j]; g.fillStyle = c[u[3]]; g.fillRect(u[0], u[1], u[2], 1);
      }
      g.restore();
    }
  }
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('byeol', big)];
  // 바닥 자리, 하늘까지의 거리, 떨어지는 차례. 칸 가운데를 기준으로 한 번만 더한다.
  var stars = big ? [[-26,-4,-6,40,0],[-13,10,-3,40,2],[0,-5,0,44,4],[13,10,3,40,3],[26,-4,6,40,1]] : [[-6,3,-23,38,0],[6,6,-21,52,1]];
  K.reg('byeol', big, { motion: big ? '별 다섯이 별자리로 떨어지기' : '쌍둥이 별을 차례로 떨어뜨리기',
    cast: function (c) {
      start(c, '#fff0a0', 'rise'); c.sfx('star');
      var hit = c.starHits = [], dur = S.fall.delay + S.beats[S.beats.length - 1] + 0.8;
      c.night = c.fx('by_shadow', { x: c.cx, y: c.cy, hit: hit, stars: stars, big: big, dur: dur });
      c.sky = c.fx('by_star', { x: c.cx, y: c.cy, hit: hit, stars: stars, big: big, dur: dur, beats: S.beats, delay: S.fall.delay });
    },
    beat: function (c, i, L) {
      var p = c.sky || c.night;
      if (p) c.starHits[i] = p.t;
      K.G.buzz(c, L ? [80, 40, 150] : 26); var byP = w4pts(c, 8);      // 둘째 마당: 진동, 맞은 자리의 번쩍임, 끝 박자의 여운
      if (L) { c.fx('by_after', { x: c.cx, y: c.cy, rad: big ? 48 : 38, pts: byP, dur: 2.3 }); c.boom('quakeHit').flash('#fff0a0', 0.04).stop(0.06); } else if (byP.length) c.fx('by_pop', { x: c.cx, y: c.cy, pts: byP, dur: 0.4 });
      c.boom(L ? 'slam' : 'star').shake(L ? (big ? 0.4 : 0.32) : 0.14);
      if (!c.calm) burstAll(c, ['#fff0a0', '#a8c8ff'], 3);
    },
    cancel: function (c) { if (c.sky) c.sky.t = c.sky.dur; if (c.night) c.night.t = c.night.dur; } });
});
})();

// ───────── 조니 · 하늘에 뜬 불붙은 사람과 사방으로 떨어지는 불덩이 ─────────
//   둘째 마당 다듬기: 떠오른 몸은 일렁이는 세 겹의 불꽃과 빛 덩이로, 발밑은 달아오른다 (jo_fly). 불덩이는 빛줄기를 끌며 떨어져
//   자리마다 작게 터지고 그을린다 (jo_ball). 각성의 끝 박자는 빛이 한 점에 모였다가 크게 터져 불기둥과 고리, 연기가 남는다 (jo_nova). 붓은 K.G
// 둘째 마당 다시 그리기: 흰 덩어리를 걷는다. 불덩이는 어두운 테 · 주황 · 노란 속의 눈물 꼴에 연기 꼬리를 달고 (joBall), 떨어진 자리에 작은 불기둥이 서고 그을린 테가 남는다.
//   떠오른 몸 둘레에는 불의 고리가 돈다. 초신성은 흰 빛 대신 검붉은 테 · 주황 · 노랑의 해 원반이 부풀었다 터지고 불기둥이 화면 위까지 솟는다. 맞은 적은 몸에 불이 붙는다
function joBall(g, x, y, an, s, a) { if (!(a > 0)) return; fr(g, x, y, an, function () { g.globalAlpha = a; poly(g, [[-s * 2.6, 0], [-s * 0.6, -s * 1.1], [s * 0.7, -s * 0.9], [s * 1.2, 0], [s * 0.7, s * 0.9], [-s * 0.6, s * 1.1]], '#7a1408'); poly(g, [[-s * 2.1, 0], [-s * 0.5, -s * 0.84], [s * 0.6, -s * 0.68], [s * 0.96, 0], [s * 0.6, s * 0.68], [-s * 0.5, s * 0.84]], '#ff7a1a'); poly(g, [[-s * 1.2, 0], [-s * 0.2, -s * 0.5], [s * 0.5, -s * 0.38], [s * 0.7, 0], [s * 0.5, s * 0.38], [-s * 0.2, s * 0.5]], '#ffd060'); ob(g, s * 0.3, 0, s * 0.3, s * 0.26, '#fff4c0'); }); }
kind('jo_fly', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 0.4), hy = y - 30 - out(u01(el / 0.35)) * 16, t = V.calmN ? 0 : time;
  G.soft(g, x, y + 5, 26, '#1c0c06', a * 0.55, 0.5); G.glow(g, x, y + 4, 22, '#ff7a1a', a * (0.3 + 0.1 * sin(t * 9)), 0.5); G.shadow(g, x, y + 3, 8, 0.3 * a);
  G.glow(g, x, hy, 24, '#ff7a1a', a * 0.5); if (!V.calmN) { G.fire(g, x, hy + 12, 17, 36, t, 3, a); var fi; for (fi = 0; fi < 6; fi++) { var fan = t * 5 + fi * PI2 / 6; joBall(g, x + cos(fan) * 15, hy + 4 + sin(fan) * 5, fan + PI / 2, 2.2, a * (sin(fan) > 0 ? 1 : 0.5)); } } G.glow(g, x, hy + 2, 6, '#ffd060', a);      // 몸 둘레를 도는 불의 고리
  if (!w4low(V)) G.embers(g, x, hy + 10, 26, 40, t, 5, '#ffb03a', 6, a * 0.9); } });
kind('jo_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V);
  p.pts.forEach(function (q, j) { var tx = q[0] * 16 + 8, ty = q[1] * 16 + 2, d = el - j * 0.05, u = u01(d / 0.24), u0 = Math.max(0, u - 0.4), h = d - 0.24; if (d <= 0) return;
    function P(k) { return [x + (tx - x) * k, y - 46 + (ty - y + 46) * k - sin(PI * k) * 12]; }
    if (u < 1) { var A = P(u0), B = P(u), C2 = P(Math.max(0, u - 0.05)); if (!V.calmN) { G.streak(g, A[0], A[1], B[0], B[1], 3, '#c8200c', 0.5); G.puff(g, A[0], A[1], 0.5, j + 2, '#4a3a34', 0.35, { n: 2, r: 5, s: 4, rise: 4 }); } joBall(g, B[0], B[1], Math.atan2(B[1] - C2[1], B[0] - C2[0]), 3.6, 1); return; }
    var cool = u01((h - 0.3) / (p.dur - 0.54)); G.soft(g, tx, ty + 4, 13, '#1c0c06', (1 - cool) * 0.6, 0.5);
    g.save(); g.globalAlpha = (1 - cool) * 0.7; g.strokeStyle = '#140a06'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(tx, ty + 5, 8, 4, 0, 0, PI2); g.stroke(); g.restore();      // 그을린 테
    if (h < 0.6) { var hq = h / 0.6; G.ring(g, tx, ty + 5, 4 + 14 * out(hq), '#ff8a2a', (1 - hq) * 0.9, { w: 2.2 * (1 - hq) + 0.6, sq: 0.5 }); if (!V.calmN) { G.pillar(g, tx, ty + 5, 5 * (1 - hq), 40, '#ff7a1a', (1 - hq) * 0.6); G.fire(g, tx, ty + 4, 12, 22 * (1 - hq * hq) + 3, time, j + 2, 1 - hq * hq); } }
    if (!low && cool < 1) G.embers(g, tx, ty + 2, 14, 20, time, j + 4, '#ff8a2a', 3, (1 - cool) * 0.8); }); } });
kind('jo_nova', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V), pre = p.pre, b = el - pre, q, i, an, R = 58, hy = y - 40;
  if (b < 0) { q = u01(el / pre); if (!V.calmN) { G.lines(g, x, hy, 14 + 40 * (1 - q), 26 + 60 * (1 - q), 12, 4, '#ffe0a0', q * 0.8); G.ring(g, x, hy, 50 * (1 - q) + 6, '#ff7a1a', q * 0.8, { w: 2, sq: 1 }); } G.orb(g, x, hy, 3 + 7 * q, '#ffe0a0', 1); return; }      // 불을 한 점에 모은다
  var cool = u01((b - 0.6) / (p.dur - pre - 0.6)), a = 1 - cool * cool; y += 4;
  G.soft(g, x, y, R * 1.3, '#1c0c06', a * 0.65, 0.5); G.crack(g, x, y - 4, R * 0.8 * (V.calmN ? 1 : out(b / 0.14)), 8, a * 0.9, cool < 0.8 ? '#ff6a1a' : null);
  if (b < 0.6 && !V.calmN) { q = b / 0.6; var sr = 34 * out(q * 1.6) * (1 + 0.3 * q), sy2 = hy + 30 * q; g.save(); g.globalAlpha = 1 - q * q; ob(g, x, sy2, sr + 3, sr + 3, '#7a1408'); ob(g, x, sy2, sr, sr, '#ff6a1a'); ob(g, x - sr * 0.1, sy2 - sr * 0.1, sr * 0.72, sr * 0.72, '#ffa030'); ob(g, x - sr * 0.2, sy2 - sr * 0.2, sr * 0.4, sr * 0.4, '#ffd060'); g.restore(); for (i = 0; i < (low ? 6 : 12); i++) { an = i / 12 * PI2 + q; G.fire(g, x + cos(an) * sr, sy2 + sin(an) * sr + 4, 7, 16 * (1 - q), time, i, 1 - q); }      // 부풀었다 터지는 해 원반과 가장자리의 불꽃
    G.pillar(g, x, y, 18 * (1 - q * 0.5), 200 * out(q * 2.4), '#ff6a1a', (1 - q * q) * 0.8); G.pillar(g, x, y, 8, 190 * out(q * 2.4), '#ffd060', (1 - q) * 0.8); }
  q = u01(b / 0.55); G.ring(g, x, y, 10 + R * 1.25 * out(q), '#ffb03a', (1 - q) * 0.95, { w: 4.4 * (1 - q) + 1, sq: 0.5 });
  q = u01((b - 0.09) / 0.55); if (q > 0) G.ring(g, x, y, 8 + R * 0.85 * out(q), '#ffe0a0', (1 - q) * 0.8, { w: 2.2, sq: 0.5 });
  (p.pts || []).forEach(function (bb, k) { var bh = u01(b / 0.9); if (bh >= 1 || V.calmN) return; G.fire(g, bb[0], bb[1] + 3, 7, 18 * (1 - bh * bh) + 3, time, k + 2, 1 - bh * bh); G.ring(g, bb[0], bb[1] + 4, 4 + 11 * out(bh), '#ff8a2a', (1 - bh) * 0.8, { w: 1.6, sq: 0.5 }); });      // 맞은 적: 몸에 붙는 불
  q = u01((b - 0.3) / (p.dur - pre - 0.3)); if (q > 0 && !V.calmN) for (i = 0; i < (low ? 3 : 6); i++) { an = i / 6 * PI2 + 0.4; G.puff(g, x + cos(an) * 36, y - 2 + sin(an) * 18, q, i * 3 + 1, '#4a3a34', 0.45, { n: 3, r: 13, s: 9, rise: 24 }); }
  if (!low) G.embers(g, x, y, R * 1.8, 34, time, 6, '#ff8a3a', 12, a * 0.9); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('johnny', big)].beats, n = B.length, pre = big ? Math.min(0.4, B[n - 1] - B[n - 2] - 0.05) : 0;
  K.reg('johnny', big, { motion: big ? '불덩이 열을 퍼붓고 한 점에서 터뜨리기' : '불붙어 떠올라 불덩이 쏟기',
    cast: function (c) { start(c, '#ff7a1a', 'rise'); c.sfx('fire'); c.joAll = [c.fx('jo_fly', { x: c.ux, y: c.uy, dur: B[n - 1] + 0.7 }), c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '불이야!', s: c.dx < -0.01 ? -1 : 1, c: ['#3a0a06', '#fff4e0', '#c8281a'], dur: 0.7 })]; K.G.buzz(c, 12);
      if (big) c.at(B[n - 1] - pre, function (c2) { if (c.joOff) return; c.joN = c2.fx('jo_nova', { x: c.ux, y: c.uy, pre: pre, dur: pre + 2.6 }); c.joAll.push(c.joN); c2.sfx('charge'); }); },
    cancel: function (c) { c.joOff = true; (c.joAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var P = []; c.hits(function (tx, ty) { P.push([tx, ty]); }, 6);
      if (big && L) { if (c.joN) c.joN.pts = w4pts(c, 8); c.boom('fireRoar').boom('quakeHit').shake(0.45).stop(0.08).flash('#ff7a1a', 0.06); K.G.buzz(c, [80, 40, 150]); }
      else { if (P.length) c.fx('jo_ball', { x: c.ux, y: c.uy, pts: P.slice(0, L ? 4 : 2), dur: L ? 2 : 1.4, d: -0.24 }); c.sfx('fire').shake(L ? 0.3 : 0.12).stop(L ? 0.05 : 0.02); K.G.buzz(c, L ? [70, 40, 130] : 24); if (L) c.boom('boom').flash('#ff7a1a', 0.04); }
      burstAll(c, ['#ffb03a', '#ff5a1a'], 2); } });
});

// ───────── 벤 그림 · 두 팔 벌려 버티는 바위 몸에 차오르는 빛, 끝에 내려찍기 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 3초 동안 버티는 기술이라 「힘이 쌓이는 것」이 보여야 한다.
//   차례: 둘레에 주황 바위 판이 하나씩 솟아 낮은 담을 두른다 (th_glow: 바위 판의 금이 차오를수록 밝아지고, 발밑의 금이 바깥으로 번진다, 빛 알갱이가 몸으로 빨려 든다)
//   → 끝 무렵 머리 위로 큰 바위 주먹 둘이 들려 떨린다 → 두 주먹이 내려찍히고 (th_slam) 바위 판이 밖으로 쓰러지며 땅이 갈라진다 → 달아오른 금이 식고 박힌 주먹 자국 둘이 남는다
function thRock(g, x, y, w, h, lit, a, seed) { if (!(a > 0) || h < 1) return; g.save(); g.globalAlpha = a; poly(g, [[x - w - 1.2, y + 1], [x - w * 0.8 - 1.2, y - h * 0.8], [x - w * 0.2, y - h - 1.4], [x + w * 0.7 + 1.2, y - h * 0.86], [x + w + 1.2, y + 1]], '#2a1408'); poly(g, [[x - w, y], [x - w * 0.8, y - h * 0.78], [x - w * 0.2, y - h], [x + w * 0.7, y - h * 0.84], [x + w, y]], '#c8743a'); poly(g, [[x - w, y], [x - w * 0.8, y - h * 0.78], [x - w * 0.2, y - h], [x - w * 0.1, y - h * 0.5], [x - w * 0.5, y]], '#e89a5a'); poly(g, [[x + w * 0.3, y], [x + w * 0.4, y - h * 0.6], [x + w * 0.7, y - h * 0.84], [x + w, y]], '#8a4a20');
  g.strokeStyle = '#2a1408'; g.lineWidth = 1; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w * 0.1, y - h * 0.9); g.lineTo(x + w * 0.1 * (hs(1, seed) - 0.5) * 4, y - h * 0.5); g.lineTo(x - w * 0.2, y - h * 0.1); g.stroke(); if (lit > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * lit; g.strokeStyle = '#ffd060'; g.lineWidth = 1.4; g.stroke(); } g.restore(); }      // 바위 판 하나: 어두운 테, 주황 면, 밝은 면과 그늘진 면, 빛이 새는 금
function thFist(g, x, y, s, lit, a) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.globalAlpha = a; poly(g, [[-s * 1.1, -s * 0.8], [-s * 0.4, -s * 1.15], [s * 0.7, -s * 1.1], [s * 1.15, -s * 0.3], [s, s * 0.8], [-s * 0.9, s * 0.9], [-s * 1.2, 0]], '#2a1408'); poly(g, [[-s * 0.95, -s * 0.68], [-s * 0.36, -s], [s * 0.6, -s * 0.94], [s, -s * 0.26], [s * 0.86, s * 0.66], [-s * 0.78, s * 0.74], [-s * 1.02, 0]], '#c8743a'); poly(g, [[-s * 0.95, -s * 0.68], [-s * 0.36, -s], [s * 0.6, -s * 0.94], [s * 0.3, -s * 0.5], [-s * 0.7, -s * 0.3]], '#e89a5a');
  g.strokeStyle = '#2a1408'; g.lineWidth = 1.2; g.lineCap = 'round'; for (var i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * s * 0.5 - s * 0.1, s * 0.74); g.lineTo(i * s * 0.5, s * 0.1); g.stroke(); } g.beginPath(); g.moveTo(-s * 0.8, s * 0.1); g.lineTo(s * 0.9, s * 0.05); g.stroke();      // 손가락 마디
  if (lit > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * lit; g.strokeStyle = '#ffd060'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-s * 0.8, s * 0.1); g.lineTo(s * 0.9, s * 0.05); g.stroke(); } g.restore(); }      // 바위 주먹 하나
kind('th_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, o = at(V, p), a = env(f, 0.03, 0.03), fill = u01(f / 0.9), i, n = w4low(V) ? 5 : 8, t = V.calmN ? 0 : time, R = 24;
  G.soft(g, o[0], o[1] + 5, 28, '#1c1008', a * 0.55, 0.5); G.glow(g, o[0], o[1] - 6, 14 + fill * 10, '#ffb03a', a * (0.12 + fill * 0.4));
  g.save(); g.globalAlpha = a; g.lineCap = 'round'; for (i = 0; i < 6; i++) { var ca = i / 6 * PI2 + 0.3, cl = (6 + 17 * fill) * (0.7 + 0.3 * hs(i, 3)); g.strokeStyle = '#1c0c06'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(o[0], o[1] + 6); g.lineTo(o[0] + cos(ca) * cl * 0.5 + 2, o[1] + 6 + sin(ca) * cl * 0.28 + 1); g.lineTo(o[0] + cos(ca) * cl, o[1] + 6 + sin(ca) * cl * 0.5); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ff9a2a'; g.lineWidth = 0.6; g.globalAlpha = a * (0.2 + 0.5 * fill); g.stroke(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; } g.restore();      // 발밑에서 바깥으로 번지는 달아오른 금
  for (i = 0; i < n; i++) { var an = i / n * PI2 + 0.2, back = sin(an) < 0; if (!back) continue; var up = out(u01(f * 9 - i * 0.35)); thRock(g, o[0] + cos(an) * R, o[1] + 5 + sin(an) * R * 0.5, 4.4, 9 * up, fill, a, i); }      // 뒤쪽 바위 판
  if (!V.calmN) for (i = 0; i < 5; i++) { var q = (t * 0.8 + i / 5) % 1, ma = i * 1.3 + t * 0.4; G.glow(g, o[0] + cos(ma) * 34 * (1 - q), o[1] - 6 + sin(ma) * 18 * (1 - q), 2.4, '#ffd060', a * sin(PI * q) * (0.4 + 0.6 * fill)); }      // 몸으로 빨려 드는 빛 알갱이
  for (i = 0; i < n; i++) { var an2 = i / n * PI2 + 0.2; if (sin(an2) < 0) continue; var up2 = out(u01(f * 9 - i * 0.35)); thRock(g, o[0] + cos(an2) * R, o[1] + 6 + sin(an2) * R * 0.5, 4.4, 6 * up2, fill, a, i); }      // 앞쪽 바위 판 (쓰는 이를 가리지 않게 낮다)
  if (f > 0.72) { var ra = u01((f - 0.72) / 0.12), sh = V.calmN ? 0 : sin(t * 40) * 1.2 * u01((f - 0.84) / 0.16), fy = o[1] - 27 - 7 * out(ra), k; for (k = -1; k <= 1; k += 2) thFist(g, o[0] + k * 8.6 + sh * k, fy, 6.6, fill, a * ra); G.glow(g, o[0], fy, 18, '#ffb03a', a * ra * 0.4); } } });      // 끝 무렵: 머리 위로 들린 바위 주먹 둘
kind('th_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V), o = at(V, p), R = p.big ? 50 : 42, cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, tail = 1 - u01((el - (p.dur - 0.6)) / 0.6), q, i, an, k; if (p.px == null) { p.px = o[0]; p.py = o[1]; } x = p.px; y = p.py + 4;
  G.soft(g, x, y, R * 1.3, '#1c1008', a * 0.65, 0.5); G.crack(g, x, y - 4, R * (V.calmN ? 1 : out(el / 0.14)), 6, a, cool < 0.8 ? (cool < 0.3 ? '#ffd060' : '#ff8a2a') : null);
  q = u01(el / 0.5); G.ring(g, x, y, 8 + R * 1.25 * out(q), '#ffb03a', (1 - q) * 0.95, { w: 4.6 * (1 - q) + 1, sq: 0.5 });
  q = u01((el - 0.09) / 0.5); if (q > 0 && q < 1) G.ring(g, x, y, 6 + R * 0.8 * out(q), '#ff8a2a', (1 - q) * 0.7, { w: 2.2, sq: 0.5 });
  var n = low ? 6 : 10, fall = out(u01(el / 0.3)); for (i = 0; i < n; i++) { an = i / n * PI2 + 0.2; var rr = 24 + (R * 0.8 - 24) * fall, hh = (8 - 4 * fall); thRock(g, x + cos(an) * rr, y + 1 + sin(an) * rr * 0.5 - 8 * sin(PI * u01(el / 0.3)), 4.4, hh, 1 - cool, tail, i); }      // 밖으로 튕겨 쓰러지는 바위 판
  var dn = V.calmN ? 1 : Math.pow(u01(el / 0.08), 2); for (k = -1; k <= 1; k += 2) thFist(g, x + k * 10, y - 3 - 34 * (1 - dn), p.big ? 8.4 : 7.2, 1 - cool, tail * (1 - u01((el - 1.2) / 0.8)));      // 내려찍힌 두 주먹
  for (k = -1; k <= 1; k += 2) { g.save(); g.globalAlpha = tail * 0.8; ob(g, x + k * 11, y + 3, 8, 3.6, '#1c0c06'); g.restore(); }      // 주먹 자국
  if (el < 0.3 && !V.calmN) { q = el / 0.3; G.pillar(g, x, y, 12 * (1 - q), p.big ? 130 : 100, '#ffb03a', (1 - q) * 0.6); }
  if (!low && el < 0.8) G.debris(g, x, y, el / 0.8, 9, '#c8743a', { n: 10, r: 44, h: 34, s: 3.2, dark: '#3a1a0a' });
  q = u01((el - 0.03) / 0.6); if (q > 0 && q < 1 && !V.calmN) for (i = 0; i < (low ? 3 : 6); i++) { an = i / 6 * PI2 + 0.5; G.dust(g, x + cos(an) * R * (0.5 + 0.4 * out(q)), y + 2 + sin(an) * R * (0.5 + 0.4 * out(q)) * 0.5, q, i * 4 + 5, 0.5 * (1 - q * q), false); }      // 낮은 먼지는 0.6초 안에 걷힌다
  if (!low) G.embers(g, x, y, R * 1.4, 30, time, 4, '#ffb03a', 8, a * (1 - cool) * 0.9); } });
[false, true].forEach(function (big) {
  K.reg('thing', big, { motion: big ? '돌 몸으로 버텼다가 크게 내려찍기' : '두 팔 벌려 받아 두었다 내려찍기',
    cast: function (c) { start(c, '#ffb03a', 'rise'); c.sfx('shout'); c.ring(c.ux, c.uy + 0.3, 40, '#ffb03a', { dur: 0.5, w: 2 }); K.G.buzz(c, 14); },
    beat: function (c) { c.sfx('shieldSlam').shake(0.16); K.G.buzz(c, 24); c.hits(function (tx, ty) { c.burst(tx, ty - 0.6, ['#ffe0a0'], 1, { spd: 10, up: 10, life: 0.4 }); c.ring(tx, ty + 0.2, 12, '#ffb03a', { dur: 0.4, w: 1.4 }); }, 6);
      c.at(2.98, function (c2) { var w = c.V.vu[c.u.id]; if (!w || w.gone || c.u.dead) return; c2.fx('th_slam', { x: w.x, y: w.y, tid: c.u.id, lx: w.x, ly: w.y, big: big, dur: 2.6 }); c2.boom('quakeHit').sfx('slam').shake(big ? 0.45 : 0.36).stop(0.08).flash('#ffb03a', 0.05); K.G.buzz(c, [80, 40, 150]); }); } });
});

// ───────── 수 스톰 · 거의 투명한 방울과 무지개빛 출렁임 ─────────
//   둘째 마당 다듬기: 방울은 옅은 속빛 · 무지갯빛 테 · 흰 반짝임의 세 겹으로 출렁이고, 발밑에 옅은 빛이 깔린다.
//   터질 때 고리와 빛방울이 퍼졌다가 몸으로 스며들고 잔빛이 천천히 가라앉는다 (su_bubble). 쓰는 이에게서 물결이 퍼진다. 붓은 K.G
kind('su_bubble', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, o = at(V, p), hold = p.hold, pop = el - hold, a = Math.min(1, el / 0.2), w = V.calmN ? 0 : sin(time * 4 + p.seed) * 1.2, hue = (time * 60 + p.seed * 40) % 360, cy = o[1] - 10, rx = 12.5 + w + (p.big ? 2 : 0), ry = 14.5 - w + (p.big ? 2 : 0), grow = V.calmN ? 1 : G.back(u01(el / 0.25)), i;
  if (pop <= 0) { G.pool(g, o[0], o[1] + 2, 12, '#c8e8ff', a * 0.5);
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(o[0], cy); g.scale(grow, grow);
    g.globalAlpha = a * 0.13; ob(g, 0, 0, rx, ry, '#c8e8ff');
    g.lineWidth = p.big ? 2 : 1.3; g.globalAlpha = a * 0.75; g.strokeStyle = 'hsl(' + hue.toFixed(0) + ',85%,78%)'; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, PI2); g.stroke();
    g.globalAlpha = a * 0.5; g.strokeStyle = 'hsl(' + ((hue + 120) % 360).toFixed(0) + ',85%,80%)'; g.lineWidth = 0.9; g.beginPath(); g.ellipse(0, 0, rx - 2, ry - 2, 0, 0.6, 2.4); g.stroke();
    g.globalAlpha = a * 0.9; g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 0, rx - 3, ry - 3, 0, -2.5, -1.7); g.stroke(); ob(g, rx * 0.45, -ry * 0.5, 1.3, 1.3, '#ffffff'); g.restore();
    return; }
  var q = u01(pop / 0.5); G.ring(g, o[0], cy, 10 + 16 * out(q), '#ffffff', (1 - q) * 0.9, { w: 2, sq: 1 });
  if (!V.calmN) for (i = 0; i < 8; i++) { var an = i * PI / 4 + p.seed, out2 = q < 0.4 ? out(q / 0.4) : 1 - out((q - 0.4) / 0.6), r = 6 + 18 * out2; G.glow(g, o[0] + cos(an) * r, cy + sin(an) * r, 2.6, i % 2 ? '#ffffff' : '#c8e8ff', 1 - q * 0.4); }      // 퍼졌다가 몸으로 스며드는 빛
  q = u01(pop / (p.dur - hold)); G.glow(g, o[0], cy, 16, '#eaffff', (1 - q) * 0.5); if (q < 0.5) G.flare(g, o[0], cy - 4, 9, '#ffffff', 1 - q * 2, 0.3); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('sue', big)].beats;
  K.reg('sue', big, { motion: big ? '두꺼운 방울로 식구를 감싸기' : '투명한 방울로 아군을 감싸기',
    cast: function (c) { start(c, '#c8e8ff', 'rise'); c.sfx('magic'); c.ring(c.ux, c.uy + 0.2, 56, '#c8e8ff', { dur: 0.7, w: 2 }); K.G.buzz(c, 12); },
    beat: function (c, i) { if (!i) { c.who(true, function (x, y, n, u) { c.fx('su_bubble', { x: x, y: y, tid: u && u.id, lx: x, ly: y, seed: n, big: big, hold: B[1] - B[0], dur: B[1] - B[0] + 1.1 }); }, 8); K.G.buzz(c, 20); c.sfx('shieldUp'); }
      else { c.sfx('heal').sfx('star'); K.G.buzz(c, [30, 40, 60]); c.who(true, function (x, y) { c.burst(x, y - 0.6, ['#c8e8ff', '#ffffff'], c.lite ? 1 : 3, { spd: 10, up: 16, life: 0.5 }); }, 8); } } });
});

// ───────── 리드 · 고무줄처럼 늘어난 팔에 감겨 묶인 적 다발 ─────────
//   둘째 마당 다듬기: 겨눈 자리에 푸른 고리가 깔리고 (rd_mark), 팔은 짙은 테 · 푸른 몸 · 밝은 줄의 세 겹으로 늘어나 끝에 손이 달린다 (rd_arm).
//   묶는 박자에 다발이 조여지며 번쩍이고, 각성은 큰 주먹이 내려찍어 땅이 갈라지고 흙먼지가 천천히 걷힌다 (rd_bind). 붓은 K.G
function rdRope(g, P, w) { g.lineCap = 'round'; g.lineJoin = 'round'; [['#0a1a3a', w + 2], ['#3a7aff', w], ['#a8c8ff', w * 0.32]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1] - (k === 2 ? w * 0.25 : 0)); }); g.stroke(); }); }
kind('rd_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, a = env(f, 0.08, 0.25), R = 38 * (V.calmN ? 1 : G.back(u01(f * p.dur / 0.3))); y += 4; G.soft(g, x, y, R * 1.3, '#0a1224', a * 0.5, 0.5); G.glow(g, x, y, R, '#3a7aff', a * 0.18, 0.5); G.ring(g, x, y, R, '#3a7aff', a * 0.8, { w: 1.8, sq: 0.5 }); if (!V.calmN) G.lines(g, x, y, R * (1.1 - 0.5 * ((f * 5) % 1)), R * (1.4 - 0.5 * ((f * 5) % 1)), 8, 3, '#a8c8ff', a * 0.4, 0.5); } });
kind('rd_arm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, tx = p.tx * 16 + 8, ty = p.ty * 16 - 4, ext = out(u01(el / 0.35)), a = Math.min(1, (p.dur - el) / 0.3), ex = x + (tx - x) * ext, ey = y - 12 + (ty - y + 12) * ext - sin(PI * ext) * 14, i, wrap = u01((el - 0.35) / 0.3), P = [], n = 12, tight = u01((el - p.bind) / 0.15);
  for (i = 0; i <= n; i++) { var q = i / n, mx = (x + ex) / 2, my = Math.min(y, ey) - 22; P.push([(1 - q) * (1 - q) * x + 2 * q * (1 - q) * mx + q * q * ex, (1 - q) * (1 - q) * (y - 12) + 2 * q * (1 - q) * my + q * q * ey + (V.calmN ? 0 : sin(q * 9 + time * 8) * 1.2 * (1 - tight))]); }
  g.save(); g.globalAlpha = a; rdRope(g, P, 3.4);
  if (wrap > 0) for (i = 0; i < 3; i++) { var C = [], rr = 19 * (1 - wrap * 0.35) * (1 - 0.28 * tight), k; for (k = 0; k <= 16 * Math.min(1, wrap * 1.2); k++) { var an = k / 16 * PI2 + i; C.push([tx + cos(an) * rr, ty - i * 5 + 3 + sin(an) * 5.4]); } if (C.length > 1) rdRope(g, C, 2.8); }      // 다발을 감는 팔
  else { ob(g, ex, ey, 5.2, 4.6, '#0a1a3a'); ob(g, ex, ey, 4, 3.5, '#3a7aff'); ob(g, ex - 1, ey - 1, 1.8, 1.3, '#a8c8ff'); }      // 손
  g.restore(); } });
kind('rd_bind', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V), q, i, an, cool = u01((el - 0.5) / (p.dur - 0.5)); y += 4;
  q = u01(el / 0.5); G.ring(g, x, y, 8 + (p.slam ? 52 : 36) * out(q), p.slam ? '#a8c8ff' : '#3a7aff', (1 - q) * 0.95, { w: 3.6 * (1 - q) + 0.8, sq: 0.5 });
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.45), j; if (h >= 1 || V.calmN) return; g.save(); g.lineCap = 'round'; for (j = -1; j <= 1; j += 2) { var sq2 = 10 - 5 * out(u01(h * 3)) + 3 * h; [['#0a1a3a', 3.4, 0.8], ['#3a7aff', 2, 1], ['#a8c8ff', 0.7, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - h * h) * C[2]; g.beginPath(); g.arc(b[0] + j * sq2 * 1.6, b[1] - 6, sq2, j > 0 ? PI - 0.8 : -0.8, j > 0 ? PI + 0.8 : 0.8); g.stroke(); }); } g.restore(); G.ring(g, b[0], b[1] + 4, 4 + 9 * out(h), '#3a7aff', (1 - h) * 0.8, { w: 1.5, sq: 0.5 }); });      // 조여드는 고무 팔의 자국
  if (!p.slam) return;
  var dn = V.calmN ? 1 : 1;      // 내려찍은 큰 주먹은 잠깐 머문다
  G.soft(g, x, y, 56, '#0a1224', (1 - cool * cool) * 0.6, 0.5); G.crack(g, x, y - 4, 40 * (V.calmN ? 1 : out(el / 0.14)), 7, (1 - cool) * 0.9, cool < 0.8 ? '#3a7aff' : null);
  if (el < 0.6) { g.save(); g.globalAlpha = 1 - u01((el - 0.35) / 0.25); ob(g, x, y - 12, 13, 11, '#0a1a3a'); ob(g, x, y - 12.6, 11.4, 9.4, '#3a7aff'); ob(g, x - 3, y - 15.4, 6, 3.4, '#a8c8ff'); g.fillStyle = '#0a1a3a'; for (i = -1; i <= 1; i++) g.fillRect(x + i * 5 - 0.6, y - 9, 1.2, 6); g.restore(); }
  if (!low && el < 0.7) G.debris(g, x, y, el / 0.7, 5, '#7a8aa8', { n: 7, r: 32, h: 22, s: 2.6, dark: '#1a2a4a' });
  q = u01((el - 0.08) / (p.dur - 0.08)); if (q > 0 && !V.calmN) for (i = 0; i < (low ? 3 : 5); i++) { an = i / 5 * PI2 + 0.5; G.dust(g, x + cos(an) * 28, y + 3 + sin(an) * 14, q, i * 4 + 3, 0.7 * (1 - q * q), false); } } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('reed', big)], B = S.beats, D = S.fall.delay;
  K.reg('reed', big, { motion: big ? '늘린 팔로 묶고 내려치기' : '팔을 늘려 적을 한데 묶기',
    cast: function (c) { start(c, '#3a7aff', 'back'); c.sfx('hf_whip'); c.rdAll = [c.fx('rd_mark', { x: c.cx, y: c.cy, dur: D + B[B.length - 1] + 0.8 }), c.fx('rd_arm', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, bind: D + B[1], dur: D + B[B.length - 1] + 0.5 })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.rdAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { if (!i) { K.G.buzz(c, 20); c.sfx('hf_whip').shake(0.08); return; } var slam = big && L;
      c.fx('rd_bind', { x: c.cx, y: c.cy, pts: w4pts(c, 8), slam: slam, dur: slam ? 2.3 : L ? 1 : 0.6 });
      c.sfx(L ? 'slam' : 'hf_whip').shake(L ? (big ? 0.42 : 0.3) : 0.16).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 26); if (L) c.boom(big ? 'quakeHit' : 'boom').flash('#e0ecff', big ? 0.09 : 0.06); burstAll(c, ['#3a7aff', '#e0ecff'], 3); } });
});
})();
