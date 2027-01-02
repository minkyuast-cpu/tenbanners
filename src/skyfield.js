// 십만대산의 천마. 계승하는 것은 도전자 자신의 능력과 기술이다.
// 전투 중의 체력, 순찰 위치와 항복 결정은 각자 다르고 같은 대의 주인과 승수만 공유한다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var F = D.skyField = {}, api = D.skyWorld;
var VISIT = 7, LOW = 0.3, AGAIN = 60;
var ERA = 2;
F.limit = function (b) { return b.skyHero ? 75 : 33; };
F.floor = function (b) { return Math.ceil(b.mhp * .2); };
var paths = D.tenPeaks.road;
F.localState = function (s) {
  var v = s.skyLocal, hero = v && D.skyClean(v.hero);
  // 같은 대의 기존 기록을 이어받고 다음 정산부터 결투 단위로 센다.
  var wins = v && (v.wins == null ? v.kills : v.wins);
  if (v && v.era === ERA && Number.isSafeInteger(wins) && wins >= 0 && wins <= 1e9 && Number.isSafeInteger(v.gen) && v.gen <= 1e9 &&
      (v.gen === 1 && v.hero == null || v.gen > 1 && hero))
    return { era:ERA, gen:v.gen, wins:wins, hero:hero };
  return { era:ERA, gen:1, wins:0, hero:null };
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
  a.due = 0; a.way = 1; a.last = null; a.stuck = 0;
  u.skipT = u.calmT = u._invT = Infinity;
  u.busy = .45;
}
F.patrol = function (sim, u) {
  var a = sim.sky, goal = paths[a.way];
  // 도전자가 오면 서로 다가간다. 순찰은 네 칸이 모두 비었을 때만 한 걸음씩.
  var x=u.x, y=u.y;
  u.gauge=100;
  if (a.approach) sim.goNear(u,a.approach.x,a.approach.y,1,32);
  else {
    if ((x===goal[0] && y===goal[1]) || a.stuck>16) {
      a.way=(a.way+1)%paths.length; goal=paths[a.way]; a.stuck=0;
    }
    var nx=x+Math.sign(goal[0]-x), ny=y+(nx===x ? Math.sign(goal[1]-y) : 0);
    if ((x===goal[0] || y===goal[1]) && sim.fits(u,nx,ny)) sim.step(u,ny*sim.w+nx);
    else sim.go(u,function (cx,cy,cost) {
      return 100*(Math.abs(cx-goal[0])+Math.abs(cy-goal[1]))+cost;
    },40);
    a.stuck=x===u.x && y===u.y ? a.stuck+1 : 0;
  }
  u.busy=.64;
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
  a.u = null; a.ask = a.engaged = false; a.ticket = null;
  if (a.panel && a.panel.isConnected) a.panel.close();
}
function title(r) { return r.gen + '대 · ' + r.wins + '승'; }
// 모바일 체력 막대는 칭호 줄을 기술 예고에 쓴다. 긴 이름이 잘려도 승수는 앞에 남긴다.
function meter(sim) {
  var a = sim.sky;
  if (!here(sim) || D.G.bossId !== a.u.id) return;
  var box = document.getElementById('boss');
  D.G.bossTitle = a.u.title;
  box.querySelector('em').textContent = a.u.title;
  box.querySelector('b').textContent = a.state.wins + '승 · ' + a.u.name;
}
function sync(sim, state) {
  var a = sim.sky, old = a.state;
  if (a.closed || sim.result) return;
  if (a.pending) { a.pending.latest = state; return; }
  if (old && state.gen < old.gen) return;
  if (old && old.key === state.key) {
    if (old.wins === state.wins) return;
    old.wins = state.wins;
    if (a.panel) a.panel.querySelector('[data-sky-record]').textContent = old.wins + '승';
    if (a.engaged && a.u) {
      a.u.title = title(old);
      meter(sim);
    }
    a.nextFrame = 0;
    return;
  }
  var engaged = a.engaged;
  remove(sim);
  a.state = state;
  if (old) say(sim, state.gen + '대 천마 ' + desc(state) + (engaged ? ' · 주인이 바뀌어 결투가 끝났습니다.' : ' · 하늘의 주인이 바뀌었습니다.'));
  spawn(sim);
}
F.enter = function (sim, save) {
  var write = api.ready(), remote = write || api.canRead();
  var a = sim.sky = { state:null, u:null, approach:null, engaged:false, ask:false, remote:remote, readOnly:remote && !write };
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
// 승계가 확정된 순간을 기록해 둔다. 들판을 옮기거나 다음 천마의 소식이 먼저 와도
// 같은 저장에서 내 즉위식을 한 번 보여 준다. 구독으로 들은 다른 사람의 승계는 넣지 않는다.
function succeed(sim,old,crown,account) {
  if (!D.skyRite || !crown || !crown.hero || crown.gen !== old.gen+1) return;
  var s=sim.fld.save;
  if (s.skyEnding || sim.sky.house!==D.egGen(s) || (account && (!D.Online || D.Online.uid!==account))) return;
  s.skyEnding={ g:D.egGen(s), gen:crown.gen, hero:crown.hero, past:old.hero || null };
  if (D.G && D.G.save===s && D.ui) D.ui.persist();
}
// 저장 사본에서 백 년의 출생과 천수, 후계 결정을 다 끝낸 뒤 한 번에 넘긴다.
// 이전 상태에는 아직 보지 못한 즉위식만 남기므로 창을 다시 열어도 두 대가 지나지 않는다.
function validEnding(s,r) {
  return r && r.g===D.egGen(s) && Number.isSafeInteger(r.gen) && r.gen>=2 && D.skyClean(r.hero);
}
F.century = function (s) {
  var r=s.skyEnding;
  if (!validEnding(s,r) || D.egPassOn(s) || D.standOn(s)) return null;
  var next=JSON.parse(JSON.stringify(s)), opened=D.egOn(s), year=D.calNow(s).yr;
  var begin=D.egStart(next,next.skyEnding);
  if (!begin) return null;
  var passed=D.egRunAuto(next);
  if (D.egPassOn(next) || passed.years!==100 || D.calNow(next).yr!==year+100 || D.egGen(next)!==r.g+1) return null;
  if (!opened) next.eg.on=0;
  next.eg.throne={g:r.g, gen:r.gen, name:r.hero.name, year:year};
  delete next.skyEnding;
  delete next.gk; delete next.pos;
  next.zone=next.town;
  D.partySync(next);
  return next;
};
var deferred = new WeakSet();
F.celebrate = function (G) {
  var s=G.save,r=s && s.skyEnding;
  if (!r || G.hold || G.ending || G.scn || G.saveStale || document.hidden || D.cineBusy()) return;
  var sim=G.sim;
  if (!sim || (!sim.fld && sim.mode!=='town') || sim.result || sim.sky && (sim.sky.engaged || sim.sky.panel)) return;
  if (!validEnding(s,r)) { delete s.skyEnding; return; }
  if (D.egPassOn(s) || D.standOn(s) || deferred.has(r)) return;
  D.skyRite.show({past:D.skyClean(r.past),hero:D.skyClean(r.hero),gen:r.gen,ending:true,house:r.g+1},function () {
    if (G.save!==s || G.saveStale || s.skyEnding!==r) return;
    var next=F.century(s);
    if (!next) {
      deferred.add(r);
      D.ui.toast('승계를 보관했습니다. 저장을 다시 열어 주세요.');
      return;
    }
    if (sim.sky && F.active===sim) detach(sim);
    G.sim=null; G.gk=null; G.pause=false;
    G.save=next;
    D.enterZone(next.town);
    D.ui.persist();
    G.pendBan=['제'+D.egGen(next)+'대 맹주 '+D.heroCall(next),'100년 후 · '+G.zone.name,3800];
  });
};
function publish(sim, ticket, wins, hero) {
  var a = sim.sky, job = {tries:0};
  a.pending = job;
  function send() {
    api.finish(ticket, wins, hero).then(function (result) {
      a.pending = null;
      var old = a.state;
      if (result.status === 'won') succeed(sim,old,result.crowned || result.state,a.account);
      if (a.closed || sim.result) return;
      a.state = result.state; a.due = sim.t + 2;
      var fresh = job.latest;
      if (fresh && (fresh.gen > a.state.gen || fresh.key === a.state.key && fresh.wins > a.state.wins)) a.state = fresh;
      if (result.status === 'stale' || result.status !== 'won' && fresh && fresh.key !== old.key)
        say(sim, '먼저 끝난 결투가 있습니다. 천마를 다시 확인합니다.');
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
// 한 판을 항복이나 패배로 마칠 때만 천마에게 1승. 추적 취소와 시간 종료에는 기록이 없다.
function end(sim, hero, loss) {
  var a = sim.sky, r = a.state, ticket = a.ticket, wins = loss ? 1 : 0;
  remove(sim);
  if (a.remote && ticket && (hero || wins)) {
    publish(sim, ticket, wins, hero);
    return;
  }
  if (!a.remote && (hero || wins)) {
    a.state = sim.fld.save.skyLocal = {era:ERA, gen:hero ? r.gen+1 : r.gen, wins:hero ? 0 : Math.min(1e9, r.wins+wins), hero:hero || r.hero};
    if (hero) succeed(sim,r,a.state);
    else if (here(sim) && D.ui) D.ui.persist();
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
    if (sim.result) end(sim, null, sim.result === 'lose');
    else if (v.role === 'cmd') checkLow(sim);
  }
};
function engage(sim) {
  var a = sim.sky, b = a.u;
  clearOrder(sim);
  a.until = sim.t + F.limit(b);
  a.engaged = true; a.warned = false; a.low = false; a.next = 0; a.hits = Object.create(null);
  b.gcd = 0; b.gauge = 100; b.uc = 0; b.busy = .3;
  b.skipT = b.calmT = b._invT = 0; b.home = {x:b.x,y:b.y};
  sim.rouse(b); sim.lastHit = sim.t;
  b.title = title(a.state);
  if (here(sim) && D.showBoss) { D.showBoss(b); meter(sim); }
  checkLow(sim);
}
F.start = function (sim, ticket) {
  var a = sim.sky, me = lead(sim);
  if (!a || !a.u || a.u.dead || a.engaged || !me || sim.result || a.closed || a.pending ||
      (a.remote && !a.readOnly && (!ticket || ticket.key !== a.state.key))) return false;
  if (here(sim) && sim.fld.save.skyEnding) return false;
  a.house=D.egGen(sim.fld.save);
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
  if (sim.t >= a.until - 1e-8) {
    end(sim, null);
    say(sim,'결투 시간이 끝났습니다. 천마가 물러납니다.');
    return;
  }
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
// 직접 걸어서 예고 경계를 넘은 맹주만 인정한다. 밀려나거나 자동 추격하다 빗나간 경우는 제외.
// c는 시전마다 새로 만든 겨눈 칸이다. 군림보의 세 박자가 이 참조를 공유한다.
F.evade = function (sim,u,x,y) {
  if (u !== lead(sim)) return;
  var b = sim.sky.u, c = b.casting || sim.sq.find(function (q) { return q.u === b && q.sk === 'sky_step' && !q.end; });
  if (!c || !D.SKILLS[c.sk].sky) return;
  var from = false;
  for (var i=0;i<c.tiles.length;i++) {
    var t = c.tiles[i];
    if (t[0] === u.x && t[1] === u.y) return;
    if (t[0] === x && t[1] === y) from = true;
  }
  if (from) u.skyEvade = c.c;
};
F.GAP = 3;
F.opening = function (sim,b,vs) {
  if (!sim.sky || !sim.sky.engaged || b !== sim.sky.u || b.dead) return;
  var me = lead(sim);
  if (me && sim._at && me.skyEvade === sim._at && vs.indexOf(me) < 0) b.skyOpen = sim.t + F.GAP;
};
// 큰 한 방과 같은 순간의 여러 타격을 함께 제한한다. 막거나 피한 피해는 차지하지 않는다.
F.guard = function (sim, v, dmg, src) {
  var a = sim.sky, b = a.u;
  if (v === b) {
    if (v.skyOpen > sim.t) {
      // 두 칸 안에 붙어 반격한 공격자가 보너스를 받는다. 후계자는 물려받은 무공도 쓰는 대신 빈틈이 더 크다.
      var near = src && src.side === 'ally' && D.fpDist(src,v) <= 2;
      return dmg * (v.skyHero ? 3 : 1) * (near ? 2 : 1);
    }
    return Math.min(Math.max(0,v.hp-F.floor(v)), Math.max(1,Math.round(dmg*.2)));
  }
  if (a.ask) return 0;
  if (!src || !b || (src !== b && src.owner !== b.id)) return dmg;
  var hits = a.hits || (a.hits = Object.create(null));
  var cap = v.mhp * .48, h = hits[v.id] || (hits[v.id] = {left:cap,t:sim.t});
  h.left = Math.min(cap, h.left + Math.max(0,sim.t-h.t)*v.mhp*(b.skyHero ? .05 : .17));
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
F.beg = function (sim) {
  var a = sim.sky, spot = D.fieldSafeSpot(sim);
  if (!a || a.closed || !a.engaged || !a.ask || !spot || sim.result) return false;
  // 정산과 이동은 선택 즉시 한 번만 한다. 의식 중에 다른 사람이 승계해도 자비를 베푼 천마가 나온다.
  var r = a.state;
  end(sim, null, true);
  D.fieldCalm(sim, 15); sim.seqClear(); sim.rsvClear(); sim.hunt = false;
  D.fieldTeleport(sim, spot.x, spot.y);
  if (here(sim)) {
    D.G.goal = D.G.pendPoi = D.G.guideExit = null;
    if (D.G.view) { D.G.view.pan = {x:0,y:0}; D.G.view.tgt = null; }
    if (D.ui) {
      D.ui.persist();
      D.skyRite.show({mercy:true, gen:r.gen, hero:r.hero}, function () {
        say(sim, a.pending && a.pending.retry ? '천마 표식을 눌러 결과를 다시 보내세요.' : '천마가 목숨을 살려 주었습니다. 들머리로 돌아왔습니다.');
      });
    }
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
    U.esc(desc(r)) + '</h2><b data-sky-record>' + r.wins + '승</b>' +
    (danger ? '' : '<br><small>체력 ' + u.mhp.toLocaleString('ko-KR') + '</small>') + '</div></div>';
  var body = danger ?
    '<h3>천마에게 자비를 빌겠습니까?</h3><p>' + U.esc(me.name) + '의 체력 <b>' + pct + '%</b> · 천마 ' +
    Math.ceil(100*u.hp/u.mhp) + '%</p><p>목숨을 빌면 남은 체력 그대로 들머리로 돌아갑니다. ' +
    (a.readOnly ? '연습 결투는 기록에 남지 않습니다.' : '<b>천마의 1승</b>으로 기록됩니다.') + '</p>' :
    '<p>마지막 일격을 가한 이가 천마가 됩니다. 공방 1.5배, 체력 100배.</p>' +
    '<div class="sky-arts"><b>천마군림보</b> 세 번째 발길에 밀려납니다.<br><b>월식참</b> 두 칸 너비로 달려듭니다.<br><b>흑풍장</b> 멀리 있는 적을 끌어옵니다.' +
    (skill ? '<br><b>이어받은 필살기</b> ' + U.esc(skill.name) : '') + '</div>' +
    '<p><b>결투 '+F.limit(u)+'초</b> · 호신강기가 피해를 80% 줄이고 마지막 체력 20%를 지킵니다. 마지막 타격 전에 <b>비키기</b>나 직접 이동으로 붉은 칸을 벗어나세요.</p>' +
    '<p><b>빈틈 '+F.GAP+'초</b> · '+(next ? '피해 3배, 두 칸 안에서 6배' : '호신강기 해제, 두 칸 안에서 피해 2배')+'</p>';
  var tip = danger ? '' : '<p class="sky-tip">결투 중 이탈 불가 · 체력 30% 이하에서 빌기<br>' +
    (a.readOnly ? '연습 결투 · 세대와 기록은 바뀌지 않습니다.' :
      '<b>승리 시 100년 후 · 후계 자동 선택 · 전원 1레벨</b><br>'+(a.remote ? '캐릭터와 지휘관 이름이 공개됩니다.' : '이 저장에만 기록됩니다.')) + '</p>';
  var buttons = danger ? '<button class="btn" data-sky-stay>계속 싸운다</button><button class="btn gold" data-sky-beg>살려달라고 빌기</button>' :
    '<button class="btn" data-close>돌아가기</button><button class="btn gold" data-sky-start>맞선다</button>';
  var o = a.panel = U.overlay('<div class="sky-info">' + intro + body + '</div>' + tip + '<div class="sky-keys">' + buttons + '</div>', 'modal center sky-card' + (danger ? ' sky-low' : ''));
  if (D.skyArt) {
    var portrait = o.querySelector('.sky-head span');
    portrait.appendChild(D.skyArt.portrait(u));
    if (!danger && next && D.skyRite) {
      var replay = document.createElement('button');
      replay.type = 'button'; replay.className = 'sky-replay'; replay.textContent = '즉위식 보기';
      replay.onclick = function () {
        if (!here(sim) || a.panel !== o || a.state !== r) return;
        o.close();
        D.skyRite.show({hero:next, gen:r.gen, replay:true},function () {});
      };
      portrait.appendChild(replay);
    }
  }
  o.onclose = function () { a.panel = null; };
  if (danger) {
    o.querySelector('[data-sky-stay]').onclick = function () { a.ask = false; o.close(); };
    o.querySelector('[data-sky-beg]').onclick = function () { if (a.panel === o && here(sim)) F.beg(sim); };
    return;
  }
  var start = o.querySelector('[data-sky-start]');
  start.onclick = function () {
    function go(ticket) {
      if (!here(sim) || a.panel !== o || u !== a.u) return;
      o.close();
      if (ticket && (ticket.key !== r.key || ticket.wins > r.wins)) {
        sync(sim, ticket);
        if (ticket.key !== r.key) return;
      }
      if (F.start(sim, ticket)) U.A('ok');
    }
    if (!a.remote || a.readOnly) { go(null); return; }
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
  var write = api.ready(), remote = write || api.canRead();
  if (remote !== a.remote || remote && (a.account !== D.Online.uid || a.readOnly !== (remote && !write))) {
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
  if (a.ask && !a.panel) card(sim, true);
  if (a.nextFrame > now && a.badge.hidden === a.engaged) return;
  a.nextFrame = now + 250;
  a.badge.hidden = a.engaged;
  if (a.engaged) return;
  var me = lead(sim), who = a.u, label = who ? who.name : '천마';
  var sub = a.pending ? a.pending.retry ? '결과 다시 전송' : '결과 전송 중' :
    a.approach ? '추적 취소' : who && me ? D.fpDist(who, me) + '칸 · ' + a.state.wins + '승' :
    a.error ? '연결 재시도' : a.state ? '다시 오는 중' : '확인 중';
  if (label !== a.label) { a.label = label; a.badge.querySelector('b').textContent = label; }
  if (sub !== a.sub) { a.sub = sub; a.badge.querySelector('small').textContent = sub; }
};
})(DS);
