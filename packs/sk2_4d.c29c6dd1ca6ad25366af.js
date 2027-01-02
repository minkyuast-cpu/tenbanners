


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function E(o, b) { if (b) o.b = b; return o; }

var MUTE = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };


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


K.hero('okoye', { solo: MUTE, arch: 'dash', c: ['#b06aff', '#2a0a3a', '#f0e0ff'],
  base: { name: '왕좌 앞의 창', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', beats: [0.3],
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'buff', s: 'def', p: 40, dur: 10, to: 'self' }, { t: 'taunt', to: 'foe', r: 2, dur: 5 }],
    desc: '창을 한 바퀴 돌려 겨누고 몸을 낮춘다. 보랏빛 자취를 끌며 직선 6칸을 뚫고 달려 길 위의 적을 꿴다 (220%). 끝에서 창을 땅에 세워 박으면 보랏빛 울림이 퍼져 둘레 2칸 적이 5초 동안 나를 노려본다. 내 방어 +40% (10초).' },
  aw: { name: '한 발도 물러서지 마라', tg: 'dir', len: 8, dash: true, fx: 'charge', ic: 'charge', beats: [0.45],
    eff: [{ t: 'dmg', m: 2.8 }, { t: 'buff', s: 'def', p: 60, dur: 12, to: 'self' }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }],
    desc: '직선 8칸을 뚫고 달린다 (280%). 창을 세우면 울림이 둘레 3칸에 퍼져 6초 동안 나를 노려보게 한다. 내 방어 +60% (12초).' } });


K.hero('junghyuk', { solo: MUTE, arch: 'mark', c: ['#dfe8ff', '#14182a', '#7ab0ff'],
  base: { name: '파천검도', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.35, 1.35],
    eff: [{ t: 'dmg', m: 0.95 }, E({ t: 'dmg', m: 1.75 }, 1), E({ t: 'dmg', m: 0.25, to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'knock', n: 2 }, 1), E({ t: 'buff', s: 'def', p: -25, dur: 8 }, 1)],
    desc: '칼을 뽑아 2칸 안의 적을 한 번 긋고 지나친다. 그 적 머리 위 허공에 가는 금이 생기고, 1초 뒤 금이 사방으로 번지며 깨진 하늘 조각이 쏟아진다 (둘레 1칸에도 조금). 두 칸 밀어내고 방어 −25% (8초).' },
  aw: { name: '파천강기', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.3, 0.45, 0.6, 1.6],
    eff: [{ t: 'dmg', m: 0.6 }, E({ t: 'dmg', m: 0.6 }, 1), E({ t: 'dmg', m: 0.6 }, 2), E({ t: 'dmg', m: 2.1 }, 3), E({ t: 'dmg', m: 0.3, to: 'foe', r: 1, at: 'tgt' }, 3), E({ t: 'knock', n: 2 }, 3), E({ t: 'buff', s: 'def', p: -30, dur: 10 }, 3), E({ t: 'gauge', v: -30 }, 3)],
    desc: '한 적을 쉬지 않고 그어 하늘에 금을 새기고, 1초 뒤 하늘째 깨져 쏟아진다 (둘레 1칸에도). 두 칸 밀어내고 방어 −30% (10초), 게이지 −30.' } });



K.hero('dokja', { solo: MUTE, arch: 'time', c: ['#ffe8a0', '#2a2a3a', '#ffffff'],
  base: { name: '책갈피', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.6],
    eff: [{ t: 'heal', m: 1.3 }, { t: 'gauge', v: 30 }, { t: 'buff', s: 'atk', p: 15, dur: 10 }],
    desc: '책을 펼쳐 한 장을 거꾸로 넘긴다. 살아 있는 아군 몸 둘레로 빛의 선이 거꾸로 흐르고 몸이 몇 초 전 모습으로 돌아간다 (마공의 130%까지 되돌린다). 책갈피가 반짝이며 게이지 +30, 공격 +15% (10초).' },
  aw: { name: '전지적 독자 시점', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.8],
    eff: [{ t: 'heal', m: 1.8 }, { t: 'cleanse' }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'atk', p: 20, dur: 12 }],
    desc: '책장이 바람처럼 거꾸로 넘어간다. 살아 있는 아군을 마공의 180%까지 되돌리고 나쁜 효과를 지운다. 게이지 +40, 공격 +20% (12초).' } });


K.pet('sy_ink', { name: '펜 분신', base: 'm_archer', sprite: 'sk2_sy_ink', clone: true, hp: 0.5, over: { rng: [1, 3], dtype: 'magic' }, rise: 'sy_draw', c: ['#14141c', '#5a5a6a', '#e0e0ea'] });
K.hero('sooyoung', { solo: MUTE, arch: 'clone', c: ['#14141c', '#5a5a6a', '#ff5a3a'],
  base: { name: '분신', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.3, 0.5, 0.7, 1.0],
    eff: [{ t: 'dmg', m: 0.55, type: 'magic' }, { t: 'wPet', pet: 'sy_ink', n: 2, dur: 8, k: 0.4, ka: 0.3, kh: 0.5, kd: 0.8 }, E({ t: 'dmg', m: 0.55, type: 'magic' }, 1), E({ t: 'dmg', m: 0.55, type: 'magic' }, 2), E({ t: 'dmg', m: 1.15, type: 'magic' }, 3), E({ t: 'buff', s: 'atk', p: -30, dur: 10 }, 3), E({ t: 'blink' }, 3)],
    desc: '펜을 허공에 대고 빠르게 그으면 검은 선이 사람 꼴이 되어 나와 똑같은 분신 둘이 선다. 셋이 3칸 안의 적 하나를 둘러싸고 번갈아 검은 선을 긋다가 함께 엇갈려 크게 긋는다. 공격 −30% (10초). 분신은 8초 동안 멀리서 선을 긋는다. 나는 자리를 옮긴다.' },
  aw: { name: '흑염', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.3, 0.5, 0.7, 1.2],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic' }, { t: 'wPet', pet: 'sy_ink', n: 4, dur: 8, k: 0.4, ka: 0.22, kh: 0.5, kd: 0.8 }, E({ t: 'dmg', m: 0.45, type: 'magic' }, 1), E({ t: 'dmg', m: 0.45, type: 'magic' }, 2), E({ t: 'dmg', m: 1.8, type: 'magic' }, 3), E({ t: 'buff', s: 'atk', p: -35, dur: 12 }, 3), E({ t: 'gauge', v: -40 }, 3), E({ t: 'blink' }, 3)],
    desc: '분신 넷이 적 하나를 에워싸 검은 불로 세 번 태우고 불기둥을 세운다. 공격 −35% (12초), 게이지 −40. 분신은 8초 동안 싸운다. 끝나면 자리를 옮긴다.' } });


K.hero('seolhwa', { solo: MUTE, arch: 'heal', c: ['#7ae87a', '#1a3a1a', '#f0fff0'],
  base: { name: '해독제 한 병', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 0.85, 1.2],
    eff: [{ t: 'heal', m: 0.49 }, { t: 'cleanse' }, E({ t: 'heal', m: 0.48 }, 1), E({ t: 'heal', m: 0.48 }, 2), E({ t: 'gauge', v: 25 }, 2)],
    desc: '약병의 마개를 이로 뽑아 하늘로 던진다. 병이 깨지며 초록 구름이 퍼지고 굵은 약비가 세 번 내린다. 모든 아군이 마공의 145%만큼 나누어 회복하고 나쁜 효과가 하얗게 날아간다. 게이지 +25.' },
  aw: { name: '독을 아는 의사', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 0.8, 1.1, 1.4],
    eff: [{ t: 'heal', m: 0.48 }, { t: 'cleanse' }, E({ t: 'heal', m: 0.48 }, 1), E({ t: 'heal', m: 0.48 }, 2), E({ t: 'heal', m: 0.48 }, 3), E({ t: 'gauge', v: 40 }, 3), E({ t: 'buff', s: 'shd', m: 0.6, dur: 10 }, 3)],
    desc: '약비가 네 번 내린다. 모든 아군이 마공의 190%만큼 나누어 회복하고 나쁜 효과가 풀린다. 게이지 +40, 보호막 (10초).' } });


K.pet('sd_guard', { name: '마을 방패꾼', base: 'm_sword', sprite: 'sk2_sd_guard', size: 1.2, hp: 1.0, still: true, taunt: { r: 1, dur: 2, every: 3 }, c: ['#c8a060', '#3a2a1a', '#f0e0c0'] });
K.hero('seongdol', { solo: MUTE, arch: 'legion', c: ['#a8a090', '#3a2a1a', '#f0e8d8'],
  base: { name: '돌문 닫기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 0.7 }, E({ t: 'dmg', m: 1.1 }, 1), E({ t: 'taunt', dur: 5 }, 1), E({ t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'ally', r: 2 }, 1), E({ t: 'wPet', pet: 'sd_guard', n: 3, dur: 10, k: 0.5, ka: 0.15, kh: 0.9, kd: 1.2 }, 1)],
    desc: '돌문 두 짝을 쿵, 쿵 닫아 둘레 2칸 적을 친다. 5초 동안 나를 노려보게 하고, 둘레 2칸 아군에게 보호막. 문 뒤에서 방패를 든 마을 사람 셋이 달려와 양옆에 서서 10초 동안 벽이 된다 (적을 막고 작게 친다).' },
  aw: { name: '사람이 성이다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.4, 0.7, 1.2],
    eff: [{ t: 'dmg', m: 0.65 }, E({ t: 'dmg', m: 0.65 }, 1), E({ t: 'dmg', m: 1.35 }, 2), E({ t: 'taunt', dur: 6 }, 2), E({ t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'ally', r: 3 }, 2), E({ t: 'wPet', pet: 'sd_guard', n: 5, dur: 12, k: 0.5, ka: 0.15, kh: 0.9, kd: 1.2 }, 2)],
    desc: '돌문을 두 번 닫고 발을 굴러 땅을 울린다. 6초 동안 나를 노려보게 하고 둘레 3칸 아군에게 큰 보호막. 마을 방패꾼 다섯이 12초 동안 둥근 성벽이 된다.' } });


K.hero('dalma', { solo: MUTE, arch: 'dash', c: ['#ffe8a0', '#1a2a4a', '#ffffff'],
  base: { name: '반달 길', tg: 'dir', len: 6, dash: true, ride: 'save', fx: 'charge', ic: 'hoof', beats: [0.35],
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'gauge', v: 25, to: 'ally', r: 2 }],
    desc: '반달 빛 길을 따라 말이 직선 6칸을 달려 적을 꿰뚫는다 (250%, 표식). 둘레 2칸 아군 게이지 +25. 길 위의 크게 다친 동료는 말에 태워 내려 준다.' },
  aw: { name: '보름달 길', tg: 'dir', len: 6, dash: true, ride: 'save', fx: 'charge', ic: 'hoof', beats: [0.5],
    eff: [{ t: 'dmg', m: 3.1 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 40, to: 'ally', r: 3 }],
    desc: '보름달 빛의 길을 달려 적을 꿰뚫는다 (310%, 표식). 둘레 3칸 아군 게이지 +40. 길 위의 다친 동료를 태워 구한다.' } });


K.hero('bitna', { solo: MUTE, arch: 'hymn', c: ['#ffd84a', '#5a3a0a', '#fff8d8'],
  base: { name: '첫 종소리', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'horn', beats: [0.4, 0.8, 1.2],
    eff: [{ t: 'dmg', m: 0.51, type: 'magic', stat: 'mix' }, E({ t: 'dmg', m: 0.51, type: 'magic', stat: 'mix' }, 1), E({ t: 'dmg', m: 0.92, type: 'magic', stat: 'mix' }, 2), E({ t: 'gauge', v: -35 }, 2), E({ t: 'cleanse', to: 'ally', r: 3 }, 2)],
    desc: '큰 종 앞에 서서 주먹으로 세 번 친다. 종이 울릴 때마다 금빛 둥근 물결이 둘레 3칸으로 퍼져 적을 흔들고 (게이지 −35), 물결이 지나간 아군의 나쁜 효과가 깨어나듯 사라진다.' },
  aw: { name: '온 마을이 깬다', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'horn', beats: [0.3, 0.55, 0.8, 1.1],
    eff: [{ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }, E({ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }, 1), E({ t: 'dmg', m: 0.42, type: 'magic', stat: 'mix' }, 2), E({ t: 'dmg', m: 1.2, type: 'magic', stat: 'mix' }, 3), E({ t: 'gauge', v: -45 }, 3), E({ t: 'cleanse', to: 'ally', r: 3 }, 3), E({ t: 'gauge', v: 25, to: 'ally', r: 3 }, 3), E({ t: 'buff', s: 'quick', p: 10, dur: 8, to: 'ally', r: 3 }, 3)],
    desc: '종이 네 번 울려 온 마을이 깬다. 둘레 3칸 적 게이지 −45. 아군의 나쁜 효과를 풀고 게이지 +25, 8초 동안 행동 소모 −10%.' } });


K.hero('byeol', { solo: MUTE, arch: 'fall', c: ['#fff0a0', '#1a1a4a', '#a8c8ff'],
  base: { name: '쌍둥이 별', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 }, beats: [0.05, 0.45],
    eff: [{ t: 'dmg', m: 1, type: 'magic' }, { t: 'status', s: 'slow', dur: 7 }, E({ t: 'dmg', m: 1.4, type: 'magic' }, 1)],
    desc: '손가락으로 하늘의 별 둘을 가리킨다. 땅에 작은 별 그림자 둘이 겹쳐 그려지고, 0.4초 뒤 첫 별이 둘레 2칸에 떨어져 느리게 한 뒤 (마법 100%, 7초 둔화) 둘째 별이 크게 떨어진다 (140%).' },
  aw: { name: '새벽 별자리', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 }, beats: [0.05, 0.25, 0.45, 0.65, 0.95],
    eff: [{ t: 'dmg', m: 0.5, type: 'magic' }, { t: 'status', s: 'slow', dur: 10 }, E({ t: 'dmg', m: 0.5, type: 'magic' }, 1), E({ t: 'dmg', m: 0.5, type: 'magic' }, 2), E({ t: 'dmg', m: 0.5, type: 'magic' }, 3), E({ t: 'dmg', m: 1.0, type: 'magic' }, 4), E({ t: 'gauge', v: -30 }, 4)],
    desc: '별 다섯이 별자리 선을 그으며 차례로 떨어진다. 둘레 2칸에 모두 마법 300%, 10초 둔화, 게이지 −30.' } });


K.hero('johnny', { solo: MUTE, arch: 'barrage', c: ['#ff7a1a', '#3a0a06', '#ffe0a0'],
  base: { name: '불이야!', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun', beats: [0.45, 0.9, 1.35, 1.8],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 1), E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 2), E({ t: 'dmg', m: 0.9, type: 'magic', stat: 'atk' }, 3), E({ t: 'status', s: 'burn', dur: 8, p: 3 }, 3)],
    desc: '외치며 온몸에 불이 붙어 하늘로 떠오른다. 공중에서 두 손을 번갈아 뻗어 불덩이 여덟을 둘레 3칸으로 쏟아붓고, 떨어진 자리마다 작게 터진다 (공격의 200%만큼 마법 피해). 불태운다.' },
  aw: { name: '초신성', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun', beats: [0.3, 0.5, 0.7, 0.9, 1.45],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 1), E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 2), E({ t: 'dmg', m: 0.45, type: 'magic', stat: 'atk' }, 3), E({ t: 'dmg', m: 1.25, type: 'magic', stat: 'atk' }, 4), E({ t: 'status', s: 'burn', dur: 10, p: 4 }, 4), E({ t: 'knock', n: 1 }, 4)],
    desc: '불덩이 열을 쏟아부은 뒤 불을 한 점에 모았다가 크게 터뜨린다 (모두 공격의 270%). 크게 불태우고 한 칸 밀어낸다.' } });


K.hero('thing', { solo: MUTE, arch: 'counter', c: ['#e08a3a', '#3a1a0a', '#ffe0a0'],
  base: { name: '두들겨 팰 시간', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3],
    eff: [{ t: 'taunt', dur: 5 }, { t: 'wState', s: 'th_store', dur: 3, cut: 0.3, m: 2.2, push: 1, cap: 0.4, to: 'self' }],
    desc: '두 팔을 벌리고 서서 둘레 2칸 적을 부른다 (5초 도발). 3초 동안 받는 피해 −30%, 그 사이 받은 피해의 절반을 모은다. 바위 몸에 빛이 차오르고, 3초 뒤 두 주먹으로 둘레 2칸을 내려찍는다 (220% + 모은 피해, 한 칸 밀어낸다).' },
  aw: { name: '돌은 안 부서진다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3],
    eff: [{ t: 'taunt', dur: 6 }, { t: 'wState', s: 'th_store', dur: 3, cut: 0.4, m: 2.8, push: 2, cap: 0.5, to: 'self' }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
    desc: '6초 동안 나를 노려보게 하고, 3초 동안 받는 피해 −40%, 받은 피해의 절반을 모은다. 3초 뒤 둘레 2칸을 내려찍는다 (280% + 모은 피해, 두 칸 밀어낸다). 내 방어 +30% (10초).' } });


K.hero('sue', { solo: MUTE, arch: 'heal', c: ['#c8e8ff', '#1a2a5a', '#ffffff'],
  base: { name: '보이지 않는 방벽', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.4, 3.0],
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'cleanse' }, E({ t: 'heal', m: 0.9 }, 1)],
    desc: '두 손을 펴면 모든 아군 몸 둘레로 거의 투명한 방울이 생긴다 (보호막, 나쁜 효과 풀기). 방울은 맞을 때마다 연한 무지개빛으로 출렁이고, 3초 뒤 터지며 흩어진 빛이 몸으로 스며든다 (마공의 90% 회복).' },
  aw: { name: '식구는 건드리지 마', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.5, 3.1],
    eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'cleanse' }, E({ t: 'heal', m: 1.3 }, 1), E({ t: 'gauge', v: 20 }, 1)],
    desc: '방울이 더 두껍게 감싼다 (큰 보호막, 나쁜 효과 풀기). 3초 뒤 터지며 마공의 130%만큼 회복하고 게이지 +20.' } });


K.hero('reed', { solo: MUTE, arch: 'gather', c: ['#3a7aff', '#0a1a3a', '#e0ecff'],
  base: { name: '쭉 늘려 묶기', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 }, beats: [0.05, 0.55],
    eff: [E({ t: 'dmg', m: 1.9, type: 'magic' }, 1), { t: 'wPullTo', r: 2, n: 2 }, E({ t: 'status', s: 'slow', dur: 9 }, 1), E({ t: 'gauge', v: -30 }, 1)],
    desc: '팔을 늘이면 팔이 고무줄처럼 6칸까지 뻗어 한 점 둘레 2칸의 적을 휘감는다. 감은 적들을 한가운데로 끌어당겨 한 다발로 묶는다 (마법 190%, 9초 둔화, 게이지 −30).' },
  aw: { name: '계산은 끝났다', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 }, beats: [0.05, 0.55, 1.0],
    eff: [E({ t: 'dmg', m: 1.9, type: 'magic' }, 1), { t: 'wPullTo', r: 2, n: 2 }, E({ t: 'status', s: 'slow', dur: 12 }, 1), E({ t: 'gauge', v: -45 }, 1), E({ t: 'dmg', m: 0.7, type: 'magic' }, 2), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 2)],
    desc: '끌어모아 묶고 (마법 190%, 12초 둔화, 게이지 −45), 늘어난 팔로 다발을 내려친다 (70%, 표식).' } });


if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, dot = A.dot, line = A.line;

  A.add('sk2_sy_ink', { g: 'pet', rim: '#5a5a6a', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([20, 58, 32, 55, 44, 58, 32, 61]), '#14141c', 0.6, 0.3); return; }
    A.lean(g, pose, 0.12, function () { var k = step === 1 ? 2 : step === 2 ? -2 : 0;
      line(g, [29, 44, 27 - k, 58], '#14141c', 2); line(g, [35, 44, 37 + k, 58], '#14141c', 2); P(g, V([26, 28, 38, 28, 37, 45, 27, 45]), '#14141c', 0, 0.5);
      dot(g, 32, 21, 6, '#14141c'); line(g, [38, 32, 46, pose === 'atk' ? 26 : 36], '#14141c', 1.6); dot(g, 46, pose === 'atk' ? 26 : 36, 1.4, '#ff5a3a'); });
  } });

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

function kind(n, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V) { if (V && V.sim && V.sim.result) return; return d.apply(this, arguments); }; X.kind(n, spec); }
function at(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function tgt(c) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; return { id: id, q: q || [c.cx, c.cy] }; }
function burstAll(c, cols, n) { c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, cols, c.lite ? Math.max(1, n >> 1) : n, { spd: 50, up: 24, life: 0.4 }); }, 8); }

function B2(c) { var B = DS.SKILLS[c.id].beats; return B[B.length - 1] - B[0]; }

function w4pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, n || 8); return o; }
function w4low(V) { return V.calmN || V.lite || V.fxK < 1; }


kind('sh_drops', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, i, low = w4low(V); (p.pts || []).forEach(function (b, k) { var q = u01((el - 0.16) / (p.dur - 0.16)), a = 1 - q; if (q <= 0 || V.calmN) return; for (i = 0; i < (low ? 4 : 9); i++) { var an = -PI / 2 + (i - 4) * 0.33, d = (13 + 15 * hs(i, k)) * out(q), px = b[0] + cos(an) * d, py = b[1] + 4 + sin(an) * d * 1.15 + 32 * q * q; g.save(); g.globalAlpha *= a; ob(g, px, py, 2.5, 3.1, '#0a5a3c'); ob(g, px, py, 1.7, 2.3, '#6affa4'); ob(g, px - 0.5, py - 0.8, 0.7, 0.9, '#ffffff'); g.restore(); } if (p.fin) { G.pillar(g, b[0], b[1] + 6, 9, 60, '#6affa4', a * 0.8); for (i = 0; i < 3; i++) { var cx = b[0] + (i - 1) * 12, cy = b[1] - 12 - 26 * q - (i % 2) * 7, z = 3.2 + (i % 2); g.save(); g.globalAlpha *= Math.min(1, a * 2); g.fillStyle = '#0a5a3c'; g.fillRect(cx - z - 1, cy - 2.2, z * 2 + 2, 4.4); g.fillRect(cx - 2.2, cy - z - 1, 4.4, z * 2 + 2); g.fillStyle = '#e8ffd8'; g.fillRect(cx - z, cy - 1.2, z * 2, 2.4); g.fillRect(cx - 1.2, cy - z, 2.4, z * 2); g.restore(); } } }); } });
kind('sh_garden', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 약비가 지나간 땅에 돋는 약초와 작은 꽃
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.9), n = w4low(V) ? 14 : p.big ? 44 : 34, i, t = V.calmN ? 0 : time, R = p.big ? 78 : 66; if (!(a > 0)) return; y += 6; function herb(k) { return F.bake('sh_herb' + k, 30, 34, 4, function (q) { q.translate(15, 32); var j; function leaf(x0, y0, an, l, w) { q.save(); q.translate(x0, y0); q.rotate(an); q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(-w, -l * 0.5, 0, -l); q.quadraticCurveTo(w, -l * 0.5, 0, 0); q.lineWidth = 1.6; q.strokeStyle = '#0a3a20'; q.stroke(); q.fillStyle = F.lg(q, -w, 0, w, 0, [0, '#8af07a', 0.5, '#3ac060', 1, '#148048']); q.fill(); q.strokeStyle = 'rgba(230,255,210,.7)'; q.lineWidth = 0.6; q.beginPath(); q.moveTo(0, -1); q.lineTo(0, -l * 0.85); q.stroke(); q.restore(); } q.strokeStyle = '#0a3a20'; q.lineWidth = 3; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(k === 1 ? 3 : -2, -10, 0, -19); q.stroke(); q.strokeStyle = '#4ac860'; q.lineWidth = 1.4; q.stroke(); if (k === 0) { [-1.25, 1.25, -0.75, 0.75, 0].forEach(function (e, m) { leaf(0, -4 - m * 3.6, e, 12 - m, 3.6); }); } else if (k === 1) { [-1.2, 1.2, -0.9, 0.9].forEach(function (e, m) { leaf(0, -3 - m * 2, e, 10, 3); }); for (j = 0; j < 6; j++) { q.save(); q.translate(0, -22); q.rotate(j * PI / 3); q.fillStyle = '#fffdf0'; q.strokeStyle = '#3a8a5a'; q.lineWidth = 0.9; q.beginPath(); q.ellipse(0, -4.6, 2.4, 4.2, 0, 0, PI2); q.fill(); q.stroke(); q.restore(); } ob(q, 0, -22, 2.6, 2.6, '#b87a08'); ob(q, 0, -22, 1.9, 1.9, '#ffe04a'); } else { [-1, 1].forEach(function (e, m) { leaf(0, -3 - m * 3, e * 1.1, 11, 3.2); }); for (j = 0; j < 8; j++) { var bx = (hs(j, 3) - 0.5) * 10, by = -18 - hs(j, 5) * 9; ob(q, bx, by, 2.5, 2.5, '#5a1a7a'); ob(q, bx, by, 1.8, 1.8, '#d88aff'); ob(q, bx - 0.5, by - 0.6, 0.6, 0.6, '#ffffff'); } } }); }
  G.glow(g, x, y, R * 1.15, '#3ae080', a * 0.34 * u01(el / 0.5), 0.5); var L = []; for (i = 0; i < n; i++) { var an = i * 2.4 + 0.3, d = (0.25 + 0.75 * Math.sqrt(hs(i, 3))) * R; L.push([x + cos(an) * d, y + sin(an) * d * 0.5, i]); } L.sort(function (u, v) { return u[1] - v[1]; }); L.forEach(function (e) { var i = e[2], k = V.calmN ? 1 : G.back(u01((el - 0.25 - 1.1 * hs(i, 7)) / 0.3)), s = (0.5 + 0.24 * hs(i, 9)) * k; if (k <= 0) return; g.save(); g.globalAlpha *= a; g.translate(e[0], e[1]); g.rotate(0.09 * sin(t * 2 + i)); F.put(g, herb(i % 5 === 1 ? 2 : i % 2), 0, -15 * s, s, s, 0, 1); g.restore(); }); if (!w4low(V)) G.embers(g, x, y, R * 1.8, 60, t, 5, '#a8ffc0', 14, a); } });

function sdBrick(q, x0, y0, w, h, bw, bh, sd) { var r, c, n = 0; for (r = 0; r * bh < h; r++) for (c = -1; c * bw < w; c++) { var bx = x0 + c * bw + (r % 2) * bw / 2, by = y0 + r * bh, x1 = Math.max(bx, x0), x2 = Math.min(bx + bw, x0 + w), y2 = Math.min(by + bh, y0 + h); n++; if (x2 - x1 < 1) continue; var v = hs(n, sd); q.fillStyle = v < 0.25 ? '#8e8474' : v < 0.5 ? '#a69a86' : v < 0.8 ? '#988c7a' : '#b6aa94'; q.fillRect(x1 + 0.5, by + 0.5, x2 - x1 - 1, y2 - by - 1); q.fillStyle = 'rgba(255,248,226,.55)'; q.fillRect(x1 + 0.5, by + 0.5, x2 - x1 - 1, 1); q.fillStyle = 'rgba(30,20,12,.4)'; q.fillRect(x1 + 0.5, y2 - 1.8, x2 - x1 - 1, 1.3); } }
kind('sd_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘러서는 성벽
  var G = K.G, F = K.F4, el = f * p.dur, R = p.rad * 1.5, n = 15, i, L = [], aw = p.rad > 44, c = F.bake('sd_wall', 40, 40, 3, function (b) { b.fillStyle = '#1a120a'; b.fillRect(0, 10, 40, 30); b.fillRect(0, 1, 15, 12); b.fillRect(25, 1, 15, 12); sdBrick(b, 1.4, 11.4, 37.2, 28, 13, 7, 7); sdBrick(b, 1.4, 2.4, 12.2, 10, 13, 10, 8); sdBrick(b, 26.4, 2.4, 12.2, 10, 13, 10, 9); b.fillStyle = F.lg(b, 0, 2, 0, 40, [0, 'rgba(255,240,200,.12)', 0.5, 'rgba(0,0,0,0)', 1, 'rgba(16,8,2,.55)']); b.fillRect(0, 0, 40, 40); }); y += 7; G.soft(g, x, y, R * 1.3, '#0e0804', 0.5 * (1 - u01((el - p.dur + 1) / 1)), 0.5);
  for (i = 0; i < n; i++) { var an = PI * 0.04 + i / (n - 1) * PI * 0.92; L.push([cos(an), sin(an), i]); } L.sort(function (a, b) { return a[1] - b[1]; }); L.forEach(function (e) { var i = e[2], d = Math.abs(i - (n - 1) / 2) * 0.035, k = (V.calmN ? 1 : G.back(u01((el - 0.05 - d) / 0.16))) * (1 - Math.pow(u01((el - p.dur + 1.1 - 0.4 * hs(i, 3)) / 0.6), 2)), s = aw ? 0.5 : 0.44, px = x + e[0] * R, py = y + e[1] * R * 0.5; if (k <= 0.02) return; G.soft(g, px, py, 14, '#0a0502', 0.6, 0.4); g.save(); g.beginPath(); g.rect(px - 30, py - 60, 60, 61); g.clip(); F.put(g, c, px, py - 20 * s + 40 * s * (1 - k), s * (0.55 + 0.45 * Math.abs(e[1])) * 1.25, s, 0, 1); g.restore(); if (!V.calmN && el - d < 0.5 && el > d) { var u = (el - d) / 0.5; G.soft(g, px, py - 2 - 7 * u, 7 + 9 * u, '#d8c8a8', 0.6 * (1 - u)); } });
} });

kind('bn_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, i, k; (p.pts || []).forEach(function (b, j) { var h = u01(el / 0.5); if (h >= 1) return; G.ring(g, b[0], b[1] + 5, 4 + 17 * out(h), '#ffd84a', 1 - h, { w: 2.4 * (1 - h) + 0.5, sq: 0.5 }); if (V.calmN) return; g.save(); g.lineCap = 'round'; for (k = -1; k <= 1; k += 2) for (i = 0; i < 3; i++) { var r = 9 + i * 5 + 7 * out(h), sh = sin(el * 70 + i) * 1.1; [['#5a3004', 4, 0.8], [i ? '#ffc83a' : '#fff8d8', 2.1, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - h) * (1 - i * 0.22) * C[2]; g.beginPath(); g.arc(b[0] + sh, b[1] - 6, r, k > 0 ? -0.75 : PI - 0.75, k > 0 ? 0.75 : PI + 0.75); g.stroke(); }); } g.restore(); });
  if (p.fin) for (i = 0; i < 4; i++) { var q = u01((el - i * 0.26) / 1.15); if (q > 0 && q < 1) G.ring(g, x, y + 5, 12 + p.rad * 1.75 * out(q), i % 2 ? '#fff8d8' : '#ffd84a', (1 - q) * 0.7, { w: 3 * (1 - q) + 0.5, sq: 0.5 }); } } });
kind('bn_town', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤의 마을: 울릴 때마다 창에 불이 켜지고, 끝에 해가 뜬다
  var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), a = Math.min(1, el / 0.25, (p.dur - el) / 1), by = Math.max(S.y0 + 84, y - 44), cx = Math.max(S.x0 + 78, Math.min(S.x1 - 78, x)), B = p.at, n = B.length, lit = 0, i, sun = u01((el - B[n - 1]) / 0.9), t = V.calmN ? 0 : time; if (!(a > 0)) return; B.forEach(function (T) { if (el >= T) lit++; });
  if (sun > 0) { var sy = by - 8 - 46 * out(sun); G.glow(g, cx, sy, 118, '#ff9a3a', a * 0.7 * sun); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, sy); for (i = 0; i < 12; i++) { g.save(); g.rotate(i * PI / 6 + t * 0.12); g.fillStyle = F.lg(g, 0, 0, 0, -150, [0, 'rgba(255,214,110,.6)', 1, 'rgba(255,170,60,0)']); g.globalAlpha = a * sun * (i % 2 ? 0.55 : 0.9); F.path(g, [[-3, -12], [3, -12], [13, -150], [-13, -150]]); g.fill(); g.restore(); } g.restore(); g.save(); g.globalAlpha *= a * sun; g.fillStyle = F.rg(g, cx, sy, 2, 27, [0, '#ffffff', 0.5, '#ffe88a', 1, '#ff9a2a']); g.beginPath(); g.arc(cx, sy, 26, 0, PI2); g.fill(); g.restore(); }
  function town(on) { return F.bake('bn_town' + on, 180, 64, 3, function (q) { var j, H = [[2, 30, 30], [28, 22, 34], [58, 28, 30], [84, 16, 38], [118, 26, 30], [144, 20, 34]]; H.forEach(function (h, m) { var x0 = h[0], y0 = h[1], w = h[2], c = on ? [255, 1] : [0, 0]; q.fillStyle = '#0c0a14'; q.fillRect(x0 + 2, y0 + 12, w - 4, 52); q.fillStyle = F.lg(q, 0, y0, 0, 64, on ? [0, '#8a6a4a', 1, '#4a3424'] : [0, '#2e2a3c', 1, '#1a1826']); q.fillRect(x0 + 3.4, y0 + 13, w - 6.8, 51); q.beginPath(); q.moveTo(x0 - 4, y0 + 15); q.quadraticCurveTo(x0 + w * 0.2, y0 + 12, x0 + w * 0.3, y0); q.lineTo(x0 + w * 0.7, y0); q.quadraticCurveTo(x0 + w * 0.8, y0 + 12, x0 + w + 4, y0 + 15); q.quadraticCurveTo(x0 + w / 2, y0 + 10, x0 - 4, y0 + 15); q.fillStyle = '#0c0a14'; q.lineWidth = 2.4; q.strokeStyle = '#0c0a14'; q.stroke(); q.fillStyle = F.lg(q, 0, y0, 0, y0 + 14, on ? [0, '#7a8a9a', 1, '#3a4656'] : [0, '#3a3a50', 1, '#22222f']); q.fill(); for (j = 0; j < 2; j++) { var wx = x0 + 6 + j * (w - 19), wy = y0 + 21; q.fillStyle = '#0c0a14'; q.fillRect(wx - 1, wy - 1, 9, 12); q.fillStyle = on ? '#ffe28a' : '#15131f'; q.fillRect(wx, wy, 7, 10); q.fillStyle = on ? '#a86a1c' : '#2c2838'; q.fillRect(wx + 3, wy, 1, 10); q.fillRect(wx, wy + 4.4, 7, 1); } }); q.globalCompositeOperation = 'destination-out'; q.fillStyle = F.lg(q, 0, 42, 0, 64, [0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,1)']); q.fillRect(0, 42, 180, 22); }); }
  g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true; g.drawImage(town(0), cx - 90, by - 52, 180, 64); for (i = 0; i < 6; i++) { var ord = [2, 4, 0, 5, 1, 3][i], k = Math.floor(ord * n / 6), on = lit > k ? u01((el - B[k]) / 0.15) : 0, x0 = [0, 27, 57, 82, 117, 142][i], w = [27, 30, 25, 35, 25, 38][i]; if (on > 0) { g.globalAlpha = a * on; g.drawImage(town(1), x0 * 3, 0, w * 3, 192, cx - 90 + x0, by - 52, w, 64); G.glow(g, cx - 90 + x0 + w / 2, by - 20, 22, '#ffc85a', a * (0.4 + 0.6 * Math.max(0, 1 - (el - B[k]) / 0.5))); } } g.restore();
  if (sun > 0 && !V.calmN) for (i = 0; i < 7; i++) { var u = (el - B[n - 1] - 0.25 - i * 0.09) / 2.4; if (u <= 0 || u >= 1) continue; var bx = cx + (i - 3) * 12 + (i % 2 ? 1 : -1) * 78 * u, yy = by - 30 - 64 * out(u) - i * 3, fl = 4 * sin(t * 15 + i); g.save(); g.globalAlpha *= a * (1 - u); g.strokeStyle = '#1a1420'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx - 6, yy - fl); g.quadraticCurveTo(bx - 2, yy - 2, bx, yy + 1); g.quadraticCurveTo(bx + 2, yy - 2, bx + 6, yy - fl); g.stroke(); g.restore(); } } });

function byStar(g, x, y, r, rot, sq, col, a) { var i; if (!(a > 0) || !(r > 0)) return; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); for (i = 0; i < 10; i++) { var an = rot + i * PI / 5, rr = i % 2 ? r * 0.45 : r; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + sin(an) * rr * sq); } g.closePath(); g.fill(); g.restore(); }
function byGem(k) {      // 깎은 별 (64 × 64): 면마다 밝기가 다르다. 0 푸른 별 · 1 금빛 별
  return K.F4.bake('by_gem' + k, 64, 64, 4, function (q) { var i, C = k ? ['#fffbe0', '#ffe27a', '#f0a82a', '#b86a10'] : ['#f4fbff', '#a8d8ff', '#4a8ef0', '#2448b0'], P = []; q.translate(32, 33); for (i = 0; i < 10; i++) { var an = -PI / 2 + i * PI / 5, r = i % 2 ? 12.5 : 29; P.push([cos(an) * r, sin(an) * r]); } K.F4.path(q, P); q.lineJoin = 'round'; q.lineWidth = 4; q.strokeStyle = k ? '#5a2a04' : '#0c1c5a'; q.stroke(); for (i = 0; i < 10; i++) { K.F4.path(q, [P[i], P[(i + 1) % 10], [0, 0]]); q.fillStyle = C[[0, 2, 1, 3, 2, 3, 3, 1, 1, 0][i]]; q.fill(); } q.fillStyle = 'rgba(255,255,255,.85)'; K.F4.path(q, [[0, -25], [3, -11], [0, -2], [-3, -11]]); q.fill(); }); }
function byNight() { return K.F4.bake('by_night', 180, 100, 2.5, function (q) { var i, F = K.F4; q.save(); q.translate(90, 50); q.scale(88, 48); q.fillStyle = F.rg(q, 0, 0, 0, 1, [0, 'rgba(58,40,150,.95)', 0.45, 'rgba(26,22,92,.95)', 0.8, 'rgba(14,14,58,.85)', 1, 'rgba(10,10,44,0)']); q.beginPath(); q.arc(0, 0, 1, 0, PI2); q.fill(); q.restore(); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 14; i++) { var x = 30 + i * 9, y = 50 + 16 * sin(i * 0.6) + (hs(i, 3) - 0.5) * 12, r = 12 + 9 * hs(i, 5); q.fillStyle = F.rg(q, x, y, 0, r, [0, i % 2 ? 'rgba(150,90,255,.35)' : 'rgba(80,140,255,.35)', 1, 'rgba(0,0,0,0)']); q.fillRect(x - r, y - r, r * 2, r * 2); } for (i = 0; i < 120; i++) { var z = i * 2.4, d = 0.92 * Math.sqrt(hs(i, 7)); q.globalAlpha = 0.5 + 0.5 * hs(i, 9); q.fillStyle = i % 4 ? '#ffffff' : '#a8c8ff'; q.beginPath(); q.arc(90 + cos(z) * d * 86, 50 + sin(z) * d * 46, 0.3 + 0.9 * hs(i, 11) * hs(i, 12), 0, PI2); q.fill(); } }); }
kind('by_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 떠오른 큰 별
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 1.1), t = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(el / 0.35)), R = p.rad * 1.65 * k, i, big = p.rad > 40, P = []; if (!(a > 0)) return; y += 6; K.F4.put(g, byNight(), x, y, 0.92, 0.92, 0, a); G.glow(g, x, y, R * 1.2, '#ffb82a', a * (0.55 * (1 - u01(el / 1.6)) + 0.22), 0.52); for (i = 0; i < 10; i++) { var an = -PI / 2 + i * PI / 5 + t * 0.1, r = i % 2 ? R * 0.42 : R; P.push([x + cos(an) * r, y + sin(an) * r * 0.52]); } F.path(g, P); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a * (0.26 + 0.08 * sin(t * 3)); g.fillStyle = '#ffcf5a'; g.fill(); g.restore(); F.neon(g, function (c) { F.path(c, P); }, 1.7, '#ffc23a', a * (1 - 0.5 * u01((el - 1.6) / 0.9))); F.neon(g, function (c) { c.beginPath(); for (i = 0; i < 5; i++) { c.moveTo(P[i * 2][0], P[i * 2][1]); c.lineTo(P[(i * 2 + 4) % 10][0], P[(i * 2 + 4) % 10][1]); } }, 1, '#8ab8ff', a * 0.7 * (1 - 0.5 * u01((el - 1.6) / 0.9))); G.ring(g, x, y, R * 1.06, '#a8c8ff', a * 0.7 * (1 - 0.5 * u01((el - 1.6) / 0.9)), { w: 1.6, sq: 0.52 }); for (i = 0; i < 5; i++) { var q = P[i * 2]; G.glow(g, q[0], q[1], 14, '#ffe08a', a * 0.9 * (1 - 0.6 * u01((el - 1.6) / 0.9))); G.flare(g, q[0], q[1], 11 + 3 * sin(t * 5 + i), '#fffbe0', a * (1 - 0.6 * u01((el - 1.6) / 0.9)), 0); } if (el < 0.9 && !V.calmN) { i = el / 0.9; G.pillar(g, x, y, big ? 24 : 18, 190 * out(el * 5), '#ffc84a', (1 - i) * 0.85); } if (!w4low(V)) { G.embers(g, x, y + 4, R * 1.9, 74, t, 6, '#ffe08a', 14, a); } } });
kind('by_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; (p.pts || []).forEach(function (b, k) { var h = u01(f * 1.1 - k * 0.04); if (h <= 0 || h >= 1) return; G.ring(g, b[0], b[1] + 5, 4 + 16 * out(h), '#8ac4ff', 1 - h, { w: 2.4 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) for (var i = 0; i < 5; i++) { var z = -PI / 2 + i * 1.257, d = 20 * out(h); byStar(g, b[0] + cos(z) * d, b[1] - 6 + sin(z) * d * 0.9, 4.4 * (1 - h * 0.6), z + h * 4, 1, i % 2 ? '#ffffff' : '#ffe08a', 1 - h * h); } }); } });




function okSpear() { return K.F4.bake('ok_spear2', 34, 210, 4, function (q) { var F = K.F4, i; q.lineJoin = 'round'; q.fillStyle = '#1c0a2a'; q.fillRect(13.4, 52, 7.2, 156); q.fillStyle = F.lg(q, 13, 0, 21, 0, [0, '#f4e0a0', 0.4, '#c8902a', 1, '#5a3608']); q.fillRect(14.6, 53, 4.8, 154); for (i = 0; i < 6; i++) { q.fillStyle = '#1c0a2a'; q.fillRect(12.4, 66 + i * 23, 9.2, 8); q.fillStyle = '#b06aff'; q.fillRect(13.6, 67.4 + i * 23, 6.8, 5.2); q.fillStyle = '#f0e0ff'; q.fillRect(13.6, 67.4 + i * 23, 2, 5.2); } F.path(q, [[17, 1], [28, 22], [25, 40], [30, 50], [17, 58], [4, 50], [9, 40], [6, 22]]); q.lineWidth = 4; q.strokeStyle = '#1c0a2a'; q.stroke(); q.fillStyle = F.lg(q, 4, 0, 30, 0, [0, '#ffffff', 0.48, '#d8d4ea', 0.5, '#8a84ac', 1, '#c8c0e0']); q.fill(); F.path(q, [[17, 12], [21.4, 26], [17, 44], [12.6, 26]]); q.fillStyle = '#b06aff'; q.fill(); F.path(q, [[17, 16], [19, 26], [17, 38]]); q.fillStyle = '#f0e0ff'; q.fill(); }); }
function okPut(g, x, y, an, s, a) { g.save(); g.translate(x, y); g.rotate(an + PI / 2); K.F4.put(g, okSpear(), 0, 0, s, s, 0, a); g.restore(); }
kind('c4ok_twirl', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, q = V.calmN ? 1 : out(f), a = Math.min(1, f / 0.1), an = p.a - p.s * PI2 * 1.5 * (1 - q), i; y -= 8; G.soft(g, x, y + 16, 44, '#14061e', 0.6 * a, 0.45); if (!V.calmN) for (i = 7; i > 0; i--) { g.save(); g.globalCompositeOperation = 'lighter'; okPut(g, x, y, an - p.s * i * 0.11, 0.5, a * 0.15 * (1 - q * 0.6)); g.restore(); } G.ring(g, x, y, 50, '#b06aff', a * (1 - q * 0.4), { w: 5, sq: 1 }); okPut(g, x, y, an, 0.52, a); G.flare(g, x + cos(an) * 52, y + sin(an) * 52, 24 + 16 * q, '#f0e0ff', a, 0); if (!V.calmN) G.lines(g, x, y, 20 + 40 * (1 - q), 40 + 66 * (1 - q), 12, 3, '#c88aff', q); } });
function okCat(k) {      // 힘으로 빚은 달리는 표범 (오른쪽을 본다)
  return K.F4.bake('ok_cat' + k, 170, 96, 3, function (q) { var F = K.F4, i; q.lineJoin = 'round'; function sh(P, c) { F.curve(q, P); q.lineWidth = 7; q.strokeStyle = 'rgba(176,90,255,.45)'; q.stroke(); q.lineWidth = 3; q.strokeStyle = '#e0b8ff'; q.stroke(); q.fillStyle = c; q.fill(); } var far = '#3a1470', near = F.lg(q, 0, 16, 0, 90, [0, '#8a3ae8', 0.5, '#5a1aa8', 1, '#2a0a5a']);
  (k ? [[[52, 52], [64, 62], [80, 78], [92, 84], [88, 90], [72, 86], [54, 70]], [[110, 52], [116, 62], [104, 76], [90, 88], [84, 84], [96, 68]]] : [[[44, 46], [40, 60], [22, 74], [4, 84], [0, 78], [18, 64], [32, 50]], [[114, 48], [132, 58], [150, 70], [164, 74], [162, 80], [144, 78], [120, 64]]]).forEach(function (P) { sh(P, far); });
  sh(k ? [[44, 40], [30, 30], [20, 14], [8, 10], [6, 16], [16, 22], [24, 38], [40, 50]] : [[40, 36], [24, 34], [10, 24], [-2, 26], [0, 32], [10, 32], [24, 42], [40, 46]], near); sh([[38, 40], [54, 30], [78, 28], [100, 22], [118, 24], [126, 38], [120, 54], [100, 60], [76, 58], [54, 62], [40, 56]], near);
  (k ? [[[44, 50], [60, 54], [68, 70], [84, 84], [98, 84], [96, 92], [78, 93], [58, 82], [42, 66]], [[114, 50], [126, 56], [122, 72], [106, 86], [94, 92], [90, 86], [104, 74], [108, 62]]] : [[[40, 44], [54, 54], [46, 68], [26, 78], [12, 92], [4, 90], [14, 74], [32, 62]], [[116, 46], [130, 50], [146, 60], [160, 62], [170, 70], [164, 77], [148, 73], [124, 68], [112, 60]]]).forEach(function (P) { sh(P, near); });
  sh([[108, 34], [106, 22], [112, 10], [118, 16], [126, 13], [132, 6], [137, 15], [148, 22], [157, 28], [156, 34], [146, 36], [152, 40], [142, 45], [130, 44], [120, 50]], near); F.path(q, [[139, 36], [156, 33], [147, 37], [152, 40], [141, 42]]); q.fillStyle = '#14041e'; q.fill(); q.fillStyle = '#ffffff'; [[150, 34, 5], [145, 35, 4]].forEach(function (t) { F.path(q, [[t[0] - 1.5, t[1]], [t[0] + 1.5, t[1]], [t[0], t[1] + t[2]]]); q.fill(); }); F.path(q, [[130, 21], [140, 25], [132, 27]]); q.fillStyle = '#ffffff'; q.fill(); q.strokeStyle = '#d8a8ff'; q.lineWidth = 1.6; [[[60, 34], [68, 44], [62, 54]], [[76, 32], [84, 43], [78, 54]], [[92, 29], [100, 41], [94, 53]]].forEach(function (L) { F.path(q, L, true); q.stroke(); }); for (i = 0; i < 9; i++) { q.fillStyle = 'rgba(240,220,255,.85)'; q.beginPath(); q.arc(52 + i * 8, 38 + 9 * hs(i, 3), 1.3, 0, PI2); q.fill(); } }); }
kind('c4ok_cat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), LL = p.len * 16, q = V.calmN ? 0.6 : G.io(u01(f / 0.86)), a = Math.min(1, f / 0.1) * (1 - u01((f - 0.74) / 0.26)), d = -10 + (LL + 60) * q, px = x + ca * d, py = y - 18 + sa * d - 9 * Math.abs(sin(q * PI * 2.5)), side = Math.abs(ca) > 0.4, i, s = p.big ? 1.06 : 0.86, k = Math.abs(sin(q * PI * 2.5)) > 0.5 ? 0 : 1; if (!(a > 0)) return; G.streak(g, x + ca * Math.max(0, d - 190), y - 10 + sa * Math.max(0, d - 190), px, py + 6, 20, '#8a3aff', 0.6 * a); G.streak(g, x + ca * Math.max(0, d - 160), y - 8 + sa * Math.max(0, d - 160), px, py + 6, 7, '#f0d8ff', 0.8 * a); G.glow(g, px, py, 84, '#9a4aff', 0.7 * a); for (i = V.calmN ? 0 : 3; i >= 0; i--) { g.save(); g.translate(px - ca * i * 19, py - sa * i * 19); g.scale((side ? (ca < 0 ? -1 : 1) : p.s) * s, s); F.put(g, okCat(k), 0, 0, 1, 1, side ? p.a * (ca < 0 ? 0 : 0) : sa * 0.9, a * (i ? 0.2 : 1)); g.restore(); } (p.pts || []).forEach(function (b, j) { var h = u01((el - 0.04 * j) / 0.45); if (h >= 1) return; G.flare(g, b[0], b[1] - 7, 20 * (1 - h), '#c88aff', 0.8 * (1 - h), 0.4 + j); G.ring(g, b[0], b[1] + 5, 6 + 27 * out(h), '#b06aff', 1 - h, { w: 4.4 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) G.sparks(g, b[0], b[1] - 7, h, j + 2, '#e8c8ff', { n: 9, r: 36, up: 0.7 }); }); } });
kind('c4ok_plant', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 하늘에서 내리꽂혀 서는 큰 창
  var G = K.G, F = K.F4, el = f * p.dur, w = V.vu && V.vu[p.tid], S = F.scr(V), i; if (w && !w.gone && el < 0.16) { p.lx = w.x; p.ly = w.y; } var x = p.lx * 16 + 8 + p.s * 17, y = p.ly * 16 + 12, x0 = p.lx * 16 + 8, q = V.calmN ? 1 : Math.pow(u01(el / 0.14), 2), d = el - 0.14, a = 1 - u01((el - p.dur + 0.7) / 0.7), s = p.big ? 0.66 : 0.54, vib = d > 0 && d < 0.4 && !V.calmN ? sin(d * 90) * 0.05 * (1 - d / 0.4) : 0; if (!(a > 0)) return; if (q < 1) G.streak(g, x, y - 260 * (1 - q) - 150, x, y - 230 * (1 - q), 24, '#b06aff', 0.9); G.soft(g, x, y, 20, '#14061e', 0.7 * a * q, 0.45); G.glow(g, x, y - 76 * s, 62, '#9a4aff', 0.5 * a * q); g.save(); g.beginPath(); g.rect(x - 60, y - 420, 120, 421); g.clip(); g.translate(x, y); g.rotate(p.s * 0.05 + vib + PI); F.put(g, okSpear(), 0, 96 * s + 230 * (1 - q) - 9, s, s, 0, a); g.restore(); if (d < 0) return; for (i = 0; i < 4; i++) { var h = u01((d - 0.11 * i) / 0.75); if (h > 0 && h < 1) G.ring(g, x0, y, 14 + (p.r * 16 + 34) * out(h), i % 2 ? '#ffd86a' : '#b06aff', 1 - h, { w: 7 * (1 - h) + 0.5, sq: 0.5 }); } if (d < 0.1) G.glow(g, x, y - 8, 76, '#f4e8ff', 1 - d / 0.1); h = u01(d / 0.5); if (h < 1) { G.pillar(g, x, y, 15 * (1 - h), 210, '#b06aff', 1 - h); G.flare(g, x, y - 10, 62 * (1 - h), '#ffffff', 1 - h, 0); if (!V.calmN) for (i = 0; i < 12; i++) { var z = i * PI2 / 12, r = 50 * out(h); G.dust(g, x + cos(z) * r, y + sin(z) * r * 0.5, h, i, 0.6 * (1 - h), 0, ['#5a4a6a', '#a898b8', '#e0d8ec']); } } h = (time * 0.7) % 1; if (d > 0.8 && !V.calmN) G.ring(g, x, y, 8 + 52 * h, '#b06aff', a * (1 - h) * 0.6, { w: 2.6, sq: 0.5 }); } });
kind('c4ok_sign', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 길을 따라 새겨진 톱니무늬 빛줄
  var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), LL = p.len * 16 + 8, a = Math.min(1, el / 0.1, (p.dur - el) / 0.9), gr = V.calmN ? 1 : u01(el / 0.28), n = Math.round(LL / 15), i, j, t = V.calmN ? 0 : time; if (!(a > 0)) return; y += 7; g.save(); g.translate(x, y); g.rotate(p.a); g.scale(1, 0.6 + 0.4 * Math.abs(sa)); G.soft(g, LL / 2, 0, LL * 0.6, '#14061e', 0.5 * a, 0.3); g.beginPath(); g.rect(-4, -40, (LL + 8) * gr, 80); g.clip(); g.globalAlpha *= a; g.lineJoin = 'miter'; for (i = 0; i < n; i++) { var u = i / n * LL + 6, wv = 0.5 + 0.5 * sin(t * 5 - i * 0.7), w = 15 - 3 * (i % 2); g.globalAlpha = a * (0.55 + 0.45 * wv); F.path(g, [[u, 0], [u + 7.4, -w * 0.62], [u + 14.8, 0], [u + 7.4, w * 0.62]]); g.fillStyle = i % 3 === 1 ? '#c8902a' : '#5a1aa8'; g.fill(); g.strokeStyle = i % 3 === 1 ? '#fff0b0' : '#d8a8ff'; g.lineWidth = 1.6; g.stroke(); ob(g, u + 7.4, 0, 2.4, 2.4, '#ffffff'); } for (j = -1; j <= 1; j += 2) { var P = []; for (i = 0; i <= n * 2; i++) P.push([i / (n * 2) * LL + 4, j * (17 + (i % 2 ? 7 : 0))]); g.globalAlpha = a; [['#2a0a5a', 5.4], ['#b06aff', 2.8], ['#f4e8ff', 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; F.path(g, P, true); g.stroke(); }); } g.restore(); i = V.calmN ? 0.5 : (time * 0.6) % 1; G.glow(g, x + ca * LL * i, y + sa * LL * i, 34, '#c88aff', a * 0.9 * gr, 0.6); if (!w4low(V)) for (i = 0; i < 3; i++) G.embers(g, x + ca * LL * (i + 0.5) / 3, y + sa * LL * (i + 0.5) / 3, 46, 62, t, i + 3, i % 2 ? '#ffd86a' : '#c88aff', 6, a); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('okoye', big)];
  K.reg('okoye', big, { motion: big ? '보랏빛 표범과 달리고 큰 창을 세워 버티기' : '보랏빛 표범과 달리고 창을 세우기',
    cast: function (c) { var B = start(c, '#b06aff', 'sink'), s = c.dx < -0.01 ? -1 : 1; c.okO = [c.ux, c.uy]; c.sfx('charge'); c.okAll = [c.fx('c4ok_twirl', { x: c.ux, y: c.uy, a: c.ang, s: s, dur: B[0] })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.okAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { var s = c.dx < -0.01 ? -1 : 1, o = c.okO || [c.ux, c.uy]; (c.okAll = c.okAll || []).push(c.fx('c4ok_cat', { x: o[0], y: o[1], a: c.ang, s: s, len: S.len, big: big, pts: w4pts(c, 8), dur: 0.85 })); c.fx('c4ok_sign', { x: o[0], y: o[1], a: c.ang, len: S.len, dur: big ? 4.6 : 4 }); c.fx('c4ok_plant', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: s, big: big, r: big ? 3 : 2, d: 0.3, dur: big ? 4.2 : 3.6 });
      c.at(0.44, function (c2) { c2.boom('quakeHit').sfx('shieldSlam').shake(0.36); K.G.buzz(c, [60, 30, 120]); }); c.boom('slam').sfx('hf_roar').shake(0.42).stop(0.08).flash('#d8a8ff', 0.05).light(c.cx, c.cy, 48, '#b06aff', 0.8, 0.8); K.G.buzz(c, [80, 40, 150]); } });
});





var JH = { A: [-0.32, 0.5, -0.95], rings: [0.2, 0.44, 0.72, 1], N: 11 };
function jhSky() {      // 은하수: 짙은 남빛 위에 보랏빛 · 푸른 구름과 별 (한 번만 굽는다)
  return K.F4.bake('jh_sky', 170, 110, 3, function (q) { var i, F = K.F4, x, y, r; q.fillStyle = F.lg(q, 0, 0, 170, 110, [0, '#0a0f3a', 0.5, '#182a78', 1, '#0a1238']); q.fillRect(0, 0, 170, 110); q.globalCompositeOperation = 'lighter';
    for (i = 0; i < 26; i++) { x = i / 25 * 170; y = 88 - i / 25 * 62 + (hs(i, 3) - 0.5) * 26; r = 12 + hs(i, 5) * 20; q.fillStyle = F.rg(q, x, y, 0, r, [0, i % 3 === 0 ? 'rgba(168,96,255,.42)' : i % 3 === 1 ? 'rgba(66,140,255,.42)' : 'rgba(120,220,255,.28)', 1, 'rgba(0,0,0,0)']); q.fillRect(x - r, y - r, r * 2, r * 2); }
    for (i = 0; i < 190; i++) { x = hs(i, 11) * 170; y = i % 2 ? hs(i, 13) * 110 : 88 - x / 170 * 62 + (hs(i, 14) - 0.5) * 24; r = 0.25 + hs(i, 15) * hs(i, 16) * 0.9; q.globalAlpha = 0.5 + 0.5 * hs(i, 17); q.fillStyle = i % 5 ? '#ffffff' : '#a8d0ff'; q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); if (r > 0.75) { q.globalAlpha = 0.7; q.fillRect(x - r * 4, y - 0.15, r * 8, 0.3); q.fillRect(x - 0.15, y - r * 4, 0.3, r * 8); } } });
}
function jhBit(k) {      // 하늘 조각 넷: 은하수를 오려 두꺼운 유리 모서리를 단다
  return K.F4.bake('jh_bit' + k, 32, 32, 4, function (q) { var S = [[[3, 9], [17, 2], [29, 12], [21, 29], [8, 24]], [[6, 3], [27, 7], [25, 20], [13, 30]], [[2, 17], [12, 3], [25, 6], [30, 22], [16, 27]], [[10, 2], [21, 5], [28, 27], [5, 21]]][k], F = K.F4, i, a, b;
    F.path(q, S); q.fillStyle = '#050a24'; q.fill(); q.save(); q.clip(); q.drawImage(jhSky(), -40 - k * 22, -30, 170, 110); q.fillStyle = F.lg(q, 0, 0, 32, 32, [0, 'rgba(220,236,255,.75)', 0.3, 'rgba(160,200,255,.12)', 0.62, 'rgba(0,0,0,0)', 1, 'rgba(4,8,40,.65)']); q.fillRect(0, 0, 32, 32); q.globalAlpha = 0.5; q.fillStyle = '#ffffff'; F.path(q, [[3, 19], [20, 0], [23, 0], [5, 23]]); q.fill(); q.restore();
    for (i = 0; i < S.length; i++) { a = S[i]; b = S[(i + 1) % S.length]; q.strokeStyle = a[1] + b[1] < 26 || a[0] + b[0] < 20 ? '#ffffff' : '#6a9ae8'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); } });
}
function jhWeb(cx, cy, sx, sy, sd) {      // 유리 금의 그물: 가운데에서 열한 갈래, 네 겹. 점 P[겹][갈래]
  var P = [], r, i, an, q; for (r = 0; r < 4; r++) { P[r] = []; for (i = 0; i < JH.N; i++) { an = (i + 0.5 * hs(i, sd)) / JH.N * PI2 + (hs(i * 5 + r, sd + 1) - 0.5) * 0.4; q = JH.rings[r] * (r === 3 ? (i % 2 ? 0.66 : 0.92) + 0.26 * hs(i, sd + 2) : 0.8 + 0.4 * hs(i * 3 + r, sd + 3)); P[r][i] = [cx + cos(an) * sx * q, cy + sin(an) * sy * q]; } } return P;
}
function jhCells(P, c) { var out = [], r, i, n = JH.N; out.push(P[0]); for (r = 1; r < 4; r++) for (i = 0; i < n; i++) out.push([P[r - 1][i], P[r][i], P[r][(i + 1) % n], P[r - 1][(i + 1) % n]]); return out; }
function jhHole(g, C, open, sx, sy, cx, cy, a, rim) {      // 열린 칸마다 은하수가 비친다. 모서리는 두꺼운 유리
  var i, j, any = 0; if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.beginPath(); for (i = 0; i < C.length; i++) if (open(i)) { any = 1; for (j = 0; j < C[i].length; j++) g[j ? 'lineTo' : 'moveTo'](C[i][j][0], C[i][j][1]); g.closePath(); }
  if (!any) { g.restore(); return; } g.save(); g.lineJoin = 'round'; g.strokeStyle = '#040820'; g.lineWidth = 4; g.stroke(); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(jhSky(), cx - sx * 1.12, cy - sy * 1.2, sx * 2.24, sy * 2.4); g.restore();
  var n = JH.N, r, p, q; function seg(u, v) { g.moveTo(u[0], u[1]); g.lineTo(v[0], v[1]); }
  function edge(inner) { g.beginPath(); for (i = 1; i < C.length; i++) { r = Math.floor((i - 1) / n); p = (i - 1) % n; q = C[i]; var me = !!open(i), nx = !!open(1 + r * n + (p + 1) % n), up = r < 2 ? !!open(i + n) : false, dn = r ? !!open(i - n) : !!open(0); if (inner) { if (me && nx && hs(i, 61) < 0.4) seg(q[2], q[3]); if (me && up && hs(i, 63) < 0.3) seg(q[1], q[2]); } else { if (me !== nx) seg(q[2], q[3]); if (me !== up) seg(q[1], q[2]); if (!r && me !== dn) seg(q[0], q[3]); } } }
  g.globalCompositeOperation = 'lighter'; g.lineJoin = g.lineCap = 'round'; var A = g.globalAlpha * rim; edge(0); g.strokeStyle = '#2f6cff'; g.globalAlpha = A * 0.4; g.lineWidth = 4.6; g.stroke(); g.globalAlpha = A; g.strokeStyle = '#6aa4ff'; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.6; g.stroke();
  edge(1); g.globalAlpha = A * 0.22; g.strokeStyle = '#a8ccff'; g.lineWidth = 0.7; g.stroke(); g.restore();
}
function jhLines(P, grow, cx, cy) { return function (g) { var i, r, q, a, b, n = JH.N; g.beginPath(); for (i = 0; i < n; i++) { a = [cx, cy]; for (r = 0; r < 4; r++) { q = (grow * 1.05 - (r ? JH.rings[r - 1] : 0)) / (JH.rings[r] - (r ? JH.rings[r - 1] : 0)); if (q <= 0) break; q = Math.min(1, q); b = P[r][i]; if (!r) g.moveTo(a[0], a[1]); g.lineTo(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q); a = b; } }
  for (r = 0; r < 3; r++) if (grow > JH.rings[r]) for (i = 0; i < n; i++) if (hs(i * 3 + r, 9) < 0.5) { a = P[r][i]; b = P[r][(i + 1) % n]; g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } }; }
kind('jh_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 긴 칼금 하나: 대상을 가로질러 화면 끝까지 달리고, 끝 박자까지 허공에 가늘게 남았다가 함께 터진다
  var G = K.G, el = f * p.dur, o = at(V, p), cx = o[0], cy = o[1] - 8, an = JH.A[p.n % 3] + (p.r ? PI / 2 : 0), c = cos(an), s = sin(an), dr = p.n % 2 ? -1 : 1, L = 96, h = out(u01(el / 0.13)), q = el / 0.34, b = el - p.brk, w, R = 34;
  if (q < 1) { w = (1 - q); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, cy); g.rotate(an); g.scale(dr, 1); var x1 = -L + 2 * L * h, x0 = -L + 2 * L * out(u01((el - 0.1) / 0.22)) * 0.86;
    [[11, '#2a5cff', 0.35], [5.4, '#7ab0ff', 0.95], [2.2, '#ffffff', 1]].forEach(function (C) { g.fillStyle = C[1]; g.globalAlpha = C[2] * Math.min(1, w * 1.6); g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo((x0 + x1) / 2, -C[0], x1, 0); g.quadraticCurveTo((x0 + x1) / 2, C[0] * 0.5, x0, 0); g.fill(); }); g.restore();
    G.slash(g, cx, cy, an + (dr > 0 ? 0 : PI), R, q, '#5a96ff', { arc: 2.5, w: 0.34, dir: dr, stay: 0.5 });
    G.flare(g, cx + c * dr * (x1), cy + s * dr * x1, 15 * w, '#bcd8ff', w, an); if (el < 0.12) G.glow(g, cx, cy, 24, '#dfeaff', 1 - el / 0.12);
    if (!V.calmN) G.sparks(g, cx, cy, q, p.n + 3, '#a8ccff', { n: 11, r: 38, up: 0.5, len: 10 }); }
  if (el > 0.08) { w = b > 0 ? 1 - u01(b / 0.34) : 0.62 + 0.16 * sin(el * 23 + p.n); var wd = b > 0 ? 1.2 + 5.5 * (1 - u01(b / 0.34)) : 0.8, sh = b > 0 ? 1.15 : 0.8; if (w > 0) K.F4.neon(g, function (q2) { q2.beginPath(); q2.moveTo(cx - c * L * sh, cy - s * L * sh); q2.lineTo(cx + c * 2, cy + s * 2 - 1.5); q2.lineTo(cx + c * L * sh, cy + s * L * sh); }, wd, '#5a96ff', w); }
} });
kind('jh_crack', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, o = at(V, p), S = F.scr(V), W = p.big ? 1 : 0.84, sx = 72 * W, sy = 39 * W, cx = o[0] + 16 * (p.sd2 || 1), cy, wait = p.wait, b = el - wait, low = w4low(V), t = V.calmN ? 0 : time, i, j, q, k, grow, st, P, C, a;
  if (b <= 0 || !p.fix) p.fix = [cx, Math.max(S.y0 + sy * 0.8, o[1] - 88), o[0], o[1] + 4]; cx = p.fix[0]; cy = p.fix[1]; var gx = p.fix[2], gy = p.fix[3];
  if (!p.web) { p.web = jhWeb(0, 0, sx, sy, 4); p.cel = jhCells(p.web); } P = p.web; C = p.cel;
  g.save(); g.translate(cx, cy);
  if (b < 0) { st = 0; p.cuts.forEach(function (T) { if (el >= T) st += 1; }); var m = p.cuts.length + 1, last = el - (p.cuts.length ? p.cuts[p.cuts.length - 1] : 0); q = st / m + out(u01((st ? el - p.cuts[st - 1] : el) / 0.18)) / m; grow = 0.3 + 0.38 * q + 0.32 * Math.pow(u01(last / (wait - (p.cuts.length ? p.cuts[p.cuts.length - 1] : 0))), 2);
    G.soft(g, 0, 0, sx * 1.25 * grow, '#060a28', 0.55, sy / sx); G.glow(g, 0, 0, sx * 0.9 * grow, '#2a4cd0', 0.4 + 0.2 * sin(el * 16), sy / sx);
    jhHole(g, C, function (n) { return n === 0 ? grow > 0.42 : hs(n, 21) < (grow - 0.45) * 0.75 && (1 + Math.floor((n - 1) / JH.N)) / 3.4 < grow; }, sx, sy, 0, 0, 1, 0.9);
    F.neon(g, jhLines(P, grow, 0, 0), 0.8 + 0.7 * grow * grow, '#6aa4ff', 1);
    if (!low) { k = Math.floor(el * 4); for (i = k - 2; i <= k; i++) { q = (el - i / 4) / 0.75; if (i < 0 || q < 0 || q > 1) continue; F.put(g, jhBit(i & 3), (hs(i, 6) - 0.5) * sx * 1.2 * grow, sy * 0.3 + 74 * q * q, 0.24, 0.24, i + q * 7, 1 - q * q); } G.embers(g, 0, sy * 0.6, sx * 1.4, sy * 1.5, t * 1.4, 8, '#8ab8ff', 8, grow * 0.9); }
    g.restore(); return; }
  var heal = u01((b - 1) / (p.dur - wait - 1.05)), A = 1;

  var ord = function (n) { return n === 0 ? 0.97 : 0.97 - 0.3 * Math.floor((n - 1) / JH.N + 1) + 0.26 * hs(n, 31); };
  G.soft(g, 0, 0, sx * 1.3 * (1 - heal * 0.6), '#060a28', 0.5 * (1 - heal), sy / sx); q = u01(b / 0.3); if (q < 1) G.glow(g, 0, 0, sx * (1 + q * 0.5), '#9cc4ff', (1 - q) * 0.9, sy / sx);
  jhHole(g, C, function (n) { return heal < ord(n); }, sx * (1 + 0.06 * q), sy * (1 + 0.06 * q), 0, 0, 1, 0.8);
  for (i = 0; i < C.length; i++) { q = (heal - ord(i)) / 0.09; if (q <= 0 || q >= 1) continue; F.path(g, C[i]); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - q) * 0.8; g.fillStyle = '#8ab8ff'; g.fill(); g.restore(); }      // 칸이 맞물려 닫히는 반짝임
  if (!low) for (i = 0; i < 6; i++) if (heal < 0.8) G.flare(g, (hs(i, 3) - 0.5) * sx * 1.1, (hs(i, 5) - 0.5) * sy, 5 + 3 * sin(t * 4 + i * 2), '#a8ccff', (0.5 + 0.5 * sin(t * 5 + i * 1.7)) * (1 - heal));
  g.restore();

  q = u01(b / 0.9); if (!V.calmN) { a = (1 - q) * (b < 0.05 ? b / 0.05 : 1); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 7; i++) { var u = (i - 3) / 3, wd = (i === 3 ? 15 : 5 + 4 * hs(i, 2)) * (1 - 0.6 * q), ax = cx + u * sx * 0.55, bx = gx + u * 50; g.globalAlpha = a * (i === 3 ? 0.85 : 0.45); g.fillStyle = F.lg(g, ax, cy, bx, gy, [0, 'rgba(150,196,255,.95)', 0.7, 'rgba(70,120,255,.75)', 1, 'rgba(60,110,255,0)']); F.path(g, [[ax - wd * 0.5, cy], [ax + wd * 0.5, cy], [bx + wd * 1.5, gy + 4], [bx - wd * 1.5, gy + 4]]); g.fill(); } g.globalAlpha = a; g.fillStyle = F.lg(g, cx, cy, gx, gy, [0, 'rgba(255,255,255,.9)', 0.85, 'rgba(230,242,255,.9)', 1, 'rgba(255,255,255,0)']); F.path(g, [[cx - 2.5, cy], [cx + 2.5, cy], [gx + 6 * (1 - q), gy + 2], [gx - 6 * (1 - q), gy + 2]]); g.fill(); g.restore(); }
  q = u01(b / 0.55); G.ring(g, gx, gy, 10 + (p.big ? 78 : 60) * out(q), '#5a96ff', (1 - q), { w: 7 * (1 - q) + 0.8, sq: 0.5 }); q = u01((b - 0.1) / 0.6); if (b > 0.1) G.ring(g, gx, gy, 6 + (p.big ? 58 : 44) * out(q), '#cfe2ff', (1 - q) * 0.8, { w: 3 * (1 - q) + 0.5, sq: 0.5 });
  q = u01(b / 0.5); if (!V.calmN) { G.lines(g, gx, gy - 8, 12 + 30 * q, 40 + 50 * q, 13, 5, '#bcd8ff', (1 - q) * 0.8, 0.7); G.sparks(g, gx, gy - 8, q, 9, '#a8ccff', { n: low ? 8 : 18, r: 64, up: 0.8, len: 11 }); }

  var n = low ? 7 : p.big ? 17 : 12; for (j = 0; j < n; j++) { var D = jhFall(j, W), fq = (b - D.d) / 0.3; if (fq <= 0 || fq >= 1) continue; a = cx + D.x * 0.7; i = cy + D.y; F.put(g, jhBit(j & 3), a + (gx + D.gx - a) * fq, i + (gy + D.gy - i) * fq * fq, D.s, D.s, j + fq * (4 + j % 3) * (j % 2 ? 1 : -1), 1); G.streak(g, a + (gx + D.gx - a) * fq * 0.6, i + (gy + D.gy - i) * fq * fq * 0.55, a + (gx + D.gx - a) * fq, i + (gy + D.gy - i) * fq * fq, 2.6, '#5a8cff', 0.45); }
} });
function jhFall(j, W) { var an = j * 2.4 + hs(j, 3), r = 0.35 + 0.65 * hs(j, 5); return { d: 0.02 + hs(j, 4) * 0.34, x: (hs(j, 7) - 0.5) * 110 * W, y: (hs(j, 8) - 0.5) * 36, gx: cos(an) * 66 * W * r, gy: sin(an) * 31 * W * r, s: 0.3 + 0.42 * hs(j, 2) * hs(j, 6) + (j % 5 === 0 ? 0.22 : 0), r: (hs(j, 11) - 0.5) * 1.3 }; }
kind('jh_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 고인 밤하늘과 꽂힌 조각
  var G = K.G, F = K.F4, b = f * p.dur, W = p.big ? 1 : 0.84, gx = x, gy = y + 4, low = w4low(V), t = V.calmN ? 0 : time, heal = u01((b - 1.1) / (p.dur - 1.15)), sx = 64 * W, sy = 31 * W, k = out(u01(b / 0.28)), i, q, D, n = low ? 7 : p.big ? 17 : 12;
  if (!p.web) { p.web = jhWeb(0, 0, sx, sy, 14); p.cel = jhCells(p.web); }
  g.save(); g.translate(gx, gy); G.soft(g, 0, 0, sx * 1.5, '#04071c', 0.75 * (1 - heal * heal), 0.5); g.scale(0.3 + 0.7 * k, 0.3 + 0.7 * k);
  jhHole(g, p.cel, function (m) { return heal < (m === 0 ? 0.98 : 0.98 - 0.3 * Math.floor((m - 1) / JH.N + 1) + 0.28 * hs(m, 33)); }, sx, sy, 0, 0, 1, 0.75 + 0.25 * sin(t * 3)); G.glow(g, 0, 0, sx, '#3a6cff', (1 - heal) * (0.3 + 0.5 * (1 - u01(b / 0.5))), 0.5);
  if (!low) for (i = 0; i < 7; i++) G.flare(g, (hs(i, 41) - 0.5) * sx * 1.2, (hs(i, 43) - 0.5) * sy * 1.1, 4 + 3 * sin(t * 3.4 + i * 2), '#a8ccff', u01(0.5 + 0.6 * sin(t * 4 + i * 1.9)) * (1 - heal)); g.restore();
  for (i = 0; i < n; i++) { D = jhFall(i, W); q = b - D.d - 0.3; if (q < 0) continue; var go = u01((heal - 0.25 - 0.6 * hs(i, 51)) / 0.13), s = D.s * (1 + 0.25 * (1 - u01(q / 0.12))), px = gx + D.gx, py = gy + D.gy; if (go >= 1) continue;
    G.soft(g, px, py + 2, 15 * s, '#02040f', 0.7 * (1 - go), 0.45); g.save(); g.beginPath(); g.rect(px - 30, py - 40, 60, 40 + 6 * s); g.clip(); F.put(g, jhBit(i & 3), px, py - 7 * s - go * 10, s, s * 1.15, D.r, 1 - go); g.restore(); G.glow(g, px, py, 9 * s, '#5a96ff', 0.5 * (1 - go), 0.5);
    if (q < 0.3 && !V.calmN) G.sparks(g, px, py, q / 0.3, i, '#bcd8ff', { n: 5, r: 15, up: 0.7 }); if (go > 0) G.flare(g, px, py - 7 - go * 12, 8 * (1 - go), '#dfeaff', 1 - go); }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('junghyuk', big)].beats, wait = B[B.length - 1] - B[0];
  K.reg('junghyuk', big, { motion: big ? '쉬지 않고 그어 하늘째 깨뜨리기' : '한 번 긋고 하늘을 깨뜨리기',
    cast: function (c) { start(c, '#7ab0ff', 'back'); c.sfx('charge'); K.G.buzz(c, 12); c.jhF = []; },
    cancel: function (c) { (c.jhF || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var t = tgt(c), q = t.q, now = B[i] - B[0]; function add(k, o) { o.x = o.lx = q[0]; o.y = o.ly = q[1]; o.tid = t.id; o.big = big; var z = c.fx(k, o); if (z) c.jhF.push(z); return z; }
      if (!i) add('jh_crack', { wait: wait, cuts: B.slice(1, -1).map(function (T) { return T - B[0]; }), sd2: c.dx < -0.3 ? -1 : 1, dur: wait + 4.2 });
      if (!L) add('jh_cut', { n: i, r: Math.abs(c.dy) > Math.abs(c.dx) * 1.2 ? 1 : 0, brk: wait - now, dur: wait - now + 0.36 }); else { c.fx('jh_pool', { x: q[0], y: q[1], big: big, dur: 4.2 }); c.at(0.3, function (c2) { c2.shake(0.2).sfx('iceBreak'); }); }
      c.sfx(L ? 'iceBreak' : 'slash').shake(L ? 0.42 : 0.16).stop(L ? 0.08 : 0.03).light(q[0], q[1], 40, '#7ab0ff', 0.7, L ? 0.8 : 0.3); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) c.boom('quakeHit').flash('#a8ccff', 0.06); } });
});





function djTome() {      // 내려다본 책 한 권 (190 × 108). 가운데 골이 x 95
  return K.F4.bake('dj_tome', 190, 108, 3, function (q) { var F = K.F4, i, sd;
    q.fillStyle = 'rgba(8,6,2,.55)'; q.beginPath(); q.ellipse(95, 62, 93, 44, 0, 0, PI2); q.fill();
    q.fillStyle = '#1d0f08'; q.beginPath(); q.moveTo(95, 17); q.quadraticCurveTo(40, 4, 5, 14); q.lineTo(3, 92); q.quadraticCurveTo(44, 86, 95, 101); q.quadraticCurveTo(146, 86, 187, 92); q.lineTo(185, 14); q.quadraticCurveTo(150, 4, 95, 17); q.fill();
    q.fillStyle = F.lg(q, 0, 10, 0, 98, [0, '#8a5630', 0.5, '#6a3c20', 1, '#3e2010']); q.beginPath(); q.moveTo(95, 19); q.quadraticCurveTo(42, 6, 7, 16); q.lineTo(5, 89); q.quadraticCurveTo(44, 83, 95, 98); q.quadraticCurveTo(146, 83, 185, 89); q.lineTo(183, 16); q.quadraticCurveTo(148, 6, 95, 19); q.fill();
    q.strokeStyle = '#d8a850'; q.lineWidth = 0.9; q.stroke(); [[10, 19], [180, 19], [8, 85], [182, 85]].forEach(function (c) { q.fillStyle = '#e8c068'; q.beginPath(); q.arc(c[0], c[1], 2.6, 0, PI2); q.fill(); q.fillStyle = '#8a5a1c'; q.beginPath(); q.arc(c[0], c[1], 1.2, 0, PI2); q.fill(); });
    for (sd = -1; sd < 2; sd += 2) { for (i = 5; i >= 0; i--) { q.fillStyle = i % 2 ? '#c9b27c' : '#efe0b4'; q.beginPath(); q.moveTo(95, 17 + i); q.quadraticCurveTo(95 + sd * 44, 4 + i, 95 + sd * 80, 15 + i * 0.8); q.lineTo(95 + sd * (81 + i * 0.5), 82 + i); q.quadraticCurveTo(95 + sd * 44, 75 + i, 95, 90 + i); q.fill(); }
      q.fillStyle = F.lg(q, 95, 0, 95 + sd * 82, 0, [0, '#8a6c3c', 0.06, '#c4ae78', 0.2, '#e6d6a8', 0.5, '#eee0b6', 0.85, '#dccb98', 1, '#bda870']); q.beginPath(); q.moveTo(95, 17); q.quadraticCurveTo(95 + sd * 44, 4, 95 + sd * 80, 15); q.lineTo(95 + sd * 81, 82); q.quadraticCurveTo(95 + sd * 44, 75, 95, 90); q.fill(); }
    q.strokeStyle = '#5a3e1c'; q.globalAlpha = 0.7; q.lineWidth = 1; q.beginPath(); q.moveTo(95, 17); q.lineTo(95, 90); q.stroke(); });
}

function djText(g, W, from, to, col, w, a) { var sd, r, i, x0, x1, n, y, L = 9, tot = L * 2, u0, u1; if (!(a > 0) || to <= from) return; g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath();
  for (sd = 0; sd < 2; sd++) for (r = 0; r < L; r++) { n = (sd * L + r) / tot; var cut0 = u01((from - n) * tot), cut1 = u01((to - n) * tot); if (cut1 <= cut0) continue; x0 = 0.1; i = 0; var end = r === L - 1 ? 0.55 : 0.92; while (x0 < end) { x1 = Math.min(end, x0 + 0.06 + 0.12 * hs(i + r * 7, sd + 3)); u0 = Math.max(x0, 0.1 + cut0 * 0.82); u1 = Math.min(x1, 0.1 + cut1 * 0.82); if (u1 > u0) { var f0 = sd ? u0 : 1 - u0, f1 = sd ? u1 : 1 - u1; g.moveTo((sd ? f0 : -f0) * 80 * W, djY(r, f0)); g.lineTo((sd ? f1 : -f1) * 80 * W, djY(r, f1)); } x0 = x1 + 0.025; i++; } }
  g.stroke(); g.restore(); }
function djY(r, u) { return -33 + r * 7.1 - 12 * sin(PI * Math.min(1, u * 0.95)) * 0.75 + 2.5 * (1 - u); }      // 종이가 부푼 만큼 줄도 휜다
kind('dj_tome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, op = V.calmN ? 1 : G.back(u01(el / 0.32)), cl = u01((el - (p.dur - 0.55)) / 0.5), W = Math.max(0.02, op * (1 - cl * cl)), a = Math.min(1, el / 0.1), hit = el - p.hit, t = V.calmN ? 0 : time, glow = hit > 0 ? 1 - cl : 0, S = p.big ? 1 : 0.86, q; y += 6;
  G.soft(g, x, y, 112 * S, '#140e04', 0.6 * a * (1 - cl), 0.52); g.save(); g.translate(x, y); g.scale(S, S); g.globalAlpha *= a;
  if (hit > 0) G.glow(g, 0, 0, 120, '#ffb838', (0.34 + 0.5 * (1 - u01(hit / 0.5)) + 0.06 * sin(t * 3)) * (1 - cl), 0.52);
  g.save(); g.scale(W, 1); g.imageSmoothingEnabled = true; g.drawImage(djTome(), -95, -56, 190, 108); g.restore();
  if (cl < 0.9) { q = out(u01((el - 0.12) / (p.hit - 0.12))); if (hit < 0) { djText(g, W, 0, 1 - q, '#5a4220', 1.5, 0.85); var hd = 1 - q, n = Math.min(17, Math.floor(hd * 18)), rr = n % 9, uu = n < 9 ? 1 - (0.1 + (hd * 18 - n) * 0.82) : 0.1 + (hd * 18 - n) * 0.82; if (q > 0 && q < 1) G.flare(g, (n < 9 ? -1 : 1) * uu * 80 * W, djY(rr, uu), 11, '#ffe8a0', 1, el * 6); }
    else { q = u01(hit / 0.55); g.save(); g.globalCompositeOperation = 'multiply'; djText(g, W, 0, q, '#c07a10', 1.9, 0.95 * (1 - cl)); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; djText(g, W, 0, q, '#ff9a10', 1.5, (0.5 + 0.4 * (1 - u01(hit / 1))) * (1 - cl)); var sw = (hit * 0.55) % 1; if (hit > 0.6 && !V.calmN) djText(g, W, Math.max(0, sw - 0.14), sw, '#fff2b0', 1.7, 0.9 * (1 - cl)); g.restore(); } }

  g.save(); g.globalAlpha *= 1 - u01((el - (p.dur - 0.12)) / 0.12); var bw = sin(t * 2.4) * 2; g.fillStyle = '#5e0c18'; K.F4.path(g, [[-3, -37], [3, -37], [3.4, 34], [5 + bw, 58], [1 + bw, 53], [-3.6 + bw, 58], [-3.4, 34]]); g.fill(); g.fillStyle = K.F4.lg(g, -3, 0, 3, 0, [0, '#ff6a70', 0.4, '#e02840', 1, '#9a1428']); K.F4.path(g, [[-2.1, -37], [2.1, -37], [2.4, 34], [3.8 + bw, 55.4], [0.8 + bw, 51.4], [-2.6 + bw, 55.4], [-2.4, 34]]); g.fill(); if (hit > 0 && !V.calmN) { q = (hit * 0.8) % 1; G.flare(g, 0.4 + bw * q * 0.6, -37 + q * 88, 8 * sin(PI * q), '#ffc0c8', sin(PI * q)); } g.restore();
  if (cl > 0) { G.glow(g, 0, -4, 26 * (1 - cl), '#ffd870', 1, 2); G.flare(g, 0, -4, 40 * sin(PI * cl), '#ffe8a0', 1 - cl); }
  if (hit > 0 && hit < 0.7) { q = hit / 0.7; G.ring(g, 0, 0, 30 + 100 * out(q), '#ffc850', 1 - q, { w: 5 * (1 - q) + 0.6, sq: 0.52 }); }
  g.restore();
} });
kind('dj_leaf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 거꾸로 넘어가는 큰 책장과, 박자에 책 골에서 일어서는 빛
  var G = K.G, F = K.F4, el = f * p.dur, hit = el - p.hit, S = p.big ? 1 : 0.86, n = p.big ? 9 : 4, T = p.big ? 0.34 : 0.4, i, q, th, c, h, W = 79, low = w4low(V), t = V.calmN ? 0 : time; y += 6;
  g.save(); g.translate(x, y); g.scale(S, S);
  if (!V.calmN) for (i = 0; i < n; i++) { q = (el - 0.16 - i * (p.big ? 0.085 : 0.17)) / T; if (q <= 0 || q >= 1) continue; th = PI * G.io(q); c = cos(th); h = sin(th); var ex = W * c, lf = 46 * h, bx = W * 0.5 * c - (1 - Math.abs(c)) * 9, bl = lf * 0.62 + 9 * (1 - h);      // 책장: 골에서 바깥 모서리까지 휜 면. 들린 만큼 위로
    g.save(); g.globalAlpha *= 0.74 * Math.min(1, q * 8, (1 - q) * 8); g.fillStyle = F.lg(g, 0, 0, ex || 1, 0, [0, '#cdb478', 0.3, c > 0 ? '#fffaea' : '#f0e0b0', 0.8, c > 0 ? '#ffffff' : '#dcc890', 1, '#fffdf2']); g.strokeStyle = '#6a4c20'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(0, -39); g.quadraticCurveTo(bx, -42 - bl, ex, -41 - lf); g.lineTo(ex, 26 - lf); g.quadraticCurveTo(bx, 24 - bl, 0, 34); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#a08850'; g.lineWidth = 1.1; g.globalAlpha *= 0.6; g.beginPath(); for (var r = 0; r < 6; r++) { g.moveTo(bx * 0.35, -29 + r * 10 - bl * 0.45); g.quadraticCurveTo(bx, -31 + r * 10 - bl, ex * 0.9, -31 + r * 10 - lf * 0.92); } g.stroke(); g.restore(); }
  if (hit > 0) { q = u01(hit / 1.5); if (!V.calmN && q < 1) { var a = Math.min(1, hit / 0.07) * (1 - q), top = 120 * out(u01(hit / 0.25)); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { var w = [17, 7, 2][i] * (1 - 0.5 * q); g.globalAlpha = a * [0.4, 0.6, 0.9][i]; g.fillStyle = F.lg(g, 0, 34, 0, -38 - top, [0, 'rgba(255,214,110,0)', 0.2, ['#ffa820', '#ffd870', '#ffffff'][i], 1, 'rgba(255,190,70,0)']); F.path(g, [[-w * 0.5, 34], [w * 0.5, 34], [w * 1.4, -38 - top], [-w * 1.4, -38 - top]]); g.fill(); } g.restore(); }      // 골에서 일어서는 빛의 막
    if (!low) { G.embers(g, 0, 30, 150, 84, t * 1.2, 7, '#ffd870', 16, (1 - u01((hit - p.dur + p.hit + 1) / 0.9)) * 0.9); for (i = 0; i < (p.big ? 7 : 4); i++) { var d = hit - i * 0.07, TT = 1.7 + 0.5 * hs(i, 3), u = u01(d / TT), sd = i % 2 ? 1 : -1; if (d <= 0 || u >= 1) continue; djSheet(g, sd * (8 + (52 + 34 * hs(i, 4)) * out(u)) + sin(u * 8 + i) * 6, -20 - (62 + 20 * hs(i, 6)) * sin(PI * Math.min(0.5, u * 1.6)) + 74 * u * u, 5.2, sin(u * 7 + i) * 0.9, cos(u * 12 + i), Math.min(1, d / 0.1, (1 - u) * 3)); } } }
  g.restore();
} });
function djSheet(g, x, y, s, rot, flip, a) { if (!(a > 0)) return; fr(g, x, y, rot, function () { var w = s * Math.max(0.12, Math.abs(flip)), i; g.globalAlpha *= a; g.fillStyle = '#5a4220'; g.fillRect(-w - 0.7, -s * 1.3 - 0.7, w * 2 + 1.4, s * 2.6 + 1.4); g.fillStyle = K.F4.lg(g, -w, 0, w, 0, flip < 0 ? [0, '#d8c48c', 1, '#f0e0b0'] : [0, '#fffdf2', 1, '#f0e0b0']); g.fillRect(-w, -s * 1.3, w * 2, s * 2.6); g.fillStyle = '#c8962c'; for (i = -2; i < 3; i++) g.fillRect(-w * 0.72, i * s * 0.42, w * (i === 2 ? 0.8 : 1.44), 0.6); }); }
kind('dj_band', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군 둘레: 금빛 줄글 띠 둘이 비스듬히 거꾸로 감기며 발밑에서 머리로 오른다. 뒤로 도는 쪽은 옅다
  var G = K.G, o = at(V, p), el = f * p.dur, a = Math.min(1, el / 0.12, (p.dur - el) / 0.5), cx = o[0], n, i, pass, sp = V.calmN ? 0 : -el * 5.5; if (!(a > 0)) return;
  G.pool(g, cx, o[1] + 3, 17, '#ffc040', a * 0.35); if (el < 0.3) G.pillar(g, cx, o[1] + 6, 6, 40, '#ffc040', (1 - el / 0.3) * 0.7);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'butt';
  for (n = 0; n < (p.big ? 2 : 1); n++) { var q = u01(el / 0.5 - n * 0.16), by = o[1] + 6 - (7 + n * 11) * out(q) - (V.calmN ? 0 : 1.5 * sin(el * 3 + n)), R = (13 - n * 1.5) * out(u01(q * 2)), tilt = n % 2 ? -0.2 : 0.2; if (q <= 0) continue;
    for (pass = 0; pass < 2; pass++) { g.beginPath(); for (i = 0; i < 20; i++) { var an = (i + (hs(i, n) < 0.5 ? 0.1 : 0)) / 20 * PI2 + sp * (n % 2 ? 0.8 : 1), ln = 0.1 + 0.16 * hs(i, n + 4), fr2 = sin(an + ln / 2) > 0; if (fr2 !== !!pass) continue; g.moveTo(cx + cos(an) * R, by + sin(an) * R * 0.36 + cos(an) * R * tilt); g.lineTo(cx + cos(an + ln) * R, by + sin(an + ln) * R * 0.36 + cos(an + ln) * R * tilt); }
      g.strokeStyle = '#ff9a10'; g.globalAlpha = a * (pass ? 0.3 : 0.1); g.lineWidth = 3.6; g.stroke(); g.strokeStyle = pass ? '#ffe08a' : '#c88a20'; g.globalAlpha = a * (pass ? 0.9 : 0.35); g.lineWidth = 1.3; g.stroke(); } }
  g.restore(); if (!w4low(V)) G.embers(g, cx, o[1] + 4, 24, 34, V.calmN ? 0 : time, p.sd, '#ffe08a', 5, a);
} });
[false, true].forEach(function (big) {
  K.reg('dokja', big, { motion: big ? '땅에 펼친 책을 거꾸로 넘겨 모두 되감기' : '땅에 펼친 책을 거꾸로 넘겨 아군 되감기',
    cast: function (c) { var B = start(c, '#ffe8a0', 'rise'), o = { x: c.ux, y: c.uy, big: big, hit: B[0], dur: B[0] + (big ? 4.6 : 4) }; c.sfx('hf_paper'); c.djAll = [c.fx('dj_tome', o), c.fx('dj_leaf', { x: c.ux, y: c.uy, big: big, hit: B[0], dur: o.dur })]; if (!c.calm) c.at(0.3, function (c2) { c2.sfx('hf_paper'); }); if (big) c.wash('#ffe8a0', 0.06, 1.0); K.G.buzz(c, 12); },
    cancel: function (c) { (c.djAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { c.sfx('heal').sfx('star').flash('#ffe8a0', 0.05).light(c.ux, c.uy, 44, '#ffc850', 0.8, 1).shake(0.12); K.G.buzz(c, [60, 40, 110]); c.who(true, function (x, y, n, u) { c.fx('dj_band', { x: x, y: y, tid: u && u.id, lx: x, ly: y, big: big, dur: big ? 2.6 : 2.1 }); }, 8); c.at(big ? 4 : 3.4, function (c2) { c2.sfx('hf_paper'); }); } });
});




kind('sy_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, w = V.vu[p.uid], q = out(u01(f / 0.6)), i, a = 1 - u01((f - 0.7) / 0.3); if (w) w.alpha = Math.max(0.02, u01((f - 0.4) / 0.4));      // 사람 꼴로 그어지는 선과 펜끝의 빛
  var P = [[x - 5, y + 5], [x - 4, y - 8], [x - 8, y - 15], [x - 4, y - 24], [x, y - 27], [x + 4, y - 24], [x + 8, y - 15], [x + 4, y - 8], [x + 5, y + 5]], n = q * (P.length - 1), Q = [], k; for (i = 0; i <= n; i++) Q.push(P[i]); k = n - Math.floor(n); i = Math.floor(n); if (i < P.length - 1) Q.push([P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]); g.save(); g.globalAlpha *= a; g.lineCap = g.lineJoin = 'round'; [['#ffffff', 5.4], ['#14141c', 3.2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; K.F4.path(g, Q, true); g.stroke(); }); g.restore(); i = Q[Q.length - 1]; if (q < 1) { syPen(g, i[0], i[1], 0.3, a); } var h = u01((f - 0.55) / 0.45); if (h > 0) G.ring(g, x, y + 6, 4 + 20 * out(h), '#8a8a9a', 1 - h, { w: 2, sq: 0.5 }); } });
function syPen(g, x, y, s, a) {      // 만년필 (촉 끝이 (x, y))
  var c = K.F4.bake('sy_pen', 150, 34, 4, function (q) { var F = K.F4; q.translate(0, 17); F.path(q, [[1, 0], [20, -6.4], [30, -6.4], [30, 6.4], [20, 6.4]]); q.lineJoin = 'round'; q.lineWidth = 3; q.strokeStyle = '#1a1208'; q.stroke(); q.fillStyle = F.lg(q, 0, -6, 0, 6, [0, '#fff6c8', 0.48, '#e8b840', 0.52, '#8a5c10', 1, '#f0c850']); q.fill(); ob(q, 20, 0, 1.9, 1.9, '#1a1208'); q.strokeStyle = '#1a1208'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(2, 0); q.lineTo(19, 0); q.stroke(); q.fillStyle = '#0a0a10'; q.fillRect(29, -9.6, 116, 19.2); ob(q, 145, 0, 4, 9.6, '#0a0a10'); q.fillStyle = F.lg(q, 0, -9, 0, 9, [0, '#8a8aa0', 0.3, '#34343f', 1, '#101018']); q.fillRect(30.4, -8.2, 114, 16.4); q.fillStyle = F.lg(q, 0, -9, 0, 9, [0, '#fff6c8', 0.5, '#e0b040', 1, '#7a5010']); q.fillRect(32, -9, 4, 18); q.fillRect(82, -9, 7, 18); q.fillRect(92, -11.4, 44, 3.4); q.fillStyle = 'rgba(255,255,255,.5)'; q.fillRect(38, -6.4, 42, 1.6); }); g.save(); g.translate(x, y); g.rotate(-1.02); K.F4.put(g, c, 75 * s, 0, s, s, 0, a); g.restore(); }
function syBrush(g, P, w, col, a, sd) {      // 마른 붓결이 있는 굵은 먹 획. 길의 점들을 따라 굵기가 변하고 끝이 갈라진다
  var i, j, n = P.length - 1, A = [], Bb = []; if (n < 1 || !(a > 0)) return; function nrm(i) { var p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; } for (i = 0; i <= n; i++) { var u = i / n, N = nrm(i), ww = w * Math.pow(sin(PI * Math.min(1, u * 0.86 + 0.1)), 0.6) * (0.86 + 0.28 * hs(i, sd)); A.push([P[i][0] + N[0] * ww, P[i][1] + N[1] * ww]); Bb.unshift([P[i][0] - N[0] * ww * 0.9, P[i][1] - N[1] * ww * 0.9]); } g.save(); g.globalAlpha *= a; g.lineJoin = g.lineCap = 'round'; K.F4.path(g, A.concat(Bb)); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2.4; g.stroke(); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(232,228,240,.4)'; g.lineWidth = 0.8; for (j = -2; j < 3; j++) { g.beginPath(); for (i = Math.floor(n * 0.45); i <= n; i++) { N = nrm(i); g[i > Math.floor(n * 0.45) ? 'lineTo' : 'moveTo'](P[i][0] + N[0] * w * j * 0.3, P[i][1] + N[1] * w * j * 0.3); } if (hs(j + 3, sd) < 0.8) g.stroke(); } g.restore(); }
var SYP = [[-1, -0.55, 1, 0.5, 0.35], [1, -0.7, -1, 0.35, -0.3], [-0.9, 0.55, 0.95, -0.2, -0.5], [-1.15, -0.75, 1.15, 0.7, 0.2], [1.15, -0.8, -1.1, 0.75, 0.15]];
function syPath(k, x, y, R, q) { var S = SYP[k % 5], P = [], i, n = 14; for (i = 0; i <= n; i++) { var u = i / n * q, b = sin(PI * u) * S[4] * R; P.push([x + (S[0] + (S[2] - S[0]) * u) * R + b * 0.4, y + (S[1] + (S[3] - S[1]) * u) * R * 0.62 - b * 0.55]); } return P; }
kind('sy_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.7), op = V.calmN ? 1 : G.back(u01(el / 0.26)), i, burn = p.fire && el > p.fin ? u01((el - p.fin - 0.25) / 2.6) : 0, W = 76, H = 41, c = F.bake('sy_paper', 160, 88, 3, function (q) { var j, k; q.fillStyle = '#1a1620'; q.fillRect(2, 2, 156, 84); q.fillStyle = F.lg(q, 0, 0, 160, 88, [0, '#fffcf0', 0.5, '#f4ead2', 1, '#dccfae']); q.fillRect(4, 4, 152, 80); q.strokeStyle = '#d8604e'; for (j = 0; j < 5; j++) { var yy = 9 + j * 15; q.lineWidth = 1.1; q.strokeRect(10, yy, 140, 11); q.lineWidth = 0.6; for (k = 1; k < 14; k++) { q.beginPath(); q.moveTo(10 + k * 10, yy); q.lineTo(10 + k * 10, yy + 11); q.stroke(); } } for (j = 0; j < 40; j++) { q.fillStyle = 'rgba(150,120,80,.25)'; q.fillRect(6 + hs(j, 3) * 146, 6 + hs(j, 5) * 76, 1 + 2 * hs(j, 7), 0.7); } }); if (!(a > 0)) return; if (!p.c0) { var o = at(V, p); p.c0 = [o[0], o[1] + 7]; } x = p.c0[0]; y = p.c0[1]; G.soft(g, x, y + 3, 100, '#08080e', 0.6 * a, 0.52); g.save(); g.translate(x, y); g.rotate(-0.045); g.scale(op, op); if (burn > 0) { g.beginPath(); for (i = 0; i <= 44; i++) { var z = i / 44 * PI2, r = (1.5 - 1.45 * burn) * (0.86 + 0.24 * hs(i % 44, 3) + 0.05 * sin(i * 3 + el * 5)); g[i ? 'lineTo' : 'moveTo'](cos(z) * W * r, sin(z) * H * r); } g.save(); g.clip(); } F.put(g, c, 0, 0, W / 78, H / 42, 0, a); if (p.blots) p.blots.forEach(function (b) { var d = el - b[1]; if (d > 0) syBrush(g, syPath(b[0], 0, 0, 58, V.calmN ? 1 : Math.min(1, d / 0.12)), b[2] ? 6.4 : 4.4, '#0c0c14', a * (0.94 - 0.34 * u01((d - 0.5) / 0.8)), b[0] + 2); }); if (burn > 0) { g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; [['#c81a0a', 9, 0.5], ['#ff6a1a', 4, 0.9], ['#ffe08a', 1.3, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); for (i = 0; i <= 44; i++) { var z2 = i / 44 * PI2, r2 = (1.5 - 1.45 * burn) * (0.86 + 0.24 * hs(i % 44, 3) + 0.05 * sin(i * 3 + el * 5)), px = Math.max(-W, Math.min(W, cos(z2) * W * r2)), py = Math.max(-H, Math.min(H, sin(z2) * H * r2)); g[i ? 'lineTo' : 'moveTo'](px, py); } g.stroke(); }); g.restore(); } g.restore(); if (burn > 0 && burn < 1 && !V.calmN) for (i = 0; i < (w4low(V) ? 4 : 11); i++) { z = i / 11 * PI2; r = Math.min(1, 1.3 - 1.25 * burn); G.fire(g, x + cos(z) * W * r, y + sin(z) * H * r + 3, 13, 17, time + i, i + 2, a * (1 - burn), ['#1a0a10', '#b81c10', '#ff8a3a']); } } });
kind('sy_lines', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 만년필이 휘갈기는 한 획
  var G = K.G, el = f * p.dur, q = V.calmN ? 1 : Math.min(1, el / 0.11), a = 1 - u01((el - 0.16) / (p.dur - 0.16)), i, k, n = p.fin ? 2 : 1, cx = p.cx, cy = p.cy - 8; for (k = 0; k < n; k++) { var P = syPath(p.n + k, cx, cy, p.fin ? 74 : 60, q), E = P[P.length - 1]; syBrush(g, P, p.fin ? 9 : 6.4, p.fire ? '#1c0408' : '#0e0e16', a, p.n + k); if (!k) syPen(g, E[0], E[1] - (el > 0.11 ? 130 * Math.pow((el - 0.11) / (p.dur - 0.11), 2) : 0), 0.62, Math.min(1, a * 1.4)); if (q < 1) G.flare(g, E[0], E[1], 17, '#ffffff', 1, 0.3); if (!V.calmN) for (i = 0; i < (w4low(V) ? 4 : p.fin ? 15 : 9); i++) { var u = Math.min(1, el / 0.45), j = Math.floor(hs(i, k + p.n) * (P.length - 1)), z = hs(i, 5 + p.n) * PI2, r = (16 + 30 * hs(i, 7)) * out(u), s = (1.4 + 3.4 * hs(i, 9) * hs(i, 11)) * (1 - 0.4 * u); g.save(); g.globalAlpha *= 1 - u * u; ob(g, P[j][0] + cos(z) * r, P[j][1] + sin(z) * r * 0.7 - 15 * u * (1 - u) * 4 * hs(i, 13) + 11 * u * u, s, s * 0.8, p.fire ? '#3a060a' : '#0e0e16'); g.restore(); } } } });
function syRib(g, P, m, w0) { var A = [], Bb = [], i, n = P.length - 1; for (i = 0; i <= n; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, w = w0 * Math.pow(Math.max(0, 1 - P[i][2]), 0.55) * (0.72 + 0.28 * Math.min(1, P[i][2] * 7)) * m; A.push([P[i][0] - dy / l * w, P[i][1] + dx / l * w]); Bb.unshift([P[i][0] + dy / l * w, P[i][1] - dx / l * w]); } K.F4.path(g, A.concat(Bb)); }      // 꼬리로 갈수록 가늘어지는 몸통
function syHead() { return K.F4.bake('sy_wyrmh2', 110, 84, 4, function (q) { var F = K.F4, i; q.lineJoin = q.lineCap = 'round'; function sh(P, fill, w, edge) { F.path(q, P); q.lineWidth = w || 3.4; q.strokeStyle = edge || '#ff6a22'; q.stroke(); q.fillStyle = fill; q.fill(); }
  [[[34, 30], [20, 12], [0, 4], [14, 20], [22, 34]], [[30, 36], [10, 26], [-2, 30], [12, 38], [22, 46]], [[30, 46], [8, 48], [0, 58], [16, 56], [28, 54]], [[34, 52], [18, 62], [12, 76], [28, 66], [40, 58]]].forEach(function (Z) { sh(Z, '#1a0a12'); });      // 불꽃 갈기
  [[[46, 24], [38, 10], [24, 1], [30, 12], [38, 26]], [[54, 24], [50, 12], [40, 2], [44, 14], [48, 26]]].forEach(function (Z) { sh(Z, '#f4d8a0', 2.4, '#3a1206'); });      // 뿔
  sh([[36, 48], [52, 50], [66, 54], [84, 64], [92, 62], [86, 70], [70, 70], [52, 64], [38, 58]], '#1c0c14');      // 아래턱
  F.path(q, [[50, 48], [72, 46], [90, 50], [84, 62], [66, 54]]); q.fillStyle = F.lg(q, 50, 0, 90, 0, [0, '#ff3a10', 0.6, '#ff9a2a', 1, '#ffe890']); q.fill();      // 벌린 입 속의 불
  sh([[26, 40], [32, 28], [44, 23], [56, 25], [64, 31], [78, 32], [90, 30], [100, 35], [104, 43], [98, 48], [82, 46], [66, 49], [50, 50], [36, 52]], F.lg(q, 0, 22, 0, 52, [0, '#5a3444', 0.35, '#26121c', 1, '#0a0408']));      // 위턱과 주둥이
  q.fillStyle = '#fff8ec'; [[96, 46.5, 7], [88, 46, 5], [80, 46, 5.4], [72, 47.5, 4.4]].forEach(function (t) { F.path(q, [[t[0] - 2.2, t[1]], [t[0] + 2.2, t[1] - 0.4], [t[0] + 0.4, t[1] + t[2]]]); q.fill(); }); [[86, 64, 5.4], [78, 60.6, 4.4], [70, 57, 4]].forEach(function (t) { F.path(q, [[t[0] - 2, t[1]], [t[0] + 2, t[1] + 0.8], [t[0] + 1, t[1] - t[2]]]); q.fill(); });
  q.strokeStyle = '#8a5468'; q.lineWidth = 1.4; F.path(q, [[40, 27], [54, 28], [64, 34], [80, 35], [94, 33]], true); q.stroke(); q.fillStyle = '#ff7a2a'; q.beginPath(); q.ellipse(97, 37, 2.4, 1.5, 0.3, 0, PI2); q.fill(); F.path(q, [[46, 34], [62, 38], [52, 41.5]]); q.fillStyle = '#ff3a10'; q.fill(); F.path(q, [[50, 36], [60, 38.4], [53, 40.2]]); q.fillStyle = '#fff4b0'; q.fill(); q.strokeStyle = '#0a0408'; q.lineWidth = 2.4; F.path(q, [[43, 31.5], [64, 36.5]], true); q.stroke(); }); }
kind('sy_wyrm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 검은 불꽃의 용: 원고지에서 꿈틀 일어나 하늘로 솟았다가 내리꽂힌다
  var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), T = p.hit, low = w4low(V), i, n = 40, P = [], L = 0.66, cx = p.cx, cy = p.cy, top = Math.max(S.y0 + 40, cy - 146), u0 = el < T ? F0(el / T) : 1 + (el - T) / 0.4 * 0.75;
  function F0(k) { return k < 0.72 ? 0.66 * out(k / 0.72) : 0.66 + 0.34 * Math.pow((k - 0.72) / 0.28, 2); }
  function way(u) { var z, k; if (u < 0.65) { k = u / 0.65; z = k * PI2 * 1.5 + 0.6; return [cx + cos(z) * 58 * (1 - k * 0.25), cy - (cy - top) * k + sin(z) * 16]; } k = Math.min(1, (u - 0.65) / 0.35); z = PI2 * 1.5 + 0.6; var ax = cx + cos(z) * 43, ay = top + sin(z) * 16; return [ax + (cx - ax) * k + 34 * sin(PI * k), ay - 16 * sin(PI * Math.min(1, k * 1.6)) + (cy - ay) * k * k]; }
  for (i = 0; i <= n; i++) { var u = u0 - i / n * L; if (u < 0 || u > 1) continue; var q = way(u); P.push([q[0], q[1], i / n]); } if (P.length < 3) return; if (P[P.length - 1][2] < 1) { var e0 = P[P.length - 1][2], s0 = P[0][2]; P.forEach(function (b) { b[2] = s0 + (b[2] - s0) * (1 - s0) / Math.max(0.01, e0 - s0) * 0.98; }); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#d8200a'; g.globalAlpha *= 0.3; syRib(g, P, 1.9, 15); g.fill(); g.restore();
  g.save(); g.lineJoin = 'round'; for (i = 3; i < P.length - 2; i += 3) { var a1 = P[i - 1], a2 = P[i + 1], dx = a2[0] - a1[0], dy = a2[1] - a1[1], l = Math.hypot(dx, dy) || 1, sg = dx > 0 ? 1 : -1, w = 15 * Math.pow(1 - P[i][2], 0.55), h = w * (1.5 + 0.35 * sin(el * 17 + i)); F.path(g, [[P[i][0] - dx / l * 6, P[i][1] - dy / l * 6], [P[i][0] + dy / l * h * sg + dx / l * 9, P[i][1] - dx / l * h * sg + dy / l * 9], [P[i][0] + dx / l * 6, P[i][1] + dy / l * 6]]); g.strokeStyle = '#ff6a22'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#1a0a12'; g.fill(); }      // 등지느러미
  syRib(g, P, 1.2, 15); g.fillStyle = '#ff6a22'; g.fill(); syRib(g, P, 1, 15); g.fillStyle = '#0e070c'; g.fill(); g.strokeStyle = '#6a3c50'; g.lineWidth = 1.3; for (i = 2; i < P.length - 3; i += 2) { a1 = P[i - 1]; a2 = P[i + 1]; dx = a2[0] - a1[0]; dy = a2[1] - a1[1]; l = Math.hypot(dx, dy) || 1; w = 12 * Math.pow(1 - P[i][2], 0.55); g.beginPath(); g.moveTo(P[i][0] - dy / l * w, P[i][1] + dx / l * w); g.quadraticCurveTo(P[i][0] + dx / l * 9, P[i][1] + dy / l * 9, P[i][0] + dy / l * w, P[i][1] - dx / l * w); g.stroke(); } g.restore();      // 비늘
  if (!V.calmN) for (i = 5; i < P.length - 3; i += low ? 9 : 5) G.fire(g, P[i][0], P[i][1] - 5, 15, (17 + 9 * sin(el * 19 + i * 1.7)) * (1.15 - P[i][2]), time + i, i, 0.95, ['#2a0610', '#c8200e', '#ff9a4a']);
  if (u0 <= 1.02) { var hd = P[0], h2 = P[2], an = Math.atan2(hd[1] - h2[1], hd[0] - h2[0]); g.save(); g.translate(hd[0], hd[1]); g.rotate(an); if (cos(an) < 0) g.scale(1, -1); G.glow(g, 16, 0, 46, '#ff3a1a', 0.75); F.put(g, syHead(), 17, 0, 0.86, 0.86, 0, 1); g.restore(); } } });
kind('sy_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, low = w4low(V), q = u01(el / 0.55), cx = p.cx, cy = p.cy + 5, i, C = p.fire ? '#ff5a2a' : '#c8c4d8'; G.ring(g, cx, cy, 12 + (p.fire ? 88 : 70) * out(q), C, 1 - q, { w: 7 * (1 - q) + 0.6, sq: 0.5 }); if (p.fire && el < 1.25) { var k = 1 - el / 1.25; if (el < 0.13) G.glow(g, cx, cy - 10, 62, '#ffc08a', 1 - el / 0.13); for (i = -2; i <= 2; i++) G.fire(g, cx + i * 15, cy + 3, 25, (172 - Math.abs(i) * 42) * Math.min(1, el / 0.1) * (0.3 + 0.7 * k), time * 1.3, 4 + i, Math.min(1, k * 1.9), ['#1c0610', '#a8160c', '#ff7a3a']); if (!V.calmN) G.sparks(g, cx, cy - 20, u01(el / 0.8), 5, '#ff9a5a', { n: low ? 8 : 22, r: 84, up: 1.1, grav: -14, len: 10 }); }
  else if (!p.fire && el < 0.9) { k = el / 0.9; g.save(); g.globalAlpha *= 1 - k * k; for (i = 0; i < (low ? 7 : 16); i++) { var z = i / 16 * PI2 + 0.3, l = (28 + 46 * hs(i, 3)) * out(u01(k * 1.8)), x1 = cx + cos(z) * l, y1 = cy + sin(z) * l * 0.5 - 40 * k * (1 - k) * 4 * hs(i, 5); poly(g, [[cx + cos(z + 0.5) * 9, cy + sin(z + 0.5) * 5], [x1, y1], [cx + cos(z - 0.5) * 9, cy + sin(z - 0.5) * 5]], '#0e0e16'); ob(g, x1, y1, 3 + 2.6 * hs(i, 7), 2.6 + 2 * hs(i, 7), '#0e0e16'); ob(g, x1 - 0.9, y1 - 0.9, 0.9, 0.7, '#8a8a9c'); } ob(g, cx, cy, 24 * out(u01(k * 3)), 12 * out(u01(k * 3)), '#0e0e16'); g.restore(); }
  (p.pts || []).forEach(function (b, j) { var h = u01((el - 0.03 * j) / 0.5); if (h < 1) G.ring(g, b[0], b[1] + 5, 5 + 22 * out(h), C, 1 - h, { w: 3 * (1 - h) + 0.5, sq: 0.5 }); }); if (!V.calmN && el > 0.3) G.drift(g, cx, cy + 12, 140, 110, time * 0.8, 8, p.fire ? ['#14101a', '#ff6a2a', '#4a3a40'] : ['#fff8e4', '#f0e4c8', '#14141c'], low ? 7 : 24, Math.min(1, (1 - f) * 1.8) * u01((el - 0.3) / 0.4), { s: 2.8, fall: p.fire ? 0.22 : 0.36, sway: 9 }); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('sooyoung', big)].beats, e = B[B.length - 1];
  K.reg('sooyoung', big, { motion: big ? '휘갈긴 먹을 검은 불꽃의 용으로 일으키기' : '큰 펜으로 원고지에 먹 획 휘갈기기',
    cast: function (c) { start(c, '#14141c', 'back'); var t = tgt(c); c.sfx('hf_paper').sfx('magic'); c.syC = [t.q[0] * 16 + 8, t.q[1] * 16 + 4]; c.syA = []; c.syP = c.fx('sy_pool', { x: t.q[0], y: t.q[1], tid: t.id, lx: t.q[0], ly: t.q[1], fire: big, fin: e, blots: [], dur: e + (big ? 3.4 : 3.8) }); if (big) c.at(Math.max(0, e - 0.86), function (c2) { if (c2.syX) return; c2.syA.push(c2.fx('sy_wyrm', { x: t.q[0], y: t.q[1], cx: c.syC[0], cy: c.syC[1], hit: 0.83, dur: 1.2 })); c2.sfx('hf_roar'); }); K.G.buzz(c, 12); },
    cancel: function (c) { c.syX = 1; if (c.syP) c.syP.dur = 0; (c.syA || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var m = c.syC, q = [m[0] / 16 - 0.5, m[1] / 16 - 0.25], F2 = big && L; if (c.syP && c.syP.blots && !F2) { c.syP.blots.push([i, B[i], L]); if (L) c.syP.blots.push([i + 1, B[i] + 0.05, L]); }
      if (!F2) c.fx('sy_lines', { x: q[0], y: q[1], cx: m[0], cy: m[1], n: i, fin: L, dur: L ? 0.7 : 0.42 }); if (L) c.fx('sy_fin', { x: q[0], y: q[1], cx: m[0], cy: m[1], fire: big, pts: w4pts(c, 6), dur: big ? 3.2 : 3 });
      c.sfx(F2 ? 'fireRoar' : 'slash').sfx('hf_paper').shake(L ? 0.44 : 0.18).stop(L ? 0.08 : 0.03).light(q[0], q[1], 44, big ? '#ff5a2a' : '#c8c4d8', 0.7, L ? 0.6 : 0.2); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) c.boom('quakeHit').flash(big ? '#ffb08a' : '#ffffff', 0.05); } });
});



var shInk = '#103946', shMint = '#56ffad', shLight = '#f5ffda', shGold = '#ffd369';
function shBar(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function shCross(g, x, y, r, c) {
  shBar(g, x - r, y, 1 + 2 * r, 1, c); shBar(g, x, y - r, 1, 1 + 2 * r, c);
}

function shBottle() { return K.F4.bake('sh_bottle', 44, 60, 4, function (q) { var F = K.F4; function body() { q.beginPath(); q.moveTo(17, 15); q.lineTo(17, 24); q.bezierCurveTo(4, 29, 2, 40, 5, 48); q.quadraticCurveTo(8, 57, 22, 57); q.quadraticCurveTo(36, 57, 39, 48); q.bezierCurveTo(42, 40, 40, 29, 27, 24); q.lineTo(27, 15); q.closePath(); } body(); q.lineWidth = 4; q.strokeStyle = '#0c2a24'; q.stroke(); q.fillStyle = 'rgba(200,255,230,.5)'; q.fill(); q.save(); q.clip(); q.fillStyle = F.lg(q, 4, 30, 40, 57, [0, '#c8ff8a', 0.4, '#3ae07a', 1, '#067a50']); q.beginPath(); q.moveTo(0, 35); q.quadraticCurveTo(11, 31, 22, 35); q.quadraticCurveTo(33, 39, 44, 34); q.lineTo(44, 60); q.lineTo(0, 60); q.fill(); for (var i = 0; i < 9; i++) { q.fillStyle = 'rgba(240,255,220,.85)'; q.beginPath(); q.arc(8 + hs(i, 3) * 28, 38 + hs(i, 5) * 16, 0.8 + 1.5 * hs(i, 7), 0, PI2); q.fill(); } q.restore(); body(); q.lineWidth = 1.4; q.strokeStyle = '#e8fff4'; q.stroke(); q.fillStyle = 'rgba(255,255,255,.85)'; q.beginPath(); q.ellipse(10.5, 41, 2, 7.4, 0.2, 0, PI2); q.fill(); q.fillStyle = '#0c2a24'; q.fillRect(13.6, 12.6, 16.8, 5); q.fillStyle = '#c8f8e0'; q.fillRect(14.8, 13.6, 14.4, 3); q.fillStyle = '#4a2c14'; q.fillRect(16, 2, 12, 11.4); q.fillStyle = F.lg(q, 16, 0, 28, 0, [0, '#e0b078', 1, '#9a6a3a']); q.fillRect(17.2, 3, 9.6, 10); }); }
function shPuff(k) { return K.F4.bake('sh_puff' + k, 64, 64, 2, function (q) { var i, F = K.F4, C = [['#f0ffe0', '#9af0a8', '#2aa868'], ['#d8ffd8', '#5ad890', '#148058']][k]; for (i = 0; i < 18; i++) { var an = i * 2.4, d = 15 * Math.sqrt(hs(i, 3 + k)), r = 9 + 8 * hs(i, 5), x = 32 + cos(an) * d, y = 32 + sin(an) * d; q.globalAlpha = 0.85; q.fillStyle = F.rg(q, x - r * 0.3, y - r * 0.4, 0, r, [0, C[0], 0.5, C[1], 0.88, C[2], 1, 'rgba(0,0,0,0)']); q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); } q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F.rg(q, 32, 32, 12, 31, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 64, 64); }); }
function shTop(V, y) { return Math.max(K.F4.scr(V).y0 + 20, y - 128); }
kind('sh_flask', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, t = p.t, low = w4low(V), i, up = V.calmN ? 1 : out(u01(t / 0.46)), cy = shTop(V, y), px = x + p.dir * 16 * up, a = Math.min(1, (p.dur - t) / 0.9), W = p.big ? 78 : 66;
  if (p.strike < 0) { var by = y - 14 + (cy + 14 - y + 14) * up, s = 0.52 + 0.3 * up; if (!V.calmN) for (i = 5; i > 0; i--) G.glow(g, px, by + i * 9 * (1 - up) + i * 2, 9 - i, '#6affa0', 0.7 * (1 - i / 7)); G.glow(g, px, by, 30, '#5aff9a', 0.7); F.put(g, shBottle(), px, by, s, s, V.calmN ? 0.2 : t * 15 * (1 - up * 0.7) * p.dir, 1); if (t < 0.3) { i = t / 0.3; ob(g, x - p.dir * 26 * i, y - 16 - 40 * i + 62 * i * i, 2.8, 3.4, '#4a2c14'); ob(g, x - p.dir * 26 * i, y - 16 - 40 * i + 62 * i * i, 1.9, 2.5, '#d8a468'); } return; }
  if (p.s0 == null) p.s0 = p.strike; var b = t - p.s0, q = u01(b / 0.5), gr = V.calmN ? 1 : out(u01(b / 0.5)), h = t - p.strike, n = low ? 9 : 22; if (!(a > 0)) return;
  G.glow(g, px, cy + 6, W * 1.5, '#4af090', 0.5 * a * gr, 0.5); for (i = 0; i < n; i++) { var u = (i + 0.5) / n * 2 - 1, ox = u * W * gr, oy = (hs(i, 3) - 0.5) * 21 - 9 * (1 - u * u), r = (0.42 + 0.34 * hs(i, 5)) * (1.25 - 0.55 * u * u) * (1 + 0.1 * sin((V.calmN ? 0 : t) * 2.4 + i * 1.7)) * (1 + 0.22 * Math.max(0, 1 - h / 0.2)); F.put(g, shPuff(i % 2), px + ox + 3 * sin(t + i), cy + 4 + oy, r * gr, r * 0.82 * gr, i, 0.92 * a); }
  if (q < 1) { G.flare(g, px, cy, 52 * (1 - q * 0.6), '#c8ffd8', 1 - q, 0.3); G.ring(g, px, cy, 8 + 62 * out(q), '#8affb8', 1 - q, { w: 5 * (1 - q) + 0.6, sq: 0.7 }); if (!V.calmN) for (i = 0; i < (low ? 6 : 15); i++) { var an = i * 2.4, d = 58 * out(q) * (0.4 + 0.6 * hs(i, 7)), sx = px + cos(an) * d, sy = cy + sin(an) * d * 0.7 + 66 * q * q; fr(g, sx, sy, an + q * 9, function () { g.globalAlpha *= 1 - q * q; poly(g, [[-4.5, 2.5], [0, -5.5], [4, 3.4]], '#0c4a3a'); poly(g, [[-3.2, 1.8], [0, -4], [2.9, 2.3]], i % 2 ? '#d8fff0' : '#7ae8b0'); }); } } } });
kind('sh_pool', { L: 0, ink: true, draw: function (g, p, f, time, V) { var G = K.G, q = V.calmN ? 0.7 : out(f * 1.5), a = 1 - f * f, i; for (i = 0; i < p.pts.length; i++) { var o = at(V, p.pts[i]), x = o[0], y = o[1] + 7; G.soft(g, x, y, 21, '#06402a', a * 0.5, 0.5); G.glow(g, x, y, 23, '#4af090', a * 0.7, 0.5); G.ring(g, x, y, 4 + (p.fin ? 21 : 15) * q, p.fin && p.big ? '#ffe06a' : '#8affb8', a, { w: p.fin ? 2.6 : 1.8, sq: 0.48 }); G.ring(g, x, y, 2 + (p.fin ? 12 : 8) * q, '#f0ffe8', a * 0.8, { w: 1.1, sq: 0.48 }); } } });
kind('sh_rain', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 구름에서 아군마다 쏟아지는 굵은 약비
  var G = K.G, F = K.F4, t = p.t, low = w4low(V), i, j, n = low ? 4 : p.fin ? 11 : 8; for (i = 0; i < p.pts.length; i++) { var o = at(V, p.pts[i]), x = o[0], y = o[1] + 7, top = shTop(V, p.top + 23), H = y - top, a = f < 0.7 ? 1 : (1 - f) / 0.3; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a * (V.calmN ? 0.7 : 0.55); g.fillStyle = F.lg(g, 0, top, 0, y, [0, 'rgba(70,240,150,0)', 0.3, 'rgba(70,240,150,.5)', 1, p.fin && p.big ? 'rgba(255,226,110,.7)' : 'rgba(150,255,190,.65)']); F.path(g, [[x - 7, top], [x + 7, top], [x + 13, y], [x - 13, y]]); g.fill(); g.restore(); if (V.calmN) continue;
    for (j = 0; j < n; j++) { var q = (t - j * 0.024) / 0.2; if (q <= 0 || q >= 1) continue; var dx = x + (hs(j, i + p.i) - 0.5) * 24 + 5 * (1 - q), dy = top + H * q * q, L = 10 + 16 * q; g.save(); g.globalAlpha *= a; poly(g, [[dx + 2.4, dy - L], [dx + 2.7, dy - 2], [dx, dy + 3], [dx - 2.7, dy - 2]], '#0a5a3c'); poly(g, [[dx + 1.9, dy - L + 2], [dx + 1.8, dy - 2], [dx, dy + 2], [dx - 1.8, dy - 2]], '#6affa4'); ob(g, dx - 0.5, dy - 2, 0.9, 1.9, '#f4ffe8'); g.restore(); } } } });
[false, true].forEach(function (big) {
  K.reg('seolhwa', big, { motion: big ? '약비를 네 번 내리기' : '약병을 깨 약비 내리기',
    cast: function (c) {
      var B = start(c, '#7ae87a', 'rise'), V = c.V; c.dim(B[0]+0.25).sfx('magic');
      var d = V.cam && c.ux*16+8 > V.cam.x+V.W/V.k/2 ? -1 : 1;
      c.flask = c.fx('sh_flask', { x: c.ux, y: c.uy, dir: d, big: big, strike: -1, dur: B[B.length-1]+1.3 });
      c.drops = [c.flask]; c.rainTop = c.uy*16-23;
    },
    beat: function (c, i, L) {
      var pts = []; c.sfx('heal'); K.G.buzz(c, L ? [30, 40, 60] : 16);
      c.fx('sh_drops', { x: c.ux, y: c.uy, pts: w4pts(c, 8), fin: L, dur: L ? 1.1 : 0.6 }); if (!i) { c.sfx('iceBreak').shake(0.16); c.fx('sh_garden', { x: c.ux, y: c.uy, big: big, dur: B2(c) + 3.6 }); } c.sfx('water');      // 둘째 마당: 약비가 닿은 아군 발밑의 빛

      if (c.flask) { c.flask.L = 0; c.flask.strike = c.flask.t; }
      c.hits(function (x, y, n, w) { pts.push({ tid: w.id, lx: x, ly: y }); }, c.ids.length);
      if (!pts.length) return;
      ['sh_rain','sh_pool'].forEach(function (k) {
        c.drops.push(c.fx(k, { pts: pts, i: i, big: big, fin: L, top: c.rainTop, dur: L ? (big ? 0.94 : 0.68) : 0.38 }));
      });
    },
    cancel: function (c) { c.drops.forEach(function (p) { if (p) p.t = p.dur; }); } });
});


(function () {
var M = DS.ultMotion, ink = '#211e2b', iron = '#534953', gold = '#eaa249', sun = '#fff1ac', jade = '#78ffe2';
function cut(g,x,y,w,h,c) { g.fillStyle = c; g.fillRect(x,y,w,h); }
function block(g,x,y,w,h,mid,top) {
  cut(g,x,y,w,h,ink); cut(g,x+1,y+1,w-2,h-2,iron);
  cut(g,x+1,y+1,w-3,h-3,mid); cut(g,x+1,y+1,w-3,1,top);
}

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


function sdTower(aw) { return K.F4.bake('sd_tower' + (aw ? 1 : 0), 200, 150, 3, function (q) { var F = K.F4, i; q.fillStyle = '#1e160e'; q.fillRect(7, 57, 186, 93); q.fillStyle = '#4a3f32'; q.fillRect(9, 59, 182, 91); sdBrick(q, 10, 60, 180, 90, 20, 10, 3); q.fillStyle = F.lg(q, 0, 60, 0, 150, [0, 'rgba(20,12,6,.1)', 1, 'rgba(20,12,6,.5)']); q.fillRect(10, 60, 180, 90); q.fillStyle = '#0c0806'; q.beginPath(); q.moveTo(50, 150); q.lineTo(50, 94); q.quadraticCurveTo(50, 68, 100, 66); q.quadraticCurveTo(150, 68, 150, 94); q.lineTo(150, 150); q.fill(); q.lineWidth = 7; q.strokeStyle = '#2a2018'; q.stroke(); q.lineWidth = 4.4; q.strokeStyle = '#cabc9e'; q.stroke();
  for (i = 0; i < 9; i++) { q.fillStyle = '#1e160e'; q.fillRect(6 + i * 22, 47, 14, 13); q.fillStyle = '#b6aa94'; q.fillRect(7.4 + i * 22, 48.4, 11.2, 11); q.fillStyle = '#e0d4ba'; q.fillRect(7.4 + i * 22, 48.4, 11.2, 1.6); } for (i = 0; i < 6; i++) { q.fillStyle = '#2a0c08'; q.fillRect(44 + i * 21, 26, 7, 24); q.fillStyle = F.lg(q, 45 + i * 21, 0, 50 + i * 21, 0, [0, '#e8604a', 1, '#8a2418']); q.fillRect(45.2 + i * 21, 27, 4.6, 22); } q.fillStyle = aw ? '#1a7a78' : '#2a8a5a'; q.fillRect(38, 24, 124, 5); q.fillStyle = '#ffd84a'; for (i = 0; i < 15; i++) q.fillRect(41 + i * 8.2, 25.4, 4, 2);
  q.beginPath(); q.moveTo(14, 27); q.quadraticCurveTo(44, 24, 58, 5); q.lineTo(142, 5); q.quadraticCurveTo(156, 24, 186, 27); q.quadraticCurveTo(178, 20, 174, 17); q.lineTo(26, 17); q.quadraticCurveTo(22, 20, 14, 27); q.closePath(); q.moveTo(12, 28); q.quadraticCurveTo(46, 25, 60, 4); q.lineTo(140, 4); q.quadraticCurveTo(154, 25, 188, 28); q.lineTo(182, 31); q.quadraticCurveTo(150, 24, 100, 24); q.quadraticCurveTo(50, 24, 18, 31); q.closePath(); q.lineWidth = 3; q.strokeStyle = '#0e1218'; q.stroke(); q.fillStyle = F.lg(q, 0, 4, 0, 30, [0, '#6a7c8e', 0.5, '#3e4c5c', 1, '#1e2832']); q.fill(); q.strokeStyle = 'rgba(16,22,30,.85)'; q.lineWidth = 1.2; for (i = 0; i < 17; i++) { var u = i / 16; q.beginPath(); q.moveTo(62 + u * 76, 6); q.quadraticCurveTo(54 + u * 92, 20, 28 + u * 144, 26.5); q.stroke(); } q.fillStyle = '#0e1218'; q.fillRect(56, 1, 88, 5.4); q.fillStyle = '#a8b8c8'; q.fillRect(57.4, 2, 85.2, 1.8); }); }
function sdLeaf(aw) { return K.F4.bake('sd_leaf' + (aw ? 1 : 0), 52, 86, 4, function (q) { var F = K.F4, i; q.fillStyle = '#18100a'; q.fillRect(0, 0, 52, 86); q.fillStyle = F.lg(q, 0, 0, 52, 0, [0, '#b0a48e', 0.5, '#8c806c', 1, '#5e5444']); q.fillRect(1.4, 1.4, 49.2, 83.2); q.fillStyle = 'rgba(24,16,10,.55)'; q.beginPath(); q.moveTo(6, 62); q.lineTo(14, 46); q.lineTo(20, 53); q.lineTo(31, 32); q.lineTo(40, 48); q.lineTo(46, 42); q.lineTo(46, 62); q.fill(); q.strokeStyle = '#e8dcc0'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(6, 61); q.lineTo(14, 45); q.lineTo(20, 52); q.lineTo(31, 31); q.lineTo(40, 47); q.lineTo(46, 41); q.stroke(); [8, 24, 66, 78].forEach(function (y) { q.fillStyle = '#18100a'; q.fillRect(0, y - 1, 52, 8); q.fillStyle = F.lg(q, 0, y, 0, y + 6, [0, aw ? '#8ac8c8' : '#9a8a78', 0.5, '#4e443a', 1, '#2a221a']); q.fillRect(1, y, 50, 6); for (i = 0; i < 6; i++) { ob(q, 6 + i * 8.4, y + 3, 2, 2, '#18100a'); ob(q, 6 + i * 8.4, y + 2.6, 1.4, 1.3, '#ffe08a'); } }); q.fillStyle = '#18100a'; q.beginPath(); q.arc(52, 47, 15, 0, PI2); q.fill(); q.fillStyle = F.rg(q, 47, 42, 1, 15, [0, '#fff4b0', 0.5, '#eaa830', 1, '#8a5408']); q.beginPath(); q.arc(52, 47, 12.8, 0, PI2); q.fill(); q.strokeStyle = '#5a3404'; q.lineWidth = 2; q.beginPath(); q.arc(52, 47, 7.4, 0, PI2); q.stroke(); }); }
kind('sd_gate', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, i = p.i, t = p.t - p.strike, hit = i >= 0, q = u01(t / p.span), calm = V.calmN, gone = u01((p.t - p.dur + 0.8) / 0.75), rise = calm ? 1 : G.back(u01(p.t / (p.span0 || (p.span0 = p.span * 0.62)))), S = p.big ? 0.94 : 0.82, by = y + 1, open = p.fin ? 0 : hit ? (q < 0.2 ? 0 : q < 0.55 ? out((q - 0.2) / 0.35) * 0.62 : 0.62 * (1 - Math.pow((q - 0.55) / 0.45, 3))) : 1 - Math.pow(q, 4), jolt = hit && t < 0.26 && !calm ? sin(t * 75) * 2.2 * (1 - t / 0.26) : 0, k, sink = gone * gone * 130; if (gone >= 1) return;
  G.soft(g, x, by + 2, 108 * S, '#0a0603', 0.6 * (1 - gone), 0.3); g.save(); g.beginPath(); g.rect(x - 130, by - 190, 260, 192); g.clip(); g.translate(x + jolt, by + (1 - rise) * 120 + sink); g.scale(S, S); F.put(g, sdTower(p.big), 0, -75, 1, 1, 0, 1); g.save(); g.beginPath(); g.moveTo(-49, 2); g.lineTo(-49, -56); g.quadraticCurveTo(-48, -81, 0, -83); g.quadraticCurveTo(48, -81, 49, -56); g.lineTo(49, 2); g.clip(); if (open > 0.02) G.glow(g, 0, -36, 60 * open, '#ffc860', 0.9 * open, 1.2); for (k = -1; k < 2; k += 2) { g.save(); g.scale(-k, 1); F.put(g, sdLeaf(p.big), -26 - 46 * open, -43, 1, 1, 0, 1); g.restore(); } g.restore();
  if (hit && t < 0.5 && open < 0.05 + 0.9 * u01(t * 4)) { k = 1 - t / 0.5; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= k; g.fillStyle = '#fff0b0'; g.fillRect(-1.4, -84, 2.8, 84); g.restore(); G.glow(g, 0, -40, 50, '#ffc84a', k * 0.9); G.ring(g, 0, -40, 15 + 62 * out(1 - k), p.big ? '#8af0e0' : '#ffd86a', k, { w: 6 * k + 0.6, sq: 1 }); G.flare(g, 0, -40, 42 * k, '#ffe89a', k, 0.2); } g.restore();
  if (!calm) { k = p.t; for (i = 0; i < (w4low(V) ? 4 : 9); i++) { var u = hit && t < 0.8 ? t / 0.8 : gone > 0 ? gone : p.t < 0.5 ? p.t / 0.5 : 1; if (u < 1) { G.soft(g, x + (i - 4) * 23 * S, by - 2 - 12 * u, 11 + 15 * u, '#b8a888', 0.55 * (1 - u)); G.soft(g, x + (i - 4) * 23 * S - 3, by - 6 - 12 * u, 7 + 9 * u, '#ece0c4', 0.5 * (1 - u)); } } } } });
kind('sd_stone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, q = V.calmN ? 0.85 : out(f * 1.6), a = 1 - f * f, R = (p.stomp ? 92 : p.fin ? 74 : 58) * q, i, j, n = 9; y += 6; g.save(); g.translate(x, y); g.scale(1, 0.52); g.lineJoin = 'miter'; for (j = 0; j < 2; j++) { g.strokeStyle = j ? (p.stomp ? '#8af0e0' : '#ffc860') : '#160e06'; g.lineWidth = j ? 1.5 : 4.6; g.globalAlpha = a; g.beginPath(); for (i = 0; i < n; i++) { var an = i / n * PI2 + 0.2, px = cos(an) * R * 0.2, py = sin(an) * R * 0.2, k; g.moveTo(px, py); for (k = 1; k < 5; k++) { if ((k + i) % 2) px += (cos(an) < 0 ? -1 : 1) * R * (0.13 + 0.12 * hs(i, k)); else py += (sin(an) < 0 ? -1 : 1) * R * (0.13 + 0.12 * hs(i + 3, k)); g.lineTo(px, py); } } g.stroke(); } g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; [[9, 0.25], [3.6, 0.9], [1.2, 1]].forEach(function (C, k2) { g.strokeStyle = k2 === 2 ? '#ffffff' : p.stomp ? '#6ae8d8' : '#ffb840'; g.globalAlpha = (1 - f) * C[1]; g.lineWidth = C[0] * (1 - f * 0.5); g.strokeRect(x - R, y - R * 0.5, R * 2, R); }); g.restore(); } });

kind('sd_chip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적에게는 튀는 돌과 붉은 눈길, 보호막을 받은 아군에게는 돌 방패
  var G = K.G, F = K.F4, t = p.t, q = u01(t / 0.42), i, j, low = w4low(V), c = F.bake('sd_sh' + (p.big ? 1 : 0), 40, 46, 4, function (b) { b.beginPath(); b.moveTo(4, 6); b.quadraticCurveTo(20, 1, 36, 6); b.lineTo(36, 24); b.quadraticCurveTo(34, 38, 20, 44); b.quadraticCurveTo(6, 38, 4, 24); b.closePath(); b.lineWidth = 3.4; b.strokeStyle = '#1a120a'; b.stroke(); b.save(); b.clip(); sdBrick(b, 3, 2, 34, 44, 12, 8, 5); b.restore(); b.lineWidth = 2.4; b.strokeStyle = p.big ? '#8af0e0' : '#ffd060'; b.stroke(); ob(b, 20, 21, 7, 7, '#1a120a'); ob(b, 20, 21, 5.6, 5.6, p.big ? '#8af0e0' : '#ffd060'); ob(b, 18.4, 19, 2, 1.6, '#ffffff'); });
  for (i = 0; i < p.pts.length; i++) { var u = p.pts[i], b = at(V, u); if (u.ward) { j = V.calmN ? 1 : G.back(u01(t / 0.24)); var a = 1 - u01((f - 0.7) / 0.3); G.glow(g, b[0], b[1] - 4, 26, p.big ? '#6ae8d8' : '#ffc84a', a * 0.7); F.put(g, c, b[0], b[1] - 4 + 15 * (1 - j), 0.66 * j, 0.66 * j, 0, a * 0.94); G.ring(g, b[0], b[1] + 7, 5 + 19 * out(f), p.big ? '#8af0e0' : '#ffd86a', 1 - f, { w: 2.2, sq: 0.48 }); continue; }
    if (q < 1) { G.ring(g, b[0], b[1] + 6, 5 + 19 * out(q), '#ffc860', 1 - q, { w: 3 * (1 - q) + 0.5, sq: 0.5 }); if (q < 0.5) G.flare(g, b[0], b[1] - 5, 22 * (1 - q), '#ffe08a', 1 - q * 2, 0.4); if (!V.calmN) for (j = 0; j < (low ? 3 : 7); j++) { var an = -PI / 2 + (j - 3) * 0.4, d = (18 + 15 * hs(j, i)) * out(q), px = b[0] + cos(an) * d, py = b[1] + sin(an) * d * 1.1 + 34 * q * q, s = 2.2 + 2 * hs(j, i + 3); g.save(); g.translate(px, py); g.rotate(q * 9 + j); g.globalAlpha *= 1 - q * q; g.fillStyle = '#1a120a'; g.fillRect(-s - 1, -s - 1, s * 2 + 2, s * 2 + 2); g.fillStyle = '#a69a86'; g.fillRect(-s, -s, s * 2, s * 2); g.fillStyle = '#e8dcc0'; g.fillRect(-s, -s, s * 2, s * 0.6); g.restore(); } }
    if (u.lure && t > 0.08) { a = 1 - f * f; var ang = Math.atan2(y - b[1], x - b[0]), r = V.calmN ? 13 : 20 - 8 * out(f * 2); fr(g, b[0], b[1] - 2, ang, function () { g.globalAlpha *= a; poly(g, [[r - 5, -6], [r + 6, 0], [r - 5, 6], [r - 1.6, 0]], '#3a0a06'); poly(g, [[r - 3.4, -4], [r + 4, 0], [r - 3.4, 4], [r - 0.8, 0]], '#ff6a4a'); }); } } } });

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
      c.gate=c.fx('sd_gate',{ x:c.ux, y:c.uy, i:-1, big:big, strike:0, span:B[0], dur:B[B.length-1]+3.6 });
      c.stones=[c.gate];
    },
    beat:function (c,i,L) {
      var p=c.gate, B=c.S.beats;
      if (p) { p.i=i; p.strike=p.t; p.x=c.ux; p.y=c.uy; p.fin=L; p.span=L ? 1 : B[i+1]-B[i]; }
      c.stones.push(c.fx('sd_stone',{ x:c.ux,y:c.uy,stomp:big && L,fin:L,dur:L ? 0.62 : 0.29 }));
      K.G.buzz(c, L ? [80,40,150] : 26); if (L) { c.fx('sd_after',{ x:c.ux, y:c.uy, rad:big?50:42, pts:w4pts(c,8), dur:3.7 }); c.boom('quakeHit').flash('#eaa249',0.04).stop(0.06); }      // 둘째 마당: 진동과 끝 박자의 여운
      c.boom('slam').shake(L ? (big ? 0.4 : 0.32) : 0.18);
    },
    cancel:function (c) { M.cancelCast(c); c.stones.forEach(function (p) { if (p) p.t=p.dur; }); } });
});
})();




function dmMoon() { return K.F4.bake('dm_moon', 110, 110, 3, function (q) { var F = K.F4; q.fillStyle = F.rg(q, 44, 42, 4, 62, [0, '#ffffff', 0.55, '#fff6d0', 0.85, '#ffe29a', 1, '#d8a850']); q.beginPath(); q.arc(55, 55, 52, 0, PI2); q.fill(); [[38, 66, 10], [68, 42, 8], [72, 72, 12], [44, 36, 6], [58, 86, 6], [84, 54, 5]].forEach(function (m) { ob(q, m[0], m[1], m[2], m[2], 'rgba(208,160,84,.4)'); ob(q, m[0] + 1.6, m[1] + 1.8, m[2] * 0.84, m[2] * 0.84, 'rgba(255,250,222,.6)'); }); }); }
function dmBody() {      // 달리는 말의 몸 (다리 없이, 110 × 74, 오른쪽을 본다)
  return K.F4.bake('dm_body', 120, 80, 4, function (q) { var F = K.F4, i; function tail() { q.beginPath(); q.moveTo(24, 36); q.bezierCurveTo(10, 30, 4, 38, 0, 50); q.bezierCurveTo(8, 45, 10, 50, 6, 60); q.bezierCurveTo(14, 54, 22, 52, 28, 44); q.closePath(); } function body() { q.beginPath(); q.moveTo(24, 38); q.bezierCurveTo(26, 28, 42, 28, 56, 31); q.bezierCurveTo(68, 31, 74, 24, 80, 14); q.bezierCurveTo(83, 9, 88, 6, 92, 6); q.lineTo(93, 1); q.lineTo(97, 6); q.bezierCurveTo(103, 9, 108, 17, 114, 22); q.bezierCurveTo(116, 25, 113, 29, 109, 28); q.bezierCurveTo(102, 26, 98, 24, 96, 25); q.bezierCurveTo(94, 36, 90, 46, 80, 51); q.bezierCurveTo(66, 55, 48, 52, 38, 55); q.bezierCurveTo(27, 55, 22, 48, 24, 38); q.closePath(); } function mane() { q.beginPath(); q.moveTo(90, 5); q.bezierCurveTo(76, 3, 72, 12, 62, 12); q.bezierCurveTo(68, 15, 66, 20, 54, 22); q.bezierCurveTo(62, 24, 60, 28, 52, 31); q.bezierCurveTo(66, 34, 78, 26, 84, 14); q.closePath(); } q.lineJoin = 'round'; q.lineWidth = 4; q.strokeStyle = '#3a4a8a'; tail(); q.stroke(); body(); q.stroke(); mane(); q.stroke(); tail(); q.fillStyle = F.lg(q, 0, 40, 28, 44, [0, '#ffe49a', 1, '#fff8d8']); q.fill(); body(); q.fillStyle = F.lg(q, 0, 8, 0, 56, [0, '#ffffff', 0.5, '#eef4ff', 0.8, '#b8c8f4', 1, '#8a9ada']); q.fill(); mane(); q.fillStyle = F.lg(q, 52, 30, 90, 4, [0, '#ffd870', 1, '#fff6cc']); q.fill(); ob(q, 98, 15, 1.9, 1.9, '#1c2450'); ob(q, 98.6, 14.4, 0.7, 0.7, '#ffffff'); q.strokeStyle = 'rgba(110,130,210,.6)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(76, 30); q.quadraticCurveTo(84, 40, 78, 48); q.moveTo(36, 34); q.quadraticCurveTo(46, 42, 40, 52); q.stroke(); });
}
function dmHorse(g, ph, a, leap) {      // 발밑이 (0, 0). ph = 걸음. 네 다리는 두 마디로 접힌다
  var F = K.F4, L = [[-32, 0, 1], [28, 0.5, 0], [-26, 0.25, 1], [33, 0.78, 0]], i; g.save(); g.globalAlpha *= a; g.lineCap = g.lineJoin = 'round'; function leg(i) { var e = L[i], th = ph * PI2 + e[1] * PI2, sw = leap ? (e[2] ? 0.95 : -0.95) : 0.85 * sin(th), bend = leap ? 0.7 : 0.5 + 0.6 * Math.max(0, cos(th)), x0 = e[0], y0 = -27, a1 = PI / 2 - sw, x1 = x0 + cos(a1) * 14, y1 = y0 + sin(a1) * 14, a2 = a1 + (e[2] ? 1 : 1) * bend, x2 = x1 + cos(a2) * 14, y2 = y1 + sin(a2) * 14; [['#3a4a8a', 7.4, 6], [i < 2 ? '#a8b8ec' : '#f4f8ff', 4.6, 3.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineWidth = C[2]; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }); ob(g, x2, y2, 2.6, 2.2, '#ffd870'); } leg(0); leg(1); g.translate(0, leap ? -2 : 2 * sin(ph * PI2 * 2)); F.put(g, dmBody(), 0, -38, 1, 1, leap ? -0.1 : 0.05 * sin(ph * PI2), 1); g.translate(0, leap ? 2 : -2 * sin(ph * PI2 * 2)); leg(2); leg(3); g.restore(); }
kind('dm_road', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, L = p.len * 16 + 10, gr = V.calmN ? 1 : out(u01(el / 0.3)), a = Math.min(1, el / 0.1), fade = u01((el - p.go - 1.1) / (p.dur - p.go - 1.2)), ca = cos(p.a), sa = sin(p.a), i, j, t = V.calmN ? 0 : time, S = F.scr(V), low = w4low(V), mx = Math.max(S.x0 + 34, Math.min(S.x1 - 34, x + ca * L * 0.86)), my = Math.max(S.y0 + 34, y - 118), mr = p.big ? 33 : 29, dy = Math.abs(ca) * 0.5 + 0.5; y += 7;
  for (i = 0; i <= 8; i++) { j = i / 8; if (j <= gr) G.soft(g, x + ca * L * j, y + sa * L * j, 42, '#070b26', 0.5 * a * (1 - fade), 0.62); }
  var hit = el - p.go, ml = 0.75 + 0.25 * (hit > 0.3 ? 1 : 0), ma = Math.min(1, el / 0.3, (p.dur - el) / 0.8);
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { var bw = 1 - i * 0.22; g.globalAlpha = ma * 0.2 * (1 - fade); g.fillStyle = F.lg(g, mx, my, mx, y, [0, 'rgba(255,240,180,.7)', 1, 'rgba(255,232,160,0)']); F.path(g, [[mx - mr * 0.8 * bw, my], [mx + mr * 0.8 * bw, my], [x + ca * L * 0.62 + 52 * bw, y + sa * L * 0.62], [x + ca * L * 0.62 - 52 * bw, y + sa * L * 0.62]]); g.fill(); } g.restore();
  G.glow(g, mx, my, mr * 3, '#ffe6a0', ma * 0.65 * ml); if (hit > 0.34 && hit < 0.95) { j = (hit - 0.34) / 0.61; G.ring(g, mx, my, mr + 54 * out(j), '#fff4c8', 1 - j, { w: 5 * (1 - j) + 0.5, sq: 1 }); G.glow(g, mx, my, mr * 2, '#ffffff', 1 - j); } F.put(g, dmMoon(), mx, my, mr / 52, mr / 52, 0, ma); if (!p.big) { g.save(); g.globalAlpha *= ma * 0.95; g.beginPath(); g.arc(mx, my, mr + 0.6, 0, PI2); g.clip(); ob(g, mx - mr * 0.86, my - mr * 0.1, mr * 1.02, mr * 1.1, '#141a3c'); g.restore(); }      // 기본은 반달, 각성은 보름달
  var Ws = p.big ? 30 : 25, rv = F.bake('dm_river', 240, 80, 2, function (q) { var j, k; for (j = 0; j < 120; j++) { var u = j / 119, e2 = Math.pow(sin(PI * Math.min(1, u * 0.97 + 0.015)), 0.5), cyy = 40 + 3 * sin(u * 8) + 1.6 * sin(u * 21), hh = 36 * e2; q.fillStyle = F.lg(q, 0, cyy - hh, 0, cyy + hh, [0, 'rgba(70,90,216,0)', 0.14, 'rgba(70,90,216,.6)', 0.26, 'rgba(226,140,40,.9)', 0.38, '#ffc84a', 0.5, '#fff0b0', 0.62, '#ffc84a', 0.74, 'rgba(226,140,40,.9)', 0.86, 'rgba(70,90,216,.6)', 1, 'rgba(70,90,216,0)']); q.fillRect(j * 2, cyy - hh, 2.4, hh * 2); } for (j = 0; j < 12; j++) { q.strokeStyle = j % 2 ? 'rgba(255,255,240,.8)' : 'rgba(190,110,20,.55)'; q.lineWidth = 0.8 + 1.2 * hs(j, 2); var y9 = 40 + (j - 5.5) * 3.6; q.beginPath(); for (k = 0; k <= 30; k++) { if (k && hs(k >> 2, j) < 0.3) q.moveTo(8 + k * 7.5, y9 + 2 * sin(k * 0.7 + j)); else q[k ? 'lineTo' : 'moveTo'](8 + k * 7.5, y9 + 2 * sin(k * 0.7 + j)); } q.stroke(); } for (j = 0; j < 26; j++) { var x0 = 14 + hs(j, 3) * 190, y0 = 40 + (hs(j, 5) - 0.5) * 42, l = 14 + 26 * hs(j, 7); q.strokeStyle = 'rgba(255,255,255,' + (0.35 + 0.5 * hs(j, 9)) + ')'; q.lineWidth = 0.7 + hs(j, 11); q.beginPath(); q.moveTo(x0, y0); q.quadraticCurveTo(x0 + l / 2, y0 - 3, x0 + l, y0); q.stroke(); } });
  var LL = L * Math.hypot(ca, sa / dy);
  g.save(); g.translate(x, y); g.scale(1, dy); g.rotate(Math.atan2(sa / dy, ca)); g.imageSmoothingEnabled = true; g.beginPath(); g.rect(-12, -60, (LL + 30) * gr, 120); g.clip(); g.globalAlpha *= a * (1 - fade); g.drawImage(rv, -12, -Ws * (1 + 0.04 * sin(t * 3)) * 1.1, LL + 26, Ws * 2.2 * (1 + 0.04 * sin(t * 3))); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.16 + 0.08 * sin(t * 4); g.drawImage(rv, -12, -Ws * 0.7, LL + 26, Ws * 1.4); g.restore(); Ws *= 0.7; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 1; for (i = 0; i < 6; i++) { var u0 = ((i / 9 + t * 0.35) % 1) * gr, o2 = (hs(i, 3) - 0.5) * Ws * 1.5; g.globalAlpha = a * (1 - fade) * 0.7 * sin(PI * u0); g.beginPath(); g.moveTo(x + ca * L * u0 - sa * o2, y + sa * L * u0 + ca * o2 * dy); g.lineTo(x + ca * (L * u0 + 15) - sa * o2, y + sa * (L * u0 + 15) + ca * o2 * dy); g.stroke(); } g.restore();
  for (i = 0; i < (low ? 9 : 26); i++) { var u1 = hs(i, 5), o3 = (hs(i, 7) - 0.5) * Ws * 2, up = Math.max(0, hit - 0.9 - 1.3 * hs(i, 9)), st = up / 1.2; if (u1 > gr || st >= 1) continue; G.flare(g, x + ca * L * u1 - sa * o3 + 6 * sin(up * 4 + i), y + sa * L * u1 + ca * o3 * dy - 74 * st * st - 8 * st, 6 + 5 * hs(i, 11), i % 3 ? '#fff0b0' : '#b8c8ff', a * (up > 0 ? 1 - st : 0.5 + 0.5 * sin(t * 4 + i * 1.9)), 0.3); } } });
kind('dm_ride', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), s = ca < -0.01 ? -1 : 1, L = p.len * 16 + 4, run = u01(el / 0.3), lp = (el - 0.3) / 0.42, S = K.F4.scr(V), low = w4low(V), i, q, sc = p.big ? 0.86 : 0.74, mx = Math.max(S.x0 + 34, Math.min(S.x1 - 34, x + ca * (L + 6) * 0.86)), my = Math.max(S.y0 + 34, y - 118); y += 8; function at2(u) { return [x + ca * L * u, y + sa * L * u]; }
  if (run < 1 || lp < 0) { q = at2(run); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 6; i++) { var b = at2(Math.max(0, run - 0.75)), oy = -42 * sc + i * 8 * sc; G.streak(g, b[0], b[1] + oy, q[0] - ca * 14, q[1] + oy - sa * 14, 2.6, i % 2 ? '#ffe49a' : '#a8b8ff', 0.7); } g.restore(); for (i = low || V.calmN ? 0 : 3; i >= 0; i--) { var z = at2(Math.max(0, run - i * 0.13)); g.save(); g.translate(z[0], z[1]); g.scale(s * sc, sc); dmHorse(g, (run - i * 0.13) * 1.6, i ? 0.3 - i * 0.06 : 1, false); g.restore(); } G.glow(g, q[0], q[1] - 24, 46, '#dfe8ff', 0.55); }
  else if (lp < 1) { var e = at2(1), u = lp, k = 1 - u, c1 = [e[0] + s * 26, e[1] - 30], px = k * k * e[0] + 2 * k * u * c1[0] + u * u * mx, py = k * k * e[1] + 2 * k * u * c1[1] + u * u * (my + 16), m = sc * (1 - 0.62 * u); G.glow(g, px, py - 20 * m, 50 * k + 14, '#ffffff', 0.7); g.save(); g.translate(px, py); g.scale(s * m, m); g.rotate(-0.5); dmHorse(g, 0, 1 - u * u * u, true); g.restore(); if (!V.calmN) G.embers(g, px, py + 20, 44, 50, el * 3, 4, '#ffe49a', low ? 4 : 11, 1 - u); q = u01(u / 0.8); G.ring(g, e[0], e[1], 8 + 62 * out(q), '#ffe49a', 1 - q, { w: 6 * (1 - q) + 0.6, sq: 0.5 }); if (!V.calmN) G.sparks(g, e[0], e[1] - 4, q, 3, '#fff4c0', { n: 14, r: 54, up: 0.9 }); }
  (p.pts || []).forEach(function (b, j) { var d = Math.abs((b[0] - x) * ca + (b[1] - y) * sa) / L * 0.26, h = (el - d) / 0.55, r; if (h <= 0 || h >= 1) return; r = 12.5 * (V.calmN ? 1 : G.back(u01(h / 0.3))); g.save(); g.globalAlpha *= 1 - u01((h - 0.5) / 0.5); [['#3a2a04', 1.2], ['#ffd870', 1], ['#fffbe0', 0.72]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(b[0], b[1] - 8, r * C[1], -2.1, 2.1); g.quadraticCurveTo(b[0] + r * (1.35 - C[1]) + r * 0.1, b[1] - 8, b[0] + cos(2.1) * r * C[1], b[1] - 8 - sin(2.1) * r * C[1]); g.fill(); }); g.restore(); G.ring(g, b[0], b[1] + 4, 4 + 19 * out(h), '#fff0b0', 1 - h, { w: 2.4, sq: 0.5 }); if (!V.calmN) for (i = 0; i < (low ? 3 : 6); i++) { var an = i * 1.05 + j, dd = 27 * out(h); star(g, b[0] + cos(an) * dd, b[1] - 7 + sin(an) * dd * 0.8 + 9 * h * h, 3.4 * (1 - h), i % 2 ? '#ffe49a' : '#ffffff'); } }); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('dalma', big)];
  K.reg('dalma', big, { motion: big ? '보름달 길을 달려 달로 뛰어오르기' : '반달 빛 길을 달빛 말로 내달리기',
    cast: function (c) { var B = start(c, '#ffe8a0', 'back'); c.sfx('charge').sfx('star'); c.dmR = [c.fx('dm_road', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, go: B[0], dur: B[0] + (big ? 4 : 3.5) })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.dmR || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { c.fx('dm_ride', { x: c.dmR && c.dmR[0] ? c.dmR[0].x : c.ux, y: c.dmR && c.dmR[0] ? c.dmR[0].y : c.uy, a: c.dmR && c.dmR[0] ? c.dmR[0].a : c.ang, len: S.len, big: big, pts: w4pts(c, 8), dur: 1 }); c.sfx('cav_gallop').boom('quakeHit').shake(big ? 0.4 : 0.32).stop(0.06).flash('#fff4c0', 0.06).light(c.cx, c.cy, 44, '#ffe8a0', 0.8, 0.6); K.G.buzz(c, [60, 30, 60, 30, 120]); c.at(0.3, function (c2) { c2.sfx('fly_flap').shake(0.2); }); c.at(0.68, function (c2) { c2.sfx('star'); }); } });
});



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

function bnBell(aw) { return K.F4.bake('bn_bell' + (aw ? 1 : 0), 96, 116, 4, function (q) { var F = K.F4, i; q.lineWidth = 3; q.strokeStyle = '#2a1404'; q.beginPath(); q.moveTo(38, 17); q.quadraticCurveTo(38, 3, 48, 3); q.quadraticCurveTo(58, 3, 58, 17); q.lineWidth = 9; q.stroke(); q.strokeStyle = '#e0a030'; q.lineWidth = 5; q.stroke(); function body() { q.beginPath(); q.moveTo(26, 18); q.quadraticCurveTo(48, 11, 70, 18); q.bezierCurveTo(80, 36, 82, 74, 86, 104); q.quadraticCurveTo(48, 116, 10, 104); q.bezierCurveTo(14, 74, 16, 36, 26, 18); q.closePath(); } body(); q.lineWidth = 4; q.strokeStyle = '#2a1404'; q.stroke(); q.fillStyle = F.lg(q, 10, 0, 86, 0, aw ? [0, '#1a5a4a', 0.25, '#6ad0a8', 0.42, '#e8ffe8', 0.58, '#3a9a80', 1, '#0c3a34'] : [0, '#7a4208', 0.24, '#e8a430', 0.42, '#fff8c8', 0.58, '#e09820', 1, '#6a3606']); q.fill(); q.save(); q.clip(); function band(y0, h) { q.fillStyle = 'rgba(40,18,4,.6)'; q.fillRect(0, y0, 96, h); q.fillStyle = 'rgba(255,244,190,.75)'; q.fillRect(0, y0, 96, 1.2); for (var j = 0; j < 15; j++) { q.fillStyle = aw ? '#c8ffe0' : '#ffe48a'; q.beginPath(); q.arc(6 + j * 6.4, y0 + h / 2 + 0.6, 1.7, 0, PI2); q.fill(); } } band(25, 8); band(93, 9); [[30, 44], [66, 44]].forEach(function (c) { q.strokeStyle = 'rgba(50,22,4,.75)'; q.lineWidth = 1.5; q.strokeRect(c[0] - 11, c[1] - 7, 22, 19); for (i = 0; i < 9; i++) { ob(q, c[0] - 7 + (i % 3) * 7, c[1] - 3.4 + Math.floor(i / 3) * 5.6, 1.9, 1.9, 'rgba(50,22,4,.8)'); ob(q, c[0] - 7.4 + (i % 3) * 7, c[1] - 4 + Math.floor(i / 3) * 5.6, 1.2, 1.2, '#fff4c0'); } }); for (i = 0; i < 8; i++) { q.save(); q.translate(48, 76); q.rotate(i * PI / 4); q.fillStyle = 'rgba(50,22,4,.55)'; q.beginPath(); q.ellipse(0, -7.4, 3.4, 5.6, 0, 0, PI2); q.fill(); q.fillStyle = 'rgba(255,240,180,.7)'; q.beginPath(); q.ellipse(-0.6, -7.8, 2, 4, 0, 0, PI2); q.fill(); q.restore(); } ob(q, 48, 76, 4.6, 4.6, 'rgba(50,22,4,.7)'); ob(q, 47.6, 75.6, 3.2, 3.2, '#fff4c0'); q.restore(); }); }
kind('bn_bell', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, S = F.scr(V), t = p.t - p.strike, hit = p.strike >= 0, a = Math.min(1, p.t / 0.12, (p.dur - p.t) / 0.6), s = p.big ? 0.84 : 0.76, px = x + 6 * p.dir, top = Math.max(S.y0 - 14, y - 196), dn = V.calmN ? 1 : G.back(u01(p.t / 0.22)), sw = V.calmN || !hit ? 0 : 0.17 * Math.exp(-1.7 * t) * sin(8.5 * t) * p.dir, i, cy, log; if (!(a > 0)) return; top -= 130 * (1 - dn); g.save(); g.globalAlpha *= a; g.translate(px, top); g.rotate(sw); g.strokeStyle = '#1e1008'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -60); g.lineTo(0, 12); g.stroke(); g.strokeStyle = '#c89858'; g.lineWidth = 2.6; g.setLineDash([3, 2]); g.stroke(); g.setLineDash([]); cy = 8 + 58 * s; if (hit) G.glow(g, 0, cy, 92 * s, p.big ? '#7af0c0' : '#ffc83a', 0.35 + 0.65 * Math.exp(-4 * t)); F.put(g, bnBell(p.big), 0, cy, s, s, 0, 1); if (hit && t < 0.3) F.put(g, bnBell(p.big), 0, cy, s, s, 0, (1 - t / 0.3) * 0.75, true); g.restore();

  var nx = p.next != null ? p.next : (p.next = 0), B = p.at, k = 9, tt; if (B) { B.forEach(function (T) { tt = p.t - T; if (tt > -0.24 && tt <= 0) k = tt; else if (tt > 0 && tt < 0.3 && k === 9) k = tt; }); } log = k <= 0 ? 26 * sin(PI * Math.pow((k + 0.24) / 0.24, 1.6) ) * (k > -0.02 ? 0 : 1) : k < 0.3 ? 12 * sin(PI * k / 0.3) : 9; var lx = px - p.dir * (37 * s + 31 + log), ly = top + 8 + 72 * s, c = F.bake('bn_log', 66, 18, 4, function (q) { q.fillStyle = '#1e1008'; q.fillRect(1, 2, 60, 14); q.fillStyle = F.lg(q, 0, 2, 0, 16, [0, '#e8b878', 0.4, '#b07838', 1, '#5a3412']); q.fillRect(2.4, 3.4, 57, 11.2); ob(q, 60, 9, 4.4, 7.4, '#1e1008'); ob(q, 60, 9, 3.2, 6, '#f0cc94'); q.strokeStyle = '#a06a30'; q.lineWidth = 0.9; q.beginPath(); q.ellipse(60, 9, 1.7, 3.4, 0, 0, PI2); q.stroke(); [14, 42].forEach(function (e) { q.fillStyle = '#1e1008'; q.fillRect(e, 1, 6, 16); q.fillStyle = '#d8a030'; q.fillRect(e + 1, 2, 4, 14); }); }); g.save(); g.globalAlpha *= a * dn; g.strokeStyle = '#c89858'; g.lineWidth = 1.4; g.beginPath(); [-14, 14].forEach(function (e) { g.moveTo(lx + e, ly - 7); g.lineTo(lx + e * 0.9 + p.dir * log * 0.4, top - 40); }); g.stroke(); F.put(g, c, lx, ly, p.dir, 1, 0, 1); g.restore(); if (hit && t < 0.22) { G.flare(g, px - p.dir * 34 * s, ly, 40 * (1 - t / 0.22), '#fff0a0', 1 - t / 0.22, 0.2); if (!V.calmN) G.sparks(g, px - p.dir * 34 * s, ly, t / 0.22, 3, '#ffe08a', { n: 9, r: 30, up: 0.3 }); } } });
kind('bn_wave', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅을 타고 번지는 굵은 금빛 소리 물결 (물결마다 높낮이가 보이게 앞뒤로 두께가 다르다)
  var G = K.G, q = V.calmN ? 0.7 : out(u01(f * 1.1)), a = 1 - f * f, i, k, C = p.big ? ['#0a4a3a', '#3ad8a0', '#d8fff0'] : ['#5a3004', '#ffb82a', '#fff6c8']; y += 6; G.glow(g, x, y, 20 + 74 * q, C[1], a * 0.5, 0.5); for (k = 0; k < (p.fin ? 3 : 2); k++) { var R = (16 + (p.fin ? 84 : 66) * q) * (1 - k * 0.26), w = (p.fin ? 10 : 7) * (1 - f * 0.6) * (1 - k * 0.25); g.save(); g.translate(x, y); g.scale(1, 0.5); [[C[0], w + 3, 0, 0.7], [C[1], w, 0, 1], [C[2], w * 0.34, -w * 0.5, 1]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.globalAlpha = a * c[3]; g.beginPath(); for (i = 0; i <= 60; i++) { var an = i / 60 * PI2, r = R + 1.8 * sin(an * 14 + f * 20 + k); g[i ? 'lineTo' : 'moveTo'](cos(an) * r, sin(an) * r + c[2]); } g.stroke(); }); g.restore(); } } });
[false, true].forEach(function (big) {
  K.reg('bitna', big, { motion: big ? '종을 네 번 울려 마을 깨우기' : '큰 종을 세 번 쳐 물결 퍼뜨리기',
    cast: function (c) {
      var B = start(c, '#ffd84a', 'back'); c.sfx('cle_bell');
      c.bellDir = c.u && c.u.face < 0 ? -1 : 1;
      c.bell = c.fx('bn_bell', { x: c.ux, y: c.uy, dir: c.bellDir, big: big, strike: -1, at: B, dur: B[B.length - 1] + 2.1 }); c.fx('bn_town', { x: c.ux, y: c.uy, at: B, big: big, dur: B[B.length - 1] + 4 });
    },
    beat: function (c, i, L) {
      var b = c.bell;
      if (b) { b.x = c.ux; b.y = c.uy; b.strike = b.t; b.fin = L; }
      c.fx('bn_wave', { x: c.ux, y: c.uy, dir: c.bellDir, big: big, fin: L, dur: L ? 1.1 : big ? 0.5 : 0.6 });
      K.G.buzz(c, L ? [80, 40, 150] : 24); var bnP = w4pts(c, 8);      // 둘째 마당: 진동, 맞은 자리의 번쩍임, 끝 박자의 여운
      c.fx('bn_ring', { x: c.ux, y: c.uy, pts: bnP, fin: L, rad: big ? 52 : 44, dur: L ? 2.2 : 0.5 }); if (L) c.flash('#ffd84a', 0.04).stop(0.05);
      c.sfx('cle_bell').shake(L ? 0.3 : 0.1); burstAll(c, ['#ffd84a', '#fff8d8'], 2);
    },
    cancel: function (c) { if (c.bell) c.bell.t = c.bell.dur; } });
});


(function () {
var blue = ['#16154c','#5046bc','#4694ff','#83efff','#fffff3'],
    gold = ['#431d52','#e25663','#ff9933','#ffe967','#ffffea'];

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


kind('by_shadow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = p.t, s = p.stars, a = Math.min(1, t / 0.25, (p.dur - t) / 0.3), k = V.calmN ? 1 : out(u01(t / 0.4)), h = p.hit.length, i; y += 5; G.soft(g, x, y, 92 * k, '#08082c', 0.5 * a, 0.52); K.F4.put(g, byNight(), x, y, 0.9 * k, 0.9 * k, 0, a); for (i = 0; i < s.length; i++) if (h <= s[i][4]) { var v = s[i], q = (t * 1.6 + i * 0.2) % 1; byStar(g, x + v[0] * 1.55, y + v[1] * 1.2, 12, -PI / 2, 0.52, '#060620', a * 0.85); G.ring(g, x + v[0] * 1.55, y + v[1] * 1.2, 19 - 11 * q, v[4] === s.length - 1 ? '#ffd86a' : '#8ac8ff', a * q, { w: 1.5, sq: 0.52 }); } if (!V.calmN) for (i = 0; i < 7; i++) G.flare(g, x + cos(i * 2.4) * 64 * k, y + sin(i * 2.4) * 30 * k, 7, '#dfe8ff', a * u01(sin(t * 5 + i * 1.8) * 1.5 - 0.5), 0.3); } });

kind('by_star', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, t = p.t, s = p.stars, n = s.length, calm = V.calmN, low = calm || V.lite || V.fxK < 1, S = F.scr(V), a = Math.min(1, t / 0.15, (p.dur - t) / 0.3), i, pts = [], top = Math.max(S.y0 + 34, y - 126), all = p.hit[n - 1] != null; for (i = 0; i < n; i++) { var v = s[i], k = v[4], d = p.hit[k] == null ? (calm ? 0 : u01(1 - (p.delay + p.beats[k] - t) / 0.3)) : 1, e = d * d * d, hx = x + (v[0] + v[2] * 0.9) * (p.big ? 1.7 : 2), hy = top + [0, 14, -12, 12, 2][p.big ? i : i] * 1; pts.push([hx + (x + v[0] * 1.55 - hx) * e, hy + (y + 2 + v[1] * 1.2 - hy) * e, d, k, p.hit[k] == null ? -1 : t - p.hit[k]]); }

  F.neon(g, function (c) { c.beginPath(); pts.forEach(function (q, j) { c[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); if (all && p.big) c.closePath(); }, all ? 2.4 : 1.1, all ? '#ffc84a' : '#6aa8ff', a * (all ? 1 : 0.75));
  pts.forEach(function (q, j) { var hot = q[3] === n - 1, c = hot || all ? 1 : 0, col = c ? '#ffc84a' : '#5a9cff', R = hot ? 0.56 : 0.42, age = q[4]; if (q[2] > 0 && age < 0.06 && !calm) { var v = s[j], dx = (x + v[0] * 1.55 - (x + (v[0] + v[2] * 0.9) * (p.big ? 1.7 : 2))) || 0.01, L = 118 * q[2], dd = Math.hypot(dx, 120); for (var m = 0; m < 3; m++) G.streak(g, q[0] - dx / dd * L * (1 - m * 0.2) + (m - 1) * 5, q[1] - 120 / dd * L * (1 - m * 0.2), q[0], q[1], (hot ? 11 : 7) * (1 - m * 0.3), m ? '#c8e0ff' : col, 0.85); if (!low) G.embers(g, q[0], q[1], 26, 70, t * 2.4, j + 3, col, 7, 1); } G.glow(g, q[0], q[1], hot ? 36 : 27, col, a * (0.75 + 0.2 * sin(t * 7 + j))); F.put(g, byGem(c), q[0], q[1] - (age > 0 ? 7 + 3 * sin(t * 4 + j) : 0), R * (age >= 0 && age < 0.2 ? 1 + 0.5 * (1 - age / 0.2) : 1), R * (age >= 0 && age < 0.2 ? 1 + 0.5 * (1 - age / 0.2) : 1), calm ? 0 : q[2] > 0 && age < 0 ? t * 9 : 0.1 * sin(t * 3 + j), a);
    if (age >= 0 && age < 0.55) { var w = age / 0.55; byStar(g, q[0], q[1] + 4, (hot ? 74 : 44) * out(w), -PI / 2 + w * 0.4, 0.55, col, (1 - w) * 0.5); G.ring(g, q[0], q[1] + 4, 6 + (hot ? 76 : 44) * out(w), c ? '#ffe89a' : '#a8d4ff', 1 - w, { w: (hot ? 7 : 4) * (1 - w) + 0.5, sq: 0.52 }); if (age < 0.12) G.glow(g, q[0], q[1], hot ? 58 : 36, '#ffffff', 1 - age / 0.12); G.flare(g, q[0], q[1] - 3, (hot ? 46 : 28) * (1 - w), '#ffffff', 1 - w, 0); if (!calm) for (m = 0; m < (low ? 4 : hot ? 13 : 7); m++) { var z = m * 2.4 + j, r = (hot ? 62 : 38) * out(w) * (0.5 + 0.5 * hs(m, j)); byStar(g, q[0] + cos(z) * r, q[1] + sin(z) * r * 0.55 - 52 * w * (1 - w) * 2 * hs(m, 5), (hot ? 6 : 4.4) * (1 - w), w * 7 + m, 1, m % 2 ? '#ffffff' : c ? '#ffd86a' : '#8ac4ff', 1 - w * w); } } }); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('byeol', big)];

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
      if (L) { c.fx('by_after', { x: c.cx, y: c.cy, rad: big ? 48 : 38, pts: byP, dur: big ? 4.4 : 3.8 }); c.boom('quakeHit').flash('#fff0a0', 0.04).stop(0.06); } else if (byP.length) c.fx('by_pop', { x: c.cx, y: c.cy, pts: byP, dur: 0.4 });
      c.boom(L ? 'slam' : 'star').shake(L ? (big ? 0.4 : 0.32) : 0.14);
      c.light(c.cx, c.cy, 44, L ? '#ffd86a' : '#8ac4ff', 0.8, L ? 0.7 : 0.25);
    },
    cancel: function (c) { if (c.sky) c.sky.t = c.sky.dur; if (c.night) c.night.t = c.night.dur; } });
});
})();




function joWay(p, u, S) { var z = -PI / 2 + u * PI2 * 2.1 * p.s, r = 20 + 62 * Math.min(1, u * 1.2), top = Math.max(S.y0 + 40, p.cy - 104); return [p.cx + cos(z) * r * 1.15, top + sin(z) * r * 0.42 + (1 - Math.min(1, u * 5)) * (p.cy - top)]; }
kind('c4jo_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, q = V.calmN ? 1 : u01(el / p.T), a = (1 - u01((el - p.dur + 1) / 1)) * (1 - 0.5 * u01((el - p.T - 1.6) / 0.8)), n = 46, i, P = [], low = V.calmN || p.lean, b; if (!(a > 0)) return; for (i = 0; i <= n; i++) { if (i / n > q) break; b = joWay(p, i / n, S); P.push([b[0] + 1.6 * sin(time * 5 + i), b[1] + 2 * sin(time * 6 + i * 0.8)]); } if (P.length > 1) { g.save(); g.globalAlpha *= a; g.lineCap = g.lineJoin = 'round'; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.32; g.strokeStyle = '#ff5a14'; g.lineWidth = 24; F.path(g, P, true); g.stroke(); g.restore(); [['#8a1206', 12], ['#f0480c', 8.6], ['#ffa02a', 5], ['#fff2b0', 2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (1 - 0.3 * u01((el - p.T) / (p.dur - p.T))); F.path(g, P, true); g.stroke(); }); g.restore(); if (!V.calmN) for (i = 1; i < P.length; i += low ? 6 : 2) F.flame(g, P[i][0], P[i][1] + 4, 12, 15 + 12 * hs(i, 3), time, i, a); } if (!V.calmN) for (i = 0; i < (low ? 4 : 18); i++) { var k = (time * 0.8 + hs(i, 5)) % 1, m = P[Math.floor(hs(i, 7) * P.length)]; if (m) G.glow(g, m[0] + 9 * sin(i + time), m[1] + 86 * k * k, 5 * (1 - k) + 1.4, i % 3 ? '#ff9a3a' : '#ffe27a', a * (1 - k)); } if (q < 1 || V.calmN && el < p.T) { b = joWay(p, q, S); G.glow(g, b[0], b[1], 48, '#ff7a1a', 1); if (!V.calmN) for (i = 0; i < 4; i++) F.flame(g, b[0] + (i - 1.5) * 7, b[1] + 13, 29, 50 - 8 * Math.abs(i - 1.5), time, i, 1); G.orb(g, b[0], b[1], 9, '#ffc04a', 1); G.flare(g, b[0], b[1], 34, '#fffbe0', 1, time * 5); } } });
kind('c4jo_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, low = V.calmN || p.lean; p.pts.forEach(function (b, k) { var d = el - 0.04 * k, q = V.calmN ? 1 : Math.pow(u01(d / p.fly), 1.5), x0 = p.ox + (k - 1) * 14, y0 = Math.max(S.y0 + 20, y - 128), tx = b[0], ty = b[1] - 2, px = x0 + (tx - x0) * q, py = y0 + (ty - y0) * q, an = Math.atan2(ty - y0, tx - x0), R = p.fin ? 1.35 : 1, e, h, i; if (d <= 0) return; if (q < 1) { G.streak(g, px - cos(an) * 92, py - sin(an) * 92, px, py, 17 * R, '#ff4a0c', 0.9); G.streak(g, px - cos(an) * 66, py - sin(an) * 66, px, py, 8 * R, '#ffd04a', 1); for (i = 0; i < 3; i++) { g.save(); g.translate(px, py); g.rotate(an - PI / 2); F.flame(g, (i - 1) * 7, 9 * R, 24 * R, 46 * R, time, i + k, 1); g.restore(); } G.orb(g, px, py, 9 * R, '#ffb03a', 1); return; } e = d - p.fly; h = u01(e / 0.55); if (h < 1) { if (h < 0.2) G.glow(g, tx, ty, 54 * R, '#fff2c8', 1 - h / 0.2); G.ring(g, tx, ty + 8, 8 + 36 * R * out(h), '#ffa03a', 1 - h, { w: 6 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) { for (i = 0; i < (low ? 2 : 6); i++) { var z = i * 1.05 + k, r = 26 * R * out(h); F.flame(g, tx + cos(z) * r, ty + 9 + sin(z) * r * 0.5, 25 * (1 - h * 0.4), 42 * R * (1 - h * h), time, i + k, 1 - h * h); } G.sparks(g, tx, ty, h, k + 4, '#ffd88a', { n: low ? 5 : 12, r: 46 * R, up: 0.9 }); } } i = u01((e - 0.3) / (p.dur - p.fly - 0.4)); if (i > 0 && i < 1 && !V.calmN) { F.flame(g, tx - 8, ty + 9, 15 * (1 - i), 22 * (1 - i), time, k, 1 - i); F.flame(g, tx + 9, ty + 7, 13 * (1 - i), 18 * (1 - i), time, k + 2, 1 - i); } }); } });
kind('c4jo_nova', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 점에 모았다가 터지는 작은 태양
  var G = K.G, F = K.F4, el = f * p.dur, d = el - p.pre, i, z, low = V.calmN || p.lean, cy = y - 26; if (d < 0) { var q = u01(el / p.pre); G.glow(g, x, cy, 90 * (1 - q) + 20, '#ff6a14', 0.8 * q); if (!V.calmN) { for (i = 0; i < (low ? 8 : 22); i++) { z = i * 2.4 + q * 5; var u = (el * 3.4 + hs(i, 3)) % 1, r = 116 * (1 - u); G.streak(g, x + cos(z) * (r + 26), cy + sin(z) * (r + 26) * 0.8, x + cos(z) * r, cy + sin(z) * r * 0.8, 6, i % 2 ? '#ff8a2a' : '#ffe08a', q * sin(PI * u)); } for (i = 0; i < 3; i++) { u = (el * 2.6 + i / 3) % 1; G.ring(g, x, cy, 90 * (1 - u) + 8, '#ffb04a', q * u, { w: 4, sq: 0.9 }); } } G.orb(g, x, cy, 6 + 11 * q, '#ffc85a', 1); G.flare(g, x, cy, 46 * q, '#ffffff', q, time * 4); return; }
  var h = u01(d / 0.95), R = (V.calmN ? 62 : 16 + 72 * out(d / 0.24)) * (1 + 0.08 * sin(time * 20) * (V.calmN ? 0 : 1)), a = 1 - u01((d - 0.5) / 0.45), c = F.bake('jo_sun', 180, 180, 2, function (q) { q.translate(90, 90); var j, k, L; for (L = 0; L < 4; L++) { q.beginPath(); for (j = 0; j < 64; j++) { z = j * PI2 / 64; k = (1 - L * 0.15) * (70 + 13 * hs(j, L) + 6 * sin(z * 7 + L)); q.lineTo(cos(z) * k, sin(z) * k); } q.closePath(); q.fillStyle = ['rgba(160,20,4,.85)', '#f0480c', '#ff9a1a', '#ffd85a'][L]; q.fill(); } q.fillStyle = F.rg(q, 0, 0, 4, 40, [0, '#ffffff', 0.6, '#fff8d0', 1, 'rgba(255,230,120,0)']); q.beginPath(); q.arc(0, 0, 40, 0, PI2); q.fill(); }); if (a > 0) { G.glow(g, x, cy, 160, '#ff7a1a', a); if (!V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 14; i++) { z = i * PI2 / 14 + el * 0.9; var L2 = R * (1.5 + 0.9 * hs(i, 3)); g.globalAlpha = a * 0.5; g.fillStyle = i % 2 ? '#ffb04a' : '#fff0b0'; g.beginPath(); g.moveTo(x + cos(z - 0.07) * R * 0.7, cy + sin(z - 0.07) * R * 0.7); g.lineTo(x + cos(z) * L2, cy + sin(z) * L2); g.lineTo(x + cos(z + 0.07) * R * 0.7, cy + sin(z + 0.07) * R * 0.7); g.fill(); } g.restore(); } F.put(g, c, x, cy, R / 78, R / 78, V.calmN ? 0 : el * 1.6, a); F.put(g, c, x, cy, R / 104, R / 104, V.calmN ? 0 : -el * 2.3, a); } G.ring(g, x, y + 8, 18 + 116 * out(h), '#ffc04a', 1 - h, { w: 11 * (1 - h) + 0.6, sq: 0.5 }); i = u01((d - 0.1) / 0.8); if (i > 0) G.ring(g, x, y + 8, 12 + 90 * out(i), '#ffffff', 1 - i, { w: 5 * (1 - i) + 0.5, sq: 0.5 }); if (!V.calmN) { for (i = 0; i < (low ? 6 : 16); i++) { z = i * PI2 / 16; r = 24 + 92 * out(h); if (h < 1) F.flame(g, x + cos(z) * r, y + 10 + sin(z) * r * 0.5, 30 * (1 - h * 0.5), 54 * (1 - h * h), time, i, 1 - h * h); } G.sparks(g, x, cy, h, 6, '#ffe08a', { n: low ? 8 : 28, r: 120, up: 0.6, len: 12 }); } (p.pts || []).forEach(function (b, k) { if (!V.calmN) F.flame(g, b[0], b[1] + 7, 23 * (1 - u01(d / 1.4)), 38 * (1 - u01(d / 1.4)), time, k, 1 - u01(d / 1.4)); }); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('johnny', big)].beats, n = B.length, e = B[n - 1], pre = big ? Math.min(0.5, e - B[n - 2] - 0.05) : 0, FLY = 0.2;
  K.reg('johnny', big, { motion: big ? '하늘에 불길을 긋고 작은 태양 터뜨리기' : '하늘에 불길을 그으며 불덩이 쏟기',
    cast: function (c) { start(c, '#ff7a1a', 'rise'); var s = c.dx < -0.01 ? -1 : 1, cx = c.ux * 16 + 8, cy = c.uy * 16; c.sfx('fire'); c.joAll = [c.fx('c4jo_sky', { x: c.ux, y: c.uy, cx: cx, cy: cy, s: s, lean: c.lite, T: big ? B[n - 2] + 0.15 : e, dur: e + (big ? 4.2 : 3.6) }), c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '불이야!', s: s, c: ['#3a0a06', '#fff4e0', '#c8281a'], dur: 0.7 })]; K.G.buzz(c, 12);
      B.forEach(function (T, i) { if (big && i === n - 1) return; c.at(Math.max(0, T - FLY), function (c2) { if (c.joOff) return; var P = [], L = i === n - 1; c.who(false, function (x, y) { P.push([x * 16 + 8, y * 16 + 8]); }, 8); if (!P.length) return; var k = L ? Math.min(5, P.length) : 2, Q = [], j; for (j = 0; j < k; j++) Q.push(P[(i * 2 + j) % P.length]); K.F4.under(c2, c2.fx('c4jo_ball', { x: c.ux, y: c.uy, ox: cx + 40 * sin(i * 2.1), pts: Q, fin: L, fly: Math.min(FLY, T), lean: c.lite, dur: L ? 1.9 : 1.2 }), Math.min(FLY, T) + 0.4); }); });
      if (big) c.at(e - pre, function (c2) { if (c.joOff) return; c.joN = c2.fx('c4jo_nova', { x: c.ux, y: c.uy, pre: pre, lean: c.lite, dur: pre + 1.5 }); c.joAll.push(c.joN); c2.sfx('charge'); }); },
    cancel: function (c) { c.joOff = true; (c.joAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { if (big && L && c.joN) c.joN.pts = w4pts(c, 8);
      c.sfx('fire').shake(L ? 0.5 : 0.22).stop(L ? 0.09 : 0.03).light(c.ux, c.uy, 52, '#ff8a2a', 0.9, L ? 0.9 : 0.25); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) c.boom('fireRoar').boom('quakeHit').flash('#ffb04a', 0.05); } });
});




function thRock(k) { return K.F4.bake('th_rock' + k, 40, 36, 3, function (q) { var F = K.F4, P = [[[4, 20], [9, 6], [24, 2], [36, 11], [35, 26], [20, 34]], [[3, 13], [16, 3], [32, 5], [37, 20], [26, 33], [9, 30]], [[6, 8], [22, 3], [36, 14], [32, 30], [14, 33], [3, 22]]][k], m = [19, 15]; F.path(q, P); q.lineJoin = 'round'; q.lineWidth = 3.4; q.strokeStyle = '#3a1204'; q.stroke(); P.forEach(function (b, i) { F.path(q, [b, P[(i + 1) % 6], m]); q.fillStyle = ['#f0a04a', '#ffc87a', '#f8b060', '#c8702a', '#8a4214', '#a8561e'][i]; q.fill(); }); }); }
function thFist() {      // 아래를 향한 큰 바위 주먹 (110 × 120)
  return K.F4.bake('th_fist', 120, 132, 3, function (q) { var F = K.F4, i, j; q.lineJoin = 'round'; F.path(q, [[34, 0], [88, 0], [96, 40], [26, 40]]); q.lineWidth = 5; q.strokeStyle = '#3a1204'; q.stroke(); q.fillStyle = F.lg(q, 26, 0, 96, 0, [0, '#8a4214', 0.4, '#e8933e', 1, '#7a3810']); q.fill(); F.path(q, [[14, 40], [60, 32], [106, 40], [114, 74], [106, 100], [14, 100], [6, 74]]); q.stroke(); q.fillStyle = F.lg(q, 0, 34, 0, 104, [0, '#ffbe6a', 0.45, '#e0863a', 1, '#8a4214']); q.fill(); for (i = 0; i < 4; i++) { var x = 17 + i * 28.6; F.path(q, [[x - 13, 88], [x + 13, 86], [x + 15, 108], [x + 9, 127], [x - 8, 128], [x - 14, 110]]); q.lineWidth = 5; q.strokeStyle = '#3a1204'; q.stroke(); q.fillStyle = F.lg(q, x - 14, 90, x + 12, 128, [0, '#ffc87a', 0.5, '#e0863a', 1, '#7a3810']); q.fill(); F.path(q, [[x - 9, 91], [x + 7, 90], [x + 5, 100], [x - 7, 102]]); q.fillStyle = 'rgba(255,232,180,.75)'; q.fill(); } q.strokeStyle = '#5a1e06'; q.lineWidth = 2.6; [[[30, 40], [36, 58], [22, 70], [30, 86]], [[36, 58], [58, 62], [66, 48], [62, 34]], [[58, 62], [64, 84]], [[66, 48], [88, 54], [96, 42]], [[88, 54], [86, 74], [104, 84]], [[86, 74], [64, 84]], [[44, 2], [48, 20], [38, 38]], [[48, 20], [72, 24], [80, 4]], [[72, 24], [76, 38]]].forEach(function (L) { F.path(q, L, true); q.stroke(); }); q.strokeStyle = 'rgba(255,224,160,.7)'; q.lineWidth = 1.3; [[[32, 40], [38, 57], [24, 69]], [[68, 48], [89, 53]], [[50, 20], [72, 23]]].forEach(function (L) { F.path(q, L, true); q.stroke(); }); for (j = 0; j < 14; j++) { q.fillStyle = 'rgba(90,30,6,.5)'; q.beginPath(); q.arc(20 + 82 * hs(j, 3), 44 + 46 * hs(j, 5), 1.3, 0, PI2); q.fill(); } }); }
function thCol(k) { return K.F4.bake('th_col' + k, 34, 110, 3, function (q) { var F = K.F4, i; q.lineJoin = 'round'; F.path(q, [[2, 12], [9, 4], [25, 3], [32, 11], [32, 108], [2, 108]]); q.lineWidth = 3.6; q.strokeStyle = '#2a0e04'; q.stroke(); q.fillStyle = '#e0863a'; q.fill(); F.path(q, [[2, 12], [10, 19], [10, 108], [2, 108]]); q.fillStyle = F.lg(q, 0, 10, 0, 108, [0, '#f0a050', 1, '#9a4e1a']); q.fill(); F.path(q, [[10, 19], [25, 18], [25, 108], [10, 108]]); q.fillStyle = F.lg(q, 0, 10, 0, 108, [0, '#d8782e', 1, '#7a3810']); q.fill(); F.path(q, [[25, 18], [32, 11], [32, 108], [25, 108]]); q.fillStyle = F.lg(q, 0, 10, 0, 108, [0, '#a8541c', 1, '#4a1e08']); q.fill(); F.path(q, [[2, 12], [9, 4], [25, 3], [32, 11], [25, 18], [10, 19]]); q.fillStyle = '#ffd08a'; q.fill(); q.strokeStyle = '#3a1204'; q.lineWidth = 1.5; for (i = 0; i < 5; i++) { var y = 32 + i * 16 + 7 * hs(i, k); q.beginPath(); q.moveTo(2, y); q.lineTo(10, y + 5); q.lineTo(25, y + 4); q.lineTo(32, y - 2); q.stroke(); } q.beginPath(); q.moveTo(10, 19); q.lineTo(10, 108); q.moveTo(25, 18); q.lineTo(25, 108); q.stroke(); }); }
kind('th_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 버티는 동안 몸을 맴도는 바위 갑옷: 시간이 갈수록 달아오른다
  var G = K.G, F = K.F4, o = at(V, p), el = f * p.dur, a = Math.min(1, el / 0.25, (p.dur - el) / 0.12), hot = u01(f), i, n = w4low(V) ? 5 : 9, L = [], t = V.calmN ? 0 : time; if (!(a > 0)) return; x = o[0]; y = o[1] - 4; G.glow(g, x, y + 8, 42, '#ff8a1a', a * (0.35 + 0.55 * hot), 0.55); for (i = 0; i < n; i++) { var z = i * PI2 / n + t * (1.1 + 1.6 * hot), r = 25 - 4 * hot; L.push([x + cos(z) * r, y - 5 + sin(z) * r * 0.46 - 8 * (i % 3) + 2 * sin(t * 3 + i), sin(z), i]); } L.forEach(function (b) { if (b[2] < -0.2) g.globalAlpha *= 1; G.glow(g, b[0], b[1], 15, '#ffb03a', a * hot); F.put(g, thRock(b[3] % 3), b[0], b[1], 0.4, 0.4, b[3] + t, a * (b[2] < -0.3 ? 0.35 : 1)); }); if (!V.calmN) { i = (time * (1 + 1.5 * hot)) % 1; G.ring(g, x, y + 9, 46 * (1 - i) + 8, '#ffb03a', a * i * 0.8, { w: 3, sq: 0.5 }); if (hot > 0.55) G.lines(g, x, y - 4, 16, 34, 9, Math.floor(time * 8), '#ffe08a', a * (hot - 0.5)); } } });
kind('c4th_shout', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, i, q = u01(el / 0.55); y += 7; for (i = 0; i < 3; i++) { var h = u01((el - 0.1 * i) / 0.55); if (h > 0 && h < 1) G.ring(g, x, y, 12 + 80 * out(h), i % 2 ? '#ffe0a0' : '#ff9a2a', 1 - h, { w: 7 * (1 - h) + 0.5, sq: 0.5 }); } if (!V.calmN) for (i = 0; i < 12; i++) { var z = i * PI2 / 12, r = 22 + 26 * hs(i, 3); if (q < 1) K.F4.put(g, thRock(i % 3), x + cos(z) * r, y + sin(z) * r * 0.5 - 30 * sin(PI * q * 0.5), 0.36, 0.36, q * 5 + i, sin(PI * q)); } (p.pts || []).forEach(function (b, k) { var h2 = u01((el - 0.12 - 0.03 * k) / 0.4); if (h2 > 0 && h2 < 1) G.ring(g, b[0], b[1] + 5, 20 * (1 - h2) + 4, '#ffb03a', h2, { w: 3, sq: 0.5 }); }); } });
kind('c4th_fist', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, F = K.F4, el = f * p.dur, o = at(V, p), T = p.hit, x = p.hx == null ? o[0] : p.hx, y = p.hy == null ? o[1] : p.hy, d = el - T, q = V.calmN ? 1 : el < T * 0.55 ? 0 : Math.pow(u01((el - T * 0.55) / (T * 0.45)), 2.2), ap = u01(el / (T * 0.4)), a = ap * (1 - u01((d - 0.45) / 0.35)), s = p.big ? 0.92 : 0.76, k, i, hy; if (d >= 0 && p.hx == null) { p.hx = o[0]; p.hy = o[1]; } if (a > 0) { hy = y + 10 - 62 * s - 96 * (1 - q) - (V.calmN ? 0 : 16 * sin(PI * u01(el / (T * 0.55)))) + (d > 0 ? 5 * sin(PI * u01(d / 0.12)) : 0); G.soft(g, x, y + 10, 64 * (0.4 + 0.6 * q), '#1c0802', 0.7 * a, 0.45); for (k = -1; k <= 1; k += 2) { if (q > 0 && q < 1) G.streak(g, x + k * 36 * s, hy - 130, x + k * 36 * s, hy, 44, '#ffb04a', 0.6 * q); g.save(); g.translate(x + k * (37 * s + 10 * (1 - q)), hy); g.rotate(-k * 0.09); F.put(g, thFist(), 0, 0, s * k, s, 0, a); g.restore(); G.glow(g, x + k * 36 * s, hy + 30, 50, '#ff8a1a', 0.45 * a); } } if (d < 0) return; var h = u01(d / 0.7), low = w4low(V); y += 9; if (d < 0.12) G.glow(g, x, y - 8, 116, '#fff0c8', 1 - d / 0.12); G.ring(g, x, y, 16 + 112 * out(h), '#ffb03a', 1 - h, { w: 11 * (1 - h) + 0.6, sq: 0.5 }); i = u01((d - 0.09) / 0.6); if (i > 0) G.ring(g, x, y, 12 + 84 * out(i), '#ffffff', 1 - i, { w: 5 * (1 - i) + 0.5, sq: 0.5 }); if (!V.calmN && h < 1) for (i = 0; i < (low ? 7 : 24); i++) { var z = i * 2.4, r = (34 + 82 * hs(i, 3)) * out(h), rs = 0.3 + 0.45 * hs(i, 7); F.put(g, thRock(i % 3), x + cos(z) * r, y + sin(z) * r * 0.5 - 120 * h * (1 - h) * 2 * (0.3 + hs(i, 5)), rs, rs, h * 9 + i, 1 - h * h); } } });
kind('c4th_pillar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄줄이 솟구치는 여섯모 돌기둥
  var G = K.G, F = K.F4, el = f * p.dur, R = p.R, L = [], i, n1 = 9, n2 = p.big ? 13 : 11, low = w4low(V); y += 9; G.soft(g, x, y, R * 1.35, '#1c0802', 0.6 * Math.min(1, el / 0.1, (p.dur - el) / 0.8), 0.5); for (i = 0; i < n1 + n2; i++) { var o = i < n1 ? 0 : 1, z = (o ? (i - n1) * PI2 / n2 + 0.2 : i * PI2 / n1), s2 = sin(z), r = o ? R * 1.24 : R * 0.9, back = s2 < 0.12; L.push([x + cos(z) * r + 5 * (hs(i, 3) - 0.5), y + s2 * r * 0.52, back ? (0.56 + 0.5 * hs(i, 5)) * (o ? 1.12 : 0.9) : 0.15 + 0.1 * hs(i, 5), o * 0.1 + 0.03 * hs(i, 7), i]); } L.sort(function (b, c) { return b[1] - c[1]; }); L.forEach(function (b) { var d = el - b[3], i = b[4], up = V.calmN ? 1 : G.back(u01(d / 0.2)), fall = V.calmN ? 0 : Math.pow(u01((el - 1.6 - (p.dur - 2.6) * ((i * 7) % 20) / 20) / 0.6), 2), a = 1 - u01((el - p.dur + 0.3) / 0.3), H = 110 * b[2] * 0.86; if (d <= 0 || fall >= 1) return; g.save(); g.beginPath(); g.rect(b[0] - 40, b[1] - 190, 80, 191); g.clip(); F.put(g, thCol(i % 3), b[0] + (fall > 0 ? sin(el * 70) * 1.2 : 0), b[1] - H / 2 + H * (1 - up) + H * fall + 1, 0.82, H / 110, 0, a); g.restore(); if (d < 0.5 && !V.calmN && (!low || i % 3 === 0)) G.dust(g, b[0], b[1], u01(d / 0.5), i, 0.7 * (1 - d / 0.5), 0); if (fall > 0) G.dust(g, b[0], b[1], fall, i + 3, 0.7 * (1 - fall), 0); }); } });
kind('c4th_hit', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, el = f * p.dur; (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.03 * k) / (p.dur - 0.15)); if (h >= 1) return; G.flare(g, b[0], b[1] - 7, 42 * (1 - h), '#ffe0a0', 1 - h, 0.4 + k); G.ring(g, b[0], b[1] + 5, 6 + 28 * out(h), '#ff9a2a', 1 - h, { w: 4.4 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) G.sparks(g, b[0], b[1] - 7, h, k + 3, '#ffd08a', { n: 9, r: 38, up: 0.9 }); }); } });
[false, true].forEach(function (big) {
  K.reg('thing', big, { motion: big ? '바위 갑옷으로 버텼다가 두 주먹으로 크게 내려찍기' : '바위 갑옷으로 버텼다가 두 주먹 내려찍기',
    cast: function (c) { start(c, '#ffb03a', 'rise'); c.sfx('shout'); K.G.buzz(c, 14); },
    beat: function (c) { c.fx('c4th_shout', { x: c.ux, y: c.uy, pts: w4pts(c, 8), dur: 0.9 }); c.sfx('shieldSlam').boom('slam').shake(0.3).stop(0.05).light(c.ux, c.uy, 40, '#ffb03a', 0.7, 0.5); K.G.buzz(c, 24);
      var T = 0.5; c.at(2.98 - T, function (c2) { var w = c.V.vu[c.u.id]; if (!w || w.gone || c.u.dead) return; K.F4.under(c2, c2.fx('c4th_fist', { x: w.x, y: w.y, tid: c.u.id, lx: w.x, ly: w.y, hit: T, big: big, dur: T + 0.85 }), T + 0.3); c2.sfx('wind'); });
      c.at(2.98, function (c2) { var w = c.V.vu[c.u.id], P = []; if (!w || w.gone || c.u.dead) return; c.near(w.x, w.y, 2.9, function (tx, ty) { P.push([tx * 16 + 8, ty * 16 + 8]); }, 10); c2.fx('c4th_hit', { x: w.x, y: w.y, pts: P, dur: 0.7 }); c2.fx('c4th_pillar', { x: w.x, y: w.y, R: big ? 54 : 48, big: big, dur: big ? 4.6 : 4 }); c2.boom('quakeHit').boom('slam').shake(0.55).stop(0.09).flash('#ffd08a', 0.05).light(w.x, w.y, 54, '#ffa03a', 0.9, 0.9); K.G.buzz(c, [80, 40, 150]); }); } });
});




function suFilm(k) {      // 비눗막: 무지갯빛 소용돌이. 가운데는 비고 테로 갈수록 짙다
  return K.F4.bake('su_film' + k, 128, 128, 2, function (q) { var i, F = K.F4, an, d, x, y, r; q.globalCompositeOperation = 'lighter';
    for (i = 0; i < 46; i++) { an = i * 2.4 + k; d = 10 + 54 * Math.sqrt(hs(i, 3 + k)); x = 64 + cos(an) * d; y = 64 + sin(an) * d; r = 11 + 13 * hs(i, 5 + k); var hu = Math.round((an * 57 + d * 3.4 + k * 90) % 360); q.fillStyle = F.rg(q, x, y, 0, r, [0, 'hsla(' + hu + ',95%,62%,.5)', 0.6, 'hsla(' + hu + ',95%,58%,.16)', 1, 'hsla(' + hu + ',95%,55%,0)']); q.fillRect(x - r, y - r, r * 2, r * 2); }
    q.lineWidth = 1.1; for (i = 0; i < 9; i++) { q.strokeStyle = 'hsla(' + (i * 47 + k * 60) + ',100%,82%,.4)'; q.beginPath(); for (var j = 0; j <= 20; j++) { an = i * 0.7 + j * 0.11; d = 30 + i * 3.6 + 5 * sin(j * 0.5 + i * 2); q[j ? 'lineTo' : 'moveTo'](64 + cos(an) * d, 64 + sin(an) * d); } q.stroke(); }
    q.globalCompositeOperation = 'destination-in'; q.fillStyle = F.rg(q, 64, 64, 0, 64, [0, 'rgba(0,0,0,.07)', 0.5, 'rgba(0,0,0,.16)', 0.8, 'rgba(0,0,0,.5)', 0.96, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 128, 128); });
}
function suBall(g, x, y, rx, ry, t, a, seed, wob) {      // 비눗방울 하나 (가운데 x, y)
  var G = K.G, F = K.F4, i, A; if (!(a > 0)) return; g.save(); g.translate(x, y); g.scale(rx / 64 * (1 + wob), ry / 64 * (1 - wob)); A = g.globalAlpha * a; g.imageSmoothingEnabled = true;
  g.globalAlpha = A * 0.9; g.fillStyle = F.rg(g, 0, 0, 30, 64, [0, 'rgba(120,180,255,0)', 0.8, 'rgba(110,170,255,.14)', 1, 'rgba(150,210,255,.42)']); g.beginPath(); g.arc(0, 0, 63, 0, PI2); g.fill(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < 2; i++) { g.save(); g.rotate((i ? -0.5 : 0.35) * t + seed); g.globalAlpha = A * 0.85; g.drawImage(suFilm(i), -64, -64, 128, 128); g.restore(); }
  g.lineCap = 'round'; g.globalAlpha = A * 0.5; g.strokeStyle = '#8ad0ff'; g.lineWidth = 5 * 24 / Math.max(24, rx); g.beginPath(); g.arc(0, 0, 62, 0, PI2); g.stroke(); g.globalAlpha = A * 0.95; g.strokeStyle = '#f2fbff'; g.lineWidth = 64 / rx * 1.1; g.stroke();
  g.globalAlpha = A * 0.9; g.fillStyle = F.lg(g, -50, -44, -10, -20, [0, 'rgba(255,255,255,.95)', 1, 'rgba(255,255,255,0)']); g.beginPath(); g.arc(0, 0, 55, PI + 0.28, PI + 1.3); g.arc(0, 4, 47, PI + 1.22, PI + 0.34, true); g.fill(); g.globalAlpha = A * 0.7; g.beginPath(); g.ellipse(-25, -50, 3.6, 2.2, -0.5, 0, PI2); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 64 / rx; g.beginPath(); g.arc(0, 0, 54, 0.3, 1.1); g.stroke(); g.restore();
}
kind('su_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, h = p.hold, a = Math.min(1, el / 0.3, (p.dur - el) / 1.2), R = p.R * (V.calmN ? 1 : out(u01(el / 0.45))), i, t = V.calmN ? 0 : time; if (!(a > 0)) return; x = p.qx; y = p.qy + 6;      // 돔 아래 바닥에 일렁이는 물결빛
  G.soft(g, x, y, R * 1.25, '#0c1a3c', a * 0.5, 0.5); G.glow(g, x, y, R * 1.1, '#6ab8ff', a * 0.34, 0.5); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.scale(1, 0.5); g.globalAlpha = a * 0.5; g.rotate(t * 0.12); g.imageSmoothingEnabled = true; g.drawImage(suFilm(0), -R, -R, R * 2, R * 2); g.strokeStyle = '#dff4ff'; g.lineWidth = 1; g.globalAlpha = a * 0.22; for (i = 0; i < 9; i++) { var an = i * 0.7 + t * 0.2, d = R * (0.3 + 0.6 * hs(i, 3)); g.beginPath(); g.ellipse(cos(an) * d, sin(an) * d, R * 0.17 * (1 + 0.15 * sin(t * 2 + i)), R * 0.1, i, 0, PI2); g.stroke(); } g.restore(); G.ring(g, x, y, R, '#bfe6ff', a * 0.7 * (el > h ? 1 - u01((el - h) / 0.5) : 1), { w: 1.6, sq: 0.5 }); } });
kind('su_dome', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, F = K.F4, el = f * p.dur, h = p.hold, pop = el - h, R = p.R, H = R * 0.94, x = p.qx, by = p.qy + 6, t = V.calmN ? 0 : time, low = w4low(V), q, i, k, an, px, py, S = F.scr(V);
  if (pop < 0) { k = V.calmN ? 1 : out(u01(el / 0.5)); g.save(); g.beginPath(); g.rect(x - R - 9, by - (H * 1.28 + R * 0.5) * k + R * 0.5, R * 2 + 18, (H * 1.28 + R * 0.5) * k + 9); g.clip();      // 땅에서부터 차오르는 막
    suBall(g, x, by - H * 0.36, R, H * 0.82, t, Math.min(1, (h - el) / 0.05), 1, V.calmN ? 0 : 0.012 * sin(el * 3.6) + 0.05 * (1 - u01((el - 0.4) / 0.5)) * sin(el * 17) * (el > 0.4 ? 1 : 0)); g.restore();
    if (k < 1) { py = by + R * 0.5 - (H * 1.28 + R * 0.5) * k; px = R * Math.sqrt(Math.max(0, 1 - Math.pow((py - by + H * 0.36) / (H * 0.82), 2))); G.ring(g, x, py, Math.max(6, px), '#ffffff', 0.9, { w: 2.4, sq: 0.28 }); }
    if (!V.calmN && !low) for (i = 0; i < 4; i++) { q = (el - 0.75 - i * 0.55) / 0.6; if (q <= 0 || q >= 1) continue; an = [-0.5, -2.4, 0.25, -1.3][i]; px = x + cos(an) * R * 0.8; py = by - H * 0.36 + sin(an) * H * 0.64; fr(g, px, py, an, function () { var j; for (j = 0; j < 3; j++) { var u = u01(q * 1.3 - j * 0.16); if (u > 0) { g.save(); g.scale(0.5, 1); G.ring(g, 0, 0, 3 + 22 * out(u), j % 2 ? '#ffc8f0' : '#bfe8ff', (1 - u) * 0.9, { w: 2.2 * (1 - u) + 0.5, sq: 1 }); g.restore(); } } if (q < 0.3) G.flare(g, 2, 0, 13 * (1 - q), '#ffffff', 1 - q / 0.3, 0.4); }); }      // 무언가 튕겨 나간 자리의 물결
    return; }

  q = u01(pop / 0.42); if (q < 1) { g.save(); g.beginPath(); g.rect(x - R - 30, by - H * 1.3 + (H * 1.3 + R * 0.5) * q, R * 2 + 60, 999); g.clip(); suBall(g, x, by - H * 0.36, R * (1 + q * 0.1), H * 0.82 * (1 + q * 0.06), t, 1 - q * 0.5, 1, 0); g.restore(); py = by - H * 1.18 + (H * 1.3 + R * 0.4) * q; px = R * Math.sqrt(Math.max(0, 1 - Math.pow((py - by + H * 0.36) / (H * 0.84), 2))); G.ring(g, x, py, Math.max(4, px), '#ffffff', 1 - q * 0.5, { w: 3, sq: 0.26 }); }
  q = u01(pop / 0.6); G.ring(g, x, by, R * (0.9 + 0.7 * out(q)), '#d8f0ff', (1 - q) * 0.9, { w: 4 * (1 - q) + 0.6, sq: 0.5 }); if (pop < 0.3) G.glow(g, x, by - H * 0.4, R * 1.2, '#ffffff', (0.3 - pop) * 1.6);
  var n = low ? 10 : 30; if (!V.calmN) for (i = 0; i < n; i++) { var T = p.to[i % p.to.length], d = pop - hs(i, 3) * 0.3, u = u01(d / 0.9); if (d <= 0 || u >= 1) continue; an = -0.2 - (PI - 0.4) * ((i + 0.5) / n); var sx = x + cos(an) * R * 1.0, sy = by - H * 0.36 + sin(an) * H * 0.82, o = F_at(V, T), e = u * u * (3 - 2 * u), bx = sx + cos(an) * 24 * sin(PI * u), by2 = sy - 26 * sin(PI * Math.min(1, u * 1.2)); px = bx + (o[0] - bx) * e * e; py = by2 + (o[1] - 8 - by2) * e * e; var C = 'hsl(' + (i * 37 % 360) + ',95%,72%)'; G.glow(g, px, py, 6.5, SUH[i % 6], 0.9); G.glow(g, px, py, 2.6, '#ffffff', 1); }      // 아군에게 스며드는 빛방울

  q = u01((pop - 0.2) / 0.7); k = Math.min(1, (p.dur - el) / 1.5); if (q > 0 && k > 0) { var rr = R * 1.32, cy = by + 4; g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, cy); g.scale(1, 1.02); for (i = 0; i < 7; i++) { g.globalAlpha = k * 0.3; g.strokeStyle = SUR[i]; g.lineWidth = 3.4; g.beginPath(); g.arc(0, 0, rr - i * 2.7, PI + 0.06, PI + 0.06 + (PI - 0.12) * out(q)); g.stroke(); } g.globalAlpha = k * 0.35; g.strokeStyle = '#ffffff'; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 0, rr + 1.5, PI + 0.06, PI + 0.06 + (PI - 0.12) * out(q)); g.stroke(); g.restore(); an = PI + 0.06 + (PI - 0.12) * out(q); if (q < 1) G.flare(g, x + cos(an) * (rr - 8), cy + sin(an) * (rr - 8), 16, '#ffffff', 1, pop * 5); if (!low) G.drift(g, x, by + 6, R * 2.2, H * 1.7, t, 9, ['#ffffff', '#bfe8ff', '#ffd0f0', '#fff4b8'], 16, k * 0.9, { s: 1.2, fall: 0.22, round: 1 }); }
} });
var SUR = ['#ff3a4a', '#ff8a2a', '#ffe03a', '#4ae06a', '#3ac8ff', '#4a6aff', '#a84aff'], SUH = ['#ff8ab8', '#ffd86a', '#8affa8', '#7ad8ff', '#8a9aff', '#e08aff'];
function F_at(V, T) { var w = T[2] != null && V.vu ? V.vu[T[2]] : null; return w && !w.gone ? [w.x * 16 + 8, w.y * 16 + 4] : T; }
kind('su_orb', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 저마다의 방울: 돔 안에서는 걷힌 뒤의 몸빛만, 멀리 있으면 방울 하나
  var G = K.G, el = f * p.dur, o = at(V, p), pop = el - p.hold, a = Math.min(1, el / 0.2), q; if (pop < 0) { if (p.far) suBall(g, o[0], o[1] - 9, 15, 17, V.calmN ? 0 : time, a, p.seed, V.calmN ? 0 : 0.04 * sin(time * 4)); return; }
  if (pop < 0.35) return; q = u01((pop - 0.35) / (p.dur - p.hold - 0.35)); G.pool(g, o[0], o[1] + 3, 15, '#bfe8ff', (1 - q) * 0.7); G.ring(g, o[0], o[1] + 5 - 24 * out(u01(q * 1.5)), 11, '#dff6ff', (1 - u01(q * 1.5)) * 0.95, { w: 1.7, sq: 0.4 }); if (q < 0.3) G.flare(g, o[0], o[1] - 10, 15, '#ffffff', 1 - q / 0.3, 0.3); if (!w4low(V)) G.embers(g, o[0], o[1] + 4, 20, 30, V.calmN ? 0 : time, p.seed, SUH[p.seed % 6], 4, 1 - q); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('sue', big)].beats, H = B[1] - B[0];
  K.reg('sue', big, { motion: big ? '무지갯빛 큰 돔으로 식구를 덮기' : '비눗방울 돔으로 아군을 덮기',
    cast: function (c) { start(c, '#c8e8ff', 'rise'); c.sfx('magic'); c.ring(c.ux, c.uy + 0.2, 56, '#c8e8ff', { dur: B[0], w: 2, inv: true }); K.G.buzz(c, 12); c.suF = []; },
    cancel: function (c) { (c.suF || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i) { if (i) { c.sfx('heal').sfx('star').sfx('hf_pop').shake(0.14).light(c.ux, c.uy, 44, '#dff4ff', 0.8, 0.8); K.G.buzz(c, [30, 40, 60]); return; }
      var A = [], x = c.ux, y = c.uy, n = 1, r = 2.2; c.who(true, function (ax, ay, k, u) { A.push([ax, ay, u && u.id]); }, 12); A.forEach(function (q) { if (Math.abs(q[0] - c.ux) + Math.abs(q[1] - c.uy) < 5) { x += q[0]; y += q[1]; n++; } }); x /= n; y /= n; A.forEach(function (q) { q.d = Math.hypot(q[0] - x, (q[1] - y) * 1.5); if (q.d < 4.2) r = Math.max(r, q.d + 1.2); });
      var R = Math.min(78, r * 16 + (big ? 10 : 2)), o = { x: c.ux, y: c.uy, qx: x * 16 + 8, qy: y * 16 + 4, R: R, hold: H, to: A.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 4, q[2]]; }), dur: H + (big ? 3.4 : 2.8) };
      c.suF = [c.fx('su_floor', Object.assign({}, o)), c.fx('su_dome', o)]; A.slice(0, 8).forEach(function (q, k) { c.suF.push(c.fx('su_orb', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], seed: k, far: q.d >= 4.2, hold: H, dur: H + 1.9 })); });
      K.G.buzz(c, 20); c.sfx('shieldUp').shake(0.1).light(c.ux, c.uy, 44, '#bfe6ff', 0.7, 0.8); } });
});





function rdGlove() { return K.F4.bake('rd_glove', 80, 60, 4, function (q) { var im = DS.blImg && DS.blImg('fx-palmwind'); if (!im) return; q.imageSmoothingEnabled = true; q.drawImage(im, 1, 182, 157, 117, 0, 0, 80, 60); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = 1; q.globalCompositeOperation = 'color'; q.fillStyle = '#2a6af0'; q.fillRect(0, 0, 80, 60); q.globalCompositeOperation = 'soft-light'; q.fillStyle = '#9ac4ff'; q.fillRect(0, 0, 80, 60); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 1, 182, 157, 117, 0, 0, 80, 60); }); }
function rdPut(g, x, y, rot, s, flip, a) { var im = DS.blImg && DS.blImg('fx-palmwind'); if (!im || im.complete === false) return; K.F4.put(g, rdGlove(), x, y, s, flip ? -s : s, rot, a == null ? 1 : a); }
function rdTube(g, P, w) { var F = K.F4, i; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; function path(dx, dy) { g.save(); g.translate(dx, dy); F.curve(g, P, true); g.restore(); } [['#060f26', w + 2.4, 0, 0], ['#173f9c', w, 0, 0], ['#2f6df0', w * 0.74, 0, -w * 0.1], ['#7fb0ff', w * 0.3, 0, -w * 0.24], ['#e6f1ff', w * 0.1, 0, -w * 0.3]].forEach(function (C) { path(C[2], C[3]); g.strokeStyle = C[0]; g.lineWidth = C[1]; g.stroke(); }); g.restore(); }
function rdPlan() { return K.F4.bake('rd_plan', 180, 100, 3, function (q) { var F = K.F4, i; q.fillStyle = F.lg(q, 0, 0, 180, 100, [0, '#1748a8', 0.5, '#123a90', 1, '#0c2a70']); q.fillRect(3, 3, 174, 94); q.strokeStyle = '#8fb8ff'; for (i = 0; i <= 34; i++) { q.globalAlpha = i % 5 ? 0.16 : 0.4; q.lineWidth = i % 5 ? 0.35 : 0.6; q.beginPath(); q.moveTo(5 + i * 5, 4); q.lineTo(5 + i * 5, 96); q.stroke(); } for (i = 0; i <= 18; i++) { q.globalAlpha = i % 5 ? 0.16 : 0.4; q.lineWidth = i % 5 ? 0.35 : 0.6; q.beginPath(); q.moveTo(4, 5 + i * 5); q.lineTo(176, 5 + i * 5); q.stroke(); } q.globalAlpha = 1; q.strokeStyle = '#e8f1ff'; q.lineWidth = 1.2; q.strokeRect(6, 6, 168, 88); q.lineWidth = 0.6; q.strokeRect(9, 9, 162, 82); }); }
kind('rd_plan', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, op = V.calmN ? 1 : out(u01(el / 0.3)), b = el - p.bind, sl = p.slam ? el - p.slam : -1, W = 84, H = 42, a = Math.min(1, el / 0.08), t = V.calmN ? 0 : time, q, i, an, done = u01((el - (p.dur - 1.5)) / 1.4); y += 6;
  g.save(); g.translate(x, y); G.soft(g, 0, 0, W * 1.25, '#040a1c', a * 0.65 * (1 - done), 0.5);
  g.save(); g.beginPath(); if (done > 0) { for (i = 0; i < 60; i++) { if (hs(i, 7) < done * 1.02) continue; g.rect(-W + (i % 10) * W / 5 - 0.3, -H + Math.floor(i / 10) * H / 3 - 0.3, W / 5 + 0.6, H / 3 + 0.6); } } else g.rect(-W * op - 2, -H - 3, W * 2 * op + 4, H * 2 + 6); g.clip();      // 모눈을 따라 한 칸씩 꺼진다
  g.globalAlpha = a * 0.86; g.imageSmoothingEnabled = true; g.drawImage(rdPlan(), -W, -H, W * 2, H * 2); if (b > 0) G.glow(g, 0, 0, W, '#4a90ff', 0.35 + 0.6 * (1 - u01(b / 0.5)) + 0.08 * sin(t * 4), 0.5);
  q = u01((el - 0.16) / (p.bind - 0.2)); g.scale(1, 0.5); g.globalAlpha = a; function ln(k0, k1) { return out(u01((q - k0) / (k1 - k0))); }
  F.neon(g, function (c) { var r1 = ln(0, 0.5), r2 = ln(0.15, 0.7), r3 = ln(0.4, 1), j; c.beginPath(); c.moveTo(34, 0); c.arc(0, 0, 34, 0, PI2 * r1); if (r2 > 0) { c.moveTo(0, -64); c.arc(0, 0, 64, -PI / 2, -PI / 2 - PI2 * r2, true); } if (r3 > 0) { c.moveTo(-78 * r3, 0); c.lineTo(78 * r3, 0); c.moveTo(0, -78 * r3); c.lineTo(0, 78 * r3); } for (j = 0; j < 3; j++) { var k = ln(0.3 + j * 0.15, 0.7 + j * 0.15), a0 = -PI / 2 + j * PI2 / 3, a1 = a0 + PI2 / 3; if (k > 0) { c.moveTo(cos(a0) * 64, sin(a0) * 64); c.lineTo(cos(a0) * 64 + (cos(a1) - cos(a0)) * 64 * k, sin(a0) * 64 + (sin(a1) - sin(a0)) * 64 * k); } } }, b > 0 ? 1.5 : 1.05, '#8fc0ff', b > 0 ? 1 : 0.85);
  if (q > 0.5) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#dbe9ff'; g.lineWidth = 1; g.globalAlpha = a * 0.8; g.beginPath(); for (i = 0; i < 48; i++) { an = i / 48 * PI2; if (i / 48 > (q - 0.5) * 2) break; var l = i % 4 ? 3 : 6; g.moveTo(cos(an) * 64, sin(an) * 64); g.lineTo(cos(an) * (64 + l), sin(an) * (64 + l)); } g.moveTo(12, 0); g.arc(0, 0, 12, 0, -PI / 3, true); g.moveTo(-40, -6); g.lineTo(-40, 6); g.moveTo(40, -6); g.lineTo(40, 6); g.stroke(); }
  if (b > 0 && !V.calmN) { an = b * 1.1; g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.globalAlpha = a * 0.8; g.beginPath(); g.arc(0, 0, 64, an, an + 0.7); g.stroke(); g.beginPath(); g.arc(0, 0, 34, -an * 1.6, -an * 1.6 + 0.9); g.stroke(); }
  g.restore();
  if (sl > 0) { g.save(); q = out(u01(sl / 0.16)); var fade = 1 - done; G.glow(g, 0, 2, 50, '#02050f', 0); g.globalAlpha = fade; rdCracks(g, q, u01(sl / 1.6)); g.restore(); }
  g.restore();
} });
function rdCracks(g, k, cool) {      // 큰 주먹 자리: 눌려 꺼진 둥근 자국과 모눈을 따라 네모로 꺾이는 금
  var i, j, F = K.F4, P, x, y, d, pass; K.G.soft(g, 0, 2, 40, '#020611', 0.9, 0.5); g.lineCap = 'butt'; g.lineJoin = 'miter'; for (pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? (cool < 1 ? '#bcd8ff' : '#5a8ae0') : '#020611'; g.lineWidth = pass ? 1.1 : 3.6; g.beginPath(); for (i = 0; i < 9; i++) { x = cos(i * 0.7 + 0.2) * 22; y = sin(i * 0.7 + 0.2) * 11; g.moveTo(x, y); for (j = 0; j < 4 * k; j++) { d = 7 + 9 * hs(i * 5 + j, 3); if ((j + i) % 2) x += (x > 0 ? 1 : -1) * d; else y += (y > 0 ? 1 : -1) * d * 0.5; g.lineTo(x, y); } } g.stroke(); } }
kind('rd_arms', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 늘어나는 두 팔: 하나는 위로 크게 돌아 먼 쪽으로, 하나는 아래로 돌아 가까운 쪽으로
  var G = K.G, el = f * p.dur, sx = p.sx, sy = p.sy, tx = p.qx, ty = p.qy, b = el - p.bind, pull = el - p.grab, back = u01((el - p.ret) / 0.3), s = p.s, t = V.calmN ? 0 : time, k, i, e, hit = b > 0 ? 1 : pull > 0 ? Math.pow(u01(pull / (p.bind - p.grab)), 3) : 0, gap = 66 - 60 * hit, j; if (back >= 1) return;
  for (k = 0; k < 2; k++) { var dir = k ? -s : s, hx = tx + dir * gap, hy = ty - 3, far = k === 0, P = [], n = 16, M, bow = far ? -58 : 30, ext = out(u01((el - k * 0.06) / 0.34)) * (1 - back * back); if (far) M = [[sx, sy], [sx + (tx - sx) * 0.3, sy + bow * 1.1], [tx + dir * gap * 0.55, ty + bow * 1.25], [tx + dir * (gap + 40), ty - 14], [hx + dir * 15, hy]]; else M = [[sx, sy], [sx + s * 2, sy + bow], [tx + dir * (gap + 34), ty + bow * 0.9], [tx + dir * (gap + 30), ty + 4], [hx + dir * 15, hy]];
    for (i = 0; i <= n; i++) { var u = i / n * ext, m = M.length - 1, q = [0, 0], c; for (j = 0; j <= m; j++) { c = [1, 4, 6, 4, 1][j] * Math.pow(1 - u, m - j) * Math.pow(u, j); q[0] += M[j][0] * c; q[1] += M[j][1] * c; } var wv = V.calmN ? 0 : sin(i * 1.1 - t * 26 + k * 2) * (b > 0 ? 3.4 * Math.exp(-b * 7) : 1.3 * (1 - hit)) * sin(PI * i / n); P.push([q[0], q[1] + wv]); }
    e = P[n]; var pr = P[n - 1], rot = ext > 0.97 ? (dir > 0 ? PI : 0) : Math.atan2(e[1] - pr[1], e[0] - pr[0]), sq = b > 0 && b < 0.25 ? 1 + 0.25 * sin(PI * b / 0.25) : 1; rdTube(g, P, 6.2 - 1.6 * ext * (1 - hit)); rdPut(g, e[0], e[1], rot, 0.48 * sq, Math.abs(rot) > PI / 2); }
  if (pull > 0 && b < 0) { q = u01(pull / (p.bind - p.grab)); for (i = 0; i < 3; i++) { var r = (58 - 34 * q) * (1 - i * 0.13); G.ring(g, tx, ty + 6 - i * 4, r, '#5a98ff', 0.8 * sin(PI * Math.min(1, q * 1.15)), { w: 2.2, sq: 0.45 }); } if (!V.calmN) G.lines(g, tx, ty, 26 * (1.5 - q), 74 * (1.25 - q * 0.5), 16, 3, '#a8ccff', q * 0.8, 0.5); }
  if (b > 0) { q = u01(b / 0.4); if (q < 1) { G.flare(g, tx, ty - 5, 44 * (1 - q * 0.4), '#8fc0ff', 1 - q, 0.1); G.ring(g, tx, ty + 2, 12 + 58 * out(q), '#5a98ff', 1 - q, { w: 6 * (1 - q) + 0.7, sq: 0.5 }); G.ring(g, tx, ty - 5, 6 + 40 * out(q), '#ffffff', (1 - q) * 0.9, { w: 2, sq: 1.3 }); if (!V.calmN) { G.lines(g, tx, ty - 5, 14 + 22 * q, 40 + 44 * q, 14, 8, '#dbe9ff', (1 - q) * 0.9, 0.8); G.sparks(g, tx, ty - 6, q, 5, '#a8ccff', { n: 16, r: 58, up: 0.7, len: 9 }); } } }
} });
kind('rd_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어지는 집채만 한 주먹 (팔은 화면 위로 이어진다)
  var G = K.G, F = K.F4, el = f * p.dur, d = p.fall, b = el - d, S = F.scr(V), q = u01(el / d), e = q * q * q, top = S.y0 - 70, fy, up = u01((b - 0.26) / 0.4), sq = b > 0 && b < 0.22 ? 1 - 0.2 * sin(PI * b / 0.22) : 1, i; y += 2; fy = b < 0 ? top + (y - 22 - top) * e : y - 22 - (y - top + 60) * up * up * up;
  if (b < 0) { G.soft(g, x, y + 2, 16 + 34 * e, '#01040c', 0.25 + 0.55 * e, 0.5); if (!V.calmN) for (i = 0; i < 6; i++) { var lx = x + (i - 2.5) * 13; G.streak(g, lx, fy - 130, lx, fy - 30, 1.6, '#8fb8ff', e * 0.7); } }
  if (up < 1) { rdTube(g, [[x, fy - 16], [x + 3, (fy + top) / 2], [x - 2, top - 40], [x, top - 90]], 19); g.save(); g.translate(x, fy); g.scale(1 / Math.sqrt(sq), sq); rdPut(g, 0, 0, PI / 2, 1.25, false, 1); g.restore(); }
  if (b < 0) return; q = u01(b / 0.55); if (q < 1) { G.ring(g, x, y + 4, 20 + 84 * out(q), '#5a98ff', 1 - q, { w: 9 * (1 - q) + 0.8, sq: 0.5 }); G.ring(g, x, y + 4, 12 + 60 * out(u01(q * 1.2)), '#ffffff', (1 - q) * 0.8, { w: 3, sq: 0.5 }); if (b < 0.14) G.glow(g, x, y, 70, '#cfe2ff', 1 - b / 0.14, 0.7); if (!V.calmN) { G.lines(g, x, y, 30 + 30 * q, 64 + 60 * q, 16, 6, '#dbe9ff', (1 - q) * 0.9, 0.55); G.debris(g, x, y + 4, q, 5, '#3a70d8', { n: w4low(V) ? 6 : 15, r: 72, h: 42, s: 4, dark: '#071538' }); } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('reed', big)], B = S.beats, D = S.fall.delay, FL = 0.3;
  K.reg('reed', big, { motion: big ? '늘린 팔로 묶고 하늘에서 내려치기' : '늘린 두 주먹으로 양옆에서 조이기',
    cast: function (c) { start(c, '#3a7aff', 'back'); c.sfx('hf_rubber').sfx('hf_whip'); var x = c.cx, y = c.cy, tot = D + B[B.length - 1]; if (c.dx < -0.3 || c.dx > 0.3) c.rdS = c.dx < 0 ? -1 : 1; else c.rdS = 1;
      c.rdAll = [c.fx('rd_plan', { x: x, y: y, bind: D + B[1], slam: big ? tot : 0, dur: tot + 4 }), c.fx('rd_arms', { x: x, y: y, x0: c.ux, sx: c.ux * 16 + 8 + c.rdS * 4, sy: c.uy * 16 - 2, qx: x * 16 + 8, qy: y * 16 + 4, s: c.rdS, grab: D + B[0] - 0.02, bind: D + B[1], ret: D + B[1] + 0.34, dur: D + B[1] + 0.7 })];
      if (big) c.at(tot - FL, function (c2) { c2.rdAll.push(c2.fx('rd_fist', { x: x, y: y, fall: FL, dur: FL + 0.7 })); c2.sfx('fallWhistle'); }); K.G.buzz(c, 12); },
    cancel: function (c) { (c.rdAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { if (!i) { K.G.buzz(c, 20); c.sfx('hf_whip').shake(0.08); return; } var sl = i === 2;
      c.sfx(sl ? 'slam' : 'hf_heavy').boom('quakeHit').shake(sl ? 0.45 : 0.32).stop(0.08).flash('#cfe2ff', sl ? 0.08 : 0.05).light(c.cx, c.cy, 44, '#7fb0ff', 0.8, 0.5); K.G.buzz(c, L ? [80, 40, 150] : 40); if (i === 1) c.at(0.36, function (c2) { c2.sfx('hf_rubber'); }); } });
});
})();


;document.getElementById('firstLight').parts++;
