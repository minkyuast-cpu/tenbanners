// 작은 간판은 한 번만 그린다. 두 곳에서 같은 그림을 써서 아래 줄에서도 가게를 바로 찾게 한다.
(function () {
'use strict';
if (typeof document === 'undefined' || document.getElementById('town-paint')) return;
var c = document.createElement('canvas'), g = c.getContext('2d');
var ink='#151526', ice='#f2fffb', light='#fff4b0', gold='#edab47', red='#ed4e51';
function rect(x,y,w,h,a) { g.fillStyle=a; g.fillRect(x,y,w,h); }
function dot(x,y,r,a) { g.fillStyle=a; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill(); }
function poly(a,p) {
  g.fillStyle=a; g.beginPath();
  for(var j=0;j<p.length;j+=2) g.lineTo(p[j],p[j+1]);
  g.closePath(); g.fill();
}
function grad(y,h,colors) {
  var a=g.createLinearGradient(0,y,0,y+h);
  colors.forEach(function(col,i){a.addColorStop(i/(colors.length-1),col);}); return a;
}
function spark(x,y) { rect(x-1,y-3,2,6,light); rect(x-3,y-1,6,2,light); rect(x-1,y-1,2,2,ice); }
function goldBar(x,y,w,h) { rect(x,y,w,h,grad(y,h,[light,gold,'#97412b'])); }
function gem(x,y,a) {
  poly(ice,[x-4,y-1,x-2,y-4,x+2,y-4,x+4,y-1,x,y+4]);
  poly(a,[x-3,y-1,x+3,y-1,x,y+4]); rect(x,y-3,2,2,a);
}
function crest(x,y) {
  poly(light,[x,y-6,x+2,y-2,x+6,y-2,x+3,y+1,x+4,y+5,x,y+3,x-4,y+5,x-3,y+1,x-6,y-2,x-2,y-2]);
  poly(gold,[x,y,x+6,y-2,x+3,y+1,x+4,y+5]);
}
function house(church) {
  rect(5,17,26,14,ink); rect(6,18,24,12,'#c79262');
  rect(8,19,20,10,'#ffe2a9'); rect(15,22,6,9,'#663639');
  [9,23].forEach(function(x){rect(x,22,4,5,ink);rect(x+1,23,2,3,light);});
  rect(13,30,10,2,light);
  if (!church) rect(24,6,4,9,'#dc975a');
  poly(ink,[1,20,18,4,35,20]);
  poly(grad(6,13,church?['#e0b2ff','#946adb','#413b87']:['#ffe394','#f56540','#9e3241']),[2,18,18,5,34,18]);
  for(var j=0;j<3;j++) rect(13-j*4,10+3*j,10+8*j,1,'#43183966');
  if (church) {
    rect(12,11,12,19,'#fbedcb');rect(21,11,3,19,'#d5a879');
    poly('#8e69d6',[9,13,18,4,27,13]); rect(17,0,2,8,light);rect(14,2,8,2,light);
    dot(18,17,3,ink);dot(18,17,2,'#66f0ed');dot(18,25,3,ink);rect(15,25,6,5,ink);
  } else { dot(18,14,4,ink);dot(18,14,3,light); rect(17,10,1,8,'#92503a'); rect(14,14,8,1,'#92503a'); }
}
function draw(k) {
  if((k==='blades'||k==='forge'||k==='item') && DS.streetArt) return 'url('+DS.streetArt(k,0).toDataURL()+')';
  c.width=c.height=36;
  var steel=grad(10,19,[ice,'#aac7df','#55739c','#273650','#d2e5f9']);
  if(k==='forge') {
    poly(grad(6,19,['#ef3733','#ff9a2d',light]),[6,24,3,13,9,17,11,7,15,14,21,2,23,16,30,11,28,25]);
    poly(steel,[2,17,32,17,30,23,25,24,24,27,29,29,29,32,9,32,9,29,14,27,13,24,7,22]);
    rect(2,17,30,2,ice);rect(10,30,18,1,'#94adcb');
    g.save();g.translate(17,8);g.rotate(.49);rect(0,-2,15,3,gold);rect(-6,-4,9,10,ink);rect(-5,-3,7,8,'#859bbd');rect(-5,-3,3,8,ice);g.restore();spark(9,14);
  } else if(k==='merc') {
    poly(red,[17,10,13,5,7,6,2,12,3,5,10,1,20,3,25,11]);
    rect(7,3,8,2,'#ffac7c');dot(18,19,13,steel);
    rect(6,17,24,12,steel);rect(13,17,18,10,ink);rect(13,15,18,2,light);
    poly(steel,[17,22,32,19,29,30,21,33,16,30]);
    [19,23,27].forEach(function(x){rect(x,23,2,6,ink);});
    goldBar(8,12,4,18);dot(10,19,4,gold);dot(10,19,2,red);rect(13,9,5,2,ice);
  } else if(k==='item') {
    dot(18,22,12,'#98f0e8');rect(12,6,12,12,'#b7faff');dot(18,22,10,'#426397');
    poly(grad(16,16,['#ffb6b2','#ff406d','#931546']),[8,21,12,18,19,19,26,16,28,24,24,30,18,32,11,29]);
    rect(14,2,8,7,'#b76031');goldBar(11,6,14,4);goldBar(14,2,8,2);
    rect(11,16,3,8,ice);rect(13,15,3,2,ice);dot(21,26,2,'#ff93ae');spark(27,12);
  } else if(k==='church'||k==='more') house(k==='church');
  else if(k==='blades') {
    poly(steel,[2,30,10,24,25,24,34,31,30,33,5,33]);rect(16,5,4,23,'#9776ff');
    rect(15,12,3,16,ice);rect(18,12,3,15,'#8ca1cf'); goldBar(8,10,20,4);dot(18,4,3,gold);gem(18,12,'#7655ed');spark(22,20);
  } else if(k==='skills') {
    // 연습 결투에서 맞서는 두 칼. 두 칼의 빛깔을 달리한다.
    for(var j=0;j<2;j++){
      g.save(); if(j){g.translate(36,0);g.scale(-1,1);}
      poly(ink,[2,2,11,5,27,22,22,27,5,11]);
      poly(j?steel:'#57c9eb',[4,4,10,6,26,23,23,26,6,10]);
      poly(ice,[4,4,10,6,26,23,24,24]);poly('#db8545',[23,26,26,23,33,30,30,33]);
      poly(light,[18,28,28,18,30,20,20,30]);gem(25,25,j?red:'#00bcd4');g.restore();
    }
    spark(18,9);
  } else if(k==='wed') {
    [12,24].forEach(function(x){dot(x,21,10,grad(11,20,[light,gold,'#ae5122',light]));dot(x,21,7,'#422436');});
    poly(red,[18,17,9,9,10,5,15,4,18,7,21,4,26,5,27,9]);rect(12,6,3,2,'#ffd9bc');spark(27,14);
  } else if(k==='wk') {
    poly(red,[3,3,13,3,24,18,15,21]);poly('#599cf8',[22,3,33,3,21,20,12,20]);
    dot(18,22,12,grad(10,24,[light,gold,'#be5420']));dot(18,22,9,'#843a2d');dot(18,22,8,'#cc6329');crest(18,22);spark(10,14);
  } else if(k==='mus') {
    rect(5,12,26,18,'#312c46');
    [6,13,20,27].forEach(function(x){rect(x,13,4,16,'#b79069');rect(x,13,2,16,ice);goldBar(x-1,13,6,3);});
    poly(light,[1,12,18,2,35,12]);poly('#b1583f',[6,11,18,5,30,11]);goldBar(3,28,30,4);rect(2,12,32,2,ice);
  } else if(k==='dxh') {
    rect(2,9,32,21,'#3b87ce');rect(17,10,3,24,red);
    for(var i=0;i<2;i++){g.save();if(i){g.translate(36,0);g.scale(-1,1);}
      poly(grad(6,22,[ice,'#fbe8ae','#be8c58']),[4,6,13,6,18,9,18,29,12,26,4,26]);rect(6,10,8,2,'#aa6049');rect(6,15,9,1,'#935645');rect(6,19,6,1,'#935645');g.restore();}
    rect(17,9,2,20,'#ad6b44');spark(25,8);
  } else if(k==='hall') {
    [9,27].forEach(function(x){dot(x,13,7,gold);dot(x,13,5,'#4f3143');});
    goldBar(15,20,6,10);goldBar(8,28,20,4);
    poly(grad(6,18,[light,gold,'#ac4f22',gold]),[7,6,29,6,26,18,18,25,10,18]);
    goldBar(6,4,24,3);gem(18,14,'#05a996');spark(10,10);
  } else if(k==='exp') {
    poly('#698bae',[1,31,11,17,16,22,23,12,34,31]);poly(ice,[13,25,23,12,29,23,23,20,20,23,18,21]);
    rect(9,3,2,27,gold);dot(10,4,2,light);
    poly(grad(5,13,['#ff9259',red,'#9e224d']),[11,5,19,4,30,7,25,11,29,17,17,15,11,16]);rect(12,6,6,1,light);
    gem(17,10,gold);
  }
  return 'url('+c.toDataURL()+')';
}
// 노을이 지는 전민동. 같은 지붕도 거리에 따라 다른 빛을 받는다.
function sunset(){
  c.width=240;c.height=40;
  rect(0,0,240,40,grad(0,37,['#2c385e','#b3677a','#ffa472','#412d47']));
  dot(139,19,9,'#ffdaa0');dot(139,19,7,light);
  var i;
  for(i=0;i<70;i++) rect(i*29%240,i*13%18,1,1,'#fff4e288');
  for(i=0;i<14;i++) rect(i*39%240,9+i*7%13,10+i%6,1,'#ffc28d99');
  for(i=0;i<240;i++)rect(i,Math.round(21+3*Math.sin(i/12)+2*Math.sin(i/4)),1,25,'#694764');
  for(i=0;i<25;i++){
    var x=i*11-3,y=26-i*17%8;
    rect(x,y,10,20,'#393454');poly('#482f4c',[x-2,y,x+5,y-7,x+12,y]);
    rect(x+2,y+2,2,3,'#ffbb76');rect(x+6,y+2,2,3,'#ffcd79');
  }
  for(i=0;i<14;i++){
    var a=i*20-10,b=36-i*5%9;
    rect(a,b,18,17,'#1d2238');poly('#24223d',[a-3,b,a+8,b-11,a+21,b]);
    poly('#c6745c',[a-3,b,a+8,b-11,a,b]);rect(a+12,b-8,3,7,'#27213b');
    rect(a+6,b-4,4,4,'#ed985f');rect(a+7,b-3,2,3,light);
  }
  return 'url('+c.toDataURL()+')';
}
var base='html body #app#app#app ', town=base+'.ov.twork ', dock=base+'#s-game #bot.dock .twt';
var css='', colors={forge:'#f47847',merc:'#70a3df',item:'#6dc39e',church:'#ac86ed',more:'#e5b25b',blades:'#54cea1',skills:'#66cde8',wed:'#ed7c94',wk:'#eea255',mus:'#d3ab72',dxh:'#70c6c8',hall:'#e4ac51',exp:'#ef7553'};
Object.keys(colors).forEach(function(k){
  css+=town+'.twrow[data-tw="'+k+'"],'+dock+'[data-twd="'+k+'"]{--town-art:'+draw(k)+';--tint:'+colors[k]+';--wash:'+colors[k]+'38}';
});
css+=town+'.sh{background:linear-gradient(90deg,#10131bd1,transparent 54%,#10142181),'+sunset()+' center/100% 100% no-repeat!important;image-rendering:pixelated}'+
  town+'.sheet{background:linear-gradient(155deg,#242638,#131721 57%,#191a29)!important}'+
  town+'.twgrid .twrow,'+dock+'{background:radial-gradient(ellipse at 0 50%,var(--wash),transparent 75%),linear-gradient(#303442,#1a1e29)!important;border-color:#575263!important}'+
  town+'.twgrid .twrow.hot,'+dock+'.hot{border-color:#e3bd7f!important}'+
  town+'.twrow .twic{background:radial-gradient(circle,var(--wash),#0c111c 78%)!important}'+
  town+'.twrow .twic:after{background:var(--tint)!important}'+
  town+'.twrow .twic svg,'+dock+' .sock svg{visibility:hidden}'+
  town+'.twrow .twic:before,'+dock+' .sock:before{content:"";position:absolute;inset:2px;background:var(--town-art) center/contain no-repeat;image-rendering:pixelated;filter:drop-shadow(0 1px 1px #080611);pointer-events:none}'+
  dock+' .sock{position:relative}'+dock+' .sock:before{inset:-1px}'+dock+'.hot .sock:before{inset:4px 0 -1px}'+
  town+'.twgrid .twrow .tx small{color:#c5cddd}'+
  '@media(max-width:359px){'+town+'.twgrid .twrow{padding-inline:6px;gap:5px}'+town+'.twgrid .twrow .tx b{font-size:13px}}';
css+=base+'.f26keep .to-park i{background:'+draw('blades')+' center/contain no-repeat}';
var style=document.createElement('style');style.id='town-paint';style.textContent=css;document.head.appendChild(style);
})();

// 해밀의 두 갈림길. 바닥과 풀 위에만 찍고, 인물과 간판은 이 위에 그린다.
(function () {
'use strict';
if (typeof document==='undefined'||!DS.View) return;
var V=DS.View.prototype, ambient=V.drawAmbient;
var cloth=[
  ['#872849','#dc4861','#ff9185','#ffc5ce'],
  ['#174957','#218878','#59d59d','#ffdb56'],
  ['#7f332b','#c95628','#ffa03c','#ffcc52'],
  ['#313f75','#4a75ae','#8fcfec','#f4ffff']
];
// 계절이 바뀔 때만 작은 그림 한 장을 갈아 끼운다. 밖으로 나가면 마을과 함께 버린다.
function courtyard(season) {
  var sheet=document.createElement('canvas'), p=cloth[season]||cloth[0], ink='#472c37', gold='#ffcc68', sun='#fff1ae';
  sheet.width=240; sheet.height=128;
  var g=sheet.getContext('2d');
  g.scale(2,2);
  function box(x,y,w,h,c) {g.fillStyle=c;g.fillRect(x,y,w,h);}
  function shape(c,v) {
    g.fillStyle=c; g.beginPath(); g.moveTo(v[0],v[1]);
    for (var j=2;j<v.length;j+=2) g.lineTo(v[j],v[j+1]);
    g.closePath(); g.fill();
  }
  function circle(r,c) {g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.fill();}
  // 길에 박힌 열 조각의 돌과 길잡이별
  g.save(); g.translate(16,16);
  circle(14,'#967443'); circle(13.4,'#ffe6a1'); circle(12.6,'#bea069'); circle(9,'#927047'); circle(8.3,'#ffe8a0'); circle(7.3,'#627462');
  for (var n=0;n<10;n++) {
    shape(n%2?'#ebcf8b':'#ffecb6',[-3,-12,3,-12,2,-9.5,-2,-9.5]);
    shape(n%2?'#ad7750':p[0],[-1,-11,0,-12,1,-11,0,-10]);
    g.rotate(Math.PI/5);
  }
  for (n=0;n<4;n++) {
    shape('#e3ac59',[0,-9,2,-2,0,0]); shape('#fff1b5',[0,-9,-2,-2,0,0]);
    shape('#ffdc85',[2,-2,5,-5,2.5,-1]); g.rotate(Math.PI/2);
  }
  circle(2.4,'#785337'); circle(1.7,p[1]); circle(.8,sun); g.restore();

  // 깃발의 끝만 바람을 따라 움직이고 기둥과 꽃은 제자리에 남긴다.
  function flag(frame) {
    var d=[0,1,0,-1][frame], f=[-1,0,1,0][frame];
    box(3,26,20,2,'#29213644'); box(6,27,11,2,'#21263555');
    box(9,4,3,21,ink); box(10,4,1,20,'#b4703e');
    box(8,3,5,2,ink); box(9,2,3,2,gold); box(10,1,1,2,sun);
    box(5,6,14,2,ink); box(6,6,12,1,gold); box(4,6,2,2,'#d18e40'); box(18,6,2,2,'#d18e40');
    shape(ink,[6,8,18,8,18+d,15,17+f,21,12+f,18,7+f,21,6+d,15]);
    shape(gold,[7,8,17,8,17+d,15,16+f,19,12+f,17,8+f,19,7+d,15]);
    shape(p[1],[8,8,16,8,16+d,15,15+f,17,12+f,16,9+f,17,8+d,15]);
    box(8,8,2,6,p[2]); box(15,8,1,6,p[0]);
    shape(sun,[12,9,13,11,15,12,13,13,12,15,11,13,9,12,11,11]);
    box(11.5,11.5,1,1,p[0]);
    box(7,23,8,4,'#5a3d40'); box(8,23,6,3,'#a46947'); box(7,23,8,1,gold);
    for(var j=0;j<6;j++){
      var x=6+(j*7)%12, y=25+(j*3)%4;
      box(x-2,y-1,4,2,'#22543b'); box(x-1,y-2,3,1,'#7fa74e');
      box(x-1,y-2,2,2,p[3]); box(x,y-2,1,1,sun);
    }
    if (season===3) { box(6,5,12,1,'#def5ff'); box(7,4,6,1,'white'); }
  }
  // 집 앞에 웅크린 고양이는 꼬리를 흔들다 가끔 눈을 감는다.
  function cat(frame) {
    var a='#c96c29', b='#ffaa4d', c='#fff0bf', y=[9,8,7,8][frame];
    box(2,12,16,2,'#27332466');
    box(1,y,2,12-y,ink); box(2,10,6,3,ink); box(2,y,1,11-y,b); box(3,11,5,1,a); box(1,y-1,2,1,c);
    box(5,6,10,7,ink); box(4,8,3,4,ink); box(5,8,6,4,a); box(6,7,5,3,b);
    box(7,7,1,2,a); box(9,7,1,2,a);
    box(10,3,2,2,ink); box(16,3,2,2,ink); box(10,4,8,6,ink); box(9,6,10,3,ink);
    box(11,4,1,1,b); box(16,4,1,1,b); box(11,5,6,4,b); box(10,6,8,3,b); box(13,5,2,2,a);
    box(11,8,6,2,c); box(12,10,4,2,c); box(13,8,2,1,'#965042');
    box(11,7,1,2,ink); box(16,7,1,2,ink);
    if (frame===3) {box(11,7,1,1,b);box(16,7,1,1,b);box(11,8,2,1,ink);box(15,8,2,1,ink);}
    box(9,11,3,1,c); box(15,11,2,1,c);
  }
  for (n=0;n<4;n++) {
    g.save(); g.translate(24*n,32); flag(n); g.restore();
    g.save(); g.translate(32+n*20,0); cat(n); g.restore();
  }
  return {season:season,sheet:sheet};
}
V.drawAmbient=function (g,dt) {
  var result=ambient.apply(this,arguments);
  if (!DS.G||this!==DS.G.view||!this.map||!this.sim||this.sim.mode!=='town'||this.sim.combat||DS.G.scn||!DS.G.zone||DS.G.zone.id!=='haemil') return result;
  var art=this._homeLight;
  if (!art||art.season!==this.map.season) art=this._homeLight=courtyard(this.map.season);
  var still=this.lite||this.calmN||this.lowFx||DS.fxFreeze||DS.fxLite()||DS.ART==='pixel', t=still?0:this.time;
  var flag=Math.floor(t*3)%4, cat=t%6>5.64?3:Math.round(1+Math.sin(t*2.8));
  g.save();
  try {
    g.globalAlpha=.68; g.drawImage(art.sheet,0,0,64,64,136,88,32,32);
    g.globalAlpha=.5; g.drawImage(art.sheet,0,0,64,64,140,188,24,24);
    g.globalAlpha=1;
    g.drawImage(art.sheet,48*flag,64,48,64,78,69,20,27);
    g.drawImage(art.sheet,48*((flag+1)%4),64,48,64,191,69,20,27);
    g.drawImage(art.sheet,64+40*cat,0,40,32,96,79,17,15);
  } finally {g.restore();}
  return result;
};
})();
