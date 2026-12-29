// 쇠 창은 몸을 따라 돌고, 땅에 박은 창은 떠난 자리에서 다섯 번 날개를 편다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#101225',iron='#283350',slate='#53688c',steel='#96b2cc',edge='#daefff',white='#fffff5',
    blue='#0966ae',ice='#52eeff',rust='#912d19',fire='#fa5720',gold='#ffb723',sun='#fff5a3',mint='#56ffd5';
function read(c,ev,i){
  var a=c.wing,v=c.V,e=ev[i],b=M.readVolley(c,ev,i);
  if(!b)return;
  if(!a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  // 보호막이 전부 막아도 밀림과 게이지 변화는 일어날 수 있다. 같은 묶음의 다른 기술은 거른다.
  if(e.last)while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='gauge'||h.by!==a.id)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(a.big&&h.v>0)a.gifts.push({id:h.id,n:h.v});
    }else if(h.v<0&&e.ids&&e.ids.indexOf(h.id)>=0)a.loss.push({id:h.id,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(a.gifts.length)c.sfx('charge');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(e.last){
    c.boom(a.big?'quakeHit':'whirl').shake(a.big?.47:.34).stop(a.big?.086:.06);
    if(!v.calmN){
      c.light(a.x/16-.5,a.y/16-.375,a.big?56:44,a.big?gold:ice,.78,.4);
      if(!M.compactCast(v))c.flash(a.big?sun:edge,a.big?.092:.062);
    }
  }else if(!a.sounded||v.gclk-a.sounded>.13){
    a.sounded=v.gclk;
    if(a.big&&a.taps.length===1)c.boom('pike_plant').shake(.23).stop(.035);
    else c.sfx(a.big?'stibuClang':'swoosh');
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mando',big),{guest:'mando',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'창을 박아 쇠날개를 펴고 힘 나누기':'쇠 창을 세 번 휘둘러 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.41).castPose(big?gold:ice).sfx(big?'stibuClang':'whirl');
      var a=M.bindVolley(c,'wing',big,read);
      a.s=c.u.face<0?-1:1;a.loss=[];a.gifts=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,big?'sink':'spin',big?.23:c.e.dur,big?5:2.7);
      for(var k=0;k<2;k++)c.fx('ironwing',{L:k,a:a,dur:c.e.dur+.97});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 창대 끝의 양쪽 날, 구리 띠와 홈. 날의 양면은 돌아눕는 각도에 따라 번갈아 빛난다.
function spear(g,big,lit,small){
  var c=big?gold:ice;
  poly(g,ink,[-24,0,-19,-3,-13,-2,20,-2,23,-6,32,-4,49,0,29,6,20,3,-15,2,-19,3]);
  bar(g,slate,-19,-1.2,39,2.4);bar(g,edge,-18,-1.2,38,.9);
  bar(g,ink,-8,-2,13,4);bar(g,iron,-7,-1,11,2);
  for(var i=-1;i<=1;i+=2){
    var x=i<0?-10:5;
    bar(g,rust,x,-2,2,4);bar(g,gold,x,-2,2,2);
  }
  poly(g,steel,[-23,0,-19,-2,-16,0,-19,2]);
  poly(g,lit?white:steel,[19,0,24,-5,31,-3.3,48,0,31,2]);
  poly(g,lit?slate:edge,[21,0,48,0,30,5,23,4]);
  poly(g,edge,[24,4,31,3,48,0,30,5]);
  poly(g,ink,[14,-2,24,-2,40,0,24,2,14,2]);
  poly(g,c,[17,-1,26,-1.1,39,0,24,1,17,1]);
  if(!small){
    for(var s=-1;s<=1;s+=2){
      place(g,18,0,0,1);g.scale(1,s);
      poly(g,ink,[-3,1,1,1,7,4,-3,7,0,4]);
      poly(g,steel,[0,2,2,2,5,4,-1,6,2,4]);g.restore();
    }
    bar(g,white,24,-1,5,1);
  }
}
// 투영한 창끝을 따라 폭이 가늘어지는 한 줄의 쇳빛. 몸 앞을 지날 때는 아래쪽을 훑는다.
function arc(g,r,phase,len,width,col,small){
  var n=small?10:21,i,q;
  g.beginPath();
  for(i=0;i<=n;i++){
    q=phase-len*i/n;g.lineTo(cos(q)*r,sin(q)*r*.58);
  }
  for(i=n;i>=0;i--){
    q=phase-len*i/n;
    var k=width*sin((i/n+.11)*pi*.9);
    g.lineTo(cos(q)*(r-k),sin(q)*(r-k)*.58);
  }
  g.closePath();g.fillStyle=col;g.fill();
}
function swing(g,v,a,w,front,age,small){
  var n=a.taps.length,t=v.gclk-a.at,at=n?a.times[n-1]:0;
  var u=a.end?0:sat((t-at)/(a.times[n]-at)),drop=a.end?ramp((age-.16)/.28):0;
  if(drop>=1)return;
  var r=(n-1+(.38*u+.62*ramp(u)))*pi-.2+(a.end?.58*out(age/.23):0);
  var dx=cos(r),dy=.58*sin(r),span=Math.hypot(dx,dy),q=out(t/.16);
  var x=a.end?a.x:w.x*16+8,y=a.end?a.y:w.y*16+6;
  place(g,x,y+1-5*(1-q),-.09*a.s,.72+.28*q);g.scale(a.s,1);
  g.globalAlpha*=1-drop;
  var turn=3.9*q*(1-(a.end?ramp(age/.32):0));
  if(!front){
    arc(g,49,r,turn,18,ink,small);arc(g,48,r,turn,14,blue,small);
    arc(g,48,r,turn*.93,7,ice,small);arc(g,47,r,turn*.72,3,white,small);
    if(!small&&turn>.1){
      arc(g,54,r-.32,turn*.69,3,edge,false);
      // 창날이 그린 곡선의 접선으로 작은 쇳조각이 떨어져 나간다.
      for(var i=1;i<=5;i++){
        var f=(t*2.4+i*.21)%1,h=r-turn*f,rad=50+11*f;
        place(g,cos(h)*rad,sin(h)*rad*.58,-Math.atan2(cos(h)*.58,sin(h)),1-f);
        poly(g,i%2?ice:white,[-2,0,0,-1,8,0,0,1]);g.restore();
      }
    }
  }else{
    if(!small&&turn>.1)arc(g,48,r,turn*.46,3,white,false);
    g.rotate(Math.atan2(dy,dx));g.scale(span,1);
    spear(g,false,dx>0,small);
    if(!small&&q>.1){
      var tail=turn*(1.6+Math.abs(dx)*2.1);
      stroke(g,24,3,24,4-tail,5,7*q,fire,gold);
      stroke(g,24,3,24,4-tail*.85,4,3*q,gold,white);
    }
  }
  g.restore();
}
// 한 번 울릴 때마다 깃 한 쌍이 자물쇠에서 빠져나온다. 축 아래 노란 불꽃은 돌아가는 날 뒤에 붙는다.
function vane(g,len,lit,small){
  poly(g,ink,[-4,0,1,-7,len*.48,-8,len,-4,len*.83,1,len*.59,2,len*.65,4,8,6]);
  poly(g,slate,[-2,0,3,-5,len*.51,-7,len-2,-4,len*.79,0,8,5]);
  poly(g,lit?white:edge,[1,-1,4,-5,len*.5,-7,len-2,-4,len*.47,-3]);
  poly(g,lit?gold:steel,[5,0,len-4,-4,len*.8,-1,8,4]);
  poly(g,ink,[3,0,len*.45,-3,len*.65,-2,7,2]);
  poly(g,lit?sun:ice,[5,0,len*.43,-2,len*.59,-2,9,1]);
  if(!small){
    poly(g,rust,[7,4,len*.61,1,len*.52,4,9,6]);
    poly(g,gold,[11,4,len*.52,2,len*.46,4,9,5]);
  }
}
function wings(g,a,t,age,small){
  var n=a.taps.length,b=a.taps[n-1],kick=b?1-ramp(age/.29):0;
  var fan=out(t/.42),fold=a.end?ramp((age-.13)/.37):0;
  if(fold>=1)return;
  for(var s=-1;s<=1;s+=2){
    place(g,0,-27+kick*3,0,1);g.scale(s,1);g.globalAlpha*=1-fold;
    for(var j=n-1;j>=0;j--){
      var u=out((t+a.at-a.taps[j].at)/.21),z=1-.08*j;
      var rot=-1.22+(.74+.28*j)*u+.17*kick-.45*fold;
      place(g,6+12*fan-j*1.2,2*j-7*fan,rot,z*(.34+.66*u));
      var len=40+9*fan-3*j;
      if(j===n-1&&kick>.04&&!small){
        stroke(g,len*.8,0,len*.39,12+16*kick,10,9*kick,fire,gold);
        stroke(g,len*.73,0,len*.45,10+9*kick,7,5*kick,gold,sun);
        for(var i=1;i<=3;i++){
          var fly=(1-kick)*i;
          place(g,len*.76-i*4+fly*3,8+fly*10,.4-i*.2,kick);
          poly(g,i===2?gold:fire,[-1,0,0,-3,1,0,0,5]);
          g.restore();
        }
      }
      vane(g,len,j===n-1||!!a.end,small);g.restore();
    }
    poly(g,ink,[1,0,9,-10*fan-3,22,-8*fan-4,19,5,7,11,1,9]);
    poly(g,steel,[2,0,10,-10*fan-2,21,-8*fan-3,15,0,5,5]);
    poly(g,slate,[3,7,20,-7*fan-1,17,4,7,10]);
    oval(g,10,0,5,5,ink);oval(g,10,0,3.5,3.5,rust);
    oval(g,10,0,2.6,2.6,kick>.28?sun:gold);g.restore();
  }
}
// 밀린 자리에만 바닥의 홈을 남긴다. 앞을 막은 병사나 보스 아래에는 금이 가지 않는다.
function groove(g,d,age,big){
  var k=out(age/.19),l=Math.hypot(d.dx,d.dy)*k;
  if(l<1||age>=.74)return;
  place(g,d.x,d.y,Math.atan2(d.dy,d.dx),1);
  g.globalAlpha*=1-ramp((age-.29)/.45);
  poly(g,ink,[0,0,l*.4,-3,l,-2,l*.75,0,l,3,l*.54,2,l*.62,4]);
  poly(g,slate,[1,0,l*.45,-2,l,-1,l*.55,0,l,2]);
  stroke(g,1,0,l,.5,-1,2.6*(1-age/.74),big?fire:blue,big?sun:ice);
  g.restore();
}
function shock(g,a,b,age,small,front){
  var big=a.big,last=a.end===b,k=1-ramp(age/(last?.28:.16));
  if(!front&&last)for(var j=0;j<b.push.length;j++)groove(g,b.push[j],age,big);
  if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],r=Math.atan2(h.y-a.y,h.x-a.x),d=(last?15:9)*k;
    if(front){
      place(g,h.x,h.y,r+(big?0:a.taps.length%2?.8:-.8),d);
      poly(g,big?fire:blue,[-.6,0,-.13,-.17,0,-.67,.17,-.14,1.42,0,.14,.13,-.13,.64,-.16,.12]);
      poly(g,big?sun:ice,[-.46,0,0,-.14,.06,-.57,.13,-.12,1.37,0,.11,.09,-.07,.54,-.06,.08]);
      poly(g,white,[-.38,0,.07,-.08,1,0,.06,.08]);g.restore();
    }else if(!small){
      stroke(g,a.x,a.y+5,h.x,h.y,4,d*.49,big?rust:blue,big?gold:edge);
    }
  }
  if(!front)return;
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];
    stroke(g,h.x-6,h.y-4,h.x+6,h.y-4,12,3*k,steel,white);
  }
}
// 구리 조각은 게이지가 깎인 만큼 갈라져 아래로, 힘을 받은 아군의 쇠깃은 위로.
function charge(g,v,a,age,small){
  var fall=ramp(age/.55),rise=out(age/.43),i,w,h,s;
  if(fall<1)for(i=0;i<a.loss.length;i++){
    h=a.loss[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
    place(g,w.x*16+8,w.y*16+11+fall*9,0,(.5+h.n/62)*(1-fall));
    for(s=-1;s<=1;s+=2){
      place(g,s*fall*8,0,s*fall,1);g.scale(s,1);
      poly(g,ink,[0,-2,7,-6,7,-1,0,4]);poly(g,fire,[0,-1,6,-4,6,-1,0,3]);
      poly(g,gold,[0,-1,6,-4,6,-3,0,1]);g.restore();
    }
    g.restore();
  }
  if(age>=.88)return;
  for(i=0;i<a.gifts.length;i++){
    h=a.gifts[i];w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+11,dx=x-a.x,dy=y-a.y;
    var u=sat(age/.38),px=a.x+dx*u,py=a.y+dy*u-24*sin(pi*u);
    if(!small&&u<1)stroke(g,a.x,a.y,px,py,-18*u*(dx<0?-1:1),3,blue,mint);
    place(g,px,py+5-rise*6,0,(.54+h.n/60)*(1-ramp((age-.55)/.33)));
    for(s=-1;s<=1;s+=2){
      place(g,0,0,.66*s*(1-rise),1);g.scale(s,1);
      poly(g,ink,[0,-5,6,0,11,-4,9,3,4,3,0,0]);
      poly(g,mint,[0,-4,6,1,10,-2,8,2,4,2,0,-1]);
      poly(g,sun,[0,-4,6,1,1,-1]);g.restore();
    }
    oval(g,0,-1,1.7,2,white);g.restore();
  }
}
function plant(g,a,t,age,small){
  var n=a.taps.length,b=a.taps[n-1],jolt=b?1-ramp(age/.26):0;
  var drop=a.end?ramp((age-.14)/.41):0;
  if(drop>=1)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-drop;
  var y=9-(n?0:18*(1-ramp(t/a.times[0])));
  oval(g,0,10,18,5,ink);oval(g,0,9,15,3,rust);
  if(n)oval(g,0,8,9+6*jolt,2,sun);
  wings(g,a,t,age,small);
  place(g,0,y,0,1);g.scale(1,1-.057*jolt);
  place(g,0,-24,-pi/2,1);spear(g,true,jolt>.1,small);g.restore();
  if(!small&&n){
    place(g,0,-34,0,1);
    poly(g,ink,[-8,0,0,-10,8,0,0,12]);
    poly(g,gold,[-6,0,0,-8,6,0,0,9]);
    poly(g,fire,[0,-8,6,0,0,9]);
    poly(g,white,[-3,0,0,-6,3,0,0,5]);g.restore();
  }
  g.restore();g.restore();
}
X.kind('ironwing',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);
  if(!w||p.t>=p.dur)return;
  var small=M.compactCast(v),front=!!p.L,b=a.taps[a.taps.length-1];
  var t=v.gclk-a.at,age=b?v.gclk-b.at:0;
  if(v.calmN){
    if(!front||a.end&&age>.36)return;
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        place(g,a.x,a.y-14,-s*.47,.6);g.scale(s,1);
        vane(g,35,true,true);g.restore();
      }
      place(g,a.x,a.y-7,-pi/2,.6);
    }else place(g,a.x+a.s*6,a.y,-1.04*a.s-(a.s<0?pi:0),.63);
    spear(g,a.big,true,true);g.restore();return;
  }
  if(a.big){
    if(!front)plant(g,a,t,age,small);
  }else swing(g,v,a,w,front,age,small);
  if(b)shock(g,a,b,age,small,front);
  if(a.end&&front)charge(g,v,a,age,small);
}});
// 여진이 끝나면 양쪽 축을 벗어난 쇠깃이 위로 솟았다가 빗겨 떨어진다.
M.solo.mando={floor:1,delay:.035,span:.83,
  scene:function(g,p){
    var a=p.wing,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    var d=a.big?10+a.taps.length*1.8:11,dx=a.big?a.x:p.x,dy=a.big?a.y:p.y;
    stroke(g,dx-d,dy+8,dx+d,dy+8,7,3,a.big?fire:blue,a.big?sun:ice);
  },
  draw:function(g,p,t,v){
    var a=p.wing;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y,0,1);g.scale(s,1);
      for(var j=0;j<5;j++){
        var u=sat((t-j*.036)/.85),k=out(u*1.7);
        if(!u||u>=1)continue;
        var x=10+(38-4*j)*k,y=-30+j*4-11*k+38*u*u;
        place(g,x,y,-.42+j*.26-1.35*k+2*u*u,(1-u)*(.89-j*.057));
        stroke(g,-23,9,24,0,8,6,fire,gold);
        vane(g,37-j*3,true,true);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
