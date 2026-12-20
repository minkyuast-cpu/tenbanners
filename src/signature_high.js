// 윗길 필살기: 기존 박자와 판정은 그대로 두고, 기술마다 다른 형상을 한 겹 더 띄운다.
// 같은 선은 처음 그릴 때만 읽어 둔다. 화면 밖, 가벼운 효과, 움직임 줄이기에서는 이 겹을 쉬게 한다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X=DS.skfx;
if (!X || !X.kind || !DS.SKFX) return;
var paths=Object.create(null), pi=Math.PI, tau=2*pi, sin=Math.sin, cos=Math.cos;
var ice='#a7faff', pearl='#fffdda', gold='#ffcd55', ink='#211b43', fire='#ff7436', jade='#53f6ca', violet='#ce86fa';
var art={
  bastion:'#549af5',ram:'#ff9142',riposte:'#5fd3fc',
  goldrush:'#ffe353',stampede:'#d9c5ff',debt:'#f9bd3d',
  stoop:'#3fc9e2',gale:'#35e5b8',canopy:'#43ca82',
  landing:'#27c9ef',warcry:'#72dafa',moor:'#408cf9',
  crossbar:'#fa8a5c',feast:'#f45460',gatekeep:'#f2c66b',
  oneshot:'#92ed78',deluge:'#58bafd',three:'#b9ee5a',
  flurry:'#ff7731',stance:'#ffcc6a',palm:'#ff9067',
  lampdance:'#ff845d',lantern:'#ffbf42',sunrise:'#ffe578',
  skyfire:'#ff573e',spellbook:'#ab68ff',icejail:'#6ce9ff',
  newmoon:'#7368c9',violet:'#bc67ff',supper:'#e33777'
};
function draw(g,p,f,time,V,x,y) {
  if (V.calmN || V.lite || typeof Path2D==='undefined') return;
  var key=p.emblem, col=art[key], t=Math.min(1,f*2.7), rise=1-(1-t)*(1-t), tail=Math.max(0,(f-0.63)/0.37);
  var i,a,h,q,fade=Math.min(1,f*7,Math.max(0,1-tail))*0.96;
  function shape(s,c,e,w) {
    var d=paths[s] || (paths[s]=new Path2D(s));
    if (c) { g.fillStyle=c; g.fill(d); }
    if (e) { g.strokeStyle=e; g.lineWidth=w||0.85; g.stroke(d); }
  }
  function disc(x0,y0,rx,ry,c,e,w) {
    g.beginPath(); g.ellipse(x0,y0,rx,ry,0,0,tau);
    if (c) { g.fillStyle=c; g.fill(); }
    if (e) {g.strokeStyle=e; g.lineWidth=w||1;g.stroke();}
  }
  function place(x0,y0,ang,sx,sy) { g.save(); g.translate(x0,y0); if (ang) g.rotate(ang); g.scale(sx,sy==null?sx:sy); }
  function star(x0,y0,s,c) {
    place(x0,y0,0,s); shape('M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z',c); g.restore();
  }
  g.save();
  try {
    g.globalAlpha=fade; g.lineJoin='round'; g.lineCap='round';
    // 화면 위에 붙어 있을 때는 아래로 내려서 그림이 잘리지 않게 한다.
    var top=V.cam.y+((V.inset&&V.inset.top)||0)/V.k;
    g.translate(x,y+(y-top<87?48:-66)-6*rise);
    var size=(0.68+0.48*rise+0.14*sin(pi*t))*(1-0.16*tail);
    g.scale(size,size);
    switch(key) {
      case 'bastion':
        for (i=-2;i<=2;i++) {
          h=Math.max(0,Math.min(1,4*f-0.24*Math.abs(i)));
          place(i*11,9-Math.abs(i),0,1,h+0.01);
          shape('M-6 3V-12H-3V-9H0V-12H3V-9H5V-12H6V3Z','#1b385d',ice);
          shape('M-5 -6H5M-5 -2H5M0 -6V-2M-3 -2V2M3 -2V2',null,'#63b8e6');
          g.restore();
        }
        place(0,-10*rise,0,1);
        shape('M0 -12L10 -8L8 3Q5 9 0 12Q-5 9 -8 3L-10 -8Z','#163a86',gold,1.6);
        shape('M0 -9L3 -3L8 -2L3 0L0 9L-3 0L-8 -2L-3 -3Z',pearl);g.restore();break;
      case 'ram':
        for(i=-1;i<=1;i+=2){
          place(i*(9+17*tail),0,i*tail*1.6,i,1);
          shape('M0 12V-10H5V-16H8V-11H14V-15H17V12Z','#643341',gold);
          shape('M1 8L6 -1L2 -4L10 -9M1 8L12 1',null,fire,1.8);g.restore();
        }
        place(-20+23*rise,0,0,1);
        shape('M-23 -4H4L14 0L4 5H-23L-16 0Z',fire,pearl,1.4);
        shape('M-13 -7L2 -3L6 0L2 3L-13 7L-7 0Z','#9d273d',gold);
        disc(1,0,2,2,pearl);g.restore();break;
      case 'riposte':
        for(i=0;i<6;i++){
          place(0,0,f*4.9+i*tau/6,rise);
          shape('M7 -3Q21 -12 30 1Q22 -4 9 1Z','#57b9eb',pearl);
          shape('M8 -7L12 4M5 0L13 -4',null,gold,1.7);g.restore();
        }
        star(0,0,1.8,pearl);break;
      case 'goldrush':
        place(-28+42*rise,-3*sin(pi*t),-0.15,1);
        shape('M-32 -11L-7 -9L-29 0L3 -3L-34 12L14 4L26 -5L5 -11Z','#fb910e',pearl);
        shape('M-28 7L-4 -4L-20 -3L5 -13L1 -6L17 -6L-9 4L0 -2Z',pearl);
        shape('M-3 -4L6 -12L4 -17L12 -13L18 -13L21 -6L27 0L23 4L14 0L9 10L-11 12Q-6 7 -3 -4Z','#632762',gold,1.3);
        disc(16,-8,1.6,1,pearl);g.restore();break;
      case 'stampede':
        for(i=0;i<4;i++){
          q=Math.max(0,Math.min(1,(f-i*0.11)*6)); if(!q) continue;
          place(i*13-19,(i%2?6:-6)-22*(1-q),0.2,q);
          shape('M-4 8C-12 -15 12 -15 4 8L1 8C8 -8 -8 -8 -1 8Z',violet,pearl);
          shape('M-9 7L-4 12L-7 14M9 7L5 11L8 14',null,gold);g.restore();
        }break;
      case 'debt':
        for(i=-1;i<=1;i++){
          place(16*i,-17+rise*(i?21:15),0.15*i,0.24+0.76*Math.abs(cos(f*7+i)),1);
          disc(0,0,9,9,'#a4551d',pearl);disc(0,0,7,7,gold,'#ea933d');
          shape('M-3 -3H3V3H-3Z',ink,pearl);g.restore();
        }
        shape('M9 -21L-6 2H0L-8 20L10 -4H4Z',pearl,'#8975ff',1.3);break;
      case 'stoop':
        place(0,-29+34*rise,0,1);
        shape('M0 16L-26 -15L-8 -6L-16 -18L0 -9L16 -18L8 -6L26 -15Z','#127da7',ice,1.5);
        shape('M-16 -8L-3 1L0 -18L3 1L16 -8L0 13Z',pearl);g.restore();break;
      case 'gale':
        for(i=0;i<4;i++){
          place(0,0,i*pi/2+5*f,1,0.8);
          shape('M-5 -5C-2 -25 22 -25 28 -6C14 -20 2 -12 -5 -5Z','#218483',jade);
          shape('M3 -19Q17 -25 26 -13',null,pearl);g.restore();
        }
        disc(0,0,6,5,ink,jade);disc(0,0,1.7,4,pearl);break;
      case 'canopy':
        for(i=-1;i<=1;i+=2){
          place(0,2,i*(-0.65+rise*0.48+0.13*sin(f*9)),i,1);
          shape('M1 5L14 -14L35 -18Q27 -8 32 6Q20 1 18 11Q12 6 5 14Z','#145358',jade,1.5);
          shape('M1 5L14 -14L18 11M14 -14L32 6M14 -14L35 -18',null,pearl);g.restore();
        }star(0,4,1.6,gold);break;
      case 'landing':
        for(i=-1;i<=1;i++){
          place(i*17+14*rise-8,i*4,0,1,0.4+0.6*rise);
          shape('M-17 9C-3 5 -7 -20 11 -15Q21 -12 13 -6C13 -14 -1 -9 6 1Q10 8 17 9Z','#1566a9',ice);
          shape('M-15 7Q-2 2 1 -11Q8 -17 15 -12M-7 8Q0 5 0 0',null,'#69efff',1.7);g.restore();
        }break;
      case 'warcry':
        place(0,0,-0.28,1);
        shape('M-22 -6C-10 4 -5 3 12 -13L20 5Q-7 15 -22 -2Z','#33759a',pearl,1.4);
        shape('M-13 0L-16 4M-6 2L-7 9M4 -5L8 8M10 -12L17 6',null,gold,2);g.restore();
        for(i=0;i<3;i++){place(19+i*5*rise,-7,0,1);shape('M0 -9Q9 0 0 9',null,ice,1.5);g.restore();}break;
      case 'moor':
        place(0,-23+25*rise,sin(f*8)*0.25,1);
        disc(0,-15,4,4,ink,ice,2);
        shape('M0 -11V16M-10 -6H10M-18 2Q0 27 18 2',null,ink,5);
        shape('M0 -11V16M-10 -6H10M-18 2Q0 27 18 2',null,ice,2.5);
        shape('M-19 -4L-19 7L-10 2ZM19 -4L19 7L10 2Z',gold,pearl);g.restore();break;
      case 'crossbar':
        for(i=-1;i<=1;i+=2){
          place(i*(30-28*rise),0,i<0?pi:0,1);
          shape('M-28 -2L3 -2L1 -7L23 0L1 7L3 2H-28Z','#973341',gold);
          shape('M-25 0L16 0L2 -4',null,pearl,1.4);g.restore();
        }star(0,0,3*tail,pearl);break;
      case 'feast':
        for(i=0;i<9;i++){
          place(0,0,tau*i/9+0.38*rise,1,rise);
          shape('M0 -7L-3 -15L0 -24L3 -15Z','#b52943',gold);
          shape('M0 -21V-6',null,pearl);g.restore();
        }
        disc(0,0,8,8,ink,fire,2);star(0,0,1.5,gold);break;
      case 'gatekeep':
        place(0,11,0,1,rise);
        shape('M-24 0V-22H24V0H14V-12Q0 -24 -14 -12V0Z','#663445',gold,1.3);
        shape('M-30 -25Q-17 -19 0 -30Q17 -19 30 -25L24 -20H-24Z',ink,pearl);
        shape('M-20 -17V-2M20 -17V-2',null,gold,2);g.restore();
        for(i=-2;i<=2;i++){place(5*i,-5,0,1,rise*rise);shape('M-1 0H1V12L0 16L-1 12Z',ice,ink);g.restore();}break;
      case 'oneshot':
        for(i=0;i<4;i++){
          place(0,0,pi*i/2+0.6*(1-rise),1);
          place(19-9*rise,0,0,1);shape('M2 -10Q9 -7 10 -2M-3 0H13',null,ink,3);
          shape('M2 -10Q9 -7 10 -2M-3 0H13',null,col,1.6);g.restore();g.restore();
        }
        disc(0,0,4,4,ink,pearl);star(0,0,0.8+tail*5,fire);break;
      case 'deluge':
        for(i=0;i<9;i++){
          q=(f*1.4+i*0.38)%1;
          place((i-4)*6+9-18*q,-27+52*q,0.32,1);
          shape('M0 -16V3',null,'#27669b',2.4);shape('M0 -16V3',null,ice);
          shape('M-3 0L0 8L3 0L0 1Z',ice,ink);g.restore();
        }break;
      case 'three':
        for(i=-2;i<=2;i++){
          place(0,12,0.42*i*rise,1);
          place(0,-26*rise,0,1);
          shape('M0 19V-5M-2 16L0 13L2 16',null,ink,2.4);
          shape('M0 19V-5M-2 16L0 13L2 16',null,col);
          shape('M0 -10L-4 -1L0 -3L4 -1Z',gold,pearl);g.restore();g.restore();
        }break;
      case 'flurry':
        for(i=0;i<5;i++){
          q=(f*2+i*0.31)%1;place((i-2)*11,14-26*q,0.16*(i-2),0.64+0.34*q);
          shape('M-6 10V-4L-4 -7H4L7 -3V3L4 7V10Z','#c2452d',gold);
          shape('M-3 -5V-1M0 -5V-1M3 -5V-1M6 0H0L1 3H4M-6 6H4',null,pearl);
          g.restore();
        }break;
      case 'stance':
        for(i=-3;i<=3;i++){
          place(0,9,0.44*i*rise,1);
          shape('M0 5Q-13 -6 0 -27Q13 -6 0 5Z','#bf651f',gold);
          shape('M0 2Q-6 -7 0 -18Q6 -7 0 2Z',pearl);g.restore();
        }
        disc(0,8,12,2,gold,pearl);break;
      case 'palm':
        place(0,5-10*rise,-0.12,0.55+rise*0.64);
        shape('M-8 14L-16 -2Q-15 -6 -12 -4L-7 1V-12Q-5 -16 -3 -12V-4V-16Q-1 -20 1 -16V-4V-14Q3 -18 5 -14V-3V-10Q7 -13 9 -10V6L5 14Z','#a83026',gold,1.4);
        shape('M-6 2L0 9L6 2M-6 5L0 12L6 5',null,fire);star(0,2,1.5,pearl);g.restore();break;
      case 'lampdance':
        for(i=0;i<5;i++){
          a=i*tau/5+f*3; place(cos(a)*19,sin(a)*11,sin(a)*0.62,1);
          shape('M0 8Q-9 3 -4 -5L-3 0Q2 -4 0 -13Q12 1 0 8Z','#f55828',gold);
          shape('M0 6Q-3 3 1 -3Q4 4 0 6Z',pearl);g.restore();
        }break;
      case 'lantern':
        for(i=0;i<7;i++){
          place((i-3)*9+sin(f*5+i)*2,13-33*f+sin(i*4)*9,0.12*sin(i+f*5),i%2?0.76:1);
          shape('M-3 -6Q-7 -1 -3 5H3Q7 -1 3 -6Z','#fa7630',gold);
          shape('M-3 -6H3M-3 5H3M0 5V9',null,'#790f34',1.4);
          disc(0,-1,2.5,4,pearl);g.restore();
        }break;
      case 'sunrise':
        place(0,11-17*rise,0,1);
        for(i=0;i<14;i++){
          place(0,0,i*tau/14+f*0.65,1,i%2?0.82:1);
          shape('M0 -25L-2 -12H2Z',gold,pearl);g.restore();
        }
        disc(0,0,12,12,fire,gold,2);disc(0,0,9,9,pearl);g.restore();
        shape('M-28 11H28M-18 15H16M-6 19H9',null,pearl,1.5);break;
      case 'skyfire':
        for(i=-1;i<=1;i++){
          q=Math.min(1.25,f*1.8+0.13*i);
          place(18*i-20+30*q,-25+42*q,-0.62,i?0.64:1);
          shape('M-9 1L-9 -20L-5 -14L0 -35L4 -13L8 -24L9 1Z',fire,gold);
          disc(0,0,9,9,'#922644',pearl);shape('M-8 -4L0 -7L5 -3L2 1L5 6L-3 3L-5 5Z',fire);
          g.restore();
        }break;
      case 'spellbook':
        for(i=-1;i<=1;i+=2){
          place(0,2,i*0.18,i*(0.22+0.78*rise),1);
          shape('M0 -5L17 -14L20 6L0 12Z',ink,gold);
          shape('M0 -6L14 -16L18 3L0 10Z',violet,pearl);
          shape('M4 -5L11 -10M4 -1L12 -6M5 3L14 -2',null,ink,1.4);g.restore();
        }
        place(0,-9-8*rise,0.18*sin(f*5),1);
        shape('M2 -9L-7 2H-2L-3 9L6 -3H1Z',pearl,col);g.restore();break;
      case 'icejail':
        for(i=0;i<6;i++){
          place(0,0,i*tau/6+0.6*rise,1,0.2+0.8*rise);
          shape('M0 -25L-5 -14L0 -4L5 -14Z','#2a87db',ice);
          shape('M0 -25L0 -4L4 -14Z',pearl);
          shape('M-7 -17L0 -10L7 -17',null,ice,1.5);g.restore();
        }break;
      case 'newmoon':
        disc(0,-5,15,15,ink,violet,2);
        shape('M-4 -18Q-13 3 11 4C-4 18 -24 -4 -4 -18Z',ice);
        for(i=-2;i<=2;i++){
          place(i*11,12-6*rise*cos(i*2),0,0.8,rise);
          shape('M-4 7V1C-14 -12 14 -12 4 1V7Z',ink,violet);
          shape('M-5 -3L-1 -2L-2 0ZM5 -3L1 -2L2 0Z',ice);g.restore();
        }break;
      case 'violet':
        for(i=-1;i<=1;i+=2){
          place(i*(12+10*rise),0,0,i,1);
          shape('M-22 -13H3L0 17L-7 8L-12 14L-11 -6Z','#542169',violet);
          shape('M-22 -13Q-7 -9 -6 7M-7 -13L-1 10',null,col);g.restore();
        }
        disc(0,-3,12,7,ink,violet);disc(0,-3,3,6*rise,jade);break;
      case 'supper':
        place(0,4,0,1);
        shape('M-13 -10H13Q12 1 2 3V10L10 13H-10L-2 10V3Q-12 1 -13 -10Z','#672344',gold);
        disc(0,-10,13,3,col,pearl);
        for(i=-2;i<=2;i++){
          q=(f+i*0.22+1)%1;place(i*13*(1-q),-11-16*sin(q*pi),0,0.8);
          shape('M0 -6C-11 7 11 7 0 -6Z',col,'#ffb6ce');g.restore();
        }g.restore();break;
    }
  } finally { g.restore(); }
}
X.kind('highSeal',{L:1,draw:draw});
Object.keys(art).forEach(function (key) {
  var entry=DS.SKFX['ux_'+key];
  if (!entry) return;
  var cast=entry.cast;
  entry.cast=function (c) {
    if (!c.calm && !c.lite && c.on) {
      var self=c.S.tg==='self'||c.S.tg==='multi';
      c.fx('highSeal',{emblem:key,x:self?c.ux:c.cx,y:self?c.uy:c.cy,dur:1.32});
    }
    if (cast) return cast.apply(this,arguments);
  };
});
})();
