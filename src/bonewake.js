// 소용돌이를 따라 잠수하는 뼈물고기. 실제로 소환된 병사에게만 턱과 등지느러미를 남긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,out=P.out,ramp=P.ramp,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var ink='#150f2b',slate='#363064',fin='#8151be',glint='#dc96ff',blood='#c83765',
    bone='#fdf3db',deep='#237079',jade='#5be6c7',amber='#ffcb52',sin=Math.sin,cos=Math.cos,pi=Math.PI;
function alive(a,w){
  return w.u.id===a.raised&&w.u.owner===a.id&&w.u.side===a.side&&w.u.role==='summon'&&w.u.life>0&&!!w.u.wiPop;
}
function equip(c,w){
  var a=c.shoal;
  if(w.u.id!==a.raised)return;
  c.onSpawn=null;
  if(!a.cut&&alive(a,w))M.wearWhile({V:c.V,u:w.u,motionState:a},alive,carry);
}
function snap(c,ev,i){
  var a=c.shoal,b=M.raisedBeat(c,ev,i);
  if(a.raised!=null)c.onSpawn=equip;
  if(!M.visibleCaster(c.V,a)||!c.vis(c.cx,c.cy))return;
  if(a.end==null){c.sfx('dark');if(b.hits.length)c.shake(.13);return;}
  c.boom('boom').light(c.cx,c.cy,a.big?52:39,glint,.74,.4);
  if(b.hits.length){
    c.shake(a.big?.45:.31).stop(a.big?.09:.06);
    if(!c.calm)c.flash(bone,a.big?.08:.05);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('frankenstein',big),{guest:'frankenstein',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'정령 떼를 세 번 감아 올려 소환수에 두 턱 달기':'한입에 물어 올린 뼈를 소환수에게 입히기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.49).castPose(glint).sfx('curse');
      var a=M.bindCast(c,'shoal',snap,{big:big,side:c.u.side,s:c.dx<0?-1:1,beats:[],
        x:c.cx*16+8,y:c.cy*16+10,ox:c.ux*16+8,oy:c.uy*16+8,times:M.beatTimes(c.S)});
      M.windup(c,'rise',c.e.dur,3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('shoalBed',{a:a,dur:c.e.dur+.88});
      c.fx('shoalBite',{a:a,dur:c.e.dur+.84});
    }
  });
});
// 입의 뒤쪽 한 점에 위턱과 아래턱을 붙인다. 앞니가 서로의 틈에 파고든다.
function jaw(g,open,small,raised){
  var crest=raised?jade:glint,scale=raised?deep:fin;
  poly(g,ink,[-12,1,-20,-7,-10,-6,-15,-15,-5,-10,2,-14,0,-5,4,4,-9,7,-15,12]);
  poly(g,scale,[-11,1,-16,-5,-6,-3,-12,-12,-3,-7,0,-11,-2,-3,1,3,-9,4,-13,9]);
  poly(g,crest,[-13,-11,-4,-7,-9,-6,-5,-3]);
  place(g,0,0,.16+open*.83,1);
  poly(g,ink,[-6,1,20,0,25,-5,24,5,16,9,-4,6]);
  poly(g,blood,[-1,2,20,1,23,-2,20,4,4,4]);
  poly(g,scale,[-4,4,19,5,23,1,22,5,15,7,-4,5]);
  poly(g,bone,[6,2,8,-2,9,2,13,2,16,-3,16,2,19,1,23,-4,21,2]);
  g.restore();
  place(g,0,0,-.12-open*.37,1);
  poly(g,ink,[-10,1,-12,-7,-3,-13,12,-10,24,-6,26,3,20,1,17,4,14,0,4,1,-5,5]);
  poly(g,slate,[-8,1,-9,-7,-3,-11,11,-8,22,-5,24,0,15,-3,6,-1,-5,3]);
  poly(g,scale,[-9,-7,-3,-11,11,-8,22,-5,20,-3,6,-6,0,-3,-6,-2]);
  poly(g,crest,[-6,-8,-3,-11,11,-8,20,-5,4,-8,-5,-6]);
  poly(g,bone,[4,-2,23,-3,20,5,18,-1,14,0,12,3,11,-1,6,0]);
  poly(g,ink,[-4,-7,7,-5,5,-1,0,0,-3,-2]);
  poly(g,amber,[-3,-6,6,-5,4,-2,0,-2]);g.fillStyle=ink;g.fillRect(2,-5,1,3);
  if(!small){
    poly(g,bone,[-10,-8,-16,-18,-7,-12,3,-10,-4,-10]);
    poly(g,crest,[-8,-6,-4,-1,-9,-2,-5,2,-10,0]);
  }
  g.restore();
}
function carry(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,l=!calm&&w.lunge,thrust=l?sin(pi*l.t):0,walk=!calm&&(w.t<1||step);
  var hurt=!calm&&pose==='hit',fold=hurt?.5:walk?.26:0,z=.85+.15*ramp(w.u.life);
  if(!front){
    place(g,-3,-6,fold+thrust*.45,z);
    poly(g,ink,[1,4,-7,3,-13,6,-10,-1,-14,-5,-6,-4,-10,-11,-1,-5]);
    poly(g,a.from?deep:fin,[-1,3,-6,1,-11,4,-8,-1,-11,-4,-4,-2,-8,-9,-1,-4]);
    poly(g,a.from?jade:glint,[-9,-10,-3,-5,-7,-6,-3,-2]);g.restore();
    return;
  }
  if(a.big&&!M.compact(v)){
    place(g,-4,-8,-2.73+fold,.27*z);jaw(g,.25,true,!!a.from);g.restore();
  }
  var r=-.72+fold;
  if(l){
    var ang=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-r;
    r+=Math.atan2(sin(ang),cos(ang))*thrust;
  }
  place(g,4+4*thrust,-5,r,z*(a.big?.4:.33));
  jaw(g,calm?.24:l?1-thrust:walk?.38:.14,true,!!a.from);g.restore();
}
// 1차와 2차 물결은 서로 거꾸로 휘고 마지막 나선은 발밑에서 열린다.
X.kind('shoalBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,d=n?v.gclk-a.beats[n-1].at:0,small=M.compactCast(v);
  g.save();
  if(a.end!=null){
    if(d<.79)X.KINDS.geto_burst.draw(g,{s:a.s,r:a.big?64:42,lean:small,dur:.79},
      v.calmN?.45:d/.79,time,v,a.x,a.y+4);
  }else{
    var r=v.calmN?19:9+15*out((v.gclk-a.at)/a.times[0]);
    oval(g,a.x,a.y+2,r,r*.42,ink);
    for(var i=-1;i<=1;i+=2)stroke(g,a.x-r,a.y+2,a.x+r,a.y+2,i*r*.8,5,fin,glint);
  }
  g.restore();
}});
X.kind('shoalBite',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],age=b?v.gclk-b.at:0,t=v.gclk-a.at;
  var still=v.calmN,small=M.compactCast(v),s=n===1?-a.s:a.s;
  var x=a.x,y=a.y,k;
  if(a.end==null||age<.35){
    // 옛 소매와 정령 무리의 궤적을 유지하되 시전이 끝나기 전에 모인다.
    if(!small){
      g.save();
      X.KINDS.geto_man.draw(g,{s:a.s,sz:a.big?.91:.76,dur:p.dur},still?.5:a.end==null?f:Math.max(f,age/.35),time,v,a.ox,a.oy);
      g.restore();
    }
    var go=a.big?a.times[2]+.17:.51;
    if(t<go&&!still){
      g.save();
      X.KINDS.geto_swirl.draw(g,{s:a.s,h:a.big?23:10,n:small?3:a.big?8:5,r:a.big?85:54,
        sz:small?.57:.78,core:a.big?16:8,dur:go,go:go},t/go,time,v,x,y);
      g.restore();
    }
  }
  if(a.end==null){
    var prev=n?a.times[n-1]:0;
    k=still?.67:ramp((t-prev)/(a.times[n]-prev));
    var lift=(1-k)*(a.big?41:23);
    place(g,x-s*(lift+12),y-lift*.56-6,0,a.big?.77+.29*k:.78);
    g.scale(s,1);g.rotate(.4-.3*k);
    jaw(g,still?.37:.15+.85*sin(pi*k),small,false);g.restore();
  }
  if(b&&age<.32){
    k=still?.33:out(age/.32);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(!w||w.u.veil||w.gone)continue;
      stroke(g,h.x+s*10,h.y+3,h.x-s*(3+11*k),h.y-8-7*k,6*s,8*(1-k),blood,bone);
    }
  }
  if(a.end==null||age>.65)return;
  k=still?.43:ramp(age/.65);
  // 지면에서 튀어오른 두 턱은 양옆으로 벌어져 적 이름과 피해 숫자를 비운다.
  for(var j=0;j<=(a.big?1:0);j++){
    s=j?-a.s:a.s;
    var angle=.24+.98*k,r=13+(a.big?36:22)*out(k);
    place(g,x-s*r,y+6+9*sin(pi*k),0,(a.big?1.04:.83)*(1-ramp((k-.45)/.55)));
    g.scale(s,1);g.rotate(angle);
    jaw(g,.85*sin(pi*k),small,false);g.restore();
  }
}});
M.solo.frankenstein={floor:1,delay:.05,span:.76,draw:function(g,p,t,v){
  var a=p.shoal;if(!a||a.cut||v.sim.result)return;
  var w=v.vu[a.raised];if(!w||w.gone||w.u.dead||w.u.veil||!alive(a,w))return;
  var k=ramp(t),x=w.x*16+8,y=w.y*16+8;
  for(var i=-1;i<=1;i+=2){
    var dx=x+i*(5+34*(1-k)),dy=y+5-25*sin(pi*k);
    stroke(g,dx+i*14*(1-k),dy+9,dx,dy,i*6,5*(1-k),slate,a.from?jade:glint);
    place(g,dx,dy,0,.57-.24*k);g.scale(-i,1);g.rotate(1.1*k-.43);
    jaw(g,1-k,true,!!a.from);g.restore();
  }
}};
})(DS);
