// 해원맥. 명부에서 한 장씩 빠진 패가 적을 묶는다. 각성은 검은 부채의 열두 날이 칼바람을 보낸다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#120e24',night='#243052',jade='#04787c',mint='#57fbe4',frost='#eefffc';
var red='#e22a3d',wine='#791932',gold='#ffbc4a',paper='#fff1bc',wood='#6d352d';
// 추격 중에는 한 화면에서도 대상이 바뀐다. 빗나간 타격과 저항한 밀림은 남기지 않는다.
function read(c,evs,i){
  var a=c.seal,b=a.taps[a.taps.length-1],w=c.V.vu[b.id];
  if(!w||w.u.veil)return;
  while(++i<evs.length){
    var e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      b.hit=true;b.x=w.x*16+8;b.y=w.y*16+8;
      b.angle=Math.atan2(w.y-a.y,w.x-a.x);
    }
    if(e.t==='knock')b.push=[e.x*16+8,e.y*16+8];
    if(e.t==='status'&&e.s==='slow')b.slow=true;
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)b.loss=-e.v;
  }
  if(!b.hit)return;
  if(a.fin)c.boom('sword').shake(a.big?.29:.17).stop(a.big?.055:.03);
  else if(!a.big||a.taps.length%3===0)c.sfx(a.big?'wind':'flip');
}
function tap(c,last){
  var a=c.seal;a.mark=c.V.gclk;a.fin=last;
  if(c.v){a.x=c.v.x;a.y=c.v.y;}
  a.taps.push({at:a.mark,id:c.ids&&c.ids[0],hit:false});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('haewonmaek',big),{guest:'haewonmaek',tier:big?5:4,own:1,
    motion:big?'검은 부채로 칼바람 열두 번 보내기':'명부에서 붉은 패 네 장 꺼내 묶기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.32).castPose(big?mint:red).sfx(big?'wind':'flip');
      var v=c.V,b=c.S.beats,dur=b[b.length-1]+1;
      var a=M.bindCast(c,'seal',read,{big:big,x:c.ux,y:c.uy,mark:v.gclk,taps:[],fin:false});
      c.fx('spiritBook',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('spiritCut',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h);}
function tag(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,ink,[-5,-9,5,-9,5,10,0,8,-5,10]);
  poly(g,red,[-4,-8,4,-8,4,8,0,6,-4,8]);
  box(g,-3,-7,6,2,gold);box(g,-3,4,6,1,wine);
  poly(g,paper,[0,-4,2.5,-1,0,2,-2.5,-1]);
  g.restore();
}
function book(g,n,u){
  var w=20*u;
  box(g,-w,-10,w*2,20,ink);box(g,-w,-9,w*2,18,paper);
  box(g,-w,6,w*2,2,gold);
  for(var i=0;i<4;i++){
    var x=(i-1.5)*9*u;
    if(i<n)oval(g,x,0,1.4,1.4,wine);
    else tag(g,x,0,0,.82*u);
  }
  for(i=-1;i<=1;i+=2){
    box(g,i*w-2.5,-13,5,26,ink);box(g,i*w-1.5,-11,3,22,wood);
    box(g,i*w-2,-12,4,3,gold);box(g,i*w-2,9,4,3,gold);
  }
}
// 열두 날의 끝이 차례로 밝아졌다가 마지막 바람과 함께 한데 접힌다.
function fan(g,n,u,small){
  var step=u*.198;
  for(var j=0;j<12;j++){
    place(g,0,9,(j-5.5)*step,1);g.scale(Math.max(.1,u),1);
    poly(g,ink,[0,0,-4,-24,-2,-30,4,-26,3,-19]);
    poly(g,j<n?jade:night,[0,-4,-2.9,-24,-2,-28,2.8,-25,2,-20]);
    poly(g,j<n?mint:gold,[-3,-24,-2,-29,3,-25,2,-23,-1,-25]);
    if(!small||j===n-1)stroke(g,0,0,-1,-23,0,j===n-1?3:1,j<n?mint:jade,j===n-1?frost:gold);
    g.restore();
  }
  oval(g,0,9,4,4,ink);oval(g,0,9,3,3,gold);oval(g,0,9,1.7,1.7,red);
}
// 좁은 기술 구경 창에서는 두루마리와 부채를 위아래 여백이 남는 쪽에 단다.
function dock(a,v){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,k=Math.min(1,w/85,h/92);
  var x=a.x*16+8,y=a.y*16+8,up=y-t>49*k;
  return [Math.max(l+30*k,Math.min(l+w-30*k,x)),Math.max(t+23*k,Math.min(t+h-16*k,y+(up?-31:31)*k)),k];
}
X.kind('spiritBook',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,loc=dock(a,v),d=v.gclk-a.mark,t=v.gclk-a.at,still=v.calmN;
  var fold=a.fin?ramp((d-.08)/.38):0,u=still?1:out(t/.19)*(1-fold);
  g.save();
  try{
    g.globalAlpha*=1-fold;
    var b=a.taps[n-1];
    if(b&&b.hit&&!still&&d<.18){
      var bend=(n%2?1:-1)*(a.big?21:10);
      stroke(g,loc[0],loc[1],b.x,b.y,bend,(a.big?7:3)*(1-d/.18),a.big?ink:wine,a.big?mint:gold);
    }
    place(g,loc[0],loc[1],still?0:sin(t*14)*(a.big?.12:.04),loc[2]);
    if(a.big)fan(g,n,u,M.compact(v));else book(g,n,u);
    g.restore();
  }finally{g.restore();}
}});
function blade(g,x,y,r,k){
  place(g,x,y,r,k);
  stroke(g,-25,7,25,7,-23,13,ink,jade);
  stroke(g,-26,7,25,7,-29,4,jade,mint);
  stroke(g,-18,1,17,-1,-10,2,mint,frost);
  g.restore();
}
function bind(g,b,i,dt,fin,still){
  var q=still?1:out(dt/.14),r=14+(1-q)*12-(fin?4:0);
  place(g,b.x,b.y,i*pi*.5,1);
  stroke(g,r,0,0,r,-6,2.6,wine,gold);
  tag(g,r,0,.18+(1-q)*1.4,.8);g.restore();
}
X.kind('spiritCut',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.taps.length)return;
  var n=a.taps.length,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),b=a.taps[n-1];
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.36)/.55);
    for(var i=a.big?Math.max(0,n-(small?1:3)):0;i<n;i++){
      var h=a.taps[i],dt=v.gclk-h.at;
      if(!h.hit)continue;
      if(a.big){
        if(dt>.25)continue;
        var q=still?.3:out(dt/.25);
        g.save();g.globalAlpha*=1-ramp(dt/.25);
        blade(g,h.x,h.y,h.angle+(i%2?1:-1)*(.56+q*.86),.54+.45*q);g.restore();
      }else bind(g,h,i,dt,a.fin,still);
    }
    if(!a.fin||!b.hit)return;
    var w=v.vu[b.id];
    if(a.big&&b.push){
      var dx=b.push[0]-b.x,dy=b.push[1]-b.y,u=still?1:out(d/.32);
      place(g,b.x,b.y,Math.atan2(dy,dx),1);
      var len=Math.hypot(dx,dy)*u;
      for(var s=-1;s<=1;s+=2)stroke(g,-10,s*11,len,s*4,s*12,6,ink,mint);
      if(d<.41)blade(g,len,0,pi*.5,1.12);
      g.restore();
    }
    if(!a.big&&d<.32){
      g.save();g.globalAlpha*=1-ramp(d/.32);
      stroke(g,b.x-20,b.y+13,b.x+20,b.y-13,-3,6,wine,paper);g.restore();
    }
    if(!w||w.u.dead||w.u.veil)return;
    place(g,w.x*16+8,w.y*16+8,0,1);
    if(b.slow&&w.u.st.slow){
      for(i=-1;i<=1;i+=2)poly(g,a.big?mint:gold,[i*3,5,i*9,2,i*9,6,i*3,9]);
    }
    if(b.loss){
      var width=b.loss*.18;
      box(g,-width/2,10,width,2,ink);box(g,-width/2,10,width*(still?1:1-ramp(d/.69)),1.3,a.big?mint:gold);
    }
    g.restore();
  }finally{g.restore();}
}});
// 마지막 바람은 원래 겨눈 칸 대신 마지막에 맞은 적에게 남긴다.
M.solo.haewonmaek={floor:1,delay:.18,span:.82,
  scene:function(g,p){
    if(p.landed||p.beat>=0)return;
    stroke(g,p.x-6,p.y+7,p.x+6,p.y+7,5,3,ink,p.aw?mint:gold);
  },
  draw:function(g,p,t,v){
    var a=p.seal;if(!a||!a.fin||a.cut)return;
    var b=a.taps[a.taps.length-1],w=v.vu[b.id];
    if(!b.hit||!w||w.u.dead||w.u.veil)return;
    for(var i=0;i<3;i++){
      var r=i*pi*2/3+2*t,h=11+14*t;
      blade(g,w.x*16+8+h*cos(r),w.y*16+8+h*sin(r),r+pi*.5,.45*(1-t*.68));
    }
  }
};
})(DS);
