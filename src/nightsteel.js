// 유중혁. 하늘이 깨지기 직전까지 검등의 조각을 맞추고 마지막에 다시 손으로 거둔다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,ramp=P.ramp,out=P.out,place=P.place;
var sin=Math.sin,pi=Math.PI;
// 낮아진 방어는 맞은 이의 어깨에서 읽는다. 외판이 팔을 따라 벌어져 안쪽의 깨진 단면이 보인다.
function plate(g,a,w,v,front,name,pose,step){
  var c=a.c,quiet=v.calmN,h=M.wrist(a,name,quiet?'':pose);
  var stride=!quiet&&step?(step===1?1:-1)*sin(pi*w.t):0;
  var thrust=!quiet&&w.lunge?sin(pi*w.lunge.t):0,flinch=!quiet&&w.hit?sin(pi*w.hit.t):0;
  var lift=quiet?0:1-out((v.gclk-a.end)/.38),gap=.48+lift*2+thrust*1.8+flinch*1.4;
  g.translate(.9+.42*h.x+.7*stride,-4.8+.24*h.y-.3*stride);
  g.scale(h.z,h.z);g.rotate(h.angle-.25-.27*stride-.62*thrust+.55*flinch);
  poly(g,c.ink,[-3,1,-3,-2,0,-3,2,-2,.5,0,1,1,-1,3]);
  poly(g,c.deep,[-2.4,1,-2.4,-1.6,0,-2.4,1,-2,-.5,0,0,1,-1,2]);
  poly(g,c.glass,[-2,-1.5,0,-2.4,1,-2,-.5,0,0,1,-1,2,-1,0,0,-1.6]);
  g.translate(gap,flinch+.3*gap);g.rotate(.24*gap);
  poly(g,c.ink,[.9,-2.6,3.5,-1.6,4,1,2,4,-1,3,1,1,0,0]);
  poly(g,c.violet,[1,-2,3,-1,3.4,1,2,3,0,3,1.6,1,.6,0]);
  poly(g,c.pale,[1,-2,2,-1.6,1.3,0,2,1,0,3,1,1,0,0]);
  if(a.big){g.fillStyle=c.gold;g.fillRect(2,1,1,1);}
}
function read(c,ev,i){
  var a=c.steel,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  if(e.last)a.end=v.gclk;
  if(!w||w.gone||w.u.side===c.u.side)return;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(e.last&&h.t==='buff'&&h.s==='def'){M.claspLoss(c,w,ev,i,plate);break;}
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&!w.u.veil){
      a.strikes++;a.tick=v.gclk;a.x=w.x*16+8;a.y=w.y*16+7;
      if(e.last)a.shattered=true;
    }
  }
}
D.nightSteel=function(c,big,palette,b){
  M.windup(c,'back',b[0]-.06,6);
  var a=M.bindCast(c,'steel',read,{c:palette,big:big,strikes:0,angle:c.a0});
  function lift(start,hit,side,len){
    c.fx('junghyuk_blade',{x:c.ux,y:c.uy,a:a,s:side,up:hit-start-.08,len:len,
      w:big?6:4.6,fin:hit===b[b.length-1],d:start,dur:hit-start+.32});
  }
  // 밤하늘은 cast 직후에 그려진다. 칼은 그 위, 피해 숫자보다 아래에 둔다.
  c.at(.02,function(){
    if(!M.visibleCaster(c.V,a))return;
    lift(.02,b[0],c.s,big?70:58);
    if(big){lift(.6,b[1],-c.s,74);lift(.88,b[2],c.s,78);lift(1.2,b[3],c.s,98);}
  });
  return a;
};
// 같은 칼의 앞날과 뒷날. 올라갈 때 어긋난 검등은 베기 전에 맞물리고 날을 거둘 때부터 다시 벌어진다.
function shard(g,c,len,w,k){
  poly(g,c.ink,[-.6,0,1,-w,len+1,-.62*w,len+3,0,len-1,.75*w,0,w]);
  poly(g,c.deep,[0,0,1,-w+.9,len,-.62*w+.7,len+1,0]);
  poly(g,c.ink,[0,-.61*w,len,-.48*w,len+1,0,len-1,.56*w,0,.86*w]);
  poly(g,c.gold,[0,w,0,.58*w,len,.39*w,len+3,0,len-1,.8*w]);
  poly(g,c.gold,[0,-w,len,-.78*w,len+3,0,len-1,-.35*w,1,-.67*w]);
  poly(g,k?c.pale:c.glass,[0,-w,len,-.78*w,len,-.78*w+.66,0,-w+.7]);
}
X.kind('junghyuk_blade',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||p.t<0)return;
  var c=a.c,t=a.end&&p.fin?Math.max(p.up+.106,f*p.dur):f*p.dur,calm=v.calmN,small=M.compactCast(v),s=p.s;
  var rise=calm?1:ramp(t/(p.up*.78)),cut=calm?+(t>=p.up+.08):ramp((t-p.up)/.12);
  var back=calm?0:ramp((t-p.up-.14)/.24),l=p.len*(.42+.58*out(1.6*rise)-.29*back);
  var start=a.angle-s*(2.05+.36*(1-rise)),ang=start+s*cut*(2.25-.36*back);
  var edge=a.tick&&!calm?1-ramp((v.gclk-a.tick)/.113):0;
  place(g,w.x*16+8,w.y*16+2,ang,1);g.scale(1,s);
  g.globalAlpha*=calm?1:out(t*11)*(1-back);
  if(cut&&!calm){
    var sweep=-2.25*cut;
    g.save();g.globalAlpha*=.49;g.fillStyle=c.violet;
    g.beginPath();g.arc(0,0,l,sweep,0);g.arc(0,0,l*.55,0,sweep,true);g.closePath();g.fill();g.restore();
    g.fillStyle=c.gold;g.beginPath();g.arc(0,0,l,sweep,0);g.arc(0,0,l*.93,0,sweep,true);g.closePath();g.fill();
  }
  g.fillStyle=c.ink;g.fillRect(-4,-1.4,14,2.8);g.fillStyle=c.gold;g.fillRect(-4,-1,2,2);
  poly(g,c.ink,[4,-8,9,-5,10,4,5,7,7,2,7,-3]);poly(g,c.gold,[4,-8,10,-5,10,4,5,7,9,3,8,-4]);
  if(small){shardAt(9,l-9,p.w,0,0);}
  else{
    var n=a.big?5:3,len=(l-9)/n;
    for(var j=0;j<n;j++){
      var loose=(1-ramp(1.75*rise-j*.16)+back)*(j%2?-1:1);
      shardAt(9+j*len,len,p.w*(1-.04*j),loose*(2+2.4*j),loose*j*.12);
    }
  }
  function shardAt(x,d,r,y,turn){
    place(g,x,y,turn,1);shard(g,c,d,r,edge>.4||cut>0);
    if(edge>.01&&!small){g.globalAlpha*=edge;g.fillStyle=c.pale;g.fillRect(1,-1,d,a.strikes%2?2:1);}
    g.restore();
  }
  g.restore();
}});
// 깨진 하늘에서 큰 조각부터 검집으로 사라진다. 새 타격이나 두 번째 폭발은 없다.
M.solo.junghyuk={floor:0,delay:.16,span:.89,draw:function(g,p,t,v){
  var a=p.steel,w=a&&M.visibleCaster(v,a);if(!w||!a.shattered)return;
  var x=w.x*16+8,y=w.y*16+2;
  for(var j=0;j<5;j++){
    var q=ramp((t-.047*j)/.79),b=(j%2?1:-1)*sin(pi*q);
    if(!q||q>=1)continue;
    place(g,a.x+(x-a.x)*q+(j-2)*14*(1-q),a.y+(y-a.y)*q+21*b+16*(1-q),
      a.angle+b*(1-q)*1.7,1-q*.82);
    g.globalAlpha*=sin(q*pi);shard(g,a.c,13-j,3,j===0);g.restore();
  }
}};
})(DS);
