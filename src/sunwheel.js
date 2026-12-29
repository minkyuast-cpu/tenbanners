// 첫 원반이 남긴 금을 마지막 타격에 벌린다. 각성하면 위아래로 엇갈려 날아온 세 날을 한 축에 맞춘다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#180e2c',wine='#702035',copper='#ce3a13',fire='#ff781b',gold='#ffd126',sun='#fff488',
    white='#fffff3',navy='#212561',sea='#1469ba',aqua='#38ecff',ice='#ceffff';
function read(c,ev,i){
  var a=c.sunwheel,v=c.V,b=M.readBreach(c,ev,i,sliver,cuff);
  if(!b)return;
  var launch=!a.launch[b.group]&&b.group<(a.big?3:1);
  if(launch)a.launch[b.group]=b;
  if(!M.visibleCaster(v,a))return;
  // 각 던짐은 첫 타에서 시작한다. 방패나 빈 줄을 지날 때는 명중한 소리를 내지 않는다.
  if(launch){
    if(!v.calmN&&v.skLast[a.id]===c)M.windup(c,'back',.16,3);
    c.sfx('whirl');
  }
  if(!b.hits.length){if(b.main&&b.blocks.length)c.sfx('guard');return;}
  if(!a.end){if(b.main)c.shake(.13).sfx('swoosh');return;}
  c.boom('slash').sfx('iceBreak').shake(a.big?.48:.32).stop(a.big?.09:.08);
  if(v.calmN)return;
  var h=b.hits[Math.floor(b.hits.length*.5)];
  c.light(h.x/16-.5,h.y/16-.375,a.big?55:43,gold,.79,.45);
  if(!M.compactCast(v)){
    c.flash(sun,a.big?.096:.062);
    if(a.big)c.wash(fire,.084,.62);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('krillin',big),{guest:'krillin',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'원반 세 장을 엇갈려 던져 갑옷 가르기':'톱날 원반을 던져 한 줄 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.57).castPose(gold).sfx('charge');
      var a=M.bindBreach(c,'sunwheel',big,read);a.launch=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'sink',a.times[0],4);
      if(!c.calm)c.fx('sunwheel',{L:0,a:a,dur:c.e.dur+1.34});
      c.fx('sunwheel',{a:a,dur:c.e.dur+.91});
    }
  });
});
// 바깥 열두 이와 안쪽 세 살의 나선을 원본 두 장에만 찍는다. 작아져도 끝이 뭉개지지 않게 돌려 쓴다.
var wheels=[];
function stamp(hot){
  if(wheels[+hot])return wheels[+hot];
  var cv=document.createElement('canvas');cv.width=cv.height=64;
  var g=cv.getContext('2d');
  for(var y=0;y<64;y++)for(var x=0;x<64;x++){
    var dx=x-31.5,dy=y-31.5,r=Math.hypot(dx,dy),q=Math.atan2(dy,dx)/(2*pi)+1;
    var tip=(12*q+r*.026)%1,band=(q*3-r*.016+1)%1,edge=24+7*tip,c;
    if(r>edge+1.2)continue;
    if(r>edge)c=ink;
    else if(r>edge-1.7)c=white;
    else if(r>23)c=tip>.82?fire:gold;
    else if(r>20)c=r>22?fire:white;
    else if(r>16)c=r>19?sun:r<17?copper:gold;
    else if(r<3)c=white;
    else if(r<7)c=r<5?(hot?aqua:sun):ink;
    else if(band<.44)c=band<.1?white:band<.28?sun:fire;
    else c=band<.54?ink:hot?band<.73?aqua:sea:band<.73?copper:wine;
    g.fillStyle=c;g.fillRect(x,y,1,1);
  }
  return wheels[+hot]=cv;
}
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-1,0,-.2,-.14,0,-1.36,.19,-.14,1,0,.19,.13,0,1.36,-.2,.13]);
  oval(g,0,0,.24,.24,white);g.restore();
}
function saw(g,x,y,r,tilt,roll,q,hot,small){
  place(g,x,y,roll,1);
  if(!small){
    g.save();g.globalAlpha*=.11;
    oval(g,0,0,r*1.26,r*tilt*1.38,hot?aqua:gold);
    oval(g,0,0,r*1.1,r*tilt*1.16,hot?ice:sun);g.restore();
  }
  g.save();g.scale(1,tilt);g.rotate(q);
  g.imageSmoothingEnabled=false;g.drawImage(stamp(hot),-r,-r,2*r,2*r);g.restore();
  if(!small){
    star(g,r*cos(q)*.84,sin(q)*tilt*r*.84,r*.24,white);
    stroke(g,-r,1,r*.93,1,tilt*r*1.9,r*.115,fire,white);
  }
  g.restore();
}
// 방어가 깎인 적에게는 갑옷의 벌어진 두 면과 그 사이에 박힌 톱니 하나가 남는다.
function sliver(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,h.x*.64+walk*.52,h.y*.58-1.4-.47*walk,h.angle-.32+.35*atk-.52*hit+.14*walk,.78*h.z);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(1+hit),s*(1+hit-.7*atk),s<0?pi:0,1);
    poly(g,ink,[-4,0,4,-2,4,2,1,4,-3,3]);
    poly(g,sea,[-3,1,3,-1,3,1,1,3,-2,2]);
    poly(g,aqua,[-3,1,3,-1,2,0,-2,2]);g.restore();
  }
  place(g,1,hit*2-atk,-.6*atk,1);
  poly(g,ink,[-3,-3,4,-1,-1,3,0,0]);poly(g,gold,[-2,-2,3,-1,0,1,1,-1]);
  g.restore();g.restore();
}
// 한 명이라도 그 금이 남은 동안은 손목의 작은 원반을 세워 걷고 평타를 칠 때만 눕혀 뻗는다.
function cuff(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,f=!still&&w.lunge?sat(w.lunge.t):0,atk=sin(pi*f);
  var aim=f?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  var k=still?1:ramp((v.gclk-a.end.at-.26)/.24);
  if(!k)return;
  place(g,h.x+1-hit,h.y+.74*walk-hit,(-.32+h.angle+.23*walk)*(1-atk)+aim*atk-hit,k*h.z);
  poly(g,ink,[-3,-2,3,-3,7,-1,7,2,1,3,-3,2]);poly(g,sea,[-2,-1,3,-2,6,0,1,2,-2,1]);
  poly(g,gold,[0,-2,2,-2,2,2,0,2]);
  if(atk&&!M.compact(v))stroke(g,2,4,11+6*atk,0,6,4*atk,fire,sun);
  saw(g,5+6*atk,-1-.7*walk,6+3*atk,.75-.4*atk+.15*hit,0,(still?0:v.gclk*2)+5*f,true,true);
  g.restore();
}
// 발사대의 두 집게가 원반을 떠받치다 첫 발에 벌어진다. 남은 날은 아래부터 차례로 올라온다.
function cradle(g,a,t,small,front){
  var n=a.launch.length,m=a.big?3:1,b=a.launch[n-1],age=b?t+a.at-b.at:0;
  var k=n===m?ramp(age/.19):0;
  if(k>=1)return;
  var lift=out(t/a.times[0]),kick=n?1-ramp(age/.16):0,y=-32-10*lift+5*kick;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-k;
  if(!front)for(var s=-1;s<=1;s+=2){
    place(g,s*(5+5*kick),0,s*(.06+.28*kick),1);g.scale(s,1);
    poly(g,ink,[-6,4,9,-3,8,y+18,16,y+8,7,y+6,-3,y+11]);
    poly(g,navy,[-4,2,7,-4,6,y+18,13,y+9,6,y+8,-1,y+12]);
    poly(g,a.big?sea:copper,[1,-6,5,-7,5,y+17,10,y+11,2,y+13]);
    poly(g,a.big?aqua:sun,[1,-6,3,-7,4,y+15,2,y+16]);
    poly(g,fire,[-3,-6,9,-10,9,-15,-3,-12]);
    poly(g,gold,[-3,-10,9,-13,9,-15,-3,-12]);
    poly(g,gold,[1,y+15,10,y+10,14,y+4,19,y+4,18,y+10,8,y+15]);
    poly(g,white,[5,y+13,13,y+6,17,y+6,15,y+9]);
    if(!small){
      oval(g,3,-11,4,4,ink);oval(g,3,-11,3,3,fire);oval(g,3,-11,2,2,sun);
      poly(g,white,[3,-13,4,-11,3,-9,2,-11]);
    }
    g.restore();
  }
  if(front&&n<m){
    for(var j=m-1;j>=n;j--){
      var front=j===n,z=j-n,r=(a.big?27:33)*(front?.38+.62*lift:.61);
      saw(g,-z*3,y+z*9,r,.49-.12*z,front?-.1:.06,t*(j%2?-18:18),a.big,small||!front);
    }
    if(!small){
      for(j=0;j<6;j++){
        var q=j*pi/3+t*8;
        star(g,34*cos(q),y+18*sin(q),1.6+lift*2,j%2?aqua:white);
      }
    }
  }
  g.restore();
}
function flight(g,a,b,t,small){
  var j=b.group,age=t+a.at-b.at,span=a.big?[.48,.34,.23][j]:.56,p=sat(age/span);
  if(p>=1)return;
  var course=p*(1.42-.42*p),bow=a.big?[-22,22,0][j]:0,sw=sin(pi*p);
  var r=a.big?23:32,dx=course*a.len,dy=sw*bow,u=ramp(p*2.65);
  var x=a.x+dx*a.dx-dy*a.dy,y=a.y+dx*a.dy+dy*a.dx-42+38*u;
  var roll=(a.angle+(a.dx<0?-pi:0))*.57+bow*.021*cos(pi*p),hot=a.big&&j!==1;
  g.save();g.globalAlpha*=1-ramp((p-.79)/.21);
  var px=x-a.dx*(16+dx*.53)+a.dy*dy*.44,py=y-a.dy*(16+dx*.53)-a.dx*dy*.44-9*u;
  stroke(g,px,py,x,y,bow*.62,13,hot?sea:copper,hot?aqua:gold);
  stroke(g,px,py,x,y,bow*.62,6,hot?aqua:gold,white);
  if(!small)for(var h=-1;h<=1;h+=2){
    stroke(g,px-a.dy*h*10,py+a.dx*h*10,x,y,bow+h*14,2,h<0?fire:sea,white);
  }
  saw(g,x,y,r,.47+.14*sw,roll,t*(j===1?-19:19),hot,small);g.restore();
}
function visible(v,h){var w=v.vu[h.id];return w&&!w.gone&&!w.u.veil;}
// 한꺼번에 여러 타가 오면 마지막 세 타만 겹친다. 방패는 짧은 파란 불꽃으로만 읽힌다.
function impact(g,a,v,small){
  var n=a.taps.length;
  for(var i=n-1;i>=0&&i>=n-(small?1:3);i--){
    var b=a.taps[i],last=b===a.end,f=(v.gclk-b.at)/(last?.32:.108);
    if(f>=1)continue;
    var j,h,k=1-ramp(f),r=last?18:10;
    for(j=0;j<b.hits.length;j++){
      h=b.hits[j];if(!visible(v,h))continue;
      place(g,h.x,h.y,a.angle+(i%2?-.36:.36),k);
      poly(g,last?fire:a.big?aqua:gold,[-r,0,-3,-1,-1,-r*.67,2,-2,r,0,2,1,0,r*.74,-2,2]);
      poly(g,white,[-r,0,-2,-.7,-1,-r*.46,1,-1,r,0,1,1,0,r*.48,-1,1]);g.restore();
      if(!small&&last){
        for(var s=-1;s<=1;s+=2){
          var d=out(f)*(16+5*(j%3));
          star(g,h.x+d*(.39-j%2),h.y+s*d+13*f*f,k*(j%2?3:4),s<0?sun:gold);
        }
      }
    }
    for(j=0;j<b.blocks.length;j++){
      h=b.blocks[j];if(visible(v,h))star(g,h.x-4*a.s,h.y-4,k*4,aqua);
    }
  }
}
// 줄을 따라 갈라진 단면과 밀려간 자국은 다르다. 두 번째는 실제로 옮겨 간 거리만큼만 낸다.
function fissure(g,a,v,t,age,small){
  var l=a.len,last=a.end,k=last?1-ramp((age-.51)/.78):1;
  if(!l||!k)return;
  if(last)for(var j=0;j<last.push.length;j++){
    var h=last.push[j];if(!visible(v,h))continue;
    var d=out(age/.22);
    stroke(g,h.x,h.y,h.x+h.dx*d,h.y+h.dy*d,1,7*k,ink,fire);
    stroke(g,h.x,h.y,h.x+h.dx*d,h.y+h.dy*d,0,3*k,gold,sun);
  }
  place(g,a.x,a.y+5,a.angle,1);g.globalAlpha*=k;
  var o=last?out((age+.035)/.18)*(1-ramp((age-.47)/.55)):0;
  if(o){
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(l/96,o*s*(a.big?1.56:1.17));
      poly(g,ink,[3,0,11,-3,36,-8,27,-12,53,-10,68,-14,64,-10,88,-6,97,0]);
      poly(g,a.big?sea:copper,[13,-2,41,-8,34,-10,54,-9,65,-12,62,-9,90,-3,56,-6,42,-4]);
      poly(g,gold,[4,0,36,-8,27,-12,53,-10,68,-14,63,-10,98,0,61,-9,64,-12,52,-9,34,-10,40,-8]);
      poly(g,sun,[7,0,38,-6,27,-4,64,-6,92,0,58,-3,15,0]);g.restore();
      if(!small)for(j=0;j<5;j++){
        var z=out(age/.61),x=l*(j+1)/6;
        place(g,x+8*s*z,s*(5+z*(16+j%3*9)),j*.86+z*5,o*.74);
        poly(g,ink,[-3,-4,4,-1,-1,6]);poly(g,j%2?gold:aqua,[-2,-3,3,-1,-1,4]);g.restore();
      }
    }
  }
  var w=last?1-ramp(age/.34):0,reach=last?l:l*sat((t-a.times[0])*3);
  stroke(g,3,0,reach,0,0,5+12*w,ink,fire);
  stroke(g,3,0,reach,0,0,2+9*w,gold,white);
  g.restore();
}
// 세 번째 원반의 축에서 접혀 있던 바깥날을 편다. 폭발은 마지막 판정이 온 뒤에만.
function lock(g,a,age,small){
  if(age>.42)return;
  var k=out(age/.17),z=1-ramp((age-.08)/.34);
  place(g,a.x,a.y-4,a.angle,1);g.globalAlpha*=z;
  stroke(g,4,0,a.len+6,0,0,(a.big?13:9)*z,fire,white);
  if(a.big){
    var x=a.len*(.77+.23*k);
    saw(g,x,0,35+6*k,.49-.18*k,.07,age*17,true,small);
    if(!small)for(var s=-1;s<=1;s+=2)
      stroke(g,8,0,x,-s*14*k,s*51*k,10,sea,ice);
  }
  g.restore();
}
X.kind('sunwheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;
  if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var t=v.gclk-a.at,age=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(v.calmN){
    if(p.L&&(!a.end||age<.28))saw(g,a.x,a.y-24,a.big?21:16,.56,.1,0,a.big,true);
    return;
  }
  cradle(g,a,t,small,p.L);
  if(!p.L){
    if(a.taps.length)fissure(g,a,v,t,age,small);
    return;
  }
  if(!a.end)for(var j=0;j<a.launch.length;j++)if(a.launch[j])flight(g,a,a.launch[j],t,small);
  if(a.end)lock(g,a,age,small);
  impact(g,a,v,small);
}});
// 각성 마무리. 갑옷에서 떨어진 톱니가 한 바퀴 감겨 손목의 축으로 돌아온다.
M.solo.krillin={floor:0,delay:.045,span:.85,
  scene:function(g,p){
    var a=p.sunwheel,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    place(g,a.x,a.y+6,a.angle,1);
    stroke(g,3,0,a.len,0,0,3,ink,gold);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sunwheel,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||M.compactCast(v))return;
    for(var i=0;i<a.broken.length;i++){
      var z=v.vu[a.broken[i]],r=z&&M.worn(v,z,'splinter');
      if(!r||r.a!==a)continue;
      var u=sat((t-.029*i)/.83);if(!u||u===1)continue;
      var s=i%2?1:-1,h=sin(pi*u),x=z.x*16+8,y=z.y*16+5;
      var dx=(w.x*16+8-x)*u+a.dy*s*21*h,dy=(w.y*16+4-y)*u-a.dx*s*21*h-21*h;
      place(g,x+dx,y+dy,s*7*u+i,.54+.77*h);
      stroke(g,-15,3,5,1,6,4,sea,aqua);
      poly(g,ink,[-5,-5,6,1,-4,5,-1,1]);
      poly(g,gold,[-3,-3,4,1,-2,3,0,1]);
      poly(g,white,[-3,-3,4,1,1,1]);g.restore();
    }
  }
};
})(DS);
