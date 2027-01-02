// 필살기 대개편 (sk2) 6번 몫의 둘째 묶음. 만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-6.json
//   오로치마루 변신 · 그리고 엑스맨 열둘: 울버린 변신 · 데드풀 연사 · 갬빗 표식 · 사이클롭스 휩쓸기 · 비스트 난무 · 나이트크롤러 돌파
//   · 프로페서 X 북돋움 · 매그니토 끌어모으기 · 미스틱 속임수 · 퀵실버 시간 · 스톰 연쇄 · 콜로서스 낙하 (엑스맨 열둘의 갈래는 모두 다르다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
// 새 이름을 위인 표(도감 · 모집 · 기술 구경이 읽는 w.sk.name)에도 적는다
function hero(id, spec) { K.hero(id, spec); var w = DS.WI && DS.WI[id]; if (w && w.sk) { w.sk.name = spec.base.name; if (w.sk.aw) w.sk.aw.name = spec.aw.name; } return spec; }
function D(m, b, o) { var e = { t: 'dmg', m: m }; if (b) e.b = b; if (o) for (var k in o) e[k] = o[k]; return e; }
function nD(n, m, b0, o) { var a = []; for (var i = 0; i < n; i++) a.push(D(m, b0 + i, o)); return a; }

// ═════════ 영웅만의 상태 ═════════
// 프로페서 X: 생각의 줄로 이어진 아군. 맞으면 그 피해의 몫(st.e.p)을 가장 성한 다른 아군이 나눠 받는다 (그 아군은 쓰러지지 않을 만큼만)
K.state('px_link', { k: 'px_link',
  pre: function (sim, v, dmg, src, o, st) {
    if (o.refl || o.soft) return dmg;
    var p = st.e.p || 0.1, best = null, br = -1;
    sim.units.forEach(function (a) { if (a === v || a.dead || a.side !== v.side || a.role === 'summon' || a.role === 'shade' || !K.has(a, 'px_link')) return; var r = a.hp / (a.mhp || 1); if (r > br) { br = r; best = a; } });
    if (!best) return dmg;
    var part = Math.min(Math.round(dmg * p), best.hp - 1); if (part < 1) return dmg;
    K.deal(sim, null, best, part, 'reflect');
    return dmg - part;
  } });
// 미스틱 각성: 의심에 빠진 적은 곁의 다른 적을 제 공격만큼 한 번 친다 (적을 내 편으로 돌리지 않는다. 한 번 치면 풀린다)
K.state('my_doubt', { every: 0.5, k: 'my_doubt',
  tick: function (sim, v, st) {
    if (st.n) return; st.n = 1;
    var o = K.near(sim, v, 1, v, false).filter(function (a) { return a !== v && a.role !== 'summon'; })[0];
    if (o) { sim.emit({ t: 'atk', id: v.id, tid: o.id }); K.deal(sim, v, o, Math.max(1, (v.atk || 0) - (o.def || 0) * 0.5), v.dtype || 'phys'); }
    K.off(sim, v, 'my_doubt', 'off');
  } });

// ═════════ 기술 ═════════
// 오로치마루: 허물을 벗고 흰 뱀이 되어 미끄러져 지나간다. 뱀인 동안 평타가 물기 (맞은 적 느리게)
hero('orochimaru', { arch: 'form', c: ['#e8e0f4', '#3a2a5a', '#b07aff'],
  base: { name: '흰 뱀의 몸', tg: 'dir', len: 5, dash: true, fx: 'dark', ic: 'drain', beats: [0.3],
    eff: [D(2.3, 0, { type: 'magic', drain: 0.3 }), { t: 'status', s: 'slow', dur: 6 }, { t: 'wForm', dur: 6, r: 0, k: 'or_form', hit: [D(0.3, 0, { type: 'magic' }), { t: 'status', s: 'slow', dur: 2 }] }],
    desc: '입을 벌리자 몸이 허물을 벗듯 갈라지고, 흰 뱀이 되어 직선 5칸을 미끄러져 지나간다. 마법 230%, 준 피해의 30% 회복, 6초 느리게. 6초 동안 흰 뱀으로 있어 평타가 물기가 된다 (30% 더, 느리게).' },
  aw: { name: '여덟 머리 큰 뱀', tg: 'dir', len: 5, dash: true, fx: 'dark', ic: 'drain', beats: [0.66],
    eff: [D(2.9, 0, { type: 'magic', drain: 0.4 }), { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }, { t: 'wForm', dur: 8, r: 2, k: 'or_form8', hit: [D(0.22, 0, { type: 'magic' }), { t: 'status', s: 'slow', dur: 2 }] }],
    desc: '허물이 벗겨지며 머리 여덟의 큰 뱀이 솟아 직선 5칸을 쓸고 간다. 마법 290%, 준 피해의 40% 회복, 8초 느리게, 게이지 −30. 8초 동안 평타마다 머리들이 둘레 2칸 적을 함께 문다 (22%, 느리게).' } });

// 울버린: 둘레를 할퀴고 사나운 몸이 된다. 그동안 평타가 세 번 할퀴기, 준 피해만큼 상처가 아문다
hero('wolvie', { arch: 'form', c: ['#ffd23a', '#3a3a44', '#e8ecf4'],
  base: { name: '발톱 꺼내기', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.25, 0.42, 0.59, 0.8],
    eff: [D(0.6, 0, { drain: 0.3 }), D(0.6, 1, { drain: 0.3 }), D(0.6, 2, { drain: 0.3 }), D(1.1, 3, { drain: 0.3 }), { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 },
      { t: 'wForm', dur: 6, r: 0, k: 'wv_form', hit: [D(0.15, 0, { drain: 0.3 }), D(0.15, 0, { drain: 0.3 })], b: 3 }],
    desc: '주먹에서 쇠 발톱 셋이 솟는다. 둘레 적을 세 번 할퀴고 엇갈려 찢어 모두 290%, 준 피해의 30% 회복, 표식(+20%, 8초). 6초 동안 사나운 몸이 되어 평타가 세 번 할퀴기가 된다 (두 번 더 15%씩).' },
  aw: { name: '광전사', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.95],
    eff: nD(6, 0.38, 0, { drain: 0.4 }).concat([D(1.9, 6, { drain: 0.4 }), { t: 'status', s: 'mark', dur: 10, p: 25, b: 6 }, { t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self', b: 6 },
      { t: 'wForm', dur: 10, r: 0, k: 'wv_form', hit: [D(0.18, 0, { drain: 0.4 }), D(0.18, 0, { drain: 0.4 })], b: 6 }]),
    desc: '고함과 함께 등이 굽는다. 둘레 적을 여섯 번 할퀴고 크게 찢어 모두 420%, 준 피해의 40% 회복, 표식(+25%, 10초). 10초 동안 사나운 몸: 공격 +20%, 평타가 세 번 할퀴기 (두 번 더 18%씩).' } });

// 데드풀: 쌍권총을 사방에 쏘다가 탄창이 떨어지면 칼로 긋는다. 각성은 마지막에 수류탄을 뒤로 던진다
hero('dpool', { arch: 'barrage', c: ['#c8102a', '#1a0a0a', '#ffd27a'],
  base: { name: '최대한 노력', tg: 'multi', area: 'single', n: 4, fx: 'slash', ic: 'gust', beats: [0.2, 0.35, 0.5, 0.65, 1.0],
    eff: nD(4, 0.46, 0).concat([D(0.86, 4), { t: 'status', s: 'mark', dur: 8, p: 20, b: 4 }, { t: 'blink', b: 4 }]),
    desc: '두 손에 총을 들고 몸을 돌리며 적 넷에게 네 번 마구 쏜다. 탄창이 떨어지면 등의 두 칼을 뽑아 엇갈려 긋는다. 모두 270%, 표식(+20%, 8초). 그 사이 화면 쪽을 한 번 본다.' },
  aw: { name: '속편을 위하여', tg: 'multi', area: 'single', n: 4, fx: 'slash', ic: 'gust', beats: [0.2, 0.32, 0.44, 0.56, 0.68, 1.05, 1.5],
    eff: nD(5, 0.4, 0, { drain: 0.3 }).concat([D(1.19, 5, { drain: 0.3 }), { t: 'status', s: 'mark', dur: 10, p: 25, b: 5 }, { t: 'blink', b: 5 }, D(0.77, 6, { to: 'foe', r: 1, at: 'tgt' })]),
    desc: '총알을 다섯 번 비 오듯 쏟고, 칼을 돌리며 넷을 긋는다. 모두 320%, 준 피해의 30% 회복, 표식(+25%, 10초). 끝에 수류탄을 핀만 뽑아 뒤로 던진다. 둘레 1칸 75%. 펑 소리에 엄지를 세운다.' } });

// 갬빗: 분홍빛 카드를 꽂아 두면 2초 뒤에 펑. 각성은 마지막 한 장이 바닥에 닿는 순간 모두 함께 터진다
hero('gambit', { arch: 'mark', c: ['#ff5ab8', '#2a0a2a', '#ffe0f4'],
  base: { name: '터지는 카드', tg: 'multi', area: 'single', n: 3, fx: 'fire', ic: 'mark', beats: [0.35, 0.6],
    eff: [D(0.4), D(0.4, 1), { t: 'wDoom', m: 1.25, dur: 2, b: 1 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '카드를 부채로 펴자 분홍빛이 스민다. 적 셋에게 카드가 두 장씩 꽂혀 모두 80%. 2초 뒤 손가락을 튕기면 꽂힌 카드가 펑 터져 125%. 화상 6초, 표식(+20%, 8초).' },
  aw: { name: '판을 뒤집는 한 장', tg: 'multi', area: 'single', n: 3, fx: 'fire', ic: 'mark', beats: [0.35, 0.6, 0.85, 1.9],
    eff: [D(0.42), D(0.42, 1), D(0.42, 2), { t: 'wDoom', m: 1.95, dur: 1.05, b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 3 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 3 }, { t: 'knock', n: 1, b: 3 }],
    desc: '카드 회오리가 적 셋을 감아 세 장씩 꽂는다 (모두 125%). 마지막 한 장이 천천히 떨어져 바닥에 닿는 순간, 꽂힌 카드가 모두 함께 터진다. 195%, 화상 8초, 표식(+25%, 10초), 한 칸 밀기.' } });

// 사이클롭스: 붉은 눈빛을 앞의 부채꼴로 쓸어 훑는다. 각성은 세 번 쓸고 마지막엔 한 줄로 모은다
hero('cyclops', { arch: 'sweep', c: ['#ff2a2a', '#3a0808', '#ffd0c0'],
  base: { name: '안경 올리기', tg: 'dir', len: 4, fan: 1, fx: 'fire', ic: 'bolt', beats: [0.6, 1.2],
    eff: [D(1.37), D(1.56, 1), { t: 'knock', n: 2, b: 1 }],
    desc: '손가락으로 안경 옆을 누른다. 붉은 눈빛이 앞으로 뻗어 왼쪽에서 오른쪽으로, 다시 왼쪽으로 앞의 부채꼴 4칸을 쓸고 간다. 모두 295%, 두 칸 밀어낸다.' },
  aw: { name: '맨눈', tg: 'dir', len: 5, fan: 1, fx: 'fire', ic: 'bolt', beats: [0.6, 1.1, 1.6, 2.2],
    eff: [D(0.62), D(0.62, 1), D(0.62, 2), D(1.0, 3), { t: 'knock', n: 2, b: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 3 }],
    desc: '안경을 벗는다. 굵은 붉은 빛이 앞의 부채꼴 5칸을 세 번 쓸고, 마지막엔 한가운데로 모여 길게 뻗는다. 모두 285%, 두 칸 밀어내고 방어 −25% (10초).' } });

// 비스트: 공중제비로 덮쳐 한 적을 깔고 앉아 네 손발로 몰아친다. 마지막 내리치기는 곁의 적까지
hero('beast', { arch: 'flurry', c: ['#3a5ad8', '#0a1438', '#d8e4ff'],
  base: { name: '재주넘기 강의', tg: 'enemy', rng: [1, 4], fx: 'fist', ic: 'gust', beats: [0.35, 0.47, 0.59, 0.71, 1.0],
    eff: [D(0.63, 0, { type: 'magic', stat: 'mix' }), { t: 'blink' }, { t: 'wHold', dur: 1.0 }].concat(nD(3, 0.63, 1, { type: 'magic', stat: 'mix' }), [D(1.15, 4, { type: 'magic', stat: 'mix', to: 'foe', r: 1, at: 'tgt' }), { t: 'buff', s: 'def', p: -20, dur: 8, b: 4 }]),
    desc: '공중제비로 뛰어올라 4칸 안의 적 하나를 덮친다. 깔고 앉아 1초 동안 누르고 손발로 네 번 할퀴어 기공 모두 250%. 뒤로 재주넘기하며 둘레 1칸을 걷어차 115%, 방어 −20% (8초).' },
  aw: { name: '오, 별과 화환이여', tg: 'enemy', rng: [1, 4], fx: 'fist', ic: 'gust', beats: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.2],
    eff: [D(0.51, 0, { type: 'magic', stat: 'mix' }), { t: 'blink' }, { t: 'wHold', dur: 1.4 }].concat(nD(5, 0.51, 1, { type: 'magic', stat: 'mix' }), [D(1.45, 6, { type: 'magic', stat: 'mix', to: 'foe', r: 1, at: 'tgt' }), { t: 'buff', s: 'def', p: -25, dur: 10, b: 6 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 6 }]),
    desc: '크게 뛰어 덮치고 누른 적 위에서 손발이 보이지 않게 여섯 번 몰아친다 (1.4초 누름, 기공 모두 305%). 두 손을 모아 내리쳐 둘레 1칸 145%, 방어 −25% (10초). 둘레 3칸 아군 게이지 +20.' } });

// 나이트크롤러: 펑 하고 사라져 적 사이에 나타나며 걷어찬다. 나타난 자리마다 보랏빛 연기가 남아 적을 느리게 한다
hero('kurt', { arch: 'dash', c: ['#7a3ad8', '#140a2a', '#e8d8ff'],
  base: { name: '펑 하고 사라지기', tg: 'multi', area: 'single', n: 5, fx: 'dark', ic: 'gust', beats: [0.2, 0.4],
    zone: { dur: 5, every: 1, first: 0.3, k: 'smoke', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(0.8, 0, { type: 'magic', stat: 'mix' }), { t: 'blink' }, D(0.95, 1, { type: 'magic', stat: 'mix' }), { t: 'status', s: 'slow', dur: 5, b: 1 }, { t: 'blink', b: 1 }],
    desc: '꼬리로 균형을 잡고 웅크린다. 펑 하고 보랏빛 연기만 남기고 사라져 적 다섯 사이에 두 번 나타나며 걷어찬다. 기공 모두 175%, 5초 느리게. 연기는 5초 남아 그 위의 적을 느리게 한다.' },
  aw: { name: '펑, 펑, 펑', tg: 'multi', area: 'single', n: 5, fx: 'dark', ic: 'gust', beats: [0.25, 0.5, 0.85],
    zone: { dur: 6, every: 1, first: 0.3, k: 'smoke', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 1.5 }] },
    eff: [D(0.66, 0, { type: 'magic', stat: 'mix' }), { t: 'blink' }, D(0.66, 1, { type: 'magic', stat: 'mix' }), { t: 'blink', b: 1 }, D(1.1, 2, { type: 'magic', stat: 'mix' }), { t: 'status', s: 'slow', dur: 7, b: 2 }, { t: 'gauge', v: -25, b: 2 }, { t: 'blink', b: 2 }, { t: 'knock', n: 2, b: 2 }],
    desc: '세 번 사라지고 나타나며 연기 구름이 겹친다. 기공 모두 240%, 7초 느리게, 게이지 −25. 마지막엔 적을 붙잡고 함께 사라졌다가 두 칸 떨어진 곳에 떨어뜨린다. 연기는 6초 남는다.' } });

// 프로페서 X: 아군 머리 위마다 작은 푸른 빛이 켜지고 선으로 이어진다. 이어진 동안 맞은 피해를 서로 나눠 받는다
hero('profx', { arch: 'hymn', c: ['#5ab8ff', '#0a2a4a', '#e0f4ff'],
  base: { name: '머릿속 방송', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.4, 0.8, 1.2],
    eff: [{ t: 'heal', m: 0.4 }, { t: 'gauge', v: 30 }, { t: 'buff', s: 'atk', p: 15, dur: 10 }, { t: 'heal', m: 0.4, b: 1 }, { t: 'heal', m: 0.4, b: 2 }, { t: 'wState', s: 'px_link', dur: 10, p: 0.1, half: 0, b: 2 }],
    desc: '두 손가락을 관자놀이에 댄다. 아군 머리 위마다 푸른 빛이 켜지며 선으로 이어진다. 세 번에 나눠 마공의 120%만큼 회복, 게이지 +30, 공격 +15% (10초). 10초 동안 맞은 피해의 10%를 다른 아군이 나눠 받는다.' },
  aw: { name: '학생들에게', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.4, 0.7, 1.0, 1.3, 1.6],
    eff: [{ t: 'heal', m: 0.28 }, { t: 'cleanse' }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'atk', p: 20, dur: 12 }, { t: 'heal', m: 0.28, b: 1 }, { t: 'heal', m: 0.28, b: 2 }, { t: 'heal', m: 0.28, b: 3 }, { t: 'heal', m: 0.28, b: 4 }, { t: 'wState', s: 'px_link', dur: 12, p: 0.15, half: 0, b: 4 }],
    desc: '의자가 떠오르고 아군의 빛이 하나로 모여 큰 푸른 별이 되었다가 흩어진다. 다섯 번에 나눠 마공의 140%만큼 회복, 상태 이상을 풀고 게이지 +40, 공격 +20% (12초). 12초 동안 피해의 15%를 나눠 받는다.' } });

// 매그니토: 둘레 적의 쇠붙이를 잡아 가운데로 끌어 모으고, 모인 쇠를 덩어리로 떨어뜨린 뒤 흩는다
hero('magneto', { arch: 'gather', c: ['#c8303a', '#2a0a3a', '#d8dce8'],
  base: { name: '쇠붙이 걷어 가기', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.45, 0.9, 1.6],
    eff: [D(0.45, 0, { type: 'magic' }), { t: 'wPullTo', r: 3, n: 1 }, D(0.45, 1, { type: 'magic' }), { t: 'wPullTo', r: 3, n: 1, b: 1 }, D(1.1, 2, { type: 'magic' }), { t: 'buff', s: 'def', p: -25, dur: 8, b: 2 }, { t: 'knock', n: 2, b: 2 }],
    desc: '두 팔을 들자 둘레 3칸 적의 칼과 갑옷이 떠올라 주인을 가운데로 두 번 끌어온다. 모인 쇠가 둥근 덩어리가 되어 떨어진다. 마법 모두 200%, 방어 −25% (8초). 끝에 두 칸 밀어 흩는다.' },
  aw: { name: '쇠는 내 말을 듣는다', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.4, 0.75, 1.1, 1.45, 2.2],
    eff: [D(0.4, 0, { type: 'magic' }), { t: 'wPullTo', r: 3, n: 2 }, D(0.4, 1, { type: 'magic' }), D(0.4, 2, { type: 'magic' }), D(0.4, 3, { type: 'magic' }), { t: 'wPullTo', r: 3, n: 1, b: 2 }, D(1.1, 4, { type: 'magic' }), { t: 'buff', s: 'def', p: -30, dur: 10, b: 4 }, { t: 'gauge', v: -30, b: 4 }, { t: 'knock', n: 2, b: 4 }],
    desc: '땅의 쇠까지 뽑혀 하늘에 큰 쇠 고리가 돈다. 적을 한가운데로 끌어당기고 고리가 네 번 오므라들며 조인 뒤 터진다. 마법 모두 270%, 방어 −30% (10초), 게이지 −30, 두 칸 밀어 흩는다.' } });

// 미스틱: 적 하나의 모습이 되어 걸어 들어가 뒤에서 친다. 각성은 둘레 적이 서로를 의심해 한 번씩 서로 친다
hero('mystique', { arch: 'trick', c: ['#2a5ad8', '#0a0a2a', '#ffd23a'],
  base: { name: '너인 척하기', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.5, 1.0],
    eff: [D(1.45, 0, { type: 'magic' }), { t: 'wBehind' }, { t: 'wDodge', n: 1, dur: 2, to: 'self' }, D(1.75, 1, { type: 'magic' }), { t: 'buff', s: 'atk', p: -30, dur: 10, b: 1 }, { t: 'blink', b: 1 }],
    desc: '몸에 파란 비늘이 일며 3칸 안 적 하나의 모습이 된다. 태연히 걸어가 뒤에서 두 번 쳐 마법 모두 320%, 공격 −30% (10초). 2초 동안 첫 공격 하나를 피하고, 원래 모습으로 돌아오며 자리를 옮긴다.' },
  aw: { name: '누가 진짜게', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.3, 0.55, 0.8, 1.1],
    eff: [D(0.85, 0, { type: 'magic' }), { t: 'wBehind' }, D(0.85, 1, { type: 'magic' }), D(0.85, 2, { type: 'magic' }), D(1.2, 3, { type: 'magic' }), { t: 'buff', s: 'atk', p: -35, dur: 12, b: 3 }, { t: 'gauge', v: -40, b: 3 },
      { t: 'wState', s: 'my_doubt', dur: 2, to: 'foe', r: 2, at: 'tgt', b: 3 }, { t: 'blink', b: 3 }],
    desc: '적 하나로 변한 채 네 번 쳐 마법 모두 375%, 공격 −35% (12초), 게이지 −40. 그 둘레 2칸 적들이 서로를 의심해, 저마다 곁의 다른 적을 제 힘으로 한 번 친다.' } });

// 퀵실버: 둘레가 푸르게 멈춘 동안 혼자 적 넷을 쳐 두고, 시간이 흐르면 한꺼번에 튕긴다 (멈춤은 적만. 아군은 그대로)
hero('quicksilver', { arch: 'time', c: ['#c8d8ff', '#2a3a5a', '#ffffff'],
  base: { name: '멈춘 부엌', tg: 'multi', area: 'single', n: 4, fx: 'slash', ic: 'gust', beats: [0.3, 1.25],
    eff: [D(0.38), { t: 'wHold', dur: 1.0 }, D(1.9, 1), { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }, { t: 'blink', b: 1 }],
    desc: '둘레가 푸르게 멈추고 물방울이 공중에 뜬다. 적 넷이 1초 멈춘 사이 혼자 돌며 한 대씩 쳐 두고, 시간이 흐르면 넷이 한꺼번에 튕긴다. 모두 230%, 표식(+20%, 8초). 큰 적은 절반만 멈춘다.' },
  aw: { name: '노래 한 곡 안에', tg: 'multi', area: 'single', n: 4, fx: 'slash', ic: 'gust', beats: [0.3, 0.9, 1.75],
    eff: [D(0.38, 0, { drain: 0.3 }), { t: 'wHold', dur: 1.5 }, { t: 'wPullTo', r: 4, n: 2, b: 1 }, D(0.45, 1, { drain: 0.3 }), D(2.25, 2, { drain: 0.3 }), { t: 'status', s: 'mark', dur: 10, p: 25, b: 2 }, { t: 'blink', b: 2 }],
    desc: '한 곡이 끝날 때까지 적 넷이 멈춘다 (1.5초). 적들을 한쪽으로 끌어다 모아 두고 차례로 치며 간식을 집어 먹는다. 노래가 끝나면 모두 날아간다. 모두 310%, 준 피해의 30% 회복, 표식(+25%, 10초).' } });

// 스톰: 구름이 모여 비를 뿌린 뒤 번개가 내리꽂혀 적 사이를 튄다. 각성은 마지막 번개가 처음 적에게 돌아온다
hero('storm', { arch: 'chain', c: ['#f4f8ff', '#2a3448', '#8ad8ff'],
  base: { name: '번개 소나기', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', beats: [0.5, 1.15],
    eff: [D(1.75, 1, { type: 'magic', stat: 'atk' }), { t: 'status', s: 'wet', dur: 6, to: 'foe', r: 2, at: 'tgt' }, { t: 'chain', n: 4, r: 3, m: 1, type: 'magic', stat: 'atk', b: 1 }, { t: 'gauge', v: 30, to: 'self', b: 1 }, { t: 'wWetZap', m: 0.3, b: 1 }],
    desc: '망토를 펼치고 떠오르자 구름이 모여 6칸 안 적 둘레에 소나기를 뿌린다 (6초 젖게). 번개가 내리꽂혀 175%, 넷까지 튀며 100%씩. 내 게이지 +30. 젖은 자리의 아군도 조금 찌릿하다.' },
  aw: { name: '폭풍의 눈', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', beats: [0.6, 1.5, 2.2],
    eff: [D(2.0, 1, { type: 'magic', stat: 'atk' }), { t: 'status', s: 'wet', dur: 10, to: 'foe', r: 4, at: 'tgt' }, { t: 'chain', n: 6, r: 3, m: 1.15, type: 'magic', stat: 'atk', b: 1 }, D(0.4, 2, { type: 'magic', stat: 'atk' }), { t: 'gauge', v: 40, to: 'self', b: 1 }, { t: 'wWetZap', m: 0.3, b: 1 }],
    desc: '눈이 하얗게 빛나고 둘레 4칸에 비가 쏟아져 모두 젖는다. 큰 번개가 내리꽂혀 200%, 여섯까지 튀며 115%씩. 마지막 번개가 처음 적에게 돌아와 40% 더. 내 게이지 +40.' } });

// 콜로서스: 강철 몸으로 아군을 공처럼 던지고, 예고된 자리에 아군과 함께 차례로 떨어진다
hero('colossus', { arch: 'fall', c: ['#c8ccd4', '#3a3e48', '#ffffff'],
  base: { name: '패스트볼 스페셜', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'water', ic: 'wave', fall: { delay: 0.6 }, beats: [0.02, 0.17, 0.32, 0.52],
    eff: [D(0.5, 0, { stat: 'atk' }), { t: 'wGather', n: 3, far: 3, p: 30, dur: 12 }, D(0.5, 1, { stat: 'atk' }), D(0.5, 2, { stat: 'atk' }), D(1.1, 3, { stat: 'atk' }), { t: 'gauge', v: -30, b: 3 }],
    desc: '몸이 은빛 강철로 바뀐다. 곁의 아군 셋을 공처럼 던져 2~6칸 땅에 예고하고, 아군이 차례로 떨어진 뒤 나도 내리꽂는다. 둘레 1칸에 모두 260%, 게이지 −30. 내린 아군은 방어 +30% (12초).' },
  aw: { name: '강철의 동무들', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'water', ic: 'wave', fall: { delay: 0.49 }, beats: [0.02, 0.14, 0.26, 0.38, 0.62],
    eff: [D(0.5, 0, { stat: 'atk' }), { t: 'wGather', n: 4, far: 4, p: 40, dur: 14 }, D(0.5, 1, { stat: 'atk' }), D(0.5, 2, { stat: 'atk' }), D(0.5, 3, { stat: 'atk' }), D(1.3, 4, { stat: 'atk' }), { t: 'gauge', v: -40, b: 4 }],
    desc: '아군 넷을 던지고 하늘에서 은빛 몸으로 함께 떨어진다. 다섯 번 내리꽂혀 둘레 1칸에 모두 330%, 게이지 −40. 땅이 강철빛으로 갈라지고, 내린 아군은 방어 +40% (14초).' } });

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
function ids(c, n) { var a = []; c.hits(function (x, y, k, u) { if (u) a.push(u.id); }, n || 8); return a; }
function px(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x * 16 + 8, w.y * 16 + 4] : null; }

// ── 오로치마루 (넷째 바퀴에서 다시 그림): 땅이 독빛 안개로 물들고 허물이 쩍 갈라지며, 통나무보다 굵은 흰 뱀이 비늘을 번뜩이며 길을 훑고 화면 끝으로 빠져나간다. 지나간 자리엔 벗은 허물과 독 웅덩이가 끓는다. 각성은 여덟 머리가 솟아올라 차례로 내리꽂으며 문다 ──
var OR = { w: '#ece6f4', hi: '#ffffff', sd: '#9a8ab8', dk: '#3a2a5a', tg: '#c8303a', eye: '#ffd23a', vio: '#b07aff' };
function orSkin() { return F6.bake('or_skin', 64, 34, 0, 17, function (q) {      // 몸통의 살갗: 겹친 비늘, 등의 밝은 띠, 배의 그늘, 보랏빛 무늬
  q.fillStyle = F6.lg(q, 0, -16, 0, 16, [0, '#5a4880', 0.12, '#c8bcd8', 0.34, '#ffffff', 0.58, '#e4dcee', 0.82, '#9484b0', 1, '#35264e']); q.fillRect(0, -16, 64, 32); var i, j, x, y; for (j = 0; j < 7; j++) for (i = -1; i < 9; i++) { x = i * 8 + (j % 2) * 4; y = -13.5 + j * 4.5; q.strokeStyle = '#6a5890'; q.globalAlpha = 0.5; q.lineWidth = 0.8; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + 6, y - 2.6, x + 8, y); q.quadraticCurveTo(x + 6, y + 2.6, x, y); q.stroke(); q.fillStyle = '#ffffff'; q.globalAlpha = 0.35; q.beginPath(); q.ellipse(x + 3.4, y - 0.8, 2, 0.8, 0, 0, PI * 2); q.fill(); } q.globalAlpha = 0.75; q.fillStyle = '#7a52b8'; [8, 40].forEach(function (a) { q.beginPath(); q.moveTo(a, -4); q.lineTo(a + 8, -9); q.lineTo(a + 16, -4); q.lineTo(a + 8, 1); q.fill(); });
}, 3); }
function orHead() { return F6.bake('or_head', 84, 64, 14, 33, function (q) {      // 뱀 머리 (오른쪽을 본다): 벌린 입, 긴 독니, 갈라진 혀, 노란 눈
  q.strokeStyle = '#24163a'; q.lineWidth = 2; q.strokeStyle = '#7a1020'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(26, 5); q.quadraticCurveTo(46, 2, 58, 7); q.lineTo(67, 3); q.moveTo(58, 7); q.lineTo(66, 11); q.stroke(); q.strokeStyle = '#f0405a'; q.lineWidth = 1.2; q.stroke(); q.strokeStyle = '#24163a'; q.lineWidth = 2;
  q.fillStyle = F6.lg(q, 0, 4, 0, 26, [0, '#a03050', 0.3, '#d8cce6', 0.6, '#a898c4', 1, '#4a3868']); q.beginPath(); q.moveTo(-6, 6); q.bezierCurveTo(4, 24, 30, 27, 48, 21); q.quadraticCurveTo(54, 18, 49, 15); q.bezierCurveTo(34, 16, 26, 10, 18, 3); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffffff'; [[44, 15.6], [37, 15.4]].forEach(function (t) { q.beginPath(); q.moveTo(t[0] - 1.8, t[1]); q.lineTo(t[0] + 1, t[1] - 7); q.lineTo(t[0] + 2, t[1]); q.fill(); });
  q.fillStyle = '#8a1c38'; q.beginPath(); q.moveTo(8, 6); q.quadraticCurveTo(28, 4, 50, 0); q.lineTo(34, 13); q.quadraticCurveTo(22, 12, 8, 6); q.fill();
  q.fillStyle = F6.lg(q, 6, -26, 18, 8, [0, '#ffffff', 0.4, '#efe8f6', 0.75, '#bcaed2', 1, '#6a5890']); q.beginPath(); q.moveTo(-10, 10); q.bezierCurveTo(-14, -12, 4, -28, 22, -25); q.bezierCurveTo(40, -22, 58, -12, 62, -3); q.quadraticCurveTo(62, 4, 54, 3); q.bezierCurveTo(38, 2, 24, 8, 12, 8); q.quadraticCurveTo(0, 14, -10, 10); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffffff'; q.strokeStyle = '#8a7ab0'; q.lineWidth = 0.7; [[50, 3, 13], [43, 3.6, 7]].forEach(function (t) { q.beginPath(); q.moveTo(t[0] - 2.4, t[1]); q.quadraticCurveTo(t[0] - 1, t[1] + t[2] * 0.7, t[0] - 3, t[1] + t[2]); q.quadraticCurveTo(t[0] + 2, t[1] + t[2] * 0.6, t[0] + 2, t[1] - 0.6); q.fill(); q.stroke(); });
  q.fillStyle = '#7a52b8'; q.beginPath(); q.moveTo(14, -18); q.quadraticCurveTo(28, -24, 44, -13); q.quadraticCurveTo(30, -15, 20, -9); q.closePath(); q.fill(); q.fillStyle = '#24163a'; q.beginPath(); q.ellipse(29, -10, 7.6, 5, 0.25, 0, PI * 2); q.fill(); q.fillStyle = F6.rg(q, 29, -10, 0, 7, [0, '#fffce0', 0.5, '#ffd23a', 1, '#c87a10']); q.beginPath(); q.ellipse(29, -10, 6, 3.8, 0.25, 0, PI * 2); q.fill(); q.fillStyle = '#1a0c20'; q.beginPath(); q.ellipse(29.6, -10, 1.3, 3.7, 0.1, 0, PI * 2); q.fill(); q.beginPath(); q.ellipse(56, -5, 1.6, 1, 0.5, 0, PI * 2); q.fill(); q.strokeStyle = '#8a7ab0'; q.globalAlpha = 0.6; for (var i = 0; i < 9; i++) { q.beginPath(); q.arc(-4 + (i % 3) * 7, -12 + Math.floor(i / 3) * 6, 3.4, -1, 1.4); q.stroke(); }
}, 3); }
// way(s) = 길 위의 자리 [x, y]. a 꼬리, b 머리 (둘 다 px). w 몸의 반 굵기
function orSnake(g, way, a, b, w, al, sc) {
  if (al <= 0 || b - a < 6) return; var K0 = orSkin(), n = Math.max(6, Math.min(44, Math.round((b - a) / 6))), P = [], i, k, A, B, an, L, h; if (!K0) return; for (i = 0; i <= n; i++) P.push(way(a + (b - a) * i / n)); g.save(); g.globalAlpha *= al; g.imageSmoothingEnabled = true; g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = '#1c1030'; for (i = 1; i <= n; i++) { h = w * Math.min(1, 0.16 + i / n * 3.2); g.lineWidth = h * 2 + 2.6; g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.stroke(); }
  for (i = 1; i <= n; i++) { A = P[i - 1]; B = P[i]; an = Math.atan2(B[1] - A[1], B[0] - A[0]); L = Math.hypot(B[0] - A[0], B[1] - A[1]); h = w * Math.min(1, 0.16 + i / n * 3.2); k = ((a + (b - a) * i / n) % 64 + 64) % 64; g.save(); g.translate(A[0], A[1]); g.rotate(an); if (cos(an) < 0) g.scale(1, -1); g.drawImage(K0.c, k / 64 * K0.c.width * 0.87, 0, K0.c.width / 9, K0.c.height, -0.6, -h, L + 2, h * 2); g.restore(); }
  A = P[n - 1]; B = P[n]; an = Math.atan2(B[1] - A[1], B[0] - A[0]); g.translate(B[0], B[1]); g.rotate(an); if (cos(an) < 0) g.scale(1, -1); F6.put(g, orHead(), 0, 0, 0, w / 15 * (sc || 1)); g.restore();
}
function snake(g, pts, w, head) {      // 뱀인 동안 몸에 감긴 가는 뱀들
  var i; g.lineCap = 'round'; g.lineJoin = 'round'; [[OR.dk, w + 2.2], [OR.sd, w], [OR.w, w * 0.64], [OR.hi, w * 0.22]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); for (i = 0; i < pts.length; i += 2) g[i ? 'lineTo' : 'moveTo'](pts[i], pts[i + 1] - (k === 3 ? w * 0.18 : 0)); g.stroke(); }); if (head) { var n = pts.length, a = Math.atan2(pts[n - 1] - pts[n - 3], pts[n - 2] - pts[n - 4]); g.save(); g.translate(pts[n - 2], pts[n - 1]); g.rotate(a); if (cos(a) < 0) g.scale(1, -1); F6.put(g, orHead(), 0, 0, 0, w / 17); g.restore(); }
}
X.kind('or_slide', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur - (p.lead || 0), c0 = cos(p.a), s0 = sin(p.a), L = p.len, i, k, e, q, Lz = 210; x = p.o[0] * 16 + 8; y = p.o[1] * 16 + 8;
  function lane(s) { var o = sin(s * 0.043 + 0.6) * 15 * u01(s / 40 + 0.5); return [x + c0 * s - s0 * o, y - 2 + s0 * s + c0 * o]; }
  q = (t + (p.lead || 0)) / 0.55; if (q < 1) { for (i = 0; i < 9; i++) { var an = i / 9 * PI * 2, d = 8 + 44 * G.out(q); g.save(); g.translate(x + cos(an) * d, y - 8 + sin(an) * d * 0.7 + 26 * q * q); g.rotate(an + q * 5); g.globalAlpha *= 1 - q * q; g.drawImage(orSkin().c, (i % 4) * 30, 0, 60, 102, -9, -7, 18, 14); g.restore(); } G.glow(g, x, y - 6, 54 * (1 - q * 0.4), OR.vio, 1 - q); if (q < 0.3) G.glow(g, x, y - 6, 34, '#ffffff', (0.3 - q) * 3); }      // 갈라져 흩어지는 허물
  if (!p.big) { e = Math.pow(u01((t + 0.1) / 1.05), 0.8) * (L + 130 + Lz); orSnake(g, lane, Math.max(-14, e - Lz), e, 14, 1, 1.05); if (e < L + 130 && !V.lite) { k = lane(e); G.glow(g, k[0], k[1], 44, OR.vio, 0.55); } q = (t - 0.14) / 0.6; if (q > 0 && q < 1) { k = lane(L); G.ring(g, k[0], k[1] + 8, 14 + 84 * G.out(q), OR.vio, (1 - q) * (1 - q), { w: 7 * (1 - q) + 1 }); G.sparks(g, k[0], k[1], q, 6, '#e8d8ff', { n: 14, r: 62, up: 0.6, len: 10 }); } return; }
  // 여덟 머리: 밑동에서 솟아 높이 굽었다가 길 위의 제자리를 내리꽂으며 문다
  for (i = 0; i < 8; i++) { var hit = 0.04 + i * 0.075, up = G.io((t + 0.42 - i * 0.02) / 0.34), z = u01((t - hit + 0.12) / 0.12), gone = G.io((t - 0.88 - i * 0.03) / 0.4), lat = ((i * 3) % 8 - 3.5) * 11, sd = L * (0.2 + 0.92 * ((i * 5) % 8) / 7), tx = x + c0 * sd - s0 * lat, ty = y - 2 + s0 * sd + c0 * lat * 0.8, bx = x + c0 * 6 - s0 * lat * 0.5, by = y + 6 + c0 * lat * 0.3, hh = 88 + 20 * hs(i, 3), px = x + c0 * (20 + i * 9) - s0 * lat * 2.1 + sin(t * 5 + i) * 5, py = y - hh + 20 * sin(t * 4 + i * 2) * 0.3; if (up <= 0 || gone >= 1) continue; z = z * z;
    var hx = bx + (px - bx) * up, hy = by + (py - by) * up; hx += (tx - hx) * z; hy += (ty - hy) * z; var mx = bx + (px - bx) * 0.4 * up, my = by - hh * 1.25 * up; (function (bx, by, mx, my, hx, hy) { var D = Math.hypot(hx - bx, hy - by) + hh * up * (0.7 - 0.2 * z) + 8; orSnake(g, function (s) { var u = s / D, v = 1 - u; return [v * v * bx + 2 * v * u * mx + u * u * hx, v * v * by + 2 * v * u * my + u * u * hy]; }, 0, D * (1 - gone * 0.9), 9.5, 1 - gone, 1.02); })(bx, by, mx, my, hx, hy);
    q = (t - hit) / 0.45; if (q > 0 && q < 1) { G.glow(g, tx, ty, 32, OR.vio, (1 - q) * 0.9); G.ring(g, tx, ty + 5, 8 + 36 * G.out(q), '#e8d8ff', (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 }); G.sparks(g, tx, ty, q, i, '#ffffff', { n: 7, r: 32, up: 0.7, len: 8 }); } }
  q = (t - 0.62) / 0.7; if (q > 0 && q < 1) { k = lane(L * 0.6); G.ring(g, k[0], k[1] + 8, 20 + 130 * G.out(q), OR.vio, (1 - q) * (1 - q), { w: 9 * (1 - q) + 1 }); }
} });
X.kind('or_trail', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 독빛 땅, 미끄러진 고랑과 비늘 자국, 끓는 웅덩이, 벗어 둔 허물
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.go, on = G.io(t / 0.25) * (1 - G.io((q - 0.9) / 1.1)), al = 1 - G.io((q - 2.6) / (p.dur - p.go - 2.6)), c0 = cos(p.a), s0 = sin(p.a), L = p.len, i, k, e, tm = G.t(V, time); x = p.o[0] * 16 + 8; y = p.o[1] * 16 + 8;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.62; g.fillStyle = '#180a2c'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } if (q < 0) { G.soft(g, x, y + 5, 30 * u01(t / p.go), '#0c0418', 0.8, 0.5); G.ring(g, x, y + 5, 30 * u01(t / p.go), OR.vio, 0.8, { w: 2 }); return; }
  e = u01(q / 0.24); g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; for (k = 0; k < 3; k++) { g.strokeStyle = ['#0e0618', '#2a1644', '#8a5ae0'][k]; g.globalAlpha = al * [0.8, 0.9, 0.45][k]; g.lineWidth = [32, 23, 2][k]; g.beginPath(); for (i = 0; i <= 26 * e; i++) { var s = (L + 60) * i / 26, o = sin(s * 0.043 + 0.6) * 15 * u01(s / 40 + 0.5); g[i ? 'lineTo' : 'moveTo'](x + c0 * s - s0 * o, y + 6 + s0 * s + c0 * o); } g.stroke(); if (k === 1) { g.strokeStyle = '#6a4aa8'; g.lineWidth = 1.2; g.globalAlpha = al * 0.8; for (i = 1; i <= 32 * e; i++) { s = (L + 60) * i / 32; o = sin(s * 0.043 + 0.6) * 15 * u01(s / 40 + 0.5); g.save(); g.translate(x + c0 * s - s0 * o, y + 6 + s0 * s + c0 * o); g.rotate(p.a); g.beginPath(); g.moveTo(-3, -9); g.quadraticCurveTo(5, 0, -3, 9); g.stroke(); g.restore(); } } } g.restore();
  for (i = 0; i < 9; i++) { var px = x + c0 * L * hs(i, 2) * 1.15 - s0 * (hs(i, 3) - 0.5) * 120, py = y + 8 + s0 * L * hs(i, 2) * 1.15 + c0 * (hs(i, 3) - 0.5) * 96, r = (7 + 7 * hs(i, 4)) * G.back(u01((q - 0.1 - hs(i, 5) * 0.3) / 0.25)); if (r <= 0) continue; g.save(); g.globalAlpha *= al; g.fillStyle = '#160828'; el(g, px, py, r, r * 0.5); g.fill(); g.fillStyle = '#5a2a98'; el(g, px, py - 0.8, r * 0.86, r * 0.4); g.fill(); g.fillStyle = '#c88aff'; el(g, px - r * 0.2, py - r * 0.12, r * 0.45, r * 0.16); g.fill(); for (k = 0; k < 2; k++) { var b = (tm * 0.9 + hs(i, k + 6)) % 1, bx = px + (k - 0.5) * r * 0.8; g.strokeStyle = '#f0e0ff'; g.lineWidth = 0.9; g.globalAlpha = al * (b < 0.85 ? 1 : (1 - b) / 0.15); g.fillStyle = '#a860f0'; g.beginPath(); g.arc(bx, py - 1, 1 + 2.8 * b, 0, PI * 2); g.fill(); g.stroke(); } g.restore(); if (!V.lite) { b = (tm * 0.35 + hs(i, 9)) % 1; G.soft(g, px, py - 24 * b, 9 + 7 * b, '#7a4ac0', al * sin(PI * b) * 0.4); } }
  g.save(); g.translate(x - c0 * 10, y + 7); g.globalAlpha *= al * 0.9; for (i = 0; i < 5; i++) { g.save(); g.translate((i - 2) * 8, 2 * sin(i * 2)); g.rotate(-0.5 + i * 0.35); g.drawImage(orSkin().c, i * 24, 0, 50, 102, -7, -5, 14, 10); g.restore(); } g.restore();
} });
X.kind('or_form', { L: 1, ink: true, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.95 ? 0.9 : (1 - f) / 0.05, tt = V.calmN ? 0 : time * 3, i, pts = []; for (i = 0; i <= 14; i++) { var an = i / 14 * PI * 2.4 + tt; pts.push(t[0] + cos(an) * 9, t[1] - 1 - i * 1.2 + sin(an) * 3.4); } g.save(); g.globalAlpha *= a; snake(g, pts, 4, true); g.restore(); if (K.G) K.G.pool(g, t[0], t[1] + 8, 12, OR.vio, 0.4 * a); } });
X.kind('or_form8', { L: 1, ink: true, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.95 ? 0.85 : (1 - f) / 0.05, tt = V.calmN ? 0 : time * 2, i, j; g.save(); g.globalAlpha *= a; for (j = 0; j < 8; j++) { var an = j / 8 * PI * 2 + 0.2, sw = sin(tt + j) * 3, bx = t[0] + cos(an) * 11, by = t[1] + 4 + sin(an) * 4, pts = []; for (i = 0; i <= 4; i++) pts.push(bx + cos(an) * i * 3.2 + sw * i / 4, by - i * 5); snake(g, pts, 3.2, true); } g.restore(); if (K.G) K.G.pool(g, t[0], t[1] + 8, 16, OR.vio, 0.45 * a); } });
both('orochimaru', function (big, S, B) {
  K.reg('orochimaru', big, { motion: big ? '허물을 벗고 여덟 머리로 내리꽂기' : '허물을 벗고 큰 흰 뱀으로 훑기',
    cast: function (c) { open(c).castPose(OR.sd).pose('shake', B[0], 2).sfx('dark').sfx('poison'); c.o = [c.ux, c.uy]; var len = (c.S.len || 5) * 16; c.fx('or_trail', { x: c.ux, y: c.uy, o: c.o, a: c.ang, len: len, go: B[0], dur: B[0] + 4.4 }); if (big) c.at(B[0] - 0.43, function (c2) { c2.fx('or_slide', { x: c.o[0], y: c.o[1], o: c.o, a: c.ang, len: len, big: true, lead: 0.43, dur: 2.1 }); }); if (K.G) K.G.buzz(c, big ? [12, 60, 12, 60, 12, 60, 16] : 16); },
    beat: function (c) { var len = (c.S.len || 5) * 16, G = K.G; if (!big) c.fx('or_slide', { x: c.o[0], y: c.o[1], o: c.o, a: c.ang, len: len, dur: 1.15 }); c.sfx('darkWave').sfx('swoosh').shake(0.42).stop(0.08).flash(OR.w, 0.08).wash(OR.vio, 0.06, 0.5); if (G) G.buzz(c, [70, 30, 110]); (big ? [0.15, 0.3, 0.45, 0.6] : [0.14]).forEach(function (d, j) { c.at(d, function (c2) { c2.boom(j % 2 ? 'punch' : 'slam').shake(0.3); if (G) G.buzz(c2, 34); }); });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [OR.w, OR.vio, OR.tg], 6, { spd: 80, up: 30, life: 0.4, size: 2 }); }, 6); } });
});
// ── 울버린 (둘째 마당에서 다시 그림 · 붓은 K.G): 주먹에서 발톱이 번쩍 솟고, 박자마다 세 줄 발톱 자국이 다른 쪽으로 긋는다. 끝에는 엇갈려 크게 찢고 땅에 세 줄 자국이 남는다 ──
var WV = { st: '#e8ecf4', sd: '#8a92a4', yl: '#ffd23a', bl: '#2a3a8a', red: '#c8102a', dk: '#1a1c28' };
function wvRake(g, G, x, y, an, R, f, col, dir) { var k; for (k = -1; k <= 1; k++) G.slash(g, x - Math.sin(an) * k * R * 0.3 * 0 + cos(an + PI / 2) * k * R * 0.26, y + sin(an + PI / 2) * k * R * 0.26, an, R * (1 - 0.1 * Math.abs(k)), f, k ? col : '#ffffff', { arc: 1.9, w: 0.2, dir: dir, stay: 0.5, lag: 0.08 }); }
// 할퀴는 한 번 (한 조각이 맞은 이를 모두 그린다). fin 이면 엇갈린 두 번과 붉은 불티
X.kind('wv_rake', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = p.pts, i, R = p.fin ? 21 : 15;
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 8, an = p.an + i * 1.3;
    wvRake(g, G, px, py, an, R, f, WV.st, i % 2 ? -1 : 1); if (p.fin) wvRake(g, G, px, py, an + PI / 2, R, u01(f * 1.15 - 0.12), WV.yl, i % 2 ? 1 : -1);
    if (f < 0.5) G.glow(g, px, py, R * 0.8, p.fin ? WV.yl : WV.st, (1 - f / 0.5) * 0.5);
    if (!V.lite) G.sparks(g, px, py, f, i + p.sd, p.fin ? WV.red : WV.yl, { n: p.fin ? 8 : 4, r: R * 1.4, up: 0.4, len: 6 });
    if (p.fin) G.ring(g, px, py + 8, 6 + 24 * G.out(f), WV.yl, (1 - f) * (1 - f), { w: 2 }); }
} });
// 온 둘레를 가로지르는 큰 세 줄 (박자마다 다른 쪽에서): 끝이 뾰족한 굵은 상처 꼴로 빠르게 긋고, 달궈진 채 잠깐 남는다. fin 이면 엇갈린 두 번
function wvGash(g, x0, y0, x1, y1, z, w, cols, a) { var i, k, n = 10, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; for (k = 0; k < cols.length; k++) { var ww = w * [1, 0.66, 0.26][k]; g.globalAlpha = a; g.fillStyle = cols[k]; g.beginPath(); for (i = 0; i <= n; i++) { var u = i / n * z, h = ww * Math.sin(Math.PI * Math.min(1, u / Math.max(0.3, z) * 0.999) ) * (0.5 + 0.5 * Math.sin(Math.PI * u)); g[i ? 'lineTo' : 'moveTo'](x0 + dx * u + nx * h, y0 + dy * u + ny * h - Math.sin(Math.PI * u) * 5); } for (i = n; i >= 0; i--) { u = i / n * z; h = ww * Math.sin(Math.PI * Math.min(1, u / Math.max(0.3, z) * 0.999)) * (0.5 + 0.5 * Math.sin(Math.PI * u)); g.lineTo(x0 + dx * u - nx * h * 0.5, y0 + dy * u - ny * h * 0.5 - Math.sin(Math.PI * u) * 5); } g.closePath(); g.fill(); } }
X.kind('wv_big', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, n = p.fin ? 2 : 1, j, k, R = p.fin ? 72 : 58; y -= 6;
  for (j = 0; j < n; j++) { var q = t - j * 0.1; if (q < 0) continue; var an = p.an + j * 1.75, ca = cos(an), sa = sin(an) * 0.8, z = G.out(q / 0.08), hold = p.fin ? 0.4 : 0.22, al = q < hold ? 1 : Math.max(0, 1 - (q - hold) / (p.dur - hold - j * 0.1)), hot = 1 - u01(q / (hold + 0.2));
    g.save(); for (k = -1; k <= 1; k++) { var ox = -sa * k * 11, oy = ca * k * 9, L0 = R * (1 - 0.16 * Math.abs(k)), x0 = x + ox - ca * L0, y0 = y + oy - sa * L0;
      wvGash(g, x0, y0, x0 + ca * 2 * L0, y0 + sa * 2 * L0, z, p.fin ? 6.4 : 5, ['#161a24', j ? '#b8902a' : WV.sd, j ? WV.yl : '#ffffff'], al); } g.restore();
    if (hot > 0) { for (k = -1; k <= 1; k++) { var hx = x - sa * k * 11 - ca * R * 0.84 + ca * 2 * R * 0.84 * z, hy = y + ca * k * 9 - sa * R * 0.84 + sa * 2 * R * 0.84 * z; if (q < 0.14) G.flare(g, hx, hy, 7, '#ffffff', 1 - q / 0.14, an); } G.glow(g, x, y, R * 0.9, j ? WV.yl : WV.st, hot * 0.22); if (!V.lite && q < 0.3) G.sparks(g, x + ca * R * 0.5, y + sa * R * 0.5, q / 0.3, j * 5 + 3, j ? WV.yl : '#ffffff', { n: 8, r: 26, up: 0.4, len: 7 }); } }
  if (p.fin) { var k2 = u01((t - 0.1) / 0.6); if (k2 > 0 && k2 < 1) { G.ring(g, x, y + 12, 16 + 70 * G.out(k2), WV.yl, (1 - k2) * (1 - k2), { w: 5 * (1 - k2) + 1 }); G.ring(g, x, y + 12, 10 + 52 * G.out(k2), '#ffffff', (1 - k2) * 0.7, { w: 1.6 }); if (!V.lite) { G.dust(g, x - 26, y + 12, k2, 5, 0.5 * (1 - k2 * k2), false); G.dust(g, x + 26, y + 10, k2, 9, 0.5 * (1 - k2 * k2), false); G.debris(g, x, y + 10, k2, 7, '#6a5a48', { n: 8, r: 46, h: 26, s: 2.6 }); } } }
} });
// 솟는 발톱과 땅의 세 줄 자국: 쓰는 이의 두 주먹에서 번쩍, 끝난 뒤에는 둘레의 땅에 할퀸 자국이 남아 천천히 옅어진다
X.kind('wv_out', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), x = q[0], y = q[1] - 4, t = f * p.dur, k = G.back(t / 0.12), a = fade(f, 0.6), s, j;
  g.save(); g.globalAlpha *= a; g.lineCap = 'round';
  for (s = -1; s <= 1; s += 2) for (j = 0; j < 3; j++) { var hx = x + s * 7, hy = y + j * 1.8 - 1, ex = hx + s * 7 * k, ey = hy - 4 * k + j * 1; g.strokeStyle = WV.dk; g.lineWidth = 2; g.beginPath(); g.moveTo(hx, hy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = WV.st; g.lineWidth = 0.9; g.stroke(); }
  g.restore();
  if (t < 0.3) for (s = -1; s <= 1; s += 2) G.flare(g, x + s * 17, y - 7, 7 + 8 * (1 - t / 0.3), '#ffffff', 1 - t / 0.3, s);      // 번쩍
  G.ring(g, x, y + 10, 8 + 22 * G.out(t / 0.35), WV.yl, 1 - u01(t / 0.35), { w: 1.6 });
  if (p.big && t < 0.5) { G.ring(g, x, y + 10, 10 + 60 * G.out(t / 0.5), WV.st, (1 - t / 0.5) * 0.7, { w: 2.6 }); G.lines(g, x, y - 2, 14, 30 + 30 * t, 12, 3, '#ffffff', (1 - t / 0.5) * 0.5, 0.8); }      // 고함
} });
X.kind('wv_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = Math.min(1, f * p.dur * 10) * fade(f, 0.5), P = p.pts, i, k;
  g.save(); g.globalAlpha *= a; g.lineCap = 'round';
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 + 6, an = 0.5 + i * 1.3; for (k = -1; k <= 1; k++) { var ox = cos(an + PI / 2) * k * 3.4, oy = sin(an + PI / 2) * k * 2.4; g.strokeStyle = '#120c0a'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(px + ox - cos(an) * 10, py + oy - sin(an) * 6); g.quadraticCurveTo(px + ox, py + oy - 1.5, px + ox + cos(an) * 10, py + oy + sin(an) * 6); g.stroke(); g.strokeStyle = '#6a5a48'; g.lineWidth = 0.6; g.stroke(); } }
  if (p.deep) { var an2 = p.deep, hot = 1 - u01(f * p.dur / 1.8), ca = cos(an2), sa = sin(an2) * 0.7; y += 6; G.soft(g, x, y, 40, '#120a08', 0.5, 0.6);      // 가운데의 깊게 팬 세 줄: 달궈졌다가 식는다
    for (k = -1; k <= 1; k++) { var bx = x - sa * k * 11, by = y + ca * k * 8, L1 = 58 - 10 * Math.abs(k); g.strokeStyle = '#0e0806'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - ca * L1, by - sa * L1); g.quadraticCurveTo(bx, by - 2, bx + ca * L1, by + sa * L1); g.stroke(); g.strokeStyle = '#6a5a48'; g.lineWidth = 0.8; g.stroke();
      if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot; g.strokeStyle = '#ff7a2a'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(bx - ca * L1 * 0.8, by - sa * L1 * 0.8); g.quadraticCurveTo(bx, by - 2, bx + ca * L1 * 0.8, by + sa * L1 * 0.8); g.stroke(); g.strokeStyle = '#ffe0a0'; g.lineWidth = 0.9; g.stroke(); g.restore(); } }
    if (!V.lite && hot > 0) G.embers(g, x, y + 4, 70, 26, G.t(V, time) * 1.4, 5, '#ff9a4a', 6, hot * 0.8); }
  g.restore();
} });
X.kind('wv_form', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 사나운 몸인 동안: 두 주먹의 쇠 발톱 여섯과 가끔 스치는 빛
  var G = K.G, t = follow(V, p), a = f < 0.95 ? 1 : (1 - f) / 0.05, br = V.calmN ? 0 : sin(time * 9) * 0.6, s, k;
  if (G) G.pool(g, t[0], t[1] + 8, 12, WV.yl, 0.4 * a);
  g.save(); g.globalAlpha *= a; g.lineCap = 'round';
  for (s = -1; s <= 1; s += 2) for (k = 0; k < 3; k++) { var hx = t[0] + s * 7, hy = t[1] - 4; g.strokeStyle = WV.dk; g.lineWidth = 2.2; g.beginPath(); g.moveTo(hx, hy + k * 1.6); g.lineTo(hx + s * (9 + br), hy - 5 + k * 2.6); g.stroke(); g.strokeStyle = WV.st; g.lineWidth = 1.1; g.stroke(); }
  g.restore(); if (G && !V.calmN && (time * 0.7) % 1 < 0.15) G.flare(g, t[0] + 16 * (Math.floor(time * 0.7) % 2 ? 1 : -1), t[1] - 8, 5, '#ffffff', 1 - ((time * 0.7) % 1) / 0.15, 0.6);
} });
both('wolvie', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('wolvie', big, { motion: big ? '등을 굽히고 사방을 뛰며 찢기' : '쇠 발톱을 꺼내 둘레를 할퀴기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(WV.yl).pose(big ? 'shake' : 'sink', 0.25, 2).sfx(big ? 'shout' : 'slash').sfx('pike_thrust'); c.fx('wv_out', { tid: c.u.id, lx: c.ux, ly: c.uy, big: big, dur: last + 0.5 }); if (K.G) K.G.buzz(c, big ? [20, 30, 40] : 18); },
    beat: function (c, i, L) { var P = [], G = K.G; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); }, 8);
      if (P.length) c.fx('wv_rake', { x: c.ux, y: c.uy, pts: P, an: -0.7 + i * 1.1, fin: L, sd: i + 2, dur: L ? 0.5 : 0.3 }); c.fx('wv_big', { x: c.ux, y: c.uy, an: -0.7 + i * 2.2, fin: L, dur: L ? 1.5 : 0.8 }); if (L) c.fx('wv_scar', { x: c.ux, y: c.uy, pts: P, deep: -0.7 + i * 2.2, dur: 3 });
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big ? 0.4 : 0.3) : 0.12).stop(L ? 0.06 : 0.015).lunge(cos(i * 1.7), sin(i * 1.7)); if (G) G.buzz(c, L ? [60, 30, 90] : 18);
      if (L) { c.flash(WV.st, 0.06).light(c.ux, c.uy, 40, WV.yl, 0.6, 0.3); c.hits(function (x, y) { c.burst(x, y - 0.4, [WV.st, WV.red, WV.yl], 6, { spd: 80, up: 30, life: 0.4, size: 2 }); }, 8); } } });
});

// ── 데드풀 (넷째 바퀴에서 다시 그림): 싸움터가 통째로 만화책의 한 쪽이 된다. 붉은 집중선과 망점 위로 커다란 쌍권총이 빙글 돌며 총알을 쏟고, 화면을 대각선으로 두 번 베면 만화 칸이 네 조각으로 갈라져 어긋난다. 각성은 뒤로 던진 수류탄이 별 모양으로 터진다 ──
var DP = { red: '#e0182e', rd: '#7a0a18', blk: '#1a0a0a', fl: '#ffd27a', fl2: '#ff8a2a', st: '#c8ccd4', br: '#d8a83a' };
function dpGun() { return F6.bake('dp_gn', 128, 84, 34, 34, function (q) {      // 권총 (오른쪽을 겨눈다, 원점이 손잡이 위)
  q.lineJoin = 'round'; q.strokeStyle = '#08060a'; q.lineWidth = 3.2; q.fillStyle = F6.lg(q, 0, 4, 0, 44, [0, '#5a2a2e', 0.5, '#3a1418', 1, '#14080a']); q.beginPath(); q.moveTo(-22, 4); q.lineTo(8, 4); q.lineTo(2, 40); q.quadraticCurveTo(-12, 48, -26, 42); q.closePath(); q.fill(); q.stroke(); q.lineWidth = 1.4; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-20 - i * 0.6, 12 + i * 6); q.lineTo(2 - i * 1.2, 12 + i * 6); q.stroke(); } q.lineWidth = 3.2; q.fillStyle = '#3a3e4c'; q.beginPath(); q.arc(16, 10, 9, 0, PI * 2); q.stroke(); q.fillStyle = F6.lg(q, 0, -22, 0, 10, [0, '#f0f4fc', 0.25, '#a8b0c0', 0.5, '#5e6678', 1, '#22242e']); q.beginPath(); q.moveTo(-28, -18); q.lineTo(82, -18); q.lineTo(86, -14); q.lineTo(86, -2); q.lineTo(40, 0); q.lineTo(34, 7); q.lineTo(-28, 7); q.closePath(); q.fill(); q.stroke(); q.lineWidth = 1.6; q.beginPath(); q.moveTo(-28, -4); q.lineTo(84, -4); q.stroke(); for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(-22 + i * 5, -16); q.lineTo(-22 + i * 5, -6); q.stroke(); } q.fillStyle = '#14141c'; q.fillRect(22, -14, 20, 7); q.strokeRect(22, -14, 20, 7); q.fillRect(74, -23, 6, 6); q.fillRect(-26, -24, 8, 7); q.fillStyle = DP.red; q.beginPath(); q.arc(-8, 0, 3.4, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#08060a'; q.beginPath(); q.arc(86, -9, 4, 0, PI * 2); q.fill();
}, 2.4); }
function dpBlast(k) { return F6.bake('dp_bl' + k, 260, 230, 130, 115, function (q) { var C = k ? [['#0c0608', 1.06], ['#e0182e', 1], ['#ff8a1e', 0.82], ['#ffe08a', 0.6], ['#ffffff', 0.36]] : [['#0c0608', 1.08], ['#ffd23a', 1], ['#ffffff', 0.66]], i; C.forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); for (i = 0; i < 32; i++) { var a = i / 32 * PI * 2, r = (i % 2 ? 62 : 94 + 22 * hs(i, 4)) * c[1]; q.lineTo(cos(a) * r, sin(a) * r * 0.88); } q.closePath(); q.fill(); }); if (k) { q.fillStyle = '#0c060850'; for (i = 0; i < 120; i++) { var x = ((i * 13) % 200) - 100, y = Math.floor(i * 13 / 200) * 13 - 50, d = Math.hypot(x, y); if (d > 46 && d < 82) { q.beginPath(); q.arc(x, y, 2.6 * (d - 40) / 42, 0, PI * 2); q.fill(); } } } }, 2); }
function dpCloud() { return F6.bake('dp_cd', 230, 200, 115, 130, function (q) { var i, L = []; for (i = 0; i < 17; i++) { var a = i * 2.4, r = 66 * Math.sqrt(hs(i, 2)); L.push([cos(a) * r * 1.12, -20 + sin(a) * r * 0.9, 25 + 13 * hs(i, 3)]); } [['#0c0608', 3], ['#4a3238', 0]].forEach(function (c) { q.fillStyle = c[0]; L.forEach(function (o) { q.beginPath(); q.arc(o[0], o[1], o[2] + c[1], 0, PI * 2); q.fill(); }); }); L.forEach(function (o, n) { q.fillStyle = n % 3 ? '#7a5a5e' : '#e0502a'; q.beginPath(); q.arc(o[0] - 4, o[1] - 5, o[2] * 0.72, 0, PI * 2); q.fill(); q.fillStyle = n % 3 ? '#b89a98' : '#ffc04a'; q.beginPath(); q.arc(o[0] - 7, o[1] - 9, o[2] * 0.4, 0, PI * 2); q.fill(); }); }, 1.8); }
function dpCut(t, b) { return u01((t - b) / 0.09); }
X.kind('f6_dppage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 만화 바탕: 붉은 집중선과 망점, 칼이 지나간 흰 틈, 그을린 자리
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), on = G.io(t / 0.12) * (1 - G.io((t - p.last - 0.8) / 0.8)), al = 1 - G.io((t - p.last - 2.2) / (p.dur - p.last - 2.2)), i, j, k, tm = V.calmN ? 0 : Math.floor(t * 14) / 14, cx = x, cy = y - 4; if (on > 0) { g.save(); g.globalAlpha *= on * 0.86; g.fillStyle = F6.rg(g, cx, cy, 20, 260, [0, '#ffe9b0', 0.3, '#ff9a4a', 0.55, '#e0182e', 1, '#5a0a18']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.fillStyle = '#2a0610'; for (i = 0; i < 40; i++) { var a = i * PI / 20 + 0.07 * hs(i + Math.round(tm * 14), 3), r0 = 104 + 60 * hs(i + Math.round(tm * 14), 5), w = 0.012 + 0.03 * hs(i, 6); g.beginPath(); g.moveTo(cx + cos(a) * r0, cy + sin(a) * r0); g.lineTo(cx + cos(a - w) * 460, cy + sin(a - w) * 460); g.lineTo(cx + cos(a + w) * 460, cy + sin(a + w) * 460); g.fill(); } if (!V.lite) { g.fillStyle = '#a8102a'; g.globalAlpha *= 0.55; g.beginPath(); for (j = 0; v.y0 + j * 11 < v.y1 + 8; j++) for (i = 0; v.x0 + i * 11 < v.x1 + 8; i++) { var hx = v.x0 + i * 11 + (j % 2) * 5.5, hy = v.y0 + j * 11, d = Math.hypot(hx - cx, hy - cy), r = Math.min(4.4, (d - 74) * 0.035); if (r > 0.7) { g.moveTo(hx + r, hy); g.arc(hx, hy, r, 0, PI * 2); } } g.fill(); } g.restore(); }
  if (p.o && t > p.cut) { var X0 = p.o[0], Y0 = p.o[1]; for (j = 0; j < 2; j++) { k = G.out(dpCut(t, p.cut + j * 0.09)); a = j ? PI + 0.72 : -0.72; g.save(); g.translate(X0, Y0 + 6); g.rotate(a); for (i = 0; i < 3; i++) { g.fillStyle = ['#14080a', '#7a5a42', '#ffb05a'][i]; g.globalAlpha = al * (i === 2 ? 1 - u01((t - p.cut - 0.5) / 1.4) : [0.8, 1][i]); w = [9, 5.4, 2.4][i]; g.beginPath(); g.moveTo(-84, 0); g.quadraticCurveTo(0, -w, -84 + 168 * k, 0); g.quadraticCurveTo(0, w, -84, 0); g.fill(); } g.restore(); } } if (p.boom && t > p.last) { G.soft(g, p.boom[0], p.boom[1] + 6, 74, '#0c0608', 0.85 * al, 0.66); G.crack(g, p.boom[0], p.boom[1] + 4, 78, 5, al, '#ff8a2a'); }
} });
X.kind('dp_guns', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = 1 - u01((f - 0.86) / 0.14), spin = (V.calmN ? 0.3 : t * 8.4) - 0.5, i, n, s = (p.big ? 0.74 : 0.68) * G.back(u01(t / 0.12)), beat = 0; y -= 10; p.at.forEach(function (b) { if (t >= b - 0.02) beat = Math.max(beat, 1 - (t - b + 0.02) / 0.1); }); G.glow(g, x, y, 82, DP.fl2, 0.5 * a); for (n = 0; n < 2; n++) { var an = spin + n * PI, hx = x + cos(an) * (30 - 9 * beat), hy = y + sin(an) * (25 - 8 * beat), up = cos(an) < 0 ? -1 : 1; g.save(); g.translate(hx, hy); g.rotate(an); g.scale(s, s * up); F6.put(g, dpGun(), 0, 0, -0.18 * beat, 1, 1, a); if (beat > 0) { g.save(); g.translate(96, -9); for (i = 0; i < 3; i++) { g.fillStyle = ['#ff6a1e', '#ffd23a', '#ffffff'][i]; g.globalAlpha = a * beat; var m = [1, 0.7, 0.42][i]; g.beginPath(); g.moveTo(-6, -11 * m); g.lineTo(34 * m, -32 * m); g.lineTo(27 * m, -11 * m); g.lineTo(82 * m, 0); g.lineTo(27 * m, 11 * m); g.lineTo(34 * m, 32 * m); g.lineTo(-6, 11 * m); g.fill(); } g.restore(); } g.restore(); } for (i = 0; i < (V.lite ? 6 : 16); i++) { var z = t * 1.7 - i * 0.09; if (z <= 0 || z >= 1) continue; var dx = (i % 2 ? 1 : -1) * (14 + 74 * z * (0.5 + hs(i, 3))), dy = -62 * 4 * z * (1 - z) * (0.5 + 0.5 * hs(i, 4)) + 34 * z; g.save(); g.globalAlpha *= a; g.translate(x + dx, y + dy); g.rotate(z * 17 + i); g.fillStyle = '#3a2408'; g.fillRect(-6, -3, 12, 6); g.fillStyle = '#ffce5a'; g.fillRect(-5, -2, 10, 4); g.fillStyle = '#fff6c8'; g.fillRect(-5, -2, 10, 1.3); g.restore(); }
} });
X.kind('dp_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 총알 한 묶음 (한 조각이 모두 그린다): 굵은 만화 궤적과 맞은 자리의 별
  var G = K.G; if (!G) return; var i, j, sy = y - 10; p.to.forEach(function (id, k) { var P = F6.pos(V, p, id); if (!P) return; var tx = P[0], ty = P[1] - 4; for (j = 0; j < 3; j++) { var q = u01(f * 1.7 - j * 0.2 - k * 0.05), ox = (hs(j + p.sd * 3, k) - 0.5) * 24, oy = (hs(k, j + p.sd * 3) - 0.5) * 20; if (q <= 0) continue; var e = Math.min(1, q * 3.4), a0 = Math.atan2(ty + oy - sy, tx + ox - x), sx = x + cos(a0) * 64, y0 = sy + sin(a0) * 54; if (e < 1) { var e0 = Math.max(0, e - 0.5); G.streak(g, sx + (tx + ox - sx) * e0, y0 + (ty + oy - y0) * e0, sx + (tx + ox - sx) * e, y0 + (ty + oy - y0) * e, 6, DP.fl2, 1); G.streak(g, sx + (tx + ox - sx) * e0, y0 + (ty + oy - y0) * e0, sx + (tx + ox - sx) * e, y0 + (ty + oy - y0) * e, 2.4, '#ffffff', 1); } else { var h = (q - 0.294) / 0.706; F6.put(g, dpBlast(0), tx + ox, ty + oy, j + k + p.sd, 0.17 * (0.6 + 0.7 * G.out(h)), null, 1 - u01((h - 0.5) / 0.5)); } } });
} });
X.kind('dp_x', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 화면을 가르는 두 칼빛과 어긋나는 만화 칸
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), j, i, X0 = p.o[0], Y0 = p.o[1] - 4, k, a = 1 - u01((t - 0.34) / 0.34), R = 330; if (a <= 0) return; for (j = 0; j < 2; j++) { k = dpCut(t, j * 0.09); if (k <= 0) continue; var an = j ? PI + 0.72 : -0.72, L0 = -R + 2 * R * G.out(k); g.save(); g.translate(X0, Y0); g.rotate(an); for (i = 0; i < 4; i++) { var w = [26, 19, 11, 5][i] * (1 - 0.72 * u01((t - j * 0.09 - 0.08) / 0.4)) * (p.big ? 1.15 : 1); g.fillStyle = ['#0c0608', '#e0182e', '#ffe0c8', '#ffffff'][i]; g.globalAlpha = a; g.beginPath(); g.moveTo(-R, 0); g.quadraticCurveTo(0, -w, L0, 0); g.quadraticCurveTo(0, w, -R, 0); g.fill(); } g.restore(); } k = t / 0.7; if (k > 0.1) { G.ring(g, X0, Y0 + 8, 16 + 112 * G.out(k), '#ffffff', (1 - k) * (1 - k), { w: 9 * (1 - k) + 1, sq: 0.7 }); G.sparks(g, X0, Y0, k, 6, '#ffffff', { n: 24, r: 118, up: 0.7, len: 14, w: 2 }); for (i = 0; i < 14; i++) { var b = i * 2.4, r = (26 + 84 * hs(i, 5)) * G.out(k), s = (5 + 7 * hs(i, 6)) * (1 - k * 0.6); g.save(); g.globalAlpha *= 1 - k * k; g.translate(X0 + cos(b) * r, Y0 + sin(b) * r * 0.8 + 24 * k * k); g.rotate(b + k * 8); g.fillStyle = i % 3 ? '#fff6e0' : DP.red; g.strokeStyle = '#0c0608'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-s, -s * 0.5); g.lineTo(s * 0.6, -s); g.lineTo(s, s * 0.7); g.lineTo(-s * 0.5, s * 0.8); g.closePath(); g.fill(); g.stroke(); g.restore(); } }
} });
X.kind('dp_cross', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, P = p.pts, i; if (!G) return; for (i = 0; i < P.length; i++) { var px = P[i][0], py = P[i][1] - 6; G.slash(g, px, py, -0.8, 30, f, '#ffffff', { arc: 2.6, w: 0.3, dir: 1 }); G.slash(g, px, py, PI + 0.8, 30, u01(f * 1.1 - 0.1), DP.red, { arc: 2.6, w: 0.3, dir: -1 }); if (f > 0.15) F6.put(g, dpBlast(0), px, py, i, 0.24 * G.out((f - 0.15) * 3), null, 1 - u01((f - 0.5) / 0.4)); } } });
X.kind('dp_nade', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = V.calmN ? 0.6 * u01(t / p.go) : u01(t / p.go), tq = follow(V, p), tx = tq[0], ty = tq[1] + 2, b = t - p.go, i, k; if (b < 0) { var h = Math.min(y - v.top - 24, 130), bx = x + (tx - x) * q, by = y - 12 + (ty - 8 - y + 12) * q - sin(q * PI) * h, s = 1 + 0.9 * sin(q * PI); G.soft(g, bx, y + 8 + (ty - y) * q, 17, '#0c0608', 0.55, 0.45); g.save(); g.translate(bx, by); g.rotate(q * 11); g.scale(s * 1.5, s * 1.5); g.lineJoin = 'round'; g.strokeStyle = '#0c0608'; g.lineWidth = 1.8; g.fillStyle = F6.rg(g, -3, -3, 1, 12, [0, '#b8d08a', 0.5, '#5e7a3a', 1, '#22301a']); g.beginPath(); g.ellipse(0, 1, 8.4, 10, 0, 0, PI * 2); g.fill(); g.stroke(); g.lineWidth = 1; g.beginPath(); for (i = -1; i <= 1; i++) { g.moveTo(i * 5, -7); g.lineTo(i * 5, 9); g.moveTo(-8, 1 + i * 5); g.lineTo(8, 1 + i * 5); } g.stroke(); g.lineWidth = 1.6; g.fillStyle = '#c8ccd4'; g.fillRect(-4, -14, 8, 6); g.strokeRect(-4, -14, 8, 6); g.beginPath(); g.moveTo(4, -13); g.quadraticCurveTo(13, -10, 11, 1); g.stroke(); g.restore(); if (Math.floor(t * 12) % 2) G.flare(g, bx, by - 20, 12, '#ff3a3a', 1, t * 5); return; }
  k = b / 1.1; if (b < 0.1) G.glow(g, tx, ty - 8, 150, '#ffffff', (1 - b / 0.1) * 0.85); if (k < 1) { F6.put(g, dpCloud(), tx, ty - 8 - 34 * k, 0, (0.66 + 0.5 * G.out(k * 1.4)), null, u01(b / 0.12) * (1 - Math.pow(k, 3))); F6.put(g, dpBlast(1), tx, ty - 8, 0.2, 1.02 * G.back(u01(b / 0.12)), null, 1 - u01((b - 0.28) / 0.2)); G.ring(g, tx, ty + 4, 20 + 142 * G.out(k), '#fff2c0', (1 - k) * (1 - k), { w: 11 * (1 - k) + 1, sq: 0.66 }); G.debris(g, tx, ty, k, 9, '#8a6a52', { n: 20, r: 126, h: 86, s: 5.2, dark: '#1c0e0c' }); G.sparks(g, tx, ty - 6, u01(b / 0.7), 7, DP.fl, { n: 24, r: 126, up: 0.9, len: 15, w: 2 }); }
} });
both('dpool', function (big, S, B) {
  var last = B[B.length - 1], nb = big ? 5 : 4;
  K.reg('dpool', big, { motion: big ? '총알 비와 칼, 뒤로 던진 수류탄' : '쌍권총을 돌며 쏘고 칼로 긋기',
    cast: function (c) { open(c).castPose(DP.red).sfx('arrow'); c.dpP = c.fx('f6_dppage', { x: c.ux, y: c.uy, cut: B[nb], last: last, dur: last + 3.9 }); c.dpG = c.fx('dp_guns', { x: c.ux, y: c.uy, at: B.slice(0, nb), big: big, dur: B[nb - 1] + 0.22 }); c.o = [c.ux, c.uy]; if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { var G = K.G; if (i < nb) { c.fx('dp_shot', { x: c.o[0], y: c.o[1], to: ids(c, 4), ids: [], sd: i, dur: 0.34 }); c.sfx('arrow').boom('tap').shake(0.2); if (G) G.buzz(c, 18); return; }
      if (i === nb) { var P = [], mx = 0, my = 0; c.hits(function (x, y) { P.push([x * 16 + 8, y * 16 + 8]); }, 4); if (P.length) { P.forEach(function (q) { mx += q[0] / P.length; my += q[1] / P.length; }); if (c.dpP) c.dpP.o = [mx, my]; c.fx('dp_x', { x: c.ux, y: c.uy, o: [mx, my], big: big, dur: 0.75 }); c.fx('dp_cross', { x: c.ux, y: c.uy, pts: P, dur: 0.5 }); } c.boom('slash').boom('slam').shake(0.48).stop(big ? 0.05 : 0.09).flash('#ffffff', 0.07); if (G) G.buzz(c, [50, 20, 90]); if (big) { var t = tgt(c); c.fx('dp_nade', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, go: B[nb + 1] - B[nb], dur: B[nb + 1] - B[nb] + 1.1 }); c.sfx('swoosh'); } return; }
      var t2 = tgt(c); if (c.dpP) c.dpP.boom = [t2.x * 16 + 8, t2.y * 16 + 8]; c.boom('boom').boom('quakeHit').shake(0.6).stop(0.09).flash('#fff2c0', 0.1).wash(DP.fl2, 0.08, 0.5); c.at(0.16, function (c2) { c2.shake(0.34); }); if (G) G.buzz(c, [90, 40, 150]); },
    cancel: function (c) { if (c.dpP) c.dpP.dur = c.dpP.t; if (c.dpG) c.dpG.dur = c.dpG.t; } });
});
// ── 갬빗 (넷째 바퀴에서 카드와 판을 다시 그림): 땅 가득 카드가 소용돌이로 깔리고 분홍빛이 차오른다. 튕기는 순간 마름모꼴 폭발이 가운데에서 바깥으로 번지며 카드가 차례로 터진다. 부채에서 뽑은 카드와 실제로 꽂힌 카드는 따로 센다 ──
var GB = { pk:'#ff4aa5', rim:'#ff9edb', ink:'#280e31', red:'#d21862', gold:'#ffce60' };
// 흰 앞면의 붉은 마름모와 자줏빛 뒷면. 뒤집히는 도중에도 종이 두께는 남긴다.
function gbArt(k) { return F6.bake('gb_art' + k, 14, 18, 7, 9, function (q) {      // 카드 그림 셋: 0 앞면 · 1 뒷면 · 2 금빛 에이스
  function rr(x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.lineTo(x + w - r, y); q.quadraticCurveTo(x + w, y, x + w, y + r); q.lineTo(x + w, y + h - r); q.quadraticCurveTo(x + w, y + h, x + w - r, y + h); q.lineTo(x + r, y + h); q.quadraticCurveTo(x, y + h, x, y + h - r); q.lineTo(x, y + r); q.quadraticCurveTo(x, y, x + r, y); q.closePath(); }
  function dia(x, y, w, h) { q.beginPath(); q.moveTo(x, y - h); q.quadraticCurveTo(x + w * 0.35, y - h * 0.35, x + w, y); q.quadraticCurveTo(x + w * 0.35, y + h * 0.35, x, y + h); q.quadraticCurveTo(x - w * 0.35, y + h * 0.35, x - w, y); q.quadraticCurveTo(x - w * 0.35, y - h * 0.35, x, y - h); q.fill(); }
  q.shadowColor = k === 2 ? '#ffb040' : '#ff3aa0'; q.shadowBlur = 14; q.fillStyle = GB.ink; rr(-5.1, -7.1, 10.2, 14.2, 1.2); q.fill(); q.shadowBlur = 0; q.fillStyle = k === 2 ? F6.lg(q, -5, -7, 5, 7, [0, '#fff0b0', 0.35, '#e8a830', 0.6, '#ffe08a', 1, '#a86a10']) : GB.pk; rr(-4.7, -6.7, 9.4, 13.4, 1); q.fill();
  if (k === 1) { q.fillStyle = F6.lg(q, -4, -6, 4, 6, [0, '#8a1a6a', 1, '#3a0a34']); rr(-4.1, -6.1, 8.2, 12.2, 0.7); q.fill(); q.save(); q.clip(); q.strokeStyle = '#ff7ac8'; q.lineWidth = 0.28; for (var i = -14; i < 14; i += 1.7) { q.beginPath(); q.moveTo(i, -7); q.lineTo(i + 9, 7); q.moveTo(i + 9, -7); q.lineTo(i, 7); q.stroke(); } q.restore(); q.fillStyle = '#3a0a34'; dia(0, 0, 2.9, 3.9); q.fillStyle = '#ffd0ee'; dia(0, 0, 2, 2.9); q.fillStyle = '#c81a7a'; dia(0, 0, 1.1, 1.7); }
  else { q.fillStyle = F6.lg(q, -4, -6, 4, 6, [0, '#ffffff', 0.55, '#fff4ea', 1, '#e8d0d8']); rr(-4.1, -6.1, 8.2, 12.2, 0.7); q.fill(); q.fillStyle = '#d01858'; dia(-3.1, -4.9, 0.6, 0.85); dia(3.1, 4.9, 0.6, 0.85); if (k === 2) { q.strokeStyle = '#e8b040'; q.lineWidth = 0.3; rr(-3.3, -4, 6.6, 8, 0.5); q.stroke(); q.strokeStyle = '#d01858'; q.lineWidth = 0.22; for (i = 0; i < 12; i++) { var an = i * PI / 6; q.beginPath(); q.moveTo(cos(an) * 2.1, sin(an) * 2.7); q.lineTo(cos(an) * 2.9, sin(an) * 3.6); q.stroke(); } } q.fillStyle = F6.lg(q, -2, -3, 2, 3, [0, '#ff6a8a', 0.45, '#e01a5a', 1, '#8a0a3a']); dia(0, 0, k === 2 ? 2.2 : 2.5, k === 2 ? 2.9 : 3.5); q.fillStyle = '#ffffff99'; dia(-0.6, -0.9, 0.5, 0.9); }
}, 11); }
function gbCard(g, x, y, angle, size, face, ace) { g.save(); g.translate(x, y); g.rotate(angle); g.scale(size * 1.35 * Math.max(0.12, Math.abs(face)), size * 1.35); F6.put(g, gbArt(ace && face > 0 ? 2 : face < 0 ? 1 : 0), 0, 0); g.restore(); }
function gbPins(g,x,y,count,hot) {
  for (var j=0;j<count;j++) {
    var d=j-(count-1)*0.5;
    gbCard(g,x+5*d,y+6+Math.abs(d)*2-hot*2,d*0.52,0.61+hot*0.12,j===0?-1:1,false);
  }
  if (K.G) K.G.glow(g,x,y+5,12+7*hot,GB.pk,0.45+0.5*hot);
}
// 겨눈 칸은 시전 순간에 있고 맞은 대상은 박자 때 정해진다.
X.kind('gb_cards', { ink:true, L:1, draw:function(g,p,f,time,V,x,y) {
  var c=p.ctx, j=p.dealt, q=u01((V.gclk-p.start)/p.gap), b=p.big, still=V.calmN;
  var i,k,w,n,z,a,dx,dy,tx,ty,side,lean=still||V.lite||V.fxK<1;
  if (c.u.dead||c.u.veil||j>=(b?3:2)) return;
  x+=c.dx*8; y-=12;
  for (i in c.hand) {
    w=V.vu[i]; if (w&&!w.gone&&!w.u.dead&&!w.u.veil) gbPins(g,w.x*16+8,w.y*16+8,c.hand[i],still?0:1-out(q));
  }
  n=(b?3:2)-j;
  if (q<0.82) {
    g.save(); g.globalAlpha*=u01((0.82-q)*3);
    for (k=-n;k<=n;k++) {
      a=k*(still?0.28:0.37*out(j?1:q*3));
      gbCard(g,x+sin(a)*16,y+10-cos(a)*16,a,1.07,k%2?-1:1,false);
    }
    g.restore();
  }
  q=u01((q-0.28)/0.72); if (!q||still) return;
  for (k=0;k<c.tiles.length;k++) {
    dx=c.tiles[k][0]*16+8-x; dy=c.tiles[k][1]*16+13-y;
    side=(j%2?-1:1)*(k-1);
    for (i=lean?0:5;i>=0;i--) {
      z=q-i*0.035; if (z<0) continue;
      a=sin(z*PI); tx=x+dx*z+side*12*a; ty=y+dy*z-(15+7*side)*a;
      if (b) { tx+=a*12*cos(z*6+j*2); ty+=a*10*sin(z*6+j*2); }
      if (i) { if (K.G) K.G.glow(g,tx,ty,8-i,i<3?'#ffc0e6':GB.pk,0.9-i*0.14); }
      else gbCard(g,tx,ty,(z*PI*3+side*0.45)*(j%2?-1:1),1.05,cos(z*9),false);
    }
  }
} });
// 살아 있는 첫 예약 하나에만 마지막 카드를 내린다.
function gbLead(c) {
  var list=c.V.skfx, m;
  for (var i=0;i<list.length;i++) {
    m=list[i];
    if (m.k==='gb_charge'&&m.ctx===c&&m.a.breakAt==null&&K.doomPoint(c.V,m)) return m;
  }
}
function gbFlare(g,x,y,r) {
  g.fillStyle=GB.pk; g.fillRect(x-r,y-1,r*2,3);
  g.fillRect(x-r*0.67,y-2,r*1.34,5); g.fillRect(x-r*0.36,y-3,r*0.72,7);
  g.fillStyle=GB.rim; g.fillRect(x-r+2,y-1,r*2-4,3);
  g.fillStyle=W; g.fillRect(x-r-2,y,r*2+4,1);
}
X.kind('gb_fall', { ink:true, L:1, draw:function(g,p,f,time,V) {
  var i,m=gbLead(p.ctx), at=m&&K.doomPoint(V,m);
  // 마지막 박자에서 눌린 종이 끝만 잠깐 남긴다. 폭발은 따로 온 끝 사건에서 그린다.
  if (!at) {
    m=p.floor;
    if (!m||m.a.breakAt!=null||m.mark.v.dead||m.mark.v.veil||V.gclk-m.mark.t>0.1) return;
    at=p.spot;
  }
  var q=u01(1-(m.mark.t-V.gclk)/m.a.seed.dur), still=V.calmN, a=still?0:sin(q*PI*2);
  var x=Math.round(at[0]), y=Math.round(at[1]), r=Math.round(10-5*q);
  g.fillStyle=GB.ink; g.fillRect(x-r,y+6,r*2,2);
  g.fillStyle=GB.gold; g.fillRect(x-r,y+6,2,1); g.fillRect(x+r-2,y+6,2,1);
  if (!still&&!V.lite&&V.fxK>=1) for (i=1;i<16;i++) {
    g.fillStyle=i%3?GB.pk:GB.gold;
    g.fillRect(x+(i%2?1:-1)*(2+i%4),y-4-Math.round(i*3*(1-q)),1,2);
  }
  if (!still&&q>0.86) {
    r=Math.round(6+18*out((q-0.86)/0.14));
    gbFlare(g,x,y+6,r);
    g.fillStyle=GB.gold; g.fillRect(x-r+1,y+3,2,2); g.fillRect(x+r-3,y+3,2,2);
  }
  if (K.G) { K.G.glow(g,x+a*9,y-10-96*(1-q)*(1+0.32*q),52,'#ffb040',0.5); K.G.glow(g,x,y+6,44*q+8,GB.pk,0.7*q,0.5); }
  gbCard(g,x+a*9,y-10-96*(1-q)*(1+0.32*q),a*0.4,3.1-0.7*q,still?1:cos(q*PI*4)*0.96+0.02,true);
} });
X.kind('gb_charge', { ink:true, L:1, draw:function(g,p,f,time,V) {
  var at=K.doomPoint(V,p); if (!at) return;
  var still=V.calmN, x=at[0], y=at[1];
  if (p.a.breakAt==null) {
    var q=u01(1-(p.mark.t-V.gclk)/p.a.seed.dur);
    gbPins(g,x,y,p.ctx.hand[p.tid]||1,still?q:q+0.3*(1-q)*sin(q*PI*6));
    return;
  }
  // 터진 뒤의 그림은 gm_pop 과 gb_field 가 그린다
} });
// 터지는 순간 (적마다): 마름모 섬광과 사방으로 튀는 큰 카드
function gbDia(g, x, y, r, w, col, a) { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'miter'; for (var k = 0; k < 3; k++) { g.strokeStyle = k === 2 ? '#ffffff' : col; g.globalAlpha = a * [0.3, 0.85, 1][k]; g.lineWidth = w * [3, 1.2, 0.4][k]; g.beginPath(); g.moveTo(x, y - r * 0.8); g.lineTo(x + r, y); g.lineTo(x, y + r * 0.8); g.lineTo(x - r, y); g.closePath(); g.stroke(); } g.restore(); }
X.kind('gm_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, k = u01(t / 0.6), a = 1 - k, R = p.big ? 50 : 38, i, n = V.lite ? 4 : 8; y -= 5;
  if (a > 0) { if (t < 0.1) G.glow(g, x, y, R, '#ffffff', (1 - t / 0.1) * 0.7); G.glow(g, x, y, R * (0.8 + 0.5 * k), GB.pk, a * 0.8); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffd0f0'; g.globalAlpha *= a * a * 0.6; var r = R * 0.55 * G.out(k * 2); g.beginPath(); g.moveTo(x, y - r * (1 - k)); g.lineTo(x + r, y); g.lineTo(x, y + r * (1 - k)); g.lineTo(x - r, y); g.fill(); g.restore(); gbDia(g, x, y, R * (0.3 + 1.1 * G.out(k)), 4 * a + 0.6, GB.pk, a); gbDia(g, x, y, R * (0.15 + 0.75 * G.out(k)), 2, '#ffc0ea', a * 0.8); if (!V.lite) G.sparks(g, x, y, k, 6, '#ffd0f0', { n: 12, r: R * 1.5, up: 0.6, len: 9, w: 1.6 }); }
  for (i = 0; i < n; i++) { var z = u01(t / (0.75 + 0.4 * hs(i, 3)) - i * 0.015); if (z <= 0 || z >= 1) continue; var an = i / n * PI * 2 + (p.sd || 0), d = R * (0.3 + 2 * G.out(z)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.62 - 30 * sin(z * PI) * hs(i, 5) + 16 * z * z; g.save(); g.globalAlpha *= 1 - z * z * z; G.glow(g, cx, cy, 11, GB.pk, 0.7 * (1 - z)); gbCard(g, cx, cy, z * 9 * (i % 2 ? 1 : -1) + i, 1 + 0.5 * sin(z * PI), V.calmN ? 1 : cos(z * 13 + i), p.big && i % 3 === 0); g.restore(); }
} });
// 땅 가득 깔리는 카드의 판: 소용돌이로 미끄러져 와 눕고, 빛이 차오르고, 가운데부터 터지며 네모난 탄 자국을 남긴다
X.kind('gb_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var c = p.ctx, t = f * p.dur, v = F6.view(V), C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), n = V.lite ? 22 : p.big ? 54 : 42, sn = c.snapT, s = sn == null ? -1 : V.gclk - sn, dead = s < 0 && t > p.boom + 0.5, i, q, e, an, r, px, py, hot = u01((t - 0.5) / (p.boom - 0.5)), on = G.io(t / 0.35) * (s < 0 ? 1 : 1 - G.io((s - 0.5) / 1.2)), out1 = dead ? 1 - u01((t - p.boom - 0.5) / 0.4) : 1, al = s < 0 ? 1 : 1 - G.io((s - 2) / 1.5), bl;
  if (on * out1 > 0) { g.save(); g.globalAlpha *= on * out1 * 0.55; g.fillStyle = '#2c0828'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); G.glow(g, C[0], C[1], 130, '#c81a80', on * out1 * (0.22 + 0.4 * hot), 0.62); }
  for (i = 0; i < n; i++) { e = (i + 0.7) / n; r = 22 + 112 * Math.sqrt(e) * (0.94 + 0.12 * hs(i, 2)); an = i * 2.39996 + 0.5; q = G.out((t - 0.04 - e * 0.5) / 0.4); if (q <= 0) continue; var tx = C[0] + cos(an) * r, ty = C[1] + 3 + sin(an) * r * 0.64, a1 = an + PI / 2 + (hs(i, 4) - 0.5) * 0.6, w = s - r / 340; px = x + (tx - x) * q + sin(q * PI) * 26 * cos(an + 1.6); py = y + (ty - y) * q + sin(q * PI) * 18 * sin(an + 1.6);
    if (w < 0) { bl = hot * (0.55 + 0.45 * sin(time * (6 + 16 * hot) - r * 0.07)); g.save(); g.globalAlpha *= out1; G.glow(g, px, py, 15, GB.pk, (0.2 + 0.8 * bl), 0.7); g.translate(px, py); g.scale(1, 0.66); gbCard(g, 0, 0, a1 + (1 - q) * 7, 1.15, q < 1 && !V.calmN ? cos((1 - q) * 14) : i % 3 ? 1 : -1, false); if (bl > 0.25) { g.rotate(a1); G.glow(g, 0, 0, 10, '#ffd0f0', (bl - 0.25) * 1.1); } g.restore(); continue; }
    g.save(); g.translate(tx, ty); g.scale(1, 0.66); g.rotate(a1); g.globalAlpha *= al; G.soft(g, 0, 0, 16, '#12040e', 0.85); g.fillStyle = '#16060f'; g.fillRect(-7, -9.6, 14, 19.2); g.globalCompositeOperation = 'lighter'; g.strokeStyle = GB.pk; g.globalAlpha = al * (0.55 + 0.35 * sin(time * 3 + i)); g.lineWidth = 1.3; g.strokeRect(-6.2, -8.8, 12.4, 17.6); g.fillStyle = '#ff5ab0'; g.beginPath(); g.moveTo(0, -4.4); g.lineTo(3.2, 0); g.lineTo(0, 4.4); g.lineTo(-3.2, 0); g.fill(); g.restore();      // 네모난 탄 자국과 식어 가는 마름모
    w /= 0.42; if (w < 1) { G.glow(g, tx, ty - 4, 26 * (0.6 + w), GB.pk, (1 - w) * 0.9); if (w < 0.3) G.glow(g, tx, ty - 4, 14, '#ffffff', (0.3 - w) * 3); gbDia(g, tx, ty - 3, 7 + 22 * G.out(w), 2.4 * (1 - w) + 0.3, '#ff8ad0', 1 - w); } }
  if (s >= 0 && s < 0.9) { q = s / 0.9; gbDia(g, C[0], C[1], 30 + 180 * G.out(q), 9 * (1 - q) + 1, GB.pk, (1 - q)); gbDia(g, C[0], C[1], 12 + 140 * G.out(q), 4 * (1 - q) + 0.6, '#ffe0f6', (1 - q) * 0.8); }
} });
function gbBurst(c,w,a) {
  c.fx('gm_pop',{x:w.x,y:w.y,big:a.big,dur:1.2}); if (K.G) K.G.buzz(c,a.big?[60,30,100]:[40,20,60]);
  if (!c.snapped) {
    c.snapped=true; c.snapT=c.V.gclk; c.sfx('flip').boom('boom'); c.flash('#ffd0f0',0.09).wash(GB.pk,0.07,0.5);
    if (!c.V.calmN) c.shake(a.big?0.5:0.36).stop(a.big?0.1:0.07);
  }
  if (!c.V.calmN) c.light(w.x,w.y,a.big?39:29,GB.pk,a.big?0.82:0.67,0.39);
}
both('gambit', function (big, S, B) {
  var last=B[B.length-1], shots=big?3:2;
  K.reg('gambit', big, { motion: big ? '마지막 한 장으로 판을 뒤집기' : '카드를 꽂아 두고 손가락 튕기기',
    cast:function(c) {
      open(c).castPose(GB.pk).sfx('swoosh');
      K.trackDoom(c,big,'gb_charge',gbBurst);
      c.hand={};
      var to=F6.aims(c,3); c.fx('gb_field',{x:c.ux,y:c.uy,ctx:c,to:to,big:big,boom:big?last:B[1]+2,dur:(big?last:B[1]+2)+3.6});
      c.deck=c.fx('gb_cards',{x:c.ux,y:c.uy,ctx:c,big:big,start:c.V.gclk,gap:B[0],dealt:0,dur:B[shots-1]+0.2});
    },
    beat:function(c,i) {
      var p=c.deck, m, at;
      if (i>=shots) {
        m=c.fall&&gbLead(c);
        if (m) {
          c.fall.floor=m; at=c.fall.spot=K.doomPoint(c.V,m);
          if (!c.V.calmN) c.light(at[0]/16-0.5,at[1]/16-0.2,31,GB.pk,0.8,0.15);
        }
        return;
      }
      if (p&&i+1===shots) p.t=p.dur;
      else if (p) { p.dealt=i+1; p.start=c.V.gclk; p.gap=B[i+1]-B[i]; }
      (c.ids||[]).forEach(function(id) { c.hand[id]=(c.hand[id]||0)+1; });
      if (c.ids&&c.ids.length) c.sfx('flip').shake(0.06);
      if (big&&i===2) c.fall=c.fx('gb_fall',{ctx:c,dur:last-B[i]+0.4});
    },
    cancel:function(c) { if (c.deck) c.deck.t=c.deck.dur; }
  });
});
// ── 사이클롭스 (둘째 마당에서 다시 그림 · 붓은 K.G): 눈가에 붉은 빛이 모이고, 굵은 빛줄기가 부채꼴을 쓸며 땅에 달군 줄을 남긴다. 각성은 끝에 한 줄로 모여 길게 뻗는다 ──
var CY = { r: '#ff2a2a', o: '#ff7a3a', core: '#ffd0c0', dk: '#7a0808', vis: '#c8102a' };
X.kind('cy_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, n = p.at.length, i, cur = -1, tm = G.t(V, time), R = p.len * 16 + 6, hy = y - 9, ch = u01(t / p.at[0] * 1.15);
  for (i = 0; i < n; i++) if (t >= p.at[i] - p.sp) cur = i;
  if (t < p.at[0] - p.sp) { G.orb(g, x + cos(p.a) * 3, hy, 1 + 3 * ch, CY.r, 0.5 + 0.5 * ch); if (!V.lite) G.lines(g, x, hy, 4 + 14 * (1 - ch), 9 + 22 * (1 - ch), 8, 3, CY.core, 0.55 * ch); if (ch > 0.8) G.flare(g, x, hy, 6 + 18 * (ch - 0.8), '#ffffff', (ch - 0.8) / 0.2, 0.2); return; }      // 눈가에 모이는 빛
  var fl = p.line ? -1 : t - p.at[n - 1] - 0.14; if (fl >= 0 && fl < 0.5) { var fw = p.w * 1.5 * (1 - fl / 0.5) * (fl < 0.06 ? fl / 0.06 : 1), fx2 = x + cos(p.a) * 460, fy2 = hy + sin(p.a) * 460; G.beam(g, x + cos(p.a) * 5, hy + sin(p.a) * 5, fx2, fy2, fw * 1.7, CY.o, 0.6 * (1 - fl / 0.5), tm + 2); G.beam(g, x + cos(p.a) * 5, hy + sin(p.a) * 5, fx2, fy2, fw, CY.r, 1 - fl / 0.5, tm); G.flare(g, x + cos(p.a) * 5, hy + sin(p.a) * 5, 14, '#ffffff', 1 - fl / 0.5, tm * 3); return; }      // 끝: 한 줄로 모아 화면 끝까지
  if (cur < 0) return; var q = u01((t - p.at[cur] + p.sp) / (p.sp + 0.08)), last = p.line && cur === n - 1, sw = cur % 2 ? 1 - q : q, an = p.a + (last ? 0 : (G.io(sw) - 0.5) * 1.1), on = t < p.at[cur] + (last ? 0.5 : 0.12) ? 1 : Math.max(0, 1 - (t - p.at[cur] - (last ? 0.5 : 0.12)) / 0.14), w = (last ? p.w * 1.1 : p.w * 0.62) * on * (1 + 0.1 * sin(tm * 50)), LL = last ? 460 : R, ex = x + cos(an) * LL, ey = hy + sin(an) * LL;
  if (on <= 0) return;
  G.beam(g, x + cos(an) * 5, hy + sin(an) * 5, ex, ey, w, CY.r, on, tm); if (last) G.beam(g, x + cos(an) * 5, hy + sin(an) * 5, ex, ey, w * 1.6, CY.o, on * 0.6, tm + 2);
  G.flare(g, x + cos(an) * 5, hy + sin(an) * 5, 9 + 3 * sin(tm * 40), '#ffffff', on * 0.9, tm * 3);
  if (!V.lite) { G.sparks(g, ex, ey, (t * 5) % 1, 3 + Math.floor(t * 5), CY.core, { n: 6, r: 16, up: 0.8, len: 6 }); if (!V.calmN) for (i = 0; i < 3; i++) { var bq = (t * 6 + i / 3) % 1; G.glow(g, x + (ex - x) * bq, hy + (ey - hy) * bq, w * 2.2, '#ffffff', 0.6 * on); } }
  if (last) { var k = u01((t - p.at[cur]) / 0.5); G.ring(g, ex, ey + 6, 8 + 36 * G.out(k), CY.o, (1 - k) * (1 - k), { w: 3 }); G.hit(g, ex, ey, 24, k, CY.r, 5); }
  else { G.glow(g, ex, ey, 10 + 3 * sin(tm * 40), CY.o, 0.8 * on); G.ring(g, ex, ey + 4, 5 + 6 * ((t * 6) % 1), CY.core, 0.6 * on * (1 - (t * 6) % 1), { w: 1.2 }); }
} });
// 땅에 남는 달군 줄: 쓸고 간 부채꼴의 호와 (각성) 가운데의 곧은 골. 천천히 식는다
X.kind('cy_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.6), R = p.len * 16 + 6, i, j, cool = u01((t - p.fin) / 1.6), hot = 1 - cool, tm = G.t(V, time); y += 4;
  g.save(); g.globalAlpha *= a;
  G.ring(g, x, y, 0, CY.r, 0); 
  for (i = 0; i < p.at.length; i++) { var q = u01((t - p.at[i] + p.sp) / (p.sp + 0.08)); if (q <= 0) continue; var lastL = p.line && i === p.at.length - 1, rr = R * (0.45 + 0.27 * (i % 3)), a0 = p.a - 0.55, a1 = p.a + 0.55, s0 = i % 2 ? a1 - (a1 - a0) * q : a0, s1 = i % 2 ? a1 : a0 + (a1 - a0) * q;
    if (lastL) { var L2 = 460 * q; for (j = 1; j <= 12; j++) G.soft(g, x + cos(p.a) * L2 * j / 12, y + sin(p.a) * L2 * j / 12, 10, '#120606', 0.8, 0.7); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = CY.r; g.lineWidth = 5; g.globalAlpha = a * 0.7 * hot; g.beginPath(); g.moveTo(x + cos(p.a) * 8, y + sin(p.a) * 8); g.lineTo(x + cos(p.a) * L2, y + sin(p.a) * L2); g.stroke(); g.strokeStyle = CY.core; g.lineWidth = 1.2; g.stroke(); g.restore(); continue; }
    g.save(); g.fillStyle = '#1a0606'; g.globalAlpha = a * 0.16; g.beginPath(); g.moveTo(x, y); g.arc(x, y, R, s0, s1); g.closePath(); g.fill(); g.globalCompositeOperation = 'lighter'; g.fillStyle = CY.r; g.globalAlpha = a * 0.2 * hot; g.fill(); g.restore();      // 쓸고 간 부채꼴이 달궈져 남는다
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#120606'; g.lineWidth = 3; g.globalAlpha = a * 0.4; g.beginPath(); g.arc(x, y, rr, s0, s1); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = CY.o; g.lineWidth = 2.4; g.globalAlpha = a * 0.75 * hot; g.beginPath(); g.arc(x, y, rr, s0, s1); g.stroke(); g.strokeStyle = CY.core; g.lineWidth = 0.8; g.stroke(); g.restore(); }
  if (!V.lite && t > p.at[0]) G.embers(g, x + cos(p.a) * R * 0.6, y + sin(p.a) * R * 0.6 + 10, R, 30, tm, 7, CY.o, 8, hot * 0.9);
  g.restore();
} });
both('cyclops', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('cyclops', big, { motion: big ? '안경을 벗고 세 번 쓸어 한 줄로' : '안경 옆을 눌러 부채꼴로 쓸기',
    cast: function (c) { open(c).dim(last + 0.8).castPose(CY.r).sfx('charge'); var o = { x: c.ux, y: c.uy, a: c.ang, len: big ? 5 : 4, at: B.slice(), sp: 0.3, line: big, w: big ? 7 : 6.4 };
      c.fx('cy_burn', { x: o.x, y: o.y, a: o.a, len: o.len, at: o.at, sp: o.sp, line: big, fin: last, dur: last + 2.4 }); o.dur = last + 0.7; c.fx('cy_sweep', o); if (K.G) K.G.buzz(c, [12, 100, 12, 100, 16]); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'fire' : 'zap').boom(L ? 'thunderBig' : 'zap').shake(L ? (big ? 0.42 : 0.32) : 0.16).stop(L ? 0.06 : 0.02).light(c.ux + c.dx * 2, c.uy + c.dy * 2, 40, CY.r, 0.6, 0.25); if (G) G.buzz(c, L ? [70, 30, 120] : 26);
      c.hits(function (x, y) { c.burst(x, y - 0.4, [CY.r, CY.core], L ? 6 : 3, { spd: 70, up: 30, life: 0.35, size: 2 }); }, 6); if (L) { c.flash(CY.core, big ? 0.09 : 0.06); if (big) c.wash(CY.r, 0.07, 0.5); else c.at(0.14, function (c2) { c2.boom('thunderBig').shake(0.3).flash(CY.core, 0.06); if (G) G.buzz(c2, [40, 20, 80]); }); } } });
});

// ── 비스트 (둘째 마당에서 다시 그림 · 붓은 K.G): 푸른 공처럼 말려 공중제비로 덮치고, 누른 적 위에서 할퀴는 초승달이 엇갈린다. 끝에는 뒤로 넘으며 둥글게 걷어차고, 책이 펼쳐져 빛난다 ──
var BS = { b: '#3a5ad8', bl: '#8aa8ff', bd: '#16245a', pg: '#f4ecd8', ps: '#b8a888', gl: '#d8e4ff' };
X.kind('bs_pounce', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q0 = follow(V, p), tx = q0[0], ty = q0[1], t = f * p.dur, q = u01(t / p.land), a = fade(f, 0.88), bx = x + (tx - x) * q, by = y - 8 + (ty - y) * q - sin(q * PI) * 36, i, last = p.at[p.at.length - 1];
  if (q < 1) {      // 공중제비: 말린 푸른 공과 꼬리
    for (i = 3; i >= 1; i--) { var pq = Math.max(0, q - i * 0.07); G.glow(g, x + (tx - x) * pq, y - 8 + (ty - y) * pq - sin(pq * PI) * 36, 9, BS.b, 0.25); }
    G.shadow(g, bx, y + 4 + (ty - y) * q, 8, 0.3); G.streak(g, x + (tx - x) * Math.max(0, q - 0.22), y - 8 + (ty - y) * Math.max(0, q - 0.22) - sin(Math.max(0, q - 0.22) * PI) * 36, bx, by, 7, BS.b, 0.7); g.save(); g.translate(bx, by); g.rotate(q * PI * 4); g.scale(1.35, 1.35); g.fillStyle = BS.bd; g.beginPath(); el(g, 0, 0, 10, 10); g.fill(); g.fillStyle = BS.b; g.beginPath(); el(g, 0, 0, 8.6, 8.6); g.fill(); g.fillStyle = BS.bl; g.beginPath(); g.ellipse(-2, -3, 5, 2.6, -0.5, 0, PI * 2); g.fill(); g.strokeStyle = BS.bd; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, 5.4, 0.4, 3.4); g.stroke(); g.restore(); return; }
  var lt = t - p.land; if (lt < 0.4) { var k = lt / 0.4; G.ring(g, tx, ty + 6, 8 + 44 * G.out(k), BS.gl, (1 - k) * (1 - k), { w: 4.4 * (1 - k) + 1 }); G.hit(g, tx, ty - 4, 28, k, BS.bl, 5); G.dust(g, tx, ty + 6, k, 5, 0.7 * (1 - k * k), true); if (!V.lite) G.debris(g, tx, ty + 4, k, 9, '#8a7456', { n: 8, r: 34, h: 24, s: 2.8 }); if (lt < 0.12) G.glow(g, tx, ty - 4, 26, '#ffffff', (1 - lt / 0.12) * 0.6); }      // 덮친 자리
  for (i = 1; i < p.at.length - 1; i++) { var sq = (t - p.at[i]) / 0.24; if (sq < 0 || sq >= 1) continue; var ga = i * 2.2 + 0.4, gk; g.save(); for (gk = -1; gk <= 1; gk++) { var gx = tx - sin(ga) * gk * 7 - cos(ga) * 26, gy = ty - 6 + cos(ga) * gk * 6 - sin(ga) * 20; wvGash(g, gx, gy, gx + cos(ga) * 52, gy + sin(ga) * 40, G.out(sq * 3), 3.6, [BS.bd, BS.bl, '#ffffff'], sq < 0.5 ? 1 : (1 - sq) * 2); } g.restore(); G.glow(g, tx, ty - 6, 22, BS.bl, (1 - sq) * 0.4); if (!V.lite) G.sparks(g, tx, ty - 6, sq, i + 3, BS.gl, { n: 4, r: 15, up: 0.4, len: 5 }); }      // 할퀴는 초승달
  var fq = (t - last) / 0.5; if (fq > 0 && fq < 1) { G.slash(g, tx, ty - 2, -PI / 2, 34, fq, BS.bl, { arc: 6.1, w: 0.3, dir: 1, sq: 0.6, stay: 0.3 }); G.slash(g, tx, ty - 2, -PI / 2, 26, u01(fq * 1.1 - 0.05), '#ffffff', { arc: 6.1, w: 0.14, dir: 1, sq: 0.6, stay: 0.3 }); G.hit(g, tx, ty - 4, 30, fq, BS.gl, 7); G.ring(g, tx, ty + 6, 12 + 48 * G.out(fq), BS.gl, (1 - fq) * (1 - fq), { w: 4.4 * (1 - fq) + 1 }); G.dust(g, tx, ty + 6, fq, 15, 0.6 * (1 - fq * fq), false); if (fq < 0.25) G.glow(g, tx, ty - 4, 32, '#ffffff', (1 - fq / 0.25) * 0.6); if (!V.lite) G.debris(g, tx, ty + 4, fq, 7, '#8a7456', { n: 7, r: 34, h: 22, s: 2.6 }); }      // 둥글게 걷어차기
  if (t > last + 0.2 && p.book) { var bq = u01((t - last - 0.2) / 0.3), fl = V.calmN ? 0.3 : sin(time * 12) * 0.5, ba = a * bq, bxx = tx + 16, byy = ty - 30 - 6 * bq;      // 펼친 책: 그늘 · 종이 · 밝은 쪽, 글줄은 점으로
    G.glow(g, bxx, byy + 3, 14, '#fff2c0', 0.6 * ba); g.save(); g.globalAlpha *= ba; frame(g, bxx, byy, 0, function () { g.fillStyle = BS.bd; poly(g, [0, -1, -10.4, -4 + fl * 4, -10.4, 7.4, 0, 9.4]); poly(g, [0, -1, 10.4, -4 - fl * 4, 10.4, 7.4, 0, 9.4]); g.fillStyle = BS.ps; poly(g, [0, 0, -9, -3 + fl * 4, -9, 6, 0, 8]); g.fillStyle = BS.pg; poly(g, [0, 0, 9, -3 - fl * 4, 9, 6, 0, 8]); poly(g, [-0.6, 0.4, -8.4, -2.4 + fl * 4, -8.4, 2, -0.6, 4]); g.fillStyle = BS.bd; g.fillRect(-0.6, 0, 1.2, 8); g.fillStyle = '#8a7a5a'; for (var j = 0; j < 3; j++) { g.fillRect(2, 1.4 + j * 2, 5.4, 0.6); g.fillRect(-7.6, 1.4 + j * 2, 5.4, 0.6); } }); g.restore();
    if (!V.lite) G.embers(g, bxx, byy + 6, 16, 18, G.t(V, time) * 1.4, 5, '#fff2c0', 4, ba); }
} });
both('beast', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('beast', big, { motion: big ? '덮쳐 누르고 몰아친 뒤 책을 펴기' : '공중제비로 덮쳐 깔고 앉기',
    cast: function (c) { open(c).dim(last + 0.7).castPose(BS.b).pose('hop', B[0], 4).sfx('swoosh'); var t = tgt(c); c.fx('bs_pounce', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, land: B[0], at: B.slice(), big: big, book: 1, dur: last + 1.5 }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; if (!L) { c.sfx(i ? 'punch' : 'slam').shake(i ? 0.12 : 0.28).stop(i ? 0.015 : 0.05); if (G) G.buzz(c, i ? 16 : [40, 20, 50]); c.burst(t.x, t.y - 0.4, [BS.b, BS.gl], 3, { spd: 60, up: 30, life: 0.3, size: 2 }); return; }
      c.boom('slam').boom('quakeHit').shake(big ? 0.42 : 0.32).stop(0.06).flash(BS.gl, 0.06).light(t.x, t.y, 40, BS.bl, 0.7, 0.3); if (G) G.buzz(c, [70, 30, 100]); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 26, n: 7, c: BS.bd, dur: 2 }); c.burst(t.x, t.y, [BS.b, BS.gl, BS.pg], 10, { spd: 80, up: 40, life: 0.5, size: 3 }); } });
});

// ── 나이트크롤러 (둘째 마당에서 다시 그림 · 붓은 K.G): 펑 하고 터지는 세 겹 보랏빛 연기와 불티, 나타난 자리의 초승달 발차기. 각성의 끝은 하늘에서 내리꽂힌다 ──
var KC = { v: '#7a3ad8', vd: '#2a145a', sm: '#b89ae8', hi: '#e8d8ff', tail: '#1a1438', red: '#ff5a7a' };
X.kind('kc_bamf', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), x = q[0], y = q[1] - 6, e = G.out(f * 4), a = f < 0.35 ? 1 : (1 - f) / 0.65, i, R = (p.big ? 21 : 16) * e, t = f * p.dur;
  if (f < 0.18) { G.glow(g, x, y, R * 2.4, KC.hi, (1 - f / 0.18) * 0.8); G.ring(g, x, y + 8, 4 + 26 * G.out(f / 0.18), KC.sm, 1 - f / 0.18, { w: 2 }); }
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + p.sd, r = R * (0.6 + 0.3 * hs(i, p.sd * 7)), px = x + cos(an) * r * 1.2, py = y + sin(an) * r * 0.8 - f * 9; g.globalAlpha = a * 0.85; g.fillStyle = KC.vd; g.beginPath(); el(g, px, py + r * 0.14, r * 0.72, r * 0.6); g.fill(); g.fillStyle = KC.v; g.beginPath(); el(g, px, py, r * 0.64, r * 0.52); g.fill(); g.globalAlpha = a * 0.7; g.fillStyle = KC.sm; g.beginPath(); el(g, px - r * 0.16, py - r * 0.16, r * 0.36, r * 0.26); g.fill(); }      // 세 겹 연기
  if (f < 0.4) { g.globalAlpha = 1 - f / 0.4; g.strokeStyle = KC.tail; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 4, y + 4); g.bezierCurveTo(x - 14, y + 8, x - 17, y - 8, x - 8, y - 10); g.stroke(); g.fillStyle = KC.tail; poly(g, [x - 8, y - 10, x - 3.4, y - 14.4, x - 3.6, y - 6.6]); }      // 사라지는 꼬리 (끝이 화살촉)
  g.restore();
  if (!V.lite) G.sparks(g, x, y, f, p.sd + 3, KC.red, { n: 5, r: R * 1.8, up: 0.5, len: 4 });
  if (p.kick && t > 0.05 && t < 0.4) { var kq = (t - 0.05) / 0.35; G.slash(g, x, y, p.an, 20, kq, KC.hi, { arc: 2.8, w: 0.36, dir: p.sd % 2 ? 1 : -1 }); G.slash(g, x, y, p.an, 15, u01(kq * 1.1 - 0.06), KC.red, { arc: 2.2, w: 0.2, dir: p.sd % 2 ? 1 : -1 }); }      // 나타나며 걷어찬다
  if (p.from) { var lq = u01(f * 5); var la = lq < 1 ? 1 : Math.max(0, 1 - (f - 0.2) / 0.5); if (la > 0) { G.streak(g, p.from[0] * 16 + 8, p.from[1] * 16 + 2, p.from[0] * 16 + 8 + (x - p.from[0] * 16 - 8) * lq, p.from[1] * 16 + 2 + (y - p.from[1] * 16 - 2) * lq, 3.4, KC.v, la * 0.7); G.streak(g, p.from[0] * 16 + 8, p.from[1] * 16 + 2, p.from[0] * 16 + 8 + (x - p.from[0] * 16 - 8) * lq, p.from[1] * 16 + 2 + (y - p.from[1] * 16 - 2) * lq, 1, KC.hi, la); } }
} });
X.kind('kc_drop', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 하늘에서 내리꽂는 한 줄과 터지는 자리
  var G = K.G; if (!G) return; var q = follow(V, p), x = q[0], y = q[1] + 2, t = f * p.dur, d = u01(t / 0.1);
  var top = Math.max(y - 100, V.cam.y + 60 / (V.k || 2)); if (t < 0.22) G.streak(g, x, top, x, top + (y - 4 - top) * d * d, 6, KC.v, 1 - u01((t - 0.1) / 0.12));
  G.soft(g, x, y + 4, 24, '#120a1e', 0.65 * u01((t - 0.1) * 10) * (1 - f * f), 0.6); var R0 = p.sm ? 0.78 : 1, h = (t - 0.1) / 0.7; if (h > 0 && h < 1) { if (h < 0.2) G.glow(g, x, y - 4, 36 * R0, '#ffffff', (1 - h / 0.2) * 0.6); G.hit(g, x, y - 4, 28 * R0, h, KC.v, 5); G.pillar(g, x, y + 4, 12 * (1 - h), Math.max(70, y + 4 - top) * R0 * G.out(h * 2), KC.v, (1 - h) * 0.8); G.pillar(g, x, y + 4, 4 * (1 - h), Math.max(66, y - top) * R0 * G.out(h * 2), KC.hi, (1 - h) * 0.9); G.ring(g, x, y + 4, 10 + 44 * G.out(h), KC.sm, (1 - h) * (1 - h), { w: 4 * (1 - h) + 1 }); G.dust(g, x, y + 2, h, 7, 0.7 * (1 - h * h), false, ['#1c1030', '#4a2a8a', '#9a7ad8']); if (!V.lite) { G.sparks(g, x, y - 4, h, 9, KC.red, { n: 12, r: 40, up: 0.7, len: 7 }); G.debris(g, x, y + 2, h, 11, '#5a4a6a', { n: 7, r: 30, h: 22, s: 2.6 }); } }
} });
both('kurt', function (big, S, B) {
  K.reg('kurt', big, { motion: big ? '펑, 펑, 펑 사라지며 붙잡아 떨어뜨리기' : '펑 하고 사라져 적 사이에 나타나기',
    cast: function (c) { open(c).dim(B[B.length - 1] + 0.6).castPose(KC.v).pose('sink', 0.15, 2).sfx('blink'); c.fx('kc_bamf', { lx: c.ux, ly: c.uy, big: big, sd: 1, dur: 0.8 }); c.kp = [c.ux, c.uy]; if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G, n = 0; c.hits(function (x, y, k, u) { if (n < 3 && (k % B.length === i % B.length || L)) { n++; c.fx('kc_bamf', { tid: u && u.id, lx: x, ly: y, big: big && L, sd: 2 + i + k, kick: 1, an: k * 2.1 + i, from: c.kp, dur: 0.9 }); c.kp = [x, y]; } }, 5);
      if (L) { var t = tgt(c); c.fx('kc_drop', { tid: t.id, lx: t.x, ly: t.y, sm: !big, dur: 2 }); c.boom('slam').boom('quakeHit').flash(KC.hi, big ? 0.08 : 0.06); if (big) c.wash(KC.v, 0.06, 0.4); }
      c.sfx('blink').sfx(L ? 'kick' : 'punch').shake(L ? (big ? 0.42 : 0.3) : 0.16).stop(L ? 0.06 : 0.02); if (G) G.buzz(c, L ? [60, 30, 100] : 26); } });
});

// ── 프로페서 X (넷째 바퀴에서 다시 그림): 발밑에서 생각의 가지가 땅을 타고 화면 끝까지 뻗고, 박자마다 먼 곳의 빛이 가지를 따라 가운데로 모였다가 아군에게 간다. 각성은 수많은 마음의 빛이 둥근 공이 되어 돌다가 큰 별 하나로 모이고, 다시 아군에게 내려앉는다 ──
var PX = { b: '#5ab8ff', bd: '#12386e', w: '#e6f6ff' };
// 가지의 길: 큰 가지 열에서 잔가지가 갈라진다. 점마다 [x, y, 가운데에서 잰 길이]
function pxTree() { if (pxTree.T) return pxTree.T; var T = [], i; function grow(x, y, an, len, d, L, sd) { var P = [[x, y, d]], n = L ? 5 : 9, j; for (j = 1; j <= n; j++) { an += (hs(sd * 13 + j, 3) - 0.5) * 0.62; x += cos(an) * len / n; y += sin(an) * len / n * 0.72; d += len / n; P.push([x, y, d]); if (L < 2 && (L ? j === 2 || j === 3 : j === 3 || j === 5 || j === 7)) grow(x, y, an + (hs(sd + j, 5) < 0.5 ? -1 : 1) * (0.5 + 0.5 * hs(sd + j, 6)), len * (L ? 0.42 : 0.4), d, L + 1, sd * 3 + j * 7); } T.push({ p: P, L: L }); }
  for (i = 0; i < 9; i++) grow(0, 0, (i + hs(i, 1) * 0.6) / 9 * PI * 2, 150 + 50 * hs(i, 2), 0, 0, i + 2); T.sort(function (a, b) { return a.L - b.L; }); return (pxTree.T = T); }
function pxRoots() { return F6.bake('px_roots', 420, 310, 210, 155, function (q) {      // 가지를 구운 그림: 옅은 번짐, 푸른 몸, 흰 심과 마디의 구슬
  var T = pxTree(), k, W0 = [[9, '#2a7ae0', 0.16], [3.4, '#4aa8ff', 0.62], [1, '#eaf8ff', 0.95]]; q.globalCompositeOperation = 'lighter';
  for (k = 0; k < 3; k++) T.forEach(function (b) { var j, P = b.p; for (j = 1; j < P.length; j++) { var w = (1 - P[j][2] / 290) * [1.3, 0.8, 0.5][b.L]; q.strokeStyle = W0[k][1]; q.globalAlpha = W0[k][2] * Math.min(1, w + 0.25); q.lineWidth = W0[k][0] * Math.max(0.28, w); q.beginPath(); q.moveTo(P[j - 1][0], P[j - 1][1]); q.lineTo(P[j][0], P[j][1]); q.stroke(); } });
  T.forEach(function (b) { var e = b.p[b.p.length - 1], r = [4.4, 3, 2][b.L]; q.globalAlpha = 1; q.fillStyle = F6.rg(q, e[0], e[1], 0, r * 2.4, [0, '#ffffff', 0.3, '#9ad8ff', 1, '#3a90ff00']); q.fillRect(e[0] - 11, e[1] - 11, 22, 22); });
}, 2.5); }
function pxHalo() { return F6.bake('px_halo', 48, 48, 24, 24, function (q) {      // 머리 둘레의 생각 고리: 끊긴 호 셋과 눈금
  var i, k; for (k = 0; k < 2; k++) { q.strokeStyle = k ? '#ffffff' : PX.b; q.globalAlpha = k ? 1 : 0.6; if (!k) { q.shadowColor = PX.b; q.shadowBlur = 9; } else q.shadowBlur = 0; for (i = 0; i < 3; i++) { q.lineWidth = k ? 1.1 : 3.4; q.beginPath(); q.arc(0, 0, 19, i * 2.09, i * 2.09 + 1.5); q.stroke(); q.lineWidth = k ? 0.8 : 2; q.beginPath(); q.arc(0, 0, 14.4, i * 2.09 + 1, i * 2.09 + 2.1); q.stroke(); } for (i = 0; i < 12; i++) { var a = i * PI / 6; q.lineWidth = k ? 0.8 : 1.6; q.beginPath(); q.moveTo(cos(a) * 21, sin(a) * 21); q.lineTo(cos(a) * 22.6, sin(a) * 22.6); q.stroke(); } }
}, 4); }
function pxStar() { return F6.bake('px_star', 200, 200, 100, 100, function (q) {      // 모인 별: 길고 짧은 빛살 열여섯, 겹친 테, 흰 속
  var i, an, L; q.globalCompositeOperation = 'lighter'; q.fillStyle = F6.rg(q, 0, 0, 0, 98, [0, '#bfe8ffdd', 0.22, '#5ab8ff88', 0.55, '#2a6ae033', 1, '#1a4ac000']); q.fillRect(-100, -100, 200, 200);
  for (i = 0; i < 16; i++) { an = i * PI / 8; L = i % 4 === 0 ? 96 : i % 2 === 0 ? 62 : 38; var w = i % 4 === 0 ? 5.4 : 3.4; q.save(); q.rotate(an); q.fillStyle = F6.lg(q, 0, 0, L, 0, [0, '#ffffff', 0.3, '#d8f2ff', 1, '#5ab8ff00']); q.beginPath(); q.moveTo(0, -w); q.quadraticCurveTo(L * 0.2, -w * 0.25, L, 0); q.quadraticCurveTo(L * 0.2, w * 0.25, 0, w); q.fill(); q.restore(); }
  q.strokeStyle = '#e6f6ff'; q.globalAlpha = 0.6; q.lineWidth = 1; [26, 34, 50].forEach(function (r, k) { q.globalAlpha = 0.7 - k * 0.2; q.beginPath(); q.arc(0, 0, r, k, k + 5); q.stroke(); }); q.globalAlpha = 1; q.fillStyle = F6.rg(q, 0, 0, 0, 22, [0, '#ffffff', 0.5, '#f4fbff', 1, '#bfe8ff00']); q.beginPath(); q.arc(0, 0, 22, 0, PI * 2); q.fill();
}, 2); }
X.kind('px_wave', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 푸른 밤빛과 뻗어 가는 가지, 가지를 타고 모이는 빛
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, i, j, k, q, R = pxRoots(), on = G.io(t / 0.35) * (1 - G.io((t - last - 0.4) / 1.5)), al = 1 - G.io((t - last - 1.6) / (p.dur - last - 1.6)), T = pxTree(), gr = G.out(t / 0.55), tm = G.t(V, time), pu = 0; y += 6; if (!p.o) p.o = [x, y]; x = p.o[0]; y = p.o[1];
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.62; g.fillStyle = '#08183c'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); G.glow(g, x, y, 130, '#1a5ac8', on * 0.5, 0.72); }
  for (i = 0; i < p.at.length; i++) pu = Math.max(pu, 1 - Math.abs(t - p.at[i]) / 0.25);
  g.save(); if (gr < 1) { g.beginPath(); g.ellipse(x, y, 215 * gr, 158 * gr, 0, 0, PI * 2); g.clip(); } F6.put(g, R, x, y, 0, 1, 1, al * (0.62 + 0.38 * Math.max(0, pu)) * (1 - 0.35 * G.io((t - last) / 1.5)), true); g.restore(); if (gr < 1) G.ring(g, x, y, 215 * gr, PX.w, 1 - gr, { w: 2.4, sq: 0.72 });
  for (i = 0; i < p.at.length; i++) { q = (t - p.at[i] + 0.42) / 0.42; if (q <= 0 || q >= 1) continue; q = q * q; for (k = 0; k < T.length; k += V.lite ? 3 : 1) { var P = T[k].p, d = (1 - q) * 215, a = P[0][2], b = P[P.length - 1][2]; if (d < a || d > b) continue; j = (d - a) / (b - a) * (P.length - 1); var m = Math.min(P.length - 2, Math.floor(j)), e = j - m, px = P[m][0] + (P[m + 1][0] - P[m][0]) * e, py = P[m][1] + (P[m + 1][1] - P[m][1]) * e; G.glow(g, x + px, y + py, 9, PX.b, 1); G.glow(g, x + px, y + py, 4, '#ffffff', 1); } }      // 박자에 맞춰 가운데로 모인다
  if (!V.lite) for (i = 0; i < 16; i++) { k = (tm * 0.3 + hs(i, 2)) % 1; var B = T[(i * 7) % T.length].p, E = B[B.length - 1]; G.glow(g, x + E[0], y + E[1] - k * 22, 3.4, i % 3 ? PX.b : PX.w, al * gr * sin(PI * k) * 0.9); }
} });
X.kind('px_net', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, i, k, m, q, e, tm = G.t(V, time), H = pxHalo(), a = Math.min(1, t * 5) * (1 - G.io((t - last - 1.5) / 0.9)), P = [], hx = x, hy = y - 17, cx, cy, sz, z;
  p.to.forEach(function (id) { var w = F6.pos(V, p, id); if (w) P.push(w); });
  G.glow(g, hx, y - 6, 20, PX.b, 0.5 * a);
  P.forEach(function (w, n) { var me = Math.abs(w[0] - x) < 3 && Math.abs(w[1] - y) < 6, on = u01((t - 0.15 - n * 0.06) / 0.25), pl = 0; for (i = 0; i < p.at.length; i++) { q = t - p.at[i]; if (q >= 0 && q < 0.5) pl = 1 - q / 0.5; }
    g.save(); g.translate(w[0], w[1] - 7); g.scale(1, 0.42); g.rotate(tm * 1.8 + n); F6.put(g, H, 0, 0, 0, (0.62 + 0.3 * pl) * G.back(on), null, a * on * 0.75, true); g.restore(); if (pl > 0) { G.glow(g, w[0], w[1] + 2, 18, PX.b, pl * 0.4, 0.5); q = 1 - pl; for (k = 0; k < 2; k++) G.streak(g, w[0] - 9 + k * 18, w[1] + 2 - 20 * q, w[0] - 9 + k * 18, w[1] - 8 - 26 * q - (k % 2) * 5, 0.8, PX.b, pl * 0.8); }
    if (!me) for (k = 0; k < 2; k++) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = k ? PX.w : PX.b; g.lineWidth = k ? 1 : 3.6; g.globalAlpha *= a * on * (k ? 0.95 : 0.35); g.beginPath(); g.moveTo(x, y - 8); g.quadraticCurveTo((x + w[0]) / 2, Math.min(y, w[1]) - 34 - 4 * sin(tm * 2 + n), x + (w[0] - x) * on, y - 8 + (w[1] - y) * on); g.stroke(); g.restore(); if (k && on >= 1) { z = (t * 1.3 + n * 0.4) % 1; e = 1 - z; G.orb(g, e * e * x + 2 * e * z * (x + w[0]) / 2 + z * z * w[0], e * e * (y - 8) + 2 * e * z * (Math.min(y, w[1]) - 34) + z * z * (w[1] - 8), 2, PX.b, a); } } });      // 생각의 줄과 그 위를 오가는 빛
  if (!p.star) { q = (t - last) / 0.9; if (q > 0 && q < 1) { for (i = 0; i < 3; i++) { e = u01(q * 1.3 - i * 0.14); if (e > 0 && e < 1) G.ring(g, x, y + 4, 12 + 150 * G.out(e), i % 2 ? PX.w : PX.b, (1 - e) * (1 - e), { w: 6 * (1 - e) + 0.8, sq: 0.7 }); } F6.put(g, pxStar(), x, y - 8, q * 0.5, (0.34 + 0.5 * G.out(q)), null, (1 - q) * (1 - q), true); } return; }
  // 각성: 마음의 빛 백여 개가 둥근 공으로 떠올라 돌고(발밑에서 모여) 별이 되었다가 흩어진다
  cx = (v.x0 + v.x1) / 2 * 0.35 + x * 0.65; cy = Math.max(v.top + 74, y - 88); var n = V.lite ? 50 : 120, up = G.io((t - 0.1) / 0.6), cl = G.io((t - (last - 0.38)) / 0.36), R0 = 62, fall = u01((t - last - 0.25) / 0.75); q = t - last;
  if (q < 0.25) { z = up * (1 - cl); if (z > 0) { G.glow(g, cx, cy, R0 * 1.6, '#1a5ac8', 0.5 * z); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = PX.b; g.lineWidth = 0.9; g.globalAlpha *= 0.5 * z; for (i = 0; i < 5; i++) { g.beginPath(); g.ellipse(cx, cy, Math.max(0.1, R0 * Math.abs(cos(tm * 0.9 + i * PI / 5))), R0, 0, 0, PI * 2); g.stroke(); } for (i = -2; i <= 2; i++) { var ry = i / 3 * R0, rr = Math.sqrt(R0 * R0 - ry * ry); g.beginPath(); g.ellipse(cx, cy + ry, rr, rr * 0.16, 0, 0, PI * 2); g.stroke(); } g.restore(); }
    for (i = 0; i < n; i++) { var h = 1 - 2 * (i + 0.5) / n, lo = i * 2.39996 + tm * 0.9, r1 = Math.sqrt(1 - h * h), sx = cos(lo) * r1, sd = sin(lo) * r1, fx0 = x + (hs(i, 2) - 0.5) * 260, fy0 = y + (hs(i, 3) - 0.5) * 190, u0 = G.io((t - 0.05 - hs(i, 4) * 0.25) / 0.55), px = fx0 + (cx + sx * R0 * (1 - cl) - fx0) * u0, py = fy0 + (cy + h * R0 * (1 - cl) + sd * 9 - fy0) * u0; G.glow(g, px, py, (sd > 0 ? 4.2 : 2.6) * (i % 9 === 0 ? 1.7 : 1), i % 9 === 0 ? '#ffd88a' : i % 3 ? PX.b : PX.w, Math.min(1, t * 5) * (0.55 + 0.4 * sd)); } }
  sz = q < 0 ? G.back(cl) * 0.42 : (0.42 + 0.5 * G.out(q / 0.25)) * (1 - G.io((q - 0.2) / 0.6)); if (cl > 0 && sz > 0.01) { F6.put(g, pxStar(), cx, cy, tm * 0.35, sz, null, 1, true); G.glow(g, cx, cy, 130 * sz, PX.b, 0.6); }
  if (q > 0) { e = u01(q / 0.8); G.ring(g, cx, cy, 20 + 150 * G.out(e), PX.w, (1 - e) * (1 - e), { w: 5 * (1 - e) + 0.8, sq: 1 }); P.forEach(function (w, m0) { for (k = 0; k < 7; k++) { z = u01((q - 0.1 - k * 0.06) / 0.55); if (z <= 0 || z >= 1) continue; e = z * z; var ox = (hs(k + m0 * 9, 5) - 0.5) * 80 * sin(PI * z), px = cx + (w[0] - cx) * e + ox, py = cy + (w[1] - 8 - cy) * e; G.orb(g, px, py, 1.7, k % 3 ? PX.b : '#ffd88a', 1); G.streak(g, px - ox * 0.12 - (w[0] - cx) * 0.1, py - 14, px, py, 0.8, PX.b, 0.8); } z = u01((q - 0.5) / 1.1); if (z > 0 && z < 1) { G.ring(g, w[0], w[1] + 1, 6 + 20 * G.out(z), PX.w, 1 - z, { w: 2.4 }); G.glow(g, w[0], w[1] + 2, 24, PX.b, (1 - z) * 0.6, 0.5); } }); }
} });
X.kind('px_link', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, t = follow(V, p), a = f < 0.9 ? 0.75 : (1 - f) / 0.1 * 0.75; if (!G) return; g.save(); g.translate(t[0], t[1] + 3); g.scale(1, 0.42); g.rotate(G.t(V, time) * 1.4); F6.put(g, pxHalo(), 0, 0, 0, 0.5, null, a, true); g.restore(); } });
both('profx', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('profx', big, { motion: big ? '마음의 빛을 큰 별로 모으기' : '생각의 가지로 아군을 잇기',
    cast: function (c) { open(c).castPose(PX.b).sfx('holy').sfx('runeTick'); var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); }
      c.fx('px_wave', { x: c.ux, y: c.uy, at: B.slice(), last: last, dur: last + 4 }); c.fx('px_net', { x: c.ux, y: c.uy, to: to, star: big, at: B.slice(), last: last, dur: last + 2.5 }); if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { c.sfx(i ? 'heal' : 'cle_pulse'); if (K.G) K.G.buzz(c, L ? [30, 30, 60] : 12); if (L) c.sfx('shield').boom('starFall').flash(PX.w, 0.08).wash(PX.b, 0.06, 0.6).shake(0.16); } });
});
// ── 매그니토 (넷째 바퀴에서 다시 그림): 땅의 쇳가루가 자석의 줄무늬를 따라 곤두서고, 칼과 방패, 톱니와 쇠기둥이 땅에서 뽑혀 머리 위를 크게 돈다. 쇠가 비명을 지르며 한 덩이로 뭉쳐 떨어지고, 부서진 쇳조각이 사방의 땅에 꽂힌다. 각성은 고리가 둘이고 네 번 죄어든다 ──
var MG = { r: '#e03a4a', v: '#b06aff', d: '#3a1470', st: '#aab2c0' };
function mgPart(k) { return F6.bake('mg_part' + k, 64, 64, 32, 32, function (q) {      // 쇠붙이 여섯: 0 ㄷ자 쇠기둥 · 1 톱니 · 2 방패 · 3 칼 · 4 사슬 · 5 찢긴 철판
  var i, a, L = function (x0, y0, x1, y1) { return F6.lg(q, x0, y0, x1, y1, [0, '#f4f8ff', 0.3, '#b4bece', 0.55, '#737e92', 1, '#2e3442']); }; q.strokeStyle = '#10121a'; q.lineWidth = 1.6; function P(p, c) { q.beginPath(); for (i = 0; i < p.length; i += 2) q[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); q.closePath(); q.fillStyle = c; q.fill(); q.stroke(); }
  if (k === 0) { P([-28, -8, 26, -12, 28, -6, -26, -2], L(0, -12, 0, -2)); P([-26, -2, 28, -6, 28, 2, -26, 6], '#4a5264'); P([-26, 6, 28, 2, 29, 8, -25, 12], L(0, 2, 0, 12)); q.fillStyle = '#8a3a20'; for (i = 0; i < 5; i++) { q.beginPath(); q.arc(-20 + i * 11, -5.6 - i * 0.8, 1.6, 0, PI * 2); q.fill(); } }
  else if (k === 1) { q.beginPath(); for (i = 0; i < 40; i++) { a = i / 40 * PI * 2; var r = i % 4 < 2 ? 25 : 19.5; q.lineTo(cos(a) * r, sin(a) * r); } q.closePath(); q.moveTo(8, 0); q.arc(0, 0, 8, 0, PI * 2, true); q.fillStyle = L(-20, -22, 20, 22); q.fill('evenodd'); q.stroke(); q.strokeStyle = '#4a5264'; q.lineWidth = 2; q.beginPath(); q.arc(0, 0, 14, 0, PI * 2); q.stroke(); }
  else if (k === 2) { q.beginPath(); q.arc(0, 0, 24, 0, PI * 2); q.fillStyle = L(-18, -20, 18, 20); q.fill(); q.stroke(); q.beginPath(); q.arc(0, 0, 18, 0, PI * 2); q.fillStyle = F6.lg(q, -14, -14, 14, 14, [0, '#d8525a', 1, '#5a1220']); q.fill(); q.stroke(); q.beginPath(); q.arc(0, 0, 7, 0, PI * 2); q.fillStyle = F6.rg(q, -2, -2, 0, 8, [0, '#ffffff', 0.5, '#a8b2c4', 1, '#3a4252']); q.fill(); q.stroke(); q.fillStyle = '#e8eef8'; for (i = 0; i < 8; i++) { a = i * PI / 4; q.beginPath(); q.arc(cos(a) * 21, sin(a) * 21, 1.3, 0, PI * 2); q.fill(); } }
  else if (k === 3) { P([-10, -3.4, 24, -3.4, 31, 0, 24, 3.4, -10, 3.4], F6.lg(q, 0, -3.4, 0, 3.4, [0, '#ffffff', 0.49, '#d8e2f0', 0.51, '#8490a6', 1, '#4a556a'])); P([-13, -10, -9.6, -10, -9.6, 10, -13, 10], '#c8963a'); P([-27, -2.2, -13, -2.2, -13, 2.2, -27, 2.2], '#5a2c1c'); }
  else if (k === 4) { for (i = -2; i <= 2; i++) { q.save(); q.translate(i * 11, 4 * sin(i * 1.4)); q.rotate(i * 0.3); q.strokeStyle = '#10121a'; q.lineWidth = 6; q.beginPath(); q.ellipse(0, 0, 7.4, i % 2 ? 2.4 : 5, 0, 0, PI * 2); q.stroke(); q.strokeStyle = i % 2 ? '#8490a6' : '#c8d2e2'; q.lineWidth = 3.2; q.stroke(); q.restore(); } }
  else { P([-26, -10, -8, -20, 12, -16, 26, -6, 18, 4, 24, 14, 4, 18, -6, 10, -20, 16, -18, 2], L(-20, -20, 18, 18)); q.strokeStyle = '#ffffff90'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(-20, -8); q.lineTo(-7, -16); q.lineTo(11, -13); q.stroke(); q.strokeStyle = '#3a4252'; q.beginPath(); q.moveTo(-12, 4); q.lineTo(4, -4); q.lineTo(14, 4); q.stroke(); }
}, 2.6); }
function mgMass() { return F6.bake('mg_mass', 120, 120, 60, 60, function (q) {      // 뭉친 쇳덩이: 조각이 박힌 공
  var i, a, r; for (i = 0; i < 20; i++) { a = i * 2.4; r = 24 + 14 * hs(i, 2); var S = mgPart([3, 0, 5, 3, 0][i % 5]); q.save(); q.translate(cos(a) * r, sin(a) * r); q.rotate(a + (hs(i, 4) - 0.5) * 0.7); q.drawImage(S.c, -24, -24, 48, 48); q.restore(); } q.fillStyle = F6.rg(q, -12, -14, 2, 42, [0, '#f4f8ff', 0.25, '#aab4c6', 0.6, '#5a6478', 1, '#1a1e2a']); q.beginPath(); q.arc(0, 0, 36, 0, PI * 2); q.fill(); q.strokeStyle = '#10121a'; q.lineWidth = 1.6; q.stroke(); q.save(); q.beginPath(); q.arc(0, 0, 35.4, 0, PI * 2); q.clip(); for (i = 0; i < 15; i++) { S = mgPart([5, 2, 1, 5, 0, 4][i % 6]); a = i * 2.4; r = 7 + 27 * Math.sqrt(hs(i, 7)); q.save(); q.translate(cos(a) * r, sin(a) * r); q.rotate(i * 1.7); q.drawImage(S.c, -16, -16, 32, 32); q.restore(); } q.fillStyle = F6.rg(q, -14, -16, 6, 54, [0, '#ffffff38', 0.4, '#00000000', 1, '#0a0414c8']); q.fillRect(-40, -40, 80, 80); q.restore();
}, 2.2); }
function mgFilings() { return F6.bake('mg_fil', 320, 230, 160, 115, function (q) {      // 쇳가루의 무늬: 두 극에서 나와 휘돌아 드는 줄을 따라 가는 바늘이 선다
  var i, j, k; q.fillStyle = F6.rg(q, 0, 0, 0, 1, [0, '#000', 1, '#000']); function fld(x, y) { var ax = x - 34, bx = x + 34, ra = Math.pow(ax * ax + y * y + 60, 1.5), rb = Math.pow(bx * bx + y * y + 60, 1.5); return Math.atan2(y / ra - y / rb, ax / ra - bx / rb); }
  for (i = 0; i < 2600; i++) { var r = Math.sqrt(hs(i, 1)), a = i * 2.39996, x = cos(a) * r * 156, y = sin(a) * r * 156, an = fld(x, y), band = sin(Math.log(Math.abs(y) / (Math.pow(Math.hypot(x, y) / 60, 2) + 0.35) + 2) * 21); if (band < -0.1) continue; var L = 3 + 3.6 * hs(i, 4), yy = y * 0.7, dx = cos(an) * L, dy = sin(an) * L * 0.7, al = (1 - r * r) * 0.95; q.globalAlpha = al; q.strokeStyle = '#08060e'; q.lineWidth = 1.9; q.beginPath(); q.moveTo(x - dx, yy - dy + 0.7); q.lineTo(x + dx, yy + dy - 0.5); q.stroke(); q.strokeStyle = i % 5 === 0 ? '#e8d8ff' : i % 2 ? '#8a7ab0' : '#5a5470'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(x - dx, yy - dy); q.lineTo(x + dx, yy + dy - 1.2); q.stroke(); }
}, 2); }
X.kind('mg_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, on = G.io(t / 0.25) * (1 - G.io((t - last - 0.5) / 1.2)), al = 1 - G.io((t - last - 2.2) / (p.dur - last - 2.2)), e = G.out(t / 0.5), i, q, pu = 0, tm = G.t(V, time); if (!p.o) p.o = [x, y + 6]; x = p.o[0]; y = p.o[1]; for (i = 0; i < p.at.length; i++) pu = Math.max(pu, t >= p.at[i] ? 1 - (t - p.at[i]) / 0.35 : 0);
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.58; g.fillStyle = '#1a0826'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } G.glow(g, x, y, 140, MG.v, al * e * (0.32 + 0.45 * pu), 0.7);
  g.save(); if (e < 1) { g.beginPath(); g.ellipse(x, y, 162 * e, 116 * e, 0, 0, PI * 2); g.clip(); } var s = 1 + 0.035 * pu + (on > 0 ? 0.01 * sin(tm * 9) : 0); F6.put(g, mgFilings(), x, y, 0.1, s, s, al); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 1; i <= 4; i++) for (q = -1; q <= 1; q += 2) { g.strokeStyle = i % 2 ? MG.v : '#ff6a8a'; g.globalAlpha = on * e * (0.3 + 0.5 * pu); g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y + q * i * 11, 36 + i * 24, 7 + i * 11, 0, q > 0 ? 0 : PI, q > 0 ? PI : PI * 2); g.stroke(); } g.restore(); G.glow(g, x - 34, y, 22, MG.r, al * e * 0.9, 0.7); G.glow(g, x + 34, y, 22, '#5a7aff', al * e * 0.9, 0.7);      // 두 극의 빛과 힘의 줄
  q = t - last; if (q > 0) { G.soft(g, x, y, 48, '#08040e', 0.85 * al, 0.6); G.crack(g, x, y - 4, 52 * G.out(q / 0.12), 4, 0.9 * al, MG.v); for (i = 0; i < 16; i++) { var fl = 0.16 + 0.26 * hs(i, 3); if (q < fl) continue; var P = mgStab(i, x, y); G.soft(g, P[0], P[1] + 1, 10, '#000000', 0.5 * al, 0.42); g.save(); g.translate(P[0], P[1]); g.beginPath(); g.rect(-34, -46, 68, 47); g.clip(); F6.put(g, mgPart([3, 0, 5, 2, 3, 1][i % 6]), 0, -9 + (q < fl + 0.1 ? -4 * (1 - (q - fl) / 0.1) : 0), P[2], 0.52, null, al); g.restore(); } }
} });
function mgStab(i, x, y) { var a = i * 2.4 + 0.4, r = 50 + 78 * hs(i, 6); return [x + cos(a) * r, y + sin(a) * r * 0.66, PI / 2 + cos(a) * -0.5]; }
X.kind('mg_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), last = p.last, n = V.lite ? 12 : p.big ? 34 : 22, i, j, e, q, Q = [], col = last - 0.42, cy = Math.max(v.top + 46, y - 74), sh = 0; if (!p.o) p.o = [x, y]; x = p.o[0]; y = p.o[1];
  for (j = 0; j < p.at.length - 1; j++) sh += G.back(u01((t - p.at[j]) / 0.16)) / (p.at.length - 1);      // 박자마다 한 번씩 죄어든다
  if (t < last) { for (i = 0; i < n; i++) { var two = p.big && i % 2, a = i * 2.39996 + t * (two ? -2.6 : 2.2), up = G.back(u01((t - 0.03 - hs(i, 2) * 0.22) / 0.28)), R = (two ? 104 : 86) - (two ? 46 : 36) * sh, zc = u01((t - col - hs(i, 5) * 0.08) / 0.16); zc *= zc; var px = x + cos(a) * R, py = (two ? cy + 20 : cy + 6) + sin(a) * R * (two ? 0.46 : 0.3), gx = x + cos(i * 2.4) * (40 + 90 * hs(i, 4)), gy = y + 8 + sin(i * 2.4) * (28 + 56 * hs(i, 4)); px = gx + (px - gx) * up; py = gy + (py - gy) * up; px += (x - px) * zc; py += (cy - py) * zc; Q.push([px, py, sin(a), i, a, zc]); } Q.sort(function (A, B) { return A[2] - B[2]; }); Q.forEach(function (o) { var S = 0.5 + 0.13 * o[2] + (p.big ? 0.06 : 0.04); if (o[3] % 4 === 0 && o[5] < 0.5) G.bolt(g, o[0], o[1], x, y - 8, MG.v, 0.5, V.calmN ? 3 : Math.floor(time * 16) + o[3], { jit: 9, w: 0.9, segs: 7, fork: 0 }); G.glow(g, o[0], o[1], 21 * S, MG.v, 0.6); F6.put(g, mgPart(o[3] % 6), o[0], o[1], o[4] * 1.6 + o[3], S * (1 - 0.3 * o[5]), null, Math.min(1, t * 9) * (0.72 + 0.28 * o[2])); }); }
  for (j = 0; j < p.at.length - 1; j++) { q = (t - p.at[j]) / 0.4; if (q > 0 && q < 1) { G.ring(g, x, y + 4, 128 - 92 * G.out(q), MG.v, sin(PI * q), { w: 4, sq: 0.66 }); G.ring(g, x, cy + 8, 110 - 30 * G.out(q), '#ffb0c0', (1 - q) * 0.8, { w: 2, sq: 0.32 }); } }
  q = t - col - 0.1; if (q > 0 && t < last + 0.1) { e = G.back(u01(q / 0.12)); var dz = u01((t - last + 0.13) / 0.13), my = cy + (y - 12 - cy) * dz * dz, sz = (p.big ? 1.05 : 0.84) * e; if (dz > 0) G.streak(g, x, my - 100, x, my, 26, MG.v, 0.6 * dz); G.glow(g, x, my, 80 * sz, MG.v, 0.9); F6.put(g, mgMass(), x + (dz ? 0 : sin(t * 90) * 1.5), my, t * 2.4, sz, null, t < last ? 1 : 1 - (t - last) / 0.1); for (i = 0; i < 4; i++) G.bolt(g, x + cos(i * 1.6 + t * 9) * 38 * sz, my + sin(i * 1.6 + t * 9) * 38 * sz, x + cos(i * 1.6 + 1.3 + t * 9) * 52 * sz, my + sin(i * 1.6 + 1.3 + t * 9) * 52 * sz, '#ffffff', 0.9, V.calmN ? i : Math.floor(time * 20) + i, { jit: 5, w: 1.2, segs: 5, fork: 1 }); }
  q = t - last; if (q > 0) { e = q / 0.8; if (e < 1) { if (q < 0.1) G.glow(g, x, y, 116, '#ffffff', (1 - q / 0.1) * 0.85); G.glow(g, x, y, 124, MG.v, (1 - e) * 0.8); G.ring(g, x, y + 6, 18 + 136 * G.out(e), MG.v, (1 - e) * (1 - e), { w: 10 * (1 - e) + 1, sq: 0.66 }); G.ring(g, x, y + 6, 12 + 104 * G.out(e), '#ffd0da', (1 - e) * 0.8, { w: 3, sq: 0.66 }); G.sparks(g, x, y, e, 4, '#ffe0b0', { n: 26, r: 120, up: 0.7, len: 14, w: 1.9 }); G.debris(g, x, y + 4, e, 7, '#8a7a9a', { n: 10, r: 84, h: 40, s: 3.6, dark: '#2a1a3a' }); } for (i = 0; i < 16; i++) { var fl = 0.16 + 0.26 * hs(i, 3), z = q / fl; if (z >= 1) { z = (q - fl) / 0.25; if (z < 1) { var P = mgStab(i, x, y); G.sparks(g, P[0], P[1], z, i, '#ffe0b0', { n: 4, r: 15, up: 1, len: 5 }); } continue; } P = mgStab(i, x, y); px = x + (P[0] - x) * z; py = y + (P[1] - 9 - y) * z - sin(PI * z) * (40 + 50 * hs(i, 8)); G.streak(g, px - (P[0] - x) * 0.2, py + 4 - (0.5 - z) * 20, px, py, 2.6, '#e8d8ff', 0.7); F6.put(g, mgPart([3, 0, 5, 2, 3, 1][i % 6]), px, py, P[2] + (1 - z) * 12, 0.52, null, 1); } }      // 튕겨 나가 꽂히는 쇳조각
} });
both('magneto', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('magneto', big, { motion: big ? '쇠 고리 둘로 네 번 죄어 떨어뜨리기' : '쇠붙이를 뽑아 뭉쳐 떨어뜨리기',
    cast: function (c) { open(c).castPose(MG.v).pose('rise', 0.4, 5).sfx('charge').sfx('quakeHit'); var o = { x: c.ux, y: c.uy }; c.fx('mg_field', { x: o.x, y: o.y, at: B.slice(), last: last, big: big, dur: last + 4.2 }); c.fx('mg_ring', { x: o.x, y: o.y, at: B.slice(), last: last, big: big, dur: last + 0.85 }); c.shake(0.14); if (K.G) K.G.buzz(c, [20, 20, 40]); c.at(last - 0.42, function (c2) { c2.sfx('shieldSlam').shake(0.3); if (K.G) K.G.buzz(c2, 40); }); },
    beat: function (c, i, L) { var G = K.G; if (!L) { c.sfx('hook').sfx('zap').shake(0.18).stop(0.02); if (G) G.buzz(c, 26); return; } c.boom('slam').boom('quakeHit').sfx('shieldSlam').shake(0.55).stop(0.1).flash('#f0e0ff', 0.1).wash(MG.v, 0.08, 0.6); if (G) G.buzz(c, [90, 40, 150]); c.at(0.2, function (c2) { c2.shake(0.3).sfx('pike_thrust'); }); c.burst(c.ux, c.uy, [MG.st, MG.v, '#ffe0b0'], 12, { spd: 110, up: 50, life: 0.5, size: 3 }); } });
});
// ── 미스틱 (둘째 마당에서 다시 그림 · 붓은 K.G): 파란 비늘이 물결처럼 몸을 덮었다가, 뒤에서 베는 순간 갈라져 흩어지며 노란 눈이 빛난다 ──
var MS = { b: '#2a5ad8', bl: '#7aa8ff', bd: '#0a1448', y: '#ffd23a', red: '#c8102a' };
X.kind('ms_scale', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var t = follow(V, p), tt = f * p.dur, a = fade(f, 0.85), open1 = u01((tt - p.rv) / 0.3), i, j;
  G.glow(g, t[0], t[1] - 6, 16, MS.b, 0.4 * a * (1 - open1));
  g.save(); g.globalAlpha *= a * (1 - open1 * open1);
  for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) { var k = j * 4 + i, z = 2.2 * u01((tt * 3 - (4 - j) * 0.16 - hs(k, 3) * 0.2)), ox = ((i - 1.5) * 6.4 + (j % 2 ? 3.2 : 0)) * 1.5, oy = (j - 2.5) * 6.4 * 1.5 - 4, fl = open1 * (hs(k, 7) - 0.5) * 60, fy = open1 * open1 * 18 - open1 * 14 * hs(k, 5); if (z <= 0) continue;
    frame(g, t[0] + ox + fl, t[1] - 6 + oy + fy, open1 * (k % 2 ? 4 : -4), function () { g.fillStyle = MS.bd; poly(g, [0, -3.8 * z, 3.4 * z, 0, 0, 3.8 * z, -3.4 * z, 0]); g.fillStyle = (i + j) % 2 ? MS.b : '#1c3ea8'; poly(g, [0, -3 * z, 2.6 * z, 0, 0, 3 * z, -2.6 * z, 0]); g.fillStyle = MS.bl; poly(g, [0, -3 * z, 2.6 * z, 0, 0, -0.6 * z, -1.4 * z, -1.2 * z]); }); }      // 물결처럼 덮는 비늘: 테 · 몸 · 밝은 윗면
  g.restore();
  if (tt < 0.5 && !V.calmN) { var sw = tt / 0.5; G.streak(g, t[0] - 10, t[1] + 8 - 28 * sw, t[0] + 10, t[1] + 8 - 28 * sw, 1.4, MS.bl, (1 - sw) * 0.8); }      // 훑어 오르는 빛
  if (open1 > 0 && open1 < 1) { G.flare(g, t[0] - 2.4, t[1] - 10, 5 + 6 * open1, MS.y, 1 - open1, 0.2); G.flare(g, t[0] + 2.4, t[1] - 10, 5 + 6 * open1, MS.y, 1 - open1, 0.2); G.ring(g, t[0], t[1] + 6, 6 + 26 * G.out(open1), MS.bl, (1 - open1) * 0.8, { w: 1.8 }); }      // 드러나는 노란 눈
} });
X.kind('mq_cut', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var q = follow(V, p), x = q[0], y = q[1] - 6; G.slash(g, x, y, p.an, p.fin ? 38 : 24, f, p.fin ? MS.y : MS.bl, { arc: 2.8, w: 0.36, dir: p.dir, stay: p.fin ? 0.4 : 0 }); G.slash(g, x, y, p.an, p.fin ? 30 : 18, u01(f * 1.1 - 0.05), '#ffffff', { arc: 2.4, w: 0.16, dir: p.dir }); if (p.fin) { var i, k = u01(f * 1.6); G.slash(g, x, y, p.an + PI * 0.55, 27, u01(f * 1.1 - 0.1), MS.bl, { arc: 2.8, w: 0.32, dir: -p.dir, stay: 0.4 }); G.hit(g, x, y, 28, k, MS.bl, 5); G.ring(g, x, y + 8, 8 + 44 * G.out(k), MS.b, (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 }); if (f < 0.15) G.glow(g, x, y, 34, '#ffffff', (1 - f / 0.15) * 0.5);
    g.save(); g.globalAlpha *= 1 - f * f; for (i = 0; i < (V.lite ? 4 : 9); i++) { var an = i / 9 * PI * 2 + 0.3, d = 10 + 58 * G.out(f) * (0.6 + 0.4 * hs(i, 3)), z = 1.9 - 0.8 * f; frame(g, x + cos(an) * d, y + sin(an) * d * 0.7 - 12 * sin(PI * f) + 14 * f * f, f * 7 * (i % 2 ? 1 : -1) + i, function () { g.fillStyle = MS.bd; poly(g, [0, -3.8 * z, 3.4 * z, 0, 0, 3.8 * z, -3.4 * z, 0]); g.fillStyle = i % 2 ? MS.b : '#1c3ea8'; poly(g, [0, -3 * z, 2.6 * z, 0, 0, 3 * z, -2.6 * z, 0]); g.fillStyle = MS.bl; poly(g, [0, -3 * z, 2.6 * z, 0, 0, -0.6 * z, -1.4 * z, -1.2 * z]); }); } g.restore(); }      // 끝: 엇갈린 두 칼과 흩어지는 비늘
  if (f < 0.4) G.glow(g, x, y, 14, MS.b, (1 - f / 0.4) * 0.6); if (!V.lite) G.sparks(g, x, y, f, p.sd, p.fin ? MS.y : MS.bl, { n: p.fin ? 9 : 5, r: 18, up: 0.4, len: 6 });
} });
both('mystique', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('mystique', big, { motion: big ? '적이 되어 서로를 의심하게 하기' : '적의 모습으로 걸어 들어가 치기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(MS.b).sfx('dark'); c.fx('ms_scale', { lx: c.ux, ly: c.uy, tid: c.u.id, rv: last - 0.05, dur: last + 0.9 }); if (!c.lite) c.ghost(0, 0, MS.b, 0.5, 0.4); if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { var t = tgt(c), G = K.G; c.fx('mq_cut', { tid: t.id, lx: t.x, ly: t.y, an: -0.6 + i * 1.7, dir: i % 2 ? -1 : 1, fin: L, sd: i + 3, dur: L ? 0.8 : 0.32 }); c.sfx(L ? 'darkWave' : 'slash').shake(L ? 0.32 : 0.14).stop(L ? 0.06 : 0.02).light(t.x, t.y, 30, MS.b, 0.5, 0.2); if (G) G.buzz(c, L ? [60, 30, 90] : 20);
      if (L) { c.flash(MS.bl, 0.06).boom('slam'); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 22, n: 6, c: MS.bd, dur: 2 }); if (!c.lite) c.ghost(t.x - c.ux + 0.7, t.y - c.uy, MS.b, 0.4, 0.5); } if (L && big) c.near(t.x, t.y, 2, function (x, y) { c.float(x, y - 1.2, '?', MS.y); c.ring(x, y + 0.3, 14, MS.y, { dur: 0.5 }); }, 4); } });
});

// ── 퀵실버 (넷째 바퀴에서 다시 그림): 세상이 은푸르게 멎고, 물방울과 접시, 칼과 토마토가 공중에 그대로 걸린다. 은빛 자취 하나만 그 사이를 이리저리 꺾으며 적마다 톡톡 쳐 두고 간다. 시간이 다시 흐르는 순간 모든 것이 한꺼번에 날아가고 소리의 벽이 터진다. 땅에는 달린 길이 빙글빙글 닳아 남는다 ──
var QS = { s: '#c8d8ff', w: '#ffffff', b: '#8ab8ff', bd: '#2a3a5a', drop: '#8ae0ff' };
function qsThing(k) { return F6.bake('qs_th' + k, 46, 46, 23, 23, function (q) {      // 부엌의 물건 일곱: 0 물방울 · 1 접시 · 2 칼 · 3 토마토 · 4 프라이팬 · 5 잔과 쏟아지는 물 · 6 당근
  q.strokeStyle = '#1a2238'; q.lineWidth = 1.5; function E(x, y, a, b, r) { q.beginPath(); q.ellipse(x, y, a, b, r || 0, 0, PI * 2); }
  if (k === 0) { q.beginPath(); q.moveTo(0, -17); q.bezierCurveTo(9, -5, 12, 2, 10, 8); q.bezierCurveTo(7, 17, -7, 17, -10, 8); q.bezierCurveTo(-12, 2, -9, -5, 0, -17); q.fillStyle = F6.rg(q, -3, 2, 1, 17, [0, '#ffffff', 0.35, '#a8e8ffd0', 0.75, '#4aa8e8c0', 1, '#1a5aa8e0']); q.fill(); q.lineWidth = 0.9; q.strokeStyle = '#e8faff'; q.stroke(); q.fillStyle = '#ffffff'; E(-4, 0, 2.4, 4.6, 0.3); q.fill(); E(4, 10, 3.4, 1.6, -0.4); q.fill(); }
  else if (k === 1) { E(0, 0, 20, 20); q.fillStyle = F6.lg(q, -14, -14, 14, 14, [0, '#ffffff', 0.5, '#dfe8f6', 1, '#8a9ab8']); q.fill(); q.stroke(); q.strokeStyle = '#4a7ad0'; q.lineWidth = 1.6; E(0, 0, 16.6, 16.6); q.stroke(); q.strokeStyle = '#a8b8d4'; q.lineWidth = 1; E(0, 0, 11, 11); q.stroke(); }
  else if (k === 2) { q.beginPath(); q.moveTo(-3, -5); q.lineTo(15, -5); q.quadraticCurveTo(21, -2, 21, 3); q.lineTo(-3, 3); q.closePath(); q.fillStyle = F6.lg(q, 0, -5, 0, 3, [0, '#8a98b4', 0.5, '#dfe8f6', 1, '#ffffff']); q.fill(); q.stroke(); q.fillStyle = '#5a3420'; q.fillRect(-20, -5, 17, 5.4); q.strokeRect(-20, -5, 17, 5.4); q.fillStyle = '#e8d8b0'; E(-15, -2.3, 1, 1); q.fill(); E(-8, -2.3, 1, 1); q.fill(); }
  else if (k === 3) { E(0, 1, 13, 12); q.fillStyle = F6.rg(q, -4, -4, 1, 17, [0, '#ffc0a0', 0.3, '#f0482c', 0.8, '#b01818', 1, '#6a0c10']); q.fill(); q.stroke(); q.fillStyle = '#3aa040'; q.beginPath(); for (var i = 0; i < 10; i++) { var a = i * PI / 5, r = i % 2 ? 2.4 : 8; q.lineTo(cos(a) * r, -10 + sin(a) * r * 0.45); } q.closePath(); q.fill(); q.lineWidth = 0.8; q.stroke(); q.fillStyle = '#ffffffc0'; E(-5, -4, 2.6, 1.8, -0.6); q.fill(); }
  else if (k === 4) { q.fillStyle = '#2a2e3a'; q.fillRect(5, -2.6, 17, 5.2); q.strokeRect(5, -2.6, 17, 5.2); E(-6, 0, 14, 14); q.fillStyle = F6.lg(q, -16, -12, 6, 12, [0, '#9aa4ba', 0.5, '#4a5266', 1, '#1c202c']); q.fill(); q.stroke(); E(-6, 0, 10.6, 10.6); q.fillStyle = '#22262f'; q.fill(); E(-7, 1, 6.4, 5.4); q.fillStyle = '#ffffff'; q.fill(); E(-7, 1, 2.8, 2.6); q.fillStyle = '#ffb82a'; q.fill(); }
  else if (k === 5) { q.fillStyle = '#a8e8ffd8'; q.beginPath(); q.moveTo(-6, -12); q.bezierCurveTo(-14, -20, -22, -10, -20, 2); q.bezierCurveTo(-18, -6, -12, -6, -4, -4); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 1; q.stroke(); q.save(); q.rotate(-0.7); q.fillStyle = '#e8f4ff90'; q.strokeStyle = '#eaf6ff'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(-7, -11); q.lineTo(7, -11); q.lineTo(5, 12); q.lineTo(-5, 12); q.closePath(); q.fill(); q.stroke(); q.restore(); }
  else { q.rotate(0.5); q.beginPath(); q.moveTo(-14, -5); q.quadraticCurveTo(8, -4, 19, 0); q.quadraticCurveTo(8, 4, -14, 5); q.quadraticCurveTo(-17, 0, -14, -5); q.fillStyle = F6.lg(q, 0, -5, 0, 5, [0, '#ffc06a', 0.5, '#f08a24', 1, '#a8500c']); q.fill(); q.stroke(); q.strokeStyle = '#3aa040'; q.lineWidth = 2; for (i = -1; i <= 1; i++) { q.beginPath(); q.moveTo(-14, 0); q.quadraticCurveTo(-18, i * 3, -22, i * 6); q.stroke(); } }
}, 3.4); }
function qsWay(p, V, x, y) {      // 달리는 길: 쓰는 이에서 나와 적마다 들르고, 둘레를 크게 돌아온다
  if (p.W && (p.W.fix || p.W.n-- > 0)) return p.W.p; var P = [[x, y + 4]], C = F6.mid(V, p, p.to, x, y), i, j, n = p.to.length, R = p.big ? 3 : 2; for (j = 0; j < R; j++) for (i = 0; i < n; i++) { var q = F6.pos(V, p, p.to[(i * (j % 2 ? 3 : 1) + j) % n]); if (!q) continue; var a = (j * n + i) * 2.25 + 0.4, r1 = 50 + 30 * hs(i + j * 5, 3), m; P.push([q[0] + cos(a - 0.9) * 10, q[1] + 3 + sin(a - 0.9) * 6]); for (m = 0; m < 3; m++) P.push([C[0] + cos(a + m * 0.62) * r1, C[1] + sin(a + m * 0.62) * r1 * 0.64]); } P.push([C[0] + 40, C[1] + 26]); p.W = { p: P, n: 10 }; return P;
}
function qsAt(P, z) { z = u01(z) * (P.length - 1); var i = Math.min(P.length - 2, Math.floor(z)), u = z - i, A = P[Math.max(0, i - 1)], B = P[i], C = P[i + 1], D = P[Math.min(P.length - 1, i + 2)], u2 = u * u, u3 = u2 * u; function f(k) { return 0.5 * (2 * B[k] + (C[k] - A[k]) * u + (2 * A[k] - 5 * B[k] + 4 * C[k] - D[k]) * u2 + (3 * B[k] - A[k] - 3 * C[k] + D[k]) * u3); } return [f(0), f(1)]; }
X.kind('qs_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.go, on = q < 0 ? G.io(t / 0.16) : 1 - G.io(q / 0.25), al = 1 - G.io((q - 2.2) / (p.dur - p.go - 2.2)), i, k, P = qsWay(p, V, x, y), C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), e = u01(t / (p.go * 0.9)), n = V.lite ? 160 : 400, m; if (q > 0 && p.W) p.W.fix = true;
  if (on > 0) { g.save(); g.globalAlpha *= on * 0.66; g.fillStyle = '#26344e'; g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); G.glow(g, C[0], C[1], 140, '#6a9ae8', on * 0.35, 0.7); for (i = 0; i < 4; i++) G.ring(g, C[0], C[1], 30 + i * 32, QS.b, on * 0.3, { w: 1, sq: 0.66 }); }
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; for (k = 0; k < 3; k++) { if (k) g.globalCompositeOperation = 'lighter'; g.strokeStyle = ['#0c1220', '#5a8ae8', '#e8f2ff'][k]; g.lineWidth = [6, 2.6, 0.9][k]; g.globalAlpha = al * [0.62, 0.6 - 0.25 * u01(q / 2), 0.85 - 0.3 * u01(q / 2)][k]; g.beginPath(); for (i = 0; i <= n * e; i++) { m = qsAt(P, i / n); g[i ? 'lineTo' : 'moveTo'](m[0], m[1]); } g.stroke(); } g.restore();      // 달린 길이 닳아 빛난다
  if (q > 0) { G.soft(g, C[0], C[1], 60, '#0a1020', 0.6 * al, 0.6); if (!V.lite) for (i = 0; i < 12; i++) { m = qsAt(P, hs(i, 2)); k = (time * 0.5 + hs(i, 4)) % 1; G.glow(g, m[0], m[1] - 18 * k, 3, QS.s, al * sin(PI * k)); } for (i = 0; i < 14; i++) { k = (q - 0.35 - 0.3 * hs(i, 3)) / 0.2; if (k <= 0) continue; var a = i * 2.4 + 1, r = 50 + 72 * hs(i, 6); g.save(); g.translate(C[0] + cos(a) * r, C[1] + 3 + sin(a) * r * 0.62); G.soft(g, 0, 3, 9, '#000000', 0.4 * al, 0.4); if (i % 7 === 0) { g.globalAlpha *= al; g.fillStyle = '#5ab8e8a0'; el(g, 0, 0, 12, 5); g.fill(); g.strokeStyle = '#e8faff'; g.lineWidth = 0.8; g.stroke(); } else { g.scale(1, 0.62); F6.put(g, qsThing(i % 7), 0, 0, i * 1.7, 0.5, null, al); } g.restore(); } }
} });
X.kind('qs_stop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), q = t - p.go, C = p.cc || (p.cc = F6.mid(V, p, p.to, x, y)), P = qsWay(p, V, x, y), i, j, k, m, z, a, e, n = V.lite ? 16 : 40; if (q > 0 && p.W) p.W.fix = true;
  for (i = 0; i < n; i++) { var kd = i % 3 === 0 ? 1 + (i / 3) % 6 | 0 : 0, hx = v.x0 + hs(i, 2) * v.w, hy = v.top + 14 + hs(i, 3) * (v.h - 110), sc = (kd ? 0.62 : 0.3) * (0.75 + 0.6 * hs(i, 4)), r0 = hs(i, 5) * 6, in0 = u01((t - 0.02 - hs(i, 6) * 0.12) / 0.14); if (Math.hypot(hx - x, hy - y + 26) < 34) continue; if (q < 0) { a = in0; e = (1 - in0) * 26; F6.put(g, qsThing(kd), hx + sin(t * 0.7 + i) * 1.4, hy + e, r0 + t * 0.12 * (i % 2 ? 1 : -1), sc, null, a); if (!kd && i % 5 === 0) G.flare(g, hx - 2, hy - 3, 5, '#ffffff', a * (0.5 + 0.5 * sin(t * 6 + i)), 0.4); } else if (q < 0.5) { z = q / 0.5; var dx = hx - C[0], dy = hy - C[1], d = Math.hypot(dx, dy) || 1; m = [hx + dx / d * 170 * G.out(z), hy + dy / d * 130 * G.out(z) + 60 * z * z]; G.streak(g, hx + dx / d * 110 * G.out(z), hy + dy / d * 84 * G.out(z), m[0], m[1], 2, kd ? QS.s : QS.drop, (1 - z) * 0.8); F6.put(g, qsThing(kd), m[0], m[1], r0 + z * 16, sc, null, 1 - z * z); } }
  if (q < 0) { z = u01(t / (p.go * 0.9)); for (j = 0; j < 26; j++) { var z1 = z - j * 0.007, z2 = z - (j + 1) * 0.007; if (z2 <= 0) break; m = qsAt(P, z1); k = qsAt(P, z2); a = 1 - j / 26; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 3; i++) { g.strokeStyle = ['#3a6ae0', QS.s, '#ffffff'][i]; g.globalAlpha = a * [0.3, 0.7, 0.95][i]; g.lineWidth = [22, 9, 3.4][i] * a; g.beginPath(); g.moveTo(k[0], k[1] - 8); g.lineTo(m[0], m[1] - 8); g.stroke(); } g.restore(); } m = qsAt(P, z); if (z < 1) { G.glow(g, m[0], m[1] - 8, 26, QS.b, 0.9); G.flare(g, m[0], m[1] - 8, 20, '#ffffff', 1, t * 3); }
    for (i = 0; i < p.to.length; i++) { m = F6.pos(V, p, p.to[i]); if (!m) continue; for (j = 0; j < (p.big ? 3 : 2); j++) { k = (t - p.go * (0.16 + 0.8 * (j + i / p.to.length) / (p.big ? 3 : 2))); if (k < 0) continue; a = i * 2.1 + j * 2; var ox = m[0] + cos(a) * 9, oy = m[1] - 9 + sin(a) * 7; e = u01(k / 0.14); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.globalAlpha *= 0.9; g.lineWidth = 1.4; g.beginPath(); for (var w = 0; w < 7; w++) { g.moveTo(ox + cos(w * 0.9) * 4 * e, oy + sin(w * 0.9) * 4 * e); g.lineTo(ox + cos(w * 0.9) * (9 + (w % 2) * 4) * e, oy + sin(w * 0.9) * (9 + (w % 2) * 4) * e); } g.stroke(); g.restore(); G.ring(g, ox, oy, 6 * e, QS.b, 0.8, { w: 1.4, sq: 1 }); } } }      // 쳐 둔 자리: 터지다 만 별이 멈춰 있다
  else { z = q / 0.75; if (z < 1) { if (q < 0.1) G.glow(g, C[0], C[1], 90, '#ffffff', (1 - q / 0.1) * 0.6); G.glow(g, C[0], C[1], 120, '#3a6ae0', (1 - z) * 0.5); for (i = 0; i < 3; i++) { e = u01(z * 1.35 - i * 0.12); if (e > 0 && e < 1) G.ring(g, C[0], C[1] - 4, 16 + (150 - i * 26) * G.out(e), i === 1 ? QS.b : '#ffffff', (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.8 }); } p.to.forEach(function (id, n0) { m = F6.pos(V, p, id); if (!m) return; G.glow(g, m[0], m[1] - 8, 22, QS.b, (1 - z) * 0.6); G.lines(g, m[0], m[1] - 8, 10, 24 + 44 * G.out(z), 9, n0 + 2, QS.s, (1 - z) * (1 - z) * 0.6, 0.9); G.sparks(g, m[0], m[1] - 8, z, n0, '#ffffff', { n: 10, r: 50, up: 0.5, len: 11, w: 1.6 }); }); } }
} });
both('quicksilver', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('quicksilver', big, { motion: big ? '노래 한 곡 동안 세 바퀴 돌며 치기' : '멈춘 세상을 혼자 달리며 치기',
    cast: function (c) { open(c).castPose(QS.s).sfx('blink').sfx('freeze'); var to = F6.aims(c, 4); if (!to.length) return; c.fx('qs_field', { x: c.ux, y: c.uy, to: to, go: last, big: big, dur: last + 4 }); c.fx('qs_stop', { x: c.ux, y: c.uy, to: to, go: last, big: big, dur: last + 0.8 }); c.wash(QS.b, 0.05, last); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; if (!L) { c.sfx('blink').sfx('tap').shake(0.08); if (G) G.buzz(c, 16); return; } c.boom('slam').boom('thunder').sfx('mar_splash').shake(big ? 0.55 : 0.45).stop(0.1).flash('#ffffff', 0.1); if (G) G.buzz(c, [90, 30, 130]); c.hits(function (x, y) { c.burst(x, y - 0.4, [QS.s, QS.drop, QS.b], 8, { spd: 110, up: 40, life: 0.45, size: 2 }); }, 4); } });
});
// ── 스톰 (넷째 바퀴에서 다시 그림): 하늘 전체를 먹구름이 덮고 장대비가 쏟아져 들판이 거울처럼 젖는다. 구름을 찢고 내려온 벼락이 적에서 적으로 튀고, 땅에는 나뭇가지처럼 타 들어간 번개 자국이 남는다. 각성은 구름이 거대한 소용돌이로 돌며 한가운데에 폭풍의 눈이 열린다 ──
//   시험이 보는 이름과 칸은 그대로다: st_cloud (big rain) · st_jump (pts from back)
var ST = { dark:'#101632', sky:'#96edff', mist:'#e4ffff', lilac:'#cba3ff', sun:'#ffde74' };
function stRoof() { return F6.bake('st_rf', 440, 150, 220, 50, function (q) {      // 먹구름 지붕: 겹겹의 덩이, 아래는 어둡고 위 가장자리는 옅은 빛
  var i, k, j; for (k = 0; k < 4; k++) for (i = 0; i < 13; i++) { var x = -210 + i * 35 + 17 * hs(i, k), y = 40 - k * 22 + 15 * hs(i, k + 5), r = 20 + 13 * hs(i, k + 2), D = ['#161c3a', '#1e2648', '#28325a', '#364270'][k], M = ['#2e3862', '#3c4878', '#4e5c90', '#6a7cb0'][k], H = ['#4a5888', '#6070a4', '#7e90c4', '#b4c6ec'][k]; [[D, 0, 3, 1], [M, -2, -2, 0.88], [H, -4, -7, 0.6]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); for (j = -2; j <= 2; j++) { var rr = r * c[3] * (1 - 0.15 * j * j) * (0.9 + 0.2 * hs(i * 5 + j, k)); q.moveTo(x + j * r * 0.72 + c[1] + rr, y + c[2] + 4 * Math.abs(j)); q.arc(x + j * r * 0.72 + c[1], y + c[2] + 4 * Math.abs(j), rr, 0, PI * 2); } q.fill(); }); }
}, 2); }
function stEye() { return F6.bake('st_ey', 420, 420, 210, 210, function (q) {      // 아래에서 올려다본 소용돌이 구름과 밝은 눈
  var i, j; q.fillStyle = F6.rg(q, 0, 0, 20, 208, [0, '#2a2458f0', 0.6, '#1c1c4af0', 0.88, '#16183ec0', 1, '#16183e00']); q.beginPath(); q.arc(0, 0, 208, 0, PI * 2); q.fill(); for (j = 0; j < 5; j++) for (i = 0; i < 44; i++) { var k = i / 43, a = j * PI * 0.4 + k * 4.4, r = 34 + 162 * k, s = (9 + 25 * k) * (0.7 + 0.7 * hs(i, j)); a += (hs(i, j + 5) - 0.5) * 0.22; r += (hs(i, j + 9) - 0.5) * 26 * k; q.globalAlpha = 0.9 * (1 - Math.pow(k, 5)); q.fillStyle = F6.rg(q, cos(a) * r - s * 0.3, sin(a) * r - s * 0.4, 1, s, [0, k < 0.35 ? '#e0d8ff' : '#a098dc', 0.5, '#5a4ea0', 1, '#2a225a00']); q.beginPath(); q.arc(cos(a) * r, sin(a) * r, s, 0, PI * 2); q.fill(); } q.globalAlpha = 1; q.fillStyle = F6.rg(q, 0, 0, 2, 46, [0, '#ffffff', 0.4, '#e0f8ff', 0.66, '#8ac8ffb0', 1, '#8a7ae800']); q.beginPath(); q.arc(0, 0, 46, 0, PI * 2); q.fill();
}, 1.6); }
function stBurn() { return F6.bake('st_bn', 240, 240, 120, 120, function (q) {      // 땅에 남는 번개 자국: 가지치며 타 들어간 줄기
  q.fillStyle = F6.rg(q, 0, 0, 0, 74, [0, '#05060ef0', 0.5, '#0a0c1ca0', 1, '#0a0c1c00']); q.beginPath(); q.arc(0, 0, 74, 0, PI * 2); q.fill(); var S0 = []; function grow(x, y, a, l, w, d) { var n, P = [[x, y]], i, sd = Math.round(x * 3 + y * 7 + d * 31); n = 3 + d; for (i = 0; i < n; i++) { a += (hs(sd, i) - 0.5) * 0.9; x += cos(a) * l; y += sin(a) * l; P.push([x, y]); if (d > 0 && hs(sd, i + 9) > 0.25) grow(x, y, a + (hs(sd, i + 4) > 0.5 ? 0.7 : -0.7), l * 0.78, w * 0.6, d - 1); } S0.push([P, w]); } for (var k = 0; k < 9; k++) grow(0, 0, k * 0.7 + 0.2 * hs(k, 3), 15 + 6 * hs(k, 5), 4.4, 2); q.lineCap = q.lineJoin = 'round'; [['#05060e', 2.6], ['#2a6ad8', 1], ['#c8f4ff', 0.4]].forEach(function (c) { q.strokeStyle = c[0]; S0.forEach(function (s) { q.lineWidth = s[1] * c[1]; q.beginPath(); s[0].forEach(function (p, i) { q[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.stroke(); }); });
}, 2); }
function stBolt(g, x0, y0, x1, y1, w, col, a, sd, br) {      // 굵기가 살아 있는 벼락: 빛무리 · 빛깔 · 흰 심
  var n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 15)), P = [], i, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; for (i = 0; i <= n; i++) { var o = i && i < n ? (hs(sd + i, 3) - 0.5) * Math.min(40, L * 0.3) : 0; P.push([x0 + dx * i / n + nx * o, y0 + dy * i / n + ny * o]); } g.save(); g.lineCap = 'butt'; g.lineJoin = 'miter'; for (var k = 0; k < 3; k++) { g.globalCompositeOperation = k === 1 ? 'source-over' : 'lighter'; g.globalAlpha = a * [0.32, 0.95, 1][k]; g.strokeStyle = [col, col, '#ffffff'][k]; g.lineWidth = w * [3.2, 1.4, 0.7][k]; g.beginPath(); P.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.stroke(); } g.restore(); if (br) for (i = 1; i < n - 1; i++) if (hs(sd + i, 7) > 0.45) { var s = hs(sd + i, 8) > 0.5 ? 1 : -1, l = 22 + 40 * hs(sd + i, 9); stBolt(g, P[i][0], P[i][1], P[i][0] + nx * s * l + dx / L * l * 0.7, P[i][1] + ny * s * l + dy / L * l * 0.7, w * 0.4, col, a * 0.9, sd + i * 3, 0); } }
X.kind('f6_stland', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 젖어 가는 들판: 어둠, 물거울과 물 고리, 번개 자국
  var G = K.G; if (!G) return; var t = f * p.dur, v = F6.view(V), on = G.io(t / 0.35) * (1 - G.io((t - p.last - 0.9) / 1.2)), al = 1 - G.io((t - p.last - 2.3) / (p.dur - p.last - 2.3)), i, k, tm = V.calmN ? 0 : t, lit = 0; p.at.forEach(function (b, n) { if (n && t >= b) lit = Math.max(lit, 1 - (t - b) / 0.35); }); if (on > 0) { g.save(); g.globalAlpha *= on * (0.76 - 0.3 * lit); g.fillStyle = F6.lg(g, 0, v.y0, 0, v.y1, p.big ? [0, '#1a1440', 0.5, '#2a2a66', 1, '#10123a'] : [0, '#101a36', 0.5, '#203a5c', 1, '#0c1a34']); g.fillRect(v.x0 - 8, v.y0 - 8, v.w + 16, v.h + 16); g.restore(); } k = u01((t - p.at[0]) / 0.4) * al; if (k > 0) { for (i = 0; i < 9; i++) { var wx = x + (hs(i, 3) - 0.5) * 210, wy = y + 6 + (hs(i, 4) - 0.5) * 150, w = 26 + 28 * hs(i, 5); g.save(); g.globalAlpha *= k * 0.55; g.fillStyle = '#3a6a9a'; g.beginPath(); g.ellipse(wx, wy, w, w * 0.34, 0, 0, PI * 2); g.fill(); g.fillStyle = '#a8e0ff'; g.globalAlpha *= 0.6 + lit; g.beginPath(); g.ellipse(wx - w * 0.2, wy - w * 0.1, w * 0.56, w * 0.06, 0, 0, PI * 2); g.fill(); g.restore(); } for (i = 0; i < (V.lite ? 8 : 26); i++) { var q = (tm * 1.7 + hs(i, 6)) % 1, n = Math.floor(tm * 1.7 + hs(i, 6)); G.ring(g, v.x0 + v.w * hs(i + n * 7, 2), v.top + 60 + (v.y1 - v.top - 60) * hs(i + n * 5, 8), 2 + 9 * q, '#c8f0ff', k * on * (1 - q) * 0.8, { w: 1, sq: 0.4, core: false }); } }
  if (p.o && t > p.at[1]) { var X0 = p.o[0] * 16 + 8, Y0 = p.o[1] * 16 + 13, s = (p.big ? 0.98 : 0.84) * G.out((t - p.at[1]) / 0.1), hot = 1 - u01((t - p.last - 0.3) / 1.6); g.save(); g.translate(X0, Y0); g.scale(1, 0.66); F6.put(g, stBurn(), 0, 0, 0, s, null, al); if (hot > 0) F6.put(g, stBurn(), 0, 0, 0, s, null, al * hot * 0.55, true); g.restore(); G.glow(g, X0, Y0, 84, p.back ? ST.sun : '#5ab0ff', al * hot * 0.5 + lit * 0.5, 0.66); }
} });
X.kind('st_cloud', { ink: true, L: 1, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var t = p.t, v = F6.view(V), on = G.io(t / (p.wet * 0.9)) * G.io((p.dur - t) * 2.6), i, tm = V.calmN ? 0 : t, heat = u01(1 - Math.abs(t - p.strike) * 3.4), sd = V.calmN ? 3 : Math.floor(time * 22), cx = (v.x0 + v.x1) / 2, col = p.back ? ST.sun : p.big ? '#b08aff' : '#6ad0ff'; if (p.rain != null) { var n = V.lite ? 26 : p.big ? 96 : 72; g.save(); g.lineCap = 'round'; for (var w = 0; w < 2; w++) { g.strokeStyle = w ? '#e4ffff' : '#8ac0e8'; g.lineWidth = w ? 1.5 : 1; g.globalAlpha = on * u01((t - p.rain) * 5) * (w ? 0.75 : 0.5); g.beginPath(); for (i = w; i < n; i += 2) { var z = (tm * (2.3 + hs(i, 4)) + hs(i, 3)) % 1, rx = v.x0 - 10 + (v.w + 60) * hs(i, 7) - z * 42, ry = v.y0 + (v.h + 30) * z, l = 12 + 11 * hs(i, 5); g.moveTo(rx, ry); g.lineTo(rx - l * 0.26, ry + l); } g.stroke(); } g.restore(); }
  if (p.big) { var ey = v.top + 14; g.save(); g.translate(cx, ey); g.scale(1, 0.4); F6.put(g, stEye(), 0, 0, tm * 1.5, 0.86 * (0.5 + 0.5 * on), null, on); g.restore(); G.glow(g, cx, ey, 60 + 60 * heat, p.back ? ST.sun : '#c8e8ff', on * (0.5 + 0.5 * heat), 0.5); p.ty = ey; } else { F6.put(g, stRoof(), cx + 7 * sin(tm * 1.3), v.top - 12 - 90 * (1 - on), 0, 1, null, on); F6.put(g, stRoof(), cx - 30 - 9 * sin(tm), v.top - 40 - 70 * (1 - on), 0, 1.1, null, on); p.ty = v.top + 36; } p.tx = cx; if (heat > 0 || p.rain != null && hs(sd, 1) > 0.7) for (i = 0; i < 3; i++) { var bx = v.x0 + v.w * hs(sd + i, 2), by = v.top + 4 + 30 * hs(sd + i, 4); G.glow(g, bx, by, 52, col, on * (0.35 + 0.5 * heat), 0.6); stBolt(g, bx, by, bx + (hs(sd + i, 5) - 0.5) * 110, by + 22 * hs(sd + i, 6), 1.9, col, on * (0.4 + 0.6 * heat), sd + i, 0); }
} });
X.kind('st_jump', { ink: true, L: 1, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var P = p.pts, v = F6.view(V), b = p.big, back = p.back, col = back ? '#ffb02a' : b ? '#9a7aff' : '#3ab8ff', x, y, i, t, a, old, sd = V.calmN ? 2 : Math.floor(time * 24), k; for (i = 0; i < P.length; i++) { t = p.t - (V.calmN ? 0 : i * 0.047); if (t < 0) break; x = P[i][0] * 16 + 8; y = P[i][1] * 16 + 7; old = i ? P[i - 1] : p.from; a = 1 - u01((t - 0.3) / 0.26); if (a > 0) { if (!i) { var tx = (v.x0 + v.x1) / 2 + (b ? 0 : (x - (v.x0 + v.x1) / 2) * 0.6), ty = v.top + (b ? 14 : 26); G.glow(g, x, y - 8, 104, col, a * 0.6); stBolt(g, tx, ty, x, y, back ? 13 : b ? 11 : 10, col, a, sd, V.lite ? 0 : 1); stBolt(g, tx + 9, ty, x, y, 3.2, '#ffffff', a * 0.8, sd + 9, 0); } if (old) { stBolt(g, old[0] * 16 + 8, old[1] * 16 + 5, x, y, back ? 8 : i ? 4.6 : 6, col, a, sd + i * 5, V.lite ? 0 : back); } }
    k = t / (i ? 0.42 : 0.62); if (k >= 1) continue; G.glow(g, x, y - 2, i ? 34 : 56, i ? col : '#ffffff', (1 - k) * (1 - k) * 0.7); G.ring(g, x, y + 6, (i ? 7 : 16) + (i ? 26 : 92) * G.out(k), back ? ST.sun : ST.sky, (1 - k) * (1 - k), { w: (i ? 4 : 9) * (1 - k) + 1, sq: 0.6 }); G.splash(g, x, y + 6, i ? 22 : 54, k, i + 7, ST.mist, 1 - k); G.sparks(g, x, y - 2, k, i * 5 + 2, back ? ST.sun : ST.mist, { n: i ? 8 : 22, r: i ? 34 : 88, up: 0.8, len: i ? 8 : 13, w: 1.8 }); if (!i) G.debris(g, x, y + 6, k, 7, '#4a5a7a', { n: 11, r: 74, h: 54, s: 4, dark: '#10162c' }); if (k < 0.5) for (var j = 0; j < (i ? 2 : 6); j++) { var q = j * 2.4 + sd; stBolt(g, x, y + 4, x + cos(q) * (i ? 26 : 62), y + 4 + sin(q) * (i ? 16 : 40), i ? 1.4 : 2.2, col, 1 - k * 2, sd + j, 0); } }
} });
both('storm', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('storm', big, { motion: big ? '폭풍의 눈에서 번개를 돌려보내기' : '하늘을 덮은 구름에서 번개를 튀기기',
    cast: function (c) { open(c).castPose(ST.mist).pose('rise', last + 0.3, 4).sfx('wind'); c.lnd = c.fx('f6_stland', { x: c.cx, y: c.cy, at: B.slice(), last: last, big: big, dur: last + 4.1 }); c.sky = c.fx('st_cloud', { x: c.cx, y: c.cy, big: big, wet: B[0], strike: B[1], dur: last + 0.95 }); },
    beat: function (c, i) { var q = c.ids && c.ids.length && c.pos(c.ids[0]), back = i === 2; if (c.sky && q) { c.sky.x = q[0]; c.sky.y = q[1]; } if (!i) { if (c.sky) c.sky.rain = c.sky.t; c.sfx('water'); if (K.G) K.G.buzz(c, 16); return; } if (!q) return; if (c.lnd) { c.lnd.o = c.lnd.o || [q[0], q[1]]; c.lnd.back = back; } if (c.sky && back) { c.sky.back = true; c.sky.strike = c.sky.t; }
      var prev = c.jump && c.jump.pts; c.jump = c.fx('st_jump', { pts: [q], from: back && prev && prev.length > 1 ? prev[prev.length - 1] : null, big: big, back: back, dur: back ? 0.8 : 0.9 }); c.boom('thunderBig').boom('quakeHit').shake(big ? 0.52 : 0.48).stop(big ? 0.07 : 0.06).flash(back ? '#fff2c0' : ST.mist, 0.09).wash(back ? ST.sun : '#6a9aff', 0.07, 0.5); c.at(0.16, function (c2) { c2.shake(0.26); }); if (K.G) K.G.buzz(c, back || !big ? [70, 30, 120] : [60, 30, 80]); },
    // 첫 적만 박자에 실린다. 실제로 튄 곳을 차례대로 모아 마지막 자리에서만 되돌린다.
    chain: function (c, a, b) { if (c.i === 1 && c.jump) c.jump.pts.push(b); },
    cancel: function (c) { if (c.sky) c.sky.t = c.sky.dur; if (c.lnd) c.lnd.dur = c.lnd.t; if (c.v && c.v.skp && c.v.skp.k === 'rise') c.v.skp = null; } });
});
// ── 콜로서스 (둘째 마당에서 다시 그림 · 붓은 K.G): 빛나는 공이 된 동료들이 차례로 떨어지고, 마지막에 은빛 강철 덩이가 하늘에서 내리꽂힌다. 땅이 강철빛으로 갈라지고 흙먼지가 인다 ──
var CL = { st: '#c8ccd4', sd: '#6a6e7a', dk: '#2a2c36', hi: '#ffffff', sh: '#000000', gd: '#ffe08a' };
X.kind('cl_drop', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var x = p.lx * 16 + 8, y = p.ly * 16 + 8, t = f * p.dur, i, top = V.cam.y + 60 / (V.k || 2);
  if (t < p.at[0]) { var ch = u01(t / p.at[0]); G.ring(g, x, y, 24 * G.out(t / 0.3), CL.st, 0.6, { w: 1.2 }); G.ring(g, x, y, 6 + 22 * (1 - ch), CL.hi, 0.3 + 0.5 * ch, { w: 1 + ch, core: false }); }      // 겨눈 자리
  for (i = 0; i < p.n; i++) { var land = p.at[i], q = u01((t - land + 0.3) / 0.3), last = i === p.n - 1, ox = last ? 0 : (hs(i, 3) - 0.5) * 24, oy = last ? 0 : (hs(i, 5) - 0.5) * 12, px = x + ox, py = y + oy;
    if (q > 0 && q < 1) { var hy = top + (py - 8 - top) * q * q, hx = px - (1 - q * q) * (last ? 24 : 36) * (i % 2 ? -1 : 1);
      G.soft(g, px, py + 2, (last ? 20 : 10) * (0.3 + 0.7 * q), '#000000', 0.25 + 0.35 * q, 0.42);
      if (last) { var tl = Math.min(80, hy - 10 - top); if (tl > 4) { G.streak(g, hx + (hx - px) * 1.4 * tl / 80, hy - 10 - tl, hx, hy - 10, 11, CL.st, 0.6); G.streak(g, hx + (hx - px) * 1.2 * tl / 80, hy - 10 - tl * 0.75, hx, hy - 10, 4, CL.hi, 0.8); }      // 강철 덩이: 웅크린 어깨의 덩어리, 가로 줄무늬와 흰 빛
        g.save(); g.translate(hx, hy - 12); g.fillStyle = CL.dk; g.beginPath(); g.moveTo(-17, 8); g.bezierCurveTo(-21, -10, -10, -22, 0, -22); g.bezierCurveTo(10, -22, 21, -10, 17, 8); g.bezierCurveTo(10, 15, -10, 15, -17, 8); g.fill(); g.fillStyle = CL.sd; g.beginPath(); g.moveTo(-15, 7); g.bezierCurveTo(-19, -9, -9, -20, 0, -20); g.bezierCurveTo(9, -20, 19, -9, 15, 7); g.bezierCurveTo(9, 13, -9, 13, -15, 7); g.fill(); g.fillStyle = CL.st; g.beginPath(); g.moveTo(-13, 3); g.bezierCurveTo(-16, -9, -8, -18, -1, -18); g.bezierCurveTo(4, -18, 7, -12, 5, -3); g.bezierCurveTo(0, 6, -9, 7, -13, 3); g.fill(); g.strokeStyle = CL.dk; g.lineWidth = 0.9; g.beginPath(); for (var k = 0; k < 4; k++) { g.moveTo(-14 + k, -10 + k * 5.4); g.quadraticCurveTo(0, -13 + k * 5.4, 14 - k, -10 + k * 5.4); } g.stroke(); g.fillStyle = CL.hi; g.beginPath(); g.ellipse(-7, -11, 3, 5.6, 0.5, 0, PI * 2); g.fill(); g.restore(); G.glow(g, hx, hy, 18, CL.hi, 0.5); }
      else { var tl2 = Math.min(50, hy - 6 - top); if (tl2 > 4) G.streak(g, hx + (hx - px) * 1.2 * tl2 / 50, hy - 6 - tl2, hx, hy - 6, 4, CL.gd, 0.8); G.orb(g, hx, hy - 6, 5, CL.gd, 1); } }      // 공처럼 웅크려 나는 동료 (빛 덩이)
    var b = (t - land) / (last ? 0.8 : 0.45); if (b >= 0 && b < 1) { var R = last ? (p.big ? 44 : 38) : 18;
      if (b < 0.2) G.glow(g, px, py - 4, R * (0.5 + b * 1.4), last ? CL.st : CL.gd, (0.2 - b) / 0.2 * (last ? 0.45 : 0.4)); if (last) { G.ring(g, px, py + 2, R * (0.4 + 2.6 * G.out(b)), CL.hi, (1 - b) * 0.7, { w: 2, sq: 0.6 }); G.ring(g, px, py + 2, R * (0.3 + 1.9 * G.out(b)), CL.sd, (1 - b) * (1 - b), { w: 7 * (1 - b) + 1, sq: 0.6 }); } G.hit(g, px, py - 2, R * 0.8, b, last ? CL.hi : CL.gd, i + 2); G.ring(g, px, py + 2, R * (0.3 + 1.1 * G.out(b)), last ? CL.st : CL.gd, (1 - b) * (1 - b), { w: (last ? 5 : 2.4) * (1 - b) + 1 });
      if (!V.lite) { G.debris(g, px, py, b, i + 6, '#8a7456', { n: last ? 12 : 4, r: R * 1.2, h: last ? 32 : 16, s: last ? 3.2 : 2.2 }); if (last) G.sparks(g, px, py - 4, b, 9, CL.hi, { n: 14, r: R * 1.4, up: 0.8, len: 8 }); }
      G.dust(g, px, py + 2, b, i + 11, (last ? 0.8 : 0.5) * (1 - b * b), false); } }
} });
X.kind('cl_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var a = Math.min(1, f * p.dur * 10) * fade(f, 0.55); G.soft(g, x, y + 2, p.r * 1.3, '#0c0c12', 0.75 * a, 0.8); G.soft(g, x, y + 2, p.r * 0.7, '#060608', 0.75 * a, 0.8); G.crack(g, x, y - 2, p.r, 5, 0.95 * a, CL.st); G.glow(g, x, y + 2, p.r * 0.6, CL.st, 0.35 * a * (1 - u01(f * 2)), 0.8); var i; g.save(); g.globalAlpha *= a; for (i = 0; i < (V.lite ? 3 : 7); i++) { var an = i / 7 * PI * 2 + 0.4, d = p.r * (0.75 + 0.5 * hs(i, 3)), sx = x + cos(an) * d, sy = y + 2 + sin(an) * d * 0.7, h = 5 + 6 * hs(i, 5), lean = (hs(i, 7) - 0.5) * 5; g.fillStyle = CL.dk; poly(g, [sx - 3, sy + 1, sx + lean - 0.6, sy - h - 1, sx + 3.4, sy + 1]); g.fillStyle = CL.sd; poly(g, [sx - 2.2, sy, sx + lean, sy - h, sx + 2.4, sy]); g.fillStyle = CL.st; poly(g, [sx - 2.2, sy, sx + lean, sy - h, sx - 0.2, sy]); } g.restore(); } });      // 둘레에 박혀 남는 강철 조각
both('colossus', function (big, S, B) {
  var dl = big ? 0.49 : 0.6, last = B[B.length - 1], dur = dl + last + 0.9;
  K.reg('colossus', big, { motion: big ? '동무들과 강철 몸으로 함께 떨어지기' : '동료를 공처럼 던지고 내리꽂기',
    cast: function (c) { open(c).dim(dur).castPose(CL.st).pose('rise', dl, 4).sfx('leap'); c.fx('cl_drop', { lx: c.cx, ly: c.cy, n: B.length, at: B.map(function (b) { return dl + b; }), big: big, dur: dur }); c.flash(CL.hi, 0.04); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; c.boom(L ? 'slam' : 'quakeHit').shake(L ? (big ? 0.48 : 0.4) : 0.18).stop(L ? 0.08 : 0.02).light(c.cx, c.cy, 40, L ? CL.hi : CL.gd, L ? 0.8 : 0.5, 0.3); if (G) G.buzz(c, L ? [80, 40, 140] : 22);
      if (L) { c.boom('quakeHit').flash(CL.hi, 0.09).fx('cl_pit', { x: c.cx, y: c.cy, r: big ? 46 : 38, dur: 4.6 }); c.at(0.18, function (c2) { c2.shake(0.24); }); c.burst(c.cx, c.cy, [CL.st, CL.sd, CL.hi], 14, { spd: 100, up: 60, grav: 160, life: 0.6, size: 3 }); } } });
});

})();
