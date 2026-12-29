// 풀잎 위를 기며 이슬을 흘리는 달팽이. 각성하면 집을 활짝 펼쳐 동료의 손에 감아 준다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#201639',plum='#4e286a',iris='#9951b6',lilac='#ed9aec',rose='#ffc5eb',
    deep='#114653',jade='#08786c',leaf='#24d38d',dew='#9bffcc',gold='#ffbd51',sun='#fff3a8',white='#fffff5';
function care(c,ev,i){
  var a=c.dewshell,v=c.V;
  M.careBeat(c,ev,i,a.big&&buckler);
  if(!M.visibleCaster(v,a))return;
  if(a.end)c.boom('heal').shake(a.big?.31:.21);
  else if(a.beats.length===1)c.sfx(a.big?'shieldUp':'magic');
  else c.sfx(a.beats.length%2?'water':'heal');
  if(!v.calmN)c.light(c.v.x,c.v.y-.42,a.end?58:31,a.big?rose:dew,a.end?.64:.28,.33);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tsunade',big),{tier:big?5:4,guest:'tsunade',own:1,
    motion:big?'달팽이 집을 펴서 팔에 감싸기':'풀잎을 타고 네 번 이슬 뿌리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(big?lilac:dew);
      var a=M.bindCast(c,'dewshell',care,{big:big,source:c.v,s:c.u.face<0?-1:1,beats:[],party:[]});
      M.windup(c,big?'sink':'rise',c.e.dur,big?4:3);
      c.fx('dewshell',{a:a,dur:c.e.dur+.83});
      c.fx('dewshell',{a:a,L:0,dur:c.e.dur+.83});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 나선의 안쪽은 얇게, 바깥쪽은 넓은 자개판. 보호막이 닳으면 바깥 판부터 벗겨진다.
function shell(g,k,flare,large){
  if(large)for(var i=0;i<8;i++){
    var s=i*pi/4;
    place(g,0,0,s,1);
    poly(g,ink,[-5,-9,-3,-15,2,-19-6*flare,6,-13,5,-8]);
    poly(g,iris,[-4,-9,-2,-15,2,-17-6*flare,5,-13,4,-8]);
    poly(g,lilac,[-3,-11,-2,-15,2,-17-6*flare,0,-12]);
    poly(g,gold,[2,-17-6*flare,5,-13,3,-10,2,-13]);g.restore();
  }
  for(var j=0;j<9;j++){
    var n=sat(k*9-j);if(!n)break;
    place(g,0,0,(j-2)*pi/4,(.61+.055*j)*(.65+.35*n));
    poly(g,ink,[-6,-4,-6,-9,-2,-13,4,-13,8,-9,5,-4]);
    poly(g,large?rose:dew,[-5,-4,-5,-9,-2,-12,4,-12,7,-9,4,-4]);
    poly(g,large?iris:jade,[-5,-4,-4,-9,1,-10,5,-9,3,-4]);
    poly(g,large?lilac:leaf,[-5,-6,-4,-9,0,-10,-2,-6]);
    if(large)box(g,1,-12,3,1,white);
    g.restore();
  }
  poly(g,plum,[-7,-1,-5,-6,0,-7,6,-5,7,1,4,6,-2,7,-6,4]);
  poly(g,gold,[-6,0,-5,-4,-1,-6,4,-5,6,0,4,4,0,6,-4,4,-4,0,-1,-2,2,-1,1,2,-1,2,-1,0,-2,3,1,4,4,1,3,-3,0,-4,-4,-2]);
  poly(g,sun,[-6,0,-5,-4,-1,-6,3,-5,-1,-4,-4,-2]);
}
function buckler(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=sat(r.shd.p/r.full),calm=v.calmN,h=M.wrist(r,name,calm?'':pose);
  var gait=calm||w.t>=1?0:sin(w.t*pi)*(step===2?-1:1);
  var jab=calm||!w.lunge?0:sin(pi*w.lunge.t),block=calm||r.block==null?0:1-ramp((v.gclk-r.block)/.31);
  var tilt=calm?0:sin((v.gclk-a.at)*4)*.13;
  place(g,h.x+1.8+jab*1.5-block,h.y+.93*gait+tilt,h.angle+.41*gait+tilt-.72*jab+1.2*block,h.z*(.29+.095*jab+.17*block));
  if(block)for(var s=-1;s<=1;s+=2)stroke(g,0,-16*s,16*s,0,-9,7*block,gold,white);
  shell(g,k,0,false);g.restore();
}
function snail(g,t,q,big,small){
  var wave=sin(11*t),head=3*wave-3*q,tail=4*sin(11*t-2),toe=23+head;
  // 앞발이 먼저 뻗고 꼬리가 늦게 따라온다. 양쪽 더듬이는 따로 굽힌다.
  for(var i=-1;i<=1;i+=2){
    var x=toe-4+i*(6+sin(8*t+i)*2),y=-11-3*q+i*2;
    poly(g,ink,[toe-7,3,x-1,y,x+1,y,toe-3,3]);
    stroke(g,toe-5,1,x,y,0,2.6,dew,white);
    box(g,x-2,y-2,4,4,ink);box(g,x-1,y-1,2,2,gold);
  }
  poly(g,ink,[-31+tail,14,-19,8,6,4,toe-10,-3,toe-2,-3,toe+2,1,toe+2,8,toe-3,14,6,17,-23+tail,17]);
  poly(g,jade,[-27+tail,14,-18,9,7,5,toe-9,-2,toe-2,-2,toe+1,2,toe+1,8,toe-4,13,6,16,-22+tail,16]);
  poly(g,dew,[-26+tail,14,-17,9,7,4,toe-9,-2,toe-2,-2,toe,1,toe,7,toe-5,11,-14,14]);
  poly(g,white,[6,7,toe-9,-2,toe-2,-2,toe,1,toe-8,1,toe-13,8]);
  box(g,toe-4,2,2,3,ink);box(g,toe-6,6,3,1,iris);
  if(!small)for(var j=0;j<6;j++)box(g,-18+j*5+wave,12+sin(j+11*t),3,2,leaf);
  place(g,-5+wave,1-q*3,big?t*2:.19*wave,(big?.86:1.04)+.09*q);
  shell(g,1,q,big);g.restore();
}
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 바깥쪽 여백으로 풀잎을 띄운다. 각성하면 잎이 휘어 솟고 집이 고개를 든다.
function ride(w,v,a,t){
  var x=w.x*16+8,y=w.y*16+8,top=y-v.cam.y,W=v.W/v.k,H=v.H/v.k;
  var big=a.big,side=a.s,down=top<61&&top<H/2,z=Math.min(big?1.03:.84,W/130,(down?H-top:top)/73);
  if((side>0?W-x+v.cam.x:x-v.cam.x)<z*69)side=-side;
  var u=big?ramp(t/.85):ramp(t/1.85);
  return {s:side,z:z,x:Math.max(v.cam.x+32*z,Math.min(v.cam.x+W-32*z,x+side*z*(big?49+5*sin(t*4):65-40*u))),
    y:y+(down?1:-1)*Math.min((down?H-top:top)-z*27,10+z*(big?20+12*u+4*sin(6*t):30+7*u))};
}
function drop(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,deep,[0,-9,5,-1,5,3,2,6,-2,6,-5,3,-5,-1]);
  poly(g,leaf,[0,-7,4,0,3,4,0,5,-3,4,-4,0]);
  poly(g,white,[0,-4,-1,2,-3,2,-3,0]);g.restore();
}
function shower(g,a,v,r,b,d,small){
  if(d>.48)return;
  var q=v.calmN?.45:sat(d/(a.big?.32:.47)),flow=sin(pi*q),k=out(q),i,w;
  for(i=0;i<b.heal.length&&i<(small?4:10);i++){
    var h=b.heal[i];w=seen(v,h.id);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+14,z=.55+.53*sat(h.n/(w.u.mhp*.19));
    if(!small){
      var dx=r.x+(x-r.x)*k,dy=r.y+(y-r.y)*k-13*flow;
      stroke(g,r.x,r.y+11,dx,dy,12*r.s,5*flow*z,jade,dew);
      drop(g,dx,dy,flow*z);
    }
    for(var s=-1;s<=1;s+=2){
      stroke(g,x,y,x+s*13*k,y-19*q,s*16,7*z*flow,leaf,white);
    }
  }
  for(i=0;i<b.clean.length&&i<9;i++){
    w=seen(v,b.clean[i]);if(!w)continue;
    stroke(g,w.x*16+8,w.y*16+5,w.x*16+8-r.s*19*k,w.y*16-15*k,12,6*flow,iris,rose);
  }
  for(i=0;i<b.gauge.length&&i<9;i++){
    w=seen(v,b.gauge[i]);if(!w)continue;
    var px=w.x*16+8,py=w.y*16+22-10*k;
    stroke(g,px-9,py,px+9,py,-7,5*flow,gold,white);
  }
}
X.kind('dewshell',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];
  if(!w||!b||!v.onScreen(w.x,w.y))return;
  var small=M.compactCast(v),t=v.calmN?.62:v.gclk-a.at,d=v.gclk-b.at,r=ride(w,v,a,t);
  var q=v.calmN?.6:sin(pi*sat(d/(a.big?.27:.46))),fade=a.end?ramp((d-.27)/.53):0;
  if(!p.L){
    if(!small){
      place(g,w.x*16+8,w.y*16+12,0,1-fade);
      g.globalAlpha*=.32;
      oval(g,0,0,(a.big?66:50)+9*q,18+5*q,deep);
      g.restore();
    }
    shower(g,a,v,r,b,d,small);return;
  }
  place(g,r.x,r.y-13*fade,(.12*sin(t*5)-.18*fade)*r.s,r.z*out((t+.06)/.33)*(1-.66*fade));
  g.globalAlpha*=1-fade;g.scale(-r.s,1);
  var lift=5*sin(7*t)+5*q;
  poly(g,ink,[-39,9+lift,-19,13,8,10,35,5-lift,22,19,7,23,-14,23,-31,17]);
  poly(g,jade,[-36,11+lift,-19,14,8,11,33,7-lift,21,18,7,22,-14,22,-30,16]);
  stroke(g,-36,11+lift,34,6-lift,22,7,leaf,dew);
  snail(g,t,q,a.big,small);
  if(!small)for(var i=0;i<5;i++){
    var u=(t*1.25+i*.2)%1;
    drop(g,33-15*i,15+16*u,.46*sin(u*pi));
  }
  g.restore();
}});
M.solo.tsunade={floor:1,delay:.04,span:.86,
  scene:function(g,p){
    var a=p.dewshell;
    if(!a||!a.big||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    // 8개의 껍질 조각이 실제 회복 박자에 하나씩 고개를 든다.
    for(var i=0;i<a.beats.length;i++){
      var u=i*pi/4+p.t*.8,x=p.x+cos(u)*55,y=p.y+sin(u)*20+5;
      stroke(g,x,y,x+16*cos(u),y+9*sin(u),5,7,iris,rose);
    }
  },
  draw:function(g,p,t,v){
    var a=p.dewshell,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    for(var i=0;i<a.party.length&&i<9;i++){
      var o=seen(v,a.party[i]),guard=o&&M.worn(v,o,'vow');if(!guard||guard.a!==a)continue;
      var x=o.x*16+8,y=o.y*16+10,q=sat(t*1.2-.026*i),k=sin(pi*q);
      for(var j=0;j<5;j++){
        var u=2*pi*(j/5+q*.65),r=5+15*k;
        place(g,x+r*cos(u),y+r*.6*sin(u),u,k*(.54+.46*sat(guard.shd.p/guard.full)));
        poly(g,plum,[-7,-5,2,-6,8,-1,4,5,-4,6]);
        poly(g,lilac,[-6,-4,2,-5,7,-1,3,4,-4,5]);
        poly(g,sun,[-6,-4,2,-5,7,-1,-2,-2]);g.restore();
      }
    }
  }
};
})(DS);
