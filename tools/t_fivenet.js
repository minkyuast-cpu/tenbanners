// 전당의 같은 모의 저장소를 두 사람이 읽고 쓴다. 실제 계정과 통신하지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  await L.newGame(page, { cls: 'inf', plain: true, name: '김한울' });
  const tests = await page.evaluate(async () => {
    const D = DS, N = D.fiveNet, s = D.G.save, tests = [], copy = x => JSON.parse(JSON.stringify(x));
    const check = (ok, msg) => { if (!ok) throw Error(msg); tests.push(msg); };
    const code = p => p.then(() => 'success', e => e.code);
    const c = D.hallSnap(s, 'h'), team = [1, 2, 3, 4, 5].map(g => ({ g, p: 3 * g - 1, c: copy(c) }));
    const first = () => N.rows().find(r => r.id === D.hallMe());
    const online = D.Online, docs = {}, a = D.hallMock({ me: 'one', docs });
    delete s.hall;
    check(await N.publish([]) && !docs.one, '등록한 적이 없는 진형을 내려도 빈 문서를 만들지 않는다');
    team[0].c.privateNote = '이 기기에서만';
    check(N.ready() && await N.publish(team) === true, '챔프가 없어도 진형을 올린다');
    check(!('privateNote' in docs.one.lv.five.team[0].c), '공개할 수 있는 맹주 정보만 올린다');
    check(first().plan===1 && !docs.one.lv.five.plan,'작전 없는 기존 진형은 자동 방어');
    docs.one.lv.five.plan='3';
    check((await N.refresh())[0].plan===1,'잘못된 작전을 무시하고 진형은 보존한다');
    await N.publish(team,4);
    check(first().plan===4 && (await N.refresh())[0].plan===4,'엇박 돌파가 등록 진형에 남는다');
    await N.publish(team,3);
    check(first().plan===3 && docs.one.lv.five.plan===3,'등록전 돌파를 공개하고 바로 확인한다');
    const p0 = team[0].p;
    team[0].p = 0;
    const registered = JSON.stringify(docs.one.lv.five);
    check(docs.one.c === null && first().team[0].p === p0 && !s.hall, '등록 후 바꾼 배치가 공개되지 않는다');
    const copy1 = N.rows(); copy1[0].team[0].c.name = '무명';
    check(first().team[0].c.name === c.name, '읽은 사본을 바꿔도 다음 도전에 남지 않는다');
    const sig = { st: 'show', to: 'peer', sun: { dmg: 554 }, bell: { tick: 12 }, f: 'watch' };
    Object.assign(docs.one.lv, sig); docs.one.lvTo = 'peer';
    s.hall = { v: 1, c: copy(c), w: 9, pt: 1099 };
    check(await D.hallPublish(true) && docs.one.wl[0] === 9 && JSON.stringify(docs.one.lv.five) === registered,
      '1:1 전당의 챔프와 전적을 갱신해도 공개 진형은 바뀌지 않는다');
    const invalid = team.concat(team[0]);
    check(await code(N.publish(invalid)) === 'invalid-team' && JSON.stringify(docs.one.lv.five) === registered,
      '잘못된 진형을 보내도 이전 진형이 사라지지 않는다');
    a.wfail = 'permission-denied';
    check(await code(N.publish([])) === 'permission-denied' && first().team.length === 5,
      '저장소에서 거절한 해제 요청은 등록 상태를 바꾸지 않는다');
    delete a.wfail;
    docs.bad = copy(docs.one); docs.bad.lv.five.team[0].p = docs.bad.lv.five.team[1].p;
    docs.old = copy(docs.one); docs.old.lv.five.v = 42;
    docs['bad/id'] = copy(docs.one);
    D.hallMock({ me: 'two', docs });
    check(!N.rows().length && (await N.refresh()).map(r => r.id).join() === 'one', '계정 전환 시 목록을 비우고 잘못된 문서와 겹친 칸은 거른다');
    await N.publish(team.slice(0, 1));
    check(docs.two.c === null && docs.two.wl.join() === '0,0', '새 계정의 진형 등록이 기기에 있던 1:1 챔프나 전적을 공개하지 않는다');
    check((await N.refresh()).length === 2 && first().team.length === 1 && JSON.stringify(docs.one.lv.five) === registered,
      '다른 계정이 올린 진형과 내 진형이 함께 보인다');
    D.hallMock(a);
    await N.refresh();
    a.fail = 'unavailable';
    check(await code(N.refresh()) === 'unavailable' && N.rows().length === 2, '새로 읽기 실패 시 마지막으로 본 진형을 유지한다');
    delete a.fail;
    check(await N.publish([]) && !first() && !docs.one.lv.five && docs.one.lvTo === 'peer' &&
      JSON.stringify(docs.one.lv) === JSON.stringify(sig) && docs.one.pt === 1099, '해제할 때 결투·구경·레이드·명성은 그대로 둔다');
    // 웹의 트랜잭션과 단독판의 문서 갱신을 각각 검증한다.
    D.hallMock(null);
    for (const web of [true, false]) {
      const uid = web ? 'webMe' : 'roomMe', writes = [];
      let doc = null, delayed = null;
      function snapshot() {
        const old = copy(doc);
        return { id: uid, exists: !!old, data: () => old };
      }
      function valid(val, inArray) {
        if (val === undefined || (inArray && Array.isArray(val))) throw Error('저장소가 받지 않는 값');
        if (val && typeof val === 'object') Object.keys(val).forEach(k => valid(val[k], Array.isArray(val)));
      }
      function write(patch, merge) {
        valid(patch, false);
        const keys = Object.keys(patch);
        if (keys.includes('lv') && (keys.length !== 2 || !keys.includes('lvTo'))) throw Error('전당 본문과 동시 쓰기');
        if (keys.includes('lv') && !doc) throw Error('문서 없음');
        doc = Object.assign(merge ? doc : {}, copy(patch));
        writes.push(keys.includes('lv') ? 'lv' : 'hall');
      }
      const ref = { get: async () => snapshot(), set: async (p, opt) => write(p, !!opt), update: async p => write(p, true) };
      const q = { where: () => q, limit: () => q, orderBy: () => q, get: async () => {
        const docs = doc ? [snapshot()] : [];
        if (delayed) await delayed;
        return { docs };
      } };
      const db = { doc: path => { if (path !== 'hall/' + uid) throw Error('다른 사람의 문서'); return ref; }, collection: () => q };
      if (web) db.runTransaction = async f => f({ get: r => r.get(), set: (r, p) => write(p, false), update: (r, p) => write(p, true) });
      D.Online = { st: 'ready', uid, db, room: web ? null : {} };
      const kind = web ? '웹' : '단독판';
      await N.publish(team,2);
      check(doc.lv.five.plan===2 && (await N.refresh())[0].plan===2, kind + ' 등록한 패링 작전을 다시 읽는다');
      check(writes.join() === 'hall,lv' && (await N.refresh())[0].team.length === 5, kind + ' 최초 등록의 두 쓰기를 분리한다');
      Object.assign(doc.lv, sig); doc.lvTo = 'peer';
      s.hall.w++;
      await D.hallPublish(true);
      check(doc.lv.five.team.length === 5 && doc.lv.f === sig.f && doc.wl[0] === s.hall.w, kind + ' 챔프 갱신 후에도 진형과 소식이 남는다');
      let resolve;
      delayed = new Promise(r => { resolve = r; });
      const stale = N.refresh();
      await N.publish([]);
      resolve();
      check(!(await stale).length && !N.rows().length && doc.lvTo === 'peer' && JSON.stringify(doc.lv) === JSON.stringify(sig),
        kind + ' 해제 전에 읽던 옛 진형이 늦게 와도 다시 보이지 않는다');
      if (!web) {
        D.Online.user = {}; D.Online.room = null;
        await N.publish(team);
        const msg = { st: 'run', to: 'peer', k: 'duel' };
        await D.hallLiveUpdate(D.Online, 'peer', msg);
        check(doc.lv.five.team.length === 5 && doc.lv.st === 'run' && !msg.five, '방 없이 결투를 할 때도 등록 진형을 남기고 실시간 메시지 원본을 지킨다');
        await Promise.all([N.publish([]), D.hallLiveUpdate(D.Online, null, null)]);
        check(!doc.lv.five && !doc.lv.st && doc.lvTo === null && doc.lv.sun.dmg === 554 && doc.lv.bell.tick === 12,
          '진형 해제와 실시간 신호 삭제가 겹쳐도 레이드 정산만 남는다');
      }
      const pending = N.publish(team);
      D.Online.uid = 'changed';
      check(await code(pending) === 'account' && !doc.lv.five, kind + ' 계정이 바뀌면 쓰기를 중단한다');
    }
    D.Online = { st: 'off' };
    check(!N.ready() && !N.rows().length && await code(N.publish([])) === 'offline', '연결이 없을 때 빈 목록과 실패 사유를 돌려준다');
    D.Online = online;
    return tests;
  });
  tests.forEach(msg => L.assert(true, msg));
};
