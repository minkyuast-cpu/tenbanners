// 따끄쎄이버 — 만화책에서 온 서른 명 둘째 묶음 검사 (src/wi_jjk.js · wi_jjk_art.js · wi_jjk_fx.js)
//   서른 명, 병과마다 세 명, 온 명부에서 이름이 겹치지 않는다. 글의 규칙과 해병 말투. 기술의 숫자는 본뜬 틀과 똑같다.
//   그림은 보통과 각성이 다르다. 필살기는 기본과 각성 모두 실제 싸움에서 걸리고 제 연출을 쓴다. 저장은 건드리지 않는다.
'use strict';
// 사람 → 숫자를 그대로 가져온 틀 (같은 병과의 손님 영웅)
var TPL = { ichigo: 'stibu', giyu: 'wolvie', rengoku: 'gandal', zenitsu: 'cassie', yoruichi: 'dpool', denji: 'walker', mikasa: 'joaquin', hitsugaya: 'sera', mustang: 'johnny', alphonse: 'thing', todo: 'hunk', panda: 'ppopa',
  byakuya: 'rokki', edward: 'mbaku', erwin: 'shuri', nobara: 'gonan', aki: 'yelena', inumaki: 'kate', akaza: 'pito', nezuko: 'shangchi', yor: 'beast', unohana: 'sue', anya: 'grut', leorio: 'doraeng',
  megumi: 'toru', jogo: 'magneto', rukia: 'elssa', makima: 'mystique', mahito: 'ghost', hisoka: 'tanosu' };
module.exports = async function (page, shot, L) {
  var A = L.assert, ev = function (f, a) { return page.evaluate(f, a); };
  await page.waitForSelector('#btnNew');
  var before = await ev(function () { return JSON.stringify([DS.G.save, localStorage]); });
  var ids = await ev(function () { return DS.WI_JJK_IDS.slice(); });
  // ① 명부: 서른 명, 병과마다 세 명, 이름과 열쇠가 온 명부에서 하나뿐, 손님 영웅 목록에도 들어 있다
  var c = await ev(function () {
    var ids = DS.WI_JJK_IDS, cls = {}, names = {}, keys = {}, dup = [];
    DS.WI_LIST.forEach(function (w) { if (names[w.n]) dup.push(w.n); names[w.n] = 1; if (keys[w.id]) dup.push(w.id); keys[w.id] = 1; });
    ids.forEach(function (id) { var w = DS.WI[id]; cls[w.cls] = (cls[w.cls] || 0) + 1; if (!/^[a-z]+$/.test(id) || DS.WI_PARODY_IDS.indexOf(id) < 0) dup.push('id:' + id); });
    return { n: ids.length, cls: cls, dup: dup };
  });
  A(c.n === 30 && Object.keys(c.cls).length === 10 && Object.keys(c.cls).every(function (k) { return c.cls[k] === 3; }) && !c.dup.length, 'thirty new heroes, three in every class, no name or id used twice in the whole roster ' + c.dup.join(','));
  // ② 글: 길이, 금지어, 긴 줄표, 해병 말투
  c = await ev(function () {
    var bad = [];
    DS.WI_JJK_IDS.forEach(function (id) {
      var w = DS.WI[id], txt = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join(' ');
      if (/[—–]|위력|대장(?!간|장이)|undefined|NaN/.test(txt)) bad.push(id + ':word');
      if (Array.from(w.n).length > 8 || Array.from(w.q).length > 34 || Array.from(w.lw).length > 24 || Array.from(w.ep).length > 40 || w.an.length !== 3) bad.push(id + ':len');
      if (w.cls === 'mar' && (!/^악!/.test(w.q) || !/것(이다|입니다)[.!]$/.test(w.q) || !/것(이다|입니다)[.!]$/.test(w.lw) || w.sk.fl !== w.q)) bad.push(id + ':marine');
      if (!DS.SKILLS['w_' + id] || !DS.SKILLS['w_' + id + '_x'] || DS.SKILLS['w_' + id].name !== w.sk.name || DS.SKILLS['w_' + id + '_x'].name !== w.sk.aw.name) bad.push(id + ':ult');
      if (typeof DS.WI_CON[w.con.k] !== 'function' || !/^pJjk[A-Z]/.test(w.con.k)) bad.push(id + ':con');
    });
    return bad;
  });
  A(!c.length, 'text rules hold: names up to 8, quote up to 34, last words up to 24, epitaph up to 40, three anecdotes, no dashes or banned words, marines speak like marines, two ultimates and a weakness rule each ' + c.join(' '));
  // ③ 세기: 기술의 글이 아닌 칸은 본뜬 틀과 글자 하나 다르지 않다 (각성도). 약점은 있던 셈을 그대로 쓴다
  c = await ev(function (TPL) {
    var bad = [], sim = DS.G.sim;
    function bare(sk) { var o = JSON.parse(JSON.stringify(sk)), a = o.aw || {}; ['name', 'desc', 'fl'].forEach(function (k) { delete o[k]; delete a[k]; }); return JSON.stringify(o); }
    Object.keys(TPL).forEach(function (id) {
      var w = DS.WI[id], t = DS.WI[TPL[id]];
      if (!w || !t || w.cls !== t.cls || bare(w.sk) !== bare(t.sk)) bad.push(id + ':numbers');
    });
    return [bad, Object.keys(TPL).length, new Set(Object.keys(TPL).map(function (k) { return TPL[k]; })).size];
  }, TPL);
  A(!c[0].length && c[1] === 30 && c[2] === 30, 'every skill keeps the exact numbers of its template, thirty different templates ' + c[0].join(' '));
  // ④ 그림: 머리, 등, 손, 앞이 걸려 있고 보통과 각성 그림이 비지 않고 서로 다르다
  c = await ev(function (ids) {
    var AR = DS.WI_ART, bad = [], h = '';
    ids.forEach(function (id) { var k = 'par' + id; if (!AR.HAT[k] || !AR.BACK[k] || !AR.PROP[k] || !AR.FRONT[k]) bad.push(id + ':art'); });
    ids.forEach(function (id) { var w = DS.WI[id], nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look.sx === 'f' ? 'f' : 'm' });
      h += '<div data-rf="' + id + '" style="width:60px;text-align:center;background:#5a6050;padding:1px 0;font:8px sans-serif;color:#fff;white-space:nowrap;overflow:hidden">' + DS.ui.sprTag(DS.wiDressAdd(nm, id, 0), '', 2) + DS.ui.sprTag(DS.wiDressAdd(nm, id, 1), '', 2) + '<br>' + DS.ui.esc(w.n) + '</div>'; });
    var e = DS.ui.h('<div id="jjkwall">' + h + '</div>'); e.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#8a8f7a;display:flex;flex-wrap:wrap;gap:3px;align-content:flex-start;padding:3px;overflow:hidden';
    document.body.appendChild(e);
    function inkOf(cv) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, n = 0; for (var i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n; }
    function sig(cv) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, s = 0; for (var i = 0; i < d.length; i += 4) s = (s * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3]) >>> 0; return s; }
    var sigs = {};
    e.querySelectorAll('[data-rf]').forEach(function (d) { var cv = d.querySelectorAll('canvas');
      if (cv.length !== 2 || inkOf(cv[0]) < 300 || inkOf(cv[1]) < 300) { bad.push(d.dataset.rf + ':blank'); return; }
      var s = sig(cv[0]); if (sigs[s]) bad.push(d.dataset.rf + ':same as ' + sigs[s]); sigs[s] = d.dataset.rf; if (sig(cv[1]) === s) bad.push(d.dataset.rf + ':awakened looks the same'); });
    return bad;
  }, ids);
  await L.sleep(300); await shot('portraits');
  A(!c.length, 'all thirty have their own head, back, hand and front art; normal and awakened portraits are drawn and differ ' + c.join(' '));
  for (var part = 0; part < 2; part++) {
    await ev(function (part) { var e = document.getElementById('jjkwall'); e.querySelectorAll('[data-rf]').forEach(function (d, i) { d.style.display = Math.floor(i / 15) === part ? '' : 'none'; d.style.width = '120px'; d.style.font = '11px sans-serif'; d.querySelectorAll('canvas').forEach(function (cv) { cv.style.width = '120px'; cv.style.height = '120px'; }); }); }, part);
    await L.sleep(200); await shot('portraits_big' + (part + 1));
  }
  await ev(function () { var e = document.getElementById('jjkwall'); if (e) e.remove(); });
  // ⑤ 연출이 걸린 것: 서른 명, 기본과 각성 모두 제 연출
  var reg = await ev(function (ids) {
    var bad = [];
    ids.forEach(function (id) { [false, true].forEach(function (aw) { var sid = DS.wiUlt(id, aw), F = DS.SKFX[sid]; if (!F || F.guest !== id || F.tier !== (aw ? 5 : 4) || !DS.skfx.KINDS['wi_jjk_' + id]) bad.push(sid); }); });
    return bad;
  }, ids);
  A(!reg.length, 'every new ultimate has its own effect ' + reg.join(','));
  // ② 실제로 쓴다: 기술 구경의 표본 싸움을 화면 틀(View)로 돌려 필살기를 쓰고, 제 조각이 그려졌는지와 한 프레임의 네모 수를 센다
  var run = await ev(function (ids) {
    var X = DS.skfx, out = [], cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:352px;height:288px;opacity:0;pointer-events:none';
    document.body.appendChild(cv);
    var err0 = X.stat.err;
    ids.forEach(function (id) {
      var w = DS.WI[id], name = 'wi_jjk_' + id, kind = X.KINDS[name], draw0 = kind.draw, row = { id: id };
      [false, true].forEach(function (aw) {
        var sid = DS.wiUlt(id, aw), r = DS.skillSample(w.cls, w, sid), v = new DS.View(cv), fired = false, ok = false;
        var frames = 0, most = 0, now = 0, seen = 0, thrown = '';
        kind.draw = function (g) {
          var fill = g.fillRect, n = 0;
          g.fillRect = function () { n++; return fill.apply(this, arguments); };
          try { draw0.apply(this, arguments); } catch (x) { thrown = String(x && x.message); }
          g.fillRect = fill;
          now += n; seen++;
        };
        try {
          v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] });
          v.trans = null; v.focus = null;
          for (var i = 0; i < 90; i++) {
            r.sim.update(1 / 30);
            if (!fired && r.sim.t >= .4) { ok = r.cast(); fired = true; }
            if (v.W !== cv.clientWidth || v.H !== cv.clientHeight) v.resize();
            v.k0 = v.kb = v.k = v.W / 176; v.cam.x = 0; v.cam.y = (144 - v.H / v.k) / 2;
            now = 0; v.frame(1 / 30, r.sim.drain());
            if (DS.SKFX[sid].own && v.skfx.length) { now += v.skfx.length; seen++; }      // 7.4.0 명품 필살기는 제 조각을 여럿 쓴다 (ultfx.js)
            if (now) { frames++; if (now > most) most = now; }
          }
        } catch (x) { thrown = thrown || String(x && x.message); }
        kind.draw = draw0; v.map = null;
        row[aw ? 'x' : 'n'] = { ok: ok, runs: X.stat.runs[sid] || 0, frames: frames, pieces: seen, most: most, thrown: thrown };
      });
      out.push(row);
    });
    cv.remove();
    return { rows: out, err: X.stat.err - err0, last: X.lastErr || '' };
  }, ids);
  var bad = run.rows.filter(function (r) {
    return !r.n.ok || !r.x.ok || !r.n.runs || !r.x.runs || r.n.frames < 8 || r.x.frames < 8 || r.n.thrown || r.x.thrown;
  });
  A(!bad.length && run.err === 0, 'all thirty cast in a real fight and drew their own piece without an error' + (bad.length ? ' BAD ' + JSON.stringify(bad) : '') + (run.err ? ' ERR ' + run.last : ''));
  // 각성: 조각 수와 한 프레임의 네모 수가 늘지 않는다 (크기와 빛깔만 바뀐다). 한 프레임의 네모는 조각 하나에 백 개를 넘지 않는다
  var heavy = run.rows.filter(function (r) { return r.x.most > r.n.most + 8 || r.n.most > 400 || r.x.most > 400; }).map(function (r) { return r.id + ':' + r.n.most + '/' + r.x.most; });
  console.log('  rects per frame (plain/awakened): ' + run.rows.map(function (r) { return r.id + ' ' + r.n.most + '/' + r.x.most; }).join(', '));
  A(!heavy.length, 'awakening adds no draw calls ' + heavy.join(','));
  // ③ 조각만 따로: 네 방향, 가볍게, 움직임 줄이기, 처음부터 끝까지. 던지는 것 없이 무언가 그려지고 조각 하나는 백 개를 넘지 않는다
  var solo = await ev(function (ids) {
    var X = DS.skfx, g = document.createElement('canvas').getContext('2d'), fill = g.fillRect, n = 0, bad = [], top = 0, who = '';
    g.fillRect = function () { n++; return fill.apply(this, arguments); };
    ids.forEach(function (id) {
      var kind = X.KINDS['wi_jjk_' + id], empty = 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        [0, 1, 2, 3, 4, 5].forEach(function (m) {
          for (var f = 0; f <= 1.0001; f += .05) {
            var p = { x: 5, y: 4, up: m % 2 > 0, lean: m === 2 || m === 3, still: m > 3, dx: d[0], dy: d[1], ox: -d[0] * 48, oy: -d[1] * 48, reach: 78, beat: m, dur: .87 };
            n = 0;
            try { kind.draw(g, p, f, f * .87, null, 88, 70); } catch (x) { bad.push(id + ':' + x.message); }
            if (n > top) { top = n; who = id; }
            if (!n && f > .4 && f < .6) empty++;
            if (g.globalAlpha !== 1) bad.push(id + ':alpha');
          }
        });
      });
      if (empty) bad.push(id + ':empty');
    });
    return { bad: bad.slice(0, 6), top: top, who: who };
  }, ids);
  A(!solo.bad.length && solo.top <= 100, 'every piece draws in all directions and modes, at most ' + solo.top + ' rects (' + solo.who + ') ' + solo.bad.join(','));
  // ④ 눈으로 본다: 기술 구경에서 몇 사람
  var pick = (process.env.SHOW ? process.env.SHOW.split(',') : ['ichigo', 'rengoku', 'aki', 'rukia', 'akaza', 'hisoka']);
  for (var i = 0; i < pick.length; i++) {
    var id = pick[i], aw = i % 2 === 1;
    await ev(function (a) {
      var kind = DS.skfx.KINDS['wi_jjk_' + a[0]];
      window.__gf = -1;
      if (!kind.draw0) { kind.draw0 = kind.draw; kind.draw = function (g, p, f) { window.__gf = f; return kind.draw0.apply(this, arguments); }; }
      DS.ui.closeAll(); DS.skillHall(a[0]);
    }, [id, aw]);
    await page.waitForSelector('.skill-room canvas.sr-cv');
    if (aw) { await page.click('[data-sr="awake"]', { timeout: 5000 }); }
    await page.click('[data-sr="slow"]', { timeout: 5000 });
    await ev(function () { window.__gf = -1; });
    if (await ev(function (a) { var F = DS.SKFX[DS.wiUlt(a[0], a[1])]; return !!(F && F.own); }, [id, aw])) await L.sleep(1500);      // 명품 필살기는 제 조각을 쓴다
    else await page.waitForFunction(function () { return window.__gf > .36 && window.__gf < .6; }, null, { timeout: 15000, polling: 16 });
    await page.click('.sr-hold', { timeout: 5000 });
    await L.sleep(120);
    A(await ev(function (a) { return document.querySelector('.skill-room').dataset.skill === DS.wiUlt(a[0], a[1]); }, [id, aw]), 'skill hall shows ' + id + (aw ? ' awakened' : ''));
    await shot(id + (aw ? '_x' : ''));
    await ev(function (a) { var kind = DS.skfx.KINDS['wi_jjk_' + a]; if (kind.draw0) { kind.draw = kind.draw0; delete kind.draw0; } DS.ui.closeAll(); }, id);
    await L.sleep(200);
  }
  A(await ev(function () { return DS.skfx.stat.err; }) === 0, 'no effect errors');
  A(await ev(function () { return JSON.stringify([DS.G.save, localStorage]); }) === before, 'no save changes');
  console.log('PASS t_jjk');
};
