// 주디의 당근 펜. 짧게 누르면 바로 재생하고, 깊게 누르면 앞쪽이 스피커로 벌어진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#201b38',rust='#9d3413',carrot='#ff8022',gold='#ffc044',sun='#ffe678',cream='#fffbd6',
    pine='#134b38',leaf='#5ec337',lime='#c0fc58',blue='#284fa7',sky='#66edff',red='#fa2545';
// 맞은 순간의 칸과 실제로 밀린 끝을 따로 읽는다. 길이 막혔거나 저항하면 바닥에 밀린 자국이 남지 않는다.
function read(c,ev,i){
  var a=c.voice,v=c.V,e=ev[i];
  if(a.cut||a.end||e.id!==a.id||e.sk!==c.e.sk||!e.last)return;
  a.target=e.ids[0];
  var w=v.vu[a.target],b=a.end={at:v.gclk,drain:0,dx:0,dy:0};
  if(!w||w.gone||w.u.side===c.u.side)return;
  // 겨눈 칸은 시전 때 자리다. 걸음이 채 끝나지 않았어도 실제로 디딜 칸부터 민다.
  b.x=w.tx*16+8;b.y=w.ty*16+12;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==a.target)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0)b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.guard=h.v;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain=-h.v;
    if(h.t==='knock'&&!h.pull&&a.big){b.dx=(h.x-w.tx)*16;b.dy=(h.y-w.ty)*16;}
    if(h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,ev,i,0)){
      M.clasp(c,w,'st','slow',tape);
      w.snare.full=w.u.st.slow.t;
    }
  }
  if(!M.visibleCaster(v,a)||w.u.veil)return;
  if(!b.hit){if(b.guard)c.sfx('guard');return;}
  c.boom('airReply');
  if(v.calmN)return;
  c.shake(a.big?.36:.21).stop(a.big?.07:.04).light(w.x,w.y,37,sun,.64,.32);
  if(!M.compactCast(v))c.burst(w.x,w.y-.4,[sun,carrot,leaf],a.big?12:8,{spd:76,up:39,life:.44,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('judy',big),{guest:'judy',tier:big?5:4,own:1,
    motion:big?'당근 펜을 돌려 스피커로 밀어내기':'당근 펜을 눌러 녹음한 말 틀기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.93).castPose(carrot).sfx('tap');
      M.windup(c,'back',c.e.dur,big?4:2);
      var a=M.bindCast(c,'voice',read,{big:big,target:M.castTarget(c),span:c.e.dur,source:c.v,
        s:c.cx===c.ux?(c.u.face<0?-1:1):c.cx<c.ux?-1:1});
      var w=c.V.vu[a.target];
      if(!c.on&&!(w?c.vis(w.x,w.y):c.vis(c.cx,c.cy)))return;
      c.fx('voicePen',{a:a,dur:a.span+1.24});
      if(!c.calm)c.fx('voiceRipple',{a:a,dur:a.span+.76});
    },cancel:M.cancelCast
  });
});
// 녹음테이프가 걸린 쪽 발을 디디면 팽팽해지고 무기를 뻗으면 감개가 뒤로 끌린다.
function tape(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,foot=calm?0:step===1?1:step===2?-1:0;
  var push=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var left=calm?1:sat(w.u.st.slow.t/w.snare.full),x=-5-1.5*foot-3*push;
  place(g,0,-1.4+foot*.54+hit*.9,-.11*foot+.16*hit,.88);
  stroke(g,x,-2,5,-2,4+foot-3*push,4,ink,a.big?sky:sun);
  stroke(g,x,-2,5,-2,-2+foot,2.4,ink,carrot);
  place(g,x,-1.7-push,.5*foot+push+hit+9*left,.77+.23*left);
  oval(g,0,0,3.7,3.7,ink);oval(g,0,0,3,3,a.big?sky:gold);
  oval(g,0,0,2.2,2.2,a.big?blue:rust);
  for(var j=0;j<3;j++){g.rotate(2*pi/3);oval(g,1.42,0,.65,.65,cream);}
  oval(g,0,0,.86,.86,red);g.restore();g.restore();
}
function sprig(g,spread,lean){
  for(var j=-1;j<=1;j++){
    place(g,-16,0,j*(.31+.31*spread),j?.91:1.08);
    poly(g,pine,[0,-2,-9,-5,-8,-3,-17,-4,-14,2,-8,3,-9,5,-2,3]);
    poly(g,leaf,[-1,-1,-7,-3,-6,-1,-15,-3,-13,1,-4,2]);
    if(!lean)poly(g,lime,[-3,0,-14,-2,-12,0]);g.restore();
  }
}
// 앞쪽 금속 마디를 밀어내면 접혀 있던 파란 울림판이 드러난다.
function speaker(g,q){
  var x=13+11*q,r=3+11*q;
  poly(g,ink,[10,-4,x-5,-r,x+1,-r,x+1,r,x-5,r,10,4]);
  poly(g,blue,[11,-3,x-4,1-r,x-4,r-1,11,3]);
  poly(g,sky,[11,-2,x-4,1-r,x-4,3-r,11,-1]);
  oval(g,x,0,5,r+1,ink);oval(g,x,0,4,r,sky);oval(g,x,0,3.3,.86*r,blue);
  oval(g,x+.65,0,2.65,.67*r,ink);oval(g,x+.3,0,1.54,.38*r,cream);
}
function recorder(g,press,open,blink,lean){
  sprig(g,press,lean);
  poly(g,ink,[-20,-6,-17,-10,-3,-9,14,-5,22,0,14,5,-3,9,-17,10,-20,6]);
  poly(g,rust,[-18,-5,-16,-8,-2,-7,14,-4,20,0,14,4,-2,7,-16,8,-18,5]);
  poly(g,carrot,[-18,-2,-14,-6,0,-5,16,-2,20,0,10,4,-15,8,-18,5]);
  poly(g,gold,[-15,5,4,3,14,2,-3,6,-14,7]);
  poly(g,cream,[-14,6,-4,5,-11,7,-14,7]);
  for(var i=0;i<3;i++){
    var x=-4+i*6,y=8-i;
    poly(g,rust,[x,y-1,x-1,-1,x+1,1,x+1,y-1]);
  }
  oval(g,-11,0,5,5,ink);oval(g,-11,0,4,4,gold);oval(g,-11,0,3.35,3.35,blink?red:rust);
  oval(g,-12,1,1.12,1.12,cream);
  g.fillStyle=ink;g.fillRect(-22+3*press,-4,5,8);g.fillStyle=red;g.fillRect(-21+3*press,-3,2,6);
  poly(g,ink,[12,-4,16,-3,16,3,12,4]);poly(g,cream,[13,-3,15,-2,15,3,13,3]);
  if(open>0)speaker(g,open);
}
// 울림의 두께는 실제로 깎인 게이지에 맞추고 소리의 앞끝은 밀려나는 적을 따라간다.
function sound(g,d,age,big,lean,drain,start){
  var n=lean?2:big?4:3;
  for(var i=0;i<n;i++){
    var t=(age+.25-i*.14)/.69;
    if(t<=0||t>=1)continue;
    var q=ramp(t),x=start+(d+5-start)*q,h=(big?24:17)*sin(pi*t)*(.78+drain/250);
    var k=sin(pi*t)*(big?7:5);
    stroke(g,x-h*.35,-h,x-h*.35,h,-h,k+2,ink,big&&i%2?blue:rust);
    stroke(g,x-h*.35+1,-h,x-h*.35+1,h,-h,k,big&&i%2?sky:gold,cream);
  }
}
X.kind('voicePen',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),t=v.vu[a.target],b=a.end,still=v.calmN;
  if(!w||!t||t.gone||t.u.veil)return;
  var dt=b?v.gclk-b.at:0;
  if(dt>1.19||still&&dt>.17)return;
  var lean=M.compactCast(v),u=still||b?1:sat((v.gclk-a.at)/a.span);
  var fire=still?0:sin(pi*sat(dt/.26)),back=still?0:ramp((dt-.69)/.49);
  var z=(.39+.61*out(u*1.6))*(1-back)*(a.big?1.14:1.03);
  var open=a.big?ramp((u-.28)/.72)*(1-back):0;
  var x=w.x*16+8+a.s*(12-6*fire-6*back-11*open),y=w.y*16-6-13*out(u*1.6)+6*back-3*fire-4*open;
  var dx=(t.x*16+8-x)*a.s,dy=t.y*16+5-y,ang=Math.atan2(dy,dx),dist=Math.hypot(dx,dy);
  // 바로 앞의 적도 울림판이 가리지 않게 펜을 뒤로 당긴다. 물결은 울림판 앞에서 출발한다.
  if(open&&dist<44){
    var gap=(44-dist)*open;
    x-=a.s*cos(ang)*gap;y-=sin(ang)*gap;dist+=gap;
  }
  var tilt=2.12-.26*u+.31*fire,rot=tilt+(ang-tilt)*open+.13*fire;
  place(g,x,y,0,1);g.scale(a.s,1);
  if(b&&!still&&(b.hit||b.guard||b.drain)){
    place(g,0,0,ang,1);sound(g,dist,dt,a.big,lean,b.drain,(4+25*open)*z);g.restore();
  }
  place(g,0,0,rot,z);
  recorder(g,still?1:u*(1-ramp(dt/.4)),open,still||!b||dt%.34<.22,lean);
  g.restore();g.restore();
}});
X.kind('voiceRipple',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end,w=v.vu[a.target];
  if(!b||!M.visibleCaster(v,a)||!w||w.gone||w.u.veil||v.calmN||!b.hit)return;
  var dt=v.gclk-b.at;
  for(var i=0;i<(M.compactCast(v)?1:2);i++){
    var t=(dt-i*.14)/.55;if(t<0||t>=1)continue;
    var r=4+(a.big?39:28)*out(t);
    place(g,w.x*16+8,w.y*16+13,0,1);g.scale(1,.44);g.globalAlpha*=1-t;
    g.beginPath();g.arc(0,0,r,0,2*pi);
    g.strokeStyle=ink;g.lineWidth=5;g.stroke();g.strokeStyle=i?sun:a.big?sky:gold;g.lineWidth=3;g.stroke();g.restore();
  }
}});
M.solo.judy={floor:1,delay:.03,span:.9,
  scene:function(g,p){
    var a=p.voice,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.dead||w.gone||w.u.veil)return;
    place(g,p.x,p.y+6,0,1);
    for(var j=-1;j<=1;j+=2)stroke(g,j*18,1,j*6,-4,j*9,4*p.h,carrot,cream);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.voice,b=a&&a.end,w=a&&v.vu[a.target];
    if(!b||!M.visibleCaster(v,a)||!w||w.gone||w.u.veil||!(b.dx||b.dy))return;
    var n=Math.hypot(b.dx,b.dy);
    place(g,b.x,b.y,Math.atan2(b.dy,b.dx),1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,n*t*t,4*s,n,6*s,s*12*sin(t*pi),6*(1-t),blue,sky);
      for(var j=0;j<9;j++){
        var h=sin(pi*sat(t*1.37-j*.045))*(5+8*sin(j*2.4)*sin(j*2.4));
        if(h>0){g.fillStyle=j%2?gold:cream;g.fillRect(n*j/9,8*s,1.7,h*s);}
      }
    }
    g.restore();
  }
};
})(DS);
