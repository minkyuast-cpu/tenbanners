// 다 빈치. 천 날개와 황동 톱니를 접었다 펴는 날틀. 각성하면 나사 달린 두 대가 양쪽을 지킨다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp;
var ink='#241d31',wood='#863d24',red='#dc3820',amber='#ff871d',gold='#ffd55a',ivory='#fffbda';
var sail='#ffdf94',shade='#c46b35',jade='#42ecd6',deep='#0a4c63',blue='#29899e';
function clamp(x,lo,hi){return Math.max(lo,Math.min(hi,x));}
// 표적은 쏜 자리에서 고정한다. 세로로 쏘면 대형을 돌리고 위아래가 좁으면 양옆으로 펼친다.
function route(a,v){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,dx=a.x-a.ox,dy=a.y-a.oy;
  var pad=v.inset||{},top=a.y-cam.y-(pad.top||0)/v.k,below=cam.y+h-(pad.bottom||0)/v.k-a.y;
  a.dir=Math.atan2(dy,dx);a.s=dx<0?-1:1;
  a.high=top>57||top>below?-1:1;
  var room=a.high<0?top:below;
  // 위아래 판을 빼고 재서 도감에서는 날개 끝이 잘리지 않게, 들판에서는 표적 곁에 보이게 한다.
  a.k=clamp(Math.min(room/69,w/(a.big?167:145)),.5,1);
  var margin=Math.min(w*.44,(a.big?73:60)*a.k);
  a.left=cam.x+margin;a.right=cam.x+w-margin;
  a.sky=a.y+a.high*clamp(room-30*a.k,27,61);
}
function craft(a,t,i,still){
  var f=clamp(t/a.end,0,1),q=still?.45:f*(1.19-.19*f),l=still?0:out((t-a.end)/.39);
  var x=a.ox+(a.x-a.ox)*q+a.s*a.k*(q-.5)*18;
  var y=a.sky,span=54;
  if(!still){
    var lift=1-out(t/.31);
    x+=a.s*a.k*(l*12+9*lift);
    y+=(a.oy-a.sky)*lift+a.k*(4*sin(9*t+i)-a.high*(4*sin(pi*f)+9*l));
    span+=5*sin(pi*f)-30*lift;
  }
  x=clamp(x,a.left,a.right);
  return [x+a.s*i*span*a.k,y+(i?12*a.k:0)];
}
// 기본은 한 폭탄이 두 번 터진다. 각성은 셋이 차례로 내놓는다. 첫 여진까지 전투가 쓰는 시간표를 읽는다.
function schedule(a,S) {
  var t=S.tempo,plan=[],n=0;
  for(var i=0;i<S.beats.length;i++)for(var j=0;j<t.pieces[i];j++,n++){
    if(!a.big&&j)continue;
    var hit=D.ultPart({tempo:t,bi:i,at:S.beats,sub:j}).at;
    var id=a.big?[0,-1,1][j]:0,from=Math.max(0,hit-.22),w=craft(a,from,id,false);
    var d=2*pi*i/S.beats.length+a.dir;
    plan.push({n:n,from:from,hit:hit,ox:w[0],oy:w[1]+4,x:a.x+12*cos(d)+id*8,y:a.y+8*sin(d)+4});
  }
  return plan;
}
D.wingMill={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],b=c.S.beats;
    var a=c.wingMill={ox:f[0]*16+8,oy:f[1]*16+8,x:c.cx*16+8,y:c.cy*16+8,big:big,
      at:c.V.gclk,mark:c.V.gclk,end:b[b.length-1],hits:[],fire:[],shields:[],cut:false,fin:false};
    route(a,c.V);a.plan=schedule(a,c.S);
    c.readBeat=D.wingMill.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid){p.wingMill=a;a.scene=true;}});
    c.dim(big?.28:.18).castPose(sail).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('dav_plan',{x:c.cx,y:c.cy,a:a,dur:a.end+.71});
    c.fx('dav_fly',{x:c.cx,y:c.cy,a:a,dur:a.end+.64});
    c.fx('dav_boom',{x:c.cx,y:c.cy,a:a,dur:a.end+1.06});
  },
  tap:function(c,last){
    var a=c.wingMill;
    a.mark=c.V.gclk;a.fin=last;
    if(last){
      c.boom('boom').light(c.cx,c.cy,32,amber,.56,.32);
      if(c.ids&&c.ids.length)c.shake(a.big?.26:.17).stop(.047);
    }else if((a.hits.length+1)%(a.big?3:2)===0)c.sfx('boom');
  },
  read:function(c,events,i){
    var a=c.wingMill,e,w,ids=events[i].ids||[],m={at:a.mark,marks:[]};
    a.hits.push(m);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        m.marks.push([w.x*16+8,w.y*16+10]);
      if(!a.fin)continue;
      // 면역과 흡수는 따로 판정된다. 각성 중 움직이면 마지막에 곁에 있던 동료만 보호한다.
      if(e.t==='status'&&e.s==='burn'&&ids.indexOf(e.id)>=0&&w.u.st.burn)a.fire.push({id:e.id,b:w.u.st.burn});
      if(e.t==='buff'&&e.s==='shd'&&e.p>0&&w.u.side===c.u.side&&w.u.buffs.shd)
        a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:function(c){
    var a=c.wingMill;a.cut=true;
    M.cancelPose(c,a);
  }
};
// 움직이는 축과 천은 따로 둔다. 같은 모양으로 여러 번 쓰이는 부품은 처음 한 번만 그린다.
var stamp=P.stamps();
function gear(g,x,y,r,turn,small){
  place(g,x,y,turn,r/8);
  stamp(g,small?'hub':'gear',-12,-12,24,24,cog,small);
  g.restore();
}
function cog(g,small){
  if(!small)for(var i=0;i<8;i++){
    g.rotate(pi/4);g.fillStyle=wood;g.fillRect(-2.5,-10.2,5,4);
    g.fillStyle=gold;g.fillRect(-1.8,-9.5,3.6,3.5);
  }
  oval(g,0,0,7.4,7.4,ink);oval(g,0,0,6.3,6.3,gold);oval(g,0,0,4,4,wood);
  oval(g,0,0,2,2,ivory);
}
// 날갯짓에 맞춰 바깥 마디를 더 크게 굽힌다. 살마다 밝은 천과 그늘진 천이 맞닿는다.
function wing(g,k,near,small){
  var h=7+9*k,b=6+15*k;
  poly(g,ink,[0,0,21,-h,44,-b,59,4-b,50,12-b,42,23-b,34,17-b,25,18-h,15,12-h,4,6]);
  poly(g,near?ivory:sail,[2,0,21,2-h,44,2-b,56,5-b,49,11-b,42,20-b,34,15-b,25,16-h,15,10-h,4,4]);
  g.fillStyle=near?sail:shade;g.beginPath();
  g.moveTo(21,1-h);g.lineTo(15,10-h);g.lineTo(25,16-h);
  g.moveTo(21,1-h);g.lineTo(34,15-b);g.lineTo(44,1-b);
  g.moveTo(44,1-b);g.lineTo(42,20-b);g.lineTo(49,11-b);g.fill();
  g.beginPath();g.moveTo(1,0);g.lineTo(21,1-h);g.lineTo(44,1-b);g.lineTo(56,5-b);
  g.moveTo(15,11-h);g.lineTo(21,1-h);g.lineTo(25,17-h);g.moveTo(21,1-h);g.lineTo(34,16-b);
  g.lineTo(44,1-b);g.lineTo(42,21-b);g.moveTo(44,1-b);g.lineTo(49,11-b);
  g.strokeStyle=wood;g.lineWidth=1.3;g.stroke();
  if(!small){
    stroke(g,1,1,44,2-b,-3,2.3,amber,gold);
    oval(g,21,1-h,2,2,wood);oval(g,21,1-h,1,1,gold);
  }
}
function falcon(g,t,still,small,open){
  var k=still?.69:.5+.5*sin(12*t),spin=still?0:t*7;
  for(var i=-1;i<=1;i+=2){
    place(g,0,-2,0,1);g.scale(i*open*(i>0?.92:1.05),1);
    wing(g,k,i<0,small);g.restore();
  }
  stroke(g,-15,-1,-28,3+2*sin(spin),3,5,red,gold);
  poly(g,ink,[-21,-10,-15,-9,-10,-2,7,-4,19,-1,11,5,1,7,-12,3,-21,7,-18,0]);
  poly(g,red,[-20,-9,-16,-8,-10,-1,-13,2,-19,5,-16,0]);
  poly(g,gold,[-14,0,7,-3,16,-1,10,3,1,5,-8,2]);
  poly(g,wood,[-9,0,11,-1,7,3,-4,2]);oval(g,10,-1,1,1,ivory);
  gear(g,1,1,5.5,spin,small);
  B.line(g,15,-1,20,-1,1.8,ink,1);
  var e=cos(4*spin);
  stroke(g,19+e*3,-9,19-e*3,7,3*e,3,wood,ivory);
  oval(g,19,-1,1.7,1.7,red);
}
function screw(g,t,still,small){
  var turn=still?0:t*13,frame=Math.round(turn*16/pi)&31;
  stamp(g,'fan'+frame,-17,-22,34,30,fan,frame*pi/16);
  gear(g,0,1,4.5,-turn,small);
}
function fan(g,turn){
  B.line(g,0,-19,0,6,2,ink,1);
  for(var i=0;i<3;i++){
    var y=-15+i*4,r=6+4*i,d=sin(turn+i*1.4)*r;
    oval(g,0,y,r+1,4,wood);oval(g,0,y-1,r,3.4,i===2?sail:ivory);
    stroke(g,d*.6,y-4,d,y+2,2,3,red,gold);
  }
  poly(g,ink,[-10,-2,10,-2,5,6,-5,6]);poly(g,deep,[-8,-1,8,-1,4,4,-4,4]);
}
function payload(g,p,t,small){
  var u=clamp((t-p.from)/(p.hit-p.from),0,1),x=p.ox+(p.x-p.ox)*u,y=p.oy+(p.y-p.oy)*u*u;
  if(!small)stroke(g,x-(p.x-p.ox)*.16,y-(p.y-p.oy)*.25,x,y,-1,1.8,amber,ivory);
  place(g,x,y,u*4,1.15);
  stamp(g,'bomb',-10,-10,20,20,bomb);g.restore();
}
function bomb(g){
  oval(g,0,0,4.5,4.5,ink);oval(g,0,0,3.5,3.5,blue);oval(g,-1,-1,1.6,1.3,ivory);
  B.line(g,-3,-3,-5,-5,1.6,wood,1);
  poly(g,gold,[-8,-5,-5.5,-6,-5,-9,-4,-6,-2,-5,-5,-3]);
}
D.skfx.kind('dav_fly',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.09)/.39);
    for(var i=a.big?-1:0;i<=(a.big?1:0);i++){
      var z=craft(a,t,i,still),open=still?1:(.28+.72*out(t/.31))*(1-.72*ramp(d/.4));
      var k=a.k*(i?.89:a.big?1:.95)*(still?1:.63+.37*out(t/.23));
      place(g,z[0],z[1],still?0:a.s*(.11*sin(6*t)+.12*(1-out(t/.21))-.26*out(d/.41)),k);
      g.scale(a.s,1);
      if(i)screw(g,t+i,still,small);else falcon(g,t,still,small,open);
      g.restore();
    }
    if(!still)for(i=0;i<a.plan.length;i++){
      var m=a.plan[i];
      if(m.n>=a.hits.length&&t>=m.from&&t<m.hit)payload(g,m,t,small);
    }
  }finally{g.restore();}
}});
// 터진 화약이 가운데서 바깥으로 밀려난다. 불길이 식어도 그을음과 튕겨 나온 톱니는 잠시 더 남긴다.
function cloud(g,r,h,k,col){
  g.fillStyle=col;g.beginPath();
  for(var i=0;i<9;i++){
    var e=2*pi*i/9+k,x=r*.69*cos(e),y=r*h*sin(e),b=r*(i%2?.33:.44);
    g.moveTo(x+b,y);g.arc(x,y,b,0,2*pi);
  }
  g.fill();
}
function blast(g,a,m,n,t,still,small){
  var last=a.fin,life=last?.6:.24,f=t/life,u=still?.74:out(f*1.95);
  var scale=last?(a.big?44:37):a.big?20:n%2?17:21;
  var r=scale*(last?.4+.6*u:.68+.32*u),heat=still?1:1-ramp((f-.34)/.61),turn=last?0:n;
  place(g,last?a.x:m.x,last?a.y+4:m.y,0,1);
  g.globalAlpha*=1-ramp((f-.48)/.52);
  oval(g,0,0,r*.72,r*.6,'#502933');
  cloud(g,r,.5,turn,'#502933');
  cloud(g,r*.92,.47,turn+.19,'#9a4023');
  if(heat>0){
    var b=r*heat;
    g.save();g.translate(0,still?0:-u*r*.15);
    cloud(g,b*.82,.48,turn+.28,red);
    cloud(g,b*.68,.51,turn,amber);
    oval(g,0,1,b*.62,b*.48,gold);oval(g,0,1,b*.42,b*.36,ivory);
    g.restore();
  }
  if(last&&a.big&&heat){
    // 세 갈래로 떨어진 폭탄의 불똥이 양옆으로 길게 뻗는다.
    for(var side=-1;side<=1;side+=2){
      stroke(g,side*r*.33,3,side*r*1.55,-r*.46,-2,heat*12,red,gold);
      stroke(g,side*r*.51,0,side*r*1.41,-r*.42,-1,heat*5,gold,ivory);
    }
  }
  if(!small&&!still){
    var fly=out(f*.95);
    for(var i=0;i<(last?6:3);i++){
      var e=turn+2*pi*i/(last?6:3),x=scale*(.55+.94*fly)*cos(e);
      var y=scale*((.4+.7*fly)*sin(e)-.45*sin(f*pi));
      stroke(g,x*.62,y*.62,x,y,1,3.5*heat,red,gold);
      gear(g,x,y,last?5:3.6,(i%2?-7:7)*f,false);
    }
  }
  g.restore();
}
// 적과 피해 숫자 뒤로 설계도와 폭발을 깐다.
D.skfx.kind('dav_plan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,n=a.hits.length,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    place(g,a.x,a.y+4,0,still?1:.68+.32*out(t/.2));
    g.globalAlpha*=1-ramp(d/.26);
    g.scale(1,.71);
    stamp(g,small?'target':'plan',-42,-42,84,84,plan,small);
    g.restore();
    if(!n)return;
    var h=a.hits[n-1],age=v.gclk-h.at,m=a.plan[a.big?n-1:Math.floor((n-1)/2)];
    if(m&&(!still||a.fin)&&h.marks.length&&age<(a.fin?.6:.24))blast(g,a,m,n,age,still,small);
  }finally{g.restore();}
}});
function plan(g,small){
  B.ring(g,0,0,35,1.1,ivory,.75);B.ring(g,0,0,32,1.3,wood,.72);
  for(var i=0;i<4;i++){
    g.rotate(pi*.5);
    B.line(g,0,27,0,40,1.3,gold,1);
    poly(g,ivory,[0,25,-2,30,2,30]);
  }
  if(!small){
    g.strokeStyle=sail;g.lineWidth=.85;g.strokeRect(-23,-23,46,46);
    for(i=0;i<12;i++){g.rotate(pi/6);B.line(g,0,32,0,35,1.6,ivory,1);}
  }
}
function shield(g,m,v,k,spread){
  var w=v.vu[m.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==m.b||m.b.p<=0||m.b.t<=0)return;
  place(g,w.x*16+8,w.y*16+15,0,k);
  var fold=Math.round(spread*18);
  stamp(g,'shield'+fold,-21,-16,42,32,plates,fold/18);g.restore();
}
function plates(g,spread){
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,i*(.45*spread),1);g.scale(i,1);
    poly(g,deep,[0,1,6,-3,9+9*spread,-10,8+5*spread,-1,8,2,2,4]);
    poly(g,jade,[2,0,6,-1,8+8*spread,-8,7+5*spread,-2,7,1,3,3]);
    if(spread){
      poly(g,sail,[5,-1,8+8*spread,-8,7+6*spread,-3,8,0]);
      B.line(g,7,-1,8+6*spread,-5,1,wood,1);
    }
    g.restore();
  }
  poly(g,ink,[-6,-5,0,-7,6,-5,5,2,0,7,-5,2]);
  poly(g,gold,[-5,-4,0,-6,5,-4,4,2,0,5,-4,2]);
  poly(g,deep,[-3,-3,0,-4,3,-3,3,1,0,4,-3,1]);
  poly(g,jade,[0,-4,3,-3,3,1,0,4]);oval(g,0,-1,1.6,1.6,ivory);
}
function flash(g){
  poly(g,amber,[-7,0,-2,-2,0,-7,2,-2,7,0,2,2,0,7,-2,2]);
  poly(g,ivory,[-4,0,0,-4,4,0,0,4]);
}
D.skfx.kind('dav_boom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.hits.length;if(a.cut||!n||v.sim.result)return;
  var d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),i,j;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.hits[i],t=v.gclk-m.at;
      if(t>.18)continue;
      var k=still?.72:1-.83*ramp(t/.18);
      for(j=0;j<m.marks.length;j++){
        var z=m.marks[j];
        place(g,z[0],z[1],still?0:i*.72,k);
        stamp(g,'flash',-8,-8,16,16,flash);g.restore();
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.48)/.46);
    for(i=0;i<a.fire.length;i++){
      var b=a.fire[i],w=v.vu[b.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.burn!==b.b||b.b.t<=0)continue;
      place(g,w.x*16+13,w.y*16+15,0,.76);
      poly(g,red,[0,0,-5,-3,-3,-9,0,-6,3,-13,6,-4,4,-1]);
      poly(g,gold,[0,0,-3,-4,1,-3,3,-8,4,-3]);g.restore();
    }
    if(!a.big||!a.scene||small)for(i=0;i<a.shields.length;i++)
      shield(g,a.shields[i],v,small?.72:.88,still?.28:1-ramp(d/.65));
  }finally{g.restore();}
}});
M.solo.davinci={floor:0,delay:0,span:1.07,
  scene:function(g,p){
    if(p.landed||!p.wingMill)return;
    var a=p.wingMill;
    stroke(g,a.ox-7,a.oy+8,a.ox+7,a.oy+8,4,2,wood,gold);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var a=p.wingMill;if(!a||a.cut||!a.fin||M.compact(v))return;
    var f=out(t/.21)*(1-ramp((t-.31)/.48));
    for(var i=0;i<a.shields.length;i++)shield(g,a.shields[i],v,.86+.16*f,f);
  }
};
D.stellar.designs.w_davinci_x.draw=function(g,p,f,x,y){
  for(var i=0;i<3;i++){
    var z=pi*i*2/3+2*f;
    gear(g,x+35*cos(z),y+24*sin(z),3,-9*f,true);
  }
};
})(DS);
