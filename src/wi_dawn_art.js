// 새벽의 열 사람. 작은 그림에서도 손에 든 것과 머리 모양만으로 누군지 보이게 한다.
// 본래의 얼굴, 걷는 자세, 나이와 각성 표시는 wi_art.js 에 맡긴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#516082', mint = '#58e6cd', blue = '#62bfff', white = '#fff8ea', rose = '#ff8eb6', leaf = '#95db67', ember = '#ff873c', purple = '#9e67e1';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, {sd:1, hl:0.6, ln:0.65}); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x,y,a,b,r), c, {sd:0.9, hl:0.55, ln:0.65}); }
function stone(g, x, y, r, c) {
  face(g,[x,y-r*1.25,x+r,y,x,y+r*1.25,x-r,y],c);
  dot(g,x-r*.18,y-r*.42,r*.22,white);
}
function flower(g,x,y,r,c) {
  for (var i=0; i<5; i++) {
    var a=i*1.2566-1.57;
    oval(g,x+Math.cos(a)*r*.63,y+Math.sin(a)*r*.63,r*.6,r*.38,c,a);
  }
  dot(g,x,y,r*.38,gold);
}
function star(g,x,y,r,c) {
  face(g,[x,y-r,x+r*.27,y-r*.25,x+r*.88,y,x+r*.27,y+r*.25,x,y+r,x-r*.27,y+r*.25,x-r*.88,y,x-r*.27,y-r*.25],c);
}
function moon(g,x,y,r,c) {
  T.part(g,function(g) {
    g.moveTo(x+r*.3,y-r);
    g.bezierCurveTo(x-r*1.5,y-r,x-r*1.4,y+r*1.5,x+r,y+r*.6);
    g.quadraticCurveTo(x-r*.6,y+r*.2,x+r*.3,y-r);
  },c,{sd:.7,hl:.5,ln:.6});
}
function feather(g,x,y,a,r,c) {
  g.save(); g.translate(x,y); g.rotate(a); g.scale(r,r);
  face(g,[0,0,-2,-5,-1,-8,0,-7,1,-10,4,-13,4,-8,2,-6,4,-7,3,-3],c);
  line(g,[0,0,2,-8],white,.52); g.restore();
}
function rod(g,x,y,c) {
  line(g,[0,9,0,0,x,y],ink,3);
  line(g,[0,9,0,0,x,y],c,1.7);
  line(g,[-1,5,1,5],gold,1.4);
}
function ribbon(g,c,hi,dy) {
  g.save(); g.translate(0,dy);
  face(g,[25,29,14,28,4,34,11,33,5,38,18,34,26,35],c);
  curve(g,8,33,14,29,24,31,hi,.7);
  g.restore();
}
function wreath(g,x,y,r,c) {
  for (var i=0;i<8;i++) {
    var a=i*Math.PI/4;
    stone(g,x+Math.cos(a)*r,y+Math.sin(a)*r,1.65,c);
  }
}
function hero(id,c,trim,hat,back,hand) {
  var key = 'dawn'+id;
  A.HAT[key]=function(g,S) {
    hat(g,S);
    // 한 무리는 입을 가리는 천, 다른 무리는 배의 닻과 귀고리가 표식이다.
    if (id==='narae'||id==='onyu'||id==='muyeong') {
      face(g,[25,29,37,31,46,29,43,36,34,39,27,36],ink);
      line(g,[29,32,35,35,43,32],trim,.8);
      stone(g,35,35,1.35,c);
    }
    if (id==='haesol'||id==='baram'||id==='nol') {
      oval(g,20,30,2.4,3.4,gold); oval(g,20,30,1.2,2.1,ink);
      if (id!=='haesol') {
        line(g,[33,14,33,19],gold,1);
        curve(g,30,17,33,21,36,17,gold,.9);
        dot(g,33,14,1,cream);
      }
    }
  }; A.BACK[key]=back;
  A.FRONT[key]=function(g,S) {
    line(g,[23,38,32,43,40,38],ink,2.5);
    line(g,[23,38,32,43,40,38],trim,1.25);
    stone(g,32,42.5,2.2,c);
    if (S.wa) line(g,[28,44,32,47,36,44],gold,1);
  };
  A.REPL[key]=1;
  A.PROP[key]=function(g,S,h) {
    g.save(); g.translate(h[0],h[1]); g.rotate(S.pose==='atk' ? .32 : S.pose==='hit' ? -.18 : .05);
    if (S.ride) {
      line(g,[0,0,5,-30],ink,2.8); line(g,[0,0,5,-30],gold,1.4);
      g.translate(4,-16);
    }
    hand(g,S); g.restore();
  };
}
// 성돌은 성벽의 모양을 투구와 방패 양쪽에 새겼다.
hero('seongdol',mint,gold,function(g){
  oval(g,31,13,13,8,steel);
  face(g,[17,19,17,8,22,8,22,11,27,11,27,6,35,6,35,11,40,11,40,8,45,8,45,19,34,17],gold);
  line(g,[19,16,31,14,43,16],ink,1);
  stone(g,31,13,3,mint);
  face(g,[17,17,22,18,21,30,17,27],steel);
},function(g){
  face(g,[14,12,21,12,21,38,14,47,9,39,9,28,14,27],steel);
  line(g,[13,31,13,40],gold,1.3);
},function(g){
  face(g,[-9,-10,0,-14,9,-10,8,2,0,11,-8,2],gold);
  face(g,[-6,-8,0,-11,6,-8,5,1,0,7,-5,1],steel);
  stone(g,0,-2,4.5,mint); line(g,[-7,-8,0,-11,6,-8],cream,.9);
});
hero('dalma',blue,white,function(g){
  face(g,[16,17,20,11,30,15,44,11,44,16,32,20],steel);
  feather(g,20,16,-1.37,1.15,blue); moon(g,32,10,7,cream);
  star(g,35,9,2,white);
},function(g){
  ribbon(g,blue,white,-9); ribbon(g,steel,blue,0);
},function(g){
  rod(g,4,-19,steel); moon(g,5,-20,5.5,white); stone(g,5,-19,2,blue);
  line(g,[0,-4,5,-3],gold,1.5);
});
hero('narae',rose,white,function(g,S){
  oval(g,21,9,6,5,S._hc); oval(g,40,9,5,4,S._hc);
  face(g,[18,13,31,15,44,12,44,16,33,19,18,18],ink);
  feather(g,21,16,-1.45,1,rose); feather(g,22,16,-.9,1.15,white);
  flower(g,21,16,3,rose); curve(g,21,17,31,13,44,16,gold,.85);
},function(g){
  for(var i=0;i<3;i++) feather(g,21,38+i*3,-1.16-i*.35,1.55-i*.23,i===1?white:rose);
},function(g){
  feather(g,0,1,.06,1.55,rose); feather(g,0,1,.6,1.3,white);
  stone(g,0,0,2.3,gold); curve(g,0,1,5,4,2,8,rose,1.2);
});
hero('haesol',mint,cream,function(g){
  face(g,[10,8,22,10,32,3,42,10,52,8,44,18,19,20], '#13576b');
  line(g,[12,9,22,11,32,4,42,11,50,9],gold,1);
  curve(g,17,15,26,9,43,14,mint,1.4);
  oval(g,31,13,3.6,3.6,gold); dot(g,30.5,12.4,1.5,cream);
  line(g,[19,18,14,25,16,30],mint,2);
},function(g){
  face(g,[23,20,7,26,13,28,4,34,13,34,6,42,22,38],mint);
  curve(g,10,32,16,27,18,31,white,1.4);
},function(g){
  rod(g,4,-18,'#379597');
  face(g,[4,-14,-2,-18,-2,-24,1,-20,3,-20,5,-29,7,-20,10,-20,12,-24,11,-17],mint);
  stone(g,4,-18,2.2,gold);
});
hero('baram',leaf,cream,function(g,S){
  oval(g,19,9,9,5,S._hc,-.1);
  feather(g,22,15,-.96,1.15,leaf); feather(g,23,15,-.47,.98,'#34936e');
  face(g,[18,17,29,12,44,13,45,18,33,17,18,21],'#29544a');
  curve(g,18,20,33,13,44,17,'#298267',2);
  line(g,[19,19,14,24,7,22],leaf,1.8);
  stone(g,21,17,2.7,gold);
},function(g){
  ribbon(g,'#328467',cream,-11); ribbon(g,leaf,white,-2);
},function(g){
  rod(g,5,-21,'#996432');
  face(g,[3,-19,2,-26,8,-34,9,-25,6,-19],leaf);
  line(g,[5,-21,8,-32],white,.9);
  face(g,[5,-19,-1,-19,-4,-14,3,-16],gold);
});
hero('nol',ember,gold,function(g){
  face(g,[17,18,17,11,32,15,43,12,45,17,31,19], '#b53e26');
  feather(g,20,16,-1.58,1.25,gold); feather(g,20,15,-1.1,1.25,ember);
  oval(g,21,15,3,3,gold); dot(g,21,15,1.6,'#e64227');
},function(g){
  face(g,[9,22,17,19,26,44,20,49],'#7d402c');
  for(var i=0;i<3;i++) feather(g,11+i*3,24-i,-.58,.8,i===1?gold:ember);
},function(g){
  curve(g,-3,-16,13,0,-3,13,ink,3.6);
  curve(g,-3,-16,13,0,-3,13,ember,2);
  line(g,[-3,-16,-3,13],cream,.65); line(g,[-7,-1,10,-1],gold,1.2);
  face(g,[5,-4,12,-1,5,2,7,-1],ember);
});
hero('bitna',mint,gold,function(g,S){
  oval(g,30,8,7,5,S._hc); line(g,[18,10,41,9],gold,1.2);
  oval(g,18,10,2.5,2.5,mint); curve(g,20,10,16,18,15,24,gold,.9);
  oval(g,15,25,2.4,2.8,gold); dot(g,15,27,1,mint);
},function(g){
  g.beginPath(); T.E(g,29,25,19,19); g.lineWidth=1; g.strokeStyle=gold; g.stroke();
  wreath(g,29,25,19,gold);
},function(g){
  rod(g,5,-14,steel); oval(g,6,-20,3.7,4.1,gold);
  face(g,[0,-13,2,-16,3,-21,9,-21,10,-16,12,-13],gold);
  line(g,[1,-15,11,-15],cream,1); oval(g,6,-12,2,2,mint);
});
hero('onyu',rose,leaf,function(g){
  oval(g,19,14,6,2,'#3a9f65',.6); oval(g,24,10,2,6,leaf,.35);
  flower(g,22,16,5,rose); flower(g,29,12,3,white); flower(g,17,21,2.7,cream);
},function(g){
  curve(g,18,47,1,22,23,10,'#4ca666',1.8);
  flower(g,12,24,3,white); oval(g,11,30,4,2,leaf,.7); flower(g,15,38,3.3,rose);
},function(g){
  curve(g,0,3,8,-6,6,-15,'#399e6b',2);
  oval(g,3,-8,4,2,leaf,.5); oval(g,9,-9,3,1.5,leaf,-.6);
  flower(g,6,-15,5,rose);
});
hero('byeol',blue,gold,function(g){
  face(g,[15,13,23,5,20,1,32,4,44,15], '#344887');
  oval(g,31,15,20,3.2,ink,.05); curve(g,17,13,30,15,44,14,blue,1.2);
  star(g,31,11,5,gold); star(g,20,3,2,white);
},function(g){
  star(g,11,31,5,blue); star(g,16,18,3,white); star(g,8,21,2,gold);
},function(g){
  rod(g,5,-17,steel); oval(g,6,-21,6,6,gold); oval(g,6,-21,5,5,'#244690');
  star(g,6,-21,5.4,white); star(g,0,-26,2,blue);
});
hero('muyeong',purple,rose,function(g){
  face(g,[14,24,14,8,24,12,32,7,40,12,48,7,45,19,33,16,22,21,20,30],ink);
  line(g,[16,12,23,16,32,11,40,15,45,11],purple,1);
  stone(g,32,13,3,'#ec4394');

},function(g){
  face(g,[23,42,6,39,12,33,4,24,14,27,8,12,26,26], '#673589');
  oval(g,12,29,3,1.4,'#ef51cb',.4); dot(g,13,29,.7,ink);
},function(g){
  face(g,[-2,2,0,-12,10,-21,7,-10,11,-8,4,-3],purple);
  oval(g,4,-9,3,2,ink,-.5); dot(g,4,-9,1,'#ff60d1');
});
})();
