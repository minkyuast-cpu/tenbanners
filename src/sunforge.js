// 한 타마다 발밑에 남기는 칼자국. 끝에서야 둘레까지 베고 손잡이의 해가 방패가 된다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#21152a',plum='#641331',red='#cc2521',hot='#ff6120',honey='#ffb51b',pale='#fff097',white='#fffdf0';
function read(c,ev,i){
  var a=c.sunforge,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  a.tid=id;
  if(w&&!w.gone&&!w.u.veil){a.x=w.x*16+8;a.y=w.y*16+8;}
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='buff'&&h.id===a.id&&h.s==='def'&&h.p>0&&c.u.buffs.def&&c.u.buffs.def.p===h.p){
      M.wear(c,'def',parry);
    }
    // 둘레 베기는 마지막 본타의 대상 목록에 없다. 실제로 맞은 자리만 밝힌다.
    if(h.t!=='hit'||h.type==='reflect'||h.type==='poison'||h.type==='burn'||h.by!==a.id||h.v<=0)continue;
    w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id,main:h.series===c.qid});
  }
  if(e.last){
    a.end=b;
    if(b.hits.length)c.boom(a.big?'yoruCut':'fireRoar').stop(a.big?.087:.058).shake(a.big?.45:.32);
    else c.sfx('guard');
  }else if(b.hits.length&&a.sound!==b.at){
    c.sfx(a.beats.length%3?'slash':'fire');a.sound=b.at;
  }
  if(!c.calm&&b.hits.length)c.light((a.x-8)/16,(a.y-8)/16,e.last?43:19,honey,e.last?.74:.34,.15);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('yoriichi',big),{guest:'yoriichi',own:1,tier:big?5:4,
    motion:big?'열두 칼길로 해를 쪼개고 불꽃 두르기':'칼길 여섯 줄로 해를 그려 막기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.21).castPose(hot).sfx('charge');
      var a=M.bindCast(c,'sunforge',read,{big:big,x:c.cx*16+8,y:c.cy*16+8,tid:M.castTarget(c),
        s:c.dx<0?-1:c.dx>0?1:c.u.face<0?-1:1,times:M.beatTimes(c.S),beats:[]});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('sunEtch',{a:a,dur:c.e.dur+1.37});
        c.fx('sunEdge',{a:a,dur:c.e.dur+.94});
      }
    },cancel:M.cancelCast
  });
});
// 실제 발밑을 따라가다가 마지막 칼자국은 그 자리에 남긴다.
function aim(a,v){
  var w=v.vu[a.tid];
  if(!a.end&&w){
    if(w.gone||w.u.veil)return;
    return {x:w.x*16+8,y:w.y*16+8};
  }
  return a;
}
function flare(g,z){
  place(g,0,0,0,z);
  poly(g,white,[-1,-2,0,-9,1,-2,6,0,1,1,0,8,-1,1,-6,0]);g.restore();
}
function tooth(g,x,y,t,z){
  place(g,x,y,t,z);
  poly(g,plum,[0,-3,6,-5,11,-4,16,-7,12,-1,6,3,-1,3]);
  poly(g,red,[1,-2,8,-4,11,-3,14,-5,10,0,5,2,1,2]);
  poly(g,honey,[1,-1,6,-3,5,-1,11,-2,6,1,1,2]);
  poly(g,pale,[1,0,6,-2,5,0,2,1]);g.restore();
}
function guard(g,big){
  oval(g,0,0,4,6,ink);oval(g,0,0,3,5,big?honey:red);
  oval(g,0,0,2.5,3,red);oval(g,0,0,1.5,2,pale);
  if(big)poly(g,white,[-2,0,0,-4,2,0,0,4]);
}
function blade(g,big){
  poly(g,ink,[-10,-1,0,-2,0,2,-10,2]);poly(g,red,[-9,0,0,-1,0,1,-9,1]);
  g.fillStyle=honey;g.fillRect(-9,-1,1.5,3);g.fillRect(-5,-1,1,2);
  poly(g,ink,[0,-3,14,-4,27,-6,36,-10,33,-4,24,0,17,1,0,3]);
  poly(g,big?hot:plum,[1,-2,17,-3,27,-5,34,-8,31,-4,23,-1,0,2]);
  poly(g,big?pale:red,[1,-2,16,-3,27,-5,34,-8,29,-5,26,-4,14,-2,1,0]);
  poly(g,big?plum:hot,[2,0,10,-2,8,0,15,-2,13,-1,25,-3,19,-1,2,1]);
  poly(g,white,[0,1,19,-1,29,-4,35,-9,32,-4,23,-1,16,0,0,2]);
  guard(g,big);
}
function parry(g,a,w,v,front){
  if(!front)return;
  var block=!v.calmN&&w.hit?sin(pi*w.hit.t):0,cut=!v.calmN&&w.lunge?sin(pi*w.lunge.t):0;
  var open=v.calmN?0:1-ramp((v.gclk-a.end.at)/.39);
  place(g,7-2*block+cut,-5-block,-.21+cut*.52-block*.38,.85+.21*block+open*.44);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[0,1,-4,-4,-3,-9,3,-6,5,0]);
    poly(g,block>.3?pale:hot,[0,0,-3,-4,-2,-7,2,-5,4,0]);
    poly(g,honey,[1,-1,-2,-6,1,-5,3,-1]);g.restore();
  }
  guard(g,a.big);
  if(block>.1){g.translate(5,0);flare(g,block);}
  g.restore();
}
// 각성의 마지막 큰 틈에서 가려진 해가 솟고, 마지막 한 타와 함께 양쪽으로 갈라진다.
function eclipse(g,charge,d,still){
  var split=still?.31:out(d/.57);
  place(g,0,-29-11*charge+6*split,-.29,.49+.43*charge);
  g.globalAlpha*=charge*(1-ramp((d-.35)/.42));
  for(var s=-1;s<=1;s+=2){
    place(g,s*split*19,s*split*6,s*.3*split,1);g.scale(s,1);
    for(var j=0;j<6;j++){
      var t=(j-2.5)*pi/6;
      tooth(g,13*cos(t),13*sin(t),t+.49,.75+.12*(j%2));
    }
    for(j=0;j<4;j++){
      g.fillStyle=[ink,hot,pale,plum][j];g.beginPath();
      g.arc(0,0,17-2*j,-pi/2,pi/2);g.fill();
    }
    for(j=-2;j<=2;j++){
      var band=j*4;
      g.fillStyle=j<0?red:hot;g.fillRect(0,band,Math.sqrt(109-band*band),1.3);
    }
    if(split){g.fillStyle=white;g.fillRect(-1,-15,2,30);}
    g.restore();
  }
  g.restore();
}
X.kind('sunEtch',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,t=aim(a,v);if(a.cut||!t)return;
  var n=a.beats.length,total=a.times.length,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  var q=v.calmN?.52:out(d/.52),r=(a.big?32:26)+(a.big?11:8)*q;
  place(g,t.x,t.y+4,0,1);g.scale(a.s,1);
  if(a.big&&!small&&n>=total-1)eclipse(g,a.end?1:ramp((v.gclk-a.at-a.times[total-2])/.4),d,v.calmN);
  g.globalAlpha*=1-ramp((d-.49)/.73);
  g.scale(1,.7);
  for(var i=0;i<n;i++){
    var z=-pi*.65+i*2*pi/total+.79*q,heat=1-ramp((v.gclk-a.beats[i].at)/.21);
    var wide=2*pi/total*(.89-.22*q),fire=a.end?1-ramp(d/.52):heat;
    g.beginPath();g.arc(0,0,r,z,z+wide);g.lineWidth=6;g.strokeStyle=plum;g.stroke();
    g.lineWidth=3;g.strokeStyle=fire>.4?white:hot;g.stroke();
    if(!small){
      g.beginPath();g.arc(0,0,r-2,z,z+wide*.78);g.lineWidth=1.5;g.strokeStyle=honey;g.stroke();
      tooth(g,r*cos(z),r*sin(z),z+.98+.61*q,1.15+heat*.48+fire*.48);
      if(a.end&&!v.calmN){
        var dz=z+.26*q,rise=4*q*(1-q)*(i%2?37:26);
        tooth(g,(r+11*q)*cos(dz),(r+11*q)*sin(dz)-rise,dz+q*2,(1-q)*1.25);
      }
    }
  }
  g.restore();
}});
X.kind('sunEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,t=aim(a,v),w=v.vu[a.id];if(a.cut||!t||!w||w.u.veil)return;
  var n=a.beats.length,last=a.end,d=last?v.gclk-last.at:0,small=M.compact(v),still=v.calmN;
  var x=w.x*16+8,y=w.y*16+8,ang=Math.atan2(t.y-y,(t.x-x)*a.s);
  var prev=n?a.times[n-1]:0,next=a.times[n],hold=a.big&&n===11;
  var q=last?1:still?.55:sat((v.gclk-a.at-prev)/(next-prev));
  var swing=still?0:last?.9*out(d/.32):hold?-1.55*ramp(q*1.55)*(1-ramp((q-.74)/.26)):(n%2?1:-1)*sin(pi*q)*1.04;
  if(d<.38){
    place(g,x,y,0,1);g.scale(a.s,1);g.rotate(ang);
    place(g,6,-1,.18+swing,small?.68:a.big?1.22:.97);
    g.globalAlpha*=1-ramp((d-.09)/.29);
    if(!small){
      var dir=swing<0?1:-1;
      g.save();g.globalAlpha*=hold?.67:.83;
      stroke(g,34,-7,10,dir*24,dir*-13,6,red,honey);
      stroke(g,30,-6,16,dir*23,dir*-6,3,hot,pale);
      stroke(g,19,-1,10,dir*18,dir*-6,3,red,hot);
      g.restore();
    }
    blade(g,a.big);g.restore();g.restore();
  }
  for(var i=Math.max(0,n-(small?1:3));i<n;i++){
    var b=a.beats[i],age=v.gclk-b.at;if(age>.24)continue;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],k=still?.45:out(age/.24);
      place(g,h.x,h.y,(h.main?(i%2?-.72:.65):1.2)*a.s,h.main?1:.78);
      g.globalAlpha*=1-ramp(age/.24);
      stroke(g,-12,-1,13+16*k,0,-7,5,red,white);
      if(!small&&k<.8)flare(g,1-k);
      g.restore();
    }
  }
}});
M.solo.yoriichi={floor:1,delay:.04,span:.97,
  scene:function(g,p){
    var a=p.sunforge;if(!a||a.cut||a.end)return;
    stroke(g,p.x-3*a.s,p.y+4,p.x-23*a.s,p.y+9,5,3,red,honey);
  },
  draw:function(g,p,t,v){
    var a=p.sunforge;if(!a||a.cut||!a.end)return;
    var q=out(t),n=M.compact(v)?4:12;
    for(var i=0;i<n;i++){
      var z=2*pi*i/n+.41*q,r=27+42*q,y=14*t*t-23*sin(t*pi)*(i%2?1:.5);
      tooth(g,a.x+r*cos(z),a.y+r*.63*sin(z)+y,z+pi*.87,.86*(1-t));
    }
  }
};
})(DS);
