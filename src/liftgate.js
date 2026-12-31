// 거중기. 같은 자리에 돌이 떨어져도 빈 칸을 찾은 경우만 실제 벽이 남는다.
// 바위의 위치와 수명은 wiWall 그림에 맡기고 여기서는 줄을 풀고 문루를 조립한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var ink='#18172b',slate='#405575',jade='#146964',sea='#4bc8ae',snow='#edffed',red='#ba4328',coral='#ff8950';
var brass='#a95b20',gold='#ffd664',light='#fff6b2',pi=Math.PI;
var box=P.rect,stamp=P.stamps(true);
function beam(g,x,y,w,h,c,d){
  box(g,x-1,y-1,w+2,h+2,ink);box(g,x,y,w,h,c);box(g,x,y,w,1,d);
}
function wheel(g){
  oval(g,0,0,8,8,ink);oval(g,0,0,7,7,brass);oval(g,0,0,6.4,6.4,gold);oval(g,0,0,5.5,5.5,ink);
  for(var i=0;i<3;i++){g.rotate(pi/3);box(g,-6,-.8,12,1.6,gold);}
  oval(g,0,0,2.6,2.6,brass);oval(g,0,0,1.6,1.6,light);
}
function pulley(g,x,y,r,a){
  place(g,x,y,a,r/8);stamp(g,'wheel',-8,-8,16,16,wheel);g.restore();
}
function rock(g){
  poly(g,ink,[-21,-10,-13,-24,7,-28,17,-23,21,-12,18,-4,10,0,-12,0]);
  poly(g,slate,[-19,-10,-14,-20,15,-17,17,-5,10,-2,-11,-2]);
  poly(g,'#8397ae',[-19,-10,-12,-23,9,-19,2,-7,-9,-5]);
  poly(g,'#d2dbd8',[-16,-16,-11,-23,7,-26,16,-22,4,-17]);
  poly(g,'#61748e',[6,-16,16,-21,19,-12,16,-6,10,-3,1,-7]);
  poly(g,snow,[-13,-18,-10,-22,4,-24,-3,-19]);
  poly(g,ink,[-4,-1,0,-7,-3,-10,2,-15,-1,-10,2,-7,0,-1]);
  for(var s=-9;s<=9;s+=18)beam(g,s,-24,2,23,brass,gold);
}
// 정면에서 본 홍예의 절반을 뒤집어 맞춘다. 문짝은 추를 내린 뒤 안으로 접힌다.
function arch(g){
  box(g,0,-27,28,9,ink);box(g,11,-19,17,19,ink);
  for(var i=0;i<4;i++){
    var y=-25+6*i;
    box(g,i?13:0,y,i?14:27,5,i%2?'#8698a8':'#b3c2c8');
    box(g,i?13:0,y,i?14:27,1,snow);
    box(g,i%2?21:17,y,1,5,slate);
  }
  poly(g,ink,[0,-23,7,-22,14,-16,14,-1,9,-1,9,-12,5,-17,0,-18]);
  poly(g,'#ffedbb',[0,-22,6,-21,12,-16,13,-2,10,-2,10,-13,5,-18,0,-19]);
  box(g,0,-28,29,2,brass);box(g,0,-28,29,1,gold);
}
function gate(g,open){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stamp(g,'arch',0,-28,30,29,arch);
    g.translate(10*open,0);g.scale(1-open*.86,1);
    poly(g,ink,[0,0,0,-19,5,-18,10,-13,10,0]);
    poly(g,red,[1,-1,1,-17,4,-16,9,-12,9,-1]);
    box(g,1,-17,1,16,coral);
    for(var j=4;j<14;j+=8){box(g,2,-j,7,2,brass);box(g,2,-j,6,1,gold);}
    oval(g,4,-8,1.4,1.4,gold);g.restore();
  }
}
// 포탑의 추녀를 두 번 꺾고 얇은 선으로 기와와 단청을 구분한다.
function roof(g){
  beam(g,-18,-3,36,7,red,coral);
  for(var i=-15;i<=15;i+=6){box(g,i-1,-1,3,4,jade);box(g,i-1,-1,3,1,light);}
  poly(g,ink,[-27,-8,-17,-8,-11,-14,11,-14,17,-8,27,-8,23,-2,15,0,-15,0,-23,-2]);
  poly(g,slate,[-24,-6,-15,-7,-10,-13,10,-13,15,-7,24,-6,19,-3,-19,-3]);
  for(i=-4;i<=4;i++)stroke(g,i*2.2,-12,i*4.4,-4,1,1.5,ink,sea);
  stroke(g,-25,-6,25,-6,4,3,jade,sea);
  beam(g,-12,-15,24,2,brass,gold);
}
function eaves(g,y,k){
  place(g,0,y,0,k);stamp(g,'roof',-28,-17,56,23,roof);g.restore();
}
// 둔화가 풀리거나 다른 기술로 바뀌면 발에 매달린 돌도 함께 걷는다.
function weight(g,a,w,v,front,spn,pose){
  var d=v.calmN?0:pose==='atk'?2:pose==='hit'?-1:0;
  box(g,-6-d,-1,8+d,1,gold);
  beam(g,-7-d,-2,4,3,slate,snow);box(g,-6-d,-2,1,3,gold);
}
function mark(c,es,i){
  var a=c.lift,last=a.beats[a.beats.length-1],w;
  for(i++;i<es.length;i++){
    var e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&c.ids.indexOf(e.id)>=0){
      w=c.V.vu[e.id];
      if(w&&!w.u.veil)last.hits.push([16*w.x+8,16*w.y+12]);
    }
    if(e.t==='status'&&e.s==='slow'&&a.big&&a.done&&c.ids.indexOf(e.id)>=0){
      w=c.V.vu[e.id];
      if(w&&w.u.side!==c.u.side&&M.activeStatus(c,w,es,i,0))M.clasp(c,w,'st','slow',weight);
    }
    if(e.t==='wiWall'&&e.id===c.u.id)a.wall=[16*e.x+8,16*e.y+8];
  }
}
function land(c,last){
  var a=c.lift;
  a.beats.push({at:c.V.gclk,hits:[]});a.done=last;
  c.boom(a.beats.length===1?'slam':'quakeHit');
  if(c.ids&&c.ids.length)c.stop(last?.047:.025).shake(last?.28:.16);
  if(!c.calm)c.light(c.cx,c.cy,34,gold,.55,.16);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeongyakyong',big),{guest:'jeongyakyong',own:1,tier:big?5:4,
    motion:big?'두 번째 울림에 성문 세우기':'줄을 풀어 바위 떨어뜨리기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.86).castPose(gold).sfx('charge');
      var a=M.bindCast(c,'lift',mark,{big:big,beats:[],first:c.e.dur,done:false});
      var t=M.diamondCenter(c,c.e.tiles);
      c.fx('jy_lift',{x:t.x/16-.5,y:t.y/16-.5,a:a,dur:c.e.dur+.77});
      c.fx('jy_stone',{x:t.x/16-.5,y:t.y/16-.5,a:a,dur:c.e.dur+.67});
    },
    mark:function(c,e){
      var a=c.lift;a.first=e.dur;a.gap=c.e.dur-e.dur;
      c.at(e.dur*.66,function(){if(!a.cut&&!a.beats.length&&!c.V.sim.result)c.sfx('fallWhistle');});
    },
    pulse:function(c){land(c,false);},
    beat:function(c,i,last){land(c,last);},
    cancel:M.cancelCast
  });
});
// 큰 바위와 석문 모두 아래쪽을 기준으로 줄을 맨다. 잠시 버티다가 속도를 높여 떨어진다.
function load(v,a,y){
  var u=(v.gclk-a.at)/a.first,h=Math.max(46,Math.min(a.big?85:77,y-v.cam.y-9));
  var up=v.calmN?1:ramp((u-.08)/.55),q=v.calmN?0:Math.max(0,Math.min(1,(u-.68)/.32));
  return {h:h,y:8-(h-35)*up*(1-q*q),r:v.calmN?1:out(u*5)};
}
function rig(g,a,z,b,still){
  var span=a.big?43:35,h=z.h,top=span-13;
  var hook=z.y-30-(still?0:(h-33)*out(b/.32)),turn=still?0:(hook+22)*.3;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[top-4,-h,top+4,-h,span+4,10,span-4,10]);
    poly(g,red,[top-3,-h,top+3,-h,span+3,8,span-3,8]);
    poly(g,coral,[top-3,-h,top-1,-h,span-1,8,span-3,8]);
    beam(g,span-6,6,12,4,slate,snow);
    stroke(g,top-11,-h,top+3,-h+17,0,6,ink,gold);
    poly(g,gold,[top-2,-h,top,-h,span-8,-8,span-10,-8]);
    if(!b&&!a.big)box(g,8,hook,2,7,gold);
    pulley(g,span-3,-8,8,turn);
    for(var i=5;i<=15;i+=10){
      box(g,i-1,-h,2,h+hook,ink);box(g,i-.5,-h,1.1,h+hook,light);
    }
    g.restore();
  }
  beam(g,-top-7,-h-5,2*top+14,6,jade,sea);
  beam(g,-18,hook-2,36,3,brass,gold);
  for(s=-15;s<=15;s+=10){
    pulley(g,s,-h,4.8,(s<0?-1:1)*turn);
    pulley(g,s,hook,3,(s<0?1:-1)*turn);
  }
}
function fortress(g,a,b,dt,still){
  var open=still?1:ramp(b/.44),rise=still?1:out((b-.15)/.51);
  var lock=still?1:ramp(1+(b-a.gap)/.28);
  for(var s=-1;s<=1;s+=2){
    beam(g,s*17-2,-27-15*rise,4,15*rise,red,coral);
    if(a.done){
      var w=still?19:19*out(dt/.23);
      for(var i=0;i<3;i++)beam(g,s<0?-27-w:27,-17+6*i,w,5,slate,snow);
      beam(g,s*(24+w)-1,-33,2,16,brass,gold);
      poly(g,red,[s*(24+w),-34,s*(24+w+12),-31,s*(24+w+6),-24,s*(24+w),-24]);
    }
  }
  gate(g,open);
  if(rise>0){
    beam(g,-12,-26-22*rise,24,10*rise,jade,sea);
    eaves(g,-28-14*rise,1.32*rise);
    eaves(g,-29-22*rise-9*(1-lock),.93*rise);
  }
}
X.kind('jy_lift',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var n=a.beats.length,b=n?v.gclk-a.beats[0].at:0,dt=a.done?v.gclk-a.beats[n-1].at:0,z=load(v,a,y);
  place(g,x,y,0,1);
  try{
    g.globalAlpha*=z.r*(1-ramp((dt-.22)/.43));
    if(!n||b<.34){
      g.save();g.globalAlpha*=1-ramp(b/.34);
      rig(g,a,z,b,v.calmN);
      if(!n){g.globalAlpha*=.47;oval(g,0,8,(a.big?30:22)+z.y*.18,5,ink);}
      g.restore();
    }
    if(!n)return;
    if(a.big){
      place(g,0,8,0,1);fortress(g,a,b,dt,v.calmN);g.restore();
    }
    if(a.wall)stroke(g,a.wall[0]-x-8,a.wall[1]-y+7,a.wall[0]-x+8,a.wall[1]-y+7,4,3,ink,gold);
  }finally{g.restore();}
}});
X.kind('jy_stone',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var n=a.beats.length,z=load(v,a,y),tap=a.beats[n-1],dt=n?v.gclk-tap.at:0;
  if(dt>.48)return;
  place(g,x,y+8,0,1);
  try{
    if(!n||!a.big){
      g.save();g.globalAlpha*=z.r*(1-ramp((dt-.05)/.2));
      g.translate(0,n?0:z.y-8);
      if(a.big)gate(g,0);else stamp(g,'rock',-22,-29,44,30,rock);
      g.restore();
    }
    if(!n)return;
    var q=v.calmN?.65:out(dt/.46);
    g.globalAlpha*=1-ramp(dt/.48);
    for(var i=0;i<tap.hits.length;i++){
      var pt=tap.hits[i],px=pt[0]-x,py=pt[1]-y-4;
      stroke(g,px-6,py,px+6,py,(n===1?-1:1)*q*7,5,brass,light);
    }
    if(M.compact(v))return;
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var r=q*(n===1?32:47);
      g.scale(.23+.77*q,.36+.64*q);
      poly(g,ink,[3,3,r,6,r-6,10,r+12,18,r-14,11,r-9,8]);
      poly(g,gold,[5,1,16+r,-5,10+r,-1,24+r,2,8+r,5]);
      poly(g,light,[6,1,10+r,-3,4+r,0,20+r,2]);
      for(var j=0;j<4;j++){
        var d=r+(8*j+4)*q;
        beam(g,d,-2-(j%3+1)*6*Math.sin(pi*dt/.48),3+j%2,2+j%2,slate,snow);
      }
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.jeongyakyong={floor:1,delay:.13,span:1.15,
  scene:function(g,p){
    if(!p.lift||p.lift.cut||p.lift.beats.length)return;
    var s=p.x>p.tx?-1:1;
    stroke(g,p.x+3*s,p.y,p.tx-(p.aw?40:32)*s,p.ty-8,2,2,ink,gold);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var k=out(t/.56),r=15+25*k;
    // 돌의 자리를 재고 도면 위에 둥근 선을 그린 뒤 컴퍼스를 접는다.
    place(g,p.tx,p.ty,0,1);
    g.scale(1,.56);g.beginPath();g.arc(0,0,r,-pi/2,-pi/2+k*2*pi);
    g.strokeStyle=sea;g.lineWidth=2;g.stroke();g.restore();
    var x=p.x,y=p.y+12,d=11*ramp((1-t)*2);
    stroke(g,x,y-12,x-d,y+4,0,4,ink,gold);stroke(g,x,y-12,x+d,y+4,0,4,ink,sea);
    oval(g,x,y-12,2.6,2.6,ink);oval(g,x,y-12,1.6,1.6,light);
  }
};
})(DS);
