// 원정은 지금 출전한 부대의 사본끼리 싸운다. 명부를 맞추는 일부터 사본에서 해야 본판의 차례도 그대로 남는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.expFight = {};
var waves = [
  ['goblin', 'gobArcher', 'goblin'],
  ['wolf', 'harpy', 'wolf'],
  ['skeleton', 'skelArcher', 'skeleton'],
  ['darkKnight', 'darkMage', 'gargoyle'],
  ['grok', 'orc', 'gobArcher']
];
function copy(a) { return JSON.parse(JSON.stringify(a)); }
F.create = function (save, seed) {
  if (!save || !save.chars || !save.chars[save.hero]) return null;
  var s = copy(save), party = copy(DS.partySpecs(s));
  if (!party.some(function (u) { return u.role === 'cmd'; })) return null;
  // 각 편이 두 줄씩 아홉 칸에 선다. 험한 길에 한 명이 더 들어갈 자리를 비운다.
  var reserve = Math.max(0, party.length - 17);
  if (reserve) party.length = 17;
  party.forEach(function (u) { u.hp = u.mhp; u.mp = u.mmp; u.auto = true; });
  return { seed: seed >>> 0, round: 1, flags: 0, boons: [], party: party, reserve: reserve, L: DS.partyL(s), state: 'ready' };
};
F.preview = function (run, hard) {
  var boss = run.round === waves.length, key = waves[run.round - 1][0];
  var enemy = (boss ? DS.BOSSES : DS.ENEMIES)[key];
  return { name: enemy.name, sprite: enemy.sprite, pal: enemy.pal, L: run.L,
    count: run.party.length + (hard ? 1 : 0), flags: hard ? 2 : 1 };
};
F.start = function (run, hard) {
  if (!run || run.state !== 'ready') return null;
  var p = F.preview(run, hard), i = run.round - 1, row = waves[i], boss = i === waves.length - 1;
  // 봇 inf 1, mag 2의 1·3·8·12·16·20·25·30판 앞 부대로 씨앗 1~8을 돌려 보았다.
  // 누구든 체력이 절반 밑이면 치료, 아니면 공격을 골랐을 때 다섯 판 통과는 큰길 123/128, 험한 길 77/128.
  var scale = 1 + (p.L - 1) * 0.056;
  var sim = new DS.Sim({ map: DS.ARENA.map, mode: 'scn', objective: 'all', inv: {}, seed: (run.seed + 7919 * run.round) >>> 0 });
  sim.hunt = true;
  function y(j) { return 6 + (j % 2 ? -1 : 1) * Math.ceil((j % 9) / 2); }
  copy(run.party).forEach(function (u, j) {
    if (u.hp <= 0) return;
    u.x = j < 9 ? 2 : 1; u.y = y(j); sim.add(u);
    if (u.hero) sim.heroId = u.id;
  });
  sim.leader = sim.cmds()[0].id;
  for (var j = 0; j < p.count; j++) {
    var main = boss && !j;
    var e = DS.enemySpec(j ? row[1 + (j - 1) % 2] : row[0], p.L, {
      x: j < 9 ? 7 : 8, y: y(j), grp: 'exp', boss: main ? row[0] : null, small: true, expMul: 0,
      hm: (main ? 0.83 : 1.42) * scale, am: (main ? 1.5 : 1.85) * (hard ? 1.1 : 1) * Math.pow(scale, 0.28)
    });
    sim.add(e).aggro = true;
  }
  sim.combat = true;
  sim.expFlags = p.flags; sim.expRound = run.round;
  run.state = 'fight';
  return sim;
};
F.step = function (run, sim, dt) {
  // 빠르게 보더라도 마지막 한 틱 뒤의 공격이 판정을 바꾸지 않게 한다.
  if (!sim.result) sim.update(Math.max(0, Math.min(dt, 90.000001 - sim.t - sim.acc)));
  if (!sim.result && sim.t >= 89.999999) { sim.result = 'lose'; sim.emit({ t: 'lose' }); }
  return sim.result;
};
F.finish = function (run, sim) {
  if (!sim.result || run.state !== 'fight' || sim.expRound !== run.round) return null;
  run.party.forEach(function (u) {
    var v = sim.byId[u.id];
    u.hp = v && !v.dead ? Math.min(u.mhp, v.hp) : 0;
  });
  if (sim.result === 'win') run.flags += sim.expFlags;
  run.state = sim.result === 'win' && run.round < waves.length ? 'camp' : 'done';
  return sim.result;
};
F.boon = function (run, id) {
  if (run.state !== 'camp' || ['atk', 'def', 'heal'].indexOf(id) < 0) return false;
  var revive = true;
  run.party.forEach(function (u) {
    if (id === 'heal') {
      if (!u.hp && !revive) return;
      if (!u.hp) revive = false;
      u.hp = Math.min(u.mhp, u.hp + Math.ceil(u.mhp / 2));
    } else {
      (id === 'atk' ? ['atk', 'mag'] : ['def', 'res']).forEach(function (k) { u[k] = Math.round(u[k] * 1.2); });
    }
  });
  run.boons.push(id); run.round++; run.state = 'ready';
  return true;
};
})();
