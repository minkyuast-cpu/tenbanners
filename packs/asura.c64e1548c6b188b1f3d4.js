
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var id = 'sword.asura', sid = 'asura_dance', key = 'raid:sun1227';
var trueId = 'sword.trueasura', trueSid = 'asura_true', trueKey = 'raid:sun1227true';




var beats = [.48,.88,1.28,1.68,2.08,2.88];


var skill = D.SKILLS[sid] = {
  name:'아수라파천무', ult:true, weaponUlt:true, mp:0, tick:40, cd:0, tg:'self', area:'disc5', fx:'slash', ic:'asura',
  beats:beats, eff:beats.map(function (_,i) { return i===5 ? {t:'dmg',m:1.93,b:i} : {t:'dmg',m:.60,hitShare:.40,b:i}; }).concat([{t:'gauge',v:-25,b:5}]),
  desc:'내 둘레 지름 11칸의 땅을 용암으로 가르고, 그 안의 적을 모두 다섯 번 벤다. 기를 모았다가 내려찍으면 칸마다 불기둥이 솟고, 맞은 적의 행동 게이지를 25 깎는다.'
};

var trueSkill = D.SKILLS[trueSid] = Object.assign({},skill,{
  name:'真아수라파천무',beats:beats.slice(),
  eff:skill.eff.map(function(e){return Object.assign({},e,e.t==='dmg'?{afterDef:1.5}:{});}),
  desc:'내 둘레 지름 11칸의 땅을 푸른 용암으로 가르고, 그 안의 적을 모두 다섯 번 베고 내려찍는다. 여섯 번 모두 아수라파천무 피해의 1.5배. 맞은 적의 행동 게이지를 25 깎는다.'
});
var sword = {n:'아수라파천검',pow:1.4,crit:.12,spd:.08,bound:true,x:{nobrk:1,anycls:1,ult:sid},from:key,
  lore:'한빛탑 위로 검은 구름이 걷히자 칼 다섯 자루가 땅에 꽂혔다. 여섯 번째는 이미 내 손에 있었다.'};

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

  cut(silver,'M-114 0L-98 -14L-79 -10L-18 -10L-8 0L-18 11L-80 10L-98 14Z',ink,5);
  cut('#12101d','M-83 -8H-15V9H-83Z');
  for(var i=0;i<7;i++){
    g.save();g.translate(-82+9*i,0);
    cut('#352a40','M0 -8L10 -8L16 3L7 8Z');cut('#976454','M0 -8L3 -8L9 8L7 8Z');
    cut('#110e1c','M1 8L9 -6L14 -8L6 8Z');g.restore();
  }
  cut(warm,'M-92 -10L-81 -11L-77 0L-81 11L-92 10L-87 0Z M-28 -11H-15V11H-28L-23 0Z');
  cut(ink,'M-110 0L-97 -10L-88 0L-97 10Z');cut(ruby,'M-104 0L-96 -5L-93 0L-97 4Z');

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


function KG(){return D.sk2&&D.sk2.G;}
var PYRE=2.4,WANE=.8;      // 불기둥이 서 있는 시간과 그 끝에서 잦아드는 시간 (초)
var FLAME={n:{a:'#ff3616',b:'#ff9a2a',c:'#ffe27a',dk:'#2a0a14'},r:{a:'#2b3cff',b:'#39b8ff',c:'#d8fbff',dk:'#0a1030'}};
var RAD=88,STROKE=[-.21,1.05,2.3,.42,1.68];      // 원의 반지름(5칸 반)과 다섯 획의 방향. 잇닿은 두 획이 크게 엇갈린다
function hs(i,k){var v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);}

function buzz(c,ms){
  if(!c.mine||!c.on||c.calm)return;
  var s=D.G&&D.G.save;if(s&&s.opt&&s.opt.hap===false)return;
  try{if(navigator.vibrate)navigator.vibrate(ms);}catch(x){}
}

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

function lick(g,x,y,w,h,t,k,pal){
  var j,hh,sw;
  for(j=0;j<2;j++){
    hh=h*(j?.62:1)*(.7+.3*Math.abs(Math.sin(t*(5+k%3)+k*1.9+j)));sw=Math.sin(t*6+k*2.3+j)*w*.5;
    g.fillStyle=j?pal.c:pal.b;g.beginPath();g.moveTo(x-w*(j?.55:1),y);g.quadraticCurveTo(x-w*.7+sw*.4,y-hh*.55,x+sw,y-hh);g.quadraticCurveTo(x+w*.7+sw*.4,y-hh*.55,x+w*(j?.55:1),y);g.fill();
  }
}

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

paint('asuraFall',1,function(g,p,f,time,V,x,y){
  var G=KG(),t=f*p.dur,drop=cap(t/.09),fade=cap((1-f)*3.2),pal=FLAME[p.rare?'r':'n'];
  g.translate(x,y+8);g.globalAlpha*=fade;
  if(G){G.glow(g,0,-6,26+20*(1-cap(t/.3)),pal.b,.6*(1-cap(t/.5)));G.pool(g,0,0,28,pal.a,.8);}
  g.translate(0,-76*(1-drop)*(1-drop));
  g.scale(2.4,2.8+.5*(1-drop));blade(g,p.rare);
});

function pyreSprite(pal,G){
  if(pal.spr)return pal.spr;
  var cv=document.createElement('canvas');cv.width=96;cv.height=512;
  var q=cv.getContext('2d');q.scale(2,2);
  G.pillar(q,24,250,18,238,pal.a,.55);G.pillar(q,24,250,11,246,pal.b,1);G.pillar(q,24,250,13,120,pal.b,.8);
  return pal.spr=cv;
}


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



var DS = globalThis.DS = globalThis.DS || {};
(function(D){
'use strict';
var tau=Math.PI*2,cos=Math.cos,sin=Math.sin,min=Math.min,max=Math.max;
var ink='#070811',night='#111221',iron='#32364b',shade='#431629',red='#961f39',flame='#ff4923';
var brass='#704336',amber='#b87944',gold='#e0b478',sun='#fff1ca',light='#fffee1';
function sat(x){return max(0,min(1,x));}
function rise(a,b,t){var k=sat((t-a)/(b-a));return k*k*(3-2*k);}
function seed(i){var x=sin(i*13.127+9.19)*33271.331;return x-Math.floor(x);}
function move(g,x,y,r){g.save();g.translate(x,y);if(r)g.rotate(r);}
function mirror(g,paint){
  for(var i=-1;i<=1;i+=2){g.save();g.scale(i,1);paint(i);g.restore();}
}
function path(g,col,p,outline,w){
  g.beginPath();g.moveTo(p[0],p[1]);
  for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  if(col)g.closePath();
  if(outline){g.strokeStyle=outline;g.lineWidth=w||2;g.stroke();}
  if(col){g.fillStyle=col;g.fill();}
}
function ring(g,x,y,r,c,w){
  if(r<=0)return;
  g.beginPath();g.arc(x,y,r,0,tau);
  if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke();}
  else {g.fillStyle=c;g.fill();}
}
function glow(g,x,y,r,c,v){
  if(r<=0||v<.01)return;
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,c);f.addColorStop(.42,c+'7a');f.addColorStop(1,c+'00');
  g.save();g.globalAlpha*=v;g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);g.restore();
}
function spark(g,x,y,r,c){
  path(g,c,[x-r,y,x-.15*r,y-.15*r,x,y-r*1.4,x+.15*r,y-.15*r,x+r,y,x+.15*r,y+.15*r,x,y+r*1.4,x-.15*r,y+.15*r]);
}

function plate(paint){
  var cv=document.createElement('canvas');cv.width=608;cv.height=512;
  var g=cv.getContext('2d');g.scale(4,4);g.translate(76,0);g.lineJoin='round';
  function p(c,a){path(g,c,a);}
  function b(c,a){path(g,c,a,ink,2.2);}
  function l(c,a,w){path(g,null,a,c,w||1);}
  function jewel(x,y,r){
    ring(g,x,y,r+1,ink);ring(g,x,y,r,gold);ring(g,x,y,r*.78,brass);
    ring(g,x,y,r*.59,red);ring(g,x,y,r*.36,flame);ring(g,x-r*.15,y-r*.18,r*.22,light);
  }
  paint(g,b,p,l,jewel);return cv;
}

function metal(g,x,y,a,b,stops){
  var f=g.createLinearGradient(x,y,a,b);
  stops.forEach(function(c,i){f.addColorStop(i/(stops.length-1),c);});return f;
}
function body(g,b,p,l,jewel){
  mirror(g,function(side){
    var shine=side<0?'#e4efff':'#a39ca9',cold=side<0?'#8a9dbd':'#5e607d';
    var steel=metal(g,16,79,30,86,['#0f101f',cold,'#32354d','#181728','#080a19','#373142']);
    var skirt=metal(g,4,73,29,86,['#0b0912','#272334','#393243','#16121e','#090913']);
    var trim=metal(g,10,44,46,56,['#8c5543','#fee1a1','#6d5042','#b98b53','#fff0c7']);

    b('#090913',[-1,50,32,43,40,76,46,104,56,121,44,117,47,124,19,120,-1,125]);
    p('#4a1729',[25,58,33,69,40,96,53,119,42,114,38,107,40,117,25,109]);
    p('#852438',[32,72,42,105,51,118,45,114,36,95]);
    b('#1e1b29',[5,92,23,85,27,111,33,117,32,124,10,124,6,112]);
    p(steel,[9,102,24,100,23,110,31,118,28,120,11,119]);
    l(cold,[13,115,22,112,28,115]);l(trim,[10,121,24,122,32,120],1.2);
    p(shine,[25,113,31,117,27,116]);p(ink,[20,104,26,105,22,110,16,115]);

    b('#0f101d',[18,44,38,42,45,57,43,74,34,84,25,78]);
    for(var j=0;j<4;j++){
      move(g,1.4*j,4.6*j);
      p(steel,[22,54,38,47,39,53,31,60,24,61]);
      l(cold,[24,61,32,59,39,53],.7);l(ink,[24,62,32,60,39,54],1);
      g.restore();
    }

    for(j=3;j>=0;j--){
      move(g,2.55*j,7*j,-.035*j);
      b(skirt,[3,73,18,67,27,79,19,89,6,91]);
      p('#52608055',[11,80,22,74,26,79,19,84,6,88]);
      l(j===3?trim:cold,[8,90,19,88,27,79],j===3?1.25:.8);
      l('#11101c',[11,86,18,84,24,78]);l(shine,[17,88,20,87,23,84],.6);
      ring(g,19,85,1,ink);ring(g,19,84.8,.53,gold);
      g.restore();
    }

    b(ink,[-1,40,25,45,23,60,17,76,0,86]);
    for(j=0;j<3;j++){
      move(g,0,-5*j);
      p(skirt,[-.5,67,20,60,18,69,0,78]);
      l(cold,[0,78,17.5,69,20,62],.85);l('#080714',[0,76,16,68,18,62],1);
      g.restore();
    }

    p(metal(g,0,38,10,65,[cold,'#242839','#151627','#080917','#3b3641']),[-.5,37,15,35,27,43,24,58,17,63,-.5,69]);
    p('#909db749',[1,47,17,41,24,46,21,49,2,56]);
    p('#080a17',[3,50,22,41,18,46]);
    l(trim,[0,67,14,61,21,55,25,43],1.3);
    l(cold,[4,64,15,57,18,51],.7);
    p(trim,[3,52,17,48,13,51,9,52,17,52,6,56]);

    b('#141421',[13,37,27,29,45,22,43,33,48,42,45,53,37,57,26,49]);
    for(j=2;j>=0;j--){
      move(g,2.25*j,j*5.4);
      b(steel,[14,37,24,32,36,31,43,42,39,51,28,46,22,46]);
      p('#111223',[22,40,34,35,42,43,39,50,31,44]);
      l(j===2?trim:cold,[23,45,30,45,39,50,43,43],1.25);
      l(shine,[32,46,39,50,40,47],.6);g.restore();
    }
    b(metal(g,20,28,32,46,[shine,cold,'#343c56','#161b2b','#090a13']),[11,39,22,31,34,29,46,20,43,34,48,43,40,41,35,46,24,42,19,48]);
    p('#090b19',[20,39,30,34,43,27,41,34,43,40,37,38,33,43,26,40]);
    p(trim,[13,39,23,31,34,29,46,20,41,28,33,32,24,33]);
    p('#485370',[16,39,25,34,33,33,25,37,19,45]);
    l(shine,[17,36,23,31.4,34,29.4,43,22.7],.83);
    l(trim,[23,42,27,39,33,42,39,34,43,29],1);
    p('#090912',[33,39,39,31,37,38]);l('#9f5537',[32,39,38,33],.8);
    for(j=0;j<3;j++){ring(g,24+j*4,43+j*.8,1.1,ink);ring(g,24+j*4,42.7+j*.8,.53,gold);}

    b('#211722',[-1,78,18,71,23,75,20,80,0,85]);
    l(trim,[0,79,18,72,22,75],1);l(brass,[5,83,19,78],.7);
    p(trim,[10,76,13,75,14,81,11,82]);
  });
  b('#190d1e',[-9,82,9,82,14,108,10,119,2,116,-5,126,-12,118]);
  p(metal(g,-10,81,12,115,['#c74d3d','#621627','#270f23','#771831','#340f27']),[-9,82,9,82,12,113,5,109,-4,123,-11,117]);
  p('#130e1f',[-3,82,4,84,6,110,0,119,3,110]);
  l('#b37c54',[-9,86,-10,114,-4,119,5,105,10,109,9,95],.74);
  b(iron,[-7,81,0,75,7,81,0,87]);l(gold,[-6,81,0,76,6,81,0,86,-6,81],1);

  ring(g,0,55,8,ink);ring(g,0,55,6.6,gold);ring(g,0,55,5.8,ink);
  for(var k=0;k<8;k++){move(g,0,55,tau*k/8);p(brass,[-1,6,0,9,1,6]);g.restore();}
}

function face(g,b,p,l,jewel){
  var ash='#484761',silk='#fcfcfd',silver='#aaa8c0',skin='#b67658',deep='#603237',lit='#d9a279';
  mirror(g,function(){
    b(ash,[11,18,21,19,25,41,34,52,26,51,29,60,21,57,20,69,12,55]);
    p(silver,[17,22,21,26,24,41,31,51,25,47,26,54,20,50]);
    l(silk,[23,39,27,46,32,51]);l(silver,[17,42,21,54,21,62]);
  });
  b(ash,[0,11,16,14,22,23,23,41,30,57,21,54,26,63,9,57,0,60,-14,58,-25,61,-21,52,-29,55,-23,40,-22,24,-15,14]);
  b(skin,[-17,24,16,24,16,44,11,51,3,56,-3,56,-12,50,-16,42]);
  p(lit,[-14,25,12,25,7,38,1,41,-1,48,-10,46,-15,39]);
  p(deep,[2,30,15,28,15,42,9,50,2,53,5,44,1,43]);
  p(skin,[3,34,11,36,2,38,0,43,-2,43]);
  mirror(g,function(s){

    b(ash,[3,17,15,13,22,22,21,40,25,51,18,47,19,55,13,51,12,43,15,32,9,27]);
    p(silver,[3,18,15,16,21,24,19,38,23,48,16,41,16,49,13,45,16,31]);
    p(s<0?silk:silver,[8,18,16,19,19,25,17,35,16,27,10,25,5,31]);
    l(silk,[16,18,20,25,19,35,22,44],1.5);
    l(sun,[21,30,22,42,26,51]);
    p(deep,[0,34,7,31,13,30,12,39,7,42,3,39]);
    p(ink,[1,34,12,30,12,36,7,39,2,38]);l(deep,[4,29,6,26,9,26]);
    p(silk,[1,34,6,30,13,29,9,32,4,35]);
    p(s===-1?skin:'#914238',[5,42,13,38,11,42,7,44]);
    l(deep,[12,38,7,40,4,39]);
    p(ash,[13,41,11,48,4,51,0,52,0,59,8,55,14,48]);
    p(silver,[12,44,10,50,4,53,6,53,2,57,9,54,13,48]);
    l(silk,[13,44,12,49,8,53]);

    b(brass,[6,22,10,14,19,5,19,17,15,23,11,25]);
    p(gold,[8,21,11,15,18,8,16,17,13,21]);
    p(sun,[9,20,12,14,17,9,13,16]);
    p(shade,[11,21,16,13,14,19]);p(flame,[12,20,15,15,13,20]);
  });
  l('#ffe6ac',[-3,43,0,41,0,37]);l(deep,[-3,43,1,44,3,43]);
  l(ink,[-6,48,0,47,6,48],1.3);l(lit,[-2,49,2,49]);
  l('#782835',[9,30,8,34]);l('#843530',[7,39,6,44]);l('#e28455',[8,39,7,43]);
  b(brass,[-18,19,0,16,18,19,16,24,6,24,0,29,-7,24,-17,24]);
  p(gold,[-17,19,0,18,17,19,15,21,5,21,0,26,-6,21,-16,21]);
  b(amber,[0,1,8,18,0,26,-8,18]);p(gold,[0,4,0,22,-6,17]);
  p(sun,[0,3,-1,14,-6,18]);p(ink,[0,9,5,18,0,24,-5,18]);
  p(red,[0,11,3,18,0,22,-3,18]);p(flame,[0,12,0,20,-2,17]);l(sun,[-1,17,0,14]);
}

function dragon(g,b,p,l,jewel){
  g.translate(0,22);
  b(brass,[-16,-1,-24,-19,-8,-8,-6,-20,3,-8,12,-3,18,3,25,6,26,11,21,14,16,13,12,18,-2,16,-12,9,-24,13,-17,4,-27,3]);
  p('#997042',[-20,-14,-5,-4,-4,-14,3,-5,16,4,6,2,-8,1]);l(sun,[-21,-15,-6,-6,-5,-15,3,-6],1.4);
  p(iron,[-23,-17,-15,-11,-8,-2,-14,-6]);
  p(metal(g,-8,-5,6,12,['#fff1b4','#ab6c36','#66412e','#b88352']),[-20,3,-5,-3,12,0,18,5,24,7,23,11,13,9,3,11,-4,7,-18,10,-10,4]);
  p(sun,[4,7,14,4,24,7,22,10,18,8,11,10]);l(sun,[13,4,23,7,24,8]);
  p(ink,[18,7,22,7,20,9]);p(ink,[-9,-1,8,3,4,7,-2,6]);
  p(red,[-6,1,5,4,0,6]);p(sun,[-3,3,4,4,1,5]);l(sun,[-10,-3,4,1],1.5);
  p(ink,[-4,7,11,11,22,11,15,15,6,14]);p(sun,[14,11,17,11,14,15,13,11,10,11,9,14,8,11]);
  l(gold,[-5,11,8,16,13,16]);l(sun,[-16,8,-6,4,-11,1]);
  p('#462a28',[-21,-13,-4,-2,-14,-5,-22,1,-7,-1,-14,1,-23,2,-16,-5]);
  p(gold,[-25,-17,-11,-8,-4,-2,-11,-6]);
  l('#402836',[6,4,10,2,14,3,17,6],1);
  p(amber,[10,2,16,-2,14,4,11,4]);p(sun,[10,2,16,-2,14,1]);
  p(ink,[-3,7,6,10,11,9,7,12]);l(gold,[-7,7,-2,11,7,15],.75);
}
function mantle(g,b,p,l){
  mirror(g,function(s){

    b('#160f21',[2,55,19,29,43,16,60,15,48,22,65,20,54,36,55,54,50,79,62,113,49,103,51,114,28,98]);
    p(metal(g,33,20,54,102,['#693031','#2e1a2a','#100f20','#361125','#6c1d2d']),[17,37,43,19,58,22,51,40,50,76,59,110,45,94,43,101,25,88]);
    l('#95573f',[21,32,38,21,56,16,42,24,58,22,49,36],1.3);
    p('#0b0b18',[27,41,52,25,44,39,51,36,41,57,52,86,38,74]);
    l('#914031',[41,58,51,86,48,66],1);l('#e5b269',[30,27,40,21,48,19],1);
    p('#170f20',[38,66,45,80,51,98,42,89,46,100,35,87]);
  });
  b('#37212c',[34,34,48,21,55,33,56,46,48,57,44,46]);
  for(var j=0;j<5;j++)l('#997147',[45,24+5*j,51,27+5*j,54,25+5*j],1.2);
}

function lance(g,b,p,l,jewel){
  b(brass,[-2,22,2,22,2,125,-2,125]);l(gold,[-1,26,-1,123],1.5);
  b(amber,[0,0,7,23,4,28,10,24,6,33,0,37,-6,33,-10,24,-4,28,-7,23]);
  p(sun,[0,2,0,31,-6,23]);p(shade,[0,7,4,22,0,29,-4,22]);p(flame,[0,11,0,26,-3,22]);
  l(gold,[-8,27,0,33,8,27],1.7);jewel(0,35,3);
  for(var i=0;i<2;i++)p(red,[0,36,4,42,8+i*3,55-i*5,1,50-i*5]);
}

function hand(g,b,p,l,jewel){
  b(iron,[-9,1,10,1,9,9,12,13,0,18,-12,13,-9,8]);
  p(night,[-7,4,8,4,8,10,11,12,0,15,-9,12]);l(gold,[-9,11,0,15,10,11],1.5);
  jewel(0,11,3);
  b(iron,[-10,-6,9,-7,10,0,5,7,-5,7,-11,1]);
  for(var i=0;i<4;i++){
    var x=9-i*5,y=-6+i*1.5;
    move(g,x,y,(2-i)*.24);
    b(iron,[-2,5,-3,-4,1,-9,2,-3,2,3,0,6]);
    p(amber,[-2,2,-2,-4,1,-8,0,-3,1,1]);l(sun,[-2,-2,1,-8]);
    l(ink,[-2,1,1,0]);l(gold,[-1,4,1,3]);g.restore();
  }
  b(amber,[-6,5,-12,0,-13,-7,-10,-12,-8,-5,-4,-1,0,1]);
  p(sun,[-12,-7,-10,-11,-10,-5,-6,-2,-11,-4]);l(brass,[-10,0,-6,3],2);
}

function wheel(g,b,p,l,jewel){
  g.translate(0,44);
  ring(g,0,0,37,'#100d1b');ring(g,0,0,37,ink,3);
  ring(g,0,0,36,amber,.75);ring(g,0,0,33,brass,1.4);
  ring(g,0,0,28,ink);ring(g,0,0,28,red,1);
  for(var i=0;i<24;i++){
    move(g,0,0,tau*i/24);
    if(i%3===0){
      b(brass,[-4,35,0,43,4,35,0,29]);p(sun,[-3,35,0,42,1,35,0,31]);ring(g,0,35,1.7,red);
    }else{
      l(gold,[-1,30,0,34,1,30]);p(amber,[-1,37,0,40,1,37]);
    }
    g.restore();
  }
}
var layers;
function art(){
  if(!layers)layers={mantle:plate(mantle),dragon:plate(dragon),lance:plate(lance),body:plate(body),head:plate(face),hand:plate(function(g,b,p,l,jewel){
    g.translate(0,24);hand(g,b,p,l,jewel);
  }),wheel:plate(wheel)};
  return layers;
}
function fire(g,x,y,r,t,color,calm){
  glow(g,x,y,r*2.6,color,.76);
  move(g,x,y);
  for(var i=0;i<6;i++){
    var u=calm?i/6:(t*1.6+i*.382)%1,d=(i%2?1:-1)*r*(.6+.21*sin(i+t*7)),a=r*(.3+u*2.2);
    path(g,i%2?color:amber,[d*.32,r*.58,d,-r*.1,d+sin(t*4+i)*r*.5,-a,d*.36,-a*.4]);
  }
  ring(g,0,0,r,color);ring(g,0,-.3*r,r*.73,amber);ring(g,0,0,r*.6,gold);
  ring(g,0,-.1*r,r*.37,light);g.restore();
}
function boss(g,x,y,h,t,o){
  if(h<=0)return;
  o=o||{};
  var calm=o.calm,a=art(),ph=o.phase||1,cast=sat(o.cast||0),hit=sat(o.hit||0),dead=sat(o.dead||0);
  if(dead>=1)return;
  var c=ph===1?flame:ph===2?'#ff2e30':'#ff1162',hot=ph===3?'#ff7292':gold;
  t=calm?0:t||0;
  var beat=calm?0:sin(3.4*t),breath=calm?0:Math.round(beat+cast*1.7);
  var s=h/128;
  move(g,x,y);g.scale(s,s);g.translate(0,-128);g.imageSmoothingEnabled=true;
  g.globalAlpha*=1-rise(.36,1,dead);
  if(!calm)g.translate(hit*sin(59*t)*2.5,dead*13);
  move(g,0,49);glow(g,0,0,64,c,.56+cast*.3);
  if(!calm&&dead){
    for(var i=0;i<17;i++){
      move(g,0,0,tau*i/17);
      path(g,i%2?light:c,[-2,12,0,dead*(85+seed(i)*49),2,13]);g.restore();
    }
  }

  if(ph>=2){
    move(g,0,0,-t*.47);
    for(i=0;i<16;i++){
      move(g,0,0,tau*(i+.5)/16);
      var v=47+min(10,3*ph+sin(i+t*3)*3);
      path(g,c,[-1.6,36,0,v,1.6,36]);path(g,gold,[-.6,36,0,v-3,.6,36]);g.restore();
    }
    g.restore();
  }
  g.rotate(t*(.23+ph*.08));g.scale(1.14,1.08);g.drawImage(a.wheel,-76,-44,152,128);g.restore();
  move(g,0,49,-t*.51);g.scale(1.2,1.13);
  for(i=0;i<7;i++){
    move(g,0,0,tau*i/7);
    path(g,i%2?hot:c,[0,29,10,28,19,22,11,29]);g.restore();
  }
  g.restore();

  mirror(g,function(side){
    var z=calm?0:sin(t*3.8+side)*3;
    path(g,shade,[34,53,49,56,53,79,66+z,104,51,94,53,101,36,85],ink,1.2);
    path(g,red,[45,63,53,83,62+z,100,55,94,49,82]);
  });
  var dy=-breath+Math.round(hit*2);
  g.drawImage(a.mantle,-76,dy,152,128);
  g.drawImage(a.body,-76,0,152,128);
  move(g,46,21+dy,.09-cast*.18);
  g.scale(.94,.91);
  g.drawImage(a.dragon,-76,-22,152,128);
  glow(g,1,4,8,c,.69+cast*.3);
  path(g,light,[-3,2,4,4,1,5]);
  if(cast>.1)fire(g,22,14,3+cast*5,t,c,calm);
  g.restore();
  move(g,0,2+dy);g.scale(.67,.73);
  g.drawImage(a.head,-76,0,152,128);
  mirror(g,function(){
    glow(g,7,36,5,c,.34+.29*cast);
    path(g,c,[3,36,11,34,9,37,6,37.5]);
    path(g,sun,[4,36,10,35,8,36.5]);
  });
  glow(g,0,17,8,c,.6);spark(g,0,17,1.5+cast,light);
  g.restore();
  glow(g,0,55,16,c,.39+.48*cast);ring(g,0,55,4.7,c,1);
  ring(g,.65,55,4.1,ink);spark(g,-3.7,52,1.8+cast*2+beat*.26,light);

  move(g,-43,74-4*cast,-.07-.03*cast);
  g.drawImage(a.lance,-76,-69,152,128);
  path(g,night,[-7,-4,-2,-7,5,-4,8,5,6,11,-5,10,-8,3],ink,1.4);
  for(i=0;i<4;i++){
    move(g,.4*Math.abs(i-1.4),-5+i*3.15,-.13+.07*i);
    path(g,i?iron:'#6d7291',[-7,0,-5,-2,1,-2,3,-1,3,1,0,2,-6,1.7],ink,1.3);
    path(g,'#9194b2',[-6,0,-5,-1.6,1,-1.6,3,-.6,-2,-.7]);
    path(g,gold,[-4,-1.6,-3,-1.6,-3,1,-4,1]);g.restore();
  }
  path(g,iron,[7,2,3,0,-1,-5,1,-8,6,-6,8,-2],ink,1.4);
  path(g,'#dbc5a8',[0,-5,1,-7,6,-5,7,-2,5,-4]);
  path(g,iron,[-6,7,0,9,8,6,6,12,0,14,-5,12],ink,1.5);
  path(g,gold,[-6,7,0,9,8,6,0,10]);
  glow(g,0,-50,10,c,.4+.5*cast);
  g.restore();
  move(g,36+7*cast,73-13*cast+beat,-.14+.24*cast);g.scale(.78,.78);
  g.drawImage(a.hand,-76,-24,152,128);
  var radius=6+cast*6;
  fire(g,0,-12,radius,t,c,calm);ring(g,0,-12,radius*.76,ink);
  ring(g,0,-12,radius*.81,sun,1);
  if(cast>.4)spark(g,-radius*.57,-12-radius*.57,9*cast,light);
  g.restore();
  if(!calm){
    for(i=0;i<10+ph*3;i++){
      v=(t*(.38+.3*seed(i+34))+seed(i))%1;
      g.fillStyle=i%3?hot:c;g.fillRect(Math.round((i%2?1:-1)*(25+seed(i)*32)+5*sin(v*8+i)),Math.round(115-94*v),1,1+Math.round(v*2));
    }
  }
  if(hit>0){
    glow(g,0,63,55,light,hit*(calm?.17:.66));
    if(!calm)spark(g,-6,65,16*hit,sun);
  }
  g.restore();
}

function backdrop(g,w,h){
  var f=g.createLinearGradient(0,0,0,h),x,y,i,j,a,b;
  f.addColorStop(0,'#07091f');f.addColorStop(.43,'#342254');f.addColorStop(.67,'#ae3755');
  f.addColorStop(.82,'#f77949');f.addColorStop(.83,'#331632');f.addColorStop(1,'#100e25');
  g.fillStyle=f;g.fillRect(0,0,w,h);
  for(i=0;i<145;i++){
    x=w*seed(i+10);y=h*.67*seed(i+851);
    g.fillStyle=i%4?'#ffeec88f':'#d7caffd9';g.fillRect(x,y,i%8?1:2,1);
  }
  for(i=0;i<3;i++){
    var col=['#652444','#42203e','#241735'][i];
    for(x=0;x<w;x+=3){
      y=h*(.61+i*.067+.055*cos(12*x/w+i*31)+.012*sin(x*.16+i)+seed(i*5+x)*.022);
      g.fillStyle=col;g.fillRect(x,y,3,.86*h-y);
    }
  }
  var k=D.scene6kit,base=h*.82;
  for(i=0;i<2;i++)for(j=0,x=0;x<w;j++){
    a=Math.ceil(4+10*seed(304*j+i));b=Math.floor(h*(.035+.107*seed(232*j+i))*(i?.66:1));
    g.fillStyle=i?'#14162b':'#392443';g.fillRect(x,base-b,a,b+2);
    for(y=base-b+3;y<base;y+=4)if(seed(Math.round(x*3+y)+i)>.5){
      g.fillStyle=seed(x+y)>.64?'#ffde9d':'#d48876';g.fillRect(x+2,y,1,1.5);
    }
    x+=a+1;
  }
  if(k){
    k.hanbit(g,w*.5,base,h*.49,{c:['#251636','#96627b','#ffde99'],win:'#fff9ce',beacon:flame});
    k.expo(g,w*.5,base+2,w*.91,{red:'#dc4834',blue:'#8366ab',lit:'#ffcd73'});
  }
  for(i=0;i<120;i++){
    x=seed(i*11)*w;y=(.84+.15*seed(i+508))*h;
    g.fillStyle=i%3?'#e469593b':'#f1ae6577';g.fillRect(x,y,2+seed(i+8)*10,1);
  }
}
var city,W,H;
function sky(g,w,h,t){
  if(w<=0||h<=0)return;
  if(!city||W!==w||H!==h){
    W=w;H=h;city=document.createElement('canvas');
    city.width=Math.ceil(w*1.5);city.height=Math.ceil(h*1.5);
    var a=city.getContext('2d');a.scale(city.width/w,city.height/h);backdrop(a,w,h);
  }
  g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
  g.drawImage(city,0,0,w,h);
  for(var i=0;i<13;i++){
    var b=sin(1.8*(t||0)+2.34*i);
    spark(g,seed(3*i+41)*w,seed(i+551)*h*.56,1.25+b*.72,i%2?sun:'#aeadff');
  }
  glow(g,w*.5,h*.33,18,flame,.52+.17*sin((t||0)*4));g.restore();
}
function eclipse(g,x,y,r,t,calm){
  var dark=calm?1:rise(0,2.35,t),i;
  move(g,x,y);
  glow(g,0,0,r*3.5,flame,.65);glow(g,0,0,r*1.64,amber,.92);
  for(i=0;i<23;i++){
    move(g,0,0,tau*i/23+(calm?0:t*.15));
    path(g,flame,[-r*.1,-r*.92,0,-r*(1.05+.29*seed(i)),r*.15,-r*.86]);g.restore();
  }
  ring(g,0,0,r+1.5,flame);ring(g,0,0,r,sun);
  g.save();g.beginPath();g.arc(0,0,r,0,tau);g.clip();
  ring(g,-2*r*(1-dark),0,r*.94,'#130b21');g.restore();
  if(dark>.94)ring(g,0,0,r*.99,gold,.8);
  spark(g,-r*.72,-r*.7,5+dark*6,light);
  g.restore();
}

function warning(g,w,h,t){
  var y=h*.78,dx=w/6,i,j;
  move(g,w*.5,y);
  for(i=-3;i<=3;i++)for(j=-1;j<=1;j++){
    var a=dx*(1+.08*j),q=(j*dx*.32),b=.26*dx;
    var tile=[(i-.48)*a,q,(i+.48)*a,q,(i+.48)*(a+dx*.075),q+b,(i-.48)*(a+dx*.075),q+b];
    path(g,(i===-1||i===2)?'#352442':'#951c32',tile,(i===-1||i===2)?'#947586':'#ff7361',1);
    if(i!==-1&&i!==2){
      g.save();g.globalAlpha*=.42+.16*sin(t*4);
      path(g,'#ff3937',tile);g.restore();
      path(g,amber,[i*a-5,q+b*.68,i*a,q+3,i*a+5,q+b*.68,i*a,q+b*.48]);
    }
  }
  g.restore();
}
function title(g,w,y,size,c,words){
  g.font='600 '+size+'px "TB Title B","TB Body B",sans-serif';
  g.textAlign='center';g.textBaseline='middle';
  g.lineJoin='round';g.lineWidth=3;g.strokeStyle=ink;g.strokeText(words,w/2,y,w-22);
  g.fillStyle=c;g.fillText(words,w/2,y,w-22);
}
function intro(g,w,h,t,calm){
  if(w<=0||h<=0)return;
  t=max(0,min(9,t||0));var cx=w*.5,clock=calm?0:t;
  var wake=calm?+(t>=3):rise(2.65,3.42,t),threat=calm?+(t>=6):rise(5.9,6.32,t);
  var len=min(h*.6,w*.69),q=min(h,w),r=min(h*.104,w*.136);
  g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
  sky(g,w,h,clock);
  if(wake<1){
    g.save();g.globalAlpha*=1-wake;
    eclipse(g,cx,h*.196,r,t,calm);
    if(t>=2&&!calm){
      var v=rise(2,2.64,t);
      path(g,gold,[cx-r*.13*v,h*.293,cx,h*(.293+.037*v),cx+r*.13*v,h*.293]);
      glow(g,cx,h*.33,q*.55,flame,v);spark(g,cx,h*.33,q*.34*v,light);
    }
    g.restore();
  }
  if(wake>0){
    g.save();g.globalAlpha*=wake;
    g.fillStyle='#12091fa1';g.fillRect(0,0,w,h);
    var yc=h*.41,cast=calm?.65:rise(4.3,7.5,t);
    glow(g,cx,yc,q*.69,'#c32538',.79);
    for(var i=0;i<24;i++){
      var u=calm?seed(i):(seed(i)+t*(.14+seed(i)*.18))%1;
      g.fillStyle=i%3?gold:flame;
      g.fillRect(seed(i+67)*w,h*(.91-u*.8),i%3?1:2,i%3?3:5);
    }
    if(threat){
      g.save();g.globalAlpha*=threat;warning(g,w,h,clock);g.restore();
    }
    boss(g,cx,yc+len*.53,len*(calm?1:1.22-.22*wake),clock,{phase:2,cast:cast,calm:calm});
    g.restore();
  }
  var f=g.createLinearGradient(0,h*.7,0,h*.94);
  f.addColorStop(0,'#09071600');f.addColorStop(1,'#090716');
  g.fillStyle=f;g.fillRect(0,h*.7,w,h*.3);
  if(!calm)g.globalAlpha*=1-.93*(rise(2.6,2.96,t)-rise(2.96,3.38,t)+rise(5.6,5.97,t)-rise(5.97,6.37,t));
  var idx=t<2.96?0:t<5.97?1:2,ym=.855*h,fs=Math.round(min(w*.043,17));
  var c=idx===2?'#ff9379':gold;
  title(g,w,ym,idx===0?fs+3:fs+8,c,['대전 한빛탑 · 밤 열 시','고대신 김썬규','붉은 칸을 피하세요'][idx]);
  title(g,w,ym+min(h*.085,37),fs,light,['탑 위에 검은 해가 떴다.','“내가 지킨 땅이다. 물러서라.”','바닥이 터지기 전에 직접 움직이세요.'][idx]);
  g.restore();
}
D.sunArt={boss:boss,sky:sky,intro:intro,eclipse:eclipse};
})(DS);


(function(D){
'use strict';
var R=D.sunRaid={}, midnight=Date.parse('2026-12-27T00:00:00+09:00'),day=86400000;
var first=midnight+22*3600000,lobby=1800000, intro=9000, length=1800000-intro;
var W=11,H=14,period=4800,offset=2000;
R.midnight=midnight;R.day=day;R.lobby=lobby;
R.retryMs=300000;R.maxTick=Math.floor((length-offset)/period);
R.hp=4250000;R.first=first;R.intro=intro;R.length=length;R.period=period;

R.boltBase=365207;      // 2026-12-27T13:11:22.535Z

R.maxHp=function(d){return d===0?R.hp:Math.round(R.hp*.15);};
R.bossLife=function(d,sum){
  var hit=d===0&&sum>=R.boltBase?Math.max(0,R.hp-Math.round(R.hp/20)-R.boltBase):0;
  return Math.max(0,R.maxHp(d)-sum-hit);
};

R.returnAt=function(d,due){return d===0&&due?first+intro:due;};
R.schedule=function(ms){
  var d=Math.max(0,Math.floor((ms-midnight)/day)),start=first+d*day,open=start-lobby,go=start+intro,end=go+length;
  return {d:d,start:start,open:open,go:go,end:end,mode:ms<open?'early':ms<start?'hall':ms<go?'intro':ms<end?'fight':'over'};
};
R.stats=function(h){

  var tier=Math.max(1,Math.min(11,h.tier||D.tierOfL(h.L||1)));
  var edge=Math.max(h.atk||1,h.mag||1),range=(h.rng||[1,1])[1];
  return {hp:Math.round(800+102*tier+Math.min(670,(h.hp||1)*.21)),
    power:Math.round(64+36*tier+Math.min(200,edge*.13)),radius:range>=3?8:range>=2?6:4,near:range<2};
};
var titles=['세 갈래 낙뢰','불타는 다리','비스듬한 섬광','검은 해의 눈','일식의 틈','되돌아온 불길'];


var route=[[5,5],[2,7],[7,6],[5,8],[8,5],[3,6]];
function stand(d,i){
  if(i<0)return {x:5,y:4};
  var v=route[i%6],flip=(d+Math.floor(i/6))%2;
  return {x:flip?10-v[0]:v[0],y:v[1]};
}
function stage(i){return i>=180?3:i>=66?2:1;}
function windup(i){return stage(i)===3?1780:stage(i)===2?2110:2500;}



function cue(i){
  var k=i%6,shift=(period-windup(i)-1080)/2;
  return offset+i*period+(k===4?shift:k===5?-shift:0);
}
function turn(t){
  if(t<offset)return -1;
  var i=Math.floor((t-offset)/period);
  return t<cue(i)?i-1:t>=cue(i+1)?i+1:i;
}
R.bossAt=function(d,t){
  var i=turn(t)+1,a=stand(d,i-1),b=stand(d,i);
  var end=cue(i),begin=i?cue(i-1)+windup(i-1)+520:0;
  var f=Math.max(0,Math.min(1,(t-begin)/(end-begin))),walk=f*f*(3-2*f);
  return {x:a.x+(b.x-a.x)*walk,y:a.y+(b.y-a.y)*walk,
    leap:i%6===5?(f>0&&f<1?Math.sin(Math.PI*f):0):0,
    stride:walk>0&&walk<1?Math.sin(walk*Math.PI*Math.max(1,Math.abs(b.x-a.x))):0};
};
R.inRange=function(u,b,r){
  return (u.x-b.x)*(u.x-b.x)+(u.y-b.y)*(u.y-b.y)<=r*r;
};
R.pattern=function(d,i){
  var k=i%6,phase=stage(i),o=stand(d,i),b=Math.floor(i/6)+d,mask=[],x,y;
  var across=b%2===1,shift=Math.floor(i/6);
  for(y=4;y<H;y++)for(x=0;x<W;x++){
    var dx=x-o.x,dy=y-o.y;

    var lane=across?Math.min(Math.abs(y-6),Math.abs(y-11)):Math.min(Math.abs(x-2),Math.abs(x-8));
    var red=k===0?(dx+15+shift)%5<phase+1:k===1?(dy+10+shift)%5<(phase===3?4:3):
      k===2?(dx+(o.x<5?dy:-dy)+24+shift)%6<phase+2:k===3?(dx*dx+dy*dy<(phase===3?15:10))===(b%2===0):
      k===4?lane>(phase===3?0:1):lane<=1;
    mask[y*W+x]=red;
  }
  var at=cue(i);
  return {i:i,phase:phase,k:k,across:across,name:titles[k],push:k===0||k===3?2:0,origin:o,mask:mask,at:at,hit:at+windup(i)};
};
R.hazard=function(d,elapsed){
  var i=turn(elapsed);
  var p=i<0||elapsed>=length?null:R.pattern(d,i);
  return p&&p.hit<length?p:null;
};
R.red=function(p,u){return !!p&&!!p.mask[u.x+W*u.y];};
R.inside=function(x,y){return x>=0&&x<W&&y>=4&&y<H;};

R.spawn=function(d,t,course){
  var rules=course||R,p=rules.hazard(d,t),b=rules.bossAt(d,t),best=Infinity,pos;
  for(var y=4;y<H;y++)for(var x=0;x<W;x++){
    var tile={x:x,y:y};
    if(p&&t<p.hit&&R.red(p,tile))continue;
    var score=Math.hypot(x-b.x,y-b.y-2);
    if(score<best){best=score;pos=tile;}
  }
  pos.tick=p?p.i-(t<p.hit?1:0):t<offset?-1:course?Math.floor((t-offset)/period):R.maxTick;
  return pos;
};
R.bounds=function(u,elapsed,combat){

  var i=Math.max(0,(u.tick==null?-1:u.tick)+1),events=[];
  while((u.course?u.course.cue(i):cue(i))<=elapsed){
    var p=(u.course||R).pattern(u.d,i++);if(elapsed<p.hit||p.hit>=length)break;
    u.tick=p.i;
    if(u.dead)continue;
    if(u.course&&combat)combat.advance(p.hit);
    if(u.dead)continue;
    if(u.course&&R.bell.broken(p,u)){
      u.focus=1;events.push({i:p.i,evade:true,break:true});continue;
    }
    if(p.freeze?u.slipped===p.i:R.red(p,u)){
      var hurt=u.course?320+55*p.phase+(p.breakable?120:0):460+48*p.phase+(p.k===4?130:0);
      if(combat)hurt=combat.hurt(hurt,p);
      else u.hp=Math.max(0,u.hp-hurt);
      u.dead=+!u.hp;u.focus=0;
      if(u.dead)u.fell=p.hit;

      var dx=(p.radial||p.k===3)?Math.sign(u.x-p.origin.x):0,dy=(p.radial||p.k===3)?Math.sign(u.y-p.origin.y):1;
      if(!dx&&!dy)dy=1;
      var beforeX=u.x,beforeY=u.y,dist=u.dead?0:p.push;
      u.x=Math.max(0,Math.min(W-1,u.x+dx*dist));
      u.y=Math.max(4,Math.min(H-1,u.y+dy*dist));
      var pushed=Math.max(Math.abs(u.x-beforeX),Math.abs(u.y-beforeY));
      if(pushed&&combat)combat.sim.cutChannel(combat.me);
      events.push({i:p.i,hurt:hurt,push:pushed});
    }else if(u.dodge===p.i||p.safe&&p.safe.length||p.freeze){
      if(p.safe&&p.safe.length&&combat){
        u.chime={i:p.i,side:u.x<5?0:1};
        var me=combat.me;
        me.mp=Math.min(me.mmp,me.mp+Math.ceil(me.mmp*.16));
      }
      if(combat)combat.advance(p.hit);
      u.focus=1;events.push({i:p.i,evade:true});
    }
  }
  return events;
};
R.contrib=function(rows,d){
  var unique=Object.create(null),arr=[],sum=0;
  rows.forEach(function(r){
    if(r.d!==d||!r.hero||!(r.dmg>0)||!r.id||!Number.isFinite(r.dmg)||r.dmg>R.maxHp(d))return;
    if(!unique[r.id]||unique[r.id].dmg<r.dmg)unique[r.id]=r;
  });
  Object.keys(unique).sort().forEach(function(k){arr.push(unique[k]);sum+=unique[k].dmg;});
  return {list:arr,sum:sum};
};

R.draw=function(rows,d,bell){
  var a=R.contrib(rows,d);
  if(bell){
    var late=a.list.reduce(function(n,r){return n+(r.late||0);},0);
    if(d<R.bell.day||R.bell.life(R.maxHp(d),a.sum,late)>0)return null;
    a.bell=true;a.day=d;
  }else if(R.bossLife(d,a.sum)>0)return null;

  var go=first+d*day+intro,cut=go+length,seen=Object.create(null);
  a.list.forEach(function(r){
    seen[r.id]=1;
    if(r.stop)cut=Math.min(cut,r.stop);
  });
  var tickets=a.list.filter(function(r){return !r.offDraw;}),pool=0;
  rows.forEach(function(r){
    if(r.d===d&&r.hero&&r.id&&!seen[r.id]&&r.dmg===0&&r.at>=go&&r.joined<=cut){
      seen[r.id]=1;a.list.push(r);
    }
  });
  tickets.forEach(function(r){pool+=r.dmg;});
  if(!pool){a.parts=[];a.winner=null;return a;}
  var seed=(0x7463a8b1+d)>>>0;
  tickets.forEach(function(r){
    var s=r.id+'|'+r.dmg+'|'+r.joined+';';
    for(var i=0;i<s.length;i++){seed=Math.imul(seed^s.charCodeAt(i),16777619)>>>0;}
  });
  seed=Math.imul(seed^(seed>>>16),0x7feb352d)>>>0;
  seed=Math.imul(seed^(seed>>>15),0x846ca68b)>>>0;
  var point=(seed^(seed>>>16))>>>0,ticket=Math.floor(point/4294967296*pool),from=0;
  a.parts=tickets.map(function(r,i){
    var l=from;from+=r.dmg;
    if(ticket>=l&&ticket<from){a.winner=r;a.index=i;a.target=(l+r.dmg/2)/pool;}
    return {row:r,start:l/pool,end:from/pool};
  });
  var settled=d===0&&a.list.some(function(r){return !!r.settled;});
  if(settled){

    if(!tickets.some(function(r){return r.settled===1;})||a.list.some(function(r){return r.claimed&&r.settled!==1;})){
      a.unconfirmed=true;a.winner=null;a.parts=[];return a;
    }
  }
  tickets.some(function(r,i){
    if(settled?r.settled!==1:!r.claimed)return false;
    a.index=i;a.winner=r;a.target=(a.parts[i].start+a.parts[i].end)/2;return true;
  });
  return a;
};
R.cleared=function(rows,bell){
  var days=Object.create(null);
  for(var i=0;i<rows.length;i++)days[rows[i].d]=1;
  var ds=Object.keys(days).map(Number).sort(function(a,b){return a-b;});
  for(i=0;i<ds.length;i++){var result=R.draw(rows,ds[i],bell);if(result){result.day=ds[i];return result;}}
  return null;
};
})(DS);


(function(D){
'use strict';
var R=D.sunRaid,B=R.bell={},period=R.period;
B.day=(Date.parse('2027-01-01T22:00:00+09:00')-R.first)/R.day;
B.schedule=function(ms){
  var s=R.schedule(Math.max(ms,R.first+B.day*R.day-R.lobby-1));
  s.bell=true;return s;
};

var moves=[
  ['눈길 돌진','옆길로 피하세요',2600,2],
  ['첫 종소리','바깥으로 나가세요',2450,2],
  ['돌아오는 울림','가까이 붙으세요',2900],
  ['두 뿔 사이','두 줄 사이로 피하세요',2250],
  ['등불 지키기','푸른 등불로 가세요',3100],
  ['쌍둥이 운석','등불에서 나오세요',1900,1],
  ['얼음 강','강을 건너세요',2400],
  ['얼음 숨','멈추세요 · 공격은 할 수 있어요',2600],
  ['붉은 매듭','지금 맞히거나 옆으로 피하세요',3000,2],
  ['몰아치는 눈','틈으로 빠지세요',2100],
  ['밀려오는 눈','한 줄 옆으로 가세요',1850,1],
  ['별이 지는 밤','푸른 등불로 가세요',2630],
  ['달을 물다','옆으로 피하세요',2260,2],
  ['발톱 자국','빗금에서 나오세요',1850],
  ['엇갈린 발톱','반대쪽 빗금을 피하세요',1780],
  ['달의 추락','발밑에서 멀어지세요',2090,2]
];
var path=[[5,5],[5,7],[5,7],[3,6],[5,6],[5,6],[7,6],[7,6],[5,7],[3,6],[7,6],[5,6],[3,5],[7,8],[7,8],[5,7]];

B.life=function(max,sum,late){return Math.max(0,max-sum,Math.round(max*.15)-late);};
function course(n){
  var C={reveal:3*n*period},cache=[];
  C.phase=function(t){return 1+Math.min(3,Math.max(0,Math.floor(t/(n*period))));};
  C.name=function(t){return t<C.reveal?'첫눈의 산양':'달을 삼킨 늑대';};
  function cue(i){
    var m=move(i);
    return 2000+i*period+(m===13?930:m===14?-1080:0);
  }
  C.cue=cue;
  function turn(t){
    if(t<2000)return -1;
    var i=Math.floor((t-2000)/period);
    return t<cue(i)?i-1:t>=cue(i+1)?i+1:i;
  }
  var hunt=[12,13,14,15,8,4,5,12,1,2,13,14,6,7,12,15];
  function move(i){
    var phase=C.phase(i*period);
    if(phase<4)return 4*(phase-1)+i%4;

    return hunt[(i-3*n)%hunt.length];
  }
  function stand(d,i){
    if(i<0)return {x:5,y:5};
    var pos=path[move(i)],flip=(d+Math.floor(i/4))%2===0;
    return {x:flip?10-pos[0]:pos[0],y:pos[1]};
  }
  C.bossAt=function(d,t){
    var i=turn(t)+1,a=stand(d,i-1),b=stand(d,i);
    var from=i?cue(i-1)+moves[move(i-1)][2]+360:0;
    var f=Math.min(1,Math.max(0,(t-from)/(cue(i)-from))),k=f*f*(3-2*f);
    return {x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,leap:i&&move(i-1)===12?Math.sin(Math.PI*f)*.72:0,
      stride:a.x===b.x&&a.y===b.y?0:Math.sin(k*Math.PI*4)};
  };
  C.pattern=function(d,i){
    if(cache[i]&&cache[i].day===d)return cache[i];
    var m=move(i),v=moves[m],origin=stand(d,i),phase=C.phase(i*period),mirror=(d+Math.floor(i/4))%2;
    var mask=[],safe=[],at=cue(i),shift=(d+Math.floor(i/4))%3;
    for(var y=4;y<=13;y++)for(var x=0;x<=10;x++){
      var a=mirror?x:10-x,dx=x-origin.x,dy=y-origin.y,r=dx*dx+dy*dy;
      var light=Math.min(Math.max(Math.abs(a-2),Math.abs(y-7)),Math.max(Math.abs(a-8),Math.abs(y-10)))<=1;
      var bridge=(y+shift)%5<2,red;
      switch(m){
        case 0:red=Math.abs(dx)<=1||a===1;break;
        case 1:red=r<=10;break;
        case 2:red=r>10;break;
        case 3:red=Math.abs(a-5-Math.floor((y-4)/3))<=1||Math.abs(a-5+Math.floor((y-4)/3))<=1;break;
        case 4:case 11:red=!light;if(!red)safe.push({x:x,y:y});break;
        case 5:red=light;break;
        case 6:red=!bridge;break;
        case 7:red=false;break;
        case 8:red=Math.abs(dx)<4;break;
        case 9:case 10:red=(a+shift+(m===10?1:0))%4!==0;break;
        case 12:red=Math.abs(a-3-Math.floor((y-5)*.65))<=1;break;
        case 13:red=(a+y+shift)%5<3;break;
        case 14:red=(10-a+y+shift)%5<3;break;
        case 15:red=r<=13||y>=12;break;
      }
      mask[11*y+x]=red;
    }

    var rocks=[];
    if(m===5)rocks=[{x:mirror?2:8,y:7},{x:mirror?8:2,y:10}];
    if(m===11)rocks=[{x:0,y:10},{x:5,y:5},{x:10,y:6},{x:3,y:12},{x:6,y:9}];
    if(m===15)rocks=[{x:1,y:12},{x:9,y:12},{x:5,y:9}];
    return cache[i]={rocks:rocks,day:d,i:i,phase:phase,k:6+m,move:m,name:v[0],tip:v[1],at:at,hit:at+v[2],
      push:v[3]||0,radial:m===1||m===15,origin:origin,mask:mask,safe:safe,breakable:m===8,freeze:m===7};
  };
  C.hazard=function(d,t){
    if(t<2000||t>=R.length)return null;
    var p=C.pattern(d,turn(t));
    return p.hit>=R.length||p.phase!==C.phase(t)?null:p;
  };
  C.spawn=function(d,t){return R.spawn(d,t,C);};
  return C;
}
B.live=course(8);B.trial=course(4);
B.broken=function(p,u){return p&&p.breakable&&u.broke===p.i;};

B.link=function(u,rows,t,fight){
  var ch=u.chime;
  if(!ch||u.dead||u.linked===ch.i)return false;
  var p=u.course.pattern(u.d,ch.i);
  if(!p.safe.length||t<p.hit||t>p.hit+4200)return false;
  if(!rows.some(function(v){
    var other=v.fight&&v.fight.chime;
    return v.id!==u.id&&v.d===u.d&&other&&other.i===ch.i&&other.side!==ch.side;
  }))return false;
  u.linked=ch.i;
  fight.me.gauge=Math.min(100,fight.me.gauge+30);
  return true;
};

B.stream=function(){
  var totals=Object.create(null),queue=[],started=false;
  function receive(rows,t){
    rows.forEach(function(v){
      var last=totals[v.id]||0;
      if(v.dmg<=last)return;
      totals[v.id]=v.dmg;
      if(!started||!v.active)return;
      var hits=v.fight&&v.fight.hits||[],delay=0;
      hits.forEach(function(e){
        if(e.sum<=last||e.sum>v.dmg||t-e.t>3400||e.t>t+600)return;
        queue.push({id:v.id,at:t+delay,x:e.x,y:e.y,k:e.k,n:Math.min(e.n,e.sum-last)});
        last=e.sum;delay+=88;
      });
    });
    started=true;
    queue=queue.filter(function(e){return e.at>t-700;}).slice(-64);
  }
  function frame(t){
    var shown=Object.create(null),out=[];
    for(var j=queue.length-1;j>=0;j--){
      var e=queue[j],age=t-e.at;
      if(age<0||age>=700||shown[e.id])continue;
      shown[e.id]=1;out.push(e);
    }
    return out.sort(function(a,b){return b.at-a.at;}).slice(0,10);
  }
  return {receive:receive,frame:frame};
};

B.helpers=function(start,d){
  var actors=['arc','mag'].map(function(cls,j){
    var h=R.demo(),id='helper'+j;
    Object.assign(h,{id:id,cls:cls,hs:cls,tk:'',name:j?'이슬':'솔바람',own:j?'들꽃':'산새',
      skills:j?['mag_bolt','mag_meteor']:['arc_mark','arc_retreat'],ult:'',rng:[1,4]});
    var v={id:id,hero:h,d:d,active:true,hp:R.stats(h).hp,x:j?8:2,y:j?10:9,tick:-1,dmg:0,course:B.trial};
    return {u:v,f:R.combat(v,start,true),next:j?1260:660,count:0};
  });
  var tick=0;
  return function(t){
    if(t<tick)return null;
    tick=t+180;
    return actors.map(function(actor){
      var u=actor.u,f=actor.f,p=B.trial.hazard(d,t);
      R.bounds(u,t,f);f.advance(t);
      if(p&&t<p.hit&&R.red(p,u)&&!B.broken(p,u)){
        var best=null,dist=Infinity;
        for(var y=4;y<14;y++)for(var x=0;x<11;x++){
          var n=Math.hypot(x-u.x,y-u.y)+Math.abs(y-9)*.08;
          if(n<dist&&!p.mask[11*y+x]){best={x:x,y:y};dist=n;}
        }
        if(best&&f.step(best.x,best.y,t))u.dodge=p.i;
      }else if(t>=actor.next){
        if(f.use([1,0,2,0][actor.count%4],t)||f.use(0,t)){actor.next=t+2250;actor.count++;}
      }
      f.drain();
      return Object.assign({},u,{fight:R.readFight(f.pack()),at:start+t});
    });
  };
};
})(DS);



(function(D){
'use strict';
var R=D.sunRaid, SK=D.SKILLS;
var rows=['FFFFFFFFFFF','F.........F','F.........F','F.........F','F.........F','F.........F','F.........F','F.........F','FFFFFFFFFFF'];
R.demo=function(){
  var tk='cav+cle+mon',a=D.ASC[tk],ch={cls:'cav',tk:tk,L:105};
  D.stdGear(ch,11);
  var st=D.charStats(ch);
  return D.hallChampRow('trial',{name:a.t,cls:ch.cls,tk:tk,L:105,g:4,hp:st.hp,mp:st.mp,atk:st.atk,mag:st.mag,
    spd:Math.round(st.spd*100),r0:1,r1:1,sk:[a.sk,'cav_trample','cav_hunt'].join(',')});
};

function recent(list,t){
  var last=-1;
  if(!Array.isArray(list)||list.length>4)return [];
  return list.filter(function(e){
    if(!e||!whole(e.t,t)||e.t<=last||t-e.t>4200||!whole(e.i,20)||!e.i||
        !whole(e.x,10)||!whole(e.y,13)||e.y<4)return false;
    last=e.t;return true;
  }).map(function(e){
    return {t:e.t,i:e.i,x:e.x,y:e.y,cut:whole(e.cut,t)&&e.cut>=e.t?e.cut:0};
  });
}
function whole(x,hi){return Number.isInteger(x)&&x>=0&&x<=hi;}
function recentHits(list,t){
  var last=-1,total=0;
  if(!Array.isArray(list)||list.length>12)return [];
  return list.filter(function(e){
    if(!e||!whole(e.t,t)||e.t<=last||t-e.t>4200||!whole(e.sum,R.hp)||!whole(e.n,e.sum-total)||!e.n||
       !whole(e.k,3)||!e.k||!whole(e.x,10)||!whole(e.y,13)||e.y<4)return false;
    last=e.t;total=e.sum;return true;
  }).map(function(e){return {t:e.t,x:e.x,y:e.y,k:e.k,n:e.n,sum:e.sum};});
}
R.readFight=function(f){
  if(!f||!whole(f.t,R.length)||!whole(f.ap,10000)||!whole(f.uc,10000)||!whole(f.mp,100000000)||
     !whole(f.slot,20)||!whole(f.used,R.length)||!whole(f.pool,5000)||!Array.isArray(f.cd)||f.cd.length>20||
     !f.cd.every(function(x){return whole(x,600000);}))return null;
  var out={t:f.t,ap:f.ap,uc:f.uc,mp:f.mp,slot:f.slot,used:f.used,pool:f.pool,cd:f.cd.slice(),casts:recent(f.casts,f.t)};
  if(f.hits)out.hits=recentHits(f.hits,f.t);
  if(f.chime&&whole(f.chime.i,R.maxTick)&&whole(f.chime.side,1))out.chime={i:f.chime.i,side:f.chime.side};
  if(whole(f.linked,R.maxTick))out.linked=f.linked;
  if(whole(f.slipped,R.maxTick))out.slipped=f.slipped;
  if(whole(f.broke,R.maxTick))out.broke=f.broke;
  return out;
};
R.limit=function(elapsed){
  return (1+Math.floor(elapsed/2400))*1116+(1+Math.floor(elapsed/9400))*3402;
};
R.skillSlots=function(me){
  var kit=me.skills.filter(function(k,i,a){return SK[k]&&!SK[k].item&&!SK[k].ult&&a.indexOf(k)===i;});
  var ids=[''].concat(kit);
  if(me.ult&&SK[me.ult])ids.push(me.ult);
  return ids;
};
R.selfSkill=function(a){
  return !!(a&&(a.tg==='ally'||a.tg==='self'&&!a.eff.some(function(e){return e.t==='dmg';})));
};
R.combat=function(u,start,drill){
  var h=u.hero,st=R.stats(h),unit=D.hallSpec(h,'c:hero'),monster=D.enemySpec('goblin',1,{x:5,y:2});
  var old=R.readFight(u.fight),join=drill?0:Math.max(0,(u.joined||start)-start);
  Object.assign(unit,{id:'fighter',x:5,y:3,auto:false,arena:1});

  var edge=Math.max(unit.atk,unit.mag,1),body=Math.round(edge*12);
  Object.assign(monster,{id:'sun',name:u.course?u.course.name(0):drill?'어스름의 왕':'김썬규',boss:true,hp:body,mhp:body,atk:1,mag:1,
    def:Math.floor(edge*.17),res:Math.floor(edge*.17),skills:[],aggro:true});
  var sim=new D.Sim({map:rows,units:[unit,monster],seed:713+u.d,mode:'scn',objective:'all',inv:{}});
  var me=sim.byId.fighter,boss=sim.byId.sun,think=sim.think;


  var take=sim.hurt,pending=0;
  sim.hurt=function(v,dmg,by,opt){
    if(v!==boss)return take.call(sim,v,dmg,by,opt);
    var before=v.hp;
    take.call(sim,v,Math.min(dmg,before-1),by,opt);
    pending+=Math.max(0,before-v.hp);v.hp=before;
  };
  sim.think=function(v){if(v!==me&&v!==boss)think.call(sim,v);};
  boss.aggro=true;sim.combat=true;sim.heroId=sim.leader=me.id;
  var ids=R.skillSlots(me);
  var time=old?old.t:Math.max(join,u.returned||0),slot=old?old.slot:0,used=old?old.used:-10000;
  if(old&&u.course){
    u.chime=old.chime;u.linked=old.linked;u.slipped=old.slipped;u.broke=old.broke;
  }
  var amplified=false,casts=old?old.casts:[],hits=old&&old.hits||[];
  var pool=old?old.pool:st.power*6,events=[];
  me.busy=0;me.gauge=old?old.ap/100:60;me.uc=me.ult?(old?old.uc/100:D.ARENA.ult0):0;
  me.mp=old?Math.min(me.mmp,old.mp/100):me.mmp;
  me.hp=u.dead?0:Math.max(1,Math.round(u.hp/st.hp*me.mhp));
  if(old)ids.forEach(function(k,i){if(k&&old.cd[i])me.cd[k]=old.cd[i]/1000;});
  sim.drain();
  function keep(){
    var out={t:time,casts:recent(casts,time),slot:slot,used:Math.max(0,used),ap:Math.round(me.gauge*100),mp:Math.max(0,Math.round(me.mp*100)),
      uc:Math.round((me.uc||0)*100),pool:Math.floor(pool),
      cd:ids.map(function(k){return Math.max(0,Math.round((me.cd[k]||0)*1000));})};
    if(u.course){
      out.hits=recentHits(hits,time);
      if(u.chime)out.chime=u.chime;
      if(u.linked!=null)out.linked=u.linked;
      if(u.slipped!=null)out.slipped=u.slipped;
      if(u.broke!=null)out.broke=u.broke;
    }
    return out;
  }

  function collect(){
    var raw=pending;pending=0;
    var list=sim.drain();
    for(var i=0;i<list.length;i++){
      var ev=list[i];
      if(events.length<160)events.push(ev);
      if(ev.id!==me.id)continue;
      if(ev.t==='skill'&&ids.indexOf(ev.sk)>0){
        casts.push({t:time,i:ids.indexOf(ev.sk),x:u.x,y:u.y,q:ev.qid});
        if(casts.length>4)casts.shift();
      }else if(ev.t==='seqEnd'&&ev.cancel){
        casts.forEach(function(e){if(e.q===ev.qid)e.cut=time;});
      }
    }
    if(u.dead)return;
    u.hp=me.dead?0:Math.max(1,Math.round(me.hp*st.hp/me.mhp));
    if(!u.hp){u.dead=1;return;}
    if(!raw||time<join||time>=R.length)return;
    var counter=u.focus||(amplified&&time-used<=2200);
    var power=Math.min(st.power*(st.near?1.09:1)*raw/edge,pool);
    var dmg=Math.min(Math.round(power*(counter?1.55:1)),R.limit(time-join)-u.dmg);
    if(dmg>0){
      var before=u.dmg;
      amplified=counter;u.kind=counter?3:slot?2:1;u.focus=0;u.act=start+time;u.dmg=Math.min(R.maxHp(drill?null:u.d),u.dmg+dmg);pool-=power;
      if(u.course&&u.dmg>before){
        var p=u.course.hazard(u.d,time),last=hits[hits.length-1];
        if(p&&p.breakable&&p.hit>time)u.broke=p.i;
        if(time>=u.course.reveal)u.late=(u.late||0)+u.dmg-before;
        if(last&&time-last.t<95){
          last.n+=u.dmg-before;last.sum=u.dmg;last.k=u.kind;
        }else{
          hits.push({t:time,k:u.kind,n:u.dmg-before,sum:u.dmg,x:u.x,y:u.y});
          if(hits.length>12)hits.shift();
        }
      }
    }
  }
  function anchor(){
    if(boss.x===5&&boss.y===2&&me.x===5&&me.y===3)return;
    sim.unplace(me);sim.unplace(boss);
    boss.x=me.x=5;boss.y=2;me.y=3;sim.place(boss);sim.place(me);
  }
  function advance(t){
    t=Math.min(R.length-1,Math.floor(t));
    if(u.course)boss.name=u.course.name(t);
    while(time<t&&!u.dead){
      var dt=Math.min(50,t-time);
      time+=dt;pool=Math.min(st.power*6,pool+st.power*.455*dt/1000);
      sim.update(dt/1000);anchor();collect();
    }
  }
  function hurt(n,p){
    advance(p.hit);
    if(u.dead)return 0;
    var hp=u.hp,before=me.hp;
    sim.hurt(me,Math.max(1,Math.round(me.mhp*n/st.hp)),boss,{type:'magic'});

    if(!me.dead&&me.hp<before){
      if(p.k===2)me.gauge=Math.max(0,me.gauge-20);
      if(p.k===5)me.mp=Math.max(0,me.mp-Math.ceil(me.mmp*.08));
    }
    collect();
    return Math.max(0,hp-u.hp);
  }

  function stride(){return Math.round(200*Math.max(.8,Math.min(1.15,me.mv)));}
  function stepCost(){return sim.stepCost(me,3*sim.w+4);}
  var next=0;
  function step(x,y,t){
    if(t<time||t<join||t<next||t>=R.length||u.dead||!R.inside(x,y)||
       !Number.isInteger(x)||!Number.isInteger(y)||(x===u.x&&y===u.y))return false;
    advance(t);
    var cost=stepCost();
    if(me.gauge<cost||u.dead)return false;

    sim.cutChannel(me);
    if(u.course){
      var p=u.course.hazard(u.d,t);
      if(p&&p.freeze&&t>=p.hit-1350&&t<p.hit)u.slipped=p.i;
    }
    me.gauge-=cost;
    u.x+=Math.sign(x-u.x);u.y+=Math.sign(y-u.y);
    next=t+stride();
    return true;
  }

  function price(a){
    var base=D.skMpU(me,a);
    if(!base||a.ult)return base;
    return Math.max(base,Math.ceil(me.mmp*Math.min(.08,.022+base*.00125)));
  }

  function reach(a){
    var base=(h.rng||[1,1])[1],len=a&&(a.rng?a.rng[1]:a.tg==='dir'?a.len:0);
    return Math.min(8,st.radius+Math.max(0,(len||0)-base));
  }
  function state(i,t){
    var k=ids[i],a=SK[k],mp=a?price(a):0,ap=a?sim.skCost(me,a):sim.atkCost(me);
    var cd=Math.max(0,me.cd[k]||0),ult=a&&a.ult;
    var lock=t<join||t>=R.length||u.dead||u.busy>t||me.busy>0||me.casting;
    var self=R.selfSkill(a);
    var radius=reach(a),far=!self&&!R.inRange(u,(u.course||R).bossAt(u.d,t),radius);
    return {radius:radius,mp:mp,ap:ap,cd:cd,ult:!!ult,self:!!self,far:far,ready:!!(!lock&&!far&&cd<=0&&me.gauge>=ap&&me.mp>=mp&&(!ult||me.uc>=100))};
  }
  function use(i,t){
    if(!Number.isInteger(i)||i<0||i>=ids.length||t<time||t>=R.length)return false;
    advance(t);
    if(!state(i,t).ready)return false;
    var k=ids[i],a=SK[k],target;
    if(a){
      target=a.tg==='enemy'?boss:a.tg==='ally'?me:a.tg==='dir'||a.tg==='tile'?{x:boss.x,y:boss.y}:null;
      var before=me.mp;
      if(!sim.cast(me,k,target))return false;
      if(me.mp<before)me.mp=Math.max(0,me.mp-(price(a)-D.skMpU(me,a)));
    }else{
      if(!sim.attack(me,boss))return false;
      me.mp=Math.min(me.mmp,me.mp+Math.ceil(me.mmp*.0125));
    }
    slot=i;amplified=false;used=time;u.busy=time+350;anchor();collect();return true;
  }
  return {stride:stride,stepCost:stepCost,step:step,ids:ids,me:me,boss:boss,sim:sim,rows:rows,advance:advance,use:use,state:state,hurt:hurt,pack:keep,
    drain:function(){var out=events;events=[];return out;}};
};
})(DS);



(function (D) {
'use strict';
var FIRST = D.sunRaid.first - D.sunRaid.lobby;
var DAY = D.sunRaid.day, clockGap = 0, checked = 0, clockJob = null, current = null, joining = false;
function transport(N, KEY, field, course) {
var R = D.sunRaid;
function error(code) { return { code: code }; }
function timeout(p, ms) {
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(error('timeout')); }, ms || 10000);
    Promise.resolve(p).then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
  });
}
function okId(s) { return typeof s === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(s) && s !== '.' && s !== '..'; }
function whole(n, a, b) { return typeof n === 'number' && n >= a && n <= b && n % 1 === 0; }
function text(s) {
  if (typeof s !== 'string') return '';
  var t = Array.from(s.slice(0, 120).replace(/[\x00-\x1f\x7f-\x9f<>\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 44).join('');
  return (D.NAME_BAN || []).some(function (word) { return t.toLowerCase().indexOf(String(word).toLowerCase()) >= 0; }) ? '' : t;
}
function valid(o) { return !!(o && o.db && !o.room && !o.user && o.st === 'ready'); }
N.ready = function () { var o = D.Online; return valid(o) && o.canW !== false && okId(o.uid); };
N.hero = function () {
  var h = D.hallLive && D.hallLive.me();
  return h && h.c && !h.fr ? D.hallChampRow('me', h.c) : null;
};
N.now = function () { return Date.now() + clockGap; };

N.clock = function () {
  if (clockJob) return clockJob;
  var start = Date.now();
  if ((checked && start - checked >= 0 && start - checked < 120000) || typeof location === 'undefined' ||
      location.hostname !== 'minkyuast-cpu.github.io' || typeof fetch !== 'function') return Promise.resolve(N.now());
  clockJob = timeout(fetch('./manifest.webmanifest?clock=' + start, { method: 'HEAD', cache: 'no-store', credentials: 'omit' }), 3500)
    .then(function (r) {
      var end = Date.now(), ms = Date.parse(r.headers.get('Date'));
      if (r.ok && isFinite(ms) && end - start < 3000) { clockGap = Math.round(ms + 500 - (start + end) / 2); checked = end; }
    }).catch(function () {}).then(function () { clockJob = null; return N.now(); });
  return clockJob;
};
function docData(d) {
  return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) ? d.data() : null;
}
function stamp(d) {
  var a = d && d.server;
  return a && typeof a.toMillis === 'function' ? Math.round(a.toMillis()) : d.at;
}
function champ(id, c) {
  if (typeof c !== 'string' || c.length > 2800) return null;
  try {
    var h = D.hallRow(id, { v: 1, c: JSON.parse(c) });
    return h && h.champ;
  } catch (e) { return null; }
}
function saveMarker(k) { return typeof k === 'string' && /^[a-zA-Z0-9_-]{6,80}$/.test(k); }
function readyAt(v) { return whole(v, 0, D.sunRaid.length + 10000) ? v : 0; }
function row(id, s, hall) {
  if (!okId(id) || !s || s.key !== KEY || !whole(s.d, course ? R.bell.day : 0, 36500)) return null;
  var start = FIRST + s.d * DAY, at = stamp(s), hero = champ(id, s.c), cap = D.sunRaid.maxHp(s.d);
  if (!hero || !whole(at, start - 30000, start + DAY * 2) || !whole(s.joined, start - 30000, at + 10000) ||
      !whole(s.x, 0, 10) || !whole(s.y, 4, 13) || !whole(s.hp, 0, 20000) || !whole(s.dmg, 0, cap) ||
      !whole(s.tick, -1, D.sunRaid.maxTick) || !whole(s.kind, 0, 3)) return null;
  var bounds = D.sunRaid.schedule(start);
  if (s.dmg && !whole(s.act, Math.max(bounds.go, s.joined - 10000), Math.min(bounds.end - 1, at + 10000))) return null;

  if (s.dmg) {
    var elapsed = s.act - Math.max(bounds.go, s.joined - 10000);
    var limit = D.sunRaid.limit(elapsed);
    if (s.dmg > limit || s.act > N.now() + 10000) return null;
  }
  var ct = whole(s.ct, s.joined - 10000, at + 10000) ? s.ct : 0;

  var info = hall && D.hallRow(id, { v: 1, al: hall.al, name: hall.name });
  var owner = info && D.hallFam(info);
  hero.own = owner && owner !== hero.name ? owner : '';
  return { id: id, hero: hero, d: s.d, joined: s.joined, at: at, x: s.x, y: s.y, hp: s.hp, dmg: s.dmg,
    late: course && whole(s.late, 0, s.dmg) && s.act >= bounds.go + course.reveal ? s.late : 0,
    fight: D.sunRaid.readFight(s.fight), claimed: saveMarker(s.claim), paid: saveMarker(s.prize), offDraw: s.offDraw === 1, heavy: readyAt(s.heavy), light: readyAt(s.light), busy: readyAt(s.busy),
    retryAt: whole(s.retryAt, bounds.go, bounds.end + D.sunRaid.retryMs) ? s.retryAt : 0,
    returned: whole(s.returned, 0, D.sunRaid.length - 1) ? s.returned : 0,
    tick: s.tick, kind: s.kind, act: whole(s.act, s.joined - 10000, at + 10000) ? s.act : 0,
    dead: s.dead === 1 || s.hp === 0, active: s.active === 1 && at <= N.now() + 10000 && N.now() - at < 30000,
    ct: ct, chat: ct ? text(s.chat) : '', win: s.win === 1 ? 1 : 0, stop: whole(s.stop, start + D.sunRaid.lobby, at + 10000) ? s.stop : 0 };
}


var firstSeat = '';
function ticket(r) { return KEY + '|' + r.d + '|' + r.id + '|' + r.joined; }
function closedFirst(r) { return r.d === 0 && N.now() >= FIRST + D.sunRaid.lobby + D.sunRaid.intro + D.sunRaid.length + 12000; }
function markFirst(r) {
  if (closedFirst(r)) r.settled = firstSeat === ticket(r) ? 1 : -1;
  return r;
}
function verifyFirst(list) {
  return Promise.all(list.map(function (r) {
    if (!closedFirst(r) || firstSeat) return markFirst(r);
    var k = ticket(r);
    return digest(k).then(function (tag) {
      if (tag === '0972cfa551d6db0f53e95dcbb25faa8a2c9edc8eac363f0fd89a922fc66a8be1') firstSeat = k;
      return markFirst(r);
    });
  }));
}
function rows(snap) {
  var by = Object.create(null);
  (snap.docs || []).forEach(function (doc) {
    var h = docData(doc), r = row(doc.id, h && h.lv && h.lv[field], h);
    if (r && (!by[r.id] || by[r.id].at < r.at)) by[r.id] = r;
  });
  return Object.keys(by).sort().map(function (k) { return course ? by[k] : markFirst(by[k]); });
}
function query(db) { return db.collection('hall').where('lv.' + field + '.key', '==', KEY); }
N.read = function () {
  var o = D.Online;
  if (!valid(o)) return Promise.reject(error('offline'));
  return N.clock().then(function () { return timeout(query(o.db).get({ source: 'server' })); }).then(function (s) {
    if (s.metadata && (s.metadata.fromCache || s.metadata.hasPendingWrites)) throw error('offline');
    return course ? rows(s) : verifyFirst(rows(s));
  });
};

function change(owner, fn, peers) {
  var ref = owner.db.doc('hall/' + owner.id), until = Date.now() + 10000;
  function apply(tx) {

    var other = (peers || []).map(function (id) { return tx.get(owner.db.doc('hall/' + id)); });
    return Promise.all([tx.get(ref)].concat(other)).then(function (docs) {
      var doc = docs[0];
      if (!N.ready() || D.Online.uid !== owner.id || D.Online.db !== owner.db) throw error('account');
      if (Date.now() > until) throw error('timeout');
      var h = docData(doc);
      if (!h) throw error('not-found');
      var old = h.lv && h.lv[field];
      return Promise.resolve(fn(h, old && old.key === KEY ? old : null, peers ? rows({ docs: docs }) : null)).then(function (s) {
        if (!s) return true;
        if (!N.ready() || D.Online.uid !== owner.id || D.Online.db !== owner.db) throw error('account');
        var lv = Object.assign({}, h.lv || {}); lv[field] = s;
        return Promise.resolve(tx.update(ref, { lv: lv, lvTo: h.lvTo || null })).then(function () { return s; });
      });
    });
  }
  return timeout(owner.db.runTransaction ? owner.db.runTransaction(apply) : apply({
    get: function (r) { return r.get({ source: 'server' }); },
    update: function (r, data) { return r.update(data); }
  }));
}


N.claim = function (day, saveKey, special) {
  if (!N.ready() || !D.Online.db.runTransaction || !D.sunRaid || !saveMarker(saveKey)) return Promise.resolve(false);
  var owner = { id: D.Online.uid, db: D.Online.db };
  function entitled(rows) {
    var result = D.sunRaid.cleared(rows, !!course);
    if (!result || result.unconfirmed || result.day !== day || !result.list.some(function (r) { return r.id === owner.id; })) return false;
    if (result.list.filter(function (r) { return r.claimed; }).length > 1) return false;
    return !!(result.winner && result.winner.id === owner.id) === (special !== false);
  }
  return N.read().then(function (a) {
    if (!entitled(a)) throw error('claim');
    var peers = a.filter(function (r) { return r.d === day && r.id !== owner.id; }).map(function (r) { return r.id; });
    return change(owner, function (h, old, confirmed) {
      var me = row(owner.id, old);
      if (!me || me.d !== day || !entitled(confirmed) || (old.prize && old.prize !== saveKey) ||
          (old.claim && old.claim !== saveKey)) throw error('claim');

      if (!course && special !== false && old.prize === saveKey && !old.claim &&
          confirmed.some(function (r) { return r.id === owner.id && r.settled === 1; })) {
        return Object.assign({}, old, { claim: saveKey });
      }
      if (old.prize || old.claim) {
        if (!!old.claim !== (special !== false)) throw error('claim');
        return;
      }
      var next = Object.assign({}, old, { prize: saveKey, win: 1 });
      if (special !== false) next.claim = saveKey;
      return next;
    }, peers);
  }).then(function () { return true; }, function () { return false; });
};


function retry(id, s) {
  var R = D.sunRaid, now = N.now(), b = R.schedule(FIRST + s.d * DAY), t = now - b.go;
  if (!s.dead || s.stop || s.win || s.claim || !s.retryAt || now < R.returnAt(s.d, s.retryAt) || now >= b.end) return;
  var hero = champ(id, s.c);
  if (!hero) return;
  Object.assign(s, (course || R).spawn(s.d, t), { hp: R.stats(hero).hp, dead: 0, returned: t, retryAt: 0,
    fight: null, heavy: 0, light: 0, busy: 0 });
}
function assign(s, p) {
  var last = s.fight ? s.fight.t : s.returned || 0;
  if (whole(p.x, 0, 10)) s.x = p.x;
  if (whole(p.y, 4, 13)) s.y = p.y;
  if (whole(p.tick, -1, D.sunRaid.maxTick)) s.tick = Math.max(s.tick, p.tick);
  ['heavy', 'light', 'busy'].forEach(function (k) { s[k] = Math.max(readyAt(s[k]), readyAt(p[k])); });

  var f = D.sunRaid.readFight(p.fight);
  if (f && !s.dead && !s.stop && !s.win && (!s.fight || f.t >= s.fight.t)) {
    s.fight = f;
    if (whole(p.hp, 0, 20000)) s.hp = Math.min(2592, p.hp);
  } else if (whole(p.hp, 0, 20000) && !s.dead) s.hp = Math.min(s.hp, p.hp);
  if (!s.dead && !s.stop && !s.win && whole(p.dmg, s.dmg + 1, D.sunRaid.hp)) {

    var bounds = D.sunRaid.schedule(FIRST + s.d * DAY), now = N.now();
    if (now < bounds.end + 10000 && whole(p.act, Math.max(bounds.go, s.act, s.joined - 10000), Math.min(bounds.end - 1, now + 5000))) {
      if (course && p.act >= bounds.go + course.reveal && whole(p.late, s.late || 0, (s.late || 0) + p.dmg - s.dmg)) s.late = p.late;
      s.dmg = Math.min(D.sunRaid.maxHp(s.d), p.dmg);
      s.act = p.act; if (whole(p.kind, 0, 3)) s.kind = p.kind;
    }
  }
  if (!s.dead && (p.dead || s.hp === 0)) {
    s.dead = 1; s.hp = 0;

    var R = D.sunRaid, round = R.schedule(FIRST + s.d * DAY), end = Math.min(N.now(), round.end);
    var hit = whole(p.fell, last, end - round.go) && (course || R).hazard(s.d, p.fell);
    s.retryAt = (hit && hit.hit === p.fell ? round.go + p.fell : end) + R.retryMs;
  }
  if (N.now() >= FIRST + s.d * DAY + D.sunRaid.lobby) { s.chat = ''; s.ct = 0; }
  else if (typeof p.chat === 'string') { s.chat = text(p.chat); s.ct = s.chat ? (whole(p.ct, 1, N.now() + 5000) ? p.ct : N.now()) : 0; }
  if (!s.stop && whole(p.stop, FIRST + DAY * s.d + D.sunRaid.lobby, N.now() + 5000)) s.stop = p.stop;
  if (p.win) s.win = 1;
  if (p.active != null) s.active = p.active ? 1 : 0;
}
function date(s) {
  s.at = N.now();
  if (D.OnlineBE && D.OnlineBE.ts && typeof window !== 'undefined' && window.firebase && window.firebase.firestore) s.server = D.OnlineBE.ts();
  else delete s.server;
  return s;
}

function digest(s) {
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (data) {
    return Array.from(new Uint8Array(data), function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  });
}
function drawSeat(h) {
  var name = typeof h.name === 'string' ? h.name.trim().normalize('NFC') : '';
  if (!name) return Promise.resolve(0);
  return digest(KEY + '|' + name).then(function (tag) {
    return tag === '02148a58d26b3d2762472ebd6e701f2e80ba6f33020890a0e94bc0dd3a6b161a' ? 1 : 0;
  });
}
function enter(owner, day, init) {
  return change(owner, function (h, old) {
    var t = N.now(), start = FIRST + day * DAY, s;
    if (!whole(day, course ? R.bell.day : 0, 36500) || t < start || t >= D.sunRaid.schedule(start).end) throw error('day');
    if (old && (old.d > day || (old.d !== day && (old.claim || old.win)))) throw error('finished');
    owner.rejoined = !!(old && old.d === day);
    if (owner.rejoined) {
      if (!row(owner.id, old)) throw error('invalid');
      s = Object.assign({}, old);
    } else {

      var c = JSON.stringify(h.c), hero = champ(owner.id, c);
      if (!hero) throw error('champ');
      s = { key: KEY, c: c, joined: t, d: day, x: 5, y: 11, tick: -1, hp: D.sunRaid.stats(hero).hp, dmg: 0, dead: 0,
        act: 0, kind: 0, chat: '', ct: 0, stop: 0, win: 0 };
      assign(s, { x: init.x, y: init.y, tick: init.tick });
    }
    s.active = 1; s.seat = owner.seat; s.serial = 0;
    if (course) return date(s);
    if (s.offDraw === 0 || s.offDraw === 1) return date(s);
    return drawSeat(h).then(function (off) { s.offDraw = off; return date(s); });
  });
}
function listen(owner, first, onRows, onError) {
  var ended = false, writing = false, timer, beat, off, last = Date.now(), batch = null;
  var measured = -1, sent = first.at - clockGap, serial = 0;
  var session = { id: owner.id, me: row(owner.id, first), rejoined: owner.rejoined };
  current = session;
  function clear() {
    ended = true; clearTimeout(timer); clearInterval(beat);
    if (typeof off === 'function') { off(); off = null; }
    if (current === session) current = null;
  }
  function fail(e) {
    if (ended) return;
    clear();
    if (batch) { batch.done(false); batch = null; }
    if (onError) onError(e);
  }
  function receive(snap) {
    if (ended || (snap.metadata && (snap.metadata.fromCache || snap.metadata.hasPendingWrites))) return;
    var at = Date.now();
    for (var i = 0; i < snap.docs.length; i++) {
      var doc = snap.docs[i]; if (doc.id !== owner.id) continue;
      var h = docData(doc), mine = h && h.lv && h.lv[field];
      if (!mine || mine.seat !== owner.seat) return fail(error('replaced'));
      if (mine.server && typeof mine.server.toMillis === 'function' && measured !== serial && mine.serial === serial && at >= sent && at - sent < 2000) {
        measured = serial;

        var gap = Math.round(stamp(mine) - (sent + at) / 2);
        if (isFinite(gap) && Math.abs(gap - clockGap) < 8000) { clockGap = checked ? Math.round((clockGap * 3 + gap) / 4) : gap; checked = at; }
      }
      break;
    }
    onRows(rows(snap));
  }
  function flush() {
    if (!batch || writing) return;
    clearTimeout(timer);
    var wait = batch.urgent ? 0 : last + 1500 - Date.now();
    if (wait > 0 && wait <= 1500) { timer = setTimeout(flush, wait); return; }
    var b = batch; batch = null; writing = true; sent = last = Date.now();
    var n = ++serial;
    function finish(ok) { b.done(ok); writing = false; flush(); }
    change(owner, function (h, old) {
      if (!old || old.seat !== owner.seat) throw error('replaced');
      if (old.serial >= n) throw error('stale');
      var s = Object.assign({}, old, { serial: n });
      assign(s, b.patch);
      if (b.patch.retry && b.patch.active !== false) retry(owner.id, s);
      return date(s);
    }).then(function (s) {
      session.me = row(owner.id, s); finish(true);
    }, function (e) {
      if (/^(replaced|account|permission-denied|unauthenticated|resource-exhausted|not-found)$/.test(e && e.code)) fail(e);
      finish(false);
    });
  }

  session.send = function (patch, urgent) {
    if (ended) return Promise.resolve(false);
    if (!batch) {
      var b = batch = { patch: {}, urgent: false };
      b.task = new Promise(function (resolve) { b.done = resolve; });
    }
    var queued = batch, p = queued.patch;
    if (patch) {
      var oldDmg = p.dmg, oldStop = p.stop, oldDead = p.dead, oldWin = p.win;
      var timers = { heavy: readyAt(p.heavy), light: readyAt(p.light), busy: readyAt(p.busy) };
      Object.assign(p, patch);
      Object.keys(timers).forEach(function (k) { p[k] = Math.max(timers[k], readyAt(p[k])); });
      if (oldStop) p.stop = oldStop;
      if (oldDead) p.dead = 1;
      if (oldWin) p.win = 1;
      if (oldStop || oldWin || (oldDmg && !(p.dmg >= oldDmg))) p.dmg = oldDmg;
    }
    if (urgent) queued.urgent = true;
    flush();
    return queued.task;
  };
  session.close = function () {
    if (ended) return Promise.resolve(false);
    var out = session.send({ active: false, chat: '' }, true);
    clear(); return out;
  };
  var q = query(owner.db);
  try {
    off = D.OnlineBE && owner.db.runTransaction && (q.onSnapshot.length === 0 || q.onSnapshot.length >= 3) ? q.onSnapshot({ includeMetadataChanges: true }, receive, fail) : q.onSnapshot(receive, fail);
  } catch (e) { clear(); throw e; }
  if (ended) { clear(); throw error('offline'); }
  beat = setInterval(function () {
    if (ended || writing || batch || (session.me && session.me.stop)) return;
    var delay = N.now() < FIRST + first.d * DAY + D.sunRaid.lobby ? 20000 : 7000;
    if (Date.now() - last >= delay) session.send({}, true);
  }, 1000);
  return session;
}
N.join = function (day, initial, onRows, onError) {
  if (!N.ready()) return Promise.reject(error('offline'));
  if (joining || current || (D.liveNet && D.liveNet.busy())) return Promise.reject(error('busy'));
  if (!N.hero()) return Promise.reject(error('champ'));
  var o = D.Online, owner = { db: o.db, id: o.uid, seat: Date.now().toString(36) + Math.random().toString(36).slice(2, 10) };
  joining = true;
  return N.clock().then(function () { return enter(owner, day, initial || {}); }).catch(function (e) {
    if (!e || (e.code !== 'not-found' && e.code !== 'champ') || !D.hallPublish) throw e;
    return D.hallPublish(true).then(function () { return enter(owner, day, initial || {}); });
  }).then(function (s) { joining = false; return listen(owner, s, onRows, onError); }, function (e) { joining = false; throw e; });
};

N.liveFields = function (db, to, o) {
  var f = typeof window !== 'undefined' && window.firebase && window.firebase.firestore;
  if (!db.runTransaction || !f || !f.FieldValue || !f.FieldValue.delete) return { lvTo: to, lv: o };
  var patch = { lvTo: to };
  'st to k v n why of c pt al sd h ga g ha x so w at f no off z nm ch cw'.split(' ').forEach(function (k) {
    if (!o || !Object.prototype.hasOwnProperty.call(o, k)) patch['lv.' + k] = f.FieldValue.delete();
  });
  if (o) Object.keys(o).forEach(function (k) { if (k !== 'sun' && k !== 'bell') patch['lv.' + k] = o[k]; });
  return patch;
};
}
transport(D.sunNet = {}, 'sun261227_2230', 'sun', null);
if (D.sunRaid.bell) transport(D.bellNet = {}, 'bell270101', 'bell', D.sunRaid.bell.live);
})(DS);


(function(D){
'use strict';
var A=D.sunRaid.bell.art={},ink='#16172c',gold='#f0ae49',pale='#fff4d1';
function poly(g,col,xy){
  g.fillStyle=col;g.beginPath();g.moveTo(xy[0],xy[1]);
  for(var i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
  g.closePath();g.fill();
}
function dot(g,col,x,y,r,h){
  g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,h||r,0,0,Math.PI*2);g.fill();
}
function pair(g,fn){
  for(var i=-1;i<=1;i+=2){g.save();g.scale(i,1);fn(g,i);g.restore();}
}




var snow=[0x211e36,0x3a314c,0x554b67,0x7a6f8a,0xa099a9,0xbfb8bd,0xded7cc,0xeee5d2,0xfff8df];
var horn=[0x1d182c,0x332337,0x563137,0x783c34,0x9a5235,0xb97143,0xe3a257,0xffcf7c,0xffebad];
var dusk=[0x141227,0x251e36,0x3c314c,0x504463,0x666c8b,0x8691a7,0xaebfd0,0xdfdbcc,0xffefcf];
function winterInk(cv,kind){
  var w=cv.width,h=cv.height,g=cv.getContext('2d'),frame=g.getImageData(0,0,w,h),p=frame.data;
  var mask=new Uint8Array(w*h),dark=kind==='dark';
  for(var i=0;i<mask.length;i++)mask[i]=p[i*4+3]>175;
  for(i=0;i<mask.length;i++){
    var j=i*4,x=i%w,y=i/w|0;
    if(!mask[i]){p[j+3]=0;continue;}
    var sides=(x?mask[i-1]:0)+(x<w-1?mask[i+1]:0),up=mask[i-w]||0,down=mask[i+w]||0;
    if(sides+up+down<2||(kind==='ram'&&y<h*.14&&(!sides||!down))){p[j+3]=0;continue;}
    var rim=sides+up+down<4;
    var r=p[j],b=p[j+2],light=(r*3+p[j+1]*6+b)*.1;
    var brass=kind==='bronze'||(kind==='ram'&&Math.abs(x/w-.5)>.185&&r>b+12&&y<h*.83);
    var ramp=brass?horn:dark?dusk:snow;
    var value=Math.max(0,Math.min(8,light*(dark?.046:.044)-(brass?.9:dark?.23:.45)));
    if(rim&&kind!=='fleece')value=light>149?1.25:.4;
    var n=Math.floor(value),f=(value-n)*.46,c=ramp[n],d=ramp[Math.min(8,n+1)];
    for(var k=0;k<3;k++){
      var shift=16-k*8;
      p[j+k]=((c>>shift)&255)*(1-f)+((d>>shift)&255)*f;
    }
    p[j+3]=255;
  }
  g.putImageData(frame,0,0);
}
var rig;
A.warm=function(){
  if(!rig&&D.blWhen(['winterbell'],prepare))prepare();
};
function prepare(){
  if(rig)return;
  var src=D.blImg('winterbell');
  if(!src)return;
  function part(x,y,w,h,kind,outline){
    var cv=document.createElement('canvas');
    cv.width=Math.ceil(w/7);cv.height=Math.ceil(h/7);
    var pen=cv.getContext('2d');
    pen.imageSmoothingQuality='high';
    pen.scale(cv.width/w,cv.height/h);pen.translate(-x,-y);
    if(outline){
      pen.beginPath();
      for(var j=0;j<outline.length;j+=2)pen.lineTo(outline[j],outline[j+1]);
      pen.closePath();pen.clip();
    }
    pen.drawImage(src,0,0,1254,1254);
    winterInk(cv,kind);
    return cv;
  }
  rig={
    tuft:part(57,266,56,114,'snow',[57,306,74,281,111,266,97,314,80,345,66,380,67,341,60,353]),
    fleece:part(18,164,510,344,'fleece',[18,299,66,164,139,242,200,225,357,214,437,240,478,174,520,281,528,423,479,500,360,454,302,508,245,450,30,475]),
    left:part(76,402,158,206,'snow',[129,402,204,421,234,566,227,608,76,608,76,490]),
    right:part(251,396,210,212,'snow',[251,416,401,396,461,495,461,608,251,608]),
    ram:part(544,0,710,608,'ram'),
    bronze:part(264,334,58,72,'bronze',[290,334,298,334,300,354,307,359,322,397,299,396,298,406,284,406,284,396,264,396,278,359,286,354]),
    mane:part(20,612,502,512,'dark',[20,612,522,612,522,984,412,1085,358,1038,308,1056,218,1080,20,1124]),
    near:part(144,925,170,329,'dark',[144,936,193,925,256,990,302,1198,303,1254,180,1254,169,1224,152,1145]),
    far:part(295,972,156,238,'dark',[295,1044,421,972,451,1090,451,1210,295,1210]),
    rear:part(64,990,122,214,'dark',[64,990,163,1000,186,1204,64,1204]),
    snout:part(538,612,716,580,'dark',[538,612,1254,612,1254,1192,999,1192,982,1074,971,1046,947,1036,906,1041,859,1036,833,1076,803,1192,538,1192]),
    jaw:part(814,1032,202,220,'dark',[829,1042,866,1032,908,1040,955,1032,994,1048,1016,1226,910,1252,814,1216]),
    grip:part(170,1040,140,214,'dark',[176,1107,187,1057,191,1076,202,1040,209,1062,219,1043,237,1069,243,1043,251,1060,261,1052,283,1103,307,1206,310,1254,170,1254])
  };
}
function piece(g,img,x,y,w){
  g.drawImage(img,x,y,w,w*img.height/img.width);
}
function footstep(g,img,x,y,w,step,lift){
  g.save();g.translate(x+w/2,y-lift);g.rotate(step*.13);
  piece(g,img,-w/2,0,w);g.restore();
}
function legs(g,dark,walk,brace){
  var l=Math.max(0,-walk),r=Math.max(0,walk);
  if(dark){
    footstep(g,rig.rear,-34,-33,18,r,r*4);
    footstep(g,rig.far,6,-40,26,-l,l*7);
    footstep(g,rig.near,-23,-53,28,r,r*9+brace*4);
  }else{
    footstep(g,rig.left,-32,-32,24,l,l*5);
    footstep(g,rig.right,-5,-33,33,-r,r*6+brace*4);
  }
}
function chest(g,dark,y,roll){
  g.save();g.translate(0,y);g.rotate(roll);
  if(dark)piece(g,rig.mane,-43,-50,80);
  else piece(g,rig.fleece,-44,-29,86);
  g.restore();
}
function gaze(g,wolf,phase,anger){

  var bright=wolf||phase===3,r=wolf?2.8+anger*.6:phase===1?1.64:2.57;
  pair(g,function(g){
    g.translate(wolf?9.75:10,wolf?-.18:0);g.rotate(wolf?-.39:-.49);
    dot(g,bright?'#ff441535':'#ffb51b30',0,0,r*1.7,r);
    poly(g,bright?'#ff561a':'#ffb629',[-r,-.43,0,-.84,r,-.68,r*.6,.53,0,1,-r*.66,.52]);
    dot(g,pale,-.1,0,r*.66,.62);
    if(!wolf&&phase>=2){
      g.rotate(.37);g.fillStyle='#210f10';g.fillRect(-1.95,-.26,3.9,.55);
    }else if(wolf)dot(g,'#601704',-.18,0,.38,.69);
  });
}

function ties(g){
  pair(g,function(g){
    poly(g,ink,[2,28,11,24,20,19,17,25,10,30,3,32]);
    poly(g,'#862d3e',[3,29,12,25,18,21,16,25,9,29,3,31]);
    poly(g,'#e24c35',[3,29,11,25,16,23,9,28,3,30]);
    poly(g,gold,[14,23,15,22,16,25,15,26]);
  });
  poly(g,'#932638',[-2,29,-4,34,1,40,4,34,2,29]);
  poly(g,'#eb6233',[-2,30,1,30,1,36,-2,34]);
}

function wish(g,side,swing,from){
  var f=1,bow=0;
  if(from){
    f=smooth((from.t-(side>0?.48:.26))/1.42);
    bow=Math.sin(Math.PI*f);
    var span=.24+.76*f;
    g.translate(39*f+(from.edge-side*from.offset)*(1-f)+bow*20,-25*f+from.y*(1-f)-bow*39);
    g.rotate(bow*1.39);
    g.scale(span,span);
  }else g.translate(39,-25);
  var pull=(swing||0)*side;
  g.save();g.translate(3,2);g.rotate(-.25-pull*.42);
  poly(g,'#471b34',[-2,-2,3,0,7,12,6,21,10,28,5,26,3,29,1,21,2,13]);
  poly(g,'#b42a3c',[-1,-1,2,0,6,12,5,20,8,26,4,24,3,27,2,21,3,12]);
  poly(g,'#ff7748',[1,0,2,0,6,12,5,18,5,12]);
  g.restore();
  g.save();g.rotate(-.12-pull*.62);
  var end=8+pull*6+bow*6;
  poly(g,'#421930',[-3,-2,4,0,8,11,6,20,end+4,33,end,31,end-3,35,0,21,1,11]);
  poly(g,'#c62a37',[-2,-1,3,0,7,11,5,20,end+3,32,end,30,end-2,33,1,21,2,11]);
  poly(g,'#f9683b',[-2,0,0,1,4,11,2,20,end-1,31,end-2,32,1,21,2,11]);
  poly(g,'#882137',[2,11,7,11,6,14,2,12]);
  poly(g,'#ffac62',[3,3,5,8,4,7,3,6]);
  poly(g,'#872138',[3,16,5,15,5,17,4,19,3,18]);
  poly(g,gold,[end-3,26,end+1,25,end+1,27,end-2,28]);
  g.restore();
  if(f>.7){
    g.save();g.globalAlpha*=smooth((f-.7)/.3);
    poly(g,'#521736',[-9,3,-4,-4,1,-8,6,-2,2,0,-5,7]);
    poly(g,'#b42336',[-8,3,-4,-3,1,-7,5,-2,0,0,-5,6]);
    poly(g,'#ff6741',[-8,3,-4,-3,1,-7,2,-5,-4,0]);
    g.restore();
  }
  poly(g,ink,[-4,0,0,-5,5,0,0,5]);
  poly(g,gold,[-3,0,0,-4,4,0,0,4]);
  poly(g,'#ab2d30',[-1,0,0,-2,2,0,0,2]);
  g.fillStyle=pale;g.fillRect(-1,-3,1.6,1.6);
}
function ram(g,phase,swing,from){
  g.save();g.scale(.88,.88);
  ties(g);
  piece(g,rig.ram,-50.8,-44.9,100);
  poly(g,'#9a3040',[-3,-9,0,-7,3,-9,0,-3]);
  poly(g,'#ffc26e',[-1,-8,0,-10,1,-8,0,-6]);

  if(phase)pair(g,function(g,side){wish(g,side,swing,from);});
  gaze(g,false,phase||1,0);
  g.restore();
  if(swing===null)return;
  g.save();g.translate(.9,25);g.rotate(swing);
  g.strokeStyle='#bb3429';g.lineWidth=2;g.beginPath();g.moveTo(-.6,-1);g.lineTo(-.6,7);g.stroke();
  g.translate(0,3);
  piece(g,rig.bronze,-5.3,0,10.6);
  g.restore();
}
function maw(g,open,scale){
  g.save();g.scale(scale,scale);

  var lift=(1-open)*14;
  g.save();g.translate(.55,21-lift);g.rotate(.038*(1-open));
  piece(g,rig.jaw,-13,6.5,27);g.restore();
  piece(g,rig.snout,-48.75,-28.4,94);
  gaze(g,true,4,open);g.restore();
}
function forepaw(g,curl){
  g.save();g.rotate(.34*curl-.12);
  piece(g,rig.grip,-12,-24.57,24);
  for(var k=-1;k<=1;k++){
    var x=k*5;
    poly(g,'#18131c',[x-2,7,x+1,7,x+1.8,11,x-2,16,x-1,11]);
    poly(g,'#b9a78b',[x-1.5,7,x+.4,8,x+1,11,x-2,16,x-.5,11]);
    poly(g,pale,[x,8,x+1,11,x-2,16,x+.35,11]);
  }
  g.restore();
}
function bell(g,x,y,r,a){
  g.save();g.translate(x,y);g.scale(r,r);g.rotate(a);
  dot(g,ink,0,-1,2.4);dot(g,'#ab6330',0,-1,1.4);
  dot(g,ink,0,4,6.5,6);dot(g,'#ad4c29',0,4,5.5,5);
  dot(g,gold,-.45,3,4.9,4);dot(g,pale,-2,2.2,1.5,1.2);
  poly(g,ink,[-6,5,-1,6,-1,8,1,8,1,6,6,5,4,7,0,8,-4,7]);
  dot(g,ink,0,5,1.3);g.fillStyle=ink;g.fillRect(-.6,5,1.2,4);g.restore();
}

function smooth(t){
  t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);
}
function skin(g,t,pull){
  var split=smooth((t-.19)/.28),rush=smooth((t-.67)/.27),fling=smooth((t-.84)/.57);
  pair(g,function(g,side){
    var k=side===1?1:.86,base=split*5+pull*9+34*rush+45*fling;
    g.save();
    g.translate(base,(fling*fling*60-22*Math.sin(fling*Math.PI))*k-side*pull*3);
    g.rotate(k*(.11*pull+.33*rush+fling*1.26));
    g.globalAlpha*=1-smooth((t-1.02)/.35);
    var teeth=[0,-36,-1,-32,2,-26,-1,-21,3,-14,-1,-9,3,-4,0,1,1,6,-2,12,2,11,-1,22,2,28,0,32];
    var seam=teeth.map(function(n,i){return i%2?n:n*split;});
    g.save();g.beginPath();g.moveTo(0,-48);
    for(var i=0;i<seam.length;i+=2)g.lineTo(seam[i],seam[i+1]);
    g.lineTo(0,59);g.lineTo(57,59);g.lineTo(57,-48);g.closePath();g.clip();
    chest(g,false,9,0);ram(g,3,t>.36?null:0);
    g.restore();
    if(split){
      g.save();g.globalAlpha*=split;
      g.beginPath();g.moveTo(0,-36);
      for(i=2;i<seam.length;i+=2)g.lineTo(seam[i],seam[i+1]);
      g.lineWidth=2;g.strokeStyle='#34202c';g.stroke();g.lineWidth=.65;g.strokeStyle='#cfac8b';g.stroke();
      for(i=0;i<9;i++){
        var y=i*6.9-26,thread=Math.sin(i*31+side)*2;
        g.save();g.translate(1.2,y-2);g.rotate(.75+thread*.18);piece(g,rig.tuft,-1,0,4.7);g.restore();
        if(t<.68+i*.019){
          var cord=base*(.74+Math.sin(i*4)*.14);
          g.beginPath();g.moveTo(1,y);g.quadraticCurveTo(-cord,y+6-thread,-base-3,y+thread+side*(3+base*.11)*pull);g.lineWidth=.45;g.strokeStyle='#e7cfb8';g.stroke();
        }
      }
      g.restore();
    }
    g.restore();

    var down=smooth((t-1.14)/.4);
    var grip=smooth((t-.18-(side+1)*.048)/.14);
    if(grip>0&&t<1.55){
      var paw=(pull*9+rush*20+split*6)*(1-down)+(side>0?20:11)*down;
      g.save();g.translate(paw+1,(5+side*4+7*pull-2*rush+14*fling)*(1-down)+39*down);
      g.rotate(-1.32+pull*.32+rush*.88+fling*.32);
      g.scale(grip,grip);g.globalAlpha*=1-smooth((t-1.35)/.2);
      forepaw(g,split-rush);g.restore();
    }
    for(i=0;i<13&&rush>0&&t<1.54;i++){
      var f=smooth((t-.69-i*.006)/.85),dx=12+f*(32+i*5),dy=5+Math.cos(i*34)*36*f+31*f*f-16*Math.sin(f*4);
      g.save();g.translate(dx,dy);g.rotate(f*(i-5));g.globalAlpha*=1-f;
      piece(g,rig.tuft,-1,-4,2+i%4);g.restore();
    }
  });
  if(t>.36&&t<1.37){
    g.save();g.globalAlpha*=1-fling;
    g.translate(-41*fling-7*pull,29+46*fling*fling+3*pull);g.rotate(fling*8);piece(g,rig.bronze,-5,0,10);g.restore();
  }
}
function reveal(g,t){
  var pull=smooth((t-.34)/.19),jump=smooth((t-.72)/.25);
  var roar=jump*(1-smooth((t-1.26)/.49)),land=smooth((t-1.26)/.66);
  var size=1+.48*smooth(t/.35)+.86*jump-.34*smooth((t-1)/.23)-1*land;
  var shiver=Math.sin(78*t)*pull*(1-jump);
  g.save();g.translate(shiver*1.8,-51+3*pull-6*roar-2*land);g.scale(size,size);
  g.save();g.translate(0,51);
  if(t<.73){g.globalAlpha*=1-smooth((t-.51)/.22);legs(g,false,0,0);}
  else {g.globalAlpha*=smooth((t-1.34)/.2);legs(g,true,0,0);}
  g.restore();
  if(t>.29){
    g.save();g.globalAlpha*=smooth((t-.29)/.19);
    g.save();g.globalAlpha*=jump;chest(g,true,9,0);g.restore();
    if(t<.93){
      var z=1-jump;
      g.save();g.globalAlpha*=z;dot(g,'#070710',0,3,13+14*jump,29);
      g.scale(1.12,1.19);gaze(g,true,4,1);g.restore();
    }
    g.globalAlpha*=jump;g.translate(0,-5*roar);
    maw(g,.06+roar*.94,.8+roar*.22);
    g.restore();
  }
  if(t<1.7)skin(g,t,pull);
  g.restore();
}
A.boss=function(g,c,t,phase,elapsed,cast,slam,hit,walk,still,fade,from){
  if(!rig)prepare();
  var dark=phase===4;
  if(still){walk=hit=slam=0;}
  var beat=still?0:Math.sin(t*3),brace=still?0:cast*cast;
  g.save();g.imageSmoothingEnabled=false;g.scale(c/22,c/22);g.globalAlpha*=1-(fade||0)*.86;
  if(!rig){

    dot(g,'#17131e',0,-38,33,35);
    if(!dark)pair(g,function(g){dot(g,'#745137',27,-54,17);dot(g,ink,26,-51,10);});
    g.translate(0,-42);g.scale(1.45,1.45);gaze(g,dark,phase,0);
  }else if(dark&&!still&&elapsed>=0&&elapsed<1920){
    reveal(g,elapsed/1000);
  }else{
    g.translate(0,(fade||0)*8);
    legs(g,dark,walk,brace);
    var y=-42+beat+brace*2+slam*3-hit*2.2;
    chest(g,dark,y,walk*.044);
    g.translate(walk*1.75,y+(dark?-8:-9)+beat*.57+brace*2+slam*2-hit*2.4);
    g.rotate(beat*.013+walk*.053+hit*.086);
    if(dark)maw(g,.06+.65*brace+.28*slam+.06*hit,.8+brace*.045+slam*.10);
    else ram(g,phase,beat*.19+walk*.5+hit*.66,from);
  }
  g.restore();
};
A.sky=function(g,w,h,t,dark){
  var f=g.createLinearGradient(0,0,0,h);
  f.addColorStop(0,dark?'#110d23':'#11203c');f.addColorStop(1,dark?'#852442':'#ca7973');
  g.fillStyle=f;g.fillRect(0,0,w,h);
  var x=w*.76,y=h*.26;
  dot(g,dark?'#ff80602a':'#fff6da22',x,y,w*.124);
  dot(g,dark?'#f05b42':'#ffe5b8',x,y,w*.088);
  for(var i=0;i<24;i++){
    var z=i/21*w,b=h*(.53+.085*Math.cos(i*.65)+.06*Math.sin(i*7));
    poly(g,'#35334c',[z-.2*w,h,z,b,z+.2*w,h]);
    poly(g,'#958896',[z-.04*w,b+.09*h,z,b,z+.045*w,b+.1*h,z,b+.036*h]);
  }
  for(i=0;i<51;i++){
    g.fillStyle=dark?'#ffae817d':'#fff5daba';
    g.fillRect(((Math.sin(i*17)*.45+.5)*w+t*(4+i%7))%w,((Math.cos(i*31)*.45+.55)*h+t*(11+i%10))%h,i%3?1:2,2);
  }
};


var pass,towerX=.37,towerBase=.51,towerH=.29;
function ridge(g,w,h){
  if(pass&&pass.width===w&&pass.height===h){g.drawImage(pass,0,0);return;}
  pass=document.createElement('canvas');pass.width=w;pass.height=h;
  var b=pass.getContext('2d');
  if(D.scene6kit)D.scene6kit.hanbit(b,w*towerX,h*towerBase,h*towerH,{
    c:['#35273f','#75607a','#edc3a4'],win:'#ffe9b4',beacon:'#ff7851'
  });
  function pine(x,y,H,far){
    var dark=far?'#32384f':'#161c31',frost=far?'#7d8199':'#b2bfd7';
    b.fillStyle=dark;b.fillRect(x-H*.021,y-H,H*.042,H);
    for(var i=0;i<8;i++){
      var m=H*(.08+i*.112),l=m*(.2+.045*cosine(x+i)),r=m*(.19+.06*cosine(x-i)),z=y-H+m;
      poly(b,dark,[x-l,z,x-1,z-H*.21,x+r,z+2,x+r*.23,z-1,x,z+3]);
      poly(b,frost,[x-l,z,x-1,z-H*.17,x+.58*r,z-H*.054,x+1,z-H*.074,x-l*.67,z-H*.018,x-l*.52,z-H*.047]);
    }
  }
  function cosine(i){return Math.cos(i*47);}
  for(var i=0;i<70;i++){
    var x=i*w/69,k=cosine(i*2.61);
    pine(x,h*(.595+.013*k),h*(.064+.041*k),true);
  }
  for(i=0;i<24;i++){
    var q=i/23;
    pine(q*w,h*(.634+.028*cosine(i)),h*(.095+.059*cosine(1.78*i)+.14*Math.abs(2*q-1)));
  }
  var drift=b.createLinearGradient(0,h*.57,0,h*.815);
  drift.addColorStop(0,'#ffe9ce');drift.addColorStop(.19,'#c5c5d5');drift.addColorStop(.5,'#6f7f9f');drift.addColorStop(1,'#11192f');
  b.fillStyle='#11192f';b.fillRect(0,h*.65,w,h);
  for(i=0;i<w;i++){
    var top=h*(.59+.03*Math.sin(i*5/w)+.008*cosine(i*.002));
    b.fillStyle=drift;b.fillRect(i,Math.round(top),1,h*.31);
    b.fillStyle='#bcd0df';b.fillRect(i,Math.round(top)+1,1,1);
  }
  for(i=0;i<530;i++){
    var f=i/530,d=cosine(i*11.51);
    b.fillStyle=i%3?'#28354f3d':'#fff0dd90';
    b.fillRect(w*(.5+.5*d),h*(.639+.132*f),1+f*f*(8+7*cosine(i)),f>.77?2:1);
  }
  g.drawImage(pass,0,0);
}

A.lantern=function(g,x,y,u){
  g.save();g.translate(x,y);g.scale(u,u);
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
  rect(ink,-6,-8,12,16);rect(ink,-4,-10,8,20);
  rect('#9e3040',-5,-7,10,9);rect('#ef5441',-4,-7,8,8);
  rect('#ff9454',-3,-6,6,6);rect('#ffdc90',-2,-5,4,5);
  rect('#153462',-5,1,10,6);rect('#19699b',-4,1,8,6);rect('#73cadd',-2,1,4,5);
  rect('#843631',-5,0,10,1);rect(gold,-3,0,6,1);
  rect(gold,-4,-9,8,1);rect('#cc8046',-3,8,6,1);
  rect('#fcb456',-1,10,2,2);rect('#bb293a',-1,12,2,4);
  g.restore();
};
function blossom(g,x,y,r,t){
  if(t<=0||t>=1.55)return;
  g.save();g.translate(x,y);
  var rise=1-Math.exp(-3.7*t);
  g.globalAlpha*=.88*(1-smooth((t-.3)/1.25));
  for(var i=0;i<28;i++){
    var a=Math.PI*i/14,span=r*(i%2?.64:1);
    for(var j=0;j<4;j++){
      var k=Math.max(0,t-.045*j),d=span*rise*(1-j*.068);
      g.fillStyle=j===0?pale:i%2?'#ffcb72a0':'#ff6e57c0';
      g.fillRect(Math.round(Math.cos(a)*d),Math.round(Math.sin(a)*d+.46*r*k*k),j?1:2,j?1:2);
    }
  }
  g.restore();
}
A.intro=function(g,w,h,t,calm,label){
  var c=Math.min(w/11,h/14);
  A.sky(g,w,h,calm?0:t,false);
  var still=calm||D.fxLite(),u=c/13,size=c*1.54,scale=size/22;
  if(!still){
    blossom(g,w*.19,h*.345,c*1.27,t-.55);
    blossom(g,w*.628,h*.36,c*1.14,t-1.69);
    blossom(g,w*.21,h*.295,c*1.36,t-3.02);
    blossom(g,w*.56,h*.305,c*1.14,t-5.23);
    blossom(g,w*.18,h*.34,c*1.5,t-6.46);
  }
  ridge(g,Math.round(w),Math.round(h));
  var y=h*.128;
  for(var side=-1;side<=1;side+=2){
    var x=w*(.5+side*.392);
    g.fillStyle=ink;g.fillRect(x-u*.52,0,u*1.04,y);
    dot(g,'#ff983019',x,y,13*u);dot(g,'#ffc8691a',x,y,10*u);
    A.lantern(g,x,y,u);
  }
  var from=still?null:{t:t,edge:h*towerH*.105/(scale*.88),offset:w*(.5-towerX)/(scale*.88),
    y:((towerBase-towerH*.51-.7)*h/scale+51)/.88};
  dot(g,'#202336ad',w*.5,h*.695,3.2*c,.36*c);
  g.save();g.translate(w/2,h*.7);
  A.boss(g,size,t,1,0,0,0,0,0,still,0,from);g.restore();
  for(var i=0;i<38;i++){
    g.fillStyle=i%3?'#fff8db68':'#fff8dbc4';
    g.fillRect((w*(i*.616%1)+(calm?0:t*7))%w,h*.72*((Math.sin(i*52)+1+(calm?0:t*.066))%1),2,2);
  }
  label(g,'2027 · 붉은 양의 해',w/2,h*.098,Math.round(c*.49),'#ffcb8b',w*.62);
  label(g,'새해 첫 종',w/2,h*.18,Math.round(c*1.05),pale,w*.9);
  label(g,'첫 종이 울리자 새해 소원이 날아올랐다.',w/2,h*.8,15,'#fff7dc',w*.94);
  if(still||t>1.6){
    g.save();if(!still)g.globalAlpha*=smooth((t-1.6)/.5);
    label(g,'붉은 소원 끈이 양의 두 뿔에 감겼다.',w/2,h*.8+23,15,'#ffba8b',w*.94);
    g.restore();
  }
  label(g,'붉은 칸을 벗어나 다음 공격으로 반격하세요.',w/2,h*.915,13,'#c8f8ff',w*.95);
};
A.link=function(g,c,p,f,still){
  var left=p.safe[4],right=p.safe[13];
  if(!left||!right)return;
  g.save();g.scale(c,c);g.globalAlpha=1-f*f;
  var x=left.x+.5,y=left.y+.5,dx=right.x-left.x,dy=right.y-left.y;
  g.lineWidth=.13;g.strokeStyle='#0a526e';g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();
  g.lineWidth=.047;g.strokeStyle='#9dffe8';g.stroke();
  for(var i=0;i<2;i++){
    var k=still?i:i?1-f:f;
    dot(g,pale,x+dx*k,y+dy*k,.12);
    bell(g,x+dx*i,y+dy*i-.18,.068,still?0:Math.sin(19*f)*.3);
  }
  g.restore();
};
A.frost=function(g,c,mine,ms,broken,still){
  g.save();g.scale(c,c);
  g.fillStyle=ms>1350?'#96ddff28':'#8dddfc55';g.fillRect(0,4,11,10);
  g.strokeStyle=broken?'#ff7160':'#ccfaff';g.lineWidth=.045;
  g.translate(mine.x+.5,mine.y+.5);
  for(var i=0;i<6;i++){
    g.rotate(Math.PI/3);
    var d=still?1:Math.min(2,.9+Math.max(0,ms-1350)/830);
    g.beginPath();g.moveTo(0,.49);g.lineTo(0,d);g.moveTo(-.15,d-.34);g.lineTo(0,d-.17);g.lineTo(.15,d-.34);g.stroke();
  }
  g.restore();
};
A.lamp=function(g,v,cast,still){bell(g,v.x+.5,v.y+.35,.064,still?0:.18*Math.sin(cast*6));};
A.tiles=function(g,p,cast,fire,still){
  var f=still?0:cast;g.fillStyle='#ffdfb9';
  g.strokeStyle=fire?'#fff3d4':'#ffc28d';g.lineWidth=.06;
  for(var y=4;y<=13;y++)for(var x=0;x<=10;x++){
    if(!p.mask[11*y+x]||(x+y)%3)continue;
    g.save();g.translate(x+.5,y+.5);
    if(p.move===13||p.move===14){
      g.rotate((p.move===13?1:-1)*((p.day+Math.floor(p.i/4))%2?-1:1)*Math.PI/4);
      for(var j=-1;j<=1;j++)g.fillRect(j*.15,-.25,.053,.5);
    }else if(p.push){
      if(p.radial)g.rotate(Math.atan2(p.origin.x-x,y-p.origin.y));
      poly(g,'#ffdfb9',[-.23,-.12,0,.03,.23,-.12,0,.21]);
    }else if(p.breakable){
      g.rotate(Math.PI/4);g.strokeRect(-.17,-.17,.34,.34);
    }else{
      g.beginPath();g.arc(0,0,.08+.22*f,0,Math.PI*2);g.stroke();
    }
    g.restore();
  }
};
A.strike=function(g,c,p,fire){
  g.save();g.scale(c,c);
  var x=p.origin.x+.5,y=p.origin.y+.5;
  g.globalAlpha=fire;g.lineWidth=.095;g.strokeStyle='#ffdfbc';
  g.beginPath();
  for(var j=4;j<=13;j++)for(var i=0;i<11;i++)if(p.mask[j*11+i])g.rect(i,j,1,1);
  g.clip();
  if(p.move===13||p.move===14||p.move===12){
    var sign=((p.day+Math.floor(p.i/4))%2?1:-1)*(p.move===13?-1:1);
    for(i=-12;i<24;i++)if(i%2===0){
      var a=i+sign*(1-fire)*4;
      poly(g,'#ffbfa5',[a,4,a+.26,4,a+sign*9,14]);
    }
  }else if(p.move===0||p.move===9||p.move===10){
    for(i=0;i<11;i++)poly(g,pale,[i+.24,4,i+.58,5,i+.25,5+11*(1-fire)]);
  }else{
    for(i=0;i<4;i++){
      g.beginPath();g.arc(x,y,(1-fire)*12+i*.64,0,Math.PI*2);g.stroke();
    }
  }
  g.restore();
};

A.contact=function(g,c,x,y,bx,by,kind,f,still){
  var col=kind===3?'#65ffed':kind===2?'#ffba5e':'#b2dbff';
  g.save();g.translate(bx,by);g.rotate(Math.atan2(y-by,x-bx));g.scale(c,c);
  g.globalAlpha=1-f;
  if(!still){
    var len=Math.hypot(y-by,x-bx)/c;
    poly(g,col+'88',[0,0,Math.max(0,len-.35),-.035,len*.45,.085]);
    for(var j=0;j<(kind===1?5:9);j++){
      g.rotate(2.41);
      var d=.09+f*(j%3*.38+.67);
      poly(g,j%2?pale:col,[d,0,d+.45*(1-f),.07,d,.1]);
    }
  }
  if(!still){
    g.rotate(.45);
    var len2=(kind===1?.72:1.21)*(1-f);
    poly(g,col,[-len2,0,0,-.17,len2,0,0,.17]);
    poly(g,pale,[0,-len2*.64,.13,0,0,len2*.64,-.13,0]);
  }
  dot(g,col,0,0,.20*(1-f)+.035);dot(g,'#fff8e0',0,0,.11);
  g.restore();
};
})(DS);


(function(D){
'use strict';
var A=D.sunRaid.bell.art,pi=Math.PI,night='#05060e',warm='#fff5bc';
function clamp(n){return Math.min(1,Math.max(0,n));}
function ease(n){n=clamp(n);return n*n*(3-2*n);}
function path(g,a){
  g.beginPath();g.moveTo(a[0],a[1]);
  for(var i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
  g.closePath();
}
function fill(g,c,a){path(g,a);g.fillStyle=c;g.fill();}
function oval(g,c,x,y,w,h){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.fill();
}
function bloom(g,x,y,r,col,a){
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,col);f.addColorStop(1,col+'00');
  g.save();g.globalAlpha*=a;g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);g.restore();
}
A.weather=function(ms,phase,course,p,still){
  var span=course.reveal/3,age=(ms-(phase-1)*span)/1000;
  var dt=p?(ms-p.hit)/1000:10,change=phase>1&&age<2.06;
  var rain=p&&p.rocks.length&&dt>=-1.58&&dt<.98;
  var rift=p&&[1,2,3,6,9,10].indexOf(p.move)>=0&&dt>=-.31&&dt<1.12;
  var eye=change&&phase<4?ease(age/.36)*ease((1.97-age)/.39):0;
  var depth=phase>=3?1:Math.max(change?ease((2.06-age)/.56):0,rain?ease((dt+1.58)/.64)*ease((.98-dt)/.7):0);
  if(!depth&&!rift&&!rain)return null;
  return {t:still?0:ms/1000,phase:phase,age:age,change:change,p:p,dt:dt,depth:depth,eye:eye,still:still,
    rain:!still&&!!rain,rift:!still&&!!rift};
};

function gaze(g,s){
  var a=s.age,red=s.phase===3,light=red?'#e8340a':'#ffc332';
  g.save();
  g.globalAlpha*=s.still?.78:s.eye;
  g.scale(1,s.still?1:.12+.88*s.eye);
  var rim=[-5.9,-.46,-4.2,-.92,-1.85,-1.28,1.24,-1.32,3.8,-.94,5.9,-.36,4.4,.48,2.08,1.22,-.4,1.38,-2.4,1.16,-4.38,.54];
  fill(g,'#391322',rim);
  g.scale(.97,.87);fill(g,light,rim);g.clip();
  var iris=g.createLinearGradient(0,-1.45,0,1.4);
  ['#320d1d',red?'#801815':'#ad451a',light,red?'#ff9130':warm,red?'#b51c18':'#d35f13'].forEach(function(c,i){iris.addColorStop(i*.25,c);});
  g.fillStyle=iris;g.fillRect(-6,-2,12,4);
  g.translate(s.still?0:1.2*(1-ease((a-.2)/.49))-.22*ease((a-1.16)/.15),0);
  oval(g,'#692017',0,0,3.63,2.77);
  oval(g,iris,0,0,3.47,2.69);
  for(var i=0;i<105;i++){
    var b=i*2*pi/105,n=Math.sin(137*i),x=Math.cos(b),y=Math.sin(b);
    var v=1.78+n*.32;
    fill(g,n>.2?'#6a14167d':'#fff2a974',[x*v,y*.33,x*3.61,y*1.79,x*3.52-y*.19,y*1.56]);
  }
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    for(var j=0;j<5;j++){
      var z=3.17+j*.39;
      fill(g,'#570f16b3',[z,.12,z+.12,-.34,z+.26,.17,z+.43,-.06,z+.29,.34,z+.11,-.03]);
      fill(g,'#ffdf9166',[z,.18,z+.3,.12,z+.13,.35,z-.15,.84]);
    }
    g.restore();
  }
  g.save();g.scale(s.still?1:.9+.1*ease((a-.28)/.23),s.still?1:1.83-.93*ease((a-.37)/.19));
  fill(g,'#fe6c14',[-2.94,-.33,2.88,-.36,3.2,.06,2.54,.33,-2.73,.35,-3.15,0]);
  fill(g,'#06040c',[-3.14,-.07,-2.73,-.32,1.9,-.30,2.81,-.26,3.08,.02,2.64,.28,-1.6,.29,-2.86,.21]);
  g.restore();
  fill(g,'#ffedbbbe',[-2.48,-.86,-1.92,-.98,-1.55,-.41,-2.22,-.26]);
  oval(g,'#fffcec',-1.6,-.36,.15,.13);oval(g,'#fff4c3',2.38,.42,.38,.078);
  g.restore();
  g.save();g.globalAlpha*=s.still?.7:s.eye;
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    fill(g,'#0d080e',[0,-1.76,5.9,-2,6,-.19,4.5,-.61,4.72,-.24,3.05,-.79,3.21,-.55,1.61,-.99,0,-1.11]);
    fill(g,'#873821',[0,-1.15,1.83,-1.21,3.67,-.78,1.31,-1.07]);
    fill(g,'#281522',[1.63,1.25,4.85,.4,5.88,-.34,5.91,.84,4.8,.73,5.1,1.15,3.64,.98,4.23,1.22,3.01,1.14]);
    fill(g,'#f8822c',[1.76,1.15,3.99,.68,4.96,.2,4.04,.79]);
    g.restore();
  }
  g.restore();
}
function abyss(g,s,top){
  var t=s.t,red=s.phase===4;
  g.save();g.globalAlpha=s.depth;
  var sky=g.createLinearGradient(0,-top,0,12);
  sky.addColorStop(0,'#010208');sky.addColorStop(.26,'#06040e');
  sky.addColorStop(.35,red?'#692139':'#302453');sky.addColorStop(.54,'#08071c91');sky.addColorStop(1,'#06051b82');
  g.fillStyle=sky;g.fillRect(-17,-top,45,30);
  bloom(g,3,2.6,4,red?'#d53d22':'#443cab',.36);
  for(var i=0;i<132;i++){
    var x=(i*2.781+11+t*.035)%15-2,y=Math.sin(i*793)*2.18+1.1+.22*(x-5),r=i%12?.032:.058;
    g.fillStyle=i%5?'#bbb5d7':'#fff0bf';g.fillRect(x,y,r,r);
    if(i%21===0){g.fillRect(x-.082,y,.23,.026);g.fillRect(x,y-.081,.027,.22);}
  }
  g.save();g.translate(5.5,1.62-top*.38);
  if(s.phase>=3&&s.eye<1){
    g.save();g.globalAlpha*=1-s.eye;
    g.translate(2.17,.3);
    var glow=red?'#ff3317':'#ac67fd';
    bloom(g,0,0,3.6,glow,.68);
    g.rotate(-.24);oval(g,glow,0,0,5.71,.18);
    oval(g,warm,0,0,1.41,1.41);oval(g,night,.04,.025,1.37,1.37);
    fill(g,glow,[-7,.12,-1.5,.05,-.21,.2,1.68,.06,6,-.16,1.37,.26,.24,.48,-1.51,.23]);
    fill(g,'#ffe4c8',[-5,.16,-1.64,.12,-.46,.21,1.24,.09,3.65,-.07,1.49,.17,-.5,.29]);
    g.restore();
  }
  if(s.eye)gaze(g,s);
  g.restore();g.restore();
}

function heave(g,ground,x,y,side,force,angle,ice){
  var d=ground.width/17;
  var block=[-1,-.42,-.59,-.86,.52,-.8,.91,-.44,1,.46,.32,.91,-.77,.66];
  var seed=Math.sin(91*x+y*13);
  g.save();g.translate(x,y);g.scale(side*(.81+.26*seed),.88+.2*Math.sin(y*7+x));
  g.rotate(seed*.34);
  fill(g,night,block);
  var hot=ice?'#75eafd':'#ff7934';
  fill(g,hot,[-.7,-.6,.75,-.44,.91,.24,.27,.64,-.48,.51]);
  g.translate(force*.28,-force);g.rotate(angle);
  var leg=.4+force*.54;
  fill(g,'#131028',[-1,-.6,1,.38,.73,leg+.38,-.14,leg+.72,-.83,leg+.44]);
  fill(g,ice?'#44658c':'#75313a',[-.76,.58,.32,.76,-.1,leg+.64,-.71,leg+.38]);
  fill(g,ice?'#20395d':'#44203a',[.36,.64,1,.29,.67,leg+.32,.02,leg+.7]);
  fill(g,hot,[-.79,.68,-.43,.79,-.12,leg+.51,-.53,1.07]);
  fill(g,hot,[.68,.54,.4,leg+.39,.31,leg+.53,.46,1.04]);
  g.save();g.scale(1,Math.cos(angle*1.35));path(g,block);g.clip();
  g.scale(side,1);g.drawImage(ground,(x+2)*d,(y-1)*d,2*d,2*d,-1,-1,2,2);
  g.fillStyle=ice?'#3898be7d':'#71344143';g.fillRect(-1,-1,2,2);g.restore();
  fill(g,'#26182b',[.12,.77,.49,.65,-.09,leg+.64,.22,1.12]);
  fill(g,'#251529',[-.5,.64,-.4,.76,-.54,leg+.26,-.51,1.11]);
  fill(g,ice?'#d1fdff':'#ffbe6b',[-.82,.55,.24,.82,.99,.32,.34,.91,-.57,.73]);
  g.restore();
}
function rupture(g,s,ground){
  var p=s.p,change=s.change&&s.age<1.85;
  var z=change?(s.age-.1)/1.63:s.dt,ice=change?s.phase===2:p.move===6;
  var impact=change||s.rain;
  g.save();

  if(change){
    g.beginPath();g.rect(-5,3.37,21,18);g.clip();
  }else{
    g.beginPath();
    for(var y=4;y<14;y++)for(var x=0;x<11;x++)if(p.mask[11*y+x])g.rect(x,y,1,1);
    g.clip();
  }
  var grow=ease((z+.22)*4.5)*ease((1.08-z)*2.4);
  g.globalAlpha=grow;
  if(grow===0){g.restore();return;}
  var col=ice?'#39ccff':'#fa411e';
  var ox=change?5.5:p.origin.x+.5,oy=change?7.1:p.origin.y+.51;
  for(var k=0;k<10;k++){
    g.save();g.translate(ox,oy);g.rotate(k*2.4);
    var len=(6+k%4)*grow;
    fill(g,night,[0,-.24,len*.46,.13,len*.5,-.28,len,-.12,len*.55,.06,len*.52,.62,0,.19]);
    fill(g,col,[0,-.09,len*.48,.19,len*.52,-.15,len,.02,len*.54,-.03,len*.5,.43]);
    fill(g,warm,[.07,.03,len*.48,.3,len*.52,-.1,len*.5,.37]);
    g.restore();
  }

  for(var i=0;i<6;i++)for(var j=0;j<6;j++){
    var bx=j*1.94+.49+.43*Math.cos(j*7+i*11),by=4.97+i*1.79+.53*Math.sin(i*3+j*2);
    if(change&&Math.sin(i*11+j*17)>.71)continue;
    if(change&&Math.abs(bx-5.5)<2.8&&by<9)continue;
    var dist=Math.hypot(bx-ox,by-oy);
    var a=z-.038*(!change&&p.move===2?8-dist:dist),v=ease(a*5.8)*ease((.79-a)*2.4);
    if(v<=0)continue;
    var sign=bx<ox?-1:1,seed=(13*i+29*j)%11/11;
    var lift=v*(.8+seed)*(impact?1.17:.86);
    heave(g,ground,bx,by,sign,lift,-v*(.21+seed*1.06),ice);
    g.save();
    var dx=bx+sign*v*seed,dy=by-1.85*lift;
    g.translate(dx,dy);g.rotate(6.2*seed+v*3.2);g.scale(.14+seed,.12+seed);dx=dy=0;
    fill(g,'#160d20',[dx-.21,dy,dx+.04,dy-.24,dx+.28,dy+.05,dx,dy+.32]);
    fill(g,ice?'#85d2ff':'#ffa254',[dx-.21,dy,dx+.04,dy-.24,dx+.12,dy]);g.restore();
  }
  g.restore();
}
A.upheaval=function(g,s,c,top,ground){
  g.save();g.scale(c,c);
  if(s.depth)abyss(g,s,top/c);
  if(!s.still&&(s.change&&s.age<1.85||s.rift||s.rain&&s.dt>0))rupture(g,s,ground);
  if(s.phase===4&&s.change&&!s.still){
    g.globalAlpha=.86*ease(s.age/.18)*ease((1.94-s.age)/.66);
    g.fillStyle=night;g.fillRect(-10,-top/c,32,28);
    if(s.age>.66)bloom(g,5.5,4.38,6,'#d92113',ease((s.age-.66)/.26));
  }
  g.restore();
};
function stone(g,f,spin){
  var l=4.6+f*2.8;
  for(var i=0;i<16;i++){
    var z=(spin*.98+22.9+i*.52)%3.65,u=(i%2?-1:1)*(.47+.69*Math.abs(Math.sin(i*33)))+Math.sin(i)*.23;
    fill(g,i%3?'#ff8427':'#fff1ad',[u,-z,u+.062,-z-.14,u+.028,-z-.27-i%5*.18]);
  }
  fill(g,'#fe390a63',[-1,.25,-1.45,-2,-.55,-l*1.14,.3,-l,.57,-l*1.52,1.52,-2,.87,.44]);
  fill(g,'#ee390f',[-1,.03,-1.16,-2.4,-.72,-2,-.64,-l,.07,-l*.62,.7,-l*1.26,.93,-2.1,1.26,-2.8,.94,.51]);
  fill(g,'#ffa818',[-1,0,-.81,-3.64,-.53,-2.27,.02,-l*.98,.49,-2.76,.79,-3.02,1,.17,.44,.98,-.39,.86]);
  fill(g,warm,[-.94,-.21,-.29,-3.78,-.12,-2,.41,-4.27,1,0,.46,1,-.55,.94]);
  g.rotate(spin);
  fill(g,'#36162a',[-.81,-.45,-.36,-.92,.44,-.72,.89,-.23,.73,.61,.06,.9,-.68,.63]);
  fill(g,'#bd3f1e',[-.78,-.42,-.36,-.9,.42,-.68,.18,-.12,-.31,.13]);
  fill(g,'#ffb33b',[-.78,-.42,-.37,-.9,.28,-.73,-.29,-.71]);
  fill(g,'#752539',[.24,-.11,.46,-.69,.88,-.23,.72,.46]);
  fill(g,'#ee5c21',[-.56,.62,-.24,.07,.34,-.15,.11,.1,.23,.53,0,.24,-.18,.22]);
  fill(g,'#f05620',[-.8,-.37,-.5,-.17,-.33,-.56,.2,-.57,-.21,-.4,-.37,-.09,-.27,.06]);
  fill(g,'#211326',[.24,.5,.51,.25,.74,.42,.58,.6,.42,.54]);
  fill(g,'#ffaf29',[.22,.5,.51,.22,.74,.4,.49,.34]);
  fill(g,'#fff5c1',[-.51,.46,-.27,.04,.23,-.07,-.18,.09]);
  fill(g,warm,[-.75,.48,-.55,.62,.14,.89,-.58,.84]);
}
A.rain=function(g,s,c){
  var p=s.p,t=s.dt;
  g.save();g.scale(c,c);
  p.rocks.forEach(function(v,i){
    var x=v.x+.5,y=v.y+.5,f=clamp(1+t/(1.46-.14*(i%3))),r=p.move===15&&i===2?1.53:p.move===11?.77:1;
    if(!f)return;
    g.save();g.translate(x,y);
    if(t<0){
      oval(g,'#39182794',0,.06,r*f*1.23,r*f*.58);
      var dist=(y+2.4)*(1-f*f);
      g.translate(dist*(x>5.5?.235:-.235),-dist);g.rotate(x>5.5?.231:-.231);
      var k=r*(.34+.66*f);
      g.scale(k,k);bloom(g,0,0,2.2,'#ff7d13',.65);
      stone(g,f,i-f*3.72);
    }else{
      g.globalAlpha=ease((.89-t)*1.8);
      var u=1-Math.pow(1-clamp(t/.75),3);
      bloom(g,0,0,r*(3+u),'#ff6218',1);
      g.lineWidth=.15*(1-u)+.04;g.strokeStyle=warm;
      g.beginPath();g.ellipse(0,0,r*(.41+u*3.7),r*(.31+1.46*u),0,0,2*pi);g.stroke();
      for(var j=-4;j<=4;j++){
        var h=(j%2?2.45:4.08)*r*Math.sin(pi*clamp((t+.06)/.81)),d=j*.64*u,w=.22+.36*(1-u);
        fill(g,j%2?'#ff6422':'#ffbe45',[d-w,0,d*1.73,-h,d+w,0]);
        fill(g,warm,[d-w*.77,0,d*1.56,-h*.69,d+w*.77,0]);
      }
      for(j=0;j<11;j++){
        var b=2.4*j+i,dx=Math.cos(b)*u*3.1,dy=Math.sin(b)*u*1.34-r*(.75+.45*(j%5))*Math.sin(pi*clamp(t/.75));
        fill(g,'#68212a',[dx-.14,dy,dx+.12,dy-.2,dx+.2,dy+.27]);
        fill(g,warm,[dx,dy,dx+.18,dy+.24,dx+.22,dy+.61]);
      }
      oval(g,warm,0,0,r*1.29*(1-u),.65*(1-u));
    }
    g.restore();
  });
  g.restore();
};
})(DS);


(function(D){
'use strict';
var R=D.sunRaid,A=D.sunArt,tau=Math.PI*2;
function circle(g,x,y,r,c){
  g.beginPath();g.arc(x,y,r,0,tau);g.strokeStyle=c;g.stroke();
}
function label(g,msg,x,y,size,c,width){
  g.font='bold '+size+'px sans-serif';g.textAlign='center';
  g.lineWidth=3;g.strokeStyle='#0c0d20';g.strokeText(msg,x,y,width);
  g.fillStyle=c;g.fillText(msg,x,y,width);
}
function spr(h,cache,step,flip,pose){
  var lk=h.lk&&D.hallLookOK(h.lk[0])?h.lk:[D.lookName(h.cls,h.tier,h.tk),''];
  var key=lk[0]+'|'+lk[1]+'|'+step+'|'+flip+'|'+pose;
  if(!cache[key])cache[key]=D.spriteCanvas(lk[0],lk[1]||'',{hd:1,step:step,flip:flip,pose:pose});
  return cache[key];
}

var grounds={};
function terrace(g,c,t,calm,art){
  var theme=art?'snow':'highland',ground=grounds[theme];
  if(!ground){
    var rows=['fffhhffhhhhffhhff','ffFffFfffffFfffFf','ff.Ff..rrr..fF.ff','wf.f...rrr...f.fw',
      'wff....rrr....ffw','wff...ddddd...ffw','wf....ddddd....fw','w.f..ddddddd..f.w',
      'w.f..ddddddd..f.w','wf...ddddddd...fw','wf....ddddd....fw','wff...ddddd...ffw',
      'wff....rrr....ffw','wf.f...rrr...f.fw','wfFff..rrr..ffFfw','wwwfff=====fffwww','wwwwww=====wwwwww'];

    if(art)rows=rows.map(function(row){return row.replace(/[rd]/g,'.');});
    var cv=D.paintMap({rows:rows,theme:theme,seed:art?2762:39,pois:[],decor:[]},0);
    ground=grounds[theme]=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;
    var m=ground.getContext('2d'),d=cv.width/17;
    m.drawImage(cv,0,0);
    var f=m.createLinearGradient(0,0,0,cv.height);
    f.addColorStop(0,'#0a0d28f5');f.addColorStop(.22,'#12143885');f.addColorStop(.57,'#18214252');f.addColorStop(1,'#080e2daf');
    m.fillStyle=f;m.fillRect(0,0,cv.width,cv.height);
    m.globalCompositeOperation='destination-in';f=m.createLinearGradient(0,0,0,3.6*d);
    f.addColorStop(0,'transparent');f.addColorStop(.56,'#ffffff33');f.addColorStop(1,'#fff');
    m.fillStyle=f;m.fillRect(0,0,cv.width,cv.height);
  }
  g.drawImage(ground,-3*c,0,17*c,17*c);
  g.save();g.translate(5.5*c,8.5*c);g.scale(c,c);
  g.strokeStyle='#fae5a342';g.lineWidth=.035;
  circle(g,0,0,3.83,g.strokeStyle);circle(g,0,0,3.68,g.strokeStyle);
  for(var i=0;i<8;i++){
    g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,3.95);g.lineTo(-.12,3.75);
    g.lineTo(0,3.39);g.lineTo(.12,3.75);g.closePath();g.stroke();
  }
  g.restore();
  for(var side=0;side<2;side++)for(i=0;i<2;i++){
    var x=(side?10.69:.31)*c,y=(i?13.78:3.87)*c;
    var pulse=calm?0:Math.sin(8*t+x)*.04;
    halo(g,x,y-.48*c,c*1.26,'#ff9c45',.55+pulse);
    g.fillStyle='#2b2333';g.fillRect(x-c*.095,y-c*.5,c*.19,c*.5);
    g.fillStyle='#b27b52';g.fillRect(x-c*.16,y-c*.5,c*.32,c*.1);
    if(art){art.lantern(g,x,y-.71*c,c*.038);continue;}
    g.fillStyle='#ff9934';g.beginPath();g.ellipse(x,y-c*.6,c*.11,c*(.22+pulse),.15,0,tau);g.fill();
    g.fillStyle='#fff4ac';g.beginPath();g.ellipse(x,y-c*.55,c*.063,c*.13,0,0,tau);g.fill();
  }
  return ground;
}
function halo(g,x,y,r,color,a){
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,a?color+Math.round(a*255).toString(16):color);f.addColorStop(1,color.slice(0,7)+'00');
  g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);
}

function bolt(g,c,x,y,ms,calm){
  if(ms==null||ms<0||ms>=2050)return;
  g.save();
  g.globalAlpha=Math.min(1,(2050-ms)/450);
  if(!calm&&ms<1050){
    var f=ms/1050;
    g.save();g.translate(x,y);g.scale(c,c);g.globalAlpha=1-f*f;
    g.lineCap='round';g.lineJoin='round';
    g.beginPath();
    for(var side=-1;side<=1;side++){
      var dx=side*.65;
      g.moveTo(dx*2,-y/c-1);g.lineTo(dx-.25,-3.1);g.lineTo(dx+.23,-3.32);
      g.lineTo(-.35+dx*.6,-1.9);g.lineTo(.33+dx*.4,-2.1);g.lineTo(0,0);
    }
    g.lineWidth=.34;g.strokeStyle='#fa341899';g.stroke();
    g.lineWidth=.15;g.strokeStyle='#ffad37';g.stroke();
    g.lineWidth=.055;g.strokeStyle='#ffffdb';g.stroke();
    g.scale(1,.36);g.lineWidth=.08;circle(g,0,0,.5+1.9*f,'#ffdd7f');
    g.restore();
  }
  label(g,'전능한 신 찡규민의 불벼락',5.5*c,1.25*c,Math.round(c*.55),'#ffdf83',9.5*c);
  g.restore();
}
function shadowKing(g,x,y,c,cast,hit,t){
  var s=D.mon6.art('duskking',240,{pose:hit>.5?'hit':cast>.1?'cast':''});
  var h=c*(4.05+.06*Math.sin(t*2)),w=h*s.width/s.height;
  halo(g,x,y-c*1.95,2.6*c,cast>.1?'#b388ffbb':'#7364c7ac');
  g.drawImage(s,x-w/2,y-h+c*.07,w,h);
}

function cut(g,x,y,c,v,dt,own){
  var k=dt/480,angle=v.kind===2?1.34:v.kind===3?-.8:.66;
  g.save();g.translate(x,y);g.rotate(angle);
  var color=v.kind===3?'#49ffe5':v.kind===2?'#ff9938':'#b4d8ff';
  g.globalAlpha*=(1-k)*(own?1:.34);
  g.scale(c*(own?1.1:.6),c*(v.kind===2?1.6:1));
  for(var i=0;i<2;i++){
    g.fillStyle=i?'#ffffde':color;
    g.beginPath();g.moveTo(-1.4,.2);
    g.quadraticCurveTo(-.3,-.5,Math.min(1.6,k*8-1),.1);
    g.quadraticCurveTo(-.2,i?-.32:.02,-1.4,.2);g.fill();
  }
  if(own&&k>.18){halo(g,0,0,.64,color);g.fillStyle='#fffffa';g.fillRect(-.035,-.6,.07,1.2);}
  g.restore();
}

function locate(e,from,to){
  var out=Object.assign({},e);
  if(e.from)out.from=[from.x,from.y];
  if(e.tiles)out.tiles=e.tiles.map(function(xy){
    var ally=e.sk&&D.SKILLS[e.sk]&&D.SKILLS[e.sk].tg==='ally',dest=ally?from:to;
    return [dest.x+xy[0]-5,dest.y+xy[1]-(ally?3:2)];
  });
  return out;
}
function effects(fight,peer){
  var v=new D.View(document.createElement('canvas')),last=0;
  v.setScene(fight.sim,{rows:fight.rows,theme:'moon',seed:37,pois:[],decor:[]});
  v.pace=v.spd=v.spdV=1;v.skillPreview=true;v.onScreen=function(){return true;};
  if(peer)v.sfx=function(){};
  v.float=function(){return {};};
  return function(g,c,t,calm,from,to,warn){
    var dt=Math.max(0,Math.min(.1,(t-last)/1000));last=t;
    v.W=11*c;v.H=14*c;v.k=v.k0=c/16;v.time+=dt;v.calmN=calm;v.lite=D.fxLite();v.fxK=v.lite?.55:1;
    v.vu.fighter.x=from.x;v.vu.fighter.y=from.y;
    v.vu.sun.x=to.x;v.vu.sun.y=to.y;
    v.skClock();
    var events=fight.drain().filter(function(e){return /^(skill|beat|ultPulse|seqEnd|atk|hit|buff|heal|shd|gearfx)$/.test(e.t);});
    if(events.length)v.handle(events.map(function(e){return locate(e,from,to);}));
    v.skFrame(dt);
    g.save();g.beginPath();g.rect(0,0,11*c,14*c);g.clip();g.globalAlpha=peer?(warn?.36:.62):warn?.66:1;
    g.scale(c/16,c/16);
    v.skDraw(g,0);v.drawFx(g,dt);v.skDraw(g,1);
    g.restore();
  };
}

function wrath(g,p,c,fire,t){
  var f=1-fire,i,j,x,y,k=p.k;
  g.save();g.beginPath();
  for(y=4;y<14;y++)for(x=0;x<11;x++)if(p.mask[y*11+x])g.rect(x*c,y*c,c,c);
  g.clip();g.globalAlpha=fire;g.lineJoin='round';
  g.strokeStyle=k===0?'#abebff':'#ffed94';g.lineWidth=c*.13;
  if(!k){
    for(i=0;i<11;i++)if(p.mask[44+i]){
      g.beginPath();g.moveTo((i+.5)*c,4*c);
      for(j=0;j<28;j++)g.lineTo((i+.5+.37*Math.sin(j*7.6+f*21+i))*c,(4+j*.4)*c);
      g.stroke();
    }
  }else if(k===1||k===5){
    for(y=4;y<14;y++)for(x=0;x<11;x++)if(p.mask[y*11+x]){
      g.save();g.translate((x+.5)*c,(y+1)*c);g.scale(c,c);
      for(i=-1;i<=1;i++){
        g.fillStyle=i===0?'#fff9af':k===5?'#cc304d':'#ff5d17';
        g.beginPath();g.moveTo(i*.26-.21,0);g.lineTo(i*.32+.14*Math.sin(14*t+x+y+i),-.73-f*.82);
        g.lineTo(i*.26+.21,0);g.fill();
      }
      g.restore();
    }
  }else if(k===2){
    var slope=p.origin.x<5?-1:1;
    for(i=-14;i<=28;i++){
      g.beginPath();g.moveTo((i+f)*c,0);g.lineTo((i+f+15*slope)*c,15*c);g.stroke();
    }
  }else if(k===3){
    for(i=0;i<4;i++)circle(g,(p.origin.x+.5)*c,(p.origin.y+.5)*c,c*(i*1.6+f*4),i%2?'#ffeda4':'#5b1940');
  }else{
    g.fillStyle='#4c123a';g.strokeStyle='#fff8ad';g.lineWidth=c*.07;
    for(i=0;i<14;i++){
      x=(i+.5)*c;
      if(p.across){g.fillRect(0,x-c*.42,11*c,.84*c);g.strokeRect(0,x,11*c,.02*c);}
      else{g.fillRect(x-c*.42,4*c,.84*c,10*c);g.strokeRect(x,4*c,.02*c,10*c);}
    }
  }
  g.restore();
}

function lances(g,p,cast){
  for(var x=0;x<11;x++){
    if(!p.mask[44+x])continue;
    var start=x;
    while(x<10&&p.mask[45+x])x++;
    var cx=(x+start+1)/2;
    g.save();g.translate(cx,4);
    var w=x-start+1,beam=g.createLinearGradient(-.5*w,0,.5*w,0);
    beam.addColorStop(0,'#47182800');beam.addColorStop(.5,'#fff3ac65');beam.addColorStop(1,'#47182800');
    g.fillStyle=beam;g.fillRect(-.5*w,0,w,10);
    g.beginPath();g.moveTo(0,0);
    for(var j=1;j<=42;j++)g.lineTo(.14*Math.sin(67*j+x+cast*11)+.09*Math.sin(17*j+cast*33),j*.24);
    g.strokeStyle='#ffe0b9bb';g.lineWidth=.038;g.stroke();
    g.translate(0,.92+cast*.83);
    g.fillStyle='#68152d';g.strokeStyle='#ffc689';g.lineWidth=.042;
    g.beginPath();g.moveTo(0,.88);g.lineTo(-.32,-.32);g.lineTo(0,-.15);g.lineTo(.32,-.32);g.closePath();g.fill();g.stroke();
    g.fillStyle='#fff9be';g.beginPath();g.moveTo(0,.88);g.lineTo(-.09,-.06);g.lineTo(0,-.9);g.lineTo(.09,-.06);g.fill();
    g.restore();
  }
}
function embers(g,cast){
  g.fillStyle='#ff9e32ac';
  for(var j=0;j<115;j++){
    var x=(j*7.31)%11,y=4+(j*3.47+20-2.5*cast)%10;
    var h=.06+.37*((j*7.13)%1);
    g.beginPath();g.moveTo(x-.06,y);g.lineTo(x+.08,y-h);g.lineTo(x+.04,y+.04);g.fill();
    g.fillStyle=j%3?'#fff6a5':'#ffa03c';
  }
}

function danger(g,p,c,cast,fire,still){
  var k=p.k,o=p.origin,slash=o.x<5?-1:1;
  g.save();g.scale(c,c);
  var wall=new Path2D(),tiles=new Path2D(),seams=new Path2D();
  function hot(x,y){return R.inside(x,y)&&p.mask[11*y+x];}
  function edge(x,y,x1,y1,out){
    var path=out?wall:seams;
    path.moveTo(x,y);path.lineTo(x1,y1);
  }
  for(var y=4;y<14;y++)for(var x=0;x<11;x++){
    if(!hot(x,y))continue;
    tiles.rect(x,y,1,1);
    edge(x,y,x+1,y,!hot(x,y-1));edge(x,y,x,y+1,!hot(x-1,y));
    if(!hot(x+1,y))edge(x+1,y,x+1,y+1,true);
    if(!hot(x,y+1))edge(x,y+1,x+1,y+1,true);
  }
  g.save();g.clip(tiles);
  var danger=k===4?'#8f123e':k===3?'#a10e40':'#cb162d';
  g.globalAlpha=fire?(p.move!=null?.09+.34*fire:.38+.33*fire):.47+.25*cast;

  var tint=g.createRadialGradient(o.x+.5,o.y-2.1,.42,o.x+.5,o.y-2.1,2.04);
  tint.addColorStop(0,danger+'45');tint.addColorStop(1,danger);
  g.fillStyle=tint;g.fillRect(0,4,11,10);
  g.globalAlpha=1;g.lineWidth=.027;g.strokeStyle='#ffdaae65';g.stroke(seams);
  g.lineWidth=.20;g.strokeStyle='#ff4339a5';g.stroke(wall);

  var slide=still?0:cast*cast;
  if(!fire&&!still){
    if(k===0)lances(g,p,cast);
    if(k===1||k===5)embers(g,cast);
  }
  g.lineCap='round';
  if(p.move!=null){if(!fire||still)R.bell.art.tiles(g,p,cast,fire,still);}
  else for(y=4;y<14;y++)for(x=0;x<11;x++){
    if(!hot(x,y))continue;
    if(k===0&&y%3!==1||k===0&&y===4||k===2&&(y+x)%3===0||k===4&&(y+x)%2===1)continue;
    if((k===1||k===5)&&(x+y)%3!==0)continue;
    g.save();g.translate(x+.5,y+.5);
    if(Math.abs(o.x-x)<=1&&y<o.y)g.globalAlpha=.4;
    if(k===0||k===3){
      if(k===3&&(x!==o.x||y!==o.y))g.rotate(Math.atan2(o.x-x,y-o.y));
      g.translate(0,(slide-.5)*.28);
      g.fillStyle='#fff0bb';
      g.beginPath();g.moveTo(-.21,-.06);g.lineTo(0,.22);g.lineTo(.21,-.06);
      g.lineTo(0,.04);g.fill();
      if(k===0){
        g.strokeStyle='#ffe1b488';g.lineWidth=.039;g.beginPath();
        g.moveTo(0,-.11);g.lineTo(0,-.47);g.stroke();
      }
    }else if(k===2){
      g.rotate(-slash*Math.PI/4);
      g.lineWidth=.055;g.strokeStyle='#fff2c5';g.beginPath();
      g.moveTo(0,-.43);g.lineTo(0,.4);g.moveTo(.12,-.32);g.lineTo(.12,0);g.stroke();
    }else if(k===4){
      if(p.across)g.rotate(Math.PI/2);
      g.fillStyle='#ffdc9a';
      g.beginPath();g.moveTo(-.1,0);g.lineTo(0,-.32);g.lineTo(.1,0);g.lineTo(0,.32);g.fill();
    }else{
      var salt=(x*7+y*11)%13/13;
      g.translate(0,still?0:.16-.34*((slide*2+salt)%1));
      g.fillStyle='#ff933b';g.beginPath();
      g.moveTo(-.24,.24);g.bezierCurveTo(-.4,-.03,-.1,-.1,-.12,-.45);
      g.quadraticCurveTo(.12,-.3,.12,.01);g.lineTo(.25,-.15);
      g.quadraticCurveTo(.31,.16,.18,.24);g.fill();
      g.fillStyle='#ffdf87';g.beginPath();
      g.moveTo(-.16,.18);g.quadraticCurveTo(.04,.03,-.02,-.28);
      g.quadraticCurveTo(.29,.04,.12,.18);g.fill();
      g.fillStyle='#fffbe3';g.fillRect(.01,.04,.068,.14);
    }
    g.restore();
  }
  g.restore();
  if(p.safe&&p.safe.length){
    g.fillStyle='#38ffe44f';g.strokeStyle='#85fff6';g.lineWidth=.05;
    p.safe.forEach(function(v){g.fillRect(v.x,v.y,1,1);g.strokeRect(v.x+.04,v.y+.04,.92,.92);
      if((v.x===2||v.x===8)&&(v.y===7||v.y===10))R.bell.art.lamp(g,v,cast,still);
    });
  }
  g.lineWidth=.06;g.strokeStyle=fire||cast>.78?'#fff6be':'#ff9070';g.stroke(wall);
  g.restore();
}

function casting(g,p,c,cast,ms){
  var w=Math.max(c*5.8,151),x=5.5*c,y=Math.max(12,.53*c),sec=Math.ceil(ms/100)/10;
  var name=p.k===4?'일식의 틈  1/2':p.k===5?'되돌아온 불길  2/2':p.name;
  g.save();g.translate(x,y);
  g.fillStyle='#110d1eeb';g.beginPath();g.roundRect(-w/2,-11,w,23,5);g.fill();
  g.fillStyle='#602333';g.fillRect(-w/2,10,w,4);
  g.fillStyle=cast>.78?'#ff6653':'#ffcd70';g.fillRect(-w/2,10,w*(1-cast),4);
  label(g,name+'   '+sec.toFixed(1)+'초',0,5,13,'#fff1d6',w-8);
  g.restore();
}

function jump(g,c,boss,land,f,still){
  g.save();g.scale(c,c);g.translate(land.x+.5,land.y+.6);
  g.lineWidth=.075;g.strokeStyle='#2a1836';g.beginPath();g.ellipse(0,0,1.26,.36,0,0,tau);g.stroke();
  g.lineWidth=.039;g.strokeStyle='#ffda89';g.stroke();
  if(!still){
    var dx=boss.x-land.x,dy=boss.y-land.y;
    for(var i=-2;i<=2;i++){
      g.strokeStyle=i?'#ffc47a85':'#fff3ad';g.lineWidth=.04;
      g.beginPath();g.moveTo(0,0);
      g.quadraticCurveTo(dx*.55,dy*.5-1.8*f,dx+i*.28,dy-1.6*f-i*.16);g.stroke();
    }
    halo(g,0,0,.8,'#ffbb48cc');
  }
  g.fillStyle='#fff8bd';g.beginPath();g.moveTo(0,0);g.lineTo(-.12,-.53);g.lineTo(0,-1.55);g.lineTo(.12,-.53);g.fill();
  g.restore();
}
function answer(g,c,x,y,bx,by,a){
  var dt=a.impact?a.now-a.impact.at:Infinity,ready=a.primed||a.u.focus;
  if(ready||a.evading){
    g.save();g.translate(x,y);g.scale(c,c);
    g.lineWidth=.065;g.strokeStyle=ready?'#85fffc':'#b9fff2';
    for(var i=0;i<3;i++){
      var rad=(a.calm?0:a.time/230)+i*tau/3;
      g.beginPath();g.arc(0,0,.73,rad,rad+1.38);g.stroke();
    }
    if(ready&&!a.calm)halo(g,0,0,1.22,'#39ffff85');
    g.restore();
  }
  if(!a.impact||a.impact.kind!==3||a.calm||dt<0||dt>=410)return;

  g.save();g.translate(bx,by);g.rotate(Math.atan2(y-by,x-bx));g.scale(c,c);
  var f=dt/410,d=Math.hypot(x-bx,y-by)/c;
  g.globalAlpha=1-f;
  for(var side=-1;side<=1;side+=2){
    g.fillStyle='#42ffed';
    g.beginPath();g.moveTo(d*(1-f),0);
    g.quadraticCurveTo(d*.41,side*(.83+f),-.96,0);
    g.quadraticCurveTo(d*.33,side*(.5+f),d*(1-f),0);g.fill();
  }
  halo(g,0,0,1.2,'#8fffee');
  g.fillStyle='#e5ffff';
  for(i=0;i<8;i++){
    g.rotate(Math.PI/4);g.beginPath();g.moveTo(.05,0);g.lineTo(.6,-.085);
    g.lineTo((i%2?1:1.65)+f,0);g.lineTo(.6,.085);g.fill();
  }
  g.restore();
}
function numbers(g,c,a,x,y,bx,by){
  var e=a.impact,v=a.wound,still=a.calm;
  g.save();
  if(e&&a.now-e.at<850){
    var f=(a.now-e.at)/850,strong=e.kind===3;
    g.globalAlpha=Math.min(1,4*(1-f));
    var pos=bx+(bx>5.5*c?-1:1)*1.78*c;
    label(g,(strong?'반격  ':'')+e.total.toLocaleString('ko-KR'),pos,
      Math.max(1.77*c,by-(still?2.8:2.4+f*.8)*c),strong?19:16,strong?'#8ffff3':'#ffe69b',3.7*c);
  }
  if(v&&a.now-v.at<1020){
    g.globalAlpha=1;
    label(g,v.msg,Math.max(2*c,Math.min(x,9*c)),y-c*1.04-23,15,'#ffb995',4*c);
  }
  g.restore();
}


function party(){
  var seen=Object.create(null),live=[],started=false;
  function receive(rows,t){
    var current=Object.create(null);
    rows.forEach(function(v){
      if(!v.active||v.dead||v.stop||!v.fight)return;
      current[v.id]=v;
      var list=v.fight.casts||[],prev=seen[v.id];

      if(!list.length&&v.fight.slot&&v.fight.used>0)
        list=[{i:v.fight.slot,t:v.fight.used,x:v.x,y:v.y}];
      list.forEach(function(e){
        if(e.cut){
          live.forEach(function(a){if(a.id===v.id&&a.t===e.t)a.cut=e.cut-e.t;});
          return;
        }
        if(e.t<0||e.t>t+600||t-e.t>3400||prev!=null&&e.t<=prev)return;
        seen[v.id]=prev=e.t;
        if(!started)return;
        var id=R.skillSlots(D.hallSpec(v.hero,'c:hero'))[e.i],sk=D.SKILLS[id];
        if(!sk)return;
        var self=R.selfSkill(sk);
        live.push({id:v.id,hero:v.hero,t:e.t,start:t,i:e.i,x:e.x,y:e.y,sk:sk,self:self,
          ink:self?'#7cffe4':sk.ult?'#ffda78':'#abdeff'});
      });
    });
    started=true;
    live=live.filter(function(a){return current[a.id]&&t-a.start<4000;});

    live.sort(function(a,b){return (+!!b.sk.ult)-(+!!a.sk.ult)||b.t-a.t;});
  }
  function paint(g,c,t,to,calm,warn){
    var names=Object.create(null),full=0,lite=calm||D.fxLite();
    live=live.filter(function(a){
      var dt=t-a.start;
      if(dt<0||dt>=4000||a.cut!=null&&dt>=a.cut)return false;
      if(dt<1300&&!names[a.id])names[a.id]=a;

      if(!lite&&full<3){
        if(a.paint===undefined){
          var copy={hero:a.hero,d:0,x:5,y:5,hp:R.stats(a.hero).hp,dmg:0};
          var f=R.combat(copy,0,true);
          f.me.uc=f.me.gauge=100;
          if(f.ids[a.i]&&D.SKILLS[f.ids[a.i]]===a.sk&&f.use(a.i,0)){
            a.fight=f;a.paint=effects(f,true);
          }else a.paint=false;
        }
        if(a.paint){
          full++;
          a.fight.advance(dt);
          a.paint(g,c,dt,false,a,to,warn);
        }
      }
      if(dt<720){
        var x=(a.x+.5)*c,y=(a.y+.55)*c,k=calm?0:dt/720;
        g.save();g.lineWidth=1.8;g.globalAlpha=(warn?.56:.88)*(1-k);
        circle(g,x,y,c*(.5+k*.48),a.ink);
        if(!calm&&!a.self&&!a.paint){
          var bx=(to.x+.5)*c,by=(to.y+.5)*c;
          g.strokeStyle=a.ink;g.beginPath();g.moveTo(x+(bx-x)*Math.max(0,k*2-1),y+(by-y)*Math.max(0,k*2-1));
          g.lineTo(x+(bx-x)*Math.min(1,k*2),y+(by-y)*Math.min(1,k*2));g.stroke();
        }
        g.restore();
      }
      return true;
    });
    return names;
  }
  return {receive:receive,paint:paint};
}

function tags(g,c,players,mine){
  var blocks=[],w=11*c;
  function box(x,y,r,h){return {x:x,y:y,r:r,h:h};}
  function free(b){
    return !blocks.some(function(a){return Math.abs(a.x-b.x)<a.r+b.r&&a.y<b.y+b.h&&b.y<a.y+a.h;});
  }
  blocks.push(box((mine.x+.5)*c,mine.y*c-21,.54*c+1,c+23));
  players.forEach(function(p){blocks.push(box(p.x,p.y,.42*c,c));});
  players.sort(function(a,b){return (+!!b.fx)-(+!!a.fx)||a.y-b.y;});
  players.forEach(function(p){
    var h=p.hero,fx=p.fx,lines=[];
    if(h.own)lines.push([h.own+'의','#a3d5e9',10]);
    lines.push([h.name,'#fff1c8',11]);
    if(fx)lines.push([fx.sk.name,fx.ink,11]);
    if(p.contact)lines.push([(p.contact.k===3?'반격 ':'')+p.contact.n,p.contact.k===3?'#7effed':'#ffce88',12]);
    var width=0,height=lines.length*12+3;
    lines.forEach(function(l){g.font='bold '+l[2]+'px sans-serif';width=Math.max(width,g.measureText(l[0]).width);});
    var r=Math.min(46,Math.max(14,Math.ceil(width/2)+4)),b;
    var offsets=[0,-1,1,-2,2];
    for(var j=0;j<=2&&!b;j++)for(var i=0;i<offsets.length;i++){
      var x=Math.max(r+1,Math.min(w-r-1,p.x+offsets[i]*r));
      var rect=box(x,p.y-height-2-j*14,r+1,height+1);
      if(rect.y>=27&&free(rect)){b=rect;break;}
    }
    if(!b)return;
    blocks.push(b);
    g.save();
    if(Math.abs(b.x-p.x)>5||b.y+height<p.y-7){
      g.strokeStyle='#f2d092a3';g.lineWidth=1;
      g.beginPath();g.moveTo(p.x,p.y);g.lineTo(b.x,b.y+height);g.stroke();
    }
    g.fillStyle=fx?'#10182bf0':'#101329bd';
    g.beginPath();g.roundRect(b.x-r,b.y,r*2,height,4);g.fill();
    lines.forEach(function(l,i){label(g,l[0],b.x,b.y+11+12*i,l[2],l[1],r*2-5);});
    g.restore();
  });
}
R.field=function(cv){

  var walkers=Object.create(null);
  function glide(v,own,a){
    var now=a.now,id=v.id,path=walkers[id];
    if(!path)path=walkers[id]={x:v.x,y:v.y,tx:v.x,ty:v.y,start:now,ms:0,flip:false};
    var f=path.ms?Math.max(0,Math.min(1,(now-path.start)/path.ms)):1;
    var walk=path.push?f*(2-f):f;
    var x=path.x+(path.tx-path.x)*walk,y=path.y+(path.ty-path.y)*walk;
    if(path.tx!==v.x||path.ty!==v.y){
      var push=own&&a.thrust&&now-a.thrust.at<200;
      path.x=x;path.y=y;path.tx=v.x;path.ty=v.y;path.start=now;path.push=push;
      path.ms=push?240:own?(a.battle&&a.fight?a.fight.stride():130):Math.min(540,170*Math.hypot(x-v.x,y-v.y));
      if(v.x!==x)path.flip=v.x<x;
      f=0;
    }
    return {x:x,y:y,flip:path.flip,f:f,push:path.push&&f<1};
  }
  var paintSkills=null,team=party(),stream=R.bell.stream(),soundAt=-Infinity;
  function receive(rows,t){team.receive(rows,t);stream.receive(rows,t);}
  var g=cv.getContext('2d'),cache=Object.create(null),left,top,cell,w,h;
  function size(){
    w=cv.clientWidth;h=cv.clientHeight;
    if(!w||!h)return false;
    if(cv.width!==w*2||cv.height!==h*2){cv.width=w*2;cv.height=h*2;}
    g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
    cell=Math.min(w/11,h/14);left=(w-cell*11)/2;top=(h-cell*14)/2;
    return true;
  }
  function point(e,boss){
    if(!cell)return null;
    var box=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-box.left)*w/box.width-left)/cell);
    var y=Math.floor(((e.clientY-box.top)*h/box.height-top)/cell);

    if(boss){
      var fx=((e.clientX-box.left)*w/box.width-left)/cell-boss.x-.5;
      var fy=((e.clientY-box.top)*h/box.height-top)/cell-boss.y-.5;
      if(Math.abs(fx)<=1.43&&fy<=-.38&&fy>=-3.55)return {boss:true};
    }
    return R.inside(x,y)?{x:x,y:y}:null;
  }
  function paint(a){
    if(!size())return;
    var t=a.time/1000,p=a.p,u=a.u,c=cell,calm=a.calm,sec=calm?0:t,heroSize=c*.94;
    var course=u.course,art=course&&R.bell.art,phase=course&&course.phase(a.time);
    if(a.intro){if(course)art.intro(g,w,h,t,calm,label);else A.intro(g,w,h,t,calm);return;}
    var released=course&&R.bell.broken(p,u);
    if(released)p=null;
    var warn=p&&a.time<p.hit,cast=warn?(a.time-p.at)/(p.hit-p.at):0;
    var fire=p&&!warn&&a.time-p.hit<480?1-(a.time-p.hit)/480:0;
    if(course)art.sky(g,w,top+3.5*c,Math.max(0,sec),phase===4);
    else A.sky(g,w,top+3.5*c,sec);
    g.fillStyle='#0c1022';g.fillRect(0,top+3.5*c,w,h);
    g.save();g.translate(left,top);
    var ground=terrace(g,c,sec,calm,art);
    var boss=(course||R).bossAt(u.d,a.battle?a.time:0),bossX=(boss.x+.5)*c,bossY=(boss.y+.64)*c;
    var mine=glide(u,true,a),radius=a.radius||R.stats(u.hero).radius;
    var still=calm||D.fxLite();
    var sky=course&&a.battle&&art.weather(a.time,phase,course,p,still);
    if(sky)art.upheaval(g,sky,c,top,ground);
    if(sky&&sky.rain)art.rain(g,sky,c);
    var drum=!calm?boss.stride:0,leap=calm?0:boss.leap;

    if(!course&&a.battle&&(warn||fire||p&&p.k===4)){
      g.save();
      var dark=p.k>=3,glow=warn?cast:fire;
      g.fillStyle=dark?'#10071e':'#200e20';g.globalAlpha=(dark?.28:.09)+.16*glow;
      g.fillRect(-left,-top,w,h);
      if(dark){
        g.globalAlpha=warn?Math.min(1,.42+2*cast):p.k===4?1:fire;
        A.eclipse(g,5.5*c,2.2*c,c*(still?.76:.41+.46*glow),p.k===3?cast*2.45:3+sec,still);
      }
      g.restore();
    }
    var slam=calm?0:Math.sin(Math.min(1,(1-fire)*2.65)*Math.PI)*fire;
    if(a.battle){
      g.save();g.beginPath();g.rect(0,4*c,11*c,10*c);g.clip();

      if(a.aim&&!a.aim.self){
        for(var gy=4;gy<14;gy++)for(var gx=0;gx<11;gx++){
          if(R.inRange({x:gx,y:gy},boss,radius)){
            g.fillStyle='#6df9f534';g.fillRect(gx*c+1,gy*c+1,c-2,c-2);
          }
        }
      }
      g.lineWidth=3;circle(g,bossX,(boss.y+.5)*c,radius*c,'#2419219e');
      g.setLineDash([c*.34,c*.10]);g.lineWidth=1.65;circle(g,bossX,(boss.y+.5)*c,radius*c,'#ffe598');
      g.restore();
    }
    if(p&&p.k===4&&!warn)jump(g,c,boss,R.pattern(u.d,p.i+1).origin,leap,calm);
    g.fillStyle='#120f29a8';g.beginPath();g.ellipse(bossX,bossY,c*1.85,c*.42,0,0,tau);g.fill();
    if(Math.abs(drum)>.1)halo(g,bossX+Math.sign(drum)*.72*c,bossY,c*.72,'#edb57366');
    g.save();g.translate(bossX,bossY);g.rotate(drum*.033+(p&&p.k===2&&!calm?(p.origin.x<5?1:-1)*(.115*cast-.17*slam):0));
    var lift=(-Math.abs(drum)*.12-leap*1.48+.26*slam-(calm?0:cast*cast*.29))*c;
    var contacts=course?stream.frame(a.time):[],byId=Object.create(null),recoil=0;
    contacts.forEach(function(e){
      byId[e.id]=e;recoil=Math.max(recoil,1-(a.time-e.at)/200);
    });
    if(course){
      g.translate(0,lift);

      art.boss(g,c,sec,a.time<0?0:phase,a.time-course.reveal,cast,slam,Math.max(recoil,a.hit),drum,still,a.fade);
    }else if(a.drill)shadowKing(g,0,lift,c,cast,a.hit,sec);
    else A.boss(g,0,lift,4*heroSize,sec,{phase:p?p.phase:1,cast:cast,calm:calm,hit:a.hit,dead:a.fade});
    g.restore();
    if(released&&a.time<a.p.hit){
      g.save();g.translate(bossX,bossY-c*1.12);
      g.lineWidth=2;circle(g,0,0,c*.58,'#89ffe5');label(g,'해제',0,4,12,'#acfff8',1.6*c);g.restore();
    }
    var skillNames=Object.create(null),names=[];
    if(a.battle){
      skillNames=team.paint(g,c,a.time,{x:boss.x,y:boss.y-1.35},calm,warn);
      bolt(g,c,bossX,bossY-c*1.4+lift,a.bolt,calm);
      if(a.fight){
        if(!paintSkills)paintSkills=effects(a.fight);
        paintSkills(g,c,a.time,calm,mine,{x:boss.x,y:boss.y-1.35},warn);
      }
      if((warn||fire)&&p.freeze)art.frost(g,c,mine,p.hit-a.time,u.slipped===p.i,still);
      else if(warn||fire)danger(g,p,c,cast,fire,still);
      if(fire&&!still&&course&&!p.freeze&&(!sky||!sky.rain&&!sky.rift))art.strike(g,c,p,fire);
      if(fire&&!calm&&!course)wrath(g,p,c,fire,t);
      if(course){
        if(a.link!=null&&u.chime)art.link(g,c,course.pattern(u.d,u.chime.i),a.link,still);
        contacts.forEach(function(e){
          var f=(a.time-e.at)/315;
          if(f<1)art.contact(g,c,(e.x+.5)*c,(e.y+.5)*c,bossX+(e.x-boss.x)*.13*c,bossY-1.56*c+lift,e.k,f,still);
        });
        if(a.impact&&a.now-a.impact.at<315)
          art.contact(g,c,(mine.x+.5)*c,(mine.y+.5)*c,bossX,bossY-1.65*c+lift,a.impact.kind,(a.now-a.impact.at)/315,still);
        if(a.now-soundAt>130&&!document.hidden&&D.Audio){
          var local=a.impact&&a.now-a.impact.at<100,remote=contacts.length&&a.time-contacts[0].at<85;
          var age=a.time-course.reveal,split=phase===4&&(still?age<120:age>=786&&age<906);
          if(!still&&phase===4&&age>=225&&age<345){D.Audio.sfx('slash');soundAt=a.now;}
          else if(local||remote||fire>.8||split){
            D.Audio.sfx(split?'bossIn':fire>.8?'boom':local?(a.impact.kind===1?'hit':'crit'):'slash');
            soundAt=a.now;
          }
        }
      }
      if(fire&&p.push&&!calm){
        g.save();g.beginPath();g.rect(0,4*c,c*11,c*10);g.clip();
        g.globalAlpha=fire;g.lineWidth=3;
        for(var j=0;j<3;j++)circle(g,bossX,bossY,c*(1+(1-fire)*14+j*.28),j?'#ff9968':'#fff9d9');
        g.restore();
      }
    }
    function player(v,own){
      var path=own?mine:glide(v,false,a),x=(path.x+.5)*c,y=(path.y+1)*c;
      var fx=skillNames[v.id],castingNow=fx&&a.time-fx.start<235;
      var dt=castingNow?a.time-fx.start:a.now-Math.max(v.shown||v.act||0,own?v.castAt||0:0),r=own?heroSize:heroSize*.91;
      if(!own&&byId[v.id])dt=a.time-byId[v.id].at;
      var walking=path.f<1&&!calm&&!path.push,fly=v.hero.cls==='fly';
      var step=walking&&!fly?(path.f<.5?1:2):0;
      var pose=calm?'':path.push?'hit':castingNow||own&&a.now-v.castAt<235?'cast':dt>=0&&dt<235?(v.kind===1?'atk':'cast'):'';
      var lift=calm?0:path.push?.4*Math.sin(path.f*Math.PI):walking?.072*Math.sin(path.f*Math.PI):0;
      g.save();
      if(v.dead)g.globalAlpha=.42;
      if(!own)g.globalAlpha*=a.battle?(warn&&R.red(p,v)?.55:.8):.92;
      g.fillStyle='#08061299';g.beginPath();g.ellipse(x,y-3,r*.49,r*.16,0,0,tau);g.fill();
      if(own){
        var unsafe=warn&&R.red(p,u);
        g.lineWidth=5;circle(g,x,y-c*.46,c*.53,'#10182a');
        g.lineWidth=2.2;circle(g,x,y-c*.46,c*.53,'#57ffec');
        g.fillStyle=unsafe?'#a30f2c':'#073039';g.strokeStyle=unsafe?'#ffc386':'#76fff3';g.lineWidth=1.4;
        g.beginPath();g.roundRect(x-13,y-c-20,26,17,5);g.fill();g.stroke();
        label(g,unsafe?'나!':'나',x,y-c-7,12,'#ffffff',23);
      }
      var s=spr(v.hero,cache,step,pose&&!path.push?x>bossX:path.flip,pose);
      if(pose&&!path.push&&dt>=0&&dt<235){
        var ang=Math.atan2(bossY-y-c,bossX-x),lunge=c*.22*Math.sin(dt/235*Math.PI);
        x+=lunge*Math.cos(ang);y+=lunge*Math.sin(ang);
      }
      if(s)g.drawImage(s,x-r/2,y-r-c*lift,r,r);
      if(!v.dead){
        g.fillStyle='#100e20';g.fillRect(x-c*.43,y-3,c*.86,4);
        g.fillStyle=own?'#4bffdd':'#eac46e';g.fillRect(x-c*.4,y-2,c*.8*Math.min(1,v.hp/R.stats(v.hero).hp),2);
      }
      if(!own&&!v.dead)names.push({hero:v.hero,x:x,y:y-r-c*lift,fx:fx,contact:byId[v.id]});
      g.restore();
    }

    var cells=Object.create(null);
    a.peers.forEach(function(v){
      var k=v.y*11+v.x,dt=a.now-(v.shown||v.act);
      if(!course&&a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX+(v.x-5)*.18*c,bossY-c*1.72,c,v,dt,false);
      if(v.x===u.x&&v.y===u.y){glide(v,false,a);return;}
      if(!cells[k]||cells[k].dead||skillNames[v.id])cells[k]=v;
    });
    Object.keys(cells).forEach(function(k){player(cells[k],false);});
    tags(g,c,names,mine);
    var dt=a.now-u.shown;
    if(!course&&a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX,bossY-c*1.72,c,u,dt,true);
    if(a.aim&&!u.dead){
      var ax=(mine.x+.5)*c,ay=(mine.y+.54)*c;
      var bx=a.aim.self?ax:bossX,by=a.aim.self?ay:bossY-1.7*c;
      var color=a.aim.on?'#ffdf76':'#97ffff';
      g.save();
      if(!a.aim.self){
        g.strokeStyle=color;g.lineWidth=2;g.setLineDash([6,5]);
        g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.setLineDash([]);
      }
      g.lineWidth=3;circle(g,bx,by,c*.73,'#171028');g.lineWidth=1.7;circle(g,bx,by,c*.73,color);
      g.translate(bx,by);g.fillStyle=color;
      for(var k=0;k<4;k++){
        g.beginPath();g.moveTo(0,c*.54);g.lineTo(-.12*c,c*.93);g.lineTo(.12*c,c*.93);g.fill();g.rotate(tau/4);
      }
      g.restore();
    }
    if(a.target){
      var tx=(a.target.x+.5)*c,ty=(a.target.y+.5)*c;
      var dx=u.x,dy=u.y;
      g.fillStyle='#8affef';g.strokeStyle='#102233';g.lineWidth=1.25;
      for(var n=0;n<10;n++){
        dx+=Math.sign(a.target.x-dx);dy+=Math.sign(a.target.y-dy);
        if(dx===a.target.x&&dy===a.target.y)break;
        g.beginPath();g.arc((dx+.5)*c,(dy+.5)*c,c*.095,0,tau);g.fill();g.stroke();
      }
      g.lineWidth=4;circle(g,tx,ty,.31*c,'#0e1d2c');g.lineWidth=2;circle(g,tx,ty,.31*c,'#8affef');
      g.fillStyle='#aefff3';g.fillRect(tx-2,ty-2,4,4);
    }
    var hx=(mine.x+.5)*c,hy=(mine.y+.54)*c;
    if(a.battle&&!u.dead)answer(g,c,hx,hy,bossX,bossY-c*1.72,a);
    player(u,true);
    if(a.fight&&a.fight.me.buffs.shd){
      g.lineWidth=2;circle(g,(mine.x+.5)*c,(mine.y+.5)*c,c*.64,'#82cfff');
    }
    if(a.battle){
      numbers(g,c,a,hx,hy,bossX,bossY);
      if(warn)casting(g,p,c,cast,p.hit-a.time);
      if(course&&!warn&&a.time<course.reveal&&a.time>=0&&a.time%(course.reveal/3)<1850)
        label(g,['눈길 돌진','두 등불을 나눠 지켜요','붉은 매듭을 끊어요'][phase-1],5.5*c,phase===1?.83*c:15-top,14,'#e9fdff',9*c);
    }
    if(a.note&&a.note.until>a.now){
      label(g,a.note.msg,Math.max(c*3,Math.min(c*8,bossX)),Math.max(c*(warn?1.75:.65),bossY-c*4.03),16,a.note.color,6*c);
    }
    g.restore();
  }
  return {paint:paint,point:point,receive:receive};
};
var colors=['#9c354b','#235683','#88602e','#28655c','#64418a','#356a94','#9e5333','#7e4075','#376047','#494787'];
R.wheel=function(cv,a,done){
  var g=cv.getContext('2d'),t0=performance.now(),duration=D.ui.calm()?0:4600,rad=216;
  function spin(now){
    if(!cv.isConnected)return;
    var v=duration?Math.min(1,(now-t0)/duration):1;
    var angle=tau*(6-a.target)*(1-Math.pow(1-v,4))-Math.PI/2;
    g.clearRect(0,0,480,480);g.save();g.translate(240,240);
    a.parts.forEach(function(b,i){
      var l=angle+tau*b.start,r=angle+tau*b.end;
      g.beginPath();g.moveTo(0,0);g.arc(0,0,rad,l,r);g.closePath();
      g.fillStyle=colors[i%colors.length];g.fill();g.strokeStyle='#ffd784';g.lineWidth=1.5;g.stroke();
      if(r-l>.18){
        var hero=b.row.hero,owner=hero.own&&r-l>.32;
        g.save();g.rotate((r+l)/2);
        if(owner)label(g,hero.own+'의',133,-4,18,'#cdefff',126);
        label(g,hero.name,133,owner?19:8,23,'#fff6df',132);g.restore();
      }
    });
    g.lineWidth=9;circle(g,0,0,218,'#efb958');g.lineWidth=3;circle(g,0,0,226,'#fff6c3');
    g.fillStyle='#1e1324';g.beginPath();g.arc(0,0,52,0,tau);g.fill();circle(g,0,0,52,'#ffcf70');
    label(g,a.bell?'한 벌':'한 자루',0,9,24,'#ffda8b',90);
    g.beginPath();g.moveTo(-25,-235);g.lineTo(0,-181);g.lineTo(25,-235);g.closePath();
    g.fillStyle='#ffde76';g.fill();g.strokeStyle='#4f2019';g.stroke();g.restore();
    if(v<1)requestAnimationFrame(spin);else done();
  }
  requestAnimationFrame(spin);
};
})(DS);


(function(D){
'use strict';
var P=D.bellNotice={chance:[0,80,70,60,50,40,30,20,10]};
P.cost=function(n){return P.chance[n]?(n+1)*10000:0;};
P.gold=function(rare,n){return (rare?3:2)+n;};
P.name=function(rare){return (rare?'真':'')+'신년복주머니';};
P.huntRule='첫 타격부터 처치까지 착용자가 살아 있어야 해요.';
P.enhRule='최대 +'+(P.chance.length-1)+' · 첫 강화부터 보호 부적 불가 · 실패하면 강화 단계만 +0';
P.hpLoss=function(g){return '−'+Math.round((1-g.fx.hpm)*100)+'%';};
P.art=function(g,x,y,size,rare){
  g.save();g.translate(x,y);g.scale(size/32,size/32);
  var ink='#180f27',deep=rare?'#203467':'#711d3b',red=rare?'#21679a':'#c43746',silk=rare?'#53b7cd':'#fc6950',light='#ffdb87';
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
  function steps(c,y,edges){
    edges.forEach(function(k,i){rect(c,k,y+i,32-k*2,1);});
  }
  steps(ink,2,[9,8,8,9,10,11,10,9,8,7,6,5,4,4,3,3,3,3,3,3,4,4,5,6,8,11]);
  steps(deep,3,[10,9,10,11,12,11,10,9,8,7,6,5,5,4,4,4,4,4,4,5,5,6,7,9]);
  steps(red,10,[11,9,8,7,6,6,5,5,5,5,5,6,7,9,12]);
  rect(silk,10,4,12,1);rect(red,11,5,9,2);rect(deep,14,4,2,3);
  rect(silk,8,14,2,2);rect(silk,6,16,2,5);rect(silk,10,12,2,2);
  rect(deep,18,11,2,3);rect(deep,20,13,2,3);rect(deep,22,16,1,5);
  rect(ink,9,7,14,4);rect('#b77239',10,8,12,2);rect(light,10,8,12,1);
  for(var i=0;i<2;i++){
    g.save();if(i){g.translate(32,0);g.scale(-1,1);}
    rect(ink,5,7,6,5);rect(light,6,8,4,3);rect(deep,7,9,2,1);
    rect('#dc934b',5,11,2,2);rect(light,3,13,2,4);rect('#ffbe5a',2,16,4,4);
    rect(ink,2,17,4,1);rect('#fff5c8',3,18,1,2);g.restore();
  }
  rect('#ffb44e',14,9,4,7);rect('#fff3c2',15,10,1,5);
  for(i=0;i<4;i++){rect(light,15-i,14+i,2+i*2,1);rect(light,15-i,20-i,2+i*2,1);}
  rect(deep,15,16,2,3);rect('#fff6cf',12,17,2,1);rect(silk,11,23,8,1);
  g.restore();
};
if(typeof document==='undefined')return;
P.entry=function(){
  return '<button class="sr-entry ny-entry" data-bellnotice><b>양의 해 · 새해 첫 종</b><span>1월 1일 · 레이드 안내 〉</span></button>';
};
P.title=function(prev){
  var b=document.createElement('button');
  b.type='button';b.className='ny-banner';b.setAttribute('data-bellnotice','');
  b.innerHTML='<canvas width="64" height="64"></canvas><span><b>양의 해 · 새해 첫 종</b><small>1월 1일 밤 10시 · 신년복주머니</small></span><i>레이드 안내 〉</i>';
  prev.before(b);P.art(b.firstChild.getContext('2d'),0,0,64,false);
};

P.options=function(g,preview){
  return '<div class="pouch-opts"><div class="pouch-label">착용 옵션</div>'+
    '<div class="pouch-gain">부대 사냥 골드 <strong>'+g.pouch+'배</strong></div>'+
    '<div class="pouch-loss">착용자 최대 HP <strong>'+P.hpLoss(g)+' <span>('+Math.round(g.fx.hpm*100)+'%만 남음)</span></strong></div>'+
    (preview?'':'<div class="pouch-rule">'+P.huntRule+'<br>모든 병과 착용 · 토벌 전용 · 판매 및 제물 불가<br>'+P.enhRule+'</div>')+'</div>';
};
function armor(rare){
  var g=D.gear(rare?D.bellGift.trueId:D.bellGift.id);
  return '<article class="ny-armor"><div class="ny-item"><canvas width="64" height="64" aria-hidden="true"></canvas>'+
    '<div><b>'+g.name+' +0</b><small>전설 갑옷 · 모든 병과</small></div>'+
    '<span>'+(rare?'돌림판 1등':'1등 외 참가자')+'</span></div>'+P.options(g,true)+'</article>';
}
function notice(){
  if(document.querySelector('.sr-pop:not(.ghost)'))return;
  var rows=P.chance.map(function(rate,n){
    return '<tr><th scope="row">+'+n+'</th><td>'+(n?rate+'%':'수령')+'</td><td>'+(n?P.cost(n)/10000+'만':'무료')+'</td><td>'+P.gold(false,n)+'배</td><td>'+P.gold(true,n)+'배</td></tr>';
  }).join('');
  var o=D.ui.overlay('<header class="sr-head"><b>새해 레이드</b><button data-close aria-label="닫기">×</button></header>'+
    '<section class="sr-scroll"><div class="ny-dawn"><small>2027년 1월 1일 금요일 · 붉은 양의 해</small><strong>새해 첫 종</strong><b>해마다 한빛탑에 새해 소원을 매단다.<br>올해는 양이 그 소원을 실어 갈 차례다.<br>첫 종이 울리자 붉은 소원 끈이 풀려<br>눈길 끝에 선 양의 두 뿔로 날아갔다.<br>방울이 한 번 울리자 눈밭에 금이 갔다.</b></div>'+
    '<div class="sr-details"><div class="ny-times"><span>대기실<b>21:30</b></span><span>개전<b>22:00</b></span><span>종료<b>22:30</b></span></div>'+
    '<p>한국 시각 기준이에요. 단수 제한 없이 전당에 등록한 챔프로 참가하세요. 쓰러져도 <strong>5분 뒤</strong> 다시 들어올 수 있고, 기여도는 이어져요. 토벌에 실패하면 다음 날 같은 시간에 다시 열려요.</p>'+
    '<h3>눈길을 건너는 법</h3><p>돌진은 옆으로 피하고, 종이 울리면 바닥의 예고를 살피세요. 푸른 등불 안에서 눈보라를 견딘 뒤 운석이 떨어지기 전에 빠져나오세요. 붉은 매듭은 공격으로 풀 수 있어요.</p>'+
    '<h3>토벌 보상 · 신년복주머니</h3><p>전투에 한 번이라도 참가하면 피해를 주지 못해도 갑옷 한 벌을 받아요. 대기실에만 있으면 받을 수 없어요.</p>'+
    '<p>토벌에 성공하면 전당이나 모험가 현황에서 이 공지를 다시 열어 받으세요. 기여도에 따라 돌림판 당첨 확률이 달라져요. 1등은 <strong>真 한 벌만</strong> 받아요.</p>'+
    '<div class="ny-gifts"><h3>신년복주머니 장비 설명</h3>'+armor(false)+armor(true)+
    '<p><b>사냥 골드 적용 조건</b><br>'+P.huntRule+' 사냥으로 얻는 골드만 늘고 판매금, 우편, 임무와 세대 보상은 그대로예요.</p>'+
    '<p class="ny-risk"><b>복주머니 강화</b><br>성공할 때마다 사냥 골드 배율이 한 단계 올라요. 최대 HP 감소는 그대로예요. 실패해도 복주머니는 남고 <strong>강화 단계만 +0</strong>이 돼요. 첫 강화부터 보호 부적을 쓸 수 없고 가호로 성공률이 오르지 않아요.</p></div>'+
    '<table><caption>한 번에 드는 골드와 사냥 골드 배율</caption><thead><tr><th>단계</th><th>성공률</th><th>비용</th><th>일반</th><th>真</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>','modal sr-pop ny-info');
  o.querySelectorAll('.ny-gifts canvas').forEach(function(cv,i){P.art(cv.getContext('2d'),0,0,64,i===1);});
  if(P.actions)P.actions(o);
}
document.addEventListener('click',function(e){if(e.target.closest('[data-bellnotice]'))notice();});
})(globalThis.DS);


(function(D){
'use strict';
var P=D.bellNotice,keys=['pouch','truepouch'];
function id(rare){return 'heavy.'+keys[rare?1:0];}
function mark(rare){return 'raid:bell2027'+(rare?'true':'');}
keys.forEach(function(key,i){
  Object.defineProperty(D.UNIQ.heavy,key,{value:{
    n:P.name(i),def:.65,res:.65,hp:-2,bound:true,from:mark(i),x:{hpm:.1,pouch:P.gold(i,0)},
    lore:'첫 종이 울릴 때 매듭을 맸다. 품 안은 묵직해졌고, 그날부터 심장 뛰는 소리가 가늘어졌다.'
  },enumerable:false});
});
function has(s,rare){return !!(s&&s.chars&&D.legFound(s,id(rare)));}
function grant(s,rare){
  if(!s||!s.chars||!s.gear||has(s)||has(s,true))return false;
  var item=id(rare),drop=D.lootPut(s,item,{at:'새해 첫 종 토벌'});
  if(!drop||drop.sold)return false;
  s.lootGot[mark(rare)]=1;s.lock[item]=1;
  return true;
}
D.bellGift={id:id(false),trueId:id(true),has:has,grant:grant};
})(DS);


(function(D){
'use strict';
if(typeof document==='undefined')return;
var R=D.sunRaid,N=D.sunNet,U=D.ui,G=D.G,esc=U.esc,prize=D.asura;
var victory=null,settle=12000,pending=false;
function active(){return G.save&&!G.saveStale&&!document.querySelector('#s-game').hidden;}
function fmt(n){return n.toLocaleString('ko-KR');}
function clock(t){var sec=Math.max(0,Math.ceil(t/1000));return Math.floor(sec/60)+':'+('0'+sec%60).slice(-2);}
function who(r){return D.hallWho(r.hero.own,r.hero.name);}
function share(dmg,total){
  return '내 누적 피해 '+fmt(dmg)+'  ·  기여율 '+(total>0?100*dmg/total:0).toFixed(2)+'%';
}
function pop(name,html,cls){
  return U.overlay('<header class="sr-head"><b>'+name+'</b><span></span><button type="button" data-close aria-label="닫기">×</button></header>'+html,'modal sr-pop '+(cls||''));
}
function when(s){
  return victory||s.d>0?'토벌 완료':s.mode==='early'?(N.now()<R.midnight?'12월 27일':'오늘')+' 밤 10시':s.mode==='hall'?'대기실 열림':s.mode==='over'?'내일 밤 10시':'전투 중';
}
R.entry=function(){
  return D.bellNotice.entry()+'<button class="sr-entry" data-sunentry><b>김썬규 레이드</b><span>'+when(R.schedule(N.now()))+'  〉</span></button>';
};
function face(cv){
  var g=cv.getContext('2d');
  D.sunArt.boss(g,80,141,130,0,{calm:true,phase:2,cast:.16});
}
function findResult(rows){
  var clear=R.cleared(rows);
  if(clear)victory=clear;
  return clear;
}
R.title=function(el){
  if(el.querySelector('.sr-banner'))return;
  var b=document.createElement('button'),asked=false;
  b.className='sr-banner';b.setAttribute('data-sunentry','');
  b.innerHTML='<canvas width="160" height="144"></canvas><span><b></b><small>고대신 김썬규 · 아수라파천검</small></span><i>연습 · 보상 〉</i>';
  el.querySelector('.title-top').appendChild(b);face(b.firstChild);D.bellNotice.title(b);
  function update(){
    if(!b.isConnected||el.hidden)return;
    var t=b.querySelector('b'),str=when(R.schedule(N.now()))+' 레이드';
    if(t.textContent!==str)t.textContent=str;
    if(victory&&!later(victory)){
      b.querySelector('small').textContent=victory.winner?'당첨 · '+who(victory.winner):'토벌 성공';
      b.querySelector('i').textContent='보상 확인 〉';
    }
    if(!asked&&N.ready()&&N.now()>=R.first){
      asked=true;N.read().then(findResult).catch(function(){});
    }
    setTimeout(update,1500);
  }
  setTimeout(update,0);
};
function later(a){
  var stop=0;
  a.list.forEach(function(r){if(r.stop&&(!stop||r.stop<stop))stop=r.stop;});
  var s=R.first+R.day*a.day+R.intro+R.length;
  return a.list.some(function(r){return r.paid||r.claimed;})?0:Math.max(0,Math.min(s,stop||N.now())+settle-N.now());
}
function poster(){
  if(document.querySelector('.sr-pop:not(.ghost)'))return;
  var info=prize.info(active()?G.save:U.load()),s=R.schedule(N.now());
  var o=pop('한빛탑 위의 검은 해',
    '<section class="sr-scroll"><div class="sr-cover"><canvas width="160" height="144"></canvas><div><small>고대신 레이드</small><strong>김썬규</strong><b></b></div></div>'+
    '<div class="sr-details"><p>한국 시각 <b>21:30 대기실 · 22:00 개전 · 22:30 종료</b><br>전당에 등록한 챔프로 도전하세요. '+(s.d===0?'<b>전능한 신 찡규민의 불벼락!</b> 김썬규의 체력이 5%로 줄었어요. 오늘은 쓰러져도 바로 다시 합류할 수 있어요. 불벼락은 기여율과 추첨에서 빠져요.':'쓰러져도 5분 뒤 다시 합류할 수 있고, 그동안 준 피해는 남아요.')+'</p>'+
    '<div class="sr-prize"><div class="sr-weapon"><div><small>토벌 보상</small><strong>'+info.name+'</strong></div>'+prize.panel()+'</div><p>'+esc(info.stats)+'</p>'+
    '<button class="btn wide" data-preview>'+info.skill+' 미리 보기  〉</button><p>'+esc(info.desc)+'</p><small>'+esc(info.cost)+'<br>'+esc(info.extra)+' · 칼무덤 제외</small></div>'+
    '<p>동료의 이름 위에는 지휘관 이름이 떠요. 낙뢰와 검은 해에 맞으면 최대 두 칸 밀려요. 보스를 따라 금빛 원 안으로 들어가세요. 걷기와 기본 공격에 행동력이 들어요. 기술은 마나를 쓰고 기본 공격은 마나를 조금 채워요. 아직 쓸 수 없는 기술을 누르면 예약하고 다시 누르면 취소해요. 자동 전투와 물약은 쓸 수 없어요. <b>붉은 칸</b>을 벗어나 보스의 공격을 피하면 다음 타격이 55% 강해져요. 피하는 중에 공격을 골라 두면 회피 직후에 한 번 반격해요. 일식이 지나면 방금 피한 길에 불이 나요. 다시 움직이세요.</p>'+
    '<p>승리하면 전투에 참여한 사람은 전당에서 보상을 받을 수 있어요. 돌림판은 추첨 대상자가 준 피해에 비례해 칸이 커져요. 실패하면 다음 날 같은 시간에 다시 열려요.</p></div></section>'+
    '<footer><small></small><div class="sr-actions"><button class="btn" data-practice>혼자 연습하기</button><button class="btn gold" data-join></button></div></footer>');
  face(o.querySelector('canvas'));
  var btn=o.querySelector('[data-join]'),note=o.querySelector('footer small'),busy=false,error='',last='';
  var drill=o.querySelector('[data-practice]');
  drill.onclick=function(){if(!busy&&!pending)practice(o);};
  o.querySelector('[data-preview]').onclick=function(){prize.preview();};
  function update(){
    if(!o.isConnected||busy)return;
    s=R.schedule(N.now());
    drill.hidden=!victory&&(s.mode==='intro'||s.mode==='fight');
    var playing=active(),online=N.ready(),h=playing&&N.hero(),early=s.mode==='early',over=s.mode==='over';
    var message=!playing?'게임에 들어가 전당이나 현황에서 참여하세요.':!online?'웹판에서 로그인한 뒤 참여하세요.':
      !h?'전당에 챔프를 먼저 올려 주세요.':h.name+' · '+h.tier+'단  /  '+(early?'21:30부터 입장':over?'이번 도전은 끝났어요.':'입장할 때의 챔프로 끝까지 싸워요.');
    if(victory&&playing&&online)message='토벌 성공! 전투에 함께한 분은 보상을 확인하세요.';
    var action=victory?'돌림판 결과 보기':!playing||!online?'닫기':!h?'전당으로':early?'대기실 열기 전':over?'결과 확인':s.mode==='hall'?'대기실 입장':'전투 합류';
    if(last!==action+message+error){
      last=action+message+error;note.textContent=error||message;
      if(victory)o.querySelector('.sr-details p').textContent='김썬규를 쓰러뜨렸어요! 전당에서 토벌 결과와 보상을 확인하세요. 혼자 연습해도 기록은 그대로예요.';
      btn.disabled=!!(playing&&online&&h&&early&&!victory&&!error);btn.textContent=action;
      o.querySelector('.sr-cover b').textContent=when(s)+(!victory&&(early||over)?' 개전':'');
    }
  }
  function issue(e){
    if(!o.isConnected)return;
    busy=false;error=e&&e.code==='busy'?'진행 중인 결투를 마쳐 주세요.':e&&e.code==='champ'?'전당 등록을 확인하세요.':'연결을 확인하고 다시 눌러 주세요.';
    last='';update();
  }
  btn.onclick=function(){
    if(busy||pending)return;
    if(!victory){
      if(!active()||!N.ready()){o.close();return;}
      if(!N.hero()){o.close();if(!document.querySelector('.ov.hallov:not(.ghost)'))D.hallOpen();return;}
    }
    if(!N.ready()){o.close();return;}
    busy=true;btn.disabled=true;note.textContent='토벌 기록을 확인하고 있어요.';
    N.read().then(function(rows){
      if(!o.isConnected)return;
      var win=findResult(rows);
      if(win){o.close();return finish(win);}
      s=R.schedule(N.now());
      if(s.mode==='early'||s.mode==='over'||!active()){
        error=s.mode==='over'?'시간이 다 됐어요. 내일 밤 9시 30분에 다시 만나요.':'';
        last='';busy=false;update();return;
      }
      enter(o,s,rows,issue);
    }).catch(issue);
  };
  if(N.ready()&&N.now()>=R.first)N.read().then(findResult).catch(function(){});
  update();var tick=setInterval(update,650);o.onclose=function(){clearInterval(tick);};
}
document.addEventListener('click',function(e){if(e.target.closest('[data-sunentry]'))poster();});

function replacePrize(save) {
  if (!prize.restore(save)) return false;
  if (!U.persist()) return false;
  if (D.refreshUnits) D.refreshUnits();
  U.toast('토벌 보상을 바로잡았어요. 真아수라파천검을 확인하세요.',5000);
  return true;
}
R.recover=function(save){
  if(!save||!save.sunClaimKey||prize.owns(save,true))return;
  var tries=0;
  function check(){
    if(G.save!==save||G.saveStale||prize.owns(save,true))return;
    if(!active()||!N.ready()||pending){if(++tries<40)setTimeout(check,1500);return;}
    var my=D.Online.uid,marker=save.sunClaimKey;
    N.read().then(function(rows){
      var a=R.cleared(rows);
      if(!a||a.unconfirmed||!a.winner||a.winner.id!==my||a.winner.settled!==1||!a.winner.paid||
          pending||G.save!==save||!active()||!N.ready()||D.Online.uid!==my)return;
      victory=a;pending=true;
      return N.claim(0,marker,true).then(function(ok){
        pending=false;
        if(ok&&active()&&G.save===save&&save.sunClaimKey===marker&&D.Online.uid===my&&!prize.owns(save,true))replacePrize(save);
      },function(){pending=false;});
    }).catch(function(){if(++tries<4)setTimeout(check,5000);});
  }
  setTimeout(check,900);
};
function result(a){
  var api=a.bell?D.bellNet:N,gift=a.bell?D.bellGift:prize;
  var my=api.ready()?D.Online.uid:'',won=!!(a.winner&&a.winner.id===my);
  var me=a.list.find(function(r){return r.id===my;});
  var list=a.list.slice().sort(function(a,b){return b.dmg-a.dmg;});
  var title=a.bell?D.bellNotice.name(won):(won?'真':'')+'아수라파천검';
  var o=pop('토벌 성공 · '+(a.bell?'신년복주머니':'아수라파천검'),
    '<section class="sr-scroll">'+(a.winner?'<canvas class="sr-wheel" width="480" height="480"></canvas>':'')+
    '<p class="sr-winner">돌림판이 돌아갑니다</p><div class="sr-list">'+list.map(function(r){
      return '<div><b>'+(r.hero.own?'<small>'+esc(r.hero.own)+'의</small>':'')+esc(r.hero.name)+(r.id===my?' (나)':'')+'</b><span>'+fmt(r.dmg)+'</span><span>'+(100*r.dmg/a.sum).toFixed(2)+'%</span></div>';
    }).join('')+'</div></section><footer><small></small><button class="btn gold wide" data-claim disabled>추첨 중</button></footer>');
  var btn=o.querySelector('[data-claim]'),note=o.querySelector('footer small');
  function reveal(){
    var label=o.querySelector('.sr-winner');
    label.textContent=a.winner?'당첨  ·  '+who(a.winner)+(won?' (나)':''):a.bell?'전투 참가자 전원에게 신년복주머니가 도착했어요.':'참가자 전원에게 검이 도착했어요.';
    if(a.bell&&a.winner){
      label.textContent+=' · '+D.bellNotice.name(true);
    }else if(a.winner){
      var extra=document.createElement('button');
      extra.className='btn wide sr-trophy';
      extra.innerHTML=D.iconHtml('gear',prize.trueId,{size:36})+' '+prize.info(G.save,true).name+' · 기술 보기 〉';
      extra.onclick=function(){prize.preview(true);};
      label.appendChild(extra);
    }
    if(a.unconfirmed){label.textContent='당첨 기록을 확인할 수 없어요.';note.textContent='잠시 뒤 다시 확인해 주세요.';btn.textContent='닫기';btn.disabled=false;btn.onclick=function(){o.close();};return;}
    var repair=!a.bell&&won&&me&&me.settled===1&&me.paid;
    var receive=me&&active()&&(a.bell||!prize.owns(G.save,true))&&(repair||!gift.has(G.save)&&!gift.has(G.save,true));
    note.textContent=!me?'이번 토벌의 참가 기록이 없어요.':!active()?'이어하기 후 전당에서 보상을 받으세요.':
      !receive?'이미 받은 보상이에요.':a.bell?title+' 한 벌을 받아요.':won?'당첨자는 真아수라파천검 한 자루를 받아요.':'참가 보상으로 아수라파천검 한 자루를 받아요.';
    btn.disabled=false;btn.textContent=receive?title+' 받기':'닫기';
    btn.onclick=function(){
      if(!receive){o.close();return;}
      if(pending||!active()||!api.ready()||D.Online.uid!==my)return;
      var save=G.save;
      if(!save.sunClaimKey)save.sunClaimKey=Date.now().toString(36)+Math.random().toString(36).slice(2);
      if(!U.persist()){note.textContent='저장 공간을 먼저 확인하세요.';return;}
      pending=true;btn.disabled=true;
      function fail(){
        pending=false;btn.disabled=false;note.textContent='계정과 처음 받던 저장에서 다시 확인해 주세요.';
      }
      api.claim(a.day,save.sunClaimKey,won).then(function(ok){
        if(!ok||!active()||G.save!==save||D.Online.uid!==my)return fail();
        if(repair){
          if(!replacePrize(save))return fail();
          pending=false;o.close();return;
        }
        if(!gift.has(save,won)&&!gift.grant(save,won))return fail();
        if(!U.persist())return fail();
        pending=false;receive=false;btn.disabled=false;btn.textContent='닫기';
        note.textContent=a.bell?title+' 한 벌을 가방에 넣었어요.':won?'真아수라파천검 한 자루를 가방에 넣었어요.':'아수라파천검 한 자루를 가방에 넣었어요.';
        U.toast(note.textContent);
      }).catch(fail);
    };
  }
  if(a.winner)R.wheel(o.querySelector('canvas'),a,reveal);else reveal();
}

function finish(a,bell){
  bell=bell||a&&a.bell;
  var wait=a?later(a):0;
  if(a&&!wait)return result(a);
  var o=pop('토벌 기록','<p class="sr-details"></p><button class="btn wide" data-close>닫기</button>');
  var msg=o.querySelector('p'),due=N.now()+wait,timer;
  function check(){
    if(!o.isConnected)return;
    if(N.now()<due){msg.textContent='마지막 일격을 확인하고 있어요. '+clock(due-N.now());timer=setTimeout(check,400);return;}
    (bell?D.bellNet:N).read().then(function(rows){
      if(!o.isConnected)return;
      var win=bell?R.cleared(rows,true):findResult(rows);
      if(win){o.close();result(win);}
      else msg.textContent='시간이 다 됐어요. 내일 밤 9시 30분에 다시 모여요.';
    }).catch(function(){msg.textContent='연결이 끊겼어요. 전당에서 결과를 다시 확인하세요.';});
  }
  o.onclose=function(){clearTimeout(timer);};check();
}
function enter(poster,s,rows,issue){
  var t=N.now()-s.go,room,lost,rules=s.bell?R.bell.live:R;
  var pos=t<0?{x:1+Math.floor(Math.random()*9),y:5+Math.floor(Math.random()*7),tick:-1}:rules.spawn(s.d,t);
  return (s.bell?D.bellNet:N).join(s.d,pos,function(arr){
    rows=arr;if(room)room.rows(arr);
  },function(e){
    lost=e||{};if(room)room.error(lost);
  }).then(function(net){
    if(!poster.isConnected||!active()||lost||!net.me){net.close();issue(lost);return;}
    poster.close();room=play(net,s,rows);
  }).catch(issue);
}

function practice(parent,champ){
  var now=N.now(),round=R.schedule(now);
  if(!parent.isConnected||document.querySelector('.sr-drill:not(.ghost)')||!victory&&(round.mode==='intro'||round.mode==='fight'))return;
  var saved=active()?G.save:U.load(),snap=saved&&saved.hall&&saved.hall.c;
  var h=champ||(active()&&N.hero())||(snap&&D.hallChampRow('trial',snap))||R.demo();
  var d=round.mode==='over'?round.d+1:round.d,x=5;
  var first=R.pattern(d,0);
  while(!R.red(first,{x:x,y:8}))x=(x+1)%11;
  var me={id:'practice',hero:h,x:x,y:8,d:d,hp:R.stats(h).hp,dmg:0,tick:-1};
  play(null,{d:d,start:now,go:now,end:now+30000},[],{me:me,parent:parent,until:victory||round.mode==='over'?Infinity:round.start});
}


D.bellNotice.actions=function(o){
  R.bell.art.warm();
  var footer=document.createElement('footer'),busy=false,first=R.first+R.bell.day*R.day-R.lobby;
  footer.innerHTML='<small></small><button class="btn gold wide" data-belljoin></button>';
  o.querySelector('.sheet').appendChild(footer);
  var btn=footer.lastChild,note=footer.firstChild,previous='';
  function update(){
    if(!o.isConnected||busy)return;
    var now=D.bellNet.now(),s=R.bell.schedule(now),ready=active()&&D.bellNet.ready();
    var state=now<first?'before':!ready?'login':s.mode;
    if(previous===state)return;
    previous=state;
    btn.disabled=state==='before';
    btn.textContent=state==='before'?'1월 1일 21:30 대기실 개방':!ready?'닫기':
      s.mode==='hall'?'대기실 입장':s.mode==='intro'||s.mode==='fight'?'전투 합류 · 결과 확인':'토벌 결과 확인';
    note.textContent=!ready?'로그인 후 전당이나 모험가 현황에서 입장하세요.':
      state==='before'?'챔프를 미리 전당에 등록해 두세요.':'토벌에 성공하면 이곳에서 보상을 받으세요.';
  }
  function issue(e){
    busy=false;btn.disabled=false;
    note.textContent=e&&e.code==='day'?'대기실은 밤 9시 30분부터 열려요.':
      e&&e.code==='champ'?'전당에 챔프를 먼저 등록하세요.':
      e&&e.code==='busy'?'진행 중인 결투를 마쳐 주세요.':'기록을 다시 확인해 주세요.';
  }
  btn.onclick=function(){
    if(btn.disabled||pending||busy)return;
    if(!active()||!D.bellNet.ready()){o.close();return;}
    busy=true;btn.disabled=true;R.bell.enter(o,issue);
  };
  update();
  var timer=setInterval(update,1000);
  o.onclose=function(){clearInterval(timer);};
  D.bellNet.clock().then(update);
};
R.bell.enter=function(poster,issue){
  var net=D.bellNet;
  if(!active()||!net.ready())return issue({code:'champ'});
  return net.read().then(function(rows){
    if(!poster.isConnected)return;
    var won=R.cleared(rows,true);
    if(won){poster.close();return finish(won,true);}
    var s=R.bell.schedule(net.now());
    if((s.mode==='over'||s.mode==='early')&&s.d>=R.bell.day&&net.now()>=R.first+R.day*R.bell.day){
      poster.close();return finish(null,true);
    }
    if(!net.hero())return issue({code:'champ'});
    if(s.mode==='early'||s.mode==='over')return issue({code:'day'});
    if(rows.some(function(r){return r.win;}))return issue({code:'finished'});
    return enter(poster,s,rows,issue);
  }).catch(issue);
};
R.bell.practice=function(parent,champ,until){
  if(!parent.isConnected||document.querySelector('.sr-drill:not(.ghost)'))return;
  var h=champ||(active()&&N.hero())||R.demo(),start=N.now(),go=start+4200,d=R.bell.day;
  var me={id:'practice',hero:h,x:5,y:8,d:d,hp:R.stats(h).hp,dmg:0,tick:-1};

  var duration=Number.isFinite(until)?8*R.period:16*R.period+1800;
  return play(null,{bell:true,d:d,start:start,go:go,end:go+duration},[],
    {me:me,parent:parent,until:until||Infinity});
};
function play(net,s,rows,drill){
  var B=R.bell,course=s.bell?(drill?B.trial:B.live):null,rules=course||R;
  var helpers=course&&drill?B.helpers(s.go,s.d):null,late=0,falls=0,downAt=0,linkedAt=0;
  var o=pop(course?'새해 첫 종':drill?'연습 · 어스름의 왕':'김썬규',
    '<div class="sr-life"><i></i><b></b></div><div class="sr-board"><canvas aria-label="바닥을 눌러 이동"></canvas></div>'+
    '<div class="sr-share" hidden></div><div class="sr-return" hidden><button class="btn gold wide" data-return disabled></button></div>'+
    '<div class="sr-talk"><div role="log"></div><form><input maxlength="44" placeholder="대기실에 한마디" aria-label="채팅" autocomplete="off"><button>전송</button><button type="button" data-warmup>연습</button></form></div>'+
    '<div class="sr-fight" hidden><div class="sr-alert"></div><div class="sr-hud"></div>'+
    '<div class="sr-keys"></div></div>',drill?'sr-room sr-drill':'sr-room');
  if(course){o.classList.add('bell-room');B.art.warm();}
  var $=function(q){return o.querySelector(q);},cv=$('canvas'),board=R.field(cv),chat=$('input'),log=$('[role=log]');
  var u=Object.assign({},drill?drill.me:net.me),st=R.stats(u.hero),seen=Object.create(null),sum=0,roster=[],note=null;
  if(course)u.course=course;
  var fight=R.combat(u,s.go,!!drill),me=fight.me,buttons=[],bars=[],reported=u.dmg;
  var queued=-1,thrust=null,flashes=Object.create(null),mode='',target=null,nextStep=0,lastChat=0,lastFrame=0,frame,timer,lastHit=0,ended=0,finalizing=false,win,offline=false;
  var counterTurn=-1,impact=null,wound=null;
  var maxHp=helpers?62000:R.maxHp(drill?null:s.d),boltAt=0,retrying=false,myConfirmed=0,back=$('[data-return]');
  back.onclick=function(){
    var now=N.now();
    if(drill||retrying||!u.dead||!u.retryAt||now<R.returnAt(s.d,u.retryAt)||now>=s.end||ended||win)return;
    retrying=true;back.disabled=true;
    net.send({retry:true},true).then(function(ok){
      retrying=false;
      if(!o.isConnected||ended||win)return;
      offline=!ok;
      if(!ok||!net.me||net.me.dead)return;
      u=Object.assign({},net.me);if(course)u.course=course;
      fight=R.combat(u,s.go,false);me=fight.me;reported=u.dmg;
      queued=counterTurn=-1;impact=wound=null;target=null;thrust=null;note=null;nextStep=0;
      board=R.field(cv);board.receive(roster,N.now()-s.go);
      say('다시 합류했어요','#92ffff');
    });
  };
  function text(q,v){var el=$(q);if(el.textContent!==v)el.textContent=v;}
  function say(msg,color){
    note={msg:msg,color:color||'#fff3bb',until:N.now()+940};
  }
  function message(msg){
    var l=document.createElement('div');l.textContent=msg;log.appendChild(l);
    if(log.children.length>40)log.firstChild.remove();
    log.scrollTop=log.scrollHeight;
  }
  message('바닥을 눌러 이동하세요. 대화는 참가자에게 보여요.');
  function receive(arr){
    var now=N.now(),all=arr.filter(function(v){return v.d===s.d;});
    all.sort(function(a,b){return a.ct-b.ct;});
    all.forEach(function(v){
      if(v.id!==u.id&&v.act&&now-v.act<2400){
        var fx=flashes[v.id];
        if(!fx||fx.act!==v.act)fx=flashes[v.id]={act:v.act,shown:now};
        v.shown=fx.shown;
      }
      if(v.chat&&v.ct&&seen[v.id]!==v.ct){
        seen[v.id]=v.ct;message((v.id===u.id?'나':who(v))+'  '+v.chat);
      }
    });
    roster=all.filter(function(v){return v.active&&v.id!==u.id;});
    board.receive(roster,now-s.go);
    var a=R.contrib(all,s.d);if(a.sum>sum)lastHit=now;
    sum=a.sum;
    if(course)late=a.list.reduce(function(n,r){return n+(r.late||0);},0);
    var my=all.find(function(v){return v.id===u.id;});
    if(my)u.hero.own=my.hero.own;
    myConfirmed=my?my.dmg:0;
    if(my&&u.dead&&my.dead&&my.retryAt)u.retryAt=my.retryAt;
    var life=course?B.life(maxHp,sum,late):R.bossLife(s.d,sum);
    if(s.d===0&&!boltAt&&life>0&&life<maxHp-sum)boltAt=now;
    if(!life){win=course?true:findResult(arr);if(!ended)end(now);}
  }
  function sync(urgent,last){
    if(drill){if(!helpers)sum=u.dmg;return;}
    var patch={x:u.x,y:u.y,hp:u.hp,dmg:u.dmg,tick:u.tick,kind:u.kind,act:u.act,dead:u.dead?1:0,
      fight:fight.pack(),busy:u.busy||0};
    if(course)patch.late=u.late||0;
    if(u.dead&&u.fell!=null)patch.fell=u.fell;
    if(last){patch.stop=Math.min(ended,s.end);patch.win=win?1:0;}
    return net.send(patch,urgent).then(function(ok){offline=!ok;return ok;});
  }
  function end(now){
    ended=now;target=null;
    sync(true,true);
  }
  function error(e){
    if(!o.isConnected)return;
    o.close();U.toast(e.code==='replaced'?'다른 창에서 이 챔프를 조작하고 있어요.':'접속이 끊겼어요. 전당에서 다시 입장하세요.');
  }

  var chase=false,aim=null,ground=null;
  function bossPoint(e){return board.point(e,rules.bossAt(u.d,N.now()-s.go));}
  function order(i){
    if(ended||u.dead||mode!=='fight')return;
    var now=N.now(),t=now-s.go;
    if(!step(now,true)||ended||u.dead)return;
    if(!escaping(rules.hazard(s.d,t),t))target=null;
    queued=counterTurn=-1;chase=false;
    if(!cast(i,t,now)){
      queued=i;chase=counterTurn<0&&!fight.state(i,t).self;
    }
    hud(t);
  }
  function approach(t,p){
    if(p&&p.freeze&&t>=p.hit-1350&&t<p.hit)return null;
    if(!chase||queued<0||!fight.state(queued,t).far)return null;
    var b=rules.bossAt(u.d,t),x=Math.round(b.x),y=Math.round(b.y);
    var next={x:u.x+Math.sign(x-u.x),y:u.y+Math.sign(y-u.y)};
    if(p&&!p.breakable&&t<p.hit&&(R.red(p,u)||R.red(p,next)))return null;
    return next;
  }
  function move(e){
    if(ended||u.dead||mode==='intro'||!mode)return;
    var pos=board.point(e);
    if(pos){
      e.preventDefault();
      if(chase){queued=counterTurn=-1;chase=false;}
      target=pos;
    }
  }
  cv.onpointerdown=function(e){
    if(!e.isPrimary)return;
    aim=null;
    if(cv.setPointerCapture)cv.setPointerCapture(e.pointerId);
    var pos=mode==='fight'&&bossPoint(e);
    ground=pos&&pos.boss?{x:e.clientX,y:e.clientY}:null;
    if(!ground)move(e);
  };
  cv.onpointermove=function(e){
    if(!e.isPrimary||!e.buttons)return;
    if(ground&&Math.hypot(e.clientX-ground.x,e.clientY-ground.y)<12)return;
    ground=null;move(e);
  };
  cv.onpointerup=function(e){
    if(e.isPrimary&&ground){ground=null;var pos=bossPoint(e);if(pos&&pos.boss)order(queued>0?queued:0);}
  };
  cv.onpointercancel=function(){ground=null;};
  $('[data-warmup]').onclick=function(){if(!drill&&mode==='hall'){if(course)B.practice(o,u.hero,s.start);else practice(o,u.hero);}};
  $('form').onsubmit=function(e){
    e.preventDefault();var now=N.now(),msg=chat.value.trim();
    if(drill||now>=s.start||!msg)return;
    if(now-lastChat<1800){say('잠시 뒤 보내세요.');return;}
    lastChat=now;chat.value='';
    net.send({chat:msg,ct:now},true).then(function(ok){if(!ok)message('보내지 못했어요. 연결을 확인하세요.');});
  };
  function report(now){
    if(u.dmg===reported)return false;
    var gain=u.dmg-reported;reported=u.dmg;lastHit=u.shown=now;

    var combo=impact&&impact.kind===u.kind&&now-impact.at<420&&impact.used===u.castAt;
    impact={kind:u.kind,at:now,used:u.castAt,total:gain+(combo?impact.total:0)};
    note=null;
    return true;
  }


  function escaping(p,t){
    return !!(p&&!p.breakable&&t<p.hit&&!u.focus&&(u.dodge===p.i||target&&R.red(p,u)&&!R.red(p,target)));
  }
  function cast(i,t,now){
    var p=rules.hazard(s.d,t);
    if(escaping(p,t)&&!fight.state(i,t).self){
      counterTurn=p.i;
      return false;
    }
    counterTurn=-1;
    if(!fight.use(i,t))return false;

    if(i||queued===0){queued=-1;chase=false;}
    u.castAt=i?now:0;
    if(!report(now))say(buttons[i].title,'#ffe9bd');
    sync(false);
    return true;
  }
  function attack(i){
    var now=N.now(),t=now-s.go;
    if(t<0||now>=s.end||ended||u.dead||!step(now,true)||ended||u.dead)return;
    chase=false;
    if(queued===i)queued=counterTurn=-1;
    else if(!cast(i,t,now))queued=i;
    hud(t);
  }
  var keys=$('.sr-keys');
  keys.classList.add('sun-skills');
  keys.classList.toggle('dense',fight.ids.length>12);
  fight.ids.forEach(function(id,i){
    var a=D.SKILLS[id],b=document.createElement('button'),price=fight.state(i,0),name=a?a.name:'공격';
    b.title=name;b.setAttribute('aria-label',name);b.dataset.sunSkill=id;
    if(!i)b.dataset.light='';
    else if(price.ult)b.dataset.sunUlt='';
    else if(i===1)b.dataset.heavy='';
    var type=a?D.skType(a):'attack',ic=a?D.skIcon(a,type):'sk_attack';
    b.style.setProperty('--k','var(--sk-'+type+',#ffce85)');
    b.innerHTML='<span class="sun-sock" aria-hidden="true">'+D.icon(ic,20)+'<i></i></span><b>'+esc(name)+'</b><small></small>';
    var drag=null,ignore=false;
    b.onpointerdown=function(e){
      if(!e.isPrimary||e.button!==0)return;
      ignore=false;
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
      if(b.setPointerCapture)b.setPointerCapture(e.pointerId);
    };
    b.onpointermove=function(e){
      if(!drag||drag.id!==e.pointerId||!e.buttons)return;
      if(!ignore&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10)return;
      ignore=true;
      var q=fight.state(i,N.now()-s.go),pos=bossPoint(e);
      aim={slot:i,self:q.self,radius:q.radius,on:!!(pos&&(q.self?!pos.boss&&Math.max(Math.abs(pos.x-u.x),Math.abs(pos.y-u.y))<=1:pos.boss))};
    };
    b.onpointercancel=b.onlostpointercapture=function(){if(drag){drag=null;aim=null;}};
    b.onpointerup=function(e){
      if(!drag||drag.id!==e.pointerId)return;
      var fire=aim&&aim.slot===i&&aim.on;
      drag=null;aim=null;
      if(fire)order(i);
    };
    b.onclick=function(e){if(!ignore||!e.detail)attack(i);ignore=false;};
    keys.appendChild(b);buttons.push(b);
  });
  if(buttons.length%4===1)buttons[buttons.length-1].classList.add('wide-end');
  $('.sr-hud').innerHTML='<section><b></b><small></small></section><div class="sun-gauges"></div>';
  ['체력','마나','행동','필살'].forEach(function(name,i){
    if(i===3&&!me.ult)return;
    var b=document.createElement('div');
    b.innerHTML='<i></i><span>'+name+'</span><strong></strong>';
    $('.sun-gauges').appendChild(b);bars.push(b);
  });
  function hud(t){
    text('.sr-hud b',who(u)+' · '+u.hero.tier+'단');
    text('.sr-hud small',drill?'이동 '+Math.ceil(fight.stepCost())+'  ·  내 피해 '+fmt(u.dmg):
      u.dead?'기여 기록 유지':'한 칸 이동 · 행동 '+Math.ceil(fight.stepCost()));
    var vals=[me.hp,me.mp,me.gauge,me.uc],max=[me.mhp,me.mmp,100,100];
    bars.forEach(function(b,i){
      var n=Math.max(0,Math.floor(vals[i]||0)),pct=Math.min(100,Math.floor(n*100/(max[i]||1)));
      b.firstChild.style.width=pct+'%';
      var val=n+(i>=2?'%':'');
      if(b.lastChild.textContent!==val)b.lastChild.textContent=val;
      b.title=b.children[1].textContent+' '+n+' / '+max[i];
    });
    buttons.forEach(function(b,i){
      var q=fight.state(i,t),active=i===queued;
      b.disabled=!!ended||!!u.dead;
      b.classList.toggle('booked',active);
      b.classList.toggle('riposte',active&&counterTurn>=0);
      b.classList.toggle('dim',!q.ready&&!active);
      b.classList.toggle('full',q.ult&&q.ready);
      b.setAttribute('aria-pressed',String(active));
      var tag=q.cd>0?Math.ceil(q.cd)+'초':q.ult?(me.uc>=100?'준비':Math.floor(me.uc)+'%'):
        i?(me.mp<q.mp?'마나 부족':'마나 '+q.mp):'행동 '+Math.ceil(q.ap);
      if(active)tag='예약'+(q.far?' · 거리':q.cd>0?' '+tag:me.mp<q.mp?' · 마나':me.gauge<q.ap?' · 행동':'');
      if(active&&counterTurn>=0&&q.ready)tag='반격 예약';
      var ratio=q.ult?me.uc:q.cd?100*(1-q.cd/Math.max(.01,fight.sim.skCd(me,D.SKILLS[fight.ids[i]]))):i?100:me.gauge*100/q.ap;
      var pct=Math.max(0,Math.min(100,Math.round(ratio)))+'%';
      if(b.style.getPropertyValue('--charge')!==pct)b.style.setProperty('--charge',pct);
      var timer=b.firstChild.lastChild,left=q.cd?String(Math.ceil(q.cd)):'';
      if(timer.textContent!==left)timer.textContent=left;
      b.classList.toggle('aiming',!!aim&&aim.slot===i);
      var cost=b.lastChild;if(cost.textContent!==tag)cost.textContent=tag;
    });
  }
  function step(now,press){
    if(drill&&(!drill.parent.isConnected||now>=drill.until)){o.close();return;}
    var t=drill&&course?Math.min(now,s.end)-s.go:now-s.go,p=rules.hazard(s.d,t),next=now<s.start?'hall':t<0?'intro':'fight';
    if(next!==mode){
      mode=next;target=null;
      if(mode!=='hall')chat.blur();
      $('.sr-talk').hidden=mode!=='hall';$('.sr-fight').hidden=mode!=='fight';
      $('.sr-life').hidden=mode==='intro';
      text('header b',course?'새해 첫 종':drill?'연습 · 어스름의 왕':mode==='hall'?'한빛탑 대기실':mode==='intro'?'서막 · 검은 해':'고대신 김썬규');
      if(mode==='hall')log.scrollTop=log.scrollHeight;
    }
    if(course&&mode==='fight')text('header b',course.phase(t)+'막 · '+course.name(t));
    if(helpers&&mode==='fight'&&!ended){
      var friends=helpers(Math.min(t,s.end-s.go-1));
      if(friends){roster=friends;board.receive(roster,t);}
    }
    var warn=p&&t<p.hit;
    if(warn&&p.freeze&&t>=p.hit-1350&&u.slipped!==p.i&&!u.frozenAt){
      target=null;u.frozenAt=p.i;
    }
    if(!warn||!p.freeze)u.frozenAt=0;
    if(!drill&&(!active()||!(course?D.bellNet:N).ready()||D.Online.uid!==u.id)){error({code:'account'});return;}
    if(!ended){
      var old=u.tick;
      if(!u.dead)R.bounds(u,Math.min(t,s.end-s.go-1),fight).forEach(function(ev){
        if(ev.i===counterTurn){
          if(!ev.evade)queued=-1;
          counterTurn=-1;
        }
        if(ev.evade)say(ev.break?'매듭 해제 · 반격 +55%':p&&p.safe&&p.safe.length?'마나 회복 · 반격 +55%':'회피! 다음 타격 +55%','#74ffff');
        if(ev.push){
          if(chase){chase=false;queued=-1;}
          thrust={at:now,by:ev.push};target=null;nextStep=now+240;
        }
        if(ev.hurt!=null)wound={at:now,msg:(ev.push?ev.push+'칸 밀림  ':'')+(ev.hurt?'-'+fmt(Math.ceil(ev.hurt*me.mhp/st.hp)):'방어!')};
      });
      fight.advance(Math.min(t,s.end-s.go-1));
      if(course&&B.link(u,roster,t,fight)){
        linkedAt=now;say('두 등불 연결! 행동 +30','#87fff4');sync(false);
      }
      if(u.dead&&!drill&&!u.retryAt){
        u.retryAt=(u.fell!=null?s.go+u.fell:now)+R.retryMs;
        target=null;queued=counterTurn=-1;
      }
      var changed=report(now);
      if(helpers){
        sum=u.dmg;late=u.late||0;
        roster.forEach(function(v){sum+=v.dmg;late+=v.late||0;});
        win=!B.life(maxHp,sum,late);

        if(u.dead&&!downAt){downAt=now;falls++;target=null;queued=counterTurn=-1;chase=false;}
        if(downAt&&now-downAt>1250){
          Object.assign(u,course.spawn(s.d,t),{hp:st.hp,dead:0,returned:t,busy:0,focus:0});
          fight=R.combat(u,s.go,true);me=fight.me;downAt=0;
          board=R.field(cv);board.receive(roster,t);
          say('연습 · 다시 일어났어요');
        }
      }
      if(drill&&(now>=s.end||(helpers?win:u.dead))){
        ended=now;target=null;
        keys.classList.remove('sun-skills');keys.innerHTML='<button data-retry>다시 연습</button><button data-close>돌아가기</button>';
        $('[data-retry]').onclick=function(){o.close();if(course)B.practice(drill.parent,u.hero,drill.until);else practice(drill.parent,u.hero);};
      }else if(now>=s.end)end(now);
      else{
        var moved=false,dest=target||approach(t,p);
        if(dest&&!u.dead&&now>=nextStep){
          var leave=warn&&R.red(p,u);
          if(mode==='hall'){
            u.x+=Math.sign(target.x-u.x);u.y+=Math.sign(target.y-u.y);
            nextStep=now+130;moved=true;
          }else if(mode==='fight'&&fight.step(dest.x,dest.y,t)){
            nextStep=now+fight.stride();moved=true;
            if(leave)u.dodge=p.i;
          }
          if(target&&target.x===u.x&&target.y===u.y)target=null;
        }
        if(queued>=0&&!press&&!u.dead&&mode==='fight'&&(!target||queued))cast(queued,t,now);
        if(!drill&&u.dead&&!u.sentDeath&&now>=(u.retrySend||0)){
          u.sentDeath=true;
          sync(true).then(function(ok){if(!ok&&u.dead){u.sentDeath=false;u.retrySend=N.now()+3000;}});
        }else if(!u.dead&&(moved||changed||old!==u.tick))sync(false);
      }
    }else if(!drill&&now-ended>=settle&&!finalizing){
      finalizing=true;o.close();
      finish(null,!!course);
      return;
    }
    var peers=roster.filter(function(v){return now-v.at<30000;});
    if(drill&&ended){
      text('header span',win?'토벌 성공':'연습 끝');
      if(helpers){
        var left=B.life(maxHp,sum,late);
        text('.sr-life b','남은 체력 '+fmt(left));
        $('.sr-life i').style.width=(100*left/maxHp)+'%';
        text('.sr-alert',(win?'토벌 성공':'연습 끝')+' · 쓰러진 횟수 '+falls+'회');
        text('.sr-hud',share(u.dmg,sum));
        $('.sr-alert').classList.remove('hot','evade');
        board.paint({time:t,now:now,u:u,peers:roster,calm:U.calm(),hit:0,fade:win?1:0});
        return;
      }
      $('.sr-life i').style.width='0%';
      text('.sr-alert',u.dead?'쓰러졌어요 · 붉은 칸 밖을 눌러 피하세요':'연습 완료 · 실전에서는 동료와 함께 싸워요');
      text('.sr-hud','내 피해 '+fmt(u.dmg)+'  ·  기록과 보상 없음');
      $('.sr-alert').classList.remove('hot');
      return;
    }
    text('header span',ended?'집계 '+clock(settle-now+ended):mode==='hall'?'개전 '+clock(s.start-now):mode==='fight'?(!drill?(peers.length+1)+'명 · ':'')+clock(s.end-now):'');
    var life=course?B.life(maxHp,sum,late):R.bossLife(drill?null:s.d,sum);
    var guarded=course&&t<course.reveal&&life===Math.round(maxHp*.15);
    text('.sr-life b',mode==='hall'?'참가 '+(peers.length+1)+'명 · 밤 10시 시작':(guarded?'보호 중  ':helpers?'연습  ':drill?'어스름의 왕  ':'')+fmt(life)+' / '+fmt(maxHp));
    $('.sr-life i').style.width=(100*life/maxHp)+'%';
    if(!drill){
      var waiting=mode==='fight'&&u.dead&&!ended,due=R.returnAt(s.d,u.retryAt),remain=due-now;
      $('.sr-share').hidden=mode==='intro';
      if(mode!=='intro')text('.sr-share',share(u.dmg,sum-myConfirmed+u.dmg));
      $('.sr-return').hidden=!waiting;
      if(waiting){
        back.disabled=retrying||!u.retryAt||remain>0||now>=s.end;
        text('[data-return]',retrying?'합류 중…':due>=s.end?'이번 전투는 관전만 가능해요':remain>0?'재도전까지 '+clock(remain):'다시 전투에 합류');
      }
      keys.hidden=!!u.dead;
    }
    if(mode==='fight'){
      var selected=fight.state(aim?aim.slot:Math.max(0,queued),t);
      var danger=warn&&!B.broken(p,u)&&(p.freeze?u.slipped===p.i:R.red(p,u)),far=selected.far,evading=escaping(p,t)&&!danger;
      var hint=warn?(course?p.tip:p.k===4?'불길이 뒤따라와요':p.k===5?'마나가 줄어요':p.k===2?'행동력이 줄어요':p.push?'두 칸 밀려요':'불길이 덮쳐요'):'';
      $('.sr-alert').classList.toggle('evade',!!(evading&&!u.dead&&!ended));
      $('.sr-alert').classList.toggle('hot',!!(danger&&!u.dead&&!ended));
      text('.sr-alert',ended?(win?'토벌 성공! 마지막 일격 확인 중':'시간 종료 · 피해 집계 중'):
        offline?'연결 확인 중 · 잠시 기다려 주세요':u.dead?(helpers?'연습 · 잠시 뒤 다시 일어나요':s.d===0?'기여 기록 유지 · 지금 다시 합류하세요':'대기실 · 전투를 지켜보며 기다려 주세요'):
        warn&&p.freeze?(danger?'얼음이 깨졌어요!':t<p.hit-1350?'곧 바닥이 얼어요 · 걸음을 멈추세요':p.tip):
        danger?(course?hint:'피하세요!  '+hint):
        course&&warn&&B.broken(p,u)?'매듭 해제 · 다음 타격은 반격':
        course&&warn&&p.safe.length?'등불을 나눠 지키면 행동 +30':
        course&&warn&&p.breakable?'안전 · 맞히면 매듭이 풀려요':
        guarded&&!warn?'다음 막이 열릴 때까지 힘을 모으세요':
        course&&t>=course.reveal&&t<course.reveal+1900?'탈이 깨졌다! 달을 삼킨 늑대':
        aim?buttons[aim.slot].title+(aim.on?' · 놓으면 실행':aim.self?' · 나에게 끌기':' · 보스에게 끌기'):
        chase&&far?(warn&&!approach(t,p)?'추격 대기 · 바닥을 눌러 이동':'사거리까지 접근 중 · 바닥을 누르면 취소'):
        evading?(far?'반격하려면 금빛 원 안으로 이동하세요':counterTurn>=0?'반격 예약 · 다시 누르면 취소':'지금 공격을 고르면 회피 후 반격'):
        warn?(p.k===4?'잠시 뒤 이 길에 불이 나요':far?'안전 · 금빛 원 안에서 공격하세요':'안전 · 지금 공격하세요'):
        p&&p.k===4?'보스가 건너뛰어요 · 두 길에서 나오세요':
        target&&me.gauge<fight.stepCost()?'행동력이 차면 계속 이동해요':far?'금빛 원 안으로 이동하세요':u.focus?'반격 준비 · 다음 타격 +55%':
        queued>=0?buttons[queued].title+' 예약 · 다시 누르면 취소':helpers&&t<2000?'연습 동료 2명 · 바닥은 이동, 보스는 공격':drill&&t<2000?'바닥은 이동 · 보스는 공격 · 기술은 눌러 쓰거나 끌기':'붉은 칸을 벗어나 반격하세요');
      hud(t);
    }
    return {fight:fight,bolt:boltAt&&!ended?now-boltAt:null,drill:!!drill,thrust:thrust,time:mode==='intro'?now-s.start:t,now:now,u:u,peers:peers,radius:selected?selected.radius:st.radius,aim:aim,target:target||approach(t,p),p:p,hit:Math.max(0,1-(now-lastHit)/260),
      link:linkedAt&&now-linkedAt<970?(now-linkedAt)/970:null,impact:impact,wound:wound,primed:counterTurn>=0,evading:evading,
      calm:U.calm(),battle:mode==='fight',intro:mode==='intro',note:note,fade:win?Math.min(1,(now-ended)/1300):0};
  }
  function loop(ms){
    if(!o.isConnected)return;
    if(ms-lastFrame>15){
      lastFrame=ms;var a=step(N.now());if(a)board.paint(a);
      if(!o.isConnected||(drill&&ended))return;
    }
    frame=requestAnimationFrame(loop);
  }
  o.onclose=function(){
    cancelAnimationFrame(frame);clearInterval(timer);if(net)net.close();
  };
  if(!drill){u.sentDeath=!!u.dead;receive(rows);}
  timer=setInterval(function(){if(document.hidden||drill&&ended)step(N.now());},350);
  frame=requestAnimationFrame(loop);
  return {rows:receive,error:error};
}
var el=document.getElementById('s-title');if(el&&el.querySelector('.title-top'))R.title(el);
})(DS);



var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(n, lo, hi) { return Number.isInteger(n) && n >= lo && n <= hi; }
function gen(g) { return num(g, 1, 999999); }
function str(s, n) { return typeof s === 'string' && s.length <= n; }
function cls(k) { return str(k, 16) && own(D.CLASSES, k) && !D.CLASSES[k].master; }


var fields = ['hp','mp','atk','mag','def','res','spd','cr','dr','r0','r1','bs','up','ur'];
function snap(c) {
  if (!obj(c) || c.k !== 'lord' || !cls(c.cls) || !num(c.L, 1, 110) || !num(c.g, 1, 5) ||
      !str(c.name, 24) || !c.name.trim() || !str(c.house, 32) || !str(c.sk, 200) ||
      !str(c.ul, 40) || !str(c.w, 40) || !str(c.a, 40) || !cls(c.hs)) return null;
  var o = { name:c.name, house:c.house, cls:c.cls, hs:c.hs, L:c.L, g:c.g, k:'lord', pl:'맹주', sk:c.sk, ul:c.ul, w:c.w, a:c.a };
  for (var i = 0; i < fields.length; i++) {
    var k = fields[i]; if (!num(c[k], 0, 1000000)) return null;
    o[k] = c[k];
  }
  if (!o.hp || !o.spd || !num(o.r1, 1, 6) || o.r0 > o.r1 || !num(o.bs, 50, 300) ||
      !num(o.up, 100, 250) || !num(o.ur, 50, 250) || o.cr > 2000 || o.dr > 500) return null;
  if (o.L > 100) {
    if (!str(c.tk, 24) || !D.ascCls(c.tk) || c.tk.split('+').indexOf(o.cls) < 0) return null;
    o.tk = c.tk;
  } else if (c.tk != null) return null;
  if (c.wi != null) {
    if (!str(c.wi, 32) || !own(D.WI, c.wi)) return null;
    o.wi = c.wi;
    if (c.wa === 1) o.wa = 1;
  }
  if (c.wa != null && !o.wa) return null;
  if (o.ul && (!own(D.ULTS, o.ul) || (o.ul.slice(0, 2) === 'w_' && o.ul !== 'w_' + o.wi + (o.wa ? '_x' : '')))) return null;

  var skills = D.charSkills({ cls:o.cls, L:Math.min(o.L, 100) }), inherited = 0;
  if (o.tk) skills.push(D.ASC[o.tk].sk);
  o.sk = o.sk.split(',').filter(function (id) {
    return skills.indexOf(id) >= 0 || (o.tk && /^xu_/.test(id) && ++inherited <= 3);
  }).join(',');
  var pc = c.pc, lk = c.lk;
  if (pc != null) {
    if (!Array.isArray(pc) || pc.length !== 5 || !Number.isFinite(pc[0]) || !Number.isFinite(pc[1]) ||
        !Number.isFinite(pc[2]) || !str(pc[3], 10) || pc[4] !== '') return null;
    o.pc = pc.slice();
  }
  if (lk != null) {
    if (!Array.isArray(lk) || lk.length !== 3 || !str(lk[0], 160) || !str(lk[1], 24) || !Number.isFinite(lk[2])) return null;
    if (D.hallLookOK(lk[0])) o.lk = lk.slice();
  }
  var doc = D.hallRow('five', { v:1, c:o }), r = doc && doc.champ;
  if (!r || r.k !== 'lord' || r.L !== o.L || r.w !== o.w || r.a !== o.a || !Number.isFinite(r.pow)) return null;
  o.name = r.name; o.house = r.house; o.pow = Math.round(r.pow);
  o.hp = r.hp; o.mp = r.mp; o.atk = r.atk; o.mag = r.mag; o.def = r.def; o.res = r.res;
  o.spd = Math.round(r.spd * 100); o.cr = Math.round(r.crit * 1000); o.dr = Math.round(r.drain * 1000);
  o.pc = [r.spd, r.crit, r.drain, r.personal || '', ''];
  o.sk = r.skills.join(',');
  if (r.lk) o.lk = r.lk;
  return o;
}
function safeSnap(c) { try { return snap(c); } catch (x) { return null; } }
function lord(s) {

  try { return snap(D.hallSnap(s, 'h')); } catch (x) { if (D.DEBUG) throw x; return null; }
}


function positions(a, read) {
  if (!Array.isArray(a) || a.length > 5 || (read && !a.length)) return null;
  var out = [], used = {}, cells = {};
  for (var i = 0; i < a.length; i++) {
    var q = a[i];
    if (!obj(q) || !gen(q.g) || !num(q.p, 0, 14) || used[q.g] || cells[q.p]) return null;
    used[q.g] = cells[q.p] = 1;
    var t = { g:q.g, p:q.p };
    if (read) { t.c = safeSnap(q.c); if (!t.c) return null; }
    out.push(t);
  }
  return out;
}
D.fiveRead = function (list) { return positions(list, true); };



function oldSnap(s, g, pid, kept) {
  var p = pid && s.lin && s.lin.P && s.lin.P[pid], sn = p && p.snap || {};
  if (!obj(p) && !kept) return null;
  if (!p) p = {};
  var film = s.film && s.film.g && s.film.g[g], scene = film && Array.isArray(film.sc) &&
    film.sc.filter(function (q) { return q && q.k === 'stand'; })[0];
  var face = scene && scene.f && scene.f[0], look = face && str(face[0], 160) ? face[0] : '';
  var name = scene && scene.n && scene.n[0] || kept && kept.name || p.ttl || p.n;
  var job = kept && kept.cls || sn.cls || p.cls, L = kept && kept.L0 || sn.L || p.L;
  if (!str(name, 24) || !name || !cls(job) || !num(L, 1, 110)) return null;
  var wi = /[#,]wi=([A-Za-z0-9_]+)/.exec(look), id = wi ? wi[1] : p && p.wi;
  var aw = wi ? /[#,]wa=1(,|$)/.test(look) : p && p.wa;
  var tk = sn.tk;
  if (L > 100) {
    var z = look.split('#')[0].replace(/_11$/, '');
    if (own(D.CLASSES, z) && D.CLASSES[z].asc) tk = D.CLASSES[z].asc;
    if (!str(tk, 24) || !D.ascCls(tk) || tk.split('+').indexOf(job) < 0) L = 100;
  }
  var h = { id:1, name:name, cls:job, L:L }, ps = h.ps = { L:L, g:3 };
  if (L > 100) { h.tk = ps.tk = tk; h.tz = ps.tz = 1; }
  if (str(id, 32) && own(D.WI, id)) {
    ps.wi = id; ps.g = 5; if (aw) ps.wa = 1;
    ps.ul = 'w_' + id + (aw ? '_x' : '');
  }

  D.stdGear(h, D.tierOfL(L));
  return lord({ hero:1, chars:{ 1:h }, mercs:[], name:name });
}
function recover(s, book, seen) {
  var e = s.eg, ids = {}, keep = {}, pass = e.pass, hero = s.chars && s.chars[s.hero];
  function want(g) { return gen(g) && g < e.gen && !seen[g]; }
  function add(g, c) { if (c) { book.push({ g:g, c:c, old:1 }); seen[g] = 1; } }
  function note(g, pid) { if (want(g) && Number.isSafeInteger(pid) && pid > 0) ids[g] = pid; }
  if (s.lin && Array.isArray(s.lin.log)) s.lin.log.forEach(function (x) { if (x && x.t === 'stand' && x.x) note(x.x.g, x.a); });
  if (e.stand && !e.stand.on) note(e.stand.g, e.stand.lp);
  if (Array.isArray(e.hist)) e.hist.forEach(function (h) { if (h && h.w != null) note(h.g, h.lp); });

  var prev = e.gen - 1;
  if (pass && pass.g === e.gen && pass.y === 0 && !pass.hd && !pass.hand && hero && want(prev) &&
      (!ids[prev] || ids[prev] === hero.pid)) add(prev, lord(s));
  if (Array.isArray(e.roll)) e.roll.forEach(function (r) {
    if (!r || !gen(r.g) || !want(r.g - 1) || r.how !== 'keep' || !Array.isArray(r.peace)) return;
    var h = r.peace.filter(function (q) { return q && q.k === 'c'; })[0];
    if (h) { keep[r.g - 1] = h; if (!ids[r.g - 1]) ids[r.g - 1] = 0; }
  });
  Object.keys(ids).forEach(function (k) {
    if (want(+k)) add(+k, oldSnap(s, +k, ids[k], keep[k]));
  });
}
D.fiveBook = function (s) {
  var a = s && s.five && s.five.book, b = [], seen = {}, g = s && s.eg && s.eg.gen;
  if (!gen(g) || g < 2) return b;
  if (Array.isArray(a)) a.forEach(function (r) {
    if (!obj(r) || !gen(r.g) || r.g >= g || seen[r.g]) return;
    var c = safeSnap(r.c); if (!c) return;
    var row = { g:r.g, c:c }; if (r.old === 1) row.old = 1;
    seen[r.g] = 1; b.push(row);
  });
  if (b.length < g - 1) recover(s, b, seen);
  return b.sort(function (x, y) { return y.g - x.g; });
};
function fromBook(b, t) {
  if (!t) return null;
  var rows = {};
  b.forEach(function (r) { rows[r.g] = r.c; });
  for (var i = 0; i < t.length; i++) if (!rows[t[i].g]) return null;
  return t.map(function (q) { return { g:q.g, p:q.p, c:rows[q.g] }; });
}
D.fiveTeam = function (s) {
  var t = positions(s && s.five && s.five.team, false);
  return t && t.length ? fromBook(D.fiveBook(s), t) || [] : [];
};
D.fiveSet = function (s, a) {
  var t = positions(a, false);
  if (!obj(s) || !t) return false;
  var b = D.fiveBook(s);
  if (!fromBook(b, t)) return false;
  s.five = { v:1, book:b, team:t };
  return true;
};
D.fiveFix = function (s) {
  var b = D.fiveBook(s), t = positions(s.five && s.five.team, false);
  if (b.length) s.five = { v:1, book:b, team:fromBook(b, t) ? t : [] };
  else delete s.five;
};
D.fiveKeep = function (s) {
  var g = s.eg.gen, h = s.chars && s.chars[s.hero];
  if (!gen(g) || !h || h.down || h.vac) return;
  var c = lord(s); if (!c) return;
  D.fiveFix(s);
  if (!s.five) s.five = { v:1, book:[], team:[] };
  s.five.book.unshift({ g:g, c:c });
};
})(DS);



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


var RULE = DS.FIVE_BATTLE = { max: 90, hp: 30, heat: 18, asc: 0.43, span: 70, rally: 50, drive: 0.8, guard: [0, 0.35, 0.7], gap: 0.85 };
var half = [
  'FFFFFFFFFFFFF',
  'Fff...r...ffF',
  'F.....r.....F',
  'F..rrrrrrr..F',
  'F..r..r..r..F',
  'Ff.r..r..r.fF',
  'F..r..r..r..F',
  'F.hh..r..hh.F',
  'Ff...rrr...fF',
  'F..f.rrr.f..F'
];

var rows = half.concat(['F~~==~=~==~~F'], half.slice().reverse());
function team(list, side) {
  var a = DS.fiveRead(list), out = [], red = side === 'enemy';
  if (!a) return null;


  a.sort(function (x, y) { return x.g - y.g; });
  for (var i = 0; i < a.length; i++) {
    var m = a[i], id = (red ? 'fiveB' : 'fiveA') + i, r = DS.hallChampRow(id, m.c);
    if (!r || r.k !== 'lord') return null;
    var u = DS.hallSpec(r, id);


    if (u.L < DS.TOURNEY.even.L) {
      var base = DS.tourneyChampSpec(r);
      u.hp = u.mhp = Math.round(base.mhp / (DS.TOURNEY.even.cls[r.cls] || 1));
      u.mp = u.mmp = base.mmp; u.atk = base.atk; u.mag = base.mag;
      u.def = base.def; u.res = base.res; u.spd = base.spd;
    }
    u.id = id; u.side = side; u.arena = 1; u.auto = true; if (red) u.arSide = 1;
    u.generation = m.g; u.slot = m.p;
    var x = 2 + m.p % 5 * 2, y = 14 + Math.floor(m.p / 5) * 2;
    u.x = red ? rows[0].length - 1 - x : x; u.y = red ? rows.length - 1 - y : y;
    u.hpK = RULE.hp; u.hp = u.mhp = Math.round(u.mhp * u.hpK);
    out.push(u);
  }
  return out;
}


function ultimate(sim, u) {
  var S = u.ult && DS.SKILLS[u.ult];
  if (!S || u.uc < 100 || (u.fx && u.fx.seal)) return false;
  var foes = sim.foes(u);
  if (!foes.length) return false;
  if (S.tg === 'self' && S.side === 'ally') {
    var targets = sim.victims(u, S, sim.areaTiles(u, S, u.x, u.y));
    var cures = S.eff.some(function (e) {
      return e.t === 'heal' || e.t === 'mend' || e.t === 'aura' || e.t === 'cleanse';
    });
    if (cures) {
      var need = targets.some(function (v) { return v.role === 'cmd' && (v.hp < v.mhp * 0.8 || DS.aiDirty(v)); });
      if (!need && S.eff[0].t === 'mend') need = !!sim.mendTgt(u, S.eff[0].r);
      if (!need) return false;
    } else if (!foes.some(function (v) { return DS.fpDist(u, v) <= 5; })) return false;
    return sim.cast(u, u.ult, null);
  }
  var target = sim.rsvTarget(u, S, foes);
  if (target) return sim.cast(u, u.ult, target.t);

  if (S.tg === 'tile' && S.rng && S.area && !S.leap && S.rng[0] > 1 &&
      foes.some(function (v) { return DS.fpDist(u, v) < S.rng[0]; })) {
    var tiles = sim.diamond(u.x, u.y, S.rng[0]), best = 0;
    tiles.forEach(function (p) {
      if (DS.fpTile(p[0], p[1], u) !== S.rng[0]) return;
      var n = sim.victims(u, S, sim.areaTiles(u, S, p[0], p[1])).length;
      if (n > best) { best = n; target = { x: p[0], y: p[1] }; }
    });
    if (target) return sim.cast(u, u.ult, target);
  }

  if ((S.tg === 'dir' || S.tg === 'self') && sim.reach(u) > 1 && sim.canStep(u) &&
      foes.some(function (v) { return DS.fpDist(u, v) <= sim.reach(u); })) {
    var steps = sim.diamond(u.x, u.y, 1), at = -1;
    for (var i = 0; i < steps.length; i++) {
      var x = steps[i][0], y = steps[i][1], k = y * sim.w + x;
      if (sim.occ[k] || sim.dz[u.side][k] || !sim.pass(u.mt,x,y) || sim.stepCost(u,k) > u.gauge) continue;
      var probe = Object.create(u); probe.x = x; probe.y = y;
      if (sim.rsvTarget(probe,S,foes)) { at = k; break; }
    }
    if (at >= 0) return sim.step(u,at);
  }
  return false;
}
function left(line) {
  var n = 0, hp = 0;
  line.forEach(function (u) { if (!u.dead) { n++; hp += Math.round(1000000 * u.hp / u.mhp); } });
  return { n: n, hp: hp };
}

DS.fiveSawUntil = function (tick, v, until) {
  return tick >= until && (!v.dead || Math.round(v.deadT * 20) >= until);
};

DS.fiveOpening = function (opening, g) {
  var hit = opening.ally[g], by = hit ? hit.by : {}, dealt = 0;
  for (var k in opening.enemy) dealt += opening.enemy[k].by[g] || 0;
  return { by: by, count: Object.keys(by).length, received: hit ? hit.damage : 0, dealt: dealt };
};
function credit(by, g, damage) { by[g] = (by[g] || 0) + damage; }


DS.fiveTrace = function (side, prior, live) {
  var period, follow, latest = { ally: {}, enemy: {} }, recent = {}, compared = {}, span = RULE.rally;
  var opening = live ? null : { ally: {}, enemy: {} };
  function summary(by) {
    var ids = Object.keys(by);
    return { by: by, count: ids.length, damage: ids.reduce(function (sum, g) { return sum + by[g]; }, 0) };
  }
  return {

    opening: function () { return period ? opening : null; },


    begin: function (tick, afterFall) {
      if (live) return;
      follow = afterFall;
      period = { start: tick, received: 0, dealt: 0, late: 0, lateReceived: 0 };
    },
    exchange: function (tick) {
      if (period && tick >= period.start + 2 * span && (period.received || period.dealt || period.late || period.lateReceived))
        return period;
      return null;
    },
    hit: function (tick, v, src, damage) {
      if (src.side === v.side || src.role !== 'cmd' || damage <= 0) return;
      var g = v.generation, line = latest[v.side], by = line[g] || (line[g] = {});
      by[src.generation] = tick;
      if (!period && opening) {
        var start = opening[v.side][g] || (opening[v.side][g] = { damage: 0, by: {} });
        start.damage += damage;
        credit(start.by, src.generation, damage);
      }
      if (period && tick > period.start) {

        if (follow && tick > follow.tick && src.side === side && src.generation === follow.g && !src.dead)
          follow.damage += damage;
        var elapsed = tick - period.start;
        if (elapsed <= span) {
          if (v.side === side) period.received += damage;
          else period.dealt += damage;
        } else if (elapsed <= 2 * span) {
          if (v.side === side) period.lateReceived += damage;
          else period.late += damage;
        }
      }
      if (live || v.side !== side) return;
      var ring = recent[g] || (recent[g] = []);
      var i = tick % span, row = ring[i];
      if (!row || row.tick !== tick) row = ring[i] = { tick: tick, by: {} };
      credit(row.by, src.generation, damage);
      if (prior && g === prior.g && tick > prior.tick - span && tick <= prior.tick)
        credit(compared, src.generation, damage);
    },
    attackers: function (tick, v) {
      if (v.dead) return 0;
      var by = latest[v.side][v.generation], n = 0;
      for (var g in by) if (by[g] > tick - 20) n++;
      return n;
    },
    loss: function (v) {
      var tick = Math.round(v.deadT * 20), by = {};
      (recent[v.generation] || []).forEach(function (row) {
        if (row.tick > tick - span && row.tick <= tick)
          Object.keys(row.by).forEach(function (g) { credit(by, g, row.by[g]); });
      });
      var lost = summary(by);
      if (!lost.count || lost.damage * 10 < v.mhp) return null;
      lost.tick = tick; lost.g = v.generation;
      return lost;
    },
    compare: function (tick, v) {
      if (!prior || v.generation !== prior.g || !DS.fiveSawUntil(tick, v, prior.tick)) return null;
      return summary(compared);
    }
  };
};

DS.fiveBattle = function (a, b, opt) {
  var A = team(a, 'ally'), B = team(b, 'enemy');
  if (!A || !B) return null;
  var seed = ((opt && opt.seed) | 0) || 7, order = A.concat(B), rnd = DS.rng(seed ^ 0x145b);

  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1)), tmp = order[j]; order[j] = order[i]; order[i] = tmp;
  }
  var sim = new DS.Sim({ map: rows, mode: 'scn', units: order, seed: seed, inv: {} });
  function find(u) { return sim.byId[u.id]; }
  var D = { sim: sim, rows: rows.slice(), A: A.map(find), B: B.map(find), t: 0, max: RULE.max,
    tick: 0, done: false, win: null, how: null, dmg: {}, heal: {}, ults: {}, guards: {}, defeatedBy: {} };
  var block = { ally: null, enemy: null }, nextUlt = { ally: 0, enemy: 0 };
  sim.five = { regen: DS.DUEL_MOVE.regen }; sim.vs = sim.hunt = sim.combat = sim.wiNoGold = true;
  sim.hallAscUltMul = 0.6;
  sim.units.forEach(function (u) {
    u.aggro = true; u.gauge = 90; u.busy = 0.35 + sim.rand() * 0.35;
    u.uc = u.ult ? 42 + Math.floor(sim.rand() * 19) : 0;
    D.dmg[u.id] = D.heal[u.id] = D.ults[u.id] = D.guards[u.id] = 0;
  });

  sim.paced = function () { return true; };
  var add = sim.add, cd = sim.skCd;
  sim.skCd = function (u, S) {
    var t = cd.call(this, u, S);
    return S.ult ? t : Math.max(t, DS.DUEL_MOVE.again);
  };
  sim.add = function (s) {
    if (s.role === 'summon') {
      if (s.side === 'enemy') s.arSide = 1;
      s.arena = 1; s.hpK = RULE.hp;
    }
    return add.call(this, s);
  };
  sim.think = function (u) {
    u.idle = false;
    if (u.role !== 'cmd') return this.aiMerc(u);
    if (this.t >= nextUlt[u.side] && ultimate(this, u)) {
      if (u.uc < 100) nextUlt[u.side] = this.t + RULE.gap;
      return;
    }
    return this.aiCmd(u);
  };
  D.stats = { ally: { blocked: 0, extra: 0, perfect: 0 }, enemy: { blocked: 0, extra: 0, perfect: 0 } };

  D.queued = function (side) {
    var g = block[side];
    return !D.done && g && D.tick <= g.waitUntil ? g : null;
  };
  D.active = function (side) {
    var g = block[side];
    return !D.done && g && D.tick <= g.until && !D.queued(side) ? g : null;
  };

  var watch = {};
  D.guard = function (side, grade, hits) {
    if (D.done || (side !== 'ally' && side !== 'enemy') || !Number.isInteger(grade) || grade < 0 || grade > 4) return false;
    watch[side] = hits ? { until: D.tick + RULE.rally, hits: hits } : null;
    var wait = grade === 4 ? RULE.rally : 0;
    block[side] = grade ? { grade: wait ? 3 : grade, waitUntil: wait ? D.tick + wait : -1,
      until: D.tick + wait + (grade === 1 ? RULE.span : RULE.rally), total: 0, by: {} } : null;
    if (grade >= 2) D.stats[side].perfect++;
    return true;
  };
  function direct(v, src, o) {
    return v.role === 'cmd' && src && src.side !== v.side &&
      !o.refl && !o.hz && o.type !== 'poison' && o.type !== 'burn' && o.type !== 'reflect';
  }

  sim.five.record = function (v, src, o, taken) {
    if (!direct(v, src, o)) return;
    var period = watch[v.side];
    if (opt && opt.trace) opt.trace.hit(D.tick, v, src, taken);
    if (period && D.tick <= period.until) {
      var entry = period.hits[v.generation] || (period.hits[v.generation] = { count: 0, damage: 0, by: {} });

      if (src.role === 'cmd') credit(entry.by, src.generation, taken);
      entry.count++; entry.damage += taken;
    }
  };

  sim.fiveGuard = function (v, dmg, src, o) {
    if (dmg <= 0 || !direct(v, src, o)) return dmg;
    var def = D.active(v.side), atk = src.role === 'cmd' && D.active(src.side);
    var rate = def && RULE.guard[def.grade] || 0;
    var bonus = atk && atk.grade === 3 ? Math.round(dmg * RULE.drive) : 0;
    var hit = dmg + bonus;
    var final = rate || bonus ? Math.max(1, hit - Math.round(hit * rate)) : dmg;
    var taken = Math.min(v.hp, final);
    if (hit > dmg) {
      var extra = taken - Math.min(v.hp, Math.max(1, dmg - Math.round(dmg * rate)));
      if (extra > 0) {
        D.stats[src.side].extra += extra; atk.total += extra; credit(atk.by, src.id, extra);
        this.emit({ t: 'fiveDrive', id: src.id, v: extra });
      }
    }
    if (hit > final) {
      var cut = Math.min(v.hp, hit) - Math.min(v.hp, final);
      if (def.grade === 1) block[v.side] = null;
      if (cut > 0) {
        D.guards[v.id]++; D.stats[v.side].blocked += cut; def.total += cut; credit(def.by, v.id, cut);
        this.emit({ t: 'fiveGuard', id: v.id, grade: def.grade, by: src.id, v: cut });
      }
    }
    return final;
  };

  D.heat = function () { return 1 + Math.floor(D.tick / (RULE.heat * 20)); };

  var hurt = sim.hurt, heal = sim.heal;
  sim.hurt = function (v, dmg, src, o) {
    if (src && src.side !== v.side && dmg > 0 && !(o && o.refl)) {

      var from = this.byId[src.owner] || src, to = this.byId[v.owner] || v;
      var k = from.tk ? RULE.asc : to.tk ? 1 / RULE.asc : 1;
      dmg = Math.max(1, Math.round(dmg * k)) * D.heat();
    }
    return hurt.call(this, v, dmg, src, o);
  };
  sim.heal = function (v, n, quiet, healer) {
    var a = heal.apply(this, arguments);
    var who = healer || v, id = who.owner || who.id;
    if (a > 0 && D.heal[id] != null) D.heal[id] += a;
    return a;
  };
  D.step = function () {
    if (D.done) return [];
    D.t = ++D.tick / 20; sim.tick(0.05);
    var l = left(D.A), r = left(D.B);
    if (!l.n || !r.n || D.tick >= D.max * 20) {
      var score = l.n - r.n || l.hp - r.hp;
      D.done = true; D.win = score > 0 ? 'ally' : score < 0 ? 'enemy' : 'draw';
      D.how = !l.n || !r.n ? 'ko' : 'time'; sim.result = D.how;
      if (D.how === 'time') D.decision = { ally: l, enemy: r };
      sim.tele.forEach(function (T) { sim.emit({ t: 'castEnd', tid: T.id, cancel: true }); });
      sim.tele = []; sim.seqClear();
    }
    var ev = sim.drain();
    ev.forEach(function (e) {
      if (e.t === 'ult') D.ults[e.id]++;

      if (e.t === 'die' && D.dmg[e.id] != null && D.dmg[e.by] != null) D.defeatedBy[e.id] = e.by;
      if (e.t !== 'hit' || !e.by) return;
      var by = sim.byId[e.by], unit = sim.byId[e.id];
      if (!by || !unit || by.side === unit.side) return;
      var id = by.owner || by.id; if (D.dmg[id] != null) D.dmg[id] += e.lost == null ? e.v : e.lost;
    });
    return ev;
  };

  D.hash = function () {
    var h = 2166136261;
    function mix(x) { h = Math.imul(h ^ (x | 0), 16777619); }
    function str(k) { for (var i = 0; k && i < k.length; i++) mix(k.charCodeAt(i)); mix(0); }
    mix(seed); mix(D.tick); mix(sim.units.length); mix(sim.sq.length); mix(sim.zn.length); str(D.win);
    ['ally', 'enemy'].forEach(function (side) {
      var g = D.active(side) || D.queued(side); mix(D.queued(side) ? 4 : g && g.grade); mix(g && g.until); mix(Math.round(nextUlt[side] * 20));
    });
    sim.units.forEach(function (u) {
      str(u.id); mix(u.dead); mix(u.x); mix(u.y); mix(u.mhp); mix(Math.round(u.hp * 8));
      mix(Math.round(u.mp * 8)); mix(Math.round(u.uc * 8)); mix(Math.round(u.gauge * 8)); mix(Math.round(u.busy * 20));
      [u.cd, u.buffs, u.st].forEach(function (o) {
        for (var k in o) { var b = o[k]; str(k); mix(Math.round((typeof b === 'number' ? b : b.t) * 20)); mix(b.p); }
      });
    });
    return h >>> 0;
  };
  return D;
};
})();


(function (D) {
'use strict';
var N = D.fiveNet = {}, cache = null;
function err(k) { return { code: k }; }
function clone(x) { return JSON.parse(JSON.stringify(x)); }
function owner() {
  var b = D.hallFiveStore();
  if (!b || b.me !== D.hallMe()) return (cache = null);
  if (!cache || cache.b.me !== b.me || cache.b.mock !== b.mock || cache.b.db !== b.db) {
    cache = { b: b, rows: [], version: 0 };
  }
  return cache;
}
N.ready = function () { return !!owner(); };
N.rows = function () { var s = owner(); return s ? clone(s.rows) : []; };
function run(s, work) {
  var until = Date.now() + 10000;
  function check() {
    if (owner() !== s) throw err('account');
    if (Date.now() >= until) throw err('timeout');
  }
  return new Promise(function (resolve, reject) {
    var timer = setTimeout(function () { reject(err('timeout')); }, 10000);
    Promise.resolve().then(function () { check(); return work(check); }).then(function (v) {
      clearTimeout(timer); resolve(v);
    }, function (e) { clearTimeout(timer); reject(err(e && e.code || 'offline')); });
  });
}
function data(d) {
  if (d && d.metadata && (d.metadata.fromCache || d.metadata.hasPendingWrites)) throw err('offline');
  return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) ? d.data() : null;
}
function row(id, doc) {
  var f = doc && doc.lv && doc.lv.five;
  if (!f || f.v !== 1 || doc.v !== 1) return null;
  try {
    var h = D.hallRow(id, { v: 1, name: doc.name, al: doc.al });
    var team = h && D.fiveRead(f.team);
    return team ? { id: id, name: D.hallFam(h) || '상대', team: team, plan: [2,3,4].includes(f.plan) ? f.plan : 1 } : null;
  } catch (e) { return null; }
}

function list(b) {
  var db = b.db, n = D.HALL.scanN;
  if (!db || !db.runTransaction) return b.list();
  var q = db.collection('hall').where('lv.five.v', '==', 1).limit(n);
  return q.get({ source: 'server' }).then(function (snap) {
    if (snap.metadata && (snap.metadata.fromCache || snap.metadata.hasPendingWrites)) throw err('offline');
    return snap.docs.map(function (d) { return { id: d.id, d: data(d) }; });
  });
}
N.refresh = function () {
  var s = owner();
  if (!s) return Promise.reject(err('offline'));
  if (s.read) return s.read;
  var b = s.b, version = s.version;
  s.read = run(s, function (check) {
    return list(b).then(function (docs) {
      check();
      if (docs.length < D.HALL.scanN || !b.db || docs.some(function (e) { return e.id === b.me; })) return docs;
      var ref = b.db.doc('hall/' + b.me);
      return (b.db.runTransaction ? ref.get({ source: 'server' }) : ref.get()).then(function (d) {
        docs.push({ id: b.me, d: data(d) }); return docs;
      });
    }).then(function (docs) {
      check();
      var rows = docs.map(function (x) { return row(x.id, x.d); }).filter(Boolean);

      if (version !== s.version) rows = rows.filter(function (r) { return r.id !== b.me; }).concat(s.rows.filter(function (r) { return r.id === b.me; }));
      s.rows = rows;
      return clone(rows);
    });
  }).then(function (rows) { s.read = null; return rows; }, function (e) { s.read = null; throw e; });
  return s.read;
};

function write(b, formation, check) {
  var db = b.db, ref = db && db.doc('hall/' + b.me);
  function change(old, tx) {
    check();
    if (!formation && !(old && old.lv && old.lv.five)) return null;
    if (!old) {
      var seed = b.seed();
      if (!seed) throw err('offline');
      delete seed.lv; delete seed.lvTo;
      if (tx) { tx.set(ref, seed); return 'seed'; }
      return (db ? ref.set(seed) : b.put(seed)).then(function () { return 'seed'; });
    }
    if (formation && old.v !== 1) throw err('version');
    var lv = Object.assign({}, old.lv || {});
    if (formation) lv.five = formation; else delete lv.five;
    var patch = { lv: lv, lvTo: old.lvTo || null };
    if (tx) { tx.update(ref, patch); return old; }
    var put = !db ? b.put(patch) : ref.update ? ref.update(patch) : ref.set(Object.assign({}, old, patch));
    return put.then(function () { return old; });
  }
  function save() {
    check();
    if (!db) return Promise.resolve(change(b.mock.docs[b.me]));
    if (db.runTransaction) return db.runTransaction(function (tx) {
      return tx.get(ref).then(function (d) { return change(data(d), tx); });
    });
    return ref.get().then(function (d) { return change(data(d)); });
  }
  function commit() { return save().then(function (v) { return v === 'seed' ? save() : v; }); }
  return b.order ? b.order(commit) : commit();
}
N.publish = function (list, plan) {
  var s = owner(), team = null;
  if (!s) return Promise.reject(err('offline'));
  if (s.writing) return Promise.reject(err('busy'));
  if (!Array.isArray(list)) return Promise.reject(err('invalid-team'));
  if (list.length) {
    try { var clean = D.fiveRead(list); if (clean) team = clone(clean); } catch (e) {}
    if (!team) return Promise.reject(err('invalid-team'));
  }
  var formation = team && { v: 1, team: team };
  if (formation && [2,3,4].includes(plan)) formation.plan = plan;
  s.writing = true;
  return run(s, function (check) {
    return write(s.b, formation, check).then(function (doc) {
      check();
      if (doc === 'seed') throw err('missing');
      var id = s.b.me, mine = team && row(id, { v: 1, name: doc.name, al: doc.al, lv: { five: formation } });
      s.rows = s.rows.filter(function (r) { return r.id !== id; });
      if (mine) s.rows.push(mine);
      s.version++;
      return true;
    });
  }).then(function (ok) { s.writing = false; return ok; }, function (e) { s.writing = false; throw e; });
};
})(DS);


(function (D) {
'use strict';
var U = D.ui, N = D.liveNet, cur = null, lastAsk = 0, recent = [], muted = new Map();
function notify(s) { U.toast(s, 3200); }
function key() { return Date.now().toString(36) + Math.random().toString(36).slice(2,9); }
function ready() {
  return !cur && !N.busy() && !D.liveHeld() && N.quiet() && !(D.watchState && D.watchState()) &&
    !document.querySelector('#app .ov.sr-pop:not(.fv-home):not(.ghost)');
}
function clear(q) {
  if (cur !== q) return;
  clearInterval(q.timer); cur = null;
  recent.push(q.id+'|'+q.key); if (recent.length > 36) recent.shift();
  if (q.box) { q.box.onclose = null; q.box.close(); q.box = null; }

  setTimeout(function () {
    var n = N.now();
    if (n && n.cur && n.cur.st === 'five' && n.cur.k === q.key) n.pub(null);
  }, 4200);
}
function send(q, kind) {
  var x = { kind:kind, acts:q.acts, checks:q.checks };
  if (kind === 'ask' || kind === 'yes') x.team = q.team;
  if (kind === 'ask') x.seed = q.seed;
  if (kind === 'end') x.end = q.end;
  q.sent = Date.now();
  q.net.pub({st:'five', k:q.key, to:q.id, n:++q.n, v:String(D.BUILD), at:q.sent, x:x});
}
function stop(q, reason, tell) {
  if (q !== cur) return;
  if (tell) send(q,'bye');
  clear(q);
  if (q.field) q.field.abort();
  if (reason) notify(reason);
}
function game(q) {
  if (q.box) { q.box.onclose = null; q.box.close(); q.box = null; }
  q.state = 'play';
  var link = {

    sync:function (i, grade, hash) {
      if (q !== cur) return null;
      if (q.acts.length === i) {
        q.acts += grade; q.checks.push(hash >>> 0); send(q,'play');
      }
      if (q.theirs.length <= i) return null;
      if (q.otherChecks[i] !== (hash >>> 0)) { stop(q,'두 전투의 기록이 달라 멈췄어요.',true); return null; }
      return +q.theirs[i];
    },
    finish:function (hash) {
      if (q !== cur) return false;
      if (q.end == null) { q.end = hash >>> 0; send(q,'end'); }
      if (q.otherEnd == null) return false;
      if (q.otherEnd !== q.end) { stop(q,'두 전투의 결과가 달라 멈췄어요.',true); return false; }
      send(q,'end'); clear(q); return true;
    },
    leave:function () { stop(q,'',true); }
  };


  var guest = (N.me() > q.id) !== !!(q.seed % 2);
  var a = guest ? q.peer : q.team, b = guest ? q.team : q.peer;
  q.field = D.fiveField(a,b,{guest:guest, seed:q.seed, link:link, foe:q.name});
  if (!q.field) stop(q,'진형을 확인하지 못했어요.',true);
}
function create(id,k,host,team,peer,seed,name) {
  var now = Date.now(), q = cur = {id:id, key:k, team:team, peer:peer, seed:seed, name:name,
    net:N.get(), state:host?'ask':'invited', at:now, last:now, sent:0, n:0, seen:0,
    acts:'', theirs:'', checks:[], otherChecks:[], save:D.G.save};
  var o = q.box = U.overlay('<div class="fv-letter"><strong>역대 맹주전 · 실시간</strong><b>'+U.esc(name)+
    (host?'에게 도전했어요.':' 님의 도전장')+'</b><p>'+
    (host?'상대가 수락하면 바로 시작해요.':'내 편성 '+team.length+'명과 상대 '+peer.length+'명이 겨뤄요. 수락하면 지금 편성을 상대에게 보여 줘요.')+
    '</p><span></span><div><button class="btn" data-close>'+(host?'취소':'거절')+'</button>'+
    (host?'':'<button class="btn gold" data-fv-yes>수락</button>')+'</div></div>', 'modal sr-pop fv-ask');
  o.onclose = function () {
    if (q.state === 'invited') muted.set(id,Date.now()+60000);
    stop(q,'',true);
  };
  if (!host) o.querySelector('[data-fv-yes]').onclick = function () {
    if (cur !== q || q.state !== 'invited') return;
    q.state = 'yes'; q.last = Date.now();
    o.querySelector('p').textContent = '양쪽 진형을 맞추고 있어요.';
    this.disabled = true; send(q,'yes');
  };
  function tick() {
    if (q !== cur) return;
    var t = Date.now(), wait = q.state === 'ask' || q.state === 'invited', left = Math.ceil((q.last + (wait ? 26000 : 14500) - t)/1000);
    if (q.save !== D.G.save || q.net !== N.now() || q.net.err === 'denied' || left <= 0)
      return stop(q,wait?'상대와 연결되지 않았어요.':'연결이 끊겨 대전을 마쳤어요.',true);
    if (q.box) q.box.querySelector('span').textContent = left+'초';
    if (q.state !== 'invited' && t-q.sent >= (wait ? 4200 : 2000)) send(q,q.end == null ? q.state : 'end');
  }
  q.timer = setInterval(tick, 350); tick();
  return q;
}
function ask(row,team) {
  var id = row.id, n = N.get(), list = D.fiveRead(team);
  if (!list || !N.validId(id) || id === N.me() || !ready() || !n || n.err === 'denied') { notify('전투를 끝내고 접속 상태와 편성을 확인해 주세요.'); return; }
  create(id,key(),true,list,null,1+Math.floor(Math.random()*2147483646),row.name||'상대');
}
function hear(id,o,stale) {
  var q = cur, x = o.x, t = Date.now();
  if (!N.validId(id) || !x || !Number.isInteger(o.n) || o.n < 1 || o.n > 10000 || typeof o.k !== 'string' ||
      !/^[a-z0-9]{8,20}$/.test(o.k) || !Number.isFinite(o.at) || Math.abs(t-o.at)>120000 || o.v !== String(D.BUILD)) return;

  var both = q && q.state === 'ask' && q.id === id && x.kind === 'ask' && N.me() > id;
  if (!q || both) {
    muted.forEach(function(until,k){if (until<=t) muted.delete(k);});
    if (x.kind !== 'ask' || stale || (!both && (t-lastAsk < 4000 || muted.has(id) || !ready())) ||
        recent.indexOf(id+'|'+o.k)>=0 ||
        !Number.isInteger(x.seed) || x.seed <= 0 || x.seed > 2147483647) return;
    var team = both ? q.team : D.fiveRead(D.fiveTeam(D.G.save)), peer = D.fiveRead(x.team);
    if (!team || !peer) return;
    var row = D.fiveNet.rows().find(function(r){return r.id===id;});
    var name = row ? row.name : D.hallFam(D.hallRowOf(id) || {id:id});
    if (both) clear(q);
    lastAsk = t;
    q = create(id,o.k,false,team,peer,x.seed,name || '상대');
    if (both) q.box.querySelector('[data-fv-yes]').click();
  }
  if (q.id !== id || q.key !== o.k || o.n <= q.seen) return;
  q.seen = o.n;
  if (x.kind === 'bye') return stop(q,q.state==='play'?'상대가 나가서 대전을 마쳤어요.':'상대가 도전을 취소했어요.');
  if (q.state === 'ask' && x.kind === 'yes') {
    q.peer = D.fiveRead(x.team);
    if (!q.peer) return stop(q,'상대 진형을 확인하지 못했어요.',true);
    q.last = t; send(q,'play'); game(q); return;
  }
  if (x.kind !== 'play' && x.kind !== 'end') return;
  if (q.state !== 'yes' && q.state !== 'play') return;
  if (typeof x.acts !== 'string' || !/^[0-4]{0,12}$/.test(x.acts) || !x.acts.startsWith(q.theirs) ||
      !Array.isArray(x.checks) || x.checks.length !== x.acts.length ||
      !x.checks.every(function (h,i) { return (h>>>0)===h && (i>=q.otherChecks.length || h===q.otherChecks[i]); })) return;
  q.last = t; q.theirs = x.acts; q.otherChecks = x.checks.slice();
  if (x.kind === 'end' && (x.end>>>0)===x.end) q.otherEnd = x.end;
  if (q.state === 'yes') { game(q); if (cur===q) send(q,'play'); }
}
D.fiveLive = { ask:ask, hear:hear, busy:function () { return !!cur; } };
})(DS);


(function (D) {
'use strict';
var U=D.ui, opposite=function(s){return s==='ally'?'enemy':'ally';};
function mirror(sim) {
  var m=Object.create(sim), X=sim.w-1, Y=sim.h-1;
  m.byId=Object.create(null); m.units=[];
  function point(p) { return [X-p[0],Y-p[1]]; }
  function flip(e) {
    var r=Object.assign({},e);
    if(typeof e.x==='number') r.x=X-e.x;
    if(typeof e.y==='number') r.y=Y-e.y;
    if(typeof e.tx==='number') r.tx=X-e.tx;
    if(typeof e.ty==='number') r.ty=Y-e.ty;
    if(e.side==='ally'||e.side==='enemy') r.side=opposite(e.side);
    if(Array.isArray(e.from)) r.from=point(e.from);
    if(Array.isArray(e.to)) r.to=point(e.to);
    if(e.tiles) r.tiles=e.tiles.map(point);
    return r;
  }
  function update() {
    m.units.length=sim.units.length;
    sim.units.forEach(function(u,i){
      var v=m.byId[u.id];
      if(!v || Object.getPrototypeOf(v)!==u) v=m.byId[u.id]=Object.create(u);
      v.side=opposite(u.side); v.arSide=v.side==='enemy'?1:0;
      v.x=X-u.x; v.y=Y-u.y; m.units[i]=v;
    });
    m.hz=sim.hz.map(flip);
  }
  m.at=function(x,y){var u=sim.at(X-x,Y-y);return u && m.byId[u.id];};
  update();
  return {scene:m,events:function(es){update();return es.map(flip);}};
}


function placeNumber(i,p,x,mid,left,right,limit){
  var list=this.floats, base=Math.max(left,Math.min(right,x));
  left=Math.max(left,base-32);right=Math.min(right,base+32);
  var cx=Math.max(left,Math.min(right,x+(p.numSlide||0))), cy=Math.max(limit,mid-(p.numLift||0));
  if(left>right){p.numX=(left+right)/2;p.numY=cy;return;}
  var best=Infinity;

  for(var row=0;row<=6;row++){
    var y=Math.max(limit,cy-row*6);
    for(var k=0;k<=20;k++){
      var dx=(k%2?1:-1)*Math.ceil(k/2)*6, xx=cx+dx;
      if(xx<left || xx>right)continue;
      var cost=Math.abs(dx)+cy-y;
      if(cost>=best)break;
      for(var j=list.length-1;j>i;j--){
        var q=list[j];
        if(!q.numW || q.t>=q.life*.7)continue;
        var h=(p.numH+q.numH)/2-Math.abs(y-q.numY);
        if(h<=0)continue;
        var w=(p.numW+q.numW)/2-Math.abs(xx-q.numX);
        if(w>0)cost+=w*h;
        if(cost>=best)break;
      }
      if(cost<best){
        best=cost;p.numX=xx;p.numY=y;
        if(!cost)return;
      }
    }
    if(y===limit || cy-y>=best)break;
  }
}
function squad(a,team,foe) {
  return '<div class="fv-strip'+(foe?' foe':'')+'">'+a.map(function(u){
    var m=team.find(function(x){return x.g===u.generation;});
    return '<span data-fighter="'+u.id+'" aria-label="'+U.esc(m.g+'대 '+m.c.name)+'">'+
      D.hallSpr(D.hallChampRow(u.id,m.c),2)+'<b>'+m.g+'대</b><strong></strong><small></small><i></i><em></em></span>';
  }).join('')+'</div>';
}
function alive(a){return a.reduce(function(n,u){return n+(!u.dead?1:0);},0);}


function labelSpace(v,boxes){
  var k=v.k, i, heights=boxes.heights=[];
  for(i=0;i<v.floats.length;i++){
    var n=v.floats[i];
    if(!n.numW || n.t<=0 || n.t>n.life*.85)continue;
    heights[boxes.length/3]=n.numH*k/2+1.5;
    boxes.push((n.numX-v.cam.x)*k,(n.numY-v.cam.y)*k,n.numW*k);
  }
  for(i=0;i<v.sim.units.length;i++){
    var u=v.sim.units[i], z=v.vu[u.id];
    if(u.role!=='cmd' || u.dead || !z)continue;
    var pt=v.screenOf(z.x,z.y);
    heights[boxes.length/3]=7*k;
    boxes.push(pt.x,pt.y-4*k,11*k);
  }
}
function placeLabel(boxes,p,x,y,half,tall){
  if(!boxes.heights)labelSpace(this,boxes);
  var left=half+1, right=this.W-left, top=this.inset.top+tall+3;
  var a=Math.max(left,Math.min(right,x+(p.seatX||0)));
  var b=Math.max(top,Math.min(this.H-this.inset.bottom-tall-3,y+(p.seatY||0)));
  var bx=a, by=b, best=Infinity;


  for(var dy=0;dy<best && b-dy>=top && y-b+dy<=96;dy+=6){
    for(var side=-1;side<=1;side+=2){
      var at=a;
      for(var i=0;i<6;i++){
        var cost=dy+Math.abs(at-a)*3;
        if(cost>=best)break;
        var next=at;
        for(var j=0;j<boxes.length;j+=3){
          var dx=boxes[j+2]/2+half+2;
          if(Math.abs(boxes[j]-at)>=dx-.01 || Math.abs(boxes[j+1]-b+dy)>=tall+(boxes.heights[j/3]||11)-.01)continue;
          next=side<0?Math.min(next,boxes[j]-dx):Math.max(next,boxes[j]+dx);
        }
        if(next===at){bx=at;by=b-dy;best=cost;break;}
        if(next<left || next>right || Math.abs(next-x)>108)break;
        at=next;
      }
    }
  }
  p.seatX=bx-x;p.seatY=by-y;
  boxes.heights[boxes.length/3]=tall;
  boxes.push(bx,by,half*2);
  return {x:bx,y:by};
}
function vitality(u){return u.dead?0:Math.max(0,Math.ceil(u.hp*100/u.mhp));}
function standing(line){return line.find(function(u){return !u.dead;});}
function amount(n){return Math.round(n).toLocaleString('ko-KR');}

function fallen(line,after) {
  var first;
  line.forEach(function(u){
    if(!u.dead)return;
    var tick=Math.round(u.deadT*20);
    if(tick<=after)return;
    if(!first || tick<first.tick)first={tick:tick,g:u.generation};
    else if(tick===first.tick)first.tie=(first.tie||1)+1;
  });
  return first;
}
var outcomes={ally:'승리',enemy:'패배',draw:'무승부'};
var orders=['실패','한 번 방어','패링','돌파','엇박 돌파'];
function effect(turn,short) {
  if(!turn.grade)return '지휘 실패';
  if(turn.waiting)return short?'엇박 발동 전 종료':'엇박 돌파 · 발동 전 종료';
  var type=short && turn.grade===1?'방어':orders[turn.grade];
  return type+(short && turn.grade>=3?' +':' ')+amount(turn.total)+(turn.grade<3?' 막음':short?'':' 추가 피해');
}

D.fiveFlipSlot=function(p){return p+4-2*(p%5);};
D.fiveFlipLabel=function(moves,team){
  if(!moves || !moves.length || moves.length!==team.filter(function(m){return m.p%5!==2;}).length)return '';
  return moves.every(function(m){return D.fiveFlipSlot(m.from)===m.to;})?'좌우 반전 · '+moves.length+'명 이동':'';
};

D.fiveMoves=function(last,team) {
  if(!last || last.places.length!==team.length)return null;
  var moves=[];
  for(var i=0;i<team.length;i++){
    var m=team[i], old=last.places.find(function(x){return x.g===m.g;});
    if(!old)return null;
    if(old.p!==m.p)moves.push({g:m.g,from:old.p,to:m.p});
  }
  return moves;
};


D.fiveShift=function(last,moves){
  if(!last || !moves)return null;
  var first=last.shift || (last.exits && last.focus);
  if(moves.length===1 && moves[0].g===first)return [first];
  if(!last.exits || moves.length!==2)return null;
  var a=moves[0], b=moves[1];
  if(a.to!==b.from || b.to!==a.from || (a.g!==last.focus && b.g!==last.focus))return null;
  return [last.focus,a.g===last.focus?b.g:a.g];
};

function site(b,u,detail) {
  if(u.y!==10)return u.y>10?'우리 진영':'상대 진영';
  var bank=u.x===6?'가운데':u.x<6?'왼쪽':'오른쪽';
  if(b.rows[u.y][u.x]==='=')return bank+' 다리';
  return detail?bank+' 여울':'여울';
}


function openingField(b) {
  var field={}, units=b.A.concat(b.B);
  b.A.forEach(function(u){
    if(u.dead)return;
    var near=0, cells=[];
    units.forEach(function(v){
      var x=v.x-u.x, y=v.y-u.y;
      if(v.dead || u===v || Math.abs(x)>2 || Math.abs(y)>2)return;
      var enemy=v.side!==u.side;
      if(enemy && Math.abs(x)+Math.abs(y)===1)near++;
      cells[(y+2)*5+x+2]=enemy?'foe':'ally';
    });
    field[u.generation]={where:site(b,u,true),near:near,cells:cells};
  });
  return field;
}
D.fiveCloseup=function(opening,g){
  var f=opening.field && opening.field[g], dots='';
  if(!f)return '';
  f.cells.forEach(function(side,i){
    dots+='<path transform="translate('+(3.5+i%5*7)+' '+(3.5+Math.floor(i/5)*7)+')" '+
      (side==='foe'?'fill="#ff9374" d="M0 -3L3 2H-3Z"':'fill="#71eddb" d="M-2 -2h4v4h-4z"')+'/>';
  });
  return '<span class="fv-closeup"><svg viewBox="0 0 35 35" role="img" aria-label="4초 위치, 가운데가 우리 '+g+'대, 네모는 아군, 세모는 상대">'+
    '<path fill="#295058" d="M14 7h7v21h-7zM7 14h21v7H7z"/>'+dots+
    '<path fill="#ffdc83" d="M17.5 14L21 17.5 17.5 21 14 17.5Z"/></svg>'+
    '<span>'+f.where+'<br>'+(f.near?'붙은 적 '+f.near+'명':'붙은 적 없음')+'</span></span>';
};
function review(b,mine,foe,turns,peaks,trace,lastLoss,best) {
  var fall=fallen(mine,0), first=fall && !fall.tie && mine.find(function(u){return u.generation===fall.g;});
  var attacker=first && foe.find(function(u){return u.id===b.defeatedBy[first.id];});

  var lost=b.win==='enemy', focus=lost && first?first.generation:0;

  var survivors=alive(mine);
  var shift=best && b.win==='ally' && survivors<=best.length && first?first.generation:0;
  var peak=peaks[focus];

  if(peak && peak.damage*10<first.mhp)peak=null;


  var separate=peak && Math.round(first.deadT*20)>=peak.sec*20+2*D.FIVE_BATTLE.rally;
  var recent=focus && (!peak || separate)?trace.loss(first):null;
  var loss=peak?null:recent;
  if(loss)loss.site=site(b,first);
  var tracked=lastLoss && mine.find(function(u){return u.generation===lastLoss.g;});

  var left=alive(foe), end=null;
  if(b.win==='enemy' && left===1){
    var rival=standing(foe), turn=turns[turns.length-1];
    end={g:rival.generation,hp:vitality(rival)};
    if(turn && turn.rival===end.g){
      end.ours=turn.ours;
      end.sec=turn.sec;
      end.grade=turn.grade;
    }
  }

  var exits=null, opening=trace.opening();
  if(focus && mine.length===5 && foe.length===5 && turns.length && opening){
    exits={};
    mine.forEach(function(u){exits[u.generation]=u.dead?u.deadT:null;});
  }
  return {lost:lost, exits:exits, shift:shift, together:lost && fall && fall.tie, opening:opening, left:left, end:end, focus:focus, peak:peak, loss:loss, closing:peak && recent, compared:tracked && trace.compare(b.tick,tracked),
    attacker:attacker && attacker.generation, time:first?first.deadT:fall && fall.tick/20, casts:first && b.ults[first.id], outcome:outcomes[b.win], survivors:survivors, seconds:b.t,
    places:mine.map(function(u){return {g:u.generation,p:u.slot};}), turns:turns};
}
function firstChange(now,last) {
  var n=Math.min(last.turns.length,now.turns.length);
  for(var i=0;i<n;i++)if(last.turns[i].grade!==now.turns[i].grade)return i;
  return -1;
}

function compareOrders(now,last,challenge) {
  var old=last.trials, i=firstChange(now,last);
  if(i<0 && old)i=old.index;
  if(i<0 || !now.turns[i])return null;
  for(var j=0;j<=i;j++)if(now.turns[j].foe!==last.turns[j].foe)return null;

  var a=last.turns[i], b=now.turns[i], duel=!!(a.duel && b.duel);
  if((a.duel || b.duel) && (!duel || a.ours!==b.ours || a.rival!==b.rival))return null;

  var finals=!!challenge && !duel;
  var scores=old && old.index===i && old.duel===duel && old.finals===finals?old.scores.slice():[null,null,null,null];
  [last,now].forEach(function(match){
    var t=match.turns[i];
    if(duel){scores[t.grade-1]=t.duel;return;}
    if(!t.grade || (!t.score && !finals))return;
    var follow=[];
    for(var k=i+1;k<match.turns.length;k++){
      var next=match.turns[k];
      if(!next.score)break;
      follow.push({grade:next.grade,foe:next.foe,us:next.score.us,them:next.score.them});
      if(!next.grade || !next.foe)break;
    }
    scores[t.grade-1]={us:t.score && t.score.us,them:t.score && t.score.them,follow:follow,
      finish:finals && {outcome:match.outcome,n:match.survivors,seconds:match.seconds}};
  });
  var left=scores.map(function(s,k){return s?'':k===0?'자동 방어':orders[k+1];}).filter(Boolean);
  return {index:i,scores:scores,left:left,duel:duel,finals:finals};
}

function trialGap(rows,sec) {
  function differs(s,j){return s.us!==j.us || s.them!==j.them;}
  if(rows.some(function(s){return differs(s,rows[0]);}))return {};
  for(var i=0;i<rows[0].follow.length;i++){
    var group=rows.map(function(s){return s.follow[i];}), at=sec+i*EVERY/20;
    if(!group.every(Boolean))break;
    if(group.some(function(s){return !s.grade || !s.foe;}))return {stop:at+'초 지휘 실패로 이후 비교 제외'};
    if(group.some(function(s){return s.grade!==group[0].grade || s.foe!==group[0].foe;}))
      return {stop:at+'초 지휘가 달라 이후 비교 제외'};
    if(group.some(function(s){return differs(s,group[0]);}))return {gap:i+1};
  }
  return {};
}
function winningTrial(now) {
  if(!now || now.outcome!==outcomes.ally || !now.trials)return null;
  var book=now.trials, t=now.turns[book.index], n=book.left.length;
  return t && t.grade && book.scores[t.grade-1] && n>0 && n<=2?t:null;
}


function rescueGoal(now,mine,foe,best) {
  if(!now || mine.length!==5 || foe.length!==5)return null;
  var win=now.outcome===outcomes.ally;
  var current=mine.filter(function(u){return !u.dead;}).map(function(u){return u.generation;});
  var better=win && (!best || current.length>best.length);
  var record=better?current:best;


  var turn=win && record.length<5 && !winningTrial(now) && now.turns.find(function(t){
    return t.fall && t.fall.tick===Math.round(now.time*20);
  });
  if(!best && !turn)return null;

  var point=turn || winningTrial(now);
  var earlier=best && !better && point?now.turns.filter(function(t,i){
    return t.sec<point.sec && (!i || point.sec-t.sec<=2*EVERY/20);
  }):[];
  return {best:best,current:current,record:record,better:better,turn:turn,earlier:earlier};
}
function rescueNote(goal,mine,next) {
  if(!goal)return '';
  var t=goal.turn, best=goal.best, n=goal.record.length, text='';
  if(best){
    var title=goal.better?(n===5?'전원 생존 성공':'한 명 더 살리기 성공'):'목표 · '+(n+1)+'명 이상 살려 승리';
    text='<div class="fv-survivors"><b>'+title+'</b><div>종전 최고 '+best.length+'명 → 이번 '+goal.current.length+'명 생존</div>'+
      mine.map(function(u){
        var was=best.indexOf(u.generation)>=0;
        var label=u.dead?'탈락':was?'생존':'구출';
        return '<div'+(!u.dead && !was?' class="fv-saved"':u.dead?' class="fv-fell"':'')+'>'+u.generation+'대<br>'+label+'</div>';
      }).join('')+'</div>';
  }

  var keys=goal.earlier.slice(next?0:1);
  if(keys.length)text+='<div class="fv-points"><div><b>앞선 지휘 바꾸기</b>이번 판에 둔 수</div><div>'+
    keys.map(function(turn){
      return '<button type="button" data-return="'+turn.sec+'"><b>'+turn.sec+'초</b><small>'+orders[turn.grade]+'</small></button>';
    }).join('')+'</div></div>';
  if(!t)return text;
  var lost=t.fall.tie?t.fall.tie+'명 동시':t.fall.g+'대';
  return text+'<button type="button" class="fv-rescue" data-rescue><b>한 명 더 살리기</b><strong>'+n+'명 → '+(n+1)+'명 이상</strong>'+
    '<small>첫 탈락 '+lost+' · '+(t.fall.tick/20).toFixed(1)+'초</small><em>'+t.sec+'초 다시 지휘 〉</em></button>';
}
function trialNote(now,next) {
  var book=now.trials;
  if(!book)return '';
  var rows=book.scores.filter(Boolean), t=now.turns[book.index];
  if(rows.length<2 || !t.grade || !book.scores[t.grade-1])return '';
  var timed=!book.duel && rows.every(function(s){return s.us!=null;});
  var sec=t.sec+EVERY/20, view=timed?trialGap(rows,sec):{}, gap=view.gap, trial=winningTrial(now);
  function pair(s){return '<strong>'+s.us+'</strong> : <em>'+s.them+'</em>';}
  function resultCell(s){
    if(!s)return '미기록';
    if(s.finish){
      var f=s.finish, tag=f.outcome===outcomes.ally?'strong':f.outcome===outcomes.enemy?'em':'span';
      var top=timed?pair(gap?s.follow[gap-1]:s):f.seconds.toFixed(1)+'초';
      return top+'<br><'+tag+'>'+f.outcome+' '+f.n+'명</'+tag+'>';
    }
    if(!book.duel)return pair(gap?s.follow[gap-1]:s);
    return s.win?'<strong>우리 '+s.hp+'%</strong>':'<em>상대 '+s.hp+'%</em>';
  }
  var title=book.duel?'<b>'+t.sec+'초 맞대결 · 우리 '+t.ours+'대 : 상대 '+t.rival+'대</b><br>승리한 쪽과 남은 체력':
    '<b>'+t.sec+'초 지휘 → '+sec+'초 생존</b>　'+
    (gap?'모두 '+pair(t.score)+'<br>이후 같은 지휘 · <b>'+(sec+gap*EVERY/20)+'초 생존</b>　':'')+
    '<strong>우리</strong> : <em>상대</em>'+(view.stop?'<br>'+view.stop:'');
  if(book.finals){
    if(!timed)title='<b>'+t.sec+'초 지휘</b> · 각 판 종료 시각';
    title+='<br>각 판 최종 승패 · 우리 생존';
  }
  return '<div class="fv-trials"><div>'+title+'</div>'+
    book.scores.map(function(s,i){
      var current=t.grade===i+1;
      return '<div'+(current?' aria-current="true"':'')+'>'+shortOrder(i+1)+(current?' · 이번':'')+
        '<div>'+resultCell(s)+'</div></div>';
    }).join('')+'</div>'+
    (trial && (next || book.index)?'<button type="button" class="fv-trial" data-trial><b>'+t.sec+'초 다시 지휘</b><span>미기록 · '+book.left.join(' / ')+' 〉</span></button>':'');
}

function earlierPoint(now,last) {
  if(!last || !now.lost)return null;
  var i=firstChange(now,last);
  if(i<0 || !last.turns[i+1])return null;
  var old=last.turns[i], before=old.score, after=now.turns[i+1] && now.turns[i].score;
  if(!before || (after && (before.us<after.us || before.them>after.them ||
    (before.us===after.us && before.them===after.them))))return null;
  return {match:last,order:old,turn:last.turns[i+1],other:after};
}


function singleTarget(team,attacker){
  var hit;
  for(var g in team){
    var n=team[g].by[attacker];
    if(!n)continue;
    if(hit)return null;
    hit={g:+g,damage:n};
  }
  return hit;
}
function targetChange(before,after,moved){
  var attackers=Object.assign({},before[moved] && before[moved].by,after[moved] && after[moved].by), change;
  for(var a in attackers){
    var old=singleTarget(before,a), now=singleTarget(after,a);
    if(!old || !now || old.g===now.g)continue;
    if(change)return null;
    change={attacker:a,old:old,now:now};
  }
  return change;
}

function openingNote(before,after,moves,pair) {
  if(!before || !after)return '';
  function stat(hit){return hit?Object.keys(hit.by).length+'명 · '+amount(hit.damage):'0명 · 0';}

  var moved=moves.length===1 && moves[0].g;
  var change=moved && targetChange(before.ally,after.ally,moved);
  function line(side,label){
    var a=before[side], b=after[side], gap=0, top;
    Object.keys(Object.assign({},a,b)).forEach(function(g){
      var diff=Math.abs(Math.round(a[g]?a[g].damage:0)-Math.round(b[g]?b[g].damage:0));
      if(diff>gap){gap=diff;top=g;}
    });
    if(!top || (side==='ally' && +top===moved))return '';
    var old=a[top], now=b[top];

    if(side==='ally' && pair && pair.indexOf(+top)>=0){
      var extra=assist(side,old,now);
      return extra?'<div>우리 '+top+'대'+extra+'</div>':'';
    }
    var summary='<div>'+label+' '+top+'대　'+stat(old)+' → '+stat(now)+'</div>';
    return summary+assist(side,old,now);
  }
  function assist(side,old,now){
    if(!old || !now)return '';

    var joined=Object.keys(now.by).filter(function(g){return !old.by[g];});
    if(joined.length===1 && Object.keys(now.by).length===Object.keys(old.by).length+1){
      var who=side==='ally'?'상대':'우리', g=joined[0];
      if(side==='ally' && change && change.attacker===g)return '';
      return '<small>'+who+' '+g+'대 협공 합류 · '+amount(now.by[g])+' 피해</small>';
    }
    return '';
  }
  var view='', text=line('ally','우리')+line('enemy','상대');
  if(moved){
    var a=D.fiveOpening(before,moved), b=D.fiveOpening(after,moved);
    if(change || a.received!==b.received || a.count!==b.count || a.dealt!==b.dealt)
      text='<div class="fv-moved"><b>옮긴 '+moved+'대</b>　'+stat(before.ally[moved])+' → '+stat(after.ally[moved])+
        '<small>직접 준 피해　'+amount(a.dealt)+' → '+amount(b.dealt)+'</small>'+assist('ally',before.ally[moved],after.ally[moved])+
        (change?'<small class="fv-target">상대 '+change.attacker+'대에게 받은 피해<br>우리 '+change.old.g+'대 '+amount(change.old.damage)+
          ' → '+change.now.g+'대 '+amount(change.now.damage)+'</small>':'')+'</div>'+text;

    var was=before.field && before.field[moved], now=after.field && after.field[moved];
    if(was && now && (was.where!==now.where || was.near!==now.near))
      view='<div class="fv-positions"><b>'+moved+'대 · '+FIRST/20+'초 위치</b><span>■ 아군　<i>▲ 상대</i></span></div>'+
        '<div class="fv-pair">'+D.fiveCloseup(before,moved)+'→'+D.fiveCloseup(after,moved)+'</div>';
  }
  return view+(text?'<div class="fv-turn fv-opening"><b>첫 '+FIRST/20+'초 · 공격한 맹주 수와 받은 피해</b>'+text+'</div>':'');
}

function branchAt(match,sec) {
  var i=(sec-FIRST/20)/(EVERY/20), t=match.turns[i], prev=match.turns[i-1];
  if(!t || !prev || !prev.score || t.grade<2 || !t.exchange)return null;
  return {sec:sec, grade:t.grade, foe:t.foe, total:t.total, late:t.exchange.late,
    before:prev.grade, us:prev.score.us, them:prev.score.them};
}
function branchNote(last,match){
  var now=last && branchAt(match,last.sec);
  if(!now || now.grade!==last.grade || now.foe!==last.foe || now.before===last.before)return '';
  var sec=now.sec, span=D.FIVE_BATTLE.rally/20;
  function row(t,label){
    return '<div><span>'+label+' '+(sec-EVERY/20)+'초 '+shortOrder(t.before)+'</span><strong>'+t.us+' : '+t.them+'</strong>'+
      '<span>'+amount(t.total)+(t.grade===2?' 막음':' 추가')+'</span></div>';
  }
  return '<div class="fv-branch"><b>같은 '+sec+'초 '+orders[now.grade]+' · 상대 '+orders[now.foe]+'</b>'+
    row(last,'직전')+row(now,'이번')+'<small>'+(sec+span)+'~'+(sec+2*span)+'초 직접 준 피해　'+amount(last.late)+' → '+amount(now.late)+'</small></div>';
}

function otherLineup(last,moves){
  if(!moves.length)return last.lineup;
  var saved={places:last.places,orders:last.outcome===outcomes.ally?last.turns.map(function(t){return t.grade;}):null};

  if(last.exits && D.fiveShift(last,moves)){
    saved.from=moves.length===1?'이동 전':'교환 전';
    saved.base=Object.assign({},last,{lineup:null,trials:null,reselect:false});
  }
  return saved;
}
function changes(now,last,from) {
  var moves=D.fiveMoves(last,now.places);
  var layout=D.fiveFlipLabel(moves,now.places) ||
    (!moves?'편성 변경':!moves.length?'같은 진형':moves.length===1?moves[0].g+'대 이동':moves.length+'명 이동');
  function title(tail){
    var label='<b>'+(from==='교환 전' || from==='이동 전'?from+' ':'')+last.outcome+' → '+now.outcome+'</b> · '+layout+tail;
    var saved=now.lineup;
    if(!saved)return label;
    var diff=moves.length?moves:D.fiveMoves(saved,now.places), map='';
    for(var i=0;i<15;i++){
      var old=saved.places.find(function(m){return m.p===i;});
      map+='<i'+(old?' class="'+(diff.some(function(m){return m.from===i;})?'moved':'fixed')+'"':'')+'></i>';
    }
    return '<button type="button" class="fv-recall" data-lineup><span>'+label+
      '<strong>'+(saved.base?saved.from+'으로 · '+saved.base.focus+'대 다시 배치':(saved.orders?'이긴':moves.length?'직전':'앞선')+' 배치로 돌아가기')+' 〉</strong></span>'+
      '<span aria-hidden="true">'+map+'</span></button>';
  }
  var opening=moves && moves.length?openingNote(last.opening,now.opening,moves,moves.length===2 && D.fiveShift(last,moves)):'';
  var n=Math.min(last.turns.length,now.turns.length), i=firstChange(now,last);
  if(i>=0){
    var prev=last.turns[i], turn=now.turns[i];
    var before=prev.score, after=turn.score, shift='';
    if(moves && !moves.length && before && after && (before.us!==after.us || before.them!==after.them))
      shift='<br>'+(turn.sec+EVERY/20)+'초 생존　우리 '+before.us+' → '+after.us+'명 · 상대 '+before.them+' → '+after.them+'명';
    var follow=turn.afterFall;
    if(before && after && follow && follow.damage>0){
      var when=(last.focus===follow.g?last.time:follow.tick/20).toFixed(1);
      shift+='<br><b>'+from+' '+when+'초에 쓰러진 '+follow.g+'대</b><br>이번엔 '+when+'~'+(turn.sec+EVERY/20)+'초에 준 피해 '+amount(follow.damage);
    }
    return title('')+opening+'<div class="fv-turn"><b>처음 달라진 지휘 · '+turn.sec+'초</b> · 상대 '+orders[turn.foe]+
      '<br>'+from+'　'+effect(prev)+'<br>이번 판　'+effect(turn)+shift+'</div>';
  }
  if(!n)return title('')+'<br>';
  return title(last.turns.length===now.turns.length?' · 같은 지휘':'<br>'+now.turns[n-1].sec+'초 지휘까지 같음')+(opening||'<br>');
}
function peakNote(hit,direct) {
  var by=hit.by, ids=Object.keys(by), high=0, top, rest=hit.damage;
  ids.forEach(function(g){
    rest-=by[g];
    if(by[g]>high){high=by[g];top=g;}
    else if(by[g]===high)top=null;
  });
  var note=ids.length?'상대 맹주 '+ids.length+'명':'';
  if(direct)note+='에게 직접 받은 피해 '+amount(hit.damage);
  if(top && (!direct || ids.length>1))note+=(direct?'<br>':' · ')+'최다 피해 '+top+'대 '+amount(high);
  if(Math.round(rest)>0)note+=(note?'<br>':'')+'맹주 외 피해 '+amount(rest);
  return note;
}
function finishNote(mine,now,last) {
  var end=now.end, old=last && last.end;
  if(end){
    var same=old && old.g===end.g;
    var hp=same?'체력 '+old.hp+'% → ':'남은 체력 ';
    return '<b>상대 '+end.g+'대 '+hp+end.hp+'%</b>'+
      (end.sec?' <span>· '+end.sec+'초 '+orders[end.grade]+'</span>':'');
  }
  if(old && !now.left){
    var ours=alive(mine)===1 && standing(mine);
    return '<b>상대 '+old.g+'대 '+old.hp+'% → 탈락</b>'+(ours?' · 우리 '+ours.generation+'대 '+vitality(ours)+'%':'');
  }
  return '';
}

function counterNote(now) {
  var risk;
  now.turns.forEach(function(t){
    var x=t.exchange;
    if(t.grade===2 && t.foe===4 && x && x.lateReceived &&
      (!risk || x.lateReceived>risk.exchange.lateReceived))risk=t;
  });
  if(!risk)return '';
  var hit=risk.exchange;
  return '<div class="fv-turn fv-counter"><b>'+risk.sec+'초 지휘 · 패링 중 → 상대 엇박 때</b><br>'+
    '맹주에게 받은 피해 · 각 '+D.FIVE_BATTLE.rally/20+'초<br>'+amount(hit.received)+' → '+amount(hit.lateReceived)+'</div>';
}
function reportDiff(b,mine,foe,now,last,from,branch) {
  var text=last?changes(now,last,from):'', prior=last && last.focus && mine.find(function(u){return u.generation===last.focus;});
  if(branch)text+=branchNote(branch,now);
  var finish=finishNote(mine,now,last);
  if(finish)text+='<div>'+finish+'</div>';
  if(prior) {

    var before=last.time.toFixed(1), after=prior.dead?prior.deadT.toFixed(1):null;
    var delta=prior.dead?+(after-before).toFixed(1):0;
    var result=!prior.dead?'끝까지 생존':!delta?from+'과 같음':Math.abs(delta)+'초 '+(delta>0?'더 버팀':'일찍 탈락');
    text+='<b>'+prior.generation+(prior.dead?'대 생존 시간 · ':'대 생존 · ')+result+'</b><br>'+before+'초 → '+(prior.dead?after+'초':'생존');
    if(prior.ult)text+='　필살기 '+last.casts+'회 → '+b.ults[prior.id]+'회';

    var rival=last.attacker && foe.find(function(u){return u.generation===last.attacker;});
    if(rival && rival.dead && b.defeatedBy[rival.id]===prior.id)
      text+='<br><b>이번엔 우리 '+prior.generation+'대가 상대 '+rival.generation+'대에 결정타</b> · '+rival.deadT.toFixed(1)+'초';
    var turn=last.peak && now.turns.find(function(t){return t.sec===last.peak.sec;});
    if(turn && turn.taken!=null)text+='<br>'+turn.sec+'초 지휘 뒤 '+D.FIVE_BATTLE.rally/20+'초간<br>'+prior.generation+'대 받은 피해 '+
      amount(last.peak.damage)+' → '+amount(turn.taken.damage)+
      '<br>공격한 맹주 '+Object.keys(last.peak.by).length+'명 → '+turn.taken.attackers+'명';
    if(now.compared)text+='<br>'+from+' 탈락 전 '+D.FIVE_BATTLE.rally/20+'초 · 공격한 맹주 '+last.loss.count+'명 → '+now.compared.count+
      '명<br>직접 받은 피해 '+amount(last.loss.damage)+' → '+amount(now.compared.damage);
  }
  var counts=last && (!prior || now.focus) && (!finish || (now.end && last.left!==1));
  if(counts)text+=(prior?'<br>':'')+'상대 생존 · '+last.left+'명 → '+now.left+'명';
  if(now.together)text+=(text?'<br>':'')+now.time.toFixed(1)+'초에 우리 맹주 '+now.together+'명이 함께 쓰러졌어요.';
  var first=now.focus && mine.find(function(u){return u.generation===now.focus;});
  if(first) {
    var line=['앞줄','가운데','뒷줄'][Math.floor(first.slot/5)];
    text+=(prior || counts?'<br>':'')+line+'에서 출발한 '+first.generation+'대가 먼저 쓰러졌어요.'+
      (first.ult && !now.casts?' 필살기를 쓰기 전이에요.':'');
    if(now.attacker)text+='<br>결정타 · 상대 '+now.attacker+'대　'+now.time.toFixed(1)+'초';
    if(now.peak)text+='<div class="fv-turn"><b>'+now.peak.sec+'초 지휘 뒤 '+D.FIVE_BATTLE.rally/20+'초간</b><br>'+
      now.focus+'대 '+now.peak.count+'회 피격 · 받은 피해 '+amount(now.peak.damage)+'<br>'+peakNote(now.peak)+'</div>';
    var closing=now.closing || now.loss;
    if(closing)text+='<div class="fv-turn"><b>'+(now.loss?now.loss.site+' · ':now.time.toFixed(1)+'초 ')+
      '탈락 전 '+D.FIVE_BATTLE.rally/20+'초간</b><br>'+peakNote(closing,true)+'</div>';
  }
  if(now.lost)text+=counterNote(now);
  return text?'<div class="fv-review">'+text+'</div>':'';
}


function retryTurn(now) {
  if(!now || !now.lost)return null;
  return now.turns.find(function(t){return t.miss;}) ||
    now.turns.find(function(t){return t.sec>FIRST/20 && t.ours && now.end && t.sec===now.end.sec;}) ||
    now.turns.find(function(t){return t.sec>FIRST/20 && t.fall && !t.fall.tie;});
}
function offsetText(m) {
  return Math.abs(m.offset)/20+'초 '+(m.offset<0?'빠름':'늦음');
}
function missed(m){return orders[m.order]+' '+offsetText(m);}

function shortOrder(g){return g===1?'방어':g===4?'엇박':orders[g];}
function orderPair(t) {
  return '<small class="fv-orders"><strong>'+shortOrder(t.grade)+'</strong> : <em>'+shortOrder(t.foe)+'</em></small>';
}
function scorePair(s) {
  return '<small>우리 <strong>'+s.us+'</strong> : 상대 <em>'+s.them+'</em></small>';
}
function retryLine(t,back) {
  if(!t)return '';
  if(t.sec===FIRST/20)return '<div class="fv-slip">4초 지휘 · '+missed(t.miss)+'</div>';
  var why=t.miss?missed(t.miss):t.ours?'마지막 맞대결':t.fall.g+'대 탈락 전';
  var score=back && back.turn.sec===t.sec && back.other;
  return '<button type="button" class="fv-rewind'+(score?' fv-twin':'')+'" data-rewind><b>'+t.sec+'초 다시 지휘</b><span>'+why+'</span>'+
    (score?scorePair(score):'')+orderPair(t)+'</button>';
}


function returnPoints(now,retry,back) {
  if(!now || !now.lost)return '';
  var keys='';
  now.turns.forEach(function(t,i){
    if(!i || t===retry)return;
    var score=now.turns[i-1].score;
    if(!score)return;
    var twin=back && back.turn.sec===t.sec?' class="fv-twin"':'';
    keys+='<button type="button"'+twin+' data-return="'+t.sec+'" aria-label="'+t.sec+'초 다시 지휘 · 우리 '+score.us+'명 '+orders[t.grade]+', 상대 '+score.them+'명 '+orders[t.foe]+'">'+
      '<b>'+t.sec+'초</b><small><strong>'+score.us+'</strong> : <em>'+score.them+'</em></small>'+orderPair(t)+'</button>';
  });
  return keys?'<div class="fv-points"><div><b>다시 지휘할 때를 고르세요</b><strong>우리</strong> : <em>상대</em></div>'+
    '<div>'+keys+'</div></div>':'';
}
function previousLine(back) {
  if(!back)return '';
  var order=back.order, s=order.score;
  return '<button type="button" data-back class="fv-back"><span>'+back.label+' · '+order.sec+'초 '+orders[order.grade]+
    '</span><b>'+back.turn.sec+'초로 돌아가기</b>'+scorePair(s)+orderPair(back.turn)+'</button>';
}
function finishLine(b,guest) {
  var time=b.t.toFixed(1)+'초';
  if(!b.decision)return '전멸로 종료 · '+time;
  var us=guest?b.decision.enemy:b.decision.ally, them=guest?b.decision.ally:b.decision.enemy;
  var line='시간 종료 · '+time+'<br>생존　우리 '+us.n+'명 : 상대 '+them.n+'명';
  if(us.n!==them.n)return line;

  var exact=us.hp!==them.hp && Math.round(us.hp/1000)===Math.round(them.hp/1000);
  function pct(hp){return (exact?hp/10000:Math.round(hp/1000)/10)+'%';}
  return line+'<br>체력 비율 합　우리 '+pct(us.hp)+' : 상대 '+pct(them.hp);
}

function swapNote(last,now,mine,pair,from) {
  function record(opening,g,t){
    var hit=D.fiveOpening(opening,g);
    return '<div>'+hit.count+'명 · '+amount(hit.received)+'<small>'+(t==null?'생존':t.toFixed(1)+'초 탈락')+'</small></div>';
  }

  var paths=[[],[]];
  pair.forEach(function(g,i){
    var hit=last.opening.ally[g];
    if(!hit)return;
    Object.keys(hit.by).forEach(function(a){
      var old=singleTarget(last.opening.ally,a), cur=singleTarget(now.opening.ally,a);
      if(old && cur && cur.g===pair[1-i])paths[i].push(a);
    });
  });
  return '<div class="fv-swap"><b>첫 '+FIRST/20+'초 · 공격한 맹주 수와 받은 피해</b>'+
    '<div class="fv-sides"><strong>교환</strong><strong>'+from+'</strong><strong>이번 판</strong>'+
    pair.map(function(g){
      var u=mine.find(function(m){return m.generation===g;});
      return '<b>'+g+'대</b>'+record(last.opening,g,last.exits[g])+record(now.opening,g,u.dead?u.deadT:null);
    }).join('')+'</div>'+paths.map(function(ids,i){
      return ids.length?'<div class="fv-switch">상대 '+ids.join('·')+'대의 공격　우리 '+pair[i]+'대 → '+pair[1-i]+'대</div>':'';
    }).join('')+'</div>';
}
function shiftNote(last,now,mine) {
  var u=mine.find(function(m){return m.generation===last.shift;});
  function when(t){return (Math.round(t*20)/20).toFixed(1)+'초 탈락';}
  return '<div class="fv-shift"><b>'+last.shift+'대　'+when(last.time)+' → '+(u.dead?when(u.deadT):'끝까지 생존')+'</b>'+
    '<div>우리 생존　'+last.survivors+'명 → '+now.survivors+'명'+(now.survivors===5?' · 전원 생존':'')+'</div></div>';
}
function result(b,mine,foe,opt,next,now,retry,back,goal,shifted) {
  var edit=now && (now.focus || now.shift);
  var draw=b.win==='draw', win=b.win===(opt.guest?'enemy':'ally');
  var restart=goal && goal.earlier.length && !next;
  var st=b.stats[opt.guest?'enemy':'ally'];
  function stats(line,title,red) {
    var first=fallen(line,0);
    return '<section'+(red?' class="foe"':'')+'><h4><span>'+U.esc(title)+' · '+alive(line)+'명 생존</span>'+
      (first?'<small>첫 탈락 '+(first.tie?first.tie+'명 동시':first.g+'대')+' · '+(first.tick/20).toFixed(1)+'초</small>':'')+'</h4>'+
      line.map(function(u) {
        return '<div><span>'+u.generation+'대 '+U.esc(u.name)+'</span><b>'+amount(b.dmg[u.id])+'</b>'+
          '<b>'+amount(b.heal[u.id])+'</b><b>'+b.guards[u.id]+'</b></div>';
      }).join('')+'</section>';
  }
  var moved='';
  if(shifted && opt.last.shift)moved=shiftNote(opt.last,now,mine);
  if(shifted && shifted.length===2 && now.opening)moved=swapNote(opt.last,now,mine,shifted,opt.restored||'지난 판');
  U.A(win?'win':'open');
  return '<div class="fv-report"><h2>'+(draw?'무승부':win?'승리':'패배')+'</h2><p>'+
    finishLine(b,opt.guest)+'</p>'+
    '<div class="fv-score"><b>정확한 지휘 '+st.perfect+'회</b><span>막은 피해 '+amount(st.blocked)+'</span><span>추가 피해 '+amount(st.extra)+'</span></div>'+
    moved+rescueNote(goal,mine,next)+(now?trialNote(now,next):'')+retryLine(retry,back)+(opt.guest?'':returnPoints(now,retry,back))+previousLine(back)+(now?reportDiff(b,mine,foe,now,opt.last,opt.restored||'지난 판',opt.branch):'')+
    '<div class="fv-stats"><span>맹주</span><b>피해</b><b>회복</b><b>방어</b></div>'+
    stats(mine,'우리 진형',false)+stats(foe,opt.foe,true)+'</div>'+
    '<footer><button class="btn" data-close>돌아가기</button>'+
    (opt.link?'':'<button class="btn" data-edit>'+(edit?edit+'대 이동':'진형 수정')+'</button><button class="btn gold" data-retry'+(restart?' data-return="'+FIRST/20+'"':'')+'>'+(next?'다음 상대':restart?'4초부터 바꾸기':'다시 도전')+'</button>')+'</footer>';
}
var WINDOW=36, FIRST=80, EVERY=200, PREVIEW=40;
var SAFE=13, END=35, GOLD=8;

function timing(p,zone){
  return p>=zone && p<zone+GOLD?2:p>=SAFE && p<END?1:0;
}
D.fiveField=function(a,b,opt,resume) {
  var guest=opt.guest, link=opt.link, side=guest?'enemy':'ally';
  var team=guest?b:a, moves=!link && D.fiveMoves(opt.last,team), same=moves?opt.last:null;
  var shifted=D.fiveShift(same,moves), repeat=shifted && opt.repeat;
  var sameLayout=same && !moves.length, rematch=sameLayout && same.lost;
  var trial=sameLayout && opt.sameBout && !guest && !!resume && winningTrial(same)===resume;
  var best=sameLayout && opt.sameBout && !guest && opt.best;
  var retryWin=trial || (best && resume && same.outcome===outcomes.ally);
  var replay=rematch || retryWin;

  var saved=same && same.lineup;
  var match=saved && saved.orders && D.fiveMoves(saved,team);
  var won=match && !match.length?saved.orders:null;

  var sameOrders=sameLayout || (!won && !!D.fiveFlipLabel(moves,team));
  var lastLoss=same && same.loss, trace=D.fiveTrace(side,lastLoss,!!link);
  var seed=opt.seed||1+Math.floor(Math.random()*2147483646), battle=D.fiveBattle(a,b,{seed:seed,trace:trace});
  if(!battle){U.toast('진형을 다시 확인해 주세요.');return null;}
  var mine=guest?battle.B:battle.A, foe=guest?battle.A:battle.B;
  var rev=guest?mirror(battle.sim):null;
  var mode=link?'실시간':opt.practice?'연습전':'등록전';
  var rule=D.FIVE_BATTLE;
  function foeOrder(round){return round%2===0 && opt.plan>1?opt.plan:1;}
  var statusCell='<div><b aria-live="polite"></b><small></small></div>';
  var o=U.overlay('<header class="sr-head"><b><i>'+mode+' </i>'+U.esc(opt.foe)+'</b>'+
    '<small class="fv-heat"><strong></strong><em></em></small><span></span><button data-close aria-label="나가기">×</button></header>'+
    squad(foe,guest?a:b,true)+'<div class="fv-land"><canvas></canvas><strong></strong><small></small></div>'+squad(mine,guest?b:a,false)+
    '<div class="fv-pad"><p aria-live="polite"></p><div class="fv-track"><i><em></em></i></div>'+
    '<div class="fv-clash">'+statusCell+statusCell+'</div>'+
    '<button type="button" data-order="2"><b>패링</b><small>피해 −'+Math.round(100*rule.guard[2])+'%</small></button>'+
    '<button type="button" data-order="3"><b>돌파</b><small>공격 +'+Math.round(100*rule.drive)+'%</small></button>'+
    '<button type="button" data-order="4"><b>엇박 돌파</b><small>2.5초 뒤 돌파</small></button></div>',
    'modal sr-pop fv-fight');
  var cv=o.querySelector('.fv-land canvas'), V=new D.View(cv);
  V.liveDuel=!!link; V.mtag='none'; V.pace=1;

  V.spotZ=function(){return 1;};
  V.placeNumber=placeNumber;
  V.placeLabel=placeLabel;

  var label=V.float;
  V.float=function(x,y,text,color,op){
    if(!op || (!op.num && !op.call && !op.leg && !op.big)){
      var count=0;
      for(var i=this.floats.length-1;i>=0;i--){
        var f=this.floats[i];
        if(f.num || f.call || f.leg || f.big || f.t>=f.life*.8) continue;
        if(++count>5 || (f.text===text && Math.abs(f.x-x*16-8)<36 && Math.abs(f.y-y*16)<46)) return {};
      }
      op=Object.assign({},op,{life:Math.min(.7,op&&op.life||.7)});
    }
    return label.call(this,x,y,text,color,op);
  };
  function size(){
    V.resize();
    V.k=V.k0=V.kb=Math.min(V.W/(V.mw*16),V.H/(V.mh*16));
  }
  var hud=o.querySelector('header span'), banner=o.querySelector('.fv-land strong'), pad=o.querySelector('.fv-pad');
  var heat=o.querySelector('.fv-heat strong'), rise=o.querySelector('.fv-heat em');
  var clockSecond=-1;
  function clock(){
    var sec=Math.floor(battle.tick/20);
    if(clockSecond===sec && !battle.done)return;
    clockSecond=sec;
    var mult=battle.heat(), next=mult*rule.heat, left=next-sec;
    put(heat,'양쪽 피해 '+mult+'배');
    put(rise,!battle.done && next<=battle.max && left<=8?left+'초 뒤 '+(mult+1)+'배':'');
  }
  var note=pad.querySelector('p'), pin=pad.querySelector('em'), keys=pad.querySelectorAll('button');
  var turns=link?null:[], recall='', wonOrder='', hits, peaks={}, from=opt.restored||'지난 판';
  function markedHit(){return hits[marked.u.generation] || {damage:0,by:{}};}
  function settle(){

    if(!turns.length)return;
    var turn=turns[turns.length-1];
    turn.total=previous?previous.total:0;

    if(battle.done && previous && battle.tick<=previous.waitUntil)turn.waiting=true;
    turn.exchange=trace.exchange(battle.tick);

    if(battle.tick===gate)turn.score={us:alive(mine),them:alive(foe)};
    else if(battle.done && !battle.decision && turn.ours && turn.rival && turn.grade && !turn.miss){
      var win=battle.win===side, winner=standing(win?mine:foe);
      if(winner && winner.generation===(win?turn.ours:turn.rival) && !alive(win?foe:mine))
        turn.duel={win:win,hp:vitality(winner)};
    }
    turn.fall=fallen(mine,turn.sec*20);

    if(peak && turn.sec===peak.sec && D.fiveSawUntil(battle.tick,marked.u,turn.sec*20+rule.rally)){
      var taken=markedHit();
      turn.taken={damage:taken.damage,attackers:Object.keys(taken.by).length};
    }

    Object.keys(hits).forEach(function(gen){
      var hit=hits[gen];
      if(hit.count>=2 && (!peaks[gen] || hit.damage>peaks[gen].damage)){
        hit.sec=turn.sec;
        peaks[gen]=hit;
      }
    });
  }
  var runFrom=0, elapsed=0, gate=FIRST, input=null, at=null, miss=null, zone=22, lastUntil=0, previous=null, reply=null;
  var last, start, raf, wait=false, doneAt=0, finished=false;
  var oursBar=o.querySelector('.fv-strip:not(.foe)'), theirsBar=o.querySelector('.fv-strip.foe');
  var cells=Array.from(o.querySelectorAll('[data-fighter]')).map(function(el){
    return {el:el, life:el.querySelector('strong'), charge:el.querySelector('small'),
      tag:el.querySelector('b'), solo:false, label:el.getAttribute('aria-label'), crowd:0, bar:el.querySelector('i'), power:el.querySelector('em'), u:battle.sim.byId[el.dataset.fighter]};
  });

  if(shifted)cells.forEach(function(c){
    if(c.u.side!==side || shifted.indexOf(c.u.generation)<0)return;
    c.follow=true;
    c.el.classList.add('fv-follow');
    if(c.u.generation!==shifted[0])c.el.classList.add('fv-partner');
  });

  if(shifted){
    var unit=V.drawUnit;
    V.drawUnit=function(g,v){
      unit.call(this,g,v);
      if(v.u.side!==side || v.u.role!=='cmd' || v.u.dead || v.gone || v.ds)return;
      var i=shifted.indexOf(v.u.generation);
      if(i<0)return;
      var x=Math.round(v.x*16+8), y=Math.round(v.y*16+12);
      g.save();
      g.fillStyle='#101725';g.fillRect(x-6,y-1,12,4);
      g.fillStyle=i?'#84dfff':'#ffd88a';
      if(i){g.fillRect(x-5,y,4,2);g.fillRect(x+1,y,4,2);}
      else g.fillRect(x-5,y,10,2);
      g.restore();
    };
  }
  var state={battle:battle,view:V,abort:function(){o.close();}};
  o.five=state;
  var peak=same && same.peak, duel=same && same.end;
  var marked=(peak || lastLoss) && cells.find(function(c){return c.u.side===side && c.u.generation===opt.last.focus;});
  var cue=o.querySelector('.fv-land small'), phase=0, outline, risk, past;
  var survivor;
  function pressure(p,ours,theirs){
    var stage=0;
    if(marked && !marked.u.dead && !battle.done){
      var tick=battle.tick-(lastLoss?lastLoss.tick:peak.sec*20);
      stage=lastLoss ? (tick>=0 && tick<60 ? 4 : 0) :
        tick<-(WINDOW+PREVIEW) || tick>=rule.rally+60 ? 0 :
        tick<=0 ? 1 : tick<rule.rally ? 2 : 3;

      if(lastLoss && sameLayout && lastLoss.count>1 && !wait && p<-PREVIEW && tick>-rule.rally && tick<0)stage=8;
    }

    var preview=!stage && !wait && !battle.done && p>=-PREVIEW && p<WINDOW;
    if(preview && duel && duel.sec===gate/20 &&
      ours===1 && theirs===1 && standing(mine).generation===duel.ours && standing(foe).generation===duel.g)stage=5;
    else if(preview && risk && !risk.u.dead)stage=6;

    if(!stage && survivor && !battle.done && !wait && !survivor.cell.u.dead && p<-PREVIEW){
      var delta=battle.tick-survivor.hit.tick;
      if(delta>0 && delta<=rule.rally)stage=7;
    }
    if(stage===phase && (stage!==7 || survivor.shown===survivor.hit.damage))return;
    phase=stage;
    var next=stage===7?survivor.cell:stage===6?risk:(stage===8 || stage>0 && stage<5)?marked:null;
    if(outline!==next){
      if(outline)outline.el.classList.remove('fv-mark','fv-safe');
      outline=next;
      if(outline)outline.el.classList.add('fv-mark');
    }
    if(outline)outline.el.classList.toggle('fv-safe',stage===7);
    if(stage===7){
      var hit=survivor.hit;
      survivor.shown=hit.damage;
      put(cue,hit.g+'대가 '+(hit.damage?'더 버티며 '+amount(hit.damage)+' 피해를 줬어요':from+'보다 더 버티고 있어요'));
      return;
    }
    if(!stage)return put(cue,'');
    if(stage===6)return put(cue,from+' 지휘 '+(past.fall.tick-gate)/20+'초 뒤 · 우리 '+past.fall.g+'대 탈락');
    if(stage===5)return put(cue,from+' '+duel.sec+'초 '+orders[duel.grade]+' · 상대 '+duel.g+'대 '+duel.hp+'% 생존');
    var gen=marked.u.generation;
    if(stage===8)return put(cue,from+' '+gen+'대 · '+lastLoss.count+'명에게 '+amount(lastLoss.damage)+' 받음');
    if(stage===4)put(cue,gen+'대 생존 · 공격한 맹주 '+lastLoss.count+'명 → '+trace.compare(battle.tick,marked.u).count+'명');
    else if(stage===1)put(cue,from+' '+peak.sec+'초 지휘 뒤 · '+gen+'대 '+peak.count+'회 피격');
    else if(stage===2)put(cue,gen+'대가 '+from+'에 받은 피해 '+amount(peak.damage));
    else put(cue,gen+'대가 받은 피해 · '+amount(peak.damage)+' → '+amount(markedHit().damage));
  }

  var ledger, openingTitle='', intro='';
  function rewindTitle(){
    banner.classList.add('fv-resume');
    var i=(gate-FIRST)/EVERY, prev=same.turns[i-1], score=prev && prev.score;
    var book=same.trials;
    intro=(opt.restored?from+' ':'')+resume.sec+'초 지휘 전 · '+battle.tick/20+'초부터';
    if(score){
      openingTitle=score.us+' : '+score.them+' · ';
      intro+='\n'+from+' '+resume.sec+'초 판정 때　우리 '+score.us+' : 상대 '+score.them;
    }
    if(best && !trial)intro+='\n목표 · '+(best.length+1)+'명 이상 살려 승리';
    if(book && book.index===i && !opt.restored){
      var left=book.left;
      if(left.length && left.length<=2)intro+='\n'+(!book.scores[0]?'안 누르면 방어'+(left[1]?' · 금빛에 '+left[1]:''):'미기록 · '+left.join(' / '));
    }
  }
  function showExchange(data) {
    if(!data){
      if(ledger){ledger.remove();ledger=null;size();}
      return;
    }
    if(!ledger){
      ledger=document.createElement('div');
      ledger.className='fv-exchange'+(opt.plan===4?' fv-delayed':'');
      pad.prepend(ledger);
    }
    var span=rule.rally/20;
    var title=from+' '+past.sec+'초 ';
    if(resume===past)title+=openingTitle;
    ledger.innerHTML='<span>'+title+'직후 '+span+'초 피해</span><span>다음 '+span+'초</span>'+
      '<b>받음 '+amount(data.received)+'</b><b>가함 '+amount(data.dealt)+'</b><b>가함 '+amount(data.late)+'</b>'+
      (past.foe===4?'<small>상대 엇박 때 '+amount(data.lateReceived)+' 받음</small>':'');
    size();
  }
  function gaugeZone(){
    var round=(gate-FIRST)/EVERY;
    past=!link && opt.last && opt.last.turns[round];

    if(!past || past.sec!==gate/20)repeat=false;
    wonOrder=won && won[round]?shortOrder(won[round]):'';



    if(!replay || battle.tick>=lastUntil)showExchange(replay && past && past.exchange);
    var fall=replay && past && past.fall;
    risk=fall && !fall.tie && !(duel && duel.sec===past.sec) &&
      cells.find(function(c){return c.u.side===side && c.u.generation===fall.g;});
    var slip=replay && past && past.miss;
    recall=sameOrders && past && past.sec===gate/20?from+' '+effect(past,true)+' · ':'';
    if(slip)pad.style.setProperty('--prior',slip.at*100/WINDOW+'%');
    pad.classList.toggle('fv-prior',!!slip);
    pad.style.setProperty('--safe',SAFE*100/WINDOW+'%');
    pad.style.setProperty('--late',END*100/WINDOW+'%');
    pad.style.setProperty('--zone',zone*100/WINDOW+'%');
    pad.style.setProperty('--end',(zone+GOLD)*100/WINDOW+'%');
  }
  function gauge(){return battle.tick-gate+WINDOW;}


  function needle(p,open,final){
    var lead=!open && p<0 && !wait && !battle.done && !final;
    pad.classList.toggle('fv-lead',lead);
    pin.style.width=lead || open?'':'0%';
    if(open)pin.style.left=(at==null?p:at)*100/WINDOW+'%';
    else if(lead){
      pin.style.left=p*100/(3*(gate-WINDOW-runFrom))+'%';
    }
  }
  var tookOver=false;
  function prompt(p,grade,forecast,us,them){
    if(input!=null){
      if(tookOver)return '재생 종료 · '+(input>=2?orders[input]+' 준비':(at<zone?'빠름':'늦음')+' · '+orders[input]);
      if(input>=2)return '정확해요! '+orders[input]+' 준비';
      return (input?'한 번 방어 준비':'타이밍을 놓쳤어요')+' · 금빛보다 '+(at<zone?'빨랐어요':'늦었어요');
    }
    var action=grade===2?'지금 지휘!':grade===1?(p<zone?'지금은 한 번 방어':'금빛 지남 · 한 번 방어'):p<zone?'금빛까지 기다려요':'늦었어요';
    if(repeat)action=grade===2?'지금 바꾸기!':grade===1?'누르면 방어':'누르면 실패';
    var status=repeat?orders[past.grade]+' 재생'+(forecast?' · '+forecast:''):forecast || (us+them?'필살기 임박　우리 '+us+'명 · 상대 '+them+'명':wonOrder?'이긴 판 '+wonOrder:'');
    return action+(status?' · '+status:'');
  }

  var slipKey=null, detail='';
  function press(e){
    if(e.type==='pointerdown' && !e.isPrimary)return;
    if(e.type==='click' && e.detail)return;
    var p=gauge();
    if(input!=null || wait || battle.done || p<0 || p>=WINDOW)return;
    var grade=timing(p,zone);
    var wanted=+e.currentTarget.dataset.order;

    tookOver=repeat; repeat=false;
    input=grade===2?wanted:grade;

    if(grade!==2){
      miss={order:wanted,at:p,offset:p-(p<zone?zone:zone+GOLD-1)};
      slipKey=e.currentTarget;
      detail=slipKey.lastChild.textContent;
      slipKey.lastChild.textContent=offsetText(miss);
      slipKey.classList.add('fv-offset');
    }
    at=p; U.A(input===2?'shieldSlam':input>=3?'slam':input?'tap':'deny'); paint();
  }
  keys.forEach(function(el){
    el.addEventListener('pointerdown',press);
    el.addEventListener('click',press);
  });
  function put(el,text){if(el.textContent!==text)el.textContent=text;}

  var clash=pad.querySelector('.fv-clash'), shownTick=-1;
  function showOrder(el,who,team,g){
    var queued=battle.queued(team), active=battle.active(team);
    var kind=!g?0:g.waitUntil>=0?4:g.grade;
    var label=queued?'엇박 대기':kind?orders[kind]+(active?'':' 종료'):'지휘 실패';
    var left=queued?queued.waitUntil:active?active.until:0;
    var ticks=left?left-battle.tick+1:0, time=(Math.ceil(ticks/2)/10).toFixed(1)+'초';
    var total=g?amount(g.total)+(kind>=3?' 추가 피해':' 막음'):'방어 없음';
    put(el.firstChild,who+' '+label);
    put(el.lastChild,queued?time+' 뒤 돌파':(active?time+' · ':'')+total);
    el.style.setProperty('--left',ticks/(kind===1?rule.span:rule.rally));
    var state=queued?'wait':active?(kind>=3?'strike':'guard'):'end';
    if(el.dataset.phase!==state)el.dataset.phase=state;
  }
  function showClash(on){
    if(!on && shownTick>=0 && replay)showExchange(past && past.exchange);
    if(on!==(shownTick>=0))pad.classList.toggle('fv-show',on);
    if(!on){shownTick=-1;return;}
    if(shownTick===battle.tick)return;
    shownTick=battle.tick;
    showOrder(clash.firstChild,'우리',side,previous);
    showOrder(clash.lastChild,'상대',opposite(side),reply);
  }

  var lastWatch=-1;
  function labelFighter(c){
    var info=c.solo?' · '+c.life.textContent+(c.u.ult?' · '+c.charge.textContent:''):'';
    if(!c.solo){
      var show=c.crowd || (c.follow && !c.u.dead);
      put(c.life,show?c.hp+'%':'');
      if(show)info+=' · 체력 '+c.hp+'%';
    }
    if(c.crowd)info+=' · 최근 1초간 '+(c.u.side===side?'상대':'우리')+' 맹주 '+c.crowd+'명에게 피격';
    if(c.best)info+=' · '+(c.stance===2?'패링으로 막은 피해 ':'돌파로 추가한 피해 ')+amount(c.best);
    c.el.setAttribute('aria-label',c.label+info);
  }

  function leader(side){
    var g=battle.active(side), high=0, id;
    if(!g || g.grade<2 || !g.total)return;
    for(var k in g.by){
      var n=g.by[k];
      if(n>high){high=n;id=k;}
      else if(n===high)id=null;
    }
    return id;
  }
  function watch(tick){
    var frame=battle.done || wait?-1:battle.tick;
    if(lastWatch===frame)return;
    lastWatch=frame;
    var crowded=false, ours=frame>=0 && leader(side), theirs=frame>=0 && leader(opposite(side));
    cells.forEach(function(c){
      var own=c.u.side===side, n=tick<0?0:trace.attackers(tick,c.u);
      var best=!c.u.dead && c.u.id===(own?ours:theirs)?battle.active(c.u.side).by[c.u.id]:0;
      if(n<2)n=0;
      if(own && (n || best))crowded=true;
      if(c.crowd===n && c.best===best)return;
      if(best)c.tag.dataset.best=(c.stance===2?'막음 ':'추가 ')+amount(best);
      else if(c.best)delete c.tag.dataset.best;
      c.best=best;
      c.crowd=n;
      var key=own?'crowd':'assist';
      if(n)c.tag.dataset[key]=n;
      else delete c.tag.dataset[key];
      labelFighter(c);
    });
    cue.classList.toggle('fv-lift',crowded);
  }
  function paint(){
    var p=gauge(), open=p>=0 && p<WINDOW && !wait && !battle.done;
    var ours=alive(mine), theirs=alive(foe);
    clock();
    put(hud,ours+' : '+theirs+'　'+Math.ceil(battle.max-battle.t)+'초');
    oursBar.classList.toggle('fv-solo',ours===1);
    theirsBar.classList.toggle('fv-solo',theirs===1);
    var us=0,them=0;
    cells.forEach(function(c){
      var pct=vitality(c.u), power=c.u.dead?0:Math.floor(c.u.uc||0);
      var solo=!c.u.dead && (c.u.side===side?ours:theirs)===1;
      if(solo!==c.solo || (solo && (pct!==c.hp || power!==c.uc))){
        c.solo=solo;
        if(solo){
          put(c.life,'체력 '+pct+'%');
          if(c.u.ult)put(c.charge,'필살 '+power+'%');
        }
        labelFighter(c);
      }
      var soon=power>=85 && p>=-PREVIEW && p<WINDOW && !battle.done;
      if(c.soon!==soon){c.soon=soon;c.el.classList.toggle('fv-soon',soon);}
      if(power>=85){if(c.u.side===side)us++;else them++;}

      if(c.trail && (battle.tick>=c.trail || pct>c.hp || !pct || battle.done)){
        c.trail=0; c.el.style.removeProperty('--fv-loss');
      }
      if(pct!==c.hp){
        if(pct && pct<c.hp && !c.trail && !battle.done){
          c.trail=battle.tick+12; c.el.style.setProperty('--fv-loss',c.hp+'%');
        }
        c.hp=pct; c.bar.style.width=pct+'%'; c.el.classList.toggle('down',pct===0);

        if((c.crowd || c.follow) && !solo)labelFighter(c);
      }
      if(power!==c.uc){c.uc=power; c.power.style.width=power+'%';}
      var g=battle.active(c.u.side), stance=g && g.grade>1?g.grade:0;
      if(c.stance!==stance){c.stance=stance; c.el.dataset.stance=stance;}
    });
    watch(!battle.done && !wait && p>=-PREVIEW && p<WINDOW?battle.tick:-1);
    if(marked || duel || risk || survivor || phase)pressure(p,ours,theirs);
    put(banner,wait?'상대와 맞추는 중':last<start?(repeat?'지휘 재생 중 · 누르면 재생 종료':resume?intro:'우리 진영은 아래쪽'):'');
    var grade=open && input==null?timing(p,zone):-1;
    pad.classList.toggle('open',open);
    pad.classList.toggle('fv-miss',grade===0);
    pad.classList.toggle('fv-gold',grade===2);
    keys.forEach(function(key){
      key.disabled=!open || input!=null;
      key.classList.toggle('ready',open);
      key.classList.toggle('hit',grade===2);
      key.classList.toggle('chosen',input===+key.dataset.order);
    });

    var left=zone-p, target=open && input==null && left>0?(Math.ceil(left/2)/10).toFixed(1)+'초':'';
    if(target){
      if(pin.parentNode.dataset.until!==target)pin.parentNode.dataset.until=target;
    }else if(pin.parentNode.hasAttribute('data-until'))delete pin.parentNode.dataset.until;
    var final=gate>=battle.max*20;
    var reveal=!battle.done && !wait && battle.tick<lastUntil;
    showClash(reveal);
    if(reveal)return;
    if(slipKey && input==null){
      slipKey.lastChild.textContent=detail;
      slipKey.classList.remove('fv-offset');
      slipKey=null;
    }
    needle(p,open,final);
    var foePlan=link?1:foeOrder((gate-FIRST)/EVERY);
    var forecast=foePlan>1?'상대 '+orders[foePlan]+' 예정':'';
    var hint=repeat?orders[past.grade]+' 재생 · ':wonOrder?'이긴 판 '+gate/20+'초 '+wonOrder+' · ':p>=-PREVIEW?recall:'';
    if(p>=-PREVIEW && forecast)hint+=forecast+' · ';
    put(note,battle.done?'전투 종료':wait?'양쪽 기록을 확인하고 있어요.':battle.tick===gate?'판정 중':open?
      prompt(p,grade,forecast,us,them):
      final?'마지막 지휘 끝 · 생존 수와 남은 체력으로 판정':(hint||'안 누르면 자동 방어 · ')+(p>=-PREVIEW && (recall || wonOrder) && forecast?'금빛 ':'금빛까지 ')+Math.ceil(left/20)+'초');
  }
  function advance(prior){
    if(battle.tick===gate) {
      var recorded=prior || (repeat && past);
      var my=recorded?recorded.grade:input==null?1:input, round=(gate-FIRST)/EVERY, other=link?link.sync(round,my,battle.hash()):foeOrder(round);
      if(other==null)return false;
      if(turns){
        settle();
        var turn={sec:gate/20,grade:my,foe:other};
        if(prior)past=prior;
        var attempted=recorded?recorded.miss:miss;
        if(attempted)turn.miss=attempted;

        survivor=null;
        if(replay && past && past.grade!==my && past.foe===other && past.score && past.fall && !past.fall.tie){
          turn.afterFall={g:past.fall.g,tick:past.fall.tick,damage:0};
          if(risk)survivor={cell:risk,hit:turn.afterFall};
        }
        if(won && won[round]!==my)won=null;
        if(!past || past.grade!==my || past.foe!==other)sameOrders=replay=false;
        if(alive(mine)===1 && alive(foe)===1){
          turn.ours=standing(mine).generation;
          turn.rival=standing(foe).generation;
        }
        hits={}; turns.push(turn); trace.begin(gate,turn.afterFall);
        if(!round)trace.opening().field=openingField(battle);
      }
      battle.guard(side,my,hits); battle.guard(opposite(side),other);
      previous=battle.active(side) || battle.queued(side);
      reply=battle.active(opposite(side)) || battle.queued(opposite(side));

      lastUntil=Math.max(gate+rule.rally,previous?previous.until:0,reply?reply.until:0)+1;

      zone=[15,24,19][(seed+round)%3];
      gate+=EVERY; input=at=miss=null;
      if(!prior){runFrom=lastUntil;gaugeZone();}
    }
    return true;
  }
  function frame(now){
    if(!o.isConnected)return;
    var dt=Math.min(.1,Math.max(0,(now-last)/1000)), es=[];
    last=now;
    if(V.W!==cv.clientWidth || V.H!==cv.clientHeight) size();
    if(now>=start && !battle.done){
      elapsed+=dt;
      while(elapsed>=.05 && !battle.done){
        if(!advance()){elapsed=0;wait=true;break;}
        wait=false; elapsed-=.05;
        es=es.concat(battle.step());
      }
    }
    if(!o.isConnected)return;
    if(battle.done && !doneAt)doneAt=now;
    if(battle.done && !finished) {
      finished=!link || link.finish(battle.hash()); wait=!finished;
      if(!o.isConnected)return;
    }
    if(finished && now-doneAt>900){
      V.map=null; o.five=null;
      var sheet=o.querySelector('.sheet');
      var next=opt.onWin && battle.win==='ally' && opt.onWin();
      if(turns)settle();
      var nowReview=link?null:review(battle,mine,foe,turns,peaks,trace,lastLoss,best);
      if(nowReview && nowReview.lost && same)nowReview.lineup=otherLineup(same,moves);
      if(opt.sameBout && !guest && (rematch || retryWin) && !opt.restored)nowReview.trials=compareOrders(nowReview,same,best);
      var retry=!guest && retryTurn(nowReview);

      var back=opt.sameBout && !guest && rematch &&
        (earlierPoint(nowReview,same) || earlierPoint(nowReview,opt.reserve));
      if(back)back.label=back.match===same?'지난 판':'앞선 판';
      var goal=!guest && rescueGoal(nowReview,mine,foe,best);
      sheet.innerHTML=result(battle,mine,foe,opt,next,nowReview,retry,back,goal,shifted);
      if(nowReview && opt.remember)opt.remember(nowReview);
      if(!link){
        var lineup=sheet.querySelector('[data-lineup]');
        if(lineup)lineup.onclick=function(){
          if(!o.isConnected)return;
          o.close();opt.edit(nowReview,seed,nowReview.lineup.places);
        };
        sheet.querySelector('[data-edit]').onclick=function(){o.close();opt.edit(nowReview,seed);};
        function again(turn,restore,challenge){
          if(!o.isConnected)return;
          o.close();
          if(next && !turn)next();
          else {

            var keep=!restore && turn && back && turn.sec>=back.turn.sec;
            D.fiveField(a,b,Object.assign({},opt,{seed:seed,last:restore?back.match:nowReview,sameBout:true,repeat:false,
              best:goal && (challenge || best) && goal.record.length<5?goal.record:null,
              reserve:keep?back.match:null,restored:restore?back.label:'',branch:restore?branchAt(nowReview,turn.sec):null}),turn);
          }
        }
        var saveKey=sheet.querySelector('[data-rescue]');
        if(saveKey)saveKey.onclick=function(){again(goal.turn,false,true);};
        var pick=winningTrial(nowReview), tryKey=sheet.querySelector('[data-trial]');
        if(tryKey)tryKey.onclick=function(){again(pick);};
        var retryKey=sheet.querySelector('[data-retry]');
        if(!retryKey.hasAttribute('data-return'))retryKey.onclick=function(){again(tryKey?null:pick);};
        if(back)sheet.querySelector('[data-back]').onclick=function(){again(back.turn,true);};
        var rewind=sheet.querySelector('[data-rewind]');
        if(rewind)rewind.onclick=function(){again(retry);};
        sheet.querySelectorAll('[data-return]').forEach(function(key){
          key.onclick=function(){again(nowReview.turns.find(function(t){return t.sec===+key.dataset.return;}));};
        });
      }
      return;
    }
    if(rev)es=rev.events(es);
    es.forEach(function(e){
      if(e.t!=='fiveGuard' && e.t!=='fiveDrive')return;
      var u=V.sim.byId[e.id], c=cells.find(function(x){return x.u.id===e.id;});
      if(!u || !c || c.gate===gate)return;
      c.gate=gate;
      var drive=e.t==='fiveDrive';
      V.float(u.x,u.y,drive?'돌파':e.grade===2?'패링!':'방어',drive?'#ffbd73':'#9cfff0',{dy:-16,life:.7});
    });
    V.frame(wait?0:dt,es); paint();
    raf=requestAnimationFrame(frame);
  }
  o.onclose=function(){cancelAnimationFrame(raf);V.map=null;o.five=null;if(link&&!finished)link.leave();};


  function begin(){
    if(!o.isConnected)return;
    if(resume){
      var stop=resume.sec*20-FIRST, until=performance.now()+8;
      while(battle.tick<stop && !battle.done){
        if(battle.tick===gate)advance(same.turns[turns.length]);
        battle.step();
        if(battle.tick%16===0 && performance.now()>=until){
          put(banner,'앞선 지휘 재생 중');
          raf=requestAnimationFrame(begin);return;
        }
      }
    }
    V.setScene(rev?rev.scene:battle.sim,{rows:battle.rows,theme:'highland',seed:39,pois:[],decor:[]});
    if(resume)battle.sim.units.forEach(function(u){if(u.dead)delete V.vu[u.id];});
    if(resume)rewindTitle();
    runFrom=battle.tick;size();gaugeZone();
    last=performance.now();start=last+(U.calm()?500:1600);
    raf=requestAnimationFrame(frame);
  }
  if(!resume || guest || !replay || same.turns.indexOf(resume)<0)resume=null;
  begin();
  return state;
};
})(DS);


(function (D) {
'use strict';
var U=D.ui, N=D.fiveNet, ranks=['앞줄','가운데','뒷줄'];
var layouts={auto:[2,0,7,11,13], left:[0,1,5,10,11], wide:[2,4,0,10,14]};
function priority(m){
  var c=m.c;
  if(c.cls==='inf'||c.cls==='pike')return 0;
  if(c.cls==='cav'||c.cls==='fly')return 1;
  if(c.cls==='mon')return 4;
  return c.r1<=2?2:3;
}
function label(m) { return m.g+'대 '+m.c.name; }
function face(m,n) { return D.hallSpr(D.hallChampRow('fv',m.c),n); }
function button(k,t,gold,off) {
  return '<button class="btn small'+(gold?' gold':'')+'" data-fv="'+k+'"'+(off?' disabled':'')+'>'+t+'</button>';
}
function entry(s) {
  var size=s.five && Array.isArray(s.five.team)?s.five.team.length:0;
  return '<button data-hl="five" class="fv-entry"><i aria-hidden="true"></i><b>역대 맹주전</b><span>'+
    (size?'내 진형 '+size+'/5':'5 대 5 · 진형 짜기')+'  〉</span></button>';
}

var drills=[
  {name:'돌격대',plan:3,hint:'양쪽 끝에서 빠르게 파고들어요. 뒷줄을 지켜 보세요.',jobs:['cav','fly','mar','inf','arc'],slots:[0,4,7,6,13],pick:.25,seed:812},
  {name:'수비대',plan:2,hint:'가운데 길을 지켜요. 한쪽에 힘을 모아 보세요.',jobs:['pike','cle','inf','mon','sha'],slots:[2,12,1,3,11],pick:.44,seed:917},
  {name:'포격대',plan:4,hint:'멀리서 여러 명을 노려요. 간격을 벌려 보세요.',jobs:['mag','inf','arc','pike','sha'],slots:[12,0,14,4,10],pick:.62,seed:1016}
];
function sample(d) {
  return d.jobs.map(function (k,i) {
    var s=D.newSave('연습',k);
    D.wiStart(s,k,function(){return d.pick;});
    var h=s.chars[s.hero]; h.L=h.ps.L=80; D.stdGear(h,8);
    return {g:i+1,p:d.slots[i],c:D.hallSnap(s,'h')};
  });
}

function enemyCell(p){return (3-Math.floor(p/5))+' / '+(5-p%5);}
function mini(team) {
  return team.map(function(m){
    return '<span title="'+U.esc(label(m))+'" style="grid-area:'+enemyCell(m.p)+'">'+
      face(m,2)+'<small>'+m.g+'대</small></span>';
  }).join('');
}
function open() {
  var s=D.G.save, book=D.fiveBook(s), trial=!book.length, team=trial?sample({jobs:['inf','cav','arc','mag','cle'],slots:[1,3,5,12,9],pick:.13}):D.fiveTeam(s);
  if (trial) book=team.slice();
  var openingLabel='첫 4초 위치와 피해 보기';
  var choice=0, plans=['','자동 방어','패링','돌파','엇박 돌파'];
  var drill=0, tactical=false, wins=[[],[]], cleared=wins[0], opponentsByDrill=[], rematch=null, lastDrill=null;
  var selected=0, tab='place', progress=false, writing=false, message='', list=N.rows(), loaded=false, show=12;
  var box=U.overlay('<header class="sr-head"><b>역대 맹주전</b><span></span><button data-close aria-label="닫기">×</button></header>'+
    '<nav><button data-fv="place">내 진형</button><button data-fv="find">상대 찾기</button></nav>'+
    '<div class="sr-scroll"></div><footer></footer>', 'modal sr-pop fv-home');
  var body=box.querySelector('.sr-scroll'), foot=box.querySelector('footer');
  function current(g) { return team.find(function(m){return m.g===g;}); }
  function at(p) { return team.find(function(m){return m.p===p;}); }
  function record(g) { return book.find(function(m){return m.g===g;}); }
  function mine() { return list.find(function(r){return r.id===D.hallMe();}); }
  function plan(){var row=mine();return choice || (row && row.plan) || 1;}
  function same(row) {
    return !trial && row && row.plan===plan() && row.team.length===team.length && row.team.every(function(m) {
      var x=current(m.g); return x && x.p===m.p && JSON.stringify(x.c)===JSON.stringify(m.c);
    });
  }
  function keep(next,top,focus) {
    if (!trial) {
      if (!D.fiveSet(s,next.map(function(m){return {g:m.g,p:m.p};}))) { U.toast('다른 대의 맹주를 골라 주세요.'); return; }
      U.persist();
    }
    if(team.length!==next.length)lastDrill=null;
    team=next; selected=focus || 0; message=''; U.A('tap'); draw(top);
  }
  function place(p) {
    var a=record(selected), b=at(p), old=current(selected);
    if (!a) {
      if (b) selected=b.g;
      else { U.toast('먼저 아래에서 맹주를 골라 주세요.'); return; }
      draw(); return;
    }
    if (b && b.g===selected) { selected=0; draw(); return; }
    if (!b && !old && team.length===5) { U.toast('교체할 맹주를 눌러 주세요.'); return; }
    var next=team.filter(function(m){return m!==old && m!==b;});
    if (old && b) next.push({g:b.g,p:old.p,c:b.c});
    next.push({g:a.g,p:p,c:a.c});
    keep(next.sort(function(a,b){return a.p-b.p;}));
  }

  var drag=null, skipClick=false;
  function swapFaces(a,b) {
    var nodes=Array.from(a.childNodes), occupied=b.classList.contains('fv-taken');
    a.replaceChildren.apply(a,Array.from(b.childNodes));
    b.replaceChildren.apply(b,nodes);
    b.classList.toggle('fv-taken',a.classList.contains('fv-taken'));
    a.classList.toggle('fv-taken',occupied);
  }
  function undoPreview(d){
    if(!d.to)return;
    swapFaces(d.from,d.to);
    d.to.classList.remove('fv-drop');
  }
  function cancelDrag(){
    if(!drag)return;
    var d=drag;
    drag=null;
    undoPreview(d);
    if(d.active){
      d.from.classList.remove('fv-origin');
      d.from.parentNode.classList.remove('fv-drag');
      d.note.textContent=d.original;
      if(d.map)d.map.innerHTML=d.scout;
    }
    d.pick.removeAttribute('data-drag');
    window.removeEventListener('resize',cancelDrag);
    window.removeEventListener('blur',cancelDrag);
  }
  box.addEventListener('pointerdown',function(e){
    if(!e.isPrimary || e.button!==0 || drag)return;
    skipClick=false;
    var from=e.target.closest('button[data-slot].fv-taken');
    if(!from || !from.setPointerCapture || writing || s!==D.G.save)return;
    from.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:from,who:at(+from.dataset.slot),pick:body.querySelector('.fv-pick')};
    window.addEventListener('resize',cancelDrag);
    window.addEventListener('blur',cancelDrag);
  });
  function hover(e){
    var d=drag;
    if(!d || d.id!==e.pointerId)return;
    if(!d.active){
      if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return;
      d.active=skipClick=true;
      d.from.classList.add('fv-origin');
      d.from.parentNode.classList.add('fv-drag');
      d.note=foot.querySelector('small');
      d.original=d.note.textContent;
      d.note.textContent='놓으면 배치 · 판 밖에 놓으면 취소';

      d.map=body.querySelector('.fv-history');
      if(d.map){
        d.scout=d.map.innerHTML;
        d.map.innerHTML=scout(lastMatch(),d.who.g);
      }
    }
    var el=document.elementFromPoint(e.clientX,e.clientY);
    var to=el && el.closest('button[data-slot]');
    if(to===d.from || !body.contains(to))to=null;
    if(d.to===to)return;
    undoPreview(d);
    d.to=to;
    var hint='원래 자리 · 이동 취소';
    if(to){
      var p=+to.dataset.slot, other=at(p);
      swapFaces(d.from,to);
      to.classList.add('fv-drop');
      hint=d.who.g+'대 '+D.CLASSES[d.who.c.cls].name+'  →  '+spot(p)+(other?' · '+other.g+'대와 교환':'');
    }
    d.pick.setAttribute('data-drag',hint);
  }
  body.addEventListener('pointermove',hover);
  body.addEventListener('pointerup',function(e){
    if(!drag || drag.id!==e.pointerId)return;
    hover(e);
    var d=drag;
    cancelDrag();
    if(d.to && !writing && s===D.G.save){
      selected=d.who.g;
      place(+d.to.dataset.slot);
    }
  });
  body.addEventListener('lostpointercapture',function(e){
    if(drag && drag.id===e.pointerId)cancelDrag();
  });
  body.addEventListener('pointercancel',cancelDrag);
  function rules() {
    return '<details class="fv-rule"><summary>대전 규칙과 지휘</summary>'+
      '<p>세 다리를 사이에 두고 양쪽이 마주 봐요. 이동과 기술은 자동이에요. 낮은 레벨은 기본 능력을 보정하고 11단의 피해는 조정해요. 배운 기술과 장비는 그대로예요.</p>'+
      '<p>추천은 앞뒤로 나눠 서고, 집중은 왼쪽 길을 함께 밀어요. 분산은 양옆으로 간격을 벌려요. 이 세 배치는 빈자리도 채워요. 좌우 반전은 지금 선 맹주만 같은 줄에서 왼쪽과 오른쪽을 바꿔요. 한 번 더 누르면 돌아와요.</p>'+
      '<p>첫 지휘는 4초, 그 뒤로는 10초마다 적용해요. 바늘이 왼쪽에서 금빛 칸에 들어올 때 지휘를 고르세요. 2.5초 동안 패링은 우리 맹주가 직접 맞는 피해를 70% 줄여요. 돌파는 우리 맹주가 상대 맹주를 직접 때릴 때 피해를 80% 늘려요. 엇박 돌파는 처음 2.5초를 막지 않고 기다린 뒤 돌파해요. 상대의 패링이 끝날 때를 노려 보세요.</p>'+
      '<p>진 판과 같은 배치로 다시 도전하면 지휘 버튼 위에 지난 판 맹주끼리 주고받은 피해가 떠요. 직후에 많이 맞았다면 패링, 많이 때렸다면 돌파, 그 다음에 많이 때렸다면 엇박 돌파를 노려 보세요. 지휘를 바꾸면 그 뒤의 수치는 숨겨요.</p>'+
      '<p>지휘 직전 내 맹주 위에 ‘3명 집중’이 뜨면 최근 1초 동안 상대 맹주 세 명에게 맞았다는 뜻이에요. 상대 아래에 ‘3명 협공’이 뜨면 우리 맹주 세 명이 그 상대를 때린 거예요. 얇은 노란 줄은 필살기 준비 정도예요. 지휘 직전에 85% 이상 찬 맹주에게 금빛 별이 떠요. 패링과 돌파가 이어지는 동안 가장 많이 막거나 추가 피해를 가장 많이 준 맹주에게 그 수치가 떠요. 한쪽에 맹주가 한 명만 남으면 얼굴 옆에 체력과 필살기 준비 정도가 숫자로 나와요.</p>'+
      '<p>푸른 칸이나 자동 방어는 3.5초 안에 맞는 첫 한 방을 35% 줄여요. 너무 일찍 누르거나 늦으면 실패해요.</p>'+
      '<p>연습전과 등록전에서 지면 먼저 쓰러진 맹주가 지휘 직후 2.5초 동안 가장 크게 다친 때를 짚어 줘요. 두 번 이상 맞아 최대 체력의 10% 이상을 잃었을 때만 나와요. 상대의 출발 칸에는 그때 각 맹주가 직접 준 피해가 나와요. 맹주를 누르거나 끌면 지난 판 첫 4초 동안 누구에게 얼마나 맞았는지 보여요. 작은 지도는 4초에 그 맹주를 중심으로 본 모습이에요. 십자 안의 세모는 바로 붙은 적이고 네모는 아군이에요. 한 명만 옮겨 다시 싸우면 위치와 포위가 어떻게 바뀌었는지, 처음에 주고받은 피해가 얼마인지 비교할 수 있어요. 같은 맹주들의 자리를 바꾸고 지면 결과에서 직전 배치를 다시 불러올 수 있어요. 먼저 쓰러진 맹주의 이름을 누르면 첫 4초와 고비를 번갈아 볼 수 있어요. 먼저 쓰러진 맹주가 크게 다친 시각이 다가오면 얼굴에 금빛 테가 생겨요. 지난 판 마지막 지휘 때 한 명씩 남았다면 같은 시각에 같은 둘이 남았을 때 지난 지휘와 상대가 끝까지 남긴 체력을 보여 줘요.</p>'+
      '<p>양쪽의 공격 피해는 '+D.FIVE_BATTLE.heat+'초마다 2배, 3배로 커져요. 다음 배율과 남은 시간은 화면 위에서 확인하세요. 상대를 모두 쓰러뜨리면 승리해요. 90초가 지나면 살아남은 맹주 수, 남은 체력 비율의 합 순으로 겨뤄요. 개인전 점수와 본편은 그대로예요.</p></details>';
  }

  function latest(){return rematch?rematch.last:lastDrill;}
  function lastMatch(){
    var last=latest();
    return last && last.reselect?last.lineup.base:last;
  }
  function restored(){
    var last=latest();
    return last && last.reselect?last.lineup.from:'';
  }
  function moves(){return D.fiveMoves(lastMatch(),team) || [];}
  function mirrored(){
    return team.map(function(m){return {g:m.g,c:m.c,p:D.fiveFlipSlot(m.p)};});
  }
  function drillPlan(d){return tactical?d.plan:1;}
  function activeDrill(i){return drill===i && (!rematch || !!rematch.practice);}

  function tight(g,job){return g>=10000 || (job && g>=10 && g<100)?' data-tight':'';}
  function preview(){
    if(!team.length)return '<div>▲ 상대 진영</div>';
    var d=drills[drill], foe=rematch?rematch.team:!d && mirrored();
    var title=rematch?(rematch.practice?'이전 진형':'등록 상대'):d?d.name:'맞은편 진형';
    var order=rematch?rematch.plan:d?drillPlan(d):plan();

    function cell(p,g,job){
      var text=g+'대 '+D.CLASSES[job].name;
      return '<span style="grid-area:'+enemyCell(p)+'" aria-label="'+text+'"'+tight(g,true)+'>'+(g<100?text:g+'대')+'</span>';
    }
    var cells=foe?foe.map(function(m){return cell(m.p,m.g,m.c.cls);}):
      d.slots.slice(0,team.length).map(function(p,i){return cell(p,i+1,d.jobs[i]);});
    return '<div class="fv-preview">'+title+' · 4초 '+plans[order]+'</div>'+
      '<small>상대</small><div class="fv-scout">'+cells.join('')+'</div>';
  }
  function compact(hit){
    return hit>=100000?(hit/10000).toFixed(hit>=1000000?0:1)+'만':Math.round(hit).toLocaleString('ko-KR');
  }
  function scout(last,g){
    var foe=rematch?rematch.team:opponentsByDrill[drill].slice(0,team.length);
    var striker=foe.find(function(m){return m.g===last.attacker;}), loss=last.loss, peak=last.peak;
    var title=striker?'우리 '+last.focus+'대에 결정타 · 상대 '+striker.g+'대 '+U.esc(D.CLASSES[striker.c.cls].name):'우리 '+last.focus+'대 탈락';
    if(loss)title+='<br>'+loss.site+' · 탈락 전 '+D.FIVE_BATTLE.rally/20+'초간 준 피해';
    if(peak)title+='<br>'+peak.sec+'초 지휘 뒤 '+D.FIVE_BATTLE.rally/20+'초간 맹주별 피해';
    var detail=peak || loss;
    if(!last.focus)title='지난 판 첫 4초<br>맹주를 고르면 받은 피해가 보여요.';
    if(g){
      detail=D.fiveOpening(last.opening,g);
      striker=null;
      title=(last===latest()?'지난 판':'교환 전')+' 첫 4초 · 우리 '+g+'대<br>'+(detail.count?detail.count+'명에게 '+compact(detail.received)+' 받음':'받은 피해 없음')+' · '+(detail.dealt?compact(detail.dealt)+' 줌':'준 피해 없음');
    }
    var head='<div class="fv-strike">'+title+'</div>';
    var spot=g && D.fiveCloseup(last.opening,g);
    return (spot?'<div class="fv-glance">'+spot+head+'</div>':head)+
      '<small>상대</small><div class="fv-scout fv-hits'+(g?' fv-start':'')+'">'+foe.map(function(m){
        var hit=detail && detail.by[m.g], label='';
        if(hit){
          var amount=Math.round(hit).toLocaleString('ko-KR');
          label=' data-hit="'+compact(hit)+'" aria-label="'+m.g+'대 피해 '+amount+'"';
        }
        return '<span style="grid-area:'+enemyCell(m.p)+'"'+(m===striker?' class="fv-finisher"':'')+tight(m.g)+label+'>'+m.g+'대</span>';
      }).join('')+'</div>';
  }
  function opponentView(last){
    if(!last)return preview();
    var g=selected!==last.focus && current(selected)?selected:last.shift || 0;
    return '<section class="fv-history">'+scout(last,g)+'</section>';
  }
  function spot(p){return ranks[Math.floor(p/5)]+' '+(p%5+1)+'칸';}
  function grid() {
    var last=lastMatch(), diff=D.fiveMoves(last,team), moved=diff || [], flip=D.fiveFlipLabel(moved,team);
    var history=diff && (last.lost || last.shift) && last.opening && last;
    var canFlip=team.some(function(m){return m.p%5!==2;});
    var h='<div class="fv-line fv-arrange"><b>'+(trial?'체험 진형':'출전 맹주')+' <em>'+team.length+' / 5</em></b>'+
      '<div class="fv-layout">'+button('auto','추천')+button('left','집중')+button('wide','분산')+
      button('mirror','좌우 반전',false,writing || !canFlip)+'</div></div><div class="fv-board">'+opponentView(history);
    for(var i=0;i<15;i++){
      if(i%5===0) h+='<small>'+ranks[i/5]+'</small>';
      var m=at(i), old=moved.find(function(x){return x.from===i;});
      var desc=spot(i)+' '+(m?label(m):'빈 자리')+(old?', 지난 판 '+old.g+'대 자리':'');
      h+='<button data-slot="'+i+'" aria-label="'+U.esc(desc)+'"'+(old?' data-was="'+old.g+'"':'')+
        (m?' class="fv-taken" aria-pressed="'+(selected===m.g)+'"':'')+'>'+
        (m?face(m,2)+'<small'+tight(m.g)+'>'+m.g+'대</small>':old?'<span'+tight(old.g)+'>이전<br>'+old.g+'대</span>':'+')+'</button>';
    }
    var pick=record(selected), move=moved[0];
    var change=flip || move && (moved.length===1?move.g+'대 · '+spot(move.from)+' → '+spot(move.to):moved.length+'명의 자리를 바꿨어요.');
    var repeat=D.fiveShift(last,diff), back=diff && restored();
    if(repeat)change=repeat.length===2?repeat[0]+'대 ↔ '+repeat[1]+'대':move.g+'대 · '+spot(move.to);
    var who=pick?'<b>'+U.esc(label(pick))+' · '+D.CLASSES[pick.c.cls].name+'</b>':'';
    if(history && history.focus===selected && pick && (history.loss || history.peak))
      who='<button type="button" data-fv="period">'+who+'<span>'+openingLabel+'</span></button>';
    h+='</div><div class="fv-line fv-pick'+(move || pick?'':' fv-tip')+'">'+(pick?who+
      (current(selected)?button('out','편성에서 빼기'):'<span>'+(team.length===5?'교체할 자리 선택':'자리를 골라 주세요')+'</span>'):
      move?(repeat?'<button type="button" data-fv="repeat"><b>'+change+'</b><span>'+(back || '지난')+' 지휘로 재대결 〉</span></button>':
        '<span>'+change+'</span>')+button('restore','이전 배치',false,writing):
      back?'<span>'+back+' · '+last.focus+'대를 눌러 옮기세요.</span>'+button('restore','직전 배치',false,writing):
      '<span>맹주를 끌거나, 맹주와 옮길 칸을 차례로 누르세요.</span>')+'</div>';
    var d=drills[drill], pinned=rematch && rematch.practice;
    h+='<div class="fv-drills"><b>연습 상대</b><small>5 대 5 승리 '+cleared.filter(Boolean).length+' / 3</small><div>'+
      drills.map(function(r,i){
        return '<button data-drill="'+i+'" aria-pressed="'+activeDrill(i)+'">'+r.name+(cleared[i]?' ✓':'')+'</button>';
      }).join('')+(trial?'':'<button data-drill="-1" aria-pressed="'+activeDrill(-1)+'">내 진형</button>');
    if(d)h+='<button class="fv-tactical" data-fv="tactics" aria-pressed="'+tactical+'">'+
      '<b>지휘 '+(tactical?'켬':'끔')+'</b><span>'+plans[d.plan]+'</span></button>';
    var tip=d?d.hint+'<br>상대 지휘를 켜면 4초부터 20초마다 '+plans[d.plan]+'해요.':
      pinned?'같은 상대는 첫 판의 배치와 작전을 유지해요. 새 연습은 지금 배치로 시작해요.':
      '내 진형과 마주 보고 겨뤄요. 결과에서 진형을 고치면 같은 상대와 다시 겨룰 수 있어요.';
    h+='</div><p>'+tip+'</p></div>';
    if(!trial){
      h+='<div class="fv-drills"><b>등록전 작전</b><small>상대가 내 진형에 도전할 때</small><div>'+
        [1,2,3,4].map(function(i){return '<button data-plan="'+i+'" aria-pressed="'+(plan()===i)+'">'+plans[i]+'</button>';}).join('')+
        '</div><p>'+(plan()===1?'첫 한 방을 줄여요. 10초마다 다시 준비해요.':'4초부터 20초마다 '+plans[plan()]+'해요. 그사이에는 자동으로 막아요.')+'</p></div>';
    }
    h+='<div class="fv-rule">'+(trial?'마지막 물결을 마치고 다음 대로 넘어가면 최종 맹주가 남아요.':'한 대에 한 명씩, 최대 다섯 명까지 출전해요. 편성은 바로 저장돼요.')+'</div>';
    h+=rules()+'<div class="fv-list">';
    book.slice(0,show).forEach(function(m){
      var row=D.hallChampRow('fv',m.c), pos=current(m.g);
      h+='<button data-gen="'+m.g+'" aria-pressed="'+(selected===m.g)+'">'+face(m,2)+
        '<span><b>'+U.esc(label(m))+'</b><small>'+U.esc(D.CLASSES[row.cls].name)+' · '+D.lvText(row.L)+(m.old?' · 옛 기록':'')+'</small></span>'+
        '<em>'+(pos?ranks[Math.floor(pos.p/5)]:'대기')+'</em></button>';
    });
    return h+'</div>'+(show<book.length?button('more','이전 맹주 더 보기'):'')+
      (book.some(function(m){return m.old;})?'<p class="fv-rule">옛 기록은 당시 신원이 확인된 맹주를 병과 기본 능력으로 복원했어요.</p>':'');
  }
  var rivals=[];
  function opponents() {
    var h='<div class="fv-line"><b>전당에 등록한 진형</b>'+button('refresh',progress?'확인 중':'새로고침',false,progress)+'</div>';
    h+='<p class="fv-rule">등록전에서는 상대가 정한 작전을 보고 맞서세요. 실시간은 상대가 수락하면 서로의 현재 편성으로 싸워요. 접속 중인 상대에게 신청해 보세요.</p>';
    rivals=list.filter(function(r){return r.id!==D.hallMe();}).sort(function(a,b){
      return Math.abs(team.length-a.team.length)-Math.abs(team.length-b.team.length);
    });
    if(!rivals.length) h+='<div class="fv-blank">'+(progress?'진형을 찾고 있어요.':!N.ready()?'온라인 연결 뒤에 상대를 찾을 수 있어요.':'아직 다른 진형이 보이지 않아요.')+'</div>';
    rivals.slice(0,show).forEach(function(r,i){
      var here=D.liveOnline(r.id)||(D.Online&&D.Online.onlineSet&&D.Online.onlineSet().ids[r.id]);
      h+='<article><div class="fv-line"><b>'+U.esc(r.name)+'</b><strong>'+(here?'접속 중 · ':'')+r.team.length+'명</strong></div><div class="fv-plan">등록전 · '+plans[r.plan]+(r.plan>1?' (4초부터 20초마다)':'')+'</div><div class="fv-mini">'+mini(r.team)+'</div>'+
        '<div>'+button('live-'+i,'실시간 신청',false,trial||!team.length||!D.liveReady())+
        button('vs-'+i,team.length+' 대 '+r.team.length+' 도전',true,trial||!team.length)+'</div></article>';
    });
    if (show<rivals.length) h+=button('more','더 보기');
    return h;
  }
  function draw(top) {
    cancelDrag();
    if (!box.isConnected) return;
    var scroll=body.scrollTop, placing=tab==='place', row=mine(), registered=same(row);
    box.querySelector('.sr-head span').textContent=trial?'연습용':registered?'등록됨':row?'공개 진형과 다름':'미등록';
    box.querySelectorAll('nav button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.fv===tab);});
    body.innerHTML=placing?grid():opponents(); U.hydrate(body);
    var nothing=trial||!team.length, retry=placing && rematch;
    var hint=message || (!placing && (trial||!team.length)?'내 진형에 실제 맹주를 배치한 뒤 도전해 주세요.':trial?'체험 진형은 공개할 수 없어요.':!N.ready()?'기기에 저장돼요. 온라인에서 등록할 수 있어요.':
      !team.length?'출전할 맹주를 골라 주세요.':registered?'다른 사람도 이 진형에 도전할 수 있어요.':'등록하면 맹주의 모습과 장비, 능력, 배치와 작전을 공개해요.');
    if(lastDrill && placing)hint=drills[drill].name+' · 연습전에서 지난 판과 비교해 보세요.';
    if(retry)hint=retry.practice?'같은 상대 · 첫 배치와 '+plans[retry.plan]+' 유지':retry.foe+' · '+plans[retry.plan]+' 상대 재도전';
    if(placing && !selected && D.fiveShift(lastMatch(),moves()))
      hint='재대결을 누르면 '+(restored() || '지난')+' 지휘를 써요.';
    var last=placing && selected && lastMatch();
    if(last && current(selected)){
      hint=selected+'대 선택 · 칸을 누르거나 다른 맹주를 끌어 보세요.';
      if(selected===last.shift)hint='첫 탈락 '+selected+'대 · 빈칸으로 옮겨 지난 지휘로 겨뤄 보세요.';
      var diff=last.exits && selected===last.focus && D.fiveMoves(last,team);
      if(diff && !diff.length)
        hint=(restored() || '첫 탈락')+' '+selected+'대 · 빈칸으로 옮기거나 동료와 맞바꿔 보세요.';
    }
    foot.innerHTML='<small role="status">'+U.esc(hint)+'</small><div>'+
      button('test',trial?team.length+' 대 '+team.length+' 체험전':retry && retry.practice?'새 연습':'연습전',trial,!team.length)+
      (retry?button('retry',retry.practice?'같은 상대':'다시 도전',true,!team.length):'')+
      (row?button('remove','등록 해제',false,progress):'')+
      (!trial?button('publish',registered?'등록됨':row?'다시 등록':'전당 등록',!retry,progress||registered||nothing||!N.ready()):'')+'</div>';
    body.scrollTop=top?0:scroll;
  }
  function online(action) {
    if (progress || !N.ready()) return;
    progress=true; message=''; draw();
    var read=action==='refresh'; writing=!read;
    (read?N.refresh():N.publish(action==='remove'?[]:team,plan())).then(function() {
      if (s!==D.G.save) return;
      loaded=true; list=N.rows();
      if (!read) {
        message=action==='remove'?'전당에서 내 진형을 내렸어요.':'전당에 진형을 등록했어요.';
        if(action==='publish'){tab='find';show=12;}
      }
    },function(){
      message=read?'등록 명단을 새로 읽지 못했어요.':'등록 변경을 확인하지 못했어요. 새로고침해 주세요.';
    }).then(function(){progress=writing=false;draw(!read);});
  }
  function applyPlaces(places,top,focus){
    keep(places.map(function(m){return {g:m.g,p:m.p,c:current(m.g).c};}).sort(function(a,b){return a.p-b.p;}),top,focus);
  }
  function edit(match,last,places){
    if(s!==D.G.save || !box.isConnected)return;
    rematch=match; tab='place'; message='';
    if(match)lastDrill=null;

    if(places && !writing && D.fiveMoves({places:places},team)){
      last.reselect=!!last.lineup.base;
      return applyPlaces(places,true,last.reselect?last.lineup.base.focus:0);
    }
    var target=last && (last.focus || last.shift);
    selected=current(target)?target:0;
    draw(true);
  }
  function fight(foe,opt){
    if(opt.repeat && opt.last && opt.last.reselect){
      opt.restored=opt.last.lineup.from;
      opt.last=opt.last.lineup.base;
    }
    D.fiveField(team,foe,opt);
  }
  function practice(repeat){
    var i=drill, d=drills[i], n=team.length;

    if(!d)return challenge({team:mirrored(),foe:'맞은편 진형',plan:plan(),practice:true});
    if(!opponentsByDrill[i])opponentsByDrill[i]=sample(d);
    fight(opponentsByDrill[i].slice(0,n),{foe:d.name,practice:true,plan:drillPlan(d),seed:d.seed,last:lastDrill,repeat:repeat,
      remember:function(last){lastDrill=last;draw();},edit:function(last,seed,places){edit(null,last,places);},
      onWin:function(){
        if(n!==5)return;
        cleared[i]=true;
        var next=drills.findIndex(function(_,j){return !cleared[j];});
        if(next>=0)return function(){lastDrill=null;drill=next;draw();practice();};
      }});
  }
  function challenge(match,repeat){
    fight(match.team,{foe:match.foe,practice:!!match.practice,seed:match.seed,plan:match.plan,last:match.last,repeat:repeat,
      remember:function(last){match.last=last;if(rematch===match)draw();},edit:function(last,seed,places){match.seed=seed;edit(match,last,places);}});
  }
  box.addEventListener('click',function(e) {
    if(drag || (skipClick && e.detail && e.target.closest('[data-slot]')))return;
    var b=e.target.closest('button'); if (!b || b.disabled || s!==D.G.save) return;
    if (writing && (b.dataset.slot!=null || b.dataset.fv==='out'||layouts[b.dataset.fv])) return;
    if (b.dataset.slot!=null) return place(+b.dataset.slot);
    if (b.dataset.gen!=null) { selected=selected===+b.dataset.gen?0:+b.dataset.gen; draw(); body.scrollTop=0; return; }
    if(b.dataset.plan!=null && !trial && !writing){choice=+b.dataset.plan;message='';draw();return;}
    if(b.dataset.drill!=null){
      if(activeDrill(+b.dataset.drill))return;
      drill=+b.dataset.drill;lastDrill=null;rematch=null;selected=0;draw();return;
    }
    var k=b.dataset.fv; if (!k) return;
    if(k==='period'){
      var last=lastMatch(), map=body.querySelector('.fv-history');
      if(!map || !last || selected!==last.focus)return;
      var start=!map.querySelector('.fv-start');
      map.innerHTML=scout(last,start?selected:0);
      b.querySelector('span').textContent=!start?openingLabel:last.peak?last.peak.sec+'초 지휘 뒤 보기':'탈락 직전 보기';
      return;
    }
    if(k===tab)return;
    if(k==='place'||k==='find'){tab=k;lastDrill=null;rematch=null;show=12;selected=0;draw(true);if(k==='find'&&!loaded)online('refresh');return;}
    if(k==='tactics'){
      tactical=!tactical;cleared=wins[+tactical];lastDrill=null;rematch=null;selected=0;draw();return;
    }

    if(k==='mirror' && !writing){
      return keep(team.map(function(m){return {g:m.g,p:D.fiveFlipSlot(m.p),c:m.c};}));
    }
    if(k==='restore' && !writing){
      var prev=latest();
      if(moves().length)return applyPlaces(lastMatch().places);
      if(prev && prev.reselect && D.fiveMoves(prev,team)){prev.reselect=false;return applyPlaces(prev.places);}
    }
    if(k==='more'){show+=12;draw();return;}
    if(layouts[k]){
      var members=team.map(function(m){return record(m.g);});
      book.forEach(function(m){if(members.length<5&&!current(m.g))members.push(m);});
      members.sort(function(a,b){return priority(a)-priority(b)||b.c.r1-a.c.r1||a.g-b.g;});
      keep(members.map(function(m,i){return {g:m.g,c:m.c,p:layouts[k][i]};}));return;
    }
    if(k==='out')return keep(team.filter(function(m){return m.g!==selected;}));
    if(k==='refresh'||k==='publish'||k==='remove')return online(k);
    if(!team.length || D.liveNet.busy())return;
    var why=D.arenaCan();if(why){U.toast(why);return;}
    if(k==='repeat' && !writing && D.fiveShift(lastMatch(),moves()))return rematch?challenge(rematch,true):practice(true);
    if(k==='test'){rematch=null;selected=0;draw();practice();return;}
    if(k==='retry' && rematch)return challenge(rematch);
    var r=rivals[+k.split('-')[1]];
    if(!r||trial)return;
    if(k.startsWith('live-')) D.fiveLive.ask(r,team);
    if(k.startsWith('vs-')) challenge({team:r.team,foe:r.name,plan:r.plan});
  });
  box.onclose=function(){cancelDrag();D.hallRedraw();};
  draw(); if(N.ready()) { D.liveListen(); online('refresh'); }
  return box;
}
D.fiveHall={open:open,entry:entry};
})(DS);

;document.getElementById('firstLight').parts++;
