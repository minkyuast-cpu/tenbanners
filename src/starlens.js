// 선덕여왕. 첨성대 창으로 들어오는 두 별과 하늘 한가운데 이어지는 다섯 별.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#181631',night='#22215a',blue='#4354a6',violet='#bca5ff',sky='#96cfff',white='#fffde1';
var gold='#ffcd55',bronze='#ad5828',stone='#c0b09c',edge='#77728a',jade='#09a783',mint='#8cffe0';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gem(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,ink,[0,-1.2,.47,-.46,1.1,0,.47,.46,0,1.2,-.47,.46,-1.1,0,-.47,-.46]);
  B.spark(g,0,0,1,c,1);B.spark(g,0,0,.58,white,1);g.restore();
}
// 휴대폰 도감은 머리 위가 짧다. 아군의 체력과 회복량이 비는 옆자리에만 하늘을 편다.
function seat(v,x,y){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var s=x-l<=w*.5?1:-1;
  if(h>160&&t+h-y>84)y+=37;
  return [Math.max(l+32,Math.min(l+w-32,x+65*s)),Math.max(t+36,Math.min(t+h-34,y-8))];
}
function watch(g,a,t,d,small,calm){
  var k=calm?1:out(t/.35),u=calm?1:out(d/.41),i;
  oval(g,0,25,20,4,ink);rect(g,-17,20,34,5,edge);rect(g,-16,20,31,2,white);
  // 스물일곱 단의 석재. 가운데 창과 위쪽 두 겹 받침의 높이를 유지한다.
  for(i=0;i<27;i++){
    var f=i/26,w=7+7*(1-f)*(1-f),y=20-1.43*i-4*(1-k);
    rect(g,-w-.8,y-1.9,w*2+1.6,2,ink);
    rect(g,-w,y-1.7,w*2,1.32,edge);rect(g,-w,y-1.7,w*1.53,1.32,stone);
    if(!small){
      rect(g,-w+1,y-1.7,w*.33,.79,white);
      for(var j=-1;j<=1;j++)rect(g,w*(j*.54+(i%2?.25:0)),y-1.8,.6,1.42,ink);
    }
  }
  for(i=0;i<2;i++){
    rect(g,-10-i,-20-i*3,20+2*i,3.8,ink);
    rect(g,-9-i,-19-i*3,18+2*i,1.8,stone);rect(g,-9-i,-19-i*3,8,1,white);
  }
  rect(g,-4,-6,8,10,ink);rect(g,-3,-5,6,8,gold);rect(g,-2,-4,4,6,white);
  if(!small)B.glow(g,0,-1,13+7*(1-u),gold,.62);
  else B.spark(g,0,-1,6,gold,.85);
  for(i=0;i<2;i++){
    var x=i?19:-19,b=i?-18:-25;
    if(i>=a.n){B.ring(g,x,b,2.8,1.2,sky,.9);continue;}
    var q=i===a.n-1?u:1;
    stroke(g,x,b,0,-1,i?10:-10,1.8,bronze,gold);
    if(!calm&&q<1)B.spark(g,x*(1-q),b+(Math.abs(b)-1)*q,4,white,1);
    gem(g,x,b,5+1.4*(1-q),gold);
  }
}
// 다섯 별은 회복이 일어난 횟수만큼 잇는다. 아직 오지 않은 별은 빈 자리로 남긴다.
var course=[[-17,-12],[-10,4],[0,-6],[10,7],[19,-9]];
function skyMap(g,a,t,d,small,calm){
  var f=calm?1:out(d/.36),i;
  oval(g,0,0,30,30,ink);oval(g,0,0,27,27,night);
  B.ring(g,0,0,29,1.5,gold,1);B.ring(g,0,0,25,.9,sky,.76);
  if(!small){
    place(g,0,0,t*.25,1);
    for(i=0;i<24;i++){
      g.rotate(pi/12);rect(g,-.5,-28,1,i%3?1.4:3,i%3?sky:gold);
      var q=4+17*X.hs(i,18);oval(g,0,q,.52,.52,sky);
    }
    g.restore();
    B.glow(g,0,0,23,blue,.65);
  }
  for(i=0;i<5;i++){
    var p=course[i],b=course[i-1],lit=i<a.n;
    if(i)B.line(g,b[0],b[1],p[0],p[1],lit?1.5:.7,lit?gold:sky,lit?1:.5);
    if(!lit){B.ring(g,p[0],p[1],2.5,1,sky,.76);continue;}
    gem(g,p[0],p[1],3.4+i*.44+(a.n===i+1?(1-f)*2:0),gold);
  }
  var angle=pi*(1.23+a.n*.306-.306*(1-f));
  gem(g,28*cos(angle),28*sin(angle),4,mint);
  for(i=-1;i<=1;i+=2)stroke(g,0,22,22*i,1,i*20,4,blue,sky);
  if(a.fin)gem(g,0,-17,5,gold);
}
function live(v,id,side){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===side&&v.onScreen(w.x,w.y)?w:null;
}
X.kind('starLens',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var loc=seat(v,a.x,a.y),x=loc[0],y=loc[1],i,w;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-(a.big?.24:.39))/.41);
    if(!small&&d<.4){
      for(i=0;i<a.heals.length&&i<8;i++){
        w=live(v,a.heals[i],a.side);if(!w)continue;
        stroke(g,x,y,w.x*16+8,w.y*16+15,(i%2?1:-1)*17,(1-d/.4)*4,jade,mint);
      }
    }
    place(g,x,y,0,calm?1:.7+.3*out(t/.31));
    if(a.big)skyMap(g,a,t,d,small,calm);else watch(g,a,t,d,small,calm);
    g.restore();
  }finally{g.restore();}
}});
// 남은 회피는 금빛, 실제로 찬 체력은 초록빛. 정화가 된 자리에서만 보랏빛 파편이 떨어진다.
X.kind('starGuard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lowFx||v.lite||v.fxK<1;
  var i,j,s,w,u=calm?1:out(d/.34);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.43)/.35);
    for(i=0;i<a.guards.length;i++){
      var b=a.guards[i];
      w=live(v,b.id,a.side);
      if(!w||w.u._wDg!==b.guard||!b.guard.n||b.guard.t<=v.sim.t)continue;
      var named=v.sel===b.id&&!v.skillPreview;
      place(g,w.x*16+(named?17:8),w.y*16+(named?10:15),0,named?.9:1);
      stroke(g,-7,-2,7,-2,6,4,bronze,gold);
      for(j=0;j<b.guard.n;j++)gem(g,b.guard.n===1?0:j?3.5:-3.5,1,3.3,gold);
      g.restore();
    }
    if(d<.4)for(i=0;i<a.heals.length;i++){
      w=live(v,a.heals[i],a.side);if(!w)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      g.globalAlpha*=1-ramp((d-.1)/.3);
      for(s=-1;s<=1;s+=2){
        var h=(a.big?4+a.n:6)*u;
        stroke(g,s*3,0,s*7,-h,s*5,4,jade,mint);
        if(!small)B.spark(g,s*7,-h,2.5,white,1);
      }
      g.restore();
    }
    if(t<.56)for(i=0;i<a.clears.length;i++){
      w=live(v,a.clears[i],a.side);if(!w)continue;
      var k=calm?.54:out(t/.56);
      for(s=-1;s<=1;s+=2){
        place(g,w.x*16+8+s*(6+k*7),w.y*16+10+5*k,s*k,1);
        g.globalAlpha*=1-ramp(t/.56);
        poly(g,violet,[-2,-4,2,-2,0,3,-3,1]);B.spark(g,0,-3,3,white,1);g.restore();
      }
    }
  }finally{g.restore();}
}});
function readBeat(c,events,i){
  var a=c.lens;
  while(++i<events.length){
    var e=events[i];
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
    if(e.t==='wiMark'&&e.k==='dodge'&&e.id===c.u.id){
      e.ids.forEach(function(id){
        var w=c.V.vu[id];
        if(w&&w.u._wDg)a.guards.push({id:id,guard:w.u._wDg});
      });
    }
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)a.heals.push(e.id);
    if(e.t==='cleanse')a.clears.push(e.id);
  }
}
function pulse(c,last){
  var a=c.lens;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.heals=[];
  if(last)c.boom('holy').light(c.ux,c.uy,29,gold,.44,.32);
  else c.sfx(a.n===1?'guard':'runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seondeok',big),{tier:big?5:4,guest:'seondeok',own:1,
    motion:big?'다섯 별이 이어져 금관이 된다':'첨성대 창에 별 두 개가 빛난다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=readBeat;
      var duration=c.S.beats[0]+.93;
      var a=c.lens={big:big,side:c.u.side,x:c.ux*16+8,y:c.uy*16+8,at:c.V.gclk,mark:c.V.gclk,
        n:0,heals:[],guards:[],clears:[],fin:false,cancel:false};
      c.dim(.49).castPose(gold).sfx('starFall');
      c.fx('starLens',{a:a,dur:duration});c.fx('starGuard',{a:a,dur:duration});
    },
    pulse:function(c){pulse(c,false);},beat:function(c,i,last){pulse(c,last);},
    cancel:function(c){
      c.lens.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 별자리의 다섯 꼭짓점이 금관의 가지로 바뀌고 곡옥이 한 박자 늦게 흔들린다.
M.solo.seondeok={floor:1,delay:.14,span:1.05,
  scene:function(g,p){
    if(!p.landed)B.spark(g,p.x+8,p.y+5,3+sin(p.t*5),gold,1);
  },
  draw:function(g,p,t,v){
    var origin=seat(v,p.from[0]*16+8,p.from[1]*16+8),u=ramp(t/.49),h=sin(pi*t);
    place(g,origin[0],origin[1]-3*h,0,1);
    for(var i=0;i<5;i++){
      var a=course[i],z=i-2,x=a[0]+(z*11-a[0])*u,y=a[1]-(a[1]+18-Math.abs(z)*6)*u;
      stroke(g,x*.72,15,x,y,-z*3,5*u,bronze,gold);
      if(i%2===0){
        stroke(g,x*.82,9,x-5,y+5,-2,3*u,bronze,gold);
        stroke(g,x*.82,9,x+5,y+5,2,3*u,bronze,gold);
      }
      gem(g,x,y,4.6,gold);
      if(u>.42){
        place(g,x+3,y+7,.56*sin(10*t+i),u);
        oval(g,0,0,2,2,mint);stroke(g,-1,0,3,5,3,4,jade,mint);g.restore();
      }
    }
    if(u>0){
      g.globalAlpha*=u;
      poly(g,ink,[-21,9,21,9,19,20,-19,20]);poly(g,gold,[-20,10,20,10,18,19,-18,19]);
      rect(g,-18,12,36,5,bronze);
      for(i=-2;i<=2;i++)gem(g,i*7,14.5,3,i?mint:white);
    }
    g.restore();
  }
};
})(DS);
