// 단 한 번 내리치는 돌장갑. 주먹이 박힌 자리와 적이 밀려서 멈춘 자리를 구별해 그린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#171329',slate='#433249',iron='#675879',steel='#a6b2d1',white='#fffcef';
var plum='#6c164b',rose='#e42872',pink='#ff92bb',pale='#ffe3dd',jade='#00816f',mint='#60ffd3';
var earth='#542f33',ochre='#a45237',clay='#d7884f',sand='#ffd586';
function read(c,ev,i){
  var v=c.V,a=c.faultline,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  a.end=v.gclk;
  if(!w||w.gone||w.u.veil)return;
  var z={id:id,x:w.x*16+8,y:w.y*16+13};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)z.hit=true;
    if(h.t==='shd'&&h.v>0)z.block=true;
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p){
      M.clasp(c,w,'buffs','def',split);
      z.armor=w.u.buffs.def;
    }
    // 벽이나 큰 적에게는 밀린 자국을 내지 않는다. 방어가 낮아지는 효과는 그대로다.
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty)){
      z.move={x:h.x*16+8,y:h.y*16+13,n:Math.abs(h.x-w.tx)+Math.abs(h.y-w.ty)};
    }
  }
  if(!z.hit&&!z.block&&!z.armor&&!z.move)return;
  a.mark=z;
  if(z.hit)c.boom('quakeHit').shake(a.big?.46:.32).stop(a.big?.077:.051);
  else c.sfx('guard');
  if(!c.calm)c.light(w.x,w.y,a.big?44:29,a.big?pink:mint,.7,.25);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sakura',big),{guest:'sakura',own:1,tier:big?5:4,
    motion:big?'바위를 쪼개고 두 칸 밀어내기':'돌장갑으로 땅을 깨고 갑옷 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.91:.53).castPose(mint).sfx('charge');
      var a=M.bindCast(c,'faultline',read,{big:big,span:c.e.dur,tid:M.castTarget(c),
        s:c.cx===c.ux?(c.u.face<0?-1:1):c.cx>c.ux?1:-1,x:c.cx*16+8,y:c.cy*16+13});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('splitStone',{a:a,dur:a.span+1.73});
        c.fx('stoneMitt',{a:a,dur:a.span+.93});
      }
    },cancel:M.cancelCast
  });
});
function flash(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,white,[0,-1,.19,-.17,.92,0,.18,.18,0,1,-.16,.16,-.92,0,-.16,-.15]);g.restore();
}
function petal(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,plum,[0,2,-5,-3,-4,-8,-1,-9,0,-6,3,-8,5,-5,4,-2]);
  poly(g,pink,[0,1,-4,-4,-2,-8,0,-5,3,-7,4,-3]);
  poly(g,pale,[0,1,-4,-4,-2,-8,0,-5]);g.restore();
}
// 네 손가락의 마디마다 너비와 높이를 달리 놓아 꽉 쥔 손 모양을 잡는다.
function gauntlet(g,big,small,q){
  var c=big?rose:jade,h=big?pink:mint;
  poly(g,ink,[-14,-23,-11,-30,9,-31,14,-23,16,-11,11,-4,-11,-3,-17,-13]);
  poly(g,slate,[-12,-22,-8,-28,9,-29,12,-23,14,-13,5,-6,-12,-9]);
  poly(g,iron,[-11,-21,-6,-25,1,-21,11,-23,4,-15,-10,-11]);
  poly(g,c,[-13,-23,0,-26,12,-23,8,-18,0,-14,-8,-16]);
  poly(g,h,[-12,-23,0,-25,10,-23,3,-22,-1,-17,-4,-21]);
  poly(g,ink,[-14,-36,-4,-33,10,-36,14,-34,12,-25,0,-22,-13,-26]);
  poly(g,c,[-12,-34,1,-30,13,-34,10,-26,0,-24,-11,-27]);
  poly(g,h,[-12,-34,0,-31,12,-34,11,-31,0,-28,-11,-32]);
  if(big){
    poly(g,ink,[-5,-30,-2,-36,4,-38,7,-30,1,-23]);
    poly(g,jade,[-3,-30,-1,-35,3,-36,5,-30,1,-25]);
    poly(g,mint,[-3,-30,2,-35,2,-29,1,-25]);
    flash(g,0,-32,4+q*3);
  }
  for(var i=0;i<4;i++){
    place(g,-11+i*7.1,i===1?0:i===0?-1:i===2?-1.2:-3,(i-1.6)*-.046,i===3?.85:1);
    poly(g,ink,[-5,-4,-4,-15,1,-18,5,-15,5,-3,3,0,-3,0]);
    poly(g,slate,[-3,-4,-3,-14,1,-16,3,-14,3,-3,1,-1,-1,-1]);
    poly(g,iron,[-3,-5,-3,-13,2,-14,2,-7,0,-4]);
    poly(g,steel,[-3,-11,-2,-14,1,-15,2,-13,-1,-13]);
    poly(g,h,[-3,-7,3,-9,3,-7,-3,-5]);
    g.fillStyle=q>.8?white:steel;g.fillRect(-2,-3,3,1.3);
    g.restore();
  }
  poly(g,ink,[-12,-23,-20,-18,-19,-9,-13,-7,-8,-14,-3,-16,-4,-21]);
  poly(g,iron,[-12,-21,-18,-17,-17,-10,-13,-10,-9,-16,-5,-18]);
  poly(g,steel,[-12,-21,-18,-17,-14,-16,-10,-19,-6,-18]);
  poly(g,mint,[-17,-15,-12,-12,-13,-10,-17,-13]);
  if(!small)flash(g,7,-14,2+q*3);
}
function slab(g,size,big){
  var c=big?rose:jade,h=big?pink:mint;
  place(g,0,0,0,size);
  poly(g,ink,[-9,0,-8,-12,-4,-21,4,-18,9,-13,7,-2,3,2,-4,2]);
  poly(g,earth,[-7,0,-7,-11,-4,-18,3,-16,7,-12,5,0]);
  poly(g,ochre,[-7,0,-7,-10,-3,-18,0,-10,-2,-7,-1,0]);
  poly(g,clay,[-7,-11,-3,-19,4,-16,7,-12,0,-9]);
  poly(g,sand,[-7,-11,-3,-19,1,-17,-2,-16,-4,-11]);
  poly(g,c,[-7,0,-6,-8,-2,-11,-4,-7,1,-7,5,-12,3,-5,-3,-4]);
  poly(g,h,[-7,0,-6,-8,-2,-11,-5,-7,-4,-5]);g.restore();
}
// 발밑의 깊은 금은 남고 흙먼지와 안쪽 빛은 먼저 식는다.
function fault(g,x,y,ang,r,big,hot){
  place(g,x,y,ang,r);
  poly(g,ink,[-2,-3,14,-4,19,-1,31,-4,28,0,43,1,24,3,25,0,17,3,10,-1,0,5]);
  poly(g,earth,[0,3,5,-2,13,-3,17,0,28,-3,23,0,16,2,10,-2]);
  if(hot){
    g.globalAlpha*=hot;
    poly(g,big?rose:jade,[0,2,8,-3,16,0,28,-3,23,0,40,1,22,2,25,-1,15,2,9,-1]);
    poly(g,big?pink:mint,[0,0,9,-3,16,1,26,-2,16,2,8,-1]);
    poly(g,white,[3,0,9,-3,14,0,9,-2]);
  }
  g.restore();
}
X.kind('splitStone',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,z=a.mark;if(a.cut||!z)return;
  var d=v.gclk-a.end,small=M.compact(v),still=v.calmN,n=small?4:a.big?8:6;
  var q=still?1:.28+.72*out(d/.21),hot=1-ramp((d-.42)/.62),i;
  if(d>=1.62)return;
  place(g,z.x,z.y,0,1);
  g.globalAlpha*=1-ramp((d-.99)/.63);
  g.scale(1,.53);
  oval(g,0,0,17*q,15*q,ink);
  for(i=0;i<n;i++){
    var ang=2*pi*i/n+.23,len=(i%2?.85:1)*(a.big?1.24:.86);
    fault(g,0,0,ang,len*q,a.big,hot);
  }
  oval(g,0,0,10*q,7*q,earth);
  if(hot){g.save();g.globalAlpha*=hot;oval(g,0,0,8*q,6*q,a.big?pink:mint);g.restore();}
  g.restore();
  // 이동 중의 끝은 화면에서 실제로 미끄러지는 발을 쫓고, 다 밀리면 그 칸에서 멈춘다.
  if(z.move){
    var w=v.vu[z.id],m=z.move,follow=d<.17&&w&&!w.gone&&!w.u.veil;
    var dx=(follow?w.x*16+8:m.x)-z.x,dy=(follow?w.y*16+13:m.y)-z.y;
    g.save();g.globalAlpha*=1-ramp((d-.85)/.65);
    if(Math.hypot(dx,dy)>1)fault(g,z.x,z.y,Math.atan2(dy,dx),Math.hypot(dx,dy)/43,a.big,hot);
    g.restore();
  }
  if(d>.94)return;
  place(g,z.x,z.y,0,1);
  g.globalAlpha*=1-ramp((d-.56)/.38);
  for(i=0;i<n;i++){
    var b=i*2*pi/n+.47,x=cos(b),y=sin(b),rad=(a.big?37:26)*q;
    var up=still?.64:out((d-.015*(i%3))/.19)*(1-ramp((d-.46)/.42));
    if(!up)continue;
    place(g,x*rad,y*rad*.48,.67*x,up*(i%2?.71:1)*(small?.64:1));
    slab(g,a.big?1.01:.78,a.big);g.restore();
  }
  g.restore();
}});
// 주먹 끝은 맞는 순간까지 상대를 따라간다. 고개 위 숫자를 가리지 않게 다음 박자에는 뒤로 튕긴다.
X.kind('stoneMitt',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,z=a.mark;if(a.cut||a.end!=null&&!z)return;
  var w=v.vu[a.tid],small=M.compact(v),still=v.calmN,t=v.gclk-a.at,d=z?v.gclk-a.end:0;
  if(!z&&w&&(w.u.veil||w.gone))return;
  var x=z?z.x:w?w.x*16+8:a.x,y=z?z.y:w?w.y*16+13:a.y;
  var q=z?1:still?.47:sat(t/a.span),lift=still?.5:sin(pi*q),drop=q*q*q;
  var recoil=still?0:out((d-.056)/.31);
  var room=Math.max(0,y-v.cam.y-(a.big?39:32)),rise=Math.min(room,(1-drop)*(27+14*lift));
  var px=x-a.s*(16*(1-drop)+12*recoil),py=y-rise-16*recoil;
  var size=small?.62:a.big?1:.85;
  if(d<.44){
    place(g,px,py,0,size);
    g.scale(a.s,1);g.rotate(-.23-.52*lift-.56*recoil);
    g.globalAlpha*=1-ramp((d-.14)/.27);
    if(!small){
      for(var i=-1;i<=1;i+=2){
        stroke(g,11*i,-24,i*8,-44-19*drop,7*i,5,plum,pink);
        stroke(g,13*i,-22,i*19,-42,-8*i,3,jade,mint);
      }
    }
    gauntlet(g,a.big,small,q);
    g.restore();
  }
  if(!z||d>.85)return;
  var j=still?.4:out(d/.25),n=small?3:a.big?9:6;
  place(g,z.x,z.y,0,1);g.scale(a.s,1);
  if(d<.29){
    g.save();g.globalAlpha*=1-d/.29;
    for(i=-1;i<=1;i+=2){
      g.scale(-1,1);
      poly(g,ink,[-2,0,10,-8,9,-3,18+11*j,-9,14,-1,25,-2,7,4]);
      poly(g,a.big?pink:mint,[0,1,8,-5,7,-1,16+11*j,-8,10,0,20,-1,5,3]);
      poly(g,white,[0,2,7,-1,11,0,19,-3,11,2]);
    }
    flash(g,0,-1,11*(1-j));g.restore();
  }
  if(!small){
    g.globalAlpha*=1-ramp((d-.5)/.34);
    for(i=0;i<n;i++){
      var k=still?.47:sat(d/(.52+.12*(i%3))),r=(i%2?-1:1)*(12+8*(i%5));
      if(k>=1)continue;
      var tx=k*r,ty=k*(i%3-1)*16-4*k*(1-k)*(18+i%4*7);
      if(i%3===1)petal(g,tx,ty,2*k+i,.87);
      else{
        place(g,tx,ty,i+5*k,.39+.32*(i%2));
        poly(g,ink,[-6,-1,-2,-6,5,-4,4,3,-1,5]);
        poly(g,clay,[-4,-1,-2,-5,4,-3,-1,1]);g.restore();
      }
    }
  }
  g.restore();
}});
// 갈라진 가슴판은 약해진 방어가 남은 동안에만 몸과 함께 움직인다.
function split(g,a,w,v){
  var d=v.gclk-a.end,h=v.calmN?0:w.hit?sin(pi*w.hit.t):0;
  var k=v.calmN?0:1-out(d/.32),c=a.big?pink:mint;
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+1.4*h+3*k),-5-h,-s*(.19+.34*h),.88);g.scale(s,1);
    poly(g,ink,[-3,-4,1,-5,4,-3,3,3,-1,5,-2,2,0,0]);
    poly(g,iron,[-2,-3,1,-4,3,-2,2,2,0,3,1,0]);
    poly(g,c,[-2,-3,1,-4,1,-2,3,0,1,-1,0,2,0,-1]);
    if(k>.34)flash(g,2,0,4*k);
    g.restore();
  }
}
M.solo.sakura={floor:1,delay:.15,span:.99,
  scene:function(g,p){
    var a=p.faultline;if(!a||a.cut||a.end!=null)return;
    var k=ramp((p.t||0)/a.span),target=p.targets[0];
    place(g,target?target.x:a.x,target?target.y+5:a.y,0,1);
    for(var i=0;i<5;i++){
      var r=i*pi*.4+k*2;
      petal(g,cos(r)*(21-13*k),sin(r)*9-9*k,r,.68);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.faultline,z=a&&a.mark;if(!z||a.cut)return;
    // 솟은 판이 가라앉는 동안 쪼개진 돌 틈에서 꽃잎이 밀려 나온다.
    var n=M.compact(v)?4:7;
    for(var i=0;i<n;i++){
      var k=sat((t-.037*i)/.68);if(!k||k===1)continue;
      var r=i*pi*.71,s=i%2?-1:1,x=s*(13+42*k+7*sin(r)),y=14*cos(r)+15*k-37*sin(pi*k);
      place(g,z.x+x,z.y+y,0,1);
      stroke(g,0,0,-s*12,8-14*k,3,3,plum,pink);
      petal(g,0,0,r+k*4,(.61+.55*sin(pi*k))*(i%3?.76:1));g.restore();
    }
  }
};
})(DS);
