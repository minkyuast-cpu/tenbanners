// 던진 칼이 노란 불길을 잇는다. 각성하면 푸른 날을 축에 모아 돌린 뒤 날마다 박힌 놋쇠 표식을 풀어 준다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,stroke=P.stroke,oval=P.oval,place=P.place;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#16152f',navy='#223562',steel='#4d709f',ice='#bdefff',blue='#2264cc',sky='#51dfff',
    ember='#d76422',gold='#ffbe24',sun='#ffef76',white='#fffdea',ruby='#ae2340',jade='#2abb9c',mint='#bfffd0';
function point(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
function read(c,ev,i){
  var a=c.whorl,v=c.V,b=M.readVolley(c,ev,i,null,tag);
  if(!b)return;
  // 흡수한 양은 피해의 일정 비율로 다시 짐작하지 않는다. 체력이 꽉 찼을 때는 돌아오는 약빛도 없다.
  b.drain=0;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==a.id)continue;
    if(h.t==='blink'&&a.end)a.land={x:h.x*16+8,y:h.y*16+9};
    if(a.big&&h.t==='heal'&&h.v>0&&!h.drain)b.drain+=h.v;
  }
  if(b.drain){a.returning=b;a.healed+=b.drain;}
  if(b.main)a.round++;
  // 네 칸이 동시에 맞아도 칼 하나만 앞장선다. 비어 버린 칸과 막힌 곳은 앞장을 맡지 않는다.
  if(b.hits.length){
    b.tip=b.hits[a.end&&a.big?0:a.order%b.hits.length];a.order++;
    b.from=a.last||{x:a.x,y:a.y};a.last=b.tip;
  }
  if(a.end)for(var j=0;j<a.marks.length;j++){
    var w=v.vu[a.marks[j].id];w.seam.full=w.u.st.mark.t;
  }
  if(!M.visibleCaster(v,a)||!b.main)return;
  if(!b.tip){if(b.blocks.length)c.sfx('guard');return;}
  var x=(b.tip.x-8)/16,y=(b.tip.y-6)/16;
  if(!a.end){
    c.sfx(a.big&&a.round===4?'qi':'swoosh');
    if(!v.calmN)c.light(x,y,28,gold,.6,.14);
    return;
  }
  c.boom(a.big?'wind':'zap');
  if(v.calmN)return;
  c.shake(a.big?.45:.26).stop(a.big?.09:.06).light(x,y,a.big?44:36,a.big?sky:gold,.8,.42);
  if(M.compactCast(v))return;
  c.flash(a.big?ice:white,a.big?.1:.08);
  if(a.big){
    c.wash(sky,.08,.6);
    c.fx('shock',{x:x,y:y+.3,r0:10,r:66,w:4,c:sky,dust:white,dur:.5});
    c.fx('crack',{x:x,y:y+.3,r:30,n:8,c:sky,dur:2});
  }
  b.hits.forEach(function(r){
    c.burst((r.x-8)/16,(r.y-6)/16,a.big?[sky,white,gold]:[gold,white,ember],a.big?8:6,
      {spd:a.big?130:90,up:26,life:.45,size:2});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('minato',big),{guest:'minato',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'칼을 모아 푸른 소용돌이를 터뜨리고 표식 남기기':'칼을 펼쳐 던지고 노란 섬광으로 네 칸 잇기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.43).castPose(sun).sfx('arrow');
      var a=M.bindVolley(c,'whorl',big,read);
      a.round=a.order=a.healed=0;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      c.fx('whorlKnife',{a:a,L:0,dur:c.e.dur+.93});
      c.fx('whorlKnife',{a:a,dur:c.e.dur+.82});
    }
  });
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,c,[-1,-3,0,-11,2,-2,8,0,2,2,0,9,-2,2,-8,0]);
  poly(g,white,[0,-6,1,-1,5,0,1,1,0,5,-1,1,-5,0,-1,-1]);g.restore();
}
// 한쪽 날의 빗금은 깎아 낸 등, 매듭의 짧은 꼬리는 칼이 방향을 바꿔도 한 호흡 늦게 따라온다.
function knife(g,big,tail,small){
  var dark=big?blue:ember,rim=big?sky:gold;
  if(!small){
    poly(g,ink,[-11,-2,-18,-6+tail,-28,-3+tail,-24,tail,-29,4+tail,-19,2+tail,-12,2]);
    poly(g,ruby,[-11,0,-19,-5+tail,-26,-3+tail,-22,tail,-26,2+tail,-18,1+tail]);
    poly(g,gold,[-13,-1,-19,-5+tail,-26,-3+tail,-20,-3+tail]);
  }
  rect(g,ink,-16,-3,18,6);rect(g,navy,-15,-2,15,4);
  rect(g,gold,-16,-2,3,4);rect(g,white,-15,-2,2,1);
  if(!small)for(var i=0;i<3;i++){
    var x=-12+3*i;poly(g,rim,[x,-2,x+2,-2,x,2,x-2,2]);
  }
  poly(g,ink,[-3,-7,3,-9,6,-5,17,-5,28,0,10,6,3,6,-1,10,-5,6,-2,1]);
  poly(g,steel,[1,-4,17,-4,26,0,10,5,2,5]);
  poly(g,ice,[2,-3,16,-3,26,0,9,2,3,2]);
  poly(g,white,[3,-3,17,-3,26,0,14,-1,6,1]);
  poly(g,navy,[2,0,9,-2,22,0,9,2,2,3]);
  poly(g,rim,[2,0,9,-1,18,0,8,1,3,2]);
  poly(g,dark,[-3,-6,2,-8,7,0,1,6,-1,9,-4,6,1,1]);
  poly(g,gold,[-2,-6,2,-8,4,-3,1,-4,0,1,-3,6,-1,1]);
  poly(g,white,[0,-5,2,-6,5,0,2,-2]);
  rect(g,ink,-3,-2,6,5);rect(g,rim,-2,-1,4,3);rect(g,white,-2,-1,2,1);
}
// 표식의 수명은 적에게 실제로 남은 시간이다. 걸을 때 꼬리가 펄럭이고 팔을 들면 젖혀지며 맞을 때 못이 잠긴다.
function tag(g,a,w,v,front,name,pose,step){
  var still=v.calmN,k=w.u.st.mark.t,slot=a.tags[w.u.id],s=slot%2?1:-1;
  var gait=still?0:step===1?1:step===2?-1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var jab=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var left=sat(k/(w.seam.full||k));
  place(g,-4+1.4*jab,-5+gait*.9-s*.65,.54+s*.14+gait*.26-.72*jab+.46*hit,.24+.11*hit+.04*jab);
  g.globalAlpha*=still?1:ramp(k*3);
  poly(g,ink,[-9,-4,-23,-3,-28,5+5*gait,-21,3+3*gait,-17,6,-7,3]);
  poly(g,a.big?blue:ruby,[-9,-3,-22,-2,-26,3+5*gait,-21,1+3*gait,-17,4,-9,2]);
  rect(g,gold,-22,-1,14*left,3);
  knife(g,a.big,0,true);
  if(hit)spark(g,2,-2,hit*2,sun);
  g.restore();
}
// 칸을 겨누는 첫 동작. 칼은 던지기 전까지만 한데 펼치고, 그 뒤에는 닿은 순서대로 읽는다.
function fan(g,a,v,t,small){
  var n=a.tiles.length,s=a.s,f=v.calmN?.62:sat(t/a.times[0]);
  var x=a.x-s*37,y=a.y-19;
  place(g,x,y,0,.73+.26*f);g.scale(s,1);
  for(var i=0;i<n;i++){
    if(a.last&&a.last.j===i)continue;
    var j=i-(n-1)*.5;
    place(g,-1+6*f,j*4,-.74+j*(.14+.3*f),.96);
    knife(g,a.big,-4*j,small);g.restore();
  }
  g.restore();
}
function cut(g,h,q,n,big,small){
  var rot=(h.j-n)%2?-.79:.78;
  place(g,h.x,h.y,rot,1);
  stroke(g,-16,0,19,0,1,5*q,big?sky:gold,white);
  if(!small)stroke(g,-11,3,14,2,1,2*q,ember,sun);
  if(q>.5)spark(g,8,-1,.64*q,gold);
  g.restore();
}
// 앞장선 칼이 칸을 건넌다. 한 적만 계속 맞으면 직전 날과 엇갈린 방향으로 되돌아온다.
function sweep(g,a,b,v,d,small){
  var h=b.tip,w=point(v,h.id);if(!w)return;
  var n=a.taps.length,j=n%2?1:-1,s=a.s;
  var k=sat(d/(a.end?.31:.12));
  var x=h.x,y=h.y,dx=x-b.from.x,dy=y-b.from.y,ang=Math.atan2(dy,dx);
  if(dx*dx+dy*dy<40)ang=(s>0?0:pi)+j*s*.76;
  var push=out(k),z=1-ramp((k-.54)/.46);
  if(!z)return;
  place(g,x,y,ang,1);
  var length=small?28:Math.max(34,Math.hypot(dx,dy)+12);
  stroke(g,-length,0,22+23*push,1,5*j,(a.end?13:8)*z,ember,gold);
  stroke(g,-length+6,0,19+22*push,0,4*j,5*z,sun,white);
  place(g,8+35*push,j*(4+8*push),j*(.23-.51*push),(.67+.23*push)*z);
  knife(g,a.big,5*j*(1-push),small);g.restore();g.restore();
}
// 푸른 구슬 둘레에 날을 끼운다. 마지막 타격에서 축이 풀리며 나선이 적 사이로 퍼진다.
function whorl(g,a,v,t,d,small){
  var b=a.taps[a.taps.length-1],h=b.tip,still=v.calmN;
  if(!h||!point(v,h.id))return;
  var load=still?1:ramp((t-a.times[6])/.26);if(!load)return;
  var fire=a.end?(still?.22:sat(d/.59)):0,k=1-ramp((fire-.51)/.49);
  if(!k)return;
  var x=a.x-a.s*39,y=a.y-27,move=a.end?1:still?0:ramp((t-a.times[10])/(a.times[15]-a.times[10]));
  var aim=b.hits[0],turn=still?0:t*8+fire*4;
  x+=(aim.x-x)*move;y+=(aim.y-y)*move;
  place(g,x,y,turn,(.52+.48*load)*(.93+.15*fire));g.globalAlpha*=load*k;
  oval(g,0,0,16,16,navy);oval(g,0,0,14,14,blue);
  for(var i=0;i<4;i++){
    place(g,0,0,i*pi*.5,1);
    var r=out(fire);
    stroke(g,0,3,7+17*r,-13-21*r,17+25*r,10+6*r,sky,white);
    if(!small)stroke(g,3,4,18+25*r,-18-22*r,13+13*r,4,blue,sky);
    place(g,13+25*r,0,-1.27+.72*r,.53-.16*r);
    knife(g,true,-4,small);g.restore();g.restore();
  }
  spark(g,0,0,.94+fire,sun);g.restore();
}
function trails(g,a,b,v,d,small){
  var q=1-ramp(d/(a.end?.48:.18)),h=b.tip,r=a.returning;
  if(h&&q){
    var from=b.from;
    for(var i=0;i<b.hits.length;i++){
      var o=b.hits[i];if(!point(v,o.id))continue;
      stroke(g,from.x,from.y,o.x,o.y,i%2?6:-6,6*q,ember,sun);from=o;
    }
  }
  // 순간 이동은 마지막에 실제로 선 칸에서 멎는다.
  if(a.land&&h&&q&&point(v,h.id))stroke(g,h.x,h.y,a.land.x,a.land.y,-8*a.s,9*q,gold,white);
  if(!r||small||v.gclk-r.at>.3)return;
  var f=sat((v.gclk-r.at+.02)/.32),wide=sin(pi*f)*(.61+sat(r.drain/18));
  var w=a.source,x=w.x*16+8,y=w.y*16+10;
  if(r.tip&&point(v,r.tip.id))stroke(g,r.tip.x,r.tip.y,x,y,a.s*21,7*wide,jade,mint);
  for(var j=-1;j<=1;j+=2)stroke(g,x,y,x+j*10,y-15*f,10*j,5*wide,jade,mint);
}
// 기본 칼은 마지막에 저마다 다른 방향에서 제 표식에 꽂힌다. 뒤늦게 풀린 칸은 비워 둔다.
function settle(g,a,v,d){
  for(var i=0;i<a.marks.length;i++){
    var h=a.marks[i],w=point(v,h.id),r=w&&M.worn(v,w,'seam');
    if(!r||r.a!==a)continue;
    var f=(d-.07-i*.027)/.29;if(f<=0||f>=1)continue;
    var k=out(f),angle=(h.j%2?1:-1)*(.55+.32*k)+(h.j>1?pi:0);
    var x=w.x*16+8,y=w.y*16+8,reach=36-32*k;
    place(g,x-cos(angle)*reach,y-sin(angle)*reach,angle,.55-.29*k);
    g.globalAlpha*=sat(f*5)*sat((1-f)*4);
    stroke(g,-42,0,3,0,-5,8,ember,sun);
    knife(g,false,8*(1-k),false);g.restore();
  }
}
X.kind('whorlKnife',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],small=M.compactCast(v),t=v.gclk-a.at;
  if(!b){if(p.L)fan(g,a,v,t,small);return;}
  if(p.L&&!v.calmN&&n===1&&b.tip){
    var f=sat((t-a.times[0])/.05);
    if(f<1){
      g.save();g.globalAlpha*=.72*(1-f);g.translate(17*f*a.s,-9*f);
      fan(g,a,v,t,small);g.restore();
    }
  }
  // 동작 줄이기에서는 연타마다 방향이 뒤집히는 칼과 궤적을 고정된 칼끝으로 바꾼다.
  if(v.calmN){
    if(!p.L)return;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];if(!point(v,h.id))continue;
      place(g,h.x-5*a.s,h.y-6,a.s>0?.67:pi-.67,.37);
      knife(g,a.big,0,true);g.restore();
    }
    if(a.big&&a.end)whorl(g,a,v,t,0,true);
    return;
  }
  var d=v.gclk-b.at;
  if(!p.L){trails(g,a,b,v,d,small);return;}
  var q=1-ramp(d/(a.end?.31:.13)),i,o;
  if(q){
    for(i=0;i<b.hits.length;i++){
      o=b.hits[i];if(point(v,o.id))cut(g,o,q,n,a.big,small);
    }
    for(i=0;i<b.blocks.length;i++){
      o=b.blocks[i];if(point(v,o.id))stroke(g,o.x-5,o.y-9,o.x+5,o.y+5,-7,4*q,blue,ice);
    }
  }
  if(b.tip&&(!a.end||!a.big))sweep(g,a,b,v,d,small);
  if(a.big)whorl(g,a,v,t,d,small);
  else if(a.end&&!small&&d<.45)settle(g,a,v,d);
}});
M.solo.minato={floor:1,delay:.03,span:.8,
  scene:function(g,p){
    var a=p.whorl,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    var r=sin(pi*p.h);
    if(!a.last||!a.taps[a.taps.length-1].tip)return;
    stroke(g,a.x-23*a.s,a.y-12,a.x+15*a.s,a.y-12,-13*a.s,r*4,gold,sun);
  },
  draw:function(g,p,t,v){
    var a=p.whorl;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marks.length;i++){
      var z=a.marks[i],w=point(v,z.id),r=w&&M.worn(v,w,'seam');if(!r||r.a!==a)continue;
      var q=sat((t-i*.036)*1.14),k=sin(pi*q),ang=z.j*pi/2+q*2.37;
      if(k<.01)continue;
      var x=w.x*16+8,y=w.y*16+7,dx=cos(ang)*31*k,dy=sin(ang)*24*k;
      stroke(g,x,y,x+dx,y+dy,-12,7*k,blue,sky);
      place(g,x+dx,y+dy,ang+pi+.26*k,k*.83);
      knife(g,true,6*k,false);g.restore();
    }
  }
};
})(DS);
