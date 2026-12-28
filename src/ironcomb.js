// 쇠장갑에서 날 셋이 따로 미끄러져 나온다. 크게 긋는 박자와 그사이에 실제로 맞은 횟수는 나눠 센다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#170e21',iron='#424664',steel='#9eb2c8',snow='#effaff',red='#d8182c',dark='#5a0713',
    rose='#ff5343',gold='#ffcf3a',bronze='#a54d1c',cream='#fffac8',mint='#8affb5';
var angles=[.5,2.5,-.35,1.7,3.5,.95],chips=[red,dark,snow];
function read(c,events,i){
  var a=c.comb,v=c.V,e=events[i],ids=e.ids||[],prev;
  var x=c.v?c.v.x:c.ux,y=c.v?c.v.y:c.uy;
  var b={at:v.gclk,hits:[],gain:0,x:x*16+8,y:y*16+8};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&a.big&&h.t==='buff')M.wearEvent(c,events,i,'atk',carry);
    // 보호막이 모두 막아도 회복은 따로 일어난다. 체력이 실제로 오른 순간만 잇는다.
    if(h.t==='heal'&&h.id===a.id&&h.v>0&&prev){
      b.gain+=h.v;
      var last=a.sips[prev.u.id];
      if(!last||b.at-last.at>=.21)a.sips[prev.u.id]={at:b.at,x:prev.x*16+8,y:prev.y*16+8,id:prev.u.id};
      prev=null;continue;
    }
    if(h.t==='hit')prev=null;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='shd'&&h.v>0&&!w.u.veil)prev=w;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys'&&!w.u.veil){
      b.hits.push(h.id);prev=w;
    }
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var m=w.u.st.mark;
      if(m&&m.p===a.power&&(!c.ally||m.by===a.id))M.clasp(c,w,'st','mark',brand);
    }
  }
  if(e.t!=='beat')return;
  var big=a.big;
  if(!e.last){
    if(!b.hits.length)return;
    b.angle=angles[e.i%6];b.side=e.i%2?1:-1;
    a.cuts.push(b);
    c.sfx(e.i%2?'slash':'wolvieSnikt').shake(big?.18:.14);
    if(!c.calm){
      c.lunge(a.s*cos(b.angle),sin(b.angle));a.lunge=c.v&&c.v.lunge;
      for(var j=0;j<b.hits.length&&j<4;j++){
        var target=v.vu[b.hits[j]];
        c.burst(target.x,target.y-.2,chips,big?2:4,{spd:50,up:38,life:.45,size:2});
      }
      if(big&&e.i===4){
        c.pose('sink',a.times[a.times.length-1]-c.S.beats[e.i],6).sfx('charge');
        a.pose=c.v&&c.v.skp;
      }
    }
    return;
  }
  if(!b.hits.length)return;
  c.boom(big?'yoruCut':'wolvieSnikt').shake(big?.45:.28).stop(big?.09:.06);
  if(c.calm)return;
  c.light(x,y,44,snow,.75,.3).spray(x,y-.2,chips,big?18:12,-pi/2,3,{spd:125,up:44,life:.55,size:2});
  if(big){
    c.flash(snow,.09).wash(dark,.1,1);
    for(var k=-1;k<=1;k++)c.fx('uf_scar',{x:x-2.6*a.s,y:y+1.6+k*.9,a:a.s>0?-.4:pi+.4,len:84,w:2,c:red,c2:snow,grow:.1,dur:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('wolvie',big),{guest:'wolvie',tier:big?5:4,own:1,
    motion:big?'쇠장갑으로 크게 찢고 날 세 개 남기기':'쇠장갑을 펴서 엇갈려 할퀴기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(red).sfx('wolvieSnikt');
      if(!c.calm){
        c.pose('sink',c.S.beats[0],big?5:4).light(c.ux,c.uy,34,red,.5,c.S.beats[0]);
        if(big)c.ring(c.ux,c.uy,48,red,{dur:.35,w:2}).sfx('ichigoRoar');
      }
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'comb',read,{big:big,s:c.u.face<0?-1:1,taps:[],cuts:[],sips:Object.create(null),
        times:M.beatTimes(c.S),power:mark.p,pose:c.v&&c.v.skp});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.fx('combCuts',{a:a,dur:c.e.dur+1.07});
      c.fx('combRig',{a:a,dur:c.e.dur+1.03});
    },
    cancel:function(c){
      M.cancelCast(c);
      if(!c.v)return;
      if(c.v.skp===c.comb.pose)c.v.skp=null;
      if(c.v.lunge===c.comb.lunge)c.v.lunge=null;
    }
  });
});
function spark(g,x,y,z,col){
  place(g,x,y,.23,z);
  poly(g,col,[0,-1,.16,-.22,.8,0,.16,.21,0,1,-.16,.21,-.8,0,-.16,-.21]);g.restore();
}
// 안쪽부터 날이 길게 나오는 접이식 쇠장갑. 짧게 쥔 동안에도 가운데 노란 축은 같은 자리에 있다.
function claw(g,big,q,fine){
  poly(g,ink,[-12,-5,-6,-8,5,-7,8,0,5,7,-6,8,-12,5]);
  poly(g,iron,[-10,-4,-6,-7,2,-6,5,4,-5,7,-10,4]);
  poly(g,big?gold:steel,[-10,-4,-7,-5,-6,5,-9,4]);
  for(var i=-1;i<=1;i++){
    var u=sat(q*(i===0?1.36:1)),L=(i===0?30:24)*(big?1.19:1);
    place(g,1,i*4.6,i*(.04+.097*u),1);
    g.scale(.25+.75*u,1);
    poly(g,ink,[0,-3,L*.47,-4,L*.82,-1,L,4,L*.78,2,L*.44,1,0,3]);
    poly(g,big?gold:steel,[2,-2,L*.46,-3,L*.8,-.5,L-2,3,L*.7,1,L*.42,0,2,2]);
    poly(g,snow,[2,-2,L*.46,-3,L*.8,-.5,L-3,2,L*.55,-1,2,0]);
    if(fine)poly(g,big?red:iron,[2,1,L*.5,-1,L*.76,1,L*.46,0,2,2]);
    g.restore();
  }
  poly(g,ink,[-6,-6,3,-9,8,-5,5,1,8,5,3,9,-6,6]);
  poly(g,big?bronze:iron,[-5,-5,2,-8,6,-5,3,1,6,5,2,8,-5,5]);
  poly(g,big?gold:steel,[-5,-5,2,-8,6,-5,2,-3,-5,1]);
  poly(g,ink,[-5,0,-1,-5,4,0,0,5]);
  poly(g,red,[-4,0,-1,-4,3,0,0,4]);
  poly(g,cream,[-2,0,0,-2,1,0,-1,2]);
  if(fine&&q>.58)spark(g,12+q*9,-1,3.2,cream);
}
// 세 줄의 크기와 톱니 자국은 그대로 둔다. 몸이 이동해도 이미 그은 자국은 때린 칸에 남는다.
function slash(g,x,y,angle,side,len,gap,width,age){
  if(age<=0||age>=1)return;
  X.KINDS.wolvie_claw.draw(g,{a:angle,s:side,len:len,gap:gap,w:width},age,0,null,x,y);
}
X.kind('combCuts',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compact(v),b=a.big;
  var x=w.x*16+8,y=w.y*16+8;
  if(!a.end){
    var u=v.calmN?.74:ramp((v.gclk-a.at)/a.times[a.times.length-1]);
    place(g,x,y,0,1);g.scale(1,.53);
    for(var i=0;i<3;i++){
      place(g,0,0,a.s*(i*2*pi/3+u*3),1-u*.28);
      stroke(g,36,-9,0,-36,-13,5,dark,rose);
      if(!small)stroke(g,32,-11,9,-33,-8,2,red,cream);
      g.restore();
    }
    g.restore();
  }
  if(v.calmN)return;
  g.save();
  for(var j=a.cuts.length-1;j>=0;j--){
    var c=a.cuts[j],t=(v.gclk-c.at)/(b?.26:.34);
    if(t>=1||small&&j<a.cuts.length-1)break;
    var z=c.angle+c.side*.08;
    place(g,c.x,c.y,0,1);g.scale(a.s,1);
    slash(g,cos(z*2.1+j)*11,sin(z*2.1+j)*8,z,c.side,b?70:62,b?8.5:8,b?2.7:2.4,t);
    g.restore();
  }
  g.restore();
}});
// 왼쪽과 오른쪽을 번갈아 당긴다. 마지막에 장갑이 양옆으로 벌어지면서 두 갈래로 엇갈린다.
function pair(g,a,v,x,y,t,d,small){
  if(a.end&&d>.34)return;
  var still=v.calmN,b=a.big,taps=a.taps,n=taps.length;
  if(still&&a.end)return;
  var span=a.times[a.times.length-1],up=still?1:out(t/(b?.14:.18));
  var turn=still?0:ramp((t-span+.15)/.15);
  var open=still?.7:up*(.8+.2*sin(n*1.7)),away=a.end?out(d/.34):0;
  var last=n?a.times[n-1]:0,blend=a.end?0:sat((t-last)/(a.times[n]-last));
  var beat=(n+blend)/(b?5:2);
  var scale=(small?.65:1)*(b?1.03:.94)*(1-.72*away);
  for(var s=-1;s<=1;s+=2){
    var hand=s*a.s,swing=still?0:hand*up*cos(beat*pi)*(1-turn);
    var xx=13+18*up+turn*13+6*swing,yy=-2-13*swing-8*turn+10*away;
    var angle=-1.23-.77*swing-1.42*turn+1.4*away;
    if(!small){
      var hinge=xx-7*scale*cos(angle),lift=yy-7*scale*sin(angle);
      var bend=-s*(10+5*swing);
      stroke(g,x+4*s,y+3,x+s*hinge,y+lift,bend,6*(1-away),dark,red);
      stroke(g,x+4*s,y+3,x+s*hinge,y+lift,bend,2*(1-away),b?gold:steel,cream);
    }
    place(g,x+s*xx,y+yy,0,scale);
    g.scale(s,1);g.rotate(angle);g.globalAlpha*=1-away;
    claw(g,b,open*(1-away),!small);
    g.restore();
  }
}
X.kind('combRig',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compact(v),x=w.x*16+8,y=w.y*16+8,b=a.big;
  var t=v.gclk-a.at,d=a.end&&v.gclk-a.end.at;
  pair(g,a,v,x,y,t,d,small);
  if(a.end&&a.end.hits.length&&d<(b?.95:.6)&&!v.calmN){
    place(g,a.end.x,a.end.y,0,small?.78:1);g.scale(a.s,1);
    if(b)X.KINDS.wolvie_tear.draw(g,{a:-.5,s:1,len:158,gap:21,w:7,dur:.95},d/.95,0,v,0,0);
    else for(var s=-1;s<=1;s+=2)slash(g,0,0,s>0?.62:pi-.62,s,92,10,3.6,d/.6);
    g.restore();
  }
  if(v.calmN)return;
  var n=a.taps.length,h=n&&a.taps[n-1];
  if(h&&v.gclk-h.at<.11){
    for(var i=0;i<h.hits.length;i++){
      var o=v.vu[h.hits[i]];if(!o||o.gone||o.u.veil)continue;
      spark(g,o.x*16+8+(n%3-1)*4,o.y*16+8,(small?4:7)*(1-ramp((v.gclk-h.at)/.11)),cream);
    }
  }
  for(var key in a.sips){
    var r=a.sips[key],unit=v.vu[r.id],q=(v.gclk-r.at)/.28;
    if(q>=1||!unit||unit.gone||unit.u.veil)continue;
    var wave=out(q),u=r.x+(x-r.x)*wave,z=r.y+(y-r.y)*wave-6*sin(pi*wave);
    if(!small)stroke(g,r.x,r.y,u,z,-6,5*(1-q),red,mint);
    spark(g,u,z,6*(1-q),mint);
  }
}});
// 붉은 표식은 맞은 적의 발밑에 매단다. 손의 장갑은 내 공격이 실제로 강해진 동안만 남긴다.
function brand(g,a,w,v){
  var fall=v.calmN?0:1-ramp((v.gclk-a.end.at)/.39);
  place(g,0,-.5,0,.82+.2*fall);
  poly(g,ink,[-10,-4,-2,-1,10,-4,6,2,0,4,-7,2]);
  poly(g,red,[-9,-3,0,0,9,-3,5,1,0,3,-6,1]);
  for(var j=-1;j<=1;j++){
    var x=j*4;
    poly(g,a.big?gold:snow,[x-2,3,x,-2,x+3,-4,x+1,0]);
  }
  g.restore();
}
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,small=M.compact(v),hand=M.wrist(a,name,pose);
  var walk=!still&&w.t<1?sin(pi*w.t):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var l=!still&&w.lunge,h=l?sin(pi*sat(l.t)):0;
  var lock=still?0:1-ramp((v.gclk-a.end.at)/.84);
  var angle=hand.angle-.79-.51*hit+walk*(step===1?.36:-.13)+.53*lock;
  if(h){
    var dir=Math.atan2(l.dy,(w.u.face<0?-1:1)*l.dx)-angle;
    angle+=Math.atan2(sin(dir),cos(dir))*h;
  }
  place(g,hand.x,hand.y,angle,hand.z*(.44+.17*lock+.14*h));
  if(h&&!small)for(var i=-1;i<=1;i++)stroke(g,0,i*6,46,i*8,-33*h,7*h,red,cream);
  claw(g,true,.33+.67*h+.19*walk+.12*hit,false);
  g.restore();
}
M.solo.wolvie={floor:0,delay:.29,span:.79,
  scene:function(g,p){
    var a=p.comb;if(!a||a.cut||a.end)return;
    var u=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+36*s,p.y+13,p.x+5*s,p.y,-13*s,5*u,red,gold);
  },
  draw:function(g,p,t,v){
    var a=p.comb,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!a||!a.end||!r||r.a!==a||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+8,k=ramp(t);
    // 크게 갈라진 틈에서 장갑을 회수해 손목 둘레에 잠근다.
    for(var s=-1;s<=1;s+=2){
      var q=s*a.s,d=1-k;
      var dx=(56*d+7)*q,dy=(s*27-6)*d-16*sin(pi*k);
      stroke(g,x+dx,y+dy,x+q*5,y,-16*q,7*sin(pi*k),gold,cream);
      place(g,x+dx,y+dy,0,1.13-.73*k);g.scale(-q,1);
      g.rotate(.89*s*d-.44);claw(g,true,d,!M.compact(v));g.restore();
    }
  }
};
})(DS);
