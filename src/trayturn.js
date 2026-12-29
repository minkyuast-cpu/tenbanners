// 빗자루가 상다리를 걸어 올린다. 마지막 밀기와 둔화는 밥상과 그릇이 날아가는 자리에서 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#27142a',wood='#7f3120',cedar='#cd5024',amber='#ff9332',gold='#ffc337',light='#fff479',
    rice='#fffde6',red='#f52b32',wine='#a20d39',blue='#12549c',mint='#49e9dc',leaf='#91e73b';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var v=c.V,a=c.tray,e=ev[i];
  if(a.cut||a.end||e.qid!==c.qid||e.sk!==c.e.sk||e.id!==a.id)return;
  var b=M.readFall(c,ev,i,null,a.big&&bind);
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='knock'||h.pull||e.ids.indexOf(h.id)<0)continue;
      var w=v.vu[h.id];
      // 벽에 막혀 제자리여도 밀기 사건은 온다. 도착할 칸이 바뀐 만큼만 끌린 자국을 낸다.
      if(!w||w.gone||w.u.side===c.u.side||h.x===w.tx&&h.y===w.ty)continue;
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    }
    M.wearLinked(c,a.slow,'snare',grip);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('slam');if(a.big)c.sfx('shout');
    if(b.hits.length)c.shake(a.big?.48:.32).stop(a.big?.089:.066);
    if(v.calmN)return;
    M.windup(c,'hop',.27,a.big?7:4);
    c.light(e.from[0],e.from[1],49,amber,.8,.42);
    if(!M.compactCast(v)){
      c.flash(light,.08);
      if(a.big)c.wash(red,.082,.55);
    }
  }else if(e.t==='beat'){
    c.sfx(e.i===a.beats.length-2?'charge':'whirl');
    if(b.hits.length)c.shake(.12);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gildong',big),{guest:'gildong',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'밥상을 뒤엎고 고함으로 밀어내기':'빗자루로 쓸어 밥상 뒤집기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.57).castPose(gold).sfx('whirl');
      var a=M.bindCast(c,'tray',read,{big:big,source:c.v,beats:c.S.beats,
        x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,taps:[],push:[],slow:[],hitType:c.u.dtype||'phys'});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      var last=a.beats[a.beats.length-1];
      a.shadow={go:last,sw:a.beats.slice(0,-1),sz:big?.84:.72,dur:last+.49};
      M.windup(c,'sink',c.e.dur,5);
      if(!c.calm)c.fx('trayturn',{a:a,L:0,dur:c.e.dur+1.26});
      c.fx('trayturn',{a:a,dur:c.e.dur+1.17});
    }
  });
});
function spark(g,x,y,s,c){
  place(g,x,y,0,s);
  poly(g,c,[-9,0,-3,-2,-1,-10,1,-10,3,-2,9,0,3,2,0,11,-3,2]);
  box(g,rice,-2,-2,4,4);g.restore();
}
// 빗살 다섯 묶음이 쓸던 방향으로 휜다. 손에 남은 작은 빗자루도 같은 끈으로 동여맨다.
function broom(g,big,bend,small){
  box(g,ink,-7,-3,37,6);box(g,wood,-6,-2,36,4);box(g,amber,-6,-2,35,2);
  box(g,light,-5,-2,22,1);box(g,ink,-7,-4,5,8);box(g,big?mint:gold,-6,-3,3,6);
  place(g,25,0,bend,1);
  poly(g,ink,[-2,-4,6,-8,25,-16,23,-11,29,-13,27,-5,30,-6,28,1,30,5,26,5,29,12,24,11,25,16,5,7,-2,4]);
  poly(g,big?red:cedar,[0,-3,6,-7,22,-13,21,-9,27,-11,25,-3,28,-4,26,1,28,4,24,4,27,10,22,9,23,14,5,6,0,3]);
  for(var i=-2;i<=2;i++){
    place(g,4,i*1.85,i*.14,1);
    var l=19-Math.abs(i)*2;
    poly(g,gold,[0,-1,l,-2,l+2,-1,l-1,2,0,1]);
    if(!small)poly(g,light,[1,-1,l,-2,l-5,0,2,0]);
    g.restore();
  }
  box(g,ink,-2,-6,8,12);box(g,big?blue:wine,-1,-5,6,10);
  box(g,big?mint:red,0,-5,3,8);box(g,rice,0,-4,3,2);
  poly(g,ink,[0,3,4,4,-1,13,-4,10,-10,12,-7,6]);
  poly(g,big?mint:red,[0,5,2,5,-1,11,-4,8,-8,10,-6,7]);g.restore();
}
// 두 번 또는 세 번 왕복한다. 회전하는 동안 가느다란 꼬리와 두꺼운 끝은 같은 타원을 따른다.
function sweep(g,a,t,small){
  var B=a.beats,n=B.length-1,j=0;
  while(j<n-1&&t>=B[j])j++;
  var start=j?B[j-1]:0,q=ramp((t-start)/(B[j]-start)),sign=(n-j)%2?1:-1;
  var theta=-2.94+3.36*(sign>0?q:1-q),flex=sin(pi*q);
  var raise=ramp((t-B[n-1])/(B[n]-B[n-1]));
  var z=(a.big?1.15:1)*(.69+.31*out(t/.11))*(1-.48*raise);
  place(g,0,0,0,z);
  g.save();g.scale(1,.76);g.rotate(theta);g.scale(1,sign*(.48+.52*flex));
  g.globalAlpha*=1-raise;
  poly(g,a.big?wine:wood,[48,6,33,-4,21,-25,-5,-36,-28,-31,-51,-6,-42,-33,-16,-50,11,-55,35,-49,52,-32,60,-12]);
  poly(g,a.big?red:amber,[48,4,34,-6,22,-27,-3,-37,-28,-33,-47,-12,-32,-37,-3,-52,25,-51,47,-36,58,-14]);
  poly(g,gold,[45,-1,35,-9,26,-25,7,-37,-17,-40,-26,-35,-7,-47,19,-46,40,-33,51,-18]);
  poly(g,rice,[54,-8,44,-29,23,-44,1,-48,-21,-42,-8,-49,16,-50,38,-39,50,-25]);
  if(a.big){
    poly(g,wine,[-42,-36,-18,-48,-3,-60,7,-57,31,-60,19,-52,39,-43,47,-49,51,-31,64,-30,62,-10,56,-24,46,-26,40,-33,26,-44,6,-51,-12,-50]);
    poly(g,red,[-23,-48,0,-58,12,-53,19,-56,16,-52,42,-39,46,-45,48,-29,61,-27,61,-19,57,-25,46,-28,34,-41,6,-53,-12,-51]);
    poly(g,light,[-13,-51,0,-57,12,-53,2,-54]);
  }
  if(!small){
    stroke(g,-29,-41,53,-26,-31,5,amber,light);
    stroke(g,-34,-24,31,-18,-30,3,gold,rice);
  }
  g.restore();
  g.rotate(Math.atan2(.76*sin(theta),cos(theta)));
  g.scale(1-.16*Math.abs(sin(theta)),1);
  broom(g,a.big,-sign*.31*flex,small);
  spark(g,49,-9*sign,.68+.35*flex,light);g.restore();
}
// 밥공기, 생선구이, 국그릇. 밥상 위에 놓였던 자리에서 서로 다른 높이로 튀어 오른다.
function dish(g,i){
  if(i===1){
    poly(g,ink,[-12,0,-7,-5,3,-5,7,-2,12,-5,11,0,12,5,7,2,3,5,-7,5]);
    poly(g,blue,[-10,0,-6,-4,3,-4,7,-1,10,-3,9,0,10,3,7,1,3,4,-6,4]);
    poly(g,mint,[-10,0,-6,-2,5,-2,7,1,1,4,-6,4]);
    box(g,rice,-7,0,3,3);box(g,ink,-7,0,2,2);
    box(g,rice,-2,-2,1,4);box(g,rice,1,-2,1,4);return;
  }
  if(!i){
    box(g,ink,-8,-5,16,6);box(g,ink,-5,-8,10,4);
    box(g,rice,-6,-4,12,6);box(g,rice,-4,-7,9,6);box(g,light,-3,-5,2,2);
  }
  poly(g,ink,[-10,-2,10,-2,10,2,6,7,4,7,4,9,-4,9,-4,7,-7,7,-10,2]);
  poly(g,i?wine:blue,[-9,0,9,0,5,6,-6,6]);
  poly(g,i?red:mint,[-8,0,5,0,2,5,-5,5]);
  box(g,rice,-8,-1,16,2);box(g,rice,-5,2,4,2);
  if(i){
    box(g,ink,-7,-4,14,4);box(g,amber,-7,-3,14,3);
    box(g,leaf,-6,-4,4,3);box(g,light,2,-3,3,2);
  }
}
function leg(g,s){
  place(g,s*15,3,0,1);g.scale(s,1);
  poly(g,ink,[-8,0,5,0,6,10,4,13,7,14,7,17,-2,17,-2,9,-6,7]);
  poly(g,wood,[-6,1,4,1,5,10,2,13,5,15,-1,15,0,8,-5,6]);
  box(g,cedar,1,6,2,5);box(g,gold,0,14,4,1);g.restore();
}
function table(g,big,q,small){
  var tilt=.47+(big?2:1)*pi*q,depth=sin(tilt),side=cos(tilt);
  // 상판이 뒤집힐 때 다리가 위로 향한다. 상판 앞뒤의 무늬가 다르다.
  place(g,0,0,0,1);g.scale(1,1.32*side);
  leg(g,-1);leg(g,1);g.restore();
  var h=3+9*Math.abs(depth);
  poly(g,ink,[-27,-h*.55,-20,-h,20,-h,27,-h*.55,27,h*.66,21,h+3,-21,h+3,-27,h*.66]);
  poly(g,wood,[-25,-h*.4,25,-h*.4,25,h*.62,20,h+1,-20,h+1,-25,h*.62]);
  place(g,0,-2,0,1);g.scale(1,h/12);
  poly(g,amber,[-26,-4,-18,-11,18,-11,26,-4,26,4,19,11,-19,11,-26,4]);
  poly(g,depth<0?wood:cedar,[-24,-3,-17,-10,17,-10,24,-3,24,3,18,9,-18,9,-24,3]);
  box(g,ink,-17,-8,34,16);box(g,depth<0?cedar:amber,-16,-7,32,14);
  box(g,wood,-21,-3,42,2);box(g,wood,-13,3,29,2);
  if(!small){
    box(g,light,-18,9,36,1);
    place(g,0,0,pi/4,1);box(g,ink,-6,-6,12,12);box(g,big?mint:gold,-5,-5,10,10);
    box(g,wine,-3,-3,6,6);box(g,light,-1,-1,2,2);g.restore();
  }
  g.restore();
  if(!small)for(var i=-1;i<=1;i++)box(g,gold,i*14-1,h,3,2);
}
// 바닥의 먼지가 일기 전에 빗자루 끝이 먼저 상 아래로 들어간다.
function flip(g,a,t,q,small){
  var big=a.big,z=(big?1.14:.94)*out(q*1.32),u=sat(t/(big?.93:.81));
  if(!z||u===1)return;
  var fade=ramp((u-.66)/.34),lift=4*u*(1-u),s=big?1:-1;
  var x=24+(big?31:29)*u,y=11-(big?41:34)*lift+u*9+8*(1-q);
  var angle=-.12*q+s*(big?4.82:1.73)*u;
  if(!small&&t>0&&u<.58){
    stroke(g,10,14,x+11,y+5,-13,7*(1-u/.58),big?red:amber,light);
    stroke(g,40,19,x+22,y+8,19,5*(1-u/.58),wood,gold);
  }
  place(g,x,y,angle,z*(1-.52*fade));
  g.globalAlpha*=1-fade;
  table(g,big,u,small);g.restore();
  for(var i=0;i<3;i++){
    var f=sat(t/(.86+i*.106)),hop=4*f*(1-f),away=1-ramp((f-.7)/.3);
    if(!away)continue;
    var dx=(i-1)*14*z,dy=i===1?1:-7;
    var tx=24+dx+(i===0?-59:i===1?-24:36)*f,ty=11+8*(1-q)+dy-(i===1?57:40)*hop+11*f;
    if(!small&&f>0&&f<.34)stroke(g,24+dx,11+dy,tx,ty,(i-1)*10,3*(1-f/.34),gold,light);
    place(g,tx,ty,(i===1?-1:1)*6*f-.15*q,(i===1?.7:.78)*z*(1+.39*hop)*away);
    dish(g,i);g.restore();
  }
}
// 숟가락 부딪히는 짧은 충격과 바깥으로 갈라지는 고함을 한쪽씩 마주 보게 그린다.
function crash(g,t,small){
  var q=out(t/.31),fade=ramp((t-.27)/.55),k=1-fade;if(k<=0)return;
  place(g,0,5,0,1.1*(.56+.49*q+.09*fade));
  g.globalAlpha*=k;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[3,-6,14,-20,17,-15,41,-35,35,-20,63,-24,44,-10,64,-4,44,0,50,8,31,6,41,18,14,6]);
    poly(g,wine,[4,-5,14,-17,16,-12,38,-30,32,-17,57,-22,41,-9,60,-4,41,-1,47,7,28,5,36,14,15,5]);
    poly(g,red,[6,-4,17,-12,31,-21,24,-10,48,-17,33,-7,49,-4,34,-2,41,4,25,3,30,10,15,4]);
    poly(g,gold,[7,-2,23,-13,19,-5,40,-12,26,-3,37,1,21,1,24,6,12,3]);
    poly(g,rice,[0,-2,13,-6,11,-2,31,-6,17,1,22,4,5,2]);
    if(!small){
      stroke(g,-1,1,64+6*q,4,18,8*k,wine,light);
      spark(g,42+23*q,-17-13*q,.77*k,light);
    }
    g.restore();
  }
  g.restore();
}
// 소리가 위로 갈라진 자리에서 바깥쪽으로 한 번 더 번진다. 위아래를 열어 수와 적이 보이게 한다.
function yell(g,t,small){
  var q=out(t/.53),fade=1-ramp((t-.28)/.62);if(t<0||!fade)return;
  place(g,0,-2,0,.38+.75*q);g.globalAlpha*=fade;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(-16*(1-q),0);
    poly(g,ink,[5,-31,24,-47,25,-36,51,-45,49,-31,72,-31,64,-16,82,-7,65,1,73,18,51,14,45,30,22,19,43,22,47,8,62,12,55,-2,68,-7,54,-13,60,-25,40,-24,43,-35,20,-29,20,-38]);
    poly(g,wine,[6,-31,23,-44,24,-35,50,-43,48,-30,70,-30,63,-15,79,-7,64,1,71,17,50,13,45,29,25,20,44,23,48,9,64,13,57,-2,70,-7,55,-14,62,-26,41,-25,44,-36,21,-30,21,-39]);
    poly(g,red,[10,-34,22,-42,23,-34,49,-42,47,-29,68,-29,61,-15,77,-7,62,0,69,16,49,12,45,27,30,21,44,24,48,10,65,14,58,-2,72,-7,57,-14,63,-27,43,-26,45,-38,22,-31,21,-40]);
    poly(g,light,[12,-35,22,-42,22,-34,48,-42,46,-29,68,-29,61,-15,77,-7,62,0,69,16,49,12,45,27,44,24,48,11,66,14,60,-1,74,-7,59,-14,65,-28,44,-27,46,-40,22,-32,21,-40]);
    if(!small){
      poly(g,rice,[15,-27,32,-35,30,-27,27,-29]);
      poly(g,rice,[45,-20,54,-22,51,-14,50,-19]);
      poly(g,light,[22,24,40,29,33,34]);
      spark(g,57,-33,1.11*fade,light);
    }
    g.restore();
  }
  g.restore();
}
// 기본기는 나무 밥상의 무게가 땅으로 실린다. 양쪽에 밀려나온 먼지의 끝만 둥글게 말린다.
function thump(g,t,small){
  var q=out(t/.31),fade=1-ramp((t-.24)/.45);if(!fade)return;
  place(g,0,4,0,.51+.56*q);g.globalAlpha*=fade;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,wood,[0,2,10,-22,14,-12,35,-25,29,-13,53,-17,38,-5,61,3,38,7,50,17,12,6]);
    poly(g,amber,[0,2,10,-18,13,-9,31,-21,25,-10,48,-15,34,-4,55,3,34,6,42,12,12,5]);
    poly(g,light,[0,2,16,-11,13,-4,40,-12,22,-3,42,3,7,4]);
    stroke(g,0,-1,63,5,20,11*fade,wood,gold);
    place(g,32+20*q,6-9*q,.23*q,.46+.54*q);
    poly(g,wood,[-29,5,-15,1,-12,-8,-6,-8,-6,-16,4,-19,12,-14,12,-8,17,-8,18,1,12,7,3,8,-3,6,-10,9]);
    poly(g,amber,[-25,5,-14,2,-11,-7,-4,-7,-4,-15,4,-17,11,-13,11,-6,16,-6,16,1,11,6,3,7,-4,4,-11,8]);
    poly(g,light,[-20,4,-8,1,-10,-6,-2,-6,-2,-14,3,-16,10,-12,7,-6,2,-5,1,-9,6,-9,2,-12,-1,-7,4,-3,13,-5,15,-1,10,3,4,4,-2,1,-8,6]);
    if(!small){box(g,rice,0,-15,6,3);box(g,light,13,-17,5,5);box(g,gold,19,-10,3,3);}
    g.restore();g.restore();
  }
  g.restore();
}
function floor(g,a,b,t,v,small){
  var k=out(t/.23),left=1-ramp((t-.44)/.73);
  if(left<=0)return;
  g.save();g.globalAlpha*=left;
  for(var i=0;i<a.push.length;i++){
    var h=a.push[i],w=v.vu[h.id];if(!w||w.u.veil||w.gone)continue;
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,4,8,wood,amber);
    if(!small)stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,-4,5,ink,light);
  }
  if(b.hits.length){
    place(g,a.x,a.y,0,1);
    if(a.big){crash(g,t,small);yell(g,t-.055,small);}
    else thump(g,t,small);
    if(!small)for(i=0;i<12;i++){
      var phi=pi*i/6,d=16+out(t/.6)*(23+7*(i%3));
      place(g,d*cos(phi),5+.51*d*sin(phi),phi,1);
      poly(g,wood,[-21,1,-9,-3,-8,-1,8,-4,-10,3,-12,0]);
      box(g,gold,-13,-1,7,1);g.restore();
    }
    g.restore();
  }
  g.restore();
}
function hit(g,b,t,v,n,end){
  var k=1-ramp(t/(end?.28:.16));if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];
    if(!w||w.u.veil||w.gone||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+8,(i+n)*1.93,k);
    if(end)spark(g,0,0,.97,gold);
    else{
      stroke(g,-10,4,10,-4,3,4,n%2?red:amber,rice);
      box(g,light,5,-5,3,3);
    }
    g.restore();
  }
}
X.kind('trayturn',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var d=b?v.gclk-b.at:0,t=still?.1:v.gclk-a.at;
  if(!p.L){
    if(!small&&!still&&t<a.shadow.dur){
      g.save();
      D.trayShadow(g,a.shadow,t/a.shadow.dur,v,a.x,a.y-10);
      g.restore();
    }
    if(!still&&a.end)floor(g,a,b,d,v,small);
    return;
  }
  if(still&&a.end&&d>.28)return;
  if(!still&&b)hit(g,b,d,v,n,a.end);
  var x=a.end?a.x:w.x*16+8+(w.skp?w.skp.ox:0),y=a.end?a.y:w.y*16+8+(w.skp?w.skp.oy:0);
  place(g,x,y,0,1);g.scale(a.s,1);
  if(still){
    place(g,2,-1,-.86,.66);broom(g,a.big,0,true);g.restore();
    flip(g,a,0,.7,true);
  }else{
    var B=a.beats,last=B[B.length-1];
    if(!a.end)sweep(g,a,t,small);
    flip(g,a,a.end?d:0,a.end?1:ramp((t-last+.26)/.24),small);
  }
  g.restore();
}});
// 각성한 밥상에서 쏟아진 밥알은 먼저, 고함에 끌려간 볏짚은 늦게 발치로 돌아온다.
M.solo.gildong={floor:0,delay:.04,span:1.03,
  scene:function(g,p){
    var a=p.tray,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.veil||w.u.dead||w.gone)return;
    place(g,p.x,p.y,0,1);g.scale(a.s,1);
    stroke(g,-20,3,19,3,10,5,wood,light);
    if(a.big)spark(g,-12,-6+3*sin(p.t*24),.58,mint);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.tray;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var i;
    for(i=0;i<14;i++){
      var q=sat(t/(.58+i%4*.1));if(q>=1)continue;
      var x=a.x+a.s*(18+q*(i*9%111-64)),y=a.y+7-4*q*(1-q)*(18+9*(i%5))+15*q;
      place(g,x,y,q*15,1-q*q);box(g,i%4?rice:leaf,-2,-1,4,2);g.restore();
    }
    for(i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]],r=w&&M.worn(v,w,'snare');if(!r||r.a!==a)continue;
      var k=sat((t-.04*(i%4))/.72);if(k<=0||k>=1)continue;
      var tx=w.x*16+8,ty=w.y*16+13;
      place(g,tx+17*(1-k)*cos(11*k),ty-25*sin(k*pi),k*7,1-k*k);
      box(g,amber,-4,-2,9,4);box(g,light,-4,-1,7,2);box(g,mint,0,-3,3,6);g.restore();
    }
  }
};
function movement(w,v,step){
  var still=v.calmN;
  return {walk:still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    atk:still||!w.lunge?0:sin(pi*sat(w.lunge.t)),hit:still||!w.hit?0:sin(pi*sat(w.hit.t))};
}
// 빗자루에서 풀려나온 짚이 발목에 감긴다. 뒷발을 떼면 매듭과 끈이 함께 들린다.
function bind(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),t=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.atk,-1.1-.65*m.hit,.13*m.walk+.26*m.hit,.83+.17*t);
  var x=-4-3*m.atk,y=-1.8*m.walk;
  stroke(g,x,y,6,1,5,4,wood,gold);
  stroke(g,x,y+1,6,-1,-2,3,red,light);
  place(g,x,y,.3*m.walk-.54*m.atk+.85*m.hit,.7);
  poly(g,ink,[-1,-2,-7,-5,-6,0,-9,3,-2,3,2,1]);
  poly(g,gold,[-1,-1,-5,-3,-4,0,-7,2,-2,2,1,0]);
  box(g,blue,-2,-3,5,6);box(g,mint,-1,-2,3,4);g.restore();g.restore();
}
// 풀린 짚이 남아 있는 동안만 손에 쥔다. 평타는 실제로 내지르는 방향을 따른다.
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var m=movement(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  var tilt=-1.19+.23*m.walk-.44*m.hit,dir=w.lunge;
  if(m.atk)tilt+=m.atk*(Math.atan2(dir.dy,dir.dx*(w.u.face<0?-1:1))+.97);
  place(g,h.x,h.y+.43*m.walk,h.angle+tilt,h.z*(.32+.084*m.atk));
  if(!M.compact(v)&&m.atk)stroke(g,27,-35,48,4,-18,12*m.atk,red,light);
  broom(g,true,.35*m.hit-.26*m.atk-.14*m.walk,true);g.restore();
}
})(DS);
