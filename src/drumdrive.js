// 북통을 단 두 팔. 한 번 내리칠 때마다 가죽이 두 번 또는 세 번 울리고, 끝난 뒤의 북은 공격 강화에 묶인다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#190f2f',plum='#68203b',rust='#ad4933',gold='#ffb432',honey='#ffe579',cream='#fff9d9';
var jade='#12dcd1',teal='#076780',red='#fa3043',flame='#ff7633';
function read(c,ev,i){
  var a=c.drum,v=c.V,e=ev[i],b={at:v.gclk,j:e.i,x:e.from[0]*16+8,y:e.from[1]*16+14,hits:[],push:[]};
  a.taps.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(e.last&&M.selfBuff(c,ev,i,'atk'))M.wear(c,'atk',rig,size);
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.x*16+8,y:w.y*16+14,tx:h.x*16+8,ty:h.y*16+14});
  }
  a.x=b.x;a.y=b.y;
  if(e.last)a.end=b;
  if(e.t!=='beat'||!b.hits.length)return;
  if(!c.calm){
    if(e.last)c.pose('sink',.22,5);
    else c.pose('hop',a.big?.27:.095,a.big?4.2:1.9,(e.i%2?-1:1)*a.s,0);
    a.pose=c.v&&c.v.skp;
  }
  if(!e.last)c.sfx('quakeHit').shake(a.big?.16:.11);
  else{
    c.boom('slam').sfx('quakeHit').shake(a.big?.46:.29).stop(a.big?.09:.065);
    if(!c.calm)c.light(e.from[0],e.from[1],a.big?49:34,gold,.72,.39);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('panda',big),{tier:big?5:4,own:1,guest:'panda',
    motion:big?'큰북을 양팔로 내리쳐 두 칸 밀기':'양팔의 북을 번갈아 두드리기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?gold:jade).dim(c.e.dur+.3).sfx('charge');
      var a=M.bindCast(c,'drum',read,{big:big,s:c.u.face<0?-1:1,taps:[],beats:c.S.beats,
        x:c.ux*16+8,y:c.uy*16+14});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('drumStage',{a:a,dur:c.e.dur+1.06});
        c.fx('drumEcho',{a:a,dur:c.e.dur+.71});
      }
    },cancel:function(c){
      if(c.v&&c.v.skp===c.drum.pose)c.v.skp=null;
      M.cancelCast(c);
    }
  });
});
function rim(g,x,y,r,h,c,w){
  g.beginPath();g.ellipse(x,y,r,h,0,0,2*pi);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
// 북가죽의 앞면은 +x 쪽이다. 금테와 가죽 사이의 못, 옆판에 엇갈려 맨 끈은 작은 장비에선 줄인다.
function barrel(g,big,k,small){
  var shell=big?red:teal,edge=big?flame:jade;
  oval(g,-9,0,6,13,ink);
  poly(g,ink,[-10,-13,6,-13,6,13,-10,13]);
  poly(g,shell,[-10,-11.5,6,-11.5,6,11,-10,11,-13,6,-13,-6]);
  poly(g,big?plum:ink,[-13,3,5,5,5,11,-10,11,-13,6]);
  poly(g,edge,[-12,-7,-10,-11,6,-11,6,-5,-9,-4]);
  if(big){
    poly(g,ink,[-10,-9,-19,-14,-17,-3,-21,0,-17,4,-19,14,-10,9]);
    poly(g,gold,[-11,-7,-17,-11,-15,-3,-19,0,-15,3,-17,11,-11,7]);
  }
  poly(g,gold,[-11,-11,-8,-12,-10,-5,-10,5,-8,12,-11,11,-13,5,-13,-5]);
  if(!small)for(var j=-1;j<=1;j++){
    var y=6*j;
    poly(g,honey,[-10,y-3,3,y,3,y+1,-10,y+3,-10,y+1.6,-3,y,-10,y-1.6]);
  }
  oval(g,6,0,9,13.6,ink);oval(g,6,0,7.7,12.2,gold);oval(g,6,0,6.3,10,plum);
  oval(g,6,0,5.6,9.1,k>.65?cream:honey);oval(g,6,-1,5,7.4,cream);
  if(!small)for(j=0;j<10;j++){
    var r=j*pi/5;
    oval(g,6+7*cos(r),11*sin(r),.73,.85,j<5?rust:cream);
  }
  oval(g,6,0,3,5,shell);oval(g,6,0,1.8,3,k>.4?cream:edge);
}
// 딛는 발과 거둔 팔의 무게를 반대로 옮긴다. 평타 방향은 실제로 뻗는 순간의 자세에서 받는다.
function size(a,w,v){
  return 1+(a.big?.14:.085)*(v.calmN?1:ramp((v.gclk-a.end.at+.04)/.25));
}
function rig(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),s=front?1:-1,big=a.big;
  var walk=still?0:step===1?1:step===2?-1:0,l=!still&&w.lunge;
  var t=still?0:v.gclk-a.end.at,k=l?sin(pi*sat(l.t)):0,wind=still?0:sin(4*t+s)*.38;
  var q=still?1:out((t+.02)/.3),turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var heel=s*(2.6+k)+walk*s*1.35,lift=Math.max(0,-walk*s);
  place(g,heel,-1.1-lift*1.8,-.31*lift,q);
  poly(g,ink,[-2,-1,1,-1,3,.6,2,1.6,-2,1.4]);
  poly(g,big?gold:jade,[-1.7,0,1,0,2.4,.9,-1.7,.8]);
  if((walk||k)&&!lift&&!small)stroke(g,0,1,-6-k*4,1,-1.6,1.4,rust,honey);
  g.restore();
  var x=s*3.4-walk*s*.78,y=-5.6+walk*s*.85+wind;
  place(g,x,y,front?(.12+.22*walk)*(1-k)+turn*k:pi+.29+.37*walk+.78*k,q);
  var d=front?4+k*(big?6.6:5.2):3.9+.72*k;
  poly(g,ink,[-1,-1.5,d,-2,d,2,-1,1.5]);
  if(front&&k>.15){
    poly(g,gold,[0,-.7,d,-1,d,.6,0,.6]);
    if(!small)stroke(g,d+3,-7,d+3,7,-11*k,3.2*k,big?red:teal,cream);
  }
  place(g,d,0,0,(big?.37:.31)*(front?1+.31*k:.83));
  barrel(g,big,k,true);
  g.restore();g.restore();
}
// 각성의 넓은 울림판. 가장자리의 가죽과 아래쪽 옻칠한 나무가 따로 눌린다.
function stage(g,a,k,small){
  var big=a.big,r=big?44:32,h=r*.51;
  oval(g,0,6,r+2,h+2,ink);oval(g,0,5,r+1,h+1,big?plum:teal);
  oval(g,0,3,r+1,h+1,big?red:jade);oval(g,0,0,r+2,h+2,ink);
  oval(g,0,0,r,h,big?red:teal);oval(g,0,0,r-4,h-2,plum);
  oval(g,0,k,r-5,h-3-k,big?'#ffcc7b':'#8edac8');
  oval(g,0,k,r-9,h-5-k,big?'#ffe3a3':'#beefd7');
  if(!small)for(var i=0;i<24;i++){
    var b=i*pi/12;
    oval(g,(r-2)*cos(b),(h-1)*sin(b),1.13,1,gold);
  }
}
//  두 팔을 번갈아 들었다가 마지막에 함께 찍는다. 손잡이의 양 끝은 어깨와 북에 붙인다.
function swing(g,a,t,d,small,still){
  var b=a.taps[a.taps.length-1],big=a.big,n=b?b.j:0;
  var back=still?0:ramp((d-.09)/.38),j=b&&n+1<a.beats.length&&t>=a.beats[n]&&!a.end?n+1:n;
  var phase=sat((t-(a.beats[j-1]||0))/(a.beats[j]-(a.beats[j-1]||0)));
  for(var s=-1;s<=1;s+=2){
    var side=s*a.s,down=j===a.beats.length-1||s===(j%2?1:-1);
    var press=still?.52:a.end?1:down?ramp((phase-.12)*1.45):j?1-ramp(phase*2.35):0;
    var drop=press*(1-back),spread=big?39:30,high=big?39:26;
    var x=side*(spread-11*drop)*(1-back*.77),y=-high+(high-1)*drop+back*(high-6);
    var z=(big?1.08:.88)*(1-.67*back);
    var bend=side*(big?14:10)*(1-back);
    stroke(g,side*3,-6,x,y,bend,12*z,ink,ink);
    stroke(g,side*3,-6,x,y,bend,7*z,big?red:teal,gold);
    if(!small&&!still&&press>.28&&!back){
      stroke(g,x+side*13,-high-12,x,y,side*8,6,big?flame:jade,cream);
      stroke(g,x+side*5,-high-8,x,y,side*5,2,gold,cream);
    }
    place(g,x,y,0,z);g.scale(side,1);g.rotate(-.43+1.28*drop);
    barrel(g,big,press,small);g.restore();
  }
}
// 밀린 자리에만 흙 자국을 남기고, 벽과 뒤에 선 동료에게 막힌 거리는 그리지 않는다.
function furrows(g,b,d,still){
  for(var i=0;i<b.push.length;i++){
    var z=b.push[i],dx=z.tx-z.x,dy=z.ty-z.y,len=Math.hypot(dx,dy)*(still?1:out((d+.02)/.16));
    place(g,z.x,z.y,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      poly(g,ink,[0,2,len*.45,1,len,2,len,6,len*.7,4]);
      poly(g,gold,[1,2,len,3,len,4]);g.restore();
    }
    g.restore();
  }
}
function active(a,v){
  var w=v.vu[a.id];
  return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
X.kind('drumStage',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!active(a,v))return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,b=a.taps[a.taps.length-1];
  var d=a.end?v.gclk-a.end.at:0;if(d>1)return;
  var k=!still&&b?1-ramp((v.gclk-b.at)/.11):0;
  if(d<.62){
    place(g,a.x,a.y,0,(still?1:out((t+.035)/.17))*(small?.77:1));
    g.globalAlpha*=1-ramp((d-.2)/.41);
    stage(g,a,k,small);
    if(b){
      var wave=still?.66:out((v.gclk-b.at+.02)/.18);
      rim(g,(a.end?0:b.j%2?1:-1)*a.s*9*(1-wave),0,29*wave,14*wave,cream,2+k);
    }
    swing(g,a,still?0:t,d,small,still);g.restore();
  }
  if(!a.end)return;
  g.save();g.globalAlpha*=1-ramp((d-.47)/.53);
  furrows(g,b,d,still);
  if(b.hits.length){
    var amp=still?.78:out((d+.035)/.35),r=(a.big?69:54)*amp;
    place(g,a.x,a.y,0,1);g.scale(1,.62);
    for(var i=0;i<(small?1:3);i++){
      var h=r*(1-.18*i);
      rim(g,0,0,h,h,ink,4);rim(g,0,0,h,h,i===1?gold:cream,2.4);
    }
    if(!small)for(i=0;i<11;i++){
      place(g,0,0,i*2*pi/11,amp);
      poly(g,ink,[15,-1,30,-6,35,-3,54,-6,33,1,29,-2]);
      poly(g,flame,[18,-1,30,-5,34,-2,49,-5,34,0,29,-3]);g.restore();
    }
    g.restore();
  }
  g.restore();
  if(small||!b.hits.length||d>.64)return;
  g.save();g.globalAlpha*=1-ramp((d-.22)/.42);
  for(i=0;i<12;i++){
    var r=i*pi/6+.2,u=sat(d/.59),dist=(a.big?51:38)*out(u)+9;
    place(g,a.x+cos(r)*dist,a.y+sin(r)*dist*.61-4*u*(1-u)*(18+i%4*7),r+u*6,1.15-.67*u);
    poly(g,ink,[-4,-1,-1,-5,4,-2,3,3,-2,4]);poly(g,rust,[-3,-1,-1,-4,3,-2,2,2,-1,3]);
    poly(g,gold,[-3,-1,-1,-4,3,-2]);g.restore();
  }
  g.restore();
}});
X.kind('drumEcho',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];if(!b||!active(a,v))return;
  var small=M.compact(v),still=v.calmN,d=v.gclk-b.at,k=still?.55:out((d+.012)/(a.end?.31:.147));
  if(d>.66||!b.hits.length)return;
  g.save();g.globalAlpha*=1-ramp(d/(a.end?.48:.16));
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,Math.atan2(h.y-a.y+6,h.x-a.x),a.end?.92:.7);
    for(var s=-1;s<=1;s+=2){
      if(s<0&&small)continue;
      stroke(g,1,s*3,9+12*k,s*(3+k*8),-3*s,5,a.big?red:teal,honey);
      stroke(g,1,s*3,9+8*k,s*(3+k*6),-3*s,2.1,gold,cream);
    }
    g.restore();
  }
  g.restore();
}});
// 마지막 울림은 두 팔에서 풀려난 끈이 허리로 감겨 들어오는 동작이다.
M.solo.panda={floor:1,delay:.19,span:.84,
  scene:function(g,p){
    var a=p.drum;if(!a||a.end||a.cut)return;
    for(var i=0;i<3;i++){
      var r=i*pi*2/3+p.t*6,x=a.x+cos(r)*23,y=a.y-39+sin(r)*9;
      place(g,x,y,0,i===1?1:.7);
      oval(g,0,0,6,6,ink);oval(g,0,0,5,5,i===0?jade:i===1?flame:honey);
      oval(g,-1,-1,2,2,cream);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.drum;if(!a||!a.end||!active(a,v))return;
    var w=v.vu[a.id],r=M.worn(v,w);if(!r||r.a!==a)return;
    var x=w.x*16+8,y=w.y*16+11;
    for(var s=-1;s<=1;s+=2){
      place(g,x,y,0,1);g.scale(s,1);
      var d=9+42*(1-ramp(t)),h=13*sin(t*pi);
      stroke(g,6,1,d,-h,-21,7*(1-t),red,gold);
      stroke(g,6,1,d,-h,-21,2*(1-t),honey,cream);
      oval(g,d,-h,2,2,cream);g.restore();
    }
  }
};
})(DS);
