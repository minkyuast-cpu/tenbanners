// 전민 — 삼합 내용 (라) : 손으로 지은 서른여섯 짝. 틀과 표의 꼴은 src/trio.js 머리말, 집의 말버릇 · 쓰는 법은 src/trio_data_a.js 머리말
//   이 파일의 짝 (36): arc+cav+fly · arc+cav+mar · arc+cav+mon · arc+cav+pike · arc+cle+inf · arc+cle+sha · arc+fly+pike · arc+inf+mon · arc+mag+mar
//                      arc+mag+pike · arc+mon+pike · cav+cle+inf · cav+cle+mar · cav+fly+mag · cav+fly+pike · cav+inf+mon · cav+inf+sha · cav+mag+mon
//                      cav+mar+sha · cle+fly+mag · cle+fly+sha · cle+mag+mar · cle+mag+sha · cle+mar+pike · cle+pike+sha · fly+inf+mag · fly+inf+mon
//                      fly+inf+pike · fly+mag+sha · fly+mon+sha · inf+mar+mon · inf+mar+sha · inf+mon+pike · mag+mar+mon · mag+pike+sha · mar+mon+sha
//   끝수의 꼴 · 박자는 (SHAPES 차례 + TIMES 차례) % 3 = 2 인 칸만 쓴다 (세 사람이 나눠 쓰는 칸). 꼴은 저마다 두 번, 수(mech)는 스물둘을 모두 한 번 이상.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;

// 1. 비병 · 기병 · 궁병 — 매사냥. 매가 높은 데서 짚고, 말이 몰고, 화살이 끝낸다. 매는 짐승에서 짐승으로 옮겨 가며 하나씩 잡아 간다 (튕김)
A('arc+cav+fly', {
  name: '매사냥', names: ['매 부르기', '보라매 띄우기', '해동청 내리꽂기', '천 리 밖 시치미'],
  fl: '매가 짚고, 말이 몰고, 화살이 끝낸다. 시치미는 그다음.',
  order: ['fly', 'cav', 'arc'], ph: { fly: 'stoop', cav: 'rush', arc: 'snipe' },
  say: { fly: '높은 데서 다 보여', cav: '몰이값은 장부에', arc: '실망시키지 마라' },
  shout: ['매를 띄워라', '보라매가 짚었다', '해동청이 내리꽂힌다', '시치미는 떼고 간다'],
  open: { form: 'wedge', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'arc', at: 'foe', area: 'multi', n: [3, 3, 4, 4], time: { k: 'chain', n: 4, gap: 0.22 }, mech: 'execute',
    eff: [{ t: 'status', s: 'mark', dur: 10, p: [15, 20, 20, 25], by: 'fly' }, { t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'arc' }, { t: 'exec', p: [0.12, 0.14, 0.17, 0.2], by: 'arc' }],
    fx: { shape: 'chase', parts: 'feather', motif: ['fly', 'arc', 'cav'] } },
  ride: [{ txt: '매가 짚은 적은 달아나지 못한다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'fly' }] },
         { txt: '기병이 쫓아가 들이받는다 (표식에 1.4배)', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'mark', vx: 1.4 }] },
         { txt: '매가 돌아온다: 셋의 게이지 +35와 신속', eff: [{ t: 'gauge', v: 35, to: 'ally', r: 6, by: 'fly' }, { t: 'buff', s: 'quick', p: 25, dur: 10, to: 'ally', r: 6, by: 'fly' }] }],
  pas: { mods: [{ to: 'fly', k: 'hit', s: 'mark', v: [8, 10, 12, 15] }, { to: 'arc', k: 'vs', s: 'mark', v: [3, 5, 7, 9] }], fl: '비병의 평타가 표식을 남기고, 궁병은 표식 난 적을 더 아프게 쏜다.' }
});

// 2. 궁병 · 해병 · 기병 — 보물선 인양. 궁병이 줄 달린 화살을 박고, 해병이 끌어 올리고, 기병이 건진 것을 장부에 올린다. 남의 게이지까지 건진다 (해병 말투)
A('arc+cav+mar', {
  name: '인양단', names: ['줄 달린 화살', '보물선 인양', '침몰 함대 인양', '용궁 금고 털기'],
  fl: '악! 가라앉은 금은 먼저 끌어 올리는 쪽이 임자라는 것이다!',
  order: ['arc', 'mar', 'cav'], ph: { arc: 'three', mar: 'anchor', cav: 'debt' },
  say: { arc: '줄 달린 화살이다', mar: '악! 끌어 올린다는 것이다!', cav: '올라온 금은 내 장부로' },
  shout: ['악! 줄 걸었다!', '악! 끌어 올려라!', '악! 함대째 인양이다!', '악! 용궁 금고라는 것이다!'],
  open: { form: 'surround', cut: 'mirror', snd: 'warn' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'steal', v: [20, 25, 30, 35], by: 'cav' }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'cav', 'arc'] } },
  ride: [{ txt: '물 먹은 적에게 궁병이 한 번 더 쏜다 (1.3배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'wet', vx: 1.3 }] },
         { txt: '끌어 올린 금으로 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'cav' }] },
         { txt: '악! 용궁 금고다! 게이지를 한 번 더 빼앗는다!', eff: [{ t: 'steal', v: 20, by: 'cav' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mar', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병은 물 먹은 적에게 세고, 기병은 잡을 때마다 게이지가 찬다!' }
});

// 3. 신관 · 기병 · 궁병 — 쥐불놀이. 정월 대보름 밤. 신관이 불을 붙이고, 기병이 논두렁을 달리고, 궁병이 불씨를 흩뿌린다. 불은 들판을 따라 밖으로 번진다 (물결)
A('arc+cav+mon', {
  name: '쥐불', names: ['쥐불 돌리기', '쥐불놀이', '대보름 들불', '달집태우기'],
  fl: '정월 대보름 밤, 논두렁을 태우면 한 해가 깨끗하다.',
  order: ['mon', 'cav', 'arc'], ph: { mon: 'lamp', cav: 'rush', arc: 'volley' },
  say: { mon: '마음을 불태우십시오', cav: '논두렁 따라 달린다', arc: '불씨 하나도 흘리지 마라' },
  shout: ['불을 돌려라', '쥐불이 번진다', '들불을 놓아라', '달집이 탄다'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'wave', gap: 0.18 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'rain', parts: 'ember', motif: ['arc', 'mon', 'cav'] } },
  ride: [{ txt: '불씨가 떨어진 칸에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] },
         { txt: '불탄 적을 기병이 논두렁 따라 짓밟는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'burn', vx: 1.4 }] },
         { txt: '달집이 타오르면 우리 편 공격 +20%, 게이지 +30', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 8, by: 'mon' }, { t: 'gauge', v: 30, to: 'ally', r: 8, by: 'cav' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'all', k: 'open', v: [4, 6, 8, 10], dur: 8 }], fl: '궁병의 화살이 쥐불을 옮기고, 셋은 싸움 첫머리에 달아오른다.' }
});

// 4. 창병 · 궁병 · 기병 — 말판 놀이(도 개 걸 모). 궁병이 가락을 던지고, 기병이 말이 되어 달리고, 창병이 판을 지킨다. 잡은 말은 집으로 돌려보내고, 잡으면 한 번 더 (메아리)
A('arc+cav+pike', {
  name: '말판', names: ['도 개 걸', '말판 위의 말', '모다, 한 번 더', '넉 동 다 났다'],
  fl: '모가 나오면 한 번 더. 남의 말을 잡아도 한 번 더.',
  order: ['pike', 'arc', 'cav'], ph: { pike: 'gate', arc: 'three', cav: 'trample' },
  say: { pike: '판은 내가 지킨다. 교대 없다', arc: '가락 넷, 던진다', cav: '말은 내가 탄다' },
  shout: ['던져라', '도 개 걸 모!', '모다! 한 번 더!', '넉 동 다 났다!'],
  open: { form: 'surround', cut: 'stack', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'echo', delay: 0.8, k2: 0.6 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cav' }, { t: 'gauge', v: [-20, -25, -30, -35], by: 'pike' }, { t: 'knock', n: 1, by: 'cav' }],
    fx: { shape: 'forge', parts: 'leaf', motif: ['cav', 'arc', 'pike'] } },
  ride: [{ txt: '말을 업는다: 맞은 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '판지기: 창병 곁의 우리 편이 되찌른다 (60%)', eff: [{ t: 'buff', s: 'ctr', p: 60, dur: 12, to: 'ally', r: 2, by: 'pike' }] },
         { txt: '모: 묶인 적에게 궁병이 1.5배로 한 번 더', eff: [{ t: 'dmg', m: 0.7, by: 'arc', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cav', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '창병을 건드린 적은 되맞고, 기병은 묶인 말을 잘 잡는다.' }
});

// 5. 보병 · 승려 · 궁병 — 미끼. 맞아 주는 둘이 적을 끌어모으고, 몰려든 자리에 화살이 몇 번이고 떨어진다 (남는 자리)
A('arc+cle+inf', {
  name: '미끼', names: ['맞아 주기', '두 겹 미끼', '얻어맞는 성채', '맞을수록 단단한 과녁'],
  fl: '둘이 맞고 하나가 쏜다. 누가 맞을지는 정해져 있다.',
  order: ['inf', 'cle', 'arc'], ph: { inf: 'wall', cle: 'stance', arc: 'volley' },
  say: { inf: '앞은 내가 선다', cle: '일단 한 대 맞고요', arc: '실망시키지 마라' },
  shout: ['이쪽이다', '때려 봐라, 여기다', '얼마든지 때려라', '다 맞고 다 돌려준다'],
  open: { form: 'stack', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'arc', at: 'team', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'taunt',
    eff: [{ t: 'taunt', to: 'foe', r: 4, dur: [5, 6, 7, 8], by: 'inf' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 3, by: 'cle' }, { t: 'dmg', m: [0.8, 1.0, 1.2, 1.4], by: 'arc' }],
    pulse: [{ t: 'dmg', m: [0.3, 0.35, 0.4, 0.45], by: 'arc' }],
    fx: { shape: 'nova', parts: 'dust', motif: ['inf', 'cle', 'arc'] } },
  ride: [{ txt: '몰려든 적에게 표식 (받는 피해 +20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'arc' }] },
         { txt: '맞은 만큼 되친다: 둘레 우리 편 반격 80%', eff: [{ t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'ally', r: 3, by: 'cle' }] },
         { txt: '박자마다 승려가 둘레 우리 편을 고친다', pulse: [{ t: 'aura', r: 2, m: 0.4, to: 'ally', by: 'cle' }] }],
  pas: { mods: [{ to: 'inf', k: 'dr', v: [4, 6, 8, 10] }, { to: 'arc', k: 'crit', v: [3, 4, 6, 8] }], fl: '보병은 덜 아프고, 궁병은 몰려든 적의 급소를 노린다.' }
});

// 6. 사교 · 승려 · 궁병 — 천수(千手). 센주의 이름대로 천 개의 손. 손은 사교가 무덤에서 빌려 오고, 손마다 활을 쥔다. 연꽃처럼 피며 여섯 번 몰아친다
A('arc+cle+sha', {
  name: '천수', names: ['합장', '백 개의 손', '천 개의 활', '천수관음'],
  fl: '천 개의 손에 천 개의 활. 손은 사교가 빌려 왔다.',
  order: ['sha', 'cle', 'arc'], ph: { sha: 'legion', cle: 'flurry', arc: 'three' },
  say: { sha: '손이 모자라면 빌려 오지', cle: '손은 많을수록 좋지요', arc: '천 번 쏴도 한 번처럼' },
  shout: ['손을 모아라', '백 개의 손이 친다', '천 개의 활이 핀다', '천 개의 손, 천 개의 화살'],
  open: { form: 'stay', cut: 'burst', snd: 'star' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'many', n: 6, gap: 0.14 }, mech: 'burst',
    eff: [{ t: 'dmg', m: [0.55, 0.65, 0.78, 0.9], by: 'all' }, { t: 'gauge', v: [-15, -20, -25, -30], by: 'cle' }],
    fx: { shape: 'bloom', parts: 'ash', motif: ['cle', 'sha', 'arc'] } },
  ride: [{ txt: '손마다 표식을 찍는다 (받는 피해 +15%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 15, by: 'arc' }] },
         { txt: '해골 손 둘이 땅에서 일어나 싸운다', eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 14, k: 0.4, by: 'sha' }] },
         { txt: '천수관음: 천 개의 손이 우리 편 상처를 쓸어 준다', eff: [{ t: 'aura', r: 4, m: 1.0, by: 'cle' }] }],
  pas: { mods: [{ to: 'cle', k: 'crit', v: [4, 6, 8, 10] }, { to: 'kin', k: 'kin', v: [4, 6, 8, 10] }], fl: '승려는 더 자주 치명타, 일어선 해골 손도 더 세다.' }
});

// 7. 비병 · 창병 · 궁병 — 하늘 말뚝. 비병이 창을 높이 싣고 올라가 떨군다. 창은 말뚝이 되어 둘레에 박히고, 그 안은 감옥이다
A('arc+fly+pike', {
  name: '말뚝', names: ['말뚝 떨구기', '높이 던진 말뚝', '창살 소나기', '구름에서 내린 창살'],
  fl: '높은 데서 떨군 창은 땅에 박혀 빗장이 된다.',
  order: ['fly', 'pike', 'arc'], ph: { fly: 'gale', pike: 'bar', arc: 'volley' },
  say: { fly: '높은 데서 떨군다', pike: '빗장은 위에서도 걸린다', arc: '창살 사이로 쏜다' },
  shout: ['박아라', '위에서 박아라', '창살이 쏟아진다', '구름이 감옥이 된다'],
  open: { form: 'scatter', cut: 'stack', snd: 'phase' },
  fin: { by: 'pike', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'many', n: 3, gap: 0.25 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'pike' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14], by: 'pike' }, { t: 'gauge', v: -25, by: 'pike' }],
    fx: { shape: 'pillar', parts: 'leaf', motif: ['pike', 'fly', 'arc'] } },
  ride: [{ txt: '갇힌 적을 궁병이 창살 사이로 쏜다 (둔화에 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'slow', vx: 1.4 }] },
         { txt: '창살이 조여 와 적을 안으로 한 칸 모은다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '창살 감옥: 갇힌 적의 공격 −25% (12초)', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 12, by: 'pike' }] }],
  pas: { mods: [{ to: 'fly', k: 'spd', v: [3, 4, 5, 6] }, { to: 'arc', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '비병은 발이 빠르고, 궁병은 묶인 적을 더 아프게 쏜다.' }
});

// 8. 신관 · 보병 · 궁병 — 눈부심. 신관이 띄운 해를 보병의 방패가 받아 되비추고, 빛줄기가 끝에서 안으로 조여 오며 과녁을 새긴다
A('arc+inf+mon', {
  name: '눈부심', names: ['방패 반짝', '햇살 되비추기', '정오의 방패', '두 번 뜨는 해'],
  fl: '해는 신관이 띄우고, 방패가 돌리고, 화살이 따라간다.',
  order: ['mon', 'inf', 'arc'], ph: { mon: 'dawn', inf: 'wall', arc: 'snipe' },
  say: { mon: '해 뜹니다. 눈 감으십시오', inf: '빛은 내가 돌린다', arc: '빛 끝에 선 놈부터' },
  shout: ['눈부셔라', '빛을 돌려라', '정오가 방패에 앉았다', '해가 둘이다'],
  open: { form: 'line', cut: 'diag', snd: 'star' },
  fin: { by: 'arc', at: 'foe', area: 'line', r: [2, 3, 3, 4], time: { k: 'implode', gap: 0.15 }, mech: 'mark',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'arc' }, { t: 'status', s: 'mark', dur: 12, p: [20, 22, 25, 30], by: 'mon' }, { t: 'buff', s: 'atk', p: [-10, -15, -15, -20], dur: 10, by: 'inf' }],
    fx: { shape: 'line', parts: 'spark', motif: ['mon', 'inf', 'arc'] } },
  ride: [{ txt: '눈이 부신 적은 게이지가 깎인다', eff: [{ t: 'gauge', v: -30, by: 'mon' }] },
         { txt: '빛에 그을린 적은 화상을 입는다', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '두 번째 해: 표식 난 적에게 신관이 신성 1.5배', eff: [{ t: 'dmg', m: 0.7, by: 'mon', type: 'holy', vs: 'mark', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mon', k: 'hit', s: 'mark', v: [6, 8, 10, 12] }, { to: 'all', k: 'dr', v: [2, 3, 4, 5] }], fl: '신관의 평타가 빛 자국을 남기고, 눈부신 적에게 셋은 덜 맞는다.' }
});

// 9. 해병 · 궁병 · 법사 — 굴비 엮기. 해병이 잡고, 궁병이 아가미를 꿰고, 법사가 소금을 친다. 줄은 젖은 적에서 젖은 적으로 이어진다 (튕김 · 해병 말투)
A('arc+mag+mar', {
  name: '굴비', names: ['한 두름', '굴비 엮기', '영광 굴비', '임금님 수라상 굴비'],
  fl: '악! 잡고, 꿰고, 말린다는 것이다! 열 마리씩 한 줄로!',
  order: ['mar', 'arc', 'mag'], ph: { mar: 'landing', arc: 'snipe', mag: 'bolt' },
  say: { mar: '악! 잡았다는 것이다!', arc: '아가미로 꿴다', mag: '소금은 책대로 쳐요' },
  shout: ['악! 한 두름이다!', '악! 줄줄이 엮어라!', '악! 영광이라는 것이다!', '악! 수라상에 올린다!'],
  open: { form: 'scatter', cut: 'burst', snd: 'warn' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [1, 2, 2, 2], time: { k: 'chain', n: 5, gap: 0.16 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }, { t: 'chain', n: [2, 2, 3, 3], r: 3, m: [0.45, 0.55, 0.65, 0.75], by: 'mag', type: 'magic', vs: 'wet', vx: 1.4 }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }],
    fx: { shape: 'sky', parts: 'foam', motif: ['mag', 'mar', 'arc'] } },
  ride: [{ txt: '엮인 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '엮일 때마다 표식 (받는 피해 +25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'arc' }] },
         { txt: '악! 수라상에 올렸다! 우리 편 공격 +25%!', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }, { to: 'mar', k: 'spd', v: [3, 4, 5, 6] }], fl: '악! 법사는 물 먹은 적에게 세고, 해병은 손이 빠르다는 것이다!' }
});

// 10. 법사 · 창병 · 궁병 — 서리문. 법사가 얼리고 창병이 걸쇠를 걸면, 얼음 벽이 늦게 닫히며 시간째 굳는다 (늦은 폭발)
A('arc+mag+pike', {
  name: '서리문', names: ['서리 걸쇠', '얼음 문짝', '동짓날 긴 밤', '시계가 언 성문'],
  fl: '얼리고, 걸고, 쏜다. 얼음이 녹을 땐 다 끝나 있다.',
  order: ['mag', 'pike', 'arc'], ph: { mag: 'frost', pike: 'gate', arc: 'three' },
  say: { mag: '책에 나와요. 영하 사십 도', pike: '녹기 전엔 안 열린다', arc: '언 과녁은 안 빗나간다' },
  shout: ['얼려라', '창살이 언다', '긴 밤이 온다', '시간째 얼려라'],
  open: { form: 'line', cut: 'mirror', snd: 'phase' },
  fin: { by: 'mag', at: 'foe', area: 'wall', r: [1, 2, 2, 3], time: { k: 'delay', delay: 1.1 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'mag', type: 'magic', vs: 'slow', vx: 1.3 }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14], by: 'mag' }, { t: 'gauge', v: [-30, -35, -40, -45], by: 'mag' }],
    fx: { shape: 'wall', parts: 'snow', motif: ['mag', 'pike', 'arc'] } },
  ride: [{ txt: '언 자리에 서리가 남는다 (밟으면 둔화)', eff: [{ t: 'hazard', k: 'frost', dur: 5, p: 2, s: 'slow', by: 'mag' }] },
         { txt: '창살 앞의 우리 편 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'pike' }] },
         { txt: '얼어붙은 적을 궁병이 1.5배로 깨뜨린다', eff: [{ t: 'dmg', m: 0.8, by: 'arc', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'mag', k: 'hit', s: 'slow', v: [10, 12, 15, 18] }, { to: 'pike', k: 'dr', v: [3, 5, 6, 8] }], fl: '법사의 평타가 얼리고, 창병은 덜 아프다.' }
});

// 11. 신관 · 창병 · 궁병 — 강강술래. 보름달 아래 손잡고 돌며 원을 좁힌다. 바깥부터 안으로, 원 안에 든 것은 못 나간다 (안으로)
A('arc+mon+pike', {
  name: '강강술래', names: ['손에 손잡고', '보름달 원무', '원 좁히기', '바다를 속인 강강술래'],
  fl: '손잡고 돌며 원을 좁힌다. 안에 든 것은 못 나간다.',
  order: ['mon', 'pike', 'arc'], ph: { mon: 'lamp', pike: 'feast', arc: 'snipe' },
  say: { mon: '불을 들고 도십시오', pike: '돌아가며 교대한다', arc: '원 안의 큰 놈부터' },
  shout: ['손을 잡아라', '강강술래', '원을 좁혀라', '달도 같이 돈다'],
  open: { form: 'stay', cut: 'row', snd: 'buff' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'pike' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }, { t: 'pullc', n: [1, 1, 2, 2] }],
    fx: { shape: 'orbit', parts: 'ember', motif: ['mon', 'pike', 'arc'] } },
  ride: [{ txt: '원 안에 든 적을 궁병이 쏜다 (화상에 1.3배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'burn', vx: 1.3 }] },
         { txt: '원에 갇힌 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -35, by: 'pike' }] },
         { txt: '보름달: 우리 편 모두 조금씩 낫는다', eff: [{ t: 'heal', m: 0.8, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }, { to: 'mon', k: 'rng', v: [0, 0, 1, 1] }], fl: '창병은 불붙은 적에게 세고, 신관은 3단계부터 원 밖까지 닿는다.' }
});

// 12. 기병 · 보병 · 승려 — 라니스터 보험. 기병이 손님을 끌어오고(가입 권유), 보병과 승려가 맞아 주고, 맞은 만큼 보호막(보험금)이 나온다
A('cav+cle+inf', {
  name: '보험', names: ['가입 권유', '종신 계약', '철갑 보증서', '라니스터 무한 보장'],
  fl: '맞으면 보험금이 나온다. 약관은 기병만 읽었다.',
  order: ['cav', 'inf', 'cle'], ph: { cav: 'debt', inf: 'wall', cle: 'stance' },
  say: { cav: '서명만 하시면 됩니다', inf: '보장은 내가 선다', cle: '맞고 나서 청구해요' },
  shout: ['가입하시죠', '도장 찍으셨습니다', '보장 범위를 넓혀라', '라니스터는 보험금을 준다'],
  open: { form: 'wedge', cut: 'stack', snd: 'buff' },
  fin: { by: 'inf', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.1, 1.3, 1.6, 1.9], by: 'cav' }, { t: 'taunt', to: 'foe', r: 3, dur: 5, by: 'inf' }, { t: 'buff', s: 'shd', m: [1.0, 1.2, 1.4, 1.6], stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }],
    fx: { shape: 'wave', parts: 'gold', motif: ['cav', 'inf', 'cle'] } },
  ride: [{ txt: '특약: 셋이 6초 동안 쓰러지지 않는다', eff: [{ t: 'guard', dur: 6 }] },
         { txt: '보험금 지급: 우리 편 행동 게이지 +35', eff: [{ t: 'gauge', v: 35, to: 'ally', r: 5, by: 'cav' }] },
         { txt: '무한 보장: 가장 다친 우리 편에게 큰 보호막', eff: [{ t: 'ward', r: 6, m: 2.0, by: 'cle' }] }],
  pas: { mods: [{ to: 'inf', k: 'guard', v: [1, 1, 1, 1] }, { to: 'cav', k: 'gain', v: [4, 6, 8, 10] }], fl: '보병은 싸움마다 한 번 버티고, 삼합 게이지가 빨리 찬다.' }
});
// 13. 해병 · 승려 · 기병 — 차력단. 해병이 기합을 넣고, 승려가 땅을 가르고, 기병은 입장료를 받는다. 한 방에 십자로 갈라진다 (해병 말투)
A('cav+cle+mar', {
  name: '차력단', names: ['벽돌 격파', '차력 시범', '철근 휘기', '맨손 투석기'],
  fl: '악! 깨는 건 승려, 기합은 해병, 입장료는 기병이라는 것이다!',
  order: ['mar', 'cle', 'cav'], ph: { mar: 'warcry', cle: 'palm', cav: 'trample' },
  say: { mar: '악! 기합 넣는다는 것이다!', cle: '일단 한 장 깨고요', cav: '입장료는 선불이다' },
  shout: ['악! 격파!', '악! 시범 들어간다!', '악! 철근도 굽는다는 것이다!', '악! 사람을 던진다는 것이다!'],
  open: { form: 'stack', cut: 'burst', snd: 'ult' },
  fin: { by: 'cle', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'one' }, mech: 'burst',
    eff: [{ t: 'dmg', m: [1.8, 2.2, 2.6, 3.1], by: 'cle', stat: 'mix' }, { t: 'knockc', n: [1, 1, 2, 2] }],
    fx: { shape: 'crack', parts: 'dust', motif: ['cle', 'mar', 'cav'] } },
  ride: [{ txt: '악! 구경하던 적의 게이지를 깎는다!', eff: [{ t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '갈라진 틈을 말발굽이 짓밟는다 (절반 아래 1.5배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'low', vx: 1.5 }] },
         { txt: '악! 한 번 더! 우리 편 신속 +30%!', eff: [{ t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'cle', k: 'open', v: [6, 9, 12, 15], dur: 8 }, { to: 'cav', k: 'exec', v: [5, 7, 9, 11] }], fl: '악! 승려는 첫 격파가 세고, 기병은 다 된 적을 놓치지 않는다!' }
});

// 14. 법사 · 비병 · 기병 — 혜성. 법사가 별을 떨구면 비병이 꼬리를 잡고, 기병이 불타는 꼬리를 타고 큰 놈에게 달려간다 (쓸기)
A('cav+fly+mag', {
  name: '혜성', names: ['꼬리별', '꼬리별 달리기', '혜성 기수', '일흔여섯 해 만의 질주'],
  fl: '별이 떨어지면 기병은 그 꼬리를 타고 달린다.',
  order: ['mag', 'fly', 'cav'], ph: { mag: 'meteor', fly: 'gale', cav: 'rush' },
  say: { mag: '별길 계산 끝났어요', fly: '꼬리는 높은 데서 잡아', cav: '별값은 나중에 치른다' },
  shout: ['꼬리를 잡아라', '별을 타고 달려라', '혜성이 지나간다', '일흔여섯 해를 기다렸다'],
  open: { form: 'wedge', cut: 'row', snd: 'star' },
  fin: { by: 'cav', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.14 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cav', type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mag' }],
    fx: { shape: 'sky', parts: 'spark', motif: ['mag', 'cav', 'fly'] } },
  ride: [{ txt: '꼬리에 휩쓸린 적을 옆으로 밀어낸다', eff: [{ t: 'knock', n: 1, by: 'cav' }] },
         { txt: '불탄 적에게 비병이 내리꽂는다 (화상에 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'burn', vx: 1.4 }] },
         { txt: '별이 터진다: 걸린 상태마다 피해가 터진다', eff: [{ t: 'detonate', m: 0.5, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'cav', k: 'boss', v: [4, 6, 8, 10] }, { to: 'fly', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }], fl: '기병은 보스에게 더 세고, 비병은 불탄 적을 더 아프게 친다.' }
});

// 15. 기병 · 비병 · 창병 — 파발. 프레이의 교대를 이어달리기로. 말에서 날개로, 날개에서 창으로 넘기고, 마지막에 창병이 적과 자리를 바꾼다
A('cav+fly+pike', {
  name: '파발', names: ['교대 신호', '파발 이어달리기', '역참 삼교대', '팔도 파발 총교대'],
  fl: '말에서 날개로, 날개에서 창으로. 교대!',
  order: ['cav', 'fly', 'pike'], ph: { cav: 'rush', fly: 'canopy', pike: 'bar' },
  say: { cav: '여기까지가 내 구간이다', fly: '바통은 위에서 받아', pike: '교대한다. 네 자리 내놔' },
  shout: ['교대!', '바통 넘긴다', '삼교대 들어간다', '팔도가 쉬지 않는다'],
  open: { form: 'line', cut: 'row', snd: 'swoosh' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'pike' }, { t: 'gauge', v: [25, 30, 35, 40], to: 'ally', r: 6, by: 'cav' }, { t: 'swap', by: 'pike' }],
    fx: { shape: 'cross', parts: 'dust', motif: ['pike', 'cav', 'fly'] } },
  ride: [{ txt: '바꾼 자리에서 창병이 둘레 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 2, dur: 5, by: 'pike' }] },
         { txt: '바통을 받은 우리 편 신속 +25%', eff: [{ t: 'buff', s: 'quick', p: 25, dur: 12, to: 'ally', r: 6, by: 'fly' }] },
         { txt: '총교대: 기병도 적 하나와 자리를 바꿔 끼어든다', eff: [{ t: 'swap', by: 'cav' }] }],
  pas: { mods: [{ to: 'all', k: 'spd', v: [2, 3, 4, 5] }, { to: 'pike', k: 'near', v: [5, 7, 9, 12] }], fl: '셋은 조금 빠르고, 창병은 곁에 동료가 있으면 덜 아프다.' }
});

// 16. 보병 · 신관 · 기병 — 개선 행렬. 이긴 뒤에 하는 행진을 먼저 한다. 초롱을 든 행렬이 한 줄로 네 걸음 지나가며 우리 편의 탈을 걷는다
A('cav+inf+mon', {
  name: '개선', names: ['초롱 행렬', '개선 행진', '꽃비 내리는 길', '이기기도 전에 개선식'],
  fl: '행진은 이긴 뒤에 한다. 이 셋은 먼저 한다.',
  order: ['inf', 'mon', 'cav'], ph: { inf: 'ram', mon: 'lantern', cav: 'trample' },
  say: { inf: '앞은 내가 선다', mon: '행렬 앞에 불을 밝힙니다', cav: '꽃값은 장부에' },
  shout: ['길을 비켜라', '개선이다', '꽃을 뿌려라', '이긴 걸로 치자'],
  open: { form: 'wedge', cut: 'tri', snd: 'buff' },
  fin: { by: 'mon', at: 'foe', area: 'line', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.22 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'cav', type: 'holy', stat: 'atk' }, { t: 'buff', s: 'atk', p: [-15, -20, -20, -25], dur: 10, by: 'mon' }, { t: 'cleanse', to: 'ally', r: [4, 5, 5, 6], by: 'mon' }],
    fx: { shape: 'line', parts: 'petal', motif: ['mon', 'inf', 'cav'] } },
  ride: [{ txt: '행렬이 지나간 우리 편 방어 +20%', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '꽃비: 신관 둘레 우리 편을 고친다', eff: [{ t: 'aura', r: 4, m: 1.0, by: 'mon' }] },
         { txt: '구경 온 적도 행렬을 따라온다 (도발 8초)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 8, by: 'inf' }] }],
  pas: { mods: [{ to: 'all', k: 'heal', v: [3, 5, 6, 8] }, { to: 'inf', k: 'purge', v: [12, 10, 8, 6] }], fl: '셋은 더 잘 낫고, 보병은 몸에 붙은 것을 때마다 털어 낸다.' }
});

// 17. 사교 · 보병 · 기병 — 유령 회전목마. 사교가 태엽을 감으면 목마가 문을 박차고 나와 사교에게서 밖으로 돈다. 음악은 멈추지 않는다
A('cav+inf+sha', {
  name: '회전목마', names: ['태엽 감기', '한밤의 목마', '유령 놀이공원', '밤새 도는 회전목마'],
  fl: '사교가 태엽을 감으면 목마가 달려 나온다. 내리는 문은 없다.',
  order: ['sha', 'inf', 'cav'], ph: { sha: 'legion', inf: 'whirl', cav: 'trample' },
  say: { sha: '무덤보다 여기가 낫군', inf: '줄 서라. 앞은 내가 선다', cav: '목마도 말은 말이다' },
  shout: ['태엽을 감아라', '목마가 깨어난다', '음악이 멈추지 않는다', '한 바퀴 더, 영원히'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.18 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cav' }, { t: 'summon', type: 'm_lancer', n: [1, 2, 2, 3], dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'gate', parts: 'gold', motif: ['sha', 'cav', 'inf'] } },
  ride: [{ txt: '어지러운 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '보병이 목마 앞에 서서 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }] },
         { txt: '한 바퀴 더: 체력 절반 아래 적에게 기병이 1.6배', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'low', vx: 1.6 }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 11] }, { to: 'cav', k: 'drain', v: [3, 4, 5, 6] }], fl: '깨어난 목마가 더 세고, 기병은 친 만큼 낫는다.' }
});

// 18. 신관 · 법사 · 기병 — 가마터. 큰 놈을 가마에 넣고 불을 땐다. 기다렸다가 꺼내면 몸에 붙은 것이 모두 금이 가며 터진다 (늦은 폭발). 재벌구이는 기병의 말장난
A('cav+mag+mon', {
  name: '가마터', names: ['장작 넣기', '초벌구이', '재벌구이', '천하제일 비색'],
  fl: '불은 신관이, 유약은 법사가, 값은 기병이 매긴다.',
  order: ['mon', 'mag', 'cav'], ph: { mon: 'lamp', mag: 'frost', cav: 'debt' },
  say: { mon: '불을 더 지피십시오', mag: '유약 비율은 책에 나와요', cav: '값은 내가 매긴다' },
  shout: ['불을 때라', '가마가 달아오른다', '두 번 굽는다', '천하제일이다'],
  open: { form: 'surround', cut: 'burst', snd: 'ultReady' },
  fin: { by: 'mag', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.2 }, mech: 'detonate',
    eff: [{ t: 'detonate', m: [0.6, 0.7, 0.8, 0.9], by: 'mag', type: 'magic' }, { t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }],
    fx: { shape: 'forge', parts: 'ember', motif: ['mon', 'mag', 'cav'] } },
  ride: [{ txt: '구운 자국: 맞은 적이 더 아프게 맞는다 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mag' }] },
         { txt: '기병이 값을 받아 셋의 게이지에 넣는다', eff: [{ t: 'steal', v: 20, by: 'cav' }] },
         { txt: '비색: 우리 편을 고치고 상태 이상을 걷는다', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 5, by: 'mon' }, { t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }, { to: 'mon', k: 'shd', v: [5, 7, 9, 11] }], fl: '법사는 불탄 적에게 세고, 신관은 싸움 첫머리에 유약 같은 막을 두른다.' }
});

// 19. 해병 · 사교 · 기병 — 인어 계약. 기병이 금화를 바다에 던지고 사교가 계약서를 쓰면, 인어들이 올라와 적을 물밑으로 끌어당긴다 (안으로 · 해병 말투)
A('cav+mar+sha', {
  name: '인어단', names: ['금화 한 닢', '물밑 거래', '인어 용병단', '해저 왕국과의 동맹'],
  fl: '악! 금화 한 닢이면 인어도 해병이 된다는 것이다!',
  order: ['mar', 'sha', 'cav'], ph: { mar: 'anchor', sha: 'veil', cav: 'debt' },
  say: { mar: '악! 계약 성립이라는 것이다!', sha: '물밑도 무덤보다 낫군', cav: '금화는 바다에 던졌다' },
  shout: ['악! 금화 던져라!', '악! 거래 성사다!', '악! 인어 용병 출동!', '악! 바다 밑도 우리 편이다!'],
  open: { form: 'scatter', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'summon', type: 'm_merman', n: [1, 1, 2, 2], dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'tide', parts: 'foam', motif: ['mar', 'sha', 'cav'] } },
  ride: [{ txt: '인어가 젖은 적의 발목을 잡는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }] },
         { txt: '인어의 노래가 생기를 빨아 우리 편을 고친다', eff: [{ t: 'dmg', m: 0.4, by: 'sha', type: 'magic', share: 0.6 }] },
         { txt: '악! 인어가 하나씩 더 올라온다는 것이다!', eff: [{ t: 'summon', type: 'm_merman', n: 1, dur: 16, k: 0.55, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'dr', v: [4, 6, 8, 10] }, { to: 'mar', k: 'drain', v: [3, 4, 5, 6] }], fl: '악! 해병은 준 피해만큼 낫고, 사교는 덜 아프다는 것이다!' }
});

// 20. 법사 · 비병 · 승려 — 축지법. 법사가 시간을 늦추고 비병이 발밑에 바람을 깔면, 승려가 땅을 접어 적에서 적으로 건너뛴다 (튕김)
A('cle+fly+mag', {
  name: '축지법', names: ['한 걸음 접기', '땅 접어 걷기', '천 리 축지', '땅을 접은 한나절'],
  fl: '법사가 시간을 늦추고 승려가 땅을 접는다. 거리는 없다.',
  order: ['mag', 'fly', 'cle'], ph: { mag: 'frost', fly: 'gale', cle: 'flurry' },
  say: { mag: '시간은 제가 늦출게요', fly: '바람은 발밑에 깔아 줄게', cle: '한 걸음이면 되고요' },
  shout: ['땅을 접어라', '한 걸음에 셋', '천 리가 한 걸음', '땅이 접혔다'],
  open: { form: 'stack', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'chain', n: 6, gap: 0.13 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'cle', stat: 'mix' }, { t: 'status', s: 'slow', dur: [6, 8, 10, 12], by: 'mag' }, { t: 'gauge', v: [-15, -20, -25, -30], by: 'mag' }],
    fx: { shape: 'nova', parts: 'rune', motif: ['cle', 'fly', 'mag'] } },
  ride: [{ txt: '마지막 걸음 뒤 승려의 게이지 +50', eff: [{ t: 'gauge', v: 50, to: 'self', by: 'cle' }] },
         { txt: '느려진 적에게 비병이 바람을 꽂는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'slow', vx: 1.4 }] },
         { txt: '한나절: 셋의 신속 +35% (12초)', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 12, to: 'ally', r: 6, by: 'mag' }] }],
  pas: { mods: [{ to: 'cle', k: 'spd', v: [3, 4, 6, 8] }, { to: 'all', k: 'vs', s: 'slow', v: [3, 4, 6, 8] }], fl: '승려는 발이 빠르고, 셋은 느려진 적을 더 아프게 친다.' }
});

// 21. 승려 · 사교 · 비병 — 천장(天葬). 땅에 묻지 않고 하늘에 맡긴다. 맴도는 날개가 사교에게서 밖으로 쓸며 넋과 생기를 거둔다
A('cle+fly+sha', {
  name: '천장', names: ['맴돌기', '독수리 공양', '천장 의식', '구천에 올린 넋'],
  fl: '땅에 묻지 않는다. 하늘이 데려간다.',
  order: ['cle', 'sha', 'fly'], ph: { cle: 'stance', sha: 'supper', fly: 'gale' },
  say: { cle: '경 한 줄 외고요', sha: '무덤보다 하늘이 낫군', fly: '구름 위까지 모신다' },
  shout: ['돌아라', '날개가 거둔다', '하늘이 데려간다', '구천까지 올려라'],
  open: { form: 'scatter', cut: 'tri', snd: 'swoosh' },
  fin: { by: 'sha', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'sha', type: 'magic', share: [0.4, 0.5, 0.6, 0.7] }, { t: 'dmg', m: [0.4, 0.5, 0.6, 0.7], by: 'fly', drain: 0.5 }],
    fx: { shape: 'spiral', parts: 'feather', motif: ['fly', 'sha', 'cle'] } },
  ride: [{ txt: '넋이 빠진 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '승려가 경을 외며 둘레 우리 편을 고친다', eff: [{ t: 'aura', r: 3, m: 1.0, by: 'cle' }] },
         { txt: '구천: 체력 15% 아래의 적은 넋을 거둔다', eff: [{ t: 'exec', p: 0.15, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'drain', v: [3, 4, 5, 6] }, { to: 'all', k: 'exec', v: [4, 6, 8, 10] }], fl: '비병은 준 피해만큼 낫고, 셋은 다 된 적을 놓치지 않는다.' }
});

// 22. 법사 · 해병 · 승려 — 폭포 수련. 법사가 물을 하늘에서 쏟고, 해병이 기합으로 버티고, 승려는 맞으며 씻긴다. 물기둥이 바깥에서 안으로 조여 온다 (안으로 · 해병 말투)
A('cle+mag+mar', {
  name: '폭포', names: ['찬물 한 바가지', '폭포 수련', '천 길 폭포', '거꾸로 선 폭포'],
  fl: '악! 맞으면서 씻는다는 것이다! 수련은 원래 그렇다!',
  order: ['mag', 'mar', 'cle'], ph: { mag: 'meteor', mar: 'warcry', cle: 'stance' },
  say: { mag: '물은 위에서 떨어져요', mar: '악! 찬물 샤워라는 것이다!', cle: '일단 한 대 맞고요' },
  shout: ['악! 찬물이다!', '악! 폭포 밑으로!', '악! 천 길을 버틴다!', '악! 폭포가 거꾸로 선다!'],
  open: { form: 'stack', cut: 'tri', snd: 'buff' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.17 }, mech: 'purge',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'mag', type: 'magic' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'cleanse', to: 'ally', r: 5, by: 'cle' }, { t: 'aura', r: 3, m: [0.5, 0.6, 0.7, 0.8], by: 'cle' }],
    fx: { shape: 'pillar', parts: 'foam', motif: ['mag', 'mar', 'cle'] } },
  ride: [{ txt: '물을 맞은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30, by: 'mar' }] },
         { txt: '수련한 셋의 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'cle' }] },
         { txt: '악! 거꾸로 선 폭포가 적을 밀어 올린다!', eff: [{ t: 'knockc', n: 2 }] }],
  pas: { mods: [{ to: 'cle', k: 'regen', v: [1, 1.5, 2, 2.5] }, { to: 'mar', k: 'purge', v: [12, 10, 8, 6] }], fl: '악! 승려는 조금씩 낫고, 해병은 몸에 붙은 것을 씻어 낸다!' }
});

// 23. 법사 · 사교 · 승려 — 금서. 열면 안 되는 책을 셋이서 연다. 책장(문)이 열린 자리는 한동안 봉인진이다: 안의 적은 깎이고 약해진다 (남는 자리)
A('cle+mag+sha', {
  name: '금서', names: ['책갈피 꽂기', '금서 열람', '제한 구역 봉인진', '아무도 못 읽는 책'],
  fl: '열면 안 되는 책은 셋이서 연다. 덮는 건 승려다.',
  order: ['mag', 'sha', 'cle'], ph: { mag: 'bolt', sha: 'veil', cle: 'palm' },
  say: { mag: '제한 구역 책이에요', sha: '책장에서 무덤 냄새가', cle: '덮는 건 제가 하죠' },
  shout: ['책을 펴라', '금서를 읽어라', '봉인이 선다', '이 장은 아무도 못 읽는다'],
  open: { form: 'surround', cut: 'mirror', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'mag', type: 'magic' }, { t: 'buff', s: 'def', p: [-15, -20, -20, -25], dur: 10, by: 'sha' }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'sha', type: 'magic' }, { t: 'gauge', v: -10, by: 'cle' }],
    fx: { shape: 'gate', parts: 'rune', motif: ['mag', 'sha', 'cle'] } },
  ride: [{ txt: '봉인 안의 적은 중독된다', eff: [{ t: 'status', s: 'poison', dur: 8, p: 2, by: 'sha' }] },
         { txt: '책장이 넘어갈 때마다 주문이 곁의 적에게 옮겨 간다', pulse: [{ t: 'chain', n: 2, r: 3, m: 0.3, by: 'mag', type: 'magic' }] },
         { txt: '마지막 장: 셋의 공격 +20%, 상태 이상을 걷는다', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 5, by: 'cle' }, { t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] }],
  pas: { mods: [{ to: 'mag', k: 'crit', v: [4, 6, 8, 10] }, { to: 'sha', k: 'hit', s: 'poison', v: [8, 10, 12, 15] }], fl: '법사는 더 자주 치명타, 사교의 평타는 중독을 건다.' }
});

// 24. 창병 · 해병 · 승려 — 불침번. 「누구냐!」 외치는 수하가 메아리로 한 번 더 울린다. 다가온 적은 초소 벽에 붙들린다 (메아리 · 해병 말투)
A('cle+mar+pike', {
  name: '불침번', names: ['수하', '암구호', '철야 초소', '잠 안 자는 초소'],
  fl: '악! 졸면 맞는다는 것이다! 승려는 원래 맞는다!',
  order: ['pike', 'mar', 'cle'], ph: { pike: 'gate', mar: 'warcry', cle: 'stance' },
  say: { pike: '근무 교대 없다', mar: '악! 누구냐! 암구호!', cle: '명상 중이었어요' },
  shout: ['악! 누구냐!', '악! 암구호 대라!', '악! 철야라는 것이다!', '악! 이 초소는 안 잔다!'],
  open: { form: 'line', cut: 'stack', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'echo', delay: 1.2, k2: 0.6 }, mech: 'taunt',
    eff: [{ t: 'taunt', to: 'foe', r: 4, dur: [5, 6, 7, 8], by: 'mar' }, { t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'pike' }, { t: 'buff', s: 'ctr', p: [50, 60, 70, 80], dur: 10, to: 'ally', r: 3, by: 'cle' }],
    fx: { shape: 'wall', parts: 'dust', motif: ['pike', 'mar', 'cle'] } },
  ride: [{ txt: '악! 수하에 걸린 적은 표식이다! (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mar' }] },
         { txt: '졸던 승려가 깬다: 둘레 우리 편을 고친다', eff: [{ t: 'aura', r: 3, m: 0.9, by: 'cle' }] },
         { txt: '악! 침입자는 빗장에 걸린다! (둔화, 게이지 −40)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -40, by: 'pike' }] }],
  pas: { mods: [{ to: 'cle', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'mar', k: 'near', v: [4, 6, 8, 10] }], fl: '악! 승려를 친 적은 되맞고, 해병은 동료 곁에서 버틴다!' }
});
// 25. 승려 · 창병 · 사교 — 바둑. 창병이 활로를 막아 끌어모으면, 숨이 다한 돌(체력 낮은 적)은 판에서 들어낸다. 사교는 사석을 모은다 (끌고 내려침)
A('cle+pike+sha', {
  name: '바둑', names: ['단수', '축으로 몰기', '대마 잡기', '신의 한 수'],
  fl: '활로를 막으면 돌은 들어낸다. 사교는 사석을 모은다.',
  order: ['cle', 'pike', 'sha'], ph: { cle: 'palm', pike: 'bar', sha: 'supper' },
  say: { cle: '한 수 두고요', pike: '활로는 내가 막는다', sha: '죽은 돌은 내가 거둔다' },
  shout: ['단수!', '축이다', '대마도 죽는다', '신의 한 수'],
  open: { form: 'line', cut: 'row', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.5 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'sha', type: 'magic' }, { t: 'exec', p: [0.12, 0.14, 0.16, 0.2], by: 'sha' }],
    fx: { shape: 'bloom', parts: 'ink', motif: ['sha', 'cle', 'pike'] } },
  ride: [{ txt: '활로가 막힌 적은 둔화', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '정석대로: 우리 편 상태 이상이 걷힌다', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'cle' }] },
         { txt: '집이 생긴다: 둘레 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.0, dur: 14, to: 'ally', r: 4, by: 'cle' }] }],
  pas: { mods: [{ to: 'pike', k: 'exec', v: [5, 7, 9, 11] }, { to: 'cle', k: 'heal', v: [4, 6, 8, 10] }], fl: '창병은 숨이 다한 적을 놓치지 않고, 승려는 더 잘 낫는다.' }
});

// 26. 법사 · 보병 · 비병 — 도미노. 법사가 줄을 세우고, 보병이 첫 패를 밀고, 넘어진 것이 다음을 넘어뜨린다. 끝까지 가면 한 번 더 무너진다 (메아리)
A('fly+inf+mag', {
  name: '도미노', names: ['첫 패 밀기', '하나가 넘어지면', '줄줄이 넘어뜨리기', '끝까지 넘어가는 패'],
  fl: '첫 놈만 밀면 된다. 나머지는 알아서 넘어진다.',
  order: ['mag', 'inf', 'fly'], ph: { mag: 'bolt', inf: 'ram', fly: 'stoop' },
  say: { mag: '넘어지는 순서는 책에 나와요', inf: '첫 패는 내가 민다', fly: '위에서 톡 건드릴게' },
  shout: ['밀어라', '하나가 넘어지면', '줄줄이 넘어간다', '세상 끝까지 넘어간다'],
  open: { form: 'stay', cut: 'burst', snd: 'swoosh' },
  fin: { by: 'inf', at: 'foe', area: 'dia', r: [1, 2, 2, 2], time: { k: 'echo', delay: 1.1, k2: 0.6 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'inf' }, { t: 'chain', n: [1, 1, 2, 2], r: 3, m: [0.4, 0.5, 0.6, 0.7], by: 'mag', type: 'magic' }, { t: 'gauge', v: -15, by: 'inf' }],
    fx: { shape: 'mirror', parts: 'dust', motif: ['inf', 'mag', 'fly'] } },
  ride: [{ txt: '넘어진 패가 맞은 적을 한 칸 민다', eff: [{ t: 'knock', n: 1, by: 'inf' }] },
         { txt: '셋은 넘어지지 않는다: 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '마지막 패: 맞은 적에게 표식 (+25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'mag' }] }],
  pas: { mods: [{ to: 'inf', k: 'crit', v: [4, 6, 8, 10] }, { to: 'mag', k: 'spd', v: [3, 4, 5, 6] }], fl: '보병의 첫 밀기는 자주 급소에 들고, 법사는 손이 빠르다.' }
});

// 27. 신관 · 보병 · 비병 — 응원단. 신관이 목청을 돋우고, 보병이 앞줄에 서고, 비병이 꽃가루를 뿌린다. 함성이 맴도는 동안 우리 편 발이 빠르고 적은 기가 꺾인다 (남는 자리)
A('fly+inf+mon', {
  name: '응원단', names: ['박수 세 번', '응원가', '파도타기 응원', '온 판이 일어선 응원'],
  fl: '목이 쉬도록 외치면 발이 빨라진다. 신관이 제일 크다.',
  order: ['mon', 'inf', 'fly'], ph: { mon: 'lantern', inf: 'wall', fly: 'canopy' },
  say: { mon: '마음을 불태우십시오', inf: '응원은 앞줄부터다', fly: '꽃가루는 위에서 뿌린다' },
  shout: ['박수!', '목청을 높여라', '파도를 타라', '온 판이 일어선다'],
  open: { form: 'stay', cut: 'stack', snd: 'buff' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'field', dur: 6, gap: 1.5 }, mech: 'haste',
    eff: [{ t: 'buff', s: 'quick', p: [20, 25, 30, 35], dur: 12, to: 'ally', r: 6, by: 'mon' }, { t: 'gauge', v: [20, 25, 30, 35], to: 'ally', r: 6, by: 'fly' }, { t: 'dmg', m: [0.8, 1.0, 1.2, 1.4], by: 'mon', type: 'holy' }],
    pulse: [{ t: 'dmg', m: [0.2, 0.25, 0.3, 0.35], by: 'mon', type: 'holy' }, { t: 'gauge', v: -6, by: 'inf' }],
    fx: { shape: 'spiral', parts: 'petal', motif: ['mon', 'fly', 'inf'] } },
  ride: [{ txt: '응원이 이어지는 동안 우리 편 게이지가 박자마다 +8', pulse: [{ t: 'gauge', v: 8, to: 'ally', r: 5, by: 'fly' }] },
         { txt: '보병이 앞줄에서 버틴다: 우리 편 방어 +20%', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '온 판이 일어선다: 기가 꺾인 적에게 표식', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'fly' }] }],
  pas: { mods: [{ to: 'all', k: 'gain', v: [4, 6, 8, 10] }, { to: 'mon', k: 'heal', v: [5, 7, 9, 11] }], fl: '응원 덕에 삼합 게이지가 빨리 차고, 신관은 더 잘 낫는다.' }
});

// 28. 보병 · 창병 · 비병 — 성가퀴. 성벽 위에서 싸운다. 돌 떨굴 자리는 플레이어가 고르고, 붉게 예고된 칸에 낙석이 떨어져 적을 흩는다 (칸 고르기 · 늦은 폭발)
A('fly+inf+pike', {
  name: '성가퀴', names: ['돌 굴리기', '사다리 걷어차기', '성가퀴 낙석', '함락을 모르는 성'],
  fl: '성벽 위에서는 높은 쪽이 이긴다. 셋은 다 높다.',
  order: ['inf', 'pike', 'fly'], ph: { inf: 'wall', pike: 'bar', fly: 'gale' },
  say: { inf: '앞은 내가 선다', pike: '사다리는 교대로 민다', fly: '높은 데는 내 자리야' },
  shout: ['돌 굴려라', '사다리를 차라', '성가퀴에서 쏟아라', '이 성은 높다'],
  open: { form: 'line', cut: 'row', snd: 'warn' },
  fin: { by: 'fly', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.0 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.6, 1.9, 2.3, 2.7], by: 'fly' }, { t: 'gauge', v: -25, by: 'pike' }, { t: 'knockc', n: [1, 2, 2, 2] }],
    fx: { shape: 'rain', parts: 'dust', motif: ['fly', 'inf', 'pike'] } },
  ride: [{ txt: '돌에 깔린 적은 둔화', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'fly' }] },
         { txt: '밀려난 적을 보병이 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'inf' }] },
         { txt: '창병이 성벽 앞에서 되찌른다 (붙어 때린 적 70%)', eff: [{ t: 'buff', s: 'ctr', p: 70, dur: 12, to: 'ally', r: 3, by: 'pike' }] }],
  pas: { mods: [{ to: 'fly', k: 'open', v: [5, 8, 10, 12], dur: 10 }, { to: 'inf', k: 'dr', v: [3, 5, 6, 8] }], fl: '비병은 싸움이 붙은 첫 10초가 매섭고, 보병은 덜 아프다.' }
});

// 29. 법사 · 비병 · 사교 — 일식. 법사가 계산한 그 시각에 해가 가려진다 (늦은 폭발). 그늘이 내린 자리에서 셋의 그림자가 일어선다
A('fly+mag+sha', {
  name: '일식', names: ['해 가리기', '한낮의 그늘', '개기 일식', '해가 진 정오'],
  fl: '해를 가리면 그림자가 선다. 셋의 그림자도.',
  order: ['mag', 'fly', 'sha'], ph: { mag: 'meteor', fly: 'canopy', sha: 'veil' },
  say: { mag: '오늘 정오예요. 책에 나와요', fly: '해 앞까지 올라간다', sha: '그늘이 무덤보다 낫군' },
  shout: ['해를 가려라', '그늘이 내린다', '해가 사라진다', '정오에 밤이 온다'],
  open: { form: 'scatter', cut: 'mirror', snd: 'phase' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.4 }, mech: 'clone',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'sha', type: 'magic' }, { t: 'buff', s: 'atk', p: [-10, -15, -15, -20], dur: 10, by: 'sha' }, { t: 'clone', n: 1, dur: [8, 10, 12, 14], k: [0.35, 0.4, 0.45, 0.5] }],
    fx: { shape: 'eclipse', parts: 'ink', motif: ['sha', 'mag', 'fly'] } },
  ride: [{ txt: '그늘 속 적은 중독된다', eff: [{ t: 'status', s: 'poison', dur: 8, p: 2, by: 'sha' }] },
         { txt: '그늘에서 비병이 내리꽂는다 (중독에 1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'poison', vx: 1.4 }] },
         { txt: '해가 진 자리에 어둠이 고인다 (밟으면 다친다)', eff: [{ t: 'hazard', k: 'dark', dur: 5, p: 3, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'crit', v: [3, 5, 6, 8] }, { to: 'sha', k: 'vs', s: 'poison', v: [4, 6, 8, 10] }], fl: '비병은 그늘에서 급소를 노리고, 사교는 중독된 적에게 세다.' }
});

// 30. 신관 · 사교 · 비병 — 술래잡기. 불이 꺼지면 둘레 적이 모두 한데 끌려오고, 불이 켜지면 비병과 자리가 바뀐 적이 술래가 되어 있다
A('fly+mon+sha', {
  name: '술래잡기', names: ['꼭꼭 숨어라', '술래 정하기', '귀신 술래', '술래는 영영 너다'],
  fl: '잡히면 술래가 바뀐다. 이번 술래는 적이다.',
  order: ['mon', 'sha', 'fly'], ph: { mon: 'lamp', sha: 'veil', fly: 'stoop' },
  say: { mon: '불 끄면 숨는 겁니다', sha: '숨는 건 망자가 잘하지', fly: '나는 술래 안 해' },
  shout: ['모여라', '숨어라', '찾았다!', '이제 네가 술래다'],
  open: { form: 'surround', cut: 'diag', snd: 'warn' },
  fin: { by: 'fly', at: 'foe', area: 'all', time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.0, 1.25, 1.5, 1.75], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 6, p: 2, by: 'mon' }, { t: 'swap', by: 'fly' }],
    fx: { shape: 'orbit', parts: 'spark', motif: ['mon', 'sha', 'fly'] } },
  ride: [{ txt: '술래가 된 적은 헤맨다 (공격 −20%)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '술래는 비병만 쫓는다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'fly' }] },
         { txt: '술래 벌칙: 적의 게이지를 빼앗아 나눈다', eff: [{ t: 'steal', v: 20, by: 'sha' }] }],
  pas: { mods: [{ to: 'fly', k: 'killg', v: [3, 4, 5, 6] }, { to: 'all', k: 'vs', s: 'curse', v: [3, 5, 7, 9] }], fl: '비병이 잡을 때마다 게이지가 차고, 셋은 헤매는(약해진) 적을 더 친다.' }
});

// 31. 보병 · 신관 · 해병 — 성게 방진. 셋이 등을 맞대고 가시를 세운다. 달려든 적은 네 번 쏘이고 밖으로 튕겨 나간다 (잔매 · 해병 말투)
A('inf+mar+mon', {
  name: '성게', names: ['가시 세우기', '성게 방진', '물속 고슴도치', '건드리면 따끔하다'],
  fl: '악! 셋이 등을 맞대고 가시를 세운다는 것이다!',
  order: ['inf', 'mon', 'mar'], ph: { inf: 'wall', mon: 'lantern', mar: 'warcry' },
  say: { inf: '등은 맡긴다. 앞은 내가 선다', mon: '가시 끝에 불을 붙입니다', mar: '악! 등 맞대라!' },
  shout: ['악! 가시 세워!', '악! 성게 방진!', '악! 건드리지 마라!', '악! 만지면 따끔하다는 것이다!'],
  open: { form: 'stack', cut: 'row', snd: 'bossIn' },
  fin: { by: 'inf', at: 'self', area: 'dia', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'reflect',
    eff: [{ t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'mar' }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }, { t: 'buff', s: 'ctr', p: [60, 70, 80, 90], dur: 12, to: 'ally', r: 3, by: 'inf' }, { t: 'knockc', n: 1 }],
    fx: { shape: 'tide', parts: 'spark', motif: ['inf', 'mar', 'mon'] } },
  ride: [{ txt: '가시 끝의 불빛: 우리 편 방어 +20%', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 4, by: 'mon' }] },
         { txt: '악! 따끔한 만큼 기합! 우리 편 게이지 +30!', eff: [{ t: 'gauge', v: 30, to: 'ally', r: 5, by: 'mar' }] },
         { txt: '악! 가시가 튀어 나간다! 두 칸 더 밀어낸다!', eff: [{ t: 'knockc', n: 2 }] }],
  pas: { mods: [{ to: 'all', k: 'near', v: [3, 4, 5, 7] }, { to: 'mar', k: 'shd', v: [5, 7, 9, 11] }], fl: '악! 셋이 등을 맞대면 덜 아프고, 해병은 첫머리에 보호막을 두른다!' }
});

// 32. 사교 · 보병 · 해병 — 살아 있다. 보병이 수술대를 붙들고 해병이 발전기를 돌리면, 땅이 갈라지며 번개가 떨어지고 쓰러져 가던 우리 편이 벌떡 선다 (해병 말투)
A('inf+mar+sha', {
  name: '살아났다', names: ['전기 충격', '한밤의 수술대', '천둥 치는 실험실', '살아 있다, 살아 있어'],
  fl: '악! 발전기는 해병이 돌리고, 수술은 사교가 한다는 것이다!',
  order: ['sha', 'inf', 'mar'], ph: { sha: 'supper', inf: 'wall', mar: 'warcry' },
  say: { sha: '무덤보다 여기가 낫군', inf: '수술대는 내가 붙든다', mar: '악! 발전기 돌린다는 것이다!' },
  shout: ['악! 전기 넣어라!', '악! 한 번 더 충격!', '악! 천둥을 받아라!', '악! 살아 있다는 것이다!'],
  open: { form: 'stack', cut: 'tri', snd: 'ultReady' },
  fin: { by: 'sha', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'revive', p: [0.3, 0.35, 0.4, 0.45], m: [1.4, 1.8, 2.2, 2.6], f: [0.1, 0.12, 0.15, 0.18], by: 'sha' }, { t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar' }, { t: 'buff', s: 'atk', p: [15, 20, 25, 30], dur: 12, to: 'ally', r: 5, by: 'mar' }],
    fx: { shape: 'crack', parts: 'spark', motif: ['sha', 'mar', 'inf'] } },
  ride: [{ txt: '악! 깨어난 이를 보병이 지킨다! (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }] },
         { txt: '악! 남은 전기가 적을 지진다! (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'sha' }] },
         { txt: '악! 꿰맨 몸은 안 쓰러진다! 셋이 8초 버틴다!', eff: [{ t: 'guard', dur: 8 }] }],
  pas: { mods: [{ to: 'mar', k: 'guard', v: [1, 1, 1, 1] }, { to: 'all', k: 'regen', v: [0.5, 1, 1.5, 2] }], fl: '악! 해병은 싸움마다 한 번 다시 일어서고, 셋은 조금씩 낫는다!' }
});

// 33. 창병 · 보병 · 신관 — 성역. 창병이 빗장을 걸고, 보병이 문 앞에 서고, 신관이 십자로 불을 놓는다. 그 안은 한동안 성소다 (남는 자리)
A('inf+mon+pike', {
  name: '성역', names: ['문단속', '불 밝힌 성소', '십자 성역', '꺼지지 않는 성소'],
  fl: '빗장 안은 성소다. 들어온 것은 탄다.',
  order: ['pike', 'inf', 'mon'], ph: { pike: 'gate', inf: 'ram', mon: 'dawn' },
  say: { pike: '오늘 밤 근무는 나다', inf: '문 앞은 내가 선다', mon: '마음을 불태우십시오' },
  shout: ['문을 걸어라', '성소에 불을 켜라', '십자가 타오른다', '이 안은 밤이 없다'],
  open: { form: 'surround', cut: 'row', snd: 'buff' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'field', dur: 6, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mon', type: 'holy' }, { t: 'buff', s: 'def', p: [15, 20, 25, 30], dur: 10, to: 'ally', r: 4, by: 'inf' }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'mon', type: 'holy' }, { t: 'aura', r: 3, m: [0.25, 0.3, 0.35, 0.4], to: 'ally', by: 'mon' }],
    fx: { shape: 'cross', parts: 'ember', motif: ['mon', 'pike', 'inf'] } },
  ride: [{ txt: '성역에 들어선 적은 박자마다 둔화', pulse: [{ t: 'status', s: 'slow', dur: 3, by: 'pike' }] },
         { txt: '성소의 불: 맞은 적에게 화상', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '꺼지지 않는 성소: 박자마다 우리 편 상태 이상을 걷는다', pulse: [{ t: 'cleanse', to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'pike', k: 'shd', v: [5, 7, 9, 11] }, { to: 'mon', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '창병은 싸움이 붙으면 보호막을 두르고, 신관은 조금씩 낫는다.' }
});

// 34. 법사 · 신관 · 해병 — 화공선. 적벽의 밤. 해병이 민 불배가 배에서 배로 옮겨 붙으며, 몸에 붙은 것을 다 터뜨린다 (튕김 · 해병 말투)
A('mag+mar+mon', {
  name: '화공선', names: ['불쏘시개', '화공선', '적벽의 밤', '동남풍 불바다'],
  fl: '악! 바람은 법사가, 불은 신관이, 배는 해병이 민다!',
  order: ['mag', 'mon', 'mar'], ph: { mag: 'meteor', mon: 'lamp', mar: 'landing' },
  say: { mag: '바람이 바뀌어요. 책에 나와요', mon: '마음과 배를 불태우십시오', mar: '악! 불배 돌격이라는 것이다!' },
  shout: ['악! 불붙여라!', '악! 화공선 띄워라!', '악! 적벽이 탄다!', '악! 동남풍이 분다는 것이다!'],
  open: { form: 'wedge', cut: 'diag', snd: 'ult' },
  fin: { by: 'mar', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'chain', n: 5, gap: 0.2 }, mech: 'detonate',
    eff: [{ t: 'detonate', m: [0.55, 0.65, 0.75, 0.85], by: 'mag', type: 'magic' }, { t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'chase', parts: 'ember', motif: ['mar', 'mon', 'mag'] } },
  ride: [{ txt: '연기에 갇힌 적은 게이지가 깎인다', eff: [{ t: 'gauge', v: -35, by: 'mag' }] },
         { txt: '악! 불길을 뚫고 나온다! 우리 편 공격 +20%!', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 6, by: 'mar' }] },
         { txt: '악! 동남풍이다! 지나간 자리가 불바다다!', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] }],
  pas: { mods: [{ to: 'mar', k: 'hit', s: 'burn', v: [8, 10, 12, 15] }, { to: 'mag', k: 'boss', v: [4, 6, 8, 10] }], fl: '악! 해병의 평타가 불을 붙이고, 법사는 큰 배(보스)에 세다!' }
});

// 35. 창병 · 법사 · 사교 — 거미줄. 창병이 줄을 걸고, 법사가 서리를 입히고, 사교가 독을 바른다. 둘레에 한 번에 줄이 쳐지고 걸린 것은 가운데로 당겨진다
A('mag+pike+sha', {
  name: '거미줄', names: ['실 뽑기', '끈끈한 실', '독거미 둥지', '하늘까지 친 거미줄'],
  fl: '줄은 창병이 걸고, 서리는 법사가, 독은 사교가 바른다.',
  order: ['pike', 'mag', 'sha'], ph: { pike: 'bar', mag: 'frost', sha: 'veil' },
  say: { pike: '줄은 빗장처럼 건다', mag: '서리 낀 줄은 안 끊겨요', sha: '둥지가 무덤보다 낫군' },
  shout: ['줄을 쳐라', '걸렸다', '둥지로 끌어라', '하늘까지 거미줄이다'],
  open: { form: 'surround', cut: 'stack', snd: 'bossIn' },
  fin: { by: 'pike', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'one' }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.6, 1.9, 2.3, 2.7], by: 'pike' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14], by: 'mag' }, { t: 'pullc', n: 1 }],
    fx: { shape: 'eclipse', parts: 'ink', motif: ['sha', 'pike', 'mag'] } },
  ride: [{ txt: '걸린 적은 독에 중독된다', eff: [{ t: 'status', s: 'poison', dur: 8, p: 2, by: 'sha' }] },
         { txt: '거미가 줄을 당겨 한 칸 더 모은다', eff: [{ t: 'pullc', n: 1 }] },
         { txt: '하늘까지 친 줄: 둔화된 적에게 법사가 1.5배', eff: [{ t: 'dmg', m: 0.8, by: 'mag', type: 'magic', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'sha', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }, { to: 'mag', k: 'dr', v: [3, 5, 6, 8] }], fl: '사교는 줄에 걸린(둔화된) 적에게 세고, 법사는 덜 아프다.' }
});

// 36. 신관 · 해병 · 사교 — 해파리. 신관의 불빛을 머금은 해파리 떼가 물결처럼 퍼지며 쏘고, 쏜 생기를 우리 편에게 실어 온다 (물결 · 해병 말투)
A('mar+mon+sha', {
  name: '해파리', names: ['해파리 한 마리', '해파리 떼', '빛나는 물결', '밤바다가 통째로 쏜다'],
  fl: '악! 물결 따라 퍼지며 쏘고, 쏜 만큼 가져온다는 것이다!',
  order: ['mon', 'mar', 'sha'], ph: { mon: 'lantern', mar: 'landing', sha: 'supper' },
  say: { mon: '불빛은 해파리가 듭니다', mar: '악! 해파리 주의!', sha: '물속도 무덤보다 낫군' },
  shout: ['악! 해파리다!', '악! 떼로 온다!', '악! 물결이 빛난다!', '악! 바다가 통째로 쏜다!'],
  open: { form: 'stay', cut: 'mirror', snd: 'star' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'wave', gap: 0.2 }, mech: 'drain',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'sha', type: 'magic', share: [0.3, 0.35, 0.4, 0.45] }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }, { t: 'mend', r: 6, m: [0.6, 0.7, 0.8, 1.0], by: 'mon' }],
    fx: { shape: 'mirror', parts: 'foam', motif: ['mon', 'sha', 'mar'] } },
  ride: [{ txt: '쏘인 적은 화끈거린다 (화상)', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '악! 빛나는 물결이 우리 편 상태 이상을 거둔다!', eff: [{ t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] },
         { txt: '밤바다: 쓰러져 가는 우리 편을 일으킨다', eff: [{ t: 'revive', p: 0.3, m: 1.4, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'drain', v: [3, 4, 5, 6] }, { to: 'mar', k: 'regen', v: [1, 1.5, 2, 2.5] }], fl: '악! 신관은 쏜 만큼 낫고, 해병은 조금씩 낫는다!' }
});
})();
