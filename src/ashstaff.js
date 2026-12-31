// 물푸레나무 지팡이. 나뭇결 사이로 모인 힘이 뿌리로 뻗고 보호막을 두른 동안 손에 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI;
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
      if(e.t==='buff'&&e.s==='shd'&&e.p>0&&w.u.buffs.shd&&M.lastBuff(events,i)){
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
    if(e.t==='wiHold'&&e.by===a.id&&w.u._wHoldT>v.sim.t){
      var j=i+1;
      while(j<events.length&&(events[j].t!=='wiHold'||events[j].id!==e.id))j++;
      if(j<events.length)continue;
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
      D.WI_FXH.con(c);c.dim(big?.98:.59).castPose(big?pearl:sap).sfx(big?'holy':'wind');
      var a=M.bindCast(c,'staff',read,{big:big,wind:c.S.beats[0],wards:[],hits:[],pushes:[],knots:[],clean:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('ashGrain',{a:a,dur:c.e.dur+.96});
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
function rut(g,long){
  stroke(g,0,0,24,0,-4,4.3,char,ash);
  stroke(g,5,-1,18,4,4,2.5,bark,sap);
  if(long)stroke(g,14,-1,19,-6,-2,2,bark,ash);
}
function chip(g){
  poly(g,char,[-9,-1,-3,-3,1,-6,0,-2,8,-4,3,0,7,3,-4,2]);
  poly(g,sap,[-8,-1,-1,-2,1,-4,0,-1,6,-3,1,0,2,1]);
}
function furrow(g,k,w,t){
  var d=Math.hypot(k.dx,k.dy),len=16*d*sat(((w.x-k.x)*k.dx+(w.y-k.y)*k.dy)/(d*d));
  if(len<1)return;
  place(g,k.x*16+8,k.y*16+14,Math.atan2(k.dy,k.dx),1);
  g.globalAlpha*=1-ramp((t-.17)/.46);
  g.scale(len/24,1);stamp(g,len>17?'long':'short',-1,-8,26,16,rut,len>17);
  g.restore();
}
// 뒤쪽 벽은 사람 뒤로 솟고 앞쪽은 발 높이까지만 닫는다. 각성은 둘로 벌어진 벽이 맞물린다.
function pane(g,key){
  var big=key>1,front=key%2,edge=big?pearl:sap,dark=big?'#273969':'#754026';
  var x=[0,15,28,37,40],y=[20,19,15,9,0];
  for(var i=0;i<4;i++){
    var a=x[i],b=x[i+1],l=front?y[i]:-y[i],r=front?y[i+1]:-y[i+1];
    var h=front?5+i*2:(big?27:15),m=(a+b)/2,k=(l+r)/2-h-(big?9:4);
    g.globalAlpha=front?.28:.66;
    poly(g,dark,[a,l,b,r,b,r-h,m,k,a,l-h]);
    g.globalAlpha=front?.43:.8;
    poly(g,edge,[a,l,b,r-h,m,k,a,l-h]);
    g.globalAlpha=1;
    poly(g,'#fff',[a,l-h,m,k,b,r-h,b,r-h+2,m,k+3,a,l-h+2]);
    poly(g,white,[a,l,a,l-h,a+2,l-h+1,a+1,l]);
    if(!front){
      poly(g,edge,[a,l-2,m,k+1,b,r-2,m,k+8]);
      poly(g,'#fff',[m-1.6,k+3,m,k,m+1.6,k+3,m,(l+r)/2-3]);
    }
    poly(g,dark,[a,l+2,b,r+2,b,r-2,a,l-2]);
    poly(g,white,[a,l+1,b,r+1,b,r-1,a,l-1]);
  }
}
function wall(g,a,t,v,front){
  var big=a.big,end=big?.87:.67,rest=ramp((t-end+.35)/.35);
  if(t>=end)return;
  var up=v.calmN?1:out(t/.25),gap=big&&!v.calmN?14*(1-ramp((t-.06)/.24)):0;
  var key=(big?2:0)+front;
  for(var s=-1;s<=1;s+=2){
    place(g,a.x+s*gap,a.y,0,1);g.globalAlpha*=1-rest;
    g.scale(s*(big?1.13:1)*(.5+.5*up),(.12+.88*up)*(v.calmN?1:1-.53*rest));
    stamp(g,'wall'+key,-1,front?-23:-58,42,front?47:62,pane,key);
    g.restore();
  }
}
// 지팡이가 닿는 한 박자에만 땅을 가로지르는 흰 빛. 하늘과 숫자는 밝히지 않는다.
function rays(g,big){
  var n=big?20:12;g.scale(1,.48);
  for(var i=0;i<n;i++){
    place(g,0,0,2*pi*i/n,i%2?.69:1);
    poly(g,big?pearl:sap,[0,-5,42,-7,80,0,42,7,0,5]);
    poly(g,'#fff',[0,-4,44,-5,80,0,44,5,0,4]);
    g.restore();
  }
  P.oval(g,0,0,30,30,'#fff');
}
// 가운데의 빛은 발밑에 두고 벽을 뚫고 나간 가는 끝만 밝힌다.
function tips(g){
  g.scale(1,.48);
  for(var i=0;i<10;i++){
    place(g,0,0,pi*i/5,1);
    poly(g,'#fff',[41,0,52,-3,80,0,52,3]);g.restore();
  }
}
function burst(g,a,t,v,front){
  var big=a.big,span=big?.52:.33;
  if(t>=span||front&&(!big||M.compact(v)))return;
  var k=v.calmN?1:.28+.72*out(t/(big?.31:.18));
  place(g,a.x,a.y,0,(big?1.13:.67)*k);
  g.globalAlpha*=(v.calmN?.38:1)*(1-ramp((t-span*.32)/(span*.68)));
  if(front)stamp(g,'tips',-81,-40,162,80,tips);
  else stamp(g,big?'white':'gold',-81,-40,162,80,rays,big);
  g.restore();
}
X.kind('ashGrain',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.end==null||v.sim.result)return;
  var t=v.gclk-a.end,i,small=M.compact(v);
  burst(g,a,t,v,0);wall(g,a,t,v,0);
  if(!small&&t<.63)for(i=0;i<a.pushes.length;i++){
    var k=a.pushes[i],w=v.vu[k.id];if(visible(w))furrow(g,k,w,t);
  }
  if(t>.32)return;
  var open=v.calmN?1:out(t/.18);
  for(i=0;i<a.hits.length;i++){
    var h=a.hits[i],z=v.vu[h.id];if(z&&z.u.veil)continue;
    place(g,h.x,h.y,Math.atan2(h.y-a.y,h.x-a.x),.7+.3*open);
    g.globalAlpha*=1-ramp((t-.1)/.22);
    stamp(g,'chip',-10,-7,20,12,chip);
    g.restore();
  }
}});
// 서로 반대 방향으로 감기는 두 갈래 덩굴. 땅이 아니라 밀려나는 발을 따라간다.
function knot(g,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,-8,1,7,-6,4,3.5,char,sap);
    stroke(g,-7,1,7,-6,3,2,bark,ash);
    if(!small){
      poly(g,leaf,[4,-2,6,-7,10,-8,8,-4]);
      poly(g,jade,[4,-2,6,-7,10,-8]);
    }
    g.restore();
  }
}
function vine(g,w,k,t,v){
  var left=k.until-v.sim.t;
  if(left<=0||k.until!==w.u._wHoldT)return;
  var rise=v.calmN?1:out(t/.2);
  place(g,w.x*16+8,w.y*16+14,0,.78+.22*rise);
  g.globalAlpha*=sat(left/.22)*(1-.24*ramp((t-.59)/.36));
  var small=M.compact(v);
  g.scale(1,.36+.64*rise);stamp(g,small?'root':'vine',-11,-9,22,15,knot,small);
  g.restore();
}
// 옆으로 맞물린 두 겹의 껍질이 생기고, 정화된 아군 발치에서만 묵은 껍질이 벗겨진다.
function shell(g,key){
  var big=key>1,h=big?11:8;
  poly(g,big?slate:bark,[0,2,6,1,10,-3,10,-h,7,-h+1,6,-3,3,-1]);
  poly(g,big?pearl:sap,[0,2,7,-1,10,-h,8,-h+1,5,-2]);
  if(!(key%2))stroke(g,0,2,10,-h,5,1.4,pearl,white);
}
function peel(g){
  poly(g,leaf,[6,-8,10,-7,9,-2,7,-5]);
  stroke(g,2,-3,10,-11,4,3,jade,frost);
}
function guard(g,w,t,v,big,clean){
  var rise=v.calmN?1:out(t/.22),key=(big?2:0)+(M.compact(v)?1:0);
  place(g,w.x*16+8,w.y*16+14,0,1);g.globalAlpha*=1-ramp((t-.27)/.4);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,.3+.7*rise);
    stamp(g,'shell'+key,-1,-12,14,17,shell,key);
    if(clean){
      g.translate(v.calmN?1:10*ramp(t/.58),0);
      stamp(g,'peel',1,-12,11,12,peel);
    }
    g.restore();
  }
  g.restore();
}
X.kind('ashRoots',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var w=v.vu[a.id],small=M.compact(v);
  if(a.end==null){
    if(!visible(w))return;
    var q=sat((v.gclk-a.at)/a.wind),up=v.calmN?.35:(a.big?out(q*2):1)*(1-ramp((q-.68)/.32));
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    place(g,6,-12*up,up*(a.big?.31:-.2),small?.79:a.big?1.07:.95);
    var r=v.calmN?6:4+q*(a.big?11:5);
    g.save();g.globalAlpha*=.38;P.oval(g,0,-35,r,r,a.big?pearl:sap);g.restore();
    stave(g,a.big,a.big?q:1,small);
    poly(g,'#fff',[-r,-35,-2,-36,0,-35-r,2,-36,r,-35,2,-34,0,-35+r,-2,-34]);
    g.restore();g.restore();return;
  }
  var t=v.gclk-a.end;
  burst(g,a,t,v,1);wall(g,a,t,v,1);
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
function glint(g){
  stroke(g,3,2,19,-9,5,2.2,slate,pearl);
}
M.solo.gandalf={floor:1,delay:.025,span:.56,
  scene:function(g,p){
    var a=p.staff;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x,p.y+5,p.x+s*(a.big?17:9),p.y+7,5*s,2.5,bark,a.big?pearl:sap);
  },
  draw:function(g,p,t,v){
    var a=p.staff;if(!a||a.cut||a.end==null||v.sim.result)return;
    for(var i=0;i<a.wards.length;i++){
      var d=a.wards[i],w=v.vu[d.id];
      if(!visible(w)||w.u.buffs.shd!==d.buff||d.buff.t<=0||d.buff.p<=0)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      g.scale(.7+.3*t,.22+.78*t);
      stamp(g,'glint',1,-10,20,16,glint);g.scale(-1,1);stamp(g,'glint',1,-10,20,16,glint);
      g.restore();
    }
  }
};
})(DS);
