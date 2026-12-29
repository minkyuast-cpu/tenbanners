// 고스트의 유리 낫. 낫이 지나갈 길과 돌진이 끝난 자리를 구별한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#0c102c',deep='#302b64',violet='#713bcb',purple='#b276ff',blue='#17519c',
    aqua='#34e8ff',ice='#c1faff',rose='#ff387f',hot='#ffa6ce',mint='#5dffad',white='#fffef7';
function spot(w,h){return {x:w.x*16+8,y:w.y*16+6,n:h.v,id:h.id};}
function read(c,ev,i){
  var v=c.V,a=c.glasskama,e=ev[i],ids=e.ids||[];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,n:a.taps.length,hits:[],blocks:[],loss:[],life:[]},from;
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    // 회복은 피해를 입힌 직후 본인에게 들어온 만큼만. 체력이 가득 찼을 때는 빈 줄이 된다.
    if(h.id===a.id){
      if(e.last&&h.t==='leap'&&h.dash)a.land={x:h.x*16+8,y:h.y*16+6};
      if(h.t==='heal'&&h.v>0&&!h.drain&&from){
        b.life.push({id:from.id,x:from.x,y:from.y,n:h.v});from=null;
      }
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'||h.t==='shd'){
      from=null;
      if(w.u.veil||h.v<=0)continue;
      if(h.t==='shd')b.blocks.push(from=spot(w,h));
      else if(h.type==='magic'&&h.by===a.id&&(!h.series||h.series===c.qid))b.hits.push(from=spot(w,h));
    }
    if(!e.last)continue;
    if(!w.u.veil&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push(spot(w,h));
    if(h.t==='status'&&h.s==='slow'){
      var st=M.activeStatus(c,w,ev,i,0);
      if(st){M.clasp(c,w,'st','slow',ankle);w.snare.full=st.t;a.bound.push(h.id);}
    }
  }
  if(e.last)M.wearLinked(c,a.bound,'snare',wrist);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length&&e.last)c.sfx('guard');return;}
  if(!e.last){
    if(v.gclk-a.sound>.1){a.sound=v.gclk;c.sfx('swoosh').shake(.1);}
    return;
  }
  c.boom('dark').sfx('phase').shake(a.big?.41:.25).stop(a.big?.074:.049);
  if(v.calmN)return;
  var target=b.hits[b.hits.length-1],x=(target.x-8)/16,y=(target.y-6)/16;
  c.lunge(a.dx,a.dy).light(x,y,a.big?51:37,a.big?rose:aqua,.68,.29);
  if(M.compactCast(v))return;
  c.spray(x,y,[aqua,purple,white,hot],a.big?15:8,a.angle,1.21,{spd:104,up:30,life:.52,grav:130,size:2});
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(big?rose:aqua).sfx('phase');
  var a=M.bindBreach(c,'glasskama',big,read);
  a.bound=[];a.sound=-1;
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,'back',a.times[0],4);
  if(!c.calm)c.fx('wi_doom_ghost',{a:a,L:0,dur:c.e.dur+1.09});
  c.fx('wi_doom_ghost',{a:a,L:1,dur:c.e.dur+1.09});
}
D.WI_DOOM_FX.kinds.ghost='wi_doom_ghost';
D.WI_VFX.doom_ghost={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ghost',big),{guest:'ghost',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'두 낫으로 틈을 열어 몸을 통과하기':'유리 낫을 돌려 적을 지나가기'});
});
function cut(g,x,y,r,c){
  place(g,x,y,.21,r);
  poly(g,c,[0,-1,.21,-.21,.78,0,.21,.21,0,1,-.21,.21,-.78,0,-.21,-.21]);
  poly(g,white,[0,-.73,.13,0,0,.8,-.13,0]);g.restore();
}
function move(w,v,step){
  if(v.calmN)return {k:0,h:0,f:0};
  return {k:step===1?1:step===2?-1:0,h:w.hit?sin(pi*sat(w.hit.t)):0,f:w.lunge?sin(pi*sat(w.lunge.t)):0};
}
// 남은 둔화 시간에 따라 족쇄의 보석이 작아진다. 발을 뗄 때마다 사슬이 끌려온다.
function ankle(g,a,w,v,front,name,pose,step){
  var m=move(w,v,step),k=m.k,h=m.h,f=m.f,c=a.big?rose:aqua;
  var l=sat(w.u.st.slow.t/w.snare.full);
  place(g,1+k+f*1.9-h,.33-.58*k-1.5*h,.18*k+.36*f-.55*h,1);
  for(var i=0;i<3;i++){
    var x=-3-i*(1.87+.35*f),y=1+i*(k*.42+.48*h);
    oval(g,x,y,1.6,1.2,ink);oval(g,x,y,1.1,.53,i===2?c:ice);
  }
  poly(g,ink,[-3,-2,2,-2,4,-3,3,2,0,3,-3,2]);
  poly(g,deep,[-2,-1,3,-1,2,1,0,2,-2,1]);
  cut(g,0,0,.85+2.24*l,c);g.restore();
}
// 손잡이와 낫날은 한 축에서 접힌다. 바깥 날은 얇은 흰 면, 안쪽은 갈라진 유리의 짙은 면이다.
function sickle(g,pink,open,small){
  var c=pink?rose:aqua,hi=pink?hot:ice,lo=pink?violet:blue;
  poly(g,ink,[-27,7,-26,2,-22,0,-17,1,-6,-3,2,-3,1,3,-17,5,-20,8]);
  poly(g,lo,[-25,4,-20,2,-14,2,-3,-2,1,1,-18,4,-21,6]);
  poly(g,hi,[-24,3,-16,2,0,-2,-6,1,-18,3]);
  if(!small)for(var i=0;i<3;i++){
    var x=-20+i*3;
    poly(g,c,[x,1,x+1,1,x+3,5,x+1,5]);
  }
  place(g,0,0,1.37*(1-open),1);
  poly(g,ink,[-10,-5,0,-8,13,-6,22,1,26,12,24,23,18,32,16,19,12,11,5,8,-4,8,-12,14,-9,4,-18,-2]);
  poly(g,lo,[-14,-2,-2,-6,11,-5,20,2,24,12,23,21,19,28,17,18,13,10,6,6,-4,6,-9,10,-7,3]);
  poly(g,c,[-13,-2,-1,-6,10,-5,19,1,24,12,22,21,19,28,19,15,13,5,4,1,-4,1]);
  poly(g,hi,[-12,-2,0,-6,10,-5,18,1,21,6,11,-2,4,-2]);
  poly(g,white,[19,28,23,16,21,7,24,12,23,21]);
  poly(g,deep,[4,2,13,5,20,15,13,9,7,6,-5,5,-8,8,-6,2]);
  poly(g,hi,[8,6,14,9,18,17,12,10]);
  if(!small){
    poly(g,ink,[6,-4,10,0,8,3,11,1,15,3]);
    poly(g,white,[12,-2,18,1,20,6,15,1]);
    cut(g,18,1,4,hi);
  }
  g.restore();oval(g,0,0,6,6,ink);oval(g,0,0,4.6,4.6,c);oval(g,0,0,3.2,3.2,lo);
  cut(g,0,0,3.8,white);
}
function wrist(g,a,w,v,front,name,pose,step){
  var m=move(w,v,step),k=m.k,h=m.h,f=m.f,c=a.big?rose:aqua;
  if(!front){
    place(g,-2,-5-k*.5+h,-.15+.16*k-.27*f,1);
    stroke(g,3,-3,-9-f*5,4,-3,5,deep,c);stroke(g,1,-1,-13,1+k,-1,2,violet,ice);
    g.restore();return;
  }
  var hand=M.wrist(a,name,v.calmN?'':pose);
  place(g,hand.x+1+k*.52+3*f-h,hand.y+k*.65-1-2*h,hand.angle-.92+.21*k+1.48*f-.54*h,.29*hand.z);
  if(f)stroke(g,-4,-30,36,10,-25,10*f,violet,white);
  sickle(g,a.big,.75+f*.25,true);g.restore();
}
// 낫 끝으로 벌린 틈에서 반대편 날이 보인다. 날이 가로지르는 동안 두 색이 포개진다.
function rift(g,a,reach,wide,small,t){
  var n=reach*.5;
  place(g,0,0,0,1);g.scale(1,wide);
  poly(g,ink,[-12,0,n*.4,-8,n,-11,n*1.6,-7,reach+17,0,n*1.6,8,n,11,n*.45,7]);
  poly(g,deep,[-9,0,n,-10,reach+13,0,n,9]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    var c=a.big&&s>0?rose:aqua;
    stroke(g,-11,0,reach+13,0,24,7,a.big?violet:blue,c);
    stroke(g,-8,0,reach+12,0,25,3,c,white);
    if(!small)for(var i=0;i<6;i++){
      var u=(t*1.62+i/6)%1,x=reach*(s>0?1-u:u),y=11+6*sin(u*pi);
      poly(g,i%2?c:white,[x-8,y,x+4,y-2,x+9,y]);
    }
    g.restore();
  }
  g.restore();
}
function swing(g,x,y,rot,z,s,open,small){
  var pink=s>0;
  place(g,x,y,rot,z);
  if(!small){
    stroke(g,-35,17,-6,-2,-18,9,pink?violet:blue,pink?rose:aqua);
    stroke(g,-43,10,-5,1,-11,4,pink?hot:ice,white);
    cut(g,-32,9,4,pink?hot:ice);
  }
  sickle(g,pink,open,small);g.restore();
}
function blades(g,a,t,u,small){
  var span=a.times[a.times.length-1],q=sat(t/span),n=a.len,arm=out(t/.18),fade=ramp((u-.31)/.45);
  if(fade>=1)return;
  g.save();g.globalAlpha*=1-fade;
  if(!a.big){
    // 하나는 앞날로 줄을 긋고 등날을 돌려 다시 거둔다.
    var back=ramp((t-a.times[1])/(span-a.times[1]+.23)),go=ramp((t-.05)/(a.times[1]-.05));
    swing(g,4+(n-11)*go*(1-back),-11-11*arm+4*sin(4*q),-.88+.97*go+pi*back+.82*u,
      (.51+.36*arm)*(1-.42*fade),-1,arm,small);
  }else{
    // 맞은편 두 자루가 서로 다른 쪽에서 나타나 마지막 박자에 교차한다.
    var pass=ramp((t-span*.32)/(span*.68+.14)),spread=out(u/.33);
    for(var s=-1;s<=1;s+=2){
      var x=n*.5+s*(n*.4-n*.85*pass),y=s*(14+15*arm-8*sin(pi*pass)+8*spread);
      var r=(s>0?pi:0)+s*(.69-.9*arm+.26*sin(pi*q)+spread*1.18);
      swing(g,x,y,r,(.55+.31*arm)*(1-.27*fade),s,arm,small);
    }
  }
  g.restore();
}
function impact(g,a,b,v,age,small){
  var q=sat(age/(a.end?.43:.15)),k=out(q);
  if(q<1){
    g.save();g.globalAlpha*=1-q*q;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var s=(i+b.n)%2?-1:1,c=a.big&&s>0?hot:aqua;
      place(g,h.x,h.y,a.angle+s*(.78+.4*k),1);
      var len=(a.end?12:7)+6*k;
      poly(g,a.big?violet:blue,[-len,0,-1,-2,len+5,-1,2,2]);
      poly(g,c,[-len,0,-1,-1.5,len+5,-1,3,1]);
      cut(g,0,0,(a.end?9:6)*(1-.68*q),white);
      if(!small&&a.end)cut(g,len,0,4,c);
      g.restore();
    }
    for(i=0;i<b.blocks.length;i++){
      h=b.blocks[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      place(g,h.x,h.y,a.angle,1);
      poly(g,ice,[-6,-7,-4,-7,-6,0,-4,7,-6,7,-9,0]);g.restore();
    }
    g.restore();
  }
  if(age>.72)return;
  // 깎인 게이지의 크기로 조각이 떨어지는 거리를 정한다.
  for(i=0;i<b.loss.length;i++){
    h=b.loss[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var f=age/.72;
    place(g,h.x+5,h.y+4+(7-h.n*.56)*f*f,0,1-f*f);
    poly(g,ink,[-6,-4,0,-2,6,-4,0,6]);poly(g,rose,[-4,-2,0,0,4,-2,0,5]);
    poly(g,white,[0,0,4,-2,0,3]);g.restore();
  }
}
// 한 번 회복할 때마다 그 몫의 빛이 낫을 쥔 손을 따라온다.
function returnLife(g,a,w,v,small){
  var x=w.x*16+8,y=w.y*16+5;
  // 같은 색의 조각을 한 번에 채워 연타가 겹쳐도 붓질이 늘지 않는다.
  for(var layer=0;layer<2;layer++){
    g.beginPath();var drawn=false;
    for(var j=a.taps.length-1;j>=0;j--){
      var b=a.taps[j],f=(v.gclk-b.at)/.44;if(f>=1)break;
      if(small&&j<a.taps.length-1)break;
      var u=ramp(f),d=sin(pi*u);
      for(var i=0;i<b.life.length;i++){
        var z=b.life[i],o=v.vu[z.id];if(o&&o.u.veil)continue;
        var px=z.x+(x-z.x)*u-8*a.dy*d,py=z.y+(y-z.y)*u-(10+4*i+j%3*4)*d;
        var r=(1.2+Math.min(2,z.n*.15))*(1-.5*u);
        g.moveTo(px+r*.45,py-r*1.2);
        if(!layer)g.lineTo(px+r,py+r*.45);
        g.lineTo(px-r*.45,py+r*1.2);g.lineTo(px-r,py-r*.45);g.closePath();drawn=true;
      }
    }
    if(!drawn)return;
    g.fillStyle=layer?white:mint;g.fill();
  }
}
X.kind('wi_doom_ghost',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,b=a.taps[a.taps.length-1],t=still?.16:v.gclk-a.at,
      age=b?Math.max(0,v.gclk-b.at):0,u=a.end?age:0;
  if(u>.85||still&&a.end)return;
  place(g,a.x,a.y,a.angle,1);
  if(!p.L){
    var d=1-ramp((u-.26)/.59);
    g.globalAlpha*=d;
    var reach=a.len*out(t/a.times[0]);
    rift(g,a,reach,(a.big?1.42:.83)*(.15+.85*out(t/.2))*d,small,t);
  }else blades(g,a,t,u,small);
  g.restore();
  if(p.L&&!still&&b){impact(g,a,b,v,age,small);returnLife(g,a,w,v,small);}
}});
M.solo.ghost={floor:1,delay:.035,span:.88,
  scene:function(g,p){
    var a=p.glasskama,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.veil||w.u.dead||w.gone)return;
    var z=out(p.t/a.times[0]);
    place(g,a.x,a.y,a.angle,1);
    stroke(g,-8,-3,15*z,3,6,3,deep,aqua);cut(g,15*z,3,3,white);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.glasskama;
    if(!a||!a.end||!M.visibleCaster(v,a))return;
    if(!a.land){
      // 끝까지 사람이 차 있으면 두 날의 빛이 지나간 길을 거꾸로 접어 손에 돌아온다.
      var back=ramp(t),reach=a.len*(1-back),y=14+14*sin(pi*t);
      place(g,a.x,a.y,a.angle,1);
      for(var s=-1;s<=1;s+=2){
        var c=s>0?rose:aqua;
        stroke(g,reach+18,s*3,1,0,s*y,10,deep,c);
        stroke(g,reach+18,s*3,1,0,s*y,4,c,white);
        cut(g,reach,s*6,7-3*back,s>0?hot:ice);
      }
      cut(g,0,0,4+8*back,ice);
      g.restore();return;
    }
    // 도착 칸에서만 세 갈래로 터진 틈이 다시 닫힌다.
    var q=ramp(t),r=22+27*sin(pi*t),z=1-.72*q;
    place(g,a.land.x,a.land.y+6,a.angle+q*2.62,z);
    for(var i=0;i<3;i++){
      stroke(g,-2,4,r,-15,-r*.65,12,ink,violet);
      stroke(g,0,2,r,-15,-r*.65,6,i===1?rose:aqua,white);
      cut(g,r,-15,6,i===1?hot:ice);g.rotate(2*pi/3);
    }
    g.restore();
  }
};
})(DS);
