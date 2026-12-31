// 왕건. 널판 끝은 겨눈 물가에, 작은 배와 방어 표식은 실제로 내린 아군에게 맞춘다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,rect=P.rect,stamp=P.stamps(true),place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111831',wood='#793421',oak='#c27337',bronze='#ad5120',gold='#ffb52a',sun='#ffef9c';
var red='#dc2336',wine='#741838',navy='#182e60',deep='#084577',sea='#057fbb',jade='#09b8bb';
var cream='#fff4c9',sky='#63c7e5',foam='#97fff3',snow='#faffff';
// 둘레 한 칸이 지도 모서리에 잘려도 가장 많은 칸에 닿은 곳이 원래 겨눈 칸이다.
function beach(c){
  var best=-1,p=[c.cx,c.cy],z=c.tiles;
  for(var i=0;i<z.length;i++){
    var n=0;
    for(var j=0;j<z.length;j++)if(Math.abs(z[i][0]-z[j][0])+Math.abs(z[i][1]-z[j][1])===1)n++;
    if(n>best){best=n;p=z[i];}
  }
  return p;
}
function read(c,es,i){
  var a=c.shore,v=c.V,h,j,e,w,mark=null;
  if(!a.fin)return;
  // 뛰기 직전의 화면 위치와 사건의 도착 칸을 잇는다. 빈칸이 없을 때는 왕건도 제자리에서 방어만 오른다.
  while(++i<es.length){
    e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='wiMark'&&e.k==='gather'&&e.id===c.u.id){mark=e.ids;continue;}
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0){
      for(j=0;j<a.hits.length;j++){h=a.hits[j];if(h.id===e.id)h.loss=-e.v;}
    }
    if(mark||e.t!=='leap'&&e.t!=='buff')continue;
    w=v.vu[e.id];
    if(!w||w.u.side!==c.u.side||w.u.veil||w.u.dead)continue;
    if(e.t==='leap'&&(e.x!==w.tx||e.y!==w.ty))
      a.moves.push({id:e.id,x:w.x,y:w.y,tx:e.x,ty:e.y});
    if(e.t==='buff'&&e.s==='def'&&e.p>0)
      a.flags.push({id:e.id,i:i,p:e.p});
  }
  function joined(m){return mark&&mark.indexOf(m.id)>=0;}
  a.moves=a.moves.filter(joined);
  a.flags=a.flags.filter(function(m){
    var r=joined(m)&&M.bestow(c,es,m.i,'def',brace);
    if(r)m.b=r.buff;
    return !!r;
  });
}
D.shoreParty={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],p=beach(c),dx=p[0]-z[0],dy=p[1]-z[1],v=c.V;
    c.dim(c.S.beats[0]+.14).castPose(big?gold:foam).sfx('water');
    var a=M.bindCast(c,'shore',read,{big:big,x:z[0],y:z[1],tx:p[0],ty:p[1],ang:Math.atan2(dy,dx),
      len:16*Math.hypot(dx,dy),stop:c.S.beats[0],mark:v.gclk,n:0,fin:false,cancel:false,
      moves:[],flags:[],hits:[]});
    M.windup(c,'back',a.stop/.7,big?4:2.8);
    c.fx('wanggeon_harbor',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+1.28});
    c.fx('wanggeon_guard',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+.99});
  },
  land:function(c,last){
    var a=c.shore;a.n++;a.fin=last;a.mark=c.V.gclk;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y,loss:0});
    },12);
    c.boom('water');
    if(a.hits.length)c.shake(a.big?.42:.30).stop(a.big?.07:.05);
  },
  cancel:function(c){c.shore.cancel=true;M.cancelCast(c);}
};
function gem(g,x,y,r){
  oval(g,x,y,r,r,ink);oval(g,x,y,r*.8,r*.8,gold);
  oval(g,x-.18*r,y-.22*r,r*.47,r*.47,sun);
}
// 배의 옆면을 지나는 장보고와 달리 정면으로 다가온다. 돛이 차면 노를 한꺼번에 뒤로 젓는다.
function sail(g,big){
  rect(g,-1.6,-68,3.2,53,ink);
  poly(g,ink,[-26,-63,0,-65,26,-63,29,-49,27,-30,0,-24,-27,-30,-29,-49]);
  poly(g,big?gold:'#d99452',[-24,-61,0,-63,24,-61,27,-49,25,-31,0,-26,-25,-31,-27,-49]);
  poly(g,big?red:cream,[-19,-62,17,-62,21,-49,19,-29,-20,-29,-23,-46]);
  poly(g,big?wine:'#d5b577',[-19,-62,-6,-62,-12,-50,-10,-28,-20,-29,-23,-46]);
  for(var i=0;i<4;i++)stroke(g,-27,-61+i*8,27,-61+i*8,i*4-2,2.3,wood,gold);
  for(i=-1;i<=1;i+=2)stroke(g,0,-67,i*36,-30,3*i,2.1,ink,sun);
  gem(g,0,-67,2.6);
}
function oars(g){
  for(var i=0;i<3;i++){
    place(g,-6*i,5*i,.13*i,1);
    rect(g,0,-1.3,25,2.6,ink);rect(g,0,-.7,26,1.4,gold);
    poly(g,ink,[20,-2,34,-3,34,3,20,2]);
    poly(g,oak,[21,-1,33,-2,33,2,21,1]);
    rect(g,28,-1.5,2,3,sun);g.restore();
  }
}
// 배의 높은 양쪽 뱃전 사이로 가운데 문이 열리고 널판이 내려온다.
function prow(g,big){
  poly(g,ink,[-39,-37,-15,-29,15,-29,39,-37,34,-21,22,-6,0,5,-22,-6,-34,-21]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,s<0?wood:oak,[0,-25,36,-34,32,-21,20,-7,0,3]);
    for(var i=0;i<4;i++){
      var y=-20+i*5;
      stroke(g,0,y,33-i*4,y-8,5,2.5,ink,s<0?bronze:gold);
    }
    poly(g,ink,[3,-16,4,-29,20,-30,39,-37,32,-25,16,-19]);
    poly(g,big?red:deep,[6,-20,5,-27,18,-28,36,-34,31,-26]);
    stroke(g,1,-27,39,-37,10,5,gold,cream);
    for(i=0;i<3;i++)gem(g,13+8*i,-23-i*i,2.6);
    if(big){
      poly(g,ink,[-1,-42,11,-37,28,-40,20,-31,-1,-30]);
      poly(g,deep,[-1,-40,11,-35,24,-38,20,-33,-1,-32]);
      stroke(g,-1,-32,27,-39,9,3,gold,cream);
    }
    g.restore();
  }
  poly(g,ink,[-10,-25,0,-31,10,-25,8,-3,0,5,-8,-3]);
  poly(g,navy,[-7,-23,0,-28,7,-23,6,-3,0,2,-6,-3]);
  if(big)gem(g,0,-37,4.7);
}
function gate(g,big){
  rect(g,-8,-25,16,25,ink);rect(g,-7,-24,14,23,big?wine:wood);
  for(var j=0;j<5;j++)rect(g,-6,-23+j*4.5,12,3.5,j%2?oak:bronze);
  for(j=-1;j<=1;j+=2)rect(g,j*6-1,-24,2,24,gold);
  rect(g,-7,-24,14,2,sun);
}
function flare(g,color){
  rect(g,-1.3,-22,2.6,23,ink);rect(g,-.7,-22,1.2,22,gold);
  gem(g,0,-22,2.4);
  poly(g,ink,[1,-21,21,-20,16,-13,20,-6,1,-8]);
  poly(g,color,[1,-20,19,-19,14,-13,18,-7,1,-9]);
  poly(g,sun,[1,-20,19,-19,17,-17,1,-18]);
  poly(g,cream,[4,-14,8,-17,12,-14,8,-11]);
}
// 물이 솟을 때는 뱃머리에서 갈라지고, 부서질 때는 양쪽으로 흩어진다.
function wave(g){
  g.beginPath();g.moveTo(-4,4);
  g.bezierCurveTo(12,0,23,-41,44,-33);
  g.quadraticCurveTo(60,-31,55,-15);g.quadraticCurveTo(50,-24,43,-19);
  g.quadraticCurveTo(52,-3,70,-1);g.quadraticCurveTo(53,8,30,4);
  g.quadraticCurveTo(15,9,-4,4);g.fillStyle=deep;g.fill();
  stroke(g,-4,4,51,-28,-24,23,sea,foam);
  stroke(g,1,4,44,-22,-20,14,jade,snow);
  stroke(g,10,4,59,0,7,6,sea,sky);
  stroke(g,27,-23,55,-16,-28,12,sky,snow);
  stroke(g,50,-22,69,-1,9,6,jade,foam);
  for(var i=0;i<5;i++)oval(g,33+i*5,-31+(i-2)*(i-2)*.98,3.7,2.4,snow);
}
function ship(g,a,x,y,t,go,d,calm,small,v){
  var big=a.big,s,j,back=1-go,fold=calm?0:ramp((d-.48)/.53);
  var surge=calm?0:sin(pi*ramp(d/.25)),tr=cos(a.ang);
  // 낮은 도감에서는 마스트가 잘리지 않게 돛의 높이를 잡고, 겨눈 칸까지 남은 거리는 널판으로 잇는다.
  var w=v.W/v.k||176,h=v.H/v.k||122,left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
  var scale=Math.min(1.19,w/172,h/102)*(big?1.05:.91)*(.57+.43*go+.06*surge-.11*fold);
  var dx=tr*((big?32:29)+Math.min(48,a.len)*back+8*fold-5*surge);
  var dy=Math.max(11-16*back-6*fold+4*surge,Math.min(26,top+72*scale-y));
  dx=x-Math.max(left+33*scale,Math.min(left+w-33*scale,x-dx));
  place(g,x-dx,y+dy,0,scale);
  var wind=calm?1:.58+.42*go-.3*fold;
  g.save();g.translate(0,-29);g.scale(.85+.15*go,wind);g.translate(0,29);
  stamp(g,big?'full':'sail',-37,-70,74,49,sail,big);
  g.restore();
  if(big){
    var high=calm?1:out((t-.09)/.31);
    for(j=-1;j<=1;j++){
      var rise=calm?1:out((t-(j+1)*.07)/.23);
      place(g,j*(38-8*high)-8,-36-(j?1:6)*rise,-.05+.14*sin(12*t+j),rise*(1-.3*fold));
      stamp(g,'flag'+j,-3,-25,25,27,flare,j<0?jade:j?navy:red);g.restore();
    }
    stroke(g,-39,-38,23,-38,8-8*high,2.3,bronze,sun);
  }
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(25,-20);g.rotate(.08+.31*sin(14*t));
    stamp(g,'row',-14,-5,50,31,oars);g.restore();
  }
  stamp(g,big?'royal':'hull',-41,-44,82,51,prow,big);
  for(s=-1;s<=1;s+=2){
    var splash=calm?.6:out(d/.47);
    g.save();g.translate(s*(3+14*splash),4+6*fold);
    g.scale(s*(.51+.27*go+.16*splash),.28+.24*go+.53*surge+.16*splash-.42*fold);
    stamp(g,'wave',-6,-39,79,48,wave);
    if(!small)for(j=0;j<4;j++){
      var f=(t*1.7+j/4)%1;
      oval(g,34+f*27,-31-16*sin(f*pi)+29*f*f,1.7,2.4,foam);
    }
    g.restore();
  }
  var open=!a.fin?0:calm?1:ramp(d/.16)*(1-fold),side=Math.min(1,Math.abs(dx)/16);
  g.save();g.transform(1-.68*open*side,-tr*.83*open,-dx*open/(25*scale),1-(1.65-.38*side)*open,0,-4);
  stamp(g,big?'red':'gate',-9,-26,18,27,gate,big);g.restore();
  g.restore();
}
function wake(g){
  stroke(g,0,0,36,0,1,10,sea,jade);
  for(var s=-1;s<=1;s+=2)stroke(g,0,s*5,36,s*2,s*5,3,foam,snow);
}
function skiff(g,big){
  poly(g,ink,[-16,-6,0,-7,13,0,0,7,-16,6,-13,0]);
  poly(g,oak,[-13,-5,0,-5,10,0,0,5,-13,5,-10,0]);
  rect(g,-10,-4,9,8,big?wine:deep);
  rect(g,-8,-5,2,10,gold);rect(g,-3,-5,2,10,sun);gem(g,5,0,2);
}
// 실제 이동한 자리만 작은 상륙정이 따라간다. 멀리 뛸 때도 몸이 지나지 않은 곳에 흰 물길이 먼저 생기지 않는다.
function boats(g,a,v,d,calm){
  if(!a.fin||d>.82)return;
  g.save();g.globalAlpha*=1-ramp((d-.23)/.59);
  for(var j=0;j<a.moves.length;j++){
    var m=a.moves[j],w=v.vu[m.id];
    if(!w||w.u.dead||w.u.veil)continue;
    var dx=(m.tx-m.x)*16,dy=(m.ty-m.y)*16,len=Math.hypot(dx,dy);
    if(!len)continue;
    var dist=Math.max(0,Math.min(len,((w.x-m.x)*16*dx+(w.y-m.y)*16*dy)/len));
    if(w.tx!==m.tx||w.ty!==m.ty)dist=len;
    place(g,m.x*16+8,m.y*16+13,Math.atan2(dy,dx),1);
    if(!calm&&dist>0){
      g.save();g.globalAlpha*=.51;g.scale(dist/36,.68);stamp(g,'wake',0,-10,36,20,wake);g.restore();
    }
    if(m.id!==a.id){
      place(g,dist,0,0,calm?.58:.99);
      stamp(g,a.big?'escort':'skiff',-17,-8,31,16,skiff,a.big);g.restore();
    }
    g.restore();
  }
  g.restore();
}
function foamHit(g){
  stroke(g,-11,-3,11,-3,9,8,sea,foam);
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*4,0,s*11,-19,s*6,4,foam,snow);
    oval(g,s*11,-23,1.6,2.3,snow);
  }
}
function loss(g){
  poly(g,wine,[-6,0,0,2,6,0,0,7]);
  poly(g,gold,[-5,-1,0,1,5,-1,0,5]);
}
function impact(g,a,d,calm){
  if(!a.fin||d>.65)return;
  var u=calm?.5:out(d/.54);
  g.save();g.globalAlpha*=1-ramp((d-.18)/.47);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h.x*16+8,y=h.y*16+13;
    place(g,x,y,0,1);g.scale(1,.28+.72*u);
    stamp(g,'hit',-15,-27,30,33,foamHit);g.restore();
    if(h.loss){
      place(g,x,y+4*u,0,.5+h.loss*.012);
      stamp(g,'loss',-7,-2,14,10,loss);g.restore();
    }
  }
  g.restore();
}
D.skfx.kind('wanggeon_harbor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var calm=v.calmN,small=M.compactCast(v),t=calm?0:v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var go=calm||a.fin?1:ramp(t/a.stop);
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.71)/.29);
    var x=a.tx*16+8,y=a.ty*16+8;
    place(g,x,y,a.ang,1);
    stroke(g,-a.len,1,6,0,0,21,deep,sea);
    stroke(g,-a.len,4,10,0,7,10,jade,foam);
    g.restore();
    ship(g,a,x,y,t,go,d,calm,small,v);
    boats(g,a,v,d,calm);
    impact(g,a,d,calm);
  }finally{g.restore();}
}});
function shield(g,big){
  poly(g,ink,[-6,-2,0,-4,6,-2,4,2,0,5,-4,2]);
  poly(g,big?gold:foam,[-5,-2,0,-3,5,-2,3,2,0,4,-3,2]);
  poly(g,navy,[-3,-1,0,-2,3,-1,0,3]);
  poly(g,snow,[-2,0,0,-2,2,0,0,1]);
}
// 함께 내린 이의 방어가 남아 있을 때만 작은 뱃전이 팔에 붙고 피격 자세에서 크게 선다.
function brace(g,a,w,v,front,spn,pose){
  if(v.gclk-a.mark<.83)return;
  var hit=!v.calmN&&pose==='hit';
  place(g,hit?5:4,-4,hit?-.31:0,hit?.92:.54);
  stamp(g,a.big?'shieldX':'shield',-7,-5,14,11,shield,a.big);g.restore();
}
D.skfx.kind('wanggeon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.fin||a.cancel||v.sim.result)return;
  var d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.66)/.34);
    for(var i=0;i<a.flags.length;i++){
      var b=a.flags[i],w=v.vu[b.id];
      var r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      var k=v.calmN?1:1+.35*sin(pi*ramp(d/.23));
      place(g,w.x*16+8,w.y*16+14,0,k);
      stamp(g,a.big?'shieldX':'shield',-7,-5,14,11,shield,a.big);
      g.restore();
    }
  }finally{g.restore();}
}});
function ring(g){
  oval(g,0,0,10,10,ink);oval(g,0,0,8.5,8.5,gold);
  oval(g,0,0,6,6,navy);gem(g,0,0,4.2);
  rect(g,7,-2,22,4,ink);rect(g,7,-1,22,2,gold);
}
M.solo.wanggeon={floor:1,delay:.08,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    place(g,p.tx,p.ty,Math.atan2(p.ty-y,p.tx-x),1);
    for(var s=-1;s<=1;s+=2){
      var z=14+12*(1-p.h);
      stroke(g,-5,z*s,13,9*s,4*s,4,p.aw?gold:foam,snow);
    }
    g.restore();
  },
  // 황금 닻줄 세 가닥을 한 고리에 걸어 당기고, 양옆의 갈고리를 접는다.
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var a=p.shore,b=sin(pi*t),u=out(t/.51),k=ramp((t-.53)/.47);
    var x=a?a.tx*16+8:p.tx,y=a?a.ty*16+8:p.ty;
    place(g,x,y,0,1);g.scale(x<p.from[0]*16+8?-1:1,1);
    var to=41-12*k,depth=3+12*u;
    for(var i=-1;i<=1;i++){
      var from=-42+16*k,tail=22+9*i;
      stroke(g,from,tail,to,depth+(1-u)*i*21,-i*15*b,4*b,bronze,sun);
      var q=ramp((t-i*.055)/.61);
      gem(g,from+(to-from)*q,tail+(depth-tail)*q-26*i*b*q*(1-q),3*b);
    }
    place(g,to,depth,.65+.64*u,b);
    stamp(g,'ring',-11,-11,41,22,ring);
    for(var s=-1;s<=1;s+=2){
      place(g,27,0,-s*k*.8,1);g.scale(1,s);
      stroke(g,0,0,-14,18,-12,9,bronze,gold);
      poly(g,sun,[-15,18,-14,9,-8,16]);
      g.restore();
    }
    g.restore();g.restore();
  }
};
})(DS);
