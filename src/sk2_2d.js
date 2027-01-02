// 필살기 대개편 (sk2) 2번 몫, 넷째 묶음: 고스트 · 리바이 · 미카사 · 엘빈 · 한지 · 사샤 · 코난 · 괴도 키드 · 아카이 · 란 · 해솔 · 바람 · 놀
//   설계는 docs/sk2/design-2.json, 만드는 법은 docs/sk2/BUILD.md. 붓은 sk2_2a.js 가 K.two.b 에 두었다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, Q = K && K.two; if (!Q) return;
var some = Q.some, foes = Q.foes, hero = Q.hero;
function by(sim, st) { var u = sim.byId[st.by]; return u && !u.dead ? u : null; }

// ── 고스트: 몸을 지나가고, 지나간 자리가 늦게 아프다
hero('ghost', { arch: 'dash', c: ['#d8d0e8', '#1c1a28', '#ffffff'],
  base: { name: '지나갈게', tg: 'dir', len: 5, side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.7, 1.35], eff: [{ t: 'dmg', m: 0.95, type: 'magic', drain: 0.3 }, { t: 'dmg', m: 1.7, type: 'magic', drain: 0.3, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }],
    desc: '흐린 몸으로 직선 5칸의 적을 그냥 지나간다. 건너편에서 숨을 내쉬면 흰 그림자가 뒤늦게 뽑혀 나온다. 두 번 모두 마법 250%. 준 피해의 30%만큼 나를 회복하고 적은 6초 동안 느려진다.' },
  aw: { name: '어디에도 없는 사람', tg: 'dir', len: 5, side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.55, 0.9, 1.25, 2.0], eff: [{ t: 'dmg', m: 0.65, type: 'magic', drain: 0.4 }, { t: 'dmg', m: 0.65, type: 'magic', drain: 0.4, b: 1 }, { t: 'dmg', m: 0.65, type: 'magic', drain: 0.4, b: 2 }, { t: 'dmg', m: 1.55, type: 'magic', drain: 0.4, b: 3 }, { t: 'status', s: 'slow', dur: 8, b: 3 }, { t: 'gauge', v: -30, b: 3 }],
    desc: '이미 간 나, 지금 가는 나, 아직 안 간 내가 같은 길을 걷는다. 직선 5칸을 세 번 지나고, 셋이 겹치며 깨진다. 모두 마법 310%. 준 피해의 40%만큼 회복, 적은 8초 느려지고 게이지가 30 깎인다.' } });

// ── 리바이: 바퀴가 되어 적에서 적으로 구른다
hero('ribawi', { arch: 'sweep', c: ['#e8f0f4', '#28303c', '#ffffff'],
  base: { name: '쓸고 닦기', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'slash', ic: 'gust', beats: [0.45, 0.65, 0.85, 1.05], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.76, b: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }, { t: 'blink', b: 3 }],
    desc: '줄에 매달려 톱니바퀴처럼 돌며 적 넷 사이를 굴러다닌다. 네 번 모두 190%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 나는 깨끗한 자리에 내려서서 칼을 닦는다.' },
  aw: { name: '한 톨도 없이', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'slash', ic: 'gust', beats: [0.4, 0.55, 0.7, 0.85, 1.6, 1.85], eff: [{ t: 'dmg', m: 0.45 }, { t: 'dmg', m: 0.45, b: 1 }, { t: 'dmg', m: 0.45, b: 2 }, { t: 'dmg', m: 0.45, b: 3 }, { t: 'dmg', m: 0.68, b: 4 }, { t: 'dmg', m: 0.8, b: 5 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 5 }, { t: 'gauge', v: -30, b: 5 }, { t: 'blink', b: 5 }],
    desc: '손가락에 먼지가 묻었다. 두 배 빠르게 다시 돈다. 적 넷에게 네 번, 소용돌이로 두 번 더. 모두 215%. 표식 10초 (받는 피해 +25%), 게이지를 30 깎는다. 나는 자리를 옮긴다.' } });

// ── 미카사: 한 적에 한 칼
hero('mikasa', { arch: 'snipe', c: ['#e84050', '#2c1420', '#ffd8d8'],
  base: { name: '목도리를 여미고', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [1.0], eff: [{ t: 'dmg', m: 1.95 }, { t: 'wCull', th: 0.15 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
    desc: '목도리를 올리면 소리가 멎는다. 적 넷의 등 뒤에 한 번씩 내려서며 한 칼, 185%. 체력이 15% 아래로 남은 보통 적은 그대로 쓰러진다. 표식 10초 (+25%). 둘레 3칸 아군의 게이지 +20.' },
  aw: { name: '아직 춥지 않아', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [0.95, 1.75], eff: [{ t: 'dmg', m: 1.4 }, { t: 'dmg', m: 1.45, b: 1 }, { t: 'wCull', th: 0.2, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 1 }, { t: 'blink', b: 1 }],
    desc: '붉은 줄이 적 넷을 지나 매듭이 되고, 조이며 한 번 더 벤다. 모두 245%. 체력이 20% 아래로 남은 보통 적은 쓰러진다. 표식 12초 (+30%), 둘레 3칸 아군의 게이지 +30. 나는 자리를 옮긴다.' } });

// ── 엘빈: 외치면 뒤에서 기마병이 달려 나간다
K.pet('ew_rider', { size: 1.35, name: '돌격 기마병', base: 'm_lancer', sprite: 'sk2_ew_rider', hp: 0.7, c: ['#80e8a0', '#143424', '#e8fff0'] });
hero('erwin', { arch: 'legion', c: ['#70d890', '#143424', '#e8ffe8'],
  base: { name: '앞으로', tg: 'dir', len: 5, side: 'enemy', fx: 'thunder', ic: 'bolt', beats: [0.75, 1.05, 1.35], eff: [{ t: 'dmg', m: 0.62 }, { t: 'dmg', m: 0.62, b: 1 }, { t: 'dmg', m: 0.85, b: 2 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 2 }, { t: 'gauge', v: 20, to: 'ally', r: 2, b: 2 }, { t: 'wPet', pet: 'ew_rider', n: 2, dur: 12, k: 0.5, ka: 0.42, kh: 0.5, b: 2 }],
    desc: '초록 신호탄 아래서 외치면 빛의 기마병들이 곁을 스쳐 달려 나간다. 직선 5칸을 세 번 휩쓸어 모두 180%, 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군의 게이지 +20. 둘은 12초 남아 싸운다.' },
  aw: { name: '돌이 쏟아져도', tg: 'dir', len: 5, side: 'enemy', fx: 'thunder', ic: 'bolt', beats: [0.7, 1.0, 1.3, 1.75], eff: [{ t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55, b: 1 }, { t: 'dmg', m: 0.55, b: 2 }, { t: 'dmg', m: 1.15, b: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 3 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 3 }, { t: 'wPet', pet: 'ew_rider', n: 3, dur: 14, k: 0.5, ka: 0.46, kh: 0.5, b: 3 }],
    desc: '바위가 쏟아져도 빈자리를 메우며 달린다. 직선 5칸을 네 번 휩쓸어 모두 235%, 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군의 게이지 +30. 끝까지 달린 기마병 셋이 14초 남아 싸운다.' } });

// ── 한지: 작살을 꽂고 받아 적은 다음 터뜨린다. 곁의 작살부터 차례로 (각성은 먼 데서부터)
function dart(name, t0, gap, m, far) {
  K.state(name, { k: 'hg_dart', every: 0.05, tick: function (sim, v, st) {
    var u = by(sim, st); if (!u) return;
    if (!st.go) { var L = sim.units.filter(function (w) { return !w.dead && K.has(w, name) && w.sk2S[name].by === st.by; }).sort(function (a, b) { return (K.dist(u, a) - K.dist(u, b)) * (far ? -1 : 1) || (a.id < b.id ? -1 : 1); }); L.forEach(function (w, i) { w.sk2S[name].go = sim.t + t0 + i * gap; }); }
    if (!st.done && sim.t >= st.go) { st.done = 1; st.at = sim.t; some(sim, u, st, [v], [{ t: 'dmg', m: m }]); }
  } });
}
dart('hg_dart', 2.4, 0.2, 0.9, false); dart('hg_dart2', 1.0, 0.15, 0.75, true);
hero('hange', { arch: 'mark', c: ['#ffc850', '#3c2814', '#fff4d0'],
  base: { name: '관찰 일지', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [0.7], eff: [{ t: 'dmg', m: 0.8 }, { t: 'wState', s: 'hg_dart', dur: 3.3, half: 0 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
    desc: '적 넷의 크기를 재고 작은 작살을 콕 꽂아 80%. 공책에 받아 적으며 손가락을 꼽는다. 잠시 뒤 가까운 작살부터 차례로 터져 90%씩. 표식 10초 (+25%), 둘레 3칸 아군의 게이지 +20.' },
  aw: { name: '가설이 맞았다', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [0.7, 2.75], eff: [{ t: 'dmg', m: 1.0 }, { t: 'wState', s: 'hg_dart2', dur: 1.9, half: 0 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }, { t: 'dmg', m: 0.9, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'blink', b: 1 }],
    desc: '작살 넷의 줄을 큰 단추 하나에 잇는다. 꽂으며 100%, 먼 데서부터 거꾸로 터져 75%씩, 끝에 한꺼번에 90%. 표식 12초 (+30%), 둘레 3칸 아군의 게이지 +30. 터지기 직전에 나는 자리를 옮긴다.' } });

// ── 사샤: 냄새로 불러 모아 놓고 쏜다
hero('sasha', { arch: 'gather', c: ['#f0c868', '#3c2c18', '#fff8e0'],
  base: { name: '반쪽만 줄게', tg: 'tile', area: 'r2', rng: [1, 6], side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.75, 1.35, 1.7], eff: [{ t: 'status', s: 'slow', dur: 3 }, { t: 'wPullTo', r: 4, n: 2 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 0.8, b: 2 }, { t: 'status', s: 'slow', dur: 6, b: 2 }],
    desc: '찐 감자의 작은 쪽을 던진다. 냄새를 맡은 적들이 4칸 밖에서도 두 칸씩 모여든다. 큰 쪽을 입에 문 채 둘레 2칸에 화살을 두 차례 쏘아 모두 215%. 6초 동안 느리게 한다.' },
  aw: { name: '솥째로', tg: 'tile', area: 'r2', rng: [1, 6], side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.8, 1.5, 1.85, 2.2], eff: [{ t: 'status', s: 'slow', dur: 4 }, { t: 'wPullTo', r: 5, n: 3 }, { t: 'dmg', m: 0.72, b: 1 }, { t: 'dmg', m: 0.72, b: 2 }, { t: 'dmg', m: 0.8, b: 3 }, { t: 'status', s: 'slow', dur: 8, b: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }],
    desc: '아끼던 솥을 통째로 내려놓는다. 5칸 밖의 적까지 세 칸씩 모여 솥을 에워싼다. 나무 위에서 둘레 2칸에 화살 소나기를 세 번, 모두 240%. 8초 느리게, 표식 8초 (+20%). 솥은 멀쩡하다.' } });

// ── 코난: 단서 셋을 찾으면 범인이 드러난다
hero('gonan', { arch: 'mark', c: ['#ffd850', '#1c2840', '#fff8d8'],
  base: { name: '단서는 셋', tg: 'enemy', rng: [1, 6], side: 'enemy', fx: 'arrow', ic: 'hunt', beats: [0.4, 0.7, 1.0, 1.65], eff: [{ t: 'dmg', m: 3, hitShare: 0.07 }, { t: 'dmg', m: 3, hitShare: 0.07, b: 1 }, { t: 'dmg', m: 3, hitShare: 0.07, b: 2 }, { t: 'dmg', m: 3, hitShare: 0.79, b: 3 }, { t: 'gauge', v: -70, b: 3 }, { t: 'status', s: 'slow', dur: 8, b: 3 }],
    desc: '돋보기로 단서 셋을 찾아낸다. 6칸 안의 적 하나에게 20%씩 세 번. 셋이 이어지면 범인을 가리키고, 손목의 바늘이 날아가 255%. 게이지를 70 깎고 8초 동안 느리게 한다.' },
  aw: { name: '도망칠 데는 없어', tg: 'enemy', rng: [1, 6], side: 'enemy', fx: 'arrow', ic: 'hunt', beats: [0.4, 0.7, 1.0, 1.95], eff: [{ t: 'dmg', m: 3.72, hitShare: 0.08 }, { t: 'dmg', m: 3.72, hitShare: 0.08, b: 1 }, { t: 'dmg', m: 3.72, hitShare: 0.08, b: 2 }, { t: 'dmg', m: 3.72, hitShare: 0.76, b: 3 }, { t: 'gauge', v: -90, b: 3 }, { t: 'status', s: 'slow', dur: 10, b: 3 }, { t: 'knock', n: 2, b: 3 }],
    desc: '단서 셋이 붉은 실로 이어져 세모가 된다. 적 하나에게 30%씩 세 번. 굴러온 깡통을 차면 달만 한 공이 되어 세모 한가운데를 뚫는다, 305%. 게이지를 90 깎고 10초 느리게 하며 두 칸 민다.' } });

// ── 괴도 키드: 적의 힘을 훔쳐 동료에게 나눈다
function loot(name, n, r, p, dur) { K.state(name, { end: function (sim, u, st, why) { if (why === 'dead') return; var L = sim.units.filter(function (v) { return v !== u && !v.dead && v.side === u.side && !v.pet && K.dist(u, v) <= r; }).sort(function (a, b) { return K.dist(u, a) - K.dist(u, b) || (a.id < b.id ? -1 : 1); }).slice(0, n); if (!L.length) L = [u]; L.forEach(function (v) { K.put(sim, v, 'kd_gift', { dur: 1.2, by: u, sid: st.sid }); }); some(sim, u, st, L, [{ t: 'buff', s: 'atk', p: p, dur: dur }]); } }); }
K.state('kd_gift', { k: 'kd_gift' }); loot('kd_loot', 1, 9, 10, 9); loot('kd_loot2', 2, 3, 12, 10);
hero('kaitokid', { arch: 'trick', c: ['#ffffff', '#283c68', '#ff5068'],
  base: { name: '예고한 대로', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [0.5, 0.65, 0.8, 1.15], eff: [{ t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55, b: 1 }, { t: 'dmg', m: 0.55, b: 2 }, { t: 'dmg', m: 0.68, b: 3 }, { t: 'buff', s: 'atk', p: -20, dur: 9, b: 3 }, { t: 'wState', s: 'kd_loot', dur: 0.15, to: 'self', b: 3 }, { t: 'blink', b: 3 }],
    desc: '빈손을 뒤집으면 카드가 부채만큼. 적 넷에게 네 번 모두 180%, 공격을 9초 동안 20% 훔친다. 훔친 힘의 절반은 모자에서 나와 가장 가까운 아군에게 간다. 나는 연기 속으로 사라진다.' },
  aw: { name: '달이 뜬 무대', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [0.5, 0.65, 0.8, 0.95, 1.9], eff: [{ t: 'dmg', m: 0.45 }, { t: 'dmg', m: 0.45, b: 1 }, { t: 'dmg', m: 0.45, b: 2 }, { t: 'dmg', m: 0.45, b: 3 }, { t: 'dmg', m: 1.15, b: 4 }, { t: 'buff', s: 'atk', p: -25, dur: 10, b: 4 }, { t: 'gauge', v: -30, b: 4 }, { t: 'wState', s: 'kd_loot2', dur: 0.15, to: 'self', b: 4 }, { t: 'blink', b: 4 }],
    desc: '달빛 아래 모자를 뒤집으면 비둘기가 쏟아진다. 적 넷에게 카드로 네 번, 비둘기로 한 번, 모두 225%. 공격을 10초 동안 25% 훔치고 게이지를 30 깎는다. 훔친 힘의 절반은 3칸 안 아군 둘에게 나눠 준다.' } });

// ── 아카이: 오래 기다리고 한 번
hero('akai', { arch: 'snipe', c: ['#ff4848', '#101624', '#ffe8a0'],
  base: { name: '반쯤 내쉰 숨', tg: 'enemy', rng: [2, 9], side: 'enemy', fx: 'mark', ic: 'mark', beats: [1.35], eff: [{ t: 'dmg', m: 2.6 }, { t: 'status', s: 'mark', dur: 12, p: 25 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'gauge', v: -40 }],
    desc: '숨을 반쯤 내쉬고 멈춘다. 심장 소리 사이의 빈틈에 한 발. 9칸 밖까지 적 하나에게 260%. 표식 12초 (받는 피해 +25%), 공격을 10초 동안 30% 낮추고 게이지를 40 깎는다.' },
  aw: { name: '같은 구멍', tg: 'enemy', rng: [2, 9], side: 'enemy', fx: 'mark', ic: 'mark', beats: [0.95, 2.1], eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 2.4, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'buff', s: 'atk', p: -40, dur: 12, b: 1 }, { t: 'gauge', v: -50, b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 1 }],
    desc: '첫 발이 갑옷에 금을 내고, 둘째 탄환이 그 구멍을 다시 지나간다. 9칸 밖까지 적 하나에게 모두 320%. 표식 12초 (+30%), 공격을 12초 40% 낮추고 게이지를 50 깎는다. 둘레 2칸 아군 방어 +20% (12초).' } });

// ── 란: 다친 동료 앞에 서서 받아 낸다
K.state('rn_guard', { k: 'rn_guard', took: function (sim, u, d, src, o, st) { st.v++; } });
hero('ran', { arch: 'counter', c: ['#f8f8ff', '#28304c', '#60b8ff'],
  base: { name: '내 뒤로', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.5, 0.85, 1.2], eff: [{ t: 'dmg', m: 0.8 }, { t: 'wCover', dur: 10, k: 1.3, r: 3 }, { t: 'wState', s: 'rn_guard', dur: 10, to: 'self' }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }],
    desc: '띠를 조이고 다친 동료 앞에 선다. 팔등으로 흘리고 지르기, 무릎으로 받고 돌려차기, 마지막은 먼저 지르기. 둘레 적에게 모두 260%. 10초 동안 3칸 안에서 가장 다친 아군의 피해를 대신 받는다.' },
  aw: { name: '송판 열 장', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.4, 0.6, 0.8, 1.0, 1.7], eff: [{ t: 'dmg', m: 0.56 }, { t: 'wCover', dur: 12, k: 1.3, r: 3 }, { t: 'wState', s: 'rn_guard', dur: 12, to: 'self' }, { t: 'dmg', m: 0.56, b: 1 }, { t: 'dmg', m: 0.56, b: 2 }, { t: 'dmg', m: 0.56, b: 3 }, { t: 'dmg', m: 1.55, b: 4 }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'self', b: 4 }],
    desc: '받아 낸 힘을 팔에 쌓아 두었다가 송판 열 장을 한 호흡에 뚫는다. 둘레 적에게 다섯 번 모두 340%. 12초 동안 가장 다친 아군의 피해를 대신 받고, 내 방어 +25%.' } });

// ── 해솔: 등대의 불빛이 돌 때마다 물이 밀려온다
K.pet('hs_light', { size: 1.7, name: '꼬마 등대', base: 'm_archer', still: true, idle: true, sprite: 'sk2_hs_light', hp: 1.2, c: ['#ffe070', '#183c58', '#fffbe0'], rise: 'hs_rise', pulse: { every: 3.2, r: 3, eff: [{ t: 'dmg', m: 0.85, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10 }], push: 1, k: 'hs_tide', dur: 1.2 } });
K.pet('hs_light2', { size: 1.9, name: '꼬마 등대', base: 'm_archer', still: true, idle: true, sprite: 'sk2_hs_light2', hp: 1.4, c: ['#ffe070', '#183c58', '#fffbe0'], rise: 'hs_rise', pulse: { every: 3.1, r: 3, eff: [{ t: 'dmg', m: 0.85, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 14 }, { t: 'gauge', v: -10 }], push: 1, k: 'hs_tide2', dur: 1.2 } });
hero('haesol', { arch: 'turret', c: ['#60c8f0', '#143c58', '#fff0a0'],
  base: { name: '불 켜는 시간', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.8], eff: [{ t: 'dmg', m: 0.75, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'wPet', pet: 'hs_light', n: 1, dur: 8, at: 'self' }],
    desc: '악! 땅을 굴러 꼬마 등대를 세우는 것이다! 둘레 3칸에 공격의 75%만큼 마법 피해다. 등대는 8초 남아 불빛이 돌 때마다 물을 부른다. 두 번, 85%씩 치고 한 칸 민다. 적은 10초 젖는 것이다!' },
  aw: { name: '돌아올 배들에게', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.8], eff: [{ t: 'dmg', m: 1.0, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 14 }, { t: 'gauge', v: -10 }, { t: 'wPet', pet: 'hs_light2', n: 1, dur: 10, at: 'self' }],
    desc: '악! 한 층 더 높은 등대를 세우는 것이다! 둘레 3칸에 공격의 100%만큼 마법 피해다. 등대는 10초 동안 물을 세 번 부른다. 85%씩 치고 한 칸 밀며 게이지를 10씩 깎는다. 적은 14초 젖는 것이다!' } });

// ── 바람: 풀이 자라고, 눕는 쪽으로 창이 지나간다
hero('baram', { arch: 'field', c: ['#a0e060', '#24401c', '#f0ffd8'],
  base: { name: '풀이 눕는 쪽', tg: 'dir', len: 5, side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.65, 0.95, 1.25], eff: [{ t: 'dmg', m: 0.76 }, { t: 'dmg', m: 0.76, b: 1 }, { t: 'dmg', m: 1.1, b: 2 }, { t: 'buff', s: 'def', p: -25, dur: 9, b: 2 }, { t: 'status', s: 'slow', dur: 6, b: 2 }], zone: { dur: 6, every: 2.6, first: 2, k: 'br_grass', to: 'foe', eff: [{ t: 'dmg', m: 0.3 }, { t: 'status', s: 'slow', dur: 3 }] },
    desc: '창 자루로 땅을 짚으면 풀이 허리까지 자란다. 바람이 눕히는 대로 창이 지나가 직선 5칸을 세 번, 모두 260%. 방어를 9초 동안 25% 낮춘다. 풀밭은 6초 남아 안의 적을 두 번 베고(30%씩) 느리게 한다.' },
  aw: { name: '돛까지 부는 바람', tg: 'dir', len: 5, side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.6, 0.85, 1.1, 1.8], eff: [{ t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.7, b: 1 }, { t: 'dmg', m: 0.7, b: 2 }, { t: 'dmg', m: 1.4, b: 3 }, { t: 'buff', s: 'def', p: -30, dur: 12, b: 3 }, { t: 'status', s: 'slow', dur: 9, b: 3 }, { t: 'knock', n: 1, b: 3 }], zone: { dur: 8, every: 2.6, first: 2.5, k: 'br_grass', to: 'foe', eff: [{ t: 'dmg', m: 0.25 }, { t: 'status', s: 'slow', dur: 3 }] },
    desc: '풀밭이 물결치고, 모인 바람이 한 번에 붉은 돛을 가른다. 직선 5칸을 네 번 모두 325%, 한 칸 민다. 방어를 12초 동안 30% 낮추고 9초 느리게 한다. 풀밭은 8초 남아 안의 적을 벤다 (25%씩).' } });

// ── 놀: 신호 화살이 뜨면 불덩이가 온다
hero('nol', { arch: 'fall', c: ['#ff7038', '#401810', '#ffe880'],
  base: { name: '첫 화살은 길을 밝힌다', tg: 'tile', area: 'r2', rng: [2, 6], side: 'enemy', fx: 'fire', ic: 'volley', beats: [0.7, 1.6, 1.85, 2.1], eff: [{ t: 'dmg', m: 0.45 }, { t: 'dmg', m: 0.76, b: 1 }, { t: 'dmg', m: 0.76, b: 2 }, { t: 'dmg', m: 0.76, b: 3 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 3 }],
    desc: '하늘 높이 신호 화살을 쏘아 적들 가운데 봉화를 꽂는다, 40%. 숨을 한 번 쉬면 바다 쪽에서 불덩이 셋이 봉화를 보고 떨어진다. 둘레 2칸에 60%씩, 모두 220%. 화상 6초.' },
  aw: { name: '수평선이 붉어지면', tg: 'tile', area: 'r2', rng: [2, 6], side: 'enemy', fx: 'fire', ic: 'volley', beats: [0.7, 1.5, 1.7, 1.9, 2.5], eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.52, b: 1 }, { t: 'dmg', m: 0.52, b: 2 }, { t: 'dmg', m: 0.52, b: 3 }, { t: 'dmg', m: 1.5, b: 4 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 4 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 4 }],
    desc: '신호 화살 셋을 세모로 꽂는다. 수평선이 붉어지고 불덩이가 꼭짓점을 차례로 친 뒤, 가장 큰 하나가 한가운데서 꽃처럼 핀다. 둘레 2칸에 다섯 번 모두 285%. 화상 8초, 표식 8초 (+20%).' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  A.add('sk2_ew_rider', { g: 'pet', rim: '#90ffb8', glow: function (g) { A.halo(g, 32, 36, 25, '#60e890', 0.26); }, draw: function (g, pose, st) {      // 초록빛 흐린 말과 사람. 짧은 망토, 얇은 칼 한 자루, 얼굴은 두건 그늘
    var H = '#a8f0c8', L = '#ecfff4', D = '#58b88c', E = '#ffffff', s = st === 1 ? 3 : st === 2 ? -3 : 0, a = pose === 'atk';
    if (pose === 'die') { P(g, B([8, 60, 16, 52, 32, 50, 48, 53, 56, 60, 32, 62]), H, 1, 0.5); return; }
    A.lean(g, pose, 0.12, function () {
      [[18, 46, 13 - s], [23, 47, 25 + s], [40, 47, 37 - s], [44, 45, 50 + s]].forEach(function (q, i) { P(g, cap(q[0], q[1], q[2], 58, 2.1), i % 2 ? H : D, 0.8, 0.5, 0); });
      P(g, V([13, 40, 4, 44, 3, 52, 9, 48, 14, 46]), D, 0.8, 0.4, 0); P(g, B([12, 42, 18, 37, 32, 37, 45, 36, 48, 43, 44, 50, 28, 50, 14, 49]), H, 2, 1); P(g, V([39, 40, 46, 27, 52, 24, 61, 29, 60, 33, 53, 33, 49, 44]), H, 1.6, 1); P(g, V([45, 28, 40, 34, 39, 41, 47, 30]), D, 0.8, 0.4, 0); dot(g, 54, 28, 1.2, E);
      P(g, V([27, 20, 14 - s, 26, 12 - s, 36, 24, 36]), L, 1.6, 1); P(g, V([25, 20, 35, 20, 36, 38, 24, 38]), H, 1.8, 1); P(g, cap(30, 36, 33, 45, 2.6), D, 0.8, 0.6);
      P(g, V([24, 17, 26, 7, 33, 5, 38, 10, 37, 18, 30, 21]), L, 1.8, 1); P(g, el(34, 14, 3.4, 4.4), '#143c2c', 0, 0, 0); dot(g, 35, 13.4, 1, E);
      P(g, cap(33, 24, a ? 46 : 42, a ? 25 : 20, 2.1), H, 0.8, 0.6); P(g, a ? V([45, 23, 63, 27, 45, 27]) : V([40, 20, 47, 1, 44, 21]), E, 0, 0.6);
    });
  } });
  [['sk2_hs_light', 0], ['sk2_hs_light2', 1]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#fff0a0', glow: function (g) { A.halo(g, 32, 14, 24, '#ffe070', 0.42); }, draw: function (g, pose, st) {      // 흰 돌 등대. 붉은 띠, 꼭대기의 노란 불, 발밑의 찰랑이는 물
    var i;
    for (i=0;i<3;i++) {
      hoPx(g,HO.sea,12+i*3,56+i*2,40-i*6,2);
      hoPx(g,i===1?W:HO.mint,12+i*3+(st||0),56+i*2,6+i,1);
    }
    if (pose !== 'die') hoStone(g,32,58,q[1],true);
  } }); });
})();
if (typeof document === 'undefined' && !Q.b) return;
var b0 = Q.b, kind = b0.kind, sg = b0.sg, pts = b0.pts, poly = b0.poly, ell = b0.ell, disc = b0.disc, bf = b0.bf, pk = b0.pk, dk = b0.dk, lim = b0.lim, sil = b0.sil, kn = b0.kn, put = b0.put, star4 = b0.star4, con = b0.con, marks = b0.marks, mid = b0.mid, pals = b0.pals, bits = b0.bits, trail = b0.trail, at = b0.at, volt = b0.volt, zig = b0.zig, puffs = b0.puffs, st = b0.st, hs = b0.hs, u01 = b0.u01, out = b0.out, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, W = '#ffffff', X = b0.X, U = b0.U;
function reg(id, big, o) { K.reg(id, big, o); }
function two(id, fn) { fn(id, false, DS.SKILLS[DS.wiUlt(id, false)].beats); fn(id, true, DS.SKILLS[DS.wiUlt(id, true)].beats); }

// ───────── 고스트 (그림을 다시 다듬음 · 붓은 K.G): 찬 안개가 길을 따라 깔리고, 두건 쓴 흐린 몸이 잔상을 끌며 적들 한가운데를 지나간다.
//   건너편에서 숨을 내쉬면 적마다 흰 그림자가 뽑혀 나와 모인다. 각성은 세 몸이 겹쳐 유리처럼 깨진다. 안개와 조각이 천천히 걷힌다. 박자와 숫자는 그대로 ─────────
var GH = { ink: '#1c1828', w: '#f4f0ff', m: '#c0b8d8', d: '#6c6488', v: '#a898e8' };
// 흐린 사람 꼴의 잔상 (다시 그림): 안은 거의 비치고 윤곽만 푸른빛 · 흰빛 두 겹으로 빛난다. 가로 띠 여섯이 서로 어긋나 떨려 「위상이 어긋난」 몸으로 보인다. 눈과 얼굴은 없다
function ghWisp(g, ph, a, hollow) {      // 사람 꼴이 아니라 층층이 어긋나며 지직거리는 흰 불꽃
  var b, st = Math.floor(ph * 1.3), n = hollow ? 3 : 6, hh = 50 / n, C = [], i; for (i = 0; i <= 24; i++) { var v = i / 24; C.push([6 * sin(v * 5 + ph) * v, 2 - 50 * v]); } function w(k) { return function (v) { return k * 1.05 * (v < 0.26 ? Math.sqrt(max(0, 1 - Math.pow(1 - v / 0.26, 2))) : Math.pow((1 - v) / 0.74, 1.35)) + 0.05; }; }
  g.save(); g.globalCompositeOperation = 'lighter'; for (b = 0; b < n; b++) { var j = (hs(b, st) - 0.5) * (hollow ? 4 : 9) * (b % 2 ? 1 : -1); g.save(); g.beginPath(); g.rect(-26, -50 + b * hh, 52, hh + 0.3); g.clip(); g.translate(j, 0); g.globalAlpha = a * (hollow ? 0.25 : 0.4); bf(g, GH.v, C, w(14)); if (!hollow) { g.globalAlpha = a * 0.7; bf(g, '#d8ccff', C, w(8.5)); g.globalAlpha = a; bf(g, W, C, w(4.4)); if (b % 2) { g.globalAlpha = a * 0.4; g.fillStyle = W; g.fillRect(-12, -50 + b * hh + hh * 0.4, 24, 0.8); } } g.restore(); }
  g.restore(); g.globalAlpha = 1;
}
// 찬 안개 길 (바닥): 쓰기 전에 옅은 안개가 길을 따라 깔려 범위를 보여 주고, 끝난 뒤에는 서늘한 김이 뭉게뭉게 남아 천천히 걷힌다
kind('gh_mist', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 5) * u01((p.dur - t) / 1.2), k = out(t / 0.45), ca = cos(p.a), sa = sin(p.a), i, d, z = u01((t - p.go) / 0.3), q, tt = G.t(V, t);
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < 7; i++) { d = 8 + i / 6 * (p.D - 8) * k; G.soft(g, x + ca * d, y + 6 + sa * d, 46, '#100c1c', 0.9, 0.6); G.soft(g, x + ca * d, y + 6 + sa * d, 28, '#08060e', 0.8, 0.6); }
  for (i = 0; i < 7; i++) { d = 8 + i / 6 * (p.D - 8) * k; G.soft(g, x + ca * d + sin(tt * 1.1 + i * 1.9) * 7, y + 5 + sa * d + cos(tt * 0.8 + i) * 2.4, 15 + 4 * sin(tt * 1.7 + i), '#f4f0ff', 0.5 + 0.1 * z, 0.6); G.glow(g, x + ca * d, y + 6 + sa * d, 24, GH.v, 0.2, 0.5); }
  for (i = -1; i <= 1; i += 2) G.streak(g, x - sa * i * 14, y + 6 + ca * i * 10, x + ca * p.D * k - sa * i * 14, y + 6 + sa * p.D * k + ca * i * 10, 1.3, GH.m, 0.55 * (1 - z * 0.7));
  if (z > 0) { q = u01((t - p.go) / 2.4); 
    if (p.big && !V.lite) for (i = 0; i < 7; i++) { d = sin(PI * ((t * 0.9 + hs(i, 5)) % 1)); g.globalAlpha = a * d; star4(g, i % 2 ? GH.w : GH.v, x + ca * p.D + (hs(i, 7) - 0.5) * 70, y + 8 + sa * p.D + (hs(i, 9) - 0.5) * 34, 3.2 * d); } }
  g.restore(); g.globalAlpha = 1;
} });
// 걷는 몸: 두건 쓴 흐린 몸이 잔상 셋을 끌며 길을 지나간다. 각성은 셋이 때를 달리해 걷는다 (이미 간 나, 지금 가는 나, 아직 안 간 나)
kind('gh_walk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, i, z, n = p.ts.length, a0 = min(1, f * 9) * min(1, (1 - f) * 6), ca = cos(p.a), sa = sin(p.a);
  for (z = 0; z < n; z++) { var u = X.ease(sg(el, p.ts[z] - 0.5, p.ts[z] + 0.12)), D = u * p.D, fade = n > 1 ? [0.6, 1, 0.75][z] : 1, mv = u > 0 && u < 1; if (!u && z) continue;
    if (mv) G.streak(g, x + ca * max(0, D - 60), y - 12 + sa * max(0, D - 60), x + ca * D, y - 12 + sa * D, 7, z === 1 || n === 1 ? GH.w : GH.v, a0 * fade * 0.4);
    G.pool(g, x + ca * D, y + 4 + sa * D, 18, GH.v, a0 * fade * 0.5); G.glow(g, x + ca * D, y - 12 + sa * D, 26, GH.w, a0 * fade * 0.35);
    for (i = 1; i <= 3; i++) if (u > i * 0.25) put(g, x + ca * p.D * i * 0.25, y + 9 + sa * p.D * i * 0.25, p.s, 1, 0, function () { ghWisp(g, V.calmN ? 0.8 : el * 6 + z + i, a0 * fade * 0.5 * (1 - 0.6 * u01((u - i * 0.25) * 1.6)), true); });      // 지나간 자리에 남는 잔상 셋
    put(g, x + ca * D, y + 9 + sa * D, p.s, 1, 0, function () { ghWisp(g, V.calmN ? 0.8 : el * 12 + z, a0 * fade, false); });
    g.globalAlpha = 1; }
} });
// 지나가는 순간 (한 조각이 모두 그린다): 스친 적마다 찬 고리와 위로 새는 흰 김
kind('gh_chill', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var j, q, k = out(f), a = 1 - f;
  for (j = 0; j < p.Q.length; j++) { q = [p.Q[j][0] * 16 + 8, p.Q[j][1] * 16]; G.slash(g, q[0], q[1], p.a + PI / 2 * (j % 2 ? 1 : -1), 14, f, j % 2 ? GH.v : GH.w, { arc: 2.4, w: 0.28, dir: (p.i + j) % 2 ? 1 : -1, stay: 0.5 }); G.streak(g, q[0], q[1], q[0] + (hs(j, 3) - 0.5) * 8, q[1] - 22 * k, 2.2, GH.w, a * 0.8); G.ring(g, q[0], q[1] + 10, 5 + 16 * k, GH.v, a * a, { w: 1.6 }); if (f < 0.3) G.glow(g, q[0], q[1], 9, W, (1 - f / 0.3) * 0.6); }
  g.globalAlpha = 1;
} });
// 숨을 내쉰다 (한 조각이 모두 그린다): 적마다 흰 그림자가 길게 뽑혀 나와 건너편의 한 점으로 모이고, 모인 자리에서 빛이 핀다
kind('gh_pull', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - sg(f, 0.8, 1), j, q, u, X1, Y1, e = sg(el, 0.55, p.dur);
  for (j = 0; j < p.Q.length; j++) { q = mkAt(V, p.Q[j]); u = X.ease(sg(el, 0.06 + j * 0.03, 0.6 + j * 0.03)); if (u <= 0) continue; X1 = q[0] + (x - q[0]) * u; Y1 = q[1] - 8 + (y - 14 - q[1] + 8) * u - 14 * sin(PI * u);
    if (el < 0.4) G.hit(g, q[0], q[1] - 8, 17, el / 0.4, GH.w, j + 1);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.3 * (1 - u * 0.6); bf(g, GH.v, [[q[0], q[1] - 6], [(q[0] + X1) / 2, (q[1] - 6 + Y1) / 2 - 10 * sin(PI * u)], [X1, Y1]], function (v) { return 3 + 7 * v; }); g.globalAlpha = a * 0.8 * (1 - u * 0.6); bf(g, GH.w, [[q[0], q[1] - 6], [(q[0] + X1) / 2, (q[1] - 6 + Y1) / 2 - 10 * sin(PI * u)], [X1, Y1]], function (v) { return 1 + 3.4 * v; }); g.restore();
    if (u < 1) put(g, X1, Y1 + 14, p.s * 0.62, 0.62 * (1 - u * 0.3), 0.3, function () { ghWisp(g, el * 14 + j, a * 0.95, false); });
    g.globalAlpha = 1; }
  if (e > 0) { G.orb(g, x, y - 14, 7 * (1 - e) + 2, GH.w, (1 - e)); G.flare(g, x, y - 14, 26 * sin(PI * min(1, e * 1.4)), GH.w, 1 - e, 0.3); G.ring(g, x, y + 4, 8 + 150 * out(e), GH.v, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); G.ring(g, x, y + 4, 6 + 90 * out(e), GH.w, (1 - e) * (1 - e) * 0.8, { w: 2 }); if (!V.lite) G.lines(g, x, y - 10, 24 + 40 * e, 60 + 90 * e, 14, 5, GH.w, (1 - e) * 0.5, 0.7); if (!V.lite) G.embers(g, x, y - 4, 30, 40, G.t(V, time), 5, GH.w, 6, 1 - e); }
  g.globalAlpha = 1;
} });
// 겹친 세 몸이 유리처럼 깨진다: 조각은 세 겹 (테 · 몸 · 빛나는 모서리) 으로 흩어져 떨어지고, 가운데서 두 겹 고리와 빠른 줄이 퍼진다
kind('gh_glass', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i, k = sg(f, 0.06, 1), n = V.lite ? 8 : 13, e = u01(f / 0.5);
  if (e < 1) { G.hit(g, x, y - 12, 20, e, GH.v, 4); G.ring(g, x, y + 4, 16 + 90 * out(e), GH.w, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); G.ring(g, x, y + 4, 10 + 60 * out(e), GH.v, (1 - e) * (1 - e) * 0.8, { w: 2 }); }
  for (i = 0; i < n; i++) { var b = i / n * PI * 2 + 0.2, b2 = b + PI * 2 / n, r = p.r * (0.7 + hs(i, 3) * 0.5), d = out(k * 1.5) * (16 + hs(i, 5) * 40);
    put(g, x + cos(b) * d, y - 12 + sin(b) * d * 0.8 + k * k * 30, 1, 1, k * (hs(i, 7) - 0.5) * 5, function () { g.globalAlpha = (1 - k) * 0.9; pk(g, GH.d, i % 3 ? GH.w : GH.m, [[0, 0], [cos(b) * r, sin(b) * r], [cos(b2) * r * 0.8, sin(b2) * r * 0.8]], 1.2); poly(g, W, [[cos(b) * r * 0.3, sin(b) * r * 0.3], [cos(b) * r * 0.95, sin(b) * r * 0.95], [cos(b + 0.12) * r * 0.8, sin(b + 0.12) * r * 0.8]]); });
    g.globalAlpha = 1; if (!V.lite && i % 3 === 0) G.flare(g, x + cos(b) * d * 1.1, y - 12 + sin(b) * d * 0.9 + k * k * 30, 7 * (1 - k), W, 1 - k, b); }
  g.globalAlpha = 1;
} });
// 서린 소용돌이 (한 번 구워 둔다): 희고 보랏빛 나는 안개 결이 가운데로 감겨 든다
function ghSwirl() { return b0.bake('ghSwirl', 420, 420, function (q) { var i, j; q.translate(210, 210); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 90; i++) { var b = hs(i, 2) * PI * 2, r0 = 200 * (0.35 + 0.65 * hs(i, 3)), c = ['#9a88e8', '#d8ccff', '#6c58c0', '#ffffff'][i % 4], w = 3 + 15 * hs(i, 4) * hs(i, 5), P = []; for (j = 0; j <= 24; j++) { var u = j / 24, r = r0 * Math.pow(1 - u, 0.9) + 8, a = b + u * (2.4 + 1.6 * hs(i, 6)); P.push([cos(a) * r, sin(a) * r]); } [[1, 0.05], [0.5, 0.09], [0.16, 0.3]].forEach(function (m) { q.globalAlpha = m[1]; bf(q, c, P, function (v) { return w * m[0] * sin(PI * v); }); }); } q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in'; var gr = q.createRadialGradient(0, 0, 90, 0, 0, 206); gr.addColorStop(0, '#000'); gr.addColorStop(1, '#0000'); q.fillStyle = gr; q.fillRect(-210, -210, 420, 420); }); }
kind('a2gh_well', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = ghSwirl(); if (!G || !im) return; var el = f * p.dur, a = min(1, el / 0.3) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = V.calmN ? 0 : el, r = p.R * (0.5 + 0.5 * G.out(el / 0.6)), i; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, r * 1.8, '#0a0618', 1, 0.58); G.soft(g, x, y, r * 1.4, '#0a0618', 1, 0.58);
  for (i = 0; i < 2; i++) { g.save(); g.translate(x, y); g.scale(1, 0.58); g.rotate(t * (i ? 1.1 : 0.55) + i * 2); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.globalAlpha *= i ? 0.7 : 1; var z = r * (i ? 0.66 : 1.05); g.drawImage(im, -z, -z, z * 2, z * 2); g.restore(); } G.glow(g, x, y, r * 0.35, '#ffffff', 0.35 + 0.15 * sin(t * 3), 0.6); G.ring(g, x, y, r * 0.95, GH.v, 0.5, { w: 1.4, sq: 0.58 }); g.restore();
} });
// 끝내기: 뽑혀 나온 넋들이 소용돌이를 타고 하늘로 솟는다. 길게 꼬리를 끄는 두건 그림자들이 서로 엇갈려 감기며 화면 위로 사라진다
kind('a2gh_rise', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), H = y - S.y + 40, n = V.lite ? 5 : p.big ? 14 : 10, i, j, t = V.calmN ? el * 0.6 : el; y += 4; var q0 = u01(el / 1.2); if (q0 < 1) G.pillar(g, x, y, 42 * (1 - q0 * 0.6), H * 1.1 * G.out(q0 * 3), GH.v, (1 - q0) * 0.7);
  for (i = 0; i < n; i++) { var T = i * 0.13, u = (t - T) / 1.5, P = [], al, z = 0.6 + 0.5 * hs(i, 4); if (u <= 0 || u >= 1.25) continue; al = min(1, u * 5) * (1 - u01((u - 0.85) / 0.4)); function at2(v) { v = max(0, v); var b = i * 2.4 + v * (i % 2 ? 7 : -7), r = (16 + 46 * sin(PI * min(1, v * 0.8 + 0.1))) * (0.7 + 0.5 * hs(i, 5)); return [x + cos(b) * r, y - 12 - Math.pow(v, 1.35) * H + sin(b) * r * 0.28, sin(b)]; }
    for (j = 0; j <= 12; j++) { var o = at2(u - 0.3 * (1 - j / 12)); P.push([o[0], o[1]]); } var hd = at2(u), fr = 0.62 + 0.38 * (hd[2] + 1) / 2; g.save(); g.globalCompositeOperation = 'lighter'; [[11, GH.v, 0.22], [6, '#c8b8ff', 0.4], [2, '#ffffff', 0.7]].forEach(function (m) { g.globalAlpha = al * fr * m[2]; bf(g, m[1], P, function (v) { return m[0] * v * z; }); }); g.restore(); G.glow(g, hd[0], hd[1], 22 * z, '#e8e0ff', al * fr * 0.7);
    put(g, hd[0], hd[1] + 15 * z, (at2(u + 0.02)[0] > hd[0] ? 1 : -1) * z * 0.72, z * 0.72, 0, function () { ghWisp(g, t * 10 + i, al * fr, false); }); g.globalAlpha = 1; }
} });
// 끝내기: 둘레에 유리 상자들이 켜졌다 꺼졌다 하며 두 자리에 겹쳐 떠다닌다. 어긋난 상자가 맞물릴 때마다 하얗게 번쩍인다. 각성은 바깥 상자들까지 돌다가 한순간 모두 제자리를 찾아 커다란 눈꽃 결정이 된다
kind('a2gh_phase', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - G.io((t - p.dur + 1.2) / 1.2)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; var n = V.lite ? 7 : 12, lock = p.big ? u01((t - 1.3) / 0.35) : 0, I = b0.ring(x, y, n, 84, 51, tm * 0.16 * (1 - lock)).map(function (o) { return [o[0], o[1], o[2], 1]; }); if (p.big) I = b0.ring(x, y, 9, 104, 66, -tm * 0.25 * (1 - lock) + 0.3).map(function (o) { return [o[0], o[1], o[2] + 20, 0.8]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; G.soft(g, x, y, 112, '#140c28', 0.6, 0.6); function cube(cx, cy, s, r, a) { var c1 = cos(r), s1 = sin(r), P = [[c1, s1], [-s1, c1], [-c1, -s1], [s1, -c1]].map(function (q) { return [cx + q[0] * s, cy + q[1] * s * 0.5]; }), hh = s * 1.5; g.globalAlpha = al * a; for (var m = 0; m < 4; m++) { var A = P[m], B = P[(m + 1) % 4]; if (A[1] + B[1] < 2 * cy) continue; g.fillStyle = A[0] + B[0] < 2 * cx ? '#a890f0a0' : '#5c48a0a0'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.lineTo(B[0], B[1] - hh); g.lineTo(A[0], A[1] - hh); g.fill(); } g.fillStyle = '#f0e8ffb8'; g.beginPath(); P.forEach(function (q, m) { g[m ? 'lineTo' : 'moveTo'](q[0], q[1] - hh); }); g.fill(); [['#2c1c58', 2.5], ['#ffffff', 1.1]].forEach(function (w) { g.strokeStyle = w[0]; g.lineWidth = w[1]; g.lineJoin = 'round'; g.beginPath(); P.forEach(function (q, m) { var B = P[(m + 1) % 4]; g.moveTo(q[0], q[1]); g.lineTo(B[0], B[1]); g.moveTo(q[0], q[1] - hh); g.lineTo(B[0], B[1] - hh); g.moveTo(q[0], q[1]); g.lineTo(q[0], q[1] - hh); }); g.stroke(); }); g.globalAlpha = al; }
  if (lock > 0) { G.glow(g, x, y, 104, '#d8c8ff', 0.7 * lock, 0.6); for (i = 0; i < 6; i++) { var a = i * PI / 3 + PI / 6, L = 92 * G.out(lock), D = [[x, y], [x + cos(a) * L, y + sin(a) * L * 0.6]]; bf(g, '#5840a8', D, 3.6); bf(g, '#f4ecff', D, 2.1); for (j = 1; j < 5; j++) { var v = j / 5, bx = x + cos(a) * L * v, by = y + sin(a) * L * 0.6 * v, l2 = (25 - j * 3) * lock; [-1, 1].forEach(function (s) { var a2 = a + s * 1, E = [[bx, by], [bx + cos(a2) * l2, by + sin(a2) * l2 * 0.6]]; bf(g, '#5840a8', E, 2.5); bf(g, '#ffffff', E, 1.3); }); } } if (t < 2.2) { G.ring(g, x, y, 20 + 100 * G.out((t - 1.3) / 0.9), '#ffffff', 1 - (t - 1.3) / 0.9, { w: 5, sq: 0.6 }); } }
  I.forEach(function (o) { var k = o[2], T = 0.04 + (k % 20) * 0.06 + (k > 19 ? 0.4 : 0), u = G.back((t - T) / 0.3), s = (o[1] < y ? 12.5 : 10.5) * o[3] * (0.85 + 0.3 * hs(k, 3)) * u, st2 = V.calmN ? 0 : Math.floor(t * 8 + k * 0.7), jit = (1 - lock) * (V.calmN ? 0.4 : 1), dx = (hs(k, st2) - 0.5) * 26 * jit, dy = (hs(k, st2 + 4) - 0.5) * 12 * jit, near = Math.hypot(dx, dy) < 4.5, fl = 9 + 4 * sin(tm * 2 + k); if (t < T) return; fl *= 1 - lock * 0.7; G.shadow(g, o[0], o[1] + 2, s, 0.35); cube(o[0] + dx, o[1] - fl + dy, s, k + tm * 0.5 * (1 - lock), 0.32 * (1 - lock)); cube(o[0], o[1] - fl, s, k + tm * 0.5 * (1 - lock), hs(k, st2 + 9) > 0.16 || lock ? 0.95 : 0.3); if (near && !V.calmN) { G.glow(g, o[0], o[1] - fl - s * 0.7, s * 2.6, '#ffffff', 0.8 * (1 - lock)); G.flare(g, o[0], o[1] - fl - s, 22, '#ffffff', 0.9 * (1 - lock), k); } });
  for (i = 0; i < (V.lite ? 6 : 20); i++) { var q = (tm * 0.36 + hs(i, 3)) % 1; g.globalAlpha = al * sin(PI * q); g.fillStyle = i % 2 ? '#ffffff' : '#c8b0ff'; g.fillRect(x + (hs(i, 5) - 0.5) * 180, y + 30 - 100 * q, 7 * hs(i, 6) + 2, 1.3); } g.restore(); g.globalAlpha = 1;
} });
two('ghost', function (id, big, B) { var Z = B[B.length - 1]; reg(id, big, { motion: big ? '때를 달리해 세 번 걷고 겹치기' : '적들을 걸어서 지나가기',
  cast: function (c) {
    con(c); var D = 100, o = c.o;
    c.dim(Z + (big ? 1.3 : 0.15)).castPose(GH.w).sfx('curse'); K.G.buzz(c, 14);
    c.gh = [c.fx('gh_mist', { x: o[0], y: o[1], a: c.a0, D: D, big: big, go: Z, dur: Z + 2.6 }), c.fx('gh_walk', { x: o[0], y: o[1], a: c.a0, s: c.s0, D: D, ts: B.slice(0, B.length - 1), dur: Z + 0.25 })];
    c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: big ? '어디에도 없어.' : '지나갈게.', s: c.s0, c: [GH.ink, GH.w, GH.ink], dur: 0.8 });
  },
  beat: function (c, i, L) {
    var X1 = c.o[0] + cos(c.a0) * 6.2, Y1 = c.o[1] + sin(c.a0) * 6.2, Q = [];
    if (!L) { c.hits(function (x, y) { Q.push([x, y]); bits(c, x, y, [GH.w, GH.v], 2); }, 6); c.fx('gh_chill', { x: c.o[0], y: c.o[1], a: c.a0, Q: Q, i: i, dur: 0.4 }); c.sfx('dark').shake(0.13).stop(0.02).light(c.cx, c.cy, 34, GH.v, 0.5, 0.3); K.G.buzz(c, 24); return; }
    Q = marks(c).slice(0, 6);
    var GX = c.o[0] + cos(c.a0) * 3.6, GY = c.o[1] + sin(c.a0) * 3.6; c.at(0.4, function (c2) { if (c.ghCut) return; c2.sfx('magic').sfx('tellTick'); c.gh.push(c2.fx('a2gh_phase', { B: (big ? 1.6 : 1), x: GX, y: GY, big: big, dur: big ? 5 : 4.4 })); K.G.buzz(c2, [10, 30, 10, 50, 10, 20, 10]); if (big) c2.at(b0.unw(1.3, (big ? 1.6 : 1)), function (c3) { if (!c.ghCut) { c3.boom('frost').sfx('iceBreak').shake(0.3); K.G.buzz(c3, 80); } }); }); c.gh.push(c.fx('a2gh_well', { x: GX, y: GY, R: big ? 96 : 84, dur: 3 })); c.gh.push(c.fx('a2gh_rise', { x: GX, y: GY, big: big, dur: 1.5 })); c.sfx('sha_soul'); if (big) c.fx('gh_glass', { x: X1, y: Y1, r: 34, dur: 1.1 });
    if (Q.length) c.fx('gh_pull', { x: X1, y: Y1, s: c.s0, Q: Q, dur: 1.0 });
    c.boom('dark').shake(big ? 0.4 : 0.3).stop(big ? 0.09 : 0.07).flash(W, 0.12).wash(GH.v, 0.08, 0.6).light(X1, Y1, 46, GH.w, 0.7, 0.5); K.G.buzz(c, [80, 40, 150]); if (big) c.sfx('iceBreak');
    Q.forEach(function (q) { bits(c, q[0], q[1], [GH.w, GH.m], c.lite ? 2 : 5); });
    c.at(0.2, function () { c.shake(0.14); }); c.at(0.42, function () { c.shake(0.07); });
  },
  cancel: function (c) { c.ghCut = true; (c.gh || []).forEach(function (p) { if (p) p.t = p.dur; }); } }); });

// ───────── 리바이 (8.9.30 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 두 줄을 쏘고 칼날 바퀴가 되어 적 사이를 구른다. 지나간 길은 비질한 듯 쓸리고, 내려서서 칼을 닦는다.
//   각성은 먼지 한 톨에 다시 돌아 화면 위까지 솟는 회오리를 세우고, 걷힌 자리의 풀이 반짝인다. 박자와 숫자는 그대로, 그림만 바꿨다 ─────────
var RB = { ink: '#1c2430', st: '#d0dce4', w: '#ffffff', g: '#a8d8e0', cape: '#40584c', grass: '#b8f080', dust: '#b89c78' };
function rbWire(g, x0, y0, x1, y1, a) { g.globalAlpha = a; bf(g, RB.ink, [[x0, y0], [x1, y1]], 0.8); g.globalAlpha = a * 0.7; bf(g, RB.w, [[x0, y0 - 0.5], [x1, y1 - 0.5]], 0.25); }
// 줄 쏘기: 허리에서 두 줄이 하늘로 튀어 나가 박히고, 등 뒤로 흰 김이 터진다
kind('rb_hook', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, q = out(f / 0.7), i, A; if (!G) return; g.save();
  for (i = 0; i < 2; i++) { A = p.A[i]; rbWire(g, x, y - 9, x + (A[0] - x) * q, y - 9 + (A[1] - y + 9) * q, 1); g.globalAlpha = 1; G.flare(g, x + (A[0] - x) * q, y - 9 + (A[1] - y + 9) * q, 5 + 4 * q, RB.w, 0.9, i); }
  G.puff(g, x - p.s * 8, y - 4, f, 5, '#f4f8fa', 0.6, { n: 6, r: 16, s: 6, rise: 3 }); if (!V.lite) G.lines(g, x, y - 8, 8, 20 + 16 * f, 8, 3, RB.w, (1 - f) * 0.7);
  g.restore(); g.globalAlpha = 1;
} });
// 칼날 바퀴: 두 줄에 매달려 돌며 길을 따라 구른다. 뒤로 바람 띠(번짐 · 흰 몸 · 밝은 심)와 비질 같은 가는 결, 흰 김이 남는다. 바퀴는 도는 초승달 둘과 망토 두른 몸
kind('rb_roll', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.P, n = P.length - 1, u = min(1, f / 0.94) * n, c = at(P, min(n - 0.001, u)), a = min(1, f * 10) * min(1, (1 - f) * 8), t = V.calmN ? 0.4 : f * p.dur * 27 * p.s, i, T = [], cx = c[0], cy = c[1] - 9, A0;
  if (!G) return;
  for (i = 0; i <= 14; i++) { A0 = at(P, max(0, u - (14 - i) * 0.9)); T.push([A0[0], A0[1] - 9]); }
  g.save(); g.globalAlpha *= a; A0 = g.globalAlpha;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A0 * 0.28; bf(g, RB.g, T, function (v) { return 15 * v; }); g.globalAlpha = A0 * 0.75; bf(g, RB.w, T, function (v) { return 7.5 * v; }); g.globalAlpha = A0; bf(g, RB.w, T, function (v) { return 2.6 * v; }); g.restore();
  for (i = -2; i <= 2; i++) { g.globalAlpha = A0 * 0.55; bf(g, i % 2 ? RB.g : RB.w, T.map(function (q) { return [q[0], q[1] + i * 4.4]; }), 0.7); }
  g.globalAlpha = A0;
  if (!V.lite) { G.puff(g, T[5][0], T[5][1] + 4, (f * 6) % 1, 3, '#f4f8fa', 0.4, { n: 4, r: 9, s: 5, rise: 4 }); G.puff(g, T[10][0], T[10][1] + 4, (f * 6 + 0.5) % 1, 7, '#f4f8fa', 0.45, { n: 4, r: 8, s: 4, rise: 3 }); }
  for (i = 0; i < 2; i++) rbWire(g, cx, cy, p.A[i][0], p.A[i][1], A0);
  g.globalAlpha = A0; G.shadow(g, c[0], c[1] + 4, 10, 0.3); G.glow(g, cx, cy, 22, RB.w, 0.4);
  for (i = 0; i < 2; i++) G.slash(g, cx, cy, t + i * PI, 21, 0.3, i ? RB.g : RB.w, { arc: 2.8, w: 0.42, dir: p.s, tail: 0.2 });
  put(g, cx, cy, 1, 1, t, function () { for (i = 0; i < 2; i++) { g.save(); g.rotate(i * PI); g.globalAlpha = A0; pk(g, RB.ink, RB.st, [[5, -2], [25, -4], [28, -1.4], [6, 2]], 1.5); bf(g, RB.w, [[8, -1.6], [24, -3]], 0.5); g.restore(); } g.globalAlpha = A0; dk(g, RB.ink, RB.cape, 0, 0, 6.4, 6.4, 2); poly(g, '#6a8c7a', [[-4, -3.6], [0, -5.4], [3.4, -3], [0, -1.4]]); poly(g, '#2c4036', [[-4.4, 1.4], [0, 3], [4.4, 1.4], [0, 5.4]]); });
  g.restore(); g.globalAlpha = 1;
} });
// 비질 자국 (바닥): 바퀴가 지나간 만큼 길을 따라 가는 결이 남고, 깨끗해진 자리에 작은 빛이 반짝이다 천천히 옅어진다
kind('rb_broom', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var P = p.P, n = P.length - 1, t = f * p.dur, u = u01((t - p.t0) / p.go), m = max(1, Math.floor(u * n)), T = P.slice(0, m + 1), a = min(1, t * 8) * u01((p.dur - t) / 1.3), i, k, q;
  if (u <= 0 || T.length < 2) return;
  g.save(); g.globalAlpha = a * 0.16; bf(g, RB.grass, T, function (v) { return 13 * sin(PI * min(1, v * 1.1 + 0.05)); });
  for (i = -3; i <= 3; i++) { g.globalAlpha = a * (i % 2 ? 0.4 : 0.55); bf(g, i % 2 ? RB.g : RB.w, T.map(function (q, j) { return [q[0] + sin(j * 0.9 + i) * 0.8, q[1] + 7 + i * 3.2]; }), function (v) { return 0.9 * sin(PI * min(1, v + 0.04)); }); }
  if (!V.lite) for (i = 0; i < 7; i++) { q = at(P, hs(i, 3) * m * 0.98); k = sin(PI * ((t * 0.9 + hs(i, 5)) % 1)); g.globalAlpha = a * k; star4(g, W, q[0] + (hs(i, 7) - 0.5) * 18, q[1] + 6 + (hs(i, 9) - 0.5) * 12, 2.6 * k); }
  g.restore(); g.globalAlpha = 1;
} });
// 베인 자리들 (한 조각이 모두 그린다): 박자마다 방향이 다른 초승달 하나씩, 끝내기는 엇갈린 둘과 고리
kind('rb_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, w, px, py, an, R = p.big ? 19 : 13; if (!G) return;
  for (j = 0; j < Q.length; j++) {
    w = Q[j][2] != null && V.vu ? V.vu[Q[j][2]] : null; px = (w ? w.x : Q[j][0]) * 16 + 8; py = (w ? w.y : Q[j][1]) * 16 + 2; an = p.i * 1.9 + j * 1.1 - 0.6;
    G.slash(g, px, py, an, R, f, j % 2 ? RB.g : RB.w, { arc: 2.5, w: 0.3, dir: (p.i + j) % 2 ? 1 : -1, stay: 0.5 });
    if (p.big) { G.slash(g, px, py, an + PI / 2 + 0.3, R * 0.9, f, RB.w, { arc: 2.3, w: 0.26, dir: (p.i + j) % 2 ? -1 : 1, stay: 0.5 }); G.ring(g, px, py + 8, 6 + 22 * out(f), RB.g, (1 - f) * (1 - f), { w: 2 }); }
    if (f < 0.25) G.glow(g, px, py, R * 0.9, W, (1 - f / 0.25) * 0.7);
    if (!V.lite) G.sparks(g, px, py, f, p.i * 5 + j, W, { n: p.big ? 8 : 4, r: p.big ? 26 : 16, up: 0.4, len: 5, w: 1 });
  }
} });
// 쓸려 오른 흙먼지 (한 조각이 모두 그린다): 끝내기에 맞은 자리마다 세 겹 먼지 뭉치가 일어 쓸린 쪽으로 밀리며 천천히 걷힌다
kind('rb_dust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, t = f * p.dur, a = min(1, t * 9) * u01((p.dur - t) / 1.2) * 0.55, k = out(t / 0.8), j, i, px, py, s; if (!G) return;
  for (j = 0; j < Q.length; j++) for (i = 0; i < (V.lite ? 2 : 3); i++) {
    px = Q[j][0] * 16 + 8 + p.s * (6 + 14 * k) * (0.5 + hs(j * 3 + i, 2)) + (hs(j * 3 + i, 4) - 0.5) * 12; py = Q[j][1] * 16 + 10 - i * 4 - t * (3 + 3 * hs(j * 3 + i, 6)); s = 6 + 5 * k + t * 1.5;
    G.soft(g, px + 1.5, py + 2, s, '#5a4a38', a); G.soft(g, px, py, s * 0.9, RB.dust, a * 0.9); G.soft(g, px - s * 0.25, py - s * 0.3, s * 0.5, '#e4d4b8', a * 0.6);
  }
  if (t < 0.5) for (j = 0; j < 5; j++) { px = x - p.s * 70 + p.s * 150 * out(t / 0.3); G.streak(g, px - p.s * (44 + 16 * hs(j, 8)), y + 8 + (j - 2) * 9 + sin(j) * 3, px, y + 8 + (j - 2) * 9, 1.1, j % 2 ? RB.g : W, (1 - t / 0.5) * 0.8); }      // 한 번 훑고 가는 바람결
  g.globalAlpha = 1;
} });
// 회오리: 바람 띠가 층층이 돌며 화면 위까지 솟는다 (위로 갈수록 넓다). 흙먼지와 풀잎이 빨려 오르고, 끝에 바깥으로 터져 흩어진다
kind('rb_swirl', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, t = V.calmN ? 0 : el * 11, grow = out(el / (p.go * 0.8)), e = u01((el - p.go) / (p.dur - p.go)), a = min(1, f * 7) * (1 - e * e), top = max(90, min(190, y - V.cam.y + 14)) * grow, N = V.lite ? 6 : 10, i, j, h, r, P, b, A, k;
  g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  G.pool(g, x, y + 6, 40, RB.g, 0.5); G.pillar(g, x, y + 8, 10 + 14 * e, top, RB.g, 0.4 * (1 - e));
  g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < N; i++) {
    h = i / (N - 1) * top; r = (16 + i * 5.4) * (0.6 + 0.4 * grow) * (1 + 2.4 * out(e)); P = [];
    for (j = 0; j <= 14; j++) { b = t * (1.25 - i * 0.04) + i * 1.7 + j / 14 * 4.2; P.push([x + cos(b) * r, y + 8 - h + sin(b) * r * 0.32]); }
    g.globalAlpha = A * 0.25; bf(g, RB.g, P, function (v) { return 8 * sin(PI * v); }); g.globalAlpha = A * 0.8; bf(g, i % 2 ? RB.g : RB.w, P, function (v) { return 3.6 * sin(PI * v); }); g.globalAlpha = A; bf(g, RB.w, P, function (v) { return 1.1 * sin(PI * v); });
  }
  g.restore();
  for (i = 0; i < (V.lite ? 8 : 18); i++) {      // 빨려 오르는 흙먼지와 풀잎
    k = (el * 1.3 + hs(i, 3)) % 1; b = t * 0.8 + i * 1.3; r = (18 + k * 44) * (1 + 2 * out(e)); h = k * top * 0.9; g.globalAlpha = A * sin(PI * k);
    if (i % 3) G.soft(g, x + cos(b) * r, y + 8 - h + sin(b) * r * 0.3, 3 + 3 * k, i % 2 ? RB.dust : '#8a7458', 0.8); else put(g, x + cos(b) * r, y + 8 - h + sin(b) * r * 0.3, 1, 1, b * 3, function () { poly(g, '#3a7a3a', [[-3.6, 1], [3.6, 0], [-3.6, -1]]); poly(g, RB.grass, [[-3, 0.4], [3, 0], [-3, -0.5]]); });
  }
  g.globalAlpha = A;
  if (el >= p.go) { G.ring(g, x, y + 6, 14 + 90 * out(e), RB.w, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.6 }); if (e < 0.25) G.glow(g, x, y - 20, 70, W, (1 - e / 0.25) * 0.8); if (!V.lite) G.lines(g, x, y - 10, 30 + 40 * e, 56 + 70 * e, 12, 3, W, (1 - e) * 0.6); }
  g.restore(); g.globalAlpha = 1;
} });
// 걷힌 자리 (바닥): 먼지가 걷혀 풀빛이 환해지고 작은 빛이 여기저기 반짝인다. 천천히 옅어진다
kind('rb_clean', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = min(1, t * 5) * u01((p.dur - t) / 1.2), e = u01(t / 0.6), i, k; if (!G) return;
  g.save(); g.globalAlpha *= a; G.glow(g, x, y + 4, 58, RB.grass, 0.4, 0.72); G.ring(g, x, y + 4, 10 + 50 * out(e), W, (1 - e) * 0.8, { w: 1.6, sq: 0.72 });
  for (i = 0; i < (V.lite ? 6 : 14); i++) { k = sin(PI * ((t * 0.8 + hs(i, 5)) % 1)); g.globalAlpha = a * k; star4(g, i % 3 ? W : RB.grass, x + (hs(i, 7) - 0.5) * 92, y + 4 + (hs(i, 9) - 0.5) * 60, 3.4 * k); }
  g.restore(); g.globalAlpha = 1;
} });
// 내려서서 칼을 닦는다: 비스듬히 든 칼날 위로 흰 천이 쓱 지나가고, 지나간 날이 빛난다. 끝에서 날끝이 반짝
kind('rb_wipe', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = min(1, f * 7) * min(1, (1 - f) * 4), u = X.ease(sg(f, 0.15, 0.7)), ang = p.s > 0 ? -0.95 : PI + 0.95, bx = x + p.s * 7, by = y - 8, ca = cos(ang), sa = sin(ang), L = 6 + u * 24, k; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.blade(g, bx, by, ang, 26, 1.7, RB.st, { hilt: '#3a3030', guard: '#8a96a0' });
  G.streak(g, bx + ca * 6, by + sa * 6, bx + ca * L, by + sa * L, 0.9, W, 0.9 * u);      // 닦인 날의 빛
  put(g, bx + ca * L, by + sa * L, 1, 1, ang, function () { pk(g, RB.ink, W, [[-3, -3.4], [2.2, -3.8], [3.2, 2.6], [0, 4.6], [-3.2, 2.8]], 1.1); poly(g, '#d4dce6', [[-2.2, 0.8], [2.6, 0.4], [2.6, 2.2], [0, 3.8], [-2.6, 2.4]]); });
  if (!V.lite && f > 0.15 && f < 0.7) G.sparks(g, bx + ca * L, by + sa * L, sg(f, 0.15, 0.7), 5, RB.dust, { n: 5, r: 10, up: 0.1, len: 2, w: 0.8, grav: 10 });
  if (f > 0.62) { k = sin(PI * sg(f, 0.62, 1)); G.flare(g, bx + ca * 31, by + sa * 31, 13 * k, W, k, 0.4); G.ring(g, bx + ca * 31, by + sa * 31, 4 + 12 * sg(f, 0.62, 1), W, k * 0.6, { w: 0.9, sq: 1, core: false }); }
  g.restore(); g.globalAlpha = 1;
} });
// 끝내기: 화면을 가로지르는 은빛 칼바람이 열 줄기 스쳐 가고, 커다란 빗자루가 바닥을 한 번에 쓸어 낸다
kind('a2rb_gale', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, i, j, n = V.lite ? 5 : 11; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < n; i++) { var T = i * 0.045, u = (el - T) / 0.3; if (u <= 0 || u >= 1) continue; var an = -0.9 + 1.8 * hs(i, 3) + (i % 2 ? PI : 0), e = (hs(i, 5) - 0.5) * 74, L = 128, bow = (i % 2 ? 1 : -1) * (26 + 22 * hs(i, 7)), C = [], cu = min(1, u * 2.2), fr = u01((u - 0.3) / 0.7); for (j = 0; j <= 16; j++) { var v = fr * 0.8 + (cu - fr * 0.8) * j / 16, d = -L + 2 * L * v, o = e + bow * (1 - Math.pow(2 * v - 1, 2)); C.push([x + cos(an) * d - sin(an) * o, y + (sin(an) * d + cos(an) * o) * 0.72]); } var w = 7.5 * (1 - u); g.globalAlpha = 0.5; bf(g, '#70b8d0', C, function (v) { return w * sin(PI * v); }); g.globalAlpha = 1; bf(g, '#ffffff', C, function (v) { return w * 0.42 * sin(PI * v); }); } g.restore(); g.globalAlpha = 1;
} });
function rbBroom() { return b0.bake('rbBroom', 150, 250, function (q) { var i; q.lineJoin = 'round'; q.fillStyle = RB.ink; q.fillRect(66, 0, 18, 150); var gr = q.createLinearGradient(68, 0, 82, 0); gr.addColorStop(0, '#e0b070'); gr.addColorStop(1, '#8c5c34'); q.fillStyle = gr; q.fillRect(69, 0, 12, 150); q.beginPath(); q.moveTo(46, 138); q.lineTo(104, 138); q.lineTo(140, 244); q.lineTo(10, 244); q.closePath(); q.lineWidth = 8; q.strokeStyle = RB.ink; q.stroke(); q.fillStyle = '#e8c878'; q.fill(); q.save(); q.clip(); for (i = 0; i < 40; i++) { q.strokeStyle = i % 3 ? '#a87838' : '#fff0b8'; q.lineWidth = 2; var v = (i + 0.5) / 40; q.beginPath(); q.moveTo(48 + 54 * v, 138); q.quadraticCurveTo(40 + 70 * v, 190, 8 + 134 * v, 248); q.stroke(); } q.restore(); q.fillStyle = RB.ink; q.fillRect(42, 128, 66, 20); q.fillStyle = '#58806c'; q.fillRect(46, 131, 58, 14); q.fillStyle = '#a8d0b8'; q.fillRect(46, 131, 58, 4); }); }
kind('a2rb_shine', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 쓸고 간 바닥이 반들반들한 돌바닥으로 드러나고 비눗방울과 반짝임이 떠다닌다. 먼지는 한쪽에 소복이 쌓인다
  var G = K.G, im = rbBroom(); if (!G || !im) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.3) / 1.3), t = V.calmN ? 0.4 : el, s = p.s, k = X.ease(u01((el - 0.15) / 0.75)), i, j, Rx = 96, Ry = 54, bx = x + s * (-Rx - 18 + (2 * Rx + 44) * k); y += 8; g.save(); g.globalAlpha = a; g.save(); g.beginPath(); if (s > 0) g.rect(x - 140, y - 90, bx - x + 140, 180); else g.rect(bx, y - 90, x + 140 - bx, 180); g.clip(); g.beginPath(); for (i = 0; i <= 44; i++) { var b = i / 44 * PI * 2, r = 1 + 0.05 * sin(b * 9); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * Rx * r, y + sin(b) * Ry * r); } g.lineWidth = 4; g.strokeStyle = '#3c4c54'; g.stroke(); g.fillStyle = '#a8bcc4'; g.fill(); g.clip(); for (j = -4; j < 5; j++) for (i = -6; i < 7; i++) { g.fillStyle = (i + j) % 2 ? '#c8dade' : '#90a8b4'; var px = x + i * 19 + j * 5, py = y + j * 13; pts(g, [[px, py], [px + 18, py], [px + 23, py + 12], [px + 5, py + 12]]); g.fill(); } var sh = ((t * 0.5) % 1.5) * 260 - 130; g.globalAlpha = a * 0.5; poly(g, '#ffffff', [[x + sh, y - 60], [x + sh + 26, y - 60], [x + sh - 20, y + 60], [x + sh - 46, y + 60]]); g.globalAlpha = a * 0.35; poly(g, '#ffffff', [[x + sh + 34, y - 60], [x + sh + 42, y - 60], [x + sh - 4, y + 60], [x + sh - 12, y + 60]]); g.restore(); g.globalAlpha = a;
  for (i = 0; i < (V.lite ? 7 : 18); i++) { var c = i * 2.4, d = Math.sqrt((i + 1) / 18), qx = x + cos(c) * Rx * 0.92 * d, qy = y + sin(c) * Ry * 0.92 * d, tw = Math.pow(max(0, sin(t * 2.6 + i * 1.9)), 3); if ((qx - bx) * s < 0 && tw > 0.05) { star4(g, '#ffffff', qx, qy, 6.4 * tw); G.glow(g, qx, qy, 9 * tw, RB.g, 0.7); } } for (i = 0; i < 11; i++) { var q = (t * 0.34 + hs(i, 3)) % 1, ux = x + (hs(i, 5) - 0.5) * 180, uy = y + 30 - 92 * q; if ((ux - bx) * s < 0) G.ring(g, ux + 4 * sin(q * 9 + i), uy, 2.4 + 3.4 * hs(i, 7), '#e8fbff', a * sin(PI * q), { w: 1.1, sq: 1 }); } var P0 = x + s * (Rx + 7); if (k > 0.6) for (i = 0; i < 13; i++) { var h = u01((k - 0.6) / 0.4), dz = 5 + 5 * hs(i, 9); disc(g, '#4c3c2c', P0 + (hs(i, 11) - 0.5) * 22, y + 14 - 12 * hs(i, 12) * h, dz * h + 1, (dz * h + 1) * 0.8); } if (k > 0.6) for (i = 0; i < 13; i++) { h = u01((k - 0.6) / 0.4); dz = 5 + 5 * hs(i, 9); disc(g, i % 2 ? '#b89c78' : '#94785a', P0 + (hs(i, 11) - 0.5) * 22, y + 13 - 12 * hs(i, 12) * h, dz * h, dz * h * 0.76); }
  if (k > 0 && el < 1.5) { var ba = 1 - u01((el - 1.1) / 0.4); g.globalAlpha = ba; g.save(); g.translate(bx, y + 22); g.rotate(s * (-0.5 + 0.35 * sin(k * PI))); g.imageSmoothingEnabled = true; g.drawImage(im, -36, -122, 73, 122); g.restore(); if (k < 1 && !V.lite) for (i = 0; i < 9; i++) { var dq = (el * 3 + i / 9) % 1; g.globalAlpha = 0.7 * (1 - dq); disc(g, i % 2 ? '#d8c4a0' : '#b89c78', bx + s * (12 + 36 * dq), y + 16 - 60 * (i / 9) * dq - 8 * (i % 3), 3 + 7 * dq, 2.6 + 5 * dq); } } g.restore();
} });
two('ribawi', function (id, big, B) { var Z = B[B.length - 1]; reg(id, big, { motion: big ? '다시 돌아 소용돌이 일으키기' : '바퀴처럼 돌며 적 사이 구르기',
  cast: function (c) {
    con(c); var o = c.o, H = marks(c).slice(0, 4), M = mid(H, c), P = [[o[0], o[1]]].concat(H.length ? H : [[c.cx, c.cy]]), mx = M[0] * 16 + 8, my = M[1] * 16 + 8, A = [[mx - 54, my - 118], [mx + 54, my - 118]], R = [], i, b;
    P.push([M[0] + c.s0 * 2.4, M[1] - 0.6]); P = trail(P.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }), 6);
    c.dim(Z + (big ? 0.7 : 0.15)).castPose(RB.w).sfx('hook').pose('sink', 0.12, 3); K.G.buzz(c, [14, 30, 14]);
    c.fx('rb_hook', { x: o[0], y: o[1], A: A, s: c.s0, dur: 0.17 });
    c.fx('rb_broom', { x: o[0], y: o[1], P: P, t0: 0.12, go: (B[3] - 0.04) * 0.94, dur: Z + 2.4 });
    if (big) c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: '먼지가 남았군.', s: c.s0, dur: 0.7 });
    c.at(0.12, function () { c.sfx('whirl').fx('rb_roll', { x: o[0], y: o[1], s: c.s0, P: P, A: A, dur: B[3] - 0.04 }); });
    if (big) c.at(B[4] - 0.4, function () {      // 다시 돈다: 가운데를 두 바퀴 돌며 회오리를 세운다
      for (i = 0; i <= 24; i++) { b = i / 24 * PI * 4 * -c.s0; R.push([mx + cos(b) * (34 - i * 0.7), my + sin(b) * (34 - i * 0.7) * 0.5]); }
      c.sfx('whirl').fx('rb_swirl', { x: M[0], y: M[1], go: 0.4 + B[5] - B[4], dur: 0.4 + B[5] - B[4] + 0.6 }); c.fx('rb_roll', { x: M[0], y: M[1], s: -c.s0, P: R, A: A, dur: 0.4 + B[5] - B[4] }); K.G.buzz(c, [12, 50, 12, 50, 12, 50, 12, 50, 12]);
    });
  },
  beat: function (c, i, L) {
    var Q = marks(c).slice(0, 4), heavy = L || (big && i >= 4), M;
    c.sfx('slash').shake(L ? 0.3 : heavy ? 0.2 : 0.13).stop(L ? 0.06 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 22);
    if (Q.length) c.fx('rb_nick', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: heavy, dur: heavy ? 0.45 : 0.28 });
    c.hits(function (x, y) { c.burst(x, y - 0.3, [RB.w, RB.g], c.lite ? 1 : heavy ? 5 : 2, { spd: 60, up: 26, life: 0.35 }); }, 4);
    if (!L) return;
    M = mid(Q, c); c.boom('slash').flash(W, 0.07).light(M[0], M[1], 40, RB.g, 0.6, 0.4);
    c.fx('a2rb_gale', { x: M[0], y: M[1], dur: 0.9 }); c.at(0.3, function () { c.sfx('swoosh').fx('a2rb_shine', { x: M[0], y: M[1], s: c.s0, dur: 4.3 }); K.G.buzz(c, [14, 40, 14, 40, 14]); });
    c.fx('rb_dust', { x: M[0], y: M[1], Q: Q, s: c.s0, dur: 2.2 }); if (big) c.fx('rb_clean', { x: M[0], y: M[1], dur: 2.6 });
    c.at(0.24, function () { c.sfx('swoosh').fx('rb_wipe', { x: c.V.vu[c.u.id] ? c.u.x : c.ux, y: c.V.vu[c.u.id] ? c.u.y : c.uy, s: c.s0, dur: 1.0 }); });
    c.at(0.24 + 0.68, function () { c.sfx('blink'); });
  } }); });

// ───────── 미카사 (그림을 다시 다듬음 · 붓은 sk2_gfx.js 의 K.G): 목도리를 올리면 둘레가 조용해지고, 붉은 띠가 적의 등 뒤를 차례로 지나간다.
//   칼자국은 소리 없이 희게 그어졌다가 조금 뒤에 붉게 벌어진다. 끝나면 붉은 천 조각이 내려앉고 땅의 자국이 천천히 옅어진다. 박자와 숫자는 그대로 ─────────
var MK = { ink: '#1c1018', r: '#e02c40', lit: '#ffa8a8', st: '#dce4ec', dk: '#2a0a12' };
function mkAt(V, q) { var w = q[2] != null && V.vu ? V.vu[q[2]] : null; return [(w ? w.x : q[0]) * 16 + 8, (w ? w.y : q[1]) * 16 + 8]; }
// 여는 장면 (바닥): 발밑에서 흰 고리가 오므라들며 소리가 멎고, 겨눈 적마다 붉은 표적이 하나씩 켜진다
kind('mk_hush', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 0.3), j, q, k, e; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.pool(g, x, y, 26, MK.r, 0.5); for (j = 0; j < 2; j++) { e = u01((t - j * 0.16) / 0.5); if (e > 0 && e < 1) G.ring(g, x, y + 4, 78 * (1 - out(e)) + 8, j ? MK.lit : W, e * 0.8, { w: 1.4 }); }
  for (j = 0; j < p.Q.length; j++) { q = mkAt(V, p.Q[j]); k = u01((t - 0.12 - j * 0.1) / 0.22); if (k <= 0) continue; e = G.back(k);
    G.soft(g, q[0], q[1] + 5, 15, MK.dk, 0.55 * k, 0.5); G.ring(g, q[0], q[1] + 5, 22 - 10 * e, MK.r, 0.9 * k, { w: 1.5 });
    G.streak(g, q[0] - 22 + 8 * e, q[1] + 5, q[0] - 9, q[1] + 5, 1, MK.r, k); G.streak(g, q[0] + 22 - 8 * e, q[1] + 5, q[0] + 9, q[1] + 5, 1, MK.r, k); }
  g.restore(); g.globalAlpha = 1;
} });
// 칼을 뽑는다: 쓰는 이 곁에서 은빛 칼 두 자루가 크게 엇갈려 벌어지고 날끝이 번쩍인다
kind('mk_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = min(1, f * 8) * min(1, (1 - f) * 5), u = G.back(u01(f / 0.45)), bx = x + p.s * 6, by = y - 12, i, an;
  G.glow(g, bx, by - 8, 34, MK.lit, a * 0.4);
  for (i = 0; i < 2; i++) { an = -PI / 2 + (i ? 1 : -1) * (0.15 + 0.75 * u) + (p.s < 0 ? 0 : 0); g.globalAlpha = a; G.blade(g, bx, by + 6, an, 34, 2.2, MK.st, { hilt: '#3a3030', guard: '#8a96a0', glint: f > 0.4 ? a * sin(PI * sg(f, 0.4, 1)) : 0 }); G.slash(g, bx, by + 6, an, 40, u01(f / 0.6), i ? MK.lit : W, { arc: 1.3, w: 0.16, dir: i ? 1 : -1, stay: 0.5 }); }
  g.globalAlpha = 1;
} });
// 날아가는 두 칼: 은빛 칼 두 자루가 돌며 적에서 적으로 곧게 날고, 뒤로 목도리 한 자락(세 겹, 굵기가 변하는 부드러운 곡선)이 흐른다. 각성은 자락이 가운데 위에서 매듭이 된다
kind('mk_scarf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.P, n = P.length - 1, el = f * p.dur, u = X.ease(min(1, el / p.go)) * n, a = 1 - sg(f, 0.85, 1), T = [], T2 = [], i, m = 20, A, c, c0, an, kz = 0, tt = V.calmN ? 0 : el, len = min(u, n * 0.2) * (p.knot ? 1 : 1 - 0.85 * sg(el, p.go - 0.04, p.go + 0.22)), w, dx, dy, dl; if (!G) return;
  for (i = 0; i <= m; i++) { c = at(P, max(0, u - len * (1 - i / m))); c0 = at(P, max(0, u - len * (1 - i / m) - 0.2)); dx = c[0] - c0[0]; dy = c[1] - c0[1]; dl = Math.hypot(dx, dy) || 1; w = (sin(i * 0.5 - tt * 11) * 3.4 + sin(i * 0.23 + tt * 5) * 1.8) * (1 - i / m) * (0.3 + 0.7 * sin(PI * i / m) + 0.4);      // 길에 수직으로 굽이치는 천
    T.push([c[0] - dy / dl * w, c[1] - 9 + dx / dl * w]); T2.push([c[0] - dy / dl * w * 0.8 + 0.6, c[1] - 7.6 + dx / dl * w * 0.8]); }
  if (p.knot) { kz = X.ease(sg(el, p.go, p.k2)); T = T.map(function (q, j) { var b = j / m * PI * 3 + tt * 2.4 * kz, r = 26 * (1 - kz * 0.7); return [q[0] + (p.mx + cos(b) * r - q[0]) * kz, q[1] + (p.my - 26 + sin(b * 1.5) * r * 0.7 - q[1]) * kz]; }); T2 = T.map(function (q) { return [q[0] + 0.6, q[1] + 1.4]; }); }
  g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  
  g.globalAlpha = A; w = function (v) { return 0.35 + 2.5 * Math.pow(sin(PI * min(1, v * 0.9 + 0.1)), 0.7); };      // 천 한 자락: 가운데가 넓고 두 끝이 가늘다. 어두운 테 · 그늘진 접힌 면 · 붉은 몸 · 밝은 가장자리
  bf(g, MK.ink, T, function (v) { return w(v) + 0.7; }); bf(g, '#98182c', T2, function (v) { return w(v) * 0.95; }); bf(g, MK.r, T, function (v) { return w(v) * 0.78; }); bf(g, '#ff6c7c', T.map(function (q) { return [q[0] - 0.4, q[1] - 1.5]; }), function (v) { return w(v) * 0.26; });
  if (p.knot && kz > 0.05) { G.glow(g, p.mx, p.my - 26, 28 * kz, MK.r, 0.5 * kz); if (!V.lite) G.embers(g, p.mx, p.my - 12, 50, 40, G.t(V, time), 4, MK.lit, 6, kz * 0.8); }
  if (el < p.go + 0.06) {
    c = at(P, min(n - 0.001, u)); c0 = at(P, max(0, min(n - 0.001, u) - 0.5)); an = Math.atan2(c[1] - c0[1], c[0] - c0[0]); c[1] -= 9;
    G.glow(g, c[0], c[1], 22, W, 0.45); G.streak(g, c[0] - cos(an) * 46, c[1] - sin(an) * 46, c[0], c[1], 5, W, 0.5);
    for (i = 0; i < 2; i++) G.slash(g, c[0], c[1], tt * 26 + i * PI, 24, 0.3, i ? MK.lit : W, { arc: 2.2, w: 0.3, dir: 1, tail: 0.2 });
    for (i = 0; i < 2; i++) G.blade(g, c[0] - cos(tt * 26 + i * PI) * 6, c[1] - sin(tt * 26 + i * PI) * 6, tt * 26 + i * PI, 25, 2, MK.st, { hilt: '#3a3030', guard: '#8a96a0' });
    disc(g, MK.r, c[0], c[1], 3.2); disc(g, MK.lit, c[0] - 0.8, c[1] - 0.9, 1.3);
    G.flare(g, c[0] + cos(tt * 26) * 30, c[1] + sin(tt * 26) * 30, 9, W, 0.9, tt * 26);
  }
  g.restore(); g.globalAlpha = 1;
} });
// 칼자국들 (한 조각이 모두 그린다): 적마다 조금씩 늦게, 크고 또렷한 은빛 호가 서로 엇갈린 쪽으로 그어져 0.3초쯤 남고, 지나간 자리에 가는 붉은 줄이 끝내기까지 남는다
function mkAng(j, i) { return -0.5 + j * 2.3 + i * 1.2; }
kind('mk_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, j, q, t, a, px, py, d, R = p.big ? 25 : 22, an, ca, sa, k; if (!G) return;
  for (j = 0; j < p.Q.length; j++) {
    t = f * p.dur - j * p.gap; if (t < 0) continue; q = mkAt(V, p.Q[j]); px = q[0]; py = q[1] - 9; d = (j + p.i) % 2 ? 1 : -1; an = mkAng(j, p.i); ca = cos(an + PI / 2); sa = sin(an + PI / 2);
    if (t < 0.5) { G.slash(g, px - cos(an) * R * 0.55, py - sin(an) * R * 0.55, an, R, t / 0.5, MK.st, { arc: 2.6, w: 0.36, dir: d, stay: 0.6 }); G.slash(g, px - cos(an) * R * 0.55, py - sin(an) * R * 0.55, an, R * 0.82, t / 0.5, W, { arc: 2.3, w: 0.2, dir: d, stay: 0.6, lag: 0.18 }); }
    if (t < 0.12) G.glow(g, px, py, 8, W, (1 - t / 0.12) * 0.7);
    if (t > 0.12) { k = sg(t, 0.12, 0.3); a = u01((p.dur - f * p.dur) / 0.12); G.streak(g, px, py, px + ca * 21 * k, py + sa * 21 * k, 1.2, MK.r, a); G.streak(g, px, py, px - ca * 21 * k, py - sa * 21 * k, 1.2, MK.r, a);
      if (!V.lite && t < 0.6) G.sparks(g, px, py, u01((t - 0.12) / 0.48), j * 3 + p.i, MK.r, { n: 6, r: 22, up: 0.5, len: 5, w: 1.4, grav: 26 }); }
  }
  g.globalAlpha = 1;
} });
// 끝내기 (한 조각): 칼을 거두는 순간 모든 자국이 한꺼번에 붉게 터진다. 각성은 매듭에서 적마다 붉은 줄이 팽팽히 당겨졌다 끊어진다
kind('mk_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, j, q, k = out(f), a = (1 - f) * (1 - f), e; if (!G) return;
  G.ring(g, x, y + 4, 14 + 76 * k, MK.r, a, { w: 5 * (1 - f) + 1 }); G.ring(g, x, y + 4, 8 + 50 * k, W, a * 0.8, { w: 1.6 });
  e = out(f * 5); j = sg(f, 0.16, 0.4);      // 한 줄: 화면 왼쪽 끝에서 오른쪽 끝까지 흰 줄이 그어지고 붉게 벌어졌다 닫힌다
  G.streak(g, x, y - 9, x + 190 * e, y - 9 - 12 * e, 1.6, W, 1 - f); G.streak(g, x, y - 9, x - 190 * e, y - 9 + 12 * e, 1.6, W, 1 - f);
  if (j > 0) { G.streak(g, x + 6, y - 8.4, x - 180, y - 9 + 11.4, 7 * sin(PI * min(1, j * 1.1)) * (1 - f) + 0.4, MK.r, (1 - f) * 0.9); G.streak(g, x - 6, y - 9.6, x + 180, y - 9 - 11.4, 7 * sin(PI * min(1, j * 1.1)) * (1 - f) + 0.4, MK.r, (1 - f) * 0.9); }
  for (j = 0; j < p.Q.length; j++) { q = mkAt(V, p.Q[j]);
    if (p.knot) { e = u01(f / 0.3); G.streak(g, x, y - 26, x + (q[0] - x) * out(e), y - 26 + (q[1] - 9 - y + 26) * out(e), 2.2, MK.r, f < 0.3 ? 1 : (1 - f) / 0.7); }
    G.glow(g, q[0], q[1] - 9, 15, MK.r, (1 - f) * 0.7); e = sin(PI * min(1, f * 1.5)); k = mkAng(j, 0) + PI / 2;      // 남아 있던 붉은 줄이 한꺼번에 벌어진다
    G.streak(g, q[0], q[1] - 9, q[0] + cos(k) * 26, q[1] - 9 + sin(k) * 26, 1 + 5.4 * e, MK.r, 1 - f * f); G.streak(g, q[0], q[1] - 9, q[0] - cos(k) * 26, q[1] - 9 - sin(k) * 26, 1 + 5.4 * e, MK.r, 1 - f * f);
    if (p.knot) G.slash(g, q[0], q[1] - 9, mkAng(j, 1), 21, f, MK.st, { arc: 2.5, w: 0.32, dir: j % 2 ? -1 : 1, stay: 0.5 });
    if (!V.lite) G.sparks(g, q[0], q[1] - 9, f, j + 11, MK.r, { n: 9, r: 34, up: 0.55, len: 7, w: 1.6, grav: 30 }); }
  g.globalAlpha = 1;
} });
// 여운 (바닥): 벤 자리마다 어두운 얼룩과 붉게 빛나는 한 줄이 남아 천천히 옅어진다
kind('mk_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = min(1, t * 8) * u01((p.dur - t) / 1.2), j, q, d; if (!G) return;
  g.save(); g.globalAlpha *= a;
  for (j = 0; j < p.Q.length; j++) { q = [p.Q[j][0] * 16 + 8, p.Q[j][1] * 16 + 8]; d = j % 2 ? 1 : -1;
    G.soft(g, q[0], q[1] + 5, 30, MK.dk, 0.7, 0.55); G.soft(g, q[0], q[1] + 5, 19, '#12060a', 0.75, 0.5);
    G.streak(g, q[0], q[1] + 5, q[0] + 19, q[1] + 5 + d * 3, 1.5, MK.r, 0.9); G.streak(g, q[0], q[1] + 5, q[0] - 19, q[1] + 5 - d * 3, 1.5, MK.r, 0.9);
    if (!V.lite) G.embers(g, q[0], q[1] + 4, 30, 22, G.t(V, time), j * 5 + 1, MK.lit, 3, 0.8); }
  g.restore(); g.globalAlpha = 1;
} });
// 내려앉는 붉은 천 조각 (크고 적게): 벤 자리 위에서 흔들리며 떨어진다
kind('mk_cloth', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = min(1, t * 5) * u01((p.dur - t) / 0.9); if (!G) return;
  G.drift(g, x, y + 10, 96, 84, 0.25 + t * 0.55, 7, [MK.r, '#b01c30', MK.lit], V.lite ? 5 : 9, a, { s: 3.6, fall: 0.8, sway: V.calmN ? 0 : 7 });
} });
// 끝내기: 붉은 목도리가 크게 휘돌아 화면 위까지 감아 오른다. 앞으로 도는 자락은 밝고 뒤로 도는 자락은 어둡다. 마지막에는 풀려 흩날리며 내려온다
kind('a2mk_ribbon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), H = min(270, y + 26 - S.y), n = V.lite ? 60 : 110, turns = p.big ? 2.9 : 2.2, t = V.calmN ? 0 : el, up = G.io(el / 0.42), loose = G.io(sg(el, p.dur - 1.1, p.dur)), a = 1 - sg(el, p.dur - 0.5, p.dur), i, P = [], tail = sg(el, p.dur - 0.9, p.dur) * 0.8; y += 8;
  for (i = 0; i <= n; i++) { var u = tail + (up - tail) * i / n, b = u * turns * PI * 2 - t * 5.5 * (1 - loose * 0.7), r = (30 + 34 * sin(u * PI * 0.9) + 9 * sin(u * 9 + 1) + 46 * loose * u) * (0.5 + 0.5 * up); P.push([x + cos(b) * r, y - u * H + sin(b) * r * 0.3 + loose * loose * 50 * (1 - u) + sin(u * 11 + t * 4) * 7, sin(b), Math.abs(cos(b)), (4 + 8 * sin(PI * u01(u * 1.1))) * (0.62 + 0.38 * sin(u * 13 - t * 2.4)) * min(1, (n - i) / 7 + 0.15) * min(1, i / 7 + 0.1)]); }
  function mixc(k) { var A = [88, 12, 30], B = [224, 40, 62], C = [255, 132, 142], q; k = u01(k); q = k < 0.6 ? k / 0.6 : (k - 0.6) / 0.4; var M = k < 0.6 ? [A, B] : [B, C]; return 'rgb(' + M[0].map(function (v, n2) { return Math.round(v + (M[1][n2] - v) * q); }).join(',') + ')'; }
  function strip(i0, i1, front) {      // 이어진 한 자락을 한 번에: 테를 먼저 두르고, 결을 따라 부드럽게 물든다
    var k, E = [], F = []; for (k = i0; k <= i1; k++) { E.push([P[k][0], P[k][1] - P[k][4] - 0.9]); F.unshift([P[k][0], P[k][1] + P[k][4] + 0.9]); } g.globalAlpha = a * (front ? 1 : 0.7); g.fillStyle = MK.ink; pts(g, E.concat(F)); g.fill();
    for (k = i0; k < i1; k++) { var A = P[k], B = P[k + 1], ov = (B[0] - A[0]) * 0.25; g.fillStyle = mixc((front ? 0.42 + 0.42 * A[2] : 0.16) + 0.16 * sin(k * 0.55 + 1)); pts(g, [[A[0] - ov, A[1] - A[4]], [B[0] + ov, B[1] - B[4]], [B[0] + ov, B[1] + B[4]], [A[0] - ov, A[1] + A[4]]]); g.fill(); }
    if (!front) return; [[-0.66, '#ffc4ca', 0.5, 0.85], [0.1, '#98182c', 0.4, 0.5], [0.62, '#7c1228', 0.9, 0.5]].forEach(function (m) { g.strokeStyle = m[1]; g.lineWidth = m[2] * 1.6; g.globalAlpha = a * m[3]; g.beginPath(); for (k = i0; k <= i1; k++) g[k > i0 ? 'lineTo' : 'moveTo'](P[k][0], P[k][1] + P[k][4] * (m[0] + 0.14 * sin(k * 0.4))); g.stroke(); }); g.globalAlpha = a; }
  function seg(front) { var s0 = -1; for (i = 0; i <= n; i++) { var on = i < n && (P[i][2] > 0) === front; if (on && s0 < 0) s0 = i; if (!on && s0 >= 0) { strip(s0, min(n, i), front); s0 = -1; } } }
  g.save(); G.glow(g, x, y - H * 0.45 * up, 74, MK.r, 0.45 * a, 1.6); seg(false); seg(true); g.restore(); g.globalAlpha = 1;
} });
// 남는 자리: 사방으로 엇갈린 긴 칼금. 하나씩 그어져 붉게 달아올랐다가 천천히 식는다
kind('a2mk_cuts', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), i, n = p.big ? 7 : 5, t = G.t(V, time); y += 5; g.save(); g.globalAlpha *= a; G.soft(g, x, y, 150, MK.dk, 1, 0.58); G.soft(g, x, y, 110, MK.dk, 1, 0.58); G.glow(g, x, y, 90, MK.r, 0.25 + 0.35 * (1 - u01(el / 1.6)), 0.58);
  for (i = 0; i < n; i++) { var T = i * 0.035, u = G.out((el - T) / 0.14), an = i * 2.4 + 0.3, e = (hs(i, 3) - 0.5) * 66, L = 62 + 44 * hs(i, 5), hot = 1 - u01((el - T - 0.3) / (2 + hs(i, 6))), mx = x - sin(an) * e, my = y + cos(an) * e * 0.58, cx2 = cos(an) * L, cy2 = sin(an) * L * 0.58; if (u <= 0) continue;
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#0c0306'; g.globalAlpha = a * 0.9; bf(g, '#0c0306', [[mx - cx2, my - cy2], [mx, my], [mx - cx2 + cx2 * 2 * u, my - cy2 + cy2 * 2 * u]], function (v) { return 1.5 * sin(PI * v) + 0.2; }); g.restore(); G.streak(g, mx - cx2 * 0.96, my - cy2 * 0.96, mx - cx2 + cx2 * 2 * u, my - cy2 + cy2 * 2 * u, 0.9 + 1.5 * hot, hot > 0.35 ? MK.r : '#d8c8d0', 0.45 + 0.55 * hot); if (hot > 0.55) G.flare(g, mx - cx2 + cx2 * 2 * u, my - cy2 + cy2 * 2 * u, 9 * hot, MK.lit, hot, i); }
  G.embers(g, x, y + 10, 150, 70, t, 6, MK.lit, V.lite ? 5 : 14, 0.8); g.restore();
} });
b0.scene('a2mk_wall', { sky: ['#2c0c1c', '#a82c34', '#ffb070'], gnd: ['#7c4c44', '#4c2c30', '#1c1018'], gl: '#ffc090', bake: function (q) {      // 노을에 물든 높은 성벽과 뾰족지붕 마을
  var i, j; var gr = q.createLinearGradient(0, 44, 0, 222); gr.addColorStop(0, '#c87c68'); gr.addColorStop(1, '#5c3040'); q.fillStyle = '#2c1420'; q.fillRect(0, 40, 440, 182); q.fillStyle = gr; q.fillRect(0, 46, 440, 176); q.strokeStyle = '#4c2434'; q.lineWidth = 1.4; for (j = 0; j < 11; j++) for (i = 0; i < 15; i++) q.strokeRect(i * 32 - (j % 2) * 16, 58 + j * 15, 32, 15); for (i = 0; i < 5; i++) { q.fillStyle = '#3c1c2c'; q.fillRect(i * 110 - 9, 40, 18, 182); q.fillStyle = '#8c5050'; q.fillRect(i * 110 - 6, 46, 11, 176); } for (i = 0; i < 22; i++) { q.fillStyle = '#2c1420'; q.fillRect(i * 20, 32, 11, 12); } for (i = 0; i < 17; i++) { var x = i * 27 + 9 * hs(i, 3), w = 15 + 4 * hs(i, 5), h = 24 + 25 * hs(i, 7), y = 222 - h; q.fillStyle = '#1c0c14'; q.fillRect(x - w - 2, y - 2, w * 2 + 4, h + 4); q.fillStyle = i % 2 ? '#e0b890' : '#c89878'; q.fillRect(x - w, y, w * 2, h); q.strokeStyle = '#5c3428'; q.lineWidth = 2; q.beginPath(); q.moveTo(x - w, y); q.lineTo(x + w, 222); q.moveTo(x + w, y); q.lineTo(x - w, 222); q.stroke(); q.fillStyle = '#ffe890'; q.fillRect(x - 4, y + 7, 8, 9); q.fillStyle = '#1c0c14'; q.beginPath(); q.moveTo(x - w - 7, y + 2); q.lineTo(x, y - 31); q.lineTo(x + w + 7, y + 2); q.fill(); q.fillStyle = i % 3 ? '#a83c34' : '#70303c'; q.beginPath(); q.moveTo(x - w - 3, y); q.lineTo(x, y - 27); q.lineTo(x + w + 3, y); q.fill(); } } });
// 끝내기: 풀려 나간 붉은 목도리가 둘레에 포근히 내려앉아 똬리를 틀고, 그 위로 함박눈이 소복소복 쌓인다. 각성은 하얀 새들이 목도리 끝을 물고 하늘로 감아 오른다
kind('a2mk_scarf', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var N = 96, u = G.io(t / 1.1), sn = u01((t - 0.5) / 2), C = [], turns = 1.72; function at3(v) { var b = -PI / 2 + v * PI * 2 * turns, r = 1 - 0.3 * v + 0.025 * sin(b * 5); return [x + cos(b) * 92 * r, y + sin(b) * 55 * r, b]; } al *= 1 - 0.45 * u01((t - 2.7) / 0.8); g.save(); g.globalAlpha *= al; for (i = 0; i <= N * u; i++) { var q = at3(i / N); C.push([q[0], q[1]]); } if (C.length > 2) { bf(g, '#38060c', C.map(function (o) { return [o[0], o[1] + 3]; }), 9.4); bf(g, '#98141f', C, 8.4); bf(g, '#d8303a', C.map(function (o) { return [o[0], o[1] - 1.6]; }), 6.4); bf(g, '#f0605c', C.map(function (o) { return [o[0], o[1] - 4]; }), 2); for (i = 1; i < C.length - 1; i += 2) { var A = C[i - 1], B = C[i + 1], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l * 6.6, ny = dx / l * 6.6; bf(g, '#a01824', [[C[i][0] + nx - dx * 0.24, C[i][1] + ny - 1.6 - dy * 0.24], [C[i][0], C[i][1] - 1.6], [C[i][0] - nx - dx * 0.24, C[i][1] - ny - 1.6 - dy * 0.24]], 0.6); } var E = C[C.length - 1], F = C[C.length - 2], an = Math.atan2(E[1] - F[1], E[0] - F[0]); [[E, an], [C[0], Math.atan2(C[0][1] - C[1][1], C[0][0] - C[1][0])]].forEach(function (o) { for (i = -3; i <= 3; i++) { var fx2 = o[0][0] - sin(o[1]) * i * 2.3, fy = o[0][1] - 1.6 + cos(o[1]) * i * 2.3, ex = fx2 + cos(o[1] + i * 0.07) * 12, ey = fy + sin(o[1] + i * 0.07) * 12 + 1.4 * sin(tm * 3 + i); bf(g, '#38060c', [[fx2, fy], [ex, ey]], 1.7); bf(g, i % 2 ? '#f0605c' : '#d8303a', [[fx2, fy], [ex, ey]], 1); } }); if (sn > 0) for (i = 3; i < C.length; i += 3) { var z = (2 + 3.6 * hs(i, 4)) * G.out(sn * 1.7 - hs(i, 5) * 0.7); if (z > 0.2) { disc(g, '#a8c0d8', C[i][0] + 5 * (hs(i, 6) - 0.5), C[i][1] - 5, z + 1.6, z * 0.6 + 0.8); disc(g, '#ffffff', C[i][0] + 5 * (hs(i, 6) - 0.5), C[i][1] - 5.8, z + 1.2, z * 0.56); } } }
  if (sn > 0) for (i = 0; i < (V.lite ? 8 : 22); i++) { var b4 = i * 2.4, r4 = 58 * Math.sqrt(hs(i, 7)), z4 = (5 + 9 * hs(i, 8)) * G.out(sn * 1.5 - hs(i, 9) * 0.5); if (z4 > 0) { disc(g, '#b8cce0b0', x + cos(b4) * r4, y + sin(b4) * r4 * 0.58 + 1, z4 + 1, z4 * 0.42 + 0.8); disc(g, '#ffffffd8', x + cos(b4) * r4, y + sin(b4) * r4 * 0.58, z4, z4 * 0.4); } } var S = b0.scr(V); for (i = 0; i < (V.lite ? 14 : 48); i++) { var q6 = (tm * (0.16 + 0.12 * hs(i, 3)) + hs(i, 4)) % 1, sx = S.x + S.w * hs(i, 5) + 12 * sin(tm * 1.3 + i), sy = S.top + (y + 52 - S.top) * q6, r6 = 1.1 + 1.9 * hs(i, 6); g.globalAlpha = al * u01(t * 2) * Math.min(1, (1 - q6) * 6); disc(g, '#ffffff', sx, sy, r6); } g.globalAlpha = al;
  if (p.big) for (i = 0; i < (V.lite ? 5 : 11); i++) { var T = 1 + i * 0.09, e = t - T; if (e < 0) continue; var q7 = (e * 0.3) % 1, b7 = i * 2.4 + e * 1.7, r7 = 44 + 30 * hs(i, 4), bx = x + cos(b7) * r7, by = y - 10 - 122 * q7 + sin(b7) * r7 * 0.34, fl = V.calmN ? 0.4 : sin(t * 15 + i * 2), d = -sin(b7) < 0 ? -1 : 1, a7 = al * Math.min(1, q7 * 8, (1 - q7) * 4), D = []; g.globalAlpha = a7; for (j = 0; j <= 9; j++) { var b8 = b7 - j * 0.1; D.push([x + cos(b8) * r7 + 1, by + 3 + j * 1.5 + sin(b8) * r7 * 0.34 - sin(b7) * r7 * 0.34 + 1.6 * sin(tm * 6 - j)]); } bf(g, '#58080f', D, function (v) { return 2.4 * (1 - v * 0.7); }); bf(g, '#e83c42', D, function (v) { return 1.6 * (1 - v * 0.7); }); put(g, bx, by, d * 0.95, 0.95, 0, function () { [['#38445c', 1.2], ['#ffffff', 0]].forEach(function (m) { disc(g, m[0], 0, 0, 6.6 + m[1], 2.8 + m[1]); disc(g, m[0], 6, -2, 2.6 + m[1] * 0.8); poly(g, m[0], [[3 + m[1], 0], [-2, -11 * fl - m[1]], [-10 - m[1], -13 * fl - m[1]], [-5, 1 + m[1]]]); }); poly(g, '#202838', [[-6, -9 * fl], [-9.4, -12.4 * fl], [-7, -6 * fl]]); poly(g, '#f0a030', [[8, -2.4], [11, -1.4], [8, -0.8]]); }); } g.restore(); g.globalAlpha = 1;
} });
two('mikasa', function (id, big, B) { var Z = B[B.length - 1]; reg(id, big, { motion: big ? '붉은 줄을 매듭지어 조이기' : '목도리를 올리고 한 칼씩 넷',
  cast: function (c) {
    con(c); var o = c.o, H = marks(c).slice(0, 4), M = mid(H, c), P = [[o[0], o[1]]], s = c.s0;
    (H.length ? H : [[c.cx, c.cy]]).forEach(function (q, j) { var l = P[P.length - 1]; P.push([(l[0] + q[0]) / 2 + (j % 2 ? 0.7 : -0.7), (l[1] + q[1]) / 2 - 1.1]); P.push([q[0], q[1]]); }); P.push([M[0] + s * 2.6, M[1] - 1.4]);
    P = trail(P.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }), 5);
    c.dim(Z + (big ? 1.3 : 0.15), 1).castPose(MK.r).sfx('ready'); K.G.buzz(c, 14);
    c.mk = [c.fx('mk_hush', { x: o[0], y: o[1], Q: H, dur: B[0] + 0.25 })];
    c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: big ? '안 추워.' : '조용히.', s: s, c: [MK.ink, '#fff4f4', MK.dk], dur: 0.7 });
    c.mk.push(c.fx('mk_draw', { x: o[0], y: o[1], s: s, dur: 0.5 }));
    c.at(0.26, function () { if (c.mkCut) return; c.sfx('swoosh'); c.mk.push(c.fx('mk_scarf', { x: o[0], y: o[1], s: s, P: P, go: B[0] - 0.26, knot: big, k2: big ? B[1] - 0.3 : 0, mx: M[0] * 16 + 8, my: M[1] * 16 + 8, dur: big ? B[1] + 0.12 : B[0] + 0.3 })); });
  },
  beat: function (c, i, L) {
    var Q = marks(c).slice(0, 4), M = mid(Q, c), end = big ? 0.02 : 0.5;
    if (!big || !L) { if (Q.length) c.mk.push(c.fx('mk_cut', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, gap: 0.09, big: big, dur: big ? 0.86 : 0.58 }));
      Q.forEach(function (q, j) { c.at(j * 0.09, function () { if (c.mkCut) return; c.sfx('slash').shake(0.14).stop(0.02); K.G.buzz(c, 22); bits(c, q[0], q[1], [MK.r, MK.lit], c.lite ? 2 : 4); }); }); }
    if (!L) return;
    c.at(end, function () {      // 칼을 거두면 한꺼번에 벌어진다 (피해 박자는 그대로, 그림만 뒤따른다)
      if (c.mkCut) return;
      c.fx('mk_bloom', { x: M[0], y: M[1], Q: Q, knot: big, dur: 0.7 }); c.at(big ? 0.35 : 0.05, function (c2) { if (c.mkCut) return; c2.sfx('swoosh').sfx('wind'); c.mk.push(c2.fx('a2mk_scarf', { B: 1.5, x: M[0], y: M[1], big: big, dur: big ? 5 : 4.5 })); K.G.buzz(c2, [10, 40, 10, 40, 10, 40, 10]); });
      if (big) c.fx('uf_slit', { x: M[0], y: M[1], lx: M[0], ly: M[1], jx: 0, jy: -14, a: PI / 2, len: 110, w: 7, core: W, c: MK.r, dur: 0.45 });
      if (big) c.fx('a2mk_wall', { x: M[0], y: M[1], dur: 3 }); c.fx('a2mk_cuts', { x: M[0], y: M[1], big: big, dur: 4.4 }); c.fx('a2mk_ribbon', { x: M[0], y: M[1], big: big, dur: big ? 1.3 : 1.15 }); c.fx('mk_cloth', { x: M[0], y: M[1], dur: 2.2 });
      c.boom('slash').shake(big ? 0.34 : 0.28).stop(big ? 0.09 : 0.07).flash(W, 0.1).wash(MK.r, 0.09, 0.6).light(M[0], M[1], 46, MK.r, 0.7, 0.5); K.G.buzz(c, [80, 40, 150]);
      Q.forEach(function (q) { bits(c, q[0], q[1], [MK.r, MK.lit, W], c.lite ? 3 : 7); });
      c.at(0.2, function () { c.shake(0.14); }); c.at(0.42, function () { c.shake(0.07); });
    });
  },
  cancel: function (c) { c.mkCut = true; (c.mk || []).forEach(function (p) { if (p) p.t = p.dur; }); } }); });

// ───────── 엘빈 (그림을 다시 다듬음 · 붓은 K.G): 신호탄이 연기를 끌며 오르고 달릴 길이 초록빛으로 먼저 켜진다. 빛의 기마병들이 그 길을 쏟아져 지나가고,
//   마지막 물결에 길 전체가 번쩍인다. 각성은 바위가 떨어져도 빈자리를 메우며 달린다. 짓밟힌 길과 흙먼지가 천천히 걷힌다. 박자와 숫자는 그대로 ─────────
var EW = { ink: '#10281c', g: '#58c880', lit: '#d8ffe4', d: '#286844', smoke: '#7ce0a0', rock: '#8c8478' };
// 빛의 기마병 (다시 그림): 세 겹으로 칠한 말과 망토 두른 사람, 제 빛으로 빛나는 긴 창. tone 0 앞줄 (짙다) · 1 가운데 · 2 뒷줄 (옅다)
function ewS(P) { return trail(P.concat([P[0]]), 4); }
function ewRun(g, ph, tone, a, flag) { var n = 6, k = ((Math.floor(ph / (PI * 2) * n) % n) + n) % n, im = b0.bake('ewRun' + k + tone + (flag ? 1 : 0), 300, 234, function (q) { q.translate(135, 198); q.scale(3, 3); ewRider(q, k / n * PI * 2, tone, 1, flag); }), A = g.globalAlpha; if (!im) return; g.globalAlpha = a; g.imageSmoothingEnabled = true; g.drawImage(im, -45, -66, 100, 78); g.globalAlpha = A; }      // 달리는 걸음 여섯 장을 구워 돌려 쓴다
function ewRider(g, ph, tone, a, flag) {
  var G = K.G, s = sin(ph) * 6, c2 = cos(ph) * 3, D = ['#0e3a28', '#1f6a48', '#58a888'][tone], M = ['#2c8c5c', '#58c880', '#a0e8c4'][tone], Lt = ['#a8f0c4', '#d8ffe4', '#ffffff'][tone], R = tone ? '#ffffff' : '#c8ffe0';
  if (G) { g.globalAlpha = 1; G.glow(g, 4, -16, 30, EW.g, a * 0.22); }
  g.globalAlpha = a;
  bf(g, M, [[-19, -14], [-27, -11 + c2], [-34, -5 + c2 * 2]], function (v) { return 2.6 * (1 - v * 0.7); });      // 꼬리
  [[-13, -19 - s, -22 - s], [-9, -10 + s, -13 + s], [11, 16 + s, 22 + s], [14, 12 - s, 16 - s]].forEach(function (q, i) { lim(g, R, i % 2 ? D : M, [[q[0], -8], [q[1], -1], [q[2], 7]], 1.5); });      // 다리 넷
  pk(g, R, M, ewS([[-21, -13], [-16, -19], [-4, -19.5], [8, -19], [17, -17], [19, -11], [13, -5], [2, -3.4], [-10, -4], [-19, -7]]), 1.3);      // 몸통
  poly(g, D, ewS([[-19, -8], [-10, -6.4], [3, -6], [15, -9], [13, -5], [2, -3.4], [-10, -4], [-18, -6.4]])); poly(g, Lt, ewS([[-16, -16], [-9, -18.4], [3, -18.4], [11, -17], [2, -15.4], [-9, -15.4]]));
  pk(g, R, M, ewS([[10, -17], [16, -25], [21, -31], [26, -33], [31, -30], [34, -25], [32, -22], [27, -23], [23, -19], [19, -12], [13, -12]]), 1.3); poly(g, D, ewS([[14, -15], [19, -22], [23, -24], [22, -18], [18, -12.6]])); poly(g, Lt, ewS([[21, -30], [26, -32], [31, -28], [26, -28.6]])); disc(g, '#ffffff', 29, -27.6, 0.9);      // 목과 머리
  bf(g, Lt, [[13, -20], [18, -28], [22, -32]], function (v) { return 2.2 * (1 - v * 0.5); });      // 갈기
  pk(g, R, '#0c2c20', ewS([[-6, -18], [-7, -25], [-3, -31], [0, -35], [4, -35], [6, -31], [5, -27], [8, -22], [6, -17]]), 1);      // 탄 사람은 몸을 숙인 작은 그림자 하나
  poly(g, '#1c4c38', ewS([[-5, -20], [-5, -25], [-2, -29], [1, -27], [0, -20]]));
  if (flag) {      // 깃발: 긴 깃대와 바람에 물결치는 초록 깃폭 (그늘 · 제 빛깔 · 밝은 접힌 면). 글자와 문장은 없다
    bf(g, R, [[1, -22], [-5, -57]], 1.3); bf(g, '#e8d8a0', [[1, -22], [-5, -57]], 0.7); disc(g, '#ffe080', -5.2, -58, 1.8);
    var F = [], F2 = [], k, wv; for (k = 0; k <= 8; k++) { wv = sin(ph - k * 0.8) * (1 + k * 0.45); F.push([-5 - k * 3.3, -55 + k * 0.5 + wv]); F2.push([-4.2 - k * 3.3, -42 + k * 0.2 + wv * 1.2]); }
    pk(g, R, M, F.concat(F2.slice().reverse()), 1.2); poly(g, D, F2.map(function (q, k) { return [q[0], q[1] - 4.6 - sin(ph - k * 0.8) * 1.2]; }).concat(F2.slice().reverse())); poly(g, Lt, F.concat(F.map(function (q) { return [q[0], q[1] + 2.6]; }).reverse()));
    for (k = 2; k <= 6; k += 2) bf(g, Lt, [[F[k][0], F[k][1] + 3], [F2[k][0], F2[k][1] - 5]], 0.5);
    if (G) { g.globalAlpha = 1; G.glow(g, -18, -49, 18, EW.g, a * 0.4); }
  } else if (G) { g.globalAlpha = 1; G.streak(g, 2, -27, 42, -32, 1.8, EW.lit, a); G.flare(g, 42, -32, 7 + 2 * sin(ph * 2), W, a * 0.9, ph * 0.7); }
  g.globalAlpha = 1;
}
function rider(g, ph, C, R, w) { var s = sin(ph) * 7; sil(g, [['p', [[-20, -14], [-6, -17], [12, -17], [22, -27], [32, -23], [31, -19], [23, -17], [17, -6], [-16, -5]]], ['l', [[-14, -8], [-19 - s, 0], [-22 - s, 7]], 1.9], ['l', [[-10, -8], [-10 + s, 0], [-13 + s, 7]], 1.9], ['l', [[12, -8], [17 + s, -1], [23 + s, 5]], 1.9], ['l', [[14, -8], [12 - s, 0], [16 - s, 7]], 1.9], ['l', [[-20, -13], [-31, -9]], 2.6], ['p', [[-5, -32], [5, -32], [6, -15], [-5, -15]]], ['d', 2, -38, 4.6, 5.2], ['p', [[-4, -32], [-20, -27], [-18, -18], [-5, -20]]], ['l', [[3, -29], [14, -27], [36, -31]], 1.4]], C, R, w || 1.3); }
// 신호탄: 뭉게뭉게 부푸는 연기 줄을 끌며 하늘로 오르고, 머리는 빛 덩이로 탄다
kind('ew_flare', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, i;
  p.C.forEach(function (C, k) { var u = X.ease(sg(el, k * 0.08, 0.5 + k * 0.08)), a = 1 - sg(f, 0.55, 1), b = (k - (p.C.length - 1) / 2) * 0.42, h, v, px, py, r;
    for (i = 0; i <= 18; i++) { v = u * i / 18; px = x + p.s * 6 + (p.s * 26 + b * 74) * v * v + sin(v * 9 + k + el * 1.3) * 2.4 * f * 3; py = y - 16 - v * 96 + v * v * 14; r = (4.6 + (1 - i / 18) * 3) * (1 + f * 1.5);
      G.soft(g, px + 1, py + 1.4, r * 1.1, G.tone(C, -0.45), a * 0.4); G.soft(g, px, py, r, C, a * 0.75); if (i % 2) G.soft(g, px - r * 0.3, py - r * 0.3, r * 0.5, G.tone(C, 0.6), a * 0.5); h = [px, py]; }
    G.orb(g, h[0], h[1], 4.2, C, a); if (u < 1) G.flare(g, h[0], h[1], 12, W, 0.9, el * 5); else if (!V.lite) G.sparks(g, h[0], h[1], (el * 1.6 + k * 0.3) % 1, k + 3, C, { n: 5, r: 14, up: -0.3, len: 3, w: 1, grav: 18 }); });
  g.globalAlpha = 1;
} });
// 달릴 길 (바닥): 쓰기 전에 초록빛 길이 앞으로 뻗어 범위를 보여 준다. 끝난 뒤에는 짓밟힌 자국과 흙먼지, 초록 빛가루가 천천히 걷힌다
kind('ew_lane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), k = out(t / 0.4), ca = cos(p.a), sa = sin(p.a), D = p.D * k, i, d, px, py, z = u01((t - p.go) / 0.3), q;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < 7; i++) { d = 10 + i / 6 * (D - 10); px = x + ca * d; py = y + 6 + sa * d; if (z > 0) { G.soft(g, px, py, 26, '#1c2414', 0.45 * z, 0.6); for (q = -1; q <= 1; q += 2) { g.save(); g.globalAlpha *= z * 0.85; g.translate(px - sa * q * 7 + ca * (i % 2) * 6, py + ca * q * 5); g.rotate(p.a + PI / 2); g.scale(1, 0.7); g.strokeStyle = '#0c140c'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 3.6, 0.5, PI * 2 - 0.5 - PI); g.stroke(); g.strokeStyle = '#3c5030'; g.lineWidth = 0.7; g.beginPath(); g.arc(0, -0.8, 3.6, 0.7, PI - 0.7); g.stroke(); g.restore(); } } G.glow(g, px, py, 26, EW.g, 0.42 * (1 - z * 0.6), 0.55); }
  for (i = -1; i <= 1; i += 2) G.streak(g, x - sa * i * 15, y + 6 + ca * i * 11, x + ca * D - sa * i * 15, y + 6 + sa * D + ca * i * 11, 2, EW.smoke, 0.9 * (1 - z * 0.6));
  if (z > 0) { q = u01((t - p.go) / 2.3); for (i = 0; i < 3; i++) G.puff(g, x + ca * (18 + i * 30), y + 6 + sa * (18 + i * 30), q, i * 4 + 1, '#d8ccb0', 0.4, { n: 5, r: 24, s: 10, flat: 1 });
    if (!V.lite) for (i = 0; i < 3; i++) G.embers(g, x + ca * (16 + i * 30), y + 8 + sa * (16 + i * 30), 30, 26, G.t(V, time), i * 3 + 2, EW.lit, 3, 0.8); }
  g.restore(); g.globalAlpha = 1;
} });
// 돌격: 흐린 초록빛 기마병들이 양옆을 스쳐 쏟아져 나간다. 뒤로 빛줄기, 발밑에 빛과 흙먼지. 각성은 바위에 흩어진 자리를 뒤의 병사가 메운다
kind('ew_charge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i, n = p.n, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), k;
  for (i = 0; i < n; i++) { var t0 = (i * 0.618 % 1) * p.w * 1.7, u = sg(el, t0, t0 + 0.62); if (!u || u >= 1) continue; var sd = ((n > 1 ? i / (n - 1) : 0.5) - 0.5) * (p.sw || 56), D = -56 + u * (p.D + 86), fall = p.big && i % 3 === 0 ? sg(u, 0.6, 0.72) : 0, a = min(1, u * 5) * min(1, (1 - u) * 5) * (1 - fall); var fr = n > 1 ? i / (n - 1) : 1, z = (0.66 + fr * 0.28) * (p.zz || 1), px = x + ca * D - sa * sd, py = y + 6 + sa * D + ca * sd * 0.7;
    G.pool(g, px, py + 4 * z, 20 * z, EW.g, a * 0.5); G.streak(g, px - ca * 58 * z, py - 14 * z - sa * 58 * z, px + ca * 8, py - 14 * z + sa * 8, 4 * z, EW.g, a * 0.28);
    if (!V.lite) G.puff(g, px - ca * 14, py + 5, (u * 4 + i * 0.3) % 1, i, '#d8c8a0', a * 0.5, { n: 3, r: 8, s: 4, rise: 4 });
    for (k = 2; k >= 1; k--) put(g, px - ca * k * 13 * z, py - sa * k * 13 * z, p.s * z, z, 0, function () { g.save(); g.globalCompositeOperation = 'lighter'; ewRun(g, V.calmN ? 0.8 : el * 21 + i - k * 0.5, 2, a * 0.16); g.restore(); });      // 잔상 둘
    put(g, px, py, p.s * z, z, 0, function () { ewRun(g, V.calmN ? 0.8 : el * 21 + i, fr > 0.55 ? 0 : fr > 0.25 ? 1 : 2, a * (0.55 + fr * 0.45), i % 2 === 0 || p.zz > 1); });
    g.globalAlpha = 1;
    if (fall) { G.dust(g, px, py - 8, fall, i, 1 - fall, false, ['#3c9470', EW.smoke, EW.lit]); for (k = 0; k < 5; k++) { g.globalAlpha = 1 - fall; star4(g, EW.lit, px + cos(k * 1.3) * 24 * fall, py - 12 + sin(k * 2) * 18 * fall, 4); } } }
  g.globalAlpha = 1;
} });
// 쏟아지는 바위: 떨어질 자리에 그림자가 먼저 지고, 세 겹으로 칠한 바위가 박혀 흙먼지와 돌 조각이 튄다
kind('ew_rock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i, el = f * p.dur;
  for (i = 0; i < 5; i++) { var u = sg(el, i * 0.17, i * 0.17 + 0.42); if (!u) continue; var D = p.D * (0.35 + hs(i, 3) * 0.6), LX = x + cos(p.a) * D, LY = y + sin(p.a) * D + (hs(i, 5) - 0.5) * 34, X1 = LX + p.s * (1 - u) * 90, Y1 = LY - (1 - u) * (1 - u) * 120, k = sg(el, i * 0.17 + 0.42, i * 0.17 + 1.0);
    if (k >= 1) continue; if (!k) G.shadow(g, LX, LY + 4, 6 + 8 * u, 0.4 * u);
    if (k < 0.5) put(g, X1, Y1 - (k ? 8 * sin(PI * k * 2) : 0), 1.25, 1.25, u * 5 + i, function () { g.globalAlpha = 1 - k * 2; pk(g, '#1c1814', '#5c554a', ewS([[-9, -3], [-6, -8], [1, -10], [8, -7], [11, 0], [8, 7], [1, 10], [-7, 7]]), 2); poly(g, EW.rock, ewS([[-8, -3], [-5, -7], [1, -9], [7, -6], [8, 0], [0, 3], [-6, 2]])); poly(g, '#bab2a2', ewS([[-5, -4], [-3, -7], [1, -8], [4, -6], [0, -3]])); bf(g, '#3c362e', [[-2, 2], [2, 5], [5, 3]], 0.5); });
    g.globalAlpha = 1;
    if (k) { G.ring(g, LX, LY + 6, 6 + 22 * out(k), '#e8dcc0', (1 - k) * 0.8, { w: 2 }); G.dust(g, LX, LY + 4, k, i + 2, 0.9 * (1 - k * k), false); G.debris(g, LX, LY + 2, k, i + 5, EW.rock, { n: V.lite ? 3 : 5, r: 22, h: 16, s: 2.6 }); } }
  g.globalAlpha = 1;
} });
kind('ew_point', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var a = min(1, f * 8) * min(1, (1 - f) * 5), u = X.ease(sg(f, 0.12, 0.34)); U.frame(g, x, y - 18, -1.4 * p.s * (1 - u) + p.a, function () { g.globalAlpha = a; lim(g, EW.ink, EW.d, [[-2, 0], [15, 0]], 3.6); bf(g, EW.ink, [[15, 0], [19, 0]], 3.4); pk(g, EW.ink, W, [[19, -2.4], [58, -1.8], [63, 0.8], [19, 2.6]], 2.2); poly(g, '#c0d0d8', [[19, 0.6], [62, 0.6], [58, 2], [19, 2.4]]); if (u >= 1 && K.G) K.G.flare(g, 62, 0, 14 * (1 - sg(f, 0.34, 0.7)), EW.lit, 1 - sg(f, 0.34, 0.7), 0.3); }); g.globalAlpha = 1; } });
// 물결마다 (한 조각이 모두 그린다): 길을 따라 창끝의 빛줄기가 지나가고, 맞은 적마다 초록 초승달이 스친다. 마지막 물결은 길 전체가 번쩍이고 고리가 셋 퍼진다
kind('ew_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var ca = cos(p.a), sa = sin(p.a), k = out(f), a = 1 - f, j, q, i, d;
  G.streak(g, x + ca * 10 * k, y - 6 + sa * 10 * k, x + ca * p.D * min(1, f * 4 + 0.2), y - 6 + sa * p.D * min(1, f * 4 + 0.2), p.fin ? 5 : 1.8, EW.g, a * 0.6);
  for (j = 0; j < p.Q.length; j++) { q = [p.Q[j][0] * 16 + 8, p.Q[j][1] * 16]; G.slash(g, q[0], q[1], p.a + (p.i % 2 ? 0.5 : -0.5), p.fin ? 19 : 14, f, j % 2 ? EW.lit : EW.g, { arc: 2.5, w: 0.3, dir: (p.i + j) % 2 ? 1 : -1, stay: 0.5 }); if (f < 0.3) G.glow(g, q[0], q[1], 10, W, (1 - f / 0.3) * 0.7); if (!V.lite) G.sparks(g, q[0], q[1], f, j + p.i * 3, EW.lit, { n: p.fin ? 8 : 4, r: p.fin ? 28 : 16, up: 0.4, len: 5, w: 1.2 }); }
  if (p.fin) { G.beam(g, x + ca * 6, y - 4 + sa * 6, x + ca * p.D, y - 4 + sa * p.D, 2.6 * a, EW.g, a * a * 0.8, 0); for (i = 0; i < 3; i++) { d = 16 + i * 34; G.ring(g, x + ca * d, y + 6 + sa * d, (8 + 38 * out(u01(f * 1.3 - i * 0.12))), i % 2 ? W : EW.g, a * a, { w: 3 * a + 1 }); } if (!V.lite) G.lines(g, x + ca * p.D, y - 4 + sa * p.D, 14 + 20 * k, 30 + 50 * k, 10, 4, EW.lit, a * 0.7); }
  g.globalAlpha = 1;
} });
// 끝내기: 풀빛 깃발들이 길 양옆에 차례로 내리꽂혀 바람에 펄럭이고, 색색의 신호 연기가 하늘을 크게 가로지른다 (깃발에 무늬는 없다)
kind('a2ew_flags', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 0.8) / 0.8), t = V.calmN ? 0 : el, i, j, C = [['#58e890', '#1c7c48'], ['#ffe080', '#a87c20'], ['#ff8c70', '#a03020'], ['#58e890', '#1c7c48'], ['#a8c8ff', '#3c5ca8']], L = [], ca = cos(p.a), sa = sin(p.a), n = V.lite ? 6 : p.big ? 12 : 10;
  for (i = 0; i < (p.big ? 5 : 3); i++) { var u = G.out(u01((el - i * 0.1) / 0.9)), x0 = S.x - 20, x1 = S.x + S.w + 20, d = p.s > 0 ? 1 : -1, hh = 60 + i * 13, m = V.lite ? 10 : 17, c = C[i]; for (j = 0; j <= m * u; j++) { var v = j / m, px = d > 0 ? x0 + (x1 - x0) * v : x1 - (x1 - x0) * v, py = S.top + 108 - i * 12 - sin(PI * (0.12 + 0.76 * v)) * hh + sin(v * 15 + i * 2 + t * 0.8) * 2.4, age = u01(el / p.dur), r = 15 + 9 * age + 4 * hs(j, i); G.soft(g, px, py, r, c[j % 2], 0.8 * a); } if (u < 1) { var ex = d > 0 ? x0 + (x1 - x0) * u : x1 - (x1 - x0) * u, ey = S.top + 108 - i * 12 - sin(PI * (0.12 + 0.76 * u)) * hh; G.orb(g, ex, ey, 5, c[0], a); G.flare(g, ex, ey, 24, W, a, t * 6); } }
  for (i = 0; i < n; i++) { var s2 = i % 2 ? 1 : -1, d2 = -14 + Math.floor(i / 2) * 27 + 6 * hs(i, 3), fr = s2 * ca > 0.3, e = s2 * (fr ? 78 : 40); L.push([x + ca * d2 - sa * e, y + 8 + sa * d2 + ca * e * 0.85, 0.06 + i * 0.05, i, fr ? 0.52 : 1]); } L.sort(function (A, B) { return A[1] - B[1]; });
  L.forEach(function (o) { var T = el - o[2], dn = u01(T / 0.14), h = o[3], H = 62 + 12 * hs(h, 5), fz = o[4], q = T - 0.14, wob = q > 0 ? sin(q * 26) * 0.12 * Math.exp(-q * 5) : 0, al = a * (1 - 0.62 * u01((el - 1.8) / 0.8)), yy; if (T <= 0) return; yy = o[1] - (1 - dn * dn) * 150; G.shadow(g, o[0], o[1] - 4, 8, 0.45 * dn); g.save(); g.globalAlpha *= al; g.translate(o[0], yy); g.scale(fz, fz); g.rotate(wob + p.s * 0.05); bf(g, EW.ink, [[0, 2], [0, -H]], 2.3); bf(g, '#8c6840', [[0, 1], [0, -H + 1]], 1.4); bf(g, '#d8b080', [[-0.5, 1], [-0.5, -H + 1]], 0.4); pk(g, EW.ink, '#e8f0e8', [[-2.6, -H], [0, -H - 9], [2.6, -H]], 1.6);
    var w = 38, k, n2 = 9, top = [], bot = []; for (k = 0; k <= n2; k++) { var v2 = k / n2, wv = sin(v2 * 6 - t * 8 + h) * 4.4 * v2; top.push([p.s * w * v2, -H + 4 + wv + v2 * 3]); bot.push([p.s * w * v2 * (0.94 + 0.06 * sin(t * 5)), -H + 29 + wv * 1.15 - v2 * 1]); } pts(g, top.concat(bot.slice().reverse())); g.lineJoin = 'round'; g.lineWidth = 2.6; g.strokeStyle = EW.ink; g.stroke(); for (k = 0; k < n2; k++) { var sh = cos((k + 0.5) / n2 * 6 - t * 8 + h); g.fillStyle = sh > 0.45 ? '#6ce89c' : sh > -0.3 ? '#34a864' : '#1c6c3c'; pts(g, [top[k], [top[k + 1][0] + p.s * 0.4, top[k + 1][1]], [bot[k + 1][0] + p.s * 0.4, bot[k + 1][1]], bot[k]]); g.fill(); } bf(g, '#e8fff0', top.map(function (q2) { return [q2[0], q2[1] + 2]; }), 0.5); bf(g, '#e8fff0', bot.map(function (q2) { return [q2[0], q2[1] - 2]; }), 0.5); g.restore();
    if (q > 0 && q < 0.45) { var z = q / 0.45; G.ring(g, o[0], o[1], 5 + 24 * G.out(z), EW.g, 1 - z, { w: 2, sq: 0.6 }); G.debris(g, o[0], o[1], z, h, '#8a7456', { n: 4, r: 18, h: 16, s: 2.2 }); G.puff(g, o[0], o[1] + 2, z, h, '#d8ccb0', 0.6, { n: 4, r: 14, s: 6, flat: 1 }); } });
} });
kind('a2ew_road', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 말발굽이 찍고 간 길: 풀빛 편자 자국이 줄줄이 빛난다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01(el / 2.6), D = 150, i, t = G.t(V, time); g.save(); g.globalAlpha *= a; U.frame(g, x, y + 7, p.a, function () { var v = Math.abs(sin(p.a)) > 0.7 ? 1 : 0.66; G.soft(g, D * 0.42, 0, D * 0.9, '#0a1610', 1, 0.5); G.soft(g, D * 0.42, 0, D * 0.75, '#0a1610', 1, 0.42); G.glow(g, D * 0.42, 0, D * 0.7, EW.g, 0.16 + 0.3 * hot, 0.34); g.lineCap = 'round'; for (i = 0; i < 20; i++) { var pr = Math.floor(i / 2), ln = pr % 2 ? 1 : -1, d = 2 + pr * 15 + (i % 2) * 5, e = (ln * 15 + (i % 2 ? 4.6 : -4.6)) * v, T = d / 420, k = u01((el - T) * 9), z = 3.6; if (!k) continue; g.globalAlpha = a * k; [[1.45, '#06100a'], [1, '#1c3424']].forEach(function (m) { g.fillStyle = m[1]; g.beginPath(); g.ellipse(d, e, z * 1.15 * m[0], z * 0.9 * v * m[0], 0, 0, PI * 2); g.fill(); }); g.globalAlpha = a * k * (0.15 + 0.75 * hot); g.fillStyle = EW.g; g.beginPath(); g.ellipse(d + 1.5, e, z * 0.62, z * 0.6 * v, 0, -PI / 2, PI / 2); g.fill();  } g.globalAlpha = a; });
  G.embers(g, x + cos(p.a) * 60, y + 12 + sin(p.a) * 60, 150, 60, t * 1.1, 4, EW.lit, V.lite ? 5 : 14, 0.8); g.restore();
} });
// 끝내기: 둘레의 들판에서 초록 신호 연기가 기둥처럼 줄줄이 솟아 바람에 눕는다. 풀이 출렁인다. 각성은 연기가 세 빛깔이 되고, 뒤에서 새벽 해가 커다랗게 떠올라 온 들판을 금빛으로 적신다
kind('a2ew_signal', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var n = V.lite ? 6 : 11, S = b0.scr(V), C = p.big ? [['#2c9c58', '#a0ffb8'], ['#e0a020', '#fff0a0'], ['#d84838', '#ffc0a0']] : [['#2c9c58', '#a0ffb8']], I = b0.ring(x, y, n, 92, 57, 0.28); G.soft(g, x, y, 120, '#0c2c18', 0.45, 0.6); if (p.big) { var us = G.out((t - 0.25) / 0.7), sy = y - 34 - 44 * us, r = 40; if (us > 0) { g.save(); g.beginPath(); g.rect(S.x - 4, S.top - 10, S.w + 8, y - 34 - S.top + 10); g.clip(); G.glow(g, x, sy, 130, '#ffb050', 0.8 * us); for (i = 0; i < 16; i++) { var a = i * PI / 8 + tm * 0.14; g.globalAlpha = al * 0.3 * us; g.fillStyle = '#ffe090'; g.beginPath(); g.moveTo(x, sy); g.lineTo(x + cos(a - 0.07) * 190, sy + sin(a - 0.07) * 190); g.lineTo(x + cos(a + 0.07) * 190, sy + sin(a + 0.07) * 190); g.fill(); } g.globalAlpha = al; disc(g, '#f08828', x, sy, r + 2.5); disc(g, '#ffd468', x, sy, r); disc(g, '#fff4c0', x, sy, r * 0.72); g.restore(); bf(g, '#fff0b0', [[x - 110, y - 34], [x, y - 36], [x + 110, y - 34]], function (v) { return 2.4 * sin(PI * v) * us; }); } }
  for (i = 0; i < (V.lite ? 30 : 84); i++) { var b = i * 2.4, rr = 58 + 48 * hs(i, 3), gx = x + cos(b) * rr, gy = y + sin(b) * rr * 0.61, h = (8 + 9 * hs(i, 4)) * G.out((t - hs(i, 5) * 0.4) / 0.3), sw = 4 + 5 * sin(tm * 3 - gx * 0.04); bf(g, '#0c3418', [[gx, gy], [gx + sw * 0.4, gy - h * 0.6], [gx + sw, gy - h]], function (v) { return 2.3 * (1 - v); }); bf(g, p.big ? '#c8c048' : '#50b860', [[gx, gy], [gx + sw * 0.4, gy - h * 0.6], [gx + sw, gy - h]], function (v) { return 1.3 * (1 - v); }); }
  I.forEach(function (o) { var k = o[2], T = 0.05 + k * 0.05, c = C[k % C.length], fr = o[1] >= y, Hh = fr ? 46 : o[1] - S.top + 6, e = t - T; if (e < 0) return; var u = G.out(e / 0.7), m = V.lite ? 7 : 13; for (j = 0; j < m; j++) { var v = j / (m - 1); if (v > u) break; var w = (v * v * 26 + 4 * sin(v * 8 - tm * 2.4 + k)) * (fr ? 0.6 : 1), px = o[0] + w, py = o[1] - 4 - Hh * v, r = (2.6 + 9 * v) * (fr ? 0.6 : 1); g.globalAlpha = al * (0.92 - 0.55 * v); disc(g, c[0], px, py, r, r * 0.9); g.globalAlpha = al * (0.8 - 0.55 * v); disc(g, c[1], px - r * 0.25, py - r * 0.25, r * 0.55, r * 0.45); } g.globalAlpha = al; if (u < 1) { var hx = o[0] + u * u * 26, hy = o[1] - Hh * u; G.glow(g, hx, hy, 13, c[1], 0.9 * (1 - u)); G.flare(g, hx, hy, 17 * (1 - u * 0.7), '#ffffff', 1 - u * 0.6, t * 8); } G.glow(g, o[0], o[1] - 3, 13, c[1], 0.8); disc(g, '#101c14', o[0], o[1], 4.6, 2.6); }); g.restore();
} });
two('erwin', function (id, big, B) { reg(id, big, { motion: big ? '바위 속으로 쐐기꼴 돌격 외치기' : '신호탄 아래 돌격 외치기',
  cast: function (c) {
    con(c); var e = B[B.length - 1], o = c.o;
    c.dim(e + (big ? 1.3 : 0.15)).castPose(EW.lit).sfx('swoosh'); K.G.buzz(c, 14);
    c.ew = [c.fx('ew_lane', { x: o[0], y: o[1], a: c.a0, D: 92, go: e, dur: e + 2.5 }), c.fx('ew_flare', { x: o[0], y: o[1], s: c.s0, C: big ? [EW.smoke, '#ffe080', '#ff9878'] : [EW.smoke], dur: 2.4 })];
    c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: big ? '멈추지 마!' : '달려라!', s: c.s0, c: [EW.ink, '#f0fff4', EW.ink], dur: 0.8 });
    c.at(0.3, function () { if (c.ewCut) return; c.sfx('shout').sfx('fireRoar'); c.ew.push(c.fx('ew_point', { x: o[0], y: o[1], a: c.a0, s: c.s0, dur: 1 }));
      c.ew.push(c.fx('ew_charge', { x: o[0], y: o[1], a: c.a0, s: c.s0, D: 90, n: c.lite ? 5 : big ? 11 : 7, w: (e - 0.5) / 2, big: big, dur: e + 0.4 })); if (big) c.ew.push(c.fx('ew_rock', { x: o[0], y: o[1], a: c.a0, s: c.s0, D: 90, dur: 1.9 })); K.G.buzz(c, [12, 40, 12, 40, 12]); });
  },
  beat: function (c, i, L) {
    var Q = [];
    c.hits(function (x, y) { Q.push([x, y]); bits(c, x, y, ['#d8c8a0', EW.lit], c.lite ? 2 : L ? 5 : 3); }, 6);
    c.fx('ew_hit', { x: c.o[0], y: c.o[1], a: c.a0, D: 92, Q: Q, i: i, fin: L, dur: L ? 0.6 : 0.32 });
    c.boom(L ? 'slam' : 'kick').shake(L ? (big ? 0.42 : 0.34) : 0.2).stop(L ? 0.07 : 0.02).light(c.cx, c.cy, L ? 50 : 40, EW.g, L ? 0.7 : 0.5, L ? 0.5 : 0.3); K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (!L) return;
    c.at(0.36, function (c2) { if (c.ewCut) return; c2.sfx('fallWhistle').sfx('wind'); c.ew.push(c2.fx('a2ew_signal', { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, big: big, dur: 4.4 })); K.G.buzz(c2, [14, 30, 14, 30, 14, 30, 14]); if (big) c2.at(0.5, function (c3) { if (!c.ewCut) { c3.sfx('holy').shake(0.16); K.G.buzz(c3, 60); } }); }); c.ew.push(c.fx('a2ew_road', { x: c.o[0], y: c.o[1], a: c.a0, dur: 4.5 })); c.ew.push(c.fx('a2ew_flags', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, big: big, dur: big ? 1.7 : 1.5 })); [0.2, 0.3, 0.4, 0.5].forEach(function (t) { c.at(t, function (c2) { if (c.ewCut) return; c2.sfx('pike_plant').shake(0.1); K.G.buzz(c2, 12); }); }); c.flash(W, 0.12).wash(EW.g, 0.1, 0.6); c.fx('ew_charge', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, D: 190, n: c.lite ? 2 : 3, w: 0.06, zz: 1.35, sw: 76, big: false, dur: 0.78 }); c.sfx('fireRoar');      // 끝까지 달리는 큰 기마병 셋이 화면을 가로지른다
    pals(c, 7).forEach(function (q) { c.burst(q[0], q[1], [EW.lit, EW.g], 4, { spd: 30, up: 70, grav: -20, life: 0.7, size: 2 }); });
    c.at(0.2, function () { c.shake(0.16); }); c.at(0.42, function () { c.shake(0.08); });
  },
  cancel: function (c) { c.ewCut = true; (c.ew || []).forEach(function (p) { if (p) p.t = p.dur; }); } }); });

// ───────── 한지 ─────────
var HG = { ink: '#302014', w: '#8c5c34', st: '#d0d8dc', y: '#ffd058', o: '#ff8838', pap: '#fff4d8', rope: '#c8a870', r: '#ff5040' };
kind('hg_dart', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꽂힌 작살과 거기서 손으로 이어진 줄. 터질 때가 다가오면 붉게 깜빡인다
  var q = U.follow(V, p), B = st(V, p, 'hg_dart') || st(V, p, 'hg_dart2'), big = !!st(V, p, 'hg_dart2'), own = B && V.vu[B.by], done = B ? B.done : p.dn, a = min(1, p.t * 8), left = B && B.go ? B.go - V.sim.t : 9, sh = V.calmN ? 0 : left < 0.8 && left > 0 ? sin(time * 60) * 1.2 : 0; if (B && B.done && !p.bT) { p.bT = p.t; p.dn = 1; } if (done) { var z = (p.t - (p.bT || p.t)) / 0.5; if (z >= 1) return; var i, o = out(z * 2.2); g.globalAlpha = (1 - z) * 0.8; g.fillStyle = '#786858'; puffs(g, [0, 1, 2, 3, 4].map(function (i) { return [q[0] + cos(i * 1.26) * 16 * o, q[1] - 8 + sin(i * 1.26) * 11 * o - z * 10, 8 * (1 - z * 0.5)]; })); [[HG.o, 24], [HG.y, 16], [W, 8]].forEach(function (m) { g.globalAlpha = max(0, 1 - z * 1.6); g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 16; i++) { var b = i * PI / 8, r = m[1] * o * (i % 2 ? 0.55 : 1.1); g[i ? 'lineTo' : 'moveTo'](q[0] + cos(b) * r, q[1] - 6 + sin(b) * r); } g.closePath(); g.fill(); }); for (i = 0; i < 3; i++) put(g, q[0] + (i - 1) * 26 * o, q[1] - 16 - sin(PI * z) * 34, 1, 1, z * 12 + i, function () { g.globalAlpha = 1 - z; pk(g, HG.ink, i % 2 ? HG.w : HG.pap, [[-6, -1.6], [6, -1.6], [6, 1.6], [-6, 1.6]], 1.3); }); g.globalAlpha = 1; return; }
  if (own && !own.gone) { var X0 = own.x * 16 + 8, Y0 = own.y * 16 - 6, mx = (X0 + q[0]) / 2, my = (Y0 + q[1]) / 2 + (big ? 3 : 12); g.globalAlpha = a * 0.9; bf(g, HG.ink, [[X0, Y0], [mx, my], [q[0] - 4, q[1] - 18]], 1.3); bf(g, HG.rope, [[X0, Y0], [mx, my], [q[0] - 4, q[1] - 18]], 0.7); if (big && left < 0.45 && left > 0) { var e = 1 - left / 0.45; star4(g, HG.y, X0 + (q[0] - X0) * (1 - e) * 1, Y0 + (q[1] - 18 - Y0) * (1 - e), 7); } } g.globalAlpha = 1; if (K.G) { K.G.glow(g, q[0] + sh - 15, q[1] - 26, left < 0.8 ? 13 + 5 * sin(time * 30) : 9, left < 0.8 ? HG.r : HG.y, a * (left < 0.8 ? 0.9 : 0.5)); if (left < 0.8 && left > 0) K.G.ring(g, q[0], q[1] + 4, 20 * (left / 0.8) + 6, HG.r, 0.8, { w: 1.4 }); } put(g, q[0] + sh, q[1] - 8, 1, 1, -0.7, function () { g.globalAlpha = a; g.scale(0.92, 0.92);      // 작살 (다시 그림): 미늘 달린 쇠 촉, 띠 두른 나무 자루, 놋쇠 통과 빛나는 심지
    bf(g, HG.ink, [[0, 2], [0, -21]], 1.9); bf(g, HG.w, [[0, 2], [0, -21]], 1.1); bf(g, '#c08c5c', [[-0.6, 1], [-0.6, -20]], 0.5); bf(g, '#5c3818', [[0.8, 1], [0.8, -20]], 0.4);
    [-6, -11].forEach(function (yy) { bf(g, HG.ink, [[-2.2, yy], [2.2, yy]], 1); bf(g, '#d8b450', [[-1.8, yy], [1.8, yy]], 0.5); });
    pk(g, HG.ink, '#a06a2c', [[-3.4, -24], [3.4, -24], [3.4, -14], [-3.4, -14]], 1.4); poly(g, '#e0a84c', [[-2.8, -23.4], [-0.6, -23.4], [-0.6, -14.6], [-2.8, -14.6]]);
    dk(g, HG.ink, left < 0.8 ? HG.r : HG.y, 0, -26.4, 3.2, 3.2, 1.5); disc(g, W, -1, -27.4, 1.1);
    pk(g, HG.ink, HG.st, [[-3.6, 1], [3.6, 1], [1.6, 4], [4, 4.6], [0, 10], [-4, 4.6], [-1.6, 4]], 1.3); poly(g, '#f4f8fa', [[-2.6, 1.6], [-0.4, 1.6], [-0.4, 8], [-3, 4.8]]); poly(g, '#8c98a4', [[1, 1.6], [3, 1.6], [1.4, 4.2], [3.2, 4.8], [0.6, 8.6]]); }); g.globalAlpha = 1;
} });
kind('hg_rule', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 키를 재는 눈금자 (다시 그림): 놋쇠 끝을 댄 노란 나무 자가 쑥 자라고, 붉은 집게가 머리 높이에서 딱 멈춘다
  var G = K.G, q = U.follow(V, p), u = G ? G.back(sg(f, 0, 0.45)) : 1, a = min(1, f * 9) * min(1, (1 - f) * 5), h = 36 * u, d = p.im % 2 ? 1 : -1, X1 = q[0] + d * 14, Y0 = q[1] + 10, i, e = sg(f, 0.45, 0.8);
  if (G) G.glow(g, X1, Y0 - h * 0.5, 24, HG.y, a * 0.35);
  g.globalAlpha = a; pk(g, HG.ink, '#c89020', [[X1 - 5, Y0], [X1 + 5, Y0], [X1 + 5, Y0 - h], [X1 - 5, Y0 - h]], 1.8); poly(g, HG.y, [[X1 - 4.2, Y0 - 0.6], [X1 + 2.4, Y0 - 0.6], [X1 + 2.4, Y0 - h + 0.6], [X1 - 4.2, Y0 - h + 0.6]]); poly(g, '#fff0b0', [[X1 - 3.8, Y0 - 1], [X1 - 2.2, Y0 - 1], [X1 - 2.2, Y0 - h + 1], [X1 - 3.8, Y0 - h + 1]]);
  for (i = 1; i < h / 3.6; i++) bf(g, HG.ink, [[X1 + 4.6, Y0 - i * 3.6], [X1 + (i % 5 ? 2 : -1), Y0 - i * 3.6]], i % 5 ? 0.35 : 0.6);
  pk(g, HG.ink, '#e8c060', [[X1 - 5.6, Y0 + 1.4], [X1 + 5.6, Y0 + 1.4], [X1 + 5.6, Y0 - 2.4], [X1 - 5.6, Y0 - 2.4]], 1.2); pk(g, HG.ink, '#e8c060', [[X1 - 5.6, Y0 - h + 2.4], [X1 + 5.6, Y0 - h + 2.4], [X1 + 5.6, Y0 - h - 1.4], [X1 - 5.6, Y0 - h - 1.4]], 1.2);
  pk(g, HG.ink, HG.r, [[X1 - d * 5, Y0 - h - 1.6], [X1 - d * 22, Y0 - h - 1.6], [X1 - d * 22, Y0 - h + 3], [X1 - d * 19, Y0 - h + 1.2], [X1 - d * 5, Y0 - h + 1.2]], 1.1); poly(g, '#ff9888', [[X1 - d * 6, Y0 - h - 1], [X1 - d * 21, Y0 - h - 1], [X1 - d * 21, Y0 - h - 0.2], [X1 - d * 6, Y0 - h - 0.2]]);
  g.globalAlpha = 1; if (G && e > 0 && e < 1) { G.flare(g, X1 - d * 22, Y0 - h, 10 * (1 - e), W, 1 - e, 0.4); G.ring(g, X1 - d * 14, Y0 - h, 3 + 10 * e, HG.y, 1 - e, { w: 1.2, sq: 0 }); }
} });
kind('hg_note', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 펼친 공책 (다시 그림): 가죽 겉장 위에 굽은 두 쪽, 왼쪽에는 잰 그림, 오른쪽에는 꼬불꼬불 받아 적는 연필. 손가락 셋을 하나씩 접는다
  var el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 6), u = V.calmN ? 0.7 : (el * 1.1) % 1, i, k, G = K.G; if (G) G.glow(g, x - 6, y - 38, 40, HG.pap, a * 0.4);
  put(g, x - 6, y - 38, 1.12, 1.12, -0.06, function () { g.globalAlpha = a;
    pk(g, HG.ink, '#6c3c1c', [[-24, -11], [0, -8], [24, -11], [24, 14], [0, 17], [-24, 14]], 2.2); poly(g, '#8c5428', [[-23, -10], [0, -7], [0, -5], [-23, -8]]);      // 가죽 겉장
    pk(g, HG.ink, HG.pap, trail([[-22, -12], [-11, -13.4], [0, -9.6], [0, 14.6], [-11, 11], [-22, 12], [-22, -12]], 3), 1.3); pk(g, HG.ink, HG.pap, trail([[0, -9.6], [11, -13.4], [22, -12], [22, 12], [11, 11], [0, 14.6], [0, -9.6]], 3), 1.3);
    poly(g, '#e4d0a4', [[-6, -11], [0, -9.6], [0, 14.6], [-6, 12.4]]); poly(g, '#e4d0a4', [[0, -9.6], [5, -11.4], [5, 12.6], [0, 14.6]]); poly(g, '#ffffff', [[-21, -11.4], [-14, -12.4], [-14, 10.6], [-21, 11.4]]);
    bf(g, HG.r, [[1, -9], [2, 18], [0.6, 22]], 0.9);      // 붉은 가름끈
    g.strokeStyle = HG.ink; g.lineWidth = 0.9; ell(g, -12, -3, 4.4, 5); g.stroke(); bf(g, HG.ink, [[-19, 5], [-6, 5]], 0.35); bf(g, HG.r, [[-17, -9], [-17, 3]], 0.45); bf(g, HG.r, [[-18.4, -9], [-15.6, -9]], 0.4); bf(g, HG.r, [[-18.4, 3], [-15.6, 3]], 0.4);      // 잰 그림: 둥근 것 하나와 붉은 치수 줄
    g.strokeStyle = HG.ink; g.lineWidth = 1; for (k = 0; k < 3; k++) { var L = u * 3 - k; if (L <= 0) break; g.beginPath(); for (i = 0; i <= 15 * min(1, L); i++) g[i ? 'lineTo' : 'moveTo'](5 + i, -6 + k * 5 + sin(i * 2.3 + k) * 1.4); g.stroke(); }
    put(g, 5 + (u * 3 % 1) * 15, -7 + Math.floor(u * 3) * 5, 1, 1, 0.6, function () { pk(g, HG.ink, HG.y, [[-1.8, -15], [1.8, -15], [1.8, -3], [0, 1], [-1.8, -3]], 1.3); poly(g, '#fff0b0', [[-1.2, -14.4], [-0.2, -14.4], [-0.2, -3.4], [-1.2, -3.4]]); poly(g, '#f0c8a0', [[-1.6, -3], [1.6, -3], [0, 0.6]]); poly(g, HG.r, [[-1.8, -17.4], [1.8, -17.4], [1.8, -15], [-1.8, -15]]); }); });
  if (p.ct) { var n = 3 - Math.floor(sg(el, p.ct - 1.2, p.ct) * 3.01); if (el > p.ct - 1.3) for (i = 0; i < 3; i++) lim(g, HG.ink, i < n ? '#f8d0a8' : '#a88868', [[x + 26 + i * 6, y - 22], [x + 26 + i * 6.6, y - (i < n ? 36 : 25)]], 2.1); }
  g.globalAlpha = 1;
} });
kind('hg_button', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var a = min(1, f * 8) * min(1, (1 - f) * 5), el = f * p.dur, d = el > p.go ? 5 : 0, e = sg(el, p.go, p.go + 0.4); if (K.G) { K.G.glow(g, x, y - 34, 30, HG.r, a * (0.35 + 0.25 * sin(time * 14))); if (d && e < 1) { K.G.ring(g, x, y - 30, 8 + 40 * out(e), HG.y, 1 - e, { w: 2.4, sq: 0.6 }); K.G.flare(g, x, y - 34, 22 * (1 - e), HG.y, 1 - e, 0.3); } } g.globalAlpha = a; pk(g, HG.ink, HG.w, [[x - 17, y - 34], [x + 17, y - 34], [x + 21, y - 20], [x - 21, y - 20]], 2.6); poly(g, '#5c3818', [[x - 19.6, y - 25], [x + 19.6, y - 25], [x + 21, y - 20], [x - 21, y - 20]]); dk(g, HG.ink, HG.r, x, y - 37 + d, 12, 6, 2.4); disc(g, '#ff9888', x - 3, y - 39 + d, 5, 2); g.globalAlpha = 1; } });
// 터지는 작살들 (한 조각이 모두 그린다): 적마다 작살이 터지는 때를 엔진의 상태에서 읽어, 그 순간 불꽃과 고리, 나뭇조각, 검은 연기가 인다. all 이면 한꺼번에
function hgT(p, V, el) { var j, w, S; if (!p.T) p.T = []; for (j = 0; j < p.Q.length; j++) { if (p.T[j] != null) continue; if (p.all) { p.T[j] = 0; continue; } w = V.vu && V.vu[p.Q[j][2]]; S = w && w.u && w.u.sk2S; S = S && (S.hg_dart || S.hg_dart2); if (S && S.done) p.T[j] = el; } }
kind('hg_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, j, z, q, R = p.all ? 34 : 27; hgT(p, V, el);
  for (j = 0; j < p.Q.length; j++) { if (p.T[j] == null) continue; z = (el - p.T[j]) / (p.all ? 0.8 : 0.65); if (z >= 1) continue; q = mkAt(V, p.Q[j]);
    G.dust(g, q[0], q[1] - 6, z, j + 3, 0.85 * (1 - z * z), p.all, ['#2c2622', '#6c5c50', '#a89888']);
    if (!p.all) G.fire(g, q[0], q[1] + 5, R * 0.9, R * 1.3 * (1 - z), G.t(V, time) + j, j, 1 - z); if (p.all) { G.glow(g, q[0], q[1] - 6, R * 0.6, HG.o, (1 - z) * 0.6); if (z < 0.4) G.flare(g, q[0], q[1] - 6, R * 0.8, HG.y, 1 - z / 0.4, j); } else G.hit(g, q[0], q[1] - 6, R, z, HG.o, j + 1); G.ring(g, q[0], q[1] + 4, 8 + R * 1.5 * out(z), HG.y, (1 - z) * (1 - z), { w: 3 * (1 - z) + 1 });
    G.debris(g, q[0], q[1], z, j + 7, HG.w, { n: V.lite ? 3 : 6, r: 30, h: 26, s: 3 }); }
  if (p.all) { z = out(f * p.dur / 0.8); if (f * p.dur < 0.8) { G.ring(g, x, y + 4, 20 + 90 * z, HG.o, (1 - f * p.dur / 0.8), { w: 5 }); G.ring(g, x, y + 4, 12 + 60 * z, W, (1 - f * p.dur / 0.8) * 0.8, { w: 2 }); } }
  g.globalAlpha = 1;
} });
// 여운 (바닥): 터진 자리마다 그을린 땅과 주황빛 금, 떠오르는 불티가 남아 천천히 옅어진다
kind('hg_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = u01((p.dur - el) / 1.2), j, k, q; hgT(p, V, el);
  g.save(); g.globalAlpha *= a;
  for (j = 0; j < p.Q.length; j++) { if (p.T[j] == null) continue; k = min(1, (el - p.T[j]) * 8); if (!p.at) p.at = []; if (!p.at[j]) p.at[j] = mkAt(V, p.Q[j]); q = p.at[j];
    G.soft(g, q[0], q[1] + 5, 34, '#20160c', 0.75 * k, 0.6); G.soft(g, q[0], q[1] + 5, 22, '#0c0806', 0.8 * k, 0.6); [0, 1].forEach(function (m) { put(g, q[0] + (hs(j * 2 + m, 3) - 0.5) * 26, q[1] + 7 + (hs(j * 2 + m, 5) - 0.5) * 10, 1, 0.5, hs(j * 2 + m, 7) * 6, function () { g.globalAlpha = a * k; pk(g, HG.ink, m ? '#d8c49c' : HG.pap, [[-4.4, -5.6], [4.4, -5.6], [4.4, 3], [1.4, 5.6], [-4.4, 5.6]], 1); poly(g, '#3c2814', [[4.4, 3], [1.4, 5.6], [1.8, 3.2]]); bf(g, HG.ink, [[-3, -3], [2.6, -3]], 0.3); bf(g, HG.ink, [[-3, -0.4], [2.6, -0.4]], 0.3); }); }); g.globalAlpha = a; if (!V.lite) G.embers(g, q[0], q[1] + 6, 30, 26, G.t(V, time), j * 3 + 1, HG.y, 3, k); }
  g.restore(); g.globalAlpha = 1;
} });
// 날리는 공책 종이: 터지는 바람에 받아 적던 종이들이 화면 가득 솟구쳤다가 팔랑팔랑 내려앉는다 (세 겹: 그늘 · 종이 · 끄적인 줄, 몇 장에는 붉은 표)
kind('hg_pages', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = f * p.dur, a = min(1, t * 8) * u01((p.dur - t) / 0.6), n = V.lite ? 6 : 11, i, b, d, px, py, fl, up = out(t * 2.4);
  for (i = 0; i < n; i++) { b = -PI / 2 + (hs(i, 3) - 0.5) * 2.6; d = (50 + 70 * hs(i, 5)) * up; px = x + cos(b) * d + (V.calmN ? 0 : sin(t * 2.6 + i * 1.7) * 9); py = y - 12 + sin(b) * d * 0.9 + t * t * (16 + 10 * hs(i, 7)); fl = V.calmN ? 0.8 : cos(t * (5 + 3 * hs(i, 9)) + i);
    put(g, px, py, 1.25, 1.25 * (0.35 + 0.65 * Math.abs(fl)), t * (1.2 + hs(i, 11) * 1.6) * (i % 2 ? 1 : -1) + i, function () { g.globalAlpha = a; pk(g, HG.ink, fl < 0 ? '#e8d8b0' : HG.pap, [[-5, -6.4], [5, -6.4], [5, 6.4], [-5, 6.4]], 1.2); poly(g, '#e0cca0', [[2.4, -6], [4.6, -6], [4.6, 6], [2.4, 6]]); if (fl >= 0) { [-3.4, -0.8, 1.8].forEach(function (yy, k) { bf(g, HG.ink, [[-3.6, yy], [-1, yy + (k % 2 ? 0.8 : -0.8)], [1.6, yy]], 0.35); }); if (i % 3 === 0) bf(g, HG.r, [[-3, 3.4], [-1.2, 5.2], [3, 1.6]], 0.7); } }); }
  g.globalAlpha = 1;
} });
// 8.9.40 한지만의 끝내기: 마지막 작살이 터지면 불기둥이 화면 위로 솟고, 터진 자리 둘레에 붉은 연필로 큰 동그라미와 맞음 표를 쓱쓱 그린다 (관찰 일지에 적듯이). 표는 잠깐 남았다가 옅어진다
kind('d2hg_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, q = u01(el / 0.7), top = V.cam.y - 20, a = 1 - sg(f, 0.72, 1), u = sg(el, 0.22, 0.62), u2 = sg(el, 0.7, 0.92), i, N = 44, P = [], C, wob = V.calmN ? 0 : sin(el * 40) * 0.4;
  if (q < 1) { G.pillar(g, x, y + 4, 40 * (1 - q * 0.5), y - top + 40, HG.o, (1 - q) * 0.95); G.pillar(g, x, y + 4, 14 * (1 - q * 0.5), y - top + 40, '#fff4d0', (1 - q) * 0.9);
    G.ring(g, x, y + 3, 14 + 250 * G.out(q), HG.o, (1 - q) * 0.9, { w: 4.5, sq: 0.6 }); G.ring(g, x, y + 3, 8 + 170 * G.out(q), HG.y, (1 - q) * 0.7, { w: 2.2, sq: 0.6 }); if (!V.lite) G.lines(g, x, y, 30 + 90 * q, 70 + 170 * q, 16, 9, HG.y, (1 - q) * 0.8); }
  if (u > 0) { for (i = 0; i <= N * u; i++) { var b = -2.3 + i / N * 6.9, k = 1 + 0.05 * sin(b * 3) + i / N * 0.07; P.push([x + cos(b) * 80 * k, y - 4 + sin(b) * 46 * k]); }
    if (P.length > 1) { g.globalAlpha = a * 0.5; bf(g, '#7c1408', P, 2.3); g.globalAlpha = a * 0.9; bf(g, HG.r, P, 1.4); bf(g, '#ffb0a0', P.map(function (m) { return [m[0] - 0.3, m[1] - 0.4]; }), 0.4); if (u < 1) { C = P[P.length - 1]; G.flare(g, C[0], C[1], 12, HG.y, 0.9, el * 9); } } }
  if (u2 > 0) { var A0 = [x + 40, y - 54], A1 = [x + 51, y - 41], A2 = [x + 78, y - 76], Q = [A0, u2 < 0.4 ? [A0[0] + (A1[0] - A0[0]) * u2 / 0.4, A0[1] + (A1[1] - A0[1]) * u2 / 0.4] : A1]; if (u2 > 0.4) Q.push([A1[0] + (A2[0] - A1[0]) * (u2 - 0.4) / 0.6, A1[1] + (A2[1] - A1[1]) * (u2 - 0.4) / 0.6]);
    g.globalAlpha = a * 0.5; bf(g, '#7c1408', Q, 2.8); g.globalAlpha = a * 0.9; bf(g, HG.r, Q, 1.8); bf(g, '#ffb0a0', Q.map(function (m) { return [m[0] - 0.4, m[1] - 0.5]; }), 0.5); if (u2 < 1) { C = Q[Q.length - 1]; G.flare(g, C[0], C[1], 14, HG.y, 0.9, el * 9); } else if (el < 1.2) G.flare(g, A2[0], A2[1], 26 * (1.2 - el) / 0.28, W, (1.2 - el) / 0.28, 0.4); }
  if (u > 0 && u2 < 1) { C = u2 > 0 ? Q[Q.length - 1] : P[P.length - 1]; if (C) put(g, C[0] + wob, C[1], 1.5, 1.5, 0.6, function () { g.globalAlpha = a; pk(g, HG.ink, HG.r, [[-1.8, -15], [1.8, -15], [1.8, -3], [0, 1], [-1.8, -3]], 1.3); poly(g, '#ff9888', [[-1.2, -14.4], [-0.2, -14.4], [-0.2, -3.4], [-1.2, -3.4]]); poly(g, '#f0c8a0', [[-1.6, -3], [1.6, -3], [0, 0.6]]); poly(g, HG.y, [[-1.8, -17.4], [1.8, -17.4], [1.8, -15], [-1.8, -15]]); }); }
  g.globalAlpha = 1;
} });
// 뭉게구름 한 덩이 (한 번 구워 둔다): 위는 밝고 아래는 불빛이 비친다
function hgPuff(k) { return b0.bake('hgPuff' + k, 128, 128, function (q) { var i, L = [[64, 66, 44]]; for (i = 0; i < 9; i++) { var b = i * 0.698 + k; L.push([64 + cos(b) * 27, 66 + sin(b) * 23, 17 + 10 * hs(i, k + 2)]); } L.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o, j) { var gr = q.createRadialGradient(o[0] - o[2] * 0.3, o[1] - o[2] * 0.5, o[2] * 0.1, o[0], o[1], o[2] * 1.05); gr.addColorStop(0, '#fff6e6'); gr.addColorStop(0.5, '#dccbb6e8'); gr.addColorStop(0.82, '#a8917cb0'); gr.addColorStop(1, '#7c605000'); q.fillStyle = gr; q.beginPath(); q.arc(o[0], o[1], o[2], 0, PI * 2); q.fill(); }); q.globalCompositeOperation = 'source-atop'; var g2 = q.createLinearGradient(0, 64, 0, 116); g2.addColorStop(0, '#ff7c2800'); g2.addColorStop(1, '#e8702470'); q.fillStyle = g2; q.fillRect(0, 0, 128, 128); }); }
// 끝내기: 온 땅이 들썩이며 버섯구름이 화면 위까지 치솟는다. 둥근 갓은 안쪽으로 말려 돌고, 기둥에서는 불길이 샌다
kind('a2hg_cloud', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.1) / 1.1), H = min(230, y - S.top - 18), up = G.out(el / 0.9), h = H * up, t = V.calmN ? 0 : el, i, n = V.lite ? 9 : 16, R = (26 + 34 * up) * (p.big ? 1.1 : 1), hot = 1 - u01(el / 1.1), b = u01(el / 0.8); y += 6; g.save(); g.imageSmoothingEnabled = true;
  if (b < 1) { G.ring(g, x, y, 14 + 220 * G.out(b), HG.y, 1 - b, { w: 5 * (1 - b) + 1, sq: 0.6 }); G.ring(g, x, y - h * 0.5, 10 + 90 * G.out(b), '#fff4d8', (1 - b) * 0.8, { w: 3 * (1 - b) + 0.6, sq: 0.3 }); if (b < 0.25) G.glow(g, x, y - 10, 90, W, (1 - b * 4) * 0.8); G.debris(g, x, y, b, 5, '#8a7050', { n: V.lite ? 7 : 15, r: 120, h: 90, s: 4.6 }); }
  function puff(px, py, z, k, al) { var im = hgPuff(k % 3); if (!im || z < 1) return; g.save(); g.globalAlpha *= al * a; g.translate(px, py); g.rotate(0.16 * sin(t * 0.8 + k * 2)); g.scale(k % 2 ? 1 : -1, 1); g.drawImage(im, -z * 1.25, -z * 1.25, z * 2.5, z * 2.5); g.restore(); }
  for (i = 0; i < 8; i++) { var d = i / 8 * PI * 2 + 0.3, rr = (24 + 40 * G.out(el / 0.8)); puff(x + cos(d) * rr, y - 3 + sin(d) * rr * 0.5, 12 + 5 * hs(i, 3), i, 0.8 * (1 - u01((el - 0.8) / 1.4))); }      // 밑동에서 퍼지는 먼지
  for (i = 0; i < 8; i++) { var v = (i / 8 + t * 0.34) % 1; puff(x + sin(v * 9 + i) * 4, y - v * h * 0.92, 13 + 5 * v + 3 * hs(i, 4), i + 2, 0.95 * (1 - u01((el - 0.7) / 0.5) * (1 - u01((v - 0.3) / 0.25)))); } G.glow(g, x, y - h * 0.35, 26, HG.o, 0.8 * hot * a, 2.4); if (hot > 0) G.fire(g, x, y + 2, 34, h * 0.7 + 20, t * 1.4, 3, hot * a);
  var L = []; for (i = 0; i < n; i++) { var c = i / n * PI * 2, rl = t * 1.7 + i * 1.3, r2 = R * (0.72 + 0.3 * cos(rl)); L.push([x + cos(c) * r2, y - h + sin(c) * r2 * 0.34 - sin(rl) * R * 0.28, 17 + 8 * hs(i, 6), i]); } L.push([x, y - h - R * 0.34, 27, 1]); L.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { puff(o[0], o[1], o[2] * (0.5 + 0.5 * up), o[3], 1); }); G.glow(g, x, y - h + 10, R * 1.3, HG.o, 0.75 * hot * a, 0.6); if (!V.lite) G.sparks(g, x, y - h * 0.6, b, 9, HG.y, { n: 18, r: 100, up: 0.5, len: 11, grav: 40 }); g.restore();
} });
// 남는 자리: 재어 놓은 눈금판. 폭발이 번진 만큼 둥근 눈금과 가로세로 줄이 주황빛으로 남고, 바늘이 떨다가 멎는다
kind('a2hg_chart', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01(el / 2.2), R = p.R * G.out(el / 0.5), t = V.calmN ? 0 : el, i; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2, '#180c06', 1, 0.58); G.soft(g, x, y, R * 1.6, '#180c06', 1, 0.58); G.glow(g, x, y, R * 1.1, HG.o, 0.25 + 0.5 * hot, 0.56); g.save(); g.translate(x, y); g.scale(1, 0.58); g.globalCompositeOperation = 'lighter'; var A0 = g.globalAlpha;
  [[3, '#c85c18', 0.35], [1, '#ffd890', 0.9]].forEach(function (m) { g.strokeStyle = m[1]; g.lineWidth = m[0]; g.globalAlpha = A0 * m[2]; g.beginPath(); for (i = 1; i <= 4; i++) { g.moveTo(R * i / 4, 0); g.arc(0, 0, R * i / 4, 0, PI * 2); } for (i = 0; i < 12; i++) { var b = i / 12 * PI * 2; g.moveTo(cos(b) * R * 0.1, sin(b) * R * 0.1); g.lineTo(cos(b) * R, sin(b) * R); } for (i = 0; i < 72; i++) { var c = i / 72 * PI * 2, r0 = i % 6 ? 0.96 : 0.91; g.moveTo(cos(c) * R * r0, sin(c) * R * r0); g.lineTo(cos(c) * R * 1.02, sin(c) * R * 1.02); } g.stroke(); });
  g.globalAlpha = A0 * 0.35; g.fillStyle = HG.o; for (i = 0; i < 12; i++) if (hs(i, 7) > 0.45) { var b0a = i / 12 * PI * 2, rr = R * (0.25 + 0.25 * Math.floor(1 + 3 * hs(i, 9))); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, min(R, rr), b0a, b0a + PI / 6); g.fill(); } g.globalAlpha = A0; var nd = -0.8 + 0.5 * Math.exp(-t * 1.4) * sin(t * 17); G.streak(g, 0, 0, cos(nd) * R * 0.95, sin(nd) * R * 0.95, 4, HG.r, 0.95); g.restore(); disc(g, HG.ink, x, y, 5, 3.4); disc(g, HG.y, x, y - 0.8, 3.6, 2.4); if (hot > 0) for (i = 0; i < 7; i++) { var d = i * 2.4, e = R * (0.25 + 0.6 * hs(i, 4)); G.fire(g, x + cos(d) * e, y + sin(d) * e * 0.58, 10, 17 * hot, G.t(V, time) + i, i, hot); } G.embers(g, x, y + 8, R * 1.8, 70, G.t(V, time), 6, HG.y, V.lite ? 5 : 14, 0.8); g.restore();
} });
two('hange', function (id, big, B) { reg(id, big, { motion: big ? '작살 줄을 단추에 이어 누르기' : '작살을 꽂고 받아 적으며 세기',
  cast: function (c) { con(c); var o = c.o; c.dim(big ? 4.2 : 1.2).castPose(HG.y).sfx('open'); K.G.buzz(c, 14); c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: big ? '역시 맞았어!' : '어디 재 볼까!', s: c.s0, c: [HG.ink, HG.pap, HG.ink], dur: 0.7 }); marks(c).slice(0, 4).forEach(function (q, j) { c.at(0.06 + j * 0.12, function () { c.sfx('tellTick').fx('hg_rule', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], im: j, dur: 0.42 }); }); c.at(B[0] - 0.24 + j * 0.03, function () { c.sfx('arrow').fx('beam', { x0: o[0], y0: o[1] - 0.6, x1: q[0], y1: q[1] - 0.4, x: o[0], y: o[1], w: 2, c: HG.rope, dur: 0.24 }); }); }); },
  beat: function (c, i, L) { var Q0 = marks(c).slice(0, 4), M0 = mid(Q0, c), nq = Q0.length; if (!i) { c.boom('pike_thrust').shake(0.18).stop(0.03); K.G.buzz(c, 24); c.hits(function (x, y) { bits(c, x, y, [HG.y, HG.st], 4); }, 5); if (nq) { c.hg = [c.fx('hg_boom', { x: M0[0], y: M0[1], Q: Q0, dur: big ? 2 : 3.8 }), c.fx('hg_burn', { x: M0[0], y: M0[1], Q: Q0, dur: big ? 4.4 : 5.8 })]; } if (!big) { c.at(0.3, function () { if (!c.hgCut) { c.sfx('open'); c.hg.push(c.fx('a2hg_chart', { x: M0[0], y: M0[1], R: 84, dur: 6.6 })); } }); c.fx('hg_note', { x: c.ux, y: c.uy, ct: 2.4, dur: 3 }); [1.2, 1.6, 2.0].forEach(function (t) { c.at(t, function () { c.sfx('tellTick'); }); }); [0, 1, 2, 3].forEach(function (j) { if (j < marks(c).length) c.at(2.4 + j * 0.2, function () { if (c.hgCut) return; var e = j === nq - 1; c.sfx('emberPop').boom(e ? 'boom' : 'kick').shake(e ? 0.36 : 0.22).stop(e ? 0.06 : 0.02); K.G.buzz(c, e ? [80, 40, 150] : 24); if (e) { c.hg.push(c.fx('a2hg_cloud', { x: M0[0], y: M0[1], dur: 3.4 })); c.at(0.24, function () { if (!c.hgCut) c.sfx('open'); }); c.at(0.92, function () { if (c.hgCut) return; c.sfx('guard').shake(0.12); K.G.buzz(c, 30); }); c.fx('hg_pages', { x: c.o[0], y: c.o[1], dur: 2.6 }); c.flash(W, 0.12).wash(HG.o, 0.08, 0.6).light(M0[0], M0[1], 46, HG.o, 0.7, 0.5); c.at(0.2, function () { c.shake(0.14); }); c.at(0.42, function () { c.shake(0.07); }); } }); }); } else { c.fx('hg_button', { x: c.ux, y: c.uy, go: 0.72, dur: 1.5 }); c.at(0.72, function () { if (c.hgCut) return; c.sfx('guard').shake(0.1); K.G.buzz(c, 30); }); [0, 1, 2, 3].forEach(function (j) { if (j < marks(c).length) c.at(1 + j * 0.15, function () { if (c.hgCut) return; c.sfx('emberPop').shake(0.2).stop(0.02); K.G.buzz(c, 24); }); }); } return; } var M = mid(marks(c), c); c.hg.push(c.fx('a2hg_chart', { x: M[0], y: M[1], R: 92, dur: 4.6 }), c.fx('a2hg_cloud', { x: M[0], y: M[1], big: 1, dur: 3.7 })); c.sfx('thunderBig'); c.fx('hg_boom', { x: M[0], y: M[1], Q: Q0, all: 1, dur: 0.9 }); c.fx('hg_burn', { x: M[0], y: M[1], Q: Q0, all: 1, dur: 2.6 }); c.fx('hg_pages', { x: M[0], y: M[1], dur: 2.8 }); c.boom('boom').shake(0.44).stop(0.09).flash(W, 0.08).wash(HG.o, 0.09, 0.6).light(M[0], M[1], 50, HG.o, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]); c.hits(function (x, y) { bits(c, x, y, [HG.y, HG.o, HG.w], c.lite ? 3 : 6); }, 5); c.at(0.2, function () { c.shake(0.2); }); c.at(0.42, function () { c.shake(0.1); }); },
  cancel: function (c) { c.hgCut = true; (c.hg || []).forEach(function (p) { if (p) p.t = p.dur; }); } }); });

// ───────── 사샤 ─────────
var SS = { ink:'#291d23', skin:'#b9612e', gold:'#ffb530', hot:'#fff3ab', steam:'#fffbe5', steel:'#88b2bd', iron:'#32405b' };
function ssPx(g,c,x,y,w,h) {
  g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h);
}
// 껍질에 박힌 눈과 포슬한 속살. 쪼갤 때는 자른 면이 서로 마주 보고 착지할 때는 위를 향한다.
function ssHalf(g,x,y,s,k,r) {      // 8.9.39 붓으로 다시 그렸다 (도트 조각을 걷었다): 둥근 껍질, 김 나는 노란 자른 면, 아래 그늘과 껍질의 눈
  put(g,x,y,s*k,k,r,function(){ var A=g.globalAlpha, q;
    function e(c,ex,ey,rx,ry,h){ g.beginPath(); g.ellipse(ex,ey,rx,ry,0,0,h?PI:PI*2); g.fillStyle=c; g.fill(); }
    e(SS.ink,0,0,9.6,7.6); e(SS.skin,0,0.4,8.4,6.4); e('#793433',0,3.2,7,3.2,1);
    q=g.createRadialGradient(-2,-3,0.5,0,-1,8); q.addColorStop(0,SS.steam); q.addColorStop(0.55,SS.hot); q.addColorStop(1,SS.gold); e(q,0,-1.3,7.4,4.5);
    e('#5a2422',-4.6,3.6,0.8,0.6); e('#5a2422',3.4,3.2,0.8,0.6); e('#d88a48',0.4,4.6,1.6,0.5);
    g.globalAlpha=A*0.75; e('#ffffff',-2.8,-2.8,2.4,0.9); g.globalAlpha=A;
  });
}
// 무쇠솥 (8.9.39 붓으로 다시 그렸다): 배가 부른 검푸른 몸에 왼쪽 빛줄, 쇠 테와 귀 두 개, 둥근 뚜껑과 금빛 꼭지. 뚜껑이 들리면 금빛 국물이 끓고, 마지막 화살 뒤엔 도로 닫힌다
function ssPot(g,x,y,lift,t) {
  var i, q, A=g.globalAlpha;
  function e(c,ex,ey,rx,ry){ g.beginPath(); g.ellipse(ex,ey,rx,ry,0,0,PI*2); g.fillStyle=c; g.fill(); }
  g.save(); g.translate(Math.round(x),Math.round(y)); g.lineJoin='round';
  e(SS.ink,-19,-3,3.4,2.6); e(SS.ink,19,-3,3.4,2.6); e(SS.steel,-19.4,-3.4,1.8,1.2); e('#516789',19.4,-3.4,1.8,1.2);
  g.beginPath(); g.moveTo(-16.5,-5); g.bezierCurveTo(-18,6,-13,10.5,-8,10.5); g.lineTo(8,10.5); g.bezierCurveTo(13,10.5,18,6,16.5,-5); g.closePath();
  q=g.createLinearGradient(-17,0,17,0); q.addColorStop(0,'#3a4c6c'); q.addColorStop(0.28,'#6a82a6'); q.addColorStop(0.55,SS.iron); q.addColorStop(1,'#161c2c');
  g.fillStyle=q; g.fill(); g.lineWidth=1.5; g.strokeStyle=SS.ink; g.stroke();
  bf(g,'#c8dce6',[[-11.5,-2],[-12,3],[-10,7.5]],function(v){ return 1.5*sin(PI*v)+0.2; });
  bf(g,'#0e1220',[[-9,9.4],[0,10],[9,9.4]],0.7);
  e(SS.ink,0,-5,18.4,3.8); e(SS.steel,0,-5.4,17,2.9);
  if(lift){ q=g.createRadialGradient(-3,-6,1,0,-5,15); q.addColorStop(0,SS.hot); q.addColorStop(0.6,SS.gold); q.addColorStop(1,SS.skin); e(q,0,-5.2,15.4,2.3);
    for(i=-1;i<=1;i++){ var z=-6.4-1.5*sin(t*9+i*4); e(SS.skin,i*7,z,3.2,2.6); e(SS.gold,i*7,z-0.3,2.6,2.1); e('#ffffff',i*7-0.9,z-1,0.9,0.6); e('#95cb35',i*7+2.6,z-1.6,1.3,0.8); } }
  else e('#1c2538',0,-5.2,15.4,2.3);
  g.translate(0,-lift);
  g.beginPath(); g.moveTo(-17.5,-7); g.bezierCurveTo(-15,-16,15,-16,17.5,-7); g.closePath();
  q=g.createLinearGradient(-16,-15,14,-6); q.addColorStop(0,'#9ec4cc'); q.addColorStop(0.4,'#516789'); q.addColorStop(1,'#1c2538');
  g.fillStyle=q; g.fill(); g.strokeStyle=SS.ink; g.stroke();
  bf(g,'#ffffff',[[-12,-9.6],[-7,-12.8],[-1,-13.6]],function(v){ return 1.1*sin(PI*v)+0.15; });
  bf(g,SS.ink,[[-17.5,-7],[17.5,-7]],1.1); bf(g,SS.steel,[[-16,-7.6],[10,-7.6]],0.45);
  e(SS.ink,0,-15.6,4.4,2.8); e(SS.gold,0,-16,3.2,1.9); e(SS.hot,-0.8,-16.6,1.5,0.7);
  g.restore(); g.globalAlpha=A;
}
kind('ss_bait',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  if(p.off || p.owner.dead) return;
  var t=p.t, big=p.pot, calm=V.calmN, lite=V.lite || calm, s=p.s, i,j;
  var u=sg(t,big ? .13:.39,p.go), o=X.ease(sg(t,.1,.3)), a=min(1,t*9)*(1-sg(f,.9,1));
  var x0=p.ax*16+8, y0=p.ay*16-13, sx=x0+(big?0:s*(7+o*7));
  var bx=sx+(x-sx)*u, by=y0+(y-y0)*u-4*u*(1-u)*(calm?0:big?12:23);
  var rest=t-p.go, r=calm ? .3:t, lift=big?sg(rest,0,.16)*(1-sg(t,p.fin+.18,p.fin+.38)):0;
  if(u===1){
    g.globalAlpha=a*.5; disc(g,SS.ink,x,y+(big?9:7),big?16:10,3);
    // 겨자빛 김이 바깥으로 퍼진다.
    if(!lite && rest<.65) for(i=0;i<6;i++){
      var b=i*PI/3+.2, v=rest/.65;
      g.globalAlpha=a*sin(v*PI)*.85;
      for(j=0;j<13;j++){
        var d=(big?10:4)+out(v)*29+j, w=sin(j*.48-v*5)*3;
        ssPx(g,j<5?SS.gold:SS.hot,x+cos(b)*d-sin(b)*w,y+sin(b)*d*.65+cos(b)*w,2,j<10?2:1);
      }
    }
  }
  if(!big && t<.72) {
    g.globalAlpha=a*(1-sg(t,.44,.72));
    ssHalf(g,x0-s*(7+o*6),y0, -s,1.2,-PI/2+o*.34);
  }
  g.globalAlpha=a;
  if(big) ssPot(g,bx,by,Math.round(lift*(calm?12:18+sin(r*6)*2)),r);
  else ssHalf(g,bx,by,s,1,(-PI/2+o*.34)*(1-u)+(calm?0:u*PI*2));
  if(!big || lift) for(i=0;i<(lite?1:3);i++){
    var q=(r*1.5+i/3)%1;
    g.globalAlpha=a*(big?lift:1)*sin(PI*q)*.86;
    for(j=0;j<10;j++) ssPx(g,SS.steam,bx+(lite?0:i-1)*5+sin(j*.67-r*6+i)*2,by-(big?11:6)-j-q*8,j>7?1:2,2);
  }
  if(big && !calm && t>p.fin+.38) star4(g,SS.steam,x-8,y-12,6*sin(PI*sg(t,p.fin+.38,p.fin+.65)));
  g.globalAlpha=1;
} });
// 화살촉을 원점으로 잡아 날아가는 방향과 꽂히는 자리를 맞춘다.
function ssArrow(g,x,y,angle,fin) { var A=g.globalAlpha; ssShaft(g,x,y,angle,fin?1.05:0.82,A,0); g.globalAlpha=A; }      // 8.9.39 도트 화살을 걷고 다시 그린 화살(ssShaft)을 쓴다
kind('ss_rain',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var z=p.bait;
  if(z.off || z.owner.dead) return;
  var hit=p.land!=null, age=hit?p.t-p.land:0, big=z.pot, lite=V.lite || V.calmN, i;
  var a=hit?1-sg(age,p.tail*.44,p.tail):1, n=(big?6:3)+(p.fin?3:0)-(lite?1:0);
  var u=hit?1:sg(p.t,p.go-.23,p.go+.035), draw=sg(p.t,0,p.go-.23)*(1-sg(u,0,.15));
  var x0=z.ax*16+8, y0=z.ay*16-(big?24:14), s=z.s;
  if(!hit && !p.fin) put(g,x0,y0,s,1,0,function(){
    g.globalAlpha=a*(p.first?min(1,p.t*8):1);
    var A0=g.globalAlpha, LB=[[-3,-14],[3,-9.5],[6.4,-4.5],[7.6,0],[6.4,4.5],[3,9.5],[-3,14]];      // 8.9.39 붓으로 다시 그린 나뭇가지와 활
    if(big) {
      bf(g,SS.ink,[[-32,18],[-12,14],[14,9.5]],function(v){ return 3.4-1.2*v; }); bf(g,'#7c4a22',[[-32,18],[-12,14],[14,9.5]],function(v){ return 2.4-1*v; }); bf(g,'#c08a4c',[[-30,16.8],[-12,13],[12,8.8]],0.5);
      [[-31,12,7,4.4],[-22,8,6.4,4],[-13,11,5.6,3.6],[-27,20,5.4,3.2],[13,5,5.6,3.6]].forEach(function(q){
        g.beginPath(); g.ellipse(q[0],q[1],q[2],q[3],-0.3,0,PI*2); g.fillStyle='#183b25'; g.fill();
        g.beginPath(); g.ellipse(q[0]+0.4,q[1]-0.6,q[2]-1.3,q[3]-1.2,-0.3,0,PI*2); g.fillStyle='#64aa38'; g.fill();
        g.beginPath(); g.ellipse(q[0]-0.8,q[1]-1.4,q[2]*0.4,q[3]*0.32,-0.3,0,PI*2); g.fillStyle='#bbed4c'; g.fill(); });
    }
    bf(g,SS.steam,[[-3,-14],[-4-draw*10,0],[-3,14]],.65);
    bf(g,SS.ink,LB,function(v){ return 1.9+0.9*sin(PI*v); }); bf(g,'#7c3c18',LB,function(v){ return 1.1+0.9*sin(PI*v); }); bf(g,SS.skin,LB.map(function(q){ return [q[0]+0.4,q[1]]; }),function(v){ return 0.6+0.6*sin(PI*v); }); bf(g,'#f0a868',LB.map(function(q){ return [q[0]+0.9,q[1]]; }),0.3);
    pk(g,SS.ink,SS.gold,[[5.2,-3],[9.6,-3],[9.6,3],[5.2,3]],0.9); poly(g,SS.hot,[[6,-2.4],[7.2,-2.4],[7.2,2.4],[6,2.4]]);
    [-1,1].forEach(function(m){ pk(g,SS.ink,SS.gold,[[-4.4,m*13],[-1.8,m*13],[-2.6,m*15.8],[-4.4,m*15.4]],0.8); }); g.globalAlpha=A0;
    if(!u) ssArrow(g,(p.fin?19:15)-draw*10,0,0,p.fin);
  });
  if(!u) return;
  for(i=0;i<n;i++){
    var b=(i*2*PI/n)+p.phase, tx=x+cos(b)*(big?29:21), ty=y+sin(b)*(big?22:16)+5;
    var dx=tx-x0-s*6, dy=ty-y0, h=V.calmN?0:(big?13:10)+i%3*2;
    var xx=tx-dx*(1-u), yy=ty-dy*(1-u)-4*h*u*(1-u);
    if(!lite && (!hit || age<.13)){
      var v=max(0,u-(hit ? .6*(1-age/.13):.55)), m=(u+v)*.5;
      g.globalAlpha=a*(p.fin ? .82:.52);
      bf(g,p.fin?SS.gold:SS.hot,[[tx-dx*(1-v),ty-dy*(1-v)-4*h*v*(1-v)],
        [tx-dx*(1-m),ty-dy*(1-m)-4*h*m*(1-m)],[xx,yy]],p.fin?1.3:1);
    }
    g.globalAlpha=a;
    ssArrow(g,xx,yy,Math.atan2(dy+4*h*(2*u-1),dx),p.fin);
    if(hit && age<.17 && !V.calmN) star4(g,SS.hot,xx,yy,(p.fin?8:4)*(1-age/.17));
  }
  g.globalAlpha=1;
} });
// 냄새가 퍼지는 자리 (바닥): 던지기 전에 화살이 떨어질 둘레가 먼저 켜지고, 미끼가 놓이면 따뜻한 빛과 오므라드는 냄새 고리가 적을 부른다.
//   다 쏜 뒤에는 그을린 흙과 박힌 화살, 흙먼지와 금빛 가루가 천천히 걷힌다
// 화살 한 대 (다시 그림): 어두운 대에 밝은 줄, 세 겹 쇠 촉, 붉은 깃 두 장. (x, y) 는 촉 끝, ang 은 날아가는 쪽. q 는 깃의 떨림
function ssShaft(g, x, y, ang, sc, a, q) {
  put(g, x, y, sc, sc, ang, function () { g.globalAlpha = a;
    bf(g, SS.ink, [[-27, 0], [-5, 0]], 1.5); bf(g, '#8a5a2c', [[-27, 0], [-5, 0]], 0.9); bf(g, '#e8c088', [[-26, -0.45], [-6, -0.45]], 0.3);
    pk(g, SS.ink, SS.steel, [[-8, -3.2], [0, 0], [-8, 3.2], [-6, 0]], 1.1); poly(g, '#f4f8fa', [[-7, -2.2], [-1, 0], [-6, 0]]); poly(g, '#4c6470', [[-7, 2.2], [-1, 0], [-6, 0]]);
    g.save(); g.translate(-24, 0); g.rotate(q || 0); pk(g, SS.ink, '#ff552a', [[0, 0], [-5, -4], [3, -4], [6, 0]], 0.9); pk(g, SS.ink, '#c03a1c', [[0, 0], [-5, 4], [3, 4], [6, 0]], 0.9); bf(g, SS.steam, [[-3, -2.6], [3, -2.6]], 0.3); g.restore(); });
  g.globalAlpha = 1;
}
function ssRainAt(V, x, y, s, j) { var ex = x + ((j * 0.37 + 0.13) % 1 - 0.5) * 112, ey = y + 4 + ((j * 0.61 + 0.3) % 1 - 0.5) * 44, sx0 = ex - s * 64, sy0 = V.cam.y + 16; return [ex, ey, sx0, sy0, Math.atan2(ey - sy0, ex - sx0)]; }
// 큰 활 (새로 그림): 마지막 소나기 앞에 하늘을 겨눠 크게 당긴다. 세 겹 나무 활대와 금빛 고자, 팽팽한 시위, 촉이 빛나는 화살. 놓으면 화살이 빛줄기가 되어 하늘로 솟고 시위가 떤다
kind('d2ss_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el * 9) * u01((p.dur - el) / 0.3), dr = el < p.go ? X.ease(u01(el / (p.go * 0.8))) : 0, rl = el - p.go, an = p.s > 0 ? -1.05 : PI + 1.05, bx = x + p.s * 9, by = y - 16, i, L = trail([[-4, -21], [3, -15], [7, -7], [8.4, 0], [7, 7], [3, 15], [-4, 21]], 3), vb = rl > 0 && !V.calmN ? sin(rl * 70) * 2.4 * Math.exp(-rl * 7) : 0, k;
  G.glow(g, bx, by, 38, SS.gold, a * (0.25 + 0.3 * dr));
  put(g, bx, by, 1.5, 1.5 * (p.s > 0 ? 1 : -1), an, function () { g.globalAlpha = a;
    bf(g, SS.steam, [[-4, -21], [-4 - dr * 13 + vb, 0], [-4, 21]], 0.45);
    bf(g, SS.ink, L, function (v) { return 2.1 + 1.1 * sin(PI * v); }); bf(g, '#7c3c18', L, function (v) { return 1.3 + 1.1 * sin(PI * v); }); bf(g, SS.skin, L.map(function (q) { return [q[0] + 0.5, q[1]]; }), function (v) { return 0.8 + 0.8 * sin(PI * v); }); bf(g, '#f0a868', L.map(function (q) { return [q[0] + 1.1, q[1]]; }), function (v) { return 0.25 + 0.3 * sin(PI * v); });
    pk(g, SS.ink, SS.gold, [[5.6, -3.4], [10.6, -3.4], [10.6, 3.4], [5.6, 3.4]], 1); poly(g, SS.hot, [[6.4, -2.8], [7.8, -2.8], [7.8, 2.8], [6.4, 2.8]]);
    [-1, 1].forEach(function (m) { pk(g, SS.ink, SS.gold, [[-5.6, m * 19.4], [-2.4, m * 19.4], [-3.4, m * 23], [-5.6, m * 22.6]], 0.9); });
    if (rl <= 0) ssShaft(g, 24 - dr * 13, 0, 0, 0.9, a, 0); });
  g.globalAlpha = 1;
  if (rl <= 0) G.flare(g, bx + cos(an) * (36 - dr * 19), by + sin(an) * (36 - dr * 19), 6 + 8 * dr, SS.hot, a * dr, el * 6);
  else { k = u01(rl / 0.3); G.streak(g, bx + cos(an) * (20 + 150 * k), by + sin(an) * (20 + 150 * k), bx + cos(an) * (60 + 260 * k), by + sin(an) * (60 + 260 * k), 4 * (1 - k) + 1, SS.gold, 1 - k); G.ring(g, bx + cos(an) * 14, by + sin(an) * 14, 4 + 26 * k, SS.hot, 1 - k, { w: 2, sq: 0 }); if (!V.lite) G.lines(g, bx, by, 14 + 10 * k, 30 + 26 * k, 8, 3, SS.hot, (1 - k) * 0.7); }
} });
kind('ss_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), on = sg(t, p.go - 0.05, p.go + 0.2), z = u01((t - p.fin) / 0.3), R = p.pot ? 52 : 44, i, k, b, q;
  g.save(); g.globalAlpha *= a;
  G.ring(g, x, y + 4, R * G.back(u01(t / 0.3)), SS.gold, 0.7 * (1 - z), { w: 1.6 }); G.glow(g, x, y + 4, R * 1.2, SS.gold, (0.16 + 0.3 * on) * (1 - z * 0.7), 0.5);
  if (on > 0 && z < 1) for (i = 0; i < 2; i++) { k = (G.t(V, t) * 0.9 + i * 0.5) % 1; G.ring(g, x, y + 4, (p.pot ? 100 : 82) * (1 - k) + 8, SS.steam, on * (1 - z) * sin(PI * k) * 0.5, { w: 1.2, core: false }); }
  if (on > 0 && z < 1 && !V.lite) G.embers(g, x, y, R * 1.6, 40, G.t(V, time), 5, SS.hot, 7, on * (1 - z) * 0.8);
  if (z > 0) { G.soft(g, x, y + 5, R * 1.5, '#241a10', 0.7 * z, 0.6); G.soft(g, x, y + 5, R, '#100c08', 0.7 * z, 0.6);
    for (i = 0; i < (V.lite ? 4 : 7); i++) { b = ssRainAt(V, x, y, p.s, i); q = (t - p.fin - 0.1 - i * 0.03) * 1; ssShaft(g, b[0], b[1], b[4], 1.15, a * z, V.calmN || q < 0 ? 0 : sin(q * 34) * 0.22 * Math.exp(-q * 2.2)); }      // 비스듬히 박힌 화살, 깃이 떨린다
    g.globalAlpha = a; 
    if (!V.lite) G.embers(g, x, y + 8, R * 1.5, 30, G.t(V, time), 2, SS.gold, 6, z); }
  g.restore(); g.globalAlpha = 1;
} });
// 꽂히는 순간 (한 조각이 모두 그린다): 맞은 적마다 금빛 섬광, 마지막 소나기는 가운데서 두 겹 고리와 흙먼지가 퍼진다
kind('ss_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var j, q, k = out(f), a = (1 - f) * (1 - f);
  for (j = 0; j < p.Q.length; j++) { q = [p.Q[j][0] * 16 + 8, p.Q[j][1] * 16]; if (p.last) G.glow(g, q[0], q[1], 11, SS.gold, (1 - f) * 0.7); else G.hit(g, q[0], q[1], 12, f, SS.gold, j + p.i); if (!V.lite) G.sparks(g, q[0], q[1], f, j + p.i * 3, SS.hot, { n: p.last ? 8 : 4, r: p.last ? 28 : 16, up: 0.5, len: 5, w: 1.2 }); }
  if (p.last) { for (j = 0; j < (V.lite ? 4 : 7); j++) { q = u01(f * 3.6 - j * 0.1); if (q <= 0) continue; var B0 = ssRainAt(V, x, y, p.s, j), qq = q * q, ax = B0[2] + (B0[0] - B0[2]) * qq, ay = B0[3] + (B0[1] - B0[3]) * qq; if (q < 1) G.streak(g, B0[2] + (B0[0] - B0[2]) * max(0, qq - 0.22), B0[3] + (B0[1] - B0[3]) * max(0, qq - 0.22), ax, ay, 1.3, SS.gold, 0.55); ssShaft(g, ax, ay, B0[4], 1.15, 1, 0); if (q >= 1 && f * 3.6 - j * 0.1 < 1.5) { G.ring(g, B0[0], B0[1] + 2, 3 + 12 * (f * 3.6 - j * 0.1 - 1) * 2, SS.hot, 1 - (f * 3.6 - j * 0.1 - 1) * 2, { w: 1.4 }); } }      // 화면 위에서 한 대씩 또렷하게 쏟아져 꽂히는 화살
    G.ring(g, x, y + 4, 14 + 120 * k, SS.gold, a, { w: 5 * (1 - f) + 1 }); G.ring(g, x, y + 4, 8 + 52 * k, W, a * 0.8, { w: 1.8 });  G.debris(g, x, y + 2, f, 4, '#8a6a48', { n: V.lite ? 4 : 8, r: 44, h: 24, s: 3 }); }
  else if (p.land) { G.ring(g, x, y + 4, 6 + 34 * k, SS.hot, a, { w: 2 }); G.puff(g, x, y + 6, f, 3, '#d8c8a0', 0.5, { n: 5, r: 16, s: 6, rise: 4, flat: 1 }); }
  g.globalAlpha = 1;
} });
// 구운 감자: k 0 통감자, 1 반으로 갈라져 노란 속이 보인다 (한 번 구워 둔다)
function ssPotato(k) { return b0.bake('ssPot' + k, 110, 90, function (q) { var gr, i; q.translate(55, 45); q.lineJoin = 'round'; function body() { q.beginPath(); q.moveTo(-42, 2); q.bezierCurveTo(-44, -28, -14, -36, 8, -30); q.bezierCurveTo(36, -28, 48, -8, 42, 10); q.bezierCurveTo(36, 34, 4, 34, -12, 32); q.bezierCurveTo(-32, 30, -42, 20, -42, 2); } body(); q.lineWidth = 7; q.strokeStyle = SS.ink; q.stroke(); gr = q.createRadialGradient(-12, -16, 4, 0, 0, 48); gr.addColorStop(0, '#f8d08c'); gr.addColorStop(0.5, '#d08c48'); gr.addColorStop(1, '#844c20'); q.fillStyle = gr; q.fill(); q.save(); q.clip(); for (i = 0; i < 16; i++) { q.fillStyle = i % 2 ? '#6c3c18' : '#f0c080'; q.globalAlpha = 0.65; q.beginPath(); q.ellipse(-38 + 76 * hs(i, 3), -28 + 58 * hs(i, 5), 1.5 + 2.6 * hs(i, 7), 1.5, hs(i, 9) * 3, 0, PI * 2); q.fill(); } q.restore(); q.globalAlpha = 1; if (k) { q.beginPath(); q.moveTo(-32, -2); q.bezierCurveTo(-18, -26, 20, -26, 34, -2); q.bezierCurveTo(20, 18, -18, 18, -32, -2); q.lineWidth = 4; q.strokeStyle = SS.ink; q.stroke(); gr = q.createRadialGradient(0, -5, 3, 0, 0, 36); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.6, '#ffe070'); gr.addColorStop(1, '#f0a830'); q.fillStyle = gr; q.fill(); q.strokeStyle = '#e8a030'; q.lineWidth = 2; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(-18 + i * 7, -10 + 5 * (i % 2)); q.lineTo(-14 + i * 7, 2 + 4 * (i % 2)); q.stroke(); } q.beginPath(); q.moveTo(-9, -13); q.lineTo(9, -14); q.lineTo(12, -3); q.lineTo(-6, -1); q.closePath(); q.lineWidth = 2; q.strokeStyle = '#d89020'; q.stroke(); q.fillStyle = '#fff8a8'; q.fill(); } }); }
// 남는 자리: 갈아 놓은 밭. 이랑이 둥글게 줄지어 서고 푸른 감자 싹이 쏙쏙 돋는다
kind('a2ss_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), R = p.R * G.out(el / 0.3), i, j, t = G.t(V, time); y += 7; g.save(); g.globalAlpha = a * 0.55 * min(1, el / 0.3); g.fillStyle = '#241408'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, R * 1.9, '#100804', 1, 0.6); G.glow(g, x, y, R * 1.25, SS.gold, 0.4, 0.58); g.save(); g.beginPath(); for (i = 0; i <= 36; i++) { var b = i / 36 * PI * 2, r = R * (0.94 + 0.1 * hs(i % 36, 2)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + sin(b) * r * 0.58); } g.fillStyle = '#4c2c18'; g.fill(); g.clip(); for (j = -5; j <= 5; j++) { var yy = y + j * 10, C = []; for (i = -8; i <= 8; i++) C.push([x + i * 13, yy + 3 * sin(i * 0.5 + j) - 1.2 * hs(i + 9, j + 6)]); bf(g, '#1c0e06', C.map(function (o) { return [o[0], o[1] + 3]; }), 3.4); bf(g, '#7c4c2c', C, 2.8); bf(g, '#b07c4c', C.map(function (o) { return [o[0], o[1] - 1.5]; }), 1); } g.restore();
  for (i = 0; i < 24; i++) { b = i * 2.4; r = R * 0.9 * Math.sqrt((i + 0.6) / 24); var px = x + cos(b) * r, py = y + Math.round(sin(b) * r * 0.058) * 10 - 1, k = G.back(u01((el - 0.5 - 0.9 * hs(i, 3)) / 0.35)), h = (7 + 4 * hs(i, 5)) * k, w = sin(t * 2.4 + i) * 1; if (k <= 0) continue; for (j = -1; j <= 1; j++) { bf(g, '#12280c', [[px, py], [px + j * h * 0.5 + w * 0.5, py - h * 0.7], [px + j * h * 0.9 + w, py - h * (j ? 0.75 : 1.15)]], function (v) { return 2.6 * sin(PI * (0.25 + v * 0.7)) + 0.5; }); bf(g, j ? '#68b040' : '#a8e868', [[px, py], [px + j * h * 0.5 + w * 0.5, py - h * 0.7], [px + j * h * 0.9 + w, py - h * (j ? 0.75 : 1.15)]], function (v) { return 1.6 * sin(PI * (0.25 + v * 0.7)) + 0.1; }); } if (i % 5 === 0) { disc(g, SS.ink, px + w, py - h * 1.2, 2.9); disc(g, '#ffffff', px + w, py - h * 1.2, 2.1); disc(g, SS.gold, px + w, py - h * 1.2, 0.9); } } g.restore();
} });
// 끝내기: 김 나는 구운 감자가 하늘에서 우르르 쏟아진다. 땅에 닿으면 통 튀었다가 반으로 쩍 갈라지고, 김이 모락모락 오른다
kind('a2ss_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || !ssPotato(1)) return; var el = f * p.dur, S = b0.scr(V), i, n = V.lite ? 9 : p.big ? 26 : 20, out2 = 1 - u01((el - p.dur + 0.6) / 0.6), L = []; for (i = 0; i < n; i++) { var b = i * 2.4 + 0.5, r = 34 + 52 * Math.sqrt(hs(i, 2)); var ox = cos(b) * r, oy = 9 + sin(b) * r * 0.58; if ((p.Q || []).some(function (q) { return Math.abs(q[0] - ox) < 19 && q[1] - oy < 17 && oy - q[1] < 24; })) continue; L.push([x + ox, y + oy, i]); } L.sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.imageSmoothingEnabled = true; L.forEach(function (o) { var i = o[2], T = 0.05 + 1 * hs(i, 4), u = (el - T) / 0.42, z = (0.2 + 0.1 * hs(i, 5)) * (i % 6 ? 1 : 1.35), h, sq = 1, af = (el - T - 0.42); if (u <= 0) return; if (u < 1) h = (o[1] - S.top + 30) * (1 - u * u); else { h = 20 * max(0, sin(PI * u01(af / 0.34))); sq = af < 0.07 ? 0.72 : af > 0.34 && af < 0.42 ? 0.86 : 1; } g.globalAlpha = out2; G.shadow(g, o[0], o[1] + 5, 11 * (1 - min(0.7, h / 160)), 0.4); g.save(); g.translate(o[0], o[1] - h); g.rotate(u < 1 ? el * 7 + i : (hs(i, 6) - 0.5) * 0.7); g.scale(z / sq, z * sq); g.drawImage(ssPotato(af > 0.34 ? 1 : 0), -55, -45); g.restore(); if (u < 1) { g.globalAlpha = 0.5; bf(g, SS.gold, [[o[0], o[1] - h - 8], [o[0], o[1] - h - 46]], function (v) { return 4 * (1 - v); }); } else { if (af < 0.35) { G.ring(g, o[0], o[1] + 4, 4 + 22 * af / 0.35, SS.hot, 1 - af / 0.35, { w: 1.8, sq: 0.58 }); G.sparks(g, o[0], o[1], af / 0.35, i, SS.gold, { n: 4, r: 16, up: 0.9, len: 4 }); } if (af > 0.34 && !V.lite) for (var j = 0; j < 2; j++) { var q = ((af - 0.34) * 0.55 + j * 0.5 + hs(i, 8)) % 1, W2 = [], m; for (m = 0; m <= 6; m++) W2.push([o[0] + sin(q * 5 + m * 0.8 + i) * 3 * (m / 6 + 0.3) + (j - 0.5) * 7, o[1] - 7 - q * 26 - m * 2.6]); g.globalAlpha = out2 * 0.6 * sin(PI * q); bf(g, SS.steam, W2, function (v) { return 2 * sin(PI * v) + 0.2; }); } } }); g.restore(); g.globalAlpha = 1;
} });
two('sasha', function (id, big, B) { reg(id, big, { motion: big ? '솥을 내려놓고 나무 위에서 쏘기' : '감자 작은 쪽을 던지고 쏘기',
  cast: function(c){
    con(c);
    var e=B[B.length-1];
    c.dim(e + (big ? 1.3 : 0.15)).castPose(SS.hot).sfx('open'); K.G.buzz(c, 14);
    c.ssz=c.fx('ss_zone',{ x:c.cx,y:c.cy,s:c.s0,pot:big,go:B[0],fin:e,dur:e+2.6 });
    c.fx('sk2_say',{ x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:big?'솥은 안 줘!':'반쪽만이야!',s:c.s0,c:[SS.ink,SS.steam,SS.ink],dur:.8 });
    c.bait={ x:c.cx,y:c.cy,ax:c.ux,ay:c.uy,s:c.s0,pot:big,go:B[0],fin:e,dur:e+.8,owner:c.u };
    c.fx('ss_bait',c.bait);
  },
  cancel: function(c){ if(c.bait) c.bait.off=true; if(c.ssz) c.ssz.t=c.ssz.dur; if(c.ssb) c.ssb.t=c.ssb.dur; },
  beat: function(c,i,L){
    if(!c.bait || c.bait.off || c.u.dead) return;
    var Q=[];
    if(!i) { c.sfx(big?'guard':'step').shake(big?.18:.1).light(c.cx,c.cy,36,SS.gold,.5,.4).fx('ss_hit',{x:c.cx,y:c.cy,Q:Q,i:0,land:1,dur:.4}); K.G.buzz(c, big?40:20); }
    else {
      if(c.rain) c.rain.land=c.rain.t;
      c.sfx('arrow').boom('hit').shake(L ? .34:.18).stop(L ? .07:.02);
      c.hits(function(x,y){ Q.push([x,y]); bits(c,x,y,[SS.hot,SS.gold],c.lite?2:L?5:3); },6);
      c.fx('ss_hit',{x:c.cx,y:c.cy,Q:Q,i:i,last:L,s:c.s0,dur:L?.9:.34}); c.light(c.cx,c.cy,L?48:36,SS.gold,L?.7:.5,L?.5:.3); K.G.buzz(c, L?[80,40,150]:24);
      if(L) { c.fx('a2ss_field',{x:c.cx,y:c.cy,R:big?88:78,dur:4.6}); c.fx('a2ss_rain',{x:c.cx,y:c.cy,big:big,Q:marks(c).slice(0,10).map(function(q){ return [(q[0]-c.cx)*16,(q[1]-c.cy)*16]; }),dur:4}); [.45,.8,1.15].forEach(function(t){ c.at(t,function(){ c.sfx('hf_pop').shake(.08); K.G.buzz(c,16); }); }); c.flash(W,.06).wash(SS.gold,.08,.6); c.at(.2,function(){ c.shake(.14); }); c.at(.42,function(){ c.shake(.07); }); }
    }
    // 앞 박자에 시위를 당기고, 실제 타격이 오면 땅에 꽂는다.
    if(i===B.length-2) { c.ssb=c.fx('d2ss_bow',{ x:c.ux,y:c.uy,s:c.s0,go:B[i+1]-B[i]-.14,dur:B[i+1]-B[i]+.5 }); c.at(B[i+1]-B[i]-.14,function(){ if(c.bait&&!c.bait.off) c.sfx('arrow').shake(.1); }); }
    if(!L){
      var go=B[i+1]-B[i], fin=i===B.length-2, tail=fin ? .59:.27;
      c.rain=c.fx('ss_rain',{x:c.cx,y:c.cy,bait:c.bait,phase:.4+i*.8,first:!i,go:go,fin:fin,tail:tail,dur:go+tail+.1});
    }
  }
}); });

// ───────── 코난 ─────────
var CN = { ink: '#141c30', y: '#ffd850', lit: '#fff8d0', r: '#f04848', b: '#4078d0', dark: '#0c1020', g: '#d0d8e0' };
var CLUE = [[-34, -20], [34, -26], [2, 30]];
function clue(g, i) { if (i === 0) { sil(g, [['d', 0, 3, 4.4, 6.4], ['d', -1, -7, 3.4, 3], ['d', -5, -6, 1.3, 1.6], ['d', 3.4, -7, 1.3, 1.6]], CN.ink, null, 0); } else if (i === 1) { bf(g, CN.ink, [[-8, 6], [-3, -5], [3, 4], [8, -7]], 0.9); } else { pk(g, CN.ink, W, [[-7, -4], [6, -4], [4, 5], [-5, 5]], 1.5); g.strokeStyle = CN.ink; g.lineWidth = 1.6; ell(g, 7.4, 0, 3, 3); g.stroke(); bf(g, CN.ink, [[-2, -7], [0, -10], [-1, -13]], 0.6); } }
function cnBadge(g, i) { dk(g, CN.ink, '#e0a820', 0, 1.2, 14, 14, 2.4); disc(g, CN.y, 0, 0, 13.4); disc(g, CN.lit, 0, -0.6, 11); disc(g, '#ffffff', -3.4, -4.4, 5.4, 4); g.globalAlpha *= 0.999; clue(g, i); }
kind('cn_case', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 돋보기가 돌며 노란 동그라미에 단서를 하나씩 건진다. 셋이 이어지면 뒤가 어두워지고 손끝이 뻗는다
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 8), i, k = 0, X0 = q[0], Y0 = q[1] - 4, all = sg(el, p.ts[2] + 0.1, p.ts[2] + 0.35), sp = V.calmN ? 0 : el; p.ts.forEach(function (t) { if (el >= t) k++; }); if (all) { g.globalAlpha = 1; G.soft(g, X0, Y0, 92, CN.dark, a * all * 0.7, 0.8); G.soft(g, X0, Y0, 60, CN.dark, a * all * 0.6, 0.8); put(g, X0, Y0 + 13, p.s, 1, 0, function () { g.globalAlpha = a * all * 0.9; sil(g, [['p', [[-9, 0], [-9, -20], [-3, -26], [3, -26], [9, -20], [9, 0]]], ['d', 0, -31, 6, 6.4]], '#08080c', '#4c5470', 1.2); disc(g, W, 2, -32, 1.5); disc(g, W, 5, -32, 1.5); }); } if (all) { g.globalAlpha = 1; for (i = 0; i < 3; i++) G.beam(g, X0 + CLUE[i][0], Y0 + CLUE[i][1], X0 + CLUE[(i + 1) % 3][0], Y0 + CLUE[(i + 1) % 3][1], 0.8, p.big ? CN.r : CN.y, a * all * 0.8, G.t(V, time) + i); g.globalAlpha = a * all; bf(g, p.big ? CN.r : CN.y, [0, 1, 2, 0].map(function (j) { return [X0 + CLUE[j][0], Y0 + CLUE[j][1]]; }).reduce(function (P, q, j, L) { if (j) P.push([(L[j - 1][0] + q[0]) / 2, (L[j - 1][1] + q[1]) / 2]); P.push(q); return P; }, []), 1); } for (i = 0; i < 3; i++) { if (el < p.ts[i]) continue; var o = 1 + 0.8 * (1 - sg(el, p.ts[i], p.ts[i] + 0.16)), rr = sg(el, p.ts[i], p.ts[i] + 0.34); g.globalAlpha = 1; G.glow(g, X0 + CLUE[i][0], Y0 + CLUE[i][1], 27, CN.y, a * 0.55); G.ring(g, X0 + CLUE[i][0], Y0 + CLUE[i][1], 14 + 24 * out(rr), CN.y, a * (1 - rr), { w: 2.4, sq: 0 }); if (!V.lite) G.sparks(g, X0 + CLUE[i][0], Y0 + CLUE[i][1], rr, i + 2, CN.y, { n: 7, r: 30, up: 0.3, len: 5, w: 1.3 }); put(g, X0 + CLUE[i][0], Y0 + CLUE[i][1], o, o, 0, function () { g.globalAlpha = a; cnBadge(g, i); }); } if (k < 3 || !all) { var j = min(2, k), pr = j ? CLUE[j - 1] : [0, -40], v = X.ease(sg(el, j ? p.ts[j - 1] : 0, p.ts[j])), mx = X0 + pr[0] + (CLUE[j][0] - pr[0]) * v, my = Y0 + pr[1] + (CLUE[j][1] - pr[1]) * v; put(g, mx, my, 1, 1, sin(sp * 5) * 0.12, function () { g.globalAlpha = a * (1 - all) * 0.34; disc(g, '#c8f0ff', 0, 0, 17, 17); disc(g, '#ffffff', -4, -5, 9, 7); g.globalAlpha = a * (1 - all); bf(g, CN.ink, [[13, 13], [30, 30]], 4); bf(g, '#a06838', [[14, 14], [29, 29]], 2.6); bf(g, '#d49a60', [[13.4, 14.6], [28, 29.2]], 0.8); bf(g, '#d8b450', [[12.6, 12.6], [15.6, 15.6]], 3.2); g.strokeStyle = CN.ink; g.lineWidth = 5.8; ell(g, 0, 0, 18, 18); g.stroke(); g.strokeStyle = '#8c98a8'; g.lineWidth = 3.2; g.stroke(); g.strokeStyle = '#f0f4f8'; g.lineWidth = 1.2; ell(g, 0, 0, 18.6, 18.6); g.stroke(); g.strokeStyle = W; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 13, PI, PI * 1.4); g.stroke(); G.flare(g, -7, -8, 7, W, 0.8, 0.5); }); } g.globalAlpha = 1;
} });
kind('cn_point', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쭉 뻗는 손끝과 손목의 시계. 뚜껑이 열리고 가는 바늘이 핑
  var el = f * p.dur, u = X.ease(sg(f, 0, 0.3)), a = min(1, f * 9) * min(1, (1 - f) * 5), go = sg(el, p.go, p.go + 0.1), q = [p.x1 * 16 + 8, p.y1 * 16 + 2]; var lid = X.ease(sg(el, p.go - 0.32, p.go - 0.1)), kk = K.G ? K.G.back(u) : u; var wx0 = max(V.cam.x + 20, min(V.cam.x + V.W / (V.k || 2) - 20, x - cos(p.a) * 18)), wy0 = y + 12; if (K.G) K.G.glow(g, wx0, wy0, 28, CN.y, a * 0.45);      // 쓰는 이의 등 쪽 발치에, 화면 안으로
  put(g, wx0, wy0, kk * 1.1, kk * 1.1, 0, function () { g.globalAlpha = a;
    pk(g, CN.ink, '#3c2c20', [[-5, -19], [5, -19], [6, -9], [-6, -9]], 1.8); pk(g, CN.ink, '#3c2c20', [[-6, 9], [6, 9], [5, 19], [-5, 19]], 1.8); poly(g, '#6c5038', [[-4, -18], [-1, -18], [-1, -10], [-4.6, -10]]); poly(g, '#6c5038', [[-4.6, 10], [-1, 10], [-1, 18], [-4, 18]]);      // 가죽 줄
    dk(g, CN.ink, '#8c98a8', 0, 0, 12, 12, 2.2); disc(g, CN.g, -0.8, -0.8, 10.4); disc(g, '#f4f8fc', 0, 0, 8.6); disc(g, W, -1.6, -1.8, 5.4); pk(g, CN.ink, CN.g, [[11, -2.4], [15, -2.4], [15, 2.4], [11, 2.4]], 1.2);      // 은빛 몸과 흰 판, 용두
    [0, 1, 2, 3].forEach(function (k) { var b = k * PI / 2; bf(g, CN.ink, [[cos(b) * 6, sin(b) * 6], [cos(b) * 8, sin(b) * 8]], 0.6); }); bf(g, CN.ink, [[0, 0], [0, -5.6]], 0.7); bf(g, CN.r, [[0, 0], [4.4, 2]], 0.5); disc(g, CN.ink, 0, 0, 1.2);
    if (lid > 0) { g.save(); g.translate(0, -12); g.scale(1, lid); dk(g, CN.ink, '#c8f0ff', 0, -11, 10, 10, 1.8); disc(g, '#eefaff', -2, -13, 5, 5); bf(g, CN.r, [[-9, -11], [9, -11]], 0.5); bf(g, CN.r, [[0, -20], [0, -2]], 0.5); g.strokeStyle = CN.r; g.lineWidth = 1; ell(g, 0, -11, 4, 4); g.stroke(); g.restore(); } }); if (go && go < 1) { g.globalAlpha = 1; if (K.G) { K.G.streak(g, wx0 + (q[0] - wx0) * max(0, go - 0.5), wy0 - 22 + (q[1] - wy0 + 22) * max(0, go - 0.5), wx0 + (q[0] - wx0) * go, wy0 - 22 + (q[1] - wy0 + 22) * go, 1.8, CN.y, 1); K.G.flare(g, wx0 + (q[0] - wx0) * go, wy0 - 22 + (q[1] - wy0 + 22) * go, 9, W, 0.9, 0.3); } } if (el > p.go - 0.2 && el < p.go + 0.1 && K.G) K.G.flare(g, wx0, wy0 - 24, 12 * sin(PI * sg(el, p.go - 0.2, p.go + 0.1)), CN.lit, 0.9, 0.2); g.globalAlpha = 1;
} });
kind('cn_zzz', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바늘을 맞은 그림자가 스르르 앉는다. 머리 위로 도는 별과 퍼지는 고리
  var q = U.follow(V, p), a = 1 - sg(f, 0.7, 1), i, u = out(f * 2); if (K.G) { K.G.ring(g, q[0], q[1] - 4, 8 + u * 24, CN.y, a * (1 - f), { w: 2.6, sq: 0.8 }); K.G.glow(g, q[0], q[1] - 20, 16, CN.y, a * 0.5); } g.globalAlpha = a; bf(g, CN.ink, [[q[0] - 4, q[1] - 6], [q[0] - 15, q[1] - 12]], 1.4); bf(g, W, [[q[0] - 4, q[1] - 6], [q[0] - 14, q[1] - 11.6]], 0.7); for (i = 0; i < 4; i++) { var b = f * 7 + i * PI / 2; star4(g, CN.ink, q[0] + cos(b) * 13, q[1] - 20 + sin(b) * 4, 6); star4(g, i % 2 ? CN.lit : CN.y, q[0] + cos(b) * 13, q[1] - 20 + sin(b) * 4, 4.6); } g.globalAlpha = 1;
} });
kind('cn_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 걷어찬 깡통이 날아가며 커져 달만 한 공이 된다
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, k0 = p.go - 0.36, u = sg(el, k0, p.go), th = sg(el, p.go, p.dur), a = 1 - sg(th, 0.4, 1), X1 = x + p.s * 10, Y1 = y + 6, D = Math.hypot(q[0] - X1, q[1] - Y1) || 1, dx = (q[0] - X1) / D, dy = (q[1] - Y1) / D, d = D * u * u + th * 90, r = 5 + u * u * 25; if (el < k0) { var h = Math.abs(sin(el * 14)) * 6; put(g, X1, Y1 - h, 1, 1, el * 8, function () { g.globalAlpha = min(1, el * 8); pk(g, CN.ink, CN.r, [[-4, -6], [4, -6], [4, 6], [-4, 6]], 2); disc(g, CN.g, 0, -6, 4, 1.6); }); if (el > k0 - 0.2) { G.flare(g, x + p.s * 5, y + 7, 16 * sg(el, k0 - 0.2, k0), CN.y, 1, 0.4); G.ring(g, x + p.s * 5, y + 9, 4 + 18 * sg(el, k0 - 0.2, k0), CN.lit, 1 - sg(el, k0 - 0.2, k0), { w: 1.6 }); } g.globalAlpha = 1; return; } g.globalAlpha = 1; G.shadow(g, X1 + dx * d, Y1 + dy * d + 8, r * 0.9, 0.3 * a); G.streak(g, X1 + dx * (d - 96 * u), Y1 + dy * (d - 96 * u) - 6, X1 + dx * d, Y1 + dy * d - 6, r * 0.8, CN.y, a * 0.9); G.glow(g, X1 + dx * d, Y1 + dy * d - 6, r * 1.9, CN.lit, a * 0.6); if (!V.lite) G.lines(g, X1 + dx * d, Y1 + dy * d - 6, r * 1.1, r * 1.9, 9, 4, W, a * 0.7); g.globalAlpha = a * 0.7; bf(g, CN.y, [[X1 + dx * (d - 70 * u), Y1 + dy * (d - 70 * u) - 6], [X1 + dx * d, Y1 + dy * d - 6]], function (v) { return r * v; }); bf(g, W, [[X1 + dx * (d - 50 * u), Y1 + dy * (d - 50 * u) - 6], [X1 + dx * d, Y1 + dy * d - 6]], function (v) { return r * 0.6 * v; }); put(g, X1 + dx * d, Y1 + dy * d - 6, 1, 1, V.calmN ? 0.4 : el * 16, function () { g.globalAlpha = a; dk(g, CN.ink, W, 0, 0, r, r, 3); disc(g, '#c8d0e0', r * 0.16, r * 0.2, r * 0.8, r * 0.76); disc(g, W, -r * 0.1, -r * 0.12, r * 0.8, r * 0.78); g.fillStyle = CN.ink; for (var i = 0; i < 6; i++) { var b = i * PI * 2 / 5, c = i < 5 ? 0.76 : 0; g.beginPath(); for (var j = 0; j < 5; j++) { var e = b + j * PI * 2 / 5; g[j ? 'lineTo' : 'moveTo'](cos(b) * r * c + cos(e) * r * 0.25, sin(b) * r * c + sin(e) * r * 0.25); } g.closePath(); g.fill(); } }); g.globalAlpha = 1;
} });
// 단서를 건지는 순간: 노란 빛과 고리, 튀는 빛
kind('cn_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; G.hit(g, x + p.px, y - 4 + p.py, 17, f, CN.y, p.i + 1); } });
// 범인은 너: 화면 위에서 노란 조명이 깜빡 켜져 적 하나만 비춘다. 빛 속에 먼지가 떠다니고 천천히 꺼진다
kind('cn_spot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = U.follow(V, p), t = f * p.dur, on = t < 0.07 ? 1 : t < 0.12 ? 0.25 : t < 0.2 ? 1 : t < 0.25 ? 0.5 : 1, a = on * u01((p.dur - t) / 1.1), X0 = q[0], Y0 = q[1] + 6, top = V.cam.y + 58 / (V.k || 2), sx = X0 - p.s * 30, w = 36, i, A;
  if (t < 0.45) G.hit(g, X0, Y0 - 14, 26, t / 0.45, CN.y, 3);
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha;
  for (i = 0; i < 3; i++) { g.globalAlpha = A * a * [0.13, 0.16, 0.2][i] * (1 - 0.55 * u01((t - 0.3) / 0.3)); g.fillStyle = i === 2 ? W : CN.y; pts(g, [[sx - 5 + i * 1.5, top], [sx + 5 - i * 1.5, top], [X0 + w - i * 7, Y0], [X0 - w + i * 7, Y0]]); g.fill(); }
  g.restore(); G.glow(g, X0, Y0, 34, CN.y, a * 0.7 * (1 - 0.7 * u01((t - 0.3) / 0.3)), 0.42); G.ring(g, X0, Y0, 25, CN.lit, a * 0.8, { w: 1.6 }); G.glow(g, sx, top + 2, 12, CN.lit, a);
  if (!V.lite) G.embers(g, X0, Y0 - 4, 34, 60, G.t(V, time), 9, CN.lit, 7, a * 0.8);
  g.globalAlpha = 1;
} });
// 공이 꿰뚫는 순간: 큰 섬광과 두 겹 고리, 튀는 흙과 끊어지는 붉은 실
kind('cn_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var k = out(f), a = (1 - f) * (1 - f), i;
  G.hit(g, x, y - 6, 40, f, CN.y, 5); G.ring(g, x, y + 4, 16 + 84 * k, CN.y, a, { w: 6 * (1 - f) + 1 }); G.ring(g, x, y + 4, 10 + 56 * k, W, a * 0.8, { w: 2 });
  G.debris(g, x, y + 2, f, 7, '#8a6a48', { n: V.lite ? 5 : 9, r: 50, h: 30, s: 3.6 });
  for (i = 0; i < 3; i++) if (!V.lite) G.sparks(g, x + CLUE[i][0], y - 4 + CLUE[i][1], f, i + 20, CN.r, { n: 6, r: 22, up: 0.3, len: 6, w: 1.4 });
  g.globalAlpha = 1;
} });
// 여운 (바닥): 기본은 조명이 비추던 자리의 따뜻한 빛과 반짝임, 각성은 그을린 구덩이와 빛나는 금, 천천히 걷히는 흙먼지
kind('cn_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 8) * u01((p.dur - t) / 1.2), i, k;
  g.save(); g.globalAlpha *= a;
  if (p.big) { G.soft(g, x, y + 4, 70, '#20180c', 1, 0.6); G.soft(g, x, y + 4, 48, '#0c0a08', 1, 0.6); G.crack(g, x, y, 36, 5, 1, CN.y); if (!V.lite) G.embers(g, x, y + 6, 70, 34, G.t(V, time), 3, CN.y, 7, 0.9); }
  else { G.soft(g, x, y + 5, 44, '#181408', 0.6, 0.5); G.glow(g, x, y + 5, 36, CN.y, 0.5, 0.45); for (i = 0; i < (V.lite ? 3 : 6); i++) { k = sin(PI * ((t * 0.8 + hs(i, 5)) % 1)); g.globalAlpha = a * k; star4(g, i % 2 ? CN.lit : CN.y, x + (hs(i, 7) - 0.5) * 56, y + 5 + (hs(i, 9) - 0.5) * 26, 3.2 * k); } }
  g.restore(); g.globalAlpha = 1;
} });
// 숨은 자국: 불이 꺼진 듯 땅이 짙푸르게 가라앉고, 지워졌던 발자국이 하나씩 푸르게 빛나 범인의 발밑까지 이어진다
function cnSole(g, z) { g.beginPath(); g.moveTo(-1.6 * z, -1.5 * z); g.quadraticCurveTo(2 * z, -3 * z, 5.4 * z, -1.9 * z); g.quadraticCurveTo(7.4 * z, 0, 5.4 * z, 1.9 * z); g.quadraticCurveTo(2 * z, 2.6 * z, -1.6 * z, 1.3 * z); g.closePath(); g.fill(); g.beginPath(); g.ellipse(-4.8 * z, 0, 2 * z, 1.7 * z, 0, 0, PI * 2); g.fill(); }
kind('a2cn_trace', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.3) * (1 - u01((el - p.dur + 1.4) / 1.4)), t = G.t(V, time), i, j, hit = el - p.go, gl = '#38d8ff'; g.save(); g.globalAlpha = a * 0.72; var gr = g.createRadialGradient(x, y, 20, x, y, S.h * 0.55); gr.addColorStop(0, '#0c2050b0'); gr.addColorStop(0.5, '#081434e0'); gr.addColorStop(1, '#040a1cf4'); g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.restore();
  function walk(P, t0, step, al) { var L = [0], tot = 0, n, d, k, q, b; for (i = 1; i < P.length; i++) { tot += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(tot); } n = Math.floor(tot / 15); for (j = 0; j < n; j++) { d = (j + 0.5) * 15; for (k = 1; L[k] < d; k++); q = (d - L[k - 1]) / (L[k] - L[k - 1]); b = Math.atan2(P[k][1] - P[k - 1][1], P[k][0] - P[k - 1][0]); var px = P[k - 1][0] + (P[k][0] - P[k - 1][0]) * q, py = P[k - 1][1] + (P[k][1] - P[k - 1][1]) * q, e = u01((el - t0 - j * step) / 0.16), fr = 1 - u01((el - t0 - j * step) / 0.7), sd = j % 2 ? 1 : -1; if (e <= 0) continue;
      g.save(); g.globalAlpha = a * al; g.translate(px - sin(b) * sd * 6, py + cos(b) * sd * 4.4); G.glow(g, 0, 0, 10 + 12 * fr, '#1478d0', 0.3 + 0.7 * fr); g.scale(1, 0.72); g.rotate(b); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#58dcff'; cnSole(g, 1.15 * G.back(e)); if (fr > 0) { g.globalAlpha *= fr; g.fillStyle = '#ffffff'; cnSole(g, 1.1); } g.restore(); } }
  walk(p.P, 0.1, p.go / 34, 1); walk(p.P2, 0.3, p.go / 30, 0.75);
  g.save(); g.globalAlpha = a; for (i = 0; i < 7; i++) { var mx = x + (hs(i, 3) - 0.5) * 180, my = y + (hs(i, 5) - 0.5) * 120, mr = 5 + 9 * hs(i, 7), me = u01((el - 0.3 - i * 0.12) / 0.4); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * me * (0.35 + 0.15 * sin(t * 2 + i)); g.strokeStyle = gl; g.lineWidth = 0.9; for (j = 1; j <= 4; j++) { g.beginPath(); g.ellipse(mx, my, mr * j / 4, mr * j / 4 * 0.72, i, 0.4 + j, 5.2 + j); g.stroke(); } g.restore(); }      // 지문
  if (hit > 0) { var h = 1 - u01(hit / 1.4); G.glow(g, x, y + 4, 52, p.big ? CN.y : gl, 0.35 + 0.5 * h, 0.55); G.ring(g, x, y + 5, 30 * G.back(hit / 0.3), CN.y, 0.9, { w: 1.8, sq: 0.55 }); G.ring(g, x, y + 5, 38 * G.back(hit / 0.36), CN.y, 0.45, { w: 1, sq: 0.55 }); for (i = 0; i < 4; i++) { var b2 = i * PI / 2 + t * 0.3; G.streak(g, x + cos(b2) * 54, y + 5 + sin(b2) * 30, x + cos(b2) * 34, y + 5 + sin(b2) * 19, 2.2, CN.y, 0.9); } } g.restore();
} });
// 기본의 끝내기: 커다란 돋보기가 내려와 범인을 비춘다. 유리 안만 환하고, 금테를 따라 빛이 한 바퀴 돈다
kind('a2cn_lens', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = U.follow(V, p), el = f * p.dur, dn = G.back(el / 0.34), up = X.ease(sg(el, p.dur - 0.45, p.dur)), a = min(1, el * 9) * (1 - up), X0 = q[0], Y0 = q[1] - 6 - (1 - dn) * 120 - up * 40, R = 58 * (1.25 - 0.25 * dn), t = V.calmN ? 0 : el, gr, i; g.save(); g.globalAlpha = a;
  g.save(); g.translate(X0, Y0); g.scale(p.s, 1); g.rotate(0.78); g.lineCap = 'round'; gr = g.createLinearGradient(0, -8, 0, 8); gr.addColorStop(0, '#e0a868'); gr.addColorStop(0.4, '#a06030'); gr.addColorStop(1, '#4c2810'); [[R + 3, R + 16, 6, '#d8b450'], [R + 16, R + 92, 8.5, gr]].forEach(function (o) { g.fillStyle = CN.ink; g.beginPath(); g.rect(o[0] - 1.4, -o[2] - 1.6, o[1] - o[0] + 2.8, o[2] * 2 + 3.2); g.fill(); g.fillStyle = o[3]; g.fillRect(o[0], -o[2], o[1] - o[0], o[2] * 2); g.fillStyle = '#ffffff70'; g.fillRect(o[0] + 1, -o[2] * 0.66, o[1] - o[0] - 2, o[2] * 0.26); }); for (i = 0; i < 3; i++) { g.fillStyle = '#3c200c'; g.fillRect(R + 30 + i * 22, -8.5, 2, 17); g.fillStyle = '#e8b878'; g.fillRect(R + 32 + i * 22, -8.5, 0.9, 17); } g.restore();
  g.save(); g.beginPath(); g.arc(X0, Y0, R, 0, PI * 2); g.clip(); G.glow(g, X0, Y0, R * 1.9, '#ffe9a0', 0.24); g.globalCompositeOperation = 'lighter'; g.fillStyle = W; g.globalAlpha = a * 0.2; pts(g, [[X0 - R, Y0 - R * 0.1], [X0 - R * 0.1, Y0 - R], [X0 + R * 0.25, Y0 - R], [X0 - R, Y0 + R * 0.25]]); g.fill(); g.globalAlpha = a * 0.13; pts(g, [[X0 - R * 0.9, Y0 + R * 0.5], [X0 + R * 0.5, Y0 - R * 0.9], [X0 + R * 0.62, Y0 - R * 0.8], [X0 - R * 0.8, Y0 + R * 0.62]]); g.fill(); g.restore();
  gr = g.createLinearGradient(X0 - R, Y0 - R, X0 + R, Y0 + R); gr.addColorStop(0, '#fff4c0'); gr.addColorStop(0.3, '#e0b040'); gr.addColorStop(0.55, '#8c5c14'); gr.addColorStop(0.75, '#f0c858'); gr.addColorStop(1, '#6c440c'); [[9.4, CN.ink], [6.4, gr]].forEach(function (o) { g.lineWidth = o[0]; g.strokeStyle = o[1]; g.beginPath(); g.arc(X0, Y0, R + 2, 0, PI * 2); g.stroke(); }); g.lineWidth = 1.1; g.strokeStyle = '#fff8d8'; g.beginPath(); g.arc(X0, Y0, R + 3.6, PI * 0.95, PI * 1.7); g.stroke(); g.strokeStyle = CN.ink; g.lineWidth = 0.9; g.beginPath(); g.arc(X0, Y0, R - 1.6, 0, PI * 2); g.stroke();
  var b = t * 3.4 - 2.4; G.flare(g, X0 + cos(b) * (R + 2), Y0 + sin(b) * (R + 2), 17, CN.lit, 0.95, b); if (el < 0.5) G.ring(g, X0, Y0, R * (1 + el * 1.6), CN.y, 1 - el * 2, { w: 3, sq: 1 }); g.restore(); g.globalAlpha = 1;
} });
// 각성의 끝내기: 공이 꿰뚫고 지나간 하늘길. 노란 꼬리가 화면 끝까지 굵게 남고 별이 쏟아진다
kind('a2cn_comet', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - 0.35) / (p.dur - 0.35)), L = 230 * G.out(el / 0.16), i, t = V.calmN ? 0 : el, C = ['#ff9a2a', CN.y, '#fff8d0', '#ffffff'];
  U.frame(g, x, y - 8, p.a, function () { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { var w = (30 - i * 7.5) * (0.35 + 0.65 * a), gr = g.createLinearGradient(-60, 0, L, 0); gr.addColorStop(0, C[i] + '00'); gr.addColorStop(0.25, C[i]); gr.addColorStop(1, C[i]); g.globalAlpha = a * [0.28, 0.5, 0.75, 0.9][i]; g.fillStyle = gr; g.beginPath(); g.moveTo(-60, 0); g.quadraticCurveTo(L * 0.4, -w * 0.9, L, -w); g.lineTo(L, w); g.quadraticCurveTo(L * 0.4, w * 0.9, -60, 0); g.fill(); } g.restore(); });
  for (i = 0; i < (V.lite ? 8 : 22); i++) { var d = hs(i, 2) * 200 - 20, q = u01((t - d / 1400) / (1 + 0.8 * hs(i, 3))), e = (hs(i, 4) - 0.5) * 2; if (q <= 0 || q >= 1) continue; var px = x + cos(p.a) * d - sin(p.a) * e * (16 + 60 * out(q)), py = y - 8 + sin(p.a) * d + cos(p.a) * e * (16 + 60 * out(q)) + 50 * q * q, z = (4 + 5 * hs(i, 5)) * (1 - q * 0.5); g.globalAlpha = 1; G.glow(g, px, py, z * 2, CN.y, (1 - q) * 0.7); g.globalAlpha = 1 - q * q; star4(g, CN.ink, px, py, z + 1.3); star4(g, i % 3 ? CN.y : W, px, py, z); } g.globalAlpha = 1;
} });
// 끝내기: 단서들이 커다란 퍼즐 조각이 되어 사방에서 날아와 딱, 딱 맞물린다. 마지막 금빛 조각이 한가운데에 꽂히는 순간 온 판이 환하게 밝아진다
kind('a2cn_puzzle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var Z = 27, C = ['#3878d0', '#50a0e8', '#2c60b0', '#68b8f0'], N = [], end = 1.5, lit = u01((t - end) / 0.3); for (j = -2; j <= 2; j++) for (i = -3; i <= 3; i++) if (!(i === 0 && j === 0) && !(Math.abs(i) === 3 && Math.abs(j) === 2)) N.push([i, j]); N.sort(function (A, B) { return (A[0] * A[0] + A[1] * A[1] * 1.5) < (B[0] * B[0] + B[1] * B[1] * 1.5) ? 1 : -1; }); N.push([0, 0]); function tab(ax, ay, bx, by, s) { if (!s) { g.lineTo(bx, by); return; } var mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay, nx = dy * 0.24 * s, ny = -dx * 0.24 * s; g.lineTo(ax + dx * 0.38, ay + dy * 0.38); g.bezierCurveTo(ax + dx * 0.26 + nx * 1.1, ay + dy * 0.26 + ny * 1.1, bx - dx * 0.26 + nx * 1.1, by - dy * 0.26 + ny * 1.1, bx - dx * 0.38, by - dy * 0.38); g.lineTo(bx, by); } function sgn(a, b, k) { return ((a * 7 + b * 13 + k * 5) % 2 + 2) % 2 < 1 ? 1 : -1; } function piece(a, b) { var h = Z / 2; g.beginPath(); g.moveTo(-h, -h); tab(-h, -h, h, -h, b === -2 ? 0 : sgn(a, b, 0)); tab(h, -h, h, h, a === 3 ? 0 : sgn(a, b, 1)); tab(h, h, -h, h, b === 2 ? 0 : -sgn(a, b + 1, 0)); tab(-h, h, -h, -h, a === -3 ? 0 : -sgn(a - 1, b, 1)); g.closePath(); }
  g.save(); g.globalAlpha *= al; G.soft(g, x, y, 120, '#04081c', 0.7, 0.6); N.forEach(function (o, k) { var last = k === N.length - 1, T = last ? end - 0.26 : 0.04 + k * 0.038, u = u01((t - T) / (last ? 0.26 : 0.24)), e = G.out(u), b = hs(k, 3) * PI * 2, tx = x + o[0] * Z, ty = y + o[1] * Z * 0.64, px = tx + cos(b) * 120 * (1 - e), py = ty + sin(b) * 90 * (1 - e) - (last ? 150 * (1 - u * u) : 34 * sin(PI * u)), on = u >= 1 ? max(0, 1 - (t - T - 0.24) * 4) : 0, wv = Math.pow(max(0, sin(tm * 2 - (o[0] + o[1]) * 0.6)), 10) * lit; if (u <= 0) return; g.save(); g.translate(px, py); g.scale(1, 0.64 + 0.36 * (1 - e)); g.rotate((1 - e) * (4 * hs(k, 5) - 2)); g.save(); g.translate(0, 3); piece(o[0], o[1]); g.fillStyle = '#040816'; g.fill(); g.restore(); piece(o[0], o[1]); g.fillStyle = last ? '#ffd040' : C[(k * 3) % 4]; g.fill(); if (lit > 0 && !last) { g.globalAlpha = al * lit * 0.45; g.fillStyle = '#b8f0ff'; g.fill(); g.globalAlpha = al; } if (on + wv > 0.02) { g.globalAlpha = al * Math.min(1, on + wv * 0.7); g.fillStyle = '#ffffff'; g.fill(); g.globalAlpha = al; } g.lineWidth = 2.2; g.strokeStyle = last ? '#704808' : '#0c1c48'; g.stroke(); g.restore(); });
  if (lit > 0) { var q = t - end; G.glow(g, x, y, 112, '#70d0ff', 0.55 * lit, 0.62); G.glow(g, x, y, 34, '#ffe070', lit, 0.64); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 12; i++) { var a = i / 12 * PI * 2 + tm * 0.25; g.globalAlpha = al * 0.3 * lit; bf(g, '#ffe890', [[x + cos(a) * 14, y + sin(a) * 9], [x + cos(a) * 112, y + sin(a) * 70]], function (v) { return 1 + 6 * v; }); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; if (q < 0.7) { G.ring(g, x, y, 16 + 130 * G.out(q / 0.7), '#fff4c0', 1 - q / 0.7, { w: 5, sq: 0.62 }); G.flare(g, x, y, 70 * (1 - q / 0.7), '#ffffff', 1, 0.3); } for (i = 0; i < (V.lite ? 5 : 16); i++) { var q3 = (tm * 0.45 + hs(i, 3)) % 1; g.globalAlpha = al * sin(PI * q3); star4(g, i % 2 ? '#fff0a0' : '#c8f4ff', x + (hs(i, 5) - 0.5) * 180, y + 40 * (hs(i, 6) - 0.5) - 60 * q3, 4.4); } } g.restore(); g.globalAlpha = 1;
} });
two('gonan', function (id, big, B) { reg(id, big, { motion: big ? '단서를 이어 놓고 깡통 차기' : '돋보기로 단서 셋 찾고 가리키기',
  cast: function (c) { con(c); var q = marks(c)[0] || [c.cx, c.cy, null], T = B.slice(0, 3); c.dim(B[3] + (big ? 1.3 : 0.15), 0.8).castPose(CN.y).sfx('open'); K.G.buzz(c, 14); c.fx('sk2_say', { x: c.o[0], y: c.o[1], tid: c.u.id, lx: c.o[0], ly: c.o[1], T: big ? '찾았다!' : '단서다!', s: c.s0, dur: 0.7 }); var tx = q[0] * 16 + 8, ty = q[1] * 16 + 12, ox = c.o[0] * 16 + 8, oy = c.o[1] * 16 + 12, sd = c.s0; c.cnT = c.fx('a2cn_trace', { x: q[0], y: q[1], big: big, go: B[3], P: trail([[ox + sd * 10, oy], [(ox * 2 + tx) / 3, oy + 34], [(ox + tx * 2) / 3, ty - 30], [tx, ty]], 7), P2: trail([[tx + sd * 110, ty + 84], [tx + sd * 64, ty + 30], [tx + sd * 44, ty - 46], [tx, ty]], 7), dur: B[3] + (big ? 3.8 : 4) }); c.cnn = c.fx('cn_case', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, big: big, ts: T, dur: B[3] + 0.1 }); c.at(T[2] + 0.12, function () { if (c.cnCut) return; q = marks(c)[0] || q; c.sfx('ready'); if (big) c.fx('cn_ball', { x: c.o[0], y: c.o[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, go: B[3] - T[2] - 0.12, dur: B[3] - T[2] + 0.4 }); else c.fx('cn_point', { x: c.o[0], y: c.o[1], a: c.a0, x1: q[0], y1: q[1], go: B[3] - T[2] - 0.22, dur: 1 }); }); },
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null]; if (!L) { c.sfx('coinLand').shake(0.1).stop(0.02).fx('cn_pop', { x: q[0], y: q[1], px: CLUE[i][0], py: CLUE[i][1], i: i, dur: 0.4 }); K.G.buzz(c, 22); c.light(q[0] + CLUE[i][0] / 16, q[1] + CLUE[i][1] / 16, 22, CN.y, 0.5, 0.3); return; } if (big) c.fx('cn_boom', { x: q[0], y: q[1], dur: 0.7 }); else { c.fx('cn_spot', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, dur: 3.2 }); c.fx('a2cn_lens', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, dur: 2.9 }); } c.fx('cn_mark', { x: q[0], y: q[1], big: big, dur: big ? 2.6 : 2.4 }); if (big) c.fx('a2cn_comet', { x: q[0], y: q[1], a: c.a0, dur: 1.5 });
    c.boom(big ? 'boom' : 'pike_thrust').shake(big ? 0.45 : 0.3).stop(big ? 0.1 : 0.08).flash(W, big ? 0.1 : 0.08).wash(CN.y, 0.08, 0.6).light(q[0], q[1], 46, CN.y, 0.7, 0.5); K.G.buzz(c, [80, 40, 150]); if (big) c.at(0.4, function (c2) { if (c.cnCut) return; c2.sfx('swoosh'); c.cnZ = c2.fx('a2cn_puzzle', { B: 1.6, x: q[0], y: q[1], dur: 5 }); for (var z = 0; z < 8; z++) c2.at(b0.unw(0.26 + z * 0.14, 1.6), function (c3) { if (!c.cnCut) { c3.sfx('tap'); K.G.buzz(c3, 12); } }); c2.at(b0.unw(1.5, 1.6), function (c3) { c3.boom('holy').sfx('slam').shake(0.34).flash('#fff4c0', 0.06); K.G.buzz(c3, [70, 30, 90]); }); }); if (!big) c.fx('cn_zzz', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: 1.3 }); bits(c, q[0], q[1], [CN.y, CN.lit, CN.r], big ? 12 : 6); c.at(0.2, function () { c.shake(big ? 0.2 : 0.12); }); c.at(0.42, function () { c.shake(0.08); }); },
  cancel: function (c) { c.cnCut = true; if (c.cnZ) c.cnZ.dur = c.cnZ.t; if (c.cnT) c.cnT.t = c.cnT.dur; if (c.cnn) c.cnn.t = c.cnn.dur; } }); });

// ───────── 괴도 키드 (그림을 다시 다듬음 · 붓은 K.G): 흰 장갑이 카드를 부채처럼 펴고, 카드는 휘어 날아가 꽂힌다.
//   뒤집어 든 모자에서 빛이 솟고, 훔친 빛은 모자로 돌아오며 적의 손에는 장미가 남는다. 각성은 큰 달이 뜨고 비둘기 떼가 쏟아진다. 박자와 숫자는 그대로 ─────────
var KD = { ink: '#1c2444', w: '#ffffff', sh: '#c0cce8', r: '#f03858', b: '#3c64c0', y: '#ffe890', g: '#4c9c50', hat: '#f4f8ff' };
function kdCard(g, a, red, k) { g.globalAlpha = a; pk(g, KD.ink, W, [[-5 * k, -7 * k], [5 * k, -7 * k], [5 * k, 7 * k], [-5 * k, 7 * k]], 1.8); poly(g, KD.sh, [[1 * k, 5 * k], [5 * k, -1 * k], [5 * k, 7 * k]]); poly(g, red ? KD.r : KD.ink, [[0, -4.4 * k], [3 * k, 0], [0, 4.4 * k], [-3 * k, 0]]); }
kind('kd_glove', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하얀 장갑. 빈손, 뒤집으면 한 장, 다시 뒤집으면 부채만큼
  var G = K.G, el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 7), t = sg(el, 0, 0.38), fl = Math.abs(cos(t * PI * 2)) * 0.9 + 0.1, n = t < 0.25 ? 0 : t < 0.75 ? 1 : 7, i, k; if (!G) return;
  G.glow(g, x + p.s * 12, y - 34, 34, '#a8c0ff', a * 0.45);
  put(g, x + p.s * 12, y - 26, p.s * fl, 1, 0.1, function () { for (i = 0; i < n; i++) { g.save(); g.rotate((i - (n - 1) / 2) * 0.27 + 0.3); g.translate(0, -26.5); kdCard(g, a, !(i % 2), 1.35); g.restore(); } g.globalAlpha = a; pk(g, KD.ink, W, [[-8, 14], [-9, -2], [-13, -9], [-9, -12], [-4, -6], [-5, -19], [-1, -20], [1, -8], [3, -20], [7, -19], [6, -6], [10, -14], [13, -11], [9, 2], [8, 14]], 2.4); poly(g, KD.sh, [[3, 13], [8, 13], [8.6, 2], [5, 4]]); pk(g, KD.ink, KD.b, [[-8, 13], [8, 13], [9, 19], [-9, 19]], 1.8); bf(g, KD.sh, [[-3, 2], [4, 0]], 0.8); });
  if (t > 0.75) { k = sg(el, 0.29, 0.5); G.flare(g, x + p.s * 14, y - 58, 16 * sin(PI * k), W, 1 - k, 0.4); if (!V.lite) G.sparks(g, x + p.s * 12, y - 50, k, 4, KD.y, { n: 8, r: 34, up: 0.4, len: 4, w: 1.2 }); }
  g.globalAlpha = 1;
} });
// 카드 한 벌 (한 조각이 모두 그린다): 적마다 한 장씩 휘어 날아가 꽂히고, 꽂힌 자리에 작은 섬광이 튄다
kind('kd_cards', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, j, q, u = min(1, f / 0.42), a = 1 - sg(f, 0.74, 1), X1, Y1, bn, X0, Y0, u0, k = p.big ? 1.5 : 1; if (!G) return;
  for (j = 0; j < p.Q.length; j++) { q = mkAt(V, p.Q[j]); bn = ((p.im + j) % 2 ? 1 : -1) * (10 + j * 5);
    X1 = x + (q[0] - x) * u; Y1 = y - 20 + (q[1] - 14 - y + 20) * u + sin(PI * u) * bn; u0 = max(0, u - 0.3); X0 = x + (q[0] - x) * u0; Y0 = y - 20 + (q[1] - 14 - y + 20) * u0 + sin(PI * u0) * bn;
    if (u < 1) G.streak(g, X0, Y0, X1, Y1, 1.7 * k, (p.im + j) % 2 ? '#a8c0ff' : W, 0.8);
    else { G.hit(g, q[0], q[1] - 9, p.big ? 21 : 13, sg(f, 0.42, 1), (p.im + j) % 2 ? KD.b : KD.r, j + p.im); if (p.big) G.slash(g, q[0], q[1] - 9, j * 1.9, 18, sg(f, 0.42, 1), W, { arc: 2.5, w: 0.28, dir: j % 2 ? 1 : -1, stay: 0.5 }); }
    put(g, X1, Y1, 1, u < 1 ? Math.abs(cos(f * 30)) * 0.8 + 0.2 : 1, u < 1 ? f * 22 : 0.6 + bn * 0.02, function () { kdCard(g, a, !((p.im + j) % 2), k); });
  }
  g.globalAlpha = 1;
} });
function dove(g, t) { var w = sin(t) * 7; pk(g, KD.ink, W, [[-9, 1], [-3, -2], [5, -3], [10, 0], [4, 3], [-3, 3]], 1.6); pk(g, KD.ink, KD.sh, [[-3, -1], [-6, -7 - w], [0, -9 - w], [4, -1]], 1.4); poly(g, KD.y, [[9, -1], [13, 0], [9, 1]]); disc(g, KD.ink, 6.4, -1, 0.7); }
// 뒤집어 든 모자: 속에서 빛이 솟고 흰 망토 자락이 둘레를 휘감는다. 각성은 뒤에 큰 달이 뜨고 비둘기 떼가 모자에서 쏟아져 적을 스친다. 끝에 펑, 흰 연기
kind('kd_hat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), op = X.ease(sg(f, 0, 0.35)), i, t = V.calmN ? 0 : el, sm = sg(el, p.pf, p.pf + 0.5), hx = x + p.s * 12, hy = y - 34 + sin(t * 4), mo, am, k, q, u, X1, Y1, n;
  if (p.moon && p.oldMoon) { mo = G.back(sg(f, 0, 0.3)); am = min(1, f * 7) * u01((1 - f) / 0.4); k = 34 * mo; X1 = x + p.s * 4; Y1 = y - 50;
    G.glow(g, X1, Y1, k * 2.6, KD.y, am * 0.5); g.globalAlpha = am; disc(g, '#e8c860', X1, Y1, k); disc(g, KD.y, X1 - k * 0.07, Y1 - k * 0.07, k * 0.93); g.globalAlpha = am * 0.55; disc(g, '#fffbe0', X1 - k * 0.24, Y1 - k * 0.26, k * 0.6);
    g.globalAlpha = am * 0.5; [[-0.4, -0.3, 0.2], [0.42, 0.18, 0.26], [0.05, -0.62, 0.12], [-0.3, 0.5, 0.16]].forEach(function (c) { disc(g, '#d0a850', X1 + c[0] * k, Y1 + c[1] * k, c[2] * k); }); g.globalAlpha = 1; G.ring(g, X1, Y1, k * (1 + 0.5 * sg(f, 0, 0.3)), KD.y, am * (1 - sg(f, 0, 0.3)), { w: 2, sq: 0 }); }
  if (op < 1) for (i = 0; i < 2; i++) G.slash(g, x, y - 8, PI / 2 + i * PI, 27, sg(f, 0, 0.35), W, { arc: 3, w: 0.36, dir: p.s, sq: 0.55, stay: 0.4 });
  if (sm < 0.5) { k = 1 - sm * 2;
    G.pillar(g, hx, hy - 6, 9 + 3 * sin(t * 9), 46 * op, p.moon ? KD.y : '#a8c0ff', a * k * 0.8);
    put(g, hx, hy, p.s * 1.45, 1.45, 0.12, function () { g.globalAlpha = a * k; pk(g, KD.ink, KD.hat, [[-9, -4], [9, -4], [8, 14], [-8, 14]], 2.2); poly(g, KD.sh, [[3, -4], [9, -4], [8, 14], [4, 14]]); poly(g, KD.b, [[-8.6, 0], [8.6, 0], [8.4, 4], [-8.4, 4]]); poly(g, '#2c4890', [[3.6, 0], [8.6, 0], [8.4, 4], [3.8, 4]]); dk(g, KD.ink, KD.hat, 0, -4, 15, 4.4, 2); disc(g, KD.ink, 0, -4, 9, 2.6); disc(g, p.moon ? KD.y : '#a8c0ff', 0, -4, 6, 1.5); });
    G.glow(g, hx, hy - 8, 15, W, a * k * 0.8); if (!V.lite) G.embers(g, hx, hy - 6, 22, 44, G.t(V, time), 6, p.moon ? KD.y : W, 6, a * k); }
  if (p.moon && p.Q.length) { n = V.lite ? 4 : 7;      // 비둘기 떼
    for (i = 0; i < n; i++) { q = mkAt(V, p.Q[i % p.Q.length]); u = (el - p.go + 0.42 - i * 0.025) / 0.42; if (u <= 0 || u > 2.3) continue;
      k = u < 1 ? u * u * (3 - 2 * u) : 1; X1 = hx + (q[0] - hx) * k + (u > 1 ? (u - 1) * (40 + 30 * hs(i, 3)) * (i % 2 ? 1 : -1) : 0); Y1 = hy - 8 + (q[1] - 12 - hy + 8) * k - sin(PI * min(1, u)) * (16 + 14 * hs(i, 5)) - (u > 1 ? (u - 1) * (50 + 30 * hs(i, 7)) : 0);
      if (u < 1) G.streak(g, hx + (X1 - hx) * 0.6, hy - 8 + (Y1 - hy + 8) * 0.6, X1, Y1, 1.5, W, 0.6);
      g.globalAlpha = u > 1 ? u01((2.3 - u) / 0.7) : 1; put(g, X1, Y1, (q[0] < hx ? -1 : 1) * 1.3, 1.3, u > 1 ? -0.5 : 0, function () { dove(g, V.calmN ? 0.6 : el * 26 + i); }); g.globalAlpha = 1; } }
  if (!p.moon && el > p.go && el < p.go + 0.9) { u = (el - p.go) / 0.9; n = V.lite ? 7 : 13; for (i = 0; i < n; i++) { k = i / n * PI * 2 + 0.3; X1 = hx + cos(k) * (20 + 150 * out(u)) * (0.6 + 0.4 * hs(i, 3)); Y1 = hy - 8 + sin(k) * (14 + 110 * out(u)) * (0.6 + 0.4 * hs(i, 5)) + u * u * 20; put(g, X1, Y1, 1, Math.abs(cos(u * 14 + i)) * 0.8 + 0.2, u * 9 + i, function () { kdCard(g, 1 - u * u, i % 2, 1.2); }); } g.globalAlpha = 1; }      // 모자에서 카드가 화면 가득 뿜어져 나온다
  if (sm > 0 && sm < 1) { G.puff(g, x, y - 6, sm, 5, '#e8f0ff', 0.85, { n: 9, r: 26, s: 13, rise: 16 }); G.ring(g, x, y + 4, 10 + 40 * out(sm), W, (1 - sm) * 0.8, { w: 2 }); g.globalAlpha = 1 - sm; for (i = 0; i < 6; i++) star4(g, i % 2 ? KD.r : KD.y, x + (hs(i, 3) - 0.5) * 70 * (0.5 + sm), y - 14 + (hs(i, 5) - 0.5) * 50, 5 * (1 - sm)); }
  g.globalAlpha = 1;
} });
// 훔치기 (한 조각이 모두 그린다): 적마다 무기 대신 장미 한 송이가 쥐여지고, 훔친 빛은 꼬리를 끌며 모자로 날아간다
kind('kd_rose', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, o = G.back(sg(el, 0, 0.22)), a = u01((p.dur - el) / 0.7), u = X.ease(sg(el, 0.12, 0.62)), j, q, X1, Y1, X0, Y0, u0, hx = x + p.s * 12, hy = y - 42;
  for (j = 0; j < p.Q.length; j++) { q = mkAt(V, p.Q[j]);
    if (el < 0.4) G.hit(g, q[0], q[1] - 9, p.dove ? 22 : 18, el / 0.4, p.dove ? KD.y : W, j + 1);
    G.glow(g, q[0] + 8, q[1] - 14, 11, KD.r, a * 0.6);
    put(g, q[0] + 8, q[1] + 1, o, o, 0.25, function () { g.globalAlpha = a; bf(g, KD.ink, [[0, 5], [0, -10]], 1.5); bf(g, KD.g, [[0, 5], [0, -10]], 0.8); poly(g, KD.g, [[0, -2], [6, -5], [3, 0]]); dk(g, KD.ink, KD.r, 0, -13, 5.4, 5, 1.8); disc(g, '#b81c3c', 1.2, -11.8, 3.4, 3); disc(g, '#ff7890', -1.4, -14.4, 2.2, 1.8); g.strokeStyle = '#ffb0c0'; g.lineWidth = 1.1; g.beginPath(); g.arc(0, -13, 2.6, 0.4, 4.6); g.stroke(); });
    g.globalAlpha = 1;
    if (u > 0 && u < 1) { u0 = max(0, u - 0.22); X1 = q[0] + (hx - q[0]) * u; Y1 = q[1] - 6 + (hy - q[1] + 6) * u - sin(PI * u) * 26; X0 = q[0] + (hx - q[0]) * u0; Y0 = q[1] - 6 + (hy - q[1] + 6) * u0 - sin(PI * u0) * 26; G.streak(g, X0, Y0, X1, Y1, 2, KD.y, 0.9); G.orb(g, X1, Y1, 3.4, KD.y, 1); }
  }
  if (u >= 1 && el < 0.95) { G.flare(g, hx, hy, 20 * (1 - sg(el, 0.62, 0.95)), KD.y, 1 - sg(el, 0.62, 0.95), 0.3); G.ring(g, hx, hy, 6 + 24 * sg(el, 0.62, 0.95), KD.y, 1 - sg(el, 0.62, 0.95), { w: 1.6, sq: 0 }); }
  g.globalAlpha = 1;
} });
// 여운 (바닥): 무대 조명 같은 옅은 빛 아래 흩어진 카드가 누워 있다가 천천히 옅어진다. 각성은 흰 깃털이 내려앉는다
kind('kd_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), j, i, q, n = 0;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 4, 74, '#101838', 0.55, 0.6); G.glow(g, x, y + 4, 56, p.moon ? KD.y : '#a8c0ff', 0.32, 0.5);
  for (j = 0; j < p.Q.length; j++) for (i = 0; i < 2; i++, n++) { q = [p.Q[j][0] * 16 + 8 + (hs(n, 3) - 0.5) * 30, p.Q[j][1] * 16 + 12 + (hs(n, 5) - 0.5) * 12]; put(g, q[0], q[1], 1, 0.5, hs(n, 7) * 6, function () { kdCard(g, g.globalAlpha, n % 2, 1); }); }
  if (p.moon) G.drift(g, x, y + 10, 110, 80, 0.2 + t * 0.5, 4, [W, KD.sh, '#fffbe0'], V.lite ? 5 : 9, 1, { s: 3.4, fall: 0.8, sway: V.calmN ? 0 : 8 });
  g.restore(); g.globalAlpha = 1;
} });
kind('kd_gift', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var q = U.follow(V, p), u = X.ease(sg(f, 0, 0.5)), a = 1 - sg(f, 0.7, 1), i; if (K.G) { K.G.glow(g, q[0], q[1] - 5, 20 * u, KD.y, a * 0.6); K.G.ring(g, q[0], q[1] + 4, 6 + 16 * u, KD.y, a * (1 - u), { w: 1.6 }); } g.globalAlpha = a; for (i = 0; i < 5; i++) { var b = i * 1.257 + f * 4; star4(g, i % 2 ? KD.y : W, q[0] + cos(b) * (22 - 12 * u), q[1] - 30 * (1 - u) - 6 + sin(b) * 9, 4.4); } g.globalAlpha = 1; } });
// 카드 앞뒤와 비둘기를 한 번 구워 둔다
function kdSpr(k) { return b0.bake('kdSpr' + k, 52, 72, function (q) { q.lineJoin = 'round'; q.fillStyle = KD.ink; q.beginPath(); q.rect(3, 3, 46, 66); q.fill(); q.fillStyle = k ? '#2c4ca8' : '#fbfcff'; q.fillRect(5.5, 5.5, 41, 61); if (k === 1) { q.strokeStyle = '#8cb0ff'; q.lineWidth = 1.4; q.strokeRect(9, 9, 34, 54); for (var i = 0; i < 9; i++) { q.beginPath(); q.moveTo(9 + i * 4.25, 9); q.lineTo(43 - i * 4.25, 63); q.stroke(); } q.fillStyle = '#ffffff'; q.beginPath(); q.arc(26, 36, 6, 0, PI * 2); q.fill(); q.fillStyle = '#2c4ca8'; q.beginPath(); q.arc(26, 36, 3.4, 0, PI * 2); q.fill(); } else { q.fillStyle = '#d4dcf0'; q.fillRect(5.5, 58, 41, 8.5); q.fillStyle = KD.r; q.beginPath(); q.moveTo(26, 20); q.quadraticCurveTo(31, 30, 38, 36); q.quadraticCurveTo(31, 42, 26, 52); q.quadraticCurveTo(21, 42, 14, 36); q.quadraticCurveTo(21, 30, 26, 20); q.fill(); q.fillStyle = '#ff90a4'; q.beginPath(); q.moveTo(26, 25); q.lineTo(29, 32); q.lineTo(20, 36); q.fill(); q.fillStyle = KD.r; [[11, 12], [41, 60]].forEach(function (o) { q.beginPath(); q.moveTo(o[0], o[1] - 4.4); q.lineTo(o[0] + 3.2, o[1]); q.lineTo(o[0], o[1] + 4.4); q.lineTo(o[0] - 3.2, o[1]); q.fill(); }); } }); }
// 끝내기: 카드 회오리. 모자에서 터져 나온 카드 수십 장이 휘몰아치며 화면 위까지 올라갔다가, 팔랑팔랑 내려와 땅에 깔린다
kind('a2kd_storm', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), H = y - S.y + 10, n = V.lite ? 18 : 52, i, t = V.calmN ? el * 0.6 : el; g.save(); g.imageSmoothingEnabled = true;
  if (el < 0.9) { G.glow(g, x, y - H * 0.4, 60, '#a8c0ff', 0.5 * (1 - el / 0.9), H / 90); G.ring(g, x, y + 5, 12 + 170 * G.out(el / 0.9), '#c8d8ff', 1 - el / 0.9, { w: 3, sq: 0.6 }); }
  for (i = 0; i < n; i++) { var T = 0.5 * hs(i, 2), u = (t - T) / (1.1 + 0.2 * hs(i, 3)), d = (t - T - 1.15) / (1.1 + 0.7 * hs(i, 4)), b = i * 2.4 + (t - T) * 5.2, px, py, r, a = 1, sc = 0.2 + 0.07 * hs(i, 5), flip; if (u <= 0) continue;
    if (d <= 0) { u = u01(u); r = 12 + (30 + 52 * hs(i, 6)) * u; px = x + cos(b) * r; py = y - 6 - H * (0.35 + 0.65 * hs(i, 7)) * G.out(u) + sin(b) * r * 0.3; }
    else { d = u01(d); r = 42 + 52 * hs(i, 6); var b2 = i * 2.4 + 5.2 * 1.15 + d * 2.4 * (i % 2 ? 1 : -1), y0 = y - 6 - H * (0.35 + 0.65 * hs(i, 7)); px = x + cos(b2) * r * (1 + 0.3 * d) + sin(d * 11 + i) * 7 * (1 - d); py = y0 + (y + 8 + (hs(i, 8) - 0.5) * 84 - y0) * d; }
    a = 1 - u01((el - p.dur + 0.5) / 0.5); flip = d >= 1 ? 0.52 : cos(t * (7 + 5 * hs(i, 9)) + i); if (d <= 0 && i % 3 === 0 && !V.lite) G.streak(g, px + sin(b) * 20, py - cos(b) * 6, px, py, 2, '#a8c0ff', 0.5); g.save(); g.globalAlpha *= a; g.translate(px, py); g.rotate(d >= 1 ? i * 1.3 : i + t * 2); g.scale(sc * 1.25, sc * 1.25 * (Math.abs(flip) < 0.12 ? 0.12 : Math.abs(flip))); g.drawImage(kdSpr(flip < -0.3 ? 1 : 0), -26, -36); g.restore(); }
  g.restore();
} });
// 각성의 끝내기: 화면 위를 채우는 보름달과 흐르는 구름. 달 앞으로 비둘기 떼가 줄지어 날아가고, 달빛이 땅을 적신다
kind('a2kd_night', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; var S = b0.scr(V), el = f * p.dur, a = min(1, el / 0.3) * (1 - u01((el - p.dur + 1.3) / 1.3)), gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#0c1644f0'); gr.addColorStop(0.5, '#16245cb0'); gr.addColorStop(1, '#080e2cd0'); g.save(); g.globalAlpha = a * 0.85; g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.glow(g, x, y + 4, 105, '#ffe8a0', 0.6, 0.56); G.glow(g, x, y + 4, 60, '#fff8e0', 0.45, 0.5); G.ring(g, x, y + 5, 78, '#fff0c0', 0.4, { w: 1.4, sq: 0.56 }); g.restore(); } });
function kdMoon() { return b0.bake('kdMoon', 260, 260, function (q) { var gr = q.createRadialGradient(104, 98, 12, 130, 130, 124), i; gr.addColorStop(0, '#fffdf0'); gr.addColorStop(0.55, '#ffefb4'); gr.addColorStop(0.9, '#ecc874'); gr.addColorStop(1, '#c89c50'); q.fillStyle = gr; q.beginPath(); q.arc(130, 130, 122, 0, PI * 2); q.fill(); q.save(); q.clip(); for (i = 0; i < 20; i++) { var X = 130 + (hs(i, 3) - 0.5) * 220, Y = 130 + (hs(i, 5) - 0.5) * 220, r = 6 + 22 * Math.pow(hs(i, 7), 2); gr = q.createRadialGradient(X + r * 0.2, Y + r * 0.25, r * 0.2, X, Y, r); gr.addColorStop(0, '#e8cc88a0'); gr.addColorStop(0.8, '#c8a05c90'); gr.addColorStop(1, '#c8a05c00'); q.fillStyle = gr; q.fillRect(X - r, Y - r, r * 2, r * 2); q.strokeStyle = '#fffbe0a0'; q.lineWidth = 1.6; q.beginPath(); q.arc(X, Y, r * 0.86, 0.2, 1.9); q.stroke(); } for (i = 0; i < 6; i++) { var bx = 70 + 130 * hs(i, 11), by = 60 + 140 * hs(i, 12); gr = q.createRadialGradient(bx, by, 0, bx, by, 46); gr.addColorStop(0, '#b8945058'); gr.addColorStop(1, '#b8945000'); q.fillStyle = gr; q.fillRect(bx - 46, by - 46, 92, 92); } q.restore(); }); }
kind('a2kd_moon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = kdMoon(); if (!G || !im) return; var S = b0.scr(V), el = f * p.dur, a = min(1, el / 0.25) * (1 - u01((el - p.dur + 1) / 1)), R = min(52, S.w * 0.3), mx = S.x + S.w * 0.5 + p.s * 16, my = S.top + R * 0.9 + 46 * (1 - G.out(el / 0.7)), i, t = V.calmN ? 0 : el; g.save(); g.globalAlpha *= a; G.glow(g, mx, my, R * 3.4, '#ffdc80', 0.6); G.glow(g, mx, my, R * 1.7, '#fff4c8', 0.6); g.imageSmoothingEnabled = true; g.drawImage(im, mx - R * 1.066, my - R * 1.066, R * 2.13, R * 2.13);
  for (i = 0; i < 5; i++) { var cx2 = mx + (((hs(i, 3) + t * 0.05 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 - 0.5) * 190, cy2 = my + (i - 1.5) * R * 0.34; G.soft(g, cx2, cy2, 44, '#1c2c68', 0.75, 0.14); G.soft(g, cx2 - 6, cy2 - 2, 34, '#8ca0e0', 0.5, 0.08); }
  g.globalAlpha = a; for (i = 0; i < (V.lite ? 7 : 19); i++) { var q = ((t - p.go) * 0.34 + hs(i, 5) * 0.4) - 0.1, px = mx + p.s * (q - 0.42) * 260, py = my + (hs(i, 7) - 0.5) * R * 2.2 + 40 * (0.5 - q) * (i % 3 ? 1 : 0.4) + sin(t * 3 + i) * 3, z = 0.55 + 0.6 * hs(i, 9); if (t < p.go || q < 0 || q > 1.1) continue; put(g, px, py, p.s * z, z, -0.2, function () { g.globalAlpha = a; dove(g, V.calmN ? 0.6 : el * 24 + i * 2); }); } g.globalAlpha = a;
  for (i = 0; i < (V.lite ? 4 : 9); i++) { var tw = sin(PI * ((t * 0.7 + hs(i, 21)) % 1)); g.globalAlpha = a * tw; star4(g, W, S.x + S.w * hs(i, 22), S.top + 130 * hs(i, 23), 3.6 * tw); } g.restore(); g.globalAlpha = 1;
} });
function kdGem(k) { return b0.bake('kdGem' + k, 130, 150, function (q) {      // 비단 방석 위의 커다란 보석 (원점 65, 138). 세 가지 깎음
  var C = [['#0c3c90', '#3c90ff', '#a8dcff'], ['#8c0c30', '#ff4870', '#ffc0cc'], ['#0c6444', '#30d890', '#c0ffe0']][k]; q.translate(65, 138); q.lineJoin = 'round'; q.strokeStyle = '#180c28'; q.lineWidth = 5; q.fillStyle = '#5c2c90'; q.beginPath(); q.moveTo(-52, -20); q.quadraticCurveTo(0, -34, 52, -20); q.quadraticCurveTo(60, -2, 48, 2); q.quadraticCurveTo(0, 12, -48, 2); q.quadraticCurveTo(-60, -2, -52, -20); q.fill(); q.stroke(); q.fillStyle = '#9858d0'; q.beginPath(); q.ellipse(0, -18, 40, 7, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffd850'; [-52, 52].forEach(function (x) { q.beginPath(); q.arc(x, -2, 6, 0, PI * 2); q.fill(); q.lineWidth = 3; q.stroke(); }); q.lineWidth = 5; function F(P, c) { q.beginPath(); P.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.fillStyle = c; q.fill(); } var W1 = k === 1 ? 32 : 42, T = k === 2 ? -124 : -112; F([[-W1 - 3, -82], [-W1 * 0.6, T - 4], [W1 * 0.6, T - 4], [W1 + 3, -82], [0, -14]], '#180c28'); F([[-W1, -82], [-W1 * 0.55, T], [W1 * 0.55, T], [W1, -82]], C[2]); F([[-W1, -82], [-W1 * 0.55, T], [-W1 * 0.3, -82]], C[1]); F([[W1, -82], [W1 * 0.55, T], [W1 * 0.3, -82]], C[0]); F([[-W1, -82], [-W1 * 0.3, -82], [0, -18]], C[1]); F([[-W1 * 0.3, -82], [W1 * 0.3, -82], [0, -18]], C[2]); F([[W1 * 0.3, -82], [W1, -82], [0, -18]], C[0]); F([[-W1 * 0.3, -82], [0, -82], [0, -18]], '#ffffff90'); F([[-W1 * 0.45, T + 4], [-W1 * 0.05, T + 4], [-W1 * 0.2, -87], [-W1 * 0.5, -87]], '#ffffffc0'); }); }
// 끝내기: 짠! 연기가 펑펑 터진 자리마다 비단 방석에 놓인 커다란 보석이 나타난다. 각성은 보석들이 둥실 떠올라 달빛을 꺾고, 빛줄기가 보석에서 보석으로 이어진다
kind('a2kd_gems', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var C = ['#68b0ff', '#ff6890', '#58f0b0'], n = V.lite ? 6 : 10, lift = p.big ? G.io((t - 0.7) / 0.5) : 0, I = b0.ring(x, y, n, 84, 51, 0.3), N = I.slice().sort(function (A, B) { return A[2] - B[2]; }); G.soft(g, x, y, 118, '#100c30', 0.5, 0.6); function gy(o) { return o[1] - lift * (17 + 4 * sin(tm * 2 + o[2])); } if (lift > 0) { var S = b0.scr(V); for (i = 0; i < n; i++) { var A = N[i], B = N[(i + 3) % n], u = u01((t - 1 - i * 0.04) / 0.25); if (!u) continue; g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * 0.45 * u; bf(g, C[i % 3], [[A[0], gy(A) - 24], [A[0] + (B[0] - A[0]) * u, gy(A) - 24 + (gy(B) - gy(A)) * u]], 3.4); g.globalAlpha = al * 0.9 * u; bf(g, C[i % 3], [[A[0], gy(A) - 24], [A[0] + (B[0] - A[0]) * u, gy(A) - 24 + (gy(B) - gy(A)) * u]], 1.5); g.globalCompositeOperation = 'source-over'; } g.globalAlpha = al; }
  I.forEach(function (o) { var k = o[2], T = k * 0.055, u = G.back((t - T - 0.08) / 0.26), z = (o[1] < y ? 0.34 : 0.28), e = t - T, yy = gy(o), fl = Math.pow(max(0, sin(tm * 2.4 - k * 0.9)), 14); if (e < 0) return; if (u > 0) { G.shadow(g, o[0], o[1] + 2, 17, 0.45); G.glow(g, o[0], yy - 24, 34, C[k % 3], 0.55 + 0.4 * lift); b0.stamp(g, kdGem(k % 3), o[0], yy + 2, 65, 138, 0.05 * sin(tm * 2 + k) * lift, z * (2 - min(1.1, u)), z * u); if (fl > 0.05) { G.flare(g, o[0] - 5, yy - 30, 34 * fl, '#ffffff', fl, 0.3); } } if (e < 0.6) { for (j = 0; j < 5; j++) G.puff(g, o[0] + (j - 2) * 6, o[1] - 8, e / 0.6, j + k, '#fff4ff', 1 - e / 0.6, { n: 3, r: 15, s: 7, rise: 9 }); star4(g, '#ffe870', o[0], o[1] - 22, 16 * (1 - e / 0.6)); } }); for (i = 0; i < (V.lite ? 6 : 20); i++) { var q = (tm * 0.4 + hs(i, 3)) % 1; g.globalAlpha = al * sin(PI * q); star4(g, C[i % 3], x + (hs(i, 5) - 0.5) * 190, y + 34 - 110 * q, 4); } g.restore();
} });
two('kaitokid', function (id, big, B) { var Z = B[B.length - 1], NC = big ? 4 : 3; reg(id, big, { motion: big ? '달빛 무대에서 비둘기 날리기' : '빈손을 뒤집어 카드 뿌리기',
  cast: function (c) {
    con(c); var o = c.o, ht = big ? B[3] + 0.16 : B[2] + 0.08;
    c.dim(Z + (big ? 1.3 : 0.15), big ? 1 : 0.8).castPose(W).sfx('swoosh'); K.G.buzz(c, 14);
    c.kd = [c.fx('kd_glove', { x: o[0], y: o[1], s: c.s0, dur: B[NC - 1] + 0.16 })];
    c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: big ? '달이 떴군.' : '자, 보시라!', s: c.s0, c: [KD.ink, W, KD.ink], dur: 0.7 });
    B.slice(0, big ? 4 : 4).forEach(function (t, i) { c.at(t - 0.21, function () { if (c.kdCut) return; var Q = marks(c).slice(0, 4); c.sfx('arrow'); if (Q.length) c.kd.push(c.fx('kd_cards', { x: o[0], y: o[1], Q: Q, im: i, big: !big && i === 3, dur: 0.5 })); }); });
    c.at(ht, function () { if (c.kdCut) return; c.sfx('open'); if (big) { c.kd.push(c.fx('a2kd_night', { x: c.cx, y: c.cy, dur: Z - ht + 4.2 })); c.kd.push(c.fx('a2kd_moon', { x: c.cx, y: c.cy, s: c.s0, go: Z - ht, dur: Z - ht + 4 })); } c.kd.push(c.fx('kd_hat', { x: o[0], y: o[1], s: c.s0, moon: big, Q: marks(c).slice(0, 4), go: Z - ht, pf: Z - ht + (big ? 0.5 : 0.75), dur: Z - ht + (big ? 1.1 : 1.3) })); });
  },
  beat: function (c, i, L) {
    var Q = marks(c).slice(0, 4), M = mid(Q, c);
    if (!L) { c.sfx('pike_thrust').shake(0.1).stop(0.02); K.G.buzz(c, 22); c.hits(function (x, y) { bits(c, x, y, [W, KD.r], 2); }, 4); return; }
    c.at(0.38, function (c2) { if (c.kdCut) return; c2.sfx('blink').sfx('emberPop'); (c.kd = c.kd || []).push(c2.fx('a2kd_gems', { x: M[0], y: M[1], big: big, dur: 4.4 })); K.G.buzz(c2, [12, 30, 12, 30, 12, 30, 12]); if (big) c2.at(0.75, function (c3) { if (!c.kdCut) { c3.sfx('holy').shake(0.14); K.G.buzz(c3, 50); } }); }); if (!big) c.fx('a2kd_storm', { x: M[0], y: M[1], dur: 2.2 }); c.fx('kd_floor', { x: M[0], y: M[1], Q: Q, moon: big, dur: 4.4 }); if (Q.length) c.fx('kd_rose', { x: c.o[0], y: c.o[1], s: c.s0, Q: Q, dove: big, dur: 2.2 });
    c.boom('open').sfx('pike_thrust').shake(big ? 0.34 : 0.28).stop(big ? 0.08 : 0.06).flash(W, 0.12).wash(big ? KD.y : '#a8c0ff', 0.08, 0.6).light(M[0], M[1], 46, big ? KD.y : W, 0.7, 0.5); K.G.buzz(c, [80, 40, 150]);
    c.hits(function (x, y) { bits(c, x, y, [W, KD.r, KD.y], c.lite ? 3 : 6); }, 4);
    c.at(0.2, function () { c.shake(0.13); }); c.at(0.42, function () { c.shake(0.06); });
    c.at(big ? 0.5 : 0.75, function () { c.sfx('blink'); });
  },
  cancel: function (c) { c.kdCut = true; (c.kd || []).forEach(function (p) { if (p) p.t = p.dur; }); } }); });

// ───────── 아카이 ─────────
var AK = { ink: '#0c101c', gun: '#2c3444', gl: '#5c6880', r: '#ff3838', win: '#ffd878', br: '#8c6038', w: '#e8f0ff' };
kind('ak_scope', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘레가 어두워지고 멀리 불 켜진 창 하나. 붉은 점이 심장 소리에 맞춰 가라앉는다. 맞고 한참 뒤 불이 꺼진다
  var q = U.follow(V, p), el = f * p.dur, a = min(1, f * 6) * min(1, (1 - f) * 5), X0 = q[0], Y0 = q[1] - 6, j = 0, b2 = V.calmN ? 0 : el, lit = el < p.off, i; g.save(); g.beginPath(); g.rect(X0 - 260, Y0 - 220, 520, 440); g.ellipse(X0, Y0, 34, 34, 0, 0, PI * 2, true); g.globalAlpha = a * 0.5 * (1 - 0.5 * sg(el, p.ts[p.ts.length - 1], p.ts[p.ts.length - 1] + 0.3)); g.fillStyle = AK.ink; g.fill('evenodd'); g.restore(); if (K.G) { K.G.ring(g, X0, Y0, 36, AK.gl, a * 0.5, { w: 2.4, sq: 0, core: false }); K.G.flare(g, X0 - 22, Y0 - 24, 9, AK.w, a * 0.7, 0.6); } g.globalAlpha = a; g.strokeStyle = AK.ink; g.lineWidth = 6; ell(g, X0, Y0, 35, 35); g.stroke(); g.strokeStyle = AK.gl; g.lineWidth = 1.6; ell(g, X0, Y0, 33, 33); g.stroke(); [[-34, 0, -13, 0], [13, 0, 34, 0], [0, 13, 0, 34], [0, -34, 0, -13]].forEach(function (l) { bf(g, AK.ink, [[X0 + l[0], Y0 + l[1]], [X0 + l[2], Y0 + l[3]]], 0.8); }); for (i = 1; i < 4; i++) bf(g, AK.ink, [[X0 - 4, Y0 + 13 + i * 5], [X0 + 4, Y0 + 13 + i * 5]], 0.5); var wx = X0 + p.s * 64, wy = Y0 - 34; pk(g, AK.ink, lit ? AK.win : '#1c2438', [[wx - 9, wy - 11], [wx + 9, wy - 11], [wx + 9, wy + 11], [wx - 9, wy + 11]], 2.6); bf(g, AK.ink, [[wx, wy - 11], [wx, wy + 11]], 0.8); bf(g, AK.ink, [[wx - 9, wy], [wx + 9, wy]], 0.8); if (lit && K.G) { K.G.glow(g, wx, wy, 34, AK.win, a * 0.6); poly(g, '#fff4c8', [[wx - 8, wy - 10], [wx - 1, wy - 10], [wx - 1, wy - 1], [wx - 8, wy - 1]]); } var nx = p.ts[0]; for (i = 0; i < p.ts.length; i++) if (el < p.ts[i]) { nx = p.ts[i]; break; } if (el < p.ts[p.ts.length - 1]) { var k = max(0, nx - el), be = Math.pow(max(0, sin(el * 9.4)), 6); g.globalAlpha = a; var dx = sin(b2 * 2.6) * 12 * min(1, k * 1.4), dy = (cos(b2 * 1.9) * 9 - 14 * min(1, k)) * min(1, k * 1.6); if (K.G) K.G.orb(g, X0 + dx, Y0 + dy, 3 + be * 1.6, AK.r, a); g.globalAlpha = a; disc(g, AK.r, X0 + dx, Y0 + dy, 2.7 + be); disc(g, W, X0 + dx, Y0 + dy, 1); } g.globalAlpha = 1;
} });
kind('ak_rifle', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 받친 긴 총. 하얀 입김이 나오다 멎는다. 노리쇠를 당기면 탄피가 톡
  var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), rc = 0, i, bolt = 0; p.ts.forEach(function (t, j) { rc = max(rc, el >= t ? 1 - sg(el, t, t + 0.26) : 0); if (j < p.ts.length - 1) bolt = max(bolt, sin(PI * sg(el, t + 0.3, t + 0.6))); }); U.frame(g, x, y - 8, p.a, function () { if (cos(p.a) < 0) g.scale(1, -1); g.translate(-rc * 8, 0); g.globalAlpha = a; pk(g, AK.ink, '#ff9838', [[-28, -2], [-8, -4], [-4, 3], [-12, 5], [-28, 9]], 2.4); pk(g, AK.ink, '#38a0f0', [[-10, -5], [20, -4], [20, 1], [-6, 4]], 2.4); poly(g, '#ffd078', [[-27, -1], [-9, -3], [-9, -1], [-27, 2]]); poly(g, '#a8e0ff', [[-9, -4], [19, -3.4], [19, -2], [-8, -2.4]]); bf(g, AK.ink, [[18, -1.6], [58, -1.6]], 2.4); bf(g, '#ffe050', [[18, -1.8], [57, -1.8]], 1.7); pk(g, AK.ink, '#ff5c70', [[53, -6.4], [60, -6.4], [66, -8.4], [66, 5], [60, 3], [53, 3]], 1.7); pk(g, AK.ink, '#38a0f0', [[-6, -14], [16, -14], [18, -8], [-7, -8]], 2.2); disc(g, AK.r, 17, -11, 2); dk(g, AK.ink, AK.gl, -8 - bolt * 9, -3, 2.6, 2.6, 1.6); bf(g, AK.ink, [[34, 0], [28, 13]], 1.4); bf(g, AK.ink, [[34, 0], [42, 13]], 1.4); if (rc > 0.5 && K.G) { g.globalAlpha = 1; K.G.flare(g, 66, -1.6, 30 * (rc - 0.5) * 2, AK.win, (rc - 0.5) * 2, 0); K.G.streak(g, 60, -1.6, 100, -1.6, 5, AK.win, (rc - 0.5) * 2); } });
  var lt = p.ts[p.ts.length - 1]; if (el > lt && K.G) { g.globalAlpha = 1; K.G.puff(g, x + cos(p.a) * 58, y - 12 + sin(p.a) * 58, u01((el - lt) / (p.dur - lt)), 4, '#d8dce8', 0.55, { n: 5, r: 12, s: 6, rise: 18 }); } var br = el < p.ts[0] * 0.55; for (i = 0; i < 3; i++) { var u = (el * 1.7 + i / 3) % 1; if (!br && el > p.ts[0] * 0.55 + 0.3) break; g.globalAlpha = a * (1 - u) * 0.55 * (br ? 1 : 0.4); disc(g, AK.w, x + p.s * (12 + u * 20), y - 20 - u * 9, 3 + u * 6, 2 + u * 4); } if (bolt) { var z = 1 - bolt; put(g, x - p.s * 12, y - 16 - bolt * 20, 1, 1, el * 14, function () { g.globalAlpha = a; pk(g, AK.ink, AK.win, [[-4, -1.6], [4, -1.6], [4, 1.6], [-4, 1.6]], 1.4); }); } g.globalAlpha = 1;
} });
kind('ak_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var q = [p.x1 * 16 + 8, p.y1 * 16 + 2], a = 1 - f, i, D = Math.atan2(q[1] - y + 10, q[0] - x), G = K.G, R = p.big ? 34 : 22; if (G) { G.beam(g, x + cos(D) * 56, y - 10 + sin(D) * 56, q[0], q[1], (p.big ? 3 : 2) * a, AK.r, a * a, 0); if (p.big) G.streak(g, q[0], q[1], q[0] + cos(D) * 80 * out(f * 2), q[1] + sin(D) * 80 * out(f * 2), 4 * a, AK.win, a); G.hit(g, q[0], q[1] - 4, R, f, p.big ? AK.win : AK.r, 3); G.ring(g, q[0], q[1] + 6, 8 + R * 2.2 * out(f), p.big ? AK.win : AK.w, a * a, { w: 3 * a + 0.6 }); if (p.big) { G.ring(g, q[0], q[1] + 6, 6 + R * 1.3 * out(f), W, a * a * 0.8, { w: 1.6 }); G.debris(g, q[0], q[1], f, 3, '#9aa4b8', { n: V.lite ? 4 : 8, r: 40, h: 26, s: 2.8 }); } if (!V.lite) G.sparks(g, q[0], q[1] - 4, f, 5, AK.win, { n: p.big ? 14 : 8, r: p.big ? 44 : 28, up: 0.4, len: 7, w: 1.4 }); } g.globalAlpha = a; bf(g, AK.r, [[x, y - 10], [q[0], q[1]]], 2.6 * a); bf(g, W, [[x, y - 10], [q[0], q[1]]], 1.3 * a); for (i = 0; i < 3; i++) { var v = 0.3 + i * 0.25, X1 = x + (q[0] - x) * v, Y1 = y - 10 + (q[1] - y + 10) * v; put(g, X1, Y1, 1, 1, D, function () { g.globalAlpha = a * 0.8; g.strokeStyle = W; g.lineWidth = 1.6; ell(g, 0, 0, 2 + f * 4, 5 + f * 13); g.stroke(); }); } g.globalAlpha = 1; } });
kind('ak_hole', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var q = U.follow(V, p), a = 1 - sg(f, 0.8, 1), i, r = p.big ? 19 : 12; if (K.G) K.G.glow(g, q[0], q[1] - 6, r * 1.1, AK.r, a * 0.55); g.globalAlpha = a; for (i = 0; i < 9; i++) { var b = i * 0.7 + 0.2; bf(g, AK.ink, [[q[0] + cos(b) * 3, q[1] - 6 + sin(b) * 3], [q[0] + cos(b + 0.14) * r * 0.6, q[1] - 6 + sin(b + 0.14) * r * 0.6], [q[0] + cos(b) * r, q[1] - 6 + sin(b) * r]], function (v) { return 1.6 * (1 - v); }); bf(g, W, [[q[0] + cos(b) * 3, q[1] - 6 + sin(b) * 3], [q[0] + cos(b) * r * 0.8, q[1] - 6 + sin(b) * r * 0.8]], function (v) { return 0.7 * (1 - v); }); } disc(g, AK.ink, q[0], q[1] - 6, 3.4); disc(g, AK.r, q[0], q[1] - 6, 1.7); g.globalAlpha = 1; } });
// 여운 (바닥): 맞은 자리에 그을린 땅과 붉게 빛나는 금이 남고, 불티가 떠오르다 천천히 옅어진다
kind('ak_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 8) * u01((p.dur - t) / 1.2), k = u01(t / 2.2);
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 5, 58, '#1a1216', 0.75, 0.6); G.soft(g, x, y + 5, 38, '#08060a', 0.8, 0.6); G.crack(g, x, y, 30, 7, 1, AK.r);
  if (!V.lite) G.embers(g, x, y + 6, 56, 30, G.t(V, time), 4, AK.win, 6, 0.9); 
  g.restore(); g.globalAlpha = 1;
} });
// 조준경이 깨진다: 맞은 자리에서 흰 금이 화면 끝까지 뻗어 나가 유리처럼 갈라졌다가, 조각 빛을 남기고 천천히 사라진다
kind('ak_crack', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, grow = out(t / 0.16), a = u01((p.dur - t) / 0.9), n = V.lite ? 6 : 10, i, b, L, k;
  for (i = 0; i < n; i++) { b = (i + hs(i, 3) * 0.7) / n * PI * 2; L = (110 + 90 * hs(i, 5)) * grow; G.bolt(g, x + cos(b) * 5, y - 6 + sin(b) * 5, x + cos(b) * L, y - 6 + sin(b) * L * 0.8, i % 3 ? AK.w : AK.r, a * (i % 3 ? 0.9 : 0.7), i * 7 + 2, { jit: 6, segs: 8, w: 0.85, fork: 2 }); }
  for (i = 0; i < 2; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a * 0.55; g.strokeStyle = AK.w; g.lineWidth = 0.9; g.beginPath(); for (k = 0; k <= n; k++) { b = (k % n + hs(k % n, 3) * 0.7) / n * PI * 2; L = (34 + i * 38) * (0.8 + 0.4 * hs(k % n, 9 + i)) * grow; g[k ? 'lineTo' : 'moveTo'](x + cos(b) * L, y - 6 + sin(b) * L * 0.8); } g.stroke(); g.restore(); }
  if (!V.lite) for (i = 0; i < 8; i++) { k = sin(PI * ((t * 1.1 + hs(i, 5)) % 1)); g.globalAlpha = a * k; star4(g, W, x + (hs(i, 7) - 0.5) * 170, y - 6 + (hs(i, 11) - 0.5) * 130, 3.4 * k); }
  g.globalAlpha = 1;
} });
// 남는 자리: 유리 바닥의 밤 도시. 뒤로 불 켜진 빌딩이 늘어서고, 탄환 자국에서 유리 금이 사방으로 뻗어 달빛에 번쩍인다
function akTown() { return b0.bake('akTown', 420, 200, function (q) { var i, j, r; [[0, '#1c2448', 22, 50, 130], [1, '#0c1028', 17, 20, 105]].forEach(function (m) { var x = -10; for (i = 0; i < m[2] && x < 430; i++) { var w = 22 + 20 * hs(i, 3 + m[0]), h = m[3] + m[4] * Math.pow(hs(i, 7 + m[0]), 1.4), y = 200 - h; q.fillStyle = m[1]; q.fillRect(x, y, w, h); q.fillStyle = m[0] ? '#3c4c80' : '#38487c'; q.fillRect(x, y, w, 2); if (i % 4 === 1) { q.fillStyle = m[1]; q.fillRect(x + w / 2 - 1, y - 20, 3, 22); q.fillStyle = '#ff5c50'; q.fillRect(x + w / 2 - 1, y - 22, 3, 4); } for (j = 0; j < h / 9; j++) for (r = 0; r < w / 7 - 1; r++) if (hs(i * 31 + j, r + 5 + m[0]) > 0.56) { q.fillStyle = hs(i + j, r) > 0.35 ? (m[0] ? '#ffd880' : '#b0a070') : '#90d0ff'; q.fillRect(x + 4 + r * 7, y + 7 + j * 9, 3.6, 4.6); } x += w + 1; } }); }); }
kind('a2ak_glass', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = akTown(); if (!G || !im) return; var el = f * p.dur, S = b0.scr(V), a = u01(el / 0.3) * (1 - u01((el - p.dur + 1.5) / 1.5)), i, j, t = V.calmN ? 0 : G.t(V, time), by = y - 32, gr = g.createLinearGradient(0, S.y, 0, by); g.save(); g.globalAlpha = a; if (p.lo) G.soft(g, x, y + 7, 150, '#0c1230', 1, 0.6); else { gr.addColorStop(0, '#060818'); gr.addColorStop(1, '#4c2850'); g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, by - S.y + 6); gr = g.createLinearGradient(0, by, 0, S.y + S.h); gr.addColorStop(0, '#2c3468'); gr.addColorStop(0.35, '#1c2248'); gr.addColorStop(1, '#080a1c'); g.fillStyle = gr; g.fillRect(S.x - 4, by, S.w + 8, S.y + S.h - by + 4); G.glow(g, x, by - 20, 120, '#c85878', 0.45); g.imageSmoothingEnabled = true; var W2 = S.w + 14, H2 = min(by - S.top + 6, 104); g.drawImage(im, S.x - 7, by - H2, W2, H2); g.save(); g.globalAlpha = a * 0.28; g.translate(0, by * 2); g.scale(1, -1); g.drawImage(im, S.x - 7, by - H2 * 0.7, W2, H2 * 0.7); g.restore(); b0.seam(g, S, by, '#4c4478', a, t); } g.globalAlpha = a; y += 7; var N = 15, R = [0, 15, 34, 60, 96, 150], pt = function (i, r) { var b = ((i + N) % N) / N * PI * 2 + (hs((i + N) % N, r + 2) - 0.5) * 0.24, d = R[r] * (0.86 + 0.28 * hs((i + N) % N, r + 9)); return [x + cos(b) * d, p.lo ? y + sin(b) * d * 0.58 : max(by + 2, y + sin(b) * d * 0.58)]; }, k = el / 0.05;
  for (j = 0; j < (p.lo ? 3 : 5); j++) { if (k < j) break; for (i = 0; i < N; i++) { var A = pt(i, j), B = pt(i, j + 1), C = pt(i + 1, j + 1), D = pt(i + 1, j), sh = hs(i * 7 + j, 11), gl = Math.pow(max(0, sin(t * 1.6 + i * 0.9 + j * 1.7)), 10); g.globalAlpha = a * (0.12 + 0.2 * sh + 0.5 * gl); poly(g, sh > 0.6 ? '#b0c8ff' : sh > 0.3 ? '#5c70b8' : '#0c1230', [A, B, C, D]); g.globalAlpha = a; bf(g, '#04061a', [A, B], 1.3); bf(g, '#d8e8ff', [[A[0] + 0.7, A[1]], [B[0] + 0.7, B[1]]], 0.5); if (hs(i, j + 20) > 0.25) { bf(g, '#04061a', [B, C], 1); bf(g, '#a0b8f0', [[B[0], B[1] + 0.8], [C[0], C[1] + 0.8]], 0.4); } } } disc(g, '#04040c', x, y, 9, 5.4); G.ring(g, x, y, 11, AK.r, 0.9 * (1 - u01(el / 2.6)), { w: 2, sq: 0.58 }); if (!p.lo) b0.edge(g, S, a); g.restore();
} });
kind('a2ak_shard', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 깨진 유리창이 하늘에서 반짝이며 쏟아져 땅에 부딪혀 부서진다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), n = V.lite ? 12 : p.big ? 52 : 40, i, j; g.save(); for (i = 0; i < n; i++) { var T = 1.5 * hs(i, 2), b = i * 2.4, r = 36 + 58 * Math.sqrt(hs(i, 3)), ex = x + cos(b) * r, ey = y + 9 + sin(b) * r * 0.57, u = (el - T) / (0.55 + 0.25 * hs(i, 4)), z = 5 + 9 * hs(i, 5), sp = V.calmN ? 0.7 : cos(el * 7 + i * 2); if (u <= 0) continue; if (u < 1) { var py = ey - (ey - S.top + 20) * (1 - u * u); g.save(); g.translate(ex + sin(u * 5 + i) * 5, py); g.rotate(i + el * 2.2); g.scale(0.3 + 0.7 * Math.abs(sp), 1); g.globalAlpha = 0.9; pk(g, '#1c2448', Math.abs(sp) > 0.8 ? '#ffffff' : '#90b0e8', [[-z * 0.5, -z], [z * 0.6, -z * 0.5], [z * 0.35, z * 0.9], [-z * 0.3, z * 0.5]], 1.5); poly(g, '#e8f4ff', [[-z * 0.4, -z * 0.8], [z * 0.3, -z * 0.5], [-z * 0.15, z * 0.3]]); g.restore(); if (Math.abs(sp) > 0.94) G.flare(g, ex, py, 15, W, 1, 0); } else { var q = (u - 1) / 0.7; if (q >= 1) continue; G.ring(g, ex, ey, 3 + 13 * q, '#b0d0ff', 1 - q, { w: 1.4, sq: 0.58 }); for (j = 0; j < 5; j++) { var c = j * 1.257 + i, d = 17 * G.out(q); g.globalAlpha = 1 - q; poly(g, j % 2 ? '#ffffff' : '#90b8ff', [[ex + cos(c) * d - 1.5, ey + sin(c) * d * 0.5 - 15 * q * (1 - q) * 3], [ex + cos(c) * d + 2, ey + sin(c) * d * 0.5 - 15 * q * (1 - q) * 3 - 1], [ex + cos(c) * d, ey + sin(c) * d * 0.5 - 15 * q * (1 - q) * 3 + 3]]); } } } g.restore(); g.globalAlpha = 1;
} });
function akMirror() { return b0.bake('akMirror', 80, 130, function (q) {      // 은테를 두른 선 거울 (원점 40, 122)
  q.translate(40, 122); q.lineJoin = 'round'; q.fillStyle = '#10141c'; q.beginPath(); q.moveTo(-26, 4); q.lineTo(-13, -14); q.lineTo(13, -14); q.lineTo(26, 4); q.closePath(); q.fill(); q.beginPath(); q.ellipse(0, -66, 33, 53, 0, 0, PI * 2); q.fill(); q.fillStyle = '#a8b4c4'; q.beginPath(); q.ellipse(0, -66, 29, 49, 0, 0, PI * 2); q.fill(); q.fillStyle = '#10141c'; q.beginPath(); q.ellipse(0, -66, 24, 44, 0, 0, PI * 2); q.fill(); var gr = q.createLinearGradient(-20, -106, 20, -26); gr.addColorStop(0, '#e8f8ff'); gr.addColorStop(0.45, '#88b8d8'); gr.addColorStop(0.55, '#d0ecff'); gr.addColorStop(1, '#385878'); q.fillStyle = gr; q.beginPath(); q.ellipse(0, -66, 22, 42, 0, 0, PI * 2); q.fill(); q.save(); q.clip(); q.fillStyle = '#ffffff90'; q.beginPath(); q.moveTo(-24, -58); q.lineTo(4, -112); q.lineTo(14, -112); q.lineTo(-24, -38); q.fill(); q.restore(); }); }
// 끝내기: 둘레에 거울들이 서고, 은빛 한 줄이 거울에서 거울로 튕기며 커다란 별을 그린다. 각성은 거울이 늘고 붉은 줄이 하나 더 엇갈려, 마지막에 두 빛이 한가운데에서 만난다
kind('a2ak_mirror', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - G.io((t - p.dur + 1.2) / 1.2)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; var n = p.big ? 11 : 7, sk = p.big ? 4 : 3, I = b0.ring(x, y, n, 84, 51, -PI / 2), N = I.slice().sort(function (A, B) { return A[2] - B[2]; }), T0 = 0.6, dt = p.big ? 0.095 : 0.15, seg = (t - T0) / dt, L2 = p.big ? [[sk, '#c8e4ff', 0], [5, '#ff5068', 0.5]] : [[sk, '#c8e4ff', 0]], hit = [], e = t - T0 - n * dt - (p.big ? 0.5 * dt * n : 0); g.save(); g.globalAlpha *= al; G.soft(g, x, y, 116, '#080c18', 0.7, 0.6); function my(o) { return o[1] - (o[1] < y ? 25 : 20); } L2.forEach(function (l, m) { var sg2 = seg - l[2] * n; for (i = 0; i < n; i++) { var k = u01(sg2 - i), thin = i % 2 ? 1 - u01((t - (p.big ? 2.2 : 2)) / 0.5) : 1; if (k <= 0) break; if (!thin) continue; var A = N[(i * l[0]) % n], B = N[((i + 1) * l[0]) % n], ex = A[0] + (B[0] - A[0]) * k, ey = my(A) + (my(B) - my(A)) * k, pu = 0.8 + 0.2 * sin(tm * 9 + i); g.globalCompositeOperation = 'lighter'; var cl = 1 - 0.5 * u01((t - T0 - n * dt * 1.5 - 0.5) / 0.6); cl *= thin; g.globalAlpha = al * 0.22 * cl; bf(g, m ? '#ff2848' : '#3878e0', [[A[0], my(A)], [ex, ey]], 2.8 * pu); g.globalAlpha = al * 0.7 * cl; bf(g, l[1], [[A[0], my(A)], [ex, ey]], 0.8); bf(g, '#ffffff', [[A[0], my(A)], [ex, ey]], 0.3); g.globalCompositeOperation = 'source-over'; if (k < 1) { G.glow(g, ex, ey, 22, l[1], 1); G.flare(g, ex, ey, 27, '#ffffff', 1, t * 9); } hit[A[2]] = max(hit[A[2]] || 0, 1 - u01((sg2 - i) * dt / 0.4)); } });
  I.forEach(function (o) { var T = 0.04 + o[2] * 0.045, u = G.back((t - T) / 0.3), z = o[1] < y ? 0.4 : 0.31, h = hit[o[2]] || 0, sw = (o[0] - x) / 84; if (t < T) return; G.shadow(g, o[0], o[1] + 1, 13, 0.5); b0.stamp(g, akMirror(), o[0], o[1] + 2, 40, 122, 0.04 * h * sin(t * 50), z * (1 - 0.34 * Math.abs(sw)), z * u); var ru = (tm * 0.7 + o[2] * 0.13) % 1.6; if (ru < 1) { g.save(); g.beginPath(); g.ellipse(o[0], o[1] + 2 - 66 * z, 21 * z * (1 - 0.34 * Math.abs(sw)), 41 * z, 0, 0, PI * 2); g.clip(); g.globalAlpha = al * 0.6; bf(g, '#ffffff', [[o[0] - 16 + 32 * ru, o[1] - 50], [o[0] - 24 + 32 * ru, o[1]]], 2.4); g.restore(); } if (h > 0) { G.glow(g, o[0], my(o), 34, '#d8f0ff', h); G.flare(g, o[0], my(o), 42 * h, '#ffffff', h, o[2]); G.sparks(g, o[0], my(o), 1 - h, o[2], '#e8f8ff', { n: 6, r: 24, up: 0.5, len: 6 }); } });
  if (e > 0) { var q = u01(e / 0.7); G.glow(g, x, y - 20, 24 + 34 * (1 - q), '#80b0ff', 0.25 + 0.6 * (1 - q)); G.flare(g, x, y - 20, 14 + 54 * (1 - q), '#ffffff', 0.5 + 0.5 * (1 - q), tm * 0.4); if (q < 1) G.ring(g, x, y, 14 + 100 * G.out(q), p.big ? '#ffb0bc' : '#d8f0ff', 1 - q, { w: 4.6, sq: 0.6 }); } for (i = 0; i < (V.lite ? 6 : 20); i++) { var q2 = (tm * 0.32 + hs(i, 3)) % 1; g.globalAlpha = al * sin(PI * q2); star4(g, '#ffffff', x + (hs(i, 5) - 0.5) * 180, y + 32 - 92 * q2, 3.2); } g.restore(); g.globalAlpha = 1;
} });
two('akai', function (id, big, B) { reg(id, big, { motion: big ? '같은 구멍에 두 번째 탄환 넣기' : '숨을 멈추고 한 발 쏘기',
  cast: function (c) { con(c); var q = marks(c)[0] || [c.cx, c.cy, null], e = B[B.length - 1]; c.dim(e + (big ? 1.4 : 0.15), 1).castPose(AK.r).sfx('open'); K.G.buzz(c, 14); c.fx('sk2_say', { x: c.o[0], y: c.o[1], tid: c.u.id, lx: c.o[0], ly: c.o[1], T: big ? '같은 자리.' : '숨을 멈추고.', s: c.s0, c: [AK.ink, AK.w, AK.ink], dur: 0.8 }); c.fx('ak_scope', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], s: c.s0, ts: B, off: e + 0.42, dur: e + 0.95 }); c.fx('ak_rifle', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, ts: B, dur: e + 1.5 }); for (var t = 0.17; t < e - 0.15; t += 0.67) c.at(t, function () { c.sfx('tellTick'); }); if (big) c.at(B[0] + 0.4, function () { c.sfx('guard'); }); },
  cancel: function (c) { c.akCut = true; (c.akG || []).forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) { var q = marks(c)[0] || [c.cx, c.cy, null]; if (L) c.at(0.35, function (c2) { if (!c.akG || c.akCut) return; c2.sfx('cle_bell'); c.akG.push(c2.fx('a2ak_mirror', { B: (big ? 1.9 : 1.6), x: q[0], y: q[1], big: big, dur: big ? 5 : 4.4 })); K.G.buzz(c2, [10, 30, 10, 30, 10]); for (var z = 0; z < 7; z++) c2.at(b0.unw(0.6 + z * (big ? 0.22 : 0.15), (big ? 1.9 : 1.6)), function (c3) { if (!c.akCut) { c3.sfx('guard').shake(0.06); K.G.buzz(c3, 12); } }); c2.at(b0.unw(big ? 2.17 : 1.65, (big ? 1.9 : 1.6)), function (c3) { if (!c.akCut) { c3.boom('holy').shake(0.3); K.G.buzz(c3, 70); } }); }); if (L) { c.akG = [c.fx('a2ak_glass', { lo: !big,  x: q[0], y: q[1], dur: 3.6 }), c.fx('a2ak_shard', { x: q[0], y: q[1], big: big, dur: 1.5 })]; c.fx('ak_mark', { x: q[0], y: q[1], s: c.s0, dur: 2.6 }); c.fx('ak_crack', { x: q[0], y: q[1], dur: big ? 1.9 : 1.6 }); c.sfx('iceBreak'); } c.boom('thunderBig').shake(L ? 0.42 : 0.22).stop(L ? 0.1 : 0.05).fx('ak_shot', { x: c.o[0], y: c.o[1], x1: q[0], y1: q[1], big: L, dur: L ? 0.55 : 0.4 }); K.G.buzz(c, L ? [80, 40, 150] : 30); c.fx('ak_hole', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], big: L, dur: L ? 1.1 : B[1] - B[0] }); if (L) { c.flash(W, 0.13).wash(AK.r, 0.08, 0.6).light(q[0], q[1], 46, AK.r, 0.7, 0.5); c.at(0.2, function () { c.shake(0.16); }); c.at(0.42, function () { c.shake(0.08); }); bits(c, q[0], q[1], [W, AK.r, AK.win], 9); if (big) pals(c, 5).forEach(function (r) { c.burst(r[0], r[1], [AK.w, AK.win], 3, { spd: 20, up: 50, grav: -20, life: 0.6, size: 2 }); }); } } }); });

// ───────── 란 (그림을 다시 다듬음 · 붓은 K.G, 주먹은 구워 둔 그림판 fx-palmwind): 띠를 조이면 발밑에 푸른 원이 서고, 지르기와 돌려차기가 박자마다 다른 쪽으로 나간다.
//   각성은 송판 열 장이 겹겹이 서고 한 주먹에 모두 뚫린다. 푸른 금과 나뭇조각, 흙먼지가 천천히 걷힌다. 박자와 숫자는 그대로 ─────────
var RN = { ink: '#1c2440', w: '#ffffff', sh: '#c8d4e8', b: '#48a8ff', lit: '#d8f0ff', wood: '#d8a868', woodD: '#9c6c3c', tile: '#58687c', skin: '#f8d0b0', belt: '#1c1c28' };
kind('rn_guard', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤의 한 사람과 이어진 푸른 띠. 대신 맞을 때마다 팔등에 불꽃
  var G = K.G, q = U.follow(V, p), B = st(V, p, 'rn_guard'), a = min(1, p.t * 4, max(0, (p.dur - p.t) * 3)), id, w, t = V.calmN ? 0 : p.t; if (!G) return; if (B && p.vv !== B.v) { if (p.vv != null) p.fT = p.t; p.vv = B.v; }
  for (id in V.vu) { w = V.vu[id]; if (!w.u || w.u.dead || w.gone || !w.u._wCv || String(w.u._wCv.by) !== String(p.tid)) continue; var X1 = w.x * 16 + 8, Y1 = w.y * 16 + 14, n = 14, P = []; for (var i = 0; i <= n; i++) P.push([q[0] + (X1 - q[0]) * i / n, q[1] + 6 + (Y1 - q[1] - 6) * i / n + sin(i * 0.9 - t * 7) * 2]);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.3; bf(g, RN.b, P, 3.4); g.globalAlpha = a * 0.8; bf(g, RN.b, P, 1.3); g.globalAlpha = a; bf(g, W, P, 0.45); g.restore(); G.ring(g, X1, Y1, 12, RN.b, a * 0.8, { w: 1.5 }); G.pool(g, X1, Y1 - 4, 14, RN.b, a * 0.4); }
  var z = p.fT != null ? 1 - (p.t - p.fT) / 0.32 : 0; if (z > 0) { G.flare(g, q[0] + 7, q[1] - 10, 17 * z, W, z, 0.4); G.ring(g, q[0], q[1] - 6, 14 + (1 - z) * 14, RN.b, z, { w: 3 * z + 0.5, sq: 0.9 }); }
  g.globalAlpha = 1;
} });
// 주먹: 구워 둔 금빛 주먹에 흰 소매. ang 쪽으로 d 만큼 나가 있다
function rnFist(g, x, y, ang, d, sz, a) {
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null, fl = cos(ang) < 0 ? -1 : 1, iw = sz * 2.1, ih = iw * 117 / 157;
  put(g, x, y, 1, fl, ang, function () { g.globalAlpha = a; pk(g, RN.ink, RN.w, [[d - sz * 2.2, -sz * 0.5], [d - sz * 0.5, -sz * 0.42], [d - sz * 0.5, sz * 0.42], [d - sz * 2.2, sz * 0.56]], 2.2); poly(g, RN.sh, [[d - sz * 2.1, sz * 0.2], [d - sz * 0.6, sz * 0.14], [d - sz * 0.6, sz * 0.38], [d - sz * 2.1, sz * 0.5]]);
    if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, d - iw * 0.56, -ih / 2, iw, ih); } else dk(g, RN.ink, RN.skin, d, 0, sz * 0.7, sz * 0.6, 2.2); });
  g.globalAlpha = 1;
}
// 자세 (바닥): 띠를 조이는 순간 발밑에 푸른 원이 서고 끝날 때까지 남는다. 끝내기 뒤에는 푸른 금과 흙먼지, 각성은 흩어진 나뭇조각이 천천히 옅어진다
kind('rn_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), k = G.back(u01(t / 0.3)), z = u01((t - p.go) / 0.25), i, b, q, e;
  g.save(); g.globalAlpha *= a;
  G.pool(g, x, y, 34 * k, RN.b, 0.45); G.ring(g, x, y + 4, 27 * k, RN.b, 0.9 * (1 - z * 0.5), { w: 2 }); G.ring(g, x, y + 4, 20 * k, RN.lit, 0.5 * (1 - z), { w: 1, core: false });
  e = u01(t / 0.45); if (e < 1) G.ring(g, x, y + 4, 10 + 60 * out(e), W, (1 - e) * 0.8, { w: 1.6 });
  if (z > 0) { q = u01((t - p.go) / 2.2); G.soft(g, x + p.dx, y + 5 + p.dy, 54, '#141c2c', 0.7 * z, 0.6); G.soft(g, x + p.dx, y + 5 + p.dy, 34, '#080c14', 0.75 * z, 0.6); G.crack(g, x + p.dx, y + p.dy, p.big ? 34 : 24, 4, z, RN.b);
     if (!V.lite) G.embers(g, x + p.dx, y + 8 + p.dy, 60, 30, G.t(V, time), 3, RN.lit, 6, z);
    if (p.big) for (i = 0; i < (V.lite ? 4 : 8); i++) { b = p.a + (hs(i, 3) - 0.5) * 1.6; e = 36 + 50 * hs(i, 5); g.globalAlpha = a * z; put(g, x + cos(b) * e, y + 6 + sin(b) * e * 0.6, 1, 0.55, hs(i, 7) * 6, function () { pk(g, RN.ink, i % 3 ? RN.wood : RN.tile, [[-5, -2], [4, -2.6], [5.4, 1.6], [-4, 2.4]], 1.2); poly(g, i % 3 ? '#f0cc98' : '#8898ac', [[-4, -1.4], [3, -2], [2, -0.4], [-4, 0]]); }); } }
  g.restore(); g.globalAlpha = 1;
} });
// 한 수 (한 조각): m 0 지르기 (주먹이 뻗고 바람 결이 뒤따른다) · 1 돌려차기 (굵은 푸른 호가 반 바퀴) · 2 힘을 실은 지르기 (큰 주먹과 고리). 맞은 적마다 섬광
kind('rn_move', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var ca = cos(p.a), sa = sin(p.a), u = out(f * 3.2), a = 1 - u01((f - 0.5) * 2), j, q, sz = p.m === 2 ? (p.big ? 17 : 20) : p.big ? 9.5 : 12.5, d, bx = x, by = y - 10;
  for (j = 0; j < p.Q.length; j++) { q = [p.Q[j][0] * 16 + 8, p.Q[j][1] * 16]; G.hit(g, q[0], q[1], p.m === 2 ? 20 : 13, f, j % 2 ? RN.lit : RN.b, j + p.i); if (!V.lite) G.sparks(g, q[0], q[1], f, j + p.i * 3, RN.lit, { n: p.m === 2 ? 8 : 4, r: p.m === 2 ? 30 : 16, up: 0.4, len: 5, w: 1.2 }); }
  if (p.m === 1) { G.slash(g, bx, by + 2, p.a, p.big ? 31 : 44, f, RN.b, { arc: 3.6, w: 0.42, dir: p.s, sq: 0.62, stay: 0.45 }); G.slash(g, bx, by + 2, p.a, p.big ? 24 : 34, f, W, { arc: 3.2, w: 0.22, dir: p.s, sq: 0.62, stay: 0.45, lag: 0.2 }); G.ring(g, x, y + 4, 12 + 30 * u, RN.lit, a * (1 - f), { w: 1.6 }); g.globalAlpha = 1; return; }
  d = 10 + (p.m === 2 ? 30 : 24) * u - 8 * u01((f - 0.5) * 2);
  G.streak(g, bx - ca * 6, by - sa * 6, bx + ca * (d + 12), by + sa * (d + 12), sz * 0.8, RN.b, a * 0.8);
  if (!V.lite) for (j = -1; j <= 1; j += 2) G.streak(g, bx - sa * j * sz, by + ca * j * sz * 0.8, bx + ca * d * 0.9 - sa * j * sz, by + sa * d * 0.9 + ca * j * sz * 0.8, 1.2, W, a * 0.7);
  rnFist(g, bx, by, p.a, d, sz, a);
  if (f < 0.4) G.flare(g, bx + ca * (d + sz), by + sa * (d + sz), sz * 1.6, W, 1 - f / 0.4, 0.4);
  if (p.m === 2) { g.save(); g.translate(bx + ca * (d + 4), by + sa * (d + 4)); g.rotate(p.a + PI / 2); G.ring(g, 0, 0, 8 + 30 * u, W, a * (1 - f), { w: 2.6 * (1 - f) + 0.6, sq: 0.4 }); G.ring(g, 0, 10 * u, 5 + 18 * u, RN.b, a * (1 - f) * 0.8, { w: 1.4, sq: 0.4 }); g.restore(); if (!V.lite) G.lines(g, bx + ca * d, by + sa * d, sz * 1.4, sz * 3.4, 12, 5, RN.lit, a * 0.6, 0.8); }
  g.globalAlpha = 1;
} });
kind('rn_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 겹겹이 선 송판 열 장. 팔에 푸른 기운이 모이고, 한 호흡에 전부 뚫린다
  var G = K.G; if (!G) return; var el = f * p.dur, i, a = min(1, f * 6), br = sg(el, p.go, p.dur), gl = sg(el, 0, p.go - 0.1), ca = cos(p.a), sa = sin(p.a);
  g.globalAlpha = 1; G.pool(g, x + ca * 42, y + sa * 42, 40, RN.b, 0.35 * a * (1 - br));
  for (i = 9; i >= 0; i--) { var up = X.ease(sg(el, i * 0.03, i * 0.03 + 0.16)), z = 17 + i * 5.6, tl = i > 6; U.frame(g, x, y - 8, p.a, function () { g.globalAlpha = up * (1 - sg(br, 0.35, 1)); if (!br) { pk(g, RN.ink, tl ? RN.tile : i % 2 ? RN.wood : '#e8c088', [[z - 1.8, -21 * up], [z + 2, -22 * up], [z + 2, 20 * up], [z - 1.8, 21 * up]], 1.8); poly(g, tl ? '#8898ac' : '#f8dcb0', [[z - 1.4, -20 * up], [z - 0.2, -20.4 * up], [z - 0.2, 19.4 * up], [z - 1.4, 20 * up]]); } else [-1, 1].forEach(function (s) { var d = out(br * 2) * (10 + i * 2.4); put(g, z + d * 1.6, s * (12 + d), 1, 1, s * br * (2 + hs(i, 3) * 3), function () { pk(g, RN.ink, tl ? RN.tile : i % 2 ? RN.wood : RN.woodD, [[-1.9, -9], [2, -10], [2, 7], [0, 10], [-1.9, 6]], 1.7); }); }); }); }
  g.globalAlpha = 1; G.orb(g, x - ca * 4, y - 10 - sa * 4, 3 + 5 * gl, RN.b, gl * (1 - br)); if (gl > 0 && br <= 0) { G.ring(g, x, y + 4, 40 * (1 - gl) + 8, RN.lit, gl * 0.8, { w: 1.4 }); if (!V.lite) G.embers(g, x, y, 40, 30, G.t(V, time), 6, RN.lit, 6, gl); }
  g.globalAlpha = a * gl * (1 - br); U.frame(g, x, y - 8, p.a, function () { for (i = 0; i < 4; i++) volt(g, zig(-16, -6 + i * 4, 4, -5 + i * 3.4, 4, 3, i, kn(V, el, 14)), 1, W, RN.b, gl * (1 - br)); });
  if (br > 0 && br < 1) { g.globalAlpha = 1; G.streak(g, x, y - 10, x + ca * (30 + 90 * out(br * 2)), y - 10 + sa * (30 + 90 * out(br * 2)), 9 * (1 - br), RN.b, 1 - br); G.debris(g, x + ca * 44, y - 6 + sa * 44, br, 6, RN.wood, { n: V.lite ? 5 : 10, r: 56, h: 34, s: 3.4, dark: RN.woodD }); 
    G.ring(g, x + ca * 40, y + 4 + sa * 40, 16 + 84 * out(br), RN.b, (1 - br) * (1 - br), { w: 5 * (1 - br) + 1 }); G.ring(g, x + ca * 40, y + 4 + sa * 40, 10 + 54 * out(br), W, (1 - br) * (1 - br) * 0.8, { w: 2 }); }
  g.globalAlpha = 1;
} });
// 8.9.40 란만의 끝내기 (기본기): 마지막 지르기의 바람이 겹겹의 고리를 꿰며 화면 끝까지 뚫고 나가고, 풀린 검은 띠 두 가닥이 등 뒤에서 오래 나부낀다
kind('d2rn_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, ca = cos(p.a), sa = sin(p.a), bx = x, by = y - 10, i, j, v, k = G.out(u01(el / 0.16)), a = 1 - sg(f, 0.78, 1), t = V.calmN ? 0.4 : el;
  if (el < 0.7) { v = 1 - el / 0.7; G.streak(g, bx + ca * 14, by + sa * 14, bx + ca * 320 * k, by + sa * 320 * k, 15 * v, RN.b, v); G.streak(g, bx + ca * 14, by + sa * 14, bx + ca * 320 * k, by + sa * 320 * k, 5 * v, W, v);
    if (!V.lite) for (j = 0; j < 8; j++) { var off = (hs(j, 3) - 0.5) * 70, d0 = (hs(j, 5) * 120 + el * 420) % 300; G.streak(g, bx + ca * d0 - sa * off, by + sa * d0 + ca * off * 0.8, bx + ca * (d0 + 46) - sa * off, by + sa * (d0 + 46) + ca * off * 0.8, 1.3, j % 2 ? W : RN.lit, v * 0.8); } }
  for (i = 0; i < (V.lite ? 4 : 7); i++) { v = u01((el - i * 0.045) / 0.75); if (v <= 0 || v >= 1) continue; g.save(); g.translate(bx + ca * (34 + i * 40 + v * 18), by + sa * (34 + i * 40 + v * 18)); g.rotate(p.a + PI / 2); G.ring(g, 0, 0, (12 + i * 5) * (0.5 + G.out(v) * 1.3), i % 2 ? RN.b : W, (1 - v) * 0.95, { w: 3.4 * (1 - v) + 0.7, sq: 0.38 }); g.restore(); }
  [0, 1].forEach(function (m) { var P = [], n = 9, wv = (7 - 4.5 * u01(el / 1.6)), dr = u01((el - 1.1) / 1.3), sx = x - ca * 3, sy = y - 4; for (j = 0; j <= n; j++) { var w = sin(j * 0.8 - t * (9 - m * 2) + m * 1.7) * wv * j / n + (m ? 3 : -3) * j / n; P.push([sx - ca * j * 4.6 * (1 - dr * 0.35) - sa * w, sy - sa * j * 4.6 * (1 - dr * 0.35) + ca * w * 0.8 + j * j * 0.16 * dr - (1 - dr) * j * 0.5]); }
    g.globalAlpha = a * min(1, el * 12); bf(g, RN.ink, P, 2.5); bf(g, RN.belt, P, 1.7); bf(g, '#585874', P.map(function (q) { return [q[0], q[1] - 0.7]; }), 0.4); });
  g.globalAlpha = 1;
} });
kind('d2rn_rut', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바람이 지나간 길: 풀이 쓸려 곧게 팬 자국과 푸른 금이 천천히 옅어진다
  var G = K.G; if (!G) return; var el = f * p.dur, ca = cos(p.a), sa = sin(p.a), k = G.out(u01(el / 0.2)), a = u01((p.dur - el) / 1.2), i, A = g.globalAlpha, L = 170 * k;
  g.globalAlpha = A * a * 0.55; g.lineCap = 'round'; g.strokeStyle = '#0c1220'; g.lineWidth = 9; g.beginPath(); g.moveTo(x + ca * 20, y + 6 + sa * 20); g.lineTo(x + ca * L, y + 6 + sa * L); g.stroke(); g.globalAlpha = A * a * 0.5; g.strokeStyle = '#1c2c48'; g.lineWidth = 15; g.stroke(); g.globalAlpha = A * a;
  for (i = 0; i < 3; i++) G.crack(g, x + ca * (44 + i * 46) * k, y + 4 + sa * (44 + i * 46) * k, 15, 7 + i, a * 0.9, RN.b);
  if (!V.lite) G.embers(g, x + ca * 90, y + 6 + sa * 90, 150, 26, G.t(V, time), 8, RN.lit, 8, a * k);
  g.globalAlpha = A;
} });
// 끝내기: 지른 바람이 집채만 한 푸른 주먹이 되어 화면 끝까지 뚫고 나간다. 그 뒤로 벚꽃잎이 거센 바람을 타고 쏟아져 지나간다
function rnBlue() { return b0.bake('rnBlue', 160, 120, function (q) { var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (im) q.drawImage(im, 161, 182, 157, 117, 1, 1, 157, 117); else { q.fillStyle = '#fff'; q.beginPath(); q.ellipse(80, 60, 70, 50, 0, 0, PI * 2); q.fill(); } q.globalCompositeOperation = 'color'; q.fillStyle = '#2890ff'; q.fillRect(0, 0, 160, 120); q.globalCompositeOperation = 'destination-in'; if (im) q.drawImage(im, 161, 182, 157, 117, 1, 1, 157, 117); }); }
function rnPetal(k) { return b0.bake('rnPetal' + k, 36, 36, function (q) { q.translate(18, 18); var C = [['#ffd8e8', '#ff9cc0'], ['#ffffff', '#ffc4d8'], ['#ffb8d0', '#f0709c']][k], gr = q.createLinearGradient(0, -14, 0, 14); gr.addColorStop(0, C[0]); gr.addColorStop(1, C[1]); q.beginPath(); q.moveTo(0, 15); q.bezierCurveTo(-14, 6, -11, -12, -3, -14); q.lineTo(0, -10); q.lineTo(3, -14); q.bezierCurveTo(11, -12, 14, 6, 0, 15); q.strokeStyle = '#8c3058'; q.lineWidth = 2; q.stroke(); q.fillStyle = gr; q.fill(); q.strokeStyle = '#ffffffa0'; q.lineWidth = 1; q.beginPath(); q.moveTo(0, 12); q.lineTo(0, -6); q.stroke(); }); }
kind('a2rn_storm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = rnBlue(); if (!G) return; var el = f * p.dur, ca = cos(p.a), sa = sin(p.a), u = el / 0.85, fl = ca < -0.01 ? -1 : 1, i, n = V.lite ? 16 : 54, t = V.calmN ? el * 0.6 : el; g.save(); g.imageSmoothingEnabled = true; y -= 6;
  if (u < 1 && im) { var d = 20 + 260 * Math.pow(u, 2), w = 104 + 96 * G.out(u * 1.6), h = w * 0.75, a = min(1, u * 9) * (1 - sg(u, 0.72, 1)); for (i = 4; i >= 0; i--) { var d2 = d - i * 21; if (d2 < 10) continue; put(g, x + ca * d2, y + sa * d2, 1, fl, p.a, function () { g.globalAlpha = a * (i ? 0.17 : 0.95); g.drawImage(im, -w * 0.56, -h / 2, w, h); if (!i) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.45; g.drawImage(im, -w * 0.56, -h / 2, w, h); } }); } g.globalAlpha = 1; G.glow(g, x + ca * d, y + sa * d, w * 0.8, RN.b, a * 0.6); G.streak(g, x, y, x + ca * d, y + sa * d, h * 0.22, RN.b, a * 0.6); for (i = -2; i <= 2; i++) if (i) G.streak(g, x + ca * max(0, d - 130) - sa * i * h * 0.27, y + sa * max(0, d - 130) + ca * i * h * 0.27, x + ca * (d - 12) - sa * i * h * 0.27, y + sa * (d - 12) + ca * i * h * 0.27, 2.4, i % 2 ? W : RN.lit, a * 0.9); g.save(); g.translate(x + ca * (d + w * 0.42), y + sa * (d + w * 0.42)); g.rotate(p.a); [0, 1, 2].forEach(function (k) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = k ? RN.b : W; g.lineWidth = 4 - k; g.globalAlpha = a * (0.9 - k * 0.25); g.beginPath(); g.ellipse(-k * 13, 0, 11 + k * 6, h * (0.56 + k * 0.13), 0, -1.35, 1.35); g.stroke(); }); g.restore(); }
  for (i = 0; i < n; i++) { var T = 0.06 + 1.5 * hs(i, 2), q = (t - T) / (1 + 0.9 * hs(i, 3)); if (q <= 0 || q >= 1) continue; var dd = -120 + 340 * Math.pow(q, 0.8), e = (hs(i, 4) - 0.5) * 190 + sin(q * 9 + i) * 13, px = x + ca * dd - sa * e, py = y - 8 + sa * dd + ca * e * 0.85 + 20 * q, z = (4.4 + 4 * hs(i, 5)), pt = rnPetal(i % 3); if (!pt) continue; if (i % 5 === 0) G.streak(g, px - ca * 34, py - sa * 34, px, py, 1, RN.lit, 0.6 * sin(PI * q)); g.save(); g.globalAlpha *= sin(PI * q); g.translate(px, py); g.rotate(q * 11 * (i % 2 ? 1 : -1) + i); g.scale(1, 0.3 + 0.7 * Math.abs(cos(q * 13 + i))); g.drawImage(pt, -z, -z, z * 2, z * 2); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
kind('a2rn_path', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 바람이 쓸고 간 결이 부채처럼 빛나고, 꽃잎이 하나둘 내려앉아 쌓인다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01(el / 2.4), D = 190 * G.out(el / 0.4), i, t = V.calmN ? 0 : el, ca = cos(p.a), sa = sin(p.a); g.save(); g.globalAlpha *= a; U.frame(g, x, y + 7, p.a, function () { var v = Math.abs(ca) < 0.5 ? 1 : 0.62; G.soft(g, D * 0.4, 0, D * 0.85, '#0a1224', 1, 0.62); G.soft(g, D * 0.4, 0, D * 0.66, '#0a1224', 1, 0.55); G.glow(g, D * 0.4, 0, D * 0.55, RN.b, 0.15 + 0.35 * hot, 0.5); for (i = 0; i < 17; i++) { var e = (i / 16 - 0.5) * 2, L0 = 14 + 22 * hs(i, 3), L1 = D * (0.6 + 0.4 * hs(i, 5)), sw = e * 0.34; G.streak(g, L0, e * 12 * v, L1, e * 12 * v + L1 * sw * v, 1.3 + 1.8 * hs(i, 7) + hot, i % 3 ? RN.b : RN.lit, 0.35 + 0.6 * hot); } });
  g.globalAlpha = a; for (i = 0; i < (V.lite ? 12 : 40); i++) { var T = 0.5 + 1.9 * hs(i, 11), k = u01((el - T) / 0.9), d = hs(i, 12) * 170, s2 = (hs(i, 13) - 0.5) * (40 + d * 0.5), pt = rnPetal(i % 3), z = 3.6 + 2.4 * hs(i, 14); if (!k || !pt) continue; g.save(); g.globalAlpha *= k; g.translate(x + ca * d - sa * s2, y + 7 + sa * d + ca * s2 * 0.7 - (1 - k) * 34); g.scale(1, 0.56); g.rotate(i * 2 + (1 - k) * 5); g.imageSmoothingEnabled = true; g.drawImage(pt, -z, -z, z * 2, z * 2); g.restore(); } g.restore();
} });
b0.scene('a2rn_dojo', { sky: ['#141840', '#5c4c98', '#ffb8c8'], gnd: ['#c89868', '#8c5c40', '#3c2430'], gl: '#ffe0e8', bake: function (q) {      // 벚꽃이 흐드러진 밤의 도장: 기와지붕과 등불
  var i, j; q.fillStyle = '#fff4d8'; q.beginPath(); q.arc(330, 58, 32, 0, PI * 2); q.fill(); [[220, 104, 124, 1], [220, 62, 78, 0.8]].forEach(function (o) { q.fillStyle = '#1c1428'; q.beginPath(); q.moveTo(o[0] - o[2] - 22, o[1] + 16); q.quadraticCurveTo(o[0] - o[2] * 0.6, o[1] + 4, o[0] - o[2] * 0.42, o[1] - 24); q.lineTo(o[0] + o[2] * 0.42, o[1] - 24); q.quadraticCurveTo(o[0] + o[2] * 0.6, o[1] + 4, o[0] + o[2] + 22, o[1] + 16); q.lineTo(o[0] + o[2] + 10, o[1] + 23); q.lineTo(o[0] - o[2] - 10, o[1] + 23); q.fill(); q.strokeStyle = '#584878'; q.lineWidth = 2.4; for (i = -9; i <= 9; i++) { q.beginPath(); q.moveTo(o[0] + i * o[2] * 0.045, o[1] - 22); q.quadraticCurveTo(o[0] + i * o[2] * 0.066, o[1] + 2, o[0] + i * o[2] * 0.118, o[1] + 16); q.stroke(); } q.fillStyle = '#8c7cb0'; q.fillRect(o[0] - o[2] * 0.44, o[1] - 28, o[2] * 0.88, 5); }); q.fillStyle = '#3c2434'; q.fillRect(112, 126, 216, 96); for (i = 0; i < 6; i++) { q.fillStyle = '#ffe8b0'; q.fillRect(120 + i * 34, 136, 29, 70); q.strokeStyle = '#5c3830'; q.lineWidth = 2; for (j = 1; j < 4; j++) { q.beginPath(); q.moveTo(120 + i * 34, 136 + j * 17.5); q.lineTo(149 + i * 34, 136 + j * 17.5); q.stroke(); } q.beginPath(); q.moveTo(134.5 + i * 34, 136); q.lineTo(134.5 + i * 34, 206); q.stroke(); } q.fillStyle = '#6c4434'; q.fillRect(92, 206, 256, 16); [[46, 1], [402, -1]].forEach(function (o) { q.strokeStyle = '#2c1824'; q.lineCap = 'round'; function br(x, y, a, l, w) { var x2 = x + cos(a) * l, y2 = y + sin(a) * l; q.lineWidth = w; q.beginPath(); q.moveTo(x, y); q.lineTo(x2, y2); q.stroke(); if (w > 2.4) { br(x2, y2, a - 0.42, l * 0.78, w * 0.66); br(x2, y2, a + 0.5, l * 0.72, w * 0.62); } } br(o[0], 224, -PI / 2 + o[1] * 0.12, 62, 17); for (i = 0; i < 150; i++) { var b = hs(i, o[0]) * PI * 2, r = 72 * Math.sqrt(hs(i, o[0] + 3)), x = o[0] + o[1] * 14 + cos(b) * r, y = 76 + sin(b) * r * 0.72; q.fillStyle = ['#d86890', '#ff98b8', '#ffc8d8', '#fff0f4'][Math.floor(hs(i, 9) * 4)]; q.beginPath(); q.arc(x, y, 5 + 6 * hs(i, 11), 0, PI * 2); q.fill(); } }); },
  mv: function (g, G, S, t, x, y, by, a, p, V) { var i; g.globalAlpha = a; [-58, 58].forEach(function (d, k) { var px = x + d, py = by - 20 + sin(t * 2 + k) * 0.8; G.glow(g, px, py, 24, '#ffb050', 0.8); pk(g, '#3c1018', '#ff7848', [[px - 4, py - 6], [px + 4, py - 6], [px + 6, py], [px + 4, py + 6], [px - 4, py + 6], [px - 6, py]], 1.5); disc(g, '#ffe8a0', px, py, 3, 4); }); for (i = 0; i < 40; i++) { var q = (t * (0.2 + 0.16 * hs(i, 3)) + hs(i, 5)) % 1, px = S.x + ((hs(i, 7) * S.w + q * 70 * p.s + S.w * 2) % S.w), py = S.y + S.h * ((hs(i, 9) + q) % 1); if (Math.abs(py - y - 2) < 26 && Math.abs(px - x) < 52) continue; g.globalAlpha = a * sin(PI * q); b0.put(g, px, py, 1, 0.45 + 0.5 * Math.abs(sin(t * 4 + i)), t * 2 + i, function () { pk(g, '#b04870', i % 2 ? '#ffc8d8' : '#ff98b8', [[-3.6, 0], [0, -2.2], [3.6, -0.5], [2, 0], [3.6, 0.6], [0, 2.2]], 0.8); }); } } });
function rnCup() { return b0.bake('rnCup', 150, 190, function (q) {      // 시합 우승컵 (원점 75, 178)
  q.translate(75, 178); q.lineJoin = q.lineCap = 'round'; q.strokeStyle = '#281404'; var gr = q.createLinearGradient(-44, 0, 44, 0); gr.addColorStop(0, '#fff8c8'); gr.addColorStop(0.45, '#ffc838'); gr.addColorStop(1, '#985808'); q.lineWidth = 15; [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(s * 38, -142); q.bezierCurveTo(s * 76, -148, s * 66, -86, s * 26, -82); q.stroke(); }); q.strokeStyle = '#ffc838'; q.lineWidth = 7; [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(s * 38, -142); q.bezierCurveTo(s * 76, -148, s * 66, -86, s * 26, -82); q.stroke(); }); q.strokeStyle = '#281404'; q.lineWidth = 5; q.fillStyle = '#58301c'; q.fillRect(-34, -24, 68, 24); q.strokeRect(-34, -24, 68, 24); q.fillStyle = gr; q.fillRect(-18, -17, 36, 10); q.beginPath(); q.moveTo(-20, -24); q.quadraticCurveTo(-5, -36, -7, -60); q.lineTo(7, -60); q.quadraticCurveTo(5, -36, 20, -24); q.closePath(); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-43, -158); q.bezierCurveTo(-44, -92, -24, -60, 0, -58); q.bezierCurveTo(24, -60, 44, -92, 43, -158); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#c07c10'; q.beginPath(); q.ellipse(0, -158, 43, 9, 0, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#ffffffb0'; q.beginPath(); q.ellipse(-25, -126, 6, 20, 0.1, 0, PI * 2); q.fill(); }); }
// 끝내기: 바닥에 푸른 시합 매트가 착착 깔리고, 쪼개진 송판들이 둘레에 탁탁 쌓인다. 벚꽃잎이 소용돌이친다. 각성은 한가운데 뒤로 커다란 우승컵이 내려오고 꽃종이가 터진다
kind('a2rn_mat', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var N = [], n = V.lite ? 8 : 14; for (j = -2; j < 3; j++) for (i = -3; i < 3; i++) N.push([i, j]); al *= 1 - 0.42 * u01((t - 2.7) / 0.8); g.save(); g.globalAlpha *= al; G.soft(g, x, y, 116, '#080c1c', 0.6, 0.6); N.forEach(function (o, k) { var T = (Math.abs(o[0] + 0.5) + Math.abs(o[1])) * 0.07, u = (t - T) / 0.2, e = u01(u), w = 31, h = 21, px2 = x + o[0] * w, py = y + (o[1] - 0.5) * h - 46 * (1 - e * e), edge = o[0] === -3 || o[0] === 2 || Math.abs(o[1]) === 2; if (u <= 0) return; g.fillStyle = '#081028'; g.fillRect(px2 - 0.8, py - 0.8, w + 1.6, h + 3); g.fillStyle = edge ? '#e04848' : (k % 2 ? '#3878d8' : '#4488e8'); g.fillRect(px2, py, w - 0.6, h - 0.8); g.fillStyle = '#ffffff38'; g.fillRect(px2, py, w - 0.6, 1.6); for (i = 1; i < 5; i++) { g.fillStyle = '#00000018'; g.fillRect(px2 + 2, py + i * 4, w - 5, 1); } if (u > 1 && u < 2.4) { g.fillStyle = '#ffffff'; g.globalAlpha = al * 0.7 * (1 - (u - 1) / 1.4); g.fillRect(px2, py, w - 0.6, h - 0.8); g.globalAlpha = al; } }); [-1, 1].forEach(function (s) { bf(g, '#ffffff', [[x + s * 18, y - 8], [x + s * 18, y + 8]], 1.4 * u01((t - 0.5) / 0.2)); });
  b0.ring(x, y, n, 94, 57, 0.2).forEach(function (o) { var k = o[2], T = 0.4 + k * 0.05, lv = 1 + k % 3; for (j = 0; j < lv; j++) { var u = (t - T - j * 0.12) / 0.2, e = u01(u), r = (hs(k, j + 3) - 0.5) * 1, hx = o[0] + 4 * (hs(k, j + 5) - 0.5), hy = o[1] - j * 5.4 - 70 * (1 - e * e); if (u <= 0) continue; if (!j) G.shadow(g, o[0], o[1] + 2, 15, 0.45); put(g, hx, hy, 1, 1, r * 0.35 + (1 - e) * 5, function () { [-1, 1].forEach(function (s) { var g0 = 1.2; pk(g, '#341c08', '#e0b070', [[s * g0, -4], [s * 15, -4.4], [s * 15, 2.6], [s * (g0 + 2.4), 2.6], [s * (g0 - 0.4), 0]], 1.7); bf(g, '#a87038', [[s * 4, -1.6], [s * 13, -1.8]], 0.5); bf(g, '#fff0c0', [[s * 3, -3.3], [s * 14, -3.6]], 0.5); }); }); if (u > 1 && u < 2.6) G.dust(g, hx, hy + 3, (u - 1) / 1.6, k + j, 0.4); } });
  if (p.big) { var T5 = 1.1, u5 = (t - T5) / 0.3; if (u5 > 0) { var h5 = u5 < 1 ? -130 * (1 - u5 * u5) : -8 * Math.abs(sin((t - T5 - 0.3) * 8)) * Math.exp(-(t - T5 - 0.3) * 4), cy = y - 42; G.glow(g, x, cy - 30, 70, '#ffe070', 0.9 * u01(u5)); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 12; i++) { var a = i / 12 * PI * 2 + tm * 0.4; g.globalAlpha = al * 0.26 * u01(u5 - 1); bf(g, '#fff0a0', [[x + cos(a) * 16, cy - 34 + sin(a) * 16], [x + cos(a) * 74, cy - 34 + sin(a) * 74]], function (v) { return 1 + 6 * v; }); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; G.shadow(g, x, cy + 2, 24, 0.5); b0.stamp(g, rnCup(), x, cy + 3 + h5, 75, 178, 0, 0.44); G.flare(g, x - 11, cy - 62 + h5, 18 + 5 * sin(tm * 5), '#ffffff', 1, tm); if (u5 > 1) for (i = 0; i < (V.lite ? 14 : 46); i++) { var e6 = t - T5 - 0.3, q6 = e6 / (1.6 + 1.2 * hs(i, 3)), b6 = -PI * hs(i, 4), sp = 60 + 70 * hs(i, 5); if (q6 >= 1) continue; g.globalAlpha = al * Math.min(1, (1 - q6) * 3); put(g, x + cos(b6) * sp * G.out(q6 * 1.4) + 6 * sin(e6 * 5 + i), cy - 50 + sin(b6) * sp * 0.8 * G.out(q6 * 1.8) + 110 * q6 * q6, 1, abs01(sin(e6 * 9 + i)), i, function () { g.fillStyle = ['#ff5870', '#ffd840', '#58b8ff', '#70e078', '#ffffff'][i % 5]; g.fillRect(-2.7, -1.8, 5.4, 3.6); }); } g.globalAlpha = al; } } for (i = 0; i < (V.lite ? 8 : 30); i++) { var b7 = i * 2.4 + tm * (1 + 0.5 * hs(i, 7)), r7 = 40 + 62 * hs(i, 8), h7 = 8 + 76 * hs(i, 9); g.globalAlpha = al * u01(t - 0.3) * 0.95; put(g, x + cos(b7) * r7, y - h7 + sin(b7) * r7 * 0.45, 1, 0.6 + 0.4 * sin(tm * 5 + i), b7 * 2, function () { disc(g, '#a84870', 0, 0, 3.6, 2.5); disc(g, i % 3 ? '#ffb0d0' : '#ffe0ec', -0.2, -0.3, 2.8, 1.8); }); } g.restore(); g.globalAlpha = 1;
} });
function abs01(v) { return 0.25 + 0.75 * Math.abs(v); }
two('ran', function (id, big, B) { var Z = B[B.length - 1]; reg(id, big, { motion: big ? '쌓은 힘으로 송판 열 장 뚫기' : '동료 앞에서 흘리고 되지르기',
  cast: function (c) {
    con(c); var o = c.o, rdx = 0, rdy = 0; Object.keys(c.V.vu).forEach(function (k) { var u = c.V.vu[k].u; if (!u || u.dead || u.side === c.u.side || u.side === 'neutral') return; if (max(Math.abs(u.x - c.u.x), Math.abs(u.y - c.u.y)) <= 1) { rdx += u.x - c.u.x; rdy += u.y - c.u.y; } }); c.rnA = Math.abs(rdx) + Math.abs(rdy) > 0.4 ? Math.atan2(rdy, rdx) : c.ang; if (Math.abs(rdx) > 0.4) c.s0 = rdx < 0 ? -1 : 1;      // 8.9.48 제 둘레를 치는 기술이라 겨눔이 없다: 맞을 적들의 가운데 쪽으로 지른다 (적이 위아래에만 있어도 옆으로 나가던 것). 사방에 고르게 서 있으면 예전처럼 바라보는 쪽
    c.dim(Z + (big ? 1.3 : 0.15)).castPose(RN.b).sfx('ready'); K.G.buzz(c, 14);
    c.rn = [c.fx('rn_ring', { x: o[0], y: o[1], a: c.rnA, dx: cos(c.rnA) * (big ? 40 : 16), dy: sin(c.rnA) * (big ? 40 : 16), big: big, go: Z, dur: Z + 2.5 })];
    c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: big ? '한 번에 간다!' : '물러서!', s: c.s0, c: [RN.ink, W, RN.ink], dur: 0.7 });
    if (big) c.at(B[3] + 0.16, function () { if (c.rnCut) return; var g0 = Z - B[3] - 0.16; c.sfx('wallUp'); c.rn.push(c.fx('rn_wall', { x: o[0], y: o[1], a: c.rnA, go: g0, dur: g0 + 0.7 })); c.at(g0 - 0.3, function () { if (!c.rnCut) c.sfx('shout'); }); K.G.buzz(c, [10, 60, 10, 60, 10, 60, 10]); });
  },
  beat: function (c, i, L) {
    var Q = [], m = L ? 2 : i % 2, an = L ? c.rnA : c.rnA + [0.5, 0, -0.5, 0.25][i % 4] * c.s0;
    c.hits(function (x, y) { Q.push([x, y]); bits(c, x, y, big && L ? [RN.wood, RN.tile, W] : [W, RN.b], c.lite ? 2 : L ? 5 : 3); }, 5);
    c.fx('rn_move', { x: c.o[0], y: c.o[1], a: an, s: i % 4 < 2 ? c.s0 : -c.s0, m: m, i: i, big: big, Q: Q, dur: L ? 0.6 : 0.36 });
    c.boom(L ? 'slam' : m ? 'slash' : 'punch').shake(L ? (big ? 0.44 : 0.32) : 0.15).stop(L ? 0.08 : 0.03).light(c.ux, c.uy, L ? 46 : 32, RN.b, L ? 0.7 : 0.5, L ? 0.5 : 0.25); K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (!L) return;
    c.at(0.4, function (c2) { if (c.rnCut) return; c2.sfx('step').sfx('tap'); c.rn.push(c2.fx('a2rn_mat', { B: (big ? 1.5 : 1.1), x: c.o[0] + cos(c.rnA) * 1.6, y: c.o[1] + sin(c.rnA) * 1.6, big: big, dur: big ? 5 : 4.4 })); K.G.buzz(c2, [12, 30, 12, 30, 12, 30, 12, 30, 12]); [0.2, 0.4, 0.6, 0.8].forEach(function (d) { c2.at(b0.unw(d, (big ? 1.5 : 1.1)), function (c3) { if (!c.rnCut) c3.sfx('tap').shake(0.06); }); }); if (big) c2.at(b0.unw(1.4, (big ? 1.5 : 1.1)), function (c3) { if (!c.rnCut) { c3.boom('slam').sfx('holy').shake(0.3); K.G.buzz(c3, 70); } }); });
    if (big) c.rn.push(c.fx('a2rn_dojo', { x: c.o[0] + cos(c.rnA) * 2.5, y: c.o[1] + sin(c.rnA) * 2.5, s: c.s0, dur: 3 })); c.rn.push(c.fx('a2rn_path', { x: c.o[0], y: c.o[1], a: c.rnA, dur: 4.6 }), c.fx('a2rn_storm', { x: c.o[0], y: c.o[1], a: c.rnA, dur: 1.5 })); c.sfx('hf_wind'); if (!big) { c.rn.push(c.fx('d2rn_rut', { x: c.o[0], y: c.o[1], a: c.rnA, dur: 1.6 }), c.fx('d2rn_fin', { x: c.o[0], y: c.o[1], a: c.rnA, dur: 2.6 })); c.sfx('swoosh'); } c.sfx('shout').flash(W, big ? 0.1 : 0.12).wash(RN.b, 0.08, 0.6); c.at(0.2, function () { c.shake(big ? 0.2 : 0.13); }); c.at(0.42, function () { c.shake(0.07); });
  },
  cancel: function (c) { c.rnCut = true; (c.rn || []).forEach(function (p) { if (p) p.t = p.dur; }); } }); });

// ───────── 해솔 ─────────
var HO = { ink:'#12233f', red:'#ec3c38', sun:'#ffcc45', glass:'#fffbc1', sea:'#155797', blue:'#159ccd', mint:'#50ecd9' };
function hoPx(g,c,x,y,w,h) {
  g.fillStyle = c; g.fillRect(Math.round(x),Math.round(y),w,h);
}
// 소환수와 솟아오르는 등대는 같은 벽돌과 유리창을 쓴다. 두 번째 등실은 아래에서 열린다.
function hoStone(g,x,y,big,on) {
  var N=HO.ink, Y=HO.sun, h=big?38:31, i;
  function r(c,a,b,w,d) { hoPx(g,c,x+a,y-b,w,d); }
  for(i=0;i<h;){
    var k=11-Math.floor(i/9), red=i>h-14 && i<h-6 || big && i<7;
    var d=min(9-i%9,h-i,i<h-13?h-13-i:i<h-6?h-6-i:9,big && i<7?7-i:9);
    r(N,-k-2,i+d-1,k*2+4,d); r(red?HO.red:'#fff7da',-k,i+d-1,k*2,d);
    r(red?'#a72c49':'#719bb2',k-5,i+d-1,5,d);
    r(red?'#ff9462':W,-k+1,i+d-1,2,d);
    i+=d;
  }
  r(N,-14,3,28,4); r('#355379',-12,2,23,2);
  r(N,-3,9,6,8); r(N,-2,10,4,2); r(Y,-1,8,2,3);
  function lens(z,w) {
    r(N,-w-4,z-4,2*w+8,4); r(Y,-w-3,z-5,2*w+6,1);
    r(N,-w,z+5,2*w,10); r(on?Y:HO.blue,2-w,z+4,w*2-4,8);
    r(on?HO.glass:HO.mint,-3,z+4,6,8); r(W,-2,z+2,4,4);
    for(var s=-1;s<2;s+=2) {
      r(N,s*(w-3),z+4,1,8); r(N,s*(w+2),z,1,5);
    }
  }
  if(big) lens(17,10); else { r(N,-2,16,4,4); r(HO.blue,-1,15,2,2); }
  lens(h,8);
  for(i=5;i>=0;i--){
    var b=10-2*i;
    r(N,-b-2,h+8+i,b*2+4,2);
    if(b) { r(HO.red,-b,h+8+i,b*2,1); r('#9f2c43',0,h+8+i,b,1); r('#ffa071',1-b,h+8+i,2,1); }
  }
  r(N,-1,h+16,2,5); r(Y,-2,h+17,4,3);
  if(big) { r(HO.red,2,h+16,8,4); r(Y,2,h+16,6,1); r(HO.red,10,h+15,4,2); }
}
// 쓸려온 물의 머리 쪽만 하얗게 말리고, 꼬리는 얇아져 끊긴다.
function hoSurf(g,V,x,y,u,R,big,pull,pulse) {
  var n=big?4:3, j,i, m=V.lite?24:42, a=g.globalAlpha, t=V.calmN?.1:u,
      lift=pull?4:(big?15:11)*(1-u), spin=(pulse?pulse*2*PI:2.2)*t;
  for(j=0;j<n;j++){
    for(i=1;i<=m;i++){
      var v=i/m, b=j*2*PI/n+spin-(1-v)*6/n,
          d=R*(.71+.3*v)+sin(b*6+spin)*2, h=Math.round((2+lift)*v*v*(1.1+.24*sin(i*.7))),
          X1=x+cos(b)*d, Y1=y+sin(b)*d*.58, w=V.lite?6:4;
      g.globalAlpha=a*(.28+.68*v);
      hoPx(g,HO.sea,X1,Y1-h,w,h+3);
      hoPx(g,HO.blue,X1,Y1-h,w,h+1);
      hoPx(g,HO.mint,X1,Y1-h,w,1+(h>>1));
      if(i%6!==0) hoPx(g,W,X1,Y1-h,w,v>.78?2:1);
      if(i>m-4) hoPx(g,W,X1,Y1-h-1,w,3);
      if(i===m) {
        hoPx(g,W,X1+1,Y1-h-3,4,3);
        hoPx(g,HO.mint,X1+4,Y1-h-1,3,4);
        hoPx(g,W,X1+6,Y1-h+2,2,2);
      }
      if(!V.lite && !V.calmN && i%6===1) hoPx(g,i%4===1?W:HO.mint,X1+4*cos(b),Y1-h-2-6*v,2,2);
    }
  }
  g.globalAlpha=a;
}
// 불빛은 수면에 닿을 때까지 넓어지고, 먼 끝부터 잦아든다.
function hoBeam(g,x,y,b,r,a) {
  var dx=cos(b)*r,dy=sin(b)*r*.54+17, m=Math.ceil(max(Math.abs(dx),Math.abs(dy))), i;
  for(i=0;i<m;i++){
    var v=i/m, k=1+Math.floor(8*v), X1=x+dx*v, Y1=y+dy*v, flat=Math.abs(dx)>Math.abs(dy);
    g.globalAlpha=a*(.55-.35*v);
    hoPx(g,HO.sun,X1-(flat?0:k),Y1-(flat?k:0),flat?1:2*k,flat?2*k:1);
    k=1+(k>>1); g.globalAlpha=a*(.85-.43*v);
    hoPx(g,HO.glass,X1-(flat?0:k),Y1-(flat?k:0),flat?1:2*k,flat?2*k:1);
  }
  g.globalAlpha=a;
  hoPx(g,W,x-9,y-1,18,2); hoPx(g,W,x-1,y-8,2,16);
}
kind('hs_rise',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var w=V.vu[p.uid]; if(!w || !w.u || w.u.dead || w.gone) return;
  // 실제로 등대가 선 칸에서만 솟는다. 소환수로 작아질 때 불을 넘긴다.
  p.dur=1.85;
  var big=w.u.pet==='hs_light2', h=big?38:31, t=p.t, up=X.ease(sg(t,0,.33)), settle=sg(t,1.35,1.82),
      z=(1-settle)*min(1,max(.6,(y-V.cam.y+2)/(h+18)))+settle*.56,
      a=1-sg(t,1.58,1.82), on=sg(t,.21,.38)*(1-settle), b=V.calmN?.2:t*4.5-2;
  w.alpha=max(.02,1-a);
  g.save(); g.translate(Math.round(x),Math.round(y+7)); g.scale(z,z);
  g.beginPath(); g.rect(-18,-58,36,60); g.clip();
  g.globalAlpha=a; hoStone(g,0,(1-up)*(h+17),big,t>.22); g.restore();
  if(on){
    hoBeam(g,x,y+7-z*h,b,66,on);
    if(big) hoBeam(g,x,y+7-z*17,b+PI,66,on);
  }
  g.globalAlpha=1;
} });
function hoWave(g,p,f,time,V,x,y) {
  var pulse=!!p.uid, w=pulse && V.vu[p.uid], big=p.big || p.k==='hs_tide2', u=X.ease(sg(f,0,.65)),
      r=pulse?p.r*16+6:53, i, a=1-sg(f,.49,1), b=V.calmN?.25:f*PI*2;
  if(pulse && (!w || w.gone || !w.u || w.u.dead)) return;
  if(pulse){
    if(big && w.u.life<2) b=-b;
    hoBeam(g,x,y-(big?16:11),b,r,a*.74);
    if(big) hoBeam(g,x,y-4,b+PI,r,a*.74);
  }
  g.globalAlpha=a;
  hoSurf(g,V,x,y+6,f,9+(r-9)*u,big,false,pulse?(b<0?-1:1):0);
  if(!V.lite) for(i=0;i<14;i++){
    var q=i*2.4,d=r*(.76+.34*hs(i,7)),X1=x+cos(q)*d*u,Y1=y+6+sin(q)*d*.58*u;
    g.globalAlpha=a;
    if(!V.calmN) hoPx(g,i%2?W:HO.mint,X1,Y1-sin(f*PI)*(11+hs(i,2)*21),2,3);
    if(i%4===0 && f>.45){
      g.globalAlpha=sg(f,.45,.62)*(1-sg(f,.77,1));
      hoPx(g,HO.ink,X1-2,Y1-1,5,4); hoPx(g,'#ff9985',X1-3,Y1-2,7,3); hoPx(g,HO.glass,X1-1,Y1-3,3,3); hoPx(g,HO.sun,X1,Y1,1,2);
    }
  }
  g.globalAlpha=1;
}
['ho_wave','hs_tide','hs_tide2'].forEach(function(k){ kind(k,{ L:1, ink:true, draw:hoWave }); });
kind('ho_foot',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var u=sg(f,.57,.9), h=V.calmN?2:Math.round((1+sin(f*PI)*11)*(1-u*u)),
      s=p.s, down=sg(f,.88,1), tilt=V.calmN?0:.49*sin(f*PI)*(1-u)-.12*down;
  hoSurf(g,V,x,y+7,f,42-30*f*f,p.big,true,0);
  // 뒤축부터 닿아 밑창이 눌린다. 한 줄씩 기울여 도트의 모서리를 지킨다.
  var rows=['NNNNNNNNNNN','NWWWWWWWWWN','NMMWWWWWMMN','NNNNNNNNNNN',' NDYYYYHWN',' NDYYYYHWN',' NDYYYYYYN',' NDYYYYYYN',' NDDRRRRRN',' NDDRGRRRNN',' NDYRRRRYWNNN',' NDYYYYYYYYWWNN',' NDYYYYYYYYYYYN',' NDDDDDDDDDDDNN',' NNNNNNNNNNNNNN',' NNNN   NNNNNN'];
  var pal={N:HO.ink,D:'#d26b23',Y:HO.sun,H:HO.glass,M:'#9cc9dc',R:HO.red,G:HO.sun,W:W};
  for(var j=0;j<rows.length;j++){
    var lift=Math.round((rows.length-1-j)*(1-.22*down)), row=rows[j];
    for(var i=0;i<row.length;i++){
      var col=pal[row[i]];
      if(col) hoPx(g,col,x+s*(3+i-lift*tilt+2*down),y+6-h-lift-i*tilt,s,2);
    }
  }
} });
kind('ho_far',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  g.globalAlpha=sg(f,0,.18)*(1-sg(f,.64,1));
  for(var s=-1;s<=1;s+=2){
    var X1=x+s*(V.calmN?37:43-14*f),Y1=y-25+s*6+(V.calmN?0:sin(f*8)*2);
    for(var j=0;j<12;j++){
      var k=1+(j>>1);
      hoPx(g,HO.glass,X1,Y1-14+j,s*k,1); hoPx(g,HO.blue,X1-2*s,Y1-11+j,-s*k,1);
    }
    hoPx(g,HO.ink,X1-8,Y1,16,2); hoPx(g,HO.ink,X1-6,Y1+2,12,2);
    hoPx(g,HO.sun,X1-7,Y1,14,1); hoPx(g,HO.mint,X1-10,Y1+4,19,1);
  }
  g.globalAlpha=1;
} });
// 물이 차오를 자리 (바닥): 구르기 전에 둘레 3칸이 옅은 물빛으로 켜져 범위를 보여 준다. 물이 터진 뒤에는 젖은 땅에 잔물결이 번지고 햇빛이 반짝이다 천천히 마른다
kind('hs_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), k = G.back(u01(t / 0.35)), z = u01((t - p.go) / 0.3), R = 58, i, e, tt = G.t(V, t);
  g.save(); g.globalAlpha *= a;
  G.ring(g, x, y + 5, R * k, HO.mint, 0.75 * (1 - z * 0.6), { w: 1.8 }); G.glow(g, x, y + 5, R * 1.15, HO.blue, 0.2 + 0.1 * z, 0.5);
  if (z > 0) { G.soft(g, x, y + 5, R * 1.6, '#0c2848', 0.85 * z, 0.55); G.soft(g, x, y + 5, R * 1.1, '#082038', 0.8 * z, 0.5); G.glow(g, x, y + 5, R, HO.blue, 0.5 * z, 0.45);
    for (i = 0; i < 3; i++) { e = (tt * 0.45 + i / 3) % 1; G.ring(g, x + (i - 1) * 16, y + 5 + (i % 2) * 6, 6 + R * 0.8 * e, i % 2 ? HO.mint : W, z * (1 - e) * 0.6, { w: 1.2, core: false }); }
    if (!V.lite) for (i = 0; i < 9; i++) { e = sin(PI * ((tt * 0.8 + hs(i, 5)) % 1)); g.globalAlpha = a * z * e; star4(g, i % 3 ? W : HO.glass, x + (hs(i, 7) - 0.5) * R * 2, y + 5 + (hs(i, 9) - 0.5) * R * 0.9, 3 * e); } }
  g.restore(); g.globalAlpha = 1;
} });
// 불 켜는 순간: 발밑에서 물기둥이 솟고 (각성은 화면 위 끝을 넘는다) 물보라 고리가 퍼진다. 등대 꼭대기에서 긴 불빛이 화면 끝까지 뻗어 한 바퀴 돈다
kind('hs_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.7), k = out(e), on = sg(t, 0.25, 0.45) * u01((p.dur - t) / 0.5), b = -PI / 2 + (V.calmN ? 0.9 : X.ease(u01((t - 0.25) / (p.dur - 0.45)))) * PI * 2.5 * p.s, oy = y - (p.big ? 30 : 24), L = 175, i, n, gr, hw, A, H = p.big ? y - V.cam.y + 40 : 86;
  if (e < 1) {      // 물기둥 (새로 그림): 굽이치는 세 겹 물줄기 (짙은 테 · 바다빛 몸 · 옥빛 밝은 면) 에 흰 물살 두 줄, 꼭대기와 밑동에 흰 거품
    var Hh = H * k * (1 - e * 0.2), w0 = (p.big ? 19 : 16) * (0.6 + 0.4 * k) * (1 - e * 0.4), EL = [], ER = [], EM = [], wa = 1 - sg(e, 0.55, 1), yy, wv, hf, tq = G.t(V, t);
    for (i = 0; i <= 12; i++) { yy = y + 8 - Hh * i / 12; wv = sin(i * 1.1 + tq * 15) * 2.4 * (i / 12); hf = w0 * (1 - 0.3 * i / 12) * (1 + 0.14 * sin(i * 2.3 - tq * 20)); EL.push([x - hf + wv, yy]); ER.push([x + hf + wv, yy]); EM.push([x - hf * 0.2 + wv, yy]); }
    G.glow(g, x, y + 8 - Hh * 0.5, w0 * 3, HO.blue, wa * 0.4);
    g.globalAlpha = wa; poly(g, HO.ink, EL.map(function (q) { return [q[0] - 1.6, q[1]]; }).concat(ER.map(function (q) { return [q[0] + 1.6, q[1]]; }).reverse())); poly(g, HO.sea, EL.concat(ER.slice().reverse())); poly(g, HO.blue, EL.map(function (q, j) { return [q[0] + 1.2, q[1]]; }).concat(ER.map(function (q) { return [q[0] - w0 * 0.3, q[1]]; }).reverse())); poly(g, HO.mint, EL.map(function (q) { return [q[0] + 2, q[1]]; }).concat(EM.slice().reverse()));
    bf(g, W, EL.map(function (q) { return [q[0] + 3.4, q[1]]; }), 0.7); bf(g, W, EM.map(function (q, j) { return [q[0] + w0 * 0.5 + sin(j + tq * 9), q[1]]; }), 0.5);
    for (i = 0; i < 6; i++) { disc(g, i % 2 ? W : '#d8fff8', x + (i - 2.5) * w0 * 0.42 + sin(tq * 12 + i) * 1.6, y + 9 - (i % 2) * 2, 3.6 + (i % 3)); if (!p.big || Hh < y - V.cam.y - 40) disc(g, i % 2 ? '#d8fff8' : W, EM[12][0] + (i - 2.5) * w0 * 0.4, y + 8 - Hh - (i % 2) * 3 + sin(tq * 14 + i) * 1.4, 3 + (i % 3) * 0.9); }
    g.globalAlpha = 1;
    for (i = 0; i < 3; i++) G.splash(g, x + (i - 1) * 22, y + 6 + (i % 2) * 5, 30, u01(e * 1.2 - i * 0.1), i + 2, i % 2 ? HO.mint : HO.blue, 1);
    G.ring(g, x, y + 6, 16 + 110 * k, HO.mint, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1 }); G.ring(g, x, y + 6, 10 + 70 * k, W, (1 - e) * (1 - e) * 0.8, { w: 2 });
    if (!V.lite) G.sparks(g, x, y - 10, e, 7, W, { n: 14, r: 60, up: 0.9, len: 6, w: 1.6, grav: 50 }); }
  if (on > 0) for (n = 0; n < (p.big ? 2 : 1); n++) { A = b + n * PI;
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, oy); g.scale(1, 0.62);
    for (i = 0; i < 3; i++) { hw = [0.2, 0.11, 0.035][i]; gr = g.createRadialGradient(0, 0, 4, 0, 0, L); gr.addColorStop(0, i === 2 ? 'rgba(255,255,255,0.95)' : i ? 'rgba(255,251,193,0.6)' : 'rgba(255,204,69,0.34)'); gr.addColorStop(1, 'rgba(255,204,69,0)'); g.fillStyle = gr; g.globalAlpha = on;
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, L, A - hw, A + hw); g.closePath(); g.fill(); }
    g.restore(); G.glow(g, x + cos(A) * 52, oy + sin(A) * 52 * 0.62 + 22, 30, HO.sun, on * 0.4, 0.45); }
  if (on > 0) { g.globalAlpha = on; dk(g, HO.ink, '#c89a20', x, oy, 6.4, 6.4, 1.6); disc(g, HO.sun, x, oy, 5.2); disc(g, HO.glass, x - 1, oy - 1, 3.6); disc(g, W, x - 1.8, oy - 2, 1.5); pk(g, HO.ink, HO.red, [[x - 5, oy - 6], [x, oy - 10.6], [x + 5, oy - 6]], 1.2); g.globalAlpha = 1; G.glow(g, x, oy, 16, HO.sun, on * 0.8); G.flare(g, x, oy, 18, HO.glass, on, G.t(V, time) * 2); }      // 등대의 등 (세 겹 유리알과 붉은 갓)
  g.globalAlpha = 1;
} });
// 남는 자리: 땅이 통째로 밤바다가 된다. 물이랑이 줄지어 굴러오고 등대 불빛이 물 위를 훑는다
kind('a2hs_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.25) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = V.calmN ? el * 0.3 : el, gr, i, j, hz = max(S.top + 8, y - 92); g.save(); g.globalAlpha = a; gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#040a24'); gr.addColorStop(max(0.05, min(0.9, (hz - S.y) / S.h)), '#14386c'); gr.addColorStop(min(0.95, (hz - S.y) / S.h + 0.01), '#0c4c84'); gr.addColorStop(1, '#062044'); g.globalAlpha = a * 0.93; g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; for (i = 0; i < 22; i++) { var sy = S.y + (hz - S.y) * hs(i, 3); star4(g, '#e8f4ff', S.x + S.w * hs(i, 5), sy, 1 + 1.4 * hs(i, 7) * (0.6 + 0.4 * sin(t * 3 + i))); }
  b0.seam(g, S, hz, '#3c70a0', a * 0.8, t); g.globalAlpha = a; for (j = 0; j < 11; j++) { var d = j / 10, yy = hz + 6 + Math.pow(d, 1.35) * (S.y + S.h - hz), am = 2.2 + 8 * d, wl = 15 + 34 * d, sp = t * (14 + 24 * d) * (j % 2 ? 1 : 0.8), C = []; for (i = 0; i <= 26; i++) { var px = S.x - 8 + (S.w + 16) * i / 26, z = (px + sp + j * 37) / wl; C.push([px, yy - am * Math.pow(0.5 + 0.5 * sin(z), 2.2) * 1.6]); } var Q = C.concat([[S.x + S.w + 8, yy + 8 + 14 * d], [S.x - 8, yy + 8 + 14 * d]]); g.globalAlpha = a * 0.75; poly(g, j % 2 ? '#1478b0' : '#0c5490', Q); g.globalAlpha = a; bf(g, '#2ca8d8', C, 0.9 + 1.2 * d); g.globalAlpha = a * (0.45 + 0.35 * d); bf(g, '#e8ffff', C.map(function (o) { return [o[0], o[1] - 0.7]; }), 0.4 + 0.6 * d); for (i = 1; i < 26; i++) if (C[i][1] < yy - am * 0.85) { g.globalAlpha = a * 0.9; disc(g, '#ffffff', C[i][0], C[i][1], 1.6 + 2.4 * d, 0.8 + 1.1 * d); } }
  for (i = 0; i < 2; i++) { var b = t * 1.7 * p.s + i * PI, n, A = a * (0.75 - 0.35 * max(0, -sin(b))); g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createRadialGradient(x, y, 8, x, y, 190); gr.addColorStop(0, '#ffd040'); gr.addColorStop(0.5, '#ffb020b0'); gr.addColorStop(1, '#ffb02000'); g.fillStyle = gr; [0.24, 0.1].forEach(function (w) { g.globalAlpha = A * 0.8; g.beginPath(); g.moveTo(x, y); for (n = 0; n <= 8; n++) g.lineTo(x + cos(b - w + w * n / 4) * 200, y + sin(b - w + w * n / 4) * 120); g.fill(); }); for (n = 1; n < 12; n++) { var r = n * 16, bw = b + (hs(n, Math.floor(t * 5)) - 0.5) * 0.3; g.globalAlpha = A * 0.9; bf(g, '#fffbc1', [[x + cos(bw) * r - 6, y + sin(bw) * r * 0.6], [x + cos(bw) * r + 6, y + sin(bw) * r * 0.6]], 0.9); } g.restore(); } g.restore(); g.globalAlpha = 1; b0.edge(g, S, a); g.globalAlpha = 1;
} });
// 끝내기: 등대 뒤에서 집채만 한 파도가 화면 가득 일어서 둥글게 말리더니, 물보라로 부서져 내린다
kind('a2hs_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), up = X.ease(u01(el / 0.6)), br = u01((el - 0.95) / 0.5), i, j, s = p.s, base = y - 30, H = (base - S.top - 4) * up * (1 - 0.75 * br * br), a = 1 - u01((br - 0.55) / 0.45), t = V.calmN ? 0 : el, N = 26, C = [], Lx = S.w + 20; g.save(); for (i = 0; i <= N; i++) { var v = i / N, h = H * (0.55 + 0.45 * Math.pow(sin(PI * (0.12 + v * 0.76)), 0.8)) + 3.4 * sin(v * 17 + t * 7) + 2.4 * sin(v * 31 - t * 9); C.push([S.x - 10 + Lx * v, base - h]); }
  if (a > 0) [[0, '#06284c', 1], [0.1, '#0c5c98', 1], [0.34, '#189ccc', 0.9], [0.62, '#50d8e8', 0.45]].forEach(function (m, k) { g.globalAlpha = a * m[2] * 0.86; poly(g, m[1], C.map(function (o) { return [o[0], o[1] + (base - o[1]) * m[0] + (k ? 2 * sin(o[0] * 0.12 + t * 6 + k) : 0)]; }).concat(C.slice().reverse().map(function (o) { return [o[0], k > 1 ? o[1] + (base - o[1]) * (m[0] + 0.22) : base + 4 * sin(o[0] * 0.2 + t * 5)]; }))); });
  if (a > 0) { for (i = 0; i < 15; i++) { var c = C[Math.floor(i / 15 * N) + 1], P2 = []; for (j = 0; j <= 6; j++) P2.push([c[0] + s * 7 * j / 6 * (1 + sin(i)), c[1] + (base - c[1]) * j / 6.4]); g.globalAlpha = a * 0.5; bf(g, '#a8f4ff', P2, function (v) { return 1.8 * (1 - v) + 0.2; }); } C.forEach(function (o, i) { var z = 5.5 + 5 * hs(i, 3) + 1.5 * sin(t * 8 + i * 2), k = 0.4 + up * 0.6; g.globalAlpha = a; disc(g, '#0c5c98', o[0], o[1] + 2, z * k + 1.6, z * k * 0.8 + 1.4); }); C.forEach(function (o, i) { var z = (5.5 + 5 * hs(i, 3) + 1.5 * sin(t * 8 + i * 2)) * (0.4 + up * 0.6); g.globalAlpha = a; disc(g, '#ffffff', o[0], o[1], z, z * 0.78); disc(g, '#b8ecff', o[0] + 1, o[1] + z * 0.35, z * 0.7, z * 0.36); }); }
  var n = V.lite ? 16 : 60; for (i = 0; i < n; i++) { var q = (el - 0.3 - 1.1 * hs(i, 5)) / (0.6 + 0.4 * hs(i, 6)); if (q <= 0 || q >= 1) continue; var ox = S.x + S.w * hs(i, 7), oy = base - H * 0.8; if (el > 1.3) oy = base - 30; var px = ox + s * 14 * q, py = oy - 46 * 4 * q * (1 - q) * hs(i, 8) + 46 * q * q; g.globalAlpha = 1 - q * q; disc(g, i % 3 ? '#ffffff' : '#90f0ff', px, py, 1 + 1.9 * hs(i, 9)); } g.restore(); g.globalAlpha = 1;
} });
kind('a2hs_tide', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기본기의 남는 자리: 파도가 모래톱처럼 땅을 쓸고 왔다 거품을 남기고 빠진다. 불가사리와 조개가 남고 등대 불빛이 물기를 훑는다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.3) / 1.3), t = V.calmN ? 0.4 : el, i, j, k, y0 = y - 34, rch = [0, 1].map(function (q) { var u = u01((el - 0.5 - q * 1.5) / 1.7); return sin(PI * Math.pow(u, 0.7)); }), wet = u01((el - 0.5) / 0.5); g.save(); g.beginPath(); g.rect(S.x - 4, y0, S.w + 8, S.h); g.clip(); var gr = g.createLinearGradient(0, y0, 0, y + 66); gr.addColorStop(0, '#0c4c7c00'); gr.addColorStop(0.3, '#0c4c7ce0'); gr.addColorStop(0.65, '#1c6c8c90'); gr.addColorStop(1, '#1c6c8c00'); g.globalAlpha = a * wet * 0.8; g.fillStyle = gr; g.fillRect(S.x - 4, y0, S.w + 8, 102); g.globalAlpha = a; for (i = 0; i < 2; i++) { var d = rch[i] * 92; if (d < 2) continue; for (k = 0; k < 3; k++) { var C = []; for (j = 0; j <= 28; j++) { var px = S.x - 6 + (S.w + 12) * j / 28; C.push([px, y0 + d * (1 - k * 0.24) + 5 * sin(j * 0.62 + i * 2 + k + t * 1.6) + 2.4 * sin(j * 1.5 - t * 2 + k)]); } if (!k) { g.globalAlpha = a * 0.5; pts(g, C.concat([[S.x + S.w + 6, y0], [S.x - 6, y0]])); var g4 = g.createLinearGradient(0, y0, 0, y0 + 46); g4.addColorStop(0, '#38b0d800'); g4.addColorStop(1, '#38b0d8'); g.fillStyle = g4; g.fill(); } g.globalAlpha = a * (1 - k * 0.28); bf(g, '#90e4f8', C.map(function (o) { return [o[0], o[1] - 2]; }), 2.4 - k * 0.6); bf(g, '#ffffff', C, 1.5 - k * 0.4); } }
  for (i = 0; i < 24; i++) { var u = (t * 0.5 + hs(i, 3)) % 1; g.globalAlpha = a * wet * 0.7 * sin(PI * u); G.ring(g, S.x + S.w * hs(i, 5), y0 + 8 + 88 * hs(i, 7), 1.6 + 2.6 * hs(i, 9), '#ffffff', 0.9, { w: 0.9, sq: 0.6, core: false }); } g.globalAlpha = a * u01((el - 1.1) / 0.3); for (i = 0; i < 9; i++) { var b = i * 2.4 + 0.5, r = 52 + 36 * hs(i, 11), sx = x + cos(b) * r, sy = y + 12 + sin(b) * r * 0.52; if (sy < y0 + 6) continue; if (i % 2) { var M = []; for (j = 0; j < 10; j++) { var c = j * 0.628 + i, rr = j % 2 ? 2.4 : 6.2; M.push([sx + cos(c) * rr, sy + sin(c) * rr * 0.7]); } pk(g, '#5c1c14', i % 4 === 1 ? '#ff7c50' : '#ffb850', M, 1.8); disc(g, '#fff0c0', sx, sy - 0.4, 1); } else { pk(g, '#4c3450', '#ffe0e8', [[sx - 5, sy + 1], [sx - 3.6, sy - 3], [sx, sy - 4.6], [sx + 3.6, sy - 3], [sx + 5, sy + 1], [sx, sy + 3]], 1.7); [-2, 0, 2].forEach(function (o) { bf(g, '#e090a8', [[sx, sy + 2], [sx + o, sy - 3]], 0.4); }); } } g.restore();
} });
function hsBoat(k) { return b0.bake('hsBoat' + k, 150, 150, function (q) {      // 등불 단 고깃배 (원점 75, 118). 빛은 따로 켠다
  q.translate(75, 118); q.lineJoin = 'round'; q.strokeStyle = '#101c30'; q.lineWidth = 5; var C = ['#e85040', '#3c90d0', '#38a070'][k]; q.fillStyle = '#8c6038'; q.fillRect(-4, -92, 6, 66); q.strokeRect(-4, -92, 6, 66); q.beginPath(); q.moveTo(-2, -88); q.lineTo(-52, -22); q.moveTo(-2, -88); q.lineTo(54, -24); q.lineWidth = 2.6; q.stroke(); q.lineWidth = 5; q.fillStyle = '#fff8e8'; q.fillRect(-32, -50, 34, 26); q.strokeRect(-32, -50, 34, 26); q.fillStyle = '#ffe070'; q.fillRect(-25, -44, 9, 10); q.fillRect(-12, -44, 9, 10); q.fillStyle = C; q.fillRect(-37, -58, 44, 9); q.strokeRect(-37, -58, 44, 9); q.beginPath(); q.moveTo(-60, -26); q.lineTo(64, -30); q.quadraticCurveTo(54, 2, 36, 6); q.lineTo(-36, 6); q.quadraticCurveTo(-54, 2, -60, -26); q.closePath(); q.fillStyle = C; q.fill(); q.stroke(); q.fillStyle = '#ffffff'; q.beginPath(); q.moveTo(-59, -22); q.lineTo(62, -26); q.lineTo(60, -18); q.lineTo(-57, -14); q.closePath(); q.fill(); q.fillStyle = '#101c3050'; q.beginPath(); q.moveTo(-50, -6); q.lineTo(52, -8); q.quadraticCurveTo(44, 4, 36, 6); q.lineTo(-36, 6); q.closePath(); q.fill(); }); }
// 끝내기: 등대 불빛을 보고 고깃배들이 하나둘 돌아와 둘레에서 까딱인다. 돛줄의 등불이 물에 길게 비친다. 각성은 배가 두 겹으로 늘고 물속에서 빛나는 물고기 떼가 돈다
kind('a2hs_home', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 3) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var I = b0.ring(x, y, V.lite ? 5 : p.big ? 6 : 8, 98, 64, p.big ? 0 : 0.39).map(function (o) { return [o[0], o[1], o[2], 1]; }); if (p.big) I = b0.ring(x, y, V.lite ? 4 : 7, 126, 92, 0.22).map(function (o) { return [o[0], o[1], o[2] + 9, 0.85]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); if (p.big) for (i = 0; i < (V.lite ? 14 : 44); i++) { var b = -tm * 1.1 + i * 0.143 + 0.1 * sin(i * 5), r = 52 + 15 * sin(i * 2.4), fx = x + cos(b) * r, fy = y + sin(b) * r * 0.6, fa = Math.atan2(-cos(b) * 0.6, sin(b)); g.globalAlpha = al * u01(t * 2); G.glow(g, fx, fy, 11, '#60ffe8', 0.8); put(g, fx, fy, 1, 1, fa, function () { disc(g, '#e0fff8', 0, 0, 4, 1.7); pk(g, '#a0ffec', '#a0ffec', [[-3, 0], [-7, -2.4], [-7, 2.4]], 0.3); }); } g.globalAlpha = al; G.ring(g, x, y, 24 + ((tm * 40) % 76), '#c0f0ff', 0.5 * (1 - (tm * 40) % 76 / 76), { w: 2, sq: 0.6 });
  I.forEach(function (o) { var k = o[2], T = (k % 9) * 0.06 + (k > 8 ? 0.2 : 0), u = G.out((t - T) / 0.5), z = (o[1] < y ? 0.4 : 0.34) * o[3], d = o[0] < x ? 1 : -1, bx = o[0] - d * 60 * (1 - u), by = o[1] + 2 * sin(tm * 2.4 + k * 1.7), ro = 0.07 * sin(tm * 2 + k); if (t < T) return; g.globalAlpha = al * u * 0.85; for (j = 0; j < 5; j++) bf(g, j % 2 ? '#ffd060' : '#fff0b0', [[bx - 9 + 3 * sin(tm * 4 + j + k), by + 3 + j * 3], [bx + 9 + 3 * sin(tm * 4 + j * 2 + k), by + 3 + j * 3]], 1.2 - j * 0.16); bf(g, '#ffffff', [[bx - 26 * z / 0.4, by + 2], [bx, by + 4.4], [bx + 26 * z / 0.4, by + 2]], 1.5); g.globalAlpha = al; b0.stamp(g, hsBoat(k % 3), bx, by + 2, 75, 118, ro, z * d, z, u); for (j = 0; j < 5; j++) { var v = j < 2 ? -0.4 - j * 0.4 : 0.35 + (j - 2) * 0.3, lx = bx + v * 54 * z * d, ly = by - (88 - 62 * Math.abs(v)) * z + 2, c = ['#ffe070', '#ff9060', '#fff4c0'][j % 3], on = u01((t - T - 0.3 - j * 0.05) / 0.1); if (on <= 0) continue; G.glow(g, lx, ly, 10, c, on); disc(g, '#402010', lx, ly, 2.4); disc(g, c, lx, ly, 1.7); } }); g.restore();
} });
two('haesol', function(id,big,B){ reg(id,big,{ motion:big?'두 층 등대를 솟게 하기':'땅을 굴러 꼬마 등대 세우기',
  cast:function(c){
    con(c);
    K.G.buzz(c, 14); c.pool=c.fx('hs_pool',{ x:c.ux,y:c.uy,go:B[0],dur:B[0]+3 });
    c.fx('sk2_say',{ x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:big?'악! 더 높이!':'악! 불 켠다!',s:c.s0,c:[HO.ink,HO.glass,HO.ink],dur:.7 });
    c.boot=c.dim(B[0] + (big ? 2.2 : 0.15)).castPose(HO.sun).sfx('ready').fx('ho_foot',{ x:c.ux,y:c.uy,s:c.s0,big:big,dur:B[0] });
    if(big) c.sails=c.fx('ho_far',{ x:c.ux,y:c.uy,dur:B[0]+1.09 });
    c.at(B[0]-.28,function(){ if(!c.hoOff) c.sfx(big?'shout':'step'); });
  },
  cancel:function(c){
    c.hoOff=true; if(c.hhome) c.hhome.t=c.hhome.dur;
    if(c.boot) c.boot.t=c.boot.dur; if(c.pool) c.pool.t=c.pool.dur;
    if(c.sails) c.sails.t=c.sails.dur; [c.hsea,c.hwal].forEach(function(p){ if(p) p.t=p.dur; });
  },
  beat:function(c){
    c.hsea=big?0:c.fx('a2hs_tide',{ x:c.ux,y:c.uy,dur:4.4 }); if (big) c.hsea=c.fx('a2hs_sea',{ x:c.ux,y:c.uy,s:c.s0,dur:3.7 }); c.at(.38,function(c2){ if(c.hoOff) return; c2.sfx('cle_bell'); c.hhome=c2.fx('a2hs_home',{ x:c.ux,y:c.uy,big:big,dur:4.4 }); K.G.buzz(c2,[12,60,12,60,12]); }); c.hwal=c.fx('a2hs_wall',{ x:c.ux,y:c.uy,s:c.s0,dur:1.5 }); c.at(.95,function(){ if(!c.hoOff) { c.sfx('mar_splash').shake(.2); K.G.buzz(c,30); } });
    c.fx('hs_sweep',{ x:c.o[0],y:c.o[1],s:c.s0,big:big,dur:big?2.1:1.8 });
    K.G.buzz(c,[80,40,150]); c.flash(W,.09).wash(HO.blue,.08,.6); c.at(.2,function(){ c.shake(.16); }); c.at(.42,function(){ c.shake(.08); });
    c.boom('water').sfx('wallUp').shake(big?.42:.32).stop(.07).light(c.ux,c.uy,50,HO.blue,.7,.5)
      .fx('ho_wave',{ x:c.o[0],y:c.o[1],big:big,dur:1.08 });
    
    c.hits(function(x,y){ bits(c,x,y,[HO.blue,W],c.lite||c.calm?2:4,{ spd:60,up:90,grav:200,life:.6,size:2.6 }); },8);
  } }); });

// ───────── 바람 ─────────
var BR = { ink: '#103236', g: '#83d941', gl: '#dafa79', lit: '#ffffe3', petal: '#ffbbbe', sun: '#ffcb56' };
function brPx(g, c, x, y, w, h) {
  g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h);
}
// 두둑 뒤부터 자라는 풀. 바람은 뿌리에서 이삭으로, 가까운 칸에서 먼 칸으로 넘어간다.
function brField(g, p, f, time, V, x, y) {
  if (p.zid && !V.skZone[p.zid]) { p.t = p.dur; return; }
  var el = f * p.dur, C = cos(p.a), S = sin(p.a), t = V.calmN ? 0 : time, L = p.B0, i;
  if (!L) {
    L = p.B0 = [];
    for (i = 0; i < p.n; i++) {
      var q = p.tiles[i % p.tiles.length], dx = (q[0]-p.x)*16, dy = (q[1]-p.y)*16;
      L.push([dx*C + dy*S, dx+hs(i,3)*14-7, dy+hs(i,5)*10-5, 5 + hs(i,7)*6, i]);
    }
    L.sort(function (a,b) { return a[2] - b[2]; });
  }
  g.globalAlpha = p.zid ? 1 - sg(f, .96, 1) : 1;
  L.forEach(function (q) {
    var i = q[4], T = el - q[0]*.003, grow = p.zid ? 1 : X.ease(sg(T,.06,.25)), bend = 0;
    if (!grow) return;
    var lag = el - q[0]*.002;
    if (p.zid) bend = max(0, 1 - Math.abs(lag - p.pulse)/.22);
    else p.ts.forEach(function (b) { bend = max(bend, 1 - Math.abs(lag-b)/.18); });
    var sway = V.calmN ? 0 : 2*sin(t*3-q[0]*.12) + sin(i);
    var lean = sway + C*bend*12, h = q[3]*grow*(1-bend*(.43+.32*S));
    var X1 = x+q[1], Y1 = y+8+q[2], j, u, v;
    brPx(g, BR.ink, X1-2,Y1,5,1);
    for (j=0; j<6; j++) {
      var k = j/5;
      u = X1 + k*k*lean; v = Y1-k*h;
      brPx(g, j<2 ? '#166042' : '#23875b',u-1,v, j===5 ? 1 : 3,3);
      brPx(g, j<3 ? '#47aa49' : j===5 ? BR.gl : BR.g,u,v, j===5 ? 1 : 2,2);
    }
    if (i%7===0) {
      brPx(g, p.big ? BR.petal : BR.sun,u-1,v-2,3,2);
      brPx(g, BR.lit,u,v-3,2,2);
    }
  });
  g.globalAlpha = 1;
}
kind('br_field', { L: 1, ink: true, draw: brField });
kind('br_grass', { L: 1, ink: true, draw: brField });
// 창끝의 두 날과 금테, 두 갈래로 풀리는 매듭
function brTip(g, x, t, big) {
  var i, w = big ? 24 : 18;
  for (i=0; i<w; i++) {
    var h = Math.round((w-i)*.29);
    brPx(g,BR.ink,x+i,-h-1,1,2*h+3);
    brPx(g,BR.lit,x+i,-h,1,h+1);
    brPx(g,big ? '#58dbec' : '#5cbf89',x+i,1,1,h);
    if (i<7) brPx(g,BR.ink,x+i,-2,1,4-(i>>1));
  }
  for (i=1; i<16; i++) {
    var y = Math.round(2*sin(i*.4-t) + i*.4);
    brPx(g,'#b6293c',x-i,y,1,i<9 ? 4 : 2);
    brPx(g,'#ff7344',x-i,y,1,1);
    brPx(g,BR.sun,x-i,-y,1,i<10 ? 2 : 1);
  }
  brPx(g,BR.ink,x-4,-5,5,11);
  brPx(g,'#cf6a23',x-3,-4,3,9);
  brPx(g,BR.sun,x-3,-4,2,6);
  brPx(g,BR.lit,x-3,-3,3,2);
}
kind('br_tap', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  var u = sg(f,.3,.85), a = min(1,f*8,(1-f)*5), lift = 8*(1-X.ease(sg(f,.1,.3)));
  x += p.s*10; y += 7;
  put(g,x,y-lift,p.s,1,-PI/2,function () {
    g.globalAlpha = a;
    brPx(g,BR.ink,0,-2,30,5);
    brPx(g,'#af4933',1,-1,29,3);
    brPx(g,BR.sun,1,-1,29,1);
    brPx(g,BR.sun,1,-2,3,5);
    brTip(g,30,V.calmN ? 0 : f*9,false);
  });
  if (u && u<1) {
    g.globalAlpha = 1-u;
    for (var i=0; i<18; i++) {
      var j = i*PI/9;
      brPx(g,i%3 ? BR.gl : BR.lit,x+cos(j)*u*22,y+sin(j)*u*9,4,2);
      if (!V.calmN && i%2) brPx(g,BR.sun,x+cos(j)*u*16,y-14*sin(u*PI)*hs(i,6),2,2);
    }
    g.globalAlpha = 1;
  }
} });
kind('br_gust', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  if (p.fin) return;      // 끝내기는 새로 그린 큰 창이 맡는다 (br_wind)
  var head = 8+62*X.ease(sg(f,0,.43))+8*f, tail = 70*sg(f,.32,1), a = 1-sg(f,.46,.81);
  U.frame(g,x,y-3+p.o*.5,p.a,function () {
    g.globalAlpha = a;
    for (var i=Math.round(tail); i<head; i+=2) {
      var k = (head-i)/80, h = (p.fin ? 14 : 9)*sin(k*PI), w = sin(k*9-f*6);
      brPx(g,BR.ink,i,-2,2,5);
      brPx(g,p.big ? '#41c6b1' : BR.g,i,-1,2,3);
      brPx(g,BR.lit,i,-1,2,1);
      if (h>0) {
        brPx(g,BR.gl,i,-h+w*3,2,2);
        brPx(g,p.big ? '#a1ffff' : BR.lit,i,h+w*4,2,1);
      }
    }
    if (!V.calmN) for (i=0;i<(p.lite ? 4 : 11);i++) {
      var u = 10+hs(i,4)*63+f*19, v = 9-(10+hs(i,7)*22)*sin(PI*f);
      brPx(g,p.big ? BR.petal : BR.g,u,v,4,2);
      brPx(g,BR.lit,u+2,v-1,3,1);
    }
    brTip(g,Math.round(head),V.calmN ? 0 : f*8,p.fin);
  });
  g.globalAlpha = 1;
} });
// 바람을 받은 돛폭. 가른 자리의 양쪽 단이 서로 다른 높이로 날린다.
kind('br_sail', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {
  var el = f*p.dur, up = X.ease(sg(el,0,p.go*.7)), split = X.ease(sg(el,p.go,p.go+.4));
  var a = min(1,f*7)*(1-sg(f,.65,1)), puff = V.calmN ? 0 : sin(el*8)*2;
  g.globalAlpha = a;
  for (var i=0;i<48;i++) {
    var k = i/48, arc = Math.round(sin(k*PI)*(5+puff)), seam = Math.floor(i/4)-6 + (i%5===0 ? 2 : 0);
    var Y = y+5-i*up, X1 = x+seam, gap = Math.round(split*(12+10*k));
    if (split) {
      brPx(g,'#41b7df',X1-gap,Y,2*gap+1,2);
      brPx(g,'#b0ffff',X1-gap*.55,Y,Math.ceil(gap*1.1),2);
      brPx(g,BR.lit,X1-1,Y,3,2);
    }
    for (var s=-1;s<=1;s+=2) {
      var w = 21+arc-s*seam-Math.floor(k*5), X2 = X1+s*gap;
      var b = Y+split*(s*7+13*f-4), edge = X2+s*w;
      brPx(g,'#581c34',X2,b,s*(w+2),1);
      brPx(g,i%11===0 ? '#922035' : '#e93c34',X2,b,s*w,1);
      brPx(g,i%11===0 ? '#551c2d' : '#ad2339',edge,b,-s*5,1);
      brPx(g,i%11===1 ? BR.sun : i%11===0 ? '#762435' : '#ff7040',X2+s*4,b,s*max(1,w-12),1);
      if (i%11===1) brPx(g,BR.sun,edge,b,3,2);
      brPx(g,split ? BR.lit : '#ffb54c',X2,b,s,1);
    }
  }
  g.globalAlpha = 1;
} });
// 나뭇잎 한 장 (세 겹: 그늘 · 잎빛 · 밝은 잎맥)
function brLeaf(g, x, y, r, s, pet) { put(g, x, y, s, s, r, function () { poly(g, pet ? '#d8808c' : '#2c6a2c', [[-4.6, 0.6], [-1, -2.6], [4.6, 0], [-1, 2.8]]); poly(g, pet ? BR.petal : BR.g, [[-4, 0], [-1, -2], [4, 0], [-1, 1.6]]); poly(g, pet ? '#fff0f0' : BR.gl, [[-3.4, -0.2], [3.4, 0], [-3.4, 0.4]]); }); }
// 바람이 지날 길 (바닥): 쓰기 전에 길이 풀빛으로 켜져 범위를 보여 준다. 끝난 뒤에는 떨어진 잎이 누워 있고 풀빛 가루가 떠오르다 천천히 옅어진다
kind('br_lane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), k = out(t / 0.4), ca = cos(p.a), sa = sin(p.a), i, d, z = u01((t - p.go) / 0.3), D = 94;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < 7; i++) { d = 10 + i / 6 * (D - 10) * k; G.glow(g, x + ca * d, y + 6 + sa * d, 26, BR.g, 0.3 * (1 - z * 0.4), 0.55); }
  for (i = -1; i <= 1; i += 2) G.streak(g, x - sa * i * 15, y + 6 + ca * i * 11, x + ca * D * k - sa * i * 15, y + 6 + sa * D * k + ca * i * 11, 1.8, BR.gl, 0.8 * (1 - z * 0.7));
  if (z > 0) { for (i = 0; i < (V.lite ? 6 : 12); i++) { d = hs(i, 3) * (D + 40); g.globalAlpha = a * z; brLeaf(g, x + ca * d - sa * (hs(i, 5) - 0.5) * 44, y + 8 + sa * d + ca * (hs(i, 5) - 0.5) * 30, hs(i, 7) * 6, 1.1, p.big && i % 3 === 0); }
    g.globalAlpha = a; if (!V.lite) for (i = 0; i < 3; i++) G.embers(g, x + ca * (16 + i * 32), y + 8 + sa * (16 + i * 32), 34, 30, G.t(V, time), i * 3 + 1, BR.gl, 3, z * 0.9); }
  g.restore(); g.globalAlpha = 1;
} });
// 바람결 (한 조각이 모두 그린다): 박자마다 세 줄기 바람 띠가 길을 훑고 맞은 적마다 풀빛 초승달이 스친다.
//   끝내기는 창끝에서 긴 바람 창이 뻗고, 일곱 줄기 큰 바람이 잎을 싣고 화면 끝까지 쓸고 지나간다
kind('br_wind', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var ca = cos(p.a), sa = sin(p.a), a = 1 - f, k, j, q, i, P, h, n, off, A, d, by = y - 6;
  for (j = 0; j < p.Q.length; j++) { q = [p.Q[j][0] * 16 + 8, p.Q[j][1] * 16]; G.slash(g, q[0], q[1], p.a + (p.i % 2 ? 0.6 : -0.6), p.fin ? 19 : 13, f, j % 2 ? BR.gl : BR.lit, { arc: 2.5, w: 0.3, dir: (p.i + j) % 2 ? 1 : -1, stay: 0.5 }); if (f < 0.3) G.glow(g, q[0], q[1], 9, W, (1 - f / 0.3) * 0.6); if (!V.lite) G.sparks(g, q[0], q[1], f, j + p.i * 3, BR.gl, { n: p.fin ? 7 : 4, r: p.fin ? 26 : 15, up: 0.4, len: 5, w: 1.2 }); }
  n = p.fin ? (V.lite ? 4 : 7) : 3; h = p.fin ? -40 + 320 * out(f * 1.5) : 96 * min(1, f * 3.4 + 0.15);
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha;
  for (k = 0; k < n; k++) { off = (k - (n - 1) / 2) * (p.fin ? 15 : 9); P = [];
    for (i = 0; i <= 10; i++) { d = h - (p.fin ? 130 : 96) * (1 - i / 10); if (!p.fin) d = max(0, d); P.push([x + ca * d - sa * (off + sin(i * 0.8 + k * 1.7 + p.i) * (p.fin ? 7 : 3)), by + sa * d + ca * (off + sin(i * 0.8 + k * 1.7 + p.i) * (p.fin ? 7 : 3)) * 0.75]); }
    g.globalAlpha = A * a * 0.25; bf(g, BR.g, P, function (v) { return (p.fin ? 8 : 5) * sin(PI * v); }); g.globalAlpha = A * a * 0.8; bf(g, k % 2 ? BR.gl : BR.lit, P, function (v) { return (p.fin ? 3.4 : 2.2) * sin(PI * v); }); g.globalAlpha = A * a; bf(g, W, P, function (v) { return (p.fin ? 1.1 : 0.8) * sin(PI * v); }); }
  g.restore();
  if (p.fin) {      // 큰 창 (새로 그림): 세 겹 나무 자루와 금빛 띠, 버들잎 꼴 쇠 날, 붉은 술. 잔상 둘을 끌며 길 끝까지 찌르고, 자루를 감은 바람 고리가 뒤로 밀려난다
    h = 26 + 84 * out(f * 3.2); d = min(1, a * 1.6);
    for (k = 2; k >= 0; k--) put(g, x + ca * (h - k * 15), by + sa * (h - k * 15), 1, 1, p.a, function () {
      g.globalAlpha = k ? d * 0.22 : d; if (k) g.globalCompositeOperation = 'lighter';
      bf(g, BR.ink, [[-62, 0], [-12, 0]], 2.1); bf(g, '#8a5a2c', [[-62, 0], [-12, 0]], 1.4); bf(g, '#d8a868', [[-61, -0.7], [-13, -0.7]], 0.4); bf(g, '#5c3418', [[-61, 0.9], [-13, 0.9]], 0.35);
      [-18, -40].forEach(function (xx) { bf(g, BR.ink, [[xx, -2.6], [xx, 2.6]], 1.3); bf(g, BR.sun, [[xx, -2.1], [xx, 2.1]], 0.8); });
      if (!k) bf(g, '#e83c48', [[-14, 1], [-22, 5 + sin(f * 30) * 2], [-31, 4 + sin(f * 30 + 1) * 3], [-38, 7 + sin(f * 30 + 2) * 3]], function (v) { return 2.2 * (1 - v * 0.6); });
      pk(g, BR.ink, '#c4d8e0', trail([[-14, 0], [-8, -5.2], [4, -3], [13, 0], [4, 3], [-8, 5.2], [-14, 0]], 3), 1.3); poly(g, '#f4fcff', trail([[-13, 0], [-8, -4.4], [4, -2.4], [12, 0]], 3).concat([[-13, 0]])); poly(g, '#7c949c', trail([[-13, 0.4], [-8, 4.4], [4, 2.4], [12, 0.4]], 3).concat([[-13, 0.4]])); bf(g, W, [[-12, 0], [11, 0]], 0.35);
      g.globalCompositeOperation = 'source-over';
      if (!k) for (i = 0; i < 3; i++) { g.save(); g.translate(-20 - i * 16 - 26 * f, 0); g.rotate(PI / 2); G.ring(g, 0, 0, 5 + 7 * f + i * 1.5, i % 2 ? BR.gl : BR.lit, d * (1 - f) * 0.9, { w: 1.6, sq: 0.36 }); g.restore(); } });
    g.globalAlpha = 1; G.flare(g, x + ca * (h + 15), by + sa * (h + 15), 15 * a + 4, W, d, f * 5);
    G.streak(g, x + ca * (h + 10), by + sa * (h + 10), x + ca * (h + 30 + 120 * out(f * 2)), by + sa * (h + 30 + 120 * out(f * 2)), 6 * a, BR.gl, a); G.ring(g, x + ca * 90, y + 6 + sa * 90, 14 + 86 * out(f), BR.gl, a * a, { w: 5 * a + 1 }); G.ring(g, x + ca * 90, y + 6 + sa * 90, 8 + 54 * out(f), W, a * a * 0.8, { w: 1.8 });
    if (p.big) { G.slash(g, x + ca * 90, y - 22 + sa * 90, p.a + PI / 2, 44, f, BR.lit, { arc: 2.6, w: 0.3, dir: 1, stay: 0.5 }); G.slash(g, x + ca * 90, y - 22 + sa * 90, p.a - PI / 2, 38, f, BR.gl, { arc: 2.4, w: 0.26, dir: -1, stay: 0.5 }); }
    for (i = 0; i < (V.lite ? 7 : 14); i++) { d = h - hs(i, 3) * 150; g.globalAlpha = a; brLeaf(g, x + ca * d - sa * (hs(i, 5) - 0.5) * 110, by + sa * d + ca * (hs(i, 5) - 0.5) * 84 - sin(PI * f) * 14 * hs(i, 9), f * (9 + 8 * hs(i, 7)) + i, 1.3, p.big && i % 2 === 0); } }
  g.globalAlpha = 1;
} });
// 8.9.40 바람만의 끝내기 (기본기): 창이 지나간 자리에서 풀빛 기둥이 화면 위로 솟고 잎들이 회오리로 감겨 오른다. 바람의 물결이 화면 끝에서 끝까지 몇 번 쓸고 간 뒤, 잎이 팔랑팔랑 오래 내려앉는다
kind('d2br_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, ca = cos(p.a), sa = sin(p.a), q = u01(el / 0.7), top = V.cam.y - 20, H = y - top + 30, n = V.lite ? 9 : 18, i, j, v, P, A = g.globalAlpha, fade = 1 - sg(f, 0.8, 1), t = V.calmN ? 0.5 : el;
  var dk2 = sin(PI * u01(el / 1.5)); if (dk2 > 0) { G.soft(g, x + ca * 60, y + sa * 60, 230, BR.ink, 0.75 * dk2, 0.7); G.soft(g, x + ca * 60, y + sa * 60, 150, BR.ink, 0.6 * dk2, 0.7); }      // 8.9.44 풀밭 위의 풀빛이 묻혀서, 바람이 지나는 동안 땅을 짙은 청록으로 눌러 둔다
  if (q < 1) { G.pillar(g, x, y + 4, 36 * (1 - q * 0.5), H + 10, BR.g, (1 - q) * 0.9); G.pillar(g, x, y + 4, 12 * (1 - q * 0.5), H + 10, BR.lit, (1 - q) * 0.9);
    G.ring(g, x, y + 3, 14 + 250 * G.out(q), BR.gl, (1 - q) * 0.9, { w: 4.5, sq: 0.6 }); G.ring(g, x, y + 3, 8 + 170 * G.out(q), W, (1 - q) * 0.6, { w: 2, sq: 0.6 }); }
  g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < (V.lite ? 3 : 5); i++) { v = u01((el - 0.05 - i * 0.2) / 0.9); if (v <= 0 || v >= 1) continue; var e2, d, bow = 26 + i * 4; for (e2 = 0; e2 < (V.lite ? 1 : 3); e2++) { d = -130 + 400 * v - e2 * 13; P = []; for (j = -6; j <= 6; j++) { var w = j / 6; P.push([x + ca * (d - bow * w * w + sin(j * 1.3 + i * 2) * 4) - sa * w * 105, y - 6 + sa * (d - bow * w * w) + ca * w * 105 * 0.8]); }
    g.globalAlpha = A * sin(PI * v) * 0.3 * (1 - e2 * 0.3); bf(g, BR.g, P, function (u) { return (6 - e2 * 2) * sin(PI * u); }); g.globalAlpha = A * sin(PI * v) * 0.75 * (1 - e2 * 0.3); bf(g, (i + e2) % 2 ? BR.gl : BR.lit, P, function (u) { return (2.2 - e2 * 0.7) * sin(PI * u); }); } }
  g.restore(); g.globalAlpha = A;
  for (i = 0; i < n; i++) { v = (el * 0.8 - i / n * 1.3); if (v <= 0 || v >= 1 || el > 2.1 + i / n * 0.5) continue; var th = i * 2.4 + t * 7, r = 8 + 30 * v; g.globalAlpha = A * sin(PI * v) * fade; brLeaf(g, x + cos(th) * r, y - 4 - H * v * v + sin(th) * r * 0.35, th + i, 1.5, false); if (!V.lite && i % 3 === 0) G.glow(g, x + cos(th) * r, y - 4 - H * v * v + sin(th) * r * 0.35, 7, BR.gl, 0.5 * sin(PI * v)); }
  for (i = 0; i < (V.lite ? 7 : 14); i++) { v = u01((el - 0.9 - hs(i, 3) * 0.7) / 1.7); if (v <= 0 || v >= 1) continue; g.globalAlpha = A * min(1, v * 6) * (1 - sg(v, 0.75, 1)); brLeaf(g, x + (hs(i, 5) - 0.5) * 210 + ca * 30 * v + (V.calmN ? 0 : sin(t * 3 + i * 1.9) * 9), y - 86 + hs(i, 7) * 40 + v * (70 + hs(i, 9) * 40), (V.calmN ? i : sin(t * 4 + i) * 0.9 + i), 1.4, false); }
  g.globalAlpha = A;
} });
// 남는 자리: 둘레가 온통 풀밭이 된다. 풀잎이 바람 물결을 따라 한꺼번에 눕고 일어서며 은빛으로 번쩍인다
kind('a2br_mead', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.4) / 1.4), i, n = V.lite ? 70 : 190, t = V.calmN ? 0.4 : el, ca = cos(p.a) < -0.1 ? -1 : 1, gr; y += 8; g.save(); g.globalAlpha = a * min(1, el / 0.25); gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#0c2c48e0'); gr.addColorStop(0.5, '#0c3c3ca0'); gr.addColorStop(1, '#08282890'); g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); G.soft(g, x, y, 175, '#08301c', 1, 0.6); var B0 = []; for (i = 0; i < n; i++) { var r = 104 * Math.sqrt((i + 0.5) / n), b = i * 2.39996; B0.push([cos(b) * r, sin(b) * r * 0.56, r, i]); } B0.sort(function (A, B) { return A[1] - B[1]; }); g.lineCap = 'round'; B0.forEach(function (o, zz) { var i = o[3], k = G.back(u01((el - o[2] / 260) / 0.35)), w = sin(o[0] * 0.05 * ca - t * 6.2 + o[1] * 0.02), lean = ca * (0.55 + 0.75 * max(0, w)) + 0.15 * sin(t * 9 + i), h = (13 + 9 * hs(i, 3)) * k, px = x + o[0], py = y + o[1], lit = w > 0.45; if (k <= 0) return; g.globalAlpha = a; var P = [], m; for (m = 0; m <= 5; m++) { var v0 = m / 5; P.push([px + lean * h * v0 * v0, py - h * v0 * (1.15 - 0.3 * Math.abs(lean) * v0)]); } bf(g, '#06281c', P, function (v) { return 3.5 * (1 - v) + 0.4; }); bf(g, lit ? (i % 4 ? '#a8dc50' : '#e8ffb0') : ['#2c8c44', '#4ca838', '#1c6c48'][i % 3], P, function (v) { return 2.4 * (1 - v) + 0.3; }); if (i % 17 === 0) { disc(g, '#3c1c2c', P[2][0], P[2][1], 2.8); disc(g, p.big ? BR.petal : BR.sun, P[2][0], P[2][1], 2); } }); g.restore(); g.globalAlpha = 1;
} });
// 각성 끝내기: 바람이 가는 쪽 끝에 커다란 붉은 돛이 걸려 부풀었다가, 바람의 줄을 따라 한가운데가 주욱 찢어져 양쪽으로 날아간다
kind('a2br_torn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), t = V.calmN ? 0 : el, op = G.out(el / 0.2), tr = u01((el - 0.55) / 0.35), fly = X.ease(u01((el - 1.15) / 1.2)), i, j, a5 = p.a == null ? -PI / 2 : p.a, dx5 = Math.round(cos(a5)), dy5 = Math.round(sin(a5)), ox5 = dx5 ? (dx5 > 0 ? S.x + S.w + 8 : S.x - 8) : x, oy5 = dx5 ? y : dy5 > 0 ? S.y + S.h + 4 : S.top - 16, cx = 0, top = 0, H = (dx5 ? min(84, max(54, Math.abs(ox5 - x))) : dy5 > 0 ? min(120, max(54, oy5 - y - 6)) : max(50, y - 42 - oy5)) * op, Hw = dx5 ? 92 : S.w * 0.56, N = 9, M = 6; if (fly >= 1) return; g.save(); g.translate(ox5, oy5); g.rotate(dx5 ? dx5 * PI / 2 : dy5 > 0 ? PI : 0); [-1, 1].forEach(function (d) { g.save(); g.translate(cx + d * fly * (Hw + 50), top - fly * 40); g.rotate(d * fly * 0.7); function pt(u, v) { var gap = tr * (6 + 26 * v) * (v > 1 - tr * 1.05 || tr >= 1 ? 1 : 0), jag = u === 0 ? (Math.round(v * M) % 2 ? 4 : -3) * tr : 0, bil = sin(PI * v) * 9 + 3.4 * sin(v * 6 - t * 9 + u * 4) * (0.4 + v); return [d * (gap + jag + u * Hw * (1 - 0.05 * sin(PI * v))) , v * H + bil * 0.6 + 7 * sin(u * 7 - t * 8 + d) * v]; }
  for (i = 0; i < N; i++) { var A = []; for (j = 0; j <= M; j++) A.push(pt(i / N, j / M)); for (j = M; j >= 0; j--) A.push(pt((i + 1) / N, j / M)); var sh = sin(i * 1.25 - t * 8 * d + (d > 0 ? 0 : 1)), C = sh > 0.5 ? '#ff6c5c' : sh > 0 ? '#e04040' : sh > -0.5 ? '#b82834' : '#8c1828'; g.globalAlpha = 1; pts(g, A); g.fillStyle = C; g.fill(); g.lineWidth = 0.8; g.strokeStyle = C; g.stroke(); } var E = []; for (i = 0; i <= N; i++) E.push(pt(i / N, 1)); bf(g, '#3c0c18', E, 2.4); bf(g, '#ffe0a0', E, 1.1); E = []; for (j = 0; j <= M; j++) E.push(pt(0, j / M)); if (tr > 0) { bf(g, '#3c0c18', E, 2); bf(g, '#ffd0b0', E, 0.8); } [0.33, 0.66].forEach(function (v) { var Z = []; for (i = 0; i <= N; i++) Z.push(pt(i / N, v)); g.globalAlpha = 0.6; bf(g, '#5c1020', Z, 0.9); }); g.restore(); });
  if (tr > 0 && tr < 1) { var ty = top + H * (1 - tr); G.flare(g, cx, ty, 34, W, 1, 0.3); G.glow(g, cx, ty, 26, BR.gl, 0.9); G.streak && G.glow(g, cx, ty + 20, 16, W, 0.7); } g.restore(); g.globalAlpha = 1;
} });
two('baram', function (id, big, B) {
  var e = B[B.length - 1];
  function field(c, zone) {
    if (!c.tiles.length) return;
    c.blades = c.fx(zone ? 'br_grass' : 'br_field', {
      x: c.cx, y: c.cy, tiles: c.tiles, a: zone ? c.ang : c.a0, n: c.lite ? 21 : 41, big: big,
      ts: B.map(function (t) { return t - .16; }), zid: zone && zone.zid,
      pulse: 0, dur: zone ? zone.dur : e
    });
  }
  reg(id, big, { motion: big ? '모인 바람으로 붉은 돛 가르기' : '창 자루로 땅 짚어 풀 키우기',
  cast: function (c) {
    con(c);
    K.G.buzz(c, 14); c.lane = c.fx('br_lane', { x: c.o[0], y: c.o[1], a: c.a0, big: big, go: e, dur: e + 2.6 });
    c.fx('sk2_say', { x: c.o[0], y: c.o[1], tid: c.u.id, lx: c.o[0], ly: c.o[1], T: big ? '돛까지 불어라!' : '바람아, 불어라!', s: c.s0, c: [BR.ink, BR.lit, BR.ink], dur: .8 });
    c.tap = c.dim(e + (big ? 1.3 : 0.15), .8).castPose(BR.gl).sfx('step').fx('br_tap', { x: c.o[0], y: c.o[1], s: c.s0, dur: .8 });
    c.at(.16, function () {
      if (c.brOff) return;
      c.sfx('wind'); field(c);
    });
    if (big) c.at(B[2] + .1, function () {
      if (c.brOff) return;
      c.sail = c.sfx('wallUp').fx('br_sail', { x: c.cx + cos(c.a0)*.5, y: c.cy + sin(c.a0)*.5, go: B[3]-B[2]-.1, dur: 1.5 });
    });
  },
  cancel: function (c) {
    c.brOff = true;
    [c.tap, c.blades, c.sail, c.lane, c.mead, c.torn].forEach(function (p) { if (p) p.t = p.dur; });
  },
  zone: field,
  beat: function (c, i, L) {
    if (L) { c.brOff = true; if (c.blades) c.blades.t = c.blades.dur; }
    var Q = []; c.hits(function (x, y) { Q.push([x, y]); bits(c, x, y, big ? [BR.petal, BR.gl] : [BR.g, BR.gl], c.lite ? 2 : L ? 5 : 3); }, 6);
    c.fx('br_wind', { x: c.o[0], y: c.o[1], a: c.a0, Q: Q, i: i, fin: L, big: big, dur: L ? 0.75 : 0.36 }); K.G.buzz(c, L ? [80, 40, 150] : 24);
    c.sfx('swoosh').shake(L ? (big ? 0.42 : 0.32) : 0.14).stop(L ? 0.07 : 0.02).fx('br_gust', { x: c.o[0], y: c.o[1], a: c.a0, o: [-6, 5, 0, 0][i], big: big, fin: L, lite: c.lite, dur: 0.42 }); if (L && !big) { c.fin2 = c.fx('d2br_fin', { x: c.cx, y: c.cy, a: c.a0, dur: 3 }); c.sfx('wind'); } if (L) { c.mead = c.fx('a2br_mead', { lo: !big, x: c.cx, y: c.cy, a: c.a0, big: big, dur: 3.8 }); if (big) { c.torn = c.fx('a2br_torn', { x: (c.tiles[c.tiles.length - 1] || [c.cx, c.cy])[0], y: (c.tiles[c.tiles.length - 1] || [c.cx, c.cy])[1], a: c.a0, dur: 2.4 }); c.at(.55, function () { c.sfx('fly_flap').shake(.2); K.G.buzz(c, 30); }); } c.boom('pike_thrust').light(c.cx, c.cy, 48, BR.gl, 0.7, 0.5).flash(W, 0.09).wash(big ? '#90d8ff' : BR.g, 0.08, 0.6); c.at(.2, function () { c.shake(.15); }); c.at(.42, function () { c.shake(.07); }); } },
  zoneTick: function (c) {
    if (c.blades) c.blades.pulse = c.blades.t;
    c.sfx('swoosh'); c.hits(function (x, y) { c.fx('uf_slit', { x: x, y: y, lx: x, ly: y, jx: 0, jy: 0, a: c.ang, len: 24, w: 2, core: W, c: BR.gl, dur: 0.3 }); bits(c, x, y, [BR.gl, BR.g], 3); }, 6); } }); });

// ───────── 노을 ─────────
var NL = { ink:'#34132c', red:'#b02138', o:'#ff6023', y:'#ffbf38', hot:'#fffac6', sea:'#28456d' };
var TRI = [[-1.7,1],[1.7,1],[0,-1.2]], PORT = [-53,-15,-31], SEA_Y = -36;
function nlPx(g,c,x,y,w,h) {
  g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h);
}
// 끝과 깃 사이 불씨가 포물선을 따라 흐른다. 세 발은 시위를 떠날 때 벌어지고 같은 박자에 꽂힌다.
kind('nl_signal', { L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var t=(V.gclk-p.start)/p.go, u=sg(t,.16,1), d=1-sg(t,0,.16);
  var a=p.ax+p.s*(5+4*d), b=p.ay-9-6*d, dx=x-a, dy=y-b, H=p.h, j;
  for(j=p.lite?7:14;j>0;j--){
    var v=u-j*.022; if(v<0) continue;
    var X1=a+v*dx, Y1=b+v*dy-4*H*v*(1-v), w=j<6?3:2;
    g.globalAlpha=1-j*.058;
    nlPx(g,j>6?NL.red:NL.o,X1-1,Y1-1,w,w);
    nlPx(g,j>6?NL.o:NL.hot,X1,Y1,1,1);
  }
  g.globalAlpha=1;
  put(g,a+u*dx,b+u*dy-4*H*u*(1-u),1,1,Math.atan2(dy-4*H*(1-2*u),dx),function(){
    nlPx(g,NL.ink,-17,-1,15,3); nlPx(g,NL.y,-16,0,13,1);
    for(var i=-1;i<=1;i+=2){
      nlPx(g,NL.red,-18,i*2-1,5,2); nlPx(g,NL.o,-16,i*2-1,4,1);
      nlPx(g,NL.hot,-14,i,3,1);
    }
    nlPx(g,NL.red,-7,-2,2,5);
    for(i=0;i<6;i++){
      var h=1+Math.round(.6*i);
      nlPx(g,NL.red,-i,-h,1,2*h+1); nlPx(g,i<4?NL.hot:NL.y,-i,1-h,1,2*h-1);
    }
  });
} });
// 작은 놋쇠 화로와 바람에 갈라지는 불길. 맞은 봉화만 먼저 사그라진다.
kind('nl_beacon',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var rise=X.ease(sg(p.t,0,.13)), t=V.calmN?0:p.t, i;
  nlPx(g,NL.ink,x-5,y-1,11,2); nlPx(g,NL.y,x-3,y-1,7,1);
  nlPx(g,NL.ink,x-1,y-9,3,8); nlPx(g,NL.o,x,y-8,1,6);
  nlPx(g,NL.ink,x-4,y-9,9,4); nlPx(g,NL.y,x-3,y-8,7,1);
  for(i=-1;i<=1;i++){
    var H=Math.round(rise*((i===0?11:6)+sin(t*13+i*2)*2)), X1=x+i*2;
    for(var j=0;j<H;j+=2) {
      var dx=Math.round(j*j*.02*p.s+sin(t*8+j*.4));
      nlPx(g,j<4?NL.y:NL.o,X1+dx-1,y-10-j,3,2);
      if(j<H-2) nlPx(g,j<4?NL.hot:NL.y,X1+dx,y-10-j,1,2);
    }
  }
  if(!p.lite) for(i=0;i<3;i++){
    var u=(t*1.6+i/3)%1;
    nlPx(g,i===1?NL.hot:NL.y,x+p.s*(i*3+u*4-3),y-14-12*u,1,2);
  }
} });
// 갑판과 포문은 그대로 두고 돛폭이 바람을 받는다.
function nlSail(g,x,y,s,bill,small) {
  function r(c,a,b,w,h){ nlPx(g,c,x+s*a,y+b,s*w,h); }
  var n=small?8:14;
  r(NL.ink,-n/2,-2,n+2,3); r(NL.ink,1-n/2,1,n-2,2);
  r('#a14037',-n/2,-2,n+1,1); r(NL.y,2-n/2,0,n-3,1);
  r(NL.ink,-2,-n-4,1,n+2); r(NL.o,-2,-n-4,4,1);
  for(var i=0;i<n-4;i++){
    var w=Math.round((small?4:6)+bill*sin((i+1)*PI/(n-3)));
    r(NL.ink,-1,-n-2+i,w+1,1);
    r(i%4===0?NL.ink:NL.red,-1,-n-2+i,w,1);
    if(i%4) r(i===1?NL.y:NL.o,w-4,-n-2+i,3,1);
  }
  if(!small) { r(NL.ink,-6,-10,3,7); r(NL.red,-6,-9,2,5); }
  r(NL.sea,-n/2-2,3,n+5,1); r('#ffaca0',-n/2-3,3,5,1);
}
// 수평선 위 노을이 열리고 각 포문에서 발사한 불씨가 꼭짓점에 닿는다.
kind('nl_ship',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var t=V.calmN ? .32 : p.t, s=p.s, h=y+SEA_Y, x0=x-s*(p.big?38:50), open=X.ease(sg(p.t,0,.26));
  var i, r=Math.round((p.big?45:22)*open), a=open*(1-sg(f,.78,1));
  for(i=0;i<6;i++){
    var w=Math.round(r*(1-i*.1));
    g.globalAlpha=a*(p.big ? .9 : .57)*(1-i*.14);
    nlPx(g,i===0?NL.o:i<3?NL.red:'#8f2540',x0-w,h-4-i*2,2*w,2);
  }
  g.globalAlpha=a;
  if(p.big) for(i=0;i<10;i++){
    var b=Math.round(Math.sqrt(100-i*i));
    nlPx(g,i<3?NL.y:NL.hot,x0-b,h-5-i,2*b,2);
  }
  nlPx(g,NL.o,x0-r,h-2,2*r,2); nlPx(g,NL.sea,x0-r+3,h,max(0,2*r-6),3);
  for(i=0;i<(p.lite?3:10);i++){
    var q=x0+sin(i*2.3)*r*.9+sin(t*3+i)*2;
    nlPx(g,i%2?NL.o:'#ffdd92',q,h+2+i%5,2+i%6,1);
  }
  for(i=p.big?2:0;i>=0;i--){
    nlSail(g,x+PORT[i]*s,h+6*(1-open)+(i===2?-3:0),s,1+open*(2+sin(t*5+i)),i!==0);
  }
  g.globalAlpha=1;
} });
kind('nl_line',{ L:0, ink:true, draw:function(g,p,f,time,V,x,y){
  var t=sg(p.t,0,.23);
  for(var i=0;i<3;i++) {
    var a=TRI[i], b=TRI[(i+1)%3];
    for(var j=0;j<24*t;j++){
      var u=j/24;
      nlPx(g,j%4?NL.o:NL.hot,x+16*(a[0]+(b[0]-a[0])*u),y+16*(a[1]+(b[1]-a[1])*u),2,2);
    }
  }
} });
// 포구부터 따라온 불꼬리. 금이 간 포탄은 떨어질수록 커진다.
kind('nl_ball',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var u=sg(V.gclk,p.start,p.land), v, i, dx=x-p.ax, dy=y-p.ay;
  var H=p.flower?21:12, R=(p.flower?10:6), n=p.lite?6:12;
  for(i=n;i>=0;i--){
    v=u-.36*i/n; if(v<0) continue;
    var X1=p.ax+v*dx, Y1=p.ay+v*dy-4*H*v*(1-v);
    var w=Math.round((2+v*R)*(1-.83*i/n));
    var side=Math.ceil(w*.58);
    nlPx(g,i>n/2?NL.red:NL.o,X1-side,Y1-w,side*2,w*2);
    nlPx(g,i>n/2?NL.red:NL.o,X1-w,Y1-side,w*2,side*2);
    nlPx(g,i>n/2?NL.o:NL.y,X1-side,Y1-side,side*2,side*2);
    if(!p.lite && i%2) nlPx(g,NL.y,X1-w-1,Y1-w-2,2,2);
  }
  var r=Math.max(2,w-1);
  for(i=-r;i<=r;i++){
    var a=Math.round(Math.sqrt((r+.25)*(r+.25)-i*i)), k=Math.round(sin(i*.7+u*5)*r*.4);
    nlPx(g,NL.hot,X1-a,Y1+i,2*a+1,2);
    if(a>1){
      nlPx(g,NL.ink,X1-a+1,Y1+i,2*a-1,2);
      nlPx(g,i>0?NL.red:'#7b3240',X1-a+1,Y1+i,a-1,2);
      nlPx(g,i===0?NL.hot:NL.o,X1+k,Y1+i,i===0?a-k:1,2);
    }
  }
} });
// 맞은 박자에만 그린다. 큰 불꽃은 겉꽃잎이 펴진 뒤 안쪽 꽃잎이 따라 핀다.
var PETAL_WIDTH=[2,4,5,7,8,10,11,12,13,13,12,10,7,4];
kind('nl_bloom',{ L:1, ink:true, draw:function(g,p,f,time,V,x,y){
  var u=X.ease(sg(f,0,p.flower ? .21 : .31)), fade=1-sg(f,.4,1), n=p.flower?9:7, R=p.flower?54:p.fin?33:23;
  for(var i=0;i<n;i++){
    var a=2*PI*i/n-PI/2, dx=cos(a), dy=sin(a), v=u*R;
    if(p.ground) {
      put(g,x,y,1,.69,a,function(){
        g.globalAlpha=fade;
        var edge=PETAL_WIDTH;
        for(var j=0;j<edge.length;j++){
          var w=max(1,Math.round(edge[j]*u)), pos=j*v/edge.length;
          nlPx(g,NL.red,pos,-w,5,2*w);
          if(j<13) nlPx(g,NL.o,pos,1-w,5,2*w-2);
          if(j<11) nlPx(g,NL.y,pos,3-w,5,max(0,2*w-6));
          if(j<9) nlPx(g,NL.hot,pos,-1,5,2);
          if(!p.lite&&j>6&&j<12) nlPx(g,NL.y,pos,1-w,4,1);
        }
      });
      continue;
    }
    g.globalAlpha=fade;
    var r=p.flower?X.ease(sg(f,.05,.42))*R*.46:v;
    if(!p.flower) {
      var h0=y-5*sin(PI*f);
      for(var m=0;m<4;m++){
        var dist=r*(.6+.14*m);
        nlPx(g,m===0?NL.hot:m<3?NL.y:NL.o,x+dx*dist-2,h0+dy*dist*.62-2,5-m,4-m);
      }
    }
    for(var k=0;k<5;k++){
      var d=r*(.22+k*.18), b=a+(p.flower?PI/n:.08);
      nlPx(g,k<2?NL.hot:k===2?NL.y:NL.o,x+cos(b)*d-2,y+sin(b)*d*.73-2,5-k,6-k);
    }
    if(!p.lite) nlPx(g,NL.y,x+dx*(v+8*f),y+dy*v*.7-12*sin(f*PI),2,2);
  }
  if(p.ground) { g.globalAlpha=1; return; }
  g.globalAlpha=1-sg(f,.06,.48);
  var z=max(1,Math.round((p.flower?10:6)*(1-f)));
  for(var h=0;h<=z;h+=2){
    var w=1+Math.round(1.5*z*(1-h/z)*(1-h/z));
    nlPx(g,h?NL.y:NL.hot,x-w,y-h,2*w,2*h+2);
    nlPx(g,NL.hot,x-w+1,y-h+1,2*w-2,2*h);
  }
  g.globalAlpha=1;
} });
// 불덩이가 떨어질 자리 (바닥): 신호 화살이 오르는 동안 둘레가 주황빛으로 켜져 범위를 보여 준다. 끝난 뒤에는 그을린 땅에 붉은 금이 빛나고 잔불이 타다 천천히 꺼진다
kind('nl_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = min(1, t * 6) * u01((p.dur - t) / 1.2), k = G.back(u01(t / 0.35)), z = u01((t - p.go) / 0.3), R = 44, i, q, tt = G.t(V, time);
  g.save(); g.globalAlpha *= a;
  G.ring(g, x, y + 5, R * k, NL.o, 0.8 * (1 - z), { w: 1.8 }); G.ring(g, x, y + 5, R * 0.55 * k, NL.y, 0.4 * (1 - z), { w: 1, core: false }); G.glow(g, x, y + 5, R * 1.2, NL.o, 0.22 * (1 - z), 0.5);
  if (z > 0) { G.soft(g, x, y + 5, R * 1.7, '#2a1410', 0.85 * z, 0.6); G.soft(g, x, y + 5, R * 1.15, '#0e0806', 0.85 * z, 0.6); G.crack(g, x, y, p.big ? 42 : 32, 6, z, NL.o);
    q = u01((p.dur - t - 0.4) / 1.6); for (i = 0; i < (V.lite ? 2 : 4); i++) G.fire(g, x + cos(i * 1.7 + 0.5) * R * 0.55, y + 8 + sin(i * 1.7 + 0.5) * R * 0.3, 12, (10 + 8 * hs(i, 3)) * q, tt + i, i + 2, z * q);
    if (!V.lite) G.embers(g, x, y + 8, R * 1.8, 44, tt, 4, NL.y, 9, z); }
  g.restore(); g.globalAlpha = 1;
} });
// 불덩이가 터지는 순간: 불꽃이 솟고 고리가 퍼진다. 마지막 하나는 화면 위 끝을 넘는 불기둥이 서고, 하늘 가장자리가 노을빛으로 붉어졌다 천천히 식는다
kind('nl_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / (p.fin ? 0.6 : 0.34)), k = out(e), tt = G.t(V, time), H, fade, top, w, i, gr;
  if (p.fin) { fade = 1 - u01((t - 0.25) / (p.dur - 0.25)); H = p.big ? y - V.cam.y + 40 : 96; w = (p.big ? 40 : 26) * (0.5 + 0.5 * out(t * 5)) * (0.4 + 0.6 * fade);
    G.pillar(g, x, y + 6, w * 1.5, H, '#ff4a1c', fade * 0.5); G.pillar(g, x, y + 6, w, H, NL.y, fade * 0.9); G.fire(g, x, y + 8, w * 1.5, H * 0.5 * fade, tt * 1.6, 3, fade * 0.6); if (!V.lite) G.embers(g, x, y, w * 2.4, H, tt * 2.2, 8, NL.hot, 12, fade);
    top = V.cam.y + 58 / (V.k || 2); g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createLinearGradient(0, top, 0, top + 70); gr.addColorStop(0, 'rgba(255,96,35,0.55)'); gr.addColorStop(0.4, 'rgba(255,191,56,0.22)'); gr.addColorStop(1, 'rgba(255,96,35,0)'); g.fillStyle = gr; g.globalAlpha *= fade * min(1, t * 6); g.fillRect(V.cam.x - 4, top, V.W / (V.k || 2) + 8, 70); g.restore(); }
  if (e < 1) { G.hit(g, x, y - 4, p.fin ? 34 : 22, e, NL.o, p.i + 2); G.fire(g, x, y + 7, p.fin ? 44 : 28, (p.fin ? 46 : 30) * (1 - e), tt, p.i, 1 - e); G.ring(g, x, y + 6, 10 + (p.fin ? 100 : 44) * k, NL.y, (1 - e) * (1 - e), { w: (p.fin ? 6 : 3) * (1 - e) + 1 }); if (p.fin) G.ring(g, x, y + 6, 8 + 62 * k, W, (1 - e) * (1 - e) * 0.8, { w: 2 });
    G.debris(g, x, y + 2, e, p.i + 4, '#6a3a2a', { n: V.lite ? 3 : p.fin ? 9 : 5, r: p.fin ? 52 : 28, h: p.fin ? 30 : 18, s: 3 }); }
  g.globalAlpha = 1;
} });
// 우리 싸움배의 검은 그림자: 높은 누각과 돛 둘 (오른쪽을 본다. 한 번 구워 둔다)
function nlHull() { return b0.bake('nlHull', 240, 200, function (q) { var i; q.lineJoin = 'round'; function P2(A, c, l) { q.beginPath(); A.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.fillStyle = c; q.fill(); if (l) { q.lineWidth = 2; q.strokeStyle = l; q.stroke(); } } [[74, 30], [148, 14]].forEach(function (o, k) { q.fillStyle = '#1c0c14'; q.fillRect(o[0] - 3, o[1] - 10, 6, 130 - o[1]); var gr = q.createLinearGradient(o[0] - 30, 0, o[0] + 34, 0); gr.addColorStop(0, '#5c1c28'); gr.addColorStop(1, '#d8582c'); P2([[o[0] - 30, o[1]], [o[0] + 32, o[1] + 5], [o[0] + 30, o[1] + 78], [o[0] - 30, o[1] + 76]], gr, '#ffb060'); q.strokeStyle = '#3c101c'; q.lineWidth = 2.4; for (i = 1; i < 6; i++) { q.beginPath(); q.moveTo(o[0] - 30, o[1] + i * 13); q.lineTo(o[0] + 31, o[1] + 3 + i * 13); q.stroke(); } }); P2([[88, 92], [134, 92], [138, 126], [84, 126]], '#2c1420', '#ff9c50'); P2([[80, 94], [110, 80], [142, 94]], '#1c0c14', '#ff9c50'); P2([[18, 122], [216, 118], [206, 168], [186, 180], [52, 180], [30, 166]], '#1c0c14', '#ff9c50'); q.fillStyle = '#3c1c24'; q.fillRect(30, 130, 176, 8); for (i = 0; i < 8; i++) { q.fillStyle = '#0c0408'; q.fillRect(38 + i * 20, 144, 13, 11); q.fillStyle = '#ffd070'; q.fillRect(41 + i * 20, 146, 7, 6); q.strokeStyle = '#2c1420'; q.lineWidth = 3; q.beginPath(); q.moveTo(44 + i * 20, 160); q.lineTo(36 + i * 20, 194); q.stroke(); } }); }
// 남는 자리: 불타는 저녁 바다. 뒤로 싸움배 세 척이 늘어서고 물 위에 노을이 부서진다
kind('a2nl_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = nlHull(); if (!G || !im) return; var el = f * p.dur, S = b0.scr(V), a = u01(el / 0.25) * (1 - u01((el - p.dur + 1.4) / 1.4)), t = V.calmN ? 0.3 : el, i, j, hz = y - 40, gr = g.createLinearGradient(0, S.y, 0, hz); g.save(); g.globalAlpha = a; gr.addColorStop(0, '#2c0c34'); gr.addColorStop(0.5, '#a82c30'); gr.addColorStop(1, '#ffb848'); g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, hz - S.y + 5); gr = g.createLinearGradient(0, hz, 0, S.y + S.h); gr.addColorStop(0, '#d8642c'); gr.addColorStop(0.16, '#7c2c3c'); gr.addColorStop(0.5, '#3c1c40'); gr.addColorStop(1, '#180c28'); g.fillStyle = gr; g.fillRect(S.x - 4, hz, S.w + 8, S.y + S.h - hz + 4); G.glow(g, x, hz - 4, 74, '#ffe080', 0.9); disc(g, '#fff0b0', x, hz - 3, 21); b0.seam(g, S, hz, '#e07840', a * 0.8, t); g.globalAlpha = a; g.imageSmoothingEnabled = true;
  for (i = 0; i < 3; i++) { var px = S.x + S.w * (0.14 + i * 0.37), sc = 0.38 + 0.05 * (i % 2), by = hz + 9 + (i % 2) * 6 + sin(t * 1.5 + i) * 1.2; g.save(); g.translate(px, by); g.rotate(sin(t * 1.3 + i) * 0.02); g.scale(p.s * sc, sc); g.drawImage(im, -120, -180); g.restore(); }
  for (j = 0; j < 42; j++) { var d = Math.pow(hs(j, 3), 1.5), yy = hz + 12 + d * (S.y + S.h - hz - 12), w = 7 + 20 * d, px2 = S.x + ((hs(j, 5) * S.w * 1.2 + t * (7 + 13 * d) * (j % 2 ? 1 : -1)) % (S.w * 1.2) + S.w * 1.2) % (S.w * 1.2) - S.w * 0.1, cn = 1 - min(1, Math.abs(px2 - x) / 80); g.globalAlpha = a * (0.25 + 0.5 * cn) * (0.6 + 0.4 * sin(t * 4 + j)); bf(g, cn > 0.45 ? '#ffd070' : '#c85c50', [[px2 - w, yy], [px2, yy - 1.3], [px2 + w, yy]], function (v) { return 1.3 * sin(PI * v) + 0.1; }); } b0.edge(g, S, a); g.restore();
} });
// 끝내기: 배들이 차례로 포를 쏜다. 포구마다 불꽃과 연기가 터지고, 둘레 바다에 물기둥이 우르르 솟는다
kind('a2nl_salvo', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), hz = y - 40, i, j, n = V.lite ? 7 : p.big ? 20 : 15; g.save(); for (i = 0; i < n; i++) { var k = i % 3, T = 0.3 + i * (1.35 / n), mx = S.x + S.w * (0.14 + k * 0.37) + (hs(i, 3) - 0.5) * 46, my = hz + 3 + (k % 2) * 5, m = (el - T) / 0.5, b = i * 2.4 + 0.6, r = 62 + 24 * hs(i, 5), ex = x + cos(b) * r, ey = y + 9 + max(-16, sin(b) * r * 0.57), D = 0.4, u = (el - T) / D; if (m > 0 && m < 1) { g.globalAlpha = 1; if (m < 0.35) { G.flare(g, mx, my, 21 * (1 - m), NL.hot, 1, 0); G.glow(g, mx, my, 19, NL.o, 1 - m); } for (j = 0; j < 4; j++) { var q = G.out(m); g.globalAlpha = 0.6 * (1 - m); disc(g, j % 2 ? '#e8b080' : '#8c5458', mx + p.s * (5 + 9 * j * q), my - 9 * q * hs(i, j) - 2, 3 + 5 * q, 2.6 + 4 * q); } g.globalAlpha = 1; } if (u > 0 && u < 1) { var Q = []; for (j = 0; j < 6; j++) { var v = max(0, u - j * 0.05); Q.push([mx + (ex - mx) * v, my + (ey - my) * v - 62 * 4 * v * (1 - v) * 0.5]); } bf(g, NL.o, Q, function (v) { return 3.4 * (1 - v); }); bf(g, NL.hot, Q, function (v) { return 1.5 * (1 - v); }); disc(g, NL.ink, Q[0][0], Q[0][1], 3.4); disc(g, NL.hot, Q[0][0] - 0.8, Q[0][1] - 0.9, 1.4); } var af = (el - T - D) / 0.75; if (af > 0 && af < 1) { var hh = (34 + 22 * hs(i, 7)) * sin(PI * Math.pow(af, 0.55)), w = 7 + 5 * af; g.globalAlpha = min(1, (1 - af) * 2.2); if (p.big) [['#1c1038', 1.24, 1.05], ['#5c5498', 1, 1], ['#a8a0dc', 0.62, 0.95], ['#fff0d0', 0.24, 0.86]].forEach(function (c, ci) { var L2 = [], R2 = [], w3 = 6.5 * c[1] * (1 + 0.25 * af), h3 = hh * 1.2 * c[2]; for (j = 0; j <= 9; j++) { var v = j / 9, wd = w3 * (1.35 * Math.pow(1 - v, 2.2) + 0.5 + 0.75 * sin(PI * v) * v * (0.6 + af)) * (j === 9 ? 0.45 : 1), jg = (j % 2 ? 1.4 : -0.8) * (0.3 + v) * (ci < 3 ? 1 : 0.4); L2.push([ex - wd - jg + sin(v * 4 + i) * 1.4, ey + 2 - h3 * v]); R2.push([ex + wd + jg + sin(v * 4 + i) * 1.4, ey + 2 - h3 * v]); } poly(g, c[0], L2.concat(R2.reverse())); }); else { var bz = u01(af * 1.3); G.glow(g, ex, ey - 8, 34 * (1 - bz * 0.5), NL.o, (1 - bz)); [['#5c1408', 1.25], ['#e84818', 1], ['#ffb040', 0.66], ['#fff4c0', 0.34]].forEach(function (c) { for (j = 0; j < 5; j++) { var b6 = -PI / 2 + (j - 2) * 0.52, l6 = 27 * c[1] * (1 - bz) * G.out(af * 6) * (1 - 0.13 * Math.abs(j - 2)); bf(g, c[0], [[ex, ey + 2], [ex + cos(b6) * l6 * 0.6, ey + sin(b6) * l6 * 0.6], [ex + cos(b6 + 0.12) * l6, ey + sin(b6) * l6 * 1.1]], function (v) { return 7 * c[1] * (1 - bz) * (1 - v * 0.9); }); } }); for (j = 0; j < 7; j++) { var b7 = -PI * (j + 0.5) / 7, d7 = 30 * G.out(af), z7 = 2 + 2 * hs(i, j); disc(g, '#241408', ex + cos(b7) * d7, ey + sin(b7) * d7 * 1.3 + 46 * af * af, z7 + 0.8); disc(g, '#8c5c34', ex + cos(b7) * d7, ey + sin(b7) * d7 * 1.3 + 46 * af * af, z7); } } G.ring(g, ex, ey, 5 + 24 * af, '#ffd8a8', 1 - af, { w: 2, sq: 0.55 }); for (j = 0; j < 6; j++) { var vx = (hs(i, j + 9) - 0.5) * 46; disc(g, j % 2 ? '#fff0d0' : '#ffb888', ex + vx * af, ey - hh * 0.5 - 52 * af * (1 - af) * 2 * hs(i, j + 2) + 20 * af * af, 1.7); } } } g.restore(); g.globalAlpha = 1;
} });
kind('a2nl_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기본기의 남는 자리: 포탄이 떨어진 곳마다 그을린 구덩이와 작은 불이 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), t = V.calmN ? 0.3 : G.t(V, time), i, j, n = 15; g.save(); g.globalAlpha = a; for (i = 0; i < n; i++) { var T = 0.3 + i * (1.35 / n) + 0.4, b = i * 2.4 + 0.6, r = 62 + 24 * hs(i, 5), ex = x + cos(b) * r, ey = y + 9 + max(-16, sin(b) * r * 0.57), k = G.back(u01((el - T) / 0.12)), hot = 1 - u01((el - T) / 2.4); if (k <= 0) continue; G.soft(g, ex, ey, 20 * k, '#140806', 0.95, 0.58); disc(g, '#140806', ex, ey, 9 * k, 5 * k); disc(g, '#3c1c10', ex, ey + 1, 6.6 * k, 3.4 * k); if (hot > 0) { G.glow(g, ex, ey, 14, NL.o, 0.8 * hot, 0.6); for (j = 0; j < 3; j++) { var h = (9 + 5 * sin(t * 11 + i + j * 2)) * hot; bf(g, ['#e84818', '#ffb040', '#fff4c0'][j], [[ex + (j - 1) * 2.4, ey + 1], [ex + (j - 1) * 3 + sin(t * 9 + j + i) * 1.6, ey - h * (1 - j * 0.16)]], function (v) { return (3.4 - j * 0.7) * hot * (1 - v); }); } } } g.restore();
} });
two('nol', function(id,big,B){
  var end=B[B.length-1], S=big?TRI:[[0,0]];
  function cut(p){ if(p) p.t=p.dur; }
  function clear(c){ c.nlOff=true; c.nl.forEach(cut); }
  function stop(c){ c.nlEnd=true; clear(c); cut(c.zone0); }
  function add(c,k,p){
    p.lite=c.lite||c.calm;
    var q=c.fx(k,p); if(q) c.nl.push(q); return q;
  }
  reg(id,big,{ motion:big?'신호 화살 셋으로 함포 부르기':'하늘로 신호 화살 쏘아 올리기',
    cast:function(c){
      con(c);
      var start=c.V.gclk, s=c.s0, x=c.cx, y=c.cy;
      c.nl=[]; c.balls=[];
      c.dim(end + (big ? 1.4 : 0.15)).castPose(NL.y).sfx('arrow'); K.G.buzz(c, 14);
      c.zone0=c.fx('nl_zone',{ x:x,y:y,big:big,go:end,dur:end+2.8 });
      c.fx('sk2_say',{ x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:big?'수평선을 봐!':'길을 밝혀라!',s:s,c:[NL.ink,NL.hot,NL.ink],dur:.8 });
      S.forEach(function(q,i){
        add(c,'nl_signal',{ x:x+q[0],y:y+q[1],s:s,ax:c.ux*16+8,ay:c.uy*16+8,h:big?[36,46,22][i]:34,start:start,go:B[0],dur:B[0]+.3 });
      });
      B.slice(1).forEach(function(t,i){
        var flower=big&&i===3, q=big&&!flower?TRI[i]:[0,0], go=flower ? .52 : .4;
        c.at(t-go,function(){
          if(c.nlOff||c.i>i) return;
          c.sfx('fallWhistle');
          c.balls[i]=add(c,'nl_ball',{ x:x+q[0],y:y+q[1],ax:x*16+8+s*(PORT[big&&!flower?i:0]+6),ay:y*16+8+SEA_Y+(big&&i===2?-3:0),
            flower:flower,start:start+t-go,land:start+t,dur:go+.3 });
        });
      });
    },
    cancel:stop,
    beat:function(c,i,L){
      if(!i){
        c.nl.forEach(cut);
        c.sfx('mar_cry').sfx('emberPop').shake(.14).stop(.02).light(c.cx,c.cy,30,NL.y,.6,.5); K.G.buzz(c, 24);
        add(c,'nl_ship',{ x:c.cx,y:c.cy,s:c.s0,big:big,dur:end-B[0]+.16 });
        if(big) add(c,'nl_line',{ x:c.cx,y:c.cy,dur:end-B[0]+.2 });
        c.fires=S.map(function(q){
          return add(c,'nl_beacon',{ x:c.cx+q[0],y:c.cy+q[1],s:c.s0,dur:end-B[0]+.25 });
        });
      } else {
        var q=big&&!L?TRI[i-1]:[0,0], x=c.cx+q[0], y=c.cy+q[1];
        cut(c.balls[i-1]);
        if(big) cut(c.fires[i-1]);
        if(L) { clear(c); if (!big) add(c,'a2nl_scorch',{ x:x,y:y,dur:4.4 }); if (big) add(c,'a2nl_sea',{ x:x,y:y,s:c.s0,dur:3.8 }); add(c,'a2nl_salvo',{ x:x,y:y,s:c.s0,big:big,dur:3.1 }); c.nlEnd=false; [.35,.65,.95,1.25].forEach(function(t){ c.at(t,function(){ if(c.nlEnd) return; c.sfx('boom').shake(.1); K.G.buzz(c, 18); }); }); }
        c.fx('nl_blast',{ x:x,y:y,i:i,fin:L,big:big,dur:L?(big?2:1.6):.36 }); K.G.buzz(c, L?[80,40,150]:28);
        c.boom('boom').shake(L ? (big ? .48 : .38) : .26).stop(L ? .09 : .03).light(x,y,L?54:42,NL.o,.7,L?.6:.3);
        if(big&&L) add(c,'nl_bloom',{ x:x,y:y,L:0,ground:true,flower:true,dur:.72 });
        add(c,'nl_bloom',{ x:x,y:y,flower:big&&L,fin:L,dur:L ? (big ? .72 : .5) : .29 });
        if(L) {
          if(!c.calm) c.flash(W,.1).wash(NL.o,.09,.6);
          c.at(.2,function(){ c.shake(big?.22:.16); }); c.at(.42,function(){ c.shake(.1); }); c.at(.66,function(){ c.shake(.05); });
        }
      }
      c.hits(function(x,y){ bits(c,x,y,[NL.y,NL.o,NL.ink],c.lite||c.calm?1:i?3:2); },6);
    }
  });
});
})();
