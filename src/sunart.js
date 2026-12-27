// 고대신 김썬규. 전장에서는 투구부터 장화까지 128칸인 도트 원화를 겹쳐 찍는다.
// 시계는 방에서 받는다. 늦게 합류해도 서막과 손에 모이는 불은 같은 시간에 보인다.
var DS = globalThis.DS = globalThis.DS || {};
(function(D){
'use strict';
var tau=Math.PI*2,cos=Math.cos,sin=Math.sin,min=Math.min,max=Math.max;
var ink='#130d23', night='#211732',iron='#423054',edge='#8473a0',shade='#552038',red='#b72339',flame='#fa5130';
var brass='#a74928',amber='#ef912e',gold='#ffd368',sun='#fff5bc',light='#fffee1';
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
// 도트 판의 중앙이 x=0이다. 좌우 대칭인 갑옷도 광원 쪽에만 흰색을 얹는다.
function plate(paint){
  var cv=document.createElement('canvas');cv.width=152;cv.height=128;
  var g=cv.getContext('2d');g.translate(76,0);g.lineJoin='round';
  function p(c,a){path(g,c,a);}
  function b(c,a){path(g,c,a,ink,3);}
  function l(c,a,w){path(g,null,a,c,w||1);}
  function jewel(x,y,r){
    ring(g,x,y,r+1,ink);ring(g,x,y,r,gold);ring(g,x,y,r*.78,brass);
    ring(g,x,y,r*.59,red);ring(g,x,y,r*.36,flame);ring(g,x-r*.15,y-r*.18,r*.22,light);
  }
  paint(g,b,p,l,jewel);return cv;
}
function body(g,b,p,l,jewel){
  mirror(g,function(s){
    var lit=s<0?sun:gold,j;
    // 해진 겉옷 · 걸을 때 안감이 보이도록 긴 자락과 장화를 겹친다.
    b(shade,[-1,48,30,44,37,63,39,95,47,116,34,109,37,119,14,113,0,117]);
    p(red,[29,53,36,68,37,99,44,112,32,102]);
    p(ink,[3,70,33,72,34,103,24,91,26,108,0,116]);
    b(night,[6,98,24,96,26,113,32,118,32,123,18,125,8,122]);
    p(iron,[12,104,22,104,20,111,26,118,14,116]);
    p(brass,[21,105,26,113,31,117,29,120,11,119,10,116,21,116,16,112]);
    l(lit,[12,118,22,118,29,117]);p(gold,[25,112,29,116,23,116]);
    // 어깨 아래의 소매
    b(night,[18,53,38,43,48,65,44,81,32,87,19,67]);
    p(iron,[24,61,41,58,41,65,33,77]);
    for(j=0;j<3;j++)l(j?brass:gold,[30+j*2,65+j*4,42+j*2,61+j*4],2);
    // 넓적다리의 세 겹 금속 미늘
    for(j=2;j>=0;j--){
      move(g,j*2,j*7);
      b(brass,[8,81,24,77,33,88,22,95,11,95]);
      p(night,[15,85,26,81,28,86,18,90]);l(brass,[12,94,23,94,32,88],3);
      l(lit,[22,93,31,87]);l(edge,[16,86,25,82]);g.restore();
    }
    // 복갑의 빗살과 어깨받이
    b(night,[-1,49,27,49,27,68,19,88,0,92]);
    for(j=0;j<3;j++){
      move(g,j*3,-j*6);
      b('#f2c773',[-1-j*3,74,18,70,17,77,2,83,-1-j*3,84]);
      p(ink,[2,80,18,72,15,77]);l(amber,[2,82,16,76]);g.restore();
    }
    b(brass,[9,56,20,44,33,43,41,39,46,28,49,43,44,56,51,59,39,62,34,69,26,64,21,59]);
    p(gold,[22,48,38,44,44,39,46,32,47,44,41,53,30,61]);
    p('#ffe187',[21,51,36,48,45,41,40,53,31,62,27,60]);
    p(gold,[28,55,38,49,33,56]);l(lit,[25,47,38,44,44,38,46,32],1.5);
    l(amber,[43,46,39,56,45,58,37,59,34,65,30,63],1.5);
    p(red,[29,58,34,54,33,60]);jewel(26,57,4);
    for(j=0;j<5;j++)ring(g,8+3.4*j,70-j*1.7,1.7,j%2?amber:lit);
    b(red,[-1,84,20,79,24,85,17,90,0,92]);
    l(flame,[4,85,17,82,21,84],2);l(gold,[9,89,20,86]);
  });
  b(ink,[-13,89,13,89,16,108,0,122,-16,108]);
  p(brass,[-11,89,11,89,14,107,0,119,-14,107]);
  p(red,[-9,88,9,88,11,106,0,116,-11,106]);p(shade,[-8,91,4,94,0,111,-8,104]);
  p(gold,[0,94,2,101,7,100,0,111,-7,100,-2,101]);p(ink,[0,100,2,104,0,107,-2,104]);
  jewel(0,87,6);
  // 흉갑은 불 대신 검은 해를 품고 있다.
  ring(g,0,69,11,ink);ring(g,0,69,9,gold);ring(g,0,69,8,brass);ring(g,0,69,6,night);
  mirror(g,function(){l(amber,[5,69,8,66,15,65,10,71,8,74],1.6);});
}
// 서막의 비병 선대처럼 흰 머리 위에 세 갈래 금관을 쓴다. 눈썹 아래 한 줄만 불이 든다.
function face(g,b,p,l,jewel){
  var ash='#695975',silk='#fff9ee',silver='#c4bdd1',skin='#bb7151',deep='#682e38',lit='#ffce90';
  b(ash,[0,11,16,14,22,23,23,41,30,57,21,54,26,63,9,57,0,60,-14,58,-25,61,-21,52,-29,55,-23,40,-22,24,-15,14]);
  b(skin,[-17,24,16,24,16,44,11,51,3,56,-3,56,-12,50,-16,42]);
  p(lit,[-14,25,12,25,7,38,1,41,-1,48,-10,46,-15,39]);
  p(deep,[2,30,15,28,15,42,9,50,2,53,5,44,1,43]);
  p(skin,[3,34,11,36,2,38,0,43,-2,43]);
  mirror(g,function(s){
    // 관자놀이에서 어깨까지 내려오는 백발
    b(ash,[3,17,15,13,22,22,21,40,25,51,18,47,19,55,13,51,12,43,15,32,9,27]);
    p(silver,[3,18,15,16,21,24,19,38,23,48,16,41,16,49,13,45,16,31]);
    p(s<0?silk:silver,[8,18,16,19,19,25,17,35,16,27,10,25,5,31]);
    l(silk,[16,18,20,25,19,35,22,44],1.5);
    l(sun,[21,30,22,42,26,51]);
    p(deep,[0,34,7,31,13,30,12,39,7,42,3,39]);
    p(ink,[1,34,12,30,12,36,7,39,2,38]);
    p(silk,[1,34,6,30,13,29,9,32,4,35]);
    p(s===-1?skin:'#914238',[5,42,13,38,11,42,7,44]);
    l(deep,[12,38,7,40,4,39]);
    p(ash,[13,41,11,48,4,51,0,52,0,59,8,55,14,48]);
    p(silver,[12,44,10,50,4,53,6,53,2,57,9,54,13,48]);
    l(silk,[13,44,12,49,8,53]);
    // 금관의 양 옆 두 뿔은 바깥쪽으로 젖혀진 금빛 비늘
    b(brass,[6,22,10,14,19,5,19,17,15,23,11,25]);
    p(gold,[8,21,11,15,18,8,16,17,13,21]);
    p(sun,[9,20,12,14,17,9,13,16]);
    p(shade,[11,21,16,13,14,19]);p(flame,[12,20,15,15,13,20]);
  });
  l('#ffe6ac',[-3,43,0,41,0,37]);l(deep,[-3,43,1,44,3,43]);
  l(ink,[-6,48,0,47,6,48],1.7);l(lit,[-2,49,2,49]);
  l('#782835',[9,30,8,34]);l('#843530',[7,39,6,44]);l('#e28455',[8,39,7,43]);
  b(brass,[-18,19,0,16,18,19,16,24,6,24,0,29,-7,24,-17,24]);
  p(gold,[-17,19,0,18,17,19,15,21,5,21,0,26,-6,21,-16,21]);
  b(amber,[0,1,8,18,0,26,-8,18]);p(gold,[0,4,0,22,-6,17]);
  p(sun,[0,3,-1,14,-6,18]);p(ink,[0,9,5,18,0,24,-5,18]);
  p(red,[0,11,3,18,0,22,-3,18]);p(flame,[0,12,0,20,-2,17]);l(sun,[-1,17,0,14]);
}
// 용의 목과 등은 망토 뒤에, 고개는 창을 든 어깨 옆으로 나온다.
function dragon(g,b,p,l,jewel){
  g.translate(0,22);
  b(brass,[-16,-1,-24,-19,-8,-8,-6,-20,3,-8,12,-3,18,3,25,6,26,11,21,14,16,13,12,18,-2,16,-12,9,-24,13,-17,4,-27,3]);
  p('#ffe5a1',[-20,-14,-5,-4,-4,-14,3,-5,16,4,6,2,-8,1]);l(sun,[-21,-15,-6,-6,-5,-15,3,-6],1.4);
  p(iron,[-23,-17,-15,-11,-8,-2,-14,-6]);
  p(gold,[-20,3,-5,-3,12,0,18,5,24,7,23,11,13,9,3,11,-4,7,-18,10,-10,4]);
  p(sun,[4,7,14,4,24,7,22,10,18,8,11,10]);l(sun,[13,4,23,7,24,8]);
  p(ink,[18,7,22,7,20,9]);p(ink,[-9,-1,8,3,4,7,-2,6]);
  p(red,[-6,1,5,4,0,6]);p(sun,[-3,3,4,4,1,5]);l(sun,[-10,-3,4,1],1.5);
  p(ink,[-4,7,11,11,22,11,15,15,6,14]);p(sun,[14,11,17,11,14,15,13,11,10,11,9,14,8,11]);
  l(gold,[-5,11,8,16,13,16]);l(sun,[-16,8,-6,4,-11,1]);jewel(-11,-5,2.5);
}
function mantle(g,b,p,l,jewel){
  mirror(g,function(s){
    b(brass,[4,69,26,24,46,9,70,5,58,17,72,16,64,34,73,48,60,62,59,77,40,72,29,84]);
    p('#c89465',[9,68,28,26,52,14,66,18,59,34,69,46,56,60,56,71,37,64]);
    p('#854238',[22,61,35,26,59,18,45,28,35,49,61,36,38,56,60,51,40,68]);
    for(var j=0;j<3;j++){
      var y=[19,48,75][j],x=[69,71,59][j];
      l(brass,[15,64,35,36+j*10,x,y],3);l(gold,[20,58,35,35+j*10,x,y-1]);
    }
    p(gold,[20,48,30,24,47,11,65,7,55,14,38,23]);l(sun,[24,36,31,24,47,12,64,7],1.6);
  });
  b(brass,[10,85,26,75,41,67,42,50,32,40,41,31,56,45,60,56,54,76,39,86,22,92]);
  p(gold,[21,84,43,67,46,50,37,42,41,38,51,48,52,65,43,78]);
  for(var i=0;i<5;i++)l(ink,[44-i*i*.55,52+i*6,51-i*i*.54,53+i*6,58-i*i*.71,51+i*6],1.4);
}
// 10단 비병의 붉은 창끝
function lance(g,b,p,l,jewel){
  b(brass,[-2,22,2,22,2,125,-2,125]);l(gold,[-1,26,-1,123],1.5);
  b(amber,[0,0,7,23,4,28,10,24,6,33,0,37,-6,33,-10,24,-4,28,-7,23]);
  p(sun,[0,2,0,31,-6,23]);p(shade,[0,7,4,22,0,29,-4,22]);p(flame,[0,11,0,26,-3,22]);
  l(gold,[-8,27,0,33,8,27],1.7);jewel(0,35,3);
  for(var i=0;i<2;i++)p(red,[0,36,4,42,8+i*3,55-i*5,1,50-i*5]);
}
// 손바닥에 불덩이를 받친 네 마디의 손가락과 엄지
function hand(g,b,p,l,jewel){
  b(brass,[-9,1,10,1,9,9,12,13,0,18,-12,13,-9,8]);
  p(night,[-7,4,8,4,8,10,11,12,0,15,-9,12]);l(gold,[-9,11,0,15,10,11],1.5);
  jewel(0,11,3);
  b(iron,[-10,-6,9,-7,10,0,5,7,-5,7,-11,1]);
  for(var i=0;i<4;i++){
    var x=9-i*5,y=-6+i*1.5;
    move(g,x,y,(2-i)*.24);
    b(brass,[-2,5,-3,-4,1,-9,2,-3,2,3,0,6]);
    p(amber,[-2,2,-2,-4,1,-8,0,-3,1,1]);l(sun,[-2,-2,1,-8]);
    l(ink,[-2,1,1,0]);l(gold,[-1,4,1,3]);g.restore();
  }
  b(amber,[-6,5,-12,0,-13,-7,-10,-12,-8,-5,-4,-1,0,1]);
  p(sun,[-12,-7,-10,-11,-10,-5,-6,-2,-11,-4]);l(brass,[-10,0,-6,3],2);
}
// 태양의 큰 고리는 천천히 돌고, 안의 붉은 고리는 거꾸로 돈다.
function wheel(g,b,p,l,jewel){
  g.translate(0,44);
  ring(g,0,0,37,'#351325');ring(g,0,0,37,ink,3);
  ring(g,0,0,36,amber,2);ring(g,0,0,33,brass,1.4);
  ring(g,0,0,28,ink);ring(g,0,0,28,red,2);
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
  move(g,x,y);g.scale(s,s);g.translate(0,-128);g.imageSmoothingEnabled=false;
  g.globalAlpha*=1-rise(.36,1,dead);
  if(!calm)g.translate(hit*sin(59*t)*2.5,dead*13);
  move(g,0,49);glow(g,0,0,64,c,.56+cast*.3);
  if(!calm&&dead){
    for(var i=0;i<17;i++){
      move(g,0,0,tau*i/17);
      path(g,i%2?light:c,[-2,12,0,dead*(85+seed(i)*49),2,13]);g.restore();
    }
  }
  // 두 번째 단계에서 테가 깨어나 불꽃이 바깥으로 솟는다.
  if(ph>=2){
    move(g,0,0,-t*.47);
    for(i=0;i<16;i++){
      move(g,0,0,tau*i/16);
      var v=47+min(10,3*ph+sin(i+t*3)*3);
      path(g,c,[-4,36,0,v,2,36]);path(g,amber,[-1,36,0,v-3,1,36]);g.restore();
    }
    g.restore();
  }
  g.rotate(t*(.23+ph*.08));g.scale(1.18,1.13);g.drawImage(a.wheel,-76,-44);g.restore();
  move(g,0,49,-t*.51);g.scale(1.2,1.13);
  for(i=0;i<7;i++){
    move(g,0,0,tau*i/7);
    path(g,i%2?hot:c,[0,29,10,28,19,22,11,29]);g.restore();
  }
  g.restore();
  // 허리 뒤에서 나오는 띠. 저마다 다른 박자로 잦아든다.
  mirror(g,function(side){
    var z=calm?0:sin(t*3.8+side)*5;
    path(g,red,[16,77,34,66,47,89+z,60,91+z,67,85+z,61,98+z,51,97+z,56,102+z,42,97+z,32,83],ink,2);
    path(g,flame,[30,78,42,90+z,54,93+z,63,90+z,60,95+z,43,94+z]);
    path(g,brass,[31,76,41,92+z,55,96+z,41,95+z]);
  });
  var dy=-breath+Math.round(hit*2);
  g.drawImage(a.mantle,-76,dy);
  g.drawImage(a.body,-76,0);
  move(g,44,30+dy,.14-cast*.28);
  g.scale(1.13,1.13);
  g.drawImage(a.dragon,-76,-22);
  glow(g,1,4,8,c,.69+cast*.3);
  path(g,light,[-3,2,4,4,1,5]);
  if(cast>.1)fire(g,22,14,3+cast*5,t,c,calm);
  g.restore();
  g.drawImage(a.head,-76,dy);
  move(g,0,dy);
  mirror(g,function(){
    glow(g,7,36,5,c,.34+.29*cast);
    path(g,c,[3,36,11,34,9,37,6,37.5]);
    path(g,sun,[4,36,10,35,8,36.5]);
  });
  glow(g,0,17,8,c,.6);spark(g,0,17,1.5+cast,light);
  g.restore();
  glow(g,0,69,16,c,.58+.36*cast);ring(g,0,69,6,flame,1.3);
  spark(g,0,69,3+3*cast+beat*.6,hot);
  // 한 손은 창을 세워 짚고, 다른 손으로 검은 해를 끌어내린다.
  move(g,-43,74-4*cast,-.08-.05*cast);
  g.drawImage(a.lance,-76,-69);g.drawImage(a.hand,-76,-24);
  glow(g,0,-50,10,c,.4+.5*cast);
  g.restore();
  move(g,33+8*cast,79-13*cast+beat,-.14+.24*cast);
  g.drawImage(a.hand,-76,-24);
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
// 어둠이 내려온 갑천. 같은 곳에서 기다리다 같은 탑으로 시선을 옮긴다.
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
// 붉은 칸의 예고. 실제 전투의 피해, 입력과는 무관하다.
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
  title(g,w,ym,idx===0?fs+3:fs+8,c,['대전 한빛탑 · 밤 아홉 시','고대신 김썬규','붉은 칸을 피하세요'][idx]);
  title(g,w,ym+min(h*.085,37),fs,light,['탑 위에 검은 해가 떴다.','“내가 지킨 땅이다. 물러서라.”','바닥이 터지기 전에 직접 움직이세요.'][idx]);
  g.restore();
}
D.sunArt={boss:boss,sky:sky,intro:intro};
})(DS);
