// 가위, 보, 바위. 각성하면 첫 두 박자 사이에도 반대쪽에서 한 번씩 친다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var ink='#15132e',blue='#26557f',ice='#6ee8ff',pine='#075141',jade='#0bc689',mint='#a7ffb9';
var rust='#923022',red='#fb5126',gold='#ffb422',sun='#fffa9c',white='#fffff4',pi=Math.PI;
// 한꺼번에 온 연타도 각각 맞은 자리에서 끊는다. 밀기 사건이 있어도 벽에 막혔으면 길을 그리지 않는다.
function read(c,events,i){
  var a=c.fold,tap=a.taps[a.taps.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      a.target=tap.id=e.id;
      tap.x=w.x*16+8;tap.y=w.y*16+8;
      tap.angle=Math.atan2(tap.y-(c.v.y*16+8),tap.x-(c.v.x*16+8));
    }
    if(!tap.last||tap.id!==e.id)continue;
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)tap.loss=-e.v;
    if(e.t==='knock'&&(e.x!==w.tx||e.y!==w.ty))tap.end=[e.x*16+8,e.y*16+8];
  }
  if(!tap.id)return;
  if(tap.last){
    a.rock=tap;
    c.boom('quakeHit').shake(a.big?.32:.19).stop(a.big?.07:.045)
      .light((tap.x-8)/16,(tap.y-8)/16,34,gold,.61,.37);
  }else c.sfx(tap.i?'swoosh':'slash');
}
function strike(c,i,last){
  c.fold.taps.push({at:c.V.gclk,i:i,last:last,loss:0});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('wusong',big),{guest:'wusong',tier:big?5:4,own:1,
    motion:big?'양쪽에서 네 번 치고 금빛 바위로 밀기':'가위와 종이 뒤에 바위 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.15:.82).castPose(big?gold:mint).sfx('charge');
      var b=c.S.beats,t=c.S.tempo,plan=[];
      for(var i=0;i<b.length;i++)for(var j=0;j<(t.pieces?t.pieces[i]:1);j++){
        var part=t.pieces&&D.ultPart({tempo:t,at:b,bi:i,sub:j});
        plan.push({i:i,at:part?part.at:b[i],side:big&&!j?-1:1});
      }
      var a=M.bindCast(c,'fold',read,{big:big,plan:plan,taps:[],x:c.cx*16+8,y:c.cy*16+8});
      c.who(false,function(x,y,n,w){a.target=w.id;},1);
      c.fx('foldStrike',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.e.dur+.94});
      c.fx('foldFault',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.e.dur+1});
    },
    beat:strike,pulse:function(c,e){strike(c,e.i,false);},cancel:M.cancelCast
  });
});
// 날과 손잡이가 한 축에서 함께 닫힌다.
function shears(g,u,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.52-.55*u),1);g.scale(1,s);
    poly(g,ink,[-12,-7,3,-4,29,0,2,3,-12,-2]);
    poly(g,blue,[-11,-6,3,-3,26,0,2,1,-11,-3]);
    poly(g,ice,[2,-3,26,0,3,0]);poly(g,white,[3,0,26,0,3,1.7]);
    B.ring(g,-13,-6,5.4,4.8,ink,1);B.ring(g,-13,-6,5.4,2.8,red,1);
    if(!small)stroke(g,-18,-7,-10,-10,-3,1.6,gold,sun);
    g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);oval(g,-.8,-.9,1.4,1.4,white);
}
// 종이를 접어 모은 꼭짓점이 먼저 닿고, 접힌 양날이 뒤늦게 펴진다.
function paper(g,u,small){
  var h=6+10*u;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    poly(g,ink,[4,0,-31,-h,-23,-3,-26,0]);
    poly(g,white,[1,0,-28,-h+2,-20,-3]);
    poly(g,mint,[0,0,-21,-3,-24,0]);
    poly(g,jade,[-25,-h+2,-20,-3,-13,-2]);
    if(!small)poly(g,pine,[-21,-3,-17,-6,-9,-4]);
    g.restore();
  }
  poly(g,gold,[-24,0,-17,-2,1,0,-17,2]);
}
function flight(g,plan,x,y,angle,u,t,big,small){
  var s=plan.side,blade=!plan.i,pass=out(t/.18);
  place(g,x,y-4,angle+(big?s*(blade?.72:-.52):blade?-.25:.15),big?.87:1);
  var z=blade?-12:-1,d=23*(1-u);
  g.translate(z-d+pass*(blade?9:32),s*d*.4);
  if(t>=0)g.globalAlpha*=1-ramp(t/(big?.125:.18));
  if(blade)shears(g,u,small);
  else {
    for(var j=-1;j<=1;j+=2)stroke(g,-48,j*2,-21,j*7,j*7,3,jade,mint);
    paper(g,u,small);
  }
  g.restore();
}
// 열을 머금은 돌 조각 여섯 개가 갈라지며 안쪽에 있던 결정이 드러난다.
function boulder(g,big,split,small){
  var hot=big?gold:jade,shine=big?sun:mint,shade=big?rust:pine;
  for(var i=0;i<6;i++){
    var s=i%2?1:-1;
    place(g,0,0,i*pi/3,1);g.translate(0,-split*(s>0?21:31));g.rotate(split*s*1.35);
    poly(g,ink,[-9,-13,-4,-17,6,-16,9,-13,0,1]);
    poly(g,shade,[-8,-12,-4,-16,5,-15,8,-12,0,-1]);
    poly(g,hot,[-8,-12,-4,-16,5,-15,4,-11,0,-5]);
    poly(g,shine,[-8,-12,-4,-16,5,-15,-2,-13]);
    if(!small)poly(g,white,[0,-2,1,-8,5,-12,2,-8]);
    g.restore();
  }
  if(split<.82){
    place(g,0,0,.45,1-split);
    poly(g,ink,[0,-10,6,-1,0,10,-6,1]);
    poly(g,shine,[0,-8,5,-1,0,8,-4,1]);
    poly(g,hot,[0,-8,5,-1,0,8]);poly(g,white,[0,-8,0,1,-4,1]);g.restore();
  }
}
function stone(g,v,a,x,y,angle,u,t){
  var big=a.big,small=M.compact(v),h=a.rock;
  var q=out((t-.08)/.42),d=1-ramp((u-.4)/.6),spin=v.calmN?0:.85*d+q*.38;
  var scale=(big?1.23:.99)*(.52+.48*out(u*2))*(1-q*.52);
  if(t>=0){
    g.globalAlpha*=1-ramp((v.gclk-h.at-.26)/.46);
    if(h.end){
      // 실제로 미끄러지는 동안에는 적과 같은 거리를 간다. 갈라진 뒤에는 도착점에 남는다.
      var w=v.vu[h.id],live=w&&!w.gone&&!w.u.veil&&!w.u.dead&&t<.26;
      x=live?w.x*16+8:h.end[0];y=live?w.y*16+8:h.end[1];
    }
  }
  var r=big?angle:pi/2;
  place(g,x,y-4,r,1);
  g.translate((big?-38:-36)*d-(big?8:4),0);
  if(!small&&q<.5){
    for(var s=-1;s<=1;s+=2){
      stroke(g,-33,9*s,4,13*s,13*s,5,big?red:pine,big?gold:mint);
      stroke(g,-27,6*s,2,9*s,8*s,2,big?gold:jade,white);
    }
  }
  place(g,0,0,spin,scale);
  boulder(g,big,q,small);g.restore();
  if(t>=0&&t<.23)B.spark(g,6,0,10+q*17,sun,1-t/.23);
  g.restore();
}
X.kind('foldStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,plan=a.plan[n],small=M.compact(v),i,h,t;
  // 뒷박자가 와도 앞서 잘린 선은 잠깐 남긴다.
  for(i=Math.max(0,n-2);i<n;i++){
    h=a.taps[i];if(!h.id||h.last)continue;
    t=v.gclk-h.at;if(t>=.2)continue;
    if(!v.calmN&&i===n-1)flight(g,a.plan[i],h.x,h.y,h.angle,1,t,a.big,small);
    place(g,h.x,h.y-4,h.angle+(a.big?a.plan[i].side*(h.i?-.52:.72):h.i?.15:-.25),1);
    g.globalAlpha*=1-ramp(t/.2);
    stroke(g,-12,0,31,0,0,5,h.i?jade:ice,white);
    B.spark(g,0,0,8,white,1);g.restore();
  }
  g.save();
  if(plan){
    var w=v.vu[a.target],o=v.vu[a.id];
    if(o&&(!w||!w.gone&&!w.u.veil)){
      var x=w?w.x*16+8:a.x,y=w?w.y*16+8:a.y,r=Math.atan2(y-o.y*16-8,x-o.x*16-8);
      var prev=n?a.plan[n-1].at:0,u=v.calmN?.53:sat((v.gclk-a.at-prev)/(plan.at-prev));
      g.globalAlpha*=ramp(u*3);
      if(plan.i<2)flight(g,plan,x,y,r,u,-1,a.big,small);
      else stone(g,v,a,x,y,r,u,-1);
    }
  }else if(a.rock){
    h=a.rock;stone(g,v,a,h.x,h.y,h.angle,1,v.calmN?.22:v.gclk-h.at);
  }
  g.restore();
  h=a.rock;
  if(h&&h.loss){
    var w=v.vu[h.id],k=v.calmN?.8:out((v.gclk-h.at)/.33);
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+17+4*k,0,1);
      g.globalAlpha*=1-ramp((v.gclk-h.at-.43)/.47);
      var d=4+h.loss*.14;
      poly(g,ink,[-d,-4,0,-1,d,-4,0,6]);poly(g,red,[-d+1,-3,0,0,d-1,-3,0,4]);
      poly(g,sun,[-d+2,-2,0,0,d-2,-2,0,1]);g.restore();
    }
  }
}});
X.kind('foldFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,h=a.rock;if(a.cut||!h)return;
  var t=v.gclk-h.at,k=v.calmN?.8:out(t/.33),col=a.big?gold:jade;
  var x=h.end?h.end[0]:h.x,y=h.end?h.end[1]:h.y;
  g.save();g.globalAlpha*=1-ramp((t-.43)/.47);
  if(h.end)for(var s=-1;s<=1;s+=2)
    stroke(g,h.x,h.y+5,x,y+5,s*16,5,ink,col);
  place(g,x,y+5,0,.2+.8*k);g.scale(1,.61);
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    poly(g,ink,[0,0,10,-5,16,-3,29,-7,18,1,11,0,7,4]);
    poly(g,col,[0,0,11,-4,16,-2,27,-6,17,-1,11,-2]);
  }
  g.restore();
  g.restore();
}});
M.solo.wusong={floor:1,delay:.04,span:.76,
  scene:function(g,p){
    var a=p.fold;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y-3,p.a,1);
    for(var s=-1;s<=1;s+=2){
      var y=s*(12+7*p.pulse);
      stroke(g,-17,0,p.len+7,y/2,y*2,3,p.aw?red:pine,p.aw?gold:mint);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.fold,h=a&&a.rock;if(!h||a.cut)return;
    var x=h.end?h.end[0]:h.x,y=h.end?h.end[1]:h.y;
    place(g,x,y+4,0,1);g.scale(1,.65);
    for(var i=0;i<6;i++){
      g.rotate(pi/3);
      var u=out(t*1.6-.09*(i%3)),d=13+28*u;
      place(g,d,0,.6*(1-u),1);
      poly(g,rust,[-10,0,1,-6,7,0,0,5]);poly(g,gold,[-9,0,1,-5,6,0]);
      poly(g,sun,[1,-5,6,0,2,0]);g.restore();
      if(i%2)stroke(g,d,-22,d,22,-13,5*(1-t),red,sun);
    }
    g.restore();
  }
};
})(DS);
