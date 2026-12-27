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
      b(iron,[8,81,24,77,33,88,22,95,11,95]);
      p(night,[15,85,26,81,28,86,18,90]);l(brass,[12,94,23,94,32,88],3);
      l(lit,[22,93,31,87]);l(edge,[16,86,25,82]);g.restore();
    }
    // 복갑의 빗살과 어깨받이
    b(night,[-1,49,27,49,27,68,19,88,0,92]);
    for(j=0;j<3;j++){
      move(g,j*3,-j*6);
      b(iron,[-1-j*3,74,18,70,17,77,2,83,-1-j*3,84]);
      p(ink,[2,80,18,72,15,77]);l(amber,[2,82,16,76]);g.restore();
    }
    b(brass,[9,56,20,44,33,43,41,39,46,28,49,43,44,56,51,59,39,62,34,69,26,64,21,59]);
    p(gold,[22,48,38,44,44,39,46,32,47,44,41,53,30,61]);
    p(night,[21,51,36,48,45,41,40,53,31,62,27,60]);
    p(iron,[28,55,38,49,33,56]);l(lit,[25,47,38,44,44,38,46,32],1.5);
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
function face(g,b,p,l,jewel){
  b(night,[0,16,14,20,20,30,20,46,13,54,0,60,-13,54,-20,46,-20,30,-14,20]);
  mirror(g,function(s){
    var lit=s<0?sun:gold;
    // 불길을 휘감는 초승달 모양의 관
    b(brass,[4,29,17,22,22,23,30,18,32,8,36,21,32,31,24,36,15,37]);
    p(gold,[17,28,28,23,32,16,32,24,25,31,17,33]);
    p(lit,[17,28,28,22,32,14,32,19,28,25]);
    p(shade,[31,29,27,33,19,35,27,30]);
    b(shade,[18,30,26,35,25,45,29,50,21,49,26,55,15,53,14,44]);
    p(red,[19,31,23,38,21,45,26,49,18,46]);l(gold,[25,37,22,44,26,49]);
    jewel(18,42,4);
    p(iron,[0,18,11,19,16,24,17,34,11,37,0,34]);
    b(gold,[2,27,8,13,17,8,13,20,19,28,17,33,5,34]);
    p(brass,[7,28,12,15,12,21,18,28,15,31,8,31]);p(ink,[10,26,12,20,15,28]);
    p(lit,[6,24,9,14,15,10,10,17]);
    // 화난 눈썹 · 새 부리처럼 날을 세운 얼굴 가리개
    p(ink,[0,34,18,33,17,44,7,48,0,52]);
    p(amber,[1,39,7,31,22,28,15,36,4,41]);
    p(lit,[3,38,7,32,20,29,15,32,8,34]);
    p(brass,[17,33,13,37,5,40,12,36]);
    b(brass,[3,49,14,43,16,46,12,54,4,59,0,56]);
    p(amber,[5,50,14,45,12,49,6,55]);l(lit,[6,50,14,45],1.4);
    p(night,[6,54,13,50,10,54,5,57]);p(sun,[8,51,10,50,6,55]);
  });
  b(amber,[0,1,7,20,5,31,0,39,-5,31,-7,20]);p(gold,[0,4,0,34,-5,23]);
  p(shade,[0,9,4,23,0,33,-4,23]);p(flame,[0,14,2,22,0,27,-2,22]);p(sun,[0,12,1,24,-1,23]);
  jewel(0,29,4);b(iron,[0,37,5,47,0,58,-5,47]);
  p(gold,[0,38,0,52,-4,47]);p(brass,[0,40,4,47,0,52]);
  l(amber,[-7,56,0,62,7,56],2);p(gold,[0,57,3,59,0,62,-3,59]);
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
  if(!layers)layers={body:plate(body),head:plate(face),hand:plate(function(g,b,p,l,jewel){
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
  g.drawImage(a.body,-76,0);
  var dy=-breath+Math.round(hit*2);
  g.drawImage(a.head,-76,dy);
  move(g,0,dy);
  var blink=calm?0:rise(.96,1,cos(t*1.8));
  mirror(g,function(){
    glow(g,9,41,10,c,.88+.1*beat);
    path(g,c,[2,42,15,37,11,44,5,45]);
    if(blink<.8){
      path(g,light,[3,42,14,38,10,42.5-blink,6,43]);
      if(ph>1||cast>.3)path(g,hot,[5,42,30,39+beat*1.5,14,42]);
    }
  });
  glow(g,0,28,8,c,.76);spark(g,0,28,2+cast,light);
  g.restore();
  glow(g,0,69,16,c,.58+.36*cast);ring(g,0,69,6,flame,1.3);
  spark(g,0,69,3+3*cast+beat*.6,hot);
  mirror(g,function(side){
    var turn=side<0?0:1.6,f=calm?0:sin(3.3*t+turn),u=cast*cast;
    var dx=Math.round(37+15*cast+2*f),dy=Math.round(74+3*f-33*u);
    move(g,dx,dy,-.21+.38*u);
    g.drawImage(a.hand,-76,-24);
    fire(g,0,-9,5+5*cast+ph*.7,t+turn,c,calm);
    if(cast>.52)spark(g,0,-9,16*rise(.52,1,cast),light);
    g.restore();
  });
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
  title(g,w,ym+min(h*.085,37),fs,light,['탑 위에 검은 해가 떴다.','“내 빛을 가릴 자가 누구냐.”','바닥이 터지기 전에 직접 움직이세요.'][idx]);
  g.restore();
}
D.sunArt={boss:boss,sky:sky,intro:intro};
})(DS);
