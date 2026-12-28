// 회천은 바람이 바깥에서 안으로 감긴다. 연타 때 안쪽 세 가닥이 손바닥까지 펴진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#11213f',blue='#2360a0',sky='#72d7ff',jade='#167580',mint='#73f9da',ice='#f1ffff',gold='#ffcf72';
function active(a,w,k){
  var b=a[k];
  return b&&w.u.buffs[k]===b&&b.t>0&&b.p>0;
}
function guarded(a,w){return active(a,w,'def')||active(a,w,'ctr');}
function read(c,ev,i){
  var a=c.palm,e=ev[i],v=c.V,ids=e.ids||[],h;
  if(c.v){a.x=c.v.x*16+8;a.y=c.v.y*16+8;}
  if(e.last)a.end=v.gclk;
  if(e.i)a.pulses++;
  while(++i<ev.length){
    var k=ev[i];if(M.beatBoundary(k.t))break;
    if(!e.i&&k.t==='buff'&&k.id===a.id&&k.p>0&&(k.s==='def'||k.s==='ctr')){
      a[k.s]=c.u.buffs[k.s];
    }
    if(!e.i||k.t!=='hit'||k.by!==a.id||k.type==='reflect'||!(k.v>0)||ids.indexOf(k.id)<0)continue;
    var w=v.vu[k.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    // 한 틱에 여섯 타가 함께 와도 팔과 충격파를 여섯 벌 겹치지 않는다.
    h=a.hit={id:k.id,at:v.gclk,x:w.x*16+8,y:w.y*16+8,stage:e.i,last:e.last};
    a.count++;
  }
  if(!e.i){
    if(a.def||a.ctr){
      a.start=v.sim.t;M.wearWhile(c,guarded,cuff,null,a.def||a.ctr);
    }
    return;
  }
  if(!h)return;
  if(e.last)c.boom('shieldSlam').shake(a.big?.28:.18).stop(a.big?.067:.05);
  else if(!a.big||a.sound==null||v.gclk-a.sound>=.115){
    c.sfx(!a.big||a.count%2?'punch':'swoosh');a.sound=v.gclk;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('neji',big),{guest:'neji',tier:big?5:4,own:1,
    motion:big?'바람을 풀어 128번 치고 다시 감기':'바람을 감고 손바닥으로 세 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?mint:sky).dim(big?.54:.63).sfx('whirl');
      var a=M.bindCast(c,'palm',read,{big:big,s:c.u.face<0?-1:1,x:c.ux*16+8,y:c.uy*16+8,pulses:0,count:0});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('palmCourt',{a:a,dur:c.e.dur+.69});
        c.fx('palmGust',{a:a,dur:c.e.dur+.6});
      }
    },cancel:M.cancelCast
  });
});
// 팔각 마루의 이음매. 돌아가는 바람 아래에는 고정된 괘를 둬서 회전이 읽히게 한다.
X.kind('palmCourt',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,big=a.big,t=v.gclk-a.at;
  var fog=a.end==null?0:ramp((v.gclk-a.end)/.62);
  var z=(big?1.12:.98)*(small?.83:1)*(still?1:(.34+.66*out(t/.21))*(1-.69*fog));
  place(g,a.x,a.y+6,0,z);
  g.scale(a.s,.47);g.globalAlpha*=1-fog;
  g.save();g.globalAlpha*=.65;oval(g,0,0,36,36,ink);g.restore();
  var c=big?mint:sky;
  for(var j=0;j<8;j++){
    place(g,0,0,j*pi/4,1);
    var open=still?1:out((t-.012*j)/.19);
    g.translate((open-1)*9,0);
    poly(g,ink,[14,-5,35,-14,40,0,35,14,14,5]);
    poly(g,big?jade:blue,[16,-5,34,-12,38,0,34,12,16,5]);
    poly(g,c,[32,-12,35,-13,39,0,35,13,32,12,36,0]);
    poly(g,ice,[35,-12,39,0,35,-6]);
    if(!small)poly(g,c,[9,-3,16,-6,19,0,16,6]);
    // 세 줄의 끊긴 곳을 비트로 나눠 여덟 자리가 모두 다르다.
    g.fillStyle=!still&&big&&a.count&&j===Math.floor((a.count-1)/16)?gold:ice;
    for(var k=0;k<3;k++){
      var x=22+k*4;
      if((j>>k)&1)g.fillRect(x,-5,2,10);
      else {g.fillRect(x,-5,2,3.6);g.fillRect(x,1.4,2,3.6);}
    }
    g.restore();
  }
  g.restore();
}});
// 바람의 두꺼운 등에서 끝으로 갈수록 한 줄씩 벗겨지는 빛.
function vane(g,big,small){
  var c=big?mint:sky;
  g.beginPath();g.moveTo(-9,9);
  g.bezierCurveTo(-35,-3,-27,-33,8,-30);
  g.lineTo(5,-28);g.lineTo(15,-28);g.lineTo(10,-24);
  g.bezierCurveTo(-11,-21,-16,-3,-9,9);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-11,6);
  g.bezierCurveTo(-33,-6,-23,-31,6,-29);
  g.lineTo(2,-27);g.lineTo(12,-27);g.lineTo(9,-25);
  g.bezierCurveTo(-12,-21,-17,-3,-11,6);g.fillStyle=big?jade:blue;g.fill();
  g.beginPath();g.moveTo(-14,1);
  g.bezierCurveTo(-27,-16,-12,-28,2,-28);
  g.lineTo(-3,-25);g.lineTo(7,-26);
  g.bezierCurveTo(-10,-22,-18,-9,-14,1);g.fillStyle=c;g.fill();
  stroke(g,-18,-4,-1,-27,-14,2.2,ice,ice);
  if(!small){
    stroke(g,-24,-13,-3,-32,-9,1.4,c,ice);
    stroke(g,-25,5,-18,-27,-14,1.7,big?jade:blue,c);
    stroke(g,-27,-7,-24,-23,-4,1,ice,ice);
    poly(g,c,[-31,-7,-32,-11,-30,-13,-29,-9]);
    oval(g,-25,-23,1.2,.96,ice);
    poly(g,ice,[-23,-20,-19,-25,-15,-26,-18,-24]);
    poly(g,big?gold:ice,[9,-31,16,-30,12,-28,8,-29]);
  }
}
// 손날과 손가락이 남기는 압력을 찍는다. 손목 쪽은 뚫어 뒤의 적이 비친다.
function imprint(g,x,y,r,z,big,s,fin){
  place(g,x,y,r,z);g.scale(1,s);
  var c=fin?gold:big?mint:sky;
  poly(g,ink,[-7,2,-5,-5,1,-6,5,-4,5,4,2,6,-4,6,-7,4]);
  poly(g,big?jade:blue,[-6,2,-4,-4,2,-5,4,-3,4,4,1,5,-4,4]);
  poly(g,c,[-6,3,-4,-4,1,-5,4,-3,4,3,0,4,2,1,1,-2,-2,-2]);
  poly(g,ice,[-5,2,-3,-4,2,-4,3,-3,-2,-2]);
  for(var i=0;i<4;i++){
    var d=i===1?11:i===2?10:i===0?9:8,y0=-4.7+i*2.5;
    poly(g,ink,[2,y0,d-1,y0-1,d+1,y0,d,y0+1.6,2,y0+2]);
    poly(g,c,[2,y0,d,y0-.4,d,y0+.9,3,y0+1.5]);
    g.fillStyle=ice;g.fillRect(d-2,y0-.3,2,1.35);
  }
  poly(g,ink,[-6,-2,-6,-6,0,-10,3,-9,1,-6,-2,-5,-3,-2]);
  poly(g,ice,[-5,-3,-5,-6,0,-9,2,-8,-3,-5]);
  g.restore();
}
// 압력이 부딪힌 면에서 짧은 갈래가 벗겨져 나간다. 마지막 한 번에만 긴 갈래가 양쪽으로 퍼진다.
function crack(g,q,fin,big,small){
  var z=1+.38*q;
  for(var s=-1;s<=1;s+=2){
    place(g,2+5*q,0,0,z);g.scale(1,s*(fin?1.2:.85));
    poly(g,ink,[0,1,3,-7,-3,-14,7,-8,6,-3,10,-5,5,1]);
    poly(g,big?mint:sky,[1,.5,4,-7,-1,-12,6,-8,5,-1,8,-3,5,.5]);
    poly(g,ice,[2,0,5,-7,2,-10,6,-7,4,0]);
    if(!small){
      poly(g,fin?gold:ice,[7,-4,16+4*q,-9,11,-5]);
      poly(g,ice,[4,-12,4,-16,6,-15,6,-13]);
      if(fin){
        stroke(g,-6,-5,10+6*q,-13-8*q,-2,2.4,sky,ice);
        poly(g,gold,[9,-14,11,-18,13,-17,11,-14]);
        oval(g,14+5*q,-9-6*q,1,1,ice);
      }
    }
    g.restore();
  }
}
X.kind('palmGust',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,big=a.big,h=a.hit,t=v.gclk-a.at;
  var age=a.end==null?0:v.gclk-a.end,fade=ramp(age/.45);
  var open=still?.82:.44+.56*out(t/.22);
  var fold=still?0:big?ramp(a.count/110):ramp((t-.37)/.29);
  var turn=still?0:big?t*3.2+a.count*.043:t*10;
  place(g,a.x,a.y-4,0,(small?.71:1)*open*(1-.45*fold));
  g.scale(a.s,.9);g.globalAlpha*=(1-fade)*(1-.52*fold);
  var n=small?2:big?4:3;
  for(var i=0;i<n;i++){
    place(g,0,0,turn+i*2*pi/n,1);vane(g,big,small);g.restore();
  }
  g.restore();
  if(!h)return;
  var d=v.gclk-h.at,fin=h.last,span=fin?.48:big?.12:.19;
  if(d>=span)return;
  var q=still?.24:ramp(d/span),dx=h.x-a.x,dy=h.y-a.y,len=Math.hypot(dx,dy);
  var s=still?1:h.stage===2?1:-1;
  place(g,a.x,a.y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-q;
  var push=fin||still?0:s*(big?4*sin(a.count*.084):4);
  if(!still){
    var bow=fin?0:big?s*(12+9*cos(a.count*.12)):s*17;
    if(big&&!small){
      for(i=-1;i<=1;i+=2){
        var bend=i*(20+6*sin(a.count*.097));
        stroke(g,1,i*8,len-4,push,bend,5,jade,mint);
        stroke(g,4,i*9,len-6,push,bend*.85,1.4,ice,mint);
      }
    }
    stroke(g,5,s*4,len,push,bow,fin?10:6,ink,big?mint:sky);
    stroke(g,6,s*3,len,push,bow,fin?6:3,big?mint:sky,ice);
  }
  g.translate(len,push);
  place(g,0,0,0,(small?.66:1)*(fin?1.23:.85));
  crack(g,q,fin,big,small);
  imprint(g,-5-4*q,0,fin?0:s*.24,fin?1.12:1,big,s,fin);g.restore();
  g.restore();
}});
// 방어의 푸른 바람과 되치기의 금빛 끝은 따로 풀린다. 되친 때만 상대 쪽으로 젖혀진다.
function cuff(g,a,w,v,front){
  var t=v.calmN?0:(v.sim.t-a.start)*4,u=w.u;
  var def=active(a,w,'def'),ctr=active(a,w,'ctr');
  if(!front){
    if(def)for(var s=-1;s<=1;s+=2){
      place(g,s*2,-7,0,.35);g.scale(s,.93);vane(g,a.big,true);g.restore();
    }
    return;
  }
  if(def)stroke(g,-8,-3,8,-3,5+sin(t),2.7,blue,a.big?mint:sky);
  if(!ctr)return;
  var r=u.ctrT==null?-1:(v.sim.t-u.ctrT)/.22;
  var parry=!v.calmN&&u.ctrT>=a.start&&r>=0&&r<1&&w.lunge;
  var angle=parry?Math.atan2(w.lunge.dy,w.lunge.dx*(u.face<0?-1:1)):0;
  place(g,0,-6,angle,1);
  if(parry){
    var k=sin(pi*r);
    stroke(g,4,0,10+9*k,0,-3,4,jade,ice);
    imprint(g,8+6*k,0,0,.41+.2*k,a.big,1);
  }
  place(g,8+sin(t)*.7,0,0,.84);
  poly(g,ink,[-2,-5,3,-1,3,1,-2,5,-1,0]);
  poly(g,gold,[-1,-4,2,-1,2,1,-1,4,0,0]);
  poly(g,ice,[0,-2,4,0,0,2]);g.restore();g.restore();
}
M.solo.neji={floor:0,delay:.11,span:.75,
  scene:function(g,p){
    var a=p.palm;if(!a||a.cut||a.count)return;
    stroke(g,p.x-17,p.y+3,p.x+17,p.y+3,11,2,sky,ice);
  },
  draw:function(g,p,t,v){
    var a=p.palm,w=a&&v.vu[a.id];
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end==null||!guarded(a,w))return;
    var k=ramp(t),x=w.x*16+8,y=w.y*16+8;
    for(var s=-1;s<=1;s+=2){
      place(g,x+s*(17-15*k),y-2,0,.67-.32*k);g.scale(s,1);
      g.rotate((1-k)*pi);vane(g,true,M.compact(v));g.restore();
    }
  }
};
})(DS);
