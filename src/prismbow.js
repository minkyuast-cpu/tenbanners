// 각진 수정 조각이 한 쌍의 활채로 맞물린다. 쏜 화살 한 대가 맞은 자리에서 갈라져 빛의 비가 된다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#101838',indigo='#2533ae',blue='#167bff',sky='#50ebff',frost='#d1ffff',
    silver='#aea7ff',iris='#7455f6',white='#ffffff',amber='#ffaf3a',sun='#fff0a0';
function read(c,ev,i){
  var a=c.prism,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  a.end=v.gclk;
  if(!w||w.gone||w.u.side===c.u.side)return;
  a.target=id;a.x=w.x*16+8;a.y=w.y*16+6;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMore'&&h.id===a.id&&h.k==='byAlly')a.extra=true;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.v>0&&h.type===(c.u.dtype||'phys')&&h.by===a.id&&(!h.series||h.series===c.qid))a.hits++;
    if(h.t==='shd'&&h.v>0)a.block=true;
    if(a.big&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power))M.clasp(c,w,'st','mark',clasp);
  }
  if(w.u.veil||!M.visibleCaster(v,a))return;
  if(!a.hits){if(a.block)c.sfx('guard');return;}
  c.boom('iceShot').shake(a.big?.28:.16).stop(a.big?.07:.04);
  if(!c.calm){
    c.light(w.x,w.y,a.big?42:32,sky,.7,.48);
    if(a.big)c.flash(frost,.06);
  }
  c.at(.34,function(){
    if(!M.visibleCaster(v,a)||w.gone||w.u.veil)return;
    c.sfx('iceBreak');
    if(a.extra&&a.hits>1)c.shake(.15);
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('williamtell',big),{guest:'williamtell',own:1,tier:big?5:4,
    motion:big?'은빛 활을 펴고 화살비로 어깨에 표식 달기':'푸른 화살 한 대를 쏴 빛의 비로 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?silver:sky).dim(c.e.dur+.74).sfx('runeTick');
      var mark=c.S.eff.find(function(h){return h.s==='mark';}),tid=M.castTarget(c);
      var a=M.bindCast(c,'prism',read,{big:big,source:c.v,target:tid,victim:c.V.vu[tid],
        ox:c.ux*16+8,oy:c.uy*16+6,x:c.cx*16+8,y:c.cy*16+6,power:mark&&mark.p,
        hits:0,go:c.e.dur*(big?.64:.27),span:c.e.dur});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.at(a.go,function(){
        var w=M.visibleCaster(c.V,a);if(!w||a.end!=null)return;
        a.ox=w.x*16+8;a.oy=w.y*16+6;a.fired=true;c.sfx('arrow');
      });
      c.fx('prismBow',{a:a,dur:a.span+.61});
      c.fx('prismRain',{a:a,dur:a.span+1.14});
    },cancel:M.cancelCast
  });
});
// 시위를 놓은 손이 움직여도 화살 출발점은 바뀌지 않는다. 날아가는 동안에는 표적의 발을 따라간다.
function aim(a,v){
  var u=M.visibleCaster(v,a),w=v.vu[a.target],done=a.end!=null;
  if(!u||a.target&&(!w||w.gone||w.u.veil||w.u.dead&&!done))return;
  var x=done||!w?a.x:w.x*16+8,y=done||!w?a.y:w.y*16+6;
  var ox=a.fired||done?a.ox:u.x*16+8,oy=a.fired||done?a.oy:u.y*16+6;
  return {x:x,y:y,ox:ox,oy:oy,r:Math.atan2(y-oy,x-ox),d:Math.hypot(y-oy,x-ox)};
}
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gem(g,x,y,r,k,b){
  place(g,x,y,r,k);
  poly(g,ink,[0,-10,6,-2,6,2,0,10,-6,2,-6,-2]);
  poly(g,b?iris:blue,[0,-8,5,0,0,8,-5,0]);
  poly(g,b?silver:sky,[0,-8,5,0,0,0,0,8,-5,0]);
  poly(g,white,[0,-8,2,-1,-5,0]);poly(g,b?sun:frost,[1,1,5,0,0,8]);
  g.restore();
}
function shine(g,x,y,k,c){
  poly(g,c,[x-k,y,x-.18*k,y-.18*k,x,y-1.52*k,x+.18*k,y-.18*k,x+k,y,x+.18*k,y+.18*k,x,y+1.52*k,x-.18*k,y+.18*k]);
}
// 은빛 활채가 접힐 때 바깥 날도 같은 경첩을 따라 닫힌다.
function limb(g,b,k,open,small){
  var x=-9-9*k,y=32-4*k;
  poly(g,ink,[-3,2,4,2,9,14,7,19,x+5,y,x+6,y+9,x-3,y+4,x-5,y-3,-1,15]);
  poly(g,indigo,[-2,3,3,3,7,14,5,19,x+3,y,x+4,y+7,x-2,y+3,x-3,y-2,1,15]);
  poly(g,b?silver:sky,[1,3,4,5,7,14,5,19,x+3,y,x+4,y+7,x-2,y+3,2,16]);
  poly(g,white,[4,5,7,14,5,19,x+3,y,4,16]);
  if(b){
    place(g,3,11,.71-.95*open,1);
    poly(g,ink,[-2,-5,7,-3,13,3,13,8,4,19,-10,25,-1,11]);
    poly(g,iris,[0,-4,6,-2,11,3,11,8,3,18,-6,22,2,10]);
    poly(g,silver,[3,0,11,3,11,8,3,18,-6,22,6,9]);
    poly(g,white,[11,3,11,8,3,18,-6,22,9,7]);
    poly(g,sky,[4,4,8,6,2,14]);
    if(!small)gem(g,6,3,-.7,.42,false);
    g.restore();
  }
  gem(g,x,y,-.26,.7,b);
  if(!small){
    gem(g,2,10,-.15,.59,b);
    if(k>.62)shine(g,x,y,6*k,white);
  }
}
function arrow(g,b){
  box(g,-30,-2,24,4,ink);box(g,-30,-1,24,2,sky);box(g,-28,-1,21,1,white);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-29,0,-34,6,-26,6,-19,0]);
    poly(g,b?silver:sky,[-28,0,-32,5,-26,5,-21,0]);
    poly(g,white,[-31,5,-26,5,-21,0]);
    g.restore();
  }
  poly(g,ink,[0,0,-8,-6,-16,-7,-12,0,-16,7,-8,6]);
  poly(g,b?iris:blue,[-1,0,-9,-5,-14,-6,-10,0,-14,6,-9,5]);
  poly(g,b?sun:sky,[-1,0,-9,-5,-14,-6,-10,0,-14,6,-7,2]);
  poly(g,white,[-1,0,-14,-6,-10,0]);
}
// 활채와 깃은 뒤에서 움직인다. 앞쪽의 빛줄기와 달리 얼굴과 숫자를 가리지 않는다.
X.kind('prismBow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,h=aim(a,v);if(!h)return;
  var b=a.big,still=v.calmN,t=still?a.go*.84:v.gclk-a.at,done=a.end!=null;
  var dt=done?v.gclk-a.end:0,small=M.compact(v),z=Math.min(b?1:.82,h.d/43);
  if(dt>.5||still&&done)return;
  var load=t<a.go&&!done,r=t-a.go,open=still?1:out(t/(b?.32:.04))*(1-ramp((dt-.09)/.39));
  var pull=load?ramp(t/a.go):1-out(r/.11),twang=load||still?0:sin(r*61)*5*(1-ramp(r/.32));
  var n=-9-14*pull+twang,scale=z;
  place(g,h.ox,h.oy,h.r,1);g.globalAlpha*=1-ramp((dt-.14)/.35);
  place(g,11,0,0,z);g.scale(1,.55+.45*open);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,n,0,-9-9*pull,32-4*pull,0,2.5,blue,white);
    limb(g,b,pull,open,small);
    if(!small&&load)for(var i=0;i<5;i++){
      var m=(t*2.8+i*.2)%1;
      shine(g,-5+(1-m)*(i%2?23:-27),10+(1-m)*(16+5*i),3*sin(m*pi),i%2?sky:white);
    }
    g.restore();
  }
  box(g,-3,-6,7,12,ink);box(g,-2,-5,4,10,b?amber:blue);box(g,-1,-5,2,10,white);
  g.restore();
  if(!done&&scale>0){
    var q=load?0:ramp(r/(a.span-a.go)),start=11-23*z+30*scale;
    var x=load?11+n*z+30*scale:start+(h.d-start)*q;
    if(q>0)stroke(g,2,0,x,0,0,6,b?iris:blue,sky);
    place(g,x,0,0,scale);arrow(g,b);g.restore();
  }
  g.restore();
}});
// 첫 명중에서만 칼날처럼 빛을 가른다. 곁의 아군 덕분에 한 번 더 맞았다면 금빛으로 한 갈래가 더 벌어진다.
function cut(g,h,t,b,extra){
  var k=1-ramp(t/.32),l=b?34:25;
  if(k<=0)return;
  place(g,h.x,h.y,h.r,1);
  stroke(g,-h.d+4,0,l,0,0,9*k,blue,sky);
  stroke(g,-h.d+7,0,l,0,0,3*k,frost,white);
  if(extra)stroke(g,-l,-18,l,18,0,8*k,amber,sun);
  shine(g,0,0,(b?19:13)*k,b?silver:sky);shine(g,0,0,(b?14:9)*k,white);
  g.restore();
}
// 각 갈래의 끝은 명중 때의 땅에 남는다. 작은 그림에서도 위로 솟은 수정과 내리는 촉이 엇갈려 보이게 한다.
function shower(g,h,t,b,small){
  var n=small?5:b?15:9,up=out(t/.21),fall=ramp((t-.23)/.39),j;
  var x=h.x-9*up,y=h.y-(b?44:35)*up;
  if(fall<1){
    stroke(g,h.x,h.y,x,y,9,4*(1-fall),iris,sky);
    gem(g,x,y,.35+t*5,(b?1.37:1.03)*(1-fall),b);
    if(!small)for(j=-1;j<=1;j+=2){
      var d=out((t-.13)/.32);
      stroke(g,x,y,x+22*j*d,y+8*d,-j*19,3*(1-fall),blue,frost);
      shine(g,x+22*j*d,y+8*d,4*(1-fall),white);
    }
  }
  for(j=0;j<n;j++){
    var q=(t-.19-((j*7)%n)*.35/n)/.23;if(q<0||q>2.2)continue;
    var dx=(j/(n-1)-.5)*(b?54:41),tx=h.x+dx,ty=h.y+6+(j*5%7)-3;
    var k=sat(q),sx=h.x-9+dx*.4,sy=h.y-(b?44:35)-Math.abs(dx)*.36;
    var u=sx+(tx-sx)*k,w=sy+(ty-sy)*k,life=1-ramp((q-1)/1.2);
    place(g,u,w,Math.atan2(ty-sy,tx-sx),life*(b?.72:.57));
    poly(g,j%2?blue:iris,[0,0,-10,4,-8,2,-30,0,-8,-2,-10,-4]);
    poly(g,sky,[0,0,-8,2,-27,0,-8,-2]);poly(g,white,[0,0,-8,-2,-28,0]);
    g.restore();
    if(q>=1)shine(g,tx,ty,life*4,white);
  }
}
X.kind('prismRain',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.end==null||!a.hits||v.calmN)return;
  var h=aim(a,v);if(!h)return;
  var t=v.gclk-a.end;
  cut(g,h,t,a.big,a.extra&&a.hits>1);
  shower(g,h,t,a.big,M.compact(v));
}});
// 표식의 고리는 어깨에 박히고 아래의 작은 수정은 걸음과 충격에 따라 흔들린다.
function clasp(g,a,w,v,front,name,pose,step){
  var walk=v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var kick=v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var hit=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t));
  var t=v.gclk-a.end,sway=v.calmN?0:sin(t*31)*.53*(1-ramp(t/.54));
  place(g,-4+kick-hit,-6+.66*walk-hit,.3*walk+.51*kick-.58*hit+sway,v.calmN?1:.65+.35*out(t/.18));
  poly(g,ink,[1,0,-4,-2,-8,-7,-3,-6,0,-3]);
  poly(g,sky,[0,-1,-4,-3,-7,-6,-3,-5]);
  gem(g,-4,.9,-.48,.45,false);
  gem(g,0,-1,.14,.55,true);
  g.restore();
}
M.solo.williamtell={floor:0,delay:.25,span:.79,
  scene:function(g,p){
    var a=p.prism,w=a&&a.victim,u=a&&a.source;
    if(!u||a.cut||a.end!=null||u.u.veil||u.u.dead||u.gone||!w||w.u.veil||w.gone||w.u.dead)return;
    var k=1-ramp(p.t/a.span),x=w.x*16+8,y=w.y*16+6;
    for(var s=-1;s<=1;s+=2){
      var dx=s*(11+8*k);
      stroke(g,x+dx,y-11,x+dx,y+11,-s*8,2,blue,frost);
      gem(g,x+dx,y,pi*.5,.51,a.big);
    }
  },
  // 화살비의 바깥 두 조각이 표식에 끌려든다. 다른 표식으로 바뀌면 옛 조각이 따라오지 않는다.
  draw:function(g,p,t,v){
    var a=p.prism;if(!a||a.end==null||!M.visibleCaster(v,a))return;
    var w=v.vu[a.target],tag=w&&M.worn(v,w,'seam');if(!tag||tag.a!==a)return;
    var k=ramp(t),lift=sin(t*pi),s=w.u.face<0?-1:1;
    for(var j=-1;j<=1;j+=2){
      var x=a.x+(w.x*16+8-s*5-a.x)*k+j*(22+14*lift)*(1-k);
      var y=a.y+7+(w.y*16-a.y)*k-25*lift;
      stroke(g,x-12*j*lift,y+17*lift,x,y,12*j,4*lift,iris,sky);
      gem(g,x,y,j*(.35+3.3*k),.55+.31*lift,true);
      shine(g,x,y-3,4*lift,white);
    }
  }
};
})(DS);
