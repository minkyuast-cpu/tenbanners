// 낫의 끝을 내리꽂으면 기울어진 궤도가 유리벽으로 일어섰다가 각자의 팔에 접힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI;
var ink='#15132b',slate='#383257',indigo='#513a83',iris='#9364cb',lilac='#d1a6f4',ice='#f9efff',steel='#8194c1';
function strike(c,events,i){
  var a=c.nightfold,ids=events[i].ids||[];
  a.end=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0&&!w.u.veil)
      a.hits.push([w.x*16+8,w.y*16+12]);
    if(e.t!=='buff'||!(e.p>0)||w.u.side!==c.u.side)continue;
    if(e.s==='shd')M.ward(c,w,e,fold);
    if(e.s==='ctr'&&e.id===a.id&&w.u.buffs.ctr&&w.u.buffs.ctr.p===e.p)M.wear(c,'ctr',brace);
  }
  c.boom('quakeHit').sfx('magic').light(c.ux,c.uy,a.big?70:53,iris,.72,.46);
  if(a.hits.length)c.shake(a.big?.4:.3).stop(.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('saturn',big),{guest:'saturn',tier:big?5:4,own:1,
    motion:big?'두 날을 포개 궤도를 유리벽으로 세우기':'낫을 꽂아 유리벽 접어 두르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.54:.33).castPose(lilac).sfx('dark');
      var a=M.bindCast(c,'nightfold',strike,{big:big,x:c.ux*16+8,y:c.uy*16+14,wind:c.e.dur,hits:[]});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('nightGlass',{a:a,dur:a.wind+.98});c.fx('nightEdge',{a:a,dur:a.wind+.56});
      }
    },cancel:M.cancelCast
  });
});
// 칼등에 붙은 어두운 면은 끝으로 가며 가늘게 끊긴다. 반대편 짧은 날은 각성 때만 열린다.
function blade(g,big,open){
  poly(g,ink,[-10,0,-8,-1,10,-1,12,0,10,1,-8,1]);
  poly(g,steel,[-8,-.5,9,-.6,9,0,-7,.5]);g.fillStyle='#a36d79';g.fillRect(5,-1,2,2);
  poly(g,ink,[6,-1,11,-4,16,-4,22,-2,26,2,21,1,16,1,11,3,8,2,9,0]);
  poly(g,indigo,[8,-1,12,-3,16,-3.4,21,-2,25,1,17,0,11,2,10,0]);
  poly(g,lilac,[9,-1,12,-3,17,-3,22,-1,25,1,19,-1,13,-1]);
  poly(g,ice,[11,-3,16,-3.6,21,-2,25,1,20,-1.5,16,-2,12,-2]);
  if(big){
    place(g,9,0,(1-open)*-.88,1);
    poly(g,ink,[-2,0,3,1,9,7,10,12,6,8,0,5,-2,2]);
    poly(g,iris,[-1,1,3,2,8,7,9,10,5,6,0,4]);
    poly(g,ice,[0,4,5,6,9,10,5,7]);g.restore();
  }
  poly(g,iris,[6,0,9,-3,12,0,9,2]);oval(g,9,-.4,1,1,ice);
}
function brace(g,a,w,v,front){
  if(front)return;
  var r=w.attire.riposte,dt=r&&!v.calmN?v.gclk-r.at:1;
  var kick=dt<.34?1-ramp(dt/.34):0,lean=v.calmN?0:w.lunge?.31*Math.sin(pi*sat(w.lunge.t)):0;
  var face=w.u.face<0?-1:1,d=-1.27+lean;
  if(kick){
    // 등 뒤에서 들어온 공격도 낫이 땅을 훑지 않게 짧은 쪽으로 거둔다.
    var turn=Math.atan2(r.dy,r.dx*face)-d;
    d+=Math.atan2(Math.sin(turn),Math.cos(turn))*kick;
  }
  var set=v.calmN?1:out((v.gclk-a.end)/.34);
  var size=(a.big?.85:.73)+kick*.21+(a.big?.95:.62)*(1-set);
  place(g,5,-6-(size*9-6)*(1-set),-pi*.5+(d+pi*.5)*set,size);
  if(kick>.01)stroke(g,3,-2,25,0,-16*kick,5*kick,iris,ice);
  blade(g,a.big,1);g.restore();
}
function fold(g,a,w,v){
  var r=w.vow,p=r.shd.p/r.full,dt=v.gclk-a.end;
  var tuck=v.calmN?1:out(dt/.46),block=v.calmN||r.block==null?0:1-ramp((v.gclk-r.block)/.29);
  place(g,6+4*(1-tuck)-2*block,-6,block*.38,1);
  for(var s=-1;s<=1;s+=2){
    if(p<.45&&s<0)continue;
    place(g,0,0,-s*(1-tuck)*.62,.78+p*.26);g.scale(1,s);
    poly(g,ink,[-2,0,-1,-5,2,-6,4,-2,3,1]);
    poly(g,block>.3?ice:iris,[-1,0,0,-4,2,-5,3,-1]);
    poly(g,lilac,[0,0,2,-5,3,-2]);g.restore();
  }
  g.fillStyle=a.big?ice:steel;g.fillRect(-2,-1,5,1);g.restore();
}
// 모일 때는 얇은 궤도, 지면에 닿는 순간은 모서리부터 일어서는 유리 면.
function glass(g,r,h,n,turn){
  for(var i=0;i<n;i++){
    var t=i*2*pi/n+turn,b=t+5.98/n,x=r*Math.cos(t),y=r*.56*Math.sin(t);
    var u=r*Math.cos(b),v=r*.56*Math.sin(b),lift=h*(.83+.17*Math.cos(t*4));
    if(h>1){
      g.save();g.globalAlpha*=.61;
      poly(g,i%2?indigo:slate,[x,y,u,v,u*.88,v-lift,x*.87,y-lift]);
      poly(g,i%2?iris:steel,[x,y,u*.88,v-lift,x*.87,y-lift]);
      var mid=(x+u)*.44,cap=(y+v)*.5-lift;
      poly(g,indigo,[u,v,mid,cap+lift*.44,x,y]);
      poly(g,lilac,[x*.87,y-lift,mid,cap+lift*.34,mid,cap+lift*.15,u*.88,v-lift]);
      g.restore();
      stroke(g,x,y,x*.87,y-lift,-1,1.3,lilac,ice);
    }
    stroke(g,x*.87,y-lift,u*.88,v-lift,1,1.9,lilac,ice);
  }
}
X.kind('nightGlass',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),wind=v.calmN?.63:sat((v.gclk-a.at)/a.wind);
  var t=a.end==null?-1:v.gclk-a.end,q=t<0?0:v.calmN?.35:sat(t/.83);
  var r=t<0?12+32*(1-wind):12+(a.big?46:34)*out(q*2.65),h=out(q*5)*(1-ramp((q-.38)/.58));
  place(g,a.x,a.y,0,1);g.globalAlpha*=t<0?.22+wind*.63:1-ramp((t-.48)/.39);
  g.save();g.globalAlpha*=.64;oval(g,0,0,r,r*.57,ink);g.restore();
  glass(g,r,h*(a.big?32:23),small?8:a.big?16:12,wind*.93+.36*q);
  if(a.big&&!small){
    place(g,0,-4,-.31,1);
    g.beginPath();g.ellipse(0,0,r+9,r*.38,0,0,pi*2);g.strokeStyle=lilac;g.lineWidth=1.4;g.stroke();
    var z=wind*5+q*1.83;
    oval(g,(r+9)*Math.cos(z),r*.38*Math.sin(z),3,3,ice);g.restore();
  }
  g.restore();
}});
X.kind('nightEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var t=a.end==null?-1:v.gclk-a.end;
  if(t<0){
    var u=v.calmN?.66:sat((v.gclk-a.at)/a.wind),drop=ramp((u-.7)/.3),lift=Math.sin(pi*u);
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    var size=(a.big?1.8:1.35)*(.71+.29*out(3*u));
    place(g,5,-9*size-11*lift,-.48-1.58*ramp(u*1.63)+.49*drop,size);
    if(!M.compact(v))stroke(g,9,0,5,9+3*lift,-7,2,iris,lilac);
    blade(g,a.big,ramp((u-.23)*2));g.restore();g.restore();return;
  }
  if(t>.48)return;
  var q=v.calmN?.5:out(t/.47);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];place(g,h[0],h[1],0,1);g.globalAlpha*=1-ramp(t/.47);
    stroke(g,-5,2,4+q*3,-8-q*14,5,4,iris,ice);
    if(a.big)stroke(g,7,0,-6,-9-q*9,-3,3,lilac,ice);
    g.restore();
  }
}});
M.solo.saturn={floor:1,delay:.08,span:.74,
  scene:function(g,p){
    var a=p.nightfold;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y+4,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,s*(22-16*p.h),0,s*3,0,8,2.6,iris,ice);
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.nightfold;if(!a||a.cut||a.end==null)return;
    // 유리벽의 바깥 면이 들렸다가 반대로 접힌다.
    place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.53)/.47);
    for(var i=0;i<10;i++){
      var z=i*pi/5,r=24+40*out(t),y=4*t*(1-t)*(i%2?21:32);
      place(g,r*Math.cos(z),r*.58*Math.sin(z)-y,z+t*1.8,1);
      poly(g,iris,[-7,0,0,-2,4,1,1,3]);poly(g,ice,[-7,0,0,-2,2,0]);g.restore();
    }
    g.restore();
  }
};
})(DS);
