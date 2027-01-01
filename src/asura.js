// 고대신 김썬규 토벌. 추첨과 수령 자격은 레이드가 확인하고 여기는 해당 저장에 한 자루만 넣는다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var id = 'sword.asura', sid = 'asura_dance', key = 'raid:sun1227';
var trueId = 'sword.trueasura', trueSid = 'asura_true', trueKey = 'raid:sun1227true';
// 8.9.26 (주인의 말): 제 둘레 지름 11칸의 원. 땅이 용암으로 갈라진 뒤 같은 박자로 다섯 번 긋고, 기를 모았다가 두 배의 박자 뒤에 내려찍는다.
//   8.9.27 (주인의 말): 0.5초마다 한 번씩 베고, 1초 기를 모은 뒤 내려찍는다. 불기둥은 3초 동안 서 있다 (마지막 1초는 잦아든다).
//   타격은 예전처럼 여섯 번이고 글씨 여섯 자가 한 자씩 놓인다.
//   8.9.28 (주인의 말): 너무 느려 전체를 0.8배로 당겼다. 0.4초마다 한 번, 0.8초 기를 모으고, 불기둥은 2.4초 (마지막 0.8초는 잦아든다).
var beats = [.48,.88,1.28,1.68,2.08,2.88];
// 앞의 다섯 칼은 매번 방어를 뺀 한 타의 40%씩 나눠 쓴다. 마지막 검은 한 번에 친다.
// tools/h_bladepower.js로 같은 공격·마공과 표적에서 직격 필살기들의 중앙값과 견준다 (한 대상이 받는 합은 처음 그대로다).
var skill = D.SKILLS[sid] = {
  name:'아수라파천무', ult:true, weaponUlt:true, mp:0, tick:40, cd:0, tg:'self', area:'disc5', fx:'slash', ic:'asura',
  beats:beats, eff:beats.map(function (_,i) { return i===5 ? {t:'dmg',m:1.93,b:i} : {t:'dmg',m:.60,hitShare:.40,b:i}; }).concat([{t:'gauge',v:-25,b:5}]),
  desc:'내 둘레 지름 11칸의 땅을 용암으로 가르고, 그 안의 적을 모두 다섯 번 벤다. 기를 모았다가 내려찍으면 칸마다 불기둥이 솟고, 맞은 적의 행동 게이지를 25 깎는다.'
};
// 같은 여섯 박자를 쓴다. 마지막의 행동 게이지 감소는 피해 배율과 분리한다.
var trueSkill = D.SKILLS[trueSid] = Object.assign({},skill,{
  name:'真아수라파천무',beats:beats.slice(),
  eff:skill.eff.map(function(e){return Object.assign({},e,e.t==='dmg'?{afterDef:1.5}:{});}),
  desc:'내 둘레 지름 11칸의 땅을 푸른 용암으로 가르고, 그 안의 적을 모두 다섯 번 베고 내려찍는다. 여섯 번 모두 아수라파천무 피해의 1.5배. 맞은 적의 행동 게이지를 25 깎는다.'
});
var sword = {n:'아수라파천검',pow:1.4,crit:.12,spd:.08,bound:true,x:{nobrk:1,anycls:1,ult:sid},from:key,
  lore:'한빛탑 위로 검은 구름이 걷히자 칼 다섯 자루가 땅에 꽂혔다. 여섯 번째는 이미 내 손에 있었다.'};
// 식별자로 찾아 입고 강화할 수 있지만 전설 뽑기·상점·드롭 목록을 만드는 열거에는 들어가지 않는다.
Object.defineProperty(D.UNIQ.sword,'asura',{value:sword,enumerable:false});
var trueSword = Object.assign({},sword,{n:'真아수라파천검',x:{nobrk:1,anycls:1,ult:trueSid},from:trueKey,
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
    stats:'공격력 +'+a.pow+' · 치명타 +'+Math.round(a.crit*100)+'% · 행동 회복 +'+Math.round(a.spd*100)+'% (Lv'+L+' 기준 · 어느 병과든 같다)',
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
    '<p class="asura-note">Lv'+a.level+' 기준 · 어느 병과든 수치가 깎이지 않음<br>'+a.extra+'</p>'+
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
      if (r.sim.t < 6.1) frame = requestAnimationFrame(tick);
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

// 제 둘레의 땅을 용암으로 가르고 다섯 번 그은 뒤, 기를 모아 내려찍는 자리에 불기둥을 올린다.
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
// ── 8.9.26 용암의 땅과 다섯 획 ─────────────────────────────────────────────
// 붓은 sk2_gfx.js 의 것 (맨 뒤에 실리므로 그릴 때 찾는다). 보통 검은 붉은 용암, 真은 푸른 용암.
function KG(){return D.sk2&&D.sk2.G;}
var PYRE=2.4,WANE=.8;      // 불기둥이 서 있는 시간과 그 끝에서 잦아드는 시간 (초)
var FLAME={n:{a:'#ff3616',b:'#ff9a2a',c:'#ffe27a',dk:'#2a0a14'},r:{a:'#2b3cff',b:'#39b8ff',c:'#d8fbff',dk:'#0a1030'}};
var RAD=88,STROKE=[-.21,1.05,2.3,.42,1.68];      // 원의 반지름(5칸 반)과 다섯 획의 방향. 잇닿은 두 획이 크게 엇갈린다
function hs(i,k){var v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);}
// 내 진동: 내 맹주가 쓸 때만, 설정에서 끄지 않았을 때만 (아이폰의 브라우저는 진동을 주지 않는다)
function buzz(c,ms){
  if(!c.mine||!c.on||c.calm)return;
  var s=D.G&&D.G.save;if(s&&s.opt&&s.opt.hap===false)return;
  try{if(navigator.vibrate)navigator.vibrate(ms);}catch(x){}
}
// 갈라진 금: 가운데에서 가장자리로 뻗는 굵은 금 아홉과 곁가지. 한 번만 셈해 조각에 둔다 (단위 길이)
function cracks(){
  var out=[],i,j,an,r,pts,b;
  for(i=0;i<9;i++){
    an=(i+hs(i,1)*.6)/9*pi*2;pts=[[Math.cos(an)*.07,Math.sin(an)*.07]];
    for(j=1;j<=5;j++){an+=(hs(i*7+j,2)-.5)*.62;r=j/5*(.93+.07*hs(i,3));pts.push([Math.cos(an)*r,Math.sin(an)*r]);}
    out.push(pts);
    b=2+(i%2);an+=(i%2?1:-1)*(.7+.5*hs(i,4));
    out.push([pts[b],[pts[b][0]+Math.cos(an)*.2,pts[b][1]+Math.sin(an)*.2],[pts[b][0]+Math.cos(an+.4)*.36,pts[b][1]+Math.sin(an+.4)*.36]]);
  }
  return out;
}
function crackPath(g,C,grow){
  var i,j,P,n,seg,k;g.beginPath();
  for(i=0;i<C.length;i++){
    P=C[i];n=P.length-1;seg=grow*n*(i%2?1.25:1)-(i%2?.5:0);if(seg<=0)continue;
    g.moveTo(P[0][0]*RAD,P[0][1]*RAD);
    for(j=1;j<=n&&j-1<seg;j++){k=Math.min(1,seg-(j-1));g.lineTo((P[j-1][0]+(P[j][0]-P[j-1][0])*k)*RAD,(P[j-1][1]+(P[j][1]-P[j-1][1])*k)*RAD);}
  }
}
function crackInk(g,C,grow,pal,A,pulse){
  g.lineJoin='round';g.lineCap='round';
  g.strokeStyle=pal.a;g.globalAlpha=A*.5*pulse;g.lineWidth=8;crackPath(g,C,grow);g.stroke();
  g.strokeStyle=pal.b;g.globalAlpha=A*.95;g.lineWidth=3;crackPath(g,C,grow);g.stroke();
  g.strokeStyle=pal.c;g.globalAlpha=A*.85;g.lineWidth=.8;crackPath(g,C,grow);g.stroke();
}
// 작은 불혀 둘 (획 위에서 타는 불). 값이 싸야 한다: 획마다 여럿이 오래 탄다
function lick(g,x,y,w,h,t,k,pal){
  var j,hh,sw;
  for(j=0;j<2;j++){
    hh=h*(j?.62:1)*(.7+.3*Math.abs(Math.sin(t*(5+k%3)+k*1.9+j)));sw=Math.sin(t*6+k*2.3+j)*w*.5;
    g.fillStyle=j?pal.c:pal.b;g.beginPath();g.moveTo(x-w*(j?.55:1),y);g.quadraticCurveTo(x-w*.7+sw*.4,y-hh*.55,x+sw,y-hh);g.quadraticCurveTo(x+w*.7+sw*.4,y-hh*.55,x+w*(j?.55:1),y);g.fill();
  }
}
// 바닥: 먼저 땅이 갈라지고 틈에서 용암빛이 샌다. 그 위에 다섯 획이 타는 자국으로 남는다
paint('asuraField',0,function(g,p,f,time,V,x,y){
  var a=p.track,G=KG();if(!G||a.cancel)return;
  if(!p.geo)p.geo=cracks();
  var pal=FLAME[a.rare?'r':'n'],small=simple(V),t=f*p.dur,now=V.gclk,tm=V.calmN?0:time;
  var end=a.end!=null,u=end?cap((now-a.end-PYRE+WANE)/(WANE+.12)):0,ue=end?cap((now-a.end)/.9):0,hot=!end&&a.n>=5?cap((now-a.at[4])/.8):0;
  var grow=G.out(t/.5),pulse=.72+.28*Math.sin(tm*5.2),A,i,k;
  g.translate(x,y);g.globalAlpha*=cap(t*12)*(1-u*u);
  var R0=RAD*Math.max(.05,grow)*1.2,shade=g.createRadialGradient(0,0,0,0,0,R0);      // 식은 용암의 검은 땅: 가장자리로 갈수록 풀린다 (뚝 끊기지 않게)
  shade.addColorStop(0,'#0b0509d0');shade.addColorStop(.62,'#0b0509c4');shade.addColorStop(.82,'#0b050970');shade.addColorStop(1,'#0b050900');
  g.save();g.globalAlpha*=cap(t/.3);g.fillStyle=shade;g.fillRect(-R0,-R0,2*R0,2*R0);g.restore();
  G.glow(g,0,0,RAD*1.1*grow,pal.a,(.3+.3*hot)*pulse);                  // 밑에서 비치는 용암빛
  g.save();g.globalCompositeOperation='lighter';A=g.globalAlpha;
  if(grow<1){crackInk(g,p.geo,grow,pal,A,pulse);}
  else{      // 다 갈라진 뒤에는 한 번 구워 둔 그림을 쓴다 (매 장 다시 긋지 않는다)
    if(!p.baked){var cv=document.createElement('canvas'),S2=RAD+16;cv.width=cv.height=S2*4;var q=cv.getContext('2d');q.scale(2,2);q.translate(S2,S2);q.globalCompositeOperation='lighter';crackInk(q,p.geo,1,pal,1,1);p.baked=cv;p.bakedR=S2;}
    g.imageSmoothingEnabled=true;g.globalAlpha=A*(.78+.22*pulse);g.drawImage(p.baked,-p.bakedR,-p.bakedR,p.bakedR*2,p.bakedR*2);
    if(hot>0){g.globalAlpha=A*.8*hot;g.drawImage(p.baked,-p.bakedR,-p.bakedR,p.bakedR*2,p.bakedR*2);}
  }
  g.restore();
  if(!small)for(i=0;i<9;i++){var J=p.geo[i*2][2+(i%2)];G.glow(g,J[0]*RAD*grow,J[1]*RAD*grow,9+5*Math.sin(tm*3+i*2.1)+8*hot,pal.a,.55*grow);}      // 금이 만나는 곳의 용암 웅덩이
  G.ring(g,0,0,RAD*grow,pal.b,.55+.3*hot,{w:1.5+1.5*hot,sq:1});          // 범위의 테
  if(t<.55){                                                            // 갈라지는 순간: 가운데의 터짐과 튀는 돌
    k=t/.55;G.glow(g,0,0,RAD*(.25+.7*k),pal.c,(1-k)*.8);
    if(!small){G.debris(g,0,0,k,7,pal.dk,{n:11,r:RAD*.95,h:16,s:3.2,dark:'#000000aa'});G.sparks(g,0,0,k,4,pal.c,{n:16,r:RAD*.9,up:.5,len:7});}
  }
  for(i=0;i<Math.min(5,a.n);i++){                                       // 다섯 획의 타는 자국
    var age=now-a.at[i],ang=STROKE[i],c0=Math.cos(ang),s0=Math.sin(ang),L=RAD*.97,lit=end?1:.5+.5*Math.max(hot,1-cap(age*1.6)),m,q,n=small?3:9;
    g.save();g.strokeStyle=pal.dk;g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(-c0*L,-s0*L);g.lineTo(c0*L,s0*L);g.stroke();g.restore();
    G.streak(g,0,0,c0*L,s0*L,2.4+1.6*hot,pal.b,lit);G.streak(g,0,0,-c0*L,-s0*L,2.4+1.6*hot,pal.b,lit);
    if(age<.14)continue;
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.55+.35*lit;
    for(m=0;m<n;m++){q=((m+.5)/n*2-1)*L;lick(g,c0*q,s0*q,4.2,(10+8*hs(m,i))*(.6+.4*lit)*(1+hot*.7),tm,i*11+m,pal);}
    g.restore();
  }
  if(!small&&!end)G.embers(g,0,RAD*.7,RAD*2,RAD*1.5,tm,21,pal.b,12+Math.round(12*hot),.85);
  if(end&&ue<1){
    k=G.out(ue/.5);
    G.ring(g,0,0,RAD*(.15+1.3*k),pal.b,(1-ue)*(1-ue),{w:7*(1-ue)+1,sq:1});
    if(ue>.1)G.ring(g,0,0,RAD*(.1+1.15*G.out((ue-.1)/.5)),pal.c,(1-ue)*.7,{w:2.6,sq:1});
    if(ue<.16)G.glow(g,0,0,RAD*1.3,pal.c,(1-ue/.16)*.55);
  }
});
// 한 획: 원의 이 끝에서 저 끝까지 한 번에 긋는다. 붓끝처럼 굵게 눌러 시작해 가늘게 빠지고, 지나간 자리에 불이 인다
paint('asuraStroke',1,function(g,p,f,time,V,x,y){
  var G=KG();if(!G)return;
  var pal=FLAME[p.rare?'r':'n'],small=simple(V),ang=STROKE[p.i],c0=Math.cos(ang),s0=Math.sin(ang),dir=p.i%2?-1:1,L=RAD*.97;
  var head=G.out(f/.26),tail=G.out(Math.max(0,f-.3)/.7),al=f<.5?1:(1-f)/.5,n=18,i,q,w,px,py,nx=-s0,ny=c0,pass,A,bow;
  g.translate(x,y-3);
  if(head<=tail)return;
  g.save();g.globalCompositeOperation='lighter';A=g.globalAlpha;
  for(pass=0;pass<3;pass++){
    g.fillStyle=pass===2?white:pass?pal.b:pal.a;g.globalAlpha=A*al*(pass?1:.34);g.beginPath();
    for(i=0;i<=n;i++){q=tail+(head-tail)*i/n;bow=Math.sin(pi*q)*7*dir;w=(pass===0?15:pass===1?7.5:3.2)*Math.pow(Math.sin(pi*Math.min(1,(q-tail)/(head-tail)*.9+.1)),.55)*(1.25-.5*q);
      px=dir*(q*2-1)*L*c0+nx*bow;py=dir*(q*2-1)*L*s0+ny*bow;g[i?'lineTo':'moveTo'](px+nx*w,py+ny*w);}
    for(i=n;i>=0;i--){q=tail+(head-tail)*i/n;bow=Math.sin(pi*q)*7*dir;w=(pass===0?15:pass===1?7.5:3.2)*Math.pow(Math.sin(pi*Math.min(1,(q-tail)/(head-tail)*.9+.1)),.55)*(1.25-.5*q);
      px=dir*(q*2-1)*L*c0+nx*bow;py=dir*(q*2-1)*L*s0+ny*bow;g.lineTo(px-nx*w*.55,py-ny*w*.55);}
    g.fill();
  }
  g.restore();
  var hx=dir*(head*2-1)*L*c0+nx*Math.sin(pi*head)*7*dir,hy=dir*(head*2-1)*L*s0+ny*Math.sin(pi*head)*7*dir;
  if(f<.3){G.flare(g,hx,hy,15,pal.c,1,ang);if(!small)G.sparks(g,hx,hy,f/.3,9+p.i,pal.c,{n:9,r:22,up:.7,len:8});}
  if(!small&&f>.08&&f<.7){                                              // 지나간 자리에서 솟는 불
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=1-cap((f-.25)/.45);
    for(i=0;i<11;i++){q=(i+.5)/11;if(q>head)break;var k=cap((f-.08-q*.2)/.2);
      lick(g,dir*(q*2-1)*L*c0+nx*Math.sin(pi*q)*7*dir,dir*(q*2-1)*L*s0+ny*Math.sin(pi*q)*7*dir,5,(13+11*hs(i,p.i))*Math.sin(pi*Math.min(1,k)),V.calmN?0:time,i+p.i*5,pal);}
    g.restore();
  }
});
// 베인 자리들 (한 조각이 모두 그린다): 작은 섬광과 어긋난 칼금 하나씩. 마지막 한 방은 더 크다
paint('asuraNick',1,function(g,p,f,time,V,x,y){
  var G=KG();if(!G)return;
  var pal=FLAME[p.rare?'r':'n'],r=p.big?20:10,P=p.pts,j,ang,c0,s0,px,py,a=1-f;
  for(j=0;j<P.length;j++){
    px=x+P[j][0]*16;py=y+P[j][1]*16-9;ang=STROKE[p.i%5]+(j%2?.35:-.3);c0=Math.cos(ang)*r*1.2;s0=Math.sin(ang)*r*1.2;
    G.glow(g,px,py,r*(.8+f),pal.b,a*(p.big?.5:.7));
    if(p.big){G.ring(g,px,py+9,r*(.3+G.out(f)),pal.b,a*a,{w:2});if(f<.4)G.flare(g,px,py,r*(.6+f*.6),pal.c,(1-f/.4)*.8,.4);}
    if(f<.7)G.streak(g,px-c0,py-s0,px+c0,py+s0,p.big?2.4:1.5,pal.c,1-f/.7);
  }
});
// 기를 모은다: 갈라진 땅의 빛이 머리 위 칼끝으로 빨려 들고, 고리가 조여 온다
paint('asuraGather',1,function(g,p,f,time,V,x,y){
  var G=KG();if(!G)return;
  var pal=FLAME[p.rare?'r':'n'],q=G.io(f),small=simple(V),tipY=-24-6*q,tm=V.calmN?0:time;
  g.translate(x,y);
  G.ring(g,0,0,RAD*(1.02-.88*q),pal.b,.25+.5*q,{w:1.4+1.8*q,sq:1});
  if(!small){
    G.ring(g,0,0,RAD*(1.2-1.05*((f*2.2)%1)),pal.a,.3*(1-f),{w:1.2,sq:1,core:false});
    G.lines(g,0,tipY,10+RAD*.9*(1-q),24+RAD*1.0*(1-q),18,3,pal.c,.25+.6*q);
    G.embers(g,0,4,RAD*1.6,RAD*.9,tm*1.7,33,pal.c,14,.9);
  }
  G.orb(g,0,tipY,2.5+9.5*q,pal.b,.6+.4*q);
  if(f>.82)G.flare(g,0,tipY,16+46*(f-.82),white,(f-.82)/.18,.3);
});
// 내려꽂히는 큰 검 한 자루 (그림은 forge 의 칼)
paint('asuraFall',1,function(g,p,f,time,V,x,y){
  var G=KG(),t=f*p.dur,drop=cap(t/.09),fade=cap((1-f)*3.2),pal=FLAME[p.rare?'r':'n'];
  g.translate(x,y+8);g.globalAlpha*=fade;
  if(G){G.glow(g,0,-6,26+20*(1-cap(t/.3)),pal.b,.6*(1-cap(t/.5)));G.pool(g,0,0,28,pal.a,.8);}
  g.translate(0,-76*(1-drop)*(1-drop));
  g.scale(2.4,2.8+.5*(1-drop));blade(g,p.rare);
});
// 불기둥 한 줄기를 한 번 구워 둔다 (밑동 24,250 · 높이 246). 칸마다 다시 그리면 97칸이 너무 무겁다
function pyreSprite(pal,G){
  if(pal.spr)return pal.spr;
  var cv=document.createElement('canvas');cv.width=96;cv.height=512;
  var q=cv.getContext('2d');q.scale(2,2);
  G.pillar(q,24,250,18,238,pal.a,.55);G.pillar(q,24,250,11,246,pal.b,1);G.pillar(q,24,250,13,120,pal.b,.8);
  return pal.spr=cv;
}
// 불기둥: 가운데에서 바깥으로 차례로, 화면 위 끝을 넘도록 치솟는다. 기둥마다 불줄기 두 가닥이 휘감아 오른다.
//   한 칸 걸러 높은 기둥, 사이 칸은 낮은 불 (적이 선 칸은 늘 높은 기둥). 휘감는 불줄기는 모두 한 길로 모아 두 번만 긋는다
paint('asuraPyre',1,function(g,p,f,time,V,x,y){
  var G=KG();if(!G)return;
  var pal=FLAME[p.rare?'r':'n'],small=simple(V),t=f*p.dur,T=p.tiles,i,q,tt,k,fall,H,px,py,tm=V.calmN?0:time,spr=pyreSprite(pal,G),ws,A,tall,top=V.cam.y-24,j,yy,an,vis,on,s;
  var wane=cap((t-(p.dur-WANE))/WANE),helix=[];      // 마지막 1초: 모든 기둥이 함께 낮아지고 가늘어진다
  g.save();g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=true;A=g.globalAlpha;
  for(i=0;i<T.length;i++){
    q=T[i];tt=t-q[2];if(tt<0)continue;
    tall=q[3]||((q[0]+q[1])&1)===0;if(small&&!q[3]&&(i%3||!tall))continue;
    k=G.back(tt/.2);fall=wane*wane*(.6+.4*hs(i,8))+wane*.25;if(fall>=1)continue;
    px=x+q[0]*16;py=y+q[1]*16+5;
    H=(tall?Math.max(120,py-top):34+10*hs(i,5))*k*(1-.82*Math.min(1,fall*1.1))*(.96+.04*Math.sin(tm*21+i*1.7));
    ws=(q[3]?1.12:tall?.9:.7)*(1-.4*fall)*(1+.07*Math.sin(tm*15+i));
    g.globalAlpha=A*(1-fall*fall)*(q[3]?.8:tall?.4:.7);
    g.drawImage(spr,px-24*ws,py-H*1.016,48*ws,H*1.04);
    if(tall&&!small&&(q[3]||i%2===0))helix.push([px,py,H,i,q[3]?7.5:5.5,1-fall]);
  }
  if(helix.length){      // 휘감아 오르는 불줄기: 앞쪽으로 도는 반 바퀴만 그어 기둥을 감는 것처럼 보인다
    g.lineCap='round';g.lineJoin='round';
    for(var pass=0;pass<2;pass++){
      g.beginPath();
      for(i=0;i<helix.length;i++){
        q=helix[i];
        for(s=0;s<2;s++){
          on=false;
          for(j=0;j<=14;j++){
            yy=j/14*Math.min(q[2],260);an=yy*.085-tm*10+q[3]*1.3+s*pi;vis=Math.cos(an)>-.25;
            if(!vis){on=false;continue;}
            px=q[0]+Math.sin(an)*q[4]*(1.15-.35*yy/260);py=q[1]-yy;
            if(on)g.lineTo(px,py);else{g.moveTo(px,py);on=true;}
          }
        }
      }
      g.strokeStyle=pass?pal.c:pal.a;g.lineWidth=pass?1.1:3.2;g.globalAlpha=A*(pass?.95:.8)*(1-wane);g.stroke();
    }
  }
  g.restore();
  if(small)return;
  G.embers(g,x,y+RAD*.6,RAD*2,RAD*2.6,tm*3.2,57,pal.c,18,cap(t/.15)*(1-wane*.8));      // 위로 빨려 오르는 불티
  for(i=0;i<T.length;i++){      // 적이 선 칸의 덧그림: 밑동의 터짐과 튀는 불티
    q=T[i];tt=t-q[2];if(!q[3]||tt<0||tt>.5)continue;
    px=x+q[0]*16;py=y+q[1]*16+5;
    if(tt<.24)G.glow(g,px,py-10,10+12*(1-tt/.24),pal.c,.8*(1-tt/.24));
    G.sparks(g,px,py-20,tt/.5,i+11,pal.c,{n:7,r:24,up:1.5,grav:-10,len:7});
  }
});
// 원 둘레의 여섯 글자: 타격마다 한 자씩, 위에서 시계 방향으로 찍힌다. 화면 밖으로 나갈 자리는 화면 가장자리로 당긴다
paint('asuraGlyph',1,function(g,p,f,time,V,x,y){
  var a=p.track,G=KG();if(!G||a.cancel||!a.n)return;
  var pal=FLAME[a.rare?'r':'n'],small=simple(V),now=V.gclk,end=a.end!=null,u=end?cap((now-a.end-PYRE+WANE)/(WANE+.05)):0,size=27,i;
  var k=V.k||2,m=size*.62,x0=V.cam.x+m+4/k,x1=V.cam.x+V.W/k-m-4/k,y0=V.cam.y+m+84/k,y1=V.cam.y+V.H/k-m-150/k;
  if(x1<x0){x0=x1=(x0+x1)/2;}if(y1<y0){y0=y1=(y0+y1)/2;}
  for(i=0;i<Math.min(6,a.n);i++){
    var age=now-a.at[i],z=V.calmN?1:cap(age*8),th=-pi/2+i*pi/3,px=Math.max(x0,Math.min(x1,x+Math.cos(th)*(RAD+21))),py=Math.max(y0,Math.min(y1,y+Math.sin(th)*(RAD+21)));
    var s=size*(i===5?1.25:1)*(1+(1-z)*.8)*(1+.18*u),al=(1-u*u)*cap(age*14);
    g.save();g.translate(px,py);g.globalAlpha*=al;
    G.soft(g,0,0,s*.86,'#08030a',.85);
    G.glow(g,0,0,s*(.95+.35*(1-z)),pal.a,age<.3||end?.95:.5+.12*Math.sin((V.calmN?0:time)*4+i));
    g.imageSmoothingEnabled=true;g.rotate((i%2?.06:-.07)*(1+(1-z)));
    g.drawImage(letter(i),-s/2,-s/2,s,s);
    if(a.rare&&i===0){g.save();g.translate(-s*.62,-s*.5);g.rotate(-.1);g.drawImage(letter(6),-s*.27,-s*.27,s*.54,s*.54);g.restore();}
    g.restore();
    if(age<.3){G.ring(g,px,py,s*(.4+.9*G.out(age/.3)),pal.b,1-age/.3,{w:2,sq:1});if(!small)G.sparks(g,px,py,age/.3,i+17,pal.c,{n:7,r:17,up:.6,len:6});}
  }
});
var swordFx=X.reg(sid,{tier:4,cast:function(c){
  var rare=c.id===trueSid,a=c.asura={x:c.ux,y:c.uy,n:0,at:[],rare:rare},pal=FLAME[rare?'r':'n'];
  c.dim(beats[5]+PYRE).castPose(rare?'#39b8ff':ember).sfx('ready');
  c.fx('asuraField',{x:a.x,y:a.y,track:a,dur:beats[5]+PYRE+.2});
  c.fx('asuraGlyph',{x:a.x,y:a.y,track:a,dur:beats[5]+PYRE+.1});
  c.boom('quakeHit').light(a.x,a.y,44,pal.b,.6,.5);
  if(!simple(c.V))c.shake(.22);
  buzz(c,[30,40,30]);
  c.pose('back',beats[0],3);
},cancel:function(c){
  if(c.asura)c.asura.cancel=true;
},beat:function(c,i,last){
  var a=c.asura,x=c.ux,y=c.uy,rare=!!(a&&a.rare),pal=FLAME[rare?'r':'n'],now=c.V.gclk,gap=beats[5]-beats[4],pts=[];
  // 글씨 여섯 자는 여섯 번의 타격에 한 자씩 놓인다.
  if(a){a.n=i+1;a.at[i]=now;if(last)a.end=now;}
  c.hits(function(tx,ty){pts.push([tx-x,ty-y]);},16);
  if(!last){
    c.fx('asuraStroke',{x:x,y:y,i:i,rare:rare,dur:.5});
    if(pts.length)c.fx('asuraNick',{x:x,y:y,i:i,pts:pts,rare:rare,dur:.32});
    c.sfx(i%2?'swoosh':'slash').pose('spin',.2,3).light(x,y,44,pal.b,.5,.25);
    if(!simple(c.V))c.shake(.17).stop(.03);
    buzz(c,24);
    if(i===4)c.at(.07,function(c2){
      if(!a||a.cancel)return;
      c2.fx('asuraGather',{x:x,y:y,rare:rare,dur:gap-.07});
      c2.sfx('charge').pose('hop',gap-.07,8);
      buzz(c2,[12,80,12,80,12,80,12]);
    });
    return;
  }
  var hot={},tiles=[];
  pts.forEach(function(q){hot[Math.round(q[0])+','+Math.round(q[1])]=1;});
  (c.tiles||[]).forEach(function(t){
    var dx=t[0]-x,dy=t[1]-y,d=Math.sqrt(dx*dx+dy*dy);
    if(d>5.6||(!dx&&!dy))return;
    tiles.push([dx,dy,.03*d+.01*((dx*7+dy*13+70)%5),hot[Math.round(dx)+','+Math.round(dy)]?1:0]);
  });
  tiles.sort(function(p,q){return p[1]-q[1]||p[0]-q[0];});
  c.fx('asuraFall',{x:x,y:y,rare:rare,dur:.85});
  c.fx('asuraPyre',{x:x,y:y,tiles:tiles,rare:rare,dur:PYRE});
  if(pts.length)c.fx('asuraNick',{x:x,y:y,i:0,pts:pts,big:1,rare:rare,dur:.42});
  if(!simple(c.V))c.spray(x,y,[pal.b,pal.a,white],22,-pi/2,1.5,{spd:78,grav:150,life:.7,size:1.5});
  c.flash(white,.1).wash(pal.a,.1,.7).light(x,y,44,pal.c,.75,.5);
  if(!simple(c.V)){c.shake(.45).stop(.08);[.25,.5,.75,1,1.25,1.5].forEach(function(t,j){c.at(t,function(c2){c2.shake(.3-.03*j);});});}      // 불기둥이 타는 동안 땅이 계속 운다
  c.sfx('slam').boom('quakeHit');
  c.at(.75,function(c2){c2.boom('quakeHit');});
  buzz(c,[80,40,150,40,120,50,100,60,90,70,80,80,60]);
}});
X.reg(trueSid,{tier:4,cast:swordFx.cast,beat:swordFx.beat,cancel:swordFx.cancel});
})(DS);
