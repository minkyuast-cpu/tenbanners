// 좁은 길을 따라 불을 내리는 잿빛 날개. 날개가 떠난 뒤에는 엔진에 남은 불자리만 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#201629',coal='#402639',ash='#685268',red='#af2731',hot='#ff5716',sun='#ffb731',core='#fff0a1';
var wings=[[coal,'#843546','#cf493a','#ffa357'],['#20303a','#2d5960','#34a391','#aef3bb'],['#55323a','#915143','#ea9043','#ffe3a0']];
function read(c,ev,i){
  var a=c.furnace,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='hazard'&&h.k==='fire'&&h.id===a.id){
      // 같은 편이 같은 칸을 덮어쓸 때 엔진은 원래 물체를 다시 쓴다. 불을 놓은 시각도 기억한다.
      var row=[];
      for(var j=0;j<v.sim.hz.length;j++){
        var f=v.sim.hz[j];
        if(f.by===a.id&&f.k==='fire'&&h.tiles.some(function(t){return t[0]===f.x&&t[1]===f.y;}))row.push({f:f,start:f.t0});
      }
      if(row.length)c.fx('ashLane',{row:row,owner:a.id,dur:h.dur+.04});
      continue;
    }
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&h.id===a.id&&h.t==='buff'&&h.s==='def'&&h.p<0)M.claspLoss(c,w,ev,i,moult);
    if(w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.type==='magic'&&h.by===a.id&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(h.t==='status'&&h.s==='burn'&&M.activeStatus(c,w,ev,i,a.heat))M.clasp(c,w,'st','burn',coals);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.t==='beat')c.boom(e.last?'quakeHit':'fireRoar');
  else c.sfx('emberPop');
  if(v.calmN||!b.hits.length)return;
  if(e.last)c.shake(a.big?.47:.33).stop(a.big?.08:.05);
  else if(e.t==='beat')c.shake(.18).stop(.025);
  c.light(c.cx,c.cy,e.last?56:28,hot,e.last?.84:.36,e.last?.52:.18);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('daenerys',big),{tier:big?5:4,guest:'daenerys',own:1,
    motion:big?'두 날개가 양옆으로 갈라져 세 불줄기를 한곳에 모으기':'낮게 날며 뜨거운 바람으로 길을 훑기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(sun).sfx('fallWhistle');
      var a=M.bindCast(c,'furnace',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,dx:c.dx,dy:c.dy,
        s:c.dx<-.01?-1:1,row:c.tiles,span:c.e.dur,taps:[],
        heat:c.S.eff.find(function(e){return e.s==='burn';}).p});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'rise',c.e.dur,big?5:3);
      c.fx('cinderPass',{a:a,L:0,dur:a.span+.76});c.fx('cinderPass',{a:a,L:1,dur:a.span+.7});
    },cancel:M.cancelCast
  });
});
// 방어가 낮아지면 등에 걸친 두 겹 비늘이 벌어지고 피격 때 틈이 드러난다.
function moult(g,a,w,v,front,name,pose,step){
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,walk=v.calmN?0:step===1?1:step===2?-1:0;
  var dip=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  for(var j=0;j<2;j++){
    place(g,-4-3*j-3*hit,-8+3*j+walk+dip*3,-.6*j+.21*walk-.68*hit+.7*dip,1);
    poly(g,ink,[1,-1,-3,-4,-9,-4,-6,-2,-10,1,-7,1,-8,5,-1,2]);
    poly(g,ash,[0,0,-6,-3,-4,-1,-7,0,-5,0,-6,3]);
    poly(g,hit>.15?core:hot,[0,-1,-4,0,-2,0,-5,3,1,0]);g.restore();
  }
}
// 남은 열은 화상을 입은 사람의 발에 붙는다. 바닥의 불과 수명이 다르다.
function coals(g,a,w,v,front,name,pose,step){
  var t=v.calmN?0:v.gclk*11,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  for(var s=-1;s<=1;s+=2){
    var lift=v.calmN?0:s===1&&step===1||s===-1&&step===2?2:0;
    place(g,5*s,-lift-.5,s*.4,.55+.13*hit);
    poly(g,ink,[-5,0,-6,-5,-3,-3,-1,-9+2*sin(t+s),4,-3,3,1]);
    poly(g,hot,[-4,-1,-1,-7+2*sin(t+s),2,-2,2,0]);
    poly(g,core,[-3,-1,-1,-4,1,-1]);g.restore();
  }
}
X.kind('ashLane',{L:0,draw:function(g,p,f,time,v){
  if(v.sim.result)return;
  for(var i=0;i<p.row.length;i++){
    var z=p.row[i],h=z.f;
    if(h.k!=='fire'||h.by!==p.owner||h.t0!==z.start||h.t<=0||!v.onScreen(h.x,h.y)||v.sim.hz.indexOf(h)<0)continue;
    var heat=v.calmN?.5:sat(1-h.acc);
    place(g,h.x*16+8,h.y*16+11,0,1);g.globalAlpha*=sat(h.t*2);
    poly(g,ink,[-8,0,-6,-5,2,-3,7,-5,8,1,3,4,-5,3]);
    poly(g,red,[-7,0,-3,-3,0,0,6,-4,5,1,0,2]);
    poly(g,sun,[-7,0,-3,-2,0,0,5,-3,2,0,0,1]);
    if(!M.compact(v))tongue(g,i%2?4:-4,1,4,4+heat*8,i%2?2:-2);
    g.restore();
  }
}});
function tongue(g,x,y,w,h,b){
  place(g,x,y,0,1);g.scale(w,h);
  poly(g,red,[-1,0,-.78,-.74,-.36,-.51,b*.18,-1.18,.46,-.61,1,-.85,.93,-.17,.4,.09]);
  poly(g,hot,[-.86,0,-.59,-.47,-.36,-.29,b*.15,-1,.41,-.47,.77,-.62,.52,-.04,0,.08]);
  poly(g,sun,[-.6,0,-.4,-.22,-.28,-.19,b*.13,-.81,.35,-.21,.6,0]);
  poly(g,core,[-.34,0,b*.07,-.54,.26,0]);g.restore();
}
// 두 마디로 접히는 날개와 뒤따라 휘는 꼬리. 어깨가 먼저 내려가고 끝이 늦게 펴진다.
function sail(g,C,beat,tip,far,small){
  var y=-10-13*beat,k=-4-9*tip;
  poly(g,ink,[4,0,-6,y-4,-35,y+k-6,-28,y+2,-43,y+k*.51+5,-30,y+9,-32,1,-19,y*.33,-16,5]);
  poly(g,far?C[0]:C[1],[1,-1,-7,y,-32,y+k-3,-25,y+4,-37,y+k*.51+5,-26,y+8,-29,-2,-18,y*.33-2,-14,2]);
  if(far)return;
  poly(g,C[2],[2,-1,-7,y-3,-32,y+k-4,-17,y+1,-8,y+1]);
  poly(g,C[3],[2,-1,-7,y-3,-27,y+k-2,-9,y-1]);
  if(!small){
    stroke(g,-7,y,-29,0,-5,2,C[0],C[2]);
    stroke(g,-7,y,-38,y+k*.51+5,1,2,C[0],C[2]);
  }
}
function flight(g,C,t,j,small){
  var beat=sin(10*t+j),tip=sin(10*t+j-.72);
  place(g,3,-1,.42,.86);sail(g,C,beat,tip,true,small);g.restore();
  var k=7*sin(6*t+j);
  stroke(g,-12,0,-57,k,11,8,ink,C[1]);
  poly(g,C[2],[-50,k+3,-61,k-4,-56,k+3,-60,k+8]);
  poly(g,ink,[-31,1,-13,-9,-7,-7,1,-11,4,-8,17,-13,12,-19,26,-12,35,-6,34,-2,25,-5,29,3,20,-2,15,-5,3,4,-5,5,-15,2]);
  poly(g,C[0],[-25,0,-11,-7,-1,-5,7,-6,18,-11,26,-10,32,-5,24,-7,21,-4,16,-7,4,1,-8,3]);
  poly(g,C[2],[-17,1,-1,1,15,-8,24,-6,16,-5,5,3,-6,4]);
  poly(g,C[1],[4,-5,15,-11,21,-10,17,-8,23,-7,11,-6,1,-1]);
  poly(g,C[3],[13,-11,6,-16,20,-12,15,-12,19,-10]);
  poly(g,core,[21,-10,27,-9,24,-7]);
  poly(g,sun,[27,-5,32,-3,25,-3,26,-1,22,-4]);
  sail(g,C,beat,tip,false,small);
}
// 큰 날개가 내려와 길을 훑는 사이 두 작은 날개가 반대편에서 돌아 들어온다.
// 불길은 산술로 늘인 사거리 대신 벽에서 끊긴 실제 칸의 가운데로 모인다.
function pass(g,a,t,fall,pulse,j,small,floor){
  var n=a.row.length,side=j===2?-1:1,main=!j,s=a.s*side;
  var f=sat(t/a.span),p=out(f),pull=ramp(fall/.56);
  var u=main?.52*f+.18*p:j===1?.91-.46*f:.95-.58*f;
  var offset=(j===1?-12:j===2?15:0)*(1-.48*f);
  var x=a.x+a.dx*(16*n*u-12)+offset+17*s*pull;
  var y=a.y+a.dy*(16*n*u-12)-(main?33:27)-5*sin(pi*f)+(main?0:j===1?-14:3)-43*pull;
  if(!main){
    x+=s*18*(1-2*ramp(f));
    y+=(j===1?15:-6)*sin(pi*f);
  }
  if(floor){
    if(!small)oval(g,x,a.y+a.dy*(16*n*u-12)+6,main?18:11,3,'rgba(54,18,33,.45)');
    return;
  }
  var z=(main?(a.big?.89:.96):.53)*(1-pull*.4);
  var angle=.17+(.17*pulse-.67*pull),mouth=30*z;
  var mx=x+s*mouth,my=y+z*(30*angle-3);
  var heat=ramp((t-.075)/.21)*(1-ramp(fall/.24));
  if(n&&heat>0){
    var grip=main?.09+.84*f:j===1?.87-.49*f:.14+.44*f;
    var index=grip*(n-1),lo=Math.floor(index),hi=Math.min(lo+1,n-1),w=index-lo;
    var tx=(a.row[lo][0]*(1-w)+a.row[hi][0]*w)*16+8,ty=(a.row[lo][1]*(1-w)+a.row[hi][1]*w)*16+11;
    var width=heat*(main?10:6)*(1+pulse*.58),bend=s*(9+4*sin(t*9+j));
    tx=mx+(tx-mx)*heat;ty=my+(ty-my)*heat;
    stroke(g,mx,my,tx,ty,bend,width,red,hot);
    stroke(g,mx,my,tx,ty,bend,width*.64,sun,core);
    if(!small)stroke(g,mx,my,tx,ty,bend*.8,width*.22,core,'#fffcea');
  }
  place(g,x,y,s*angle,z);g.scale(s,1);
  flight(g,wings[j],t,j,small);g.restore();
}
X.kind('cinderPass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compactCast(v);
  var t=still?.76:v.gclk-a.at,fall=a.end?v.gclk-a.end.at:0;
  if(fall>=.68)return;
  var tick=b?v.gclk-b.at:1,force=still?.44:1-ramp(tick/.25);
  var i,h,r,ground=!p.L;
  if(ground&&b){
    // 1차 열기는 한 번 접힌다. 마지막에는 불길의 속불이 껍질을 가르고 올라온다.
    var lift=still?.56:a.end?out((fall+.022)/.19)*(1-ramp((fall-.34)/.34)):.27*force;
    for(i=0;i<a.row.length&&lift>0;i++){
      h=a.row[i];if(!v.onScreen(h[0],h[1]))continue;
      r=still?0:sin(t*11+2*i);
      if(a.end&&a.big&&!small)tongue(g,h[0]*16+1,h[1]*16+11,9,36*lift*(1-.32*r),-a.s*(1+r));
      tongue(g,h[0]*16+8,h[1]*16+13,a.big?12:10,(a.big?65:51)*lift*(.87+.17*r),a.s*(2+r));
    }
  }
  g.save();g.globalAlpha*=1-ramp(fall/.41);
  if(a.big){
    pass(g,a,t,fall,force,1,small,ground);
    pass(g,a,t,fall,force,2,small,ground);
  }
  pass(g,a,t,fall,force,0,small,ground);g.restore();
  if(ground||!b||tick>.29)return;
  for(i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var x=w.x*16+8,y=w.y*16+14;
    if(still)tongue(g,x,y,5,8,1);
    else if(force>0){
      stroke(g,x-8,y+1,x+8,y-2,6*force,7*force,hot,core);
      if(!small)stroke(g,x+4,y,x+9,y-18*force,4,4*force,sun,core);
    }
  }
}});
M.solo.daenerys={floor:1,delay:.06,span:.86,
  scene:function(g,p){
    var a=p.furnace;if(!a||a.end||a.cut)return;
    var rise=sin(pi*p.h);
    stroke(g,p.x-9,p.y+4,p.x+14,p.y-21,-16,6*rise,red,sun);
  },
  draw:function(g,p,t,v){
    var a=p.furnace;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var q=sin(pi*t),u=out(t);
    for(var i=0;i<a.row.length;i++){
      var h=a.row[i],x=h[0]*16+8,y=h[1]*16+12;
      for(var s=-1;s<=1;s+=2){
        var dx=s*(9+6*(i%2)),dy=10+6*((i+1)%3);
        stroke(g,x,y,x+dx*u,y-dy*q,5*s,5*q,red,core);
        place(g,x+dx*u,y-dy*q,s*6*t,.48+.53*q);
        poly(g,ink,[-4,2,0,-5,4,-3,2,3]);poly(g,hot,[-3,1,0,-4,3,-3,1,1]);g.restore();
      }
    }
  }
};
})(DS);
