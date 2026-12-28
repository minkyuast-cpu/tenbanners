
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var id = 'sword.asura', sid = 'asura_dance', key = 'raid:sun1227';
var trueId = 'sword.trueasura', trueSid = 'asura_true', trueKey = 'raid:sun1227true';
var beats = [.32,.48,.61,.72,.81,1.30];


var skill = D.SKILLS[sid] = {
  name:'아수라파천무', ult:true, weaponUlt:true, mp:0, tick:40, cd:0, rng:[1,3], tg:'enemy', fx:'slash', ic:'asura',
  beats:beats, eff:beats.map(function (_,i) { return i===5 ? {t:'dmg',m:1.93,b:i} : {t:'dmg',m:.60,hitShare:.40,b:i}; }).concat([{t:'gauge',v:-25,b:5}]),
  desc:'세 칸 안의 적 하나를 다섯 번 벤다. 검을 모아 한 번에 내려찍고 적의 행동 게이지를 25 깎는다.'
};

var trueSkill = D.SKILLS[trueSid] = Object.assign({},skill,{
  name:'真아수라파천무',rng:skill.rng.slice(),beats:beats.slice(),
  eff:skill.eff.map(function(e){return Object.assign({},e,e.t==='dmg'?{afterDef:1.5}:{});}),
  desc:'세 칸 안의 적 하나를 다섯 번 베고 내려친다. 여섯 번 모두 아수라파천무 피해의 1.5배. 마지막 한 칼로 행동 게이지를 25 깎는다.'
});
var sword = {n:'아수라파천검',pow:1.4,crit:.12,spd:.08,bound:true,x:{nobrk:1,ult:sid},from:key,
  lore:'한빛탑 위로 검은 구름이 걷히자 칼 다섯 자루가 땅에 꽂혔다. 여섯 번째는 이미 내 손에 있었다.'};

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

R.spawn=function(d,t){
  var p=R.hazard(d,t),b=R.bossAt(d,t),best=Infinity,pos;
  for(var y=4;y<H;y++)for(var x=0;x<W;x++){
    var tile={x:x,y:y};
    if(p&&t<p.hit&&R.red(p,tile))continue;
    var score=Math.hypot(x-b.x,y-b.y-2);
    if(score<best){best=score;pos=tile;}
  }
  pos.tick=p?p.i-(t<p.hit?1:0):t<offset?-1:R.maxTick;
  return pos;
};
R.bounds=function(u,elapsed,combat){

  var i=Math.max(0,(u.tick==null?-1:u.tick)+1),events=[];
  while(cue(i)<=elapsed){
    var p=R.pattern(u.d,i++);if(elapsed<p.hit||p.hit>=length)break;
    u.tick=p.i;
    if(u.dead)continue;
    if(R.red(p,u)){
      var hurt=460+48*p.phase+(p.k===4?130:0);
      if(combat)hurt=combat.hurt(hurt,p);
      else u.hp=Math.max(0,u.hp-hurt);
      u.dead=+!u.hp;u.focus=0;
      if(u.dead)u.fell=p.hit;

      var dx=p.k===3?Math.sign(u.x-p.origin.x):0,dy=p.k===3?Math.sign(u.y-p.origin.y):1;
      if(!dx&&!dy)dy=1;
      var beforeX=u.x,beforeY=u.y,dist=u.dead?0:p.push;
      u.x=Math.max(0,Math.min(W-1,u.x+dx*dist));
      u.y=Math.max(4,Math.min(H-1,u.y+dy*dist));
      var pushed=Math.max(Math.abs(u.x-beforeX),Math.abs(u.y-beforeY));
      if(pushed&&combat)combat.sim.cutChannel(combat.me);
      events.push({i:p.i,hurt:hurt,push:pushed});
    }else if(u.dodge===p.i){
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

R.draw=function(rows,d){
  var a=R.contrib(rows,d);
  if(R.bossLife(d,a.sum)>0)return null;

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
R.cleared=function(rows){
  var days=Object.create(null);
  for(var i=0;i<rows.length;i++)days[rows[i].d]=1;
  var ds=Object.keys(days).map(Number).sort(function(a,b){return a-b;});
  for(i=0;i<ds.length;i++){var result=R.draw(rows,ds[i]);if(result){result.day=ds[i];return result;}}
  return null;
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
R.readFight=function(f){
  if(!f||!whole(f.t,R.length)||!whole(f.ap,10000)||!whole(f.uc,10000)||!whole(f.mp,100000000)||
     !whole(f.slot,20)||!whole(f.used,R.length)||!whole(f.pool,5000)||!Array.isArray(f.cd)||f.cd.length>20||
     !f.cd.every(function(x){return whole(x,600000);}))return null;
  return {t:f.t,ap:f.ap,uc:f.uc,mp:f.mp,slot:f.slot,used:f.used,pool:f.pool,cd:f.cd.slice(),casts:recent(f.casts,f.t)};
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
  Object.assign(monster,{id:'sun',name:drill?'어스름의 왕':'김썬규',boss:true,hp:body,mhp:body,atk:1,mag:1,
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
  var amplified=false,casts=old?old.casts:[];
  var pool=old?old.pool:st.power*6,events=[];
  me.busy=0;me.gauge=old?old.ap/100:60;me.uc=me.ult?(old?old.uc/100:D.ARENA.ult0):0;
  me.mp=old?Math.min(me.mmp,old.mp/100):me.mmp;
  me.hp=u.dead?0:Math.max(1,Math.round(u.hp/st.hp*me.mhp));
  if(old)ids.forEach(function(k,i){if(k&&old.cd[i])me.cd[k]=old.cd[i]/1000;});
  sim.drain();
  function keep(){
    return {t:time,casts:recent(casts,time),slot:slot,used:Math.max(0,used),ap:Math.round(me.gauge*100),mp:Math.max(0,Math.round(me.mp*100)),
      uc:Math.round((me.uc||0)*100),pool:Math.floor(pool),
      cd:ids.map(function(k){return Math.max(0,Math.round((me.cd[k]||0)*1000));})};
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
      amplified=counter;u.kind=counter?3:slot?2:1;u.focus=0;u.act=start+time;u.dmg=Math.min(R.maxHp(drill?null:u.d),u.dmg+dmg);pool-=power;
    }
  }
  function anchor(){
    if(boss.x===5&&boss.y===2&&me.x===5&&me.y===3)return;
    sim.unplace(me);sim.unplace(boss);
    boss.x=me.x=5;boss.y=2;me.y=3;sim.place(boss);sim.place(me);
  }
  function advance(t){
    t=Math.min(R.length-1,Math.floor(t));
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
    var radius=reach(a),far=!self&&!R.inRange(u,R.bossAt(u.d,t),radius);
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
var N = D.sunNet = {}, KEY = 'sun261227_2230', FIRST = D.sunRaid.first - D.sunRaid.lobby;
var DAY = D.sunRaid.day, clockGap = 0, checked = 0, clockJob = null, current = null, joining = false;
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
  if (!okId(id) || !s || s.key !== KEY || !whole(s.d, 0, 36500)) return null;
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
    var h = docData(doc), r = row(doc.id, h && h.lv && h.lv.sun, h);
    if (r && (!by[r.id] || by[r.id].at < r.at)) by[r.id] = r;
  });
  return Object.keys(by).sort().map(function (k) { return markFirst(by[k]); });
}
function query(db) { return db.collection('hall').where('lv.sun.key', '==', KEY); }
N.read = function () {
  var o = D.Online;
  if (!valid(o)) return Promise.reject(error('offline'));
  return N.clock().then(function () { return timeout(query(o.db).get({ source: 'server' })); }).then(function (s) {
    if (s.metadata && (s.metadata.fromCache || s.metadata.hasPendingWrites)) throw error('offline');
    return verifyFirst(rows(s));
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
      var old = h.lv && h.lv.sun;
      return Promise.resolve(fn(h, old && old.key === KEY ? old : null, peers ? rows({ docs: docs }) : null)).then(function (s) {
        if (!s) return true;
        if (!N.ready() || D.Online.uid !== owner.id || D.Online.db !== owner.db) throw error('account');
        var lv = Object.assign({}, h.lv || {}, { sun: s });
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
    var result = D.sunRaid.cleared(rows);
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

      if (special !== false && old.prize === saveKey && !old.claim &&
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
  Object.assign(s, R.spawn(s.d, t), { hp: R.stats(hero).hp, dead: 0, returned: t, retryAt: 0,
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
      s.dmg = Math.min(D.sunRaid.maxHp(s.d), p.dmg);
      s.act = p.act; if (whole(p.kind, 0, 3)) s.kind = p.kind;
    }
  }
  if (!s.dead && (p.dead || s.hp === 0)) {
    s.dead = 1; s.hp = 0;

    var R = D.sunRaid, round = R.schedule(FIRST + s.d * DAY), end = Math.min(N.now(), round.end);
    var hit = whole(p.fell, last, end - round.go) && R.hazard(s.d, p.fell);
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
    if (!whole(day, 0, 36500) || t < start || t >= D.sunRaid.schedule(start).end) throw error('day');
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
      var h = docData(doc), mine = h && h.lv && h.lv.sun;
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
  if (o) Object.keys(o).forEach(function (k) { if (k !== 'sun') patch['lv.' + k] = o[k]; });
  return patch;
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

var ground;
function terrace(g,c,t,calm){
  if(!ground){

    var rows=['fffhhffhhhhffhhff','ffFffFfffffFfffFf','ff.Ff..rrr..fF.ff','wf.f...rrr...f.fw',
      'wff....rrr....ffw','wff...ddddd...ffw','wf....ddddd....fw','w.f..ddddddd..f.w',
      'w.f..ddddddd..f.w','wf...ddddddd...fw','wf....ddddd....fw','wff...ddddd...ffw',
      'wff....rrr....ffw','wf.f...rrr...f.fw','wfFff..rrr..ffFfw','wwwfff=====fffwww','wwwwww=====wwwwww'];
    var cv=D.paintMap({rows:rows,theme:'highland',seed:39,pois:[],decor:[]},0);
    ground=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;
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
    g.fillStyle='#ff9934';g.beginPath();g.ellipse(x,y-c*.6,c*.11,c*(.22+pulse),.15,0,tau);g.fill();
    g.fillStyle='#fff4ac';g.beginPath();g.ellipse(x,y-c*.55,c*.063,c*.13,0,0,tau);g.fill();
  }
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
  g.globalAlpha=fire?.38+.33*fire:.47+.25*cast;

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
  for(y=4;y<14;y++)for(x=0;x<11;x++){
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
  var paintSkills=null,team=party();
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
    if(a.intro){A.intro(g,w,h,t,calm);return;}
    var warn=p&&a.time<p.hit,cast=warn?(a.time-p.at)/(p.hit-p.at):0;
    var fire=p&&!warn&&a.time-p.hit<480?1-(a.time-p.hit)/480:0;
    A.sky(g,w,top+3.5*c,sec);
    g.fillStyle='#0c1022';g.fillRect(0,top+3.5*c,w,h);
    g.save();g.translate(left,top);
    terrace(g,c,sec,calm);
    var boss=R.bossAt(u.d,a.battle?a.time:0),bossX=(boss.x+.5)*c,bossY=(boss.y+.64)*c;
    var mine=glide(u,true,a),radius=a.radius||R.stats(u.hero).radius;
    var still=calm||D.fxLite();
    var drum=!calm?boss.stride:0,leap=calm?0:boss.leap;

    if(a.battle&&(warn||fire||p&&p.k===4)){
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
    if(a.drill)shadowKing(g,0,lift,c,cast,a.hit,sec);
    else A.boss(g,0,lift,4*heroSize,sec,{phase:p?p.phase:1,cast:cast,calm:calm,hit:a.hit,dead:a.fade});
    g.restore();
    var skillNames=Object.create(null),names=[];
    if(a.battle){
      skillNames=team.paint(g,c,a.time,{x:boss.x,y:boss.y-1.35},calm,warn);
      bolt(g,c,bossX,bossY-c*1.4+lift,a.bolt,calm);
      if(a.fight){
        if(!paintSkills)paintSkills=effects(a.fight);
        paintSkills(g,c,a.time,calm,mine,{x:boss.x,y:boss.y-1.35},warn);
      }
      if(warn||fire)danger(g,p,c,cast,fire,still);
      if(fire&&!calm)wrath(g,p,c,fire,t);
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
      if(!own&&!v.dead)names.push({hero:v.hero,x:x,y:y-r-c*lift,fx:fx});
      g.restore();
    }

    var cells=Object.create(null);
    a.peers.forEach(function(v){
      var k=v.y*11+v.x,dt=a.now-(v.shown||v.act);
      if(a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX+(v.x-5)*.18*c,bossY-c*1.72,c,v,dt,false);
      if(v.x===u.x&&v.y===u.y){glide(v,false,a);return;}
      if(!cells[k]||cells[k].dead||skillNames[v.id])cells[k]=v;
    });
    Object.keys(cells).forEach(function(k){player(cells[k],false);});
    tags(g,c,names,mine);
    var dt=a.now-u.shown;
    if(a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX,bossY-c*1.72,c,u,dt,true);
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
    }
    if(a.note&&a.note.until>a.now){
      label(g,a.note.msg,Math.max(c*3,Math.min(c*8,bossX)),Math.max(c*(warn?1.75:.65),bossY-c*4.03),16,a.note.color,6*c);
    }
    g.restore();
  }
  return {paint:paint,point:point,receive:team.receive};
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
    label(g,'한 자루',0,9,24,'#ffda8b',90);
    g.beginPath();g.moveTo(-25,-235);g.lineTo(0,-181);g.lineTo(25,-235);g.closePath();
    g.fillStyle='#ffde76';g.fill();g.strokeStyle='#4f2019';g.stroke();g.restore();
    if(v<1)requestAnimationFrame(spin);else done();
  }
  requestAnimationFrame(spin);
};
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
  return victory?'토벌 성공':s.mode==='early'?(N.now()<R.midnight?'12월 27일':'오늘')+' 밤 10시':s.mode==='hall'?'대기실 열림':s.mode==='over'?'내일 밤 10시':'전투 중';
}
R.entry=function(){
  return '<button class="sr-entry" data-sunentry><b>김썬규 레이드</b><span>'+when(R.schedule(N.now()))+'  〉</span></button>';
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
  el.querySelector('.title-top').appendChild(b);face(b.firstChild);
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
  var my=N.ready()?D.Online.uid:'',won=!!(a.winner&&a.winner.id===my);
  var me=a.list.find(function(r){return r.id===my;});
  var list=a.list.slice().sort(function(a,b){return b.dmg-a.dmg;});
  var o=pop('토벌 성공 · 아수라파천검',
    '<section class="sr-scroll">'+(a.winner?'<canvas class="sr-wheel" width="480" height="480"></canvas>':'')+
    '<p class="sr-winner">돌림판이 돌아갑니다</p><div class="sr-list">'+list.map(function(r){
      return '<div><b>'+(r.hero.own?'<small>'+esc(r.hero.own)+'의</small>':'')+esc(r.hero.name)+(r.id===my?' (나)':'')+'</b><span>'+fmt(r.dmg)+'</span><span>'+(100*r.dmg/a.sum).toFixed(2)+'%</span></div>';
    }).join('')+'</div></section><footer><small></small><button class="btn gold wide" data-claim disabled>추첨 중</button></footer>');
  var btn=o.querySelector('[data-claim]'),note=o.querySelector('footer small');
  function reveal(){
    var label=o.querySelector('.sr-winner');
    label.textContent=a.winner?'당첨  ·  '+who(a.winner)+(won?' (나)':''):'참가자 전원에게 검이 도착했어요.';
    if(a.winner){
      var extra=document.createElement('button');
      extra.className='btn wide sr-trophy';
      extra.innerHTML=D.iconHtml('gear',prize.trueId,{size:36})+' '+prize.info(G.save,true).name+' · 기술 보기 〉';
      extra.onclick=function(){prize.preview(true);};
      label.appendChild(extra);
    }
    if(a.unconfirmed){label.textContent='당첨 기록을 확인할 수 없어요.';note.textContent='잠시 뒤 다시 확인해 주세요.';btn.textContent='닫기';btn.disabled=false;btn.onclick=function(){o.close();};return;}
    var repair=won&&me&&me.settled===1&&me.paid;
    var receive=me&&active()&&!prize.owns(G.save,true)&&(repair||!prize.has(G.save)&&!prize.has(G.save,true));
    note.textContent=!me?'이번 토벌의 참가 기록이 없어요.':!active()?'이어하기 후 전당에서 검을 받으세요.':
      !receive?'이미 받은 보상이에요.':won?'당첨자는 真아수라파천검 한 자루를 받아요.':'참가 보상으로 아수라파천검 한 자루를 받아요.';
    btn.disabled=false;btn.textContent=receive?(won?'真아수라파천검 받기':'아수라파천검 받기'):'닫기';
    btn.onclick=function(){
      if(!receive){o.close();return;}
      if(pending||!active()||!N.ready()||D.Online.uid!==my)return;
      var save=G.save;
      if(!save.sunClaimKey)save.sunClaimKey=Date.now().toString(36)+Math.random().toString(36).slice(2);
      if(!U.persist()){note.textContent='저장 공간을 먼저 확인하세요.';return;}
      pending=true;btn.disabled=true;
      function fail(){
        pending=false;btn.disabled=false;note.textContent='계정과 처음 받던 저장에서 다시 확인해 주세요.';
      }
      N.claim(a.day,save.sunClaimKey,won).then(function(ok){
        if(!ok||!active()||G.save!==save||D.Online.uid!==my)return fail();
        if(repair){
          if(!replacePrize(save))return fail();
          pending=false;o.close();return;
        }
        if(!prize.has(save,won)&&!prize.grant(save,won))return fail();
        if(!U.persist())return fail();
        pending=false;receive=false;btn.disabled=false;btn.textContent='닫기';
        note.textContent=won?'真아수라파천검 한 자루를 가방에 넣었어요.':'아수라파천검 한 자루를 가방에 넣었어요.';
        U.toast(note.textContent);
      }).catch(fail);
    };
  }
  if(a.winner)R.wheel(o.querySelector('canvas'),a,reveal);else reveal();
}

function finish(a){
  var wait=a?later(a):0;
  if(a&&!wait)return result(a);
  var o=pop('토벌 기록','<p class="sr-details"></p><button class="btn wide" data-close>닫기</button>');
  var msg=o.querySelector('p'),due=N.now()+wait,timer;
  function check(){
    if(!o.isConnected)return;
    if(N.now()<due){msg.textContent='마지막 일격을 확인하고 있어요. '+clock(due-N.now());timer=setTimeout(check,400);return;}
    N.read().then(function(rows){
      if(!o.isConnected)return;
      var win=findResult(rows);
      if(win){o.close();result(win);}
      else msg.textContent='시간이 다 됐어요. 내일 밤 9시 30분에 다시 모여요.';
    }).catch(function(){msg.textContent='연결이 끊겼어요. 전당에서 결과를 다시 확인하세요.';});
  }
  o.onclose=function(){clearTimeout(timer);};check();
}
function enter(poster,s,rows,issue){
  var t=N.now()-s.go,room,lost;
  var pos=t<0?{x:1+Math.floor(Math.random()*9),y:5+Math.floor(Math.random()*7),tick:-1}:R.spawn(s.d,t);
  N.join(s.d,pos,function(arr){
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
function play(net,s,rows,drill){
  var o=pop(drill?'연습 · 어스름의 왕':'김썬규',
    '<div class="sr-life"><i></i><b></b></div><div class="sr-board"><canvas aria-label="바닥을 눌러 이동"></canvas></div>'+
    '<div class="sr-share" hidden></div><div class="sr-return" hidden><button class="btn gold wide" data-return disabled></button></div>'+
    '<div class="sr-talk"><div role="log"></div><form><input maxlength="44" placeholder="대기실에 한마디" aria-label="채팅" autocomplete="off"><button>전송</button><button type="button" data-warmup>연습</button></form></div>'+
    '<div class="sr-fight" hidden><div class="sr-alert"></div><div class="sr-hud"></div>'+
    '<div class="sr-keys"></div></div>',drill?'sr-room sr-drill':'sr-room');
  var $=function(q){return o.querySelector(q);},cv=$('canvas'),board=R.field(cv),chat=$('input'),log=$('[role=log]');
  var u=Object.assign({},drill?drill.me:net.me),st=R.stats(u.hero),seen=Object.create(null),sum=0,roster=[],note=null;
  var fight=R.combat(u,s.go,!!drill),me=fight.me,buttons=[],bars=[],reported=u.dmg;
  var queued=-1,thrust=null,flashes=Object.create(null),mode='',target=null,nextStep=0,lastChat=0,lastFrame=0,frame,timer,lastHit=0,ended=0,finalizing=false,win,offline=false;
  var counterTurn=-1,impact=null,wound=null;
  var maxHp=R.maxHp(drill?null:s.d),boltAt=0,retrying=false,myConfirmed=0,back=$('[data-return]');
  back.onclick=function(){
    var now=N.now();
    if(drill||retrying||!u.dead||!u.retryAt||now<R.returnAt(s.d,u.retryAt)||now>=s.end||ended||win)return;
    retrying=true;back.disabled=true;
    net.send({retry:true},true).then(function(ok){
      retrying=false;
      if(!o.isConnected||ended||win)return;
      offline=!ok;
      if(!ok||!net.me||net.me.dead)return;
      u=Object.assign({},net.me);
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
    var my=all.find(function(v){return v.id===u.id;});
    if(my)u.hero.own=my.hero.own;
    myConfirmed=my?my.dmg:0;
    if(my&&u.dead&&my.dead&&my.retryAt)u.retryAt=my.retryAt;
    var life=R.bossLife(s.d,sum);
    if(s.d===0&&!boltAt&&life>0&&life<maxHp-sum)boltAt=now;
    if(!life){win=findResult(arr);if(!ended)end(now);}
  }
  function sync(urgent,last){
    if(drill){sum=u.dmg;return;}
    var patch={x:u.x,y:u.y,hp:u.hp,dmg:u.dmg,tick:u.tick,kind:u.kind,act:u.act,dead:u.dead?1:0,
      fight:fight.pack(),busy:u.busy||0};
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
  function bossPoint(e){return board.point(e,R.bossAt(u.d,N.now()-s.go));}
  function order(i){
    if(ended||u.dead||mode!=='fight')return;
    var now=N.now(),t=now-s.go;
    if(!step(now,true)||ended||u.dead)return;
    if(!escaping(R.hazard(s.d,t),t))target=null;
    queued=counterTurn=-1;chase=false;
    if(!cast(i,t,now)){
      queued=i;chase=counterTurn<0&&!fight.state(i,t).self;
    }
    hud(t);
  }
  function approach(t,p){
    if(!chase||queued<0||!fight.state(queued,t).far)return null;
    var b=R.bossAt(u.d,t),x=Math.round(b.x),y=Math.round(b.y);
    var next={x:u.x+Math.sign(x-u.x),y:u.y+Math.sign(y-u.y)};
    if(p&&t<p.hit&&(R.red(p,u)||R.red(p,next)))return null;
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
  $('[data-warmup]').onclick=function(){if(!drill&&mode==='hall')practice(o,u.hero);};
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
    return !!(p&&t<p.hit&&!u.focus&&(u.dodge===p.i||target&&R.red(p,u)&&!R.red(p,target)));
  }
  function cast(i,t,now){
    var p=R.hazard(s.d,t);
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
    var t=now-s.go,p=R.hazard(s.d,t),next=now<s.start?'hall':t<0?'intro':'fight';
    if(next!==mode){
      mode=next;target=null;
      if(mode!=='hall')chat.blur();
      $('.sr-talk').hidden=mode!=='hall';$('.sr-fight').hidden=mode!=='fight';
      $('.sr-life').hidden=mode==='intro';
      text('header b',drill?'연습 · 어스름의 왕':mode==='hall'?'한빛탑 대기실':mode==='intro'?'서막 · 검은 해':'고대신 김썬규');
      if(mode==='hall')log.scrollTop=log.scrollHeight;
    }
    var warn=p&&t<p.hit;
    if(!drill&&(!active()||!N.ready()||D.Online.uid!==u.id)){error({code:'account'});return;}
    if(!ended){
      var old=u.tick;
      if(!u.dead)R.bounds(u,Math.min(t,s.end-s.go-1),fight).forEach(function(ev){
        if(ev.i===counterTurn){
          if(!ev.evade)queued=-1;
          counterTurn=-1;
        }
        if(ev.evade)say('회피! 다음 타격 +55%','#74ffff');
        if(ev.push){
          if(chase){chase=false;queued=-1;}
          thrust={at:now,by:ev.push};target=null;nextStep=now+240;
        }
        if(ev.hurt!=null)wound={at:now,msg:(ev.push?ev.push+'칸 밀림  ':'')+(ev.hurt?'-'+fmt(Math.ceil(ev.hurt*me.mhp/st.hp)):'방어!')};
      });
      fight.advance(Math.min(t,s.end-s.go-1));
      if(u.dead&&!drill&&!u.retryAt){
        u.retryAt=(u.fell!=null?s.go+u.fell:now)+R.retryMs;
        target=null;queued=counterTurn=-1;
      }
      var changed=report(now);
      if(drill&&(now>=s.end||u.dead)){
        ended=now;target=null;
        keys.classList.remove('sun-skills');keys.innerHTML='<button data-retry>다시 연습</button><button data-close>돌아가기</button>';
        $('[data-retry]').onclick=function(){o.close();practice(drill.parent,u.hero);};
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
        if(u.dead&&!u.sentDeath&&now>=(u.retrySend||0)){
          u.sentDeath=true;
          sync(true).then(function(ok){if(!ok&&u.dead){u.sentDeath=false;u.retrySend=N.now()+3000;}});
        }else if(!u.dead&&(moved||changed||old!==u.tick))sync(false);
      }
    }else if(!drill&&now-ended>=settle&&!finalizing){
      finalizing=true;o.close();finish(null);return;
    }
    var peers=roster.filter(function(v){return now-v.at<30000;});
    if(drill&&ended){
      text('header span','연습 끝');
      $('.sr-life i').style.width='0%';
      text('.sr-alert',u.dead?'쓰러졌어요 · 붉은 칸 밖을 눌러 피하세요':'연습 완료 · 실전에서는 동료와 함께 싸워요');
      text('.sr-hud','내 피해 '+fmt(u.dmg)+'  ·  기록과 보상 없음');
      $('.sr-alert').classList.remove('hot');
      return;
    }
    text('header span',ended?'집계 '+clock(settle-now+ended):mode==='hall'?'개전 '+clock(s.start-now):mode==='fight'?(!drill?(peers.length+1)+'명 · ':'')+clock(s.end-now):'');
    var life=R.bossLife(drill?null:s.d,sum);
    text('.sr-life b',mode==='hall'?'참가 '+(peers.length+1)+'명 · 밤 10시 시작':(drill?'어스름의 왕  ':'')+fmt(life)+' / '+fmt(maxHp));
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
      var danger=warn&&R.red(p,u),far=selected.far,evading=escaping(p,t)&&!danger;
      var hint=warn?(p.k===4?'불길이 뒤따라와요':p.k===5?'마나가 줄어요':p.k===2?'행동력이 줄어요':p.push?'두 칸 밀려요':'불길이 덮쳐요'):'';
      $('.sr-alert').classList.toggle('evade',!!(evading&&!u.dead&&!ended));
      $('.sr-alert').classList.toggle('hot',!!(danger&&!u.dead&&!ended));
      text('.sr-alert',ended?(win?'토벌 성공! 마지막 일격 확인 중':'시간 종료 · 피해 집계 중'):
        offline?'연결 확인 중 · 잠시 기다려 주세요':u.dead?(s.d===0?'기여 기록 유지 · 지금 다시 합류하세요':'대기실 · 전투를 지켜보며 기다려 주세요'):
        danger?'피하세요!  '+hint:
        aim?buttons[aim.slot].title+(aim.on?' · 놓으면 실행':aim.self?' · 나에게 끌기':' · 보스에게 끌기'):
        chase&&far?(warn&&!approach(t,p)?'추격 대기 · 바닥을 눌러 이동':'사거리까지 접근 중 · 바닥을 누르면 취소'):
        evading?(far?'반격하려면 금빛 원 안으로 이동하세요':counterTurn>=0?'반격 예약 · 다시 누르면 취소':'지금 공격을 고르면 회피 후 반격'):
        warn?(p.k===4?'잠시 뒤 이 길에 불이 나요':far?'안전 · 금빛 원 안에서 공격하세요':'안전 · 지금 공격하세요'):
        p&&p.k===4?'보스가 건너뛰어요 · 두 길에서 나오세요':
        target&&me.gauge<fight.stepCost()?'행동력이 차면 계속 이동해요':far?'금빛 원 안으로 이동하세요':u.focus?'반격 준비 · 다음 타격 +55%':
        queued>=0?buttons[queued].title+' 예약 · 다시 누르면 취소':drill&&t<2000?'바닥은 이동 · 보스는 공격 · 기술은 눌러 쓰거나 끌기':'붉은 칸을 벗어나 반격하세요');
      hud(t);
    }
    return {fight:fight,bolt:boltAt&&!ended?now-boltAt:null,drill:!!drill,thrust:thrust,time:mode==='intro'?now-s.start:t,now:now,u:u,peers:peers,radius:selected?selected.radius:st.radius,aim:aim,target:target||approach(t,p),p:p,hit:Math.max(0,1-(now-lastHit)/260),
      impact:impact,wound:wound,primed:counterTurn>=0,evading:evading,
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

;document.getElementById('firstLight').parts++;
