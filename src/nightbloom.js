// 온유. 첫 회복에 그늘을 펴고, 회복이 올 때마다 은방울꽃 한 송이씩 불을 켠다.
(function(D){
'use strict';
var N=D.nightbloom={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,min=Math.min,max=Math.max;
var ink='#191432',jade='#176158',mint='#81ffc5',gold='#ffbc50',cream='#fff7be',ivory='#fffdf4',rose='#ff86ac',lilac='#b7a1ff';
function spare(v){return v.lite||v.lowFx||v.calmN||v.fxK<1;}
function live(v,id,side){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===side&&v.onScreen(w.x,w.y)?w:null;
}
N.start=function(c,big){
  var v=c.V,beats=c.S.beats,end=beats[beats.length-1];
  var a=c.garden={id:c.u.id,side:c.u.side,sign:c.u.face<0?-1:1,big:big,at:v.gclk,mark:v.gclk,
    marks:[],ids:[],n:0,fin:false,cancel:false};
  c.dim(.31).castPose(mint).sfx('chant');
  // 화면 밖에서 걸어도 안에 있는 동료가 받을 수 있다. 한 사람마다 따로 예약하지 않는다.
  c.fx('lilyBough',{a:a,dur:end+.74});
  c.fx('petalRain',{a:a,dur:end+.74});
};
N.tap=function(c,last){
  var a=c.garden;
  a.mark=c.V.gclk;a.marks.push(a.mark);a.n++;a.fin=last;
  a.ids=c.ids||[];
  if(last){
    c.boom('heal');
    if(a.big)c.fx('lilyWing',{a:a,dur:1.05,qid:c.qid});
  }
  else if(a.big&&a.n===1)c.sfx('shield');
  else c.sfx('runeTick');
};
N.cancel=function(c){
  if(c.garden)c.garden.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function leaf(g,x,y,r,l,w,lite){
  place(g,x,y,r,1);
  stroke(g,0,0,l,0,-l*.19,w,jade,mint);
  if(!lite)stroke(g,0,0,l*.84,-2,-l*.14,1.5,'#29bf87',cream);
  g.restore();
}
function petal(g,x,y,r,z,c){
  place(g,x,y,r,z);
  g.fillStyle=c;g.beginPath();g.moveTo(0,4.5);g.bezierCurveTo(-6,-1,-2,-6,0,-3);
  g.bezierCurveTo(3,-6,4,.6,0,4.5);g.fill();
  stroke(g,0,4,-.6,-2,-1,1.5,c,ivory);g.restore();
}
function gleam(g,x,y,r){
  poly(g,cream,[x-r,y,x-.2*r,y-.2*r,x,y-1.5*r,x+.2*r,y-.2*r,x+r,y,x+.2*r,y+.2*r,x,y+1.5*r,x-.2*r,y+.2*r]);
}
// 봉오리는 안쪽으로 말려 있다. 불이 켜지면 꽃잎이 벌어지고 꽃술이 한 박자 늦게 흔들린다.
function bell(g,q,swing,lit,big,lite){
  g.rotate(swing);
  stroke(g,0,-1,0,7,-1,1.9,jade,mint);
  g.translate(0,4);
  if(!lite&&lit)B.glow(g,0,10,19,big?gold:rose,.67*q);
  g.scale(.48+.52*q,.77+.23*q);
  var w=4+4*q;
  oval(g,0,10,w,2.5,lit?gold:'#67568f');
  if(lit){
    place(g,0,7,swing*.75,q);
    stroke(g,0,0,0,9,0,2.1,gold,cream);
    oval(g,0,8,1.7,2.2,cream);
    if(!lite)gleam(g,0,8,2.6);
    g.restore();
  }
  var c=lit?(big?ivory:'#ffe6eb'):'#967dca';
  if(!lite&&lit){
    c=g.createLinearGradient(-7,1,7,11);
    c.addColorStop(0,big?lilac:rose);c.addColorStop(.46,ivory);c.addColorStop(1,big?'#ffda82':'#fb8da6');
  }
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(-7,0,-4,7,-w,11);
  g.quadraticCurveTo(-w*.53,8,0,12);g.quadraticCurveTo(w*.55,8,w,11);
  g.bezierCurveTo(4,7,7,0,0,0);
  g.lineWidth=.94;g.strokeStyle=lit?cream:ink;g.stroke();g.fillStyle=c;g.fill();
  if(!lite)stroke(g,0,1,-2,10,3,2.4,lit?ivory:lilac,lit?cream:ivory);
  stroke(g,-5,2,4,1,-4,3,jade,mint);
}
function bough(g,a,v,t,side,rise){
  var lite=spare(v),calm=v.calmN,big=a.big,u=calm?1:.16+.84*out(t*3.35);
  var sway=calm?0:sin(4*t)*1.65+sin(11*t)*sat(1-2*t)*3;
  var base=big?-62:-51,span=big?60:87;
  // 2차 곡선의 앞부분만 펴서 가지가 자랄 때도 잎과 꽃이 줄기에 매달려 있다.
  function x(q){return base-10*q+(span+10+sway)*q*q;}
  function y(q){return 5-(134+rise*2)*q+((big?76:84)+rise)*q*q;}
  g.save();g.scale(side,1);
  g.beginPath();g.moveTo(base,5);g.quadraticCurveTo(base-5*u,5-(67+rise)*u,x(u),y(u));
  g.lineWidth=3.7;g.strokeStyle=ink;g.stroke();
  g.lineWidth=2.1;g.strokeStyle='#4bb997';g.stroke();
  g.lineWidth=.82;g.strokeStyle='#e2ffae';g.stroke();
  // 두 줄기의 끝을 작은 금빛 씨앗으로 잇는다.
  if(u>.92){
    var r=out((u-.92)*12.5);
    place(g,x(u),y(u),0,r);
    if(!big)leaf(g,0,0,-.23,18,6,lite);
    oval(g,0,0,2.3,2.3,ink);oval(g,0,0,1.64,1.64,gold);
    gleam(g,0,0,a.fin?4:2.3);g.restore();
  }
  for(var j=0;j<3;j++){
    var s=j===1?1:-1;
    leaf(g,base,5,-1.5+s*(.26+j*.25)+sway*.027,(j===0?35:23)*u,9*u,lite);
  }
  for(var i=0;i<3;i++){
    var b=.5+i*.23;
    if(u<=b)continue;
    var grow=out((u-b)*8),k=big?2*i+(side===a.sign?0:1):i;
    var lit=k<a.n,d=lit?t-(a.marks[k]-a.at):0,q=lit?(calm?1:out(d*4.7)):0;
    var swing=calm?0:.085*sin(6*t+i)+.36*sin(d*17)*sat(1-d*1.6);
    if(i<2)leaf(g,x(b),y(b),-2.39+.23*i,13*grow,6*grow,lite);
    place(g,x(b),y(b),0,grow*(big?.94:1.13));
    bell(g,q,swing,lit,big,lite);g.restore();
  }
  g.restore();
}
function canopy(g,a,v,t){
  var w=live(v,a.id,a.side);if(!w)return;
  var x=w.x*16+8,y=w.y*16+8,cam=v.cam||{},left=cam.x||0,top=cam.y||0;
  var width=v.W/v.k||176,margin=a.big?82:69;
  // 나란히 보는 짧은 창에서도 맨 위 꽃이 잘리지 않게 한다.
  var scale=min(1,width/(margin*2),max(.64,(y-top)/70)),pad=scale*margin;
  g.translate(max(left+pad,min(left+width-pad,x)),max(y,top+69*scale));g.scale(scale,scale);
  if(!spare(v)){
    place(g,0,-28,0,1);g.scale(1.57,.85);
    B.glow(g,0,0,60,a.big?'#271854':'#412049',.88);g.restore();
  }
  var rise=min(28,max(0,y-top-70));
  bough(g,a,v,t,a.sign,rise);
  if(a.big)bough(g,a,v,t,-a.sign,rise);
  if(spare(v))return;
  // 꽃잎이 앞뒤로 뒤집혀 내려오며 바람에 쓸린다.
  for(var i=0;i<(a.big?10:12);i++){
    var h=(t*.84+i*.31)%1;
    g.save();g.globalAlpha*=sin(h*pi);
    petal(g,(i*43%112)-56+6*sin(h*7+i),-42-rise+(57+rise)*h,h*5+i,.52+.3*Math.abs(cos(h*6+i)),i%2?rose:ivory);
    g.restore();
  }
}
function garden(g,a,v,t,d){
  var lite=spare(v),calm=v.calmN,q=calm?1:out(d*3.2);
  g.globalAlpha*=a.fin?1-ramp(d*2.2):1;
  for(var i=0;i<a.ids.length;i++){
    var w=live(v,a.ids[i],a.side);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+15;
    place(g,x,y,0,1);
    // 꽃받침은 발치에 두고 얼굴과 체력 줄 사이를 비운다.
    var r=calm?8:7+3*q;
    g.beginPath();g.ellipse(0,0,r,r*.38,0,0,2*pi);
    g.fillStyle='#29194261';g.fill();g.lineWidth=.71;g.strokeStyle=a.big?'#8afed6b3':'#f18fb5d6';g.stroke();
    for(var s=-1;s<=1;s+=2){
      var angle=s*(.48+q*.64);
      stroke(g,0,3,s*r,-3,-4*s,2.1,jade,mint);
      petal(g,r*s,-3-2*q,angle,.66,a.big?cream:rose);
      if(!lite){
        var h=sat(d*2.44),px=s*(r+3*sin(pi*h)),py=-24+20*h*h;
        if(h<1){
          stroke(g,px,py-6*h,px,py,s,1.6,gold,cream);
          gleam(g,px,py,2.4);
        }
      }
    }
    if(!calm){
      g.globalAlpha*=1-ramp((d-.05)*3.4);
      gleam(g,0,4,4);
    }
    g.restore();
  }
}
function paint(key,L,fn){
  D.skfx.kind(key,{L:L,draw:function(g,p,f,time,v){
    var a=p.a;if(a.cancel||!a.n)return;
    var t=v.gclk-a.at,d=v.gclk-a.mark;
    g.save();
    try{
      if(a.fin&&key!=='lilyWing')g.globalAlpha*=1-ramp((d-.35)/.36);
      fn(g,a,v,t,d,p);
    }finally{g.restore();}
  }});
}
paint('lilyBough',0,canopy);
paint('petalRain',1,garden);
function roots(g,p){
  var q=out(p.t*3.2);
  var x=p.x,y=p.y+6;
  for(var s=-1;s<=1;s+=2){
    stroke(g,x,y,x+s*q*22,y+1,8*s,2.6,jade,mint);
    stroke(g,x+s*8*q,y+3,x+s*27*q,y-4,5*s,2.2,jade,mint);
  }
}
function moth(g,t,lift){
  place(g,16*lift+7*sin(lift*6),-42*lift,.37*cos(lift*6),out(lift*5));
  g.scale(.34+.66*Math.abs(cos(16*t)),1);
  for(var k=-1;k<=1;k+=2){
    petal(g,k*4,-3,k*.75,1.24,lilac);petal(g,k*3,1,k*2.17,.84,cream);
    oval(g,k*5,-4,1.28,1.28,ivory);
  }
  oval(g,0,-1,1,3,ink);g.restore();
}
// 자동 절약 중일 때도 나비 한 마리는 남긴다. 기술 구경에서 이미 날아오른 나비와 겹치지 않는다.
paint('lilyWing',1,function(g,a,v,t,d,p){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var w=live(v,a.id,a.side);if(!w)return;
  var f=sat((d-.03)/1.02);
  g.translate(w.x*16+20,w.y*16+6);
  g.globalAlpha*=P.fade(f,.15,.74);
  moth(g,f,ramp((f-.1)*1.15));
});
// 마지막 회복 뒤, 동료 그림자에 뿌리내린 꽃에서 작은 나비가 날아오른다.
function butterflies(g,p,t,v){
  for(var i=0;i<p.targets.length;i++){
    var z=p.targets[i],w=live(v,z.id,p.side);if(!w)continue;
    var s=z.x<p.x?-1:1,q=out(3.7*t),lift=ramp((t-.29)*1.45);
    place(g,z.x,z.y+9,0,1);g.scale(s,1);
    var x=12*q,y=-11*q;
    stroke(g,0,0,x,y,6,3,jade,mint);
    leaf(g,8,-2,-.42,14*q,5,false);
    place(g,x,y,.5*q,q);
    B.glow(g,0,0,14,rose,.68);
    for(var j=0;j<5;j++){
      g.rotate(pi*.4);petal(g,0,-4,0,.85,j%2?ivory:'#ffbcd6');
    }
    oval(g,0,0,2.5,2.5,gold);gleam(g,0,0,2.5);g.restore();
    if(lift>0){
      g.translate(x,y);moth(g,t,lift);
    }
    g.restore();
  }
}
M.solo.onyu={scene:roots,draw:butterflies,delay:.03,span:1.02,floor:0};
D.SKFX.w_onyu_x.motion='동료 발밑에 꽃이 피고 나비가 날아오른다';
})(DS);
