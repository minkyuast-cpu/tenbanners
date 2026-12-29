// 물을 가르는 칼. 각성하면 베는 힘을 모아 검을 달구고, 화상이 남은 동안만 칼끝에 불을 옮긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#122039',gold='#ffc554',white='#fffde9';
var sea=['#123473','#1178d2','#37d8f3','#caffff'],fire=['#7e1929','#ff471d','#ffae1e','#fff18e'];
function lit(a,w,v){
  var z=v.vu[a.end.id],r=z&&z.cinder;
  return r&&r.a===a&&!z.gone&&!z.u.dead&&r.keep(a,z);
}
function read(c,ev,i){
  var a=c.quench,v=c.V,e=ev[i];
  if(a.cut||a.end||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var b={at:v.gclk,n:a.taps.length,id:e.ids&&e.ids[0],hit:0,more:0},z=v.vu[b.id];
  a.taps.push(b);if(e.last)a.end=b;
  if(!z||z.gone||z.u.side===c.u.side)return;
  // 물가 덧베기는 본타와 같은 순간에 온다. 같은 표적에 실제로 들어간 별도 피해만 잇는다.
  var extra=0;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='wiMore'&&h.id===a.id&&h.k==='water'&&h.n>0)b.more=extra;
    if(h.id!==b.id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type===(c.u.dtype||'phys')){
      if(h.series===c.qid)b.hit=h.v;
      else if(!h.series)extra=h.v;
    }
    if(h.t==='shd'&&h.v>0)b.guard=h.v;
    if(e.last&&a.big&&h.t==='status'&&h.s==='burn'){
      var st=M.activeStatus(c,z,ev,i,a.heat);
      if(st){
        M.clasp(c,z,'st','burn',coals);
        a.life=st.t;M.wearWhile(c,lit,tempered);
      }
    }
  }
  if(z.u.veil||!M.visibleCaster(v,a))return;
  b.x=z.x*16+8;b.y=z.y*16+6;
  b.angle=Math.atan2(z.y-c.v.y,z.x-c.v.x);
  if(!b.hit&&!b.more){if(b.guard&&e.t==='beat')c.sfx('guard');return;}
  if(b.more)c.sfx('water');
  if(e.last)c.boom(a.big?'boom':'water').shake(a.big?.42:.26).stop(a.big?.08:.05);
  else if(e.t==='beat')c.sfx('slash').shake(a.big?.2:.14);
  if(c.calm)return;
  var C=a.big?fire:sea;
  if(e.t==='beat'){
    c.light(z.x,z.y,e.last?43:31,C[2],e.last?.76:.53,e.last?.35:.18);
    c.spray(z.x,z.y-.2,C,M.compactCast(v)?3:e.last?15:7,b.angle-1.1,.95,
      {spd:e.last?94:66,up:23,life:.43,grav:a.big?0:160,size:2});
  }
  if(e.last){
    c.ring(z.x,z.y+.2,a.big?50:36,C[2],{dur:.45,w:3});
    if(a.big)c.flash(C[3],.09).wash(C[0],.1,.8);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tanjiro',big),{guest:'tanjiro',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'열두 번째에 달군 검 내리꽂기':'여섯 번 베어 물기둥 일으키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.6:1.3).castPose((big?fire:sea)[1]).sfx(big?'fireRoar':'water');
      var a=M.bindCast(c,'quench',read,{big:big,taps:[],angle:c.ang,s:c.dx<0?-1:1,source:c.v,
        times:M.beatTimes(c.S),heat:big&&c.S.eff.find(function(h){return h.s==='burn';}).p});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      if(!c.calm)c.light(c.ux,c.uy,34,(big?fire:sea)[1],.5,.3);
      c.fx('quenchEdge',{a:a,dur:c.e.dur+.94});
      if(!c.calm)c.fx('quenchWash',{a:a,dur:c.e.dur+1.52});
    }
  });
});
// 두 층으로 벼린 등과 날, 손잡이 끝의 고리. 푸른 날에서 열이 올라오면 칼등부터 달아오른다.
function blade(g,C,L,shine){
  poly(g,ink,[-7,-2,1,-2,1,-5,6,-5,6,-3,L-7,-3,L-7,-4,L+2,-4,L+2,-2,L-1,-2,L-1,0,L-4,0,L-4,2,6,2,6,5,1,5,1,2,-7,2]);
  poly(g,C[1],[5,-2,L-7,-2,L-7,-3,L,-3,L-4,-1,L-4,1,5,1]);
  g.fillStyle=C[3];g.fillRect(5,0,L-9,1.65);g.fillRect(L-5,-1,3,1.5);
  g.fillStyle=C[0];g.fillRect(5,-2,L*.52,1);
  g.fillStyle=gold;g.fillRect(-7,-2,2,4);g.fillRect(2,-4,3,8);
  g.fillStyle=C[2];g.fillRect(1,-1,5,2);
  g.fillStyle=white;g.fillRect(2,-1,2,2);g.fillRect(-3,-1,1,2);g.fillRect(L-2,-3,3,2);
  if(shine>0&&shine<1){
    var x=6+shine*(L-9),r=sin(shine*pi)*4;
    g.fillRect(x-r,0,r*2,1.5);g.fillRect(x-1,-r,2,r*2);
  }
}
// 한쪽은 물거품이 겹쳐 접히고 다른 쪽은 불씨가 갈라져 빠져나가는 초승달.
function crest(g,C,k,small){
  var hot=C===fire;
  poly(g,C[0],[-31,9,-22,-4,-11,-11,3,-14,15,-12,26,-6,32,2,29,10,21,12,17,8,18,4,22,4,21,7,25,7,25,3,16,-1,4,-3,-8,-3,-20,1]);
  poly(g,C[1],[-30,8,-21,-4,-11,-10,2,-13,15,-11,25,-6,31,2,28,9,22,11,18,8,19,5,20,5,20,8,26,8,26,3,20,-1,8,-4,-4,-4,-16,-1]);
  poly(g,C[2],[-27,4,-14,-6,-2,-10,11,-10,21,-7,28,0,28,6,25,9,27,4,24,0,14,-5,-1,-7,-14,-4]);
  poly(g,C[3],[-24,0,-12,-11,4,-14,15,-12,26,-6,31,1,23,-5,12,-10,1,-11,-12,-9]);
  if(hot){
    poly(g,C[1],[7,-12,0,-20,12,-16,10,-22,21,-13,27,-8,25,-3]);
    poly(g,C[3],[8,-12,4,-17,17,-12,14,-17,24,-9,27,-5]);
  }else{
    g.fillStyle=white;g.fillRect(16,-12,5,4);g.fillRect(20,-10,6,5);g.fillRect(24,-7,5,4);
    g.fillRect(27,-4,5,6);g.fillRect(29,0,4,5);g.fillRect(25,5,6,4);g.fillRect(21,8,6,3);g.fillRect(18,5,5,4);
  }
  if(!small)for(var i=0;i<6;i++){
    var u=(k+i*.33)%1,x=-13+i*8+u*9,y=-12-Math.round(sin(pi*u)*(6+i%3*4));
    g.fillStyle=i%2?C[2]:white;g.fillRect(x,y,2+i%2,hot?4:2);
  }
}
// 한 프레임에 여러 타가 오면 먼저 닿은 칼자국도 남긴다. 추격 중에 지난 칼자국까지 옮기지 않는다.
function slash(g,a,b,t,small){
  var C=a.big?fire:sea,q=sat(t/.16),s=b.n%2?-1:1;
  if(b.hit&&q<1){
    place(g,b.x,b.y,b.angle+s*(.69+.12*(b.n%3)),1);
    D.ultfx.slit(g,(a.big?47:39)*(.66+.34*out(q*3)),(1-q)*(a.big?2.6:2),C[0],C[3],white,1-q*q);
    g.restore();
  }
  if(b.more&&t<.51){
    place(g,b.x,b.y,b.angle-.58,.65+.48*out(t/.19));
    g.globalAlpha*=1-ramp((t-.22)/.29);
    stroke(g,-39,1,43,-2,4,7,sea[1],white);
    stroke(g,-35,6,40,-2,6,3,sea[2],white);
    if(!small){place(g,19,5,.7,.44);crest(g,sea,t*2,false);g.restore();}
    g.restore();
  }
}
function swing(g,a,b,w,t,still){
  if(a.end&&(still||t>.37))return;
  var i=b?b.n+1:0,T=a.times,span=i===T.length?.37:T[i]-(T[i-1]||0),q=sat(t/span);
  var theta=b&&b.angle!=null?b.angle:a.angle,goal=Math.atan2(sin(theta),cos(theta)*a.s);
  var s=i%2?1:-1,tilt=i===0?-1.5*(1-ramp(q)):s*.92*sin(pi*q);
  var k=a.end?1-ramp((t-.14)/.23):1;
  place(g,w.x*16+8+a.s*4,w.y*16+7,0,k);g.scale(a.s,1);
  g.rotate(still?-.98:goal+tilt);
  blade(g,a.big?fire:sea,still?18:a.big?28:23,still?0:q);
  g.restore();
}
function finish(g,a,b,t,small){
  var k=out(t/.18),r=ramp((t-.28)/.42);
  if(r===1||!b.hit)return;
  place(g,b.x,b.y+5,0,1);g.scale(a.s,1);g.globalAlpha*=1-r;
  if(a.big){
    // 칼끝이 박힌 뒤 손잡이 쪽부터 식으며 부서진다.
    g.rotate(.48);g.translate(0,6+k*4);g.scale(.97+sin(pi*k)*.3,.66+k*.34);
    stroke(g,0,-80,0,16,3,18*(1-r),fire[1],fire[3]);
    stroke(g,-5,-72,0,12,-9,6,fire[2],white);
    place(g,0,-54+36*r,pi/2,1);blade(g,fire,59-36*r,k);g.restore();
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      stroke(g,0,0,9+26*k,-22-14*k,19,10*(1-r),fire[1],fire[3]);
      stroke(g,1,0,12+34*k,-6,13,6*(1-r),fire[2],white);g.restore();
    }
  }else{
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(j,1);g.translate(11+k*6,-9-k*7-5*r);
      g.rotate(-1.67+k*.31);g.scale(.49+.39*k,1);
      crest(g,sea,t*2,small);g.restore();
    }
    stroke(g,-8,3,10,-17-k*34,-13,12,sea[1],white);
    stroke(g,-6,3,10,-17-k*34,-8,6,sea[2],white);
  }
  g.restore();
}
// 열린 턱은 다음 칼자국을 물고, 꼬리는 먼저 지나온 반원을 따라 좁아진다.
function wake(g,k){
  var jaw=2+4*sin(pi*k);
  poly(g,fire[0],[-27,6,-39,20,-37,34,-27,47,-8,49,8,43,17,31,4,39,-12,41,-23,34,-25,25,-19,12]);
  poly(g,fire[1],[-27,7,-38,20,-36,33,-26,45,-8,48,6,43,14,35,-8,43,-21,38,-28,26,-19,11]);
  poly(g,fire[2],[-28,8,-35,22,-31,34,-25,41,-15,44,-4,44,-20,39,-25,33,-28,23,-20,10]);
  stroke(g,-34,27,-13,43,8,3,fire[2],fire[3]);
  stroke(g,-34,22,-18,0,-7,3,fire[2],white);
  place(g,24,-2,.54,1);
  poly(g,fire[0],[-11,-3,-18,-14,-3,-8,8,-7,14,-2,23,0,22,5,3,3,17,5+jaw,12,9+jaw,-5,8,-10,2]);
  poly(g,fire[2],[-10,-3,-15,-12,-2,-6,7,-5,13,-1,21,1,20,4,1,2,-4,4,15,6+jaw,11,7+jaw,-5,7]);
  poly(g,fire[3],[-11,-10,3,-6,15,0,6,-2,4,2,0,1]);
  poly(g,ink,[1,-4,8,-2,5,0,3,-1]);g.fillStyle=white;g.fillRect(4,-3,2,1);
  poly(g,white,[13,3,16,3,14,6]);stroke(g,14,0,23,-13,9,2,fire[2],fire[3]);g.restore();
}
// 들어온 박자 사이에서만 물살을 잇는다. 검을 쥔 손을 지날 때는 뒤로 돌려 몸을 가리지 않는다.
function orbit(g,a,b,t,small,behind){
  var T=a.times,k=a.end?0:sat(t/(T[b.n+1]-T[b.n]));
  var q=(b.n+k)/(T.length-1),rr=a.end?ramp(t/.29):0,ang=-.56+q*(2*pi+.77)+rr*.26;
  if(rr>=1||behind!==(sin(ang)<-.34))return;
  place(g,b.x,b.y,b.angle,1);g.scale(1,a.s);
  g.globalAlpha*=1-rr;g.rotate(ang);
  var dragon=a.big&&!small;
  g.translate(0,-6-7*q-rr*14-(dragon?6:0));g.scale((dragon?1.01:.74)+q*.43,1+q*.42);
  if(dragon)wake(g,k);
  crest(g,a.big?fire:sea,q*2+t,small);g.restore();
}
X.kind('quenchEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),b=a.taps[a.taps.length-1],t=v.gclk-(b?b.at:a.at);
  if(b&&!v.calmN){
    var z=v.vu[b.id];
    if(z&&!z.u.veil&&b.x!=null&&b.hit){
      orbit(g,a,b,t,small,false);
      if(a.end)finish(g,a,b,t,small);
    }
    for(var i=b.n;i>=0&&i>b.n-(small?2:4);i--){
      var h=a.taps[i],u=v.vu[h.id];
      if(h.x!=null&&u&&!u.u.veil)slash(g,a,h,v.gclk-h.at,small);
    }
  }
  swing(g,a,b,w,t,v.calmN);
}});
X.kind('quenchWash',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1],z=b&&v.vu[b.id];
  if(!z||z.u.veil||!b.hit||b.x==null||!M.visibleCaster(v,a)||v.calmN)return;
  var t=a.end?v.gclk-b.at:0,C=a.big?fire:sea,k=out(t/.42);
  if(t>=1.35)return;
  orbit(g,a,b,v.gclk-b.at,M.compactCast(v),true);
  place(g,b.x,b.y+7,0,1);g.globalAlpha*=1-ramp((t-.32)/1.03);
  var d=14+12*b.n/a.times.length+15*k;
  g.globalAlpha*=.56;P.oval(g,0,0,d,d*.38,C[0]);
  if(!M.compactCast(v))for(var s=-1;s<=1;s+=2){
    stroke(g,-d,0,d,0,s*d*.76,3,C[1],C[3]);
    stroke(g,-d*.7,0,d*.7,0,s*d*.42,2,C[2],C[3]);
  }
  g.restore();
}});
M.solo.tanjiro={floor:0,delay:.07,span:.81,
  scene:function(g,p){
    var a=p.quench,w=a&&a.source;
    if(!w||w.u.veil||w.gone||w.u.dead||a.cut||a.end)return;
    place(g,p.x,p.y,p.a,1);g.scale(1,a.s);
    stroke(g,-11,8,18,3,7,4,sea[1],sea[3]);
    stroke(g,-18,7,9,5,13,2,sea[2],white);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.quench,b=a&&a.end,z=b&&v.vu[b.id];
    if(!z||z.u.veil||b.x==null||!b.hit||!M.visibleCaster(v,a)||M.compactCast(v))return;
    place(g,b.x,b.y+8,0,1);g.scale(a.s,1);
    for(var i=0;i<10;i++){
      var q=sat((t-i%4*.05)/.78),s=i%2?1:-1;
      if(!q||q===1)continue;
      var x=s*(12+out(q)*(15+3*i)),y=-sin(pi*q)*(17+i%5*7);
      place(g,x,y,q*s*4,1-q*.71);
      poly(g,fire[1],[-4,0,-1,-6,3,-4,4,4,-2,5]);
      poly(g,fire[2],[-3,0,-1,-5,2,-3,2,3]);g.fillStyle=white;g.fillRect(-1,-2,2,3);
      g.restore();
    }
    g.restore();
  }
};
// 대상에 불씨가 남아 있는 동안 손에 남는 붉은 날. 발을 디딜 때 숙이고, 평타의 방향을 따라 올려 벤다.
function tempered(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var stride=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var ang=h.angle-.93+stride*.44-.54*hit,push=l?sin(pi*sat(l.t)):0;
  if(push){
    var delta=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-ang;
    ang+=push*Math.atan2(sin(delta),cos(delta))+.42*sin(2*pi*l.t);
  }
  var k=still?1:ramp((v.gclk-a.end.at-.21)/.16),st=v.vu[a.end.id].u.st.burn;
  if(!k)return;
  place(g,h.x,h.y+stride*.6+hit,ang,k*h.z*.67);
  var heat=still?1:sat(st.t/a.life),L=16+5*heat+9*push;
  if(!M.compact(v)){
    if(push)stroke(g,7,18,L,0,-12,9*push,fire[1],fire[3]);
    for(var i=0;i<3;i++){
      var x=9+i*(L-9)/3,dy=4+heat*(3+2*sin((v.gclk-a.end.at)*21+i*1.4))+push*4;
      poly(g,fire[1],[x-4,0,x-3-stride*2,-dy,x+1,-4,x+3,-dy+1,x+4,0]);
      poly(g,fire[2],[x-3,0,x-1,-dy+2,x+3,0]);
    }
  }
  blade(g,fire,L,still?0:l?l.t:st.acc*.5);
  g.restore();
}
function coals(g,a,w,v,front,name,pose,step){
  var still=v.calmN,st=w.u.st.burn,t=still?0:v.gclk-a.end.at;
  var k=still||!step?0:step===1?1:-1,l=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  for(var i=-1;i<=1;i+=2){
    var r=still?1:.8+.46*hit+.4*(1-ramp(st.acc*3))+.15*sin(t*19+i);
    place(g,i*4.3-k,-1-.9*k*i-hit,.3*i-.63*l,r*.75);
    poly(g,fire[0],[-3,0,-4,-4,-2,-3,1,-10,2,-5,4,-6,3,0]);
    poly(g,fire[1],[-2,0,-3,-3,-1,-2,1,-8,1,-3,3,-5,2,0]);
    poly(g,fire[3],[-1,0,0,-4,2,-1]);g.restore();
  }
}
})(DS);
