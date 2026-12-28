// 숯불 철판. 두 번씩 치며 바닥을 뒤집고, 각성하면 세 번 칠 때마다 재료가 한 겹씩 쌓인다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#160f24',iron='#312345',rim='#585282',steel='#659bc6',ice='#b4eeff',white='#fffdf6';
var coal='#40142a',brick='#962331',red='#f83220',fire='#ff6815',gold='#ffb813',sun='#fff589';
var toast='#a53d12',bread='#ed7919',bun='#ffb43a',honey='#ffdc78',cream='#fff3c1';
var bark='#5b1e19',meat='#974025',sear='#e27839',pine='#0c593a',leaf='#61b719',lime='#cdff49';
function read(c,ev,i){
  var a=c.griddle,v=c.V,e=ev[i],b={at:v.gclk,i:e.i,hits:[],blocks:[]},ids=e.ids||[];
  a.taps.push(b);
  if(e.t==='beat')a.flips.push(b);
  if(e.last)a.end=b;
  // 1초보다 짧아도 그사이 자리가 바뀔 수 있다. 뒤집개는 지금 발밑을, 타격은 튄 순간의 자리를 따른다.
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,ev,i,'atk',carry);
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys'&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(!M.visibleCaster(v,a)||e.t!=='beat')return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('shield');return;}
  if(e.last){
    c.boom(a.big?'slam':'quakeHit').shake(a.big?.43:.3).stop(a.big?.078:.053);
    if(!v.calmN)c.light(e.from[0],e.from[1],a.big?44:36,gold,.76,.38);
  }else c.sfx(e.i%2?'whirl':'slash').shake(.09);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ppopa',big),{guest:'ppopa',tier:big?5:4,own:1,
    motion:big?'다섯 겹 햄버거로 내리누르기':'뒤집개로 불붙은 철판 뒤집기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(gold).sfx('swoosh');
      M.windup(c,'back',big?.21:.1,4);
      var a=M.bindCast(c,'griddle',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,source:c.v,
        s:c.u.face<0?-1:1,span:c.e.dur,times:c.S.beats,count:c.S.tempo.count,taps:[],flips:[],push:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('coalPan',{a:a,dur:a.span+1.08});c.fx('griddle',{a:a,dur:a.span+1.01});
      }
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r){
  poly(g,white,[x-r,y,x-r*.17,y-r*.17,x,y-r*1.25,x+r*.17,y-r*.17,x+r,y,x+r*.17,y+r*.17,x,y+r*1.25,x-r*.17,y+r*.17]);
}
function flame(g,x,y,s,z){
  place(g,x,y,s,z);
  poly(g,brick,[-4,1,-9,-5,-8,-15,-4,-11,0,-25,5,-18,6,-11,10,-14,9,-5,4,1]);
  poly(g,red,[-4,0,-8,-5,-7,-12,-4,-9,0,-23,4,-17,5,-8,9,-12,8,-5,4,0]);
  poly(g,fire,[-4,0,-7,-6,-3,-7,1,-18,3,-12,4,-5,7,-9,5,-2,2,0]);
  poly(g,sun,[-3,0,-4,-4,-2,-3,0,-12,3,-4,2,0]);
  poly(g,white,[-2,0,0,-6,1,0]);
  g.restore();
}
// 칼날의 긴 홈 셋과 손잡이 끝의 고리는 손에 든 작은 뒤집개에도 남긴다.
function spatula(g,big,hot,small){
  var c=big?gold:ice,d=big?bread:steel;
  box(g,ink,-10,-4,20,8);box(g,brick,-8,-2,16,4);box(g,red,-8,-2,16,2);
  box(g,ink,8,-3,16,6);box(g,d,8,-1.6,16,3.2);box(g,white,9,-1.5,13,1.3);
  box(g,ink,-12,-3,5,6);box(g,gold,-11,-2,3,4);box(g,coal,-10,-1,2,2);
  box(g,gold,4,-3,3,6);box(g,sun,4,-3,2,3);
  poly(g,ink,[18,-3,22,-10,43,-14,46,-11,46,11,43,14,22,10,18,3]);
  poly(g,big?toast:rim,[20,-2,23,-8,43,-12,44,-10,44,11,24,8,20,3]);
  poly(g,d,[20,-2,23,-8,43,-12,44,-10,44,7,23,7]);
  poly(g,c,[20,-2,23,-8,43,-12,44,-10,44,3,24,6]);
  poly(g,white,[20,-2,23,-8,43,-12,39,-9,25,-6]);
  for(var j=-1;j<=1;j++){
    box(g,ink,25,j*5-1.4,13,2.8);
    if(!small)box(g,hot?sun:d,26,j*5-1,11,1.1);
  }
  box(g,hot?sun:white,42,-10,2,20);
  if(hot&&!small)glint(g,43,-9,6);
}
// 손바닥이 기울면 쇠판도 기울고, 가장 뜨거운 각성의 날은 평타를 내지를 때 불길이 번진다.
function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,t=l?sat(l.t):0,k=sin(t*pi);
  var walk=!still&&w.t<1?sin(w.t*pi)*(step===2?-1:1):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(!front){
    if(a.big){
      place(g,-4,-4,.42+.33*walk+.43*k-.6*hit,.28);
      g.scale(-1,1);spatula(g,false,false,true);g.restore();
    }
    return;
  }
  var hand=M.wrist(w.attire,name,still?'':pose),angle=-.87+hand.angle*.54+.33*walk-.64*hit;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=Math.atan2(sin(turn),cos(turn))*ramp(t*2.6)*(1-ramp((t-.64)/.36))+.36*sin(2*pi*t);
  }
  place(g,hand.x,hand.y,angle,hand.z*(.34+.12*k));
  if(k&&!M.compactCast(v)){
    stroke(g,15,-21,45,12,-26,9*k,fire,sun);
    if(a.big)flame(g,40,-5,.66,k);
  }
  spatula(g,a.big,k>.48,true);g.restore();
}
// 철판 밑 불문은 동작 횟수가 아니라 실전 타수만큼 왼쪽부터 열린다.
function stove(g,a,t,small){
  var n=a.taps.length,w=82/a.count;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[39,-9,57,-9,61,-4,61,4,57,9,39,9]);
    box(g,brick,45,-6,13,12);box(g,red,45,-6,13,4);box(g,ink,45,-3,9,7);
    box(g,sun,55,-6,3,2);g.restore();
  }
  poly(g,ink,[-47,8,47,8,47,20,41,27,-41,27,-47,20]);
  poly(g,coal,[-45,12,45,12,45,19,40,25,-40,25,-45,19]);
  for(var j=0;j<a.count;j++){
    var x=-41+j*w;
    box(g,ink,x,17,w-1,8);
    if(j<n){
      box(g,red,x+1,18,w-2,6);box(g,gold,x+1,18,w-2,4);
      if(!small)box(g,sun,x+1,18,w-2,2);
    }
  }
  if(!small)for(var i=-2;i<=2;i++){
    var k=.46+.16*cos(t*14+i);
    flame(g,i*17,0,i*.16,k+.88*sat(n/a.count));
  }
}
function grill(g,hot,small){
  poly(g,ink,[-46,-16,-39,-22,39,-22,46,-16,49,10,43,18,-43,18,-49,10]);
  poly(g,rim,[-44,-15,-38,-20,38,-20,44,-15,47,10,42,16,-42,16,-47,10]);
  poly(g,iron,[-42,-14,-37,-18,37,-18,42,-14,44,8,40,13,-40,13,-44,8]);
  poly(g,ink,[-41,-13,-37,-17,37,-17,41,-13,43,7,39,11,-39,11,-43,7]);
  for(var i=-5;i<=5;i++){
    var x=7*i;
    poly(g,hot?brick:iron,[x-2,-14,x+2,-14,x+3,9,x-3,9]);
    if(!small)box(g,hot?fire:rim,x-2,-14,1,22);
  }
  box(g,hot?gold:steel,-38,-20,76,2);
  box(g,hot?sun:ice,-39,13,78,1);
  for(var s=-1;s<=1;s+=2)box(g,gold,s*43-1,7,3,3);
}
function skid(g,v,h,t,big){
  var w=v.vu[h.id];if(!w||w.gone||w.u.veil)return;
  var k=v.calmN?1:out(t/.31),x=h.x+h.dx*k,y=h.y+h.dy*k;
  stroke(g,h.x,h.y,x,y,1,8,brick,red);
  stroke(g,h.x,h.y+2,x,y+2,1,4,fire,sun);
  if(!M.compactCast(v)&&t<.61)flame(g,x,y,0,(big?.78:.59)*(1-ramp(t/.61)));
}
X.kind('coalPan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,t=still?.22:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(d>=1)return;
  var grow=still?1:.58+.42*out(t/.17),fold=still||a.big?0:ramp(d/.49);
  var z=grow*Math.min(1,v.W/v.k/124,v.H/v.k/91)*(small?.75:1);
  place(g,a.x,a.y+5,0,z);g.globalAlpha*=1-ramp((d-.61)/.39);
  g.scale(a.s,1);
  stove(g,a,t,small);
  place(g,0,-21*sin(fold*pi),0,1);g.scale(1,cos(fold*pi));
  grill(g,a.taps.length>0,small);g.restore();g.restore();
  if(!a.end)return;
  g.save();g.globalAlpha*=1-ramp((d-.48)/.51);
  for(var j=0;j<a.push.length;j++)skid(g,v,a.push[j],d,a.big);
  g.restore();
}});
// 빵의 잘린 면과 겉껍질, 그을린 고기와 녹아내리는 치즈를 분리해 한 겹씩 던진다.
function bottom(g,small){
  poly(g,ink,[-31,-4,-27,-7,27,-7,31,-4,31,1,25,7,-25,7,-31,2]);
  poly(g,toast,[-29,-4,29,-4,29,1,24,5,-24,5,-29,1]);
  poly(g,bread,[-29,-3,24,-3,22,2,16,4,-24,4,-29,0]);
  poly(g,honey,[-29,-4,-26,-5,26,-5,29,-4,26,-1,-27,-1]);
  if(!small){box(g,bun,-24,0,19,2);box(g,cream,-24,-4,12,2);}
}
function patty(g,small){
  poly(g,ink,[-31,-2,-28,-6,-18,-7,-14,-6,22,-7,29,-5,32,0,30,5,21,6,12,5,5,7,-20,7,-29,5]);
  poly(g,bark,[-29,-2,-27,-4,20,-5,28,-3,30,0,28,3,19,4,10,3,4,5,-20,5,-27,3]);
  poly(g,meat,[-29,-2,-26,-5,22,-5,27,-3,22,1,0,2,-23,1,-27,3]);
  for(var i=0;i<5;i++){
    var x=i*11-21;
    poly(g,coal,[x,-5,x+4,-5,x,1,x-4,1]);
    if(!small)box(g,sear,x-4,-2,2,1.6);
  }
}
function cheese(g,small){
  poly(g,ink,[-34,-1,-24,-5,23,-5,34,-1,29,2,26,8,20,5,10,5,4,13,-4,6,-12,5,-18,9,-25,3]);
  poly(g,fire,[-31,-1,-23,-3,25,-3,31,-1,28,1,25,6,19,3,9,3,4,10,-3,4,-13,3,-18,7,-25,1]);
  poly(g,gold,[-31,-1,-24,-4,20,-4,30,0,20,2,8,1,3,8,-4,2,-13,2,-19,5,-23,1]);
  poly(g,sun,[-30,-1,-25,-3,16,-3,6,-1,-10,1,-19,3]);
  if(!small)box(g,white,-20,-2,12,1.3);
}
function greens(g,small){
  poly(g,ink,[-31,-6,31,-6,31,-3,35,0,32,5,26,4,22,8,10,5,4,8,-3,5,-9,7,-15,4,-23,7,-27,4,-33,4,-35,0]);
  poly(g,pine,[-30,-4,28,-4,33,0,31,3,25,2,22,6,10,3,4,6,-4,3,-9,5,-16,2,-22,5,-26,2,-31,2,-33,0]);
  poly(g,leaf,[-29,-4,28,-4,32,-1,32,1,25,0,22,4,10,1,4,4,-4,1,-9,3,-16,0,-22,4,-27,0,-32,1]);
  poly(g,lime,[-29,-4,25,-4,28,-2,14,-1,1,-2,-8,1,-19,-2,-24,1,-31,-1]);
  poly(g,ink,[-29,-9,-23,-12,23,-12,30,-9,29,-5,20,-2,-22,-2,-29,-4]);
  box(g,brick,-27,-9,54,5);
  box(g,red,-26,-10,24,5);box(g,red,2,-10,23,4);
  if(!small){box(g,'#ff9581',-22,-9,11,2);box(g,'#ff9581',4,-9,6,2);}
}
function top(g,small){
  poly(g,ink,[-32,4,-31,-2,-26,-9,-17,-14,-8,-16,11,-16,22,-12,29,-6,32,1,31,6,23,9,-25,9,-31,7]);
  poly(g,toast,[-30,3,-29,-2,-24,-8,-16,-12,-8,-14,11,-14,21,-10,27,-5,30,2,29,5,22,7,-24,7,-29,5]);
  poly(g,bread,[-30,3,-29,-2,-24,-8,-16,-12,-8,-14,11,-14,21,-10,26,-5,27,3,21,5,-22,5]);
  poly(g,bun,[-29,2,-28,-3,-22,-9,-9,-14,11,-14,20,-10,23,-6,21,0,8,3,-21,2]);
  poly(g,honey,[-27,-3,-22,-9,-9,-14,11,-14,16,-12,4,-11,-14,-7]);
  poly(g,cream,[-23,-8,-13,-13,-3,-14,-12,-11]);
  for(var i=-2;i<=2;i++){
    var x=10*i,y=(i%2?-3:-8)+Math.abs(i);
    poly(g,toast,[x-2,y,x+3,y-1,x+1,y+2,x-2,y+2]);
    poly(g,cream,[x-2,y-1,x+2,y-2,x+1,y+1,x-2,y+1]);
    if(!small&&i<2)box(g,cream,x+4,y+(i%2?-6:6),3,1.6);
  }
}
var layers=[bottom,patty,cheese,greens,top],level=[0,-9,-15,-21,-37];
function tower(g,a,t,d,v){
  var j=a.flips.length,small=M.compactCast(v),still=v.calmN;
  if(d>.81)return;
  var crush=still?0:sin(pi*sat(d/.24)),lift=still?0:ramp((d-.38)/.43);
  var z=Math.min(1,v.W/v.k/125,v.H/v.k/108)*(small?.7:1);
  place(g,a.x,a.y+13-18*lift,0,z*(1-.53*lift));
  g.globalAlpha*=1-lift;
  g.scale(a.s*(1+.22*crush),1-.31*crush);
  for(var i=0;i<layers.length;i++){
    if(i>j)break;
    var start=i?a.times[i-1]:0,part=i<j||still?1:sat((t-start)/(a.times[i]-start));
    if(!part)continue;
    var side=i%2?1:-1,r=1-ramp(part);
    var bounce=still||i===j?0:sin(pi*sat((v.gclk-a.flips[i].at)/.19));
    var x=side*(r*38+lift*(15-3*i)),y=level[i]-26*r-7*sin(pi*part)+bounce*1.7+lift*(i-3)*10;
    place(g,x,y,side*(r*.56+lift*.31),(.71+.29*out(part))*(1+.07*bounce));
    layers[i](g,small);g.restore();
  }
  if(!small&&a.end){
    for(var s=-1;s<=1;s+=2){
      var k=out(d/.21);
      glint(g,s*(28+8*k),-36-6*k,6*(1-lift));
      stroke(g,s*31,0,s*(48+k*13),-23*k,7*s,5*(1-lift),gold,white);
    }
  }
  g.restore();
}
// 두 날이 번갈아 아래를 파고든다. 기름이 튀는 위치와 불길은 각자 맞은 사람을 따라 정한다.
function turners(g,a,t,d,v){
  var j=a.flips.length,small=M.compactCast(v),still=v.calmN;
  if(d>.77)return;
  var start=j?a.times[j-1]:0,k=still?.4:a.end?1:sat((t-start)/(a.times[j]-start));
  var flip=sin(k*pi),pull=still?0:ramp(d/.52),f=still?1:a.big?1-ramp((d-.19)/.17):1-ramp((d-.36)/.38);
  var z=Math.min(1,v.W/v.k/146,v.H/v.k/94)*(small?.73:1);
  place(g,a.x,a.y,0,z);g.scale(a.s,1);g.globalAlpha*=f;
  for(var s=-1;s<=1;s+=2){
    var lead=(s===1)===(j%2===0),hot=lead?flip:0;
    var y=9-12*hot-15*pull,x=54-12*hot+9*pull;
    var angle=(lead?-.23+.98*k:-.96)-1.89*pull;
    if(a.end)angle=-.16-1.74*out(d/.39);
    g.save();g.scale(-s,1);
    if(!small&&hot>.03)stroke(g,-27,-34,-12,10,-28,11*hot,fire,sun);
    place(g,-x,y,angle,a.big?.84:1);
    spatula(g,a.big&&s===1,!!a.end||hot>.3,small);g.restore();g.restore();
  }
  g.restore();
}
function sizzle(g,h,i,t,v,block,last){
  var w=v.vu[h.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))return;
  var k=out(t),s=i%2?1:-1;
  place(g,h.x,h.y,0,(1-t*t)*(last?1.18:.82));g.scale(s,1);
  if(block)stroke(g,-8,6,9,5,-21,6,steel,white);
  else{
    stroke(g,-3,4,6+9*k,-14,4,8,red,gold);
    if(!M.compactCast(v))stroke(g,-3,0,-9,-8-8*k,-3,4,fire,sun);
    if(last)flame(g,8*k,-2,.52,.72*k);
  }
  glint(g,1,-1,7*(1-t));g.restore();
}
X.kind('griddle',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,b=a.taps[a.taps.length-1],t=still?.31:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(!still||!a.end||d<.48){
    turners(g,a,t,still?0:d,v);
    if(a.big)tower(g,a,t,still?0:d,v);
  }
  if(!b)return;
  var u=still?.51:sat((v.gclk-b.at)/(a.end?.47:.13));
  if(u>=1||still&&d>.47)return;
  var i;
  for(i=0;i<b.hits.length;i++)sizzle(g,b.hits[i],a.taps.length+i,u,v,false,a.end);
  for(i=0;i<b.blocks.length;i++)sizzle(g,b.blocks[i],i,u,v,true,a.end);
}});
// 금빛 손잡이는 실제로 공격이 오른 동안에만 돌아온다. 앞서 쓴 무기를 새 가호에 붙이지 않는다.
M.solo.ppopa={floor:0,delay:.13,span:1.04,
  scene:function(g,p){
    var a=p.griddle;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var n=a.flips.length;
    for(var s=-1;s<=1;s+=2){
      var k=sin(pi*sat((p.t-(n?a.times[n-1]:0))/.22));
      glint(g,a.x+s*(34+7*k),a.y+23-4*k,4+4*k);
    }
  },
  draw:function(g,p,t,v){
    var a=p.griddle,w=a&&a.end&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!v.onScreen(w.x,w.y))return;
    var q=ramp((t-.13)/.69),k=sin(pi*q);
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*51,y=a.y;
      var tx=w.x*16+8+s*6,ty=w.y*16+6;
      var px=x+(tx-x)*q,py=y+(ty-y)*q-31*k;
      if(q<1){
        place(g,px,py,0,.65-.32*q);g.scale(s,1);g.rotate(-1.52+2*pi*q);
        spatula(g,s===a.s,true,M.compactCast(v));g.restore();
      }else glint(g,tx,ty,8*(1-sat((t-.82)/.18)));
    }
  }
};
})(DS);
