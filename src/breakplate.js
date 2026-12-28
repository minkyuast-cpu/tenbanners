// 두 번 땅을 구르고 어깨로 받는다. 각성은 반대쪽에서 판을 한 겹씩 굳혀 돌아온다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#20142b',earth='#613532',rust='#ad5530',sand='#df9750',brass='#ffcb61',bone='#ffe6af',
    white='#fffef1',red='#ee381f',hot='#ff872a',wine='#8b1e31',deep='#223555',lake='#2588aa',ice='#70f6ff';
function hard(a,w){return a.armor&&w.u.buffs.def===a.armor&&a.armor.t>0&&a.armor.p>0;}
function keep(a,w,v){return hard(a,w)||M.taunting(a,w,v);}
function read(c,events,i){
  var a=c.plate,e=events[i],v=c.V,ids=e.ids||[],b={at:v.gclk,j:e.i,x:e.from[0]*16+8,y:e.from[1]*16+14,hits:[],push:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids);
      if(a.big&&h.t==='buff'&&h.s==='def')a.armor=M.selfBuff(c,events,i,'def');
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(e.last){
    if(a.calls.length||a.armor)M.wearWhile(c,keep,wear,size,a.armor);
    if(a.armor)c.sfx('guard');
    if(!b.hits.length)return;
    c.boom('quakeHit').sfx('shieldSlam').shake(a.big?.41:.29).stop(a.big?.084:.056);
    if(!c.calm)c.lunge(a.big?-a.s:a.s,0);
  }else if(e.t==='beat'){
    if(b.hits.length)c.sfx('slam').shake(.14);
    if(a.big&&e.i===2){
      c.sfx('charge');
      if(!c.calm){c.pose('back',a.beats[3]-a.beats[2],6,-a.s,0);c.windup=c.v&&c.v.skp;}
    }else M.windup(c,'sink',.12,2.5);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('reiner',big),{guest:'reiner',tier:big?5:4,own:1,
    motion:big?'돌아선 어깨에 갑옷을 굳혀 들이받기':'두 번 구르고 어깨로 들이받기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.34).castPose(brass).sfx('charge');
      var a=M.bindCast(c,'plate',read,{big:big,s:c.u.face<0?-1:1,owner:c.u,beats:c.S.beats,taps:[],calls:[]});
      M.windup(c,'hop',a.beats[0],4);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('plateRun',{a:a,dur:c.e.dur+1.05});
      c.fx('plateBreak',{a:a,dur:c.e.dur+.68});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 어깨 덮개의 단면과 못은 작은 전투 그림에서도 남긴다. 판 사이 틈은 팔을 벌릴 때 드러난다.
function shell(g,cold,small){
  var dark=cold?deep:earth,mid=cold?lake:rust,rim=cold?ice:brass;
  poly(g,ink,[-17,-5,-14,-5,-14,-10,-8,-10,-8,-14,5,-14,5,-12,11,-12,11,-9,15,-9,15,-4,18,-4,18,6,14,6,14,9,6,9,2,13,-9,9,-17,9]);
  poly(g,dark,[-15,-3,-12,-3,-12,-8,-6,-8,-6,-12,4,-12,4,-10,9,-10,9,-7,13,-7,13,-2,16,-2,16,4,12,4,12,7,5,7,2,10,-8,7,-15,7]);
  poly(g,mid,[-13,4,-11,-5,2,-11,9,-8,15,-2,5,3,3,7,-6,4]);
  poly(g,rim,[-12,-3,-12,-8,-6,-8,-6,-12,4,-12,4,-10,9,-10,9,-7,13,-7,13,-3,16,-3,16,1,9,-3,0,-2,-6,2,-11,1]);
  poly(g,cold?white:bone,[-11,-6,-6,-7,-6,-11,4,-11,4,-9,9,-9,9,-6,12,-6,13,-4,6,-6,-2,-5,-9,-1]);
  box(g,white,-5,-11,8,2);
  poly(g,ink,[-10,4,-4,1,2,-1,9,-1,13,1,5,2,1,6,-4,4]);
  poly(g,cold?ice:hot,[-6,3,1,0,8,0,3,1,1,4]);
  if(!small){
    box(g,ink,-13,1,4,4);box(g,rim,-12,1,2,3);box(g,white,-12,1,2,1);
    box(g,white,8,-8,2,2);box(g,rim,7,5,4,1);
  }
}
function leaf(g,cold){
  poly(g,ink,[-12,-3,-7,-6,6,-6,11,-2,11,3,3,3,-1,7,-11,4]);
  poly(g,cold?deep:earth,[-10,-2,-6,-4,5,-4,10,1,1,2,-1,5,-9,3]);
  poly(g,cold?ice:brass,[-10,-2,-6,-5,6,-5,10,0,3,-2,-2,2,-10,1]);
  box(g,white,-6,-5,10,1.5);
}
function size(a,w,v){
  if(v.calmN)return 1;
  return 1+(hard(a,w)?.24:.12)*out((v.gclk-a.end.at)/.44);
}
// 도발은 붉게 달아오른 팔뚝, 방어는 푸르게 굳은 양쪽 어깨. 각자 풀릴 때 따로 거둔다.
function wear(g,a,w,v,front,name,pose,step){
  var cold=hard(a,w),call=M.taunting(a,w,v),still=v.calmN,hand=M.wrist(a,name,pose);
  if(!front&&!cold)return;
  var lock=still?1:out((v.gclk-a.end.at+.02)/.39),walk=still?0:step===1?1:step===2?-1:0;
  var l=!still&&w.lunge,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,k=l?sin(pi*sat(l.t)):0;
  var aim=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  place(g,0,0,0,hand.z);g.scale(front?1:-1,1);
  if(front&&call){
    place(g,hand.x/hand.z,hand.y/hand.z,hand.angle+aim*k+.17*walk,.21*lock);
    var d=(cold?11:3)+16*k;
    box(g,ink,-7,-6,d+12,12);box(g,wine,-6,-4,d+10,8);
    box(g,hot,-5,-3,d+8,3);
    if(k&&!M.compact(v))stroke(g,-10,-11,d+12,2,-6,8*k,red,bone);
    place(g,d,0,.18-hit*.53,1+.23*hit);shell(g,false,true);g.restore();g.restore();
  }
  if(cold){
    place(g,(front?2.9:3.6)+hit-.33*walk,-6.3+.36*walk+(front?.67*k:0),-.28*hit+.26*k,.21*lock);
    place(g,2,8+hit*5,.23+hit*.26,1.08);leaf(g,true);g.restore();
    shell(g,true,true);g.restore();
  }
  g.restore();
}
// 양쪽 발판의 무게가 번갈아 실린 뒤, 마지막에만 두 발을 함께 딛는다.
function rush(g,a,v,w){
  var big=a.big,T=a.beats,n=T.length-1,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var still=v.calmN,small=M.compactCast(v),back=ramp((d-.094)/.43);
  if(back>=1||still&&a.end)return;
  var j=0;while(j<n&&T[j]<=t)j++;
  var start=T[j-1]||0,u=sat((t-start)/(T[j]-start)),lift=sin(pi*u);
  var turn=big&&j===n?out(u*2.4):0,pass=sat(t/T[n-1]);
  var flip=1-2*turn,s=a.s,h=24+lift*6,tilt=.28*lift-.12,z=1.17+.14*pass;
  var travel=-47+pass*(big?77:47),tight=0;
  if(j===n){
    var load=big?ramp(u*1.9):1,drive=big?ramp((u-.51)/.49):ramp(u);
    if(a.end)drive=1;
    tight=load-drive;
    travel=big?30+21*load-72*drive:22*drive;
    tilt=.2*drive-.34*tight;h=24+2*tight;
    z+=big?.10*load:.09*load;
  }
  if(still){travel=0;tilt=0;flip=1;lift=0;h=20;z=big?1.03:.85;tight=0;}
  var x=w.x*16+8+s*travel*(1-back),y=w.y*16+14-h-13*sin(pi*back);
  var shock=a.end?1-ramp(d/.17):0;
  place(g,x,y,0,z*(1-.63*back)*(small?.84:1));g.globalAlpha*=1-back;
  g.scale(s*((flip<0?-.32:.32)+flip*.68)*(1-shock*.13),1+shock*.06);g.rotate(tilt);
  if(!small&&!still){
    for(var i=0;i<5;i++){
      var yy=i*8-19,run=24+((i*11+Math.floor(t*21)*7)%29);
      stroke(g,8,yy,-run-17,yy-5+i*2,i%2?5:-3,7,big&&turn?lake:wine,i%2?white:brass);
    }
  }
  var foot=still?0:lift*(j%2?1:-1);
  for(var r=-1;r<=1;r+=2){
    place(g,-4+r*9+foot*5,h/z-4-Math.max(0,r*foot)*9,-r*.14*foot,.78);
    box(g,ink,-7,-12,12,13);box(g,rust,-5,-10,7,10);leaf(g,false);g.restore();
  }
  box(g,ink,-18,-10,30,23);box(g,wine,-16,-8,28,19);
  for(i=0;i<3;i++)box(g,i===1?hot:red,-15+i*6,-5,3,14);
  var cold=big&&(still||turn>.54);
  for(i=2;i>=0;i--){
    var reach=11+i*3+tight*8+back*i*11;
    place(g,-11+i*7,reach-15,-1.29+.26*i+.24*foot-back*.56,1.16);
    leaf(g,cold);g.restore();
  }
  if(big){
    for(i=0;i<3;i++){
      place(g,-15-i*3-tight*9,-6-i*6-back*i*8,.26+i*.24-.39*tight,1.13);
      leaf(g,cold);g.restore();
    }
  }
  place(g,9+shock*3-tight*6,-6-3*lift,.07*foot,1.18);
  shell(g,cold,small);g.restore();g.restore();
}
// 금은 발밑에서 시작한다. 밀린 곳에만 땅을 긁고 타격마다 발판을 한 층씩 들춘다.
function ground(g,a,v,b){
  var last=b===a.end,d=v.gclk-b.at,small=M.compactCast(v),cold=a.big&&last;
  var fade=1-ramp(last?(d-.37)/.65:d/.25),q=out((d+.017)/.16),i,s,z;
  if(!fade)return;
  g.save();g.globalAlpha*=fade;
  for(i=0;i<b.push.length;i++){
    z=b.push[i];
    place(g,z.x,z.y,Math.atan2(z.dy,z.dx),1);
    var length=Math.hypot(z.dx,z.dy)*q;
    box(g,ink,0,-3,length,6);box(g,rust,0,-2,length,4);
    for(s=-1;s<=1;s+=2)box(g,cold?ice:brass,0,s*3,length,1);
    g.restore();
  }
  if(b.hits.length){
    place(g,b.x,b.y,0,(.6+.4*q)*(last?(a.big?1.26:1):.57));g.scale(1,.65);
    for(i=0;i<11;i++){
      place(g,0,0,pi*i*2/11+.18*b.j,1-.09*(i%3));
      poly(g,ink,[0,0,24,-5,33,-2,59,-7,34,2,25,1,19,4]);
      poly(g,earth,[2,0,23,-4,32,0,54,-6,33,1,25,-1,19,3]);
      if(d<.31)poly(g,cold?ice:brass,[0,0,24,-3,32,0,47,-4,31,1,24,-1]);
      g.restore();
    }
    g.restore();
  }
  for(i=0;i<b.hits.length;i++){
    z=b.hits[i];
    var side=z.x>b.x?1:-1,k=last?sin(pi*sat((d+.02)/.46)):1-q;
    if(k<=0)continue;
    place(g,z.x+side*(4+9*q),z.y+5,side*.36,(last?1.25:.7)*k);
    poly(g,ink,[-7,0,-8,-10,-2,-19,6,-12,5,0]);
    poly(g,cold?deep:earth,[-5,0,-6,-9,-2,-17,4,-11,3,0]);
    poly(g,cold?lake:rust,[-5,0,-6,-9,-2,-17,2,-11,-1,-9]);
    poly(g,cold?ice:sand,[-6,-9,-2,-17,4,-11,1,-7,-3,-12]);
    if(!small)poly(g,white,[-4,-11,-2,-17,0,-15]);
    g.restore();
  }
  g.restore();
}
X.kind('plateRun',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.taps[a.taps.length-1];if(!w)return;
  if(!v.calmN&&b)ground(g,a,v,b);
  rush(g,a,v,w);
}});
// 망치로 두드린 듯 납작한 불꽃. 부서진 덧판은 첫 충돌 자리에서 튄다.
X.kind('plateBreak',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];if(!b||v.calmN||!M.visibleCaster(v,a))return;
  var d=v.gclk-b.at,last=b===a.end,small=M.compactCast(v),cold=last&&a.big;
  var u=sat(d/(last?.27:.14)),s=a.taps.length%2?1:-1;
  if(d>.59)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var angle=Math.atan2(h.y-b.y+7,h.x-b.x)+(last?0:s*.35);
    if(u<1){
      place(g,w.x*16+8,w.y*16+7,angle,(1-u*u)*(last?1.21:.69)*(small?.78:1));g.scale(1,s);
      poly(g,cold?deep:wine,[-6,-1,5,-5,16,-15,12,-5,23,-3,12,1,18,7,3,4]);
      poly(g,cold?ice:hot,[-5,0,4,-3,13,-11,9,-4,20,-3,10,1,15,6,3,3]);
      poly(g,white,[-3,0,11,-6,8,-2,17,-3,9,0,12,4]);g.restore();
    }
    if(!last||small)continue;
    var r=sat(d/.59),dist=9+(18+i%3*9)*out(r);
    place(g,h.x+dist*cos(angle),h.y+dist*sin(angle)-r*(1-r)*86,r*8+i,.52*(1-r*r));
    leaf(g,cold);g.restore();
  }
}});
M.solo.reiner={floor:0,delay:.08,span:.61,
  scene:function(g,p){
    var a=p.plate;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var t=sat(p.t/a.beats[a.beats.length-2]);
    for(var i=0;i<5;i++){
      var k=sat(4*t-i*.69);if(!k||k>=1)continue;
      place(g,p.x+a.s*(i*12-32),p.y+7+(i%2?2:-2),-.16*a.s,1-k*k);
      box(g,ink,-7,-3,14,6);box(g,earth,-6,-2,12,4);box(g,brass,-4,-1,8,1);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.plate,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!hard(a,w)||v.calmN)return;
    var u=out(t),b=a.end;
    for(var s=-1;s<=1;s+=2){
      var x=b.x+s*43,y=b.y-2,h=sin(pi*u);
      var tx=x+(w.x*16+8+s*4-x)*u,ty=y+(w.y*16+6-y)*u-38*h;
      if(!M.compactCast(v))stroke(g,x,y,tx,ty,-19*s,8*h,deep,ice);
      place(g,tx,ty,s*(1-u)*pi,.85-.63*u);
      leaf(g,true);g.restore();
    }
  }
};
})(DS);
