// 원정은 화면 속도나 저장 상태에 따라 결과가 달라지면 안 된다. 실제 전투와 경계 조건을 따로 검사한다.
function checkExpFight() {
  var F = DS.expFight, save = DS.G && DS.G.save || DS.newSave('연기', 'inf'), before = JSON.stringify(save);
  function ok(v, msg) { if (!v) throw Error(msg); }
  function race(dt) {
    var r = F.create(save, 17), trace = [];
    for (var j = 0; j < 5; j++) {
      var sim = F.start(r, false);
      ok(sim instanceof DS.Sim && sim.units.some(function (u) { return u.side === 'ally'; }), 'party');
      ok(!F.start(r, false) && !F.boon(r, 'heal') && !F.finish(r, sim), 'phase');
      while (!F.step(r, sim, dt)) { sim.drain(); ok(sim.t < 91, 'timeout'); }
      var result = F.finish(r, sim);
      trace.push([result, sim.t, r.party.map(function (u) { return u.hp; })]);
      if (result === 'lose' || j === 4) break;
      ok(F.boon(r, 'atk'), 'camp');
    }
    ok(r.state === 'done' && !F.boon(r, 'heal') && !F.start(r, true), 'end');
    return JSON.stringify(trace);
  }
  ok(race(0.5) === race(0.05), 'determinism');
  var r = F.create(save, 13), u = r.party[0];
  for (var i = 1; i <= 5; i++) {
    var info = F.preview(r, true), sim = F.start(r, true), actor = sim.byId[u.id];
    ok(sim.live('enemy').length === info.count && info.count === r.party.length + 1, 'preview');
    ok(actor.hp === u.hp && actor.mp === actor.mmp && !sim.inv.herb, 'carry');
    ok(i !== 5 || sim.live('enemy').some(function (e) { return e.role === 'boss'; }), 'boss');
    actor.hp = 1;
    sim.win();
    ok(F.finish(r, sim) === 'win' && !F.finish(r, sim) && r.flags === 2 * i && u.hp === 1, 'settle once');
    if (i === 5) break;
    var atk = u.atk, def = u.def;
    ok(!F.boon(r, 'invalid') && F.boon(r, ['heal', 'atk', 'def', 'heal'][i - 1]), 'boon');
    ok(i !== 1 || u.hp === 1 + Math.ceil(u.mhp / 2), 'heal');
    ok(i !== 2 || u.atk === Math.round(atk * 1.2), 'atk');
    ok(i !== 3 || u.def === Math.round(def * 1.2), 'def');
  }
  ok(!F.boon(r, 'heal') && r.flags === 10, 'complete');
  var many = DS.newSave('연기', 'inf');
  for (var j = 1; j <= 20; j++) many.mercs.push({ id: j, o: many.hero, type: 'm_sword', g: 3, L: 1, kn: 1 });
  var full = F.create(many, 1), crowd = F.start(full, true);
  ok(full.reserve === 4 && new Set(crowd.units.map(function (u) { return u.x + ',' + u.y; })).size === 35, 'positions');
  crowd.byId[full.party[1].id].dead = crowd.byId[full.party[2].id].dead = true;
  crowd.win();
  F.finish(full, crowd);
  F.boon(full, 'heal');
  ok(full.party[1].hp === Math.ceil(full.party[1].mhp / 2) && full.party[2].hp === 0, 'revive one');
  ok(F.start(full, false).live('ally').length === 16, 'downed members');
  var failed = F.create(save, 4), last = F.start(failed, false);
  last.t = 89.95;
  ok(F.step(failed, last, 0.5) === 'lose' && F.finish(failed, last) === 'lose' && failed.flags === 0 && last.t < 90.001, 'expiry');
  ok(JSON.stringify(save) === before, 'save changed');
  return 'PASS';
}
module.exports = async function (page, shot, L) {
  await L.newGame(page, { cls: 'inf', name: '연기' });
  console.log(await page.evaluate(checkExpFight));
};
if (require.main === module) {
  require('./load')();
  console.log(checkExpFight());
}
