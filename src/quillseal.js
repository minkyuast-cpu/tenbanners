// 검은 공책의 펜 끝에서 뛰는 맥박. 마지막 한 획을 긋는 시각은 실제 타격에서 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#120f21',slate='#615970',shade='#c4a692',page='#fff0ce',white='#fffded',
    plum='#651337',red='#d92643',hot='#ff594e',gold='#ffbc55',honey='#ffed94',jade='#78ffcc';
function read(c,events,i){
  var e=events[i],v=c.V,a=c.quillseal;
  if(!e.last||!e.ids||!e.ids.length)return;
  var w=v.vu[e.ids[0]];
  if(!w||w.gone||w.u.side===c.u.side)return;
  a.target=w.u.id;
  var b=a.end={at:v.gclk,hit:0,drain:0,heal:0,block:0};
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    // 보호막으로 피해를 모두 받아내도 기운 감소와 회복은 따로 일어난다.
    if(a.big&&h.id===a.id&&h.t==='heal'&&!h.drain&&h.v>0)b.heal+=h.v;
    if(h.id!==a.target)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid))b.hit=h.v;
    if(h.t==='shd')b.block=h.v;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain=-h.v;
    if(a.big&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,seal);
    if(!a.big&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',watch);w.snare.full=w.u.st.slow.t;
    }
  }
  if(w.u.veil||!M.visibleCaster(v,a))return;
  if(!b.hit){if(b.block)c.sfx('guard');return;}
  c.boom('curse');
  if(v.calmN)return;
  c.shake(a.big?.32:.22).stop(a.big?.1:.07).light(w.x,w.y,a.big?38:30,hot,.62,.4);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('light',big),{guest:'light',own:1,tier:big?5:4,
    motion:big?'접은 쪽지로 적의 손목 묶기':'공책에 쓴 잉크로 발목 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(red).sfx('curse');
      M.windup(c,'sink',c.e.dur,big?3:2);
      var a=M.bindCast(c,'quillseal',read,{big:big,source:c.v,s:c.dx<-.01?-1:c.dx>.01?1:c.u.face<0?-1:1,
        span:c.e.dur,target:M.castTarget(c)});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('quillInk',{a:a,dur:a.span+.97});
      c.fx('quillBook',{a:a,dur:a.span+.78});
    },cancel:M.cancelCast
  });
});
function tick(w,still){
  return !still&&w?sin(pi*sat(w.t)):0;
}
// 남은 둔화가 짧아지면 시곗바늘이 위로 돌아온다. 걷거나 내지를 때에는 줄이 발뒤꿈치에서 팽팽해진다.
function watch(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var hit=tick(w.hit,still),push=tick(w.lunge,still),left=sat(w.u.st.slow.t/w.snare.full);
  // 한 칸 아래 적의 체력 줄이 신발을 가리므로 줄만 발에 걸고 시계는 옆으로 올린다.
  var x=-7.4-.9*walk-1.8*push,y=-6-1.4*hit+.45*walk;
  stroke(g,x,y,3,-2-walk,3.5-3*push,3.5,ink,hot);
  place(g,x,y,.29*walk-.48*push,.84);
  oval(g,0,0,4.25,4.25,ink);oval(g,0,0,3.55,3.55,gold);oval(g,0,0,2.8,2.8,plum);
  B.line(g,0,0,1.5,1,1,hot,1);
  g.rotate(still?-.9:-2*pi*left);B.line(g,0,0,0,-3,1.32,white,1);g.restore();
}
function wax(g,z){
  oval(g,0,0,z,z,plum);oval(g,0,-.14*z,z*.85,z*.84,red);
  oval(g,-.18*z,-.46*z,.47*z,.2*z,honey);
}
// 3단으로 접은 쪽지. 양 끝을 펼칠 때 안쪽에 찍힌 붉은 사선이 보인다.
function slip(g,open){
  var h=4+open*6;
  poly(g,ink,[-7,-h,5,-h-1,7,h,2,h-1,-5,h+1]);
  poly(g,page,[-5.5,-h+1,4,-h,5.5,h-1,2,h-2,-4,h]);
  poly(g,shade,[-5.5,-h+1,0,0,-4,h]);
  poly(g,white,[4,-h,5.5,h-1,0,0]);
  poly(g,red,[-4,h-1,-2,2,4,-h,2,-2]);
  if(open<.8){
    poly(g,shade,[-5,-h+1,0,2,4,-h,0,0]);
    wax(g,2.9);
  }
}
function seal(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=tick(w.hit,still),push=tick(w.lunge,still);
  place(g,h.x+2.4*h.z,h.y-1.75*h.z+.36*walk,h.angle-.28+.24*walk+.74*push-.58*hit,h.z);
  stroke(g,.4,0,-4-4*push,-2+4*hit-2*walk,3*push+2,2.5,plum,hot);
  g.scale(.65,.65);slip(g,.12+.58*push+.36*hit);g.restore();
}
// 갈라진 펜촉의 홈을 따라 붉은 잉크가 내려온다. 회전의 중심은 종이에 닿는 점이다.
function nib(g,x,y,r,z,big){
  place(g,x,y,r,z);
  poly(g,ink,[0,2,-6,-9,-4,-14,-3,-27,1,-30,4,-27,4,-14,6,-9]);
  poly(g,big?red:slate,[-2,-14,-2,-27,0,-28,3,-26,3,-14]);
  poly(g,white,[-2,-15,-2,-27,0,-28,-.7,-15]);
  poly(g,gold,[-4,-9,-3,-12,3,-12,4,-9,0,0]);
  poly(g,honey,[-4,-9,-3,-12,0,-12,0,0]);
  B.line(g,0,-7,0,0,1,ink,1);oval(g,0,-7,1.5,1.5,ink);
  B.line(g,-3,-14,3,-14,1.7,gold,1);oval(g,0,0,1.4,1.5,red);
  g.restore();
}
function leaf(g,big,lean){
  poly(g,ink,[0,-10,6,-13,19,-12,21,10,8,10,0,13]);
  poly(g,big?red:slate,[0,9,18,6,20,9,8,9,0,12]);
  poly(g,shade,[0,-8,6,-11,17,-11,18,8,7,8,0,11]);
  poly(g,page,[1,-8,6,-11,17,-11,17,6,7,6,1,9]);
  poly(g,white,[6,-11,16,-11,16,6,6,6]);
  poly(g,shade,[1,-8,4,-10,2,8,1,9]);
  if(!lean)for(var i=0;i<4;i++)B.line(g,3,-5+i*3.5,15,-7+i*3.5,.55,shade,.9);
}
function journal(g,q,d,big,lean){
  var close=ramp((d-.04)/.35),spread=.12+.88*out(q/.27),x,y,i,j;
  for(i=-1;i<=1;i+=2){
    place(g,0,0,-i*.25*(1-spread),1);g.scale(i*spread*(1-.85*close),1);
    leaf(g,big,lean);g.restore();
  }
  if(big&&q<.45){
    var turn=ramp(q/.45)*pi;
    place(g,0,0,-.35*sin(turn),1);g.scale(cos(turn),1+.42*sin(turn));leaf(g,true,lean);g.restore();
  }
  var done=4*sat((q-(big?.35:.13))/(big?.49:.72));
  for(i=0;i<4&&i<=done;i++){
    var k=sat(done-i);
    g.beginPath();
    for(j=0;j<=11;j++){
      x=3+j*k;y=i*3.5-5.5-.18*j*k+sin(j*k*2.5+i)*1.05;
      if(j)g.lineTo(x,y);else g.moveTo(x,y);
    }
    g.strokeStyle=big&&i===3?red:ink;g.lineWidth=1.07;g.stroke();
  }
  var lift=ramp((q-.84)/.16);
  nib(g,x||3,(y||-6)-lift*3,.4+.25*sin(done*pi)+.44*lift,.78,big);
}
function visible(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil&&!w.u.dead)return w;
}
// 추적 중인 한 사람의 맥박만 두 번 뛴다. 막힌 타격은 선을 끊지 않는다.
function pulse(g,q,d,b){
  var h=b&&b.hit?1-out(d/.18):1,n=q*20,x=-20,y=0;
  for(var i=1;i<=n;i++){
    var j=i%9,r=(j===3?-2:j===4?-8:j===5?6:0)*h;
    B.line(g,x,y,x+2,r,3.6,ink,.91);
    B.line(g,x,y,x+2,r,1.7,b&&b.hit?white:hot,1);x+=2;y=r;
  }
  oval(g,x,y,1.75,1.75,honey);
}
X.kind('quillBook',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.end,still=v.calmN,d=b?v.gclk-b.at:0,lean=M.compactCast(v);
  if(still&&b||d>.63)return;
  var q=still?.78:b?1:sat((v.gclk-a.at)/a.span),s=a.s,foe=visible(v,a);
  var x=w.x*16+8,y=w.y*16+8;
  var bx=x+s*6,by=y-17-9*out(q/.26),z=(a.big?1.03:.85)*(1-ramp((d-.06)/.35));
  if(z>0){
    place(g,bx,by+d*15,-.1*s-.25*d,z);g.scale(s,1);
    journal(g,q,d,a.big,lean);g.restore();
  }
  if(!foe)return;
  var tx=foe.x*16+8,ty=foe.y*16+8;
  if(!lean&&Math.abs(tx-bx)>22){
    var close=Math.abs(tx-bx)<36;
    place(g,tx+s*(close?12:5),ty-34,0,close?.63:.83);g.scale(s,1);
    g.globalAlpha*=1-ramp((d-.15)/.25);pulse(g,q,d,b);g.restore();
  }
  if(still||q<.76)return;
  // 마지막 획을 떼어 낸다. 쪽지를 놓는 순간은 반드시 명중 사건까지 기다린다.
  var t=b?1:.97*ramp((q-.76)/.24),u=sin(t*pi),px=bx+s*13,py=by+1;
  var mx=px+(tx-px)*t,my=py+(ty-py)*t-12*u;
  if(d<.27){
    place(g,mx,my,0,1);g.globalAlpha*=1-ramp(d/.27);
    stroke(g,px-mx,py-my,0,0,-18*s,4,ink,hot);
    if(!b){
      if(a.big){g.rotate(-.32+s*t*3);slip(g,1-t);}
      else oval(g,0,0,2+t,3+t,ink);
    }else if(b.hit){
      stroke(g,-s*14,10,s*17,-13,-5*s,7,ink,red);
      B.spark(g,s*3,-4,9,honey,1);
    }
    g.restore();
  }
}});
// 시계 테가 마지막 한 타에 잉크로 번진다. 줄어든 기운만큼 눈금이 바깥으로 튄다.
X.kind('quillInk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=visible(v,a);if(!w||!M.visibleCaster(v,a)||v.calmN)return;
  var b=a.end,d=b?v.gclk-b.at:0;if(d>=.95)return;
  var q=b?1:sat((v.gclk-a.at)/a.span),hit=b&&b.hit,lean=M.compactCast(v);
  var k=hit?out(d/.46):0,r=9+5*out(q/.4)+k*(a.big?10:6);
  place(g,w.x*16+8,w.y*16+12,0,1);
  g.globalAlpha*=1-ramp(d/.92);
  g.scale(1,.54);oval(g,0,0,r,r,ink);B.ring(g,0,0,r-.8,1.4,red,1);
  var i;
  for(i=0;i<12;i++){
    var n=b&&i*100<12*b.drain?out(d/.57):0,angle=i*pi/6;
    place(g,0,0,angle,1);
    B.line(g,0,-r+4-n*13,0,-r+1-n*16,i%3?1.2:2.1,i<q*12?gold:slate,1);
    if(hit&&!lean){
      var h=sin(sat(d/.74)*pi)*(i%3===1?21:13);
      stroke(g,0,-r+3,5,-r-h,-5,8,ink,i%2?hot:plum);
      oval(g,6,-r-h-4*k,1.9*(1-k),3*(1-k),ink);
    }
    g.restore();
  }
  B.line(g,0,0,sin(q*2*pi)*r,-cos(q*2*pi)*r,2,white,1);g.restore();
}});
M.solo.light={floor:0,delay:.04,span:.95,
  scene:function(g,p){
    var a=p.quillseal,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.end||a.cut||!a.big||p.h<.18||p.h>.85)return;
    var t=(p.h-.18)/.67;
    place(g,p.x-a.s*(15+9*sin(pi*t)),p.y-10-23*t,a.s*(.6-2*t),sin(t*pi)*.68);
    slip(g,1-t);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.quillseal,u=a&&M.visibleCaster(v,a),w=u&&visible(v,a);
    if(!w||!a.end||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+10,r=M.worn(v,w,'smudge');
    // 손목에 걸린 종이가 남아 있을 때만 접힌 양쪽에서 쪽지가 나와 손으로 되감긴다.
    if(r&&r.a===a){
      for(var s=-1;s<=1;s+=2){
        var k=sin(pi*t),mx=x+s*21*k,my=y-9*k+sin(2*pi*t)*14;
        stroke(g,x,y,mx,my,8*s,3.5,plum,red);
        place(g,mx,my,s*(1+4*t),.35+.49*k);slip(g,k);g.restore();
      }
    }
    if(!a.end.heal)return;
    var tx=u.x*16+8,ty=u.y*16+7;
    for(var j=0;j<3;j++){
      var h=sat(t*1.36-j*.18),q=ramp(h);
      if(h<=0||h>=1)continue;
      var xx=x+(tx-x)*q,yy=y+(ty-y)*q+(9+j*5)*sin(pi*h);
      place(g,xx,yy,0,sin(pi*h));
      oval(g,0,0,4,4,ink);B.spark(g,0,0,5,j?jade:honey,1);g.restore();
    }
  }
};
})(DS);
