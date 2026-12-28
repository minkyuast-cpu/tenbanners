// 달군 건틀릿이 내려찍은 자리는 검게 식고, 튄 돌은 방어가 오른 손목에 다시 붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#180f23',coal='#362339',ash='#594258',edge='#ae7481',rust='#90242e',
  red='#ed371e',fire='#ff7e18',gold='#ffd33b',hot='#ffffba';
function read(c,events,i){
  var a=c.kiln,e=events[i],v=c.V,ids=e.ids||[],b={at:v.gclk,hits:[],push:[],heavy:e.t==='beat'};
  a.taps.push(b);if(b.heavy)a.blows[e.i]=b;
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids,grip);
      if(a.big&&h.t==='buff')M.bestow(c,events,i,'def',guard);
    }
    if(h.t!=='hit'&&h.t!=='knock')continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||ids.indexOf(h.id)<0)continue;
    var z={id:h.id,x:w.x*16+8,y:w.y*16+8};
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push(z);
    // 막혀 선 적도 밀기 사건이 온다. 움직이는 그림과는 별개로 원래 가던 칸부터 잰다.
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty)){
      z.dx=(h.x-w.tx)*16;z.dy=(h.y-w.ty)*16;b.push.push(z);
    }
  }
  if(!b.heavy||!b.hits.length)return;
  if(e.last)c.boom('quakeHit').sfx('fireRoar').shake(a.big?.45:.32).stop(a.big?.08:.05);
  else c.sfx('meteorHit').shake(.16);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('akainu',big),{guest:'akainu',tier:big?5:4,own:1,
    motion:big?'돌주먹 셋을 쏟고 식은 돌로 팔 감싸기':'두 주먹으로 번갈아 땅 내려찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(fire).sfx('fireRoar');
      // 각성은 시전 중 걸을 수 있다. 여진은 처음 찍은 땅에 두고 손목 장비만 몸을 따르게 한다.
      var pos=c.e.from||[c.ux,c.uy],a=M.bindCast(c,'kiln',read,{big:big,owner:c.u,
        x:pos[0]*16+8,y:pos[1]*16+8,side:c.u.face<0?-1:1,taps:[],blows:[],calls:[],beats:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('kilnBed',{a:a,dur:c.e.dur+1.52});
      c.fx('kilnDrive',{a:a,dur:c.e.dur+.72});
    },cancel:M.cancelCast
  });
});
// 네 마디의 계단진 테, 틈으로 흘러나온 쇳물, 손목을 죄는 두꺼운 띠.
function glove(g,fine){
  poly(g,ink,[-9,-13,8,-13,8,-10,10,-10,10,-6,8,-6,8,-4,12,-4,12,-1,15,0,15,6,12,9,10,9,10,12,5,12,5,15,-7,15,-7,13,-12,13,-12,10,-14,10,-14,-1,-11,-1,-11,-4,-8,-4,-8,-6,-10,-6,-10,-10,-9,-10]);
  poly(g,rust,[-11,-2,-7,-3,-7,-7,7,-7,7,-3,11,-3,13,3,10,9,1,11,-10,9,-12,4]);
  poly(g,fire,[-9,-1,-5,-6,4,-6,9,0,8,8,-9,8,-12,1]);
  poly(g,gold,[-6,-5,-2,-2,3,-5,6,0,1,5,1,10,-3,9,-3,4,-8,1]);
  poly(g,hot,[-6,-3,-1,0,3,-3,2,0,-1,5,-2,2]);
  poly(g,coal,[-9,-9,-7,-9,-7,-12,7,-12,7,-9,9,-9,9,-7,3,-7,1,-5,-4,-5,-5,-7,-9,-7]);
  poly(g,ash,[-7,-9,-7,-11,6,-11,6,-9,2,-9,-1,-7,-5,-8,-7,-8]);
  poly(g,gold,[-9,-9,-4,-9,-1,-7,2,-9,9,-9,9,-8,3,-8,0,-6,-3,-6,-5,-7,-9,-7]);
  if(fine){
    poly(g,coal,[-12,0,-9,-3,-6,-3,-7,0,-4,2,-4,6,-11,5]);
    poly(g,ash,[-11,0,-8,-2,-9,1,-5,3,-10,4]);
    poly(g,coal,[4,-4,8,-3,10,0,7,5,3,5,5,1]);
    poly(g,ash,[6,-2,8,-2,9,0,7,3,6,3]);
  }
  for(var i=0;i<4;i++){
    var x=i*6-13,y=i===0||i===3?3:5;
    g.fillStyle=ink;g.fillRect(x,y,6,9);
    g.fillStyle=rust;g.fillRect(x+1,y,5,8);
    g.fillStyle=red;g.fillRect(x+1,y+2,4,6);
    g.fillStyle=gold;g.fillRect(x+1,y+6,4,2);
    g.fillStyle=coal;g.fillRect(x+1,y+1,4,4);
    if(fine){
      g.fillStyle=edge;g.fillRect(x+1,y+1,3,1);
      g.fillStyle=hot;g.fillRect(x+2,y+6,2,1);
    }
  }
  poly(g,ink,[10,-2,14,0,14,6,11,9,7,6,7,2]);
  poly(g,rust,[10,0,13,1,13,6,11,7,8,5,8,3]);
  poly(g,gold,[10,0,13,1,11,1,9,5,8,3]);
}
function cinder(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-6,-3,-2,-6,4,-5,7,0,4,6,-4,5,-7,1]);
  poly(g,ash,[-5,-3,-2,-5,4,-4,2,-1,-4,1]);
  poly(g,red,[-6,0,-2,2,1,0,6,0,4,5,-3,4]);
  poly(g,gold,[-5,1,0,3,5,1,3,4,-2,4]);g.restore();
}
// 양쪽 주먹이 서로 엇갈려 떨어진다. 각성의 넷째 박자는 주먹 대신 지면이 터진다.
function drive(g,a,v){
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,n=a.big?3:2;
  if(still&&a.end)return;
  for(var i=0;i<n;i++){
    var side=(i%2?-1:1)*a.side,last=a.blows[i];
    var start=i?a.beats[i-1]-.08:0,age=last?v.gclk-last.at:0;
    if(still&&i||!still&&(t<start||age>=.26))continue;
    var u=still?.32:last?1:sat((t-start)/(a.beats[i]-start));
    var wind=out(u/.48),down=sat((u-.43)/.57),recoil=ramp(age/.26);
    down*=down;
    var x=a.x+side*(14+16*wind-11*down+6*recoil);
    // 꼭대기에서 불끝까지 보이도록 들어 올리는 거리만 바꾼다. 닿는 높이는 양쪽 모두 같다.
    var lift=a.big?23:18,y=a.y-11-lift*wind+(lift+7)*down-14*recoil;
    var size=(small?.61:.86)*(1+.14*wind+.21*down-.66*recoil);
    place(g,x,y,0,size);g.scale(side,1);g.rotate(-.88+1.29*wind-.24*down+.61*recoil);
    g.globalAlpha*=1-recoil;
    if(!small){
      var l=22+15*down*(1-recoil);
      poly(g,red,[-9,-8,-14,-l+3,-8,-16,-6,-l-8,-2,-18,5,-l-2,6,-14,11,-l+5,8,-7]);
      poly(g,gold,[-5,-9,-6,-l+2,0,-14,5,-l+5,4,-9]);
      if(down)stroke(g,-15,-l,-14,8,-5,3*down,fire,hot);
    }
    glove(g,!small);g.restore();
  }
}
// 발밑에서 밖으로 흐른 뒤 바깥부터 식는 용암. 뜨거운 틈에 검은 돌판이 자라난다.
function bed(g,a,age,small){
  var q=out(age/.18),cool=ramp((age-.23)/.89),r=(a.big?46:34)*q;
  place(g,a.x,a.y+6,0,1);g.scale(r/40,r/57);g.globalAlpha*=1-ramp((age-.89)/.55);
  poly(g,ink,[-47,-4,-31,-12,-36,-22,-18,-21,-7,-36,3,-30,16,-38,20,-23,37,-19,34,-10,46,3,29,13,31,23,11,23,0,37,-11,28,-27,30,-25,16,-40,14]);
  poly(g,rust,[-42,-3,-27,-8,-32,-19,-15,-19,-8,-32,3,-26,15,-34,16,-20,34,-17,30,-9,41,3,26,11,27,21,9,19,0,34,-11,24,-25,27,-21,13,-36,12]);
  g.save();g.globalAlpha*=1-cool;
  poly(g,fire,[-40,-3,-13,-8,-26,-18,-9,-14,-10,-27,3,-17,15,-30,13,-10,30,-15,22,-4,40,3,17,9,24,19,6,15,1,31,-9,14,-22,23,-16,7,-34,11]);
  poly(g,gold,[-24,-2,-6,-5,-8,-16,1,-5,9,-14,12,0,32,4,4,6,1,21,-6,6]);
  g.restore();
  if(!small){
    for(var j=0;j<15;j++){
      var theta=j*2*pi/15,rim=40+(j*7)%12;
      place(g,cos(theta)*rim,sin(theta)*rim*.75,theta,.36+(j%3)*.14);
      poly(g,ink,[-7,-4,-4,-6,3,-5,7,-1,6,3,-2,5,-6,1]);
      poly(g,cool>.5?ash:red,[-5,-4,2,-4,5,1,-1,2]);
      g.restore();
    }
  }
  var count=small?5:9;
  for(var i=0;i<count;i++){
    var ang=i*2*pi/count+.1;
    place(g,cos(ang)*20,sin(ang)*20,ang,.43+.67*cool);
    poly(g,ink,[-20,-2,-8,-6,3,-4,8,-8,13,-1,6,6,-5,4]);
    poly(g,coal,[-12,-2,0,-2,8,-6,11,-2,5,4,-4,2]);
    if(!small)poly(g,ash,[-8,-2,1,-3,8,-6,4,-2,-1,0]);
    g.restore();
  }
  g.restore();
}
// 깨진 바위가 솟았다가 중력에 따라 떨어진다. 한가운데는 비워 체력과 병사가 보이게 한다.
function jets(g,a,t,small){
  for(var s=-1;s<=1;s+=2){
    place(g,a.x,a.y+6,0,1);g.scale(s,1);
    for(var i=0;i<(small?1:a.big?3:2);i++){
      var u=sat((t-.04*i-(s<0?.035:0))/(a.big?.82:.61)),k=4*u*(1-u);
      if(!k)continue;
      var x=14+u*((i===0?43:i===1?67:22)+s*4),h=((i===0?56:i===1?34:41)+s*4)*(a.big?1:.72)*k;
      var width=(i===0?10:6)*(1-u);
      if(u<.66){
        place(g,14,0,Math.atan2(x-14,h),1);
        g.scale(width,Math.hypot(h,x-14));g.globalAlpha*=1-ramp((u-.42)/.24);
        poly(g,rust,[-1.6,0,-.4,-.36,-1,-.64,-.39,-1,.44,-1,1,-.56,.64,-.41,1.6,0]);
        poly(g,red,[-1,0,-.25,-.4,-.74,-.6,-.34,-1,.2,-1,.69,-.54,.42,-.38,1.3,0]);
        poly(g,fire,[-.85,0,.08,-.53,-.43,-.78,.32,-.66,.29,-.25,.91,0]);
        poly(g,hot,[-.57,0,.18,-.4,.01,-.19,.49,0]);g.restore();
      }
      cinder(g,x,-h,u*6+i,(i? .87:1.26)*(1-u*u));
      if(!small){
        g.fillStyle=gold;g.fillRect(x+6,-h+3,3,3);g.fillStyle=red;g.fillRect(x-8,-h-2,2,2);
      }
    }
    g.restore();
  }
}
X.kind('kilnBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end||a.taps[a.taps.length-1];
  if(!M.visibleCaster(v,a)||v.calmN||!b||!b.hits.length)return;
  var d=v.gclk-b.at,small=M.compact(v);
  if(!a.end){
    for(var i=0;i<b.hits.length;i++){
      var z=b.hits[i];
      stroke(g,a.x,a.y+6,z.x,z.y+5,(i%2?-6:6),b.heavy?6:3,rust,gold);
    }
    return;
  }
  if(d>=1.44)return;
  bed(g,a,d,small);
  if(d<.95)jets(g,a,d,small);
  if(!small&&d<.63)for(i=0;i<b.push.length;i++){
    z=b.push[i];
    var q=out(d/.25);
    stroke(g,z.x,z.y+6,z.x+z.dx*q,z.y+6+z.dy*q,3,8*(1-ramp(d/.63)),rust,fire);
  }
}});
X.kind('kilnDrive',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  drive(g,a,v);if(v.calmN)return;
  var small=M.compact(v),i=a.taps.length;
  while(i--){
    var b=a.taps[i],d=(v.gclk-b.at)/(b.heavy?.23:.12);
    if(d>=1||small&&i<a.taps.length-1)break;
    for(var j=0;j<b.hits.length;j++){
      var z=b.hits[j],w=v.vu[z.id];if(!w||w.gone||w.u.veil)continue;
      var sc=(1-d*d)*(b.heavy?.82:.55)*(small?.72:1);
      place(g,w.x*16+8,w.y*16+11,(i%3-1)*.42,sc);
      poly(g,red,[-12,-5,-4,-2,-5,-9,1,-2,9,-12,5,-3,12,0,3,3,-3,3]);
      poly(g,hot,[-8,-3,-2,0,-3,-5,1,0,5,-5,3,0,7,1,0,2]);
      g.restore();
    }
    if(!d)break;
  }
}});
// 도발 중에는 손등이 끓고 방어가 오른 동안만 식은 돌이 팔을 받친다. 둘은 따로 풀린다.
function wrist(g,a,w,v,name,pose,step){
  var hand=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,sw=l?sin(pi*sat(l.t)):0;
  var angle=hand.angle-.45+.32*walk-.63*hit;
  if(sw){
    var turn=Math.atan2(l.dy,(w.u.face<0?-1:1)*l.dx)-angle;
    angle+=sw*Math.atan2(sin(turn),cos(turn));
  }
  place(g,hand.x,hand.y,angle,hand.z);
  g.translate(1.8+7*sw-hit,walk*.75-hit);
  return sw;
}
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=wrist(g,a,w,v,name,pose,step);
  if(q&&!M.compact(v))stroke(g,-15,1,6,0,6*q,6*q,red,gold);
  g.rotate(-pi/2);g.scale(.31+.13*q,.31+.13*q);glove(g,false);g.restore();
}
function guard(g,a,w,v,front,name,pose,step){
  var q=wrist(g,a,w,v,name,pose,step);
  g.translate(-2-q,0);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.rotate(q*.46);
    poly(g,ink,[-5,0,-5,4,-2,6,4,5,7,2,0,3,-3,0]);
    poly(g,ash,[-4,1,-4,4,-1,5,3,4,4,3,-1,4]);
    poly(g,edge,[-4,1,-4,3,-1,5,-3,4]);
    poly(g,gold,[-4,0,-1,3,4,3,0,4,-3,3]);g.restore();
  }
  g.restore();
}
M.solo.akainu={floor:0,delay:.32,span:.69,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+12*s,a.y+4,a.x+28*s,a.y+3,6*s,7,ink,fire);
  },
  draw:function(g,p,t,v){
    var a=p.kiln,w=a&&M.visibleCaster(v,a),plate=w&&M.worn(v,w,'plate');
    if(!plate||plate.a!==a||v.calmN)return;
    var q=ramp(t),tx=w.x*16+8+(w.u.face<0?-5:5),ty=w.y*16+10;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*31,y=a.y-36;
      var xx=x+(tx-x)*q+s*17*sin(pi*q),yy=y+(ty-y)*q-13*sin(pi*q);
      if(!M.compact(v))stroke(g,x,y,xx,yy,-15*s,6*sin(pi*q),rust,gold);
      cinder(g,xx,yy,s*q*4,.88-.47*q);
    }
  }
};
})(DS);
