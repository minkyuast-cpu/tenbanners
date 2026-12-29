// 골짜기를 건너는 함성과 마지막에 눈을 털어 내는 나무 봉. 깎이거나 찬 게이지만 짧게 흩어진다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#10132b',night='#203654',rock='#456385',slate='#7299bf',frost='#afd9f3',snow='#f6fffb',
    pine='#0d595d',jade='#22bdb3',ice='#84fff1',bark='#532534',wood='#a4472a',grain='#f08837',
    gold='#ffd45e',cream='#fff2ad',red='#e53221';
function read(c,ev,i){
  var a=c.ridge,e=ev[i],v=c.V,b=M.readVolley(c,ev,i);
  if(!b)return;
  // 여진은 처음 세운 봉우리 아래에 남는다. 각성하면 두 번째 함성도 봉도 옮겨 간 칸을 따른다.
  if(a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.x=a.x;b.y=a.y;b.n=a.taps.length;
  if(b.main&&!e.last)a.roar=b;
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='gauge'||h.by!==a.id||!h.v)continue;
      var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      var gain=h.v>0;
      if(gain?(!a.big||w.u.side!==c.u.side):(w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0))continue;
      a.chips.push({id:h.id,x:w.x*16+8,y:w.y*16+7,v:h.v});
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!b.main){c.sfx('hf_wood').shake(.09);return;}
  if(e.last)c.boom('quakeHit').shake(a.big?.5:.34).stop(a.big?.089:.061);
  else c.boom('slam').shake(.18).stop(.022);
  if(v.calmN)return;
  c.light(a.x/16-.5,a.y/16-.375,e.last?52:34,e.last?gold:ice,.65,.34);
  if(e.last&&!M.compactCast(v))c.flash(cream,a.big?.092:.065);
  if(v.skLast[a.id]===c&&e.from&&a.x===e.from[0]*16+8&&a.y===e.from[1]*16+6)
    M.windup(c,e.last?'sink':'back',e.last?.24:.17,e.last?5:3);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mbaku',big),{own:1,guest:'mbaku',tier:big?5:4,cancel:M.cancelCast,
    motion:big?'두 번 외치고 큰 봉을 찍어 눈사태 일으키기':'눈 덮인 산을 울리고 나무 봉 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.65).castPose(ice).sfx('shout');
      var a=M.bindVolley(c,'ridge',big,read);a.s=c.u.face<0?-1:1;a.chips=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',c.S.beats[0],big?5:4);
      if(!c.calm)c.fx('ridgecall',{L:0,a:a,dur:c.e.dur+1.26});
      c.fx('ridgecall',{L:1,a:a,dur:c.e.dur+.92});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function room(v,a){
  var x=a.x-v.cam.x;
  return Math.max(.58,Math.min(1,x/84,(v.W/v.k-x)/84,(a.y-v.cam.y)/66));
}
// 세 봉우리의 그늘은 같은 쪽에 진다. 산울림이 오면 눈이 밀려 속의 바위가 드러난다.
function peak(g,x,y,h,width,slip,small){
  place(g,x,y,0,1);g.scale(width/38,h/66);
  poly(g,ink,[-40,1,-30,-20,-24,-22,-16,-45,-10,-48,-4,-63,0,-67,9,-54,12,-43,20,-36,28,-16,40,1]);
  poly(g,night,[-37,-1,-29,-18,-22,-20,-13,-46,1,-63,10,-41,18,-34,26,-15,36,-1]);
  poly(g,rock,[-37,-1,-29,-18,-22,-20,-13,-46,0,-61,-7,-25,-3,-27,-17,-1]);
  poly(g,slate,[-37,-1,-29,-18,-22,-20,-14,-43,-16,-18,-23,-14]);
  poly(g,rock,[5,-48,15,-33,14,-25,29,-6,13,-13,8,-28,4,-22]);
  poly(g,frost,[-23,-18,-15,-42,-13,-35,-17,-21,-16,-24,-17,-16]);
  poly(g,slate,[-11,-2,1,-38,7,-24,3,-26,4,-15,0,-21]);
  poly(g,ice,[1,-38,5,-27,0,-31,-5,-18]);
  if(!small){
    poly(g,frost,[13,-39,20,-31,25,-14,18,-26,16,-24]);
    poly(g,night,[-24,-4,-11,-25,-17,-5,-13,-10,-15,0]);
  }
  place(g,0,-64,0,1);g.scale(1,1-.29*slip);
  poly(g,frost,[-23,48,-14,21,-9,17,-4,3,0,-1,8,10,11,21,17,29,21,40,10,32,8,38,1,26,-5,42,-10,32]);
  poly(g,snow,[-20,41,-14,21,-9,17,-4,3,0,-1,8,10,11,24,16,31,8,27,4,18,-3,29,-4,22,-10,30,-10,25]);
  poly(g,ice,[0,0,8,10,11,23,6,15]);
  g.restore();g.restore();
}
function fir(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,ink,[0,-22,5,-13,3,-13,8,-5,6,-5,10,1,-9,1,-6,-5,-8,-5,-3,-13,-5,-13]);
  poly(g,pine,[0,-19,6,-7,2,-9,7,-1,-5,-1,-1,-4,-6,-4]);
  poly(g,snow,[0,-20,5,-12,1,-14,1,-12,-5,-11]);
  poly(g,frost,[-8,-4,-4,-10,-3,-7,3,-6,-1,-4]);g.restore();
}
function hills(g,t,a,age,z,small){
  var b=a.taps[a.taps.length-1],fall=a.end?ramp((age-.2)/.61):0;
  if(fall>=1)return;
  var high=a.big?1:.86,wave=b?sin(pi*sat(age/.19)):0,slip=b?.16*b.n:0;
  place(g,a.x,a.y+6,0,z);g.globalAlpha*=1-fall;
  var rise=.23+.77*out(t/(a.big?.21:.33));
  oval(g,0,-1,72*rise,11,night);oval(g,0,0,69*rise,9,frost);
  for(var s=-1;s<=1;s+=2){
    var up=rise*(1-fall);
    peak(g,s*36,-3,(s<0?52:46)*up*high-2*wave,36,slip,small);
    if(!small){
      fir(g,s*57,-1,up*(.78+.26*high));
      fir(g,s*66,0,up*.61);
    }
  }
  peak(g,-4*a.s,-2,(68*high-3*wave)*rise*(1-fall),46,slip,small);
  if(!small)for(var i=0;i<10;i++){
    var u=(t*1.35+.33*i)%1;
    box(g,i%3?frost:snow,-57+13*i+4*sin(i+u*6),-40*rise*(1-u),i%3?2:3,2);
  }
  g.restore();
}
// 오래 쓴 나무 봉에 구리 테 두 겹과 땋은 매듭. 구리판 안쪽의 얼음이 박자마다 한 조각씩 깨진다.
function pole(g,big,n,sway,small){
  poly(g,ink,[-4,21,-4,-25,5,-26,4,19,2,23,-3,23]);
  box(g,wood,-2.5,-24,5,45);box(g,grain,-2.5,-24,1.7,44);
  box(g,bark,-2,-4,5,15);
  for(var i=0;i<4;i++)poly(g,i%2?gold:grain,[-3,-3+i*3,3,-5+i*3,3,-3+i*3,-3,-1+i*3]);
  box(g,ink,-5,16,10,6);box(g,gold,-4,17,8,3);box(g,cream,-4,17,4,2);
  for(var s=-1;s<=1;s+=2){
    place(g,0,-10,s*.32+sway,1);g.scale(s,1);
    stroke(g,0,0,21,12+7*sway,11,7,red,gold);
    if(!small)stroke(g,2,1,25,15+9*sway,9,3,bark,grain);
    g.restore();
  }
  poly(g,ink,[-6,-8,-8,-16,-11,-20,-13,-41,-8,-46,9,-46,13,-42,11,-20,8,-17,6,-8]);
  poly(g,bark,[-5,-10,-11,-39,-7,-44,8,-44,11,-40,9,-19,5,-10]);
  poly(g,wood,[-5,-10,-11,-39,-7,-44,5,-44,4,-29,6,-30,4,-16,1,-11]);
  poly(g,grain,[-6,-18,-10,-40,0,-44,-4,-26,-2,-28,-4,-16]);
  poly(g,cream,[-8,-38,-6,-39,-6,-26]);
  if(!small){
    poly(g,bark,[1,-40,3,-31,0,-34,1,-27,-1,-23,-2,-31]);
    box(g,grain,7,-36,1,9);
  }
  for(i=0;i<2;i++){
    var w=i?11:14,y=i?-23:-43;
    box(g,ink,-w,y,2*w,7);box(g,wood,-w+1,y+1,2*w-2,5);
    box(g,gold,-w+2,y+1,w*1.53,4);box(g,cream,-w+2,y+1,w*.75,2);
    if(!small)for(s=-1;s<=1;s+=2)box(g,ink,6*s-1,y+2,2,2);
  }
  if(big){
    poly(g,ink,[-7,-30,0,-39,8,-31,0,-19]);
    poly(g,pine,[-5,-30,0,-37,6,-31,0,-22]);
    poly(g,n>=4?gold:jade,[-5,-30,0,-37,1,-30,0,-22]);
    poly(g,snow,[-5,-30,0,-37,-1,-30]);
    for(s=-1;s<=1;s+=2){
      place(g,s*10,-33,0,1);g.scale(s,1);
      poly(g,ink,[0,-3,7,-6,4,7,0,11]);
      poly(g,n>=4?gold:ice,[1,-2,5,-4,3,6,1,8]);g.restore();
    }
  }
  box(g,gold,-6,-14,12,3);
  if(n<(big?5:2)){
    poly(g,frost,[-13,-40,-11,-46,-3,-49,10,-46,13,-41,6,-42,3,-37,1,-42,-4,-41,-8,-34,-8,-41]);
    poly(g,snow,[-13,-40,-11,-46,-3,-49,10,-46,11,-43,2,-45,-4,-43,-8,-39,-9,-42]);
  }
}
// 끝 박자 전까진 봉 끝이 땅에 닿지 않는다. 내려오며 휜 천이 봉보다 늦게 떨어진다.
function swing(g,a,t,age,z,small,still){
  var n=a.taps.length,big=a.big,last=a.end,k=big?4:1,start=a.times[k-1];
  var down=last?1:n<k?0:ramp((t-start)/(a.times[k]-start)),q=ramp((down-.23)/.77);
  var grab=sin(pi*down),rattle=last||!n?0:sin(pi*sat(age/.13)),recoil=last?sin(pi*sat(age/.39)):0;
  var away=last?ramp((age-.26)/.36):0;if(away===1)return;
  var size=big?1.15:1.02;
  var x=26-13*q+4*rattle+5*away,y=-4-6*grab+q*(12-40*size)-7*recoil+16*away;
  var ang=.24+.18*sin(9*t)+.15*rattle-.35*grab;
  ang=ang*(1-q)+2.59*q-.23*recoil+.29*away;
  if(still){x=27;y=-6;ang=.18;size=.82;n=0;}
  place(g,a.x,a.y,0,z);g.scale(a.s,1);g.globalAlpha*=1-away;
  if(!small&&q>.08){
    var d=last?1-sat(age/.27):sin(pi*q);
    stroke(g,22,-50,x+42,y+22,-43,16*d,wood,gold);
    stroke(g,31,-57,x+39,y+26,-38,7*d,jade,snow);
  }
  place(g,x,y,ang,size);pole(g,big,n,still?0:sin(10*t)*.32-.92*grab+recoil,small);g.restore();
  g.restore();
}
// 바깥 고리는 포효, 안쪽 두 줄은 돌아온 산울림이다.
function sound(g,b,t,z,small,last){
  place(g,b.x,b.y-7,0,z);
  for(var j=0;j<(small?1:3);j++){
    var f=(t-.051*j)/(last?.48:b.main?.37:.18);
    if(f<0||f>=1)continue;
    var r=12+out(f)*(last?73:b.main?61:39),h=.46*r;
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,0,1);g.scale(s,1);
      var col=last?gold:b.group?ice:snow,w=(last?9:7)*(1-f);
      stroke(g,0,-h,r,0,-h*.89,w,j?rock:pine,col);
      stroke(g,r,0,0,h,-h*.89,w,j?rock:pine,col);
      g.restore();
    }
  }
  g.restore();
}
// 눈덩이는 떨어질 때 윗면을 보이고 터진 뒤에는 푸른 밑면이 보인다.
function clod(g,dark){
  poly(g,night,[-8,-2,-4,-7,4,-8,8,-3,7,4,3,7,-5,6,-9,3]);
  poly(g,dark?rock:slate,[-7,-2,-4,-6,4,-7,7,-3,6,4,2,6,-5,5,-8,2]);
  poly(g,dark?slate:frost,[-7,-2,-4,-6,4,-7,6,-4,0,4,-6,1]);
  poly(g,dark?frost:snow,[-7,-2,-4,-6,4,-7,6,-4,2,-3,1,0,-3,-2,-6,1]);
}
// 눈이 날린 방향은 함성이 나온 봉우리에서 실제 맞은 자리까지. 밀린 뒤의 발밑에는 따로 이랑이 난다.
function slide(g,b,h,t,small,last){
  var n=small?2:last?6:4;
  var x=b.x+(h.x<b.x?-34:34),y=b.y-(b.group?56:43);
  for(var i=0;i<n;i++){
    var u=sat((t-.055*i)/.72);if(u<=0||u>=1)continue;
    var q=out(u*1.85),f=sat((u-.52)/.48),s=i%2?1:-1;
    var xx=x+(h.x-x)*q+(5+i)*s*q*(1+f);
    var yy=y+(h.y-y+6)*q-10*sin(pi*q)-12*sin(pi*f);
    place(g,xx,yy,s*(.43*i+3*u),(last?.86:.53)*(1-f*f));
    clod(g,f>.32);g.restore();
  }
}
function furrow(g,d,t,big){
  var x=Math.hypot(d.dx,d.dy)*out(t/.19);if(!x||t>=1.05)return;
  place(g,d.x,d.y,Math.atan2(d.dy,d.dx),1);g.globalAlpha*=1-ramp((t-.51)/.54);
  poly(g,night,[0,-4,x*.46,-3,x,-7,x,6,x*.61,3,1,2]);
  poly(g,big?jade:slate,[0,-2,x*.55,-1,x,-5,x,4,x*.7,1,1,1]);
  stroke(g,0,-1,x,-6,-1,4,frost,snow);
  stroke(g,0,1,x,6,1,4,frost,snow);
  g.restore();
}
function strike(g,h,b,u,last){
  var c=last?gold:b.main?ice:frost;
  place(g,h.x,h.y,Math.atan2(h.y-b.y,h.x-b.x),(1-u*u)*(last?1:.61));
  poly(g,ink,[-10,0,-1,-3,0,-13,4,-4,19,-7,10,-1,22,2,3,4,-2,13,-2,4]);
  poly(g,c,[-8,0,0,-2,1,-10,3,-2,15,-5,6,0,18,1,2,2,-1,10,-1,2]);
  poly(g,snow,[-6,0,2,-2,11,0,3,1,0,6,-1,2]);g.restore();
}
// 게이지가 줄면 눈 조각이 떨어지고, 찬 만큼만 금빛 나뭇잎이 뜬다. 한 조각보다 작게 남은 양도 표시한다.
function chips(g,h,t){
  var gain=h.v>0,n=Math.ceil(Math.abs(h.v)/10);
  for(var i=0;i<n;i++){
    var u=sat((t-.04*i)/.58);if(!u||u===1)continue;
    var x=h.x+(i-(n-1)/2)*(3+6*u),y=h.y+(gain?-23*u:17*u)-11*sin(u*pi);
    place(g,x,y,(i%2?1:-1)*(.3+u*2),(.42+.58*sat(Math.abs(h.v)/10-i))*sin(pi*u));
    poly(g,ink,[0,-7,4,-1,0,7,-4,2]);
    poly(g,gain?gold:ice,[0,-5,3,-1,0,5,-3,2]);
    poly(g,snow,[0,-5,-3,2,0,0]);g.restore();
  }
}
function split(g,b,t,z,big,small){
  if(t>=1.14||!b.hits.length)return;
  place(g,b.x,b.y+8,0,z);g.scale(1,.54);g.globalAlpha*=1-ramp((t-.56)/.58);
  var f=out(t/.27),n=small?6:11;
  oval(g,0,0,36*f,34*f,night);oval(g,0,0,31*f,29*f,big?jade:slate);
  oval(g,0,0,27*f,24*f,ink);
  for(var i=0;i<n;i++){
    place(g,0,0,(i+.23)*2*pi/n,f*(.76+.38*X.hs(i,3)));
    poly(g,ink,[0,-3,21,-7,37,0,44,-4,62,4,44,1,36,6,22,0,0,5]);
    poly(g,big?ice:frost,[0,-1,20,-4,33,0,43,-1,57,3,43,0,32,3,21,-1]);
    if(!small)poly(g,gold,[8,1,23,-2,34,2,24,1]);
    g.restore();
  }
  g.restore();
}
X.kind('ridgecall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:0,z=room(v,a);
  if(v.calmN){
    if(p.L&&(!a.end||age<.25))swing(g,a,0,0,z,true,true);
    return;
  }
  var base=n?a.times[n-1]:0,t=a.end?base:base+Math.min(b?age:v.gclk-a.at,(a.times[n]-base)*.97);
  var small=M.compactCast(v),i,h;
  if(!p.L){
    hills(g,t,a,age,z,small);
    if(!b)return;
    if(a.end){
      split(g,b,age,z,a.big,small);
      for(i=0;i<b.push.length;i++)furrow(g,b.push[i],age,a.big);
    }
    if(b.hits.length){
      sound(g,b,age,z,small,a.end);
      var q=age/(a.end?.63:b.main?.38:.19);
      if(q<1)for(i=0;i<b.hits.length;i++)slide(g,b,b.hits[i],q,small,a.end);
    }
    return;
  }
  swing(g,a,t,age,z,small,false);
  if(!b)return;
  var u=age/(a.end?.29:b.main?.2:.13);
  if(u<1){
    for(i=0;i<b.hits.length;i++)strike(g,b.hits[i],b,u,a.end);
    for(i=0;i<b.blocks.length;i++){
      h=b.blocks[i];stroke(g,h.x-8,h.y-5,h.x+8,h.y-5,11,6*(1-u),pine,ice);
    }
  }
  if(a.end&&age<.8)for(i=0;i<a.chips.length;i++)chips(g,a.chips[i],age);
}});
// 깨진 돌이 옆으로 밀리면서 양쪽에 눈 둑이 선다. 눈을 처음 쏟은 산과 같은 비탈이다.
M.solo.mbaku={floor:1,delay:.04,span:1.01,
  scene:function(g,p){
    var a=p.ridge,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.end||a.cut)return;
    var r=15+3*a.taps.length;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*7,a.y+8,a.x+s*r,a.y+4,6*s,4,slate,snow);
  },
  draw:function(g,p,t,v){
    var a=p.ridge;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var z=room(v,a);
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y+6,0,z);g.scale(s,1);
      for(var i=0;i<5;i++){
        var q=sat((t-.062*i)/.74),k=out(q*3)*(1-ramp((q-.42)/.58));
        if(!k)continue;
        var x=(15+i*13)*out(q*3),y=8-i*4;
        place(g,x,y,.3,k);
        peak(g,0,0,17+i*5,11+i,.24,true);
        place(g,3,-21-i*4-17*sin(pi*q),q*4,.86);clod(g,q>.42);g.restore();
        g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
