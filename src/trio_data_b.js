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

// 13. 법사 · 승려 · 기병 — 연금술. 변성진이 적을 끌어모으면 승려가 두드리고, 기병이 금을 거둔다. 지친 적은 금 조각상이 된다
A('cav+cle+mag', {
  name: '연금술', names: ['납을 금으로', '금박 손바닥', '변성진 대연성', '현자의 돌'],
  fl: '책에 나온 대로 그리고, 두드리고, 장부에 적는다.',
  order: ['mag', 'cle', 'cav'], ph: { mag: 'frost', cle: 'palm', cav: 'debt' },
  say: { mag: '연금술은 책 3장이에요', cle: '일단 한 대 두드리고요', cav: '금은 내 장부로' },
  shout: ['반짝인다', '두드리면 금이다', '진이 닫힌다', '모든 것은 금이 된다'],
  open: { form: 'stack', cut: 'tri', snd: 'ult' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 1, gap: 0.45 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'mag', type: 'magic' }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.22], by: 'cle' }],
    fx: { shape: 'forge', parts: 'gold', sky: '#ffe27a', motif: ['mag', 'cle', 'cav'] } },
  ride: [{ txt: '금이 된 몸은 무겁다 (둔화, 방어 −20%)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'mag' }, { t: 'buff', s: 'def', p: -20, dur: 10, by: 'mag' }] },
         { txt: '기병이 금을 거둔다 (적의 게이지를 셋이 나눈다)', eff: [{ t: 'steal', v: 20, by: 'cav' }] },
         { txt: '현자의 돌이 셋을 고치고 상태 이상을 걷는다', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 6, by: 'cle' }, { t: 'cleanse', to: 'ally', r: 6, by: 'cle' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mag', k: 'exec', v: [4, 6, 8, 10] }], fl: '기병이 쓰러뜨리면 게이지가 차고, 법사는 지친 적을 금으로 만든다.' }
});

// 14. 창병 · 승려 · 기병 — 프레이의 다리 통행세. 빗장이 내려오기까지 잠깐 기다려 주고, 다리를 건너던 놈은 모두 값을 치른다
A('cav+cle+pike', {
  name: '통행세', names: ['통행세', '다리 건너는 값', '쌍둥이 성 관문', '세상 모든 길의 통행세'],
  fl: '프레이의 다리는 공짜가 아니다. 장부는 라니스터가 쥔다.',
  order: ['pike', 'cle', 'cav'], ph: { pike: 'bar', cle: 'flurry', cav: 'debt' },
  say: { pike: '여기는 프레이 다리다', cle: '안 내면 한 대요', cav: '장부에 다 적혀 있다' },
  shout: ['통행세 내라', '다리는 닫혔다', '쌍둥이 성 앞이다', '모든 길은 유료다'],
  open: { form: 'line', cut: 'mirror', snd: 'warn' },
  fin: { by: 'cav', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'delay', delay: 1.1 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'pike' }, { t: 'steal', v: [20, 25, 30, 35], by: 'cav' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['pike', 'cav', 'cle'] } },
  ride: [{ txt: '안 낸 놈은 승려가 친다 (체력 절반 아래 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'low', vx: 1.5 }] },
         { txt: '빗장이 내려온다 (둔화, 공격 −20%)', eff: [{ t: 'status', s: 'slow', dur: 10, by: 'pike' }, { t: 'buff', s: 'atk', p: -20, dur: 10, by: 'pike' }] },
         { txt: '이자까지 받는다 (한 번 더 빼앗고 셋의 공격 +25%)', eff: [{ t: 'steal', v: 15, by: 'cav' }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'cav' }] }],
  pas: { mods: [{ to: 'cav', k: 'drain', v: [2, 3, 4, 5] }, { to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }], fl: '기병은 준 피해만큼 걷어 가고, 창병을 친 적은 값을 치른다.' }
});

// 15. 사교 · 비병 · 기병 — 천마총. 무덤 벽의 천마가 사교의 부름에 깨어나 비병과 함께 구름을 박찬다. 말발굽 자국이 물결처럼 퍼진다
A('cav+fly+sha', {
  name: '천마총', names: ['무덤 속 그림', '천마도 깨우기', '천마총의 밤', '천마, 구름을 박차다'],
  fl: '무덤 벽의 말이 일어선다. 갚을 빚이 남았다.',
  order: ['sha', 'fly', 'cav'], ph: { sha: 'supper', fly: 'canopy', cav: 'rush' },
  say: { sha: '무덤보다 하늘이 낫군', fly: '내가 더 높이 탄다', cav: '천마도 외상은 갚는다' },
  shout: ['깨어나라', '천마가 운다', '무덤을 박차라', '천 년을 건너뛴다'],
  open: { form: 'scatter', cut: 'diag', snd: 'ultReady' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.17 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'cav' }, { t: 'buff', s: 'quick', p: [15, 20, 25, 30], dur: 10, to: 'ally', r: 6, by: 'fly' }],
    fx: { shape: 'chase', parts: 'dust', motif: ['cav', 'fly', 'sha'] } },
  ride: [{ txt: '무덤 바람이 적의 방어를 깎는다 (−20%)', eff: [{ t: 'buff', s: 'def', p: -20, dur: 10, by: 'sha' }] },
         { txt: '천마의 날개가 셋을 감싼다 (보호막)', eff: [{ t: 'buff', s: 'shd', m: 1.0, stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'fly' }] },
         { txt: '구름을 박찬 바람이 셋을 민다 (게이지 +30)', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'open', v: [5, 7, 9, 12], dur: 10 }, { to: 'sha', k: 'heal', v: [4, 6, 8, 10] }], fl: '비병은 싸움 첫머리가 매섭고, 사교는 더 잘 낫는다.' }
});

// 16. 보병 · 해병 · 기병 — 방파제. 보병이 둑이 되고, 해병이 파도를 부르고, 기병이 그 파도를 타고 들이친다. 파도는 몇 번이고 둑에서 부서진다 (해병 말투)
A('cav+inf+mar', {
  name: '방파제', names: ['방파제', '파도 타는 말', '해마 탄 돌격대', '바다도 넘지 못한 둑'],
  fl: '악! 파도는 둑에서 부서지고 말은 그 파도를 탄다!',
  order: ['inf', 'mar', 'cav'], ph: { inf: 'wall', mar: 'landing', cav: 'rush' },
  say: { inf: '앞은 내가 선다. 둑이다', mar: '악! 파도 간다는 것이다!', cav: '바다에도 빚이 있다' },
  shout: ['악! 둑을 쌓아라!', '악! 파도를 타라!', '악! 해마 돌격이다!', '악! 바다도 못 넘는다는 것이다!'],
  open: { form: 'wedge', cut: 'row', snd: 'buff' },
  fin: { by: 'inf', at: 'self', area: 'ring', r: [2, 2, 2, 2], time: { k: 'field', dur: 4, gap: 1 }, mech: 'shieldwall',
    eff: [{ t: 'buff', s: 'shd', m: [1.0, 1.2, 1.4, 1.6], stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'inf' }, { t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'cav' }, { t: 'status', s: 'wet', dur: 10 }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'mar' }],
    fx: { shape: 'wave', parts: 'foam', motif: ['inf', 'mar', 'cav'] } },
  ride: [{ txt: '악! 파도가 칠 때마다 적이 밀려난다!', pulse: [{ t: 'knock', n: 1, by: 'inf' }] },
         { txt: '젖은 적을 말발굽이 짓밟는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 둑 뒤의 셋은 방어 +30%라는 것이다!', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'mar', k: 'shd', v: [5, 7, 9, 11] }, { to: 'cav', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병은 보호막을 두르고, 기병은 젖은 적을 더 세게 친다!' }
});

// 17. 법사 · 해병 · 기병 — 빙판. 법사가 바다를 얼리고, 해병이 그 위로 상륙하고, 기병이 미끄러지며 달린다. 언 바다는 한동안 적의 발을 잡는다 (해병 말투)
A('cav+mag+mar', {
  name: '빙판', names: ['얼음길', '언 바다 건너기', '빙판 기마전', '대양을 얼려 건넌다'],
  fl: '악! 책대로 얼리면 바다도 길이 된다는 것이다!',
  order: ['mag', 'mar', 'cav'], ph: { mag: 'frost', mar: 'landing', cav: 'trample' },
  say: { mag: '얼려 둘게요. 책에 나와요', mar: '악! 얼음 위로 상륙한다!', cav: '미끄러져도 빚은 갚는다' },
  shout: ['악! 얼려라!', '악! 얼음 위로 달려라!', '악! 빙판 돌격이다!', '악! 대양도 얼린다는 것이다!'],
  open: { form: 'stay', cut: 'stack', snd: 'swoosh' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }, { t: 'status', s: 'slow', dur: 6 }],
    pulse: [{ t: 'dmg', m: [0.2, 0.25, 0.3, 0.35], by: 'mar' }, { t: 'status', s: 'slow', dur: 3 }],
    fx: { shape: 'tide', parts: 'snow', sky: '#bfe0ff', motif: ['mag', 'mar', 'cav'] } },
  ride: [{ txt: '악! 얼음판에 넘어진 적은 박자마다 게이지 −10!', pulse: [{ t: 'gauge', v: -10 }] },
         { txt: '기병이 빙판을 달려 젖은 적을 친다 (1.4배)', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'wet', vx: 1.4 }] },
         { txt: '얼음판이 오래 남는다 (서리 땅: 둔화)', eff: [{ t: 'hazard', k: 'frost', dur: 6, p: 2, s: 'slow', every: 2, by: 'mag' }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'slow', v: [8, 10, 12, 15] }, { to: 'mar', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '악! 법사의 평타가 얼리고, 해병은 언 적을 더 세게 친다!' }
});

// 18. 해병 · 신관 · 기병 — 열혈. 둘 다 뜨거운 사람이다. 기합에 불을 붙이면 함성이 불길이 되어 밖으로 퍼진다 (해병 말투)
A('cav+mar+mon', {
  name: '열혈', names: ['뜨거운 함성', '불붙은 기합', '열혈 삼인방', '심장까지 타오른다'],
  fl: '악! 기합에 불을 붙이면 함성이 된다는 것이다!',
  order: ['mar', 'mon', 'cav'], ph: { mar: 'warcry', mon: 'lamp', cav: 'trample' },
  say: { mar: '악! 기합 들어간다!', mon: '마음을 불태우십시오', cav: '뜨거운 빚은 바로 갚는다' },
  shout: ['악! 뜨겁다!', '악! 불붙었다는 것이다!', '악! 열혈이다! 기합!', '악! 심장이 탄다는 것이다!'],
  open: { form: 'wedge', cut: 'stack', snd: 'buff' },
  fin: { by: 'mon', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.18 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 10, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'nova', parts: 'ember', sky: '#d9442b', motif: ['mar', 'mon', 'cav'] } },
  ride: [{ txt: '악! 함성에 적이 얼어붙는다! 게이지 −30!', eff: [{ t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '악! 불붙은 적은 해병만 노린다는 것이다!', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'mar' }] },
         { txt: '악! 기병이 불길을 몰고 달린다! 탄 적에게 1.5배!', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mar', k: 'open', v: [6, 8, 10, 12], dur: 10 }, { to: 'mon', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '악! 해병은 첫 기합이 뜨겁고, 신관은 탄 적을 더 태운다!' }
});

// 19. 비병 · 신관 · 승려 — 풍등. 근심을 등에 실어 높이 띄운다. 풍등이 셋 머리 위에 떠 있는 동안 박자마다 근심(상태 이상)을 거둬 간다
A('cle+fly+mon', {
  name: '풍등', names: ['풍등 하나', '소원 풍등', '풍등 축제', '천 개의 소원이 뜬다'],
  fl: '근심은 등에 실어 높이 띄운다.',
  order: ['fly', 'mon', 'cle'], ph: { fly: 'canopy', mon: 'lantern', cle: 'stance' },
  say: { fly: '높이 띄울게', mon: '소원을 태우십시오', cle: '일단 한 대 맞고, 빌고요' },
  shout: ['띄워라', '소원을 빌어라', '하늘이 등으로 덮인다', '천 개의 소원이 뜬다'],
  open: { form: 'stack', cut: 'stack', snd: 'buff' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'field', dur: 5, gap: 1 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mon', type: 'holy' }, { t: 'cleanse', to: 'ally', r: 5, by: 'mon' }, { t: 'heal', m: [0.5, 0.6, 0.7, 0.8], to: 'ally', r: 5, by: 'cle' }],
    pulse: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mon' }, { t: 'dmg', m: [0.15, 0.18, 0.22, 0.25], by: 'mon', type: 'holy' }],
    fx: { shape: 'bloom', parts: 'petal', sky: '#ffd75e', motif: ['mon', 'fly', 'cle'] } },
  ride: [{ txt: '풍등 아래 셋이 박자마다 조금씩 낫는다', pulse: [{ t: 'heal', m: 0.15, to: 'ally', r: 5, by: 'cle' }] },
         { txt: '소원이 이루어진다. 셋의 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'fly' }] },
         { txt: '가장 다친 우리 편에게 큰 보호막', eff: [{ t: 'ward', r: 6, m: 2.0, by: 'mon' }] }],
  pas: { mods: [{ to: 'fly', k: 'purge', v: [12, 10, 8, 6] }, { to: 'cle', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '비병은 때마다 근심을 하나 털고, 승려는 조금씩 낫는다.' }
});

// 20. 보병 · 승려 · 법사 — 도서관에서는 정숙. 서가가 밀려와 떠드는 놈을 끌어모으고, 갇힌 적은 시간이 멈춘 듯 느려진다
A('cle+inf+mag', {
  name: '정숙', names: ['쉿!', '도서관에서는 정숙', '움직이는 서가', '숨소리도 멎은 열람실'],
  fl: '그레인저의 열람실에서는 아무도 떠들지 않는다.',
  order: ['inf', 'cle', 'mag'], ph: { inf: 'wall', cle: 'stance', mag: 'bolt' },
  say: { inf: '열람실 앞은 내가 선다', cle: '조용히 한 대 맞고요', mag: '쉿. 책에 나와요' },
  shout: ['쉿', '정숙', '책장 넘기지 마라', '시간도 숨을 죽인다'],
  open: { form: 'stay', cut: 'mirror', snd: 'phase' },
  fin: { by: 'inf', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'mag', type: 'magic' }, { t: 'gauge', v: [-30, -40, -50, -60] }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14] }],
    fx: { shape: 'wall', parts: 'rune', motif: ['mag', 'inf', 'cle'] } },
  ride: [{ txt: '떠드는 놈은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '조용히 맞은 적의 공격 −25%', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 12, by: 'cle' }] },
         { txt: '열람실의 셋만 시간이 흐른다 (신속 +25%)', eff: [{ t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 5, by: 'mag' }] }],
  pas: { mods: [{ to: 'mag', k: 'near', v: [5, 7, 9, 11] }, { to: 'cle', k: 'thorns', v: [6, 8, 10, 12] }], fl: '법사는 동료 곁에서 덜 아프고, 승려를 친 적은 조용히 되맞는다.' }
});

// 21. 신관 · 승려 · 보병 — 산문 수문장. 절 문 양쪽에 보병과 승려, 가운데 신관의 등불. 한 번 부릅뜬 눈에 둘레 적이 모두 문지기를 본다
A('cle+inf+mon', {
  name: '산문', names: ['산문 지기', '금강역사', '천왕문 수문장', '사천왕이 눈을 부릅뜬다'],
  fl: '문 양쪽에 하나씩, 가운데에 등불 하나.',
  order: ['mon', 'cle', 'inf'], ph: { mon: 'dawn', cle: 'palm', inf: 'whirl' },
  say: { mon: '문에 등불을 겁니다', cle: '일단 한 대 맞고요', inf: '문 앞은 내가 선다' },
  shout: ['물렀거라', '눈을 부릅떠라', '천왕문이 열린다', '사천왕이 내려다본다'],
  open: { form: 'surround', cut: 'burst', snd: 'ult' },
  fin: { by: 'inf', at: 'self', area: 'ring', r: [2, 2, 2, 2], time: { k: 'one' }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cle' }, { t: 'taunt', to: 'foe', r: [3, 3, 4, 4], dur: [5, 6, 7, 8], by: 'inf' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 12, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'nova', parts: 'dust', motif: ['inf', 'cle', 'mon'] } },
  ride: [{ txt: '부릅뜬 눈에 적이 움츠린다 (공격 −20%)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 10, by: 'cle' }] },
         { txt: '문지기를 때린 적은 되맞는다 (되치기 80%)', eff: [{ t: 'buff', s: 'ctr', p: 80, dur: 12, to: 'ally', r: 2, by: 'cle' }] },
         { txt: '등불이 문 둘레를 맑힌다 (회복, 상태 이상 털기)', eff: [{ t: 'aura', r: 4, m: 1.2, by: 'mon' }, { t: 'cleanse', to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'inf', k: 'guard', v: [1, 1, 1, 1] }, { to: 'cle', k: 'dr', v: [2, 3, 4, 5] }], fl: '보병은 싸움마다 한 번 버티고, 승려는 덜 아프다.' }
});

// 22. 창병 · 법사 · 승려 — 얼음 철창. 프레이의 빗장에 그레인저의 서리를 입히면 철창이 된다. 십자로 한 번에 내려 가두고, 갇힌 놈은 센주가 한 대씩
A('cle+mag+pike', {
  name: '철창', names: ['쇠창살', '얼음 철창', '종신형 빙옥', '만년 얼음 감옥'],
  fl: '빗장은 프레이가, 얼음은 그레인저가, 매는 센주가 든다.',
  order: ['pike', 'mag', 'cle'], ph: { pike: 'gate', mag: 'frost', cle: 'flurry' },
  say: { pike: '교대 없다. 종신형이다', mag: '얼려 두면 안 깨요', cle: '갇힌 김에 한 대요' },
  shout: ['가둬라', '철창을 내려라', '나갈 날은 없다', '만 년 동안 갇혀라'],
  open: { form: 'surround', cut: 'burst', snd: 'warn' },
  fin: { by: 'mag', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'one' }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'mag', type: 'magic', vs: 'slow', vx: 1.2 }, { t: 'status', s: 'slow', dur: [10, 12, 14, 16] }, { t: 'gauge', v: [-30, -35, -40, -50] }],
    fx: { shape: 'cross', parts: 'snow', motif: ['pike', 'mag', 'cle'] } },
  ride: [{ txt: '갇힌 적은 승려에게 맞는다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'slow', vx: 1.4 }] },
         { txt: '탈옥은 없다. 갇힌 적을 가운데로 끌어당긴다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '만 년 감옥: 갇힌 적의 방어 −30%', eff: [{ t: 'buff', s: 'def', p: -30, dur: 14, by: 'pike' }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }, { to: 'cle', k: 'exec', v: [4, 6, 8, 10] }], fl: '창병은 갇힌(둔화) 적을 더 세게 찌르고, 승려는 지친 놈을 마저 친다.' }
});

// 23. 사교 · 승려 · 해병 — 「한번 해병은 영원한 해병」. 소용돌이가 밖으로 번지면 바다에 잠든 넋이 셋의 곁에 다시 선다 (해병 말투)
A('cle+mar+sha', {
  name: '해병혼', names: ['넋 점호', '소용돌이 기상', '유령 해병대', '영원한 해병혼'],
  fl: '악! 한번 해병은 영원한 해병이라는 것이다!',
  order: ['sha', 'cle', 'mar'], ph: { sha: 'veil', cle: 'stance', mar: 'warcry' },
  say: { sha: '무덤보다 바다가 낫군', cle: '일단 한 대 맞고요', mar: '악! 전원 기상이라는 것이다!' },
  shout: ['악! 점호!', '악! 기상! 기상!', '악! 전우는 돌아온다!', '악! 해병은 죽어서도 해병!'],
  open: { form: 'stack', cut: 'burst', snd: 'buff' },
  fin: { by: 'sha', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'clone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.45, 1.7], by: 'mar' }, { t: 'clone', n: 1, dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55] }],
    fx: { shape: 'spiral', parts: 'foam', motif: ['mar', 'sha', 'cle'] } },
  ride: [{ txt: '악! 넋이 깃든 셋의 공격 +20%!', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 4, by: 'mar' }] },
         { txt: '소용돌이가 적을 한 칸 끌어당긴다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '악! 반쯤 쓰러진 우리 편도 다시 선다!', eff: [{ t: 'revive', p: 0.35, m: 1.5, by: 'cle' }] }],
  pas: { mods: [{ to: 'mar', k: 'guard', v: [1, 1, 1, 1] }, { to: 'sha', k: 'drain', v: [2, 3, 4, 5] }], fl: '악! 해병은 싸움마다 한 번 안 쓰러진다! 사교는 조금 낫는다!' }
});

// 24. 사교 · 보병 · 비병 — 꽃상여. 아담스가 상여 소리를 메기면 로저스가 상여를 지고 스카이워커가 띄운다. 소리에 홀린 적이 하나씩 끌려온다
A('fly+inf+sha', {
  name: '꽃상여', names: ['상여 소리', '꽃상여 행렬', '구름 위 꽃상여', '저승길까지 배웅한다'],
  fl: '어허 어허널, 가시는 길은 꽃길이오.',
  order: ['sha', 'inf', 'fly'], ph: { sha: 'supper', inf: 'wall', fly: 'stoop' },
  say: { sha: '무덤보다 꽃길이 낫군', inf: '상여 앞은 내가 선다', fly: '높이 모셔 갈게' },
  shout: ['어허 어허', '어허널 어하', '꽃길로 모셔라', '저승길도 배웅한다'],
  open: { form: 'line', cut: 'row', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 5, gap: 0.22 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.45, 1.7], by: 'sha', type: 'magic' }, { t: 'pullc', n: 2 }],
    fx: { shape: 'bloom', parts: 'petal', motif: ['sha', 'inf', 'fly'] } },
  ride: [{ txt: '끌려온 적은 상여를 따른다 (보병을 노린다)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 5, by: 'inf' }] },
         { txt: '상여 소리가 생기를 거둔다 (준 피해로 셋을 고친다)', eff: [{ t: 'dmg', m: 0.35, by: 'sha', type: 'magic', share: 0.8 }] },
         { txt: '구름 위로 모신 적은 못 내려온다 (둔화, 공격 −25%)', eff: [{ t: 'status', s: 'slow', dur: 10, by: 'fly' }, { t: 'buff', s: 'atk', p: -25, dur: 10, by: 'fly' }] }],
  pas: { mods: [{ to: 'sha', k: 'killg', v: [3, 4, 5, 6] }, { to: 'inf', k: 'heal', v: [4, 6, 8, 10] }], fl: '사교가 배웅하면 게이지가 차고, 보병은 더 잘 낫는다.' }
});

// 25. 창병 · 비병 · 법사 — 벼락창. 창을 높이 세우고 먹구름까지 올라가 번개를 부른다. 가장 큰 놈 위로 떨어져 튀고, 천둥은 한 번 더 운다
A('fly+mag+pike', {
  name: '벼락창', names: ['벼락 받는 창', '창끝에 번개', '먹구름 부르기', '벼락이 내리는 창숲'],
  fl: '가장 높은 창에 번개가 떨어진다. 그 아래가 적이면 된다.',
  order: ['pike', 'fly', 'mag'], ph: { pike: 'bar', fly: 'gale', mag: 'bolt' },
  say: { pike: '창 세웠다. 교대는 번개가', fly: '구름까지 올라간다', mag: '책에 나와요. 높은 데로' },
  shout: ['창끝을 들어라', '구름을 불러라', '번개가 내린다', '벼락이 창끝을 고른다'],
  open: { form: 'stay', cut: 'diag', snd: 'warn' },
  fin: { by: 'mag', at: 'boss', area: 'dia', r: [1, 1, 2, 2], time: { k: 'echo', delay: 1.2, k2: 0.5 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.8, 2.1], by: 'mag', type: 'magic', vs: 'slow', vx: 1.3 }, { t: 'chain', n: [3, 4, 5, 6], r: 3, m: [0.4, 0.45, 0.5, 0.55], by: 'mag', type: 'magic' }],
    fx: { shape: 'sky', parts: 'spark', sky: '#3a3640', motif: ['mag', 'pike', 'fly'] } },
  ride: [{ txt: '번개 맞은 적은 몸이 굳는다 (게이지 −30)', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '창병이 굳은 적을 꿴다 (둔화된 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'pike', vs: 'slow', vx: 1.5 }] },
         { txt: '벼락 자국마다 표식이 남는다 (받는 피해 +30%)', eff: [{ t: 'status', s: 'mark', dur: 12, p: 30, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'boss', v: [4, 6, 8, 10] }, { to: 'pike', k: 'crit', v: [3, 4, 6, 8] }], fl: '비병은 큰 놈에게 더 아프고, 창병은 치명타가 잦다.' }
});

// 26. 비병 · 신관 · 해병 — 해상 구조대. 높은 데서 찾고, 조명등을 띄우고, 뛰어든다. 쓰러져 가는 동료를 건져 올린다 (해병 말투)
A('fly+mar+mon', {
  name: '구조대', names: ['조명등', '인명 구조', '해상 구조대 출동', '한 명도 두고 안 간다'],
  fl: '악! 해병은 전우를 두고 가지 않는다는 것이다!',
  order: ['fly', 'mon', 'mar'], ph: { fly: 'canopy', mon: 'dawn', mar: 'anchor' },
  say: { fly: '높은 데서 다 보여', mon: '불을 비춥니다. 버티십시오', mar: '악! 구조 들어간다는 것이다!' },
  shout: ['악! 찾았다!', '악! 건져 올려라!', '악! 구조대 출동!', '악! 아무도 안 두고 간다!'],
  open: { form: 'scatter', cut: 'tri', snd: 'ultReady' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'revive', p: [0.35, 0.4, 0.45, 0.5], m: [1.4, 1.8, 2.2, 2.6], by: 'mon' }, { t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mar' }, { t: 'buff', s: 'shd', m: [0.8, 1.0, 1.2, 1.4], dur: 12, to: 'ally', r: 4, by: 'mon' }],
    fx: { shape: 'sky', parts: 'spark', motif: ['mon', 'fly', 'mar'] } },
  ride: [{ txt: '악! 건진 동료는 상태 이상이 걷힌다!', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mar' }] },
         { txt: '비병이 셋을 서둘러 물린다 (신속 +25%, 게이지 +30)', eff: [{ t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 5, by: 'fly' }, { t: 'gauge', v: 30, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '악! 구조를 막은 놈은 바다에 처박는다! (젖음, 두 칸)', eff: [{ t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'knock', n: 2, by: 'mar' }] }],
  pas: { mods: [{ to: 'mar', k: 'regen', v: [1, 1.5, 2, 2.5] }, { to: 'fly', k: 'heal', v: [4, 6, 8, 10] }], fl: '악! 해병은 조금씩 낫고, 비병은 더 잘 낫는다!' }
});

// 27. 사교 · 비병 · 해병 — 날아다니는 유령선. 해골 선원을 깨우고 바람을 넣고 포문을 연다. 사방의 포탄이 가운데로 모인다 (해병 말투)
A('fly+mar+sha', {
  name: '유령선', names: ['유령선 출항', '뼈다귀 선원 포격', '날아다니는 유령선', '저주받은 함대의 귀항'],
  fl: '악! 죽어서도 배는 탄다는 것이다! 이번엔 하늘로!',
  order: ['sha', 'fly', 'mar'], ph: { sha: 'legion', fly: 'gale', mar: 'landing' },
  say: { sha: '무덤보다 갑판이 낫군', fly: '바람은 내가 넣는다', mar: '악! 포문 개방이라는 것이다!' },
  shout: ['악! 출항!', '악! 포격 개시!', '악! 하늘로 간다는 것이다!', '악! 유령 함대 전 포문 개방!'],
  open: { form: 'surround', cut: 'diag', snd: 'ult' },
  fin: { by: 'mar', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.17 }, mech: 'burst',
    eff: [{ t: 'dmg', m: [1.3, 1.55, 1.85, 2.2], by: 'mar' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'mirror', parts: 'ink', motif: ['sha', 'mar', 'fly'] } },
  ride: [{ txt: '악! 젖은 적에게 사교의 저주! (중독)', eff: [{ t: 'status', s: 'poison', dur: 10, p: 3, by: 'sha' }] },
         { txt: '갑판의 뼈다귀 선원이 뛰어내린다', eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 12, k: 0.4, by: 'sha' }] },
         { txt: '악! 마지막 일제 포격! 젖은 적에게 1.5배!', eff: [{ t: 'dmg', m: 0.8, by: 'mar', vs: 'wet', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mar', k: 'crit', v: [3, 5, 7, 9] }, { to: 'sha', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병의 포격은 치명타가 잦고, 사교는 젖은 적을 더 친다!' }
});

// 28. 비병 · 신관 · 창병 — 봉화. 조선의 봉수처럼 적이 가까울수록 불이 하나씩 더 오른다. 불은 봉우리에서 봉우리로 건너뛰고, 단계마다 건너뛰는 불이 는다
A('fly+mon+pike', {
  name: '봉화', names: ['봉화 둘, 적 출현', '봉화 셋, 경계 접근', '봉화 넷, 경계 침범', '봉화 다섯, 접전'],
  fl: '불이 다섯이면 싸움이 붙었다는 뜻이다.',
  order: ['fly', 'mon', 'pike'], ph: { fly: 'stoop', mon: 'lamp', pike: 'gate' },
  say: { fly: '봉우리는 내가 오른다', mon: '불을 올립니다', pike: '봉수대 교대 왔다' },
  shout: ['봉화를 올려라', '셋을 올려라', '넷이다, 넘어왔다', '다섯이다, 싸워라'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'mon', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 3, gap: 0.25 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.55, 1.8], by: 'mon', type: 'holy' }, { t: 'chain', n: [1, 2, 3, 4], r: 3, m: [0.3, 0.35, 0.4, 0.45], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }],
    fx: { shape: 'line', parts: 'ember', motif: ['mon', 'pike', 'fly'] } },
  ride: [{ txt: '봉수대를 지키는 창병 (셋의 방어 +20%)', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'pike' }] },
         { txt: '불을 본 우리 편이 서두른다 (게이지 +30)', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'fly' }] },
         { txt: '접전이다. 창병이 탄 적을 꿴다 (화상 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'pike', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'gain', v: [6, 9, 12, 15] }, { to: 'pike', k: 'near', v: [4, 6, 8, 10] }], fl: '비병이 봉화를 올리면 게이지가 빨리 차고, 창병은 동료 곁에서 단단하다.' }
});

// 29. 비병 · 창병 · 사교 — 꼬챙이 공작의 성. 박쥐 떼가 내려앉고, 땅에서 꼬챙이가 거듭 솟고, 그 피는 잔으로 돌아온다
A('fly+pike+sha', {
  name: '흡혈성', names: ['박쥐 떼', '꼬챙이 숲', '흡혈 공작의 만찬', '천 년 묵은 흡혈성'],
  fl: '박쥐는 높이 날고, 꼬챙이는 깊이 박히고, 잔은 붉다.',
  order: ['fly', 'pike', 'sha'], ph: { fly: 'stoop', pike: 'feast', sha: 'supper' },
  say: { fly: '박쥐보다 높이 난다', pike: '꼬챙이 박는다. 교대 없다', sha: '무덤보다 성이 낫군' },
  shout: ['박쥐가 깬다', '꼬챙이가 솟는다', '건배하라', '갈증은 끝이 없다'],
  open: { form: 'surround', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'many', n: 4, gap: 0.22 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'pike', drain: 0.3 }, { t: 'dmg', m: [0.4, 0.5, 0.6, 0.7], by: 'sha', type: 'magic', share: 0.8 }],
    fx: { shape: 'crack', parts: 'ash', sky: '#3a0a1a', motif: ['pike', 'fly', 'sha'] } },
  ride: [{ txt: '박쥐가 피 냄새를 맡는다 (체력 절반 아래 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'fly', vs: 'low', vx: 1.4 }] },
         { txt: '꼬챙이 둘레가 피 웅덩이가 된다 (중독 땅)', eff: [{ t: 'hazard', k: 'poison', dur: 5, p: 3, every: 2, by: 'sha' }] },
         { txt: '천 년 묵은 갈증: 지친 적은 그 자리에서 쓰러진다', eff: [{ t: 'exec', p: 0.15, by: 'sha' }] }],
  pas: { mods: [{ to: 'pike', k: 'drain', v: [2, 3, 4, 5] }, { to: 'fly', k: 'vs', s: 'low', v: [4, 6, 8, 10] }], fl: '창병은 찌른 만큼 피를 마시고, 비병은 다친 적을 노린다.' }
});

// 30. 해병 · 법사 · 보병 — 해일 서핑. 해병과 법사가 해일을 부르면 로저스가 방패에 올라 그 물마루를 탄다. 앞에서부터 차례로 쓸어 간다 (해병 말투)
A('inf+mag+mar', {
  name: '해일', names: ['물마루 타기', '해일 서핑', '쓰나미 올라타기', '바다를 몰고 온 사나이'],
  fl: '악! 보병이 방패를 타고 파도에 섰다는 것이다!',
  order: ['mar', 'mag', 'inf'], ph: { mar: 'landing', mag: 'bolt', inf: 'ram' },
  say: { mar: '악! 해일 온다는 것이다!', mag: '젖었으면 찌릿해요', inf: '앞은 내가 탄다' },
  shout: ['악! 파도다!', '악! 올라타라!', '악! 쓰나미라는 것이다!', '악! 바다째 몰고 온다!'],
  open: { form: 'wedge', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'inf', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.13 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'inf' }, { t: 'knock', n: [1, 1, 2, 2], by: 'inf' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'inf', 'mag'] } },
  ride: [{ txt: '젖은 적에게 번개가 튄다 (연쇄)', eff: [{ t: 'chain', n: 2, r: 2, m: 0.3, by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }] },
         { txt: '악! 물에 빠진 적은 게이지를 잃는다! (−40)', eff: [{ t: 'gauge', v: -40, by: 'mar' }] },
         { txt: '물마루 끝에서 방패가 셋을 감싼다 (보호막)', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }, { to: 'inf', k: 'dmg', v: [3, 4, 6, 8] }], fl: '악! 법사는 젖은 적을 더 지지고, 보병은 더 세다는 것이다!' }
});

// 31. 보병 · 창병 · 법사 — 마방진. 네모 방진에 숫자를 적으면 마방진이 된다. 고른 칸에서 테두리부터 안으로 좁히며, 걸린 것(둔화 · 화상)을 셈해 터뜨린다
A('inf+mag+pike', {
  name: '마방진', names: ['네모 방진', '숫자 적힌 방진', '마방진', '합이 열다섯인 마방진'],
  fl: '가로도 세로도 대각선도, 합은 늘 열다섯이에요.',
  order: ['inf', 'pike', 'mag'], ph: { inf: 'ram', pike: 'bar', mag: 'meteor' },
  say: { inf: '앞은 내가 선다. 한 칸', pike: '내 칸은 내가 지킨다', mag: '가로세로 열다섯이에요' },
  shout: ['줄 맞춰라', '칸마다 숫자를', '합을 맞춰라', '열다섯, 셈 끝'],
  open: { form: 'surround', cut: 'stack', snd: 'star' },
  fin: { by: 'mag', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'pike' }, { t: 'detonate', m: [0.35, 0.4, 0.45, 0.5], by: 'mag', type: 'magic' }, { t: 'status', s: 'mark', dur: 10, p: 20, by: 'pike' }],
    fx: { shape: 'wall', parts: 'rune', motif: ['inf', 'pike', 'mag'] } },
  ride: [{ txt: '마방진 안의 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 5, by: 'inf' }] },
         { txt: '셈이 맞으면 셋의 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'mag' }] },
         { txt: '합이 맞았다. 셋의 공격과 방어 +20%', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 6, by: 'inf' }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 6, by: 'inf' }] }],
  pas: { mods: [{ to: 'inf', k: 'near', v: [4, 6, 8, 10] }, { to: 'mag', k: 'gain', v: [5, 8, 11, 14] }], fl: '보병은 방진 안에서 단단하고, 법사가 셈하면 게이지가 빨리 찬다.' }
});

// 32. 사교 · 보병 · 법사 — 아담스 가의 마술쇼. 조수(보병)가 상자에 들어가면 짜잔, 관객 가운데 가장 센 놈과 자리가 바뀐다. 톱질은 박수처럼 한 번 더
A('inf+mag+sha', {
  name: '마술쇼', names: ['상자 마술', '사라지는 조수', '관 톱질 마술', '아담스 가의 대마술쇼'],
  fl: '조수는 사라지고, 상자에는 손님이 들어 있다.',
  order: ['sha', 'inf', 'mag'], ph: { sha: 'veil', inf: 'wall', mag: 'bolt' },
  say: { sha: '무덤보다 무대가 낫군', inf: '조수 자리는 내가 선다', mag: '짜잔. 책에 나와요' },
  shout: ['짜잔', '박수', '톱질 들어갑니다', '다음 손님은 관으로'],
  open: { form: 'stay', cut: 'mirror', snd: 'star' },
  fin: { by: 'inf', at: 'foe', area: 'multi', n: [2, 2, 3, 3], time: { k: 'echo', delay: 1.3, k2: 0.5 }, mech: 'swap',
    eff: [{ t: 'swap', by: 'inf' }, { t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'mag', type: 'magic' }],
    fx: { shape: 'gate', parts: 'petal', motif: ['sha', 'inf', 'mag'] } },
  ride: [{ txt: '상자에서 나온 손님은 어지럽다 (게이지 −40)', eff: [{ t: 'gauge', v: -40, by: 'mag' }] },
         { txt: '관에 든 손님에게 저주 (방어 −25%, 중독)', eff: [{ t: 'buff', s: 'def', p: -25, dur: 12, by: 'sha' }, { t: 'status', s: 'poison', dur: 10, p: 3, by: 'sha' }] },
         { txt: '박수 한 번 더! 셋의 분신이 무대에 오른다', eff: [{ t: 'clone', n: 1, dur: 10, k: 0.4 }] }],
  pas: { mods: [{ to: 'sha', k: 'crit', v: [3, 5, 7, 9] }, { to: 'inf', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '사교의 마술은 치명타가 잦고, 조수(보병)는 조금씩 낫는다.' }
});

// 33. 창병 · 해병 · 보병 — 접현. 갈고리창이 비처럼 떨어져 적을 걸어 끌어붙이면, 해병이 건너가고 보병이 갑판 끝까지 밀어붙인다 (해병 말투)
A('inf+mar+pike', {
  name: '접현', names: ['갈고리 걸기', '접현 뛰어들기', '선상 백병전', '적선을 통째로 끌어온다'],
  fl: '악! 배와 배가 붙으면 그때부터 해병 차례라는 것이다!',
  order: ['pike', 'mar', 'inf'], ph: { pike: 'bar', mar: 'anchor', inf: 'ram' },
  say: { pike: '갈고리 건다. 교대 없다', mar: '악! 건너간다는 것이다!', inf: '앞은 내가 선다. 갑판도' },
  shout: ['악! 걸어라!', '악! 붙여라! 넘어가라!', '악! 갑판은 우리 거다!', '악! 배째로 끌어온다는 것이다!'],
  open: { form: 'wedge', cut: 'tri', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'cross', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'mar' }, { t: 'pull', n: [1, 1, 2, 2], by: 'pike' }],
    fx: { shape: 'rain', parts: 'dust', motif: ['pike', 'mar', 'inf'] } },
  ride: [{ txt: '끌려온 적은 발이 꼬인다 (둔화, 게이지 −25)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -25, by: 'pike' }] },
         { txt: '보병이 갑판 끝까지 밀어붙인다 (두 칸, 젖음)', eff: [{ t: 'knock', n: 2, by: 'inf' }, { t: 'status', s: 'wet', dur: 10, by: 'inf' }] },
         { txt: '악! 갑판을 차지했다! 셋의 방어 +30%!', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'mar', k: 'dmg', v: [3, 4, 6, 8] }, { to: 'pike', k: 'open', v: [5, 7, 9, 12], dur: 10 }], fl: '악! 해병은 더 세고, 창병은 첫머리가 매섭다는 것이다!' }
});

// 34. 신관 · 사교 · 법사 — 하루. 해돋이와 그믐과 그레인저의 시계. 셋이 하루를 감아 버리면, 해와 달이 도는 동안 그 안의 시간이 느리게 간다
A('mag+mon+sha', {
  name: '하루', names: ['해 질 무렵', '낮과 밤', '하루를 감는 시계', '해와 달을 멈춘 손'],
  fl: '해돋이, 그믐, 그리고 책에 나온 시간 되감기.',
  order: ['mon', 'sha', 'mag'], ph: { mon: 'dawn', sha: 'supper', mag: 'frost' },
  say: { mon: '해가 뜹니다', sha: '그리고 해가 진다', mag: '시간을 감아요. 책에 나와요' },
  shout: ['저녁이 온다', '밤이 온다', '하루를 감아라', '해도 달도 멈춰라'],
  open: { form: 'stack', cut: 'tri', snd: 'phase' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mag', type: 'magic' }, { t: 'gauge', v: [-30, -35, -40, -50] }, { t: 'status', s: 'slow', dur: 6 }],
    pulse: [{ t: 'gauge', v: -10 }, { t: 'dmg', m: [0.15, 0.18, 0.22, 0.26], by: 'sha', type: 'magic' }],
    fx: { shape: 'orbit', parts: 'rune', sky: '#2a2050', motif: ['mon', 'sha', 'mag'] } },
  ride: [{ txt: '밤이 깊어 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '새벽이 와서 셋이 박자마다 낫는다', pulse: [{ t: 'heal', m: 0.2, to: 'ally', r: 5, by: 'mon' }] },
         { txt: '시간이 되감긴다. 셋의 게이지 +50', eff: [{ t: 'gauge', v: 50, to: 'ally', r: 6, by: 'mag' }] }],
  pas: { mods: [{ to: 'mon', k: 'spd', v: [2, 3, 4, 5] }, { to: 'sha', k: 'purge', v: [12, 10, 8, 6] }], fl: '신관은 하루가 빠르고, 사교는 때마다 상태 이상을 털어 낸다.' }
});

// 35. 해병 · 창병 · 신관 — 거북선. 지붕엔 쇠못, 용머리엔 불, 노는 기합으로 젓는다. 바다를 쓸고 지나가며, 올라타려는 놈은 못에 박힌다 (해병 말투)
A('mar+mon+pike', {
  name: '거북선', names: ['노 저어라', '용머리 불길', '철갑 거북선', '울돌목의 거북선'],
  fl: '지붕엔 쇠못, 머리엔 불, 노는 기합으로 젓는다.',
  order: ['mar', 'pike', 'mon'], ph: { mar: 'warcry', pike: 'gate', mon: 'lamp' },
  say: { mar: '악! 노 저으라는 것이다!', pike: '지붕 못은 내가 박았다', mon: '용머리에 불을 붙입니다' },
  shout: ['악! 저어라!', '악! 불을 토해라!', '악! 거북선 나간다!', '악! 울돌목이다! 기합!'],
  open: { form: 'stack', cut: 'row', snd: 'ult' },
  fin: { by: 'mar', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.75, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }, { t: 'buff', s: 'ctr', p: [40, 50, 60, 70], dur: 12, to: 'ally', r: 4, by: 'pike' }],
    fx: { shape: 'tide', parts: 'ember', motif: ['mar', 'pike', 'mon'] } },
  ride: [{ txt: '악! 쇠못 지붕이다! 셋의 방어 +25%!', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'pike' }] },
         { txt: '들이받은 적을 한 칸 밀어낸다 (게이지 −30)', eff: [{ t: 'knock', n: 1, by: 'mar' }, { t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '악! 불 토하는 용머리! 탄 적에게 1.5배!', eff: [{ t: 'dmg', m: 0.8, by: 'mon', type: 'holy', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'shd', v: [5, 7, 9, 11] }, { to: 'mon', k: 'exec', v: [4, 6, 8, 10] }], fl: '악! 창병은 쇠못 지붕처럼 막을 두르고, 신관은 지친 적을 태운다!' }
});

// 36. 신관 · 창병 · 사교 — 통금. 인정 종이 울리면 도성 문이 닫힌다. 종은 거듭 울리고, 둘레에 남은 놈은 모두 파루까지 발이 묶인다
A('mon+pike+sha', {
  name: '통금', names: ['인정 종소리', '순라군 초롱', '도성 문 닫기', '파루까지 못 나간다'],
  fl: '종이 스물여덟 번 울리면 아무도 다니지 않는다.',
  order: ['mon', 'pike', 'sha'], ph: { mon: 'lantern', pike: 'gate', sha: 'veil' },
  say: { mon: '초롱을 듭니다. 통금입니다', pike: '성문 닫는다. 교대 없다', sha: '무덤보다 밤길이 낫군' },
  shout: ['통금이다', '문을 닫아라', '밤이 내린다', '파루 종은 아직 멀었다'],
  open: { form: 'scatter', cut: 'stack', snd: 'phase' },
  fin: { by: 'pike', at: 'foe', area: 'all', time: { k: 'many', n: 4, gap: 0.25 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.55, 1.8], by: 'pike' }, { t: 'status', s: 'slow', dur: [10, 12, 14, 16], by: 'sha' }, { t: 'gauge', v: [-20, -25, -30, -35] }],
    fx: { shape: 'eclipse', parts: 'ember', sky: '#1a1a3a', motif: ['mon', 'pike', 'sha'] } },
  ride: [{ txt: '초롱에 비친 적에게 표식 (받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mon' }] },
         { txt: '통금을 어긴 적은 창병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'pike' }] },
         { txt: '밤길의 넋이 들러붙는다 (중독)', eff: [{ t: 'status', s: 'poison', dur: 12, p: 3, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'near', v: [4, 6, 8, 10] }, { to: 'mon', k: 'hit', s: 'slow', v: [6, 8, 10, 12] }], fl: '사교는 순라 곁에서 덜 아프고, 신관의 평타는 발을 묶는다.' }
});
})();
