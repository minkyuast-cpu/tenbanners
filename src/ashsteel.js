// 지팡이 속 칼. 불의 고리와 마지막 흰 한 획은 ultfx_e의 붓을 그대로 쓴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#190f20',soot='#372337',rust='#88201a',red='#f03b16',fire='#ff8319',
  gold='#ffc133',sun='#fff47e',hot='#fffff4',ash='#dacdbd',steel='#776372';
function rect(g,c,x,y,w,h){
  g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);
}
// 갈라진 팔 보호대. 걸으면 아랫조각이 흔들리고 팔을 뻗으면 펴진다. 맞으면 틈이 벌어진다.
function cuff(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),b=w.u.buffs.def;
  var walk=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var heat=b.t>a.life*.28,edge=heat?(a.big?hot:sun):fire;
  place(g,h.x+1+atk-hit,h.y+.4*walk,h.angle-.23+.58*atk-.72*hit,h.z);
  if(!still)g.globalAlpha*=ramp(b.t/.33);
  for(var s=-1;s<=1;s+=2){
    place(g,0,s*(.38+hit*1.37),s*(.1+.31*hit)+(s>0?.44*walk-.36*atk:0),1);
    g.scale(s,s);
    rect(g,ink,-4,0,8,3);rect(g,ink,-3,3,6,1);
    rect(g,a.big?steel:rust,-3,1,6,2);rect(g,soot,-2,1,4,1);
    rect(g,heat?red:rust,-3,0,6,1);rect(g,edge,0,0,3,1);rect(g,edge,-1,1,2,1);
    if(hit>.33&&!M.compact(v)){rect(g,fire,4,2,2,1);rect(g,edge,6,3,1,2);}
    g.restore();
  }
  g.restore();
}
function read(c,events,i){
  var e=events[i],a=c.ashSteel,v=c.V;
  if(a.end||a.cut||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var b={at:v.gclk,group:e.i,main:e.t==='beat',hit:[],block:[]},seen=Object.create(null);
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    // 밀린 거리와 상관없이 실제로 약해진 적에게만 남긴다. 보호막이 피해만 막아 낸 때도 있다.
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0&&!seen[h.id]){
      seen[h.id]=true;M.claspLoss(c,w,events,i,cuff);
      if(w.splinter&&w.splinter.a===a)a.cracks.push(h.id);
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hit.push(h.id);
    if(h.t==='shd'&&h.v>0)b.block.push(h.id);
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)a.drained.push(h.id);
  }
  if(b.block.length&&!b.hit.length)c.sfx('guard');
}
// 불이 앞을 지나도 손잡이가 읽히도록 마지막 불꽃 위에만 칼을 겹친다.
function arm(c,dur){
  if(c.blade)c.blade.t=c.blade.dur;
  c.blade=c.fx('ashBlade',{a:c.ashSteel,dur:dur});
}
function cast(c,big){
  var a=M.bindCast(c,'ashSteel',read,{big:big,s:c.u.face<0?-1:1,taps:[],cracks:[],drained:[],
    view:c.V,times:M.beatTimes(c.S),life:c.S.eff.find(function(e){return e.s==='def';}).dur});
  c.windup=c.v&&c.v.skp;
  if(c.calm&&c.windup)c.v.skp=null;
  if(!c.on)return;
  var x=c.ux,y=c.uy;
  if(big){
    c.fx('yama_ring',{a:a,x:x,y:y,m:2,s:a.s,r:52,n:c.lite?9:15,t1:.5,t2:.85,dur:.86});
    c.wash(red,.1,.5).shake(.2);a.wash=c.V.skWash;
    c.at(.5,function(){
      if(!M.visibleCaster(c.V,a)||a.end)return;
      c.sfx('dark').fx('spike',{a:a,x:x+a.s*.3,y:y,h:30,w:3,c:[hot,sun,fire],dur:.4});
    });
    c.at(.88,function(){
      if(!M.visibleCaster(c.V,a)||a.end)return;
      c.dim(.5).wash(ink,.1,.4);a.wash=c.V.skWash;
    });
  }else{
    c.fx('spike',{a:a,x:x+a.s*.3,y:y,h:26,w:3,c:[sun,fire,red],dur:c.S.beats[0]+.05});
    c.fx('stain',{steel:a,x:x,y:y+.3,r:44,c:'#3a1408',dur:c.e.dur+2});
  }
  arm(c,c.e.dur+.45);
}
function beat(c,i,last){
  var a=c.ashSteel,x=c.ux,y=c.uy;
  if(last){a.x=x*16+8;a.y=y*16+8;}
  if(!M.visibleCaster(c.V,a)||!c.vis(x,y))return;
  if(!last){
    c.fx('yama_ring',{a:a,x:x,y:y,r:24+i*8,n:c.lite?10:16,sd:i,dur:.6});
    c.sfx('fireRoar').shake(.12).light(x,y,40,fire,.55,.2);
    arm(c,.8);return;
  }
  if(a.big){
    c.fx('yama_stroke',{a:a,x:x+a.s*1.5,y:y,s:a.s,len:120,w:7,lean:c.lite,dur:.9});c.sfx('slash');
    c.at(.14,function(){
      if(!M.visibleCaster(c.V,a))return;
      c.boom('quakeHit').shake(.42).stop(.08).flash(hot,.08).light(x+a.s*2,y,60,hot,.8,.4);
      c.fx('crack',{x:x,y:y+.3,r:46,n:9,c:ash,dur:2.6});
      c.fx('stain',{x:x,y:y+.3,r:54,c:'#5a5048',dur:2.6});
      if(!c.calm)c.burst(x,y,[ash,'#a89a8a',hot],20,{spd:40,up:50,grav:30,life:1.1});
    });
  }else{
    c.boom('fireRoar').shake(.3).stop(.05).light(x,y,50,fire,.85,.45);
    c.fx('yama_ring',{a:a,x:x,y:y,m:1,r:40,n:c.lite?6:9,h:44,dur:.95});
    c.wash(red,.08,.8);
    if(!c.calm)c.burst(x,y,[sun,fire,red],16,{spd:40,up:50,grav:-20,life:.8});
  }
  arm(c,1.24);
}
function cancel(c){
  var v=c.V,a=c.ashSteel;
  M.cancelCast(c);
  if(a.wash&&v.skWash===a.wash)v.skWash=null;
  for(var i=v.skfx.length-1;i>=0;i--)if(v.skfx[i].a===a||v.skfx[i].steel===a)v.skfx.splice(i,1);
  for(i=v.skq.length-1;i>=0;i--)if(v.skq[i].c===c)v.skq.splice(i,1);
}
M.ashSteel={cast:cast,beat:beat,cancel:cancel};
// 두 쪽으로 벗겨지는 대나무 지팡이. 마디마다 놋쇠 띠가 둘러져 있다.
function wood(g,t){
  var q=out(t),i,s;
  for(s=-1;s<=1;s+=2){
    place(g,s*15*q,-q*9,s*.61*q,1);g.scale(s,1);g.globalAlpha*=1-ramp((t-.36)/.64);
    rect(g,ink,0,-33,5,35);rect(g,'#985332',0,-32,4,33);
    rect(g,'#edb779',1,-32,1,33);
    for(i=0;i<4;i++){
      rect(g,ink,0,-32+i*10,6,4);rect(g,gold,0,-31+i*10,5,2);rect(g,sun,1,-31+i*10,2,1);
    }
    g.restore();
  }
}
// 불이 모일 때는 칼등만 검게 남고 칼날의 세 홈이 차례로 달아오른다.
function blade(g,big,k,small){
  rect(g,ink,-2,-3,5,14);rect(g,rust,-1,0,3,10);
  for(var j=0;j<3;j++)rect(g,gold,0,2+j*3,2,1);
  rect(g,ink,-3,9,7,4);rect(g,gold,-2,10,5,2);
  poly(g,ink,[-4,-4,-4,-25,-2,-34,2,-41,4,-36,4,-26,5,-5]);
  poly(g,big?soot:rust,[-3,-4,-3,-25,1,-38,3,-34,3,-5]);
  poly(g,big?steel:fire,[-3,-5,-3,-23,1,-38,0,-25,0,-5]);
  poly(g,big?ash:sun,[1,-4,1,-24,2,-38,3,-33,4,-5]);
  poly(g,hot,[2,-5,2,-24,2,-38,3,-31,4,-5]);
  if(!small)for(j=0;j<3;j++){
    var y=-9-j*7;
    rect(g,ink,-3,y,3,4);rect(g,k>(j+.3)/3?hot:red,-3,y,2,2);
  }
  rect(g,ink,-9,-6,19,6);rect(g,ink,-7,-8,3,9);rect(g,ink,5,-8,3,9);
  rect(g,gold,-8,-5,17,3);rect(g,sun,-8,-5,17,1);
  rect(g,ink,-3,-6,7,7);rect(g,big?ash:red,-2,-5,5,5);rect(g,hot,-1,-4,3,2);
}
function spark(g,x,y,n,c){
  rect(g,c,x-1,y-n,3,2*n+1);rect(g,c,x-n,y-1,2*n+1,3);
  rect(g,hot,x,y-n,1,n*2+1);rect(g,hot,x-n,y,n*2+1,1);
}
// 손으로 다시 끌어오는 불길과 칼이 지난 자리에 남는 띠는 서로 반대 방향으로 감긴다.
function wake(g,ang,sw,r,k,big){
  if(k<=0)return;
  for(var j=0;j<3;j++){
    var edge=r+j*1.6;
    g.beginPath();
    for(var i=0;i<=16;i++){
      var q=i/16,t=ang-sw*q,z=edge+6*q;
      g.lineTo(sin(t)*z,-cos(t)*z);
    }
    for(i=16;i>=0;i--){
      q=i/16;t=ang-sw*q;z=edge+6*q-(1-q)*(11-j*4)*k;
      g.lineTo(sin(t)*z,-cos(t)*z);
    }
    g.fillStyle=j===2?hot:j?big?ash:sun:big?soot:red;g.fill();
  }
}
function ember(g,x,y,t,i){
  var h=4*t*(1-t);
  place(g,x+(i%2?1:-1)*(9+4*sin(i))*t,y-(11+9*cos(i*7))*h+8*t*t,i+4*t,1-.58*t);
  rect(g,ink,-2,-4,5,7);rect(g,fire,-1,-3,3,5);rect(g,sun,-1,-3,2,2);
  g.restore();
}
function armorBursts(g,v,a,b,k){
  if(k>=1)return;
  for(var i=0;i<b.hit.length;i++){
    var w=v.vu[b.hit[i]];
    if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+5;
    spark(g,x,y,Math.round(5*(1-k)),a.big?steel:fire);
  }
}
X.kind('ashBlade',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var still=v.calmN,small=M.compactCast(v),dt=v.gclk-a.at,big=a.big,n=a.taps.length,b=a.taps[n-1];
  var x=a.end?a.x:u.x*16+8,y=a.end?a.y:u.y*16+8;
  var age=b?v.gclk-b.at:dt,end=a.end?age:0;
  var k=still?1:out((dt+.015)/a.times[0]),ang=0,j;
  place(g,x,y-4,0,1);g.scale(a.s,1);
  if(big){
    var draw=still?1:out((dt+.04)/.34),heat=still?1:ramp((dt-.45)/.4);
    var cut=still?(a.end?1:0):out(end/.17);
    g.globalAlpha*=1-ramp((end-.27)/.39);
    g.translate(7,-5*draw+4*cut);
    if(!still&&!small&&!a.end&&dt>.38&&dt<.87){
      for(j=-1;j<=1;j+=2){
        var r=46*(1-heat);
        stroke(g,r*j,-16,0,-36,j*(17+9*heat),12*(1-heat),red,sun);
        stroke(g,r*j,17,0,-36,j*17,7*(1-heat),fire,hot);
      }
    }
    ang=-.6*(1-draw)+cut*1.63;
    if(!still&&cut>0&&!small)wake(g,ang,1.6,47,1-ramp(end/.41),true);
    g.rotate(ang);g.scale(1.18,1.12+.24*cut);
    blade(g,true,heat,small);
    if(!a.end&&heat>.1)spark(g,2,-38,Math.round(3+5*heat),gold);
  }else if(!a.end){
    // 네 박자의 안쪽 타격에서 칼날을 세우고 바깥 박자에서 고리를 연다.
    g.translate(6,-3*k);
    ang=still?.39:.97*k;
    if(b&&!still){
      // 이번 휘두름은 앞 고리가 끝난 각도에서 출발한다. 넷째 고리 대신 수직으로 내려찍는다.
      var dir=b.group%2?-1:1,mid=b.group?dir*.32:-.78;
      var start=b.main?mid:b.group?-dir*1.11:.97;
      var finish=b.group===3?0:b.main?dir*1.11:mid;
      ang=start+(finish-start)*out(age/(b.main?.17:.21));
      if(!small)wake(g,ang,ang-start,34,1-ramp(age/.24),false);
    }
    g.rotate(ang);g.scale(.9,.86);
    blade(g,false,n/6,small);
    if(!still&&dt<.29)wood(g,ramp((dt-.02)/.27));
  }else{
    var slam=still?1:out((end+.02)/.18),sink=still?0:ramp((end-.37)/.51);
    g.globalAlpha*=1-ramp((end-.55)/.65);
    if(!small)for(j=0;j<10;j++){
      var t=sat((end-(j%3)*.05)/.93);
      if(t>0&&t<1)ember(g,cos(j*2.4)*38,8+sin(j*2.4)*17,t,j);
    }
    g.translate(5,-32*slam+15*sink);
    if(!small)wake(g,pi*slam,2.1,33,1-ramp(end/.29),false);
    g.rotate(pi*slam);blade(g,false,1,small);
    if(!small&&end<.28)spark(g,1,-40,Math.round(11*(1-end/.28)),fire);
  }
  g.restore();
  if(b&&!small)armorBursts(g,v,a,b,age/.17);
}});
// 칼이 솟는 동안 바닥이 양쪽에서 갈라진다. 각성 때는 잘린 쇠껍질이 뒤늦게 위아래로 벌어진다.
M.solo.yamamoto={floor:0,delay:.07,span:1.16,
  scene:function(g,p){
    var a=p.ashSteel;
    if(!a||a.end||!M.visibleCaster(a.view,a))return;
    var r=(a.big?49:25+3*a.taps.length)*(.54+.46*p.h);
    var close=a.big?1-ramp((p.h-.48)/.27):1;
    if(!close)return;
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y+4,0,close);g.scale(s,1);
      stroke(g,0,16,r,0,13,4,rust,fire);
      stroke(g,r,0,r*.26,-15,7,3,red,sun);
      for(var i=0;i<4;i++){
        var q=i*.21+.15;
        rect(g,fire,q*r,16-11*q*q,5,2);rect(g,hot,q*r,16-11*q*q,2,1);
      }
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.ashSteel;
    if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    var x=a.x,y=a.y-6;
    for(var i=0;i<13;i++){
      var q=sat((t-.013*i)*1.21);
      if(!q||q>=1)continue;
      var k=out(q),s=i%2?-1:1,r=(i-6)*9+4*sin(i);
      var h=4*q*(1-q),z=(12+9*cos(i*4))*h;
      place(g,x+a.s*(r+8*k),y+s*(4+z)+10*q*q,s*q*(1+i%4),1-.54*q);
      g.scale(1,s);
      poly(g,ink,[-6,0,5,0,4,5,1,9,-3,7]);
      poly(g,steel,[-5,0,4,0,1,7,-2,5]);
      rect(g,ash,-4,0,8,2);rect(g,hot,-3,0,6,1);
      if(q<.48)rect(g,fire,0,3,2,2);
      g.restore();
    }
    // 게이지가 정말 깎인 적에게서만 재가 한 줄씩 떨어진다.
    for(i=0;i<a.drained.length;i++){
      var w=v.vu[a.drained[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      for(var j=0;j<3;j++)rect(g,j===1?hot:ash,w.x*16+j*5+2,w.y*16-16+33*t*t+3*j,2,4);
    }
  }
};
})(DS);
