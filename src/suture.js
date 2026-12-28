// 붕대 두루마리와 진료 가방. 회복한 사람과 방어가 오른 사람을 따로 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#172039',navy='#244568',teal='#086c77',jade='#0db993',mint='#7bffcf',ice='#cfffee',
    cotton='#fff7df',blue='#82bbcb',white='#ffffff',gold='#ffbb40',sun='#fff391',
    wine='#952b54',red='#f64b61',pink='#ffada0';
function read(c,ev,i){
  var a=c.suture,e=ev[i],v=c.V,b={at:v.gclk,heal:[],clean:[]},seen=Object.create(null);
  a.pulses.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    // 최대 체력도 늘어난 첫 박자에는 같은 사람에게 회복 사건이 두 번 온다.
    if(h.t==='heal'&&h.v>0&&!h.drain&&b.heal.indexOf(h.id)<0)b.heal.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
    if(a.big&&a.pulses.length===1&&h.t==='buff'&&h.s==='def'&&!seen[h.id]){
      seen[h.id]=true;
      if(M.bestow(c,ev,i,'def',wrap))a.party.push(h.id);
    }
  }
  if(e.last)c.boom('heal');
  else if(a.pulses.length===1)c.sfx('heal');
  else c.sfx('tap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shoko',big),{guest:'shoko',own:1,tier:big?5:4,
    motion:big?'맥박 여섯 번에 맞춰 붕대 자르기':'진료 가방에서 붕대 두 번 풀기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(mint);
      var a=M.bindCast(c,'suture',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        pulses:[],party:[],times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sutureCloth',{a:a,dur:c.e.dur+.94});
        c.fx('sutureKit',{a:a,dur:c.e.dur+.98});
      }
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function cross(g,x,y,k,c,b){
  place(g,x,y,0,k);
  for(var i=1;i>=0;i--){
    box(g,i?b:c,-5-i,-2-i,10+2*i,4+2*i);
    box(g,i?b:c,-2-i,-5-i,4+2*i,10+2*i);
  }
  box(g,white,-1,-4,1,2);box(g,white,-4,-1,2,1);g.restore();
}
function glint(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,gold,[0,-8,2,-2,6,0,1,2,0,8,-2,2,-6,0,-1,-2]);
  poly(g,white,[0,-5,1,-1,5,0,1,1,0,5,-1,1,-5,0,-1,-1]);g.restore();
}
// 팔에 감은 붕대. 걸을 때는 늘어진 끝만 흔들리고 찌르면 손목에서 앞쪽으로 팽팽해진다.
// 맞을 때 겹친 천은 충격이 온 쪽으로 넓게 벌어져 받친다.
function wrap(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,q=M.wrist(w.plate,name,calm?'':pose),l=!calm&&w.lunge,h=!calm&&w.hit;
  var walk=calm?0:step===1?1:step===2?-1:0,side=w.u.face<0?-1:1;
  var push=l?sin(pi*sat(l.t)):0,brace=h?sin(pi*sat(h.t)):!calm&&pose==='hit'?.8:0;
  var angle=q.angle-.36+.14*walk;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*side)-angle;
    angle+=push*Math.atan2(sin(aim),cos(aim));
  }else if(h)angle+=brace*(.36+Math.atan2(-h.dy,-h.dx*side));
  var z=calm?1:.52+.48*out((v.gclk-a.at)/.24);
  place(g,q.x,q.y,angle,q.z*z*.83);
  var len=6+walk*1.7+10*push,dip=4+walk*1.4-4*push;
  poly(g,ink,[1,-2,1,2,-len*.45,3+dip*.55,-len-1,dip+2,-len,dip-2]);
  poly(g,cotton,[1,-1,1,1,-len*.45,2+dip*.55,-len,dip+1,-len+.5,dip-1]);
  stroke(g,-1,1,-len,dip+1,-2,1.3,teal,mint);
  if(push>.05){
    stroke(g,0,-2,6+push*10,0,-4*push,4*push,teal,ice);
    stroke(g,0,2,5+push*9,0,3*push,3*push,jade,white);
  }
  if(brace>.05){
    place(g,3,0,0,brace);
    poly(g,ink,[0,-10,6,-5,8,0,6,5,0,10,-2,0]);
    poly(g,mint,[0,-9,5,-4,6,0,5,4,0,9,-1,0]);
    for(var i=-1;i<=1;i++)stroke(g,1,i*5,6-Math.abs(i)*2,i*4,-.8,2.7,teal,white);
    if(!M.compact(v))glint(g,7,0,.65);
    g.restore();
  }
  g.scale(1+.3*push,1+.39*brace);
  poly(g,ink,[-3,-4,3,-4,5,-1,4,3,1,5,-4,3,-5,-1]);
  poly(g,blue,[-3,-3,2,-3,4,-1,3,2,1,4,-3,2,-4,-1]);
  poly(g,cotton,[-3,-3,1,-3,4,0,2,2,-4,0]);
  poly(g,white,[-3,1,3,-2,4,0,-2,3]);
  box(g,teal,-1,-2,3,4);box(g,gold,0,-1,2,2);g.restore();
}
// 둥근 심과 풀려 나오는 천의 옆면. 겉감과 안감이 번갈아 보인다.
function roll(g,x,y,t,z){
  place(g,x,y,t,z);
  box(g,ink,-7,-6,13,12);box(g,blue,-6,-5,11,10);box(g,cotton,-6,-5,11,7);
  box(g,white,-6,-4,11,2);box(g,jade,-4,-5,2,10);
  for(var i=0;i<3;i++)oval(g,4,0,5-i*1.1,6.3-i*1.1,[ink,blue,cotton][i]);
  oval(g,4,0,1.7,2.3,navy);g.restore();
}
function ribbon(g,x,y,dx,dy,bend,thick,trim){
  var d=Math.hypot(dx-x,dy-y);if(d<1||thick<.1)return;
  place(g,x,y,Math.atan2(dy-y,dx-x),1);
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(d*.4,bend,d*.6,-bend,d,0);
  g.strokeStyle=ink;g.lineWidth=thick+1.8;g.stroke();
  g.strokeStyle=blue;g.lineWidth=thick;g.stroke();
  if(thick>2){g.strokeStyle=cotton;g.lineWidth=thick-.95;g.stroke();}
  g.strokeStyle=trim;g.lineWidth=thick*.28;g.stroke();g.restore();
}
// 첫 박자부터 몸에 붙는 붕대와 달리 십자는 체력이 실제로 오른 곳에만 뜬다.
function aid(g,v,b,small,heavy){
  var age=v.gclk-b.at;if(age>.41)return;
  var t=v.calmN?.5:out(age/.41),wing=sin(pi*t),n=0;
  g.save();g.globalAlpha*=1-ramp((age-.27)/.14);
  for(var j=0;j<2;j++){
    var list=j?b.clean:b.heal;
    for(var i=0;i<list.length;i++){
      var w=v.vu[list[i]];
      if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+9,0,small?.86:1);g.scale(w.u.face<0?-1:1,1);
      if(j){
        glint(g,9+3*t,-7-6*t,1);
        if(!small)glint(g,14+5*t,-3-7*t,.52);
      }else{
        cross(g,-10-wing*3,-2-12*t,(heavy?.93:.7)+.22*wing,mint,teal);
        if(!small){
          stroke(g,-8,5-6*t,9,2-4*t,7,3.5,teal,cotton);
          if(heavy)stroke(g,10,4-4*t,-8,1-7*t,-7,3.8,jade,white);
        }
      }
      g.restore();if(++n>=(small?8:16))break;
    }
    if(n>=(small?8:16))break;
  }
  g.restore();
}
// 도감의 짧은 화면에서는 가방 윗부분의 병까지 들어갈 자리를 남긴다.
// 전장 끝에서는 카메라 때문에 가방이 사람 얼굴까지 내려오지 않도록 한도를 둔다.
function height(w,v){
  var y=w.y*16;
  return Math.max(y-42,Math.min(y-36,v.cam.y+18));
}
function clock(a,v){
  var n=a.pulses.length,b=a.pulses[n-1],t=v.gclk-(b?b.at:a.at),age=v.gclk-a.at;
  var gap=n&&n<a.times.length?a.times[n]-a.times[n-1]:.43;
  return {age:age,n:n,acc:v.calmN?.5:sat(t/gap),end:a.end?t:0,k:v.calmN?0:1-ramp(t/.29),
    rise:v.calmN?1:out(age/.36),time:v.calmN?.6:age};
}
X.kind('sutureCloth',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=clock(a,v),big=a.big,small=M.compact(v),fold=ramp((b.end-(big?.05:.27))/(big?.37:.56));
  if(fold>=1)return;
  var open=b.rise*(v.calmN?1:1-fold);
  place(g,w.x*16+8,height(w,v)+10*(1-b.rise),0,small?.68:.91);g.globalAlpha*=1-fold;
  for(var s=-1;s<=1;s+=2){
    var turn=sin(b.time*5+s),length=13+open*((big?46:34)+9*b.k+s*4*turn);
    var h=open*(5+turn*8-7*b.k),bend=open*(16+9*turn+8*b.k);
    g.save();g.scale(s,1);
    if(big&&!small){
      ribbon(g,8,0,length-3,-h-6,-bend,4,gold);
      if(b.k>.02)glint(g,length+6,-h-7,b.k);
    }
    ribbon(g,8,2,length,h,bend,big?8:7,big?jade:red);
    roll(g,length,h,.6*turn+.38*b.k,1+.18*b.k);
    g.restore();
  }
  g.restore();
}});
// 가방 위의 유리병 두 개가 솟고, 각성하면 뚜껑 안쪽에 맥박이 그려진다.
function flask(g,x,y,t,hot){
  place(g,x,y,t,1);
  box(g,ink,-4,-8,8,15);box(g,ink,-3,-12,6,6);
  box(g,ice,-2,-10,4,5);box(g,blue,-3,-7,6,13);
  box(g,hot?red:jade,-3,-3,6,9);box(g,hot?pink:mint,-3,-3,6,2);
  box(g,white,-2,-6,1,8);box(g,ink,-4,-13,8,4);
  box(g,hot?pink:sun,-3,-12,6,2);g.restore();
}
function pulse(g,b){
  box(g,ink,-20,-10,40,19);box(g,mint,-19,-9,38,17);box(g,teal,-18,-8,36,15);
  box(g,ink,-17,-7,34,13);
  for(var i=-2;i<=2;i++)box(g,navy,i*6,-7,.7,13);
  for(var j=-1;j<=1;j++)box(g,navy,-17,j*4,34,.7);
  var x=-8+b.acc*16,u=1+4*b.k;
  g.beginPath();g.moveTo(-17,0);g.lineTo(x-6,0);g.lineTo(x-4,-2);g.lineTo(x-2,1);
  g.lineTo(x,-2-u);g.lineTo(x+2,2+u*.5);g.lineTo(x+4,-1);g.lineTo(x+6,0);g.lineTo(17,0);
  g.strokeStyle=mint;g.lineWidth=1.67;g.stroke();box(g,white,x-1,-3-u,2,2);
  for(var k=0;k<6;k++){
    var lit=k<b.n;
    box(g,ink,-17+6*k,9,5,5);box(g,lit?gold:teal,-16+6*k,10,3,3);
    if(lit)box(g,sun,-16+6*k,10,3,1);
  }
}
function bag(g,b,big,small){
  var c=big?teal:wine,h=big?jade:red;
  box(g,ink,-10,-18,20,8);box(g,gold,-9,-17,18,6);box(g,ink,-6,-15,12,6);
  if(!small)for(var s=-1;s<=1;s+=2)flask(g,s*(big?24:15),-4-3*b.rise-b.k,s*.22,s<0);
  box(g,ink,-22,-10,44,22);box(g,ink,-20,-12,40,26);
  box(g,c,-20,-9,40,21);box(g,h,-19,-10,38,17);
  box(g,big?mint:pink,-18,-10,36,2);
  if(big)pulse(g,b);
  else{
    box(g,wine,-20,-1,40,3);
    box(g,ink,-10,-7,20,17);box(g,gold,-9,-6,18,15);box(g,red,-8,-5,16,13);
    cross(g,0,1,1+.09*b.k,white,red);
    for(var j=-1;j<=1;j+=2){
      box(g,ink,-3+15*j,-3,6,8);box(g,gold,-2+15*j,-2,4,6);
      box(g,sun,-2+15*j,-2,4,2);box(g,wine,-1+15*j,1,2,2);
    }
  }
}
X.kind('sutureKit',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=clock(a,v),big=a.big,small=M.compact(v),fold=ramp((b.end-(big?.04:.31))/(big?.25:.49));
  for(var i=0;i<a.pulses.length;i++)aid(g,v,a.pulses[i],small,!big&&a.pulses[i]===a.end);
  if(fold>=1)return;
  // 가방과 유리병은 뒷줄의 체력 막대보다 위에 두고, 붕대만 양옆으로 길게 편다.
  var k=(small?.54:.64)*(.55+.45*b.rise+.05*b.k)*(v.calmN?1:1-.64*fold);
  place(g,w.x*16+8,height(w,v)+10*(1-b.rise)-1.5*b.k,0,k);g.globalAlpha*=1-fold;
  bag(g,b,big,small);g.restore();
}});
// 가위의 양날과 손잡이가 같은 나사를 축으로 닫힌다.
function shears(g,open){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(.03+open*.49);
    poly(g,ink,[-3,4,-4,-18,0,-31,3,-30,3,-6,2,3,-5,15,-10,14]);
    poly(g,blue,[-2,4,-3,-18,1,-29,1,-6,0,4,-6,14,-8,14]);
    poly(g,white,[-1,-18,1,-29,2,-6,0,0]);
    poly(g,teal,[-2,2,-5,13,-8,13,-4,5]);
    for(var j=0;j<4;j++){
      g.beginPath();g.ellipse(-7,15,7.5-j*1.2,9-j*1.2,.31,0,pi*2);
      g.strokeStyle=[ink,gold,sun,ink][j];g.lineWidth=j===0?3:1.8;g.stroke();
    }
    g.restore();
  }
  oval(g,0,0,4.5,4.5,ink);oval(g,0,0,3.5,3.5,gold);
  box(g,ink,-2,-.5,4,1);box(g,white,-2,-2,2,1);
}
M.solo.shoko={floor:0,delay:.06,span:1.08,
  scene:function(g,p){
    var a=p.suture,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var x=w.x*16+8,y=w.y*16-36;
    stroke(g,p.x+a.s*5,p.y-5,x,y,-a.s*(20+6*p.pulse),3,teal,ice);
  },
  draw:function(g,p,t,v){
    var a=p.suture,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var x=w.x*16+8+6*a.s,y=w.y*16-31,close=ramp((t-.22)/.13),split=out((t-.32)/.47);
    place(g,x,y,0,1);g.scale(a.s,1);
    var spread=out(t/.2);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);g.globalAlpha*=1-ramp((t-.49)/.3);
      var end=59*spread+11*split,head=61*split,up=sin(pi*split);
      ribbon(g,head,-11-12*up,end,-9+9*s*up,18*s+18*up,10,jade);
      roll(g,end,-9+9*s*up,.3+split*3,1.08);
      if(split>0)for(var k=0;k<4;k++){
        place(g,head*(.4+.15*k),-11+up*(14*k-21),split*(3+k),1-split*.61);
        box(g,k%2?sun:mint,-2,-4,4,8);box(g,white,-2,-4,4,2);g.restore();
      }
      g.restore();
    }
    var tuck=ramp((t-.43)/.26);
    if(tuck<1){
      place(g,0,6-6*spread+tuck*3,-.43+close*.35+tuck*.37,.94*spread*(1-tuck));
      shears(g,1-close);g.restore();
      if(split>0)glint(g,0,-11,2.3*(1-split));
    }
    g.restore();
    // 잘려 나간 끝은 아직 같은 방어 효과를 지닌 팔로 감긴다.
    var n=0;
    for(var i=0;i<a.party.length;i++){
      var z=v.vu[a.party[i]],r=z&&M.worn(v,z,'plate');
      if(!r||r.a!==a||!v.onScreen(z.x,z.y))continue;
      var u=sat((t-.39-.017*n)*1.97),q=ramp(u*1.32),h=sin(pi*q),dir=(n%2?-1:1)*a.s;
      var tx=z.x*16+8+(z.u.face<0?-5:5),ty=z.y*16+10;
      if(u>0&&q<1){
        var dx=x+(tx-x)*q+dir*(45+6*n)*h,dy=y-11+(ty-y+11)*q-18*sin(2*pi*q);
        ribbon(g,x+(dx-x)*q,y-11+(dy-y+11)*q,dx,dy,dir*30*h,6*h,gold);
        roll(g,dx,dy,dir*q*6,.58+.33*h);
      }else if(u<1&&u>0)glint(g,tx,ty,1.45*sin(pi*(u*1.32-1)/.32));
      if(++n>=6)break;
    }
  }
};
})(DS);
