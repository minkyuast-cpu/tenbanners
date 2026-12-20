// 첫 타의 방향과 자리에 맞춰 그림을 펼친다. 기술 표, 타격 시각, 다음 박자의 안무는 그대로 둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, tau = Math.PI * 2;
if (!X || !DS.View) return;
// 먹선과 속빛은 같은 길을 따라간다. 정지 그림의 선은 처음에만 읽고 각 박자에는 위치만 바꾼다.
var paths = {};
function ink(g, d, color, width, fill) {
  var p = paths[d] || (paths[d] = new Path2D(d));
  g.lineWidth = width + 1.55; g.strokeStyle = '#1a1835b8'; g.stroke(p);
  if (fill) { g.fillStyle = fill; g.fill(p); }
  g.lineWidth = width; g.strokeStyle = color; g.stroke(p);
  if (width > 1.5) { g.lineWidth = 0.62; g.strokeStyle = '#fffde8'; g.stroke(p); }
}
function pair(g, fn) {
  for (var i = -1; i <= 1; i += 2) { g.save(); g.scale(i,1); fn(i); g.restore(); }
}
function fan(g, n, a, fn) {
  for (var i = 0; i < n; i++) { g.save(); g.rotate(a + tau * i / n); fn(i); g.restore(); }
}
var list = {};
function seal(name, life, paint) { list[name] = { dur: life, paint: paint }; }
// 보병. 차례로 솟는 성가퀴, 두 쪽 나는 문, 서로 비껴 도는 칼날.
seal('bastion',1.26,function(g,t,s) {
  for (var i = -2; i <= 2; i++) {
    g.save(); g.translate(i*13, -9-Math.abs(i)*2); g.scale(1, Math.max(0.01,Math.min(1,t*5-Math.abs(i)*0.56)));
    ink(g,'M-6 0V-16H-3V-12H3V-16H6V0M-4 -7H4','#a5dbff',1.3,'#193b7699'); g.restore();
  }
});
seal('ram',0.67,function(g,t,s) {
  pair(g,function(){g.translate(23*s,-4+18*t*t);g.rotate(s*1.05);
    ink(g,'M1 -21H13V14H1L5 6L0 0L5 -8ZM3 -15H11M5 9H11','#c6e5ff',1.45,'#385ba4b4');});
});
seal('riposte',0.79,function(g,t,s){
  g.scale(1,0.72);fan(g,3,4.8*s,function(){ink(g,'M-4 -23Q29 -31 31 8Q23 -18 -4 -23Z','#91ceff',1.1,'#eefaffcf');});
});
// 기병. 돌파한 자리에 남는 말갈기, 땅을 누르는 발굽, 채워지는 빚.
seal('goldrush',0.64,function(g,t,s,p){
  g.rotate(p.a);g.translate(34*s-19,0);
  pair(g,function(){ink(g,'M-39 15L-8 5L9 7L21 0L7 13L-7 10Z','#ffbc34',1.6,'#ffee81cc');});
});
seal('stampede',0.94,function(g,t,s){
  for(var i=0;i<4;i++){var q=t*3-i*0.43;if(q<0||q>=1.6)continue;
    g.save();g.translate((i-1.5)*16,(i%2?9:-9)-18*Math.max(0,1-q*3));g.rotate(-0.55);
    ink(g,'M-5 5Q-10 -8 0 -8Q10 -8 5 5','#ed9635',3.5);g.restore();}
});
seal('debt',0.71,function(g,t,s){
  pair(g,function(){g.rotate(-0.67);g.translate(3+30*(1-s),0);
    ink(g,'M1 -20L8 -12L6 4L14 14L5 9L1 17Z','#ffa73c',1.3,'#ffdc76bb');});
});
// 비병. 매의 발톱, 폭풍의 눈, 아군을 덮는 날개.
seal('stoop',0.66,function(g,t,s){
  g.translate(0,-23+38*s);
  for(var i=-1;i<=1;i++){g.save();g.translate(i*8,Math.abs(i)*-5);
    ink(g,'M11 -34Q-9 -5 -9 14Q-3 -11 11 -34Z','#d3f9ff',1.2,'#63d8ffed');g.restore();}
});
seal('gale',1.12,function(g,t,s){
  for(var i=0;i<5;i++){g.save();g.translate(Math.sin(8*t+i)*4,12-i*9);g.scale(0.27+0.23*i,0.7);
    if(i%2)g.scale(-1,1);ink(g,'M-22 -8C-43 4 12 7 24 -3Q34 -10 15 -9','#91efeb',2.6);g.restore();}
});
seal('canopy',1.24,function(g,t,s){
  pair(g,function(){g.translate(3,-11);g.rotate(0.56-0.98*s+0.16*Math.sin(9*t));
    ink(g,'M0 3Q8 -14 42 -12L28 -4L37 -4L19 2L27 4L9 7L12 10Z','#e4ffff',1.3,'#7edce1be');});
});
// 해병. 부서지는 파도, 퍼지는 함성, 깊이 내린 닻.
seal('landing',0.83,function(g,t,s,p){
  g.rotate(p.a);g.translate(s*36-20,0);
  pair(g,function(){ink(g,'M-18 34Q23 19 8 0Q26 0 20 11Q19 6 17 7Q18 21 -18 34Z','#a3f8ff',2,'#037bbebd');});
});
seal('warcry',0.76,function(g,t,s){
  pair(g,function(){for(var i=0;i<3;i++){g.save();g.translate(6+22*s+7*i,-2);g.scale(1,0.6+i*0.28);
    ink(g,'M0 -21Q14 0 0 21','#ff8d64',2.3);g.restore();}});
});
seal('moor',0.93,function(g,t,s){
  g.translate(0,12-31*(1-s)-12*t*t);g.rotate(-0.35+0.7*t);
  ink(g,'M0 -12A4 4 0 1 0 0 -20A4 4 0 1 0 0 -12V16M-8 -7H8M-17 2Q0 29 17 2M-18 10L-17 1L-9 4M18 10L17 1L9 4','#77d1ff',3);
});
// 창병. 엇갈린 창대, 원을 좁히는 포위, 내려오는 쇠문.
seal('crossbar',0.86,function(g,t,s,p){
  g.rotate(p.a);pair(g,function(){g.rotate(0.55-0.35*s);g.translate(-20+39*s,0);
    ink(g,'M-47 0H6M2 -4L17 0L2 4L5 0Z','#6ffcc9',1.65,'#cefff0');});
});
seal('feast',0.87,function(g,t,s){
  g.scale(1,0.71);fan(g,7,0.6*t,function(){g.translate(0,-40+23*s);
    ink(g,'M0 -16V-4M-3 -7L0 4L3 -7Z','#8cffe6',1.5,'#007960');});
});
seal('gatekeep',1.07,function(g,t,s){
  g.translate(0,8-28*(1-s));pair(g,function(){ink(g,'M9 -28V5L12 11L15 5V-28M21 -28V2L24 8L27 2V-28M6 -18H31','#83ffbd',1.65,'#154843a8');});
});
// 궁병. 조여드는 조준선, 들판에 꽂히는 화살, 세 갈래의 다른 궤적.
seal('oneshot',0.58,function(g,t,s){
  fan(g,4,0.6*(1-s),function(){g.translate(0,-33+18*s);
    ink(g,'M-7 -1Q0 -5 7 -1M0 -12V5','#ff9e73',2.1);});
});
seal('deluge',1.05,function(g,t,s){
  for(var i=0;i<8;i++){var q=Math.min(1,5*t-i*0.39);if(q<0)continue;
    g.save();g.translate((i-3.5)*8+18*q-10,12*Math.sin(i*4)-56+62*q);g.rotate(-0.32);
    ink(g,'M0 -19V3M-2 -21L0 -17L2 -21M-2 -2L0 2L2 -2','#bbff95',1.2);g.restore();}
});
seal('three',0.72,function(g,t,s,p){
  g.rotate(p.a);for(var i=-1;i<=1;i++){g.save();g.rotate(i*0.69);g.translate(-28+51*s,0);
    ink(g,'M-26 0H5M-4 -4L6 0L-4 4','#acff6e',2.2);g.restore();}
});
// 승려. 연달아 들어가는 주먹, 피어나는 연꽃, 손바닥이 밀어낸 기운.
seal('flurry',0.97,function(g,t,s){
  for(var i=0;i<6;i++){var q=t*6-i;if(q<0||q>1.5)continue;g.save();g.rotate(i*2.4);
    g.translate(0,-32+20*Math.min(1,q));ink(g,'M-6 -10H6V3L1 7H-4L-7 3ZM-3 -2V3M1 -2V4M5 -2V2','#ff973d',1.4,'#c74821bd');g.restore();}
});
seal('stance',1.36,function(g,t,s){
  for(var i=-3;i<=3;i++){g.save();g.translate(0,9);g.rotate(i*0.49*s);
    ink(g,'M0 0Q-12 -11 0 -28Q12 -11 0 0Z','#ffdc84',1.1,'#ff752c68');g.restore();}
});
seal('palm',0.78,function(g,t,s,p){
  g.rotate(p.a);g.translate(30*s-12,0);
  ink(g,'M-10 -10L9 -16Q14 -14 7 -10L0 -7L16 -7Q20 -4 15 -3H2L19 -2Q24 1 18 2H2L15 4Q19 7 13 8L0 6L9 10Q12 14 6 14L-10 9Z','#ffd990',1.5,'#e75b29ab');
});
// 신관. 길을 따라 번지는 불씨, 떠오르는 등불, 산 위로 번지는 햇살.
seal('lampdance',1.17,function(g,t,s,p){
  for(var i=-2;i<=2;i++){var q=1.55*t-0.13*(i+2);if(q<0||q>1)continue;g.save();
    g.translate(Math.cos(p.a)*i*13,Math.sin(p.a)*i*13);g.scale(1,Math.sin(q*3.14));
    ink(g,'M0 5Q-12 0 -3 -14L-2 -6Q4 -13 1 -21Q15 0 0 5Z','#ffc64e',1.8,'#fe632cad');g.restore();}
});
seal('lantern',1.45,function(g,t,s){
  pair(g,function(i){g.translate(16+7*t,-5-t*(i===1?26:19));g.rotate(Math.sin(6*t)*0.16);
    ink(g,'M-5 -8H5Q12 0 5 8H-5Q-12 0 -5 -8ZM0 -8V8M-5 -11H5M-5 11H5M0 11V16','#ffcf64',1.8,'#fe691ee3');});
});
seal('sunrise',1.29,function(g,t,s){
  g.translate(0,-23*s);ink(g,'M-30 1H30M-15 0A15 15 0 0 1 15 0Z','#ffdd59',1.9,'#ffc049be');
  for(var i=-4;i<=4;i++){g.save();g.rotate(i*0.34);ink(g,'M0 -19V-28','#ffe281',1.95);g.restore();}
});
// 법사. 터진 별의 여섯 조각, 글이 떠오르는 책, 솟아올라 기우는 얼음.
seal('skyfire',0.95,function(g,t,s){
  fan(g,6,0.83*s,function(){g.translate(0,-30*s);ink(g,'M0 -13L5 1L-2 7L-6 1ZM-6 1L0 -3L5 1','#ffab59',1.4,'#873440d1');});
});
seal('spellbook',0.99,function(g,t,s){
  pair(g,function(){g.translate(0,-17*s);g.scale(0.4+0.6*s,1);
    ink(g,'M0 -7Q7 -14 18 -11V8Q9 5 0 12ZM4 -5L13 -7M4 -1L15 -3M4 3L10 2','#efddff',1.35,'#4c2090c4');});
});
seal('icejail',1.22,function(g,t,s){
  for(var i=-2;i<=2;i++){g.save();g.translate(i*13,12);g.scale(1,Math.min(1,0.12+Math.max(0,t*5-Math.abs(i)*0.6)));
    g.rotate(-i*0.16);ink(g,'M-5 0L-4 -23L2 -35L6 -18L5 0ZM-4 -23L1 -15L6 -18M1 -15V0','#b0faff',1.2,'#309ffff0');g.restore();}
});
// 사교. 가려지는 달, 드리운 장막과 눈, 안으로 빨려 들어가는 혼.
seal('newmoon',1.31,function(g,t,s){
  g.translate(0,-25*s);ink(g,'M0 -15A15 15 0 1 1 -0.1 -15Z','#db9aff',2,'#1e103de6');
  g.translate(5*s,-2);ink(g,'M2 -12Q-13 0 2 12Q-21 0 2 -12Z','#dda8ff',1.5,'#fff5ff');
});
seal('violet',1.18,function(g,t,s){
  g.scale(1,0.18+0.82*Math.sin(t*Math.PI));
  ink(g,'M-34 0Q0 -30 34 0Q0 30 -34 0ZM0 -13L6 0L0 13L-6 0Z','#ec9aff',1.85,'#47136eb8');
});
seal('supper',1.02,function(g,t,s){
  fan(g,5,3.2*t,function(){g.translate(0,-39+32*t);
    ink(g,'M0 0Q-8 -7 9 -15Q2 -8 6 -5Q9 2 0 0Z','#f189ff',1.5,'#772699d9');});
});
// 성격 필살기는 손에 든 물건과 행동으로 마음을 보여 준다.
seal('steady',0.89,function(g,t,s){
  g.translate(0,10-4*s);ink(g,'M-20 0H20M-14 -5H14M-7 -10H7','#f5eacc',2.2);
});
seal('rally',1.06,function(g,t,s){
  pair(g,function(){g.translate(23-15*s,-14*s);g.rotate(-0.48*s);
    ink(g,'M-6 -6H6L4 7H-4ZM6 -3Q17 -3 5 4M-6 -2H6','#ffc155',1.2,'#cf7121ce');});
});
seal('live',0.78,function(g,t,s){
  g.scale(0.8+0.23*Math.sin(t*12),1);
  ink(g,'M-30 0H-11L-6 -12L0 9L8 -20L12 0H30','#baff71',2.5);
});
seal('show',0.81,function(g,t,s){
  g.translate(0,-22*s);g.rotate(Math.cos(t*9)*0.21);
  ink(g,'M-14 5L-19 -9L-8 -3L0 -14L8 -3L19 -9L14 5ZM-14 9H14','#ffcd53',1.6,'#dc5635ce');
});
seal('silent',0.51,function(g,t,s){
  g.rotate(-0.51);g.scale(s,1);ink(g,'M-43 1L16 -3L42 -1L-19 2Z','#f0f6ff',0.9,'#241d38e3');
});
seal('cover',1.19,function(g,t,s){
  pair(g,function(){g.translate(3,-3);g.rotate(0.45-0.79*s);
    ink(g,'M0 12Q20 3 13 -16Q34 0 0 12Z','#ccffac',1.45,'#5fd991b8');});
});
seal('x_steady',1.39,function(g,t,s){
  g.scale(s,1);ink(g,'M-36 9L-18 -9L-11 -1L0 -21L15 -4L22 -12L36 9M-20 13H20','#f8e29e',2);
});
seal('x_rally',1.45,function(g,t,s){
  fan(g,6,-0.67*s,function(){g.translate(0,-14-15*s);
    ink(g,'M-7 2L-5 -5H5L7 2ZM0 3V9M-4 9H4','#ffae51',1.35,'#ff883cba');});
});
seal('x_live',1.22,function(g,t,s){
  g.translate(0,11);g.scale(1,s);ink(g,'M0 0V-26Q-16 -24 -20 -40Q-1 -42 0 -26Q5 -46 24 -36Q18 -20 0 -26M-12 0H12','#dcff86',1.85,'#389d69da');
});
seal('x_show',1.11,function(g,t,s){
  fan(g,10,t*0.68,function(i){g.translate(0,-18-13*s);g.scale(1,i%2?0.6:1);
    ink(g,'M0 -18L4 0L0 7L-4 0Z','#ffe06b',1.25,'#f7401dbc');});
});
seal('x_silent',0.69,function(g,t,s){
  g.rotate(0.24);pair(g,function(){g.translate(12*s,0);ink(g,'M2 -33L-3 1L4 34L1 1L5 -19Z','#e6eaff',1.35,'#2c174aeb');});
});
seal('x_cover',1.41,function(g,t,s){
  g.translate(0,-14*s);g.scale(s,s);ink(g,'M0 16C-54 -16 -11 -33 0 -13C11 -33 54 -16 0 16ZM-30 8Q0 43 30 8','#d7ffba',1.7,'#4397609e');
});
X.kind('baseSeal',{ L:1, draw:function(g,p,f,time,v,x,y){
  if (v.lite || v.lowFx || v.calmN) return;
  var s = X.ease(Math.min(1,f*2.9));
  g.save();g.translate(x,y);
  g.lineJoin = 'round';g.lineCap = 'round';
  g.globalAlpha = X.env(f,0.09,0.42)*0.89;
  if (p.grand) g.scale(1.23,1.23);
  list[p.seal].paint(g,f,s,p);
  g.restore();
} });
Object.keys(list).forEach(function(name){
  var id = name.slice(0,2)==='x_' ? 'u'+name : 'u_'+name;
  var spec = DS.SKFX[id];
  if (!spec) return;
  var key = spec.beat ? 'beat' : 'cast', old = spec[key];
  spec[key] = function(c,i) {
    // 가운데 칸이 바뀌는 연타는 첫 타만 그려 피해 숫자와 다음 박자를 가리지 않는다.
    if (!i && c.id === id && !c.lite && !c.calm && !c.V.lowFx && typeof Path2D !== 'undefined' && c.sn < c.B.shapes && c.V.skfx.length < X.CAP.fx) {
      var self = c.S.tg === 'self' || c.S.tg === 'multi';
      c.fx('baseSeal',{seal:name,x:self?c.ux:c.cx,y:self?c.uy:c.cy,dur:list[name].dur,a:c.ang,grand:c.tier===5});
    }
    return old.apply(this,arguments);
  };
});
})();
