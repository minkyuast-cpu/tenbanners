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
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame, W = '#ffffff';
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function fade(f, a) { return f > a ? Math.max(0, (1 - f) / (1 - a)) : 1; }
function el(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI * 2); }
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); return c; }
function both(id, fn) { [false, true].forEach(function (big) { var S = DS.SKILLS[DS.wiUlt(id, big)]; if (S) fn(big, S, S.beats || [0.3]); }); }
function ids(c, n) { var a = []; c.hits(function (x, y, k, u) { if (u) a.push(u.id); }, n || 8); return a; }
function px(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x * 16 + 8, w.y * 16 + 4] : null; }

// ── 오로치마루 (둘째 마당에서 다시 그림 · 붓은 K.G): 허물이 갈라져 흩어지고, 비늘 무늬의 흰 뱀이 보랏빛 자취를 남기며 미끄러진다. 각성은 길 끝에서 여덟 머리가 부채로 솟는다 ──
var OR = { w: '#ece6f4', hi: '#ffffff', sd: '#9a8ab8', dk: '#3a2a5a', tg: '#c8303a', eye: '#ffd23a', vio: '#b07aff' };
function snake(g, pts, w, head) {      // 어두운 테 · 그늘 · 흰 등, 등의 비늘 점, 머리에는 노란 눈과 갈라진 혀
  var i; g.lineCap = 'round'; g.lineJoin = 'round';
  [[OR.dk, w + 2.4], [OR.sd, w], [OR.w, w * 0.62], [OR.hi, w * 0.2]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); for (i = 0; i < pts.length; i += 2) g[i ? 'lineTo' : 'moveTo'](pts[i], pts[i + 1] - (k === 3 ? w * 0.18 : 0)); g.stroke(); });
  if (w > 5) { g.fillStyle = OR.sd; for (i = 2; i < pts.length - 2; i += 2) { g.beginPath(); g.ellipse(pts[i], pts[i + 1] + w * 0.12, w * 0.16, w * 0.1, 0, 0, PI * 2); g.fill(); } }
  if (head) { var n = pts.length, hx = pts[n - 2], hy = pts[n - 1], a = Math.atan2(hy - pts[n - 3], hx - pts[n - 4]); frame(g, hx, hy, a, function () { g.fillStyle = OR.dk; poly(g, [-5, -w * 0.95, w * 1.2, -w * 0.55, w * 1.6, 0, w * 1.2, w * 0.55, -5, w * 0.95]); g.fillStyle = OR.w; poly(g, [-4, -w * 0.8, w * 1.1, -w * 0.4, w * 1.4, 0, w * 1.1, w * 0.4, -4, w * 0.8]); g.fillStyle = OR.sd; poly(g, [-4, 0, w * 1.4, 0, w * 1.1, w * 0.4, -4, w * 0.8]); g.fillStyle = OR.eye; g.beginPath(); el(g, w * 0.5, -w * 0.35, Math.max(1.2, w * 0.2), Math.max(1, w * 0.16)); g.fill(); g.fillStyle = '#1a1020'; g.fillRect(w * 0.46, -w * 0.5, Math.max(0.5, w * 0.07), w * 0.3); g.strokeStyle = OR.tg; g.lineWidth = 1.2; g.beginPath(); g.moveTo(w * 1.4, 0); g.lineTo(w * 2.2, 0); g.lineTo(w * 2.6, -1.6); g.moveTo(w * 2.2, 0); g.lineTo(w * 2.6, 1.6); g.stroke(); }); }
}
X.kind('or_slide', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, q = G.out(t / 0.4), a = fade(f, 0.72), L = p.len * q, c0 = cos(p.a), s0 = sin(p.a), pts = [], i, n = 18, tt = V.calmN ? 0 : time * 10, ex = x + c0 * p.len, ey = y - 4 + s0 * p.len;
  for (i = 0; i <= n; i++) { var z = i / n, d = L * z, o = sin(z * 9 - tt) * 6 * (1 - z * 0.3); pts.push(x + c0 * d - s0 * o, y - 4 + s0 * d + c0 * o); }
  G.glow(g, x + c0 * L, y - 4 + s0 * L, 16, OR.vio, 0.5 * a);
  g.save(); g.globalAlpha *= a; snake(g, pts, p.big ? 9 : 7, true); g.restore();
  if (t < 0.5) { var k = t / 0.5; g.save(); g.globalAlpha *= 1 - k; for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2, d2 = 6 + 22 * G.out(k); frame(g, x + cos(an) * d2, y - 8 + sin(an) * d2 * 0.8 + 10 * k * k, an + k * 3, function () { g.fillStyle = OR.sd; poly(g, [-5, 0, 0, -3.4, 6, 0, 0, 3]); g.fillStyle = '#ece6f4cc'; poly(g, [-4, 0, 0, -2.6, 5, 0]); }); } g.restore(); G.ring(g, x, y + 4, 6 + 26 * G.out(k), OR.vio, (1 - k) * 0.8, { w: 1.8 }); }      // 갈라져 흩어지는 허물
  if (q >= 1 && t < 0.95) { var h = u01((t - 0.4) / 0.5); G.hit(g, ex, ey, p.big ? 30 : 24, h, OR.vio, 4); G.ring(g, ex, ey + 8, 10 + 40 * G.out(h), OR.w, (1 - h) * (1 - h), { w: 3 });
    if (p.big) { g.save(); g.globalAlpha *= Math.min(1, h * 5) * (1 - u01((h - 0.7) / 0.3)); for (i = 0; i < 8; i++) { var fa = p.a + (i - 3.5) * 0.32, rise = G.back(u01(h * 2.4 - i * 0.05)), hp = [], j; for (j = 0; j <= 5; j++) hp.push(ex + cos(fa) * j * 5 * rise + sin(tt * 0.4 + i) * j * 0.6, ey + 6 + sin(fa) * j * 2.4 * rise - j * 7 * rise); snake(g, hp, 3.6, true); } g.restore(); }      // 부채로 솟는 여덟 머리
    if (!V.lite) G.sparks(g, ex, ey, h, 6, OR.vio, { n: 10, r: 34, up: 0.7, len: 7 }); }
} });
X.kind('or_trail', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지나간 자리: 어두운 자취와 보랏빛 안개가 천천히 걷힌다
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.5), q = G.out(t / 0.4), c0 = cos(p.a), s0 = sin(p.a), i, n = Math.max(3, Math.round(p.len / 12)), tm = G.t(V, time); y += 6;
  for (i = 0; i <= n * q; i++) { var d = p.len * i / n; G.soft(g, x + c0 * d, y + s0 * d, 11, '#140a20', 0.6 * a, 0.7); if (i % 2 === 0) G.glow(g, x + c0 * d + sin(tm + i) * 2, y + s0 * d - 4, 9, OR.vio, 0.28 * a, 0.7); }
} });
// 뱀인 동안 몸에 감긴 흰 뱀 (각성은 둘레에서 솟는 머리 여덟)
X.kind('or_form', { L: 1, ink: true, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.95 ? 0.85 : (1 - f) / 0.05, tt = V.calmN ? 0 : time * 3, i, pts = []; for (i = 0; i <= 10; i++) { var an = i / 10 * PI * 2.4 + tt; pts.push(t[0] + cos(an) * 8, t[1] - 2 - i * 1.6 + sin(an) * 3); } g.save(); g.globalAlpha *= a; snake(g, pts, 3.4, true); g.restore(); if (K.G) K.G.pool(g, t[0], t[1] + 8, 11, OR.vio, 0.35 * a); } });
X.kind('or_form8', { L: 1, ink: true, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.95 ? 0.8 : (1 - f) / 0.05, tt = V.calmN ? 0 : time * 2, i, j; g.save(); g.globalAlpha *= a; for (j = 0; j < 8; j++) { var an = j / 8 * PI * 2 + 0.2, sw = sin(tt + j) * 3, bx = t[0] + cos(an) * 10, by = t[1] + 4 + sin(an) * 4, pts = []; for (i = 0; i <= 4; i++) pts.push(bx + cos(an) * i * 3 + sw * i / 4, by - i * 5); snake(g, pts, 3, true); } g.restore(); if (K.G) K.G.pool(g, t[0], t[1] + 8, 15, OR.vio, 0.4 * a); } });
both('orochimaru', function (big, S, B) {
  K.reg('orochimaru', big, { motion: big ? '허물을 벗고 여덟 머리 뱀으로' : '허물을 벗고 흰 뱀으로 미끄러지기',
    cast: function (c) { open(c).dim(B[0] + 1).castPose(OR.sd).pose('shake', B[0], 2).sfx('dark'); c.o = [c.ux, c.uy]; c.light(c.ux, c.uy, 28, OR.vio, 0.5, B[0]); if (K.G) K.G.buzz(c, big ? [12, 60, 12, 60, 12, 60, 16] : 16); },
    beat: function (c) { var len = (c.tiles ? c.tiles.length : 5) * 16, G = K.G; c.fx('or_slide', { x: c.o[0], y: c.o[1], a: c.ang, len: len, big: big, dur: big ? 1.4 : 1.1 }); c.fx('or_trail', { x: c.o[0], y: c.o[1], a: c.ang, len: len, dur: 2.8 });
      c.sfx('darkWave').sfx('swoosh').shake(big ? 0.38 : 0.28).stop(0.05).wash(OR.dk, 0.06, 0.5); if (G) G.buzz(c, [60, 30, 90]); c.at(0.4, function (c2) { c2.boom('slam').shake(big ? 0.34 : 0.22).flash(OR.w, big ? 0.07 : 0.04); if (G) G.buzz(c2, big ? [70, 30, 110] : 40); });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [OR.w, OR.sd, OR.tg], 6, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 6); } });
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

// ── 데드풀 (둘째 마당에서 다시 그림 · 붓은 K.G): 돌면서 쏘는 쌍권총의 불꽃과 빛나는 총알 줄, 튀는 탄피, 엇갈려 긋는 두 칼. 각성은 뒤로 던진 수류탄이 터진다 ──
var DP = { red: '#c8102a', rd: '#7a0a18', blk: '#1a0a0a', fl: '#ffd27a', fl2: '#ff8a2a', st: '#c8ccd4', br: '#d8a83a' };
X.kind('dp_guns', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 10) * fade(f, 0.85), spin = (V.calmN ? 0.3 : t * 9), i, fire = Math.floor(t * 22) % 2 === 0;
  [0, PI].forEach(function (o, n) { var an = spin + o, hx = x + cos(an) * 16, hy = y - 9 + sin(an) * 8;
    g.save(); g.globalAlpha *= a; frame(g, hx, hy, an, function () { g.scale(2.1, 2.1); g.fillStyle = '#000000'; poly(g, [-0.8, -2.4, 9.8, -2.4, 9.8, 2, 3.8, 2, 2.8, 4.8, -0.8, 4.8]); g.fillStyle = '#3a3a44'; poly(g, [0, -1.6, 9, -1.6, 9, 1.2, 3, 1.2, 2, 4, 0, 4]); g.fillStyle = '#8a8e9a'; poly(g, [0.6, -1.4, 8.6, -1.4, 8.6, -0.5, 0.6, -0.5]); g.fillStyle = DP.rd; poly(g, [0.4, 1.4, 2.6, 1.4, 1.8, 3.8, 0.4, 3.8]); }); g.restore();
    if (fire && !V.calmN) { var mx = hx + cos(an) * 21, my = hy + sin(an) * 21; G.flare(g, mx, my, 17, DP.fl, a, an); G.streak(g, mx, my, mx + cos(an) * 60, my + sin(an) * 60, 1.4, DP.fl, a * 0.7); G.streak(g, mx, my, mx + cos(an + 0.16) * 50, my + sin(an + 0.16) * 50, 1, '#ffffff', a * 0.6); G.glow(g, mx, my, 9, DP.fl2, 0.7 * a); G.streak(g, mx + cos(an) * 20, my + sin(an) * 20, mx, my, 3.4, DP.fl2, a * 0.9); } });
  if (!V.lite) { g.save(); for (i = 0; i < 6; i++) { var z = (t * 3 + i / 6) % 1, cx = x + (i % 2 ? 1 : -1) * (6 + 12 * z) + (hs(i, 3) - 0.5) * 6, cy = y - 10 - 16 * sin(z * PI) + 12 * z; g.globalAlpha = a * (1 - z * z); g.save(); g.translate(cx, cy); g.rotate(z * 9 + i); g.fillStyle = '#6a4a10'; g.fillRect(-2, -1.2, 4, 2.4); g.fillStyle = DP.br; g.fillRect(-1.6, -0.8, 3.2, 1.2); g.restore(); } g.restore(); }      // 튀는 탄피
  G.pool(g, x, y + 8, 14, DP.fl2, 0.35 * a);
} });
// 총알 한 묶음 (한 조각이 모두 그린다): 빛나는 줄과 맞은 자리의 불티
X.kind('dp_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i, j, a = 1 - f, sy = y - 9;
  p.to.forEach(function (id, k) { var w = V.vu && V.vu[id]; if (!w) return; var tx = w.x * 16 + 8, ty = w.y * 16 + 2;
    for (j = 0; j < 2; j++) { var q = u01(f * 2 - j * 0.45 - k * 0.08); if (q <= 0) continue; var ox = (hs(j + p.sd, k) - 0.5) * 9, oy = (hs(k, j + p.sd) - 0.5) * 7, e = Math.min(1, q * 2.4), hx = x + (tx + ox - x) * e, hy = sy + (ty + oy - sy) * e;
      if (e < 1) { G.streak(g, x + (tx + ox - x) * Math.max(0, e - 0.6), sy + (ty + oy - sy) * Math.max(0, e - 0.6), hx, hy, 2.2, DP.fl2, 0.8); G.streak(g, x + (tx + ox - x) * Math.max(0, e - 0.4), sy + (ty + oy - sy) * Math.max(0, e - 0.4), hx, hy, 0.9, '#ffffff', 1); } else { var h = (q - 0.42) / 0.58; G.flare(g, tx + ox, ty + oy, 5 + 4 * h, '#ffffff', 1 - h, j + k); G.glow(g, tx + ox, ty + oy, 7, DP.fl2, (1 - h) * 0.7); if (!V.lite) G.sparks(g, tx + ox, ty + oy, h, k * 3 + j + p.sd, DP.fl, { n: 3, r: 10, up: 0.4, len: 4 }); } } });
} });
// 무리를 가로지르는 큰 X 와 땅에 남는 두 줄 칼자국
X.kind('dp_x', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = fade(f, 0.55), j; x += p.cx * 16; y += p.cy * 16;
  for (j = 0; j < 2; j++) { var q = t - j * 0.08; if (q < 0) continue; var an = j ? PI - 0.75 : -0.75 + PI, ca = cos(an), sa = sin(an) * 0.75, L0 = 66, z = G.out(q / 0.07), x0 = x - ca * L0, y0 = y - 6 - sa * L0, x1 = x0 + ca * 2 * L0 * z, y1 = y0 + sa * 2 * L0 * z, hot = 1 - u01(q / 0.4);
    g.save(); g.globalAlpha *= 0.8 * a; g.lineCap = 'round'; g.strokeStyle = '#140808'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - ca * 34, y + 6 - sa * 34); g.lineTo(x - ca * 34 + ca * 68 * z, y + 6 - sa * 34 + sa * 68 * z); g.stroke(); g.strokeStyle = '#6a5a48'; g.lineWidth = 0.7; g.stroke(); g.restore(); if (j && q < 0.5) { var rk = q / 0.5; G.ring(g, x, y + 6, 10 + 50 * G.out(rk), DP.red, (1 - rk) * (1 - rk), { w: 4 * (1 - rk) + 1 }); if (!V.lite) G.dust(g, x, y + 6, rk, 7, 0.5 * (1 - rk * rk), false); } if (hot > 0) { g.save(); wvGash(g, x0, y0, x0 + ca * 2 * L0, y0 + sa * 2 * L0, z, 7, ['#1a0a0a', j ? DP.red : DP.st, '#ffffff'], Math.min(1, hot * 1.6)); g.restore(); G.glow(g, x, y - 6, 40, j ? DP.red : DP.st, hot * 0.25); if (q < 0.14) G.flare(g, x1, y1, 8, '#ffffff', 1 - q / 0.14, an); } }
} });
// 엇갈려 긋는 두 칼 (pts)
X.kind('dp_cross', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = p.pts, i;
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 8; G.slash(g, px, py, -0.8, 19, f, DP.st, { arc: 2.6, w: 0.26, dir: 1 }); G.slash(g, px, py, PI + 0.8, 19, u01(f * 1.1 - 0.08), DP.red, { arc: 2.6, w: 0.26, dir: -1 });
    if (f > 0.2 && f < 0.6) G.flare(g, px, py, 9, '#ffffff', 1 - (f - 0.2) / 0.4, 0.8); if (!V.lite) G.sparks(g, px, py, f, i + 4, DP.st, { n: 6, r: 20, up: 0.4, len: 6 }); G.ring(g, px, py + 8, 6 + 18 * G.out(f), DP.red, (1 - f) * (1 - f), { w: 1.8 }); }
} });
X.kind('dp_nade', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, q = u01(t / p.go), tq = follow(V, p), tx = tq[0], ty = tq[1] + 2, bx = x + (tx - x) * q, by = y - 8 + (ty - y + 8) * q - sin(q * PI) * 34, b = t - p.go;
  if (q < 1) { G.shadow(g, bx, y + 4 + (ty - y) * q, 5, 0.3); g.save(); g.translate(bx, by); g.rotate(q * 9); g.fillStyle = '#10140c'; g.beginPath(); el(g, 0, 0, 5.6, 6.4); g.fill(); g.fillStyle = '#3a4a2a'; g.beginPath(); el(g, 0, 0, 4.6, 5.4); g.fill(); g.fillStyle = '#6a8a4a'; g.beginPath(); el(g, -1.4, -1.6, 2, 2.2); g.fill(); g.fillStyle = DP.st; g.fillRect(-1.8, -7.6, 3.6, 2.6); g.restore(); G.glow(g, bx, by, 6, DP.red, (Math.floor(t * 14) % 2) * 0.8); return; }
  var k = u01(b / 0.6), a = 1 - k;      // 터짐: 흰 섬광, 불덩이, 고리, 튀는 흙, 검은 연기
  if (b < 0.14) G.glow(g, tx, ty - 6, 44, '#ffffff', (1 - b / 0.14) * 0.8);
  if (a > 0) { G.glow(g, tx, ty - 6, 20 + 18 * G.out(k), DP.fl2, a * 0.85); G.glow(g, tx, ty - 6, 12 + 8 * G.out(k), DP.fl, a); G.hit(g, tx, ty - 6, 30, k, DP.red, 5); G.ring(g, tx, ty + 2, 12 + 44 * G.out(k), DP.fl2, a * a, { w: 4 * a + 1 });
    if (!V.lite) { G.sparks(g, tx, ty - 6, k, 7, DP.fl, { n: 14, r: 44, up: 0.8, len: 8 }); G.debris(g, tx, ty, k, 9, '#6a5a48', { n: 8, r: 36, h: 26, s: 2.8 }); } }
  var sq = u01(b / (p.dur - p.go)); G.dust(g, tx, ty - 2, sq, 13, 0.75 * (1 - sq * sq), false, ['#1c1a1e', '#3c383e', '#6a646a']); G.soft(g, tx, ty + 2, 22, '#0c0808', 0.6 * (1 - sq), 0.6);
} });
both('dpool', function (big, S, B) {
  var last = B[B.length - 1], nb = big ? 5 : 4;
  K.reg('dpool', big, { motion: big ? '총알 비와 칼, 뒤로 던진 수류탄' : '쌍권총을 돌며 쏘고 칼로 긋기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(DP.red).sfx('arrow'); c.fx('dp_guns', { x: c.ux, y: c.uy, dur: B[nb - 1] + 0.12 }); c.o = [c.ux, c.uy]; if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { var G = K.G;
      if (i < nb) { c.fx('dp_shot', { x: c.o[0], y: c.o[1], to: ids(c, 4), sd: i, dur: 0.3 }); c.sfx('arrow').sfx('tap').shake(0.1).light(c.o[0], c.o[1], 24, DP.fl, 0.5, 0.12); if (G) G.buzz(c, 14); return; }
      if (i === nb) { var P = []; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); }, 4); if (P.length) { var mx = 0, my = 0; P.forEach(function (q) { mx += q[0] / P.length; my += q[1] / P.length; }); c.fx('dp_x', { x: c.ux, y: c.uy, cx: mx, cy: my, dur: 2.2 }); c.fx('dp_cross', { x: c.ux, y: c.uy, pts: P, dur: 0.5 }); } c.sfx('slash').boom('slam').shake(0.3).stop(0.06).flash(DP.st, 0.06); if (G) G.buzz(c, [50, 30, 80]);
        if (big) { var t = tgt(c); c.fx('dp_nade', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, go: B[nb + 1] - B[nb], dur: B[nb + 1] - B[nb] + 1.5 }); c.sfx('swoosh'); } return; }
      var t2 = tgt(c); c.boom('boom').boom('quakeHit').shake(0.42).stop(0.07).flash('#fff2c0', 0.09).wash(DP.fl2, 0.07, 0.5).light(t2.x, t2.y, 40, DP.fl2, 0.8, 0.4); if (G) G.buzz(c, [80, 40, 130]); c.burst(t2.x, t2.y, [DP.fl, DP.fl2, DP.blk], 10, { spd: 90, up: 50, life: 0.5, size: 3 }); } });
});

// ── 갬빗: 부채에서 뽑은 카드와 실제로 꽂힌 카드는 따로 센다 ──
var GB = { pk:'#ff4aa5', rim:'#ff9edb', ink:'#280e31', red:'#d21862', gold:'#ffce60' };
// 흰 앞면의 붉은 마름모와 자줏빛 뒷면. 뒤집히는 도중에도 종이 두께는 남긴다.
function gbCard(g,x,y,angle,size,face,ace) {
  g.save(); g.translate(Math.round(x),Math.round(y)); g.rotate(angle);
  g.scale(size*Math.max(0.15,Math.abs(face)),size);
  g.fillStyle=GB.ink; g.fillRect(-4,-7,8,14); g.fillRect(-5,-6,10,12);
  g.fillStyle=ace?GB.gold:GB.pk; g.fillRect(-4,-6,8,12);
  g.fillStyle=face<0?'#66154e':'#fff6ea'; g.fillRect(-3,-5,6,10);
  g.fillStyle=face<0?GB.rim:GB.red; g.fillRect(-3,-5,1,1); g.fillRect(2,4,1,1);
  g.fillRect(-1,-3,2,6); g.fillRect(-2,-2,4,4); g.fillRect(-3,-1,6,2);
  g.fillStyle=face<0?GB.ink:ace?GB.gold:GB.pk; g.fillRect(-1,-1,2,2);
  if (ace) { g.fillStyle=W; g.fillRect(-1,-1,1,1); g.fillRect(-4,-6,4,1); g.fillRect(-4,-6,1,3); }
  g.restore();
}
function gbPins(g,x,y,count,hot) {
  for (var j=0;j<count;j++) {
    var d=j-(count-1)*0.5;
    gbCard(g,x+5*d,y+6+Math.abs(d)*2-hot*2,d*0.52,0.61+hot*0.12,j===0?-1:1,false);
  }
  g.fillStyle=hot>0.6?W:GB.pk; g.fillRect(Math.round(x)-3,Math.round(y)+9,6,1);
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
    for (i=lean?0:10;i>=0;i--) {
      z=q-i*0.031; if (z<0) continue;
      a=sin(z*PI); tx=x+dx*z+side*12*a; ty=y+dy*z-(15+7*side)*a;
      if (b) { tx+=a*12*cos(z*6+j*2); ty+=a*10*sin(z*6+j*2); }
      if (i) {
        g.fillStyle=i<4?W:i<8?GB.pk:GB.rim;
        g.fillRect(Math.round(tx),Math.round(ty),i<5?3:2,i<7?2:1);
      } else gbCard(g,tx,ty,(z*PI+side*0.45)*(j%2?-1:1),0.88,cos(z*6),false);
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
  gbCard(g,x+a*6,y-7-47*(1-q)*(1+0.32*q),a*0.33,1.9,1-0.19*a*a,true);
} });
X.kind('gb_charge', { ink:true, L:1, draw:function(g,p,f,time,V) {
  var at=K.doomPoint(V,p); if (!at) return;
  var b=p.a.big, still=V.calmN, lean=still||V.lite||V.fxK<1, x=at[0], y=at[1];
  if (p.a.breakAt==null) {
    var q=u01(1-(p.mark.t-V.gclk)/p.a.seed.dur);
    gbPins(g,x,y,p.ctx.hand[p.tid]||1,still?q:q+0.3*(1-q)*sin(q*PI*6));
    return;
  }
  var t=V.gclk-p.a.breakAt, n=lean?3:b?8:6, i,a,r,u,h,tx,ty;
  if (t>0.93) return;
  g.save(); g.translate(Math.round(x),Math.round(y+4));
  // 분홍빛이 바닥을 훑고 종이의 양쪽이 갈라진다. 숫자가 뜨는 위쪽은 짧게.
  if (t<0.36) {
    g.globalAlpha*=u01((0.36-t)*5);
    r=still?8:Math.round((b?29:21)*out((t+0.035)*5));
    h=still?4:Math.round((b?13:10)*u01(1-t*3));
    gbFlare(g,0,0,r);
    if (h>2) {
      g.fillStyle=GB.rim; g.fillRect(-h,-h+2,2*h,2*h-4); g.fillRect(2-h,-h,2*h-4,2*h);
      g.fillStyle=W; g.fillRect(1-h,-h+3,2*h-2,2*h-6); g.fillRect(3-h,1-h,2*h-6,2*h-2);
      g.fillRect(-1,-h-3,2,2*h+6);
    }
  }
  g.restore();
  if (still) return;
  for (i=0;i<n;i++) {
    u=u01(t/(0.56+0.37*hs(i,4))); if (u>=1) continue;
    a=i*PI*2/n+p.sd; h=4*u*(1-u); r=(b?41:31)*out(u);
    tx=x+cos(a)*r; ty=y+5+sin(a)*r*0.52-h*(4+15*hs(i,3));
    g.save(); g.translate(Math.round(tx),Math.round(ty)); g.rotate(a+u*7);
    g.globalAlpha*=u01((1-u)*3);
    if (i%2) {
      g.fillStyle=b?GB.gold:GB.rim; g.fillRect(-1,-3,2,6);
      g.fillStyle=W; g.fillRect(-2,-1,4,2);
    } else {
      g.fillStyle=GB.ink; g.fillRect(-3,-4,5,7); g.fillRect(-3,3,3,2);
      g.fillStyle=b?GB.gold:GB.pk; g.fillRect(-2,-3,3,5);
      g.fillStyle=W; g.fillRect(-1,-3,2,4); g.fillRect(-2,1,2,2);
      g.fillStyle=GB.red; g.fillRect(0,-2,1,2);
    }
    g.restore();
  }
} });
// 둘째 마당에서 더한 끝내기 (붓은 K.G): 카드가 터지는 순간의 분홍 불덩이와 고리, 흩날리는 카드 조각, 땅의 그을음
X.kind('gm_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, k = u01(t / 0.55), a = 1 - k, R = p.big ? 34 : 26, i, sq = u01(t / p.dur); y -= 4;
  G.soft(g, x, y + 10, R * 0.8, '#1a0814', 0.6 * (1 - sq * sq), 0.6);
  if (t < 0.12) G.glow(g, x, y, R * 1.1, '#ffffff', (1 - t / 0.12) * 0.4);
  if (a > 0) { G.glow(g, x, y, R * (0.6 + 0.6 * G.out(k)), GB.pk, a * 0.85); G.hit(g, x, y, R, k, GB.pk, 4); G.ring(g, x, y + 8, R * (0.3 + 1.3 * G.out(k)), GB.pk, a * a, { w: 4 * a + 1 }); G.ring(g, x, y + 8, R * (0.2 + 1 * G.out(k)), '#ffffff', a * 0.7, { w: 1.4 });
    if (!V.lite) G.sparks(g, x, y, k, 6, '#ffd0f0', { n: 10, r: R * 1.3, up: 0.7, len: 7 }); }
  g.save(); for (i = 0; i < (V.lite ? 3 : 6); i++) { var z = u01(t / 0.9 - i * 0.03); if (z <= 0 || z >= 1) continue; var an = i / 6 * PI * 2 + 0.4, d = R * (0.4 + 1.1 * G.out(z)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.6 - 18 * sin(z * PI) + 10 * z; g.globalAlpha = 1 - z * z; g.save(); g.translate(cx, cy); g.rotate(z * 8 + i); g.scale(1, V.calmN ? 1 : cos(z * 14 + i)); g.fillStyle = '#3a0a2a'; g.fillRect(-3.4, -4.6, 6.8, 9.2); g.fillStyle = i % 2 ? '#ffffff' : GB.pk; g.fillRect(-2.6, -3.8, 5.2, 7.6); g.fillStyle = i % 2 ? GB.pk : '#ffffff'; g.fillRect(-1, -1.4, 2, 2.8); g.restore(); } g.restore();      // 흩날리는 카드 조각
  var dq = u01((t - 0.1) / (p.dur - 0.1)); if (t > 0.1) G.dust(g, x, y + 6, dq, 11, 0.55 * (1 - dq * dq), false, ['#3a1a34', '#7a4a70', '#d8a8d0']);
} });
function gbBurst(c,w,a) {
  c.fx('gm_pop',{x:w.x,y:w.y,big:a.big,dur:1.3}); if (K.G) K.G.buzz(c,a.big?[60,30,100]:[40,20,60]);
  if (!c.snapped) {
    c.snapped=true; c.sfx('flip').boom('boom'); c.flash('#ffd0f0',0.06);
    if (!c.V.calmN) c.shake(a.big?0.4:0.24).stop(a.big?0.065:0.04);
  }
  if (!c.V.calmN) c.light(w.x,w.y,a.big?39:29,GB.pk,a.big?0.82:0.67,0.39);
}
both('gambit', function (big, S, B) {
  var last=B[B.length-1], shots=big?3:2;
  K.reg('gambit', big, { motion: big ? '마지막 한 장으로 판을 뒤집기' : '카드를 꽂아 두고 손가락 튕기기',
    cast:function(c) {
      open(c).dim(big?last+0.6:1).castPose(GB.pk).sfx('swoosh');
      K.trackDoom(c,big,'gb_charge',gbBurst);
      c.hand={};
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

// ── 프로페서 X (둘째 마당에서 다시 그림 · 붓은 K.G): 발밑에서 생각의 물결이 퍼지고, 아군 머리 위의 푸른 빛이 빛줄로 이어져 박자마다 빛이 오간다. 각성은 큰 별빛이 모였다 흩어진다 ──
var PX = { b: '#5ab8ff', bd: '#1a4a8a', w: '#e0f4ff' };
X.kind('px_net', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 6) * fade(f, 0.8), P = [], i, j, tm = G.t(V, time), on = u01((t - 0.12) / 0.3), last = p.at[p.at.length - 1];
  p.to.forEach(function (id) { var q = px(V, id); if (q) P.push([q[0], q[1] - 12, q[0], q[1] + 8]); });
  G.glow(g, x, y - 16, 10 + 3 * sin(tm * 5), PX.b, 0.6 * a); G.flare(g, x + 3, y - 15, 5, PX.w, 0.8 * a, tm);      // 관자놀이의 빛
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a * on; g.lineCap = 'round';
  for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) { g.strokeStyle = PX.b; g.lineWidth = 2.2; g.globalAlpha = a * on * 0.22; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); g.stroke(); g.strokeStyle = PX.w; g.lineWidth = 0.7; g.globalAlpha = a * on * 0.7; g.stroke(); }
  g.restore();
  if (!V.lite && on >= 1) for (i = 0; i < P.length; i++) { j = (i + 1) % P.length; var q2 = (tm * 0.9 + i * 0.31) % 1; G.glow(g, P[i][0] + (P[j][0] - P[i][0]) * q2, P[i][1] + (P[j][1] - P[i][1]) * q2, 3.4, PX.w, 0.9 * a * sin(PI * q2)); }      // 줄을 타고 오가는 빛
  P.forEach(function (q, k) { var r = 2.6 + (V.calmN ? 0 : sin(tm * 5 + k) * 0.6); G.orb(g, q[0], q[1], r * on, PX.b, a); G.ring(g, q[0], q[1], (r + 3) * on, PX.w, 0.5 * a, { w: 0.8, sq: 0.4, core: false });
    for (i = 0; i < p.at.length; i++) { var bq = (t - p.at[i]) / 0.5; if (bq < 0 || bq >= 1) continue; G.ring(g, q[2], q[3], 5 + 14 * G.out(bq), PX.b, (1 - bq) * (1 - bq), { w: 1.6 }); G.streak(g, q[0], q[1], q[2], q[3] - 6, 1.6, PX.w, (1 - bq) * 0.7); if (!V.lite) G.sparks(g, q[2], q[3] - 14, bq, k + i * 3, PX.w, { n: 3, r: 10, up: 1.6, grav: -16, len: 4 }); }
    var eq = (t - last - 0.05) / 0.7; if (eq > 0 && eq < 1) { G.pillar(g, q[2], q[3], 6 * (1 - eq), 56 * G.out(eq * 2), PX.b, (1 - eq) * 0.9); G.flare(g, q[0], q[1], 8 + 10 * eq, PX.w, 1 - eq, 0.4); G.ring(g, q[2], q[3], 6 + 22 * G.out(eq), PX.w, (1 - eq) * (1 - eq), { w: 2.4 }); if (!V.lite) G.sparks(g, q[0], q[1], eq, k + 31, PX.w, { n: 6, r: 18, up: 0.8, grav: -10, len: 5 }); } });
  var wq = (t - last - 0.05) / 0.6; if (wq > 0 && wq < 1) { G.ring(g, x, y + 6, 14 + 90 * G.out(wq), PX.w, (1 - wq) * (1 - wq), { w: 4 * (1 - wq) + 1, sq: 0.7 }); G.glow(g, x, y - 16, 26, PX.w, (1 - wq) * 0.6); G.flare(g, x + 3, y - 15, 10 + 16 * wq, PX.w, 1 - wq, 0.3); }      // 끝: 이어진 빛이 모두 함께 솟는다
  if (p.star) { var sq = u01((t - p.at[1]) / (last - p.at[1] + 0.3)), s = sin(sq * PI), cx = x, cy = Math.max(V.cam.y + 58 / (V.k || 2) + 26, y - 58); if (s > 0) { P.forEach(function (q) { G.streak(g, q[0], q[1], cx, cy, 1.2, PX.b, 0.5 * s * a); }); G.glow(g, cx, cy, 30 * s, PX.b, 0.7 * a); G.flare(g, cx, cy, 26 * s, PX.w, a * s, tm * 0.6); G.flare(g, cx, cy, 16 * s, PX.b, a * s, tm * 0.6 + PI / 4); if (!V.lite) G.lines(g, cx, cy, 12 * s, 30 * s, 12, 4, PX.w, 0.4 * s * a); } }      // 하나로 모인 큰 별빛
} });
X.kind('px_wave', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 퍼지는 생각의 물결
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 6) * fade(f, 0.7), i; y += 6; G.glow(g, x, y, 50, PX.bd, 0.3 * a, 0.7);
  for (i = 0; i < 3; i++) { var z = (t * 0.7 + i / 3) % 1; G.ring(g, x, y, 8 + z * 70, PX.b, a * (1 - z) * 0.7, { w: 1.4, sq: 0.7 }); }
  for (i = 0; i < p.at.length; i++) { var q = (t - p.at[i]) / 0.6; if (q > 0 && q < 1) G.ring(g, x, y, 10 + 80 * G.out(q), PX.w, (1 - q) * 0.8, { w: 2.2, sq: 0.7 }); }
} });
X.kind('px_link', { L: 1, ink: true, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.9 ? 0.75 : (1 - f) / 0.1 * 0.75; if (K.G) { K.G.orb(g, t[0], t[1] - 12, 1.8, PX.b, a); } else { g.save(); g.globalAlpha = a; g.fillStyle = PX.b; el(g, t[0], t[1] - 12, 2.4, 2.4); g.fill(); g.restore(); } } });
both('profx', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('profx', big, { motion: big ? '아군의 빛을 큰 별로 모으기' : '관자놀이에 손을 대고 생각을 잇기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(PX.b).sfx('holy'); var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); }
      c.fx('px_wave', { x: c.ux, y: c.uy, at: B.slice(), dur: last + 1.2 }); c.fx('px_net', { x: c.ux, y: c.uy, to: to, star: big, at: B.slice(), dur: last + 1.1 }); if (K.G) K.G.buzz(c, 14); },
    beat: function (c, i, L) { c.sfx(i ? 'heal' : 'cle_pulse').light(c.ux, c.uy, 40, PX.b, 0.4, 0.3); if (K.G) K.G.buzz(c, L ? [30, 30, 50] : 12); if (L) c.sfx('shield').flash(PX.w, 0.07).wash(PX.b, 0.05, 0.5).shake(0.12).light(c.ux, c.uy, 60, PX.b, 0.7, 0.5); } });
});

// ── 매그니토 (둘째 마당에서 다시 그림 · 붓은 K.G): 땅에 보랏빛 자기장의 고리와 줄이 깔리고, 떠오른 쇠붙이의 고리가 박자마다 오므라든다. 끝에는 뭉친 쇠 덩어리가 떨어져 조각이 튄다 ──
var MG = { st: '#c8ccd4', sd: '#6a7080', dk: '#2a2e3a', hi: '#ffffff', red: '#c8303a', vio: '#b06aff', vd: '#4a1a8a' };
function scrap(g, x, y, a, k) { frame(g, x, y, a, function () { var P = k % 3 === 0 ? [-8, -1.4, 6, -1.4, 9, 0, 6, 1.4, -8, 1.4] : k % 3 === 1 ? [-4, -4, 4, -4, 5, 3, 0, 5, -5, 3] : [-5, -2, 5, -3, 4, 3, -4, 2]; g.save(); g.scale(1.25, 1.25); g.fillStyle = MG.dk; poly(g, P); g.restore(); g.fillStyle = MG.sd; poly(g, P); g.fillStyle = MG.st; poly(g, [P[0] * 0.8, P[1] * 0.8, P[2] * 0.8, P[3] * 0.8, P[2] * 0.6, 0, P[0] * 0.6, 0]); g.fillStyle = MG.hi; g.fillRect(-3, -1, 5, 0.7); }); }
X.kind('mg_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 자기장: 범위의 고리와 가운데로 휘어 드는 줄, 박자마다 조여 드는 물결
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.7), R = 56, k = G.out(t / 0.35), tm = G.t(V, time), i, j; y += 6;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 1.2 * k, '#0c0618', 0.55, 0.8); G.glow(g, x, y, R * k, MG.vd, 0.35, 0.8); G.ring(g, x, y, R * k, MG.vio, 0.75, { w: 1.4, sq: 0.8 });
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = MG.vio; g.lineWidth = 1; g.globalAlpha = a * 0.5; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + tm * 0.3; g.moveTo(x + cos(an) * R * k, y + sin(an) * R * k * 0.8); g.quadraticCurveTo(x + cos(an + 0.7) * R * 0.55 * k, y + sin(an + 0.7) * R * 0.44 * k, x + cos(an + 1.1) * 6, y + sin(an + 1.1) * 5); } g.stroke(); g.restore();
  for (j = 0; j < p.at.length; j++) { var q = (t - p.at[j]) / 0.45; if (q > 0 && q < 1) G.ring(g, x, y, R * (1 - 0.8 * G.out(q)), j === p.at.length - 1 ? MG.hi : MG.vio, (1 - q) * 0.9, { w: 2.2, sq: 0.8 }); }
  g.restore();
} });
X.kind('mg_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.9), i, n = p.lean ? 10 : 18, last = p.at[p.at.length - 1], nb = 0, tm = G.t(V, time), rot = V.calmN ? 0.5 : time * 1.8, lump = u01((t - last + 0.34) / 0.2), rise = G.out(t / 0.3);
  for (i = 0; i < p.at.length - 1; i++) if (t >= p.at[i]) nb = i + 1 - u01(1 - (t - p.at[i]) / 0.15) * 0;
  var sq = 1 - (p.shrink ? 0.16 : 0.1) * Math.min(nb, p.at.length - 1), R = 50 * sq * (1 - lump), cy = y - 10 - 30 * rise, dz = u01((t - last + 0.12) / 0.12), by = cy - 6 + (y - cy + 2) * dz * dz;
  g.save(); g.globalAlpha *= a;
  if (lump < 1) for (i = 0; i < n; i++) { var an = i / n * PI * 2 + rot, px0 = x + cos(an) * R, py0 = cy + sin(an) * R * 0.36; if (sin(an) < 0) g.globalAlpha = a * 0.7; else g.globalAlpha = a; scrap(g, px0, py0, an * 2 + rot, i); }      // 떠서 도는 쇠붙이의 고리
  g.globalAlpha = a;
  if (lump > 0 && t < last + 0.05) { var r2 = 6 + 7 * lump; g.save(); g.translate(x, by); g.fillStyle = MG.dk; g.beginPath(); el(g, 0, 0, r2 + 1.4, r2 * 0.94 + 1.4); g.fill(); g.fillStyle = MG.sd; g.beginPath(); el(g, 0, 0, r2, r2 * 0.94); g.fill(); g.fillStyle = MG.st; g.beginPath(); el(g, -r2 * 0.22, -r2 * 0.24, r2 * 0.68, r2 * 0.58); g.fill(); g.fillStyle = MG.hi; g.beginPath(); el(g, -r2 * 0.4, -r2 * 0.44, r2 * 0.26, r2 * 0.16); g.fill(); g.strokeStyle = MG.dk; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-r2 * 0.8, r2 * 0.2); g.lineTo(0, r2 * 0.05); g.lineTo(r2 * 0.7, r2 * 0.4); g.moveTo(0, r2 * 0.05); g.lineTo(r2 * 0.2, -r2 * 0.8); g.stroke(); g.restore();
    if (!V.lite) for (i = 0; i < 3; i++) { var ba = hs(i, Math.floor(tm * 14)) * PI * 2; G.bolt(g, x, by, x + cos(ba) * (r2 + 12), by + sin(ba) * (r2 + 9), MG.vio, 0.8, i + Math.floor(tm * 14), { jit: 3, w: 0.9, segs: 4, fork: 0 }); } }
  g.restore();
  G.glow(g, x - 9, y - 22, 6, MG.vio, 0.7 * a * (t < last ? 1 : 0)); G.glow(g, x + 9, y - 22, 6, MG.vio, 0.7 * a * (t < last ? 1 : 0));      // 든 두 손의 기운
  var b = t - last; if (b > 0 && b < 0.7) { var q = b / 0.7;      // 떨어진 자리: 흰 섬광, 보랏빛 고리, 튀는 쇳조각
    if (b < 0.14) G.glow(g, x, y, 44, '#ffffff', (1 - b / 0.14) * 0.75); G.hit(g, x, y, 32, q, MG.vio, 4); G.ring(g, x, y + 6, 12 + 56 * G.out(q), MG.st, (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 });
    if (!V.lite) { G.debris(g, x, y + 4, q, 6, MG.st, { n: 12, r: 52, h: 30, s: 3, dark: MG.dk }); G.sparks(g, x, y, q, 8, MG.vio, { n: 12, r: 46, up: 0.7, len: 8 }); } }
} });
both('magneto', function (big, S, B) {
  var last = B[B.length - 1], dur = last + 0.9;
  K.reg('magneto', big, { motion: big ? '큰 쇠 고리로 적을 조이기' : '쇠붙이를 끌어모아 덩어리로',
    cast: function (c) { open(c).dim(dur).castPose(MG.red).pose('rise', last, 3).sfx('magic').sfx('charge'); c.fx('mg_field', { x: c.ux, y: c.uy, at: B.slice(), dur: last + 2 }); c.fx('mg_ring', { x: c.ux, y: c.uy, shrink: big, at: B.slice(), lean: c.lite, dur: dur }); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'slam' : 'zap').shake(L ? (big ? 0.44 : 0.34) : 0.14).stop(L ? 0.07 : 0.02).light(c.ux, c.uy, 44, MG.vio, L ? 0.8 : 0.5, 0.3); if (G) G.buzz(c, L ? [80, 40, 130] : 24);
      c.hits(function (x, y) { c.burst(x, y - 0.4, [MG.st, MG.sd, MG.vio], L ? 6 : 2, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 8); if (L) { c.boom('quakeHit').flash(MG.hi, 0.08).wash(MG.vio, 0.07, 0.5).fx('crack', { x: c.ux, y: c.uy + 0.3, r: 34, n: 8, c: MG.vio, dur: 2.2 }); c.at(0.18, function (c2) { c2.shake(0.2); }); } } });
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

// ── 퀵실버 (둘째 마당에서 다시 그림 · 붓은 K.G): 둘레가 푸르게 멈추고 물방울이 공중에 뜬다. 은빛 잔상이 적에서 적으로 달리며 자국을 남기고, 시간이 흐르면 한꺼번에 터진다 ──
var QS = { s: '#e8eeff', sd: '#8a9ac8', b: '#5a8aff', bd: '#1c3a8a', drop: '#bfe0ff' };
X.kind('qs_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 멈춘 둘레: 가장자리가 풀리는 푸른 바닥과 테
  var G = K.G; if (!G) return; var t = f * p.dur, hold = 1 - u01((t - p.go) / 0.15), a = Math.min(1, t * 8) * hold, R = 88; if (!(a > 0)) return;
  var gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, '#1c3a8a70'); gr.addColorStop(0.7, '#1c3a8a50'); gr.addColorStop(1, '#1c3a8a00'); g.save(); g.globalAlpha *= a; g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); g.restore();
  G.ring(g, x, y, R * 0.86 * G.out(t / 0.25), QS.b, 0.5 * a, { w: 1.2, sq: 1, core: false });
} });
X.kind('qs_stop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = fade(f, 0.86), hold = t < p.go, P = [[x, y - 8]], i, rel = t - p.go;
  p.to.forEach(function (id, k) { var q = px(V, id); if (q) { p.keep = p.keep || []; p.keep[k] = [q[0], q[1] - 8]; } if (p.keep && p.keep[k]) P.push(p.keep[k]); }); P.push([x, y - 8]);
  for (i = 0; i < (p.lean ? 8 : 16); i++) { var dx = (hs(i, 3) - 0.5) * 150, dy = (hs(i, 5) - 0.5) * 90 - 18, fall = hold ? 0 : rel * rel * 160, da = a * (hold ? Math.min(1, t * 6) : 1 - u01(rel / 0.3)); if (da <= 0) continue; g.save(); g.globalAlpha *= da; g.fillStyle = QS.bd; g.beginPath(); el(g, x + dx, y + dy + fall + 0.8, 3.4, 4.6); g.fill(); g.fillStyle = QS.drop; g.beginPath(); el(g, x + dx, y + dy + fall, 2.8, 4); g.fill(); g.fillStyle = W; g.fillRect(x + dx - 1.4, y + dy + fall - 2.4, 1.4, 1.6); g.restore(); }      // 공중에 멈춘 물방울 (풀리면 떨어진다)
  var run = u01(t / (p.go - 0.1)) * (P.length - 1), j;      // 은빛 잔상의 길: 마디마다 빛줄기, 머리의 빛, 지나간 적에 남는 자국
  for (j = 1; j < P.length; j++) { var z = Math.min(1, run - j + 1); if (z <= 0) break; var A = P[j - 1], B2 = P[j], hx = A[0] + (B2[0] - A[0]) * z, hy = A[1] + (B2[1] - A[1]) * z, al = a * (hold ? 1 : 1 - u01(rel / 0.2)) * (z < 1 ? 1 : 0.45);
    G.streak(g, A[0], A[1], hx, hy, 3.2, QS.sd, al * 0.8); G.streak(g, A[0] + (hx - A[0]) * 0.4, A[1] + (hy - A[1]) * 0.4, hx, hy, 1.3, QS.s, al); if (z < 1) G.orb(g, hx, hy, 3.4, QS.s, 1);
    if (z >= 1 && j < P.length - 1) { G.slash(g, B2[0], B2[1], j * 2.1, 12, hold ? 0.5 : 0.5 + u01(rel / 0.3) * 0.5, QS.s, { arc: 2.2, w: 0.3, dir: j % 2 ? 1 : -1, stay: 0.5 }); G.ring(g, B2[0], B2[1] + 12, 9, QS.b, 0.6 * al, { w: 1 }); } }
  if (rel > 0 && rel < 0.6) { var q2 = rel / 0.6; for (j = 1; j < P.length - 1; j++) { G.hit(g, P[j][0], P[j][1], 13, q2, QS.b, j + 2); G.ring(g, P[j][0], P[j][1] + 10, 6 + 28 * G.out(q2), QS.b, (1 - q2) * (1 - q2), { w: 2.6 }); if (!V.lite) G.sparks(g, P[j][0], P[j][1], q2, j + 5, QS.drop, { n: 7, r: 24, up: 0.6, len: 6 }); } }      // 시간이 흐른다: 한꺼번에 터진다
} });
both('quicksilver', function (big, S, B) {
  var last = B[B.length - 1], dur = last + 0.7;
  K.reg('quicksilver', big, { motion: big ? '노래 한 곡 동안 적을 모아 치기' : '멈춘 세상에서 혼자 돌며 치기',
    cast: function (c) { open(c).dim(dur).castPose(QS.s).sfx('swoosh'); var to = ids(c, 4); if (!to.length) c.who(false, function (x, y, k, u) { if (u && to.length < 4) to.push(u.id); }, 4);
      c.fx('qs_field', { x: c.ux, y: c.uy, go: last, dur: last + 0.2 }); c.fx('qs_stop', { x: c.ux, y: c.uy, to: to, go: last, lean: c.lite, dur: dur }); c.wash(QS.bd, 0.08, last); if (K.G) K.G.buzz(c, 16); },
    beat: function (c, i, L) { var G = K.G; if (!L) { c.sfx('blink').sfx('tap').shake(0.1); if (G) G.buzz(c, 16); return; } c.boom('slam').boom('quakeHit').shake(big ? 0.42 : 0.32).stop(0.07).flash(QS.s, 0.08); if (G) G.buzz(c, [70, 30, 110]); c.hits(function (x, y) { c.light(x, y, 26, QS.b, 0.6, 0.25); c.burst(x, y - 0.4, [QS.s, QS.drop, QS.b], 8, { spd: 100, up: 40, life: 0.45, size: 2 }); }, 4); } });
});

// ── 스톰 (둘째 마당에서 붓의 결로 다시 그림 · 조각 이름과 칸은 그대로): 낮게 밀려오는 먹구름이 비를 뿌리고 벼락이 적에서 적으로 튄다. 각성은 구름 밑이 소용돌이치며 한가운데가 열리고 번개가 금빛으로 되돌아온다 ──
var ST = { dark:'#101632', sky:'#96edff', mist:'#e4ffff', lilac:'#cba3ff', sun:'#ffde74' };
function stLump(g, x, y, r, rim, big, lit) {      // 구름 한 덩이: 어두운 몸 · 솟은 쪽의 옅은 빛 · 번개를 받는 아랫면
  g.fillStyle = ST.dark; g.beginPath(); el(g, x, y, r * 1.25, r * 0.78); g.fill();
  g.fillStyle = big ? '#4a3a88' : '#34527a'; g.beginPath(); el(g, x - r * 0.1, y - r * 0.16, r * 1.05, r * 0.56); g.fill();
  g.fillStyle = big ? '#8a80d8' : '#7fb0cc'; g.beginPath(); el(g, x - r * 0.28, y - r * 0.38, r * 0.6, r * 0.22); g.fill();
  g.fillStyle = big ? '#241c48' : '#18283e'; g.beginPath(); el(g, x + r * 0.1, y + r * 0.22, r * 0.95, r * 0.36); g.fill();
  g.save(); g.globalAlpha *= 0.35 + 0.65 * lit; g.fillStyle = rim; g.beginPath(); el(g, x, y + r * 0.56, r * 0.8, r * 0.1); g.fill(); g.restore();
}
X.kind('st_cloud', { ink: true, L: 1, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var t = p.t, b = p.big, lean = V.lite || V.calmN, a = u01(t * 6) * u01((p.dur - t) * 2.8), q = out(t / p.wet), dx = b ? 17 : 14, spin = V.calmN ? 0 : t * 4, i, j, z, x = p.x * 16 + 8, y = p.y * 16 - 40, tm = G.t(V, time);
  var heat = u01(1 - Math.abs(t - p.strike) * 3), rim = p.back ? ST.sun : heat > 0.6 ? W : b ? ST.lilac : ST.sky;
  if (p.rain != null) { var n = lean ? 10 : b ? 30 : 20, rain = t - p.rain;      // 비: 비스듬한 빗줄기와 땅의 물 고리
    g.save(); g.lineCap = 'round'; for (i = 0; i < n; i++) { z = (rain * (V.calmN ? 0.8 : 1.9 + hs(i, 4)) + hs(i, 3) * 0.35) % 1; var rx = x + (hs(i, 7) - 0.5) * dx * 7 + (0.5 - z) * 12, ry = y + 6 + z * (40 + hs(i, 9) * 20); g.globalAlpha = a * (i % 3 ? 0.4 : 0.75); g.strokeStyle = i % 3 ? ST.sky : ST.mist; g.lineWidth = i % 3 ? 0.8 : 1.1;
      if (z < 0.88) { g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 1.6, ry + 6); g.stroke(); } else { g.beginPath(); el(g, rx, ry, 3.6 * (z - 0.88) / 0.12 + 1, 1.2); g.stroke(); } } g.restore(); }
  g.save(); g.globalAlpha *= a;
  G.glow(g, x, y + 8, b ? 56 : 44, rim, 0.14 + 0.3 * heat, 0.5);
  for (i = -3; i <= 3; i++) stLump(g, x + (V.calmN ? dx : dx + 16 * (1 - q)) * i + 2 * sin(spin + i), y - 4 + Math.abs(i) * 1.4 + 2 * cos(spin + i * 3), 14 - Math.abs(i) * 1.4, rim, b, heat);
  if (b) {      // 구름 밑이 안으로 말리며 한가운데에 밝은 틈이 열린다
    g.fillStyle = ST.dark; g.beginPath(); el(g, x, y + 2, 44 * q, 9); g.fill(); g.fillStyle = '#4a3a88'; g.beginPath(); el(g, x, y + 2, 33 * q, 6.4); g.fill();
    G.glow(g, x, y + 2, 20 * q, ST.sky, 0.7, 0.3); g.fillStyle = W; g.beginPath(); el(g, x, y + 2, 9 * q, 1.8); g.fill();
    if (!lean) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (j = 0; j < 5; j++) { g.strokeStyle = j % 2 ? ST.lilac : ST.mist; g.lineWidth = 1.5; g.globalAlpha = a * 0.8; g.beginPath(); g.ellipse(x, y + 2, (40 - j * 6) * q, (8.6 - j * 1.3), 0, spin + j * 1.3, spin + j * 1.3 + 1.5); g.stroke(); } g.restore(); }
  } else { stLump(g, x - 16 * q, y + 2, 12, rim, b, heat); stLump(g, x + 15 * q, y - 1, 14, rim, b, heat); stLump(g, x, y + 2, 15, rim, b, heat); }
  if (p.rain != null && heat > 0) { var sd = V.calmN ? 3 : Math.floor(time * 24); G.glow(g, x, y + 4, 30, W, 0.5 * heat, 0.4); if (!lean) for (i = -1; i <= 1; i += 2) G.bolt(g, x, y + 3, x + i * (26 + 8 * hs(sd, 2)), y + 9 + 4 * hs(sd, i + 3), rim, heat, sd + i, { jit: 5, w: 1.3, segs: 5 }); }      // 벼락을 머금은 구름 속의 빛
  g.restore();
} });
X.kind('st_jump', { ink: true, L: 1, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var P = p.pts, lean = V.lite || V.calmN, b = p.big, back = p.back, col = back ? '#ffb45a' : b ? '#a884ff' : '#4ac8ff', x, y, i, t, a, old, r, sd = V.calmN ? 2 : Math.floor(time * 28);
  for (i = 0; i < P.length; i++) {
    t = p.t - (V.calmN ? 0 : i * 0.047); if (t < 0) break; a = u01((0.46 - t) * 4); if (!a) continue;
    x = P[i][0] * 16 + 8; y = P[i][1] * 16 + 5; old = i ? P[i - 1] : p.from;
    if (!i) { G.bolt(g, x + (hs(sd, 1) - 0.5) * 10, y - 42, x, y, col, a, sd, { jit: 9, w: back ? 4 : b ? 3.4 : 2.8, segs: 8, fork: lean ? 0 : 3 }); G.bolt(g, x, y - 42, x, y, W, a, sd + 3, { jit: 5, w: 1.2, segs: 7 }); }      // 구름에서 내리꽂히는 첫 벼락
    if (old) { var ox = old[0] * 16 + 8, oy = old[1] * 16 + 5; G.bolt(g, ox, oy, x, y, col, a, sd + i, { jit: back ? 12 : 7, w: i ? 2 : back ? 3.4 : 2.6, segs: 7, fork: lean ? 0 : 1 }); G.bolt(g, ox, oy, x, y, W, a * 0.9, sd + i + 5, { jit: 4, w: 0.9, segs: 6 }); }      // 적에서 적으로 튀는 줄기
    r = (i ? 10 : back ? 28 : 18) * out(t * 3);
    G.glow(g, x, y - 2, i ? 10 : 18, i ? ST.sky : back ? ST.sun : W, a * 0.8); G.ring(g, x, y + 6, r, back ? ST.sun : col, a * (1 - u01(t * 2.4)), { w: i ? 1.4 : 2.6, sq: 0.4 });
    if (back && !lean) G.splash(g, x, y + 6, r, u01(t * 2.4), i + 7, ST.mist, a);      // 돌아오는 전류가 물을 튀긴다
    if (!lean) G.sparks(g, x, y - 2, u01(t * 2.4), i * 5 + 2, i ? ST.sky : back ? ST.sun : ST.mist, { n: i ? 4 : 8, r: i ? 14 : 24, up: 0.5, len: 5 });
    if (t < 0.25) G.flare(g, x, y - 2, (i ? 6 : 14) * (1 - t * 4) + 2, W, 1 - t * 4, i + 0.4);
  }
} });
// 내리꽂히는 큰 번개의 빛, 맞은 자리의 고리와 불티, 젖은 땅에 남는 그을음
X.kind('st_strike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, col = p.back ? ST.sun : ST.sky, sd = V.calmN ? 2 : Math.floor(time * 26), a = 1 - u01((t - 0.12) / 0.3), top = y - 52, k = u01(t / 0.6);
  if (a > 0) { G.bolt(g, x + (hs(sd, 1) - 0.5) * 16, top, x, y - 4, col, a, sd, { jit: 9, w: p.big ? 3 : 2.4, segs: 8, fork: 3 }); G.bolt(g, x + (hs(sd, 2) - 0.5) * 26, top, x, y - 4, '#ffffff', a * 0.8, sd + 4, { jit: 12, w: 1, segs: 8, fork: 2 }); G.glow(g, x, y - 6, 26, '#ffffff', a * 0.7); }
  G.hit(g, x, y - 4, p.big ? 30 : 24, k, col, 5); G.ring(g, x, y + 6, 10 + (p.big ? 50 : 38) * G.out(k), col, (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 });
  if (!V.lite) { G.sparks(g, x, y - 4, k, 7, col, { n: 12, r: 36, up: 0.8, len: 7 }); G.splash(g, x, y + 6, 18, k, 9, ST.sky, 0.8); }
} });
X.kind('st_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var a = Math.min(1, f * p.dur * 10) * fade(f, 0.5), sd = V.calmN ? 2 : Math.floor(time * 8); y += 6; G.soft(g, x, y, 24, '#080a14', 0.7 * a, 0.7); G.crack(g, x, y - 4, 20, 5, 0.9 * a, ST.sky); if (!V.lite && f < 0.6 && hs(sd, 3) > 0.5) G.bolt(g, x, y, x + (hs(sd, 5) - 0.5) * 40, y + (hs(sd, 7) - 0.5) * 18, ST.sky, 0.7 * a, sd, { jit: 3, w: 0.8, segs: 4, fork: 0 }); } });
both('storm', function (big, S, B) {
  var last = B[B.length-1];
  K.reg('storm', big, { motion: big ? '폭풍의 눈에서 번개를 돌려보내기' : '구름을 모아 번개를 튀기기',
    cast: function (c) {
      open(c).dim(last+0.42).castPose(ST.mist).pose('rise',last+0.3,4).sfx('wind');
      c.sky = c.fx('st_cloud', { x:c.cx, y:c.cy, big:big, wet:B[0], strike:B[1], dur:last+0.53 });
    },
    beat: function (c, i) {
      var q = c.ids && c.ids.length && c.pos(c.ids[0]), back = i === 2;
      if (c.sky && q) { c.sky.x = q[0]; c.sky.y = q[1]; }
      if (!i) { if (c.sky) c.sky.rain = c.sky.t; c.sfx('water'); if (K.G) K.G.buzz(c, 16); return; }
      if (!q) return;
      if (c.sky && back) { c.sky.back = true; c.sky.strike = c.sky.t; }
      var prev = c.jump && c.jump.pts;
      c.jump = c.fx('st_jump', { pts:[q], from:back && prev && prev.length > 1 ? prev[prev.length-1] : null,
        big:big, back:back, dur:back ? 0.46 : big ? 0.75 : 0.66 });
      c.light(q[0],q[1],big ? 32 : 23,back ? ST.sun : ST.sky,c.calm ? 0.23 : 0.6,0.32);
      c.boom('thunderBig').shake(big ? 0.38 : 0.28).stop(big ? 0.06 : 0.04).flash(ST.mist,0.05);
      c.fx('st_strike', { x:q[0], y:q[1], big:big, back:back, dur:0.7 }); if (!back) c.fx('st_scar', { x:q[0], y:q[1], dur:2.6 }); if (K.G) K.G.buzz(c, back || !big ? [70,30,120] : [60,30,80]); if (back) c.wash(ST.sun,0.07,0.5);
    },
    // 첫 적만 박자에 실린다. 실제로 튄 곳을 차례대로 모아 마지막 자리에서만 되돌린다.
    chain: function (c, a, b) { if (c.i === 1 && c.jump) c.jump.pts.push(b); },
    cancel: function (c) { if (c.sky) c.sky.t = c.sky.dur; if (c.v && c.v.skp && c.v.skp.k === 'rise') c.v.skp = null; }
  });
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
