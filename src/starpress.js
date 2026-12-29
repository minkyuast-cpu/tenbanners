// 첫 주먹이 패인 자리에 반대편 주먹을 꽂아 지층을 접는다. 이동해도 여진의 중심은 처음 겨눈 땅이다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#190e2a',wine='#672033',rust='#bb4325',fire='#ff7c27',gold='#ffcc38',sun='#fff396',white='#fffef4',
    navy='#221853',blue='#323e9f',violet='#7249de',lilac='#cd8fff',ice='#88f6ff';
function read(c,ev,i){
  var a=c.starpress,b=M.readVolley(c,ev,i,a.big&&anklet),v=c.V;
  if(!b)return;
  if(a.end&&a.big){
    a.slow=Object.keys(a.tags);
    M.wearLinked(c,a.slow,'snare',bracer);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var last=!!a.end,deep=last&&a.big;
  c.boom(deep?'thunderBig':'slam').shake(deep?.5:last?.34:.2).stop(last?.06:.03);
  if(v.calmN)return;
  c.light(a.x/16-.5,a.y/16-.375,deep?55:44,deep?lilac:sun,.71,.32);
  if(v.skLast[a.id]===c)M.windup(c,last?'sink':'back',last?.18:.26,last?4:3);
  if(deep&&!M.compactCast(v))c.wash(navy,.1,.8).flash(sun,.086);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nupi',big),{guest:'nupi',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'두 주먹으로 땅을 접어 은하 펼치기':'큰 주먹을 내리꽂아 땅 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.6).castPose(gold).sfx('swell');
      var a=M.bindVolley(c,'starpress',big,read);
      a.s=c.u.face<0?-1:1;a.slow=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      if(!c.calm)c.light(c.ux,c.uy,26,gold,.5,a.times[0]);
      M.windup(c,'back',a.times[0]-.04,5);
      c.fx('starpress',{a:a,L:0,dur:c.e.dur+1.72});
      c.fx('starpress',{a:a,L:1,dur:c.e.dur+.96});
    }
  });
});
// 손 안쪽. 말아 쥔 네 손가락의 높이와 그림자를 달리하고 그 위에 엄지를 눕힌다.
// 오른손과 왼손은 손등과 소매가 함께 돌아간다. 두 원본은 전투 사이에도 다시 쓴다.
var palms=[],rows=[
'.....##################.....',
'....#ddsssssssssaaaaaaa#....',
'...#dssaaaaaaalllllwwwaa#...',
'..#dsaaaaaaalllllllllllaa#..',
'..#saaaaalllllllllaaaaala#..',
'.#dsaaalllllllaaasssssaaa#..',
'.#dsaalllllaassdddddsssaal#.',
'.#dsaalllaasdd#####ddssaall#',
'.#dssaaassdd#alllllaasdsaal#',
'.#ddssssd##alwwwwlllaasssal#',
'.#dddddd#salwwlllaaaallllaa#',
'.#ddddd#dsaaalaasssaaaaaaas#',
'.#dssssd#dsssssdddddssaaass#',
'.#saaasdd######ddssddssssd#.',
'#salalasdsaaaasddsaasdddd#..',
'#saallaa#salllas#saalasdd#..',
'#saawlla#salllla#salllas#...',
'#saallla#salwwla#salwlas##..',
'#dsaaaas#salllla#salllas#a#.',
'.#dssss#dsaaaaas#saaaas#la#.',
'..#####.#dsssss#dsaass#laa#.',
'.........#dddd#.#sssd#ass#..',
'..........####...####.###...'
];
function palm(hot){
  if(palms[+hot])return palms[+hot];
  var cv=document.createElement('canvas');cv.width=28;cv.height=rows.length;
  var g=cv.getContext('2d'),color={'#':ink,d:hot?'#6f264d':wine,s:'#b84c32',a:'#ed844b',l:'#ffbd76',w:'#fff3c5'};
  for(var y=0;y<rows.length;y++)for(var x=0;x<rows[y].length;x++){
    var col=color[rows[y][x]];if(!col)continue;
    g.fillStyle=col;g.fillRect(x,y,1,1);
  }
  return palms[+hot]=cv;
}
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-1,0,-.24,-.21,0,-1.42,.22,-.2,1,0,.22,.21,0,1.42,-.24,.21]);
  g.fillStyle=white;g.fillRect(-.25,-.29,.5,.58);
  g.restore();
}
function fist(g,hot,k,small){
  // 펄럭이는 소맷자락은 주먹이 멎은 뒤에도 잠깐 아래로 쏠린다.
  var hi=hot?ice:sun,mid=hot?violet:blue,y=-31+k*6;
  poly(g,ink,[-9,-1,-11,-11,-9,-13,-12,y,12,y,10,-11,12,-9,10,0]);
  poly(g,'#6686c6',[-8,-2,-10,-11,-7,-12,-11,y+1,11,y+1,9,-11,11,-9,9,-2]);
  poly(g,'#c7d8ff',[-5,-4,-6,-9,-3,-11,-7,y+1,10,y+1,8,-11,10,-9,8,-4]);
  poly(g,white,[-4,y+1,9,y+1,7,-11,9,-9,5,-9,4,-14,1,-8,0,-21,-2,-14]);
  poly(g,blue,[-9,-10,0,-6,-1,-4,-8,-5]);
  poly(g,ink,[-12,-7,11,-6,12,2,10,4,-11,3]);
  poly(g,mid,[-11,-6,10,-5,11,1,9,3,-10,2]);
  poly(g,hi,[-11,-6,10,-5,10,-4,-11,-5]);
  poly(g,navy,[-10,0,10,-1,10,2,-10,2]);
  g.imageSmoothingEnabled=false;g.drawImage(palm(hot),-14,1);
  poly(g,ink,[-12,-1,12,0,12,3,-11,2]);
  poly(g,gold,[-11,0,11,1,11,2,-11,1]);
  poly(g,ink,[-4,-3,0,-7,4,-3,4,0,0,4,-4,0]);
  poly(g,gold,[-3,-3,0,-6,3,-3,3,0,0,3,-3,0]);
  oval(g,0,-1.5,2.2,2.3,hot?navy:rust);
  star(g,0,-1.5,hot?3.7:2,hi);
  if(small)return;
  // 손끝이 닿을 때 마디 네 곳을 따라 빛이 번진다.
  for(var i=0;i<4;i++){
    var x=i*7-10;
    stroke(g,x-3,19,x+3,19,3,1+k*2,hot?lilac:fire,hi);
  }
}
function swing(g,a,t,j,dt,small,still){
  var deep=!!j,s=j?-a.s:a.s,b=a.taps[j];
  var start=j?a.taps[0].at-a.at+.079:0;
  if(!still&&(t<start||b&&dt>.34))return;
  var q=still?.54:b?1:sat((t-start)/(a.times[j]-start)),drop=q*q*q;
  var recoil=b&&!still?ramp((dt-.085)/.255):0,hit=b&&!still?1-ramp(dt/.18):0;
  var x=-35*(1-drop)-7*sin(pi*q)-13*recoil,y=8-(1-drop)*43-7*sin(pi*q)-26*recoil+3*hit;
  var size=(deep?1.82:a.big?1.57:1.47)*(still?.74:.85+.15*q);
  place(g,a.x,a.y,0,1);g.scale(s,1);g.translate(x,y);g.rotate(-.53-.27*(1-drop)+.1*hit);
  g.globalAlpha*=1-recoil;
  g.scale(size*(1+.09*hit),size*(1-.1*hit));g.translate(0,-23);
  if(!still)for(var side=-1;side<=1;side+=2){
    var h=side*13;
    poly(g,deep?violet:fire,[h,-37,h+side*5,4,h,19,h-side*4,8]);
    stroke(g,h,-37,h,18,-side*7,3,deep?ice:gold,white);
    if(!small){
      stroke(g,h*1.33,-44+15*q,h*1.17,7,-side*3,1.4,deep?lilac:sun,white);
      star(g,h*1.33,-25+30*q,1.8,deep?ice:gold);
    }
  }
  fist(g,deep,hit,small);g.restore();
}
// 주먹을 찍은 자국이 벌어지며 양쪽 지층이 서로 마주 본다. 금이 벌어진 만큼만 별판이 보인다.
// 별이 함께 돌기 때문에 위치는 한 번만 구하고 같은 빛끼리 한 번에 칠한다.
var sky=[[],[]];
for(var m=0;m<22;m++){
  var radius=14+1.85*m;
  sky[m%3?1:0].push(cos(m*2.4)*radius,sin(m*2.4)*radius);
}
function galaxy(g,k,t,small){
  if(k<=0)return;
  g.save();g.scale(k,k*.48);
  oval(g,0,0,65,61,ink);oval(g,0,0,61,57,blue);oval(g,0,0,59,55,navy);
  g.rotate(-t*4);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    stroke(g,-2,-4,52,7,-48,17,violet,lilac);
    stroke(g,1,-6,50,5,-39,7,ice,white);
  }
  if(!small)for(i=0;i<sky.length;i++){
    var points=sky[i];
    g.fillStyle=i?white:gold;g.beginPath();
    for(var j=0;j<points.length;j+=2)g.rect(points[j],points[j+1],1.8,3);
    g.fill();
  }
  oval(g,0,0,14,14,gold);oval(g,0,0,10,10,white);
  g.restore();
}
function earth(g,a,b,dt,small,still){
  if(!b||!b.hits.length)return;
  var deep=a.big&&a.end,q=still?1:out((dt+.03)/.3),spread=deep?1.34:1;
  var fold=deep?(still?.7:out(dt/.29)*(1-ramp((dt-.39)/.65))):0;
  var fade=a.end?1-ramp((dt-.71)/.94):1;
  if(!fade)return;
  place(g,a.x,a.y+6,0,1);g.globalAlpha*=fade;
  galaxy(g,fold,still?0:dt,small);
  var n=small?6:10;
  for(var j=0;j<n;j++){
    var angle=2*pi*j/n+.14,dx=cos(angle),dy=sin(angle),d=(37+j%3*4)*spread*q;
    var x=dx*d,y=dy*d*.54,lift=still?0:sin(pi*sat(dt/.45))*9;
    stroke(g,0,0,x,y,j%2?6:-5,5,ink,deep?lilac:gold);
    if(!small)stroke(g,x*.62,y*.62,x*.8+dy*9,y*.85-dx*6,1,2,ink,fire);
    var rise=lift+fold*(dy<0?24:9);
    place(g,x,y-rise,dx*(.28+fold*.64),q*(.65+.48*fold));
    poly(g,ink,[-10,-3,-6,-7,5,-7,10,-3,8,3,3,6,-8,4]);
    poly(g,deep?blue:rust,[-9,-2,9,-2,7,2,3,5,-7,3]);
    poly(g,deep?violet:fire,[-9,-3,-5,-6,5,-6,9,-3,4,0,-7,-1]);
    poly(g,deep?ice:sun,[-9,-3,-5,-6,5,-6,-4,-5,-7,-2,1,-1,-7,-1]);
    if(!small)poly(g,ink,[0,-6,-2,-3,1,-2,-1,4,3,-2,0,-3]);
    g.restore();
  }
  g.restore();
  if(still)return;
  // 한 칸만 밀렸을 때도 자국이 그보다 더 뻗지 않게 실제 도착 칸을 쓴다.
  var mark=1-ramp((dt-.25)/.56);
  for(j=0;j<b.push.length&&mark>0;j++){
    var h=b.push[j],u=out(dt/.21);
    stroke(g,h.x,h.y,h.x+u*h.dx,h.y+u*h.dy,1,9*mark,ink,deep?ice:gold);
    stroke(g,h.x,h.y,h.x+u*h.dx,h.y+u*h.dy,-2,3*mark,deep?violet:rust,white);
  }
}
function shock(g,a,b,dt,small){
  if(!b||dt>=.89)return;
  var deep=a.big&&a.end,u=out((dt+.021)/.29),k=1-ramp(dt/.43),n=small?6:12;
  if(b.hits.length)for(var i=0;i<n;i++){
    var q=2*pi*i/n+.21,d=u*(deep?74:55)*(i%2?.8:1),x=d*cos(q),y=.62*d*sin(q);
    var rise=sin(pi*sat(dt/.66))*(i%2?19:8);
    if(k)stroke(g,a.x+x*(1-k),a.y+5+y*(1-k),a.x+x,a.y+y+5-rise,4,13*k,deep?violet:fire,deep?ice:sun);
    star(g,a.x+x,a.y+y+5-rise,(i%2?3:5)*(1-ramp(dt/.89)),i%2?gold:deep?ice:fire);
  }
  if(dt>.28)return;
  for(i=0;i<b.blocks.length;i++){
    var h=b.blocks[i];star(g,h.x,h.y,4*k,ice);
  }
  for(i=0;i<b.hits.length;i++){
    h=b.hits[i];
    star(g,h.x,h.y,8*(1-ramp(dt/.28)),deep?ice:gold);
  }
}
X.kind('starpress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;
  if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-a.at,d=b?v.gclk-b.at:0;
  var still=v.calmN,small=M.compactCast(v);
  if(!p.L){
    if(!b)oval(g,a.x,a.y+6,still?16:8+15*ramp(t/a.times[0]),8,'#24133288');
    else earth(g,a,b,d,small,still);
    return;
  }
  if(!a.end||d<.34||still){
    if(!still||!a.big||!b)swing(g,a,t,0,b?v.gclk-a.taps[0].at:0,small,still);
    if(a.big&&b)swing(g,a,t,1,a.end?d:0,small,still);
  }
  if(!still)shock(g,a,b,d,small);
}});
// 느려진 발목의 별과 주먹을 하나씩 잇는다. 먼저 풀린 발목에서는 별이 떠오르지 않는다.
M.solo.nupi={floor:0,delay:.065,span:.86,
  scene:function(g,p){
    var a=p.starpress;
    if(!a||a.end||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*30,a.y+4,a.x+s*8,a.y+8,s*10,4,blue,gold);
  },
  draw:function(g,p,t,v){
    var a=p.starpress,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||M.compactCast(v))return;
    for(var j=0;j<a.slow.length;j++){
      var z=v.vu[a.slow[j]],r=z&&M.worn(v,z,'snare');
      if(!r||r.a!==a)continue;
      var u=ramp((t-.03*j)/.7),h=sin(pi*u);
      if(u===0||u===1)continue;
      var dx=(w.x-z.x)*16,dy=(w.y-z.y)*16-8;
      var x=z.x*16+8+dx*u+(j%2?-14:14)*h,y=z.y*16+13+dy*u-21*h;
      stroke(g,x-dx*.25,y-dy*.25+9,x,y,-8,5*h,violet,ice);star(g,x,y,5*h,gold);
    }
  }
};
function pose(w,v,step){
  return {walk:v.calmN?0:step===1?1:step===2?-1:0,hit:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),
    jab:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t))};
}
function bracer(g,a,w,v,front,name,act,step){
  if(!front)return;
  var m=pose(w,v,step),h=M.wrist(a,name,v.calmN?'':act);
  var aim=m.jab?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  var tilt=(h.angle-.48+.25*m.walk)*(1-m.jab)+aim*m.jab-.71*m.hit;
  place(g,h.x-m.hit,h.y+.86*m.walk-2*m.hit,tilt,h.z);
  if(m.jab)stroke(g,-4,-3,17,0,7,6*m.jab,violet,ice);
  g.translate(m.jab*7,0);
  poly(g,ink,[-3,-3,1,-4,6,-4,8,-2,8,3,3,4,-3,3]);
  poly(g,blue,[-2,-2,6,-3,7,-2,7,2,3,3,-2,2]);
  poly(g,gold,[-1,-3,1,-3,1,3,-1,3]);
  for(var j=0;j<3;j++){g.fillStyle=j?lilac:ice;g.fillRect(5+j%2,-2.5+2*j,2,1.5);}
  star(g,3,0,2.3+m.jab*2,gold);g.restore();
}
function anklet(g,a,w,v,front,name,act,step){
  var m=pose(w,v,step);
  place(g,1+2*m.walk+2*m.jab,-1-m.hit,.15*m.walk+.42*m.jab-.51*m.hit,1);
  poly(g,ink,[-8,-1,-3,-3,7,-2,8,1,0,2,-7,1]);
  poly(g,violet,[-7,-1,-3,-2,6,-1,5,1,-6,0]);
  var x=v.calmN?-4:5*cos(v.gclk*3);
  star(g,x,-1,2.3+m.hit,ice);star(g,-x,0,1.5,gold);g.restore();
}
})(DS);
