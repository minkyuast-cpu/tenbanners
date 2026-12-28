// 달빛을 모아 쏘는 은탄. 조준경 안쪽을 비워 두어 표적이 움직일 때도 보인다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,sat=D.stellar.brush.sat;
var ramp=P.ramp,out=P.out,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0b0c24',navy='#1b2443',slate='#435786',silver='#b1d1ee',blue='#2473bf',ice='#65edff',white='#fffcf2';
var wine='#941341',red='#ff2953',copper='#bd572b',gold='#ffb643',sun='#fff2a7';
function block(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,z,c){
  place(g,x,y,-.21,z);
  poly(g,c,[-13,0,-2,-2,0,-12,2,-2,13,0,2,2,0,12,-2,2]);
  poly(g,white,[-9,0,-1,-1,0,-8,1,-1,9,0,1,1,0,8,-1,1]);g.restore();
}
// 맞은 곳, 게이지가 깎인 양, 가호를 받은 사람을 각각 읽는다. 더 센 표식은 덮지 않는다.
function read(c,events,i){
  var a=c.glass,v=c.V,e=events[i],tid=e.ids[0];
  a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var u=w.u;
    if(u.side===c.u.side){
      if(a.big&&h.t==='buff'&&h.s==='def'&&h.p===a.guard&&u.buffs.def&&u.buffs.def.p===h.p&&!u.dead){
        a.friends.push(h.id);
        M.clasp(c,w,'buffs','def',coat);
      }
      continue;
    }
    if(h.id!==tid)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      a.hit={x:w.x*16+8,y:w.y*16+7};
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain=-h.v;
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&u.buffs.atk&&u.buffs.atk.p===h.p)M.clasp(c,w,'buffs','atk',splint);
    if(h.t==='status'&&h.s==='mark'){
      var mark=u.st.mark;
      if(mark&&mark.p===a.power&&(!c.ally||mark.by===a.id))M.clasp(c,w,'st','mark',cross);
    }
  }
  if(!a.hit)return;
  c.boom('iceBreak').shake(a.big?.34:.23).stop(a.big?.084:.062);
  if(!c.calm)c.light((a.hit.x-8)/16,(a.hit.y-7)/16,a.big?42:30,ice,.71,.22);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('akai',big),{guest:'akai',tier:big?5:4,own:1,
    motion:big?'달빛을 모아 쏘고 은빛 방패 펼치기':'조준경을 좁혀 은빛 탄환 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      var span=c.e.dur,mark=c.S.eff.find(function(h){return h.s==='mark';});
      var def=c.S.eff.find(function(h){return h.s==='def';});
      c.dim(span+.19).castPose(ice).sfx('ready');
      var a=M.bindCast(c,'glass',read,{big:big,tid:M.castTarget(c),from:hand(c),s:c.dx<0?-1:1,
        x:c.cx*16+8,y:c.cy*16+7,span:span,go:span-(big?.29:.22),
        power:mark.p,guard:def&&def.p,friends:[],drain:0});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.at(a.go-.14,function(){if(!a.cut&&a.end==null)c.sfx('tellTick');});
      c.at(a.go,function(){
        if(a.cut||a.end!=null)return;
        a.from=hand(c);a.fired=true;
        c.boom(big?'thunder':'iceShot').shake(.12);
      });
      c.fx('glassDusk',{a:a,dur:span+.78});
      c.fx('glassBolt',{a:a,dur:span+.97});
    },cancel:M.cancelCast
  });
});
function hand(c){return {x:(c.v?c.v.x:c.ux)*16+8,y:(c.v?c.v.y:c.uy)*16+8};}
// 발사 뒤에는 총을 옮겨도 궤적은 그대로다. 표적이 숨으면 조준경으로 자리를 알리지 않는다.
function aim(a,v){
  var w=v.vu[a.tid],u=v.vu[a.id];
  if(!a.hit&&a.tid&&(!w||w.gone||w.u.dead||w.u.veil))return;
  var x=a.hit?a.hit.x:w?w.x*16+8:a.x,y=a.hit?a.hit.y:w?w.y*16+7:a.y;
  var ox=a.fired||a.end!=null||!u?a.from.x:u.x*16+8,oy=a.fired||a.end!=null||!u?a.from.y:u.y*16+8;
  var dx=x-ox,dy=y-oy;
  return {x:x,y:y,ox:ox,oy:oy,r:Math.atan2(dy,dx),len:Math.sqrt(dx*dx+dy*dy),s:dx<0?-1:dx>0?1:a.s};
}
// 수평선에 차오르는 달. 지붕과 켜진 창은 여러 겹으로 잘라 달 안에만 담는다.
function moon(g,a,h,t,small,still){
  var u=still?.85:ramp(t/a.go),z=small?.63:.79+.19*u;
  place(g,h.ox+h.s*6,h.oy-39,0,z);
  if(!small){
    for(var k=-1;k<=1;k+=2){
      stroke(g,-33,8*k,33,8*k,k*35,3,blue,ice);
      star(g,k*18,-17,.52,sun);
    }
  }
  oval(g,0,0,24,24,ink);oval(g,0,0,23,23,blue);oval(g,0,0,22,22,sun);
  g.beginPath();g.arc(0,0,22,0,2*pi);g.clip();
  oval(g,3,-4,21,21,white);
  oval(g,11,-12,4,3,sun);oval(g,5,-15,2,1,sun);
  stroke(g,21,-7,2-17*u,-4,-1,3,silver,white);
  stroke(g,-22,-13,-14+11*u,-12,-2,2,slate,ice);
  for(var i=-4;i<=4;i++){
    var x=i*6-3,y=12-Math.round(11*Math.abs(sin(i*7+1)))-Math.round(6*u);
    block(g,slate,x+3,y+4,7,24);block(g,navy,x,y+2,6,26);
    if(i===-1){block(g,navy,x+1,y-6,4,10);block(g,ink,x+2,y-12,1,8);block(g,red,x+2,y-12,1,2);}
    if(!small)for(var j=0;j<4;j++)block(g,(j+i)%3?silver:gold,x+1+(j%2)*2,y+4+j*4,1,2);
  }
  poly(g,ink,[-23,10,-16,12,-4,10,6,18,24,10,24,24,-23,24]);
  g.restore();
}
// 두 겹으로 밀려 들어오는 총열, 황동 테와 파란 유리, 반동에 열리는 약실.
function barrel(g,a,q,k,small){
  var metal=a.big?gold:silver;
  block(g,ink,1,-3,28,6);block(g,slate,3,-2,26,3);block(g,white,12,-2,18,1);
  block(g,ink,23,-4,6,8);block(g,metal,24,-3,4,2);block(g,blue,24,0,4,2);
  block(g,ink,29,-3,3,6);block(g,metal,30,-2,1,4);
  poly(g,ink,[-19,-4,12,-5,20,-3,18,3,9,4,9,10,4,10,3,4,-3,4,-6,10,-11,10,-9,4,-19,7]);
  poly(g,slate,[-18,-3,10,-4,18,-2,16,1,-9,1,-18,5]);
  poly(g,metal,[-18,-2,10,-4,17,-2,-10,0,-18,3]);
  block(g,ink,-6,-7,3,5);block(g,ink,4,-7,3,5);
  block(g,ink,-10,-12,21,6);block(g,slate,-9,-11,18,4);block(g,white,-7,-11,12,1);
  block(g,ink,6,-14,7,10);block(g,metal,7,-13,2,8);block(g,blue,10,-13,2,8);block(g,ice,11,-12,1,4);
  block(g,ink,-11,-13,4,8);block(g,metal,-10,-12,2,5);
  block(g,ink,-6,-3,11,5);block(g,copper,-4-k*6,-2,8,3);block(g,sun,-4-k*6,-2,7,1);
  if(!small){
    for(var i=0;i<3;i++)block(g,ink,11+2*i,-1,1,3);
    block(g,blue,5,4,3,5);block(g,ice,6,4,1,4);
    if(a.big)poly(g,ice,[-18,6,-14,3,-6,2,-12,4]);
    star(g,12,-10,.18+q*.57,ice);
  }
}
X.kind('glassDusk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=t-a.go,h=aim(a,v),small=M.compact(v),still=v.calmN;
  if(!h||d>.73)return;
  g.save();
  g.globalAlpha*=1-ramp((d-.19)/.54);
  if(a.big)moon(g,a,h,t,small,still);
  var q=still?1:out((t+.04)/a.go),k=still?0:ramp(d/.06)*(1-ramp((d-.06)/.28));
  var z=Math.min(small?.81:1.17,h.len/53);
  place(g,h.ox,h.oy,h.r,z);
  g.scale(1,h.s);g.rotate((1-q)*.65-k*.15);
  g.translate(-k*6,0);
  barrel(g,a,q,k,small);
  g.restore();
  if(!small&&d>=0&&!still){
    var u=sat(d/.68);
    place(g,h.ox-h.s*34*u,h.oy-4-29*sin(pi*u)+11*u,u*13*h.s,1);
    block(g,ink,-5,-3,10,6);block(g,copper,-4,-2,8,4);block(g,sun,-4,-2,8,1);block(g,gold,-4,-2,1,4);
    g.restore();
  }
  g.restore();
}});
// 네 조각의 유리가 따로 닫힌다. 마지막 눈금은 겨눈 곳을 지나치지 않는다.
function scope(g,a,h,t,small,still){
  var u=still?1:ramp(t/(a.go-.07)),z=small?.68:1;
  var k=still?0:out((t-a.go)/.29),r=(a.big?20:17)+12*(1-u)+9*k;
  place(g,h.x,h.y,0,z);g.globalAlpha*=1-ramp((t-a.go)/.28);
  for(var i=0;i<4;i++){
    g.save();g.rotate(i*pi*.5);
    block(g,ink,6,-1,r-4,2);block(g,red,6,-.5,r-4,1);
    if(!small)for(var j=9;j<r-1;j+=5)block(g,sun,j,-1,1,2);
    g.rotate((1-u)*.65-k*.44+.785);
    g.translate(r,0);
    poly(g,ink,[-3,-8,0,-13,3,-10,5,-3,7,-3,7,3,5,3,3,10,0,13,-3,8,0,4,0,-4]);
    poly(g,a.big?gold:silver,[-1,-9,1,-10,4,-2,4,3,0,11,-1,8,1,3,1,-5]);
    block(g,ink,-2,-4,6,8);block(g,slate,-1,-3,4,6);block(g,ice,-1,-3,2,5);
    poly(g,red,[-9,0,-2,-3,-2,3]);block(g,white,-4,-1,2,2);
    if(!small&&a.big)star(g,1,-9,.36+u*.19,sun);
    g.restore();
  }
  block(g,red,-1,-1,2,2);g.restore();
}
function bullet(g,a,small){
  poly(g,ink,[-18,-5,-8,-5,0,-2,3,0,0,2,-8,5,-18,5]);
  poly(g,silver,[-17,-4,-8,-4,1,0,-9,3,-17,3]);
  poly(g,white,[-17,-3,-8,-4,-2,-1,-16,-1]);
  poly(g,blue,[-16,1,0,0,-9,4,-16,4]);
  block(g,a.big?gold:ice,-17,-4,3,8);
  if(!small)star(g,-6,-3,.41,a.big?sun:ice);
}
function shoot(g,a,h,t,small,still){
  var d=t-a.go,bar=Math.min(small?.81:1.17,h.len/53)*32;
  var u=still?1:sat(d/(a.span-a.go)),x=bar+(h.len-bar)*u;
  place(g,h.ox,h.oy,h.r,1);g.scale(1,h.s);
  if(d<0){
    block(g,red,bar,0,Math.max(0,h.len-bar-5),.7);
  }else{
    g.globalAlpha*=1-ramp((t-a.span)/.4);
    stroke(g,bar,0,x,0,0,a.big?8:4,blue,ice);
    stroke(g,bar,0,x,0,0,2,silver,white);
    if(!small&&!still){
      for(var s=-1;s<=1;s+=2){
        stroke(g,bar-4,0,x-5,0,s*(12+u*5),3,a.big?copper:blue,a.big?gold:ice);
        if(a.big)stroke(g,bar-13,0,x,0,s*29,2,blue,white);
      }
      star(g,bar,0,(1-ramp(d/.29))*1.45,gold);
    }
    if(a.end==null&&!still){
      place(g,x,0,0,small?.56:.84);bullet(g,a,small);g.restore();
    }
  }
  g.restore();
}
// 깨진 유리가 탄환 방향으로 벌어진다. 게이지를 잃었을 때만 붉은 눈금이 떨어진다.
function fracture(g,a,h,d,small,still){
  if(d>.91)return;
  var t=still?.3:sat(d/.91),u=out(t*1.68),n=small?5:a.big?15:10;
  place(g,h.x,h.y,h.r,1);g.scale(1,h.s);g.globalAlpha*=1-ramp((d-.24)/.65);
  var reach=(a.big?48:35)*u;
  if(!small){
    for(var s=-1;s<=1;s+=2){
      stroke(g,-15,s*3,reach,s*(8+12*u),s*5,5*(1-t),blue,ice);
      stroke(g,-2,0,reach*.92,s*(11+12*u),s*4,2*(1-t),silver,white);
    }
  }
  stroke(g,-13,0,reach,0,0,15*(1-u),blue,white);
  star(g,0,0,(a.big?2.31:1.74)*(1-u),ice);
  for(var i=0;i<n;i++){
    var r=i*2.41,b=4+u*(13+13*Math.abs(sin(i*8))),k=(1-t)*(small?.74:1);
    var x=cos(r)*b+13*u,y=sin(r)*b+(still?0:17*t*t);
    if(!small)stroke(g,x*.3,y*.3,x,y,2,1.57*k,blue,white);
    place(g,x,y,r+t*3,k);
    poly(g,ink,[-5,-3,5,0,-3,4]);poly(g,i%3?ice:a.big?gold:silver,[-4,-2,4,0,-2,3]);
    poly(g,white,[-4,-2,4,0,-1,0]);g.restore();
  }
  g.restore();
  if(a.drain){
    place(g,h.x,h.y+10+(still?0:17*t),0,1);
    g.globalAlpha*=1-ramp((d-.19)/.42);
    for(var j=0;j<Math.min(5,Math.ceil(a.drain/10));j++){
      block(g,wine,-8+4*j,j%2,3,4);block(g,red,-8+4*j,j%2,3,2);
    }
    g.restore();
  }
}
X.kind('glassBolt',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,h=aim(a,v),small=M.compact(v),still=v.calmN;
  if(!h)return;
  if(a.end==null&&t<a.go+.28)scope(g,a,h,t,small,still);
  if(t<a.span+.4&&(a.end==null||a.hit))shoot(g,a,h,t,small,still);
  if(a.hit)fracture(g,a,h,v.gclk-a.end,small,still);
}});
function cross(g,a){
  block(g,ink,-9,-10,6,6);block(g,red,-9,-8,6,2);block(g,red,-7,-10,2,6);
  block(g,a.big?sun:white,-7,-8,2,2);
}
function splint(g){
  poly(g,ink,[2,-4,6,-2,10,-4,10,-1,6,3,2,-1]);
  poly(g,red,[3,-3,6,-1,9,-3,9,-1,6,2,3,-1]);
}
function plate(g,z){
  place(g,0,0,0,z);
  poly(g,ink,[-7,-6,0,-9,7,-6,6,3,0,8,-6,3]);
  poly(g,gold,[-6,-5,0,-7,6,-5,5,2,0,6,-5,2]);
  poly(g,blue,[-4,-4,0,-6,4,-4,3,2,0,5,-3,2]);
  poly(g,ice,[0,-6,4,-4,3,2,0,5]);block(g,white,-1,-4,2,6);g.restore();
}
function coat(g){g.translate(6,-2);plate(g,.56);}
M.solo.akai={floor:0,delay:.02,span:.86,
  scene:function(g,p){
    var a=p.glass;if(!a||a.cut||a.end!=null)return;
    for(var j=-1;j<=1;j+=2)stroke(g,a.from.x-21*a.s,a.from.y+j*11,a.from.x,a.from.y+j*8,7*j,3,slate,silver);
  },
  draw:function(g,p,t,v){
    var a=p.glass;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.friends.length;i++){
      var w=v.vu[a.friends[i]],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+7,k=v.calmN?.72:out(t*1.42);
      place(g,x+11*a.s,y+11-15*k,0,1);
      g.globalAlpha*=1-ramp((t-.62)/.38);plate(g,.59+.79*(1-k));
      if(!M.compact(v))star(g,4,-5,.58*sin(pi*t),ice);
      g.restore();
    }
  }
};
})(DS);
