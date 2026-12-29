// 물살을 가르는 가오리. 첫 치료를 받은 동료의 팔에는 같은 무늬의 지느러미가 남는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#0c2135',navy='#103c51',deep='#12626a',sea='#139b89',jade='#45d9ad',
    mint='#97ffdd',pearl='#ecfff3',steel='#98b7d3',amber='#ffcc77';
function watch(c,ev,i){
  var a=c.tideveil,v=c.V;
  M.careBeat(c,ev,i,bracer);
  if(!M.visibleCaster(v,a))return;
  if(a.end)c.boom('heal').shake(a.big?.29:.13);
  else c.sfx(a.big&&a.beats.length===3?'slash':a.beats.length===1?'shieldUp':'heal');
  if(!v.calmN)c.light(c.v.x,c.v.y-.65,a.end?60:36,mint,a.end?.62:.27,.42);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('unohana',big),{guest:'unohana',tier:big?5:4,own:1,
    motion:big?'물살을 되감아 양 날개로 감싸기':'첫 물결에 지느러미를 두르고 세 번 회복',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.6).castPose(jade);
      var a=M.bindCast(c,'tideveil',watch,{big:big,beats:[],party:[],source:c.v,s:c.u.face<0?-1:1});
      M.windup(c,'rise',c.e.dur,big?5:3);
      c.fx('tideveil',{a:a,dur:c.e.dur+.84});
      c.fx('tideveil',{a:a,L:0,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});
// 평소에는 손목 뒤로 접혀 있다. 공격하면 손을 따라 펴고, 막은 만큼 겉날이 짧아진다.
function bracer(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=sat(r.shd.p/r.full),calm=v.calmN,h=M.wrist(r,name,calm?'':pose);
  var run=calm||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var thrust=calm||!w.lunge?0:sin(pi*w.lunge.t);
  var block=calm||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.29);
  place(g,h.x+1.1+thrust,h.y+.7*run,h.angle+.25*run+.52*thrust,.89*h.z);
  for(var s=-1;s<=(a.big?1:-1);s+=2){
    g.save();g.scale(-1,s);
    place(g,0,0,-.65+.48*k+.72*thrust-.52*block,.54+.5*k);
    poly(g,ink,[3,-1,2,3,-2,4,-7,9,-5,3,-2,0]);
    poly(g,sea,[2,0,1,3,-2,3,-6,7,-4,3,-2,1]);
    poly(g,a.big?pearl:mint,[2,0,-1,3,-6,7,-4,3,-2,1]);
    g.restore();g.restore();
  }
  P.oval(g,0,0,2.5,2.2,ink);P.oval(g,0,0,1.6,1.4,a.big?amber:jade);
  if(thrust)stroke(g,-3,-9,10,2,-9,4*thrust,jade,pearl);
  if(block)stroke(g,1,-7,1,7,-9,6*block,mint,pearl);
  g.restore();
}
// 어깨가 내려간 뒤에야 끝이 휘는 날개와, 몸을 뱅글 돌 때 드러나는 은빛 배.
function ray(g,t,bank,big,small){
  var flap=sin(8*t),tip=sin(8*t-.83),tail=sin(6*t)*6,roll=ramp((bank-.26)/.56);
  stroke(g,-6,0,-34,tail,8*sin(6*t+1),2.5,deep,mint);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s*(.93+.16*flap+s*.32*bank));
    var x=-12+3*tip,y=20+3*tip;
    poly(g,ink,[12,2,7,9,0,14,x,y,x+2,y-5,-9,10,-12,3,-7,0]);
    poly(g,sea,[11,2,6,8,0,13,x+1,y-1,x+3,y-5,-7,9,-11,3,-8,1]);
    poly(g,deep,[6,5,-1,11,x+4,y-3,-7,9,-11,3,-5,2]);
    poly(g,big?pearl:mint,[10,2,10,4,4,10,x+1,y-1,0,11,5,6]);
    poly(g,jade,[7,3,2,9,-4,13,-1,8,-6,6,-3,3]);
    if(big)poly(g,steel,[-7,9,x+3,y-5,-9,8,-14,4,-9,5]);
    if(!small){
      g.fillStyle=mint;g.fillRect(-5,9,2,1);g.fillRect(-7,6,1,2);g.fillRect(1,7,1.5,1.5);
    }
    poly(g,ink,[6,1,9,5,14,5,17,3,16,6,12,8,7,6]);
    poly(g,jade,[8,3,11,6,15,5,13,7,9,6]);
    g.restore();
  }
  poly(g,navy,[-13,0,-5,-5,6,-6,12,-3,12,3,6,6,-5,5]);
  var belly=[-12,0,-4,-4,6,-5,11,-3,11,3,6,5,-4,4];
  poly(g,sea,belly);
  if(roll){g.save();g.globalAlpha*=roll;poly(g,pearl,belly);g.restore();}
  poly(g,mint,[-9,0,1,-3,9,-2,5,0,8,2,1,2]);
  poly(g,deep,[-11,0,0,-1,3,0,-1,1]);
  for(var j=-1;j<=1;j+=2){
    g.fillStyle=ink;g.fillRect(6,j*4-1,4,2);
    g.fillStyle=amber;g.fillRect(8,j*4-1,1.5,1.5);
    if(roll)for(var n=0;n<3;n++)stroke(g,-5+n*3,0,-3+n*3,4*j,1,1.3*roll,deep,sea);
  }
}
// 기술명과 회복 숫자 옆으로 돌아 들어간다. 위쪽 길이 좁으면 발밑으로 지나간다.
function glide(w,v,a,t){
  var x=w.x*16+8,y=w.y*16+8,h=y-v.cam.y,H=v.H/v.k,W=v.W/v.k;
  var side=a.s,below=h<47&&h<H/2,big=a.big,bend=big?sin(t*4.4-.6):0;
  var z=Math.min(big?1.17:.92,W/105,Math.max(.42,((below?H-h:h)-8)/59));
  var d=big?50-13*bend:64-44*ramp(t/1.52),pad=z*34;
  if((side>0?W-x+v.cam.x:x-v.cam.x)<pad+25)side*=-1;
  return {x:Math.max(v.cam.x+pad,Math.min(v.cam.x+W-pad,x+side*d*z)),
    y:y+(below?1:-1)*(10+z*(big?31+7*cos(t*4.4-.6):23+8*sin(t*3))),
    z:z,s:side,bank:bend};
}
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
function heal(g,v,r,b,d,small){
  if(d>.32)return;
  var q=v.calmN?.5:sat(d/.32),k=out(q),wave=sin(pi*q),w,i;
  for(i=0;i<b.heal.length&&i<(small?4:10);i++){
    var target=b.heal[i];w=seen(v,target.id);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+14,size=3+5*sat(target.n/(w.u.mhp*.21));
    if(!small)stroke(g,r.x,r.y,x,y,-24*r.s,size*wave*.66,sea,mint);
    stroke(g,x-13*k,y,x+13*k,y,8,wave*size,jade,pearl);
  }
  for(i=0;i<b.clean.length&&i<9;i++){
    w=seen(v,b.clean[i]);if(!w)continue;
    stroke(g,w.x*16+8,w.y*16+8,w.x*16+8-16*r.s*k,w.y*16-5*k,-8,5*wave,'#955286',pearl);
  }
  for(i=0;i<b.gauge.length&&i<9;i++){
    w=seen(v,b.gauge[i]);if(!w)continue;
    var tx=w.x*16+8,ty=w.y*16+21-10*k;
    stroke(g,tx-9,ty,tx+9,ty,-7,4*wave,amber,pearl);
  }
}
X.kind('tideveil',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];
  if(!w||!b||!v.onScreen(w.x,w.y))return;
  var t=v.calmN?.56:v.gclk-a.at,d=v.gclk-b.at,small=M.compactCast(v);
  var r=glide(w,v,a,t),fade=a.end?ramp((d-.35)/.47):0,up=out((t+.06)/.29);
  if(!p.L){
    if(!small){
      g.save();g.globalAlpha*=.26*(1-fade);
      P.oval(g,w.x*16+8,w.y*16+11,(a.big?57:44)*up,19*up,navy);g.restore();
    }
    heal(g,v,r,b,d,small);return;
  }
  place(g,r.x,r.y,(.17-.52*r.bank-.32*fade)*r.s,r.z*up);
  g.globalAlpha*=1-fade;g.scale(-r.s,1);
  if(!small){
    var trail=sin(t*7)*4;
    for(var s=-1;s<=1;s+=2)stroke(g,-2,s*13,-32+trail,s*(13+trail),s*7,1.6,sea,mint);
  }
  ray(g,t,r.bank,a.big,small);g.restore();
}});
M.solo.unohana={floor:1,delay:.04,span:.89,
  scene:function(g,p){
    var a=p.tideveil;if(!a||a.cut||a.end||a.source.u.dead||a.source.u.veil||a.source.gone)return;
    var b=a.beats[2];if(!a.big||!b)return;
    var q=sat((p.t-b.at+a.at)/.57);if(q<=0||q>=1)return;
    place(g,p.x,p.y,0,1);g.scale(a.s,1);
    g.beginPath();g.arc(0,0,46,2*pi*Math.max(0,q-.42),2*pi*q);
    g.strokeStyle=pearl;g.lineWidth=2.6*sin(pi*q);g.stroke();g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.tideveil,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var r=glide(w,v,a,v.gclk-a.at);
    for(var i=0;i<a.party.length&&i<9;i++){
      var o=seen(v,a.party[i]),guard=o&&M.worn(v,o,'vow');if(!guard||guard.a!==a)continue;
      var q=sat(t*1.24-.03*i),k=ramp(q/.72),lift=sin(pi*q),x=o.x*16+8,y=o.y*16+10;
      for(var s=-1;s<=1;s+=2){
        var tx=r.x+(x-r.x)*k+s*16*lift,ty=r.y+(y-r.y)*k-8*lift;
        stroke(g,tx,ty,x+s*11*lift,y+6*lift,13*s,6*lift,steel,pearl);
      }
    }
  }
};
})(DS);
