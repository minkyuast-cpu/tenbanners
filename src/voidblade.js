// 무사시. 긴 칼로 먹을 긋고 짧은 칼로 끊는다. 칼끝이 닿은 순간과 되치기 자세를 따로 그린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#100f1a',wash='#514963',paper='#fff4d4',white='#fbffff',ice='#99dfff',blue='#2460ac';
var lacquer='#8f152d',red='#f53739',gold='#ffca58',bronze='#9b4821';
D.voidBlade={
  start:function(c,big){
    var b=c.S.beats,f=c.e.from||[c.ux,c.uy];
    var a=c.voidBlade={big:big,x:f[0]*16+8,y:f[1]*16+8,tx:c.cx*16+8,ty:c.cy*16+8,id:c.u.id,
      first:b[0],last:b[b.length-1],s:c.s,at:c.V.gclk,mark:c.V.gclk,
      cuts:[],seal:null,counter:null,fin:false,cut:false};
    c.readBeat=D.voidBlade.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid){p.voidBlade=a;a.scene=true;}});
    c.dim(big?.34:.21).castPose(paper).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('void_draw',{x:f[0],y:f[1],x1:c.cx,y1:c.cy,a:a,dur:a.last+.86});
    c.fx('void_stamp',{x:f[0],y:f[1],x1:c.cx,y1:c.cy,a:a,dur:a.last+1.01});
  },
  tap:function(c,last){
    var a=c.voidBlade;
    a.mark=c.V.gclk;a.fin=last;c.sfx('musashiInk');
  },
  read:function(c,events,i){
    var a=c.voidBlade,id=(events[i].ids||[])[0],w=c.V.vu[id];
    // 첫 칼에 쓰러지면 각성의 두 번째 칼은 다른 적에게 닿는다. 지난 칸은 첫 먹자국에만 남긴다.
    var m={id:id,at:a.mark,x:w?w.x*16+8:a.tx,y:w?w.y*16+8:a.ty,hit:false};
    a.cuts.push(m);
    while(++i<events.length){
      var e=events[i];
      if(M.beatBoundary(e.t))break;
      if(e.t==='hit'&&e.by===a.id&&e.id===id&&e.v>0&&e.type!=='reflect'&&w&&!w.u.veil)m.hit=true;
      if(!a.fin)continue;
      if(e.t==='status'&&e.s==='mark'&&e.id===id&&w&&!w.u.veil&&w.u.st.mark)a.seal={id:id,b:w.u.st.mark};
      if(e.t==='buff'&&e.id===a.id&&e.s==='ctr'&&e.p>0)a.counter=c.u.buffs.ctr;
    }
    if(m.hit){
      c.shake(a.fin?.19:.11).stop(a.fin?.05:.024);
      if(a.fin)c.light(w.x,w.y,18,gold,.44,.2);
    }
  },
  cancel:function(c){
    c.voidBlade.cut=true;M.cancelPose(c,c.voidBlade);
  }
};
function flash(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,white,[-1,0,-.19,-.18,0,-1.45,.19,-.18,1,0,.19,.18,0,1.45,-.19,.18]);g.restore();
}
// 푸른 자루의 긴 칼과 붉은 자루의 짧은 칼. 끝을 원점에 두면 날 길이와 무관하게 같은 자리를 겨눈다.
function blade(g,short,small,shine){
  var l=short?29:41,c=short?red:blue,metal=short?gold:ice;
  g.beginPath();g.moveTo(-l,-1);
  g.quadraticCurveTo(-l*.36,-1,-1,-6);g.lineTo(1,-6);g.lineTo(-3,0);
  g.quadraticCurveTo(-l*.34,5,-l,5);g.closePath();g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.38,0,-1,-5);g.lineTo(-4,-.7);
  g.quadraticCurveTo(-l*.42,4,-l,4);g.closePath();g.fillStyle=white;g.fill();
  stroke(g,-l,1,-1,-5,4,2.8,metal,short?bronze:blue);
  place(g,-l,1,0,1);
  poly(g,ink,[-16,-2,2,-3,2,3,-16,2]);
  B.line(g,-15,0,-1,0,3,c,1);
  if(!small)for(var i=0;i<3;i++){
    var x=-5-i*3;
    poly(g,paper,[x-1.2,0,x,-1.4,x+1.2,0,x,1.4]);
  }
  B.line(g,-16,-2,-16,2,2,gold,1);
  oval(g,0,0,3.5,8,ink);oval(g,0,0,2.3,6.8,gold);oval(g,0,0,1.4,4.6,c);
  B.line(g,3,-2,3,3,1.3,bronze,1);
  if(short)stroke(g,-15,1,-26,4,5,4,lacquer,red);
  g.restore();
  if(!small&&shine>0)flash(g,-l*.32,-2,shine*4.4);
}
// 먹을 실은 아랫부분은 두껍고, 끝은 터진 붓털처럼 갈라진다.
function trace(g,short,q,small){
  var l=short?46:58;
  var x=-l*.61,y=0,x1=x+l*q;
  stroke(g,x,y,x1,-3*q,-4,10,paper,white);
  stroke(g,x,y,x1,-3*q,-4,8.6,ink,wash);
  stroke(g,x+1,2,x1-2,-3*q,-6,4,ink,ink);
  if(!small){
    for(var i=0;i<3;i++)stroke(g,x+4,2*i-3,x1+3*i,-3*q+i,-3,1,ink,ink);
    oval(g,x-2,-2,2,1,ink);oval(g,x-6,1,1,1.3,paper);
  }
}
// 한 획이 돌면서 굵기가 달라진다. 두 번째 타격이 오면 그 선을 따라 두 조각이 벌어진다.
function arc(g,base,q,r,w,c){
  g.beginPath();
  for(var i=0;i<=18;i++){
    var u=i/18,z=base+pi*u*q,h=r+w*(.21+.8*sin(u*pi))*(1-.3*u);
    if(!i)g.moveTo(cos(z)*h,sin(z)*h);else g.lineTo(cos(z)*h,sin(z)*h);
  }
  for(i=18;i>=0;i--){
    u=i/18;z=base+pi*u*q;h=r-w*(.28+.47*sin(u*pi));
    g.lineTo(cos(z)*h,sin(z)*h);
  }
  g.closePath();g.fillStyle=c;g.fill();
}
function circle(g,q,part,small){
  var s;
  for(s=-1;s<=1;s+=2){
    var base=.72+(s>0?0:pi);
    place(g,-s*part*9,s*part*11,0,1);
    arc(g,base,q,29,6.2,paper);arc(g,base,q,29,4.6,ink);
    if(!small){
      arc(g,base+.22,q*.86,32,.74,wash);
      arc(g,base+.31,q*.61,26.5,.58,paper);
      if(q>.9)for(var i=0;i<4;i++)oval(g,s*(17+3*i),s*(21-i*2),1,.76,ink);
    }
    g.restore();
  }
}
function swords(g,v,a,t,d){
  var still=v.calmN,small=M.compact(v);
  var first=a.cuts[0],second=a.cuts[1],target=second||first;
  var x=target?target.x:a.tx,y=target?target.y:a.ty;
  if(a.big){
    var z=still?1:out(t/a.last),part=a.fin?(still?1:out(d/.41)):0;
    place(g,x,y,0,1);g.scale(a.s,1);
    circle(g,z,part,small);g.restore();
  }
  for(var i=0;i<2;i++){
    var m=a.cuts[i],s=(i?-1:1)*a.s;
    var ready=i?Math.max(0,t-a.first)/(a.last-a.first):t/a.first;
    var u=m?1:still?0:ramp(ready),since=m?v.gclk-m.at:0;
    var bx=m?m.x:x,by=m?m.y:y,fade=m?ramp((since-(i?.21:.32))/.29):0;
    if(fade===1)continue;
    g.save();g.globalAlpha*=1-fade;
    g.translate(bx,by);g.scale(s,1);
    if(m&&m.hit){
      g.save();g.rotate(-.74);
      trace(g,i,still?1:.75+.25*out(since/.07),small);g.restore();
    }
    // 칼은 손잡이를 축으로 돈다. 휘두른 뒤의 잔상은 적이 옮겨도 제자리에 둔다.
    var angle=-.74-1.26*(1-u)+(still?0:.41*out(since/.18)),l=i?29:41;
    g.translate(-l*.68,l*.68);
    g.rotate(angle);g.translate(l,-1);
    blade(g,i,small,m?1-out(since/.25):0);g.restore();
  }
}
D.skfx.kind('void_draw',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.27)/.5);
    swords(g,v,a,t,d);
  }finally{g.restore();}
}});
function guarding(v,a){
  var w=v.vu[a.id];
  return a.counter&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.buffs.ctr===a.counter&&a.counter.t>0;
}
function ready(g,v,a,k,size){
  var w=v.vu[a.id];
  place(g,w.x*16+8,w.y*16+19,0,size);
  for(var i=0;i<2;i++){
    place(g,0,0,0,1);g.scale(i?-1:1,1);
    g.rotate(-.72-.43*(1-k));g.translate(i?17:20,-1.5);
    blade(g,i,true,0);g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,2.8,2.8,gold);g.restore();
}
D.skfx.kind('void_stamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var d=v.gclk-a.mark,still=v.calmN,small=M.compact(v);
  g.save();
  try{
    for(var i=0;i<a.cuts.length;i++){
      var m=a.cuts[i],age=v.gclk-m.at;
      if(!m.hit||age>.19)continue;
      var u=still?.1:out(age/.19);
      place(g,m.x,m.y,(i?1:-1)*a.s*.74,1-u*.78);
      stroke(g,-11,0,11,0,-1,4,i?red:ice,white);
      if(!small)flash(g,0,0,5);g.restore();
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.53)/.39);
    if(a.seal){
      var w=v.vu[a.seal.id];
      if(w&&!w.u.dead&&!w.gone&&!w.u.veil&&w.u.st.mark===a.seal.b&&a.seal.b.t>0){
        place(g,w.x*16+8,w.y*16+17,-.12,still?.8:.72+.43*(1-out(d/.24)));
        poly(g,ink,[-6,-6,6,-6,6,6,-6,6]);poly(g,red,[-5,-5,5,-5,5,5,-5,5]);
        stroke(g,-4,4,4,-4,-2,3,paper,white);
        stroke(g,4,4,-4,-4,1,2.6,paper,white);g.restore();
      }
    }
    if(guarding(v,a)&&(small||!a.scene))ready(g,v,a,1,.38);
  }finally{g.restore();}
}});
// 칼을 거두는 동안만 맞물려 둔다. 나중의 진짜 반격은 전투에서 별도로 처리한다.
M.solo.musashi={floor:0,delay:.12,span:.92,
  scene:function(g,p){
    var a=p.voidBlade;if(!a||a.cut||p.landed)return;
    stroke(g,a.x-7,a.y+9,a.x+8,a.y+9,2,3,ink,paper);
  },
  draw:function(g,p,t,v){
    var a=p.voidBlade;
    if(!a||a.cut||!a.fin||M.compact(v)||!guarding(v,a))return;
    var q=out(t/.42),w=v.vu[a.id];
    place(g,w.x*16+8,w.y*16+19,0,.85);g.scale(1,.46);
    arc(g,pi,1,20,4,ink);arc(g,pi,1,20,1,paper);
    arc(g,0,1,20,3,ink);arc(g,0,1,20,.8,gold);g.restore();
    ready(g,v,a,q,.5+.13*q);
  }
};
D.stellar.designs.w_musashi_x.draw=function(g,p,f,x,y){
  for(var i=-1;i<=1;i+=2){
    var u=out(f);
    stroke(g,x+i*(18+u*9),y+15,x+i*(20+u*11),y-14,i*8,2.7,wash,paper);
  }
};
})(DS);
