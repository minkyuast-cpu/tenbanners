// 척준경. 혼자 창숲을 빠져나가며 크게 한 바퀴 벤다. 각성하면 투구 양옆에서 두 칼이 엇갈린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,pi=Math.PI,stamp=P.stamps(true),rect=P.rect;
var ink='#171632',iron='#34496c',sky='#8cdfff',red='#b31336',fire='#ff5329',gold='#ffc74c',sun='#ffffe3';
function read(c,batch,i){
  var a=c.breach,main=(batch[i].ids||[])[0],seen=Object.create(null);
  a.mark=c.V.gclk;
  while(++i<batch.length){
    var e=batch[i];if(M.beatBoundary(e.t))break;
    M.wearEvent(c,batch,i,'def',brace);
    if(e.t!=='hit'||e.by!==a.id||e.v<=0||e.type==='reflect'||seen[e.id])continue;
    var u=c.V.vu[e.id];
    if(!u||u.u.side===c.u.side||u.u.veil||u.gone)continue;
    // 1칸 안의 적은 주 대상 명단에 없고 주 대상은 두 번 맞을 수 있다.
    var w=seen[e.id]={id:e.id,x:u.x*16+8,y:u.y*16+8};
    a.hits.push(w);
    if(e.id===main){a.tx=w.x;a.ty=w.y;}
  }
  if(a.hits.length&&M.visibleCaster(c.V,a)){
    c.boom('soroCut').shake(a.big?.31:.2).stop(a.big?.07:.05);
    if(!c.calm)c.light((a.tx-8)/16,(a.ty-8)/16,a.big?39:29,sun,.46,.22);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('cheokjungyeong',big),{guest:'cheokjungyeong',own:1,tier:big?5:4,
    motion:big?'쌍칼로 창을 꺾고 갑옷 두르기':'창대 사이를 단칼에 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.86:.53).castPose(red).sfx('leap');
      var a=M.bindCast(c,'breach',read,{big:big,tx:c.cx*16+8,ty:c.cy*16+8,
        view:c.V,dir:c.dx<-.01?-1:1,dy:c.dy,hits:[],wind:c.e.dur});
      c.fx('brokenPikes',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:a.wind+.94});
    },cancel:M.cancelCast
  });
});
// 창날이 맞닿은 자루의 금을 기준으로 두 조각이 서로 다른 쪽으로 돈다.
function shaft(g){
  poly(g,ink,[-2,-2,30,-2,30,2,-2,2,1,0]);
  poly(g,'#b47642',[-1,-1,30,-1,30,1,-1,1,2,0]);rect(g,3,-1,25,.7,gold);
}
function point(g){
  poly(g,ink,[-19,0,-9,-4,-6,-2,-1,-2,2,0,-2,2,-6,2,-9,4]);
  poly(g,sky,[-17,0,-9,-3,-6,0,-9,3]);poly(g,sun,[-17,0,-9,-3,-6,0]);
  poly(g,red,[-7,-2,-4,-2,4,-8,1,-3,7,-4,-4,2,-7,2]);rect(g,-7,-2,2,4,gold);
}
function forest(g,big,wind,d,small,calm){
  var n=small?4:big?10:8,k=calm?0:out(d/.46);
  g.save();g.globalAlpha*=1-ramp((d-.27)/.33);
  for(var i=0;i<n;i++){
    var ang=(i+.45)*2*pi/n,r=(big?43:39)+14*(1-wind),s=i%2?1:-1;
    place(g,Math.cos(ang)*r,Math.sin(ang)*r*.66,ang,small?.8:1);
    place(g,16*k,s*14*k,s*.72*k,1);stamp(g,'shaft',-3,-3,34,6,shaft);g.restore();
    place(g,7*k,-s*19*k,-s*3.4*k,1);stamp(g,'point',-20,-9,28,14,point);g.restore();
    g.restore();
  }
  g.restore();
}
// 금 고리로 끝나는 큰 칼. 칼자루를 잡은 손이 원점이다.
function edge(g,hot){
  poly(g,ink,[4,-5,40,-4,54,-6,46,2,4,5]);
  poly(g,hot?gold:sky,[5,-4,40,-3,52,-5,45,1,5,4]);
  poly(g,hot?red:iron,[5,-3,47,-3,32,-1,5,0]);
  poly(g,sun,[5,1,42,-1,52,-5,45,1,5,4]);
  rect(g,-10,-2,15,4,ink);rect(g,-10,-1,15,2,red);
  oval(g,-12,0,4,4,ink);oval(g,-12,0,3,3,gold);oval(g,-12,0,1.6,1.6,ink);
  rect(g,3,-7,4,14,ink);rect(g,4,-6,2,12,gold);
  oval(g,0,0,4,4,ink);rect(g,-3,-3,5,6,iron);
  for(var i=-2;i<=2;i+=2)rect(g,-2,i,4,1,sun);
}
function general(g,big){
  var trim=big?gold:sky;
  poly(g,ink,[-13,-25,-22,-19,-27,-7,-17,-5,-14,-9,-12,2,11,2,15,-9,20,-6,27,-9,22,-19,12,-25]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,trim,[11,-24,21,-18,25,-9,17,-11,11,-17]);
    poly(g,iron,[11,-22,20,-17,23,-12,16,-13,11,-17]);
    for(var j=0;j<3;j++){
      var y=-16+j*5;
      poly(g,iron,[0,y,12,y-2,11,y+2,0,y+5]);rect(g,5,y,2,2,trim);
    }
    g.restore();
  }
  rect(g,-12,-2,24,3,red);rect(g,-3,-3,6,5,gold);
  poly(g,ink,[-13,-17,-11,-31,-6,-37,-1,-39,0,-46,2,-39,8,-35,11,-30,13,-17,7,-20,0,-13,-7,-20]);
  poly(g,iron,[-11,-22,-9,-31,-4,-36,0,-37,7,-34,10,-28,0,-30,-7,-28]);
  poly(g,trim,[-12,-26,-9,-30,0,-32,11,-30,13,-26,0,-29]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,sun,[2,-24,8,-26,7,-23,3,-22]);
    poly(g,iron,[8,-23,11,-25,12,-18,6,-17]);
    if(big)poly(g,gold,[4,-30,12,-34,18,-42,16,-33,10,-27]);
    g.restore();
  }
  poly(g,trim,[-2,-32,0,-40,2,-32,0,-24]);
}
// 한 바퀴 그은 날을 바깥쪽부터 식힌다. 가운데는 비워 맞은 적과 숫자를 보인다.
function sweep(g,big,d,calm){
  var q=calm?1:out(d/.32),cool=calm?0:ramp((d-.3)/.44),r=(big?49:43)+4*q;
  var start=-2.32+cool*4.7,end=-1.32+5.19*q;
  g.save();g.scale(1,.64);g.globalAlpha*=1-cool;
  function band(w,c){
    // 칼이 지나간 쪽은 바늘 끝처럼 좁아지고, 날이 닿는 앞쪽은 두껍게 남는다.
    g.beginPath();
    for(var i=0;i<=88;i++){
      var t=i<=44?i/44:(88-i)/44,angle=start+(end-start)*t;
      var radius=r+(i<=44?.48:-.72)*w*Math.sin(t*t*pi*.86);
      g.lineTo(Math.cos(angle)*radius,Math.sin(angle)*radius);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  band(17,big?gold:sky);band(13,sun);band(9,ink);
  if(!calm){
    g.rotate(end);
    poly(g,sun,[r-8,-4,r+7,-3,r+15,1,r+5,4,r-5,22,r-3,4,r-16,-2]);
  }
  g.restore();
}
// 장수 그림자만 적진 너머로 보낸다. 실제 착지한 자리에는 방어가 오른 동안 갑옷이 남는다.
function rush(g,a,wind,d,struck,calm){
  var b=a.big,advance=calm?0:out(d/.49),run=calm?0:wind-1;
  // 칼을 든 동안은 머리가 기술 이름의 왼편이나 오른편에 오고, 내리칠 때만 가운데를 지난다.
  var x=b?-56*(1-ramp((wind-.36)/.64))+36*advance:-17+run*34+54*advance;
  var y=(b?-14:-8)+run*6+a.dy*(run*15+advance*17);
  var chop=calm||struck?1:ramp((wind-.46)/.56);
  place(g,x,y,0,(b?1.07:.78)*(1+.24*run));g.globalAlpha*=1-ramp((d-.15)/.36);
  var lift=calm?0:7*wind-13*advance;
  stroke(g,-1,-39,-44,-27+lift,11,16,red,fire);
  stroke(g,-1,-40,-36,-37+lift,-9,9,red,gold);
  stamp(g,b?'horns':'helm',-28,-47,56,50,general,b);
  for(var s=b?-1:1;s<=1;s+=2){
    var rot=b?-.85+3.27*chop+.39*advance:-1.72+2.09*chop+.57*advance;
    place(g,s*(b?21:12),b?-7:0,0,1);g.scale(s,1);g.rotate(rot);
    stamp(g,b?'hot':'cold',-17,-8,72,16,edge,b);g.restore();
  }
  g.restore();
}
function plate(g,big){
  poly(g,ink,[-6,-4,5,-7,7,0,5,6,-5,9,-3,2]);
  poly(g,iron,[-5,-3,4,-6,6,0,4,5,-3,7,-2,2]);
  for(var j=0;j<3;j++)stroke(g,-4,j*4-2,6,j*4-5,0,3,big?gold:sky,sun);
}
function brace(g,a,w,v,front,name,pose){
  if(!front||a.cut)return;
  var hit=!v.calmN&&pose==='hit',k=v.calmN?0:1-ramp((v.gclk-a.mark-.19)/.4);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(4+12*k)+(hit?2:0),hit?-6:-4,hit?-.23:0,(hit?.52:.36)+.46*k);g.scale(s,1);
    stamp(g,a.big?'gold':'steel',-7,-8,15,18,plate,a.big);g.restore();
  }
}
X.kind('brokenPikes',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var calm=v.calmN,b=a.big,struck=a.mark!=null,d=struck?v.gclk-a.mark:0;
  var wind=calm||struck?1:ramp((v.gclk-a.at)/a.wind);
  if(struck&&!a.hits.length||d>.74)return;
  place(g,a.tx,a.ty-4,0,1);g.scale(a.dir,1);
  if(d<.6)forest(g,b,wind,d,M.compactCast(v),calm);
  if(struck)sweep(g,b,d,calm);
  if(d<.51)rush(g,a,wind,d,struck,calm);
  g.restore();
  if(!struck||d>.29)return;
  for(var j=0;j<a.hits.length;j++){
    var h=a.hits[j],size=1-ramp(d/.29);
    place(g,h.x,h.y,0,size);
    stroke(g,-10,6,10,-6,0,6,red,sun);
    if(b)stroke(g,-10,-6,10,6,0,6,fire,gold);
    g.restore();
  }
}});
M.solo.cheokjungyeong={floor:1,delay:.02,span:.85,
  scene:function(g,p){
    var a=p.breach;if(!a||p.landed||!M.visibleCaster(a.view,a))return;
    stroke(g,p.x,p.y+7,a.tx,a.ty+6,5,4,iron,sky);
  },
  draw:function(g,p,t,v){
    var a=p.breach;if(!a||!a.hits.length||!M.visibleCaster(v,a))return;
    var k=1-ramp((t-.41)/.59);
    place(g,a.tx,a.ty,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,s*.62,1);
      stroke(g,-60,0,60,0,0,13*k,red,gold);
      stroke(g,-51,0,51,0,0,7*k,ink,sun);g.restore();
    }
    g.restore();
  }
};
})(DS);
