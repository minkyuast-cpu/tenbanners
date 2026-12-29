// 등불에서 튀어나온 불새. 두 번 내려치는 동안 땅을 감싸고, 각성하면 다섯 번 날개를 펼친다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#2e1026',wine='#891032',red='#df261c',flame='#ff671b',gold='#ffc23a',hot='#fff3a0',white='#fffde5';
function read(c,ev,i){
  var a=c.wickowl,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,cuff,null,'magic');
  if(!b)return;
  b.loss=[];
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
      if(h.t==='gauge'&&h.by===a.id&&h.v<0&&!w.u.veil)b.loss.push({id:h.id,x:w.x*16+8,y:w.y*16+6,n:-h.v});
      if(h.t==='status'&&h.s==='slow'&&w.snare&&w.snare.a===a){
        w.snare.full=w.u.st.slow.t;a.slow.push(h.id);
      }
    }
    M.wearLinked(c,a.slow,'snare',wand);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx('fire').shake(a.big?.09:.21);return;}
  c.boom('fireRoar').shake(a.big?.44:.29).stop(a.big?.083:.056);
  if(!c.calm&&!M.compactCast(v))c.light(a.x/16-.5,a.y/16-1,52,gold,.85,.53).flash(hot,a.big?.095:.05);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dumbledore',big),{guest:'dumbledore',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'불새가 날개를 다섯 번 펴고 솟아오르기':'지팡이에서 불새를 날려 두 번 불붙이기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.5).castPose(gold).sfx('swoosh');
      var a=M.bindVolley(c,'wickowl',big,read),pt=M.diamondCenter(c,c.tiles);
      a.x=pt.x;a.y=pt.y;a.slow=[];a.strength=c.u._wiS===c.id&&c.u._wiK||1;
      a.times=a.times.map(function(t){return t+c.e.fall;});
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,big?'rise':'back',big?c.e.dur:a.times[0],big?4:3);
      a.pose=c.windup;
      for(var j=0;j<2;j++)c.fx('wickowl',{L:j,a:a,dur:c.e.dur+.89});
    }
  });
});
function quill(g,k){
  poly(g,ink,[-1,0,4,-4,10,-3,18,-6,15,-1,9,3,6,1,6,3,2,3]);
  poly(g,k?gold:red,[1,0,5,-3,8,-2,16,-5,14,-1,9,2,4,0]);
  poly(g,k?white:hot,[0,0,7,-1,14,-3,8,0]);
}
function cuff(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  g.globalAlpha*=ramp(w.u.st.slow.t*5/w.snare.full);
  stroke(g,-5,-1,5,-1,2+walk,3,ink,gold);
  place(g,-1-walk,1-hit,.19*walk+.79*hit-.24*push,.68+.21*push);
  g.scale(-1,1);quill(g,a.big);g.restore();
}
// 등잔 속의 불씨는 지팡이와 함께 기울고, 불꽃 끝만 곧게 선다.
function lamp(g,k){
  poly(g,ink,[-6,0,-7,-7,-4,-5,0,-15,4,-5,7,-7,6,0,0,5]);
  poly(g,gold,[-5,0,-6,-5,-3,-3,0,-12,3,-3,6,-5,5,0,0,3]);
  poly(g,red,[-4,-1,0,-8,4,-1,0,2]);
  place(g,0,-1,0,k);
  poly(g,flame,[-4,0,-6,-9,-3,-6,0,-18,1,-9,5,-13,4,-3,0,1]);
  poly(g,hot,[-3,-1,0,-11,0,-6,2,-7,3,-2,0,1]);
  oval(g,0,-2,1.6,2.6,white);g.restore();
}
function staff(g,angle,k,big){
  place(g,0,0,angle,1);
  poly(g,ink,[-8,-2,13,-2,17,-4,17,4,13,2,-8,2]);
  poly(g,big?hot:gold,[-7,-1,14,-1,16,-3,16,2,13,1,-7,1]);
  place(g,16,0,-angle,1);lamp(g,k);g.restore();g.restore();
}
function wand(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var f=!v.calmN&&w.lunge?sat(w.lunge.t):0,push=sin(pi*f),hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var aim=f?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,h.x+push*2-hit,h.y-.65*walk+hit,0,.54*h.z);
  staff(g,(-1+h.angle+.18*walk)*(1-push)+push*aim-.65*hit,.5+push*.86,a.big);
  g.restore();
}
// 옆에서 본 불새의 세 꼬리와 굽은 부리. 몸이 꺾인 뒤 꼬리깃부터 늦게 따라온다.
function flight(g,fl,t,small){
  var i;
  for(i=-1;i<=1;i++){
    var x=-51+Math.abs(i)*7,y=9*i+4*sin(t*12+i);
    stroke(g,-9,0,x,y,6*i-fl*6,4,red,gold);
    place(g,x+2,y,.18*i+.2*fl,.7);g.scale(-1,1);quill(g,!i);g.restore();
  }
  place(g,3,-3,.19,1);g.scale(-.76,1);wing(g,fl*.75,small,true);g.restore();
  poly(g,ink,[18,-1,1,5,-19,1,-9,-6,10,-8,11,-13,16,-11,21,-6]);
  poly(g,red,[18,-2,1,4,-16,1,-7,-5,13,-7,13,-11,17,-9,20,-5]);
  poly(g,gold,[18,-1,6,3,-11,1,7,0,12,-3]);
  poly(g,gold,[13,-8,5,-16,11,-13,10,-17,18,-10]);
  oval(g,15,-7,4.9,4.8,red);oval(g,16,-8,1.5,1.3,ink);
  poly(g,hot,[18,-8,24,-7,24,-2,21,-5,18,-4]);
  place(g,2,-2,0,1);g.scale(-1,1);wing(g,fl,small,false);g.restore();
}
// 어깨와 날개 끝이 다른 각도로 접히고, 바깥 깃일수록 멀리 뻗는다.
function wing(g,fl,small,far){
  place(g,0,0,-.68*fl,1);
  var dy=-6*fl;
  poly(g,ink,[0,2,3,-7,14,-11,30,-10+dy,38,-14+dy,32,0+dy,21,6,8,7]);
  poly(g,far?wine:red,[1,1,5,-6,14,-10,30,-9+dy,36,-12+dy,29,dy,20,5,9,6]);
  poly(g,gold,[0,0,5,-7,15,-11,35,-11+dy,16,-8,7,-4]);
  for(var i=small?1:0;i<5;i++){
    place(g,9+2*i,4-2*i,-.48*fl+.49-.14*i,1);
    g.scale(1+.095*i,.96);quill(g,i===4);g.restore();
  }
  poly(g,far?wine:flame,[0,1,5,-6,14,-8,22,-6,16,-4,20,-2,12,-2,15,1,9,1,12,4,6,4]);
  poly(g,hot,[0,0,6,-6,15,-8,8,-4,11,-4,6,-1]);g.restore();
}
function crown(g,f,k,small){
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-1,0,1);g.scale(s,1);
    wing(g,f,small,false);g.restore();
  }
  place(g,0,0,0,1.14);lamp(g,.67+k*.42);g.restore();
  poly(g,ink,[-7,1,0,3,7,1,4,8,0,14,-4,8]);
  poly(g,gold,[-5,3,0,5,5,3,0,12]);poly(g,red,[-3,5,3,5,0,10]);
}
//  각 발밑의 불씨는 예고한 칸에만 둔다. 밀려난 방향은 실제로 비어 있던 거리만 밝힌다.
function ground(g,a,b,t,age,k,small){
  var f=a.end?ramp(age/.81):0,q=b?1:out(t/a.times[0]),n=small?8:14;
  g.save();g.globalAlpha*=1-f;
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i],x=z[0]*16+8,y=z[1]*16+12;
    oval(g,x,y,3+q*3,1.3+2*k,ink);
    poly(g,b?flame:gold,[x-5,y,x,y-2-4*k,x+5,y,x,y+1]);
  }
  var r=b?31+6*k:8+23*q;
  place(g,a.x,a.y+6,0,1);
  g.lineWidth=2;g.strokeStyle=b?flame:gold;g.beginPath();g.ellipse(0,0,r,r*.57,0,0,pi*2);g.stroke();
  for(i=0;i<n;i++){
    var d=i*2*pi/n+t*1.9,h=(6+3*sin(t*20+i*4)+11*k)*q;
    place(g,r*cos(d),r*.57*sin(d),.28*sin(d),1);
    poly(g,red,[-5,1,-6,-h*.72,-3,-h*.46,2,-h,5,-h*.3,3,1]);
    poly(g,gold,[-3,0,-3,-h*.38,0,-h*.22,2,-h*.8,3,0]);g.restore();
  }
  g.restore();
  if(a.end&&age<.5)for(i=0;i<b.push.length;i++){
    var u=b.push[i],l=out(age/.21);
    stroke(g,u.x,u.y,u.x+u.dx*l,u.y+u.dy*l,3,7*(1-age*2),red,hot);
  }
  g.restore();
}
function strike(g,b,k,age,big,small){
  for(var i=0;i<b.hits.length&&k>0;i++){
    var h=b.hits[i],s=i%2?1:-1;
    place(g,h.x,h.y,-.31*s,(big?1.15:.88)*k);
    poly(g,red,[-17,-6,-7,-4,-6,-19,1,-12,7,-26,7,-8,15,-12,7,4,-2,10,-10,3]);
    poly(g,gold,[-11,-4,-4,-1,-3,-13,1,-4,4,-19,5,-2,10,-6,3,6,-4,6]);
    poly(g,white,[-5,2,-1,-1,1,-10,2,0,7,-1,1,5]);g.restore();
  }
  for(i=0;i<b.blocks.length&&age<.17;i++){
    var p=b.blocks[i];stroke(g,p.x-7,p.y-8,p.x-7,p.y+9,-7,5,wine,hot);
  }
  var f=sat(age/.54);
  if(!small&&f<1)for(i=0;i<b.loss.length;i++){
    var m=b.loss[i],n=Math.ceil(m.n/10);
    for(var j=0;j<n;j++){
      var x=m.x+(j-(n-1)*.5)*14*out(f),y=m.y+20*f-(j%2?18:13)*sin(pi*f);
      place(g,x,y,pi*.53+f*1.8,(1-f*f)*(.24+.27*sat(m.n/10-j)));quill(g,true);g.restore();
    }
  }
}
X.kind('wickowl',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.37:v.gclk-a.at,n=a.taps.length,b=a.taps[n-1];
  var age=b?(still?.066:v.gclk-b.at):0,k=b?1-ramp(age/(a.end?.38:a.big?.18:.29)):0;
  if(!p.L){ground(g,a,b,t,age,k,small);return;}
  var s=a.s,q=b?1:sat(t/a.times[0]),away=a.end&&!still?sat(age/.62):0;
  var pose=w.skp===a.pose&&a.pose,hx=w.x*16+8+(pose?pose.ox:0)+s*7,hy=w.y*16+4+(pose?pose.oy:0);
  if(!a.end&&(a.big||!b)){
    place(g,hx,hy,0,.93);g.scale(s,1);
    staff(g,-1.32+q*(a.big?.51:.92)+.24*k,(.63+.27*q+.26*k)*a.strength,a.big);
    g.restore();
  }
  var roof=v.cam.y+31,y=Math.max(roof,a.y-40),x=a.x;
  if(a.big){
    y+=13*k+7*(1-q)-45*away*away;
    var phase=still?.39:a.end?away:n?sat(age/(a.times[n]-a.times[n-1])):q;
    var fl=still?.32:a.end?-.35+sin(pi*phase):.12-.53*cos(pi*2*phase);
    place(g,x,y,0,(.18+.97*out(q))*(1+away*.18));
    g.globalAlpha*=1-ramp((away-.42)/.58);
    crown(g,fl,k,small);g.restore();
  }else{
    var u=ramp(q);
    x=hx+(a.x-hx)*u+s*(10-17*u+24*away);
    y=hy+(y-hy)*u-11-6*sin(pi*q)+17*k+13*u-32*away*away;
    place(g,x,y,s*(.28-.77*(1-q)-.87*away),.25+.69*out(q));
    g.scale(s,1);g.globalAlpha*=1-ramp((away-.32)/.68);
    flight(g,still?.46:.66*sin(t*12)-.35*k,t,small);g.restore();
  }
  if(b&&!still)strike(g,b,k,age,a.big,small);
}});
M.solo.dumbledore={floor:1,delay:.02,span:.76,
  scene:function(g,p){
    var a=p.wickowl,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.u.veil||w.gone||a.end)return;
    for(var i=0;i<a.times.length-a.taps.length;i++){
      place(g,p.x+(i-2)*5,p.y+7,pi*.5,.29);quill(g,i===0);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.wickowl;if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 불길이 걷힌 자리에 꼬리깃이 한 장씩 내려앉는다.
    for(var i=0;i<10;i++){
      var q=sat(1.4*t-.04*i),r=pi*i/5+q*.64;
      var x=a.x+cos(r)*(10+24*out(q)),y=a.y+sin(r)*23-22+31*q;
      place(g,x,y,r+1.2+q*1.3,.95*(1-q*q));quill(g,i%3===0);g.restore();
    }
  }
};
})(DS);
