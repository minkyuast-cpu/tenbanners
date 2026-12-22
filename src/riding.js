// 기병 위인의 응용 전법. 평소와 같은 필살기를 쓰되, 눈앞의 배치에 따라 치는 칸과 멈추는 곳이 달라진다.
// 각성으로 밀기나 둔화가 더 붙어도 배운 전법은 유지한다. 결투와 적의 기술은 종전대로 둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// 12번 시나리오, 기병 부대 씨앗 1에 기본과 각성 13쌍씩 네 번(h_riding). 전법 전후 104승씩, 아군 사망 0씩, 평균 17.2초에서 18.6초.
var book = {
  save: { name:'구출', cue:'내 말에 타!', text:'앞 3칸에 체력이 절반 이하인 동료가 멈춰 있고 그 뒤에 적이 있으면, 안전한 내 자리로 동료를 빼내고 대신 선다.' },
  bait: { name:'유인', cue:'잡아 봐!', text:'앞 2칸 안에 적이 있으면 길 위의 적을 도발하고, 적과 멀어지는 쪽으로 두 칸까지 빠진다.' },
  net: { name:'포위', cue:'퇴로를 막아!', text:'앞 3칸 안에 적이 옆으로 뭉치면 자리를 지키며 첫 적과 상하좌우를 친다. 가장 강한 적을 한 번 더 친다.' },
  split: { name:'전열 쪼개기', cue:'양옆을 갈라!', text:'두 칸 앞에서 적의 줄이 옆으로 퍼지면 앞 3칸과 가운데 양옆을 친다. 가운데로 파고들며 적을 양옆으로 민다.' },
  turn: { name:'꺾어 치기', cue:'고삐를 틀어!', text:'앞의 적을 지나 옆으로 꺾으면 더 많이 맞힐 수 있을 때, 남은 거리만큼 방향을 틀어 달린다.' }
};
DS.rideBook = book;
function style(w) {
  var sk=w.sk;
  if (w.cls!=='cav' || sk.tg!=='dir' || !sk.dash || sk.beats || sk.fall || sk.cast) return '';
  function has(t,s){ return sk.eff.some(function(e){ return e.t===t && (!s || e.s===s); }); }
  if (has('buff','shd') || sk.eff.some(function(e){return e.t==='gauge' && e.to==='ally';})) return 'save';
  if (has('taunt')) return 'bait';
  if (has('wTop')) return 'net';
  if (has('knock')) return 'split';
  return 'turn';
}
DS.WI_LIST.forEach(function(w){
  var k=style(w);
  if (!k) return;
  [false,true].forEach(function(aw){
    var sk=DS.SKILLS[DS.wiUlt(w.id,aw)];
    if (!sk || !sk.dash || sk.beats || sk.cast || sk.fall) return;
    sk.ride=k;
    sk.desc+=' 전법 · '+book[k].name+': '+book[k].text;
  });
});
function safe(sim,v,x,y) {
  var j=y*sim.w+x;
  return sim.pass(v.mt,x,y) && !sim.dz[v.side][j] && sim.kind[j]!=='lava';
}
// 자동 지휘, 겨눔, 실제 공격은 같은 계산을 쓴다. 칸을 고를 때는 사람·지도·난수를 건드리지 않는다.
DS.rideTiles = function(sim,u,S,line,plan) {
  if (u.side!=='ally' || u.arena || !line.length || u.veil) return line;
  var k=S.ride, dx=line[0][0]-u.x, dy=line[0][1]-u.y, first=0, i, a, v;
  function at(n,l){ return [u.x+dx*n-dy*l,u.y+dy*n+dx*l]; }
  function open(t){ return sim.inb(t[0],t[1]) && sim.pass(u.mt,t[0],t[1]); }
  function unit(t){ return sim.occ[t[1]*sim.w+t[0]]; }
  function foe(v){ return v && !v.dead && !v.veil && v.side==='enemy'; }
  function use(tiles,route,friend) {
    if (plan) { plan.kind=k; plan.route=route; plan.friend=friend; plan.dx=dx; plan.dy=dy; }
    return tiles;
  }
  for(i=0;i<line.length;i++) {
    if (!open(line[i])) break;
    v=unit(line[i]);
    if (foe(v)) { first=i+1; break; }
    if (k==='save' && i<3 && v && !a && !v.veil && (v.role==='cmd'||v.role==='merc') &&
        v.hp*2<=v.mhp && !v.order && !v.seq && sim.canSwap(u,v) && safe(sim,v,u.x,u.y) && safe(sim,u,v.x,v.y)) a=v;
  }
  if (!first) return line;
  if (k==='save') {
    if (!a || sim.units.some(function(f){return foe(f) && DS.fpDist(u,f)<=1;})) return line;
    return use(line,[],a);
  }
  if (k==='bait') return first<=2 ? use(line,[]) : line;
  var old=sim.victims(u,S,line);
  function score(tiles) {
    var foes=sim.victims(u,S,tiles);
    if (old.some(function(f){return f.role==='boss' && foes.indexOf(f)<0;})) return -1;
    return foes.length;
  }
  if (k==='turn') {
    var best=line, count=old.length;
    for(var sign=-1;sign<=1;sign+=2) {
      var path=line.slice(0,first);
      for (i=1;i<=S.len-first;i++) {
        var cell=at(first,i*sign);
        if (!open(cell)) break;
        path.push(cell);
      }
      var n=score(path);
      if(n>count){ best=path; count=n; }
    }
    return best===line ? line : use(best,best);
  }
  if (first>3) return line;
  var pivot=k==='net'?first:2, flanks=[at(pivot,-1),at(pivot,1)].filter(open);
  if (!flanks.some(function(t){ var f=unit(t); return foe(f) && old.indexOf(f)<0; })) return line;
  var core=k==='net'?[at(first,0),at(first-1,0),at(first+1,0)] : line.slice(0,3);
  if (k==='split' && !core.every(open)) return line;
  var sweep=core.filter(open).concat(flanks);
  return score(sweep)>=old.length ? use(sweep,k==='net'?[]:core) : line;
};
// 필살기 단추는 한 번 눌러 쓴다. 대각선의 적을 향해 빈 줄로 달리지 않도록, 실제로 맞는 자리를 미리 본다.
DS.rideTarget = function(sim,u,S) {
  var best=null, top=0;
  [[1,0],[0,1],[-1,0],[0,-1]].forEach(function(d) {
    var x=u.x+d[0], y=u.y+d[1], plan={}, tiles=sim.areaTiles(u,S,x,y,plan);
    var foes=sim.victims(u,S,tiles).filter(function(v){return v.side==='enemy';});
    if (!foes.length) return;
    var score=foes.length*2+(plan.kind?1:0)+(plan.friend?16:0)+(foes.some(function(v){return v.role==='boss';})?32:0);
    if (score>top) { best={x:x,y:y,kind:plan.kind}; top=score; }
  });
  return best;
};
DS.rideFinish = function(sim,u,plan,tiles) {
  var k=plan.kind, a=plan.friend, x=u.x, y=u.y;
  if(k==='save') {
    // 두 칸 모두 비워 놓고 함께 바꾼다. 공격 중 사라진 아군이나 움직일 수 없는 사람은 옮기지 않는다.
    if (!a || !sim.canSwap(u,a) || sim.occ[a.y*sim.w+a.x]!==a || !safe(sim,a,x,y) || !safe(sim,u,a.x,a.y)) return;
    sim.unplace(a); sim.moveTo(u,a.x,a.y); a.x=x; a.y=y; sim.place(a);
    a.swapT=u.swapT=sim.t+.8; a.busy=Math.max(a.busy,.16); a.idle=false; a._stT=sim.t;
    sim.emit({t:'leap',id:a.id,x:x,y:y,back:1});
    sim.emit({t:'leap',id:u.id,x:u.x,y:u.y,dash:1});
  } else if (k==='bait') sim.hopBack(u,2);
  else if (plan.route.length) sim.dashTo(u,plan.route);
  sim.emit({t:'ride',id:u.id,kind:k,from:[x,y],to:[u.x,u.y],tiles:tiles,aid:a && a.id});
};
})();
