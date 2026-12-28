// 하늘에 건 떡 고리와 발밑에서 부풀어 오르는 반죽. 뻗기 전에 당기고 닿은 순간 눌린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=B.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#24142d',plum='#482842',violet='#895074',blush='#d69a99',cake='#ffe3cd',rice='#fff9eb',white='#fff';
var jam='#ba174d',pink='#ff5271',rose='#ff9d98',gold='#ffcd77';
function read(c,ev,i){
  var e=ev[i],a=c.dough,v=c.V,b={at:v.gclk,hits:[]};
  a.beats.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff'&&M.bestow(c,ev,i,'def',shell))a.party.push(h.id);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0&&!w.u.veil)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(e.last&&h.t==='status'&&h.s==='slow'){
      var st=w.u.st.slow;
      if(st&&(!c.ally||st.by===a.id))M.clasp(c,w,'st','slow',stick);
    }
  }
  if(e.last)a.end=b.at;
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'quakeHit':'slam').shake(a.big?.45:.33).stop(a.big?.09:.063);
  else if(e.t==='beat')c.boom('punch').shake(.21).stop(.03);
  else if(a.beats.length===1)c.sfx(a.big?'wallUp':'punch');
  if(!v.calmN&&e.t==='beat')c.light(c.cx,c.cy,e.last?46:29,rice,.53,.24);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('katakuri',big),{guest:'katakuri',own:1,tier:big?5:4,
    motion:big?'발밑의 떡을 가시 주먹으로 말아 올리기':'떡 고리를 늘여 두 번씩 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.18).castPose(rice).sfx('charge');
      var a=M.bindCast(c,'dough',read,{big:big,s:c.cx<c.ux?-1:1,x:c.cx*16+8,y:c.cy*16+10,
        ox:c.ux*16+8,oy:c.uy*16+11,beats:[],party:[],
        times:M.beatTimes(c.S).map(function(t){return t+(c.e.fall||0);})});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('kneadFloor',{a:a,dur:c.e.dur+1.26});
        c.fx('kneadFists',{a:a,dur:c.e.dur+.74});
      }
    },cancel:M.cancelCast
  });
});
function drop(g,x,y,t,k,dark){
  place(g,x,y,t,k);
  oval(g,0,0,3.4,2.3,dark?ink:plum);oval(g,-.25,-.3,2.8,1.7,dark?pink:cake);
  oval(g,-1,-.8,1.44,.81,white);g.restore();
}
// 느려진 적에게만 신발 사이로 늘어나는 떡이 붙는다.
function stick(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0,span=3.6+Math.abs(walk)*1.5;
  stroke(g,-span,-1,span,-1,2,3.6,blush,rice);
  for(var j=-1;j<=1;j+=2)drop(g,j*span,-.9-Math.max(0,walk*j)*1.7,-walk*.37,.95,a.big&&j>0);
}
// 방어가 오른 아군의 양어깨에 떡판을 접어 감는다. 맞을 때 두 겹이 포개진다.
function shell(g,a,w,v,front,name,pose,step){
  var still=v.calmN,t=still?1:v.gclk-a.end,l=!still&&w.lunge;
  var walk=still?0:step===1?1:step===2?-1:0,brace=pose==='hit',push=l?sin(pi*l.t):0;
  for(var j=-1;j<=1;j+=2){
    var x=brace?j*3:j*5.7+push*2.8,y=brace?-5.5:-6.7+j*walk*.98;
    place(g,x,y,j*(.31+.27*walk-.48*push),.45+.55*out(t/.24));g.scale(j,1);
    if(a.big){
      poly(g,ink,[-1,-2,5,-6,4,.6,2,2]);
      poly(g,pink,[0,-2,4,-4.6,2,0]);
    }
    for(var i=1;i>=0;i--){
      oval(g,i,i*2.4,3.7,2.55,ink);
      oval(g,i-.1,i*2.4-.23,3.02,1.87,i?a.big?jam:blush:a.big?plum:rice);
      oval(g,i-.6,i*2.4-1,1.87,.62,a.big&&!i?pink:white);
    }
    oval(g,2.1,.24,1.08,1.08,a.big?gold:jam);g.restore();
  }
}
// 반죽의 시작과 끝은 굵고, 길게 늘수록 가운데가 가늘어진다.
function pull(g,x,y,u,v,bend,w,hot){
  var len=Math.hypot(u-x,v-y);
  if(len<1)return;
  place(g,x,y,Math.atan2(v-y,u-x),1);
  for(var i=0;i<3;i++){
    var r=w*(1-i*.16),edge=i===2?-.24*r:0;
    g.beginPath();g.moveTo(0,-r);
    g.bezierCurveTo(.3*len,bend-r*.33,.72*len,bend-r*.46,len,-r);
    g.lineTo(len,r+edge);
    g.bezierCurveTo(.72*len,bend+r*.46+edge,.3*len,bend+r*.33+edge,0,r+edge);
    g.closePath();g.fillStyle=i===0?plum:i===1?blush:rice;g.fill();
  }
  stroke(g,1,-w*.48,len-1,-w*.42,bend*1.55+w*.44,w*.32,hot?jam:cake,hot?pink:white);
  g.restore();
}
// 네 마디의 둥근 끝과 접힌 엄지. 각성하면 짙은 껍질이 굳고 마디에 가시가 선다.
function fist(g,dark,thorn){
  var c=dark?plum:rice,d=dark?violet:cake;
  poly(g,ink,[-12,-10,-7,-14,9,-14,14,-9,17,1,14,10,-12,10,-17,3]);
  poly(g,c,[-11,-9,-6,-12,8,-12,13,-8,15,2,13,8,-12,8,-15,2]);
  poly(g,d,[-10,-8,-6,-12,7,-12,-3,0,-13,2]);
  poly(g,dark?rose:white,[-9,-8,-6,-11,3,-11,-5,-8]);
  for(var j=0;j<4;j++){
    var x=j*7.4-11,y=7+(j===1||j===2?1:0);
    if(thorn){
      poly(g,ink,[x-5,y,x+5,y,x+1,y+11]);poly(g,pink,[x-3,y,x+2,y,x+1,y+8]);
    }
    oval(g,x,y,4.8,5.9,ink);oval(g,x,y,3.65,4.8,c);
    oval(g,x-.4,y-1.15,3.1,2.96,d);oval(g,x-1,y-2.2,1.7,1.12,dark?rose:white);
  }
  place(g,-13,-1,.7,1);
  oval(g,0,0,5,8,ink);oval(g,0,-.24,3.7,6.6,c);oval(g,-1,-2,1.6,3.8,d);g.restore();
  poly(g,ink,[-12,-9,-10,-16,10,-16,12,-9,0,-6]);
  poly(g,jam,[-10,-10,-9,-15,9,-15,10,-10,0,-8]);poly(g,pink,[-9,-13,-8,-15,5,-15,0,-12]);
  oval(g,0,-11,2,2,gold);
}
function hoop(g,x,y,k){
  place(g,x,y,0,k);
  oval(g,0,0,22,9.7,ink);oval(g,0,-1,20.8,8.1,cake);oval(g,0,-2,20,7,jam);
  oval(g,0,-3,19,6,pink);oval(g,0,-2,12,4.6,plum);oval(g,0,-1,10.8,3,ink);
  for(var j=0;j<7;j++){
    var q=j*.83+.64;
    oval(g,16*cos(q),-3+5*sin(q),1.6,.84,j%2?gold:white);
  }
  g.restore();
}
// 적중한 자리에서 다음 손이 솟는다. 예고만 된 칸에는 튀는 반죽을 남기지 않는다.
function surface(g,a,v,t,d){
  var still=v.calmN,small=M.compact(v),n=small?6:10,b=a.beats[a.beats.length-1];
  var k=still?.93:(.27+.73*out(t/.55)),p=!still&&b?1-ramp((v.gclk-b.at)/.18):0;
  if(!a.big&&!b)return;
  var r=(a.big?39:17+a.beats.length*2.8)+5*p;
  place(g,a.x,a.y+1,0,k*(1-.31*ramp(d)));g.globalAlpha*=1-ramp((d-.51)/.69);
  for(var j=0;j<3;j++){
    var c=j===0?plum:j===1?a.big?jam:blush:cake;
    oval(g,0,2-j,r,r*.64,c);
    for(var i=0;i<n;i++){
      var q=i*2*pi/n,dx=r*cos(q),dy=.62*r*sin(q),w=11+sin(q*3)*3-j*1.5;
      oval(g,dx,dy+3-j,w,w*.73,c);
      if(j===2){
        oval(g,dx-1,dy-2,w*.77,w*.45,rice);
        if(a.big)stroke(g,dx*.7,dy*.62,dx*1.13,dy*1.12,4,2.8,jam,pink);
      }
    }
  }
  // 마지막 한 타를 앞두고 가장자리가 함께 일어나고, 눌린 자리로 말려든다.
  var crest=still?0:ramp((t-a.times[a.times.length-1]+.46)/.46)*(1-ramp(d/.41));
  var fold=still?0:ramp(d/.35);
  if(a.big)for(i=0;i<5;i++){
    q=i*.61+.36;
    var h=(13+7*sin(t*9+i)+9*p+17*crest)*(1-fold);
    dx=cos(q)*46;dy=-sin(q)*25;
    var tx=dx*(1.14-.63*fold);
    if(fold===1)continue;
    pull(g,dx,dy,tx,dy-h,-5+10*cos(q)*crest,8+3*crest,true);
    place(g,tx,dy-h,cos(q)*(.42-.93*crest-fold),(1-fold)*(1+.43*crest));
    poly(g,ink,[-5,0,0,-15,5,0]);
    poly(g,violet,[-3,0,0,-12,0,0]);g.restore();
  }
  g.restore();
}
X.kind('kneadFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,t=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(!M.visibleCaster(v,a)||t>=p.dur)return;
  var still=v.calmN,small=M.compact(v);
  if(!small&&d<.28){
    var open=out(t/.29),close=ramp(d/.28);
    g.save();X.KINDS.kata_man.draw(g,{s:a.s,sz:(a.big?.86:.74)*(.77+.23*open),dur:p.dur},
      .33*open+.67*close,time,v,a.ox-8*a.s,a.oy-4);g.restore();
  }
  surface(g,a,v,still?.2:t,still?0:d);
}});
// 고리 한 곳을 두 번 잡아당긴다. 각성 때는 바닥의 가장자리를 번갈아 접어 올린다.
function punch(g,a,v,t,i){
  var b=a.beats[i],big=a.big,last=i===a.times.length-1,still=v.calmN,small=M.compact(v);
  var lead=big?.29:.217,back=last?.47:big?.225:.145;
  var age=b?v.gclk-b.at:t-a.times[i],early=!big&&!i;
  if(age>=back||(!early&&age< -lead))return;
  var j=big?(i%3===2?0:i%3?-1:1):[-1,-1,1,1,0,0][i];
  var anchor=j*(big?48:27),ay=big?(j?19:35):j?-46:-55;
  var q=still?.66:b?1-ramp((age/back-.21)/.79):ramp((age+lead)/lead);
  var swell=still?1:b?1-ramp(age/.13):0;
  var rise=still?1:b?1-ramp((age/back-.52)/.48):out((age+(early?.83:lead))/.128);
  if(!rise)return;
  var k=rise*(small?.67:1)*(last?1.2:j?.77:.94);
  var x=anchor*(1-.68*q),y=big?ay-(j?28:36)*q:ay+13+(j?23:33)*q;
  var angle=big?pi-j*.78:-j*.33*q;
  place(g,a.x,a.y,0,1);
  if(!big)hoop(g,anchor,ay,k*1.03);
  else{
    place(g,anchor,ay,0,k);
    oval(g,0,0,16,7,plum);oval(g,0,-1,15,6,jam);oval(g,0,-2,14,5,cake);
    g.restore();
  }
  pull(g,anchor,ay,x,y,(big?-j*34:13*j)*sin(pi*q),k*(big?15:10),big);
  if(big){
    place(g,anchor,ay,0,k);
    stroke(g,-15,-2,14,-1,9,6,blush,rice);
    if(!small){drop(g,-12,3,.4,.81,false);drop(g,15,-3,-.42,.66,true);}
    g.restore();
  }
  place(g,x,y,angle,k);
  g.scale(1+.25*swell,1-.26*swell);
  fist(g,big||i>=4,big);g.restore();
  g.restore();
}
function crumbs(g,b,v,last){
  var q=(v.gclk-b.at)/(last?.51:.146);
  if(q>=1||v.calmN)return;
  var k=out(q),n=M.compact(v)?1:last?5:2;
  for(var i=0;i<b.hits.length;i++){
    var r=b.hits[i];
    place(g,r.x,r.y,0,1);g.globalAlpha*=1-ramp(q);
    for(var j=0;j<n;j++){
      var w=j*2*pi/n+i*2.4,h=(7+k*(last?18:8)),x=cos(w)*h,y=sin(w)*h*.67-sin(q*pi)*(last?15:6);
      stroke(g,x*.1,y*.1,x,y,-2,3,blush,rice);
      drop(g,x,y,w+q,.54+.36*(j%2),j===0);
    }
    g.restore();
  }
}
X.kind('kneadFists',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,t=v.gclk-a.at;
  if(!M.visibleCaster(v,a)||t>=p.dur)return;
  var n=a.beats.length;
  if(v.calmN){
    if(!a.end)punch(g,a,v,a.times[n],n);
  }else{
    for(var i=Math.min(n,a.times.length-1);i>=Math.max(0,n-2);i--)punch(g,a,v,t,i);
    if(n)crumbs(g,a.beats[n-1],v,!!a.end);
  }
}});
M.solo.katakuri={floor:0,delay:.13,span:.94,
  scene:function(g,p){
    var a=p.dough;if(!a||a.cut||a.end)return;
    for(var j=-1;j<=1;j+=2)stroke(g,a.ox+j*5,a.oy,a.ox+j*15,a.oy-13,j*8,5,blush,rice);
  },
  draw:function(g,p,t,v){
    var a=p.dough;if(!a||a.cut||!a.end)return;
    for(var i=0;i<a.party.length;i++){
      var w=v.vu[a.party[i]],r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      var k=sat((t-i*.036)/.76),x=w.x*16+8,y=w.y*16+6;
      for(var j=-1;j<=1;j+=2){
        var u=a.x+(x-a.x)*k+j*(24-18*k),h=a.y+(y-a.y)*k-34*sin(pi*k);
        stroke(g,u,h,u+(a.x-x)*.26,h+12*cos(pi*k),4*j,5,blush,rice);
        drop(g,u,h,2*j*k,1.3-.5*k,j>0);
      }
    }
  }
};
})(DS);
