// 앞으로 터진 바람이 소나기를 부른다. 각성 때는 하늘에서 땅을 때린 바람이 다시 솟구친다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#170f35',sea='#2348ac',sky='#449fff',mint='#62edff',mist='#c1f9ff',snow='#fffef0';
var red='#c52435',peach='#ff6541',rust='#a53c1c',sun='#ff9e19',gold='#ffdc42',lemon='#fff699';
function foe(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.source.u.side)return w;
}
// 모은 바람은 첫 타에 풀린다. 밀림과 기세 변화는 마지막 타의 사건만 읽는다.
function read(c,ev,i){
  var a=c.bellows,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic',M.drainOne);
  if(!b)return;
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  var w=foe(v,a);if(!w)return;
  b.x=w.x*16+8;b.y=w.y*16+6;b.ox=c.v.x*16+8;b.oy=c.v.y*16+6;
  b.angle=Math.atan2(b.y-b.oy,b.x-b.ox);
  var down=a.big&&e.last;
  if(down)a.drain=b.loss||0;
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  c.boom(down?'quakeHit':'wind').shake(down?.46:.31).stop(down?.09:.06);
  if(v.calmN)return;
  if(v.skLast[a.id]===c){
    if(!down)c.lunge(cos(b.angle),sin(b.angle));
    if(!e.last)M.windup(c,'rise',a.times[1]-a.times[0],7);
    else M.windup(c,down?'sink':'back',.21,down?4:2);
  }
  c.light(w.x,w.y,down?52:40,down?gold:mist,.85,.35);
  c.fx('shock',{x:w.x,y:w.y+.2,r0:6,r:down?46:33,w:down?4:3,c:mist,dur:.52});
  if(M.compactCast(v))return;
  if(e.last)c.flash(down?lemon:snow,down?.1:.06);
  if(down){
    c.fx('crack',{x:w.x,y:w.y+.3,r:33,n:8,c:gold,dur:2.2});
    c.fx('shock',{x:w.x,y:w.y+.2,r0:4,r:36,w:2,c:gold,dur:.45,d:.08});
    c.burst(w.x,w.y,[rust,snow,gold],14,{spd:80,up:65,life:.64,grav:150,size:2});
  }else c.spray(w.x,w.y-.2,[snow,mint,lemon],12,b.angle,.6,{spd:160,up:12,life:.45,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('allmight',big),{guest:'allmight',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'앞바람에 이어 땅을 내리쳐 돌풍 일으키기':'주먹 바람으로 소나기 부르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(gold).sfx('charge');
      var a=M.bindVolley(c,'bellows',big,read);
      a.target=M.castTarget(c);a.s=c.dx?c.dx<0?-1:1:c.u.face<0?-1:1;
      a.drain=0;a.hot=c.u._wiS===c.e.sk&&c.u._wiK>1;
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'back',a.times[0],big?6:5);
      if(!c.calm){
        c.light(c.ux,c.uy-.5,31,a.hot?gold:sky,.55,a.times[0]);
        c.fx('stormbellows',{L:0,a:a,dur:c.e.dur+1.05});
      }
      c.fx('stormbellows',{L:1,a:a,dur:c.e.dur+1.05});
    }
  });
});
// 등 뒤에서 모인 바람이 잠깐 오그라들었다가 겨눈 쪽으로 풀린다.
function gather(g,a,x,y,angle,k,small){
  var pull=out(k/.68),snap=ramp((k-.72)/.28),r=14+12*pull-14*snap;
  var rim=a.hot?sun:sky,glint=a.hot?lemon:mist;
  place(g,x,y,angle,1);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    var left=-r*(1.46+.3*i),h=r*(1+.13*i),right=7+5*pull+8*snap;
    stroke(g,left,h*.74,right,6,1.37*h,6+3*pull,a.hot?red:sea,rim);
    stroke(g,left+2,h*.74,right+4,5,1.23*h,4+2*pull,glint,snow);
    if(!small)for(var j=0;j<3;j++){
      var t=(j*.33+k*1.6)%1,d=left*(1.7-t*1.45),z=h*(.7+.4*j)*(1-.55*t);
      stroke(g,d,z,d+16+9*t,z*.77,-7*sin(pi*t),3*sin(pi*t),rim,snow);
    }
    g.restore();
  }
  if(a.big)stroke(g,-r*1.25,-r*1.2,-r*.57,r*1.25,1.3*r,5,mint,snow);
  g.restore();
}
// 멀어질수록 부푸는 공기 벽. 물결 앞면이 적을 지나가고 나면 뒤에 남은 물결도 차례로 빠져나간다.
function gust(g,b,t,big,small){
  var q=out(t/.42),fade=1-ramp((t-(big?.16:.29))/.51);
  if(!fade)return;
  var hit=Math.hypot(b.x-b.ox,b.y-b.oy),L=hit+12+(big?119:94)*q,H=L*.39+6;
  place(g,b.ox,b.oy,b.angle,1);g.globalAlpha*=fade;
  g.save();g.globalAlpha*=.32;g.fillStyle=mist;
  g.beginPath();g.moveTo(6,0);
  g.bezierCurveTo(L*.37,-H*.28,L*.88,-1.65*H,L,0);
  g.bezierCurveTo(L*.88,1.65*H,L*.37,H*.28,6,0);
  g.fill();g.restore();
  for(var i=0;i<(small?2:3);i++){
    var x=L*(.8-.216*i+.09*t),h=H*(.91-.215*i);
    stroke(g,x,-h,x,h,-h*.94,10-i*2,sky,snow);
    stroke(g,x-2,-h,x-3,h,-h*.91,6-i,mist,snow);
    if(!small)stroke(g,x-11,-h*.87,x-13,h*.86,-h*.96,2,mint,snow);
  }
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    var a=H*(.94+.11*i+.1*sin(13*t+3*i));
    stroke(g,4,5,L*.83,a,a*.51,7,sea,mint);
    stroke(g,6,4,L*.87,a*.95,a*.52,5,mist,snow);
    stroke(g,4,6,L*(.89-.14*i),a*.48,-a*.18,6*(1-q)+1.6,sun,lemon);
    if(!small)for(var j=0;j<5;j++){
      var k=(j*.36+.21*i+1+t*2.1)%1,z=L*(.28+.71*k),y=(.06+j*.081)*z;
      stroke(g,z-10-19*k,y*.73,z+5,y,3,3*sin(k*pi),j===2?gold:mist,snow);
    }
    g.restore();
  }
  g.restore();
}
// 첫바람 위의 공기가 모이며 납작해진다. 끝 박자 직전에만 지면까지 내리꽂힌다.
function drop(g,x,y,t,small){
  var k=out(t/.63),fall=ramp((t-.61)/.39);
  if(!k)return;
  place(g,x,y-26-25*k+51*fall,0,k);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    var r=37-20*fall,h=9+40*fall;
    stroke(g,r,-h,0,9,-r*.8,11,peach,lemon);
    stroke(g,r-3,-h,0,8,-r*.61,7,gold,snow);
    if(!small)stroke(g,r+8,-h-7,9,5,-r*.94,3,mint,snow);
    g.restore();
  }
  var twist=7*sin(t*11);
  stroke(g,-41,-6+twist,34,-17-twist,-22,7,sky,mist);
  stroke(g,-35,4-twist,39,-12+twist,14,6,mist,snow);
  g.restore();
}
// 지면을 때린 바람이 위로 말려 올라간다. 두 겹의 나선은 위로 갈수록 퍼지고 흙먼지가 그 틈을 따른다.
function updraft(g,a,b,t,small){
  var rise=out(t/.36),fade=1-ramp((t-.29)/.65);
  if(!fade)return;
  var height=18+rise*72;
  place(g,b.x,b.y+8,0,1);g.globalAlpha*=fade;g.scale(a.s,1);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    var w=16+rise*48;
    g.save();g.globalAlpha*=.34;
    poly(g,lemon,[0,0,10,0,w*.32,-height*.44,w,-height,0,-height]);g.restore();
    stroke(g,1,0,w,-height,-w*.65,12,peach,gold);
    stroke(g,1,0,w-5,-height,-w*.7,8,lemon,snow);
    if(!small)stroke(g,0,0,w*.59,-height*.91,-w*.52,5,sun,snow);
    g.restore();
  }
  for(i=0;i<4;i++){
    var k=(i*.25+t*1.08)%1,y=-height*k,r=13+k*k*56;
    var size=(small?7:11)*Math.min(1,(1-k)*6,k*10);
    stroke(g,-r,y+2,r,y-12,-r*.39,size*.57,sky,mist);
    stroke(g,-r*1.16,y+4,r*1.12,y-14,r*.66,size,mint,snow);
    if(!small)stroke(g,-r*1.11,y+10,r*.89,y-5,r*.36,size*.29,gold,lemon);
  }
  if(!small)for(i=0;i<12;i++){
    var q=(i*.37+t*1.62)%1,angle=4*i+t*12,d=22+q*48;
    place(g,d*cos(angle),-height*q+4*sin(angle),angle,(1-q)*.85);
    poly(g,ink,[-5,1,1,-4,5,-2,3,4,-3,5]);
    poly(g,sun,[-4,1,1,-3,4,-2,2,1,-2,3]);
    g.restore();
  }
  g.restore();
}
// 실제로 밀린 거리만큼 모래가 갈라진다. 적이 닿기 전에는 발자국도 그리지 않는다.
function skid(g,w,b,t,small){
  var h=b.push[0],fade=1-ramp((t-.18)/.69);if(!h||!fade)return;
  var l=Math.hypot(h.dx,h.dy);
  var dx=w.x*16+8-h.x,dy=w.y*16+14-h.y,d=l*sat((dx*h.dx+dy*h.dy)/(l*l));
  if(d<.05)return;
  place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);g.globalAlpha*=fade;
  for(var i=-1;i<=1;i+=2){
    stroke(g,0,1.5*i,d,4*i,3*i,6,ink,sun);
    if(!small)for(var j=6;j<d;j+=8){
      var k=i*(4+2*sin(t*6+j));poly(g,gold,[j-4,k,j,k+i*2,j+1,k+i*5,j-2,k+i*3]);
    }
  }
  g.restore();
}
function impact(g,b,t,down,small){
  var p=out(t/.34),z=1-ramp(t/.34);
  if(!z)return;
  place(g,b.x,b.y,down?pi*.5:b.angle,z*(down?1.22:1));
  if(b.hits.length){
    poly(g,sun,[-19,-3,-8,-6,-3,-21,4,-10,18,-16,10,-4,23,2,9,6,12,17,1,10,-7,18,-6,5]);
    poly(g,lemon,[-16,-3,-6,-4,-3,-16,2,-6,13,-12,8,-2,16,2,6,4,8,12,1,7,-5,14,-4,3]);
    poly(g,snow,[-13,-2,-2,-3,-3,-9,0,-4,7,-6,6,-1,10,1,3,2,5,8,0,4,-3,7,-2,1]);
  }else if(b.blocks.length)stroke(g,6,-14,6,14,16,7,sky,mist);
  g.restore();
  if(!b.hits.length||small)return;
  place(g,b.x,b.y,0,1);
  for(var i=0;i<7;i++){
    g.rotate(2*pi/7);
    stroke(g,12+12*p,0,15+29*p,1,4,4*z,peach,lemon);
  }
  g.restore();
}
// 게이지를 깎은 만큼만 금빛 조각이 빠져나간다.
function shards(g,a,b,t){
  var k=sat(t/.56);if(!a.drain||!k||k>=1)return;
  for(var i=0;i<Math.ceil(a.drain/10);i++){
    var h=i*2+1,q=sat((a.drain-10*i)/10);
    place(g,b.x+sin(h)*(12+12*k),b.y-9+30*k*k-6*sin(k*pi+h),k*3+h,(1-k*k)*q);
    poly(g,ink,[-5,-2,0,-4,6,-2,4,2,-4,3]);
    poly(g,gold,[-4,-1,0,-3,5,-1,3,1,-3,2]);
    g.restore();
  }
}
// 앞바람이 걷히면 그 뒤를 따라 짧게 소나기가 내린다.
function shower(g,b,t){
  var q=sat((t-.26)/.75);if(!q||q>=1)return;
  place(g,b.x,b.y,0,1);g.globalAlpha*=sin(pi*q);
  for(var i=0;i<16;i++){
    var y=-53+95*((q*1.7+i*.39)%1),x=-52+103*((i*.56)%1)-y*.17;
    stroke(g,x,y,x-3,y+8+5*sin(i),0,1.6,mint,mist);
  }
  g.restore();
}
X.kind('stormbellows',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=foe(v,a),caster=M.visibleCaster(v,a);
  if(!w||!caster||p.t>=p.dur)return;
  var first=a.taps[0],b=a.end||first,small=M.compactCast(v);
  if(b&&b.x==null)return;
  if(v.calmN){
    if(!a.end&&p.L){
      gather(g,a,a.x,a.y,a.s>0?0:pi,0,true);
    }
    return;
  }
  var age=v.gclk-(b?b.at:a.at);
  if(!p.L){
    if(a.end)skid(g,w,b,age,small);
    return;
  }
  var x=a.end?b.x:w.x*16+8,y=a.end?b.y:w.y*16+6;
  var ox=caster.x*16+8,oy=caster.y*16+6,angle=Math.atan2(y-oy,x-ox);
  if(!first)gather(g,a,ox,oy,angle,sat(age/a.times[0]),small);
  else if(first.x!=null){
    var dt=v.gclk-first.at;
    if(first.hits.length){
      gust(g,first,dt,a.big,small);
      if(!a.big&&!small)shower(g,first,dt);
    }
  }
  if(a.big&&first){
    if(!a.end&&first.hits.length)drop(g,x,y,sat(age/(a.times[1]-a.times[0])),small);
    if(a.end&&b.hits.length)updraft(g,a,b,age,small);
  }
  if(b)impact(g,b,age,a.big&&a.end,small);
  if(b&&!small)shards(g,a,b,age);
}});
// 바람이 빠져나간 뒤에는 흙덩이가 저마다 다른 높이에서 땅으로 돌아온다.
M.solo.allmight={floor:1,delay:.06,span:1,
  scene:function(g,p){
    var a=p.bellows,w=a&&a.source;
    if(!w||w.gone||a.cut||a.end||w.u.dead||w.u.veil)return;
    var k=p.h,s=a.s;
    for(var i=-1;i<=1;i+=2)stroke(g,p.x-s*24,p.y+i*8,p.x+s*7,p.y-4,i*(8+14*k),3,sea,mint);
  },
  draw:function(g,p,t,v){
    var a=p.bellows,b=a&&a.end;
    if(!b||!b.hits.length||b.x==null||!M.visibleCaster(v,a)||!foe(v,a)||M.compactCast(v))return;
    var q=out(t),fade=1-ramp((t-.54)/.46);
    place(g,b.x,b.y+7,0,1);g.globalAlpha*=fade;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(14+58*q),-8,17*s,9*fade,sea,mist);
      stroke(g,s*10,-3,s*(9+51*q),-17,14*s,5*fade,mist,snow);
      for(var i=0;i<6;i++){
        var life=.63+.28*sin(i*1.9+s),r=sat(t/life);
        if(r>=1)continue;
        var height=9+31*life*life,z=s*(3+(15+i*9)*r),lift=4*height*r*(1-r);
        place(g,z,2-lift+i%2*7,s*(i+6*r),(1-i*.1)*(1-ramp((r-.82)/.18)));
        poly(g,ink,[-5,-1,-1,-4,4,-3,6,1,1,5,-4,3]);
        poly(g,rust,[-4,-1,-1,-3,3,-2,4,0,1,4,-3,2]);
        poly(g,sun,[-4,-1,-1,-3,3,-2,1,0,-2,1]);
        g.restore();
      }
    }
    g.restore();
  }
};
})(DS);
