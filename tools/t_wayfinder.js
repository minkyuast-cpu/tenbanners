// 지도에서 한 번 눌러 걷기. 닫아도 그대로, 길 안내를 켰을 때만 이동한다.
'use strict';
module.exports = async function(p,shot,L) {
  await L.newGame(p,{cls:'inf',name:'김가람'});
  await L.closeAll(p);
  await p.evaluate(function() {
    DS.G.pause = true;
    DS.enterZone('dawn');
    DS.G.pendBan = null;
    DS.G.save.time = 38;
    DS.miniTick();
  });
  async function show() {
    await p.tap('#mini');
    await p.waitForSelector('[data-way=rest]');
    await L.sleep(530);
  }
  await show();
  await shot('map');
  var start = await p.evaluate(function() {
    var G = DS.G, s = G.sim, me = s.byId[G.sel], c = document.querySelector('.fmapcv'), a = c._places;
    var el = document.querySelector('.wayplaces'), row = el.getBoundingClientRect();
    var valid = Array.from(el.querySelectorAll('button')).every(function(b) {
      var r = b.getBoundingClientRect(), v = a[b.dataset.way];
      return !b.disabled && r.width >= 44 && r.height >= 44 && r.bottom <= innerHeight &&
        r.top >= 0 && b.scrollWidth <= b.clientWidth+1 && document.elementFromPoint(r.left+8,r.top+8).closest('button') === b &&
        v && b.innerText.includes(v.steps+'칸') && G.zone.pois.every(function(t) {
          return t.t !== b.dataset.way || s._st[t.y*s.w+t.x] !== s.stamp || s._d[t.y*s.w+t.x] >= v.cost;
        });
    });
    return {x:me.x,y:me.y,ok:valid && row.width >= 220 && !G.goal && !me.order,
      key:a.chest.poi.k,total:G.save.gold,steps:a.chest.steps};
  });
  L.assert(start.ok, '지도 열기만으로는 출발하지 않고 세 목적지와 걸음 수를 표시');
  await p.tap('[data-way=chest]');
  await L.sleep(410);
  L.assert(await p.evaluate(function(a) {
    var G=DS.G, me=G.sim.byId[G.sel];
    return G.goal && G.goal.poi.k===a.key && G.pause && !G.sim.hunt && G.save.gold===a.total &&
      me.x===a.x && me.y===a.y && me.order.trip && !DS.fpDone(G.save,'dawn',a.key);
  },start),'한 번 눌러 걸어서 출발, 강제 이동과 미리 받는 보상 없음');
  await p.tap('#quest');
  L.assert(await p.evaluate(function() {
    var G=DS.G;
    return !G.goal && !G.sim.byId[G.sel].order && !document.querySelector('#quest').innerText.includes('안내 끄기');
  }),'한 번 눌러 안내 끄기');
  await show();
  await p.tap('[data-way=rest]');
  await L.sleep(350);
  await p.evaluate(function() { DS.G.pause=false; });
  await p.waitForFunction(function() {
    var g=DS.G, o=g.sim.byId[g.sel].order;
    return o && o.trip && o.path && o.path.length>3 && document.querySelector('#quest small').innerText.includes('칸');
  },null,{timeout:6000});
  await shot('walking');
  await p.evaluate(function() { DS.G.pause=true; DS.G.sim.combat=true; });
  await p.waitForFunction(function() { var g=DS.G; return g.goal && !g.sim.byId[g.sel].order; },null,{timeout:3000});
  await show();
  L.assert(await p.isDisabled('[data-way=chest]'),'싸움이 붙으면 걸음을 멈추고 새 길 안내를 막음');
  await L.closeAll(p);
  await p.evaluate(function() { DS.G.sim.combat=false; DS.G.pause=false; });
  await p.waitForFunction(function() {
    var g=DS.G, o=g.sim.byId[g.sel].order;
    return g.goal && g.goal.poi.t==='rest' && o && o.trip;
  },null,{timeout:4000});
  await p.evaluate(function() { DS.G.pause=true; DS.G.sim.emit({t:'item',key:'smoke',id:DS.G.sel}); });
  await p.waitForFunction(function() { var G=DS.G; return !G.goal && !G.sim.byId[G.sel].order; });
  L.assert(await p.evaluate(function() {
    var G=DS.G, s=G.sim, r=G.zone.pois.find(function(q){return q.t==='rest';});
    if(DS.placeWalk(s,r))return false;
    DS.huntGo({zone:G.zone.id,id:'other'});
    if(G.goal||s.byId[G.sel].order||DS.placeWalk(s,r))return false;
    s.emit({t:'fBoss',k:'flee',lost:0,name:'시험'});
    return true;
  }),'연막이나 현상 수배로 이동 취소');
  await p.waitForFunction(function() { var G=DS.G; return !G.goal && !G.sim.byId[G.sel].order; });
  // 다른 지역으로 넘어간 지도, 가짜 장소, 이미 쓴 쉼터에는 다시 명령하지 않는다.
  var check=await p.evaluate(function() {
    var G=DS.G,s=G.sim,r=G.zone.pois.find(function(q){return q.t==='rest';});
    s.pl.rest[r.k]=1;
    if(!DS.placeWalk(s,r)|| !DS.placeWalk(s,Object.assign({},r)))return false;
    DS.enterZone('dawn',null,r);
    G.pendBan=null;
    // 입구 밖 쉼터에서 시작한다. 이 검사는 전투를 이미 끝낸 직후처럼 주변 적이 잠시 쉬는 상태에서 한다.
    G.sim.units.forEach(function(u){if(u.side==='enemy')u.calmT=G.sim.t+6;});
    if(!DS.placeWalk(s,r)||G.goal||DS.placeWalk(G.sim,r))return false;
    G.pause=false;
    return true;
  });
  L.assert(check,'전투 후 같은 길로 복귀, 잘못된 장소와 지난 화면의 명령 차단');
  await p.waitForFunction(function(){
    var G=DS.G;
    return !G.goal && Object.keys(G.sim.pl.rest).length===1;
  },null,{timeout:5000});
  L.assert(await p.evaluate(function(){
    var G=DS.G, s=G.sim, r=G.zone.pois.find(function(q){return q.t==='rest' && s.pl.rest[q.k];});
    return r && !!DS.placeWalk(s,r) && !G.goal && !G.pendPoi && !s.hunt;
  }),'도착한 쉼터 효과는 한 번만');
  await shot('rest');
};
