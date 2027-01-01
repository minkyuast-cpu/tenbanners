// 시연 전투에서 그림 조각의 출발 박자와 실제 대상·지속 시간을 대조한다.
'use strict';
module.exports = async (page, shot, L) => {
  const failures = await page.evaluate(() => {
    const bad = [], D = DS, before = JSON.stringify(D.G.save), X = D.skfx, start = [X.stat.err, X.stat.over];
    for (const id of ['jumong','gangkamchan','janggeum','achilles','jeonwoochi','dracula','todo']) for (const big of [false,true]) {
      const sid = D.wiUlt(id,big), S = D.SKILLS[sid], w = D.WI[id];
      const s = D.skillSample(w.cls,w,sid,true), m = s.sim, own = m.heroId;
      const canvas = document.createElement('canvas'), v = new D.View(canvas);
      v.setScene(m,{rows:s.rows,theme:'grass',seed:61,season:1,pois:[],decor:[]});
      v.trans = v.focus = null; v.onScreen = () => true; v.sfx = () => {};
      v.W = canvas.width = 320; v.H = canvas.height = 232;
      function check(ok,label) { if (!ok) bad.push(sid + ' ' + label); }
      const first = new Map(), beats = [], swaps = [];
      for (let frame=-10; frame<=(S.zone ? 175 : 80); frame++) {
        m.update(.04);
        if (!frame) check(s.cast(),'시전');
        const events = m.drain();
        for (const e of events) if (e.t==='beat' && e.id===own) beats.push({frame,ids:e.ids});
        for (const e of events) if (e.t==='sk2Swap' && e.id===own) swaps.push({...e,frame});
        v.frame(.04,events);
        for (const p of v.skfx) if (!first.has(p)) first.set(p,frame);
      }
      const all = key => Array.from(first.keys()).filter(p=>p.k===key);
      const launched = (key,beat) => all(key).filter(p=>first.get(p)===beat.frame);
      const has = key => all(key).length>0;
      check(beats.length===S.beats.length,'기술 박자');
      if (!beats.length) continue;
      if (id==='jumong') {
        const [arrow] = launched('ju_shot',beats[0]);
        check(has('ju_bow') && all('ju_shot').length===1,'장궁과 화살 한 발');
        check(arrow && arrow.marks.length===beats[0].ids.length &&
          arrow.marks.every((q,i,a)=>beats[0].ids.includes(q.tid) && (!i || a[i-1].dist<=q.dist)), '화살에 닿는 차례');
        check(has('ju_bridge')===big && has('ju_leap')===big, '각성의 다리와 후속타');
      }
      if (id==='gangkamchan') {
        check(all('gk_dam').length===(big?2:1),'둑 수');
        const fronts = big ? [-1,1,0] : [0,0];
        check(beats.every((b,i)=>launched('gk_break',b).some(p=>p.side===fronts[i])), '물길과 합류');
        const river = all('gk_flood').filter(p=>p.zid);
        check(river.length===1 && river[0].dur===S.zone.dur && !v.skZone[river[0].zid] &&
          !v.skfx.includes(river[0]), '장판 실효 시간과 만료');
      }
      if (id==='achilles') {
        const finish = all('q4ac_final').filter(p=>!p.first);
        check(beats.slice(0,-1).every(b=>launched('q4ac_thrust',b).length===1),'찌르기 박자');
        check(finish.length===1 && finish[0].strike && finish[0].big===big,'결정타');
      }
      if (id==='todo') check(!has('jw_puff'),'다른 교환 기술과 구분');
      if (id==='jeonwoochi') {
        check(has('jw_fan') && has('jw_tags') && has('jw_straw')===big,'부채와 허수아비');
        check(swaps.length===1 && all('jw_puff').length===1 && swaps.every(e=>
          launched('jw_puff',e).some(p=>p.x===e.from[0] && p.y===e.from[1] && p.tx===e.to[0] && p.ty===e.to[1])),
        '실제 교환 지점');
      }
      if (id==='dracula') {
        const threads = launched('dra_thread',beats[0]);
        check(all('dra_moon').some(p=>p.big===big && p.beat===S.beats[0]),'달이 열리는 시각');
        check(threads.length>0 && threads.every(p=>p.owner===own && beats[0].ids.includes(p.tid)), '흡수 방향');
      }
      if (id==='janggeum') {
        check(all('jg_table').length===1,'한 번 차린 소반');
        for (const [i,b] of beats.entries()) {
          const ids = launched('jg_portion',b).map(p=>p.tid);
          check(ids.length===b.ids.length && b.ids.every(t=>ids.includes(t)), '회복 대상 '+i);
        }
      }
    }
    if (X.stat.err!==start[0] || X.stat.over!==start[1]) bad.push('그림 오류 또는 한도 초과');
    if (JSON.stringify(D.G.save)!==before) bad.push('저장 변경');
    return bad;
  });
  L.assert(!failures.length,'개별 연출 박자와 대상, 효과 만료 ' + failures.join(', '));
};
