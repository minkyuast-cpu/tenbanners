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

// 2. 궁병 · 해병 · 기병 — 사략선. 돈은 기병이 대고, 해병이 갈고리로 끌어 붙이고, 갑판의 것을 통째로 빼앗는다 (해병 말투)
A('arc+cav+mar', {
  name: '사략선', names: ['갈고리 걸기', '뱃전 붙이기', '사략 함대 나포', '바다를 저당 잡다'],
  fl: '악! 돈은 기병이, 갈고리는 해병이, 갑판은 궁병이라는 것이다!',
  order: ['arc', 'mar', 'cav'], ph: { arc: 'three', mar: 'anchor', cav: 'debt' },
  say: { arc: '갑판부터 쓸어 둔다', mar: '악! 갈고리 건다는 것이다!', cav: '이 배는 저당 잡혔다' },
  shout: ['악! 갈고리 걸어라!', '악! 뱃전 붙인다!', '악! 함대째 나포라는 것이다!', '악! 바다도 장부에 올린다!'],
  open: { form: 'surround', cut: 'mirror', snd: 'warn' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'steal',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'steal', v: [20, 25, 30, 35], by: 'cav' }],
    fx: { shape: 'wave', parts: 'foam', motif: ['mar', 'cav', 'arc'] } },
  ride: [{ txt: '젖은 적에게 궁병이 한 번 더 쏜다 (1.3배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'wet', vx: 1.3 }] },
         { txt: '전리품을 나눈다: 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'cav' }] },
         { txt: '악! 이자까지 받는다! 게이지를 한 번 더 빼앗는다!', eff: [{ t: 'steal', v: 20, by: 'cav' }] }],
  pas: { mods: [{ to: 'cav', k: 'killg', v: [3, 4, 5, 6] }, { to: 'mar', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }], fl: '악! 해병은 젖은 적에게 세고, 기병이 잡으면 게이지가 찬다!' }
});

// 3. 신관 · 기병 · 궁병 — 봉화. 신관이 불을 올리면 말이 그 불을 나르고, 불화살이 봉우리마다 번져 나간다 (물결)
A('arc+cav+mon', {
  name: '봉화', names: ['불화살 한 촉', '봉화 올리기', '다섯 불 봉화', '남산까지 닿는 불'],
  fl: '불이 오르면 말이 달리고, 말이 서면 화살이 탄다.',
  order: ['mon', 'cav', 'arc'], ph: { mon: 'lamp', cav: 'rush', arc: 'volley' },
  say: { mon: '마음을 불태우십시오', cav: '불 값은 장부에 달게', arc: '하나도 놓치지 마라' },
  shout: ['불을 올려라', '봉화가 오른다', '다섯 불을 다 올려라', '온 나라가 타오른다'],
  open: { form: 'line', cut: 'row', snd: 'ultReady' },
  fin: { by: 'arc', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'wave', gap: 0.18 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'status', s: 'burn', dur: 8, p: [2, 2, 3, 3], by: 'mon' }],
    fx: { shape: 'rain', parts: 'ember', motif: ['arc', 'mon', 'cav'] } },
  ride: [{ txt: '불화살이 꽂힌 칸에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2, by: 'mon' }] },
         { txt: '불탄 적을 기병이 짓밟고 지나간다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'burn', vx: 1.4 }] },
         { txt: '봉화를 본 우리 편 공격 +20%, 게이지 +30', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 8, by: 'mon' }, { t: 'gauge', v: 30, to: 'ally', r: 8, by: 'cav' }] }],
  pas: { mods: [{ to: 'arc', k: 'hit', s: 'burn', v: [6, 8, 10, 12] }, { to: 'all', k: 'open', v: [4, 6, 8, 10], dur: 8 }], fl: '궁병의 화살은 불을 옮기고, 셋은 싸움이 붙으면 달아오른다.' }
});

// 4. 창병 · 궁병 · 기병 — 모루와 망치. 창이 모루로 서고, 화살이 그 위로 몰고, 말발굽이 내리친다. 쇠가 한 번 더 운다 (메아리)
A('arc+cav+pike', {
  name: '모루', names: ['망치질', '모루와 망치', '들판의 대장간', '천 번 담금질'],
  fl: '창이 모루가 되고 말이 망치가 된다. 적은 쇠다.',
  order: ['pike', 'arc', 'cav'], ph: { pike: 'gate', arc: 'three', cav: 'trample' },
  say: { pike: '모루는 교대 없다', arc: '모루 위로 몰아라', cav: '망치 값은 따로 받는다' },
  shout: ['두드려라', '모루 위에 올려라', '불꽃 튀게 두드려라', '쇠가 될 때까지 친다'],
  open: { form: 'surround', cut: 'stack', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'echo', delay: 0.8, k2: 0.6 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cav' }, { t: 'gauge', v: [-20, -25, -30, -35], by: 'pike' }, { t: 'knock', n: 1, by: 'cav' }],
    fx: { shape: 'forge', parts: 'spark', motif: ['pike', 'cav', 'arc'] } },
  ride: [{ txt: '모루에 걸린 적은 발이 묶인다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }] },
         { txt: '창병 곁의 우리 편이 되찌른다 (60%)', eff: [{ t: 'buff', s: 'ctr', p: 60, dur: 12, to: 'ally', r: 2, by: 'pike' }] },
         { txt: '담금질: 둔화된 적에게 궁병이 1.5배로 박는다', eff: [{ t: 'dmg', m: 0.7, by: 'arc', vs: 'slow', vx: 1.5 }] }],
  pas: { mods: [{ to: 'pike', k: 'thorns', v: [6, 8, 10, 12] }, { to: 'cav', k: 'vs', s: 'slow', v: [4, 6, 8, 10] }], fl: '창병을 친 적은 되맞고, 기병은 묶인 적을 더 세게 친다.' }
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
  name: '말뚝', names: ['말뚝 박기', '높이 떨군 말뚝', '창살 소나기', '구름에서 내린 창살'],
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

// 9. 해병 · 궁병 · 법사 — 벼락받이. 해병이 적시고, 궁병이 벼락받이 화살을 꽂고, 법사의 벼락이 젖은 적을 타고 튄다 (해병 말투)
A('arc+mag+mar', {
  name: '벼락받이', names: ['물벼락', '벼락받이 화살', '뇌격 함포', '벼락 맞은 앞바다'],
  fl: '악! 적시고, 꽂고, 떨어뜨린다는 것이다!',
  order: ['mar', 'arc', 'mag'], ph: { mar: 'landing', arc: 'snipe', mag: 'bolt' },
  say: { mar: '악! 물 먹인다는 것이다!', arc: '벼락받이 꽂았다', mag: '전기는 물로 가요' },
  shout: ['악! 물벼락이다!', '악! 벼락받이 꽂아라!', '악! 함포 쏴라! 기합!', '악! 벼락도 해병이라는 것이다!'],
  open: { form: 'scatter', cut: 'burst', snd: 'warn' },
  fin: { by: 'mag', at: 'foe', area: 'dia', r: [1, 2, 2, 2], time: { k: 'chain', n: 5, gap: 0.16 }, mech: 'chain',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'mag', type: 'magic', vs: 'wet', vx: 1.3 }, { t: 'chain', n: [2, 2, 3, 3], r: 3, m: [0.45, 0.55, 0.65, 0.75], by: 'mag', type: 'magic', vs: 'wet', vx: 1.4 }, { t: 'status', s: 'wet', dur: 8, by: 'mar' }],
    fx: { shape: 'sky', parts: 'foam', motif: ['mag', 'mar', 'arc'] } },
  ride: [{ txt: '벼락 맞은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30, by: 'mag' }] },
         { txt: '옮겨 갈 때마다 벼락 표식 (받는 피해 +25%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 25, by: 'arc' }] },
         { txt: '악! 해병이 벼락을 기합으로 받는다! 공격 +25%!', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'wet', v: [4, 6, 8, 10] }, { to: 'mar', k: 'spd', v: [3, 4, 5, 6] }], fl: '악! 법사는 젖은 적에게 세고, 해병은 빠르다는 것이다!' }
});

// 10. 법사 · 창병 · 궁병 — 서리문. 법사가 얼리고 창병이 걸쇠를 걸면, 얼음 벽이 늦게 닫히며 시간째 굳는다 (늦은 폭발)
A('arc+mag+pike', {
  name: '서리문', names: ['서리 걸쇠', '얼음 창살문', '동짓날 긴 밤', '시계가 언 성문'],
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

// 11. 신관 · 창병 · 궁병 — 불나방(횃불 고기잡이). 불을 보고 모여든 것을 바깥부터 안으로 꿴다 (안으로)
A('arc+mon+pike', {
  name: '불나방', names: ['횃불 들기', '물가의 횃불', '불나방 떼', '만선의 밤'],
  fl: '불을 보고 온 것은 돌아가지 못한다.',
  order: ['mon', 'pike', 'arc'], ph: { mon: 'lamp', pike: 'feast', arc: 'snipe' },
  say: { mon: '불은 제가 듭니다', pike: '오는 대로 꿴다. 교대 없이', arc: '큰 놈은 내가 꿴다' },
  shout: ['불을 밝혀라', '불을 보고 온다', '날아들어라, 불나방', '그물 없이 만선이다'],
  open: { form: 'stay', cut: 'row', snd: 'buff' },
  fin: { by: 'pike', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'pike' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }, { t: 'pullc', n: [1, 1, 2, 2] }],
    fx: { shape: 'orbit', parts: 'ember', motif: ['mon', 'pike', 'arc'] } },
  ride: [{ txt: '모여든 적을 궁병이 꿰어 쏜다 (화상에 1.3배)', eff: [{ t: 'dmg', m: 0.6, by: 'arc', vs: 'burn', vx: 1.3 }] },
         { txt: '꿰인 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -35, by: 'pike' }] },
         { txt: '만선이다: 우리 편 모두 조금씩 낫는다', eff: [{ t: 'heal', m: 0.8, to: 'ally', r: 6, by: 'mon' }] }],
  pas: { mods: [{ to: 'pike', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }, { to: 'mon', k: 'rng', v: [0, 0, 1, 1] }], fl: '창병은 불붙은 적에게 세고, 신관은 3단계부터 한 칸 더 닿는다.' }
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

// 17. 사교 · 보병 · 기병 — 저승빚. 무덤에 들어가도 빚은 남는다. 무덤 문이 열리고 망령 기병이 사교에게서 밖으로 쓸고 나간다
A('cav+inf+sha', {
  name: '저승빚', names: ['밀린 빚', '빚쟁이 망령', '유령 기마대', '무덤까지 쫓는 장부'],
  fl: '무덤에 들어가도 빚은 남는다. 받으러 가는 것도 망자다.',
  order: ['sha', 'inf', 'cav'], ph: { sha: 'legion', inf: 'whirl', cav: 'debt' },
  say: { sha: '무덤보다 여기가 낫군', inf: '앞은 산 사람이 선다', cav: '장부에 적힌 이름이다' },
  shout: ['빚을 받으러 왔다', '망자가 문을 두드린다', '말발굽 소리가 없다', '장부는 무덤보다 깊다'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.18 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cav' }, { t: 'summon', type: 'm_lancer', n: [1, 2, 2, 3], dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'gate', parts: 'ash', motif: ['sha', 'cav', 'inf'] } },
  ride: [{ txt: '빚 독촉: 맞은 적의 공격 −20%', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'sha' }] },
         { txt: '보병이 망령 앞에 서서 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }] },
         { txt: '원금과 이자: 체력 절반 아래 적에게 기병이 1.6배', eff: [{ t: 'dmg', m: 0.7, by: 'cav', vs: 'low', vx: 1.6 }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 11] }, { to: 'cav', k: 'drain', v: [3, 4, 5, 6] }], fl: '불려 나온 망령이 더 세고, 기병은 받아 낸 만큼 낫는다.' }
});

// 18. 신관 · 법사 · 기병 — 연금술. 불은 신관이, 비율은 법사가, 값은 기병이. 큰 놈을 화로에 넣고 기다렸다가, 몸에 붙은 것을 모두 금으로 터뜨린다 (늦은 폭발)
A('cav+mag+mon', {
  name: '연금술', names: ['풀무질', '연금 화로', '현자의 돌', '만물 황금 변성'],
  fl: '불은 신관이, 비율은 법사가, 값은 기병이 매긴다.',
  order: ['mon', 'mag', 'cav'], ph: { mon: 'lamp', mag: 'frost', cav: 'debt' },
  say: { mon: '불을 더 지피십시오', mag: '비율은 책에 나와요', cav: '금값으로 쳐 주지' },
  shout: ['불을 지펴라', '화로가 달아오른다', '돌이 금이 된다', '모든 것은 금이다'],
  open: { form: 'surround', cut: 'burst', snd: 'ultReady' },
  fin: { by: 'mag', at: 'boss', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.2 }, mech: 'detonate',
    eff: [{ t: 'detonate', m: [0.6, 0.7, 0.8, 0.9], by: 'mag', type: 'magic' }, { t: 'dmg', m: [1.1, 1.4, 1.7, 2.0], by: 'mon', type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }],
    fx: { shape: 'forge', parts: 'gold', motif: ['mag', 'mon', 'cav'] } },
  ride: [{ txt: '금빛 표식: 맞은 적이 더 아프게 맞는다 (+20%)', eff: [{ t: 'status', s: 'mark', dur: 10, p: 20, by: 'mag' }] },
         { txt: '기병이 금을 거둬 셋의 게이지에 넣는다', eff: [{ t: 'steal', v: 20, by: 'cav' }] },
         { txt: '현자의 돌: 우리 편을 고치고 상태 이상을 걷는다', eff: [{ t: 'heal', m: 1.0, to: 'ally', r: 5, by: 'mon' }, { t: 'cleanse', to: 'ally', r: 5, by: 'mon' }] }],
  pas: { mods: [{ to: 'mag', k: 'vs', s: 'burn', v: [4, 6, 8, 10] }, { to: 'mon', k: 'shd', v: [5, 7, 9, 11] }], fl: '법사는 불탄 적에게 세고, 신관은 싸움 첫머리에 금빛 막을 두른다.' }
});

// 19. 해병 · 사교 · 기병 — 유령선. 바다에 진 빚은 바다에서 갚는다. 닻줄을 당겨 물밑으로 끌어들이고, 물에 빠진 선원이 따라 올라온다 (안으로 · 해병 말투)
A('cav+mar+sha', {
  name: '유령선', names: ['닻줄 끌기', '물밑 선원 소집', '유령선 출항', '심해에서 온 해병대'],
  fl: '악! 바다에 진 빚은 바다에서 갚는다는 것이다!',
  order: ['mar', 'sha', 'cav'], ph: { mar: 'anchor', sha: 'veil', cav: 'rush' },
  say: { mar: '악! 닻 올린다는 것이다!', sha: '물밑도 무덤보다 낫군', cav: '뱃삯은 장부에 있다' },
  shout: ['악! 닻 올려라!', '악! 선원 집합!', '악! 유령선 출항이다!', '악! 바다 밑도 기합이다!'],
  open: { form: 'scatter', cut: 'mirror', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'summon',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10, by: 'mar' }, { t: 'summon', type: 'm_merman', n: [1, 1, 2, 2], dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55], by: 'sha' }],
    fx: { shape: 'tide', parts: 'ink', motif: ['mar', 'sha', 'cav'] } },
  ride: [{ txt: '선원이 젖은 적의 발목을 잡는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'sha' }] },
         { txt: '유령 선원이 생기를 빨아 우리 편을 고친다', eff: [{ t: 'dmg', m: 0.4, by: 'sha', type: 'magic', share: 0.6 }] },
         { txt: '악! 선원이 하나씩 더 올라온다는 것이다!', eff: [{ t: 'summon', type: 'm_merman', n: 1, dur: 16, k: 0.55, by: 'sha' }] }],
  pas: { mods: [{ to: 'sha', k: 'dr', v: [4, 6, 8, 10] }, { to: 'mar', k: 'drain', v: [3, 4, 5, 6] }], fl: '악! 해병은 준 피해만큼 낫고, 사교는 덜 아프다는 것이다!' }
});

// 20. 법사 · 비병 · 승려 — 유성권. 법사가 시간을 늦추고 비병이 승려를 구름 위로 올린다. 느려진 세상에서 혼자 빠른 주먹이 적에서 적으로 옮겨 간다 (튕김)
A('cle+fly+mag', {
  name: '유성권', names: ['구름 밟기', '깃털 경공', '유성권', '멈춘 세상의 일권'],
  fl: '법사가 시간을 늦추면 승려 혼자 빠르다.',
  order: ['mag', 'fly', 'cle'], ph: { mag: 'frost', fly: 'stoop', cle: 'flurry' },
  say: { mag: '시간은 제가 늦출게요', fly: '제일 높은 데로 올려 줄게', cle: '일단 한 대 치고요' },
  shout: ['구름을 밟아라', '깃털처럼 가볍게', '별이 되어 떨어진다', '멈춘 세상에서 혼자 친다'],
  open: { form: 'stack', cut: 'diag', snd: 'swoosh' },
  fin: { by: 'cle', at: 'foe', area: 'dia', r: [1, 2, 2, 3], time: { k: 'chain', n: 6, gap: 0.13 }, mech: 'timeslow',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.3], by: 'cle', stat: 'mix' }, { t: 'status', s: 'slow', dur: [6, 8, 10, 12], by: 'mag' }, { t: 'gauge', v: [-15, -20, -25, -30], by: 'mag' }],
    fx: { shape: 'nova', parts: 'rune', motif: ['cle', 'fly', 'mag'] } },
  ride: [{ txt: '마지막 한 방 뒤 승려의 게이지 +50', eff: [{ t: 'gauge', v: 50, to: 'self', by: 'cle' }] },
         { txt: '느려진 적에게 비병이 내리꽂는다 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'fly', vs: 'slow', vx: 1.4 }] },
         { txt: '멈춘 세상: 셋의 신속 +35% (12초)', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 12, to: 'ally', r: 6, by: 'mag' }] }],
  pas: { mods: [{ to: 'cle', k: 'spd', v: [3, 4, 6, 8] }, { to: 'all', k: 'vs', s: 'slow', v: [3, 4, 6, 8] }], fl: '승려는 빠르고, 셋은 느려진 적을 더 아프게 친다.' }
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
})();
