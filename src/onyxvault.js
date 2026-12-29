// 검은 관의 문짝과 달을 비추는 거울. 낙하는 처음 고른 바닥에서, 금이 간 자국은 마지막에 맞은 사람에게서 그린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100c20',jet='#241637',deep='#4a277b',plum='#8c4adf',lilac='#d193ff',pearl='#f7e6ff',
    blue='#30419d',azure='#488dfe',aqua='#50efff',frost='#bbffff',white='#fffef5',gold='#ffd68a';
function read(c,ev,i){
  var a=c.onyx,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,seal,'magic');
  if(!b)return;
  b.loss=[];
  if(e.last){
    // 표식과 방어 감소는 따로 풀린다. 면역인 병사에게는 실제 남은 쪽만 붙인다.
    for(var j=0;j<a.marks.length;j++){
      var id=a.marks[j].id,z=v.vu[id];
      z.seam.full=z.u.st.mark.t;
      a.links.push({id:id,slot:'seam'});
    }
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
      if(h.t==='gauge'&&h.by===a.id&&h.v<0&&!w.u.veil)b.loss.push({id:h.id,x:w.x*16+8,y:w.y*16+6,n:-h.v});
      if(a.big&&h.t==='buff'&&h.s==='def'){
        M.claspLoss(c,w,ev,i,split);
        if(w.splinter&&w.splinter.a===a){
          w.splinter.full=w.u.buffs.def.t;
          a.links.push({id:h.id,slot:'splinter'});
        }
      }
    }
    M.wearLinked(c,a.links,null,blade);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=a.y/16-.5;
  if(!e.last){
    c.sfx('aiz_glass').shake(.19);
    if(!v.calmN)c.light(x,y-1,38,frost,.72,.38);
    return;
  }
  c.boom('yoruCut').shake(a.big?.42:.28).stop(a.big?.08:.05);
  if(v.calmN)return;
  var rim=a.big?aqua:lilac;
  c.light(x,y-.45,46,rim,.78,.45);
  c.fx('shock',{x:x,y:y,r0:5,r:a.big?52:40,w:4,c:rim,dust:deep,dur:.55});
  if(M.compactCast(v))return;
  c.fx('crack',{x:x,y:y+.2,r:a.big?35:26,n:8,c:rim,dur:2.4});
  c.burst(x,y-.65,[ink,rim,pearl],a.big?22:14,{spd:86,up:40,grav:120,life:.7,size:3});
  if(a.big)c.flash(pearl,.08).wash(deep,.08,.6);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nostradamus',big),{guest:'nostradamus',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'거울을 깨고 모은 조각으로 검은 관 닫기':'두 문을 맞물려 검은 관 닫기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.5).castPose(big?aqua:lilac).sfx('dark');
      var a=M.bindVolley(c,'onyx',big,read),pt=M.diamondCenter(c,a.tiles);
      a.x=pt.x;a.y=pt.y;a.links=[];
      a.times=a.times.map(function(t){return t+c.e.fall;});
      a.trueGlass=c.u._wiS===c.e.sk&&c.u._wiK>1;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',.48,big?4:3);a.pose=c.windup;
      c.at(.29,function(){if(!a.end&&M.visibleCaster(c.V,a))c.sfx('wallUp');});
      for(var j=0;j<2;j++)c.fx('onyxvault',{L:j,a:a,dur:c.e.dur+.89});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function jewel(g,c){
  poly(g,ink,[0,-9,6,0,0,9,-6,0]);
  poly(g,c,[0,-7,4,0,0,7,-4,0]);
  poly(g,white,[0,-7,0,1,-4,0]);poly(g,deep,[0,1,4,0,0,7]);
}
function glint(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-12,1,-2,8,0,1,2,0,11,-1,2,-8,0,-1,-2]);
  box(g,white,-1,-2,2,4);g.restore();
}
// 검은 칼등과 거울 날 사이로 비치는 빛은 이미 판정이 난 주문의 기세만 따른다.
function sword(g,a,k,small){
  var edge=a.big?aqua:lilac;
  box(g,ink,-10,-2,17,4);box(g,gold,-10,-2,2,4);box(g,plum,-7,-1,10,2);
  poly(g,ink,[3,-3,24,-3,33,-7,30,0,23,4,4,4]);
  poly(g,edge,[5,-2,24,-2,31,-5,28,0,21,3,5,3]);
  poly(g,jet,[6,-2,24,-2,30,-4,22,0,5,1]);
  poly(g,white,[6,2,24,0,31,-5,28,0,21,3,5,3]);
  poly(g,ink,[1,-8,7,-6,10,0,7,6,1,8,4,0]);
  poly(g,gold,[3,-6,7,-4,8,0,7,4,3,6,5,0]);
  place(g,6,0,0,.54);jewel(g,edge);g.restore();
  if(!small)glint(g,20+9*k,-1-2*k,(a.trueGlass?.66:.39)+.26*k,a.trueGlass?gold:edge);
}
function gesture(v,w,pose,step){
  if(v.calmN)return {walk:0,hit:0,jab:0};
  return {walk:step===1?1:step===2?-1:0,hit:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0,
    jab:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0};
}
function blade(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),m=gesture(v,w,pose,step),aim=w.lunge?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,h.x+1.3*m.jab-m.hit,h.y-.63*m.walk+1.3*m.hit,
    (-.94+h.angle+.19*m.walk)*(1-m.jab)+aim*m.jab-.75*m.hit,.45*h.z*(1+.26*m.jab));
  sword(g,a,m.jab,M.compact(v));g.restore();
}
function seal(g,a,w,v,front,name,pose,step){
  var m=gesture(v,w,pose,step);
  place(g,-5-m.jab,-6+m.walk+2*m.hit,-.35+.3*m.walk+.46*m.jab,.54+.23*m.hit);
  g.globalAlpha*=ramp(5*w.u.st.mark.t/w.seam.full);
  jewel(g,a.big?aqua:lilac);g.restore();
}
function split(g,a,w,v,front,name,pose,step){
  var m=gesture(v,w,pose,step);
  place(g,2+.7*m.walk,-1.4-m.jab,.23*m.walk-.45*m.hit+.32*m.jab,.52+.16*m.hit);
  g.globalAlpha*=ramp(5*w.u.buffs.def.t/w.splinter.full);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(1+2*m.hit),0,0,1);g.scale(s,1);
    poly(g,ink,[0,-5,6,-6,6,0,1,5,2,0,0,-1]);
    poly(g,aqua,[1,-4,5,-5,5,-1,2,3,3,0,1,-1]);
    poly(g,blue,[2,-3,5,-4,4,-1]);g.restore();
  }
  g.restore();
}
// 검은 문짝은 밖에서 솟아 안쪽으로 돌며 맞물린다. 가운데 틈은 닫히는 순간까지 비운다.
function door(g,big,shut,small){
  var rim=big?aqua:lilac,side=big?blue:deep;
  poly(g,ink,[-1,0,-1,-48,5,-51,9,-51,12,-58,15,-51,20,-47,22,-42,22,-6,17,-1,5,2]);
  poly(g,side,[0,-1,0,-47,6,-50,11,-49,12,-54,15,-49,20,-45,21,-40,21,-8,16,-2,5,1]);
  poly(g,jet,[2,-1,2,-46,12,-48,17,-43,17,-7,13,-3,4,0]);
  poly(g,ink,[4,-4,4,-43,11,-46,15,-40,15,-8,11,-5]);
  poly(g,rim,[0,0,0,-47,5,-49,10,-48,15,-43,6,-47,2,-45,2,-1]);
  poly(g,pearl,[0,-47,2,-48,1,-10,0,0]);
  poly(g,plum,[6,-4,17,-9,21,-16,21,-9,15,-4]);
  poly(g,rim,[6,-4,17,-9,21,-16,17,-7]);
  poly(g,ink,[12,-46,16,-40,16,-5,14,-8,14,-34]);
  if(!small){
    box(g,side,8,-41,2,32);box(g,rim,8,-39,1,28);
    for(var i=0;i<3;i++)box(g,plum,18,-37+6*i,2,3);
    poly(g,gold,[3,-10,6,-6,13,-8,5,-4]);
  }
  place(g,9,-24,0,.83+shut*.4);jewel(g,shut>.87?white:rim);g.restore();
}
function chip(g,big){
  poly(g,ink,[-5,-6,1,-14,6,4,-2,10]);
  poly(g,big?aqua:lilac,[-4,-6,1,-12,5,4,-2,8]);
  poly(g,big?blue:deep,[1,-12,5,4,-2,8,1,1]);
  poly(g,white,[-4,-6,1,-12,-3,-4,-2,7]);
}
// 1타에 깨진 달을 조각마다 뒤집어 모은다. 여진은 움직이는 시전자를 따라가지 않는다.
function mirror(g,a,q,phase,small){
  var n=small?6:10,i;
  if(!a.taps.length){
    place(g,0,-15-16*q,0,.22+.78*out(q*1.65));
    var r=24;
    oval(g,0,0,r+3,r+3,ink);oval(g,0,0,r+2,r+2,aqua);oval(g,0,0,r,r,blue);
    poly(g,azure,[-22,3,-13,-18,4,-23,19,-12,22,0,17,15,-5,22,-15,16]);
    oval(g,-2,-3,17,17,white);oval(g,4,-8,14,14,blue);
    poly(g,frost,[-20,-9,1,-23,5,-22,-23,0]);
    poly(g,aqua,[3,21,21,-6,19,5,10,18]);glint(g,11,-10,1,frost);
    if(!small)for(i=0;i<5;i++){
      var angle=i*1.26+.18,f=ramp((q-.55-i*.04)*4);
      place(g,0,0,angle,f);poly(g,ink,[0,0,11,-4,13,0,24,-2,12,2,10,-1]);g.restore();
    }
    g.restore();
  }else if(!a.end){
    var t=out(phase*2),pull=ramp((phase-.57)/.43);
    for(i=0;i<n;i++){
      var an=pi*2*i/n+phase*1.68,d=(11+32*t)*(1-.82*pull);
      place(g,cos(an)*d,-19+sin(an)*d*.73-14*pull,an+pi*.5+sin(phase*pi)*2,.9-.32*pull);
      chip(g,true);g.restore();
    }
  }
}
function floor(g,a,q,b,age,phase,small){
  var fade=a.end?1-ramp(age/.78):1;
  g.save();g.globalAlpha*=fade;
  var c=a.big?aqua:lilac,i;
  for(i=0;i<a.tiles.length;i++){
    var u=a.tiles[i],x=u[0]*16+8,y=u[1]*16+11,h=1.2+q*2;
    poly(g,ink,[x-7,y,x,y-h-1,x+7,y,x,y+h+1]);
    poly(g,c,[x-6,y,x,y-h,x+6,y,x,y+1]);
  }
  place(g,a.x,a.y+5,0,1);
  var lift=out(q*1.55),w=lift*(a.big?40:33),d=a.big?21:17;
  g.save();g.globalAlpha*=.61;
  poly(g,ink,[-w,d*.37,-w,-d*.6,0,-d,w,-d*.6,w,d*.37,0,d]);g.restore();
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,deep,[0,d-3,w,d*.37-3,w,d*.37+2,0,d+2]);
    poly(g,c,[0,d-3,w,d*.37-3,w,d*.37-2,0,d-1]);
    if(!small)for(i=1;i<=4;i++){
      var f=i*.19;box(g,pearl,Math.round(f*w),Math.round(d*(1-f*.63)-1),2,2);
    }
    g.restore();
  }
  if(a.big&&lift)mirror(g,a,q,phase,small);
  g.restore();g.restore();
}
// 마주 선 두 문을 잠글 때는 빛이 안으로, 열린 다음에는 깨진 면이 밖으로 뻗는다.
function vault(g,a,q,b,age,phase,small){
  var big=a.big,up=out((q-.06)*1.5),s;
  var shut=b?a.end?1:0:big?0:ramp((q-.74)/.26);
  if(big&&b&&!a.end)shut=ramp((phase-.68)/.32);
  var scatter=a.end?sat(age/.51):0;
  var scale=big?1.04:.87;
  if(scatter<1&&up)for(s=-1;s<=1;s+=2){
    var kick=b&&!a.end?sin(phase*pi):0;
    place(g,a.x,a.y+12,0,scale);
    g.scale(s,1);g.translate((big?20:24)*(1-shut)+kick*1.7+14*out(scatter),9*scatter*scatter);
    g.rotate(.07*(1-shut)-.19*kick+.38*scatter);
    g.globalAlpha*=1-ramp(scatter*1.55);
    g.scale(.56+.44*shut,up);
    door(g,big,shut,small);g.restore();
  }
  if(!b&&!big){
    // 검은 쇠촉이 점점 안쪽을 향한다. 아직 피해를 받지 않은 적에게는 닿지 않는다.
    for(s=-1;s<=1;s+=2)for(var j=0;j<(small?1:3);j++){
      var k=ramp((q-.3-j*.09)*3);
      place(g,a.x+s*(38-14*shut),a.y-27+j*14,0,k*.78);g.scale(s,1);
      poly(g,ink,[7,-4,4,0,7,4,-4,4,-17,0,-4,-4]);
      poly(g,lilac,[5,-2,3,0,5,2,-5,2,-16,0,-5,-2]);
      poly(g,white,[4,-1,-16,0,-3,-1]);g.restore();
    }
  }
  if(!a.end)return;
  var count=small?6:big?16:11,h=sat(age/.69),f=out(h),r;
  if(h<1)for(var i=0;i<count;i++){
    r=pi*2*i/count+.28;
    var dist=f*(34+i%4*8);
    place(g,a.x+cos(r)*dist,a.y-13+sin(r)*dist*.76-27*h+46*h*h,r*.5+h*(i%2?-4:4),(.54+i%3*.17)*(1-h*h));
    chip(g,big&&i%3);g.restore();
  }
}
function impact(g,a,b,age,small){
  var i,k=1-ramp(age/(a.end?.35:.29)),edge=a.big?aqua:lilac;
  if(k>0){
    for(i=0;i<b.blocks.length;i++){
      var p=b.blocks[i];stroke(g,p.x-9,p.y-8,p.x-9,p.y+8,-7,5*k,blue,frost);
    }
    for(i=0;i<b.hits.length;i++){
      var h=b.hits[i],s=(a.end?1:-1)*a.s;
      place(g,h.x,h.y,s*.46,(a.end?1.14:.87)*k);
      poly(g,deep,[0,-27,5,-4,14,0,4,3,-1,14,-4,3,-12,0,-4,-5]);
      poly(g,edge,[0,-25,3,-3,14,0,1,1,-1,13,-2,2,-12,0,-2,-2]);
      poly(g,white,[0,-19,1,-2,8,0,2,1,0,8,-2,1,-6,0,-1,-1]);g.restore();
    }
    if(b.hits.length&&a.end){
      place(g,a.x,a.y-11,0,k);
      stroke(g,0,-62,0,33,0,12,edge,white);
      stroke(g,-55,0,55,0,0,7,edge,white);glint(g,0,0,2.1,white);g.restore();
    }
  }
  // 깎인 게이지 열 칸마다 거울 이가 하나 빠진다. 적게 깎인 끝 조각은 더 작다.
  var t=sat(age/.54);
  if(!small&&t<1)for(i=0;i<b.loss.length;i++){
    var u=b.loss[i],n=Math.ceil(u.n/10);
    for(var j=0;j<n;j++){
      var x=u.x+(j-(n-1)*.5)*12*out(t),y=u.y+22*t-(j%2?17:24)*sin(pi*t);
      place(g,x,y,t*2.8,(.16+.24*sat(u.n/10-j))*(1-t*t));jewel(g,gold);g.restore();
    }
  }
}
X.kind('onyxvault',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),b=a.taps[a.taps.length-1];
  var t=still?.67:v.gclk-a.at,age=b?(still?.12:v.gclk-b.at):0;
  var q=b?1:sat(t/a.times[0]),phase=b&&!a.end?(still?.34:sat(age/(a.times[1]-a.times[0]))):0;
  if(!p.L){floor(g,a,q,b,age,phase,small);return;}
  if(!b&&t<.84){
    var pose=w.skp===a.pose&&a.pose,s=a.s;
    place(g,w.x*16+8+(pose?pose.ox:0)+s*5,w.y*16+4+(pose?pose.oy:0),0,.74);
    g.scale(s,1);g.rotate(-1.45+1.37*ramp((t-.27)/.34));g.globalAlpha*=1-ramp((t-.61)/.23);
    sword(g,a,q,small);g.restore();
  }
  if(!still||!a.end)vault(g,a,q,b,age,phase,small);
  if(b&&!still)impact(g,a,b,age,small);
}});
M.solo.nostradamus={floor:1,delay:.12,span:.84,
  scene:function(g,p){
    var a=p.onyx,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.u.veil||w.gone||a.end)return;
    for(var i=0;i<a.times.length-a.taps.length;i++){
      place(g,p.x-5+i*8,p.y+7,0,.63);jewel(g,a.trueGlass?gold:lilac);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.onyx;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 깨진 거울에 남은 달빛이 물결을 따라 짧게 흩어진다.
    place(g,a.x,a.y+6,0,1);
    for(var i=0;i<8;i++){
      var k=sat(t*1.5-i*.07),y=i*2.8+9*k-9,x=sin(i*2+t*6)*7*k;
      var d=(12+10*sin(pi*i/8))*(1-k*k);
      stroke(g,x-d,y,x+d,y,2.5,3.2,blue,i%2?aqua:frost);
      if(i%3===0)glint(g,x+d*.7,y,.6*(1-k),pearl);
    }
    g.restore();
  }
};
})(DS);
