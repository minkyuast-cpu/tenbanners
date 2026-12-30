// 하늘에서 달아오른 땅. 같은 두 줄 빛이 기본에서는 가로로, 각성에서는 내려찍은 자리 둘레로 돈다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#201729',rock='#47364a',red='#ab1832',ruby='#ef2b31',orange='#ff601e',gold='#ffba37',hot='#fff4c9',ice='#bde6ff';
var flame=[hot,orange,red];
function read(c,ev,i){
  var a=c.glass,v=c.V,b=M.readScorch(c,ev,i,split,coal,mantle);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=a.y/16-.5,s=a.s;
  c.boom(a.big?'quakeHit':'thunder').shake(a.big?.45:.24).stop(a.big?.09:.05);
  if(v.calmN)return;
  c.light(x,y,a.big?44:36,a.big?ice:orange,.74,.56);
  if(M.compactCast(v))return;
  // 땅을 긋는 소리와 늦게 터지는 불은 타격 뒤의 여운이다. 전투가 끝났으면 거둔다.
  if(a.big){
    c.flash(hot,.08).ring(x,y,46,ice,{dur:.4,w:3}).ring(x,y,62,ruby,{dur:.55,w:2});
    c.burst(x,y,['#86706a',rock,ice],24,{spd:140,up:90,grav:180,life:.7,size:2.6});
    c.fx('crack',{x:x,y:y+.3,r:48,n:13,c:ink,dur:2.8});
    c.at(.4,function(){if(M.visibleCaster(v,a))c.sfx('thunder').light(x,y,44,orange,.7,.45);});
  }else{
    c.fx('uf_scar',{x:x-s*2.3,y:y+.4,a:Math.atan2(-.6,s*4.6),len:74,w:3,c:orange,c2:hot,grow:.42,dur:2.8});
    for(var j=0;j<5;j++)(function(n){
      c.at(n*.09,function(){
        if(M.visibleCaster(v,a))c.sfx('fire').burst(x-s*2.3+s*1.15*n,y+.3-.15*n,[orange,gold,rock],5,{spd:60,up:60,grav:150,life:.5,size:2});
      });
    })(j);
  }
  c.at(a.big?.8:.56,function(){
    if(!M.visibleCaster(v,a))return;
    c.boom('boom').shake(a.big?.4:.32).stop(a.big?.08:.07).flash(orange,a.big?.09:.07);
    if(a.big)c.wash(orange,.1,.7);
    for(var n=0;n<(a.big?6:2);n++){
      var r=n*pi/3+.4,dx=a.big?cos(r)*2.6:s*(2.2-n*1.1),dy=a.big?sin(r)*1.3:n?.1:-.2;
      c.fx('gohan_burst',{L:0,x:x+dx,y:y+dy,h:a.big?34+(n%2)*12:n?34:56,C:flame,dur:.6});
    }
    c.burst(a.big?x:x+s*2,y,[hot,orange,rock],a.big?22:16,{spd:120,up:70,grav:160,life:.6,size:2.2});
    if(!a.big)c.fx('crack',{x:x+s*2,y:y+.2,r:26,n:8,c:orange,dur:2.2});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('superman',big),{tier:big?5:4,guest:'superman',own:1,cancel:M.cancelCast,
    motion:big?'주먹으로 땅을 뒤집고 둘레를 달구기':'하늘에 올라 두 줄로 땅 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.6:1.2).castPose(ruby).sfx('swoosh');
      var a=M.bindVolley(c,'glass',big,read),pt=M.diamondCenter(c,a.tiles);
      a.ox=a.x;a.oy=a.y;a.x=pt.x;a.y=pt.y;
      a.launch=c.e.fall+a.times[0];a.links=[];a.heat=c.S.eff.find(function(z){return z.s==='burn';}).p;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',a.launch,big?8:4);
      c.fx('skyglass',{a:a,dur:c.e.dur+1.46});
    },
    mark:function(c){c.sfx(big?'fallWhistle':'charge');}
  });
});
// 화상은 발에 달라붙어 걸을 때마다 늘어지고, 표식은 갑옷을 따라 벌어진다.
function coal(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step),h=m.hit,k=m.walk;
  place(g,-3-1.2*k,-1-1.6*h,.14*k,.75);
  g.globalAlpha*=ramp(4*w.u.st.burn.t/w.cinder.full);
  poly(g,ink,[-7,-2,-4,-4,4,-2,6,1,-3,2]);
  poly(g,orange,[-6,-1,-8-2*k,-5,-4,-3,-3,-9-3*h+sin(12*m.t),0,-3,4,-1,3,1,-3,1]);
  poly(g,hot,[-4,0,-4,-4,0,-1,3,0]);g.restore();
}
function split(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step);
  place(g,3,-6+m.walk,.27+.3*m.jab,.69);
  g.globalAlpha*=ramp(4*w.u.st.mark.t/w.seam.full);
  for(var j=0;j<2;j++){
    place(g,4*j+(2*j-1)*m.hit,0,0,1);
    poly(g,ink,[-4,-4,-1,-6,2,-4,0,1,-5,6,-3,0]);
    poly(g,ruby,[-3,-3,0,-5,1,-4,-1,1,-4,4,-2,0]);
    poly(g,hot,[-2,-3,0,-4,-2,2]);g.restore();
  }
  g.restore();
}
function mantle(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step),q=m.jab;
  if(!front){
    // 빛이 옷자락 끝을 타고 다음 주먹을 따라간다.
    var end=-13-6*q+2*m.hit,wave=sin(8*m.t)+m.walk;
    poly(g,red,[-3,-10,-8,-7,end,-8+wave,end+3,-4+wave,-3,-5]);
    poly(g,a.big?gold:orange,[-6,-8,end,-8+wave,end+3,-6+wave,-7,-7]);return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose);
  place(g,h.x,h.y+.4*m.walk,h.angle-.4*m.hit,h.z);
  if(q)stroke(g,-3,0,4+16*q,-3,-4*q,4*q,ruby,hot);
  poly(g,red,[-4,-2,2,-3,4,0,1,2,-4,1]);poly(g,gold,[-3,-2,2,-2,3,0,-2,0]);
  g.fillStyle=hot;g.fillRect(0,-2,2,1);g.restore();
}
// 열선이 지난 자리에서 순서대로 불길이 솟는다.
function vent(g,x,y,k,s){
  place(g,x,y,0,k);g.scale(s,1);
  poly(g,red,[-11,2,-8,-1,-9,-10,-4,-6,0,-16,2,-5,8,-9,6,-2,10,1]);
  poly(g,gold,[-8,1,-5,-4,-3,-2,0,-11,2,-2,5,-5,4,1]);
  poly(g,hot,[-5,0,0,-6,3,0]);g.restore();
}
X.kind('skyglass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var b=a.end,age=b?v.gclk-b.at:0,t=b?a.launch+age:Math.min(a.launch-.01,v.gclk-a.at);
  var x=a.x,y=a.y,s=a.s,small=M.compactCast(v),still=v.calmN;
  g.save();
  if(!b){
    var lift=still?1:out(t/.36);
    for(var j=-1;j<=1;j+=2)stroke(g,a.ox,a.oy+6,a.ox+j*(7+lift*11),a.oy+4,-5*lift,3,red,hot);
  }
  if(!still&&(!b||b.hits.length)){
    // 원래의 열선과 낙하를 살리되, 타격 뒤 시간은 실제 명중 시점부터 센다.
    if(a.big&&age<.22){
      X.KINDS.sup_dive.draw(g,{x1:x/16-.5,y1:y/16-.25,s:s,go:a.launch,dur:a.launch+.22},t/(a.launch+.22),time,v,a.ox,a.oy);
    }else if(!a.big&&age<.95){
      X.KINDS.sup_eye.draw(g,{s:s,ax:x/16-.5-s*2.3,ay:y/16-.1,bx:x/16-.5+s*2.3,by:y/16-.7,
        t0:a.launch-.04,t1:a.launch+.42,t2:a.launch+.72,dur:a.launch+.95},t/(a.launch+.95),time,v,a.ox,a.oy);
    }
    if(a.big&&b&&!small&&age<1.35){
      X.KINDS.sup_ring.draw(g,{r:42,a:s>0?pi:0,t0:.4,t1:.78,dur:1.35},age/1.35,time,v,x,y);
    }
  }
  if(still){
    g.globalAlpha*=b?sat(1-age/.5):.86;
    if(a.big)poly(g,ice,[x-16,y-21,x-5,y-13,x+2,y+4,x-10,y-4]);
    else for(var n=-1;n<=1;n+=2)stroke(g,a.ox,a.oy+2*n,x+8*n,y,0,3,red,hot);
  }
  if(b&&b.hits.length){
    if(!a.big&&!small&&age<.84)for(var i=0;i<7;i++){
      var r=(age-.063*i)/.4;if(r<0||r>=1)continue;
      vent(g,x+s*(i-3)*11,y+6-i*1.4,.98*sin(pi*r),s);
    }
    var k=still?.68:1-ramp(age/.29);
    if(k)for(var z=0;z<b.hits.length;z++){
      var h=b.hits[z];place(g,h.x,h.y,-.29*s,k);
      poly(g,orange,[-13,0,-3,-2,0,-11,2,-2,12,0,2,2,0,10,-2,2]);
      poly(g,hot,[-8,0,-1,-1,0,-8,1,-1,8,0,0,6]);g.restore();
    }
  }
  g.restore();
}});
// 두 번째 광선이 몸에서 따로 나가지 않도록 지면에 닿을 자리를 먼저 비춘다.
function ground(g,p){
  var a=p.glass;
  if(!a||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
  var k=ramp(p.h),r=10+16*k;
  if(a.big){
    for(var j=-1;j<=1;j+=2){
      stroke(g,a.x-r,a.y+5,a.x+r,a.y+5,14*j,2.7,red,hot);
      stroke(g,a.x+j*(r+8),a.y+7,a.x+j*(r-5),a.y+5,-2,2,ink,ice);
    }
  }else{
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x-a.s*r,a.y+4+s*2,a.x+a.s*r,a.y-2+s*2,-1,2.3,red,gold);
  }
}
M.solo.superman={floor:1,delay:.11,span:1.17,scene:ground,draw:function(g,p,t,v){
  var a=p.glass;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
  // 뒤집힌 땅에서 튄 돌의 열기가 식는다.
  for(var i=0;i<9;i++){
    var r=i*2*pi/9,d=20+39*out(t),h=sin(t*pi)*(14+9*(i%3));
    place(g,a.x+d*cos(r),a.y+5+d*sin(r)*.52-h,r+t*4,.99-t*.68);
    poly(g,ink,[-6,-1,0,-5,5,-3,7,2,1,5,-5,2]);poly(g,rock,[-4,1,1,-3,5,-2,4,2,1,4]);
    poly(g,t<.7?orange:red,[-5,-1,0,-4,5,-3,-1,0,0,2]);
    if(t<.53)poly(g,hot,[-4,-1,0,-3,2,-3,-2,-1]);g.restore();
  }
}};
})(DS);
