// 2.14.0 시험: 기술 맞물림과 싸움 알림 (390×844)
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_sk214.js
//   ① 규칙: 같은 상태는 센 쪽 · 긴 쪽이 남는다 · 작살(젖음) · 날개 바람(표식) · 생기 나눔(중독) · 기병 번개(젖음) · 용의 포효(화상) · 보스 예고 기술(중독 · 둔화)
//   ② 성격 필살기 여섯: 덧효과 · 윗길 · 제 연출 ③ 자동 전투: 풀어 줄 가주에게 등불 가호 · 젖은 적에게 작살
//   ④ 알림: 게이지 깎임 · 약점 · 한 줄로 모은 상태 글자 · 보호막 깨짐 · 안 밀림 · 가득 · 풀림 · 끊었다 · 끝내기
//   ⑤ 머리 위 상태 표시 · 곧 쓸 기술 표시 · 화면 밖 소리 없음 ⑥ 가볍게 · 움직임 줄이기 ⑦ 글 규칙
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', name: '맞물림' });
  await L.closeAll(page);
  await ev(() => { DS.G.save.opt.speed = 1; DS.G.save.opt.fxq = ''; DS.gfxOpt = Object.assign(DS.gfxOpt || {}, { calm: false }); DS.Audio.set({ sfx: false, bgm: false }); });
  // ── 무대 ──
  await ev(() => {
    var W = 17, H = 13, F = window.SK2 = {};
    F.rows = []; for (var y = 0; y < H; y++) F.rows.push(new Array(W + 1).join('.'));
    F.cmd = function (n, x, y, cls, Lv) {      // 맨몸 가주 (저장과 상관없이 병과 · 레벨만으로): 그 단까지 익힌 기술을 모두 든다
      var S = DS.G.save, h = JSON.parse(JSON.stringify(S.chars[S.hero])); h.id = 900 + n; h.cls = cls; h.down = false; S.chars[h.id] = h;      // 화면 아래 판(HUD)이 찾는 저장 속 사람
      Lv = Lv || 50; var ch = { cls: cls, L: Lv, id: 900 + n }, t = DS.tierOfL(Lv); DS.stdGear(ch, t); var st = DS.charStats(ch), C = DS.CLASSES[cls];
      return { id: 'c' + (900 + n), side: 'ally', role: 'cmd', cls: cls, name: C.name, L: Lv, tier: t, look: [cls, t], hp: st.hp * 10, mhp: st.hp * 10, mp: 999, mmp: 999, atk: st.atk, def: st.def, mag: st.mag, res: st.res,
        spd: st.spd, mv: C.mv, mt: C.mt, rng: st.rng, atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: C.tags || [], basic: C.basic || 1, skills: DS.charSkills(ch), crit: 0, enh: 0, hero: n === 1, x: x, y: y, auto: true, ch: h.id };
    };
    F.foe = function (x, y, o) { o = o || {}; var e = DS.enemySpec(o.type || 'goblin', 45, o.boss ? { x: x, y: y, boss: o.boss } : { x: x, y: y }); e.hp = e.mhp = e.mhp * (o.k || 40); e.aggro = true; if (o.hp) e.hp = o.hp; return e; };
    // o: { cls, L, foes: [[x,y,{…}]], pals: [[x,y,cls]] }
    F.stage = function (o) {
      o = o || {};
      var G = DS.G, units = [F.cmd(1, 6, 6, o.cls || 'inf', o.L)];
      (o.pals || []).forEach(function (p, i) { units.push(F.cmd(2 + i, p[0], p[1], p[2] || 'inf', o.L)); });
      (o.foes || [[7, 6]]).forEach(function (p) { units.push(F.foe(p[0], p[1], p[2])); });
      var sim = new DS.Sim({ map: F.rows, units: units, seed: 21, inv: {}, mode: 'scn' });
      sim.units.forEach(function (u) { u.busy = 1e9; u.gauge = 100; u.crit = 0; if (u.side === 'enemy') { u.aggro = true; u.face = -1; } });
      sim.combat = true; sim.hunt = true;
      G.pause = true; G.quiet = true; G.sim = sim;
      G.view.setScene(sim, { rows: F.rows, theme: 'meadow', seed: 5 }); G.view.trans = null; G.view.focus = null; G.view.sel = 'c901'; G.sel = 'c901';
      F.cur = { sim: sim, a: sim.byId.c901, foes: sim.units.filter(function (u) { return u.side === 'enemy'; }), pals: sim.units.filter(function (u) { return u.side === 'ally' && u.id !== 'c901'; }), log: [], texts: {} };
      F.frame(); sim.ev.length = 0; F.cur.log = []; F.cur.texts = {};
      return F.cur;
    };
    F.frame = function () {
      var c = F.cur, V = DS.G.view, evs = c.sim.drain(), i;
      for (i = 0; i < evs.length; i++) c.log.push(evs[i]);
      V.rLast = performance.now() - 50; var fz = DS.fxFreeze; DS.fxFreeze = false;
      try { V.frame(0.05, evs); } finally { DS.fxFreeze = fz; }
      for (i = 0; i < V.floats.length; i++) c.texts[V.floats[i].text] = 1;
    };
    F.step = function (n) { var c = F.cur; for (var i = 0; i < (n || 1); i++) { c.sim.acc = 0; c.sim.tick(0.05); c.sim.units.forEach(function (u) { if (u.busy < 1e8 && !u._free) u.busy = 1e9; }); F.frame(); } };
    F.cast = function (id, tgt, who) { var c = F.cur, u = who || c.a; u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.uc = 100; if (DS.SKILLS[id].ult) u.ult = id; u.busy = 0; var ok = c.sim.cast(u, id, tgt === undefined ? c.foes[0] : tgt, true); u.busy = 1e9; F.frame(); return ok; };
    F.dmg = function (by) { return F.cur.log.filter(function (e) { return e.t === 'hit' && e.by === (by || 'c901') && e.type !== 'burn' && e.type !== 'poison'; }).reduce(function (s, e) { return s + e.v; }, 0); };
    F.n = function (t) { return F.cur.log.filter(function (e) { return e.t === t; }).length; };
    F.stat = function () { return JSON.parse(JSON.stringify(DS.fb214.stat)); };
    // 기술 하나를 걸어 준 피해 합 (pre: 미리 건 상태)
    F.sum = function (cls, id, pre, Lv, foes) {
      var c = F.stage({ cls: cls, L: Lv || 50, foes: foes || [[9, 6]] });
      (pre || []).forEach(function (s) { c.foes.forEach(function (f) { c.sim.addStatus(f, s, 30, 2, null); }); });
      F.frame(); c.log = [];
      var K = DS.SKILLS[id], ok = F.cast(id, K.tg === 'self' ? null : K.tg === 'dir' ? { x: 7, y: 6 } : c.foes[0]); F.step(40);
      return { ok: ok, dmg: F.dmg(), weak: F.n('weak') };
    };
  });

  // ── ① 규칙 ──
  let r = await ev(() => {
    var c = SK2.stage({}), f = c.foes[0], s = c.sim, o = {};
    s.addStatus(f, 'mark', 13, 25, null); s.addStatus(f, 'mark', 10, 20, null); o.keep = [f.st.mark.p, f.st.mark.t];
    s.addStatus(f, 'mark', 20, 30, null); o.up = [f.st.mark.p, f.st.mark.t];
    s.addStatus(f, 'poison', 12, 3, null); f.st.poison.acc = 0.7; s.addStatus(f, 'poison', 4, 1, null); o.acc = f.st.poison.acc; o.pt = f.st.poison.t;
    var evs = s.drain().filter(function (e) { return e.t === 'status'; }); o.re = evs.map(function (e) { return e.re ? 1 : 0; }).join('');
    return o;
  });
  A(r.keep[0] === 25 && r.keep[1] === 13, 'a weaker, shorter mark does not replace a stronger one (stays +' + r.keep[0] + '%, ' + r.keep[1] + 's)');
  A(r.up[0] === 30 && r.up[1] === 20, 'a stronger, longer mark upgrades it (+' + r.up[0] + '%, ' + r.up[1] + 's)');
  A(r.acc === 0.7 && r.pt === 12 && r.re === '01101', 're-applying keeps the poison timer and its stored damage, and the event says it was a refresh (' + r.re + ')');

  r = await ev(() => ({ dry: SK2.sum('mar', 'mar_hook', [], 50, [[9, 6]]), wet: SK2.sum('mar', 'mar_hook', ['wet'], 50, [[9, 6]]) }));
  A(r.dry.ok && r.wet.dmg > r.dry.dmg * 1.3 && r.wet.dmg < r.dry.dmg * 1.5 && r.wet.weak === 1 && r.dry.weak === 0, 'mar_hook hits a wet enemy 1.4 times as hard (' + r.dry.dmg + ' → ' + r.wet.dmg + ')');
  r = await ev(() => ({ dry: SK2.sum('sha', 'sha_drain', [], 50, [[8, 6]]), psn: SK2.sum('sha', 'sha_drain', ['poison'], 50, [[8, 6]]), x0: SK2.sum('sha', 'xsha_drain', [], 95, [[8, 6]]), x1: SK2.sum('sha', 'xsha_drain', ['poison'], 95, [[8, 6]]) }));
  A(r.psn.dmg > r.dry.dmg * 1.18 && r.psn.dmg < r.dry.dmg * 1.32 && r.x1.dmg > r.x0.dmg * 1.18 && r.x1.weak === 3, 'sha_drain and xsha_drain cash in poison (' + r.dry.dmg + ' → ' + r.psn.dmg + ', ' + r.x0.dmg + ' → ' + r.x1.dmg + ')');
  r = await ev(() => {
    var c = SK2.stage({ cls: 'fly', foes: [[7, 6], [5, 6], [6, 5]] }); SK2.cast('fly_gale', null); SK2.step(12);
    var mk = c.foes.filter(function (f) { return f.st.mark && f.st.mark.p === 10; }).length, o = { mk: mk, n: c.foes.length };
    c.sim.addStatus(c.foes[0], 'mark', 12, 20, null); SK2.cast('fly_gale', null); SK2.step(12); o.keep = c.foes[0].st.mark ? c.foes[0].st.mark.p : 0;
    return o;
  });
  A(r.mk === r.n && r.keep === 20, 'fly_gale leaves a weak mark (+10%) on every enemy it hits and never weakens an archer\'s mark (stays +' + r.keep + '%)');
  r = await ev(() => {
    var S = DS.SKILLS, ch = function (id) { return S[id].eff.filter(function (e) { return e.t === 'chain'; }).every(function (e) { return e.vs === 'wet' && e.vx === 1.5; }); };
    return { cav: ch('xcav_charge') && ch('xcav_bolt') && ch('xcav_storm'), roar: S.xfly_roar.eff.filter(function (e) { return e.vs === 'burn' && e.vx === 1.3 && e.b === 1; }).length,
      dark: S.b_dark.eff[0].vs === 'poison' && S.b_dark.eff[0].vx === 1.3 && S.b_dark.cast > 1, cross: S.b_cross.eff[0].vs === 'poison' && S.b_cross.cast > 1, slam: S.bb_slam.eff[0].vs === 'slow' && S.bb_slam.eff[0].vx === 1.25 && S.bb_slam.cast > 1,
      surge: S.mar_surge.desc };
  });
  A(r.cav && r.roar === 1, 'cavalry lightning chains read wet (x1.5) and the dragon\'s wing beat reads burn (x1.3)');
  A(r.dark && r.cross && r.slam, 'boss telegraphed skills cash in their own statuses: b_dark and b_cross on poison, bb_slam on slow (all keep their cast time)');
  A(!/1\.5배/.test(r.surge) && /작살/.test(r.surge), 'mar_surge no longer promises 1.5x from every lightning (' + r.surge + ')');
  r = await ev(() => { var a = SK2.sum('fly', 'xfly_roar', [], 95, [[7, 6], [5, 6]]), b = SK2.sum('fly', 'xfly_roar', ['burn'], 95, [[7, 6], [5, 6]]); return { a: a.dmg, b: b.dmg, w: b.weak }; });
  A(r.b > r.a * 1.1 && r.w >= 1, 'xfly_roar hits burning enemies harder (' + r.a + ' → ' + r.b + ')');
  // 보스의 맞물림: 중독된 가주는 암흑 파동을 1.3배로 맞는다 · 풀면 그대로
  r = await ev(() => {
    function once(psn) {
      var c = SK2.stage({ foes: [[7, 6]] }), f = c.foes[0], a = c.a; a.hp = a.mhp = 1e6; a.res = a.def = 0; f.mag = f.atk = 400;
      if (psn) c.sim.addStatus(a, 'poison', 30, 0.0001, null);
      SK2.frame(); c.log = []; f.gauge = 100; f.busy = 0; c.sim.cast(f, 'b_dark', null, true); f.busy = 1e9; SK2.step(70);
      return { d: c.log.filter(function (e) { return e.t === 'hit' && e.id === a.id && e.by === f.id; }).reduce(function (s, e) { return s + e.v; }, 0), weak: SK2.n('weak'), txt: !!c.texts['약점'] };
    }
    return { a: once(false), b: once(true) };
  });
  A(r.a.d > 0 && r.b.d > r.a.d * 1.2 && r.b.d < r.a.d * 1.4 && r.b.weak === 1 && r.b.txt, 'a poisoned commander takes 1.3x from b_dark and sees 「약점」 (' + r.a.d + ' → ' + r.b.d + ')');

  // ── ② 성격 필살기 ──
  r = await ev(() => {
    var S = DS.SKILLS, pk = Object.keys(DS.ULTS).filter(function (k) { return DS.ULTS[k].pk; }), has = function (id, t) { return S[id].eff.some(function (e) { return e.t === t; }); };
    return { pk: pk, up: pk.map(function (k) { return DS.ultUp(k, 95); }), low: pk.map(function (k) { return DS.ultUp(k, 60); }), reg: pk.filter(function (k) { return DS.SKFX[k] && DS.SKFX[DS.ultUp(k, 95)]; }).length,
      rid: has('u_steady', 'cleanse') && has('u_cover', 'cleanse') && has('u_show', 'taunt') && has('u_silent', 'status') && S.u_rally.eff.some(function (e) { return e.s === 'quick'; }),
      ux: has('ux_steady', 'cleanse') && has('ux_live', 'cleanse') && has('ux_show', 'taunt') && S.ux_silent.eff[0].m > S.u_silent.eff[0].m && S.ux_show.eff[0].m > S.u_show.eff[0].m,
      bad: pk.concat(pk.map(function (k) { return DS.ultUp(k, 95); })).filter(function (k) { var d = S[k].desc + (S[k].fl || '') + S[k].name; return !S[k].desc || /위력|—|–|undefined|틱/.test(d); }) };
  });
  A(r.pk.length === 6 && r.up.every(k => /^ux_/.test(k)) && r.low.join() === r.pk.join(), 'all six persona ultimates have an upper version from tier 8 (' + r.up.join(' ') + ') and keep the base one below');
  A(r.rid && r.ux && r.reg === 6 && !r.bad.length, 'persona ultimates carry a rider each, their upper versions are stronger, all 12 have their own choreography, texts are clean ' + r.bad.join(','));
  r = await ev(() => {
    var o = {}, c = SK2.stage({ foes: [[7, 6], [5, 6], [6, 7]] });
    SK2.cast('u_show', null); SK2.step(30); o.show = { hit: SK2.n('hit'), hate: c.foes.filter(function (f) { return f.hate === c.a.id; }).length, ran: DS.skfx.stat.runs.u_show || 0 };
    c = SK2.stage({ foes: [[7, 6]] }); SK2.cast('ux_silent', c.foes[0]); SK2.step(30); o.silent = { hit: SK2.n('hit'), mark: c.foes[0].st.mark ? c.foes[0].st.mark.p : 0, err: DS.skfx.stat.err };
    c = SK2.stage({ pals: [[5, 6]] }); c.sim.addStatus(c.pals[0], 'poison', 20, 1, null); c.sim.addStatus(c.a, 'slow', 20, 0, null); SK2.frame(); c.log = [];
    SK2.cast('u_cover', null); SK2.step(20); o.cover = { st: Object.keys(c.pals[0].st).length + Object.keys(c.a.st).length, cl: SK2.n('cleanse'), txt: !!c.texts['풀림'] };
    return o;
  });
  A(r.show.hit === 3 && r.show.hate === 3 && r.show.ran >= 1, 'u_show hits around and makes the enemies target the caster ' + JSON.stringify(r.show));
  A(r.silent.hit === 1 && r.silent.mark === 30 && r.silent.err === 0, 'ux_silent lands one hit and leaves a +30% mark ' + JSON.stringify(r.silent));
  A(r.cover.st === 0 && r.cover.cl === 2 && r.cover.txt, 'u_cover clears statuses and says 「풀림」 ' + JSON.stringify(r.cover));
  await shot('pk_ult');

  // ── ③ 자동 전투 ──
  r = await ev(() => {
    var o = {};
    // 다치지 않았지만 중독된 가주: 신관이 등불 가호로 푼다
    var c = SK2.stage({ cls: 'mon', pals: [[5, 6, 'inf']], foes: [[9, 6], [9, 7]] }), m = c.a, p = c.pals[0];
    c.sim.addStatus(p, 'poison', 30, 0.0001, null); SK2.frame(); c.log = []; m._free = 1; m.busy = 0; m.gauge = 100;
    for (var i = 0; i < 60 && !SK2.cur.log.some(function (e) { return e.t === 'skill' && e.sk === 'mon_ward'; }); i++) { m.gauge = 100; SK2.step(1); }
    m._free = 0; SK2.step(12);
    o.ward = { cast: c.log.some(function (e) { return e.t === 'skill' && e.sk === 'mon_ward'; }), left: Object.keys(p.st).length, dirty: DS.aiDirty({ st: {}, buffs: { atk: { p: -20, t: 5 } } }) && !DS.aiDirty({ st: {}, buffs: { atk: { p: 20, t: 5 } } }) };
    // 젖은 적과 마른 적: 작살은 젖은 쪽으로
    c = SK2.stage({ cls: 'mar', L: 25, foes: [[9, 6], [6, 9]] }); c.sim.addStatus(c.foes[1], 'wet', 30, 0, null); SK2.frame(); c.log = [];
    c.a.gauge = 100; c.a.cd = {}; var B = c.sim.bestSkill(c.a, c.foes, ['mar_hook'], 0);
    o.hook = { id: B && B.id, tgt: B && B.tgt && B.tgt.id, wet: c.foes[1].id };
    return o;
  });
  A(r.ward.cast && r.ward.left === 0 && r.ward.dirty, 'auto battle: the priest casts mon_ward on a poisoned commander at full health ' + JSON.stringify(r.ward));
  A(r.hook.id === 'mar_hook' && r.hook.tgt === r.hook.wet, 'auto battle: the harpoon prefers the wet enemy ' + JSON.stringify(r.hook));

  // ── ④ 알림 ──
  r = await ev(() => {
    var o = {}, s0 = SK2.stat(), c = SK2.stage({ foes: [[7, 6]] }), f = c.foes[0];
    f.gauge = 80; SK2.cast('inf_bash', f); SK2.step(10);
    var ge = c.log.filter(function (e) { return e.t === 'gauge'; });
    o.gauge = { ev: ge.length, v: ge[0] && ge[0].v, by: ge[0] && ge[0].by, g: f.gauge, txt: Object.keys(c.texts).filter(function (t) { return /^게이지 −/.test(t); }), n: SK2.stat().gauge - s0.gauge };
    // 호령의 게이지: 가주에게만 사건이 간다 (용병 수백에게 가지 않게)
    c = SK2.stage({ cls: 'cav', pals: [[5, 6]] }); c.a.gauge = 100; c.pals[0].gauge = 20; SK2.cast('cmd_cav', null); c.pals[0].gauge = 20; SK2.step(4);
    o.gain = c.log.filter(function (e) { return e.t === 'gauge' && e.v > 0; }).length;
    return o;
  });
  A(r.gauge.ev === 1 && r.gauge.v === -30 && r.gauge.by === 'c901' && r.gauge.g >= 50 && r.gauge.g < 60 && r.gauge.txt.join() === '게이지 −30' && r.gauge.n === 1, 'a gauge cut is announced: event, float 「게이지 −30」, ring ' + JSON.stringify(r.gauge));
  A(r.gain >= 1, 'a gauge gain reaches commanders as an event (' + r.gain + ')');
  r = await ev(() => {
    var o = {}, V = DS.G.view, s0 = SK2.stat();
    // 약점 + 큰 숫자
    var c = SK2.stage({ cls: 'pike', foes: [[7, 6]] }); c.sim.addStatus(c.foes[0], 'slow', 20, 0, null); SK2.frame(); c.log = []; c.texts = {};
    var r0 = V.rings.length; SK2.cast('pike_skewer', { x: 7, y: 6 }); SK2.step(6);
    o.weak = { txt: !!c.texts['약점'], n: SK2.stat().weak - s0.weak, ev: SK2.n('weak') };
    // 같은 상태 글자는 한 줄로: 적 셋에게 한꺼번에 표식
    c = SK2.stage({ cls: 'arc', foes: [[9, 6], [9, 5], [9, 7]] }); c.texts = {}; s0 = SK2.stat();
    SK2.cast('u_three', null); SK2.step(8);
    o.merge = { txt: Object.keys(c.texts).filter(function (t) { return /표식|둔화/.test(t); }), st: SK2.n('status'), merged: SK2.stat().merge - s0.merge };
    // 다시 걸린 같은 상태: 글자는 다시 뜨지 않는다
    c = SK2.stage({ cls: 'arc', foes: [[9, 6]] }); SK2.cast('arc_mark', c.foes[0]); SK2.step(30); c.texts = {}; s0 = SK2.stat(); V.floats.length = 0;
    SK2.cast('arc_mark', c.foes[0]); SK2.step(8); o.again = { txt: !!c.texts['표식'], skip: SK2.stat().skip - s0.skip };
    return o;
  });
  A(r.weak.txt && r.weak.n === 1 && r.weak.ev >= 1, 'a payoff hit pops 「약점」 with its ring and sound once ' + JSON.stringify(r.weak));
  A(r.merge.st === 6 && r.merge.merged === 4 && r.merge.txt.indexOf('표식 x3') >= 0 && r.merge.txt.indexOf('둔화 x3') >= 0, 'one cast marking three enemies shows one line 「표식 x3」 instead of three ' + JSON.stringify(r.merge));
  A(!r.again.txt && r.again.skip === 1, 're-applying the same status within 4 seconds does not repeat the text ' + JSON.stringify(r.again));
  await shot('floats');
  r = await ev(() => {
    var o = {}, s0 = SK2.stat();
    // 보호막 깨짐
    var c = SK2.stage({ foes: [[7, 6]] }), a = c.a; a.buffs.shd = { p: 5, t: 10, mx: 5 }; SK2.frame(); c.texts = {};
    c.sim.hurt(a, 50, c.foes[0], {}); SK2.frame(); SK2.step(2);
    o.shd = { txt: !!c.texts['보호막 깨짐'], n: SK2.stat().shd - s0.shd, gone: !a.buffs.shd };
    // 안 밀림: 보스는 밀리지 않는다
    c = SK2.stage({ cls: 'fly', foes: [[7, 6, { boss: 'shewolf', k: 5 }]] }); c.texts = {}; var bx = c.foes[0].x;
    SK2.cast('fly_gale', null); SK2.step(8);
    o.res = { ev: SK2.n('resist'), txt: !!c.texts['안 밀림'], still: c.foes[0].x === bx, half: c.log.filter(function (e) { return e.t === 'status' && e.half; }).length, halfTxt: Object.keys(c.texts).filter(function (t) { return /짧게/.test(t); }) };
    // 가득: 체력이 가득인 가주를 고쳤다
    c = SK2.stage({ cls: 'cle' }); c.texts = {}; SK2.cast('cmd_cle', null); SK2.step(4);
    o.full = { ev: SK2.n('healFull'), txt: !!c.texts['가득'] };
    // 끊었다: 예고 중인 적을 쓰러뜨렸다
    c = SK2.stage({ foes: [[8, 6]] }); var f = c.foes[0]; c.texts = {}; f.gauge = 100; f.busy = 0; c.sim.cast(f, 'b_dark', null, true); f.busy = 1e9; SK2.step(6);
    var tele = Object.keys(DS.G.view.tele).length; c.sim.hurt(f, f.hp + 10, c.a, {}); SK2.frame(); SK2.step(2);
    o.cut = { tele: tele, left: Object.keys(DS.G.view.tele).length, txt: !!c.texts['끊었다!'], n: SK2.stat().cut - s0.cut, kill: SK2.stat().kill - s0.kill };
    return o;
  });
  A(r.shd.txt && r.shd.n === 1 && r.shd.gone, 'a broken shield says 「보호막 깨짐」 ' + JSON.stringify(r.shd));
  A(r.res.ev >= 1 && r.res.txt && r.res.still && r.res.half >= 1 && r.res.halfTxt.length === 1, 'a boss that is not pushed says 「안 밀림」, and its halved status says so ' + JSON.stringify(r.res));
  A(r.full.ev >= 1 && r.full.txt, 'healing a commander at full health says 「가득」 ' + JSON.stringify(r.full));
  A(r.cut.tele === 1 && r.cut.left === 0 && r.cut.txt && r.cut.n === 1 && r.cut.kill === 1, 'killing a casting enemy says 「끊었다!」, and the kill by the chosen commander is confirmed ' + JSON.stringify(r.cut));

  // ── ⑤ 표시 ──
  r = await ev(() => {
    var o = {}, FB = DS.fb214, V = DS.G.view, P = FB.pipShape, keys = Object.keys(P);
    o.shapes = keys.length; o.distinct = keys.map(function (k) { return P[k].join(''); }).filter(function (s, i, a) { return a.indexOf(s) === i; }).length;
    o.tell = FB.tellList(['e_smash', 'e_fire', 'b_dark', 'b_curse', 'b_charm', 'bb_tail', 'b_sumSkel', 'b_harden', 'b_pounce']).map(function (x) { return x.id; });
    // 곧 쓸 기술: 준비되면 켜지고, 쿨타임 중이면 꺼진다
    var c = SK2.stage({ foes: [[8, 6, { type: 'cultist' }]] }), f = c.foes[0], s0;
    f.skills = ['e_fire']; f.cd = {}; f.gauge = 100; SK2.frame(); o.on = { n: SK2.stat().tell, flag: V.vu[f.id].tlOn };
    f.cd = { e_fire: 5 }; SK2.frame(); o.off = V.vu[f.id].tlOn; f.cd = {}; f.gauge = 10; SK2.frame(); o.low = V.vu[f.id].tlOn;
    // 상태 표시: 걸리면 그린다
    s0 = SK2.stat(); c.sim.addStatus(f, 'burn', 10, 1, null); c.sim.addStatus(f, 'slow', 10, 0, null); f.hate = c.a.id; f.hateT = c.sim.t + 5; SK2.frame(); SK2.frame();
    o.pips = SK2.stat().pips - s0.pips;
    // 적이 우리에게 건 깎임도 같은 길로 (새 몬스터의 기술): 공격 −, 되치기
    c.a.buffs.atk = { p: -20, t: 8 }; f.buffs.ctr = { p: 60, t: 8 }; SK2.frame(); o.enemySide = true;
    // 화면 밖 소리
    o.hear = { on: V.fbHear([[6, 6]], null), off: V.fbHear([[400, 400], [401, 400]], [400, 400]), none: V.fbHear(null, null), big: V.fbSnd('dark', new Array(13), 'dark'), small: V.fbSnd('dark', new Array(1), 'dark') };
    o.snd = ['gaugeCut', 'weakPop', 'shdBreak', 'castCut', 'killOk', 'tellTick', 'darkWave', 'warnBig'].filter(function (n) { return !DS.Audio.has(n); });
    o.err = (DS._errs || []).length;
    return o;
  });
  A(r.shapes === 5 && r.distinct === 5, 'the five statuses have five different pip shapes (not colour alone)');
  A(r.tell.join() === 'e_fire,b_curse,b_charm,bb_tail,b_pounce', 'the ready tell covers instant area and debuff skills only, not telegraphed ones, summons, self buffs or a plain single hit (' + r.tell.join(' ') + ')');
  A(r.on.flag === 1 && !r.off && !r.low, 'the ready tell turns on when the skill is ready and off on cooldown or low gauge ' + JSON.stringify(r.on));
  A(r.pips >= 1, 'status pips are drawn on an afflicted unit (' + r.pips + ')');
  A(r.hear.on && !r.hear.off && r.hear.none && r.hear.big === 'darkWave' && r.hear.small === 'dark' && !r.snd.length, 'off-screen skills stay silent, wide skills get the bigger sound, all new sounds exist ' + JSON.stringify(r.hear) + r.snd.join(','));
  await shot('pips_tell');

  // ── ⑥ 가볍게 · 움직임 줄이기 ──
  r = await ev(() => {
    var o = {}, V = DS.G.view;
    function killBySkill() { var c = SK2.stage({ foes: [[7, 6, { k: 1 }]] }); c.foes[0].hp = 1; V.stop = 0; V.stopT = -9; SK2.cast('inf_bash', c.foes[0]); var mx = 0; for (var i = 0; i < 8; i++) { SK2.step(1); mx = Math.max(mx, V.stop || 0); } return { dead: c.foes[0].dead, stop: mx, txt: Object.keys(c.texts) }; }
    DS.gfxOpt.calm = true; o.calm = killBySkill(); DS.gfxOpt.calm = false;
    DS.G.save.opt.fxq = 'lite'; var c = SK2.stage({ foes: [[7, 6]] }); c.sim.addStatus(c.foes[0], 'burn', 20, 1, null); var p0 = V.parts.length; for (var i = 0; i < 40; i++) SK2.frame(); o.lite = { parts: V.parts.length - p0, pips: DS.fb214.stat.pips };
    DS.G.save.opt.fxq = ''; c = SK2.stage({ foes: [[7, 6]] }); c.sim.addStatus(c.foes[0], 'burn', 20, 0.0001, null); var got = 0; for (i = 0; i < 60; i++) { SK2.frame(); if (V.parts.length) got = 1; } o.full = got;
    return o;
  });
  A(r.calm.dead && r.calm.stop === 0, 'reduced motion: a skill kill gives no hit-stop ' + JSON.stringify(r.calm.stop));
  A(r.lite.parts <= 0 && r.full === 1, 'lite: burning units shed no particles (normal mode does) ' + JSON.stringify(r.lite));

  // ── ⑦ 글 규칙 ──
  r = await ev(() => {
    var ids = ['mar_hook', 'mar_surge', 'fly_gale', 'sha_drain', 'xsha_drain', 'xcav_charge', 'xcav_bolt', 'xcav_storm', 'xfly_roar'];
    return ids.filter(function (id) { var d = DS.SKILLS[id].desc; return !d || /위력|—|–|undefined|NaN|틱/.test(d); });
  });
  A(!r.length, 'changed descriptions follow the text rules ' + r.join(','));
  const errs = await ev(() => DS.skfx.stat.err);
  A(errs === 0, 'no choreography errors (' + errs + ')');
};
