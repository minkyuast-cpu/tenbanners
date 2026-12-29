// 고대신의 밤. 전당에 이미 올린 챔프와 자기 문서의 실시간 칸만 쓴다.
// 한 사람의 누적 기록 하나를 교체한다. 뒤늦은 입장, 퇴장, 재접속도 합계에 한 번만 들어간다.
(function (D) {
'use strict';
var FIRST = D.sunRaid.first - D.sunRaid.lobby;
var DAY = D.sunRaid.day, clockGap = 0, checked = 0, clockJob = null, current = null, joining = false;
function transport(N, KEY, field, course) {
var R = D.sunRaid;
function error(code) { return { code: code }; }
function timeout(p, ms) {
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(error('timeout')); }, ms || 10000);
    Promise.resolve(p).then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
  });
}
function okId(s) { return typeof s === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(s) && s !== '.' && s !== '..'; }
function whole(n, a, b) { return typeof n === 'number' && n >= a && n <= b && n % 1 === 0; }
function text(s) {
  if (typeof s !== 'string') return '';
  var t = Array.from(s.slice(0, 120).replace(/[\x00-\x1f\x7f-\x9f<>\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 44).join('');
  return (D.NAME_BAN || []).some(function (word) { return t.toLowerCase().indexOf(String(word).toLowerCase()) >= 0; }) ? '' : t;
}
function valid(o) { return !!(o && o.db && !o.room && !o.user && o.st === 'ready'); }
N.ready = function () { var o = D.Online; return valid(o) && o.canW !== false && okId(o.uid); };
N.hero = function () {
  var h = D.hallLive && D.hallLive.me();
  return h && h.c && !h.fr ? D.hallChampRow('me', h.c) : null;
};
N.now = function () { return Date.now() + clockGap; };
// 첫 입장 전에 같은 사이트의 날짜로 기기 시계를 맞춘다. 쓰기 뒤에는 저장소의 밀리초 시각으로 다시 맞춘다.
N.clock = function () {
  if (clockJob) return clockJob;
  var start = Date.now();
  if ((checked && start - checked >= 0 && start - checked < 120000) || typeof location === 'undefined' ||
      location.hostname !== 'minkyuast-cpu.github.io' || typeof fetch !== 'function') return Promise.resolve(N.now());
  clockJob = timeout(fetch('./manifest.webmanifest?clock=' + start, { method: 'HEAD', cache: 'no-store', credentials: 'omit' }), 3500)
    .then(function (r) {
      var end = Date.now(), ms = Date.parse(r.headers.get('Date'));
      if (r.ok && isFinite(ms) && end - start < 3000) { clockGap = Math.round(ms + 500 - (start + end) / 2); checked = end; }
    }).catch(function () {}).then(function () { clockJob = null; return N.now(); });
  return clockJob;
};
function docData(d) {
  return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) ? d.data() : null;
}
function stamp(d) {
  var a = d && d.server;
  return a && typeof a.toMillis === 'function' ? Math.round(a.toMillis()) : d.at;
}
function champ(id, c) {
  if (typeof c !== 'string' || c.length > 2800) return null;
  try {
    var h = D.hallRow(id, { v: 1, c: JSON.parse(c) });
    return h && h.champ;
  } catch (e) { return null; }
}
function saveMarker(k) { return typeof k === 'string' && /^[a-zA-Z0-9_-]{6,80}$/.test(k); }
function readyAt(v) { return whole(v, 0, D.sunRaid.length + 10000) ? v : 0; }
function row(id, s, hall) {
  if (!okId(id) || !s || s.key !== KEY || !whole(s.d, course ? R.bell.day : 0, 36500)) return null;
  var start = FIRST + s.d * DAY, at = stamp(s), hero = champ(id, s.c), cap = D.sunRaid.maxHp(s.d);
  if (!hero || !whole(at, start - 30000, start + DAY * 2) || !whole(s.joined, start - 30000, at + 10000) ||
      !whole(s.x, 0, 10) || !whole(s.y, 4, 13) || !whole(s.hp, 0, 20000) || !whole(s.dmg, 0, cap) ||
      !whole(s.tick, -1, D.sunRaid.maxTick) || !whole(s.kind, 0, 3)) return null;
  var bounds = D.sunRaid.schedule(start);
  if (s.dmg && !whole(s.act, Math.max(bounds.go, s.joined - 10000), Math.min(bounds.end - 1, at + 10000))) return null;
  // 서버 시각과 공격 간격으로도 나올 수 없는 기록은 공용 체력과 추첨 양쪽에서 뺀다.
  if (s.dmg) {
    var elapsed = s.act - Math.max(bounds.go, s.joined - 10000);
    var limit = D.sunRaid.limit(elapsed);
    if (s.dmg > limit || s.act > N.now() + 10000) return null;
  }
  var ct = whole(s.ct, s.joined - 10000, at + 10000) ? s.ct : 0;
  // 전당과 같은 이름 거르개. 입장 당시 챔프는 그대로 두고 공개 지휘관 이름만 읽는다.
  var info = hall && D.hallRow(id, { v: 1, al: hall.al, name: hall.name });
  var owner = info && D.hallFam(info);
  hero.own = owner && owner !== hero.name ? owner : '';
  return { id: id, hero: hero, d: s.d, joined: s.joined, at: at, x: s.x, y: s.y, hp: s.hp, dmg: s.dmg,
    late: course && whole(s.late, 0, s.dmg) && s.act >= bounds.go + course.reveal ? s.late : 0,
    fight: D.sunRaid.readFight(s.fight), claimed: saveMarker(s.claim), paid: saveMarker(s.prize), offDraw: s.offDraw === 1, heavy: readyAt(s.heavy), light: readyAt(s.light), busy: readyAt(s.busy),
    retryAt: whole(s.retryAt, bounds.go, bounds.end + D.sunRaid.retryMs) ? s.retryAt : 0,
    returned: whole(s.returned, 0, D.sunRaid.length - 1) ? s.returned : 0,
    tick: s.tick, kind: s.kind, act: whole(s.act, s.joined - 10000, at + 10000) ? s.act : 0,
    dead: s.dead === 1 || s.hp === 0, active: s.active === 1 && at <= N.now() + 10000 && N.now() - at < 30000,
    ct: ct, chat: ct ? text(s.chat) : '', win: s.win === 1 ? 1 : 0, stop: whole(s.stop, start + D.sunRaid.lobby, at + 10000) ? s.stop : 0 };
}
// 첫날 종료 뒤 늦은 전송으로 표의 합이 달라졌다. 확정된 한 좌석만 대조한다.
// 표시 이름, 현재 챔프, 기여 순위와 무관하며 계정 번호나 저장 표를 코드에 싣지 않는다.
var firstSeat = '';
function ticket(r) { return KEY + '|' + r.d + '|' + r.id + '|' + r.joined; }
function closedFirst(r) { return r.d === 0 && N.now() >= FIRST + D.sunRaid.lobby + D.sunRaid.intro + D.sunRaid.length + 12000; }
function markFirst(r) {
  if (closedFirst(r)) r.settled = firstSeat === ticket(r) ? 1 : -1;
  return r;
}
function verifyFirst(list) {
  return Promise.all(list.map(function (r) {
    if (!closedFirst(r) || firstSeat) return markFirst(r);
    var k = ticket(r);
    return digest(k).then(function (tag) {
      if (tag === '0972cfa551d6db0f53e95dcbb25faa8a2c9edc8eac363f0fd89a922fc66a8be1') firstSeat = k;
      return markFirst(r);
    });
  }));
}
function rows(snap) {
  var by = Object.create(null);
  (snap.docs || []).forEach(function (doc) {
    var h = docData(doc), r = row(doc.id, h && h.lv && h.lv[field], h);
    if (r && (!by[r.id] || by[r.id].at < r.at)) by[r.id] = r;
  });
  return Object.keys(by).sort().map(function (k) { return course ? by[k] : markFirst(by[k]); });
}
function query(db) { return db.collection('hall').where('lv.' + field + '.key', '==', KEY); }
N.read = function () {
  var o = D.Online;
  if (!valid(o)) return Promise.reject(error('offline'));
  return N.clock().then(function () { return timeout(query(o.db).get({ source: 'server' })); }).then(function (s) {
    if (s.metadata && (s.metadata.fromCache || s.metadata.hasPendingWrites)) throw error('offline');
    return course ? rows(s) : verifyFirst(rows(s));
  });
};
// 입장과 수정은 모두 해당 계정 한 장의 트랜잭션이다. 다른 창이 자리를 넘겨받으면 예전 창은 쓸 수 없다.
function change(owner, fn, peers) {
  var ref = owner.db.doc('hall/' + owner.id), until = Date.now() + 10000;
  function apply(tx) {
    // 수령할 때만 해당 회차의 공개 문서를 함께 읽는다. 다른 당첨자가 먼저 받아 갔다면 재시도할 때 알 수 있다.
    var other = (peers || []).map(function (id) { return tx.get(owner.db.doc('hall/' + id)); });
    return Promise.all([tx.get(ref)].concat(other)).then(function (docs) {
      var doc = docs[0];
      if (!N.ready() || D.Online.uid !== owner.id || D.Online.db !== owner.db) throw error('account');
      if (Date.now() > until) throw error('timeout');
      var h = docData(doc);
      if (!h) throw error('not-found');
      var old = h.lv && h.lv[field];
      return Promise.resolve(fn(h, old && old.key === KEY ? old : null, peers ? rows({ docs: docs }) : null)).then(function (s) {
        if (!s) return true;
        if (!N.ready() || D.Online.uid !== owner.id || D.Online.db !== owner.db) throw error('account');
        var lv = Object.assign({}, h.lv || {}); lv[field] = s;
        return Promise.resolve(tx.update(ref, { lv: lv, lvTo: h.lvTo || null })).then(function () { return s; });
      });
    });
  }
  return timeout(owner.db.runTransaction ? owner.db.runTransaction(apply) : apply({
    get: function (r) { return r.get({ source: 'server' }); },
    update: function (r, data) { return r.update(data); }
  }));
}
// prize는 참가 보상, claim은 추첨 당첨자만 기록한다. 수령 순서가 돌림판에 영향을 주지 않는다.
// 토벌마다 장비 하나만 계정과 저장에 묶고, 로컬 저장이 끊겨도 그 저장으로만 다시 받을 수 있다.
N.claim = function (day, saveKey, special) {
  if (!N.ready() || !D.Online.db.runTransaction || !D.sunRaid || !saveMarker(saveKey)) return Promise.resolve(false);
  var owner = { id: D.Online.uid, db: D.Online.db };
  function entitled(rows) {
    var result = D.sunRaid.cleared(rows, !!course);
    if (!result || result.unconfirmed || result.day !== day || !result.list.some(function (r) { return r.id === owner.id; })) return false;
    if (result.list.filter(function (r) { return r.claimed; }).length > 1) return false;
    return !!(result.winner && result.winner.id === owner.id) === (special !== false);
  }
  return N.read().then(function (a) {
    if (!entitled(a)) throw error('claim');
    var peers = a.filter(function (r) { return r.d === day && r.id !== owner.id; }).map(function (r) { return r.id; });
    return change(owner, function (h, old, confirmed) {
      var me = row(owner.id, old);
      if (!me || me.d !== day || !entitled(confirmed) || (old.prize && old.prize !== saveKey) ||
          (old.claim && old.claim !== saveKey)) throw error('claim');
      // 일반 검 수령을 먼저 기록한 당첨자도 처음 받았던 저장에서만 교환한다.
      if (!course && special !== false && old.prize === saveKey && !old.claim &&
          confirmed.some(function (r) { return r.id === owner.id && r.settled === 1; })) {
        return Object.assign({}, old, { claim: saveKey });
      }
      if (old.prize || old.claim) {
        if (!!old.claim !== (special !== false)) throw error('claim');
        return;
      }
      var next = Object.assign({}, old, { prize: saveKey, win: 1 });
      if (special !== false) next.claim = saveKey;
      return next;
    }, peers);
  }).then(function () { return true; }, function () { return false; });
};
// 복귀는 전당 문서의 사망 시각과 자리표를 다시 확인한 뒤 한 번만 한다.
// 최초 입장, 챔프, 마지막 타격, 누적 피해는 그대로 두어 같은 사람 몫이 둘로 나뉘지 않는다.
function retry(id, s) {
  var R = D.sunRaid, now = N.now(), b = R.schedule(FIRST + s.d * DAY), t = now - b.go;
  if (!s.dead || s.stop || s.win || s.claim || !s.retryAt || now < R.returnAt(s.d, s.retryAt) || now >= b.end) return;
  var hero = champ(id, s.c);
  if (!hero) return;
  Object.assign(s, (course || R).spawn(s.d, t), { hp: R.stats(hero).hp, dead: 0, returned: t, retryAt: 0,
    fight: null, heavy: 0, light: 0, busy: 0 });
}
function assign(s, p) {
  var last = s.fight ? s.fight.t : s.returned || 0;
  if (whole(p.x, 0, 10)) s.x = p.x;
  if (whole(p.y, 4, 13)) s.y = p.y;
  if (whole(p.tick, -1, D.sunRaid.maxTick)) s.tick = Math.max(s.tick, p.tick);
  ['heavy', 'light', 'busy'].forEach(function (k) { s[k] = Math.max(readyAt(s[k]), readyAt(p[k])); });
  // 기술로 회복해도 쓰러진 기록은 되돌리지 않는다. 마나와 재사용도 같은 전송에 묶는다.
  var f = D.sunRaid.readFight(p.fight);
  if (f && !s.dead && !s.stop && !s.win && (!s.fight || f.t >= s.fight.t)) {
    s.fight = f;
    if (whole(p.hp, 0, 20000)) s.hp = Math.min(2592, p.hp);
  } else if (whole(p.hp, 0, 20000) && !s.dead) s.hp = Math.min(s.hp, p.hp);
  if (!s.dead && !s.stop && !s.win && whole(p.dmg, s.dmg + 1, D.sunRaid.hp)) {
    // 마감 전에 누른 공격만, 느린 전송은 정산이 끝나기 전 10초까지만 받는다.
    var bounds = D.sunRaid.schedule(FIRST + s.d * DAY), now = N.now();
    if (now < bounds.end + 10000 && whole(p.act, Math.max(bounds.go, s.act, s.joined - 10000), Math.min(bounds.end - 1, now + 5000))) {
      if (course && p.act >= bounds.go + course.reveal && whole(p.late, s.late || 0, (s.late || 0) + p.dmg - s.dmg)) s.late = p.late;
      s.dmg = Math.min(D.sunRaid.maxHp(s.d), p.dmg);
      s.act = p.act; if (whole(p.kind, 0, 3)) s.kind = p.kind;
    }
  }
  if (!s.dead && (p.dead || s.hp === 0)) {
    s.dead = 1; s.hp = 0;
    // 절전 뒤 밀린 공격을 정산한 경우에도 실제로 쓰러진 공격부터 5분을 센다.
    var R = D.sunRaid, round = R.schedule(FIRST + s.d * DAY), end = Math.min(N.now(), round.end);
    var hit = whole(p.fell, last, end - round.go) && (course || R).hazard(s.d, p.fell);
    s.retryAt = (hit && hit.hit === p.fell ? round.go + p.fell : end) + R.retryMs;
  }
  if (N.now() >= FIRST + s.d * DAY + D.sunRaid.lobby) { s.chat = ''; s.ct = 0; }
  else if (typeof p.chat === 'string') { s.chat = text(p.chat); s.ct = s.chat ? (whole(p.ct, 1, N.now() + 5000) ? p.ct : N.now()) : 0; }
  if (!s.stop && whole(p.stop, FIRST + DAY * s.d + D.sunRaid.lobby, N.now() + 5000)) s.stop = p.stop;
  if (p.win) s.win = 1;
  if (p.active != null) s.active = p.active ? 1 : 0;
}
function date(s) {
  s.at = N.now();
  if (D.OnlineBE && D.OnlineBE.ts && typeof window !== 'undefined' && window.firebase && window.firebase.firestore) s.server = D.OnlineBE.ts();
  else delete s.server;
  return s;
}
// 이번 회차의 추첨 제외 명단은 전당의 지휘관 이름을 기준으로 대조하고, 입장 기록에는 자격만 남긴다.
function digest(s) {
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (data) {
    return Array.from(new Uint8Array(data), function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  });
}
function drawSeat(h) {
  var name = typeof h.name === 'string' ? h.name.trim().normalize('NFC') : '';
  if (!name) return Promise.resolve(0);
  return digest(KEY + '|' + name).then(function (tag) {
    return tag === '02148a58d26b3d2762472ebd6e701f2e80ba6f33020890a0e94bc0dd3a6b161a' ? 1 : 0;
  });
}
function enter(owner, day, init) {
  return change(owner, function (h, old) {
    var t = N.now(), start = FIRST + day * DAY, s;
    if (!whole(day, course ? R.bell.day : 0, 36500) || t < start || t >= D.sunRaid.schedule(start).end) throw error('day');
    if (old && (old.d > day || (old.d !== day && (old.claim || old.win)))) throw error('finished');
    owner.rejoined = !!(old && old.d === day);
    if (owner.rejoined) {
      if (!row(owner.id, old)) throw error('invalid');
      s = Object.assign({}, old);
    } else {
      // 챔프가 바뀌어도 이 판에서는 입장할 때의 기록과 같은 능력치로 싸운다.
      var c = JSON.stringify(h.c), hero = champ(owner.id, c);
      if (!hero) throw error('champ');
      s = { key: KEY, c: c, joined: t, d: day, x: 5, y: 11, tick: -1, hp: D.sunRaid.stats(hero).hp, dmg: 0, dead: 0,
        act: 0, kind: 0, chat: '', ct: 0, stop: 0, win: 0 };
      assign(s, { x: init.x, y: init.y, tick: init.tick });
    }
    s.active = 1; s.seat = owner.seat; s.serial = 0;
    if (course) return date(s);
    if (s.offDraw === 0 || s.offDraw === 1) return date(s);
    return drawSeat(h).then(function (off) { s.offDraw = off; return date(s); });
  });
}
function listen(owner, first, onRows, onError) {
  var ended = false, writing = false, timer, beat, off, last = Date.now(), batch = null;
  var measured = -1, sent = first.at - clockGap, serial = 0;
  var session = { id: owner.id, me: row(owner.id, first), rejoined: owner.rejoined };
  current = session;
  function clear() {
    ended = true; clearTimeout(timer); clearInterval(beat);
    if (typeof off === 'function') { off(); off = null; }
    if (current === session) current = null;
  }
  function fail(e) {
    if (ended) return;
    clear();
    if (batch) { batch.done(false); batch = null; }
    if (onError) onError(e);
  }
  function receive(snap) {
    if (ended || (snap.metadata && (snap.metadata.fromCache || snap.metadata.hasPendingWrites))) return;
    var at = Date.now();
    for (var i = 0; i < snap.docs.length; i++) {
      var doc = snap.docs[i]; if (doc.id !== owner.id) continue;
      var h = docData(doc), mine = h && h.lv && h.lv[field];
      if (!mine || mine.seat !== owner.seat) return fail(error('replaced'));
      if (mine.server && typeof mine.server.toMillis === 'function' && measured !== serial && mine.serial === serial && at >= sent && at - sent < 2000) {
        measured = serial;
        // 자기 쓰기의 왕복만 잰다. 남이 낸 시각으로 내 전투 시계를 움직이지 않는다.
        var gap = Math.round(stamp(mine) - (sent + at) / 2);
        if (isFinite(gap) && Math.abs(gap - clockGap) < 8000) { clockGap = checked ? Math.round((clockGap * 3 + gap) / 4) : gap; checked = at; }
      }
      break;
    }
    onRows(rows(snap));
  }
  function flush() {
    if (!batch || writing) return;
    clearTimeout(timer);
    var wait = batch.urgent ? 0 : last + 1500 - Date.now();
    if (wait > 0 && wait <= 1500) { timer = setTimeout(flush, wait); return; }
    var b = batch; batch = null; writing = true; sent = last = Date.now();
    var n = ++serial;
    function finish(ok) { b.done(ok); writing = false; flush(); }
    change(owner, function (h, old) {
      if (!old || old.seat !== owner.seat) throw error('replaced');
      if (old.serial >= n) throw error('stale');
      var s = Object.assign({}, old, { serial: n });
      assign(s, b.patch);
      if (b.patch.retry && b.patch.active !== false) retry(owner.id, s);
      return date(s);
    }).then(function (s) {
      session.me = row(owner.id, s); finish(true);
    }, function (e) {
      if (/^(replaced|account|permission-denied|unauthenticated|resource-exhausted|not-found)$/.test(e && e.code)) fail(e);
      finish(false);
    });
  }
  // 이동과 타격은 같은 전송에 모은다. 한 번의 통신이 끝나기 전에는 다음 것을 쓰지 않는다.
  session.send = function (patch, urgent) {
    if (ended) return Promise.resolve(false);
    if (!batch) {
      var b = batch = { patch: {}, urgent: false };
      b.task = new Promise(function (resolve) { b.done = resolve; });
    }
    var queued = batch, p = queued.patch;
    if (patch) {
      var oldDmg = p.dmg, oldStop = p.stop, oldDead = p.dead, oldWin = p.win;
      var timers = { heavy: readyAt(p.heavy), light: readyAt(p.light), busy: readyAt(p.busy) };
      Object.assign(p, patch);
      Object.keys(timers).forEach(function (k) { p[k] = Math.max(timers[k], readyAt(p[k])); });
      if (oldStop) p.stop = oldStop;
      if (oldDead) p.dead = 1;
      if (oldWin) p.win = 1;
      if (oldStop || oldWin || (oldDmg && !(p.dmg >= oldDmg))) p.dmg = oldDmg;
    }
    if (urgent) queued.urgent = true;
    flush();
    return queued.task;
  };
  session.close = function () {
    if (ended) return Promise.resolve(false);
    var out = session.send({ active: false, chat: '' }, true);
    clear(); return out;
  };
  var q = query(owner.db);
  try {
    off = D.OnlineBE && owner.db.runTransaction && (q.onSnapshot.length === 0 || q.onSnapshot.length >= 3) ? q.onSnapshot({ includeMetadataChanges: true }, receive, fail) : q.onSnapshot(receive, fail);
  } catch (e) { clear(); throw e; }
  if (ended) { clear(); throw error('offline'); }
  beat = setInterval(function () {
    if (ended || writing || batch || (session.me && session.me.stop)) return;
    var delay = N.now() < FIRST + first.d * DAY + D.sunRaid.lobby ? 20000 : 7000;
    if (Date.now() - last >= delay) session.send({}, true);
  }, 1000);
  return session;
}
N.join = function (day, initial, onRows, onError) {
  if (!N.ready()) return Promise.reject(error('offline'));
  if (joining || current || (D.liveNet && D.liveNet.busy())) return Promise.reject(error('busy'));
  if (!N.hero()) return Promise.reject(error('champ'));
  var o = D.Online, owner = { db: o.db, id: o.uid, seat: Date.now().toString(36) + Math.random().toString(36).slice(2, 10) };
  joining = true;
  return N.clock().then(function () { return enter(owner, day, initial || {}); }).catch(function (e) {
    if (!e || (e.code !== 'not-found' && e.code !== 'champ') || !D.hallPublish) throw e;
    return D.hallPublish(true).then(function () { return enter(owner, day, initial || {}); });
  }).then(function (s) { joining = false; return listen(owner, s, onRows, onError); }, function (e) { joining = false; throw e; });
};
// 기왕 있던 결투·구경 통신은 같은 칸 안의 다른 키만 바꿔, 이긴 뒤에도 참여 기록이 사라지지 않게 한다.
N.liveFields = function (db, to, o) {
  var f = typeof window !== 'undefined' && window.firebase && window.firebase.firestore;
  if (!db.runTransaction || !f || !f.FieldValue || !f.FieldValue.delete) return { lvTo: to, lv: o };
  var patch = { lvTo: to };
  'st to k v n why of c pt al sd h ga g ha x so w at f no off z nm ch cw'.split(' ').forEach(function (k) {
    if (!o || !Object.prototype.hasOwnProperty.call(o, k)) patch['lv.' + k] = f.FieldValue.delete();
  });
  if (o) Object.keys(o).forEach(function (k) { if (k !== 'sun' && k !== 'bell') patch['lv.' + k] = o[k]; });
  return patch;
};
}
transport(D.sunNet = {}, 'sun261227_2230', 'sun', null);
if (D.sunRaid.bell) transport(D.bellNet = {}, 'bell270101', 'bell', D.sunRaid.bell.live);
})(DS);
