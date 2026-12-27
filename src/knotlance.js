// 고르디우스 매듭과 세계의 끝까지. 창끝은 전투에서 맞은 자리를 읽고, 갈라진 방패는 실제로 깎인 방어만큼 벌어진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1a102a',wine='#68173d',red='#ef3647',copper='#be5b20',gold='#ffbb30',sun='#fff4aa';
var violet='#59319c',lilac='#ce9eff',blue='#366593',ice='#90eaff',white='#fffdf3';
function target(c){
  var q=c.V.sim.sq||[];
  for(var j=0;j<q.length;j++)if(q[j].id===c.qid&&q[j].tgt)return q[j].tgt.id;
}
function tap(c,last){
  var a=c.knot;
  a.tid=c.ids&&c.ids[0];a.mark=c.V.gclk;a.fin=last;
  a.taps.push({id:a.tid,at:a.mark,hit:false});
}
function read(c,events,i){
  var a=c.knot,b=a.taps[a.taps.length-1],w=c.V.vu[b.id];
  if(!w||w.u.veil)return;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      b.hit=true;b.x=w.x*16+8;b.y=w.y*16+8;
      b.r=c.v?Math.atan2(w.y-c.v.y,w.x-c.v.x):a.r;
    }
    if(e.t==='buff'&&e.s==='def'&&e.p<0){a.def=w.u.buffs.def;a.weak=-e.p;}
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss=-e.v;
  }
  if(!b.hit)return;
  if(a.fin)c.boom(a.big?'quakeHit':'sword').shake(a.big?.34:.18).stop(a.big?.062:.04);
  else if(!a.big||a.taps.length%3===1)c.sfx(a.big?'slash':'guard');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('alexander',big),{guest:'alexander',tier:big?5:4,own:1,
    motion:big?'긴 창 여덟 번 뒤 금빛 창으로 뚫기':'세 번 조인 매듭을 한 칼에 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.36).castPose(big?lilac:gold).sfx('leap');
      var v=c.V,from=c.e.from||[c.ux,c.uy],dur=c.e.dur+1;
      var a=M.bindCast(c,'knot',read,{tid:target(c),mark:v.gclk,
        x:c.cx*16+8,y:c.cy*16+8,r:Math.atan2(c.cy-from[1],c.cx-from[0]),
        big:big,taps:[],fin:false,weak:0,loss:0});
      c.fx('knotCharge',{x:c.cx,y:c.cy,a:a,dur:dur});
      c.fx('knotEdge',{x:c.cx,y:c.cy,a:a,dur:dur});
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 네 고리의 꼬임이 번갈아 위로 온다. 칼이 닿으면 잘린 두 가닥이 서로 다른 쪽으로 풀린다.
function cord(g,lit,small){
  g.beginPath();g.moveTo(-7,-6);g.bezierCurveTo(-24,-15,-8,-30,1,-17);
  g.bezierCurveTo(7,-9,13,-5,18,-12);
  function twist(c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke();}
  twist(ink,5.8);twist(lit?gold:copper,4);twist(lit?sun:gold,1.7);
  if(!small){
    g.setLineDash([.8,3.1]);twist(lit?copper:wine,4);g.setLineDash([]);
  }
}
function knot(g,n,open,split,small){
  for(var j=0;j<4;j++){
    var s=j===0||j===3?-1:1;
    place(g,s*split*8,s*split*19,j*pi/2+.36+s*split*.55,open*(1-.56*split));
    cord(g,j<n,small);g.restore();
  }
}
function lance(g,tip,ang,k,grand,wave){
  place(g,tip,0,ang,k);
  box(g,-58,-1.8,46,3.6,ink);box(g,-57,-.93,45,1.86,grand?gold:blue);
  box(g,-57,-1,45,.72,grand?sun:ice);
  // 갈래진 깃은 멈췄다가 창을 거둘 때 한발 늦게 따라온다.
  var h=-7-wave*4;
  poly(g,ink,[-15,-2,-26,h,-37,h+1,-32,h+5,-40,h+8,-27,h+8,-15,2]);
  poly(g,grand?red:violet,[-16,-1,-26,h+1,-35,h+2,-30,h+5,-37,h+7,-27,h+7,-16,1]);
  stroke(g,-16,0,-35,h+2,3,1.8,grand?gold:lilac,white);
  box(g,-17,-3,5,6,ink);box(g,-16,-2.5,3,5,gold);
  poly(g,ink,[0,0,-12,-5,-16,0,-12,5]);
  poly(g,grand?gold:ice,[-1,0,-12,-4,-14,0,-12,4]);
  poly(g,white,[-1,0,-12,-4,-14,0]);poly(g,grand?copper:blue,[-3,0,-11,3,-9,0]);
  if(grand){
    for(var s=-1;s<=1;s+=2){
      poly(g,gold,[-15,0,-25,s*8,-21,s*2,-26,0]);
      poly(g,sun,[-16,0,-24,s*6,-21,s*2]);
    }
    oval(g,-15,0,2.5,2.5,wine);oval(g,-15,0,1.6,1.6,sun);
  }
  g.restore();
}
function aim(a,v){
  var w=v.vu[a.tid],b=a.taps[a.taps.length-1];
  if(a.fin&&b.hit)return [b.x,b.y,b.r];
  if(!w)return [a.x,a.y,a.r];
  if(w.u.dead||w.u.veil)return;
  var u=v.vu[a.id];
  return [w.x*16+8,w.y*16+8,u?Math.atan2(w.y-u.y,w.x-u.x):a.r];
}
X.kind('knotCharge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var z=aim(a,v);if(!z)return;
  var n=a.taps.length,d=v.gclk-a.mark,t=v.gclk-a.at,still=v.calmN,small=M.compact(v);
  var b=a.taps[n-1],land=a.fin&&b.hit;
  place(g,z[0],z[1],a.big?z[2]:0,1);
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.15)/.39);
    if(!a.big){
      var split=!land||still?0:out(d/.43);
      knot(g,n,still?.87:(1-.06*n)*(1+.33*(1-out(t/.24))),split,small);
      return;
    }
    // 세 번, 두 번, 세 번 찌른 뒤에만 마지막 창을 당긴다.
    var load=n>=8,ready=still?1:out(t/.13);
    if(!load){
      for(var j=-1;j<=1;j++){
        lance(g,-8-5*Math.abs(j)-10*(1-ready),j*.38,.81,false,still?0:sin(t*17+j));
      }
    }else{
      var pull=still?1:ramp(d/.32);
      var x=land?12-(still?0:42*ramp((d-.1)/.36)):-9-17*pull;
      for(var s=-1;s<=1;s+=2)
        stroke(g,x-48,s*12,x+6,s*3,s*12,4,violet,land?sun:lilac);
      lance(g,x,0,1.14,true,still?0:sin(t*17));
    }
  }finally{g.restore();}
}});
function shield(g,a,v,d){
  var w=v.vu[a.tid];
  if(!w||w.u.dead||w.u.veil)return;
  var q=v.calmN?1:out(d/.23),split=q*a.weak*.11;
  place(g,w.x*16+8,w.y*16+15,0,.58+.13*q);
  if(a.def&&w.u.buffs.def===a.def&&a.def.t>0){
    for(var s=-1;s<=1;s+=2){
      place(g,s*split,0,s*.17*q,1);g.scale(s,1);
      poly(g,ink,[0,-6,8,-4,7,3,0,8,2,1,0,0]);
      poly(g,red,[1,-5,7,-3,6,2,2,5,4,0,1,-1]);
      poly(g,sun,[1,-5,7,-3,6,-1,2,-3]);
      g.restore();
    }
  }
  if(a.loss){
    var len=a.loss*.33;
    box(g,-len/2,8,len,2.6,ink);box(g,-len/2,8,len*(v.calmN?1:1-ramp(d/.67)),1.7,ice);
  }
  g.restore();
}
X.kind('knotEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(a.cut||!n)return;
  var d=v.gclk-a.mark,small=M.compact(v),still=v.calmN;
  g.save();
  try{
    for(var i=Math.max(0,n-(small?1:3));i<n;i++){
      var b=a.taps[i],last=a.fin&&i===n-1,t=v.gclk-b.at,life=last?.38:.17;
      if(!b.hit||t>=life)continue;
      var q=still?.28:out(t/life);
      place(g,b.x,b.y,a.big?b.r:-.58,1);
      g.globalAlpha*=1-ramp(t/life);
      if(!last&&a.big){
        var dir=[-.38,0,.38,.24,-.24,.38,0,-.38][i];
        g.rotate(dir);lance(g,8-18*q,0,.85,false,q);
      }
      if(last){
        var length=a.big?31:34;
        stroke(g,-length,0,length,0,0,7,a.big?violet:wine,white);
        stroke(g,-16,0,length,0,0,3,gold,sun);
      }
      if(!still){
        for(var j=0;j<(small?3:7);j++){
          var r=j*2.4+i*1.45,h=(last?18:8)*(1+j%2*.33)*q;
          stroke(g,cos(r)*h*.5,sin(r)*h*.5,cos(r)*(h+6),sin(r)*(h+6),1,3,a.big?ice:gold,white);
        }
      }
      g.restore();
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.58)/.38);
    shield(g,a,v,d);
  }finally{g.restore();}
}});
// 깃 끝이 두 갈래로 풀려 마지막 창이 지나간 자리에 내려앉는다.
M.solo.alexander={floor:1,delay:.19,span:.85,
  scene:function(g,p){
    if(p.landed||p.beat>=0)return;
    stroke(g,p.x-6,p.y+7,p.x+6,p.y+7,5,3,wine,p.aw?lilac:gold);
  },
  draw:function(g,p,t){
    var a=p.knot;if(!a||!a.fin||a.cut)return;
    var b=a.taps[a.taps.length-1];if(!b.hit)return;
    place(g,b.x,b.y,b.r,1);
    for(var s=-1;s<=1;s+=2){
      var h=s*18*sin(t*pi),x=-28+31*t;
      stroke(g,x-16,h*.48,x+8,h,s*12,7*(1-t),violet,lilac);
      stroke(g,x-5,h*.75,x+11,h,s*3,3,gold,sun);
    }
    g.restore();
  }
};
})(DS);
