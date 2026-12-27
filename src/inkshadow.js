// 무영. 한 바늘에 두 번 꿰고, 한 손에 네 손톱을 펼친다. 끝 박자와 그 사이의 타격을 따로 받는다.
(function(D){
'use strict';
var T=D.inkshadow={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#120e29',plum='#392053',lilac='#b789ff',pink='#ff60ac',ivory='#fff4dc',gold='#ffbd42',red='#de4a51';
T.start=function(c,big){
  var v=c.V,b=c.S.beats,sim=v.sim,tgt=sim&&sim.occ&&sim.occ[c.cy*sim.w+c.cx];
  var a=c.shadow={id:c.u.id,big:big,at:v.gclk,mark:v.gclk,times:b,tid:tgt&&tgt.id,lx:c.cx,ly:c.cy,
    sign:c.cx<c.ux?-1:1,n:0,fin:false,cancel:false,marks:[],groups:[],stamps:[]};
  c.dim(big?.68:.45).castPose(lilac).sfx('dark');
  if(!c.calm){
    c.pose(big?'rise':'back',b[0],big?4:3);
    a.pose=c.v&&c.v.skp;
  }
  c.fx('inkshadow',{a:a,dur:b[b.length-1]+.71});
};
T.tap=function(c,i,last,pulse){
  var a=c.shadow;
  if(!c.ids||!c.ids.length)return;
  a.tid=c.ids[0];a.lx=c.cx;a.ly=c.cy;
  a.mark=c.V.gclk;a.n++;a.fin=last;
  // 한 화면에 몰려 온 타격도 손가락마다 다른 자리를 쓴다.
  a.marks.push({at:a.mark,i:i,j:a.groups[i]||0});
  a.groups[i]=(a.groups[i]||0)+1;
  if(pulse)return;
  a.stamps[i]=a.mark;
  if(!last){c.boom(a.big?'dark':'arrow');return;}
  c.boom(a.big?'slam':'dark').shake(a.big?.29:.2).stop(a.big?.07:.05);
  if(!c.calm)c.pose(a.big?'sink':'back',.23,4,-c.dx,-c.dy);
  c.at(.2,function(){c.sfx('heal');});
};
T.cancel=function(c){
  if(!c.shadow)return;
  c.shadow.cancel=true;
  if(c.v&&c.v.skp===c.shadow.pose)c.v.skp=null;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
// 바늘귀에 맨 실 한 가닥. 팽팽하게 당길 때도 고리와 몸통의 두께가 남는다.
function silk(g,x,y,u,v,bend,w){
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)/2,(y+v)/2+bend,u,v);
  g.strokeStyle=ink;g.lineWidth=w+1.5;g.stroke();
  g.strokeStyle=pink;g.lineWidth=w;g.stroke();
}
function pin(g,large){
  poly(g,ink,[0,2,-2.6,-18,-3.8,-27,0,-34,3.8,-27,2.6,-18]);
  poly(g,lilac,[0,0,-1.8,-20,-2.9,-27,0,-32,2.9,-27,1.8,-20]);
  poly(g,ivory,[-1.8,-20,0,-23,0,-1]);
  poly(g,plum,[0,-23,1.45,-20,0,-5]);
  oval(g,0,-26.5,1.6,3.2,ink);
  oval(g,0,-26,1,1.7,pink);
  if(large){
    poly(g,gold,[-5,-24,0,-21,5,-24,2,-18,0,-16,-2,-18]);
    poly(g,red,[-1.6,-20,0,-22,1.6,-20,0,-18]);
  }
}
var points=[[-14,9,-.18],[14,9,.2],[-8,17,-.65],[8,17,.76]];
function seam(g,a,t,d,lite,calm){
  var lift=calm||!a.fin?0:ramp((d-.15)*3.5),s=calm?1:out(t*8)*(1-lift);
  place(g,0,9,0,s);
  // 땅에 누운 그림자는 바늘이 박힐 때마다 폭이 줄어든다.
  g.scale(1.12-.09*a.stamps.length,1);
  poly(g,ink,[-8,-4,-31,0,-19,4,-24,9,-12,8,0,16,12,8,24,9,19,4,31,0,8,-4]);
  for(var k=-1;k<=1;k+=2)poly(g,pink,[k*3,4,k*10,2,k*6,6,k*3,6]);
  g.restore();
  var eye;
  for(var i=0;i<4;i++){
    var p=points[i],planted=a.groups[i],locked=a.stamps[i]!=null;
    var lead=i?a.times[i-1]:0;
    var drop=planted?1:calm?0:sat((t-lead)/(a.times[i]-lead)*1.45);
    if(!drop)continue;
    var age=locked?a.at+t-a.stamps[i]:0;
    var r=p[2]+(calm?0:.16*(1-drop)+.12*(locked?sin(age*47)*(1-sat(age*6)):0));
    var h=calm?0:22*(1-drop*drop)+(locked?0:3);
    var x=p[0]+sin(r)*h,y=p[1]-cos(r)*h;
    var size=(i===3?1.5:1)*out(drop*2)*(1-lift);
    var u=x+sin(r)*26*size,v=y-cos(r)*26*size;
    // 피해 숫자는 가운데로 떠오른다. 첫 두 바늘 사이는 높이 넘고 나머지는 발치에서 잇는다.
    if(!i)eye=[u,v];
    if(i===1&&!lite&&eye&&!lift)silk(g,eye[0],eye[1],u,v,-34,1.2);
    place(g,x,y,r,size);pin(g,i===3);g.restore();
    if(!planted)continue;
    for(var j=0;j<planted;j++){
      var side=j?1:-1;
      silk(g,x+side*4,y-2,x-side*4,y+3,1,1.5);
    }
    if(i&&locked)silk(g,x,y,points[i-1][0],points[i-1][1],2,1.3);
  }
  if(!calm)for(i=a.n-1;i>=0;i--){
    var m=a.marks[i],f=sat((a.at+t-m.at)*7);
    if(f>=1)break;
    p=points[m.i];
    B.spark(g,p[0]+(m.j?3:-3),p[1],(m.i===3?14:8)*(1-f),ivory,1-f);
  }
}
// 손바닥에 해가 비치고 손가락이 접히면서 마디와 손톱이 따로 돌아간다.
function finger(g,x,y,r,len,grip,lit){
  place(g,x,y,r,1);
  var l=len*.55;
  poly(g,lilac,[-3,-2,-3.7,l,0,l+3,3.5,l,2.7,-2]);
  poly(g,ink,[-2.6,-3,-2.9,l,0,l+2,2.6,l,2.4,-3]);
  g.translate(0,l);g.rotate(grip);
  oval(g,0,0,2.9,2.9,ink);
  poly(g,lit?pink:plum,[-2,0,0,-2,2,0,0,2]);
  var h=len-l;
  poly(g,lilac,[-3,1,-2.2,h,0,h+2,2.6,h,3,1,0,3]);
  poly(g,ink,[-2.3,1,-1.9,h,0,h+2,2,h,2.5,1,0,2]);
  poly(g,lit?ivory:pink,[-2.3,h,0,h-2,2.4,h,1,h+4,-2,h+8,-.5,h+3]);
  g.restore();
}
function eclipse(g,a,t,d,lite,calm){
  var close=calm?+a.fin:a.fin?1:.65*ramp((t-a.times[2]-.14)*2.7);
  var fall=a.fin&&!calm?out(d*3.6):0;
  var q=calm?1:out(t*3.4),open=calm?1:out((t-.07)*4);
  var hit=a.n&&!calm?1-out(d*7):0;
  var r=calm?.52:.56+.31*sin(6*t)*(1-close)-.13*hit;
  var x=27-19*close,y=-30+9*close+4*hit+18*(1-q);
  place(g,x,y,r,q*(1-fall));
  if(!lite){
    B.glow(g,0,0,33,red,.63);
    for(var i=0;i<12;i++){
      place(g,0,0,i*pi/6-t*.31,1);
      poly(g,i%2?gold:ivory,[17,0,20,-2,24+(i%2?0:4)+3*hit,0,20,2]);g.restore();
    }
  }
  oval(g,0,0,20,20,red);oval(g,0,0,19,19,gold);oval(g,0,0,17,17,ivory);
  if(open){
    place(g,0,-20*(1-open),0,open);
    oval(g,0,0,16,16,ink);oval(g,0,0,14.5,14.5,plum);
    poly(g,ink,[-14,1,-10,-8,-11,-19,0,-15,11,-19,9,-8,14,1,12,10,0,13,-13,9]);
    finger(g,11,0,-1.1+.62*close,16,.58+close,false);
    var m=a.marks[a.n-1];
    for(i=0;i<4;i++){
      var j=i-1.5,lit=m&&m.j===i&&!a.fin;
      finger(g,j*6.5,7-Math.abs(j),-j*(.27-.4*close),[14,18,20,16][i]-(lit?0:2*hit),
        j*(.18+1.06*close)+(lit?.4*hit:0),lit||a.fin);
    }
    // 타격마다 손바닥에 작은 해가 다시 열린다.
    var eye=(1-close*.85)*(1-.4*hit);
    poly(g,pink,[-10,-2,0,-2-7*eye,10,-2,0,-2+7*eye]);
    oval(g,0,-2,4.5,4.5*eye,gold);oval(g,0,-2,1.3,4*eye,ink);
    g.restore();
  }
  g.restore();
  if(calm)return;
  // 가로, 사선, 세로 세 차례. 빠른 전투에서도 각 자국은 제 시각부터 사라진다.
  for(i=a.n-1;i>=0;i--){
    m=a.marks[i];
    var f=sat((a.at+t-m.at)/.17);
    if(f>=1)break;
    if(m.i===3){
      for(j=0;j<6;j++){
        place(g,0,3,j*pi/3,1);
        stroke(g,11+9*f,0,35,0,4,7*(1-f),pink,ivory);g.restore();
      }
    }else{
      place(g,0,2,[.28,-.68,1.04][m.i],1);
      var k=(m.j-1.5)*4;
      var tail=18-36*out(f);
      stroke(g,tail,k,-18,k+8,10,4*(1-f),plum,pink);
      if(!lite)stroke(g,tail,k,-18,k+8,9,2*(1-f),pink,ivory);
      B.spark(g,-10,k+7,6*(1-f),gold,1-f);
      g.restore();
    }
  }
}
// 끝 바늘의 매듭이나 남은 햇살을 줄에 꿰어 돌아온다. 시전자가 움직여도 손까지 잇는다.
function returnLight(g,a,d,x,y,lite,calm){
  var q=calm?1:ramp(d*3.5),lift=calm?0:sin(pi*q);
  var u=x*q,v=y*q-22*lift+10*(1-q),c=a.big?gold:pink;
  if(!lite)stroke(g,0,10,u,v,13*lift,3,plum,c);
  oval(g,u,v,4,4,ink);oval(g,u,v,3,3,c);
  if(!calm)B.spark(g,u,v,5+6*(1-lift),ivory,1);
}
D.skfx.kind('inkshadow',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,lite=calm||v.lite||v.lowFx||v.fxK<1;
  var q=D.ultfx.follow(v,a),w=v.vu[a.id];
  if(!v.onScreen(a.lx,a.ly)&&(!a.fin||!w||!v.onScreen(w.x,w.y)))return;
  g.save();
  try{
    g.translate(q[0],q[1]);g.scale(a.sign,1);
    g.globalAlpha*=out(t*10)*(a.fin?1-ramp((d-.32)*3.1):1);
    if(a.big)eclipse(g,a,t,d,lite,calm);
    else seam(g,a,t,d,lite,calm);
    if(a.fin&&w&&!w.gone&&!w.u.dead)returnLight(g,a,d,(w.x-a.lx)*16*a.sign,(w.y-a.ly)*16-3,lite,calm);
  }finally{g.restore();}
}});
// 무영의 손에 모인 실이 바늘을 풀어낸다. 각성의 마지막에는 가려졌던 해가 검은 새로 갈라진다.
M.solo.muyeong.scene=function(g,p){
  var q=out(p.t*6),r=p.pulse*4+7;
  place(g,p.x,p.y+6,0,q);
  for(var s=-1;s<=1;s+=2){
    silk(g,0,0,s*r,-4-s*2,5,1);
    oval(g,s*r,-4-s*2,1.5,1.5,p.aw?gold:pink);
  }
  g.restore();
};
})(DS);
