// 한 손에서 갈라지는 네 줄 채찍. 적이 바뀌면 다음 줄이 꺾이고, 걸린 매듭은 그 적의 걸음에 따라 당겨진다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,pi=Math.PI,tau=pi*2,sin=Math.sin,out=P.out,ramp=P.ramp;
var ink='#130d26',steel='#383153',slate='#746789',indigo='#462982',violet='#9058f6',
    lilac='#dabaff',pink='#ff599f',wine='#982452',brass='#a54b29',gold='#ffbd3e',sun='#fff592',
    sea='#0a4873',cyan='#40dff5',ice='#c8fbff',white='#fffef2';
function read(c,ev,i){
  var a=c.moonlash,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id)return;
  var b={at:v.gclk,hits:[],guard:[]},seen=Object.create(null);
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(h.t==='shd'&&h.v>0)b.guard.push(h.id);
    if(!e.last)continue;
    // 밀리기 전에 딛던 칸과 목적지가 다를 때만 땅에 자국을 긋는다.
    if(h.t==='knock'&&!h.pull&&!w.u.veil&&(h.x!==w.tx||h.y!==w.ty))
      a.skids.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
    if(h.t!=='status'||!(h.s==='slow'||a.big&&h.s==='mark'))continue;
    var key=h.id+'/'+h.s;if(seen[key])continue;
    seen[key]=true;
    var pin=h.s==='mark',slot=pin?'seam':'snare',sign=M.activeStatus(c,w,ev,i,pin?a.power:0);
    if(!sign)continue;
    M.clasp(c,w,'st',h.s,pin?pinwork:knot);
    w[slot].full=sign.t;a.knots.push({id:h.id,slot:slot});
  }
  if(e.last)M.wearLinked(c,a.knots,null,grip);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.guard.length)c.sfx('guard');return;}
  if(e.last){
    c.boom('slash').shake(a.big?.4:.28).stop(a.big?.07:.05);
    if(!v.calmN)c.flash(a.big?ice:lilac,a.big?.09:.065);
  }else if(v.gclk-a.sound>=.08){
    c.sfx('hf_whip').shake(.11);a.sound=v.gclk;
  }
  if(v.calmN||!e.last)return;
  for(i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i]];
    if(z&&!z.u.veil)c.light(z.x,z.y,a.big?26:20,a.big?cyan:pink,.37,.22);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('catwoman',big),{guest:'catwoman',own:1,tier:big?5:4,
    motion:big?'아홉 톱니를 돌려 보석 표식 걸기':'채찍을 갈라 발목에 매듭 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.63).castPose(big?cyan:lilac).sfx('swoosh');
      var s=c.u.face<0?-1:1,v=c.V,m=c.S.eff.find(function(h){return h.s==='mark';});
      var a=M.bindCast(c,'moonlash',read,{big:big,s:s,source:c.v,tiles:c.tiles,plan:M.beatTimes(c.S),
        lower:c.uy*16+8-v.cam.y<v.H/v.k*.62,sound:-1,power:m&&m.p,taps:[],skids:[],knots:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.plan[0],3);
      c.fx('moonlash',{a:a,L:0,dur:c.e.dur+.89});
      c.fx('moonlash',{a:a,L:1,dur:c.e.dur+.89});
    },cancel:M.cancelCast
  });
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,sun,[0,-12,2,-2,9,0,2,2,0,12,-2,2,-9,0,-2,-2]);
  poly(g,white,[0,-8,2,0,0,8,-2,0]);g.restore();
}
function gem(g,big){
  poly(g,ink,[-10,-2,-6,-8,6,-8,10,-2,0,10]);
  poly(g,big?sea:wine,[-8,-2,-5,-6,5,-6,8,-2,0,8]);
  poly(g,big?cyan:pink,[-8,-2,-4,-6,3,-6,1,7]);
  poly(g,white,[-8,-2,-4,-6,3,-6,0,-2]);
  rect(g,big?ice:lilac,3,-4,3,2);
}
// 발의 매듭과 손잡이에 같은 보석을 단다.
function stepOf(v,w,step){
  return v.calmN?0:(step===2?-1:1)*(w.t<1?sin(pi*w.t):step?1:0);
}
function jab(v,w){return v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t));}
function hit(v,w){return v.calmN||!w.hit?0:sin(pi*sat(w.hit.t));}
function knot(g,a,w,v,front,name,pose,step){
  var foot=stepOf(v,w,step),reach=jab(v,w),back=hit(v,w),loose=1-sat(w.u.st.slow.t/w.snare.full);
  g.globalAlpha*=1-.46*loose;
  place(g,-back,-1.2-back,.21*foot-.13*reach,1);
  stroke(g,-6-2*reach,0,5+reach,0,4+loose+foot,4,ink,a.big?gold:lilac);
  stroke(g,4+reach,0,-6-2*reach,0,3+foot,3.4,ink,a.big?cyan:violet);
  place(g,-4-2*reach,-1,.48*foot+.6*back-.42*reach,.39);
  poly(g,ink,[2,0,-18,5,-11,-2,-20,-8,0,-5]);
  poly(g,a.big?gold:pink,[0,-3,-14,2,-10,-3,-16,-6]);gem(g,false);
  g.restore();g.restore();
}
function pinwork(g,a,w,v,front,name,pose,step){
  var foot=stepOf(v,w,step),reach=jab(v,w),back=hit(v,w);
  place(g,-5.1-reach+back,-7+foot+back,.19*foot+.31*reach-.43*back,.48+.17*back);
  g.globalAlpha*=ramp(w.u.st.mark.t*3);
  poly(g,ink,[-9,-2,-5,-15,6,-15,9,-2]);
  rect(g,gold,-5,-13,11,8);rect(g,ink,-3,-11,7,6);
  gem(g,true);if(back&&!M.compact(v))spark(g,-5,-6,0,back);g.restore();
}
// 매듭이 하나라도 남으면 시전자도 작은 손잡이를 쥐고 다닌다.
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var hand=M.wrist(w.attire,name,v.calmN?'':pose),foot=stepOf(v,w,step),reach=jab(v,w),back=hit(v,w);
  place(g,hand.x+1,hand.y+foot,hand.angle+.28*foot+.53*reach-.38*back,hand.z*.49);
  rect(g,ink,-3,-9,6,18);rect(g,brass,-2,-8,4,16);rect(g,gold,-2,5,4,2);
  if(reach)stroke(g,0,-6,22*reach,-13,17,6,ink,a.big?cyan:pink);
  place(g,0,-6,0,.8);gem(g,a.big);g.restore();g.restore();
}
// 기본 손잡이에는 세 겹으로 감아 둔 채찍이 한 겹씩 풀린다.
function handle(g,n,q,small){
  place(g,0,0,.73-.56*q,1);
  for(var i=0;i<3;i++){
    var r=15+i*4,turn=.48+i*.52+q*.73;
    g.beginPath();g.arc(0,-4,r,turn,turn+tau*(i<n?.4:.94));
    g.strokeStyle=ink;g.lineWidth=5;g.stroke();
    g.strokeStyle=i<n?pink:violet;g.lineWidth=2.5;g.stroke();
    if(!small){g.strokeStyle=lilac;g.lineWidth=.75;g.stroke();}
  }
  rect(g,ink,-6,-18,12,46);rect(g,wine,-4,-17,8,43);rect(g,pink,-4,-17,2,43);
  for(i=3;i<23;i+=5){
    poly(g,ink,[-5,i,5,i-4,5,i,-5,i+4]);poly(g,brass,[-5,i+1,5,i-3,5,i-1,-5,i+3]);
  }
  rect(g,ink,-10,20,20,8);rect(g,gold,-8,22,16,4);rect(g,sun,-7,22,7,2);
  poly(g,ink,[-7,0,-16,-14,-14,-25,-5,-14,5,-14,14,-25,16,-14,7,0]);
  poly(g,gold,[-7,-3,-14,-15,-13,-20,-5,-11,5,-11,13,-20,14,-15,7,-3]);
  place(g,0,-6,0,1.15);gem(g,false);g.restore();g.restore();
}
// 아홉 톱니의 바퀴가 두 초승달 사이를 돈다. 명중 박자가 올 때마다 한 칸씩 걸린다.
function crescent(g){
  poly(g,ink,[1,-33,20,-30,32,-19,34,-6,29,5,18,10,20,2,23,-11,19,-21]);
  poly(g,gold,[7,-31,20,-28,30,-18,32,-6,27,4,21,7,25,-11,20,-22]);
  poly(g,sun,[8,-31,21,-27,31,-16,29,-6,25,-16,18,-24]);
  poly(g,white,[15,-29,23,-24,28,-18,19,-25]);
}
function wheel(g,n,q,t,small){
  var i;
  for(i=0;i<2;i++){
    place(g,0,0,pi*i+t*3+.31*q,.91+.15*q);crescent(g);g.restore();
  }
  oval(g,0,0,21,21,ink);oval(g,0,0,19,19,brass);oval(g,0,0,16,16,steel);
  place(g,0,0,-.27*t-.14*n,1);
  for(i=0;i<9;i++){
    g.rotate(tau/9);
    poly(g,ink,[-6,-13,-7,-24,0,-28,5,-23,6,-13,0,-10]);
    poly(g,i<n?cyan:slate,[-4,-15,-5,-23,0,-26,3,-22,4,-15,0,-12]);
    if(i<n)rect(g,white,-2,-23,3,7);
    if(!small)rect(g,i<n?sun:gold,-1,-15,2,2);
  }
  g.restore();
  oval(g,0,0,12,12,ink);oval(g,0,0,10,10,gold);
  place(g,0,0,-.3*q,1+.2*q);gem(g,true);g.restore();
  if(n===9&&!small)for(i=-1;i<=1;i+=2)spark(g,31*i,-12*i,.25,q);
}
function mount(v,w,a,q){
  var W=v.W/v.k,H=v.H/v.k,z=.68*Math.min(W/180,H/123,1),x=w.x*16+8,y=w.y*16+7;
  var left=v.cam.x,top=v.cam.y,edge=(a.big?37:30)*z;
  return {x:Math.max(left+edge,Math.min(left+W-edge,x-a.s*(34+11*q)*z)),
    y:Math.max(top+edge,Math.min(top+H-edge,y+(a.lower?1:-1)*(25+11*q)*z)),z:z};
}
// 채찍 양끝은 실제 손과 몸을 따라가고, 가운데의 물결만 반 박자 늦게 넘어간다.
function cord(g,x,y,tx,ty,bend,w,big,small){
  var dx=tx-x,dy=ty-y,len=Math.sqrt(dx*dx+dy*dy)||1;
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(.32*len,bend,.68*len,-.64*bend,len,0);
  g.strokeStyle=ink;g.lineWidth=w+2;g.stroke();
  g.strokeStyle=big?cyan:violet;g.lineWidth=w;g.stroke();
  if(!small){g.strokeStyle=big?ice:lilac;g.lineWidth=w*.36;g.stroke();}
  g.restore();
}
function seen(v,id){
  var w=v.vu[id];if(w&&!w.gone&&!w.u.veil&&!w.u.dead&&v.onScreen(w.x,w.y))return w;
}
function lines(g,v,a,b,x,y,t,d,small){
  var tail=a.end?ramp((d-.12)/.32):0,n=a.taps.length;
  if(tail>=1)return;
  var ids=b?b.hits.concat(b.guard):a.tiles,step=b?d/(a.end?.37:.12):t/a.plan[0];
  var flex=sin(pi*sat(step)),k=b?1-tail:.15+.79*sat(step);
  for(var i=0;i<ids.length;i++){
    var id=ids[i],target=b?null:v.sim.at(id[0],id[1]),w=seen(v,b?id:target&&target.id);
    if(!w||w.u.side===a.source.u.side||b&&i>=b.hits.length&&b.hits.indexOf(id)>=0)continue;
    var tx=w.x*16+8,ty=w.y*16+7;
    var bend=((i+n)%2?-1:1)*(9+flex*27+tail*32);
    cord(g,x,y,x+(tx-x)*k,y+(ty-y)*k,bend,1.9+1.1*flex,a.big,small);
  }
}
function sparks(g,v,a,b,d){
  if(!b||d>.35)return;
  var k=1-ramp(d/.35);
  for(var i=0;i<b.hits.length;i++){
    var w=seen(v,b.hits[i]);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+7,s=(i+a.taps.length)%2?1:-1;
    if(a.end)stroke(g,x-s*11,y+11,x+s*13,y-12,10*s,5*k,a.big?cyan:violet,white);
    spark(g,x,y,s*.57,k*(a.end?.89:.57));
  }
}
X.kind('moonlash',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],small=M.compactCast(v),still=v.calmN;
  var t=still?.19:v.gclk-a.at,d=b?(still?.09:v.gclk-b.at):0;
  var fade=a.end?ramp((d-.4)/.36):0;if(fade>=1)return;
  var q=b?sin(pi*sat(d/(a.end?.46:.1))):out(t/a.plan[0]);
  var x=w.x*16+8+4*a.s,y=w.y*16+5,r=mount(v,w,a,q),on=v.onScreen(w.x,w.y);
  if(!p.L){
    g.save();g.globalAlpha*=1-fade;
    if(on)cord(g,r.x,r.y,x,y,a.s*(14+9*q),3.5,a.big,small);
    lines(g,v,a,b,x,y,t,d,small);
    if(a.end&&d<.56)for(var i=0;i<a.skids.length;i++){
      var s=a.skids[i];if(!seen(v,s.id))continue;
      stroke(g,s.x,s.y,s.x+s.dx,s.y+s.dy,2,7*(1-ramp(d/.56)),indigo,a.big?ice:lilac);
    }
    g.restore();return;
  }
  sparks(g,v,a,b,d);
  if(!on)return;
  var z=r.z*(.64+.36*out(t/.13))*(1-.73*fade);
  place(g,r.x,r.y,0,z);g.scale(a.s,1);g.globalAlpha*=1-fade;
  if(a.big)wheel(g,n,q,t,small);else handle(g,n,q,small);
  g.restore();
}});
M.solo.catwoman={floor:1,delay:.015,span:.84,
  scene:function(g,p){
    var a=p.moonlash;if(!a||a.cut||a.end||a.source.u.dead||a.source.u.veil||a.source.gone)return;
    var i=a.taps.length,s=a.s*(i%2?1:-1);
    stroke(g,p.x-13*s,p.y+5,p.x+21*s,p.y-16,26*s,9*sin(pi*p.h),indigo,a.big?cyan:pink);
  },
  draw:function(g,p,t,v){
    var a=p.moonlash;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var k=sin(pi*t);
    for(var i=0;i<a.knots.length;i++){
      var h=a.knots[i];if(h.slot!=='seam')continue;
      var w=seen(v,h.id),r=w&&M.worn(v,w,h.slot);
      if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+7;
      for(var j=0;j<2;j++){
        place(g,x,y,pi*(j+.39+t),.62*k);crescent(g);g.restore();
      }
    }
  }
};
})(DS);
