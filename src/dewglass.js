// 별빛 병과 물거울. 병을 기울이면 손목에 서린 유리 잎이 공격을 한 번씩 흘려낸다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#0b203f',deep='#225294',blue='#378ada',aqua='#4fe0e7',sky='#a7deff',
    ice='#dbfaff',white='#fffef2',brass='#9e5b27',sun='#ffe7a1';
function read(c,ev,i){
  var a=c.dew,v=c.V;
  M.careBeat(c,ev,i);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='wiMark'||h.id!==a.id||h.k!=='dodge')continue;
    for(var j=0;j<h.ids.length;j++){
      var w=v.vu[h.ids[j]];
      if(!w||w.u.side!==c.u.side)continue;
      var r=M.dodgeGear(c,ev,i,leaf,w);
      if(r)a.party.push(r.a);
    }
  }
  if(a.end){
    c.sfx('heal').light(c.ux,c.uy-2,a.big?80:64,ice,.8,1);
    if(a.big&&!M.compactCast(v))c.flash(white,.06);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('galadriel',big),{guest:'galadriel',own:1,tier:big?5:4,
    motion:big?'물거울에 별빛을 부어 두 겹의 유리 잎 나누기':'별빛 병을 들어 손목에 유리 잎 맺기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.7).castPose(ice).sfx('holy').light(c.ux,c.uy-1,big?38:28,sky,.55,c.e.dur);
      M.windup(c,'rise',c.e.dur,big?5:3);
      var a=M.bindCast(c,'dew',read,{big:big,s:c.u.face<0?-1:1,beats:[],party:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      if(big)c.fx('dewMirror',{a:a,dur:c.e.dur+1.4});
      c.fx('dewPhial',{a:a,dur:c.e.dur+1.3});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 여럿이 동시에 회복해도 같은 별의 꼭짓점은 한 번만 준비한다.
var rays=[-2.7,-3,0,-26,2.7,-3,0,1],frost=[-2.7,-3,0,-14,2.7,-3,0,1];
var core=[-1.2,-1,0,-26,1.2,-1,0,1],tip=[-1.2,-1,0,-14,1.2,-1,0,1];
function star(g,x,y,r,a){
  if(r<.4)return;
  place(g,x,y,a,r/26);
  for(var i=0;i<8;i++){
    poly(g,i%2?sky:ice,i%2?frost:rays);
    poly(g,white,i%2?tip:core);g.rotate(pi/4);
  }
  box(g,white,-3,-3,6,6);g.restore();
}
// 한 장은 손등을 따라 펴지고 두 번째는 팔꿈치 쪽에서 반대로 돌아 나온다.
function facet(g){
  poly(g,ink,[-1,0,2,-2,7,-1,9,-2,6,2,2,2]);
  poly(g,aqua,[0,0,2,-1.5,8,-1,5,1.5,2,1.5]);
  poly(g,white,[0,0,2,-1.5,8,-1,2,.4]);
  box(g,blue,2,.5,2,1);
}
function leaf(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,walk=still?0:step===1?1:step===2?-1:0,s=w.u.face<0?-1:1;
  var h=M.wrist(w.prism,name,still?'':pose),k=still?1:out((v.gclk-a.at)/.27);
  var p=l?sin(pi*sat(l.t)):0,turn=a.turn,t=still||!turn?1:sat((v.gclk-turn.at)/.31);
  if(a.guard.n){
    var angle=h.angle-1.27+.33*walk;
    if(l){
      var aim=Math.atan2(l.dy,l.dx*s)-angle;
      angle+=p*Math.atan2(sin(aim),cos(aim));
    }
    place(g,h.x,h.y+.62*walk,angle,h.z*(.33+.67*k));
    if(a.guard.n>1){
      place(g,-1,-1,-1.09+.42*p-.42*walk,.91);facet(g);g.restore();
    }
    if(p>.07&&!M.compact(v))P.stroke(g,2,-2,11+p*4,1,-4*p,2*p,blue,ice);
    g.scale(1+.45*p,1);facet(g);g.restore();
  }
  if(t<1){
    place(g,0,-6,Math.atan2(turn.dy,turn.dx*s),h.z);
    g.translate(6+4*out(t),0);g.globalAlpha*=1-ramp((t-.48)/.52);
    for(var j=-1;j<=1;j+=2){
      place(g,0,j*6*t,j*(1.45+t),.72-.4*t);facet(g);g.restore();
    }
    if(!M.compact(v))star(g,0,0,6*(1-t),t);g.restore();
  }
}
function flask(g,lift){
  poly(g,ink,[-4,-8,4,-8,4,-5,9,0,9,6,4,11,-4,11,-9,6,-9,0,-4,-5]);
  poly(g,sky,[-3,-7,3,-7,3,-4,8,1,8,6,4,10,-4,10,-8,6,-8,1,-3,-4]);
  poly(g,deep,[-2,-5,2,-5,2,-3,7,1,5,7,3,9,-4,9,-7,5,-7,1,-2,-3]);
  poly(g,blue,[-6,0,5,0,5,4,0,8,-5,6]);
  poly(g,aqua,[-6,3,0,3,7,1,5,6,0,8,-5,6]);
  poly(g,ice,[-7,1,-1,2,6,1,2,3,-7,3]);
  box(g,white,-6,0,2,5);box(g,white,-4,-2,2,2);box(g,white,2,6,2,2);
  box(g,ink,-5,-10,10,4);box(g,brass,-4,-9,8,3);box(g,sun,-4,-9,8,1.5);
  box(g,white,-3,-9,2,2);
  place(g,0,-11-5*lift,lift*.41,1-.95*lift);
  box(g,ink,-3,-3,6,5);box(g,sun,-2,-2,4,3);g.restore();
}
function aid(g,v,b){
  var t=(v.gclk-b.at)/.39;if(t>=1)return;
  for(var i=0;i<Math.min(10,b.heal.length);i++){
    var w=v.vu[b.heal[i].id];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var s=w.u.face<0?-1:1,y=v.calmN?0:6-14*out(t);
    place(g,w.x*16+8,w.y*16+7+y,0,1);g.globalAlpha*=1-ramp((t-.54)/.46);
    star(g,-9*s,0,5,0);
    if(b.clean.indexOf(w.u.id)>=0)star(g,9*s,-3,5,.52);g.restore();
  }
}
function lip(g,x,y,r,c){
  g.strokeStyle=c;g.lineWidth=1.35;g.beginPath();g.ellipse(x,y,r,.38*r,0,0,2*pi);g.stroke();
}
X.kind('dewMirror',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.calmN?.76:v.gclk-a.at,tail=a.end?v.gclk-a.end.at:0;
  var grow=v.calmN?1:.44+.45*out(t/.38)+.11*out(tail/.18);
  place(g,w.x*16+8,w.y*16+14,0,grow);
  g.globalAlpha*=1-ramp((tail-.61)/.79);
  oval(g,0,1,37,15,deep);oval(g,0,0,37,14,ice);oval(g,0,0,35,12.5,blue);
  oval(g,0,-1,34,11,deep);oval(g,0,2,30,9,blue);
  poly(g,sky,[-26,5,-11,-7,-5,-7,-19,6]);poly(g,sky,[10,6,24,-4,28,-3,17,6]);
  box(g,ice,-21,9,11,1);box(g,ice,4,9,11,1);box(g,aqua,-8,11,10,1);
  if(!M.compactCast(v)){
    for(var i=0;i<a.beats.length;i++){
      var u=(v.gclk-a.beats[i].at)/.62;if(u<1)lip(g,0,0,32*out(u),i%2?sky:aqua);
    }
    for(i=0;i<4;i++)star(g,29*cos(t+i*1.57),10*sin(t+i*1.57),3,t);
  }
  star(g,-8*a.s,5,7,.25);g.restore();
}});
X.kind('dewPhial',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?1:v.gclk-a.at,tail=a.end?v.gclk-a.end.at:0;
  var rise=out(t/.39),open=out((t-.21)/.24),b=a.big,port=b&&a.beats.length>1?a.beats[1].at:0;
  var pour=!still&&port?ramp((v.gclk-port)/.33)*(1-ramp(tail/.34)):0;
  var z=small?.77:1,finish=still?.6:out(tail/.22),dim=1-ramp((tail-.59)/.71);
  var x=5+rise*8-6*finish,y=-11-22*rise+6*pour;
  var fold=still?0:ramp((tail-.18)/.44),scale=(.78+.22*pour)*(1-.92*fold);
  for(var i=0;i<a.beats.length;i++)aid(g,v,a.beats[i]);
  place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.s,1);g.globalAlpha*=dim;
  if(!small&&fold<1){
    P.stroke(g,4,-4,x,y+6,6*sin(pi*rise),1.6*(1-fold),deep,ice);
    place(g,x,y,t*.9,1);
    g.globalAlpha*=(1-fold)*.85;
    for(i=-1;i<=1;i+=2){
      var d=10+rise*4;
      P.stroke(g,-i*d,-i*3,i*d,-i*3,i*(8-4*pour),2,brass,sun);
      box(g,sun,i*d-1,-3*i-1,2,2);
    }
    g.restore();
  }
  place(g,x,y,pour*1.95-.25*(1-rise),z);
  var r=(b?34:26)*(.47*open+.53*finish);
  var neck=-10*scale;
  if(r>0)star(g,0,neck,r,still?0:t*.83);
  g.scale(scale,scale);g.globalAlpha*=1-fold;
  flask(g,open);g.restore();
  if(pour>.06){
    var sx=x-neck*z*sin(pour*1.95),sy=y+neck*z*cos(pour*1.95);
    P.stroke(g,sx,sy,28,6,-7,4*pour,blue,white);
    star(g,28,6,pour*7,.4);
  }
  if(!small&&a.end){
    for(i=-1;i<=1;i+=2){
      var q=out(tail/.91);
      star(g,x+24*q*i,y-10+q*19-18*sin(q*pi),6*(1-q),q);
    }
  }
  g.restore();
}});
// 마지막 회복에 수면이 양쪽에서 접혀 올라오고, 아직 남은 잎에만 물방울이 돌아간다.
M.solo.galadriel={floor:0,delay:.04,span:1.1,
  scene:function(g,p){
    var a=p.dew;if(!a||a.cut||a.end)return;
    var q=out(p.t/.4);
    place(g,p.x,p.y,0,1);
    for(var i=-1;i<=1;i+=2){
      var x=10*i*(1-q)+4*a.s;
      P.stroke(g,12*i,3,x,-3-9*q,-5,1.7,blue,ice);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.dew,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var x=w.x*16+8,y=w.y*16+13,q=sin(pi*sat(t/.81)),s;
    for(s=-1;s<=1;s+=2){
      place(g,x,y,0,1);g.scale(s,1);
      P.stroke(g,10,8,27-11*q,-34*q,32*q,8*q,blue,ice);
      P.stroke(g,12,8,33,-16*q,12*q,4*q,aqua,white);
      star(g,27-11*q,-34*q,7*q,t);g.restore();
    }
    var n=0;
    for(var j=0;j<a.party.length&&n<8;j++){
      var o=a.party[j],r=v.vu[o.id],gear=r&&M.worn(v,r,'prism');
      if(!gear||gear.a!==o||!o.guard.n||!v.onScreen(r.x,r.y))continue;
      var k=ramp((t-.24-.023*n)/.58);n++;if(!k||k===1)continue;
      s=r.x<w.x?-1:1;
      var dx=r.x*16+8+(r.u.face<0?-5:5),dy=r.y*16+8;
      var bx=dx*k+(x+s*21)*(1-k),by=dy*k+(y-24)*(1-k)-17*sin(pi*k);
      place(g,bx,by,pi*(k-.62),.9-.43*k);facet(g);g.restore();
    }
  }
};
})(DS);
