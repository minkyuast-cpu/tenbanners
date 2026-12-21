// 음량은 실제 효과음 길로 50ms 창의 최대 RMS를 잰다. 화면 검사는 실제 걸음과 지역 전환을 함께 본다.
'use strict';
module.exports = async function (page, shot, L) {
  const levels = await page.evaluate(async () => {
    const a = DS.Audio, keys = a.names().sfx.filter(n => /^(walk|land)[A-Z]/.test(n)), out = {};
    for (const id of keys) {
      const b = await a.probe(id, { noComp:true, secs:2.3 }), d = b.getChannelData(0), w = Math.round(b.sampleRate * 0.05);
      let best = 0;
      for (let i = 0; i + w <= d.length; i += w >> 1) {
        let n = 0;
        for (let k = 0; k < w; k++) n += d[i + k] * d[i + k];
        best = Math.max(best, Math.sqrt(n / w));
      }
      out[id] = +(20 * Math.log10(best)).toFixed(1);
    }
    return out;
  });
  console.log('50ms dBFS', levels);
  L.assert(Object.keys(levels).length >= 17 && Object.values(levels).every(x => x > -49 && x < -37), '소리가 들리고 조작음보다 작다');
  await L.newGame(page, { cls:'inf', name:'김한울' });
  await L.closeAll(page);
  await page.evaluate(() => {
    const a = DS.Audio, old = a.sfx, g = DS.G, sim = g.sim;
    a.unlock(); a.set({sfx:true, bgm:false}); g.save.opt.sfx = true;
    window.heard = [];
    a.sfx = function (id, arg) {
      if (/^(walk|land)[A-Z]|^step$/.test(id)) heard.push(id);
      return old.apply(this, arguments);
    };
    sim.setOrder(sim.leader, { t:'move', x:9, y:6 });
  });
  await page.waitForFunction(() => heard.includes('walkStone') && DS.G.sim.byId[DS.G.sel].y === 6, null, {timeout:6000});
  L.assert(await page.evaluate(() => !heard.includes('step') && heard.filter(x => x === 'walkStone').length <= 4), '해밀의 길에서 선두의 발소리만 난다');
  const r = await page.evaluate(() => {
    const g = DS.G, sim = g.sim, lead = sim.byId[sim.leader], orig = lead.mt;
    let t = performance.now() + 2000;
    function frame(dt, mt, id, all) {
      heard.length = 0; lead.mt = mt;
      DS.fieldFrame(t += dt, [{t:'move', id:id || sim.leader, x:9, y:6}]);
      return (all ? heard : heard.filter(n => n.startsWith('walk'))).join();
    }
    const gait = [frame(250,'horse'), frame(75,'horse'), frame(500,'fly'), frame(600,'foot','other')];
    const off = [];
    function checkOff() { off.push(frame(20000,orig,null,true)); }
    g.pause = true; checkOff(); g.pause = false;
    g.save.opt.sfx = false; DS.Audio.set({sfx:false}); checkOff();
    g.save.opt.sfx = true; DS.Audio.set({sfx:true});
    const m = DS.ui.overlay('','modal'); checkOff(); m.close();
    Object.defineProperty(document,'hidden',{value:true,configurable:true}); checkOff(); delete document.hidden;
    sim.combat = true; checkOff(); g.view.sfx('step'); sim.combat = false;
    const battle = heard.includes('step');
    const zones = {};
    for (const id of Object.keys(DS.ZONES)) {
      DS.enterZone(id);
      heard.length = 0;
      DS.fieldFrame(t += 20000, []);
      DS.fieldFrame(t += 2600, []);
      zones[id] = heard.filter(n => n.startsWith('land')).join();
    }
    return {gait, off, battle, zones};
  });
  console.log('지역별 소리', r.zones);
  L.assert(r.gait.join() === 'walkHoof,,walkWing,', '발굽과 날개를 구별하고 연속 소리와 다른 부대 발소리를 거른다');
  L.assert(r.off.every(x => !x) && r.battle, '멈춤, 효과음 끔, 창, 화면 가림, 싸움에서는 쉬고 전투 발소리는 그대로다');
  L.assert(Object.keys(r.zones).length >= 13 && Object.values(r.zones).every(x => /^land\w+$/.test(x)) &&
    r.zones.coast === 'landSurf' && r.zones.end === 'landEmber', '마을과 열두 지역에서 그 땅의 소리가 한 번씩 난다');
  // 파도의 뒷소리가 창을 가린 뒤 새로 시작하지 않는지도 본다.
  const quiet = await page.evaluate(async () => {
    const t = performance.now() + 800000, voices = [], proto = BaseAudioContext.prototype, create = proto.createGain;
    DS.enterZone('coast'); DS.fieldFrame(t, []);
    proto.createGain = function () {
      const g = create.call(this), disconnect = g.disconnect;
      g.disconnect = function () { this.off = true; return disconnect.call(this); };
      voices.push(g);
      return g;
    };
    try { DS.fieldFrame(t + 2700, []); } finally { proto.createGain = create; }
    const m = DS.ui.overlay('', 'modal');
    DS.fieldFrame(t + 2750, []);
    await new Promise(resolve => setTimeout(resolve, 200));
    const ok = voices.length >= 3 && voices.every(g => g.off || g.gain.value < 0.0001);
    m.close();
    return ok;
  });
  L.assert(quiet, '창이 열리면 이미 시작한 파도와 예약한 울림이 모두 멎는다');
};
