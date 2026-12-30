// 젖병은 맞은 자리에서 통통 튀고, 뜨거운 울음은 다섯 번 땅을 울린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#201334',plum='#9b1645',red='#f33342',pink='#ff84ac',fire='#ff7620',gold='#ffcb26',sun='#fff596',
    navy='#253977',blue='#277be8',sky='#63e7ff',milk='#fffdf1',aqua='#b2f6ff';
function read(c,ev,i){
  var a=c.toysplash,v=c.V,b=M.readScorch(c,ev,i,bite,ember,rattle);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var deep=a.big&&a.end;
  c.boom(a.big?'shout':'punch').shake(deep?.45:a.big?.18:.27).stop(deep?.085:a.big?.02:.05);
  if(v.calmN)return;
  c.light(c.ux,c.uy,deep?62:36,a.big?fire:sky,.64,.34);
  if(M.compactCast(v))return;
  if(a.end)c.flash(milk,deep?.1:.055);
  if(deep)c.wash(fire,.09,.59);
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j];
    c.burst(h.x/16-.5,h.y/16-.5,a.big?[fire,sun,red]:[milk,sky,gold],deep?7:a.big?2:5,
      {spd:deep?77:52,up:51,grav:160,life:.47,size:2.3});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('huidong',big),{guest:'huidong',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'울음 다섯 번에 뜨거운 눈물 터뜨리기':'젖병과 장난감을 던져 통통 튕기기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+(big?.67:1)).castPose(big?fire:sky).sfx(big?'ready':'swoosh');
      var a=M.bindVolley(c,'toysplash',big,read);
      a.links=[];a.s=c.u.face<0?-1:1;
      if(big)a.heat=c.S.eff.find(function(o){return o.s==='burn';}).p;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,big?'shake':'hop',big?c.e.dur:.35,big?2:6);
      for(var j=0;j<2;j++)c.fx('toysplash',{a:a,L:j,dur:c.e.dur+(big?.95:1.35)});
    }
  });
});
// 젖병, 오리, 딸랑이, 팽이, 블록, 공갈 젖꼭지. 작은 원본에 한 번만 찍어 두고 몸과 따로 돌린다.
var colors={'#':ink,d:navy,b:blue,s:sky,a:aqua,w:milk,m:plum,r:red,p:pink,o:fire,y:gold,h:sun,t:'#16bb9b',g:'#7bff9d'};
var art=[
 ['.....###.....','....#hyo#....','....#wyo#....','....#hyo#....','...#hhyyo#...','..#hyyooyo#..',
  '.###########.','#assssssssbb#','#sbbbbbbbbbd#','.###########.','.#awaaaaaab#.','#swaaaaaaabs#',
  '#awassssbbbs#','#awasaaaassb#','#awwwwaaasbb#','#awwwwwwwasb#','#awwwwwwbbbs#',
  '#awwwwwwwasb#','#awwwwwwwasb#','#awwwwwwbbbs#','#awwwwwwwasb#','#sawwwwwwasb#','.#saaaaassb#.','..#########..'],
 ['.......######....','......#hwhhhy#...','.....#hwyyyyyy#..','.....#hyyyy#hy#..','.....#yyyypyyy###',
  '.....#yyypyyyoorro#','..#...#yyyyoorrro#','.#y##.#oyyyyo###.','#hyyh#hyyyyyyy#..',
  '#yyyyhhhhyyyyyy#.','#oyyhyhyyyyyyyy#.','.#oyyyooyyoyyyo#.','.#oyyyyoooyyyyo#.','..#ooyyyyyyyoo#..','...##ooooooo##...','.....#######.....'],
 ['....#####....','..##hpppr##..','.#whppprrr#.','.#wppprrrrm#.','#hppprrrrmmr#','#wwwwhhhhyyy#',
  '#yyyyyyyyooo#','#assssssbbbd#','.#asbbbbbbd#.','.#bsbsbsbd#..','..##bdddd##..','....#####....','.....#y#.....',
  '.....#y#.....','.....#o#.....','.....#o#.....','....##o##....','...#hyhyo#...','...#y###o#...','...#y###o#...','....#yyo#....','.....###.....'],
 ['......###......','.....#hyo#.....','.....#hyo#.....','...#########...','..#waassssbb#..',
  '.#wwssbbbbbbd#.','#hhhhhhhhhyyyy#','#yyyyyyyyyoooo#','.##prrrrrrmm##.',
  '...#prrrrmm#...','....#rrrrm#....','.....#yyo#.....','......#o#......','......###......'],
 ['...###########.','..#wgggggggggt#','.############t#','#wgggggggggg#t#','#gtttttttttg#t#',
  '#gtwwwhhhhtg#t#','#gtwwhrrhhtg#t#','#gtwhrprrhtg#t#','#gthrrrrrrtg#t#','#gthhrrrrhtg#t#','#gthhhrrhhtg#t#',
  '#gtttttttttg#t#','#ggggggggggg##.','#############..'],
 ['.......#######.......','.....##hhyyyo##......','....#hhy####oyo#.....','....#wy#....#yo#.....','....#hy#....#yo#.....',
  '....#yo#....#oo#.....','.....#oy####oo#......','...###############...','.##wwaasssssssssbb##.','#awwaassbbbbbbbbbbbd#',
  '#asbbbbbddddddddddbd#','#sbbdddpppppppddddbd#','.##dd#phhhhyyyr#dd##.','...###pwhhyyyyr###...','......#whyyoor#......','.......#hyyoor#......',
  '.......#hhyyor#......','.......#hyyyor#......','........#ooor#.......','.........###.........']
],cache=[];
function sprite(g,j,x,y,a,z){
  if(z<=0)return;
  var cv=cache[j];
  if(!cv){
    var rows=art[j];cv=cache[j]=document.createElement('canvas');
    cv.width=Math.max.apply(null,rows.map(function(r){return r.length;}));cv.height=rows.length;
    var ctx=cv.getContext('2d');
    for(var i=0;i<rows.length;i++)for(var k=0;k<rows[i].length;k++){
      var c=colors[rows[i][k]];if(c){ctx.fillStyle=c;ctx.fillRect(k,i,1,1);}
    }
  }
  place(g,x,y,a,z);g.imageSmoothingEnabled=false;g.drawImage(cv,-cv.width*.5,-cv.height*.5);g.restore();
}
// 윗니와 아랫니가 물리는 순간까지 벌렸다가 닫는다.
function teeth(g,open,hot){
  for(var s=-1;s<=1;s+=2){
    place(g,0,-s*open,0,1);g.scale(1,s);
    poly(g,ink,[-9,2,-8,-2,-5,-5,5,-5,8,-2,9,2,6,1,4,2,0,1,-4,2,-6,1]);
    poly(g,hot?red:pink,[-8,1,-7,-2,-4,-4,4,-4,7,-2,8,1]);
    poly(g,milk,[-7,0,-6,-2,-4,-2,-4,0,-3,0,-3,-3,-1,-3,0,0,1,-3,3,-3,3,0,4,0,4,-2,6,-2,7,0,3,1,-3,1]);
    g.restore();
  }
}
function bite(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step);
  place(g,5+m.walk*.68+m.jab,-6+.8*m.hit,.28*m.walk+.39*m.hit-.36*m.jab,.54+.11*m.hit);
  g.globalAlpha*=ramp(4*w.u.st.mark.t/w.seam.full);
  teeth(g,2+2*m.jab-1.2*m.hit+.36*sin(m.t*8),a.big);g.restore();
}
function ember(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step);
  place(g,-5+.63*m.walk-m.jab,-2+m.hit,-.35+.25*m.walk-.56*m.jab+.74*m.hit,.5+.12*m.hit);
  g.globalAlpha*=ramp(4*w.u.st.burn.t/w.cinder.full);
  drop(g,0,0,0,.89+.1*sin(15*m.t),true);g.restore();
}
function rattle(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step);
  if(!front){
    if(a.big)sprite(g,5,-4-m.jab,-6+m.walk+.7*m.hit,-.72+m.walk*.16-.56*m.jab+.44*m.hit,.39);
    return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose),r=.48+h.angle+.29*m.walk+1.27*m.jab-.92*m.hit+.1*sin(m.t*7);
  place(g,h.x+1+m.jab,h.y+.7*m.walk,r,.5*h.z);
  sprite(g,a.big?2:0,0,-5,0,1);
  if(m.jab)stroke(g,-8,-16,12,-9,10,8*m.jab,a.big?fire:blue,milk);
  g.restore();
}
function flash(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-1,0,-.4,-.2,-.7,-.8,-.16,-.48,0,-1.3,.26,-.46,.86,-.69,.53,-.13,1.23,0,.3,.2,.47,.78,0,.52,-.6,.9,-.37,.14]);
  poly(g,milk,[-.73,0,-.12,-.16,0,-.89,.18,-.14,.75,0,.14,.17,0,.76,-.17,.15]);g.restore();
}
function drop(g,x,y,a,z,hot){
  place(g,x,y,a,z);
  poly(g,hot?plum:navy,[0,-14,3,-9,6,-4,6,1,4,4,0,6,-4,4,-6,1,-6,-4,-3,-9]);
  poly(g,hot?fire:blue,[0,-11,5,-3,5,1,3,4,-3,4,-5,1,-5,-3]);
  poly(g,hot?gold:sky,[0,-8,4,-2,3,2,-2,3,-4,0,-3,-4]);
  oval(g,-1.7,-2,1.4,2.6,milk);g.restore();
}
// 울음은 땅을 타고, 물방울은 튀어 오른다. 안팎의 톱니가 함께 번진다.
var rim=[];
for(var n=0;n<=40;n++)rim.push([cos(pi*n/20),sin(pi*n/20)]);
function wave(g,x,y,r,h,w,c){
  if(w<.1)return;
  place(g,x,y,0,1);g.scale(1,h);g.fillStyle=c;g.beginPath();
  for(var i=0;i<rim.length;i++){
    var d=r+(i%2?2:-2);g.lineTo(d*rim[i][0],d*rim[i][1]);
  }
  for(i--;i>=0;i--){
    d=r-w+(i%2?2:-2);g.lineTo(d*rim[i][0],d*rim[i][1]);
  }
  g.fill();g.restore();
}
function floor(g,a,b,t,age,small){
  var k=a.end?1-ramp(age/.8):1;
  g.save();g.globalAlpha*=k;
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i],x=z[0]*16+8,y=z[1]*16+12;
    oval(g,x,y,8,4,ink);oval(g,x,y,7,3,a.big?fire:sky);oval(g,x,y,5,2,navy);
  }
  if(a.big){
    var start=Math.max(0,a.taps.length-(small?1:3));
    for(i=start;i<a.taps.length;i++){
      var q=sat((t-(a.taps[i].at-a.at))/.73),d=11+89*q;
      wave(g,a.x,a.y,d,.65,11*(1-q),red);wave(g,a.x,a.y,d,.65,5*(1-q),sun);
    }
  }
  if(b)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i],f=sat(age/(a.end?.58:.3)),r=8+out(f)*(a.end?18:8);
    wave(g,h.x,h.y+5,r,.51,5*(1-f),a.big?gold:milk);
  }
  g.restore();
}
// 0.05초에 적 다섯이 한꺼번에 맞는다. 튕기는 장난감은 처음 닿은 자리에 남겨 다음 피해처럼 보이지 않게 한다.
function toys(g,a,b,t,small,v){
  var hits=b?b.hits:a.tiles;
  for(var i=0;i<hits.length;i++){
    var h=hits[i],j=b?h.j:i,x=b?h.x:h[0]*16+8,y=b?h.y:h[1]*16+6;
    if(!b){
      var u=sat(t/a.times[0]),fan=(i-(hits.length-1)*.5)*(1-u);
      sprite(g,j,a.x+(x-a.x)*u+9*fan,a.y+(y-a.y)*u-12*sin(pi*u)-9+fan*fan,.43*fan+1.5*a.s*u,.86);continue;
    }
    var f=sat(t/(.71+.04*j)),d=sat((t-.71-.04*j)/.34),z=1-ramp(d),rank=0;
    for(var k=0;k<hits.length;k++)if(hits[k].x<x||hits[k].x===x&&hits[k].y<y)rank++;
    // 가까이 선 적끼리도 소품이 겹치지 않게 가로 순서대로 펼치고 화면 끝에서는 낮게 튕긴다.
    var s=rank-(hits.length-1)*.5,dx=19*s+4*a.s;
    var rise=Math.max(8,Math.min(48+5*(j%3),y-v.cam.y-24));
    var room=dx<0?x-v.cam.x:v.cam.x+v.W/v.k-x;
    dx=Math.sign(dx)*Math.min(Math.abs(dx),Math.max(7,(room-12)*.81));
    var dy=-rise*4*f*(1-f)-13*4*d*(1-d);
    var px=x+dx*(f+d*.23),py=y+dy-2,r=(j%2?-1:1)*a.s;
    if(!small){
      stroke(g,a.x,a.y-3,x,y,-26*a.s,7*(1-ramp(t/.37)),sky,milk);
      stroke(g,x,y,px,py,-4*r,6*(1-ramp(t/.47)),blue,milk);
      for(k=0;k<4;k++){
        u=sat(t*1.75-.08*k);if(u<=0||u>=1)continue;
        oval(g,x+u*(k-1.5)*22,y-4*u*(1-u)*(18+6*k),3*(1-u),4*(1-u),milk);
      }
    }
    if(t<.37)flash(g,x,y,16*(1-ramp(t/.37)),pink);
    if(t<.48){
      place(g,x,y,-.23*r,1.01*(1-ramp((t-.27)/.21)));
      teeth(g,2+9*(1-ramp(t/.19)),false);g.restore();
    }
    sprite(g,j,px,py,r*(.34+f*5.65+d*2),z*(.62+.96*sin(f*pi)+.33*d));
  }
}
// 울 때마다 두 줄기 눈물이 굵어지고, 마지막에는 솟던 물방울까지 불로 바뀐다.
function stream(g,x,y,side,t,k,age,end,small){
  var f=end?sat(age/.56):0,len=out(t/.42),lift=41+10*k+3*cos(t*13);
  if(!len||f>=1)return;
  place(g,x,y-7,0,1);g.scale(side,1);g.globalAlpha*=1-ramp(f);
  for(var i=0;i<3;i++){
    var w=[12,9,4][i]*(.73+.39*k);
    g.fillStyle=[navy,blue,sky][i];g.beginPath();
    for(var j=0;j<=16;j++){
      var q=f+(1-f)*len*j/16,d=lift*4*q*(q-1)+q*12;
      g.lineTo(3+51*q,d-w*(.3+.53*q));
    }
    for(;j-->0;){
      q=f+(1-f)*len*j/16;d=lift*4*q*(q-1)+q*12;
      g.lineTo(3+51*q,d+w*(.3+.53*q));
    }
    g.fill();
  }
  if(len<1)drop(g,3+51*len,lift*4*len*(len-1)+len*12,Math.atan2(4*lift*(2*len-1)+12,51)-pi/2,.75*k,false);
  for(i=0;i<(small?2:5);i++){
    q=(t*1.87+i*.2)%1;if(q>len||q<f)continue;
    drop(g,4+55*q,lift*4*q*(q-1)+q*12,Math.atan2(4*lift*(2*q-1)+12,55)-pi/2,.46+.4*q,end);
  }
  g.restore();
}
function cry(g,a,b,t,age,small){
  var n=a.taps.length,k=b?1-ramp(age/.31):sat(t/a.times[0]),end=!!a.end,x=a.x,y=a.y;
  for(var s=-1;s<=1;s+=2)stream(g,x,y,s,t,k,age,end,small);
  var q=b?sat((t-a.times[0])/.85):0;
  if(q<1){
    var z=(1.63+.36*k)*(1-ramp((q-.68)/.32));
    sprite(g,5,x-67*a.s*q,y-21-19*q*(1-q)*4,a.s*(.15*sin(t*28)-6*q),z);
  }
  if(!end){
    // 다음 울음은 이미 비어 버린 칸에도 닿는다. 터지는 그림은 이번에 실제로 맞은 적만 그린다.
    var u=sat(1-(a.times[n]-t)/.31);
    for(var j=0;j<a.tiles.length;j++){
      var p=a.tiles[j],dx=p[0]*16+8-x,dy=p[1]*16+5-y;
      var h=12+4*(j%3),r=4*u*(u-1);
      drop(g,x+dx*u,y+dy*u+h*r,Math.atan2(dy+4*h*(2*u-1),dx)-pi/2,.68+.52*sin(u*pi),n>1);
    }
  }
  if(!b)return;
  var f=sat(age/(end?.68:.31));
  if(f>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var o=b.hits[i],swing=(i+n)%2?1:-1;
    place(g,o.x,o.y,-.23*swing,1-ramp((f-.54)/.46));
    if(end){
      for(var j=0;j<(small?3:5);j++){
        var theta=-pi*.9+.64*j,d=out(f)*(29+10*(j%2));
        drop(g,d*cos(theta),d*sin(theta)+f*f*16,theta-pi/2+f*swing,.64+.34*(j%2),true);
      }
      teeth(g,2+13*(1-ramp(f*3.7)),true);
    }
    flash(g,0,0,(end?21:12)*(1-ramp(f*1.52)),end?fire:gold);
    if(!small)drop(g,swing*12*f,-(14+5*k)*4*f*(1-f),.7*swing,.81,n>2);
    g.restore();
  }
}
X.kind('toysplash',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),b=a.taps[a.taps.length-1];
  var t=still?.21:v.gclk-a.at,age=b?(still?.22:v.gclk-b.at):0;
  if(!p.L){floor(g,a,b,t,age,small);return;}
  if(b)for(var i=0;i<b.blocks.length;i++){
    var h=b.blocks[i];stroke(g,h.x-6,h.y-9,h.x-6,h.y+9,-9,7*(1-ramp(age/.31)),blue,milk);
  }
  if(a.big)cry(g,a,b,t,age,small);
  else toys(g,a,b,b?age:t,small,v);
}});
M.solo.huidong={floor:1,delay:.1,span:.94,
  scene:function(g,p){
    var a=p.toysplash,w=a&&a.source;
    if(!w||w.gone||a.cut||w.u.dead||w.u.veil)return;
    // 공통 새총 대신 시전자의 손과 양쪽으로 퍼지는 울음만 그린다.
    var r=10+7*p.pulse+14*p.tail;
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y-4,0,1);g.scale(s,1);
      stroke(g,r,-9,r,9,-9,6,a.big?red:blue,a.big?gold:milk);
      if(a.big)stroke(g,r+6,-14,r+6,14,-14,4,fire,sun);
      g.restore();
    }
    if(!a.end)sprite(g,2,p.x+a.s*5,p.y-3,.6*a.s*sin(p.t*21),.43);
  },
  draw:function(g,p,t,v){
    var a=p.toysplash;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 뜨거운 눈물이 떨어진 자리에 식어 가는 물결을 한 겹씩 더한다.
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],q=sat(t*1.3-.06*i),r=12+out(q)*23;
      wave(g,h.x,h.y+5,r,.49,7*(1-q),q<.45?fire:blue);
      wave(g,h.x,h.y+5,r-4,.49,3*(1-q),milk);
    }
  }
};
})(DS);
