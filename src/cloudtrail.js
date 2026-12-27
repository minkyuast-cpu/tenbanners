// 라듐은 네 방울을 나눠 붓는다. 폴로늄은 첫 타에 작은 결정을 붙이고 그 뒤 여덟 빛줄기를 쏜다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#101733',glass='#b1eeff',white='#ffffec',deep='#00635c';
var jade='#00c9a4',lime='#bcff4c',mint='#74ffcf',violet='#7848d9',blue='#62dbff',gold='#ffbe46';
function start(c,big){
  var s=c.S,at=c.V.gclk,a=c.trail={big:big,at:at,mark:at,sign:c.dx<0?-1:1,cut:false,fin:false,
    taps:[],seeds:[],poison:[],loss:[],tiles:[],count:s.tempo.count};
  // 시한 폭발의 긴 틈은 충전 시간이다. 중간에 타격을 지어내지 않게 실제 박자에서 길이를 읽는다.
  a.next=D.ultPart({tempo:s.tempo,bi:0,sub:big?1:0,at:s.beats}).at;
  c.readBeat=read;
  D.WI_FXH.con(c);
  c.dim(big?.52:.35).castPose(mint).sfx('magic');a.cast=c.v&&c.v.cast;
  c.fx('cu_tracks',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:c.e.dur+.83});
  c.fx('cu_glass',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:c.e.dur+.72});
}
function tap(c,last){
  var a=c.trail;
  a.mark=c.V.gclk;a.fin=last;
  a.taps.push({at:a.mark,hits:[]});
}
// 실제 중독, 감소한 게이지, 땅에 남은 독은 서로 다를 수 있다. 한 프레임에 들어온 연타도 따로 읽는다.
function read(c,events,i){
  var a=c.trail,n=a.taps.length,tap=a.taps[n-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(a.fin&&e.t==='hazard'&&e.id===c.u.id&&e.k==='poison')a.tiles=e.tiles;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'){
      tap.hits.push([w.x*16+8,w.y*16+9]);
      if(a.big&&n===1)a.seeds.push(e.id);
    }
    if(a.fin&&e.t==='status'&&e.s==='poison')a.poison.push(e.id);
    if(a.fin&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push(e.id);
  }
  if(!tap.hits.length)return;
  if(a.fin){
    c.boom('poison').shake(a.big?.26:.15).stop(.042);
    if(!c.calm)c.light(c.cx,c.cy,34,mint,.5,.3);
  }else if(!a.big||n===1||n===2)c.sfx('star');
}
[false,true].forEach(function(big){
  D.skfx.reg(D.wiUlt('curie',big),{tier:big?5:4,guest:'curie',own:1,
    motion:big?'빛나는 돌을 붙이고 여덟 줄기 빛을 쏜다':'유리관에서 빛나는 네 방울을 떨어뜨린다',
    cast:function(c){start(c,big);},pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:function(c){c.trail.cut=true;M.cancelPose(c,c.trail);}
  });
});
function stone(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,ink,[0,-8,6,-2,4,5,-1,8,-6,2,-5,-4]);
  poly(g,col,[0,-6,4,-2,3,4,-1,6,-5,1,-4,-3]);
  poly(g,white,[-4,-3,0,-6,2,-2,-2,0]);
  poly(g,deep,[-2,0,3,4,-1,6,-5,1]);
  g.restore();
}
function drop(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-7,4,-1,4,2,2,5,-2,5,-4,2,-4,-1]);
  oval(g,0,1,3,3,jade);poly(g,mint,[0,-5,3,1,-3,1]);oval(g,-1,0,1,1.5,white);g.restore();
}
function vial(g,n,q,small){
  poly(g,ink,[-10,-16,10,-16,10,-10,8,-10,8,9,3,13,2,18,-2,18,-3,13,-8,9,-8,-10,-10,-10]);
  poly(g,glass,[-7,-11,7,-11,7,8,2,12,1,17,-1,17,-2,12,-7,8]);
  poly(g,'#164563',[-5,-11,5,-11,5,8,0,12,-5,8]);
  if(n<4){
    var top=-8+n*4;
    poly(g,deep,[-5,top,5,top,5,8,0,12,-5,8]);
    poly(g,jade,[-5,top,3,top,3,7,0,11,-5,8]);
    oval(g,0,top,5,1.5,mint);
    if(!small)oval(g,-2,top,2,1,white);
  }
  poly(g,gold,[-9,-15,9,-15,9,-12,-9,-12]);oval(g,0,-15,8,1.6,white);
  for(var i=0;i<4;i++)stroke(g,6,-8+4*i,1,-8+4*i,0,2,ink,i<n?glass:lime);
  stroke(g,-5,-10,-5,8,-1,2,glass,white);
  if(n<4)drop(g,0,17+5*q,.34+.54*q);
}
// 여덟 개의 창이 충전되면 타격마다 하나씩 열려 빛을 내보낸다.
function chamber(g,n,q,k,small){
  oval(g,0,0,16,16,ink);oval(g,0,0,14,14,violet);oval(g,0,0,12,12,ink);
  for(var i=0;i<8;i++){
    var lit=i<q*8,spent=i<n-1;
    place(g,0,0,i*pi/4,1);g.translate(0,spent?-5-9*k:-2*q);
    poly(g,ink,[-6,-9,-5,-17,0,-21,5,-17,6,-9,0,-6]);
    poly(g,spent?violet:lit?gold:blue,[-5,-10,-4,-16,0,-19,4,-16,5,-10,0,-8]);
    poly(g,spent?ink:lit?white:glass,[0,-18,3,-15,0,-10,-3,-15]);
    if(!small)stroke(g,0,-16,0,-12,0,2,violet,ink);
    g.restore();
  }
  if(!small){
    for(var j=0;j<3;j++){
      var theta=j*2*pi/3+q*4;
      oval(g,7*cos(theta),7*sin(theta),1.2,1.2,white);
    }
  }
  stone(g,0,0,.82+q*.46,lime);
}
// 무지갯빛 궤적은 유리 안쪽에만 두고 적에게 닿는 가는 선은 타격 때 그린다.
D.skfx.kind('cu_glass',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,d=v.gclk-a.mark,n=a.taps.length;
  var away=a.fin?(still?1:out(d/.55)):0,cam=v.cam,side=a.sign;
  var dx=x-cam.x,room=v.W/v.k,top=y-cam.y;
  if(dx<63)side=-1;else if(dx>room-63)side=1;
  var ox=x-side*Math.min(32,Math.max(0,(side>0?dx:room-dx)-27));
  var oy=y-(top>57?Math.min(top-26,43):Math.max(0,top-24)),k=still?1:.6+.4*out(t/.16);
  var q=still?.65:a.big?ramp(t/a.next):ramp(d/a.next);
  g.save();
  try{
    for(var i=n-1;i>=0;i--){
      var tap=a.taps[i],age=v.gclk-tap.at;
      if(age>.26||((small||!a.big)&&i!==n-1))break;
      var b=still?.55:ramp(age/.26),bend=side*(i%2?-1:1)*(a.big?13:7);
      g.save();g.globalAlpha*=1-b;
      for(var j=0;j<tap.hits.length;j++){
        var h=tap.hits[j],hx=h[0],hy=h[1],r=1-b;
        if(!still){
          stroke(g,ox,oy+(a.big?0:16),hx,hy,bend,4*r,a.big?violet:deep,a.big?blue:mint);
          if(!small)stroke(g,ox,oy+(a.big?0:16),hx,hy,bend,1.35*r,white,white);
        }
        stroke(g,hx-8*r,hy+5*r,hx+8*r,hy-5*r,0,4*r,deep,white);
        if(!small)stroke(g,hx-4*r,hy-9*r,hx+4*r,hy+9*r,0,3*r,lime,white);
      }
      g.restore();
    }
    g.globalAlpha*=1-(a.fin?ramp((d-.19)/.4):0);
    place(g,ox,oy,still?0:side*(a.big?q*pi/4:sin(t*6)*.13),k);
    if(a.big)chamber(g,n,q,away,small);
    else vial(g,n,q,small);
    g.restore();
    if(a.fin&&!small)for(i=0;i<(a.big?8:4);i++){
      var angle=i*pi*(a.big?.25:.5)+.22;
      var px=ox+cos(angle)*away*33,py=oy+sin(angle)*away*15+away*away*31;
      if(a.big)stone(g,px,py,.56,blue);else drop(g,px,py,.65);
    }
  }finally{g.restore();}
}});
// 첫 타에 붙인 결정만 따라간다. 땅에 스며든 독은 효과가 생긴 칸에 남는다.
D.skfx.kind('cu_tracks',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var d=v.gclk-a.mark,still=v.calmN,simple=M.compact(v),k=still?1:out(d/.38);
  g.save();
  try{
    if(!a.fin){
      if(a.big)for(var i=0;i<a.seeds.length;i++){
        var w=v.vu[a.seeds[i]];if(!w||w.u.veil||w.u.dead||w.gone)continue;
        stone(g,w.x*16+14,w.y*16+13,.59,lime);
      }
      return;
    }
    g.globalAlpha*=1-ramp((d-.4)/.35);
    for(i=0;i<a.tiles.length;i++){
      var tile=a.tiles[i],tx=tile[0]*16+8,ty=tile[1]*16+10;
      oval(g,tx,ty,7*k,4*k,deep);oval(g,tx,ty-1,6*k,3*k,jade);
      if(!simple)oval(g,tx-2,ty-1,2*k,1*k,mint);
    }
    for(i=0;i<a.poison.length;i++){
      w=v.vu[a.poison[i]];if(!w||w.u.veil||w.gone)continue;
      drop(g,w.x*16+14,w.y*16+12-6*k,.68);
    }
    for(i=0;i<a.loss.length;i++){
      w=v.vu[a.loss[i]];if(!w||w.u.veil||w.gone)continue;
      place(g,w.x*16+8,w.y*16+12+4*k,0,1);
      poly(g,ink,[-6,-3,0,-1,6,-3,6,0,0,4,-6,0]);
      poly(g,gold,[-5,-2,0,0,5,-2,0,3]);g.restore();
    }
  }finally{g.restore();}
}});
// 유리판을 꺼내 입자가 지나간 자국을 밝힌다.
M.solo.curie={floor:0,delay:.29,span:1.05,
  scene:function(g,p){
    if(p.landed)return;
    var side=p.tx<p.x?-1:1;
    stroke(g,p.x+side*7,p.y,p.x+side*18,p.y-12,-4*side,3,deep,glass);
    stone(g,p.x+side*18,p.y-12,.54+p.pulse*.22,p.aw?lime:mint);
  },
  draw:function(g,p,t,v){
    var cx=Math.max(v.cam.x+26,Math.min(v.cam.x+v.W/v.k-26,p.x));
    var up=p.y-v.cam.y>60?-1:1,tilt=ramp((t-.11)/.6),cy=p.y+up*(32+7*tilt);
    place(g,cx,cy,-.25+.32*tilt,.84+.16*out(t/.25));
    poly(g,ink,[-22,-15,22,-15,22,15,-22,15]);poly(g,glass,[-20,-13,20,-13,20,13,-20,13]);
    poly(g,'#17375c',[-18,-11,18,-11,18,11,-18,11]);
    for(var i=-1;i<=1;i+=2){
      var q=ramp((t-.11)/.6),a=q*pi*1.6,r=8-6*q;
      g.beginPath();
      for(var j=0;j<=18;j++){
        var s=q*j/18,h=s*pi*1.6,w=8-6*s;
        g.lineTo(-9+17*s+w*sin(h),i*(-3+w*cos(h)));
      }
      g.lineWidth=1.3;g.strokeStyle=i<0?mint:blue;g.stroke();
      oval(g,-9+17*q+r*sin(a),i*(-3+r*cos(a)),1.5,1.5,white);
    }
    stone(g,-13,0,.78,lime);g.restore();
  }
};
})(DS);
