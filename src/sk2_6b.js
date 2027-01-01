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

// ── 오로치마루: 허물을 벗고 솟는 긴 흰 뱀 (각성은 머리 여덟) ──
var OR = { w: '#ece6f4', sd: '#9a8ab8', dk: '#3a2a5a', tg: '#c8303a', eye: '#ffd23a' };
function snake(g, pts, w, head) {
  var i; g.lineCap = 'round'; g.lineJoin = 'round';
  [[OR.dk, w + 2], [OR.sd, w], [OR.w, w * 0.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); for (i = 0; i < pts.length; i += 2) g[i ? 'lineTo' : 'moveTo'](pts[i], pts[i + 1]); g.stroke(); });
  if (head) { var n = pts.length, hx = pts[n - 2], hy = pts[n - 1], a = Math.atan2(hy - pts[n - 3], hx - pts[n - 4]); frame(g, hx, hy, a, function () { g.fillStyle = OR.w; poly(g, [-4, -w * 0.8, w * 1.1, -w * 0.4, w * 1.4, 0, w * 1.1, w * 0.4, -4, w * 0.8]); g.fillStyle = OR.eye; el(g, w * 0.5, -w * 0.35, 1.4, 1.4); g.fill(); g.strokeStyle = OR.tg; g.lineWidth = 1.2; g.beginPath(); g.moveTo(w * 1.4, 0); g.lineTo(w * 2.2, 0); g.lineTo(w * 2.6, -1.6); g.moveTo(w * 2.2, 0); g.lineTo(w * 2.6, 1.6); g.stroke(); }); }
}
X.kind('or_slide', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.45)), a = fade(f, 0.7), L = p.len * q, c0 = cos(p.a), s0 = sin(p.a), pts = [], i, n = 16, t = V.calmN ? 0 : time * 10;
  for (i = 0; i <= n; i++) { var z = i / n, d = L * z, o = sin(z * 9 - t) * 6 * (1 - z * 0.3); pts.push(x + c0 * d - s0 * o, y - 4 + s0 * d + c0 * o); }
  g.save(); g.globalAlpha = a; snake(g, pts, p.big ? 9 : 7, true);
  g.globalAlpha = a * (1 - q); g.fillStyle = OR.sd; for (i = 0; i < 6; i++) { var an = i / 6 * PI * 2; poly(g, [x, y - 6, x + cos(an) * 12, y - 6 + sin(an) * 10, x + cos(an + 0.4) * 8, y - 6 + sin(an + 0.4) * 7]); }      // 갈라지는 허물
  g.restore();
} });
// 뱀인 동안 몸에 감긴 흰 뱀 (각성은 둘레에서 솟는 머리 여덟)
X.kind('or_form', { L: 1, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.95 ? 0.85 : (1 - f) / 0.05, tt = V.calmN ? 0 : time * 3, i, pts = []; for (i = 0; i <= 10; i++) { var an = i / 10 * PI * 2.4 + tt; pts.push(t[0] + cos(an) * 8, t[1] - 2 - i * 1.6 + sin(an) * 3); } g.save(); g.globalAlpha = a; snake(g, pts, 3.4, true); g.restore(); } });
X.kind('or_form8', { L: 1, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.95 ? 0.8 : (1 - f) / 0.05, tt = V.calmN ? 0 : time * 2, i, j; g.save(); g.globalAlpha = a; for (j = 0; j < 8; j++) { var an = j / 8 * PI * 2 + 0.2, sw = sin(tt + j) * 3, bx = t[0] + cos(an) * 10, by = t[1] + 4 + sin(an) * 4, pts = []; for (i = 0; i <= 4; i++) pts.push(bx + cos(an) * i * 3 + sw * i / 4, by - i * 5); snake(g, pts, 3, true); } g.restore(); } });
both('orochimaru', function (big, S, B) {
  K.reg('orochimaru', big, { motion: big ? '허물을 벗고 여덟 머리 뱀으로' : '허물을 벗고 흰 뱀으로 미끄러지기',
    cast: function (c) { open(c).dim(B[0] + 0.8).castPose(OR.sd).sfx('dark'); c.o = [c.ux, c.uy]; },
    beat: function (c) { c.fx('or_slide', { x: c.o[0], y: c.o[1], a: c.ang, len: (c.tiles ? c.tiles.length : 5) * 16, big: big, dur: 0.9 });
      c.sfx('darkWave').shake(big ? 0.36 : 0.26).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [OR.w, OR.sd, OR.tg], 6, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 6); } });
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
    cast: function (c) { open(c).dim(last + 0.6).castPose(WV.yl).pose(big ? 'shake' : 'sink', 0.25, 2).sfx(big ? 'shout' : 'slash').sfx('stab'); c.fx('wv_out', { tid: c.u.id, lx: c.ux, ly: c.uy, big: big, dur: last + 0.5 }); if (K.G) K.G.buzz(c, big ? [20, 30, 40] : 18); },
    beat: function (c, i, L) { var P = [], G = K.G; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); }, 8);
      if (P.length) c.fx('wv_rake', { x: c.ux, y: c.uy, pts: P, an: -0.7 + i * 1.1, fin: L, sd: i + 2, dur: L ? 0.5 : 0.3 }); if (L && P.length) c.fx('wv_scar', { x: c.ux, y: c.uy, pts: P, dur: 2.6 });
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big ? 0.4 : 0.3) : 0.12).stop(L ? 0.06 : 0.015).lunge(cos(i * 1.7), sin(i * 1.7)); if (G) G.buzz(c, L ? [60, 30, 90] : 18);
      if (L) { c.flash(WV.st, 0.06).light(c.ux, c.uy, 40, WV.yl, 0.6, 0.3); c.hits(function (x, y) { c.burst(x, y - 0.4, [WV.st, WV.red, WV.yl], 6, { spd: 80, up: 30, life: 0.4, size: 2 }); }, 8); } } });
});

// ── 데드풀 (둘째 마당에서 다시 그림 · 붓은 K.G): 돌면서 쏘는 쌍권총의 불꽃과 빛나는 총알 줄, 튀는 탄피, 엇갈려 긋는 두 칼. 각성은 뒤로 던진 수류탄이 터진다 ──
var DP = { red: '#c8102a', rd: '#7a0a18', blk: '#1a0a0a', fl: '#ffd27a', fl2: '#ff8a2a', st: '#c8ccd4', br: '#d8a83a' };
X.kind('dp_guns', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 10) * fade(f, 0.85), spin = (V.calmN ? 0.3 : t * 9), i, fire = Math.floor(t * 22) % 2 === 0;
  [0, PI].forEach(function (o, n) { var an = spin + o, hx = x + cos(an) * 14, hy = y - 9 + sin(an) * 6;
    g.save(); g.globalAlpha *= a; frame(g, hx, hy, an, function () { g.scale(1.5, 1.5); g.fillStyle = '#000000'; poly(g, [-0.8, -2.4, 9.8, -2.4, 9.8, 2, 3.8, 2, 2.8, 4.8, -0.8, 4.8]); g.fillStyle = '#3a3a44'; poly(g, [0, -1.6, 9, -1.6, 9, 1.2, 3, 1.2, 2, 4, 0, 4]); g.fillStyle = '#8a8e9a'; poly(g, [0.6, -1.4, 8.6, -1.4, 8.6, -0.5, 0.6, -0.5]); g.fillStyle = DP.rd; poly(g, [0.4, 1.4, 2.6, 1.4, 1.8, 3.8, 0.4, 3.8]); }); g.restore();
    if (fire && !V.calmN) { var mx = hx + cos(an) * 15, my = hy + sin(an) * 15; G.flare(g, mx, my, 8, DP.fl, a, an); G.streak(g, mx + cos(an) * 12, my + sin(an) * 12, mx, my, 2.6, DP.fl2, a * 0.9); } });
  if (!V.lite) { g.save(); for (i = 0; i < 6; i++) { var z = (t * 3 + i / 6) % 1, cx = x + (i % 2 ? 1 : -1) * (6 + 12 * z) + (hs(i, 3) - 0.5) * 6, cy = y - 10 - 16 * sin(z * PI) + 12 * z; g.globalAlpha = a * (1 - z * z); g.save(); g.translate(cx, cy); g.rotate(z * 9 + i); g.fillStyle = '#6a4a10'; g.fillRect(-2, -1.2, 4, 2.4); g.fillStyle = DP.br; g.fillRect(-1.6, -0.8, 3.2, 1.2); g.restore(); } g.restore(); }      // 튀는 탄피
  G.pool(g, x, y + 8, 14, DP.fl2, 0.35 * a);
} });
// 총알 한 묶음 (한 조각이 모두 그린다): 빛나는 줄과 맞은 자리의 불티
X.kind('dp_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i, j, a = 1 - f, sy = y - 9;
  p.to.forEach(function (id, k) { var w = V.vu && V.vu[id]; if (!w) return; var tx = w.x * 16 + 8, ty = w.y * 16 + 2;
    for (j = 0; j < 2; j++) { var q = u01(f * 2 - j * 0.45 - k * 0.08); if (q <= 0) continue; var ox = (hs(j + p.sd, k) - 0.5) * 9, oy = (hs(k, j + p.sd) - 0.5) * 7, e = Math.min(1, q * 2.4), hx = x + (tx + ox - x) * e, hy = sy + (ty + oy - sy) * e;
      if (e < 1) G.streak(g, x + (tx + ox - x) * Math.max(0, e - 0.5), sy + (ty + oy - sy) * Math.max(0, e - 0.5), hx, hy, 1.3, DP.fl, 0.95); else { var h = (q - 0.42) / 0.58; G.flare(g, tx + ox, ty + oy, 5 + 4 * h, '#ffffff', 1 - h, j + k); G.glow(g, tx + ox, ty + oy, 7, DP.fl2, (1 - h) * 0.7); if (!V.lite) G.sparks(g, tx + ox, ty + oy, h, k * 3 + j + p.sd, DP.fl, { n: 3, r: 10, up: 0.4, len: 4 }); } } });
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
      if (i === nb) { var P = []; c.hits(function (x, y) { P.push([x - c.ux, y - c.uy]); }, 4); if (P.length) c.fx('dp_cross', { x: c.ux, y: c.uy, pts: P, dur: 0.5 }); c.sfx('slash').boom('slam').shake(0.3).stop(0.06).flash(DP.st, 0.06); if (G) G.buzz(c, [50, 30, 80]);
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
function gbBurst(c,w,a) {
  if (!c.snapped) {
    c.snapped=true; c.sfx('flip').boom('boom');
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
  if (cur < 0) return; var q = u01((t - p.at[cur] + p.sp) / (p.sp + 0.08)), last = p.line && cur === n - 1, sw = cur % 2 ? 1 - q : q, an = p.a + (last ? 0 : (G.io(sw) - 0.5) * 1.1), on = t < p.at[cur] + (last ? 0.5 : 0.12) ? 1 : Math.max(0, 1 - (t - p.at[cur] - (last ? 0.5 : 0.12)) / 0.14), w = (last ? p.w * 0.7 : p.w * 0.5) * on * (1 + 0.1 * sin(tm * 50)), LL = last ? R + 24 : R, ex = x + cos(an) * LL, ey = hy + sin(an) * LL;
  if (on <= 0) return;
  G.beam(g, x + cos(an) * 5, hy + sin(an) * 5, ex, ey, w, CY.r, on, tm); if (last) G.beam(g, x + cos(an) * 5, hy + sin(an) * 5, ex, ey, w * 1.6, CY.o, on * 0.6, tm + 2);
  G.flare(g, x + cos(an) * 5, hy + sin(an) * 5, 9 + 3 * sin(tm * 40), '#ffffff', on * 0.9, tm * 3);
  if (!V.lite) { G.sparks(g, ex, ey, (t * 5) % 1, 3 + Math.floor(t * 5), CY.core, { n: 6, r: 16, up: 0.8, len: 6 }); if (!V.calmN) for (i = 0; i < 3; i++) { var bq = (t * 6 + i / 3) % 1; G.glow(g, x + (ex - x) * bq, hy + (ey - hy) * bq, w * 2.2, '#ffffff', 0.6 * on); } }
  if (last) { var k = u01((t - p.at[cur]) / 0.5); G.ring(g, ex, ey + 6, 8 + 36 * G.out(k), CY.o, (1 - k) * (1 - k), { w: 3 }); G.hit(g, ex, ey, 24, k, CY.r, 5); }
} });
// 땅에 남는 달군 줄: 쓸고 간 부채꼴의 호와 (각성) 가운데의 곧은 골. 천천히 식는다
X.kind('cy_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = Math.min(1, t * 8) * fade(f, 0.6), R = p.len * 16 + 6, i, j, cool = u01((t - p.fin) / 1.6), hot = 1 - cool, tm = G.t(V, time); y += 4;
  g.save(); g.globalAlpha *= a;
  G.ring(g, x, y, 0, CY.r, 0); 
  for (i = 0; i < p.at.length; i++) { var q = u01((t - p.at[i] + p.sp) / (p.sp + 0.08)); if (q <= 0) continue; var lastL = p.line && i === p.at.length - 1, rr = R * (0.45 + 0.27 * (i % 3)), a0 = p.a - 0.55, a1 = p.a + 0.55, s0 = i % 2 ? a1 - (a1 - a0) * q : a0, s1 = i % 2 ? a1 : a0 + (a1 - a0) * q;
    if (lastL) { var L2 = (R + 24) * q; for (j = 1; j <= 5; j++) G.soft(g, x + cos(p.a) * L2 * j / 5, y + sin(p.a) * L2 * j / 5, 10, '#120606', 0.8, 0.7); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = CY.r; g.lineWidth = 5; g.globalAlpha = a * 0.7 * hot; g.beginPath(); g.moveTo(x + cos(p.a) * 8, y + sin(p.a) * 8); g.lineTo(x + cos(p.a) * L2, y + sin(p.a) * L2); g.stroke(); g.strokeStyle = CY.core; g.lineWidth = 1.2; g.stroke(); g.restore(); continue; }
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#120606'; g.lineWidth = 3; g.globalAlpha = a * 0.4; g.beginPath(); g.arc(x, y, rr, s0, s1); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = CY.o; g.lineWidth = 2.4; g.globalAlpha = a * 0.75 * hot; g.beginPath(); g.arc(x, y, rr, s0, s1); g.stroke(); g.strokeStyle = CY.core; g.lineWidth = 0.8; g.stroke(); g.restore(); }
  if (!V.lite && t > p.at[0]) G.embers(g, x + cos(p.a) * R * 0.6, y + sin(p.a) * R * 0.6 + 10, R, 30, tm, 7, CY.o, 8, hot * 0.9);
  g.restore();
} });
both('cyclops', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('cyclops', big, { motion: big ? '안경을 벗고 세 번 쓸어 한 줄로' : '안경 옆을 눌러 부채꼴로 쓸기',
    cast: function (c) { open(c).dim(last + 0.8).castPose(CY.r).sfx('charge'); var o = { x: c.ux, y: c.uy, a: c.ang, len: big ? 5 : 4, at: B.slice(), sp: 0.3, line: big, w: big ? 7 : 5 };
      c.fx('cy_burn', { x: o.x, y: o.y, a: o.a, len: o.len, at: o.at, sp: o.sp, line: big, fin: last, dur: last + 2.4 }); o.dur = last + 0.7; c.fx('cy_sweep', o); if (K.G) K.G.buzz(c, [12, 100, 12, 100, 16]); },
    beat: function (c, i, L) { var G = K.G; c.sfx(L ? 'fire' : 'zap').boom(L ? 'laser' : 'zap').shake(L ? (big ? 0.42 : 0.32) : 0.16).stop(L ? 0.06 : 0.02).light(c.ux + c.dx * 2, c.uy + c.dy * 2, 40, CY.r, 0.6, 0.25); if (G) G.buzz(c, L ? [70, 30, 120] : 26);
      c.hits(function (x, y) { c.burst(x, y - 0.4, [CY.r, CY.core], L ? 6 : 3, { spd: 70, up: 30, life: 0.35, size: 2 }); }, 6); if (L) { c.flash(CY.core, big ? 0.09 : 0.06); if (big) c.wash(CY.r, 0.07, 0.5); } } });
});

// ── 비스트: 공중제비로 덮쳐 깔고 앉는 큰 파란 짐승 실루엣과 펄럭이는 책 ──
var BS = { b: '#3a5ad8', bd: '#16245a', pg: '#f4ecd8', gl: '#d8e4ff' };
X.kind('bs_pounce', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), q = u01(f / p.land), a = fade(f, 0.88), bx = x + (t[0] - x) * q, by = y + (t[1] - y) * q - sin(q * PI) * 34 - 10, rot = q < 1 ? q * PI * 2 : 0, i;
  g.save(); g.globalAlpha = a;
  frame(g, q < 1 ? bx : t[0], q < 1 ? by : t[1] - 12, rot, function () { var s = p.big ? 1.25 : 1.05, pump = q >= 1 && !V.calmN ? sin(time * 30) * 2 : 0; g.scale(s, s); g.fillStyle = BS.bd; el(g, 0, 0, 13, 9); g.fill(); g.fillStyle = BS.b; el(g, 0, -1, 12, 8); g.fill(); el(g, 9, -6, 6, 5); g.fill(); g.fillStyle = BS.bd; poly(g, [7, -10, 9, -14, 11, -10]); poly(g, [11, -9, 14, -13, 14, -8]);      // 큰 파란 짐승의 몸과 머리
    g.fillStyle = BS.b; for (i = -1; i <= 1; i += 2) { el(g, -8 + pump * i, 7, 3.4, 5); g.fill(); el(g, 6 - pump * i, 7, 3.4, 5); g.fill(); } g.fillStyle = BS.gl; el(g, 12, -6, 1.8, 1.2); g.fill(); });      // 네 팔다리
  if (q >= 1 && p.book) { var fl = V.calmN ? 0.3 : sin(time * 12) * 0.5; g.fillStyle = BS.pg; frame(g, t[0] + 18, t[1] - 30, 0, function () { poly(g, [0, 0, -9, -3 + fl * 4, -9, 6, 0, 8]); poly(g, [0, 0, 9, -3 - fl * 4, 9, 6, 0, 8]); g.fillStyle = BS.bd; g.fillRect(-0.6, 0, 1.2, 8); }); }      // 펄럭이는 책
  g.restore();
} });
both('beast', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('beast', big, { motion: big ? '덮쳐 누르고 몰아친 뒤 책을 펴기' : '공중제비로 덮쳐 깔고 앉기',
    cast: function (c) { open(c).dim(last + 0.7).castPose(BS.b).pose('hop', B[0], 4).sfx('swoosh'); var t = tgt(c); c.fx('bs_pounce', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, land: B[0] / (last + 0.5), big: big, book: 1, dur: last + 0.5 }); },
    beat: function (c, i, L) { var t = tgt(c); if (!L) { c.sfx(i ? 'punch' : 'slam').shake(i ? 0.08 : 0.24); c.burst(t.x, t.y - 0.4, [BS.b, BS.gl], 3, { spd: 60, up: 30, life: 0.3, size: 2 }); return; }
      c.boom('slam').shake(big ? 0.4 : 0.3).stop(0.06); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 26, n: 7, c: BS.bd, dur: 1.6 }); c.burst(t.x, t.y, [BS.b, BS.gl, BS.pg], 10, { spd: 80, up: 40, life: 0.5, size: 3 }); } });
});

// ── 나이트크롤러: 나타난 자리마다 터지는 보랏빛 연기 구름과 그 사이의 꼬리 ──
var KC = { v: '#7a3ad8', vd: '#2a145a', sm: '#b89ae8', tail: '#1a1438' };
X.kind('kc_bamf', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), e = out(u01(f / 0.2)), a = f < 0.4 ? 1 : (1 - f) / 0.6, i, R = (p.big ? 12 : 9) * e;
  g.save();
  [[KC.vd, 1.1, 0.55], [KC.v, 1, 0.65], [KC.sm, 0.6, 0.5]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + p.sd, r = R * C[1] * (0.55 + 0.25 * hs(i, p.sd * 7)); g.moveTo(t[0] + cos(an) * r * 1.1 + r * 0.6, t[1] - 6 + sin(an) * r * 0.7 - f * 6); g.ellipse(t[0] + cos(an) * r * 1.1, t[1] - 6 + sin(an) * r * 0.7 - f * 6, r * 0.6, r * 0.5, 0, 0, PI * 2); } g.fill(); });      // 보랏빛 연기 구름
  if (f < 0.35) { g.globalAlpha = 1 - f / 0.35; g.strokeStyle = KC.tail; g.lineWidth = 2; g.beginPath(); g.moveTo(t[0] - 4, t[1] - 2); g.bezierCurveTo(t[0] - 14, t[1] + 2, t[0] - 16, t[1] - 14, t[0] - 8, t[1] - 16); g.stroke(); g.fillStyle = KC.tail; poly(g, [t[0] - 8, t[1] - 16, t[0] - 4, t[1] - 20, t[0] - 4, t[1] - 13]); }      // 사라지는 꼬리 (끝이 화살촉)
  g.restore();
} });
both('kurt', function (big, S, B) {
  K.reg('kurt', big, { motion: big ? '펑, 펑, 펑 사라지며 붙잡아 떨어뜨리기' : '펑 하고 사라져 적 사이에 나타나기',
    cast: function (c) { open(c).dim(B[B.length - 1] + 0.6).castPose(KC.v).pose('sink', 0.15, 2).sfx('blink'); c.fx('kc_bamf', { lx: c.ux, ly: c.uy, big: big, sd: 1, dur: 0.8 }); },
    beat: function (c, i, L) { c.hits(function (x, y, k, u) { if (u && k % B.length === i % B.length || L) c.fx('kc_bamf', { tid: u && u.id, lx: x, ly: y, big: big && L, sd: 2 + i + k, dur: 0.9 }); }, 5); c.sfx('blink').sfx(L ? 'kick' : 'punch').shake(L ? 0.3 : 0.12); } });
});

// ── 프로페서 X: 아군 머리 위의 작은 푸른 빛과 그것을 잇는 선, 퍼지는 생각의 고리 ──
var PX = { b: '#5ab8ff', bd: '#1a4a8a', w: '#e0f4ff' };
X.kind('px_net', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.8), P = [], i, j;
  p.to.forEach(function (id) { var q = px(V, id); if (q) P.push([q[0], q[1] - 24]); });
  g.save();
  for (i = 0; i < 3; i++) { var z = (f * 1.6 + i / 3) % 1; g.globalAlpha = a * (1 - z) * 0.6; g.strokeStyle = PX.b; g.lineWidth = 2; el(g, x, y - 2, 10 + z * 70, (10 + z * 70) * 0.4); g.stroke(); }      // 퍼지는 생각의 고리
  var on = u01((f - 0.15) / 0.3);
  if (p.star && f > 0.35 && f < 0.9) { var s = sin((f - 0.35) / 0.55 * PI) * 2, cx = x, cy = y - 56; g.globalAlpha = a * s; g.fillStyle = PX.b; g.beginPath(); for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 - PI / 2, r = (i % 2 ? 6 : 15) * s; g.lineTo(cx + cos(an) * r, cy + sin(an) * r); } g.closePath(); g.fill(); g.fillStyle = PX.w; el(g, cx, cy, 4 * s, 4 * s); g.fill(); }      // 하나로 모인 큰 푸른 별
  g.globalAlpha = a * on * 0.7; g.strokeStyle = PX.b; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) { g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); } g.stroke();      // 서로 잇는 푸른 선
  g.globalAlpha = a * on; P.forEach(function (q, k) { var r = 3 + (V.calmN ? 0 : sin(time * 5 + k) * 0.6); g.fillStyle = PX.b; el(g, q[0], q[1], r + 1.5, r + 1.5); g.fill(); g.fillStyle = PX.w; el(g, q[0], q[1], r * 0.5, r * 0.5); g.fill(); });      // 머리 위의 작은 빛
  g.restore();
} });
X.kind('px_link', { L: 1, draw: function (g, p, f, time, V) { var t = follow(V, p), a = f < 0.9 ? 0.75 : (1 - f) / 0.1 * 0.75; g.save(); g.globalAlpha = a; g.fillStyle = PX.b; el(g, t[0], t[1] - 24, 2.4, 2.4); g.fill(); g.fillStyle = PX.w; el(g, t[0], t[1] - 24, 1, 1); g.fill(); g.restore(); } });
both('profx', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('profx', big, { motion: big ? '아군의 빛을 큰 별로 모으기' : '관자놀이에 손을 대고 생각을 잇기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(PX.b).sfx('holy'); var to = [], id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (to.length < 8 && w.u && !w.u.dead && w.u.side === c.u.side && w.u.role !== 'summon' && !(w.dying >= 0)) to.push(w.u.id); } c.fx('px_net', { x: c.ux, y: c.uy, to: to, star: big, dur: last + 0.9 }); },
    beat: function (c, i, L) { c.sfx(i ? 'heal' : 'cle_pulse'); if (L) c.sfx('shield'); } });
});

// ── 매그니토: 하늘에 떠서 도는 칼과 갑옷 조각의 고리, 가운데로 모여 덩어리가 된다 ──
var MG = { st: '#c8ccd4', sd: '#6a7080', red: '#c8303a', vio: '#7a3a9a' };
function scrap(g, x, y, a, k) { frame(g, x, y, a, function () { g.fillStyle = MG.sd; if (k % 3 === 0) poly(g, [-7, -1, 6, -1, 8, 0, 6, 1, -7, 1]); else if (k % 3 === 1) poly(g, [-4, -4, 4, -4, 5, 3, 0, 5, -5, 3]); else poly(g, [-5, -2, 5, -3, 4, 3, -4, 2]); g.fillStyle = MG.st; g.fillRect(-3, -1, 6, 0.8); }); }
X.kind('mg_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.9), i, n = p.lean ? 10 : 18, sq = p.shrink ? 1 - 0.6 * u01((f - 0.15) / 0.6) : 1, rot = (V.calmN ? 0.5 : time * 1.6), lump = u01((f - p.lq) / 0.12);
  g.save(); g.globalAlpha = a;
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + rot, rise = out(u01(f / 0.25)), R = 46 * sq * (1 - lump), px0 = x + cos(an) * R, py0 = y - 8 - 30 * rise + sin(an) * R * 0.35; if (lump < 1) scrap(g, px0, py0, an * 2 + rot, i); }      // 떠서 도는 쇠 조각의 고리
  if (lump > 0) { var dy = (y - 38) + 34 * u01((f - p.lq - 0.06) / 0.1), r2 = 8 + 4 * lump; g.fillStyle = MG.sd; el(g, x, dy, r2, r2 * 0.9); g.fill(); g.fillStyle = MG.st; el(g, x - 3, dy - 3, r2 * 0.4, r2 * 0.3); g.fill(); }      // 뭉친 쇠 덩어리가 떨어진다
  g.globalAlpha = a * 0.5; g.strokeStyle = MG.vio; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - 8, y - 18); g.lineTo(x - 14, y - 30); g.moveTo(x + 8, y - 18); g.lineTo(x + 14, y - 30); g.stroke();      // 든 두 팔의 기운
  g.restore();
} });
both('magneto', function (big, S, B) {
  var last = B[B.length - 1], dur = last + 0.6;
  K.reg('magneto', big, { motion: big ? '큰 쇠 고리로 적을 조이기' : '쇠붙이를 끌어모아 덩어리로',
    cast: function (c) { open(c).dim(dur).castPose(MG.red).pose('rise', last, 3).sfx('magic'); c.fx('mg_ring', { x: c.ux, y: c.uy, shrink: big, lq: (last - 0.2) / dur, lean: c.lite, dur: dur }); },
    beat: function (c, i, L) { c.sfx(L ? 'slam' : 'zap').shake(L ? (big ? 0.42 : 0.32) : 0.1); c.hits(function (x, y) { c.burst(x, y - 0.4, [MG.st, MG.sd], L ? 6 : 2, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 8); if (L) c.stop(0.06).fx('crack', { x: c.ux, y: c.uy + 0.3, r: 30, n: 8, c: MG.sd, dur: 1.6 }); } });
});

// ── 미스틱: 적의 모습이 파란 비늘로 갈라지며 드러나는 순간 ──
var MS = { b: '#2a5ad8', bd: '#0a1448', y: '#ffd23a', red: '#c8102a' };
X.kind('ms_scale', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), a = fade(f, 0.85), open1 = u01((f - p.rv) / 0.25), i, j;
  g.save(); g.globalAlpha = a;
  for (j = 0; j < 5; j++) for (i = 0; i < 4; i++) { var k = j * 4 + i, z = 1.8 * u01((f * 1.4 - hs(k, 3) * 0.5)), ox = (i - 1.5) * 8, oy = (j - 2.5) * 8, fl = open1 * (hs(k, 7) - 0.5) * 50; if (z <= 0) continue; g.fillStyle = (i + j) % 2 ? MS.b : MS.bd; frame(g, t[0] + ox + fl, t[1] - 6 + oy - open1 * 8 * hs(k, 5), open1 * k, function () { poly(g, [0, -3.4 * z, 3 * z, 0, 0, 3.4 * z, -3 * z, 0]); }); }      // 몸을 덮었다 갈라져 흩어지는 비늘
  if (open1 > 0) { g.fillStyle = MS.y; el(g, t[0] - 2.4, t[1] - 18, 1.4 * open1, 1 * open1); g.fill(); el(g, t[0] + 2.4, t[1] - 18, 1.4 * open1, 1 * open1); g.fill(); }      // 드러나는 노란 눈
  g.restore();
} });
both('mystique', function (big, S, B) {
  var last = B[B.length - 1];
  K.reg('mystique', big, { motion: big ? '적이 되어 서로를 의심하게 하기' : '적의 모습으로 걸어 들어가 치기',
    cast: function (c) { open(c).dim(last + 0.6).castPose(MS.b).sfx('dark'); c.fx('ms_scale', { lx: c.ux, ly: c.uy, tid: c.u.id, rv: (last - 0.05) / (last + 0.9), dur: last + 0.9 }); if (!c.lite) c.ghost(0, 0, MS.b, 0.5, 0.4); },
    beat: function (c, i, L) { var t = tgt(c); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -5, a: -0.6 + i * 0.6, len: 26, w: 2, core: MS.bd, c: MS.b, dur: 0.24 }); c.sfx(L ? 'darkWave' : 'slash').shake(L ? 0.28 : 0.1);
      if (L && big) c.near(t.x, t.y, 2, function (x, y) { c.float(x, y - 1.2, '?', MS.y); }, 4); } });
});

// ── 퀵실버: 공중에 멈춘 물방울 사이를 지나는 은빛 잔상, 풀리면 한꺼번에 튕긴다 ──
var QS = { s: '#e8eeff', sd: '#8a9ac8', b: '#5a8aff', drop: '#bfe0ff' };
X.kind('qs_stop', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.86), hold = f < p.go, P = [[x, y - 8]], i;
  p.to.forEach(function (id) { var q = px(V, id); if (q) P.push([q[0], q[1] - 8]); }); P.push([x, y - 8]);
  g.save();
  if (hold) { g.globalAlpha = a * 0.1; g.fillStyle = QS.b; g.fillRect(x - 120, y - 90, 240, 160); }      // 푸르게 멈춘 둘레
  g.globalAlpha = a * (hold ? 1 : 1 - u01((f - p.go) / 0.1)); g.fillStyle = QS.drop; for (i = 0; i < (p.lean ? 8 : 16); i++) { var dx = (hs(i, 3) - 0.5) * 160, dy = (hs(i, 5) - 0.5) * 90 - 20; g.fillStyle = '#4a7ab8'; el(g, x + dx, y + dy + 0.6, 3.6, 4.8); g.fill(); g.fillStyle = QS.drop; el(g, x + dx, y + dy, 3, 4.2); g.fill(); g.fillStyle = W; g.fillRect(x + dx - 1.4, y + dy - 2.4, 1.4, 1.4); }      // 공중에 멈춘 물방울
  var run = u01(f / p.go) * (P.length - 1);
  g.lineCap = 'round'; [[QS.sd, 12, 0.5], [QS.s, 5, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var j = 1; j < P.length; j++) { var z = Math.min(1, run - j + 1); if (z <= 0) break; g.lineTo(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * z, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * z); } g.stroke(); });      // 은빛 잔상의 길
  g.restore();
} });
both('quicksilver', function (big, S, B) {
  var last = B[B.length - 1], dur = last + 0.5;
  K.reg('quicksilver', big, { motion: big ? '노래 한 곡 동안 적을 모아 치기' : '멈춘 세상에서 혼자 돌며 치기',
    cast: function (c) { open(c).dim(dur).castPose(QS.s).sfx('swoosh'); c.fx('qs_stop', { x: c.ux, y: c.uy, to: ids(c, 4), go: (last - 0.05) / dur, lean: c.lite, dur: dur }); },
    beat: function (c, i, L) { if (!L) { c.sfx('blink'); return; } c.boom('slam').shake(big ? 0.4 : 0.3).stop(0.06); c.hits(function (x, y) { c.burst(x, y - 0.4, [QS.s, QS.drop, QS.b], 8, { spd: 100, up: 40, life: 0.45, size: 2 }); }, 4); } });
});

// ── 스톰: 낮게 밀려오는 비구름. 각성은 구름 밑이 소용돌이치며 한가운데가 열린다 ──
var ST = { dark:'#101632', sky:'#96edff', mist:'#e4ffff', lilac:'#cba3ff', sun:'#ffde74' };
function stArc(g, pts, col, w) {
  for (var k = 1; k >= 0; k--) {
    var s = w + k * 2, h = s / 2; g.fillStyle = k ? col : W;
    for (var i = 2; i < pts.length; i += 2) DS.VX.pxLine(g, pts[i-2]-h, pts[i-1]-h, pts[i]-h, pts[i+1]-h, s);
  }
}
// 구름마다 솟은 쪽과 번개를 받아 빛나는 아랫면을 다르게 깎는다.
function stPuff(g, x, y, r, rim, big) {
  x = Math.round(x); y = Math.round(y);
  g.fillStyle = ST.dark; g.fillRect(x-r, y-2, 2*r, 5); g.fillRect(x-r+2,y-4,2*r-4,9); g.fillRect(x-r+5, y-6, 2*r-10, 13);
  g.fillStyle = big ? '#635199' : '#446b8f'; g.fillRect(x-r+1,y-2,2*r-3,4); g.fillRect(x-r+3,y-5,2*r-7,5); g.fillRect(x-r+6,y-7,2*r-12,3);
  g.fillStyle = big ? '#a197e8' : '#93c3da'; g.fillRect(x-r+3,y-5,4,2); g.fillRect(x-r+6,y-7,r-5,2); g.fillRect(x-r+1,y-3,3,1);
  g.fillStyle = big ? '#30255b' : '#1f334f'; g.fillRect(x-r+4,y-1,2*r-6,4); g.fillRect(x-r+6,y-3,2*r-9,7); g.fillRect(x,y-5,r-5,4);
  g.fillStyle = rim; g.fillRect(x-r+5,y+5,r-3,1); g.fillRect(x-r+2,y+3,4,2); g.fillRect(x-r,y+1,2,2);
}
X.kind('st_cloud', { ink: true, L: 1, draw: function (g, p, f, time, V) {
  var t = p.t, b = p.big, lean = V.lite || V.calmN, a = u01(t*6)*u01((p.dur-t)*2.8), q = out(t/p.wet);
  var dx = b ? 14 : 11, spin = V.calmN ? 0 : t*4, i, j, x, y, r, z;
  var heat = u01(1-Math.abs(t-p.strike)*3), rim = p.back ? ST.sun : heat > 0.6 ? W : b ? ST.lilac : ST.sky;
  g.save(); g.translate(Math.round(p.x*16+8), Math.round(p.y*16-36));
  if (p.rain != null) {
    var n = lean ? 12 : b ? 39 : 25, rain = t-p.rain;
    for (i = 0; i < n; i++) {
      z = (rain*(V.calmN ? 0.8 : 1.9 + hs(i,4)) + hs(i,3)*0.35) % 1;
      x = Math.round((hs(i,7)-0.5)*dx*6 + (0.5-z)*12); y = Math.round(5+z*(39+hs(i,9)*22));
      g.globalAlpha = a*(i%3 ? 0.44 : 0.78); g.fillStyle = i%3 ? ST.sky : ST.mist;
      if (z < 0.88) { g.fillRect(x,y,1,3); g.fillRect(x-1,y+3,1,3); }
      else { g.fillRect(x-3,y,6,1); g.fillRect(x-2,y-2,1,1); g.fillRect(x+2,y-3,1,1); }
    }
  }
  g.globalAlpha = a;
  for (i = -3; i <= 3; i++) {
    x = (V.calmN ? dx : dx + 14*(1-q))*i + 2*sin(spin+i);
    stPuff(g, x, -5 + Math.abs(i) + 2*cos(spin+i*3), 12-Math.abs(i), rim, b);
  }
  if (b) {
    // 구름을 안쪽으로 말아 폭풍 한가운데에 밝은 틈을 둔다.
    for (j = 0; j < 4; j++) {
      g.fillStyle = [ST.dark, '#6047b4', ST.sky, ST.dark][j];
      for (i = j-7; i <= 7-j; i++) {
        r = Math.round((39-j*9)*q*Math.sqrt(1-i*i/((8-j)*(8-j))));
        g.fillRect(-r, i+1, r*2, 1);
      }
    }
    if (!lean) for (j = 0; j < 5; j++) for (i = 0; i < 13; i++) {
      z = spin + j*PI*0.4 + i*0.09; r = (43-i*2)*q;
      g.fillStyle = i < 8 ? ST.lilac : W; g.fillRect(Math.round(cos(z)*r)-2, Math.round(sin(z)*r*0.24), 5, 1);
    }
  } else {
    stPuff(g, -14*q, 1, 10, rim, b); stPuff(g, 13*q, -2, 12, rim, b); stPuff(g, 0, 1, 12, rim, b);
  }
  if (p.rain != null) {
    r = Math.round((b ? 4 : 2)+heat*6);
    g.fillStyle = rim; g.fillRect(-2*r,1,4*r,2); g.fillRect(-1,2-r,2,2*r);
    g.fillStyle = W; g.fillRect(-2,0,4,4);
    if (heat && !lean) {
      g.globalAlpha = a*heat;
      for (i = -1; i <= 1; i += 2) stArc(g,[0,2,i*13,6,i*10,8,i*21,7,i*29,13],rim,1);
    }
  }
  g.restore();
} });
X.kind('st_jump', { ink: true, L: 1, draw: function (g, p, f, time, V) {
  var P = p.pts, lean = V.lite || V.calmN, b = p.big, back = p.back, col = back ? '#fa963c' : b ? '#9864ff' : '#21b8fa';
  var x, y, dx, dy, i, j, t, r, a, z, old, d, w, path;
  g.save();
  for (i = 0; i < P.length; i++) {
    t = p.t - (V.calmN ? 0 : i*0.047); if (t < 0) break;
    a = u01((0.46-t)*4); if (!a) continue;
    x = P[i][0]*16+8; y = P[i][1]*16+5; old = i ? P[i-1] : p.from;
    g.globalAlpha = a; w = i ? 1 : back ? 2 : b ? 4 : 3;
    if (!i) {
      d = b && !back ? -1 : 1;
      path = [x,y-39,x+6*d,y-30,x-3*d,y-20,x+4*d,y-21,x-2*d,y-10,x,y];
      stArc(g,path,back ? ST.lilac : col,t > 0.20 ? 1 : back ? 5 : w);
      if (!lean) {
        stArc(g,[x+6*d,y-30,x+14*d,y-25,x+12*d,y-20,x+19*d,y-13],col,1);
        stArc(g,[x-3*d,y-20,x-13*d,y-15,x-10*d,y-13,x-16*d,y-6],col,1);
      }
    }
    if (old) {
      dx = (old[0]-P[i][0])*16; dy = (old[1]-P[i][1])*16;
      path = [x+dx,y+dy];
      for (j = 1; j < (back ? 8 : 5); j++) {
        z = 1-j/(back ? 8 : 5); d = (back ? 0.49*sin(z*PI) : 0) + (j%2 ? 1 : -1)*(0.07+hs(j,i)*0.09);
        path.push(x+dx*z-dy*d, y+dy*z+dx*d);
      }
      path.push(x,y);
      if (back && !lean) stArc(g,[x+dx,y+dy,x+dx*0.5+dy*0.17,y+dy*0.5-dx*0.17,x+dx*0.6,y+dy*0.6,x,y],ST.lilac,1);
      stArc(g,path,col,t > 0.18 ? 1 : w);
    }
    r = Math.round((i ? 8 : back ? 26 : 16)*out(t*3));
    // 돌아오는 전류가 물을 튀기며 퍼진다. 숫자가 떠 있는 위쪽은 비운다.
    if (back) {
      g.strokeStyle = ST.sun; g.lineWidth = 2; el(g,x,y+5,r,r*0.32); g.stroke();
      if (!lean) for (j = 0; j < 12; j++) {
        z = j*PI/6; d = r*(0.85+hs(j,7)*0.55);
        g.fillStyle = j%2 ? ST.mist : ST.sun;
        g.fillRect(Math.round(x+d*cos(z)),Math.round(y+4+d*0.35*sin(z)-9*sin(t*7)),2,3);
      }
    }
    g.fillStyle = i ? ST.sky : back ? ST.sun : W;
    for (j = -1; j <= 1; j += 2) {
      g.fillRect(x+j*r-2,y+5,5,1); g.fillRect(x+j*(r-2)-2,y+7,4,1);
      if (!i && !lean) stArc(g,[x+j*r,y+3,x+j*(r-3),y-2,x+j*(r+4),y-8],col,1);
    }
    r = Math.round((i ? 5 : 13)*u01(1-t*4));
    g.fillStyle = W; g.fillRect(x-r,y-1,r*2,2); g.fillRect(x-1,y-r,2,r*2);
  }
  g.restore();
} });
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
      if (!i) { if (c.sky) c.sky.rain = c.sky.t; c.sfx('water'); return; }
      if (!q) return;
      if (c.sky && back) { c.sky.back = true; c.sky.strike = c.sky.t; }
      var prev = c.jump && c.jump.pts;
      c.jump = c.fx('st_jump', { pts:[q], from:back && prev && prev.length > 1 ? prev[prev.length-1] : null,
        big:big, back:back, dur:back ? 0.46 : big ? 0.75 : 0.66 });
      c.light(q[0],q[1],big ? 32 : 23,back ? ST.sun : ST.sky,c.calm ? 0.23 : 0.6,0.32);
      c.boom('thunderBig').shake(big ? 0.38 : 0.28).stop(big ? 0.06 : 0.04).flash(ST.mist,0.05);
    },
    // 첫 적만 박자에 실린다. 실제로 튄 곳을 차례대로 모아 마지막 자리에서만 되돌린다.
    chain: function (c, a, b) { if (c.i === 1 && c.jump) c.jump.pts.push(b); },
    cancel: function (c) { if (c.sky) c.sky.t = c.sky.dur; if (c.v && c.v.skp && c.v.skp.k === 'rise') c.v.skp = null; }
  });
});

// ── 콜로서스: 하늘을 나는 동료들과 그 아래로 떨어지는 은빛 강철 몸 ──
var CL = { st: '#c8ccd4', sd: '#6a6e7a', hi: '#ffffff', sh: '#000000' };
X.kind('cl_drop', { L: 1, draw: function (g, p, f, time, V) {
  var x = p.lx * 16 + 8, y = p.ly * 16 + 4, a = fade(f, 0.9), i;
  g.save();
  for (i = 0; i < p.n; i++) { var land = p.at[i], q = u01(f / land), last = i === p.n - 1, ox = last ? 0 : (hs(i, 3) - 0.5) * 22, oy = last ? 0 : (hs(i, 5) - 0.5) * 10;
    if (q < 1) { g.globalAlpha = 0.3 * q; g.fillStyle = CL.sh; el(g, x + ox, y + 4 + oy, 12 * q, 4 * q); g.fill(); var hy = y + oy - 90 * (1 - q * q), hx = x + ox - (1 - q) * 30; g.globalAlpha = a;
      if (last) { g.fillStyle = CL.sd; poly(g, [hx - 16, hy - 30, hx + 16, hy - 30, hx + 12, hy - 4, hx + 18, hy + 6, hx - 18, hy + 6, hx - 12, hy - 4]); el(g, hx, hy - 38, 9, 9); g.fill(); g.fillStyle = CL.st; poly(g, [hx - 12, hy - 28, hx + 4, hy - 28, hx, hy - 6, hx - 10, hy - 6]); el(g, hx - 2, hy - 40, 5, 5); g.fill(); g.fillStyle = CL.hi; el(g, hx - 7, hy - 24, 2, 5); g.fill(); }      // 떨어지는 은빛 강철 몸
      else { g.fillStyle = '#e8d0a0'; frame(g, hx, hy - 10, q * PI * 4, function () { el(g, 0, 0, 8, 8); g.fill(); g.fillStyle = '#5a3a2a'; el(g, 0, -2, 8, 3.6); g.fill(); g.fillStyle = '#3a5ab8'; el(g, 0, 4, 6, 2.4); g.fill(); }); } }      // 공처럼 웅크려 나는 동료
    else if (q >= 1 && f < land + 0.15) { var b = (f - land) / 0.15; g.globalAlpha = 1 - b; g.strokeStyle = last ? CL.hi : CL.st; g.lineWidth = 3 * (1 - b) + 1; el(g, x + ox, y + 4 + oy, 8 + b * 22, (8 + b * 22) * 0.4); g.stroke(); } }      // 닿은 자리의 테
  g.restore();
} });
both('colossus', function (big, S, B) {
  var dl = big ? 0.49 : 0.6, last = B[B.length - 1], dur = dl + last + 0.5;
  K.reg('colossus', big, { motion: big ? '동무들과 강철 몸으로 함께 떨어지기' : '동료를 공처럼 던지고 내리꽂기',
    cast: function (c) { open(c).dim(dur).castPose(CL.st).pose('rise', dl, 4).sfx('leap'); c.fx('cl_drop', { lx: c.cx, ly: c.cy, n: B.length, at: B.map(function (b) { return (dl + b) / dur; }), dur: dur }); },
    beat: function (c, i, L) { c.boom(L ? 'slam' : 'quakeHit').shake(L ? (big ? 0.46 : 0.38) : 0.16).stop(L ? 0.07 : 0.02); if (L) { c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 38 : 30, n: 9, c: big ? CL.st : CL.sd, dur: 2 }); c.burst(c.cx, c.cy, [CL.st, CL.sd, CL.hi], 14, { spd: 100, up: 60, grav: 160, life: 0.6, size: 3 }); } } });
});
})();
