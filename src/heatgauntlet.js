// 칼이 꺾이는 세 고개와 화로의 세 바퀴를 네 번째 박자에 터뜨린다.
// 달아오른 날은 도발이 끝날 때까지, 불통을 싼 등판은 방어가 남아 있을 때까지 붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171329',blue='#314a94',sky='#5599fb',steel='#a6eaff',ice='#f3ffff',
    rust='#8f172a',red='#ee3612',fire='#ff8215',gold='#ffcb38',sun='#fff79c',hot='#ffffed';
function read(c,events,i){
  var v=c.V,a=c.furnace,e=events[i],ids=e.ids||[],tap={at:v.gclk,hits:[]};
  a.taps.push(tap);
  if(e.last)a.end=tap;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids,sabre);
      if(a.big&&h.t==='buff')M.bestow(c,events,i,'def',mantle);
      if(h.t==='leap'&&h.dash)a.land=[h.x,h.y];
    }
    if(h.t!=='hit'&&h.t!=='knock')continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid))
      tap.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(e.t!=='beat')return;
  var b=a.big;
  if(!e.last){
    if(tap.hits.length)c.sfx(b?'fire':'slash').shake(b?.2:.12);
    if(b&&e.i===2)c.sfx('charge');
    return;
  }
  var x=a.tip[0],y=a.tip[1];
  c.boom(b?'fireRoar':'quakeHit').shake(b?.45:.32);
  if(tap.hits.length)c.stop(b?.09:.065);
  if(v.calmN)return;
  c.light(x,y,b?44:36,sun,.81,.45).flash(hot,b?.09:.056)
   .spray(x,y,[fire,sun,gold,steel],b?22:14,a.r,4.7,{spd:125,up:34,life:.62,size:2});
  if(b)c.sfx('soroCut').wash(rust,.08,.52);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('trunks',big),{guest:'trunks',tier:big?5:4,own:1,
    motion:big?'불바퀴를 굴려 터뜨리고 날개를 어깨에 접기':'접은 칼로 꺾어 베고 불씨 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.46).castPose(big?fire:sky).sfx(big?'swoosh':'leap');
      M.windup(c,'back',c.S.beats[0],big?6:3);
      // 돌진의 도착 칸은 막힐 수 있다. 칼과 화로의 길은 처음 겨눈 칸에 고정한다.
      var o=c.e.from||[c.ux,c.uy],tip=c.tiles[c.tiles.length-1]||o,dx=tip[0]-o[0],dy=tip[1]-o[1];
      var a=M.bindCast(c,'furnace',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,tip:tip,
        len:Math.hypot(dx,dy)*16,r:Math.atan2(dy,dx),owner:c.u,taps:[],calls:[],push:[],beats:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('furnaceTrack',{a:a,dur:c.e.dur+1.68});
      c.fx('furnaceEdge',{a:a,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});
// 뒷날을 펼치면 길이가 늘어난다. 화로의 바깥 덮개도 같은 경첩을 쓴다.
function hinge(g,b){
  oval(g,0,0,6,6,ink);oval(g,0,0,4.6,4.6,b?gold:steel);
  oval(g,0,0,3,3,b?rust:blue);oval(g,-.6,-.6,1.7,1.7,hot);
}
function fin(g,b,small){
  poly(g,ink,[-4,-5,11,-10,19,-5,32,-9,24,1,10,6,-3,6,-6,1]);
  poly(g,b?rust:blue,[-4,-3,11,-8,19,-3,29,-7,22,0,10,4,-3,4]);
  poly(g,b?fire:sky,[-3,-3,11,-8,18,-3,11,-3,7,0,-2,2]);
  poly(g,b?gold:steel,[-3,-4,11,-9,19,-4,31,-9,20,-1,11,-5]);
  poly(g,ice,[1,-5,11,-9,17,-5,11,-7]);
  if(!small){
    poly(g,b?sun:ice,[18,-3,31,-9,23,-3]);
    poly(g,ink,[7,2,11,-2,17,0,10,3]);poly(g,hot,[9,1,11,-1,14,0]);
  }
}
function knife(g,b,open,small){
  poly(g,ink,[-14,-3,2,-4,1,4,-13,4,-17,1]);
  poly(g,red,[-13,-1,0,-2,0,2,-14,2]);poly(g,sun,[-13,-2,-10,-2,-10,2,-13,2]);
  place(g,0,0,-1.72+1.72*open,.91);
  place(g,20,-1,2.39*(1-open),.86);
  poly(g,ink,[-3,-4,17,-7,38,-4,24,3,-3,5]);
  poly(g,b?fire:blue,[0,-3,16,-5,35,-4,21,1,1,4]);
  poly(g,b?gold:sky,[0,-3,17,-5,35,-4,19,-1]);
  poly(g,ice,[3,2,17,0,37,-4,23,2,0,4]);g.restore();
  fin(g,b,small);g.restore();hinge(g,b);
}
// 불꼬리는 바퀴 뒤에서 길어졌다가 짧아진다.
function tongue(g,k){
  poly(g,rust,[-3,-7,-21,-11,-16,-6,-44*k,-3,-32*k,0,-53*k,7,-16,4,-19,8,1,6,7,1]);
  poly(g,red,[-3,-6,-16,-9,-12,-4,-40*k,-3,-26*k,0,-48*k,6,-15,2,-16,6,1,5,6,1]);
  poly(g,fire,[-2,-4,-13,-5,-10,-2,-34*k,-3,-20*k,1,-36*k,4,-9,2,4,4]);
  poly(g,sun,[-2,-3,-25*k,-1,-12,1,-25*k,3,2,2]);
}
function wheel(g,t,z,spread,small){
  place(g,0,0,t,z);
  oval(g,0,0,18,18,ink);oval(g,0,0,16,16,rust);oval(g,0,0,13,13,fire);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    place(g,-9,-13-spread,.35,.78);fin(g,true,small);g.restore();
    stroke(g,-9,-6,7,-9,7,5,gold,hot);
  }
  oval(g,0,0,8,8,sun);oval(g,0,0,5,5,hot);
  g.restore();
}
// 불통은 세 번 속도를 바꾸며 나아가고 마지막 박자 전엔 반대로 조여 든다.
function roll(g,a,t,small,still,front){
  var u=ramp(t/a.beats[0]),k=ramp((t-a.beats[0])/(a.beats[2]-a.beats[0]));
  var q=ramp((t-a.beats[2])/(a.beats[3]-a.beats[2])),x=a.len*(.16+.16*u+.57*k-.09*q);
  var z=.35+.53*u+.16*k+.23*sin(pi*q)-.3*q;
  var y=still?-10:-7-13*u+9*k-8*sin(pi*q)+4*q;
  place(g,still?a.len*.59:x,y,0,1);
  if(!front&&!still){
    for(var i=-1;i<=1;i+=2){
      place(g,-3,i*10*z,-.17*i,z);
      tongue(g,.75+.32*k+.2*sin(23*t+i));g.restore();
    }
  }
  if(front){
    if(!still){
      for(i=-1;i<=1;i+=2){
        stroke(g,-17*z,i*9*z,-34*z,i*16*z,i*18,4,fire,sun);
        stroke(g,-19*z,0,-46*z,4*i,i*8,6,red,gold);
      }
    }
    wheel(g,still?.7:t*4+k*3.1+q*5,still?.94:z,still?1:11*(1-u)+5*sin(pi*q),small);
  }
  g.restore();
}
function zig(g,a,t,small,still){
  var n=still?2:Math.min(3,.06+t/a.beats[2]*3),dy=17,dx=a.len/3;
  for(var i=0;i<3;i++){
    var k=sat(n-i),s=i===1?-1:1,x=dx*i,y=dy*s;
    if(!k)break;
    var xx=x+dx*k,yy=y-2*y*k;
    stroke(g,x,y,xx,yy,6*s,10,blue,sky);stroke(g,x,y,xx,yy,6*s,5,steel,ice);
    if(n<=i+1){
      place(g,xx,yy,Math.atan2(-2*y,dx),.59);
      knife(g,false,.5+.5*sin(pi*k),small);g.restore();
    }
  }
  if(t>a.beats[2]&&!still){
    var h=ramp((t-a.beats[2])/(a.beats[3]-a.beats[2]));
    place(g,7+h*(a.len-7),0,0,.86);tongue(g,.97);wheel(g,5*h,.51,0,true);g.restore();
  }
}
X.kind('furnaceTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,b=a.big,still=v.calmN,small=M.compact(v);
  if(d>=1.56)return;
  place(g,a.x,a.y,a.r,1);
  var len=a.len,z=still?1:out((t+.04)/a.beats[2]);
  g.globalAlpha*=1-ramp((d-.56)/1);
  place(g,0,0,0,1);g.scale(z,1);
  poly(g,ink,[0,0,len*.31,-6,len*.63,-3,len,-9,len+12,3,len-8,8,len*.6,4,len*.25,7]);
  g.globalAlpha*=1-ramp((d-.2)/.91);
  stroke(g,2,1,len+8,-3,-4,8,b?red:sky,b?gold:ice);
  stroke(g,1,0,len+6,6,2,5,b?fire:blue,b?sun:steel);
  g.restore();
  if(!a.end&&b)roll(g,a,t,small,still,false);
  if(a.end){
    var u=still?1:out((d+.04)/.3);
    place(g,len*.85,0,0,u*(b?1:.72));
    for(var i=0;i<8;i++){
      g.rotate(pi/4);
      poly(g,ink,[0,-5,12,-5,19,-10,24,-6,39+i,-7,22,-2,19,-5,14,0,6,4]);
      if(d<1){
        g.save();g.globalAlpha*=1-ramp(d);
        poly(g,red,[0,-3,11,-4,19,-8,24,-5,33+i,-6,23,-3,19,-6,10,1]);
        stroke(g,4,0,20,-8,2,3,fire,sun);g.restore();
      }
    }
    g.restore();
  }
  g.restore();
  if(still||!a.end||d>.37)return;
  for(var j=0;j<a.push.length;j++){
    var h=a.push[j],k=out(d/.27);
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,5,7*(1-d/.37),red,gold);
  }
}});
// 불꽃은 중심에서 벌어지고 긴 칼빛은 바퀴가 열려 생긴 틈을 지나간다.
function flare(g,b,d,small,len){
  var q=out((d+.017)/(b?.29:.20)),k=ramp((d-.08)/.44),n=small?7:b?11:9;
  if(d<.58){
    place(g,len*.83,0,k*.38,(b?1.08:.71)*q);g.globalAlpha*=1-ramp((d-.19)/.39);
    for(var i=0;i<n;i++){
      var z=.81+.19*cos(i*2.38);
      place(g,0,0,i*pi*2/n,z);
      g.translate(27*k,0);g.scale(1-.6*k,1.52*(1-.75*k));
      poly(g,rust,[-3,-9,21,-13,19,-7,44,-15,36,-6,66,-4,23,4,28,9,-3,8]);
      poly(g,red,[-2,-8,18,-11,16,-5,40,-13,31,-5,63,-4,21,3,25,8,-2,6]);
      poly(g,fire,[-1,-7,15,-9,13,-3,35,-11,24,-3,56,-4,18,2,21,6,-1,5]);
      poly(g,gold,[-2,-6,21,-6,19,-2,48,-4,13,3,-2,5]);
      poly(g,hot,[-2,-5,35,-3,12,2,-2,5]);g.restore();
    }
    oval(g,0,0,17*(1-k),17*(1-k),hot);g.restore();
  }
  if(b&&d>.065&&d<.49){
    var u=out((d-.065)/.25),x=(len+47)*u,h=1-ramp((d-.21)/.28);
    place(g,-13,7,-.12,1);g.scale(1,h);
    poly(g,ink,[0,0,x*.47,-9,x,0,x*.6,5]);poly(g,steel,[0,0,x*.47,-7,x,0,x*.6,4]);
    poly(g,ice,[4,0,x*.47,-5,x,0,x*.6,2]);
    place(g,x-31,1,.08,.94);knife(g,true,1,small);g.restore();g.restore();
  }
  if(small)return;
  for(i=0;i<10;i++){
    var t=sat(d/(.47+.03*i)),dx=cos(i*5.3)*64*t,dy=sin(i*5.3)*38*t-92*t*(1-t);
    place(g,len*.83+dx,dy,i+t*5.7,(1-t)*(b?1:.7));
    poly(g,red,[-1,3,-3,-1,0,-9,3,-1,2,2]);poly(g,sun,[-1,2,-1,-2,1,-6,2,0]);g.restore();
  }
}
X.kind('furnaceEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(d>.79)return;
  place(g,a.x,a.y-4,a.r,1);
  if(a.big&&!a.end){
    g.translate(0,4);roll(g,a,t,small,v.calmN,true);
  }else if(!a.end)zig(g,a,t,small,v.calmN);
  if(a.end&&!v.calmN)flare(g,a.big,d,small,a.len);
  g.restore();
  if(v.calmN||!a.taps.length)return;
  // 한 화면에 여러 박자가 몰려도 같은 자리에 겹치지 않도록 가장 최근의 불똥만 앞에 놓는다.
  var j=a.taps.length-1,b=a.taps[j],u=1-sat((v.gclk-b.at)/.14);
  if(!u)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,a.r+(j%2?.88:-.81),u*(a.end?.81:.57));
    poly(g,a.big?red:blue,[-11,-2,-2,-3,3,-8,2,-3,15,0,1,2,-4,6,-3,2]);
    poly(g,a.big?sun:ice,[-9,-1,2,-2,13,0,0,1,-2,4,-2,1]);g.restore();
  }
}});
// 덮개를 등 뒤로 접어 두었다가 맞을 때 귀퉁이부터 어깨 위로 세운다.
function mantle(g,a,w,v,front,name,pose,step){
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var sway=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  place(g,-4.3+1.4*hit+k,-5.6+.7*sway,-.22*sway+.35*k-.46*hit,.31+.075*hit);
  for(var i=0;i<2;i++){
    place(g,0,0,2.7+.67*i+.63*hit*i-.26*k,.91-.17*i);
    fin(g,true,true);g.restore();
  }
  hinge(g,true);g.restore();
}
function sabre(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0,h=M.wrist(a,name,pose);
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var sway=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var angle=h.angle-.35+.22*sway-.88*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+.8+1.75*k-hit,h.y+.6*sway,angle,h.z*(a.big?.31:.29)*(1+.16*k));
  if(k>.04){
    stroke(g,1,-26*k,50,4,21*k,11*k,a.big?red:blue,a.big?sun:steel);
    if(a.big&&!M.compact(v))stroke(g,-6,-16*k,40,9,22*k,7*k,fire,hot);
  }
  knife(g,a.big,.62+.38*k-.44*hit,true);g.restore();
}
M.solo.trunks={floor:1,delay:.2,span:.87,
  scene:function(g,p){
    var a=p.furnace;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y,a.r,1);
    for(var s=-1;s<=1;s+=2)
      stroke(g,4,s*7,a.len*.94,s*9,s*(20+p.h*6),2.4,a.big?red:blue,a.big?sun:steel);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.furnace,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w,'plate');
    if(!r||r.a!==a||v.calmN)return;
    // 등판은 돌진이 막혔을 때도 땅에 남지 않도록 실제 위치로 돌려보낸다.
    var q=ramp(t),h=sin(pi*q),x=a.x+cos(a.r)*a.len*.83,y=a.y+sin(a.r)*a.len*.83;
    var tx=w.x*16+8+(w.u.face<0?4:-4),ty=w.y*16+4;
    for(var s=-1;s<=1;s+=2){
      var xx=x+(tx-x)*q+s*17*h,yy=y+(ty-y)*q-33*h+s*(17-17*q);
      stroke(g,x+(xx-x)*.41,y+(yy-y)*.41,xx,yy,21*h*s,8*h,red,sun);
      place(g,xx,yy,s*(1.24+1.95*q),.87-.58*q);
      fin(g,true,M.compact(v));hinge(g,true);g.restore();
    }
  }
};
})(DS);
