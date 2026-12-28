// 번개가 흐르는 칼과 강철 이빨. 처음 뛰어든 칸과 뒤로 넘어간 칸은 서로 다른 사건이다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#111533',iron='#3a4165',edge='#9ab3d3',gold='#ffbb53',brass='#aa5336',white='#fffcf0';
var cold=['#114d91','#23bbff','#a0ffff'],hot=['#512498','#b350ff','#ffbbff'];
function point(x,y){return {x:x*16+8,y:y*16+8};}
function read(c,ev,i){
  var v=c.V,a=c.arc,b=ev[i],id=b.ids&&b.ids[0],w=v.vu[id];
  a.end=v.gclk;
  a.near=point(b.from[0],b.from[1]);
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side){
    a.tid=id;a.target=point(w.x,w.y);
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='leap')a.behind=point(h.x,h.y);
      if(a.big&&h.t==='buff'&&h.s==='atk'&&h.p>0){
        var sign=c.u.buffs.atk;
        if(sign&&sign.p===h.p&&sign.t>0){
          a.buff=sign;a.power=h.p;
          M.wearWhile(c,charged,grip,null,sign);
        }
      }
    }else if(h.id===id&&h.by===a.id&&a.target){
      if(h.t==='hit'&&h.type!=='reflect'&&h.v>0)a.hit=h.v;
      if(h.t==='wiHold'){
        a.hold={id:id,until:w.u._wHoldT};
        if(c.fangArt)c.fangArt.dur=Math.max(c.fangArt.dur,c.fangArt.t+h.dur+v.gdt);
      }
    }
  }
  if(!a.hit)return;
  c.boom(a.big?'thunderBig':'thunder').shake(a.big?.33:.2).stop(a.big?.075:.046);
  if(!c.calm)c.light(w.x,w.y,a.big?44:32,a.c[1],.77,.29);
}
function charged(a,w){
  var b=w.u.buffs.atk;
  return b===a.buff&&b.t>0&&b.p===a.power;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kakashi',big),{tier:big?5:4,guest:'kakashi',own:1,
    motion:big?'보랏빛 번개를 칼끝에 받아 내려찍기':'번개 칼로 스쳐 베고 강철 이빨로 묶기',
    cast:function(c){
      D.WI_FXH.con(c);var color=big?hot:cold,from=c.e.from;
      c.dim(big?.69:.46).castPose(color[2]).sfx('zap');
      var a=M.bindCast(c,'arc',read,{big:big,c:color,tid:M.castTarget(c),s:c.dx<0?-1:1,
        origin:point(c.ux,c.uy),near:point(from[0],from[1]),aim:point(c.cx,c.cy),span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('stepScorch',{a:a,dur:a.span+.98});
        c.fangArt=c.fx('h1_cav_kakashi',{a:a,dur:a.span+.98});
      }
    },cancel:M.cancelCast
  });
});
// 중심이 희고 바깥쪽이 짙은 방전. 잔가지는 같은 줄기를 따라가며 갈라진다.
function fork(g,x,y,tx,ty,size,C,k,small){
  var dx=tx-x,dy=ty-y,len=Math.sqrt(dx*dx+dy*dy);
  if(len<1||size<.04)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  var w=Math.min(len*.11,6)*(.7+.25*sin(k));
  g.beginPath();g.moveTo(0,0);g.lineTo(len*.22,w*.8);
  g.lineTo(len*.37,-w);g.lineTo(len*.48,w);
  g.lineTo(len*.67,-w*.37);g.lineTo(len*.63,w*.72);g.lineTo(len,0);
  g.lineJoin='bevel';
  g.lineWidth=size*3;g.strokeStyle=C[0];g.stroke();
  g.lineWidth=size*2;g.strokeStyle=C[1];g.stroke();
  g.lineWidth=size;g.strokeStyle=white;g.stroke();
  if(!small&&len>21){
    g.beginPath();g.moveTo(len*.37,-w);g.lineTo(len*.3,-w*2.8);
    g.lineTo(len*.43,-w*2.3);g.lineTo(len*.46,-w*3.5);
    g.lineWidth=size*1.35;g.strokeStyle=C[1];g.stroke();
    g.lineWidth=size*.63;g.strokeStyle=white;g.stroke();
  }
  g.restore();
}
// 칼등의 홈 셋에 전기가 차오른다. 손잡이와 날 사이에는 구릿빛 두 갈래 코등이를 둔다.
function blade(g,C,t,small){
  poly(g,ink,[-18,0,-15,-4,-12,-3,1,-3,3,-7,29,-5,42,0,29,6,7,6,2,4,-14,3]);
  poly(g,iron,[-16,0,-14,-2,0,-2,0,2,-13,2]);
  for(var j=-13;j<-2;j+=3){
    poly(g,j===-13?gold:C[1],[j,-2,j+2,-2,j+1,2,j-1,2]);
  }
  poly(g,iron,[3,-5,28,-4,39,0,28,5,6,5]);
  poly(g,edge,[3,0,39,0,28,5,7,5,3,3]);
  poly(g,white,[4,1,28,3,39,0,28,5,8,5]);
  poly(g,C[0],[5,-5,29,-4,40,0,24,-1,7,0]);
  poly(g,C[2],[4,-5,28,-4,39,0,27,-3,8,-3]);
  for(j=0;j<3;j++){
    var d=8+j*6;
    poly(g,C[1],[d,0,d+4,-4,d+6,-4,d+1,1]);
    if(!small)poly(g,sin(t*25-j)>0?white:C[2],[d,0,d+4,-4,d+5,-4,d+2,-1]);
  }
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    poly(g,ink,[-4,1,-3,-6,8,-12,4,-5,2,1]);
    poly(g,brass,[-3,0,-2,-5,6,-10,3,-5,1,0]);
    poly(g,gold,[-3,0,-2,-5,6,-10,0,-4,0,0]);
    g.restore();
  }
  poly(g,ink,[-5,0,0,-5,5,0,0,5]);
  poly(g,C[1],[-3,0,0,-3,3,0,0,3]);
  poly(g,white,[-2,0,0,-3,1,0,0,1]);
}
// 땅속의 경첩을 중심으로 맞물리는 쇠 이빨. 닫힌 뒤에는 붙잡힌 발만 따라간다.
function jaw(g,C,small){
  poly(g,ink,[-4,5,3,6,13,-3,14,-15,11,-25,5,-28,8,-20,1,-20,7,-15,0,-11,6,-9,-1,-4,-6,-1]);
  poly(g,iron,[-2,4,3,4,11,-3,13,-15,10,-24,7,-26,10,-18,4,-19,9,-14,3,-11,9,-10,1,-4]);
  poly(g,C[1],[2,4,9,-5,11,-19,13,-15,11,-4]);
  poly(g,edge,[-1,-3,6,-9,9,-10,7,-6]);
  poly(g,white,[1,-3,6,-9,9,-10]);
  poly(g,white,[1,-11,8,-15,9,-12]);
  poly(g,C[2],[2,-20,9,-18,8,-15]);
  poly(g,white,[5,-28,10,-24,11,-19]);
  if(!small){
    poly(g,C[2],[6,0,10,-7,9,-3]);
    poly(g,gold,[9,-15,11,-20,11,-13]);
  }
  oval(g,0,0,6,6,ink);oval(g,0,0,4.7,4.7,brass);oval(g,-.5,-.6,3.8,3.8,gold);
  oval(g,0,0,2,2,iron);
  g.fillStyle=white;g.fillRect(-2,-3,2,1.5);
}
function clamp(g,a,v,d,small,still){
  var h=a.hold,w=h&&v.vu[h.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==h.until||v.sim.t>=h.until||v.sim.result)return;
  var C=a.c,x=w.x*16+8,y=w.y*16+14;
  var open=still?0:1-ramp((d-.14)/.18),shrink=still?1:ramp((d-.36)/.32);
  var size=(still?1:.45+.55*out(d/.16))*(1-.72*shrink);
  place(g,x,y,0,1);
  g.globalAlpha*=ramp((h.until-v.sim.t)/.18);
  for(var i=-1;i<=1;i+=2){
    var z=5+7*open;
    place(g,i*z,1,i*(open*.82-.23),size);g.scale(i,1);
    jaw(g,C,small||shrink>.7);
    g.restore();
  }
  if(!shrink)fork(g,-14,0,14,1,1.1,C,d*30,small);
  else stroke(g,-6,1,6,1,2,1.8,C[0],C[2]);
  g.restore();
}
function destination(a,v){
  if(a.target)return a.target;
  var w=v.vu[a.tid];return w&&!w.gone&&!w.u.veil?point(w.x,w.y):a.aim;
}
// 번개가 달린 실제 길만 땅에 남겨 둔다. 뒷칸이 막히면 두 번째 흠집은 생기지 않는다.
function scar(g,p,q,go,d,C,small,still){
  var dx=q.x-p.x,dy=q.y-p.y;
  if(dx*dx+dy*dy<1)return;
  var x=p.x+dx*go,y=p.y+dy*go;
  stroke(g,p.x,p.y+6,x,y+6,2,7,ink,C[0]);
  fork(g,p.x,p.y+6,x,y+6,1.55,C,still?0:d*26,small);
  if(!small){
    for(var i=1;i<=3;i++){
      var u=i*.22,s=i%2?1:-1;
      var h=s*9*(1-ramp(d/.55));
      stroke(g,p.x+dx*u*go,p.y+dy*u*go+4,p.x+dx*u*go-9,p.y+dy*u*go+h,2,2,C[1],white);
    }
  }
}
// 먼저 뻗은 양쪽 날이 번개의 꼬리를 물어 닫는다. 지면에 그려 병사와 명중 지점은 가리지 않는다.
function bite(g,a,b,d,small,still){
  if(d>.55)return;
  var C=a.c,close=still?.7:out((d-.19)/.24),go=still?1:out((d+.025)/.18);
  place(g,b.x,b.y,0,1);g.scale(a.s,1);
  g.rotate(Math.atan2(b.y-a.origin.y,(b.x-a.origin.x)*a.s));
  g.translate(-51+16*go+7*close,0);
  g.globalAlpha*=go*(1-ramp((d-.32)/.23));
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.rotate(-(.49*(1-close)+.03));
    poly(g,ink,[-30,-28,-9,-14,9,-15,7,-19,44,-14,51,-6,44,3,40,-4,5,-3,-11,1,-5,-6,-22,-5,-15,-10]);
    poly(g,C[0],[-26,-24,-9,-13,12,-13,10,-17,43,-13,49,-6,44,1,41,-5,4,-4,-6,-1,-2,-7,-18,-6,-12,-10]);
    poly(g,C[1],[-26,-24,-8,-13,12,-13,10,-17,43,-13,49,-6,42,-10,17,-13,19,-10,-9,-11]);
    poly(g,C[2],[-16,-18,-8,-13,9,-13,-8,-12]);
    for(var j=0;j<4;j++){
      var x=8+j*9;
      poly(g,C[1],[x,-6,x+9,-6,x+6,j%2?2:4]);
      poly(g,white,[x,-6,x+7,-6,x+6,j%2?2:4]);
    }
    poly(g,white,[31,-13,43,-13,49,-6,42,-11]);
    if(!small)fork(g,-4,-9,-33,-10,1.6,C,d*34+i,true);
    g.restore();
  }
  g.restore();
}
X.kind('stepScorch',{L:0,draw:function(g,p,z,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,age=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d>.92)return;
  g.save();g.globalAlpha*=1-ramp((d-.37)/.55);
  scar(g,a.origin,a.near,still?1:out((age+.01)/.16),d,a.c,small,still);
  if(a.behind)scar(g,a.near,a.behind,1,d,a.c,small,still);
  var b=destination(a,v);
  if(a.hit){
    if(!a.big)bite(g,a,b,d,small,still);
    var size=still?1:out((d+.02)/.23);
    for(var i=-1;i<=1;i+=2){
      place(g,b.x,b.y+7,0,size);g.scale(i,1);
      poly(g,ink,[0,-2,12,-4,20,0,36,-4,21,2,23,6,9,2,0,4]);
      poly(g,a.c[1],[0,-1,12,-3,21,1,12,-1,8,1,14,2,0,1]);
      g.restore();
    }
  }
  g.restore();
}});
// 각성은 접힌 두 도체 사이에 번개를 모은다. 명중한 순간에만 아래로 방전한다.
function crown(g,a,b,t,d,small,still){
  if(d>.52)return;
  var C=a.c,open=still?1:out((t+.03)/a.span),drop=still?.6:a.hit?out(d/.19):0;
  place(g,b.x,b.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((d-.23)/.29);
  for(var s=-1;s<=1;s+=2){
    var x=s*(12+17*open+10*drop),y=-24-14*open+21*drop;
    place(g,x,y,s*(.15+.78*drop),.72+.28*open);g.scale(s,1);
    poly(g,ink,[-10,-8,2,-10,12,-6,10,6,6,14,3,3,-2,6,-5,0,-11,-1]);
    poly(g,iron,[-8,-7,2,-9,10,-5,9,5,6,11,4,0,0,4,-4,-2,-9,-2]);
    poly(g,gold,[-8,-7,2,-9,10,-5,7,-3,2,-7,-7,-5]);
    poly(g,C[1],[-9,-1,2,-6,6,-1,6,11,4,0,0,4,-3,-1]);
    poly(g,C[2],[-4,-2,2,-4,3,0,0,3]);
    poly(g,white,[-5,-3,2,-5,-2,-1]);
    g.restore();
    if(a.hit){
      fork(g,x,y,0,3,2.1,C,t*42+s,small);
      if(!small)fork(g,x,y,x*1.4,14,1,C,t*34-s,true);
    }
  }
  if(!a.hit)fork(g,-24,-36,24,-36,1.3,C,t*42,small);
  else{
    fork(g,0,-62,0,-1,3.9*(1-.6*drop),C,t*32,small);
    if(!small)fork(g,-5,-38,-14,-6,1.7,C,t*48,false);
  }
  g.restore();
}
function flash(g,a,v,t,d,small,still){
  var b=destination(a,v),C=a.c;
  if(a.big)crown(g,a,b,t,d,small,still);
  if(d>.41)return;
  // 칼끝을 세워 모은 뒤 들어온 방향으로 한 번에 지나간다. 새겨진 칼날은 대상을 지나며 일직선이 된다.
  var tilt=a.big?1.23:.34,aim=Math.atan2(b.y-a.origin.y,(b.x-a.origin.x)*a.s);
  var charge=still?1:out(t/a.span),strike=still?.52:a.hit?out((d+.024)/.16):0;
  var ang=aim-tilt*(1-strike)-.35*(1-charge)+.32*strike;
  var x=a.origin.x+(b.x-a.origin.x)*charge,y=a.origin.y+(b.y-a.origin.y)*charge;
  var k=still?.75:(.64+.32*charge)*(1-.58*ramp((d-.16)/.24));
  var reach=(37-25*strike)*k;
  place(g,x-a.s*reach*cos(ang),y-reach*sin(ang),0,1);g.scale(a.s,1);g.rotate(ang);g.scale(k,k);
  g.globalAlpha*=1-ramp((d-.13)/.28);
  blade(g,C,t,small);
  fork(g,1,-5,42,0,1.18,C,31*t,small);
  if(!small)fork(g,-14,0,28,6,.86,C,34*t+6,true);
  g.restore();
  if(!a.hit||d>.32)return;
  var radius=still?22:14+32*out(d/.14);
  place(g,b.x,b.y,0,1);g.scale(a.s,1);g.rotate(aim);
  g.globalAlpha*=1-ramp((d-.073)/.25);
  if(!a.big){
    stroke(g,-37,0,radius+7,-4,1,10,C[0],C[1]);
    stroke(g,-39,1,radius+6,-4,2,4,C[2],white);
    for(var i=-1;i<=1;i+=2){
      fork(g,0,0,radius*.8,i*radius*.53,1.64,C,i+23*t,small);
      if(!small)fork(g,-4,0,radius*.39,i*radius*.8,1.12,C,i+31*t,true);
    }
  }
  poly(g,white,[-11,0,-3,-2,0,-9,2,-2,12,0,2,2,0,9,-3,2]);
  g.restore();
}
X.kind('h1_cav_kakashi',{L:1,draw:function(g,p,z,time,v,x,y){
  var a=p.a;
  if(!a){place(g,x,y,0,.8);g.scale(p.dx<0?-1:1,1);blade(g,p.up?hot:cold,p.still?0:z,p.lean);g.restore();return;}
  if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d<.53)flash(g,a,v,t,d,small,still);
  if(a.hold)clamp(g,a,v,d,small,still);
}});
// art2와 art3에서 쓰는 손과 안장 좌표를 읽어 나이와 공격 자세에 맞춰 전기를 붙인다.
function hand(a,name,pose){
  var b=a.hand;if(b&&b.name===name&&b.pose===pose)return b;
  var o=D.dressParse(String(name||'').split('#')[1]),mount=D.WI_MOUNT[o.wi];
  var seat=mount&&!mount.none?mount.at||[27.6,44.6,.8]:[31,51,1];
  var act=o.act&&D.heroActSpec({wi:o.wi,age:o.g,wa:o.wa},o.act);
  var atk=pose==='atk',hit=pose==='hit',cast=pose==='cast';
  var h=act&&act.hand||(atk?[48.5,42]:hit?[42,45.5]:cast?[43.5,33]:[44.5,47.5]);
  var lean=(atk?.12:hit?-.17:cast?-.05:0)+(act?act.lean:0)+(o.g==='elder'?.15:0);
  var z=o.g==='child'?.74:o.g==='teen'?.9:1,dx=atk?1.2:hit?-1.6:0,x=h[0]-31,y=h[1]-51;
  return a.hand={name:name,pose:pose,
    x:(seat[0]-32+seat[2]*(dx+1+z*(x*cos(lean)-y*sin(lean)-1)))*.25,
    y:(seat[1]-64+seat[2]*(10.5+z*(x*sin(lean)+y*cos(lean)-10.5)))*.25,
    angle:lean+(act?act.turn:0)+(atk?1.2:hit?-.55:cast?-.12:.32)-pi/2,z:z*seat[2]};
}
function grip(g,a,w,v,front,name,pose,step){
  var h=hand(a,name,pose),still=v.calmN,small=M.compact(v),t=still?0:v.gclk-a.end;
  var swing=still?0:w.lunge?sin(w.lunge.t*pi):step?.2:0;
  var length=9+4*swing;
  place(g,h.x,h.y,h.angle,h.z);
  if(!front){
    stroke(g,-2,0,length+2,0,0,4+swing*2,hot[0],hot[1]);
    if(!small)fork(g,-1,0,length,-3-swing,.9,hot,t*28,true);
  }else{
    fork(g,0,1,length,0,1,hot,t*38,true);
    poly(g,white,[length-2,0,length,-2,length+2,0,length,2]);
    if(!small&&swing>0)fork(g,length*.7,0,length+4,5*swing,.74,hot,t*35,true);
  }
  g.restore();
}
M.solo.kakashi={floor:1,delay:.05,span:.77,
  scene:function(g,p){
    var a=p.arc;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.origin.x,a.origin.y,a.near.x,a.near.y,-5,3,a.c[0],a.c[2]);
  },
  draw:function(g,p,t,v){
    var a=p.arc;if(!a||a.cut||!a.hit||!a.behind)return;
    var b=a.target,h=a.behind,u=out(t);
    for(var i=-1;i<=1;i+=2){
      var x=b.x+(h.x-b.x)*u,y=b.y+(h.y-b.y)*u;
      fork(g,x,y+5,x+i*(17-8*u),y-16*sin(t*pi),1.2,a.c,t*22+i,false);
    }
  }
};
})(DS);
