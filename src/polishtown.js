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
// 노을이 지는 해밀. 같은 지붕도 거리에 따라 다른 빛을 받는다.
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
var css='', colors={forge:'#f47847',merc:'#70a3df',item:'#6dc39e',church:'#ac86ed',more:'#e5b25b',blades:'#9287ff',skills:'#66cde8',wed:'#ed7c94',wk:'#eea255',mus:'#d3ab72',dxh:'#70c6c8',hall:'#e4ac51',exp:'#ef7553'};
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
var style=document.createElement('style');style.id='town-paint';style.textContent=css;document.head.appendChild(style);
})();
