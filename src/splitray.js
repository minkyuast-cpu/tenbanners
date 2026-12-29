// 빛이 손끝에서 굴러 나와 세 번 꺾인다. 각성은 날을 세우고 마지막에 갈라진 빛을 다시 벼린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#261d34',bronze='#874327',amber='#fa8928',gold='#ffca39',glint='#fff48a',ivory='#fffef0',
    blue='#1d546c',aqua='#7cebdd';
function read(c,ev,i){
  var a=c.sunblade,e=ev[i],v=c.V,b=M.readFall(c,ev,i,a.big&&chip,heels);
  if(e.last&&a.mark.length)M.wearWhile(c,linked,edge);
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('holy');
    if(b.hits.length)c.shake(a.big?.4:.24).stop(a.big?.062:.035);
    if(!c.calm&&a.big)c.flash(glint,.08);
  }else if(e.t==='beat')c.sfx('zap').shake(b.hits.length?.1:0);
  if(!c.calm&&e.t==='beat')c.light((a.x-8)/16,(a.y-8)/16,e.last?45:26,gold,.65,.24);
}
// 마지막으로 표식을 단 상대가 사라지면 검의 반사광도 거둔다.
function linked(a,w,v){
  for(var i=0;i<a.mark.length;i++){
    var z=v.vu[a.mark[i]],r=z&&z.seam;
    if(r&&r.a===a&&!z.gone&&!z.u.dead&&r.keep(a,z))return true;
  }
  return false;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kizaru',big),{tier:big?5:4,guest:'kizaru',own:1,
    motion:big?'빛살을 검에 꿰어 세로로 내리찍기':'손끝에서 꺾인 햇살 구슬 세 줄기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.55).castPose(glint).sfx('holy');
      var pt=M.diamondCenter(c,c.tiles),pin=c.S.eff.find(function(e){return e.s==='mark';});
      var a=M.bindCast(c,'sunblade',read,{big:big,x:pt.x,y:pt.y,power:pin&&pin.p,
        side:pt.x===c.ux*16+8?c.u.face||1:pt.x<c.ux*16+8?-1:1,hitType:c.u.dtype||'phys',
        taps:[],times:M.beatTimes(c.S),slow:[],mark:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'rise',big?.35:.14,big?5:3);
      c.fx('splitray',{a:a,dur:c.e.dur+1.1});
    },cancel:M.cancelCast
  });
});
function prism(g){
  poly(g,bronze,[-5,-1,-2,-5,3,-4,5,0,2,4,-3,4]);
  poly(g,gold,[-4,-1,-2,-4,2,-3,4,0,1,3,-3,2]);
  poly(g,ivory,[-4,-1,-2,-4,2,-3,0,0,-2,1]);
  poly(g,amber,[0,0,4,0,1,3,-2,2]);
}
function blade(g,length,z){
  var h=length;
  g.save();g.scale(z,z);
  // 칼끝과 손잡이가 맞물리는 두 갈래. 한쪽 날만 하얗게 빛난다.
  poly(g,bronze,[-13,-2,2,-2,4,-8,8,-5,7,-4,h-9,-4,h,0,h-12,5,7,4,6,7,2,5,2,2,-13,2]);
  poly(g,amber,[4,-3,h-10,-3,h-3,0,h-12,4,6,3]);
  poly(g,glint,[5,-2,h-9,-3,h-2,0,h-10,1,13,1,8,3]);
  poly(g,ivory,[8,-3,h-10,-3,h,0,h-9,-1,11,0]);
  poly(g,ink,[-12,-1,4,-1,4,1,-12,1]);
  poly(g,gold,[1,-9,6,-6,4,-2,5,4,3,7,0,6,2,1]);
  poly(g,blue,[1,-3,5,-2,7,0,3,3,0,1]);poly(g,aqua,[1,-2,5,-1,2,1]);
  g.restore();
}
// 무릎 아래의 구슬은 발을 들면 뒤에 남고, 내려놓을 때 신발 끝으로 굴러온다.
function heels(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  for(var i=-1;i<=1;i+=2){
    var up=Math.max(0,i*k);
    place(g,i*3-1-2*up+hit+2*push,-.6-1.7*up+hit*i,i*.3+k*.7,.58);
    if(!v.calmN)stroke(g,0,0,-6-9*up-6*push,4*up,-3,3,bronze,gold);
    prism(g);g.restore();
  }
}
function chip(g,a,w,v,front,name,pose,step){
  var h=M.wrist(w.seam,name,v.calmN?'':pose);
  var k=v.calmN?0:step===1?1:step===2?-1:0;
  var push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,h.x+1+push,h.y+k,h.angle-.83+k*.36+hit-.4*push,h.z);
  poly(g,ink,[-4,-1,0,-3,5,0,0,3,-4,1]);
  poly(g,aqua,[-3,-1,0,-2,4,0,0,1]);poly(g,glint,[-2,1,5,0,0,2]);
  if(hit)stroke(g,-9,3,8,-5,1,4*hit,amber,ivory);
  g.restore();
}
function edge(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var push=l?sin(pi*sat(l.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var k=still?0:step===1?1:step===2?-1:0,angle=h.angle-.86+k*.28+.58*hit;
  if(push){
    var diff=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-angle;
    angle+=push*Math.atan2(sin(diff),cos(diff));
  }
  var z=still?1:ramp((v.gclk-a.end.at-.16)/.32);
  if(!z)return;
  place(g,h.x,h.y+k*.65,angle,z*h.z);
  if(push&&!M.compact(v))stroke(g,-4,-10,13+9*push,0,18*push,5*push,amber,glint);
  blade(g,25+14*push,.46);
  g.restore();
}
// 접점의 양쪽에 모서리를 남긴다. 명중하지 않은 칸에서는 꺾이지 않는다.
function beam(g,x,y,tx,ty,r){
  place(g,x,y,Math.atan2(ty-y,tx-x),1);
  var d=Math.hypot(tx-x,ty-y);
  poly(g,amber,[0,-r*.6,d,-r,d+r,0,d,r,0,r*.7]);
  poly(g,glint,[0,-r*.6,d,-r*.9,d+r,0,d,r*.7,0,r*.6]);
  poly(g,ivory,[0,-r*.34,d,-r*.65,d,r*.42,0,r*.31]);
  g.restore();
}
function bounce(g,a,v,x,y,b,still,small){
  var n=b.hits.length,i=a.taps.length,k=still?0:Math.floor((i-1)/(a.big?6:3))%3;
  var width=still?1.5:small?2:b===a.end?6:3.25;
  for(var j=0;j<n;j++){
    var z=v.vu[b.hits[(j+k)%n]];
    if(!z||z.gone||z.u.veil)continue;
    var tx=z.x*16+8,ty=z.y*16+7;
    beam(g,x,y,tx,ty,width);
    place(g,tx,ty,k*.68+j,!small&&j===n-1?1.22:.63);prism(g);g.restore();
    x=tx;y=ty;
  }
  if(n&&!small){
    var dy=k===0?-24:k===1?18:0;
    beam(g,x,y,x+a.side*102,y+dy,b===a.end?11:4);
  }
}
function breakLight(g,a,t,small){
  var q=out(t),r=q*(a.big?47:36);
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.09)/.91);
  for(var i=0;i<(small?4:8);i++){
    g.rotate(small?pi/2:pi/4);
    var d=r*(i%2?.59:1),h=3+7*(1-t);
    poly(g,i%2?amber:gold,[0,0,d*.52,-h,d+10,0,d*.76,h*.6]);
    poly(g,ivory,[0,0,d*.52,-h*.65,d+10,0,d*.76,h*.23]);
    if(!small){place(g,d+10+q*7,0,i+t*4,1-t*.68);prism(g);g.restore();}
  }
  g.restore();
}
X.kind('splitray',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),age=a.end?v.gclk-a.end.at:0;
  if(age>.61)return;
  var b=a.taps[a.taps.length-1],t=still?.38:sat((v.gclk-a.at)/a.times[a.times.length-1]);
  var x=w.x*16+8+6*a.side,y=w.y*16+6-(still?0:4*sin(t*pi));
  if(!a.end||age<.29){
    g.save();if(a.end&&!still)g.globalAlpha*=1-ramp(age/.29);
    if(b&&(!still||a.end))bounce(g,a,v,x,y,b,still,small);
    place(g,x,y,t*6,.78+.44*sin(t*pi));prism(g);g.restore();
    g.restore();
  }
  if(a.big&&age<.38){
    var lift=ramp(t/.71),fall=a.end?1:ramp((t-.82)/.18);
    var bx=x+(a.x-x)*lift,by=y+(a.y-y-76)*lift+34*fall,angle=pi/2-a.side*(1-lift)*2.26;
    place(g,bx,by,angle,.45+.68*lift);
    if(!still)g.globalAlpha*=1-ramp((age-.09)/.29);
    if(!small){
      var spread=sin(t*pi)*13;
      for(var s=-1;s<=1;s+=2)stroke(g,-9,s*spread,55,0,s*(spread+4),6,amber,glint);
    }
    blade(g,26+19*lift,1.14);g.restore();
  }
  if(a.end&&a.end.hits.length)breakLight(g,a,still?.46:age/.61,small);
}});
M.solo.kizaru={floor:0,delay:.05,span:.8,
  scene:function(g,p){
    var a=p.sunblade;if(!a||a.cut||a.end)return;
    place(g,p.x,p.y-8,p.h,.74);prism(g);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sunblade;if(!a||!a.end||!a.end.hits.length||M.compactCast(v))return;
    var w=M.visibleCaster(v,a);if(!w)return;
    var x=w.x*16+8+a.side*6,y=w.y*16+6;
    for(var s=-1;s<=1;s+=2){
      var q=ramp((t-(s>0?.11:0))/.89),h=sin(pi*q);
      place(g,a.x+(x-a.x)*q,a.y+(y-a.y)*q+s*h*27,s*t*4,.83-.37*q);
      g.globalAlpha*=1-ramp((t-.71)/.29);
      stroke(g,24*a.side,s*13,0,0,6*s,5,amber,glint);prism(g);g.restore();
    }
  }
};
})(DS);
