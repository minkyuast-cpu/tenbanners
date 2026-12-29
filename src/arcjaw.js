// 한 사람을 붙잡는 번개와 둘레의 손에 매다는 추는 따로 풀린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,round=Math.round;
var ink='#101028',navy='#26205c',iris='#5e49da',blue='#238fff',ice='#66f1ff',snow='#f4ffff',
    rust='#9b4350',brass='#ffad45',gold='#fff2ab';
function visible(v,id){
  var w=v.vu[id];if(w&&!w.gone&&!w.u.veil&&!w.u.dead)return w;
}
function laterHold(ev,i){
  var id=ev[i].id;
  while(++i<ev.length)if(ev[i].id===id&&ev[i].t==='wiHold')return true;
  return false;
}
function read(c,ev,i){
  var v=c.V,a=c.arcJaw,e=ev[i];
  if(a.cut||a.end||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var main=e.t==='beat',b={at:v.gclk,group:e.i,main:main},first=main&&!e.i,seen=first&&Object.create(null);
  if(e.ids)a.target=e.ids[0];
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side)continue;
    // 첫 차례 끝에 공격이 실제로 낮아진 적은 발이 묶인 적과 다를 수 있다.
    if(first&&h.t==='buff'&&h.s==='atk'&&h.p<0&&!seen[h.id]){
      seen[h.id]=true;
      M.claspLoss(c,w,ev,i,weight);
      if(w.smudge&&w.smudge.a===a)a.weakened.push(h.id);
    }
    if(h.id!==a.target)continue;
    if(first&&h.t==='wiHold'&&h.by===a.id&&!w.u.dead&&w.u._wHoldT>v.sim.t&&!laterHold(ev,i)){
      a.pins.push({id:h.id,until:w.u._wHoldT,at:v.gclk});
      if(c.arcJawArt)c.arcJawArt.dur=Math.max(c.arcJawArt.dur,c.arcJawArt.t+v.gdt+h.dur+.08);
    }
    if(w.u.veil)continue;
    if(h.t==='shd'&&h.v>0)b.block=true;
    if(!b.hit&&h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid)){
      b.hit=h.id;b.x=w.x*16+8;b.y=w.y*16+6;
    }
  }
  if(first)a.first=b;
  if(!main||!M.visibleCaster(v,a))return;
  if(!b.hit){if(b.block)c.sfx('guard');return;}
  c.boom('zap').shake(e.last?(a.big?.42:.32):.16).stop(e.last?.08:.03);
  if(v.calmN)return;
  var x=(b.x-8)/16,y=(b.y-6)/16;
  c.light(x,y,e.last?48:30,ice,e.last?.85:.5,.25);
  c.burst(x,y-.4,[ice,snow,iris],e.last?12:6,{spd:80,up:30,life:.4,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('palpatine',big),{guest:'palpatine',tier:big?5:4,own:1,
    motion:big?'두 갈래 번개로 뼈를 비추고 불꽃 날리기':'번개로 발을 묶고 손목에 추 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.7).castPose(ice).sfx('zap');
      var loss=c.S.eff.find(function(h){return h.s==='atk';});
      var a=M.bindCast(c,'arcJaw',read,{big:big,source:c.v,target:M.castTarget(c),
        life:loss.dur,times:M.beatTimes(c.S),beats:[],pins:[],weakened:[]});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'rise',c.S.beats[0],2);
      c.fx('arcFork',{a:a,dur:c.e.dur+.82});
      c.arcJawArt=c.fx('arcLock',{a:a,dur:c.e.dur+.06});
    },cancel:M.cancelCast
  });
});
function rect(g,c,x,y,w,h){
  g.fillStyle=c;g.fillRect(round(x),round(y),w,h);
}
// 발목 양쪽에서 구리 핀이 박힌다. 우두머리의 짧은 구속도 실제로 풀리기 직전에 빼낸다.
X.kind('arcLock',{L:1,draw:function(g,p,f,time,v){
  var h=p.a.pins[0];if(!h||v.sim.result)return;
  var w=visible(v,h.id),left=h.until-v.sim.t;
  if(!w||left<=0||w.u._wHoldT!==h.until)return;
  var still=v.calmN,q=still?1:out((v.gclk-h.at+.04)/.16)*ramp(left/.19);
  var x=w.x*16+8,y=w.y*16+14;
  for(var s=-1;s<=1;s+=2){
    place(g,round(x)+s*round((1-q)*6),round(y),0,1);g.scale(s,1);
    g.globalAlpha*=.52+.48*q;
    rect(g,ink,0,-1,10,5);rect(g,navy,0,0,9,3);rect(g,ice,0,0,6,1);
    rect(g,ink,5,-5,6,8);rect(g,ink,4,-8,5,6);
    rect(g,blue,6,-4,4,6);rect(g,navy,7,-4,1,5);
    rect(g,brass,5,-7,3,4);rect(g,gold,5,-7,2,2);
    rect(g,snow,6,-3,4,1);rect(g,ice,6,0,4,1);
    g.restore();
  }
}});
// 실제 손목 관절에 건 추가 걸음마다 뒤처진다. 팔을 휘두르면 짧은 줄 끝까지 튕겨 오른다.
function weight(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose);
  var walk=still?0:step===1?1:step===2?-1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var thrust=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var left=w.u.buffs.atk.t,k=still?1:ramp(left/.32);
  var swing=still?0:.42*walk-.88*hit+thrust*1.4+.14*sin((v.gclk-a.at)*5);
  var x=h.x+1.7,y=h.y-.4+walk*.56;
  place(g,x,y,h.angle,h.z);g.globalAlpha*=k;
  rect(g,ink,-2,-2,6,4);rect(g,brass,-1,-1,4,2);rect(g,snow,-1,-1,2,1);
  place(g,2,0,-.5+swing-h.angle,1);
  var len=3+round(thrust*3);
  rect(g,ink,-1,0,3,len+1);rect(g,gold,0,0,1,len);
  g.translate(0,len);
  rect(g,ink,-3,0,7,5);rect(g,ink,-2,5,5,1);rect(g,ink,-1,6,3,1);
  rect(g,a.big?iris:blue,-2,1,5,3);rect(g,ice,-1,4,3,1);rect(g,snow,0,5,1,1);
  rect(g,navy,-1,1,3,2);rect(g,left>a.life*.33?ice:brass,0,1,1,3);
  if(!still&&(thrust>.36||hit>.55)){
    rect(g,ice,0,7,2,3);rect(g,snow,1,9,3,1);rect(g,ice,3,10,1,2);
  }
  g.restore();g.restore();
}
// 같은 꺾임을 세 겹으로 칠한다. 전기가 뻗는 동안 갈라진 끝도 본줄기의 마디에 붙어 있다.
function arc(g,x,y,tx,ty,side,amp,seed,heavy,split){
  var dx=tx-x,dy=ty-y,d=Math.sqrt(dx*dx+dy*dy);
  if(d<1)return;
  var k=side/d,n=heavy?10:5,u,w,xx,yy;
  g.beginPath();g.moveTo(round(x),round(y));
  for(var i=1;i<n;i++){
    u=i/n;
    w=amp*k*sin(pi*u)*(.64+.36*sin(i*7.7+seed)+(i%2?.32:-.32));
    xx=round(x+dx*u-dy*w);yy=round(y+dy*u+dx*w);
    g.lineTo(xx,yy);
    if(split&&(i===3||i===7)){
      g.lineTo(round(xx+dx*.09-dy*k*6),round(yy+dy*.09+dx*k*6));
      g.lineTo(round(xx+dx*.17-dy*k*4),round(yy+dy*.17+dx*k*4));
      g.lineTo(round(xx+dx*.22-dy*k*10),round(yy+dy*.22+dx*k*10));
      g.moveTo(xx,yy);
    }
  }
  g.lineTo(round(tx),round(ty));g.lineJoin='bevel';
  g.lineWidth=heavy?6:3;g.strokeStyle=heavy?'#6843df92':navy;g.stroke();
  g.lineWidth=heavy?3.6:2;g.strokeStyle=side<0?blue:iris;g.stroke();
  g.lineWidth=heavy?1.8:1;g.strokeStyle=heavy?snow:ice;g.stroke();
}
function spark(g,x,y,size){
  rect(g,blue,x-size,y-1,size*2+1,3);rect(g,blue,x-1,y-size,3,size*2+1);
  rect(g,ice,x-2,y-2,5,5);rect(g,snow,x-size,y,size*2+1,1);rect(g,snow,x,y-size,1,size*2+1);
}
// 세 마디 전극이 손끝에서 벌어지고, 한 줄기씩 번갈아 뒤로 밀린다.
function prong(g,x,y,angle,s,big,k){
  place(g,x,y,angle,1);g.scale(1,s);
  var len=big?13:9;
  rect(g,ink,-len,-2,len+1,5);rect(g,navy,-len+1,-1,len-1,3);
  rect(g,ice,-len+1,-1,len-1,1);
  for(var j=0;j<(big?3:2);j++){
    var r=-5-j*4;
    rect(g,ink,r,-3,4,7);rect(g,rust,r+1,-2,2,5);
    rect(g,brass,r+1,-2,2,3);rect(g,gold,r+1,-2,2,1);
  }
  spark(g,0,0,3+round(k*3));g.restore();
}
// 뼈가 비치는 순간은 첫 묶음과 마지막 묶음에 한 번씩만 둔다. 눈과 턱 사이에 어두운 칸을 남긴다.
function bones(g,x,y,k,big,final,small){
  var lift=out(k),s;
  var scale=small?1:(big?1.43:1.26)*(final?1:.87);
  place(g,round(x),round(y-scale*(23+6*lift)),0,scale);
  g.globalAlpha*=1-ramp((k-.53)/.47);
  rect(g,ink,-5,-9,10,17);rect(g,ink,-9,-5,18,10);rect(g,ink,-7,-7,14,14);
  rect(g,ice,-5,-8,10,12);rect(g,ice,-8,-4,16,8);rect(g,ice,-6,-6,12,11);
  rect(g,snow,-4,-7,8,8);rect(g,snow,-7,-4,14,6);
  rect(g,ink,-1,2,2,2);rect(g,ice,-4,5,8,3);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    rect(g,navy,1,-2,5,4);rect(g,navy,3,-3,3,2);rect(g,blue,2,0,3,1);
    rect(g,navy,1,6,1,2);rect(g,navy,3,6,1,2);
    if(!small){
      var spread=15+round(lift*8);
      // 손끝으로 전류가 빠져나가며 접힌 팔꿈치부터 펴진다.
      var elbow=round(5-lift*6),hand=round(elbow-4-lift*6);
      arc(g,4,10,14,elbow,-s,4,s*3,false,false);
      arc(g,14,elbow,spread,hand,s,3,s*3,false,false);
      rect(g,snow,13,elbow-1,3,3);
      spark(g,spread,hand,4);
      for(var j=0;j<4;j++){
        var l=11-j,b=10+j*4;
        rect(g,navy,0,b-1,l+1,4);rect(g,ice,l-2,b+1,2,3);rect(g,snow,0,b,l,2);
      }
    }
    g.restore();
  }
  g.restore();
}
function spill(g,v,a,x,y){
  var age=v.gclk-a.first.at;
  if(age>.55)return;
  g.save();g.globalAlpha*=1-ramp((age-.12)/.43);
  for(var i=0;i<a.weakened.length;i++){
    var id=a.weakened[i],w=visible(v,id);
    if(!w||id===a.target||!w.smudge||w.smudge.a!==a||!M.worn(v,w,'smudge'))continue;
    var tx=w.x*16+8,ty=w.y*16+8;
    arc(g,x,y,tx,ty,i%2?1:-1,6,age*18+i,false,false);
  }
  g.restore();
}
// 이어지는 타격 사이에는 손끝이 번갈아 들리고, 마지막 방전 때 두 갈래가 손에서 떨어진다.
X.kind('arcFork',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a),w=visible(v,a.target);if(!u||!w)return;
  var still=v.calmN,small=M.compactCast(v),dt=v.gclk-a.at,n=a.beats.length,b=a.beats[n-1];
  var end=a.end?v.gclk-a.end.at:0,age=b?v.gclk-b.at:dt;
  var x=u.x*16+8,y=u.y*16+5,tx=w.x*16+8,ty=w.y*16+6;
  var angle=Math.atan2(ty-y,tx-x),dx=cos(angle),dy=sin(angle);
  var reach=still?1:out((dt+.025)/a.times[0]),kick=still?0:1-ramp(age/.16);
  var seed=still?0:.67*n+1.2*sin(age*12),release=still?0:ramp(end/.31);
  var charged=b&&(b.hit||b.block),s;
  if(end<.35){
    g.save();g.globalAlpha*=still?.82:1-ramp((end-.14)/.21);
    for(s=-1;s<=1;s+=2){
      var lead=still?0:kick*(n%2?1:-1)*s;
      var span=(a.big?11:8)-lead*2,head=(a.big?15:11)*reach-lead*3;
      var ax=x+dx*head-dy*s*span,ay=y+dy*head+dx*s*span;
      if(reach>.38&&(!b||charged)){
        var z=b?1:ramp((reach-.38)/.62)*.84;
        var amt=still?5:(a.big?12:8)+4*lead+3*sin(dt*7+s);
        arc(g,ax+(tx-ax)*release,ay+(ty-ay)*release,ax+(tx-ax)*z,ay+(ty-ay)*z,
          s,amt*(1-release),seed+s,!small||s===1,!small&&lead>.45&&a.big);
      }
      prong(g,ax,ay,angle+s*(.34-.36*reach+.23*lead),s,a.big,kick);
    }
    if(!still&&a.first&&!small)spill(g,v,a,tx,ty);
    if(charged)spark(g,tx,ty,b.hit?4+round(4*kick):3);
    g.restore();
  }
  if(still)return;
  var flash=a.end||a.first;
  if(flash&&flash.hit){
    var k=(v.gclk-flash.at)/(a.end?.46:.32);
    if(k<1)bones(g,tx,ty,k,a.big,!!a.end,small);
  }
  if(a.end&&a.end.hit&&end<.76){
    var t=end/.76,q=out(t),r=(a.big?35:28)*q;
    g.save();g.globalAlpha*=1-ramp(t);
    for(s=-1;s<=1;s+=2){
      var ex=tx+s*r,ey=ty+8+6*t;
      arc(g,tx,ty+8,ex,ey,s,7,5*t,false,false);
      spark(g,ex,ey,3);
      if(!small)arc(g,ex,ey,ex+7*s,ey-20*sin(pi*t),-s,5,2*t,false,false);
    }
    g.restore();
  }
}});
M.solo.palpatine={floor:1,delay:.07,span:.91,
scene:function(g,p){
  var a=p.arcJaw,u=a&&a.source;
  if(!u||a.cut||a.end||u.u.dead||u.u.veil||u.gone)return;
  var h=out(p.h*5),r=a.big?23:16;
  for(var s=-1;s<=1;s+=2){
    var x=p.x-sin(p.a)*s*r*h,y=p.y+cos(p.a)*s*r*h;
    arc(g,p.x-cos(p.a)*10,p.y-sin(p.a)*10,x,y,s,6,p.t*5,false,false);
  }
},
draw:function(g,p,t,v){
  var a=p.arcJaw;
  if(!a||!a.end||!a.end.hit||M.compactCast(v)||!M.visibleCaster(v,a)||!visible(v,a.end.hit))return;
  // 여섯 쌍의 불씨가 두 줄로 갈라져 부채처럼 펼쳐진 뒤 허공에서 꺼진다.
  var b=a.end;
  for(var i=0;i<6;i++){
    var q=sat((t-i*.046)*1.34);if(!q||q>=1)continue;
    var k=out(q),h=sin(pi*q);
    for(var s=-1;s<=1;s+=2){
      var r=s*(46-5*i),x=b.x+r*k,y=b.y-9-(13+8*i)*h+q*q*20;
      arc(g,x-r*.26*h,y+(12-2*i)*h,x,y,s,6*h,i+q*4,false,false);
      spark(g,x,y,2+round(h*3));
    }
  }
}};
})(DS);
