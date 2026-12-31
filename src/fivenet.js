// 전당에 직접 등록한 진형만 보낸다. 부대 배치와 1:1 챔프를 바꿔도 등록한 모습은 그대로다.
(function (D) {
'use strict';
var N = D.fiveNet = {}, cache = null;
function err(k) { return { code: k }; }
function clone(x) { return JSON.parse(JSON.stringify(x)); }
function owner() {
  var b = D.hallFiveStore();
  if (!b || b.me !== D.hallMe()) return (cache = null);
  if (!cache || cache.b.me !== b.me || cache.b.mock !== b.mock || cache.b.db !== b.db) {
    cache = { b: b, rows: [], version: 0 };
  }
  return cache;
}
N.ready = function () { return !!owner(); };
N.rows = function () { var s = owner(); return s ? clone(s.rows) : []; };
function run(s, work) {
  var until = Date.now() + 10000;
  function check() {
    if (owner() !== s) throw err('account');
    if (Date.now() >= until) throw err('timeout');
  }
  return new Promise(function (resolve, reject) {
    var timer = setTimeout(function () { reject(err('timeout')); }, 10000);
    Promise.resolve().then(function () { check(); return work(check); }).then(function (v) {
      clearTimeout(timer); resolve(v);
    }, function (e) { clearTimeout(timer); reject(err(e && e.code || 'offline')); });
  });
}
function data(d) {
  if (d && d.metadata && (d.metadata.fromCache || d.metadata.hasPendingWrites)) throw err('offline');
  return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) ? d.data() : null;
}
function row(id, doc) {
  var f = doc && doc.lv && doc.lv.five;
  if (!f || f.v !== 1 || doc.v !== 1) return null;
  try {
    var h = D.hallRow(id, { v: 1, name: doc.name, al: doc.al });
    var team = h && D.fiveRead(f.team);
    return team ? { id: id, name: D.hallFam(h) || '상대', team: team, plan: f.plan === 2 || f.plan === 3 ? f.plan : 1 } : null;
  } catch (e) { return null; }
}
// 최근에 1:1을 한 사람 바깥에서도 등록한 진형을 찾는다. 본인 문서는 목록 한도 밖에서도 확인한다.
function list(b) {
  var db = b.db, n = D.HALL.scanN;
  if (!db || !db.runTransaction) return b.list();
  var q = db.collection('hall').where('lv.five.v', '==', 1).limit(n);
  return q.get({ source: 'server' }).then(function (snap) {
    if (snap.metadata && (snap.metadata.fromCache || snap.metadata.hasPendingWrites)) throw err('offline');
    return snap.docs.map(function (d) { return { id: d.id, d: data(d) }; });
  });
}
N.refresh = function () {
  var s = owner();
  if (!s) return Promise.reject(err('offline'));
  if (s.read) return s.read;
  var b = s.b, version = s.version;
  s.read = run(s, function (check) {
    return list(b).then(function (docs) {
      check();
      if (docs.length < D.HALL.scanN || !b.db || docs.some(function (e) { return e.id === b.me; })) return docs;
      var ref = b.db.doc('hall/' + b.me);
      return (b.db.runTransaction ? ref.get({ source: 'server' }) : ref.get()).then(function (d) {
        docs.push({ id: b.me, d: data(d) }); return docs;
      });
    }).then(function (docs) {
      check();
      var rows = docs.map(function (x) { return row(x.id, x.d); }).filter(Boolean);
      // 조회보다 등록/해제가 먼저 끝났으면 그 결과를 옛 목록으로 되돌리지 않는다.
      if (version !== s.version) rows = rows.filter(function (r) { return r.id !== b.me; }).concat(s.rows.filter(function (r) { return r.id === b.me; }));
      s.rows = rows;
      return clone(rows);
    });
  }).then(function (rows) { s.read = null; return rows; }, function (e) { s.read = null; throw e; });
  return s.read;
};
// lvTo와 결투·구경·레이드 소식은 그대로 둔다. 전당이 비었으면 본문을 먼저 만들고 다음 쓰기에서 lv만 바꾼다.
function write(b, formation, check) {
  var db = b.db, ref = db && db.doc('hall/' + b.me);
  function change(old, tx) {
    check();
    if (!formation && !(old && old.lv && old.lv.five)) return null;
    if (!old) {
      var seed = b.seed();
      if (!seed) throw err('offline');
      delete seed.lv; delete seed.lvTo;
      if (tx) { tx.set(ref, seed); return 'seed'; }
      return (db ? ref.set(seed) : b.put(seed)).then(function () { return 'seed'; });
    }
    if (formation && old.v !== 1) throw err('version');
    var lv = Object.assign({}, old.lv || {});
    if (formation) lv.five = formation; else delete lv.five;
    var patch = { lv: lv, lvTo: old.lvTo || null };
    if (tx) { tx.update(ref, patch); return old; }
    var put = !db ? b.put(patch) : ref.update ? ref.update(patch) : ref.set(Object.assign({}, old, patch));
    return put.then(function () { return old; });
  }
  function save() {
    check();
    if (!db) return Promise.resolve(change(b.mock.docs[b.me]));
    if (db.runTransaction) return db.runTransaction(function (tx) {
      return tx.get(ref).then(function (d) { return change(data(d), tx); });
    });
    return ref.get().then(function (d) { return change(data(d)); });
  }
  function commit() { return save().then(function (v) { return v === 'seed' ? save() : v; }); }
  return b.order ? b.order(commit) : commit();
}
N.publish = function (list, plan) {
  var s = owner(), team = null;
  if (!s) return Promise.reject(err('offline'));
  if (s.writing) return Promise.reject(err('busy'));
  if (!Array.isArray(list)) return Promise.reject(err('invalid-team'));
  if (list.length) {
    try { var clean = D.fiveRead(list); if (clean) team = clone(clean); } catch (e) {}
    if (!team) return Promise.reject(err('invalid-team'));
  }
  var formation = team && { v: 1, team: team };
  if (formation && (plan === 2 || plan === 3)) formation.plan = plan;
  s.writing = true;
  return run(s, function (check) {
    return write(s.b, formation, check).then(function (doc) {
      check();
      if (doc === 'seed') throw err('missing');
      var id = s.b.me, mine = team && row(id, { v: 1, name: doc.name, al: doc.al, lv: { five: formation } });
      s.rows = s.rows.filter(function (r) { return r.id !== id; });
      if (mine) s.rows.push(mine);
      s.version++;
      return true;
    });
  }).then(function (ok) { s.writing = false; return ok; }, function (e) { s.writing = false; throw e; });
};
})(DS);
