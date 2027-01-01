// 대전시민천문대의 천마. 계승하는 것은 도전자 자신의 능력과 기술이다.
// 전투 중의 체력, 순찰 위치와 퇴각 결정은 각자 다르고 같은 대의 주인과 처치 수만 공유한다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var F = D.skyField = {}, api = D.skyWorld;
var VISIT = 7, LOW = 0.3, AGAIN = 60;
var paths = [[70,28],[70,21],[62,21],[62,27]];
F.localState = function (s) {
  var v = s.skyLocal, hero = v && D.skyClean(v.hero);
  if (v && Number.isSafeInteger(v.kills) && v.kills >= 0 && v.kills <= 1e9 && Number.isSafeInteger(v.gen) && v.gen <= 1e9 &&
      (v.gen === 1 && v.hero == null || v.gen > 1 && hero))
    return { gen:v.gen, kills:v.kills, hero:hero };
  return { gen:1, kills:0, hero:null };
};
function here(sim) { return !!(D.G && D.G.sim === sim && D.G.save === sim.fld.save && !D.G.ending && !sim.result); }
function say(sim, text) { if (D.ui && here(sim)) D.ui.toast(text, 3800); }
function desc(s) {
  var h = s.hero;
  return h ? h.name + (h.own ? ' (' + h.own + ')' : '') : '이천상';
}
function lead(sim) {
  var u = sim.byId[sim.leader];
  return u && !u.dead && u.side === 'ally' && u.role === 'cmd' ? u : sim.cmds()[0];
}
function spawn(sim) {
  var a = sim.sky, p = paths[0], spec = D.skySpec(a.state.hero, p[0], p[1]);
  // 오른쪽 입구로 통하는 길을 막지 않게 북쪽의 넓은 터에서 순찰을 시작한다.
  var u = a.u = sim.add(spec);
  if (!u) { a.due = sim.t + 3; return; }
  a.due = 0; a.slain = 0; a.way = 1; a.last = null; a.stuck = 0;
  u.skipT = u.calmT = u._invT = Infinity;
  u.busy = .45;
}
F.patrol = function (sim, u) {
  var a = sim.sky, goal = paths[a.way];
  // 한쪽이 막히면 다른 길로 계속 걷는다. 일반 몬스터의 경계나 자동 사냥에 끼어들지 않는다.
  if (D.fpTile(goal[0], goal[1], u) === 0 || a.stuck > 2) {
    a.way = (a.way + 1) % paths.length; goal = paths[a.way]; a.stuck = 0;
  }
  var x = u.x, y = u.y;
  u.gauge = 100; sim.goNear(u, goal[0], goal[1], 0, 24);
  a.stuck = x === u.x && y === u.y ? a.stuck + 1 : 0;
  u.busy = .9;
};
function clearOrder(sim) {
  var a = sim.sky, me = a.approach;
  if (me && a.u && me.order && me.order.tid === a.u.id) me.order = null;
  a.approach = null;
}
function remove(sim) {
  var a = sim.sky, b = a.u;
  clearOrder(sim);
  if (b) {
    if (!b.dead) sim.flee(b);
    if (sim._wDmL) sim._wDmL = sim._wDmL.filter(function (d) { return d.by !== b; });
    sim.hz = sim.hz.filter(function (h) {
      var src = sim.byId[h.by];
      return src !== b && !(src && src.owner === b.id);
    });
    sim.units.forEach(function (u) {
      if (u.side === 'ally' && u.sk2S) Object.keys(u.sk2S).forEach(function (k) {
        if (u.sk2S[k].by === b.id) D.sk2.off(sim,u,k,'dead');
      });
      if (u._wSt && u._wSt.by === b.id) delete u._wSt;
      if (u.side === 'ally' && !u.dead && u.st) Object.keys(u.st).forEach(function (k) {
        if (u.st[k].by === b.id) {
          delete u.st[k]; sim.emit({t:'statusEnd',id:u.id,s:k});
        }
      });
      if (!u.dead && u.owner === b.id) sim.flee(u);
      if (u.order && u.order.tid === b.id) u.order = null;
    });
    sim.tele = sim.tele.filter(function (t) {
      if (t.u !== b && t.u.owner !== b.id) return true;
      t.u.casting = null; sim.emit({t:'castEnd',tid:t.id,cancel:true}); return false;
    });
    sim.reDanger();
  }
  a.rite = null; a.u = null; a.ask = a.engaged = false; a.ticket = null;
  if (a.panel && a.panel.isConnected) a.panel.close();
}
function sync(sim, state) {
  var a = sim.sky, old = a.state;
  if (a.closed || sim.result) return;
  if (a.pending) { a.pending.latest = state; return; }
  if (old && state.gen < old.gen) return;
  if (old && old.key === state.key) {
    old.kills = Math.max(old.kills, state.kills);
    return;
  }
  var engaged = a.engaged;
  remove(sim);
  a.state = state;
  if (old) say(sim, state.gen + '대 천마 ' + desc(state) + (engaged ? ' · 주인이 바뀌어 결투가 끝났습니다.' : ' · 하늘의 주인이 바뀌었습니다.'));
  spawn(sim);
}
F.enter = function (sim, save) {
  var a = sim.sky = { state:null, u:null, approach:null, engaged:false, slain:0, ask:false, remote:api.ready() };
  if (!a.remote) sync(sim, F.localState(save));
  else a.account = D.Online.uid;
};
function watch(sim) {
  var a = sim.sky;
  if (a.unwatch) a.unwatch();
  a.error = false;
  a.unwatch = api.watch(function (v) {
    if (!here(sim) || a.closed || sim.sky !== a) return;
    a.error = false; sync(sim, v);
  }, function () {
    a.error = true; a.check = Date.now() + 15000;
  });
}
function succeed(sim, old) {
  if (!here(sim) || !D.skyRite) return;
  var a = sim.sky;
  a.rite = { past:old.hero, gen:a.state.gen, hero:a.state.hero };
}
function publish(sim, ticket, slain, hero) {
  var a = sim.sky, job = {tries:0};
  a.pending = job;
  function send() {
    api.finish(ticket, slain, hero).then(function (result) {
      a.pending = null;
      if (a.closed || sim.result) return;
      var old = a.state;
      a.state = result.state; a.due = sim.t + 2;
      var fresh = job.latest;
      if (fresh && (fresh.gen > a.state.gen || fresh.key === a.state.key && fresh.kills > a.state.kills)) a.state = fresh;
      if (result.status === 'won' && a.state.key === result.state.key) succeed(sim,old);
      else say(sim, result.status === 'stale' || fresh && fresh.key !== old.key ?
        '먼저 끝난 결투가 있습니다. 천마를 다시 확인합니다.' : '천마가 길을 떠났습니다.');
    }, function (e) {
      // 같은 판을 다시 보내므로 첫 응답만 사라져도 두 번 세지 않는다. 패배 후 화면이 바뀌어도 두 번 더 시도한다.
      if (api.ready() && D.Online.uid === a.account && job.tries < 2 &&
          !(e && /^(permission-denied|invalid|hero|version|account)$/.test(e.code))) {
        setTimeout(send, ++job.tries * 1800); return;
      }
      if (a.closed || sim.result || e && e.code === 'account') { a.pending = null; return; }
      job.retry = send;
      say(sim, '결과 전송을 마치지 못했습니다. 천마 표식을 눌러 다시 보낼 수 있어요.');
    });
  }
  send();
}
function end(sim, hero) {
  var a = sim.sky, r = a.state, ticket = a.ticket, slain = a.slain;
  remove(sim);
  if (a.remote && ticket && (hero || slain)) {
    publish(sim, ticket, slain, hero);
    return;
  }
  if (!a.remote && (hero || slain)) {
    a.state = sim.fld.save.skyLocal = hero ? {gen:r.gen+1, kills:0, hero:hero} : {gen:r.gen, kills:r.kills+slain, hero:r.hero};
    if (hero) succeed(sim,r);
    if (here(sim) && D.ui) D.ui.persist();
  }
  a.due = sim.t + (hero ? 3 : 8);
}
F.down = function (sim, v, by) {
  var a = sim.sky;
  if (!a.engaged) return;
  if (v === a.u) {
    var hero = D.skySnap(sim.fld.save, sim, by && by.side === 'ally' ? by : a.last);
    if (!hero) say(sim, '마지막 일격을 가한 이가 없어 천마가 돌아옵니다.');
    end(sim, hero);
  } else if (v.side === 'ally') {
    if ((v.role === 'cmd' || v.role === 'merc') && by && (by === a.u || by.owner === a.u.id)) a.slain++;
    if (sim.result) end(sim, null);
    else if (v.role === 'cmd') checkLow(sim);
  }
};
function engage(sim) {
  var a = sim.sky, b = a.u;
  clearOrder(sim);
  a.engaged = true; a.warned = false; a.low = false; a.next = 0; a.hits = Object.create(null);
  b.gcd = 0; b.gauge = 100; b.uc = 0; b.busy = .3;
  b.skipT = b.calmT = b._invT = 0; b.home = {x:b.x,y:b.y};
  sim.rouse(b); sim.lastHit = sim.t;
  b.title = a.state.gen + '대 · ' + a.state.kills + '명 처치';
  if (here(sim) && D.showBoss) D.showBoss(b);
  checkLow(sim);
}
F.start = function (sim, ticket) {
  var a = sim.sky, me = lead(sim);
  if (!a || !a.u || a.u.dead || a.engaged || !me || sim.result || a.closed || a.pending ||
      (a.remote && (!ticket || ticket.key !== a.state.key))) return false;
  a.ticket = ticket; a.approach = me;
  if (D.skyMarch && here(sim)) D.skyMarch(me, a.u);
  else sim.setOrder(me.id, {t:'attack', tid:a.u.id});
  if (D.fpDist(me,a.u) <= VISIT) engage(sim);
  return true;
};
F.tick = function (sim) {
  var a = sim.sky, b = a.u;
  if (!b) {
    if (a.due && sim.t >= a.due && !a.pending) spawn(sim);
    return;
  }
  if (a.approach) {
    var m = a.approach;
    if (m.dead || !m.order || m.order.tid !== b.id) clearOrder(sim);
    else if (D.fpDist(m,b) <= VISIT) engage(sim);
  }
  if (!a.engaged) return;
  if (!b.aggro) { end(sim, null); return; }
  checkLow(sim);
};
function checkLow(sim) {
  var a = sim.sky, me = lead(sim);
  if (!me || a.ask) return;
  if (a.lowId !== me.id) { a.lowId = me.id; a.low = a.warned = false; }
  // 30% 선을 회복했다 다시 넘으면 1분 안에도 다시 묻는다. 계속 낮아도 매 틱 묻지는 않는다.
  var low = me.hp > 0 && me.hp <= me.mhp * LOW;
  if (low && (!a.low || sim.t >= a.next)) warn(sim);
  a.low = low;
}
function warn(sim) {
  var a = sim.sky;
  a.lowId = lead(sim).id;
  a.ask = a.warned = a.low = true;
  a.next = sim.t + AGAIN;
}
// 천마가 전용 무공의 마지막 타격을 맹주에게 맞히지 못하면 호신강기가 걷힌다.
F.GAP = 3;
F.opening = function (sim,b,vs) {
  if (!sim.sky || !sim.sky.engaged || b !== sim.sky.u || b.dead) return;
  var me = lead(sim);
  if (me && vs.indexOf(me) < 0) b.skyOpen = sim.t + F.GAP;
};
// 큰 한 방과 같은 순간의 여러 타격을 함께 제한한다. 막거나 피한 피해는 차지하지 않는다.
F.guard = function (sim, v, dmg, src) {
  var a = sim.sky, b = a.u;
  if (v === b) return !(v.skyOpen > sim.t) ? Math.max(1,Math.round(dmg*.35)) : dmg;
  if (a.ask) return 0;
  if (!src || !b || (src !== b && src.owner !== b.id)) return dmg;
  var hits = a.hits || (a.hits = Object.create(null));
  var cap = v.mhp * .48, h = hits[v.id] || (hits[v.id] = {left:cap,t:sim.t});
  h.left = Math.min(cap, h.left + Math.max(0,sim.t-h.t)*v.mhp*.17);
  h.t = sim.t;
  var soft = b.skyHero ? dmg/(1+dmg/(v.mhp*.64)) : dmg;
  var n = Math.min(Math.floor(h.left), Math.floor(v.mhp*.35), Math.round(soft));
  if (!n) return 0;
  h.left -= n;
  if (sim.fld && v.hp > v.mhp*LOW && v.hp-n <= v.mhp*LOW && v === lead(sim)) {
    // 같은 틱의 추가타보다 먼저 묻는다. 첫 질문 때만 여유를 남겨 회복을 반복해도 무적이 되지 않는다.
    n = Math.min(n,v.hp-(a.warned ? 1 : Math.max(1,Math.floor(v.mhp*.15))));
    warn(sim);
  }
  return n;
};
F.retreat = function (sim) {
  var a = sim.sky, spot = D.fieldSafeSpot(sim);
  if (!a || !a.engaged || !spot || sim.result) return false;
  end(sim, null);
  D.fieldCalm(sim, 15); sim.seqClear(); sim.rsvClear(); sim.hunt = false;
  D.fieldTeleport(sim, spot.x, spot.y);
  if (here(sim)) {
    D.G.goal = D.G.pendPoi = D.G.guideExit = null;
    if (D.G.view) { D.G.view.pan = {x:0,y:0}; D.G.view.tgt = null; }
    if (D.ui) { D.ui.persist(); say(sim, '천마에게서 물러나 들머리로 돌아왔습니다.'); }
  }
  return true;
};

// 작은 지도와 별도로 접어 둔 도전 표식 하나만 쓴다. 발을 디딘 뒤에는 전투 화면을 비운다.
function card(sim, danger) {
  var a = sim.sky, r = a.state, u = a.u, me = lead(sim), U = D.ui;
  if (!u || !me || a.panel || !here(sim)) return;
  var next = u.skyHero, pct = Math.max(1, Math.floor(100 * me.hp / me.mhp)), skill = next && D.SKILLS[next.ult];
  var intro = '<div class="sky-head"><span></span><div><small>' +
    (a.remote ? '모두의 천마' : '이 저장의 천마') + ' · ' + r.gen + '대</small><h2>' +
    U.esc(desc(r)) + '</h2><b>' + (r.kills + a.slain) + '명 처치</b></div></div>';
  var body = danger ?
    '<h3>물러나시겠습니까?</h3><p>' + U.esc(me.name) + '의 체력 <b>' + pct + '%</b> · 천마 ' +
    Math.ceil(100*u.hp/u.mhp) + '%</p><p>지금 떠나면 남은 체력 그대로 들머리로 돌아갑니다.</p>' :
    '<h3>누가 천마를 이을까요?</h3><p>마지막 일격을 가한 이의 분신이 기술을 그대로 이어받습니다. 공방은 1.5배, 체력은 20배입니다.</p>' +
    '<div class="sky-arts"><b>천마군림보</b> 세 번째 발길에 밀려납니다.<br><b>월식참</b> 두 칸 너비로 달려듭니다.<br><b>흑풍장</b> 멀리 있는 적을 끌어옵니다.' +
    (skill ? '<br><b>이어받은 필살기</b> ' + U.esc(skill.name) : '') + '</div>' +
    '<p><b>호신강기</b>가 피해를 65% 막습니다. 세 무공의 마지막 타격을 피하면 3초간 풀립니다.</p>' +
    '<p class="sky-tip">체력이 30% 이하면 물러날 수 있습니다.' +
    (a.remote ? ' 승계하면 캐릭터와 지휘관 이름이 공개됩니다.' : ' 이곳의 기록은 다른 접속자에게 전해지지 않습니다.') + '</p>';
  var buttons = danger ? '<button class="btn" data-sky-stay>계속 싸운다</button><button class="btn gold" data-sky-flee>도망간다</button>' :
    '<button class="btn" data-close>돌아가기</button><button class="btn gold" data-sky-start>맞선다</button>';
  var o = a.panel = U.overlay(intro + body + '<div class="sky-keys">' + buttons + '</div>', 'modal center sky-card' + (danger ? ' sky-low' : ''));
  if (D.skyArt) o.querySelector('.sky-head span').appendChild(D.skyArt.portrait(u));
  o.onclose = function () { a.panel = null; };
  if (danger) {
    o.querySelector('[data-sky-stay]').onclick = function () { a.ask = false; o.close(); };
    o.querySelector('[data-sky-flee]').onclick = function () { F.retreat(sim); };
    return;
  }
  var start = o.querySelector('[data-sky-start]');
  start.onclick = function () {
    function go(ticket) {
      if (!here(sim) || a.panel !== o || u !== a.u) return;
      o.close();
      if (ticket && ticket.key !== r.key) { sync(sim, ticket); return; }
      if (F.start(sim, ticket)) U.A('ok');
    }
    if (!a.remote) { go(null); return; }
    start.disabled = true; start.textContent = '확인 중';
    api.begin().then(go, function () {
      if (a.panel !== o) return;
      start.disabled = false; start.textContent = '다시 확인';
      o.querySelector('.sky-tip').textContent = '현재 천마를 확인할 수 없습니다. 연결을 확인해 주세요.';
    });
  };
}
F.open = function (sim) {
  var a = sim.sky, f = sim.fld;
  if (!here(sim) || !a || a.panel || a.engaged || D.G.hold) return;
  if (a.pending) {
    var retry = a.pending.retry;
    if (retry) { a.pending.retry = null; retry(); }
    return;
  }
  if (a.approach) { clearOrder(sim); return; }
  if (f.amb || f.boss && !f.boss.far) { say(sim, '지금 맞선 무리부터 상대하세요.'); return; }
  if (!a.u) {
    if (a.error) a.check = 0;
    else say(sim, '천마가 돌아오고 있습니다.');
    return;
  }
  card(sim, false);
};
function detach(sim) {
  var a = sim.sky;
  if (a.engaged && a.slain) end(sim, null);
  a.closed = true;
  if (a.panel && a.panel.isConnected) a.panel.close();
  if (a.unwatch) a.unwatch();
  if (a.badge) a.badge.remove();
  F.active = null;
}
F.frame = function (sim, now) {
  if (F.active && F.active !== sim) detach(F.active);
  var a = sim && sim.sky, G = D.G;
  if (!a || a.closed) return;
  if (!here(sim)) { detach(sim); return; }
  var remote = api.ready();
  if (remote !== a.remote || remote && a.account !== D.Online.uid) {
    remove(sim); detach(sim);
    F.enter(sim,sim.fld.save); a = sim.sky;
  }
  if (!a.badge) {
    F.active = sim;
    var b = a.badge = document.createElement('button');
    b.id = 'skyTrail'; b.type = 'button';
    b.innerHTML = '<span></span><b></b><small></small>';
    b.onclick = function () { F.open(sim); };
    document.getElementById('s-game').appendChild(b);
  }
  if (a.remote && (!a.unwatch || a.error && Date.now() >= a.check)) watch(sim);
  if (a.rite && !a.panel && !G.hold) {
    var rite = a.rite;
    a.rite = null;
    a.panel = D.skyRite.show(rite, function () {
      a.panel = null;
      if (!a.u && !a.pending) a.due = sim.t + .35;
    });
  }
  if (a.ask && !a.panel) card(sim, true);
  if (a.nextFrame > now && a.badge.hidden === a.engaged) return;
  a.nextFrame = now + 250;
  a.badge.hidden = a.engaged;
  if (a.engaged) return;
  var me = lead(sim), who = a.u, label = who ? who.name : '천마';
  var sub = a.pending ? a.pending.retry ? '결과 다시 전송' : '결과 전송 중' :
    a.approach ? '추적 취소' : who && me ? D.fpDist(who, me) + '칸 · ' + a.state.kills + '명 처치' :
    a.error ? '연결 재시도' : a.state ? '다시 오는 중' : '확인 중';
  if (label !== a.label) { a.label = label; a.badge.querySelector('b').textContent = label; }
  if (sub !== a.sub) { a.sub = sub; a.badge.querySelector('small').textContent = sub; }
};
})(DS);
