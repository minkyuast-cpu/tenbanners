// 따끄쎄이버 — 손님 영웅 서른 명의 필살기 연출 검사 (src/wi_parody_fx.js)
//   서른 명 모두 제 연출이 걸려 있고(공용 연출이 아니다), 실제 싸움 화면에서 필살기를 쓰면 제 그림 조각이 그려지고, 오류가 없다.
//   각성해도 그리는 수가 늘지 않는다. 가볍게 · 움직임 줄이기에서도 그려진다. 저장은 건드리지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  var A = L.assert, ev = function (f, a) { return page.evaluate(f, a); };
  await page.waitForSelector('#btnNew');
  var before = await ev(function () { return JSON.stringify([DS.G.save, localStorage]); });
  // ① 걸린 것: 서른 명, 기본과 각성 모두 제 연출 (공용 연출은 guest 표시가 없다)
  var ids = await ev(function () { return DS.WI_PARODY_IDS.slice(0, 30); });      // 손님 영웅 목록의 앞 서른 명 (wi_parody · wi_parody2). 뒤에 붙는 묶음은 저마다 제 연출과 검사가 있다
  A(ids.length === 30, 'thirty guest heroes ' + ids.length);
  ids = await ev(function (L) { return L.filter(function (i) { return !(DS.sk2 && DS.sk2.HERO[i]); }); }, ids);      // 새로 설계한 위인(sk2)은 제 조각이 달라 h_sk2 가 본다
  // 시전 상태를 받아 두 겹으로 그리는 전용 연출도 실제로 등록한 이름으로 검사한다.
  await ev(function () {
    window.__guestKind = function (id) {
      var key = { doraeng: 'foldcase', beida: 'jadeglass', skat: 'stride', hunk: 'faultarm', pito: 'silkcast', nupi: 'starpress', toni: 'fluxcradle', toru: 'sunfold', tanosu: 'snapscale', narutto: 'emberfall', gonan: 'snapdial', jjangi: 'skyknot' }[id];
      return DS.skfx.KINDS[key || 'wi_guest_' + id];
    };
  });
  var reg = await ev(function (ids) {
    var bad = [];
    ids.forEach(function (id) {
      [false, true].forEach(function (aw) {
        var sid = DS.wiUlt(id, aw), F = DS.SKFX[sid];
        if (!F || F.guest !== id || F.tier !== (aw ? 5 : 4) || !window.__guestKind(id)) bad.push(sid);
      });
    });
    DS.WI_DOOM_IDS.concat(DS.WI_DAWN_IDS).forEach(function (id) { var F = DS.SKFX[DS.wiUlt(id, false)]; if (F && F.guest && !F.own) bad.push('other:' + id); });
    return bad;
  }, ids);
  A(!reg.length, 'every guest ultimate has its own effect, nobody else was touched ' + reg.join(','));
  // ② 실제로 쓴다: 기술 구경의 표본 싸움을 화면 틀(View)로 돌려 필살기를 쓰고, 제 조각이 그려졌는지와 한 프레임의 네모 수를 센다
  var run = await ev(function (ids) {
    var X = DS.skfx, out = [], cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:352px;height:288px;opacity:0;pointer-events:none';
    document.body.appendChild(cv);
    var err0 = X.stat.err;
    ids.forEach(function (id) {
      var w = DS.WI[id], kind = window.__guestKind(id), draw0 = kind.draw, row = { id: id };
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
      var kind = window.__guestKind(id), empty = 0;
      // 전투 단위, 마지막 박자와 카메라가 필요한 그림은 첫 박자가 든 구경 표본으로 검사한다.
      function sample(up) {
        if (kind === X.KINDS['wi_guest_' + id]) return null;
        var w = DS.WI[id], r = DS.skillSample(w.cls, w, DS.wiUlt(id, up)), v = new DS.View(document.createElement('canvas'));
        v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] });
        v.W = 352; v.H = 288; v.k = 2; v.cam = {x:0, y:0}; v.onScreen = function(){return true;}; v.sfx = function(){};
        v.trans = null; v.focus = null;
        for (var i = 0; i < 60; i++) {
          r.sim.update(1/30);
          if (i === 12) r.cast();
          v.frame(1/30, r.sim.drain());
          var piece = v.skfx.find(function(p){
            if (X.KINDS[p.k] !== kind || !p.a) return false;
            // 손목 침과 공은 한 번 닿고 끝나므로 그 순간을 따로 기록한다.
            return id === 'gonan' ? !!p.a.end : (p.a.beats || p.a.taps).length > 0;
          });
          if (piece) return { v:v, p:piece, at:v.gclk };
        }
        throw Error('첫 박자 ' + id);
      }
      var casts = [sample(false),sample(true)];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        [0, 1, 2, 3, 4, 5].forEach(function (m) {
          for (var f = 0; f <= 1.0001; f += .05) {
            var p = { x: 5, y: 4, up: m % 2 > 0, lean: m === 2 || m === 3, still: m > 3, dx: d[0], dy: d[1], ox: -d[0] * 48, oy: -d[1] * 48, reach: 78, beat: m, dur: .87 };
            n = 0;
            try {
              var cast = casts[m%2];
              if (cast) {
                var v = cast.v, a = cast.p.a;
                v.calmN = p.still; v.lite = p.lean; v.lowFx = false; v.fxK = 1;
                v.gclk = cast.at + f * p.dur; a.s = d[0] || d[1];
                g.save(); g.rotate(Math.atan2(d[1], d[0]));
                kind.draw(g, Object.assign({},cast.p,p,{L:1}), f, f*p.dur, v, 88,70);
                if (g.globalAlpha !== 1) bad.push(id+':alpha');
                g.restore();
              } else kind.draw(g, p, f, f * .87, null, 88, 70);
            } catch (x) { bad.push(id + ':' + x.message); }
            if (n > top) { top = n; who = id; }
            // 움직임 줄이기에서는 명중 직후 0.34초만 손목시계나 공이 보인다.
            // 네 방향의 모든 표본에서 표시와 소멸을 함께 검사한다.
            if (id === 'gonan' && p.still) {
              if (!!n !== (v.gclk - a.end.at < .34)) bad.push(id + ':still@' + f);
            } else if (!n && f > .4 && f < .6) empty++;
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
  var pick = (process.env.SHOW ? process.env.SHOW.split(',') : ['soro', 'narutto', 'toni', 'toru', 'saita', 'jjangi']).filter(function (i) { return ids.indexOf(i) >= 0; });
  for (var i = 0; i < pick.length; i++) {
    var id = pick[i], aw = i % 2 === 1;
    await ev(function (a) {
      var kind = window.__guestKind(a[0]);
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
    await ev(function (a) { var kind = window.__guestKind(a); if (kind.draw0) { kind.draw = kind.draw0; delete kind.draw0; } DS.ui.closeAll(); }, id);
    await L.sleep(200);
  }
  await ev(function () { delete window.__guestKind; });
  A(await ev(function () { return DS.skfx.stat.err; }) === 0, 'no effect errors');
  A(await ev(function () { return JSON.stringify([DS.G.save, localStorage]); }) === before, 'no save changes');
  console.log('PASS t_guestfx_a');
};
