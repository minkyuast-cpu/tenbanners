// 해태 석상의 입에서 쏟아지는 세 물줄기. 첫 샘은 땅에 남고 큰 파도는 시전자 둘레에서 터진다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#13243b',slate='#304661',rock='#58788a',grey='#8eacb7',snow='#d8ece5',
    brass='#c98740',sun='#ffe295',deep='#123e78',blue='#147aca',aqua='#21bbdc',mint='#83f5ee',foam='#f4ffff';
function read(c,ev,i){
  var a=c.sluice,v=c.V,e=ev[i];
  if(a.end||a.cut||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var b={at:v.gclk,hits:[],last:e.last},ids=e.ids||[];
  if(a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;}
  a.taps.push(b);if(e.last)a.end=b;
  // 정화의 중심은 이동한 사람이다. 물이 닿은 적과 별도로, 실제로 풀린 상태와 오른 게이지만 읽는다.
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='cleanse')a.wash.push(h.id);
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push(h.id);
    }else if(h.t==='hit'&&h.type==='magic'&&h.v>0&&h.by===a.id&&ids.indexOf(h.id)>=0&&(!h.series||h.series===c.qid)){
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('water').light((a.x-8)/16,(a.y-8)/16,a.big?57:38,mint,.52,.35);
    if(b.hits.length)c.boom('quakeHit').shake(a.big?.36:.22).stop(a.big?.075:.044);
    if(a.big)M.windup(c,'sink',.22,3);
  }else if(e.t==='beat'){
    c.sfx('water');if(b.hits.length)c.shake(.11);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('daewi',big),{guest:'daewi',own:1,tier:big?5:4,
    motion:big?'물기둥을 둘로 가르고 파도를 내려쳐 동료를 씻기':'해태의 입에서 세 줄기 물을 차례로 쏟기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.38).castPose(aqua).sfx('quakeHit');
      var a=M.bindCast(c,'sluice',read,{big:big,source:c.v,x:c.ux*16+8,y:c.uy*16+8,
        times:M.beatTimes(c.S),taps:[],wash:[],gifts:[]});
      M.windup(c,'sink',.26,3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('sluiceStone',{a:a,dur:c.e.dur+.8});
      c.fx('sluiceFoam',{a:a,dur:c.e.dur+.8});
    },cancel:M.cancelCast
  });
});
// 원점은 물이 나오는 홈. 받침과 발은 고정하고 이마, 턱과 방울만 수압을 받는다.
function carving(g,j,big,lean){
  poly(g,ink,[-26,8,-19,-6,19,-6,26,8,26,15,-26,15]);
  poly(g,slate,[-24,7,24,7,24,13,-24,13]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[6,11,9,3,18,-3,24,1,23,6,28,8,28,12,26,14,11,14]);
    poly(g,rock,[10,10,12,4,21,2,21,7,26,9,26,12,10,12]);
    poly(g,grey,[10,9,13,5,21,5,24,8,18,7,17,9,14,7]);
    if(!lean)for(var k=0;k<3;k++)poly(g,snow,[12+k*5,12,12+k*5,10,14+k*5,9,15+k*5,12]);
    g.restore();
  }
  place(g,0,-2*j,0,1);
  poly(g,ink,[-21,-12,-15,-22,0,-25,15,-22,21,-12,18,-1,11,6,-11,6,-18,-1]);
  poly(g,rock,[-19,-12,-14,-20,0,-24,14,-20,19,-12,12,0,0,4,-12,0]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[11,-18,21,-24,26,-23,24,-15,30,-11,26,-5,26,0,19,5,9,0]);
    poly(g,grey,[12,-16,22,-22,24,-22,22,-17,18,-14,24,-15,28,-11,24,-6,18,-5,20,-1,16,0]);
    poly(g,slate,[19,-12,24,-13,25,-10,21,-8,23,-11,19,-9,17,-6,20,-3,23,-4,24,-1,20,2,15,0]);
    if(!lean)poly(g,snow,[19,-15,23,-17,27,-15,25,-15,28,-11,24,-14,20,-13,17,-9]);
    poly(g,ink,[2,-13,16,-17,14,-10,8,-8,4,-9]);
    poly(g,big?mint:sun,[5,-12,14,-14,11,-11,8,-10]);
    g.fillStyle=foam;g.fillRect(8,-12,2,1);
    poly(g,grey,[0,-17,10,-20,19,-18,14,-17,10,-15,5,-14]);
    poly(g,snow,[3,-17,11,-20,15,-19,11,-18,6,-16]);
    poly(g,grey,[5,-7,14,-9,18,-6,12,-2,9,-4]);
    poly(g,snow,[10,-6,17,-8,13,-6,9,-5]);
    g.restore();
  }
  poly(g,ink,[-6,-20,-1,-30,3,-33,3,-25,6,-20,0,-13]);
  poly(g,big?brass:grey,[-4,-20,1,-29,1,-24,4,-20,0,-16]);
  poly(g,big?sun:snow,[-4,-20,1,-29,-1,-20,0,-16]);
  poly(g,ink,[-10,-5,-5,-9,5,-9,10,-5,11,2+6*j,5,6+5*j,-5,6+5*j,-11,2+6*j]);
  poly(g,slate,[-7,-6,7,-6,4,-3,-4,-3]);
  poly(g,grey,[-6,-7,-3,-9,3,-9,6,-7,0,-6]);
  poly(g,foam,[-10,-4,-6,-3,-8,1]);poly(g,foam,[6,-3,10,-4,8,1]);
  g.restore();
  place(g,0,10+2*j,j*.25,1);
  poly(g,ink,[-5,-2,0,-5,5,-2,4,3,0,5,-4,3]);
  poly(g,brass,[-4,-1,0,-4,4,-1,3,2,0,3,-3,2]);
  poly(g,sun,[-3,-1,0,-4,3,-2,1,0,-2,1]);g.restore();
}
// 굽은 수로 가운데로 흰 포말이 따라 흐른다. 같은 곡선을 조금씩 좁혀 물살을 낸다.
function jet(g,x,y,s,span,drop,bend,w,lean){
  place(g,x,y,0,1);g.scale(s,1);
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(.36*span,bend,.84*span,drop+bend,span,drop);
  g.lineCap='round';g.lineWidth=w+2;g.strokeStyle=deep;g.stroke();
  g.lineWidth=w;g.strokeStyle=aqua;g.stroke();
  if(!lean){
    g.translate(0,-.26*w);
    g.beginPath();g.moveTo(0,0);
    g.bezierCurveTo(.36*span,bend,.84*span,drop+bend,span,drop);
    g.lineWidth=w*.39;g.strokeStyle=mint;g.stroke();
  }
  g.lineWidth=1.3;g.strokeStyle=foam;g.stroke();g.restore();
}
// 둥글게 말려들어 안쪽이 비는 파도. 좌우가 서로 다른 높이에서 한꺼번에 뒤집힌다.
function breaker(g,x,y,s,size,tilt,lean){
  if(size<.03)return;
  place(g,x,y,tilt*s,size);g.scale(s,1);
  poly(g,deep,[-19,3,-12,-6,-9,-14,-4,-21,4,-25,14,-24,19,-18,18,-12,13,-9,13,-14,7,-15,5,-10,9,-5,18,-2,22,3,2,1,-7,5]);
  poly(g,blue,[-17,2,-10,-6,-6,-16,1,-22,11,-22,16,-17,8,-18,3,-13,2,-8,5,-5,12,-2,17,1,0,-1,-8,3]);
  poly(g,aqua,[-16,2,-9,-6,-5,-14,3,-20,10,-20,2,-15,-1,-8,-5,-4,-1,-5,-4,0]);
  poly(g,mint,[-14,-6,-12,-13,-8,-15,-8,-19,-3,-20,-2,-24,3,-24,7,-28,15,-25,15,-22,20,-20,21,-14,18,-14,15,-9,14,-15,10,-15,11,-18,5,-18,6,-20,1,-20,-5,-16]);
  poly(g,foam,[-9,-15,-7,-20,-3,-20,-2,-24,2,-23,7,-27,14,-25,17,-21,21,-19,18,-14,16,-19,13,-18,13,-21,8,-20,6,-22,1,-21]);
  if(!lean){
    stroke(g,-13,2,-3,-15,-4,2.5,blue,mint);
    stroke(g,1,-11,16,-1,7,2,blue,mint);
    g.fillStyle=foam;g.fillRect(19,-9,2,3);g.fillRect(-6,-24,3,2);
  }
  g.restore();
}
X.kind('sluiceStone',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var calm=v.calmN,lean=M.compactCast(v),t=v.gclk-a.at,x=a.x,y=a.y,
      last=a.end?v.gclk-a.end.at:-1,up=calm?1:out(t/.32),big=a.big;
  if(last>.56||calm&&a.end)return;
  var n=a.taps.length,b=a.taps[n-1],kick=b&&!calm?1-ramp((v.gclk-b.at)/.18):0;
  var z=(big?1.08:.87)*(.6+.4*up),mouth=y-30*up-1.8*kick;
  g.save();
  g.globalAlpha*=1-ramp(last/.55);
  oval(g,x,y-3,30*z,6*z,'#0b254678');
  if(a.end&&!lean&&!calm){
    // 물기둥의 밑동부터 벌어진 물마루는 발밑을 지나 양쪽으로 퍼진다.
    var swell=out(last/.53),half=(big?41:29)+(big?60:45)*swell,h=(big?17:14)+(big?30:20)*swell;
    g.save();g.translate(x,y+4);
    g.lineJoin='round';g.beginPath();g.moveTo(0,h);
    for(var side=1;side>=-1;side-=2){
      g.bezierCurveTo(.21*half*side,h*1.16,.56*half*side,h*.78,.68*half*side,h*.72);
      g.bezierCurveTo(half*side,h*.6,half*side,h*.2,half*side,0);
      g.bezierCurveTo(half*side,-h*.59,.42*half*side,-h,0,-h);
      g.moveTo(0,h);
    }
    var width=(big?14:10)*(1-.7*swell);
    g.lineWidth=width+3;g.strokeStyle=deep;g.stroke();
    g.lineWidth=width;g.strokeStyle=aqua;g.stroke();
    g.lineWidth=width*.46;g.strokeStyle=foam;g.stroke();
    g.restore();
  }
  if(!calm){
    var next=a.times[n],pour=next==null?0:ramp(1-(next-t)/.24);
    for(var s=-1;s<=1;s+=2){
      var roll=big?ramp((t-.86)/.48):0;
      if(t>.15){
        var reach=out((t-.15)/.31),r=(big?51:43)*reach;
        jet(g,x,mouth,s,r,reach*(y-mouth+3),-10-34*roll,3+reach*(4+4*kick+4*roll),lean);
        if(big&&roll>0&&last<.24)breaker(g,x+s*(48+3*roll),y+3-19*roll,s,roll*(1-ramp(last/.24)),.1,lean);
      }
      var rise=ramp((t-.82)/.56);
      if(big&&rise>0&&last<.22){
        var crest=rise*(1-ramp(last/.22));
        jet(g,x,mouth,s,32*crest,-16*crest,-71*crest,13*crest,lean);
      }
    }
  }
  place(g,x,mouth,0,z);
  carving(g,calm?.42:sat(.17+kick*.77+(pour||0)*.6),big,lean);
  g.restore();g.restore();
}});
function spray(g,x,y,r,q,lean){
  var k=sin(pi*sat(q));
  for(var s=-1;s<=1;s+=2){
    stroke(g,x,y+2,x+s*r*(.48+q),y-r*k,-s*r*.65,r*.48*(1-q),blue,foam);
    if(!lean)oval(g,x+s*r*(q+.73),y-1.45*r*k,1.9*(1-q),2.9*(1-q),mint);
  }
}
X.kind('sluiceFoam',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var lean=M.compactCast(v),x=a.x,y=a.y,now=v.gclk,n=a.taps.length;
  for(var i=n-1;i>=0;i--){
    var b=a.taps[i],q=(now-b.at)/(b.last?.42:a.big?.14:.29);
    if(q>=1||lean&&i<n-1)break;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];spray(g,h.x,h.y,b.last?14:8,q,lean);
    }
    if(i===n-1){
      var s=i%2?-1:1,d=out(q),r=(a.big?51:45);
      for(var k=-1;k<=1;k+=2){
        if(!b.last&&k!==s&&lean)continue;
        stroke(g,x+k*r,y+2,x-k*3,y+5+25*d,-k*(22+13*d),10*(1-q),blue,mint);
        if(b.last||!a.big&&k===s)breaker(g,x+k*(15+41*d),y+10+13*d,k,(b.last?1:.61)*(1-ramp(q)),.18+d*.46,lean);
      }
    }
  }
  if(!a.end)return;
  var t=(now-a.end.at)/.56;if(t>=1)return;
  for(i=0;i<a.wash.length;i++){
    var w=v.vu[a.wash[i]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var cx=w.x*16+8,cy=w.y*16+10-t*17;
    stroke(g,cx-10,cy,cx+10,cy-4,8,6*(1-t),aqua,foam);
  }
  for(i=0;i<a.gifts.length;i++){
    w=v.vu[a.gifts[i]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+11-10*out(t),0,1-t);
    poly(g,deep,[-6,2,0,-3,6,2,6,5,0,1,-6,5]);poly(g,sun,[-6,2,0,-3,6,2,0,-1]);g.restore();
  }
}});
M.solo.daewi={floor:1,delay:.04,span:.73,
  scene:function(g,p){
    var a=p.sluice;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*35,a.y+6,a.x+s*7,a.y-11,s*18,6*(1-p.h),deep,mint);
  },
  draw:function(g,p,t,v){
    var a=p.sluice;if(!a||!M.visibleCaster(v,a)||!a.end)return;
    var r=out(t),k=sin(pi*t);
    for(var s=-1;s<=1;s+=2){
      breaker(g,a.x+s*(25+36*r),a.y-8+24*r,s,1.22*(1-ramp((t-.24)/.76)),.18+.95*r,false);
      stroke(g,a.x+s*67*r,a.y+3,a.x-s*9,a.y+24,-s*34,10*k,blue,foam);
      spray(g,a.x+s*(36+27*r),a.y+6,18,t,false);
    }
  }
};
})(DS);
