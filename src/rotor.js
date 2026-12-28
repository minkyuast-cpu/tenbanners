// 붉은 양날창. 맞은 박자마다 날을 돌리고, 질주를 마치면 쇠구슬이 손잡이로 돌아간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#210f26',wine='#870c36',red='#ff1638',coral='#ff7652',white='#fffbde',
  brass='#ffbb52',steel='#8997b6',silver='#d7f7ff';

function read(c,events,i){
  var v=c.V,a=c.rotor,e=events[i],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,events,i,'atk',wear);
    // 벽이나 앞사람에 가로막혀도 붙잡힌 줄과 실제로 이동한 곳은 다르다.
    if(e.last&&h.t==='leap'&&h.id===a.id&&h.dash)b.leap={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push(h.id);
    if(e.last&&h.t==='wiHold'&&h.by===a.id&&w.u._wHoldT>v.sim.t){
      a.pins.push({id:h.id,until:w.u._wHoldT});
      if(c.rotorArt)c.rotorArt.dur=Math.max(c.rotorArt.dur,c.rotorArt.t+h.dur+v.gdt);
    }
  }
  if(!e.last)return;
  c.sfx('slash').lunge();
  if(!c.calm){
    c.streak(5,c.ang,red,.4,.3);
    for(var j=0;j<b.hits.length;j++){
      var t=v.vu[b.hits[j]];
      c.burst(t.x,t.y-.3,[white,red,coral],4,{spd:60,up:20,life:.35});
    }
    c.light(c.cx,c.cy,60,red,.7,.4);
  }
  c.shake(a.big?.34:.24).stop(.05);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('maul',big),{guest:'maul',own:1,tier:big?5:4,
    motion:big?'양날을 펼쳐 회오리를 일으키고 쇠구슬 거두기':'양날창을 돌려 달리고 발목에 고정쇠 채우기',
    cast:function(c){
      D.WI_FXH.con(c);
      var d=c.e.dur,reach=0;
      // 큰 몸의 띠 모양 범위에서는 폭을 질주 거리에 보태지 않는다.
      for(var j=0;j<c.tiles.length;j++){
        var z=c.tiles[j];
        reach=Math.max(reach,(z[0]-c.ux)*c.dx+(z[1]-c.uy)*c.dy);
      }
      c.dim(d+.7).castPose(red).pose('back',d,big?5:3).sfx('swoosh');
      if(!c.calm)c.light(c.ux,c.uy-1,big?38:28,red,.55,d);
      var a=M.bindCast(c,'rotor',read,{big:big,times:M.beatTimes(c.S),beats:[],pins:[],
        x:c.ux*16+8,y:c.uy*16+8,ang:c.ang,tiles:c.tiles,len:reach*16,pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('rotorTrail',{a:a,dur:d+1.2});
      c.rotorArt=c.fx('rotorEdge',{a:a,dur:d+.82});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.rotor.pose)c.v.skp=null;
    }
  });
});

// 안쪽 축은 제자리에 두고 바깥 고리와 쇠구슬만 각각 다른 속도로 돈다.
function bearing(g,big,turn,small){
  var trim=big?brass:silver;
  oval(g,0,0,7,7,ink);
  oval(g,0,0,5.8,5.8,trim);
  oval(g,0,0,4.7,4.7,ink);
  if(!small)for(var j=0;j<6;j++){
    var t=j*pi/3+turn;
    oval(g,cos(t)*3.8,sin(t)*3.8,1.05,trim);
  }
  oval(g,0,0,2.8,2.8,red);
  oval(g,-.5,-.5,1.65,1.65,white);
}
// 굽은 날의 흰 심이 가장자리까지 이어진다. 각성 때는 날밑에서 덧날도 펴진다.
function glaive(g,big,k,turn,small){
  var trim=big?brass:silver;
  for(var i=0;i<2;i++){
    g.rotate(pi);
    poly(g,ink,[0,-3.1,13,-3.1,16,3.1,0,3.1]);
    poly(g,steel,[4,-1.8,13,-2,13,.9,4,1.7]);
    poly(g,trim,[6,-1.8,14,-2,14,-.8,7,-.3]);
    if(big){
      place(g,12,0,-.26-k*.58,1);
      poly(g,ink,[-3,2,3,-5,14,-7,11,-4,22,-6,12,1,1,3]);
      poly(g,red,[-2,1,4,-4,11,-5,8,-2,18,-4,11,0]);
      poly(g,brass,[0,1,5,-3,11,-5,8,-2,19,-5,11,0]);
      if(!small)poly(g,white,[4,-2,9,-4,6,-2,14,-3]);
      g.restore();
    }
    poly(g,ink,[9,-2,12,-7,19,-4,28,-5,25,-2,36,-3,45,-11,39,0,31,5,19,6,13,4,10,7]);
    poly(g,red,[11,-2,13,-5,19,-3,25,-4,22,-1,36,-2,42,-7,38,-.4,30,4,19,5,13,3,11,5]);
    poly(g,coral,[13,0,26,-.5,24,1,36,-2,42,-7,36,1,25,4,16,3]);
    poly(g,white,[14,.4,27,1,36,-2,42,-7,37,0,29,3,18,3]);
    if(big)poly(g,brass,[16,4,27,3,37,0,31,4,22,5]);
    poly(g,trim,[8,-3,12,-6,15,1,12,6,10,2]);
    if(!small){
      poly(g,wine,[15,-4,21,-1,18,1,24,3,15,2]);
      poly(g,ink,[9,-2,11,-3,12,1,11,3]);
      oval(g,12,0,1,1,white);
    }
  }
  bearing(g,big,turn,small);
}
// 바깥 날이 그은 반달. 회전 방향 반대쪽에서 점점 가늘어진다.
function fan(g,big,thin){
  for(var i=0;i<2;i++){
    g.rotate(pi);
    g.save();g.globalAlpha*=.28;
    g.beginPath();g.moveTo(42,-6);g.bezierCurveTo(40,-39,6,-56,-28,-34);
    g.bezierCurveTo(-4,-43,19,-31,13,0);g.fillStyle=wine;g.fill();g.restore();
    stroke(g,-22,-35,42,-5,-43,7,red,coral);
    stroke(g,12,-40,42,-5,-12,3,big?brass:coral,white);
    if(!thin){
      stroke(g,-26,-21,29,-5,-35,2,wine,red);
      if(big){
        stroke(g,-14,-46,26,-39,-8,1.7,coral,brass);
        poly(g,white,[26,-38,29,-39,32,-36,29,-35]);
      }
    }
  }
}

function wear(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit;
  var jab=l?sin(pi*sat(l.t)):0,back=h?sin(pi*sat(h.t)):0;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var dir=(-.91+q.angle+.26*walk-.62*back)*(1-jab);
  if(l)dir+=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))*jab;
  place(g,q.x,q.y,dir,q.z*(a.big?.29:.25)*(1+jab*.38+back*.14));
  if(jab>.18&&!M.compact(v)){
    stroke(g,3,18,43,-4,16,5*jab,red,white);
    stroke(g,-2,-14,-38,1,12,4*jab,wine,coral);
  }
  glaive(g,a.big,.48+jab*.5,0,true);g.restore();
}
// 두 타 사이에서만 회전을 이으며 다음 타격을 미리 세지 않는다.
function phase(v,a){
  if(v.calmN)return 0;
  var n=a.beats.length,prev=n?a.beats[n-1].at:a.at;
  if(a.end)return n;
  var gap=a.times[n]-(n?a.times[n-1]:0);
  return n+sat((v.gclk-prev)/gap);
}
function live(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
function clamp(g,pin,w,v,a,t){
  var left=pin.until-v.sim.t;
  if(left<=0||pin.until!==w.u._wHoldT)return;
  var k=v.calmN?1:out(t/.19);
  place(g,w.x*16+8,w.y*16+13,0,a.big?.89:.8);
  g.globalAlpha*=sat(left/.14);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(3*(1-k),0);
    poly(g,ink,[0,0,5,-2,8,-7,8,1,5,3,0,3]);
    poly(g,red,[0,1,5,-1,7,-4,7,0,5,2,0,2]);
    poly(g,a.big?brass:silver,[3,0,7,-4,5,.6,2,1.6]);
    g.restore();
  }
  oval(g,0,1,1.8,1.8,ink);oval(g,0,1,1,1,a.big?brass:silver);g.restore();
}
// 줄을 따라 남는 다섯 자국과 격칸으로 솟는 회오리. 날이 지나갈 때만 붉게 달아오른다.
X.kind('rotorTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var big=a.big,t=a.end?v.gclk-a.end.at:0,small=M.compact(v),k=phase(v,a)/a.times.length;
  if(t<.79){
    var n=small?3:5;
    place(g,a.x,a.y+4,a.ang,1);
    for(var i=0;i<n;i++){
      var d=i/(n-1),r=(big?29:23)*(.72+.28*d);
      g.globalAlpha=(.17+.42*d)*(1-ramp((t-.21)/.58));
      g.beginPath();g.ellipse(d*a.len*(.1+.78*k),0,r,r*.42,0,0,2*pi);
      g.lineWidth=2;g.strokeStyle=red;g.stroke();
    }
    g.restore();
  }
  if(!a.end||!big||small)return;
  for(var j=1;j<a.tiles.length;j+=2){
    var q=(t-.1-j*.05)/.7;if(q<=0||q>=1)continue;
    var tile=a.tiles[j],h=sin(pi*q)*34;
    place(g,tile[0]*16+8,tile[1]*16+10,0,1);
    for(i=0;i<5;i++){
      var z=6+i*3,b=t*14+i+j;
      g.globalAlpha=(.96-i*.1)*sat((1-q)*4)*sat(q*7);
      g.beginPath();g.ellipse(0,-i*h/5,z,z*.35,0,b,b+4.4);
      g.lineWidth=2;g.strokeStyle=red;g.stroke();
      g.beginPath();g.ellipse(0,-i*h/5,z,z*.35,0,b+3,b+4.4);
      g.lineWidth=1.1;g.strokeStyle=brass;g.stroke();
      var x=z*cos(b+4.4),y=-i*h/5+z*.35*sin(b+4.4);
      poly(g,white,[x-1.3,y,x,y-2,x+1.3,y,x,y+2]);
    }
    g.restore();
  }
}});
// 마지막 박자 전에는 베인 데만 날끝을 찍는다. 방패가 받았지만 묶인 적도 따로 있다.
function spark(g,a,v,b){
  var t=(v.gclk-b.at)/.16;
  if(t>1)return;
  for(var j=0;j<b.hits.length;j++){
    var w=v.vu[b.hits[j]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+5,a.ang+(a.beats.length%2?-.58:.58),1);
    g.globalAlpha*=1-t;
    stroke(g,-9,0,10+7*t,0,2,3.6,red,white);
    if(a.end)stroke(g,-1,2,6,-9,0,2,coral,white);
    g.restore();
  }
}
X.kind('rotorEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=a.end?v.gclk-a.end.at:0,i,w;
  for(i=0;i<a.pins.length;i++){
    var pin=a.pins[i];w=v.vu[pin.id];if(live(w))clamp(g,pin,w,v,a,t);
  }
  w=M.visibleCaster(v,a);
  if(!w||t>.73||(v.calmN&&a.end))return;
  var n=a.beats.length,b=a.beats[n-1],small=M.compact(v),big=a.big;
  if(b&&!v.calmN)spark(g,a,v,b);
  var z=phase(v,a),k=z/a.times.length,h=ramp((t-.21)/.48);
  var lean=v.calmN?0:sin(pi*k),kick=!v.calmN&&b?sat(1-(v.gclk-b.at)/.075):0;
  var d=a.len*(.1+.59*k),x=a.x+d*cos(a.ang),y=a.y+d*sin(a.ang)-8-9*lean;
  // 착지점에서 힘을 풀며 손잡이가 작아진다. 가로로 멀리 베어도 화면 밖으로 날을 밀지 않는다.
  var dest=a.end&&a.end.leap,dx=dest?dest.x:a.x,dy=dest?dest.y:a.y;
  x+=(dx-x)*h;y+=(dy-y)*h-14*sin(h*pi);
  var spin=-.94+z*(big?1.46:1.92)+18*t-9*t*t;
  var scale=(big?.98:.83)*(.89+.11*k+.05*kick)*(1-.75*h);
  place(g,x,y,a.ang,scale);g.globalAlpha*=1-ramp((t-.46)/.25);
  g.scale(1,.75+.1*lean);g.rotate(spin);
  if(!v.calmN)fan(g,big,small);
  glaive(g,big,.31+.69*k,-spin*.65,small);
  g.restore();
}});
M.solo.maul={floor:0,delay:.1,span:.86,
  scene:function(g,p){
    var a=p.rotor;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y+4,a.ang,1);
    var d=a.len*(.2+.8*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,1,0,d,0,s*(7+6*p.pulse),2.4,wine,red);
    g.restore();
  },
  // 세 쌍의 구슬이 서로 다른 높이로 돌아와 손잡이에 걸린다. 강화가 바뀌면 멎는다.
  draw:function(g,p,t,v){
    var a=p.rotor,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!a.end)return;
    var x=w.x*16+8+(w.u.face<0?-3:3),y=w.y*16+10;
    for(var i=0;i<6;i++){
      var q=(t-i*.037)/.8;if(q<=0||q>=1)continue;
      var d=a.len*(i+1)/7,s=i%2?-1:1;
      var ox=a.x+cos(a.ang)*d,oy=a.y+sin(a.ang)*d;
      var lift=(i%3)*7+16,u=ramp(q),dx=ox+(x-ox)*u,dy=oy+(y-oy)*u-lift*4*q*(1-q);
      var last=Math.max(0,q-.15),k=ramp(last);
      stroke(g,ox+(x-ox)*k,oy+(y-oy)*k-lift*4*last*(1-last),dx,dy,s*3,3.3,red,brass);
      place(g,dx,dy,s*q*10,.28+.15*sin(pi*q));
      bearing(g,true,q*4,true);g.restore();
    }
  }
};
})(DS);
