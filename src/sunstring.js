// 주몽. 활깃에 해를 걸고 한 대만 놓는다. 시위를 놓는 사건 전에는 활 밖으로 빛이 나가지 않는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1b162c',lacquer='#992621',red='#f94824',gold='#ffc034',sun='#ff7d16',bone='#fffacf';
var sea='#0f4646',jade='#27c6a7',mint='#c6fff3';
function delay(v,from){
  return Math.max(0,Math.min(10,Math.hypot(v.x-from[0],v.y-from[1]))-1)*.016;
}
D.sunstring={
  delay:delay,
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],q=c.tiles[c.tiles.length-1]||f;
    var dx=q[0]-f[0],dy=q[1]-f[1],len=Math.max(Math.abs(dx),Math.abs(dy))*16;
    var a=c.sunstring={big:big,x:f[0],y:f[1],angle:Math.atan2(dy,dx),len:len||16,
      at:c.V.gclk,wait:c.S.beats[0],shot:false,cut:false,marks:[],brands:[]};
    //  보간 중인 시전자나 적이 옆으로 움직여도, 뽑아 둔 직선과 마지막 칸은 바뀌지 않는다.
    c.readBeat=D.sunstring.read;
    c.dim(big?.65:.32).castPose(big?gold:jade);
    a.cast=c.v&&c.v.cast;
    if(big)c.sfx('charge');
    c.fx('jumong_bow',{a:a,x:a.x,y:a.y,x1:q[0],y1:q[1],dur:a.wait+.66});
  },
  loose:function(c){
    var a=c.sunstring;
    a.shot=true;a.release=c.V.gclk;
    c.fx('jumong_arrow',{a:a,marks:a.marks,x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.big?.97:.69});
    c.sfx('arrow');
  },
  read:function(c,events,i){
    var a=c.sunstring,ids=events[i].ids||[],w,e,d,ally,n=0,seen=Object.create(null);
    // 빗나가거나 전부 막은 칸에는 맞은 깃이 없다. 같은 줄의 아군 피해와 표식도 구별한다.
    while(++i<events.length){
      e=events[i];
      if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk'||e.t==='zoneTick')break;
      if(e.t!=='hit'&&!(e.t==='status'&&e.s==='mark'))continue;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='status'){
        if(a.big&&ids.indexOf(e.id)>=0&&w.u.st.mark)a.brands.push({id:e.id,b:w.u.st.mark});
        continue;
      }
      if(seen[e.id]||e.v<=0||e.type!=='phys')continue;
      ally=w.u.side===c.u.side;
      // 길 위의 아군 피해는 쏜 이가 없는 물리 피해로 온다. 사선 밖의 피해와 반사는 제외한다.
      if(ally){
        if(e.by||w.u===c.u||!c.tiles.some(function(q){return q[0]===w.u.x&&q[1]===w.u.y;}))continue;
      }else{
        if(e.by!==c.u.id||ids.indexOf(e.id)<0)continue;
        n++;
      }
      seen[e.id]=true;
      d=Math.max(16,Math.min(a.len,16*((w.u.x-a.x)*cos(a.angle)+(w.u.y-a.y)*sin(a.angle))));
      a.marks.push({id:e.id,d:d,ally:ally,at:delay(w,[a.x,a.y])});
    }
    a.marks.sort(function(x,y){return x.d-y.d;});
    if(a.marks.length){
      c.boom(a.big?'thunderBig':'guard').shake(a.big?.26:.13).stop(a.big?.05:.025);
      a.instant=n<2||c.calm||c.V.spd>=2;
      if(a.instant)for(i=0;i<a.marks.length;i++)a.marks[i].at=0;
    }
  },
  cancel:function(c){
    var a=c.sunstring;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-.78,0,-.13,-.16,0,-1,.13,-.16,.78,0,.13,.16,0,1,-.13,.16]);g.restore();
}
function daylight(g,x,k,turn,lite){
  place(g,x,0,turn,k);
  if(!lite)for(var i=0;i<12;i++){
    g.rotate(pi/6);
    poly(g,i%2?red:gold,[9,-1, i%2?16:21,0,9,1]);
  }
  oval(g,0,0,11,11,ink);oval(g,0,0,10,10,gold);oval(g,0,0,8.7,8.7,red);
  oval(g,1,0,7.5,7.5,sun);oval(g,3,0,5,5,bone);g.restore();
}
// 화살대 길이는 일정하다. 깃이 활시위에 닿고, 활을 떠난 촉만 사거리를 따라 움직인다.
function arrow(g,x,big){
  place(g,x,0,0,1);
  var col=big?red:jade,light=big?gold:mint;
  poly(g,ink,[-34,-1.7,-6,-1.7,-6,1.7,-34,1.7]);
  poly(g,light,[-34,-.78,-6,-.78,-6,.78,-34,.78]);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    poly(g,ink,[-34,0,-37,-5,-27,-4,-22,0]);
    poly(g,col,[-33,0,-35,-4,-28,-3,-23,0]);
    poly(g,light,[-30,0,-33,-4,-31,-4,-27,0]);
    poly(g,ink,[0,0,-13,-6,-10,0]);
    poly(g,i===1?bone:col,[-1,0,-11,-4.5,-8,0]);
    g.restore();
  }
  B.line(g,-13,0,0,0,1.1,gold,1);g.restore();
}
// 각궁의 양쪽 날을 휜다. 활고자의 위치를 시위 끝과 공유하므로 놓고 떨 때도 떨어지지 않는다.
function limb(g,big,draw,nock,s,lite){
  var x=3-9*draw,h=(big?41:28)-4*draw;
  g.save();g.scale(1,s);
  B.line(g,x,h,nock,0,2,ink,1);B.line(g,x,h,nock,0,1,bone,1);
  function edge(w,c){
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(11,0);
    g.bezierCurveTo(11,9,19,h*.33,8,h*.61);
    g.bezierCurveTo(2,h*.75,x-7,h-5,x,h);g.stroke();
  }
  edge(big?6:5,ink);edge(big?4.4:3.5,big?red:jade);edge(1.2,bone);
  poly(g,gold,[x-3,h-3,x+3,h-2,x+6,h+3,x,h+2]);
  if(big){
    stroke(g,11,10,20,h*.86,-8,6,lacquer,gold);
    stroke(g,8,h*.62,13,h+3,-7,5,red,bone);
    if(!lite)stroke(g,x,h-1,x-15,h+5,-6,4,red,gold);
  }
  for(var i=0;i<3;i++)B.line(g,8,2*i,14,2*i,1.55,i%2?ink:gold,1);
  g.restore();
}
D.skfx.kind('jumong_bow',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,d=a.shot?v.gclk-a.release:0;
  var t=still?1:out((v.gclk-a.at)/a.wait),draw=.65+.35*t;
  if(a.shot)draw=still?0:cos(66*d)*Math.exp(-16*d);
  var nock=-2-16*draw;
  place(g,x,y-3,a.angle,1);
  try{
    g.globalAlpha*=1-ramp((d-.18)/.41);
    if(a.big)daylight(g,-24,.58+.42*t,still?0:.55*t+d,lite);
    limb(g,a.big,draw,nock,1,lite);limb(g,a.big,draw,nock,-1,lite);
    if(!a.shot)arrow(g,nock+34,a.big);
  }finally{g.restore();}
}});
function impact(g,m,d,big,lite,still){
  var t=d-m.at;if(t<0)return;
  var q=still?0:out(t/.17),life=1-ramp((t-.13)/(big?.44:.27));
  if(!life)return;
  var c=m.ally?red:big?gold:jade;
  place(g,m.d,0,0,1);g.globalAlpha*=life;
  star(g,0,0,11*(1-q),bone);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,-2+4*q,1+3*q,9+5*q,5+5*q,2,2.8,c,bone);
    if(!lite&&big)stroke(g,2*q,3+3*q,5+5*q,6+8*q,3,2.4,red,gold);
    g.restore();
  }
  g.restore();
}
D.skfx.kind('jumong_arrow',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,d=v.gclk-a.release;
  if(a.cut||!a.shot)return;
  var head=still?a.len:a.instant?a.marks[a.marks.length-1].d+d*1000:16+d*1000;
  var tail=still?7:7+(a.len-7)*ramp((d-.15)/.38),end=Math.min(a.len,head),i;
  place(g,x,y-3,a.angle,1);
  try{
    g.globalAlpha*=1-ramp((d-(a.big?.58:.4))/.25);
    if(end-tail>1){
      stroke(g,tail,0,end,0,0,a.big?5:3,a.big?sun:sea,a.big?bone:mint);
      B.line(g,tail,0,end,0,1.12,bone,.94);
    }
    if(head<a.len+34)arrow(g,head,a.big);
    for(i=0;i<a.marks.length;i++)impact(g,a.marks[i],d,a.big,lite,still);
  }finally{g.restore();}
  // 표식의 해는 깃이 비킨 뒤 발밑에 남는다. 정화된 표식은 따라가지 않는다.
  if(a.big&&d>.14){
    g.save();g.globalAlpha*=1-ramp((d-.63)/.3);
    for(i=0;i<a.brands.length;i++){
      var m=a.brands[i],w=v.vu[m.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==m.b)continue;
      daylightAtFoot(g,w,still?1:out((d-.14)/.19),lite);
    }
    g.restore();
  }
}});
function daylightAtFoot(g,w,t,lite){
  place(g,w.x*16+8,w.y*16+17,-pi/2,.29*t);
  daylight(g,0,1,0,lite);g.restore();
}
// 기존 각성의 두 번째 화살 대신, 시위 안으로 모여드는 불티만 남긴다.
D.stellar.designs.w_jumong_x.draw=function(g,p,f,x,y){
  var t=sat(f/p.hit);
  place(g,x+p.dx,y+p.dy-3,p.angle,1);
  for(var i=0;i<10;i++){
    var u=(t+i*.23)%1;
    star(g,-6-28*u,(i%2?1:-1)*(14+23*u),2.4*sin(pi*u),gold);
  }
  g.restore();
};
M.solo.jumong={floor:1,delay:.2,span:.85,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.from[0]*16+8,p.from[1]*16+5,p.a,1);
    for(var i=-1;i<=1;i+=2)stroke(g,-32,i*22,-14,i*4,-12*i,2.3,red,gold);
    g.restore();
  },
  // 시위를 떠난 열기가 활대의 두 끝으로 갈라져 식는다. 두 번째 화살은 없다.
  draw:function(g,p,t){
    var k=out(t),a=p.tiles&&p.tiles[0],b=a?Math.atan2(a[1]-p.from[1],a[0]-p.from[0]):p.a;
    place(g,p.from[0]*16+8,p.from[1]*16+5,b,1);
    for(var i=-1;i<=1;i+=2){
      var x=8-33*k,y=i*(11+32*k);
      stroke(g,11,0,x,y,-i*(14+23*t),4*(1-t),red,gold);
      stroke(g,11,i*7,x+12,y-i*7,-i*18,2.4*(1-t),gold,bone);
      star(g,x,y,5*(1-t),bone);
    }
    g.restore();
  }
};
})(DS);
