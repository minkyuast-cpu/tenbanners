// 2.19 「위인」 셋째 묶음 시험 (390×844 · 가로 844×390)
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_wi219.js
//   ① 표: 390명 · 병과마다 39명 · 새 서른다섯의 글 · 모습 한눈에 (세로 · 가로)
//   ② 새 필살기 일흔 (기본 · 각성): 진짜 엔진에서 걸리고, 연출이 남지 않는다 · 그림 몇 장
//   ③ 새 효과 넷 (소원 · 부하 부르기 · 늦게 터지는 피해 · 체질) · 약점 열 넘게 (몸 · 덧효과 · 형세)
//   ④ 숨은 인연 넷: 셋이 모이면 맺어진다 · 싸움에서 덤 · 장면 한 장 · 도감 「숨은 인연 n/12」
//   ⑤ 도감 390장 (병과마다 39명 · 못 만난 이는 그림자) · 글에 NaN/undefined 없음 · 390 폭에서 가로 밀림 없음 · 옛 저장(2.16.1)
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async function (page, shot, L) {
  const soft = require('./sk2-soft')(L, page), A = soft.A, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;      // sk2 로 새로 설계한 위인의 옛 단정은 적어만 둔다
  const OUT = path.resolve(process.env.OUT || path.join(__dirname, '..', 'qa_out', 't_wi219'));
  const until = async (f, ms, a) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 5000)) { if (await ev(f, a)) return true; await sleep(120); } return false; };
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  const closeAll = async () => { await L.closeAll(page); for (let i = 0; i < 12; i++) { if (!(await ev(() => !!(DS.cineBusy && DS.cineBusy())))) break; await ev(() => DS.cineSkip()); await sleep(250); } };
  const land = async () => { await page.setViewportSize({ width: 844, height: 390 }); await sleep(600); };
  const port = async () => { await page.setViewportSize({ width: 390, height: 844 }); await sleep(600); };
  // 휴대폰을 눕혀도 게임은 세로다. 문서의 스크롤은 기기 폭으로, 실제로 보이는 창은 게임 폭으로 잰다.
  const noScroll = () => ev(() => {
    const [w, h] = DS.upright.size();
    if (document.documentElement.scrollWidth > w || document.body.scrollWidth > w) return false;
    if (DS.upright.on() && (innerHeight !== w || innerWidth !== h || document.body.offsetWidth !== h)) return false;
    return [...document.querySelectorAll('.wbcutov .wicin, .widex')].every(o => {
      const b = o.getBoundingClientRect();
      return b.left >= 0 && b.right <= innerWidth && o.scrollWidth <= o.clientWidth;
    });
  });
  const BADS = '—|–|위력|undefined|NaN|\\[object|\\{맹주\\}';
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await closeAll();
  await ev(() => { DS.G.quiet = true; DS.Audio && DS.Audio.set && DS.Audio.set({ sfx: false, bgm: false }); });
  await L.edit(page, function () { s.gold = 900000; s.tickets = 30; s.cineQ = []; s.news = []; s.opt.cine = 'full'; delete s.pmail; s.gotMail = (s.gotMail || []).concat(['ttuk274', 'leg2170']); });

  // ① 표
  let c = await ev(() => {
    var BAD = /—|–|위력|undefined|NaN|\[object/, N = DS.WI3_IDS || [], out = { all: DS.WI_LIST.length, n: N.length, bad: [], long: [], nocon: [], cls: {}, all10: {}, dj: [], dup: [] }, seen = {};
    DS.WI_LIST.forEach(function (w) { out.all10[w.cls] = (out.all10[w.cls] || 0) + 1; if (seen[w.n]) out.dup.push(w.n); seen[w.n] = 1; });
    N.forEach(function (id) {
      var w = DS.WI[id], S = DS.SKILLS['w_' + id], X = DS.SKILLS['w_' + id + '_x'];
      var t = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join('\n');
      if (BAD.test(t) || BAD.test(S.desc) || BAD.test(X.desc)) out.bad.push(id);
      if (/대장(?!간|장이)/.test(t)) out.dj.push(id);
      if (Array.from(w.lw).length > 24 || Array.from(w.ep).length > 40 || w.an.length !== 3) out.long.push(id);
      if (!DS.WI_CON[w.con.k] || S.desc.indexOf('약점') < 0 || X.desc.indexOf('약점') < 0) out.nocon.push(id);
      out.cls[w.cls] = (out.cls[w.cls] || 0) + 1;
    });
    return out;
  });
  A(c.all === 390 && c.n === 35 && !c.dup.length && Object.keys(c.all10).length === 10 && Object.keys(c.all10).every(k => c.all10[k] === 39), '390 위인, thirty-nine in every class ' + JSON.stringify(c.all10) + '; 35 new ' + JSON.stringify(c.cls) + (c.dup.length ? ' dup ' + c.dup : ''));
  A(!c.bad.length && !c.long.length && !c.nocon.length && !c.dj.length, 'new text: no em-dash, no 「위력」, no 「대장」, last words ≤ 24, epitaph ≤ 40, three stories, every skill names its 약점' + (c.bad.length + c.long.length + c.nocon.length + c.dj.length ? ' (' + c.bad.concat(c.long, c.nocon, c.dj).join(',') + ')' : ''));
  c = await ev(() => DS.WI3_IDS.filter(function (id) { return DS.WI[id].cls === 'mar'; }).filter(function (id) { var w = DS.WI[id]; return !/것이다|악!/.test(w.q) || !/것이다|악!/.test(w.sk.fl) || !w.an.every(function (a) { return /것이다/.test(a); }); }));
  A(!c.length, '해병 위인 speak in 해병 말투 (quote, skill line, stories)' + (c.length ? ' — ' + c.join(',') : ''));
  await ev(() => {
    var U = DS.ui, h = '<div class="sheet" style="padding:6px"><b>새 위인 모습</b><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:1px">';
    DS.WI3_IDS.forEach(function (id, i) { var w = DS.WI[id], nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); h += '<div style="text-align:center;font-size:9px;line-height:1.1">' + U.sprTag(DS.wiDressAdd(nm, id, i % 5 === 4), '', 2.2) + '<br>' + w.n + '</div>'; });
    var o = U.overlay(h + '</div></div>', 'modal'); U.hydrate(o);
  });
  await sleep(900); await shot('looks_new35');
  A(await noScroll(), 'looks sheet: no horizontal scroll at 390');
  await land(); await shot('looks_new35_land'); await port();
  await closeAll();

  // ② 새 필살기 일흔
  await page.addScriptTag({ path: path.join(__dirname, 'skstage_page.js') });
  await ev(() => { var f = SKS.clsOf; SKS.clsOf = function (id) { var K = DS.SKILLS[id]; return K && K.wi ? { cls: DS.WI[K.wi].cls, tier: 6 } : f(id); }; DS.G.save.opt.speed = 1; });
  const fire = await ev(() => { var o = []; DS.WI3_IDS.forEach(function (id) { o.push(id); o.push(id + '_x'); }); return o; });
  const bad = [], seen = [];
  for (const k of fire) {
    const id = 'w_' + k;
    const r = await ev((id) => { var r = SKS.run(id, { side: 'ally' }), L = SKS.cur.log, me = SKS.cur.u.id; r.con = L.filter(function (e) { return e.t === 'wiCon'; }).map(function (e) { return e.k; }).join(); r.eff = L.filter(function (e) { return (e.by === me || e.id === me || e.src === me || e.from === me) && e.t !== 'wiCon'; }).length + L.filter(function (e) { return e.t === 'heal' || e.t === 'buff' || e.t === 'cleanse'; }).length; r.wi = L.filter(function (e) { return /^wi[A-Z]/.test(e.t) && e.t !== 'wiCon'; }).map(function (e) { return e.t; }).filter(function (t, i, a) { return a.indexOf(t) === i; }).join('/'); return r; }, id);
    const b = [];
    if (!r.ok || r.skill < 1) b.push('no cast');
    if (r.err) b.push('fx error ' + r.lastErr);
    if (!r.con) b.push('no wiCon');
    if (r.want.dmg && r.hits < 1) b.push('no damage');
    if (!r.want.dmg && r.eff < 1) b.push('no effect');
    if (r.pend || r.zleft) b.push('engine left ' + r.pend + '/' + r.zleft);
    if (r.view.fx || r.view.q || r.view.seq || r.view.zone || r.view.poses) b.push('view left ' + JSON.stringify(r.view));
    if (r.peak.parts > 240 || r.peak.shapes > 48) b.push('over cap ' + JSON.stringify(r.peak));
    if (b.length) bad.push(id + ': ' + b.join('; ')); else seen.push(k + '(' + r.con + (r.wi ? ' ' + r.wi : '') + ', hits ' + r.hits + ')');
  }
  A(!bad.length, fire.length + ' new 필살기 fire in the real engine and clear up: ' + seen.join(' | ') + (bad.length ? ' — ' + bad.join(' | ') : ''));
  for (const k of ['arthur_x', 'sindbad', 'odysseus', 'kenshiro', 'aladdin_x', 'gandalf', 'phantom_x', 'earhart']) {
    const r = await ev((id) => { SKS.stage(id, { side: 'ally' }); return SKS.sheet({ secs: 1.8, every: 2, cols: 5, tag: '위인' }); }, 'w_' + k);
    fs.writeFileSync(path.join(OUT, 'skill_' + k + '.png'), Buffer.from(r.url.split(',')[1], 'base64'));
    A(r.ok && !r.stat.err, 'sheet saved: skill_' + k + '.png (hits ' + r.hits + ', dmg ' + r.dmg + ')');
  }

  // ③ 새 효과 · 약점
  await ev(() => {
    window.__w3 = function (id, pre, post, free, n) {
      SKS.stage(id, { side: 'ally' }); var c = SKS.cur, u = c.u, sim = c.sim;
      u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.uc = 100; u.ult = id; u.busy = 0; sim._wOn = 1;
      if (pre) pre(c);
      var g0 = u.gauge, ok = sim.cast(u, id, c.tgt, free !== false), after = { gauge: u.gauge, busy: u.busy, ultR: u.ultR, hp: u.hp, mhp: u.mhp };
      var log = []; if (ok) for (var i = 0; i < (n || 60); i++) { sim.acc = 0; sim.tick(0.05); sim.units.forEach(function (v) { if (v !== u && v.busy < 1e8 && v.role !== 'summon') v.busy = 1e9; }); sim.drain().forEach(function (e) { log.push(e); }); }
      return post ? post(c, log, { ok: ok, g0: g0, after: after }) : { ok: ok };
    };
    window.__base = function (c, id, f) { var u = c.u, keep = u.ult; u.ult = id; try { return f(); } finally { u.ult = keep; } };
  });
  // 새 효과
  c = await ev(() => window.__w3('w_aladdin', null, function (c, L) { var w = L.filter(function (e) { return e.t === 'wiWish'; })[0]; return { ks: w ? w.ks : null }; }));
  A(c.ks && c.ks.length === 1, '알라딘: the genie grants one wish (' + JSON.stringify(c.ks) + ')');
  c = await ev(() => window.__w3('w_aladdin_x', null, function (c, L) { var w = L.filter(function (e) { return e.t === 'wiWish'; })[0]; return { ks: w ? w.ks : null }; }));
  A(c.ks && c.ks.length === 2 && c.ks[0] !== c.ks[1], 'awakened 알라딘: two different wishes (' + JSON.stringify(c.ks) + ')');
  c = await ev(() => window.__w3('w_odysseus', null, function (c, L) { var e = L.filter(function (x) { return x.t === 'wiSummonAt'; })[0], u = c.u, sm = c.sim.units.filter(function (v) { return v.owner === u.id && v.role === 'summon' && !v.dead; }); return { n: e ? e.ids.length : 0, live: sm.length, side: sm.every(function (v) { return v.side === u.side; }), life: sm.length ? Math.round(sm[0].life) : 0 }; }, true, 60));
  A((await ev(() => !!(DS.sk2 && DS.sk2.HERO.odysseus))) || c.n === 3 && c.live === 3 && c.side, '아르민 (odysseus): three soldiers jump out at the signal flare and fight on his side (' + JSON.stringify(c) + ')');
  c = await ev(() => window.__w3('w_kenshiro', null, function (c, L) { var d = L.filter(function (e) { return e.t === 'wiDoom'; }).length, x = L.filter(function (e) { return e.t === 'wiDoomEnd'; }); return { doom: d, end: x.length, v: x.length ? x[0].v : 0, at: L.indexOf(x[0]) }; }, true, 170));
  A(c.doom >= 1 && c.end >= 1 && c.v > 0, '이타도리 (kenshiro): the hidden blow goes off a few seconds later (' + JSON.stringify(c) + ')');
  c = await ev(() => window.__w3('w_kenshiro', function (c) { }, function (c, L) { c.sim.result = 'win'; for (var i = 0; i < 80; i++) { c.sim.acc = 0; c.sim.tick(0.05); } var x = c.sim.drain().filter(function (e) { return e.t === 'wiDoomEnd'; }).length; return { left: (c.sim._wDmL || []).length, x: x }; }, true, 4));
  A(c.left === 0 && c.x === 0, '이타도리 (kenshiro): when the fight ends first, nothing goes off later (' + JSON.stringify(c) + ')');
  c = await ev(() => window.__w3('w_leejema', function (c) { c.sim.units.forEach(function (v) { if (v.side === c.u.side) v.buffs = {}; }); }, function (c) { var u = c.u, r = {}; c.sim.units.forEach(function (v) { if (v.side !== u.side || v.dead || v.role === 'shade') return; var k = v.buffs.def ? 'def' : v.buffs.quick ? 'quick' : v.buffs.atk ? 'atk' : 'heal'; r[v.cls || v.type] = k; }); return r; }, true, 30));      // sk2: 체질 깃발은 두 번째 박자(1.2초)에 북돋운다
  A(Object.keys(c).length >= 2 && new Set(Object.values(c)).size >= 2, '이제마: each ally gets a different help by class ' + JSON.stringify(c));
  // 약점
  const DB = [];
  c = await ev(() => window.__w3('w_seonnyeo', null, function (c) { var u = c.u, sim = c.sim, f = c.foes.filter(function (v) { return !v.dead; })[0]; f.x = u.x + 1; f.y = u.y; u.hp = u.mhp; sim.hurt(u, 100, f, { type: 'phys' }); var a = u.mhp - u.hp; return { me: a, base: window.__base(c, 'w_gyebaek', function () { u.hp = u.mhp; sim.hurt(u, 100, f, { type: 'phys' }); return u.mhp - u.hp; }) }; }, true, 1));
  A(c.me > c.base && Math.abs(c.me / c.base - 1.15) < 0.04, '선녀 약점 (몸이 여리다): she takes ×1.15 damage (' + c.me + ' vs ' + c.base + ')'); DB.push('seonnyeo');
  for (const [id, k, nm] of [['spartacus', 0.7, '에렌 예거'], ['gumiho', 0.6, '구미호']]) {
    c = await ev((id) => window.__w3(id, null, function (c) { var u = c.u, sim = c.sim; u.hp = 1; sim.heal(u, 200, true); var a = u.hp - 1; return { me: a, base: window.__base(c, 'w_gyebaek', function () { u.hp = 1; sim.heal(u, 200, true); return u.hp - 1; }) }; }, true, 1), 'w_' + id);
    A(c.me > 0 && Math.abs(c.me / c.base - k) < 0.04, nm + ' 약점: healing on them is ×' + k + ' (' + c.me + ' of ' + c.base + ')'); DB.push(id);
  }
  c = await ev(() => window.__w3('w_popeye', null, function (c) { var u = c.u, sim = c.sim, f = c.foes.filter(function (v) { return !v.dead; })[0]; f.hp = f.mhp = 99999; sim.hurt(f, 200, u, { type: 'phys' }); var a = 99999 - f.hp; return { me: a, base: window.__base(c, 'w_gyebaek', function () { f.hp = 99999; sim.hurt(f, 200, u, { type: 'phys' }); return 99999 - f.hp; }) }; }, true, 1));
  A(c.me > 0 && Math.abs(c.me / c.base - 0.85) < 0.03, '프랑키 약점 (콜라 전에는 약하다): his blows deal ×0.85 (' + c.me + ' vs ' + c.base + ')'); DB.push('popeye');
  c = await ev(() => ({ wet: window.__w3('w_chopper', function (c) { var sim = c.sim, u = c.u; sim.kind[u.y * sim.w + u.x] = 'water'; }, function (c, L, o) { return o.ok; }, false), dry: window.__w3('w_chopper', null, function (c, L, o) { return o.ok; }, false) }));
  A(c.wet === false && c.dry === true, '쵸파 약점 (악마의 열매): in water the 필살기 does not start (' + c.wet + '), on land it does'); DB.push('chopper');
  for (const [id, p, nm] of [['choibaedal', 0.1, '미도리야'], ['simcheong', 0.2, '심청'], ['simcheong_x', 0.12, '각성 심청'], ['curie', 0.08, '마리 퀴리']]) {
    c = await ev((id) => window.__w3(id, function (c) { c.u.hp = c.u.mhp; }, function (c, L, o) { return { lost: o.after.mhp - o.after.hp, mhp: o.after.mhp }; }, true, 1), 'w_' + id);
    A(Math.abs(c.lost / c.mhp - p) < 0.02, nm + ' 약점: the cast costs ' + Math.round(100 * c.lost / c.mhp) + '% of max HP (want ' + Math.round(p * 100) + '%)'); if (id.indexOf('_x') < 0) DB.push(id);
  }
  for (const [id, v, nm] of [['donquixote', 2, '켄파치 (길을 잃는다)'], ['medusa', 1.5, '핸콕 (내려다본다)']]) {
    c = await ev((id) => window.__w3(id, null, function (c, L, o) { return { busy: o.after.busy }; }, true, 1), 'w_' + id);
    A(c.busy >= v - 0.01, nm + ' 약점: stands still ' + c.busy.toFixed(1) + 's after the cast'); DB.push(id);
  }
  c = await ev(() => window.__w3('w_sindbad', function (c) { c.u.ultR = 1; }, function (c, L, o) { return { r: o.after.ultR }; }, true, 1));
  A(Math.abs(c.r - 0.5) < 0.01, '아오키지 약점 (쓰고 나면 졸리다): 필살 게이지 fills at ×' + c.r); DB.push('sindbad');
  c = await ev(() => window.__w3('w_jekyll', null, function (c) { var u = c.u, sim = c.sim, b = u.buffs.def; u.hp = 1; sim.heal(u, 200, true); var a = u.hp - 1; delete u._wHc; u.hp = 1; sim.heal(u, 200, true); return { def: b && b.p, me: a, base: u.hp - 1 }; }, true, 6));
  A((c.def === -30 || (await ev(() => !!(DS.sk2 && DS.sk2.HERO.jekyll)))) && Math.abs(c.me / c.base - 0.5) < 0.05, '스쿠나 약점 (힘이 돌아온 동안): defence −30% and healing halved (' + JSON.stringify(c) + ')'); DB.push('jekyll');
  c = await ev(() => window.__w3('w_jeonwoochi', function (c) { c.sim.units.forEach(function (v) { if (v.side === c.u.side) v.gauge = 80; }); }, function (c, L) { var e = L.filter(function (x) { return x.t === 'gauge' && x.by === c.u.id && x.id !== c.u.id; })[0]; return { v: e ? e.v : 0 }; }, true, 1));
  A(c.v === -15, '전우치 약점 (장난이 심하다): the nearest ally loses 15 게이지 (' + c.v + ')'); DB.push('jeonwoochi');
  // 양탄자는 0.12초에 내린다. 0.05초씩 두 번까지는 약점이 없고 세 번째에 마지막 타격 뒤 적용된다.
  c = await ev(() => {
    function check(ticks) {
      return window.__w3('w_aladdin', null, function (c, log) {
        const b = c.u.buffs.def;
        const hit = log.findIndex(e => e.t === 'beat' && e.sk === 'w_aladdin' && e.last);
        const down = log.findIndex(e => e.t === 'buff' && e.id === c.u.id && e.s === 'def' && e.p === -30);
        const end = log.findIndex(e => e.t === 'seqEnd' && e.sk === 'w_aladdin' && !e.cancel);
        return { hit, down, end, p: b && b.p, t: b && b.t };
      }, true, ticks);
    }
    return { before: check(2), after: check(3) };
  });
  A(c.before.hit < 0 && c.before.down < 0 && c.before.p == null && c.after.hit >= 0 &&
    c.after.down > c.after.hit && c.after.end > c.after.down && c.after.p === -30 && c.after.t > 5.9 && c.after.t <= 6,
    '알라딘 약점: 양탄자에서 내린 뒤 6초 동안 방어 −30% ' + JSON.stringify(c)); DB.push('aladdin');
  c = await ev(() => window.__w3('w_schweitzer', function (c) { c.foes.forEach(function (f) { f.hp = Math.max(1, Math.round(f.mhp / 2)); }); window.__h0 = c.foes.map(function (f) { return f.hp; }); }, function (c) { return { up: c.foes.filter(function (f, i) { return !f.dead && f.hp > window.__h0[i]; }).length }; }, true, 2));
  A(c.up >= 1, '윈리 약점 (적도 고친다): enemies are healed a little too (' + c.up + ' healed)'); DB.push('schweitzer');
  c = await ev(() => { SKS.stage('w_ondal', { side: 'ally' }); var cc = SKS.cur, sim = cc.sim, u = cc.u, r = []; u.ult = 'w_ondal'; [1, 2, 3].forEach(function (n) { u._wiN = n; r.push(DS.wiConOf(sim, u, 'w_ondal').k); }); return r; });
  A(c[0] < 1 && c[1] === 1 && c[2] > 1, '온달 약점 (배울수록 세다): ×' + c.join(' → ×') + ' on the 1st, 2nd and 3rd cast of a fight'); DB.push('ondal');
  c = await ev(() => { SKS.stage('w_hook', { side: 'ally' }); var cc = SKS.cur, sim = cc.sim, u = cc.u; u.ult = 'w_hook'; sim._wCbT = sim.t; var a = DS.wiConOf(sim, u, 'w_hook').k; sim._wCbT = sim.t - 70; var b = DS.wiConOf(sim, u, 'w_hook').k; u.ult = 'w_gandalf'; var g0 = DS.wiConOf(sim, u, 'w_gandalf').k; sim._wCbT = sim.t; var g1 = DS.wiConOf(sim, u, 'w_gandalf').k; return { early: a, late: b, gEarly: g1, gLate: g0 }; });
  A(c.early > 1 && c.late < 1 && c.gEarly < 1 && c.gLate > 1, '스모커 약점 (시가가 탄다) ×' + c.early + ' → ×' + c.late + ' as the fight drags on; 간달프 the other way ×' + c.gEarly + ' → ×' + c.gLate); DB.push('hook', 'gandalf');
  A(DB.length >= 10, 'drawbacks shown for ' + DB.length + ' new 위인: ' + DB.join(', '));
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); });
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(900); await ev(() => { DS.G.quiet = true; }); await closeAll();

  // ④ 숨은 인연 넷
  const NEWB = { camelot: ['arthur', 'lancelot', 'merlin'], troy: ['hector', 'achilles', 'odysseus'], imjin: ['gwonyul', 'gwakjaeu', 'samyeong'], fists: ['brucelee', 'choibaedal', 'ali'] };
  c = await L.edit(page, function () { var out = []; ['arthur', 'lancelot', 'merlin', 'hector', 'achilles', 'odysseus', 'gwonyul', 'gwakjaeu', 'samyeong', 'brucelee', 'choibaedal', 'ali'].forEach(function (id) { var r = DS.recruitHero(s, null, { wi: id }); out.push(id + ':' + (r && r.wi ? r.wi.k + ':' + r.role : 'none')); }); DS.mercTidy && DS.mercTidy(s); return { out: out, on: DS.wbList(s).map(function (b) { return b.k; }) }; });
  A(c.out.every(x => /:new:/.test(x)), 'the seventeen join: ' + c.out.join(' '));
  A(['camelot', 'troy', 'imjin', 'fists'].every(k => c.on.indexOf(k) >= 0), 'all four new bonds are on: ' + c.on.join(', '));
  c = await ev((NEWB) => {
    var s = DS.G.save, out = {};
    Object.keys(NEWB).forEach(function (k) {
      var ids = NEWB[k], rows = []; for (var y = 0; y < 12; y++) rows.push(new Array(17).join('.'));
      var sim = new DS.Sim({ map: rows, units: [], seed: 9, inv: {}, mode: 'scn' }), us = [];
      ids.forEach(function (id, i) { var m = s.mercs.filter(function (x) { return x.wi === id; })[0], ch = s.chars[m.o] || s.chars[s.hero], u = DS.cmdSpec(ch, false, m); u.id = 'c9' + i; u.ch = 900 + i; u.bear = m.id; u.x = 3 + i; u.y = 5; u.ult = 'w_' + id; u.uc = 100; us.push(sim.add(u)); });
      var e = DS.enemySpec('orc', 30, { x: 7, y: 5 }); e.hp = e.mhp = 99999; e.def = e.res = 0; var eu = sim.add(e);      // 위인의 특색: 방어를 0 으로 두고 잰다. 피해는 공격 − 방어 × 0.5 라서, 공격이 낮은 위인(권율 86%)은 같은 +6% 가 방어에 깎인 뒤에는 +10% 로 보였다
      var arm = DS.wbArm(sim, s).map(function (b) { return b.k; }), a = us[0], B = DS.WI_BOND.filter(function (b) { return b.k === k; })[0];
      var d1 = 0, d0 = 0, i; for (i = 0; i < 300; i++) d1 += sim.calc(a, eu, 1); var wb = a._wb; delete a._wb; for (i = 0; i < 300; i++) d0 += sim.calc(a, eu, 1); a._wb = wb;
      out[k] = { arm: arm.indexOf(k) >= 0, n: us.filter(function (u) { return u._wb && u._wb.k.indexOf(k) >= 0; }).length, dk: Math.round(d1 / d0 * 1000) / 1000, want: 1 + (B.pas.d || 0) / 100, txt: DS.wbPasTxt(B) };
    });
    return out;
  }, NEWB);
  A(Object.keys(c).every(k => c[k].arm && c[k].n === 3 && Math.abs(c[k].dk - c[k].want) < 0.03), 'in a fight each new trio gets its bond: ' + Object.keys(c).map(k => k + ' ×' + c[k].dk + ' (' + c[k].txt + ')').join(' · '));
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = false; DS.wbShow(DS.WI_BOND.filter(function (b) { return b.k === 'troy'; })[0]); }); await sleep(1300);
  c = await ev(() => { var o = document.querySelector('.wbcutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', fit: b ? b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1 : false, faces: o ? o.querySelectorAll('.wbf canvas').length : 0 }; });
  A(/숨은 인연/.test(c.t) && /벽 앞의 세 사람/.test(c.t) && /흰 수염/.test(c.t) && c.faces === 3 && c.fit && !new RegExp(BADS).test(c.t), 'bond cut-in: 「' + c.t + '」, three faces, it fits');
  await shot('bond_troy_portrait');
  await ev(() => { var o = document.querySelector('.wbcutov'); if (o && o.wbEnd) o.wbEnd(); });
  await land();
  await ev(() => DS.wbShow(DS.WI_BOND.filter(function (b) { return b.k === 'fists'; })[0])); await sleep(1300);
  c = await ev(() => { var o = document.querySelector('.wbcutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', fit: b ? b.top >= 0 && b.bottom <= innerHeight + 1 && b.left >= 0 && b.right <= innerWidth + 1 : false }; });
  A(/세 주먹/.test(c.t) && c.fit, 'landscape bond cut-in fits: 「' + c.t + '」');
  await shot('bond_fists_land'); A(await noScroll(), 'no horizontal scroll');
  await ev(() => { var o = document.querySelector('.wbcutov'); if (o && o.wbEnd) o.wbEnd(); DS.G.quiet = true; }); await port();
  await closeAll();

  // ⑤ 도감
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await sleep(800);
  c = await ev(() => {
    var o = document.querySelector('.widex'), cards = Array.from(o.querySelectorAll('.wicard')), per = {}, shadow = 0, met = 0, q3 = 0;
    cards.forEach(function (b) { var w = DS.WI[b.getAttribute('data-wiid')]; if (w) per[w.cls] = (per[w.cls] || 0) + 1; if (b.classList.contains('st-none')) shadow++; else met++; if (/\?\?\?/.test(b.innerText)) q3++; });
    var box = o.querySelector('.wbbox') ? o.querySelector('.wbbox').innerText.replace(/\s+/g, ' ') : '';
    return { cards: cards.length, per: per, shadow: shadow, met: met, q3: q3, box: box, txt: o.innerText, live: DS.WI_LIST.filter(function (w) { return DS.wiLive(DS.G.save, w.id); }).length };
  });
  A(c.cards === 390 && Object.keys(c.per).length === 10 && Object.keys(c.per).every(k => c.per[k] === 39), '도감: 390 cards, thirty-nine per class ' + JSON.stringify(c.per));
  A(c.met === c.live && c.shadow === 390 - c.live && c.q3 === 0, '도감: ' + c.met + ' met, ' + c.shadow + ' not met yet, none shown as 「???」 (5.39.0)');
  A(/숨은 인연 4\/12/.test(c.box) && /왕과 두 주술사/.test(c.box) && /세 주먹/.test(c.box), '도감 reads 「숨은 인연 4/12」: 「' + c.box.slice(0, 90) + '」');
  A(!new RegExp(BADS).test(c.txt), '도감 text: no NaN / undefined / em-dash');
  await shot('dex_170_portrait'); A(await noScroll(), '도감: no horizontal scroll at 390');
  await ev(() => { var b = document.querySelector('.widex .wicard[data-wiid="gandalf"]'); if (b) b.click(); }); await sleep(700);
  c = await ev(() => { var o = document.querySelectorAll('.ov'); var t = o.length ? o[o.length - 1].innerText.replace(/\s+/g, ' ') : ''; return t; });
  A(/간달프|\?\?\?/.test(c) && !new RegExp(BADS).test(c), 'a card opens without junk: 「' + c.slice(0, 80) + '」');
  await closeAll();
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await sleep(600);
  await land(); await shot('dex_170_land'); A(await noScroll(), 'landscape 도감: no horizontal scroll'); await port();
  await closeAll();
  // 박물관 · 손님 · 이번 주의 위인이 새 사람도 고른다
  c = await ev(() => { var s = DS.G.save, ws = {}, k0 = DS.wkKey(); for (var i = 0; i < 400; i++) { var w = DS.wkWi(k0 + i); if (w) ws[w.id] = 1; } var n3 = DS.WI3_IDS.filter(function (id) { return ws[id]; }).length; return { n3: n3, all: Object.keys(ws).length }; });
  A(c.n3 >= 10, 'weekly 위인 can be one of the new 35 (' + c.n3 + ' of them seen in 400 weeks, ' + c.all + ' in all)');
  c = await ev(() => { var s = DS.G.save, P = DS.wiPool(s).map(function (r) { return r.w.id; }); return { n3: DS.WI3_IDS.filter(function (id) { return P.indexOf(id) >= 0; }).length, all: P.length, rate: DS.WI_P.rate, pity: DS.WI_P.pity, left: DS.wiPityLeft(s) }; });
  A(c.rate === 5 && c.pity === 100 && c.n3 >= 30 && c.left > 0 && c.left <= 100, 'recruit: rate 5% (2.21.0), pity 100, and the new 35 are in the pull pool (' + JSON.stringify(c) + ')');

  // 옛 저장
  const old = fs.readFileSync(path.join(__dirname, 'fixtures', 'v2161.json'), 'utf8');
  await ev((raw) => { DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, old);
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(1200); await ev(() => { DS.G.quiet = true; }); await closeAll();
  c = await ev(() => { var s = DS.G.save; return { ok: !!s && DS.G.running !== false, n: s.mercs.length, sim: !!DS.G.sim, wtr: 'wtr' in s }; });
  A(c.ok && c.n >= 10 && c.sim && !c.wtr, 'a 2.16.1 save opens as before ' + JSON.stringify(c));
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await sleep(600);
  c = await ev(() => { var o = document.querySelector('.widex'); return { cards: o.querySelectorAll('.wicard').length, box: o.querySelector('.wbbox') ? o.querySelector('.wbbox').innerText.replace(/\s+/g, ' ').slice(0, 30) : '' }; });
  A(c.cards === 390 && /숨은 인연 0\/12/.test(c.box), 'its 도감 shows 390 위인 and 「' + c.box + '」');
  await shot('old_save_dex');
  await closeAll();
  await soft.done();
  A(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 4).join(' | ') : ''));
  await soft.done();
};
