// 먼저 떨어지는 쇳덩이와 풀리는 붕대. 차올릴 때는 바람이 뒤집히고 내리찍을 때는 바닥에서 꽃이 핀다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp;
var ink='#1e1431',iron='#46435f',steel='#a2aec3',white='#fffef0',cream='#ffe6b5';
var brass='#a56035',gold='#ffbc3c',sun='#fffc98',green='#0c623f',mint='#67ffae';
var jade=[green,'#22c377',mint],fire=['#931334','#ff4334','#ffb833'],bloom=[brass,gold,sun];
function read(c,ev,i){
  var a=c.heels,v=c.V,e=ev[i],n=a.taps.length,b={at:v.gclk,hits:[],n:n};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.v>0&&h.by===a.id)a.gifts.push({id:h.id,n:h.v});
      if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+13};
      continue;
    }
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0&&!w.u.dead&&w.u.buffs.def&&w.u.buffs.def.p===h.p){
      M.clasp(c,w,'buffs','def',split);a.cracks.push(h.id);
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom(a.big?'quakeHit':'slam').shake(a.big?.38:.23).stop(a.big?.079:.047);
    if(!c.calm)c.light(b.hits[0].x/16-.5,b.hits[0].y/16-.5,38,a.C[1],.66,.24);
  }else if(!(n%4))c.sfx('kick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rocklee',big),{tier:big?5:4,guest:'rocklee',own:1,
    motion:big?'붉은 소용돌이로 내려찍고 아군에게 꽃잎 보내기':'발목의 추를 떼고 붕대를 풀어 차올리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.16).castPose(big?gold:mint).sfx('swoosh');
      var a=M.bindCast(c,'heels',read,{big:big,C:big?fire:jade,ox:c.ux*16+8,oy:c.uy*16+8,
        s:c.u.face<0?-1:1,span:c.e.dur,plan:M.beatTimes(c.S),taps:[],gifts:[],cracks:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('wi_opn_rocklee',{a:a,dur:a.span+.94});
        c.fx('heelBoot',{a:a,dur:a.span+.94});
      }
    },cancel:M.cancelCast
  });
});
// 버클을 따라 갈라진 흉갑은 방어 약화가 남은 동안 맞을 때마다 조금 더 벌어진다.
function split(g,a,w,v){
  var t=v.calmN||!w.hit?0:sin(pi*w.hit.t);
  place(g,5,-6,0,1);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.translate(.5+t,0);
    poly(g,ink,[0,-4,4,-3,4,1,0,4,1,0,0,-1]);
    poly(g,steel,[1,-3,3,-2,3,1,1,2,2,0,1,-1]);
    poly(g,a.C[2],[0,-3,1,-1,2,0,1,3,1,0,0,-1]);g.restore();
  }
  g.restore();
}
// 쐐기 모양 밑창과 옆으로 휘는 금속 코. 발목 붕대는 거꾸로 감긴 층을 섞는다.
function boot(g,C,small,curl){
  // 벗겨진 붕대 한쪽은 버클에 남아 회전 방향으로 감긴다.
  if(curl!=null){
    var y=-14+curl*8;
    stroke(g,-11,-14,-42,y,-16*curl,7,ink,brass);
    stroke(g,-11,-14,-41,y,-16*curl,5,cream,white);
    if(!small)stroke(g,-9,-13,-31,y+5,-3+12*curl,3,brass,cream);
  }
  poly(g,ink,[-17,-18,-1,-18,2,-8,11,-6,18,-7,22,-3,20,3,11,7,-17,6]);
  poly(g,C[0],[-15,-16,-3,-16,0,-7,10,-4,18,-6,20,-2,16,2,-15,2]);
  poly(g,C[1],[-15,-8,-2,-10,2,-5,16,-3,14,0,-8,-2,-15,0]);
  poly(g,iron,[-15,1,12,2,19,-1,18,2,11,5,-15,4]);
  poly(g,steel,[-15,1,12,2,19,-1,14,3,-15,3]);
  poly(g,gold,[9,-5,17,-6,20,-3,19,-1,12,1]);
  poly(g,sun,[11,-5,17,-6,20,-3,14,-4]);
  poly(g,brass,[-16,-16,-2,-17,-1,-9,-15,-7]);
  poly(g,cream,[-16,-16,-2,-17,-2,-14,-16,-13]);
  poly(g,white,[-15,-12,-2,-14,-2,-11,-15,-9]);
  poly(g,cream,[-15,-15,-1,-11,-1,-9,-16,-12]);
  poly(g,ink,[-14,-4,-10,-9,-5,-5,-10,0]);
  poly(g,gold,[-13,-4,-10,-7,-7,-5,-10,-1]);
  poly(g,white,[-12,-4,-10,-7,-10,-3]);
  if(!small)for(var j=0;j<3;j++){
    var x=-6+j*4;
    poly(g,C[2],[x,-7,x+3,-6,x,-1,x-2,-2]);
  }
}
// 바닥에 남은 쇠추 두 개와 바닥을 긁고 멈추는 버클.
function weight(g,C){
  poly(g,ink,[-10,-6,-7,-9,7,-9,10,-6,10,4,7,8,-7,8,-10,4]);
  poly(g,iron,[-8,-5,-6,-7,6,-7,8,-5,8,4,5,6,-6,6,-8,3]);
  poly(g,steel,[-8,-5,-6,-7,6,-7,8,-5,5,-4,-6,-4]);
  poly(g,C[0],[-8,-2,8,-3,8,3,-8,4]);
  poly(g,C[1],[-8,-2,8,-3,8,-1,-8,1]);
  poly(g,gold,[-3,-4,3,-4,3,3,-3,3]);poly(g,ink,[-1,-2,1,-2,1,1,-1,1]);
}
function petal(g,x,y,r,k,C){
  place(g,x,y,r,k);
  poly(g,C[0],[0,0,2,-9,10,-13,10,-4,6,-1]);
  poly(g,C[1],[0,0,4,-9,10,-13,8,-6,6,-3]);
  poly(g,C[2],[1,0,5,-8,9,-11,6,-5]);g.restore();
}
function blossom(g,C,k,small){
  for(var i=0;i<(small?5:8);i++){
    var r=i*2*pi/(small?5:8);
    place(g,0,0,r,k);
    poly(g,ink,[1,0,10,-3,18,-1,28,-6,16,2,10,1,5,4]);
    poly(g,C[1],[1,0,11,-2,17,0,8,0,5,2]);
    petal(g,8,0,.75,.82,C);g.restore();
  }
}
X.kind('wi_opn_rocklee',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(!a){
    place(g,x,y,p.dx*.2,1);weight(g,p.up?fire:jade);
    g.fillStyle=white;g.fillRect(-6,-7,6,1);g.restore();return;
  }
  if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.85)return;
  var land=still?1:out((t+.02)/.29),dy=still?0:sin(land*pi)*14;
  g.save();g.globalAlpha*=1-ramp((d-.36)/.49);
  for(var i=-1;i<=1;i+=2){
    var xx=a.ox+i*(5+13*land),yy=a.oy+8;
    oval(g,xx,yy+1,8*land,2.4*land,ink);
    place(g,xx,yy-dy-4,i*(.54+land*2.8),.56);weight(g,a.C);g.restore();
  }
  if(a.end){
    var k=still?1:out((d+.035)/.26);
    for(i=0;i<a.end.hits.length;i++){
      var b=a.end.hits[i];place(g,b.x,b.y+6,0,1);g.scale(1,.51);
      blossom(g,a.C,k*(a.big?1.12:.87),small);g.restore();
    }
    if(a.jump){
      var h=a.jump;
      for(i=-1;i<=1;i+=2){
        stroke(g,h.x,h.y,h.x+i*23*k,h.y-5,-5,4,a.C[0],a.C[2]);
        petal(g,h.x+14*i*k,h.y-2,.43*i,k*.58,a.C);
      }
    }
  }
  g.restore();
}});
// 한 가닥씩 안팎으로 엇갈리는 붕대. 뒤쪽 매듭에서부터 폭이 늘다가 발끝에서 끊긴다.
function spiral(g,C,x,y,size,t,height,small){
  place(g,x,y,0,size);
  var count=small?12:22;
  for(var i=0;i<count;i++){
    var q=i/count,z=(i+1)/count;
    var a=t+q*4*pi,b=t+z*4*pi;
    var r=6+q*21,s=6+z*21;
    var x0=r*cos(a),y0=-height*q+sin(a)*r*.27,x1=s*cos(b),y1=-height*z+sin(b)*s*.27;
    var w=1.2+q*3.7,front=sin((a+b)*.5)>0;
    poly(g,front?ink:C[0],[x0,y0-w,x1,y1-w,x1,y1+w,x0,y0+w]);
    poly(g,front?cream:C[1],[x0,y0-w+.8,x1,y1-w+.8,x1,y1+w-.8,x0,y0+w-.8]);
    if(front&&!small)poly(g,white,[x0,y0-w+.8,x1,y1-w+.8,x1,y1,x0,y0]);
  }
  g.restore();
}
// 앞선 타격은 짧은 발차기 자국만 남긴다. 가장 최근에 맞은 적 한 명의 발끝만 크게 그린다.
function kick(g,a,b,q,small,still,lead){
  var C=a.C,s=a.s*(b.n%2?-1:1),main=b.n%b.hits.length;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],r=still?.46:out(q);
    place(g,h.x,h.y,0,i===main?1:.74);
    g.scale(s,1);g.rotate(a.big?(b.n%4)*.85-.8:-.18-.6*r);
    g.globalAlpha*=(lead?1:.45)*(1-ramp((q-.44)/.56));
    stroke(g,-22,8,15,-6,-20+9*r,9,C[0],C[1]);
    stroke(g,-25,5,18,-6,-17+8*r,3,C[2],white);
    poly(g,white,[-8,0,-2,-2,0,-9,2,-2,8,0,1,2,0,8,-2,1]);
    if(i===main&&lead){
      place(g,-14+21*r,8-15*r,-.04-.53*r,.73);boot(g,C,small,r*2-1);g.restore();
    }
    g.restore();
  }
}
function lift(g,a,h,d,small,still){
  var q=still?.76:out((d+.028)/.33),off=still?0:ramp((d-.22)/.33);
  place(g,h.x,h.y+5,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((d-.33)/.28);
  spiral(g,a.C,0,0,(.45+.61*q)*(1-.6*off),still?0:d*21,53,small);
  place(g,-7+10*q,-28*q-.5,-.13-1.14*q,.94*(1-off));
  boot(g,a.C,small,1-q*1.6);g.restore();
  g.restore();
}
function dive(g,a,h,t,d,small,still){
  var ready=still?1:ramp((t-a.span+.45)/.19),down=still?.59:ramp((t-a.span+.24)/.25);
  var off=still?0:ramp((d-.11)/.33),C=a.C;
  if(!ready||d>.44)return;
  place(g,h.x,h.y,0,1);g.scale(a.s,1);g.globalAlpha*=ready*(1-off);
  var wide=1.08-.29*down+.43*off;
  spiral(g,C,0,0,wide,still?0:-25*t,45-16*down,small);
  for(var i=-1;i<=1;i+=2){
    stroke(g,i*28,-47,i*7,-2,i*23,6,C[0],C[1]);
    stroke(g,i*26,-48,i*6,-2,i*23,2,gold,white);
  }
  place(g,11-11*down,-32+29*down,.44-.77*down,1.06);boot(g,C,small,down-.32);
  g.restore();g.restore();
}
// 처음 겨눴던 칸이 비었으면 꽃잎도 남지 않는다.
function finish(g,a,d,small,still){
  var C=a.C,u=still?.79:out((d+.025)/.28);
  if(d>.63)return;
  for(var i=0;i<a.end.hits.length;i++){
    var h=a.end.hits[i];
    place(g,h.x,h.y+3,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.22)/.41);
    for(var j=-1;j<=1;j+=2){
      stroke(g,0,1,j*(14+9*u),-16*u,j*11,6,C[1],white);
      petal(g,j*17*u,4-19*u,j*.46,u*.76,C);
      if(!small)petal(g,j*9*u,5-27*u,j*1.42,u*.49,C);
    }
    if(i)spiral(g,C,0,0,.48*u,still?0:26*d,25,small);
    g.restore();
  }
}
// 게이지가 찬 사람에게만 붉은 꽃잎이 돌아간다. 도착할 때 금빛으로 뒤집힌다.
function gifts(g,a,v,d,small,still){
  var q=still?1:ramp(d/.55);
  if(d>.84)return;
  var b=a.end.hits[0]||{x:a.ox,y:a.oy};
  for(var i=0;i<a.gifts.length;i++){
    var w=v.vu[a.gifts[i].id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+2,k=sin(q*pi),tx=b.x+(x-b.x)*q,ty=b.y+(y-b.y)*q-14*k;
    g.save();g.globalAlpha*=1-ramp((d-.55)/.29);
    if(!small&&k>.02)stroke(g,b.x,b.y,tx,ty,-18*k,4*k,brass,gold);
    for(var j=-1;j<=1;j+=2){
      place(g,tx+j*4,ty+3,0,1);g.scale(j,1);
      petal(g,0,0,.45*(1-q),.69,q<.78?fire:bloom);g.restore();
    }
    if(q>.82)poly(g,white,[tx-4,ty,tx-1,ty-1,tx,ty-6,tx+1,ty-1,tx+4,ty,tx,ty+4]);
    g.restore();
  }
}
X.kind('heelBoot',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  var latest=a.taps[a.taps.length-1],C=a.C;
  if(!a.end&&(!latest||!latest.hits.length)){
    var u=still?.5:out((t+.02)/Math.max(.08,a.plan[0]));
    place(g,a.ox,a.oy,0,1);g.scale(a.s,1);
    stroke(g,-22,3,16,-7,-26,8,C[0],C[1]);
    place(g,13*u,-6-7*u,-.49*u,.65);boot(g,C,small);g.restore();g.restore();
  }
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],age=v.gclk-b.at;if(age>.18)break;
    if(b===a.end||!b.hits.length||i<a.taps.length-2||small&&b!==latest)continue;
    kick(g,a,b,still?.39:age/.18,small,still,b===latest);
  }
  var h=latest&&latest.hits[0];
  if(h&&a.big)dive(g,a,h,t,d,small,still);
  if(!a.end)return;
  if(h&&!a.big&&d<.61)lift(g,a,h,d,small,still);
  finish(g,a,d,small,still);
  if(a.gifts.length)gifts(g,a,v,d,small,still);
}});
M.solo.rocklee={floor:1,delay:.04,span:.81,
  scene:function(g,p){
    var a=p.heels;if(!a||a.cut||a.end)return;
    var h=a.taps[a.taps.length-1];
    if(!h)return;
    for(var i=0;i<h.hits.length;i++){
      var b=h.hits[i];
      stroke(g,a.ox,a.oy+6,b.x,b.y+6,9+i*4,2,a.C[0],a.C[2]);
    }
  },
  draw:function(g,p,t,v){
    var a=p.heels;if(!a||a.cut||!a.end)return;
    var q=out(t);
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i];
      for(var s=-1;s<=1;s+=2){
        var z=s*(q*26+5),k=sin(pi*t);
        petal(g,h.x+z,h.y+6-28*k,s*q*pi,.68*(1-.64*q),fire);
      }
    }
  }
};
})(DS);
