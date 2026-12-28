// 현무암 수비대. 셋이 동시에 내려치고, 각성하면 양 날개부터 두 줄로 들어와 가운데 방패가 마지막에 민다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#120f20',coal='#2b253c',basalt='#474556',slate='#777689',edge='#b8bdd1',chalk='#eee6d5';
var rust='#84362b',wax='#d43934',flame='#ff772a',brass='#db8a39',gold='#ffca60',lit='#fff39d',white='#fffef5';
// 낙하 예고가 가장자리에 걸리면 보이는 칸의 평균은 겨눈 칸과 다르다.
// 한 번에 끝까지 받은 경우를 위해 마름모가 잘리지 않은 반대쪽 끝에서도 중심을 찾는다.
function target(c){
  var sq=c.V.sim.sq;
  for(var i=0;i<sq.length;i++)if(sq[i].id===c.qid&&sq[i].c)return sq[i].c;
  var l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  for(i=0;i<c.tiles.length;i++){
    var p=c.tiles[i];
    l=Math.min(l,p[0]);r=Math.max(r,p[0]);t=Math.min(t,p[1]);b=Math.max(b,p[1]);
  }
  return c.tiles.length?[l===0?r-2:l+2,t===0?b-2:t+2]:[c.cx,c.cy];
}
function read(c,events,i){
  var a=c.keystone,v=c.V,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[],blocks:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||ids.indexOf(h.id)<0)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type==='magic'&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(!e.last)continue;
    // 피해를 흡수한 적도 발이 묶일 수 있다. 느려짐, 기운이 깎인 양, 밀린 거리는 각각 확인한다.
    if(h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',cuff);a.bound.push(h.id);
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain.push({id:h.id,v:-h.v});
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('shield');return;}
  if(!e.last){c.sfx(a.taps.length%2?'slash':'step').shake(.1);return;}
  c.boom('slam').shake(a.big?.36:.26).stop(.06);
  if(!c.calm)c.light(a.tx,a.ty,54,lit,.6,.4);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mcgonagall',big),{guest:'mcgonagall',own:1,tier:big?5:4,
    motion:big?'돌 기사 다섯이 번갈아 치고 방패로 밀기':'돌 기사 셋이 나란히 내려치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(gold).sfx('step');
      var aim=target(c),from=c.e.from||[c.ux,c.uy],dx=aim[0]-from[0],dy=aim[1]-from[1];
      var len=Math.hypot(dx,dy)||1,s=dx===0?(c.u.face<0?-1:1):dx<0?-1:1;
      var times=M.beatTimes(c.S).map(function(t){return t+c.e.fall;});
      var a=M.bindCast(c,'keystone',read,{big:big,source:c.v,s:s,tx:aim[0],ty:aim[1],x:aim[0]*16+8,y:aim[1]*16+8,
        dx:dx/len,dy:dy/len,times:times,first:times[0],taps:[],bound:[],drain:[],push:[]});
      M.windup(c,'rise',a.first,big?5:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('basaltTrack',{a:a,dur:c.e.dur+1.19});
        c.fx('basaltGuard',{a:a,dur:c.e.dur+.96});
      }
    },
    mark:function(c,e){c.keystone.first=e.dur;},
    cancel:M.cancelCast
  });
});
// 한 발은 땅을 끌고 반대편 발은 돌을 들어 올린다. 모서리의 빛을 남겨 작은 그림에서도 각각 보이게 한다.
function cuff(g,a,w,v,front,name,pose,step){
  var k=!v.calmN&&w.t<1?sin(pi*w.t):0,l=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var h=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,d=step===2?-1:1;
  for(var s=-1;s<=1;s+=2){
    place(g,s*(2.8+k*d*1.4)-l*1.6,-1.2-(d===s?k*2:0)+h*.8,s*(.14-.31*k*d)-.23*l,1);
    poly(g,ink,[-3.2,-1.7,2.4,-2,3.2,1.6,.6,2.1,-3,1.4]);
    poly(g,basalt,[-2.6,-1.1,2,-1.4,2.4,1.1,-2.3,.9]);
    poly(g,edge,[-2.6,-1.1,2,-1.4,1.5,-.5,-2.4,0]);
    poly(g,a.big?gold:chalk,[-1,-1,1,-1,0,1,-1,1]);
    g.restore();
  }
  if(k&&!M.compactCast(v))stroke(g,-4-6*k,0,-3,-.4,-1,1.35,slate,chalk);
}
// 양발의 발끝이 땅에 붙은 동안에는 몸만 앞으로 간다.
function leg(g,side,phase,move,brace,small){
  var f=(phase+(side>0?.5:0))%1,k=f<.5?ramp(f*2):2-f*2;
  var x=side*(4.2+brace*1.3)+(k-.5)*6*move,y=f<.5?-4*sin(f*2*pi)*move:0;
  place(g,x,y,-.08*side*brace,1);
  poly(g,ink,[-4,-14,4,-13,3,-6,6,-3,6,1,-5,1,-5,-5,-3,-7]);
  poly(g,basalt,[-2,-13,3,-11,2,-5,-3,-4]);
  poly(g,slate,[-4,-3,1,-5,5,-2,4,-1,-4,-1]);
  poly(g,edge,[-4,-3,1,-5,4,-3,1,-3,-3,-2]);
  if(!small)poly(g,edge,[-3,-10,3,-9,0,-7,-3,-8]);
  g.restore();
}
// 검 끝이 가장 밝은 돌이다. 칼등에 두 군데 깨진 홈을 내서 회전할 때도 날의 앞뒤가 보인다.
function sword(g,hot,small){
  poly(g,ink,[-9,-2,4,-2,3,-7,6,-7,9,-4,30,-5,37,0,29,5,17,4,15,2,13,4,9,4,6,7,3,7,4,2,-9,2]);
  poly(g,slate,[6,-3,28,-3,34,0,28,3,16,2,15,1,13,2,6,2]);
  poly(g,hot?gold:edge,[7,-3,28,-4,34,0,14,0]);
  poly(g,hot?white:chalk,[7,-3,28,-4,34,0,28,-2]);
  poly(g,hot?lit:edge,[8,1,27,1,34,0,28,3,16,2,15,1,13,3]);
  poly(g,brass,[4,-6,6,-5,8,0,6,5,4,6,5,0]);
  if(!small){
    poly(g,coal,[21,-4,24,-4,22,-2,26,0,20,-2]);
    poly(g,lit,[4,-6,6,-5,6,1,5,0]);
    poly(g,edge,[-9,-1,-3,-1,-5,1,-9,1]);
  }
  poly(g,ink,[-5,-4,1,-5,4,-3,3,3,-3,4,-5,2]);
  poly(g,slate,[-4,-3,1,-4,2,-2,1,2,-3,2]);
  poly(g,chalk,[-4,-3,1,-4,2,-2,-3,-1]);
}
function shield(g,lead,hot,small){
  poly(g,ink,[-10,-9,-5,-10,0,-14,10,-10,11,-4,8,-1,11,1,10,8,2,15,-6,12,-10,5]);
  poly(g,slate,[-8,-8,-4,-8,0,-12,9,-9,9,-4,6,-1,9,2,8,7,2,13,-5,10,-8,5]);
  poly(g,lead?gold:edge,[-8,-8,-4,-8,0,-12,9,-9,7,-6,2,-7,-6,-4,-6,4,-8,5]);
  poly(g,coal,[-6,-6,-2,-7,1,-9,7,-7,7,-4,5,-1,8,3,6,7,2,11,-3,9,-6,4]);
  poly(g,basalt,[-6,-6,1,-9,1,10,-4,7,-6,4]);
  poly(g,hot?flame:lead?brass:slate,[-4,-3,1,-7,6,-4,5,-2,3,-1,2,7,0,9,-1,2,-4,0]);
  poly(g,hot?white:lead?lit:edge,[-4,-3,1,-7,6,-4,1,-4,0,5,-1,-2,-4,0]);
  if(!small){
    poly(g,ink,[-9,-4,-4,-3,-5,-1,-2,3,-7,0,-6,-2,-9,-2]);
    poly(g,chalk,[-8,-8,-4,-8,0,-12,4,-10,0,-10,-3,-7]);
    poly(g,edge,[7,3,8,6,2,12,4,8]);
  }
}
function helm(g,lead,hot,small){
  if(lead){
    poly(g,ink,[-8,-2,-13,-15,-6,-10,-5,-15,1,-10,8,-14,6,-3]);
    poly(g,brass,[-7,-4,-10,-11,-5,-8,-4,-12,1,-8,6,-11,4,-5]);
    poly(g,gold,[-4,-12,1,-8,6,-11,4,-7,0,-5]);
  }
  poly(g,ink,[-9,-3,-5,-8,4,-9,9,-4,10,2,7,7,0,10,-8,6]);
  poly(g,slate,[-7,-3,-4,-7,4,-7,8,-4,8,1,5,6,0,8,-6,5]);
  poly(g,edge,[-7,-3,-4,-7,4,-7,8,-4,0,-4,-2,-2]);
  poly(g,ink,[-4,-1,9,-3,8,3,4,4,3,7,0,3,-4,2]);
  poly(g,hot?white:gold,[-2,0,8,-2,7,0,2,2]);
  poly(g,lead?gold:chalk,[1,-6,4,-7,6,-4,4,4,2,-2,-3,-1,-2,-3]);
  poly(g,coal,[-7,-2,-4,-1,-3,2,0,6,-6,4]);
  if(!small)poly(g,chalk,[-6,-3,-4,-6,1,-7,-3,-5]);
}
// 몸을 돌릴 때 칼을 쥔 팔은 앞으로, 반대편 방패는 안으로 당긴다. 가운데 기사는 칼을 걷고 방패부터 내민다.
function guard(g,phase,move,brace,ready,cut,hot,lead,small){
  var bob=Math.abs(sin(phase*2*pi))*move*1.8,press=lead?cut:0;
  leg(g,-1,phase,move,brace,small);leg(g,1,phase,move,brace,small);
  place(g,0,brace*2.5-bob,.13*cut-.055*ready,1);
  if(lead){
    var flap=sin(phase*2*pi)*move*3;
    poly(g,ink,[-6,-28,-15,-26,-22-flap,-17,-17,-18,-23,-6,-15,-10,-17,-4,-6,-7]);
    poly(g,rust,[-6,-26,-14,-24,-18-flap,-19,-14,-21,-20,-9,-13,-13,-14,-6,-5,-8]);
    poly(g,wax,[-6,-26,-14,-24,-18-flap,-19,-13,-21,-11,-12]);
    poly(g,brass,[-13,-17,-20,-9,-13,-13,-15,-13]);
  }
  poly(g,ink,[-11,-24,-6,-28,6,-27,11,-22,7,-14,9,-8,1,-6,-9,-8,-7,-16]);
  poly(g,basalt,[-9,-22,-5,-26,5,-25,8,-21,5,-15,1,-13,-6,-16]);
  poly(g,slate,[-8,-22,-5,-25,5,-25,7,-21,1,-18]);
  poly(g,edge,[-7,-22,1,-24,6,-22,1,-21,-1,-19]);
  poly(g,lead?brass:slate,[-6,-14,2,-12,6,-14,7,-9,1,-8,-7,-9]);
  poly(g,ink,[-5,-14,-3,-10,-4,-8,-7,-10]);
  place(g,2+cut,-30+brace,.1*ready+.15*cut,1);
  helm(g,lead,hot,small);g.restore();
  var reach=lead?2:13,px=-11+reach*cut-2*ready,py=-20-4*ready+cut*4;
  var r=lead?-1.94+.52*ready-.42*cut:-1.97+.32*move*cos(phase*2*pi)+.81*ready+1.58*cut;
  if(hot&&!small&&!lead){
    stroke(g,px+6,py-30,px+30,py+11,-17,10,brass,lit);
    stroke(g,px+8,py-33,px+35,py+11,-20,3,gold,white);
  }
  stroke(g,-7,-23,px-3,py,3,10,ink,basalt);
  poly(g,ink,[-13,-24,-9,-28,-3,-26,-3,-20,-10,-17,-14,-20]);
  poly(g,slate,[-12,-23,-9,-26,-5,-25,-5,-22,-10,-19,-12,-21]);
  poly(g,edge,[-12,-23,-9,-26,-5,-25,-8,-24,-11,-21]);
  place(g,px,py,r,lead?.81:1);sword(g,hot,small);g.restore();
  place(g,8+press*7,-17+press,.09-.4*ready+.28*cut,lead?1.06+.24*press:.89-.21*cut);
  shield(g,lead,hot,small);g.restore();g.restore();
}
// 고정된 앞줄을 기준으로 규모만 줄인다. 먼저 걷던 기사가 자리를 비우기 전에 뒤쪽 칼이 나오지 않도록 박자로 나눈다.
var line=[[-31,-12,.68,0],[-20,14,.85,0],[-31,39,.68,0]];
var wedge=[[-3,-17,.58,0],[-33,-13,.65,2],[-20,13,.88,3],[-33,40,.65,2],[-3,43,.6,1]];
function formation(g,a,v,d){
  var small=M.compactCast(v),still=v.calmN,t=v.gclk-a.at,men=a.big?wedge:line;
  var z=Math.min(1,v.W/v.k/146,v.H/v.k/116)*(small?.78:1);
  for(var j=0;j<men.length;j++){
    var m=men[j],lead=a.big&&j===2,k=m[3],b=a.taps[k];
    var dt=b?v.gclk-b.at:0,plan=a.times[k],gap=.023*(j%3);
    var q=still?1:ramp((t-gap)/(a.first-gap-.05)),phase=q*2.5+(j%2)*.5;
    var move=still?0:sat((1-q)*8),brace=still?0:sin(pi*sat(dt/.25));
    var ready=still?0:ramp((t-plan+.24)/.16)*(1-ramp(dt/.29));
    var cut=still?(b?.94:0):(.41*ramp((t-plan+.08)/.08)+(b?.59*out(dt/.09):0))*(1-ramp((dt-.12)/.21));
    var hot=b&&dt<.19&&(b.hits.length||b.blocks.length),travel=32*(1-q);
    var step=lead?8*cut:5*cut,retire=still?0:ramp((d-.26-.035*(j%3))/.42);
    var x=m[0]*a.s+(step-travel)*a.dx,y=m[1]+(step-travel)*a.dy*.48;
    var px=a.x+x*z,py=a.y+y*z;
    place(g,px,py,0,z*m[2]);
    g.scale(a.s,1);
    g.globalAlpha*=(still?1:out((t-gap+.035)/.23))*(1-retire);
    oval(g,0,0,14,3,'#160e22aa');
    if(move&&!small)stroke(g,-15-move*7,-2,-1,-1,-1,3,basalt,edge);
    g.translate(0,retire*8);
    guard(g,phase,move,brace,ready,cut,hot,lead,small);
    g.restore();
  }
}
function chip(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-5,-2,-1,-6,4,-4,6,1,1,5,-4,3]);
  poly(g,hot?rust:basalt,[-4,-1,-1,-5,3,-3,5,1,1,4,-3,2]);
  poly(g,hot?gold:edge,[-4,-1,-1,-5,3,-3,1,0]);
  poly(g,hot?lit:chalk,[-4,-1,-1,-5,2,-3,-1,-3]);
  g.restore();
}
function impact(g,v,h,t,j,last,blocked){
  var w=v.vu[h.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))return;
  var q=out(t),s=j%2?-1:1,small=M.compactCast(v);
  place(g,h.x,h.y,0,(1-ramp((t-.41)/.59))*(last?.81:.53));g.scale(s,1);
  stroke(g,-11,-13,10,11,blocked?13:-2,blocked?7:10,blocked?slate:flame,white);
  if(!small)stroke(g,-10,9,10,-10,-4,6,blocked?edge:gold,white);
  if(last&&!small){
    chip(g,11*q,4*q-11*sin(pi*t),3*t,.8,false);
    chip(g,-13*q,-16*sin(pi*t),-3*t,.62,!blocked);
  }
  g.restore();
}
function fissure(g,x,y,angle,len){
  place(g,x,y,angle,1);g.scale(len/33,1);
  poly(g,ink,[0,-3,10,-4,14,-1,21,-4,24,-3,33,-6,23,1,21,-1,12,4,8,1,1,4]);
  poly(g,flame,[0,0,9,-3,13,1,21,-3,24,-1,32,-5,24,0,21,-1,12,3,9,0]);
  poly(g,lit,[0,0,9,-3,13,1,21,-3,13,2,9,-1]);
  g.restore();
}
// 사방의 돌 틈은 실제로 맞은 순간부터 벌린다. 밀린 자국은 그 적의 마지막 칸까지만 이어진다.
X.kind('basaltTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.taps[a.taps.length-1];if(!b)return;
  var small=M.compactCast(v),age=v.gclk-b.at,d=a.end?age:0;if(d>=1.03)return;
  var q=v.calmN?1:out(age/.34);
  g.save();g.globalAlpha*=1-ramp((d-.3)/.73);
  if(a.end&&b.hits.length){
    var n=small?4:7;
    for(var i=0;i<n;i++)fissure(g,a.x,a.y+3,i*2*pi/n+.24,(a.big?38:31)*q);
  }
  for(var k=0;k<a.push.length;k++){
    var h=a.push[k],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var x=h.x+q*h.dx,y=h.y+q*h.dy;
    stroke(g,h.x,h.y,x,y,0,5,coal,slate);
    stroke(g,h.x,h.y+1,x,y+1,0,2,brass,gold);
    if(!small)stroke(g,h.x+2,h.y+3,x+2,y+3,0,1.6,ink,edge);
    if(!small)chip(g,x,y-1,q,.74,false);
  }
  g.restore();
}});
X.kind('basaltGuard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.taps[a.taps.length-1],d=a.end?v.gclk-a.end.at:0;
  if(d<.78)formation(g,a,v,d);
  if(!b)return;
  var age=v.gclk-b.at,life=a.end?.41:.14;if(age>=life)return;
  var t=v.calmN?.5:age/life,j=a.taps.length;
  for(var i=0;i<b.hits.length;i++)impact(g,v,b.hits[i],t,j+i,a.end,false);
  for(i=0;i<b.blocks.length;i++)impact(g,v,b.blocks[i],t,j+i,a.end,true);
}});
// 깎인 기운만큼 날아오른 불씨가 검게 식는다. 발목의 돌은 느려짐이 실제로 남은 동안만 따라간다.
M.solo.mcgonagall={floor:0,delay:.11,span:.81,
  scene:function(g,p){
    var a=p.keystone,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var q=ramp(p.t/a.first),glow=sin(pi*q);
    if(glow>.01){
      var x0=p.x+a.s*7,y0=p.y-5-5*q;
      stroke(g,x0-7*glow,y0,x0+7*glow,y0,0,4*glow,gold,white);
      stroke(g,x0,y0-9*glow,x0,y0+8*glow,0,4*glow,gold,white);
    }
    for(var i=0;i<3;i++){
      var x=a.x-(22+11*i)*(1-q)*a.dx,y=a.y-(22+11*i)*(1-q)*a.dy*.48;
      stroke(g,x-4*a.s,y-20+i*21,x+14*a.s,y-20+i*21,0,3,brass,lit);
    }
  },
  draw:function(g,p,t,v){
    var a=p.keystone;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.drain.length;i++){
      var h=a.drain[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
      var x=w.x*16+8,y=w.y*16+13;
      for(var j=0;j<Math.ceil(h.v/10);j++){
        var u=sat((t-j*.09)/.79),k=sin(pi*u);
        if(k<.01)continue;
        chip(g,x+a.s*(j-1)*(5+7*u),y-(22+j*5)*k,5*u+j,k*.81,u<.58);
      }
    }
  }
};
})(DS);
