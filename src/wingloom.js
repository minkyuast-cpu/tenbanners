// 손등의 솔기와 번개 창. 날개와 검은 빛은 ultfx_h의 원래 그림을 쓴다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#131528',iron='#38415e',shade='#7786a6',bone='#c3d3e0',ice='#edffff',thread='#53e6fc';
var coal='#061914',jade='#116356',mint='#2ee88a',lime='#d8ffe8';
function read(c,ev,i){
  var a=c.loom,b=M.readVolley(c,ev,i,a.palm&&stitch,null,a.palm?'magic':null);
  if(!b)return;
  if(a.end){
    if(a.palm)M.wearLinked(c,Object.keys(a.tags),'snare',gauntlet);
    else if(a.big){
      var ids=ev[i].ids;
      while(++i<ev.length){
        var h=ev[i];if(M.beatBoundary(h.t))break;
        if(h.t!=='status'||h.s!=='burn'||!ids||ids.indexOf(h.id)<0)continue;
        var w=c.V.vu[h.id];
        if(w&&w.u.side!==c.u.side&&M.activeStatus(c,w,ev,i,3)){
          M.clasp(c,w,'st','burn',brand);M.wearLinked(c,[h.id],'cinder',spur);
        }
      }
    }
  }
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx(a.taps.length%2?'curse':'dark');return;}
  var z=b.hits[0],x=z.x/16-.5,y=(z.y-6)/16;
  c.boom(a.palm?'curse':a.big?'zap':'thunder').shake(a.big?.42:.28).stop(a.big?.082:.06);
  if(!c.calm)c.light(x,y,42,a.palm?thread:mint,.78,.45);
  if(a.palm){
    if(a.big)c.wash(ink,.1,.52);
    return;
  }
  // 창이 닿은 자리에 생긴 구가 한 번 수축한 다음 터진다. 두 번째 피해는 없다.
  var go=a.big?.72:.55;
  c.fx('crack',{x:x,y:y+.3,r:a.big?46:28,n:a.big?12:8,c:mint,dur:2.5});
  c.at(go,function(){
    if(!M.visibleCaster(c.V,a))return;
    c.boom('thunderBig').shake(a.big?.45:.3).stop(a.big?.09:.06);
    if(!c.calm)c.flash(mint,a.big?.09:.06).burst(x,y,[mint,lime,coal],a.big?18:12,{spd:120,up:55,grav:160,life:.53,size:2});
  });
}
function cast(c){
  var big=!!c.S.wa,palm=c.S.wi==='mahito';
  D.WI_FXH.con(c);c.dim(c.e.dur+(palm?.47:1)).castPose(palm?thread:mint).sfx(palm?'curse':'dark');
  var a=M.bindVolley(c,'loom',big,read);
  a.palm=palm;
  if(palm){
    var z=a.tiles[Math.floor(a.tiles.length/2)]||[c.cx,c.cy];
    a.cx=z[0]*16+8;a.cy=z[1]*16+6;a.angle=c.ang;
  }else{
    // 도약 사건의 from은 이미 착지한 칸이다. 날개와 무기는 몸을 띄운 자리에서 출발한다.
    a.x=c.ux*16+8;a.y=c.uy*16+6;a.target=M.castTarget(c);
  }
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,palm?'sink':'rise',a.times[0],big?4:2.8);
  for(var j=0;j<2;j++)c.fx(palm?'seamgrip':'wingthorn',{L:j,a:a,dur:c.e.dur+(palm?.79:1.49)});
}
function register(id,base,awake){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?awake:base});
  });
}
register('mahito','꿰맨 손이 다섯 칸을 쓸어 쥐기','두 손으로 여섯 번 감아 솔기를 당기기');
register('ulquiorra','검은 날개 아래에서 손끝으로 빛 뚫기','갈라진 창날을 모아 비스듬히 꽂기');
function motion(w,v,step){
  return {k:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),h:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),
    walk:v.calmN?0:step===1?1:step===2?-1:0};
}
// 둔화가 풀릴 때까지 손목에 감긴 실이 주먹을 따라 풀린다.
function gauntlet(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),h=M.wrist(a,name,v.calmN?'':pose),k=m.k;
  if(!front){
    stroke(g,-7-6*k,-3+m.walk*2,h.x,h.y,5+3*k,3,iron,thread);return;
  }
  place(g,h.x,h.y,h.angle-.42+.74*k-.61*m.h+.17*m.walk,h.z);
  poly(g,ink,[-3,-2,2,-4,6,-3,7,1,5,3,0,3,-3,1]);
  poly(g,bone,[-2,-1,2,-3,5,-2,6,0,4,2,0,2]);
  poly(g,iron,[-1,0,5,-2,6,0,1,2]);
  for(var i=0;i<3;i++){
    var x=2*i;
    stroke(g,x,-1,x+2,2-i,0,1.7,thread,ice);
    if(k>.04)stroke(g,4,-2+i*2,5+(13-i*2)*k,(i-1)*6*k,2,2*k,iron,thread);
  }
  g.restore();
}
function stitch(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step);
  place(g,m.k,-2-m.h,.24*m.walk-.35*m.k,1+.13*m.k);
  stroke(g,-7,-2,7,1,3,4,ink,bone);
  for(var i=-1;i<=1;i++)stroke(g,3*i-1,2+i,3*i+1,-2+i,0,1.7,iron,thread);
  if(a.big)stroke(g,-5,2,6,-3,0,1.9,ink,thread);
  g.restore();
}
// 마디마다 안쪽이 짧아지고 끝마디는 손바닥 쪽으로 굽는다.
function finger(g,x,y,r,len,k,side){
  place(g,x,y,r,1);
  for(var j=0;j<3;j++){
    var l=len*(j===0?.44:j===1?.32:.24)*(1-k*(.13+j*.19)),w=4.6-j*.47;
    g.rotate(side*k*(j===2?1.18:j===1?.81:.12));
    poly(g,ink,[-w,-2,w,-2,w,l-1,w-2,l+2,1-w,l+2,-w,l-1]);
    poly(g,shade,[1-w,-1,w-1,-1,w-1,l-1,w-2,l+1,2-w,l+1,1-w,l-1]);
    poly(g,bone,[1-w,-1,w-2,-1,w-3,l-1,2-w,l]);
    if(j!==1)stroke(g,1-w,1,w-1,-1,1,2.4,iron,ice);
    g.translate(0,l);
  }
  g.restore();
}
function palm(g,x,y,r,z,sign,k){
  place(g,x,y,r,z);g.scale(sign,1);
  for(var i=0;i<4;i++){
    var j=i-1.5;
    finger(g,j*8,9-Math.abs(j)*1.5,-j*(.36-.25*k),[27,32,30,24][i],k,j>0?1:-1);
  }
  poly(g,ink,[-18,5,-15,-9,-6,-16,8,-15,17,-9,18,9,9,15,-12,14]);
  poly(g,shade,[-16,5,-14,-8,-6,-14,8,-13,15,-8,16,8,9,13,-11,12]);
  poly(g,bone,[-16,3,-14,-7,-7,-13,6,-12,13,-8,13,3,4,10,-10,8]);
  poly(g,ice,[-14,-6,-6,-13,6,-12,-5,-10]);
  stroke(g,-16,-6,16,6,2,4.4,ink,iron);
  for(i=-2;i<=2;i++)stroke(g,i*5-2,i*2+4,i*5+2,i*2-4,0,2.3,ink,thread);
  finger(g,-13,-3,.97-.95*k,21,k,-1);
  if(k>.25)stroke(g,-10,13,13,9,5,5*k,iron,thread);
  g.restore();
}
X.kind('seamgrip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var big=a.big,n=a.taps.length,b=a.taps[n-1],still=v.calmN,low=M.compactCast(v);
  var dt=b?v.gclk-b.at:0,t=still?1:out((v.gclk-a.at+.03)/a.times[0]);
  var leave=a.end?ramp((dt-.22)/.46):0,cl=still?.62:b?.38+.6*(1-ramp(dt/.25)):0;
  var x=a.cx,y=a.cy;
  if(!p.L){
    oval(g,x,y+7,(big?48:40)*(1-leave),10,'#14113166');
    if(!b)return;
    place(g,x,y+5,a.angle,1-leave);
    var l=8*a.tiles.length;
    stroke(g,-l,0,l,0,7*cl,7,ink,thread);
    if(big)stroke(g,-l,0,l,0,-7*cl,6,iron,ice);
    g.restore();return;
  }
  if(leave>=1)return;
  g.save();g.globalAlpha*=1-leave;
  var r=still?0:(n%2?1:-1)*.32*cl*(1-ramp(dt/.26));
  var lift=still?0:26*(1-t)+24*leave;
  if(big){
    var d=35-14*cl+26*leave;
    for(var s=-1;s<=1;s+=2)palm(g,x+s*d,y-28-lift-4*cl+s*(3+4*sin(r)),s*(.31-.59*cl)+r,1.03,s,cl);
  }else palm(g,x-19*a.s*(1-t),y-28-lift,r-.28*a.s*(1-t),1.14,a.s,cl);
  g.restore();
  if(!b||dt>.39)return;
  var q=still?.36:sat(dt/.39);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],dx=h.x,dy=h.y;
    var u=w.x*16+8,o=w.y*16+3;
    stroke(g,dx-6,dy+9,dx+5,dy-11,2,5*(1-q),ink,thread);
    if(!low){
      stroke(g,dx,dy,u,o,18,2.5*(1-q),iron,thread);
      oval(g,dx+(u-dx)*q,dy+(o-dy)*q+16*q*(1-q),2.3,1.6,ice);
    }
  }
}});
M.solo.mahito={floor:1,delay:.018,span:.68,
  scene:function(g,p){
    var a=p.loom;if(!a||a.cut||a.taps.length)return;
    stroke(g,a.x,a.y,a.cx,a.cy-13,9,3,iron,thread);
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    place(g,a.cx,a.cy+5,a.angle,1);
    for(var i=-2;i<=2;i++){
      var x=i*16,h=sin(pi*t)*23*(i%2?1:-1);
      stroke(g,x-8,h,x+7,-h,3,6*(1-t),ink,ice);
      stroke(g,x+8,h,x-7,-h,-3,4*(1-t),shade,thread);
    }
    g.restore();
  }
};
// 깃대에 접어 넣은 두 갈래의 날. 회전축은 창끝이며 뒤의 갈고리만 서로 반대로 접힌다.
function thorn(g,x,y,r,z,k){
  place(g,x,y,r,z);
  poly(g,coal,[-88,0,-71,-5,-37,-4,-24,-8,-14,-7,0,0,-23,8,-36,4,-69,4]);
  poly(g,mint,[-84,0,-56,-3,-36,-1,-24,-7,-16,-6,0,0,-22,6,-27,4,-44,2]);
  poly(g,lime,[-80,0,-26,-2,-15,-4,0,0,-24,2]);
  poly(g,jade,[-57,1,-27,1,-21,4,-26,3]);
  for(var s=-1;s<=1;s+=2){
    place(g,-54,0,s*.41*k,1);
    poly(g,coal,[-43,0,-18,-5,0,-3,9,0,-16,5]);
    poly(g,mint,[-41,0,-17,-4,7,0,-16,3]);
    poly(g,lime,[-41,0,-15,-2,4,0]);g.restore();
    stroke(g,-72,s*7*k,-6,0,s*18*k,5*k,jade,lime);
  }
  g.restore();
}
function spur(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    place(g,-1,-6,-.25*m.walk-.66*m.k+.55*m.h,.34);
    poly(g,coal,[5,5,-9,-20,-23,-16,-43,-8,-32,-5,-27,6,-19,1,-14,9]);
    poly(g,jade,[4,4,-10,-18,-28,-12,-12,-12,-19,0,-8,-10]);
    stroke(g,-43,-8,-9,-20,-4,5,jade,mint);g.restore();return;
  }
  var r=-.99+.14*m.walk+.92*m.k-.55*m.h,len=11+8*m.k;
  if(m.k)stroke(g,h.x-6,-7,h.x+len,0,-16*m.k,7*m.k,jade,lime);
  thorn(g,h.x+len*cos(r),h.y+len*sin(r),r,h.z*(.21+.07*m.k),.54+.46*m.k);
}
function brand(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),q=v.calmN?0:sin(v.gclk*10);
  for(var s=-1;s<=1;s+=2){
    place(g,s*5+m.k,-1,-s*.36+.23*m.walk-.41*m.k,.94+.23*m.h+.1*q*s);
    poly(g,coal,[-3,0,-3,-4,-1,-3,1,-10,3,-3,2,1]);
    poly(g,mint,[-2,0,1,-7,2,-2,1,0]);
    poly(g,lime,[0,0,1,-4,1,0]);g.restore();
  }
}
function splinter(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,coal,[-4,0,-4,-7,1,-16,4,-4,3,1]);
  poly(g,jade,[-3,0,-3,-7,1,-14,1,0]);
  poly(g,mint,[1,-16,4,-4,2,0]);g.restore();
}
X.kind('wingthorn',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.end,h=b&&(b.hits[0]||b.blocks[0]),z=v.vu[h?h.id:a.target];
  if(!h&&(!z||z.gone||z.u.veil))return;
  var x=h?h.x:z.x*16+8,y=h?h.y:z.y*16+6,still=v.calmN,small=M.compactCast(v);
  var big=a.big,dt=b?v.gclk-b.at:0,t=v.gclk-a.at,wind=a.times[0],go=big?.72:.55;
  var q=still?.7:sat(t/wind),dx=x-a.x,dy=y-a.y,ang=Math.atan2(dy+6,dx);
  if(!p.L){
    if(t<wind+.9){
      g.save();
      var close=still?0:ramp((dt-.45)/.45);
      g.translate(a.x,a.y);g.scale(1-close*.7,1-close*.48);
      X.KINDS.ulq_wing.draw(g,{sz:big?1.1:.9,dur:wind+.9},still?.58:(t+.04)/(wind+.94),time,v,0,0);
      g.restore();
    }
    if(b&&b.hits.length&&dt<1.35){
      stroke(g,a.x,a.y+6,x,y+6,2*(1-q),6*(1-dt/1.35),coal,mint);
      if(dt<.41&&!small)for(var i=0;i<7;i++){
        var r=i*pi/3.5,l=out(dt/.41),d=17+19*l;
        splinter(g,x+d*cos(r),y+7+d*.55*sin(r)-13*sin(dt*pi/.41),r+l*2,.94*(1-dt/.41));
      }
    }
    return;
  }
  if(big&&dt<go){
    var drop=b?1:still?.6:ramp((q-.55)/.45),k=still?.5:sin(pi*q);
    var hx=a.x+dx*drop+(1-drop)*a.s*17,hy=a.y+(dy+10)*drop-10-10*k;
    var aim=Math.atan2(dy+39,dx+a.s*22);
    thorn(g,hx,hy,aim-a.s*(.32*k+(still?0:.085*sin(48*dt)*(1-dt/go))),(.34+.66*out(q))*(1-ramp((dt-.45)/.27)),.56+.44*k);
    if(!small&&dt<.39){
      place(g,hx,hy,aim,1);
      for(var s=-1;s<=1;s+=2){
        var l0=s*(12+7*sin(t*32));
        stroke(g,-72,0,-53,l0,0,3,mint,lime);
        stroke(g,-53,l0,-42,l0*.65,0,2,mint,lime);
        stroke(g,-42,l0*.65,-19,0,0,3,mint,lime);
      }
      g.restore();
    }
  }
  if(!big){
    var ux=a.x+cos(ang)*11,uy=a.y+sin(ang)*11;
    if(!b){
      oval(g,ux,uy-6,4+7*q,5+9*q,mint);oval(g,ux,uy-6,3+5*q,3+8*q,coal);
    }else if(h&&dt<.44){
      g.save();
      X.KINDS.ulq_cero.draw(g,{x1:(x-8)/16,y1:(y-4)/16,w:10,sd:11,dur:.47},still?.58:(dt+.03)/.47,time,v,ux,uy);
      g.restore();
    }
  }
  if(!b||!b.hits.length)return;
  var d0=dt-go+.24,dur=big?.88:.7;
  if(d0>=0&&d0<dur){
    g.save();
    X.KINDS.ulq_void.draw(g,{go:.24,dur:dur,r:big?41:28},still?.59:d0/dur,time,v,x,y+4);
    g.restore();
  }else if(dt<.32){
    var u=still?.5:out(dt/.32);
    for(var j=0;j<6;j++){
      var ar=j*pi/3+.2;
      stroke(g,x,y,x+cos(ar)*(13+u*19),y+sin(ar)*20,3,9*(1-u),mint,lime);
    }
  }
}});
M.solo.ulquiorra={floor:1,delay:.29,span:.94,
  scene:function(g,p){
    var a=p.loom;if(!a||a.cut||a.end)return;
    stroke(g,a.x-8,a.y+5,a.x+9,a.y+5,4,3,coal,mint);
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var z=a.end.hits[0],k=out(t),u=sin(t*pi);
    for(var i=-4;i<=4;i++){
      var r=i*.38;
      splinter(g,z.x+51*sin(r)*k,z.y+5+24*cos(r)*k,r,1.44*u);
    }
  }
};
})(DS);
