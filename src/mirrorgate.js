// 처음 겨눈 곳에 거울을 세워 창을 비춘다. 시전자가 떠난 뒤에도 여진은 같은 자리에 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#101629',black='#102d30',jade='#006458',green='#00bb82',mint='#78ffd5',
    white='#f4ffed',brass='#934c27',gold='#ffbb37',sun='#fff38d',lilac='#bb91ff';
function read(c,ev,i){
  var a=c.mirror,v=c.V,e=ev[i],tap={at:v.gclk,points:[],drain:[]};
  a.taps.push(tap);
  if(e.last)a.end=tap;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='spawn')M.issueSword(c,h,gear);
    if(e.last&&h.t==='blink'&&h.id===a.id&&!h.burrow&&c.v){
      a.jump={x:h.x*16+8,y:h.y*16+7,fromX:c.v.x*16+8,fromY:c.v.y*16+7};
    }
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0||h.by!==a.id)continue;
    if(h.t==='hit'&&h.type===(c.u.dtype||'phys')&&h.v>0&&(!h.series||h.series===c.qid)){
      tap.points.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    }
    if(e.last&&h.t==='gauge'&&h.v<0)tap.drain.push({id:h.id,x:w.x*16+8,y:w.y*16+7,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(tap.points.length){
    if(!e.last){c.sfx('wolvieSnikt').shake(.13);return;}
    c.boom('dark').shake(a.big?.38:.24).stop(a.big?.08:.05);
    if(!v.calmN)c.light((a.x-8)/16,(a.y-7)/16,42,mint,.68,.36);
  }
  if(e.last&&a.issued.length)c.sfx('iceBreak');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rokki',big),{guest:'rokki',own:1,tier:big?5:4,
    motion:big?'거울 셋을 차례로 깨서 검병에게 칼 건네기':'창으로 거울 둘을 깨고 자리 옮기기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(mint).dim(c.e.dur+.69).sfx('magic');
      var pos=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'mirror',read,{big:big,x:pos[0]*16+8,y:pos[1]*16+7,s:c.u.face<0?-1:1,
        source:c.v,times:M.beatTimes(c.S),taps:[],issued:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('mirrorGate',{a:a,dur:c.e.dur+.95});
      c.fx('mirrorLance',{a:a,dur:c.e.dur+.96});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,k){
  poly(g,white,[x-k,y,x-k*.18,y-k*.2,x,y-k*1.5,x+k*.2,y-k*.2,x+k,y,x+k*.15,y+k*.19,x,y+k*1.5,x-k*.2,y+k*.2]);
}
function chip(g,x,y,r,k,c){
  place(g,x,y,r,k);
  poly(g,ink,[-5,-1,-3,-7,5,-3,0,8]);
  poly(g,c,[-4,-1,-2,-6,4,-3,0,6]);
  poly(g,white,[-4,-1,-2,-6,4,-3,-1,-2]);g.restore();
}
// 깨지기 전에는 창날, 깨진 뒤에는 검병 손에 들어가는 짧은 칼이다.
function edge(g,b,plain){
  poly(g,ink,[-8,-2,0,-2,4,-6,13,-6,28,0,13,6,4,6,0,2,-8,2]);
  poly(g,jade,[0,-1,5,-5,13,-5,26,0,12,5,4,4]);
  poly(g,b?mint:green,[1,0,5,-5,13,-5,26,0,10,1,5,4]);
  poly(g,white,[5,-4,13,-5,26,0,12,-2]);
  poly(g,b?sun:mint,[5,4,13,4,26,0,11,2]);
  box(g,-7,-1,9,2,gold);
  if(!plain){
    poly(g,ink,[8,-2,15,-3,22,0,13,2,6,0]);
    poly(g,gold,[9,-1,15,-2,21,0,12,1]);box(g,12,-1,4,1,white);
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-1,0,-5,7,-3,10,6,6,9,2]);
    poly(g,brass,[0,0,-3,8,5,5,8,2]);
    poly(g,gold,[0,1,-3,8,4,4,8,2]);
    poly(g,sun,[0,1,-3,8,2,3]);g.restore();
  }
}
function lance(g,b,small,front){
  // 손잡이 뒤의 얼굴과 체력 막대가 비치게 한다.
  g.save();if(front)g.globalAlpha*=.68;
  box(g,-37,-2,51,4,ink);box(g,-36,-1,49,2,jade);box(g,-36,-1,49,1,mint);
  for(var i=0;i<3;i++){
    box(g,-25+4*i,-2,3,4,brass);box(g,-25+4*i,-2,1.5,3,sun);
  }
  g.restore();chip(g,-35,0,-1.57,.83,b?gold:mint);
  place(g,11,0,0,1);edge(g,b,small);g.restore();
}
// 육각 금테 안에서만 창이 거꾸로 움직인다. 타격마다 한 장씩 금이 간다.
function pane(g,b,small,turn,crack,shine){
  poly(g,ink,[-15,-16,0,-29,15,-16,15,16,0,28,-15,16]);
  poly(g,brass,[-14,-15,0,-27,14,-15,14,15,0,26,-14,15]);
  poly(g,gold,[-14,-15,0,-27,14,-15,12,8,0,-8,-13,16]);
  poly(g,ink,[-12,-14,0,-24,12,-14,12,14,0,23,-12,14]);
  poly(g,jade,[-11,-13,0,-22,11,-13,11,13,0,21,-11,13]);
  poly(g,green,[-11,-13,0,-22,11,-13,-11,8]);
  poly(g,mint,[-11,-9,0,-22,5,-18,-11,0]);
  poly(g,mint,[-6,16,11,-2,11,5,0,19]);
  poly(g,white,[-10,2,8,-15,10,-13,-10,4]);
  if(!small){
    place(g,0,0,turn,.37);g.scale(-1,1);lance(g,b,true);g.restore();
    glint(g,10,-15,3+shine);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,s*20,0,.64);g.scale(1,s);
    poly(g,ink,[-12,-3,-5,-4,0,0,5,-4,12,-3,5,3,0,15,-5,3]);
    poly(g,gold,[-9,-2,-5,-3,0,1,5,-3,9,-2,4,2,0,12,-4,2]);
    poly(g,sun,[0,1,9,-2,4,2,0,12]);g.restore();
  }
  if(!crack)return;
  poly(g,ink,[-9,-17,0,-6,-2,-3,4,1,0,5,6,17,-3,5,0,1,-6,-2,-3,-6]);
  poly(g,white,[-8,-15,0,-6,-2,-3,4,1,0,5,6,17,-1,5,2,1,-4,-2,-2,-6]);
  poly(g,ink,[-2,-2,-8,7,-12,6,-7,9]);poly(g,ink,[1,1,6,1,11,-6,6,-1]);
}
function spot(a,j){
  var side=j===2?0:(j?-1:1)*a.s;
  return {x:a.x+side*43,y:a.y-(side?5:38),s:side};
}
X.kind('mirrorGate',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compact(v),n=a.big?3:2,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(d>.58||still&&a.end)return;
  var open=still?1:out(t/(a.big?.24:.12)),split=out(d/.43);
  for(var j=0;j<n;j++){
    var o=spot(a,j),s=o.s,turn=still?0:sin(t*5+j);
    var tap=a.taps[a.big?j:0];
    place(g,o.x+s*split*11,o.y+split*13,s*(.21+split*.83),(a.big?.89:.77)*(.65+.35*open));
    g.globalAlpha*=1-ramp(d/.37);
    g.scale(.38+.62*open-.18*Math.abs(turn),1);
    pane(g,a.big,small,turn*1.14,!!tap,turn*2);g.restore();
    if(!split)continue;
    for(var i=0;i<(small?3:7);i++){
      var r=i*2.4+j;
      chip(g,o.x+cos(r)*24*split,o.y+sin(r)*31*split+36*d*d,r+5*d,.65*(1-ramp(d/.58)),i%2?mint:gold);
    }
  }
}});
// 잔상이 통과하는 두 문은 실제 순간 이동이 있을 때만 생긴다. 끝 문은 도착 칸에 고정한다.
function path(g,h,t,small){
  if(t>=.72)return;
  var k=out(t/.45),z=sin(pi*sat(t/.72));
  if(!z)return;
  var x=h.fromX+(h.x-h.fromX)*k,y=h.fromY+(h.y-h.fromY)*k;
  stroke(g,h.fromX,h.fromY,h.x,h.y,12,5*z,jade,mint);
  if(!small)stroke(g,h.fromX,h.fromY,h.x,h.y,-12,2*z,brass,sun);
  for(var s=-1;s<=1;s+=2){
    chip(g,x+s*14*z,y-4*z,s*k*pi,.79*z,s>0?gold:mint);
    stroke(g,h.x,h.y-18*z,h.x,h.y+8*z,s*26*z,4*z,green,white);
  }
}
// 피해를 받은 곳에만 끊긴 빛을 그린다. 실제로 깎인 게이지 양만큼 보랏빛 조각이 떨어진다.
function burst(g,a,tap,t,v,small){
  var u=sat(t/.33),k=1-u;
  if(k<=0)return;
  var s=a.s*(a.taps.length===2?-1:1),j;
  for(j=0;j<tap.points.length;j++){
    var h=tap.points[j],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var l=10+9*out(u);
    stroke(g,h.x-s*l,h.y+8,h.x+s*l,h.y-8,s*4,6*k,jade,mint);
    glint(g,h.x,h.y,6*k);
    if(!small)chip(g,h.x-s*l*.53,h.y-12*out(u),u*4,.54*k,gold);
  }
  for(j=0;j<tap.drain.length;j++){
    var p=tap.drain[j],m=v.vu[p.id];if(!m||m.gone||m.u.veil)continue;
    for(var i=0;i<Math.min(3,Math.ceil(p.n/10));i++){
      chip(g,p.x+(i-1)*(4+7*u),p.y-13+(19+i*3)*u*u,u*6+i,.52*k,lilac);
    }
  }
}
X.kind('mirrorLance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compact(v),now=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var n=a.taps.length,start=n?a.times[n-1]:0,end=a.times[n],tap=a.taps[n-1];
  var t=end?ramp((now-start)/(end-start)):1;
  if(still)t=.67;
  if(!a.end||!still&&d<.24){
    // 첫 두 번은 반대편 거울로 휘두른다. 마지막에는 창날이 위쪽 거울을 깨고 멈춘다.
    var angle=still?-.87:!n?-.19-2.37*(1-t):!a.big?-.19:n===1?-.19-2.73*t:n===2?-2.92+1.35*t:-1.57;
    place(g,a.x,a.y+3,0,a.big?1:.92);g.scale(a.s,1);g.globalAlpha*=1-ramp(d/.22);
    if(!still&&!small){
      var dir=n===1?1:-1;
      for(var j=1;j<=4;j++){
        var r=angle+dir*j*.23,px=37*cos(r),py=37*sin(r);
        stroke(g,px,py,38*cos(angle),38*sin(angle),-dir*j*1.9,5-j,mint,white);
      }
    }
    g.rotate(angle);lance(g,a.big,small,true);g.restore();
  }
  if(still)return;
  if(tap)burst(g,a,tap,v.gclk-tap.at,v,small);
  if(a.jump)path(g,a.jump,d,small);
}});
// 딛는 발과 공격 방향에 따라 칼을 돌린다. 피격 때에는 작은 거울을 세우고 날을 뒤로 당긴다.
function gear(g,a,w,v,front,name,pose,step){
  var still=v.calmN,hit=!still&&pose==='hit',l=!still&&w.lunge;
  var walk=still||!step?0:step===1?1:-1,t=l?sat(l.t/.62):0,k=sin(pi*t);
  if(!front){
    place(g,-5+2*k,-7+walk*.6,hit?.2:-.39+walk*.2,.29);
    pane(g,a.big,true,0,false,0);g.restore();return;
  }
  var hand=M.wrist(a,name,still?'':pose);
  var r=l?Math.atan2(l.dy,Math.abs(l.dx))-1.3+2.04*ramp(t):hit?-1.66:-.79+.18*walk;
  place(g,hand.x+2*k,hand.y+.42*walk,r,a.big?.49:.43);
  if(k>.03&&!M.compact(v))stroke(g,3,-22,29,0,-11,7*k,jade,mint);
  edge(g,a.big,true);g.restore();
}
// 축이 돌아가는 거울의 받침대는 공격이 끝나는 순간 걷는다.
M.solo.rokki={floor:0,delay:.06,span:.83,
  scene:function(g,p){
    var a=p.mirror,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    for(var i=0;i<(a.big?3:2);i++){
      var o=spot(a,i),x=o.x-o.s*4,y=o.y+24;
      P.oval(g,x,y,12,4,black);P.oval(g,x,y,9,2,gold);
      stroke(g,x,y,a.x,a.y+3,o.s*11,2+2*p.pulse,green,mint);
    }
  },
  // 원래 부르려던 수가 아닌 실제 검병만 센다. 가짜 칼은 손의 칼에 가까워질수록 작아진다.
  draw:function(g,p,t,v){
    var a=p.mirror;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var j=0;j<a.issued.length;j++){
      var w=v.vu[a.issued[j].id],r=w&&M.worn(v,w);
      if(!r||r.a!==a)continue;
      var o=spot(a,j),k=ramp((t-.048*j)/.87),lift=sin(k*pi),s=w.u.face<0?-1:1;
      var x=o.x+(w.x*16+8+4*s-o.x)*k,y=o.y+(w.y*16+8-o.y)*k-lift*(o.s?22:5);
      stroke(g,x+13*o.s*lift,y-14*lift,x,y,6,4*lift,jade,mint);
      place(g,x,y,0,.85-.48*k+.23*lift);g.scale(s,1);g.rotate(-.79+(1-k)*6.28);
      edge(g,true,false);g.restore();
    }
  }
};
})(DS);
