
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

    pause.onclick = function () {
      if (stopped) { show(sid); return; }
      held = !held;
      pause.setAttribute('aria-label',held ? '계속 보기' : '잠시 멈춤');
      pause.dataset.mode = held ? 'go' : 'wait';
      if (held) {
        cancelAnimationFrame(frame);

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



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.ui || typeof document === 'undefined') return;
var U=DS.ui, esc=U.esc;
function head(title) {
  return '<header><b>'+title+'</b><button type="button" class="nav-exit nav-back" data-close aria-label="뒤로"></button></header>';
}
function options(keys,text) {
  return '<option value="">'+text+'</option>'+keys.map(function(k){
    return '<option value="'+esc(k)+'">'+esc(DS.CLASSES[k] ? DS.CLASSES[k].name : k)+'</option>';
  }).join('');
}
DS.skillShelf = function () {
  var rows=DS.wiShelfRows(), types=[], tags=[], pin=null, matches=[];

  rows.forEach(function(r){
    if(types.indexOf(r.w.cls)<0) types.push(r.w.cls);
    r.up=DS.SKILLS[DS.wiUlt(r.w.id,true)];
    r.motion=DS.awakeMotion(r.up);
    r.upTags=DS.wiSkillTags(r.w,true);
    r.tags.concat(r.upTags).forEach(function(t){ if(tags.indexOf(t)<0) tags.push(t); });
  });
  var html=head('위인 찾기')+
    '<div class="sg-query"><input type="search" aria-label="이름, 초성, 기술, 동작, 작품 찾기" maxlength="40" autocomplete="off" enterkeyhint="search" placeholder="이름 · 고유기 · 기술 · 작품"><button data-reset>초기화</button></div>'+
    '<div class="sg-filters"><select aria-label="병과">'+options(types,'모든 병과')+'<option value="ride">기병 전법</option></select><select aria-label="기본 기술 효과">'+options(tags.sort(),'기본 효과')+'</select></div>'+
    '<div class="sg-cohort">'+['전체','극장','우리 만화','새벽 영웅','각성 동작'].map(function(t,i){
      return '<button data-set="'+i+'" aria-pressed="'+(i===0)+'">'+t+'</button>';
    }).join('')+'</div>'+
    '<div class="sg-count"><output aria-live="polite"></output><span></span><button data-unpin hidden>취소</button></div>'+
    '<div class="sg-list" aria-label="기술을 볼 위인"><div class="sg-empty" hidden>맞는 위인이 없어요.<button data-reset>모두 보기</button></div>'+
    rows.map(function(r){
      var w=r.w;
      return '<div class="sg-person"><button data-person="'+esc(w.id)+'"><i>'+DS.dawnFace(w,false)+'</i><span><b>'+esc(w.n)+'</b> <small>'+esc(DS.CLASSES[w.cls].name)+'</small><strong>'+esc(w.sk.name)+'</strong><em>'+esc(r.tags.join(' · ') || '공격')+'</em></span></button>'+
        '<button data-pin="'+esc(w.id)+'" aria-label="'+esc(w.n)+' 비교">비교</button></div>';
    }).join('')+'</div>';

  var o=U.overlay('<div class="sg-book"></div>','skill-hall sg-layer'), box=o.querySelector('.sg-book');
  box.innerHTML=html;
  var input=box.querySelector('input'), selects=box.querySelectorAll('select'), group=0, list=box.querySelector('.sg-list');
  var persons=list.querySelectorAll('.sg-person'), status=box.querySelector('.sg-count'), obs;
  if (window.IntersectionObserver) obs=new IntersectionObserver(function(records){
    records.forEach(function(entry){
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      if (entry.target.isConnected) U.hydrate(entry.target);
    });
  },{root:list,rootMargin:'120px'});
  rows.forEach(function(r,i){
    r.el=persons[i];
    if (obs) obs.observe(r.el); else U.hydrate(r.el);
  });
  o.onclose=function(){ if(obs) obs.disconnect(); };
  function member(w) {
    if (!group || group===4) return true;
    var ids=group===1 ? DS.WI_SCR_IDS : group===2 ? DS.WI_KR_IDS : DS.WI_DAWN_IDS;
    return ids.indexOf(w.id)>=0;
  }
  function filter() {
    var q=input.value.toLowerCase().replace(/\s+/g,''), cls=selects[0].value, effect=selects[1].value;
    var up=group===4;
    selects[1].setAttribute('aria-label',up?'각성 기술 효과':'기본 기술 효과');
    selects[1].options[0].textContent=up?'각성 효과':'기본 효과';
    matches=[];
    rows.forEach(function(r){
      var w=r.w, tags=up?r.upTags:r.tags;
      var ok=(!q || r.key.indexOf(q)>=0) && (!cls || cls===w.cls || (cls==='ride' && !!r.up.ride)) &&
        (!effect || tags.indexOf(effect)>=0) && member(w);
      r.el.hidden=!ok;
      if (ok) {
        var second=!!(!up && !effect && q && r.secondKey && r.secondKey.indexOf(q)>=0);
        if (!!r.showUp!==up || !!r.showSecond!==second) {
          r.showSecond=second;
          r.el.querySelector('strong').textContent=second?'2단 · '+DS.SECOND[w.id].name:up?r.up.name:w.sk.name;
          r.el.querySelector('em').textContent=second?DS.secondInfo(w.id).aim:up?r.motion:tags.join(' · ') || '공격';
          r.showUp=up;
        }
        r.el.querySelector('[data-person]').disabled=pin===w;
        if (pin!==w) matches.push(w);
      }
    });
    box.querySelectorAll('[data-set]').forEach(function(b){ b.setAttribute('aria-pressed',+b.dataset.set===group); });
    list.classList.toggle('picking',!!pin);
    status.querySelector('output').textContent=matches.length+'명';
    status.querySelector('span').textContent=pin ? pin.n+' · 상대 선택' : up?'비교로 두 각성을 함께 봐요':'누르면 기본과 각성을 함께 봐요';
    status.querySelector('button').hidden=!pin;
    list.querySelector('.sg-empty').hidden=!!matches.length;
    list.scrollTop=0;
  }
  function reset() { input.value=selects[0].value=selects[1].value=''; group=0; filter(); }
  function pick(w) {
    input.blur();
    var trigger=box.querySelector('[data-person="'+w.id+'"]');
    var v=DS.skillPair(pin ? pin.id : w.id,pin ? w.id : null,group===4);
    if (!v) return;
    var done=v.onclose;
    v.onclose=function(){ done(); if(trigger.isConnected) trigger.focus({preventScroll:true}); };
  }
  input.oninput=filter;
  input.onkeydown=function(e){
    if (e.key!=='Enter' || e.isComposing) return;
    if (matches.length===1) pick(matches[0]); else input.blur();
  };
  selects[0].onchange=selects[1].onchange=filter;
  box.addEventListener('click',function(e){
    var b=e.target.closest('button'); if (!b || b.disabled || b.hasAttribute('data-close')) return;
    U.A('tap');
    if (b.hasAttribute('data-reset')) { if (!list.contains(b)) pin=null; reset(); }
    else if (b.hasAttribute('data-set')) { group=+b.dataset.set; filter(); }
    else if (b.dataset.pin) {
      pin=DS.WI[b.dataset.pin];
      if (matches.length===1) {
        input.value=selects[0].value=selects[1].value='';
        if(group!==4) group=0;
        filter();
      }
      else { var top=list.scrollTop; filter(); list.scrollTop=top; }
    } else if (b.hasAttribute('data-unpin')) { pin=null; filter(); }
    else if (b.dataset.person) pick(DS.WI[b.dataset.person]);
  });
  filter();
  return o;
};


function playResult(sample,sid,slot) {
  var sim=sample.sim, targets={}, hits={}, heal={}, shield={}, marks={}, pulled={}, boost={}, moved={};
  sim.units.forEach(function(u){if (u.side==='enemy') targets[u.id]=[u.x,u.y];});
  var effects={}, flight='', on=false, seq=null, pulse=0, healedAt={};
  var bonusHeal=DS.SKILLS[sid].eff.some(function(e){return e.t==='wMhp'||e.t==='wFour';});
  function effect(name,id) {
    if (!name) return;
    if (!effects[name]) effects[name]={};
    effects[name][id]=1;
  }
  function count(set) { return Object.keys(set).length; }
  function line() {
    var n=count(hits), times=Object.keys(hits).map(function(id){return hits[id];});
    var top=n ? Math.max.apply(null,times) : 0;
    var first=n ? n+'명 명중' : '';
    if (top>1) first=n===1 ? top+'연타' : n+'명 · '+(Math.min.apply(null,times)===top ? top+'타씩':'최대 '+top+'타');
    if (count(heal)) {
      var pulses = Math.max.apply(null,Object.keys(heal).map(function(id){return heal[id];}));
      first=count(heal)+'명 회복'+(pulses>1?' · '+pulses+'회':'');
    }
    var extra='';
    if (count(moved)) {
      var ds=Object.keys(moved).map(function(id){return moved[id];}), max=Math.max.apply(null,ds);
      extra=(ds.length===1?'':Math.min.apply(null,ds)===max?ds.length+'명 ':'최대 ')+max+'칸 밀침';
    } else if (count(pulled)) extra=count(pulled)+'명 끌어당김';
    else if (flight) extra=flight;
    else if (count(shield)) extra=count(shield)+'명 보호막';
    else if (count(boost)) extra=count(boost)+'명 공격 강화';
    else if (count(marks)) extra=count(marks)+'명 표식';

    if (!extra) {
      var type=Object.keys(effects)[0];
      if (type) extra=count(effects[type])+'명 '+type;
    }
    return [first,extra].filter(Boolean).join(' · ');
  }
  return function(events) {
    if (seq===false || !events.length) return;
    events.forEach(function(e){
      if (e.t==='skill' && e.sk===sid && e.id===sim.heroId) { on=true; seq=e.qid; }
      if (!on) return;
      if (bonusHeal && (e.t==='ultPulse'||e.t==='beat') && e.qid===seq) pulse++;
      var id=e.id, pos=targets[id];
      if (e.t==='wiMark' && e.k==='aloft' && id===sim.heroId && e.ids.length) {
        flight=e.ids.length+'명 '+e.dur+'초 비행';
      }
      if (pos) {
        if (e.t==='hit' && e.by===sim.heroId) hits[id]=(hits[id]||0)+1;
        if (e.t==='status' && e.s==='mark') marks[id]=1;
        if (e.t==='status') effect(({burn:'화상',slow:'둔화',wet:'젖음'})[e.s],id);
        if (e.t==='buff' && e.p<0) effect(({atk:'공격 약화',def:'방어 약화'})[e.s],id);
        if (e.t==='knock') {
          var d=Math.abs(e.x-pos[0])+Math.abs(e.y-pos[1]);
          if (d>0) { if (e.pull) pulled[id]=1; else moved[id]=d; }
        }
      } else {

        if (e.t==='heal' && e.v>0 && (!pulse || healedAt[id]!==pulse)) {
          healedAt[id]=pulse;
          heal[id]=(heal[id]||0)+1;
        }
        if (e.t==='buff' && e.s==='def' && e.p>0) effect('방어 강화',id);
        if (e.t==='buff' && e.s==='shd') shield[id]=1;
        if (e.t==='buff' && e.s==='atk' && e.p>0) boost[id]=1;
      }
      if (e.t==='seqEnd' && e.qid===seq) { on=false; seq=false; }
    });
    if (!on && seq!==false) return;
    var result=line();
    if (result && result!==slot.textContent) {
      slot.textContent=result;
      slot.classList.add('sg-result');
    }
    if (!seq) seq=false;
  };
}

DS.skillPair = function (id, other, awakened) {
  var a=DS.WI[id], b=other ? DS.WI[other] : a;
  var choices=DS.wiShelfRows().map(function(r){return r.w;});
  if (!a || !b || choices.indexOf(a)<0 || choices.indexOf(b)<0) return null;
  var same=a===b, aw=!same && !!awakened, slow=false, paused=false, time=0, last=0, frame, obs, actors=[];
  var o=U.overlay('<div class="sg-pair">'+head(same?esc(a.n)+' · 기본과 각성':'두 기술 비교')+
    '<div class="sg-fields"></div><div class="sg-meter"><i></i></div><div class="sg-actions">'+
    '<button data-speed aria-pressed="false">느리게</button><button data-step hidden aria-label="0.1초 앞으로">0.1초 ▶</button><button data-hold>멈춤</button><button data-again>다시 보기</button>'+
    (same?'':'<button data-aw>'+(aw?'기본 보기':'각성 보기')+'</button>')+'</div><div class="sg-detail"></div></div>','skill-hall sg-layer sg-stage');
  var root=o.querySelector('.sg-pair'), grid=root.querySelector('.sg-fields'), hold=root.querySelector('[data-hold]'), bar=root.querySelector('.sg-meter i');
  var speed=root.querySelector('[data-speed]'), step=root.querySelector('[data-step]');
  function controls() {
    var ended=time>=5.5;
    speed.hidden=paused && !ended;
    step.hidden=!speed.hidden;
    hold.disabled=ended;
    hold.textContent=ended?'끝':paused?'계속':'멈춤';
  }
  function clear() {
    cancelAnimationFrame(frame);
    if (obs) obs.disconnect();
    actors.forEach(function(p){ p.view.map=null; });
    actors=[];
  }
  o.onclose=clear;
  function draw(p,dt) {
    var v=p.view, cv=v.cv;
    if (v.W!==cv.clientWidth || v.H!==cv.clientHeight) v.resize();


    var span=p.longStep?128:Math.min(122,Math.max(104,v.H*.72));
    v.k0=v.kb=v.k=Math.min(v.W/176,v.H/span);
    v.cam.x=(176-v.W/v.k)/2; v.cam.y=((p.longStep?136:124)-v.H/v.k)/2;
    var events=p.sample.sim.drain();
    p.read(events);
    v.frame(dt,events);
  }
  function advance(dt) {
    time=Math.min(5.5,time+dt);
    actors.forEach(function(p){
      p.sample.sim.update(dt);
      if(!p.fired && time>=.4) { p.fired=true; p.sample.cast(); }
      draw(p,dt);
    });
    bar.style.transform='scaleX('+(time/5.5)+')';
    if (time>=5.5) controls();
  }
  function tick(now) {
    if (!o.isConnected || paused) return;
    var dt=Math.min(.065,Math.max(0,(now-last)/1000))*(slow ? .5 : 1);
    last=now;
    if (!document.hidden) advance(dt);
    if (time<5.5) frame=requestAnimationFrame(tick);
  }
  function start() {
    clear(); time=0; paused=false; controls(); bar.style.transform='scaleX(0)';
    var notes='';
    grid.innerHTML=[a,b].map(function(w,i){
      var up=same ? !!i : aw, sid=DS.wiUlt(w.id,up), s=DS.SKILLS[sid], title=same ? (up?'각성':'기본') : w.n;
      var tags=DS.wiSkillTags(w,up).join(' · ');
      notes+='<p><b>'+esc(title)+'</b> '+(up ? '<em class="aw-action">'+esc(DS.awakeMotion(s))+'</em> ' : '')+esc(DS.wiSkillText(s))+'</p>';
      return '<section data-move="'+esc(sid)+'"><div><b>'+esc(title)+'</b><strong>'+esc(s.name)+'</strong></div>'+
        '<canvas class="px" aria-label="'+esc(w.n+' '+s.name)+'"></canvas><small>'+esc(tags || '공격')+'</small></section>';
    }).join('');
    var detail=root.querySelector('.sg-detail');
    if (!same) notes+=[a,b].map(function(w) { return '<p><b>'+esc(w.n)+'</b></p>'+DS.secondCard(w.id); }).join('');
    else notes+=DS.secondCard(a.id);
    detail.innerHTML=notes; detail.scrollTop=0;
    root.scrollTop=0;
    actors=[a,b].map(function(w,i) {
      var cell=grid.children[i], sample=DS.skillSample(w.cls,w,cell.dataset.move,true), v=new DS.View(cell.querySelector('canvas'));
      v.setScene(sample.sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.trans=null; v.focus=null; v.skillPreview=true;

      var label=v.float;
      v.float=function(x,y,t,c,opt){return opt && opt.num ? label.call(this,x,y,t,c,Object.assign({},opt,{s:1,pk:1.15,big:false})) : {};};
      if(i) v.sfx=function(){};
      return {view:v,sample:sample,longStep:w.id==='minato',fired:false,read:playResult(sample,cell.dataset.move,cell.querySelector('small'))};
    });
    if (window.ResizeObserver) {
      obs=new ResizeObserver(function(){ actors.forEach(function(p){ draw(p,0); }); });
      actors.forEach(function(p){ obs.observe(p.view.cv); });
    }
    actors.forEach(function(p){draw(p,0);});
    last=performance.now(); frame=requestAnimationFrame(tick);
  }
  hold.onclick=function(){
    paused=!paused; controls();
    if(paused) cancelAnimationFrame(frame);
    else { last=performance.now(); frame=requestAnimationFrame(tick); }
  };

  step.onclick=function(){
    if (!paused || time>=5.5) return;
    advance(.05);
    if(time<5.5) advance(.05);
  };
  speed.onclick=function(){
    slow=!slow; this.setAttribute('aria-pressed',slow);
    if(time>=5.5) start();
  };
  root.querySelector('[data-again]').onclick=start;
  if (!same) root.querySelector('[data-aw]').onclick=function(){
    aw=!aw; this.textContent=aw?'기본 보기':'각성 보기';start();
  };
  start();
  return o;
};
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.PASS = { at: [0, 3.0, 5.2, 7.6, 10.6, 13.2, 15.4], end: 20, guard: 1.6, flags: 10 };
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc, cur = null;
function sfx(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
function out(x) { x = clamp(x) - 1; return x * x * x + 1; }
function mix(a, b, t) { return a + (b - a) * t; }
DS.passOK = function () { return !!(DS.CINE && !(U.calm && U.calm()) && !G.quiet && !(DS.cineMode && DS.cineMode() !== 'full') && !DS.PASS.off); };
var busy0 = DS.cineBusy; DS.cineBusy = function () { return !!cur || !!(busy0 && busy0()); };
DS.passState = function () { return cur ? { t: cur.t, beat: cur.beat, end: !!cur.done } : null; };
DS.passSeek = function (t) { if (cur) { cur.t = t; cur.last = performance.now(); } };      // 시험용

DS.passScene = function (ev, folk, done) {
  if (cur) return null;
  var el = U.h('<div class="passcine" role="dialog" aria-label="' + esc(ev.title || '계승') + '"><canvas></canvas><div class="pc-src" aria-hidden="true"><span>' + ev.old + '</span><span>' + ev.por[0] + '</span>' + (folk || []).map(function (h) { return '<span>' + h + '</span>'; }).join('') + '</div>' +
    '<p class="pc-line" aria-live="polite"></p><p class="pc-cry" aria-hidden="true"></p><div class="pc-name" hidden><small>새 맹주</small><b>' + esc(ev.names[1]) + '</b><i></i><span>' + esc(ev.sub || '') + '</span>' + (ev.chat ? '<q>' + esc(ev.chat) + '</q><em>' + esc(ev.by || '') + '</em>' : '') + '</div><small class="pc-tap">누르면 넘어간다</small></div>');
  (document.getElementById('app') || document.body).appendChild(el); U.hydrate(el);
  var cv = el.querySelector('canvas'), g = cv.getContext('2d'), line = el.querySelector('.pc-line'), cry = el.querySelector('.pc-cry'), name = el.querySelector('.pc-name');
  var src = [].map.call(el.querySelectorAll('.pc-src > span'), function (s) { return s.querySelector('canvas,img') || null; });
  var cols = Object.keys(DS.FLAG || {}).slice(0, P.flags).map(function (k) { return DS.FLAG[k]; }), fc = ev.fc || '#d8b45a';
  var S = cur = { t: 0, beat: -1, last: performance.now(), done: false, raf: 0, W: 0, H: 0, parts: [], hit: 0, fl: 0 }, stars = [], i;
  for (i = 0; i < 90; i++) stars.push([Math.random(), Math.random() * 0.62, 0.4 + Math.random() * 1.3, Math.random() * 6]);
  function size() { var r = el.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); S.W = r.width || innerWidth; S.H = r.height || innerHeight; cv.width = Math.round(S.W * d); cv.height = Math.round(S.H * d); g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingEnabled = true; }
  size(); window.addEventListener('resize', size);
  function say(t) { if (line.textContent === t) return; line.classList.remove('on'); line.textContent = t; if (t) { void line.offsetWidth; line.classList.add('on'); } }
  function shout(t) { cry.textContent = t; cry.classList.remove('on'); void cry.offsetWidth; cry.classList.add('on'); }
  function puff(n, x, y, c, o) { for (var j = 0; j < n && S.parts.length < 240; j++) { var a = (o && o.a != null ? o.a : Math.random() * 6.283) + (Math.random() - 0.5) * (o && o.sp != null ? o.sp : 6.283), v = (o && o.v || 60) * (0.4 + Math.random()); S.parts.push({ x: x + (Math.random() - 0.5) * (o && o.w || 4), y: y + (Math.random() - 0.5) * (o && o.h || 4), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o && o.g || 0, l: o && o.l || 1, m: o && o.l || 1, r: (o && o.r || 2) * (0.6 + Math.random() * 0.8), c: Array.isArray(c) ? c[j % c.length] : c, k: o && o.k || 0 }); } }

  function enter(b) {
    S.beat = b;
    if (b === 0) { say('깃발 열이 선다.'); if (DS.Audio && DS.Audio.duck) try { DS.Audio.duck(16, 2200); } catch (x) {} }
    else if (b === 1) { say(ev.names[0] + DS.josa(ev.names[0], '이가').slice(ev.names[0].length) + ' 깃발을 들고 나온다.'); sfx('level'); }
    else if (b === 2) say(ev.say || '「뒤를 부탁한다.」');
    else if (b === 3) { say(''); sfx('swell'); }
    else if (b === 4) { sfx('holy'); say(ev.names[0] + DS.josa(ev.names[0], '은는').slice(ev.names[0].length) + ' 별이 되었다.'); }
    else if (b === 5) { say(''); shout('대열 정비!'); sfx('slam'); setTimeout(function () { if (cur === S) sfx('promo'); }, 260); }
    else if (b === 6) { cry.classList.remove('on'); name.hidden = false; el.classList.add('pc-won'); sfx('fuse'); setTimeout(function () { if (cur === S) sfx('rare'); }, 420); }
  }

  function cloth(x, y, h, c, up, big, t0) {      // 깃대와 천. up 0→1 선다
    var s = big || 1, ph = h * s, top = y - ph * up, w = 26 * s, fh = 34 * s, n = 9, j, wv;
    if (up <= 0) return;
    g.fillStyle = '#1a1220'; g.fillRect(x - 2 * s, top - 3, 4 * s, ph * up + 3); g.fillStyle = '#b98a4a'; g.fillRect(x - 1 * s, top - 2, 2 * s, ph * up + 2);
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x, top - 4 * s, 3 * s, 0, 6.3); g.fill();
    var gr = g.createLinearGradient(x, top, x + w, top); gr.addColorStop(0, shade(c, -0.25)); gr.addColorStop(0.45, c); gr.addColorStop(1, shade(c, -0.35));
    g.beginPath(); g.moveTo(x, top + 2);
    for (j = 0; j <= n; j++) { wv = Math.sin(S.t * 3.2 + j * 0.75 + t0) * 2.4 * s * (j / n); g.lineTo(x + w * j / n, top + 2 + wv); }
    for (j = n; j >= 0; j--) { wv = Math.sin(S.t * 3.2 + j * 0.75 + t0 + 0.4) * 2.8 * s * (j / n); g.lineTo(x + w * j / n - (j === n ? 5 * s : 0), top + 2 + fh + wv); }
    g.closePath(); g.fillStyle = gr; g.fill(); g.lineWidth = 1.2 * s; g.strokeStyle = '#ffe2a0'; g.stroke();
  }
  function shade(c, k) { var m = /^#?([0-9a-f]{6})$/i.exec(c || ''); if (!m) return c; var n = parseInt(m[1], 16), f = function (v) { return Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); }; return 'rgb(' + f(n >> 16) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')'; }
  function man(im, x, y, s, a, o) {      // 발이 (x, y)
    if (!im || a <= 0) return; var w = im.width || im.naturalWidth || 32, h = im.height || im.naturalHeight || 32, k = s / Math.max(w, h); if (!w) return;
    g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale((o && o.flip ? -1 : 1) * k, k * (o && o.sq || 1)); if (o && o.dark) g.filter = 'brightness(' + o.dark + ')'; g.drawImage(im, -w / 2, -h * 0.97); g.restore();
  }
  function glow(x, y, r, c, a) { if (a <= 0) return; var gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
  function paint(dt) {
    var t = S.t, W = S.W, H = S.H, A = P.at, cx = W / 2, gy = H * 0.7, u = Math.min(1.5, Math.max(0.78, Math.min(W / 350, H / 700))), j, k;
    var won = ease((t - A[5]) / 1.4), lift = S.hit > 0 ? Math.sin(S.hit * 28) * S.hit * 9 : 0; S.hit = Math.max(0, S.hit - dt * 2.4); S.fl = Math.max(0, S.fl - dt * 0.9);
    g.save(); g.clearRect(0, 0, W, H);

    var sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, won > 0 ? mixC('#070612', '#1c2a58', won) : '#070612'); sky.addColorStop(0.5, mixC('#171029', '#7a4668', won)); sky.addColorStop(0.68, mixC('#2a1a33', '#f0a35c', won)); sky.addColorStop(1, '#0a0711'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff'; for (j = 0; j < stars.length; j++) { k = stars[j]; g.globalAlpha = ease(t / 1.2) * (0.35 + 0.35 * Math.sin(t * 2 + k[3])) * (1 - won * 0.6); g.fillRect(k[0] * W, k[1] * H, k[2], k[2]); } g.globalAlpha = 1;
    glow(cx, gy - 20 * u, W * 0.75, 'rgba(255,190,110,.55)', 0.18 + won * 0.6);

    if (t > A[4]) { var su = ease((t - A[4]) / 2.0), sx = cx - 34 * u * (1 - su), sy = mix(gy - 50 * u, H * 0.13, su), tw = 0.8 + 0.2 * Math.sin(t * 5); glow(sx, sy, (26 + 30 * su) * u, 'rgba(255,240,200,.95)', clamp((t - A[4]) / 0.4) * tw); g.fillStyle = '#fffbe6'; star(sx, sy, (4 + 5 * su) * u * tw); if (su < 1 && Math.random() < 0.8) puff(2, sx, sy, ['#ffe9b0', '#ffffff'], { v: 18, l: 0.9, r: 1.6, g: 26 }); }
    g.translate(0, lift);

    var tx = cx, tb = gy - 6 * u; glow(tx, tb - 172 * u, 120 * u, 'rgba(150,130,255,.8)', 0.28 * ease(t / 2)); g.save(); g.translate(tx, tb); g.scale(1.45, 1.45); g.translate(-tx, -tb); g.fillStyle = mixC('#1c1630', '#33234a', won); g.beginPath(); g.moveTo(tx - 9 * u, tb); g.lineTo(tx - 3.4 * u, tb - 190 * u); g.lineTo(tx + 3.4 * u, tb - 190 * u); g.lineTo(tx + 9 * u, tb); g.fill(); g.beginPath(); g.ellipse(tx, tb - 150 * u, 26 * u, 7 * u, 0, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(tx, tb - 162 * u, 17 * u, 5 * u, 0, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(255,217,138,' + (0.35 + 0.25 * Math.sin(t * 2)) + ')'; g.lineWidth = 1; for (j = 0; j < 3; j++) { g.beginPath(); g.ellipse(tx, tb - (60 + j * 34) * u, (9.5 - j * 1.6) * u, 2.6 * u, 0, 0, 6.3); g.stroke(); } g.restore();
    g.beginPath(); g.moveTo(0, gy + 14 * u); g.quadraticCurveTo(cx, gy - 34 * u, W, gy + 14 * u); g.lineTo(W, H + 40); g.lineTo(0, H + 40); g.fillStyle = mixC('#120d1c', '#3b2536', won); g.fill();

    for (j = 0; j < 5; j++) { var at = 0.35 + j * 0.5, up = out((t - at) / 0.32), off = (W * 0.46 - j * W * 0.076), yy = gy + (10 - j * 3) * u, z = (1.28 - j * 0.09) * u; if (t >= at && !S['f' + j]) { S['f' + j] = 1; S.hit = 1; sfx(j === 4 ? 'slam' : 'step'); if (j < 4) sfx('slam'); puff(10, cx - off, yy, '#8a7a90', { v: 40, l: 0.7, g: 60, a: -1.57, sp: 2.4 }); puff(10, cx + off, yy, '#8a7a90', { v: 40, l: 0.7, g: 60, a: -1.57, sp: 2.4 }); }
      var hi = won * 10 * u; cloth(cx - off - 10 * u, yy - hi, 118, cols[j * 2 % cols.length], up, z, j); cloth(cx + off - 10 * u, yy - hi, 118, cols[(j * 2 + 1) % cols.length], up, z, j + 3); }

    g.fillStyle = '#1d1626'; for (j = 0; j < 3; j++) { g.fillStyle = ['#2a2034', '#352940', '#43344e'][j]; rr(cx - (96 - j * 20) * u, gy - (4 + j * 8) * u, (192 - j * 40) * u, 10 * u, 3); g.fillStyle = 'rgba(255,217,138,' + (0.18 + 0.4 * won) + ')'; g.fillRect(cx - (92 - j * 20) * u, gy - (4 + j * 8) * u, (184 - j * 40) * u, 1); }
    var fy = gy - 20 * u, sz = 96 * u, pass = ease((t - A[3] - 0.7) / 1.2), given = t >= A[3] + 1.5;

    var ox = mix(-50, cx - 34 * u, out((t - A[1]) / 1.7)), step = t > A[1] && t < A[1] + 1.6 ? -Math.abs(Math.sin(t * 9)) * 4 * u : 0, oa = 1 - ease((t - A[4] + 0.2) / 1.1);
    if (t > A[1] && oa > 0) { glow(ox, fy - 40 * u, 70 * u, fc, 0.25 + 0.5 * ease((t - A[3]) / 0.8) * (1 - pass)); man(src[0], ox, fy + step - (1 - oa) * 26 * u, sz, oa); if (t > A[4] - 0.2 && Math.random() < 0.9) puff(4, ox, fy - 40 * u, ['#fff3c4', '#ffd98a', '#ffffff'], { v: 34, l: 1.5, r: 2.2, g: -46, w: 36 * u, h: 62 * u }); }

    var nIn = out((t - A[3] + 1.0) / 1.2), nx = mix(W + 50, cx + 36 * u, nIn), kneel = ease((t - A[3] + 0.1) / 0.35) * (1 - ease((t - A[3] - 1.9) / 0.5)), rise = ease((t - A[4]) / 1.6); nx = mix(nx, cx, rise);
    if (t > A[3] - 1.0) { var ns = sz * (1 + 0.3 * rise); glow(nx, fy - 40 * u, 90 * u, fc, given ? 0.7 : 0.1); man(src[1], nx, fy + (t < A[3] ? -Math.abs(Math.sin(t * 9)) * 4 * u : 0), ns, clamp((t - A[3] + 1.0) / 0.3), { flip: rise < 0.6, sq: 1 - kneel * 0.24 }); }

    if (t > A[1]) { var hx = ox + 17 * u, bx = mix(hx, nx - (rise < 0.6 ? 17 : -22) * u, pass), bs = (1.05 + 0.75 * ease((t - A[3] - 1.5) / 0.5)) * u, by = fy + 2 * u - Math.sin(pass * 3.1416) * 26 * u; cloth(bx, by, 112, given ? fc : '#8f8894', 1, bs, 1.5); if (t > A[3] && t < A[3] + 1.6) { for (j = 0; j < 2; j++) { k = Math.random(); S.parts.push({ x: mix(ox, nx, k * 0.3), y: fy - 44 * u, vx: (nx - ox) * 1.3, vy: -30 + Math.random() * 60, g: 0, l: 0.7, m: 0.7, r: 2.4, c: j ? '#fff0b8' : fc, k: 1 }); } } }
    if (given && !S.gave) { S.gave = 1; S.hit = 1; S.fl = 1; sfx('slam'); sfx('promo'); puff(90, nx, fy - 60 * u, ['#fff6d0', '#ffd98a', fc, '#ffffff'], { v: 190, l: 1.4, r: 3, g: 90 }); }
    if (S.gave) { var rq = (t - A[3] - 1.5) / 1.1; if (rq < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - rq) * 0.8; g.lineWidth = 6 * (1 - rq) + 1; g.strokeStyle = '#ffe9b0'; g.beginPath(); g.ellipse(cx, fy, W * 0.75 * out(rq), W * 0.22 * out(rq), 0, 0, 6.3); g.stroke(); g.restore(); } }

    if (t > A[5] - 0.1 && src.length > 2) { var n = src.length - 2, cu = out((t - A[5]) / 0.7); for (j = 0; j < n; j++) { var row = j % 2, px = W * ((j + 0.5) / n), jump = Math.max(0, Math.sin((t - A[5]) * 6 - j * 0.5)) * 8 * u * (t < A[5] + 2.4 ? 1 : 0.35); man(src[2 + j], px, mix(H + 90 * u, gy + (92 + row * 34) * u, cu) - jump, 88 * u, 1, { flip: px > cx }); } }
    if (t > A[5] && Math.random() < 0.55) puff(1, Math.random() * W, -6, ['#ffd98a', '#ff9d7a', '#fff3c4', fc], { v: 26, l: 4.5, r: 2.6, g: 22, a: 1.57, sp: 1, k: 2 });
    if (t > A[6] && t < A[6] + 2.6 && Math.random() < 0.09) { var qx = W * (0.14 + Math.random() * 0.72), qy = H * (0.1 + Math.random() * 0.22); puff(34, qx, qy, [cols[Math.floor(Math.random() * cols.length)], '#fff3c4'], { v: 96, l: 1.3, r: 2.2, g: 46 }); sfx('star'); }

    for (j = S.parts.length - 1; j >= 0; j--) { var p = S.parts[j]; p.l -= dt; if (p.l <= 0) { S.parts.splice(j, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt + (p.k === 2 ? Math.sin(t * 3 + j) * 0.5 : 0); p.y += p.vy * dt; if (p.k !== 1) { p.vx *= 1 - dt * 1.4; } g.globalAlpha = Math.min(1, p.l / p.m * 1.6); g.fillStyle = p.c; if (p.k === 2) g.fillRect(p.x, p.y, p.r * 1.8, p.r); else { g.beginPath(); g.arc(p.x, p.y, p.r * (0.4 + 0.6 * p.l / p.m), 0, 6.3); g.fill(); } } g.globalAlpha = 1;
    g.restore();
    if (S.fl > 0) { g.globalAlpha = Math.min(1, S.fl * S.fl * 1.1); g.fillStyle = '#fffdf2'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    if (t < 0.5) { g.globalAlpha = 1 - t / 0.5; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  }
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); }
  function star(x, y, r) { g.beginPath(); for (var a = 0; a < 8; a++) { var q = a % 2 ? r * 0.36 : r; g.lineTo(x + Math.cos(a * 0.7854 - 1.5708) * q, y + Math.sin(a * 0.7854 - 1.5708) * q); } g.closePath(); g.fill(); }
  function mixC(a, b, k) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), f = function (s) { return Math.round(mix(x >> s & 255, y >> s & 255, k)); }; return 'rgb(' + f(16) + ',' + f(8) + ',' + f(0) + ')'; }

  function tick(now) {
    if (cur !== S) return; if (!el.isConnected) { finish(); return; }
    var dt = Math.max(0, Math.min(0.05, (now - S.last) / 1000)); S.last = now;
    if (!document.hidden) { S.t += dt; while (S.beat + 1 < P.at.length && S.t >= P.at[S.beat + 1]) enter(S.beat + 1); try { paint(dt); } catch (x) { if (DS.DEBUG) throw x; finish(); return; } if (S.t >= P.end) { finish(); return; } }
    S.raf = requestAnimationFrame(tick);
  }
  function finish() { if (S.done) return; S.done = true; cancelAnimationFrame(S.raf); window.removeEventListener('resize', size); el.classList.add('out'); setTimeout(function () { el.remove(); if (cur === S) cur = null; if (done) done(); }, 320); }
  function next() {      // 누르면 다음 대목. 마지막 이름이 뜬 뒤에는 끝낸다
    if (S.t < P.guard || S.done) return; var b = S.beat + 1;
    if (b >= P.at.length) { if (S.t > P.at[P.at.length - 1] + 1) finish(); return; }
    for (var j = 0; j < 5; j++) S['f' + j] = 1; if (b > 3 && !S.gave) { S.gave = 1; S.fl = 0.6; sfx('promo'); } S.t = P.at[b]; S.last = performance.now();
  }
  el.addEventListener('click', next); el.tabIndex = -1; el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); next(); } }); try { el.focus({ preventScroll: true }); } catch (x) {}
  S.el = el; S.finish = finish; S.next = next; S.raf = requestAnimationFrame(tick); return S;
};
DS.passEnd = function () { if (cur) cur.finish(); };
var css = document.createElement('style'); css.id = 'passCss';
css.textContent = '.passcine{position:fixed;inset:0;z-index:70;background:#05040a;overflow:hidden;cursor:pointer;outline:none;animation:pcIn .3s ease-out;touch-action:manipulation}.passcine.out{opacity:0;transition:opacity .3s}@keyframes pcIn{from{opacity:0}}.passcine canvas{position:absolute;inset:0;width:100%;height:100%}.passcine .pc-src{position:absolute;left:-9999px;top:0;visibility:hidden}.passcine .pc-src canvas{position:static;width:auto;height:auto}' +
  '.pc-line{position:absolute;left:20px;right:20px;top:max(17%,96px);margin:0;text-align:center;color:#fff3d8;font:600 19px/1.6 var(--f-head,var(--f-ui));text-shadow:0 2px 12px #000,0 0 2px #000;word-break:keep-all;text-wrap:balance;opacity:0}.pc-line.on{animation:pcLine .7s ease-out both}@keyframes pcLine{from{opacity:0;transform:translateY(8px);filter:blur(4px)}to{opacity:1}}' +
  '.pc-cry{position:absolute;left:0;right:0;top:22%;margin:0;text-align:center;color:#fff7e0;font:900 clamp(38px,calc(var(--vw,1vw)*12),60px)/1.2 var(--f-head,var(--f-ui));letter-spacing:.02em;text-shadow:0 4px 0 #7a2a1a,0 0 30px #ff9d4a;opacity:0;pointer-events:none}.pc-cry.on{animation:pcCry 2.1s cubic-bezier(.2,1.4,.3,1) both}@keyframes pcCry{0%{opacity:0;transform:scale(2.4)}16%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1.06)}}' +
  '.pc-name{position:absolute;left:18px;right:18px;top:max(9%,54px);display:grid;justify-items:center;text-align:center;gap:3px}.pc-name[hidden]{display:none}.pc-name small{color:#ffe0a0;font:700 16px/1.3 var(--f-ui);letter-spacing:.42em;text-indent:.42em;text-shadow:0 1px 6px #000}.pc-name b{font:900 clamp(40px,calc(var(--vw,1vw)*12.5),62px)/1.16 var(--f-head,var(--f-ui));color:#ffe9b8;background:linear-gradient(180deg,#fffbe8 20%,#ffd36a 55%,#c98524);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 #4a1c0a) drop-shadow(0 0 18px rgba(255,190,90,.7));word-break:keep-all;animation:pcStamp .55s cubic-bezier(.2,1.5,.35,1) both}@keyframes pcStamp{from{opacity:0;transform:scale(2.2)}}' +
  '.pc-name i{width:min(260px,70%);height:2px;margin:6px 0 4px;background:linear-gradient(90deg,transparent,#ffd98a,transparent);animation:pcRule .8s ease-out .35s both}@keyframes pcRule{from{transform:scaleX(0)}}.pc-name span{color:#ffeccb;font:500 15px/1.5 var(--f-ui);text-shadow:0 1px 6px #000;word-break:keep-all;text-wrap:balance}.pc-name q{margin-top:12px;padding:8px 14px;border-radius:14px;background:rgba(20,14,30,.72);color:#fff;font:500 15px/1.5 var(--f-ui);quotes:none;animation:pcLine .6s ease-out 1.1s both}.pc-name em{color:#d8cbb4;font:normal 500 12px/1.5 var(--f-ui);animation:pcLine .6s ease-out 1.2s both}' +
  '.pc-tap{position:absolute;left:0;right:0;bottom:max(18px,var(--up-b,env(safe-area-inset-bottom,0px)));text-align:center;color:#d9cfe6;font-size:12px;opacity:.75;text-shadow:0 1px 4px #000}@media (max-height:560px){.pc-line{top:12%}.pc-name{top:4%}.pc-name q{margin-top:4px}}';
(document.head || document.documentElement).appendChild(css);
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.ui || typeof document === 'undefined') return;
var U = DS.ui, esc = U.esc, G = DS.G;
var T = DS.UL_STAGE = { cast: 0.4, len: 4.6, rest: 900, loops: 3 };
function still() { return !!((U.calm && U.calm()) || G.quiet || (DS.cineMode && DS.cineMode() === 'off')); }
DS.ultStageHtml = function (id, aw) {
  var sid = DS.wiUlt(id, !!aw), s = DS.SKILLS[sid];
  return s && DS.skillSample ? '<div class="ulst" data-ulst="' + esc(id) + '" data-aw="' + (aw ? 1 : 0) + '"><canvas class="px" aria-label="' + esc(DS.WI[id].n + '의 필살기 ' + s.name) + '"></canvas><button type="button" class="ulre">필살기 보기</button><i class="ulbar" aria-hidden="true"></i></div>' : '';
};

DS.ultStageRun = function (o) {
  var el = o && o.querySelector('.ulst'); if (!el || !DS.skillSample) return null;
  var id = el.dataset.ulst, w = DS.WI[id], sid = DS.wiUlt(id, el.dataset.aw === '1'), cv = el.querySelector('canvas'), bt = el.querySelector('.ulre'), bar = el.querySelector('.ulbar');
  var v = null, r = null, fired = false, last = 0, frame = 0, tm = 0, n = 0, obs = null, st = { id: id, sid: sid, n: 0, fired: 0, run: false };
  function set() {
    r = DS.skillSample(w.cls, w, sid, true); fired = false; if (v) v.map = null;
    v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null;
    var label = v.float; v.float = function (x, y, t, c, op) { return op && op.num ? label.call(this, x, y, t, c, Object.assign({}, op, { s: 1, pk: 1.15, big: false })) : {}; };
    if (n > 0) v.sfx = function () {};
    paint(0);
  }
  function paint(dt) {
    if (!v || !cv.clientWidth) return;
    if (v.W !== cv.clientWidth || v.H !== cv.clientHeight) v.resize();
    v.k0 = v.kb = v.k = Math.min(v.W / 176, v.H / 96); v.cam.x = (176 - v.W / v.k) / 2; v.cam.y = (144 - v.H / v.k) / 2;
    v.frame(dt, r.sim.drain());
  }
  function stop() { cancelAnimationFrame(frame); clearTimeout(tm); st.run = false; }
  function rest() { stop(); el.classList.remove('on'); bt.textContent = '다시 보기'; }
  function tick(now) {
    if (!cv.isConnected) return kill();
    var dt = Math.max(0, Math.min(0.065, (now - last) / 1000)); last = now;
    if (!document.hidden) {
      r.sim.update(dt); if (!fired && r.sim.t >= T.cast) { fired = true; if (r.cast()) st.fired++; }
      paint(dt); bar.style.transform = 'scaleX(' + Math.min(1, r.sim.t / T.len) + ')';
    }
    if (r.sim.t < T.len) { frame = requestAnimationFrame(tick); return; }
    n++; st.n = n;
    if (n >= T.loops || still()) return rest();
    tm = setTimeout(function () { if (cv.isConnected) go(); else kill(); }, T.rest);
  }
  function go() { set(); st.run = true; el.classList.add('on'); last = performance.now(); frame = requestAnimationFrame(tick); }
  function kill() { stop(); if (obs) obs.disconnect(); obs = null; if (v) v.map = null; v = null; }
  el.addEventListener('click', function (e) { e.stopPropagation(); stop(); n = 0; go(); });
  if (window.ResizeObserver) { obs = new ResizeObserver(function () { if (!cv.isConnected) kill(); else paint(0); }); obs.observe(cv); }
  st.stop = kill; o.ulStage = st; set(); if (!still()) go();
  return st;
};
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = {
  1.24: 'hagrid hunk grut kaido hector tanosu sauron',
  1.18: 'colossus thing katakuri king shrek panda rak ryuk alphonse nightking',
  1.13: 'allmight chewie incredible gyomei jinbe beast po sengoku popeye mbaku kisame sentry doflamingo xiangyu',
  1.08: 'akainu kizaru sindbad brook drogo attuma redg endeavor todo reiner grievous donquixote darthvader lubu zhangfei blackbeard brienne igris beru jiraiya gangrim',
  0.92: 'edward ribawi rukia huatuo tsuyu hitsugaya krillin nezuko wednesday aura nick donkey peterpan sinbi',
  0.85: 'wusong hannibal gimli frodo dende tatsumaki hani buzz doraeng dooly ppopa youngi',
  0.79: 'gonan jjangi hooni kiyoung anya dash jessie woody recoverygirl olaf douner rocket judy pororo',
  0.73: 'yoda chopper shifu puss ttochi crong huidong',
  0.68: 'grogu tinker'
};
var K = DS.WI_BODY = {};
Object.keys(T).forEach(function (k) { T[k].split(' ').forEach(function (id) { K[id] = +k; }); });

var memo = {}, n = 0;
DS.wiBodyOf = function (name) {
  if (typeof name !== 'string') return 1;
  var r = memo[name]; if (r) return r;
  var m = /[#,]wi=(\w+)/.exec(name); r = m && Object.prototype.hasOwnProperty.call(K, m[1]) ? K[m[1]] : 1;
  if (r < 1 && /[#,]\w+=child\b/.test(name)) r = 1;
  if (++n > 800) { memo = {}; n = 1; } return memo[name] = r;
};

var V = DS.View && DS.View.prototype, dd = V && V.drawDeath;
if (dd) V.drawDeath = function (g, v) {
  var k = v && v.bz || 1; if (k === 1) return dd.apply(this, arguments);
  var x = v.x * 16 + 8, y = v.y * 16 + 14; g.save(); g.transform(k, 0, 0, k, x * (1 - k), y * (1 - k));
  try { return dd.apply(this, arguments); } finally { g.restore(); }
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var kinds = [
  ['dmg', '준 피해', '#80e2cb', '소환수가 준 피해는 부른 사람 몫이다.'],
  ['kills', '처치', '#ffda83', '마지막 일격을 가한 사람의 몫이다.'],
  ['taken', '받은 피해', '#ffa68e', '소환수가 받은 피해는 뺐다.'],
  ['healed', '받은 회복', '#9bc9ff', '자신에게 뜬 회복량만 더했다.']
];
var css =
  '.fr55{box-sizing:border-box;scroll-margin:10px 0 30px;width:100%;min-width:0;height:max-content;min-height:46px;align-self:stretch;background:linear-gradient(110deg,#1d3643,#101f32);border:1px solid #546879;border-radius:12px;color:#e7f1f6;overflow:visible;text-align:left;font:600 13px/1.45 "TB Body B",sans-serif;font-variant-numeric:tabular-nums}' +
  '.fr55 summary{list-style:none;cursor:pointer;display:flex;align-items:center;padding:6px 10px;gap:8px;min-height:44px;color:#ffe0a0}' +
  '.fr55 summary::-webkit-details-marker{display:none}.fr55 summary svg{flex:none}.fr55 summary b{white-space:nowrap;font-size:14px}.fr55 summary span{font-weight:400;margin-left:auto;font-size:12px;color:#c0d7de}' +
  '.fr55 summary:after{content:"";flex:none;width:7px;height:7px;border:solid #ffda89;border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 3px 0 0}.fr55[open] summary:after{transform:rotate(225deg);margin-top:4px}' +
  '.fr55 .fr-keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:#0b1724;border-block:1px solid #304759}' +
  '.fr55 .fr-keys button{padding:0;min-height:44px;font:inherit;font-size:12px;color:#c4d5de;white-space:nowrap}.fr55 .fr-keys button[aria-pressed=true]{color:var(--fr);box-shadow:inset 0 -2px var(--fr);background:#ffffff09}' +
  '.fr55 .fr-total,.fr55 .fr-row{display:flex;align-items:center;gap:7px}.fr55 .fr-total{justify-content:space-between;padding:8px 10px 5px;color:var(--fr)}' +
  '.fr55 .fr-chars{padding:0 10px;max-height:204px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#668194 transparent}.fr55 .fr-row{min-height:40px;padding:3px 0}.fr55 .fr-port{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#0c1b28;box-shadow:inset 0 0 0 1px #4b6475}.fr55 .fr-port canvas{object-fit:contain;max-width:26px;max-height:26px}' +
  '.fr55 .fr-val{min-width:0;flex:1;display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:2px 6px}.fr55 .fr-name{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.fr55 .fr-pct{color:var(--fr);min-width:35px;text-align:right;font-size:12px}' +
  '.fr55 .fr-track{grid-column:1/-1;background:#394958;border-radius:5px;height:5px;overflow:hidden}.fr55 .fr-track span{display:block;height:100%;background:var(--fr);border-radius:5px}' +
  '.fr55 .fr-note,.fr55 .fr-foe{padding:7px 10px;font-size:12px;font-weight:400;color:#c1d2df;word-break:keep-all;overflow-wrap:anywhere}.fr55 .fr-foe{color:#ffb498;border-top:1px solid #ffffff20}' +
  '.lose .fr55{scroll-margin-bottom:66px}.fr55 summary:focus-visible,.fr55 button:focus-visible{outline:2px solid #ffda89;outline-offset:-3px}' +
  '@media(prefers-reduced-motion:no-preference){html:not(.calm) .fr55 .fr-track span{transform-origin:left;animation:frGrow .28s ease-out}}@keyframes frGrow{from{transform:scaleX(0)}}';
function collect(sim, st) {
  var rows = [], sums = [0,0,0,0];
  sim.units.forEach(function (u) {
    if (u.side !== 'ally' || u.role !== 'cmd' && u.role !== 'merc') return;
    var values = kinds.map(function (kind,i) {
      var n = st[kind[0]] && st[kind[0]][u.id] || 0;
      sums[i] += n;
      return n;
    });
    rows.push({ name:u.mn || u.name, face:DS.unitSprite(u), values:values, pos:rows.length });
  });
  return { rows:rows, sums:sums };
}
DS.fieldReport = function (ov, scn, lost) {
  var g = DS.G, U = DS.ui;
  if (!g || !g.sim || !g.stats || !scn || g.scn !== scn || scn.pit || scn.stand || g.stand || ov.querySelector('.fr55')) return;
  if (DS.reelFinish) DS.reelFinish(ov, g.sim, lost);
  var at = ov.querySelector(lost ? '.result.lose [data-close]' : '.rbody > .kv');
  if (!at) return;
  var st = g.stats, data = collect(g.sim, st), first = data.sums.findIndex(function (n) { return n > 0; });
  if (first < 0) return;
  var card = document.createElement('details'), rows = data.rows, foe, n;
  card.className = 'fr55';
  card.innerHTML = '<style>' + css + '</style><summary><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V11H7V20ZM10 20V4H14V20ZM17 20V8H21V20Z" fill="currentColor"/><path d="M3 12H7V20H3ZM17 13H21V20H17Z" fill="#80e2cb"/></svg>' +
    '<b>싸움 기록</b><span>출전 ' + rows.length + '명</span></summary><div class="fr-keys">' +
    kinds.map(function (k,i) { return '<button type="button" data-fr="' + i + '">' + k[1] + '</button>'; }).join('') +
    '</div><div class="fr-total" aria-live="polite"></div><div class="fr-chars"></div><div class="fr-note"></div>';

  if (!lost && data.sums[2] > 0) {
    for (n in st.threats) if (!foe || st.threats[n] > st.threats[foe]) foe = n;
    if (foe) card.insertAdjacentHTML('beforeend','<div class="fr-foe">가장 큰 피해 · ' + U.esc(foe) + ' ' + U.fmtN(st.threats[foe]) + ' (' + Math.round(st.threats[foe] / data.sums[2] * 100) + '%)</div>');
  }
  var list = card.querySelector('.fr-chars'), buttons = card.querySelectorAll('button');
  function show(i) {
    var k = kinds[i], total = data.sums[i];
    card.style.setProperty('--fr',k[2]);
    for (var j = 0; j < buttons.length; j++) buttons[j].setAttribute('aria-pressed', String(j === i));
    card.querySelector('.fr-total').innerHTML = '<span>' + (i === 3 ? '회복한 체력' : k[1]) + ' 합계</span><b>' + U.fmtN(total) + '</b>';
    card.querySelector('.fr-note').textContent = k[3];
    list.innerHTML = rows.slice().sort(function (a,b) { return b.values[i] - a.values[i] || a.pos - b.pos; }).map(function (r) {
      var v = r.values[i], pct = total ? v / total * 100 : 0;
      return '<div class="fr-row"><span class="fr-port">' + U.sprTag(U.esc(r.face[0]), U.esc(r.face[1] || ''), 1.55) + '</span>' +
        '<div class="fr-val"><span class="fr-name">' + U.esc(r.name) + '</span><b>' + U.fmtN(v) + '</b><span class="fr-pct">' + (pct > 0 && pct < 1 ? '&lt;1' : pct < 100 && pct > 99 ? '&gt;99' : Math.round(pct)) + '%</span>' +
        '<span class="fr-track"><span style="width:' + pct + '%"></span></span></div></div>';
    }).join('');
    U.hydrate(list); list.scrollTop = 0;
  }
  card.addEventListener('click',function (e) {
    var b = e.target.closest('[data-fr]');
    if (b) { U.A('tap'); show(+b.dataset.fr); }
  });
  card.addEventListener('toggle',function () {
    if (!card.open) return;
    if (!list.firstChild) show(first);
    card.scrollIntoView({ block:'nearest' });
  });
  at.insertAdjacentElement(lost ? 'beforebegin' : 'afterend',card);
};
})();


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


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function key(p,i) { return (p[i]>>3)<<10 | (p[i+1]>>3)<<5 | p[i+2]>>3; }

function palette(draw) {
  var count=new Uint32Array(32768), i;
  [0,0.48,0.89,1].forEach(function(q){
    var p=draw(q);
    for(var j=0;j<p.length;j+=8) count[key(p,j)]++;
  });
  var bins=[], list=[];
  for(i=0;i<count.length;i++) if(count[i]) list.push([(i>>10)*8+4,((i>>5)&31)*8+4,(i&31)*8+4,count[i]]);
  function add(items) {
    var min=[256,256,256],max=[0,0,0],n=0,idx=0,d=-1;
    items.forEach(function(c){
      n+=c[3]; for(var j=0;j<3;j++) { min[j]=Math.min(min[j],c[j]); max[j]=Math.max(max[j],c[j]); }
    });
    for(var j=0;j<3;j++) if(max[j]-min[j]>d) { idx=j; d=max[j]-min[j]; }
    bins.push({items:items,idx:idx,n:n,score:d*Math.sqrt(n)});
  }
  add(list);
  while(bins.length<256) {
    var k=0;
    for(i=1;i<bins.length;i++) if(bins[i].score>bins[k].score) k=i;
    if(!bins[k].score) break;
    var b=bins.splice(k,1)[0], a=b.items, acc=0;
    a.sort(function(x,y){return x[b.idx]-y[b.idx];});
    for(i=0;i<a.length-1 && acc<b.n/2;i++) acc+=a[i][3];
    add(a.slice(0,i)); add(a.slice(i));
  }
  var colors=new Uint8Array(768);
  bins.forEach(function(b,i){
    for(var j=0;j<3;j++) {
      var sum=0;
      b.items.forEach(function(c){ sum+=c[j]*c[3]; });
      colors[3*i+j]=Math.round(sum/b.n);
    }
  });
  var cache=new Int16Array(32768); cache.fill(-1);
  function index(p,i) {
    var v=key(p,i);
    if(cache[v]>=0) return cache[v];
    var d=1e9,best=0;
    for(var j=0;j<bins.length;j++) {
      var r=p[i]-colors[j*3],g=p[i+1]-colors[j*3+1],b=p[i+2]-colors[j*3+2],z=r*r+g*g+b*b;
      if(z<d) {d=z;best=j;}
    }
    cache[v]=best; return best;
  }
  return { colors:colors, index:index };
}

function image(p, index, delay) {
  var bytes=[33,249,4,4,delay,0,0,0,44,0,0,0,0,144,1,184,1,0,8,0], pos=bytes.length-1;
  var dict=new Map(), next=258, width=9, bits=0, n=0;
  function send(code) {
    bits|=code<<n; n+=width;
    while(n>=8) {
      if(bytes[pos]===255) {pos=bytes.length;bytes.push(0);}
      bytes[pos]++; bytes.push(bits&255); bits>>>=8; n-=8;
    }
  }
  send(256);
  var prefix=index(p,0);
  for(var i=4;i<p.length;i+=4) {
    var c=index(p,i), k=(prefix<<8)|c, joined=dict.get(k);
    if(joined!==undefined) { prefix=joined; continue; }
    send(prefix);
    if(next===(1<<width)&&width<12) width++;
    if(next<4096) dict.set(k,next++);
    else {send(256);dict.clear();width=9;next=258;}
    prefix=c;
  }
  send(prefix);
  if(next===(1<<width)&&width<12) width++;
  send(257);
  if(n) { if(bytes[pos]===255) bytes.push(1); else bytes[pos]++; bytes.push(bits&255); }
  bytes.push(0);
  return new Uint8Array(bytes);
}
DS.reelGif=function (draw, progress, done) {
  var pal, parts=[], i=0, n=44;
  function frame() {
    if(!progress(Math.round(i*100/n))) return;
    try {
      if(!pal) {
        pal=palette(draw);
        parts=['GIF89a',new Uint8Array([144,1,184,1,247,0,0]),pal.colors,new Uint8Array([33,255,11]),'NETSCAPE2.0',new Uint8Array([3,1,0,0,0])];
      }
      parts.push(image(draw(i/(n-1)),pal.index,i===n-1?72:9));
    } catch (x) { done(null); if(DS.DEBUG) throw x; return; }
    if(++i<n) setTimeout(frame,0);
    else { parts.push(new Uint8Array([59])); done(new Blob(parts,{type:'image/gif'})); }
  }
  setTimeout(frame,0);
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui) return;
var esc = DS.ui.esc;
var here = null;      // 지금 보는 입구의 시나리오 (불러내는 졸개의 이름이 그 화의 겉옷을 따른다)
function moves(b) {
  var list = [];
  function group(body, phase) {
    if (!body) return;
    function add(key, rage) {
      var s = DS.SKILLS[key];
      if (s) list.push({ key:key, sk: s, body: body, tag: (phase ? '두 번째 몸 ' : '') + (rage ? '격노 ' : '') });
    }
    (body.skills || []).forEach(function (k) { add(k, false); });
    if (body.enr) (body.enr.add || []).forEach(function (k) { add(k, true); });
  }
  if (DS.finScn && DS.finScn(here)) return DS.finMoves();      // 7.3.0 마지막 싸움은 제 기술이 따로 있다
  group(b, false);
  if (b && b.phase2) group(DS.BOSSES[b.phase2], true);
  return list;
}
function shape(s) {
  if (s.area === 'all') return s.side === 'ally' ? '적 모두' : '우리 편 모두';
  if (s.tg === 'row') return '가로 한 줄';
  if (s.tg === 'dir') return '앞으로 ' + s.len + '칸' + (s.cone ? ' 부채꼴' : '');
  if (s.tg === 'self' && !s.area) return '보스 자신';
  var n = { adj: '바로 옆 여덟 방향', cross: '긴 십자', ring: '고리 모양', r1: '둘레 1칸', r2: '둘레 2칸', r3: '둘레 3칸', r4: '둘레 4칸', disc5: '둘레 지름 11칸의 원' }[s.area] || '한 칸';
  if (s.tg === 'multi') return '최대 ' + s.n + '명 · 한 명마다 ' + n;
  if (s.tg === 'self') return '보스 ' + n;
  return (s.leap ? '뛰어들어 ' : '') + (s.rng ? (s.rng[0] === s.rng[1] ? s.rng[1] : s.rng.join('~')) + '칸 거리 · ' : '') + n;
}
function effects(s) {
  var a = [];
  (s.eff || []).forEach(function (e) {
    var dur = e.dur ? ' ' + e.dur + '초' : '';
    if (e.t === 'dmg') a.push((e.type === 'magic' ? '마법' : '물리') + ' 피해' + (e.drain ? ' · 체력 흡수' : ''));
    if (e.t === 'gauge') a.push('게이지 ' + (e.v > 0 ? '+' : '') + e.v);
    if (e.t === 'buff') a.push(({ def: '방어', atk: '공격' }[e.s] || '능력') + ' ' + (e.p > 0 ? '+' : '') + e.p + '%' + dur);
    if (e.t === 'status') a.push(({ slow: '느려짐', burn: '화상', poison: '중독' }[e.s] || '상태 이상') + dur);
    if (e.t === 'hazard') a.push(({ fire: '불길', poison: '독웅덩이', frost: '얼음' }[e.k] || '위험한 땅') + dur);
    if (e.t === 'pull') a.push('최대 ' + e.n + '칸 끌기');
    if (e.t === 'knock') a.push(e.n + '칸 밀기');
    if (e.t === 'blink') a.push('순간 이동');
    if (e.t === 'emerge') a.push('땅에서 솟기');
    if (e.t === 'summon') a.push((DS.foeLook ? DS.foeLook(e.type, here).n : (DS.ENEMIES[e.type] || {}).name) + ' ' + e.n + '마리 소환');
  });
  return a.join(' · ');
}

function diagram(m) {
  var s = m.sk, sz = m.body.sz || [1, 1], dir = s.tg === 'dir', body = dir || s.tg === 'self';
  if (s.area === 'all' || (body && !dir && !s.area)) return '';
  var g = Object.create(DS.Sim.prototype), u = { x: 7, y: 7, fw: sz[0], fh: sz[1] };
  g.w = g.h = 19;
  var tiles = g.areaTiles(u, s, dir ? u.x + u.fw : u.x, u.y), map = {}, l = 6, t = 6, r = 8, b = 8;
  function put(x, y, key) {
    l = Math.min(l, x); t = Math.min(t, y); r = Math.max(r, x); b = Math.max(b, y);
    map[x + ',' + y] = key;
  }
  tiles.forEach(function (p) { put(p[0], p[1], 'hit'); });
  var x, y;
  if (body) for (y = 0; y < u.fh; y++) for (x = 0; x < u.fw; x++) put(u.x + x, u.y + y, 'foe');
  else put(u.x, u.y, 'hit mark');
  var w = r - l + 1, h = b - t + 1;
  var html = '<svg class="gbgrid" aria-hidden="true" viewBox="0 0 ' + w * 10 + ' ' + h * 10 + '">';
  for (y = t; y <= b; y++) for (x = l; x <= r; x++) {
    html += '<rect x="' + ((x - l) * 10 + 1) + '" y="' + ((y - t) * 10 + 1) + '" width="8" height="8" rx="1" class="' + (map[x + ',' + y] || 'safe') + '"/>';
  }
  return html + '</svg>';
}
function detail(m) {
  var s = m.sk, grid = diagram(m);
  var last = DS.reelLesson && DS.reelLesson(DS.G.save, here, m.key);
  return grid + '<div><b>' + esc(m.tag + s.name) + '</b><em>' + (s.cast ? '예고 ' + s.cast + '초' : '바로 사용') + '</em><p>' + esc(shape(s)) + '</p><p>' + esc(effects(s)) + '</p>' +
    (last ? '<p class="gb-last">' + esc(last) + '</p>' : '') +
    (grid ? '<small>빨강은 맞는 칸' + (s.tg === 'dir' || s.tg === 'self' ? ' · 금빛은 보스' : ' · 흰 테는 목표') + '</small>' : '') + '</div>';
}
DS.gateBrief = function (b, s) {
  here = s || null;
  var list = moves(b);
  if (!list.length) return '';
  return '<dt class="gbtitle">보스의 기술<small>눌러 보기</small></dt><dd class="moves gbmoves">' + list.map(function (m, i) {
    return '<button type="button" aria-expanded="false" data-gbm="' + i + '">' + (m.tag ? '<small>' + esc(m.tag) + '</small>' : '') + esc(m.sk.name) + '</button>';
  }).join('') + '</dd><dd class="gbdetail" hidden aria-live="polite"></dd>';
};
DS.gateRead = function (btn, b, s) {
  here = s || null;
  var host = btn.closest('.gbmoves'), panel = host.nextElementSibling, prev = host.querySelector('[aria-expanded="true"]');
  var m = moves(b)[+btn.dataset.gbm];
  if (!m) return;
  if (prev) prev.setAttribute('aria-expanded', 'false');
  var on = prev !== btn;
  panel.hidden = !on;
  panel.innerHTML = on ? detail(m) : '';
  btn.setAttribute('aria-expanded', '' + on);
  if (on) panel.scrollIntoView({ block: 'nearest' });
};
DS.gateShade = function (s) {
  var t = s.theme;
  return /^(lava|blood|war|desert|volcano|canyon)$/.test(t) ? 'ember' :
    /^(coast|sky|lake|snow)$/.test(t) ? 'ice' : /^(grass|rot|highland|plague)$/.test(t) ? 'fern' : 'dusk';
};
})();

;document.getElementById('firstLight').parts++;
