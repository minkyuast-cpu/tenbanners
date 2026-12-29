// 서버에 접속하지 않고 계정 열 개로 입장, 재접속, 마감, 귀속과 결투 공존을 확인한다.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert').strict;
const D = require('./load')(), src = fs.readFileSync(path.join(__dirname, '../src/sunnet.js'), 'utf8');
const champ = D.hallSnap(D.newSave('새벽별', 'inf'), 'h');
assert.ok(champ && D.hallChampRow('me', champ));
const docs = {}, readers = new Set(), first = Date.parse('2026-12-27T21:30:00+09:00');
let now = first, writes = 0, queue = Promise.resolve(), metadata = {};
const doc = id => ({ id, exists: !!docs[id], data: () => docs[id] });
function snapshot() {
  const list = Object.keys(docs).filter(id => docs[id].lv && docs[id].lv[field]).map(doc);
  return { docs: list, metadata };
}
function broadcast() { readers.forEach(f => f(snapshot())); }
let field='sun';
const db = {
  collection(name) {
    assert.equal(name, 'hall');
    return { where(k, op, v) {
      assert.equal(k, 'lv.'+field+'.key'); assert.equal(op, '=='); assert.equal(v, field==='sun'?'sun261227_2230':'bell270101');
      return {
        get: opt => { assert.equal(opt.source, 'server'); return Promise.resolve(snapshot()); },
        onSnapshot: (opt, cb, err) => {
          assert.equal(opt.includeMetadataChanges, true);
          readers.add(cb); cb(snapshot()); return () => readers.delete(cb);
        }
      };
    }};
  },
  doc: p => { assert.ok(/^hall\/player\d+$/.test(p)); return p.slice(5); },
  runTransaction(fn) {
    const p = queue.then(async () => {
      let update;
      const value = await fn({
        get: id => Promise.resolve(doc(id)),
        update: (id, data) => {
          assert.equal(id, this.caller);
          assert.equal(Object.keys(data).sort().join(','), 'lv,lvTo');
          // Firestore의 전당 쓰기는 패치와 기존 값을 합친 문서로 검사한다. sun은 lv의 키 하나다.
          const h = { ...docs[id], ...data };
          assert.equal(h.v, 1);
          assert(Object.keys(h).every(k => ['v','fc','name','house','al','c','dr','wl','pt','r','t','at','lv','lvTo'].includes(k)));
          assert(h.lvTo == null || (typeof h.lvTo === 'string' && h.lvTo.length <= 128));
          assert(h.lv[field] && Object.keys(h.lv).length <= 40);
          update = () => { Object.assign(docs[id], data); writes++; broadcast(); };
        }
      });
      if (update) update();
      return value;
    });
    queue = p.catch(() => {}); return p;
  }
};
function client(n) {
  const uid = 'player' + n;
  if (!docs[uid]) docs[uid] = { v: 1, c: champ, lvTo: null, lv: { st: 'off' } };
  const DS = {
    sunRaid: D.sunRaid, hallFam: D.hallFam, hallRow: D.hallRow, hallChampRow: D.hallChampRow, hallLive: { me: () => ({ c: champ }) },
    Online: { st: 'ready', db: { ...db, caller: uid }, uid }, OnlineBE: { ts: () => { const t = now; return { toMillis: () => t }; } }
  };
  const window = { firebase: { firestore: { FieldValue: { delete: () => 'deleted' } } } };
  class Clock extends Date { static now() { return now; } }
  vm.runInNewContext(src, { DS, window, Date: Clock, crypto: require("node:crypto").webcrypto, TextEncoder, setTimeout, clearTimeout, setInterval, clearInterval });
  const result = { DS, net: DS.sunNet, rows: [], error: null };
  result.join = (d = 0) => DS.sunNet.join(d, { x: 2, y: 8, hp: 1800 }, a => { result.rows = a; }, e => { result.error = e.code; });
  return result;
}
async function run() {
  const users = Array.from({length: 10}, (_, i) => client(i)), one = users[0], two = users[1];
  const guest = client(10); guest.DS.hallLive.me = () => ({ c: champ, fr: 1 });
  await assert.rejects(guest.join(), e => e.code === 'champ');
  now--; await assert.rejects(one.join(), e => e.code === 'day'); now++;
  docs.player1.name='새벽별';docs.player1.al='단풍';
  const party = await Promise.all(users.map(u => u.join()));
  assert.equal(docs.player1.lv.sun.offDraw,0);
  assert.equal(one.rows.find(x=>x.id==='player1').hero.own,'단풍');
  assert(!('al' in docs.player1.lv.sun)&&!('own' in docs.player1.lv.sun));
  assert(!('name' in docs.player1.lv.sun));
  assert.equal(party[0].me.hp, D.sunRaid.stats(party[0].me.hero).hp);
  assert.equal(one.rows.length, 10); assert.equal(writes, 10);
  await assert.rejects(one.join(), e => e.code === 'busy');
  assert.equal(docs.player0.lv.st, 'off');
  const a = party[0].send({ x: 9 }), b = party[0].send({ chat: '별<빛' + '달'.repeat(60), ct: now }, true);
  assert.ok((await a) && (await b)); assert.equal(writes, 11);
  assert.equal(two.rows[0].x, 9); assert.equal(two.rows[0].chat.length, 44); assert.ok(!two.rows[0].chat.includes('<'));
  const before = one.rows;
  for (metadata of [{fromCache: true}, {hasPendingWrites: true}]) {
    broadcast(); assert.equal(one.rows, before);
    await assert.rejects(one.net.read(), e => e.code === 'offline');
  }
  metadata = {};
  await party[0].send({ dmg: 1400, act: now }, true); assert.equal(two.rows[0].dmg, 0);
  now += 1815000;
  const fight={t:5200,slot:1,used:5000,ap:4300,mp:400,uc:9700,pool:800,cd:[0,7600]};
  assert.equal(D.sunRaid.readFight({...fight,cd:[-1]}),null);
  assert.equal(D.sunRaid.readFight({...fight,uc:10001}),null);
  await Promise.all(party.map((s, i) => s.send({ dmg: (i + 1) * 500, tick: 1, act: now, kind: 2, heavy: 15000, light: 6800, busy: 5200, fight }, true)));
  assert.equal(two.rows[0].chat, '');
  assert.equal(two.rows.reduce((t, r) => t + r.dmg, 0), 27500);
  const tab = client(0), other = await tab.join();
  assert.equal(one.error, 'replaced'); assert.equal(await party[0].send({dmg: 20000}, true), false);
  assert.equal(JSON.stringify(other.me.fight),JSON.stringify(D.sunRaid.readFight(fight)));
  assert.ok(other.rejoined); assert.equal(other.me.dmg, 500); assert.equal(other.me.joined, first);
  assert.ok(await other.send({ hp: 0, tick: 2, dmg: 1200, act: now }, true));
  assert.ok(await other.close()); assert.equal(two.rows[0].active, false);
  docs.player0.c = Object.assign({}, champ, { name: '바뀐이름' });
  const back = await one.join();
  assert.equal(back.me.hero.name, party[0].me.hero.name);
  assert.equal(back.me.heavy, 15000); assert.equal(back.me.light, 6800); assert.equal(back.me.busy, 5200);
  assert.equal(back.me.dmg, 1200); assert.equal(back.me.hp, 0); assert.ok(back.me.dead);
  assert.ok(await back.send({ hp: 999, tick: 1, dmg: 1100, win: 1, stop: now }, true));
  assert.ok(await back.send({ dmg: 4000, act: now, stop: now + 500 }, true));
  assert.equal(back.me.heavy, 15000); assert.equal(back.me.light, 6800); assert.equal(back.me.busy, 5200);
  assert.equal(back.me.dmg, 1200); assert.equal(back.me.tick, 2); assert.equal(back.me.stop, now);
  assert.ok(await back.close());
  assert.equal(await one.net.claim(0, 'slot_1'), false);
  assert.equal(await one.net.claim(0, 'slot_1', false), false);
  // 작은 체력으로 같은 기여 비율을 적용한다. 참가 보상이 먼저 지급돼도 당첨자는 바뀌지 않는다.
  const originalHp=D.sunRaid.hp;
  D.sunRaid.hp = 28000;
  const win = D.sunRaid.draw(await one.net.read(), 0).winner;
  const winner = users.find(u => u.DS.Online.uid === win.id), duel = client(users.indexOf(winner));
  const loser = users.find(u => u !== one && u !== winner);
  assert.equal(await loser.net.claim(0, 'slot_1'), false);
  const paid = users.find(u => u !== one && u !== winner && u !== loser);
  const payId = paid.DS.Online.uid;
  assert.deepEqual(await Promise.all(['slot_p','slot_q'].map(k=>paid.net.claim(0,k,false))), [true,false]);
  assert(await paid.net.claim(0,'slot_p',false));
  assert.equal(docs[payId].lv.sun.prize,'slot_p');
  assert(!docs[payId].lv.sun.claim);
  assert.equal(D.sunRaid.draw(await two.net.read(),0).winner.id,win.id);
  assert.equal(await winner.net.claim(0,'slot_z',false),false);
  const keys = await Promise.all([winner.net.claim(0, 'slot_1'), duel.net.claim(0, 'slot_2')]);
  assert.deepEqual(keys, [true, false]); assert.ok(await duel.net.claim(0, 'slot_1'));
  assert.equal(await winner.net.claim(1, 'slot_1'), false);
  const confirmed = (await loser.net.read()).filter(r => r.claimed);
  assert.equal(confirmed.length, 1); assert.equal(confirmed[0].id, win.id); assert.equal(confirmed[0].claim, undefined);
  assert.equal(docs[win.id].lv.sun.prize,docs[win.id].lv.sun.claim);
  const healer=client(11);
  assert.equal(await healer.net.claim(0,'slot_h',false),false);
  docs.player11.lv.sun={...docs[payId].lv.sun,dmg:0,prize:null,claim:null,win:0};
  assert.equal(await healer.net.claim(0,'slot_h',true),false);
  assert(await healer.net.claim(0,'slot_h',false));
  assert(!docs.player11.lv.sun.claim);
  delete docs.player11;
  docs.bad = { lv: { sun: Object.assign({}, docs.player0.lv.sun, { dmg: Infinity }) } };
  assert.equal((await two.net.read()).length, 10);
  const patch = one.net.liveFields(db, 'other', { st: 'play', sun: 'ignore' });
  assert.ok(!('lv' in patch) && !('lv.sun' in patch)); assert.equal(patch['lv.st'], 'play'); assert.equal(patch['lv.c'], 'deleted');
  await Promise.all(party.slice(1).map(s => s.close()));
  D.sunRaid.hp=originalHp;
  now = first + 86400000;
  await assert.rejects(one.join(1), e => e.code === 'finished');
  const retry = await loser.join(1);
  assert.equal(retry.rejoined, false); assert.equal(retry.me.dmg, 0); assert.equal(retry.me.tick, -1);
  assert.equal(loser.rows[0].win, 1); assert.equal(loser.rows[0].dmg, 1200); assert.equal(docs[win.id].lv.sun.claim, 'slot_1');
  const end = D.sunRaid.schedule(now).end;
  now = end + 9000;
  await retry.send({ dmg: 500, act: end - 100 }, true); assert.equal(retry.me.dmg, 500);
  await retry.send({ dmg: 600, act: end }, true); assert.equal(retry.me.dmg, 500);
  now = end + 10100;
  await retry.send({ dmg: 700, act: end - 20 }, true); assert.equal(retry.me.dmg, 500);
  await retry.close(); assert.equal(readers.size, 0);
  await assert.rejects(loser.join(1), e => e.code === 'day');
  // 복귀 대기는 닫기, 다른 창, 늦은 쓰기로 초기화하거나 단축할 수 없다.
  const R=D.sunRaid,d=2,round=R.schedule(first+86400000*d);
  now=round.go+1000;
  const person=client(13),life=await person.join(d),orig=life.me.joined;
  const fell=R.pattern(d,8).hit;
  now=round.go+fell+9000;
  await life.send({hp:0,dead:1,dmg:1250,act:round.go+3000,kind:1,tick:8,fell},true);
  const due=round.go+fell+300000;
  assert.equal(life.me.retryAt,due);
  await life.close();
  now=due-1;
  const next=await person.join(d);
  await next.send({retry:true,hp:900},true);
  assert(next.me.dead);assert.equal(next.me.retryAt,due);assert.equal(next.me.dmg,1250);
  now++;
  await next.send({retry:true},true);
  assert.equal(next.me.returned,now-round.go);
  assert(!next.me.dead&&next.me.hp===R.stats(next.me.hero).hp);
  assert.equal(next.me.dmg,1250);assert.equal(next.me.joined,orig);assert.equal(next.me.retryAt,0);
  const play=R.combat({...next.me},round.go,false);
  assert.equal(play.pack().t,now-round.go);assert.equal(play.me.gauge,60);
  assert.equal(play.me.mp,play.me.mmp);
  await next.send({hp:450,retry:true},true);assert.equal(next.me.hp,450);
  now=round.end-1;
  await next.send({dmg:6260,act:now,tick:372,dead:1,hp:0},true);
  assert.equal(next.me.tick,372);assert.equal(next.me.dmg,6260);
  assert.equal(R.contrib(person.rows,d).list.length,1);assert.equal(R.contrib(person.rows,d).sum,6260);
  now+=300000;
  await next.send({retry:true},true);assert(next.me.dead);await next.close();
  assert.equal(readers.size,0);
  // 새해 두 기기의 기술과 실제 타격을 양방향으로 보낸다. 기존 전당 상태와 검 수령 기록은 보존한다.
  field='bell';
  const B=R.bell,jan=B.schedule(R.first+B.day*R.day),bellUsers=[client(0),client(1)];
  const origRecords=bellUsers.map((u,i)=>JSON.stringify(docs['player'+i].lv.sun));
  const enter=(u,i)=>u.DS.bellNet.join(B.day,{x:4+i,y:7,tick:-1},a=>{u.seen=a;},e=>{u.err=e;});
  now=jan.open-1;
  await assert.rejects(enter(bellUsers[0],0),e=>e.code==='day');
  now=jan.open;
  const sessions=await Promise.all(bellUsers.map(enter));
  assert.equal(bellUsers[0].seen.length,2);
  assert.equal(await bellUsers[0].DS.bellNet.claim(B.day,'night0',false),false);
  now=jan.go+1900;
  const teams=sessions.map(s=>{
    const u={...s.me,course:B.live},f=R.combat(u,jan.go,false);
    assert(f.use(0,100));f.advance(1900);assert(u.dmg>0);
    return {u,f};
  });
  for(let i=0;i<2;i++){
    const {u,f}=teams[i];
    await sessions[i].send({dmg:u.dmg,act:u.act,kind:u.kind,fight:f.pack(),late:999},true);
    const remote=bellUsers[1-i].seen.find(a=>a.id===u.id);
    assert.equal(remote.late,0);
    assert.equal(remote.fight.hits.at(-1).sum,u.dmg);
  }
  now=jan.go+B.live.reveal+7000;
  await sessions[0].send({dmg:8800,act:now,late:1250},true);
  assert.equal(bellUsers[1].seen[0].late,1250);
  await sessions[0].send({dmg:8801,act:now,late:3000},true);
  assert.equal(bellUsers[1].seen[0].late,1250);
  const fall=B.live.pattern(B.day,27).hit;
  now=jan.go+fall+4200;
  await sessions[1].send({hp:0,dead:1,fell:fall},true);
  assert.equal(sessions[1].me.retryAt,jan.go+fall+R.retryMs);
  now=sessions[1].me.retryAt;
  await sessions[1].send({retry:true},true);
  assert.equal(sessions[1].me.dead,false);
  assert.equal(sessions[1].me.tick,B.live.spawn(B.day,now-jan.go).tick);
  await Promise.all(sessions.map(s=>s.close()));
  assert.equal(readers.size,0);
  for(let i=0;i<2;i++){
    assert.equal(JSON.stringify(docs['player'+i].lv.sun),origRecords[i]);
    assert(!bellUsers[i].err);assert(!docs['player'+i].lv.bell.offDraw);
  }
  now=jan.go+900000;
  const last=docs.player0.lv.bell;
  Object.assign(last,{at:now,server:{toMillis:()=>jan.go+900000},dmg:R.maxHp(B.day)-docs.player1.lv.bell.dmg,act:now,stop:now,late:0});
  assert(!R.cleared(await bellUsers[0].DS.bellNet.read(),true),'마지막 막을 거치지 않고 수령할 수 없다');
  last.late=Math.round(R.maxHp(B.day)*.15);
  now+=13000;
  const draw=R.cleared(await bellUsers[0].DS.bellNet.read(),true);
  assert(draw&&draw.bell&&draw.list.length===2&&draw.winner);
  for(let i=0;i<2;i++){
    const api=bellUsers[i].DS.bellNet,won=draw.winner.id==='player'+i;
    assert.equal(await api.claim(B.day,'night'+i,!won),false);
    assert.equal(await api.claim(B.day,'night'+i,won),true);
    assert.equal(await api.claim(B.day,'night'+i,won),true);
    assert.equal(await api.claim(B.day,'other'+i,won),false);
    assert.equal(!!docs['player'+i].lv.bell.claim,won);
    assert.equal(JSON.stringify(docs['player'+i].lv.sun),origRecords[i]);
  }
  console.log('bellnet OK · 새해 두 기기 · 양방향 피해 · 마지막 체력 · 재도전 · 앞선 보상 보존');
  console.log('sunnet OK · 전당 10명 · 묶음 전송 · 서버 확정 · 재접속 · 중복 차단 · 귀속 · 다음 회차');
}
run().catch(e => { console.error(e); process.exit(1); });
