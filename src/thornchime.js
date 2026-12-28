// 저주를 쏠 때마다 지팡이의 두 턱이 맞물린다. 먼저 조인 가시와 나중에 맺히는 독은 각자 받은 이를 따라간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#160b25',shade='#490944',wine='#990754',rose='#ff3984',
    plum='#7225a2',lilac='#d97bff',pink='#ffb6e5',white='#fff9d8',bone='#b3a8eb',
    brass='#b85432',gold='#ffc64c',pine='#10634b',green='#55d859',lime='#d8ff60';
function laterHold(ev,i){
  var id=ev[i].id;
  while(++i<ev.length)if(ev[i].id===id&&ev[i].t==='wiHold')return true;
  return false;
}
function read(c,ev,i){
  var v=c.V,a=c.chime,e=ev[i];
  if(a.cut||a.end||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var b={at:v.gclk,hits:[],guards:[],group:e.i,main:e.t==='beat'},ids=e.ids||[],seen=Object.create(null);
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    // 연속 공격의 첫 묶음 끝에만 발을 묶는다. 집중이 끊겨도 그때 붙든 발은 그대로다.
    if(b.main&&!e.last&&h.t==='wiHold'&&h.by===a.id&&!w.u.dead&&w.u._wHoldT>v.sim.t&&!laterHold(ev,i)){
      a.pins.push({id:h.id,at:v.gclk,until:w.u._wHoldT});
      var art=c.chimeArt;
      if(art)art.dur=Math.max(art.dur,art.t+v.gdt+h.dur+.06);
    }
    if(e.last&&h.t==='status'&&h.s==='poison'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','poison',pendant);a.venom.push(h.id);
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&!seen[h.id]&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    }
    if(h.t==='shd'&&h.v>0)b.guards.push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.main&&b.guards.length)c.sfx('guard');return;}
  if(!b.main){
    if(a.big||a.beats.length%3===1)c.sfx('zap');
    return;
  }
  c.boom(e.last?'curse':'thunder').shake(e.last?(a.big?.38:.26):.16).stop(e.last?.05:.023);
  if(v.calmN)return;
  if(e.last)c.light(c.ux,c.uy,a.big?44:33,lilac,.65,.47);
  for(var j=0;j<b.hits.length;j++){
    var z=b.hits[j];
    c.spray((z.x-8)/16,(z.y-8)/16,[ink,a.venom.indexOf(z.id)>=0?lime:lilac,white],M.compact(v)?2:5,-pi/2,2,
      {spd:58,up:20,grav:109,size:2,life:.44});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('bellatrix',big),{guest:'bellatrix',tier:big?5:4,own:1,
    motion:big?'웃는 지팡이의 송곳니를 펼쳐 독 뿌리기':'웃는 지팡이로 번개 쏘고 발목 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(lilac).sfx('curse');
      var power=c.S.eff.find(function(h){return h.s==='poison';}).p;
      var a=M.bindCast(c,'chime',read,{big:big,s:c.dx<0?-1:1,source:c.v,power:power,
        times:M.beatTimes(c.S),tiles:c.tiles,beats:[],pins:[],venom:[]});
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],big?4:3);
      c.fx('thornShade',{a:a,dur:c.e.dur+.84});
      c.fx('thornChime',{a:a,dur:c.e.dur+.72});
      c.chimeArt=c.fx('thornJaws',{a:a,dur:c.e.dur+.05});
    },cancel:M.cancelCast
  });
});
function visible(v,id){
  var w=v.vu[id];if(w&&!w.gone&&!w.u.veil)return w;
}
// 둘째 묶음에 들어가도 독은 마지막 순간에만 판정한다. 면역과 해독 뒤에는 번개도 제 빛이다.
function poisoned(v,a,id){
  if(!a.end||a.venom.indexOf(id)<0)return false;
  var w=visible(v,id),r=w&&M.worn(v,w,'toxin');
  return !!r&&r.a===a;
}
function gem(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,ink,[0,-1.25,1,0,0,1.25,-1,0]);
  poly(g,col,[0,-1,.76,0,0,1,-.76,0]);
  poly(g,white,[0,-.87,.13,-.27,-.51,.13,-.53,-.13]);g.restore();
}
function fang(g,len,w,poison){
  poly(g,ink,[-w,0,w,0,w*.8,len*.58,0,len+1,-w*.75,len*.57]);
  poly(g,poison?green:bone,[1-w,0,w-1,0,w*.57,len*.5,0,len,-w*.49,len*.58]);
  poly(g,poison?lime:white,[1-w,0,w*.33,0,0,len,-w*.53,len*.53]);
}
// 두 송곳과 보석은 같은 축에 달려 있다. 독이 찰수록 끝의 방울이 무거워진다.
function pendant(g,a,w,v,front,name,pose,step){
  var h=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,l=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var k=!v.calmN&&step&&w.t<1?(step===1?1:-1)*sin(pi*w.t):0;
  var fill=v.calmN?.5:sat((w.u.st.poison.acc||0)/2);
  place(g,-4-k-l,-7-2*h-k*.7,.29*k+.68*l-.65*h,.72);
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,0,s*(.28-.49*h),1);fang(g,5,2.6,false);g.restore();
  }
  poly(g,wine,[-7,-3,-2,-2,0,-4,2,-2,7,-3,4,1,-4,1]);
  gem(g,0,0,3.9,a.big?gold:lilac);
  stroke(g,0,1,0,6,0,2,pine,lime);
  gem(g,0,5+2*fill,2.6+1.7*fill,lime);g.restore();
}
// 지팡이 아래에서 피어나는 가시와 실제 번개가 꽂힌 땅의 갈라짐.
function briar(g,x,y,ang,len,z,col){
  place(g,x,y,ang,z);
  poly(g,ink,[0,3,-3,-4,len*.47,-11,len*.71,-8,len,-19,len*.83,-4,len*.46,-5]);
  poly(g,col,[0,1,-1,-3,len*.47,-9,len*.74,-6,len*.94,-14,len*.81,-5,len*.46,-7]);
  poly(g,ink,[len*.22,-7,len*.28,-15,len*.43,-9]);g.restore();
}
X.kind('thornShade',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),d=a.end?v.gclk-a.end.at:0;
  if(d>=.76||still&&a.end)return;
  var b=a.beats[a.beats.length-1],q=still?1:out((v.gclk-a.at+.03)/.25)*(1-ramp((d-.18)/.58));
  var x=w.x*16+8,y=w.y*16+15;
  place(g,x,y,0,q);g.globalAlpha*=.77;
  oval(g,0,0,23,6,ink);oval(g,0,0,17,4,plum);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    briar(g,7,1,-.14,24,1,rose);
    if(a.big&&!small)briar(g,4,0,-.75,25,1.13,lilac);g.restore();
  }
  g.restore();
  if(!b||still)return;
  var age=v.gclk-b.at,k=out((age+.03)/.12)*(1-ramp((age-.11)/.47));
  if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];if(!visible(v,h.id))continue;
    place(g,h.x,h.y+8,0,k);
    oval(g,0,0,14,4,'#1b0b2bbd');
    var col=poisoned(v,a,h.id)?green:b.group?rose:plum;
    for(s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);briar(g,1,1,.29,14,1,col);g.restore();
    }
    g.restore();
  }
}});
// 끊긴 뒤에도 먼저 걸린 구속은 남는다. 다른 주문이 덮거나 시간이 다 되면 바로 거둔다.
X.kind('thornJaws',{L:1,draw:function(g,p,f,time,v){
  if(v.sim.result)return;
  var a=p.a;
  for(var i=0;i<a.pins.length;i++){
    var h=a.pins[i],w=visible(v,h.id),left=h.until-v.sim.t;
    if(!w||w.u.dead||left<=0||h.until!==w.u._wHoldT)continue;
    var k=v.calmN?1:out((v.gclk-h.at+.02)/.21);
    place(g,w.x*16+8,w.y*16+13,0,1);g.globalAlpha*=v.calmN?1:sat(left/.15);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      place(g,1,-1,.97*(1-k),1);
      poly(g,ink,[-1,-1,5,-1,11,-9,10,1,5,3,-1,2]);
      poly(g,rose,[0,0,5,0,10,-6,8,1,4,2,0,1]);
      poly(g,pink,[4,0,9,-5,7,0]);g.restore();g.restore();
    }
    gem(g,0,0,3.6,a.big?gold:lilac);g.restore();
  }
}});
// 위턱과 아래턱의 양 귀는 제자리에 둔다. 가운데가 벌어질 때 이빨과 잇몸이 함께 움직인다.
function grin(g,gap,big,wet,small){
  var h=5+gap*9;
  g.beginPath();g.moveTo(-28,-4);g.quadraticCurveTo(-4,-2*h+1,28,-6);
  g.quadraticCurveTo(1,2*h+12,-28,-4);g.fillStyle=ink;g.fill();
  if(big&&gap>.18){
    // 입이 닫히면 가운데 결정도 얇게 눌리고, 다음 번개가 나올 때 다시 솟는다.
    place(g,0,0,0,gap);
    stroke(g,-18,0,18,0,0,8,plum,wet?green:rose);
    gem(g,0,0,7.5,wet?lime:lilac);
    g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    var y=-4*s,n=small?3:4;
    g.beginPath();g.moveTo(-29,y);g.quadraticCurveTo(-2,2*h+13-y,29,y-2*s);
    g.lineTo(20,y-1);g.quadraticCurveTo(0,1.85*h-y,-20,y-1);
    g.closePath();g.lineWidth=2;g.strokeStyle=ink;g.stroke();g.fillStyle=s<0?wine:shade;g.fill();
    stroke(g,-28,y+1,28,y+1,2*h+9-y,4,rose,s<0?pink:lilac);
    for(var i=-n;i<=n;i++){
      var x=i*21/n,q=x/26,edge=Math.abs(i)===n-1;
      var fy=h*(1-q*q)+y*q*q+1;
      place(g,x,fy,.38*q,1);
      g.scale(1,-1);
      fang(g,edge?7+(big?4:2)*gap:4.5+gap,small?3.8:3.1,wet&&edge);g.restore();
    }
    g.restore();
  }
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(big){
      place(g,25,-4,.45*(1-gap),1);
      poly(g,ink,[0,4,4,-7,14,-17,13,-10,18,-13,14,-4,9,2,4,2,5,8]);
      poly(g,plum,[1,3,5,-7,12,-14,11,-7,16,-11,12,-4,6,0,4,5]);
      poly(g,lilac,[2,2,8,-9,12,-14,8,-5,15,-10,10,-4]);
      poly(g,rose,[1,3,3,-3,11,-5,5,0]);g.restore();
    }
    gem(g,27,-4,5,big?gold:lilac);
    g.restore();
  }
  if(!small)gem(g,0,-h-5,big?4.8:3.4,wet?lime:rose);
}
// 지팡이 끝에 단 잠금쇠가 풀리면서 웃는 덫이 솟아오른다.
function jaw(g,x,y,z,ang,open,a,wet,small){
  place(g,x,y,ang,z);
  oval(g,0,0,32,9+11*open,'#1c052daa');
  if(!small){
    for(var i=-1;i<=1;i+=2){
      g.save();g.scale(i,1);
      briar(g,15,-6,.7,23,.85,plum);
      briar(g,16,5,1.78,16,.77,rose);
      g.restore();
    }
  }
  grin(g,open,a.big,wet,small);g.restore();
}
function staff(g,x,y,tx,ty,open){
  var len=Math.hypot(tx-x,ty-y);
  place(g,x,y,Math.atan2(ty-y,tx-x),1);
  poly(g,ink,[-5,-2,len*.5,-2,len*.6,-5,len,-2,len,3,len*.67,1,len*.54,4,-5,2]);
  poly(g,brass,[-4,-1,len*.52,-1,len*.58,-3,len,0,len*.61,-1,len*.54,2,-3,1]);
  stroke(g,-4,0,len*.5,0,1,2,rose,gold);
  gem(g,len*.53,0,3+open,lilac);g.restore();
}
// 매 타격에서 시작점과 끝점은 고정한 채 두 꺾임만 뒤집는다. 움직이는 표적이면 끝점도 그 발에 따라간다.
function bolt(g,ax,ay,x,y,seed,z,wet,small){
  var dx=x-ax,dy=y-ay,len=Math.hypot(dx,dy),flip=seed%2?1:-1;
  if(len<1||z<=0)return;
  var elbow=Math.min(15,len*.23)*flip*(.7+.16*(seed%4)),tint=wet?lime:pink;
  place(g,ax,ay,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(len*.36,elbow);g.lineTo(len*.59,-elbow*.73);g.lineTo(len,0);
  g.lineJoin='bevel';
  if(!small){g.strokeStyle=wet?'#7bffc756':'#d465ff68';g.lineWidth=z*10;g.stroke();}
  g.lineWidth=z*6;g.strokeStyle=ink;g.stroke();
  g.lineWidth=z*3.9;g.strokeStyle=wet?green:plum;g.stroke();
  g.lineWidth=z*1.7;g.strokeStyle=white;g.stroke();
  if(!small){
    stroke(g,len*.36,elbow,len*.74,elbow*1.87,6*flip,4*z,wet?pine:wine,tint);
    stroke(g,len*.59,-elbow*.73,len*.68,-elbow*2.3,-3*flip,2*z,plum,tint);
  }
  g.restore();
}
function contact(g,x,y,r,z,wet,small){
  place(g,x,y,r,z);
  var n=small?3:5;
  for(var i=0;i<n;i++){
    g.rotate(2*pi/n);
    poly(g,ink,[-3,2,0,-10-(i%2)*4,3,2]);
    poly(g,wet?lime:lilac,[-2,1,0,-9-(i%2)*3,2,1]);
  }
  gem(g,0,0,4,white);g.restore();
}
X.kind('thornChime',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.beats.length,b=a.beats[n-1],age=b?v.gclk-b.at:0,t=v.gclk-a.at;
  var small=M.compactCast(v),still=v.calmN,wet=false;
  if(a.end&&(still||age>=.68))return;
  var release=a.end?ramp((age-.16)/.51):0,span=a.times[a.big?0:2];
  var pulse=still?0:b?1-out(age/span):0;
  var cycle=still?.55:a.end?.5+.5*pulse:.5-.43*cos(2*pi*t/span);
  var rise=still?1:out((t+.028)/(a.big?.21:.13))*(1-release);
  var open=still?.67:sat(cycle+.31*pulse),lean=still?0:.09*sin(t*16)+.12*pulse;
  var x=w.x*16+8,y=w.y*16+7;
  var tx=x-a.s*(14-7*pulse+4*lean)*rise,ty=y-5-(24+3*open)*rise;
  var size=(.35+.65*rise)*(small?.7:a.big?1.06:.92);
  g.save();g.globalAlpha*=1-release;
  staff(g,x+4*a.s,y-2,tx,ty,open);
  var len=a.end?.43:b&&b.main?.23:span;
  if(b&&age<len){
    var q=still?.32:sat(age/len),z=(1-q*q)*(b.main?1.15:.92);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],victim=visible(v,h.id);if(!victim)continue;
      var xx=victim.u.dead?h.x:victim.x*16+8,yy=victim.u.dead?h.y:victim.y*16+6;
      var venom=poisoned(v,a,h.id);
      if(venom)wet=true;
      g.save();if(!still)g.globalAlpha*=1-ramp((q-.34)/.65);
      if(!still)bolt(g,tx,ty,xx,yy,n+i*3,z,venom,small);
      contact(g,xx,yy,still?0:n*.61+q,z*.82,venom,small);
      g.restore();
    }
    for(i=0;i<b.guards.length;i++){
      var block=visible(v,b.guards[i]);if(!block)continue;
      var bx=block.x*16+8,by=block.y*16+9;
      stroke(g,bx-9,by+3,bx+9,by+3,-19,5*z,bone,white);
    }
  }
  jaw(g,tx,ty,size,a.s*lean,open,a,wet,small);g.restore();
}});
// 각성의 마지막에는 독이 걸린 어깨마다 송곳 한 쌍이 내려와 독방울을 물고 남는다.
M.solo.bellatrix={floor:1,delay:.07,span:.76,
  scene:function(g,p){
    var a=p.chime,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var z=p.pulse;
    for(var i=0;i<2;i++)
      stroke(g,p.x-a.s*(29+i*8),p.y+7,p.x-a.s*7,p.y-16,a.s*(9+z*9),4,plum,i?rose:lilac);
  },
  draw:function(g,p,t,v){
    var a=p.chime,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||v.calmN)return;
    for(var i=0;i<a.venom.length;i++){
      var h=visible(v,a.venom[i]),m=h&&M.worn(v,h,'toxin');if(!m||m.a!==a)continue;
      var q=ramp((t-.035*i)/.84),high=sin(pi*q),s=i%2?-1:1;
      var x=w.x*16+8-a.s*11,y=w.y*16-21;
      var xx=h.x*16+8-(h.u.face<0?-4:4),yy=h.y*16+9;
      place(g,x+(xx-x)*q+12*s*high,y+(yy-y)*q-(16+4*i)*high,s*.39*high,1.2-.62*q);
      for(var j=-1;j<=1;j+=2){
        place(g,j*(3+8*high),0,j*(.8*high+.24),1);
        fang(g,8,3,true);g.restore();
      }
      gem(g,0,1,4,lime);g.restore();
    }
  }
};
})(DS);
