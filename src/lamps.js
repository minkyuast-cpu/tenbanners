// 돌아올 길. 초소에 켠 불은 이 싸움에만 남는다. 전진은 고른 한 사람이 적에게 보일 때까지다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function thread(s, n) {
  var k = n > 24 ? 24 : n > 13 ? 13 : n > 3 ? 3 : 0, p = k && DS.chPick(s,k);
  return p ? k+p : '';
}
DS.lampStart = function (sim, sv, sc, map) {
  if (!sc || sc.pit || sc.stand || sc.boss === 'herald' || sim.mode !== 'scn' || sim.expRound || !map.posts || !map.posts.length) return;
  var waves = !sc.boss, count = waves ? 1 + (map.waves || []).filter(function (w) { return !w.r2; }).length : map.posts.length;
  var posts = [], by = Object.create(null);
  for (var i=0;i<count;i++) {
    var g = (waves ? 'w' : 'g') + i, point = waves ? null : map.posts[i];
    if (!waves && !sim.units.some(function (e) { return e.grp === g; })) continue;      // 뒤로 옮긴 습격은 초소에 없다
    var a = { key:g, pos:point, n:posts.length+1, lit:false, seen:false };
    posts.push(a); by[g] = a;
  }
  sim.lamps = { id:sc.id, posts:posts, by:by, waves:waves, theme:thread(sv,sc.id), gen:!!sc.gen, lit:0 };
  DS.lampRead(sim);
};
// 서로 다른 두 무리가 한꺼번에 붙거나 한 무리를 건너뛰기도 한다. 아직 안 온 습격이나 보스의 호위는 세지 않는다.
DS.lampRead = function (s) {
  var r = s.lamps, lit = 0;
  r.posts.forEach(function (p) { p.live = 0; p.hot = false; });
  s.units.forEach(function (e) {
    var p = e.side === 'enemy' && r.by[e.grp];
    if (!p || e.fake) return;
    p.seen = true;
    if (!e.dead) { p.live++; if (e.aggro) p.hot = true; }
  });
  r.posts.forEach(function (p) {
    p.lit = p.seen && !p.live;
    if (p.lit) lit++;
  });
  r.lit = lit;
};
function open(s,u) {
  return s && s.lamps && !s.hunt && !s.combat && !s.result && u && !u.dead && u.id === s.leader &&
    u.role === 'cmd' && u.side === 'ally' && !u.veil && !u.casting && !s.dz.ally[u.y*s.w+u.x] &&
    !(s.tri && s.tri.run) && !s.units.some(function (e) { return !e.dead && e.side === 'enemy' && e.aggro; });
}
function danger(s,u,j) {
  return s.dz.ally[j] || (s.kind[j] === 'lava' && s.burns(u)) ||
    s.hz.some(function (h) { return h.side !== u.side && h.t > 0 && h.y*s.w+h.x === j; });
}
function foes(s) {
  return s.units.filter(function (v) { return v.side === 'enemy' && !v.dead && !v.veil && !(v.calmT > s.t); });
}
function sees(s,v,x,y) { return DS.fpTile(x,y,v) <= s.noticeRange(v); }
// 동료가 먼저 눈에 띄었으면 적의 다음 차례까지 남은 잠깐도 전진을 권하지 않는다.
function meeting(s,enemies) {
  var allies = s.allies();
  return enemies.some(function (e) {
    return allies.some(function (a) { return DS.fpDist(e,a) <= s.noticeRange(e); });
  });
}
// 경계선에 닿아 함께 일어날 적. 보이지 않는 증원은 표시하지 않는다.
function company(s,enemies,x,y) {
  var near = enemies.filter(function (e) { return sees(s,e,x,y); });
  return enemies.filter(function (v) {
    return near.some(function (e) { return e === v || (e.grp != null && e.grp === v.grp); });
  }).map(function (v) { return v.id; });
}
// 평소 이동과 같은 길값 순서. 적 한복판이 아니라 처음 눈이 마주치는 칸에서 멈춘다.
// 값이 같을 때는 다른 무리까지 한꺼번에 깨우지 않는 쪽을 고른다.
DS.lampPlan = function (s,u) {
  if (!open(s,u) || u.order || u.leash) return null;
  var enemies = foes(s), start = u.y*s.w+u.x, best = null;
  if (!enemies.length || meeting(s,enemies)) return null;
  var list = s.flood(u, s.w*s.h*4);
  for (var i=1;i<list.length;i++) {
    var j = list[i], x = j%s.w, y = Math.floor(j/s.w), value = s._d[j];
    if (best && value > best.cost) break;
    if (s.occ[j]) continue;
    var first = null, extra = false;
    for (var k=0;k<enemies.length;k++) {
      var v = enemies[k];
      if (!sees(s,v,x,y)) continue;
      if (!first) first = v;
      else if (v.grp !== first.grp) extra = true;
    }
    if (!first || (best && (extra || !best.extra))) continue;
    var path = [], p = j;
    while (p >= 0 && p !== start && !danger(s,u,p)) { path.unshift(p); p = s._p[p]; }
    if (p !== start || !path.length) continue;
    var post = s.lamps.by[first.grp];
    best = { s:s, u:u, start:start, x:x, y:y, cost:value, path:path, extra:extra, target:first.id,
      label:first.grp === 'boss' ? '보스에게' : !post ? '적에게' : s.lamps.waves ? '습격 맞기' : post.n+'번 초소로' };
    if (!extra) break;
  }
  if (best) best.ids = company(s,enemies,best.x,best.y);
  return best;
};
// 중간에 적이 다가오거나 길이 달라지면 보지 않은 길로 돌아가지 않는다. 전투와 기술 예약은 원래 차례로 이어진다.
DS.lampStep = function (s,u,o) {
  var v = s.byId[o.lamp], j = o.path && o.path[0];
  if (j == null || !open(s,u) || u.leash || !v || v.dead || v.veil || v.calmT > s.t || !s.adj(u,j) || danger(s,u,j)) return false;
  return (!s.occ[j] || s.canSwap(u,s.occ[j])) && s.pass(u.mt,j%s.w,Math.floor(j/s.w)) &&
    !meeting(s,foes(s));
};
// 표지판과 지게, 이름과 콧노래, 작은 의자와 교대 등불. 한 가지를 고른 다음 판부터 길에 남는다.
var scenes = {
  1: ['장화 자국이 한쪽뿐이야.', '나머지 한 짝, 갖다주자.'],
  2: ['셋 다 따라오나 봐 줘.', '꼬리에 둘. 내 바지에 하나.'],
  3: ['밧줄 한쪽 잡아 줄래?', '이번엔 안 놓쳐.'],
  4: {
    '3a':['저 팻말, 글씨가 왜 뒤에 있지?', '돌아오는 애들 보라고.'],
    '3b':['지게가 자꾸 딸랑대네.', '바르간, 주머니 좀 뒤져 봐.']
  },
  14: {
    '13a':['깃대에 물이 찼어!', '마루 두 글자만 보송해.'],
    '13b':['이 노래, 어디서 들었더라?', '왕이 제 이름 부르던 가락이야.']
  },
  15: {
    '13a':['봄이가 쓴 글씨 좀 봐.', '어? 받침이 웃어!'],
    '13b':['돌에서 밥 먹으래!', '대답해. 기다리겠다.']
  },
  16: {
    '13a':['천에 토끼 귀가 하나야.', '한쪽은 봄이가 먹었대.'],
    '13b':['돌에서 애가 노래해.', '끝을 길게 빼야 한대!']
  },
  25: {
    '24a':['발판에 국새가 찍혔네?', '꼬마도 창문을 열 수 있겠어.'],
    '24b':['교대 종이 왜 자꾸 울려?', '열둘 다 쉬는 법을 모르네.']
  }
};
DS.lampSay = function (r, who, reply) {
  var set = scenes[r.id], line = set && (Array.isArray(set) ? set : set[r.theme]);
  if (who.cls === 'mar' && line && !r.gen) return '악! ' + line[reply ? 1 : 0];
  if (who.cls === 'mar') return reply ? '악! 맨 뒤까지 다 왔습니다!' : '악! 등불은 제가 듭니다!';
  if (r.gen) return reply ? '다음 애도 켤 수 있게 낮춰 달자.' : '옛날 심지가 아직 따뜻해.';
  if (line) return line[reply ? 1 : 0];
  if (reply) return r.first !== who.id ? '이제 내가 들게. 손 좀 녹여.' : '다음 불은 네 키에 맞췄어.';
  var voices = {
    inf:'방패 뒤에 숨겨. 바람 분다.', cav:'말이 불빛만 보면 집인 줄 알아.',
    fly:'위에서 보니 별이 한 줄이야.', arc:'불빛 밑에 화살표 그려 둘게.',
    pike:'창 끝에 달까? 다 보이게.', cle:'손 이리 줘. 그을렸네.',
    mon:'딱 한 집만큼 환해졌네요.', mag:'불은 작게. 알아, 안 태워.',
    sha:'뒤에서 누가 불을 세고 있어.'
  };
  return voices[who.cls] || '돌아올 길도 밝혀 두자.';
};
if (typeof document === 'undefined') return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
var btn, dock, shown, held, send;
function ready(s,u) {
  return s === G.sim && G.scn && u && u.id === G.sel && !G.hold && !G.ending && !G.pause && !G.aim &&
    !G.itemsOpen && !G.beatArm && performance.now() >= (G.beatT || 0) &&
    !(DS.Joy && (DS.Joy.live || DS.Joy.steer)) && !(DS.trioUI && DS.trioUI.aim);
}
function same(a,b) {
  return a && b && a.s === b.s && a.u === b.u && a.start === b.start && a.target === b.target && a.path.join() === b.path.join() && a.ids.join() === b.ids.join();
}
function hide() {
  shown = null;
  if (btn && !btn.hidden) { btn.hidden = true; dock.classList.remove('lamp-now'); }
}
function go(e) {
  e.stopPropagation();
  var p = shown, down = held; held = null;
  if (!p || (down && !same(down,p)) || !ready(p.s,p.u) || !same(p,DS.lampPlan(p.s,p.u))) { hide(); return; }
  G.view.mark = null;
  send(p.u,{t:'move',x:p.x,y:p.y,path:p.path.slice(),lamp:p.target});
  hide();
}
function init() {
  dock = document.getElementById('info');
  btn = document.createElement('button'); btn.id = 'lampGo'; btn.type = 'button'; btn.hidden = true;
  btn.innerHTML = '<i aria-hidden="true"></i><b></b><small></small>';
  dock.insertBefore(btn,document.getElementById('infoFx'));
  btn.addEventListener('pointerdown',function () { held = shown; });
  btn.addEventListener('pointercancel',function () { held = null; });
  btn.addEventListener('click',go);
}
DS.lampHud = function (s,u,order,busy) {
  var p = !busy && s.lamps && ready(s,u) && DS.lampPlan(s,u);
  if (!p) { hide(); return; }
  if (same(shown,p)) return;
  if (!btn) init();
  send = order; shown = p;
  var dir = p.path[0]-p.start;
  btn.querySelector('i').style.transform = 'rotate('+(dir === 1 ? 135 : dir === -1 ? -45 : dir > 0 ? 225 : 45)+'deg)';
  btn.querySelector('b').textContent = p.label;
  var sub = '적 ' + p.ids.length + ' · ' + p.path.length + '칸';
  btn.querySelector('small').textContent = sub;
  btn.setAttribute('aria-label',p.label+' · '+sub+' 이동, 적이 오면 멈춤');
  dock.classList.add('lamp-now'); btn.hidden = false;
};
DS.lampCount = function (s,el,n) {
  var r = n && s.lamps, bar = el.querySelector('.lamps');
  if (!r) { if (bar) { bar.remove(); el.classList.remove('has-lamps'); el.setAttribute('aria-label','남은 적 '+n); } return; }
  if (!bar) {
    bar = document.createElement('i'); bar.className = 'lamps'; bar.setAttribute('aria-hidden','true');
    el.appendChild(bar); el.classList.add('has-lamps');
  }
  var key = r.posts.map(function (p) { return p.lit ? 'lit' : p.hot ? 'hot' : 'wait'; }).join(' ');
  if (key !== bar._lamps) {
    bar._lamps = key;
    bar.innerHTML = key.split(' ').map(function (k) { return '<i class="'+k+'"></i>'; }).join('');
  }
  var text = '남은 적 '+n+', '+(r.waves ? '막은 습격 ' : '지난 초소 ')+r.lit+'/'+r.posts.length;
  if (el.getAttribute('aria-label') !== text) el.setAttribute('aria-label',text);
};
// 첫 불과 중간 불. 직전에 길을 연 사람에게만 말풍선을 준다. 다른 연출이 길면 지난 말을 뒤늦게 띄우지 않는다.
DS.lampFrame = function (s,evs) {
  var r = s.lamps, v = G.view, before = r.lit;
  if (s.result || G.ending) return;
  if (evs.length) DS.lampRead(s);
  if (before !== r.lit) G.bhT = 0;      // 다음 길이 뜨는 순간 적 수와 등불도 함께 고친다
  if (!G.save || G.save.opt.bark === false || r.waves) { r.word = null; return; }
  if (before < r.lit && (before === 0 || (before < Math.ceil(r.posts.length/2) && r.lit >= Math.ceil(r.posts.length/2)))) {
    var by = null;
    evs.forEach(function (e) {
      var dead = e.t === 'die' && s.byId[e.id], post = dead && r.by[dead.grp];
      if (post && post.lit) by = s.byId[e.by];
    });
    if (by && by.owner) by = s.byId[by.owner];
    if (by && by.side === 'ally' && by.role === 'cmd' && !by.dead && (!before || r.first)) {
      r.word = { id:by.id, reply:!!before, until:v.time+3 };
    }
  }
  var a = r.word, u = a && s.byId[a.id];
  if (!a) return;
  if (!u || u.dead || v.time > a.until || G.bossId || G.lost.length || G.bearLost.length) { r.word = null; return; }
  if (G.hold || G.pause || v.dz || v.casting() || !v.onScreen(u.x,u.y) || (v.barks && v.barks.length) || v.time < r.next) return;
  if (!a.reply) r.first = u.id;
  v.bark(u.id, DS.lampSay(r,u,a.reply), 2.5);
  r.next = v.time+3; r.word = null;
};
// 불을 놓은 자리는 길을 막지 않는 바닥그림이다. 옛 선택은 매듭·팻말·기둥에도 남는다.
function lantern(g,p,theme,spring) {
  var x = p[0]*16+8, y = p[1]*16+9;
  g.save(); g.translate(x,y);
  function rect(x,y,w,h,c) { g.fillStyle=c; g.fillRect(x,y,w,h); }
  var ink='#282032', oak='#a8673a', cream='#ffe38b', gold='#ffac3b', teal='#65dacf';
  rect(-6,4,12,2,'#1a162667');
  rect(-3,-9,3,14,ink);rect(-2,-8,1,12,oak);rect(-4,-9,10,2,ink);
  rect(0,-7,6,7,ink);rect(1,-6,4,5,gold);rect(2,-5,2,3,'#fff6ad');
  rect(2,0,2,2,'#d14f34');
  if (theme === '3a') {
    rect(-8,-5,9,5,ink);rect(-7,-4,7,3,cream);rect(-9,-4,2,3,ink);rect(-8,-3,3,1,cream);
  } else if (theme === '3b') {
    rect(-7,-3,6,8,ink);rect(-6,-2,4,6,oak);rect(-6,0,4,1,cream);rect(-5,-3,1,7,cream);
  } else if (spring && theme === '13a') {
    // 봄이가 그린 한 귀 토끼. 전투를 마친 빈 칸에만 남긴다.
    rect(-10,-7,9,8,ink);rect(-9,-6,7,6,'#fff2cc');rect(-9,-11,3,5,ink);rect(-8,-10,1,5,cream);
    rect(-7,-4,1,2,ink);rect(-4,-4,1,2,ink);rect(-6,-1,2,1,'#cd4834');
  } else if (spring && theme === '13b') {
    rect(-10,-4,10,5,ink);rect(-9,-3,8,3,teal);rect(-7,-7,4,1,cream);rect(-9,-10,8,1,cream);
  } else if (theme === '13a') {
    rect(-6,-8,5,12,ink);rect(-5,-7,3,10,teal);rect(-4,-6,1,3,ink);rect(-4,-1,1,3,ink);
  } else if (theme === '13b') {
    rect(-7,-9,1,6,ink);rect(-9,-4,3,2,ink);rect(-6,-9,2,2,ink);
    rect(-8,-10,1,6,teal);rect(-10,-5,3,2,teal);rect(-7,-10,2,2,teal);
  } else if (theme === '24a') {
    rect(-8,0,8,3,ink);rect(-7,1,6,1,cream);rect(-7,3,2,3,ink);rect(-3,3,2,3,ink);
  } else if (theme === '24b') {
    rect(-9,-9,6,2,ink);rect(-9,-7,6,7,ink);rect(-8,-6,4,5,teal);rect(-7,-5,2,3,'#eaffff');
  }
  g.fillStyle='rgba(255,193,56,.16)';g.beginPath();g.arc(3,-4,8,0,Math.PI*2);g.fill();
  g.restore();
}
V.drawGround = function (g) {
  ground.apply(this,arguments);
  var s=this.sim, r=s && s.lamps;
  if (!r || this!==G.view || G.sim!==s || G.ending || this.aim || this.dz) return;
  for (var i=0;i<r.posts.length;i++) {
    var p=r.posts[i];
    if (p.lit && p.pos && !s.at(p.pos[0],p.pos[1]) && !s.dz.ally[p.pos[1]*s.w+p.pos[0]]) lantern(g,p.pos,r.theme,!r.gen && r.id===16);
  }
  var u = s.byId[G.sel];
  if (!u || u.dead || s.combat || G.hold || G.aim || s.result) return;
  var o = u.order, from = u.y*s.w+u.x;
  var path = o && o.lamp ? o.path : !o && shown && shown.s===s && shown.u===u && shown.start===from ? shown.path : null;
  if (!path || !path.length) return;
  g.save();
  // 바닥의 금빛 괄호는 이번 걸음에 반응할 무리. 적이 먼저 움직이거나 다른 명령을 내리면 지운다.
  if (!o) shown.ids.forEach(function (id) {
    var e = s.byId[id];
    if (!e || e.dead || e.veil || e.aggro) return;
    var x = e.x*16+1, y = e.y*16+12, w = (e.fw || 1)*16-2;
    g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+3); g.lineTo(x+4,y+3);
    g.moveTo(x+w,y); g.lineTo(x+w,y+3); g.lineTo(x+w-4,y+3);
    g.lineWidth=2.6;g.strokeStyle='#301b29';g.stroke();g.lineWidth=1.2;g.strokeStyle='#ffda80';g.stroke();
  });
  var a = from;
  for (var j=0;j<path.length;j++) {
    var b=path[j], x=b%s.w*16+8, y=Math.floor(b/s.w)*16+8;
    if (s.dz.ally[b]) break;
    g.save();g.translate(x,y);
    g.rotate(b-a===1 ? Math.PI/2 : b-a===-1 ? -Math.PI/2 : b>a ? Math.PI : 0);
    if (j===path.length-1) {
      g.fillStyle='#142531cc';g.beginPath();g.arc(0,0,7,0,Math.PI*2);g.fill();
      g.lineWidth=1;g.strokeStyle='#ffda80';g.stroke();
    }
    g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-3,1);g.lineTo(0,-2);g.lineTo(3,1);
    g.lineWidth=3.4;g.strokeStyle='#2e2131';g.stroke();g.lineWidth=1.6;g.strokeStyle='#ffdd86';g.stroke();
    g.restore();a=b;
  }
  g.restore();
};
})();
