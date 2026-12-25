// 소리 길에서 실제 음량과 닿는 때를 잰 뒤 전투 사건을 화면에 보낸다.
'use strict';
module.exports = async function (page, shot, L) {
  const levels = await page.evaluate(async () => {
    const a = DS.Audio, keys = a.names().sfx.filter(n => /^strike[A-Z]/.test(n)), out = {};
    for (const id of ['hit', 'crit', 'punch', 'slash', 'magic', 'arrow', ...keys]) {
      const b = await a.probe(id, { noComp:true, secs:0.6 }), d = b.getChannelData(0), w = Math.round(b.sampleRate * 0.05);
      let best = 0, peak = 0, time = 0;
      for (let i = 0; i + w <= d.length; i += w >> 1) {
        let n = 0;
        for (let k = 0; k < w; k++) n += d[i + k] * d[i + k];
        best = Math.max(best, Math.sqrt(n / w));
      }
      for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > peak) { peak = Math.abs(d[i]); time = i / b.sampleRate; }
      out[id] = { db:+(20 * Math.log10(best)).toFixed(1), peak:+peak.toFixed(2), ms:Math.round(time * 1000) };
    }
    return out;
  });
  console.log('50ms dBFS', levels);
  const regular = ['strikeEdge','strikePike','strikeFist','strikeArrow','strikeBolt'];
  L.assert(regular.every(id => Math.abs(levels[id].db - levels.hit.db) < 1.5) &&
    levels.strikeCrit.db <= levels.crit.db + 0.5 && levels.strikeCrit.db > levels.strikeGuard.db &&
    levels.strikeGuard.db > levels.strikeEdge.db && Object.values(levels).every(l => l.peak < 1), '평타는 기존 피해음 크기, 막힘과 치명타는 한 단계씩 크게');
  L.assert(levels.strikeEdge.ms < 50 && Math.abs(levels.strikeArrow.ms - 100) < 30 && Math.abs(levels.strikeBolt.ms - 140) < 30, '화살과 마법은 그림이 닿을 때 가장 크다');
  await L.newGame(page, {cls:'inf', name:'김한울'});
  await L.closeAll(page);
  const result = await page.evaluate(() => {
    DS.enterZone('dawn');
    const g = DS.G, s = g.sim, v = g.view, u = s.byId[g.sel], e = s.units.find(x => x.side === 'enemy');
    const a = DS.Audio, old = a.sfx, screen = v.onScreen, heard = [], pitch = [], starts = [];
    a.unlock(); a.set({sfx:true, bgm:false}); g.save.opt.sfx = true;
    v.onScreen = () => true;
    a.sfx = function (id, arg) {
      heard.push(id);
      if (id.startsWith('strike')) { pitch.push(arg.pitch); starts.push(arg.at); }
      return old.apply(this, arguments);
    };
    function play(events, dt = 0.4) {
      heard.length = 0;
      v.time += dt;
      v.handle(events);
      return heard.join();
    }
    const atk = {t:'atk',id:u.id,tid:e.id,tx:e.x,ty:e.y,kind:'melee'};
    const hit = {t:'hit',id:e.id,by:u.id,v:10,crit:false,type:'phys'};
    const pair = [atk, hit], r = {};
    try {
      r.weapon = ['melee','thrust','arrow','bolt'].map(kind => play([{...atk,kind},hit]));
      r.combo = pitch.slice();
      r.counter = play([{...atk,t:'ctr'},hit]);
      r.guard = play([atk,{t:'shd',id:e.id,v:4,end:false}]);
      r.broken = play([{...atk,id:e.id,tid:u.id},{t:'shd',id:u.id,v:4,end:true},{...hit,by:e.id,id:u.id}]);
      r.miss = play([atk,{t:'miss',id:e.id,by:u.id}]);
      r.poison = play([atk,{...hit,type:'poison'}]);
      r.unpaired = play([{...hit,crit:true}]);
      r.priority = play([...pair, {...atk,kind:'arrow'}, {...hit,crit:true}, ...pair]);
      r.spam = [play(pair,0.03),play(pair,0.05),play(pair,0.18)];
      r.warn = play([...pair, {t:'cast',id:e.id,tid:100,tiles:[[u.x,u.y]],dur:1}]);
      r.off = [];
      g.pause = true; r.off.push(play(pair)); g.pause = false;
      g.hold++; r.off.push(play(pair)); g.hold--;
      g.save.opt.sfx = false; a.set({sfx:false}); r.off.push(play(pair));
      g.save.opt.sfx = true; a.set({sfx:true});
      Object.defineProperty(document,'hidden',{value:true,configurable:true});
      r.off.push(play(pair)); delete document.hidden;
      v.onScreen = () => false; r.off.push(play(pair)); v.onScreen = () => true;
      const speed = v.spdV;
      v.spdV = 2; v.stop = 0;
      play([{...atk,kind:'bolt'},hit]);
      r.double = starts[starts.length-1];
      v.spdV = speed;
      u.gauge = 100; e.buffs.shd = {p:9999,t:5};
      s.drain(); s.attack(u,e);
      const real = s.drain(), random = s.rand;
      let draws = 0;
      s.rand = function () { draws++; return random.apply(this,arguments); };
      try { r.real = play(real); } finally { s.rand = random; }
      r.draws = draws;
      const nodes = [], proto = BaseAudioContext.prototype, create = proto.createGain;
      proto.createGain = function () {
        const n = create.call(this), stop = n.disconnect;
        n.disconnect = function () { this.off = true; return stop.call(this); };
        nodes.push(n);
        return n;
      };
      try { play([{...atk,kind:'bolt'},hit]); } finally { proto.createGain = create; }
      g.pause = true; DS.fieldFrame(performance.now(), []); g.pause = false;
      r.hush = nodes.length >= 3 && nodes.every(n => n.off);
    } finally { a.sfx = old; v.onScreen = screen; }
    return r;
  });
  console.log('전투', result);
  // 6.2.0: 타격 소리 뒤에 그 사람 평타의 제 소리(hf_)가 한 겹 붙는다. 여기서는 타격 소리만 견준다
  const strike = x => typeof x === 'string' ? x.split(',').filter(n => !/^hf_/.test(n)).join() : Array.isArray(x) ? x.map(strike) : x;
  ['weapon', 'counter', 'guard', 'broken', 'miss', 'warn', 'unpaired', 'poison', 'priority', 'spam', 'real'].forEach(k => { if (typeof result[k] === 'string' || Array.isArray(result[k])) result[k] = strike(result[k]); });
  L.assert(result.weapon.join() === 'strikeEdge,strikePike,strikeArrow,strikeBolt' && result.counter === 'strikeFist', '검과 창, 활과 마법, 되치기가 다르다');
  L.assert(result.combo.every((v, i, all) => !i || v > all[i-1]), '가주 연타의 높낮이를 이어 간다');
  L.assert(result.guard === 'strikeGuard' && result.broken === 'shdBreak' && result.miss === 'miss' && result.warn.startsWith('warn') && !result.warn.includes('strike'), '막음, 깨짐, 빗나감, 예고가 겹치지 않는다');
  L.assert(result.unpaired === 'crit' && result.poison === 'hit', '기술과 독의 피해음은 그대로');
  L.assert(result.priority === 'strikeCrit' && result.spam.join() === ',,strikeEdge', '혼전에는 치명타 한 번, 바로 뒤 연타는 쉰다');
  L.assert(result.double === 0.07 && result.real.includes('strikeGuard') && !result.draws, '배속에 맞춰 날아가며 실제 보호막 타격에도 전투 난수를 쓰지 않는다');
  L.assert(result.off.every(x => !x) && result.hush, '멈춤, 가림, 효과음 끔, 화면 밖은 조용하고 남은 울림도 멎는다');
};
