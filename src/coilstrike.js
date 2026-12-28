// 한 번에 펴지는 전기 침과 번갈아 튕기는 두 코일. 마지막 방전 뒤 발목과 동료의 불빛을 따로 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var ink='#17122d',steel='#466283',silver='#b6e1f9',copper='#b93620',gold='#ffa345';
var blue='#1777d9',ice='#52eaff',red='#d11854',rose='#ff6671',white='#ffffeb',mint='#7fffc0';
function read(c,events,i){
  var a=c.coil,e=events[i],ids=e.ids||[],last=e.t==='beat'&&e.last;
  var shot={at:c.V.gclk,hits:[]};
  a.shots.push(shot);
  if(last)a.end=shot.at;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    // 아군은 공격 대상 명단 밖에 있다. 가득 차 회복량이 없으면 게이지 사건도 없다.
    if(w.u.side===c.u.side){
      if(last&&a.big&&e.t==='gauge'&&e.by===a.id&&e.v>0)a.gifts.push({id:e.id,n:e.v});
      continue;
    }
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      shot.hits.push({x:w.x*16+8,y:w.y*16+11});
    if(last&&e.t==='status'&&e.s==='slow')a.slow.push({id:e.id,sign:w.u.st.slow});
    if(last&&e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
  if(!shot.hits.length)return;
  if(last)c.boom('zap').shake(a.big?.2:.1).stop(a.big?.046:.026);
  else c.sfx('runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('widow',big),{guest:'widow',tier:big?5:4,own:1,
    motion:big?'두 코일로 네 번 쏘고 아군에 전기 보내기':'전기 침을 한 번에 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.54:.29).castPose(big?rose:ice);
      var v=c.V,o=c.e.from||[c.ux,c.uy],x=o[0]*16+8,y=o[1]*16+11;
      var left=x-(v.cam?v.cam.x:0),top=y-(v.cam?v.cam.y:0),width=v.W/v.k;
      var a=M.bindCast(c,'coil',read,{big:big,x:x,y:y,wind:c.e.dur,
        side:left>width/2?-1:1,down:v.H/v.k-top<43?-1:1,both:Math.min(left,width-left)>64,
        shots:[],slow:[],loss:[],gifts:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('coilStrike',{a:a,dur:a.wind+.84});
    },cancel:M.cancelCast
  });
});
//  네 겹 감은 구리선이 뒤에서부터 달아오르고, 두 전극 사이에서 침이 튀어나간다.
function spindle(g,push,q,hot,small){
  var tint=hot?rose:ice,base=hot?red:blue;
  poly(g,ink,[-17,-8,-12,-10,-9,-8,-9,-5,8,-5,10,-8,15,-8,13,0,15,8,10,8,8,5,-9,5,-9,8,-12,10,-17,8]);
  poly(g,steel,[-15,-7,-11,-8,-10,-4,10,-4,10,4,-10,4,-11,8,-15,7]);
  poly(g,silver,[-15,-7,-11,-8,-11,-5,-15,-4]);
  for(var i=0;i<4;i++){
    var x=-8+i*(4.2+push*.6),lit=4*q>i;
    oval(g,x,0,3,8,ink);oval(g,x,0,2.2,7,lit?base:copper);
    oval(g,x+.45,-1,1.42,5.8,lit?tint:gold);
    if(!small)oval(g,x+.62,-4,1,1.6,white);
  }
  g.translate(2*push,0);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    poly(g,ink,[7,2,9,9,14,9,20,4,17,2]);
    poly(g,base,[8,3,10,8,13,8,19,4,14,5]);
    poly(g,tint,[11,7,13,7,18,4,12,5]);
    g.restore();
  }
  poly(g,ink,[8,-3,15,-3,24+8*push,0,15,3,8,3]);
  poly(g,silver,[9,-2,15,-2,24+8*push,0,9,2]);
  poly(g,white,[9,-2,15,-2,24+8*push,0,9,0]);
}
function arc(g,x,y,dx,dy,s,w,col,tint){
  var len=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(len*.42,-s*3);g.lineTo(len*.37,s*2);
  g.lineTo(len*.76,-s);g.lineTo(len*.7,s*3);g.lineTo(len,0);
  g.lineJoin='round';g.strokeStyle=col;g.lineWidth=w+1.4;g.stroke();
  g.strokeStyle=tint;g.lineWidth=w;g.stroke();g.restore();
}
// 양옆이 좁으면 한쪽에 두 개를 모은다. 마지막 박자에는 양쪽이 함께 앞으로 튕긴다.
function launch(g,a,n,dt,q,small,still){
  for(var i=0;i<(a.big?2:1);i++){
    var active=n&&(a.end!=null||i===(n-1)%2);
    var kick=active?(still?.45:1-ramp(dt/.19)):0;
    var s=a.side*(i&&a.both?-1:1),r=still?1:out(q*2);
    var x=s*(57+6*(1-r)-5*kick),y=a.down*(i&&!a.both?-24:24+10*(1-r));
    var len=Math.hypot(x,y),k=(small?.68:.88)*(.69+.31*r);
    place(g,x,y,Math.atan2(-y,-x),k);
    if(kick)arc(g,23+10*kick,0,len/k-23-10*kick,0,i?-1:1,1+kick,i?red:blue,white);
    spindle(g,kick,n?kick:q,i,small);g.restore();
  }
}
function target(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
X.kind('coilStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.shots.length,b=a.shots[n-1],still=v.calmN,small=M.compact(v);
  var dt=still?.08:b?v.gclk-b.at:0,t=a.end==null?-1:still?.22:v.gclk-a.end;
  g.save();g.globalAlpha*=B.sat((1-f)*5);
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.16)/.32);
  launch(g,a,n,dt,still?1:(v.gclk-a.at)/a.wind,small,still);
  g.restore();
  if(b&&dt<.25){
    var wave=out(dt/.25),hot=a.big&&n%2===0;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],dx=h.x-a.x,dy=h.y-a.y,s=(i+n)%2?-1:1;
      g.save();g.globalAlpha*=1-ramp(dt/.25);
      arc(g,a.x,a.y,dx,dy,s*(1-wave),small?1:1.7,hot?red:blue,white);
      place(g,h.x,h.y,Math.atan2(dy,dx)+s*.45,1);
      poly(g,ink,[5,0,-6,-4,-4,0,-6,4]);
      poly(g,hot?rose:ice,[5,0,-5,-3,-2,0,-5,3]);
      if(!small)B.spark(g,4,0,(a.end!=null?8:5)*(1-wave),white,1);
      g.restore();g.restore();
    }
  }
  if(t>=0)charge(g,a,v,t,small);
  g.restore();
}});
function charge(g,a,v,t,small){
  var q=ramp(t/.43),i,w,h,s;
  for(i=0;i<a.slow.length;i++){
    h=a.slow[i];w=target(v,h.id);
    if(!w||!h.sign||w.u.st.slow!==h.sign||h.sign.t<=0)continue;
    place(g,w.x*16+8,w.y*16+14,0,1);
    for(s=-1;s<=1;s+=2)stroke(g,-9,s*2,9,-s*2,s*(8-4*q),3,blue,ice);
    g.restore();
  }
  for(i=0;i<a.loss.length;i++){
    h=a.loss[i];w=target(v,h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+12+7*q,0,.62+.01*h.n);
    poly(g,ink,[-5,-3,0,-1,5,-3,0,4]);poly(g,rose,[-4,-2,0,0,4,-2,0,3]);
    g.restore();
  }
  for(i=0;i<a.gifts.length;i++){
    h=a.gifts[i];w=target(v,h.id);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+14;
    if(!small)stroke(g,a.x,a.y,x,y,10,4*(1-q),blue,mint);
    place(g,x,y+5-5*q,0,.7+h.n*.019);
    poly(g,ink,[-7,3,0,-5,7,3,0,1]);poly(g,mint,[-6,2,0,-4,6,2,0,0]);
    g.restore();
  }
}
M.solo.widow={floor:1,delay:.04,span:.68,
  scene:function(g,p){
    var a=p.coil;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x-16,a.y,a.x+16,a.y,s*(8+11*(1-p.h)),2,s===1&&a.big?red:blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.coil;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.gifts.length;i++){
      var w=target(v,a.gifts[i].id);if(!w)continue;
      var dx=w.x*16+8-a.x,dy=w.y*16+14-a.y;
      place(g,a.x,a.y,Math.atan2(dy,dx),1);
      var x=Math.hypot(dx,dy),k=out(t);
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,0,x,0,s*18,4*(1-t),blue,mint);
        B.spark(g,x*k,36*s*k*(1-k),5*(1-t),white,1);
      }
      g.restore();
    }
  }
};
})(DS);
