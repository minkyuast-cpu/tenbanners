// 고대신 김썬규. 전장에서는 128칸 구도를 네 배로 구워, 작은 전장과 큰 서막에서 같은 금속 결을 쓴다.
// 시계는 방에서 받는다. 늦게 합류해도 서막과 손에 모이는 불은 같은 시간에 보인다.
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
// 도트 판의 중앙이 x=0이다. 좌우 대칭인 갑옷도 광원 쪽에만 흰색을 얹는다.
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
// 빛이 닿는 모서리와 안으로 접힌 면. 금빛은 테와 잠금쇠에만 남긴다.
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
    // 낡은 포와 장화
    b('#090913',[-1,50,32,43,40,76,46,104,56,121,44,117,47,124,19,120,-1,125]);
    p('#4a1729',[25,58,33,69,40,96,53,119,42,114,38,107,40,117,25,109]);
    p('#852438',[32,72,42,105,51,118,45,114,36,95]);
    b('#1e1b29',[5,92,23,85,27,111,33,117,32,124,10,124,6,112]);
    p(steel,[9,102,24,100,23,110,31,118,28,120,11,119]);
    l(cold,[13,115,22,112,28,115]);l(trim,[10,121,24,122,32,120],1.2);
    p(shine,[25,113,31,117,27,116]);p(ink,[20,104,26,105,22,110,16,115]);
    // 위팔와 팔꿈치
    b('#0f101d',[18,44,38,42,45,57,43,74,34,84,25,78]);
    for(var j=0;j<4;j++){
      move(g,1.4*j,4.6*j);
      p(steel,[22,54,38,47,39,53,31,60,24,61]);
      l(cold,[24,61,32,59,39,53],.7);l(ink,[24,62,32,60,39,54],1);
      g.restore();
    }
    // 허벅지를 감싼 넓은 네 장의 쇠판
    for(j=3;j>=0;j--){
      move(g,2.55*j,7*j,-.035*j);
      b(skirt,[3,73,18,67,27,79,19,89,6,91]);
      p('#52608055',[11,80,22,74,26,79,19,84,6,88]);
      l(j===3?trim:cold,[8,90,19,88,27,79],j===3?1.25:.8);
      l('#11101c',[11,86,18,84,24,78]);l(shine,[17,88,20,87,23,84],.6);
      ring(g,19,85,1,ink);ring(g,19,84.8,.53,gold);
      g.restore();
    }
    // 허리의 겹친 아랫판
    b(ink,[-1,40,25,45,23,60,17,76,0,86]);
    for(j=0;j<3;j++){
      move(g,0,-5*j);
      p(skirt,[-.5,67,20,60,18,69,0,78]);
      l(cold,[0,78,17.5,69,20,62],.85);l('#080714',[0,76,16,68,18,62],1);
      g.restore();
    }
    // 흉갑의 모서리 한 줄이 허리까지 이어진다
    p(metal(g,0,38,10,65,[cold,'#242839','#151627','#080917','#3b3641']),[-.5,37,15,35,27,43,24,58,17,63,-.5,69]);
    p('#909db749',[1,47,17,41,24,46,21,49,2,56]);
    p('#080a17',[3,50,22,41,18,46]);
    l(trim,[0,67,14,61,21,55,25,43],1.3);
    l(cold,[4,64,15,57,18,51],.7);
    p(trim,[3,52,17,48,13,51,9,52,17,52,6,56]);
    // 뒤로 높게 젖힌 어깨와 겹친 어깨받이. 안쪽은 먹색, 끝만 빛을 받는다.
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
    // 가죽띠
    b('#211722',[-1,78,18,71,23,75,20,80,0,85]);
    l(trim,[0,79,18,72,22,75],1);l(brass,[5,83,19,78],.7);
    p(trim,[10,76,13,75,14,81,11,82]);
  });
  b('#190d1e',[-9,82,9,82,14,108,10,119,2,116,-5,126,-12,118]);
  p(metal(g,-10,81,12,115,['#c74d3d','#621627','#270f23','#771831','#340f27']),[-9,82,9,82,12,113,5,109,-4,123,-11,117]);
  p('#130e1f',[-3,82,4,84,6,110,0,119,3,110]);
  l('#b37c54',[-9,86,-10,114,-4,119,5,105,10,109,9,95],.74);
  b(iron,[-7,81,0,75,7,81,0,87]);l(gold,[-6,81,0,76,6,81,0,86,-6,81],1);
  // 흉갑 중앙에 걸린 검은 해
  ring(g,0,55,8,ink);ring(g,0,55,6.6,gold);ring(g,0,55,5.8,ink);
  for(var k=0;k<8;k++){move(g,0,55,tau*k/8);p(brass,[-1,6,0,9,1,6]);g.restore();}
}
// 서막의 비병 선대처럼 흰 머리 위에 세 갈래 금관을 쓴다. 눈썹 아래 한 줄만 불이 든다.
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
    // 관자놀이에서 어깨까지 내려오는 백발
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
    // 금관의 양 옆 두 뿔은 바깥쪽으로 젖혀진 금빛 비늘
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
// 용의 목과 등은 망토 뒤에, 고개는 창을 든 어깨 옆으로 나온다.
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
    // 날개를 접고 망토가 어깨 뒤로 늘어진다.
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
// 태양의 큰 고리는 천천히 돌고, 안의 붉은 고리는 거꾸로 돈다.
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
  // 두 번째 단계에서 테가 깨어나 불꽃이 바깥으로 솟는다.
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
  // 망토 자락은 바깥쪽에서만 움직인다.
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
  // 한 손은 창을 세워 짚고, 다른 손으로 검은 해를 끌어내린다.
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
  title(g,w,ym,idx===0?fs+3:fs+8,c,['대전 한빛탑 · 밤 열 시','고대신 김썬규','붉은 칸을 피하세요'][idx]);
  title(g,w,ym+min(h*.085,37),fs,light,['탑 위에 검은 해가 떴다.','“내가 지킨 땅이다. 물러서라.”','바닥이 터지기 전에 직접 움직이세요.'][idx]);
  g.restore();
}
D.sunArt={boss:boss,sky:sky,intro:intro,eclipse:eclipse};
})(DS);
