// 약을 담은 유리 날개. 회복은 박자마다, 발목에 묶인 꽃과 팔에 단 날개는 남은 효과를 따라간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1c102f',indigo='#402071',violet='#8948e9',pink='#ff79cc',lilac='#f4c7ff',
    teal='#005678',aqua='#04b1bb',green='#40fbd0',mint='#adffeb',gold='#ffb137',sun='#fff58e',white='#fffffa';
function read(c,ev,i){
  var a=c.dewings,v=c.V,targets=ev[i].ids||[],claimed=Object.create(null);
  M.careBeat(c,ev,i,null,a.big&&{key:'def',draw:brace});
  // 첫 회복과 동시에 적은 느려진다. 게이지가 빈 적도 느려지고, 면역인 적도 게이지는 줄 수 있다.
  if(a.beats.length===1)while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];if(!w||w.u.dead||w.gone)continue;
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
    if(e.t!=='status'||e.s!=='slow'||w.u.side===c.u.side||targets.indexOf(e.id)<0||claimed[e.id])continue;
    claimed[e.id]=true;
    var st=M.activeStatus(c,w,ev,i,0);if(!st)continue;
    M.clasp(c,w,'st','slow',anklet);w.snare.full=st.t;a.slow.push(e.id);
  }
  var u=M.visibleCaster(v,a);if(!u)return;
  if(a.beats.length===1)c.boom(a.loss.length||a.slow.length?'poison':'magic');
  else if(!a.end)c.sfx('runeTick');
  else c.boom('heal').shake(a.big?.28:.18).stop(.045);
  if(!v.calmN){
    c.light(u.x,u.y,a.end?44:30,a.beats.length===1?pink:green,a.end?.8:.55,.32);
    if(a.end)c.flash(mint,a.big?.1:.07);
  }
}
function cast(c){
  var v=c.V,s=c.u.face<0?-1:1,big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(lilac);
  var x=c.ux*16+8-v.cam.x-v.W/v.k/2;
  var a=M.bindCast(c,'dewings',read,{big:big,s:s,source:c.v,beats:[],party:[],loss:[],slow:[],
    side:Math.abs(x)<9?s:x>0?-1:1,up:c.uy*16+8-v.cam.y>=v.H/v.k/2});
  if(!c.on)return;
  M.windup(c,'rise',.25,2);
  c.fx('wi_h_huatuo',{a:a,L:0,dur:c.e.dur+.8});
  c.fx('wi_h_huatuo',{a:a,L:1,dur:c.e.dur+.8});
}
D.WI_HFX.huatuo={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('huatuo',big),{guest:'huatuo',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'유리 날개를 펼쳐 팔에 달기':'꽃바늘로 약 세 방울 떨구기'});
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gleam(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,sun,[0,-9,2,-2,7,0,2,2,0,9,-2,2,-7,0,-2,-2]);
  rect(g,white,-1,-3,2,6);g.restore();
}
function drop(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,teal,[0,-8,5,0,5,4,2,7,-2,7,-5,4,-5,0]);
  poly(g,c,[0,-6,4,1,3,4,0,6,-4,3,-4,1]);rect(g,white,-2,0,2,3);g.restore();
}
// 보랏빛 잎이 두 발 사이에서 당겨진다. 한 발을 들면 딛고 있는 쪽 잎은 바닥에 남긴다.
function anklet(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var recoil=still||!w.hit?0:sin(pi*sat(w.hit.t));
  var jab=still||!w.lunge?0:sin(pi*w.lunge.t),k=sat(w.u.st.slow.t/w.snare.full);
  g.globalAlpha*=.52+.48*k;
  for(var s=-1;s<=1;s+=2){
    place(g,s*(2+jab)-recoil,-.4-Math.max(0,s*walk)*1.6-recoil,.25*walk-.42*jab+s*.48*recoil,.78+.16*k);
    g.scale(s,1);
    poly(g,ink,[-3,1,0,-2,3,-3,5,-6,5,-1,3,1]);
    poly(g,violet,[-2,0,2,-2,4,-4,3,0]);rect(g,pink,2,-2,1.6,1.6);g.restore();
  }
}
// 넓은 날개 끝의 초록 유리와 금테가 팔에 붙는다. 공격을 내밀 때 손목을 타고 앞으로 펼친다.
function brace(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.plate,name,still?'':pose);
  var walk=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var jab=still||!w.lunge?0:sin(pi*w.lunge.t),block=still||!w.hit?0:sin(pi*sat(w.hit.t));
  place(g,h.x+1.4+jab-block,h.y+walk-block,h.angle+.23*walk-.7*jab+.35*block,h.z*(.34+.09*jab+.09*block));
  g.globalAlpha*=ramp(w.plate.buff.t*3);
  poly(g,ink,[-5,8,-5,-5,1,-11,10,-15,8,0,4,8,-1,12]);
  poly(g,gold,[-3,7,-3,-4,1,-9,8,-12,6,0,3,7,-1,10]);
  poly(g,teal,[-2,6,-2,-3,6,-9,4,1,-1,8]);
  poly(g,green,[-2,4,-2,-3,6,-9,2,-1]);rect(g,white,-1,-4,3,3);
  if((jab||block)&&!M.compact(v))stroke(g,9,-19,4,13,-12*(jab+block),6*(jab+block),block?gold:aqua,block?sun:mint);
  g.restore();
}
// 기본은 나란히 접힌 꽃잎 세 장이 한 장씩 뒤로 젖혀지며 금바늘을 누른다.
function needle(g,n,q){
  var i;
  for(i=-1;i<=1;i++){
    var fired=i+2<=n;
    place(g,0,-4,i*(fired?.76+.38*q:.23),1);
    poly(g,ink,[-2,6,-9,-11,-8,-20,0,-30,7,-21,9,-12,3,6]);
    poly(g,indigo,[-1,3,-7,-11,-6,-20,0,-27,6,-19,7,-12,2,3]);
    poly(g,fired?pink:violet,[0,0,-6,-13,0,-26,5,-16]);
    poly(g,lilac,[-6,-13,0,-26,-2,-15,0,-6]);rect(g,white,-2,-19,2,4);g.restore();
  }
  rect(g,ink,-3,0,6,25);rect(g,gold,-2,0,4,23);rect(g,sun,-1,4,1,19);
  place(g,0,-7+7*q,0,1);
  rect(g,ink,-7,-4,14,19);rect(g,mint,-5,-3,10,16);rect(g,teal,-4,-1,8,12);
  rect(g,green,-4,1+5*q,8,9-5*q);rect(g,white,-4,-1,2,8);
  for(i=0;i<3;i++)rect(g,mint,1,2+i*3,3,1);
  rect(g,ink,-10,-5,20,5);rect(g,gold,-9,-4,18,3);rect(g,sun,-8,-4,12,1);
  rect(g,gold,-7,11,14,3);g.restore();
  drop(g,0,26+3*q,.38+.38*q,mint);
  gleam(g,-8,8,q*.69);
}
// 각성은 네 개의 경첩으로 위아래 날개를 따로 편다. 매 박자 유리 한 장에 불이 들어온다.
function pane(g,lit,small){
  poly(g,ink,[0,4,5,-12,15,-22,32,-27,29,-12,24,-9,24,-5,18,0,11,0]);
  poly(g,lit?gold:violet,[2,2,7,-11,16,-20,30,-25,27,-13,21,-10,21,-6,17,-2,10,-2]);
  poly(g,lit?teal:indigo,[4,0,9,-11,16,-18,28,-23,25,-14,19,-11,18,-6]);
  poly(g,lit?green:pink,[5,-1,10,-11,27,-22,19,-13]);
  poly(g,lit?mint:lilac,[9,-8,10,-11,27,-22,16,-12]);
  if(!small){
    poly(g,ink,[6,0,16,-10,23,-13,19,-11,13,-4]);
    rect(g,white,17,-16,3,3);rect(g,lit?sun:lilac,13,-6,3,2);
  }
}
function wings(g,n,q,t,close,small){
  var s,flap=.4+.53*out(t/.22)+.12*q-.3*sin(t*8)*sin(t*8);
  for(s=-1;s<=1;s+=2){
    if(!small){
      g.save();g.scale(s,1);
      stroke(g,0,-9,14,-26+4*q,-13,3,indigo,gold);
      gleam(g,14,-26+4*q,.44+.35*q);
      if(n===4){
        stroke(g,7,8,33,-9,-35,5*q,aqua,mint);
        gleam(g,33,-9,.7*q);
      }
      g.restore();
    }
    g.save();g.scale(s*flap,1);
    place(g,0,2,-.65*(1-out((t-.14)/.27))-.25*q+close,.77);
    g.scale(1,-1);pane(g,n>=(s<0?3:4),small);g.restore();
    place(g,0,0,.32-.39*q-.36*close,1);
    pane(g,n>=(s>0?2:1),small);g.restore();
    g.restore();
  }
  rect(g,ink,-3,-17,6,36);rect(g,gold,-2,-15,4,32);rect(g,sun,-2,-15,2,22);
  poly(g,ink,[0,-13,9,-3,7,6,0,12,-7,6,-9,-3]);
  poly(g,gold,[0,-11,7,-3,5,6,0,10,-5,6,-7,-3]);
  drop(g,0,0,.86+.37*q,mint);
  rect(g,ink,-4,11,8,4);rect(g,sun,-3,12,6,2);gleam(g,0,19,.55+.21*q);
}
function seen(v,id){
  var w=v.vu[id];if(w&&!w.gone&&!w.u.veil&&!w.u.dead&&v.onScreen(w.x,w.y))return w;
}
// 시전할 때 정한 쪽으로 따라가야 걸어서 화면 가운데를 지나도 반대쪽으로 튀지 않는다.
function perch(v,w,a,t,q){
  var W=v.W/v.k,H=v.H/v.k,z=Math.min(W/182,H/120,1),x=16*w.x+8,y=16*w.y+8;
  var dx=a.big?52+9*q:47+11*sin(t*7),dy=a.big?25+4*q:25+10*cos(t*7);
  return {x:Math.max(v.cam.x+44*z,Math.min(v.cam.x+W-44*z,x+a.side*dx*z)),
    y:Math.max(v.cam.y+38*z,Math.min(v.cam.y+H-38*z,y+(a.up?-1:1)*dy*z)),z:z};
}
// 회복을 받은 사람에게 약방울을 나르는 작은 나비. 몸통을 따라 날갯죽지부터 접힌다.
function ferry(g,x,y,t,z){
  place(g,x,y,.39*sin(t*9),z);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s*(.31+.69*Math.abs(sin(t*17))),1);
    poly(g,ink,[0,-1,6,-6,8,-5,7,0,4,1,5,4,2,5,0,3]);
    poly(g,violet,[0,0,7,-5,6,-1,3,1,4,3,1,4]);
    poly(g,lilac,[1,0,7,-5,5,-1,2,1,4,2,2,3]);g.restore();
  }
  rect(g,white,-.7,-2,1.4,5);g.restore();
}
function splash(g,v,a,b,r,u,t,small){
  var i,j,h,w,x,y,z,k=sin(pi*u);
  if(t<.4){
    var f=t/.4;
    for(i=0;i<a.loss.length&&i<13;i++){
      h=a.loss[i];w=seen(v,h.id);if(!w)continue;
      x=w.x*16+8;y=w.y*16+8+9*f;
      place(g,x,y,0,(.55+h.n/110)*sin(pi*f));
      poly(g,indigo,[-10,-6,0,-1,10,-6,7,0,0,5,-7,0]);
      poly(g,pink,[-9,-5,0,0,9,-5,0,3]);g.restore();
    }
  }
  if(u>=1)return;
  for(i=0;i<b.heal.length&&i<(small?5:10);i++){
    h=b.heal[i];w=seen(v,h.id);if(!w)continue;
    x=w.x*16+8;y=w.y*16+13;z=.5+.6*sat(h.n/(w.u.mhp*.28));
    if(!small){
      // 바늘을 돌릴 때 끝에서 출발한 물방울이 휘어진 약줄기와 같은 길을 지난다.
      var d=ramp(u*1.16),bend=(r.y<y?21:-21)*a.side,dx=x-r.x,dy=y-r.y;
      var l=Math.sqrt(dx*dx+dy*dy)||1,arc=2*d*(1-d),along=d*d+.48*arc;
      stroke(g,r.x,r.y,x,y,bend,9*k*z,teal,green);
      var px=r.x+dx*along-dy*bend*arc/l,py=r.y+dy*along+dx*bend*arc/l;
      drop(g,px,py,k*z,mint);
      if(i<5)ferry(g,px,py-6-3*sin(i+t*6),t+i,k*(.64+.42*z));
    }
    for(j=-1;j<=1;j+=2)stroke(g,x,y,x+j*(6+9*k),y-21*u,j*13,9*k*z,aqua,mint);
  }
}
X.kind('wi_h_huatuo',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),n=a.beats.length,b=a.beats[n-1];
  if(!b||!w||!v.onScreen(w.x,w.y))return;
  var t=v.calmN?.24:v.gclk-a.at,d=v.calmN?.14:v.gclk-b.at,u=sat(d/(a.end?.54:a.big?.5:.31));
  var q=sin(pi*u),close=a.end?ramp((d-.33)/.36):0;
  if(close>=1)return;
  var r=perch(v,w,a,t,q),small=M.compactCast(v);
  var z=r.z*(.55+.45*out(t/.15))*(1-.65*close)*(a.big?.6+n*.05+.14*q:.86);
  var angle=a.side*(a.big?.13*sin(t*5):.44-.36*cos(t*7));
  r.y-=9*close;
  if(!p.L){
    var tip=z*(a.big?19:26+3*q);
    r.x-=sin(angle)*tip;r.y+=cos(angle)*tip;
    if(!small)stroke(g,w.x*16+8,w.y*16+6,r.x,r.y,-a.side*(15+12*q),4*(1-close),violet,lilac);
    splash(g,v,a,b,r,u,t,small);return;
  }
  place(g,r.x,r.y,angle,z);g.globalAlpha*=1-close;
  if(a.big)wings(g,n,q,t,close,small);else needle(g,n,q);
  g.restore();
}});
M.solo.huatuo={floor:1,delay:.03,span:.89,
  scene:function(g,p){
    var a=p.dewings;
    if(!a||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var j=-1;j<=1;j+=2)stroke(g,p.x+j*5,p.y,p.x+j*(12+17*p.h),p.y-22*p.h,12*j,5*sin(pi*p.h),violet,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.dewings;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<10;i++){
      var w=seen(v,a.party[i]),r=w&&M.worn(v,w,'plate');if(!r||r.a!==a)continue;
      var u=sat(t*1.18-i*.02),k=sin(pi*u);
      for(var s=-1;s<=1;s+=2){
        place(g,w.x*16+8+s*(5+3*k),w.y*16+14,s*(.95-.52*k),.47*k);
        g.scale(s,1);pane(g,true,true);g.restore();
      }
    }
  }
};
})(DS);
