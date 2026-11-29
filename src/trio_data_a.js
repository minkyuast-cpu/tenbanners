// 전민 — 삼합 내용 (가) : 손으로 지은 열두 짝. 틀과 표의 꼴은 src/trio.js 머리말. 다음 묶음은 trio_data_b · _c · _d (build.js ORDER 에 이미 있다 · 없으면 건너뛴다)
//   이 파일의 짝 (12): arc+inf+pike · cav+fly+mar · cle+mag+mon · mag+mar+sha · cav+fly+inf · arc+mar+pike
//                      cle+mon+sha · arc+fly+mag · cav+mon+pike · cle+inf+sha · cle+inf+mar · cav+pike+sha
//   열두 짝은 끝수의 꼴(shape) · 수(mech)가 모두 다르고, 박자(time)는 many · echo 만 두 번씩, 삼합 효과의 꼴도 모두 다르다. 남은 값은 DS.trioTable() 의 unused 줄.
//   가문의 말버릇: 보병 로저스 「앞은 내가 선다」 · 기병 라니스터 빚 · 장부 · 비병 스카이워커 높은 데 · 해병 앗쎄이 「악! … 라는 것이다!」 기합 · 창병 프레이 빗장 · 교대
//                  궁병 퀸 「실망시키지 마라」 · 승려 센주 「일단 한 대 맞고요」 · 신관 카마도 「마음을 불태우십시오」 · 법사 그레인저 「책에 나와요」 · 사교 아담스 「무덤보다 여기가 낫군」
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.trioAdd; if (!A) return;

// 1. 보병 · 창병 · 궁병 — 방패 뒤에 창, 창 뒤에 활. 벽이 서고, 화살이 벽을 따라 쓸고 지나간다
A('arc+inf+pike', {
  name: '창벽', names: ['창벽', '창벽 일제 사격', '천 자루 창벽', '불락 창궁진'],
  fl: '로저스가 서고, 프레이가 걸고, 퀸이 쏜다.',
  order: ['inf', 'pike', 'arc'], ph: { inf: 'wall', pike: 'gate', arc: 'volley' },
  say: { inf: '앞은 내가 선다', pike: '빗장 건다. 교대 없다', arc: '실망시키지 마라' },
  shout: ['창을 세워라', '쏴라, 창 너머로', '천 자루를 세워라', '이 벽은 무너지지 않는다'],
  open: { form: 'line', cut: 'row', snd: 'buff' },
  fin: { by: 'arc', at: 'foe', area: 'wall', r: [2, 2, 3, 3], time: { k: 'sweep', gap: 0.15 }, mech: 'shieldwall',
    eff: [{ t: 'dmg', m: [1.3, 1.6, 1.9, 2.2], by: 'arc' }, { t: 'buff', s: 'def', p: [20, 25, 30, 35], dur: 10, to: 'ally', r: 4, by: 'inf' }, { t: 'taunt', to: 'foe', r: 4, dur: 5, by: 'inf' }],
    fx: { shape: 'wall', parts: 'dust', motif: ['inf', 'pike', 'arc'] } },
  ride: [{ txt: '창끝이 발을 묶는다 (둔화)', eff: [{ t: 'status', s: 'slow', dur: 8 }] },
         { txt: '벽에 부딪친 적을 한 칸 밀어낸다', eff: [{ t: 'knock', n: 1, by: 'pike' }] },
         { txt: '벽 뒤의 우리 편에게 보호막', eff: [{ t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 14, to: 'ally', r: 4, by: 'inf' }] }],
  pas: { mods: [{ to: 'all', k: 'near', v: [4, 6, 8, 10] }, { to: 'arc', k: 'rng', v: [0, 0, 1, 1] }], fl: '셋이 붙어 서면 단단하고, 활은 3단계부터 한 칸 더 닿는다.' }
});

// 2. 비병 · 해병 · 기병 — 하늘이 보고 바다가 열고 땅이 꿰뚫는다. 사방에서 끌어모아 한가운데를 친다 (해병 말투)
A('cav+fly+mar', {
  name: '강습대', names: ['상륙 작전', '해공 합동 작전', '삼면 포위 작전', '귀신 잡는 작전'],
  fl: '하늘이 보고, 바다가 열고, 땅이 꿰뚫는다.',
  order: ['fly', 'mar', 'cav'], ph: { fly: 'stoop', mar: 'landing', cav: 'rush' },
  say: { fly: '내가 더 높이 봤어', mar: '악! 상륙한다는 것이다!', cav: '길 났다. 외상은 나중에' },
  shout: ['악! 작전 개시!', '악! 합동이다! 기합!', '악! 포위 완료라는 것이다!', '귀신도 잡는다는 것이다!'],
  open: { form: 'scatter', cut: 'diag', snd: 'warn' },
  fin: { by: 'mar', at: 'foe', area: 'cross', r: [1, 2, 2, 3], time: { k: 'pull', n: 2, gap: 0.45 }, mech: 'pull',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.1, 2.5], by: 'mar', type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 12 }],
    fx: { shape: 'tide', parts: 'foam', motif: ['mar', 'fly', 'cav'] } },
  ride: [{ txt: '젖은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -35 }] },
         { txt: '말굽이 한 번 더 짓밟는다 (젖은 적에게 1.3배)', eff: [{ t: 'dmg', m: 0.8, by: 'cav', vs: 'wet', vx: 1.3 }] },
         { txt: '우리 편의 행동 게이지가 찬다', eff: [{ t: 'gauge', v: 50, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'all', k: 'spd', v: [3, 4, 6, 8] }, { to: 'mar', k: 'killg', v: [3, 4, 5, 6] }], fl: '악! 셋이 빠르다는 것이다! 해병이 잡으면 게이지가 찬다!' }
});

// 3. 법사 · 신관 · 승려 — 쓰고, 붙이고, 친다. 해를 머금은 주먹이 한 줄을 꿰뚫고, 남은 불이 한 번 더 터진다
A('cle+mag+mon', {
  name: '심지', names: ['불씨 한 주먹', '심지에 붙은 불', '타오르는 마음', '해를 삼킨 주먹'],
  fl: '쓰고, 붙이고, 친다. 그 순서만 지키면 된다.',
  order: ['mag', 'mon', 'cle'], ph: { mag: 'meteor', mon: 'lamp', cle: 'palm' },
  say: { mag: '책에 나와요, 이 장면', mon: '마음을 불태우십시오', cle: '일단 한 대 맞고요' },
  shout: ['불을 붙여라', '심지를 돋워라', '마음을 태워라', '해가 뜬다. 주먹으로'],
  open: { form: 'stack', cut: 'stack', snd: 'star' },
  fin: { by: 'cle', at: 'boss', area: 'line', r: [2, 2, 3, 3], time: { k: 'echo', delay: 1.3, k2: 0.5 }, mech: 'burn',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'cle', type: 'magic', stat: 'mix' }, { t: 'status', s: 'burn', dur: 10, p: [2, 3, 3, 4], by: 'mon' }],
    fx: { shape: 'line', parts: 'ember', motif: ['cle', 'mon', 'mag'] } },
  ride: [{ txt: '불에 탄 적에게 법사의 불씨가 한 번 더 (1.4배)', eff: [{ t: 'dmg', m: 0.6, by: 'mag', type: 'magic', vs: 'burn', vx: 1.4 }] },
         { txt: '승려 둘레 3칸의 우리 편을 고친다', eff: [{ t: 'aura', r: 3, m: 1.2, by: 'cle' }] },
         { txt: '우리 편의 상태 이상을 털고 공격 +25%', eff: [{ t: 'cleanse', to: 'ally', r: 4, by: 'mon' }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'hit', s: 'burn', v: [8, 10, 12, 15] }, { to: 'all', k: 'vs', s: 'burn', v: [3, 5, 7, 9] }], fl: '신관의 평타가 불을 붙이고, 셋은 탄 적을 더 아프게 친다.' }
});

// 4. 사교 · 법사 · 해병 — 물귀신. 발목을 잡아 깊은 데로 끌고 간다. 그 자리는 한동안 늪이다 (해병 말투)
A('mag+mar+sha', {
  name: '물귀신', names: ['발목 잡기', '물귀신 줄다리기', '심연으로 끌어내기', '해병은 물귀신도 잡는다'],
  fl: '한번 잡은 발목은 놓지 않는다. 물에서도, 무덤에서도.',
  order: ['sha', 'mag', 'mar'], ph: { sha: 'veil', mag: 'frost', mar: 'anchor' },
  say: { sha: '무덤보다 여기가 낫군', mag: '얼려 두면 안 상해요', mar: '악! 닻 내린다는 것이다!' },
  shout: ['악! 발목 잡았다!', '악! 당겨라! 기합!', '악! 심연까지 간다!', '악! 물귀신도 기합이다!'],
  open: { form: 'surround', cut: 'tri', snd: 'bossIn' },
  fin: { by: 'sha', at: 'foe', area: 'dia', r: [2, 2, 3, 3], time: { k: 'field', dur: 5, gap: 1 }, mech: 'zone',
    eff: [{ t: 'dmg', m: [0.9, 1.1, 1.3, 1.5], by: 'mag', type: 'magic' }, { t: 'status', s: 'wet', dur: 10 }],
    pulse: [{ t: 'dmg', m: [0.25, 0.3, 0.35, 0.4], by: 'sha', type: 'magic' }, { t: 'status', s: 'slow', dur: 3 }],
    fx: { shape: 'spiral', parts: 'ink', motif: ['sha', 'mar', 'mag'] } },
  ride: [{ txt: '늪 안의 적을 박자마다 한 칸씩 끌어당긴다', pulse: [{ t: 'pullc', n: 1 }] },
         { txt: '늪이 빨아들인 생기로 우리 편을 고친다', pulse: [{ t: 'dmg', m: 0.15, by: 'sha', type: 'magic', share: 0.6 }] },
         { txt: '젖은 적이 곧바로 얼어 터진다', eff: [{ t: 'detonate', m: 0.7, by: 'mag', type: 'magic' }] }],
  pas: { mods: [{ to: 'kin', k: 'kin', v: [5, 7, 9, 12] }, { to: 'mar', k: 'hit', s: 'wet', v: [10, 12, 15, 18] }], fl: '악! 부른 것들도 기합이 든다! 해병의 평타는 적을 적신다!' }
});

// 5. 보병 · 비병 · 기병 — 강철의 세 집. 박고, 띄우고, 짓밟으며 적에서 적으로 튕겨 다닌다
A('cav+fly+inf', {
  name: '강철', names: ['강철 진격', '강철 삼단 돌파', '강철 폭풍 진군', '강철의 세 집 총돌격'],
  fl: '보병이 열고, 비병이 보고, 기병이 꿰뚫는다.',
  order: ['inf', 'fly', 'cav'], ph: { inf: 'ram', fly: 'gale', cav: 'trample' },
  say: { inf: '앞은 내가 선다', fly: '높은 데서 길을 봤어', cav: '장부에 달아 둬' },
  shout: ['밀어붙여라', '셋이 한 줄로!', '강철은 멈추지 않는다', '세 집의 이름으로, 돌격!'],
  open: { form: 'wedge', cut: 'burst', snd: 'ult' },
  fin: { by: 'cav', at: 'foe', area: 'dia', r: [2, 3, 3, 4], time: { k: 'chain', n: 5, gap: 0.2 }, mech: 'knock',
    eff: [{ t: 'dmg', m: [1.1, 1.35, 1.6, 1.9], by: 'cav' }, { t: 'knockc', n: 1 }],
    fx: { shape: 'chase', parts: 'gold', motif: ['cav', 'inf', 'fly'] } },
  ride: [{ txt: '튕길 때마다 맞은 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -30 }] },
         { txt: '튕길 때마다 보병이 둘레 적을 부른다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 5, by: 'inf' }] },
         { txt: '끝나면 우리 편 공격 +30%', eff: [{ t: 'buff', s: 'atk', p: 30, dur: 12, to: 'ally', r: 6, by: 'inf' }] }],
  pas: { mods: [{ to: 'cav', k: 'open', v: [6, 9, 12, 15], dur: 10 }, { to: 'inf', k: 'thorns', v: [8, 10, 12, 15] }], fl: '기병은 첫 돌격이 매섭고, 보병을 때린 적은 되맞는다.' }
});

// 6. 창병 · 해병 · 궁병 — 바람의 세 집. 그물을 펴고 걷어 올린다. 테두리부터 안으로 조여 묶는다 (해병 말투)
A('arc+mar+pike', {
  name: '그물', names: ['그물 펴기', '그물 걷기', '바람 그물 진법', '천라지망'],
  fl: '바람이 길을 내고, 물이 막고, 창이 닫는다.',
  order: ['pike', 'mar', 'arc'], ph: { pike: 'bar', mar: 'anchor', arc: 'three' },
  say: { pike: '교대하러 왔다', mar: '악! 그물 던진다는 것이다!', arc: '한 대면 된다' },
  shout: ['악! 그물이다!', '악! 걷어 올려라!', '악! 빠져나갈 데 없다!', '악! 하늘도 땅도 그물이다!'],
  open: { form: 'stay', cut: 'mirror', snd: 'swoosh' },
  fin: { by: 'arc', at: 'foe', area: 'ring', r: [2, 2, 3, 3], time: { k: 'implode', gap: 0.18 }, mech: 'root',
    eff: [{ t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'arc' }, { t: 'status', s: 'slow', dur: [8, 10, 12, 14] }, { t: 'status', s: 'mark', dur: 10, p: 20 }],
    fx: { shape: 'orbit', parts: 'leaf', motif: ['pike', 'mar', 'arc'] } },
  ride: [{ txt: '그물에 걸린 적의 게이지를 깎는다', eff: [{ t: 'gauge', v: -40 }] },
         { txt: '창끝이 다시 꿰뚫는다 (둔화된 적에게 1.4배)', eff: [{ t: 'dmg', m: 0.7, by: 'pike', vs: 'slow', vx: 1.4 }] },
         { txt: '표식이 짙어진다 (받는 피해 +35%)', eff: [{ t: 'status', s: 'mark', dur: 12, p: 35 }] }],
  pas: { mods: [{ to: 'pike', k: 'hit', s: 'slow', v: [10, 12, 15, 18] }, { to: 'all', k: 'exec', v: [6, 8, 10, 12] }], fl: '창병의 평타가 발을 묶고, 셋은 쓰러져 가는 적을 놓치지 않는다.' }
});

// 7. 사교 · 승려 · 신관 — 별의 네 집 가운데 셋. 죽음을 아는 셋이 죽음을 한 번 미룬다 (되살리는 꽃)
A('cle+mon+sha', {
  name: '윤회', names: ['한 번 더', '돌아오는 숨', '윤회의 수레바퀴', '삼도천 되돌리기'],
  fl: '죽음을 아는 셋이 죽음을 한 번 미룬다.',
  order: ['sha', 'cle', 'mon'], ph: { sha: 'supper', cle: 'stance', mon: 'dawn' },
  say: { sha: '저녁은 아직이다', cle: '일단 버티고요', mon: '아직 꺼지지 않았습니다' },
  shout: ['아직이다', '숨을 돌려라', '바퀴는 다시 돈다', '저승 문은 닫혔다'],
  open: { form: 'stack', cut: 'tri', snd: 'star' },
  fin: { by: 'mon', at: 'team', area: 'dia', r: [2, 3, 3, 4], time: { k: 'one' }, mech: 'revive',
    eff: [{ t: 'revive', p: [0.35, 0.4, 0.45, 0.5], m: [1.6, 2.0, 2.4, 2.8], by: 'mon' }, { t: 'dmg', m: [1.0, 1.2, 1.4, 1.6], by: 'sha', type: 'magic', share: 0.5 }, { t: 'heal', m: [0.8, 1.0, 1.2, 1.4], to: 'ally', r: 4, by: 'mon' }],
    fx: { shape: 'bloom', parts: 'petal', motif: ['mon', 'cle', 'sha'] } },
  ride: [{ txt: '셋이 6초 동안 쓰러지지 않는다', eff: [{ t: 'guard', dur: 6 }] },
         { txt: '맞은 적의 공격 −25% (12초)', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 12, by: 'sha' }] },
         { txt: '우리 편에게 보호막과 신속', eff: [{ t: 'buff', s: 'shd', m: 1.2, dur: 14, to: 'ally', r: 4, by: 'mon' }, { t: 'buff', s: 'quick', p: 30, dur: 12, to: 'ally', r: 4, by: 'mon' }] }],
  pas: { mods: [{ to: 'mon', k: 'guard', v: [1, 1, 1, 1] }, { to: 'all', k: 'heal', v: [4, 6, 8, 10] }], fl: '신관은 싸움마다 한 번 쓰러지지 않고, 셋은 더 잘 낫는다.' }
});

// 8. 비병 · 궁병 · 법사 — 하늘 사냥. 띄우고 맞히고, 플레이어가 고른 칸에 별을 떨어뜨린다. 쓰러져 가는 적은 거기서 끝난다
A('arc+fly+mag', {
  name: '별사냥', names: ['하늘 사냥', '별똥 사냥', '은하 몰이', '하늘째 떨어뜨리기'],
  fl: '띄우고, 맞히고, 떨어뜨린다.',
  order: ['fly', 'arc', 'mag'], ph: { fly: 'gale', arc: 'snipe', mag: 'meteor' },
  say: { fly: '띄워 놓을게', arc: '숨을 멈추고', mag: '계산 끝났어요' },
  shout: ['떨어져라', '별이 쏟아진다', '하늘이 무너진다', '하늘째로 떨어뜨린다'],
  open: { form: 'stay', cut: 'diag', snd: 'star' },
  fin: { by: 'mag', at: 'pick', area: 'dia', r: [2, 2, 3, 3], time: { k: 'delay', delay: 1.2 }, mech: 'execute',
    eff: [{ t: 'dmg', m: [1.6, 2.0, 2.4, 2.8], by: 'mag', type: 'magic', vs: 'mark', vx: 1.3 }, { t: 'exec', p: [0.12, 0.15, 0.18, 0.22], by: 'mag' }],
    fx: { shape: 'sky', parts: 'spark', motif: ['mag', 'arc', 'fly'] } },
  ride: [{ txt: '떨어진 자리에 불길이 남는다', eff: [{ t: 'hazard', k: 'fire', dur: 5, p: 3, by: 'mag' }] },
         { txt: '맞은 적에게 표식이 남는다', eff: [{ t: 'status', s: 'mark', dur: 12, p: 25, by: 'arc' }] },
         { txt: '살아남은 약한 적은 궁병이 마저 쏜다 (1.5배)', eff: [{ t: 'dmg', m: 0.8, by: 'arc', vs: 'low', vx: 1.5 }] }],
  pas: { mods: [{ to: 'fly', k: 'crit', v: [4, 6, 8, 10] }, { to: 'mag', k: 'boss', v: [4, 6, 8, 10] }], fl: '비병의 평타가 더 자주 치명타, 법사는 보스에게 더 아프다.' }
});

// 9. 신관 · 창병 · 기병 — 등불 기사단. 등불이 길을 밝히면 창과 말이 그 십자를 몇 번이고 달린다
A('cav+mon+pike', {
  name: '기사단', names: ['등불 기병대', '성화 돌파', '빛의 창기병단', '새벽 성전 기사단'],
  fl: '등불이 앞장서면 말도 창도 길을 잃지 않는다.',
  order: ['mon', 'pike', 'cav'], ph: { mon: 'lantern', pike: 'bar', cav: 'debt' },
  say: { mon: '등불을 드십시오', pike: '문은 내가 연다', cav: '빚은 갚는다' },
  shout: ['등불을 들어라', '빛을 따라 달려라', '창끝에 해를 걸어라', '새벽이 말을 타고 온다'],
  open: { form: 'line', cut: 'row', snd: 'ult' },
  fin: { by: 'cav', at: 'boss', area: 'cross', r: [2, 2, 3, 3], time: { k: 'many', n: 4, gap: 0.2 }, mech: 'haste',
    eff: [{ t: 'dmg', m: [1.5, 1.8, 2.2, 2.6], by: 'cav', type: 'holy', stat: 'atk' }, { t: 'buff', s: 'quick', p: [20, 25, 30, 35], dur: 12, to: 'ally', r: 6, by: 'mon' }, { t: 'gauge', v: 30, to: 'ally', r: 6, by: 'mon' }],
    fx: { shape: 'cross', parts: 'ember', motif: ['cav', 'mon', 'pike'] } },
  ride: [{ txt: '맞은 적에게 화상', eff: [{ t: 'status', s: 'burn', dur: 8, p: 2, by: 'mon' }] },
         { txt: '가장 다친 우리 편에게 보호막', eff: [{ t: 'ward', r: 6, m: 1.6, by: 'mon' }] },
         { txt: '창이 문을 닫는다 (둔화와 게이지 깎기)', eff: [{ t: 'status', s: 'slow', dur: 8, by: 'pike' }, { t: 'gauge', v: -30, by: 'pike' }] }],
  pas: { mods: [{ to: 'all', k: 'purge', v: [12, 10, 8, 6] }, { to: 'pike', k: 'spd', v: [3, 5, 7, 9] }], fl: '등불이 셋의 몸에 붙은 것을 때마다 털고, 창병은 발이 빠르다.' }
});

// 10. 사교 · 보병 · 승려 — 불사의 전열. 땅이 갈라지고 셋의 그림자 병사가 줄지어 일어난다
A('cle+inf+sha', {
  name: '불사진', names: ['죽어도 앞줄', '해골 방패진', '불사 전열', '무덤에서 온 성벽'],
  fl: '살아서도 앞줄, 죽어서도 앞줄.',
  order: ['sha', 'inf', 'cle'], ph: { sha: 'legion', inf: 'whirl', cle: 'flurry' },
  say: { sha: '어른들 일어나십시오', inf: '방패 뒤로 붙어라', cle: '한 대 맞고 열 대요' },
  shout: ['앞줄을 채워라', '쓰러지면 다시 선다', '전열은 죽지 않는다', '무덤이 성벽이 된다'],
  open: { form: 'stack', cut: 'burst', snd: 'bossIn' },
  fin: { by: 'inf', at: 'self', area: 'dia', r: [1, 2, 2, 2], time: { k: 'wave', gap: 0.18 }, mech: 'clone',
    eff: [{ t: 'clone', n: 1, dur: [10, 12, 14, 16], k: [0.4, 0.45, 0.5, 0.55] }, { t: 'dmg', m: [1.2, 1.5, 1.8, 2.1], by: 'cle' }, { t: 'taunt', to: 'foe', r: 3, dur: 6, by: 'inf' }],
    fx: { shape: 'crack', parts: 'ash', motif: ['sha', 'inf', 'cle'] } },
  ride: [{ txt: '우리 편 방어 +25% (12초)', eff: [{ t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 4, by: 'inf' }] },
         { txt: '붙어서 때린 적을 60%로 되친다', eff: [{ t: 'buff', s: 'ctr', p: 60, dur: 12, to: 'ally', r: 3, by: 'cle' }] },
         { txt: '그림자 병사가 하나씩 더 일어난다', eff: [{ t: 'clone', n: 1, dur: 16, k: 0.55 }] }],
  pas: { mods: [{ to: 'inf', k: 'shd', v: [6, 8, 10, 12] }, { to: 'cle', k: 'heal', v: [6, 8, 10, 12] }], fl: '보병은 싸움이 붙으면 보호막을 두르고, 승려는 더 잘 낫는다.' }
});

// 11. 해병 · 보병 · 승려 — 기합 훈련소. 선착순! 가장 센 놈을 앞으로 끌어내 셋이 몰아친다 (해병 말투)
A('cle+inf+mar', {
  name: '훈련소', names: ['얼차려', '선착순 집합', '지옥 주간', '인간 병기 수료식'],
  fl: '악! 셋이 한 번에 기합 들어간다는 것이다!',
  order: ['mar', 'inf', 'cle'], ph: { mar: 'warcry', inf: 'wall', cle: 'palm' },
  say: { mar: '악! 집합이라는 것이다!', inf: '줄 맞춰라', cle: '이게 수련이에요' },
  shout: ['악! 정신 차려라!', '악! 선착순이다!', '악! 지옥은 지금부터다!', '악! 오늘부로 수료다!'],
  open: { form: 'line', cut: 'stack', snd: 'buff' },
  fin: { by: 'cle', at: 'foe', area: 'multi', n: [3, 3, 4, 5], time: { k: 'many', n: 5, gap: 0.16 }, mech: 'swap',
    eff: [{ t: 'dmg', m: [1.4, 1.7, 2.0, 2.4], by: 'cle' }, { t: 'swap', by: 'mar' }],
    fx: { shape: 'mirror', parts: 'spark', motif: ['mar', 'inf', 'cle'] } },
  ride: [{ txt: '맞은 적은 해병을 노린다 (도발)', eff: [{ t: 'taunt', to: 'foe', r: 4, dur: 6, by: 'mar' }] },
         { txt: '우리 편 상태 이상을 털고 게이지 +40', eff: [{ t: 'cleanse', to: 'ally', r: 6, by: 'mar' }, { t: 'gauge', v: 40, to: 'ally', r: 6, by: 'mar' }] },
         { txt: '수료식이다! 우리 편 공격 +30%', eff: [{ t: 'buff', s: 'atk', p: 30, dur: 15, to: 'ally', r: 6, by: 'mar' }] }],
  pas: { mods: [{ to: 'all', k: 'regen', v: [1, 1.5, 2, 2.5] }, { to: 'mar', k: 'dr', v: [4, 6, 8, 10] }], fl: '악! 기합으로 버틴다! 셋은 조금씩 낫고 해병은 덜 아프다!' }
});

// 12. 창병 · 사교 · 기병 — 피의 연회. 문을 잠그고 식탁을 차리고 계산서를 내민다. 이자는 따로 붙는다
A('cav+pike+sha', {
  name: '연회', names: ['초대장', '빗장 건 연회장', '붉은 혼례', '청구서는 망자에게'],
  fl: '문은 안에서 잠그고, 계산은 나가면서 한다.',
  order: ['pike', 'sha', 'cav'], ph: { pike: 'feast', sha: 'supper', cav: 'debt' },
  say: { pike: '문은 안에서 걸었다', sha: '식탁에 빈자리는 없다', cav: '라니스터는 빚을 갚는다' },
  shout: ['자리에 앉으시죠', '문은 잠겼습니다', '건배는 피로 하지', '계산은 끝났다'],
  open: { form: 'surround', cut: 'mirror', snd: 'warn' },
  fin: { by: 'sha', at: 'foe', area: 'all', time: { k: 'echo', delay: 1.3, k2: 0.6 }, mech: 'steal',
    eff: [{ t: 'steal', v: [25, 30, 35, 40], by: 'cav' }, { t: 'dmg', m: [1.0, 1.2, 1.5, 1.8], by: 'sha', type: 'magic', share: 0.4 }],
    fx: { shape: 'gate', parts: 'gold', motif: ['pike', 'sha', 'cav'] } },
  ride: [{ txt: '손님의 공격 −20% (12초)', eff: [{ t: 'buff', s: 'atk', p: -20, dur: 12, by: 'pike' }] },
         { txt: '체력이 절반 아래인 손님에게 기병이 1.5배로 받아 낸다', eff: [{ t: 'dmg', m: 0.6, by: 'cav', vs: 'low', vx: 1.5 }] },
         { txt: '준 피해로 우리 편을 더 고친다', eff: [{ t: 'dmg', m: 0.5, by: 'sha', type: 'magic', share: 0.8 }] }],
  pas: { mods: [{ to: 'all', k: 'gain', v: [5, 8, 11, 14] }, { to: 'sha', k: 'drain', v: [3, 4, 5, 6] }], fl: '삼합 게이지가 빨리 차고, 사교는 준 피해만큼 조금 낫는다.' }
});
})();
