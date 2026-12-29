// 한 방에 밀려난 바람이 두 갈래로 갈라진다. 손등의 철판은 그 한 방에 흩어지고 적의 방어에만 금이 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#091b2c',deep='#075063',blue='#268a9b',sea='#00c49b',mint='#68ffd0',spark='#ceff86',
    ice='#bcf5ff',white='#fcfff2',red='#e63149',gold='#ffb737',lemon='#fff799';
// 금이 간 두 조각의 틈은 걸음마다 기울고, 다음 공격 때 손목을 따라 열렸다 다시 닫힌다.
function split(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit,hand=M.wrist(a,name,still?'':pose);
  var walk=!still&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0,hit=h?sin(pi*sat(h.t)):0;
  var thrust=l?sin(pi*sat(l.t)):0,dx=thrust*(l?l.dx:0)*(w.u.face<0?-1:1),dy=thrust*(l?l.dy:0);
  var k=still?0:1-out((v.gclk-a.end.at)/.48),gap=.46+hit+thrust*.7+k*1.6;
  g.translate(hand.x+walk+dx,hand.y+dy-.55*walk);
  g.rotate(hand.angle-.32+.19*walk+.41*dy-.5*hit);
  g.scale(hand.z,hand.z);
  for(var s=-1;s<=1;s+=2){
    place(g,s*gap,0,s*(.1+hit*.41),1);g.scale(s,1);
    poly(g,ink,[0,-3.7,3.7,-2.7,3.7,1,0,4.7,1,1,-.5,.5]);
    poly(g,a.big?red:blue,[.6,-2.9,3,-2,3,.7,1,3,.9,1,0,.2]);
    poly(g,a.big?gold:mint,[.6,-2.9,3,-2,3,-.6,.2,-1]);
    poly(g,white,[0,-3,.8,-2.6,.5,-.4,1.9,.6,0,3.8,.7,1,-.5,.4]);
    if(!M.compact(v)&&thrust+hit>.05)stroke(g,2,0,3+thrust*7+hit*5,-2-hit*4,-3,2,sea,spark);
    g.restore();
  }
}
// 기본은 시전과 동시에, 각성은 실제 마지막 박자에 한 번만 읽는다. 체력 소모와 반사 피해는 빼 둔다.
function read(c,ev,i){
  var v=c.V,a=c.pressure,e=ev[i],ids=e.ids,loss=false,b=a.end={at:v.gclk};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids&&ids.indexOf(h.id)<0)continue;
    // 같은 묶음에 다른 방어 약화까지 들었으면 두 번째 효과를 이 주먹의 것으로 읽지 않는다.
    if(!loss&&h.t==='buff'&&h.s==='def'){loss=true;M.claspLoss(c,w,ev,i,split);}
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid)){
      b.hit=h.id;a.x=w.x*16+8;a.y=w.y*16+8;
    }
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push={id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16};
  }
  if(!b.hit){c.sfx('swoosh');return;}
  var x=(a.x-8)/16,y=(a.y-8)/16;
  a.angle=Math.atan2(a.y-a.oy,a.x-a.ox);
  c.boom(a.big?'slam':'punch').shake(a.big?.44:.31).stop(a.big?.085:.062).light(x,y,44,mint,.76,.42);
  if(c.calm)return;
  var small=M.compact(v);
  c.flash(ice,.067).fx('crack',{x:x,y:y+.26,r:a.big?37:26,n:small?5:9,c:mint,dur:1.3});
  c.spray(x,y,[mint,gold,white],small?4:11,a.angle,1.3,{spd:116,up:28,grav:134,life:.57,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('choibaedal',big),{guest:'choibaedal',own:1,tier:big?5:4,
    motion:big?'검은 띠를 감아 한 주먹에 구름 가르기':'쇠장갑 한 방에 바람 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      var span=c.e.dur||0,o=c.e.from||[c.ux,c.uy];
      c.dim(span+.56).castPose(mint);
      if(c.qid){M.windup(c,'back',span,4);c.sfx('charge');}
      else c.readInstant=read;
      var a=M.bindCast(c,'pressure',c.qid?read:null,{big:big,span:span,owner:c.u,
        ox:o[0]*16+8,oy:o[1]*16+8,x:c.cx*16+8,y:c.cy*16+8,angle:c.ang});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('pressureAir',{a:a,dur:span+1.22});
        c.fx('pressureFist',{a:a,dur:span+.73});
      }
    },cancel:M.cancelCast
  });
});
// 손등 뒤의 고리 두 개가 앞으로 밀려오며 네 마디를 잠근다. 닿는 끝을 원점으로 잡는다.
function metal(g,big,k,small){
  var rim=big?gold:mint,side=big?red:sea;
  poly(g,ink,[-4,-13,-21,-12,-28,-8,-39,-8,-38,10,-24,9,-16,14,-6,13,-3,9,-5,3]);
  poly(g,deep,[-6,-11,-20,-10,-28,-6,-37,-6,-37,8,-24,7,-15,12,-6,11]);
  poly(g,sea,[-6,-11,-20,-10,-28,-6,-37,-6,-37,0,-17,5,-8,3]);
  poly(g,ice,[-7,-11,-20,-10,-25,-6,-15,-3,-7,-4]);
  for(var j=0;j<2;j++){
    place(g,-23-j*7-(1-k)*(5+j*2),0,-.13,.95);
    poly(g,ink,[-4,-11,0,-14,4,-10,4,9,0,13,-4,10]);
    poly(g,side,[-3,-10,0,-12,2,-10,2,8,-2,10]);
    poly(g,rim,[-3,-10,0,-12,2,-10,2,-4,-3,-1]);
    g.fillStyle=white;g.fillRect(-2,-10,2,4);g.restore();
  }
  for(j=0;j<4;j++){
    place(g,[-2,0,-.3,-2.6][j]-(1-k)*j,-9.7+j*6.3,.05*j,1);
    poly(g,ink,[0,-2,0,2,-3,4,-10,3,-11,-2,-8,-4,-2,-4]);
    poly(g,blue,[-1,-1,-1,2,-9,2,-9,-2,-2,-3]);
    poly(g,ice,[-1,-1,-3,1,-9,0,-9,-2,-2,-3]);
    poly(g,white,[-1,-1,-5,-1,-7,-2,-2,-3]);
    if(!small){g.fillStyle=deep;g.fillRect(-8,-1.5,2,2);}
    g.restore();
  }
  poly(g,ink,[-24,3,-19,-3,-12,-4,-8,-1,-9,4,-14,5,-17,10,-21,9]);
  poly(g,ice,[-22,3,-18,-2,-12,-3,-10,0,-11,2,-16,3,-18,7,-21,6]);
  poly(g,white,[-21,2,-18,-2,-12,-3,-10,-1,-16,0]);
}
function bolt(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,deep,[0,0,12,-7,11,-3,19,-7,17,-2,31,-9,14,1,15,-3,8,1,9,-3]);
  poly(g,col,[0,0,11,-6,10,-2,18,-6,16,-1,31,-9,15,0,16,-4,9,0,10,-4]);
  g.restore();
}
// 검은 띠가 큰 타원에서 안으로 감겨 들어온다. 위쪽 절반은 주먹 뒤를 지난다.
function coil(g,t,front){
  for(var i=0;i<2;i++){
    var q=sin(8*t+pi*i),y=q*(24-14*t),x=-21+q*8;
    if((q>0)!==front)continue;
    stroke(g,x-27,-y*.46,x+15,y,-y*2,9,ink,mint);
    stroke(g,x-27,-y*.46,x+15,y,-y*2,4,deep,sea);
  }
}
X.kind('pressureFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.end,still=v.calmN,small=M.compactCast(v),d=b?v.gclk-b.at:0;
  if(d>.62||b&&!b.hit)return;
  var k=b?1:still?.61:sat((v.gclk-a.at)/a.span),t=ramp((k-.76)/.24);
  var z=a.big?1.08:.85,back=still?0:ramp((d-.12)/.46);
  var x=a.x-(1-t)*(16+10*k)*cos(a.angle),y=a.y-(1-t)*(17+8*k+13*sin(a.angle));
  var s=cos(a.angle)<0?-1:1;
  place(g,x,y,a.angle,1);g.scale(1,s);
  g.globalAlpha*=1-back;
  if(b&&!still){
    var n=small?5:a.big?12:9;
    for(var j=0;j<n;j++){
      var r=2*pi*j/n+.12,reach=(14+j*11%18)*(1+out(d/.25));
      stroke(g,0,0,cos(r)*reach,sin(r)*reach,0,(a.big?9:6)*(1-sat(d/.35)),j%3?sea:red,j%3?white:lemon);
    }
  }
  var rise=still?0:sin(pi*sat(d/.38));
  place(g,1-18*back,-2-11*rise-14*back,.27+.21*(1-t)-.53*back,z*(.72+.28*out(k*2)-back*.4));
  if(!b)coil(g,k,false);
  if(!small)for(var i=-1;i<=1;i+=2)bolt(g,-26,i*10,i*(.5+.26*sin(12*k+8*d)),1,mint);
  metal(g,a.big,out(k),small);
  if(!b)coil(g,k,true);
  g.restore();
  if(b){
    oval(g,0,0,5,4,white);
    bolt(g,0,0,-.42+back,.94,lemon);
  }
  g.restore();
}});
// 가장자리에 빛이 드는 두 구름 사이로 바람이 뚫고 나간다.
function cloud(g,q,small){
  var h=3*sin(q*6),n=small?3:5;
  // 둥근 부분을 한꺼번에 채워 겹친 테두리는 구름 안에 묻힌다.
  for(var i=0;i<(small?3:4);i++){
    g.beginPath();
    for(var j=0;j<n;j++){
      var r=12-j*1.15-i*.9,x=12*j-9+i*1.8,y=(j%2?5+h:0)+2*j-i*1.65;
      g.moveTo(x+r,y);g.arc(x,y,r,0,pi*2);
    }
    g.fillStyle=i===0?deep:i===1?blue:i===2?ice:white;g.fill();
  }
  if(!small){
    stroke(g,-22,-1,44,4,-9,5,mint,white);
    oval(g,51,2+h,5,4,ice);oval(g,53,h,3,2,white);
  }
}
function wake(g,q,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var r=14+24*q,x=9+45*q;
    stroke(g,-24,4,x+24,r,24*q,12*(1-q*.6),deep,mint);
    stroke(g,-30,7,x+16,r,19*q,6,sea,white);
    place(g,x,r,.1+.11*q,.78+.21*q);
    cloud(g,q,small);g.restore();
    bolt(g,x-17,r-8,.3+.31*q,1.4,spark);
    stroke(g,-7,4,x+34,r-14,-7,6,sea,white);
    g.restore();
  }
}
X.kind('pressureAir',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.end,still=v.calmN,small=M.compactCast(v),d=b?v.gclk-b.at:0;
  if(d>1.1||b&&!b.hit)return;
  if(!b){
    var k=still?.6:sat((v.gclk-a.at)/a.span);
    place(g,a.ox,a.oy,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-44,s*36,-4,s*6,21*s,6+5*k,deep,mint);
      stroke(g,-26,s*(22-12*k),19,s*3,-14*s,7,ink,spark);
    }
    g.restore();return;
  }
  var q=still?.51:out(d/.88);
  place(g,a.x,a.y,a.angle,a.big?1:.82);
  g.globalAlpha*=.92*(1-ramp((d-.53)/.57));
  wake(g,q,small);
  if(!small){
    stroke(g,-11,-9,58+30*q,-2,-7,7,blue,ice);
    stroke(g,-5,3,70+20*q,5,9,8,mint,white);
  }
  g.restore();
  var m=b.push;
  if(m&&!still&&d<.35&&v.vu[m.id]&&!v.vu[m.id].u.veil){
    var t=out(d/.2);
    stroke(g,m.x,m.y,m.x+t*m.dx,m.y+t*m.dy,5,9*(1-d/.35),deep,gold);
  }
}});
// 압축된 공기가 풀릴 때 바깥 고리부터 찢어진다. 피해가 없는 곳에는 파열을 그리지 않는다.
M.solo.choibaedal={floor:0,delay:.03,span:.88,
  scene:function(g,p){
    var a=p.pressure;if(!a||a.cut||a.owner.veil||a.owner.dead||a.end&&!a.end.hit)return;
    place(g,a.x,a.y,a.angle,1);
    var k=a.end?1:ramp(p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,-4,s*(25-16*k),8,0,5*s,3,sea,spark);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.pressure;if(!a||!a.end||!a.end.hit||!M.visibleCaster(v,a))return;
    place(g,a.x,a.y,a.angle,1);
    for(var j=0;j<3;j++){
      var q=out((t-j*.1)/.83);if(!q||q>=1)continue;
      place(g,q*(20+j*21),0,0,1);
      g.globalAlpha*=1-q*q;
      for(var s=-1;s<=1;s+=2){
        g.scale(1,s);
        stroke(g,0,0,-15,51*q,-24,9,sea,white);
        bolt(g,-8,39*q,1.5,1-q*.5,mint);
      }
      g.restore();
    }
    g.restore();
  }
};
})(DS);
