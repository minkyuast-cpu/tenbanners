// 이그리트. 길을 가르던 칼등의 강철 조각이 되돌아와 어깨를 덮는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#150e20',iron='#38314d',cold='#737999',edge='#bed1ed',snow='#fff5e8';
var plum='#751d44',red='#ef2445',hot='#ff8369',purple='#9768fe';

function read(c,events,i){
  var a=c.oath,v=c.V,e=events[i],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&w.u.side!==c.u.side&&e.ids.indexOf(h.id)>=0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(events,i)&&M.ward(c,w,h,armour))
      a.allies.push(h.id);
  }
  if(a.end&&a.allies.length)c.sfx('shieldUp');
  if(!b.hits.length)return;
  if(b===a.beats[a.drop]){
    if(!c.calm)c.lunge(cos(a.angle),sin(a.angle));
    c.boom('yoruCut').shake(a.big?.45:.33).stop(a.big?.075:.045);
    if(!c.calm)c.light(c.cx,c.cy,43,hot,.63,.26);
  }else if(e.last)c.boom('quakeHit').shake(.26);
  else if(a.beats.length%2===1)c.sfx('slash').shake(.13);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('igris',big),{guest:'igris',own:1,tier:big?5:4,
    motion:big?'엇갈린 칼 사이로 큰 칼을 떨어뜨려 아군에게 갑옷 입히기':'큰 칼로 길을 쪼개고 칼등을 방패로 접기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(red).sfx('charge');
      if(!c.calm)c.pose('sink',.22,3);
      var times=M.beatTimes(c.S),a=M.bindCast(c,'oath',read,{big:big,times:times,drop:big?times.length-1:0,
        angle:c.ang,x:c.ux*16+8,y:c.uy*16+8,beats:[],allies:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('oathFurrow',{a:a,dur:c.e.dur+.86});
      c.fx('oathEdge',{a:a,dur:c.e.dur+.66});
      if(big)c.at(times[a.drop]-.38,function(){if(!a.cut&&!a.end)c.sfx('charge');});
    },cancel:M.cancelCast
  });
});
// 검은 강철의 옆면, 햇빛을 받는 날, 분리되는 칼등. 끝은 칼자루에서 80만큼 떨어진다.
function blade(g,big,small){
  var line=big?purple:red;
  poly(g,ink,[-12,-3,0,-3,3,-11,9,-14,6,-6,13,-7,20,-5,65,-5,81,0,68,6,20,6,13,8,5,6,8,14,2,11,0,3,-12,3]);
  poly(g,iron,[4,-3,14,-5,20,-3,65,-3,77,0,65,4,10,4]);
  poly(g,cold,[5,-3,16,-5,23,-2,66,-4,77,0,65,-1,23,0,11,-2]);
  poly(g,plum,[8,2,21,1,65,0,43,3,16,5]);
  poly(g,edge,[9,3,15,5,25,3,68,3,78,0,68,5,20,5,14,7]);
  poly(g,snow,[17,5,68,3,78,0,68,4]);
  poly(g,red,[5,-1,19,-2,64,0,19,2,5,1]);poly(g,hot,[14,-1,55,0,14,0]);
  poly(g,cold,[-11,-2,-2,-2,-4,1,-10,1]);
  poly(g,ink,[0,-3,4,-6,11,0,4,6,0,3]);
  poly(g,line,[1,0,4,-4,9,0,4,4]);poly(g,snow,[3,0,4,-2,6,0,4,1]);
  if(small)return;
  for(var j=0;j<3;j++){
    var x=19+j*15;
    poly(g,ink,[x,-3,x+4,-7,x+12,-7,x+10,-3,x+3,-1]);
    poly(g,line,[x+3,-4,x+5,-6,x+10,-6,x+8,-4,x+4,-3]);
  }
  poly(g,edge,[1,-3,4,-10,7,-12,4,-6]);
  poly(g,red,[1,4,4,10,6,11,5,7]);
}
// 한 타격에서 칼날과 그 아래 갈라지는 흙이 같은 자리를 지난다.
function split(g,d,big,small){
  var q=out(d/.21);
  for(var i=0;i<7;i++){
    var x=i*12+8,h=(i%2?9:15)*q*(big?1.6:1),s=i%2?1:-1;
    stroke(g,x-6,2-s,x+10,2+s,1,5,plum,big?purple:red);
    poly(g,ink,[x-4,4,x+s*4,4-h,x+4,4]);
    poly(g,big?purple:red,[x-4,4,x+s*4,4-h,x,2]);
    if(!small)poly(g,hot,[x-3,3,x+s*3,5-h,x-1,4]);
    if(d<.39&&!small){
      var y=-h-sin(d*8)*(i%3+1)*3;
      poly(g,cold,[x-1,y,x+3,y-2,x+1,y+2]);
    }
  }
}
X.kind('oathFurrow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(d>.76)return;
  place(g,a.x,a.y+4,a.angle,1);
  g.globalAlpha*=1-ramp((d-.29)/.45);
  stroke(g,2,0,86,0,1,small?5:11,ink,plum);
  if(a.end)split(g,d,a.big,small);
  else stroke(g,3,0,84,0,0,2.2,red,snow);
  g.restore();
}});
// 매번 실제로 베었을 때 길 양쪽에 짧은 칼 한 쌍씩 솟는다.
function sentries(g,a,v,small){
  var end=a.end?v.gclk-a.end.at:0;
  if(end>.28)return;
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=(1-ramp((end-.06)/.22))*(small?.54:.89);
  for(var i=0;i<Math.min(a.drop,a.beats.length);i++){
    var b=a.beats[i];if(!b.hits.length)continue;
    var q=out((v.gclk-b.at+.025)/.17),side=i%2?1:-1;
    place(g,18+23*(i>>1),side*(22+14*end),-side*(1.05+.37*q),(.32+.18*q)*(small?.72:1));
    blade(g,i%2===0,true);g.restore();
  }
  g.restore();
}
X.kind('oathEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),n=a.beats.length;
  var b=a.beats[a.drop],d=b?v.gclk-b.at:0,lead=a.times[a.drop];
  if(a.big)sentries(g,a,v,small);
  // 높은 자세에서는 칼이 앞쪽으로 기울어 보인다. 내려칠 때 비로소 온 길이가 드러난다.
  if(t>=lead-.49&&d<.47){
    var lift=out((t-lead+.49)/.24),sweep=b?1:ramp((t-lead+.16)/.16);
    var dir=cos(a.angle)<0?-1:1,delta=Math.atan2(sin(a.angle+pi/2),cos(a.angle+pi/2));
    var angle=-pi/2+delta*sweep+.11*dir*(1-sweep),len=(a.big?1.05:1)*lift;
    var q=out(d/.42);
    place(g,a.x,a.y-3+q*7,angle,len*(small?.78:1));
    g.globalAlpha*=1-ramp((d-.17)/.30);
    // 칼을 세웠을 때 잔상도 날과 같은 길이로 줄어든다.
    g.scale(.54+.49*sweep-.15*q,1);
    if(!small&&sweep>.04){
      for(var j=0;j<3;j++){
        var back=(j+1)*dir*(1-q)*sweep;
        stroke(g,6,-dir*4,83,-back*9,back*6,9-j*2,j===0?red:plum,j===0?snow:red);
      }
    }
    g.scale(1,(.82+.18*sweep)*(a.big?1.24:1));
    blade(g,a.big,small);g.restore();
  }
  var z=a.beats[n-1];if(!z)return;
  var u=1-ramp((v.gclk-z.at)/(a.end?.24:.14));
  if(u<=0)return;
  for(var i=0;i<z.hits.length;i++){
    var h=z.hits[i],side=(i+n)%2?1:-1;
    place(g,h.x,h.y,side*.33,u*(small?.55:1));
    stroke(g,-8,8,9,-10,side*3,5,a.big?purple:red,snow);
    if(a.end)stroke(g,-9,-6,9,5,0,4,red,snow);
    g.restore();
  }
}});
function shoulder(g,k,big){
  poly(g,ink,[-6,-1,-3,-6,3,-5,6,0,2,3,-4,4]);
  poly(g,iron,[-4,-1,-2,-5,3,-4,4,0,-3,3]);
  poly(g,edge,[-5,0,-2,-5,3,-4,-1,-3]);
  poly(g,big?purple:red,[-5,1,3,-3,4,-1,-4,3]);
  if(k>.6)poly(g,ink,[-5,3,5,0,2,4,-4,6]);
  if(k>.6)poly(g,big?red:cold,[-4,3,4,1,1,3,-4,5]);
}
function armour(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=r.shd.p/r.full,still=v.calmN,walk=!still&&w.t<1?sin(pi*w.t):0;
  var hit=still||r.block==null?0:1-ramp((v.gclk-r.block)/.27);
  var l=!still&&w.lunge,u=l?sin(l.t*pi):0;
  place(g,-4+3*hit,-6+walk,-walk*.45+hit*.7,.92+hit*.23);
  shoulder(g,k,a.big);
  if(still&&r.block!=null&&v.gclk-r.block<.27)poly(g,snow,[-6,-1,-3,-7,4,-6,3,-4,-2,-5]);
  g.restore();
  if(w.u.id!==a.id){
    stroke(g,-5,-4,-10-6*walk,-1-u*4,1,3,plum,a.big?purple:red);return;
  }
  var hand=M.wrist(a,name,pose),turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var angle=(-1.28+walk*.58)*(1-u)+turn*u;
  place(g,hand.x+hit,hand.y-3,angle,(.20+.11*u)*hand.z);
  if(u&&!M.compact(v))stroke(g,3,6,89,-5,-22*u,18,plum,red);
  blade(g,a.big,true);g.restore();
  if(hit)stroke(g,1,-15,8,2,-6,6*hit,red,snow);
}
M.solo.igris={floor:0,delay:.09,span:.74,
  scene:function(g,p){
    var a=p.oath;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y+2,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,4,s*3,84,s*6,s*5,2,plum,red);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.oath;if(!a||a.cut||!a.end)return;
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var q=ramp((t-.05*(i%4))/.84),arc=sin(q*pi);
      var d=18+23*(i%3),x=a.x+cos(a.angle)*d,y=a.y+sin(a.angle)*d;
      var dx=w.x*16+5-x,dy=w.y*16+3-y;
      stroke(g,x+q*dx,y+q*dy-arc*10,x+dx,y+dy,-arc*8,4,plum,red);
      place(g,x+q*dx,y+q*dy-arc*10,arc*2,.92+arc*.37);
      shoulder(g,1,true);g.restore();
    }
  }
};
})(DS);
