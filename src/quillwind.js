// 낮게 가른 바람. 붉은 깃이 세 차례 방향을 바꾸고 각성하면 반대편에서 오는 쇠깃과 맞물린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,stamp=P.stamps(true);
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#251332',wine='#771037',rose='#ea1545',red='#ff4751',peach='#ffa791',gold='#ffb440',sun='#fff794';
var teal='#13617c',mint='#72ffe7',snow='#fffceb';
function read(c,events,i){
  var a=c.quills,v=c.V,e=events[i],b={at:v.gclk,hits:[],last:e.last};
  var next=a.plan[a.taps.length+1];
  b.life=e.last?.39:Math.max(.11,Math.min(.19,next-a.plan[a.taps.length]));
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.id===a.id&&h.v>0)a.refill=h.v;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    }
    if(a.big&&e.last&&h.t==='status'&&h.s==='mark'){
      var mark=w.u.st.mark;
      if(mark&&mark.p===a.power&&mark.t>0&&!w.u.dead&&(!c.ally||mark.by===a.id)){
        a.marks.push(h.id);
        M.clasp(c,w,'st','mark',seal);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('slash').stop(a.big?.055:.038).shake(a.big?.32:.21);
  else if(e.t==='beat')c.sfx('arrow').shake(.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('earhart',big),{guest:'earhart',tier:big?5:4,own:1,
    motion:big?'붉은 깃과 쇠깃을 맞물려 베기':'바람을 타고 세 차례 깃털 흩뿌리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(red).dim(big?.83:.72).sfx('wind');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'quills',read,{sim:c.V.sim,big:big,x:c.ux*16+8,y:c.uy*16+7,r:c.ang,s:c.dx<0?-1:1,
        len:c.tiles.length*16,span:c.e.dur,plan:M.beatTimes(c.S),ends:c.S.beats,
        taps:[],marks:[],power:mark&&mark.p,refill:0});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('quillGale',{a:a,dur:a.span+.93});
        c.fx('quillEdge',{a:a,dur:a.span+.98});
      }
    },cancel:M.cancelCast
  });
});
// 깃촉이 원점. 위쪽은 다듬은 칼등, 아래쪽은 바람에 벌어지는 잔깃이다.
function vane(g,steel){
  var c=steel?gold:red,h=steel?sun:peach;
  poly(g,ink,[-36,1,-29,-1,-25,-5,-19,-6,-20,-4,-15,-7,-8,-6,1,-1,-8,5,-19,7,-16,4,-25,6,-29,2]);
  poly(g,steel?teal:wine,[-29,1,-14,-1,-1,-1,-9,4,-17,6,-13,3,-24,5,-21,2]);
  poly(g,steel?mint:rose,[-28,0,-25,-4,-21,-5,-22,-2,-14,-6,-8,-5,-1,-1,-10,2,-20,4,-16,2,-25,3]);
  poly(g,c,[-27,-2,-13,-6,-8,-5,-1,-1,-14,-2,-22,0]);
  poly(g,h,[-25,-3,-13,-6,-7,-5,-18,-4]);
  poly(g,steel?mint:snow,[-34,1,-12,-2,-1,-1,-14,0]);
  poly(g,snow,[-15,-6,-8,-5,-2,-2,-11,-4]);
  poly(g,h,[-19,4,-9,1,-14,4]);
  if(steel){
    poly(g,ink,[-27,0,-23,-4,-17,-2,-21,2]);
    poly(g,teal,[-25,0,-23,-3,-19,-2,-22,1]);
    poly(g,mint,[-24,-1,-22,-3,-19,-2]);
  }
}
function plume(g,steel){
  stamp(g,steel?'steel':'red',-37,-8,40,16,vane,steel);
}
function flash(g,h){
  poly(g,h,[-12,0,-2,-1,0,-8,2,-1,12,0,2,1,0,8,-2,1]);
  poly(g,snow,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);
}
function glint(g,x,y,z,h){
  place(g,x,y,-.27,z);stamp(g,h,-13,-9,26,18,flash,h);g.restore();
}
function align(g,a){
  place(g,a.x,a.y,a.r,1);g.scale(1,a.s);
}
// 어깨에서 꺾인 긴 바깥깃이 먼저 펴진다. 각성하면 짧은 쇠깃이 따로 접혔다 앞으로 튀어나온다.
function fan(g,a,u,small){
  var n=small?4:7,flap=sin(u*4*pi-.4),spread=.95+.05*flap;
  for(var i=0;i<n;i++){
    var k=i/(n-1);
    place(g,10-26*k,-12+10*k,-1.48-1.27*k+.21*flap,1);
    g.scale((1.36-.51*k*k)*spread,1.09-.26*k);
    g.translate(34,0);plume(g,false);g.restore();
  }
  stroke(g,-14,-2,11,-16,-11,12,wine,gold);
  stroke(g,-10,0,9,-12,-7,6,rose,peach);
  if(a.big){
    for(i=0;i<3;i++){
      place(g,5+6*i,-4,-.57-.38*i-.31*flap,.93-.09*i);
      g.translate(34,0);plume(g,true);g.restore();
    }
  }
}
X.kind('quillGale',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var small=M.compactCast(v),still=v.calmN,t=v.gclk-a.at,d=t-a.span;
  if(d>.9)return;
  var u=still?.42:sat(t/a.span),k=still?.51:out((t+.04)/(a.span+.28));
  var L=a.len,run=still?0:L*(.06+.77*ramp(u)+.12*sat(d/.29));
  align(g,a);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    g.globalAlpha*=1-ramp((d-.12)/.77);
    stroke(g,-17,0,L*k,8+7*k,29,7,teal,mint);
    if(!small)stroke(g,-3,3,L*k-11,4,11,5,wine,red);
    g.restore();
  }
  if(d<.29){
    var climb=still?0:ramp(d/.3),z=(small?.72:a.big?1:.97)*(still?1:.58+.42*out(t/.19));
    place(g,run,-5-14*climb,-climb*.68,z);
    g.globalAlpha*=1-ramp(d/.29);
    for(s=-1;s<=1;s+=2){
      g.save();g.scale(1,s*(1-.55*climb));
      fan(g,a,u,small);g.restore();
    }
    place(g,23,0,0,1.36);plume(g,a.big);g.restore();
    glint(g,16,0,.92,sun);g.restore();
  }
  g.restore();
}});
// 세 다발이 높은 곳, 낮은 곳, 다시 높은 곳으로 갈라진다.
// 마지막에 가속해서 같은 때에 닿도록 각 깃의 목표 칸을 기준으로 거리를 잰다.
function salvo(g,a,j,t,s,steel,small){
  var end=a.ends[j],start=j?a.ends[j-1]-.052:0;
  if(t<start||t>end)return;
  var u=sat((t-start)/(end-start)),n=a.len/16,step=small?2:1;
  for(var i=1;i<=n;i+=step){
    var k=i/n,q=sat(u*(1+.23*k)-.23*k),x=i*16;
    if(q<.03)continue;
    // 셋째 다발은 줄 위에서 칼날을 세웠다가 마지막 박자에 내리꽂는다.
    var h=s*(14+19*k+6*(i%2)),r=Math.atan2(4*h*(1-2*q),x);
    var px=x*q,py=h*4*q*(1-q),z=.46+.22*sin(pi*q);
    if(j===2){
      var fall=ramp((q-.47)/.53);
      px=x-6*(1-fall);py=s*(17+6*(i%2))*(1-fall);
      r=-s*(.55+fall*.77+.25*(i%2));z=(.82+.26*fall)*out(q*3);
    }
    place(g,px,py,r,z*(small?.73:1));
    plume(g,steel);g.restore();
  }
}
function cut(g,steel){
  stroke(g,-10,-23,11,24,11,6,steel?teal:wine,steel?mint:red);
  stroke(g,-9,-21,11,24,-3,3,steel?mint:sun,snow);
}
// 1초에 여러 번 베어도 한 자리에 오래 남은 칼빛을 쌓지 않는다.
function slash(g,a,b,h,d,j,small,still){
  var s=(j%2?1:-1)*a.s,t=still?.38:out(d/b.life);
  var z=(b.last?1.16:.5)*(small?.68:1);
  place(g,h.x,h.y,0,z);
  g.globalAlpha*=1-ramp(d/b.life);
  for(var side=0;side<=(b.last&&a.big?1:0);side++){
    g.save();g.scale((side?-s:s)*(1-.57*t),.83+.44*t);
    stamp(g,'cut'+side,-14,-25,29,52,cut,side);g.restore();
  }
  if(!small)glint(g,0,0,(1-t),a.big?sun:peach);
  g.restore();
}
// 3차례가 끝나면 맞은 자리마다 깃이 휘돌아 들린다. 비어 있던 칸에는 자국을 남기지 않는다.
function wake(g,steel){
  stroke(g,0,0,45,0,16,6,steel?teal:wine,steel?mint:red);
}
function lift(g,a,b,d,small,still){
  if(d>.86||d<.04||still)return;
  var f=sat(d/.86),u=out(1.6*f),scale=small?.64:1.02;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],s=(i%2?1:-1),x=a.s*(7+23*u-38*f*f);
    for(var j=0;j<=(a.big&&!small?1:0);j++){
      var dy=(j?-s:s)*(17+24*sin(pi*f)+3*(i%3))*u,dx=x*(j?-.81:1);
      place(g,h.x,h.y,0,1);
      g.globalAlpha*=ramp(f*7)*(1-ramp((f-.43)/.57));
      var r=Math.atan2(dy,dx);
      if(!small){
        place(g,0,0,r,1);g.scale(Math.sqrt(dx*dx+dy*dy)/45,dy<0?f-1:1-f);
        stamp(g,'wake'+j,-1,-1,47,14,wake,j);g.restore();
      }
      place(g,dx,dy,r+s*f*f*3.6,scale*(1-.58*f));
      g.translate(9*u,0);
      plume(g,!!j);g.restore();
      g.restore();
    }
  }
}
// 실제로 돌려받은 게이지가 있을 때만 바람 꼬리가 시전자의 새 위치를 향해 돌아온다.
function returnWind(g,a,v,d,small){
  var w=v.vu[a.id];
  if(!a.refill||!w||w.gone||w.u.dead||w.u.veil||v.calmN||d>.94)return;
  var k=ramp((d-.14)/.63);
  if(!k)return;
  var x=w.x*16+8,y=w.y*16+7,ox=a.x+a.len*cos(a.r),oy=a.y+a.len*sin(a.r);
  for(var s=-1;s<=1;s+=2){
    var h=sin(pi*k)*s*(a.big?40:32),px=ox+(x-ox)*k,py=oy+(y-oy)*k;
    px-=sin(a.r)*h;py+=cos(a.r)*h;
    if(!small)stroke(g,ox,oy,px,py,s*k*69,3*(1-k),teal,mint);
    if(k<1){
      place(g,px,py,a.r+pi+s*(k-.5)*1.8,small?.35:.56);
      plume(g,true);g.restore();
    }
    if(k>.75)glint(g,x+s*8,y-3,(1-ramp((d-.73)/.21))*ramp((k-.75)*4),mint);
  }
}
X.kind('quillEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,small=M.compactCast(v),still=v.calmN,i;
  if(a.end==null&&!still){
    align(g,a);
    for(i=0;i<3;i++){
      var s=i===1?1:-1;
      salvo(g,a,i,t,s,false,small);
      if(a.big)salvo(g,a,i,t,-s,true,small);
    }
    g.restore();
  }
  var b=a.taps[a.taps.length-1];if(!b)return;
  var d=v.gclk-b.at;
  if(b.last){
    lift(g,a,b,d,small,still);
    returnWind(g,a,v,d,small);
  }
  if(d<b.life){
    for(i=0;i<b.hits.length;i++)slash(g,a,b,b.hits[i],d,a.taps.length+i,small,still);
  }
}});
function seal(g,a,w,v,front){
  if(!front||v.sim.result)return;
  place(g,-4,0,-1.12,.36);g.translate(12,0);plume(g,true);g.restore();
}
M.solo.earhart={floor:0,delay:.09,span:.79,
  scene:function(g,p){
    var a=p.quills;if(!a||a.cut||a.sim.result||a.taps.length)return;
    align(g,a);
    for(var s=-1;s<=1;s+=2)stroke(g,-31,s*13,-2,s*9,8*s,3,teal,mint);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.quills;if(!a||a.cut||v.sim.result||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+13,k=ramp(t),l=13-7*k;
      stroke(g,x-l,y-5,x+l,y-4,11,5-3*k,rose,sun);
      glint(g,x+l,y-4,.51,mint);
    }
  }
};
})(DS);
