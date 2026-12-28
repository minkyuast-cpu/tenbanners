// 손에서 자라는 벼락칼. 두 번째 벨 때 남긴 번개 자국과 손에 남은 되치기는 따로 걷는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var night='#111931',indigo='#273880',blue='#3283ed',sky='#58b8ff',ice='#69faff',white='#efffff',violet='#936aff',red='#ff405c';
function read(c,events,i){
  var a=c.fulgur,v=c.V,e=events[i],b={at:v.gclk},id=e.ids&&e.ids[0],w=v.vu[id];
  a.beats.push(b);if(e.last)a.end=b;
  if(w&&!w.gone)a.tid=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&a.big&&h.t==='buff')M.wearEvent(c,events,i,'ctr',carry);
    if(h.id!==id||!w||w.gone||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil)b.hit=id;
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var m=w.u.st.mark;
      if(m&&m.p===a.power&&(!c.ally||m.by===a.id))M.clasp(c,w,'st','mark',brand);
    }
  }
  if(!b.hit)return;
  var x=w.x,y=w.y,big=a.big;
  if(!e.last){
    if(e.t==='ultPulse'){
      if(!c.calm)c.light(x,y,22,sky,.45,.14);
      return;
    }
    c.sfx('zap').shake(big?.2:.16);
    if(c.calm)return;
    c.light(x,y,big?40:36,white,.7,.2);
    if(big){c.pose('rise',.45,5);a.pose=c.v&&c.v.skp;}
    else{
      c.stop(.04).lunge().ghost(-c.dx*.4,-c.dy*.4,sky,.35,.5);
      c.spray(x,y-.2,[sky,ice,white],12,c.ang,.8,{spd:130,up:20,life:.35,size:2});
    }
    return;
  }
  c.boom(big?'thunderBig':'yoruCut').shake(big?.45:.28).stop(big?.09:.06);
  if(c.calm)return;
  c.light(x,y,44,white,.85,.35);
  c.fx('crack',{x:x,y:y+.3,r:big?34:18,n:big?9:6,c:sky,dur:2.2});
  if(big){
    c.flash(white,.1).ring(x,y+.2,58,sky,{dur:.45,w:3});
    c.fx('stain',{x:x,y:y+.3,r:26,c:night,c2:sky,dur:2.6});
    c.spray(x,y,[sky,ice,white,night],22,-pi/2,2.8,{spd:130,up:50,life:.55,size:2});
  }else{
    b.angle=c.ang-a.s*.85;
    if(v.skLast[a.id]===c)c.lunge();
    c.spray(x,y-.2,[sky,white,indigo],12,b.angle,.5,{spd:130,up:16,life:.45,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sasuke',big),{guest:'sasuke',tier:big?5:4,own:1,
    motion:big?'먹구름에서 벼락을 불러 칼에 감기':'번개를 찔러 넣고 비스듬히 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.65:1.1).castPose(sky).sfx('sasukeBirds');
      if(!c.calm)c.light(c.ux,c.uy-.2,29,sky,.51,.4).pose(big?'rise':'back',big?.4:.62,big?4:5);
      var m=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'fulgur',read,{big:big,s:c.dx<-.01?-1:1,tid:M.castTarget(c),times:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+8,tx:c.cx*16+8,ty:c.cy*16+8,beats:[],power:m.p,pose:c.v&&c.v.skp});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      if(big&&!c.calm)c.fx('star',{x:c.ux+a.s*.15,y:c.uy-.5,s:7,c:red,dur:.3});
      c.fx('fulgurStorm',{a:a,dur:c.e.dur+.78});
      c.fx('fulgurSword',{a:a,dur:c.e.dur+.47});
    },
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.skp===c.fulgur.pose)c.v.skp=null;
    }
  });
});
// 불꽃의 심과 푸른 테를 같은 꺾임으로 그린다.
function fork(g,x,y,u,v,t,width){
  var d=Math.hypot(u-x,v-y),h=Math.min(7,d*.16)*(1+.31*sin(t*23));
  if(d<1||width<.02)return;
  place(g,x,y,Math.atan2(v-y,u-x),1);
  g.lineJoin='bevel';g.beginPath();g.moveTo(0,0);g.lineTo(d*.21,h*.35);g.lineTo(d*.33,h*.84);
  g.lineTo(d*.51,-h);g.lineTo(d*.48,h*.64);g.lineTo(d*.72,-h*.42);g.lineTo(d,0);
  if(d>45){g.moveTo(d*.33,h*.84);g.lineTo(d*.26,h*1.68);g.lineTo(d*.42,h*1.41);g.lineTo(d*.48,h*2.11);}
  g.lineWidth=width*3;g.strokeStyle=blue;g.stroke();
  g.lineWidth=width*1.85;g.strokeStyle=ice;g.stroke();
  g.lineWidth=width;g.strokeStyle=white;g.stroke();
  g.restore();
}
// 검은 강철 두 쪽이 벌어지며 가운데에 숨은 날이 나온다.
function blade(g,big,t,open,lean){
  var light=big?violet:sky;
  poly(g,night,[-12,-2,4,-2,4,2,-12,2]);
  poly(g,light,[-13,0,-10,-2,-6,0,-10,2]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    place(g,2,0,.17*open,1);
    poly(g,night,[-6,0,-9,10,1,6,11,6,17,3,25,5,41,0]);
    poly(g,light,[-4,1,-7,8,2,4,10,5,19,2,25,4,38,0]);
    poly(g,white,[-6,7,2,3,12,4,20,1,9,3,1,2]);
    poly(g,indigo,[0,1,5,4,19,1,24,3,36,0]);g.restore();
    g.restore();
  }
  poly(g,night,[3,-2,24,-3,34,-2,50,-5,44,1,19,3,3,2]);
  poly(g,ice,[5,-1,25,-2,36,-1,49,-4,42,1,18,2,5,1]);
  poly(g,blue,[6,-1,28,-2,18,0,38,-1,12,1]);
  poly(g,white,[5,2,31,-1,24,1,48,-4,40,1,11,3]);
  poly(g,night,[-4,0,3,-5,10,0,3,5]);poly(g,big?red:sky,[-2,0,3,-3,9,0,3,3]);
  poly(g,white,[1,0,3,-2,6,0,3,1]);
  if(!lean||open>.55)fork(g,7,-1,49,-4,t,1.14+.65*open);
  if(!lean&&open>.1)fork(g,5,1,35,7*open,t+.13,1.2*open);
}
// 먹구름은 부대 아래에 놓고 세 번째 벼락은 구름 밖으로 내보낸다. 시전이 끊기면 다음 번개도 오지 않는다.
function accent(g,v,k,b,t,span,x,y){
  if(t<0||t>=span)return;
  g.save();b.sd=47;b.dur=span;
  X.KINDS['sasuke_'+k].draw(g,b,t/span,v.time,v,x,y);g.restore();
}
X.kind('fulgurStorm',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),h=v.vu[a.tid];if(!w||h&&(h.gone||h.u.veil))return;
  var x=h?h.x*16+8:a.tx,y=h?h.y*16+8:a.ty,s=a.s,b=a.beats,n=b.length,z=a.end;
  var t=v.gclk-a.at,d=z?v.gclk-z.at:-1,lean=M.compact(v);
  if(d>.73)return;
  if(v.calmN){
    place(g,x,y+4,0,1);
    for(var k=-1;k<=1;k+=2)stroke(g,0,0,k*21,-5,k*4,4,indigo,ice);
    if(a.big)poly(g,blue,[-4,-34,7,-40,1,-31,5,-32,-4,-17,-1,-27,-6,-25]);
    g.restore();return;
  }
  if(!a.big){
    if(b[0]&&b[0].hit)accent(g,v,'spear',{tid:a.tid,w:.15,lean:lean},v.gclk-b[0].at+.26,.72,a.x,a.y);
    if(z&&z.hit)accent(g,v,'cut',{tid:a.tid,a:z.angle,len:78,w:4.6},d+.05,.65);
    return;
  }
  accent(g,v,'sky',{},t,2.05,x,y);
  if(!lean&&!z&&t>0){
    // 양 끝에서 구름 속을 타고 들어온 불꽃이 번갈아 아래로 떨어진다.
    g.save();g.globalAlpha*=.76*ramp(t/.2);
    for(var j=-1;j<=1;j+=2){
      var drift=sin(9*t+j)*3;
      fork(g,x+j*(62-8*ramp(t*3)),y-49,x+j*(13+drift),y-44+drift,t+j,.88);
      stroke(g,x+j*55,y-43,x+j*14,y-44,5,1.6,violet,ice);
    }
    g.restore();
  }
  if(!n)return;
  var last=b[n-1],dt=v.gclk-last.at;
  if(last.hit&&dt<(z?.47:.23)){
    var q=1-ramp(dt/(z?.47:.23)),side=n%2?s:-s;
    fork(g,x+(z?3:side*(n===3?6:33)),y-(z?72:n===3?64:46),x,y-3,t,(z?3.1:n===3?2:1.28)*q);
    if(z&&!lean)for(j=-1;j<=1;j+=2)fork(g,x,y,x+42*j,y-19+27*(1-q),t+j,1.45*q);
  }
}});
// 기본기는 첫 타 뒤에 걸어도 된다. 이미 뻗은 번개는 그 자리에 두고 칼만 손을 따라간다.
X.kind('fulgurSword',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.beats,n=b.length,z=a.end,big=a.big,t=v.gclk-a.at,still=v.calmN,s=a.s;
  var d=z?v.gclk-z.at:-1,h=v.vu[a.tid],lean=M.compact(v);
  if(big&&!still&&b[2]&&b[2].hit&&h&&!h.gone&&!h.u.veil)
    accent(g,v,'beast',{tid:a.tid,s:1.2,dx:24*s,tilt:.85*s,flip:-s,lean:lean},v.gclk-b[2].at-.11,.76);
  if(z&&(big||d>.41))return;
  var x=w.x*16+8+(w.skp?w.skp.ox:0),y=w.y*16+8+(w.skp?w.skp.oy:0);
  var dx=h?h.x-w.x:a.tx-x,dy=h?h.y-w.y:a.ty-y;
  var ang=Math.atan2(dy,s*dx),u=still?.7:ramp(t/a.times[0]);
  var tap=n&&!still?1-out((v.gclk-b[n-1].at)/.23):0;
  var r,scale,charge,hand=6,lift=4,back=0;
  if(still){r=big?-1.27:-.81;scale=big?.62:.51;charge=.42;}
  else if(big){
    var drop=ramp((t-a.times[4])/(a.times[5]-a.times[4]));
    hand+=3*drop;lift+=4*u-5*drop;
    charge=.29+.09*n+.39*tap;scale=.42+.24*u+.1*tap+.09*drop;
    r=-.62-.76*u-.16*tap+.84*drop;
  }else{
    var drive=n?1-ramp((v.gclk-b[0].at-.1)/.29):ramp((u-.82)/.18);
    var swing=z?out(d/.14):0;
    back=z?ramp((d-.14)/.27):0;
    hand+=3*drive;lift+=3*u-3*drive;
    var wind=n?ramp((v.gclk-b[0].at-.12)/.31):0;
    r=ang-1.13+.16*u+.91*drive+1.68*wind-1.6*swing;
    scale=(.43+.18*u+.23*drive+.19*swing)*(1-.78*back);
    charge=n?.55+.45*tap:u;
  }
  place(g,x+s*(hand+1),y-lift,0,1);g.scale(s,1);place(g,0,0,r,scale);
  g.globalAlpha*=1-back;
  if(!lean){
    stroke(g,-10,0,-27,-13-4*cos(13*t),9,5,indigo,big?violet:sky);
    if(n&&tap>.14)stroke(g,1,0,51,-4,-37*tap,10*tap,blue,ice);
  }
  blade(g,big,still?0:t,charge,lean);
  g.restore();g.restore();
}});
// 뒤에 선 적의 체력 막대에 가리지 않게 양 발목 바깥에 불꽃을 남긴다.
function brand(g,a,w,v){
  var k=v.calmN?0:1-ramp((v.gclk-a.end.at)/.42),pulse=M.compact(v)?0:sin(v.gclk*6);
  place(g,0,-4,0,1+k*.38);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,night,[1,3,6,-1,6,-5,11,-8,9,-3,12,-4,8,2]);
    poly(g,ice,[2,2,7,-1,7,-4,10,-7,8,-2,11,-3,7,1]);
    poly(g,blue,[3,2,8,-2,7,1]);g.restore();
  }
  place(g,0,.7-pulse*.42,0,a.big?1:.84);
  poly(g,night,[-4,0,1,-5,4,-5,2,-2,4,-2,-2,4,-1,0]);
  poly(g,a.big?red:ice,[-2,0,2,-5,1,-1,3,-1,-2,3,0,0]);g.restore();g.restore();
}
// 각성으로 되치기를 실제로 얻었을 때만 칼을 남긴다. 장비가 따로 낸 반격은 푸른 평타로 둔다.
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,t=still?0:v.gclk-a.end.at,hand=M.wrist(a,name,pose),face=w.u.face<0?-1:1;
  var walk=!still&&w.t<1?sin(pi*w.t):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var l=!still&&w.lunge,r=!still&&w.attire.riposte,dt=r?v.gclk-r.at:1;
  var parry=1-ramp(dt/.32),swing=parry||(l?sin(pi*l.t):0);
  var set=still?1:ramp(t/.64),rest=-1.17+.68*(1-set)+hand.angle+walk*(step===1?.49:.16)-.41*hit;
  if(swing){
    var move=parry?r:l,turn=Math.atan2(move.dy,face*move.dx)-rest;
    rest+=Math.atan2(sin(turn),cos(turn))*swing;
  }
  place(g,hand.x,hand.y,rest,hand.z*(.39+.29*(1-set)+.19*swing));
  if(swing)stroke(g,0,0,54,-5,-42*swing,16*swing,parry?red:blue,white);
  blade(g,true,t,.24+.76*swing,M.compact(v));
  if(parry)fork(g,4,-1,52+14*parry,-3,t,2.4*parry);
  g.restore();
}
M.solo.sasuke={floor:1,delay:.07,span:.69,
  scene:function(g,p){
    var a=p.fulgur;if(!a||a.cut||a.end)return;
    // 처음 모인 불꽃은 손으로, 마지막에 흩어진 조각은 다시 칼로 돌아간다.
    var q=ramp(p.t/a.times[0]);if(q>=1)return;
    place(g,p.x+a.s*6,p.y-5,0,1);g.globalAlpha*=1-q;
    for(var i=0;i<5;i++){
      g.rotate(pi*.4);
      stroke(g,32-22*q,0,4,0,-6,2,blue,ice);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.fulgur,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!a||!a.end||!r||r.a!==a||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+5;
    for(var i=0;i<(M.compact(v)?2:4);i++){
      var q=sat((t-.09*i)*1.36);if(!q||q>=1)continue;
      var f=ramp(q),arc=sin(pi*q),s=i%2?1:-1;
      var u=x+a.s*(5+f*9)+s*(34+i*8)*(1-f),b=y-14-arc*18-(31-i*9)*(1-f);
      stroke(g,u,s*12+b,x+9*a.s,y-10,-12*s,3.6*arc,indigo,sky);
      place(g,u,b,.1*s,arc);
      poly(g,i===3?red:ice,[-2,-10,3,-1,1,8,-1,2,-4,1]);g.restore();
    }
  }
};
})(DS);
