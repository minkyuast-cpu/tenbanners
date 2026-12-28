// 물푸레나무 지팡이. 나뭇결 사이로 모인 힘이 뿌리로 뻗고 보호막을 두른 동안 손에 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI;
var char='#302231',bark='#694032',ash='#af7548',sap='#f3c782',white='#fffbee';
var leaf='#396057',jade='#67b996',frost='#bef9d8',pearl='#c2e7ef',slate='#527396';
function read(c,events,i){
  var a=c.staff,v=c.V,ids=events[i].ids||[];
  a.end=v.gclk;
  var from=events[i].from||[c.ux,c.uy];a.x=from[0]*16+8;a.y=from[1]*16+13;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    // 보호받는 아군은 타격 명단 밖이다. 상태가 풀렸을 때만 굳은 껍질이 갈라진다.
    if(w.u.side===c.u.side){
      if(e.t==='buff'&&e.s==='shd'&&e.p>0){
        a.wards.push({id:e.id,buff:w.u.buffs.shd});
        if(e.id===a.id)M.wear(c,'shd',held);
      }
      if(a.big&&e.t==='cleanse')a.clean.push(e.id);
      continue;
    }
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+13});
    if(e.t==='knock'&&!e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.pushes.push({id:e.id,x:w.tx,y:w.ty,dx:e.x-w.tx,dy:e.y-w.ty});
    if(e.t==='wiHold'&&e.by===a.id){
      a.knots.push({id:e.id,until:w.u._wHoldT});
      if(c.rootArt)c.rootArt.dur=Math.max(c.rootArt.dur,c.rootArt.t+e.dur+v.gdt);
    }
  }
  c.boom('slam').shake(a.big?.24:.14).stop(a.big?.05:.03);
  if(a.clean.length)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gandalf',big),{guest:'gandalf',tier:big?5:4,own:1,
    motion:big?'지팡이에 힘을 모아 묶고 아군의 상태 이상 풀기':'곧장 지팡이를 찍어 뿌리로 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.48:.23).castPose(big?pearl:sap).sfx(big?'holy':'wind');
      var a=M.bindCast(c,'staff',read,{big:big,wind:c.S.beats[0],wards:[],hits:[],pushes:[],knots:[],clean:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('ashGrain',{a:a,dur:c.e.dur+.76});
        c.rootArt=c.fx('ashRoots',{a:a,dur:c.e.dur+1.05});
      }
    },cancel:M.cancelCast
  });
});
// 편심을 둔 물방울 모양 옹이. 나무 두 가닥이 작은 원석을 물고 서서히 벌어진다.
function stave(g,big,k,small){
  var pale=big?pearl:sap,dark=big?slate:ash;
  poly(g,char,[-1,0,-2,-12,-1,-22,-2,-31,2,-31,1,-21,2,-12,1,0]);
  poly(g,ash,[-.6,-1,-1.3,-12,0,-22,-1,-31,1,-31,.3,-20,1.1,-12]);
  poly(g,sap,[-.7,-11,-.2,-17,.5,-11,.1,-3]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,-26,s*(k-.5)*.34,s===1?.84:1);g.scale(s,1);
    g.beginPath();g.moveTo(-1,2);g.bezierCurveTo(2,-6,9,-8,2,-18);
    g.bezierCurveTo(13,-11,6,-4,1,2);g.fillStyle=char;g.fill();
    stroke(g,1,0,3,-17,10,3.3,bark,ash);
    stroke(g,0,-1,3,-17,9,1.4,ash,pale);
    if(!small)poly(g,pale,[5,-8,8,-11,6,-6,3,-4]);
    g.restore();
  }
  place(g,0,-34-k*1.5,.2,.58+.48*k);
  poly(g,char,[-3,-1,0,-6,3,-1,2,3,0,5,-3,2]);
  poly(g,dark,[-2,-1,0,-5,2,-1,1.6,2,0,4,-2,2]);
  poly(g,pale,[0,-5,2,-1,0,4,-1,0]);
  poly(g,white,[-2,-1,0,-5,0,-1,-1,1]);
  g.restore();
  poly(g,char,[-3,-27,2,-29,2,-24,-2,-23]);
  poly(g,pale,[-3,-27,2,-28,2,-26,-2,-25]);
  poly(g,dark,[-2,-24,2,-25,2,-24,-2,-23]);
  if(!small){
    stroke(g,-.6,-11,.2,-26,1,.85,ash,sap);
    poly(g,char,[-1.5,-5,1.5,-6,1,0,-1,0]);
    poly(g,pale,[-1,-5,1,-5,1,-4,-1,-3]);
  }
}
// 땅에 댄 끝을 축으로 반동을 받은 뒤 손 안의 크기로 돌아온다. 보호막을 잃을수록 옹이가 닫힌다.
function held(g,a,w,v,front){
  if(!front)return;
  var shield=w.u.buffs.shd,k=sat(shield.p/(shield.mx||shield.p)),dt=v.gclk-a.end;
  var push=!v.calmN&&w.lunge?Math.sin(pi*sat(w.lunge.t)):0;
  var recoil=!v.calmN&&w.hit?Math.sin(pi*sat(w.hit.t)):0;
  var rest=v.calmN?1:ramp((dt-.11)/.32);
  // 손에 들 때는 체력 막대 아래쪽에 원석이 보이도록 기울인다.
  place(g,6,0,.28*rest+.28*push-.21*recoil,(a.big?1.07:.95)*(1-rest)+.43*rest);
  stave(g,a.big,k,M.compact(v));g.restore();
}
function visible(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
// 지팡이가 닿아 튄 나무 조각과 실제로 밀린 길에 눌린 뿌리는 따로 그린다.
function furrow(g,k,w,t){
  var d=Math.hypot(k.dx,k.dy),len=16*d*sat(((w.x-k.x)*k.dx+(w.y-k.y)*k.dy)/(d*d));
  if(len<1)return;
  place(g,k.x*16+8,k.y*16+14,Math.atan2(k.dy,k.dx),1);
  g.globalAlpha*=1-ramp((t-.17)/.46);
  stroke(g,0,0,len,0,-4,4.3,char,ash);
  stroke(g,len*.22,-1,len*.74,4,4,2.5,bark,sap);
  if(len>17)stroke(g,len*.6,-1,len*.81,-6,-2,2,bark,ash);
  g.restore();
}
X.kind('ashGrain',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.end==null)return;
  var t=v.gclk-a.end,i,small=M.compact(v);
  if(!small)for(i=0;i<a.pushes.length;i++){
    var k=a.pushes[i],w=v.vu[k.id];if(visible(w))furrow(g,k,w,t);
  }
  if(t>.32)return;
  var open=v.calmN?1:out(t/.18);
  for(i=0;i<a.hits.length;i++){
    var h=a.hits[i],z=v.vu[h.id];if(z&&z.u.veil)continue;
    place(g,h.x,h.y,Math.atan2(h.y-a.y,h.x-a.x),.7+.3*open);
    g.globalAlpha*=1-ramp((t-.1)/.22);
    poly(g,char,[-9,-1,-3,-3,1,-6,0,-2,8,-4,3,0,7,3,-4,2]);
    poly(g,sap,[-8,-1,-1,-2,1,-4,0,-1,6,-3,1,0,2,1]);
    g.restore();
  }
}});
// 서로 반대 방향으로 감기는 두 갈래 덩굴. 땅이 아니라 밀려나는 발을 따라간다.
function vine(g,w,k,t,v){
  var left=k.until-v.sim.t;
  if(left<=0||k.until!==w.u._wHoldT)return;
  var rise=v.calmN?1:out(t/.2);
  place(g,w.x*16+8,w.y*16+14,0,.78+.22*rise);
  g.globalAlpha*=sat(left/.22)*(1-.24*ramp((t-.59)/.36));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,-8,1,7,-6*rise,4,3.5,char,sap);
    stroke(g,-7,1,7,-6*rise,3,2,bark,ash);
    if(!M.compact(v)){
      poly(g,leaf,[4,-2,6,-7,10,-8,8,-4]);
      poly(g,jade,[4,-2,6,-7,10,-8]);
    }
    g.restore();
  }
  g.restore();
}
// 옆으로 맞물린 두 겹의 껍질이 생기고, 정화된 아군 발치에서만 묵은 껍질이 벗겨진다.
function guard(g,w,t,v,big,clean){
  var rise=v.calmN?1:out(t/.22),h=rise*(big?11:8);
  place(g,w.x*16+8,w.y*16+14,0,1);g.globalAlpha*=1-ramp((t-.27)/.4);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,big?slate:bark,[0,2,6,1,10,-3,10,-h,7,-h+1,6,-3,3,-1]);
    poly(g,big?pearl:sap,[0,2,7,-1,10,-h,8,-h+1,5,-2]);
    if(!M.compact(v))stroke(g,0,2,10,-h,5,1.4,pearl,white);
    if(clean){
      var x=8+(v.calmN?1:10*ramp(t/.58));
      poly(g,leaf,[x-2,-8,x+2,-7,x+1,-2,x-1,-5]);
      stroke(g,2,-3,x+2,-11,4,3,jade,frost);
    }
    g.restore();
  }
  g.restore();
}
X.kind('ashRoots',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var w=v.vu[a.id],small=M.compact(v);
  if(a.end==null){
    if(!visible(w))return;
    var q=sat((v.gclk-a.at)/a.wind),up=v.calmN?.35:(a.big?out(q*2):1)*(1-ramp((q-.68)/.32));
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    place(g,6,-12*up,up*(a.big?.31:-.2),small?.79:a.big?1.07:.95);
    stave(g,a.big,a.big?q:1,small);g.restore();g.restore();return;
  }
  var t=v.gclk-a.end;
  for(var i=0;i<a.knots.length;i++){
    var k=a.knots[i];w=v.vu[k.id];if(visible(w))vine(g,w,k,t,v);
  }
  if(t>.67)return;
  for(i=0;i<a.wards.length;i++){
    var d=a.wards[i];w=v.vu[d.id];
    if(visible(w)&&w.u.buffs.shd===d.buff&&d.buff.p>0&&d.buff.t>0)
      guard(g,w,t,v,a.big,a.clean.indexOf(d.id)>=0);
  }
}});
M.solo.gandalf={floor:1,delay:.025,span:.56,
  scene:function(g,p){
    var a=p.staff;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x,p.y+5,p.x+s*(a.big?17:9),p.y+7,5*s,2.5,bark,a.big?pearl:sap);
  },
  draw:function(g,p,t,v){
    var a=p.staff;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.wards.length;i++){
      var d=a.wards[i],w=v.vu[d.id];
      if(!visible(w)||w.u.buffs.shd!==d.buff||d.buff.t<=0||d.buff.p<=0)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      for(var s=-1;s<=1;s+=2)stroke(g,s*3,2,s*(13+6*t),-9*t,5*s,2.2,slate,pearl);
      g.restore();
    }
  }
};
})(DS);
