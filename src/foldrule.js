// 접자를 펼쳐 길이를 재고 집게를 맞문다. 네 번 조일 때는 금빛 눈금이 한 칸씩 걸린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#101736',blue='#2b56c9',edge='#3f9efa',ice='#86f4ff',white='#ffffed',
    brass='#a94625',gold='#ffa92e',sun='#fff485',teal='#00b5af',mint='#85ffce';
function active(a,v,ids,slot){
  for(var j=0;j<ids.length;j++){
    var w=v.vu[ids[j]],r=w&&w[slot];
    if(r&&r.a===a&&!w.gone&&!w.u.dead&&r.keep(a,w))return true;
  }
  return false;
}
function engaged(a,w,v){
  return active(a,v,a.slow,'snare')||active(a,v,a.mark,'seam');
}
function read(c,ev,i){
  var e=ev[i],a=c.rule,v=c.V;
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b=M.readFall(c,ev,i,a.big&&seal,clog);b.n=a.taps.length-1;
  // 같은 부대 안에서도 표식과 둔화는 저항에 따라 따로 끝난다.
  if(e.last&&(a.slow.length||a.mark.length))M.wearWhile(c,engaged,caliper);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(e.last)c.sfx('swoosh');return;}
  if(e.last)c.boom('slam').shake(a.big?.43:.23).stop(a.big?.08:.045);
  else c.sfx('runeTick').shake(.12);
  if(c.calm)return;
  c.light((a.x-8)/16,(a.y-8)/16,e.last?45:31,a.big?mint:ice,e.last?.8:.48,e.last?.32:.15);
  if(e.last){
    c.ring((a.x-8)/16,(a.y-8)/16,a.big?51:38,a.big?gold:ice,{dur:.37,w:2});
    if(a.big)c.flash(sun,.08).wash(ink,.11,.52);
  }
}
function cast(c){
  var big=!!c.S.wa,q=M.diamondCenter(c,c.tiles),pin=c.S.eff.find(function(h){return h.s==='mark';});
  D.WI_FXH.con(c);c.dim(c.e.dur+.55).castPose(big?mint:ice).sfx('whirl');
  var times=M.beatTimes(c.S).map(function(t){return t+c.e.fall;});
  var a=M.bindCast(c,'rule',read,{big:big,times:times,x:q.x,y:q.y,source:c.v,tiles:c.tiles,
    side:q.x===c.ux*16+8?(c.u.face<0?-1:1):q.x<c.ux*16+8?-1:1,taps:[],slow:[],mark:[],power:pin&&pin.p});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  if(!c.calm)c.fx('ruleGrid',{a:a,dur:c.e.dur+1});
  c.fx('wi_doom_reed',{a:a,dur:c.e.dur+.96});
}
D.WI_DOOM_FX.kinds.reed='wi_doom_reed';
D.WI_VFX.doom_reed={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('reed',big),{guest:'reed',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'세 번 조이고 네 집게로 표식 찍기':'접자를 뻗어 양쪽에서 조이기'});
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function rivet(g,x,y,k,hot){
  place(g,x,y,0,k);
  poly(g,ink,[-5,-2,-2,-5,2,-5,5,-2,5,2,2,5,-2,5,-5,2]);
  poly(g,hot?gold:edge,[-4,-1,-1,-4,2,-4,4,-2,4,2,2,4,-2,4,-4,2]);
  box(g,hot?sun:ice,-3,-2,6,3);box(g,ink,-1,-1,3,3);box(g,white,-2,-3,2,2);
  g.restore();
}
// 두 축의 거리에서 자의 기울기를 구해 끝이 벌어질 때에도 눈금 길이를 지킨다.
function rule(g,x,y,u,v,hot,small){
  var dx=u-x,dy=v-y,d=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  box(g,ink,0,-3,d,6);box(g,hot?brass:blue,0,-2,d,4);
  box(g,hot?gold:edge,0,-2,d,2);box(g,hot?sun:ice,0,-2,d,1);
  if(!small)for(var j=4;j<d-2;j+=3)box(g,j%2?white:ink,j,-2,1,j%2?2:3);
  g.restore();
}
function extend(g,len,reach,big,small){
  var n=Math.max(1,Math.min(4,Math.round(len/25))),w=len/(2*n),span=w*reach;
  var h=Math.sqrt(w*w+(big?25:9)-span*span);
  for(var j=0;j<n;j++){
    var x=span*2*j;
    for(var k=big?1:-1;k>=-1;k-=2){
      var y=k*h;
      rule(g,x,0,x+span,y,k>0,small);
      rule(g,x+span,y,x+2*span,0,k>0,small);
      rivet(g,x+span,y,.62,k<0);
    }
    if(j)rivet(g,x,0,.72,big);
  }
  rivet(g,0,0,.79,big);rivet(g,len*reach,0,.8,true);
}
// 집게 끝의 걸쇠. 바깥 경첩은 그대로 두고 두 날을 안으로 접는다.
function jaw(g,hot,close,small){
  var c=hot?gold:edge,light=hot?sun:ice;
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);g.rotate(.39-.57*close);
    poly(g,ink,[-4,-5,3,-5,11,1,17,9,17,18,14,23,10,15,11,10,1,4,-4,3]);
    poly(g,c,[-3,-4,2,-4,10,2,16,9,16,18,14,20,11,15,12,10,1,3,-3,2]);
    poly(g,light,[-2,-3,2,-4,10,2,16,9,16,16,14,10,8,4]);
    poly(g,white,[11,12,14,16,15,18,14,20,11,15]);
    if(!small){
      box(g,ink,5,2,2,2);box(g,ink,8,5,2,2);
      box(g,white,4,-2,2,2);
    }
    g.restore();
  }
  rivet(g,0,0,1,true);
}
// 톱니가 한 칸씩 걸릴 때마다 안쪽 원판도 한 눈금 돌린다.
function wheel(g,x,y,angle,size,big,small){
  place(g,x,y,angle,size);
  for(var i=0;i<8;i++){
    g.rotate(pi/4);
    box(g,ink,-2.8,-10,5.6,5);box(g,big?gold:edge,-1.8,-9,3.6,4);
    if(!small)box(g,white,-2,-9,3,1);
  }
  rivet(g,0,0,1.4,big);box(g,big?mint:ice,-1,-5,2,6);g.restore();
}
function clamp(g,a,b,t,d,small,back){
  var approach=ramp((t/a.times[0]-.33)/.58);
  if(!approach||d>.57)return;
  var age=b?t-(b.at-a.at):0,n=a.taps.length;
  var snap=b?1-ramp(age/.14):0,shut=a.end?1:b?.16*n+snap*.4:0;
  var spin=a.big?.57*(n-snap):0,lift=a.big&&n===3?ramp((age-.07)/.24):0;
  var fold=ramp((d-.17)/.4),r=(a.big?47:42)-shut*18+10*lift+14*fold;
  place(g,a.x,a.y,0,approach);g.scale(a.side,1);
  g.globalAlpha*=1-fold;
  for(var j=0;j<(a.big?4:2);j++){
    var angle=(a.big?pi/2:pi)*j+spin+(a.big?.72:0)-.34*(1-approach);
    if(back!==(sin(angle)>.1))continue;
    place(g,-r*cos(angle),-r*sin(angle),angle,.74+.22*lift);
    jaw(g,a.big&&j%2,shut,small);g.restore();
  }
  g.restore();
}
function hits(g,a,b,v,small){
  var age=v.gclk-b.at,k=out(age/.17);
  if(age>.27)return;
  for(var i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i]];if(!z||z.u.veil||z.gone)continue;
    place(g,z.x*16+8,z.y*16+7,(i%2?.7:-.7)+b.n*.56,1);
    g.globalAlpha*=1-ramp((age-.075)/.195);
    var r=4+8*k;
    stroke(g,-r,0,r,0,1,4*(1-k*.56),a.big?teal:edge,white);
    if(!small)stroke(g,0,-r*.6,0,r*.6,1,2,sun,white);
    g.restore();
  }
}
X.kind('wi_doom_reed',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,b=a.taps[a.taps.length-1],d=a.end?v.gclk-a.end.at:0;
  var small=M.compactCast(v),x=w.x*16+8+5*a.side,y=w.y*16+7;
  if(v.calmN){
    if(!a.end){place(g,x,y,0,.71);g.scale(a.side,1);extend(g,18,.6,a.big,true);g.restore();}
    return;
  }
  if(d<.44){
    place(g,x+2*a.side,y+1,0,.72);
    g.globalAlpha*=1-ramp((d-.24)/.2);
    wheel(g,0,0,t*5,.69,a.big,small);
    g.restore();
  }
  clamp(g,a,b,t,d,small,false);
  for(var i=a.taps.length-1;i>=0&&i>=a.taps.length-(small?1:4);i--){
    if(v.gclk-a.taps[i].at>.27)break;
    hits(g,a,a.taps[i],v,small);
  }
}});
// 바닥의 모눈은 실제 예고 칸만 비춘다. 가장자리에서 잘린 범위를 밖으로 늘리지 않는다.
X.kind('ruleGrid',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(d>.85)return;
  g.save();g.globalAlpha*=.67*(1-ramp((d-.15)/.7));
  for(var i=0;i<a.tiles.length;i++){
    var tile=a.tiles[i],x=tile[0]*16+1,y=tile[1]*16+1;
    var on=a.end?out(d/.23):sat(t/a.times[0]),r=2+5*on;
    box(g,a.big?'#073c70aa':'#1433a866',x,y,14,14);
    box(g,a.big?mint:ice,x,y,r,1);box(g,a.big?mint:ice,x,y,1,r);
    if(!small){box(g,white,x+14-r,y+13,r,1);box(g,white,x+13,y+14-r,1,r);}
  }
  g.restore();
  // 자의 등과 먼 쪽 집게를 몸 뒤로 보내 가까운 적의 체력과 손잡이가 겹치지 않게 한다.
  var b=a.taps[a.taps.length-1];
  if(d<.51){
    var sx=w.x*16+8+7*a.side,sy=w.y*16+8,dx=a.x-sx,dy=a.y-sy,len=Math.hypot(dx,dy);
    var reach=(.14+.86*ramp(t/(a.times[0]*.8)))*(1-.88*ramp((d-.13)/.38));
    var turn=b?out((v.gclk-b.at)/.1):0;
    place(g,sx,sy,Math.atan2(dy,dx),1);
    g.globalAlpha*=1-ramp((d-.32)/.19);
    extend(g,len,reach,a.big,small);
    wheel(g,len*reach,0,t*2+(a.taps.length+turn)*pi/4,.73+.23*turn,a.big,small);
    g.restore();
  }
  clamp(g,a,b,t,d,small,true);
}});
M.solo.reed={floor:0,delay:.04,span:.76,
  scene:function(g,p){
    var a=p.rule,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var q=sat(p.t/a.times[0]);
    place(g,p.x,p.y+5,0,1);
    g.globalAlpha*=1-ramp((q-.6)/.4);g.scale(a.side,1);
    stroke(g,-20-5*q,1,10,2,6,2,blue,ice);
    stroke(g,-15,5,7,4,4,2,brass,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.rule,b=a&&a.end;
    if(!b||!b.drain||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 실제로 덜어 낸 게이지만큼 눈금 조각이 빠진다. 손에 돌아가는 힘은 없다.
    var n=Math.min(12,Math.ceil(b.drain/19));
    for(var i=0;i<n;i++){
      var q=sat((t-(i%3)*.04)/.85);
      if(!q||q>=1)continue;
      var angle=(i+.3)*pi*2/n,r=22+out(q)*(22+i%4*6);
      place(g,a.x+cos(angle)*r,a.y+sin(angle)*r*.66-32*sin(q*pi),angle+q*6,1-.48*q);
      box(g,ink,-2,-5,5,11);box(g,i%2?teal:gold,-1,-4,3,9);box(g,white,-1,-4,3,3);g.restore();
    }
  }
};
// 마지막 둔화까지 접자를 쥔다. 표식이 먼저 풀리면 금빛 집게만 걷는다.
function caliper(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var stride=still||!step?0:step===1?1:-1,push=l?sin(pi*sat(l.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var ang=h.angle-.39+stride*.27-hit*.39;
  if(l){
    var delta=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-ang;
    ang+=push*Math.atan2(sin(delta),cos(delta));
  }
  var k=still?1:ramp((v.gclk-a.end.at-.33)/.15);if(!k)return;
  var hot=active(a,v,a.mark,'seam'),span=.57+.12*stride+(.39-.12*stride)*push,small=M.compact(v);
  place(g,h.x+.72,h.y+.7+stride*.56+hit,ang,.58*k*h.z);g.scale(1,.65+.35*push);
  extend(g,23,span,hot,small);
  if(hot){place(g,23*span,0,0,.45);jaw(g,true,push,small);g.restore();}
  g.restore();
}
function seal(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.seam,name,still?'':pose),heft=still?0:step===1?1:step===2?-1:0;
  var strike=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var k=still?1:ramp(w.u.st.mark.t/w.seam.full*4);
  wheel(g,h.x+2+strike,h.y+heft*.7,h.angle+heft*.34+strike*1.25-hit,.24+.1*k+.16*hit,true,M.compact(v));
}
function clog(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still||!step?0:step===1?1:-1;
  var strike=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var k=still?1:ramp(w.u.st.slow.t/w.snare.full*4);
  for(var i=-1;i<=1;i+=2){
    var up=Math.max(0,walk*i);
    place(g,(3.9+strike)*i-hit,-.8-1.8*up+i*hit,.28*i+.36*walk-.38*strike,.53+.14*k);
    g.scale(i,1);
    poly(g,ink,[-5,0,-2,-4,2,-5,5,-8,4,2,0,4,-4,2]);
    poly(g,blue,[-4,0,-2,-3,2,-4,4,-6,3,1,0,3,-3,1]);
    poly(g,ice,[-4,0,-2,-3,2,-4,4,-6,2,-1,-1,-1]);
    box(g,white,-2,-3,2,2);
    if(up&&!M.compact(v))box(g,teal,-4,4+up,4,1);
    g.restore();
  }
}
})(DS);
