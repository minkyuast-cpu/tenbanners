// 두 손의 빛은 씨앗을 감싼 두 장의 잎. 신전의 빛은 세 번 열리는 꽃문에서 나온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#111c34',pine='#064344',jade='#00a783',mint='#55fac6',lime='#caff66';
var rust='#a44a24',amber='#ff9028',gold='#ffcf39',sun='#fff58a',ivory='#fffef0';
var plum='#812862',rose='#ff5f87',blush='#ffbbba';
function read(c,events,i){
  var a=c.seedpod,v=c.V,e=events[i],b={at:v.gclk,heal:[],clean:[],gauge:[]},seen=Object.create(null);
  a.beats.push(b);if(e.last)a.end=b;
  // 공격 강화는 첫 박자에만 온다. 도중에 움직여 회복이 끊겨도 이미 건넨 씨앗은 그대로 둔다.
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,n:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.v>0&&h.by===a.id)b.gauge.push(h.id);
    if(b===a.beats[0]&&h.t==='buff'&&h.s==='atk'&&!seen[h.id]){
      seen[h.id]=true;
      if(M.bestow(c,events,i,'atk',bud))a.party.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  c.boom(e.last?'holy':'heal').shake(e.last?(a.big?.29:.19):.1);
  if(!v.calmN)c.light(c.v.x,c.v.y-2,e.last?54:33,e.last?sun:mint,e.last?.64:.39,e.last?.56:.3);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dende',big),{guest:'dende',own:1,tier:big?5:4,
    motion:big?'세 번 피는 꽃에서 칼날 꺼내기':'두 잎 열어 빛나는 씨앗 나누기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(.12).castPose(big?sun:mint);
      var a=M.bindCast(c,'seedpod',read,{source:c.v,big:big,s:c.u.face<0?-1:1,beats:[],party:[]});
      c.fx('seedpod',{a:a,dur:c.e.dur+.88});
    },cancel:M.cancelCast
  });
});
function leaf(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[0,2,-7,-4,-9,-12,-6,-19,1,-27,7,-19,9,-10,6,-4]);
  poly(g,hot?plum:pine,[0,.5,-6,-5,-7,-12,-5,-18,1,-25,6,-18,7,-10,5,-5]);
  poly(g,hot?rose:jade,[0,0,-6,-5,-7,-12,-5,-18,1,-25,6,-18,6,-14,1,-8]);
  poly(g,hot?blush:mint,[-2,-3,-6,-7,-7,-12,-5,-18,1,-25,-2,-13]);
  poly(g,hot?ivory:lime,[-6,-11,-5,-18,1,-25,-3,-17]);
  poly(g,ivory,[0,-2,-1,-10,1,-20,1,-12,5,-15,1,-9]);g.restore();
}
function seed(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[0,-15,8,-5,10,2,7,9,0,12,-7,9,-10,2,-8,-5]);
  poly(g,rust,[0,-13,7,-4,8,2,6,8,0,10,-6,8,-8,2,-7,-4]);
  poly(g,amber,[0,-13,7,-4,7,2,3,7,-4,8,-8,2,-7,-4]);
  poly(g,gold,[0,-13,5,-4,5,1,1,5,-5,5,-8,2,-7,-4]);
  poly(g,sun,[0,-13,1,-3,-2,2,-7,1,-7,-4]);
  poly(g,ivory,[-2,-8,-3,-2,-6,0,-6,-3]);g.restore();
}
function star(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[0,-10,2,-2,8,0,2,2,0,10,-2,2,-8,0,-2,-2]);
  poly(g,ivory,[0,-7,1,-1,6,0,1,1,0,7,-1,1,-6,0,-1,-1]);g.restore();
}
// 줄기를 쥔 손을 따라 새순이 굽는다. 평타를 내지를 때 꽃받침이 벌어지고 안에 숨었던 날이 튀어나온다.
function bud(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,h=M.wrist(w.rally,name,calm?'':pose),l=!calm&&w.lunge;
  var hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0,walk=!calm&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var t=l?sat(l.t):0,reach=sin(pi*t),open=ramp(t*4)*(1-ramp((t-.51)*2.1));
  var angle=-.84+h.angle*.45+.31*walk-.62*hit,flex=.27*walk-.52*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=Math.atan2(sin(aim),cos(aim))*open;
    flex+=.35*sin((t-.5)*2*pi);
  }
  var b=a.beats[a.beats.length-1],pulse=calm?0:sin(pi*sat((v.gclk-b.at)/.48));
  place(g,h.x,h.y,angle,h.z*(a.big?.48:.45));
  stroke(g,-7,0,13,0,flex*6,5,ink,pine);stroke(g,-6,0,13,0,flex*6,2.3,jade,lime);
  g.translate(10,0);g.rotate(pi/2-flex);
  var tip=19+18*reach+3*pulse;
  if(a.big)for(var j=-1;j<=1;j+=2){
    place(g,0,-1,j*(1.02-.57*open+.22*walk),.69+.22*open);g.scale(j,1);
    poly(g,ink,[-1,1,-5,-8,-3,-15,2,-21,4,-10,3,-5]);
    poly(g,rose,[0,0,-3,-8,-2,-14,1,-18,3,-11,2,-5]);
    poly(g,sun,[0,0,0,-9,1,-18,3,-11,2,-5]);g.restore();
  }
  poly(g,ink,[0,-tip-2,6,-12,4,-6,0,0,-6,-9]);
  poly(g,gold,[0,-tip,4,-12,3,-6,0,-2,-4,-9]);poly(g,ivory,[0,-tip,0,-5,-4,-9]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.31+.13*pulse+.9*open-.15*hit),.74+.19*open);g.scale(s,1);
    poly(g,ink,[-2,2,-2,-8,3,-18,1,-25,8,-19,10,-11,7,-4]);
    poly(g,a.big?rose:jade,[-1,0,0,-8,5,-17,3,-22,7,-18,8,-11,6,-5]);
    poly(g,a.big?blush:mint,[0,-2,5,-9,6,-16,3,-22,7,-18,8,-11,6,-5]);g.restore();
    if(open>.2&&!M.compact(v))stroke(g,s*17,-8,0,-tip-5,s*9,4*open,a.big?rose:mint,ivory);
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,3,3,open>.4||pulse>.1?ivory:gold);g.restore();
}
// 좁은 싸움터에서는 지붕까지 들어갈 여백을 잰다. 위가 막혔을 때는 발밑에서 피운다.
function perch(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,top=y-v.cam.y,W=v.W/v.k,H=v.H/v.k,below=top<45&&H>2*top;
  var z=Math.min(1,W/115,Math.max(.4,((below?H-top:top)-32)/48)),r=46*z;
  return {x:Math.max(v.cam.x+r,Math.min(v.cam.x+W-r,x+13*a.s)),y:y+(below?1:-1)*(31+19*z),z:z};
}
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 왼쪽과 오른쪽 문짝이 서로 멀어질수록 금실에 매달린 씨앗은 반대로 흔들린다.
function door(g,n,beat,small){
  var x=14+3*n+6*beat;
  box(g,x-4,-14,10,29,ink);box(g,x-2,-12,6,25,rust);box(g,x-2,-12,2.5,24,sun);
  box(g,x+1,-12,1,23,gold);box(g,x-5,-13,12,4,ink);box(g,x-4,-12,10,2,gold);
  box(g,x-5,9,12,5,ink);box(g,x-4,10,10,2,gold);
  poly(g,ink,[x,-9,x+6,-2,x,7,x-5,-2]);poly(g,jade,[x,-7,x+4,-2,x,5,x-3,-2]);
  poly(g,mint,[x,-7,x,-1,x-3,-2]);
  if(small)return;
  place(g,39,-15,.18-.53*beat,1);
  box(g,-.7,0,1.4,11,gold);seed(g,0,14,0,.48);
  box(g,-1,19,2,5,rose);g.restore();
}
function shrine(g,n,beat,small){
  var y=-10-3*beat;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);door(g,n,beat,small);
    poly(g,ink,[-1,12,34,12,38,17,34,19,-1,19]);
    poly(g,rust,[-1,14,34,14,36,17,-1,17]);
    poly(g,sun,[-1,13,34,13,35,15,-1,15]);
    place(g,0,y,0,1);
    poly(g,ink,[-1,-8,9,-8,22,-4,35,-4,45,-9,42,-1,35,3,-1,3]);
    poly(g,pine,[-1,-7,8,-7,21,-3,35,-3,43,-7,40,-1,33,1,-1,1]);
    poly(g,jade,[-1,-7,8,-7,24,-2,9,-4,-1,-3]);
    poly(g,gold,[-1,-2,35,-2,43,-7,40,-2,34,1,-1,1]);
    poly(g,ivory,[-1,-2,35,-2,43,-7,36,-1,-1,-1]);
    if(!small)for(var j=1;j<=4;j++)box(g,j*6,-1,2,2,j<=n?ivory:rust);
    g.restore();g.restore();
  }
  poly(g,ink,[-8,y-5,0,y-12,8,y-5,0,y+3]);poly(g,gold,[-6,y-5,0,y-10,6,y-5,0,y+1]);
  star(g,0,y-5,0,.55,amber);
  for(var i=-1;i<=1;i++){
    oval(g,i*8,16,3,3,ink);oval(g,i*8,16,2,2,i+1<n?sun:rust);
  }
}
function blossom(g,n,d,a,small){
  var beat=out((d+.01)/.16)*(1-ramp((d-.19)/(a.end?.44:.39))),last=!!a.end;
  var angle=.18+beat*(last?1.19:.79),k=1+.12*beat;
  if(a.big){
    shrine(g,n,beat,small);
    for(var j=-2;j<=2;j++)leaf(g,0,11,j*(.21+.39*beat+.06*n),(.68+.06*n)*k,true);
  }else{
    for(var s=-1;s<=1;s+=2){
      place(g,0,12,0,1);g.scale(s,1);
      leaf(g,0,0,.94+.61*beat,.89,false);
      leaf(g,0,0,angle,1.18,false);g.restore();
    }
    poly(g,ink,[-10,10,0,14,10,10,6,17,0,20,-6,17]);
    poly(g,gold,[-7,12,0,16,7,12,5,16,0,18,-5,16]);
  }
  var h=a.big?5-7*beat:2-10*beat;
  seed(g,0,h,0,(a.big?.66:.89)*k);star(g,1,h+1,0,.46+.35*beat,amber);
  if(!small)for(var i=0;i<9;i++){
    var t=i*pi*2/9+1.1*d,rx=(a.big?38:27)+7*beat,ry=15+3*beat;
    star(g,cos(t)*rx,sin(t)*ry,d,(i%3?.31:.52)*(.45+beat),i%2?mint:sun);
  }
}
function stem(g,r,w,d,a){
  var x=w.x*16+8,y=w.y*16+13,f=sin(pi*sat(d/.64));
  g.save();g.globalAlpha*=.83;
  for(var s=-1;s<=1;s+=2){
    var u=r.x+s*(a.big?30:5)*r.z;
    g.beginPath();g.moveTo(x,y);
    g.bezierCurveTo(x+s*(47+9*f),y,u+s*22,r.y+28*r.z,u,r.y+11*r.z);
    g.strokeStyle=ink;g.lineWidth=4*r.z;g.stroke();
    g.strokeStyle=jade;g.lineWidth=2.3*r.z;g.stroke();
    g.strokeStyle=lime;g.lineWidth=.95*r.z;g.stroke();
    leaf(g,x+s*13,y-1,s*(1.1+.23*f),.61*r.z,false);
  }
  g.restore();
}
// 다친 동료에게만 회복량에 맞는 크기의 잎이 솟는다. 게이지가 찬 발과 독이 떨어진 자리는 따로 읽는다.
function gifts(g,b,d,v){
  if(d>=.54)return;
  var t=v.calmN?.38:sat(d/.54),q=out(t),count=0,small=M.compact(v);
  var groups=[b.heal,b.clean,b.gauge];
  g.save();g.globalAlpha*=1-ramp((t-.52)/.48);
  for(var j=0;j<3;j++)for(var i=0;i<groups[j].length;i++){
    var h=groups[j][i],w=v.vu[j?h:h.id];if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(w.u.face<0?-1:1,1);
    if(!j){
      var z=(.23+.31*sat(h.n/Math.max(1,w.u.mhp*.16)))*(.67+.33*q);
      leaf(g,-6,6,-.22-.79*q,z,false);
      star(g,-10,-2-q*8,0,z+.11,mint);
    }else if(j===1){
      star(g,11+q*3,-4-10*q,.5*q,.75,blush);
    }else poly(g,sun,[-6,11-2*q,0,7-2*q,6,11-2*q,0,10-2*q]);
    g.restore();
    if(++count>=(small?7:18)){g.restore();return;}
  }
  g.restore();
}
X.kind('seedpod',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),n=a.beats.length,b=a.beats[n-1];if(!w||!b)return;
  var d=v.gclk-b.at;
  if(v.onScreen(w.x,w.y)&&(!a.end||d<.72)){
    var r=perch(v,w,a),u=v.calmN?.17:d,small=M.compact(v);
    var z=v.calmN?1:(.55+.45*out((v.gclk-a.at)/.21))*(1-(a.end?ramp((u-.37)/.35):0));
    g.save();g.globalAlpha*=z;
    if(!small)stem(g,r,w,u,a);
    place(g,r.x,r.y,0,r.z*z);
    blossom(g,n,u,a,small);g.restore();g.restore();
  }
  gifts(g,b,d,v);
}});
// 마지막 꽃문을 통과한 꽃잎이 아직 공격 강화를 지닌 동료 곁에서 두 장의 날로 갈라진다.
M.solo.dende={floor:1,delay:.04,span:1.02,
  scene:function(g,p){
    var a=p.seedpod,w=a&&a.source;if(!w||a.cut||w.gone||w.u.dead||w.u.veil)return;
    var t=sat((p.t-p.mark)/.44);if(t>=1)return;
    for(var s=-1;s<=1;s+=2)star(g,p.x+s*(13+out(t)*14),p.y+3-12*t,s*t,1-t,a.big?blush:mint);
  },
  draw:function(g,p,t,v){
    var a=p.seedpod,w=a&&a.end&&M.visibleCaster(v,a);
    if(!w||M.compact(v)&&!D.direction.finishPreview(v))return;
    var r=perch(v,w,a),n=0;
    for(var i=0;i<a.party.length;i++){
      var z=v.vu[a.party[i]],item=z&&M.worn(v,z,'rally');
      if(!item||item.a!==a||!v.onScreen(z.x,z.y))continue;
      var s=(n%2?1:-1)*a.s,u=sat(t*1.34-.041*n++),q=ramp(u/.63);
      var x=r.x+s*20*r.z,y=r.y+3,tx=z.x*16+8+(z.u.face<0?-10:10),ty=z.y*16+6;
      if(u<.63){
        var dx=tx-x,dy=ty-y,bend=s*(16+4*n),k=4*q*(1-q),back=sat(q-.24);
        var px=x+q*dx+k*bend,py=y+q*dy-11*k;
        stroke(g,x+back*dx+bend*4*back*(1-back),y+back*dy-44*back*(1-back),px,py,-4*s,4.7,rose,sun);
        leaf(g,px,py,s*(.4+pi*q),.43+.16*k,true);
      }else if(u<1){
        var bloom=sin(pi*(u-.63)/.37);
        for(var j=-1;j<=1;j+=2)leaf(g,tx,ty,j*(.31+.92*bloom),bloom*.58,true);
        star(g,tx,ty,0,bloom,gold);
      }
      if(n>=7)break;
    }
  }
};
})(DS);
