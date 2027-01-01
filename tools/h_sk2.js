// 필살기 대개편 (sk2) 의 규칙: 새로 설계한 영웅마다 갈래 · 두 벌 · 약점 문장 · 쉬운 말 · 소환수 · 효과가 엔진이 아는 것인가. node tools/h_sk2.js → PASS
//   세기는 tools/h_ultpow.js 가 본다 (옛 값의 0.9~1.12배)
'use strict';
const A = require('node:assert/strict'), D = require('./load')({ checkKinds: true }), K = D.sk2, FX = D.WI_FX2;
const CORE = ['dmg', 'heal', 'mend', 'buff', 'status', 'gauge', 'knock', 'pull', 'chain', 'blink', 'taunt', 'ward', 'cleanse', 'summon', 'aura', 'hazard', 'hold'];
const ids = Object.keys(K.HERO), arch = {}; let pets = 0;
for (const id of ids) {
  const H = K.HERO[id], w = D.WI[id]; A.ok(w, id + ' 는 위인이 아니다'); A.ok(K.ARCH[H.arch] || /^new:./.test(H.arch), id + ' 갈래'); arch[H.arch] = (arch[H.arch] || 0) + 1;
  for (const aw of [false, true]) {
    const sid = D.wiUlt(id, aw), S = D.SKILLS[sid], F = D.SKFX[sid];
    A.ok(S && S.ult && S.wi === id && S.sk2 === H.arch, sid + ' 기술'); A.ok(S.name && S.name.length <= 14, sid + ' 이름');
    A.ok(/ 약점: ./.test(S.desc), sid + ' 약점 문장'); A.ok(!/위력|—|–|대장(?!간|장이)/.test(S.desc + S.name), sid + ' 말'); A.ok(S.desc.length <= 210, sid + ' 설명이 길다 ' + S.desc.length);
    A.ok(['self', 'enemy', 'dir', 'tile', 'multi', 'ally'].includes(S.tg), sid + ' 겨눔 ' + S.tg);
    const last = S.beats ? S.beats.length - 1 : 0; if (S.beats) A.ok(S.beats.every((t, i) => t > 0 && (!i || t > S.beats[i - 1])) && S.beats[last] <= 3.2, sid + ' 박자');
    A.ok(CORE.includes(S.eff[0].t), sid + ' 첫 효과는 엔진의 것이어야 한다 (자동 전투가 그것으로 겨눈다)');
    for (const e of S.eff) { A.ok(CORE.includes(e.t) || FX[e.t], sid + ' 모르는 효과 ' + e.t); A.ok((e.b || 0) <= last, sid + ' 박자 밖의 효과'); if (e.pet) { A.ok(K.PET[e.pet], sid + ' 소환수 ' + e.pet); if (e.t !== 'wSwap') A.ok(e.dur > 0 && e.dur <= 30, sid + ' 소환 시간'); } }
    A.ok(F && F.own === 1 && F.guest === id && F.tier === (aw ? 5 : 4) && typeof F.cast === 'function' && typeof F.cancel === 'function', sid + ' 전용 그림'); A.ok(F.motion && F.motion.length <= 30, sid + ' 동작 이름');
  }
  const a = D.SKILLS[D.wiUlt(id, false)], b = D.SKILLS[D.wiUlt(id, true)]; A.notEqual(a.name, b.name, id + ' 각성 이름'); A.notEqual(JSON.stringify(a.eff), JSON.stringify(b.eff), id + ' 각성은 다른 기술이어야 한다');
}
for (const k in K.PET) { const P = K.PET[k]; pets++; A.ok(P.name && P.sprite && D.MERCS[P.base || 'm_sword'], k + ' 소환수의 이름 · 그림 · 바탕'); A.ok(!/위력|—|–/.test(P.name), k + ' 말'); }
// 안무에서 c.<이름> = … 으로 제 것을 둘 때 틀(Ctx)이 쓰는 칸과 겹치면 조용히 깨진다 (조각 셈이 NaN 이 되어 그 뒤의 조각이 꺼진다: 스네이프의 c.sn)
{ const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'src'), OWN = 'id V e S u v tier B qid lite calm pk pn sn dn gn t0 i ids ux uy ally on mine tiles cx cy dx dy dist ang cn'.split(' ');
  const re = new RegExp('\\bc2?\\.(' + OWN.join('|') + ')\\s*=[^=]', 'g'), hit = [];
  for (const f of fs.readdirSync(dir)) { if (!/^sk2_.+\.js$/.test(f) && f !== 'asura.js') continue; fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((l, i) => { const m = l.match(re); if (m) hit.push(f + ':' + (i + 1) + ' ' + m[0].trim()); }); }
  A.equal(hit.length, 0, '틀(Ctx)의 칸을 덮어쓴다: ' + hit.slice(0, 6).join(' · ')); }
console.log('PASS sk2 영웅 ' + ids.length + '명 · 소환수 ' + pets + '종 · 갈래 ' + JSON.stringify(arch));
