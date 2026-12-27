// 제목에서도 영웅을 볼 수 있도록 본편 부대와 시계를 바꾸지 않는 작은 싸움터를 둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var groups = ['새벽 수호대','달그늘 문파','붉은돛 해적단','병과 기술'];
var quips = {
  seongdol:['내가 이 문을 지키겠다!','열쇠도 안에 두고 왔다.'],
  dalma:['말보다 빠른 건 없다!','잠깐, 나는 아직 안 탔다!'],
  bitna:['이 종이 울리면 모두가 깨어난다!','오늘은 쉬는 날인데.'],
  byeol:['별 두 개를 불러냈어.','하나는 별점이야. 나머지 셋은 어디 갔지?'],
  narae:['아무도 내 발소리를 듣지 못해.','배에서 나는 소리는 어쩌지?'],
  onyu:['내가 숨은 곳은 아무도 못 찾지.','꽃이 핀 곳만 따라오면 안 돼!'],
  muyeong:['드디어 세상에 나 혼자 남았다.','그럼 내 긴 이야기는 누가 듣지?'],
  haesol:['이 바다를 통째로 뒤집어 주마!','우리 배는 빼고! 빼고!'],
  baram:['바람아, 우리를 보물섬으로 데려가 줘!','돛부터 다시 달고.'],
  nol:['이 불빛을 따라 보물을 찾자!','아, 지도에 불이 붙었다.']
};
// 첫마디는 위인의 대사. 시연을 본 뒤 같은 사람이 기본과 각성에서 다르게 받는다.
var after={
  jumong:['화살은 한 발이면 됐지.','다음 화살은 저 표식을 노려라.'],
  yisunsin:['두 번째 포성에 물길이 열렸다.','지금이다. 모든 배는 포를 쏴라!'],
  heojun:['다 나았다고 뛰면 또 옵니다.','이번엔 다치기 전에 손을 썼지요.'],
  janggeum:['천천히 드세요. 한 솥 더 있어요.','다들 그릇까지 씹으실 기세네요.'],
  sejong:['한 자씩 읽어 보거라.','이제 너희가 답을 쓸 차례다.'],
  newton:['사과가 나무를 당기기도 하지.','그러게, 나무 밑은 비워 두랬지.'],
  musashi:['두 번째 칼도 보였나?','이젠 네 차례다. 먼저 쳐 봐라.'],
  gwanggaeto:['적이 물러났다. 한 걸음 더 나가라.','땅이 넓어졌으니 말도 뛰겠구나.']
};
var active, classes = ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha'];
function skills(cls) {
  var out = [];
  function add(k) { if (out.indexOf(k) < 0) out.push(k); }
  if (cls !== 'persona') [cls,DS.RISE_OF[cls]].forEach(function (c) {
    if (DS.CLASSES[c]) DS.CLASSES[c].skills.forEach(function (pair) { add(pair[0]); });
  });
  [DS.ULTS,DS.ULTX].forEach(function (table) {
    Object.keys(table).forEach(function (k) {
      var s = table[k]; if (cls === 'persona' ? s.pk : (s.cls || s.up) === cls) add(k);
    });
  });
  return out;
}
function sample(cls, hero, sid, tactics) {
  var sk = DS.SKILLS[sid], self = sk.tg === 'self', line = sk.tg === 'dir';
  var x = self || sk.tg === 'multi' ? 5 : 3, y = 4;
  var tx = x + (self ? 0 : line ? 1 : sk.rng ? Math.max(sk.rng[0],Math.min(3,sk.rng[1])) : 1);
  var rows = ['FFFFFFFFFFF','F.........F','F.........F','F.........F','F.........F','F.........F','F.........F','F.........F','FFFFFFFFFFF'];
  var sim = new DS.Sim({ map:rows, seed:176, inv:{}, mode:'scn', objective:'all' });
  function actor(i,k,xx,yy) {
    var ch = {id:8000+i,cls:k,L:sid.indexOf('x') === 0 || sk.up ? 95 : 55};
    DS.stdGear(ch,DS.tierOfL(ch.L));
    var u = DS.cmdSpec(ch,!i);
    delete u.ch;
    u.id = 'test'+i; u.x = xx; u.y = yy; u.skills = []; u.auto = false;
    if (!i && hero) { if (DS.wiStatApply) DS.wiStatApply(u, hero.id);      // 위인의 특색 (wi_stats.js): 구경하는 몸도 그 위인의 것
      u.wiShow = hero.id; u.wiShowA = !!sk.wa; u.arSide = 1; u.sx = hero.look.sx; u.name = hero.n; }
    return sim.add(u);
  }
  var ring = line ? [[0,0],[1,0],[2,0],[3,0],[4,0]] : self ? [[1,0],[0,1],[0,-1],[2,0],[-2,0]] : [[0,0],[1,-1],[0,1],[2,0],[1,1]];
  // 한 사람을 미는 기술은 끝까지 밀 길을 둔다. 기본 · 각성은 같은 거리에서 시작한다.
  // 뒤까지 밀 때만 일렬로 세우고 나머지 적은 길 양옆에서 보게 한다.
  if (hero && sk.tg==='enemy' && sk.rng) {
    var room=0, row=false;
    [sk,DS.SKILLS[DS.wiUlt(hero.id,!sk.wa)]].forEach(function(s) {
      if (!s || s.tg!=='enemy') return;
      var n=0, chain=false;
      s.eff.forEach(function(e){
        if (e.t==='knock') { n+=e.n; if (e.row) chain=true; }
      });
      room=Math.max(room,n+(chain?1:0));
      if (s===sk && chain) row=true;
    });
    if (room) {
      var gap=Math.max(sk.rng[0],Math.min(tx-x,9-x-room));
      x=Math.max(2,Math.min(x,9-room-gap));
      tx=x+gap;
      ring=[[0,0],[1,-1],[0,1],row?[1,0]:[0,-1],[1,1]];
    }
  }
  var caster = actor(0,cls,x,y), ally = actor(1,'pike',x-1,y-1), friend = actor(2,'mon',x-1,y+1);
  ally.hp = Math.ceil(ally.mhp*.32); friend.hp = Math.ceil(friend.mhp*.56);
  // 전법과 직선을 같은 위인으로 번갈아 본다. 실제 전투에서 쓰는 판단을 그대로 거친다.
  var ride = tactics && sk.ride;
  if (ride==='save') {
    sim.moveTo(ally,x+2,y);
    ring=[[2,0],[3,0],[4,0]];
  } else if (ride==='turn') ring=[[1,0],[1,-1],[1,-2]];
  else if (ride==='net') ring=[[1,0],[1,1],[1,-1],[2,0]];
  else if (ride==='split') ring=[[0,0],[1,1],[1,-1],[2,0]];
  else if (sk.ride==='bait' && !ride) ring=[[2,0],[3,0],[4,0]];
  var enemies = ring.map(function (p,i) {
    var m = DS.enemySpec(i%2 ? 'gobArcher' : 'goblin',50,{x:tx+p[0],y:y+p[1]});
    m.hp = m.mhp *= 8;
    return sim.add(m);
  });
  sim.heroId = sim.leader = caster.id; sim.combat = true;
  sim.units.forEach(function (u) { u.busy = 1e6; u.gauge = 75; u.aggro = u.side === 'enemy'; });
  if (ride==='save') ally.idle=true;
  caster.mp = caster.mmp = 999; caster.gauge = caster.uc = 100; if (sk.ult) caster.ult = sid;
  var target = sk.tg === 'enemy' ? enemies[0] : sk.tg === 'ally' ? ally : line || sk.tg === 'tile' ? {x:tx,y:y} : null;
  return {sim:sim, rows:rows, cast:function () {
    caster.busy = 0;
    var ok = sim.cast(caster,sid,target,true); caster.busy = 1e6;
    return ok;
  }};
}
DS.skillSample = sample;
// 연무장의 양쪽 명령을 이 기기에서만 처리한다. 출전자는 저장 속 사람이 아니라 같은 단계의 새 표준 장비를 쓴다.
function champion(id,aw) {
  var h = DS.WI[id], ch = {id:8001,cls:h.cls,L:55};
  DS.stdGear(ch,6);
  var u = DS.cmdSpec(ch,false);
  delete u.ch;
  if (DS.wiStatApply) DS.wiStatApply(u, id);      // 위인의 특색 (wi_stats.js): 연습 결투의 몸도 그 위인의 것
  u.wiShow = id; u.wiShowA = aw; u.arSide = 1; u.sx = h.look.sx; u.name = h.n;
  u.ult = DS.wiUlt(id,aw); u.ultP = u.ultR = 1;
  return u;
}
DS.dawnDuel = function (a,b,aw) {
  var ids = DS.WI_DAWN_IDS;
  if (a === b || ids.indexOf(a)<0 || ids.indexOf(b)<0) return null;
  var duel = DS.arenaDuel(champion(a,aw),champion(b,aw),{live:1,seed:137});
  duel.cmd('arB','a',1);
  duel.cmd('arA','a',1);
  return duel;
};
// 연습장 테두리의 깃발과 바닥 문양은 한 번만 그린다. 길과 벽의 판정은 같은 연무장 지도를 쓴다.
function dressRing(v,group) {
  var sheet = document.createElement('canvas'), g = sheet.getContext('2d'), ground = v.drawGround;
  sheet.width = 320; sheet.height = 416; g.scale(2,2);
  var gold = ['#ffd98a','#ffcfed','#affff7'][group];
  var cloth = ['#174982','#743579','#a7303e'][group];
  function circle(x,y,r) { g.beginPath(); g.arc(x,y,r,0,Math.PI*2); }
  function emblem(ink) {
    g.fillStyle = ink;
    if (group === 1) {
      g.beginPath(); g.arc(0,0,5,.5,4.5); g.arc(2,-2,4.6,4.14,.97,true); g.fill();
      g.fillRect(2,-4,1,3); g.fillRect(1,-3,3,1);
    } else if (group === 2) {
      g.fillRect(-4,2,8,1); g.fillRect(-3,3,6,1); g.fillRect(-1,-5,1,7);
      g.beginPath(); g.moveTo(1,-4); g.lineTo(4,1); g.lineTo(1,1); g.fill();
      g.fillRect(-4,0,2,1); g.fillRect(-3,-2,1,2);
    } else {
      for (var j=0;j<8;j++) {g.fillRect(-.5,-5,1,2);g.rotate(Math.PI/4);}
      circle(0,0,2); g.fill();
    }
  }
  g.save(); g.translate(80,104); g.globalAlpha=.32;
  g.strokeStyle = '#533731'; g.lineWidth = 1;
  [27,31,33].forEach(function(r){circle(0,0,r);g.stroke();});
  for(var i=0;i<32;i++){
    g.fillStyle = i%4 ? '#684842' : '#40293a'; g.fillRect(-.5,27,1,i%4?2:5);
    g.rotate(Math.PI/16);
  }
  g.scale(3,3); emblem('#512e3b'); g.restore();
  [8,152].forEach(function(x){
    [42,143].forEach(function(y){
      g.save();g.translate(x,y);
      g.fillStyle='#171021';g.fillRect(-7,-1,14,22);g.fillRect(-5,21,10,2);
      g.fillStyle=cloth;g.fillRect(-6,0,12,20);g.fillRect(-4,20,8,2);g.fillRect(-2,22,4,2);
      g.fillStyle=gold;g.fillRect(-8,0,16,2);g.fillRect(-5,3,10,.5);g.fillRect(-5,18,10,.5);
      g.translate(0,11);emblem(gold);g.restore();
    });
  });
  v.drawGround = function(ctx) { ctx.drawImage(sheet,0,0,160,208); ground.call(this,ctx); };
}
DS.dawnFace = function (h,aw) {
  var nm = DS.dressName(DS.lookName(h.cls,6),{x:h.look.sx});
  return DS.ui.sprTag(DS.wiDressAdd(nm,h.id,aw),'',2);
};
DS.skillHall = function (id, awakened) {
  if (active && active.isConnected) return active;
  var U = DS.ui, esc = U.esc, w = DS.wiOk(id) ? DS.WI[id] : DS.WI.seongdol;
  var side = DS.WI_DAWN_IDS.indexOf(w.id) < 0 ? 4 : groups.indexOf(w.era.set[0]), aw = awakened === true, cls = 'inf', sel = 0;
  var ov = active = U.overlay('<div class="skill-room"></div>','skill-hall'), box = ov.querySelector('.skill-room');
  var tactics = true, frame, view, slow = false, stopped = false, watcher, refresh;
  // 멈춘 화면에서도 기기를 돌리면 같은 시각의 장면을 새 해상도로 그린다.
  function watch(v,cv,redraw) {
    if (!window.ResizeObserver) return;
    var wide = innerWidth > innerHeight;
    watcher = new ResizeObserver(function () {
      if (v!==view || !cv.isConnected || !cv.clientWidth || !cv.clientHeight) return;
      if (wide !== (innerWidth > innerHeight)) { wide = !wide; box.scrollTop = 0; }
      if (v.W!==cv.clientWidth || v.H!==cv.clientHeight) redraw();
    });
    watcher.observe(cv);
  }
  function stop() {
    cancelAnimationFrame(frame);
    if (watcher) { watcher.disconnect(); watcher = null; }
    refresh = null;
    if (view) { view.map = null; view = null; }
  }
  ov.onclose = function () { stop(); active = null; };
  function show(sid) {
    stop();
    var hero = side === 3 ? null : w, k = hero ? w.cls : cls === 'persona' ? 'inf' : cls;
    var r = sample(k,hero,sid,tactics), canvas = box.querySelector('canvas.sr-cv'), word = box.querySelector('.sr-quote');
    var bar = box.querySelector('.sr-track i'), pause = box.querySelector('.sr-hold'), held = false;
    // 미리보기만 멈춘다. 본편과 결투의 시계는 건드리지 않는다.
    pause.onclick = function () {
      if (stopped) { show(sid); return; }
      held = !held;
      pause.setAttribute('aria-label',held ? '계속 보기' : '잠시 멈춤');
      pause.dataset.mode = held ? 'go' : 'wait';
      if (held) {
        cancelAnimationFrame(frame);
        // 브라우저가 단추만 보이게 스크롤한 경우 잘린 전장 윗부분까지 돌려놓는다.
        var top = canvas.parentElement.getBoundingClientRect().top - box.getBoundingClientRect().top;
        if (top < 0) box.scrollTop += Math.floor(top);
      } else { start = performance.now(); frame = requestAnimationFrame(tick); }
    };
    bar.style.transform = 'scaleX(0)';
    pause.dataset.mode = 'wait'; pause.setAttribute('aria-label','잠시 멈춤');
    var pair = hero && quips[hero.id], start = performance.now(), fired = false, end = 0;
    var v = view = new DS.View(canvas);
    v.setScene(r.sim,{rows:r.rows,theme:['highland','moon','coast','grass','meadow'][side],seed:61,pois:[],decor:[]});
    v.trans = null; v.focus = null; v.skillPreview = true;
    // 아래에 효과 설명이 있으므로 시연에서는 반복 문구를 걷고 피해와 회복 수치만 남긴다.
    var label = v.float;
    v.float = function (x,y,text,color,o) {
      if (!o || !o.num) return {};
      return label.call(this,x,y,text,color,Object.assign({},o,{s:1,pk:1.2,big:false}));
    };
    function paint(dt) {
      if (v.W !== canvas.clientWidth || v.H !== canvas.clientHeight) v.resize();
      v.k0 = v.kb = v.k = v.W/176;
      v.cam.x = 0; v.cam.y = (144 - v.H/v.k)/2;
      var events=r.sim.drain();
      events.forEach(function(e){
        if (e.t==='ride') {
          var m=DS.rideBook[e.kind];
          word.textContent=m.name+' · '+m.cue;
          box.dataset.ride=e.kind;
        }
      });
      v.frame(dt,events);
    }
    delete box.dataset.ride;
    var reply=pair ? pair[1] : hero && after[hero.id] && after[hero.id][aw?1:0];
    if (pair) word.textContent = pair[0];
    else word.textContent = hero ? hero.q : DS.SKILLS[sid].name;
    function tick(now) {
      if (v !== view || !ov.isConnected) return;
      var dt = Math.max(0,Math.min(.065,(now-start)/1000)) * (slow ? .5 : 1);
      start = now;
      if (!document.hidden) {
        r.sim.update(dt);
        if (!fired && r.sim.t >= .4) { r.cast(); fired = true; }
        paint(dt);
        bar.style.transform = 'scaleX('+Math.min(1,r.sim.t/5.5)+')';
        if (reply && !box.dataset.ride && !end && r.sim.t >= 1.9 && !r.sim.sq.length) {
          word.textContent = reply; end = 1;
        }
      }
      if (r.sim.t < 5.5) frame = requestAnimationFrame(tick);
      else { stopped = true; pause.dataset.mode = 'again'; pause.setAttribute('aria-label','다시 보기'); }
    }
    watch(v,canvas,function () { paint(0); });
    stopped = false; paint(0); frame = requestAnimationFrame(tick);
  }
  function btn(key,i,label,on) {
    return '<button data-sr="' + key + '" data-i="' + i + '" aria-pressed="' + !!on + '">' + label + '</button>';
  }
  function face(h,duel) {
    return DS.dawnFace(h,(duel || h===w) && aw);
  }
  var opponent = 'muyeong', fight = null;
  function match() {
    stop();
    var a = w.id, ids = DS.WI_DAWN_IDS;
    if (a === opponent) opponent = ids[(ids.indexOf(a)+1)%ids.length];
    var b = opponent, D = fight = DS.dawnDuel(a,b,aw), foe = DS.WI[b];
    function fighter(hero) {
      return '<b>'+face(hero,true)+esc(hero.n)+'<small></small></b>';
    }
    var h = '<div class="sr-duel"><header><b>새벽 종을 울려라</b>'+btn('freeze',0,'멈춤',false)+btn('back',0,'돌아가기',false)+'</header>';
    h += '<div class="sr-pair">'+fighter(w)+'<time></time>'+fighter(foe)+'</div>';
    h += '<div class="sr-bars"><i></i><i></i></div><div class="sr-field"><canvas class="sr-cv px" aria-label="땅을 눌러 이동"></canvas><i class="sr-mark" hidden></i><p class="sr-quote" role="status"></p></div>';
    h += '<div class="sr-keys">'+btn('auto',0,'자동',true)+btn('ult',0,'필살기',false)+btn('fast',0,'결과 보기',false)+'</div>';
    h += '<div class="sr-orders">'+D.A.skills.map(function (sid,i) { return btn('order',i,esc(DS.SKILLS[sid].name)+'<small></small>',false); }).join('')+'</div>';
    h += '<p class="sr-desc">땅을 누르면 이동한다. 기술을 누르면 직접 조작으로 바뀌고, 한 번 더 누르면 예약을 푼다. 자동으로 바꾸면 예약이 모두 풀린다.</p></div>';
    box.innerHTML = h; box.scrollTop = 0; U.hydrate(box);
    var cv = box.querySelector('canvas.sr-cv'), v = view = new DS.View(cv), bars = box.querySelectorAll('.sr-bars i');
    var line = box.querySelector('.sr-quote'), auto = box.querySelector('[data-sr="auto"]'), ult = box.querySelector('[data-sr="ult"]');
    var keys = box.querySelectorAll('[data-sr="order"]'), now = performance.now(), joke = 0, rush = false;
    var pause = box.querySelector('[data-sr="freeze"]'), held = false, previous;
    var mark = box.querySelector('.sr-mark'), markUntil = 0;
    var life = box.querySelectorAll('.sr-pair small'), clock = box.querySelector('time'), fighters = [D.A,D.B];
    line.textContent = foe.n+' · '+quips[b][0];
    v.setScene(D.sim,{rows:DS.ARENA.map,theme:['highland','moon','coast'][side],seed:21,pois:[],decor:[]});
    dressRing(v,side);
    v.focus = null; v.trans = null;
    // 매번 글을 다시 쓰면 손을 댄 채로 예약 버튼을 누르기 어렵다.
    function write(el,value) { if (el.textContent !== value) el.textContent = value; }
    function press(el,on) { if (el.getAttribute('aria-pressed') !== String(on)) el.setAttribute('aria-pressed',on); }
    function update() {
      var manual = D.live.arA.man, left = Math.max(0,Math.ceil(DS.ARENA.tmax-D.t));
      write(clock,Math.floor(left/60)+':'+('0'+left%60).slice(-2));
      write(auto,manual ? '직접' : '자동');
      press(auto,!manual);
      var gauge = Math.floor(D.A.uc), queued = !!D.live.arA.ult;
      write(ult,(queued ? '예약 ' : '필살기 ')+(gauge===100 ? '준비' : gauge+'%'));
      press(ult,queued);
      if (ult.style.getPropertyValue('--charge') !== gauge+'%') ult.style.setProperty('--charge',gauge+'%');
      for (var j=0;j<keys.length;j++) {
        var sid = D.A.skills[j], cd = Math.ceil(D.A.cd[sid] || 0), booked = D.A.rsv===sid;
        var state = cd>0 ? cd+'초' : D.A.mp<DS.skMpU(D.A,DS.SKILLS[sid]) ? '마나 부족' : '';
        write(keys[j].firstElementChild,(booked ? '예약 ' : '')+(state || (booked ? '' : '준비')));
        press(keys[j],booked);
      }
      fighters.forEach(function (u,i) {
        var hp = Math.max(0,Math.min(1,u.hp/u.mhp)), ratio = Math.ceil(hp*100)+'%';
        if (life[i].textContent !== ratio) {
          life[i].textContent = ratio;
          bars[i].style.transform = 'scaleX('+hp+')';
        }
      });
    }
    cv.addEventListener('click',function (e) {
      if (D.done) return;
      var t = v.tileAt(e.clientX,e.clientY);
      var point = v.screenOf(t.x,t.y), open = D.sim.pass(D.A.mt,t.x,t.y);
      if (open) D.cmd('arA','m',t.x,t.y);
      mark.style.left = (cv.offsetLeft+point.x)+'px';
      mark.style.top = (cv.offsetTop+point.y)+'px';
      mark.classList.toggle('blocked',!open);
      mark.hidden = false; markUntil = D.t+.65;
    });
    function paint(dt,events) {
      if (cv.clientWidth !== v.W || cv.clientHeight !== v.H) { v.resize(); mark.hidden = true; }
      v.k0=v.kb=v.k=Math.min(v.W/160,v.H/208);
      v.frame(dt,events);
    }
    // 결투를 멈춰도 기술을 미리 고를 수 있게 한다. 명령은 원래 연무장의 순서로 처리된다.
    refresh = update;
    pause.onclick = function () {
      if (rush || D.done) return;
      held = !held;
      pause.closest('.sr-duel').dataset.paused = held;
      press(pause,held);
      write(pause,held ? '계속' : '멈춤');
      if (held) {
        cancelAnimationFrame(frame);
        previous = line.textContent;
        line.textContent = '멈춤 · 이동과 기술 예약 가능';
      } else {
        line.textContent = previous;
        now = performance.now(); frame = requestAnimationFrame(tick);
      }
    };
    box.querySelector('[data-sr="fast"]').onclick = function () {
      if (held) pause.onclick();
      rush = true;
    };
    function tick(ts) {
      if (!ov.isConnected || view !== v) return;
      var dt = Math.max(0,Math.min(.06,(ts-now)/1000)); now = ts;
      if (!document.hidden) {
        var events = D.step(dt);
        if (!mark.hidden && D.t>=markUntil) mark.hidden = true;
        if (rush && !D.done) { D.run(); events = []; }
        paint(dt,events);
        if (D.t >= 1.9 && !joke) { line.textContent = foe.n+' · '+quips[b][1]; joke = 1; }
        events.forEach(function (e) { if (e.t==='ult') line.textContent = D.sim.byId[e.id].name+' · '+DS.SKILLS[e.sk].name+'!'; });
        update();
      }
      if (!D.done) { frame = requestAnimationFrame(tick); return; }
      pause.remove(); refresh = null; box.scrollTop = 0;
      var won = D.win==='arA', winner = won ? w : foe;
      mark.hidden = true;
      line.textContent = (won?'내 승리':'상대 승리')+' · '+(D.how==='time'?'시간 판정':Math.ceil(D.t)+'초');
      var result = '<div class="sr-score">'+face(winner,true)+'<b>'+esc(winner.n)+' 승리</b>'+
        '<strong>'+esc(w.n)+'</strong><strong>'+esc(foe.n)+'</strong>'+
        '<span>'+D.dmg.arA+'</span><small>준 피해</small><span>'+D.dmg.arB+'</span>'+
        '<span>'+D.ults.arA+'</span><small>필살기</small><span>'+D.ults.arB+'</span></div>';
      cv.insertAdjacentHTML('afterend',result);
      U.hydrate(box.querySelector('.sr-score'));
      box.querySelector('.sr-keys').innerHTML = btn('vs',0,'한 판 더',false)+btn('back',0,'상대 바꾸기',false);
      box.querySelector('.sr-orders').remove();
      box.querySelector('.sr-desc').textContent = won ? '종을 울렸다. 마을 사람들이 나왔다. 다들 이불을 들고 있었다.' : '다음에는 필살기를 아꼈다가 써 보자.';
    }
    watch(v,cv,function () { paint(0,[]); });
    paint(0,[]); update(); frame = requestAnimationFrame(tick);
  }
  function draw() {
    fight = null;
    box.dataset.group = side;
    stop();
    var army = side === 3, list = army ? skills(cls) : [], sid = army ? list[sel] : DS.wiUlt(w.id,aw);
    var sk = DS.SKILLS[sid], h = '<header><b>기술 구경</b><button data-sr="find">위인 찾기</button><button class="nav-exit" aria-label="닫기" data-sr="close"></button></header>';
    if (side !== 4) h += '<nav>' + groups.map(function (s,i) { return btn('group',i,s,i===side); }).join('') + '</nav>';
    if (army) {
      h += '<div class="sr-choose"><select aria-label="병과" data-sel="cls">' + classes.concat('persona').map(function (k) {
        return '<option value="'+k+'"'+(k===cls?' selected':'')+'>'+(k==='persona'?'성격':DS.CLASSES[k].name)+'</option>';
      }).join('')+'</select><select aria-label="기술" data-sel="sk">' + list.map(function (k,i) {
        return '<option value="'+i+'"'+(i===sel?' selected':'')+'>'+esc(DS.SKILLS[k].name)+'</option>';
      }).join('')+'</select></div>';
    } else if (side !== 4) {
      h += '<div class="sr-heroes">' + DS.WI_DAWN_IDS.filter(function (k) { return DS.WI[k].era.set[0] === groups[side]; }).map(function (k) {
        return btn('who',k,face(DS.WI[k])+esc(DS.WI[k].n),k===w.id);
      }).join('')+'</div>';
    }
    h += '<div class="sr-line"><b>'+esc(army ? sk.name : w.n+' · '+sk.name)+'</b>'+(army ? '<small>'+(sel+1)+' / '+list.length+'</small>' : btn('awake',0,aw?'기본 보기':'각성 보기',aw))+'</div>';
    h += '<div class="sr-field"><canvas class="sr-cv px"></canvas><button class="sr-hold"></button><div class="sr-track"><i></i></div><p class="sr-quote"></p></div>';
    h += '<div class="sr-keys">'+btn('slow',0,'느리게',slow)+btn('play',0,'다시 보기',false)+btn('next',0,army?'다음 기술':side===4?'목록':'다음 영웅',false)+'</div>';
    if (!army) h += '<button class="sg-open" data-sr="both">기본과 각성 나란히 보기</button>';
    if (sk.ride) {
      var m = DS.rideBook[sk.ride];
      h += '<div class="sr-ride"><div>'+btn('form',1,m.name,tactics)+btn('form',0,'직선 돌진',!tactics)+'</div><p>'+
        (tactics ? esc(m.text) : '전법을 쓸 자리가 없으면 원래대로 곧게 달려요.')+'</p><small>배치를 바꿔 보세요. 전장에선 자동으로 고르고 결투에선 직선으로 달려요.</small></div>';
    }
    if (side < 3) {
      if (opponent === w.id) opponent = w.id === 'muyeong' ? 'seongdol' : 'muyeong';
      h += '<div class="sr-vs"><span class="sr-rival">'+face(DS.WI[opponent],true)+'</span><select data-sel="rival" aria-label="상대 영웅">'+DS.WI_DAWN_IDS.filter(function (k) { return k!==w.id; }).map(function (k) {
        return '<option value="'+k+'"'+(k===opponent?' selected':'')+'>'+esc(DS.WI[k].n)+' · '+esc(DS.CLASSES[DS.WI[k].cls].name)+'</option>';
      }).join('')+'</select>'+btn('vs',0,'상대와 겨루기',false)+'</div>';
    }
    h += '<p class="sr-desc">'+(!army && aw ? '<em class="aw-action">'+esc(DS.awakeMotion(sk))+'</em> ' : '')+esc(army ? sk.desc : DS.wiSkillText(sk))+'</p>';
    if (!army) h += DS.secondCard(w.id);
    if (!army) h += '<details class="sr-compare"><summary>'+(aw?'기본':'각성')+' 기술과 비교</summary><b>'+esc(DS.SKILLS[DS.wiUlt(w.id,!aw)].name)+'</b><p>'+esc(DS.wiSkillText(DS.SKILLS[DS.wiUlt(w.id,!aw)]))+'</p></details><p class="sr-con">약점 · '+esc(w.con.d)+'</p><p class="sr-note">'+esc(w.an[0].replace(/\{맹주\}/g,'맹주'))+'</p>';
    h += '<button class="sr-end" data-sr="close">닫기</button>';
    box.innerHTML = h; U.hydrate(box); box.scrollTop = 0;
    box.dataset.skill = sid; show(sid);
  }
  box.addEventListener('change',function (e) {
    if (e.target.dataset.sel === 'rival') { opponent = e.target.value;
      var slot = box.querySelector('.sr-rival');
      slot.innerHTML = face(DS.WI[opponent],true); U.hydrate(slot); return; }
    if (e.target.dataset.sel === 'cls') { cls = e.target.value; sel = 0; }
    else if (e.target.dataset.sel === 'sk') sel = +e.target.value;
    else return;
    draw();
  });
  box.addEventListener('click',function (e) {
    var b = e.target.closest('[data-sr]'); if (!b) return;
    var key = b.dataset.sr, i = b.dataset.i; U.A('tap');
    if (key === 'vs') { match(); return; }
    if (key === 'back') { draw(); return; }
    if (fight) {
      if (key === 'auto') fight.cmd('arA','a',fight.live.arA.man);
      if (key === 'ult' || key === 'order') {
        fight.cmd('arA','a',0);
        fight.cmd('arA',key === 'ult' ? 'u' : 'k',+i);
      }
      if (refresh) refresh();
      return;
    }
    if (key === 'close' || key === 'next' && side === 4) { ov.close(); return; }
    if (key === 'find' || key === 'both') {
      // 위에 비교 화면이 뜰 때는 아래 싸움터의 그림과 소리를 쉬게 한다.
      var layer = key === 'find' ? DS.skillShelf() : DS.skillPair(w.id);
      if (layer) {
        stop();
        var leave = layer.onclose;
        layer.onclose = function () {
          if (leave) leave();
          if (ov.isConnected) { show(box.dataset.skill); b.focus({preventScroll:true}); }
        };
      }
      return;
    }
    if (key === 'play') { show(box.dataset.skill); return; }
    if (key === 'form') tactics = i==='1';
    if (key === 'group') {
      side = +i; aw = false;
      if (side !== 3) w = DS.WI[DS.WI_DAWN_IDS.filter(function (k) { return DS.WI[k].era.set[0] === groups[side]; })[0]];
    }
    if (key === 'who') w = DS.WI[i];
    if (key === 'awake') aw = !aw;
    if (key === 'slow') { slow = !slow; b.setAttribute('aria-pressed',slow); if (!stopped) return; }
    if (key === 'next') {
      if (side === 3) sel = (sel+1)%skills(cls).length;
      else { var ids = DS.WI_DAWN_IDS.filter(function (k) { return DS.WI[k].era.set[0] === groups[side]; }); w = DS.WI[ids[(ids.indexOf(w.id)+1)%ids.length]]; }
    }
    draw();
  });
  draw(); return ov;
};
})();
