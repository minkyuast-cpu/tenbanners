// 얼음 칼날이 지나간 뒤 적의 무기에만 서리가 남는다. 각성의 마지막 조각은 실제로 나은 동료에게 돌아간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,sat=D.stellar.brush.sat,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#131e4c',deep='#253798',lake='#175bdc',blue='#17b5ff',sky='#8cefff',white='#f8ffff',
    iris='#9573ff',mint='#54ffc5',pine='#117d85';
function read(c,ev,i){
  var a=c.iceBrake,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.count++;a.strike=b;
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(a.big&&e.last&&h.t==='heal'&&h.v>0&&!h.drain&&!w.u.dead)a.cooled.push(h.id);
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0)b.hits.push(h.id);
    if(e.last&&h.t==='buff'&&h.s==='atk'&&h.p<0&&!w.u.dead&&w.u.buffs.atk&&
       w.u.buffs.atk.p===h.p&&M.lastBuff(ev,i)){
      M.clasp(c,w,'buffs','atk',frost);
      a.bound.push(h.id);
    }
  }
  if(a.cooled.length)c.sfx('heal');
  if(!b.hits.length)return;
  if(e.last){
    c.boom('iceBreak').shake(a.big?.41:.27).stop(a.big?.075:.05);
    if(!c.calm)c.light(c.cx,c.cy,43,sky,.7,.38);
  }else if(e.t==='beat')c.sfx('freeze').shake(.1);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hitsugaya',big),{tier:big?5:4,guest:'hitsugaya',own:1,
    motion:big?'얼음으로 베고 조각을 동료에게 보내기':'적의 무기에 서리를 입히는 얼음 칼날',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.8:.46).castPose(sky).sfx('freeze');
      var a=M.bindCast(c,'iceBrake',read,{big:big,plan:M.beatTimes(c.S),count:0,cooled:[],bound:[],
        tiles:c.tiles,x:c.cx*16+8,y:c.cy*16+8,sign:c.dx<0?-1:1,span:c.e.dur});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        a.path=D.ultfx.icePath(c,a);a.ox=c.ux*16+8;a.oy=c.uy*16+8;
        c.fx('iceAxle',{a:a,r:59,dur:a.span+1.1});
        c.fx('iceSweep',{a:a,dur:a.span+.81});
      }
    },cancel:M.cancelCast
  });
});
function live(v,a){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
function flake(g,x,y,s,r,col){
  place(g,x,y,r,s);
  poly(g,col,[0,-6,1,-1,4,0,1,1,0,6,-1,1,-4,0,-1,-1]);
  g.restore();
}
// 한쪽만 굽은 푸른 얼음. 투명한 등과 가는 흰 날이 갈라지며 가운데 홈이 빛난다.
function blade(g,x,y,r,z,big,small){
  place(g,x,y,r,z);
  poly(g,ink,[-4,4,-8,-3,-4,-15,-7,-20,1,-38,13,-50,9,-28,12,-31,9,-13,4,-4,5,2,0,8]);
  poly(g,big?iris:lake,[-3,3,-6,-3,-2,-16,-5,-20,2,-37,11,-46,6,-23,10,-28,7,-13,2,-4,3,1,0,6]);
  poly(g,blue,[-5,-3,-2,-16,-5,-20,2,-37,11,-46,2,-27,2,-14,0,2]);
  poly(g,sky,[-6,-3,-2,-16,-5,-20,2,-37,11,-46,-1,-20,1,-17]);
  poly(g,white,[-6,-3,-2,-16,-5,-20,2,-37,11,-46,4,-35,-3,-20,0,-17]);
  poly(g,white,[1,-7,5,-22,10,-28,7,-17,6,-20]);
  poly(g,sky,[-2,2,0,-6,3,-2,0,6]);
  if(!small){
    poly(g,big?mint:white,[-2,-13,1,-17,3,-13,-1,-8]);
    poly(g,deep,[2,-25,7,-37,4,-24,2,-20]);
    flake(g,-3,-20,.95,.28,white);
  }
  g.restore();
}
// 맞은 때에만 한 칸 더 열리며, 마지막에는 걸린 적 주변에서 부서진다.
X.kind('iceAxle',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,age=a.end?v.gclk-a.end.at:0;
  if(age>1)return;
  var t=still?.45:sat((v.gclk-a.at)/a.span),open=still?1:out(t*4),
      q=still?0:ramp(age/.75),z=(small?.58:a.big?1.04:.74)*(.34+.66*open);
  var n=a.big?6:4,spin=still?0:t*.8+.15*a.count+q*.55;
  if(a.path&&!small&&t<.89){
    g.save();
    if(a.big)D.ultfx.iceWings(g,a.path,t/.89,v,a.ox,a.oy);
    D.ultfx.iceDragon(g,a.path,t/.89,v);
    g.restore();
  }
  // 용의 꼬리가 걷힌 자리에 칼날이 차례로 열린다.
  if(a.end&&a.big&&a.end.hits.length&&!small&&age>.14&&age<.95){
    g.save();
    D.ultfx.iceBloom(g,p,(age-.14)/.81,a.x,a.y);
    g.restore();
  }
  if(!small)z*=.22+.78*ramp((t-.56)/.35);
  place(g,a.x,a.y-1,0,z);g.scale(a.sign,.73);
  g.globalAlpha*=1-ramp((age-.17)/(a.big&&!small?.31:.69));
  for(var i=0;i<n;i++){
    var r=spin+2*pi*i/n;
    place(g,0,0,r,1);g.scale(i%2?-1:1,1);
    blade(g,0,-8-17*q,.28*(1-open)+q,.72+.22*sin(pi*t)+q*.21,a.big,small);
    if(!small)stroke(g,-10,-11,-17,-46-17*q,-11,3.8,a.big?iris:lake,sky);
    g.restore();
  }
  g.restore();
}});
function slash(g,x,y,sign,t,size,big,small){
  place(g,x,y,0,size);
  g.scale(sign,1);g.rotate(-.45+.88*t);
  var m=1-ramp((t-.35)/.65);
  g.globalAlpha*=m;
  stroke(g,-11,12,11,-11,6,7,big?iris:lake,sky);
  stroke(g,-12,13,12,-12,4,3,blue,white);
  if(!small){
    flake(g,3,-2,1.2-t*.45,.23,white);
    for(var i=0;i<3;i++){
      var d=(8+8*t)*(i-1),y0=-6-(i%2?17:8)*t+9*t*t;
      place(g,d,y0,i+t*3,1);
      poly(g,sky,[-1,2,-2,-2,1,-6,2,1]);
      poly(g,white,[-1,2,-2,-2,1,-6]);g.restore();
    }
  }
  g.restore();
}
X.kind('iceSweep',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,b=a.strike,clock=v.gclk-a.at;
  // 맞기 전에는 미리 정해진 칸에만 빛을 보낸다. 뒤에는 실제로 맞은 사람이 이동해도 따라간다.
  if(!a.end){
    var prev=a.count?a.plan[a.count-1]:0,next=a.plan[a.count];
    var q=still?.53:ramp((clock-prev)/(next-prev)),s=still?1:a.count%2?-1:1;
    for(var i=0;i<a.tiles.length;i++){
      var c=a.tiles[i],x=c[0]*16+8,y=c[1]*16+8;
      var k=i%2?-s:s,t=1-q;
      place(g,x,y,0,small?.47:a.big?.76:.63);g.scale(k,1);
      stroke(g,-25*t-9,-24*t-11,-10*t,-6*t,1.7,5,blue,white);
      if(!small)flake(g,-25*t-9,-24*t-11,.88,t,white);
      g.restore();
    }
  }
  if(!b)return;
  var elapsed=v.gclk-b.at,h=still?.47:sat(elapsed/(a.end?.44:.205));
  if(h>=1)return;
  for(var j=0;j<b.hits.length;j++){
    var w=v.vu[b.hits[j]];if(!w||w.gone||w.u.veil)continue;
    slash(g,w.x*16+8,w.y*16+7,still?1:(j+a.count)%2?-1:1,h,small?.5:a.end?1.06:.77,a.big,small);
  }
}});
// 무기에 매달린 고드름은 찌를 때 같이 따라가고, 걸을 때 뒤꿈치에서 작은 조각이 떨어진다.
function frost(g,a,w,v){
  var still=v.calmN,small=M.compact(v),l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var step=!still&&w.t<1?sin(pi*w.t):0,turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var remain=sat(w.u.buffs.atk.t/(a.big?10:9)),chill=a.big?iris:blue;
  var hit=still||!w.hit?0:1-ramp(w.hit.t*2);
  place(g,-4,0,.12+.46*step,.76+remain*.31);
  poly(g,ink,[3,0,-5,1,-8,-4,-4,-3,-3,-7]);
  poly(g,chill,[2,-1,-4,0,-6,-3,-3,-2,-3,-5]);
  poly(g,white,[2,-1,-3,-2,-3,-5]);g.restore();
  if(step&&!small){
    stroke(g,-5,1,-11-8*step,0,2,3,blue,white);
    flake(g,-13,1-3*step,.75*step,.32,sky);
  }
  place(g,0,-5,turn,1);
  var d=7+7*h,dy=1+step-3*h;
  if(h)stroke(g,2,1,d+5,dy,-1,4,chill,white);
  place(g,d,dy,.23-.63*h,.7+remain*.32+.2*hit+.27*h);
  poly(g,ink,[-5,1,-4,-4,1,-7,5,-4,5,0,2,5,0,1,-3,6]);
  poly(g,chill,[-4,1,-3,-4,1,-6,4,-3,4,0,2,3,0,0,-3,4]);
  poly(g,sky,[-4,1,-3,-4,1,-6,4,-3,0,-2,-3,4]);
  poly(g,white,[-3,-4,1,-6,4,-3,1,-4,0,-2,-1,-4]);
  if(a.big&&remain>.38)blade(g,2,-1,.83,.21,true,true);
  if(!small)flake(g,1,-1,.55+.33*hit+.55*h,.25,white);
  g.restore();g.restore();
}
M.solo.hitsugaya={floor:0,delay:.09,span:1.03,
  scene:function(g,p){
    var a=p.iceBrake;if(!a||a.cut||a.end)return;
    var k=sin(pi*p.h);
    place(g,p.x,p.y+3,0,.56+.36*k);g.scale(a.sign,1);
    stroke(g,-7,1,-17,-34,-11,5,blue,white);
    blade(g,-9,2,.55-1.54*k,.75,a.big,true);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.iceBrake;if(!a||!a.end||!live(v,a))return;
    var small=M.compact(v),i,w;
    for(i=0;i<a.bound.length;i++){
      w=v.vu[a.bound[i]];
      var r=w&&M.worn(v,w,'smudge');if(!r||r.a!==a)continue;
      var q=sin(pi*sat(t*1.54));if(q<.01)continue;
      for(var s=-1;s<=1;s+=2)blade(g,w.x*16+8+s*6,w.y*16+14,s*(.22+.71*q),q*(small?.25:.52),true,true);
    }
    for(i=0;i<a.cooled.length;i++){
      w=v.vu[a.cooled[i]];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      var x=w.x*16+8,y=w.y*16+7,u=ramp((t-.035*(i%4))/.52),h=sin(pi*u);
      var dx=a.x+(x-a.x)*u,dy=a.y+(y-a.y)*u-19*h;
      if(u<1){
        stroke(g,dx,dy,dx+10*a.sign,dy-4,4,5,pine,mint);
        flake(g,dx,dy,1.4,u*pi,white);
      }else{
        place(g,x,y,0,.68+out((t-.52)*2)*.67);
        stroke(g,-12,2,12,2,13,5,pine,mint);
        stroke(g,-10,-2,10,-2,12,3,mint,white);
        flake(g,-10,-3,1,.18,white);g.restore();
      }
    }
  }
};
})(DS);
