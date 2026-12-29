// 반달 모양의 쇳조각이 손목에 잠긴다. 표식과 주먹의 날은 서로 다른 사람의 상태를 따른다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp;
var pi=Math.PI,sin=Math.sin,sat=D.stellar.brush.sat;
var ink='#0a0e20',night='#1d2547',steel='#49588a',edge='#829ee6',ice='#acf3ff',pale='#fafbff',
  amber='#ffa746',gold='#ffe28a',violet='#9679e5';
// 접힌 날의 등은 두껍게 남기고, 열린 쪽으로만 흰 이가 드러난다.
function fin(g,lit){
  poly(g,ink,[-14,5,-9,-3,-6,-3,-3,-7,9,-7,9,-5,15,-2,9,-1,4,2,-4,2,-7,5]);
  poly(g,steel,[-12,4,-8,-2,-5,-2,-2,-6,8,-6,8,-4,12,-3,3,1,-4,1]);
  poly(g,night,[-10,3,-2,-4,7,-4,2,0,-5,1]);
  poly(g,lit?amber:edge,[-11,1,-6,-3,-2,-6,8,-6,12,-3,1,-4,-4,-1]);
  poly(g,lit?gold:ice,[-8,-2,-3,-6,8,-6,9,-5,-2,-5]);
  g.fillStyle=pale;g.fillRect(3,-6,4,1);
}
function joint(g,x,y){
  g.fillStyle=ink;g.fillRect(x-3,y-3,6,6);
  g.fillStyle=amber;g.fillRect(x-2,y-2,4,4);
  g.fillStyle=pale;g.fillRect(x-2,y-2,3,2);
}
function grip(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var walk=still?0:step===1?1:step===2?-1:0,k=l?sin(pi*sat(l.t)):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,q=still?1:out((v.gclk-a.end.at+.03)/.42);
  if(!front){
    // 기운을 받는 동안 뒤팔은 접은 날을 아래로 겨누고, 디딘 발과 반대로 흔들린다.
    place(g,-3*h.z,-4*h.z+.8*walk,-2.47+.24*walk+.48*k-.4*hit,.29*h.z*q);
    fin(g,false);g.restore();return;
  }
  var dir=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  place(g,h.x,h.y+.38*walk,h.angle+.16*walk+.54*hit+dir*k,h.z*q);
  if(k&&!M.compact(v)){
    stroke(g,-5,4,12*k,-2,-10,4.6*k,night,ice);
    stroke(g,-6,-4,13*k,1,7,2.4*k,amber,pale);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,1+3*k,s*.48,s*(.22-.48*k+.34*hit),.3+.13*k);
    g.scale(1,-s);fin(g,true);g.restore();
  }
  place(g,0,0,0,.45);joint(g,0,0);g.restore();g.restore();
}
function notch(g,a,w,v,front,name,pose,step){
  var still=v.calmN,foot=still?0:step===1?1:step===2?-1:0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,k=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-4.2+hit-.45*k,-5.6+.56*foot,.16*foot+.58*k,.32);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.78-.55*hit),.78);g.scale(1,s);fin(g,a.big);g.restore();
  }
  joint(g,-4,0);g.restore();
}
function read(c,ev,i){
  var a=c.clasp,e=ev[i],v=c.V,b={at:v.gclk,hits:[]},ids=e.ids||[];
  // 제 둘레를 매번 다시 겨누므로 시전 후 밀려났을 때도 맞는 칸을 따라간다.
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;}
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&a.big&&h.id===a.id&&h.t==='buff'){M.wearEvent(c,ev,i,'atk',grip);continue;}
    var w=v.vu[h.id];
    if(!w||w.u.side===c.u.side||w.gone||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&!w.u.veil&&h.type==='phys'&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    if(e.last&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power))M.clasp(c,w,'st','mark',notch);
  }
  if(!b.hits.length||e.t!=='beat')return;
  if(!e.last){c.sfx(a.big?'slash':'quakeHit').shake(a.big?.13:.18);return;}
  c.boom('quakeHit').stop(a.big?.09:.06).shake(a.big?.45:.28)
    .light(a.x/16-.5,a.y/16-.5,a.big?48:38,ice,.75,.31);
  if(!c.calm)c.flash(gold,a.big?.08:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('batman',big),{guest:'batman',own:1,tier:big?5:4,
    motion:big?'열다섯 타 뒤 손목에 반달 날 채우기':'연막에서 여덟 번 쳐 표식 남기기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(night).sfx(big?'dark':'swoosh');
      var from=c.e.from||[c.ux,c.uy],a=M.bindCast(c,'clasp',read,{big:big,span:c.e.dur,
        s:c.u.face<0?-1:1,x:from[0]*16+8,y:from[1]*16+8,taps:[],
        power:c.S.eff.find(function(h){return h.s==='mark';}).p});
      M.windup(c,'sink',c.S.beats[0],big?4:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('claspFog',{a:a,dur:a.span+.98});
        c.fx('claspStrike',{a:a,dur:a.span+.94});
      }
    },cancel:M.cancelCast
  });
});
// 연막과 큰 망토의 원화를 뒤편에 깐다. 본래 1.36초 뒤에 뜨던 망토는 마지막 실타에 맞춰 편다.
function old(g,v,k,o,t,x,y){
  if(t<0||t>=o.dur)return;
  g.save();X.KINDS[k].draw(g,o,t/o.dur,v.time,v,x,y);g.restore();
}
X.kind('claspFog',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,dt=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,x=a.x,y=a.y;
  if(v.calmN){
    P.oval(g,x,y+3,28,9,night);return;
  }
  var small=M.compactCast(v);
  if(!b)old(g,v,'batman_smoke',{sd:7,r:42,dur:1.2},dt+.06,x,y);
  if(b&&!a.end)old(g,v,'batman_bats',{s:a.s,r:51,lean:small,dur:a.span+.04},dt+.03,x,y);
  if(a.end||b&&dt>a.span-.19){
    var el=a.end?d+.2:Math.min(.19,.19+dt-a.span);
    old(g,v,'batman_cape',{r:b?76:56,h:b?40:0,go:.2,hold:.44,dur:.72},el,x,y-4);
    if(a.end&&b)old(g,v,'batman_bats',{s:a.s,r:66,lean:small,out:true,dur:.73},d-.12,x,y);
  }
  if(!a.end||!a.end.hits.length||d>.59)return;
  // 충격의 가운데는 비운다. 바닥을 양옆으로 들어 올린 뒤 작은 돌만 남긴다.
  var k=out(d/.44),r=(b?55:42)*k;
  g.save();g.globalAlpha*=1-ramp(d/.59);
  for(var s=-1;s<=1;s+=2){
    stroke(g,x,y+12,x+s*r,y+1,16,8*(1-k)+2,steel,ice);
    stroke(g,x+s*r*.36,y+12,x+s*r*1.16,y-8,23,4,ink,b?gold:edge);
    if(!small)for(var i=0;i<4;i++){
      place(g,x+s*(14+i*8)*k,y+12-sin(d*pi/.59)*(11+5*(i%3)),s*(i+4*d),.26);
      fin(g,i===1);g.restore();
    }
  }
  g.restore();
}});
X.kind('claspStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,small=M.compactCast(v),n=a.taps.length,x=a.x,y=a.y;
  if(!n&&!v.calmN){
    var r=out((v.gclk-a.at)/a.span);
    for(var s=-1;s<=1;s+=2){
      place(g,x+s*(10+12*r),y-4-s*5*r,s*(-.9+r),.58);g.scale(s,1);fin(g,b);g.restore();
    }
  }
  // 뛰엄뛰엄 받은 사건도 모두 세되 한 화면에 겹치는 앞 타격은 두 개까지만 남긴다.
  for(var j=n-1;j>=Math.max(0,n-(small?1:3));j--){
    var tap=a.taps[j],last=tap===a.end,dt=v.gclk-tap.at,t=sat(dt/(last?.35:b?.105:.18));
    if(t>=1||!tap.hits.length)continue;
    if(v.calmN){
      for(var i=0;i<tap.hits.length;i++)P.oval(g,tap.hits[i].x,tap.hits[i].y,3,1.2,b?gold:ice);
      continue;
    }
    var m=tap.hits.length;
    for(i=0;i<m;i++){
      var hit=tap.hits[(i+j)%m],ang=Math.atan2(hit.y-y,hit.x-x),flip=(j+i)%2?1:-1;
      place(g,hit.x,hit.y,ang,1);g.globalAlpha*=(1-ramp(t))*(j===n-1?1:.45);
      if(!i&&!b&&!last){
        old(g,v,'batman_fist',{a:0,r:8,dur:.19},.06+.125*t,0,2);
      }else{
        var l=last?17:10;
        stroke(g,-8,-flip*l,l,flip*l*.74,flip*8,5,ink,b?ice:pale);
        if(last||!small)stroke(g,-3,flip*l,12,-flip*l,8,3,violet,gold);
        if(!i||last){
          place(g,2+6*out(t),flip*(8*t-4),flip*(.6+t),last?.8:.52);
          fin(g,last);g.restore();
        }
      }
      g.restore();
    }
  }
}});
M.solo.batman={floor:0,delay:.025,span:.8,draw:function(g,p,t,v){
  var a=p.clasp,w=a&&M.visibleCaster(v,a);
  if(!w||!a.end)return;
  var r=M.worn(v,w),join=r&&r.a===a,q=ramp(t),sx=w.x*16+8+4*a.s,sy=w.y*16+6;
  for(var s=-1;s<=1;s+=2){
    var u=join?1-q:q,x=sx+s*53*u,y=sy-26*sin(pi*t)-s*7*u;
    stroke(g,x+s*16,y-13,x,y,-8*s,6,steel,ice);
    place(g,x,y,s*(q*3.4-.71),.96-.62*q);fin(g,join);g.restore();
  }
}};
})(DS);
