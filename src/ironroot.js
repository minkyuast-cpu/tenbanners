// 삼연권의 왼 주먹, 오른 주먹, 내려찍기. 쇠테를 한 겹씩 우그러뜨리고 마지막 판정이 난 뒤에만 나무를 가른다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#1a1121',black='#352038',steel='#6d7485',silver='#d8f1f3',wine='#791a36',red='#e4322d',
    rust='#b94419',orange='#ff8628',gold='#ffd052',cream='#fff6cf',aqua='#5cfff0',
    bark='#542434',wood='#94402b',grain='#e38c46',leaf='#26735c',sprout='#9ae054';
function read(c,ev,i){
  var a=c.iron,e=ev[i],v=c.V,id=e.ids&&e.ids[0],z=v.vu[id];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,n:a.taps.length,id:id,group:e.i,main:e.t==='beat',loss:0};
  a.taps.push(b);if(e.last)a.end=b;
  if(!z||z.gone||z.u.veil||z.u.side===c.u.side)return;
  b.x=z.x*16+8;b.y=z.y*16+5;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&(!h.series||h.series===c.qid)&&h.type==='phys')b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.block=h.v;
    if(e.last&&h.t==='gauge'&&h.v<0&&h.by===a.id)b.loss=-h.v;
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==z.tx||h.y!==z.ty))
      b.push={x:z.tx*16+8,y:z.ty*16+14,dx:(h.x-z.tx)*16,dy:(h.y-z.ty)*16};
  }
  if(b.hit)a.hits++;
  if(!M.visibleCaster(v,a))return;
  if(!b.hit){if(b.block&&b.main)c.sfx('guard');return;}
  if(!e.last){
    if(b.main)c.sfx(b.group?'kick':'punch').shake(.13).stop(.023);
    return;
  }
  c.boom(a.big?'quakeHit':'slam').sfx(a.big?'shout':'kick').shake(a.big?.46:.33).stop(a.big?.092:.067);
  if(!c.calm&&!M.compactCast(v))c.light(z.x,z.y,48,gold,.76,.37);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tigress',big),{guest:'tigress',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'쇠테를 찌그러뜨리고 철나무 쪼개기':'두 주먹을 번갈아 뻗고 앞발로 내리찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(gold).sfx('leap');
      M.windup(c,big?'hop':'back',c.e.dur,big?5:3);
      var a=M.bindCast(c,'iron',read,{source:c.v,pose:c.windup,big:big,target:M.castTarget(c),
        s:c.cx<c.ux||c.cx===c.ux&&c.u.face<0?-1:1,hits:0,taps:[],times:M.beatTimes(c.S),
        turns:c.S.beats,span:c.e.dur});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      if(!c.calm)c.fx('ironroot',{L:0,a:a,dur:a.span+.96});
      c.fx('ironroot',{L:1,a:a,dur:a.span+.96});
    }
  });
});
// 손등 가죽이 접히면 철판 네 장이 밀려 나온다. 주먹을 풀면서 손목에 감은 매듭의 두 가닥이 엇갈린다.
function glove(g,z,big,grip,drop,swing,small){
  place(g,0,0,0,z);
  g.scale(1-.08*grip,1+.09*grip);
  var trim=big?gold:silver,i,x,y;
  poly(g,ink,[-57,-9,-27,-10,-24,10,-55,11,-52,6,-59,0,-52,-2]);
  poly(g,rust,[-55,-7,-27,-8,-27,8,-51,9,-47,5,-55,1,-48,-2]);
  poly(g,orange,[-53,-7,-27,-8,-27,3,-47,6,-55,0,-48,-2]);
  for(i=0;i<3;i++){
    x=-48+i*6;
    poly(g,black,[x,-8,x+4,-8,x+6,1,x+3,-1]);
    poly(g,ink,[x+2,10,x,10,x+2,5,x+6,2]);
  }
  if(!small)for(i=-1;i<=1;i+=2){
    y=5*i;
    stroke(g,-31,y,-69,y+8*i+11*swing,18*i+5*swing,8,wine,red);
    stroke(g,-31,y,-65,y+7*i+11*swing,17*i+5*swing,1.5,orange,gold);
  }
  poly(g,ink,[-36,-9,-32,-14,-21,-13,-17,-6,-18,10,-22,14,-34,13]);
  poly(g,wine,[-34,-8,-31,-12,-22,-11,-19,10,-23,12,-32,11]);
  poly(g,red,[-34,-8,-31,-12,-22,-11,-20,3,-26,6,-33,4]);
  poly(g,trim,[-33,-11,-30,-12,-29,11,-31,11]);
  poly(g,gold,[-25,-12,-23,-11,-20,10,-23,12]);
  oval(g,-28,0,4,4,ink);oval(g,-28,0,2.8,2.8,trim);
  poly(g,ink,[-24,-8,-16,-15,-7,-16,1,-12,0,13,-14,16,-23,9]);
  poly(g,rust,[-22,-7,-14,-14,-7,-14,-2,-10,-1,11,-14,14,-21,8]);
  poly(g,orange,[-21,-7,-15,-13,-6,-13,-8,7,-18,10,-21,5]);
  poly(g,gold,[-20,-7,-14,-13,-8,-12,-14,-10,-20,-3]);
  poly(g,ink,[-19,-8,-15,-12,-16,0,-17,2]);
  poly(g,ink,[-13,-13,-10,-14,-13,-5,-14,-4]);
  poly(g,ink,[-21,7,-18,3,-12,3,-7,8,-10,14,-17,13]);
  poly(g,cream,[-19,7,-17,5,-12,6,-10,10,-12,12,-17,11]);
  for(i=0;i<4;i++){
    y=i*7-11;x=i===0||i===3?-2:0;
    place(g,x,y,0,1);
    poly(g,ink,[-9,-2,-6,-5,1,-4,4,0,2,4,-6,4,-9,1]);
    poly(g,big?steel:rust,[-7,-2,-5,-3,1,-3,2,0,1,2,-6,2,-7,1]);
    poly(g,trim,[-6,-2,0,-3,2,0,-5,0,-7,1]);
    if(drop||big){
      var d=(drop?11:4)*grip;
      poly(g,ink,[-1,-2,4,-2,6+d,2,2,2,-1,1]);
      poly(g,cream,[0,-1,4,-1,5+d,1,1,0]);
    }
    g.fillStyle=cream;g.fillRect(-5,-2,3,1);
    g.restore();
  }
  g.restore();
}
// 기둥 안쪽은 양쪽에 같은 나뭇결을 대고 잘라야 벌어지기 전 틈이 보이지 않는다.
function trunk(g,x,y,scale,rise,split,marks,small){
  place(g,x,y,0,scale);g.scale(1,.14+.86*rise);
  oval(g,0,0,29,6,'#21132199');
  for(var s=-1;s<=1;s+=2){
    place(g,s*split*8,0,s*split*.93,1);
    poly(g,ink,[0,0,2,-14,-3,-24,3,-37,-2,-44,1,-62,s*11,-61,s*16,-58,s*14,-38,s*18,-22,s*15,-12,s*25,2]);
    poly(g,wood,[0,0,2,-14,-3,-24,3,-37,-2,-44,1,-60,s*10,-59,s*14,-56,s*12,-38,s*16,-22,s*13,-12,s*20,-1]);
    if(split)poly(g,gold,[0,0,2,-14,-3,-24,3,-37,-2,-44,1,-61,1+s*5,-60,-2+s*5,-44,3+s*4,-37,-3+s*6,-24,2+s*3,-14]);
    g.scale(s,1);
    poly(g,bark,[9,-57,14,-56,12,-38,16,-22,13,-12,20,-1,11,-5,8,-15,11,-22,8,-38]);
    poly(g,grain,[6,-57,8,-57,7,-43,10,-35,6,-39]);
    poly(g,grain,[5,-26,8,-16,6,-12,9,-3,5,-9]);
    poly(g,ink,[11,-41,19,-45,25,-53,29,-51,23,-40,12,-33]);
    poly(g,grain,[12,-40,21,-44,26,-51,22,-41,12,-35]);
    for(var j=0;j<(small?2:4);j++){
      place(g,24,-48,-1.65+j*.72+.12*s,1);
      poly(g,ink,[0,0,6,-5,16,-4,12,2,5,3]);
      poly(g,leaf,[0,0,6,-4,14,-3,11,1,6,2]);
      poly(g,sprout,[0,0,6,-4,14,-3,7,-1]);g.restore();
    }
    for(var k=0;k<2;k++){
      var h=-52+k*24,bend=marks*2*(k?1:-1);
      poly(g,ink,[0,h+bend,16,h-2,17,h+7,0,h+9+bend]);
      poly(g,steel,[0,h+1+bend,15,h,15,h+6,0,h+7+bend]);
      poly(g,silver,[0,h+1+bend,15,h,15,h+2,0,h+3+bend]);
      oval(g,11,h+4,1.4,1.4,ink);
    }
    g.restore();
  }
  if(!split){
    oval(g,0,-59,15,4,ink);oval(g,0,-59,13,3,grain);
    oval(g,0,-59,9,1.8,wood);oval(g,0,-59,6,1,cream);
    if(marks>0){
      var l=marks*52;
      poly(g,ink,[-2,-62,2,-62,-1,-62+.33*l,5,-62+.58*l,-3,-62+l,0,-62+.58*l,-4,-62+.33*l]);
      poly(g,gold,[-1,-62,1,-62,-2,-62+.33*l,3,-62+.58*l,-3,-62+l,1,-62+.58*l,-3,-62+.33*l]);
    }
  }
  g.restore();
}
// 처음에는 왼쪽에서 곧게 두르고, 두 번째는 밑에서 걷어 올린다. 한 틱에 두 번 맞아도 두 자국을 남긴다.
function knuckles(g,a,x,y,t,last,age,room,small){
  var n=a.taps.length,prev=a.times[n-1]||0,next=a.times[n],big=a.big;
  var turns=a.turns,side=a.s,group=last?last.group:0,u=n&&age<.034?1:0;
  var k=a.end||u?0:sat((t-prev)/(next-prev)),jump=sin(pi*k);
  if(!u&&!a.end)group=next<=turns[0]?0:next<=turns[1]?1:2;
  if(group===2){
    // 기본은 두 번 내려친다. 각 타격 사이에 손을 다시 들고 명중 순간에는 높이를 남기지 않는다.
    var b=a.end,phase=b||u?1:k,up=out(phase/.45),fall=ramp((phase-.61)/.39);
    var press=b?1-ramp(age/.16):u;
    var retreat=b?ramp((age-.1)/.37):0;
    if(retreat===1)return;
    var high=Math.min(room*.39,big?42:22)*up*(1-fall)+jump*6+retreat*13;
    var z=Math.min((room-high+7)/61,big?1.17:1.02)*(1-.65*retreat);
    var lean=last&&last.group===2?0:1-up;
    place(g,x-side*17*lean,y-high-1,.5*pi-side*.42*lean+side*.24*retreat,1);
    g.globalAlpha*=1-retreat;
    if(!small)for(var j=-1;j<=1;j++){
      stroke(g,-53*z,j*18,-3,j*9,j*6,6,red,cream);
    }
    glove(g,z,big,press,true,up-fall,small);g.restore();
    return;
  }
  var arm=group?-1:1;
  var s=side*arm,r=group?(big?-.83:-.47):big?.45:-.23;
  var retreatX=n?8*jump:27*(1-out(k));
  var dist=retreatX+1,curl=k*pi+group+n*.61,swipe=jump*(big?9:5);
  place(g,x-s*dist,y+(group?swipe:-swipe),s*(r+arm*.32*jump+.11*sin(n*2.5)),1);g.scale(s,1);
  if(!small)for(var i=-1;i<=1;i++)stroke(g,-76,21*i+arm*5,-8,i*4,arm*(23+swipe),10,red,gold);
  glove(g,(big?.91:.82)+.06*u,big,u,false,cos(curl),small);g.restore();
}
function sparks(g,h,end,u,small){
  if(h.x==null)return;
  var q=sat(u/(end?.27:.127));
  if(q===1)return;
  if(h.block){
    for(var j=-1;j<=1;j++){
      place(g,h.x+j*(7+13*q),h.y-14*q,.38+j*.83,1-q);
      poly(g,ink,[-5,4,-4,-7,3,-8,6,-3,1,7]);poly(g,aqua,[-3,3,-3,-5,2,-7,4,-3,1,5]);
      g.restore();
    }
  }
  if(!h.hit)return;
  var r=h.group===2?-pi*.5:(h.group?-.54:.56);
  place(g,h.x,h.y,r+.52*(h.n%2),1);
  for(var s=-1;s<=1;s+=2){
    var w=1-q,l=(end?36:21)*(1+.53*q);
    place(g,s*(2+7*q),s*(h.n%3-1)*4,0,1);g.scale(s,w*s);
    poly(g,red,[0,-6,l*.5,-3,l,-8,l*.52,3,l*.23,4,l*.46,13,1,7]);
    poly(g,gold,[0,-5,l*.5,-2,l,-8,l*.48,2,l*.19,3,l*.43,11,0,5]);
    poly(g,cream,[0,-3,l*.44,-1,l*.68,-3,l*.26,1,0,4]);
    if(!small)poly(g,cream,[l*.25,-6,l*.52,-16,l*.39,-5]);
    g.restore();
  }
  g.restore();
}
// 손가락 네 개가 긁힌 자리에 남기는 금. 밀어낸 길은 실제 넉백 방향으로 따로 긋는다.
function tracks(g,x,y,b,u,small){
  var k=out(u/.21),fade=1-ramp((u-.26)/.47),h=b.push;
  place(g,x,y+6,0,1);g.globalAlpha*=fade;
  if(b.hit)for(var i=0;i<4;i++){
    place(g,(i-1.5)*8,0,-.22*(i-1.5),1);
    var l=k*(i===1||i===2?33:25);
    poly(g,ink,[-3,-10,4,-8,2,l*.46,-2,l,-5,4]);
    poly(g,rust,[-2,-10,3,-7,1,l*.44,-2,l,-4,4]);
    poly(g,gold,[-1,-8,1,-6,0,l*.44,-2,l,-2,4]);
    g.restore();
  }
  g.restore();
  if(h&&u<.38){
    var z=1-ramp(u/.38);
    for(var s=-1;s<=1;s+=2)stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,s*(small?6:11),8*z,wine,gold);
  }
}
// 10칸마다 쇠테 한 조각이 빠진다. 게이지가 모자라거나 우두머리라 덜 깎였으면 끝 조각도 줄여 그린다.
function links(g,b,u){
  if(!b.loss||u>.57)return;
  var k=sat(u/.57),q=out(k);
  for(var j=0;j<b.loss;j+=10){
    var d=(j-(b.loss-10)/2)*.047;
    place(g,b.x+sin(d)*(22+31*q),b.y+10+cos(d)*(16+19*q)-32*k*(1-k),d+4*k,.74+.38*q);
    g.globalAlpha*=1-ramp((k-.53)/.47);
    g.scale(Math.min(1,(b.loss-j)/10),1);
    poly(g,ink,[-6,-3,5,-4,6,3,-5,3]);poly(g,steel,[-5,-2,4,-3,5,2,-4,2]);
    poly(g,aqua,[-5,-2,4,-3,5,0,-4,1]);g.restore();
  }
}
function scatter(g,x,y,u,small){
  var k=sat(u/.62);
  if(k===1)return;
  for(var j=0;j<(small?5:14);j++){
    var s=j%2?-1:1,q=4*k*(1-k);
    place(g,x+s*(4+(38+j%5*8)*out(k)),y-17-q*(13+j%4*10)+k*26,s*(j+6*k),1-k*k);
    poly(g,ink,[-7,-1,-4,-3,7,-1,4,3]);poly(g,grain,[-6,-1,-4,-2,6,-1,4,2]);
    poly(g,cream,[-6,-1,-4,-2,6,-1]);g.restore();
  }
}
X.kind('ironroot',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),r=a.taps[a.taps.length-1],b=a.end,z=v.vu[r?r.id:a.target];
  if(!w||!z||z.gone||z.u.veil)return;
  var x=b?b.x:z.x*16+8,y=b?b.y:z.y*16+5;
  if(x==null)return;
  var small=M.compactCast(v),still=v.calmN,t=v.gclk-a.at,u=r?Math.max(0,v.gclk-r.at):0;
  var room=Math.max(34,y-v.cam.y-4),size=Math.min(1.03,(room+7)/64);
  if(still){
    if(!p.L)return;
    if(a.big)trunk(g,x,y+9,size,1,0,0,true);
    place(g,x,y,a.big?pi*.5:-a.s*.28,1);g.scale(a.big?1:a.s,1);
    glove(g,Math.min(.77,size),a.big,.7,a.big,0,true);g.restore();return;
  }
  if(b&&u>.8)return;
  if(!p.L){
    if(a.big){
      // 9타까지는 쇠테가 휜다. 막아 낸 마지막 타격으로는 나무가 갈라지지 않는다.
      if(!small&&(!b||u<.32)){
        var k=b?.63+.37*sat(u/.32):.09+.54*sat(t/a.span);
        var shadow={s:a.s,dur:1,go:.63,sz:Math.min(.70,(w.y*16+12-v.cam.y)/106)};
        g.save();X.KINDS.tg_tiger.draw(g,shadow,k,time,v,w.x*16+8,w.y*16+8);g.restore();
      }
      g.save();
      if(b)g.globalAlpha*=1-ramp((u-.31)/.47);
      trunk(g,x,y+9,size,out(t/.27),b&&b.hit?out(u/.49):0,a.hits/a.times.length,small);
      g.restore();
    }
    if(b)tracks(g,x,y,b,u,small);
    return;
  }
  knuckles(g,a,x,y,t,r,u,room,small);
  for(var j=a.taps.length-1;j>=0;j--){
    var h=a.taps[j],age=v.gclk-h.at;
    if(age>.27)break;
    sparks(g,h,h===b,age,small);
  }
  if(b){
    links(g,b,u);
    if(a.big&&b.hit)scatter(g,x,y,u,small);
  }
}});
M.solo.tigress={floor:0,delay:.064,span:.76,
  scene:function(g,p){
    var a=p.iron,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x-22*a.s,p.y+8*s,p.x+7*a.s,p.y+6,s*(18+p.h*4),5,wine,gold);
  },
  draw:function(g,p,t,v){
    var a=p.iron,b=a&&a.end,z=b&&v.vu[b.id];
    if(!b||!b.hit||!M.visibleCaster(v,a)||!z||z.gone||z.u.veil||M.compactCast(v))return;
    // 철나무 잎은 허공에서 한 바퀴 뒤집힌 뒤 밀린 자리 양옆으로 가라앉는다.
    var k=out(t),h=sin(t*pi),dx=b.push?b.push.dx:0,dy=b.push?b.push.dy:0;
    for(var i=0;i<10;i++){
      var s=i%2?-1:1;
      place(g,b.x+dx*k+s*(14+(46-i*3)*k+9*sin(t*9+i)),b.y+dy*k-39+57*t-h*(11+i%4*7),s*(i+t*7),1.07*(1-t*t));
      g.scale(1,.34+.66*Math.abs(cos(11*t+i)));
      poly(g,ink,[-9,2,-3,-4,9,-3,4,3,-3,4]);poly(g,leaf,[-8,2,-3,-3,8,-2,3,2,-3,3]);
      poly(g,sprout,[-8,2,-3,-3,8,-2]);poly(g,cream,[-6,2,6,-2,0,1]);g.restore();
    }
  }
};
})(DS);
