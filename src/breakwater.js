// 창 자루로 물을 갈라 양쪽 둑을 세운다. 물보라, 도발, 보호막과 되치기는 각각 실제 사건이 생긴 곳에만 붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var ink='#162538',deep='#214765',sea='#306e86',jade='#559898',wash='#9dcec3',foam='#ecf3dc';
var iron='#435465',silver='#a6bcc4',rim='#dbdfd4',cedar='#784238',cord='#ae5141',bronze='#c48d66';
function live(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
function land(c,events,i){
  var a=c.breakwater,e=events[i],ids=e.ids||[],w;
  a.end=c.V.gclk;
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+14;}
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='taunt'&&e.id===a.id&&e.ids)a.foes=e.ids;
    if(w.u.side!==c.u.side){
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
        a.hits.push({x:w.x*16+8,y:w.y*16+11});
      continue;
    }
    if(e.t!=='buff'||!(e.p>0))continue;
    if(e.s==='shd'&&w.u.buffs.shd)a.guards.push({id:e.id,sign:w.u.buffs.shd});
    if(e.s==='ctr'&&e.id===a.id&&w.u.buffs.ctr){
      a.counter=w.u.buffs.ctr;M.wear(c,'ctr',brace);
    }
  }
  c.boom('water');
  if(a.hits.length)c.shake(a.big?.2:.11).stop(a.big?.042:.024);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hector',big),{guest:'hector',tier:big?5:4,own:1,
    motion:big?'큰 물결을 가르고 방패 뒤에서 되치기':'창으로 파도를 갈라 아군 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.47:.26).castPose(wash).sfx('guard');
      var o=c.e.from||[c.ux,c.uy],a=M.bindCast(c,'breakwater',land,
        {big:big,x:o[0]*16+8,y:o[1]*16+14,s:c.u.face<0?-1:1,wind:c.e.dur,guards:[],hits:[],foes:[]});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('breakwater',{a:a,dur:a.wind+.86});
        c.fx('breakwaterTip',{a:a,dur:a.wind+.98});
      }
    },cancel:M.cancelCast
  });
});
// 손잡이가 원점이다. 넓은 창날의 밝은 면은 한쪽에만 두고 반대쪽에 짧은 갈고리를 단다.
function shaft(g,big,small){
  poly(g,ink,[-8,-1.1,9,-1.1,9,1.1,-8,1.1,-10,0]);
  B.line(g,-8,0,9,0,1,cedar,1);B.line(g,-7,-.4,8,-.4,.55,bronze,1);
  poly(g,ink,[6,-1,10,-3,15,-2,21,0,13,2,9,1,6,2]);
  poly(g,iron,[7,0,10,-2.3,15,-1.5,20,0,13,1.2,9,.4]);
  poly(g,rim,[8,0,10,-2.3,14,-1.6,20,0,12,-.5]);
  poly(g,silver,[10,.2,19,0,13,1.2]);
  if(big){
    poly(g,ink,[7,0,12,.5,10,4,5,4,8,2]);
    poly(g,silver,[8,1,11,1,9.5,3.2,6.5,3.5,9,2]);
  }
  if(!small){
    B.line(g,5,-1.2,5,1.2,1.4,cord,1);
    B.line(g,7,-1.2,7,1.2,1,bronze,1);
  }
}
// 각성 방패는 바깥 판이 펴지며 안쪽 판을 받친다.
function plate(g,big,small,open){
  if(big){
    place(g,-2-open*1.6,0,-open*.13,1);
    poly(g,ink,[-2,-5,2,-4,2,6,-1,4,-3,-2]);
    poly(g,jade,[-1.6,-4,1,-3,1,4,-1,3,-2,-2]);
    B.line(g,-2,-3,1,-2,.8,rim,1);g.restore();
  }
  poly(g,ink,[-3,-5,1,-7,4,-5,4,1,2,5,0,7,-3,3,-4,-2]);
  poly(g,silver,[-2.5,-4.5,1,-6,3.4,-4.5,3,1,1,5,0,6,-2.4,3,-3.2,-2]);
  poly(g,deep,[-2,-4,1,-5,2.7,-4,2,1,.2,4.5,-1.6,2]);
  poly(g,sea,[-2,-4,.6,-5,0,4,-1.6,2]);
  poly(g,bronze,[0,-5,1,-5,.8,3,0,5]);
  if(!small){
    B.line(g,-2,-4,1,-5.4,.7,foam,1);
    oval(g,.3,-.4,1.7,1.8,ink);oval(g,.4,-.6,1.2,1.3,silver);
  }
}
// 되치기와 평타의 찌르기는 같은 손에서 나간다. 맞았을 때는 방패만 몸 쪽으로 젖힌다.
function brace(g,a,w,v,front){
  var small=M.compact(v),j=v.calmN?null:w.lunge,h=v.calmN?null:w.hit;
  var push=j?Math.sin(Math.PI*sat(j.t)):0,block=h?Math.sin(Math.PI*sat(h.t)):0;
  var open=v.calmN?1:out((v.gclk-a.end)/.32);
  if(!front){
    var r=-1.42+.54*open-.2*block;
    place(g,5+2*push,-6,r+(Math.atan2(j?j.dy:0,j?Math.abs(j.dx):1)-r)*push,a.big?.94:.84);
    shaft(g,a.big,small);g.restore();
  }else{
    // 보호막을 모두 썼을 때도 되치기가 남아 있으면 손목과 창은 그대로 보인다.
    place(g,4.5+push,-6,0,1);
    oval(g,0,0,1.5,1.7,ink);oval(g,0,-.3,1.1,1.1,bronze);
    g.restore();
    for(var i=0;i<a.guards.length;i++){
      var b=a.guards[i];if(b.id!==a.id||b.sign!==w.u.buffs.shd||b.sign.p<=0||b.sign.t<=0)continue;
      place(g,5.8-1.4*block-1.2*push,-5.5,.1-.25*block+.24*push,(a.big?.94:.69)*(.7+.3*open));
      plate(g,a.big,small,open);g.restore();break;
    }
  }
}
// 물벽 꼭대기가 먼저 넘어지고 아래 물은 한 박자 뒤에 흩어진다. 포말 사이에 속이 비어 보이게 한다.
function breaker(g,f,big,small){
  var roll=ramp((f-.27)/.55),tip=7*roll;
  g.beginPath();g.moveTo(-16,1);g.bezierCurveTo(-4,-4,-5,-23,8,-22);
  g.bezierCurveTo(14,-22,19+tip,-16,14+tip,-10);
  g.bezierCurveTo(10+tip,-17,3,-10,10,-5);
  g.quadraticCurveTo(14,-2,19,1);g.bezierCurveTo(8,4,-2,1,-16,1);
  g.fillStyle=deep;g.fill();
  g.beginPath();g.moveTo(-13,0);g.bezierCurveTo(0,-5,-6,-22,9,-21);
  g.quadraticCurveTo(14,-21,15+tip,-14);g.bezierCurveTo(6,-20,2,-5,17,0);
  g.lineTo(5,-1);g.lineTo(8,1);g.fillStyle=sea;g.fill();
  g.beginPath();g.moveTo(-9,-3);g.bezierCurveTo(-1,-8,-4,-20,10,-20);
  g.quadraticCurveTo(1,-16,5,-7);g.lineTo(2,-11);g.lineTo(1,-7);
  g.lineTo(-1,-8);g.fillStyle=jade;g.fill();
  g.beginPath();g.moveTo(-8,-7);g.bezierCurveTo(-3,-14,-3,-24,8,-23);
  g.bezierCurveTo(13,-24,20+tip,-17,15+tip,-10);
  g.quadraticCurveTo(15+tip,-14,10+tip,-14);g.lineTo(12+tip,-16);
  g.quadraticCurveTo(8,-19,5,-15);g.lineTo(6,-18);g.quadraticCurveTo(1,-18,0,-13);
  g.lineTo(-1,-15);g.fillStyle=wash;g.fill();
  g.beginPath();g.moveTo(-4,-15);g.bezierCurveTo(0,-22,1,-25,8,-23);
  g.quadraticCurveTo(16+tip,-23,16+tip,-14);g.lineTo(13+tip,-18);
  g.quadraticCurveTo(9,-20,7,-17);g.lineTo(7,-20);g.quadraticCurveTo(2,-22,-4,-15);
  g.fillStyle=foam;g.fill();
  if(small)return;
  stroke(g,-13,.2,2,-14,-6,1.8,wash,foam);
  stroke(g,4,-13,14,0,6,1.4,jade,wash);
  for(var i=0;i<(big?5:3);i++){
    var n=(i*7)%5,t=sat(f*1.38-i*.057);
    oval(g,4+n*2+(i+4)*t,-19-(8+n)*t*(1-t)*4+18*t*t,1.4-t,1.6-t,i%2?wash:foam);
  }
}
X.kind('breakwater',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=a.end==null?-1:v.gclk-a.end;
  var wind=still?.65:sat((v.gclk-a.at)/a.wind),u=t<0?0:still?.43:sat(t/.69);
  var spread=t<0?18-13*wind:5+34*out(u*1.45);
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.44)/.32);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    var r=spread+10;
    place(g,0,0,0,1);g.globalAlpha*=.58;
    poly(g,deep,[0,-6,r*.8,-8,r,0,r*.54,5,3,4,0,7]);
    poly(g,sea,[0,-4,r*.65,-6,r-3,-1,r*.5,3,0,2]);g.restore();
    stroke(g,0,5,r,0,5,2,jade,wash);
    if(t>=0&&u<1){
      var h=(a.big?1.26:.96)*(small?.7:1)*(.38+.62*out(u*4))*(1-ramp((u-.49)*2));
      if(h>.02){
        place(g,spread,-1,0,1);g.scale(.83,h);breaker(g,u,a.big,small);g.restore();
        if(a.big&&!small){
          place(g,spread*.69,6,0,.58);g.scale(1,h);breaker(g,u,false,true);g.restore();
        }
      }
    }
    g.restore();
  }
  g.restore();
}});
X.kind('breakwaterTip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v),still=v.calmN;
  if(t<0){
    var w=v.vu[a.id];if(!live(w))return;
    var u=still?.5:sat((v.gclk-a.at)/a.wind),lift=Math.sin(Math.PI*u);
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    place(g,6,-7-lift*6,-.76-.66*ramp(u),1+(a.big?.48:.22)*lift);
    shaft(g,a.big,small);g.restore();g.restore();return;
  }
  var q=still?.43:out(t/.38);
  if(t<.38)for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];
    place(g,h.x,h.y,0,1);g.globalAlpha*=1-ramp(t/.38);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(4+8*q),-4-q*7,s*4,4,jade,foam);
      if(!small)oval(g,s*(5+9*q),-6-24*q*(1-q),1.1,1.5,wash);
    }
    g.restore();
  }
  if(t>.82)return;
  for(i=0;i<a.guards.length;i++){
    var b=a.guards[i],ally=v.vu[b.id];
    if(b.id===a.id||!live(ally)||b.sign!==ally.u.buffs.shd||b.sign.p<=0||b.sign.t<=0)continue;
    place(g,ally.x*16+8+a.s*6,ally.y*16+11,0,1);g.globalAlpha*=1-ramp((t-.49)/.32);
    g.scale(a.s*.64,.65);g.translate(0,6*(1-q));plate(g,a.big,small,q);g.restore();
  }
}});
M.solo.hector={floor:1,delay:.08,span:.58,
  scene:function(g,p){
    var a=p.breakwater;if(!a||a.cut||p.landed)return;
    // 창을 올릴 때 양쪽에서 거꾸로 모이는 잔물결.
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*(6+18*(1-p.h)),p.y+5,0,1);g.scale(s,1);
      stroke(g,8,0,-7,0,5,3,sea,wash);
      stroke(g,10,2,-1,3,2,1.4,jade,foam);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.breakwater;if(!a||a.cut||a.end==null)return;
    // 공격보다 넓은 도발은 피해 물보라와 구별한다. 적 발밑의 물만 시전자를 향해 흘러간다.
    for(var i=0;i<a.foes.length;i++){
      var w=v.vu[a.foes[i]];
      if(!live(w)||w.u.hate!==a.id||!(w.u.hateT>v.sim.t))continue;
      var x=w.x*16+8,y=w.y*16+14;
      place(g,x,y,Math.atan2(a.y-y,a.x-x),1);
      var d=out(t)*9;stroke(g,d-10,-1,d,0,3,2.5,deep,foam);
      stroke(g,d-7,3,d-1,1,-1,1.6,sea,wash);g.restore();
    }
  }
};
})(DS);
