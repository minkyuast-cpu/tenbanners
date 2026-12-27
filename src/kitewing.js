// 정평구. 대나무 비거 한 대에서 두 발씩, 세 대가 나란히 나는 진주성에서는 세 발씩.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#17112b',navy='#14366f',blue='#1687e9',sky='#77efff',teal='#087977';
var red='#de3422',wine='#761b35',sun='#ff7021',gold='#ffbf36',wood='#924321';
var ivory='#fff1ae',white='#fffdf5',stone='#72718d',pearl='#d3daf3';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 낙하를 시작할 시각은 실제 기술에서 구한다. 착탄과 보호는 전투의 신호를 기다린다.
function plan(s){
  var T=s.tempo,p=[];
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<T.pieces[i];j++){
    var part=D.ultPart({tempo:T,bi:i,sub:j,at:s.beats});
    p.push(part?part.at:s.beats[i]);
  }
  return p;
}
function read(c,evs,i){
  var a=c.kite;
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||w.gone)continue;
    if(e.t==='hit'&&e.by===c.u.id&&c.ids&&c.ids.indexOf(e.id)>=0){
      a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});
    }
    if(!a.fin||w.u.side!==c.u.side||w.u.dead)continue;
    if(e.t==='buff'&&e.s==='shd'&&e.p>0)a.wards.push({id:e.id,b:w.u.buffs.shd});
    if(e.t==='gauge'&&e.v>0&&e.by===c.u.id)a.gauge[e.id]=e.v;
  }
  if(a.fin&&a.wards.length)c.sfx('shieldUp');
  if(!a.hits.length)return;
  if(a.fin)c.boom('slam').shake(a.big?.26:.14).stop(a.big?.047:.02);
  else if(a.n%(a.big?3:2)===1)c.sfx('slam');
}
D.kiteWing={
  start:function(c,big){
    var v=c.V,o=c.e.from||c.o,end=c.tiles[c.tiles.length-1]||o;
    var x=end[0]-o[0],y=end[1]-o[1],d=Math.hypot(x,y);
    var sched=plan(c.S),len=sched[sched.length-1];
    var a=c.kite={big:big,x:o[0]*16+8,y:o[1]*16+8,dx:d?x/d:c.dx,dy:d?y/d:c.dy,
      len:16*d,plan:sched,total:len,at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,
      broken:c.u._wiS===c.e.sk&&c.u._wiK<.8,times:[],hits:[],wards:[],gauge:Object.create(null)};
    c.readBeat=read;
    c.dim(.21).castPose(big?gold:sky).sfx('wind');
    a.cast=c.v&&c.v.cast;
    if(c.on||c.vis(end[0],end[1]))c.fx('kiteFlight',{a:a,dur:len+.79});
    c.fx('kiteShards',{a:a,dur:len+1.14});
    if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
      var p=v.scenes[i];
      if(p.qid===c.qid&&p.caster===c.u.id){p.kite=a;break;}
    }
  },
  drop:function(c,last){
    var a=c.kite;
    a.n++;a.mark=c.V.gclk;a.times.push(a.mark);a.hits.length=0;a.fin=last;
  },
  cancel:function(c){c.kite.cancel=true;M.cancelPose(c,c.kite);}
};
// 비거의 날개. 대나무 살에 감긴 천을 조각으로 나누고 오른쪽 끝이 내려앉는 고장도 보여 준다.
function foil(g,big,broken,small){
  var c=big?red:blue,k=big?wine:navy,h=big?gold:sky;
  poly(g,ink,[19,0,9,-10,-9,-22,-15,-22,-12,-15,-21,-15,-16,-8,-23,-5,-11,1]);
  poly(g,k,[16,0,8,-9,-9,-20,-13,-20,-10,-13,-19,-13,-14,-7,-20,-5,-10,0]);
  poly(g,c,[14,-1,-10,-18,-7,-10,-16,-11,-10,-7,-12,-2]);
  poly(g,white,[14,-1,-12,-19,-4,-8,-16,-11,-5,-5,-14,-4,0,-1]);
  poly(g,h,[-10,-17,8,-5,-6,-11]);poly(g,h,[-12,-9,5,-3,-7,-6]);
  if(!small){
    stroke(g,15,-1,-11,-19,1,1.7,wood,gold);stroke(g,8,-2,-17,-12,1,1.5,wood,ivory);
    stroke(g,-3,0,-19,-5,.6,1.4,wood,gold);
  }
  if(broken)poly(g,ink,[-12,-16,-5,-10,-8,-9,-4,-3,-12,-10,-9,-11]);
}
function craft(g,big,broken,t,tilt,small,calm){
  var wave=calm?0:sin(t*14);
  if(!small){
    stroke(g,-12,-1,-38,3+wave*4,-6,4,big?red:blue,white);
    stroke(g,-12,1,-35,9-wave*6,2,3,big?gold:sky,ivory);
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s*(.8+.14*wave+.14*s*tilt));
    var torn=broken&&s===1;
    if(torn)g.rotate(-.31+wave*.14);
    foil(g,big,torn,small);g.restore();
  }
  poly(g,ink,[-26,-9,-9,-3,16,-4,26,0,16,4,-9,3,-26,9,-21,0]);
  poly(g,big?red:blue,[-23,-6,-8,-1,-8,1,-23,6,-18,0]);
  poly(g,wood,[-18,-1.3,15,-3,22,0,15,3,-18,1.3]);box(g,-17,-1,34,1.5,gold);
  poly(g,gold,[13,-5,24,0,13,5,16,0]);poly(g,ivory,[13,-5,24,0,16,0]);
  oval(g,1,0,6,5,ink);oval(g,1,0,5,4.3,gold);oval(g,1,0,3.8,3.3,big?red:navy);
  if(broken){
    poly(g,ink,[-4,-3,2,-1,1,1,5,4,-1,1,0,-.5]);
    if(!small)for(var j=0;j<3;j++){
      var u=(t*3+j*.33)%1;
      oval(g,-4-u*26,4+6*u,3-u,2.6-u,stone);
    }
  }else B.spark(g,1,0,3.8,white,1);
}
function track(a,t,v){
  var q=v.calmN?.49:Math.min(1,t/a.total);
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var along=a.len*(a.big?q*(1.4-.4*q):q),horiz=Math.abs(a.dx)>.7;
  var x=a.x+a.dx*along,y=a.y+a.dy*along;
  if(horiz)y+=(a.y-top>45?-1:1)*(39+5*sin(pi*q));
  else x+=(a.x-l>w/2?-1:1)*39;
  var px=horiz?26:25,py=horiz?25:28;
  return [Math.max(l+px,Math.min(l+w-px,x)),Math.max(top+py,Math.min(top+h-py,y))];
}
function rock(g,x,y,r,angle){
  place(g,x,y,angle,r);
  poly(g,ink,[-1,-.1,-.58,-.84,.23,-1,1,-.29,.78,.65,-.12,.99,-.93,.44]);
  poly(g,stone,[-.8,-.1,-.45,-.68,.19,-.8,.76,-.27,.6,.55,-.05,.74,-.72,.35]);
  poly(g,pearl,[-.8,-.1,-.45,-.68,.19,-.8,.44,-.38,0,-.03,-.58,.11]);
  g.restore();
}
// 돌은 한 발씩 직선 위에 떨군다. 타격점은 밑그림과 나눠 맞지 않은 칸에 파편을 남기지 않는다.
function stones(g,a,t,v,small){
  for(var i=a.n;i<a.plan.length;i++){
    var last=i===a.plan.length-1,span=last&&a.big?.174:.14;
    var start=a.plan[i]-span;if(start>t)continue;
    var u=Math.min(.98,Math.max(0,(t-start)/span));
    var pos=track(a,Math.max(0,start),v),d=16+(a.len-16)*i/(a.plan.length-1);
    var x=pos[0]+(a.x+a.dx*d-pos[0])*u,y=pos[1]+(a.y+a.dy*d-pos[1])*u-7*sin(pi*u);
    var r=last&&a.big?9:4.2;
    if(!small)stroke(g,pos[0],pos[1],x,y,4,r*.67,a.big?gold:sky,white);
    rock(g,x,y,r,5*u+i);
  }
}
X.kind('kiteFlight',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  var u=calm?1:out(t/.26),tilt=calm?0:sin(8*t),pos=track(a,t,v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.12)/.55);
    if(!a.fin&&!calm)stones(g,a,t,v,small);
    place(g,pos[0],pos[1],Math.atan2(a.dy,a.dx),.71+.24*u);
    if(a.fin&&!calm){
      var turn=ramp(d/.5);
      g.translate(6*turn,0);g.rotate(-.32*turn);g.scale(1-.36*turn,1-.36*turn);
    }
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        place(g,-20-8*u,s*(9+5*u),s*.13,.46);
        craft(g,true,false,t+.15*s,0,true,calm);g.restore();
      }
    }
    g.rotate(.11*tilt);craft(g,a.big,a.broken,t,tilt,small,calm);
    g.restore();
  }finally{g.restore();}
}});
function debris(g,h,u,i,last,big,small){
  var r=(last?11:7)*(1-u),k=big?gold:sky;
  place(g,h.x,h.y+6,0,1);
  stroke(g,-10,0,10,0,-5,4*(1-u),ink,k);
  for(var j=0;j<(small?2:4);j++){
    var s=j%2?-1:1,x=s*(3+j+4*u),y=-(1+j%3)*2*u;
    stroke(g,0,0,x,y-r*.68,s*3,r*.39,k,white);
    if(!small&&j<2)rock(g,x,y-r*.6,2*(1-u),i+j+u*3);
  }
  g.restore();
}
function ward(g,a,b,v,u){
  var w=v.vu[b.id];
  if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))return;
  var named=v.sel===b.id&&!v.skillPreview;
  place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.85:1);
  if(w.u.buffs.shd===b.b&&b.b&&b.b.t>0&&b.b.p>0){
    var r=6+3*u;
    stroke(g,-r,-3,r,-3,7,6,navy,sky);stroke(g,-r,-2,r,-2,6,2,sky,white);
  }
  if(a.gauge[b.id]){
    var y=-2-u*3;
    poly(g,ink,[-4,y,0,y-5,4,y,0,y+4]);poly(g,gold,[-3,y,0,y-4,3,y,0,y+3]);
    poly(g,ivory,[-3,y,0,y-4,0,y+3]);
  }
  g.restore();
}
X.kind('kiteShards',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var d=v.gclk-a.mark,small=M.compact(v),u=d/(a.fin?.43:.16);
  g.save();
  try{
    if(u<1){
      g.save();g.globalAlpha*=1-ramp((u-.33)/.66);
      for(var i=0;i<a.hits.length;i++)debris(g,a.hits[i],v.calmN?.35:u,a.n,a.fin,a.big,small);
      g.restore();
    }
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.58)/.47);
      for(i=0;i<a.wards.length;i++)ward(g,a,a.wards[i],v,v.calmN?1:out(d/.28));
    }
  }finally{g.restore();}
}});
function lantern(g,x,y,k){
  place(g,x,y,0,k);
  box(g,-3,-7,6,14,ink);box(g,-2,-6,4,12,gold);
  oval(g,0,0,5.6,6,wine);oval(g,0,-.5,4.7,5.5,red);oval(g,0,-.5,3,5,sun);
  oval(g,-.3,-1,1.9,3.9,ivory);g.restore();
}
M.solo.jeongpyeonggu={floor:1,delay:.04,span:1.18,
  scene:function(g,p){if(!p.landed)stroke(g,p.x,p.y+6,p.tx,p.ty+6,2,2,teal,sky);},
  draw:function(g,p,t,v){
    var a=p.kite;if(!a||a.cancel)return;
    var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
    var x=Math.max(l+43,Math.min(l+w-43,a.x+a.dx*a.len*.4));
    var y=Math.max(top+35,Math.min(top+h-10,a.y+46));
    var u=out(t/.5),rise=ramp((t-.26)/.72);
    place(g,x,y+11*(1-u),0,.72+.23*u);
    for(var s=-1;s<=1;s+=2){
      box(g,s>0?11:-41,-7,30,10,ink);
      for(var i=0;i<4;i++){
        box(g,(s>0?11:-41)+i*7.4,-11,6,5,stone);
        box(g,(s>0?11:-41)+i*7.4,-5,6,4,pearl);
      }
      box(g,s*11-2,-21,4,21,wine);box(g,s*11-1,-19,1.8,16,sun);
      lantern(g,s*20,-9-14*rise,.65*u);
      lantern(g,s*(32+3*rise),-7-7*rise,.5*u);
    }
    box(g,-15,-19,30,6,red);box(g,-14,-16,28,2,gold);
    poly(g,ink,[-25,-23,-14,-23,-8,-30,8,-30,14,-23,25,-23,15,-17,-15,-17]);
    poly(g,teal,[-21,-21,-12,-22,-7,-28,7,-28,12,-22,21,-21,14,-19,-14,-19]);
    box(g,-9,-30,18,2,gold);box(g,-12,-22,24,1,sky);
    lantern(g,0,-7,1);g.restore();
  }
};
})(DS);
