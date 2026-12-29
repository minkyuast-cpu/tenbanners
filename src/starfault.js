// 달궈진 운석이 갈라진 자리에 다음 별이 떨어진다. 시각은 전투에서 받은 타격을 따른다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var sin=Math.sin,pi=Math.PI,round=Math.round;
var ink='#191426',coal='#382336',stone='#5a4758',ash='#978291',wine='#982f29',fire='#f3571b',
    amber='#ff9a3a',heat='#ffe0a0',white='#fffde0';
X.sound && X.sound('mad_hit', function (tone, noise) { noise(0.5, 0.3, 260, 0.6, 0, 'lowpass'); tone(80, 32, 0.5, 'sawtooth', 0.12); }, 1.6);
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),w,h);}
function read(c,ev,i){
  var a=c.fault,b=M.readFall(c,ev,i,shard,a.big&&sole);
  if(!M.visibleCaster(c.V,a))return;
  var x=(a.x-8)/16,y=(a.y-8)/16,big=a.big&&a.end;
  if(a.end)c.boom('mad_hit').shake(big?.45:.3).stop(big?.09:.06);
  else c.sfx('quakeHit').shake(.28).stop(.04);
  if(c.V.calmN)return;
  c.light(x,y,big?46:36,heat,.8,.45).flash(heat,big?.1:.06);
  c.fx('shock',{x:x,y:y,r0:4,r:big?49:36,w:4,dust:ash,c:amber,dur:.65});
  if(big)c.wash(amber,.08,.6);
  if(a.end)c.fx('stain',{x:x,y:y+.3,r:big?30:22,a:.7,c:ink,c2:wine,dur:2.4});
  if(b.hits.length)c.burst(x,y,[coal,fire,heat],big?16:9,{spd:70,up:80,grav:160,life:.9,size:3});
}
function cast(c){
  var big=!!c.S.wa,times=M.beatTimes(c.S).map(function(t){return c.e.fall+t;});
  D.WI_FXH.con(c);c.dim(c.e.dur+.37).castPose(amber).sfx('dark');
  var origin=M.diamondCenter(c,c.tiles);
  var a=M.bindCast(c,'fault',read,{big:big,power:c.S.eff.find(function(e){return e.s==='mark';}).p,
    x:origin.x,y:origin.y,times:times,taps:[],slow:[],mark:[]});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,'rise',.5,big?5:3);
  c.sfx('fallWhistle').light(c.ux,c.uy-1,22,amber,.4,.5);
  c.fx('starfault',{a:a,dur:times[times.length-1]+1.12});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('madara',big),{guest:'madara',own:1,tier:big?5:4,
    motion:big?'첫 운석이 가른 틈에 반대편에서 두 번째 별 내리꽂기':'비스듬히 운석을 떨궈 지면 쪼개기',cast:cast,cancel:M.cancelCast});
});
// 부서진 운석 조각. 팔을 뻗을 때는 끝이 뒤로 눕고 맞을 때는 달궈진 단면이 드러난다.
function flake(g,hot){
  box(g,ink,-3,-5,6,6);box(g,ink,-2,-9,4,5);box(g,ink,-1,-11,2,3);
  box(g,coal,-2,-4,4,4);box(g,stone,-1,-8,2,5);box(g,hot?white:heat,-1,-10,1,6);
  box(g,hot?heat:fire,0,-5,2,4);box(g,hot?white:amber,-2,-3,3,1);
}
function shard(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var glow=still?1:ramp(4*w.u.st.mark.t/w.seam.full);
  place(g,h.x+2*atk,h.y+walk,h.angle-.6+.21*walk-1.27*atk+.93*hit,h.z*(.7+.24*glow));
  g.globalAlpha*=.5+.5*glow;
  flake(g,hit>.3);
  if(a.big){place(g,2,0,.72,.7);flake(g,hit>.3);g.restore();}
  if(!M.compact(v)&&atk+hit>.24){
    box(g,fire,-1,-12-round(4*atk),2,4);box(g,heat,2,-13-5*hit,1,3);
  }
  g.restore();
}
function sole(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+atk+hit),1-Math.max(0,s*walk)*2-2*hit,.25*walk+.32*s*hit-.3*atk,.92);
    g.globalAlpha*=still?1:.42+.58*ramp(5*w.u.st.slow.t/w.snare.full);
    box(g,ink,-4,-3,8,4);box(g,ink,-3,-5,4,3);box(g,stone,-3,-2,6,2);
    box(g,hit?heat:fire,-2,-4,2,3);box(g,amber,0,-2,3,1);
    if(!M.compact(v)&&s*walk<0)box(g,coal,-7,-1,2,2);
    g.restore();
  }
}
// 용암이 흐르는 단층. 밝은 면은 낙하 방향, 뒤쪽에는 재가 쌓인다.
var crust,rows=[
  '......kkkkkk......','....kksaaasskk....','...ksaaasskkssk...',
  '..ksasssskcwcssk..','.ksssscckkcckcck..','.ksccckkfhskkkkkk.',
  'ksccckkfhkcsaaack.','kccckfhfkkcscsscck','kcskkhkccckkcckcck',
  'ksskhkccsskckkkckf','kckfkkcscckkfackfh','kckafkkcckfhkkkfhh',
  '.kkkafkkkffkkkfhh.','.kfkkafhhkkkffhwh.','..kffkhkkkffhhww..',
  '...hhffkffhhwww...','....hhhahwwww.....','......wwwww.......'];
function basalt(g,x,y,k,turn){
  if(!crust){
    crust=document.createElement('canvas');crust.width=crust.height=18;
    var ctx=crust.getContext('2d'),pal={k:ink,c:coal,s:stone,a:ash,w:white,h:heat,f:fire};
    for(var j=0;j<18;j++)for(var i=0;i<18;i++){
      var c=pal[rows[j][i]];if(c)box(ctx,c,i,j,1,1);
    }
  }
  place(g,round(x),round(y),turn,k);g.imageSmoothingEnabled=false;g.drawImage(crust,-9,-9);g.restore();
}
function drop(g,a,t,second,small,still){
  var s=second?-1:1,q=still?.66:t*(.55+.45*t),r=(second?29:a.big?20:18)*(.55+.45*q);
  var x=a.x+s*(second?63:46)*(1-q),y=a.y-(second?91:63)*(1-q)-r*.31;
  var length=r*(still?1.4:small?2.8:4.55);
  place(g,x,y,s*.6,1);
  g.globalAlpha*=.73;
  P.poly(g,ink,[-r,0,-.71*r,-length*.59,-.44*r,-length*.45,0,-length*1.08,r*.36,-length*.5,r*.66,-length*.67,r,0]);
  P.poly(g,fire,[-r*.98,2,-r*.35,-length*.79,-r*.2,-length*.35,0,-length,r*.64,-length*.56,r,1]);
  P.poly(g,heat,[-r,1,-r*.66,-length*.42,-r*.2,-r*.85,r*.24,-length*.74,r,1]);
  if(!small)for(var j=0;j<6;j++){
    var z=still?.38:(t*2.25+j*.27)%1;
    box(g,j%2?amber:heat,(j%2?-1:1)*(.8+.4*z)*r,-r*.45-z*length,2,3+round(r*(1-z)*.7));
  }
  g.restore();
  basalt(g,x,y,r/9,s*(still?.5:.12+q*.55));
}
// 충돌 중심은 비우고 두 갈래로 꺾인 지층을 밀어낸다. 먼 조각일수록 늦게 떠오른다.
function split(g,a,age,heavy,small,still){
  var t=still?.38:sat(age/.93),q=out(t*2.15),r=heavy?50:36;
  place(g,a.x,a.y+5,0,1);
  if(!still)g.globalAlpha*=1-ramp((t-.51)/.49);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);var l=r*q;
    P.poly(g,ink,[0,-4,l*.3,-6,l*.48,1,l*.81,-1,l*1.18,6,l*.76,2,l*.47,8,l*.26,0,0,2]);
    P.poly(g,heat,[0,-2,l*.3,-3,l*.46,3,l*.81,1,l*1.13,5,l*.8,2,l*.46,6,l*.29,-1,0,1]);
    for(var j=0;j<(small?2:heavy?6:4);j++){
      var u=sat((t-j*.035)/.8),lift=4*u*(1-u),x=11+out(u)*(9+j*6),h=(heavy?35:25)-j*2;
      if(!u||u===1)continue;
      place(g,x,3-lift*h*(j%2?.49:1),.28+u*(j%2?1.8:-1.6),(.83+.25*(j%3))*(heavy?1.32:1));
      flake(g,u<.26);g.restore();
      if(!small)box(g,j%2?fire:heat,x+3,1-lift*(h+6),2,3);
    }
    g.restore();
  }
  if(!still&&t<.47){
    var b=sat(t/.47),rr=r*(.32+.54*out(b*2.1));
    g.globalAlpha*=1-ramp(b);
    // 충돌 직후에는 달아오른 속살 위로 검은 껍질이 양옆으로 터져 나간다.
    place(g,0,-b*12,0,rr/21);
    P.poly(g,wine,[-22,-1,-17,-5,-20,-11,-9,-8,-11,-15,-5,-12,0,-17,7,-9,16,-14,14,-6,22,-8,19,2,12,9,-4,10,-16,6]);
    P.poly(g,fire,[-20,-2,-15,-3,-16,-8,-5,-7,-1,-15,6,-6,13,-10,12,-3,19,-5,17,4,7,8,-10,7]);
    P.poly(g,heat,[-17,0,-9,-5,-6,-3,0,-10,4,-4,10,-6,11,-2,17,-1,10,5,-7,6]);
    P.oval(g,0,1,11,3,white);g.restore();
    if(!small)for(var side=-1;side<=1;side+=2){
      place(g,side*rr*(.46+b*.87),-rr*(.18+b*(side>0?.21:.52)),side*(.12+b*1.2),rr/28);
      g.scale(side,1);
      P.poly(g,ink,[-4,-3,-1,-9,6,-6,8,3,5,7,-2,6,1,1]);
      P.poly(g,stone,[-3,-4,0,-8,5,-5,2,0]);box(g,amber,-2,-5,2,5);box(g,fire,0,1,2,4);
      g.restore();
    }
  }
  g.restore();
}
X.kind('starfault',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var now=v.gclk,still=v.calmN,small=M.compactCast(v),b=a.taps[0],next=a.big&&b;
  if(b&&!a.end&&now-b.at<.93)split(g,a,now-b.at,false,small,still);
  if(a.end){
    if(now-a.end.at<.93)split(g,a,now-a.end.at,a.big,small,still);
    return;
  }
  var t=sat((now-a.at-(next?a.times[0]:0))/(next?a.times[1]-a.times[0]:a.times[0]));
  var r=still?18:(next?32:24)*(.37+.63*ramp(t));
  g.save();g.globalAlpha*=.54;P.oval(g,a.x,a.y+5,r,r*.4,ink);g.restore();
  drop(g,a,t,!!next,small,still);
}});
M.solo.madara={floor:1,delay:.05,span:1.18,
  scene:function(g,p){
    var a=p.fault;if(!a||a.cut||a.end)return;
    var h=sin(pi*p.h),s=p.v%2?1:-1;
    basalt(g,p.x+s*(8+3*h),p.y-4-7*h,.38+.21*h,s*h);
  },
  draw:function(g,p,t,v){
    var a=p.fault;if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    var q=out(t*2.6),shut=ramp((t-.37)/.63),r=18+21*q;
    place(g,a.x,a.y+5,0,1);g.scale(1,.46);g.globalAlpha*=1-shut;
    for(var i=0;i<12;i++){
      g.rotate(pi/6);
      var y=-r-(i%3)*2,u=(1-shut)*(i%2?9:15);
      P.poly(g,ink,[-8,y+4,-11,y-u,-1,y-u-5,8,y-u,7,y+6]);
      P.poly(g,stone,[-8,y-u,-1,y-u-3,6,y-u,3,y-u+4]);
      P.poly(g,i%3?fire:amber,[-8,y+4,-6,y-u,0,y+1,6,y+3,2,y+7]);
      if(i*10<a.end.drain)box(g,heat,-3,y,3,6);
    }
    g.restore();
  }
};
})(DS);
