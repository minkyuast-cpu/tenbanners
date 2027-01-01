// 천마는 전당의 자기 문서에만 기록한다. 승계 후보를 먼저 올리고, 같은 천마를 쓰러뜨린 사람끼리 거래한다.
(function (D) {
'use strict';
var N = D.skyWorld = {}, trials = new WeakMap(), LIMIT = 1000000000, KEEP = 16;
function err(code) { return { code: code || 'offline' }; }
function whole(n, lo, hi) { return typeof n === 'number' && n >= lo && n <= hi && n % 1 === 0; }
function uid(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..'; }
function token(k) { return typeof k === 'string' && /^[a-f0-9]{32}$/.test(k); }
function ticket() {
  var a = new Uint32Array(4), s = '', i;
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(a);
  else for (i = 0; i < 4; i++) a[i] = Math.random() * 4294967296;
  for (i = 0; i < 4; i++) s += ('00000000' + a[i].toString(16)).slice(-8);
  return s;
}
function db() {
  var o = D.Online;
  return o && o.st === 'ready' && !o.user && !o.room && o.db && o.db.runTransaction ? o.db : null;
}
N.canRead = function () { return !!db(); };
N.ready = function () { return !!(db() && D.Online.canW !== false && uid(D.Online.uid)); };
function run(write, work) {
  var store = db(), me = store && write && D.Online.uid, until = Date.now() + 12000;
  if (!store || (write && !N.ready())) return Promise.reject(err());
  function check() {
    if (db() !== store || (write && (!N.ready() || D.Online.uid !== me))) throw err('account');
    if (Date.now() >= until) throw err('timeout');
  }
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(err('timeout')); }, 12000);
    Promise.resolve().then(function () { check(); return work(store, me, check); }).then(function (v) {
      check(); clearTimeout(t); resolve(v);
    }).catch(function (e) { clearTimeout(t); reject(err(e && e.code)); });
  });
}
function pending(d) { return d && d.metadata && (d.metadata.hasPendingWrites || d.metadata.fromCache); }
function doc(d) {
  if (pending(d)) throw err();
  return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) ? d.data() : null;
}
// 새 시즌은 sky2만 읽고 쓴다. 구버전의 sky는 전당에 그대로 둔다.
function record(h) { return h && h.v === 1 && h.lv && h.lv.sky2 && h.lv.sky2.v === 1 ? h.lv.sky2 : null; }
// 순위는 승계 당시의 후보 수다. 나중에 후보가 전당을 떠나도 조회와 거래에서 같은 승자를 본다.
function victory(s) {
  var w = s.win;
  if (!w || !whole(w.gen, 2, LIMIT) || !whole(w.rank, 1, LIMIT) || !token(w.key) || !seq(s) ||
      !whole(s.join, w.gen - 1, LIMIT) || !whole(s.round, w.gen - 1, LIMIT) ||
      typeof w.hero !== 'string' || w.hero.length > 4096) return null;
  try {
    var hero = D.skyClean(JSON.parse(w.hero));
    if (hero) return { gen: w.gen, rank: w.rank, key: w.key, hero: hero };
  } catch (e) {}
  return null;
}
function ahead(w, top) {
  return w.gen > top.gen || (w.gen === top.gen &&
    (w.rank > top.rank || (w.rank === top.rank && w.key < top.key)));
}
// 계정마다 마지막 승계 한 건과 이번 천마가 내 결투에서 이긴 횟수만 남긴다.
// 옛 천마의 기록이 뒤늦게 도착해도 새 천마의 수에는 들어가지 않는다.
function world(snap, me) {
  if (!snap || pending(snap) || !Array.isArray(snap.docs)) throw err();
  var top = { gen: 1, key: 'first', hero: null }, mine = {}, rows = [], wins = 0;
  snap.docs.forEach(function (d) {
    var s = record(doc(d));
    if (!uid(d.id) || !s) return;
    rows.push({ id: d.id, s: s });
    if (d.id === me) mine = s;
    if (!s.win || !whole(s.win.gen, top.gen, LIMIT)) return;
    var w = victory(s);
    if (w && ahead(w, top)) top = w;
  });
  rows.forEach(function (r) {
    var s = r.s;
    if (s.round === top.gen && s.boss === top.key && whole(s.n, 1, Math.min(LIMIT, seq(s) * 100))) wins += s.n;
  });
  return { state: { gen: top.gen, key: top.key, hero: top.hero, wins: wins }, key: top.key, mine: mine, rows: rows };
}
function query(store) { return store.collection('hall').where('lv.sky2.v', '==', 1); }
function read(store, me) { return query(store).get({ source: 'server' }).then(function (s) { return world(s, me); }); }
N.read = function () {
  return run(false, function (store) { return read(store).then(function (w) { return w.state; }); });
};
N.watch = function (next, failed) {
  var store = db(), off, last = '', stopped = false, timer;
  function stop() { stopped = true; clearTimeout(timer); if (off) { off(); off = null; } }
  function wait() { if (!timer) timer = setTimeout(function () { fail(err('timeout')); }, 12000); }
  function fail(e) { if (!stopped) { stop(); if (failed) failed(err(e && e.code)); } }
  function receive(s) {
    if (stopped) return;
    if (pending(s)) { wait(); return; }
    clearTimeout(timer); timer = null;
    if (db() !== store) { fail(); return; }
    var w;
    try { w = world(s); } catch (e) { fail(e); return; }
    var stamp = w.key + ':' + w.state.wins;
    if (last !== stamp) { last = stamp; next(w.state); }
  }
  try {
    var q = query(store);
    wait();
    off = q.onSnapshot({ includeMetadataChanges: true }, receive, fail);
    if (stopped) stop();
  } catch (e) { fail(e); }
  return stop;
};
// 전투 때 읽은 상대와 내 정산 차례를 묶는다. 판 번호나 계정은 저장과 구경 화면으로 흘려보내지 않는다.
N.begin = function () {
  return run(true, function (store, me) {
    return read(store, me).then(function (w) {
      var t = { store: store, me: me, gen: w.state.gen, key: w.key, id: ticket(), before: seq(w.mine) };
      trials.set(w.state, t);
      return w.state;
    });
  });
};
function ref(t, id) { return t.store.doc('hall/' + id); }
function put(tx, t, h, s) {
  // 한 번에 lv와 lvTo만 쓴다. 전당, 결투, 구경, 두 토벌과 역대 맹주 진형은 그대로 남긴다.
  var lv = Object.assign({}, h.lv || {}, { sky2: s });
  tx.update(ref(t, t.me), { lv: lv, lvTo: h.lvTo || null });
}
// 같은 계정의 다른 창도 서로 다른 판이면 둘 다 센다. 보관한 판보다 더 오래된 재전송은 거절한다.
function seq(s) { return whole(s.seq, 0, LIMIT) ? s.seq : 0; }
function seen(s) { return Array.isArray(s.seen) ? s.seen.slice(-KEEP).filter(token) : []; }
function allowed(t, s) {
  var delta = seq(s) - t.before;
  return delta >= 0 && delta < KEEP && seen(s).indexOf(t.id) < 0 &&
    !whole(s.join, t.gen + 1, LIMIT) && !whole(s.round, t.gen + 1, LIMIT);
}
function count(t, s) {
  var old = s.boss === t.key && whole(s.n, 0, LIMIT) ? s.n : 0;
  return Object.assign({}, s, { v: 1, boss: t.key, n: Math.min(LIMIT, old + t.n), round: t.gen,
    seq: seq(s) + 1, seen: seen(s).concat([t.id]).slice(-KEEP) });
}
// 처음 온 사람은 전당의 빈 문서부터 만든다. 전당에 올리지 않은 챔프나 개인 전적은 싣지 않는다.
function submit(t, check) {
  function save() {
    check();
    return t.store.runTransaction(function (tx) {
      return tx.get(ref(t, t.me)).then(function (d) {
        check();
        var h = doc(d), s = record(h) || {};
        if (!h) {
          var b = D.hallFiveStore(), seed = b && b.me === t.me && b.db === t.store && b.seed();
          if (!seed) throw err();
          tx.set(ref(t, t.me), seed);
          return 'seed';
        }
        if (h.v !== 1 || (h.lv && h.lv.sky2 && !record(h))) throw err('version');
        if (!allowed(t, s)) return false;
        if (t.hero) {
          if (s.join !== t.gen) put(tx, t, h, Object.assign({}, s, { v: 1, join: t.gen }));
        } else put(tx, t, h, count(t, s));
        return true;
      });
    });
  }
  return save().then(function (r) { return r === 'seed' ? save() : r; });
}
// 후보 명단은 그 대의 첫 승계 전까지 늘기만 한다. 서로 명단에 있으면 거래의 재검사로 한 쪽만 이긴다.
// 명단 조회 직후 합류한 사람이 먼저 이겼다면 그 사람이 본 명단은 반드시 더 크다.
// 따라서 작은 명단으로 늦게 올린 기록은 먼저 확정한 승자를 바꾸지 못한다. 기기 시각은 쓰지 않는다.
function succeed(t, check) {
  return read(t.store, t.me).then(function (w) {
    check();
    if (w.key !== t.key || w.mine.join !== t.gen || !allowed(t, w.mine)) return;
    var group = w.rows.filter(function (r) { return r.s.join === t.gen; });
    return t.store.runTransaction(function (tx) {
      return Promise.all(group.map(function (r) { return tx.get(ref(t, r.id)); })).then(function (docs) {
        check();
        var h, s, i, d, r, win;
        for (i = 0; i < docs.length; i++) {
          d = doc(docs[i]); r = record(d);
          if (!r || r.join !== t.gen) return;
          win = victory(r);
          if (win && win.gen > t.gen) return;
          if (group[i].id === t.me) { h = d; s = r; }
        }
        if (!s || !allowed(t, s)) return;
        var next = count(t, s);
        next.win = { gen: t.gen + 1, rank: group.length, key: t.id, hero: t.hero };
        put(tx, t, h, next);
      });
    });
  });
}
N.finish = function (trial, n, hero) {
  var t = trials.get(trial);
  if (!t || !whole(n, 0, 1) || (n && hero)) return Promise.reject(err('invalid'));
  if (t.job) return t.job;
  if (t.n == null) {
    var c = null;
    try { if (hero) c = JSON.stringify(D.skyClean(hero)); } catch (e) {}
    if (hero && (!c || c === 'null' || c.length > 4096)) return Promise.reject(err('hero'));
    t.hero = c; t.n = n;
  }
  t.job = run(true, function (store, me, check) {
    if (store !== t.store || me !== t.me) throw err('account');
    var empty = !t.n && !t.hero;
    return (empty ? Promise.resolve() : submit(t, check)).then(function (ok) {
      if (ok && t.hero) return succeed(t, check);
    }).then(function () {
      check();
      return read(store, me);
    }).then(function (w) {
      // 승계 직후 다른 사람이 이어받아도 이번 판의 즉위식은 내 기록으로 보여 준다.
      var mine = t.hero && victory(w.mine);
      if (mine && mine.key === t.id && mine.gen === t.gen + 1 && w.state.gen > mine.gen) {
        // 늦게 도착한 낮은 순위의 후보도 자기 문서에는 기록이 남을 수 있다.
        var beaten = w.rows.some(function (r) {
          var s = r.s, rival = s.win && s.win.gen === mine.gen && victory(s);
          return (rival && ahead(rival, mine)) ||
            (s.round === mine.gen && token(s.boss) && s.boss !== mine.key && seq(s) > 0);
        });
        if (!beaten) return { state: w.state, status: 'won', crowned: { gen: mine.gen, hero: mine.hero } };
      }
      var won = t.hero && w.key === t.id;
      var lost = !t.hero && w.key === t.key && (empty || seen(w.mine).indexOf(t.id) >= 0);
      return { state: w.state, status: won ? 'won' : lost ? 'lost' : 'stale' };
    });
  }).catch(function (e) { t.job = null; throw e; });
  return t.job;
};
})(DS);
