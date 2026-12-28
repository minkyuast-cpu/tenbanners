// 머릿속 방송. 안테나는 시전이 끝나면 접힌다. 각자 건네받은 소리굽쇠는 공격 강화와 함께 거둔다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,sat=D.stellar.brush.sat,ramp=P.ramp;
var ink='#161434',night='#362665',blue='#5167a9',lilac='#ba9cff',glass='#e8eaff',
    plum='#8c3997',rose='#fe7be7',honey='#ffbe68',white='#fffadc',sky='#69ebef';
var gift={key:'atk',draw:fork};
function read(c,ev,i){
  M.careBeat(c,ev,i,null,gift);
  var a=c.tuner;
  if(a.end&&c.dish)c.dish.dur=c.dish.t+.96;
  if(!M.visibleCaster(c.V,a))return;
  if(a.end)c.boom('holy').shake(a.big?.22:.09);
  else c.sfx(a.beats.length===1?'chant':'heal');
  if(!c.V.calmN)c.light(c.v.x,c.v.y-1,a.end?64:30,a.big?rose:lilac,.39,.34);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('profx',big),{guest:'profx',tier:big?5:4,own:1,
    motion:big?'쌍안테나로 다섯 번 전해 주는 응원':'수신기를 펴고 세 번 보내는 신호',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.86:1.44).castPose(lilac);
      var a=M.bindCast(c,'tuner',read,{big:big,s:c.u.face<0?-1:1,beats:[],party:[],source:c.v});
      c.dish=c.fx('signalLoom',{a:a,dur:c.e.dur+1});
    },cancel:M.cancelCast
  });
});
function pin(g,x,y,z,col){
  oval(g,x,y,z,z,ink);oval(g,x,y,z*.76,z*.76,col);oval(g,x-z*.14,y-z*.23,z*.38,z*.34,white);
}
// 한 걸음에는 두 갈래를 뒤로 젖히고 휘두르는 손에서만 음파를 짧게 뽑는다.
function fork(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?1:-1);
  var hit=v.calmN||!w.lunge?0:sin(pi*w.lunge.t),k=hit*.95;
  place(g,h.x+walk*.9,h.y+walk*.45,h.angle-1.12+walk*.41+k,h.z*(a.big?.75:.66));
  if(hit>.04){
    stroke(g,3,-2,12+8*hit,0,-2,3.2*hit,plum,rose);
    stroke(g,3,2,12+8*hit,0,3,3*hit,blue,sky);
    if(a.big)stroke(g,2,0,14+8*hit,0,0,2.2*hit,honey,white);
  }
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,j*(.09+.19*hit+.05*walk),1);g.scale(1,j);
    poly(g,ink,[-1,-1,3,-3,10,-3,8,0,3,0,1,2,-1,2]);
    poly(g,j<0?rose:lilac,[0,0,3,-2.4,9,-2.4,7,-1,3,-1,1,1]);
    stroke(g,4,-2.3,8,-2.3,0,.72,white,glass);g.restore();
  }
  if(a.big)poly(g,sky,[1,0,5,-.86,12+hit*3,0,5,.86]);
  pin(g,0,0,2,honey);g.restore();
}
function seen(v,id){
  var w=v.vu[id];if(w&&!w.u.dead&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 손잡이 옆 두 개의 살이 먼저 벌어지고 안쪽 은판은 한 박자 늦게 돌아선다.
function dish(g,x,y,s,z,open,bend,flash,small){
  place(g,x,y,s*bend,z);g.scale(s,1);
  poly(g,ink,[-7,6,-5,-3,-2,-7,3,-7,6,-3,7,7,3,10,-4,10]);
  poly(g,blue,[-5,5,-4,-4,0,-6,4,-4,5,6,2,8,-4,8]);
  for(var i=-1;i<=1;i+=2){
    place(g,i,0,-i*(1.04-open*1.09),1);g.scale(i,1);
    poly(g,ink,[0,0,6,-3,15,-9,20,-18,22,-18,22,-8,18,1,11,6,4,7,0,5]);
    poly(g,night,[1,1,13,-5,20,-14,20,-7,16,1,10,5,3,5]);
    poly(g,blue,[7,3,16,-5,20,-12,18,-4,12,2]);
    poly(g,lilac,[2,0,12,-7,17,-12,20,-16,19,-10,15,-5,6,1]);
    poly(g,glass,[2,0,12,-8,17,-13,13,-6,5,0]);
    if(!small){
      stroke(g,6,3,19,-4,4,1.6,plum,rose);
      pin(g,20,-15,1.9,honey);
      stroke(g,1,-1,18,-14,-1,.9,lilac,white);
    }
    g.restore();
  }
  var tip=-7-open*8+flash*2;
  poly(g,ink,[-3,0,-1.6,tip,1.6,tip,3,0]);stroke(g,0,0,0,tip,0,2,rose,white);
  pin(g,0,tip,3.6+flash*1.7,flash>.36?sky:honey);
  pin(g,0,3,5,plum);
  if(!small)stroke(g,-3,3,3,3,0,2.2,sky,white);
  g.restore();
}
// 반대편에서 만나는 두 파동의 끝이 점점 가늘어진다.
function wave(g,x,y,q,big){
  var r=(big?94:78)*P.out(q),h=r*.43;
  if(r<1)return;
  g.save();g.translate(x,y);g.globalAlpha*=P.fade(q,.12,.51)*.87;
  for(var s=-1;s<=1;s+=2){
    g.scale(-1,1);
    var end=.21+q*.9;
    g.beginPath();g.ellipse(0,0,r,h,0,-pi*.49,end);
    g.ellipse(0,0,r*.92,h*.95,0,end,-pi*.49,true);g.closePath();
    g.fillStyle=big?rose:lilac;g.fill();
    g.beginPath();g.ellipse(0,0,r*.98,h*.99,0,-1.13,end);
    g.lineWidth=1.2;g.strokeStyle=glass;g.stroke();
    pin(g,r*Math.cos(end),h*sin(end),2.1,sky);
  }
  g.restore();
}
X.kind('signalLoom',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!v.onScreen(w.x,w.y))return;
  var small=M.compactCast(v),n=a.beats.length-1,b=a.beats[n],dt=b?v.gclk-b.at:0;
  var t=v.calmN?.39:v.gclk-a.at,d=v.calmN?.13:dt,press=sin(sat(d/.28)*pi);
  var end=a.end?ramp((dt-.4)/.5):0,open=ramp(t/.32)*(1-end),s=a.s;
  var x=w.x*16+8,y=w.y*16+2,h=y-12-open*9+press*2;
  if(end>=1)return;
  if(!small&&!v.calmN)for(var j=n;j>=0&&j>n-3;j--){
    var age=(v.gclk-a.beats[j].at)/.8;
    if(age<1)wave(g,x,h+5,age,a.big);
  }
  var z=(small?.74:1)*(.44+.64*open+.16*press)*(1-end);
  if(a.big){
    var shift=open*(18+7*ramp(t/.6))+press*4;
    // 듣는 동안 양쪽을 모았다가 마지막 회복에 벌린다.
    var sweep=a.end?ramp(d/.24):0;
    shift+=9*sweep;
    for(var i=-1;i<=1;i+=2){
      stroke(g,x,y-3,x+i*shift,h+4,i*8,4*z,ink,blue);
      var spread=i===s?open:ramp((t-.09)/.32)*(1-end);
      dish(g,x+i*shift,h+4+7*sweep,i,z*.86,spread,.31+.39*press+.54*end+.62*sweep,press,small);
    }
    var lift=h-8-6*sweep;
    stroke(g,x,h+2,x,lift,0,6*z,ink,lilac);
    pin(g,x,lift,(6+press*3)*z,rose);
    if(!small)stroke(g,x-11*z,lift,x+11*z,lift,0,1.2*z,rose,white);
    stroke(g,x-shift,h-5,x+shift,h-5,-13,4*z,lilac,white);
  }else dish(g,x,h,s,z*1.12,open,.26+.39*press-.47*ramp(t/.9),press,small);
  if(!b)return;
  for(j=n;j>=0&&j>=n-1;j--){
    var r=a.beats[j],elapsed=v.gclk-r.at;
    if(elapsed>.52)break;
    var q=v.calmN?.85:P.out(sat(elapsed/.4)),fade=v.calmN?.67:P.fade(elapsed/.52,.07,.64);
    for(i=0;i<r.heal.length&&i<(small?3:8);i++){
      var o=seen(v,r.heal[i].id);if(!o)continue;
      var tx=o.x*16+8,ty=o.y*16+5,k=tx<x?-1:1,sx=x+(a.big?20*k:0);
      var px=sx+(tx-sx)*q,py=h+(ty-h)*q-(9+i%3*3)*4*q*(1-q);
      if(!small)stroke(g,sx,h,tx,ty,-22,2*fade,lilac,white);
      if(fade>.02)pin(g,px,py,3.8*fade,sky);
      if(q>.67)stroke(g,tx-7,ty,tx+7,ty,-9,3*fade,sky,white);
    }
  }
}});
M.solo.profx={delay:.04,span:.83,floor:1,
  scene:function(g,p){
    var a=p.tuner;
    if(!a||a.cut||a.end||a.source.u.dead||a.source.u.veil||a.source.gone)return;
    var q=sat((p.t-p.mark)/.61);
    stroke(g,p.x-16,p.y+3,p.x+16,p.y+3,6+q*6,2*sin(q*pi),blue,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.tuner;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<8;i++){
      var o=seen(v,a.party[i]),r=o&&M.worn(v,o,'rally');if(!r||r.a!==a)continue;
      var q=sat(1.39*t-.043*i),x=o.x*16+8,y=o.y*16+9,z=P.fade(q,.12,.74);
      if(!z)continue;
      var s=o.u.face<0?-1:1;
      for(var k=-1;k<=1;k+=2){
        var dx=k*(2+14*(1-q)),dy=-5-9*sin(pi*q);
        stroke(g,x+dx,y+dy,x+5*s,y,dx*.58,3.2*z,k<0?plum:blue,k<0?rose:sky);
        pin(g,x+dx,y+dy,2.5*z,honey);
      }
    }
  }
};
})(DS);
