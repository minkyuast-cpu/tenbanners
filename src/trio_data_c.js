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

// 2. 궁병 · 비병 · 승려 — 비병이 승려를 까마득히 들어 올리고, 궁병이 떨어질 자리를 맞혀 둔다. 하늘에서 내리꽂는 정권 한 방
A('arc+cle+fly', {
  name: '낙권', names: ['허공 정권', '솟구친 정권', '내리꽂는 정권', '지붕 뚫는 낙하 정권'],
  fl: '높이 올라갈수록 주먹은 무거워진다.',
  order: ['arc', 'fly', 'cle'], ph: { arc: 'snipe', fly: 'gale', cle: 'palm' },
  say: { arc: '떨어질 자리, 맞혀 뒀다', fly: '꽉 잡아, 더 높이 간다', cle: '일단 한 대 맞으시고요' },
  shout: ['떨어진다!', '높이, 더 높이', '하늘이 주먹을 쥔다', '지붕째 뚫고 내려간다'],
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
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'arc' }, { t: 'pullc', n: 1 }, { t: 'status', s: 'mark', dur: 10, p: [15, 20, 20, 25], by: 'arc' }],
    fx: { shape: 'cross', parts: 'leaf', motif: ['cle', 'pike', 'arc'] } },
  ride: [{ txt: '몰린 적은 한 칸 더 한가운데로', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '창병이 길목을 닫는다 (둔화 · 게이지 −30)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -30, by: 'pike' }] },
         { txt: '한가운데의 적에게 파산장 (표식 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.45, by: 'cle', vs: 'mark', vx: 1.5 }] }],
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

// 5. 궁병 · 비병 · 신관 — 삼족오. 해 속에 산다는 세 발 까마귀. 신관이 해를 띄우고, 비병이 그 새가 되어 내리꽂고, 궁병의 화살이 새를 따라 떨어진다. 단계마다 내리꽂는 수가 는다
A('arc+fly+mon', {
  name: '삼족오', names: ['해 속의 새', '세 발 새', '불새 삼족오', '삼족오 강림'],
  fl: '해 속에는 다리가 셋인 새가 산다. 우리도 셋이다.',
  order: ['mon', 'fly', 'arc'], ph: { mon: 'dawn', fly: 'stoop', arc: 'three' },
  say: { mon: '해가 뜹니다. 불태우십시오', fly: '해보다 높이 날아 볼게', arc: '새를 따라 쏜다' },
  shout: ['해에서 새가 난다', '세 발로 내리꽂는다', '불새가 쏟아진다', '해의 새가 내려온다'],
  open: { form: 'scatter', cut: 'tri', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'multi', n: [2, 3, 5, 7], time: { k: 'many', n: 3, gap: 0.22 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.3, 1.5, 1.7, 2.0], by: 'arc', type: 'holy', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'sky', parts: 'ember', motif: ['fly', 'mon', 'arc'], sky: '#f09a4a' } },
  ride: [{ txt: '탄 적을 신관이 다시 달군다 (화상 적 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'mon', type: 'holy', vs: 'burn', vx: 1.4 }] },
         { txt: '날개 그늘: 우리 편 방어 +20% (12초)', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '해의 새가 셋을 비춘다 (신속 30%)', eff: [{ t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'arc', k: 'vs', s: 'burn', v: [5, 7, 9, 11] }, { to: 'fly', k: 'shd', v: [5, 7, 9, 11] }], fl: '궁병은 탄 적을 더 아프게 쏘고, 비병은 해 그늘을 두르고 싸운다.' }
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

// 7. 궁병 · 보병 · 해병 — 해안 참호. 해병이 모래를 파고, 보병이 모래주머니를 쌓고, 궁병이 그 안에서 사방으로 쏜다. 구덩이 하나가 성이 된다 (해병 말투)
A('arc+inf+mar', {
  name: '참호', names: ['모래주머니', '갯가 참호', '참호 사수', '만 리 참호선'],
  fl: '악! 땅 파는 데가 곧 집이라는 것이다!',
  order: ['mar', 'inf', 'arc'], ph: { mar: 'landing', inf: 'wall', arc: 'three' },
  say: { mar: '악! 파는 것도 기합이다!', inf: '모래주머니는 내가 쌓는다', arc: '구멍마다 쏜다' },
  shout: ['악! 엎드려 쏴!', '악! 참호 사수! 기합!', '악! 한 발짝도 안 물러난다!', '악! 만 리를 판다는 것이다!'],
  open: { form: 'stack', cut: 'row', snd: 'bossIn' },
  fin: { by: 'inf', at: 'team', area: 'ring', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'nova', parts: 'dust', motif: ['mar', 'inf', 'arc'], sky: '#8a5a14' } },
  ride: [{ txt: '악! 철조망: 붙어 때린 적을 40%로 되친다', eff: [{ t: 'buff', s: 'ctr', p: 40, dur: 12, to: 'ally', r: 3, by: 'inf' }] },
         { txt: '악! 참호 밖으로 한 칸 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '악! 만 리 참호: 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 5, by: 'mar' }] }],
  pas: { mods: [{ to: 'inf', k: 'near', v: [4, 6, 8, 10] }, { to: 'arc', k: 'dr', v: [3, 4, 6, 8] }], fl: '악! 보병은 붙어 있으면 단단하고, 궁병은 참호 안이라는 것이다!' }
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
  name: '초점', names: ['빛 모으기', '돋보기 초점', '불붙는 초점', '태양 한 점 접기'],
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

// 11. 궁병 · 해병 · 사교 — 해무. 바다 안개가 밀려오면 그 속에서 물에 빠졌던 이들이 걸어 나오고, 화살은 어디서 오는지 모른다 (해병 말투)
A('arc+mar+sha', {
  name: '해무', names: ['바다 안개', '짙은 해무', '해무 속 행군', '해무에 잠긴 수평선'],
  fl: '악! 안개에서 걸어 나오는 건 다 우리 편이라는 것이다!',
  order: ['sha', 'mar', 'arc'], ph: { sha: 'legion', mar: 'anchor', arc: 'volley' },
  say: { sha: '안개 속이 무덤보다 낫군', mar: '악! 시계 제로다! 기합!', arc: '보이지 않아도 맞힌다' },
  shout: ['악! 안개다!', '악! 안개 속 전진!', '악! 물에서 걸어 나온다!', '악! 수평선이 사라졌다!'],
  open: { form: 'surround', cut: 'stack', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'arc' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'summon', type: 'm_skeleton', n: [1, 1, 1, 2], dur: [12, 14, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'tide', parts: 'ink', motif: ['sha', 'mar', 'arc'], sky: '#9fb8c8' } },
  ride: [{ txt: '악! 인어 수병도 걸어 나온다는 것이다!', eff: [{ t: 'summon', type: 'm_merman', n: 1, dur: 14, k: 0.45, by: 'mar' }] },
         { txt: '안개 속 손이 젖은 적을 끌어내린다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'sha', type: 'magic', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 안개가 걷힌다: 우리 편 행동 게이지 +40', eff: [{ t: 'gauge', v: 40, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 12] }, { to: 'mar', k: 'gain', v: [5, 7, 9, 12] }], fl: '악! 걸어 나온 것들이 세지고, 해병이 있으면 게이지가 빨리 찬다!' }
});

// 12. 기병 · 승려 · 신관 — 말 타고 오는 의원. 기병이 길을 뚫고 달려오고, 승려가 혈을 짚고, 신관이 넋을 붙든다. 쓰러져 가는 우리 편이 일어난다
A('cav+cle+mon', {
  name: '왕진', names: ['급한 왕진', '야간 왕진', '말 탄 명의', '전하의 어의 행차'],
  fl: '살려 드리고, 청구서는 적에게 보낸다.',
  order: ['cav', 'cle', 'mon'], ph: { cav: 'rush', cle: 'palm', mon: 'lamp' },
  say: { cav: '비켜라, 의원 행차다', cle: '일단 한 대요. 혈 자리예요', mon: '숨을 불태우십시오' },
  shout: ['의원이다, 비켜라', '밤에도 왕진 간다', '명의가 말을 달린다', '어의 행차요, 길을 열어라'],
  open: { form: 'wedge', cut: 'row', snd: 'buff' },
  fin: { by: 'cav', at: 'foe', area: 'line', r: [2, 3, 3, 4], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav' }, { t: 'revive', p: [0.3, 0.35, 0.4, 0.45], m: [1.4, 1.8, 2.2, 2.6], by: 'mon' }, { t: 'mend', r: 6, m: [0.8, 1.0, 1.2, 1.4], to: 'ally', by: 'cle' }],
    fx: { shape: 'line', parts: 'leaf', motif: ['cav', 'mon', 'cle'], sky: '#fffaf0' } },
  ride: [{ txt: '응급: 우리 편 행동 게이지 +30', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 6, by: 'cav' }] },
         { txt: '혈을 짚어 우리 편 상태 이상을 털어 낸다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] },
         { txt: '어의의 처방: 우리 편 회복과 신속 25%', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 6, by: 'mon' }, { t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 6, by: 'cav' }] }],
  pas: { mods: [{ to: 'all', k: 'purge', v: [12, 10, 8, 6] }, { to: 'cav', k: 'heal', v: [5, 7, 9, 12] }], fl: '셋은 때마다 탈 하나를 털어 내고, 기병은 더 잘 낫는다.' }
});

// 13. 기병 · 승려 · 사교 — 묵시록의 기수. 단계마다 기수가 하나씩 늘고, 마지막은 창백한 말. 넷이 차례로 적에서 적으로 달리며 생기를 빨아 간다
A('cav+cle+sha', {
  name: '묵시록', names: ['첫째 기수', '둘째 기수', '셋째 기수', '창백한 말의 기수'],
  fl: '창백한 말 위에 탄 이의 이름은, 죽음이었다.',
  order: ['cav', 'cle', 'sha'], ph: { cav: 'trample', cle: 'flurry', sha: 'supper' },
  say: { cav: '말은 넷, 장부는 하나', cle: '전쟁은 일단 한 대부터요', sha: '창백한 말, 내 차례군' },
  shout: ['기수가 온다', '둘째가 칼을 든다', '셋째가 저울을 든다', '그 이름은 죽음이다'],
  open: { form: 'wedge', cut: 'diag', snd: 'ult' },
  fin: { by: 'sha', at: 'foe', area: 'all', time: { k: 'chain', n: 4, gap: 0.28 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [0.45, 0.55, 0.65, 0.75], by: 'all', drain: 0.25 }],
    fx: { shape: 'eclipse', parts: 'dust', motif: ['cav', 'sha', 'cle'], sky: '#2b1a3a' } },
  ride: [{ txt: '전쟁의 기수: 맞은 적에게 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'cle' }] },
         { txt: '기근의 저울: 맞은 적의 게이지 −30', eff: [{ t: 'gauge', v: -30, by: 'cav' }] },
         { txt: '창백한 말의 뒤를 역병이 따른다 (중독)', eff: [{ t: 'status', s: 'poison', dur: 10, p: 4, by: 'sha' }] }],
  pas: { mods: [{ to: 'cav', k: 'drain', v: [2, 3, 4, 5] }, { to: 'sha', k: 'vs', s: 'poison', v: [4, 6, 8, 10] }], fl: '기병은 준 피해만큼 낫고, 사교는 중독된 적을 더 아프게 친다.' }
});

// 14. 기병 · 비병 · 신관 — 해를 끄는 마차. 날개 달린 말이 해를 끌고 셋의 둘레를 한 바퀴 돈다. 해가 지나가면 아침이 오고(우리 편이 빨라진다), 두 번 지나가면 적이 그을린다
A('cav+fly+mon', {
  name: '해마차', names: ['아침 마차', '해 끄는 날개말', '중천의 해수레', '고삐 놓친 해마차'],
  fl: '해가 한 바퀴 돌면 하루가 간다. 적에게는 긴 하루다.',
  order: ['mon', 'fly', 'cav'], ph: { mon: 'dawn', fly: 'gale', cav: 'rush' },
  say: { mon: '해를 수레에 싣습니다', fly: '하늘 길은 내가 안다', cav: '고삐는 내가 잡는다' },
  shout: ['해가 뜬다', '해를 끌어라', '하늘을 한 바퀴 돈다', '고삐가 풀렸다, 다 탄다'],
  open: { form: 'scatter', cut: 'burst', snd: 'star' },
  fin: { by: 'cav', at: 'team', area: 'ring', r: [2, 3, 3, 4], time: { k: 'echo', delay: 1.5, k2: 0.5 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav', type: 'holy', stat: 'atk' }, { t: 'buff', s: 'quick', p: [15, 20, 25, 30], dur: 12, to: 'ally', r: 6, by: 'mon' }, { t: 'gauge', v: [20, 25, 30, 35], to: 'ally', r: 6, by: 'fly' }],
    fx: { shape: 'orbit', parts: 'gold', motif: ['cav', 'mon', 'fly'], sky: '#fff6d0' } },
  ride: [{ txt: '해가 지나간 칸이 그을린다 (불길)', eff: [{ t: 'hazard', k: 'fire', dur: 4, p: 2, every: 2, by: 'mon' }] },
         { txt: '눈부신 적은 발이 느려진다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'fly' }] },
         { txt: '고삐 놓친 해가 둘레를 태운다 (화상)', eff: [{ t: 'dmg', m: 0.6, by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 10, p: 3, by: 'mon' }] }],
  pas: { mods: [{ to: 'fly', k: 'spd', v: [3, 4, 6, 8] }, { to: 'cav', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }], fl: '비병이 빠르고, 기병의 말굽은 불씨를 옮긴다.' }
});

// 15. 기병 · 보병 · 법사 — 수레 성채. 기병이 수레를 끌어다 적 앞에 세우고, 보병이 틈을 막고, 법사가 그 안에서 쏜다. 세운 자리는 한동안 성채다
A('cav+inf+mag', {
  name: '차진', names: ['수레 세우기', '수레 성채', '굴러가는 성채', '만 대의 수레 성'],
  fl: '수레를 세우면 벽이 되고, 굴리면 성이 된다.',
  order: ['cav', 'inf', 'mag'], ph: { cav: 'debt', inf: 'wall', mag: 'meteor' },
  say: { cav: '수레 값은 장부에 달아 둬', inf: '틈은 내가 막는다', mag: '성채 안이면 책을 펴죠' },
  shout: ['수레를 세워라', '바퀴를 묶어라', '성채가 굴러간다', '만 대의 수레가 성이 된다'],
  open: { form: 'surround', cut: 'row', snd: 'buff' },
  fin: { by: 'inf', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'cav' }, { t: 'buff', s: 'def', p: [15, 20, 25, 30], dur: 10, to: 'ally', r: 4, by: 'inf' }],
    pulse: [{ t: 'dmg', m: [0.22, 0.27, 0.32, 0.37], by: 'mag', type: 'magic' }, { t: 'status', s: 'slow', dur: 2 }],
    fx: { shape: 'wall', parts: 'dust', motif: ['cav', 'inf', 'mag'] } },
  ride: [{ txt: '수레에 갇힌 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 5, dur: 6, by: 'inf' }] },
         { txt: '수레 틈으로 서리가 샌다 (박자마다 게이지 −8)', pulse: [{ t: 'gauge', v: -8, by: 'mag' }] },
         { txt: '성채 안 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.3, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'cav', k: 'shd', v: [5, 7, 9, 11] }, { to: 'mag', k: 'dmg', v: [3, 4, 6, 8] }], fl: '기병은 싸움이 붙으면 수레 판자를 두르고, 법사는 더 아프다.' }
});

// 16. 기병 · 보병 · 창병 — 쟁기. 기병이 끌고, 창병의 창이 보습이 되고, 보병이 뒤에서 누른다. 쓸고 지나가는 자리마다 적이 이랑 밖으로 갈아엎어진다
A('cav+inf+pike', {
  name: '쟁기', names: ['밭 갈기', '쟁기 돌격', '들판 갈아엎기', '천하를 갈아엎는 쟁기'],
  fl: '밭은 갈아야 산다. 적도 마찬가지다.',
  order: ['cav', 'pike', 'inf'], ph: { cav: 'trample', pike: 'bar', inf: 'ram' },
  say: { cav: '소 대신 말이다. 품삯은 따로', pike: '보습은 교대로 간다', inf: '뒤는 내가 민다' },
  shout: ['갈아라', '이랑을 내라', '들판을 갈아엎어라', '천하를 갈아엎는다'],
  open: { form: 'wedge', cut: 'row', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.18 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav' }, { t: 'knock', n: 1, by: 'cav' }, { t: 'status', s: 'slow', dur: 6, by: 'pike' }],
    fx: { shape: 'forge', parts: 'dust', motif: ['cav', 'pike', 'inf'], sky: '#8a5a14' } },
  ride: [{ txt: '갈린 흙에 발이 빠진다 (게이지 −20)', eff: [{ t: 'gauge', v: -20, by: 'pike' }] },
         { txt: '두 번째 이랑: 한 칸 더 갈아엎는다', eff: [{ t: 'knock', n: 1, by: 'cav' }] },
         { txt: '풍년이다: 우리 편 공격 +25% (14초)', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14, to: 'ally', r: 5, by: 'cav' }] }],
  pas: { mods: [{ to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cav', k: 'boss', v: [4, 6, 8, 10] }], fl: '창병을 때린 적은 되맞고, 기병의 쟁기는 큰 놈도 갈아엎는다.' }
});

// 17. 기병 · 법사 · 창병 — 지맥 찌르기. 법사가 땅속의 기맥을 읽고, 창병이 그 혈 자리에 창을 꽂고, 기병의 말발굽이 땅을 울린다. 갈라진 금이 적에서 적으로 뛰어간다
A('cav+mag+pike', {
  name: '지맥', names: ['지맥 찌르기', '땅속 기맥', '용맥 울리기', '산맥째 흔든다'],
  fl: '땅에도 혈이 있다. 창으로 짚으면 운다.',
  order: ['mag', 'pike', 'cav'], ph: { mag: 'bolt', pike: 'bar', cav: 'trample' },
  say: { mag: '지맥도는 책에 나와요', pike: '혈 자리 짚었다. 교대', cav: '땅값 오르겠군' },
  shout: ['땅이 운다', '혈을 찍어라', '용맥이 깨어난다', '산맥이 몸을 뒤척인다'],
  open: { form: 'line', cut: 'stack', snd: 'warn' },
  fin: { by: 'pike', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'chain', n: 6, gap: 0.12 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 2.0], by: 'pike' }, { t: 'chain', n: 1, r: 3, m: [0.3, 0.35, 0.4, 0.45], by: 'mag', type: 'magic' }, { t: 'status', s: 'slow', dur: 6, by: 'mag' }],
    fx: { shape: 'crack', parts: 'dust', motif: ['pike', 'mag', 'cav'], sky: '#5a4a2a' } },
  ride: [{ txt: '땅울림: 맞은 적의 게이지 −20', eff: [{ t: 'gauge', v: -20, by: 'mag' }] },
         { txt: '말발굽이 갈라진 땅을 밟는다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'slow', vx: 1.4 }] },
         { txt: '산맥이 뒤척인다: 금이 둘 더 뛴다', eff: [{ t: 'chain', n: 2, r: 3, m: 0.3, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'pike', k: 'hit', s: 'mark', v: [8, 10, 12, 15] }, { to: 'cav', k: 'spd', v: [3, 4, 6, 8] }], fl: '창병의 평타는 혈 자리에 표식을 남기고, 기병은 발이 빠르다.' }
});

// 18. 기병 · 법사 · 사교 — 허장성세. 법사가 환영을 걸고, 사교가 그림자를 빌려 주고, 기병이 앞장선다. 어둠 속에서 없는 군대가 쓸고 지나가고, 지나간 자리에 셋의 허깨비가 남는다 (분신)
A('cav+mag+sha', {
  name: '허장성세', names: ['허깨비 한 기', '허깨비 열 기', '천군만마 허깨비', '보이는 것은 다 군대'],
  fl: '적이 본 것은 만 기. 실제로는 셋.',
  order: ['mag', 'sha', 'cav'], ph: { mag: 'bolt', sha: 'veil', cav: 'rush' },
  say: { mag: '환영 마법, 책에 나와요', sha: '그림자는 얼마든지 있다', cav: '보이는 게 다 내 군대다' },
  shout: ['허깨비다, 속지 마라', '열 기가 달린다', '천군만마가 온다', '세어 보면 셋이다'],
  open: { form: 'scatter', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'cav', at: 'foe', area: 'line', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'clone',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cav', type: 'magic', stat: 'mix' }, { t: 'clone', n: 1, dur: [8, 10, 12, 14], k: [0.35, 0.4, 0.45, 0.5] }, { t: 'status', s: 'slow', dur: 6 }],
    fx: { shape: 'eclipse', parts: 'ink', motif: ['sha', 'cav', 'mag'], sky: '#1a1030' } },
  ride: [{ txt: '허깨비에 속은 적의 방어 −20%', eff: [{ t: 'buff', s: 'def', p: -20, dur: 10, by: 'sha' }] },
         { txt: '그림자 불이 따라붙는다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mag' }] },
         { txt: '허깨비가 한 번 더 지나간다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'mag', type: 'magic', vs: 'slow', vx: 1.4 }] }],
  pas: { mods: [{ to: 'sha', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'cav', k: 'exec', v: [5, 7, 9, 11] }], fl: '사교는 싸움 첫 10초가 가장 무섭고, 기병은 지친 적을 놓치지 않는다.' }
});

// 19. 기병 · 해병 · 창병 — 갯벌. 기병이 단단한 모래 위로 적을 끌어내고, 물이 들어오면 갯벌이 발목을 문다. 창병은 물길에 말뚝을 박고, 해병은 갯벌을 집처럼 걷는다 (해병 말투)
A('cav+mar+pike', {
  name: '갯벌', names: ['갯벌 유인', '밀물 시간', '갯벌 말뚝진', '바다가 길을 지운다'],
  fl: '악! 갯벌은 해병 편이라는 것이다! 말은 아니다!',
  order: ['cav', 'pike', 'mar'], ph: { cav: 'rush', pike: 'gate', mar: 'anchor' },
  say: { cav: '외상값 받으러 와 봐라', pike: '물길 막았다. 교대 없다', mar: '악! 밀물이라는 것이다!' },
  shout: ['악! 물 들어온다!', '악! 밀물이다! 기합!', '악! 발목까지라는 것이다!', '악! 바다가 길을 지운다!'],
  open: { form: 'wedge', cut: 'tri', snd: 'swoosh' },
  fin: { by: 'mar', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.4 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.1, 2.5], by: 'mar' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14] }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'tide', parts: 'foam', motif: ['mar', 'pike', 'cav'], sky: '#4c9a8a' } },
  ride: [{ txt: '갯벌이 남아 발을 문다 (밟으면 둔화)', eff: [{ t: 'hazard', k: 'frost', dur: 6, p: 2, s: 'slow', by: 'mar' }] },
         { txt: '창병의 말뚝: 젖은 적에게 1.4배', eff: [{ t: 'dmg', m: 0.7, by: 'pike', vs: 'wet', vx: 1.4 }] },
         { txt: '악! 썰물이 적을 한가운데로 두 칸 끌고 간다', eff: [{ t: 'pullc', n: 2 }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'slow', v: [5, 7, 9, 11] }, { to: 'mar', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '악! 창병은 발 묶인 적에 강하고, 해병은 갯벌에서 기운을 찾는다!' }
});

// 20. 기병 · 신관 · 사교 — 망자들의 야시장. 신관이 불을 켜고, 사교가 호객하고, 기병이 계산대를 지킨다. 반값 떨이에 끌려 들어온 적은 기병만 노리고, 나갈 때 값을 치른다
A('cav+mon+sha', {
  name: '야시장', names: ['호객 행위', '야시장 개장', '반값 떨이', '망자들의 야시장'],
  fl: '구경은 공짜. 나갈 때 계산한다.',
  order: ['mon', 'sha', 'cav'], ph: { mon: 'lamp', sha: 'veil', cav: 'debt' },
  say: { mon: '어서 오십시오, 불 켰습니다', sha: '무덤보다 장터가 낫군', cav: '떨이다! 장부는 내가' },
  shout: ['골라, 골라!', '야시장 열렸다', '반값이다, 다 와라', '망자도 장 보러 온다'],
  open: { form: 'stay', cut: 'burst', snd: 'ultReady' },
  fin: { by: 'cav', at: 'foe', area: 'ring', r: [2, 3, 3, 4], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'sha', type: 'magic' }, { t: 'taunt', dur: [5, 6, 7, 8], by: 'cav' }, { t: 'status', s: 'mark', dur: 8, p: 15, by: 'mon' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['cav', 'sha', 'mon'], sky: '#3a2458' } },
  ride: [{ txt: '바가지: 끌려온 적의 공격 −25%', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 10, by: 'sha' }] },
         { txt: '계산하고 가라: 게이지를 빼앗아 셋이 나눈다', eff: [{ t: 'steal', v: 25, by: 'cav' }] },
         { txt: '폐장 불꽃놀이: 붙은 것이 모두 터진다', eff: [{ t: 'detonate', m: 0.6, by: 'sha', type: 'magic' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'sha', k: 'vs', s: 'mark', v: [4, 6, 8, 10] }], fl: '기병이 손님을 보내면 게이지가 차고, 사교는 끌려온 적에 강하다.' }
});

// 21. 승려 · 비병 · 보병 — 우산. 보병이 앞을, 비병이 날개로 위를 덮고, 승려가 가운데서 꿈쩍 않는다. 쏟아지는 것은 모두 튕겨 돌려보낸다. 우산이 꽃처럼 겹겹이 펼쳐진다
A('cle+fly+inf', {
  name: '우산', names: ['우산 펴기', '날개 우산', '세 겹 우산', '장마를 막은 우산'],
  fl: '위는 날개, 앞은 방패, 가운데는 꿈쩍 않는 사람.',
  order: ['inf', 'fly', 'cle'], ph: { inf: 'whirl', fly: 'canopy', cle: 'stance' },
  say: { inf: '앞은 내가 선다, 위는 너', fly: '위는 내가 덮을게', cle: '맞은 건 돌려 드려요' },
  shout: ['우산을 펴라', '날개를 펴라', '세 겹으로 막아라', '장마도 비켜 간다'],
  open: { form: 'stack', cut: 'tri', snd: 'buff' },
  fin: { by: 'cle', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.18 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.0, 1.25, 1.5, 1.75], by: 'cle' }, { t: 'buff', s: 'ctr', p: [40, 50, 60, 70], dur: 10, to: 'ally', r: 3, by: 'cle' }, { t: 'buff', s: 'def', p: [15, 20, 20, 25], dur: 10, to: 'ally', r: 3, by: 'inf' }],
    fx: { shape: 'bloom', parts: 'feather', motif: ['fly', 'inf', 'cle'], sky: '#62b0ee' } },
  ride: [{ txt: '날개 그늘: 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.0, dur: 12, to: 'ally', r: 3, by: 'fly' }] },
         { txt: '우산 끝에 걸린 적을 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '모아 둔 빗물을 쏟는다 (젖음 · 게이지 −30)', eff: [{ t: 'status', s: 'wet', dur: 10 }, { t: 'gauge', v: -30, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'near', v: [4, 6, 8, 10] }, { to: 'cle', k: 'thorns', v: [5, 7, 9, 11] }], fl: '비병은 동료 곁에서 덜 다치고, 승려를 친 적은 되맞는다.' }
});

// 22. 승려 · 비병 · 해병 — 고공 입수. 비병이 둘을 들고 구름까지 올라가 떨군다. 소용돌이가 적을 빨아들인 한가운데로 둘이 내리꽂힌다 (해병 말투 · 칸을 고른다)
A('cle+fly+mar', {
  name: '입수', names: ['다이빙', '절벽 다이빙', '고공 입수', '하늘에서 바다로'],
  fl: '악! 높이 뛰어야 물보라가 크다는 것이다!',
  order: ['fly', 'mar', 'cle'], ph: { fly: 'stoop', mar: 'landing', cle: 'flurry' },
  say: { fly: '여기가 제일 높은 데야', mar: '악! 입수 자세라는 것이다!', cle: '물이랑 일단 한 대요' },
  shout: ['악! 뛰어내려!', '악! 절벽이다! 기합!', '악! 물보라 기합!', '악! 하늘에서 바다까지다!'],
  open: { form: 'stack', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'mar', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.55 }, mech: 'burst',
    eff: [{ t: 'dmg', m: [0.95, 1.15, 1.4, 1.65], by: 'mar' }, { t: 'dmg', m: [0.95, 1.15, 1.4, 1.65], by: 'cle' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'sky', parts: 'foam', motif: ['mar', 'cle', 'fly'], sky: '#9fe8ec' } },
  ride: [{ txt: '악! 물보라가 둘레 적을 한 칸 밀어낸다', eff: [{ t: 'knockc', n: 1 }] },
         { txt: '물 먹은 적의 게이지 −35', eff: [{ t: 'gauge', v: -35, by: 'cle' }] },
         { txt: '악! 물 밖으로 나오며 기합: 우리 편 공격 +25%', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 5, by: 'mar' }] }],
  pas: { mods: [{ to: 'mar', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'fly', k: 'killg', v: [3, 4, 5, 6] }], fl: '악! 첫 10초는 해병이 가장 세고, 비병이 잡으면 게이지가 찬다!' }
});

// 23. 승려 · 비병 · 창병 — 솟대. 창병이 장대를 세우고, 비병이 꼭대기에 새처럼 앉고, 승려가 밑에서 마을을 지킨다. 솟대의 기운이 물결처럼 번져 우리 편의 탈을 털고 적을 밀어낸다
A('cle+fly+pike', {
  name: '솟대', names: ['장대 올리기', '새 앉은 솟대', '마을 지킴 솟대', '천 년을 선 솟대'],
  fl: '장대 끝의 새가 하늘에 말을 전한다.',
  order: ['pike', 'fly', 'cle'], ph: { pike: 'gate', fly: 'gale', cle: 'stance' },
  say: { pike: '장대 세웠다. 이제 교대다', fly: '꼭대기는 내 자리야', cle: '마을은 일단 제가 맞고요' },
  shout: ['장대를 세워라', '새가 앉았다', '마을을 지켜라', '천 년을 서 있었다'],
  open: { form: 'stay', cut: 'row', snd: 'star' },
  fin: { by: 'pike', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'wave', gap: 0.2 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'pike' }, { t: 'cleanse', to: 'ally', r: 5, by: 'cle' }, { t: 'knockc', n: 1 }],
    fx: { shape: 'wave', parts: 'leaf', motif: ['pike', 'fly', 'cle'], sky: '#b6f0a0' } },
  ride: [{ txt: '솟대 기운이 우리 편을 고친다', eff: [{ t: 'aura', r: 4, m: 0.9, to: 'ally', by: 'cle' }] },
         { txt: '새가 본 적: 표식 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'fly' }] },
         { txt: '천 년의 기운: 우리 편 방어 +30% (12초)', eff: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 5, by: 'pike' }] }],
  pas: { mods: [{ to: 'all', k: 'heal', v: [3, 5, 7, 9] }, { to: 'pike', k: 'rng', v: [0, 0, 1, 1] }], fl: '셋은 더 잘 낫고, 창병의 장대는 3단계부터 한 칸 더 닿는다.' }
});

// 24. 승려 · 보병 · 창병 — 삼교대. 셋이 돌아가며 맨 앞에 선다. 그 자리에 선 동안 적은 앞사람만 노리고, 박자마다 셋이 번갈아 다시 부른다 (도발)
A('cle+inf+pike', {
  name: '삼교대', names: ['주간조 근무', '야간조 근무', '삼교대 야근', '백 년 근속 표창'],
  fl: '맞는 사람은 바뀌어도, 자리는 비지 않는다.',
  order: ['inf', 'pike', 'cle'], ph: { inf: 'wall', pike: 'gate', cle: 'stance' },
  say: { inf: '1조, 앞은 내가 선다', pike: '2조 교대 왔다', cle: '3조는 일단 한 대 맞고요' },
  shout: ['교대 시작', '야간조 들어간다', '셋이 돌아가며 선다', '백 년째 이 자리다'],
  open: { form: 'line', cut: 'stack', snd: 'phase' },
  fin: { by: 'inf', at: 'self', area: 'dia', r: [1, 2, 2, 3], time: { k: 'field', dur: 6, gap: 1.5 }, mech: 'taunt',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'pike' }, { t: 'taunt', dur: [6, 7, 8, 9], by: 'inf' }, { t: 'buff', s: 'def', p: [15, 20, 25, 30], dur: 8, to: 'ally', r: 3, by: 'inf' }],
    pulse: [{ t: 'dmg', m: [0.2, 0.25, 0.3, 0.35], by: 'cle' }, { t: 'taunt', dur: 3, by: 'all' }],
    fx: { shape: 'wall', parts: 'dust', motif: ['inf', 'pike', 'cle'] } },
  ride: [{ txt: '교대할 때마다 우리 편이 조금씩 낫는다', pulse: [{ t: 'aura', r: 3, m: 0.25, to: 'ally', by: 'cle' }] },
         { txt: '창병의 빗장: 박자마다 둔화', pulse: [{ t: 'status', s: 'slow', dur: 2, by: 'pike' }] },
         { txt: '근속 표창: 셋이 8초 동안 쓰러지지 않는다', eff: [{ t: 'guard', dur: 8 }] }],
  pas: { mods: [{ to: 'pike', k: 'guard', v: [1, 1, 1, 1] }, { to: 'inf', k: 'dr', v: [3, 4, 6, 8] }], fl: '창병은 싸움마다 한 번 버티고, 보병은 덜 다친다.' }
});

// 25. 승려 · 해병 · 신관 — 새해 해맞이. 해병이 새벽 구보로 바닷가까지 달려가고, 승려가 찬물에 뛰어들고, 신관이 해를 올린다. 수평선에서 해가 번쩍이면 숨어 있던 적이 다 드러난다 (표식 · 해병 말투)
A('cle+mar+mon', {
  name: '해맞이', names: ['꼭두새벽 구보', '해맞이 구보', '동해 해맞이', '천 년의 첫 해돋이'],
  fl: '악! 해 뜨기 전에 바다에 들어간다는 것이다!',
  order: ['mar', 'cle', 'mon'], ph: { mar: 'warcry', cle: 'stance', mon: 'dawn' },
  say: { mar: '악! 구보 간다! 기합!', cle: '찬물은 일단 맞고 봅니다', mon: '마음을 불태우십시오' },
  shout: ['악! 해 뜬다!', '악! 해맞이 기합!', '악! 찬물이 기합이다!', '악! 천 년에 한 번 뜨는 해다!'],
  open: { form: 'stack', cut: 'burst', snd: 'star' },
  fin: { by: 'mon', at: 'team', area: 'all', time: { k: 'one' }, mech: 'mark',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mon', type: 'holy', stat: 'mix' }, { t: 'status', s: 'mark', dur: [10, 12, 12, 14], p: [15, 20, 25, 30], by: 'mon' }],
    fx: { shape: 'orbit', parts: 'ember', motif: ['mon', 'mar', 'cle'], sky: '#f09a4a' } },
  ride: [{ txt: '해에 눈부신 적은 발이 느려진다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 6, by: 'mon' }] },
         { txt: '악! 찬물 입수: 우리 편이 낫는다', eff: [{ t: 'aura', r: 4, m: 1.0, to: 'ally', by: 'cle' }] },
         { txt: '악! 해를 등지고 해병이 들이친다 (표식 적 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'mar', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mar', k: 'vs', s: 'mark', v: [5, 7, 9, 11] }, { to: 'mon', k: 'rng', v: [0, 0, 1, 1] }], fl: '악! 해병은 드러난 적을 더 아프게 치고, 신관의 해는 멀리 비춘다!' }
});

// 26. 승려 · 신관 · 창병 — 범종. 창병이 당목을 당기고, 신관이 새벽을 알리고, 승려는 종처럼 꿈쩍 않는다. 종소리가 적을 안으로 끌어 모으고, 승려를 친 적은 종처럼 되울린다 (되치기)
A('cle+mon+pike', {
  name: '범종', names: ['종 치기', '서른세 번 범종', '에밀레종', '천 리 울리는 범종'],
  fl: '때리면 운다. 세게 때리면 더 크게 운다.',
  order: ['pike', 'mon', 'cle'], ph: { pike: 'bar', mon: 'dawn', cle: 'stance' },
  say: { pike: '당목 당긴다. 교대 없다', mon: '종소리를 따르십시오', cle: '저는 일단 맞고 웁니다' },
  shout: ['종을 쳐라', '서른세 번 울려라', '에밀레, 에밀레', '천 리 밖까지 울린다'],
  open: { form: 'stay', cut: 'tri', snd: 'ult' },
  fin: { by: 'cle', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'implode', gap: 0.18 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cle' }, { t: 'buff', s: 'ctr', p: [35, 45, 55, 65], dur: 12, to: 'ally', r: 4, by: 'cle' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['cle', 'pike', 'mon'], sky: '#a8742a' } },
  ride: [{ txt: '종소리가 귀를 때린다: 맞은 적에게 표식 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mon' }] },
         { txt: '맥놀이: 가장 다친 우리 편에게 보호막', eff: [{ t: 'ward', r: 6, m: 1.4, to: 'ally', by: 'mon' }] },
         { txt: '천 리 종소리: 맞은 적 게이지 −40 · 둔화', eff: [{ t: 'gauge', v: -40, by: 'pike' }, { t: 'status', s: 'slow', dur: 8, by: 'pike' }] }],
  pas: { mods: [{ to: 'pike', k: 'near', v: [4, 6, 8, 10] }, { to: 'cle', k: 'crit', v: [4, 6, 8, 10] }], fl: '창병은 동료 곁에서 단단하고, 승려는 급소를 울린다.' }
});

// 27. 비병 · 보병 · 해병 — 깃발 뺏기. 해병이 줄을 던져 적을 끌어당기고, 보병이 우리 깃발을 지키고, 비병이 날아가 적의 깃대 자리를 빼앗는다 (자리 바꾸기 · 해병 말투)
A('fly+inf+mar', {
  name: '깃발', names: ['깃발 뺏기', '적기 탈취', '군기 바꿔 달기', '적진에 꽂힌 우리 깃발'],
  fl: '악! 깃발 꽂는 데가 우리 땅이라는 것이다!',
  order: ['mar', 'inf', 'fly'], ph: { mar: 'anchor', inf: 'wall', fly: 'stoop' },
  say: { mar: '악! 올가미 던진다는 것이다!', inf: '우리 깃발 앞은 내가 선다', fly: '깃대 꼭대기는 내 자리' },
  shout: ['악! 깃발 뺏어라!', '악! 적기 내려라!', '악! 우리 깃발 올려라!', '악! 적진에 꽂았다!'],
  open: { form: 'wedge', cut: 'burst', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'cross', r: [1, 1, 2, 2], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'inf' }, { t: 'swap', by: 'fly' }],
    fx: { shape: 'cross', parts: 'feather', motif: ['fly', 'mar', 'inf'], sky: '#2a5a86' } },
  ride: [{ txt: '악! 끌려온 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '깃대를 꽂으며 둘레를 친다 (0.7배)', eff: [{ t: 'dmg', m: 0.7, by: 'fly' }] },
         { txt: '악! 군기 바꿔 달기: 게이지를 빼앗아 나눈다', eff: [{ t: 'steal', v: 30, by: 'mar' }] }],
  pas: { mods: [{ to: 'fly', k: 'open', v: [5, 8, 11, 14], dur: 10 }, { to: 'mar', k: 'near', v: [4, 6, 8, 10] }], fl: '악! 비병은 첫 돌입이 매섭고, 해병은 동료 곁에서 단단하다!' }
});

// 28. 비병 · 법사 · 해병 — 용오름. 비병이 돌개바람을 일으키고, 법사가 바닷물을 띄우고, 해병이 그 한가운데에 닻을 내린다. 물기둥이 둘레를 안으로 빨아들인다 (해병 말투)
A('fly+mag+mar', {
  name: '용오름', names: ['물기둥', '용오름', '쌍 용오름', '바닷물 들어 올린 용'],
  fl: '악! 바다가 하늘로 올라간다는 것이다!',
  order: ['fly', 'mag', 'mar'], ph: { fly: 'gale', mag: 'bolt', mar: 'anchor' },
  say: { fly: '바람은 위에서 불어', mag: '물의 순환, 책에 나와요', mar: '악! 닻 내린다! 기합!' },
  shout: ['악! 물이 솟는다!', '악! 용이 오른다!', '악! 두 마리라는 것이다!', '악! 바다째 들어 올린다!'],
  open: { form: 'surround', cut: 'diag', snd: 'ultReady' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'implode', gap: 0.16 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.2, 1.45, 1.7, 1.95], by: 'mag', type: 'magic' }, { t: 'pullc', n: 1 }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'spiral', parts: 'foam', motif: ['mar', 'fly', 'mag'], sky: '#2f86a6' } },
  ride: [{ txt: '물기둥 안의 적은 숨이 막힌다 (게이지 −30)', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '악! 해병의 닻이 젖은 적을 두 칸 끌어온다', eff: [{ t: 'pull', n: 2, by: 'mar' }] },
         { txt: '물기둥이 무너진다 (젖은 적에게 1.5배)', eff: [{ t: 'dmg', m: 0.45, by: 'fly', vs: 'wet', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'hit', s: 'wet', v: [8, 10, 12, 15] }, { to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 비병의 평타가 적을 적시고, 법사는 젖은 적을 더 아프게 친다!' }
});

// 29. 비병 · 법사 · 신관 — 극광. 비병이 하늘 끝까지 오르고, 신관이 빛을 풀고, 법사가 그 빛을 커튼처럼 펼친다. 빛 휘장이 드리운 자리는 한동안 적의 눈을 멀게 하고 우리 편을 북돋운다 (남는 자리)
A('fly+mag+mon', {
  name: '극광', names: ['극지의 하늘빛', '극광', '춤추는 극광', '세상 끝의 오로라'],
  fl: '밤하늘이 커튼을 친다. 적은 무대 밖이다.',
  order: ['fly', 'mon', 'mag'], ph: { fly: 'gale', mon: 'lantern', mag: 'frost' },
  say: { fly: '제일 높은 하늘까지 간다', mon: '빛을 푸십시오', mag: '태양풍 이야기, 책에 나와요' },
  shout: ['하늘이 물든다', '극광이 내린다', '하늘이 춤춘다', '세상 끝의 빛이다'],
  open: { form: 'scatter', cut: 'stack', snd: 'buff' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mag', type: 'magic' }, { t: 'status', s: 'mark', dur: 8, p: 15, by: 'mon' }],
    pulse: [{ t: 'dmg', m: [0.2, 0.24, 0.28, 0.32], by: 'mon', type: 'holy', stat: 'mix' }],
    fx: { shape: 'rain', parts: 'rune', motif: ['mag', 'fly', 'mon'], sky: '#5fe0b0' } },
  ride: [{ txt: '빛에 눈이 먼 적은 발이 느려진다 (박자마다 둔화)', pulse: [{ t: 'status', s: 'slow', dur: 2, by: 'mag' }] },
         { txt: '빛 아래 우리 편이 빨라진다 (박자마다 게이지 +6)', pulse: [{ t: 'gauge', v: 6, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '극광이 우리 편을 감싼다: 박자마다 회복', pulse: [{ t: 'heal', m: 0.2, to: 'ally', r: 5, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'gain', v: [5, 7, 9, 12] }, { to: 'mag', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '신관이 있으면 게이지가 빨리 차고, 법사는 둔화된 적을 더 아프게 친다.' }
});

// 30. 비병 · 해병 · 창병 — 가마우지 고기잡이. 창병이 장대로 몰고, 해병이 배를 몰고, 비병이 물속의 적을 물어 온다. 물고기(게이지)는 사람이 가져간다 (해병 말투)
A('fly+mar+pike', {
  name: '가마우지', names: ['물고기 몰기', '가마우지 고기잡이', '관솔불 고기잡이', '바다째 건져 올린다'],
  fl: '악! 새가 잡고, 사람이 먹는다는 것이다!',
  order: ['pike', 'mar', 'fly'], ph: { pike: 'feast', mar: 'warcry', fly: 'stoop' },
  say: { pike: '오늘 저녁은 생선이다', mar: '악! 배를 몰아라! 기합!', fly: '높이서 보면 다 보여' },
  shout: ['악! 물어 와라!', '악! 건져 올려라!', '악! 관솔불 밝혀라!', '악! 바다째 건진다는 것이다!'],
  open: { form: 'scatter', cut: 'row', snd: 'swoosh' },
  fin: { by: 'fly', at: 'foe', area: 'multi', n: [2, 3, 3, 4], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'fly' }, { t: 'steal', v: [20, 25, 30, 35], by: 'mar' }],
    fx: { shape: 'chase', parts: 'feather', motif: ['fly', 'mar', 'pike'], sky: '#2f86a6' } },
  ride: [{ txt: '악! 물어 온 적은 젖고 발이 묶인다', eff: [{ t: 'status', s: 'wet', dur: 10 }, { t: 'status', s: 'slow', dur: 6, by: 'pike' }] },
         { txt: '관솔불: 맞은 적에게 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'pike' }] },
         { txt: '악! 만선이다: 젖은 적에게 창병이 1.5배', eff: [{ t: 'dmg', m: 0.7, by: 'pike', vs: 'wet', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'drain', v: [2, 3, 4, 5] }, { to: 'pike', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 비병은 잡은 만큼 먹고, 창병은 젖은 적을 더 아프게 찌른다!' }
});

// 31. 보병 · 법사 · 신관 — 형설지공. 반딧불 아래서 밤새 책을 판다. 보병이 문을 지키고, 신관이 불을 밝히고, 법사가 약점을 찾아 적어 둔다. 불빛에 불나방처럼 몰려든 적에게 약점이 적힌다
A('inf+mag+mon', {
  name: '형설', names: ['밤샘 자습', '개똥벌레 공부', '형설지공', '만 권 독파'],
  fl: '책에 나와요. 밤새 다 읽었거든요.',
  order: ['inf', 'mon', 'mag'], ph: { inf: 'wall', mon: 'lantern', mag: 'bolt' },
  say: { inf: '문 앞은 내가 선다', mon: '불은 제가 밝힙니다', mag: '찾았어요, 책에 나와요' },
  shout: ['불 켜라, 공부하자', '개똥벌레를 모아라', '시험 범위는 다 외웠다', '만 권에 다 나와 있다'],
  open: { form: 'stay', cut: 'row', snd: 'phase' },
  fin: { by: 'mag', at: 'team', area: 'ring', r: [2, 3, 3, 4], time: { k: 'implode', gap: 0.18 }, mech: 'mark',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'mag', type: 'magic' }, { t: 'status', s: 'mark', dur: 12, p: [15, 20, 25, 30], by: 'mag' }],
    fx: { shape: 'nova', parts: 'snow', motif: ['mag', 'mon', 'inf'], sky: '#e6d6ff' } },
  ride: [{ txt: '불빛에 몰려든 적은 보병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '공부한 만큼 단단해진다: 우리 편 방어 +25%', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'mon' }] },
         { txt: '시험 범위 공개: 맞은 적의 방어 −25% (12초)', eff: [{ t: 'buff', s: 'def', p: -25, dur: 12, by: 'mag' }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'mark', v: [8, 10, 12, 15] }, { to: 'inf', k: 'shd', v: [5, 7, 9, 11] }], fl: '법사의 평타는 약점을 적어 두고, 보병은 보호막을 두르고 선다.' }
});

// 32. 보병 · 신관 · 사교 — 제사. 촛불을 켜고 향이 다 타면 조상님이 오신다. 보병이 상을 지키고, 신관이 초를 밝히고, 사교가 문을 열어 모신다. 조상님은 화가 나 계신다
A('inf+mon+sha', {
  name: '제사', names: ['차례상', '기제사', '문중 시제', '종묘 대제'],
  fl: '조상님은 오셨는데, 기분이 좋지 않으시다.',
  order: ['mon', 'inf', 'sha'], ph: { mon: 'lamp', inf: 'whirl', sha: 'supper' },
  say: { mon: '초를 켜십시오', inf: '상 앞은 내가 선다', sha: '무덤보다 제사상이 낫지' },
  shout: ['절 올려라', '조상님 오신다', '문중이 다 모였다', '종묘의 선대가 납신다'],
  open: { form: 'line', cut: 'row', snd: 'bossIn' },
  fin: { by: 'sha', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.3 }, mech: 'summon',
    eff: [{ t: 'summon', type: 'm_spirit', n: [1, 2, 2, 3], dur: 14, k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }, { t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'sha', type: 'magic' }, { t: 'heal', m: [0.6, 0.8, 1.0, 1.2], to: 'ally', r: 4, by: 'mon' }],
    fx: { shape: 'bloom', parts: 'ash', motif: ['sha', 'mon', 'inf'], sky: '#d2a8ff' } },
  ride: [{ txt: '조상님의 꾸지람: 맞은 적의 게이지 −30', eff: [{ t: 'gauge', v: -30, by: 'sha' }] },
         { txt: '촛불이 우리 편 상태 이상을 털어 낸다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] },
         { txt: '종묘 대제: 조상님까지 보병의 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 5, by: 'inf' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 11] }, { to: 'inf', k: 'purge', v: [12, 10, 8, 6] }], fl: '부른 조상님이 세지고, 보병은 때마다 탈 하나를 털어 낸다.' }
});

// 33. 보병 · 창병 · 사교 — 저승 재판. 사교가 업경대로 죄를 비추고, 창병이 옥졸이 되어 몰고, 보병이 형리가 되어 끌어낸다. 땅이 갈라져 판결이 쓸고 지나가면, 숨만 붙은 적은 그대로 끌려간다
A('inf+pike+sha', {
  name: '염라', names: ['망자 출석부', '업경대 비추기', '염라 판결', '열 대왕의 판결'],
  fl: '출석을 부른다. 대답 없는 자는 결석이다.',
  order: ['sha', 'pike', 'inf'], ph: { sha: 'veil', pike: 'gate', inf: 'ram' },
  say: { sha: '업경대 앞에선 다 보인다', pike: '옥문은 교대 없이 지킨다', inf: '형장 앞은 내가 선다' },
  shout: ['출석 부른다', '업경대를 비춰라', '판결을 내린다', '열 대왕이 판결한다'],
  open: { form: 'surround', cut: 'row', snd: 'bossIn' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'pike' }, { t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.2], by: 'sha' }],
    fx: { shape: 'crack', parts: 'ash', motif: ['sha', 'pike', 'inf'], sky: '#4a1a1a' } },
  ride: [{ txt: '업경대: 맞은 적에게 표식 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'sha' }] },
         { txt: '형리가 한가운데로 한 칸 끌어낸다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '지옥불이 남는다 (밟으면 화상)', eff: [{ t: 'hazard', k: 'fire', dur: 6, p: 3, s: 'burn', by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'hit', s: 'poison', v: [8, 10, 12, 15] }, { to: 'pike', k: 'exec', v: [5, 7, 9, 11] }], fl: '사교의 평타는 독을 묻히고, 창병은 지친 적을 놓치지 않는다.' }
});

// 34. 법사 · 해병 · 창병 — 쇄빙선. 법사가 바다를 얼려 거울로 만들고, 창병이 얼음을 찍고, 해병이 뱃머리로 들이받는다. 금이 적에서 적으로 번지며 붙은 것을 모두 깨뜨린다 (해병 말투)
A('mag+mar+pike', {
  name: '쇄빙', names: ['살얼음 깨기', '유빙 들이받기', '쇄빙선 돌진', '빙하째 깨부수기'],
  fl: '악! 얼면 깨고, 깨지면 또 얼린다는 것이다!',
  order: ['mag', 'pike', 'mar'], ph: { mag: 'frost', pike: 'bar', mar: 'landing' },
  say: { mag: '어는점은 책에 나와요', pike: '얼음 찍는 건 교대로', mar: '악! 뱃머리 들이받는다!' },
  shout: ['악! 깨라!', '악! 바다가 언다!', '악! 들이받는다는 것이다!', '악! 대륙째 깨부순다!'],
  open: { form: 'wedge', cut: 'diag', snd: 'ult' },
  fin: { by: 'mar', at: 'boss', area: 'dia', r: [1, 2, 2, 3], time: { k: 'chain', n: 5, gap: 0.15 }, mech: 'detonate',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'mar' }, { t: 'detonate', m: [0.5, 0.55, 0.6, 0.7], by: 'mag', type: 'magic' }, { t: 'status', s: 'slow', dur: 8, by: 'mag' }, { t: 'status', s: 'wet', dur: 8 }],
    fx: { shape: 'mirror', parts: 'snow', motif: ['mag', 'mar', 'pike'], sky: '#cfe3ff' } },
  ride: [{ txt: '깨진 얼음 자리가 서리로 남는다', eff: [{ t: 'hazard', k: 'frost', dur: 5, p: 2, s: 'slow', by: 'mag' }] },
         { txt: '창병이 금 간 적을 꿰뚫는다 (둔화된 적 1.4배)', eff: [{ t: 'dmg', m: 0.5, by: 'pike', vs: 'slow', vx: 1.4 }] },
         { txt: '악! 기합에 얼음이 한꺼번에 운다 (게이지 −30)', eff: [{ t: 'gauge', v: -30, by: 'mar' }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'slow', v: [8, 10, 12, 15] }, { to: 'mar', k: 'boss', v: [4, 6, 8, 10] }], fl: '악! 법사의 평타가 얼리고, 해병은 큰 놈일수록 세게 받는다!' }
});

// 35. 법사 · 신관 · 창병 — 산적 구이. 창병의 창이 꼬치가 되고, 신관이 숯불을 피우고, 법사가 굽는 법을 읽는다. 창병 둘레가 화로가 되어 불똥이 튀고, 쳐들어온 산적이 꼬치 산적이 된다
A('mag+mon+pike', {
  name: '산적구이', names: ['꼬치 굽기', '산적 구이', '숯불 화로진', '천하 제일 산적 구이'],
  fl: '산적이 쳐들어왔다. 오늘 저녁은 산적이다.',
  order: ['mon', 'mag', 'pike'], ph: { mon: 'dawn', mag: 'bolt', pike: 'feast' },
  say: { mon: '숯불을 불태우십시오', mag: '굽는 온도, 책에 나와요', pike: '꼬치는 교대로 뒤집는다' },
  shout: ['불 피워라', '꼬치에 꿰어라', '숯불이 달아오른다', '오늘 저녁은 산적이다'],
  open: { form: 'stack', cut: 'mirror', snd: 'ultReady' },
  fin: { by: 'pike', at: 'self', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'pike' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 2, 3], by: 'mon' }, { t: 'buff', s: 'atk', p: [10, 15, 20, 25], dur: 12, to: 'ally', r: 5, by: 'pike' }],
    pulse: [{ t: 'dmg', m: [0.18, 0.22, 0.26, 0.3], by: 'mon', type: 'holy', stat: 'mix' }],
    fx: { shape: 'forge', parts: 'ember', motif: ['pike', 'mon', 'mag'], sky: '#8a3a14' } },
  ride: [{ txt: '연기가 맵다: 박자마다 둔화', pulse: [{ t: 'status', s: 'slow', dur: 2, by: 'mag' }] },
         { txt: '잘 익은 적에게 창병이 1.4배 (화상 적)', eff: [{ t: 'dmg', m: 0.5, by: 'pike', vs: 'burn', vx: 1.4 }] },
         { txt: '기름이 튄다: 박자마다 탄 적을 한 번 더', pulse: [{ t: 'dmg', m: 0.08, by: 'mon', type: 'magic', vs: 'burn', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'dmg', v: [3, 4, 6, 8] }, { to: 'mon', k: 'hit', s: 'burn', v: [8, 10, 12, 15] }], fl: '창병의 꼬치는 날이 서고, 신관의 평타는 불을 붙인다.' }
});

// 36. 해병 · 창병 · 사교 — 황천 나루. 창병의 창이 노가 되고, 해병이 젓고, 사교가 뱃삯을 받는다. 노가 두 번 물을 가르면 적의 게이지가 뱃삯으로 걷힌다 (해병 말투)
A('mar+pike+sha', {
  name: '나루터', names: ['노 젓기', '나루 손님', '황천 뱃사공', '돌아오는 표는 없다'],
  fl: '악! 뱃삯은 선불이라는 것이다!',
  order: ['pike', 'mar', 'sha'], ph: { pike: 'bar', mar: 'anchor', sha: 'veil' },
  say: { pike: '노는 교대 없이 내가', mar: '악! 노 저으라는 것이다!', sha: '건너편이 무덤보다 낫지' },
  shout: ['악! 노 저어라!', '악! 손님 태운다!', '악! 뱃삯은 선불이다!', '악! 돌아오는 배는 없다!'],
  open: { form: 'line', cut: 'diag', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'all', time: { k: 'echo', delay: 1.3, k2: 0.6 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.85], by: 'mar' }, { t: 'steal', v: [20, 25, 30, 35], by: 'sha' }, { t: 'status', s: 'wet', dur: 10 }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'sha', 'pike'], sky: '#14405a' } },
  ride: [{ txt: '악! 뱃전에 매달린 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '뱃삯을 못 낸 적: 체력 절반 아래면 1.5배', eff: [{ t: 'dmg', m: 0.6, by: 'sha', type: 'magic', vs: 'low', vx: 1.5 }] },
         { txt: '악! 황천행: 체력 15% 아래인 적은 건너간다', eff: [{ t: 'exec', p: 0.15, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mar', k: 'drain', v: [2, 3, 4, 5] }], fl: '악! 사교가 손님을 보내면 게이지가 차고, 해병은 준 만큼 낫는다!' }
});
})();
