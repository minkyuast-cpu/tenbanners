// 손님 위인 명부의 연출 시험. 공통 조각과 독립 연출을 각각 실제 등록 방식으로 재생한다.
'use strict';
module.exports=async function(page,shot,L,ids,pick,before,prefix){
  const A=L.assert,ev=(f,a)=>page.evaluate(f,a);
  // 새로 설계한 위인(sk2)은 조각 이름과 박자가 달라 h_sk2 · sk2pow 가 본다
  const fresh=await ev(()=>Object.keys(DS.sk2&&DS.sk2.HERO||{}));ids=ids.filter(i=>!fresh.includes(i));pick=pick.filter(i=>!fresh.includes(i));
  // ⑤ 연출이 걸린 것: 서른 명, 기본과 각성 모두 제 연출
  var reg = await ev(function ({ids,prefix}) {
    var bad = [];
    ids.forEach(function (id) { [false, true].forEach(function (aw) { var sid = DS.wiUlt(id, aw), F = DS.SKFX[sid]; if (!F || F.guest !== id || F.tier !== (aw ? 5 : 4) || !(DS.skfx.KINDS[prefix + id] || F.own && F.motion && DS.ultMotion.solo[id])) bad.push(sid); }); });
    return bad;
  }, {ids,prefix});
  A(!reg.length, 'every new ultimate has its own effect ' + reg.join(','));
  // ② 실제로 쓴다: 기술 구경의 표본 싸움을 화면 틀(View)로 돌려 필살기를 쓰고, 제 조각이 그려졌는지와 한 프레임의 네모 수를 센다
  var run = await ev(function ({ids,prefix}) {
    var X = DS.skfx, out = [], cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:352px;height:288px;opacity:0;pointer-events:none';
    document.body.appendChild(cv);
    var err0 = X.stat.err;
    ids.forEach(function (id) {
      var w = DS.WI[id], name = prefix + id, kind = X.KINDS[name], draw0 = kind && kind.draw, row = { id: id, sk2: !!(DS.sk2 && DS.sk2.HERO[id]) };
      [false, true].forEach(function (aw) {
        var sid = DS.wiUlt(id, aw), r = DS.skillSample(w.cls, w, sid), v = new DS.View(cv), fired = false, ok = false;
        var frames = 0, most = 0, now = 0, seen = 0, thrown = '';
        if (kind) kind.draw = function (g) {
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
            if (DS.SKFX[sid].own && v.skfx.length && (kind || DS.sk2 && DS.sk2.HERO[id] || v.skfx.some(p => p.a && v.skLast[r.sim.heroId] && p.a === v.skLast[r.sim.heroId].motionState))) { now += v.skfx.length; seen++; }      // 7.4.0 명품 필살기는 제 조각을 여럿 쓴다 (ultfx.js) · sk2 로 새로 지은 필살기는 옛 동작 조각(motionState) 없이 제 조각만 쓴다
            if (now) { frames++; if (now > most) most = now; }
          }
        } catch (x) { thrown = thrown || String(x && x.message); }
        if (kind) kind.draw = draw0; v.map = null;
        row[aw ? 'x' : 'n'] = { ok: ok, runs: X.stat.runs[sid] || 0, frames: frames, pieces: seen, most: most, thrown: thrown };
      });
      out.push(row);
    });
    cv.remove();
    return { rows: out, err: X.stat.err - err0, last: X.lastErr || '' };
  }, {ids,prefix});
  var bad = run.rows.filter(function (r) {
    return !r.n.ok || !r.x.ok || !r.n.runs || !r.x.runs || r.n.frames < 8 || r.x.frames < 8 || r.n.thrown || r.x.thrown;
  });
  A(!bad.length && run.err === 0, 'all thirty cast in a real fight and drew their own piece without an error' + (bad.length ? ' BAD ' + JSON.stringify(bad) : '') + (run.err ? ' ERR ' + run.last : ''));
  // 각성: 조각 수와 한 프레임의 네모 수가 늘지 않는다 (크기와 빛깔만 바뀐다). 한 프레임의 네모는 조각 하나에 백 개를 넘지 않는다
  var heavy = run.rows.filter(function (r) { return !r.sk2 && r.x.most > r.n.most + 8 || r.n.most > 400 || r.x.most > 400; })      // sk2 로 다시 지은 영웅은 각성이 다른 장면이라 조각 수를 견주지 않는다.map(function (r) { return r.id + ':' + r.n.most + '/' + r.x.most; });
  console.log('  rects per frame (plain/awakened): ' + run.rows.map(function (r) { return r.id + ' ' + r.n.most + '/' + r.x.most; }).join(', '));
  A(!heavy.length, 'awakening adds no draw calls ' + heavy.join(','));
  // ③ 조각만 따로: 네 방향, 가볍게, 움직임 줄이기, 처음부터 끝까지. 던지는 것 없이 무언가 그려지고 조각 하나는 백 개를 넘지 않는다
  var solo = await ev(function ({ids,prefix}) {
    var X = DS.skfx, g = document.createElement('canvas').getContext('2d'), fill = g.fillRect, n = 0, bad = [], top = 0, who = '';
    g.fillRect = function () { n++; return fill.apply(this, arguments); };
    ids.forEach(function (id) {
      var kind = X.KINDS[prefix + id], empty = 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        [0, 1, 2, 3, 4, 5].forEach(function (m) {
          if (!kind) {
            // 독립 연출은 가짜 조각 하나로 그릴 수 없다. 방향마다 실제로 건 뒤 각 그림의 비용과 복구를 잰다.
            const w=DS.WI[id],sid=DS.wiUlt(id,!!(m%2)),r=DS.skillSample(w.cls,w,sid),sim=r.sim;
            const u=sim.byId[sim.heroId],v=new DS.View(g.canvas),k=d[0]||d[1];
            const foes=sim.live('enemy');
            sim.units.forEach(o=>sim.unplace(o));
            sim.units.forEach(o=>{
              const x=o.x-u.x,y=o.y-u.y;
              o.testX=5+(d[0]?x:-y)*k;o.testY=4+(d[0]?y:x)*k;
            });
            sim.units.forEach(o=>{o.x=o.testX;o.y=o.testY;sim.place(o);});
            u.face=k;
            v.setScene(sim,{rows:r.rows,theme:'grass',seed:61,pois:[],decor:[]});
            v.W=176;v.H=144;v.k=v.spd=1;v.cam={x:0,y:0};v.time=0;v.onScreen=()=>true;v.sfx=()=>{};
            v.lite=m===2||m===3;v.fxK=v.lite?.55:1;v.calmN=m>3;
            sim.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
            sim.drain();v.skClock();u.busy=0;
            const tg=DS.SKILLS[sid].tg;
            const aim=tg==='self'?null:tg==='dir'?{x:u.x+d[0],y:u.y+d[1]}:foes[0];
            if(!sim.cast(u,sid,aim,true))throw Error(sid+' cast '+d);
            g.clearRect(0,0,g.canvas.width,g.canvas.height);
            let pieces=0;
            for(let j=0;j<=70;j++){
              if(j){sim.t+=.05;sim.seqTick(.05);}
              v.time=sim.t;v.skClock();v.handle(sim.drain());v.skFrame(.05);
              const state=v.skLast[u.id].motionState,s2=DS.sk2&&DS.sk2.HERO[id];      // sk2 로 새로 지은 필살기는 제 조각(X.kind)을 모두 그려 본다
              for(const p of v.skfx)if(s2?X.KINDS[p.k]&&p.t>=0:p.a&&p.a===state){
                n=0;pieces++;
                X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v,(p.x||0)*16+8+(p.ox||0),(p.y||0)*16+8+(p.oy||0));
                if(n>top){top=n;who=id;}
                if(g.globalAlpha!==1||!g.getTransform().isIdentity)bad.push(id+':restore');
              }
            }
            if(!pieces||!g.getImageData(0,0,g.canvas.width,g.canvas.height).data.some((v,i)=>i%4===3&&v))bad.push(sid+':empty '+d+' '+m);
            return;
          }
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
  }, {ids,prefix});
  A(!solo.bad.length && solo.top <= 100, 'every piece draws in all directions and modes, at most ' + solo.top + ' rects (' + solo.who + ') ' + solo.bad.join(','));
  // ④ 눈으로 본다: 기술 구경에서 몇 사람
  for (var i = 0; i < pick.length; i++) {
    var id = pick[i], aw = i % 2 === 1;
    await ev(function ({a,prefix}) {
      var kind = DS.skfx.KINDS[prefix + a[0]];
      window.__gf = -1;
      if (kind && !kind.draw0) { kind.draw0 = kind && kind.draw; kind.draw = function (g, p, f) { window.__gf = f; return kind.draw0.apply(this, arguments); }; }
      DS.ui.closeAll(); DS.skillHall(a[0]);
    }, {a:[id,aw],prefix});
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
    await ev(function ({a,prefix}) { var kind = DS.skfx.KINDS[prefix + a]; if (kind && kind.draw0) { kind.draw = kind.draw0; delete kind.draw0; } DS.ui.closeAll(); }, {a:id,prefix});
    await L.sleep(200);
  }
  A(await ev(function () { return DS.skfx.stat.err; }) === 0, 'no effect errors');
  A(await ev(function () { return JSON.stringify([DS.G.save, localStorage]); }) === before, 'no save changes');
};
