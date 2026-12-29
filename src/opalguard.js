// 두 손이 번갈아 벤 자리에 칼금을 남긴다. 각성은 꽃이 진 뒤 네 겹의 판을 팔에 감는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#1d1430',violet='#684284',amethyst='#c65cff',rose='#ff9be8',blush='#ffddf6',
    shell='#dfd8fc',silver='#a596bd',white='#fffdf4',red='#c02161',wine='#741b49';
function read(c,events,i){
  var v=c.V,a=c.opal,e=events[i],ids=e.ids||[],x=e.from[0],y=e.from[1];
  var b=a.tap={at:v.gclk,j:e.i,side:a.n++%2?-1:1,x:x*16+8,y:y*16+8,hits:[]};
  // 앞 타격의 정지로 그림 시계가 늦어져도 실제로 내려친 손과 꽃은 이번 박자를 따라잡는다.
  if(e.t==='beat'){
    var at=a.beats[e.i];
    if(c.palms)c.palms.t=Math.max(c.palms.t,at);
    if(c.flower)c.flower.t=Math.max(c.flower.t,at);
  }
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids,blade);
      if(h.t==='buff'&&h.s==='shd'&&M.wardEvent(c,c.v,events,i,guard))c.sfx('shield');
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||(h.series&&h.series!==c.qid)||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
  }
  if(!b.hits.length||e.t!=='beat'||!M.visibleCaster(v,a))return;
  if(!e.last){
    c.sfx(a.big?'dark':'quakeHit').shake(.2);
    if(!a.big&&!c.calm)c.fx('crack',{x:x+(e.i?2.4:-2.4),y:y+.3,r:16,n:6,c:amethyst,dur:1.4});
    M.windup(c,'sink',.16,2);
    return;
  }
  c.boom(a.big?'shanksHaki':'quakeHit').shake(a.big?.45:.28).stop(a.big?.09:.06);
  if(a.big)c.sfx('yoruCut');
  if(c.calm)return;
  c.light(x,y,44,rose,.75,.3).spray(x,y-.2,[amethyst,rose,ink,white],a.big?18:12,-pi/2,3,{spd:125,up:44,life:.55,size:2});
  if(a.big)c.flash(rose,.09).wash(ink,.1,1);
  c.fx('shock',{x:x,y:y+.2,r0:8,r:a.big?60:46,w:5,c:rose,dust:amethyst,dur:.5});
  c.fx('crack',{x:x,y:y+.3,r:a.big?34:28,n:9,c:amethyst,dur:2.2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('yuta',big),{guest:'yuta',tier:big?5:4,own:1,
    motion:big?'가시꽃을 터뜨리고 겹날을 팔에 감기':'한 손씩 내려치고 칼등에 기운 두르기',
    cast:function(c){
      var beats=c.S.beats,hit=beats[beats.length-1];
      D.WI_FXH.con(c);c.dim(hit+.5).castPose(amethyst).sfx('dark');
      M.windup(c,'rise',beats[0],3);
      var a=M.bindCast(c,'opal',read,{owner:c.u,big:big,beats:beats,calls:[],n:0});
      if(!c.on&&!c.vis(c.ux,c.uy))return;
      c.palms=c.fx('yuta_rika',{a:a,x:c.ux,y:c.uy,big:big,b:beats,hit:hit,fin:hit+.25,dur:hit+.6});
      if(big)c.flower=c.fx('yuta_love',{a:a,x:c.ux,y:c.uy,hit:hit,dur:hit+.65});
      c.fx('opalCuts',{a:a,dur:hit+.46});
    },cancel:M.cancelCast
  });
});
// 명중한 자리에서만 칼금을 낸다. 각성은 반대편에서 죄어 들어가고 막타에 바깥으로 젖힌다.
X.kind('opalCuts',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.tap,w=M.visibleCaster(v,a);if(!w||!b||!b.hits.length)return;
  var last=!!a.end,t=sat((v.gclk-b.at)/(last?.39:a.big?.18:.25)),k=v.calmN?1:out(t);
  if(t===1)return;
  var small=M.compactCast(v),s=a.big?b.side:b.j===0?-1:1;
  g.save();g.globalAlpha*=1-ramp((t-.25)/.75);
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],dx=z.x-b.x,dy=z.y-b.y;
    // 두 손의 타격은 좌우로 갈아 놓고 꽃의 가시는 맞은 각도에서 정중앙을 향한다.
    place(g,z.x,z.y,a.big?Math.atan2(dy,dx):s*.29,last?1.15:.92);
    if(a.big){
      var reach=last?25:14,from=last?-7:reach,to=last?reach:-7;
      var tip=from+(to-from)*(.26+.74*k);
      stroke(g,from,-s*7,tip,0,s*5,last?6:4,wine,blush);
      if(!small)stroke(g,from,-s*9,tip,0,s*5,1.5,rose,white);
    }else{
      g.scale(last?(dx>0?1:-1):s,1);
      var edge=-14+29*k;
      stroke(g,-17,-9,edge,8,-4,last?7:5,ink,rose);
      stroke(g,-17,-9,edge,8,-4,last?4:2,amethyst,white);
      if(last&&!small)stroke(g,-10,-7,edge+3,6,-9,2,red,blush);
    }
    g.restore();
  }
  g.restore();
}});
function lamella(g,bright){
  poly(g,ink,[-11,0,-8,-5,2,-5,6,-8,13,-8,9,-3,9,1,3,5,-5,5]);
  poly(g,bright?wine:violet,[-8,0,-7,-3,3,-3,6,-6,10,-6,7,-2,7,1,2,3,-4,3]);
  poly(g,bright?rose:silver,[-8,0,-7,-4,2,-4,6,-7,11,-7,6,-2,-2,1]);
  poly(g,bright?blush:white,[-7,-3,3,-4,7,-7,10,-7,4,-3,-3,-1]);
}
// 도발은 손목에 닿는 휘어진 칼등. 평타 때 짧은 안날이 먼저 풀린다.
function blade(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var walk=still?0:step===1?1:step===2?-1:0,aim=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var swing=aim*k+(l?.96*sin(2*pi*l.t)*k:0),z=still?1:out((v.gclk-a.end.at+.01)/.35);
  place(g,h.x,h.y,h.angle-.46*(1-k)+walk*.15+swing,.27*h.z*z);
  if(k&&!M.compact(v))stroke(g,6,7,43,-29*k,43*k,18*k,violet,rose);
  g.scale(1+.28*k,1);
  if(a.big){
    place(g,2,2,.46-.28*k,1);
    poly(g,ink,[0,-2,18,-2,30,-8,24,1,0,4]);poly(g,rose,[1,0,19,0,27,-5,21,1,3,3]);g.restore();
  }
  poly(g,ink,[-4,-3,4,-3,4,-7,8,-7,8,-4,29,-6,46,-14,39,-5,32,-1,9,4,9,8,4,8,4,3,-4,3]);
  poly(g,a.big?red:violet,[7,-2,29,-4,43,-11,34,-2,8,3]);
  poly(g,a.big?rose:amethyst,[9,-2,30,-4,43,-11,34,-3,8,1]);
  poly(g,white,[9,-2,30,-5,43,-11,31,-3,9,0]);
  g.fillStyle=shell;g.fillRect(5,-5,2,11);
  g.restore();
}
// 3단 혹은 4단 손목받이. 줄어든 보호막만큼 바깥쪽 판부터 떨어지고 피격 때는 남은 판이 맞물린다.
function guard(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),r=w.vow,n=a.big?4:3,left=Math.ceil(n*sat(r.shd.p/r.full));
  var still=v.calmN,k=!still&&w.hit?sin(pi*sat(w.hit.t)):0,walk=still?0:step===1?1:step===2?-1:0;
  var lock=still?1:out((v.gclk-a.end.at+.03)/(a.big?.57:.34));
  place(g,h.x-.36-k*.45,h.y+.67+.33*walk,h.angle+.12+.42*k,.24*h.z*lock);
  for(var i=left-1;i>=0;i--){
    place(g,-1-i*2.4,-i*(4-2*k),-.15*i-.1*walk,1-i*.085);lamella(g,a.big);g.restore();
  }
  g.restore();
}
M.solo.yuta={floor:0,delay:.06,span:.61,
  scene:function(g,p){
    var a=p.opal;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var j=a.tap?a.tap.j:0,t=sat(p.t/a.beats[a.beats.length-1]),open=out(t*5);
    for(var s=-1;s<=1;s+=2){
      var h=a.big?sin(t*pi):sin(t*pi*3)*s;
      place(g,p.x+s*(4+open*(17+13*h)),p.y+4-(a.big?29:8)*h,s*(.32+h*.42),.37+.42*open);
      g.scale(s,1);lamella(g,a.big&&j>0);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.opal,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w,'vow');
    if(!r||r.a!==a||v.calmN)return;
    var b=a.end;
    for(var i=0;i<4;i++){
      var s=i%2?1:-1,k=ramp((t-i*.07)/.79),h=sin(pi*k);
      if(k===0||k===1)continue;
      var x=b.x+s*(i<2?44:28),y=b.y+(i<2?1:14),tx=x+(w.x*16+8-x)*k,ty=y+(w.y*16+6-y)*k-h*(i<2?22:11);
      if(!M.compactCast(v))stroke(g,x,y,tx,ty,s*13,6*h,violet,blush);
      place(g,tx,ty,s*(1-k)*pi,(1.1-.87*k)*h);lamella(g,true);g.restore();
    }
  }
};
})(DS);
