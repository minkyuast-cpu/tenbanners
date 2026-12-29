// 세 겹 쇠테가 따라붙는 가시 몽둥이. 날아간 적의 자국과 아군의 불씨는 끝 박자의 사건만 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#0e091d',night='#27213d',steel='#495477',edge='#879bcb',silver='#e1efff',
    plum='#4c166a',violet='#8c41f1',lilac='#e095ff',ice='#94edff',white='#fffeef',
    bark='#632336',bronze='#be6521',gold='#ffcd41',hot='#fff48d',red='#da201c',fire='#ff6c16',jade='#59ffd3';
function read(c,ev,i){
  var a=c.maul,v=c.V,e=ev[i],b=M.readVolley(c,ev,i);if(!b)return;
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='gauge'||!h.v||h.by!==a.id)continue;
      var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      if(h.v>0?!a.big||w.u.side!==c.u.side:w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
      a.chips.push({id:h.id,x:w.x*16+8,y:w.y*16,v:h.v});
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    c.sfx(b.main?'zap':'hf_heavy').shake(b.main?.17:.08);
    if(b.main&&v.skLast[a.id]===c)M.windup(c,'back',.19,4);
    return;
  }
  c.boom('thunderBig').shake(a.big?.54:.36).stop(a.big?.086:.055);
  if(v.calmN)return;
  if(v.skLast[a.id]===c)M.windup(c,'sink',.27,5);
  var x=a.x/16-.5,y=a.y/16-.375,k=a.big?fire:violet;
  c.light(x,y,a.big?57:45,white,.8,.46);
  c.fx('shock',{x:x,y:y,r0:9,r:a.big?73:57,w:5,c:k,dust:steel,dur:.52});
  if(M.compactCast(v))return;
  c.flash(white,a.big?.108:.072).wash(plum,.09,.7);
  c.fx('crack',{x:x,y:y+.35,r:a.big?43:32,n:a.big?11:8,c:k,dur:2});
  c.burst(x,y,[k,silver,night],a.big?23:16,{spd:108,up:80,grav:210,life:.71,size:3});
  c.at(.11,function(){if(M.visibleCaster(v,a))c.boom('quakeHit');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kaido',big),{own:1,guest:'kaido',tier:big?5:4,cancel:M.cancelCast,
    motion:big?'불붙은 쇠테를 두 차례 돌리고 내려찍기':'쇠몽둥이를 크게 휘둘러 벼락 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.6).castPose(lilac).sfx('zap');
      var a=M.bindVolley(c,'maul',big,read);a.s=c.u.face<0?-1:1;a.chips=[];
      a.force=c.u._wiS===c.e.sk?c.u._wiK:1;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'back',c.S.beats[0],big?6:4);
      if(!c.calm)c.fx('stormmaul',{L:0,a:a,dur:c.e.dur+1.09});
      c.fx('stormmaul',{L:1,a:a,dur:c.e.dur+.85});
    }
  });
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 구리 못은 빛을 받고, 끝의 강철 쐐기는 쇠테가 닫힐 때 튀어나온다.
function collar(g,h,k,lit,small){
  g.save();g.scale(1,h);
  for(var s=-1;s<=1;s+=2){
    place(g,0,s*6,0,1);g.scale(1,s*(.61+.55*k));
    poly(g,ink,[-6,1,2,11,6,0]);
    poly(g,edge,[-4,1,2,9,4,1]);
    poly(g,lit?hot:silver,[0,0,2,9,4,1]);g.restore();
  }
  poly(g,ink,[-8,-6,-5,-10,5,-10,8,-7,8,7,5,10,-5,10,-8,7]);
  rect(g,steel,-6,-7,12,14);rect(g,night,-6,2,12,5);
  rect(g,edge,-5,-8,10,4);rect(g,silver,-5,-8,7,1);
  if(!small)rect(g,bronze,-5,7,10,1);
  poly(g,ink,[-6,0,0,-6,6,0,0,6]);
  poly(g,lit?fire:violet,[-4,0,0,-4,4,0,0,4]);
  poly(g,lit?hot:ice,[-2,0,0,-4,4,0,0,1]);
  g.restore();
}
function plume(g,t,k){
  for(var s=-1;s<=1;s+=2){
    var z=6*sin(t*33+s);
    place(g,68,0,0,1);g.scale(1,s*k);
    poly(g,red,[10,1,4,14,-3,22,-3,16,-28,23+z,-22,16,-48,20,-43,14,-65,10,-31,4]);
    poly(g,fire,[10,1,1,15,-4,12,-19,18+z,-16,13,-42,17,-35,13,-53,10,-26,6]);
    poly(g,hot,[7,3,0,12,-4,9,-23,14,-18,11,-36,10]);g.restore();
  }
}
function maul(g,a,t,k,load,small){
  if(a.big)plume(g,t,.58+.54*load);
  rect(g,ink,-9,-4,36,8);rect(g,bark,-8,-2,31,4);
  for(var j=0;j<4;j++)poly(g,j?gold:fire,[j*5-7,-2,j*5-4,-2,j*5-6,2,j*5-9,2]);
  rect(g,ink,-11,-5,5,10);rect(g,gold,-10,-4,3,6);
  poly(g,ink,[12,-7,65,-11,73,-4,73,5,65,11,12,7]);
  poly(g,bronze,[14,-6,64,-10,71,-4,71,5,65,9,14,6]);
  poly(g,gold,[14,-6,64,-10,71,-4,14,-1]);
  rect(g,night,16,-5,52,10);rect(g,a.big?hot:ice,16,-2,53,4);
  for(j=0;j<3;j++){
    place(g,24+16*j+(j-1)*(6*(1-load)-2*k),0,0,1);
    collar(g,.8+j*.21,k,a.big,small);g.restore();
  }
  poly(g,ink,[65,-9,76,-5,81,0,76,5,65,9]);
  poly(g,a.big?fire:violet,[67,-7,75,-4,79,0,75,4,67,7]);
  poly(g,white,[68,-6,75,-3,78,0,68,1]);
}
// 벼락의 검은 심지 곁에 더 밝은 갈래가 붙는다.
function bolt(g,x,y,angle,d,w,lit){
  place(g,x,y,angle,1);g.scale(d/80,w);
  poly(g,lit?fire:violet,[0,-7,34,-13,27,-2,57,-8,48,2,80,0,37,11,41,2,16,10,22,0]);
  poly(g,lit?hot:lilac,[0,-5,31,-11,24,0,53,-6,45,4,80,0,40,9,44,0,19,8,25,-2]);
  poly(g,ink,[0,-2,29,-9,22,3,51,-4,43,6,80,0,42,8,46,-2,21,6,26,-5]);
  poly(g,white,[0,-6,30,-11,18,-6,9,-5]);g.restore();
}
function arc(g,r,an,span,w,c){
  var pts=[];
  for(var i=0;i<=28;i++){
    var q=i<15?i/14:(28-i)/14,b=an-q*span,d=r+(i<15?1:-1)*w*(1-q);
    pts.push(cos(b)*d,sin(b)*d);
  }
  poly(g,c,pts);
}
// 첫 휘두름은 허리 높이. 뒤집어 걷어 올린 뒤 머리 위에서 잠깐 멈추고 수직으로 떨어진다.
function swing(g,a,t,age,k,small,still,v){
  var last=a.end,big=a.big,limit=a.times.length,wind=a.times[limit-2];
  var u=sat(t/a.times[a.pieces-1]),q=big?sat((t-a.times[2])/(wind-a.times[2])):0;
  var load=last?1:sat((t-wind)/(a.times[limit-1]-wind)),fall=ramp((load-.69)/.31);
  var an=-2.06+4.51*ramp(u)-4.51*ramp(q);
  var direction=big&&q>0?-1:1,back=big?-2.06:2.45-pi*2;
  if(load>0)an=back+(-1.97-back)*out(load*1.5)+2.11*fall;
  var hold=last?1-ramp((age-.14)/.4):1;if(!hold)return;
  if(last)an-=.27*sin(pi*sat(age/.32));
  var size=(big?.81:.72)+.24*load+.063*k,tilt=.63+.36*load;
  // 낮은 화면에서는 위로 드는 동안만 궤적을 눕혀 쇠테의 끝을 보인다.
  var y=a.y-6-6*sin(pi*load);
  if(sin(an)<0)tilt=Math.max(.46,Math.min(tilt,(y-v.cam.y-4)/(-(7+88*size)*sin(an))));
  place(g,a.x,y,0,1);g.scale(a.s,tilt);
  if(!still){
    var span=direction*(.48+3.5*sin(pi*(big&&q?q:u)))*(1-load)+2.2*fall;
    var r=69*size;
    g.save();g.globalAlpha*=.77*hold;
    arc(g,r,an,span,14,night);arc(g,r+3,an,span,10,big?red:violet);
    arc(g,r+8,an,span,4,big?gold:lilac);arc(g,r+10,an,span,1.7,white);
    if(!small)arc(g,r-9,an,span*.72,3,big?fire:ice);
    g.restore();
    for(var j=0;j<(small?1:3);j++){
      var b=an-span*(.24+j*.28);
      bolt(g,cos(b)*13,sin(b)*13,b,r-8,.5+k*.35,false);
    }
  }
  g.rotate(an);g.translate(7,0);g.scale(size*hold,size*hold/tilt);
  maul(g,a,t,k,ramp(u*2)*(1-.58*sin(pi*load)),small);
  g.restore();
}
function ground(g,a,n,t,age,k,small){
  var last=a.end,f=last?sat(age/.94):0;if(f>=1)return;
  place(g,a.x,a.y+5,0,1);g.scale(1,.67);g.globalAlpha*=1-ramp((f-.41)/.59);
  for(var j=0;j<8;j++){
    var b=j*pi/4+.2,r=38-7*k+(last?36*out(f*3):0);
    place(g,0,0,b,1);
    if(last)bolt(g,3,0,0,r,1-f,a.big);
    place(g,r,0,last?f*2:.13*sin(t*6),.72+.25*k);
    poly(g,ink,[-10,0,1,-9,9,-5,9,5,1,9]);
    poly(g,j<n?gold:steel,[-8,0,1,-7,7,-4,7,4,1,7]);
    poly(g,j<n?white:lilac,[-8,0,1,-7,7,-4,2,-4]);
    if(!small)poly(g,ink,[-2,0,2,-3,5,0,2,3]);
    g.restore();g.restore();
  }
  g.restore();
  if(!last)return;
  for(j=0;j<last.push.length;j++){
    var h=last.push[j],d=Math.hypot(h.dx,h.dy),l=d*out(age/.27);
    place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);g.globalAlpha*=1-f;
    stroke(g,0,0,l,0,0,9,night,bronze);
    poly(g,white,[l-6,-5,l+2,0,l-6,5,l-3,0]);g.restore();
  }
}
function quake(g,a,t,small){
  var f=sat(t/.78),k=1-ramp(f*2),r=out(f*3.6),num=small?6:12;
  if(f>=1)return;
  place(g,a.x,a.y+6,0,1);
  if(k){
    bolt(g,0,-134,pi*.5,138,2.3*k,false);
    for(var s=-1;s<=1;s+=2)bolt(g,0,-61,pi*.5+s*.81,68,k,a.big);
  }
  for(var i=0;i<num;i++){
    var b=i*2*pi/num+.13,d=(i%2?55:74)*r;
    place(g,d*cos(b),d*.56*sin(b)-sin(pi*f)*(i%2?28:11),b+f*.56,(1-f)*(i%2?1.3:.88));
    poly(g,ink,[-29,0,0,-8,9,-4,6,4,-3,7]);
    poly(g,a.big?fire:violet,[-26,0,0,-6,8,-4,4,3,-3,5]);
    poly(g,i%2?white:gold,[-17,0,0,-4,7,-4,-2,1]);g.restore();
  }
  if(k)oval(g,0,-3,26*k,16*k,white);g.restore();
}
function flashes(g,a,b,k){
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];place(g,h.x,h.y,.47*(a.taps.length%2?1:-1),k*(a.end?1.25:.8));
    poly(g,ink,[-10,-8,-4,-6,0,-16,3,-4,12,-7,6,0,14,3,4,4,1,14,-4,4,-14,6,-7,-1]);
    poly(g,a.big?gold:lilac,[-7,-6,-2,-3,0,-13,2,-2,9,-5,4,1,10,3,3,3,1,12,-2,2,-11,5,-4,0]);
    poly(g,white,[0,-10,2,-1,9,0,1,2,1,9,-1,1,-9,0,-1,-1]);g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];stroke(g,h.x-7,h.y-7,h.x+7,h.y-7,17,6*k,steel,ice);
  }
}
function chips(g,a,t){
  var q=sat(t/.72);if(!q||q>=1)return;
  for(var i=0;i<a.chips.length;i++){
    var h=a.chips[i],rise=h.v>0;
    place(g,h.x,h.y+(rise?-16:18)*q,0,(.51+.5*sat(Math.abs(h.v)/25))*(1-q*q));
    if(!rise)g.scale(1,-1);
    poly(g,ink,[-8,0,0,-7,8,0,8,6,0,2,-8,6]);
    poly(g,rise?jade:fire,[-6,0,0,-5,6,0,6,3,0,0,-6,3]);g.restore();
  }
}
X.kind('stormmaul',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:0,small=M.compactCast(v);
  if(v.calmN){if(p.L&&!a.end)swing(g,a,0,0,0,true,true,v);return;}
  var begin=n?a.times[n-1]:0,t=a.end?begin:begin+Math.min(b?age:v.gclk-a.at,(a.times[n]-begin)*.99);
  var k=b?1-ramp(age/(a.end?.34:b.main?.23:.14)):0;
  if(!p.L){ground(g,a,n,t,age,k,small);return;}
  swing(g,a,t,age,k,small,false,v);
  if(a.end)quake(g,a,age,small);
  if(k)flashes(g,a,b,k);
  if(a.end)chips(g,a,age);
}});
M.solo.kaido={floor:1,delay:.08,span:.97,
  scene:function(g,p){
    var a=p.maul,w=a&&a.source;if(!w||a.cut||w.u.dead||w.gone||w.u.veil||a.end)return;
    for(var s=-1;s<=1;s+=2)bolt(g,a.x+s*6,a.y+7,s<0?pi+.23:-.23,28,.55*a.force,true);
  },
  draw:function(g,p,t,v){
    var a=p.maul;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var j=0;j<8;j++){
      var b=j*pi/4+.2,q=sat((t-j*.033)/.76),d=36+45*out(q);
      place(g,a.x+d*cos(b),a.y+8+d*.61*sin(b)-37*sin(q*pi),b+q*4,.7*(1-q));
      collar(g,1,1-q,q<.54,true);g.restore();
    }
  }
};
})(DS);
