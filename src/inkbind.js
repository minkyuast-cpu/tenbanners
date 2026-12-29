// 훔친 한 장은 바로 찢어 온다. 거미의 책은 종이를 접어 한 장씩 보내고 붉은 제본실로 회수한다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1b1029',hide='#4b2059',plum='#833984',lilac='#cb9bff',wax='#e33855',rose='#ff9392';
var ivory='#fff3cc',fold='#c4a281',shade='#916784',white='#fffefd',gold='#ffca51';
var pigments=['#fa5230','#168e9c','#54508c','#f79720'],edges=[gold,'#81fff0','#d7e5ff',ivory];
function read(c,ev,i){
  var b=M.readBlinkLoss(c,ev,i,tie),a=c.folio,v=c.V;
  if(!b.hit)return;
  if(!b.last){c.sfx(['fire','water','sword'][b.n]).shake(.12);return;}
  c.boom('dark').sfx('slam').shake(a.big?.38:.27).stop(a.big?.07:.05);
  if(!v.calmN)c.light(v.vu[b.hit].x,v.vu[b.hit].y,39,lilac,.67,.31);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('chrollo',big),{guest:'chrollo',own:1,tier:big?5:4,
    motion:big?'네 장을 접어 쏘고 제본실 당기기':'책에서 한 장을 낚아채 손목 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(lilac).dim(c.e.dur+.25).sfx('magic');
      var a=M.bindCast(c,'folio',read,{big:big,times:M.beatTimes(c.S),target:M.castTarget(c),
        taps:[],source:c.v,s:c.u.face<0?-1:1,x:c.ux*16+8+(c.u.face<0?-18:18),y:c.uy*16-16,drain:0});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.fx('folioSew',{a:a,dur:c.e.dur+1.18});
      c.fx('folioLeaf',{a:a,dur:c.e.dur+.61});
      c.fx('folioPress',{a:a,dur:c.e.dur+.87});
    },cancel:M.cancelCast
  });
});
function visible(v,a){
  var z=v.vu[a.target];
  if(z&&!z.gone&&!z.u.veil&&(!z.u.dead||a.end&&a.end.hit)&&M.visibleCaster(v,a))return z;
}
// 매듭은 공격하는 손을 따라가고, 접힌 종이는 한 박자 뒤에 따라온다.
function tie(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var l=!still&&w.lunge,send=l?sin(pi*sat(l.t)):!still&&pose==='atk'?1:0;
  var hit=still?0:pose==='hit'?1:w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,h.x,h.y+.55*walk,h.angle+.24*walk+.56*send-.48*hit,h.z);
  poly(g,ink,[-2,-3,3,-4,4,2,0,4,-2,2]);poly(g,wax,[-1,-2,2,-3,3,1,0,3,-1,1]);
  for(var i=0;i<(a.big?2:1);i++){
    place(g,1,0,.66+.41*walk+1.22*send-.88*hit-i*1.1,i?.78:1);
    poly(g,ink,[0,-1,8,-3,11,2,6,1,1,3]);
    poly(g,i?rose:ivory,[1,0,7,-2,9,1,6,0,1,2]);
    poly(g,wax,[3,0,6,-2,5,1]);g.restore();
  }
  g.restore();
}
// 굽은 책등을 중심으로 접힌 모서리와 책갈피가 번갈아 드러난다.
function codex(g,op,turn,idx,lean){
  var w=29*op+2,m=sin(turn*pi),k;
  for(k=-1;k<=1;k+=2){
    g.save();g.scale(k,1);
    poly(g,ink,[0,-16,w,-21,w+2,17,0,22]);
    poly(g,hide,[0,-15,w-1,-19,w+1,16,0,20]);
    poly(g,plum,[0,19,w,14,w,16,0,20]);
    if(op>.08){
      poly(g,fold,[0,-14,w-2,-18,w-1,13,w-4,15,0,18]);
      poly(g,ivory,[0,-14,w-3,-18,w-2,12,0,16]);
      poly(g,white,[0,-14,w-3,-18,w-3,-16,0,-12]);
      poly(g,shade,[0,-14,4,-14,2,15,0,16]);
      if(w>14){
        for(var j=0;j<6;j++){
          var y=j*4-9,x=w*(j===5?.52:j===2?.62:.75);
          stroke(g,5,y,x,y-x*.13,-.5,j?1.3:2,j?shade:pigments[idx],fold);
        }
        if(!lean)poly(g,wax,[w-10,6,w-7,6,w-6,21,w-8,19,w-10,22]);
      }
    }
    g.restore();
  }
  g.fillStyle=ink;g.fillRect(-1,-16,2,37);
  if(m>.02){
    var r=cos(turn*pi)*(w-3);
    poly(g,fold,[0,-14,r,-18-8*m,r,15-7*m,0,17]);
    poly(g,white,[0,-14,r,-18-8*m,r,11-7*m,0,15]);
    poly(g,ivory,[0,15,r,-18-8*m,r,11-7*m]);
    poly(g,pigments[idx],[0,15,r,8-7*m,r,11-7*m]);
  }
}
// 불꽃, 물고기, 칼날, 빛을 접은 면으로 구분한다.
function power(g,i,t){
  var c=pigments[i],h=edges[i];
  if(i===0){
    poly(g,ink,[-17,-9,1,-5,12,1,-5,6,-14,3,-6,0]);
    poly(g,c,[-14,-7,1,-4,10,1,-5,5,-11,3,-3,0]);
    poly(g,h,[-7,-3,10,1,-4,4,0,1]);
  }else if(i===1){
    var y=2*sin(t*13);
    poly(g,ink,[-16,-8+y,-7,-2,3,-7,14,0,2,6,-7,2,-15,7+y,-12,y]);
    poly(g,c,[-15,-6+y,-6,-1,3,-6,12,0,2,5,-7,1,-13,5+y,-10,y]);
    poly(g,h,[-7,0,3,-6,12,0,4,-1,-2,3]);g.fillStyle=ink;g.fillRect(5,-3,2,2);
  }else if(i===2){
    poly(g,ink,[-15,0,-8,-6,17,0,-9,5]);poly(g,c,[-13,0,-8,-5,15,0,-9,4]);
    poly(g,h,[-8,-5,15,0,-8,-1,-12,0]);
  }else{
    poly(g,ink,[-18,0,-7,-9,14,0,-6,10]);poly(g,c,[-16,0,-7,-8,12,0,-6,8]);
    poly(g,h,[-15,0,-7,-8,-6,0,12,0,-6,7,-1,1]);
    poly(g,white,[-7,-8,12,0,-6,-1]);
  }
}
X.kind('folioLeaf',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,z=visible(v,a);if(!z)return;
  var still=v.calmN,lean=M.compactCast(v),d=a.end?v.gclk-a.end.at:0,dt=v.gclk-a.at;
  var n=a.taps.length,i=still?0:Math.min(n,3),turn=still?.36:ramp((dt-(n?a.times[n-1]:0))/.39);
  var open=still?.89:(a.big?.31+.69*out(dt/.22):.74+.26*out(dt/.08))*(1-ramp((d-(a.big?.04:.17))/.21));
  var s=a.s,x=a.x,y=a.y,scale=(a.big?1.10:.94)*(lean?.76:1);
  if(open>0){
    place(g,x,y,still?0:s*(.12-.18*open+.055*sin(turn*pi)),scale);
    g.globalAlpha*=still?1-ramp((d-.27)/.25):sat(open*4);
    if(!lean){
      g.save();g.globalAlpha*=.27;P.oval(g,0,0,40*open,25,hide);g.restore();
    }
    codex(g,open,turn,i,lean);g.restore();
  }
}});
X.kind('folioPress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,z=visible(v,a);if(!z||v.calmN)return;
  var dt=v.gclk-a.at,n=a.taps.length,x=a.x,y=a.y,scale=M.compactCast(v)?.81:1.09;
  var tx=z.x*16+8,ty=z.y*16+7;
  if(a.big&&n>0&&n<4){
    var q=sat((dt-a.times[n-1])/(a.times[n]-a.times[n-1])),u=ramp((q-.17)/.83);
    var bend=n===1?-13:n===2?14:-6,dx=tx-x,dy=ty-y;
    if(q>.1){
      var px=x+u*dx,py=y+u*dy+bend*sin(u*pi);
      stroke(g,x,y,px,py,bend*u,3,pigments[n],edges[n]);
      place(g,px,py,Math.atan2(dy+pi*bend*cos(u*pi),dx),scale*out((q-.1)*4)*1.28);
      power(g,n,dt);g.restore();
    }
  }
  for(var j=n-1;j>=0;j--){
    var b=a.taps[j],age=v.gclk-b.at,t=sat(age/(b.last?.52:.29));if(t>=1)break;
    if(!b.hit)continue;
    var k=a.big?j:3,h=out(t),r=b.last?38:18;
    place(g,b.x,b.y,k%2?-.48:.52,1);g.scale(b.s,1);g.globalAlpha*=1-ramp(t);
    if(!k||!a.big){
      stroke(g,-46+28*h,-20+22*h,5,0,-10,6,hide,edges[k]);
      place(g,-10+23*h,0,0,1.32);power(g,k,age);g.restore();
    }
    for(var l=-1;l<=1;l+=2){
      stroke(g,-7*l,0,l*r*h,-7*l*h,5*l,8*(1-t),b.last?hide:pigments[k],edges[k]);
      if(b.last)stroke(g,0,0,l*r*h*.54,l*r*h*.81,7*l,6*(1-t),ink,lilac);
    }
    g.restore();
  }
}});
// 끝 장이 닫히면 처음 선 곳과 실제 착지 지점 사이에 실이 팽팽해졌다가 감긴다.
X.kind('folioSew',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,j=a.jump;if(!visible(v,a)||!j||v.calmN)return;
  var t=sat((v.gclk-a.end.at)/.91),u=out(t),x=j.x+(j.tx-j.x)*u,y=j.y+(j.ty-j.y)*u;
  g.save();g.globalAlpha*=1-ramp((t-.59)/.41);
  for(var s=-1;s<=1;s+=2){
    stroke(g,x,y,j.tx+12*s,j.ty+3,32*s*(1-u)+6*s,4,ink,rose);
    place(g,x+13*s,y-17*sin(pi*t)+5,s*(2.8*t-.9),.64+.32*sin(pi*t));
    poly(g,hide,[-8,-6,5,-6,9,5,-7,7]);poly(g,ivory,[-7,-5,4,-5,8,4,-6,6]);
    poly(g,wax,[-6,6,1,0,8,4]);g.restore();
  }
  g.restore();
}});
M.solo.chrollo={floor:0,delay:.03,span:.89,
scene:function(g,p){
  var a=p.folio,w=a&&a.source;
  if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
  var k=sin(p.h*pi),x=p.x+6*a.s;
  stroke(g,x,p.y+8,a.x,a.y+12,10*a.s*k,3,ink,wax);
  stroke(g,x,p.y+8,a.x+11*a.s,a.y+10,-7*a.s*k,2,wax,rose);
},
draw:function(g,p,t,v){
  var a=p.folio;if(!a||!a.end||!a.end.hit||M.compactCast(v)||!visible(v,a))return;
  var b=a.end;
  for(var i=0;i<7;i++){
    var u=sat((t-.042*i)*1.44),s=i%2?1:-1;if(!u||u>=1)continue;
    var h=sin(pi*u),x=b.x+out(u)*s*(22+5*i),y=b.y-h*(14+i*4)+u*u*28;
    stroke(g,b.x,b.y,x,y,14*s,2*h,hide,lilac);
    place(g,x,y,i+u*s*4,h*.7);poly(g,ink,[-9,-7,6,-7,9,5,-6,7]);
    poly(g,i*6<a.drain?gold:ivory,[-8,-6,5,-6,8,4,-5,6]);poly(g,white,[-5,6,3,-2,8,4]);g.restore();
  }
}};
})(DS);
