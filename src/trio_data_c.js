// 전민 — 삼합 내용 (다) : 손으로 지은 서른여섯 짝. 틀과 표의 꼴은 src/trio.js 머리말, 집의 말버릇과 깊이는 trio_data_a.js 를 따른다.
//   이 파일의 짝 (36): arc+cav+cle · arc+cle+fly · arc+cle+pike · arc+fly+mar · arc+fly+mon · arc+inf+mag · arc+inf+mar · arc+inf+sha · arc+mag+mon
//                      arc+mag+sha · arc+mar+sha · cav+cle+mon · cav+cle+sha · cav+fly+mon · cav+inf+mag · cav+inf+pike · cav+mag+pike · cav+mag+sha
//                      cav+mar+pike · cav+mon+sha · cle+fly+inf · cle+fly+mar · cle+fly+pike · cle+inf+pike · cle+mar+mon · cle+mon+pike · fly+inf+mar
//                      fly+mag+mar · fly+mag+mon · fly+mar+pike · inf+mag+mon · inf+mon+sha · inf+pike+sha · mag+mar+pike · mag+mon+pike · mar+pike+sha
//   끝수의 (꼴, 박자)는 (SHAPES 자리 + TIMES 자리) % 3 = 1 인 칸만 쓴다 (세 사람이 나눠 쓰는 칸). 열여덟 꼴은 두 번씩, 박자 열 가지와 수 스물두 가지도 모두 한 번 넘게 나온다.
//   해병이 든 짝은 모두 해병 말투 (악! · 라는 것이다! · 기합).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;

// 1. 궁병 · 기병 · 승려 — 무과 시험. 말 위에서 쏘고(기사), 공을 치고(격구), 맨손으로 겨룬다(권법). 과목 셋을 세 번 치르고, 적은 격구 공처럼 쳐 내진다
A('arc+cav+cle', {
  name: '무과', names: ['무과 초시', '무과 복시', '어전 전시', '무과 장원 급제'],
  fl: '말 위에서 쏘고, 공을 치고, 맨손으로 겨룬다.',
  order: ['arc', 'cav', 'cle'], ph: { arc: 'three', cav: 'rush', cle: 'flurry' },
  say: { arc: '기사 과목. 실망시키지 마라', cav: '격구 공은 내가 친다', cle: '권법은 일단 맞고요' },
  shout: ['시험 시작', '다음 과목, 격구!', '전하께서 보신다', '장원 급제다! 북을 울려라'],
  open: { form: 'line', cut: 'stack', snd: 'ultReady' },
  fin: { by: 'cav', at: 'foe', area: 'multi', n: [3, 3, 4, 5], time: { k: 'many', n: 3, gap: 0.3 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [0.5, 0.6, 0.7, 0.8], by: 'all' }, { t: 'knock', n: 1, by: 'cav' }],
    fx: { shape: 'chase', parts: 'petal', motif: ['cav', 'arc', 'cle'], sky: '#e8bb45' } },
  ride: [{ txt: '기사: 맞은 적에게 표식 (받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'arc' }] },
         { txt: '격구: 공이 된 적을 두 칸 더 쳐 낸다', eff: [{ t: 'knockc', n: 2, by: 'cav' }] },
         { txt: '어사화: 우리 편 행동 게이지 +40, 공격 +20%', eff: [{ t: 'gauge', v: 40, to: 'ally', r: 6, by: 'cle' }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 6, by: 'cle' }] }],
  pas: { mods: [{ to: 'cav', k: 'crit', v: [4, 6, 8, 10] }, { to: 'cle', k: 'spd', v: [3, 4, 6, 8] }], fl: '기병의 격구채는 급소를 알고, 승려는 발이 빠르다.' }
});

// 2. 궁병 · 비병 · 승려 — 비병이 승려를 구름 위로 들어 올리고, 궁병이 떨어질 자리를 맞혀 둔다. 하늘에서 내리꽂는 정권 한 방
A('arc+cle+fly', {
  name: '낙권', names: ['공중 정권', '구름 밟고 정권', '벼락 정권', '천장 뚫는 낙하 정권'],
  fl: '높이 올라갈수록 주먹은 무거워진다.',
  order: ['arc', 'fly', 'cle'], ph: { arc: 'snipe', fly: 'gale', cle: 'palm' },
  say: { arc: '떨어질 자리, 맞혀 뒀다', fly: '꽉 잡아, 더 높이 간다', cle: '일단 한 대 맞으시고요' },
  shout: ['떨어진다!', '구름에서 내려간다', '하늘이 주먹을 쥔다', '천장째 뚫고 내려간다'],
  open: { form: 'stay', cut: 'burst', snd: 'swoosh' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'one' }, mech: 'burst',
    eff: [{ t: 'dmg', m: [1.8, 2.1, 2.5, 2.9], by: 'cle' }],
    fx: { shape: 'pillar', parts: 'feather', motif: ['cle', 'fly', 'arc'], sky: '#f2d48a' } },
  ride: [{ txt: '떨어진 자리 둘레가 갈라진다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'cle' }] },
         { txt: '넋이 나간 적의 게이지 −40', eff: [{ t: 'gauge', v: -40, by: 'cle' }] },
         { txt: '착지한 승려가 부동심 (방어 +30%, 되치기 50%)', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'self', by: 'cle' }, { t: 'buff', s: 'ctr', p: 50, dur: 12, to: 'self', by: 'cle' }] }],
  pas: { mods: [{ to: 'cle', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'fly', k: 'dr', v: [3, 4, 6, 8] }], fl: '싸움 첫 10초, 승려의 주먹이 가장 무겁다. 비병은 덜 다친다.' }
});

// 3. 궁병 · 승려 · 창병 — 몰이사냥. 승려가 덤불을 두드려 몰고, 창병이 길목을 막고, 궁병이 몰려나온 짐승을 쏜다. 사방에서 한가운데로 조인다
A('arc+cle+pike', {
  name: '몰이꾼', names: ['덤불 두드리기', '몰이꾼 함성', '사방 몰이사냥', '산 하나를 몰아붙인다'],
  fl: '두드리고, 막고, 쏜다. 짐승은 길을 고를 수 없다.',
  order: ['cle', 'pike', 'arc'], ph: { cle: 'flurry', pike: 'gate', arc: 'volley' },
  say: { cle: '덤불은 일단 한 대씩', pike: '길목에 빗장 건다', arc: '나오면 쏜다. 실망시키지 마라' },
  shout: ['몰아라!', '두드려라, 몰아라!', '사방에서 조여라', '산이 통째로 몰린다'],
  open: { form: 'surround', cut: 'burst', snd: 'warn' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.2 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'pullc', n: 1 }, { t: 'status', s: 'mark', dur: 10, p: [15, 20, 20, 25], by: 'arc' }],
    fx: { shape: 'cross', parts: 'leaf', motif: ['cle', 'pike', 'arc'] } },
  ride: [{ txt: '몰린 적은 한 칸 더 한가운데로', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '창병이 길목을 닫는다 (둔화 · 게이지 −30)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -30, by: 'pike' }] },
         { txt: '한가운데의 적에게 파산장 (표식 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'cle', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'arc', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }, { to: 'cle', k: 'killg', v: [3, 4, 5, 6] }], fl: '궁병은 발 묶인 짐승에 강하고, 승려가 잡으면 게이지가 찬다.' }
});

// 4. 궁병 · 비병 · 해병 — 엄호 사격. 비병이 하늘에서 좌표를 부르고, 궁병이 화살을 퍼붓고, 해병이 그 뒤로 해안을 민다. 탄막이 해안을 쓸면 적은 고개를 못 든다 (해병 말투)
A('arc+fly+mar', {
  name: '탄막', names: ['엄호 사격', '이동 탄막', '해안 제압 탄막', '해 가리는 탄막'],
  fl: '악! 화살이 앞서고 해병이 뒤따른다는 것이다!',
  order: ['fly', 'arc', 'mar'], ph: { fly: 'gale', arc: 'volley', mar: 'landing' },
  say: { fly: '높은 데서 좌표 찍었어', arc: '화살 비다. 실망시키지 마라', mar: '악! 포복 전진이라는 것이다!' },
  shout: ['악! 엄호하라!', '악! 탄막 전진!', '악! 해안을 쓸어라! 기합!', '악! 그늘에서 싸운다는 것이다!'],
  open: { form: 'line', cut: 'diag', snd: 'warn' },
  fin: { by: 'arc', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.2 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'gauge', v: [-25, -30, -35, -40], by: 'arc' }],
    fx: { shape: 'rain', parts: 'dust', motif: ['arc', 'fly', 'mar'] } },
  ride: [{ txt: '악! 엎드린 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'arc' }] },
         { txt: '악! 해병이 탄막 끝을 들이친다 (둔화된 적 1.3배)', eff: [{ t: 'dmg', m: 0.7, by: 'mar', vs: 'slow', vx: 1.3 }] },
         { txt: '화살 그늘: 우리 편 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 5, by: 'fly' }] }],
  pas: { mods: [{ to: 'arc', k: 'rng', v: [0, 0, 1, 1] }, { to: 'mar', k: 'spd', v: [3, 4, 6, 8] }], fl: '악! 궁병은 3단계부터 더 멀리 쏘고, 해병은 빠르다는 것이다!' }
});

// 5. 궁병 · 비병 · 신관 — 해가 열 개 떴을 때 아홉을 쏘아 떨군 옛이야기. 신관이 해를 띄우고, 비병이 그늘을 펴고, 궁병이 쏜다. 단계마다 떨어지는 해가 늘어난다
A('arc+fly+mon', {
  name: '해쏘기', names: ['해 쏘기', '쌍해 쏘기', '해 여우비', '아홉 해 떨구기'],
  fl: '해가 너무 많으면 쏘아서 줄인다. 옛날부터 그랬다.',
  order: ['mon', 'fly', 'arc'], ph: { mon: 'dawn', fly: 'canopy', arc: 'three' },
  say: { mon: '해를 띄웁니다. 겨누십시오', fly: '제일 높은 데는 내 자리', arc: '아홉 발. 실망시키지 마라' },
  shout: ['떨어져라, 해야', '해가 둘이면 하나는 쏜다', '해가 비처럼 쏟아진다', '하늘에 해는 하나면 된다'],
  open: { form: 'scatter', cut: 'tri', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'multi', n: [2, 4, 6, 9], time: { k: 'many', n: 3, gap: 0.22 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.7, 2.0], by: 'arc', type: 'holy', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'sky', parts: 'ember', motif: ['mon', 'arc', 'fly'], sky: '#f09a4a' } },
  ride: [{ txt: '탄 적을 신관이 다시 달군다 (화상 적 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'mon', type: 'holy', vs: 'burn', vx: 1.4 }] },
         { txt: '날개 그늘: 우리 편 방어 +20% (12초)', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '남긴 해 하나가 셋을 비춘다 (신속 30%)', eff: [{ t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'vs', s: 'burn', v: [5, 7, 9, 11] }, { to: 'fly', k: 'shd', v: [5, 7, 9, 11] }], fl: '궁병은 탄 적을 더 아프게 쏘고, 비병은 그늘을 두르고 싸운다.' }
});

// 6. 궁병 · 보병 · 법사 — 방패는 거울이다. 법사가 각을 재고, 궁병이 쏘고, 화살이 로저스의 방패에 맞아 적에서 적으로 꺾여 다닌다
A('arc+inf+mag', {
  name: '반사각', names: ['입사각', '반사각', '삼중 반사', '끝없는 반사 회랑'],
  fl: '책에 나와요. 입사각은 반사각과 같다고.',
  order: ['mag', 'arc', 'inf'], ph: { mag: 'bolt', arc: 'snipe', inf: 'wall' },
  say: { mag: '각도 계산 끝났어요', arc: '그 각도, 실망시키지 마라', inf: '앞은 내가 선다. 쏴라' },
  shout: ['튕겨라', '한 번 더 꺾인다', '세 번 꺾여도 맞는다', '이 각도는 책에 없다'],
  open: { form: 'stay', cut: 'mirror', snd: 'phase' },
  fin: { by: 'arc', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'chain', n: 5, gap: 0.16 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.2, 1.4, 1.7, 2.0], by: 'arc' }, { t: 'chain', n: 1, r: 3, m: [0.35, 0.4, 0.45, 0.5], by: 'mag', type: 'magic' }],
    fx: { shape: 'mirror', parts: 'spark', motif: ['inf', 'arc', 'mag'], sky: '#cfe3ff' } },
  ride: [{ txt: '꺾일 때마다 맞은 적에게 표식 (+15%)', eff: [{ t: 'status', s: 'mark', dur: 8, p: 15, by: 'mag' }] },
         { txt: '화살을 받아 낸 보병이 되치기 갑옷 (50%)', eff: [{ t: 'buff', s: 'ctr', p: 50, dur: 12, to: 'self', by: 'inf' }] },
         { txt: '꺾일수록 날카롭다: 표식 적에게 1.5배', eff: [{ t: 'dmg', m: 0.5, by: 'arc', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'inf', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'mag', k: 'rng', v: [0, 0, 1, 1] }], fl: '보병을 때린 적은 되맞고, 법사는 3단계부터 한 칸 더 닿는다.' }
});

// 7. 궁병 · 보병 · 해병 — 거북선. 보병의 방패가 등딱지가 되고, 궁병이 구멍마다 쏘고, 해병이 노를 저어 들이받는다. 사방으로 쏘는 배 (해병 말투)
A('arc+inf+mar', {
  name: '거북선', names: ['방패 등딱지', '판옥 방진', '돌격 거북선', '아직 열두 척이 있다'],
  fl: '악! 지붕은 방패고, 창문은 활이라는 것이다!',
  order: ['inf', 'mar', 'arc'], ph: { inf: 'ram', mar: 'warcry', arc: 'three' },
  say: { inf: '등딱지는 내가 맡는다', mar: '악! 노 저어라! 기합!', arc: '구멍마다 쏜다' },
  shout: ['악! 등딱지 닫아라!', '악! 방진 유지! 기합!', '악! 들이받는다는 것이다!', '악! 아직 열두 척이다!'],
  open: { form: 'stack', cut: 'row', snd: 'bossIn' },
  fin: { by: 'inf', at: 'team', area: 'ring', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'nova', parts: 'foam', motif: ['inf', 'mar', 'arc'], sky: '#2f86a6' } },
  ride: [{ txt: '악! 등딱지에 쇠못: 붙어 때린 적을 40%로 되친다', eff: [{ t: 'buff', s: 'ctr', p: 40, dur: 12, to: 'ally', r: 3, by: 'inf' }] },
         { txt: '악! 들이받는다: 맞은 적을 한 칸 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '악! 열두 척: 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 5, by: 'mar' }] }],
  pas: { mods: [{ to: 'inf', k: 'near', v: [4, 6, 8, 10] }, { to: 'arc', k: 'dr', v: [3, 4, 6, 8] }], fl: '악! 보병은 붙어 있으면 단단하고, 궁병은 지붕 밑이라는 것이다!' }
});

// 8. 궁병 · 보병 · 사교 — 장례의 조포. 보병이 관을 지키고, 사교가 망자를 부르고, 궁병이 하늘로 쏜다. 첫 발에 적이 굳고, 메아리처럼 둘째 발이 떨어진다
A('arc+inf+sha', {
  name: '조포', names: ['조포 한 발', '조포 일제히', '국장의 조포', '스물한 발의 조포'],
  fl: '쏘는 쪽은 슬프고, 맞는 쪽은 더 슬프다.',
  order: ['sha', 'inf', 'arc'], ph: { sha: 'supper', inf: 'wall', arc: 'volley' },
  say: { sha: '무덤보다 여기가 낫군', inf: '모두 고개를 숙여라', arc: '하늘로 쏜다. 실망시키지 마라' },
  shout: ['받들어, 쏴', '조포 일제히, 쏴', '예를 갖춰라', '스물한 발, 끝까지 쏴'],
  open: { form: 'line', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'arc', at: 'foe', area: 'line', r: [2, 3, 3, 4], time: { k: 'echo', delay: 1.4, k2: 0.6 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'gauge', v: [-30, -35, -40, -45], by: 'sha' }],
    fx: { shape: 'line', parts: 'ash', motif: ['arc', 'sha', 'inf'], sky: '#3a2458' } },
  ride: [{ txt: '예포 소리에 발이 굳는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }] },
         { txt: '보병이 관 곁을 지킨다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '망자 둘이 일어나 예를 갖춘다 (해골 병사)', eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 14, k: 0.45, by: 'sha' }] }],
  pas: { mods: [{ to: 'arc', k: 'exec', v: [5, 7, 9, 11] }, { to: 'inf', k: 'guard', v: [1, 1, 1, 1] }], fl: '궁병은 쓰러져 가는 적을 보내 주고, 보병은 싸움마다 한 번 버틴다.' }
});

// 9. 궁병 · 법사 · 신관 — 돋보기. 신관이 햇살을 모으고, 법사가 얼음 렌즈를 깎고, 궁병이 초점을 맞춘다. 고른 한 점이 달아올랐다가 붙은 것을 모두 터뜨린다
A('arc+mag+mon', {
  name: '초점', names: ['햇살 모으기', '돋보기 초점', '한낮의 초점', '태양 한 점 접기'],
  fl: '책에 나와요. 햇살을 한 점에 모으면 탄다고.',
  order: ['mon', 'mag', 'arc'], ph: { mon: 'lantern', mag: 'frost', arc: 'snipe' },
  say: { mon: '햇살을 한 점에 모으십시오', mag: '얼음 렌즈, 책에 나와요', arc: '초점, 맞췄다' },
  shout: ['초점을 맞춰라', '햇살이 모인다', '한낮이다. 그늘도 없다', '태양을 한 점에 접는다'],
  open: { form: 'stay', cut: 'diag', snd: 'ultReady' },
  fin: { by: 'mag', at: 'pick', area: 'dia', r: [1, 1, 2, 2], time: { k: 'delay', delay: 1.4 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.3], by: 'arc', type: 'holy', stat: 'atk' }, { t: 'detonate', m: [0.6, 0.7, 0.8, 0.9], by: 'mag', type: 'magic' }, { t: 'status', s: 'burn', dur: 8, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'pillar', parts: 'gold', motif: ['mon', 'mag', 'arc'], sky: '#fff0a0' } },
  ride: [{ txt: '초점 자리에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, s: 'burn', by: 'mon' }] },
         { txt: '햇살에 눈이 먼 적: 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'arc' }] },
         { txt: '쌓인 불과 표식이 한 번 더 터진다', eff: [{ t: 'detonate', m: 0.6, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'mag', k: 'crit', v: [3, 5, 7, 9] }], fl: '궁병의 화살은 불을 붙이고, 법사의 주문은 급소에 모인다.' }
});

// 10. 궁병 · 법사 · 사교 — 마탄의 사수. 여섯 발은 쏜 이의 뜻대로, 일곱 번째는 악마의 뜻대로 간다. 일곱 박자, 마지막 한 발은 쓰러져 가는 이를 데려간다
A('arc+mag+sha', {
  name: '마탄', names: ['마탄 한 발', '여섯 마탄', '악마의 거래', '일곱 번째 마탄'],
  fl: '여섯 발은 내 뜻대로, 일곱 번째는 저쪽 뜻대로.',
  order: ['sha', 'mag', 'arc'], ph: { sha: 'veil', mag: 'bolt', arc: 'snipe' },
  say: { sha: '계약서는 무덤까지 간다', mag: '탄에 주문을 새겼어요', arc: '한 발도 실망시키지 마라' },
  shout: ['한 발', '여섯 발, 뜻대로', '일곱째는 묻지 마라', '일곱 번째는 악마의 몫'],
  open: { form: 'scatter', cut: 'mirror', snd: 'warn' },
  fin: { by: 'arc', at: 'boss', area: 'multi', n: [3, 4, 5, 6], time: { k: 'many', n: 7, gap: 0.14 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.3], by: 'arc', type: 'magic', stat: 'mix' }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.22], m: 0.4, by: 'sha', type: 'magic' }],
    fx: { shape: 'spiral', parts: 'rune', motif: ['arc', 'sha', 'mag'], sky: '#2b1a3a' } },
  ride: [{ txt: '마탄에 맞은 적은 힘이 빠진다 (공격 −20%)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 10, by: 'sha' }] },
         { txt: '탄이 지나간 자리에 저주가 번진다 (중독)', eff: [{ t: 'status', s: 'poison', dur: 8, p: 3, by: 'mag' }] },
         { txt: '악마의 몫: 준 피해로 우리 편을 고친다', eff: [{ t: 'dmg', m: 0.4, by: 'sha', type: 'magic', share: 0.7 }] }],
  pas: { mods: [{ to: 'arc', k: 'crit', v: [4, 6, 8, 10] }, { to: 'mag', k: 'vs', s: 'curse', v: [4, 6, 8, 10] }], fl: '마탄은 급소로 가고, 법사는 약해진 적을 더 아프게 친다.' }
});

// 11. 궁병 · 해병 · 사교 — 유령선. 가라앉은 배가 물결을 타고 다시 떠오른다. 망자 수병이 갑판에서 내려오고, 궁병이 망루 위에서 쏜다 (해병 말투)
A('arc+mar+sha', {
  name: '유령선', names: ['난파선 인양', '유령선 출항', '망자 수병 승선', '저승 함대 귀항'],
  fl: '악! 죽어서도 배는 떠난다는 것이다!',
  order: ['sha', 'mar', 'arc'], ph: { sha: 'legion', mar: 'anchor', arc: 'volley' },
  say: { sha: '무덤보다 배가 낫군', mar: '악! 닻 올린다는 것이다!', arc: '망루 위가 내 자리다' },
  shout: ['악! 배를 올려라!', '악! 출항이다! 기합!', '악! 망자도 승선이라는 것이다!', '악! 저승 함대 귀항이다!'],
  open: { form: 'surround', cut: 'stack', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'summon', type: 'm_skeleton', n: [1, 1, 1, 2], dur: [12, 14, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'tide', parts: 'ink', motif: ['sha', 'mar', 'arc'], sky: '#14405a' } },
  ride: [{ txt: '악! 인어 수병도 승선한다는 것이다!', eff: [{ t: 'summon', type: 'm_merman', n: 1, dur: 14, k: 0.45, by: 'mar' }] },
         { txt: '망루 위 궁병이 젖은 적을 쏜다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 함대 귀항: 우리 편 행동 게이지 +40', eff: [{ t: 'gauge', v: 40, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 12] }, { to: 'mar', k: 'gain', v: [5, 7, 9, 12] }], fl: '악! 부른 수병들이 세지고, 해병이 있으면 게이지가 빨리 찬다!' }
});

// 12. 기병 · 승려 · 신관 — 말 타고 오는 의원. 기병이 길을 뚫고 달려오고, 승려가 혈을 짚고, 신관이 넋을 붙든다. 쓰러져 가는 우리 편이 일어난다
A('cav+cle+mon', {
  name: '왕진', names: ['급한 왕진', '야간 왕진', '말 탄 명의', '전하의 어의 행차'],
  fl: '살려 드리고, 청구서는 적에게 보낸다.',
  order: ['cav', 'cle', 'mon'], ph: { cav: 'rush', cle: 'palm', mon: 'lamp' },
  say: { cav: '비켜라, 의원 행차다', cle: '일단 한 대요. 혈 자리예요', mon: '숨을 불태우십시오' },
  shout: ['의원이다, 비켜라', '밤에도 왕진 간다', '명의가 말을 달린다', '어의 행차요, 길을 열어라'],
  open: { form: 'wedge', cut: 'row', snd: 'buff' },
  fin: { by: 'cav', at: 'foe', area: 'line', r: [2, 2, 3, 3], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav' }, { t: 'revive', p: [0.3, 0.35, 0.4, 0.45], m: [1.4, 1.8, 2.2, 2.6], by: 'mon' }, { t: 'mend', r: 6, m: [0.8, 1.0, 1.2, 1.4], to: 'ally', by: 'cle' }],
    fx: { shape: 'line', parts: 'leaf', motif: ['cav', 'mon', 'cle'], sky: '#fffaf0' } },
  ride: [{ txt: '응급: 우리 편 행동 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'cav' }] },
         { txt: '혈을 짚어 우리 편 상태 이상을 털어 낸다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] },
         { txt: '어의의 처방: 우리 편 회복과 신속 25%', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 6, by: 'mon' }, { t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 6, by: 'cav' }] }],
  pas: { mods: [{ to: 'all', k: 'purge', v: [12, 10, 8, 6] }, { to: 'cav', k: 'heal', v: [5, 7, 9, 12] }], fl: '셋은 때마다 탈 하나를 털어 내고, 기병은 더 잘 낫는다.' }
});
})();
