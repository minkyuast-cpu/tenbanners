// 좌우에서 접혀 나오는 공성추. 마지막에 쐐기는 장갑으로, 겹판은 어깨 갑옷으로 분리된다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#130f2a',iron='#343253',navy='#253663',steel='#6993bc',ice='#85eeff',ivory='#fffad9';
var red='#f44532',wine='#8c1e2e',bronze='#9f4b21',gold='#ffa71e',sun='#fff371',mist='#d7fcff';
function read(c,ev,i){
  var v=c.V,a=c.keel,e=ev[i],b={at:v.gclk,j:e.i,hits:[],push:[]};
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+13;a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(!e.last)continue;
      if(h.t==='cleanse')a.free.push(h.id);
      if(h.t==='buff'&&(h.s==='atk'||h.s==='def')){
        var atk=h.s==='atk',r=M.bestow(c,ev,i,h.s,atk?lance:shield);
        if(r)a.parts.push({id:h.id,slot:atk?'rally':'plate'});
      }
      continue;
    }
    if(w.u.veil||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.x*16+8,y:w.y*16+13,tx:h.x*16+8,ty:h.y*16+13});
  }
  if(e.last&&a.parts.length)c.sfx('shieldUp');
  if(e.t!=='beat'||!b.hits.length)return;
  if(!c.calm){
    c.pose('sink',e.last?.25:.13,e.last?5:2.2);
    a.pose=c.v&&c.v.skp;
  }
  if(e.last){
    c.boom('quakeHit').sfx('slam').shake(a.big?.45:.32).stop(a.big?.09:.07);
    if(!c.calm)c.light(e.from[0],e.from[1],a.big?56:41,sun,.82,.39);
  }else c.sfx('slam').shake(a.big?.22:.14);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('spartacus',big),{guest:'spartacus',tier:big?5:4,own:1,
    motion:big?'공성추 둘을 내려찍고 장갑과 갑옷 나누기':'공성추로 쳐내고 동료에게 장갑 나누기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(gold).dim(c.e.dur+.32).sfx('press');
      var a=M.bindCast(c,'keel',read,{big:big,x:c.ux*16+8,y:c.uy*16+13,s:c.u.face<0?-1:1,
        taps:[],parts:[],free:[],beats:c.S.beats});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('keelForge',{a:a,dur:c.e.dur+1.2});
        c.fx('keelSteel',{a:a,dur:c.e.dur+.78});
      }
    },cancel:function(c){
      if(c.v&&c.v.skp===c.keel.pose)c.v.skp=null;
      M.cancelCast(c);
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function bolt(g,x,y,z,big){
  oval(g,x,y,z,z,ink);oval(g,x,y,z*.76,z*.76,big?ice:gold);oval(g,x,y,z*.48,z*.48,iron);
  box(g,ivory,x-z*.42,y-z*.1,z*.84,z*.2);
}
// 같은 홈에 박히는 삼각 쐐기와 긴 옆판. 투구보다 아래에 남게 작은 크기에선 못과 홈을 덜어 낸다.
function bit(g,big,small){
  poly(g,ink,[-16,-8,-4,-12,0,-9,8,-10,17,0,8,10,0,9,-4,12,-16,8,-12,0]);
  poly(g,bronze,[-13,-7,-5,-10,0,-7,7,-8,14,0,7,8,0,7,-5,10,-13,7,-10,0]);
  poly(g,gold,[-13,-7,-5,-10,0,-7,7,-8,14,0,-10,0]);
  poly(g,sun,[-10,-6,-4,-9,1,-6,7,-7,14,0,5,-4,-2,-3]);
  poly(g,ink,[-9,-5,-4,-5,7,0,-4,5,-9,5,-3,0]);
  poly(g,big?ice:red,[-6,-4,4,0,-6,4,-1,0]);
  if(!small){
    poly(g,ivory,[2,-3,8,-6,15,0,7,-3]);
    bolt(g,-8,-6,1.75,big);bolt(g,-8,6,1.75,big);
  }
}
function plate(g,big,small){
  poly(g,ink,[-9,0,-5,-8,2,-10,10,-7,29,0,17,5,1,9,-6,7]);
  poly(g,big?steel:wine,[-7,0,-4,-6,2,-8,10,-5,25,0,1,7,-5,6]);
  poly(g,big?navy:red,[-5,1,1,-6,12,-4,22,0,2,5]);
  poly(g,big?ice:gold,[-5,-3,2,-8,10,-5,25,0,9,-2,2,-5]);
  poly(g,ivory,[2,-8,15,-4,3,-6,-2,-4]);
  poly(g,gold,[-3,0,8,-1,17,0,4,2]);
  if(!small)bolt(g,0,0,4,big);
}
function walk(v,step){return v.calmN?0:step===1?1:step===2?-1:0;}
function fit(a,w,v){
  return v.calmN?1:.28+.72*out((v.gclk-a.end.at)/.44);
}
// 받은 동료의 보폭과 찌르는 방향으로 장갑이 펴진다. 공격과 방어 강화는 따로 풀린다.
function lance(g,a,w,v,front,name,pose,step){
  var leg=walk(v,step),l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):.17*leg;
  var d=3+leg*.7+k*(a.big?8:6),s=fit(a,w,v);
  place(g,2.7,-4.6+leg*.6,-.24+turn+.24*k,s);
  box(g,ink,-2,-1.65,d+2,3.3);box(g,steel,-1,-.7,d+1,1.4);
  if(k>.1&&!M.compact(v)){
    stroke(g,d+4,-1.3,-3-3*k,-2,-3,2*k,gold,sun);
    stroke(g,d+4,1.3,-3-3*k,2,3,2*k,red,gold);
  }
  place(g,d,0,0,(a.big?.33:.28)*(1+.24*k));
  bit(g,a.big,true);g.restore();g.restore();
  place(g,2+leg*1.75+k,-.8-Math.max(0,-leg),0,s);
  poly(g,ink,[-2,-1,1,-1.5,3,0,2,1,-2,1]);box(g,gold,-1,-.5,3,1);g.restore();
}
function shield(g,a,w,v,front,name,pose,step){
  var leg=walk(v,step),k=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-3.1+leg*.46,-6.2+leg*.4,pi,fit(a,w,v));
  for(var i=0;i<2;i++){
    place(g,0,1.6-i*2.5,.71-i*.84+.15*leg-k*.44,(.31-.05*i)*(1+.25*k));
    plate(g,true,true);g.restore();
  }
  g.restore();
}
// 공성추가 늘어날 때 뒤의 두 마디부터 빠져나오고, 찍은 뒤에는 반동으로 안쪽 마디가 먼저 접힌다.
function ram(g,big,t,k,small){
  var d=21+10*t-3*k,trim=big?ice:gold;
  box(g,ink,0,-7,d+4,14);box(g,steel,2,-5,d,10);
  box(g,navy,1,1,d-2,4);box(g,ivory,3,-5,d-4,1.5);
  for(var i=0;i<3;i++){
    var x=i*(4+t*2);
    box(g,ink,x,-8,4,16);box(g,trim,x+1,-6,2,12);
  }
  place(g,d,0,0,big?1.24:1.09);bit(g,big,small);g.restore();
  bolt(g,0,0,9,big);
}
function frame(g,a,t,d,k,small,still){
  var big=a.big,beats=a.beats,b=a.taps[a.taps.length-1],j=b?b.j:0;
  if(!a.end&&j+1<beats.length&&t>=beats[j])j++;
  var f=ramp((t-(beats[j-1]||0))/(beats[j]-(beats[j-1]||0)));
  var open=still?1:out((t+.035)/.23),retire=still?0:ramp((d-.05)/.43);
  place(g,0,-7,0,(.45+.55*open)*(1-.36*retire));
  var rise=still?1:ramp((t-.03)/.26),lean=still?0:sin(f*pi);
  if(rise>0){
    place(g,0,27+26*(1-rise)+3*k,.06*a.s*lean,.54*rise);
    g.beginPath();g.rect(-62,-160,124,116);g.clip();
    D.ultfx.ramBody(g,lean>.62);
    g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var both=j===beats.length-1,side=s*a.s,lead=side===(j%2?1:-1);
    var drop=still?.48:a.end?1:both||lead?ramp((f-.22)*1.4):j?1-ramp(f*1.65):0;
    var n=big?4:2;
    place(g,0,0,0,1);g.scale(s,1);
    for(var i=n-1;i>=0;i--){
      var angle=-1.16+i*.34+(1-open)*1.46+.09*drop+.4*retire;
      place(g,9+i*4,-17+i*2,angle,(1.48-i*.09)*(1-retire));
      plate(g,big,small);g.restore();
    }
    var elbow=22+drop*8,ey=-22+drop*4;
    poly(g,ink,[0,-19,elbow,-31,elbow+6,ey+4,7,5,0,1]);
    poly(g,big?navy:wine,[2,-17,elbow,-28,elbow+3,ey+2,6,2,2,1]);
    poly(g,big?ice:gold,[2,-17,elbow,-28,elbow+3,-25,7,-16]);
    if(!small&&drop>.12&&!retire)
      stroke(g,elbow+18,ey-28,elbow+31,ey+30*drop,16,9,trimColor(big),ivory);
    place(g,elbow,ey,-1.08+2*drop+.12*k,big?1:.86);
    ram(g,big,drop,k,small);g.restore();g.restore();
  }
  place(g,0,-16,k*.32,1);bolt(g,0,0,11,big);g.restore();
  g.restore();
}
function trimColor(big){return big?ice:gold;}
function active(v,a){
  var w=v.vu[a.id];return !v.sim.result&&!a.cut&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
// 흙과 파편은 뒷면에 남겨 체력과 타수를 가리지 않는다. 움직이지 않은 적에게는 밀린 자국이 없다.
function ground(g,a,d,small,still){
  var b=a.end,f=still?.85:out((d+.04)/.4);
  if(b.hits.length){
    place(g,a.x,a.y,0,f*(a.big?1:.82));g.scale(1,.56);
    for(var i=0;i<14;i++){
      place(g,0,0,2*pi*i/14,1-i%3*.12);
      poly(g,ink,[7,0,28,-7,36,-3,73,-6,48,1,32,3,26,-2]);
      poly(g,bronze,[27,-6,36,-2,66,-5,32,1]);
      if(!small){
        poly(g,gold,[11,-1,28,-6,34,-2,57,-4,33,0,28,-4]);
        place(g,53,0,d*4,1-ramp(d*2));
        poly(g,ink,[-4,0,-1,-7,5,-2,6,5]);poly(g,steel,[-3,0,-1,-5,5,-1]);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
  for(i=0;i<b.push.length;i++){
    var z=b.push[i],dx=z.tx-z.x,dy=z.ty-z.y,dist=Math.hypot(dx,dy)*(still?1:out((d+.01)/.16));
    place(g,z.x,z.y,Math.atan2(dy,dx),1);
    poly(g,iron,[0,0,dist,-5,dist-3,0,dist,5]);
    poly(g,trimColor(a.big),[0,0,dist,-3,dist-5,0,dist,3]);g.restore();
  }
}
function distribute(g,a,v,d,small){
  var t=ramp((d+.025)/.46);
  for(var i=0;i<a.parts.length;i++){
    var q=a.parts[i],w=v.vu[q.id],r=w&&M.worn(v,w,q.slot);
    if(!r||r.a!==a)continue;
    var atk=q.slot==='rally',s=atk?1:-1,dir=(i%2?1:-1)*s;
    var x=a.x+dir*39,y=a.y-(atk?5:32),tx=w.x*16+8+s*(w.u.face<0?-6:6),ty=w.y*16+8;
    var px=x+(tx-x)*t,py=y+(ty-y)*t-58*t*(1-t);
    if(!small)stroke(g,px,py,x,y,9*dir,5*(1-t),atk?gold:ice,ivory);
    place(g,px,py,s*(1-t)*pi*1.5,.57-.31*t);
    if(atk)bit(g,a.big,true);else plate(g,true,true);g.restore();
  }
}
X.kind('keelForge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!active(v,a))return;
  var b=a.taps[a.taps.length-1],t=v.gclk-a.at,still=v.calmN,small=M.compact(v);
  var d=a.end?v.gclk-a.end.at:0,k=!still&&b?1-ramp((v.gclk-b.at)/.122):0;
  if(d>1.18)return;
  if(a.end){
    g.save();g.globalAlpha*=1-ramp((d-.43)/.74);
    ground(g,a,d,small,still);g.restore();
  }
  if(d<.51){
    place(g,a.x,a.y,0,small?.77:1);g.globalAlpha*=1-ramp((d-.06)/.45);
    frame(g,a,t,d,k,small,still);g.restore();
  }
  if(a.end&&!still&&d<.45)distribute(g,a,v,d,small);
}});
X.kind('keelSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];if(!b||!active(v,a))return;
  var d=v.gclk-b.at,k=v.calmN?.45:out((d+.014)/.17),small=M.compact(v);
  if(d<.24){
    g.save();g.globalAlpha*=1-ramp(d/.24);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i];
      place(g,h.x,h.y,Math.atan2(h.y-a.y+6,h.x-a.x),a.end?1.17:.78);
      poly(g,ink,[1,0,9,-5,7,-2,9+9*k,0,7,2,9,5]);
      poly(g,trimColor(a.big),[1,0,8,-4,6,-1,8+7*k,0,6,1,8,4]);
      poly(g,ivory,[0,0,8+k*4,-1,8,1]);g.restore();
    }
    g.restore();
  }
  if(!a.end||d>.66)return;
  for(i=0;i<a.free.length;i++){
    var w=v.vu[a.free[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    for(var s=-1;s<=1;s+=2){
      var u=v.calmN?.4:ramp(d/.64);
      place(g,w.x*16+8+s*(5+u*6),w.y*16+8-u*10,-s*u,small?.65:1);
      g.globalAlpha*=1-u;g.scale(s,1);
      poly(g,mist,[0,-4,4,-1,4,1,0,4,2,0]);g.restore();
    }
  }
}});
M.solo.spartacus={floor:1,delay:.18,span:.88,
  scene:function(g,p){
    var a=p.keel;if(!a||a.cut||a.end)return;
    var u=out(p.t/.27);
    if(u===1)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y,0,u);g.scale(s,1);g.globalAlpha*=1-u*u;
      poly(g,gold,[0,-3,21,-32,26,-24,46,-39,48,-29,81,-47,44,-23,43,-31,23,-16,21,-23]);
      poly(g,ivory,[2,-6,21,-29,25,-22,45,-36,23,-18,21,-25]);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.keel;if(!a||a.cut||!a.end||v.sim.result)return;
    for(var i=0;i<a.parts.length;i++){
      var z=a.parts[i],w=v.vu[z.id],r=w&&M.worn(v,w,z.slot);if(!r||r.a!==a)continue;
      var s=z.slot==='plate'?-1:1,x=w.x*16+8,y=w.y*16+11,h=sin(pi*t);
      place(g,x,y,0,1);g.scale(s*(w.u.face<0?-1:1),1);
      for(var j=0;j<3;j++){
        place(g,4,-1-j*3,-.14-j*.38,1.03*h*(1-j*.18));
        plate(g,s<0,true);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
