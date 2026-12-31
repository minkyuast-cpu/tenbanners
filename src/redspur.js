// 여포. 돌파할 길은 긴 창으로, 제자리에서 포위할 때는 안으로 닫히는 초승달 날로 그린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out,sat=B.sat;
var pi=Math.PI,sin=Math.sin;
var ink='#19122a',wine='#790d36',red='#f01a39',flame='#ff6b27',gold='#ffbd36',ivory='#fffbc6';
var iron='#373263',silver='#aedcfa',white='#f6ffff';
function read(c,events,i){
  var a=c.spur,ids=events[i].ids||[],seen=Object.create(null);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id===a.id){
      if(e.t==='ride'&&e.kind==='net')a.net=true;
      if(e.t==='leap'&&e.dash)a.land=[e.x*16+8,e.y*16+8];
      // 가장 센 적이 먼저 쓰러지거나 두 번째 공격을 피한 경우, 금빛 칼자국을 더하지 않는다.
      if(e.t==='wiMore'&&e.k==='top'&&seen[e.tid]&&seen[e.tid].n>1)a.top=seen[e.tid];
    }
    if((e.t!=='gauge'&&e.t!=='hit')||e.by!==a.id||ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    var h=seen[e.id];
    if(!h){
      h=seen[e.id]={id:e.id,x:w.x*16+8,y:w.y*16+8,n:0,loss:0};
      a.targets.push(h);
    }
    if(e.t==='hit'&&e.v>0&&e.type!=='reflect'){if(!a.hits)a.first=h;h.n++;a.hits++;}
    if(e.t==='gauge'&&e.v<0)h.loss=-e.v;
  }
  if(a.hits){
    c.sfx('fireRoar').boom(a.big?'sword':'slash').shake(a.big?.35:.24).stop(a.big?.07:.05);
    if(a.top&&!c.calm)c.at(a.big?.62:.4,function(){
      if(!a.cut)c.boom(a.big?'slam':'whirl').shake(a.big?.38:.2);
    });
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('lubu',big),{tier:big?5:4,guest:'lubu',own:1,
    motion:big?'양날 창을 돌려 포위하기':'붉은 술이 달린 창 내지르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.92:.52).castPose(big?gold:red).sfx('charge');
      var o=c.e.from||[c.ux,c.uy],q=c.V.sim.sq||[],plan;
      for(var i=0;i<q.length;i++)if(q[i].id===c.qid)plan=q[i].ride;
      var ring=!!(plan&&plan.kind==='net'),tiles=c.tiles;
      var first=tiles[0]||o,last=ring?first:tiles[tiles.length-1]||o;
      var a=M.bindCast(c,'spur',read,{big:big,wind:c.e.dur,ring:ring,net:false,hits:0,targets:[],
        x:o[0]*16+8,y:o[1]*16+8,
        r:Math.atan2(first[1]-o[1],first[0]-o[0]),len:Math.hypot(last[0]-o[0],last[1]-o[1])*16});
      if(c.on||tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('spurTrack',{a:a,dur:a.wind+1.04});
        c.fx('spurEdge',{a:a,dur:a.wind+(big?1.32:.96)});
      }
    },
    beat:function(c){c.spur.mark=c.V.gclk;},
    cancel:M.cancelCast
  });
});
// 초승달 안쪽이 비어 있어 창날이 한쪽인지 양쪽인지 작은 화면에서도 알아볼 수 있다.
function crescent(g,big){
  poly(g,ink,[-26,-2,-29,-10,-13,-10,-10,-2,-13,-2,-16,-7,-24,-7,-23,-2]);
  poly(g,gold,[-25,-2,-27,-9,-24,-8,-24,-2,-14,-2,-16,-9,-13,-9,-12,-2]);
  g.beginPath();g.moveTo(-36,-5);g.quadraticCurveTo(-21,-27,-5,-5);
  g.quadraticCurveTo(-21,-12,-36,-5);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-33,-7);g.quadraticCurveTo(-21,-23,-8,-7);
  g.quadraticCurveTo(-21,-13,-33,-7);g.fillStyle=big?gold:silver;g.fill();
  stroke(g,-32,-8,-10,-8,-10,3,big?flame:iron,big?ivory:white);
}
// 창끝을 원점으로 두고 창이 멎은 뒤에도 매듭에 붙인 술 두 가닥이 휘날리게 한다.
function halberd(g,big,f,small){
  poly(g,ink,[-64,-2,-12,-2,-12,2,-64,2,-69,0]);
  g.fillStyle=wine;g.fillRect(-63,-1,44,2);g.fillStyle=gold;g.fillRect(-62,-1,45,.9);
  for(var i=0;i<3;i++)g.fillRect(-58+i*9,-2,2,4);
  crescent(g,big);
  if(big){g.scale(1,-1);crescent(g,big);g.scale(1,-1);}
  poly(g,ink,[1,0,-14,-6,-22,0,-14,6]);
  poly(g,white,[-1,0,-14,-4,-20,0,-14,4]);poly(g,iron,[-1,0,-20,0,-14,4]);
  poly(g,big?gold:silver,[-4,0,-14,-3,-16,0,-14,2]);
  for(var j=0;j<2;j++){
    var y=(j?1:-1)*(8+f*6);
    stroke(g,-31,0,-66+j*9,y,-y*1.6,7,wine,red);
    if(!small)stroke(g,-31,0,-63+j*12,y,-y*1.42,2,red,gold);
  }
  oval(g,-30,0,5,5,ink);oval(g,-30,0,4,4,gold);oval(g,-30,0,2.6,2.6,red);
  if(!small)oval(g,-31,-1,1.3,1.3,ivory);
}
// 적토마의 불그림자. 포위 때는 앞발을 들고, 길이 막히면 출발한 자리에서만 몸을 세운다.
function steed(g,a,t,small,calm){
  var go=calm?.72:out(t/.34),x=a.x,y=a.y,r=a.r;
  if(a.land){
    x+=(a.land[0]-x)*go;y+=(a.land[1]-y)*go;
  }else if(a.net){
    x+=Math.cos(r)*a.len*go;y+=sin(r)*a.len*go;
  }
  var b=calm?0:sin(t*26),lift=a.land?0:go;
  place(g,x,y+3-4*lift-2*b,0,a.big?1.34:1.13);
  if(Math.cos(r)<-.01)g.scale(-1,1);
  g.rotate(.46*sin(r)-.27*lift);
  g.globalAlpha*=ramp(t/.08)*(1-ramp((t-.29)/.21));
  // 갈기와 꼬리에만 속도선을 잇고, 몸통은 짙게 남겨 잔디 위에서도 네 다리가 갈리게 한다.
  poly(g,red,[-13,-16,-42,-21,-37,-16,-71,-17-5*b,-46,-10,-63,2,-20,-6]);
  stroke(g,-17,-12,-65,-16+7*b,-5*b,10,flame,ivory);
  for(var i=0;i<5;i++){
    var h=-31+i*4;
    stroke(g,22-i*2,h+4,-9-i*7,h-6+4*sin(i+b),-3,12,i%2?gold:flame,i%2?ivory:gold);
  }
  var u=3*b,w=3*b-1.5*lift;
  poly(g,'#310918',[19,-29,22,-37,25,-31,30,-28,39,-19,38,-14,34,-13,28,-17,24,-16,21,-6,
    37,-10+w,44,-4+w,40,-1+w,36,-6+w,21,1,28,7+w,37,10+w,37,14+w,31,14+w,24,11+w,13,4,
    2,3,-8,0,-14,6,-24,9,-32,17+u,-37,15+u,-27,5,-22,1,-33,3,-42,8-u,-44,4-u,-32,-3,
    -25,-6,-23,-13,-17,-17,-6,-14,6,-15,12,-21,16,-28]);
  g.lineJoin='round';g.strokeStyle=flame;g.lineWidth=2;g.stroke();
  poly(g,ivory,[25,-25,32,-21,27,-21]);
  if(!small){
    poly(g,'#ae1424',[17,-25,10,-9,13,-4,20,-17,18,-7,13,0,-5,-8,4,-7]);
    poly(g,wine,[-22,-8,-16,-15,3,-11,-12,-11,-23,-2]);
    stroke(g,34,-21,10,-12,-9,2.8,red,gold);
    stroke(g,-17,-14,-75,8-5*b,10,6,red,gold);
    stroke(g,12,-23,-56,-29+4*b,-5,5,flame,ivory);
  }
  g.restore();
}
// 두 번째로 맞은 장수에게만 방천화극의 두 날이 내리꽂힌다.
function plunge(g,h,t,small){
  var q=sat((t-.41)/.21),k=out((t-.62)/.45);
  place(g,h.x,h.y+8,0,1);g.globalAlpha*=1-ramp((t-.8)/.37);
  if(k>0){
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(19+36*k),-6,-28*(1-k),18*(1-k),red,gold);
      if(!small)stroke(g,0,0,37*s*k,-36+17*k,-14*s,8*(1-k),flame,ivory);
    }
    B.spark(g,0,-2,21*(1-k),ivory,1);
  }
  place(g,0,86*(q*q-1),pi/2,1.31);
  stroke(g,-76,0,4,0,0,29,flame,gold);
  halberd(g,true,1-2*k,small);g.restore();g.restore();
}
X.kind('spurEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.mark==null?-1:v.gclk-a.mark,small=M.compact(v),calm=v.calmN;
  var u=t<0?calm?.55:sat((v.gclk-a.at)/a.wind):1,d=calm?.12:t;
  var k=out(d/.45),close=ramp((u-.52)/.48),wave=calm?.4:sin(8*u+k*3);
  if(t<(a.hits?.16:.48)){
    place(g,a.x,a.y,a.r,1);
    g.globalAlpha*=1-ramp(a.hits?t/.16:(t-.12)/.36);
    if(a.big&&a.ring){
      // 포위할 때 네 자루가 진로를 따라 돌다 한꺼번에 모인다.
      g.translate(a.len,0);g.rotate((1-close)*(.84-u*2.3)+k*.72);
      for(var i=0;i<4;i++){
        g.rotate(pi/2);
        place(g,18*(1-close)+2+15*k,0,pi,.49+.1*close);
        halberd(g,true,wave,small);g.restore();
      }
    }else{
      var x=(a.big?close:ramp(u))*a.len+10+11*k;
      if(a.big)stroke(g,0,-6,x,0,29*(1-k),12,wine,gold);
      place(g,x,-11*(1-u),a.big?pi*2*ramp(u)-k*.66:(u-1)*.52+.22*k,a.big?1.02:.82);
      halberd(g,a.big,wave,small);g.restore();
    }
    g.restore();
  }
  if(t<0||!a.hits)return;
  if(t<.5)steed(g,a,t,small,calm);
  if(a.top&&!calm){
    if(a.big&&t>.41)plunge(g,a.top,t,small);
    if(!a.big&&t>.34&&t<.85){
      // 기본은 한쪽 창날로 말머리 쪽부터 크게 휘어 벤다.
      var arc=ramp((t-.34)/.37);
      place(g,a.top.x,a.top.y,0,1);
      if(Math.cos(a.r)<-.01)g.scale(-1,1);
      g.scale(1,.83);g.rotate(arc*4.7-3);
      g.globalAlpha*=ramp((t-.34)/.09)*(1-ramp((t-.62)/.23));
      g.beginPath();g.arc(0,0,42,-2.6,0);g.lineTo(20,0);
      g.quadraticCurveTo(35,-46,-36,-22);
      g.fillStyle=wine;g.fill();g.strokeStyle=flame;g.lineWidth=2;g.stroke();
      stroke(g,0,-40,39,0,-22,7,flame,ivory);
      place(g,46,0,0,.82);halberd(g,false,arc,small);g.restore();g.restore();
    }
  }
  if(t>=.18)return;
  g.save();g.globalAlpha*=1-ramp((t-.06)/.12);
  for(var j=0;j<a.targets.length;j++){
    var h=a.targets[j];if(!h.n)continue;
    place(g,h.x,h.y,a.r-.84,1);
    stroke(g,-10-3*k,0,10+3*k,0,2,4,red,white);
    if(h===a.top){
      g.rotate(pi*.5);
      stroke(g,-23,0,24,0,-6,9,wine,gold);
      stroke(g,-21,0,24,0,-6,4,gold,ivory);
      if(!small)B.spark(g,2+16*k,-2,7*(1-k),ivory,1);
    }
    g.restore();
  }
  g.restore();
}});
// 포위와 돌파의 자국은 따로 그린다. 길이 막히면 말굽 자국도 실제 도착 칸에서 끊긴다.
X.kind('spurTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.mark==null)return;
  var t=v.gclk-a.mark,d=v.calmN?.24:t,k=out(d/.39);
  place(g,a.x,a.y+5,a.r,1);g.globalAlpha*=1-ramp((t-.48)/.43);
  if(a.net){
    if(!v.calmN)g.globalAlpha*=1-.86*ramp(t/.15)*(1-ramp((t-.29)/.15));
    g.translate(a.len,0);
    for(var j=0;j<4;j++){
      g.rotate(pi/2);
      var r=32-9*k;
      stroke(g,r,-r,r,r,-11,9,wine,red);
      stroke(g,r,-r,r,r,-11,3,flame,ivory);
    }
  }else if(a.land){
    var len=Math.hypot(a.land[0]-a.x,a.land[1]-a.y);
    for(var s=-1;s<=1;s+=2)stroke(g,0,5*s,len,5*s,8*s*k,9,wine,flame);
    for(var i=0;i<len/11;i++){
      var x=len-i*11,y=i%2?-4:4;
      place(g,x,y,0,1);
      poly(g,ink,[-4,-3,1,-4,4,-2,4,2,1,4,-4,3,2,1,2,-1]);
      stroke(g,-4,-2,3,-1,-3,2,red,gold);g.restore();
    }
  }
  g.restore();
  for(var n=0;n<a.targets.length;n++){
    var h=a.targets[n];if(!h.loss)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+12+4*k,0,1);
    g.globalAlpha*=1-ramp((t-.4)/.46);
    var l=2+h.loss*.14;
    poly(g,wine,[-l,-3,0,0,l,-3,l,0,0,4,-l,0]);poly(g,gold,[-l,-3,0,0,l,-3,0,2]);
    g.restore();
  }
}});
M.solo.lubu={floor:1,delay:.35,span:.73,
  scene:function(g,p){
    var a=p.spur;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.r,1);
    if(a.ring){
      g.translate(a.len,0);g.rotate(p.h*.9);
      for(var i=0;i<4;i++){
        g.rotate(pi/2);
        var r=37-10*p.h;
        stroke(g,r,-17,r,17,-14,5,red,gold);
      }
    }else{
      for(var s=-1;s<=1;s+=2)stroke(g,0,s*5,a.len,s*4,s*(14-8*p.h),4,red,gold);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.spur;if(!a||a.cut||!a.hits)return;
    var h=a.top||a.first,k=out(t),d=13+19*k;
    place(g,h.x,h.y+3,a.r,1);g.rotate(t*1.7);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      place(g,d,0,pi*.5,1-.28*k);
      poly(g,ink,[19,-8,11,3,-7,6,-20,-4,-3,1,8,-2]);
      poly(g,red,[16,-5,10,2,-7,5,-16,-2,-4,2,8,0]);
      stroke(g,19,-8,-19,-4,-18,4,gold,ivory);
      g.restore();
    }
    g.restore();
  }
};
})(DS);
