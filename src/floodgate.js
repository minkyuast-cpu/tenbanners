// 귀주. 나무 둑의 묶음이 하나씩 풀린다. 두 물살이 맞닿은 자리에 귀주의 별이 남는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#10203e',night='#103576',blue='#1256c7',sky='#5ccfff',foam='#f5fffd';
var pool='#04576b',jade='#008d99',mint='#62ffdf',wood='#7b3d24',oak='#cf8045';
var red='#df3934',gold='#ffbd2b',lemon='#fff6ae';
// 기본은 이동해도 처음 잡은 물길을 쓴다. 세로로 쏘면 수문이 넓은 쪽으로 오도록 놓는다.
function shore(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,x=a.x-cam.x,y=a.y-cam.y;
  var side=a.dy?(x>w/2?-1:1):(h-y<32&&y>h-y?-1:1);
  var room=a.dy?(side<0?x:w-x):(side<0?y:h-y);
  a.k=Math.max(.46,Math.min(1,(room-12)/43));
  a.side=side;a.edge=12+23*a.k;
}
function axis(g,a){
  g.translate(a.x,a.y);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);else g.scale(a.dx||1,a.side);
}
D.floodgate={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.floodgate={x:f[0]*16+8,y:f[1]*16+8,dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      len:16*Math.max(1,c.tiles.length),big:big,river:c.u._wiK>1,at:c.V.gclk,mark:c.V.gclk,
      end:b[b.length-1],taps:[],wet:[],push:[],loss:[],cut:false,fin:false};
    shore(c.V,a);c.readBeat=D.floodgate.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid)p.floodgate=a;});
    c.dim(big?.33:.23).castPose(mint).sfx('water');a.cast=c.v&&c.v.cast;
    c.fx('gang_dam',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:a.end+.94});
    c.fx('gang_spray',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:a.end+.79});
  },
  tap:function(c,last){
    var a=c.floodgate;a.fin=last;a.mark=c.V.gclk;
    if(last){
      c.boom('quakeHit').light(c.cx,c.cy,40,sky,.6,.38).sfx('water');
      if(c.ids&&c.ids.length)c.shake(a.big?.25:.16).stop(.042);
    }else if(!a.big||a.taps.length===2)c.sfx('swoosh');
  },
  read:function(c,events,i){
    var a=c.floodgate,ids=events[i].ids||[],tap={at:a.mark,hits:[]};
    a.taps.push(tap);
    while(++i<events.length){
      var e=events[i],w=c.V.vu[e.id];
      if(M.beatBoundary(e.t))break;
      if(!w||w.u.veil||ids.indexOf(e.id)<0)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+10]);
      if(e.t==='status'&&e.s==='wet'&&w.u.st.wet)a.wet.push({id:e.id,b:w.u.st.wet});
      if(!a.fin)continue;
      // 벽이나 다른 적 때문에 밀려나지 않았어도 사건은 들어온다. 직전 도착 칸과 비교한다.
      if(e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
        a.push.push({id:e.id,x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
      if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
    }
  },
  cancel:function(c){
    c.floodgate.cut=true;M.cancelPose(c,c.floodgate);
  }
};
function star(g,x,y,r){
  place(g,x,y,0,r/10);
  poly(g,gold,[0,-12,3,-5,9,-8,6,-2,12,0,5,3,7,8,2,6,0,12,-3,5,-9,8,-6,2,-12,0,-5,-3,-7,-8,-2,-6]);
  poly(g,lemon,[0,-10,2,-2,10,0,2,2,0,10,-2,2,-10,0,-2,-2]);
  oval(g,0,0,3,3,foam);g.restore();
}
// 통나무마다 말아 감은 가죽과 매듭. 물가에서 시전했을 때만 높은 물금까지 찬다.
function log(g,k,small){
  poly(g,ink,[-11,-3,10,-3,12,0,10,3,-11,3,-13,0]);
  poly(g,wood,[-11,-2,10,-2,11,0,10,2,-11,2]);
  B.line(g,-10,-1,10,-1,1.4,oak,1);
  if(!small)oval(g,10,0,1.3,1.8,lemon);
  for(var s=-1;s<=1;s+=2)B.line(g,s*6,-2.5,s*7,2.5,1.8,k?gold:oak,1);
}
function dam(g,a,v,t,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN,i;
  var h=still?(n?1:.7):.38+.62*out(t/.46),swell=h*(a.river?1:.73);
  var free=a.fin?(still?1:out(d/.48)):0;
  poly(g,ink,[-18,-13,8,-13,8,17,-18,17]);
  poly(g,night,[-17,-11,6,-11,6,15,-17,15]);
  var top=14-26*swell;
  poly(g,blue,[-17,top,5,top,6,15,-17,15]);
  B.line(g,-17,top,5,top,2,foam,1);
  for(i=0;i<4;i++)B.line(g,-17,10-i*6,-14,10-i*6,1,i*.25<swell?mint:wood,1);
  for(i=0;i<6;i++){
    var lit=i<(a.big?n:n*3),y=i*5-11;
    var shift=lit?(i%2?1:-1)*2:0;
    var x=1+shift+free*(.28+.092*i)*a.len;
    place(g,x,y+free*5*sin(i*3),shift*.04+(still?0:free*(i%2?2:-2)*(1+i*.3)),1-free*.34);
    log(g,lit,small);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var px=12*s;
    B.line(g,px,17,px,-17,5,ink,1);B.line(g,px,16,px,-14,3,wood,1);
    for(i=0;i<3;i++)B.line(g,px-2,i*12-11,px+2,i*12-11,1.8,gold,1);
    if(!free)B.line(g,px,-11,-px,13,1.7,lemon,1);
  }
  if(a.big){
    poly(g,ink,[-17,-19,-8,-18,0,-23,8,-18,17,-19,13,-13,-13,-13]);
    poly(g,jade,[-14,-18,-7,-17,0,-21,7,-17,14,-18,11,-15,-11,-15]);
    stroke(g,-17,-19,17,-19,6,3,red,gold);
  }
  if(!free){
    oval(g,0,1,7,7,ink);oval(g,0,1,6,6,red);
    star(g,0,1,a.big?5.4:4.5);
  }
}
// 두 물살은 서로 반대쪽에서 일어나고 마지막 물마루가 넘어갈 때만 가운데로 합친다.
function breaker(g,x,y,s,k,small){
  place(g,x,y,0,k);g.scale(1,s);
  var c=s>0?blue:jade,l=s>0?sky:mint;
  g.beginPath();g.moveTo(-32,0);g.bezierCurveTo(-19,-3,-12,-24,5,-18);
  g.bezierCurveTo(18,-14,15,-3,9,-4);g.bezierCurveTo(12,-11,2,-13,3,-6);
  g.quadraticCurveTo(4,0,16,0);g.lineTo(-32,0);g.fillStyle=s>0?night:pool;g.fill();
  poly(g,c,[-28,-1,-14,-10,-8,-13,1,-12,-2,-6,4,-1]);
  stroke(g,-27,-1,4,-16,-4,7,l,foam);
  stroke(g,-14,-2,5,-13,-5,4,c,l);
  g.beginPath();g.moveTo(-10,-14);g.bezierCurveTo(-1,-23,17,-20,12,-6);
  g.quadraticCurveTo(10,-14,6,-11);g.quadraticCurveTo(4,-16,2,-13);
  g.quadraticCurveTo(-2,-17,-10,-14);g.fillStyle=foam;g.fill();
  if(!small)for(var i=0;i<4;i++)oval(g,7+i*3,-17+i*i*.62,1.5,1.2,i%2?l:foam);
  g.restore();
}
// 흐르는 물의 양 가장자리를 다른 간격으로 굽힌다. 안쪽 거품은 물마루보다 조금 늦게 따라간다.
function stream(g,len,t,y,h,s,small){
  var count=small?5:9,w=(len-10)/count;
  for(var i=0;i<3;i++){
    var j,r=h*(1-.36*i),phase=t*11+i*.9;
    g.beginPath();g.moveTo(10,y);
    for(j=0;j<count;j++){
      var x=10+j*w;
      g.quadraticCurveTo(x+w*.54,y-s*(r+3*sin(j*1.8-phase)),x+w,y-s*r);
    }
    for(j=count;j>0;j--){
      x=10+j*w;
      g.quadraticCurveTo(x-w*.4,y+s*(r+4*cos(j*2.4-phase)),x-w,y+s*r*.44);
    }
    g.closePath();
    g.fillStyle=s>0?(i===0?night:i===1?blue:sky):(i===0?pool:i===1?jade:mint);g.fill();
  }
}
function surge(g,a,v,t,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN;
  var age=v.gclk-a.mark,u=still?1:out(age/.24);
  var join=a.fin?(still?1:out(d/.28)):0;
  var power=(a.river?1:.8)*(a.big?.78+n*.04:1);
  var i,z,j;
  for(i=0;i<(a.big?2:1);i++){
    var s=i?-1:1,y=s*(a.big?2+3*(1-join):8),r=a.big?8:11;
    var l=i?mint:sky;
    stream(g,a.len,t,y,r*power,s,small);
    if(!small)for(j=0;j<7;j++){
      z=(t*83+j*39)%a.len;
      stroke(g,z,y+sin(t*9+j)*4,z+10,y,2,2.6,l,foam);
    }
    var lead=28+Math.max(0,a.len-35)*u-i*15*(1-join);
    breaker(g,lead,y,s,power,small);
    if(!small){
      for(j=0;j<5;j++){
        z=sin(pi*u)*(7+2*j);
        oval(g,lead-12+j*3+7*u,y-s*(6+z),1.2,1.4,j%2?l:foam);
      }
    }
  }
}
D.skfx.kind('gang_dam',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,t=still?0:v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    axis(g,a);g.globalAlpha*=1-ramp((d-.35)/.52);
    if(a.taps.length){
      stroke(g,0,5,a.len+5,5,3,11,night,blue);
      stroke(g,0,6,a.len+6,5,-4,4,mint,foam);
    }
    g.translate(2,a.edge);g.scale(a.k,a.k);
    dam(g,a,v,t,d);
    if(a.taps.length){
      g.scale(1/a.k,1);
      surge(g,a,v,t,d);
    }
  }finally{g.restore();}
}});
function drop(g,x,y,k){
  place(g,x,y,0,k);poly(g,ink,[-4,1,0,-7,4,1,3,4,0,5,-3,4]);
  poly(g,sky,[-3,1,0,-5,3,1,2,3,0,4,-2,3]);oval(g,-1,1,1,1.6,foam);g.restore();
}
D.skfx.kind('gang_spray',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(a.cut||!n)return;
  var i,m,w,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(d<.24){
      var q=still?.32:out(d/.24),b=Math.atan2(a.dy,a.dx);
      var h=a.taps[n-1].hits;
      for(i=0;i<h.length;i++){
        place(g,h[i][0],h[i][1],b,1-.65*q);
        stroke(g,-8,1,6,-2,-3,6,blue,foam);
        stroke(g,-6,3,8,2,5,5,jade,mint);
        if(!small)oval(g,6,-5,1.6,1.6,foam);
        g.restore();
      }
    }
    if(a.fin)g.globalAlpha*=1-ramp((d-.43)/.29);
    for(i=0;i<a.wet.length;i++){
      m=a.wet[i];w=v.vu[m.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.wet!==m.b||m.b.t<=0)continue;
      drop(g,w.x*16+4,w.y*16+16,.7);
    }
    if(!a.fin)return;
    for(i=0;i<a.push.length;i++){
      m=a.push[i];
      var u=still?1:out(d/.26);
      stroke(g,m.x,m.y,m.x+m.dx*u,m.y+m.dy*u,4,4,blue,foam);
    }
    for(i=0;i<a.loss.length;i++){
      m=a.loss[i];w=v.vu[m.id];
      if(!w||w.u.dead||w.u.veil||w.gone)continue;
      place(g,w.x*16+12,w.y*16+16,0,.55+.25*Math.min(1,m.n/40));
      poly(g,ink,[-6,-3,0,0,6,-3,5,2,0,6,-5,2]);
      poly(g,gold,[-5,-2,0,1,5,-2,4,1,0,5,-4,1]);g.restore();
    }
  }finally{g.restore();}
}});
// 풀린 매듭의 빛이 잔물결 사이로 비친다. 중단되면 물길과 함께 바로 걷힌다.
M.solo.gangkamchan={floor:1,delay:.34,span:1.12,
  scene:function(g,p){
    var a=p.floodgate;if(!a||a.cut||p.landed)return;
    g.save();axis(g,a);
    for(var i=0;i<6;i++){
      var x=18+(a.len-24)*i/5;
      oval(g,x,11,1.8,1.8,ink);oval(g,x,11,1.15,1.15,i<a.taps.length?gold:sky);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.floodgate;if(!a||a.cut||!a.fin)return;
    var h=sin(pi*t),k=out(t/.49),x=a.len*.57;
    g.save();axis(g,a);g.translate(x,a.edge);g.scale(1,a.k);
    for(var i=0;i<3;i++){
      var r=16+24*((t+i/3)%1);
      stroke(g,-r,7,r,7,5+i*2,4,blue,mint);
      stroke(g,-r+5,7,r-5,7,-6-i,2,jade,foam);
    }
    for(i=-1;i<=1;i+=2){
      stroke(g,i*36,0,i*(32-32*k),-h*7,10*i,4,gold,lemon);
      star(g,i*30*(1-k),-h*7,4*(1-k));
    }
    star(g,0,-4,4+9*h);
    stroke(g,-6,9,7,9,1,2.6,lemon,foam);g.restore();
  }
};
D.stellar.designs.w_gangkamchan_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=0;i<8;i++)oval(g,i*10-35,8+3*sin(i+f*12),2,1.4,foam);
  g.restore();
};
})(DS);
