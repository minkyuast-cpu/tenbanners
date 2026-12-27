// 레오니다스. 테르모필레는 방패 틈에 창을 세우고 각성은 붉은 깃창 아래로 방패를 모은다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#19172b',wine='#712038',red='#e33135',rust='#933e1c',gold='#ffc34a',ivory='#fff1ac';
var blue='#163754',jade='#0a7184',ice='#affffc',white='#fffefa';
// 두 번의 판정 사이에 진형이 바뀌거나 더 강한 강화가 있어도 실제로 받은 것만 남긴다.
function read(c,events,i){
  var a=c.shieldWall,e,w;
  while(++i<events.length){
    e=events[i];
    if(e.t==='beat'||e.t==='ultPulse'||e.t==='seqEnd'||e.t==='skill'||e.t==='atk')break;
    if(e.t==='taunt'&&e.id===c.u.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if(e.t!=='buff'||!(e.p>0)||(e.s!=='def'&&e.s!=='ctr'&&e.s!=='atk')||c.ids.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(w&&w.u.side===c.u.side&&!w.u.dead&&!w.u.veil){
      a[e.s].push({id:e.id,buff:w.u.buffs[e.s],t:c.V.sim.t});
    }
  }
}
D.shieldWall={
  start:function(c,big){
    var v=c.V,a=c.shieldWall={x:c.ux,y:c.uy,id:c.u.id,big:big,at:v.gclk,mark:v.gclk,
      n:0,fin:false,cancel:false,foes:[],def:[],ctr:[],atk:[]};
    c.readBeat=read;
    c.dim(big?.29:.36).castPose(big?gold:ice).sfx(big?'shout':'shieldUp');
    a.cast=c.v&&c.v.cast;
    c.fx('leonidas_wall',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.24});
  },
  ready:function(c,last){
    var a=c.shieldWall;
    a.mark=c.V.gclk;a.n++;a.fin=last;
    if(last)c.boom(a.big?'shieldSlam':'guard');
  },
  cancel:function(c){
    var a=c.shieldWall;a.cancel=true;
    if(c.v&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
// 테를 두른 원판. 한쪽에 빛이 모이고 람다 문양의 양 날이 서로 다른 빛을 받는다.
function shield(g,x,y,q,k,big,small){
  place(g,x,y,0,k);
  g.scale(q,1);
  oval(g,0,0,14,14,ink);oval(g,0,0,12.9,12.9,rust);
  oval(g,-.4,-.8,12.3,12.2,gold);oval(g,-1,-1.6,11.4,11.2,ivory);
  oval(g,0,0,10.8,10.8,ink);oval(g,0,0,9.7,9.7,big?wine:blue);
  oval(g,-1,-1.5,8.4,8.1,big?red:jade);
  if(!small)for(var i=0;i<12;i++){
    var r=pi*i/6;
    oval(g,11.7*cos(r),11.7*sin(r),.73,.73,i<6?ivory:rust);
  }
  poly(g,ink,[-8,6,0,-9,8,6,3,6,0,-1,-3,6]);
  poly(g,gold,[-7,5,0,-9,7,5,3.5,5,0,-3,-3.5,5]);
  poly(g,white,[-7,5,0,-9,0,-3,-3.5,5]);
  oval(g,0,4,1.6,1.6,ivory);
  g.restore();
}
function lance(g,x,y,angle,k,big,wind){
  place(g,x,y,angle,k);
  g.fillStyle=ink;g.fillRect(-1.8,-33,3.6,36);
  g.fillStyle=rust;g.fillRect(-1,-32,2,34);
  g.fillStyle=gold;g.fillRect(-1,-32,.75,33);
  if(big){
    poly(g,wine,[0,-30,14,-32+wind,23,-27+wind,16,-26+wind,21,-22+wind,0,-23]);
    poly(g,red,[0,-30,14,-32+wind,23,-27+wind,14,-28+wind,0,-24]);
    poly(g,gold,[0,-30,13,-32+wind,16,-30+wind,0,-28]);
  }
  poly(g,ink,[0,-49,4.8,-35,0,-30,-4.8,-35]);
  poly(g,big?gold:ice,[0,-46,3.5,-35,0,-32,-3.5,-35]);
  poly(g,white,[0,-46,0,-33,-3.5,-35]);
  g.fillStyle=gold;g.fillRect(-2,-32,4,2);g.fillRect(-2,-29,4,1);
  g.restore();
}
// 되치기 강화는 대기 상태다. 맞받은 순간에만 실제 상대를 향해 창끝이 튀어나온다.
function signs(g,a,v,s){
  var i,w,u,x,y,dx,dy,b,t;
  for(i=0;i<a.foes.length;i++){
    w=v.vu[a.foes[i]];
    if(!w||w.u.dead||w.u.veil||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    dx=w.x-a.x;dy=w.y-a.y;
    place(g,dx*16,dy*16+6,Math.atan2(dy,dx),1);
    poly(g,red,[-4,0,1,-4,3,-4,0,0,3,4,1,4]);
    poly(g,ivory,[-5,0,0,-4,-2,0,0,4]);
    g.restore();
  }
  for(var n=0;n<3;n++){
    var key=n===0?'def':n===1?'atk':'ctr',list=a[key];
    for(i=0;i<list.length;i++){
      b=list[i];w=v.vu[b.id];
      if(!w||w.u.dead||w.u.veil||w.u.buffs[key]!==b.buff)continue;
      u=w.u;x=(w.x-a.x)*16;y=(w.y-a.y)*16+7;
      if(n===0){
        stroke(g,x-9,y-2,x+9,y-2,7,5,blue,ice);
        stroke(g,x-8,y-2,x+8,y-2,6,2,ice,white);
      }else if(n===1){
        for(var j=-1;j<=1;j+=2)stroke(g,x+j*4,y,x+j*11,y-9,-2*j,4,red,gold);
      }else{
        poly(g,gold,[x-3,y+1,x,y-3,x+3,y+1,x,y+4]);
        if(s||u.ctrT==null||u.ctrT<b.t||!w.lunge)continue;
        t=(v.sim.t-u.ctrT)/.22;
        if(t>=0&&t<1){
          place(g,x,y-6,Math.atan2(w.lunge.dy,w.lunge.dx),1);
          var h=10+9*sin(pi*t);
          stroke(g,0,0,h,0,0,5,gold,white);
          poly(g,white,[h+3,0,h-5,-3,h-3,0,h-5,3]);
          g.restore();
        }
      }
    }
  }
}
D.skfx.kind('leonidas_wall',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.n)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var t=v.gclk-a.at,d=v.gclk-a.mark,big=a.big;
  var lock=calm?1:out((big?d:t)/.23),lift=calm?1:out((big?t:d)/.25);
  var end=calm||!a.fin?0:ramp((d-.68)/.46);
  g.save();
  try{
    g.translate(x,y);
    g.globalAlpha*=1-ramp((f-.72)/.28);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      if(a.atk.length){
        var wind=calm?0:sin(15*t)*3;
        stroke(g,9,28,72,-10+wind,32+wind,14,wine,red);
        stroke(g,11,32,72,-10+wind,27+wind,3,gold,ivory);
      }
      if(a.ctr.length){
        if(big){
          for(var i=small?0:2;i>=0;i--){
            lance(g,34+i*5,24-i*4,-.25+.3*i+.52*(1-lift)+.34*end,
              (.53+.47*lift)*(1-.11*i)*(1-.45*end),i===0&&!!a.atk.length,wind);
          }
        }else lance(g,16,29,.81+.42*(1-lift),(.25+.71*lift)*(1-.65*end),false,0);
      }
      if(a.def.length){
        if(big&&!small)shield(g,45+14*(1-lock),13+10*end,.73,.73,true,small);
        shield(g,(big?32:20)+23*(1-lock)+6*end,big?21:25,.85,.84-.25*end,big,small);
        if(big)shield(g,18+32*(1-lock),27+5*end,.86,.85-.23*end,true,small);
      }
      g.restore();
    }
    if(a.def.length)shield(g,0,28+2*(1-lock),.92,(big?1.1:.93)-.17*(1-lock)-.22*end,big,small);
    signs(g,a,v,calm);
  }finally{g.restore();}
}});
M.solo.leonidas={floor:1,delay:.07,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    for(var s=-1;s<=1;s+=2){
      var h=out(p.h),r=24+h*23;
      stroke(g,x+s*9,y+27,x+s*r,y+19,-s*8,5,p.aw?red:jade,p.aw?gold:ice);
    }
  },
  // 방패가 잠긴 자리에서 두 월계 가지가 위로 뻗는다. 끝의 잎은 붉은 매듭으로 접힌다.
  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,u=out(t/.7),k=ramp((t-.59)/.41);
    for(var s=-1;s<=1;s+=2){
      place(g,x,y,0,1);g.scale(s,1);
      var px=19,py=31;
      for(var i=1;i<=16;i++){
        var q=i/16*u,b=2.82*q+.32,xx=58*sin(b),yy=32*cos(b);
        stroke(g,px,py,xx,yy,0,2.7,gold,ivory);
        if(i>4){
          var a=b+(i%2?.73:-.43),len=(7+3*sin(q*pi))*u;
          stroke(g,xx,yy,xx+cos(a)*len,yy-sin(a)*len,1,4.7*(1-.5*k),gold,ivory);
        }
        px=xx;py=yy;
      }
      stroke(g,0,-32,26*k,-39+8*k,7,10*k,wine,red);
      g.restore();
    }
  }
};
})(DS);
