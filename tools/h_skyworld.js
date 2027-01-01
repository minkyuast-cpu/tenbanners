// 실제 전당에 접속하지 않고 다른 창, 늦은 합류, 거래 재시도와 통신 두절을 재현한다.
'use strict';
const assert = require('assert').strict, fs = require('fs'), path = require('path'), vm = require('vm');
const D = require('./load')();
const src = fs.readFileSync(path.join(__dirname, '../src/skyworld.js'), 'utf8');
const docs = {}, version = {}, listeners = new Set();
let metadata = {}, writes = 0, retries = 0;
function copy(v) { return JSON.parse(JSON.stringify(v)); }
function deferred() { let resolve; const wait = new Promise(r => { resolve = r; }); return { wait, resolve }; }
function doc(id) {
  const data = docs[id] && copy(docs[id]);
  return { id, exists: !!data, data: () => data };
}
function snapshot() {
  const ids = Object.keys(docs).filter(id => docs[id].lv && docs[id].lv.sky2 && docs[id].lv.sky2.v === 1);
  return { docs: ids.reverse().map(doc), metadata };
}
function broadcast() { listeners.forEach(cb => cb(snapshot())); }
function hero(name) {
  const h = D.skyClean({ name, own: '노을', cls:'inf', L:1, w:'', a:'', spd:12, mv:1, mt:'foot', rng:[1,1],
    basic:1, crit:.1, drain:0, ultP:1, ultR:1, hp:100, mp:30, atk:11, mag:4, def:9, res:3, skills:[] });
  assert(h); return h;
}
function client(id, timer) {
  const db = {
    collection(name) {
      assert.equal(name, 'hall');
      return { where(k, op, v) {
        assert.equal(k, 'lv.sky2.v'); assert.equal(op, '=='); assert.equal(v, 1);
        return {
          async get(opt) {
            assert.equal(opt.source, 'server');
            const snap = snapshot();
            if (db.hold) { const f = db.hold; db.hold = null; await f(); }
            return snap;
          },
          onSnapshot(opt, cb, failed) {
            assert.equal(opt.includeMetadataChanges, true);
            db.failure = failed; listeners.add(cb); cb(snapshot());
            return () => listeners.delete(cb);
          }
        };
      }};
    },
    doc(p) { assert.match(p, /^hall\/[a-z0-9]+$/); return p.slice(5); },
    // 먼저 읽은 문서가 한 장이라도 바뀌면 Firestore처럼 함수를 다시 실행한다.
    async runTransaction(work) {
      for (let i = 0; i < 25; i++) {
        const seen = {}; let write;
        const result = await work({
          get(x) { assert(!write); seen[x] = version[x]; return Promise.resolve(doc(x)); },
          set(x, data) {
            assert.equal(x, id); assert(!docs[x]); assert(!('lv' in data || 'lvTo' in data));
            write = copy(data);
          },
          update(x, data) {
            assert.equal(x, id); assert(docs[x]); assert.equal(Object.keys(data).sort().join(','), 'lv,lvTo');
            const h = docs[x];
            assert.equal(data.lvTo, h.lvTo || null);
            for (const k in h.lv) if (k !== 'sky2') assert.deepEqual(data.lv[k], h.lv[k]);
            assert(!/account|secret|mail|signedin/.test(JSON.stringify(data.lv.sky2)));
            write = { ...h, ...copy(data) };
          }
        });
        if (write && db.legacy) {
          docs[id].lv.sky = db.legacy; db.legacy = null;
          version[id] = (version[id] || 0) + 1; broadcast();
        }
        if (Object.keys(seen).some(x => version[x] !== seen[x])) { retries++; continue; }
        if (write) {
          if (db.denied) throw {code:'permission-denied'};
          const prior = docs[id]?.lv?.sky2?.seq || 0;
          docs[id] = write; version[id] = (version[id] || 0) + 1; writes++;
          broadcast();
          if (db.lost && write.lv && write.lv.sky2 && write.lv.sky2.seq > prior) {
            db.lost = false; throw {code:'unavailable'};
          }
        }
        return result;
      }
      throw Error('거래 재시도 한도');
    }
  };
  const Online = { st: 'ready', db, uid:id, canW:true };
  const DS = { Online, skyClean:D.skyClean, hallFiveStore() { return { me:id, db, seed:() => ({v:1, name:'하늘', c:null}) }; } };
  vm.runInNewContext(src, { DS, setTimeout, clearTimeout, crypto:require('node:crypto').webcrypto, ...timer });
  return { online: Online, db, net: DS.skyWorld };
}
async function run() {
  // 이전 시즌의 승자와 참전 기록을 남겨도 새 시즌은 초대 천마부터다.
  const legacy = { v:1, join:36, round:37, boss:'a'.repeat(32), n:11, seq:15,
    win:{ gen:37, rank:1, key:'a'.repeat(32), hero:JSON.stringify(hero('예전')) } };
  docs.legacy = { v:1, lv:{ sky:copy(legacy) } };
  docs.aa = { v:1, c:{ name:'전당' }, lvTo:'other', lv:{ sky:copy(legacy), st:'play', w:{x:1}, five:{ v:1 }, sun:{ d:1 }, bell:{ d:2 } } };
  const a = client('aa'), b = client('bb'), c = client('cc'), guest = client(null);
  assert(a.net.ready()); assert(guest.net.canRead() && !guest.net.ready());
  await assert.rejects(guest.net.begin(), e => e.code === 'offline');
  const first = await guest.net.read();
  assert.deepEqual(copy(first), { gen:1, key:'first', wins:0, hero:null });
  assert.equal(D.skySpec(first.hero, 0, 0).name, '천마 이천상');
  const all = []; let error;
  const stop = guest.net.watch(s => all.push(s), e => { error = e.code; });
  assert.equal(all.length, 1);
  for (metadata of [{fromCache:true}, {hasPendingWrites:true}]) {
    broadcast(); assert.equal(all.length, 1);
    await assert.rejects(a.net.read(), e => e.code === 'offline');
  }
  metadata = {};
  const x = await a.net.begin(), y = await b.net.begin();
  assert.deepEqual(Object.getOwnPropertyNames(x).sort(), ['gen','hero','key','wins']);
  await assert.rejects(a.net.finish(copy(x), 1), e => e.code === 'invalid'); assert.equal(writes, 0);
  assert.equal((await a.net.finish(x, 0, null)).state.wins, 0); assert.equal(writes, 0);
  // 처음 전당을 쓰는 사람의 항복과 응답 유실. 같은 판은 다시 보내도 한 번이다.
  b.db.lost = true;
  await assert.rejects(b.net.finish(y, 1, null), e => e.code === 'unavailable');
  assert.equal((await b.net.finish(y, 1, null)).status, 'lost');
  assert.equal((await b.net.finish(y, 1, null)).state.wins, 1);
  assert.equal(docs.bb.lv.sky2.n, 1);
  const tab = client('aa'), p = await a.net.begin(), q = await tab.net.begin();
  // 구버전이 같은 문서를 먼저 갱신하면 새 버전의 거래는 구버전 기록까지 보존해 재시도한다.
  a.db.legacy = { ...legacy, n:12 };
  await Promise.all([a.net.finish(p, 1), a.net.finish(p, 1), tab.net.finish(q, 1)]);
  assert.deepEqual(docs.aa.lv.sky, { ...legacy, n:12 });
  assert.equal((await c.net.read()).wins, 3);
  assert.equal(all.at(-1).wins, 3);
  assert(retries > 0); assert.equal(docs.aa.c.name, '전당'); assert.equal(docs.aa.lv.five.v, 1);
  const prev = await b.net.begin(), early = await a.net.begin(), late = await c.net.begin();
  const pause = deferred(), release = deferred();
  // 먼저 조회한 쪽의 명단에는 뒤에 온 사람이 없다. 뒤에 온 사람이 먼저 확정한 천마가 유지되어야 한다.
  a.db.hold = () => { pause.resolve(); return release.wait; };
  const delayed = a.net.finish(early, 0, hero('모래'));
  await pause.wait;
  const claim = { ...hero('물결'), uid:'signedin', secret:'account', email:'mail' };
  const winner = await c.net.finish(late, 0, claim);
  assert.equal(winner.status, 'won'); assert.equal(winner.state.gen, 2); assert.equal(winner.state.wins, 0);
  assert.equal(winner.state.hero.name, '물결'); assert.equal(winner.state.hero.own, '노을');
  assert(!('uid' in winner.state.hero));
  release.resolve();
  const stale = await delayed;
  assert.equal(stale.status, 'stale'); assert(!stale.crowned);
  assert.equal(docs.cc.lv.sky2.win.rank, 2); assert.equal(docs.aa.lv.sky2.win.rank, 1);
  assert.equal((await b.net.finish(prev, 0, hero('바람'))).status, 'stale');
  assert.deepEqual(copy(await a.net.read()), copy(winner.state));
  assert.equal(all.filter(v => v.gen === 2).length, 1);
  // 같은 명단을 읽은 동시 승리 중 한 사람만 거래에 성공한다.
  const people = [a,b,c,client('dd')], tickets = await Promise.all(people.map(z => z.net.begin()));
  const turns = await Promise.all(people.map((z,i) => z.net.finish(tickets[i], 0, hero('승리'+i))));
  assert.equal(turns.filter(r => r.status === 'won').length, 1);
  const current = await guest.net.read();
  assert.equal(current.gen, 3); assert.equal(current.wins, 0);
  turns.forEach(r => assert.equal(r.state.key, current.key));
  const oldLoss = await b.net.begin(), newWin = await c.net.begin();
  assert.equal((await c.net.finish(newWin, 0, hero('산'))).status, 'won');
  assert.equal((await b.net.finish(await b.net.begin(), 1)).state.wins, 1);
  assert.equal((await b.net.finish(oldLoss, 1)).status, 'stale');
  assert.equal((await a.net.read()).wins, 1);
  // 예전 승계 후보 한 사람이 전당을 떠나도 거래와 구독이 같은 천마를 고른다.
  const beforeDrop = await a.net.read();
  const former = docs.cc.lv.sky2.win.rank;
  docs.cc.lv.sky2.win.rank = Object.keys(docs).length+1;
  assert.deepEqual(copy(await a.net.read()),copy(beforeDrop));
  docs.cc.lv.sky2.win.rank = former;
  // 악성 문서, 비정상 장비와 이상한 수, 계정 전환 및 권한 오류.
  const stable = await a.net.read();
  docs.bad = { v:1, lv:{ sky2:{ v:1, boss:stable.key, n:Infinity, win:{ gen:900, rank:1, key:'0'.repeat(32),
    hero:JSON.stringify({ ...hero('별'), w:'bad', hp:1e30 }) } } } };
  broadcast(); assert.deepEqual(copy(await a.net.read()), copy(stable));
  const ticket = await a.net.begin();
  await assert.rejects(a.net.finish(ticket, -1), e => e.code === 'invalid');
  await assert.rejects(a.net.finish(ticket, 2), e => e.code === 'invalid');
  await assert.rejects(a.net.finish(ticket, 1, hero('바람')), e => e.code === 'invalid');
  await assert.rejects(a.net.finish(ticket, 0, {name:'모름'}), e => e.code === 'hero');
  a.online.uid = 'other';
  await assert.rejects(a.net.finish(ticket, 1), e => e.code === 'account');
  a.online.uid = 'aa'; a.db.denied = true;
  await assert.rejects(a.net.finish(ticket, 1), e => e.code === 'permission-denied');
  a.db.denied = false;
  assert.equal((await a.net.finish(ticket, 1)).state.wins, 2);
  assert.equal((await c.net.read()).wins, 2);
  // 실제 승계가 끝난 뒤 응답이 끊겨도 재시도는 다음 대를 또 만들지 않는다.
  const savedWin = await a.net.begin(), old = (await c.net.read()).gen;
  a.db.lost = true;
  await assert.rejects(a.net.finish(savedWin, 0, hero('단풍')), e => e.code === 'unavailable');
  const retry = await a.net.finish(savedWin, 0, hero('단풍'));
  assert.equal(retry.status, 'won'); assert.equal(retry.state.gen, old + 1);
  assert.equal(retry.state.hero.name, '단풍'); assert.equal(retry.state.wins, 0);
  // 보관한 번호보다 더 오래된 판은 결과를 전송하지 않는다.
  const veryOld = await b.net.begin();
  for (let j = 0; j < 16; j++) await b.net.finish(await b.net.begin(), 1);
  assert.equal((await b.net.finish(veryOld, 1)).status, 'stale');
  assert.equal(docs.bb.lv.sky2.seen.length, 16); assert.equal((await c.net.read()).wins, 16);
  // 승계 거래의 응답을 잃고 재조회하는 동안 다른 사람이 즉위하면 두 대를 구별한다.
  const brief = await a.net.begin();
  a.db.lost = true;
  await assert.rejects(a.net.finish(brief, 0, hero('새벽')), e => e.code === 'unavailable');
  const next = await c.net.finish(await c.net.begin(), 0, hero('정오'));
  const restored = await a.net.finish(brief, 0, hero('새벽'));
  assert.equal(restored.status, 'won');
  assert.equal(restored.crowned.gen, brief.gen + 1); assert.equal(restored.crowned.hero.name, '새벽');
  assert.equal(restored.state.gen, brief.gen + 2); assert.equal(restored.state.hero.name, '정오');
  assert.deepEqual(copy(restored.state), copy(next.state));
  assert.deepEqual(docs.legacy.lv.sky, legacy); assert.deepEqual(docs.aa.lv.sky, { ...legacy, n:12 });
  assert.equal(docs.aa.lvTo, 'other');
  assert.deepEqual(copy(await client('aa').net.read()), copy(next.state));
  // 뒤늦게 기록한 낮은 순위의 후보는 이미 두 대가 바뀌어도 즉위하지 않는다.
  const older = await a.net.begin(), slowRead = deferred(), resume = deferred();
  a.db.hold = () => { slowRead.resolve(); return resume.wait; };
  const behind = a.net.finish(older, 0, hero('후보'));
  await slowRead.wait;
  assert.equal((await b.net.finish(await b.net.begin(), 0, hero('바람'))).status, 'won');
  assert.equal((await c.net.finish(await c.net.begin(), 0, hero('물결'))).status, 'won');
  resume.resolve();
  const missed = await behind;
  assert.equal(missed.state.gen, older.gen + 2); assert.equal(missed.status, 'stale'); assert(!missed.crowned);
  guest.db.failure({code:'permission-denied'}); assert.equal(error, 'permission-denied'); stop();
  assert.equal(listeners.size, 0);
  const off = b.net.watch(() => {}); off(); assert.equal(listeners.size, 0);
  let fire, timed;
  metadata = {fromCache:true};
  const slow = client('ff', { setTimeout(f, ms) { assert.equal(ms, 12000); fire = f; return 1; }, clearTimeout() {} });
  slow.net.watch(() => assert.fail('캐시가 확정됨'), e => { timed = e.code; });
  fire(); assert.equal(timed, 'timeout'); assert.equal(listeners.size, 0); metadata = {};
  const noTx = client('ee'); delete noTx.db.runTransaction;
  assert(!noTx.net.ready()); await assert.rejects(noTx.net.begin(), e => e.code === 'offline');
  console.log('ALL OK skyworld');
}
run().catch(e => { console.error(e); process.exitCode = 1; });
