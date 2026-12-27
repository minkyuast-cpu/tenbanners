// 루비콘. 물살이 갈라지는 길과 돌진 뒤 실제로 선 칸을 따로 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,sat=B.sat,ramp=P.ramp,out=P.out,pi=Math.PI;
var ink='#15142b',deep='#183681',sea='#007bc7',tide='#14dee2',foam='#e7fffe';
var wine='#751437',red='#ef3423',brass='#bb641c',gold='#ffc336',ivory='#ffffb7';
function reach(a,tiles){
  var last=tiles&&tiles[tiles.length-1];
  if(!last)return;
  var dx=last[0]*16+8-a.x,dy=last[1]*16+8-a.y;
  a.len=Math.hypot(dx,dy);a.angle=Math.atan2(dy,dx);
}
function read(c,events,i){
  var a=c.river,v=c.V,ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0){
      var w=v.vu[e.id];
      if(w&&!w.gone&&!w.u.veil)a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});
    }
    if(e.id!==a.id)continue;
    if(e.t==='leap'&&e.dash)a.land=[e.x*16+8,e.y*16+8];
    if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gain=e.v;
    if(e.t==='buff'&&e.s==='def'&&e.p<0)a.loss=c.u.buffs.def;
  }
  if(a.hits.length)c.boom(a.big?'slam':'water').shake(a.big?.24:.13).stop(a.big?.053:.03);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('caesar',big),{guest:'caesar',tier:big?5:4,own:1,
    motion:big?'붉은 방패를 맞대고 돌파':'강물을 양쪽으로 가르기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var o=c.e.from||[c.ux,c.uy],wind=c.S.beats[0];
      c.dim(big?.87:.56).castPose(big?gold:tide).sfx(big?'gandalHorn':'swoosh');
      var a=M.bindCast(c,'river',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,angle:c.ang,len:0,
        wind:wind,hits:[],gain:0});
      reach(a,c.tiles);
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('riverBanks',{a:a,dur:wind+1.18});
        c.fx('riverFront',{a:a,dur:wind+1.18});
      }
    },
    beat:function(c){var a=c.river;a.mark=c.V.gclk;reach(a,c.tiles);},
    cancel:M.cancelCast
  });
});
// 물길은 시전 방향에 직각이다. 맞기 전에는 이어져 있고, 맞은 순간 양쪽 둑으로 물러난다.
X.kind('riverBanks',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.mark==null?-1:v.gclk-a.mark,lean=M.compact(v),d=v.calmN?.27:t;
  var w=a.len*.32,gap=out(d/.32)*(a.big?17:19),k=v.calmN?0:Math.sin(11*(v.gclk-a.at));
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=.91*(1-ramp((t-.49)/.56));
  for(var s=-1;s<=1;s+=2){
    place(g,a.len*.52,0,0,1);g.scale(w/26,s);
    // 한가운데 맞물렸던 파도의 마루가 갈라져 양쪽으로 말려 올라간다.
    var y=gap;
    g.beginPath();g.moveTo(-27,y);
    g.bezierCurveTo(-31,31,-17,45,-26,79);g.lineTo(23,79);
    g.bezierCurveTo(36,44,18,33,26,y);g.closePath();g.fillStyle=deep;g.fill();
    g.beginPath();g.moveTo(-23,y);
    g.bezierCurveTo(-28,30,-14,47,-23,78);g.lineTo(19,78);
    g.bezierCurveTo(31,41,15,34,23,y);g.closePath();g.fillStyle=sea;g.fill();
    for(var j=0;j<3;j++){
      var x=j*15-17;
      if(!lean)stroke(g,x,29+k*4,x+3,72-j*7,-5,2,tide,foam);
      place(g,x,y+1+k*(j-1),0,1);
      g.beginPath();g.moveTo(-7,1);g.quadraticCurveTo(2,-5,13,2);
      g.quadraticCurveTo(4,0,1,6);g.lineTo(7,4);
      g.quadraticCurveTo(-1,16,-7,1);g.fillStyle=tide;g.fill();
      stroke(g,-7,1,12,2,-5,2,foam,foam);
      g.restore();
    }
    g.restore();
    if(t>=0){
      var col=a.big?brass:sea,hi=a.big?ivory:foam;
      stroke(g,1,s*2,a.len,s*2,s*(gap+6),5,col,hi);
      if(!lean)stroke(g,3,s*6,a.len-7,s*5,s*(gap+16),2,a.big?gold:tide,hi);
    }
  }
  g.restore();
}});
function shield(g,x,y,tilt,z){
  place(g,x,y,tilt,z);
  poly(g,ink,[-11,-13,0,-16,11,-13,11,13,0,16,-11,13]);
  poly(g,gold,[-10,-12,0,-14,10,-12,10,12,0,14,-10,12]);
  poly(g,wine,[-8,-11,0,-12,8,-11,8,11,0,12,-8,11]);
  poly(g,red,[-8,-11,0,-12,6,-11,6,7,0,9,-8,8]);
  for(var i=0;i<2;i++){
    g.rotate(pi);poly(g,ivory,[0,1,-7,-9,-1,-6,0,-10,1,-6,7,-9]);
  }
  oval(g,0,0,5,5,ink);oval(g,-.3,-.7,4,4,brass);oval(g,-1,-2,3,2.5,gold);
  g.fillStyle=ivory;g.fillRect(-2,-4,2,2);g.restore();
}
function front(g,a,v,t){
  var calm=v.calmN,small=M.compact(v),d=calm?.19:t;
  var u=t<0?calm?0:ramp(((v.gclk-a.at)/a.wind-.26)/.74):1;
  var x=u*a.len,k=out(d/.39);
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=1-ramp((t-.35)/.48);
  if(a.big){
    if(!small)for(var s=-1;s<=1;s+=2){
      var y=s*(17+11*k);
      stroke(g,0,s*4,x-12,y,-s*9,5,wine,gold);
      shield(g,x-12-k*a.len*.35,y,s*(.23+k*.43),.69);
    }
    shield(g,x,0,-.15*(1-u),.86+.19*u-.31*k);
  }else{
    // 양 갈래로 부서지는 파도 끝을 겨눈 길에 맞춘다.
    for(var j=-1;j<=1;j+=2){
      place(g,x,0,0,1);g.scale(Math.min(a.len/60,1),j);
      var h=k*20;
      stroke(g,-57,4,-4,h+5,-13+h,7,deep,foam);
      poly(g,sea,[0,0,-5,h+7,-14,h+13,-25,h+9,-14,h+8,-28,h,-15,h+2,-9,h]);
      poly(g,tide,[0,0,-5,h+7,-14,h+13,-21,h+10,-15,h+10,-9,h+6]);
      poly(g,foam,[0,0,-6,h+7,-14,h+13,-17,h+11,-13,h+11,-7,h+5]);
      if(!small)B.spark(g,-6-h*.24,h+14,2,foam,1);
      g.restore();
    }
    g.translate(x,0);
    poly(g,ink,[-22,-7,5,0,-22,7,-16,0]);
    poly(g,gold,[-18,-5,3,0,-18,5,-12,0]);
    poly(g,ivory,[-18,-5,3,0,-12,0]);
  }
  g.restore();
}
X.kind('riverFront',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.mark==null?-1:v.gclk-a.mark;
  g.save();
  try{
    front(g,a,v,t);
    if(t<0)return;
    var q=v.calmN?.53:out(t/.38);
    if(t<.38)for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i];
      B.spark(g,h.x,h.y,10-5*q,a.big?gold:foam,1-q);
    }
    // 방어가 깎일 때는 방패가 깨지고, 실제로 게이지가 늘면 금빛이 돌아온다.
    var w=v.vu[a.id];
    if(!w||w.gone||w.u.dead||w.u.veil)return;
    var x=w.x*16+8,y=w.y*16+8;
    g.globalAlpha*=1-ramp((t-.57)/.37);
    if(a.loss&&a.loss===w.u.buffs.def&&a.loss.t>0){
      for(var j=-1;j<=1;j+=2){
        place(g,x+j*(2+5*q),y+9,j*q*.42,1);g.scale(j,1);
        poly(g,ink,[0,-5,6,-6,5,2,-1,6,0,1,-2,-2]);
        poly(g,red,[1,-4,5,-5,4,1,0,4,2,1,0,-2]);g.restore();
      }
    }
    if(a.gain)B.spark(g,x,y-13,5+q*5,ivory,1);
  }finally{g.restore();}
}});
// 마지막 칸이 차 있으면 돌진은 더 일찍 멎는다. 실제로 내린 곳에만 금빛 월계수가 열린다.
M.solo.caesar={floor:1,delay:.16,span:.78,
  scene:function(g,p){
    var a=p.river;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,0,0,a.len,0,0,2,brass,ivory);g.restore();
  },
  draw:function(g,p,t){
    var a=p.river;if(!a||a.cut||!a.land)return;
    place(g,a.land[0],a.land[1],a.angle,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-19,0,12,s*14,s*13,2,brass,gold);
      for(var j=0;j<5;j++){
        var q=out(t*2.5-.31*j);
        if(!q)continue;
        var x=-18+j*6,y=s*(6+Math.sin(j*.5)*10);
        stroke(g,x,y,x+4*q,y+9*s*q,-2*s,4*q,gold,ivory);
      }
    }
    g.restore();
  }
};
})(DS);
