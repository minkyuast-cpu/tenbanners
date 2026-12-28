// 발판을 눌러 쇠판을 쏘고, 날아간 동료에게 판을 접어 채운다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin;
var ink='#14152a',iron='#334067',steel='#7698bd',tin='#c2e3f2',white='#fffde8';
var rust='#a13222',heat='#ff6023',gold='#ffbc29',sky='#118be0',arc='#63ffff';
function read(c,ev,i){
  var a=c.forge,v=c.V,e=ev[i],j,h,w,mark=i;
  if(!e.last)return;
  a.end=v.gclk;
  // 물가와 빈칸에 따라 일행이 달라진다. 더 강한 방어를 가진 채 뛰기도 하고,
  // 자리가 없어 시전자만 뛰지 못하고 방어를 받기도 하므로 두 사건을 따로 읽는다.
  for(j=i+1;j<ev.length&&!M.beatBoundary(ev[j].t);j++){
    h=ev[j];
    if(h.t==='wiMark'&&h.k==='gather'&&h.id===a.id)mark=j;
    w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||h.by!==a.id||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var z={id:h.id,x:w.x*16+8,y:w.y*16+9};
    if(h.t==='hit'&&h.type==='phys'&&h.v>0)a.hits.push(z);
    if(h.t==='gauge'&&h.v<0)a.loss.push(z);
  }
  for(j=i+1;j<mark;j++){
    h=ev[j];w=v.vu[h.id];
    if(!w||w.gone||w.u.side!==c.u.side||ev[mark].ids.indexOf(h.id)<0)continue;
    if(h.t==='leap'&&!w.u.veil&&(h.x!==w.x||h.y!==w.y))
      a.leaps.push({id:h.id,x:w.x*16+8,y:w.y*16+13,tx:h.x*16+8,ty:h.y*16+13});
    if(h.t==='buff'&&M.bestow(c,ev,j,'def',brace))a.party.push(h.id);
  }
  if(a.leaps.length)c.sfx('swoosh');
  if(a.party.length)c.sfx('shieldUp');
  if(!a.hits.length)return;
  c.boom('quakeHit').shake(a.big?.4:.25).stop(a.big?.075:.05);
  if(!c.calm)c.light(c.cx,c.cy,a.big?44:34,a.big?arc:gold,.71,.29);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('colossus',big),{guest:'colossus',tier:big?5:4,own:1,
    motion:big?'쌍발 용수철로 던지고 겹갑옷 채우기':'쇠 발판으로 튕겨 내고 팔 보호대 채우기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?arc:gold).dim(c.e.dur+.45).sfx('press');
      var a=M.bindCast(c,'forge',read,{big:big,x:c.ux*16+8,y:c.uy*16+13,dir:c.dx<0?-1:1,
        owner:c.u,dur:c.e.dur,end:null,leaps:[],party:[],hits:[],loss:[]});
      M.windup(c,'sink',a.dur,big?4:2);
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('throwSpring',{a:a,dur:a.dur+1.18});
        c.fx('throwRivet',{a:a,dur:a.dur+.72});
      }
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 날아갈 때 보이던 빗금과 잠금쇠가 팔에도 남는다.
function shoe(g,big,small){
  box(g,ink,-14,-6,27,12);box(g,ink,-11,-9,21,18);
  box(g,iron,-12,-4,23,8);box(g,steel,-9,-7,17,14);
  box(g,white,-9,-7,17,2);box(g,ink,-6,-5,14,10);
  box(g,big?sky:rust,-5,-4,12,8);
  for(var i=-4;i<=2;i+=6)poly(g,big?arc:gold,[i,-4,i+3,-4,i+6,0,i+3,4,i,4,i+3,0]);
  box(g,tin,-12,-4,3,8);box(g,white,9,-4,2,8);
  if(!small){
    box(g,ink,-11,-2,2,3);box(g,gold,-11,-2,2,1);
    box(g,tin,1,-7,3,2);box(g,white,-5,5,5,1);
  }
}
function brace(g,a,w,v,front,name,pose,step){
  var still=v.calmN,leg=still?0:step===1?1:step===2?-1:0;
  var q=M.wrist(w.plate,name,still?'':pose),l=!still&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var d=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):q.angle;
  var b=a.big,s=still?1:.32+.68*out((v.gclk-a.end)/.38),hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(b){
    place(g,(-3-leg*.5)*q.z,-6*q.z,-.45+leg*.18-hit*.54,s*q.z*(.28+.08*hit));
    shoe(g,true,true);g.restore();
  }
  place(g,q.x+leg*.85,q.y+leg*.5,d-.18*leg,s*q.z);
  box(g,ink,0,-1.5,4+5*k,3);box(g,tin,0,-1,4+5*k,1);
  if(k>.1&&!M.compact(v))for(var j=0;j<3;j++)box(g,b?arc:gold,1+2*k*j,-1.4,1,2.8);
  place(g,2+5*k-hit,0,-.25+.25*k,(b?.35:.29)+.08*(k+hit));
  shoe(g,b,true);g.restore();g.restore();
  place(g,-1-leg*1.7,-1-Math.max(0,leg),0,s*q.z);
  box(g,ink,-2,-1,4,2);box(g,b?arc:gold,-1,-1,3,1);g.restore();
}
// 두 개의 축이 달린 받침에 감긴 용수철. 누르면 코일 사이가 좁아지고 발판은 반동으로 뒤집힌다.
function piston(g,big,h,lean,small){
  box(g,ink,-10,-h,20,h);
  box(g,big?sky:rust,-6,-h,12,h);box(g,big?arc:gold,-2,-h,4,h);
  for(var i=0;i<5;i++){
    var y=-h*(i+.5)/5;
    poly(g,ink,[-12,y,-9,y-3,12,y-6,12,y-1,-12,y+5]);
    poly(g,steel,[-10,y,-9,y-2,10,y-4,10,y-2,-10,y+3]);
    poly(g,white,[-9,y-2,10,y-4,5,y-2,-9,y]);
  }
  place(g,0,-h,lean,1);
  box(g,ink,-20,-5,40,10);box(g,tin,-18,-3,36,4);box(g,white,-15,-4,30,2);
  box(g,ink,-20,-10,6,11);box(g,big?arc:gold,-18,-8,3,8);
  if(!small){box(g,iron,-12,-2,26,5);box(g,big?arc:heat,-9,-1,20,2);}
  g.restore();
}
function engine(g,a,d,v,small){
  var big=a.big,still=v.calmN,f=still?.55:a.end!==null?1:ramp((v.gclk-a.at)/a.dur);
  var u=still?0:out(d/.21),r=still?0:ramp((d-.14)/.45),h=26-16*f+32*u;
  place(g,a.x,a.y,0,(small?.69:1)*(big?1:.85)*(1-.45*r));g.scale(a.dir,1);
  g.globalAlpha*=1-r;
  oval(g,0,0,39,7,ink);
  if(big){
    place(g,-13,-3,-.38+u*.77,.96);piston(g,true,h+5,-.24*u,small);g.restore();
  }
  place(g,big?12:0,-3,.23+.55*u,1);piston(g,big,h,-.49*u,small);g.restore();
  box(g,ink,-31,-10,62,14);box(g,steel,-29,-8,58,7);box(g,white,-27,-8,54,2);
  box(g,iron,-29,-4,58,6);
  for(var i=-2;i<=2;i++)box(g,big?arc:gold,i*7-2,-3,4,3);
  for(var j=-1;j<=1;j+=2){
    place(g,j*24,-3,j*(f-u*2),big?1:.83);
    if(!small)for(i=0;i<8;i++){g.rotate(pi/4);box(g,ink,-3,-13,6,8);box(g,tin,-2,-11,4,4);}
    oval(g,0,0,10,10,ink);oval(g,0,0,8,8,steel);oval(g,0,0,6,6,iron);
    box(g,gold,-4,-4,8,8);box(g,ink,-3,-1,6,2);g.restore();
  }
  g.restore();
}
// 한 사람마다 실제로 떠난 자리에서 도착한 자리까지 호를 그린다. 멀수록 높이를 늘린다.
function toss(g,a,q,i,d,small){
  var u=sat((d-i*.026)/.38);
  if(u<=0||u>=1)return;
  var dx=q.tx-q.x,dy=q.ty-q.y,h=Math.min(68,21+Math.hypot(dx,dy)*.28+i*6);
  var x=q.x+dx*u,y=q.y+dy*u-h*4*u*(1-u),c=a.big?arc:gold;
  for(var j=0;j<(small?1:3);j++){
    g.beginPath();
    var t=Math.max(0,u-.54+j*.06);
    g.moveTo(q.x+dx*t,q.y+dy*t-h*4*t*(1-t));
    g.quadraticCurveTo(q.x+dx*(t+u)/2,q.y+dy*(t+u)/2-h*2*(t+u-2*t*u),x,y);
    g.lineWidth=(small?2:7-j*3)*sin(pi*u);g.strokeStyle=j===0?(small?c:ink):j===1?c:white;g.stroke();
  }
  place(g,x,y,Math.atan2(dy-4*h*(1-2*u),dx),(.31+.36*sin(pi*u))*(i?.87:1));
  shoe(g,a.big,small);g.restore();
}
function dent(g,a,q,d,still,small){
  var f=still?.72:out((d+.04)/.32);
  place(g,q.x,q.y+4,0,f);g.scale(1,.54);
  for(var i=0;i<7;i++){
    g.rotate(2*pi/7);
    var l=(a.big?48:34)-i%3*6;
    poly(g,ink,[0,0,11,-6,18,-2,l,-5,22,2,12,-1]);
    poly(g,a.big?sky:rust,[6,0,11,-4,17,-1,l-3,-4,18,0,12,-2]);
    if(!small&&i%2===0){
      place(g,l+8*f,0,d*4,1-ramp(d/.56));
      box(g,ink,-3,-4,6,8);box(g,tin,-2,-3,4,3);box(g,steel,-2,0,3,3);g.restore();
    }
  }
  g.restore();
}
// 발판과 같은 빗금이 새겨진 강철 주먹. 맞은 곳에만 떨어지고 손등이 먼저 들린다.
function hammer(g,a,d,still,small){
  if(!a.hits.length||d>.75)return;
  var q=a.hits[0],drop=still?1:ramp((d+.045)/.17),lift=still?0:ramp((d-.18)/.54);
  var squash=still?0:sin(pi*sat((d-.12)/.14)),z=(small?.68:1)*(a.big?1.21:.98);
  place(g,q.x,q.y+6-(1-drop)*55-lift*27,0,z);
  g.globalAlpha*=(1-lift)*(.36+.64*drop);
  g.scale(a.dir*(1+.12*squash),1-.15*squash);g.rotate(.18*lift);
  box(g,ink,-11,-63,22,40);box(g,steel,-8,-62,16,37);box(g,tin,-7,-60,5,35);
  for(var i=0;i<3;i++){
    var y=-59+i*8+6*squash;
    box(g,iron,-10,y,20,4);box(g,white,-7,y+3,10,1);
  }
  poly(g,ink,[-18,-24,-12,-31,13,-31,19,-22,18,-7,-19,-7]);
  box(g,steel,-16,-23,32,14);box(g,tin,-13,-27,26,8);
  box(g,white,-14,-25,24,2);box(g,iron,11,-22,5,12);
  place(g,0,-30,0,1.16);shoe(g,a.big,small);g.restore();
  for(i=0;i<4;i++){
    var x=i*9-18,h=(i===0||i===3?-2:0)-lift*(4-i)*2;
    box(g,ink,x,h-15,10,15);box(g,steel,x+1,h-13,7,11);
    box(g,tin,x+2,h-13,5,7);box(g,white,x+1,h-13,7,2);
    box(g,iron,x+1,h-5,7,2);box(g,a.big?arc:gold,x+2,h-3,5,1);
  }
  place(g,-14,-17,-.49+.44*lift,.92);
  box(g,ink,-7,-7,13,17);box(g,tin,-5,-5,9,13);box(g,white,-4,-5,6,3);box(g,iron,-4,3,8,4);g.restore();
  g.restore();
}
X.kind('throwSpring',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end===null?0:v.gclk-a.end,small=M.compactCast(v),still=v.calmN;
  if(d<.59)engine(g,a,d,v,small);
  if(a.end===null||d>=1.14)return;
  g.save();g.globalAlpha*=1-ramp((d-.39)/.75);
  for(var i=0;i<a.hits.length;i++)dent(g,a,a.hits[i],d,still,small);
  g.restore();
  hammer(g,a,d,still,small);
  if(!still)for(i=0;i<a.leaps.length;i++){
    var q=a.leaps[i],w=v.vu[q.id];
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil)toss(g,a,q,i,d,small);
  }
}});
// 맞은 자리에는 쇳조각, 행동 게이지가 깎인 자리에는 떨어진 톱니만 남긴다.
X.kind('throwRivet',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.end===null||!M.visibleCaster(v,a))return;
  var d=v.gclk-a.end;if(d>=.66)return;
  var u=v.calmN?.4:out((d+.02)/.33),c=a.big?arc:gold;
  g.save();g.globalAlpha*=1-ramp((d-.11)/.55);
  for(var i=0;i<a.hits.length&&d<.36;i++){
    var q=a.hits[i];
    for(var j=-1;j<=1;j+=2){
      place(g,q.x+j*(6+10*u),q.y+3-u*9,j*(u-.5),(.35+.65*u)*(a.big?1:.8));
      g.scale(j,1);g.globalAlpha*=1-ramp((d-.12)/.24);
      poly(g,ink,[0,0,6,-16,10,-14,7,-7,20,-10,18,-6]);
      poly(g,c,[2,-2,7,-14,9,-13,5,-6,18,-9,17,-7]);
      poly(g,white,[2,-2,7,-14,5,-6]);g.restore();
    }
  }
  for(i=0;i<a.loss.length;i++){
    q=a.loss[i];place(g,q.x,q.y+6+u*8,.26*u,1);
    for(j=-1;j<=1;j++){
      box(g,ink,j*6-3,-2,6,5);box(g,j?steel:c,j*6-2,-1,4,3);box(g,tin,j*6-2,-1,3,1);
    }
    g.restore();
  }
  g.restore();
}});
M.solo.colossus={floor:1,delay:.32,span:.86,
  scene:function(g,p){
    var a=p.forge;if(!a||a.cut||a.end!==null||a.owner.dead||a.owner.veil)return;
    var f=ramp(p.t/a.dur);
    for(var j=-1;j<=1;j+=2){
      place(g,a.x+j*12,a.y-17-21*(1-f),0,1);
      poly(g,ink,[-8,-6,0,-2,8,-6,8,0,0,5,-8,0]);
      poly(g,a.big?arc:gold,[-6,-4,0,0,6,-4,6,-1,0,3,-6,-1]);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.forge;if(!a||a.cut||a.end===null||v.sim.result)return;
    for(var i=0;i<a.party.length;i++){
      var w=v.vu[a.party[i]],r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      var f=ramp(t),h=sin(pi*t);
      for(var j=-1;j<=1;j+=2){
        place(g,w.x*16+8+j*(27-21*f),w.y*16+6-18*h,j*(1-f)*pi,.68-.35*f);
        shoe(g,true,false);g.restore();
      }
    }
  }
};
})(DS);
