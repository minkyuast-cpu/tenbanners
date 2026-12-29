// 두 겹 열관. 한 줄로 쇳물을 밀어내다가 각성 때는 두 관이 번갈아 열리고 맨 끝에서 합쳐진다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,round=Math.round;
var ink='#191630',steel='#494363',edge='#9288ac',white='#ffffee';
var gold=['#be2635','#ff641b','#ffcf38','#fff7ac'],blue=['#322797','#275eef','#35d8ff','#c6ffff'];
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),w,h);}
// 불이 났다고 알려 온 칸만 남긴다. 불을 덧놓으면 엔진은 칸을 재사용하고 시각과 주인을 바꾼다.
function scorch(c,a,e){
  var list=c.V.sim.hz,row=[],dur=0;
  for(var i=0;i<list.length;i++){
    var h=list[i];
    if(h.by!==a.id||h.k!=='fire')continue;
    for(var j=0;j<e.tiles.length;j++)if(h.x===e.tiles[j][0]&&h.y===e.tiles[j][1]){
      row.push({h:h,start:h.t0,index:j});dur=Math.max(dur,h.t);break;
    }
  }
  if(!row.length)return;
  row.sort(function(x,y){return x.index-y.index;});
  a.row=row;
  c.fx('heatSeam',{row:row,owner:a.id,big:a.big,at:c.V.gclk,dur:dur+.06});
}
function read(c,ev,i){
  var a=c.pipe,v=c.V,e=ev[i];
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid)return;
  var b={at:v.gclk,hits:[],sparks:[]},burns=[],loss=false;
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='hazard'&&h.id===a.id&&h.k==='fire')scorch(c,a,h);
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&!loss&&h.id===a.id&&h.t==='buff'&&h.s==='def'&&h.p<0){
      loss=true;M.claspLoss(c,w,ev,i,cracked);
    }
    if(w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type==='magic'&&(!h.series||h.series===c.qid)){
      b.hits.push(h.id);
      if(!w.u.veil)b.sparks.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    }
    if(e.t==='beat'&&!e.last&&h.t==='status'&&h.s==='burn'&&burns.indexOf(h.id)<0){
      burns.push(h.id);
      if(M.activeStatus(c,w,ev,i,a.power))M.clasp(c,w,'st','burn',emberCuff);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(e.t==='beat')c.boom(e.last?'thunderBig':'fireRoar');
  else c.sfx('emberPop');
  if(v.calmN)return;
  var col=a.big?blue:gold;
  c.light(c.cx,c.cy,e.last?54:27,col[2],e.last?.8:.37,e.last?.48:.15);
  if(!b.sparks.length||e.t!=='beat')return;
  c.shake(e.last?(a.big?.45:.32):.18).stop(e.last?.074:.034);
  if(e.last)c.flash(white,.07).streak(a.big?9:5,a.angle,col[2],.3,.25);
}
function cast(c){
  var big=!!c.S.wa,from=c.e.from||[c.ux,c.uy],tiles=c.tiles,last=tiles[tiles.length-1]||from;
  var dx=last[0]-from[0],dy=last[1]-from[1],col=big?blue:gold;
  D.WI_FXH.con(c);
  c.dim(c.e.dur+.38).castPose(col[2]).sfx('charge');
  var a=M.bindCast(c,'pipe',read,{big:big,source:c.v,x:from[0]*16+8,y:from[1]*16+6,angle:Math.atan2(dy,dx),
    len:16*Math.hypot(dx,dy),plan:M.beatTimes(c.S),taps:[],row:[],
    power:c.S.eff.find(function(e){return e.s==='burn';}).p});
  if(!c.on&&!tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('heatPipe',{a:a,dur:c.e.dur+.68});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gohan',big),{tier:big?5:4,guest:'gohan',own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'두 불줄기를 한데 모아 터뜨리기':'달군 관에서 불길을 길게 뿜기'});
});
// 뒤로 밀린 잠금쇠가 멎기 전에 다음 관이 앞으로 나온다. 검은 테 안쪽의 작은 창으로 열이 찬다.
function nozzle(g,c,q,k,small){
  place(g,-k*3,0,0,1);
  box(g,ink,-7,-4,12,8);box(g,steel,-6,-3,10,6);
  box(g,edge,-6,-3,10,1);box(g,ink,-6,-2,9,4);
  box(g,c[1],-5,-1,1+round(6*q),2);box(g,c[3],-5,-1,1+round(5*q),1);
  box(g,ink,2,-5,4,10);box(g,c[0],3,-4,2,8);
  box(g,c[2],3,-4,2,4);box(g,white,3,-3,2,1);
  if(!small)for(var s=-1;s<=1;s+=2){
    place(g,-4,s*3,-s*(.28+.53*k),1);g.scale(1,s);
    poly(g,ink,[-6,-1,4,-1,4,2,0,4,-5,4,-3,2]);
    poly(g,edge,[-3,0,3,0,0,3,-3,3,-1,2]);
    box(g,c[2],0,0,2,2);g.restore();
  }
  g.restore();
}
// 불줄기 양옆의 톱니가 발사 박자마다 관에서 출구로 달린다.
function stream(g,c,len,y,w,u,small){
  if(len<1||w<.1)return;
  g.save();g.scale(len,w);
  var m=y/w;
  poly(g,c[0],[0,m-.6,.26,m-1.41,.53,m-1,.76,m*.61-1.4,1,0,.72,m*.6+1.3,.4,m+1,.19,m+1.56,0,m+.8]);
  poly(g,c[1],[0,m-.45,.26,m-1.2,.45,m-.76,.76,m*.61-1,1,0,.72,m*.6+.91,.46,m+.62,.2,m+1.25,0,m+.52]);
  poly(g,c[2],[0,m-.35,.24,m-.78,.56,m-.55,.76,m*.59-.71,1,0,.66,m*.69+.61,.28,m+.76,0,m+.38]);
  poly(g,white,[0,m-.15,.31,m-.47,.61,m*.84-.2,.85,m*.36-.32,.98,0,.7,m*.64+.32,.25,m+.4,0,m+.15]);
  g.restore();
  if(small)return;
  for(var j=0;j<5;j++){
    var f=(u+j*.2)%1,x=f*len,dy=y*(f<.5?1:2-2*f),s=j%2?1:-1;
    var k=dy+s*(1.08*w+1.8),d=Math.min(len-x,11);
    poly(g,c[j%2+1],[x,k,x+d*.74,k-s*2,x+d,k-s*5,x+d*.74,k]);
    box(g,c[3],x,k,3,1);
  }
}
// 실제로 맞은 타격만 쇳조각을 튀긴다. 다음 타격 전 적이 움직여도 먼저 터진 자리는 따라가지 않는다.
function spatter(g,b,a,v,k,small){
  if(!k)return;
  for(var j=0;j<b.sparks.length;j++){
    var p=b.sparks[j],w=v.vu[p.id];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,p.x,p.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var c=a.big&&s<0?blue:gold,z=(a.end?25:13)*(1-.54*k)*(1+.22*sin(j+s*4));
      place(g,(1-k)*6,s*z*(1-k),-.48*s,k);g.scale(1,s);
      poly(g,c[1],[-5,0,-1,3,1,z+4,4,1]);poly(g,white,[-3,0,0,3,1,z,2,0]);
      if(!small)box(g,c[3],5,z*.61,2,3);
      g.restore();
    }
    g.restore();
  }
}
X.kind('heatPipe',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var dt=v.gclk-(b?b.at:a.at),end=!!a.end;
  if(end&&dt>(still?.22:.59))return;
  var phase=still?.45:sat(dt/(end?.46:n?a.plan[n]-a.plan[n-1]:a.plan[0]));
  var pulse=b?(still?.38:1-ramp(phase)):0,heat=n?1:out(phase);
  var kick=end?1-ramp((phase-.3)/.7):pulse,fold=end?ramp((phase-.15)/.85):0;
  var flow=end?.65+kick:.28+.16*n/a.plan.length+1.15*pulse;
  var wide=a.big?(5+2*heat)*(1-fold):0;
  if(b&&!still)spatter(g,b,a,v,1-ramp(dt/(end?.39:.16)),small);
  place(g,a.x,a.y,a.angle,1);
  if(end&&!still)g.globalAlpha*=1-ramp((dt-.18)/.4);
  // 두 관 뒤에서 꺾인 불꽃이 합쳐지며 마지막 분사 때 등 뒤로 크게 젖혀진다.
  if(a.big&&!still&&!small){
    var fan=.55*heat+.35*pulse+.55*fold;
    for(var i=-1;i<=1;i+=2){
      var co=i<0?blue:gold;
      place(g,4,i*wide,0,1);g.scale(1,i);
      g.globalAlpha*=.57;
      stroke(g,0,2,-21-16*fan,18+24*fan,20*fan,10*fan,co[1],co[2]);
      stroke(g,-3,3,-26-11*fan,12+14*fan,10*fan,3*fan,co[2],co[3]);
      g.restore();
    }
  }
  var length=a.len-10,exit=10-3*kick;
  if(b&&length>0){
    g.save();g.translate(exit,0);
    if(!end)g.globalAlpha*=.56+.44*pulse;
    var k=length+10-exit,u=still?0:phase;
    if(a.big)stream(g,blue,k,-wide,flow*(n%2?4.7:3.1),u,small);
    stream(g,gold,k,wide,flow*(a.big?(n%2?3.1:4.7):4.9),u,small);
    if(end&&!still){
      // 두 관이 닫힐 때 속불 한 덩이가 끝까지 밀려가며 겉불을 헤친다.
      var d=k*out(phase*1.65),c=a.big?blue:gold;
      var height=(a.big?32:19)*kick;
      poly(g,c[2],[0,0,d*.61,-height*.49,d,-height,d-5,0,d,height,d*.54,height*.43]);
      poly(g,white,[0,0,d*.65,-height*.32,d-2,-height*.79,d+4,0,d-2,height*.65,d*.51,height*.26]);
    }
    g.restore();
  }
  var ready=.74+.26*heat,open=wide+(1-heat)*12;
  if(a.big){
    place(g,8,-open,.57*(1-heat),ready);nozzle(g,blue,heat,n%2||end?kick:0,small);g.restore();
  }
  place(g,8,a.big?open:0,a.big?-.57*(1-heat):0,ready);
  nozzle(g,gold,heat,n%2&&!end&&a.big?0:kick,small);g.restore();
  g.restore();
}});
// 땅의 이음새를 타고 끝 칸부터 거꾸로 김이 오른다. 남은 불은 위험 칸의 실제 발동 시계로만 달군다.
function live(v,z,id){
  var h=z.h;
  return h.k==='fire'&&h.by===id&&h.t0===z.start&&h.t>0&&v.onScreen(h.x,h.y)&&v.sim.hz.indexOf(h)>=0;
}
function flare(g,c,height,tilt){
  g.save();g.scale(1,height);
  poly(g,c[0],[-9,0,-11,-.69,-6,-.52,tilt,-1,4,-.43,10,-.8,8,0]);
  poly(g,c[1],[-8,0,-9,-.6,-5,-.42,tilt,-.94,4,-.36,8,-.66,7,0]);
  poly(g,c[2],[-6,0,-7,-.48,-4,-.32,tilt,-.81,3,-.25,6,-.52,5,0]);
  poly(g,c[3],[-5,0,-3,-.2,tilt,-.62,2,-.19,5,-.35,3,0]);g.restore();
}
X.kind('heatSeam',{L:0,draw:function(g,p,f,time,v){
  if(v.sim.result)return;
  var small=M.compact(v);
  for(var i=0;i<p.row.length;i++){
    var z=p.row[i],h=z.h;if(!live(v,z,p.owner))continue;
    var burn=v.calmN?.35:sat(h.acc),j=p.row.length-1-i;
    var t=(v.gclk-p.at-.094-j*.052)/.56;
    place(g,h.x*16+8,h.y*16+13,0,1);g.globalAlpha*=sat(h.t*2);
    if(!v.calmN&&t>0&&t<1){
      var lift=out(t*3)*(1-ramp((t-.38)/.62));
      flare(g,p.big&&i%2===0?blue:gold,lift*(p.big?59:39)*(1-.19*(j%3)),6*sin(i+t*6));
    }
    box(g,ink,-7,-2,14,5);box(g,gold[0],-6,-1,12,3);
    box(g,gold[1],-5,0,10,1);
    for(var s=-1;s<=1;s+=2){
      box(g,ink,4*s-2,-3,4,7);
      box(g,gold[2],4*s-1,-1-2*burn,2,4);
      if(!small)box(g,gold[3],s*5,-5-6*(1-burn),1,2);
    }
    g.restore();
  }
}});
// 방어가 깎인 동안만 깨진 손목 덮개를 남긴다. 휘두르면 안쪽 불씨가 보이고 맞으면 바깥 조각이 들린다.
function cracked(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,h=M.wrist(w.splinter,name,calm?'':pose);
  var hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0,attack=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var sway=!calm&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  place(g,h.x+1+attack*2+sway,h.y-hit-attack,h.angle+.29*sway-.5*attack,.77*h.z);
  box(g,ink,-4,-3,8,7);box(g,steel,-3,-2,6,5);box(g,a.big?blue[2]:gold[2],-3,-2,6,1);
  poly(g,gold[1],[0,-3,-2,1,0,1,-1,4,2,0,0,0,2,-3]);
  place(g,2+2*hit,hit,.23+.65*hit,1);
  box(g,ink,0,-4,4,8);box(g,edge,1,-3,2,6);box(g,white,1,-3,2,1);g.restore();
  if(attack&&!M.compact(v))stroke(g,1,1,9*attack+4,4,2,4*attack,gold[1],gold[3]);
  g.restore();
}
function emberCuff(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.cinder,name,still?'':pose);
  var walk=!still&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var kick=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var ember=still?.5:sat(w.u.st.burn.acc*.5),c=a.big?blue:gold;
  place(g,h.x+walk+2*kick,h.y-1-hit,h.angle-.6*kick+.45*walk,.38*h.z);
  flare(g,c,14+5*ember+6*hit,3-8*kick);
  box(g,ink,-6,-2,12,5);box(g,gold[1],-4,-2,8,3);box(g,gold[3],-3,-1,4,2);
  if(!M.compact(v))box(g,gold[2],5-11*kick,-10-13*ember,3,3);
  g.restore();
}
M.solo.gohan={floor:0,delay:.08,span:.84,
  scene:function(g,p){
    var a=p.pipe,w=a&&a.source;if(!w||a.end||a.cut||w.gone||w.u.veil||w.u.dead)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var c=a.big&&s<0?blue:gold;
      stroke(g,-8-9*p.pulse,s*(11+7*p.pulse),7,s*(a.big?7:1),s*5,4,c[1],c[3]);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.pipe;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.row.length;i++){
      var z=a.row[i],u=sat(t*1.32-(a.row.length-i-1)*.052);
      if(!u||u===1||!live(v,z,a.id))continue;
      var s=i%2?1:-1,c=i%2?gold:blue;
      place(g,z.h.x*16+8+s*16*u,z.h.y*16+11-(45+6*(i%3))*4*u*(1-u),s*9*u,.6+.4*sin(pi*u));
      box(g,ink,-3,-5,6,10);box(g,steel,-2,-4,4,8);box(g,c[1],-2,-3,4,5);box(g,c[3],-1,-3,2,5);
      g.restore();
    }
  }
};
})(DS);
