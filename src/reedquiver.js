// 갈대 화살통이 한 칸씩 비고 시위를 놓을 때의 손에서 화살이 갈라진다.
// 겨눈 칸은 고정이다. 옮겨 가는 발에는 실제로 감긴 끈과 박힌 깃만 따라간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#1e1829',pine='#163b3b',fern='#228c5b',lime='#a4ec52',mint='#e4ffb8',
    bark='#62293a',wood='#b76030',reed='#ffbe53',cream='#fff2b2',snow='#ffffee',
    red='#c1283f',coral='#ff6332',fire='#ff9b27';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,k,c){
  poly(g,c,[x-k,y,x-k*.19,y-k*.2,x,y-k*1.6,x+k*.22,y-k*.2,x+k,y,x+k*.21,y+.19*k,x,y+k*1.6,x-k*.2,y+k*.2]);
}
// 깃의 패인 두 군데는 작은 그림에서도 남긴다.
function vane(g,b,small){
  poly(g,ink,[-1,0,-5,-6,2,-6,4,-4,6,-4,11,0,6,4,3,4,1,6,-5,6]);
  poly(g,b?red:fern,[0,0,-3,-5,2,-5,4,-3,6,-3,10,0,6,3,3,3,1,5,-3,5]);
  poly(g,b?fire:lime,[0,0,-3,-5,1,-5,4,-3,6,-3,10,0,4,1]);
  if(!small)poly(g,b?cream:mint,[-2,-5,1,-5,6,0,4,0,1,4,-2,4,1,0]);
  box(g,-2,-1,13,2,ink);box(g,-2,-1,14,1,cream);
}
function shot(g,b,small){
  box(g,-25,-1.6,23,3.2,ink);box(g,-25,-.78,23,1.5,reed);
  place(g,-22,0,0,.8);vane(g,b,small);g.restore();
  poly(g,ink,[-10,-5,-4,-4,0,0,-4,4,-10,5,-8,0]);
  poly(g,b?fire:lime,[-9,-4,-4,-3,-1,0,-4,3,-9,4,-6,0]);
  poly(g,snow,[-9,-4,-4,-3,-1,0,-6,0]);
}
// 방향이 다른 두 발에 끈을 감아 각자 디딜 때만 팽팽해진다.
function bind(g,a,w,v,front,name,pose,step){
  var walk=!v.calmN&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var kick=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var k=v.calmN?1:out((v.gclk-a.end.at)/.18),r=3.6+kick*1.45;
  g.scale(k,k);g.translate(kick-hit,-1.1-hit);
  stroke(g,-r,-walk,r,walk,3-hit,3.7,ink,lime);
  for(var s=-1;s<=1;s+=2){
    place(g,s*r,s*walk,s*.25+hit*.38,.92);
    box(g,-2,-1.5,4,3,ink);box(g,-1.4,-1,2.8,1.65,reed);
    g.scale(s,1);
    poly(g,pine,[1,0,2,-3,6,-5,5,-1,4,1]);
    poly(g,lime,[1,0,2,-2,6,-5,4,-1]);g.restore();
  }
}
// 표식은 어깨에 남긴 화살깃이다. 둔화만 풀려도 깃은 그대로 흔들린다.
function tag(g,a,w,v,front,name,pose,step){
  var walk=!v.calmN&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var kick=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var t=v.gclk-a.end.at,k=v.calmN?1:out(t/.21);
  var shake=v.calmN?0:sin(t*41)*.42*(1-ramp(t/.44));
  place(g,-2.5+kick,-6.5+walk*.5,.59-.4*kick+.19*walk+hit*.7+shake,k);
  box(g,-9,-1,9,2,ink);box(g,-9,-.7,9,.9,reed);
  place(g,-8,0,0,.57);vane(g,true,true);g.restore();
  poly(g,ink,[-3,0,0,-3,3,0,0,3]);poly(g,fire,[-2,0,0,-2,2,0,0,2]);
  box(g,-.7,-1,1.5,1.5,snow);g.restore();
}
function read(c,ev,i){
  var a=c.quiver,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  var sx=0,sy=0;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&(!h.series||h.series===c.qid)){
      sx+=w.x;sy+=w.y;
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    }
    if(!e.last||h.t!=='status')continue;
    if(h.s==='slow'&&M.activeStatus(c,w,ev,i,0))M.clasp(c,w,'st','slow',bind);
    if(a.big&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',tag);a.marks.push(h.id);
    }
  }
  var n=b.hits.length;
  if(!n)return;
  if(!e.last){if(e.t==='beat')c.shake(.14);return;}
  c.boom(a.big?'slam':'slash').shake(a.big?.42:.26).stop(a.big?.09:.052)
    .light(sx/n,sy/n,a.big?44:36,a.big?reed:lime,.72,.39);
  if(!c.calm){
    c.flash(a.big?cream:mint,a.big?.08:.05);
    if(a.big)c.wash(reed,.075,.7);
  }
}
// 첫 각성 화살은 거의 즉시 닿는다. 다음 묶음을 꺼내기 시작하는 때만 미리 잡고 명중은 사건에 맡긴다.
function launch(c,a,j){
  var at=a.plan[j],prev=a.plan[j-1]||0,start=at<.04?0:at-Math.min(.24,(at-prev)*.64);
  var z={start:start,at:at};a.shots.push(z);
  c.at(start,function(){
    var w=M.visibleCaster(c.V,a);
    if(!w||a.taps.length>j)return;
    z.x=w.x*16+8+a.s*7;z.y=w.y*16+4;
    c.sfx('arrow');
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sasha',big),{guest:'sasha',own:1,tier:big?5:4,
    motion:big?'붉은 깃을 쏴 발을 묶고 어깨에 표식 달기':'갈대 화살을 점점 빨리 쏴 발 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?reed:lime).dim(c.e.dur+.46).sfx('wind');
      var mark=c.S.eff.find(function(h){return h.s==='mark';});
      var a=M.bindCast(c,'quiver',read,{big:big,source:c.v,s:c.dx<-.01||Math.abs(c.dx)<.01&&c.u.face<0?-1:1,
        tiles:c.tiles,plan:M.beatTimes(c.S),power:mark&&mark.p,shots:[],taps:[],marks:[]});
      M.windup(c,'back',c.S.beats[0],big?4:2);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        for(var i=0;i<a.plan.length;i++)launch(c,a,i);
        c.fx('reedRack',{a:a,dur:c.e.dur+.62});
        c.fx('reedFlight',{a:a,dur:c.e.dur+.88});
      }
    },cancel:M.cancelCast
  });
});
// 화살통의 구리 뚜껑이 축을 따라 열리고 다음 묶음이 안에서 올라온다.
function rack(g,b,j,pull,small){
  for(var i=3;i>=j;i--){
    var k=i===j?pull:0;
    place(g,-5+3*i,-8-k*10,(i-1.5)*.26+k*.72,.91);
    box(g,-1.7,-23,3.4,28,ink);box(g,-.8,-23,1.6,28,reed);
    place(g,0,-26,pi*.5,1);vane(g,b,small);g.restore();g.restore();
  }
  poly(g,ink,[-11,-15,11,-15,9,9,5,14,-5,14,-9,9]);
  poly(g,b?bark:pine,[-9,-13,9,-13,7,9,4,12,-4,12,-7,8]);
  poly(g,b?wood:fern,[-7,-13,3,-13,1,10,-4,10]);
  for(i=0;i<2;i++){
    var y=i?6:-14;
    box(g,-9,y,18,4,ink);box(g,-9,y,18,3,wood);box(g,-8,y,14,1.5,reed);
  }
  if(!small){
    for(i=0;i<3;i++)poly(g,ink,[-6,-9+i*4,0,-6+i*4,6,-9+i*4,0,-4+i*4]);
    box(g,-5,-12,2,2,cream);box(g,-5,6,2,2,cream);
  }
  place(g,-9,-13,-1.79-.55*pull,1);
  box(g,-2,-3,20,6,ink);box(g,0,-2,17,4,wood);box(g,1,-2,16,1.5,reed);
  g.restore();
  poly(g,ink,[-14,-13,-9,-18,-4,-13,-9,-8]);
  poly(g,b?coral:lime,[-12,-13,-9,-16,-6,-13,-9,-10]);box(g,-10,-15,2,2,cream);
}
// 활 양끝을 묶은 매듭이 시위와 함께 뒤로 젖혀진다.
function bow(g,b,pull,twang,small,loaded){
  var x=-9-9*pull,y=35-4*pull,n=x-14*pull+twang;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    g.beginPath();g.moveTo(n,0);g.lineTo(x,y);
    g.lineWidth=2.7;g.strokeStyle=ink;g.stroke();g.lineWidth=1.3;g.strokeStyle=cream;g.stroke();
    poly(g,ink,[-3,0,6,4,9,17,6,23,x+3,y,x+5,y+7,x-4,y+4,x-4,y-3,-2,18]);
    poly(g,wood,[-2,1,4,5,7,17,4,22,x+1,y,x+2,y+5,x-2,y+2,x-2,y-2,0,18]);
    poly(g,reed,[3,5,7,17,3,23,x,y,2,17]);poly(g,cream,[6,12,7,17,3,23,x,y,4,17]);
    poly(g,ink,[1,6,15,9,14,17,5,25,1,21,6,15]);
    poly(g,b?red:fern,[4,8,14,10,12,17,4,24,3,21,8,15]);
    poly(g,b?fire:lime,[4,8,14,10,11,16,4,23,10,14]);
    poly(g,snow,[5,9,14,10,11,13]);
    box(g,x-3,y-2,6,4,ink);box(g,x-2,y-1,4,2,reed);
    if(!small){
      place(g,x,y+3,.75-pull*.43,.66);vane(g,b,true);g.restore();
      if(pull>.7)star(g,x,y,pull*3,cream);
    }
    g.restore();
  }
  box(g,-3,-6,8,12,ink);box(g,-2,-5,6,10,b?red:pine);box(g,-1,-5,2,10,reed);
  if(loaded){
    place(g,n+31,0,0,1.3);shot(g,b,small);g.restore();
  }
}
// 활보다 뒤에 선 전나무는 같은 칸의 병사와 화살깃을 가리지 않는다.
function grove(g,t,b,small){
  var n=small?5:7,r=small?15:12;
  for(var i=0;i<n;i++){
    var x=(i-(n-1)*.5)*(small?31:23),up=out((t-i%3*.035)/.29);
    if(!up)continue;
    var h=(i%2?27:37)+(i*11)%7;
    place(g,x,-12-i%3*3,0,1);g.scale(1,up);
    box(g,-2,-14,4,15,bark);
    for(var j=0;j<3;j++){
      var w=r-j*2,y=-6-j*h*.26;
      poly(g,ink,[-w-1,y,-3,y-12,0,y-19,w+1,y,w-5,y-1,0,y+2,-5,y-1]);
      poly(g,pine,[-w,y-1,0,y-17,w,y-1,w-5,y-3,0,y,-5,y-3]);
      poly(g,b?'#467b42':fern,[-w,y-1,0,y-17,-2,y-6,3,y-5,-3,y-5]);
      if(!small)poly(g,b?reed:lime,[-w,y-1,0,y-17,-4,y-7]);
    }
    g.restore();
  }
}
// 화살통 뚜껑이 닫히며 뒤에 감춰 두었던 간식이 통통 튀어 오른다.
function snack(g,a,t,small){
  var w=a.source,k=ramp((t-.09)/.34);if(!w||!k)return;
  var pop=sin(k*pi),split=ramp((t-.4)/.32);
  place(g,w.x*16+8-a.s*37,w.y*16+11-16*pop,0,(.79+.19*pop)*out(k*2));
  for(var s=-1;s<=1;s+=2){
    place(g,s*split*11,0,s*(split*.26+pop*.6),1);g.scale(s,1);
    poly(g,ink,[-2,0,-2,-27,6,-27,13,-24,18,-18,19,-10,16,-5,10,-1,5,1]);
    poly(g,wood,[0,-1,0,-25,6,-25,12,-22,16,-17,17,-10,14,-6,9,-3]);
    poly(g,reed,[1,-23,6,-25,12,-22,16,-17,15,-13,10,-19]);
    box(g,9,-15,3,2,bark);box(g,11,-10,2,2,bark);box(g,7,-9,2,2,bark);
    if(split){
      P.oval(g,0,-13,1+6*split,14,ink);P.oval(g,0,-13,6*split,12,cream);
      P.oval(g,-1,-17,2.5*split,6,snow);
    }
    g.restore();
  }
  if(!small&&split)for(var j=-1;j<=1;j++){
    var x=j*9,y=-24-split*(j?14:24),bend=sin(t*17+j)*11;
    stroke(g,x,-20,x+3,y,bend,4*split,cream,snow);
  }
  g.restore();
}
X.kind('reedRack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.big,still=v.calmN,small=M.compact(v),d=a.end?v.gclk-a.end.at:0;
  if(d>.56)return;
  var j=a.taps.length,z=a.shots[j],prev=a.plan[j-1]||0,now=v.gclk-a.at;
  var q=z?sat((now-prev)/(z.at-prev)):1;
  var release=z?(z.start-prev)/(z.at-prev):0;
  var pull=still?.67:!z?0:q<release?ramp(q/release):1-out((q-release)/.23);
  var twang=still?0:sin(q*19)*3*ramp((q-release)/.11)*(1-q);
  place(g,w.x*16+8,w.y*16+6,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.11)/.44);
  g.save();g.globalAlpha*=.74;grove(g,still?1:now,b,small);g.restore();
  place(g,-30+pull*3,3,-.38+pull*.25+(still?0:ramp(d/.44)),b?.98:.82);
  rack(g,b,j,pull,small);g.restore();
  place(g,12-pull*5,-3,still?-.29:-.33+q*.43+(j%2?-.19:.07),b?1.03:.84);
  bow(g,b,pull,twang,small,z&&(still||q<release));g.restore();g.restore();
}});
// 한 묶음은 같은 손에서 나오지만 활촉은 각자의 칸까지 서로 다른 높이의 포물선을 그린다.
function fly(g,a,z,t,small){
  var q=sat((t-z.start)/(z.at-z.start));if(q>=1||z.x==null)return;
  for(var i=0;i<a.tiles.length;i++){
    var tile=a.tiles[i],dx=tile[0]*16+8-z.x,dy=tile[1]*16+7-z.y;
    var h=(a.big?31:18)+6*(i%3),s=(i-2)*6,lift=4*q*(1-q);
    var x=z.x+dx*q+s*lift,y=z.y+dy*q-h*lift;
    var r=Math.atan2(dy-4*h*(1-2*q),dx+4*s*(1-2*q));
    if(!small)stroke(g,z.x,z.y,x,y,(i-2)*6,2.5,a.big?coral:fern,a.big?cream:lime);
    place(g,x,y,r,a.big?.71:.6);shot(g,a.big,true);g.restore();
  }
}
X.kind('reedFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN)return;
  var n=a.taps.length,small=M.compact(v),b=a.big,z=a.shots[n];
  if(z)fly(g,a,z,v.gclk-a.at,small);
  if(!n)return;
  var tap=a.taps[n-1],d=v.gclk-tap.at,last=!!a.end;
  var q=sat(d/(last?.48:.2));if(q>=1)return;
  g.save();g.globalAlpha*=1-ramp((q-.39)/.61);
  for(var i=0;i<tap.hits.length;i++){
    var hit=tap.hits[i],t=v.vu[hit.id];if(!t||t.gone||t.u.veil)continue;
    var x=hit.x,y=hit.y,s=i%2?-1:1,r=1.57+s*(.55+i*.09)+sin(d*63)*.17*(1-q);
    place(g,x,y,r,(last?.72:.52)*(1-q*.67));shot(g,b,small);g.restore();
    if(small)continue;
    var k=out(q*1.6);
    star(g,x,y,(last?7:4)*(1-q),snow);
    if(last){
      var dx=s*(7+14*k),dy=5*k-18*sin(pi*q);
      stroke(g,x,y,x+dx,y+dy,-s*7,3*(1-q),b?fire:fern,cream);
      place(g,x+dx,y+dy,s*(1+5*q),.81*(1-.51*q));vane(g,b,true);g.restore();
    }
  }
  g.restore();
}});
// 표식이 살아 있는 사람에게만 깃 두 갈래가 접혀 들어간다.
M.solo.sasha={floor:0,delay:.035,span:.84,
  scene:function(g,p){
    var a=p.quiver,w=a&&a.source;if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    for(var i=0;i<a.tiles.length;i++){
      var t=a.tiles[i],x=t[0]*16+8,y=t[1]*16+13;
      stroke(g,x-7,y,x+7,y,3,2+p.h,a.big?coral:fern,cream);
    }
  },
  draw:function(g,p,t,v){
    var a=p.quiver,marked=false;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],tag=w&&M.worn(v,w,'seam');if(!tag||tag.a!==a)continue;
      marked=true;
      var x=w.x*16+8,y=w.y*16+9,k=sin(t*pi);
      for(var s=-1;s<=1;s+=2){
        var dx=s*(6+7*k),dy=4-t*18;
        stroke(g,x+s*3,y+3,x+dx,y+dy,s*7,3*k,red,reed);
        place(g,x+dx,y+dy,-1.57+s*(t-.5),.48*k);vane(g,true,true);g.restore();
      }
    }
    if(marked)snack(g,a,t,M.compactCast(v));
  }
};
})(DS);
