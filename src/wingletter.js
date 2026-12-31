// 나래. 첫 깃은 꽂힌 채 바람을 타다가 한 번 더 내리꽂힌다. 달그늘 편지는 봉인을 떼서 보내고 제비로 접혀 돌아온다.
(function(D){
'use strict';
var R=D.wingletter={},M=D.ultMotion,P=M.pen,B=D.stellar.brush,sat=B.sat;
var place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,min=Math.min,max=Math.max;
var ink='#261331',plum='#522151',wine='#962957',rose='#ff527e',pink='#ffa2bf',gold='#ffc060',paper='#fff5d8';
function small(v){return v.lite||v.lowFx||v.fxK<1||v.calmN;}
function paint(name,layer,fn){
  D.skfx.kind(name,{L:layer,draw:function(g,p,f,time,v,x,y){
    if(p.a.cancel||v.sim.result)return;
    g.save();
    try{fn(g,v,p.a,p,f,x,y);}finally{g.restore();}
  }});
}
// 끝이 갈라진 긴 바깥깃. 깃마다 벌어지는 각도가 달라 한 번 그린 결을 돌려 쓴다.
var stamp=P.stamps(true);
function plume(g,odd){
  g.beginPath();g.moveTo(0,0);
  g.quadraticCurveTo(17,-13,42,-6);g.lineTo(37,-4);
  g.quadraticCurveTo(48,-6,62,-9);g.quadraticCurveTo(52,3,39,5);
  g.lineTo(42,2);g.quadraticCurveTo(17,10,0,0);g.closePath();
  g.lineWidth=1.3;g.strokeStyle=pink;g.stroke();g.fillStyle=odd?ink:'#421b42';g.fill();
  stroke(g,1,0,57,-7,5,4,odd?plum:wine,pink);
  stroke(g,2,-1,31,-6,-3,3,rose,paper);
}
function wing(g,beat,fold,lite){
  var n=lite?5:7;
  for(var i=0;i<n;i++){
    var q=i/(n-1),a=(-.69+1.48*q)*(1-.85*fold)+beat*(.24-.12*q)+.62*fold;
    place(g,3*q,5*q,a,(.91-.51*q*q)*(1-.53*fold));
    stamp(g,i%2,-1,-11,65,21,plume,i%2);g.restore();
  }
  stroke(g,0,2,27,beat*6-5+14*fold,-13,8,rose,gold);
}
// 봉한 편지의 덮개가 열릴 때 안쪽의 색이 보이고, 두 귀가 꺾이면서 제비의 날개로 이어진다.
function letter(g,open,fold,sheet){
  var h=-8+12*cos(open*pi),w=13-7*fold;
  poly(g,ink,[-w-1,-9,w+1,-9,w+1,9,-w-1,9]);
  poly(g,'#edac90',[-w,-8,w,-8,w,8,-w,8]);
  if(open>.5)poly(g,'#ffcb99',[-w,-8,w,-8,0,h]);
  if(sheet>0){
    var y=-6-sheet*11;
    poly(g,wine,[-9,y+1,8,y-2,10,-1,-8,2]);
    poly(g,paper,[-8,y+2,7,y,9,0,-7,2]);
    poly(g,rose,[-5,y+4,5,y+2,4,y+4,-4,y+6]);
  }
  poly(g,paper,[-w,-8,0,2,w,-8,w,8,-w,8]);
  poly(g,'#f9d09e',[-w,8,0,-1,w,8]);

  if(open<=.5){
    poly(g,wine,[-w,-8,w,-8,0,h+1]);poly(g,paper,[-w,-8,w,-8,0,h]);
  }
  if(open<.45){
    oval(g,0,h-2,3.9,3.9,wine);oval(g,0,h-2.8,3,3,rose);
    B.spark(g,0,h-3,2.3,paper,1);
  }
}
function head(v,a){
  // 기술 이름 아래와 어깨 사이에 봉투를 두어, 화면이 따라올 때도 달과 날개가 떨어지지 않는다.
  var top=(v.cam&&v.cam.y||0)+29+((v.inset&&v.inset.top)||0)/(v.k||1);
  return max(a.y*16-18,min(top,a.y*16-7));
}
R.start=function(c,big){
  var origin=c.e.from||[c.ux,c.uy],end=c.S.beats[0];
  var a=c.post={x:origin[0],y:origin[1],at:c.V.gclk,mark:c.V.gclk,end:end,n:0,big:big,fin:false,cancel:false};
  c.dim(end+.32).castPose(rose).sfx('swoosh');
  a.cast=c.v&&c.v.cast;
  (c.V.scenes||[]).forEach(function(p){
    if(p.qid===c.qid&&p.caster===c.u.id&&p.sk===c.e.sk){p.post=a;p.field=c.V.sim;}
  });
  c.fx('narae_wings',{a:a,x:a.x,y:a.y,dur:end+.46});
  if(big)c.fx('narae_letter',{a:a,x:a.x,y:a.y,dur:end+.29});
};
R.cancel=function(c){
  if(c.post){c.post.cancel=true;M.cancelPose(c,c.post);}
};
R.step=function(c,last){
  var a=c.post,hits=[];
  a.n++;a.fin=last;a.mark=c.V.gclk;
  c.hits(function(x,y,i,u){if(!u.veil)hits.push({tid:u.id,lx:x,ly:y});});
  // 한 칸에서 빠졌다가 들어오거나 다른 이가 대신 맞을 수 있다. 이번에 맞은 자리만 새로 긋는다.
  if(hits.length)c.fx('narae_strike',{a:a,x:hits[0].lx,y:hits[0].ly,hits:hits,n:a.n,last:last,
    dur:last?.39:a.big?max(.15,c.V.gdt+.04):a.end});
  if(!last){
    if(a.n===1||a.n===4)c.sfx('arrow');
    if(a.big&&a.n===3)c.sfx('flip');
    return;
  }
  a.land=[c.u.x*16+8,c.u.y*16+8];
  c.boom('slash').shake(a.big?.24:.15).stop(.05);
  c.fx('narae_arrive',{a:a,x:c.u.x,y:c.u.y,dur:.46});
  if(a.big&&!c.calm&&!(c.V.fxK<1)){
    c.fx('narae_reply',{a:a,x:a.x,y:a.y,x1:c.u.x,y1:c.u.y,dur:1.2});
  }
};
// 봉인이 벗겨지면서 달그늘이 비켜난다. 마지막에 온달 위로 두 날개를 한 번에 내리친다.
function moon(g,shade,lite){
  var r=lite?28:33;
  if(!lite)oval(g,0,0,r+6,r+6,'#ffe5b642');
  oval(g,0,0,r,r,gold);oval(g,0,0,r-1,r-1,paper);g.save();g.clip();
  if(!lite){
    oval(g,-14,-15,5,5,'#fbd99b');oval(g,-7,-20,2,2,'#fbd99b');
    oval(g,18,9,7,7,'#ffeab0');
  }
  if(shade>0)oval(g,r*2-(r*2-11)*shade,9,r-1,r-1,ink);
  g.restore();
}
paint('narae_wings',0,function(g,v,a,p,f,x,y){
  var lite=small(v),calm=v.calmN,t=v.gclk-a.at,dt=v.gclk-a.mark;
  var u=calm?1:out(t*6),fold=calm?0:a.fin?ramp((dt-.13)*4):1-u;
  var lift=ramp((t/a.end-.56)*2.5);
  var beat=calm?0:a.fin?-1+2*out(dt*8):.5*sin(t*9)*(1-lift)-lift;
  var cy=a.big?head(v,a):y-10;
  g.globalAlpha*=P.fade(f,.05,.72);
  place(g,x,cy,0,(lite?.83:1)*(.68+.32*u));
  if(a.big)moon(g,calm?.76:1-ramp((t/a.end-.32)*1.47),lite);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(a.big?i:i*1.13,1);g.translate(a.big?12:3,a.big?13:0);
    wing(g,beat,fold,lite);g.restore();
  }
  g.restore();
});
paint('narae_letter',1,function(g,v,a,p,f,x){
  var t=v.gclk-a.at,open=v.calmN?0:ramp((t-a.end*.38)*4);
  var sheet=v.calmN?0:sin(pi*ramp((t-.45*a.end)/(.5*a.end)));
  if(a.fin&&!v.calmN&&!(v.fxK<1))g.globalAlpha*=1-ramp((v.gclk-a.mark)*8);
  g.globalAlpha*=P.fade(f,.05,.78);
  place(g,x,head(v,a),0,(small(v)?.79:1.05)*(v.calmN?1:out(t*6)));
  // 본편에서는 펼쳐진 덮개가 머리 위 기술 이름에 닿기 전에 봉투를 앞으로 기울인다.
  if(!v.skillPreview&&v.H/v.k>170){g.translate(0,1+4*open);g.scale(1,1-.37*open);}
  letter(g,open,0,sheet);g.restore();
});
// 깃촉이 닿은 곳은 원점이다. 바람에 들릴 때만 깃대와 깃촉이 함께 떠오른다.
function quill(g,lite){
  g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(-9,-11,1,-24);
  g.lineTo(1,-17);g.lineTo(3,-19);g.quadraticCurveTo(4,-15,3,-11);
  g.lineTo(5,-13);g.quadraticCurveTo(4,-6,0,1);g.closePath();
  g.lineWidth=2.2;g.strokeStyle=paper;g.stroke();g.fillStyle=ink;g.fill();
  stroke(g,0,3,0,-20,-4,2.4,rose,paper);
  if(!lite)poly(g,gold,[-3,-7,0,-9,3,-9,-1,-5]);
}
// 마지막 편지에서만 그림자 제비가 솟는다. 갈라진 꼬리가 깃촉에 닿았다가 풀린다.
function shadow(g,f){
  var u=out(f),w=14-10*sin(pi*u);
  g.translate(0,-6-20*u);
  g.beginPath();g.moveTo(0,-9);g.lineTo(2,-5);
  g.quadraticCurveTo(7,-w,16,-w);g.quadraticCurveTo(10,-w+4,3,0);
  g.lineTo(5,8);g.lineTo(0,4);g.lineTo(-5,8);g.lineTo(-3,0);
  g.quadraticCurveTo(-10,-w+4,-16,-w);g.quadraticCurveTo(-7,-w,-2,-5);
  g.closePath();g.strokeStyle=paper;g.lineWidth=1.5;g.stroke();g.fillStyle=ink;g.fill();
}
paint('narae_strike',1,function(g,v,a,p,f){
  var lite=small(v),calm=v.calmN,first=!p.last&&!a.big;
  if(p.n!==a.n)return;
  var t=sat((v.gclk-a.at)/a.end),turn=first&&!calm?ramp((t-.25)/.75):0,rise=sin(pi*turn);
  var speed=first?sat(f*4):f;
  g.globalAlpha*=first?1-.18*rise:1-ramp((f-.34)/.66);
  for(var i=0;i<p.hits.length;i++){
    var q=D.ultfx.follow(v,p.hits[i]),s=(q[0]<a.x*16+8?-1:1)*(p.n%2?1:-1);
    var k=calm?0:s*((.6+(i%2-.5)*.45)*(1-2*turn)+.5*sin(turn*2*pi)+.12*sin(14*speed)*(1-speed));
    var x=q[0]+(i%2?1:-1)*rise*5,y=q[1]+4-rise*(16+4*i);
    if(a.big&&!lite){
      var arc=(1-out(f*1.7)),hx=a.x*16+8,hy=head(v,a);
      stroke(g,x+(hx-x)*arc,y+(hy-y)*arc,x,y,s*11*arc,2.6*arc,'#ff749586','#ffe6afcb');
    }
    place(g,x,y,-k,1);
    if(!a.big){
      var size=(lite?.68:.9)*(first?1:1.28);
      g.save();g.scale(size,size);stamp(g,lite?'small':'quill',-6,-26,14,31,quill,lite);g.restore();
    }
    else{
      if(p.last&&!lite){
        g.save();g.scale(.8,.8);shadow(g,f);g.restore();
      }
      var r=p.last?16:11;
      stroke(g,0,-r*1.6,0,r*.55,-4,7,plum,rose);
      poly(g,paper,[1,-r*1.55,-3,-r*.45,1,r*.5,-1,-r*.45]);
    }
    B.spark(g,0,0,(p.last?9:6)*(1-speed),paper,1);
    if(p.last&&!lite&&!a.big)stroke(g,-13,-6,13,3,3,5*(1-speed),rose,paper);
    g.restore();
  }
});
paint('narae_arrive',0,function(g,v,a,p,f,x,y){
  var u=v.calmN?.64:out(f);
  g.globalAlpha*=1-ramp(f);
  place(g,x,y+6,0,1);g.scale(1,.35);
  B.ring(g,0,0,7+u*16,2,pink,1);g.restore();
  if(!small(v))for(var i=-1;i<=1;i+=2){
    place(g,x+i*(6+11*u),y+8-10*sin(f*pi),i*u,.55);quill(g,true);g.restore();
  }
});
// 땅을 떠난 곳에서 접힌 종이가 마지막 판정 뒤 실제로 옮긴 곳까지 한 번에 미끄러져 간다.
D.SKFX.w_narae_x.motion='편지가 제비로 접혀 새 자리로 날아온다';
var solo=M.solo.narae={};
solo.delay=0;solo.span=1.2;
solo.scene=function(g,p){
  if(p.field&&p.field.result)return;
  stroke(g,p.x-11,p.y+5,p.x+11,p.y+5,4,2,rose,paper);
};
function reply(g,v,a,t,lite){
  var x=a.x*16+8,y=head(v,a),dx=a.land[0]-x,dy=a.land[1]-8-y,dir=dx<0?-1:1;
  var u=ramp((t-.2)/.76),fold=ramp(t*3.7),h=sin(pi*u),beat=sin(24*t);
  var cx=x+dx*u+dir*14*h,cy=y+dy*u-16*h;
  if(fold<1){
    place(g,cx,cy,dir*fold*.31,1.05*(1-fold*.65));
    letter(g,1,fold);g.restore();
  }
  if(!fold)return;
  place(g,cx,cy,dir*(-.31+u*.86),fold*(1.18+.22*h-.65*u)*(lite?.7:1));g.scale(dir,1);
  var w=13+9*beat;
  poly(g,ink,[-24,-10,-8,-4,3,-4,6,-7,11,-6,14,-2,18,0,10,1,4,5,-8,4,-24,11,-13,0]);
  poly(g,paper,[3,-2,7,-6,10,-5,12,-1,8,2]);
  poly(g,gold,[12,-2,17,0,12,0]);
  poly(g,pink,[-20,-8,9,0,-20,8,-11,0]);
  poly(g,paper,[12,0,-14,-2,-4,4]);
  poly(g,rose,[4,0,-6,4,-16,w,-3,9]);
  poly(g,ink,[8,-2,-19,-w-2,-8,-1,0,2]);
  poly(g,paper,[7,-2,-16,-w,-8,-3,-2,0]);
  poly(g,'#ffc8bd',[7,-2,-16,-w,-4,-6]);
  oval(g,9,-3.5,1.2,1.2,ink);
  if(!lite){
    stroke(g,-7,1,-34,9+3*beat,6,2.5,rose,pink);
    B.spark(g,-19,-w,3,gold,1);
  }
  g.restore();
}
solo.draw=function(g,p,t,v){
  if(p.post&&p.post.land&&!p.post.cancel&&!v.sim.result)reply(g,v,p.post,t,false);
};
// 자동 절약 중에는 장면을 만들지 않아도 답장은 한 번만 돌려준다.
paint('narae_reply',1,function(g,v,a,p,f){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.post===a;}))return;
  g.globalAlpha*=P.fade(f,.08,.77);reply(g,v,a,f,true);
});
})(DS);
