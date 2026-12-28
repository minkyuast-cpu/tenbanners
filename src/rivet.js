// 접은 방패로 밀고 각성하면 양옆의 철판을 뽑아 땅에 박는다. 가운데 못과 덧판은 따로 풀린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#20132a',iron='#495067',edge='#a1bed1',ice='#f5fcff',wine='#721636',scarlet='#db2529',
    flare='#ff6241',brass='#d58031',gold='#ffcb56',cream='#fff4bd',soil='#60393b',clay='#cc8253';
// 도발을 빼앗겨도 방어가 남으면 덧판을 쓴다. 방어가 먼저 풀리면 가운데 판만 남는다.
function plated(a,w){
  return a.armor&&w.u.buffs.def===a.armor&&a.armor.t>0&&a.armor.p>0;
}
function holding(a,w,v){
  return plated(a,w)||M.taunting(a,w,v);
}
function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.press,ids=e.ids||[],b={at:v.gclk,hits:[],push:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids);
      if(a.big&&h.t==='buff'&&h.s==='def')a.armor=M.selfBuff(c,ev,i,'def');
      continue;
    }
    if(h.t!=='hit'&&h.t!=='knock')continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    // 걷던 적의 중간 그림과 도착 칸을 비교하면, 막혀서 제자리인 적까지 움직인 듯 보인다.
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+8,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!e.last){
    if(b.hits.length)c.sfx(a.taps.length%2?'punch':'guard').shake(.095);
    if(!c.calm&&a.big&&a.taps.length===a.times.length-1){
      c.pose('back',a.times[a.times.length-1]-a.times[a.times.length-2],7).sfx('charge');
      a.pose=c.v&&c.v.skp;
    }
    return;
  }
  if(a.armor||a.calls.length)M.wearWhile(c,holding,grip,null,a.armor);
  if(a.armor)c.sfx('guard');
  if(!b.hits.length)return;
  c.boom(a.big?'shieldSlam':'slam').stop(a.big?.064:.038).shake(a.big?.36:.24);
  if(!c.calm)c.lunge(a.dx,a.dy);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('redg',big),{guest:'redg',tier:big?5:4,own:1,
    motion:big?'방패 양옆을 넓혀 땅에 박고 팔에 접기':'접은 방패로 세 번 밀고 손목에 걸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.41).castPose(scarlet).sfx('guard');
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o,dx=z[0]-o[0],dy=z[1]-o[1],len=Math.hypot(dx,dy);
      var T=M.beatTimes(c.S);
      if(!c.calm)c.pose('back',T[0],4);
      var a=M.bindCast(c,'press',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,
        dx:len?dx/len:c.dx,dy:len?dy/len:c.dy,len:len*16,face:dx<0?-1:1,
        taps:[],times:T,calls:[],pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('rivetTrench',{a:a,dur:c.e.dur+1.04});
      c.fx('rivetPress',{a:a,dur:c.e.dur+.8});
    },cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.press.pose)c.v.skp=null;
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 두꺼운 검은 단면 위에 냉간 강판, 붉은 칠, 놋쇠 잠금쇠를 차례로 얹는다.
function wing(g,small){
  poly(g,ink,[0,-16,6,-16,6,-18,11,-18,11,-14,14,-14,14,12,11,13,9,21,6,17,0,15]);
  poly(g,iron,[1,-14,8,-14,8,-16,10,-16,10,-12,12,-12,12,11,9,12,8,17,2,13]);
  poly(g,edge,[1,-14,8,-14,8,-16,10,-16,10,-12,12,-12,12,-8,8,-10,1,-10]);
  poly(g,wine,[1,-10,10,-9,10,9,6,13,1,12]);
  poly(g,scarlet,[1,-10,8,-9,8,3,1,8]);
  poly(g,flare,[1,-10,9,-9,8,-7,1,-6]);
  poly(g,ice,[2,-14,8,-14,8,-16,10,-16,10,-13,2,-12]);
  poly(g,edge,[3,12,9,9,12,6,12,10,9,11,8,16]);
  box(g,ink,1,-4,9,6);box(g,brass,1,-3,8,4);box(g,cream,1,-3,7,1);
  if(!small){
    box(g,ink,5,-2,2,2);box(g,gold,4,-2,2,1);
    box(g,ice,11,-8,1,8);box(g,iron,2,6,2,5);
  }
}
function core(g,small){
  poly(g,ink,[-11,-14,-7,-18,7,-18,11,-14,11,12,5,18,0,21,-5,18,-11,12]);
  poly(g,iron,[-9,-13,-6,-16,6,-16,9,-13,9,11,0,18,-9,11]);
  poly(g,edge,[-9,-13,-6,-16,6,-16,9,-13,9,8,0,16,-9,10]);
  poly(g,ice,[-9,-13,-6,-16,6,-16,9,-13,4,-14,-6,-13,-9,-7]);
  poly(g,ink,[-7,-11,7,-11,7,9,0,15,-7,9]);
  poly(g,wine,[-6,-10,6,-10,6,8,0,13,-6,8]);
  poly(g,scarlet,[-6,-10,5,-10,2,8,-5,7]);
  poly(g,flare,[-6,-10,-1,-10,-5,6]);
  poly(g,ink,[-5,7,0,10,5,7,0,13]);
  poly(g,gold,[-4,7,0,9,4,7,0,11]);
  box(g,ink,-10,-5,20,8);box(g,brass,-9,-4,18,6);box(g,cream,-9,-4,18,2);
  poly(g,ink,[-6,-3,-3,-7,3,-7,6,-3,6,2,3,5,-3,5,-6,2]);
  poly(g,gold,[-4,-3,-2,-5,2,-5,4,-3,4,1,2,3,-2,3,-4,1]);
  poly(g,cream,[-4,-3,-2,-5,2,-5,4,-3,-4,0]);
  box(g,wine,-1,-4,2,6);
  if(!small)for(var s=-1;s<=1;s+=2){
    box(g,ink,5*s-1,-15,2,2);box(g,ice,5*s-1,-15,1,1);
    box(g,ice,8*s-1,4,1,5);
  }
}
function shield(g,wide,small){
  if(wide>0)for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(9*wide,0);g.scale(.56+.44*wide,.76+.24*wide);
    wing(g,small);g.restore();
  }
  core(g,small);
}
// 첫 두 박자는 접은 채로, 각성의 다음 두 박자는 덧판을 번갈아 뽑는다.
// 마지막에 올려 든 판은 실제 타격이 오기 전까지 내려놓지 않는다.
function drive(g,a,v,w){
  var T=a.times,n=T.length-1,big=a.big,small=M.compact(v),still=v.calmN;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  if(d>=.65||still&&a.end)return;
  var i=Math.min(a.taps.length,n),start=i?T[i-1]:0,u=sat((t-start)/(T[i]-start));
  var reach=(i+ramp(u))/(n+1),lift=sin(pi*u),back=0,wide=big?.18+.36*reach:0;
  var h=10+lift*5,z=.68+reach*.34,tilt=.31-.56*lift,travel=5+(a.len-5)*reach-lift*5;
  if(still){travel=a.len*.52;wide=big?.79:0;h=11;tilt=.1;z=.89;}
  else if(i===n){
    var up=out(u*2),drop=a.end?1:ramp((u-.48)/.52)*.93,load=up-drop;
    var prep=(a.len-5)*n/(n+1);
    travel=5+prep+(a.len-5-prep)*drop-(big?26:13)*load;
    h=10+(big?23:7)*load+4*drop;tilt=.31*(1-drop)-load*.52;
    z=.68+n/(n+1)*.34+(big?.38:.19)*up;
    wide=big?.47+.53*up:0;
    if(a.end){
      back=ramp((d-.2)/.45);wide*=1-back;
      z*=(1-.73*back)*(1-.11*sin(pi*sat(d/.14)));
      tilt=.07*sin(36*d)*(1-back)-back*.34;
    }
  }
  var x=a.x+travel*a.dx,y=a.y+travel*a.dy-h,face=w.u.face<0?-1:1;
  x+=(w.x*16+8+face*5-x)*back;y+=(w.y*16+7-y)*back-16*sin(pi*back);
  place(g,x,y,0,z*(small?.78:1));g.scale(a.face,1);g.rotate(tilt);
  g.globalAlpha*=1-ramp((back-.77)/.23);
  if(!small&&!still&&d<0){
    var dx=a.dx*a.face,dy=a.dy;
    for(var s=-1;s<=1;s+=2)stroke(g,-dx*33-s*dy*12,-dy*33+s*dx*12,-dy*s*8,dx*s*8,
      s*3,5,wine,s>0?flare:gold);
  }
  shield(g,wide,small);g.restore();
}
// 눌린 자국은 맞은 자리에 남긴다. 진짜 밀린 만큼만 흙이 쓸리고 가장자리에 돌이 들린다.
X.kind('rivetTrench',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var b=a.taps[a.taps.length-1];if(!b)return;
  var last=b===a.end,d=v.gclk-b.at,fade=1-ramp(last?(d-.38)/.58:d/.22),small=M.compact(v);
  if(!fade)return;
  var ang=Math.atan2(a.dy,a.dx),q=out(d/.14),i,z;
  g.save();g.globalAlpha*=fade;
  for(i=0;i<b.push.length;i++){
    z=b.push[i];
    stroke(g,z.x,z.y+7,z.x+z.dx*q,z.y+7+z.dy*q,-3,8*fade,soil,clay);
  }
  for(i=0;i<b.hits.length;i++){
    z=b.hits[i];place(g,z.x,z.y+6,ang,last?.98:.65);
    poly(g,soil,[-10,1,-4,-4,-2,-10,3,-4,9,-2,7,3,1,4,-3,11,-4,5]);
    poly(g,ink,[-8,1,0,-3,-2,-7,2,-3,9,0,0,2,-3,7,-2,1]);
    poly(g,last&&d<.23?gold:clay,[-8,1,0,0,8,-1,2,1,0,3]);
    g.restore();
    if(!last||small||d>.58)continue;
    for(var s=-1;s<=1;s+=2){
      var age=sat(d/.54),gap=(7+q*(a.big?14:6))*s,h=4*age*(1-age)*(7+(i*7+s*3+4)%12);
      place(g,z.x-a.dy*gap-q*5*a.dx,z.y+7+a.dx*gap-h,age*s*4,(a.big?1:.76)*(1-age*age));
      poly(g,ink,[-5,-1,-2,-5,3,-4,5,1,2,4,-4,3]);
      poly(g,soil,[-4,0,-2,-4,2,-3,4,1,0,3]);
      poly(g,clay,[-4,0,-2,-4,2,-3,3,-1]);
      g.restore();
    }
  }
  g.restore();
}});
X.kind('rivetPress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  drive(g,a,v,w);
  if(v.calmN)return;
  var small=M.compact(v),b=a.taps[a.taps.length-1];if(!b)return;
  var last=b===a.end,d=(v.gclk-b.at)/(last?.29:.13);
  if(d>=1)return;
  var s=a.taps.length%2?1:-1,ang=Math.atan2(a.dy,a.dx);
  for(var j=0;j<b.hits.length;j++){
    var z=b.hits[j],h=v.vu[z.id];if(!h||h.gone||h.u.veil)continue;
    place(g,h.x*16+8,h.y*16+7,ang,(1-d)*(last?1.2:.86)*(small?.83:1));
    g.scale(1,s);
    poly(g,flare,[-7,2,-1,-2,8,-13,5,-3,13,-3,4,1,9,9,0,3]);
    poly(g,cream,[-6,2,0,-1,6,-9,3,-2,8,-2,2,1,5,5,0,2]);
    if(!small){
      box(g,gold,8+12*d,-8-6*d,2,3);
      box(g,ice,5+8*d,6+4*d,3,2);
    }
    g.restore();
  }
}});
// 손목에 끼운 뒤에는 평타 방향으로 내밀면 옆판이 접히고 맞으면 다시 벌어진다.
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var hand=M.wrist(a,name,pose),still=v.calmN,small=M.compact(v),wide=plated(a,w);
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,l=!still&&w.lunge,attack=l?sin(pi*sat(l.t)):0;
  var lock=still?1:ramp((v.gclk-a.end.at-.36)/.25);
  if(!lock)return;
  var turn=hand.angle-.17+walk*.21+hit*.39;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-turn;
    turn+=Math.atan2(sin(aim),Math.cos(aim))*attack;
  }
  place(g,hand.x,hand.y+.46*walk,turn,hand.z);
  var x=2+5*attack-hit;
  box(g,ink,-1,-.84,x+2,2);box(g,edge,0,-.7,x+1,.73);
  if(attack&&!small)stroke(g,0,-6,x+5,0,-4,4*attack,scarlet,gold);
  g.translate(x,0);
  var z=(.265+.063*attack+.063*hit)*lock;g.scale(z*(1-.24*attack),z);
  shield(g,wide?(.52+.42*hit)*(1-attack):0,true);g.restore();
}
M.solo.redg={floor:0,delay:.26,span:.63,
  scene:function(g,p){
    var a=p.press;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y+4,Math.atan2(a.dy,a.dx),1);
    for(var s=-1;s<=1;s+=2)stroke(g,3,7*s,a.len,7*s,5*s,3*sin(p.h*pi),wine,brass);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.press,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!plated(a,w)||v.calmN)return;
    // 박힌 양쪽 빗장이 뽑혀 올라와 돌진 뒤에 실제로 서 있는 곳에서 다시 잠긴다.
    var q=ramp(t),x=w.x*16+8+(w.u.face<0?-5:5),y=w.y*16+7;
    for(var s=-1;s<=1;s+=2){
      var fx=a.x+a.dx*a.len+17*s,fy=a.y+a.dy*a.len+2;
      var u=fx+(x-fx)*q+s*11*sin(pi*q),h=fy+(y-fy)*q-29*sin(pi*q);
      if(!M.compact(v))stroke(g,fx,fy,u,h,-10*s,5*sin(pi*t),brass,cream);
      place(g,u,h,-s*.84*(1-q),1-.66*q);
      poly(g,ink,[-4,-8,4,-8,4,-4,2,-4,2,5,0,10,-2,5,-2,-4,-4,-4]);
      box(g,gold,-3,-7,6,2);box(g,edge,-1,-5,2,10);box(g,ice,-1,-4,1,8);
      g.restore();
    }
  }
};
})(DS);
