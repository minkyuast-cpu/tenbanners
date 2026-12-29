// 한수영. 금촉과 은촉은 맞은 곳에만 잉크를 흘린다. 흑염은 종이 귀퉁이에서 옮아붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,ramp=P.ramp,out=P.out,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100d22',blue='#35215a',violet='#7931d2',lilac='#c89aff',pink='#ff65d6',ice='#8bf6ff';
var brass='#ab5534',gold='#ffc550',ivory='#fff7d9',white='#fffefb',red='#dd3052';
function read(c,events,i){
  var a=c.quill,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var n=a.taps.length,b={at:v.gclk,i:n,hit:false};
  a.taps.push(b);
  if(e.last)a.end=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.tid=id;
  b.x=w.x*16+8;b.y=w.y*16+7;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id&&h.t==='blink')a.jump={x:h.x*16+8,y:h.y*16+13};
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hit=true;
    if(!e.last)continue;
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&w.u.buffs.atk&&w.u.buffs.atk.p===h.p)
      M.clasp(c,w,'buffs','atk',smudge);
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
  }
  if(!b.hit)return;
  if(e.last){
    c.boom(a.big?'fireRoar':'slash').shake(a.big?.4:.29).stop(a.big?.08:.055);
    if(!c.calm)c.light(w.x,w.y,a.big?42:32,pink,.68,.25);
  }else if(e.t==='beat')c.sfx(a.big?'fire':'sword');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sooyoung',big),{guest:'sooyoung',tier:big?5:4,own:1,
    motion:big?'원고지에 불을 붙여 큰 펜으로 검은 불기둥 올리기':'금촉과 은촉으로 번갈아 긋고 엇갈려 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.23).castPose(lilac).sfx(big?'flip':'dark');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'quill',read,{big:big,tid:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],
        s:c.dx<0?-1:1,ox:o[0]*16+8,oy:o[1]*16+7,x:c.cx*16+8,y:c.cy*16+7,span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('wi_kr_sooyoung',{a:a,dur:a.span+.8});
        c.fx('quillTip',{a:a,dur:a.span+.74});
      }
    },cancel:M.cancelCast
  });
});
// 손잡이의 옻칠, 조개 조각, 황동 고리와 잉크 구멍. 금속의 밝은 면만 각도에 따라 좁아진다.
function pen(g,x,y,r,z,silver,small){
  var rim=silver?ice:gold,dark=silver?'#336592':brass,lit=silver?white:ivory;
  place(g,x,y,r,z);
  poly(g,ink,[-.9,1,-7,-12,-5,-16,-5,-20,-3,-38,-4,-44,0,-50,4,-44,3,-38,5,-20,5,-16,7,-12,.9,1]);
  poly(g,blue,[-4,-19,-2,-41,0,-47,2,-42,3,-20]);
  poly(g,silver?'#56b7ec':violet,[-4,-20,-2,-40,-1,-41,-1,-19]);
  poly(g,rim,[-3,-43,0,-48,3,-43,0,-39]);
  poly(g,lit,[-2,-43,0,-47,0,-41]);
  poly(g,dark,[-5,-19,5,-19,5,-16,-5,-16]);
  poly(g,rim,[-5,-19,3,-19,3,-17,-5,-17]);
  poly(g,lit,[-3,-19,-1,-19,-1,-16,-3,-16]);
  poly(g,dark,[0,0,-6,-12,-4,-15,4,-15,6,-12]);
  poly(g,rim,[-6,-12,-4,-15,1,-15,4,-11,0,0]);
  poly(g,lit,[-6,-12,-3,-15,-2+sin(r),-14,-2,-7]);
  poly(g,ink,[0,0,-.7,-9,.7,-9]);
  oval(g,0,-9,1.65,1.65,ink);
  if(!small){
    poly(g,lilac,[2,-37,3,-34,4,-21,2,-25]);
    for(var j=0;j<3;j++){
      var h=-35+j*5;
      poly(g,j===1?rim:lit,[-1,h,0,h-2,1,h,0,h+2]);
    }
    poly(g,white,[-6,-12,-2,-14,-4,-11]);
    oval(g,-.4,-8.6,.62,.5,silver?ice:pink);
  }
  g.restore();
}
function target(a,v){
  if(a.end)return a.end.x!=null?a.end:a;
  var w=v.vu[a.tid];
  return w&&!w.gone&&!w.u.veil?{x:w.x*16+8,y:w.y*16+7}:a;
}
// 번진 자국은 타격 지점에 남긴다. 마지막 두 획은 고개가 서로 반대인 긴 삐침이다.
function swipe(g,b,s,d,small,still){
  var last=b.i>=6,z=last?1.22:1,fade=1-ramp((d-(last?.2:.04))/(last?.25:.14));
  if(!b.hit||fade<=0)return;
  var u=still?1:out(d/.095),w=(last?8:5)*fade,m=b.i%3;
  place(g,b.x,b.y,0,z);g.scale(s,1);g.globalAlpha*=fade;
  var x=(last?39:28)*u,y=(last?23:12+m*4)*u,col=b.i%2?ice:pink;
  g.rotate((m-1)*.11);
  stroke(g,-31,-18,x,y,2,w+3,col,lilac);
  stroke(g,-32,-19,x,y,-1,w,ink,blue);
  if(!small){
    stroke(g,-18,-14,x+5,y,4,1.25,white,white);
    for(var i=0;i<5;i++){
      var q=out((d+.015)/(.12+i*.03)),dx=x+q*(3+i*3),dy=y+q*(i%2?i+2:-i*2);
      oval(g,dx,dy,(i%3+1)*.85,.9+i%2,ink);
      oval(g,dx-.5,dy-.6,.65,.4,col);
    }
  }
  g.restore();
}
// 다음 타격 직전까지만 예정 시각을 쓴다. 두 펜이 한꺼번에 맞는 프레임도 각자의 펜촉을 맞춘다.
function twins(g,a,v,t,small,still){
  var n=a.taps.length,now=v.gclk,i;
  for(i=n-1;i>=0;i--){
    var b=a.taps[i],d=now-b.at;
    if(d>.46||small&&i<n-2)break;
    swipe(g,b,(i%2?-1:1)*a.s,d,small,still);
  }
  var dest=target(a,v),split=still?1:out(t/a.plan[0]),after=a.end?now-a.end.at:0;
  for(i=0;i<2;i++){
    var s=(i?-1:1)*a.s,k=n+(n%2===i?0:1),prev=a.taps[k-2];
    var age=prev?now-prev.at:1,lead=still||k>=a.plan.length?0:ramp((t-a.plan[k]+.086)/.086);
    var reach=still?0:age<.072?1+out(age/.072):2*(1-ramp((age-.072)/.1));
    if(k>=a.plan.length&&age>.072&&!still)reach=2+.44*out((age-.072)/.24);
    var u=lead+reach-1,arc=reach>0&&!still&&age>.072&&k<a.plan.length?sin(pi*reach*.5):0;
    var x=dest.x+s*22*u,y=dest.y+14*u-25*arc;
    if(prev&&age<.072&&prev.hit&&!still){x=prev.x+s*22*u;y=prev.y+14*u;}
    var fade=1-ramp((after-.12)/.26);
    if(!fade)continue;
    g.save();g.globalAlpha*=fade;
    pen(g,a.ox+(x-a.ox)*split,a.oy+(y-a.oy)*split,-s*(.85-.21*u)*split,
      (small?.72:1)*(.55+.45*split),i===1,small);
    g.restore();
  }
}
// 세 겹의 불. 바깥은 갈라지는 자주색, 가장 뜨거운 안쪽은 먹빛으로 남긴다.
function flame(g,x,y,w,h,t,phase,small){
  var k=sin(t*15+phase),l=cos(t*11+phase);
  g.save();g.translate(x,y);g.scale(w,h);
  for(var i=0;i<3;i++){
    g.save();g.scale(1-i*.14,1-i*.097);g.fillStyle=i===0?pink:i===1?violet:ink;
    g.beginPath();g.moveTo(-.1,.04);
    g.bezierCurveTo(-1.1,.03,-1.1,-.22,-.85+k*.16,-.59);
    g.quadraticCurveTo(-.84,-.4,-.47,-.38);
    g.bezierCurveTo(-.68+k*.19,-.66,.32,-.72,-.27+.46*l,-1);
    g.bezierCurveTo(.81,-.74,.13,-.58,.56,-.39);
    g.quadraticCurveTo(.89,-.5,.8+.18*k,-.71);
    g.bezierCurveTo(1.28,-.39,1.13,.04,-.1,.04);g.fill();
    g.restore();
  }
  if(!small){
    poly(g,lilac,[-.63,-.33,-.5,-.18,-.13,-.08,-.46,-.1]);
    poly(g,ivory,[.49,-.3,.54,-.18,.25,-.08]);
  }
  g.restore();
}
// 원고지 한 장. 격자 위로 글줄이 끊어지고, 접힌 모서리에서 뒷장이 드러난다.
function sheet(g,hot,t,j,small){
  poly(g,ink,[-10,-13,5,-13,10,-8,10,14,-10,14]);
  poly(g,hot?'#ffc08c':ivory,[-9,-12,5,-12,9,-8,9,13,-9,13]);
  poly(g,hot?red:'#d9998e',[4,-12,9,-7,4,-7]);
  poly(g,white,[-9,-12,4,-12,4,-10,-8,-10,-8,11,-9,13]);
  g.fillStyle=red;g.fillRect(-7,-9,7,2);
  if(!small){
    g.beginPath();
    for(var i=0;i<=4;i++){
      g.moveTo(-7,-5+i*3.7);g.lineTo(7,-5+i*3.7);
      g.moveTo(-7+i*3.5,-5);g.lineTo(-7+i*3.5,9.8);
    }
    g.lineWidth=.56;g.strokeStyle='#c77669';g.stroke();
  }
  // 먹빛 세 줄은 겹치지 않으므로 종이 한 장마다 한 번에 채운다.
  g.fillStyle=blue;g.beginPath();
  for(var m=0;m<3;m++)g.rect(-6,-4+m*3.7,12-((m+j)%3)*3,1.65);
  g.fill();
  g.fillStyle=red;g.fillRect(3,6,3,3);
  if(hot)flame(g,0,13,8,12+12*hot,t,j,small);
}
function circle(g,a,v,t,small,still,front){
  var b=target(a,v),d=a.end?v.gclk-a.end.at:0;
  if(d>.25)return;
  var clock=still?0:t,n=small?3:6;
  for(var j=0;j<n;j++){
    var r=clock*2.3+j*2*pi/n+.28,y=sin(r),x=cos(r);
    if((y>0)!==front)continue;
    var u=still?1:out((t-j*.013)/.23);if(u<=0)continue;
    var close=still?0:ramp((t-a.plan[8])/.56);
    var dx=x*(43-12*close),dy=-10+y*29+3*sin(9*clock+j);
    var heat=a.taps[small?j*3:j%3*3+(j>2?1:0)];
    var hot=heat&&heat.hit?still?.72:out((v.gclk-heat.at+.04)/.22):0;
    var peel=still?0:out(d/.26);
    place(g,a.ox+(b.x-a.ox+dx*a.s)*u+15*x*peel,a.oy+(b.y-a.oy+dy)*u-21*peel-18*sin(pi*u),
      a.s*(x*.24+.16*sin(6*clock+j)+x*peel),(.8+.14*y)*u);
    g.globalAlpha*=1-ramp(d/.25);g.scale(.82+.18*cos(r*2),1);
    sheet(g,hot,clock,j,small);
    g.restore();
  }
}
// 아홉 불씨는 찍힌 자리마다 솟고, 마지막 한 타가 확인된 자리에서만 기둥을 세운다.
function pyre(g,a,v,t,small,still){
  var b=target(a,v),clock=still?0:t,d=a.end?v.gclk-a.end.at:0;
  if(d>.63)return;
  for(var i=a.taps.length-1;i>=0;i--){
    var h=a.taps[i],age=v.gclk-h.at;if(age>.19)break;
    if(!h.hit||h===a.end||small&&i!==a.taps.length-1)continue;
    var k=still?.8:1-ramp(age/.19);
    flame(g,h.x+((i%3)-1)*6*a.s,h.y+6,6*k,11+10*k,clock,i,small);
  }
  if(a.end&&a.end.hit){
    var u=still?.75:out((d+.015)/.19),cool=still?0:ramp((d-.19)/.44);
    place(g,b.x,b.y+8,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.28)/.35);
    for(i=-1;i<=1;i+=2){
      place(g,i*(13+5*u),0,i*.32,1);
      flame(g,0,0,10*u,(40+5*i)*u*(1-.56*cool),clock,i,small);g.restore();
    }
    flame(g,0,0,19*u,73*u*(1-.42*cool),clock,3,small);
    if(!small)for(i=0;i<10;i++){
      var q=(i*.37+d*1.9)%1;
      place(g,(i%2?1:-1)*(20+i*2+q*7),4-q*63,q*4+i,1-q*.73);
      poly(g,i%2?pink:ivory,[-2,-3,2,-2,2,3,-1,2]);
      poly(g,i%2?white:red,[-2,-3,2,-2,-1,0]);g.restore();
    }
    g.restore();
  }
  // 종이가 모이면 펜을 세운 뒤 낙하한다. 꽂은 뒤에는 펜촉부터 불 속에 잠긴다.
  var draw=still?1:ramp((t-a.plan[8]+.05)/.22),drop=still?0:ramp((t-a.span+.23)/.23);
  if(draw>0&&d<.24){
    g.save();g.globalAlpha*=draw*(1-ramp((d-.07)/.17));
    pen(g,b.x+15*a.s*(1-drop),b.y-21+21*drop+(still?0:7*out(d/.15)),
      a.s*(.63-.5*drop),(.81+.47*drop)*(small?.78:1),false,small);
    g.restore();
  }
}
X.kind('quillTip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN;
  if(a.big){
    pyre(g,a,v,t,small,still);
    circle(g,a,v,t,small,still,true);
  }else twins(g,a,v,t,small,still);
}});
// 바닥에 번진 잉크가 식으면서 가장자리만 먼저 말라 간다. 단독 그림에는 바닥과 펜촉만 쓴다.
X.kind('wi_kr_sooyoung',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var small=a?M.compact(v):p.lean,still=a?v.calmN:p.still,b=a?target(a,v):{x:x,y:y};
  var t=a?v.gclk-a.at:f*p.dur,d=a&&a.end?v.gclk-a.end.at:0;
  if(a&&a.big)circle(g,a,v,t,small,still,false);
  if(d>.73)return;
  if(!a)pen(g,x,y,p.dx*.75,p.up?1:.8,false,small);
  var pool=a&&a.end&&a.end.hit,wet=pool?(still?.68:out(d/.23)):0;
  var z=(still?1:out(t/.15))*(small?.7:1);
  place(g,b.x,b.y+7,0,z);g.scale(a?a.s:1,1);
  g.globalAlpha*=.74*(1-ramp((d-.23)/.5));
  var r=13+14*wet;
  oval(g,0,0,r,4+4*wet,violet);oval(g,0,0,r-2,3+4*wet,ink);
  stroke(g,-10,1,3,2,3,1.3,lilac,white);
  for(var i=-1;i<=1;i+=2){
    g.fillStyle=pink;g.fillRect(i*(r+1),-1,2,1.5);
    if(!small&&pool){
      stroke(g,i*7,0,i*(r+18),5*i,-7,6*wet,ink,violet);
      oval(g,i*(r+8),-4*i,3,1.45,ink);
    }
  }
  g.restore();
}});
// 공격이 약해진 동안 손목에 매단 작은 잉크 방울. 다른 상태의 표식은 덮지 않는다.
function smudge(g,a,w,v){
  var q=w.hit&&!v.calmN?sin(pi*w.hit.t):0;
  place(g,6,-7,0,1);
  poly(g,ink,[-3,-2,2,-3,3,-1,-2,1]);
  poly(g,a.big?pink:ice,[-2,-1.5,2,-2,1,-1,-2,0]);
  g.translate(1,3*q);
  poly(g,ink,[0,-1,-2,2,-2,3,0,4,2,3,2,2]);
  oval(g,-.6,2,.74,.85,lilac);
  g.restore();
}
M.solo.sooyoung={floor:1,delay:.06,span:.73,
  scene:function(g,p){
    var a=p.quill;if(!a||a.cut||a.end)return;
    stroke(g,a.ox,a.oy+6,p.tx,p.ty+5,10,2.2,blue,lilac);
  },
  draw:function(g,p,t){
    var a=p.quill;if(!a||a.cut||!a.end||!a.end.hit)return;
    // 게이지가 실제로 줄면 검은 불에서 금빛 가루가 빠져나온다.
    if(a.loss)for(var j=0;j<4;j++){
      var s=(j%2?-1:1)*a.s,k=out(t);
      stroke(g,a.end.x+12*s,a.end.y-15,a.end.x+s*(24+5*j)*k,a.end.y-39*k+7*j,
        -18*s,3*(1-t),gold,ivory);
    }
    if(a.jump)for(var i=0;i<3;i++){
      var x=a.jump.x,y=a.jump.y,h=out(t+i*.065);
      place(g,x+a.s*(i-1)*(7+9*h),y-14*h+5*i,(i-1)*.7+t,.38*(1-.55*t));
      sheet(g,0,0,i,true);g.restore();
    }
  }
};
})(DS);
