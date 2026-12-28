// 두 축에서 거꾸로 도는 쌍날. 각성하면 한 바퀴에 네 자루를 걸고, 끝에서 한꺼번에 접는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat;
var ink='#11192f',steel='#485572',brass='#b05621',gold='#ffbc43',sand='#fff19b',white='#f8ffff';
var blue='#1860cb',sky='#4acbff',jade='#007766',mint='#4affad';
function read(c,ev,i){
  var a=c.ratchet,v=c.V,e=ev[i],ids=e.ids||[],hits=[];
  a.n++;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.id===a.id&&h.k==='dodge'&&h.ids.indexOf(a.id)>=0)M.dodgeGear(c,ev,i,guard);
    if(h.t!=='hit'||h.by!==a.id||h.type!=='phys'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
  }
  // 같은 화면에 여러 번 베어도 마지막으로 닿은 칸에만 불똥을 남긴다.
  a.hits=hits;a.mark=v.gclk;
  if(e.last){
    a.end=a.mark;
    if(c.v){a.x=c.v.x*16+8;a.y=c.v.y*16+8;}
  }
  if(!hits.length)return;
  if(e.last)c.boom(a.big?'quakeHit':'soroCut').shake(a.big?.34:.21).stop(a.big?.069:.04);
  else if(a.sound==null||v.gclk-a.sound>.13){
    c.sfx(a.n%2?'slash':'lukeHum');a.sound=v.gclk;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('grievous',big),{guest:'grievous',tier:big?5:4,own:1,
    motion:big?'칼날 넷을 접었다 펴서 되치기':'쌍날 두 벌을 엇갈려 돌리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.19:.58).castPose(sky).sfx('lukeHum');
      var a=M.bindCast(c,'ratchet',read,{big:big,n:0,hits:[],x:c.ux*16+8,y:c.uy*16+8,span:c.e.dur,s:c.u.face<0?-1:1});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('ratchetSteel',{a:a,dur:a.span+.83});
        c.fx('ratchetScar',{a:a,dur:a.span+1.44});
      }
    },cancel:M.cancelCast
  });
});
// 휜 칼등, 곧은 빛의 날, 안쪽에 패인 홈. 작은 되치기 칼에도 같은 단면을 쓴다.
function blade(g,green,small){
  var c=green?mint:sky,d=green?jade:blue;
  poly(g,ink,[-3,-3,6,-5,16,-4,28,-8,36,-15,33,-5,28,1,17,5,8,4,6,7,2,4,-3,3]);
  poly(g,d,[1,-2,8,-4,17,-3,29,-7,34,-12,31,-4,27,0,16,4,7,3,5,5]);
  poly(g,c,[5,-1,15,0,26,-3,34,-12,31,-4,27,0,16,4,7,3]);
  poly(g,white,[7,2,17,2,27,-1,33,-9,30,-3,27,0,16,4,7,3]);
  if(!small){
    poly(g,white,[8,-4,16,-4,29,-8,23,-5,16,-2]);
    poly(g,ink,[9,-2,19,-2,13,0]);
    poly(g,gold,[2,-6,7,-5,5,0,8,4,6,6,2,3]);
    poly(g,sand,[3,-5,7,-5,4,-1]);
  }
}
function hub(g,small){
  oval(g,0,0,7,7,ink);oval(g,0,0,5.7,5.7,brass);
  poly(g,gold,[-5,-3,0,-6,5,-3,4,3,-1,5,-5,2]);
  oval(g,0,0,3.6,3.6,ink);oval(g,-.5,-.4,2,2,small?white:sky);
  if(!small)poly(g,sand,[-5,-2,-2,-5,2,-5,-2,-3]);
}
// 잔상은 칼끝으로 갈수록 넓어진다. 중심을 열어 아래의 병사와 숫자를 비워 둔다.
function wake(g,r,green,small){
  g.save();g.globalAlpha*=.61;
  g.fillStyle=green?jade:blue;
  g.beginPath();g.arc(0,0,r,-1.62,-.28);g.lineTo(r-13,-6);
  g.quadraticCurveTo(r-8,-r*.76,-.05*r,-r);g.fill();
  g.fillStyle=green?mint:sky;
  g.beginPath();g.arc(0,0,r,-1.37,-.26);g.arc(0,0,r-4,-.26,-.95,true);g.fill();
  if(!small){
    g.strokeStyle=white;g.lineWidth=1.3;
    g.beginPath();g.arc(0,0,r+2,-1.22,-.44);g.stroke();
    poly(g,sand,[r*.31,-r,r*.43,-r,r*.49,-r*.93]);
  }
  g.restore();
}
// 두 축이 닫히는 동안에도 서로 반대로 돈다.
function pair(g,t,d,small,still){
  var open=still?1:out(t/.15),fold=still?0:ramp((d-.16)/.51);
  var angle=still?.7:-1.14+13.8*t-6.1*fold;
  for(var s=-1;s<=1;s+=2){
    place(g,s*(13+13*open)*(1-.72*fold),2,0,.84*(.49+.51*open)*(1-.58*fold));
    g.scale(s,.86);g.rotate(angle+(s<0?.64:0));
    for(var i=0;i<2;i++){
      g.rotate(pi);
      if(!still)wake(g,38,!!i,small);
      blade(g,!!i,small);
    }
    hub(g,small);g.restore();
  }
}
// 톱니에 물린 네 경첩이 바깥에서 돌다가 마지막 박자에 안쪽으로 꺾인다.
function wheel(g,t,d,small,still){
  var rise=still?1:out(t/.31),close=still?.35:ramp((t-.77)/.21);
  var fold=still?0:ramp((d-.19)/.48);
  var turn=still?.4:pi*(.25+1.06*t+1.08*t*t)+.55*out(d/.32);
  place(g,0,0,turn,(.54+.46*rise)*(1-.71*fold));
  var r=25+14*close;
  for(var j=0;j<4;j++){
    g.rotate(pi/2);
    var green=j%2;
    if(!still){
      // 날의 끝이 안으로 꺾일 때 바깥에 남는 궤적은 경첩 쪽으로 수그러든다.
      place(g,0,0,.46-.24*close,1);
      wake(g,63-18*close,green,small);g.restore();
    }
    // 짝을 이은 쇠띠가 칼날과 함께 벌어진다.
    g.beginPath();g.arc(0,0,r,-1.4,-.15);g.lineWidth=small?3:5.5;g.strokeStyle=ink;g.stroke();
    g.lineWidth=small?1.6:3;g.strokeStyle=steel;g.stroke();
    g.lineWidth=1.3;g.strokeStyle=gold;g.stroke();
    if(!small)for(var k=1;k<=3;k++){
      place(g,0,0,-k*pi/8,1);
      poly(g,ink,[r-1,-3,r+5,-3,r+6,1,r-1,3]);
      poly(g,k===2?sand:gold,[r,-2,r+4,-2,r+4,1,r,1]);g.restore();
    }
    place(g,r,0,.69+close*2.38,1);
    blade(g,green,small);hub(g,small);g.restore();
  }
  g.restore();
}
X.kind('ratchetSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),d=a.end==null?0:v.gclk-a.end,t=v.gclk-a.at;
  if(d>.68)return;
  place(g,w.x*16+8,w.y*16+5,0,small?.76:1);
  g.globalAlpha*=1-ramp((d-.29)/.37);g.scale(a.s,1);
  if(a.big){
    // 짧은 비교 창에서는 아래쪽 칼끝도 안에 들어오게 바퀴를 기울인다.
    var tilt=v.skillPreview?Math.min(.84,(v.H/v.k-16)/132):.84;
    g.scale(.95,Math.max(.6,tilt));wheel(g,Math.min(t,a.span),d,small,still);
  }
  else pair(g,t,d,small,still);
  g.restore();
  if(still||!a.hits.length)return;
  var q=ramp((v.gclk-a.mark)/(a.end==null?.11:.28));if(q>=1)return;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],s=(a.n+i)%2?1:-1;
    place(g,h.x,h.y,s*.78,(a.end!=null?1.22:.86)*(1-.35*q));
    g.globalAlpha*=1-q;
    stroke(g,-10,0,11,0,1,5,s>0?sky:mint,white);
    if(!small)poly(g,sand,[0,0,3,-8,4,-5]);g.restore();
  }
}});
// 마지막에 바퀴가 오므라들면 양쪽에 접어 둔 집게가 같은 축을 받아 잠근다.
// 쇠팔과 닿은 곳은 병사 뒤로 보내고, 가운데는 열린 채로 둔다.
function clamp(g,a,v,d){
  var rise=ramp((v.gclk-a.at-a.span+.34)/.32),fold=ramp((d-.29)/.4);
  if(!rise||fold>=1)return;
  var steep=v.skillPreview?Math.min(.95,(v.H/v.k-8)/113):1;
  place(g,a.x,a.y,0,1);g.scale(a.s,steep);
  g.globalAlpha*=rise*(1-fold);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var k=rise-fold,lock=out(d/.14),x=35+29*k-11*lock*k,y=-14-9*k+17*lock;
    place(g,x,y,.21-.46*k+.12*lock,.58+.42*k);
    poly(g,ink,[-3,2,-16,-11,-22,-11,-34,-28,-14,-24,6,-6,11,3,3,10]);
    poly(g,steel,[-2,1,-16,-14,-21,-14,-29,-25,-14,-21,5,-5,7,2,2,7]);
    poly(g,'#c0d2db',[-29,-25,-14,-21,5,-5,-18,-18]);
    poly(g,ink,[-23,-21,-14,-19,-5,-11,-15,-15]);
    poly(g,s===1?sky:mint,[-25,-23,-16,-21,-9,-17,-16,-19]);
    place(g,0,0,1.89-.56*k+1.09*lock,1.18);
    blade(g,s<0,false);g.restore();
    hub(g,false);g.restore();g.restore();
  }
  g.restore();
}
// 바닥의 자국은 벤 자리에 두고, 무기만 걸음을 따라간다.
X.kind('ratchetScar',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.hits.length||!M.visibleCaster(v,a))return;
  if(a.big&&!M.compact(v)&&!v.calmN)clamp(g,a,v,a.end==null?0:v.gclk-a.end);
  if(a.end==null)return;
  var d=v.gclk-a.end,small=M.compact(v),q=v.calmN?1:out(d/.43),fade=ramp((d-.33)/.86);
  if(fade>=1)return;
  place(g,a.x,a.y+5,0,(a.big?1:.77)*(small?.79:1));g.scale(a.s,.68);
  g.globalAlpha*=1-fade;
  for(var i=0;i<4;i++){
    g.rotate(i?pi/2:.72);
    if(!small&&q<1){
      g.save();g.globalAlpha*=1-q*q;
      g.strokeStyle=i%2?mint:sky;g.lineWidth=5-3*q;
      g.beginPath();g.arc(0,0,23+36*q,-.64,.64);g.stroke();g.restore();
    }
    g.save();g.scale(.36+.64*q,1);
    poly(g,ink,[4,-1,27,-3,25,1,54,0,21,5,23,1]);
    poly(g,i%2?mint:sky,[8,-1,26,-2,23,2,45,1,22,3,24,0]);g.restore();
  }
  g.restore();
}});
// 회피의 수는 작은 날로, 실제로 되받은 방향은 손목에서 펼친 긴 날로 보인다.
function guard(g,a,w,v,front,name,pose){
  var still=v.calmN,small=M.compact(v),n=a.guard.n,face=w.u.face<0?-1:1;
  var t=still?0:v.gclk-a.end,walk=!still&&w.t<1?sin(pi*w.t):0;
  var l=!still&&w.lunge,attack=l?sin(pi*l.t):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var b=!still&&a.turn,q=b?sat((v.gclk-b.at)/.31):1,slip=sin(pi*q),back=q<1&&b.back;
  if(!front){
    if(n){
      place(g,-5,-4,3.5+.32*sin(t*4)+.41*walk-.62*hit,.32);
      blade(g,!a.big,true);g.restore();
    }
    return;
  }
  // 앞줄의 체력 막대가 발밑을 덮으므로 등 뒤에 한 칸씩 끼운다.
  for(var i=0;i<n;i++){
    var h=i-1.5;
    place(g,-11.5+.82*h*h,-9.9+h*2.8,-h*.32,1);
    poly(g,ink,[-3,-2,1,-2,3,0,1,2,-3,2,-2,0]);
    poly(g,a.big?gold:mint,[-2,-1,1,-1,2,0,1,1,-2,1,-1,0]);g.restore();
  }
  if(!n&&q===1)return;
  var hand=M.wrist(a,name,pose),x=hand.x,y=hand.y;
  var ang=-.54+.38*sin(t*5)+.42*walk-.72*hit;
  if(l)ang+=(Math.atan2(l.dy,l.dx*face)-ang)*attack;
  var len=11+5*attack;
  if(q<1){
    if(!n)g.globalAlpha*=1-ramp((q-.53)/.47);
    var dx=b.dx*face-x,dy=b.dy-7-y,aim=Math.atan2(dy,dx);
    ang=aim+(back?1.03-1.27*q:1.1-.67*slip);
    if(back)len+=(Math.max(14,Math.hypot(dx,dy))-len)*slip;
    if(!small)stroke(g,x,y,x+cos(aim)*len,y+sin(aim)*len,-9,6*slip,jade,white);
  }
  place(g,x,y,ang,hand.z);g.scale(len/34,.36+.13*slip);
  blade(g,a.big,true);hub(g,true);g.restore();
}
M.solo.grievous={floor:1,delay:.19,span:.74,
  scene:function(g,p){
    var a=p.ratchet;if(!a||a.cut||a.end!=null)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x+s*17,p.y+8,p.x+s*41,p.y-8,-16*s,3,s>0?sky:mint,white);
  },
  // 접은 축에서 풀려난 금빛 톱니가 남은 회피 수만큼 등에 꽂힌다.
  draw:function(g,p,t,v){
    var a=p.ratchet,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a)return;
    var n=a.guard.n,x=w.x*16+8,y=w.y*16+8;
    for(var i=0;i<n;i++){
      var h=i-1.5,u=ramp((t-.045*i)/.84),k=sin(pi*u),s=w.u.face<0?-1:1;
      var px=x+s*((1-u)*h*23+u*(-11.5+.82*h*h)-20*k),py=y+u*(h*2.8-3.4)+(32-8*Math.abs(h))*k;
      if(!M.compact(v))stroke(g,px,py,px+13*s*k,py-13*k,5*h,4*k,brass,gold);
      place(g,px,py,h*.47*k,.56-.23*u);
      poly(g,ink,[-6,5,-2,-5,6,-5,2,5]);poly(g,gold,[-4,4,-1,-4,4,-4,1,4]);
      poly(g,sand,[-4,4,-1,-4,2,-4]);g.restore();
    }
  }
};
})(DS);
