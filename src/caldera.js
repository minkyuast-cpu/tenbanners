// 갈라진 땅과 껍질이 벗겨지는 별똥. 땅을 솟구치게 하는 네 박자 사이도 실제 타격을 따라간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#211625',scoria='#422735',ash='#71505a',clay='#a13a2c',red='#d8300c',
    rim='#ff6a1a',gold='#ffc23a',white='#fff4d0';
// 방어가 내려간 상대의 옆구리. 걸으면 아래로 늘어지고 반격할 때는 앞쪽으로 꺾이는 녹은 갑옷.
function scale(g,a,w,v,front,name,pose,step){
  var quiet=v.calmN,stride=!quiet&&step?(step===1?1:-1)*sin(pi*w.t):0;
  var hit=!quiet&&w.hit?sin(pi*w.hit.t):0,atk=!quiet&&w.lunge?sin(pi*w.lunge.t):0;
  var life=w.u.buffs.def.t,drip=quiet?0:(1+sin(life*7))*.75,edge=life<2?rim:a.big?white:gold;
  g.translate(2.6+atk-hit,-4+.5*stride);g.rotate(.14+.26*stride-.5*atk+.54*hit);
  poly(g,ink,[-3,-2,1,-3,3,-1,2,1,0,2,-3,1]);
  poly(g,ash,[-3,-2,1,-3,2,-2,0,-1,-1,1,-2,0]);
  g.translate(hit,-hit);
  poly(g,red,[-1,-2,2,-2,1,0,2,2,1,3+drip,-.5,1,-2,1,0,0]);
  poly(g,edge,[1,-2,0,0,1,1,1,2+drip,-1,0]);
  if(a.big){g.fillStyle=rim;g.fillRect(-3,0,1,2);}
}
function read(c,ev,i){
  var e=ev[i],b=M.readFall(c,ev,i);
  if(!e.last)return;
  b.x=c.ux*16+8;b.y=c.uy*16+11;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='buff'||h.s!=='def'||e.ids.indexOf(h.id)<0)continue;
    var w=c.V.vu[h.id];
    if(w&&!w.gone&&w.u.side!==c.u.side)M.claspLoss(c,w,ev,i,scale);
  }
}
M.caldera=function(c,big){
  var a=M.bindCast(c,'caldera',read,{big:big,s:c.u.face<0?-1:1,taps:[],fall:c.S.beats[c.S.beats.length-1]});
  c.windup=c.v&&c.v.skp;
  if(c.calm&&c.windup)c.v.skp=null;
  if(!c.on)return;
  c.fx('jogo_vent',{a:a,dur:a.fall+1.36});
  c.fx('jogo_eruption',{a:a,dur:a.fall+.83});
};
M.erupt=function(c,big,last){
  var x=c.ux,y=c.uy;
  if(!last){
    c.sfx(big?'emberPop':'fireRoar').shake(.14).light(x,y,36,rim,.5,.2);return;
  }
  c.boom(big?'meteorHit':'quakeHit').shake(big?.45:.3).stop(big?.09:.05).light(x,y,56,big?white:gold,.9,.5);
  c.fx('stain',{x:x,y:y+.3,r:big?52:40,c:'#2a120a',dur:2.6});
  if(c.calm)return;
  c.burst(x,y,[scoria,ash,rim],big?22:14,{spd:50,up:70,grav:140,life:.9,size:2});
  if(big)c.flash(white,.1).fx('shock',{x:x,y:y,r:64,c:gold,c2:rim,w:3,dur:.6});
};
// 6각 돌의 옆면. 빛을 위에서 받다가 들리는 순간 용암이 아래를 비춘다.
function slab(g,edge){
  poly(g,ink,[-9,-1,-6,-6,3,-7,9,-3,8,2,3,5,-5,4,-9,2]);
  poly(g,scoria,[-8,-1,-3,1,3,0,8,-3,7,2,3,4,-6,3]);
  poly(g,ash,[-8,-2,-5,-5,3,-6,7,-3,2,-1,-3,0]);
  poly(g,clay,[-7,0,-2,2,0,1,4,2,8,-1,7,2,4,4,-4,4]);
  poly(g,edge,[-7,1,-3,2,1,3,4,2,7,0,5,3,1,4,-4,3]);
}
X.kind('jogo_vent',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.end,t=b?(v.calmN?.37:v.gclk-b.at):0,x=b?b.x:w.x*16+8,y=b?b.y:w.y*16+11;
  var small=M.compactCast(v),n=small?6:10,k=v.calmN?1:out((v.gclk-a.at)*3);
  var r=b?34+12*out(t*4):k*(a.big?22:14)+(v.calmN?0:a.taps.length*1.4);
  g.save();g.globalAlpha*=.83*(1-ramp((t-.47)/.82));
  oval(g,x,y,r,r*.47,ink);oval(g,x,y,r*.89,r*.41,b?clay:red);
  oval(g,x,y,r*.76,r*.36,scoria);
  if(!small){
    for(var i=0;i<5;i++){
      var len=r*(1.44+.14*(i%3));
      place(g,x,y,0,1);g.scale(1,.61);g.rotate(.43+pi*i*.4);
      poly(g,ink,[0,1,.76*len,-4,.69*len,1,len,0,len*.61,5,len*.68,0,0,4]);
      poly(g,t>.53?clay:rim,[0,1,.74*len,-3,.67*len,2,len,0,len*.62,4,len*.7,-1,0,3]);
      g.restore();
    }
  }
  for(var j=0;j<n;j++){
    var z=2*pi*j/n,edge=j%2?gold:rim,dist=r+(j%3)*1.6;
    place(g,x+dist*cos(z),y+.45*dist*sin(z),.43*cos(z),.56+k*.33);
    slab(g,edge);g.restore();
  }
  g.restore();
}});
// 터진 불줄기의 톱니 모양 단면
function plume(g,x,y,tilt,h,s){
  place(g,x,y,tilt,s);
  g.scale(1,h);
  poly(g,ink,[-7,0,-6,-7,-9,-19,-4,-14,-4,-26,0,-22,3,-35,5,-20,3,-10,8,-16,6,-4,4,1]);
  poly(g,red,[-6,0,-5,-6,-7,-16,-2,-10,-3,-23,1,-19,3,-32,4,-21,2,-6,7,-13,4,0]);
  poly(g,rim,[-5,-1,-3,-2,-4,-8,-1,-6,0,-15,3,-27,1,-4,5,-8,3,0]);
  poly(g,gold,[-3,-1,-2,-4,-1,-3,1,-14,2,-1]);
  poly(g,white,[-2,0,0,-6,1,0]);
  g.restore();
}
// 불길에 역광을 받는 별똥. 첫 열한 타에 바깥 돌이 들리고 달아오른 심이 마지막에 닿는다.
function meteor(g,a,x,y,t,still,small){
  var q=still?.84:Math.pow(Math.min(1,t/a.fall),2.25),s=a.s,peel=still?.4:a.taps.length/11;
  place(g,x-62*s*(1-q),y-82*(1-q)-5,0,.58+.46*q);
  g.scale(s,1);
  for(var j=-1;j<=1;j++)plume(g,0,-3,-.69+.23*j,1.42-Math.abs(j)*.23,1.87);
  oval(g,0,0,22,22,rim);oval(g,2,2,19,19,gold);oval(g,6,6,13,13,white);
  g.rotate(.85*q);
  poly(g,ink,[-18,-3,-14,-14,-5,-17,7,-15,15,-5,13,4,5,8,7,13,-8,12,-15,5]);
  poly(g,scoria,[-13,-6,-5,-14,7,-11,12,-6,5,0,1,9,-9,4]);
  poly(g,ash,[-12,-7,-3,-13,7,-10,0,-6,-3,1]);
  poly(g,rim,[-11,12,-2,1,-3,-5,0,0,13,-6,10,-2,2,2,6,6,12,3,2,10,0,4]);
  poly(g,gold,[-7,9,1,1,8,-1,2,2,3,6,0,3]);
  for(var i=0;i<6;i++){
    var z=i*pi/3,loss=i%2?peel*2:peel*5;
    place(g,0,0,z,1);
    g.translate(-loss*.58,-16-loss);
    poly(g,ink,[-10,0,-8,-4,-1,-6,10,-2,10,3,3,8,-2,6,-5,9]);
    poly(g,scoria,[-9,0,-7,-3,-1,-5,9,-1,9,2,3,7,-2,4,-5,8]);
    if(!small)poly(g,ash,[-8,-1,-1,-5,9,-1,2,-1,-4,2]);
    poly(g,red,[-6,6,-1,3,3,6,8,4,3,8,-1,5,-5,9]);
    g.restore();
  }
  g.restore();
}
function dome(g,x,y,q){
  var r=50*out(q*3),hole=r*.9*ramp((q-.15)*2);
  g.save();g.globalAlpha*=1-ramp((q-.26)/.74);
  oval(g,x,y-r*.14,r*1.13,r*.5,scoria);
  oval(g,x,y-r*.14,r,r*.46,rim);
  oval(g,x,y-r*.11,r*.79,r*.38,gold);
  oval(g,x,y-r*.08,r*.52,r*.29,white);
  if(hole)oval(g,x,y,hole,hole*.25,ink);
  g.restore();
}
X.kind('jogo_eruption',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var end=a.end,still=v.calmN,small=M.compactCast(v),x=w.x*16+8,y=w.y*16+11;
  if(!end){
    if(a.big)meteor(g,a,x,y,v.gclk-a.at,still,small);
    var b=a.taps[a.taps.length-1];if(!b)return;
    var q=still?.35:ramp((v.gclk-b.at)/(a.big?.16:.26));
    if(q===1)return;
    g.save();g.globalAlpha*=1-q*q;
    for(var j=0;j<Math.min(b.hits.length,small?3:6);j++){
      var u=v.vu[b.hits[j]];if(!u||u.u.veil||u.gone)continue;
      var tx=u.x*16+8,ty=u.y*16+12;
      if(a.big){
        place(g,tx+q*8*a.s,ty-4-13*sin(pi*q),-.65*a.s,.53*(1-.46*q));
        plume(g,0,0,0,1,1);slab(g,white);g.restore();
      }else plume(g,tx,ty,(tx-x)*.009,(1.16+.24*(j%2))*sin(pi*(.31+.69*q)),.89);
    }
    g.restore();return;
  }
  var t=still?.33:(v.gclk-end.at)/.79;if(t>=1)return;
  if(a.big)dome(g,end.x,end.y,t);
  else{
    var n=small?8:14,r=23+16*out(t*3);
    g.save();g.globalAlpha*=1-ramp((t-.45)/.55);
    for(var i=0;i<n;i++){
      var z=i*pi*2/n,h=out(t*4+.09*(i%3))*(1.24-.13*(i%4));
      plume(g,end.x+cos(z)*r,end.y+sin(z)*r*.45,.58*cos(z),h,.97);
    }
    g.restore();
  }
}});
// 큰 폭발 뒤 식어 가는 바닥. 압력에 떠올랐던 바깥 돌이 안쪽으로 무너진다.
M.solo.jogo={floor:1,delay:.09,span:1.18,draw:function(g,p,t,v){
  var a=p.caldera,b=a&&a.end;if(!b||!M.visibleCaster(v,a))return;
  for(var j=0;j<9;j++){
    var k=ramp((t-.055*(j%4))/.83),z=j*pi*2/9,s=sin(k*pi),r=38+26*s-18*k;
    place(g,b.x+cos(z)*r,b.y+sin(z)*r*.46-s*(16+j%3*6),cos(z)*k*3,1-k*.76);
    slab(g,k<.56?gold:clay);g.restore();
  }
}};
})(DS);
