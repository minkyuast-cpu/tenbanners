// 바닥의 소용돌이가 두 차례 솟는다. 각성하면 암초가 솟아 두 물기둥을 버티다가 파도와 함께 부서진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#0c1837',shade='#183961',rock='#356376',ridge='#72a290',shell='#dbedba',
    blue='#145aaa',sea='#0485c7',jade='#0dc6c1',ice='#94fff0',white='#f6fff7';
function read(c,ev,i){
  var a=c.surf,e=ev[i],v=c.V,b=M.surfBeat(c,ev,i,salt,kelp);
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  if(e.last)c.boom('water');
  else if(e.t==='beat')c.boom('quakeHit');
  else c.sfx('wind');
  if(v.calmN)return;
  if(e.last)c.wash(blue,a.big?.1:.06,.52).shake(a.big?.48:.31).stop(a.big?.069:.05);
  else if(e.t==='beat')c.shake(.16).stop(.023);
  c.light((a.x-8)/16,(a.y-8)/16,e.last?59:38,ice,e.last?.73:.36,.23);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(ice).sfx('water');
  var a=M.bindCast(c,'surf',read,{big:big,owner:c.u,s:c.u.face<0?-1:1,x:c.ux*16+8,y:c.uy*16+8,
    times:M.beatTimes(c.S),span:c.e.dur,taps:[],wet:[],slow:[],push:[]});
  M.windup(c,big?'sink':'rise',c.S.beats[0],4);
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('wi_doom_namor',{a:a,L:0,dur:a.span+.79});
  c.fx('wi_doom_namor',{a:a,L:1,dur:a.span+.79});
}
D.WI_DOOM_FX.kinds.namor='wi_doom_namor';
D.WI_VFX.doom_namor={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('namor',big),{guest:'namor',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'솟은 암초를 두 물기둥으로 깨고 사방에 파도 보내기':'발밑 소용돌이를 두 번 감아 올려 터뜨리기'});
});
// 젖은 소매 끝의 물과 발목을 붙드는 해초는 따로 사라진다.
function salt(g,a,w,v,front,name,pose,step){
  var hit=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),s=v.calmN?1:step===2?-1:1;
  var t=v.calmN?.3:((v.gclk-a.end.at)*1.6)%1;
  place(g,s*(5+2*hit),-7+7*t*t-hit*3,.46*s*hit,.74+.32*ramp(4*w.u.st.wet.t/w.spray.full));
  poly(g,ink,[-3,-6,1,-3,2,1,0,3,-4,1,-3,-1]);
  poly(g,sea,[-2,-4,0,-2,1,1,-2,2,-3,0]);
  poly(g,ice,[-2,-3,0,-1,-2,1]);oval(g,3,-4,1,1.5,ice);g.restore();
}
function kelp(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===2?-1:step===1?1:0;
  var drag=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-drag*2,walk*.5,.16*walk,.76+.25*ramp(5*w.u.st.slow.t/w.snare.full));
  poly(g,ink,[-10,-6,-5,-5,-2,-2,4,-3,7,-7,8,-2,4,2,-5,2,-8,-2]);
  poly(g,'#119381',[-8,-5,-3,-1,5,-2,7,-5,6,0,0,1,-5,0]);
  stroke(g,5,-1,-11-drag*4,-4-walk,5,2.3,shade,'#b5f279');g.restore();
}
function basalt(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-10,6,-9,-8,-4,-16,6,-18,9,-9,7,-5,11,3,3,9,-4,10]);
  poly(g,shade,[-8,5,-7,-8,-3,-14,5,-16,7,-9,5,-4,9,2,2,7,-3,8]);
  poly(g,rock,[-8,4,-7,-8,-3,-14,1,-9,-3,-3,0,0,-3,8]);
  poly(g,ridge,[-8,-6,-4,-14,5,-16,2,-11,-1,-7]);
  poly(g,shell,[-6,-10,-4,-14,5,-16,-2,-13]);
  poly(g,jade,[-6,4,-2,-1,-3,-4,6,-9,0,-3,1,0]);g.restore();
}
// 수면의 앞뒤 층을 나눠 마지막에 밀리는 적과 피해 숫자 사이로 여백을 남긴다.
function curl(g,x,y,s,w,h,tilt,small){
  place(g,x,y,tilt,1);g.scale(s*w,h);
  poly(g,ink,[-21,0,-12,-8,-8,-25,-5,-34,3,-43,13,-47,24,-45,31,-39,32,-31,26,-23,19,-23,22,-29,14,-30,11,-23,14,-13,23,-6,26,1]);
  poly(g,blue,[-18,-1,-10,-7,-5,-29,2,-40,14,-45,24,-43,29,-38,29,-31,25,-25,23,-26,25,-32,13,-33,9,-24,12,-12,22,-5,23,0]);
  poly(g,sea,[-16,-2,-6,-12,-4,-30,3,-40,15,-44,23,-42,16,-40,9,-33,4,-24,5,-11,-1,-5]);
  poly(g,jade,[-14,-4,-7,-16,-2,-34,9,-42,18,-43,13,-39,7,-37,0,-23,-4,-8]);
  poly(g,ice,[-8,-15,-4,-31,2,-40,13,-45,23,-44,30,-39,30,-32,25,-25,24,-30,19,-36,10,-34,14,-38,7,-36,-1,-28]);
  poly(g,white,[-2,-33,3,-41,13,-46,21,-45,26,-41,31,-40,29,-33,23,-38,19,-37,18,-41,11,-39,7,-40]);
  if(!small){
    stroke(g,23,-36,15,-8,23,4,ice,white);
    stroke(g,-8,0,6,-30,-8,3,jade,ice);
    poly(g,ice,[1,-1,5,-6,9,-21,10,-9,15,-3]);
    poly(g,white,[30,-26,34,-31,35,-27,32,-24]);
  }
  g.restore();
}
function whirl(g,r,t,small){
  g.save();g.scale(1,.54);
  oval(g,0,0,r,r,'rgba(11,39,78,.41)');
  var n=small?3:4;
  for(var i=0;i<n;i++){
    var a=t*5+2*pi*i/n;
    stroke(g,r*cos(a),r*sin(a),-r*.73*cos(a),-r*.73*sin(a),-1.56*r,11,shade,i%2?blue:sea);
    stroke(g,r*cos(a),r*sin(a),-r*.74*cos(a),-r*.74*sin(a),-1.5*r,5,jade,ice);
  }
  g.restore();
}
function flood(g,a,t,d,small,still){
  var big=a.big,k=still?.61:out(t/.54),fall=ramp(d/.38);
  whirl(g,9+(big?44:36)*k,t,small);
  for(var s=-1;s<=1;s+=2){
    var j=s*a.s===1?0:1;
    if(big){
      var lift=still?.78:ramp((t-.15-.38*j)/.42)*(1-fall);
      if(lift>0){
        basalt(g,42*s,-lift*19,-s*(.32+.81*fall),1.22*lift);
        if(!small)basalt(g,56*s,-8*lift,s*.33,.7*lift);
      }
    }
    var p=big?(.58+.14*j+.31*sin(t*7-j*pi)):j?ramp((t-.49)/.42):ramp(t/.5)*(1-ramp((t-.51)/.48));
    var h=(.08+1.22*p*k)*(1-fall);
    if(h>.03)curl(g,(big?37:17)*s,-3,s*(big?-1:1),big?.9:.72,h,s*(.18-.2*k),small);
  }
  if(a.end){
    var q=out(d/.45),r=41+22*q;
    for(s=-1;s<=1;s+=2)stroke(g,-r,0,r,0,s*r*1.26,11*(1-d/.8),blue,ice);
  }
}
function wash(g,a,d,small){
  var k=out(d/.43),z=1-ramp(d/.65);
  for(var s=-1;s<=1;s+=2)curl(g,s*(17+32*k),10+13*k,s,.56*z,(a.big?.88:.58)*z,s*k*.54,small);
  for(var i=0;i<a.push.length;i++){
    var b=a.push[i],q=out(d/.23);
    stroke(g,b.x-a.x,b.y-a.y-7,b.x-a.x+b.dx*q,b.y-a.y-7+b.dy*q,4,6*z,sea,white);
  }
}
X.kind('wi_doom_namor',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,still=v.calmN,small=M.compactCast(v);
  if(still&&a.end||d>=.79)return;
  var t=still?.62:v.gclk-a.at;
  place(g,a.x,a.y+7,0,1);g.globalAlpha*=1-ramp((d-.36)/.43);
  if(!p.L)flood(g,a,t,d,small,still);
  else if(a.end)wash(g,a,d,small);
  g.restore();
  if(!p.L||still||!a.taps.length)return;
  var b=a.taps[a.taps.length-1],q=sat((v.gclk-b.at)/(a.end?.32:.22));
  if(q>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+8,(i%2?1:-1)*.28,(a.end?1:.66)*(1-q*q));
    poly(g,shade,[-8,3,-12,-7,-5,-3,-4,-13,2,-4,8,-8,5,1,0,5]);
    poly(g,ice,[-7,2,-10,-5,-4,-2,-4,-10,1,-2,6,-6,3,1,0,3]);
    poly(g,white,[-3,-5,0,-2,2,1,-2,1]);g.restore();
  }
}});
M.solo.namor={floor:0,delay:.035,span:.72,
  scene:function(g,p){
    var a=p.surf;if(!a||a.cut||a.end||a.owner.veil||a.owner.dead)return;
    var r=10+out(p.t/a.span)*38;
    stroke(g,a.x-r,a.y+6,a.x+r,a.y+6,29,4,blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.surf;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    for(var s=-1;s<=1;s+=2){
      var k=out(t),x=a.x+s*(36+29*k),y=a.y+8;
      basalt(g,x,y-38*sin(pi*t),s*(.34+4*t),.62*(1-t*t));
      curl(g,x,y+8*t,s,.72*sin(pi*t),1.2*sin(pi*t),s*t*.29,false);
      for(var i=0;i<5;i++)oval(g,x+s*k*(8+3*i),y-(18+8*i)*sin(pi*t),2-t,3-t,white);
    }
  }
};
})(DS);
