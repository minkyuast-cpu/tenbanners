// 전장의 필름. 싸움이 흘러간 자리를 읽기만 한다. 판정이나 난수를 다시 돌리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.ui || !DS.G) return;      // 화면이 없는 결투 계산에는 필름을 만들지 않는다.
var G = DS.G, U = DS.ui, esc = U.esc, tapes = new WeakMap(), last = new WeakMap();
var PI = Math.PI, tau = PI * 2, span = 60;
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function mix(a, b, p) { return a + (b - a) * p; }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function clock(t) { t = Math.floor(t + 0.0001); return pad(Math.floor(t / 60)) + ':' + pad(t % 60); }
function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function cx(u) { return u.x + ((u.fw || 1) - 1) / 2; }
function cy(u) { return u.y + ((u.fh || 1) - 1) / 2; }
function member(r, u) {
  if (!u) return null;
  var m = r.by[u.id];
  if (m || r.cast.length >= 256) return m;
  var face = DS.unitSprite(u);
  m = { i:r.cast.length, name:String(u.mn || u.name || (u.side === 'ally' ? '아군' : '적')), side:u.side,
    boss:u.role === 'boss', hero:!!u.hero, face:face[0], pal:face[1], big:!!u.big,
    dress:u.role === 'cmd' && u.side === 'ally' && DS.unitSpriteName ? DS.unitSpriteName(u) : null };
  r.cast.push(m); r.by[u.id] = m;
  return m;
}
// 붉은 칸이 켜진 순간부터 걷는 발을 본다. 여러 걸음이 한 화면에 몰려도 밀려난 뒤의
// 자리를 피한 자리로 잘못 세지 않도록 공격이 풀리기 직전(castEnd)에 끝을 찍는다.
function inside(a,u) {
  return a.tiles.some(function (p) { return DS.fpTile(p[0],p[1],u)===0; });
}
function point(p,u,t) {
  var x=cx(u),y=cy(u),prev=p.path[p.path.length-1];
  if(!prev || prev.x!==x || prev.y!==y) p.path.push({x:x,y:y,t:t});
}
function watch(r,s,e) {
  var a,u;
  if(e.t==='cast') {
    var b=s.byId[e.id], sk=DS.SKILLS[e.sk];
    if(!b || b.side!=='enemy' || b.role!=='boss' || !sk || !e.tiles || !e.tiles.length ||
       !sk.eff.some(function(k){return k.t==='dmg';}))return;
    a={tid:e.tid, sk:e.sk, start:s.t, tiles:e.tiles, team:[], from:member(r,b)};
    s.cmds().forEach(function(v){
      if(v.veil || !inside(a,v))return;
      var p={id:v.id, who:member(r,v), cls:v.cls, path:[]};
      if(p.who){point(p,v,s.t);a.team.push(p);}
    });
    if(a.team.length && a.from)r.aims[e.tid]=a;
    return;
  }
  if(e.t==='move') {
    u=s.byId[e.id];
    if(!u || u.role!=='cmd' || u.side!=='ally')return;
    for(var k in r.aims) {
      a=r.aims[k];
      for(var i=0;i<a.team.length;i++)if(a.team[i].id===u.id)point(a.team[i],u,s.t);
    }
    return;
  }
  a=r.aims[e.tid]; delete r.aims[e.tid];
  if(!a || e.cancel || s.t<=a.start)return;
  a.t=s.t;a.out=0;
  for(var j=0;j<a.team.length;j++){
    var v=a.team[j]; u=s.byId[v.id];
    if(!u || u.dead || u.veil)return;
    point(v,u,s.t); v.safe=!inside(a,u);
    if(v.safe)a.out++;
  }
  r.roads.push(a);
  if(r.roads.length>32)r.roads.shift();
}
// 손을 떼서 실제로 내린 지시만 구별한다. 뜻대로 갔는지는 마지막 위치로 따로 본다.
DS.reelStep=function(s,u,tid){
  var r=tapes.get(s);
  if(!r || r.finished)return;
  for(var k in r.aims){
    var a=r.aims[k];
    if(tid!=null && String(tid)!==k)continue;
    var p=a.team.find(function(m){return m.id===u.id;});
    if(!p || !inside(a,u))continue;
    if(tid!=null || !a.lead){a.lead=p;a.call=s.t;a.group=tid!=null;}
  }
};
function roadResult(a) {
  var n=a.team.length;
  return !a.out ? (n===1?'붉은 칸에 남았다':n+'명 모두 안에 남았다') :
    n===1 ? '붉은 칸을 벗어났다' : a.out===n ? n+'명 모두 밖으로' : a.out+'명은 밖으로 · '+(n-a.out)+'명은 안에';
}
function bestRoad(r,sk) {
  var pick=null,score=-1;
  r.roads.forEach(function(a){
    if(a.start<r.start || a.t>r.end || (sk && sk!==a.sk))return;
    var w=(a.lead?10:0)+a.team.length+(a.out<a.team.length?1:0);
    if(w>=score){pick=a;score=w;}
  });
  return pick;
}
function previous(s,sc,sk) {
  var r=last.get(s);
  return r && sc && !sc.pit && !sc.stand && r.sc===sc.id && bestRoad(r,sk);
}
DS.reelLesson=function(s,sc,sk) {
  var a=previous(s,sc,sk);
  if(!a)return '';
  var n=a.team.length, left=n-a.out;
  if(left)return '지난번엔 '+left+'명이 붉은 칸에 남았어요. '+(n>1?'함께 비킬 길이 보이면 비키기를 위로 밀어 보세요.':'붉은 칸이 켜질 때 비키기를 눌러 보세요.');
  return n===1?'지난번엔 이 기술이 닿기 전에 빠져나왔어요.':
    '지난번엔 '+(a.group?'함께 비키기로 ':'')+n+'명 모두 붉은 칸을 벗어났어요.';
};
DS.reelReply=function(sim,tid) {
  var r=tapes.get(sim), now=r && r.roads.find(function(a){return a.tid===tid;});
  if(!now || now.out!==now.team.length || now.team.length<2)return '';
  var a=previous(G.save,G.scn,now.sk);
  if(a && a.out<a.team.length)return now.lead && now.lead.cls==='mar'?'악! 이번엔 모두 빠졌습니다!':'이번엔 다 나왔어!';
  return '';
};

// 한 번에 한 판, 마지막 60초. 좌표는 반 칸 단위, 체력은 비율로만 담는다.
// 타임라인은 저장·실시간 대전·온라인 순위 어디에도 들어가지 않는다.
DS.reelStart = function (sim, sc) {
  if (!sc || sc.pit || sc.stand || sim.mode !== 'scn' || !DS.scn(sc.id)) return;
  if(!tapes.has(sim)){
    var send=sim.emit;
    sim.emit=function(e){
      if(e.t==='cast' || e.t==='castEnd' || e.t==='move'){
        var r=tapes.get(this);
        if(r && !r.finished)try{watch(r,this,e);}catch(x){if(DS.DEBUG)throw x;}
      }
      return send.call(this,e);
    };
  }
  tapes.set(sim, { aims:Object.create(null), roads:[], sc:sc.id, name:sc.name, theme:sc.theme, tiles:sim.kind.slice(), w:sim.w, h:sim.h,
    by:Object.create(null), cast:[], frames:[], events:[], next:0, end:-1 });
  DS.reelFrame(sim, []);
};
DS.reelFrame = function (sim, events) {
  var r = tapes.get(sim);
  if (!r || r.finished) return;
  try {
    var t = sim.t, f = r.frames, a = r.events, i, u, m, e, src;
    if (!events.length && t < r.next && !sim.result) return;
    if (sim.result && t === r.end && !events.length) return;
    for (i = 0; i < events.length; i++) {
      e = events[i];
      if (e.t !== 'hit' && e.t !== 'heal' && e.t !== 'die' || e.flee) continue;
      u = sim.byId[e.id]; m = member(r, u); if (!m) continue;
      src = e.by && sim.byId[e.by];
      a.push({ t:t, kind:e.t, who:m, from:member(r, src), v:Math.round(e.v || 0), crit:!!e.crit,
        x:cx(u), y:cy(u), sx:src ? cx(src) : cx(u), sy:src ? cy(src) : cy(u) });
      if (e.foot) a[a.length-1].foot=e.foot;
      if (e.through) a[a.length-1].through=e.through;
      var moment = sim.duet && sim.duet.best;
      if (moment && moment.event === e) {
        r.pair = { e:a[a.length-1], m:moment, first:member(r,sim.byId[moment.a]), second:member(r,sim.byId[moment.b]) };
      }
    }
    while (a.length && (a[0].t < t - span || a.length > 1536)) a.shift();
    if (t < r.next && !sim.result) return;
    var row = [];
    for (i = 0; i < sim.units.length; i++) {
      u = sim.units[i]; if (u.dead || (u.veil && u.side==='enemy')) continue;
      m = member(r, u); if (!m) continue;
      row.push(m.i, cx(u) * 2, cy(u) * 2, clamp(Math.round(u.hp / u.mhp * 255), 1, 255));
    }
    if (f.length && f[f.length - 1].t === t) f.pop();
    f.push({ t:t, p:new Uint8Array(row) });
    while (f[0].t < t - span) f.shift();
    r.next = t + 0.14; r.end = t;
  } catch (x) { tapes.delete(sim); if (DS.DEBUG) throw x; }
};
function selectShots(r) {
  var best = {}, picks = [], lose = r.lost;
  if (r.duet) picks.push({ e:r.pair.e, title:r.duet.title });
  function mark(k, e, weight, title) {
    if (!best[k] || best[k].weight <= weight) best[k] = { e:e, weight:weight, title:title };
  }
  r.events.forEach(function (e) {
    if (e.t < r.start) return;
    var ally = e.who.side === 'ally';
    if (e.kind === 'die') {
      if (ally) mark('fall', e, e.t, e.who.name + '의 마지막 순간');
      else if (e.from && e.from.side === 'ally') mark('last', e, e.t + (e.who.boss ? 10000 : 0), e.who.boss ? '보스를 쓰러뜨리다' : '마지막 처치');
    } else if (e.kind === 'heal' && ally) mark('heal', e, e.v, '다시 일어설 힘');
    else if (e.kind === 'hit') {
      if (e.foot && !ally) mark('foot',e,e.v+e.foot.extra,e.foot.title);
      if (ally) mark('danger', e, e.v, '가장 아픈 한 방');
      else if (e.from && e.from.side === 'ally') mark('hit', e, e.v, '가장 강한 한 방');
    }
  });
  var a=bestRoad(r);
  if(a){
    var m=a.lead || a.team[0], p=m.path[0], q=m.path[m.path.length-1];
    var moment={kind:'road',road:a,from:a.from,who:m.who,t:a.t,x:q.x,y:q.y,sx:p.x,sy:p.y};
    mark('road',moment,1,DS.SKILLS[a.sk].name+' · '+(a.lead?(a.group?'함께 비키기':'혼자 비키기'):'붉은 칸'));
  }
  (lose ? ['fall','road','danger','hit','heal','last'] : ['last','road','fall','foot','hit','heal','danger']).forEach(function (k) {
    var v = best[k];
    if (v && picks.length < 3 && !picks.some(function (p) { return Math.abs(p.e.t - v.e.t) < 0.85; })) picks.push(v);
  });
  r.shots = picks.sort(function (a,b) { return a.e.t - b.e.t; });
}
function caption(e) {
  if (e.road) return roadResult(e.road);
  if (e.duet && e.duet.help) return e.duet.a+'  ›  '+e.duet.b+'  ·  '+e.duet.title;
  if (e.duet) return e.kind === 'heal' ? e.duet.a + ' › ' + e.duet.b + '  ·  체력 +' + e.v :
    e.duet.a + ' ' + e.duet.first + '  ›  ' + e.duet.b + ' ' + e.v;
  var a = e.from && e.from.name, b = e.who.name;
  if (e.foot) return a+'  ·  '+e.foot.title+'  '+e.v+(e.foot.extra?' + '+e.foot.extra:'');
  if (e.kind === 'heal') return b + '  ·  체력 +' + e.v;
  if (e.kind === 'die') return a ? a + '  ›  ' + b + ' 처치' : b + ' 쓰러짐';
  return (a ? a + '  ›  ' : '') + b + '  ·  ' + (e.crit ? '치명타 ' : '피해 ') + e.v;
}
function playIcon(pause) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="' +
    (pause ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3L21 12L6 21Z') + '"/></svg>';
}
function link(r, map) {
  return '<button type="button" class="reel-link" data-reel><i>' + playIcon(false) + '</i><b>전장의 필름<small>' +
    (map ? esc(r.name) + ' · 이번 접속의 마지막 판' : '결정적 순간 다시 보기') + '</small></b><span>' + clock(r.end - r.start) + ' ›</span></button>';
}
DS.reelLink = function (s) { var r = last.get(s); return r ? link(r, true) : ''; };
DS.reelFinish = function (o, sim, lost) {
  var r = tapes.get(sim);
  if (!r || r.finished || !r.frames.length || r.end < 0.3) return;
  r.finished = true; r.lost = lost; r.start = r.frames[0].t;
  var d = sim.duet, pair = r.pair;
  if (!lost && d && d.feature && pair && pair.m === d.best && pair.m.start >= r.start && r.events.indexOf(pair.e) >= 0) {
    r.duet = pair.e.duet = d.feature;
  }
  selectShots(r);
  if (!r.shots.length) return;
  r.aims=null;
  r.roads=r.roads.filter(function(a){return a.start>=r.start && a.t<=r.end;});
  last.set(G.save, r);
  var at = lost ? o.querySelector('.lose .rhead') : o.querySelector('.rbody .rlost') || o.querySelector('.rbody .rhead');
  if (!at) return;
  at.insertAdjacentHTML('afterend', link(r, false));
  if (r.duet) DS.duetCard(o.querySelector('[data-reel]'),sim,clock(pair.e.t),playIcon(false));
  o.querySelector('[data-reel]').addEventListener('click',function () { open(r); });
};
DS.reelOpen = function () { var r = last.get(G.save); if (r) open(r); };

// 카메라와 배우가 같은 좌표를 쓴다. 바닥은 창을 열 때 한 장만 그린다.
function px(x,y) { return (x-y)*39; }
function py(x,y) { return (x+y)*20; }
function poly(g, c, v) {
  g.fillStyle = c; g.beginPath(); g.moveTo(v[0], v[1]);
  for (var i=2;i<v.length;i+=2) g.lineTo(v[i],v[i+1]);
  g.closePath(); g.fill();
}
function oval(g,c,x,y,w,h) {
  g.fillStyle = c; g.beginPath(); g.ellipse(x,y,w,h,0,0,tau); g.fill();
}
function glow(g,x,y,size,col) {
  var v=g.createRadialGradient(x,y,0,x,y,size);
  v.addColorStop(0,col); v.addColorStop(1,'transparent');
  g.fillStyle=v; g.fillRect(x-size,y-size,2*size,2*size);
}
function box(g,c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); }
function grove(g,x,y,k,cold) {
  var d=0.7+k*0.45;
  g.save(); g.translate(x,y); g.scale(d,d);
  oval(g,'#081e285e',6,1,19,8);
  box(g,'#402633',-4,-18,8,19); box(g,'#b16a42',-3,-13,3,12);
  for (var j=0;j<3;j++) {
    var w=19-4*j, h=-8-11*j;
    poly(g,'#102a34',[-w,h,0,h-26,w,h,7,h+3,0,h+6,-8,h+3]);
    poly(g,cold?'#55909a':'#267468',[-w,h-3,0,h-28,w-1,h-4,5,h-2,0,h+1,-10,h-3]);
    poly(g,cold?'#cce2df':'#79aa70',[-w,h-3,0,h-28,-6,h-6,-11,h-8]);
    poly(g,'#173b46',[0,h+1,0,h-28,w,h-4,8,h-5,10,h-2]);
    box(g,cold?'#fff4e7':'#c0cc80',-6,h-20,4,3);
  }
  g.restore();
}
function cottage(g) {
  oval(g,'#0e1a29a0',7,2,34,13);
  poly(g,'#9c6747',[-26,-27,-3,-42,23,-27,23,0,0,11,-26,0]);
  poly(g,'#e3ae6d',[-26,-27,-3,-42,-3,10,-26,0]);
  poly(g,'#342038',[-34,-21,-7,-52,12,-46,32,-20,1,-6]);
  poly(g,'#bf4a37',[-34,-25,-7,-55,13,-47,31,-24,1,-10]);
  poly(g,'#fc9760',[-34,-25,-7,-55,7,-29,-17,-17]);
  poly(g,'#723342',[1,-10,7,-29,13,-47,31,-24]);
  box(g,'#492938',-16,-12,9,15);
  box(g,'#ffd273',5,-10,8,8); box(g,'#88503b',8,-10,2,8);
  glow(g,9,-5,21,'#ffbd535c');
}
function ground(r) {
  var ox=39*r.h+10, oy=90, side=r.w+r.h, cv=canvas(39*side+20,20*side+140);
  var g=cv.getContext('2d'), seed=31+r.sc, cold=/snow|ice|winter/.test(r.theme), hot=/lava|volcano|hell/.test(r.theme);
  function rand() { seed=(1664525*seed+1013904223)>>>0; return seed/4294967296; }
  var turf=cold?['#638393','#7796a1','#91adb3']:hot?['#453544','#58404a','#67494b']:['#266655','#30745c','#35765b'];
  var stone=['#495269','#525974','#656681'],sand=['#aa7955','#bc925e','#c89968'];
  for(var y=0;y<r.h;y++) for(var x=0;x<r.w;x++){
    var k=r.tiles[y*r.w+x], water=k==='water'||k==='ford', flame=k==='lava', path=k==='road'||k==='sand'||k==='bridge';
    var rock=/^(wall|mount|floor|pillar|ice)$/.test(k), block=/^(wall|mount|pillar)$/.test(k), a=rand();
    var colors=water?['#146078','#156d87','#167891']:flame?['#ce4930','#df5a30','#fb873a']:path?sand:rock?stone:turf;
    g.save(); g.translate(ox+px(x,y),oy+py(x,y));
    if (x===r.w-1||y===r.h-1) {
      poly(g,'#14243a',[-39,0,39,0,39,17,0,37,-39,17]);
      poly(g,'#28374b',[-39,0,0,20,0,37,-39,17]);
    }
    poly(g,colors[Math.floor(a*3)],[0,-21,41,0,0,21,-41,0]);
    poly(g,'#1524372e',[-39,0,0,18,39,0,0,20]);
    for (var i=0;i<14;i++) {
      var j=rand()*31-15, l=rand()*31-15, u=j-l,v=(j+l)*0.5;
      box(g,rand()<0.5?'#081a3033':'#fff2ae2e',u,v,water||flame?10:5,2);
      if (!rock&&!path&&!water&&!flame && i%4===0) {
        box(g,'#122f355c',u,v-2,2,4); box(g,hot?'#ffab58':'#93c77c',u+2,v-3,2,3);
      }
    }
    if(k==='bridge') for(i=-4;i<=4;i++) poly(g,'#774632',[i*4-17,i*2+9,i*4+17,i*2-9,i*4+18,i*2-8,i*4-16,i*2+10]);
    if (k==='forest') { grove(g,-14,0,a,cold); if(a>0.28) grove(g,11,4,rand(),cold); }
    else if(k==='house') cottage(g);
    else if(block) {
      var h=k==='pillar'?36:17;
      poly(g,'#353452',[-35,-h,35,-h,35,0,0,18,-35,0]);
      poly(g,'#26304a',[0,18,0,18-h,35,-h,35,0]);
      poly(g,'#777990',[-35,-h,0,-18-h,35,-h,0,18-h]);
      poly(g,'#a3a3b0',[-35,-h,0,-18-h,0,-15-h,-30,1-h]);
    } else if(k==='plain'&&a>0.72) {
      for(i=0;i<4;i++) box(g,i===0?'#ffc858':'#ffdcb4',rand()*16-8,rand()*10-5,3,3);
    }
    g.restore();
  }
  return { cv:cv, ox:ox, oy:oy };
}
// 운 좋게 한 번 터진 공격도 지나치지 않도록 공격자와 맞은 이를 함께 따라간다.
function track(r) {
  var frames=r.frames;
  frames.forEach(function (f) {
    var x=0,y=0,sum=0,i, a=f.p;
    for(i=0;i<a.length;i+=4) {
      var m=r.cast[a[i]], z=m.side==='ally'?(m.hero?3:1):0;
      x+=a[i+1]*0.5*z; y+=a[i+2]*0.5*z; sum+=z;
    }
    for (i=0;i<r.events.length;i++) {
      var e=r.events[i], dt=Math.abs(e.t-f.t);
      if(dt>1.3) continue;
      var w=(1.3-dt)*(e.kind==='die'?9:2);
      x+=(e.sx+e.x)*0.5*w; y+=(e.sy+e.y)*0.5*w; sum+=w;
    }
    f.x=sum?x/sum:r.w/2; f.y=sum?y/sum:r.h/2;
  });
  frames.forEach(function (f,i) {
    var x=0,y=0,w=0;
    for(var j=Math.max(0,i-6);j<=Math.min(frames.length-1,i+6);j++){
      var d=7-Math.abs(i-j); x+=frames[j].x*d; y+=frames[j].y*d; w+=d;
    }
    f.fx=x/w; f.fy=y/w;
  });
}
function pose(r,t) {
  var fs=r.frames,i=fs.length-1;
  while(i>0 && fs[i].t>t) i--;
  var f=fs[i], n=fs[i+1]||f, p=clamp((t-f.t)/(n.t-f.t||1),0,1), cast=[], to=[], ev=[];
  for(i=0;i<n.p.length;i+=4) to[n.p[i]]=i;
  for(i=0;i<f.p.length;i+=4) {
    var id=f.p[i], j=to[id], x=f.p[i+1]/2,y=f.p[i+2]/2, dx=0,dy=0;
    if(j!=null) { dx=n.p[j+1]/2-x; dy=n.p[j+2]/2-y; }
    cast[id]={m:r.cast[id], x:x+dx*p, y:y+dy*p, hp:f.p[i+3]/255, step:!!(dx||dy), flip:dx<dy};
  }
  for(i=r.events.length-1;i>=0;i--) {
    var e=r.events[i], dt=t-e.t;
    if(dt>0.76) break;
    if(dt< -0.24) continue;
    ev.push(e);
    if(e.kind==='die' && dt>=0) cast[e.who.i]={m:e.who,x:e.x,y:e.y,hp:0,fall:dt};
  }
  return {cast:cast.filter(Boolean).sort(function(a,b){return a.x+a.y-b.x-b.y;}),events:ev,
    x:mix(f.fx,n.fx,p),y:mix(f.fy,n.fy,p)};
}
function type(g,text,x,y,sz,color,width,align) {
  if(DS.founderText)text=DS.founderText(String(text));
  g.font='700 '+sz+'px "TB Body B", sans-serif'; g.textAlign=align||'center'; g.textBaseline='middle';
  g.fillStyle=color; g.fillText(text,x,y,width);
}
function spark(g,x,y,t,heal,crit) {
  var col=heal?'#85ffbe':crit?'#ff9f61':'#ffde80', i, size=crit?46:32;
  g.save(); g.translate(x,y); g.globalAlpha=clamp(1-t*2,0,1);
  glow(g,0,0,size*1.5,col+'a8');
  if (heal) {
    for (i=0;i<4;i++) {
      var dx=24*Math.cos(i*2),dy=12-60*t-i*6;
      box(g,col,dx-4,dy,10,3); box(g,col,dx,dy-4,3,10);
    }
  } else {
    g.rotate(-0.68);
    if (t<0.26) poly(g,'#fff9c5',[-size*1.4,0,0,-4,size*1.7,0,0,4]);
    for (i=0;i<11;i++) {
      g.rotate(2.4);
      var d=(0.2+1.9*t)*size*(1+(i%3)*0.4);
      poly(g,i%2?col:'#fff4d9',[d,0,d+10,-1.6,d+19,0,d+10,1.6]);
    }
  }
  g.restore();
}
function actorSprite(m, flip, tint) {
  var opt = {flip:flip,hd:1,tint:tint};
  return (m.dress && DS.artCanvas && DS.artCanvas(m.dress,m.pal,opt)) || DS.spriteCanvas(m.face,m.pal,opt);
}
// 마지막에 누가 어느 칸을 비웠는지 보여 준다. 멀리 밀리거나 뛰어넘은 칸 사이에 길을 꾸미지 않는다.
function roadCamera(a) {
  var l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  a.team.forEach(function(m){m.path.forEach(function(p){
    var x=px(p.x,p.y),y=py(p.x,p.y);
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  });});
  var x=(r+l)/78,y=(b+t)/40;
  return {x:(y+x)/2,y:(y-x)/2,w:r-l,h:b-t};
}
function paintRoad(g,a,t) {
  var done=t>=a.t;
  g.save();
  g.globalAlpha=clamp((a.t+.95-t)/.5,0,1);
  g.lineWidth=1.5;g.strokeStyle=done?'#ffbf77':'#ffa597';
  a.tiles.forEach(function(p){
    var x=px(p[0],p[1]),y=py(p[0],p[1]);
    poly(g,done?'#e953268f':'#d42e3aab',[x-36,y,x,y-18,x+36,y,x,y+18]);
    g.stroke();
    box(g,'#ffdaa7',x-3,y-1,6,2);
  });
  g.lineCap='round';g.lineJoin='round';
  a.team.forEach(function(m){
    var color=done&&!m.safe?'#ffb38f':m===a.lead?'#ffe48b':'#81fff0';
    var last;
    m.path.forEach(function(p){
      if(p.t>t)return;
      var x=px(p.x,p.y),y=py(p.x,p.y);
      if(last && Math.abs(last.x-p.x)+Math.abs(last.y-p.y)===1){
        g.beginPath();g.moveTo(px(last.x,last.y),py(last.x,last.y));g.lineTo(x,y);
        g.strokeStyle='#132538';g.lineWidth=7;g.stroke();
        g.strokeStyle=color;g.lineWidth=3;g.stroke();
      }
      oval(g,'#122437',x,y,6,4);oval(g,color,x,y,4,2.5);
      last=p;
    });
  });
  g.restore();
}
function activeRoad(r,spot,t) {
  if(spot && spot.road && t>=spot.road.start && t<spot.t+.95)return spot.road;
  for(var j=r.roads.length-1;j>=0;j--){
    var a=r.roads[j];
    if(a.t+.95<=t)break;
    if(a.start<=t && a.start>=r.start)return a;
  }
}
function roadWords(a,t) {
  if(t>=a.t)return DS.SKILLS[a.sk].name+' · '+roadResult(a);
  var warn=DS.SKILLS[a.sk].name+' · '+(Math.ceil((a.t-t)*10)/10).toFixed(1)+'초 뒤';
  if(!a.lead || t<a.call || G.save.opt.bark===false || a.t-t<.5)return warn;
  var say=a.group ? {inf:'방패 뒤에 붙지 마! 흩어져!',arc:'화살은 나중에 주워! 뛰어!',mag:'저건 내가 쏜 거 아냐!',mar:'악! 전원 흩어집니다!',
    pike:'창은 내가 챙길게. 먼저 가!',mon:'다친 데는 나가서 보자.',cle:'한 사람씩, 숨 내쉬고!',cav:'말부터 빼자. 옆으로!',fly:'위에서 길 봐 줄게!',sha:'그림자까지 데리고 나와!'} :
    {inf:'방패도 저건 못 막겠네.',arc:'쏘고 싶어도 일단 뛰자.',mag:'저 주문, 너무 잘 아는데.',mar:'악! 발부터 빼겠습니다!'};
  return a.lead.who.name+' “'+(say[a.lead.cls] || (a.group?'다들 내 쪽 말고, 옆으로!':'저긴 내 자리였는데!'))+'”';
}

function stage(r) {
  var bg=ground(r), sprites={};
  track(r);
  return function (g,w,h,t,wide,spot) {
    var p=pose(r,t), ax=p.x, ay=p.y, zoom=wide?0.58:1, i, u;
    var road=activeRoad(r,spot,t);
    var duo=spot && spot.duet && r.pair, one, two;
    if (duo) p.cast.forEach(function(a){ if(a.m===duo.first) one=a; if(a.m===duo.second) two=a; });
    if(spot) {
      var f=clamp((3.2-Math.abs(t-spot.t))/2,0,1);
      f=f*f*(3-2*f);
      var tx=(spot.sx+spot.x)/2, ty=(spot.sy+spot.y)/2;
      var dist=Math.abs(px(spot.x-spot.sx,spot.y-spot.sy)), rise=Math.abs(py(spot.x-spot.sx,spot.y-spot.sy));
      if(spot.road){
        var cam=roadCamera(spot.road);
        tx=cam.x;ty=cam.y;dist=cam.w;rise=cam.h;
        f=clamp((t-spot.road.start+.45)/.45,0,1)*clamp((spot.t+1.5-t)/.65,0,1);
      }
      if(spot.foot && spot.foot.bx!=null && !duo) {
        // 관통으로 맞은 뒤쪽 적과 한 걸음 곁으로 간 동료도 함께 담는다.
        var point=spot.foot;
        tx=(spot.sx+spot.x+point.bx)/3; ty=(spot.sy+spot.y+point.by)/3;
        [[spot.sx,spot.sy],[spot.x,spot.y],[point.bx,point.by]].forEach(function(q){
          dist=Math.max(dist,2*Math.abs(px(q[0]-tx,q[1]-ty)));
          rise=Math.max(rise,2*Math.abs(py(q[0]-tx,q[1]-ty)));
        });
      }
      if(one && two) {
        tx=(one.x+two.x+spot.x)/3; ty=(one.y+two.y+spot.y)/3;
        [one,two,spot].forEach(function(u){
          dist=Math.max(dist,2*Math.abs(px(u.x-tx,u.y-ty)));
          rise=Math.max(rise,2*Math.abs(py(u.x-tx,u.y-ty)));
        });
      }
      ax=mix(ax,tx,f); ay=mix(ay,ty,f);
      zoom*=mix(1,spot.road?Math.min(1,304/(dist+60),183/(rise+74)):Math.min(1.25,260/(dist+1),145/(rise+1)),f);
    }
    g.save(); box(g,'#0e1c2b',0,0,w,h);
    g.translate(w/2,h*0.55);
    var scale=zoom*Math.min(w/355,h/270);
    g.scale(scale,scale); g.translate(-px(ax,ay),-py(ax,ay));
    g.imageSmoothingEnabled=false;
    g.drawImage(bg.cv,-bg.ox,-bg.oy);
    // 숲에서 들어오는 빛, 빛을 따라 떠다니는 작은 잎과 불티
    for(i=-1;i<=1;i++) {
      var left=px(ax,ay)+i*106+Math.sin(t*0.4+i)*14, top=py(ax,ay)-220;
      poly(g,'rgba(255,242,157,.06)',[left,top,left+48,top,left-115,top+390,left-211,top+390]);
    }
    if(road)paintRoad(g,road,t);
    var fx=[], focus=spot && Math.abs(t-spot.t)<1.7;
    p.events.forEach(function(e){
      var dt=t-e.t, victim=fx[e.who.i]||(fx[e.who.i]={});
      if(e.kind==='hit' && dt>=0 && dt<0.19) victim.hurt=1-dt/0.19;
      if(e.kind!=='hit'||!e.from || dt< -0.2 || dt>0.16) return;
      var x=px(e.x,e.y), y=py(e.x,e.y)-21, x0=px(e.sx,e.sy), y0=py(e.sx,e.sy)-21;
      if(e.through){
        // 뒤의 피해는 두 번째 화살이 아니라 앞에 맞은 한 발의 끝이다.
        if(dt>=0 && !DS.calmFx()){
          var tail=e.through;
          g.save();g.globalAlpha=1-dt/0.16;g.strokeStyle='#ffe387';g.lineWidth=3;
          g.beginPath();g.moveTo(px(tail.x,tail.y),py(tail.x,tail.y)-21);g.lineTo(x,y);g.stroke();g.restore();
        }
        return;
      }
      var act=fx[e.from.i]||(fx[e.from.i]={}), d=Math.hypot(x-x0,y-y0);
      act.flip=x<x0;
      if(d>65 && dt<0) {
        var q=1+dt/0.2;
        g.save(); g.translate(mix(x0,x,q),mix(y0,y,q)-Math.sin(q*PI)*12); g.rotate(Math.atan2(y-y0,x-x0));
        poly(g,e.from.side==='ally'?'#ffdf8b':'#ff867e',[-30,0,0,-3,8,0,0,3]); box(g,'#fff',-5,-1,10,2); g.restore();
      } else if (d<=65) {
        act.dx=(x-x0)*0.33*Math.max(0,1-Math.abs(dt)*6);
        act.dy=(y-y0)*0.33*Math.max(0,1-Math.abs(dt)*6);
      }
    });
    p.cast.forEach(function(a){
      var m=a.m, ally=m.side==='ally', x=px(a.x,a.y), y=py(a.x,a.y);
      var c=fx[m.i]||{}, flip=c.flip!=null?c.flip:(a.step?a.flip:!ally);
      var key=m.i+'_'+(+flip), size=m.big?82:m.boss?66:m.hero?54:48;
      if(!sprites[key]) sprites[key]=actorSprite(m,flip);
      var ring=a===one?'#ffcd6a':a===two?'#7dfffb':m.hero?'#ffdc7e':ally?'#78f1db':'#ff9787';
      g.save(); g.translate(x,y);
      if(a.fall!=null) g.globalAlpha=Math.max(0,1-a.fall*1.6);
      oval(g,'#09152e88',3,4,size*0.42,8);
      if((focus&&(m===spot.from||m===spot.who||a===one||a===two))||m.hero||m.boss) {
        g.strokeStyle=ring; g.lineWidth=2; g.beginPath(); g.ellipse(0,1,size*0.44,10,0,0,tau); g.stroke();
        glow(g,0,-16,size,ring+'35');
      }
      var bounce=a.step?Math.abs(Math.sin(t*16))*5:Math.sin(t*3+m.i)*1.2;
      g.translate((c.dx||0)+(c.hurt?Math.sin(t*108)*3:0),(c.dy||0)-bounce);
      if(a.fall!=null) g.rotate(Math.min(1.5,a.fall*4));
      g.drawImage(sprites[key],-size/2,-size+5,size,size);
      if(c.hurt && a.fall==null) {
        g.globalAlpha=c.hurt*0.65;
        g.drawImage(actorSprite(m,flip,'#fff7ce'),-size/2,-size+5,size,size);
        g.globalAlpha=1;
      }
      if(a.hp) {
        var bar=size*0.62;
        box(g,'#081923',-bar/2-2,6,bar+4,7); box(g,ring,-bar/2,8,Math.max(1,bar*a.hp),3);
        if(m.hero||m.boss) poly(g,ring,[-6,-size-6,0,-size-1,6,-size-6,0,-size-10]);
      }
      g.restore();
    });
    if (one && two && t>=spot.t && t<spot.t+0.76 && !DS.calmFx()) {
      var pos=function(a){return {x:px(a.x,a.y),y:py(a.x,a.y)-18};};
      DS.duetTrail(g,(t-spot.t)/0.76,pos(one),pos(two),pos(spot),spot.kind==='heal',2,false);
    }
    var printed=[];
    p.events.slice(0,22).reverse().forEach(function(e){
      var dt=t-e.t;
      if(dt<0||e.kind==='die') return;
      var x=px(e.x,e.y), y=py(e.x,e.y), heal=e.kind==='heal';
      if(dt<0.5) spark(g,x,y-22,dt,heal,e.crit);
      if(printed.indexOf(e.who)!==-1) return;
      printed.push(e.who);
      g.save(); g.globalAlpha=clamp((0.75-dt)/0.32,0,1);
      var s=(heal?'+':'')+e.v, ty=y-47-31*dt;
      g.font='900 '+(e.crit?23:18)+'px sans-serif'; g.textAlign='center'; g.lineWidth=4; g.strokeStyle='#19202a'; g.strokeText(s,x,ty);
      g.fillStyle=heal?'#94ffbd':e.crit?'#ffde6a':e.who.side==='ally'?'#ffab97':'#fff'; g.fillText(s,x,ty);
      g.restore();
    });
    g.restore();
    var sh=g.createRadialGradient(w/2,h/2,Math.min(w,h)*0.17,w/2,h/2,Math.hypot(w,h)/2);
    sh.addColorStop(0,'#06122000'); sh.addColorStop(0.7,'#08142740'); sh.addColorStop(1,'#040b1be6');
    g.fillStyle=sh; g.fillRect(0,0,w,h);
    for(i=0;i<18;i++) {
      u=(Math.sin(t*0.51+i*4)+1)*0.5;
      box(g,i%2?'#ffe59e9e':'#9bffca78',(i*127+u*40)%w,((i*39-t*9)%h+h)%h,2,2);
    }
  };
}
function poster(r, draw, shot, wide) {
  var c=canvas(400,440), g=c.getContext('2d',{willReadFrequently:true});
  var end=shot.e.t+0.48, start=Math.max(r.start,end-3.8);
  if (shot.custom) {
    start=clamp(shot.e.t-2.3,r.start,Math.max(r.start,r.end-3.8));
    end=Math.min(r.end,start+3.8);
  }
  return function (q) {
    var t=mix(start,end,q);
    box(g,'#0d1928',0,0,400,440);
    g.save(); g.translate(0,68); g.beginPath(); g.rect(0,0,400,288); g.clip();
    draw(g,400,288,t,wide,shot.custom?null:shot.e); g.restore();
    type(g,'따끄쎄이버   /   전장의 필름',19,18,13,'#ffcf81',300,'left');
    type(g,r.sc+'  ·  '+r.name,19,43,21,'#fff2d5',296,'left');
    type(g,clock(t),379,42,17,'#8de6d4',73,'right');
    box(g,'#dcb579',0,66,400,2); box(g,'#35465b',0,356,400,3); box(g,'#ffcf81',0,356,400*q,3);
    type(g,shot.title,200,386,19,'#ffdb93',364);
    var me=r.cast.find(function(m){ return m.hero; });
    type(g,shot.custom?(me ? me.name+'의 기록' : '전투 기록')+'  ·  '+clock(start)+' ~ '+clock(end):caption(shot.e),200,414,16,'#e5efff',368);
    return g.getImageData(0,0,400,440).data;
  };
}
function open(r) {
  var shots=r.shots, index=shots.length-1, speed=1, wide=false, playing=false, time=0, frame=0, prev=0;
  var delta=r.end-r.start, on=true, making=false, href='', draw=stage(r);
  var o=U.overlay('<div class="rl-head"><div><small>전장의 필름 · 시나리오 '+r.sc+'</small><h3>'+esc(r.name)+'</h3></div>' +
    '<button data-close aria-label="필름 닫기">닫기</button></div>' +
    '<div class="rl-body"><div class="rl-player"><div class="rl-stage"><canvas width="720" height="576" role="img" aria-label="전투 위치와 체력 다시 보기"></canvas>' +
    '<span class="rl-clock"></span><button data-rzoom>넓게</button><div class="rl-live"></div></div>' +
    '<div class="rl-seek"><input type="range" min="0" max="1000" step="1" value="0" aria-label="전투 시간 이동">' +
    shots.map(function(s){return '<i style="left:'+100*(s.e.t-r.start)/delta+'%"></i>';}).join('')+'</div>' +
    '<div class="rl-nav"><button data-rfirst>처음</button><button data-rplay></button><button data-speed>1×</button></div></div>' +
    '<div class="rl-chapters"><h4>결정적 순간 '+shots.length+' <small>마지막 '+Math.max(1,Math.floor(delta))+'초</small></h4>'+
    shots.map(function(s,i){
      return '<button data-shot="'+i+'"><span>'+clock(s.e.t)+'</span><b>'+esc(s.title)+'<small>'+esc(caption(s.e))+'</small></b>'+playIcon(false)+'</button>';
    }).join('')+'</div></div>' +
    '<div class="rl-foot"><button data-rgif>선택한 장면 저장 · GIF</button><a hidden download>GIF 받기</a><small role="status">지도에서도 볼 수 있어요. 게임을 다시 열면 사라져요.</small></div>', 'reel');
  var $=function(s){return o.querySelector(s);}, cv=$('canvas'), g=cv.getContext('2d'), slider=$('input'), pb=$('[data-rplay]');
  var clockEl=$('.rl-clock'), live=$('.rl-live'), chapters=o.querySelectorAll('[data-shot]'), exportBtn=$('[data-rgif]'), note=$('[role="status"]'), linkEl=$('a');
  var reduced=!!(DS.calmFx && DS.calmFx()), gif=null, preview=null;
  function paint() {
    var t=clamp(time,r.start,r.end), key=index<0?null:shots[index].e;
    g.setTransform(2,0,0,2,0,0);
    draw(g,360,cv.height/2,time,wide,key);
    var v=Math.round(1000*(t-r.start)/delta);
    slider.value=v; slider.style.setProperty('--played',v/10+'%');
    var shown=clock(t)+' / '+clock(r.end);
    if(clockEl.textContent!==shown) { clockEl.textContent=shown; slider.setAttribute('aria-valuetext',clock(t)); }
    var e=null;
    if (key && time>=key.t && time-key.t<1.3) e=key;
    else for(var j=r.events.length-1;j>=0;j--) {
      var a=r.events[j]; if (a.t<=time) { if(time-a.t<1.1) e=a; break; }
    }
    var text=e?caption(e):'';
    var road=activeRoad(r,key,time);
    if(road && (!key || key.road))text=roadWords(road,time);
    if(key && key.foot && !key.duet && time>=key.t-2.6 && time<key.t) text=key.from.name+'  “'+key.foot.line+'”';
    if(key && key.duet && !key.duet.help && time>=r.pair.m.start && time<key.t) text=key.duet.a+' '+key.duet.first+'  ›  '+key.duet.b;
    if(live.textContent!==text) live.textContent=text;
  }
  function loop(now) {
    if(!on||!playing) return;
    var beat=index>=0 && shots[index].e;
    var slow=beat && (beat.duet || beat.road) && !reduced && speed===1 && Math.abs(time-beat.t)<0.25 && DS.cineMode()!=='off';
    if(!document.hidden && prev) time+=Math.min(0.1,(now-prev)/1000)*speed*(slow?0.42:1);
    prev=now;
    var end=index<0?r.end+0.5:shots[index].e.t+0.18;
    if(time>=end) { time=end; play(false); }
    paint();
    if(playing) frame=requestAnimationFrame(loop);
  }
  function play(b) {
    playing=b; cancelAnimationFrame(frame);
    pb.innerHTML=playIcon(b)+(b?'멈춤':'재생');
    if(b){prev=0; frame=requestAnimationFrame(loop);}
  }
  function mark(i) {
    index=i;
    for(var j=0;j<chapters.length;j++) chapters[j].setAttribute('aria-pressed',String(j===i));
    if(!making) {
      release();
      exportBtn.textContent=i<0?'지금 장면 저장 · GIF':'선택한 장면 저장 · GIF';
      note.textContent=i<0?'시간 막대를 끌어 원하는 순간을 고르세요.':'지도에서도 볼 수 있어요. 게임을 다시 열면 사라져요.';
    }
  }
  function choose(i,auto) {
    mark(i);
    var a=shots[i].e.road;
    time=auto?Math.max(r.start,a ? a.start-.3 : shots[i].e.duet ? Math.min(r.pair.m.start-0.4,shots[i].e.t-1.3) : shots[i].e.t-2.8):shots[i].e.t;
    paint(); play(auto);
  }
  function toggle() {
    if(!playing && time>=r.end) time=r.start;
    mark(-1); play(!playing); paint();
  }
  pb.onclick=toggle;
  cv.onclick=toggle;
  $('[data-rfirst]').onclick=function(){ mark(-1); time=r.start; paint(); play(true); };
  $('[data-speed]').onclick=function(){ speed=speed===1?0.5:speed===0.5?2:1; this.textContent=speed+'×'; };
  $('[data-rzoom]').onclick=function(){ wide=!wide; if(href) mark(index); this.textContent=wide?'가까이':'넓게'; paint(); };
  slider.onpointerdown=function(){ play(false); };
  slider.oninput=function(){ play(false); if(index>=0 || href) mark(-1); time=mix(r.start,r.end,+this.value/1000); paint(); };
  o.addEventListener('click',function(e) {
    var b=e.target.closest('[data-shot]');
    if(b) choose(+b.dataset.shot,!reduced);
  });
  // 창 안에서 다운로드를 막는 곳도 있다. 같은 파일을 그림으로 열어 길게 누르거나 직접 공유할 수 있게 한다.
  function showGif() {
    if(!gif || preview) return;
    var copy=preview=U.overlay('<header><small role="status">그림을 길게 누르면 기기에 따라 저장할 수 있어요.</small><button class="nav-exit nav-back" data-close aria-label="필름으로"></button></header>' +
      '<img alt="전장의 필름 · 움직이는 전투 장면"><div>' +
      '<button hidden data-rshare>공유</button><button data-close>필름으로</button></div>', 'rl-copy');
    var img=copy.querySelector('img'), share=copy.querySelector('[data-rshare]'), msg=copy.querySelector('small');
    img.onerror=function(){ msg.textContent='그림을 열지 못했어요. 필름으로 돌아가 GIF 받기를 눌러 보세요.'; };
    img.src=href;
    try {
      var file=new File([gif],linkEl.download,{type:'image/gif'}), data={files:[file]};
      if(navigator.share && navigator.canShare && navigator.canShare(data)) {
        share.hidden=false;
        share.onclick=function(){
          function blocked(e){ if(e.name!=='AbortError') msg.textContent='여기서는 공유할 수 없어요. 그림을 길게 눌러 보세요.'; }
          try { navigator.share(data).catch(blocked); } catch(e) { blocked(e); }
        };
      }
    } catch(e) {}
    copy.onclose=function(){ preview=null; if(on && href) exportBtn.focus({preventScroll:true}); };
    copy.querySelector('[data-close]').focus({preventScroll:true});
  }
  function release() {
    if(preview) preview.close();
    gif=null;
    if(href) URL.revokeObjectURL(href);
    href=''; linkEl.hidden=true; linkEl.removeAttribute('href');
  }
  function exporting(b) {
    // 새 장면을 고른 뒤 지난 그림을 받지 않도록, 만드는 동안에는 닫기만 남긴다.
    making=b; exportBtn.disabled=b; $('.rl-body').inert=b;
  }
  exportBtn.onclick=function(){
    if(making) return;
    if(href) { showGif(); return; }
    play(false); release(); exporting(true);
    var shot=index<0?{custom:true,title:'내가 고른 순간',e:{t:clamp(time,r.start,r.end)}}:shots[index];
    note.textContent='이름과 전투 장면만 이 기기에서 그림으로 만들어요.';
    function fail() {
      exporting(false); exportBtn.textContent='다시 저장 · GIF';
      note.textContent='그림을 만들지 못했어요. 다시 눌러 주세요.';
    }
    try {
      DS.reelGif(poster(r,draw,shot,wide),function(pct){
        if(!on) return false;
        exportBtn.textContent='필름 만드는 중  '+pct+'%'; return true;
      },function(blob){
        if(!on) return;
        if(!blob) return fail();
        try { href=URL.createObjectURL(blob); } catch(e) { fail(); return; }
        gif=blob; exporting(false); exportBtn.textContent='GIF 보기';
        linkEl.href=href; linkEl.download='따끄쎄이버-'+r.sc+'-'+Math.round(shot.e.t*10)+'.gif';
        linkEl.hidden=false; note.textContent=shot.title+' · 저장이 안 되면 GIF 보기를 누르세요.';
        if(window.self!==window.top) showGif();
        else linkEl.click();
      });
    } catch(x) { fail(); }
  };
  function resize() {
    if(!on || !cv.clientWidth) return;
    cv.height=Math.round(720*cv.clientHeight/cv.clientWidth); paint();
  }
  var ro=window.ResizeObserver ? new ResizeObserver(resize) : null;
  if(ro) ro.observe(cv);
  window.addEventListener('resize',resize);
  o.onclose=function(){
    on=false; cancelAnimationFrame(frame); release();
    if(ro) ro.disconnect();
    window.removeEventListener('resize',resize);
    if(o.afterFilm) o.afterFilm();
  };
  resize();
  if (r.duet) index=shots.findIndex(function(s){return !!s.e.duet;});
  else if(!r.lost){
    var step=shots.findIndex(function(s){return s.e.road && s.e.road.lead;});
    if(step>=0)index=step;
  }
  choose(index,!reduced);
}
})();
