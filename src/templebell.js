// 서산대사. 풍경은 방어가 먼저, 눈 덮인 산문은 회복과 되치기가 먼저다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#16132d',jade='#0c8778',mint='#86ffdc',pine='#164450',sea='#177786',snow='#d6f7ff';
var ochre='#a35429',gold='#ffca4c',ivory='#fffac1',red='#db3527',wine='#6a1b36',pink='#ff89b5';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 각성의 세 번째 칸에는 회복만 닿는다. 방어와 되치기는 각각 다른 시각에 두 칸 안에서 받은 사람만 남긴다.
function read(c,events,i){
  var a=c.bell,now=c.V.gclk,aura=false;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='aura'){aura=e.id===c.u.id;continue;}
    if(e.t!=='heal'&&e.t!=='buff')continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.side!==c.u.side||w.u.veil||w.u.dead)continue;
    if(e.t==='heal'){
      if(aura&&e.v>0&&!e.drain)a.heals.push({id:e.id,at:now});
    }else if((e.s==='def'||e.s==='ctr')&&e.p>0&&c.ids&&c.ids.indexOf(e.id)>=0){
      a[e.s].push({id:e.id,at:now,time:c.V.sim.t,buff:w.u.buffs[e.s]});
    }
  }
}
function chime(c,last){
  var a=c.bell;
  a.n++;a.fin=last;a.mark=c.V.gclk;
  if(last===a.big)c.sfx('shieldUp').light(c.ux,c.uy,26,gold,.41,.33);
  else c.sfx('runeTick').light(c.ux,c.uy,31,mint,.42,.36);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seosan',big),{tier:big?5:4,guest:'seosan',own:1,
    motion:big?'눈 덮인 절의 문이 열리고 연등이 떠오른다':'풍경 아래 물고기가 바람을 가른다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(.32).castPose(big?mint:gold);
      var v=c.V,dur=c.S.beats[0]+1.24;
      var a=c.bell={big:big,side:c.u.side,sign:c.u.face<0?-1:1,
        x:c.ux*16+8,y:c.uy*16+8,at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,
        heals:[],def:[],ctr:[],cast:c.v&&c.v.cast};
      c.fx('templeBell',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('bellKnots',{a:a,dur:dur});
    },
    pulse:function(c){chime(c,false);},beat:function(c,i,last){chime(c,last);},
    cancel:function(c){
      var a=c.bell;a.cancel=true;
      M.cancelPose(c,a);
    }
  });
});
// 골짜기의 빈 쪽을 택해 숫자를 피한다. 도감 양쪽은 기와 끝과 풍경의 꼬리까지 남겨 둔다.
function seat(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  if((s>0?l+w-x:x-l)<85)s=-s;
  return [Math.max(l+29,Math.min(l+w-29,x+64*s)),Math.max(t+39,Math.min(t+h-32,y-4)),s];
}
function petal(g,x,y,r,rot,c,h){
  place(g,x,y,rot,r);
  poly(g,c,[0,0,-.34,-.43,-.28,-.7,0,-1,.28,-.7,.34,-.43]);
  poly(g,h,[0,-.11,-.18,-.51,0,-.92,.08,-.59]);g.restore();
}
function lotus(g,x,y,r,f){
  place(g,x,y,0,r);
  for(var i=-2;i<=2;i++)petal(g,0,0,1-Math.abs(i)*.06,i*(.19+.54*f),i%2?red:pink,ivory);
  stroke(g,-1,0,-1.22,-.26,.09,.36,jade,mint);
  stroke(g,1,0,1.22,-.26,-.09,.36,jade,mint);
  oval(g,0,0,.69,.17,gold);g.restore();
}
function bead(g,x,y,r,c,h){
  oval(g,x,y,r+.7,r+.7,ink);oval(g,x,y,r,r,c);oval(g,x-.28*r,y-.26*r,r*.44,r*.44,h);
}
// 바람판과 추는 길이가 달라 따로 흔들린다. 몸체에는 빛이 닿는 쪽만 가늘게 새긴다.
function windBell(g,t,d,fin,small,calm){
  var swing=calm?0:.32*sin(10*t)*Math.exp(-2*t)+(fin?.43*sin(12*d)*Math.exp(-2*d):0);
  place(g,0,-24,-.39*swing,1);
  B.ring(g,0,-2,4.1,2,wine,1);B.ring(g,0,-2,3.7,1,gold,1);
  bead(g,0,3,3,red,ivory);
  poly(g,ink,[-5,4,-12,9,-14,21,-18,26,18,26,14,21,12,9,5,4]);
  poly(g,ochre,[-4,5,-11,10,-13,22,-16,25,16,25,13,22,11,10,4,5]);
  poly(g,pine,[-5,7,-10,11,-12,21,11,21,9,11,4,7]);
  poly(g,jade,[-4,7,-9,11,-10,21,3,21,4,11,2,7]);
  box(g,-10,10,20,1.3,gold);box(g,-13,21,26,1.7,gold);
  if(!small)for(var i=-2;i<=2;i++)petal(g,i*4,20,7,i*.2,i?gold:ivory,ivory);
  else lotus(g,0,19,6,.7);
  oval(g,0,26,18,4,ink);oval(g,0,26,16.8,3.2,gold);oval(g,0,26,14.8,2.2,wine);
  place(g,0,26,swing*1.9,1);
  B.line(g,0,0,0,15,1.2,gold,1);bead(g,0,4,2.5,red,ivory);
  place(g,0,17,swing*.7,1);
  poly(g,ink,[-14,-6,-7,-2,-2,-5,5,-5,12,0,6,5,-1,5,-7,2,-14,6,-12,0]);
  poly(g,gold,[-13,-4,-6,-1,-2,-4,5,-4,11,0,5,4,-1,4,-7,1,-13,4,-11,0]);
  poly(g,red,[-6,0,1,-3,-1,2]);oval(g,6,-1,1.3,1.3,ink);
  stroke(g,4,3,-4,1,3,2,ochre,ivory);g.restore();g.restore();g.restore();
}
function roof(g,y,k,small){
  place(g,0,y,0,k);
  poly(g,ink,[-29,-4,-21,-1,-8,-5,0,-11,8,-5,21,-1,29,-4,24,4,17,7,-17,7,-24,4]);
  poly(g,pine,[-27,-2,-19,0,-7,-4,0,-9,7,-4,19,0,27,-2,23,3,15,5,-15,5,-23,3]);
  if(!small)for(var i=-4;i<=4;i++)B.line(g,i*3,-6+Math.abs(i)*1.6,i*5,4,.94,sea,1);
  poly(g,snow,[-28,-3,-20,-1,-9,-5,0,-10,9,-5,20,-1,28,-3,23,1,17,1,0,-6,-17,1,-23,1]);
  box(g,-19,4,38,2,jade);box(g,-16,6,32,1,gold);
  bead(g,0,-9,2.2,gold,ivory);g.restore();
}
function gate(g,t,d,fin,small,calm,lift){
  var open=calm?1:out(t/.35),close=fin?(calm?1:out(d/.37)):0;
  oval(g,0,23,26,4,ink);box(g,-22,19,44,4,sea);box(g,-20,18,40,2,snow);
  for(var j=-1;j<=1;j+=2){
    place(g,j*15,0,0,1);
    box(g,-4,-10,8,28,ink);box(g,-3,-10,6,28,wine);box(g,-2,-10,3,27,red);
    box(g,-4,14,8,4,ochre);box(g,-4,14,8,1.3,gold);
    box(g,-4,-9,8,4,jade);box(g,-4,-8,8,1.4,mint);
    place(g,j*7,-10,calm?0:.25*sin(t*10-j*.4),1);
    box(g,-.6,0,1.2,11,ivory);bead(g,0,6,3.5,red,gold);box(g,-1,10,2,4,red);g.restore();
    g.restore();
  }
  box(g,-18,-20,36,9,wine);box(g,-15,-18,30,4,red);
  if(!small)for(var i=-3;i<=3;i++)box(g,i*4-1,-19,2,6,gold);
  roof(g,-19-3*open,.73,small);roof(g,-12,1,small);
  // 회복 바람으로 열린 문은 방어가 들어온 다음에만 금빛 빗장을 건다.
  for(j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    var width=10-8*open;
    box(g,11-width,-5,width,22,ochre);box(g,10-width,-5,1,22,gold);
    if(close>0){
      box(g,11*(1-close),12,11*close,3,ochre);
      box(g,11*(1-close),12,11*close,1,gold);
    }
    g.restore();
  }
  // 끝동작을 생략하는 절약 모드에서도 문 안에 켜진 연등 하나는 떠오른다.
  lotus(g,0,11-23*lift,10,open);
  if(close>0)bead(g,0,14,2.6*close,gold,ivory);
}
function live(v,a,b,k){
  var w=v.vu[b.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))return;
  if(k&&(!b.buff||b.buff.t<=0||w.u.buffs[k]!==b.buff))return;
  return w;
}
X.kind('templeBell',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  var loc=seat(v,a.x,a.y,a.sign),x=loc[0],y=loc[1],i,b,w;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.58)/.51);
    if(!small)for(i=0;i<a.heals.length&&i<8;i++){
      b=a.heals[i];w=live(v,a,b);
      var age=v.gclk-b.at;if(!w||age>.56)continue;
      var tx=w.x*16+8,ty=w.y*16+14;
      stroke(g,x,y+12,tx,ty,(i%2?-1:1)*18,5*(1-ramp(age/.56)),jade,mint);
    }
    place(g,x,y,0,calm?1:.73+.27*out(t/.24));g.scale(-loc[2],1);
    var lift=a.fin&&!calm&&(v.lite||v.lowFx)&&!D.direction.finishPreview(v)?ramp((d-.24)/.55):0;
    if(a.big)gate(g,t,d,a.fin,small,calm,lift);
    else windBell(g,t,d,a.fin,small,calm);
    g.restore();
  }finally{g.restore();}
}});
// 받자마자 발치에 방어 띠를 매고 되치기는 붉은 매듭으로 표시한다. 실제 되칠 때에만 적 쪽으로 푼다.
X.kind('bellKnots',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=M.compact(v);
  var d=v.gclk-a.mark,i,j,k,b,w,u;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.55)/.38);
    for(j=0;j<3;j++){
      k=j===0?'heals':j===1?'def':'ctr';
      for(i=0;i<a[k].length;i++){
        b=a[k][i];w=live(v,a,b,j?k:null);if(!w)continue;
        var named=v.sel===b.id&&!v.skillPreview,at=v.gclk-b.at;
        place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.82:1);
        u=calm?1:out(at/.25);
        if(j===0){
          g.globalAlpha*=1-ramp((at-.28)/.36);
          for(var s=-1;s<=1;s+=2)petal(g,s*5,0,5+5*u,s*.47,jade,mint);
        }else if(j===1){
          stroke(g,-6-u*2,-2,6+u*2,-2,6,5,ochre,gold);
          stroke(g,-6,-2,6,-2,5,1.7,gold,ivory);
        }else{
          bead(g,0,1,2.5,red,ivory);
          if(!small&&w.lunge&&w.u.ctrT!=null&&w.u.ctrT>=b.time){
            var age=(v.sim.t-w.u.ctrT)/.22;
            if(age>=0&&age<1){
              place(g,named?-12:0,named?-2:-6,Math.atan2(w.lunge.dy,w.lunge.dx),1);
              stroke(g,2,0,17,0,-8*(1-age),6*(1-age),red,gold);g.restore();
            }
          }
        }
        g.restore();
      }
    }
  }finally{g.restore();}
}});
M.solo.seosan={floor:1,delay:.12,span:1.12,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-9,p.y+5,p.x+9,p.y+5,7,2,jade,mint);},
  draw:function(g,p,t,v){
    var loc=seat(v,p.from[0]*16+8,p.from[1]*16+8,cos(p.a)<0?-1:1);
    var rise=ramp((t-.16)/.8),sway=sin(2*pi*t);
    place(g,loc[0]+sway*3,loc[1]+10-rise*29,sway*.1,1);
    for(var i=0;i<8;i++){
      var h=i*pi/4+t*.86,r=16+8*rise;
      B.spark(g,cos(h)*r,sin(h)*r+5*rise,1.6+i%3*.53,snow,.94);
    }
    var k=out(t/.47);
    box(g,-.6,0,1.2,10*k,gold);bead(g,0,7*k,1.6,red,ivory);
    stroke(g,0,7*k,sway*4,16*k,2,3,red,gold);
    oval(g,0,-4,7*k,8*k,ivory);lotus(g,0,0,10+5*k,1-rise*.55);
    B.spark(g,0,-7,4+2*k,ivory,1);g.restore();
  }
};
})(DS);
