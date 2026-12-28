// 엄호 사격. 격발 전에는 조리개를 좁히고 실제 맞은 순간에만 불길과 탄피를 그린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,spark=D.stellar.brush.spark,pi=Math.PI;
var ink='#13132c',gun='#3b4865',steel='#90b9d5',brass='#ba6035',gold='#ffbd55',white='#ffffd7';
var blue='#1568c9',ice='#70fff7',red='#f1334d';
function resolve(c,ev,i){
  var a=c.sight,e=ev[i],id=e.ids&&e.ids[0],w=c.V.vu[id];
  a.end=c.V.gclk;
  if(!w||w.gone||w.u.veil)return;
  a.target=id;a.tx=w.x*16+8;a.ty=w.y*16+8;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')a.hits++;
    if(a.big&&h.t==='status'&&h.s==='mark')a.mark=w.u.st.mark;
  }
  // 곁에 아군이 있어 덧붙은 피해는 같은 탄착점의 갈라진 흔적으로 남긴다.
  if(a.hits)c.boom('boom').shake(a.big?.22:.12).stop(a.big?.055:.03);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('riza',big),{guest:'riza',tier:big?5:4,own:1,
    motion:big?'조리개를 조여 쏜 뒤 표식에 두 날개 접기':'바로 쏘고 탄피 튕기기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(big?ice:gold).dim(big?.57:.22);
      var a=M.bindCast(c,'sight',resolve,{big:big,x:c.ux*16+8,y:c.uy*16+8,wind:c.e.dur,hits:0,
        tx:c.cx*16+8,ty:c.cy*16+8,target:M.castTarget(c)});
      if(c.on||c.vis(c.cx,c.cy))c.fx('shutterSight',{a:a,dur:a.wind+.72});
    },cancel:M.cancelCast
  });
});
// 두 장의 덮개 사이로 빛이 모이는 작은 렌즈. 나무 개머리판과 잠금쇠는 반동이 다르다.
function barrel(g,big,k,lean){
  poly(g,ink,[-20,-2,-3,-5,5,-3,15,-3,15,3,4,4,2,9,-2,8,-1,4,-7,4,-19,8]);
  poly(g,brass,[-18,0,-6,-2,-6,2,-18,6]);
  poly(g,gold,[-18,0,-7,-2,-7,0,-18,2]);
  poly(g,gun,[-6,-3,5,-2,5,2,-6,3]);poly(g,steel,[2,-2,14,-2,14,0,2,1]);
  poly(g,ink,[12,-4,16,-4,16,4,12,4]);poly(g,big?ice:gold,[13,-3,15,-3,15,3,13,3]);
  g.translate(-4*k,0);
  oval(g,-3,0,2,2,gold);oval(g,-3,0,1,1,ink);
  if(!big)return;
  poly(g,ink,[-10,-10,4,-10,10,-13,10,-3,-10,-4]);
  poly(g,steel,[-8,-9,6,-9,6,-6,-8,-6]);
  oval(g,7,-8,3,4,blue);oval(g,8,-8,1.5,3,ice);
  if(!lean)stroke(g,-6,-8,6,-8,-2,1.2,blue,white);
}
function iris(g,x,y,focus,calm,lean){
  var r=23-12*focus;
  place(g,x,y,calm?0:(1-focus)*.78,1);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    if(!lean){
      g.beginPath();g.arc(0,0,r+4,.18,1.34);g.strokeStyle=ice;g.lineWidth=1;g.stroke();
      stroke(g,r+4,3,r+1,10,-1,2,blue,white);
    }
    poly(g,ink,[r+7,-4,r+7,4,r-4,0]);poly(g,ice,[r+6,-2,r+6,2,r-2,0]);
  }
  g.restore();
}
X.kind('shutterSight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var lean=M.compact(v),still=v.calmN,age=v.gclk-a.at,land=a.end!=null,dt=land?(still?.09:v.gclk-a.end):0;
  var w=v.vu[a.target],x=a.tx,y=a.ty,hot=a.big?ice:gold;
  if(!land&&w&&!w.gone&&!w.u.veil){x=w.x*16+8;y=w.y*16+8;}
  var dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),face=dx>=0?1:-1;
  var zoom=Math.min(lean?.62:.87,d/56),kick=land&&!still?1-ramp(dt/.25):0;
  g.save();g.globalAlpha*=1-ramp((dt-.24)/.39);
  if(a.big&&!land)iris(g,x,y,still?1:ramp(age/a.wind),still,lean);
  place(g,a.x,a.y,angle,1);
  // 조준경은 총열 위쪽에 남는다. 가까운 적에게는 총구를 줄여 눈금을 남긴다.
  place(g,9+13*zoom-kick*4,0,-kick*.15*face,zoom);g.scale(1,face);
  barrel(g,a.big,kick,lean);g.restore();
  if(!land&&a.big){
    g.globalAlpha*=.6;
    stroke(g,9+26*zoom,0,d-6,0,0,.9,blue,ice);
  }else if(land&&a.hits){
    if(dt<.24){
      var k=1-out(dt/.24),m=9+27*zoom-kick*4;
      stroke(g,m,0,d+6,0,0,1+5*k,a.big?blue:brass,hot);
      spark(g,m,0,3+6*k,white,1);
      for(var s=-1;s<=1;s+=2){
        stroke(g,d-4,0,d+8*k,s*(a.hits>1?15:7),s*2,1+3*k,red,white);
        if(a.hits>1)stroke(g,d-15,s*11,d,0,-s*5,3,brass,gold);
      }
    }
    if(!lean){
      var t=out(dt/.6),h=dt/.6;
      place(g,10+7*zoom-t*20,face*(h*h*52-h*44-3),h*7,1);
      poly(g,ink,[-5,-2,5,-2,5,2,-5,2]);poly(g,brass,[-4,-1,4,-1,4,1,-4,1]);
      stroke(g,-4,-1,4,-1,0,1,gold,white);oval(g,-4,0,1,2,gold);g.restore();
    }
  }
  g.restore();g.restore();
}});
M.solo.riza={floor:0,delay:.02,span:.81,
  scene:function(g,p){
    var a=p.sight;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.x-7,a.y+9,a.x+7,a.y+9,5,2,blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.sight;if(!a||a.cut||!a.mark)return;
    var w=v.vu[a.target];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==a.mark||a.mark.t<=0)return;
    var x=w.x*16+8,y=w.y*16+10,q=ramp(t/.68);
    for(var s=-1;s<=1;s+=2){
      place(g,x,y,0,1);g.scale(s,1);
      place(g,8,-1,(1-q)*-.84,1-.35*q);
      for(var j=0;j<3;j++){
        var u=j*4,L=19-j*4;
        poly(g,ink,[0,0,L+3,u-8,L-1,u-2,0,6]);
        poly(g,j===1?gold:ice,[1,1,L+1,u-7,L-1,u-4,0,5]);
      }
      g.restore();g.restore();
    }
    stroke(g,x-8,y+5,x+8,y+5,9,3,red,gold);
    spark(g,x,y+10,2+q*3,white,1);
  }
};
})(DS);
