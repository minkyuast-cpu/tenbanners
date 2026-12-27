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
  var top=a.y-cam.y;
  a.dir=Math.atan2(dy,dx);a.s=dx<0?-1:1;
  a.high=top>58||top>h-top?-1:1;
  a.k=clamp(Math.max(0,a.high<0?top:h-top)/69,.52,1);
  a.margin=Math.min(w*.47,(a.big?45:27)*a.k);
  a.left=cam.x+a.margin;a.right=cam.x+w-a.margin;
  var room=a.high<0?top:h-top;
  a.sky=a.y+a.high*clamp(room-30,42,94)*a.k;
  a.tight=room<95;
}
function craft(a,t,i,still){
  var f=clamp(t/a.end,0,1),q=still?.48:out(f*1.2),l=still?0:out((t-a.end)/.39);
  var path=a.tight?still?.2:.04+.21*sin(pi*f):.12+.76*q;
  var x=clamp(a.ox+(a.x-a.ox)*path,a.left,a.right);
  var y=a.sky+a.k*(i?9:0);
  if(!still){
    y+=a.k*(2*sin(10*t+i*2)-a.high*24*(1-out(t/.21)));
    x+=a.s*(l*8-8*(1-out(t/.26)));
  }
  return [x+a.s*i*32*a.k,y+a.high*l*3];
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
function gear(g,x,y,r,turn,small){
  place(g,x,y,turn,r/8);
  if(!small)for(var i=0;i<8;i++){
    g.rotate(pi/4);g.fillStyle=wood;g.fillRect(-2,-9,4,4);
    g.fillStyle=gold;g.fillRect(-1.5,-8.5,3,3);
  }
  oval(g,0,0,7.4,7.4,ink);oval(g,0,0,6.3,6.3,gold);oval(g,0,0,4,4,wood);
  oval(g,0,0,2,2,ivory);g.restore();
}
// 긴 살과 짧은 살이 다른 각도로 접혀 천의 두 면이 번갈아 빛난다.
function wing(g,k,near,small){
  var h=9+9*k,x=24-5*k;
  poly(g,ink,[0,0,-7,-h*.87,-x,-h-3,-x+5,-h+5,-x+9,-h+6,-9,3,-1,5]);
  poly(g,near?ivory:sail,[-1,0,-7,-h*.75,-x+2,-h-2,-x+6,-h+4,-x+9,-h+4,-9,1,-2,3]);
  poly(g,near?sail:shade,[-7,-h*.72,-x+6,-h+4,-x+10,-h+3,-9,1]);
  B.line(g,-7,-h*.74,-9,2,1.2,wood,1);
  B.line(g,-6,-h*.66,-x+9,-h+4,1.1,wood,1);
  if(!small)B.line(g,-7,-h*.75,-x+1,-h-2,1.6,gold,1);
}
function falcon(g,t,still,small){
  var k=still?.58:.5+.5*sin(15*t),spin=still?0:t*7;
  place(g,6,0,.15,.86);wing(g,1-k,false,small);g.restore();
  stroke(g,-15,-1,-28,3+2*sin(spin),3,5,red,gold);
  poly(g,ink,[-21,-10,-15,-9,-10,-2,7,-4,19,-1,11,5,1,7,-12,3,-21,7,-18,0]);
  poly(g,red,[-20,-9,-16,-8,-10,-1,-13,2,-19,5,-16,0]);
  poly(g,gold,[-14,0,7,-3,16,-1,10,3,1,5,-8,2]);
  poly(g,wood,[-9,0,11,-1,7,3,-4,2]);oval(g,10,-1,1,1,ivory);
  place(g,2,0,-.52,.99);wing(g,k,true,small);g.restore();
  gear(g,1,1,5.5,spin,small);
  B.line(g,15,-1,20,-1,1.8,ink,1);
  var e=cos(4*spin);
  stroke(g,19+e*3,-9,19-e*3,7,3*e,3,wood,ivory);
  oval(g,19,-1,1.7,1.7,red);
}
function screw(g,t,still,small){
  var turn=still?0:t*13;
  B.line(g,0,-19,0,6,2,ink,1);
  for(var i=0;i<3;i++){
    var y=-15+i*4,r=6+4*i,d=sin(turn+i*1.4)*r;
    oval(g,0,y,r+1,4,wood);oval(g,0,y-1,r,3.4,i===2?sail:ivory);
    stroke(g,d*.6,y-4,d,y+2,2,3,red,gold);
  }
  poly(g,ink,[-10,-2,10,-2,5,6,-5,6]);poly(g,deep,[-8,-1,8,-1,4,4,-4,4]);
  gear(g,0,1,4.5,-turn,small);
}
function payload(g,p,t,small){
  var u=ramp((t-p.from)/(p.hit-p.from)),x=p.ox+(p.x-p.ox)*u,y=p.oy+(p.y-p.oy)*u*u;
  if(!small)stroke(g,x-(p.x-p.ox)*.16,y-(p.y-p.oy)*.25,x,y,-1,1.8,amber,ivory);
  place(g,x,y,u*4,1);
  oval(g,0,0,4.5,4.5,ink);oval(g,0,0,3.5,3.5,blue);oval(g,-1,-1,1.6,1.3,ivory);
  B.line(g,-3,-3,-5,-5,1.6,wood,1);
  poly(g,gold,[-8,-5,-5.5,-6,-5,-9,-4,-6,-2,-5,-5,-3]);g.restore();
}
D.skfx.kind('dav_fly',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.09)/.39);
    for(var i=a.big?-1:0;i<=(a.big?1:0);i++){
      var z=craft(a,t,i,still),k=a.k*(i?.64:.93);
      place(g,z[0],z[1],still?0:a.s*(.08*sin(6*t)-out(d/.42)*.23+.12*sin(a.dir)),k);
      g.scale(a.s,1);
      if(i)screw(g,t+i,still,small);else falcon(g,t,still,small);
      g.restore();
    }
    if(!still)for(i=0;i<a.plan.length;i++){
      var m=a.plan[i];
      if(m.n>=a.hits.length&&t>=m.from&&t<m.hit)payload(g,m,t,small);
    }
  }finally{g.restore();}
}});
// 설계도 안에서 톱니가 터진다. 적중 흔적은 머리 위 대신 발밑에 남긴다.
D.skfx.kind('dav_plan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,n=a.hits.length,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.17)/.43);
    place(g,a.x,a.y+4,0,still?1:.68+.32*out(t/.2));
    g.scale(1,.71);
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
    g.restore();
    if(!n)return;
    var h=a.hits[n-1],age=v.gclk-h.at,m=a.plan[a.big?n-1:Math.floor((n-1)/2)];
    if(!m||!h.marks.length||age>.24)return;
    var u=still?.55:out(age/.24),r=(a.fin?22:13)*(.38+.62*u);
    place(g,m.x,m.y,0,1);
    g.globalAlpha*=1-ramp((age-.09)/.14);
    for(i=0;i<6;i++){
      var e=pi*i/3;
      oval(g,.65*r*cos(e),.47*r*sin(e),r*.46,r*.39,red);
      if(!small&&!(i%2))gear(g,1.4*r*cos(e),r*sin(e)-sin(pi*u)*10,3.6,6*u,false);
    }
    oval(g,0,0,r*.83,r*.68,amber);oval(g,0,0,r*.52,r*.42,ivory);
    g.restore();
  }finally{g.restore();}
}});
function shield(g,m,v,k,spread){
  var w=v.vu[m.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==m.b||m.b.p<=0||m.b.t<=0)return;
  place(g,w.x*16+8,w.y*16+15,0,k);
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,i*(.38*spread),1);g.scale(i,1);
    poly(g,deep,[0,1,6,-2,9+9*spread,-8,8,2,2,4]);
    poly(g,jade,[2,0,6,-1,8+7*spread,-6,7,1,3,3]);
    if(spread)stroke(g,4,0,13*spread,-3,2,2,ivory,gold);
    g.restore();
  }
  poly(g,ink,[-6,-5,0,-7,6,-5,5,2,0,7,-5,2]);
  poly(g,gold,[-5,-4,0,-6,5,-4,4,2,0,5,-4,2]);
  poly(g,deep,[-3,-3,0,-4,3,-3,3,1,0,4,-3,1]);
  poly(g,jade,[0,-4,3,-3,3,1,0,4]);g.restore();
}
D.skfx.kind('dav_boom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.hits.length;if(a.cut||!n)return;
  var d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),i,j;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.hits[i],t=v.gclk-m.at;
      if(t>.18)continue;
      var k=still?.72:1-.83*ramp(t/.18);
      for(j=0;j<m.marks.length;j++){
        var z=m.marks[j];
        place(g,z[0],z[1],i*.72,k);
        poly(g,amber,[-7,0,-2,-2,0,-7,2,-2,7,0,2,2,0,7,-2,2]);
        poly(g,ivory,[-4,0,0,-4,4,0,0,4]);g.restore();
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
      shield(g,a.shields[i],v,.66,still?.28:.64*(1-ramp(d/.71)));
  }finally{g.restore();}
}});
M.solo.davinci={floor:0,delay:0,span:1.07,
  scene:function(g,p){
    if(p.landed||!p.wingMill)return;
    var a=p.wingMill;
    stroke(g,a.ox-7,a.oy+8,a.ox+7,a.oy+8,4,2,wood,gold);
  },
  draw:function(g,p,t,v){
    var a=p.wingMill;if(!a||a.cut||!a.fin||M.compact(v))return;
    var f=out(t/.21)*(1-ramp((t-.31)/.48));
    for(var i=0;i<a.shields.length;i++)shield(g,a.shields[i],v,.78+.14*f,f);
  }
};
D.stellar.designs.w_davinci_x.draw=function(g,p,f,x,y){
  for(var i=0;i<3;i++){
    var z=pi*i*2/3+2*f;
    gear(g,x+35*cos(z),y+24*sin(z),3,-9*f,true);
  }
};
})(DS);
