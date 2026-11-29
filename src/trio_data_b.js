// 전민 — 삼합 내용 (나) : 손으로 지은 서른여섯 짝. 틀과 표의 꼴은 src/trio.js 머리말. (가)는 trio_data_a.js · 다음 묶음은 _c · _d
//   이 파일의 짝 (36): arc+cav+inf · arc+cav+mag · arc+cav+sha · arc+cle+mag · arc+cle+mar · arc+cle+mon · arc+fly+inf · arc+fly+sha · arc+mar+mon
//                      arc+mon+sha · arc+pike+sha · cav+cle+fly · cav+cle+mag · cav+cle+pike · cav+fly+sha · cav+inf+mar · cav+mag+mar · cav+mar+mon
//                      cle+fly+mon · cle+inf+mag · cle+inf+mon · cle+mag+pike · cle+mar+sha · fly+inf+sha · fly+mag+pike · fly+mar+mon · fly+mar+sha
//                      fly+mon+pike · fly+pike+sha · inf+mag+mar · inf+mag+pike · inf+mag+sha · inf+mar+pike · mag+mon+sha · mar+mon+pike · mon+pike+sha
//   끝수 칸: (SHAPES 순번 + TIMES 순번) % 3 === 0 인 꼴 · 박자만 쓴다 (세 사람이 칸을 나눴다). 꼴 열여덟은 두 번씩, 박자 열은 세 · 네 번씩, 수 스물둘은 한 · 두 번씩.
//   몸가짐 · 띠 꼴은 여섯 번씩, 삼합 효과의 열쇠 스물하나는 모두 한 번 이상. 삼합 효과마다 그 짝의 병과 하나 이상을 꼭 집는다.
//   가문의 말버릇: 보병 로저스 「앞은 내가 선다」 · 기병 라니스터 빚 · 장부 · 비병 스카이워커 높은 데 · 해병 앗쎄이 「악! … 라는 것이다!」 기합 · 창병 프레이 빗장 · 교대
//                  궁병 퀸 「실망시키지 마라」 · 승려 센주 「일단 한 대 맞고요」 · 신관 카마도 「마음을 불태우십시오」 · 법사 그레인저 「책에 나와요」 · 사교 아담스 「무덤보다 여기가 낫군」
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;

// 1. 보병 · 궁병 · 기병 — 망치와 모루. 보병이 모루가 되어 붙잡고, 궁병이 못을 박고, 기병이 망치로 몇 번이고 내려친다. 가장 큰 놈부터
A('arc+cav+inf', {
  name: '모루', names: ['모루 치기', '망치와 모루', '불똥 튀는 대장간', '세상을 벼리는 망치'],
  fl: '보병이 모루, 궁병이 못, 기병이 망치다.',
  order: ['inf', 'arc', 'cav'], ph: { inf: 'wall', arc: 'snipe', cav: 'trample' },
  say: { inf: '앞은 내가 선다. 모루다', arc: '못은 내가 박는다', cav: '망칫값은 장부에' },
  shout: ['쇠를 올려라', '망치를 내려라', '쇠는 달았을 때 친다', '세상을 새로 벼린다'],
  open: { form: 'line', cut: 'stack', snd: 'ult' },
  fin: { by: 'cav', at: 'boss', area: 'multi', n: [1, 2, 2, 3], time: { k: 'many', n: 3, gap: 0.3 }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.1, 2.5], by: 'cav' }, { t: 'taunt', to: 'foe', r: 4, dur: [4, 5, 6, 7], by: 'inf' }],
    fx: { shape: 'forge', parts: 'spark', motif: ['inf', 'cav', 'arc'] } },
  ride: [{ txt: '궁병의 못이 박힌다 (표식, 받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'arc' }] },
         { txt: '망치질마다 쇠가 달아오른다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'cav' }] },
         { txt: '마지막 망치에 갑옷이 갈라진다 (방어 −30%)', eff: [{ t: 'buff', s: 'def', p: -30, dur: 12, by: 'cav' }] }],
  pas: { mods: [{ to: 'inf', k: 'dr', v: [2, 3, 4, 5] }, { to: 'cav', k: 'vs', s: 'mark', v: [4, 6, 8, 10] }], fl: '보병은 덜 아프고, 기병은 못 박힌(표식) 적을 더 세게 친다.' }
});

// 2. 법사 · 궁병 · 기병 — 기마 배사(뒤돌아 쏘기). 법사가 화살에 주문을 적고, 기병이 한 줄을 쓸고 지나간다. 치고 빠지면 발이 빨라진다
A('arc+cav+mag', {
  name: '기마궁', names: ['말 위의 한 발', '뒤돌아 쏘기', '주문 새긴 기마 사법', '금화를 쏘며 달린다'],
  fl: '쏘고, 빠지고, 돌아보며 또 쏜다. 화살촉은 금이다.',
  order: ['mag', 'arc', 'cav'], ph: { mag: 'bolt', arc: 'three', cav: 'rush' },
  say: { mag: '화살에 주문 적었어요', arc: '실망시키지 마라, 말아', cav: '촉값은 외상이다' },
  shout: ['쏘고 빠져라', '돌아보며 쏴라', '달리는 주문이다', '금화 비를 맞아라'],
  open: { form: 'scatter', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'buff', s: 'quick', p: [20, 25, 30, 35], dur: 10, to: 'self', by: 'arc' }, { t: 'gauge', v: [20, 25, 30, 35], to: 'ally', r: 6, by: 'cav' }],
    fx: { shape: 'line', parts: 'gold', motif: ['cav', 'arc', 'mag'] } },
  ride: [{ txt: '맞은 적을 한 칸 밀어 거리를 둔다', eff: [{ t: 'knock', n: 1, by: 'cav' }] },
         { txt: '주문이 터져 맞은 적이 언다 (둔화, 게이지 −30)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'mag' }, { t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '언 적에게 법사의 주문이 한 번 더 (1.5배)', eff: [{ t: 'dmg', m: 0.7, by: 'mag', type: 'magic', stat: 'mix', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'arc', k: 'spd', v: [2, 3, 4, 5] }, { to: 'mag', k: 'rng', v: [0, 0, 1, 1] }], fl: '궁병은 손이 빠르고, 법사는 3단계부터 한 칸 더 닿는다.' }
});

// 3. 사교 · 궁병 · 기병 — 저승사자의 사냥. 망령 기병을 풀어 가장 큰 사냥감부터 몰고, 나팔 소리는 한 번 더 돌아온다
A('arc+cav+sha', {
  name: '저승사냥', names: ['밤사냥', '망령 사냥개', '저승사자 기마대', '저승 나팔이 울린다'],
  fl: '나팔이 울리면 망자도 말에 오른다.',
  order: ['sha', 'arc', 'cav'], ph: { sha: 'legion', arc: 'volley', cav: 'debt' },
  say: { sha: '무덤보다 사냥터가 낫군', arc: '몰아라. 실망시키지 마라', cav: '목숨값을 받으러 왔다' },
  shout: ['사냥이다', '사냥개를 풀어라', '나팔을 불어라', '저승이 말을 탄다'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'multi', n: [3, 3, 4, 5], time: { k: 'echo', delay: 1.4, k2: 0.55 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'summon', type: 'm_lancer', n: 1, dur: [10, 12, 14, 16], k: [0.35, 0.4, 0.45, 0.5], by: 'sha' }],
    fx: { shape: 'chase', parts: 'ink', motif: ['sha', 'cav', 'arc'] } },
  ride: [{ txt: '나팔 소리에 발이 굳는다 (둔화, 게이지 −20)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }, { t: 'gauge', v: -20, by: 'sha' }] },
         { txt: '망령 기병이 하나 더 달려 나온다', eff: [{ t: 'summon', type: 'm_lancer', n: 1, dur: 14, k: 0.45, by: 'sha' }] },
         { txt: '지친 사냥감은 궁병이 끝낸다 (체력 15% 아래)', eff: [{ t: 'exec', p: 0.15, by: 'arc' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [4, 6, 8, 10] }, { to: 'arc', k: 'exec', v: [4, 6, 8, 10] }], fl: '부른 것들이 더 세게 물고, 궁병은 지친 사냥감을 놓치지 않는다.' }
});

// 4. 법사 · 승려 · 궁병 — 급소. 책에 나온 급소를 승려가 짚고, 플레이어가 고른 칸에 십자선이 뜬 뒤 궁병이 그 한 점을 꿰뚫는다
A('arc+cle+mag', {
  name: '급소', names: ['급소 한 점', '책에 나온 급소', '백팔 혈 짚기', '하늘도 급소가 있다'],
  fl: '그레인저가 찾고, 센주가 짚고, 퀸이 쏜다.',
  order: ['mag', 'cle', 'arc'], ph: { mag: 'bolt', cle: 'palm', arc: 'snipe' },
  say: { mag: '여기요. 책에 나와요', cle: '일단 한 대 짚고요', arc: '숨 멈춰. 실망시키지 마라' },
  shout: ['거기다', '그 점을 꿰라', '백팔 혈이 다 보인다', '하늘에도 급소는 있다'],
  open: { form: 'stay', cut: 'mirror', snd: 'star' },
  fin: { by: 'arc', at: 'pick', area: 'cross', r: [1, 1, 2, 2], time: { k: 'delay', delay: 1.0 }, mech: 'mark',
    eff: [{ t: 'status', s: 'mark', dur: 12, p: [20, 25, 30, 35], by: 'arc' }, { t: 'dmg', m: [1.4, 1.7, 2.0, 2.3], by: 'arc' }],
    fx: { shape: 'cross', parts: 'rune', motif: ['arc', 'cle', 'mag'] } },
  ride: [{ txt: '급소를 맞은 적은 게이지를 잃는다 (−40)', eff: [{ t: 'gauge', v: -40, by: 'arc' }] },
         { txt: '승려가 짚은 자리를 한 번 더 친다 (표식 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', type: 'magic', stat: 'mix', vs: 'mark', vx: 1.4 }] },
         { txt: '혈이 막힌 적은 굳는다 (둔화, 방어 −25%)', eff: [{ t: 'status', s: 'slow', dur: 10, by: 'cle' }, { t: 'buff', s: 'def', p: -25, dur: 12, by: 'cle' }] }],
  pas: { mods: [{ to: 'arc', k: 'crit', v: [4, 6, 8, 10] }, { to: 'cle', k: 'boss', v: [3, 5, 7, 9] }], fl: '궁병은 치명타가 잦고, 승려는 보스의 급소를 안다.' }
});

// 5. 해병 · 승려 · 궁병 — 악바리. 해병이 끌어당기고, 승려가 맞아 주고, 궁병이 되쏜다. 때린 놈이 더 아프다 (해병 말투)
A('arc+cle+mar', {
  name: '악바리', names: ['악으로 버티기', '맞고 되받기', '악바리 반사진', '때린 놈이 더 아프다'],
  fl: '악! 맞는 것도 훈련이라는 것이다!',
  order: ['mar', 'cle', 'arc'], ph: { mar: 'anchor', cle: 'stance', arc: 'three' },
  say: { mar: '악! 다 붙으라는 것이다!', cle: '일단 한 대 맞고요', arc: '맞은 만큼 되쏜다' },
  shout: ['악! 버텨라!', '악! 되받아라!', '악! 악바리라는 것이다!', '악! 때린 놈이 운다는 것이다!'],
  open: { form: 'stack', cut: 'burst', snd: 'warn' },
  fin: { by: 'mar', at: 'self', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'arc' }, { t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'mar' }, { t: 'buff', s: 'ctr', p: [40, 50, 60, 70], dur: 12, to: 'ally', r: 3, by: 'cle' }],
    fx: { shape: 'mirror', parts: 'spark', motif: ['mar', 'cle', 'arc'] } },
  ride: [{ txt: '악! 셋의 방어 +20%라는 것이다!', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 3, by: 'mar' }] },
         { txt: '승려가 맞은 만큼 둘레를 고친다', eff: [{ t: 'aura', r: 3, m: 1.0, by: 'cle' }] },
         { txt: '악! 8초 동안 셋 다 안 쓰러진다는 것이다!', eff: [{ t: 'guard', dur: 8 }] }],
  pas: { mods: [{ to: 'mar', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cle', k: 'dr', v: [2, 3, 4, 5] }], fl: '악! 해병을 때리면 되맞는다! 승려는 덜 아프다!' }
});

// 6. 신관 · 승려 · 궁병 — 해가 너무 많다. 신관이 해를 여럿 띄우고 궁병이 하나씩 쏘아 떨군다. 떨어진 해는 불비가 되고 승려가 받아친다
A('arc+cle+mon', {
  name: '해쏘기', names: ['해 떨구기', '해가 셋', '해 아홉을 쏘다', '열 번째 해만 남긴다'],
  fl: '하늘에 해가 너무 많다. 퀸이 정리한다.',
  order: ['mon', 'cle', 'arc'], ph: { mon: 'lamp', cle: 'flurry', arc: 'volley' },
  say: { mon: '해를 띄웁니다', cle: '떨어지면 받을게요', arc: '하나씩. 실망시키지 마라' },
  shout: ['해가 기운다', '쏴서 떨궈라', '아홉 해가 떨어진다', '하늘엔 해 하나면 족하다'],
  open: { form: 'stay', cut: 'row', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'many', n: 5, gap: 0.2 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'arc' }, { t: 'status', s: 'burn', dur: 10, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'rain', parts: 'ember', sky: '#ffb36b', motif: ['mon', 'arc', 'cle'] } },
  ride: [{ txt: '떨어진 해가 땅을 태운다 (불길)', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] },
         { txt: '승려가 불붙은 적을 받아친다 (화상 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'burn', vx: 1.4 }] },
         { txt: '남은 해 하나가 셋을 비춘다 (공격 +25%)', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'cle', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '궁병의 화살이 불을 붙이고, 승려는 탄 적을 더 세게 친다.' }
});

// 7. 보병 · 비병 · 궁병 — 별방패 곡예. 로저스가 던지고, 스카이워커가 띄우고, 퀸이 화살로 꺾는다. 적에서 적으로 튕긴 방패는 돌아와 셋을 감싼다
A('arc+fly+inf', {
  name: '별방패', names: ['별방패 던지기', '세 번 튕기는 별방패', '하늘길 별방패 곡예', '별방패의 귀환'],
  fl: '던지고, 띄우고, 꺾는다. 방패는 꼭 주인에게 돌아온다.',
  order: ['inf', 'fly', 'arc'], ph: { inf: 'ram', fly: 'gale', arc: 'three' },
  say: { inf: '앞은 내가 선다. 받아라', fly: '높이 띄운다', arc: '꺾어 준다. 실망시키지 마라' },
  shout: ['던져라', '튕겨라', '하늘에서 꺾어라', '방패는 돌아온다'],
  open: { form: 'wedge', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'inf', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 5, gap: 0.18 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'inf' }, { t: 'buff', s: 'shd', m: [0.9, 1.1, 1.3, 1.5], stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'inf' }],
    fx: { shape: 'orbit', parts: 'feather', motif: ['inf', 'fly', 'arc'] } },
  ride: [{ txt: '튕길 때마다 맞은 적이 비틀거린다 (게이지 −25)', eff: [{ t: 'gauge', v: -25, by: 'inf' }] },
         { txt: '날개 바람이 맞은 적을 한 칸 밀어낸다', eff: [{ t: 'knock', n: 1, by: 'fly' }] },
         { txt: '돌아온 방패가 셋의 방어 +30%', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'inf', k: 'shd', v: [5, 7, 9, 11] }, { to: 'arc', k: 'near', v: [4, 6, 8, 10] }], fl: '보병은 싸움이 붙으면 보호막을 두르고, 궁병은 동료 곁에서 덜 아프다.' }
});

// 8. 비병 · 사교 · 궁병 — 까마귀 떼. 날개가 낮을 가리고, 까마귀가 원을 그리며 안으로 좁혀 든다. 지친 놈부터 덮친다
A('arc+fly+sha', {
  name: '까마귀', names: ['검은 깃', '까마귀 떼', '낮을 가린 날개', '만 마리 까마귀의 밤'],
  fl: '까마귀는 늘 지친 쪽부터 안다.',
  order: ['fly', 'sha', 'arc'], ph: { fly: 'canopy', sha: 'veil', arc: 'volley' },
  say: { fly: '하늘을 덮을게', sha: '무덤보다 둥지가 낫군', arc: '남은 건 내가 쏜다' },
  shout: ['까악', '까마귀가 돈다', '낮이 저문다', '만 마리가 내려앉는다'],
  open: { form: 'scatter', cut: 'tri', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.2 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.6, 1.9], by: 'arc' }, { t: 'exec', p: [0.12, 0.14, 0.17, 0.2], by: 'sha' }],
    fx: { shape: 'eclipse', parts: 'feather', sky: '#2b1a3a', motif: ['sha', 'fly', 'arc'] } },
  ride: [{ txt: '까마귀가 눈을 노려 게이지를 깎는다 (−35)', eff: [{ t: 'gauge', v: -35, by: 'fly' }] },
         { txt: '중독된 적을 부리로 한 번 더 찍는다 (1.5배)', eff: [{ t: 'dmg', m: 0.5, by: 'fly', vs: 'poison', vx: 1.5 }] },
         { txt: '배부른 까마귀가 셋의 게이지를 물어 온다 (+30)', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'hit', s: 'poison', v: [6, 8, 10, 12] }, { to: 'all', k: 'vs', s: 'poison', v: [2, 3, 4, 5] }], fl: '비병의 평타가 독을 옮기고, 셋은 중독된 적을 더 세게 친다.' }
});

// 9. 신관 · 해병 · 궁병 — 등대. 신관이 불을 켜면 불빛이 바다를 한 줄로 쓸고, 비친 것은 다 표적이다 (해병 말투)
A('arc+mar+mon', {
  name: '등대', names: ['등대 불빛', '등대지기의 저격', '수평선을 쓰는 불빛', '먼바다 끝까지 비춘다'],
  fl: '불을 켜면 수평선까지 다 표적이다.',
  order: ['mon', 'mar', 'arc'], ph: { mon: 'lantern', mar: 'warcry', arc: 'snipe' },
  say: { mon: '불을 밝힙니다', mar: '악! 표적 발견이라는 것이다!', arc: '불빛 끝. 실망시키지 마라' },
  shout: ['악! 불 켜라!', '악! 비춰라! 쏴라!', '악! 수평선까지 쓴다!', '악! 먼바다도 보인다는 것이다!'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'mon', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.13 }, mech: 'mark',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mon', type: 'holy' }, { t: 'status', s: 'mark', dur: 12, p: [20, 22, 25, 30], by: 'arc' }],
    fx: { shape: 'pillar', parts: 'spark', sky: '#fff0a0', motif: ['mon', 'mar', 'arc'] } },
  ride: [{ txt: '악! 불빛에 눈이 부셔 게이지 −30이라는 것이다!', eff: [{ t: 'gauge', v: -30, by: 'mon' }] },
         { txt: '악! 해병이 불빛 따라 표적을 끌고 온다! (한 칸)', eff: [{ t: 'pull', n: 1, by: 'mar' }] },
         { txt: '등대가 셋을 비춘다 (상태 이상 털기, 방어 +25%)', eff: [{ t: 'cleanse', to: 'ally', r: 6, by: 'mon' }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'rng', v: [0, 0, 1, 1] }, { to: 'all', k: 'vs', s: 'mark', v: [3, 4, 6, 8] }], fl: '악! 셋은 표식 있는 적을 더 친다! 궁병은 3단계부터 멀리 본다!' }
});

// 10. 신관 · 사교 · 궁병 — 도깨비불. 등불에 넋을 담아 적에게 붙여 두고, 잠시 뒤 궁병이 쏘면 걸린 것(화상 · 중독 · 표식 · 둔화)마다 한꺼번에 터진다
A('arc+mon+sha', {
  name: '도깨비불', names: ['도깨비불', '홀리는 넋불', '도깨비 불놀이', '백귀 야행 불꽃놀이'],
  fl: '등불에 넋을 담으면 도깨비불이 된다. 쏘면 터진다.',
  order: ['mon', 'sha', 'arc'], ph: { mon: 'lamp', sha: 'veil', arc: 'three' },
  say: { mon: '등불에 넋을 담습니다', sha: '무덤보다 불놀이가 낫군', arc: '쏘면 터진다' },
  shout: ['불이 붙었다', '홀려라', '도깨비가 논다', '백귀가 행차한다'],
  open: { form: 'scatter', cut: 'burst', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.3 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [0.8, 1.0, 1.2, 1.4], by: 'mon', type: 'holy' }, { t: 'detonate', m: [0.35, 0.4, 0.45, 0.5], by: 'arc' }],
    fx: { shape: 'spiral', parts: 'ember', sky: '#3a1a4a', motif: ['mon', 'sha', 'arc'] } },
  ride: [{ txt: '흩어진 불씨가 다시 붙는다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '넋이 빠진 적의 공격 −25%', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 10, by: 'sha' }] },
         { txt: '마지막 불꽃이 둘레로 옮겨 붙는다 (연쇄 4)', eff: [{ t: 'chain', n: 4, r: 3, m: 0.5, by: 'mon', type: 'holy' }] }],
  pas: { mods: [{ to: 'sha', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'arc', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '사교의 평타가 도깨비불을 붙이고, 궁병은 탄 적을 노린다.' }
});

// 11. 창병 · 사교 · 궁병 — 허수아비 들판. 땅이 갈라지며 말뚝이 솟고, 넋이 앉은 허수아비가 창을 들고 선다. 그 뒤에서 궁병이 쏜다
A('arc+pike+sha', {
  name: '허수아비', names: ['말뚝 박기', '허수아비 보초', '허수아비 들판', '천 허수아비가 일어선다'],
  fl: '밤의 들판에는 허수아비가 너무 많다.',
  order: ['pike', 'sha', 'arc'], ph: { pike: 'bar', sha: 'veil', arc: 'snipe' },
  say: { pike: '말뚝 박았다. 교대 없다', sha: '무덤보다 들판이 낫군', arc: '허수아비 뒤에서 쏜다' },
  shout: ['말뚝을 박아라', '보초 서라', '들판이 일어선다', '밤새 허수아비가 선다'],
  open: { form: 'line', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.2 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.6, 1.9], by: 'pike' }, { t: 'summon', type: 'm_pike', n: [1, 1, 2, 2], dur: 14, k: [0.35, 0.4, 0.4, 0.45], by: 'sha' }],
    fx: { shape: 'crack', parts: 'leaf', motif: ['pike', 'sha', 'arc'] } },
  ride: [{ txt: '말뚝 둘레의 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '허수아비 뒤의 궁병이 둔화된 적을 쏜다 (1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'slow', vx: 1.5 }] },
         { txt: '허수아비가 시선을 끈다 (적이 창병을 노린다)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'pike' }] }],
  pas: { mods: [{ to: 'pike', k: 'dr', v: [3, 4, 5, 6] }, { to: 'kin', k: 'kin', v: [4, 5, 7, 9] }], fl: '창병은 말뚝처럼 단단하고, 부른 것들은 더 세게 찌른다.' }
});

// 12. 비병 · 승려 · 기병 — 띄워 치기. 띄우고, 공중에서 몰아치고, 내리찍는다. 바람 기둥이 적에서 적으로 옮겨 가며 연타를 잇는다
A('cav+cle+fly', {
  name: '띄워치기', names: ['띄우고 한 대', '공중 이어 때리기', '내려오지 않는 연타', '착지 없는 백 연타'],
  fl: '땅에 닿기 전까지는 아직 끝난 게 아니다.',
  order: ['fly', 'cle', 'cav'], ph: { fly: 'gale', cle: 'flurry', cav: 'trample' },
  say: { fly: '띄운다. 높은 데가 좋아', cle: '공중에서 백 대요', cav: '착지는 내가 받는다' },
  shout: ['띄워라', '이어라', '내려오지 마라', '땅은 아직 멀다'],
  open: { form: 'wedge', cut: 'burst', snd: 'phase' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 6, gap: 0.16 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.35, 1.6], by: 'cle' }, { t: 'knock', n: 1, by: 'fly' }],
    fx: { shape: 'pillar', parts: 'feather', motif: ['fly', 'cle', 'cav'] } },
  ride: [{ txt: '띄운 적은 게이지를 잃는다 (−30)', eff: [{ t: 'gauge', v: -30, by: 'fly' }] },
         { txt: '기병이 내리찍는다 (둔화된 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.5, by: 'cav', vs: 'slow', vx: 1.5 }] },
         { txt: '승려의 게이지 +60, 바로 다음 연타로', eff: [{ t: 'gauge', v: 60, to: 'self', by: 'cle' }] }],
  pas: { mods: [{ to: 'cle', k: 'crit', v: [3, 5, 7, 9] }, { to: 'fly', k: 'spd', v: [2, 3, 4, 5] }], fl: '승려는 치명타가 잦고, 비병은 조금 빨리 뜬다.' }
});
})();
