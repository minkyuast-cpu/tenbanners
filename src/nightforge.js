// 엇갈린 칼자국에서 뽑은 날을 소환된 병사에게 하나씩 건넨다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place;
var out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#100d23',steel='#44346e',dusk='#7053a4',gem='#ad84fa',ice='#99f5ed',white='#f9eefc';
function edge(g,big){
  poly(g,ink,[-3,-1,1,-1,3,-2,9,-2,13,-3,10,0,4,2,2,1,-3,1]);
  poly(g,dusk,[2,-1,11,-2,6,0,3,1]);
  poly(g,big?ice:gem,[3,0,13,-3,10,-.5,4,1]);
  poly(g,white,[4,.5,12,-2,9,0]);
  g.fillStyle=steel;g.fillRect(.5,-2,1.5,5);g.fillStyle=gem;g.fillRect(.5,-1,1,2);
  if(big){
    poly(g,ink,[0,2,3,2,9,1,6,3,2,3,0,4]);
    poly(g,ice,[2,2,9,1,5,2.6,2,3]);
  }
}
function mantle(g,a,w,v,front,spn,pose,step){
  var b=a.big,walk=step&&!v.calmN,l=w.lunge,hit=pose==='hit';
  var k=l&&!v.calmN?P.ramp(l.t/.6):0,rush=l?sin(pi*k):0;
  if(!front){
    var tip=walk?(step===1?-13:-16):hit?-6:-9,tail=walk?-4:-1;
    P.oval(g,-1,0,walk?8:6,1.45,ink);
    poly(g,ink,[-2,-10,-6,-8,tip,tail,-5,-2,0,-1,0,-9]);
    poly(g,steel,[-3,-9,-6,-7,tip,tail,-5,-4]);
    if(b){
      var end=walk?-7:hit?-2:-4;
      stroke(g,-2,-9,tip-2,end,walk?-3:1,2.7,steel,ice);
      stroke(g,-3,-9,tip,end+1,2,1.1,dusk,gem);
    }
    return;
  }
  // 어깨 위 깃은 피격 때 앞으로 접힌다. 발을 내디딜 때는 칼등을 뒤로 젖힌다.
  place(g,hit?-1:-3,hit?-6:-8,hit?.45:walk?-.24:0,1);
  poly(g,ink,[-4,-2,-1,-2,2,-1,2,2,0,4,-3,3,-3,1]);
  poly(g,steel,[-3,-1,0,-1,1,2,-2,2]);
  g.fillStyle=b?ice:gem;g.fillRect(-3,-1,3,1);g.fillRect(-2,1,2,.8);g.restore();
  var h=M.wrist(a,spn,pose),x=h.x+.6,y=h.y-1,turn=l&&!v.calmN?-1.8+k*2.5:hit?-1.9:walk?-1.36:-.91;
  if(l&&!v.calmN){
    // 칼은 상대가 있는 쪽을 지나간다. 위아래로 겨눠도 손잡이는 같은 손에 남는다.
    turn+=Math.atan2(l.dy,Math.abs(l.dx));
    if(rush>.05){
      place(g,x,y,turn,1);g.globalAlpha*=rush;
      stroke(g,2,-12,b?15:12,0,-10,3,steel,b?ice:gem);
      if(b)stroke(g,0,-11,11,2,-9,1.4,dusk,white);g.restore();
    }
  }
  place(g,x,y,turn,b?1.04:.84);edge(g,b);g.restore();
}
function hired(a,w){return w.u.owner===a.id&&w.u.life>0&&w.u.type==='m_sword';}
function equip(c,w,event){
  var a=c.forge;
  if(a.issued.indexOf(event)<0||a.cut||w.u.dead||!hired(a,w))return;
  if(event===a.issued[a.issued.length-1])c.onSpawn=null;
  M.wearWhile({V:c.V,u:w.u,motionState:a},hired,mantle);
}
function read(c,events,i){
  var a=c.forge,e=events[i],v=c.V,tap={at:v.gclk,points:[]};
  a.taps.push(tap);
  var x=0,y=0;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='spawn'){
      var u=v.sim.byId[h.id];
      if(u&&u.owner===a.id&&u.type==='m_sword'&&u.side===c.u.side&&u.role==='summon')a.issued.push(h);
    }
    if(h.t!=='hit'||h.by!==a.id||!e.ids||e.ids.indexOf(h.id)<0||!(h.v>0)||h.series&&h.series!==c.qid)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    x+=w.x;y+=w.y;tap.points.push([w.x*16+8,w.y*16+9]);
    if(e.t==='beat'&&tap.points.length<=8)
      c.burst(w.x,w.y-.3,[gem,steel,white],c.lite?3:5,{spd:50,up:30,life:.45});
  }
  if(e.t!=='beat')return;
  if(!e.last){
    c.fx('jinwoo_cut',{x:a.ox,y:a.oy,a:c.ang+e.i*.8,big:a.big,dur:.42});
    c.sfx('slash').shake(.12);
    if(!v.calmN)c.ghost(0,0,gem,.25,.5);
    return;
  }
  var n=tap.points.length,b=a.big,span=b?1.5:1.3;
  a.end=v.gclk;
  x=n?x/n:c.cx;y=n?y/n:c.cy;
  a.x=x*16+8;a.y=y*16+8;
  c.boom('curse').shake(.16).light(x,y,40,gem,.6,.5);
  if(!a.issued.length)return;
  c.onSpawn=equip;
  c.fx('jinwoo_rise',{x:x,y:y,tid:a.id,lx:c.ux,ly:c.uy,r:b?40:32,n:a.issued.length,big:b,lean:c.lite,dur:span});
  c.at(span*.66,function(c){
    c.sfx('slash').shake(b?.34:.22).stop(.04).light(x,y,44,gem,.7,.3);
    if(b)c.wash(steel,.1,.6);
    c.burst(x,y-.3,[gem,white,steel],c.lite?4:10,{spd:90,up:30,life:.45});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jinwoo',big),{guest:'jinwoo',tier:big?5:4,own:1,
    motion:big?'세 갈래 쌍날을 뽑아 그림자 병사 셋에게 건네기':'엇갈린 칼을 그림자 병사 둘이 나눠 들기',
    cast:function(c){
      D.WI_FXH.con(c);
      var a=M.bindCast(c,'forge',read,{big:big,ox:c.ux,oy:c.uy,taps:[],issued:[]});
      c.dim(c.e.dur+1.4).castPose(gem).sfx('dark').light(c.ux,c.uy,26,gem,.5,c.S.beats[0]);
      if(!c.V.calmN)c.pose('back',c.S.beats[0]-.04,3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))c.fx('forgeDraw',{a:a,dur:c.e.dur+.3});
    },cancel:M.cancelCast
  });
});
// 두 역수 단검이 번갈아 닿는다. 한 박자에 여러 타가 들어오면 맨 마지막 날만 남긴다.
X.kind('forgeDraw',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,tap=a.taps[n-1],d=v.gclk-(tap?tap.at:a.at),k=v.calmN?.5:sat(d/.23);
  var x=w.x*16+8,y=w.y*16+9;
  if(a.end==null){
    for(var side=-1;side<=1;side+=2){
      var swing=side===(n%2?-1:1)?out(k):0;
      place(g,x+side*(5+3*swing),y+1,0,1);g.scale(side,1);g.rotate(-1.1+1.6*swing);edge(g,a.big);g.restore();
    }
  }
  if(!tap||d>.23)return;
  var limit=M.compact(v)?2:6;
  for(var j=0;j<tap.points.length&&j<limit;j++){
    var h=tap.points[j];
    place(g,h[0],h[1],n%2?.78:-.78,1);
    g.globalAlpha*=1-k;
    stroke(g,-14+8*k,0,6+10*k,0,3,3,ink,a.big?ice:gem);
    stroke(g,-10,0,10,0,1,1,white,white);g.restore();
  }
}});
M.solo.jinwoo={floor:0,delay:.04,span:.86,draw:function(g,p,t,v){
  var a=p.forge;if(!a||a.cut)return;
  for(var i=0;i<a.issued.length;i++){
    var w=v.vu[a.issued[i].id],r=w&&M.worn(v,w);
    if(!r||r.a!==a)continue;
    var k=P.ramp((t-.06*i)/.87),off=i-(a.issued.length-1)*.5;
    var x=a.x+(w.x*16+8-a.x)*k+sin(pi*k)*off*18;
    var y=a.y+(w.y*16+10-a.y)*k-sin(pi*k)*(a.big?25:16);
    stroke(g,a.x,a.y,x,y,8*off,2.2*(1-k),steel,a.big?ice:gem);
    place(g,x,y,off-.9+k*6.28,1.25-.55*k);edge(g,a.big);g.restore();
  }
}};
})(DS);
