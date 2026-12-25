// 평타 그림표: 한 병과 39명의 평타(1타 · 2타 · 막타)를 시간 차례로 찍는다. 막타는 치명타. (쓰는 법: docs/hero100/HITFX.md)
//   CLS=inf OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/hitsheet.js
//   IDS   musashi,soro 처럼 고른 사람만 · mob:goblin,duskking 이면 몬스터와 보스 · mob:all 모두 · basic:inf 면 그 병과의 무기 계열마다의 기본 모양
//         tool:all 도구와 맞는 자리 모두 · tool:slash,whip · tool:marks
//   AW=1  각성한 몫 · CRIT=0 막타도 보통으로 · DIR=l|u|d 치는 쪽 · THEME 땅 (meadow · nether …) · MODE=lite|calm
//   PER   한 쪽의 사람 수 (10) · TILE 한 칸의 화소 (34) · AT 찍는 때(초) 0.03,0.07,0.11,0.16,0.23 · DIST 거리
// 돌려주는 것: <OUT>/hit_<이름>_<쪽>.png 들과 hit_<이름>.png (모두 한 장) · 표가 없는 사람과 어긴 것의 목록
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L, env) => {
  const E = process.env, cls = E.CLS || 'inf', ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  const list = await ev((q) => {
    var out = [], t = q.ids;
    function hero(w) { out.push({ id: w.id, n: w.n, cls: w.cls, far: /arrow|bolt/.test(DS.CLASSES[w.cls].atk), wi: 1, t: DS.HITFX.T[w.id] ? '' : '(표 없음)' }); }
    if (/^mob:/.test(t)) { t = t.slice(4); (t === 'all' ? Object.keys(DS.ENEMIES).concat(Object.keys(DS.BOSSES)) : t.split(',')).forEach(function (k) { var B = DS.BOSSES[k], M = DS.ENEMIES[k] || B || DS.MERCS[k]; if (M) out.push({ id: k, n: M.name, mob: DS.ENEMIES[k] ? 1 : B ? 2 : 3, t: '' }); }); }
    else if (/^tool/.test(t)) { t = t.slice(5); var X = DS.HITFX, KN = Object.keys(X.K).concat(Object.keys(X.ALIAS)), MN = Object.keys(X.M), one = function (k, m) { var id = (m ? '맞는 자리 ' : '') + k; X.BAS[id] = m ? { c: ['#ffd76a', '#b8742a', '#ffffff'], hits: [['nick', { w: 1.6 }]], hit: k } : { c: ['#ffd76a', '#b8742a', '#ffffff'], hits: [k], hit: [] }; out.push({ id: id, n: id, mob: 1, tool: 1, far: !m && (X.K[k] || X.K[X.ALIAS[k][0]]).fly, t: '' }); }; if (t !== 'marks') (t && t !== 'all' ? t.split(',') : KN).forEach(function (k) { one(k, !X.K[k] && !X.ALIAS[k]); }); if (t === 'marks' || t === 'all') MN.forEach(function (k) { one(k, 1); }); }
    else if (/^basic:/.test(t)) { t = t.slice(6); ['sword', 'lance', 'bow', 'wand', 'staff', 'fist'].forEach(function (c) { ['A', 'B'].forEach(function (l) { out.push({ id: c + '.' + l, n: DS.GEAR_CAT[c][l].n, cls: t, gear: c + '.' + l, t: '' }); }); }); }
    else if (t) t.split(',').forEach(function (k) { if (DS.WI[k]) hero(DS.WI[k]); });
    else DS.WI_LIST.forEach(function (w) { if (w.cls === q.cls) hero(w); });
    return out;
  }, { ids: E.IDS || '', cls });
  if (!list.length) throw new Error('그릴 사람이 없다 (CLS 또는 IDS)');
  const name = (E.IDS ? E.IDS.replace(/[:,.]/g, '_').slice(0, 40) : cls) + (E.AW ? '_aw' : '') + (E.DIR ? '_' + E.DIR : '') + (E.MODE ? '_' + E.MODE : '');
  const per = +E.PER || 10, pages = [];
  for (let i = 0; i < list.length; i += per) {
    const url = await ev((q) => {
      var G = DS.G, V = G.view, rows = [], y, W = 15, H = 9, C = DS.CLASSES[q.list[0].cls || 'inf'], far = q.list.some(function (r) { return r.far || !r.mob && /arrow|bolt/.test(DS.CLASSES[r.cls].atk); }), at = q.at, tw = far ? 4.3 : 3.3, th = 2.7, T = q.tile, cw = Math.round(tw * T), ch = Math.round(th * T), lab = 92;
      for (y = 0; y < H; y++) rows.push(new Array(W + 1).join('.'));
      G.pause = true; G.quiet = true; G.save.opt.speed = 1;  DS.Audio.set({ sfx: false, bgm: false });
      if (q.mode === 'calm') DS.gfxOpt = Object.assign(DS.gfxOpt || {}, { calm: true }); if (q.mode === 'lite') G.save.opt.fxq = 'lite';
      var sh = document.createElement('canvas'), g, n = 3 * at.length; sh.width = lab + n * cw; sh.height = 16 + q.list.length * ch; g = sh.getContext('2d'); g.fillStyle = '#0d0b16'; g.fillRect(0, 0, sh.width, sh.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      g.fillStyle = '#fff3c4'; g.font = '11px sans-serif'; [0, 1, 2].forEach(function (h) { at.forEach(function (t, j) { g.fillText((j ? '' : ['1타', '2타', '막타'][h] + '  ') + t.toFixed(2), lab + (h * at.length + j) * cw + 3, 12); }); });
      q.list.forEach(function (r, ri) {
        var dir = q.dir, d = q.dist || (r.tool ? (r.far ? 2 : 1) : r.mob ? (/arrow|bolt/.test((DS.ENEMIES[r.id] || DS.BOSSES[r.id] || DS.MERCS[r.id]).atk || '') ? 2 : 1) : /arrow|bolt/.test(DS.CLASSES[r.cls].atk) ? 2 : 1), sx = dir === 'l' ? -1 : dir === 'u' || dir === 'd' ? 0 : 1, sy = dir === 'u' ? -1 : dir === 'd' ? 1 : 0, big = r.mob === 2, a, b;
        function cmd(cls, gear) { var c = { id: 77, cls: cls, L: 55 }; DS.stdGear(c, DS.tierOfL(55)); if (gear) c.w = gear; var u = DS.cmdSpec(c, false); delete u.ch; u.gearW = gear || c.w; return u; }
        if (r.tool) { a = cmd('inf'); a.type = r.id; delete a.cls; a.L = 55; } else if (r.mob === 1) a = DS.enemySpec(r.id, 30, {}); else if (r.mob === 2) { a = DS.enemySpec(DS.BOSSES[r.id].like, 30, { boss: r.id, small: 1 }); } else if (r.mob === 3) { a = DS.enemySpec('goblin', 30, {}); a.type = r.id; a.atkKind = DS.MERCS[r.id].atk; a.side = 'ally'; } else a = cmd(r.cls, r.gear);
        a.id = 'A'; a.x = 7 - (sx < 0 ? -1 : sx ? 1 : 0); a.y = 4; if (r.wi) { a.wiShow = r.id; a.wiShowA = q.aw; a.arSide = 1; a.sx = (DS.WI[r.id].look || {}).sx; }
        b = r.mob && r.mob < 3 ? cmd('inf') : DS.enemySpec('soldier', 30, {}); b.id = 'B'; b.x = a.x + sx * d; b.y = a.y + sy * d;
        var sim = new DS.Sim({ map: rows, units: [a, b], seed: 5, inv: {}, mode: 'scn' }), ua = sim.byId.A, ub = sim.byId.B, h, j, t;
        sim.units.forEach(function (u) { u.busy = 1e9; u.flag = false; }); ua.face = sx < 0 ? -1 : 1; ub.face = -ua.face; ub.hp = ub.mhp = 99999; ua.hp = ua.mhp;
        G.sim = sim; if (!ri) V.setScene(sim, { rows: rows, theme: q.theme, seed: 5 });      // 땅은 한 쪽에 한 번만 칠한다
        V.sim = sim; V.vu = {}; V.parts = []; V.floats = []; V.projs = []; V.hfx = null; V.hfA = null; V.rings = []; V.shapes = []; V.lines = []; V.lastAtk = {}; if (V.skReset) V.skReset(); sim.units.forEach(function (u) { V.vu[u.id] = V.mkVu(u, true); }); sim.ev.length = 0;
        V.trans = null; V.focus = 'A'; V.sel = null; V.k0 = V.kb = T * 2 / 16 / V.dpr; V.zk = 1; V.pan = { x: 0, y: 0 }; V.inset = { top: 0, bottom: 0 }; V.lowFx = false; V.ema = 0.01;
        function fr(dt, evs) { V.rLast = performance.now() - dt * 1000; V.ema = 0.01; V.frame(dt, evs || []); }
        V.vu.A && (V.vu.A.alpha = 1); V.vu.B && (V.vu.B.alpha = 1); fr(0.01); V.snap = true; fr(0.05); fr(0.05);
        g.fillStyle = ri % 2 ? '#1a1626' : '#221c32'; g.fillRect(0, 16 + ri * ch, lab, ch); g.fillStyle = '#fff3c4'; g.font = 'bold 12px sans-serif'; g.fillText(r.n.slice(0, 8), 4, 16 + ri * ch + 18); g.fillStyle = '#a7a1c2'; g.font = '10px sans-serif'; g.fillText(r.id, 4, 16 + ri * ch + 32); g.fillStyle = '#ff8a7a'; g.fillText(r.t, 4, 16 + ri * ch + 46);
        for (h = 0; h < 3; h++) {
          fr(0.001, [{ t: 'atk', id: 'A', tid: 'B', kind: ua.atkKind, tx: ub.x, ty: ub.y }, { t: 'hit', id: 'B', by: 'A', v: 128, crit: h === 2 && q.crit, type: 'phys' }]); V.stop = 0; t = 0.001;
          for (j = 0; j < at.length; j++) {
            while (t < at[j] - 0.002) { var dt = Math.min(0.02, at[j] - t); V.stop = 0; V.shake = 0; fr(dt); t += dt; }
            var p = V.screenOf(ua.x + sx * d / 2, ua.y + sy * d / 2), k = V.dpr, sw = tw * T * 2, shh = th * T * 2;
            g.drawImage(V.cv, p.x * k - sw / 2, p.y * k - shh / 2 - T * 0.35, sw, shh, lab + (h * at.length + j) * cw, 16 + ri * ch, cw - (j === at.length - 1 ? 2 : 1), ch - 1);
          }
          for (j = 0; j < 14; j++) { V.stop = 0; fr(0.05); } V.floats.length = 0;
        }
      });
      return sh.toDataURL('image/png');
    }, { list: list.slice(i, i + per), aw: !!E.AW, crit: E.CRIT !== '0', dir: E.DIR || 'r', theme: E.THEME || 'meadow', mode: E.MODE || '', tile: +E.TILE || 34, dist: +E.DIST || 0, at: (E.AT || '0.03,0.07,0.11,0.16,0.23').split(',').map(Number) });
    const f = path.join(env.OUT, 'hit_' + name + '_' + (pages.length + 1) + '.png'); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); pages.push(url); console.log('sheet ' + f + ' : ' + list.slice(i, i + per).map(x => x.id).join(' '));
  }
  if (pages.length > 1) {
    const url = await ev(async (P) => { const I = await Promise.all(P.map(u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = u; }))), c = document.createElement('canvas'); c.width = I[0].width; c.height = I.reduce((a, i) => a + i.height, 0); let y = 0; const g = c.getContext('2d'); I.forEach(i => { g.drawImage(i, 0, y); y += i.height; }); return c.toDataURL('image/png'); }, pages);
    const f = path.join(env.OUT, 'hit_' + name + '.png'); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); console.log('all ' + f);
  }
  const r = await ev(() => ({ bad: DS.HITFX.check(), err: DS.HITFX.nerr || 0, last: DS.HITFX.lastErr || '', twin: DS.HITFX.twins(null) })), none = list.filter(x => x.t).map(x => x.id);
  if (none.length) console.log('표 없음 ' + none.length + ': ' + none.join(' '));
  r.twin.forEach(x => console.log('쌍둥이 ' + x)); r.bad.forEach(x => console.log('어긴 것 ' + x)); if (r.err) throw new Error('그리다 난 오류 ' + r.err + ' ' + r.last);
  console.log('PASS hitsheet ' + list.length);
};
