// 고대신 김썬규 토벌. 추첨과 수령 자격은 레이드가 확인하고 여기는 해당 저장에 한 자루만 넣는다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var id = 'sword.asura', sid = 'asura_dance', key = 'raid:sun1227';
var beats = [.25,.39,.51,.62,.72,1.08];
var skill = D.SKILLS[sid] = {
  name:'아수라차천무', mp:12, tick:55, cd:13, rng:[1,3], tg:'enemy', fx:'slash', ic:'asura',
  beats:beats, eff:beats.map(function (_,i) { return {t:'dmg',m:i===5?1.45:.38,b:i}; }).concat([{t:'gauge',v:-25,b:5}]),
  desc:'세 칸 안의 적 하나를 다섯 번 벤다(각 38%). 마지막 한 칼로 내려쳐 145% 피해를 주고 행동 게이지를 25 깎는다.'
};
var sword = {n:'아수라파천검',pow:1.4,crit:.12,spd:.08,bound:true,x:{nobrk:1,skill:sid},from:key,
  lore:'한빛탑 위로 검은 구름이 걷히자 칼 다섯 자루가 땅에 꽂혔다. 여섯 번째는 이미 내 손에 있었다.'};
// 식별자로 찾아 입고 강화할 수 있지만 전설 뽑기·상점·드롭 목록을 만드는 열거에는 들어가지 않는다.
Object.defineProperty(D.UNIQ.sword,'asura',{value:sword,enumerable:false});
function has(s) { return !!(s && s.chars && D.legFound(s,id)); }
function grant(s) {
  if (!s || !s.chars || !s.gear || has(s)) return false;
  var drop = D.lootPut(s,id,{at:'고대신 김썬규 토벌'});
  if (!drop || drop.sold) return false;
  s.lootGot[key] = 1;
  s.lock[id] = 1;
  return true;
}
function info(s) {
  var L = s && s.party && s.chars ? D.partyL(s) : 55, a = D.gearAt(D.gear(id),L);
  return {name:sword.n,skill:skill.name,
    stats:'공격력 +'+a.pow+' · 치명타 +'+Math.round(a.crit*100)+'% · 행동 회복 +'+Math.round(a.spd*100)+'% (Lv'+L+' 검 병과 기준)',
    level:L,pow:a.pow,crit:a.crit,spd:a.spd,
    extra:'강화 실패 시 파괴되지 않음 · 판매 및 제물 불가',
    cost:'마나 '+D.skMp(skill)+' · 기본 재사용 '+skill.cd+'초',
    desc:skill.desc};
}
D.asura = {id:id,sid:sid,grant:grant,has:has,info:info,preview:preview};

// 실전과 같은 기술 표·시계·연출. 공지에서도 열리므로 저장과 본편 시뮬레이션은 참조만 한다.
function preview() {
  var U = D.ui, a = info(D.G.save);
  var o = U.overlay('<div class="result asura-preview">'+U.navTitle('<h2>'+D.iconHtml('gear',id,{size:32})+' '+a.name+'</h2>')+
    '<div class="asura-stats"><span>공격력<b>+'+a.pow+'</b></span><span>치명타<b>+'+Math.round(a.crit*100)+'%</b></span><span>행동 회복<b>+'+Math.round(a.spd*100)+'%</b></span></div>'+
    '<p class="asura-note">Lv'+a.level+' 검 병과 기준 · 다른 병과는 수치 절반<br>'+a.extra+'</p>'+
    '<canvas class="px" aria-label="아수라차천무 여섯 연속 공격 시연"></canvas>'+
    '<p class="asura-name"><b>'+a.skill+'</b> · '+a.cost+'</p><p>'+a.desc+'</p>'+
    '<div class="bagtrade"><button class="btn gold" data-replay>다시 보기</button><button class="btn" data-close>닫기</button></div></div>','center');
  var cv = o.querySelector('canvas'), frame = 0;
  function replay() {
    cancelAnimationFrame(frame);
    var r = D.skillSample('inf',null,sid), v = new D.View(cv), last = performance.now(), fired = false;
    v.setScene(r.sim,{rows:r.rows,theme:'moon',seed:61,pois:[],decor:[]});
    v.focus = v.trans = null; v.skillPreview = true;
    var label = v.float;
    v.float = function (x,y,text,col,opt) {
      return opt && opt.num ? label.call(this,x,y,text,col,Object.assign({},opt,{s:1,pk:1.2,big:false})) : {};
    };
    function tick(now) {
      if (!o.isConnected) return;
      var dt = Math.max(0,Math.min(.05,(now-last)/1000)); last = now;
      if (v.W !== cv.clientWidth || v.H !== cv.clientHeight) v.resize();
      v.k0 = v.kb = v.k = v.W/176;
      v.cam.x = 0; v.cam.y = (144-v.H/v.k)/2;
      r.sim.update(dt);
      if (!fired && r.sim.t >= .4) { fired = true; r.cast(); }
      v.frame(dt,r.sim.drain());
      if (r.sim.t < 3.2) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  o.onclose = function () { cancelAnimationFrame(frame); };
  o.querySelector('[data-replay]').onclick = replay;
  replay();
  return o;
}

// 표적 둘레에 걸린 다섯 칼이 베는 박자마다 하나씩 사라지고 남은 자리에 한 자루가 떨어진다.
var X = D.skfx;
if (!X) return;
var gold = '#ffbc4c', red = '#ff4349', dark = '#381737', jade = '#63ffe3', white = '#fff9ce', pi = Math.PI;
function fill(g,color,pts) {
  g.fillStyle = color; g.beginPath(); g.moveTo(pts[0],pts[1]);
  for (var i=2;i<pts.length;i+=2) g.lineTo(pts[i],pts[i+1]);
  g.closePath(); g.fill();
}
function blade(g) {
  fill(g,dark,[0,0,-3,-10,-2,-20,-6,-23,-3,-23,-1,-22,-1,-28,1,-28,1,-22,3,-23,6,-23,2,-20,3,-10]);
  fill(g,red,[0,-1,-2,-10,-1.5,-20,1.5,-20,2,-10]);
  fill(g,white,[0,-1,-2,-10,-1.5,-20,-.5,-19]);
  fill(g,dark,[0,-6,-.5,-13,0,-19,1,-14]);
  fill(g,gold,[-5,-23,0,-21,5,-23,0,-18]);
  fill(g,jade,[0,-23,1.3,-21,0,-19,-1.3,-21]);
  g.fillStyle=gold; g.fillRect(-1,-28,2,2);
}
X.kind('asuraHalo',{L:1,draw:function(g,p,f,time,V,x,y){
  var n = p.dur*f, show = Math.min(1,n*6);
  g.save(); g.translate(x,y-2); g.globalAlpha = show;
  for (var i=0;i<5;i++) {
    if (n>beats[i]) continue;
    g.save(); g.rotate((i*2%5)*pi*.4+pi*.2+(1-show)*.6);
    g.translate(0,-(11+(1-show)*10)); g.scale(.58,.58); blade(g); g.restore();
  }
  g.restore();
}});
X.kind('asuraEdge',{L:1,draw:function(g,p,f,time,V,x,y){
  g.save(); g.translate(x,y-2);
  if (p.fin) {
    var fall = Math.min(1,f*6), fade = Math.min(1,(1-f)*2);
    g.globalAlpha = fade;
    g.save(); g.translate(0,9-37*(1-fall)*(1-fall)); g.scale(1.55,1.55); blade(g); g.restore();
    if (fall===1) {
      var r = 10+26*Math.sqrt(f);
      g.translate(0,6); g.scale(1,.32);
      g.strokeStyle = gold; g.lineWidth = 2*(1-f);
      g.beginPath(); g.arc(0,0,r,0,2*pi); g.stroke();
      for (var j=0;j<6;j++) { g.rotate(pi/3); fill(g,white,[4,0,r-5,-2,r+4,0,r-5,2]); }
    }
  } else {
    g.rotate((p.i*2%5)*pi*.4+pi*.2);
    g.scale(1-f*.35,1);
    g.globalAlpha = 1-f*f;
    g.translate(0,f*9);
    fill(g,dark,[-7,-19,0,-9,4,4,4,12,0,23,-1,4,-4,-10]);
    fill(g,p.i%2?jade:red,[-6,-19,2,-6,4,8,0,22,-1,-5]);
    fill(g,white,[-5,-17,2,0,2,10,0,19,0,-1]);
  }
  g.restore();
}});
X.reg(sid,{tier:3,cast:function(c){
  c.pose('back',.25,3);
  c.fx('asuraHalo',{x:c.cx,y:c.cy,dur:beats[4]});
  c.fx('sigil',{x:c.cx,y:c.cy,dur:1.1,r:21,c:red,c2:gold,sides:5,skip:2});
},beat:function(c,i,last){
  var x = c.cx, y = c.cy;
  c.fx('asuraEdge',{x:x,y:y,i:i,fin:last,dur:last ? .66 : .22});
  c.light(x,y,last?32:15,last?gold:i%2?jade:red,.55,last ? .38 : .14);
  if (!last) {
    if (i===0 || i===3) c.lunge().sfx('slash');
    if (i===4) c.pose('hop',.36,6);
    return;
  }
  c.fx('shock',{x:x,y:y,r:27,c:gold,w:2,dur:.36});
  c.spray(x,y,[gold,red,white],15,-pi/2,1.35,{spd:58,grav:140,life:.5,size:1.5});
  c.shake(.18).stop(.06).boom('quakeHit');
}});
})(DS);
