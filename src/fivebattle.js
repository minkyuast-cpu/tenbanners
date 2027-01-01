// 다섯 세대의 전투. 두 기기는 같은 차례로 두 부대와 지휘를 넣고, 한 번에 0.05초씩 간다.
// 화면의 위아래와 배속은 이 안으로 들어오지 않는다. 전당에 굳힌 기록만 읽는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// span과 rally는 틱 수, heat와 gap은 초다. 지휘와 병과별 측정 결과는 docs/FIVE.md에 남긴다.
// ORDERS=48 MEASURE=26 node tools/h_fivebattle.js
var RULE = DS.FIVE_BATTLE = { max: 90, hp: 30, heat: 18, asc: 0.43, span: 70, rally: 50, drive: 0.8, guard: [0, 0.35, 0.7], gap: 0.85 };
var half = [
  'FFFFFFFFFFFFF',
  'Fff...r...ffF',
  'F.....r.....F',
  'F..rrrrrrr..F',
  'F..r..r..r..F',
  'Ff.r..r..r.fF',
  'F..r..r..r..F',
  'F.hh..r..hh.F',
  'Ff...rrr...fF',
  'F..f.rrr.f..F'
];
// 고지 사이의 다리 셋과 여울. 바깥 두 줄도 날지 않고 건널 수 있다.
var rows = half.concat(['F~~==~=~==~~F'], half.slice().reverse());
function team(list, side) {
  var a = DS.fiveRead(list), out = [], red = side === 'enemy';
  if (!a) return null;
  // fiveRead가 만든 사본만 대수순으로 맞춘다. 같은 칸에 복귀한 뒤에도
  // 편집·등록 순서가 아니라 같은 맹주에게 같은 씨앗의 첫 행동과 충전량이 돌아간다.
  a.sort(function (x, y) { return x.g - y.g; });
  for (var i = 0; i < a.length; i++) {
    var m = a[i], id = (red ? 'fiveB' : 'fiveA') + i, r = DS.hallChampRow(id, m.c);
    if (!r || r.k !== 'lord') return null;
    var u = DS.hallSpec(r, id);
    // 무술대회의 11단 첫 레벨 기준을 빌린다. 일대일용 병과별 체력 가중치와 새 기술은 빼고
    // 본인이 익힌 기술, 장비 효과, 단계, 위인의 모습과 약점을 살린다.
    if (u.L < DS.TOURNEY.even.L) {
      var base = DS.tourneyChampSpec(r);
      u.hp = u.mhp = Math.round(base.mhp / (DS.TOURNEY.even.cls[r.cls] || 1));
      u.mp = u.mmp = base.mmp; u.atk = base.atk; u.mag = base.mag;
      u.def = base.def; u.res = base.res; u.spd = base.spd;
    }
    u.id = id; u.side = side; u.arena = 1; u.auto = true; if (red) u.arSide = 1;
    u.generation = m.g; u.slot = m.p;
    var x = 2 + m.p % 5 * 2, y = 14 + Math.floor(m.p / 5) * 2;
    u.x = red ? rows[0].length - 1 - x : x; u.y = red ? rows.length - 1 - y : y;
    u.hpK = RULE.hp; u.hp = u.mhp = Math.round(u.mhp * u.hpK);
    out.push(u);
  }
  return out;
}
// 통상 자동 전투는 한 명 남은 상대에게 큰 기술을 아낀다. 여기서는 직접 예약할 때와 같은
// 범위 계산으로 끝까지 쓴다. 회복은 범위 안에서 다친 동료를 먼저 살핀다.
function ultimate(sim, u) {
  var S = u.ult && DS.SKILLS[u.ult];
  if (!S || u.uc < 100 || (u.fx && u.fx.seal)) return false;
  var foes = sim.foes(u);
  if (!foes.length) return false;
  if (S.tg === 'self' && S.side === 'ally') {
    var targets = sim.victims(u, S, sim.areaTiles(u, S, u.x, u.y));
    var cures = S.eff.some(function (e) {
      return e.t === 'heal' || e.t === 'mend' || e.t === 'aura' || e.t === 'cleanse';
    });
    if (cures) {
      var need = targets.some(function (v) { return v.role === 'cmd' && (v.hp < v.mhp * 0.8 || DS.aiDirty(v)); });
      if (!need && S.eff[0].t === 'mend') need = !!sim.mendTgt(u, S.eff[0].r);
      if (!need) return false;
    } else if (!foes.some(function (v) { return DS.fpDist(u, v) <= 5; })) return false;
    return sim.cast(u, u.ult, null);
  }
  var target = sim.rsvTarget(u, S, foes);
  if (target) return sim.cast(u, u.ult, target.t);
  // 바짝 붙은 적도 범위 안에 들 수 있다. 사거리 안쪽의 빈칸에 조준해 본다.
  if (S.tg === 'tile' && S.rng && S.area && !S.leap && S.rng[0] > 1 &&
      foes.some(function (v) { return DS.fpDist(u, v) < S.rng[0]; })) {
    var tiles = sim.diamond(u.x, u.y, S.rng[0]), best = 0;
    tiles.forEach(function (p) {
      if (DS.fpTile(p[0], p[1], u) !== S.rng[0]) return;
      var n = sim.victims(u, S, sim.areaTiles(u, S, p[0], p[1])).length;
      if (n > best) { best = n; target = { x: p[0], y: p[1] }; }
    });
    if (target) return sim.cast(u, u.ult, target);
  }
  // 평타는 닿지만 필살기가 짧거나 비스듬히 빗나가는 자리라면 한 칸 옮겨 겨눈다.
  if ((S.tg === 'dir' || S.tg === 'self') && sim.reach(u) > 1 && sim.canStep(u) &&
      foes.some(function (v) { return DS.fpDist(u, v) <= sim.reach(u); })) {
    var steps = sim.diamond(u.x, u.y, 1), at = -1;
    for (var i = 0; i < steps.length; i++) {
      var x = steps[i][0], y = steps[i][1], k = y * sim.w + x;
      if (sim.occ[k] || sim.dz[u.side][k] || !sim.pass(u.mt,x,y) || sim.stepCost(u,k) > u.gauge) continue;
      var probe = Object.create(u); probe.x = x; probe.y = y;
      if (sim.rsvTarget(probe,S,foes)) { at = k; break; }
    }
    if (at >= 0) return sim.step(u,at);
  }
  return false;
}
function left(line) {
  var n = 0, hp = 0;
  line.forEach(function (u) { if (!u.dead) { n++; hp += Math.round(1000000 * u.hp / u.mhp); } });
  return { n: n, hp: hp };
}
// 같은 구간을 비교할 때 조기 탈락이나 경기 종료로 빠진 시간을 무피해로 세지 않는다.
DS.fiveSawUntil = function (tick, v, until) {
  return tick >= until && (!v.dead || Math.round(v.deadT * 20) >= until);
};
// 첫 지휘 전 맹주끼리 직접 주고받은 피해. 배치판과 재도전 결과에서 같은 기록을 읽는다.
DS.fiveOpening = function (opening, g) {
  var hit = opening.ally[g], by = hit ? hit.by : {}, dealt = 0;
  for (var k in opening.enemy) dealt += opening.enemy[k].by[g] || 0;
  return { by: by, count: Object.keys(by).length, received: hit ? hit.damage : 0, dealt: dealt };
};
function credit(by, g, damage) { by[g] = (by[g] || 0) + damage; }
// 양쪽 맹주끼리 마지막으로 직접 때린 틱만 남긴다. 연습·등록전에서는 아군
// 복기를 위해 최근 50틱과 지난 탈락 시각의 같은 구간도 계산한다.
DS.fiveTrace = function (side, prior, live) {
  var period, follow, latest = { ally: {}, enemy: {} }, recent = {}, compared = {}, span = RULE.rally;
  var opening = live ? null : { ally: {}, enemy: {} };
  function summary(by) {
    var ids = Object.keys(by);
    return { by: by, count: ids.length, damage: ids.reduce(function (sum, g) { return sum + by[g]; }, 0) };
  }
  return {
    // 첫 지휘가 적용되기 전까지 양쪽 맹주가 직접 받은 피해를 나눠 둔다.
    opening: function () { return period ? opening : null; },
    // 패링과 돌파는 지휘 직후, 엇박 돌파는 그 다음 구간이다. 실제로
    // 맹주끼리 주고받은 피해만 세며 두 구간을 끝까지 봐야 비교한다.
    begin: function (tick, afterFall) {
      if (live) return;
      follow = afterFall;
      period = { start: tick, received: 0, dealt: 0, late: 0, lateReceived: 0 };
    },
    exchange: function (tick) {
      if (period && tick >= period.start + 2 * span && (period.received || period.dealt || period.late || period.lateReceived))
        return period;
      return null;
    },
    hit: function (tick, v, src, damage) {
      if (src.side === v.side || src.role !== 'cmd' || damage <= 0) return;
      var g = v.generation, line = latest[v.side], by = line[g] || (line[g] = {});
      by[src.generation] = tick;
      if (!period && opening) {
        var start = opening[v.side][g] || (opening[v.side][g] = { damage: 0, by: {} });
        start.damage += damage;
        credit(start.by, src.generation, damage);
      }
      if (period && tick > period.start) {
        // 직전 패배에서 쓰러진 틱은 제외한다. 다음 지휘 때 추적을 끝낸다.
        if (follow && tick > follow.tick && src.side === side && src.generation === follow.g && !src.dead)
          follow.damage += damage;
        var elapsed = tick - period.start;
        if (elapsed <= span) {
          if (v.side === side) period.received += damage;
          else period.dealt += damage;
        } else if (elapsed <= 2 * span) {
          if (v.side === side) period.lateReceived += damage;
          else period.late += damage;
        }
      }
      if (live || v.side !== side) return;
      var ring = recent[g] || (recent[g] = []);
      var i = tick % span, row = ring[i];
      if (!row || row.tick !== tick) row = ring[i] = { tick: tick, by: {} };
      credit(row.by, src.generation, damage);
      if (prior && g === prior.g && tick > prior.tick - span && tick <= prior.tick)
        credit(compared, src.generation, damage);
    },
    attackers: function (tick, v) {
      if (v.dead) return 0;
      var by = latest[v.side][v.generation], n = 0;
      for (var g in by) if (by[g] > tick - 20) n++;
      return n;
    },
    loss: function (v) {
      var tick = Math.round(v.deadT * 20), by = {};
      (recent[v.generation] || []).forEach(function (row) {
        if (row.tick > tick - span && row.tick <= tick)
          Object.keys(row.by).forEach(function (g) { credit(by, g, row.by[g]); });
      });
      var lost = summary(by);
      if (!lost.count || lost.damage * 10 < v.mhp) return null;
      lost.tick = tick; lost.g = v.generation;
      return lost;
    },
    compare: function (tick, v) {
      if (!prior || v.generation !== prior.g || !DS.fiveSawUntil(tick, v, prior.tick)) return null;
      return summary(compared);
    }
  };
};

DS.fiveBattle = function (a, b, opt) {
  var A = team(a, 'ally'), B = team(b, 'enemy');
  if (!A || !B) return null;
  var seed = ((opt && opt.seed) | 0) || 7, order = A.concat(B), rnd = DS.rng(seed ^ 0x145b);
  // 한 틱 안에서 동시에 공격할 때 매번 아래쪽이 먼저 때리지 않도록 씨앗으로 차례를 정한다.
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1)), tmp = order[j]; order[j] = order[i]; order[i] = tmp;
  }
  var sim = new DS.Sim({ map: rows, mode: 'scn', units: order, seed: seed, inv: {} });
  function find(u) { return sim.byId[u.id]; }
  var D = { sim: sim, rows: rows.slice(), A: A.map(find), B: B.map(find), t: 0, max: RULE.max,
    tick: 0, done: false, win: null, how: null, dmg: {}, heal: {}, ults: {}, guards: {}, defeatedBy: {} };
  var block = { ally: null, enemy: null }, nextUlt = { ally: 0, enemy: 0 };
  sim.five = { regen: DS.DUEL_MOVE.regen }; sim.vs = sim.hunt = sim.combat = sim.wiNoGold = true;
  sim.hallAscUltMul = 0.6;
  sim.units.forEach(function (u) {
    u.aggro = true; u.gauge = 90; u.busy = 0.35 + sim.rand() * 0.35;
    u.uc = u.ult ? 42 + Math.floor(sim.rand() * 19) : 0;
    D.dmg[u.id] = D.heal[u.id] = D.ults[u.id] = D.guards[u.id] = 0;
  });
  // 본편은 이동비, 표적 선택, 치유와 장비가 몬스터와 가주에게 다르다. 이 판은 둘 다 가주다.
  sim.paced = function () { return true; };
  var add = sim.add, cd = sim.skCd;
  sim.skCd = function (u, S) {
    var t = cd.call(this, u, S);
    return S.ult ? t : Math.max(t, DS.DUEL_MOVE.again);
  };
  sim.add = function (s) {
    if (s.role === 'summon') {
      if (s.side === 'enemy') s.arSide = 1;
      s.arena = 1; s.hpK = RULE.hp;
    }
    return add.call(this, s);
  };
  sim.think = function (u) {
    u.idle = false;
    if (u.role !== 'cmd') return this.aiMerc(u);
    if (this.t >= nextUlt[u.side] && ultimate(this, u)) {
      if (u.uc < 100) nextUlt[u.side] = this.t + RULE.gap;
      return;
    }
    return this.aiCmd(u);
  };
  D.stats = { ally: { blocked: 0, extra: 0, perfect: 0 }, enemy: { blocked: 0, extra: 0, perfect: 0 } };
  // 엇박은 첫 50틱을 내주고 다음 50틱만 돌파한다. 대기 중에는 방어도 없다.
  D.queued = function (side) {
    var g = block[side];
    return !D.done && g && D.tick <= g.waitUntil ? g : null;
  };
  D.active = function (side) {
    var g = block[side];
    return !D.done && g && D.tick <= g.until && !D.queued(side) ? g : null;
  };
  // 연습전·등록전 복기용. 지휘에 실패하거나 한 번 방어가 소진돼도 같은 시간만 잰다.
  var watch = {};
  D.guard = function (side, grade, hits) {
    if (D.done || (side !== 'ally' && side !== 'enemy') || !Number.isInteger(grade) || grade < 0 || grade > 4) return false;
    watch[side] = hits ? { until: D.tick + RULE.rally, hits: hits } : null;
    var wait = grade === 4 ? RULE.rally : 0;
    block[side] = grade ? { grade: wait ? 3 : grade, waitUntil: wait ? D.tick + wait : -1,
      until: D.tick + wait + (grade === 1 ? RULE.span : RULE.rally), total: 0, by: {} } : null;
    if (grade >= 2) D.stats[side].perfect++;
    return true;
  };
  function direct(v, src, o) {
    return v.role === 'cmd' && src && src.side !== v.side &&
      !o.refl && !o.hz && o.type !== 'poison' && o.type !== 'burn' && o.type !== 'reflect';
  }
  // 구사일생과 불사까지 처리한 뒤, 결과표와 같은 체력 손실을 복기에 쓴다.
  sim.five.record = function (v, src, o, taken) {
    if (!direct(v, src, o)) return;
    var period = watch[v.side];
    if (opt && opt.trace) opt.trace.hit(D.tick, v, src, taken);
    if (period && D.tick <= period.until) {
      var entry = period.hits[v.generation] || (period.hits[v.generation] = { count: 0, damage: 0, by: {} });
      // 소환수가 준 피해도 전체 피격에는 들어간다. 출발 칸에는 맹주 본인의 피해만 적는다.
      if (src.role === 'cmd') credit(entry.by, src.generation, taken);
      entry.count++; entry.damage += taken;
    }
  };
  // 회피와 보호막 뒤에 돌파 → 패링 순으로 계산한다. 쓰러진 뒤의 초과 피해는 전과에서 뺀다.
  sim.fiveGuard = function (v, dmg, src, o) {
    if (dmg <= 0 || !direct(v, src, o)) return dmg;
    var def = D.active(v.side), atk = src.role === 'cmd' && D.active(src.side);
    var rate = def && RULE.guard[def.grade] || 0;
    var bonus = atk && atk.grade === 3 ? Math.round(dmg * RULE.drive) : 0;
    var hit = dmg + bonus;
    var final = rate || bonus ? Math.max(1, hit - Math.round(hit * rate)) : dmg;
    var taken = Math.min(v.hp, final);
    if (hit > dmg) {
      var extra = taken - Math.min(v.hp, Math.max(1, dmg - Math.round(dmg * rate)));
      if (extra > 0) {
        D.stats[src.side].extra += extra; atk.total += extra; credit(atk.by, src.id, extra);
        this.emit({ t: 'fiveDrive', id: src.id, v: extra });
      }
    }
    if (hit > final) {
      var cut = Math.min(v.hp, hit) - Math.min(v.hp, final);
      if (def.grade === 1) block[v.side] = null;
      if (cut > 0) {
        D.guards[v.id]++; D.stats[v.side].blocked += cut; def.total += cut; credit(def.by, v.id, cut);
        this.emit({ t: 'fiveGuard', id: v.id, grade: def.grade, by: src.id, v: cut });
      }
    }
    return final;
  };
  // 지휘가 대기 중이어도 피해와 화면의 배율은 같은 전투 틱에서 바뀐다.
  D.heat = function () { return 1 + Math.floor(D.tick / (RULE.heat * 20)); };
  // 열기는 지연 피해나 반사된 한 방에 두 번 붙지 않는다.
  var hurt = sim.hurt, heal = sim.heal;
  sim.hurt = function (v, dmg, src, o) {
    if (src && src.side !== v.side && dmg > 0 && !(o && o.refl)) {
      // 본편에서 셋이 합친 11단이 이곳에서는 다섯 자리 중 한 자리다. 소환수도 주인의 단을 따른다.
      var from = this.byId[src.owner] || src, to = this.byId[v.owner] || v;
      var k = from.tk ? RULE.asc : to.tk ? 1 / RULE.asc : 1;
      dmg = Math.max(1, Math.round(dmg * k)) * D.heat();
    }
    return hurt.call(this, v, dmg, src, o);
  };
  sim.heal = function (v, n, quiet, healer) {
    var a = heal.apply(this, arguments);
    var who = healer || v, id = who.owner || who.id;
    if (a > 0 && D.heal[id] != null) D.heal[id] += a;
    return a;
  };
  D.step = function () {
    if (D.done) return [];
    D.t = ++D.tick / 20; sim.tick(0.05);
    var l = left(D.A), r = left(D.B);
    if (!l.n || !r.n || D.tick >= D.max * 20) {
      var score = l.n - r.n || l.hp - r.hp;
      D.done = true; D.win = score > 0 ? 'ally' : score < 0 ? 'enemy' : 'draw';
      D.how = !l.n || !r.n ? 'ko' : 'time'; sim.result = D.how;
      if (D.how === 'time') D.decision = { ally: l, enemy: r };
      sim.tele.forEach(function (T) { sim.emit({ t: 'castEnd', tid: T.id, cancel: true }); });
      sim.tele = []; sim.seqClear();
    }
    var ev = sim.drain();
    ev.forEach(function (e) {
      if (e.t === 'ult') D.ults[e.id]++;
      // 직접 쓰러뜨린 맹주만 남긴다. 소환수나 출처 없는 피해를 주인에게 돌리지 않는다.
      if (e.t === 'die' && D.dmg[e.id] != null && D.dmg[e.by] != null) D.defeatedBy[e.id] = e.by;
      if (e.t !== 'hit' || !e.by) return;
      var by = sim.byId[e.by], unit = sim.byId[e.id];
      if (!by || !unit || by.side === unit.side) return;
      var id = by.owner || by.id; if (D.dmg[id] != null) D.dmg[id] += e.lost == null ? e.v : e.lost;
    });
    return ev;
  };
  // 실시간의 두 화면은 그림을 따로 그린다. 좌표와 상태, 남은 지휘은 같은 틱마다 같아야 한다.
  D.hash = function () {
    var h = 2166136261;
    function mix(x) { h = Math.imul(h ^ (x | 0), 16777619); }
    function str(k) { for (var i = 0; k && i < k.length; i++) mix(k.charCodeAt(i)); mix(0); }
    mix(seed); mix(D.tick); mix(sim.units.length); mix(sim.sq.length); mix(sim.zn.length); str(D.win);
    ['ally', 'enemy'].forEach(function (side) {
      var g = D.active(side) || D.queued(side); mix(D.queued(side) ? 4 : g && g.grade); mix(g && g.until); mix(Math.round(nextUlt[side] * 20));
    });
    sim.units.forEach(function (u) {
      str(u.id); mix(u.dead); mix(u.x); mix(u.y); mix(u.mhp); mix(Math.round(u.hp * 8));
      mix(Math.round(u.mp * 8)); mix(Math.round(u.uc * 8)); mix(Math.round(u.gauge * 8)); mix(Math.round(u.busy * 20));
      [u.cd, u.buffs, u.st].forEach(function (o) {
        for (var k in o) { var b = o[k]; str(k); mix(Math.round((typeof b === 'number' ? b : b.t) * 20)); mix(b.p); }
      });
    });
    return h >>> 0;
  };
  return D;
};
})();
