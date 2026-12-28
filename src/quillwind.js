// 낮게 가른 바람. 붉은 깃이 세 차례 방향을 바꾸고 각성하면 반대편에서 오는 쇠깃과 맞물린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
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
  if(e.last)c.boom('slash').stop(a.big?.055:.038).shake(a.big?.23:.15);
  else if(e.t==='beat')c.sfx('arrow').shake(.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('earhart',big),{guest:'earhart',tier:big?5:4,own:1,
    motion:big?'붉은 깃과 쇠깃을 맞물려 베기':'바람을 타고 세 차례 깃털 흩뿌리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(red).dim(big?.48:.41).sfx('wind');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'quills',read,{big:big,x:c.ux*16+8,y:c.uy*16+7,r:c.ang,s:c.dx<0?-1:1,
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
function plume(g,steel,lean){
  var c=steel?gold:red,h=steel?sun:peach;
  poly(g,ink,[-36,1,-29,-1,-25,-5,-19,-6,-20,-4,-15,-7,-8,-6,1,-1,-8,5,-19,7,-16,4,-25,6,-29,2]);
  poly(g,wine,[-29,1,-14,-1,-1,-1,-9,4,-17,6,-13,3,-24,5,-21,2]);
  poly(g,rose,[-28,0,-25,-4,-21,-5,-22,-2,-14,-6,-8,-5,-1,-1,-10,2,-20,4,-16,2,-25,3]);
  poly(g,c,[-27,-2,-13,-6,-8,-5,-1,-1,-14,-2,-22,0]);
  poly(g,h,[-25,-3,-13,-6,-7,-5,-18,-4]);
  poly(g,steel?mint:snow,[-34,1,-12,-2,-1,-1,-14,0]);
  if(lean)return;
  poly(g,snow,[-15,-6,-8,-5,-2,-2,-11,-4]);
  poly(g,h,[-19,4,-9,1,-14,4]);
  if(steel){
    poly(g,ink,[-27,0,-23,-4,-17,-2,-21,2]);
    poly(g,teal,[-25,0,-23,-3,-19,-2,-22,1]);
    poly(g,mint,[-24,-1,-22,-3,-19,-2]);
  }
}
function glint(g,x,y,z,h){
  place(g,x,y,-.27,z);
  poly(g,h,[-12,0,-2,-1,0,-8,2,-1,12,0,2,1,0,8,-2,1]);
  poly(g,snow,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);
  g.restore();
}
function align(g,a){
  place(g,a.x,a.y,a.r,1);g.scale(1,a.s);
}
// 뒤에서 앞쪽으로 접어 나가는 부채. 줄마다 깃대의 회전축과 끝 높이가 다르다.
function fan(g,a,u,s,small){
  var count=small?3:a.big?6:5,spread=.48+.52*sin(pi*u);
  for(var i=0;i<count;i++){
    var k=i/(count-1),z=(small?.73:1)*(1.19-.39*k);
    var angle=-s*(.57+(1-k)*.99*spread-.41*u);
    place(g,2-4*k,s*(2+4*k),angle,z);
    g.translate(-34,0);g.rotate(pi);
    plume(g,a.big&&i%2===0,small);
    if(a.big&&!i&&!small)glint(g,-3,-2,.62,sun);
    g.restore();
  }
}
X.kind('quillGale',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,d=t-a.span;
  if(d>.9)return;
  var u=still?.42:sat(t/a.span),b=still?.33:out((t+.04)/.29),k=still?.51:out((t+.04)/(a.span+.28));
  align(g,a);
  var L=a.len;
  for(var s=-1;s<=1;s+=2){
    g.save();
    g.globalAlpha*=1-ramp((d-.12)/.77);
    var y=s*(8+7*k);
    stroke(g,-17,0,L*k,y,s*26,6,teal,mint);
    stroke(g,-8,0,L*k,y,s*24,2,mint,snow);
    if(!small){
      stroke(g,2,0,L*k-10,y+8*s,s*35,2,teal,snow);
      stroke(g,0,s*6,L*k-16,s*3,s*8,4,wine,red);
    }
    g.restore();
    if(d>.19)continue;
    g.save();g.globalAlpha*=1-ramp((d+.12)/.31);
    g.translate(-6+u*5,0);
    g.scale(.68+.32*b,.59+.41*b);
    fan(g,a,u,s,small);g.restore();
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
    var k=i/n,h=s*(13+13*k+4*j),q=sat(u*(1+.18*k)-.18*k),x=i*16;
    var px=x*q,py=h*4*q*(1-q),r=Math.atan2(4*h*(1-2*q),x);
    var z=(small?.36:steel?.51:.59)*(.66+.34*sin(pi*q));
    if(q<.03)continue;
    if(!small){
      g.save();g.globalAlpha*=q;
      stroke(g,0,0,px,py,s*35*q*q,3,steel?teal:wine,steel?mint:peach);
      g.restore();
    }
    place(g,px,py,r,z);
    plume(g,steel,small);g.restore();
  }
}
// 1초에 여러 번 베어도 한 자리에 오래 남은 칼빛을 쌓지 않는다.
function slash(g,a,b,h,d,j,small,still){
  var s=(j%2?1:-1)*a.s,t=still?.38:out(d/b.life);
  var l=(b.last?20:11)*(small?.65:1)*(1+.2*sin(j)),y=1.4*t-.66;
  place(g,h.x,h.y,0,1);
  g.globalAlpha*=1-ramp(d/b.life);
  for(var side=0;side<=(b.last&&a.big?1:0);side++){
    var x=(side?-s:s)*l*.47,c=side?teal:wine,w=side?mint:b.last?sun:peach;
    stroke(g,-x,-l,x*(1+y),l+5*t,x,3.6*(1-t)+1,c,side?mint:red);
    stroke(g,-x,-l,x,l,-x*.4,2*(1-t)+.75,w,snow);
  }
  if(!small)glint(g,0,0,(b.last?.77:.43)*(1-t),a.big?sun:peach);
  g.restore();
}
// 3차례가 끝나면 맞은 자리마다 깃이 휘돌아 들린다. 비어 있던 칸에는 자국을 남기지 않는다.
function lift(g,a,b,d,small,still){
  if(d>.86||d<.04||still)return;
  var f=sat(d/.86),u=out(1.36*f),scale=small?.51:.79;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],s=(i%2?1:-1),x=a.s*(7+23*u-38*f*f);
    for(var j=0;j<=(a.big&&!small?1:0);j++){
      var dy=(j?-s:s)*(15+16*sin(pi*f)+3*(i%3))*u,dx=x*(j?-.81:1);
      place(g,h.x,h.y,0,1);
      g.globalAlpha*=ramp(f*7)*(1-ramp((f-.43)/.57));
      stroke(g,0,0,dx,dy,dy*.5,6*(1-f),j?teal:wine,j?mint:red);
      place(g,dx,dy,Math.atan2(dy,dx)+s*f*f*3.6,scale*(1-.58*f));
      plume(g,!!j,small);g.restore();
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
      plume(g,true,small);g.restore();
    }
    if(k>.75)glint(g,x+s*8,y-3,(1-ramp((d-.73)/.21))*ramp((k-.75)*4),mint);
  }
}
X.kind('quillEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i;
  if(a.end==null&&!still){
    align(g,a);
    for(i=0;i<3;i++){
      var s=i===1?1:-1;
      salvo(g,a,i,t,s,false,small);
      if(a.big&&!small)salvo(g,a,i,t,-s,true,small);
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
  if(!front)return;
  place(g,-4,0,-1.12,.36);g.translate(12,0);plume(g,true,true);g.restore();
}
M.solo.earhart={floor:0,delay:.09,span:.79,
  scene:function(g,p){
    var a=p.quills;if(!a||a.cut||a.taps.length)return;
    align(g,a);
    for(var s=-1;s<=1;s+=2)stroke(g,-31,s*13,-2,s*9,8*s,3,teal,mint);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.quills;if(!a||a.cut||a.end==null)return;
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
