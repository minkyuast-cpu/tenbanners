// 도약과 후퇴 사이의 폭발. 네 갈래 불씨는 따로 맞고, 다섯 번째에만 불길이 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#1d1329',coal='#4d2436',red='#cc1e25',fire='#ff6412',gold='#ffbe1d',sun='#fffbc4';
var steel='#146273',ice='#72ffec';
function read(c,events,i){
  var a=c.wax,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id],hit;
  var n=a.steps++;
  a.tid=id;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='leap'&&e.back&&e.id===a.id)a.back=[e.x*16+8,e.y*16+8];
    if(e.id!==id||!w||w.u.veil||w.gone)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&!hit){
      hit={id:id,x:w.x*16+8,y:w.y*16+8,n:n,at:v.gclk};
      a.hits.push(hit);
    }
    if(e.t==='status'&&e.s==='burn')a.burn=w.u.st.burn;
  }
  if(!hit)return;
  if(a.mark!=null){
    a.end=hit;
    c.boom(a.big?'quakeHit':'boom').shake(a.big?.32:.18).stop(a.big?.067:.04);
    c.light(w.x,w.y,a.big?39:27,fire,.6,.33);
  }else if(n%2===0)c.sfx('fire');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('icarus',big),{tier:big?5:4,guest:'icarus',own:1,
    motion:big?'불씨 넷 뒤 불덩이 내리꽂기':'불길을 감아 돌며 내리꽂기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.03:.48).castPose(big?ice:gold).sfx(big?'charge':'whirl');
      var v=c.V,s=c.S,plan=[],q=v.sim.sq||[];
      for(var i=0;i<s.tempo.pieces[0]-1;i++)
        plan.push(D.ultPart({bi:0,sub:i,at:s.beats,tempo:s.tempo}).at);
      var a=M.bindCast(c,'wax',read,{big:big,wind:c.e.dur,plan:plan,steps:0,hits:[],
        x:c.ux*16+8,y:c.uy*16+8,tx:c.cx*16+8,ty:c.cy*16+8,sign:c.dx<0?-1:1});
      for(i=0;i<q.length;i++)if(q[i].id===c.qid&&q[i].tgt)a.tid=q[i].tgt.id;
      if(c.on||c.vis(c.cx,c.cy))c.fx('waxDive',{a:a,dur:a.wind+1.03});
    },
    beat:function(c){c.wax.mark=c.V.gclk;},
    cancel:M.cancelCast
  });
});
// 감긴 불길의 안쪽은 희고 바깥쪽은 숯빛이다. 한 바퀴 돌아온 끝이 다시 속으로 파고든다.
function curl(g,r,z,small){
  place(g,0,0,r,z);
  g.beginPath();g.moveTo(-4,0);g.bezierCurveTo(5,-20,33,-8,14,16);
  g.lineTo(16,9);g.quadraticCurveTo(13,16,7,15);
  g.bezierCurveTo(19,2,9,-5,-4,0);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-3,0);g.bezierCurveTo(6,-17,29,-8,16,11);
  g.lineTo(17,6);g.lineTo(12,12);g.quadraticCurveTo(17,-5,-3,0);g.fillStyle=fire;g.fill();
  stroke(g,-1,-1,16,6,-12,5,gold,sun);
  if(!small)stroke(g,11,-13,21,9,-7,1.7,red,gold);
  g.restore();
}
// 네 방향에서 모이는 작은 불씨와, 그 사이를 뚫고 떨어지는 큰 불덩이.
function shell(g,x,y,r,z,small){
  place(g,x,y,r,z);
  poly(g,ink,[6,0,-2,-6,-10,-6,-7,0,-10,6,-2,6]);
  poly(g,steel,[3,0,-3,-5,-8,-5,-5,0,-8,5,-3,5]);
  poly(g,ice,[-3,-5,-8,-5,-5,0,-5,-3]);
  poly(g,ink,[8,0,1,-5,-4,0,1,5]);poly(g,gold,[7,0,1,-4,-2,0,1,4]);
  poly(g,sun,[7,0,1,-3,-1,0]);poly(g,red,[2,0,-3,1,1,4]);
  if(!small)poly(g,ice,[-6,0,-4,-2,-3,0,-4,2]);
  poly(g,fire,[-7,0,-14,-3,-12,-1,-21,0,-13,1,-14,3]);poly(g,sun,[-7,0,-11,-1,-16,0,-11,1]);
  g.restore();
}
function charge(g,a,v,small){
  var calm=v.calmN,w=v.vu[a.tid],t=v.gclk-a.at;
  var x=a.tx,y=a.ty;
  if(w&&!w.gone&&!w.u.veil){x=w.x*16+8;y=w.y*16+8;}
  if(!a.big){
    var u=calm?.63:sat(t/a.wind),f=ramp(u),h=Math.min(32,Math.max(9,y-(v.cam?v.cam.y:0)-23));
    var cx=a.x+f*(x-a.x),cy=a.y+f*(y-a.y)-h*sin(pi*u);
    stroke(g,a.x,a.y,cx,cy,-a.sign*18,6,red,gold);
    place(g,cx,cy,0,.55+.28*u);g.scale(a.sign,1);
    for(var j=0;j<3;j++)curl(g,u*5+j*pi*2/3,1,small);
    oval(g,0,0,5,5,sun);g.restore();return;
  }
  place(g,x,y,0,1);g.scale(a.sign,1);
  var plan=a.plan,i;
  for(i=a.steps;i<plan.length;i++){
    var prev=i?plan[i-1]:0,q=calm?0:ramp((t-prev)/(plan[i]-prev));
    var r=(i%2?1:-1)*(i<2?.67:pi-.67),d=32*(1-q);
    shell(g,d*cos(r),d*sin(r),r+pi,.86,small);
  }
  // 4타 뒤의 빈 박자에만 큰 불덩이를 띄운다. 마지막 판정이 오기 전에는 껍질이 깨지지 않는다.
  var last=plan[plan.length-1];
  if(a.steps===plan.length){
    var k=calm?.55:sat((t-last)/(a.wind-last)),drop=ramp((k-.53)/.47);
    var rise=Math.min(36,Math.max(16,y-(v.cam?v.cam.y:0)-22));
    var b=-(1-drop)*(18+(rise-18)*out(k*2));
    place(g,0,b,k*2,.52+.48*out(k*2));
    for(i=0;i<4;i++){
      g.rotate(pi/2);
      poly(g,ink,[2,-2,6,-14,15,-10,19,0,9,-2,6,1]);
      poly(g,steel,[4,-3,7,-12,14,-9,17,-2,11,-4]);
      poly(g,ice,[6,-6,7,-12,14,-9,8,-9]);
    }
    oval(g,0,0,10,10,red);oval(g,0,0,8,8,fire);
    poly(g,gold,[0,-14,3,-4,11,0,3,4,0,14,-3,4,-11,0,-3,-4]);
    oval(g,0,0,5,5,sun);g.restore();
  }
  g.restore();
}
function blast(g,a,t,small){
  var k=out(t/.48),hot=1-ramp((t-.08)/.29);
  place(g,a.end.x,a.end.y,0,a.big?1.04:.82);g.scale(a.sign,1);
  g.globalAlpha*=1-ramp((t-.25)/.39);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    if(!a.big)curl(g,k*1.9,.7+.91*k,small);
    else{
      var d=8+28*k;
      place(g,d,-d*.48,k*2.4,1-k*.45);
      poly(g,ink,[-7,-7,3,-8,10,2,1,9,-2,3]);
      poly(g,steel,[-5,-5,2,-6,8,2,1,7,-1,1]);
      poly(g,ice,[-5,-5,2,-6,8,2,2,-3]);
      g.restore();
      stroke(g,0,0,d,-d*.48,7,7*(1-k),fire,sun);
    }
    if(!small)stroke(g,8,6,13+29*k,16,4,3,gold,sun);
    poly(g,red,[4,-3,20+20*k,-8,15+6*k,0,19+13*k,6,6,5]);
    poly(g,fire,[5,-2,16+19*k,-6,13+5*k,0,16+12*k,4,4,3]);
  }
  if(hot>0){
    place(g,0,0,.11,(.65+.66*out(t/.16))*hot);
    for(i=0;i<8;i++){
      g.rotate(pi/4);
      poly(g,gold,[0,-9,i%2?36:23,0,0,9]);
    }
    for(i=0;i<8;i++){
      g.rotate(pi/4);
      poly(g,sun,[0,-6,i%2?25:16,0,0,6]);
    }
    g.restore();
  }
  g.restore();
}
X.kind('waxDive',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),calm=v.calmN,t,d;
  if(a.mark==null)charge(g,a,v,small);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];t=v.gclk-h.at;
    if(h===a.end||t>=.18)continue;
    place(g,h.x,h.y,calm?0:h.n*1.7,1);
    g.globalAlpha*=1-ramp(t/.18);
    var r=calm?13:9+10*out(t/.18);
    for(var j=0;j<5;j++){
      g.rotate(pi*.4);
      poly(g,fire,[1,-4,r,0,1,4]);poly(g,sun,[0,-2,r*.8,0,0,2]);
    }
    g.restore();
  }
  if(a.mark==null)return;
  t=v.gclk-a.mark;d=calm?.15:t;
  if(a.back&&t<.41&&!calm){
    var k=out(t/.19),x=a.back[0],y=a.back[1],u=a.end||{x:a.tx,y:a.ty};
    g.save();g.globalAlpha*=1-ramp(t/.41);
    for(var s=-1;s<=1;s+=2)stroke(g,u.x,u.y,u.x+(x-u.x)*k,u.y+(y-u.y)*k,s*13,5,a.big?steel:red,a.big?ice:gold);
    g.restore();
  }
  if(!a.end)return;
  if(t<.64){
    g.save();if(calm)g.globalAlpha*=1-ramp((t-.25)/.39);
    blast(g,a,d,small);g.restore();
  }
  var w=v.vu[a.end.id];
  if(a.burn&&a.burn.t>0&&w&&!w.gone&&!w.u.veil&&!w.u.dead&&w.u.st.burn===a.burn){
    place(g,w.x*16+8,w.y*16+6,0,1);
    g.globalAlpha*=ramp(t/.29)*(1-ramp((t-.59)/.34));
    for(var n=-1;n<=1;n+=2){
      g.scale(-1,1);
      var b=sin(d*16+n)*2;
      poly(g,red,[4,7,8,1,7,-4,10,-1,13,-11+b,15,1,11,7]);
      poly(g,gold,[6,7,10,2,10,4,13,-4+b,13,3,10,6]);
    }
    g.restore();
  }
}});
M.solo.icarus={floor:1,delay:.04,span:.84,
  scene:function(g,p){
    var a=p.wax;if(!a||a.cut||p.landed)return;
    var r=22+14*(1-p.h);
    place(g,p.tx,p.ty+3,0,1);g.scale(a.sign,.57);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      stroke(g,r,-13,r,13,-13,3,a.big?steel:red,a.big?ice:gold);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.wax;if(!a||a.cut||!a.end)return;
    place(g,a.end.x,a.end.y+6,0,1);g.scale(a.sign,.54);
    for(var i=0;i<8;i++){
      g.rotate(pi/4);
      var r=(i%2?36:49)*out(t*2),k=1-ramp((t-.35)/.65);
      poly(g,ink,[0,-6,r*.4,-10,r*.64,-5,r,-8,r*.68,1,r*.46,-1,0,6]);
      poly(g,coal,[0,-2,r*.42,-8,r*.64,-3,r-6,-5,r*.69,-2,r*.48,-3,1,5]);
      stroke(g,0,0,r,-8,-7,5*k,fire,gold);
      if(k)poly(g,sun,[r-6,-9,r+3*k,-11,r-3,-7]);
    }
    g.restore();
  }
};
})(DS);
