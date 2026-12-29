// 폭죽 수레. 두 날개에서 칼날이 흩어졌다가 돌아온다. 각성하면 큰 폭탄의 심지가 다 타는 순간이 마지막 타격이다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1a102d',wine='#870f36',red='#f12a38',pink='#ff699a',orange='#ff771e',gold='#ffbf19',
    lemon='#fff36c',white='#fffdf0',sky='#90edff',blue='#1e6ede',sea='#154186',mint='#19f1a8';
var paper=[pink,sky,gold,white,mint,red];
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 시한 폭발은 처음 찍힌 사람만 따라간다. 가운데 자리는 마지막 밀림이 오기 전에 한 번만 잡는다.
function center(a,v,ids){
  var x=0,y=0,n=0;
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    x+=w.x*16+8;y+=w.y*16+7;n++;
  }
  return n?{x:x/n,y:y/n}:{x:a.x+a.dx*a.len*.61,y:a.y+a.dy*a.len*.61};
}
function read(c,ev,i){
  var e=ev[i],a=c.festival,v=c.V,ids=e.ids||[],b={at:v.gclk,hits:[],blocks:[]};
  a.taps.push(b);
  if(a.taps.length===1)a.targets=ids.slice();
  if(e.last){a.end=b;a.center=center(a,v,ids);}
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,ids,clapper);
    if(e.last&&h.t==='ride'&&h.id===a.id&&h.kind==='bait')a.ride=h;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,ev,i,0)){
      M.clasp(c,w,'st','slow',knot);w.snare.full=w.u.st.slow.t;a.slow.push(h.id);
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.type===(c.u.dtype||'phys')&&h.v>0&&h.by===a.id&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last&&a.calls.length)c.sfx('taunt');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){c.sfx(a.taps.length===1?'whirl':'slash').shake(.11);return;}
  c.boom(a.big?'boom':'slash').shake(a.big?.43:.27).stop(a.big?.085:.05);
  if(!c.calm)c.light(a.center.x/16-.5,a.center.y/16-.5,42,gold,.59,.28);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('buggy',big),{guest:'buggy',tier:big?5:4,own:1,
    motion:big?'튀어 오른 폭탄에서 칼날과 색종이 터뜨리기':'칼날을 흩었다 모아 폭죽 터뜨리기',
    cast:function(c){
      var o=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||o;
      var x=end[0]-o[0],y=end[1]-o[1],n=Math.hypot(x,y),r=n?Math.atan2(y,x):c.ang;
      D.WI_FXH.con(c);c.dim(c.e.dur+.4).castPose(red).sfx('leap');
      var a=M.bindCast(c,'festival',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,dx:cos(r),dy:sin(r),
        angle:r,len:16*n,times:M.beatTimes(c.S),span:c.e.dur,taps:[],targets:[],slow:[],calls:[],push:[]});
      M.windup(c,'back',.21,3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('festivalPaper',{a:a,dur:a.span+1.46});c.fx('festivalWheel',{a:a,dur:a.span+1.09});
    },cancel:M.cancelCast
  });
});
// 허리의 방울은 마지막 한 사람이 도발에서 벗어나면 떨어진다.
function clapper(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var walk=v.calmN?0:step===1?1:step===2?-1:0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var swing=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-5+.6*walk-1.5*hit,-7-.6*walk+hit,.3+.44*walk+hit-.72*swing,.84);
  poly(g,ink,[-2,-1,2,-2,4,1,4,3,6,6,1,6,0,9,-3,8,-4,6,-6,5,-4,2]);
  poly(g,gold,[-1,0,2,-1,3,1,3,3,4,5,-4,5,-3,3]);
  box(g,a.big?red:blue,-2,2,5,2);box(g,white,-1,0,2,2);
  box(g,orange,-2+walk,6,2,1.8);g.restore();
}
// 길게 끌리는 색종이. 둔화가 풀릴수록 매듭 아래의 두 가닥이 짧아진다.
function knot(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.slow.t/w.snare.full),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var pull=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var dx=-7-3*f-2*pull;
  place(g,.7*walk-pull,-1.5-hit,.13*walk+.24*hit,.92);
  poly(g,ink,[dx,-4,-4,-2,5,-3,8,-5,7,1,3,2,-4,1,dx,3,dx+2,0]);
  poly(g,red,[dx+1,-3,-3,-1,6,-2,6,0,-4,0,dx+2,2,dx+3,0]);
  box(g,gold,-4,-2,4,3);box(g,white,-4,-2,2,1);box(g,sky,3,-2,3,1);g.restore();
}
function star(g,x,y,z,col){
  place(g,x,y,0,z);
  poly(g,ink,[-11,0,-3,-3,0,-12,3,-3,11,0,3,3,0,12,-3,3]);
  poly(g,col,[-8,0,-2,-2,0,-9,2,-2,8,0,2,2,0,9,-2,2]);
  box(g,white,-2,-2,4,4);g.restore();
}
function knife(g,x,y,r,z,side){
  place(g,x,y,r,z);
  poly(g,ink,[-11,-3,-2,-3,1,-6,3,-3,14,-1,20,2,8,4,2,3,0,6,-3,3,-11,3]);
  poly(g,blue,[-9,-2,-1,-2,-1,2,-9,2]);box(g,gold,-7,-2,2,4);
  poly(g,sky,[2,-2,12,-1,17,2,7,3,2,1]);
  poly(g,white,[2,-2,12,-1,17,2,9,0,2,0]);box(g,side?gold:red,-1,-3,3,6);
  box(g,white,-1,-3,1,2);g.restore();
}
// 폭탄이 구르면서 금속 띠와 겉판은 함께 돌고, 심지만 짧아진다.
function shell(g,q,still,small){
  var spar=still?0:sin(q*47),l=1-q;
  poly(g,ink,[-19,-7,-13,-15,-6,-19,6,-19,14,-15,19,-7,19,7,13,15,5,19,-6,19,-14,15,-19,7]);
  poly(g,wine,[-17,-6,-12,-14,-5,-17,6,-17,13,-13,17,-6,17,6,12,13,5,17,-5,17,-12,13,-17,6]);
  poly(g,red,[-17,-6,-11,-14,-4,-17,5,-17,13,-13,16,-6,15,2,11,9,4,13,-6,13,-13,9,-17,4]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,sky,[5,-17,11,-14,15,-7,16,0,15,8,11,13,5,17,9,7,10,0,9,-9]);
    poly(g,white,[5,-17,11,-14,14,-7,16,0,13,6,9,9,10,0,9,-9]);g.restore();
  }
  box(g,ink,-17,-4,34,8);box(g,sea,-16,-2,32,4);box(g,blue,-16,-2,32,2);
  for(var j=-13;j<=13;j+=13)box(g,gold,j-1,-1,3,2);
  poly(g,ink,[0,-10,4,-5,10,0,4,4,0,10,-5,4,-10,0,-4,-5]);
  poly(g,gold,[0,-8,3,-3,8,0,3,3,0,8,-3,3,-8,0,-3,-3]);
  poly(g,lemon,[0,-8,3,-3,8,0,0,0,-3,3,-8,0,-3,-3]);
  box(g,white,-3,-2,5,4);box(g,white,-10,-12,4,4);
  box(g,ink,-6,-23,12,6);box(g,orange,-4,-22,8,4);box(g,gold,-4,-22,5,2);
  var x=-14*l,y=-23-8*l;
  stroke(g,0,-22,x,y,7*l,4,orange,lemon);
  star(g,x,y,.72+.18*spar,gold);
  if(!small){box(g,red,x-7,y-5,3,2);box(g,lemon,x+6,y-4,2,2);}
}
// 여섯 날을 세 쌍으로 날리고, 기본은 두 번째 박자에 칼자루부터 닫는다.
function flight(g,a,v,t,small,still){
  var q=still?.47:sat(t/a.span),z=sin(pi*q),dist=a.len*(.16+.71*q),off=1-ramp((q-.72)/.28);
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.dx<0?-1:1);
  if(!a.big)g.scale(1,.86+.14*z);
  for(var j=-1;j<=1;j+=2){
    for(var i=0;i<(small?2:3);i++){
      var x=dist+(i-1)*18*z,y=j*(5+z*(14+9*(i%2)))*off;
      var r=j*(.15+q*pi*(i===1?4:2));
      if(!small)stroke(g,x,y,x-30,y*.52,-j*(6+i*5),6,i===1?sea:wine,i===1?sky:pink);
      knife(g,x,y,r,(a.big?.75:.93)*(.65+.35*z)*(a.big?off:1),i===1);
    }
  }
  g.restore();
  if(!a.big){
    place(g,a.x+a.dx*dist,a.y+a.dy*dist-3,q*3*pi,.82+.28*z);
    for(j=0;j<4;j++){
      g.rotate(pi*.5);
      poly(g,ink,[2,0,6,-15,12,-14,10,-5]);poly(g,j%2?gold:red,[4,-2,7,-13,11,-13,9,-6]);
    }
    star(g,0,0,1.05,gold);g.restore();return;
  }
  // 세 번 튀고 타격마다 더 납작해지는 공. 처음 맞은 적이 옆으로 움직이면 그쪽으로 내려앉는다.
  var p=still?center(a,v,[]):center(a,v,a.targets),run=ramp(q*1.31);
  var h=(q<.55?sin(pi*q/.55)*21:q<.84?sin(pi*(q-.55)/.29)*12:sin(pi*(q-.84)/.16)*5);
  var compression=Math.max(0,1-h/4),size=(small?.75:.93)*(.66+.34*out(q*2.3));
  var px=a.x+(p.x-a.x)*run,py=a.y+(p.y-a.y)*run;
  place(g,px,py-7-h,0,size);g.scale(1+.14*compression,1-.16*compression);
  g.rotate((a.dx<0?-1:1)*(q*2*pi-.5));shell(g,q,still,small);g.restore();
}
// 폭발의 바깥은 여러 조각으로 갈라지고 가운데부터 비워 적과 피해 숫자가 다시 보인다.
function bloom(g,a,d,small){
  var p=a.center;if(d>.84)return;
  var q=d/.84,r=out(q*3.1),fade=1-ramp((q-.39)/.61);
  place(g,p.x,p.y-4,0,(a.big?1:.74)*(.4+.6*r));g.globalAlpha*=fade;
  var n=small?6:9;
  for(var j=0;j<n;j++){
    var z=j*2*pi/n+.12+.31*q,x=cos(z),y=sin(z),v=21+13*q+j%3*3;
    place(g,x*v,y*v*.82,z,(1-.58*q)*(1+j%2*.29));
    poly(g,ink,[-16,-8,-6,-14,8,-12,13,-7,26,-6,17,0,19,9,9,9,5,14,-11,12]);
    poly(g,wine,[-14,-7,-6,-12,7,-10,12,-5,22,-5,15,0,16,7,8,7,3,12,-9,10]);
    poly(g,red,[-12,-6,-5,-11,6,-9,10,-4,17,-4,12,0,14,6,6,6,1,11,-9,9]);
    poly(g,orange,[-11,-5,-4,-9,7,-3,4,4,-1,9,-11,4]);g.restore();
  }
  if(q<.58){
    place(g,0,0,-.28*q,1-ramp((q-.18)/.4));
    for(var i=0;i<3;i++){
      g.beginPath();
      for(j=0;j<24;j++){
        z=j*pi/12;v=(j%2?22:38+j%5)*(1-i*.27);g.lineTo(v*cos(z),v*.88*sin(z));
      }
      g.closePath();g.fillStyle=i===0?gold:i===1?lemon:white;g.fill();
    }
    g.restore();
  }
  g.restore();
}
function confetti(g,a,q,n){
  var p=a.center;
  if(q>=1)return;
  g.save();g.globalAlpha*=1-ramp((q-.65)/.35);
  for(var i=0;i<n;i++){
    var z=i*2.4+1,k=out(q*1.26),r=19+((i*31)%57);
    var x=p.x+r*k*cos(z),y=p.y+r*k*sin(z)*.56-4*q*(1-q)*(20+i%4*6)+q*24;
    if(i%6===0)star(g,x,y,.42,gold);
    else{
      place(g,x,y,z+9*q,.83+.24*cos(q*15+i));box(g,ink,-3,-1.6,6,3.2);
      box(g,paper[i%6],-2.5,-1.1,5,2.2);g.restore();
    }
  }
  g.restore();
}
X.kind('festivalPaper',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var small=M.compactCast(v);
  if(!a.end){
    // 시한 폭발은 장전된 자리만 표시한다. 이미 쓰러지거나 가려진 사람의 위치가 새지 않게 한다.
    if(!a.big)return;
    for(var i=0;i<a.targets.length;i++){
      var w=v.vu[a.targets[i]];if(!w||w.u.veil||w.u.dead||w.gone)continue;
      var x=w.x*16+8,y=w.y*16+13;
      place(g,x,y,0,.88+.11*sin((v.gclk-a.at)*15+i));
      poly(g,ink,[-10,-1,-3,-5,4,-5,10,-1,6,3,-6,3]);
      poly(g,a.taps.length>1?gold:red,[-8,-1,-3,-4,4,-4,8,-1,5,2,-5,2]);
      box(g,white,-5,0,3,1);box(g,lemon,3,0,3,1);g.restore();
    }
    return;
  }
  var d=v.gclk-a.end.at;if(!a.end.hits.length)return;
  bloom(g,a,d,small);confetti(g,a,d/1.31,small?11:28);
  if(d>.35)return;
  for(i=0;i<a.push.length;i++){
    var h=a.push[i],u=v.vu[h.id];if(!u||u.u.veil||u.gone)continue;
    stroke(g,h.x,h.y,h.x+h.dx,h.y+h.dy,5,9*(1-d/.35),red,gold);
  }
}});
X.kind('festivalWheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,b=a.taps[a.taps.length-1];
  if(!a.end)flight(g,a,v,v.gclk-a.at,small,still);
  if(!b||still)return;
  var t=v.gclk-b.at,q=sat(t/(a.end?.33:a.taps.length===1?.24:.105));
  if(q<1)for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+7,(i%2?1:-1)*(.53+q),(a.end?1.14:.88)*(1-q*q));
    star(g,0,0,1,a.taps.length%2?sky:gold);g.restore();
  }
  if(!a.end||t>1)return;
  // 유인에 성공한 때만 실제로 물러난 쪽으로 날을 거둔다.
  var u=M.visibleCaster(v,a),r=ramp((t-.12)/.82),s=a.ride?1:-1;
  var x=a.center.x+(u.x*16+8-a.center.x)*r,y=a.center.y+(u.y*16+6-a.center.y)*r;
  for(var j=-1;j<=1;j+=2){
    var h=sin(pi*r)*j;
    knife(g,x+a.dy*36*h,y-a.dx*36*h-8*r,a.angle+s*j*(r*3*pi+.58),(.48+sin(pi*r)*.39)*(1-r*r),j>0);
  }
}});
M.solo.buggy={floor:1,delay:.14,span:1.05,
  scene:function(g,p){
    var a=p.festival;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y,a.angle,1);
    for(var j=-1;j<=1;j+=2)
      stroke(g,0,j*3,a.len*out(p.t/.15),0,j*(14+22*sin(pi*sat(p.t/a.span))),4,j>0?wine:sea,j>0?gold:sky);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.festival;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||v.calmN)return;
    // 끝에서 갈라진 폭죽 두 발에 얇은 종이 꼬리가 남는다.
    for(var s=-1;s<=1;s+=2){
      var x=a.center.x+s*(8+48*out(t)),y=a.center.y-156*t*(1-t)+11*t;
      var k=sin(pi*t),rampUp=s>0?red:blue;
      stroke(g,x,y,x-s*(22-12*t),y+25-54*t,s*14,7*k,rampUp,white);
      star(g,x,y,.77*k,s>0?gold:sky);
    }
  }
};
})(DS);
