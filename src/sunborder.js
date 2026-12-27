// 광개토대왕. 한 쌍의 편자가 번갈아 땅을 딛는다. 각성하면 해 속의 세 발이 성을 세운다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#201526',rust='#7e301b',red='#d33820',amber='#ff8a1e',gold='#ffd34b',white='#fff8ca';
var blue='#243453',teal='#0a776c';
function lean(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;}
// 해와 말 장식은 전쟁터 가장자리에 띄우고, 가운데는 수치와 체력에 양보한다.
function flank(v,x,y){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=x-cam.x,ty=y-cam.y,s=tx>=w/2-1?-1:1;
  var room=Math.max(tx,w-tx),k=Math.max(.46,Math.min(1,(room-42)/60));
  return {s:s,x:s*(36+30*k),y:Math.max(34*k-ty,Math.min(-30,h-ty-35*k)),k:k};
}
D.sunBorder={
  start:function(c,big){
    var t=c.V.gclk,f=c.e.from||[c.ux,c.uy],beats=c.S.beats;
    var a=c.sunBorder={x:f[0],y:f[1],big:big,at:t,mark:t,end:beats[beats.length-1],
      group:big?3:2,rows:beats.length,taps:[],push:[],gifts:[],cut:false,fin:false};
    a.flank=flank(c.V,a.x*16+8,a.y*16+8);
    c.readBeat=D.sunBorder.read;
    c.dim(big?.26:.19).castPose(gold).sfx('shout');a.cast=c.v&&c.v.cast;
    c.fx('gwang_land',{x:a.x,y:a.y,a:a,dur:a.end+1.24});
    c.fx(big?'gwang_sun':'gwang_rear',{x:a.x,y:a.y,a:a,dur:a.end+.68});
    c.fx('gwang_hoof',{x:a.x,y:a.y,a:a,dur:a.end+.76});
  },
  tap:function(c,last){
    var a=c.sunBorder;a.mark=c.V.gclk;a.fin=last;
    if(last){
      c.boom('quakeHit').light(a.x,a.y,38,gold,.58,.43);
      if(c.ids&&c.ids.length)c.shake(a.big?.28:.19).stop(.05);
    }else if((a.taps.length+1)%a.group===0)c.sfx('quakeHit');
  },
  read:function(c,events,i){
    var a=c.sunBorder,e,w,ids=events[i].ids||[],m={at:a.mark,hits:[]};
    a.taps.push(m);
    while(++i<events.length){
      e=events[i];
      if(e.t==='skill'||e.t==='beat'||e.t==='ultPulse'||e.t==='atk'||e.t==='seqEnd'||e.t==='zoneTick')break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
        m.hits.push([w.x*16+8,w.y*16+10]);
      if(!a.fin)continue;
      // 길이 막혀도 밀기 사건은 온다. 실제로 도착 칸이 달라진 경우에만 경계를 넘는다.
      if(e.t==='knock'&&!e.pull&&ids.indexOf(e.id)>=0&&(w.tx!==e.x||w.ty!==e.y))
        a.push.push({x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
      if(e.t==='gauge'&&e.v>0&&e.by===c.u.id)a.gifts.push(e.id);
    }
  },
  cancel:function(c){
    var a=c.sunBorder;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function gate(g,h,big,open){
  var gap=open*5;
  if(open)poly(g,white,[-gap,0,-gap,-h,gap,-h,gap,0]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,0,9,0,8,-h,0,-h]);
    poly(g,rust,[gap+1,0,8,0,7,-h,gap+1,-h]);
    poly(g,red,[gap+1,0,6,0,6,-h,gap+1,-h]);
    B.line(g,7,0,7,-h,1.6,gold,1);
    if(big)for(var j=1;j<=2;j++)oval(g,3+gap*.6,-h*j/3,1,1,gold);
    g.restore();
  }
  poly(g,ink,[-14,-h-4,-8,-h-3,0,-h-7,8,-h-3,14,-h-4,10,-h+2,-10,-h+2]);
  poly(g,teal,[-12,-h-3,0,-h-6,12,-h-3,8,-h,0,-h-1,-8,-h]);
  stroke(g,-14,-h-4,14,-h-4,7,3,gold,white);
  oval(g,0,-h-2,2.4,2.4,gold);oval(g,0,-h-2,1.4,1.4,red);
}
// 네 방향의 돌은 실제 박자에만 한 단씩 나아간다.
function walls(g,a,v){
  var n=a.taps.length,small=lean(v),dt=v.gclk-a.mark;
  var q=n&&!v.calmN?out(dt/.09):1,b=(n-1+q)/(a.rows*a.group);
  var r=14+30*b,h=1+b*4,num=small?4:7;
  g.save();g.globalAlpha*=.14;
  poly(g,amber,[-r,0,0,-r*.8,r,0,0,r*.8]);g.restore();
  for(var i=0;i<4;i++){
    var sx=i===1||i===2?-1:1,sy=i<2?1:-1;
    var dx=-sx*r/num,dy=sy*r*.8/num;
    for(var j=0;j<num;j++){
      var x=sx*r+j*dx,y=j*dy,z=h+(j%2?0:1.7);
      poly(g,i<2?rust:blue,[x,y,x+dx,y+dy,x+dx,y+dy-z,x,y-z]);
      B.line(g,x,y-z,x+dx,y+dy-z,1.7,j%2?gold:white,1);
    }
    if(!small&&n){
      var X=i%2?0:sx*r,Y=i%2?sy*r*.8:0;
      B.line(g,X,Y,X,Y-z-4,2.2,ink,1);
      poly(g,red,[X,Y-z-5,X+6,Y-z-6,X+4,Y-z-4,X+6,Y-z-2,X,Y-z-1]);
    }
  }
  if(a.fin&&(!a.big||small)){
    place(g,r*.5,r*.44,0,.78*(v.calmN?1:out(dt/.22)));gate(g,9,false,0);g.restore();
  }
}
D.skfx.kind('gwang_land',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.72)/.46);
    if(!v.calmN&&d<.48)for(var i=0;i<a.push.length;i++){
      var m=a.push[i],q=out(d/.28);
      stroke(g,m.x,m.y,m.x+m.dx*q,m.y+m.dy*q,2,4*(1-d/.48),amber,white);
    }
    g.translate(x,y+5);walls(g,a,v);
  }finally{g.restore();}
}});
function shoe(g,r){
  g.beginPath();g.arc(0,0,r,-.27*pi,1.27*pi);
  g.lineWidth=r*.43;g.strokeStyle=ink;g.stroke();
  g.lineWidth=r*.28;g.strokeStyle=gold;g.stroke();
  for(var i=0;i<5;i++){
    var t=(i-2)*.91+pi/2;
    oval(g,r*cos(t),r*sin(t),.72,.72,rust);
  }
}
// 금동 말 얼굴. 마구의 술은 말머리가 들릴 때 한 박자 늦게 따라간다.
function mount(g,t,n,lift,small){
  var i;
  for(i=-1;i<=1;i+=2){
    var y=14-(n%2?i:-i)*lift*3;
    stroke(g,-3,0,i*8,y-3,i*4,4,ink,red);
    place(g,i*8,y,i*.21,.88);shoe(g,7);g.restore();
  }
  place(g,0,-4-lift*6,-lift*.38,.99);
  for(i=0;i<4;i++)stroke(g,-4-i*2,-12+i*3,-24,-12+i*6+sin(t*12+i)*2,-5,6,red,amber);
  poly(g,ink,[-15,10,-13,-4,-6,-14,-5,-21,1,-15,7,-21,6,-14,14,-6,19,0,15,5,10,5,5,1,2,9,6,14,-15,14]);
  poly(g,gold,[-13,10,-10,-4,-4,-14,-3,-18,1,-12,5,-17,4,-12,16,0,14,3,10,2,4,-2,-1,9,3,12,-12,12]);
  poly(g,rust,[-10,8,-8,-4,-3,-10,1,-3,-4,6,-2,10,-9,11]);
  poly(g,red,[2,-12,6,-10,3,-5,-3,4,-6,1]);
  B.line(g,12,-4,10,2,2,red,1);oval(g,6,-7,1.5,1,ink);oval(g,14,0,1,.7,ink);
  if(!small)for(i=0;i<3;i++)oval(g,-10+i*4,7-i*4,1.5,1.5,white);
  g.restore();
}
function crow(g,lift,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,-4,0,1);g.scale(s,1);
    var top=-4-14*lift;
    poly(g,ink,[0,2,6,-6,18,top,29,top-5,24,top+5,17,top+9,14,7,6,10,0,7]);
    for(var j=0;j<4;j++){
      var x=28-j*4,y=top+6+j*3;
      poly(g,ink,[5,1,x+2,y-6,x-1,y+2,x-5,y+4,6,7]);
      if(!small||j===2)stroke(g,8,2,x,y-3,-2,1.95,rust,amber);
    }
    g.restore();
  }
  poly(g,ink,[-5,-3,-3,-13,1,-16,5,-15,6,-13,12,-10,4,-9,6,-1,4,7,0,10,-6,7]);
  oval(g,3,-13,1,1,white);
  for(var i=-1;i<=1;i++){
    var u=i*7;
    B.line(g,i*3,6,u,12,2,ink,1);B.line(g,u,12,u,17,2,ink,1);
    poly(g,ink,[u-4,20,u,15,u+4,20,u,18]);
  }
}
function emblem(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,t=v.gclk-a.at,d=v.gclk-a.mark,z=a.fin?d:0,still=v.calmN,small=lean(v);
  var r=a.flank,lift=still?.6:a.fin?1-out(z/.18):n?out(d/.13):out(t/.14);
  var k=still?1:(.55+.45*out(t/.15))*(1-.36*out(z/.34));
  g.save();
  try{
    g.globalAlpha*=1-ramp((z-.18)/.43);
    if(!small){
      var u=out(t/.17);
      stroke(g,x,y+6,x+r.x*u,y+r.y*u,-12,3,red,gold);
    }
    place(g,x+r.x,y+r.y+(still?0:-9*out(z/.24)),0,r.k*k);g.scale(-r.s,1);
    if(a.big){
      if(!small)for(var i=0;i<15;i++){
        place(g,0,0,2*pi*i/15,1);poly(g,i<n?white:red,[-2,-21,0,i<n?-31:-25,2,-21]);g.restore();
      }
      oval(g,0,0,24,24,rust);oval(g,0,0,23,23,red);oval(g,0,0,21,21,gold);
      B.ring(g,0,0,18,1,white,.9);
      crow(g,lift,small);
    }else mount(g,still?0:t,n,lift,small);
    g.restore();
  }finally{g.restore();}
}
D.skfx.kind('gwang_rear',{L:0,draw:emblem});
D.skfx.kind('gwang_sun',{L:0,draw:emblem});
D.skfx.kind('gwang_hoof',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var i,j,n=a.taps.length,d=v.gclk-a.mark;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(lean(v)?1:a.group);i--){
      var m=a.taps[i],q=v.gclk-m.at;
      if(q>.15)continue;
      var u=v.calmN?0:out(q/.15),s=i%a.group-(a.group-1)*.5;
      for(j=0;j<m.hits.length;j++){
        var h=m.hits[j];place(g,h[0]+s*4,h[1],s*.43,1-u*.8);
        if(a.big)stroke(g,0,-6,0,6,-2,4,amber,white);
        else shoe(g,4);
        g.restore();
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.42)/.25);
    for(i=0;i<a.gifts.length;i++){
      var w=v.vu[a.gifts[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      place(g,w.x*16+8,w.y*16+17,0,.64);
      poly(g,ink,[-9,0,-4,2,0,-5,4,2,9,0,5,5,-5,5]);
      poly(g,gold,[-7,1,-4,3,0,-3,4,3,7,1,4,4,-4,4]);g.restore();
    }
  }finally{g.restore();}
}});
// 해가 지고 남은 세 발자국이 성문 지붕 위로 솟는다.
M.solo.gwanggaeto={floor:1,delay:.09,span:1.04,
  scene:function(g,p){
    if(!p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    for(var i=-1;i<=1;i++)stroke(g,x+i*3,y+9,x+i*10,y+23,i*2,3,rust,gold);
  },
  draw:function(g,p,t){
    var q=out(t/.36);
    place(g,p.from[0]*16+8,p.from[1]*16+48,0,1.13);
    var open=1-ramp((t-.26)/.24);
    gate(g,13*q,true,open);
    if(t>=.5){
      var flare=sin((t-.5)*2*pi);
      for(var j=-1;j<=1;j+=2)stroke(g,0,-7,j*24*flare,-7,2,4*flare,gold,white);
    }
    for(var i=-1;i<=1;i++){
      var x=i*5,y=-16*q-3;
      stroke(g,x,y,x+i*6*q,y-(i?6:11)*q,-i*2,5,red,gold);
    }
    g.restore();
  }
};
D.stellar.designs.w_gwanggaeto_x.draw=function(g,p,f,x,y){
  for(var i=0;i<4;i++){
    var q=out(f),dx=cos(i*pi*.5),dy=sin(i*pi*.5);
    stroke(g,x+dx*12,y+dy*12,x+dx*(19+22*q),y+dy*(19+22*q),3,2,amber,white);
  }
};
})(DS);
