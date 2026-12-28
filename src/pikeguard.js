// 오코예. 긴 창과 창에 감긴 비단은 서로 다른 속도로 멈춘다. 멈춘 자리에서 쇠붙이가 펴져 몸을 지킨다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#190f29',plum='#49245e',violet='#9654ff',lilac='#e7caff',silver='#92bbdc',white='#fffdf0';
var wine='#791332',red='#df2141',coral='#ff7451',copper='#aa5628',gold='#ffbd47',sun='#fff090';
function read(c,ev,i){
  var a=c.pikeGuard,e=ev[i],v=c.V,ids=e.ids||[],h={at:v.gclk,hits:[]};
  a.taps.push(h);
  while(++i<ev.length){
    var k=ev[i];if(M.beatBoundary(k.t))break;
    var w=v.vu[k.id];
    if(k.t==='hit'&&k.by===a.id&&k.type!=='reflect'&&k.v>0&&ids.indexOf(k.id)>=0&&w&&!w.gone&&!w.u.veil)
      h.hits.push({x:w.x*16+8,y:w.y*16+8,id:k.id});
    if(!e.last||k.id!==a.id)continue;
    if(k.t==='buff'&&k.s==='def'&&k.p>0&&c.u.buffs.def&&c.u.buffs.def.p===k.p){
      a.def=c.u.buffs.def;M.wear(c,'def',guard);
    }
    if(k.t==='taunt'&&k.sk&&!k.g&&k.ids)a.call=k.ids.slice();
    // 창끝은 마지막 칸까지 가지만 발은 빈칸에서 멈춘다. 막히면 제자리에 세운다.
    if(k.t==='leap'&&k.dash)a.land=[k.x*16+8,k.y*16+8];
  }
  if(e.last){
    a.end=h;
    if(!a.land)a.land=[e.from[0]*16+8,e.from[1]*16+8];
    if(h.hits.length){
      c.boom('charge').shake(a.big?.34:.22).stop(a.big?.063:.044);
      if(!c.calm)c.light(c.cx,c.cy,34,lilac,.6,.23);
    }
    if(a.def)c.at(.29,function(){if(!a.cut&&!c.u.dead&&c.u.buffs.def===a.def&&a.def.t>0)c.boom('shieldSlam');});
  }else if(h.hits.length&&a.sound!==h.at){
    c.sfx(a.taps.length===2?'swoosh':'sword');a.sound=h.at;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('okoye',big),{guest:'okoye',tier:big?5:4,own:1,
    motion:big?'세 번 찌르고 길을 뚫어 방패 펼치기':'한 번에 뚫고 창을 세워 지키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.84:.39).castPose(big?lilac:sun).sfx('whirl');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f;
      var dx=to[0]-f[0],dy=to[1]-f[1],s=dx?Math.sign(dx):c.u.face<0?-1:1;
      var a=M.bindCast(c,'pikeGuard',read,{big:big,x:f[0]*16+8,y:f[1]*16+8,s:s,
        angle:Math.atan2(dy,Math.abs(dx)),len:Math.hypot(dx,dy)*16,times:M.beatTimes(c.S),taps:[],call:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('pikeRush',{a:a,dur:c.e.dur+1.04});
        c.fx('pikeShard',{a:a,dur:c.e.dur+.81});
      }
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.16,-.15,.86,0,.14,.15,0,1,-.14,.15,-.86,0,-.15,-.15]);g.restore();
}
// 두 갈래 비단. 접힌 안쪽은 어둡게, 금실은 접힌 모서리에서 한 번 끊는다.
function silk(g,t,q,big){
  var a=sin(t)*4,b=sin(t-1)*5;
  poly(g,ink,[-20,1,-37,7+a,-51,3+b,-68,10+b,-62,3+b,-71,2+b,-51,-5+b,-36,-1+a,-20,-4]);
  poly(g,wine,[-21,0,-37,6+a,-51,2+b,-65,8+b,-60,2+b,-68,2+b,-51,-4+b,-36,a,-21,-3]);
  poly(g,red,[-21,-2,-35,5+a,-47,1+b,-62,4+b,-60,1+b,-67,2+b,-51,-4+b,-36,a]);
  poly(g,coral,[-21,-2,-34,2+a,-51,-1+b,-66,2+b,-51,-4+b,-36,a]);
  if(big){
    stroke(g,-22,1,-56,11+q*8,-2+a,6,wine,red);
    stroke(g,-22,1,-56,11+q*8,-2+a,2,copper,sun);
  }
  poly(g,gold,[-37,a,-50,-3+b,-57,b,-50,-1+b]);
  poly(g,sun,[-21,-3,-36,1+a,-38,a]);
}
function head(g,big,hot){
  var light=big?lilac:silver;
  poly(g,ink,[-25,0,-29,-7,-16,-8,-8,-5,3,0,-8,5,-16,8,-29,7]);
  poly(g,big?violet:plum,[-23,0,-27,-6,-16,-7,1,0,-16,7,-27,6]);
  poly(g,light,[-25,-5,-16,-7,1,0,-17,0]);
  poly(g,white,[-26,-6,-16,-7,1,0,-16,-5]);
  poly(g,light,[-23,4,-16,5,0,0,-15,7,-26,6]);
  poly(g,ink,[-24,0,-18,-3,-4,0,-18,3]);
  poly(g,hot?white:gold,[-24,0,-18,-1.8,-5,0,-18,1.8]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    if(big){
      poly(g,ink,[-23,4,-27,10,-17,11,-38,14,-33,7,-35,4]);
      poly(g,copper,[-24,5,-29,11,-23,11,-36,13,-32,7]);
      poly(g,gold,[-25,5,-33,9,-36,13,-31,11]);
      poly(g,sun,[-25,5,-30,7,-36,13,-32,7]);
    }
    poly(g,gold,[-17,0,-26,5,-23,0]);g.restore();
  }
}
function pike(g,t,k,big,small){
  g.fillStyle=ink;g.fillRect(-75,-2.6,55,5.2);
  g.fillStyle=plum;g.fillRect(-74,-1.5,52,3);
  g.fillStyle=silver;g.fillRect(-74,-1.5,52,1);
  poly(g,ink,[-82,0,-74,-4,-70,0,-74,4]);
  poly(g,gold,[-80,0,-74,-3,-71,0,-74,3]);
  for(var j=0;j<4;j++){
    var x=-68+j*4;
    poly(g,j%2?red:gold,[x,-2,x+2,-2,x+4,2,x+2,2]);
  }
  if(!small)silk(g,t,k,big);
  head(g,big,k>.75);
  g.fillStyle=ink;g.fillRect(-30,-4,8,8);
  g.fillStyle=gold;g.fillRect(-29,-3,6,6);
  g.fillStyle=sun;g.fillRect(-29,-3,6,1.4);
  poly(g,red,[-29,0,-26,-3,-23,0,-26,3]);
  if(!small)glint(g,-16,-6,2+4*k,white);
}
// 날을 세운 방패의 굽은 금테와 세공. 같은 조각을 마지막에 팔 앞으로 접는다.
function plate(g,big,small){
  poly(g,ink,[0,-16,8,-9,7,5,0,15,-7,5,-8,-9]);
  poly(g,copper,[0,-14,7,-8,6,5,0,13,-6,5,-7,-8]);
  poly(g,gold,[0,-14,7,-8,5,-4,0,13,-6,5,-7,-8]);
  poly(g,sun,[0,-14,7,-8,0,-11,-6,-5,-6,3,-7,-8]);
  poly(g,ink,[0,-11,5.6,-6,4.7,4,0,10,-4.7,4,-5.6,-6]);
  poly(g,big?plum:wine,[0,-9,4.6,-5,4,4,0,9,-4,4,-4.6,-5]);
  poly(g,big?violet:red,[0,-9,0,9,-4,3,-4.6,-5]);
  poly(g,gold,[-5,-5,0,-2,5,-5,0,5]);
  poly(g,sun,[-5,-5,0,-2,0,5]);
  if(!small){
    glint(g,0,-6,2,white);
    g.fillStyle=white;g.fillRect(-5,3,1.6,1.6);g.fillRect(3.5,3,1.6,1.6);
  }
}
function lane(g,a){
  g.save();g.translate(a.x,a.y);g.scale(a.s,1);g.rotate(a.angle);
}
// 세 번 짧게 내지르고 넷째에 창을 거뒀다가 창끝까지 다시 뻗는다.
X.kind('pikeRush',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,big=a.big,n=a.taps.length,fin=a.end;
  var t=v.gclk-a.at,d=fin?v.gclk-fin.at:0;
  if(d>.89)return;
  var start=n?a.times[n-1]:0,k=fin?1:still?.62:ramp((t-start)/(a.times[n]-start));
  var hold=n&&!fin?sin(pi*k):0,reach=a.len+3,tip=n?reach-hold*reach*(n===3?.79:.36):20+(reach-20)*k;
  var y=5+(still?0:(n%2?-1:1)*hold*2);
  var turn=fin?(still?1:ramp((d-.06)/.26)):0,fade=1-ramp((d-.49)/.39);
  var z=(small?.56:big?.87:.77)*(1-.26*turn);
  lane(g,a);
  g.globalAlpha*=fade*(1-turn);
  if(turn<1){
    stroke(g,0,y,tip,y,0,big?7:5,ink,plum);
    stroke(g,0,y,tip,y,0,big?4:3,big?violet:silver,white);
    if(!small&&big)stroke(g,-3,y+5,tip-12,y,7,3,plum,lilac);
  }
  g.restore();
  var dx=Math.cos(a.angle),dy0=sin(a.angle),x=(tip*dx-y*dy0)*a.s,yy=tip*dy0+y*dx;
  if(fin){
    x+=(a.land[0]-a.x+a.s*10-x)*turn;
    yy+=(a.land[1]-a.y+7-yy)*turn-80*z*sin(pi*.5*turn);
  }
  place(g,a.x+x,a.y+yy,0,z);
  g.scale(a.s,1);g.rotate(a.angle*(1-turn)-pi*.5*turn);
  g.globalAlpha*=fade;
  pike(g,still?0:t*18,fin?1-turn:k,big,small);g.restore();
  if(!fin||d<.25)return;
  var j=still?.25:out((d-.25)/.38);
  place(g,a.land[0]+a.s*10,a.land[1]+7,0,1);g.globalAlpha*=fade*(1-j);
  for(var s=-1;s<=1;s+=2){
    g.scale(-1,1);
    poly(g,ink,[0,0,7,-2,10,1,25*j+5,0,10,4,6,1]);
    stroke(g,0,0,8+15*j,-1,-6,3,violet,white);
    if(!small)glint(g,6+8*j,-3-13*j,3,gold);
  }
  g.restore();
}});
// 1틱에 여러 박자가 와도 부딪힌 자리마다 가장 최근의 날을 한 벌만 그린다.
X.kind('pikeShard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length,h=a.taps[n-1];
  if(!n)return;
  var d=v.gclk-h.at,fin=h===a.end,span=fin?.34:.15;
  if(d<span)for(var i=0;i<h.hits.length;i++){
    var hit=h.hits[i],k=still?.2:ramp(d/span);
    place(g,hit.x,hit.y,0,(small?.5:.8)*(fin?1:.83));g.scale(a.s,1);g.rotate(a.angle);
    g.globalAlpha*=1-k;
    poly(g,ink,[0,2,2,-4,10,-10,7,-3,12,-5,3,3]);
    poly(g,a.big?lilac:sun,[1,1,3,-4,9,-8,5,-1,10,-4,3,2]);
    if(!small){
      stroke(g,1,1,9+9*k,-12-3*k,1,3,violet,white);
      if(fin)stroke(g,1,0,5+5*k,10+11*k,-2,4,copper,sun);
    }
    glint(g,3,0,fin?6:3,white);g.restore();
  }
  if(!fin||d>.68)return;
  // 도발은 길 바깥에도 닿는다. 실제 눈길이 남은 적에게만 발치에 붉은 매듭을 놓는다.
  for(i=0;i<a.call.length;i++){
    var w=v.vu[a.call[i]];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    place(g,w.x*16+8,w.y*16+13,0,small?.7:.86);
    g.globalAlpha*=1-ramp((d-.4)/.28);
    poly(g,ink,[-7,-4,0,-2,7,-4,0,4]);
    poly(g,red,[-6,-3,0,0,6,-3,0,3]);
    glint(g,0,0,2.6,sun);g.restore();
  }
}});
// 방패는 걸을 때 접고 찌를 때 옆으로 젖힌다. 맞으면 날아온 방향으로 세운다.
function guard(g,a,w,v,front){
  var hit=!v.calmN&&w.hit,atk=!v.calmN&&!hit&&w.lunge;
  var stride=!v.calmN&&w.t<1?sin(pi*w.t):0;
  var b=hit?sin(pi*Math.max(0,hit.t)):0,q=atk?sin(pi*atk.t):0;
  if(!front){
    place(g,-6,-18,-1.36+.32*stride+.5*q,.23);
    pike(g,0,q,a.big,true);g.restore();return;
  }
  var dir=hit?-1:1,o=hit||atk,r=o?Math.atan2(dir*o.dy,dir*o.dx*(w.u.face<0?-1:1)):0;
  place(g,0,-6,r,1);
  if(atk){
    stroke(g,4,0,11+12*q,0,0,3,plum,lilac);
    place(g,11+12*q,0,0,.32);head(g,a.big,true);g.restore();
  }
  place(g,8+2*b-stride-2*q,3*q,-.14+stride*.33+q*.81,.46+.19*b);
  plate(g,a.big,true);
  if(hit)glint(g,6,-2,6*b,white);
  g.restore();g.restore();
}
M.solo.okoye={floor:1,delay:.19,span:.94,
  scene:function(g,p){
    var a=p.pikeGuard;if(!a||a.cut||a.end)return;
    lane(g,a);stroke(g,3,6,a.len,6,3,1.4,red,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.pikeGuard,w=a&&v.vu[a.id];
    if(!w||!a.end||a.cut||!a.def||w.gone||w.u.dead||w.u.veil||w.u.buffs.def!==a.def||a.def.t<=0||a.def.p<=0)return;
    var small=M.compact(v),fold=ramp((t-.55)/.45),n=small?1:2;
    // 5장의 방패가 안쪽부터 솟아 펼쳐졌다가 착용자의 팔로 접힌다.
    place(g,w.x*16+8,w.y*16+13,0,1);
    for(var j=-n;j<=n;j++){
      var gap=Math.abs(j),rise=out((t-.055*gap)/.33),open=rise*(1-fold);
      if(!rise)continue;
      place(g,j*11*open+(w.u.face<0?-8:8)*fold,-(19-3*gap)*open-3,j*.24*open,rise*(1.22-gap*.12)*(1-.6*fold));
      plate(g,true,small);
      if(!small)glint(g,-4,-12,5*(1-Math.abs(t*2-1)),white);
      g.restore();
    }
    g.restore();
  }
};
})(DS);
