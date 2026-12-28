// 뿔피리의 금테가 울리면 앞발부터 달린다. 밀어낸 자리와 아군에게 돌려준 힘은 마지막 박자에서 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp;
var ink='#241728',clay='#984334',bronze='#cb6b29',gold='#ffc333',sun='#fff794',white='#fffeef',
  teal='#084739',green='#00a675',mint='#7affc9',sand='#ffc977',steel='#a1c2cd';
function read(c,ev,i){
  var a=c.hornrun,e=ev[i],v=c.V,ids=e.ids||[];
  var b={n:a.beats.length,group:e.i,at:v.gclk,hits:[],tracks:[],gifts:[]};
  a.beats.push(b);
  if(e.last){a.end=b;a.x=c.ux*16+8;a.y=c.uy*16+8;}
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0&&!w.u.dead)b.gifts.push({id:h.id,n:h.v});
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0&&h.series===c.qid)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    // 뒤가 막혀 한 칸도 못 가도 밀기 사건이 온다. 그때는 발굽 자국을 내지 않는다.
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.tracks.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!b.hits.length)return;
  if(!e.last){
    if(e.t==='beat')c.sfx('cav_gallop').shake(.13);
    return;
  }
  c.boom('quakeHit').shake(a.big?.44:.31).stop(a.big?.08:.06);
  if(!c.calm)c.light(c.ux,c.uy,45,sand,.67,.38).flash(sun,a.big?.08:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('eomer',big),{guest:'eomer',tier:big?5:4,own:1,
    motion:big?'동틀 때 일곱 마리가 달려와 빛 나누기':'뿔피리를 불고 말 세 마리로 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.12).castPose(gold).sfx('shout');
      var a=M.bindCast(c,'hornrun',read,{beats:[],big:big,s:c.u.face<0?-1:1,
        span:c.e.dur,times:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('hornValley',{a:a,dur:a.span+.95});
      c.fx('hornRide',{a:a,dur:a.span+.95});
    },cancel:M.cancelCast
  });
});
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-1,y-1,x,y-r*1.45,x+1,y-1,x+r,y,x+1,y+1,x,y+r*1.45,x-1,y+1]);
}
// 뿔 안쪽의 짙은 나뭇결과 금테 두 겹. 손잡이 아래 술만 소리보다 늦게 흔들린다.
var bell=[
'...................#####',
'.................##sssww##',
'................#swtttgggw#',
'................#grrrrrttg#',
'................#agttttgga#',
'................#swggggaa#',
'................#wwssgga#',
'................#wwwwfsb#',
'...............#swwffbb#',
'..###..........#mddggbb#',
'.#wsg#........#mdddmga#',
'.#gaaw#......#smmddgg#',
'..##wwf######swwsmga#',
'....#wwfwgswwwwffbb#',
'.....#bffgwwwwwfb#',
'......##bgwffbbb#',
'........#gaabb##',
'.........#####'
],paint={'#':ink,s:sun,w:white,t:clay,g:gold,a:bronze,r:ink,f:'#f7dda6',b:'#c29463',m:mint,d:teal};
function horn(g,x,y,s,t,big,still){
  var q=still?1:out((t+.028)/.22),fade=still?1:1-ramp((t-.3)/.23);
  if(!fade)return;
  place(g,x,y-32+9*(1-q),0,1);g.scale(s,1);g.rotate(.31*(1-q));
  g.globalAlpha*=fade;g.scale(1.48+.52*q,1.48+.52*q);
  var k=still?0:sin(t*19)*3;
  stroke(g,-9,1,-4,7,7,1.2,bronze,gold);
  poly(g,teal,[-4,7,-1,7,-2+k,13,-3+k,11,-6+k,13]);
  poly(g,big?white:mint,[-4,7,-3,7,-3+k,11,-6+k,13]);
  for(var j=0;j<bell.length;j++)for(var i=0;i<bell[j].length;i++){
    var col=paint[bell[j][i]];if(col){g.fillStyle=col;g.fillRect(i-14,j-9,1.04,1.04);}
  }
  if(!still)for(i=0;i<3;i++){
    var f=(t*3+i/3)%1,r=7+f*14;
    g.save();g.globalAlpha*=1-f;
    stroke(g,11+r,-4-r,12+r,1+r*.4,-6,1.4,big?gold:mint,white);g.restore();
  }
  star(g,11,-5,2.8,big?sun:white);g.restore();
}
var chestnut=['#722e21','#c05c2c','#ffb357','#4e2331'],bay=['#452432','#80412e','#e87b39','#32182a'],
  pearl=['#67819b','#d9e7df',white,'#91d4d8'];
// 4박의 접지 위치와 무릎 꺾임. 발은 한동안 땅을 뒤로 밀고, 공중에서만 무릎을 접는다.
var fore=[[12,13,20,19],[8,17,12,22],[2,16,1,22],[-2,14,-10,19],[5,11,-5,12],[12,8,4,11],[13,7,17,11],[14,10,23,13]];
var hind=[[-13,12,-22,18],[-10,11,-19,15],[-4,12,-9,15],[4,11,1,18],[9,12,10,22],[2,14,0,22],[-8,14,-11,21],[-12,12,-22,17]];
function leg(g,c,front,near,step){
  var p=(front?fore:hind)[step%8],x=front?10:-11,k=x+p[0],h=p[1],u=x+p[2],v=p[3];
  poly(g,ink,[x-5,-5,x+5,-5,k+2,h,u+2,v,u+5,v+3,u-2,v+3,k-2,h]);
  poly(g,near?c[1]:c[0],[x-4,-4,x+4,-4,k+1,h,u+1,v,u-1,v,k-1,h]);
  poly(g,near?sun:bronze,[u-2,v,u+2,v,u+3,v+2,u-2,v+2]);
}
function horse(g,x,y,s,size,t,c,small){
  var z=Math.floor(t*29)%8,lift=2*cos(z*pi/2),wave=sin(z*pi/4)*4;
  place(g,x,y,0,size);g.scale(s,1);
  g.save();g.globalAlpha*=.56;oval(g,0,1,27,3,ink);g.restore();
  if(!small){
    for(var j=0;j<5;j++){
      var f=(t*3.3+j*.21)%1,d=-17-f*59,h=2-f*(7+j*2),r=2+f*10;
      g.save();g.globalAlpha*=.77*(1-f);
      poly(g,j%2?sand:bronze,[d-r,h,d-r*.7,h-r*.7,d,h-r,d+r,h,d,h+3]);
      g.fillStyle=sun;g.fillRect(d-7,h-4,r*.62,1.6);g.restore();
    }
    stroke(g,-73,-15,-11,-12,2,2.1,bronze,sun);
  }
  g.translate(0,-25+lift);
  leg(g,c,false,false,z+1);leg(g,c,true,false,z+7);
  poly(g,ink,[-16,-8,-24,-11,-37,-7+wave,-47,-9+wave,-39,-2+wave,-43,1+wave,-25,-2,-16,2]);
  poly(g,c[3],[-17,-6,-25,-9,-36,-5+wave,-42,-6+wave,-36,-2+wave,-24,-4,-17,0]);
  poly(g,c[2],[-17,-6,-25,-9,-36,-5+wave,-25,-7]);
  leg(g,c,false,true,z);leg(g,c,true,true,z);
  // 목과 갈기를 앞으로 뻗고 턱만 상하로 젓는다.
  poly(g,ink,[-19,2,-19,-6,-14,-11,-5,-10,6,-11,16,-23,25,-22,25,-14,18,-7,17,1,12,6,1,8,-10,6,-15,8]);
  poly(g,c[0],[-17,2,-17,-6,-13,-9,5,-8,19,-21,23,-19,15,-6,15,1,10,5,0,6,-10,4,-15,6]);
  poly(g,c[1],[-17,-1,-15,-7,-12,-9,4,-8,17,-20,21,-19,13,-9,13,-2,7,3,-8,1,-14,4]);
  poly(g,c[2],[-17,-3,-15,-7,-12,-9,-6,-8,-13,-6]);
  poly(g,c[2],[9,-9,16,-18,20,-18,14,-11,10,-2]);
  poly(g,ink,[21,-21,16,-25,6,-21,-6,-22+wave,1,-17,-6,-14,9,-13,15,-19]);
  poly(g,c[3],[19,-21,15,-24,7,-19,-1,-20+wave,5,-17,1,-15,9,-15,15,-20]);
  poly(g,c[2],[17,-22,15,-24,6,-20,0,-20+wave,7,-18]);
  if(c===pearl){
    // 선두 말의 흰 갈기는 달릴 때 깃처럼 퍼졌다가 뒷동작의 말총으로 흩어진다.
    poly(g,ink,[20,-25,7,-33,-8,-31+wave,-24,-35+wave,-15,-27+wave,-21,-25+wave,0,-24,10,-28]);
    poly(g,white,[19,-25,7,-31,-8,-29+wave,-19,-32+wave,-12,-27+wave,-15,-26+wave,0,-26,9,-29]);
    stroke(g,19,-24,-26,-20+wave,7,2,steel,white);
    star(g,18,-25,3,gold);
  }
  place(g,20,-19,.07*lift,1);
  poly(g,ink,[-4,-2,0,-10,3,-5,7,-4,15,5,14,9,10,10,4,6,0,5,-3,2]);
  poly(g,c[1],[-3,-1,0,-7,1,-3,6,-2,13,5,11,8,6,4,0,3]);
  poly(g,c[2],[3,-3,6,-2,13,5,11,5]);
  g.fillStyle=ink;g.fillRect(4,0,3,2);g.fillRect(11,5,2,2);
  poly(g,gold,[9,1,11,3,7,7,5,5]);g.restore();
  // 두 줄 고삐와 등자, 좌우로 펄럭이는 안장보.
  stroke(g,24,-14,1,-10,-10,2,ink,gold);
  poly(g,ink,[-19,-11,-11,-10,-8,-15,6,-14,7,-7,3,3,-6,8,-11,0,-21,-1+wave,-17,-5]);
  poly(g,gold,[-17,-9,5,-10,2,2,-6,6,-10,-1,-18,-2+wave,-14,-5]);
  poly(g,teal,[-17,-9,5,-10,1,0,-6,4,-10,-3,-17,-4+wave,-14,-5]);
  poly(g,green,[-17,-9,3,-9,-6,-2,-11,-6,-16,-5+wave]);
  poly(g,bronze,[-10,-13,4,-12,7,-16,6,-9,-7,-8]);
  star(g,-5,-3,2.8,sun);g.restore();
}
// 지평선은 고정하고 해만 떠오른다. 말이 언덕을 넘은 뒤에는 가느다란 빛만 남는다.
function sunrise(g,x,y,q,d,small){
  if(!q||d>.76)return;
  place(g,x,y-22,0,1);
  g.globalAlpha*=q*(1-ramp((d-.18)/.58));
  if(!small){
    g.save();g.globalAlpha*=.49;
    for(var i=-4;i<=4;i++){
      var a=i*.32;
      poly(g,i%2?gold:sun,[0,1,115*sin(a-.074),-104*cos(a-.074),115*sin(a+.09),-104*cos(a+.09)]);
    }
    g.restore();
  }
  g.save();g.globalAlpha*=.86;
  for(var j=0;j<11;j++){
    var r=Math.sqrt(121-j*j)*2.2;
    g.fillStyle=j<4?gold:j<7?sun:white;g.fillRect(-r,-j*q*2.36-2,r*2,2.6);
  }
  g.fillStyle=white;
  g.fillRect(-42-16*q,-8,37,1.4);g.fillRect(16+5*q,-13,28,1.7);
  poly(g,'#965437',[-88,-11,-62,-16,-42,-12,-34,-14,-15,-5,6,-2,26,-9,34,-7,55,-13,94,-6,51,4,-44,4]);
  poly(g,teal,[-97,-8,-68,-10,-58,-7,-44,-8,-14,0,16,-2,48,-6,66,-3,101,-7,33,6,-31,7]);
  poly(g,sun,[-70,3,-13,0,52,1,3,3]);g.restore();g.restore();
}
// 첫 두 줄은 교차한다. 마지막에는 흰 말을 중심으로 뒤쪽 두 날개가 시차를 두고 따라붙는다.
var wings=[[-61,-19,.57],[-20,-8,.62],[-76,2,.6],[-31,12,.7],[26,23,.88],[-21,38,.74],[-65,51,.77]];
var file=[[-31,-5,.68],[23,22,.86],[-36,43,.74]];
function herd(g,a,x,y,t,d,small){
  var i,j,dt,s,r,u,rows=a.big?wings:file;
  for(i=0;i<a.times.length-1;i++){
    dt=t-a.times[i];if(dt<-.27||dt>.32)continue;
    s=i%2?-a.s:a.s;
    g.save();g.globalAlpha*=ramp((dt+.27)/.11)*(1-ramp((dt-.17)/.15));
    horse(g,x+s*dt*398,y+(i===0?5:i===1?39:21),s,.65,t+.08*i,i%2?bay:chestnut,small);
    g.restore();
  }
  dt=a.end?d:t-a.span;
  if(dt<-.42||dt>.58)return;
  g.save();g.globalAlpha*=ramp((dt+.42)/.18)*(1-ramp((dt-.36)/.22));
  for(j=0;j<rows.length;j++){
    r=rows[j];u=r[2]>.8;
    if(small&&a.big&&!u&&j!==1&&j!==5)continue;
    var xx=x+a.s*(r[0]+dt*(327+r[2]*32)),yy=y+r[1];
    if(Math.abs(xx-x)>154)continue;
    horse(g,xx,yy,a.s,r[2],t+.083*j,u?pearl:j%2?chestnut:bay,small||a.big&&!u&&j%2===0);
  }
  g.restore();
}
function shoe(g,x,y,r,size,c){
  place(g,x,y,r,size);
  poly(g,ink,[-5,4,-5,-2,-3,-5,3,-5,5,-2,5,4,1,4,2,-1,0,-2,-2,-1,-1,4]);
  poly(g,c,[-4,3,-4,-2,-2,-4,2,-4,4,-2,4,3,2,3,3,-1,1,-3,-1,-3,-3,-1,-2,3]);
  g.restore();
}
function ground(g,b,d,still){
  if(d>.75)return;
  var q=still?1:out(d/.23);
  g.save();g.globalAlpha*=1-ramp((d-.31)/.44);
  for(var i=0;i<b.tracks.length;i++){
    var h=b.tracks[i],dist=Math.abs(h.dx+h.dy);
    place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);
    poly(g,clay,[0,-1,dist*q,-4,dist*q,3]);
    poly(g,sun,[2,0,dist*q,-2,dist*q,1]);
    for(var j=7;j<dist*q;j+=16)shoe(g,j,0,pi/2,.75,gold);
    g.restore();
  }
  g.restore();
}
X.kind('hornValley',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  var x=a.end?a.x:w.x*16+8,y=a.end?a.y:w.y*16+8;
  if(a.big&&!v.calmN)sunrise(g,x,y,ramp((t-a.span+.66)/.42),d,small);
  if(!v.calmN)herd(g,a,x,y,t,d,small);
  if(a.end)ground(g,a.end,d,v.calmN);
}});
// 끝이 닿은 방향을 따라 불꽃이 갈라지고, 실제로 맞은 곳에서만 흙이 솟는다.
function strike(g,b,d,s,big,last,small,still){
  var q=still?.55:out((d+.018)/(last?.29:.16));
  g.save();g.globalAlpha*=1-ramp((d-(last?.1:.036))/(last?.23:.114));
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j],r=(b.n%2?1:-1)*.21;
    place(g,h.x,h.y,r,last?1.15:.78);g.scale(s,1);
    var len=last?18:15;
    stroke(g,-len+q*5,0,len*q,0,-1,4,big?bronze:teal,big?sun:mint);
    poly(g,white,[-6,0,1,-2,len*q+2,0,0,2]);
    star(g,1,0,last?6:4,white);
    if(last)for(var k=-1;k<=1;k+=2){
      var xx=k*(6+11*q),yy=6-(k>0?17:9)*q;
      poly(g,big?gold:clay,[0,7,xx,yy,xx,yy+5]);
      if(!small){
        poly(g,sun,[0,7,xx,yy,xx,yy+1.9]);
        g.fillStyle=gold;g.fillRect(xx*1.2,yy-4,3,2);
      }
    }
    g.restore();
  }
  g.restore();
}
// 게이지가 가득 차면 보낼 빛도 없다. 남은 빈칸만큼 짧은 술이 날아간다.
function rally(g,a,d,v,small){
  if(d>.83)return;
  var q=v.calmN?1:ramp((d-.09)/.43),arc=sin(pi*q);
  if(!q)return;
  g.save();g.globalAlpha*=1-ramp((d-.56)/.27);
  for(var i=0;i<a.end.gifts.length;i++){
    var h=a.end.gifts[i],w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var x=a.x+(w.x*16+8-a.x)*q,y=a.y-6+(w.y*16+2-a.y)*q-21*arc;
    if(!small)stroke(g,a.x,a.y-6,x,y,-17*arc,4*arc,green,sun);
    place(g,x,y,0,.65+.45*h.n/45);
    poly(g,teal,[-8,3,-7,-2,-1,-6,1,-6,7,-2,8,3,0,-1]);
    poly(g,mint,[-7,1,-7,-2,0,-6,7,-2,7,1,0,-3]);
    star(g,0,-4,4.2,gold);star(g,0,-4,2.3,white);g.restore();
  }
  g.restore();
}
X.kind('hornRide',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(!a.end)horn(g,w.x*16+8,w.y*16+8,a.s,t,a.big,v.calmN);
  var b=a.beats[a.beats.length-1];
  if(!b)return;
  var age=v.gclk-b.at,last=b===a.end;
  if(age<(last?.33:.15))strike(g,b,age,b.group%2&&!last?-a.s:a.s,a.big,last,small,v.calmN);
  if(last)rally(g,a,d,v,small);
}});
M.solo.eomer={floor:1,delay:.04,span:.82,
  scene:function(g,p){
    var a=p.hornrun;if(!a||a.cut||a.end)return;
    var b=a.beats[a.beats.length-1];
    if(!b)return;
    var s=b.group%2?-a.s:a.s;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];
      shoe(g,h.x-s*5,h.y+7,s*pi/2,.75,p.pulse>.6?gold:bronze);
    }
  },
  // 날아간 말총이 땅에 닿을 때 흙덩이와 마지막 빛이 흩어진다.
  draw:function(g,p,t,v){
    var a=p.hornrun;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    var b=a.end,q=out(t),u=sin(t*pi);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],s=a.s;
      var x=h.x+s*q*(17+6*i),y=h.y+6-(12+i%3*9)*u+5*q;
      place(g,x,y,s*(t*4+i),.8-.31*t);g.scale(s,1);
      poly(g,steel,[-12,0,-6,-3,3,-2,9,2,3,1,1,3,-6,2]);
      poly(g,white,[-12,0,-5,-3,3,-2,7,1,-4,0,-2,2]);
      poly(g,gold,[-9,0,-3,-1,13,3]);g.restore();
      stroke(g,h.x,h.y+7,h.x+s*57*q,h.y+7,-12*u,3*u,bronze,sun);
    }
  }
};
})(DS);
