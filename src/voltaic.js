// 한 바퀴는 점점 빨라지고 두 바퀴는 반대로 돈다. 굴러간 길과 실제로 옮겨 선 자리는 따로 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#221627',rust='#812138',red='#d52729',fire='#ff681a',
    brass='#a65021',gold='#ffbc26',sun='#ffef67',cream='#fffab7',white='#fffef3',
    blue='#2f4269',steel='#91a6bc',ice='#d5faff',jade='#33c891',mint='#adffcb';
function read(c,ev,i){
  var a=c.voltaic,e=ev[i],v=c.V,ids=e.ids||[],prev,heal=0,hit=[],block=[];
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid)return;
  a.n++;
  if(e.last)a.end={at:v.gclk};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='blink'&&e.last&&c.v)a.jump={x:c.v.x*16+8,y:c.v.y*16+8,tx:h.x*16+8,ty:h.y*16+8};
      if(a.big&&prev&&h.t==='heal'&&h.v>0&&!h.drain){
        // 보호막에 막힌 뒤에도 실제로 체력이 찰 수 있다. 한꺼번에 찬 양은 한 줄기로 돌려보낸다.
        if(!heal&&(!a.sips.length||v.gclk-a.sips[a.sips.length-1].at>=.13)){
          if(a.sips.length===3)a.sips.shift();
          a.sips.push({at:v.gclk,x:prev.x*16+8,y:prev.y*16+5});
        }
        heal+=h.v;prev=null;
      }
      continue;
    }
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(!w.u.veil&&h.v>0){
      if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&(!h.series||h.series===c.qid)){
        hit.push(h.id);prev=w;
      }else if(h.t==='shd'){block.push(h.id);prev=w;}
    }
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var sign=M.activeStatus(c,w,ev,i,a.power);
      if(sign){
        M.clasp(c,w,'st','mark',contact);w.seam.full=sign.t;a.mark.push(h.id);
      }
    }
  }
  // 여든 번 친 기록을 표식이 풀릴 때까지 쌓지 않는다. 마지막으로 닿은 사람만 전극으로 잇는다.
  if(e.last)a.end.hit=hit.length;
  a.hits+=hit.length;a.blocked+=block.length;a.heal+=heal;
  if(hit.length||block.length)a.touch={at:v.gclk,hit:hit,block:block};
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    if(hit.length)c.boom(a.big?'thunderBig':'thunder').shake(a.big?.36:.26).stop(a.big?.065:.042);
    else if(block.length)c.sfx('guard');
    if(!c.calm&&a.jump)c.light(a.jump.tx/16-.5,a.jump.ty/16-.5,35,sun,.55,.33);
  }else if(hit.length&&v.gclk-a.sound>.16){
    c.sfx(a.big?'zap':'swoosh');a.sound=v.gclk;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('flash',big),{guest:'flash',tier:big?5:4,own:1,
    motion:big?'두 바퀴를 엇갈려 돌리고 번개를 거두기':'번개 바퀴를 굴려 점점 빨리 치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(gold).sfx('zap');
      var f=c.e.from||[c.ux,c.uy],m=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
      var a=M.bindCast(c,'voltaic',read,{big:big,power:m.p,source:c.v,span:c.e.dur,s:c.u.face<0?-1:1,
        x:f[0]*16+8,y:f[1]*16+8,n:0,hits:0,blocked:0,heal:0,sips:[],mark:[],sound:c.V.gclk});
      M.windup(c,'sink',big?.12:.18,3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('voltaic',{a:a,L:0,dur:a.span+1.09});
      c.fx('voltaic',{a:a,L:1,dur:a.span+1.09});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function arc(g,r,start,end,width,color){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(0,0,r,start,end);g.stroke();
}
// 표식의 두 전극은 걸음에 기울고, 내지를 때 벌어지고, 맞을 때 맞닿아 작은 불똥을 튀긴다.
function contact(g,a,w,v,front,name,pose,step){
  var still=v.calmN,k=sat(w.u.st.mark.t/w.seam.full);
  var walk=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var punch=still||!w.lunge?0:sin(pi*w.lunge.t);
  var hit=still||!w.hit?0:1-ramp(w.hit.t);
  var spark=still?0:.24*sin((v.gclk-a.end.at)*8+w.bob),gap=.34+.49*punch-.32*hit;
  place(g,-4.1-punch+hit,-4.7+.71*walk+spark,.21*walk-.43*punch+.6*hit,.72+.12*k);
  g.globalAlpha*=.55+.45*ramp(k*4);
  for(var j=-1;j<=1;j+=2){
    place(g,0,1,j*gap,1);g.scale(j,1);
    poly(g,ink,[0,2,3,1,4,-3,1,-5,1,-3,2,-2,0,0]);
    poly(g,a.big?gold:red,[0,1,2,.3,3,-3,1,-4,2,-2]);
    box(g,1,-4,1.8,1.5,a.big?white:sun);g.restore();
  }
  box(g,-1.8,-.6,3.6,3.6,ink);box(g,-1,0,2,2,hit?white:gold);
  if(hit>.05){
    for(var i=-1;i<=1;i+=2)stroke(g,0,-2,6*i*hit,-5-3*hit,i*3,2.4*hit,fire,cream);
  }else if(a.big)box(g,-.67,-3+spark,1.34,2.3,white);
  g.restore();
}
// 바깥 철테와 안쪽 구리 날개는 서로 다른 속도로 돈다. 속도를 올리면 날개 끝의 걸쇠가 풀린다.
function wheel(g,angle,open,cold,small){
  var rim=cold?steel:red,face=cold?white:gold,shade=cold?blue:rust;
  arc(g,10,0,tau,6.2,ink);arc(g,10,0,tau,3.6,shade);
  arc(g,10.9,0,tau,1.4,face);
  for(var i=0;i<4;i++){
    place(g,0,0,angle+i*pi/2,1);
    arc(g,9.7,0,1.12,2.4,rim);
    if(!small){
      place(g,10.8,3.5,-.38*open,1);
      poly(g,ink,[-1,-2,5,-4,4,1,1,5,-2,5]);
      poly(g,rim,[0,-1,4,-3,3,1,0,4,-1,4]);
      poly(g,face,[3,-2,4,-3,3,1,0,4]);g.restore();
    }
    g.restore();
    place(g,0,0,i*pi/2-angle*.63,1);
    poly(g,ink,[0,-2,7,-7,10,-4,8,2,5,5,5,1,1,3]);
    poly(g,brass,[1,-2,7,-6,9,-4,7,2,6,-1,2,2]);
    poly(g,face,[2,-2,7,-6,9,-4,6,-4,3,1]);g.restore();
  }
  poly(g,ink,[-5,-2,-2,-5,2,-5,5,-2,5,2,2,5,-2,5,-5,2]);
  poly(g,rim,[-4,-1,-1,-4,1,-4,4,-1,4,1,1,4,-1,4,-4,1]);
  box(g,-2,-2,4,4,sun);box(g,-2,-2,2,2,white);
  arc(g,12.1,3.47,4.73,1.26,white);
}
// 짧은 길도 같은 꺾임으로 잇되, 멀리 떨어진 적 사이에는 가는 줄기를 쓴다.
function spark(g,x,y,tx,ty,bend,width,cold){
  var dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
  if(d<2||width<.05)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  var k=Math.min(7,d*.19)*bend;
  g.lineJoin='bevel';g.beginPath();g.moveTo(0,0);
  g.lineTo(.28*d,k*.77);g.lineTo(.42*d,-k*.69);g.lineTo(.56*d,k);
  g.lineTo(.71*d,-k*.25);g.lineTo(d,0);
  g.lineWidth=width*3.8;g.strokeStyle=cold?blue:rust;g.stroke();
  g.lineWidth=width*2.45;g.strokeStyle=cold?ice:gold;g.stroke();
  g.lineWidth=width;g.strokeStyle=white;g.stroke();g.restore();
}
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 전장 밖의 대상 때문에 바퀴가 화면 가장자리로 날아가지 않게 한다.
function track(v,a){
  var b=a.touch,left=Infinity,right=-Infinity,top=Infinity,foot=-Infinity;
  if(!b)return;
  var ids=b.hit.length?b.hit:b.block;
  for(var i=0;i<ids.length;i++){
    var w=seen(v,ids[i]);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+8;
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);foot=Math.max(foot,y);
  }
  if(right<left)return;
  return {x:(left+right)*.5,y:(top+foot)*.5+1,rx:(right-left)*.57+18,ry:(foot-top)*.54+13};
}
// 바퀴 뒤에 남는 두께가 다른 바퀴 자국. 가장 앞쪽은 뜨겁고 뒤로 갈수록 식는다.
function trail(g,r,angle,dir,span,cold,small){
  if(span<.01)return;
  g.save();g.translate(r.x,r.y);g.scale(r.rx,r.ry);g.rotate(angle);g.scale(1,dir);
  function band(start,width,c){
    var t=-start*span,q=width/r.rx;
    g.fillStyle=c;g.beginPath();g.arc(0,0,1+q,t,0);g.lineTo(1-q,0);
    g.arc(0,0,1-q,0,t*.71,true);g.closePath();g.fill();
  }
  band(1,3.5,cold?blue:rust);band(.87,2.6,cold?steel:red);
  band(.68,1.53,cold?ice:gold);band(.59,.65,white);
  if(!small)for(var n=0;n<5;n++){
    var k=.18*n+.26;
    g.strokeStyle=n%2?sun:white;g.lineWidth=.9/r.rx;
    g.beginPath();g.arc(0,0,1.19,-k*span,-k*span+.1);g.stroke();
  }
  g.restore();
}
function strike(g,v,a,x,y,t,small,idx){
  var b=a.touch;if(!b)return;
  var k=1-ramp((v.gclk-b.at)/.18),h=b.hit.length?b.hit:b.block;
  var w=seen(v,h[(Math.floor(a.n/(a.big?6:2))+idx)%h.length]);
  if(w&&k){
    var tx=w.x*16+8,ty=w.y*16+7;
    spark(g,x,y,tx,ty,sin(t*25+idx),k*(small?.76:1.22),!b.hit.length||idx);
    if(!small&&b.hit.length)for(var i=0;i<3;i++){
      var u=t*10+i*tau/3;
      stroke(g,tx,ty,tx+cos(u)*12,ty+sin(u)*12,2,3*k,fire,cream);
    }
  }
}
function returnLight(g,a,v,w){
  for(var i=0;i<a.sips.length;i++){
    var p=a.sips[i],t=sat((v.gclk-p.at)/.33);if(t>=1)continue;
    var q=ramp(t),x=p.x+(w.x*16+8-p.x)*q,y=p.y+(w.y*16+5-p.y)*q-sin(pi*t)*14;
    stroke(g,x-8*a.s,y-3,x,y,5,3*sin(pi*t),jade,mint);
    box(g,x-1.25,y-1.25,2.5,2.5,white);
  }
}
// 마지막으로 실제 맞은 자리에서 바퀴 자국이 위로 감긴다. 아래부터 풀려나가며 끝이 가늘어진다.
function spiral(g,a,r,d,cold){
  var hi=out(d/.50),lo=ramp((d-.49)/.59);
  if(hi<=lo)return;
  var dir=cold?-a.s:a.s,size=(a.big?76:67),wide=Math.min(47,Math.max(32,r.rx+4));
  var phase=dir*(d*14+pi*(cold?0:1)),steps=Math.ceil(80*(hi-lo));
  var wideEnd=1+lo*.55,u,theta,radius;
  g.save();g.translate(r.x,r.y+9);
  g.globalAlpha*=out(d/.19)*(1-ramp((d-.71)/.35));
  g.lineJoin='round';g.beginPath();
  for(var j=0;j<=steps;j++){
    u=lo+(hi-lo)*j/steps;
    theta=phase+dir*u*tau*(a.big?2:2.65);
    radius=wide*wideEnd*(1-.54*sin(pi*u)-u*.16)*(cold?.81:1);
    g.lineTo(cos(theta)*radius,-size*u+sin(theta)*radius*.24);
  }
  g.lineWidth=(cold?5:7)*(1-.56*lo);g.strokeStyle=cold?blue:rust;g.stroke();
  g.lineWidth*=.75;g.strokeStyle=cold?steel:gold;g.stroke();
  g.lineWidth*=.48;g.strokeStyle=cold?white:cream;g.stroke();
  var x=cos(theta)*radius,y=-size*u+sin(theta)*radius*.24;
  place(g,x,y,theta,.46*(1-lo));wheel(g,theta,1,cold,true);g.restore();
  g.restore();
}
X.kind('voltaic',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,t=still?.25:v.gclk-a.at;
  var d=a.end?v.gclk-a.end.at:0,fade=ramp((d-.26)/.43);
  var r=still?null:track(v,a),q=sat(t/a.span);
  if(!r&&!v.onScreen(w.x,w.y))return;
  if(!p.L&&!small&&!still&&r&&a.end&&a.end.hit){
    spiral(g,a,r,d,false);if(a.big)spiral(g,a,r,d,true);
  }
  if(fade>=1)return;
  g.save();g.globalAlpha*=1-fade;
  if(!p.L&&a.jump&&!still){
    // 실제로 이동할 곳이 생긴 경우만 양쪽 발밑에 그을린 선을 잇는다.
    var z=a.jump,k=1-ramp(d/.49);
    stroke(g,z.x,z.y+6,z.tx,z.ty+6,10*a.s,9*k,rust,fire);
    spark(g,z.x,z.y+6,z.tx,z.ty+6,sin(t*17),1.7*k,false);
  }
  if(p.L&&!still&&!small&&a.big)returnLight(g,a,v,w);
  var speed=a.big?2.28*q:1.36*q*(.43+.57*q),spin=speed*tau+(still?0:1.72*out(d/.37));
  var open=r?out(t/.22):0,release=still?0:ramp((d-.05)/.4);
  for(var i=0;i<(a.big?2:1);i++){
    var dir=i?-a.s:a.s,angle=(i?0:pi)+dir*spin;
    var ox=(still?w.x*16+8:a.x)+dir*10,oy=still?w.y*16+12:a.y+4;
    var x=r?ox+(r.x+r.rx*cos(angle)-ox)*open:ox;
    var y=r?oy+(r.y+r.ry*sin(angle)-oy)*open:oy;
    x+=(w.x*16+8-x)*release;y+=(w.y*16+12-y)*release;
    if(!p.L){
      if(r&&!still){
        trail(g,r,angle,dir,(a.big?2.25:3.25)*open*(1-release),i,small);
        strike(g,v,a,x,y,t,small,i);
      }else stroke(g,x-9,y+5,x+9,y+5,4,3,i?ice:red,cream);
    }else{
      place(g,x,y,0,(.37+.34*open)*(1-.66*release));
      wheel(g,dir*(t*16+spin*1.35),open,i,small);g.restore();
    }
  }
  g.restore();
}});
M.solo.flash={floor:1,delay:.05,span:.77,
  scene:function(g,p){
    var a=p.voltaic,w=a&&a.source;if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end||!a.hits)return;
    // 빠른 박자를 모두 겹치지 않고 남은 불씨만 바닥으로 튕긴다.
    for(var i=0;i<4;i++){
      var t=(p.t*4+i*.25)%1,x=p.x-a.s*(4+15*t),y=p.y+6;
      stroke(g,x,y,x-a.s*7,y-6*sin(t*pi),3,2*(1-t),red,gold);
    }
  },
  draw:function(g,p,t,v){
    var a=p.voltaic,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    for(var i=0;i<a.mark.length;i++){
      var o=seen(v,a.mark[i]),r=o&&M.worn(v,o,'seam');if(!r||r.a!==a)continue;
      var q=sat(1.22*t-i*.06),k=sin(q*pi),x=o.x*16+8,y=o.y*16+9;
      if(k<=.01)continue;
      var u=tau*(q+i*.25),tx=x+cos(u)*17*k,ty=y+sin(u)*12*k;
      spark(g,tx,ty,x,y,cos(u),k,!!(i%2));
      place(g,tx,ty,u,.34*k);wheel(g,u,k,!!(i%2),true);g.restore();
    }
  }
};
})(DS);
