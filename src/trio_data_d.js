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
  fin: { by: 'arc', at: 'foe', area: 'line', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.15 }, mech: 'mark',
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
})();
