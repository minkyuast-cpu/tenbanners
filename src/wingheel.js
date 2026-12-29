// 날개 달린 장화. 기본은 발등으로 올려 차고 각성은 첫발을 디딘 뒤 공중에서 뒤축을 돌려 내리찍는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#201637',plum='#561c62',rose='#cd216a',pink='#ff6bb0',pearl='#ffddec',white='#fffdf1';
var blue='#25459a',aqua='#55eeff',violet='#9544da',gold='#ffae2f',sun='#fff486';
function read(c,ev,i){
  var v=c.V,a=c.wingheel,b=M.readBreach(c,ev,i,buckle,boots);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var h=b.hits[0];
  // 몸을 틀 자리는 제일 멀리서 실제로 맞은 적. 그 자리가 비면 다음 타에서 다시 찾는다.
  for(var j=1;j<b.hits.length;j++){
    var r=b.hits[j];if(r.j>h.j)h=r;
  }
  b.reach=(h.j+1)*16;
  var x=(h.x-8)/16,y=(h.y-6)/16;
  if(a.end)c.boom('kick').sfx('star').shake(a.big?.44:.3).stop(a.big?.087:.064);
  else c.boom('charge').shake(.2).stop(.035);
  if(v.calmN)return;
  if(!a.end)M.windup(c,'hop',a.times[1]-a.times[0],8);
  else c.lunge(a.dx,a.dy);
  c.light(x,y,a.end?44:29,a.big?aqua:pink,.72,.38);
  if(M.compactCast(v))return;
  if(a.end)c.flash(pearl,a.big?.09:.07);
  if(a.end&&a.big)c.wash(violet,.09,.72);
  c.spray(x,y,[pink,aqua,white,sun],a.end?a.big?19:13:8,a.angle+(a.big?.7:-.9),1.2,
    {spd:126,up:32,life:.56,grav:120,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('endorsi',big),{guest:'endorsi',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'첫발을 딛고 돌아 뒤축으로 내려찍기':'날개 달린 장화로 올려 차기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.57).castPose(pink).sfx('magic');
      var a=M.bindBreach(c,'wingheel',big,read);
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],3);
      if(!c.calm)c.fx('wingheel',{a:a,L:0,dur:c.e.dur+1.36});
      c.fx('wingheel',{a:a,dur:c.e.dur+1.01});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.26,-.26,.82,0,.24,.26,0,1,-.24,.26,-.82,0,-.26,-.26]);
  bar(g,white,-.13,-.19,.26,.38);g.restore();
}
// 뒤축의 깃은 바깥쪽부터 접는다. 발을 디딜 때 금속 코는 꺾이지 않고 날개와 발목만 젖혀진다.
function boot(g,big,open,small){
  var c=big?aqua:pink;
  place(g,-9,-3,.16+.6*open,1);
  poly(g,ink,[3,5,-12,4,-19,0,-13,0,-24,-6,-15,-5,-27,-14,-9,-10,3,-3]);
  poly(g,big?blue:rose,[1,4,-12,3,-9,1,-20,-5,-12,-3,-23,-12,-9,-9,1,-2]);
  poly(g,c,[0,1,-11,1,-8,-1,-16,-4,-8,-3,-21,-11,-9,-8,0,-2]);
  poly(g,white,[-3,-3,-16,-9,-7,-7,0,-2]);g.restore();
  place(g,-8,-3,-.37+.28*open,1);
  poly(g,ink,[-6,4,-8,-7,-11,-17,11,-17,7,-8,8,4]);
  poly(g,plum,[-5,3,-6,-7,-9,-16,9,-16,6,-7,6,3]);
  poly(g,rose,[-4,-1,-6,-11,7,-12,3,0]);
  bar(g,gold,-9,-16,18,4);bar(g,sun,-8,-16,12,2);
  if(!small){
    bar(g,pearl,0,-11,6,2);bar(g,pearl,-1,-7,6,2);
    bar(g,ink,-3,-13,6,4);bar(g,c,-2,-13,4,3);
  }
  g.restore();
  poly(g,ink,[-16,-7,-10,-10,0,-6,5,-4,14,-5,20,-1,20,4,15,8,0,8,-5,5,-7,9,-17,9]);
  poly(g,plum,[-14,-6,-10,-9,4,-3,13,-4,18,0,14,6,2,6,-5,2,-10,3,-15,2]);
  poly(g,rose,[-12,-6,-7,-7,3,-2,10,-2,5,3,-5,0,-12,1]);
  poly(g,pearl,[-5,-6,1,-3,7,-2,3,0,-3,-2]);
  poly(g,gold,[-15,2,-4,1,4,4,11,2,10,-3,15,-4,19,0,18,3,14,6,2,6,-5,3,-9,7,-15,7]);
  poly(g,sun,[11,-3,15,-3,18,0,13,1,9,4,3,4,10,2]);
  bar(g,ink,-13,-6,8,7);bar(g,c,-12,-5,6,5);bar(g,white,-11,-5,2,2);
  if(!small)star(g,15,-2,4+2*open,white);
}
// 다리 보호대를 붙잡은 한쪽 못이 떨어졌다. 피격되면 남은 못을 축으로 옆판이 더 벌어진다.
function buckle(g,a,w,v,front,name,pose,step){
  var still=v.calmN,k=still||!step?0:step===1?1:-1;
  var push=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,2+k*.84+1.1*push,-4.6+.45*k-1.3*push,-.26*k+.43*push-.31*hit,.87);
  bar(g,ink,-3,-1,6,3);bar(g,gold,-2,-.4,4,1.6);
  for(var s=-1;s<=1;s+=2){
    place(g,s*.7,0,-s*(.14+hit*.6+(s===1?.24:.04)+push*.35),1);g.scale(s,1);
    poly(g,ink,[-.6,0,3,-.8,3.2,4.8,.2,6,-.6,4.6]);
    poly(g,blue,[.2,.5,2,.2,2.4,4,.3,5]);
    poly(g,a.big?aqua:pink,[0,.3,1.8,2.6,.6,2.5,1.8,4.3,.3,5]);
    bar(g,white,1,.3,1,1);g.restore();
  }
  g.restore();
}
// 뒷발은 땅을 딛고 앞발은 평타 방향으로 발등을 뻗는다. 방어가 돌아오면 두 짝이 함께 사라진다.
function boots(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,l=!still&&w.lunge,p=l?sin(pi*sat(l.t)):0;
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var z=still?1:ramp((v.gclk-a.end.at-.27)/.18);
  if(!z)return;
  for(var s=-1;s<=1;s+=2){
    var kick=s>0?p:0,stride=s*k,angle=.18*stride+.4*hit;
    if(kick)angle+=p*(Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-.52);
    place(g,s*(2.1+k*1.42)+kick*6-hit,-1.4-1.5*Math.max(0,stride)-3.3*kick-.8*hit,angle,z*(.23+kick*.11));
    if(!M.compact(v)&&kick)stroke(g,-24,16,20,2,9,10*kick,rose,pearl);
    // 큰 장화의 금속 코와 뒤축을 남기고 작은 발목에 가려질 금실은 생략한다.
    poly(g,ink,[-14,-15,5,-15,6,-4,17,-4,22,1,17,7,-14,7,-14,-1,-27,-15,-14,-7]);
    poly(g,a.big?aqua:pink,[-22,-12,-11,-3,-11,-12,2,-12,5,1,-11,1]);
    poly(g,gold,[-12,1,10,1,14,-3,19,1,15,5,-12,5]);
    bar(g,white,-9,-11,9,3);bar(g,rose,-10,-6,9,5);g.restore();
  }
}
function visible(v,id){var w=v.vu[id];return w&&!w.gone&&!w.u.veil;}
function contact(g,a,b,t,v){
  var k=1-ramp(t/.29);if(!k)return;
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j];if(!visible(v,h.id))continue;
    place(g,h.x,h.y,a.angle,1);
    star(g,1,0,k*(a.end?13:9),a.end?sun:aqua);g.restore();
  }
  for(j=0;j<b.blocks.length;j++){
    h=b.blocks[j];if(!visible(v,h.id))continue;
    bar(g,aqua,h.x-3,h.y-k*6,2,k*12);bar(g,white,h.x,h.y-k*4,1,k*8);
  }
}
// 각성이면 장화가 뛰어오르며 한 바퀴 돌아 두 번째 충격에 뒤축을 맞춘다.
function vault(g,a,b,t,small){
  var q=sat(t/(a.times[1]-a.times[0])),lift=ramp((q-.21)/.62),vx=out(q/.24);
  var x=4+vx*(b.reach-11)-lift*Math.min(12,b.reach-17),y=5-43*lift+43*ramp((q-.8)/.2);
  stroke(g,0,4,x+9,y+6,-7+62*lift,10*(1-q),blue,aqua);
  if(!small)stroke(g,-6,3,x-5,y,8+53*lift,6*(1-q),rose,pearl);
  place(g,x,y,pi*(-.08-1.93*lift),.76+.2*vx+.19*lift);
  boot(g,true,1-.8*sin(pi*lift),small);g.restore();
}
// 발끝을 따라 감기는 가느다란 꼬리부터 두툼한 앞쪽까지 같은 곡선을 쓴다.
function sweep(g,angle,r,small){
  var c=pink,d=rose;
  place(g,0,0,angle,r/42);
  poly(g,ink,[-42,21,-45,6,-41,-15,-29,-31,-13,-41,5,-44,26,-39,42,-23,48,-8,49,6,44,18,34,28,30,14,31,1,25,-14,14,-23,-3,-28,-21,-25,-32,-16,-40,0]);
  poly(g,d,[-42,14,-43,2,-40,-15,-28,-30,-12,-40,4,-43,25,-38,40,-23,47,-7,47,5,43,17,35,25,32,13,32,0,26,-15,15,-25,-2,-30,-22,-26,-34,-15,-41,0]);
  poly(g,c,[-43,3,-38,-16,-24,-32,-7,-40,9,-40,25,-35,37,-24,45,-7,44,8,37,18,35,1,28,-17,15,-28,-3,-33,-22,-27,-38,-9]);
  poly(g,white,[-39,-12,-24,-33,-7,-41,8,-41,25,-36,38,-24,44,-8,44,2,39,-14,28,-29,14,-35,-1,-37,-16,-34,-28,-26]);
  if(!small){
    stroke(g,-38,-26,18,-44,-14,4,d,c);
    star(g,22,-34,7,white);star(g,-28,-29,3,sun);
  }
  g.restore();
}
// 땅에 닿은 뒤축에서 세 겹의 깃이 벌어진다. 두 번째 깃이 덜 퍼졌을 때 먼저 열린 끝에 빛이 흐른다.
function wings(g,l,t,small){
  var k=out(t/.31),late=ramp((t-.28)/.62),z=1-late;
  if(!z)return;
  place(g,Math.max(2,l-27),5,0,.38+.62*k);g.globalAlpha*=z;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,1,0,72*k,1,12,9*z,plum,pink);
    if(!small)stroke(g,1,0,46*k,19,7,6*z,rose,pearl);
    g.rotate(-.68*(1-k)+.24*late);
    poly(g,ink,[0,0,7,-23,21,-35,42,-43,62,-57,57,-40,49,-31,56,-33,52,-22,42,-14,49,-14,39,-5,22,0]);
    poly(g,violet,[2,-1,8,-22,23,-34,41,-41,60,-54,55,-40,42,-27,53,-31,49,-22,37,-12,45,-13,36,-6,20,-1]);
    poly(g,aqua,[5,-8,13,-24,29,-34,41,-39,59,-52,49,-36,25,-19,49,-28,37,-17,17,-9,37,-11,27,-6,10,-4]);
    poly(g,white,[5,-7,11,-25,24,-34,42,-42,60,-54,46,-40,28,-31,18,-25]);
    poly(g,pearl,[9,-6,20,-16,34,-21,22,-13,14,-8,33,-10,16,-4]);
    if(!small){
      star(g,16+37*k,-22-23*k,7*z,sun);
      stroke(g,17,-38,58,-60,-3,4,blue,aqua);
    }
    g.restore();
  }
  star(g,0,0,17*z,sun);g.restore();
}
function finish(g,a,b,t,small){
  var big=a.big,k=out(t/.25),recede=ramp((t-.31)/.58),l=b.reach;
  var r=39*(.66+.34*k+.18*recede),x=l*.55;
  g.globalAlpha*=1-recede;
  if(big){
    place(g,Math.max(10,l-19)+9*k+14*recede,5+8*k-11*recede,-.06+.26*k,1.16-.43*recede);
    boot(g,true,k,small);g.restore();
  }else{
    var turn=.95-1.45*k-.64*recede;
    if(k<1)stroke(g,0,1,x+r*cos(turn),3+r*sin(turn),28,10*(1-k),rose,pearl);
    place(g,x,3,0,1);g.scale(1,-1);
    sweep(g,-turn,r,small);g.restore();
    place(g,x+r*cos(turn),3+r*sin(turn),turn-.31,.86+.12*k-.4*recede);
    boot(g,false,k,small);g.restore();
  }
}
function path(g,a,b,t,v,small){
  var k=out(t/.21),fade=ramp((t-.35)/.92);
  if(fade>=1)return;
  g.save();g.globalAlpha*=1-fade;
  if(a.land)stroke(g,a.x,a.y+7,a.land.x,a.land.y+7,7,7,ink,gold);
  // 밀기 사건이 와도 끝 칸이 제자리라면 미끄러진 흔적을 만들지 않는다.
  for(var i=0;i<b.push.length;i++){
    var h=b.push[i];if(!visible(v,h.id))continue;
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,3,6,plum,aqua);
  }
  if(b.reach){
    place(g,a.x,a.y+7,a.angle,1);g.scale(1,a.s);
    if(a.big&&a.end)wings(g,b.reach,t,small);
    var l=b.reach+6*k;
    stroke(g,-11,0,l,0,2,8*(1-fade),a.big?blue:rose,a.big?aqua:pink);
    if(!small)for(var s=-1;s<=1;s+=2){
      stroke(g,-6,0,l,0,s*24,6,plum,pearl);
      for(i=0;i<4;i++)star(g,(i+.5)*l/4,s*(7+6*sin(pi*(i+.5)/4)),2+3*(1-k),sun);
    }
    g.restore();
  }
  g.restore();
}
X.kind('wingheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.taps[a.taps.length-1],t=v.gclk-(b?b.at:a.at),small=M.compactCast(v);
  if(!p.L){if(b&&!v.calmN)path(g,a,b,t,v,small);return;}
  if(a.end&&(v.calmN||t>=.89))return;
  if(b&&!v.calmN)contact(g,a,b,t,v);
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  if(!b||v.calmN){
    var q=v.calmN?.5:sat(t/a.times[0]);
    place(g,6+8*q,2,-.54+.38*q,.6);boot(g,a.big,q,small);g.restore();
  }else if(b.reach){
    if(a.end)finish(g,a,b,t,small);
    else vault(g,a,b,t,small);
  }
  g.restore();
}});
M.solo.endorsi={floor:0,delay:.07,span:.89,
  scene:function(g,p){
    var a=p.wingheel,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.veil||w.u.dead||w.gone)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,-8,-6,a.len,1,-14,4,rose,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.wingheel;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.broken.length;i++){
      var id=a.broken[i],w=v.vu[id],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var k=sat((t-.045*i)/.76);if(k===0||k===1)continue;
      var x=w.x*16+8+a.dx*12*k+sin(4*i)*19*k,y=w.y*16+7-48*sin(k*pi)+14*k;
      place(g,x,y,7*k,.94-.7*k);
      bar(g,ink,-4,-5,8,10);bar(g,gold,-3,-4,6,8);bar(g,plum,-1,-2,3,4);
      star(g,-3,-4,4,white);g.restore();
    }
  }
};
})(DS);
