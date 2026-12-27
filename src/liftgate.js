// 거중기. 같은 자리에 돌이 떨어져도 빈 칸을 찾은 경우만 실제 벽이 남는다.
// 바위의 위치와 수명은 wiWall 그림에 맡기고 여기서는 줄을 풀고 문루를 조립한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var ink='#18172b',slate='#405575',jade='#146964',sea='#4bc8ae',snow='#edffed',red='#ba4328',coral='#ff8950';
var brass='#a95b20',gold='#ffd664',light='#fff6b2',pi=Math.PI;
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function beam(g,x,y,w,h,c,d){
  box(g,x-1,y-1,w+2,h+2,ink);box(g,x,y,w,h,c);box(g,x,y,w,1,d);
}
function pulley(g,x,y,r,a){
  place(g,x,y,a,1);
  oval(g,0,0,r+1,r+1,ink);oval(g,0,0,r,r,brass);oval(g,0,0,r-1,r-1,ink);
  for(var i=0;i<3;i++){g.rotate(pi/3);box(g,1-r,-.6,2*r-2,1.2,gold);}
  oval(g,0,0,1.6,1.6,light);g.restore();
}
function block(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[-11,-5,-5,-9,7,-9,12,-5,12,4,6,8,-7,8,-11,4]);
  poly(g,slate,[-10,-4,4,-4,4,6,-6,6,-10,3]);
  poly(g,'#9aaec2',[-10,-5,-5,-8,6,-8,10,-5,4,-3]);
  poly(g,'#647e99',[5,-2,10,-5,10,3,5,6]);
  box(g,-8,-4,11,1,snow);
  for(var i=-6;i<=1;i+=7){box(g,i,-5,2,12,brass);box(g,i,-5,1,10,gold);}
  g.restore();
}
// 포탑의 추녀를 두 번 꺾고 얇은 선으로 기와와 단청을 구분한다.
function eaves(g,y,k,small){
  place(g,0,y,0,k);
  beam(g,-18,-3,36,7,red,coral);
  for(var i=-15;i<=15;i+=6){box(g,i-1,-1,3,4,jade);box(g,i-1,-1,3,1,light);}
  poly(g,ink,[-27,-8,-17,-8,-11,-14,11,-14,17,-8,27,-8,23,-2,15,0,-15,0,-23,-2]);
  poly(g,slate,[-24,-6,-15,-7,-10,-13,10,-13,15,-7,24,-6,19,-3,-19,-3]);
  if(!small)for(i=-4;i<=4;i++)stroke(g,i*2.2,-12,i*4.4,-4,1,1.5,ink,sea);
  stroke(g,-25,-6,25,-6,4,3,jade,sea);
  beam(g,-12,-15,24,2,brass,gold);
  g.restore();
}
function mark(c,es,i){
  var a=c.lift,last=a.beats[a.beats.length-1];
  for(i++;i<es.length;i++){
    var e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&c.ids.indexOf(e.id)>=0){
      var w=c.V.vu[e.id];
      if(w&&!w.u.veil)last.hits.push([16*w.x+8,16*w.y+12]);
    }
    if(e.t==='wiWall'&&e.id===c.u.id)a.wall=[16*e.x+8,16*e.y+8];
  }
}
function land(c,last){
  var a=c.lift;
  a.beats.push({at:c.V.gclk,hits:[]});a.done=last;
  c.boom(a.beats.length===1?'slam':'guard');
  if(c.ids&&c.ids.length)c.stop(last?.047:.025).shake(last?.28:.16);
  if(!c.calm)c.light(c.cx,c.cy,34,gold,.55,.16);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeongyakyong',big),{guest:'jeongyakyong',own:1,tier:big?5:4,
    motion:big?'두 번째 울림에 성문 세우기':'줄을 풀어 바위 떨어뜨리기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.28).castPose(gold).sfx('charge');
      var a=M.bindCast(c,'lift',mark,{big:big,beats:[],first:c.e.dur,done:false});
      c.fx('jy_lift',{x:c.cx,y:c.cy,a:a,dur:c.e.dur+.77});
      c.fx('jy_stone',{x:c.cx,y:c.cy,a:a,dur:c.e.dur+.67});
    },
    mark:function(c,e){
      var a=c.lift;a.first=e.dur;
      c.at(e.dur*.66,function(){if(!a.cut&&!a.beats.length)c.sfx('fallWhistle');});
    },
    pulse:function(c){land(c,false);},
    beat:function(c,i,last){land(c,last);},
    cancel:M.cancelCast
  });
});
// 거중기 다리는 적의 양옆에 둔다. 돌을 놓은 뒤에는 추와 빈 고리가 서로 반대쪽으로 움직인다.
X.kind('jy_lift',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,t=v.gclk-a.at,u=t/a.first,still=v.calmN,small=M.compact(v);
  var h=Math.max(23,Math.min(54,y-v.cam.y-10)),b=n?v.gclk-a.beats[0].at:0;
  var done=a.done?v.gclk-a.beats[n-1].at:0,r=still?1:out(u*4),span=a.big?32:24;
  var lift=still?1:ramp(u/.61),turn=still?0:lift*3-b*5,hook=still?0:out(b*5);
  place(g,x,y,0,1);
  try{
    g.globalAlpha*=r*(1-ramp((done-.17)/.49));
    if(!n||b<.4){
      g.save();g.globalAlpha*=1-ramp(b/.4);
      for(var s=-1;s<=1;s+=2){
        var col=s*span,dy=-h*r;
        beam(g,col-2,dy,4,8-dy,red,coral);
        beam(g,col-5,5,10,4,slate,sea);
        if(!small)stroke(g,col,dy+12,col-s*12,dy,0,5,ink,coral);
        var q=s*(span-5),w=dy+11+lift*(h-13)*(1-hook);
        box(g,q-1,dy,1.7,w-dy,gold);beam(g,q-3,w-4,6,8,brass,light);
        box(g,s*6-1,dy,1.6,Math.max(0,h*(.68-.43*lift)*(1-hook)),gold);
      }
      beam(g,-span-5,-h*r-2,span*2+10,4,jade,sea);
      for(s=-1;s<=1;s+=2){
        pulley(g,s*7,-h*r,5,turn*s);
        if(!small)pulley(g,s*(span-5),-h*r,3.8,turn*s);
      }
      g.restore();
    }
    if(!n||!a.big)return;
    // 첫 타격에 양옆 석축, 두 번째 타격이 들어온 뒤에만 위층과 문이 내려앉는다.
    var f1=still?1:ramp(b/.48),f2=still?1:out(done/.19);
    for(s=-1;s<=1;s+=2){
      for(var j=0;j<4;j++){
        var z=still?1:out((b-j*.068)/.28);
        if(z>0)beam(g,s*(20+12*(1-z))-9,6-j*6-9*(1-z),18,5,j%2?slate:'#6b8398',snow);
      }
      beam(g,s*15-2,-13-15*f1,4,14*f1,red,gold);
    }
    if(f1>.01)eaves(g,-12-13*f1,f1,small);
    if(!a.done||f2<.01)return;
    beam(g,-10,-33,20,6,jade,sea);
    eaves(g,-33-10*(1-f2),.72,small);
    if(a.wall){
      var xx=a.wall[0]-x,yy=a.wall[1]-y;
      stroke(g,xx-8,yy+7,xx+8,yy+7,4,3,ink,gold);
    }
  }finally{g.restore();}
}});
X.kind('jy_stone',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,still=v.calmN,u=(v.gclk-a.at)/a.first,h=Math.max(23,Math.min(54,y-v.cam.y-10));
  if(!n){
    var dr=still?0:ramp((u-.65)/.35),lift=still?1:ramp(u/.61);
    var sy=y-h*(.32+.43*lift)*(1-dr)+3*dr;
    block(g,x,sy,still?.8:out(u*5));return;
  }
  var tap=a.beats[n-1],dt=v.gclk-tap.at;if(dt>.42)return;
  var q=still?.72:out(dt/.39);
  g.save();
  try{
    g.globalAlpha*=1-ramp(dt/.42);
    if(n===1&&a.big)block(g,x,y+6,1-q);
    for(var i=0;i<tap.hits.length;i++){
      var pt=tap.hits[i];stroke(g,pt[0]-6,pt[1]+4,pt[0]+6,pt[1]+4,(n===1?-1:1)*q*7,5,brass,light);
    }
    if(M.compact(v))return;
    for(var j=0;j<8;j++){
      var a0=j*pi/4+.35,r=9+q*(n===1?21:34);
      stroke(g,x+8*Math.cos(a0),y+6+4*Math.sin(a0),x+r*Math.cos(a0),y+6+r*.54*Math.sin(a0),n===1?0:-5,4,red,gold);
    }
  }finally{g.restore();}
}});
M.solo.jeongyakyong={floor:1,delay:.13,span:1.15,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.x>p.tx?-1:1;
    stroke(g,p.x-6*s,p.y+10,p.x+15*s,p.y+10,0,3,ink,gold);
  },
  draw:function(g,p,t){
    var k=out(t/.56),r=15+25*k;
    // 돌의 자리를 재고 도면 위에 둥근 선을 그린 뒤 컴퍼스를 접는다.
    place(g,p.tx,p.ty,0,1);
    g.scale(1,.56);g.beginPath();g.arc(0,0,r,-pi/2,-pi/2+k*2*pi);
    g.strokeStyle=sea;g.lineWidth=2;g.stroke();g.restore();
    var x=p.x,y=p.y+12,d=11*ramp((1-t)*2);
    stroke(g,x,y-12,x-d,y+4,0,4,ink,gold);stroke(g,x,y-12,x+d,y+4,0,4,ink,sea);
    oval(g,x,y-12,2.6,2.6,ink);oval(g,x,y-12,1.6,1.6,light);
  }
};
})(DS);
