// 불칼이 돈 자리에서 불기둥이 선다. 도발은 칼에, 막아 낼 수 있는 양은 팔에 따로 남긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#210f22',rust='#9c2525',red='#e42a17',fire='#ff6716',gold='#ffb322',
    light='#ffeb78',hot='#fffddb',silver='#bfd6dd';
function read(c,events,i){
  var a=c.forge,v=c.V,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  // 밀려난 자리와 검이 닿은 자리는 다르다. 방패가 전부 막았거나 벽에 걸린 때도 구별한다.
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(e.last){
      if(h.t==='taunt')M.readTaunt(c,h,ids,sword);
      if(h.t==='buff'&&h.id===a.id&&h.s==='shd'&&M.lastBuff(events,i))M.ward(c,w,h,guard);
      if(a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0&&w&&w.u.side===c.u.side)a.gifts.push(h.id);
    }
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push(h.id);
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(e.t!=='beat')return;
  if(!e.last){
    c.sfx('fireRoar').shake(a.big?.2:.14);
    if(a.big&&e.i===c.S.beats.length-2){a.open=b.at;c.sfx('ichigoRoar');}
    return;
  }
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  c.boom('fireRoar').shake(a.big?.45:.28).stop(a.big?.09:.06).light(e.from[0],e.from[1],44,light,.75,.3);
  if(a.big&&!v.calmN)c.flash(light,.08);
  if(worn(v,a,'vow'))c.sfx('shield');
}
function worn(v,a,slot){
  var w=M.visibleCaster(v,a),r=w&&M.worn(v,w,slot);
  if(r&&r.a===a)return w;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rengoku',big),{guest:'rengoku',tier:big?5:4,own:1,
    motion:big?'불칼 두 자루를 호랑이 이빨처럼 맞물리기':'불칼을 돌려 둘레에 불기둥 세우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.5).castPose(red).sfx('charge').light(c.ux,c.uy,35,fire,.6,.34);
      var turn=big?c.S.beats[c.S.beats.length-2]:c.e.dur;
      var a=M.bindCast(c,'forge',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,
        turn:turn,bite:c.e.dur-turn,taps:[],calls:[],push:[],gifts:[],owner:c.u});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('emberBed',{a:a,dur:c.e.dur+1.5});c.fx('emberSteel',{a:a,dur:c.e.dur+1});
    },cancel:M.cancelCast
  });
});
// 칼끝과 송곳니의 한쪽 날은 흰 쇠, 다른 쪽은 아직 식지 않은 쇠다.
function blade(g,b,small){
  poly(g,ink,[-9,-2,3,-2,7,-5,17,-4,29,-6,37,-12,34,-3,28,2,18,5,6,5,3,2,-9,2,-11,0]);
  poly(g,rust,[4,-1,8,-4,18,-3,29,-5,35,-10,31,-3,21,2,5,4]);
  poly(g,fire,[5,-1,18,-2,14,0,27,-3,24,-1,34,-8,27,1,18,4,5,4]);
  poly(g,light,[5,1,18,1,28,-2,35,-9,27,1,18,4,5,4]);
  poly(g,hot,[7,3,21,1,28,-1,36,-10,28,1,19,4,7,4]);
  if(!small){
    poly(g,ink,[8,-2,16,-2,10,0,14,1,6,1]);poly(g,fire,[-10,0,-8,-1,1,-1,1,1,-8,1]);
    poly(g,gold,[-11,0,-9,-3,-7,0,-9,3]);
  }
  poly(g,ink,[-2,-4,0,-9,7,-13,5,-6,7,-2,5,3,8,9,2,7,-2,3]);
  poly(g,b?gold:red,[-1,-3,1,-8,6,-11,3,-6,6,-2,3,3,6,7,0,3]);
  poly(g,light,[1,-8,6,-11,3,-6,0,-3]);
  poly(g,ink,[-1,0,2,-4,5,0,2,4]);
  poly(g,hot,[0,0,2,-2,4,0,2,2]);
}
// 불꽃은 밑동이 먼저 퍼지고, 바깥 혀와 안쪽 흰 불은 다른 속도로 접힌다.
function plume(g,x,y,angle,width,height,t){
  if(height<.1||width<.1)return;
  place(g,x,y,angle,1);g.scale(width/10,height/30);
  var u=sin(t)*3,k=cos(t*.73)*3;
  poly(g,red,[-3,0,-8,-6,-7,-12,-9,-22+u,-3,-17,-4,-24,u,-34,2,-23,5,-19,8,-24+k,7,-13,9,-9,6,-2,2,0]);
  poly(g,fire,[-4,-1,-7,-9,-5,-13,-7,-18+u,-2,-14,-3,-20,u,-30,1,-18,4,-14,7,-20+k,6,-10,7,-7,4,-1]);
  poly(g,gold,[-4,-1,-6,-6,-4,-12,-2,-9,k*.55,-23,2,-12,5,-15,4,-10,6,-7,3,-1]);
  poly(g,hot,[-2,0,-4,-5,-2,-4,0,-14+k,2,-6,4,-9,3,-2,1,0]);g.restore();
}
// 칼자루의 두 쇠판이 벌어지고 경첩을 축으로 아랫날이 먼저 닫힌다.
function jaws(g,open,small){
  for(var i=0;i<3;i++)plume(g,-13,3-i*7,-1.22+i*.13,9,30+9*sin(i*4+open*2),i+open*6);
  place(g,-11,0,.14+.48*open,1);
  poly(g,ink,[-9,-5,15,3,31,1,36,-5,38,3,34,10,14,13,-6,9]);
  poly(g,rust,[-5,0,17,5,32,3,36,0,33,9,14,11,-3,8]);
  poly(g,fire,[-4,4,20,7,34,4,31,8,14,10,-5,7]);
  poly(g,hot,[7,2,24,4,31,-3,30,6,19,7]);
  g.restore();
  place(g,-11,0,-.17*open,1);
  poly(g,ink,[-20,-4,-13,-17,-18,-28,-11,-25,-9,-31,0,-30,7,-23,22,-22,29,-17,32,-11,42,-8,39,0,32,5,14,2,9,8,1,13,-15,10,-10,5,-22,7,-15,0]);
  poly(g,rust,[-16,-5,-10,-16,-14,-24,-8,-20,-7,-28,-1,-28,6,-21,21,-20,27,-16,31,-9,39,-7,36,0,29,3,14,0,2,11,-12,9,-7,2,-18,5,-12,-2]);
  poly(g,fire,[-14,-5,-9,-14,3,-19,21,-20,26,-16,30,-9,38,-7,30,0,15,-3,2,9,-7,8,-1,1,-15,3,-7,-5]);
  poly(g,gold,[-6,-16,3,-21,21,-20,26,-16,30,-8,37,-7,31,-2,9,-7,1,3,-3,5,-1,-3,-11,-1,0,-10]);
  poly(g,light,[-6,-27,-1,-28,6,-21,0,-20]);
  poly(g,ink,[-4,-24,0,-26,3,-21,-4,-19]);
  poly(g,ink,[5,-22,13,-22,9,-17,6,-10,6,-17,1,-14]);
  poly(g,ink,[18,-21,22,-20,15,-16,13,-13,13,-16]);
  poly(g,ink,[8,-15,18,-12,26,-14,24,-10,19,-7,10,-7,14,-9]);
  poly(g,hot,[14,-12,24,-12,20,-9,17,-9]);
  poly(g,ink,[-10,-13,4,-12,-1,-8,-5,-6,-2,-10]);
  poly(g,ink,[-8,-4,4,-7,2,-3,-4,2,-1,-3]);
  poly(g,ink,[8,-4,16,-6,12,0,7,3]);
  poly(g,light,[19,-5,24,-6,32,-5,37,-3,32,2,23,1,16,-2]);
  poly(g,ink,[33,-7,41,-8,38,-3,35,-2]);
  poly(g,ink,[24,0,34,-1,32,7,25,14,26,7]);
  poly(g,silver,[26,0,33,-1,31,6,27,11,28,5]);
  poly(g,hot,[29,0,33,-1,31,6,27,11,30,5]);
  if(!small){
    poly(g,hot,[18,-1,23,1,20,5]);poly(g,hot,[5,-20,8,-22,21,-21,25,-18,18,-20]);
    poly(g,ink,[25,-12,29,-11,29,-9,26,-8]);
  }
  g.restore();
  place(g,-11,1,open*.7,.98);
  poly(g,ink,[-7,-3,-2,-7,4,-6,8,0,4,6,-3,7,-7,3]);
  poly(g,gold,[-5,-2,-1,-5,3,-4,6,0,3,4,-2,5,-5,2]);
  poly(g,rust,[-4,0,0,-4,4,0,0,4]);
  poly(g,hot,[-2,0,0,-3,2,0,0,3]);g.restore();
}
// 칼끝이 지나간 자리를 바깥쪽부터 걷는다. 안쪽 여백을 남겨 누가 둘러싸였는지 보인다.
function sweep(g,ang,span,r,small){
  var n=small?13:24;
  for(var k=0;k<3;k++){
    var len=span*(1-k*.11),w=13-k*4;
    g.beginPath();
    for(var j=0;j<=n;j++){
      var t=j/n,a=ang-len*t,f=sin(pi*t),h=r+(k?1-k:j%3===1?7:2)*f;
      g.lineTo(cos(a)*h,sin(a)*h);
    }
    for(j=n;j>=0;j--){
      t=j/n;a=ang-len*t;h=r-w*sin(pi*(.23+t*.77));
      g.lineTo(cos(a)*h,sin(a)*h);
    }
    g.closePath();g.fillStyle=k===0?red:k===1?gold:hot;g.fill();
  }
}
function spin(g,a,t,still,small){
  var b=a.big,q=sat(t/a.turn),angle=still?-.84:-2.46+(.75*q+.25*q*q)*pi*(b?5.78:4.42);
  var r=b?43:37,s=still?1:out(t/.16),f=still?0:out(t/.35);
  g.save();g.scale(a.s,1);
  if(f){
    g.save();g.scale(1,.69);
    sweep(g,angle-.15,pi*f*(b?1.24:1.04),r,small);
    if(b&&!small)sweep(g,angle+pi-.15,pi*f*.55,r-2,true);
    g.restore();
  }
  var x=cos(angle),y=sin(angle),z=(.55+.45*s)*(b?1:.87);
  place(g,8*x,6*y,Math.atan2(.69*y,x)+.21,z*(.72+.28*Math.abs(x)));blade(g,b,small);g.restore();
  if(b&&(!small||still)){
    place(g,-8*x,-6*y,Math.atan2(-.69*y,-x)+.21,.85);blade(g,b,true);g.restore();
  }
  g.restore();
}
// 땅의 쇳빛은 검을 휘둘렀던 곳에, 불이 끌린 자국은 실제 밀린 칸까지만 그린다.
X.kind('emberBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.end)return;
  var t=v.gclk-a.end.at,still=v.calmN,small=M.compact(v),k=still?1:out(t/.19),r=k*(a.big?41:34);
  if(t>=1.36)return;
  g.save();g.globalAlpha*=1-ramp((t-.52)/.84);
  g.save();g.globalAlpha*=.59;P.oval(g,a.x,a.y+5,r,r*.6,ink);g.restore();
  var heat=1-ramp(t/.76);
  if(heat&&!still){
    g.globalAlpha*=heat;
    for(var i=0;i<a.push.length;i++){
      var h=a.push[i];
      stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,3,6*heat,rust,gold);
    }
    place(g,a.x,a.y+5,0,1);g.scale(1,.6);
    sweep(g,1.45,pi*1.97,r+6*t,small);g.restore();
    if(!small)for(i=-1;i<=1;i+=2)plume(g,a.x+i*r*.63,a.y-10,.18*i,7,23*heat*k,t*13+i);
  }
  g.restore();
}});
X.kind('emberSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),b=a.big,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  var x=a.end?a.x:w.x*16+8,y=a.end?a.y:w.y*16+8;
  if(d>.94)return;
  var last=a.taps[a.taps.length-1];
  if(d<0&&(a.open==null||still)){
    place(g,x,y-1,0,1);spin(g,a,t,still,small);g.restore();
  }
  if(!still&&a.open!=null&&d<.33){
    var u=sat((v.gclk-a.open)/a.bite),rise=out(u*2.4),fall=d<0?ramp((u-.59)/.41):1;
    var close=d<0?1-ramp((u-.72)/.31):0,back=ramp((d-.12)/.21),s=a.s;
    place(g,x+s*(-21+9*rise+22*fall),y-6-20*rise+17*fall-9*back,0,(small?.88:1.17)*(.46+.54*rise)*(1-.26*back));
    g.globalAlpha*=1-back;g.scale(s,1);g.rotate(-.32+.26*rise+.28*fall);
    jaws(g,close,small);g.restore();
  }
  if(!still&&last&&v.gclk-last.at<.138){
    var k=1-(v.gclk-last.at)/.138;
    for(var j=0;j<last.hits.length;j++){
      var target=v.vu[last.hits[j]];if(!target||target.gone||target.u.veil)continue;
      place(g,target.x*16+8,target.y*16+7,(a.taps.length%2?.64:-.64),k*(small?.57:.79));
      stroke(g,-11,1,12,-1,1,4,fire,hot);g.restore();
    }
  }
  if(d<0)return;
  // 수직으로 솟는 불기둥과 낮게 갈라지는 이빨 자국. 위로 튄 쇳가루는 불보다 늦게 떨어진다.
  var n=small?4:6;
  for(var i=0;i<n;i++){
    var side=i%2?1:-1,j0=Math.floor(i/2),age=still?.27:sat((d-j0*.038)/.78);
    var grow=out(age*4)*(1-ramp((age-.39)/.61)),offset=j0?j0===1?24:12:34;
    var px=x+side*(b?1.14:1)*offset,py=y+(j0?j0===1?17:25:6);
    var lean=still?0:side*((b?.54:.24)-.11*j0+.08*sin(age*7+i));
    if(still)grow*=1-ramp((d-.25)/.31);
    plume(g,px,py,lean,8*grow,grow*((b?27:34)-6*j0),age*14+i);
    if(!small&&!still){
      var u0=sat(d/.94),h0=4*u0*(1-u0),fx=px+side*(12+j0*3)*u0,fy=py-(22+9*cos(i*4))*h0;
      place(g,fx,fy,side*u0*5,(1-u0*u0)*1.3);
      poly(g,gold,[-2,0,0,-4,2,0,0,2]);poly(g,hot,[0,-3,2,0,0,1]);g.restore();
    }
  }
}});
// 도발이 남은 동안만 불칼이 평타 방향을 따라간다. 맞을 때는 칼등을 세워 몸으로 당긴다.
function sword(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,atk=l?sin(pi*sat(l.t)):0;
  var stepY=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var r=h.angle-1+.2*stepY-.56*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-r+.21;
    r+=Math.atan2(sin(aim),cos(aim))*atk;
  }
  place(g,h.x-hit,h.y+.57*stepY,r,h.z*(a.big?.35:.31)*(1+.31*atk));
  if(atk&&!M.compact(v))stroke(g,5,-21*atk,34,-6,6,12*atk,red,light);
  blade(g,a.big,true);g.restore();
}
// 방패가 받아 낸 순간에는 방패만 앞으로 돌고, 남은 양에 맞춰 가운데 쇳빛이 식는다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,left=sat(r.shd.p/r.full),still=v.calmN;
  var stop=still||r.block==null?0:1-ramp((v.gclk-r.block-.05)/.25);
  var lift=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var attack=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-4+8*stop+2*attack,-4+lift*.6-stop,-.11-.4*lift+.55*stop,.29+.086*left+.17*stop);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[-1,-11,5,-12,9,-16,10,-4,8,5,0,14,-1,13]);
    poly(g,rust,[-1,-10,5,-10,8,-13,8,-2,6,5,0,11,-1,10]);
    poly(g,a.big?gold:fire,[-1,-10,5,-10,8,-13,7,-5,-1,-2]);
    poly(g,light,[0,-10,5,-10,8,-13,6,-8,0,-7]);
    poly(g,silver,[8,-4,7,4,0,12,0,9,5,3]);g.restore();
  }
  poly(g,ink,[-6,-2,0,-8,6,-2,0,8]);poly(g,stop?hot:gold,[-4,-2,0,-3-4*left,4,-2,0,6*left]);
  if(stop&&!M.compact(v))for(s=-1;s<=1;s+=2)stroke(g,2,0,18,s*16,-3*s,6*stop,fire,hot);
  g.restore();
}
M.solo.rengoku={floor:1,delay:.22,span:.71,
  scene:function(g,p){
    var a=p.forge;if(!a||a.end||a.cut||a.owner.dead||a.owner.veil)return;
    var r=(a.big?39:33)*(.73+.27*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-r,p.y,p.x+r,p.y,s*r,5,rust,fire);
  },
  draw:function(g,p,t,v){
    var a=p.forge;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    // 두 이빨은 남은 보호막으로 접힌다. 게이지가 정말 오른 동료에게만 불씨가 간다.
    var w=worn(v,a,'vow'),x=a.x,y=a.y,k=ramp(t),h=sin(pi*k),i;
    if(w)for(i=-1;i<=1;i+=2){
      var dx=w.x*16+8-(w.u.face<0?-4:4)-x,dy=w.y*16+9-y;
      place(g,x+i*35*(1-k)+dx*k,y+5+dy*k-21*h,i*(2.3*k-1.1),.92-.56*k);
      poly(g,rust,[-5,-8,6,-10,4,5,0,13,-4,4]);poly(g,gold,[-4,-7,5,-8,3,5,0,11]);
      poly(g,hot,[2,-6,5,-8,3,5,0,10]);g.restore();
    }
    for(i=0;i<a.gifts.length;i++){
      var m=v.vu[a.gifts[i]];if(!m||m.gone||m.u.dead||m.u.veil)continue;
      var xx=x+(m.x*16+8-x)*k,yy=y+(m.y*16+5-y)*k-17*h;
      plume(g,xx,yy,-.4,4*h,10*h,t*9+i);
    }
  }
};
})(DS);
