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
  if(a.fin){
    c.boom(a.big?'quakeHit':'sword').shake(a.big?.41:.26).stop(a.big?.08:.058);
    if(!c.calm)c.light(w.x,w.y,a.big?43:34,sun,.69,.28);
  }else if(a.big&&a.taps.length===8)c.sfx('charge');
  else if(!a.big||a.taps.length%3===1)c.sfx(a.big?'slash':'guard');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('alexander',big),{guest:'alexander',tier:big?5:4,own:1,
    motion:big?'긴 창 여덟 번 뒤 금빛 창으로 뚫기':'세 번 조인 매듭을 한 칼에 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.32).castPose(big?lilac:gold).sfx('leap');
      var v=c.V,from=c.e.from||[c.ux,c.uy],dur=c.e.dur+1;
      var a=M.bindCast(c,'knot',read,{tid:target(c),mark:v.gclk,
        x:c.cx*16+8,y:c.cy*16+8,r:Math.atan2(c.cy-from[1],c.cx-from[0]),
        big:big,end:c.e.dur,taps:[],fin:false,weak:0,loss:0});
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
  g.beginPath();g.moveTo(26,0);g.bezierCurveTo(26,-22,-13,-6,-13,9);
  g.bezierCurveTo(-13,19,-9,26,0,26);
  function twist(c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke();}
  twist(ink,7.5);twist(lit?gold:copper,5.8);twist(lit?sun:gold,3.5);twist(lit?white:sun,1.2);
  if(!small){
    g.setLineDash([1,4.3]);twist(lit?copper:wine,5);g.setLineDash([]);
  }
}
function knot(g,n,open,split,small){
  // 같은 매듭을 칼날 위아래로 잘라 벌린다. 베고 나서도 양쪽에 반 고리씩 남는다.
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,-.58,1);
    if(split){
      g.translate(s*7*split,s*21*split);g.rotate(s*split*.43);
      g.beginPath();g.rect(-72,s<0?-72:0,144,72);g.clip();
    }
    for(var j=0;j<4;j++){
      place(g,0,0,j*pi/2+.44,open);
      cord(g,j<n,small);g.restore();
    }
    g.restore();if(!split)break;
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
// 부케팔로스와 기수는 예전 매듭 연출의 그림을 쓴다.
function horse(g, C, k) {      // 달리는 말의 옆모습 (+x). C = [몸, 갈기]. k = 다리의 흔들림(-1~1)
  function leg(x, y, r, a) { place(g,x,y,r,1);poly(g,C[0],a);g.restore(); } leg(14, -8, k * 0.5, [-3, -3, 14, 5, 25, 11, 30, 18, 23, 16, 11, 10, -3, 5]); leg(-18, -9, -k * 0.5, [-4, -3, -14, 11, -26, 17, -30, 22, -22, 22, -9, 15, 6, 5]); leg(10, -7, -k * 0.6, [-4, -2, 9, 8, 3, 19, -2, 19, 3, 9, -5, 4]); leg(-12, -7, k * 0.6, [-4, -2, 4, 11, -5, 19, 1, 21, 10, 11, 6, 1]);
  poly(g,C[0], [-27, -11, -19, -18, -4, -15, 10, -17, 17, -24, 22, -34, 26, -40, 28, -35, 37, -29, 41, -24, 37, -20, 29, -22, 25, -14, 22, -6, 12, -3, -6, -4, -16, -2, -25, -3]); poly(g,C[1], [22, -36, 13, -35, 4, -26, 8, -25, 0, -18, 12, -18, 20, -26]); poly(g,C[1], [-25, -14, -38, -20, -50, -11, -41, -12, -46, -3, -26, -7]);
}
function rider(g, C) { poly(g, C[0], [-7, -13, -10, -26, -5, -36, 5, -36, 9, -27, 8, -13]); oval(g,1,-41,5,5,C[1]); }
// 여덟 번째 창을 거두며 앞발을 든다. 실제로 맞을 때만 창끝이 적을 지나간다.
// 위아래를 겨눠도 말은 똑바로 서고, 찌른 자국만 실제 공격 방향을 따른다.
function charge(g,a,z,t,d,land,still,small){
  var left=a.end-t,show=still||land?1:.25+.75*out(d/.18);
  var rush=still?.8:land?1:.81*ramp(1-left/.22),thru=land&&!still?out(d/.37):0;
  var wave=still?0:sin(t*20)*(.4+.6*rush);
  var x=-43+15*rush+16*thru,y=8-6*sin(rush*pi),side=cos(z[2])<-.01?-1:1;
  place(g,z[0],z[1],0,1);g.scale(side,1);g.globalAlpha*=show*(land?1-ramp((d-.07)/.33):1);
  if(land&&!still){
    for(var h=-1;h<=1;h+=2){
      stroke(g,-52,11,42*thru,12+h*13*thru,h*7,7*(1-thru),copper,sun);
    }
  }
  place(g,x,y,-.53*(1-rush),small?.93:1.07);
  if(!small){
    place(g,0,-1,0,1.05);horse(g,[gold,gold],wave);rider(g,[gold,gold]);g.restore();
  }
  horse(g,[ink,'#493558'],wave);
  poly(g,violet,[-5,-34,-30,-30+wave*3,-36,-14,-22,-18,-10,-12,4,-20]);
  rider(g,[gold,'#d8a070']);poly(g,gold,[-5,-43,-2,-48,5,-47,7,-42]);
  poly(g,white,[-2,-47,-9,-54,1,-54,7,-48]);
  if(!small){
    stroke(g,-5,-33,-34,-19+wave*3,-8,6,violet,lilac);
    stroke(g,37,-22,3,-23,-10,2,copper,gold);
    poly(g,gold,[27,-33,32,-32,28,-22,24,-21]);oval(g,33,-28,1.4,1.1,sun);
  }
  g.translate(0,-23);g.rotate(.02+.48*rush);
  lance(g,36+24*rush,0,1.34,true,wave);
  g.restore();g.restore();
}
// 긴 창을 쐐기꼴로 모으고, 앞줄이 찌르는 동안 양옆의 창은 한 걸음씩 물러선다.
function pikes(g,n,t,d,still,small){
  var k=small?2:3,ready=still?1:out(t/.16),wave=still?0:sin(t*17);
  for(var j=-k;j<=k;j++){
    if(!j)continue;
    var h=j*8,x=-9-6*Math.abs(j)-19*(1-ready)+(still||!n?0:6*sin(j*2+n*1.7)*(1-ramp(d/.14)));
    box(g,x-79,h-1.9,71,3.8,ink);box(g,x-79,h-.96,71,1.92,gold);
    box(g,x-15,h-2.4,5,4.8,violet);
    poly(g,blue,[x,h,x-12,h-3.8,x-15,h,x-12,h+3.8]);
    poly(g,white,[x,h,x-12,h-3.8,x-14,h,x-12,h+1]);
  }
  lance(g,-8-12*(1-ready),0,1.02,false,wave);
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
  if(a.big&&n>=8)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.15)/.39);
    g.translate(z[0],z[1]);
    if(!a.big){
      var split=!land?0:still?.47:out(d/.43);
      knot(g,n,still?1.02:1.24-.085*Math.min(n,3)+.24*(1-out(t/.24)),split,small);
    }else{
      g.rotate(z[2]);pikes(g,n,t,d,still,small);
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
    // 창 대열은 유닛 뒤에 두고, 뛰어나오는 기수만 앞으로 보낸다.
    if(a.big&&n>=8&&(!a.fin||d<.4&&a.taps[n-1].hit)){
      var z=aim(a,v);if(z)charge(g,a,z,v.gclk-a.at,d,a.fin,still,small);
    }
    for(var i=Math.max(0,n-(small?1:2));i<n;i++){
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
        var length=(a.big?72:58)*(.74+.26*q),w=(a.big?19:15)*(1-.74*q);
        g.save();g.globalAlpha*=.44;
        stroke(g,-length,0,length,0,0,w*1.8,a.big?violet:wine,gold);
        g.restore();
        stroke(g,-length,0,length,0,0,w,gold,sun);
        stroke(g,-length*.82,0,length,0,0,w*.51,white,white);
        if(!small)poly(g,white,[-13,0,-2,-2,0,-w*1.6,2,-2,13,0,2,2,0,w*1.6,-2,2]);
      }
      if(!still){
        for(var j=0;j<(small?3:7);j++){
          var r=j*2.4+i*1.45,h=(last?24:8)*(1+j%2*.33)*q;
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
