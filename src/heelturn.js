// 명령을 전하는 구두, 춤을 청하는 구두. 낫고 있는 이와 공격이 오른 이의 발걸음을 따로 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#28122d',wine='#830e3c',red='#e42042',pink='#ff8597',cream='#fff9e5';
var amber='#cb661d',gold='#ffca51',light='#fff1a0',mint='#a6fff6';
function read(c,events,i){
  var a=c.waltz,v=c.V,e=events[i],b={at:v.gclk,heals:[]},before=a.party.length;
  a.beats.push(b);
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='buff'&&M.bestow(c,events,i,'atk',heels)){
      a.given=v.gclk;a.party.push(h.id);
    }
    if(h.t!=='heal'||h.v<=0||h.drain)continue;
    var w=v.vu[h.id];if(!w||w.u.side!==c.u.side||w.u.veil)continue;
    b.heals.push(h.id);
  }
  if(a.party.length>before)c.boom(a.big?'buff':'shout').light(c.ux,c.uy-2,46,gold,.6,.75);
  if(b.heals.length)c.sfx('heal');
  if(e.last){
    a.end=b.at;
    if(!v.calmN)c.pose(a.big?'hop':'back',.28,a.big?4:2.5);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('peggy',big),{tier:big?5:4,guest:'peggy',own:1,
    motion:big?'무도회에서 발을 맞춰 두 번 회복하기':'붉은 모자를 들고 행진하기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(gold).dim(big?1.87:1.39).sfx('buff');
      var a=M.bindCast(c,'waltz',read,{big:big,party:[],beats:[]});
      c.fx('heelStage',{a:a,dur:big?2.2:1.82});
      c.fx('heelSteps',{a:a,dur:big?1.92:1.64});
    },cancel:M.cancelCast
  });
});
// 발뒤꿈치에 채운 금색 버클. 걸을 때는 한 발씩, 공격할 때는 앞발을 축으로 두 끝이 휘돈다.
function bow(g,x,y,q,k,big){
  place(g,x,y,q,k);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    poly(g,ink,[0,0,5,-4,8,-4,8,2,5,3]);
    poly(g,big?gold:red,[0,0,5,-3,7,-3,7,1,5,2]);
    poly(g,big?cream:pink,[0,0,5,-3,7,-3,6,-1]);
    poly(g,wine,[1,0,5,-1,6,1]);g.restore();
  }
  oval(g,0,0,2.6,2.6,ink);oval(g,0,0,2,2,big?red:gold);oval(g,-.5,-.7,.9,.7,cream);
  g.restore();
}
function heels(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,kick=l?sin(pi*l.t):0;
  var stride=still?0:step===1?1:step===2?-1:0,t=still?0:v.gclk-a.given;
  var rise=still?1:.45+.55*out(t/.22),fly=kick*6+(stride?2:0),wave=sin(t*6)*.44;
  place(g,0,-1.3,0,rise);
  for(var j=-1;j<=1;j+=2){
    var x=j*(1.68+1.18*stride+1.25*kick),y=-Math.max(0,j*stride)*1.1;
    poly(g,ink,[x-1.9,y-1.6,x+1.2,y-1.4,x+2.7,y,x+2.4,y+1,x-1.8,y+1]);
    poly(g,a.big?red:wine,[x-1.5,y-1.1,x+.9,y-1,x+2.3,y+.45,x-1.4,y+.5]);
    poly(g,gold,[x-1.5,y+.5,x+2.2,y+.2,x+2.3,y+.95,x-1.5,y+.99]);
    if(j<0){
      var end=-8.3-fly,top=-2-stride*2-kick*5+wave;
      stroke(g,x,y,end,top,3.5+2*kick,2.9,wine,red);
      if(a.big)stroke(g,x,y,end+1,top-2,-1.9,1.8,amber,gold);
      bow(g,x-1,y-.94,.28*stride+.55*kick,.51,a.big);
    }
  }
  if(kick&&!M.compact(v)){
    var r=kick*(a.big?15:11);
    stroke(g,-r,0,r,-1,7,2.4,red,gold);
    B.spark(g,r,-1,3.6*kick,cream,1);
  }
  g.restore();
}
function caster(a,v){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w;
}
// 발자국은 앞굽과 뒤축을 띄운다. 두 사람이 마주 선 자리에서는 반대쪽으로 돌려 한 짝씩 놓는다.
function print(g,x,y,q,k,j,col){
  place(g,x,y,q,k);g.scale(j,1);
  oval(g,0,4,2.2,2.1,ink);oval(g,0,4,1.6,1.6,col);
  poly(g,ink,[-2,2,-3.4,-3,-2.4,-7,1,-8,3,-6,3,-2,1,2]);
  poly(g,col,[-1.5,1,-2.6,-3,-1.9,-6,1,-7,2.3,-5,2,-2,1,1]);
  poly(g,cream,[-2.6,-3,-1.9,-6,1,-7,-.7,-5]);g.restore();
}
// 금박을 두른 마룻바닥. 큰 무대를 여는 대신 절약 모드에서는 금테와 발자국만 남긴다.
function floor(g,k,big,small){
  place(g,0,6,0,k);g.scale(1,.55);
  var r=big?53:41;
  oval(g,0,0,r+1,r+1,wine);oval(g,0,0,r,r,gold);oval(g,0,0,r-1.4,r-1.4,ink);
  if(!small){
    g.save();g.beginPath();g.arc(0,0,r-3,0,tau);g.clip();
    g.rotate(pi*.25);
    for(var i=-4;i<4;i++)for(var j=-4;j<4;j++){
      g.fillStyle=(i+j)%2?(big?'#772548':'#a77347'):(big?'#ac455d':'#d1a768');
      g.fillRect(i*14,j*14,13.55,13.55);
    }
    g.restore();
  }
  for(var z=0;z<12;z++){
    g.rotate(pi/6);
    poly(g,z%2?amber:light,[r-6,0,r-2,-1.5,r+2,0,r-2,1.5]);
  }
  g.restore();
}
// 무대 위 양옆의 금빛 촛대. 불꽃이 마지막 박자에 서로 안쪽으로 기울며 길을 비춘다.
function lamps(g,t,k){
  for(var i=-1;i<=1;i+=2){
    place(g,57*i,4,0,k);g.scale(i,1);
    poly(g,ink,[-12,2,12,2,4,-5,2,-32,-2,-32,-4,-5]);
    poly(g,amber,[-9,1,9,1,3,-5,1.7,-34,-1.7,-34,-3,-5]);
    poly(g,light,[-9,1,1,0,0,-30,-1,-30,-2,-4]);
    for(var j=-1;j<=1;j++){
      var x=j*8,y=-34+j*j*6-sin(t*5+j);
      if(j)stroke(g,0,-18,x,y,8*j,4,amber,gold);
      poly(g,gold,[x-3,y,x+3,y,x+1,y+5,x-1,y+5]);
      g.fillStyle=cream;g.fillRect(x-1.5,y-7,3,7);
      B.glow(g,x,y-8,10,gold,.7);
      poly(g,gold,[x-2,y-8,x+sin(t*6+j)-2*ramp((t-.44)/.23),y-14,x+2,y-8,x,y-6]);
      oval(g,x,y-8,1,2,cream);
    }
    bow(g,0,-14,.16,.93,false);g.restore();
  }
}
X.kind('heelStage',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=still?.6:v.gclk-a.at;
  var up=.19+.81*out(t/.43),down=ramp((t-p.dur+.48)/.48),k=up*(1-.55*down);
  place(g,w.x*16+8,w.y*16+8,0,1);
  g.globalAlpha*=1-down;
  if(a.big&&!small)lamps(g,t,k);
  floor(g,k,a.big,small);
  var phase=still?.55:sat(t/p.dur);
  place(g,0,-17,0,a.big?.8:.98);
  X.KINDS.pg_hat.draw(g,{m:a.big},phase,time,v,0,0);g.restore();
  // 시계추처럼 맞물리는 두 줄의 발자국. 행진은 곧게, 춤은 원을 그리며 간다.
  for(var i=0;i<(small?4:10);i++){
    var b=t-.09*i,h=out(b/.14)*(1-ramp((b-.61)/.5));
    if(h<=0)continue;
    var j=i%2?-1:1,q=i*.56;
    if(a.big)print(g,cos(q)*46,6+sin(q)*23,q+1.57,h,j,j<0?gold:pink);
    else print(g,-29+i*6.4,17+3.1*j,pi*.5,.77*h,j,light);
  }
  g.restore();
}});
X.kind('heelSteps',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var small=M.compact(v),still=v.calmN;
  for(var i=0;i<a.party.length;i++){
    var o=v.vu[a.party[i]];
    if(!o||!o.rally||o.rally.a!==a||!M.worn(v,o,'rally')||!v.onScreen(o.x,o.y))continue;
    var t=still?.46:(v.gclk-a.given-i*.041)/1.26;if(t<=0||t>=1)continue;
    var x=o.x*16+8,y=o.y*16+12,k=out(t*4),angle=t*tau;
    place(g,x,y,0,k);g.globalAlpha*=1-ramp((t-.58)/.42);
    if(a.big){
      for(var j=-1;j<=1;j+=2){
        var u=cos(angle)*j*12,d=sin(angle)*j*4;
        stroke(g,u,d,0,2,-j*6,2.5,wine,pink);
        if(!small)bow(g,u,d,.2*j,.46,true);
      }
    }else{
      for(var s=-1;s<=1;s+=2){
        place(g,9*s,-1-out(t)*12,0,.65);
        poly(g,gold,[-4,0,0,-6,4,0,0,-2]);g.restore();
      }
    }
    g.restore();
  }
  for(i=0;i<a.beats.length;i++){
    var b=a.beats[i],h=still?.47:(v.gclk-b.at)/.61;
    if(h<0||h>=1)continue;
    for(var r=0;r<b.heals.length;r++){
      var m=v.vu[b.heals[r]];if(!m||m.gone||m.u.dead||m.u.veil||!v.onScreen(m.x,m.y))continue;
      var dx=(i?1:-1)*(7+sin(h*pi)*5);
      place(g,m.x*16+8,m.y*16+12,0,1);g.globalAlpha*=1-h*h;
      stroke(g,0,0,dx,-16*h,-dx,3,red,mint);B.spark(g,dx,-16*h,5,mint,1);g.restore();
    }
  }
}});
M.solo.peggy={floor:0,delay:.08,span:1.25,
  scene:function(g,p){
    var a=p.waltz;if(!a||a.cut||p.tail>=1||a.given!=null&&p.h>.6)return;
    for(var j=-1;j<=1;j+=2){
      var x=j*(8+4*out(p.h)),y=3-5*sin(p.h*pi);
      bow(g,p.x+x,p.y+y,.3*j,.63,p.aw);
    }
  },
  draw:function(g,p,t,v){
    var a=p.waltz;if(!a||a.end==null||!caster(a,v))return;
    var small=M.compact(v);
    for(var i=0;i<Math.min(a.party.length,small?2:6);i++){
      var o=v.vu[a.party[i]];if(!o||!o.rally||o.rally.a!==a||!M.worn(v,o,'rally'))continue;
      var u=ramp((t-i*.04)/.79),j=i%2?-1:1;
      var x=p.x+j*56+(o.x*16+8-p.x-j*56)*u,y=p.y+4+(o.y*16+8-p.y)*u+sin(u*pi)*23;
      stroke(g,x-10*j,y+4,x,y,-4*j,2.5,wine,red);
      bow(g,x,y,-j*u*pi,.87-.43*u,true);B.spark(g,x,y,3.4,cream,.87);
    }
  }
};
})(DS);
