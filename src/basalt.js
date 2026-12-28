// 위로 걷어 올린 돌장갑 두 짝이 땅을 찍는다. 부서진 바위는 밀려난 자국과 방어구로 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#241626',shadow='#59283a',brick='#a53d27',rust='#dc5628',clay='#ff9137',gold='#ffca64',sun='#fff3b6';
var slate='#404263',steel='#73869a',sky='#95edf1';
// 첫 연타는 명단이 없는 ultPulse다. 한 박자 안에서 실제로 받은 타격만 모은다.
function read(c,ev,i){
  var a=c.basalt,v=c.V,e=ev[i],b={x:a.big?e.from[0]*16+8:a.x,y:a.big?e.from[1]*16+14:a.y,at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(e.last&&a.big&&h.t==='buff'&&h.s==='def'&&h.p>0)M.wear(c,'def',armor);
      if(e.last&&h.t==='taunt')a.targets=h.ids||[];
      continue;
    }
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.type!=='reflect'&&h.v>0&&h.by===a.id)
      b.hits.push({id:h.id,x:16*w.x+8,y:16*w.y+14});
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.skids.push({id:h.id,x:w.tx,y:w.ty,dx:h.x-w.tx,dy:h.y-w.ty});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('quakeHit').shake(a.big?.36:.26).stop(a.big?.067:.048);
  else c.sfx('punch').shake(.11).stop(.024);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('thing',big),{guest:'thing',tier:big?5:4,own:1,
    motion:big?'땅을 찍고 바위 갑옷 두르기':'바위 주먹으로 올려 치고 땅 찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(clay).dim(c.e.dur+.19).sfx('swell');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'basalt',read,{big:big,x:o[0]*16+8,y:o[1]*16+14,s:c.u.face<0?-1:1,
        beats:[],plan:M.beatTimes(c.S),skids:[],targets:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('basaltFloor',{a:a,dur:c.e.dur+.91});
        c.fx('basaltFist',{a:a,dur:c.e.dur+.64});
      }
    },cancel:M.cancelCast
  });
});
// 굵직한 돌마디마다 윗면, 깨진 모서리, 옆면의 결 방향이 다르다.
function rock(g,x,y,r,z,small){
  place(g,x,y,r,z);
  poly(g,ink,[-6,-5,-3,-8,4,-8,7,-5,7,4,3,8,-4,7,-6,4]);
  poly(g,brick,[-5,-4,-2,-7,4,-7,6,-4,5,4,2,6,-3,5,-5,3]);
  poly(g,rust,[-5,-4,-2,-7,4,-7,5,-4,3,2,-3,4,-5,2]);
  poly(g,clay,[-5,-4,-2,-7,3,-7,5,-4,2,-1,-4,0]);
  poly(g,gold,[-5,-4,-2,-7,3,-7,1,-5,-3,-4,-5,0]);
  if(!small){
    poly(g,shadow,[6,-2,4,2,1,2,3,3,2,6,5,4]);
    g.fillStyle=sun;g.fillRect(-3,-6,3,1);g.fillStyle=brick;g.fillRect(-3,1,2,1);
  }
  g.restore();
}
function fist(g,big,small,open){
  // 손등의 돌을 잇는 쇠띠와 양쪽 쐐기. 막판엔 손등까지 맞물린다.
  poly(g,ink,[-12,3,12,2,13,19,6,23,-8,22,-13,18]);
  poly(g,slate,[-11,8,10,8,11,18,6,21,-7,20,-11,17]);
  poly(g,steel,[-11,9,-6,12,-6,20,-10,17]);
  poly(g,big?sky:gold,[-11,14,1,16,11,14,11,16,0,18,-11,16]);
  poly(g,ink,[-16,-11,14,-10,13,6,8,13,-8,13,-15,6]);
  poly(g,big?gold:brick,[-14,-8,13,-9,11,6,7,11,-7,11,-14,5]);
  rock(g,-7-open,1,-.32,.97,small);
  rock(g,5+open,0,.23,1.11,small);
  rock(g,-1,7,1.47,.69,small);
  for(var j=0;j<4;j++){
    var h=j===1?0:j===2?1:j===0?2:4;
    rock(g,(j-1.5)*(8+open),-11+h-open,.08*(j-1),j===3?.64:.75,small);
  }
  rock(g,-14-open,1,-.44-open*.2,.84,small);
  if(big){
    for(var j=-1;j<=1;j+=2){
      place(g,j*13,14,.17*j,.69);g.scale(j,1);
      poly(g,ink,[-5,-7,5,-6,6,3,-1,11,-5,10]);
      poly(g,steel,[-3,-6,3,-5,4,3,-2,8]);
      poly(g,sky,[-3,-6,3,-5,4,0,1,-3,-3,-1]);g.restore();
    }
    poly(g,ink,[-11,6,-3,10,2,9,9,6,10,9,2,13,-4,13,-11,9]);
    poly(g,sky,[-10,7,-3,11,2,10,9,7,8,9,1,12,-3,12,-10,9]);
    poly(g,sun,[-15,-5,-6,-6,-4,-3,1,-7,8,-5,1,-5,-5,0,-7,-5]);
  }
}
// 먼저 한쪽이 올려 치고, 각성에서는 같은 장갑이 한 번 더 튕겼다가 반대편이 따라온다.
function lift(g,a,n,k,small,still){
  var back=a.big&&n===1,side=a.s*(n===2?-1:1);
  var q=still?.52:back?1-.25*sin(pi*k):ramp((k-(a.big?.08:.23))/(a.big?.92:.77));
  if(n===2){
    // 반대쪽이 올라오는 동안 첫 장갑은 위에서 기다린다.
    var drift=still?0:ramp(k);
    place(g,a.s*(24+12*drift),-38-3*drift,-a.s*(.47+.26*drift),small?.67:1);
    g.scale(a.s,1);fist(g,true,small,0);g.restore();
  }
  var z=(small?.67:1)*(a.big?1:.92);
  if(!still&&!back)z*=.63+.37*out(k*3);
  var x=side*(33+9*sin(pi*q)-9*q),y=-4-34*q+(back&&!still?6*sin(pi*k):0);
  place(g,x,y,side*(.23-.7*q),z);g.scale(side,1);
  if(!small&&q>.06){
    for(var i=-1;i<=1;i++){
      var d=i*10;
      poly(g,i?clay:gold,[d-3,10,d+3,10,d+4,23,d+6,23+19*q,d,22]);
    }
  }
  if(n===2&&!still)g.globalAlpha*=out(k*5);
  fist(g,a.big,small,still?0:1.1*(1-q));
  g.restore();
}
function slam(g,a,k,age,small,still){
  var drop=age>=0?1:still?.37:Math.pow(sat((k-.42)/.58),2.4);
  var q=still?0:out(age/.32),z=(small?.66:1)*(a.big?1.02:.88);
  var up=still?1:ramp(k*2.32),h=still?0:sin(pi*k)*7;
  for(var s=-1;s<=1;s+=2){
    var raised=a.big&&s===a.s,tilt=raised?.73:.47;
    var x=(raised?36:24)*(1-up)+up*(40-8*drop-6*q);
    var y=(raised?-41:-38)*(1-drop)-16*z*drop-h+4*q;
    place(g,s*x,y,-s*(tilt*(1-up)+up*(pi-.58+.49*drop)),z);
    g.scale(s,1);
    if(s!==a.s&&!a.big)g.globalAlpha*=up;
    if(!small&&drop>.02&&age<.1){
      for(var i=-1;i<=1;i+=2)
        poly(g,gold,[10*i,8,15*i,8,14*i,23,17*i,37,11*i,26]);
    }
    fist(g,a.big,small,up*(1-drop));
    g.restore();
  }
}
// 두 주먹이 가장 높이 들렸을 때 손목이 뒤집힌다. 금과 돌가루는 판정 뒤에만 뿌린다.
X.kind('basaltFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,b=a.beats[n-1]||a,small=M.compact(v),still=v.calmN;
  var t=v.gclk-b.at,age=a.end==null?-1:t,prev=n?a.plan[n-1]:0;
  var k=age>=0?1:sat((v.gclk-a.at-prev)/(a.plan[n]-prev));
  if(age<.36){
    place(g,b.x,b.y,0,1);
    g.globalAlpha*=1-ramp((age-.11)/.25);
    if(n>=a.plan.length-1)slam(g,a,k,age,small,still);
    else lift(g,a,n,k,small,still);
    g.restore();
  }
  if(!n||t>(age<0?.26:.53))return;
  var u=still?.32:sat(t/(age<0?.26:.53));
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j],dx=h.x-b.x,dy=h.y-b.y;
    place(g,h.x,h.y,0,1);g.globalAlpha*=1-ramp((u-.52)/.48);
    if(u<.52){
      place(g,0,-4,age<0?-.32*a.s:Math.atan2(dy,dx)+pi*.5,1-.94*ramp(u/.52));
      poly(g,clay,[-9,-5,-3,-3,0,-14,3,-2,10,-7,3,0,6,4,0,2,-6,4,-4,0]);
      poly(g,sun,[-6,-3,-1,-1,0,-12,1,-2,8,-5,2,0,1,2,-3,1]);g.restore();
    }
    if(!still)for(var i=0;i<(small?1:age<0?2:4);i++){
      var r=(i%2?1:-1)*(6+u*(9+3*i)),height=(age<0?9:15)+(j*3+i*7)%11;
      rock(g,r+dx*u*.42,dy*u*.45-height*4*u*(1-u),r*.31,.17+(i%3)*.084,true);
    }
    g.restore();
  }
}});
// 땅이 들리는 순서는 가운데, 바깥 금, 비스듬히 갈라진 돌기둥 순서다.
function ridge(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-7,1,-6,-12,-1,-16,5,-14,7,-2,4,1]);
  poly(g,slate,[-5,0,-5,-12,3,-13,6,-2,3,0]);
  poly(g,steel,[-5,-11,-1,-15,4,-13,2,-9,-2,-8]);
  poly(g,hot?gold:clay,[-5,-11,-1,-15,4,-13,0,-13]);
  poly(g,hot?clay:rust,[-5,-10,-1,-8,-3,-4,-2,0,-5,-1]);
  poly(g,ink,[-5,-6,0,-4,5,-7,1,-3]);
  g.restore();
}
X.kind('basaltFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,b=a.beats[n-1]||a,small=M.compact(v),still=v.calmN;
  var last=a.end!=null,age=last?v.gclk-a.end:0,t=still?.18:age;
  var q=last?out(t/.25):0,heat=last?1-ramp((t-.15)/.42):0;
  place(g,b.x,b.y,0,1);g.globalAlpha*=1-ramp((age-.48)/.39);
  g.save();g.globalAlpha*=last?.78:.46;
  oval(g,0,1,31+q*12,13+q*6,ink);oval(g,0,1,26+q*10,10+q*5,shadow);
  g.restore();
  var count=small?6:a.big?12:9;
  for(var i=0;i<count;i++){
    var ang=(i+.32)*pi*2/count,dx=cos(ang),dy=sin(ang);
    var reach=last?25+q*(24+i%3*5):23+2*n;
    var x=dx*reach,y=dy*reach*.64;
    place(g,0,0,Math.atan2(y,x),1);g.scale(Math.hypot(x,y)/48,i%2?1:-1);
    poly(g,ink,[3,0,16,-4,26,1,34,-3,48,0,35,-1,26,4,18,1]);
    poly(g,heat>.5?gold:brick,[4,0,16,-3,27,2,35,-2,47,0,35,-1,26,3,17,-1]);
    if(!small)poly(g,heat>.5?clay:shadow,[26,2,33,5,38,5,42,8,37,6,32,6]);
    g.restore();
    if(last){
      var lift=out((t-i%3*.022)/.15)*(1-ramp((t-.25-i%3*.035)/.33));
      if(lift>.02)ridge(g,x,y,.54*dx,lift*(i%2?.74:1.1),a.big);
    }else rock(g,x,y,.6*i,.44+.09*n,small);
  }
  g.restore();
  // 벽이나 다른 적에 막혔을 때는 발밑을 파지 않는다. 밀린 길의 양옆으로 자갈이 쌓인다.
  for(i=0;i<a.skids.length;i++){
    var m=a.skids[i],w=v.vu[m.id];if(!w||w.gone||w.u.veil)continue;
    var d=Math.hypot(m.dx,m.dy),len=16*d*sat(((w.x-m.x)*m.dx+(w.y-m.y)*m.dy)/(d*d));
    if(len<3)continue;
    place(g,m.x*16+8,m.y*16+14,Math.atan2(m.dy,m.dx),1);
    g.globalAlpha*=1-ramp((age-.39)/.39);
    poly(g,ink,[0,-3,len*.5,-5,len,-2,len,2,len*.76,4,0,3]);
    poly(g,brick,[0,-2,len,-1,len,2,1,1]);
    for(var j=3;j<len;j+=small?11:6)rock(g,j,j%4>1?-4:4,j,.24,true);
    g.restore();
  }
}});
// 얼굴과 발을 비우고 양 어깨와 팔뚝에 판석을 겹친다. 방어가 있을 때만 안쪽으로 잠긴다.
function armor(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),s=front?1:-1;
  var open=still?0:1-ramp((v.gclk-a.end)/.36);
  var guard=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var thrust=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,s*(5.4+open*6-guard)+thrust,-7.7+open*5-guard,0,front?.87:.82);
  g.scale(s,1);
  poly(g,ink,[-3,-2,3,-4,5,1,4,6,-1,5]);
  poly(g,slate,[-2,-1,3,-3,4,1,3,5,0,4]);
  for(var i=1;i>=0;i--){
    place(g,1+i*(1+thrust),i*(3+open*2)-thrust,.24+open*.43-guard*.3,.54);
    rock(g,0,0,1.3,1,small);
    poly(g,sky,[-6,1,3,3,7,0,4,5,-3,4]);
    g.restore();
  }
  g.restore();
}
// 도발이 남은 상대가 돌아보는 방향으로 작은 바위 쐐기를 돌려놓는다.
M.solo.thing={floor:0,delay:.12,span:.78,
  scene:function(g,p){
    var a=p.basalt;if(!a||a.cut||a.beats.length)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x+s*(36-4*p.h),a.y+1,0,.76);
      g.scale(s,1);
      poly(g,ink,[-16,1,-12,-3,-7,-2,1,-6,6,-4,14,-5,18,0,6,4,-3,3,-7,5]);
      poly(g,rust,[-14,0,-7,-1,2,-4,11,-3,17,0,6,1,2,0,-4,3]);
      poly(g,gold,[-10,0,1,-2,11,-1,2,0,-4,2]);
      ridge(g,10,0,.51,.51,a.big);
      if(a.big)ridge(g,4,-2,.23,.68,true);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.basalt;if(!a||a.cut||a.end==null)return;
    var self=v.vu[a.id];if(!self||self.gone||self.u.veil||self.u.dead)return;
    for(var i=0;i<a.targets.length;i++){
      var w=v.vu[a.targets[i]];
      if(!w||w.gone||w.u.veil||w.u.dead||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
      place(g,w.x*16+8,w.y*16+14,Math.atan2(self.y-w.y,self.x-w.x),1);
      g.translate(8+5*out(t),0);
      poly(g,ink,[-4,-6,7,0,-4,6,-1,0]);
      poly(g,clay,[-2,-4,5,0,-2,4,0,0]);poly(g,sun,[-2,-4,5,0,0,0]);
      g.restore();
    }
  }
};
})(DS);
