// 척준경. 코앞에 닿은 한 칼과 함께 둘레의 창대를 부러뜨리고 방어가 오르면 파편을 모은다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI;
var ink='#1f1530',iron='#324476',sky='#75d4ff',red='#ca153d',fire='#ff5e28',gold='#ffd355',sun='#ffffd4';
function read(c,batch,i){
  var a=c.breach,main=(batch[i].ids||[])[0],seen=Object.create(null);
  a.mark=c.V.gclk;
  while(++i<batch.length){
    var e=batch[i];if(M.beatBoundary(e.t))break;
    if(e.t==='buff'&&e.id===a.id&&e.s==='def'&&e.p>0)a.guard=c.u.buffs.def;
    if(e.t!=='hit'||e.by!==a.id||e.v<=0||e.type==='reflect'||seen[e.id])continue;
    var u=c.V.vu[e.id];
    if(!u||u.u.side===c.u.side||u.u.veil||u.gone)continue;
    // 1칸 안의 적은 주 대상 명단에 없고 주 대상은 두 번 맞을 수 있다.
    var w=seen[e.id]={id:e.id,x:u.x*16+8,y:u.y*16+8};
    a.hits.push(w);
    if(e.id===main){a.tx=w.x;a.ty=w.y;}
  }
  if(a.hits.length)c.boom('soroCut').shake(a.big?.28:.14).stop(a.big?.064:.036);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('cheokjungyeong',big),{guest:'cheokjungyeong',own:1,tier:big?5:4,
    motion:big?'쌍칼로 창을 꺾고 갑옷 두르기':'창대 사이를 단칼에 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.86:.37).castPose(red).sfx('leap');
      var a=M.bindCast(c,'breach',read,{big:big,tx:c.cx*16+8,ty:c.cy*16+8,
        angle:c.ang,hits:[],wind:c.e.dur});
      c.fx('brokenPikes',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:a.wind+.94});
    },cancel:M.cancelCast
  });
});
// 날을 따라 흐르는 두 색과 손잡이의 긴 끈. 칼끝이 원점에 닿는다.
function edge(g,hot,u,small){
  var blade=hot?gold:sky;
  poly(g,ink,[-36,-4,-18,-4,-5,-2,2,1,-7,3,-36,3]);
  poly(g,hot?fire:iron,[-34,-3,-20,-3,-4,-1,0,1,-34,2]);
  poly(g,blade,[-33,-3,-22,-3,-5,-1,0,1,-24,0,-33,1]);
  poly(g,sun,[-34,1,-2,0,0,1,-34,2]);
  poly(g,ink,[-34,-6,-31,-7,-31,6,-34,5]);
  poly(g,gold,[-33,-5,-32,-6,-32,5,-33,4]);
  if(small)return;
  poly(g,ink,[-46,-2,-34,-2,-34,2,-46,2]);
  for(var i=0;i<3;i++)stroke(g,-43+3*i,-2,-45+3*i,2,0,1.5,red,sun);
  oval(g,-46,0,2.3,2.3,gold);
  stroke(g,-46,0,-64+8*u,-20+26*u,9,5,red,fire);
}
function pike(g,x,y,r,t,broken){
  var d=broken?out(t):0;
  place(g,x,y,r,1);
  // 부러진 자루와 쇠촉이 서로 반대쪽으로 튄다.
  place(g,7*d,10*d,d*.84,1);
  poly(g,ink,[0,-2,19,-2,23,0,19,2,0,2,2,0]);
  poly(g,gold,[2,-1,20,-1,21,0,2,1,4,0]);g.restore();
  place(g,-8*d,-7*d,-d*1.8,1);
  poly(g,ink,[-13,0,-4,-4,0,-2,2,1,-4,4]);
  poly(g,sky,[-11,0,-4,-3,0,0,-4,3]);
  poly(g,sun,[-11,0,-3,-2,-1,0]);
  stroke(g,-2,0,9,-6,5,4,red,fire);
  g.restore();g.restore();
}
function brace(g,x,y,big,t,calm){
  place(g,x,y,0,1);
  for(var s=-1;s<=1;s+=2){
    var r=calm?10:10+19*(1-out(t));
    place(g,s*r,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-8,5,-6,5,0,1,5,-10,8,0,1]);
    poly(g,iron,[1,-6,4,-5,4,0,1,4,-7,6,1,1]);
    poly(g,big?gold:sky,[1,-7,5,-6,4,0,2,2,3,-4,1,-4]);
    if(big)for(var j=0;j<3;j++)stroke(g,1,j*3-4,6,j*3-6,-2,2,fire,sun);
    g.restore();
  }
  g.restore();
}
X.kind('brokenPikes',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var calm=v.calmN,small=M.compact(v),b=a.big,t=v.gclk-a.at;
  var struck=a.mark!=null,d=struck?v.gclk-a.mark:0,q=calm?.5:out(d/.31);
  var wind=calm?1:ramp(t/a.wind),dir=Math.cos(a.angle)<0?-1:1;
  if(struck&&!a.hits.length)return;
  place(g,a.tx,a.ty-4,0,1);g.scale(dir,1);g.globalAlpha*=sat((1-f)*4);
  if(!small&&d<.53){
    var n=b?6:3;
    g.save();g.globalAlpha*=sat((.53-d)*5);
    for(var i=0;i<n;i++){
      var ang=(i+.5)*2*pi/n,r=36-13*wind;
      pike(g,Math.cos(ang)*r,Math.sin(ang)*r*.69,ang,d/.46,struck);
    }
    g.restore();
  }
  if(d<.39){
    for(var s=b?-1:1;s<=1;s+=2){
      place(g,0,0,s*(b?.79:.39),1);
      g.globalAlpha*=sat((.39-d)*6);
      if(struck)stroke(g,-35+13*q,0,26+18*q,0,-3,small?3:9*(1-.6*q),s<0?fire:sky,sun);
      if(calm&&!struck)edge(g,s<0,0,true);
      else if(!calm&&d<.27){
        var tip=struck?47*q:-20*(1-wind);
        place(g,tip,0,0,small?.7:1);g.globalAlpha*=sat((.27-d)*9);
        edge(g,s<0,q,small);g.restore();
      }
      g.restore();
    }
  }
  g.restore();
  if(!struck)return;
  g.save();g.globalAlpha*=sat((1-f)*3);
  if(d<.36){
    for(var j=0;j<a.hits.length;j++){
      var h=a.hits[j],size=(1-d/.36)*(small?6:10);
      stroke(g,h.x-size,h.y+2,h.x+size,h.y+2,0,size*.57,red,sun);
      stroke(g,h.x,h.y+2-size,h.x,h.y+2+size,0,size*.49,fire,gold);
    }
  }
  var u=v.vu[a.id];
  if(a.guard&&u&&!u.gone&&!u.u.dead&&u.u.buffs.def===a.guard)
    brace(g,u.x*16+8,u.y*16+9,b,d/.49,calm);
  g.restore();
}});
M.solo.cheokjungyeong={floor:1,delay:.04,span:.71,
  scene:function(g,p){
    var a=p.breach;if(!a||a.cut)return;
    var d=23-13*p.h;
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.tx-20,a.ty+s*d,a.tx+19,a.ty+s*d,s*13,3,iron,sky);
  },
  draw:function(g,p,t){
    var a=p.breach;if(!a||a.cut||!a.hits.length)return;
    place(g,a.tx,a.ty+4,0,1);g.scale(1,.62);
    for(var i=0;i<6;i++){
      g.rotate(pi/3);
      var r=33-20*ramp(t);
      poly(g,i%2?gold:red,[r,-6,r+6-5*t,2,r,7,r+2,0]);
      stroke(g,r+2,-5,r-1,6,-5,2,fire,sun);
    }
    g.restore();
  }
};
})(DS);
