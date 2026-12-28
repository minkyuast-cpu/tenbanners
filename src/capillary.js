// 핏방울을 한 점에 눌러 모으는 짧은 촉과, 양쪽 핏줄을 당겨 한 발만 놓는 큰 활.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin;
var ink='#1c102b',claret='#72123c',ruby='#c00f46',red='#ff2446',pink='#ff8591',cream='#ffe1c1',white='#fffef2';
var brass='#be4b24',gold='#ffb129',sun='#fff59a',gun='#484264',steel='#949cbc',ice='#c3f6ff';
function onLine(a,u){
  for(var i=0;i<a.tiles.length;i++)if(a.tiles[i][0]===u.x&&a.tiles[i][1]===u.y)return true;
  return false;
}
function read(c,ev,i){
  var a=c.capillary,e=ev[i],v=c.V,ids=e.ids||[],seen=Object.create(null);
  if(!e.last||a.cut||a.shot)return;
  a.shot={at:v.gclk,hits:[],pins:[]};
  var b=a.shot;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u===c.u)continue;
    var ally=w.u.side===c.u.side;
    if(!ally&&ids.indexOf(h.id)<0)continue;
    // 줄에 서 있는 동료가 실제로 다쳤을 때만 노란 조각을 튀긴다. 반사와 보호막이 다 받은 피해는 뺀다.
    if(h.t==='hit'&&h.type==='phys'&&h.v>0&&!seen[h.id]){
      if(ally?h.by||!onLine(a,w.u):h.by!==a.id)continue;
      seen[h.id]=true;
      b.hits.push({id:h.id,ally:ally,x:w.x*16+8,y:w.y*16+5});
    }
    if(a.big&&!ally&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',barb);
      b.pins.push({id:h.id,x:w.x*16+8,y:w.y*16+5});
    }
  }
  if(!M.visibleCaster(v,a))return;
  c.sfx(a.big?'arrow':'slash');
  if(b.hits.length){
    c.boom(a.big?'boom':'water').shake(a.big?.35:.19).stop(a.big?.066:.03);
    if(!v.calmN){
      var z=b.hits[0];
      c.light((z.x-8)/16,(z.y-5)/16,a.big?44:32,a.big?pink:red,.63,.36);
    }
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kamo',big),{guest:'kamo',own:1,tier:big?5:4,
    motion:big?'핏줄을 당겨 화살 한 발로 표식 남기기':'핏방울을 한 점에 눌러 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.64:.33).castPose(pink);
      if(big)c.sfx('charge');
      // 쏠 때 옆으로 걸어도 처음 조준한 열과 지도 안 마지막 칸은 바뀌지 않는다.
      var f=c.e.from||[c.ux,c.uy],q=c.tiles[c.tiles.length-1]||f,dx=q[0]-f[0],dy=q[1]-f[1];
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'capillary',read,{source:c.v,big:big,x:f[0]*16+8,y:f[1]*16+5,
        angle:Math.atan2(dy,dx),len:Math.hypot(dx,dy)*16,tiles:c.tiles,power:mark&&mark.p,wait:c.e.dur});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('capillary',{a:a,dur:a.wait+.84});
      c.fx('rubyNeedle',{a:a,dur:a.wait+.88});
    },cancel:M.cancelCast
  });
});
function vein(g,x,y,u,v,w,c){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
function stone(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-7,0,-5,-6,1,-8,7,-3,7,3,1,8,-5,6]);
  poly(g,claret,[-5,0,-4,-5,1,-6,5,-3,5,3,1,6,-4,5]);
  poly(g,red,[-5,0,-4,-5,1,-6,5,-3,3,2,-2,4]);
  poly(g,pink,[-5,0,-4,-5,1,-6,3,-3,-2,1]);
  poly(g,white,[-4,-2,-3,-5,0,-5,-1,-2]);g.restore();
}
function flash(g,x,y,r,k,c){
  place(g,x,y,r,k);poly(g,c,[-11,0,-2,-2,0,-12,2,-2,11,0,2,2,0,12,-2,2]);
  poly(g,white,[-7,0,-1,-1,0,-10,1,-1,7,0,1,1,0,10,-1,1]);g.restore();
}
// 누름판이 서로 닿을 때 안쪽 홈에서 가느다란 촉이 나온다.
function press(g,q,k,small){
  for(var s=-1;s<=1;s+=2){
    place(g,-18,0,0,1);g.scale(1,s);
    var y=7+10*(1-q)+6*k;
    if(!small){
      stroke(g,-23,y+11,0,0,-5,6*(.38+q),ruby,pink);
      stroke(g,-26,y+3,-13,y+5,-3,4,red,cream);
    }
    place(g,0,y,.38*(1-q)-.28*k,1);
    poly(g,ink,[-21,7,-15,-3,6,-5,18,-2,22,4,7,3,1,8,-11,8,-5,2,-13,2]);
    poly(g,gun,[-18,5,-14,-2,6,-4,17,-1,19,2,6,1,0,6,-8,6,-2,1,-13,1]);
    poly(g,steel,[-14,-2,6,-4,17,-1,6,-1,-12,0]);
    poly(g,ice,[0,-3,6,-4,17,-1,5,-2]);
    poly(g,ruby,[3,0,6,1,0,6,-8,6,-4,3]);
    poly(g,pink,[-6,5,-2,2,4,1,0,3]);g.restore();g.restore();
  }
  stone(g,-18-5*k,0,0,.9+.51*(1-q)-.64*k);
  if(!k)flash(g,-12,0,0,.34+.42*q,pink);
}
// 시위 끝과 활고자를 한 좌표에 고정한다. 가운데로 흘러드는 붉은 마디가 시위를 놓은 뒤에는 양쪽으로 물러난다.
function limb(g,s,q,nock,small){
  g.save();g.scale(1,s);
  var x=-14-12*q,h=46-6*q,k=4-6*q;
  vein(g,nock,0,x,h,2.5,ink);vein(g,nock,0,x,h,1.17,sun);
  if(!small){
    stroke(g,x-14,h-3,x,h,-6,5,claret,red);
    stroke(g,x-15,h-12,x+4,h-4,-4,5,red,cream);
    var f=.15+.76*q;
    stone(g,x+(nock-x)*f,h*(1-f),.47,.42);
  }
  poly(g,ink,[-9,0,k,0,k+4,12,k+2,22,x+5,h-2,x-2,h+4,x-6,h-2,x-1,h-14,-11,17]);
  poly(g,claret,[-7,0,k-1,0,k+2,12,k,21,x+3,h-3,x-2,h+2,x-4,h-2,x+1,h-14,-9,17]);
  poly(g,red,[-6,0,k-1,0,k+2,12,k,21,x+3,h-3,x-2,h+2,x+3,h-12,-6,15]);
  poly(g,cream,[k,5,k+2,12,k,21,x+3,h-3,k-2,20]);
  poly(g,ink,[k-4,22,k+5,10,k+11,6,k+7,24,x,h+4,x+7,h-10]);
  poly(g,brass,[k-2,22,k+5,12,k+9,10,k+5,23,x+3,h,k,26]);
  poly(g,gold,[k+9,10,k+5,23,x+3,h,k+2,23]);
  poly(g,sun,[k+9,10,k+5,23,k+2,25,k+5,17]);
  poly(g,ink,[x-5,h-4,x+5,h-6,x+2,h+1,x-8,h+5]);
  poly(g,gold,[x-4,h-3,x+3,h-4,x,h,x-5,h+2]);
  if(!small)stroke(g,k-3,14,x,h-9,3,3,red,pink);
  stone(g,k-4,13,.28,.91);
  g.restore();
}
function arrow(g,x,large){
  place(g,x,0,0,large?1:.74);
  poly(g,ink,[-48,-1,-43,-6,-31,-5,-25,-2,-16,-2,-19,-8,-6,-5,0,0,-6,5,-19,8,-16,2,-25,2,-31,5,-43,6,-48,1]);
  poly(g,ruby,[-46,0,-42,-4,-33,-4,-28,-1,-11,-1,-11,1,-28,1,-33,4,-42,4]);
  poly(g,cream,[-45,0,-33,-1,-10,-1,-12,1,-33,1]);
  for(var j=-1;j<=1;j+=2){
    poly(g,j<0?red:claret,[-16,j*6,-6,j*4,-1,0,-10,0]);
    poly(g,j<0?white:pink,[-16,j*6,-6,j*4,-1,0,-8,j*3]);
    poly(g,large?gold:ice,[-43,0,-38,j*4,-35,j*4,-39,0]);
  }
  g.restore();
}
// 당기는 동안 깃과 촉이 한 몸으로 뒤로 물러난다. 관통한 뒤에도 활만 반동으로 떤다.
function bow(g,q,d,loose,small,still){
  var pull=loose?(still?0:Math.cos(55*d)*Math.exp(-11*d)):q,nock=-39-7*pull;
  limb(g,1,pull,nock,small);limb(g,-1,pull,nock,small);
  if(!loose)arrow(g,nock+47,true);
  if(!small&&!loose)flash(g,nock+34,0,.1,.52+.38*q,sun);
}
X.kind('capillary',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var calm=v.calmN,small=M.compactCast(v),b=a.shot,d=b?v.gclk-b.at:0;
  if(b&&d>.72)return;
  var q=calm?1:ramp((v.gclk-a.at)/a.wait);
  var k=!b?0:calm?1:out(d/.12);
  place(g,a.x,a.y,a.angle,1);
  if(!calm&&b)g.globalAlpha*=1-ramp((d-.28)/.44);
  if(a.big)bow(g,q,d,!!b,small,calm);
  else press(g,q,k,small);
  if(b&&a.len>0){
    var u=calm?.4:out(d/.63),w=(a.big?5:3)*(1-u);
    for(var s=-1;s<=1;s+=2){
      stroke(g,6,s*2,a.len,0,s*u*25,w,claret,red);
      if(!small)stroke(g,a.len*.21,s*7*u,a.len*.8,s*4*u,s*u*21,w,ruby,pink);
    }
  }
  g.restore();
}});
// 노란 조각은 아군을 스친 자리. 표식을 남기는 붉은 가시와 모양으로도 구별한다.
function nick(g,h,d,big,small,calm){
  var q=calm?.25:out(d/.32),fade=calm?1:1-ramp((d-.1)/.32);
  if(fade<=0)return;
  place(g,h.x,h.y,0,fade);
  if(h.ally){
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(j,1);g.translate(2+5*q,0);
      poly(g,ink,[-3,-7,2,-6,6,0,2,6,-3,7,1,0]);
      poly(g,gold,[-1,-5,1,-5,5,0,1,5,-1,5,2,0]);
      poly(g,sun,[-1,-5,1,-5,5,0,3,0]);g.restore();
    }
  }else{
    flash(g,0,0,.58,(big?1.34:1.02)*(1-.7*q),big?sun:pink);
    if(!small)for(var s=-1;s<=1;s+=2){
      stroke(g,-s*2,0,s*(5+5*q),s*(11+6*q),s*2,4*fade,ruby,cream);
    }
  }
  g.restore();
}
X.kind('rubyNeedle',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.shot;if(!b||!M.visibleCaster(v,a))return;
  var calm=v.calmN,small=M.compactCast(v),d=v.gclk-b.at;
  if(d>.59)return;
  var t=calm?.22:sat(d/.59),tail=5+(a.len-5)*ramp((t-.29)/.68);
  if(a.len>tail){
    place(g,a.x,a.y,a.angle,1);
    var k=(a.big?7:4)*(1-t);
    g.globalAlpha*=1-ramp((t-.37)/.56);
    stroke(g,tail,0,a.len,0,0,k*1.8,claret,ruby);
    stroke(g,tail,0,a.len,0,0,k,red,pink);
    vein(g,tail,0,a.len,0,1.6,white);
    if(a.len>19){
      var z=1-ramp((t-.17)/.42);
      place(g,a.len,0,0,z*Math.min(1,(a.len-5)/48));
      arrow(g,0,a.big);g.restore();
    }
    g.restore();
  }
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y))nick(g,h,d,a.big,small,calm);
  }
}});
// 각성한 화살의 남은 촉. 두 가닥의 실을 걸음에는 풀고, 공격하거나 맞으면 서로 반대로 당긴다.
function barb(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,lunge=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var k=still?0:1-ramp((v.gclk-a.shot.at-.04)/.51);
  place(g,-2+walk,-1-.85*walk-2*lunge,.17*walk-.37*hit+.26*lunge,.51+.22*hit+.11*k);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var x=10+3*walk*s-3*hit+3*lunge;
    stroke(g,0,0,x,-4,4,4,ruby,pink);
    poly(g,ink,[1,-3,9,-7,5,1,1,4]);
    poly(g,red,[2,-2,7,-5,4,0,2,2]);g.restore();
  }
  poly(g,ink,[0,-9,5,-2,0,6,-5,-2]);poly(g,gold,[0,-7,3,-2,0,4,-3,-2]);
  poly(g,white,[0,-7,0,0,-3,-2]);g.restore();
}
// 쏘아 보낸 화살의 실밥만 거둔다. 정화되거나 다른 표식으로 바뀌면 그 자리를 비운다.
M.solo.kamo={floor:1,delay:.04,span:.85,
  scene:function(g,p){
    var a=p.capillary,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.shot)return;
    var q=sat(p.t/a.wait);
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      var t=a.big?40:26,x=-41+24*q,y=t*(1-q);
      stroke(g,-46,t,x,y,9,5,ruby,pink);
      stone(g,x,y,q,.62-.27*q);g.restore();
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.capillary;if(!a||!a.shot||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.shot.pins.length;i++){
      var h=a.shot.pins[i],w=v.vu[h.id],pin=w&&M.worn(v,w,'seam');
      if(!pin||pin.a!==a||!v.onScreen(w.x,w.y))continue;
      var q=ramp(t*1.34),x=w.x*16+8,y=w.y*16+14;
      for(var s=-1;s<=1;s+=2){
        var u=h.x+s*(4+5*sin(q*pi)),z=h.y-11*(1-q);
        stroke(g,u+(x-u)*q,z+(y-z)*q,x,y,s*(14-10*q),5,ruby,pink);
      }
      flash(g,x,y,.64,.73*sin(pi*t),gold);
    }
  }
};
})(DS);
