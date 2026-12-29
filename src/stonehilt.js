// 초록 칼을 켜서 오가며 긋는다. 각성하면 칼바람에 뜬 바위가 갈라져 손등을 덮는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin;
var ink='#0b172a',iron='#324062',slate='#627799',silver='#aec7d4',ice='#c7fcff',white='#ffffef',
    pine='#034437',jade='#009a69',lime='#3dff6e',mint='#afff9c',aqua='#34e8fa',blue='#006588',
    rust='#9b511d',gold='#ffb743',sun='#fff688';
function read(c,ev,i){
  var a=c.stonehilt,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  b.n=a.taps.length-1;
  if(e.last){
    b.loss=[];
    // 줄에 맞은 적과 끝 박자에 곁에 있던 아군은 서로 다른 무리다.
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];if(!w||w.gone)continue;
      if(h.t==='gauge'&&h.v<0&&h.by===a.id&&w.u.side!==c.u.side&&!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0)
        b.loss.push({id:h.id,x:w.x*16+8,y:w.y*16+6,n:-h.v});
      if(h.t!=='buff'||h.s!=='def'||h.p!==a.gift.p||w.u.dead)continue;
      if(h.id===a.id){
        if(!M.selfBuff(c,ev,i,'def'))continue;
        M.wear(c,'def',guard);
      }else if(!M.bestow(c,ev,i,'def',guard))continue;
      a.party.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last&&a.party.length)c.sfx('shield');
  if(!b.hits.length){if(b.main&&b.blocks.length)c.sfx('guard');return;}
  if(!b.main)return;
  if(!c.calm)c.lunge(a.dx,a.dy);
  if(!e.last){c.sfx(a.big?'quakeHit':'soroCut').shake(a.big?.2:.14);return;}
  c.boom(a.big?'yoruCut':'soroCut').shake(a.big?.45:.28).stop(a.big?.09:.06);
  if(c.calm)return;
  var h0=b.hits[b.hits.length>>1],x=h0.x/16-.5,y=(h0.y-6)/16;
  c.light(x,y,45,lime,.75,.3);
  if(a.big)c.wash(pine,.08,.64);
  if(!M.compactCast(v))c.spray(x,y,[lime,mint,white,gold],a.big?15:9,a.angle,1.2,{spd:110,up:38,life:.5,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('luke',big),{guest:'luke',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'바위를 띄워 가르고 팔에 두르기':'빛 칼을 켜서 내리긋고 올려 베기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.52).castPose(lime).sfx('lukeHum');
      var a=M.bindBreach(c,'stonehilt',big,read);
      a.party=[];a.gift=c.S.eff.find(function(h){return h.t==='buff'&&h.s==='def';});
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,big?'rise':'back',c.S.beats[0],big?5:4);
      if(!c.calm){
        c.light(c.ux,c.uy,36,lime,.57,.35);
        c.fx('stonehilt',{a:a,L:0,dur:c.e.dur+.8});
      }
      c.fx('stonehilt',{a:a,L:1,dur:c.e.dur+.86});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,col){
  place(g,x,y,.18,r);
  poly(g,col,[0,-1,.17,-.21,.79,0,.17,.19,0,1,-.17,.19,-.79,0,-.17,-.21]);
  poly(g,white,[0,-.73,.09,0,0,.71,-.1,0]);g.restore();
}
// 칼등의 두 갈래 쇠테가 벌어지면 빛이 나간다. 팔에 찬 작은 칼도 같은 축을 쓴다.
function hilt(g,big,open,small){
  box(g,ink,-11,-3,21,6);box(g,slate,-10,-2,17,4);box(g,white,-10,-2,17,1);
  box(g,iron,-10,1,17,1);box(g,ink,-8,-2,7,4);
  if(!small)for(var i=-7;i<0;i+=3)box(g,slate,i,-2,1,3);
  box(g,rust,-10,-3,2,6);box(g,gold,-10,-3,2,4);box(g,white,-10,-3,2,1);
  for(var s=-1;s<=1;s+=2){
    place(g,2,0,0,1);g.scale(1,s);g.rotate(.76*open);
    poly(g,ink,[-3,1,0,-2,5,-1,11,3,8,5,3,4,-2,4]);
    poly(g,big?blue:rust,[-2,1,1,-1,5,0,10,3,7,4,0,3]);
    poly(g,big?aqua:gold,[0,0,5,0,10,3,5,2,2,2]);
    box(g,white,4,1,2,1);g.restore();
  }
  box(g,ink,-1,-3,6,6);box(g,gold,0,-2,4,4);box(g,pine,1,-1,2,2);box(g,lime,1,-1,2,1);
}
function edge(g,len,big,small){
  if(len<8)return;
  var z=big?4:3;
  box(g,'rgba(50,255,131,.24)',6,-z-3,len-4,z*2+6);
  poly(g,big?aqua:jade,[5,-z-1,len-2,-z-1,len+2,0,len-2,z+1,5,z+1]);
  box(g,lime,5,-z,len-5,z*2);
  box(g,white,5,1-z,len-6,2*z-2);
  if(!small){
    box(g,mint,9,-z-1,len-14,1);
    glint(g,len-2,0,5.5,mint);
  }
}
// 원래의 큰 초록 부채를 남기되 부챗살과 휘두르는 방향이 두 번 서로 뒤집힌다.
function fan(g,r,span,big,small){
  if(span<.015||r<14)return;
  var k=big?aqua:lime;
  function sector(a,b,lo,hi,c,alpha){
    g.save();g.globalAlpha*=alpha;g.fillStyle=c;g.beginPath();
    g.arc(0,0,hi,-a,-b);g.arc(0,0,lo,-b,-a,true);g.closePath();g.fill();g.restore();
  }
  sector(span,0,8,r,pine,.38);
  sector(span*.85,0,8,r-1,k,.28);
  sector(span*.42,0,10,r-3,mint,.37);
  sector(span*.93,span*.09,r-3,r,k,.86);
  if(small)return;
  for(var i=1;i<=4;i++){
    var f=span*i/5;
    sector(f,f*.93,r*(.17+.12*i),r-6,i%2?k:white,.44);
    sector(f,f*.76,r-11,r-9,white,.76);
  }
  sector(span*.8,span*.2,r+3,r+4,white,.85);
}
function slab(g,big,small){
  poly(g,ink,[-9,-3,-3,-9,6,-8,10,1,5,8,-6,6]);
  poly(g,iron,[-8,-2,-3,-8,5,-7,9,1,4,7,-5,5]);
  poly(g,slate,[-8,-2,-3,-8,5,-7,7,-3,1,1,-5,2]);
  poly(g,silver,[-7,-3,-3,-8,5,-7,-1,-5,-4,-2]);
  poly(g,big?aqua:lime,[-8,-2,-1,1,2,-2,9,1,3,0,0,3,-6,1]);
  if(!small)poly(g,ice,[-6,-3,-3,-7,3,-7,-2,-6]);
}
// 두 줄의 돌이 칼끝을 따라 솟는다. 지면 그림자는 공격 방향으로만 돌리고 낙하는 언제나 아래로 한다.
function drift(g,a,t,u,small,back){
  var rise=out(t/a.times[a.pieces-1]),fall=ramp(u/.42),n=small?4:8;
  for(var i=0;i<n;i++){
    var f=(i+.7)/n,d=a.len*f,s=i%2?1:-1,side=s*(12+7*sin(i*2))+s*fall*14;
    var x=a.x+a.dx*d-a.dy*side,y=a.y+a.dy*d+a.dx*side;
    var z=(.48+.36*sin(i*4+1)*sin(i*4+1))*(1-ramp((u-.25)/.31));
    if(z<=0)continue;
    if(back){oval(g,x,y+8,8*z,3*z,'rgba(6,8,19,.5)');continue;}
    var h=(16+15*f+3*sin(i*8))*rise*(1-fall);
    place(g,x,y+5-h,i*.85+rise*1.3+s*fall*2.2,z);
    slab(g,true,small);g.restore();
    if(!small&&h>4)box(g,ice,x+5,y+14-h,1,2);
  }
}
function ground(g,a,t,u,small){
  if(a.big)drift(g,a,t,u,small,true);
  var n=a.len,lit=out(t/a.times[0]),fade=ramp((u-.23)/.49);
  place(g,a.x,a.y+7,a.angle,1);g.globalAlpha*=1-fade;
  stroke(g,2,0,n*lit+5,0,0,4,ink,jade);
  if(a.taps.length){
    stroke(g,3,0,n+4,0,0,2,lime,white);
    if(a.big){
      var k=out(t/.48),q=21+10*k;
      for(var i=0;i<(small?1:3);i++){
        var d=(k-i*.16)*n;
        stroke(g,d-6,-q,d-6,q,-36,8-i*2,blue,i?ice:white);
      }
    }
  }
  g.restore();
}
// 첫 칼은 끝까지 내리고 두 번째는 반대로 올린다. 각성은 떠 있는 돌 사이로 내려찍는다.
function slash(g,a,t,u,small,w){
  var half=a.times[a.pieces-1],end=a.times[a.times.length-1],big=a.big;
  var up=out(t/(big?half:.27)),bend=ramp((t-half*.65)/(half*.69));
  var back=ramp((t-end+(end-half)*.43)/((end-half)*.86)),s=a.s;
  var fold=ramp((u-.15)/.38),q=back?back:bend;
  // 각성은 짧은 칼끝을 앞으로 찔러 바위를 띄운 다음 머리 위에서 내리찍는다.
  var turn=big?.38*(1-up)-.87*out((t-half)/(end-half)*2)+1.74*back:
    -.27-.54*up+1.62*bend-1.62*back;
  var r=(a.len+3)*(1-fold)*(.12+.88*up);
  var span=(.13+1.07*sin(pi*q)+.58*q)*(1-fold);
  if(big&&!back)span=.12+.52*out((t-half)/(end-half)*2);
  var hand=big?8+4*sin(pi*up):10-2*up;
  var x=a.x+hand*a.dx,y=a.y+hand*a.dy;
  // 이동이 허용된 여진은 거둬들일 때만 새 손 위치로 간다. 칼이 가른 줄은 그대로 남는다.
  x+=(w.x*16+8+4*s-x)*fold;y+=(w.y*16+9-y)*fold;
  place(g,x,y,a.angle,1);
  g.globalAlpha*=1-ramp((u-.41)/.22);
  g.scale(1,big?.58:.7);g.rotate(s*turn);
  g.scale(1,s*(big?-1:1)*(back?-1:1));
  fan(g,r,span,big,small);
  edge(g,r,big,small);
  g.scale(.8,.88);hilt(g,big,up*(1-fold),small);g.restore();
}
function contact(g,a,b,v,age){
  var q=sat(age/(a.end?.32:.18));
  if(q<1){
    g.save();g.globalAlpha*=1-q*q;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var s=(b.n+i)%2?1:-1,r=(a.end?12:8)*(1-.57*q);
      place(g,h.x,h.y,a.angle+s*.82,1);
      poly(g,a.big?blue:jade,[-r,0,0,-3,r,0,0,3]);
      poly(g,a.big?ice:mint,[-r,0,-1,-1.6,r,0,2,1.6]);
      glint(g,0,0,r*.67,white);g.restore();
    }
    for(i=0;i<b.blocks.length;i++){
      h=b.blocks[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      place(g,h.x,h.y,a.angle,1);
      poly(g,ice,[-4,-6,-6,0,-4,6,-7,4,-9,0,-7,-4]);g.restore();
    }
    g.restore();
  }
  if(!b.loss||age>.64)return;
  // 게이지가 실제로 줄어든 만큼 금빛 조각이 아래로 끌린다.
  for(i=0;i<b.loss.length;i++){
    h=b.loss[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var k=age/.64;
    place(g,h.x+3,h.y+6+h.n*.69*k*k,0,1-k*k);
    poly(g,rust,[-5,-3,0,-1,5,-3,5,1,0,5,-5,1]);
    poly(g,gold,[-4,-2,0,0,4,-2,4,1,0,4,-4,1]);box(g,sun,-1,0,2,2);
    g.restore();
  }
}
// 두 번째 박자에는 돌아온 칼빛이 가호를 받은 사람의 손목에 잠긴다.
function pass(g,a,v,u){
  if(u>.71)return;
  var q=ramp(u/.66),arc=sin(pi*q);
  for(var i=0;i<a.party.length;i++){
    var id=a.party[i],w=v.vu[id],r=w&&M.worn(v,w,id===a.id?'attire':'plate');
    if(!r||r.a!==a)continue;
    var x=w.x*16+8+5*w.u.face,y=w.y*16+9;
    var dx=x-a.x,dy=y-a.y,lead=1-q;
    place(g,x-dx*lead+a.dx*a.len*.44*lead,y-dy*lead+a.dy*a.len*.44*lead-arc*(18+6*i),0,1);
    if(arc>.04){
      stroke(g,dx*.2-9*a.dx,dy*.2-9*a.dy,0,0,-3,6*arc,jade,mint);
      glint(g,0,0,7*arc,white);
    }
    g.restore();
  }
}
function guard(g,a,w,v,front,name,pose,step){
  var own=w.u.id===a.id,big=a.big,still=v.calmN,k=still?0:step===1?1:step===2?-1:0;
  var l=!still&&w.lunge,j=l?sin(pi*sat(l.t)):0,h=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var wrist=M.wrist(own?a:w.plate,name,still?'':pose),t=still?1:out((v.gclk-a.end.at)/.58);
  var rest=sat(w.u.buffs.def.t/a.gift.dur),s=wrist.z*(.43+.57*t);
  var aim=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var x=wrist.x+.74*k+j*1.5-h,y=wrist.y-.7*k-1.2*h;
  if(!front){
    if(big){
      place(g,-4-.8*j,-6+k+h,.48*k-.67*j,.37*s);
      slab(g,true,true);g.restore();
    }
    stroke(g,-1,-3,-9-3*j,1-k,4,2,pine,big?aqua:lime);return;
  }
  if(own){
    place(g,x,y,wrist.angle-1.07+.22*k+(aim+1.38)*j-.52*h,.34*s);
    if(j>.06)fan(g,44+12*j,j*1.35,big,M.compact(v));
    edge(g,32+9*rest+16*j,big,true);hilt(g,big,.49+.51*j,true);g.restore();
  }
  // 평타 때 팔 앞으로 돌아 나가며 맞는 순간 단단히 겹친다.
  place(g,x+1.9+2*j,y+1.5-2*h,-.46+.42*k+1.29*j-.72*h,s*(own?.68:1));
  if(big){
    for(var i=-1;i<=1;i+=2){
      place(g,i*(1.8-h),-i*2.2,.48*i,.36);slab(g,true,true);g.restore();
    }
  }
  var n=3+1.35*rest+2*h;
  poly(g,ink,[-4,-3,0,-n,4,-3,3,2,0,n,-3,2]);
  poly(g,big?blue:jade,[-3,-2,0,1-n,3,-2,2,2,0,n-1,-2,2]);
  poly(g,big?ice:mint,[-3,-2,0,1-n,3,-2,0,-1]);
  glint(g,0,0,2.4+2*h,big?gold:white);g.restore();
}
X.kind('stonehilt',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?(a.big?.2:.31):v.gclk-a.at,
      b=a.taps[a.taps.length-1],age=b?Math.max(0,v.gclk-b.at):0,u=a.end?age:0;
  if(u>.74||still&&a.end)return;
  if(!p.L){if(!still)ground(g,a,t,u,small);return;}
  if(a.big)drift(g,a,t,u,small,false);
  if(u<.63)slash(g,a,t,u,small,w);
  if(still||!b)return;
  contact(g,a,b,v,age);
  if(a.end&&!a.big)pass(g,a,v,u);
}});
M.solo.luke={floor:0,delay:.07,span:.91,
  scene:function(g,p){
    var a=p.stonehilt,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var r=out(p.t/a.times[a.pieces-1]);
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var y=s*(15-8*r);
      stroke(g,-8,y*1.6,13*r,y,-s*5,3,a.big?blue:pine,a.big?ice:mint);
      glint(g,13*r,y,3,white);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.stonehilt,w=a&&M.visibleCaster(v,a);if(!w||!a.end)return;
    var q=ramp(t),x=w.x*16+8,y=w.y*16+7;
    // 지면에서 돌아온 돌 세 쌍이 한 줄씩 어긋나게 물린다.
    place(g,x,y,a.angle,1);
    var reach=a.len*(1-q),r=12+16*sin(t*pi);
    for(var s=-1;s<=1;s+=2){
      stroke(g,reach+12,s*6,0,s*7,-s*r*2,9,blue,aqua);
      stroke(g,reach+12,s*6,0,s*7,-s*r*2,3,ice,white);
      for(var i=0;i<3;i++){
        var z=out((t-i*.09)/.83),d=16+(a.len*(.45+.22*i)-16)*(1-z);
        var h=(i+1)*(3+8*(1-z))+13*sin(z*pi);
        place(g,d+7*sin(z*pi),s*h,s*(pi*z+.34*i),.52+.32*sin(pi*z));
        slab(g,true,false);g.restore();
      }
    }
    glint(g,reach+13,0,5+7*q,mint);g.restore();
  }
};
})(DS);
