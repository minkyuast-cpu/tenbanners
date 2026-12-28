// 한 묶음에 한 번 날아가고, 도착한 뒤엔 촉 속의 용수철이 남은 박자마다 한 칸씩 튄다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#180f32',plum='#542074',iris='#963eea',lilac='#e8adff',white='#fffff4';
var steel='#7683b6',ice='#bcf2ff',gold='#ffb62b',sun='#fff596',mint='#31e7dc';
var paint=['#ff496c',mint,gold,'#b171ff'],shine=['#ffccab','#d2ffff',sun,'#f7cdff'];
// 칸에 쏜 화살이라 도중에 빈 칸이 생겨도 뒤쪽 촉의 색과 모양은 바뀌지 않는다.
function index(a,w){
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i];
    if(z[0]===w.tx&&z[1]===w.ty)return i;
  }
  return 0;
}
function read(c,ev,i){
  var a=c.snapfletch,v=c.V,e=ev[i];
  if(a.cut||a.end||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var b={at:v.gclk,hits:[],blocks:[],push:[],main:e.t==='beat',group:e.i},seen=Object.create(null);
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var j=index(a,w),x=w.x*16+8,y=w.y*16+6;
    if(e.last&&h.t==='status'&&(h.s==='slow'||a.big&&h.s==='mark')&&M.activeStatus(c,w,ev,i,h.s==='slow'?0:a.power)){
      M.clasp(c,w,'st',h.s,h.s==='slow'?brake:flag);
      a.tags[h.id]=j;
      if(h.s==='mark')a.marks.push({id:h.id,x:x,y:y,j:j});
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&!seen[h.id]&&h.v>0&&h.by===a.id&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,j:j,x:x,y:y});
    }
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(e.last){
    c.boom(a.big?'boom':'slam').shake(a.big?.36:.2).stop(a.big?.067:.034);
    if(!v.calmN)c.light(c.cx,c.cy,a.big?52:36,a.big?sun:lilac,.64,.29);
  }else if(b.main)c.sfx('arrow').shake(.1);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kate',big),{guest:'kate',tier:big?5:4,own:1,
    motion:big?'날개를 펴고 네 가지 촉을 한꺼번에 터뜨리기':'깃을 접어 쏘고 용수철로 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?gold:iris).dim(c.e.dur+.43).sfx('arrow');
      var mark=c.S.eff.find(function(h){return h.s==='mark';}),f=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'snapfletch',read,{source:c.v,big:big,x:f[0]*16+8,y:f[1]*16+6,
        s:c.dx<0?-1:1,tiles:c.tiles,times:M.beatTimes(c.S),pieces:c.S.tempo.pieces[0],
        taps:[],tags:Object.create(null),marks:[],power:mark&&mark.p});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],big?5:3);
      c.fx('snapSpring',{a:a,dur:c.e.dur+.84});
      c.fx('snapFletch',{a:a,dur:c.e.dur+.78});
    },cancel:M.cancelCast
  });
});
function pin(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,ink,[-5,-2,-2,-5,2,-5,5,-2,5,2,2,5,-2,5,-5,2]);
  oval(g,0,0,3.8,3.8,c);oval(g,0,0,2,2,plum);oval(g,-1,-1,1.4,1.4,white);g.restore();
}
function spark(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-12,0,-3,-2,0,-11,2,-2,12,0,3,2,0,11,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-8,1,-1,8,0,1,1,0,8,-1,1]);g.restore();
}
// 두 장이 같은 축에서 접힌다. 깃 끝의 홈과 색띠는 날아갈 때도 남긴다.
function vane(g,j){
  poly(g,ink,[2,2,-6,2,-18,-2,-22,-8,-16,-7,-19,-12,-8,-10]);
  poly(g,plum,[0,1,-6,1,-17,-3,-20,-7,-13,-5,-17,-11,-9,-9]);
  poly(g,iris,[0,1,-8,-1,-15,-4,-10,-4,-16,-10,-9,-9]);
  poly(g,paint[j],[-4,-2,-7,-2,-16,-10,-9,-9]);
  poly(g,shine[j],[-5,-3,-10,-7,-16,-10,-9,-9]);
  poly(g,white,[0,0,-7,-1,-16,-5,-7,-3]);
}
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 앞쪽의 빨간 집게, 민트색 망치, 노란 송곳, 보라색 바람개비는 서로 다른 방향으로 열린다.
function head(g,j,q,big,small){
  var c=paint[j],l=shine[j],i;
  box(g,ink,-16,-4,13,8);box(g,steel,-15,-3,11,6);box(g,ice,-14,-3,10,2);
  if(j===0){
    for(i=-1;i<=1;i+=2){
      g.save();g.scale(1,i);g.translate(-13,1);g.rotate(.9*q);
      poly(g,ink,[-2,-2,8,1,15,-3,10,6,4,7,-3,3]);
      poly(g,c,[-1,-1,9,2,13,0,9,5,4,6,-2,3]);
      poly(g,l,[0,0,9,2,13,0,8,4,4,3]);g.restore();
    }
  }else if(j===1){
    box(g,ink,-9,-9,10,18);box(g,c,-8,-8,8,16);box(g,l,-4,-8,3,15);
    for(i=-1;i<=1;i+=2){
      place(g,-6,i*(5+q*8),i*q*.52,1);
      box(g,ink,-6,-4,12,8);box(g,c,-5,-3,10,6);box(g,l,-4,-3,8,2);g.restore();
    }
  }else if(j===2){
    var tip=7*q;
    poly(g,ink,[-15,-8,tip+2,0,-15,8]);
    poly(g,c,[-14,-6,tip,0,-14,6]);poly(g,l,[-14,-6,tip,0,-14,1]);
    for(i=0;i<3;i++){
      var x=-14+4*i;
      poly(g,plum,[x,-6+i,x+3,-5+i,x+6,5-i,x+3,6-i]);
      poly(g,white,[x,-6+i,x+2,-5+i,x+4,0,x+2,1]);
    }
  }else{
    place(g,-7,0,q*2.4,.74+.5*q);
    for(i=0;i<4;i++){
      g.rotate(pi/2);poly(g,ink,[-4,0,-2,-10,5,-9,2,0]);
      poly(g,c,[-3,0,-1,-9,4,-8,1,0]);poly(g,l,[-1,-9,4,-8,1,0]);
    }
    pin(g,0,0,.93,gold);g.restore();
  }
  pin(g,-15,0,.89,big?gold:c);
  if(!small&&q>.24)spark(g,1,0,q,.68*q,l);
}
function bolt(g,j,fold,big,small){
  box(g,ink,-50,-3,36,6);box(g,iris,-49,-2,34,4);box(g,lilac,-49,-2,34,2);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.translate(-32,-1);g.rotate(.6*(1-fold)-.32*fold);
    vane(g,j);
    if(big&&!small){g.translate(6,0);g.rotate(.35*fold);g.scale(.71,.71);vane(g,j);}
    g.restore();
  }
  pin(g,-32,0,.81,big?gold:ice);
  head(g,j,fold*.7,big,small);
}
// 한 차례에 넷을 부채처럼 폈다가 포물선의 접선에 맞춰 촉을 돌린다.
// 다음 박자에서 비어 버릴 수 있는 칸이다. 맞았다는 빛은 여기서 내지 않는다.
function flight(g,v,a,n,small){
  var start=n?a.times[n-1]:0,t=v.gclk-a.at;
  var q=v.calmN?.17:sat((t-start)/(a.times[n]-start)),k=ramp((q-.23)/.81),h=4*k*(1-k);
  var fold=1-ramp((q-.13)/.64),group=n/a.pieces;
  for(var j=0;j<a.tiles.length;j++){
    var tile=a.tiles[j],d=j-(a.tiles.length-1)*.5;
    var ox=a.x+a.s*(10-5*Math.abs(d)),oy=a.y-24+d*15;
    var dx=tile[0]*16+8-ox,dy=tile[1]*16+6-oy,arc=(a.big?14:10)+3*group-3*d;
    var bend=a.s*d*9,x=ox+dx*k+bend*h,y=oy+dy*k-arc*h;
    var r=Math.atan2(dy-4*arc*(1-2*k),a.s*(dx+4*bend*(1-2*k)));
    if(!small&&k>.03)stroke(g,ox,oy,x,y,-a.s*arc*k,5,iris,shine[j]);
    place(g,x,y,0,(small?.51:a.big?.89:.76)*(1-.41*k));g.scale(a.s,1);
    g.rotate((-.13-d*.12)*fold+r*(1-fold));
    bolt(g,j,fold,a.big,small);g.restore();
  }
}
function visible(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);
}
// 각 촉 뒤의 용수철은 사이 타격에 눌리고 본 타격에 풀려난다.
function press(g,a,b,h,t,small){
  var end=b===a.end,j=h.j,q=out(t/.22),z=end?(a.big?.87:.72):.6;
  var k=end?q:b.main?.44+.56*q:.39*(1-q),r=9+13*k;
  place(g,h.x,h.y,0,small?z*.74:z);g.scale(a.s,1);
  g.rotate(.5+(j-1.5)*.31);
  g.globalAlpha*=1-ramp(t/(end?.44:.29));
  if(!small){
    for(var i=0;i<4;i++){
      var x=-14-.25*r*i;
      poly(g,ink,[x,-4,x-3,-4,x-r*.25-3,4,x-r*.25,4]);
      poly(g,i%2?ice:lilac,[x,-3,x-2,-3,x-r*.25-2,3,x-r*.25,3]);
    }
    pin(g,-14-r,0,1,paint[j]);
  }
  head(g,j,k,a.big,small);
  if(t<.16)spark(g,0,0,.53,(1-t/.16)*(end?1.39:.88),shine[j]);
  g.restore();
}
// 각성의 마지막 박자에서만 깃이 축에서 떨어져 나간다.
function burst(g,h,t,small){
  var q=sat(t/.72),k=out(q),j=h.j;
  place(g,h.x,h.y,0,1);g.globalAlpha*=1-ramp((q-.41)/.59);
  for(var i=0;i<(small?2:4);i++){
    var r=.4+j*.87+i*pi*.5,dx=cos(r)*(22+9*(i%2)),dy=sin(r)*21;
    var x=dx*k,y=dy*k-17*sin(q*pi)+15*q*q;
    stroke(g,x*q,y*q,x,y,6,7*(1-q),paint[j],shine[j]);
    place(g,x,y,r+4*q,.62*(1-.45*q)*out(q*6));vane(g,j);g.restore();
  }
  g.restore();
}
X.kind('snapFletch',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],small=M.compactCast(v);
  if(!a.end&&n%a.pieces===0)flight(g,v,a,n,small);
  if(!b)return;
  var age=v.gclk-b.at,t=v.calmN?.09:age;
  if(age>(a.end?.72:.23))return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];if(!visible(v,h.id))continue;
    if(t<.44)press(g,a,b,h,t,small);
    if(a.big&&a.end)burst(g,h,t,small);
  }
  if(t<.19)for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];if(!visible(v,h.id))continue;
    stroke(g,h.x-3*a.s,h.y-10,h.x-3*a.s,h.y+10,11*a.s,5*(1-t/.19),steel,ice);
  }
}});
X.kind('snapSpring',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.end,d=b?v.gclk-b.at:0,t=v.calmN?.13:d,small=M.compactCast(v);
  if(d>.63)return;
  if(!b){
    var k=v.calmN?.4:sat((v.gclk-a.at)/a.times[a.times.length-1]);
    for(var j=0;j<a.tiles.length;j++){
      var x=a.tiles[j][0]*16+8,y=a.tiles[j][1]*16+14;
      oval(g,x,y,7,2.5,ink);oval(g,x,y-1,6,2,paint[j]);oval(g,x,y-1,4*(1-k),1,ink);
    }
    return;
  }
  var u=out(t/.58);
  for(var i=0;i<b.push.length;i++){
    var h=b.push[i];if(!visible(v,h.id))continue;
    stroke(g,h.x+h.dx*u,h.y+h.dy*u,h.x+h.dx,h.y+h.dy,6,9*(1-u),iris,lilac);
  }
  if(small)return;
  for(i=0;i<b.hits.length;i++){
    h=b.hits[i];if(!visible(v,h.id))continue;
    for(var s=-1;s<=1;s+=2){
      var l=s*(8+u*(a.big?34:19));
      stroke(g,h.x,h.y+5,h.x+l,h.y+10-17*u,s*26,11*(1-u),plum,paint[h.j]);
      stroke(g,h.x,h.y+5,h.x+l*.76,h.y-26*u,s*9,7*(1-u),paint[h.j],shine[h.j]);
    }
  }
}});
// 발뒤꿈치의 제동판과 어깨의 깃표는 한쪽만 풀릴 수 있다.
function brake(g,a,w,v,front,name,pose,step){
  var s=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var k=v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),h=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t));
  place(g,-3+s-k,-1+1.2*s-h,.42*s-.65*k+.45*h,.76);
  poly(g,ink,[4,0,-1,-4,-8,-5,-5,-1,-9,1,-2,3]);
  poly(g,iris,[3,0,-1,-3,-7,-4,-3,-1,-6,1,-2,2]);
  poly(g,lilac,[3,0,-1,-3,-7,-4,-2,-1]);pin(g,0,0,.66,mint);g.restore();
}
function flag(g,a,w,v,front,name,pose,step){
  var s=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var k=v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),h=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t));
  place(g,-3,-6+k-h,.56-.19*s-.63*k+.47*h,.46);
  vane(g,a.tags[w.u.id]);pin(g,0,0,1,gold);g.restore();
}
M.solo.kate={floor:1,delay:.08,span:.87,
  scene:function(g,p){
    var a=p.snapfletch,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.gone||w.u.veil)return;
    // 활 양끝을 잇는 줄이 박자에 맞춰 튕긴다. 위아래 톱니는 반대 방향으로 돈다.
    var k=sat(p.pulse),x=-32-5*k,y=31-3*k;
    place(g,p.x-7*a.s,p.y-12,0,a.big?1:.85);g.scale(a.s,1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      box(g,ink,-3,0,6,6);
      poly(g,ink,[-3,4,3,4,1,15,-9,26,x+4,y+4,x-7,y+6,x-2,y-3,-13,18,-8,10]);
      poly(g,plum,[-2,5,2,5,-1,15,-10,25,x+3,y+3,x-4,y+4,x,y-2,-12,19,-7,11]);
      poly(g,iris,[1,6,-1,15,-10,25,x+1,y+3,-14,23,-5,15]);
      poly(g,a.big?sun:lilac,[1,6,-1,15,-10,25,x+1,y+3,-12,24,-3,15]);
      if(a.big){
        poly(g,ink,[-6,12,-8,22,-21,29,-28,22,-20,21,-23,14]);
        poly(g,gold,[-7,14,-10,22,-21,28,-26,23,-17,22,-21,16]);
        poly(g,sun,[-7,14,-11,21,-17,22,-21,16]);
      }
      stroke(g,-46+20*k,0,x,y,0,2,iris,white);
      pin(g,x,y,.97,a.big?gold:ice);g.restore();
    }
    pin(g,0,0,.85,iris);g.restore();
  },
  // 밀려난 어깨에 금핀을 꽂는다. 다시 걸린 표식에는 예전 깃이 돌아오지 않는다.
  draw:function(g,p,t,v){
    var a=p.snapfletch;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id],slot=w&&M.worn(v,w,'seam');
      if(!slot||slot.a!==a||!visible(v,h.id))continue;
      var q=ramp(t),k=sin(pi*t),s=w.u.face<0?-1:1;
      var x=h.x+(w.x*16+8-s*4-h.x)*q+(h.j-1.5)*14*k,y=h.y+(w.y*16+6-h.y)*q-39*k;
      stroke(g,x+s*9*k,y-20*k,x,y,-8,5*k,gold,sun);
      place(g,x,y,0,.47+.26*k);g.scale(s,1);g.rotate(.56-3*k);
      vane(g,h.j);pin(g,0,0,1,gold);g.restore();
    }
  }
};
})(DS);
