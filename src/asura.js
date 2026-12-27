// 고대신 김썬규 토벌. 추첨과 수령 자격은 레이드가 확인하고 여기는 해당 저장에 한 자루만 넣는다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var id = 'sword.asura', sid = 'asura_dance', key = 'raid:sun1227';
var trueId = 'sword.trueasura', trueSid = 'asura_true', trueKey = 'raid:sun1227true';
var beats = [.32,.48,.61,.72,.81,1.30];
// 앞의 다섯 칼은 매번 방어를 뺀 한 타의 40%씩 나눠 쓴다. 마지막 검은 한 번에 친다.
// tools/h_bladepower.js로 같은 공격·마공과 표적에서 직격 필살기들의 중앙값과 견준다.
var skill = D.SKILLS[sid] = {
  name:'아수라파천무', ult:true, weaponUlt:true, mp:0, tick:40, cd:0, rng:[1,3], tg:'enemy', fx:'slash', ic:'asura',
  beats:beats, eff:beats.map(function (_,i) { return i===5 ? {t:'dmg',m:1.93,b:i} : {t:'dmg',m:.60,hitShare:.40,b:i}; }).concat([{t:'gauge',v:-25,b:5}]),
  desc:'세 칸 안의 적 하나를 다섯 번 벤다. 검을 모아 한 번에 내려찍고 적의 행동 게이지를 25 깎는다.'
};
// 같은 여섯 박자를 쓴다. 마지막의 행동 게이지 감소는 피해 배율과 분리한다.
var trueSkill = D.SKILLS[trueSid] = Object.assign({},skill,{
  name:'真아수라파천무',rng:skill.rng.slice(),beats:beats.slice(),
  eff:skill.eff.map(function(e){return Object.assign({},e,e.t==='dmg'?{afterDef:1.5}:{});}),
  desc:'세 칸 안의 적 하나를 다섯 번 베고 내려친다. 여섯 번 모두 아수라파천무 피해의 1.5배. 마지막 한 칼로 행동 게이지를 25 깎는다.'
});
var sword = {n:'아수라파천검',pow:1.4,crit:.12,spd:.08,bound:true,x:{nobrk:1,ult:sid},from:key,
  lore:'한빛탑 위로 검은 구름이 걷히자 칼 다섯 자루가 땅에 꽂혔다. 여섯 번째는 이미 내 손에 있었다.'};
// 식별자로 찾아 입고 강화할 수 있지만 전설 뽑기·상점·드롭 목록을 만드는 열거에는 들어가지 않는다.
Object.defineProperty(D.UNIQ.sword,'asura',{value:sword,enumerable:false});
var trueSword = Object.assign({},sword,{n:'真아수라파천검',x:{nobrk:1,ult:trueSid},from:trueKey,
  lore:'불꽃이 사그라든 뒤에도 칼날에 푸른빛이 감겼다. 검을 한 번 휘두르자 갑천에 비친 달이 여섯 조각으로 갈라졌다.'});
Object.defineProperty(D.UNIQ.sword,'trueasura',{value:trueSword,enumerable:false});
function has(s,rare) { return !!(s && s.chars && D.legFound(s,rare===true?trueId:id)); }
function grant(s,rare) {
  if (!s || !s.chars || !s.gear || has(s) || has(s,true)) return false;
  var item=rare===true?trueId:id;
  var drop = D.lootPut(s,item,{at:'고대신 김썬규 토벌'});
  if (!drop || drop.sold) return false;
  s.lootGot[rare===true?trueKey:key] = 1;
  s.lock[item] = 1;
  return true;
}
// 서버가 원래 저장의 당첨을 확인한 뒤에만 호출한다. 도감의 발견 기록과 실물은 구분한다.
function owns(s,rare) { return D.legFound(s,rare?trueId:id) === 2; }
function restore(s) {
  if (!s || !s.chars || !s.gear || !s.sunClaimKey) return false;
  if (owns(s,true)) return true;
  var slots=[];
  function check(w,ch) {
    var g=w && D.gear(w);
    if (g && g.core===id) slots.push({w:w,ch:ch});
  }
  Object.keys(s.gear).forEach(function(w){ if(s.gear[w]>0)check(w,null); });
  D.charList(s).forEach(function(c){ check(c.w,c); });
  if (slots.length>1) return false;
  var slot=slots[0], old=slot&&slot.w, next=old&&trueId+old.slice(id.length);
  if (slot) {
    if (!D.gear(next) || (!slot.ch && s.gear[old]!==1)) return false;
    if (slot.ch) slot.ch.w=next;
    else { delete s.gear[old]; s.gear[next]=1; }
    if (s.gh && s.gh[old]) { s.gh[next]=s.gh[old]; delete s.gh[old]; }
    if (s.lock) delete s.lock[old];
  } else {
    next=trueId;
    var drop=D.lootPut(s,next,{at:'고대신 김썬규 토벌'});
    if (!drop || drop.sold) return false;
  }
  (s.lock||(s.lock={}))[next]=1;
  (s.lootGot||(s.lootGot={}))[trueKey]=1;
  delete s.lootGot[key];
  return true;
}
function info(s,rare) {
  var item=rare===true?trueSword:sword, move=rare===true?trueSkill:skill;
  var L = s && s.party && s.chars ? D.partyL(s) : 55, a = D.gearAt(D.gear(rare===true?trueId:id),L);
  return {name:item.n,skill:move.name,
    stats:'공격력 +'+a.pow+' · 치명타 +'+Math.round(a.crit*100)+'% · 행동 회복 +'+Math.round(a.spd*100)+'% (Lv'+L+' 검 병과 기준)',
    level:L,pow:a.pow,crit:a.crit,spd:a.spd,
    extra:'강화 실패 시 파괴되지 않음 · 판매 및 제물 불가',
    cost:'필살 게이지 100% · 마나 소모 없음',
    desc:move.desc};
}
// 장착 중에만 바꾼다. 개인 필살기와 초월 때 넘겨줄 기술은 저장에 그대로 남긴다.
function weaponUlt(w) {
  var g=w&&D.gear(w);
  return g&&g.fx&&g.fx.ult||null;
}
var cmd=D.cmdSpec;
D.cmdSpec=function(ch){
  var u=cmd.apply(this,arguments), k=ch && weaponUlt(ch.w);
  if(u && k && D.BAL.ult!==false) u.ult=k;
  return u;
};
D.asura = {weaponUlt:weaponUlt,id:id,sid:sid,trueId:trueId,trueSid:trueSid,grant:grant,has:has,owns:owns,restore:restore,info:info,preview:preview};

// 실전과 같은 기술 표·시계·연출. 공지에서도 열리므로 저장과 본편 시뮬레이션은 참조만 한다.
function preview(rare) {
  var U = D.ui, isTrue = rare===true, a = info(D.G.save,isTrue);
  var o = U.overlay('<div class="result asura-preview">'+U.navTitle('<h2>'+D.iconHtml('gear',isTrue?trueId:id,{size:32})+' '+a.name+'</h2>')+
    '<div class="asura-stats"><span>공격력<b>+'+a.pow+'</b></span><span>치명타<b>+'+Math.round(a.crit*100)+'%</b></span><span>행동 회복<b>+'+Math.round(a.spd*100)+'%</b></span></div>'+
    '<p class="asura-note">Lv'+a.level+' 검 병과 기준 · 다른 병과는 수치 절반<br>'+a.extra+'</p>'+
    '<canvas class="px" aria-label="'+a.skill+' 여섯 연속 공격 시연"></canvas>'+
    '<p class="asura-name"><b>'+a.skill+'</b> · '+a.cost+'</p><p>'+a.desc+'</p>'+
    '<div class="bagtrade"><button class="btn gold" data-replay>다시 보기</button><button class="btn" data-close>닫기</button></div></div>','center');
  var cv = o.querySelector('canvas'), frame = 0;
  function replay() {
    cancelAnimationFrame(frame);
    var r = D.skillSample('inf',null,isTrue?trueSid:sid), v = new D.View(cv), last = performance.now(), fired = false;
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
      v.k0 = v.kb = v.k = Math.min(v.W/176,v.H/146);
      v.cam.x = (176-v.W/v.k)/2; v.cam.y = (144-v.H/v.k)/2-9;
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

// 칼끝에서 자루까지 440. 작은 칸은 검폭과 날을 넓히고, 상세에서는 검은 해에 비치는 빛까지 그린다.
var steel,card,trueSteel,trueCard;
function forge(g,tiny){
  var ink='#090914',snow='#fff9ea',ruby='#ff4023';
  function cut(color,d,line,w){
    var path=new Path2D(d);
    if(line){g.strokeStyle=line;g.lineWidth=w||2;g.stroke(path);}
    g.fillStyle=color;g.fill(path);
  }
  function grad(a,b,c,d,list){
    var f=g.createLinearGradient(a,b,c,d);
    list.forEach(function(v,i){f.addColorStop(i/(list.length-1),v);});return f;
  }
  function circle(r,color){g.fillStyle=color;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();}
  var silver=grad(0,-21,10,20,['#777896','#fffdf1','#9db2d4','#495675','#101629','#bbe5ff']);
  var rim=grad(30,-8,230,34,['#9ba9d2','#f4fbff','#a6c9ee','#fffefb','#8095bf','#f0ffff','#afbddf']);
  var warm=grad(0,-24,0,24,['#855739','#ffdd95','#fffddd','#ae6c3a','#472635','#edba78']);
  var lava=grad(0,0,277,0,['#ffe3a1','#ff5533','#ac152d','#fc3926','#541034']);
  g.lineJoin='round';
  // 넓은 검면을 세 번 깎아 찬 날과 달아오른 홈 사이에 검은 등뼈를 남긴다.
  g.save();if(tiny)g.scale(1,1.38);
  cut(rim,'M0 -24L41 -24L57 -19L260 -13L326 0L253 16L70 22L49 27L0 23Z',ink,tiny?9:5);
  cut(ink,'M1 -18L39 -18L59 -14L257 -10L310 0L247 9L57 15L41 19L0 18Z');
  cut(grad(14,0,252,24,['#101126','#484967','#252940','#101526','#33314a','#161627']),
    'M4 -16L41 -16L58 -12L257 -9L304 0L110 2L30 9L9 6Z');
  cut(snow,'M43 -22L64 -18L264 -12L321 0L256 -9L68 -14Z');
  cut('#697a99','M9 23L46 26L73 20L251 14L319 1L249 10L70 16Z');
  cut('#edfaff','M52 25L70 19L248 13L316 2L253 16L69 22Z');
  cut('#8996bb','M47 -15L59 -13L78 -8L213 -8L70 -6Z');
  cut('#010411','M10 -9L95 -5L118 -2L276 0L117 4L57 10L22 7Z');
  cut(lava,'M7 -7L63 -4L81 0L115 -3L108 0L274 0L101 4L105 1L77 6L56 2L18 8Z');
  cut('#fff7b9','M7 0L65 -2L78 1L117 0L79 3L56 0Z');
  if(!tiny){
    cut('#ec4f36','M49 1L95 9L102 8L120 12L98 10L92 11Z M152 0L170 -5L176 -4L190 -9L176 -3L171 -4Z');
    cut('#ffffff88','M127 -17L159 -16L129 -11L94 -12Z M152 14L185 13L165 18L126 19Z');
    cut('#1b1d3a','M54 14L80 12L93 15L71 14L46 22Z M185 -16L190 -16L184 -12Z M238 13L231 12L241 9Z');
  }
  g.restore();
  // 자루의 감은 가죽과 끝쇠
  cut(silver,'M-114 0L-98 -14L-79 -10L-18 -10L-8 0L-18 11L-80 10L-98 14Z',ink,5);
  cut('#12101d','M-83 -8H-15V9H-83Z');
  for(var i=0;i<7;i++){
    g.save();g.translate(-82+9*i,0);
    cut('#352a40','M0 -8L10 -8L16 3L7 8Z');cut('#976454','M0 -8L3 -8L9 8L7 8Z');
    cut('#110e1c','M1 8L9 -6L14 -8L6 8Z');g.restore();
  }
  cut(warm,'M-92 -10L-81 -11L-77 0L-81 11L-92 10L-87 0Z M-28 -11H-15V11H-28L-23 0Z');
  cut(ink,'M-110 0L-97 -10L-88 0L-97 10Z');cut(ruby,'M-104 0L-96 -5L-93 0L-97 4Z');
  // 두 갈래로 접혀 칼날을 감싸는 흑철 코등이
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(1,side);
    cut(silver,'M-21 0L-25 -21Q-12 -46 43 -58L15 -32L47 -30L81 -10L36 -12L13 -4L-2 5Z',ink,5);
    cut(ink,'M-20 -5L-20 -21Q-3 -44 35 -54L-2 -20L34 -25L64 -13L33 -16L14 -8Z');
    cut(grad(0,-51,0,-14,['#fffceb','#b09072','#464464','#202137']),
        'M-19 -21Q-6 -41 29 -51L0 -34L-8 -21L34 -26L54 -17L34 -21L1 -13Z');
    cut(warm,'M-12 -21L-3 -35L34 -54L5 -32L-2 -21L42 -30L66 -16L41 -26Z');
    cut('#d92720','M-11 -20L-3 -29L-6 -22L27 -24Z');
    cut(ink,'M-21 -3L-3 -18L30 -19L53 -10L26 -9L14 0Z');
    cut(warm,'M-12 -6L-2 -16L27 -16L50 -11L25 -12L15 -5Z');
    g.restore();
  }
  cut(ink,'M5 0L36 -13L74 0L36 13Z');cut(warm,'M22 0L33 -10L72 0L34 9Z');
  cut(ink,'M22 0L34 -6L61 0L34 6Z');cut(ruby,'M31 0L36 -3L55 0L36 3Z');
  circle(23,ink);circle(20,warm);circle(17,ink);circle(14,ruby);circle(12,'#ffbc41');
  g.save();g.translate(2,1);circle(11,ink);g.restore();
  cut(snow,'M-18 -8L-11 -11L-9 -23L-8 -12L3 -12L-8 -9L-10 0L-11 -8Z');
}
// 푸른 불길 두 가닥을 서로 엇갈리게 감는다. 검 뒤와 앞을 따로 그려 날의 결을 남긴다.
// 상세·아이콘·실전의 칼날은 각각 한 번만 구워 쓰므로 매 프레임 광채를 다시 그리지 않는다.
function spiral(g,front,tiny){
  g.save();g.lineCap='round';
  if(!front){
    for(var j=0;j<4;j++)glow(g,35+j*76,0,tiny?97:76,j%2?'#5360ffbb':'#00f5f3ba');
    g.save();g.scale(1,tiny?1.6:1);
    for(var side=-1;side<=1;side+=2){
      g.scale(1,side);
      var plumes=new Path2D('M-64 0Q-27 -64 83 -54L50 -42Q113 -60 143 -48Q206 -27 279 -43L255 -33Q299 -36 341 0Q234 -11 140 -12Q32 -11 -64 0Z');
      var fire=g.createLinearGradient(0,-62,0,-13);
      fire.addColorStop(0,'#ab68ff54');fire.addColorStop(.38,'#495cf9cb');fire.addColorStop(.9,'#53ffffea');
      g.fillStyle=fire;g.fill(plumes);
      g.lineWidth=tiny?4:1;g.strokeStyle='#80eaffcc';g.stroke(plumes);
      g.scale(1,side);
    }
    g.restore();
  }
  // 두 면을 드나드는 꼬임은 반 바퀴마다 폭이 가늘어져 칼등 뒤로 사라진다.
  for(var i=0;i<6;i++){
    if((i%2===0)!==front)continue;
    g.save();g.translate(-33+i*60,0);g.scale(1,(i%2?-1:1)*(tiny?1.38:1)*(1.18-i*.087));
    var ribbon=new Path2D('M0 -42C26 -44 15 39 60 42C36 49 4 -33 0 -42Z');
    g.lineWidth=tiny?16:9;g.strokeStyle='#04e5ffa1';g.stroke(ribbon);
    g.lineWidth=tiny?6:2;g.strokeStyle='#90ffff';g.stroke(ribbon);
    g.fillStyle='#f2ffff';g.fill(ribbon);
    var tail=new Path2D('M-10 -40C24 -41 7 54 73 38');
    g.strokeStyle='#b5faff';g.lineWidth=tiny?3:1;g.stroke(tail);
    g.restore();
  }
  if(front){
    g.lineWidth=tiny?7:2.5;g.strokeStyle='#9cffff';g.beginPath();g.arc(0,0,18,0,Math.PI*2);g.stroke();
    for(var k=0;k<(tiny?5:16);k++){
      var x=k*157%312-12,y=(k%2?1:-1)*(38+k*7%17)*(tiny?1.29:1),r=tiny?9:2+k%4;
      glow(g,x,y,r*3,'#23f8ffe6');
      fill(g,'#ffffff',[x-r,y,x-1,y-1,x,y-r*1.5,x+1,y-1,x+r,y,x+1,y+1,x,y+r*1.5,x-1,y+1]);
    }
  }
  g.restore();
}
function make(w,h,x,y,r,s,wide,mode,rare){
  var cv=document.createElement('canvas');cv.width=w;cv.height=h;
  var g=cv.getContext('2d');
  g.translate(x,y);g.rotate(r);g.scale(s,s*wide);
  if(mode){
    var bg=g.createRadialGradient(0,0,5,0,0,mode===1?172:126);
    bg.addColorStop(0,'#ff9553');bg.addColorStop(.36,'#ce263569');bg.addColorStop(1,'#98172d00');
    g.fillStyle=bg;g.fillRect(-180,-180,520,360);
  }
  if(mode===2){
    g.lineWidth=1;g.strokeStyle='#ffad654d';
    [62,67].forEach(function(rad){g.beginPath();g.arc(0,0,rad,0,Math.PI*2);g.stroke();});
    for(var i=1;i<=56;i++){
      var tx=i*i*79%424-108,ty=(i*89)%131-65;
      g.fillStyle=i%4?'#f6704899':'#ffdda1';
      g.fillRect(tx,ty,i%4?1.6:4,1.1);
    }
  }
  if(rare)spiral(g,false,mode===1);
  forge(g,mode===1);
  if(mode===1){
    g.strokeStyle='#fff2da';g.lineWidth=9;g.beginPath();g.moveTo(-104,-2);g.lineTo(-24,-2);
    g.moveTo(42,-27);g.lineTo(252,-14);g.lineTo(310,0);g.stroke();
    g.fillStyle='#ff6a28';g.fillRect(40,-5,185,9);
    g.beginPath();g.arc(0,0,16,0,Math.PI*2);g.strokeStyle='#ffd28d';g.lineWidth=7;g.stroke();
  }
  if(rare)spiral(g,true,mode===1);
  return cv;
}
D.asura.icon=function(rare){return make(160,160,46,114,-Math.PI/4,.455,1.31,1,rare===true);};
D.asura.panel=function(rare){
  if(rare===true){
    if(!trueCard)trueCard=make(960,300,270,178,-.15,2,1,2,true).toDataURL();
    return '<img class="asura-steel" alt="" src="'+trueCard+'">';
  }
  if(!card)card=make(960,300,270,178,-.15,2,1,2).toDataURL();
  return '<img class="asura-steel" alt="" src="'+card+'">';
};
function blade(g,rare){
  if(rare&&!trueSteel)trueSteel=make(900,248,234,124,0,2,1,0,true);
  if(!rare&&!steel)steel=make(900,248,234,124,0,2,1,0);
  g.save();g.imageSmoothingEnabled=true;g.rotate(Math.PI/2);g.drawImage(rare?trueSteel:steel,-28.3,-5.5,28.55,11);g.restore();
}

// 표적을 향해 검을 하나씩 날리고 마지막 한 자루로 땅을 가른다.
var X = D.skfx;
if (!X) return;
var gold = '#ffbc4c', red = '#ff4349', white = '#fff9ce', pi = Math.PI;
function fill(g,color,pts) {
  g.fillStyle = color; g.beginPath(); g.moveTo(pts[0],pts[1]);
  for (var i=2;i<pts.length;i+=2) g.lineTo(pts[i],pts[i+1]);
  g.closePath(); g.fill();
}
var ember='#ff641c',rim='#ffce51',coal='#11091e';
function cap(n){return Math.max(0,Math.min(1,n));}
function simple(v){return v.lite||v.lowFx||v.fxK<1||v.calmN;}
function glow(g,x,y,r,color){
  var grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');
  g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
}
// 각 베기가 남긴 금을 따라 마지막 칼에만 지면이 들린다. 칸 판정은 계속 표적 하나다.
function fault(g,i,k,deep){
  var d=[.36,3.62,5.8,2.48,4.46,1.52,3.06,.01][i],s=1-(i%3)*.12;
  g.save();g.rotate(d);g.scale(s*k,1);
  fill(g,coal,[0,-4,16,-6,25,-3,29,-8,51,-4,32,-3,27,3,16,0,9,5,0,4]);
  fill(g,'#952532',[0,-3,15,-4,24,0,29,-6,46,-4,31,-4,26,2,14,-1,8,4,0,3]);
  fill(g,ember,[0,-2,15,-3,25,0,30,-5,44,-4,31,-4,25,1,14,-1,8,3,0,2]);
  fill(g,deep?white:rim,[0,0,14,-2.5,24,0,14,-1,9,1]);
  if(deep){
    fill(g,coal,[13,-3,18,-9,30,-14,20,-8,16,-2]);fill(g,rim,[14,-3,19,-9,25,-11,19,-8]);
    fill(g,coal,[22,0,36,6,45,5,33,8]);fill(g,ember,[24,0,35,6,32,6]);
  }
  g.restore();
}
function paint(key,layer,fn){
  X.kind(key,{L:layer,draw:function(g,p,f,time,V,x,y){
    g.save();
    try{fn(g,p,f,time,V,x,y);}finally{g.restore();}
  }});
}
// 阿 修 羅 破 天 舞. 기기 글꼴에 없는 글자도 같은 굵기로 보이도록 먹을 놓는 길을 직접 정했다.
// 각 획의 시작은 눌러 쓰고 끝은 들어 올린다. 복잡한 획은 한 번만 그려 둔다.
var script=[
  ['12,17 33,11 23,35 32,46 32,58 24,65 17,56','11,14 11,77 9,96','40,15 91,9','78,15 78,79 74,92 59,80','40,35 41,67','40,35 60,31 59,60','41,60 59,57'],
  ['26,7 18,28 3,52','17,35 17,79 15,94','32,27 32,76','58,6 49,23 38,37','52,19 82,14 65,34 39,51','48,26 71,38 95,42','67,45 56,53 42,58','77,55 60,67 39,74','87,65 73,78 53,88 30,94'],
  ['15,10 17,28','16,11 84,6 80,25','39,11 39,24','61,10 60,24','17,27 81,23','28,31 13,48 26,45','36,37 11,65 35,60','32,54 39,65','25,64 24,91','13,72 4,89','33,71 40,83','59,30 50,44 40,54','50,47 49,95','69,29 75,38','53,44 91,39','69,44 68,86','53,59 85,54','53,73 84,69','51,88 94,84'],
  ['6,21 41,15','27,20 18,43 2,64','14,48 14,83','16,47 34,42 33,71','15,73 33,70','49,29 48,55 42,76 31,94','48,29 91,21 83,36','67,6 65,48','49,51 83,45 74,65 61,80 43,93','52,55 68,72 83,82 97,86'],
  ['17,21 78,11','5,47 93,34','50,18 47,45 40,63 25,81 4,94','52,43 65,65 79,78 98,85'],
  ['28,5 19,17 6,28','20,17 85,11','26,19 26,49','42,18 42,48','59,16 59,47','76,15 74,44','9,36 92,28','5,53 95,45','27,52 10,71','23,62 46,58 36,74 21,86 7,93','17,70 28,78','52,62 91,56','60,61 55,77 95,71','76,51 76,94'],
  ['13,16 87,10','53,3 48,30','25,33 24,72','25,33 77,27 75,70','25,45 75,41','26,58 76,53','6,77 95,69','36,76 24,87 7,94','65,75 83,82 93,92']
],inks=[];
function letter(i){
  if(inks[i])return inks[i];
  var cv=document.createElement('canvas');cv.width=cv.height=256;
  var b=cv.getContext('2d');b.setTransform(2.12,-.04,-.17,2.12,31,23);
  var pen=new Path2D();
  script[i].forEach(function(s,j){
    var points=s.split(' ').map(function(a){return a.split(',').map(Number);});
    for(var k=1;k<points.length;k++){
      var from=points[k-1],to=points[k],dx=to[0]-from[0],dy=to[1]-from[1],l=Math.hypot(dx,dy);
      var size=[4.7,4,3.15,4.15,6.6,3.4,4.6][i],tip=k===points.length-1;
      var x=-dy/l*size,y=dx/l*size,r=tip&&l>19?.16:.71;
      pen.moveTo(from[0]+x,from[1]+y);pen.lineTo(from[0]-x-2,from[1]-y-2);
      pen.lineTo(to[0]-x*r+1,to[1]-y*r-1);pen.lineTo(to[0]+x*r,to[1]+y*r);
      pen.lineTo(from[0]+x*1.22+dx*.23,from[1]+y*1.22+dy*.23);pen.closePath();
      if(l>25){
        pen.moveTo(from[0]+x*1.6,from[1]+y*1.6);pen.lineTo(from[0]+x,from[1]+y);
        pen.lineTo(to[0]+x*.64,to[1]+y*.64);pen.closePath();
      }
    }
  });
  b.lineJoin='round';b.strokeStyle='#100712';b.lineWidth=6;b.stroke(pen);
  var f=b.createLinearGradient(0,15,20,99);
  f.addColorStop(0,'#ffffee');f.addColorStop(.57,'#ffe7aa');f.addColorStop(.86,'#ff914d');f.addColorStop(1,'#da2331');
  b.fillStyle=f;b.fill(pen);
  return inks[i]=cv;
}
paint('asuraScript',2,function(g,p,f,time,V){
  var a=p.track;
  if(a.cancel||!a.n||!V.W||!V.H||V.lite||V.lowFx||V.fxK<1)return;
  var tall=V.H>V.W,calm=V.calmN,w=V.W,h=V.H;
  var unit=Math.min(tall?42:34,(tall?h:w)/7,(tall?w:h)*.21);
  // 실전은 적이 없는 쪽 가장자리, 시연은 아래쪽 여백이다.
  if(a.right==null)a.right=(a.x*16+8-V.cam.x)*V.k<w*.5;
  var center=a.rare?3:2.5;
  if(a.rare)unit*=.86;
  var x=tall?(a.right?w-unit*.7:unit*.7):w*.5-center*unit,y=tall?h*.5-center*unit:h-unit*.68;
  g.globalAlpha=cap((1-f)*5);
  g.translate(x,y);g.imageSmoothingEnabled=true;
  if(a.rare){
    g.save();g.rotate(-.08);var half=unit*.43;
    g.fillStyle='#06394a';g.fillRect(-half,-half,2*half,2*half);
    g.lineWidth=1.4;g.strokeStyle='#71fff5';g.strokeRect(-half,-half,2*half,2*half);
    g.drawImage(letter(6),-half,-half,2*half,2*half);g.restore();
    g.translate(tall?0:unit,tall?unit:0);
  }
  for(var i=0;i<a.n;i++){
    var age=V.gclk-a.at[i],z=calm?1:cap(age*12),s=unit*(i===5?1.26:1.12)*(1+(1-z)*.29);
    g.save();g.translate(tall?0:i*unit,tall?i*unit:0);
    if(!calm)glow(g,0,0,s*.8,age<.16?'#ff361ada':'#4008219c');
    glow(g,0,0,s*.69,'#0d0713f2');
    if(z<1){
      g.save();g.rotate(-.4);g.beginPath();g.rect(-s,-s,s*(.45+z*1.55),2*s);g.clip();g.rotate(.4);
    }
    g.drawImage(letter(i),-s/2,-s/2,s,s);
    if(z<1){
      g.restore();g.rotate(-.4);g.translate(s*(z-.5),0);
      fill(g,white,[-s*.69,0,0,-s*.045,s*.7,0,0,s*.04]);
    }
    g.restore();
  }
});
paint('asuraRift',0,function(g,p,f,time,V,x,y){
  var a=p.track;if(a.cancel)return;
  var small=simple(V),t=a.end==null?0:cap((V.gclk-a.end)/.87);
  g.translate(a.x*16+8,a.y*16+13);
  g.globalAlpha*=cap(f*16)*cap((1-f)*8)*(1-t*t);
  if(!small)glow(g,0,0,118,'#060119f7');
  g.scale(1,.53);
  glow(g,0,0,small?37:67,small?'#1b0926ad':'#09031afb');
  if(!a.n)return;
  var finish=a.n===6;
  if(finish)glow(g,0,0,47,red);
  if(V.calmN)g.scale(.65,.65);
  for(var i=0;i<(finish?8:a.n);i++){
    var k=V.calmN?.86:finish?.7+.54*cap(t*6):.41+.28*cap((V.gclk-a.at[i])*5);
    fault(g,i,k,!small&&finish);
  }
});
function tongue(g,x,y,h,w,z){
  g.save();g.translate(x,y);g.scale(w,h);
  for(var j=0;j<3;j++){
    g.fillStyle=[red,ember,white][j];
    g.beginPath();g.moveTo(-1,0);
    g.bezierCurveTo(-1.9,-.42,.78+z,-.52,z,-1);
    g.bezierCurveTo(z+1.8,-.59,-.57,-.54,1,0);
    g.closePath();g.fill();g.scale(.64,.74);
  }
  g.restore();
}
// 하늘에 걸린 검 다섯이 표적을 한 번씩 관통한다. 마지막 검은 다섯 번째 타격을 확인하고 빼낸다.
paint('asuraEclipse',0,function(g,p,f,time,V){
  var a=p.track;if(a.cancel||simple(V))return;
  var done=a.end!=null,t=f*p.dur,fall=done?cap((V.gclk-a.end)/.65):0;
  var draw=a.n===5?cap((V.gclk-a.at[4])/(beats[5]-beats[4])):done?1:0;
  var r=cap(t/.29)*(15+a.n*.85+draw*5)*(1-cap((draw-.77)*4.35));
  g.translate(a.x*16+8,a.y*16+7);
  if(!done&&r>.1){
    g.save();g.translate(0,-27+draw*4);
    glow(g,0,0,r*1.85,a.rare?'#3b2cfef2':'#ef201ad9');
    g.fillStyle='#100822';g.beginPath();g.arc(0,0,r,0,pi*2);g.fill();
    g.strokeStyle=a.rare?'#a8fbff':rim;g.lineWidth=.9;g.stroke();
    g.rotate(t*.7);
    for(var i=0;i<5;i++){
      g.rotate(pi*.4);
      var lit=i<a.n;
      g.strokeStyle=lit?white:'#bf566f';g.lineWidth=lit?1.2:.48;
      g.beginPath();g.arc(0,0,r+2,.02,1.12);g.stroke();
      if(lit)fill(g,a.rare?'#6bfaff':gold,[r-2,0,r+4,-1.8,r+11,0,r+4,1.8]);
    }
    g.restore();
  }
  if(!done||fall>=1)return;
  // 충격파는 발밑에서만 퍼져 피해 숫자를 가리지 않는다.
  g.scale(1,.36);g.globalAlpha*=1-fall*fall;
  for(var j=0;j<(a.rare?3:2);j++){
    var q=cap(fall*1.45-j*.17),dist=6+(1-Math.pow(1-q,3))*(55-j*9);
    if(!q||q>=1)continue;
    g.save();g.rotate(j+fall*.4);g.lineWidth=(1-q)*4+.4;
    g.strokeStyle=j===2?'#8afbff':j?white:ember;
    for(var k=0;k<6;k++){
      g.rotate(pi/3);g.beginPath();g.arc(0,0,dist,.1,.95);g.stroke();
      fill(g,g.strokeStyle,[dist-3,0,dist,-2,dist+8*(1-q),0,dist,2]);
    }
    g.restore();
  }
});
paint('asuraHalo',1,function(g,p,f,time,V){
  var a=p.track;if(a.cancel||a.n===6)return;
  var small=simple(V),t=f*p.dur,u=cap(t*7);
  g.translate(a.x*16+8,a.y*16+5);g.globalAlpha*=u;
  if(!small){
    for(var i=0;i<5;i++){
      var age=i<a.n?V.gclk-a.at[i]:0;
      if(age>.12)continue;
      var angle=[-1.05,1.05,-.55,.55,0][i],swing=i<a.n?1:Math.pow(cap((t-beats[i]+.14)/.14),2);
      g.save();g.rotate(angle*(1+.18*(1-u)));
      var pos=(-30-(1-u)*12)*(1-swing)+swing*(10+age*147);
      g.translate(0,pos);g.globalAlpha*=1-cap(age/.12);
      if(swing>.01){
        fill(g,a.rare?'#7affffd0':'#ff8031ce',[-2,-4,0,-34-25*swing,2,-4,0,1]);
        fill(g,white,[-.45,0,0,-45,.45,0]);
      }
      g.scale(.74,.74);blade(g,a.rare);g.restore();
    }
  }
  if(a.n===5){
    var v=cap((V.gclk-a.at[4])/(beats[5]-beats[4]));
    var rise=V.calmN?0:Math.sin(pi*cap(v*1.22)*.5);
    var chop=V.calmN?0:Math.pow(cap((v-.68)/.32),3);
    g.translate(0,small?-13:-12-7*rise+26*chop);
    if(!small){
      var span=cap(v*3)*(1-chop);
      glow(g,0,-12,30,a.rare?'#438affbf':'#f633149a');
      // 검집처럼 맞물렸던 두 날개가 벌어졌다가 검끝으로 접힌다.
      for(var h=-1;h<=1;h+=2){
        g.save();g.scale(h,1);g.translate(0,-18);
        for(var j=0;j<(a.rare?5:3);j++){
          var w=span*(1-j*.11);
          g.save();g.rotate(j*.21-.32*rise);g.scale(w,w);
          fill(g,coal,[0,0,18,-6,44,-18,37,-5,17,2]);
          fill(g,a.rare?'#2384ee':red,[1,0,16,-5,43,-17,31,-6,15,1]);
          fill(g,a.rare?'#bcffff':white,[3,0,22,-8,43,-17,25,-8]);
          g.restore();
        }
        g.restore();
      }
    }
    g.scale(small?1:1.35+rise*.42,small?1.1:1.36+rise*.58);blade(g,a.rare);
  }
});
// 칼날이 지나간 면은 안쪽부터 식는다. 잔상은 다음 베기까지 짧게만 유지한다.
function crescent(g,w,l,col){
  g.fillStyle=col;g.beginPath();g.moveTo(-l,-w*1.4);
  g.bezierCurveTo(-l*.43,w*1.22,l*.58,w*.83,l,-w*1.3);
  g.quadraticCurveTo(l*.19,-w*.12,-l,-w*1.4);g.fill();
}
paint('asuraEdge',1,function(g,p,f,time,V,x,y){
  var small=simple(V),calm=V.calmN,i=p.i;
  g.translate(x,y);
  if(!p.fin){
    g.globalAlpha*=1-f*f;
    g.rotate([.72,-.89,.29,-.46,.06][i]);
    if(i%2)g.scale(-1,1);
    var len=calm?16:20+12*(1-f)*(i===4?1.6:1);
    if(!calm)g.translate((f-.33)*11,-4*f);
    if(!small){
      glow(g,0,0,24,'#ff3616c9');
      crescent(g,10,len+6,coal);crescent(g,8,len+5,'#b81534');
      g.save();g.translate(0,5);crescent(g,3,len,rim);g.restore();
    }
    crescent(g,6,len+1,ember);crescent(g,3.5,len,white);
    if(!small){
      g.translate(len*(2*cap(f*3)-1),-4);g.rotate(-.81);
      fill(g,white,[-2,0,0,-11,1,-1,9,0,0,1,0,10,-1,1,-7,0]);
    }
    return;
  }
  var wave=calm?.6:cap(f*4),fade=cap((1-f)*1.65);
  g.globalAlpha*=fade;
  g.translate(0,7);
  if(!small)glow(g,0,-10,54,'#ff4500c7');
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(!small){
      fill(g,'#78143a',[0,0,6,-46,3,-38,1,-79,-1,-63,-2,-4]);
      fill(g,white,[0,0,1,-66,2,-24,4,-42,2,-6]);
    }
    for(var j=0;j<(small?2:5);j++){
      var u=calm?.33:cap((f-j*.028)*1.26);if(u<=0||u>=1)continue;
      var h=(small?14:[28,48,23,39,14][j]+s*(j%3-1)*8)*Math.sin(pi*Math.sqrt(u));
      var d=7+wave*(4+j*(small?8:7));
      g.save();g.globalAlpha*=small?.8:.82-.09*j;
      g.translate(d,(j%2?1:-1)*4);
      g.rotate(calm?0:.16+.1*j-.42*u);
      tongue(g,0,0,h,small?3:4.5,calm?0:1.75*Math.sin(u*9+3*j+s));
      if(!small)tongue(g,3,-h*.16,h*.34,1.7,1+Math.sin(8*u+s));
      g.restore();
      if(!small){
        g.save();g.translate(d*1.22,-2-(15+4*j)*Math.sin(pi*u));g.rotate(s*(u*5+j));
        fill(g,coal,[-3,0,0,-3,4,-1,1,4]);fill(g,rim,[-3,0,0,-3,4,-1,0,-1]);g.restore();
      }
    }
    g.restore();
  }
  if(!small){
    for(var k=0;k<23;k++){
      var q=(f+k*.317)%1,z=Math.sin(5*k),d0=15+22*Math.cos(k*11);
      g.save();g.translate(z*(13+34*q),-q*(42+d0));
      g.globalAlpha*=1-q*q;g.rotate(z*.7);
      fill(g,k%3?rim:white,[-.8,0,0,-2-k%6,.7,0,0,1]);g.restore();
    }
  }
  g.scale(calm?.84:1.2,calm?.95:1.46+.24*(1-wave));blade(g,p.rare);
});
// 다섯 번의 베기가 푸른 검흔 하나씩을 남긴다. 여섯째 칼을 들어 올리면 검흔이
// 거꾸로 감겨 올라가고, 땅에 닿는 순간 두 갈래로 터지며 깃털처럼 흩어진다.
paint('asuraTide',1,function(g,p,f,time,V){
  var a=p.track;if(a.cancel||simple(V))return;
  var done=a.end!=null,u=done?cap((V.gclk-a.end)/.79):0;
  var fold=done?1:a.n===5?cap((V.gclk-a.at[4])/.35):0;
  var rise=Math.sin(pi*.5*fold),twist=f*1.8+rise*2.7;
  g.translate(a.x*16+8,a.y*16+5);
  g.globalAlpha*=cap(f*12)*(1-u*u)*cap((1-f)*7);
  g.globalCompositeOperation='lighter';
  if(!done){
    for(var j=0;j<5;j++){
      var touched=j<a.n,r=40-rise*32-4*j*(1-rise),spin=twist+j*pi*.4;
      g.save();g.translate(0,-34*rise);
      g.scale(1,.81-rise*.44);g.rotate(spin);
      g.strokeStyle=touched?'#58fcff':'#655cea';g.lineWidth=touched?1.1:.51;
      g.beginPath();g.arc(0,0,r,-.92,0);g.stroke();
      g.translate(r,0);
      if(touched){
        fill(g,'#adffff',[-2,-1,0,-11,2,0,0,4]);
        fill(g,'#7d72ff',[-1,-1,-6,-9,-2,-5,3,-9]);
      }else fill(g,'#89caff',[-1,0,0,-4,1,0,0,2]);
      g.restore();
    }
    if(rise>0)glow(g,0,-34*rise,19,'#3045ffc1');
    return;
  }
  var spread=1-Math.pow(1-cap(3*u),3);
  for(var hand=-1;hand<=1;hand+=2){
    g.save();g.scale(hand,1);
    for(var i=0;i<6;i++){
      var k=cap((u-i*.026)*1.22),h=Math.sin(pi*Math.sqrt(k));
      if(!h||k>=1)continue;
      g.save();
      g.translate(3+spread*(11+i*4),3-19*k+i);
      g.rotate(-1.09+i*.225-k*.53);g.scale(h,h*(1-i*.078));
      g.globalAlpha*=.9-k*.53;
      fill(g,'#513cff',[0,0,11,-6,28,-25,44,-42,35,-17,21,-6,14,-5]);
      fill(g,'#12b4ec',[0,0,11,-5,34,-27,42,-38,30,-13,18,-6]);
      fill(g,'#baffff',[6,-3,20,-11,42,-38,24,-12]);
      g.translate(34+9*k,-23-24*k);g.rotate(3*k+i);
      fill(g,'#baffff',[-1,0,0,-8,1,0,0,4]);
      g.restore();
    }
    g.restore();
  }
});
var swordFx=X.reg(sid,{tier:4,cast:function(c){
  c.pose('back',beats[0],3);
  var a=c.asura={x:c.cx,y:c.cy,n:0,at:[],rare:c.id===trueSid};
  if(!simple(c.V))c.fx('asuraEclipse',{x:a.x,y:a.y,track:a,dur:beats[5]+.68});
  if(a.rare&&!simple(c.V))c.fx('asuraTide',{x:a.x,y:a.y,track:a,dur:beats[5]+.94});
  c.fx('asuraRift',{x:a.x,y:a.y,track:a,dur:beats[5]+.94});
  if(!c.lite)c.fx('asuraScript',{x:a.x,y:a.y,track:a,dur:beats[5]+.94});
  c.fx('asuraHalo',{x:a.x,y:a.y,track:a,dur:beats[5]+.09});
},cancel:function(c){
  if(c.asura)c.asura.cancel=true;
},beat:function(c,i,last){
  var x=c.cx,y=c.cy,a=c.asura;
  if(a){a.x=x;a.y=y;a.n=i+1;a.at[i]=c.V.gclk;if(last)a.end=c.V.gclk;}
  c.fx('asuraEdge',{x:x,y:y,i:i,fin:last,rare:a&&a.rare,dur:last ? .84 : .21});
  if(!last){
    if(i===0||i===3)c.lunge().sfx('slash');
    if(i===4)c.pose('hop',beats[5]-beats[4],6);
    return;
  }
  if(!simple(c.V))c.spray(x,y,[gold,red,white],20,-pi/2,1.35,{spd:64,grav:140,life:.6,size:1.5});
  if(!simple(c.V))c.shake(.18).stop(.06);
  c.boom('quakeHit');
}});
X.reg(trueSid,{tier:4,cast:swordFx.cast,beat:swordFx.beat,cancel:swordFx.cancel});
})(DS);
