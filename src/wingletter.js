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
    if(p.a.cancel)return;
    g.save();
    try{fn(g,v,p.a,p,f,x,y);}finally{g.restore();}
  }});
}
// 날개 뿌리, 손목, 깃 끝의 높이를 달리해 바람을 밀 때 끝부터 휘게 한다.
function wing(g,beat,fold,lite){
  var h=-10+9*beat,l=48-19*fold,w=h-16+17*beat+12*fold;
  g.lineJoin='round';g.lineWidth=1.2;g.strokeStyle=pink;g.fillStyle=ink;
  g.beginPath();g.moveTo(2,2);g.quadraticCurveTo(8,h-6,19,h-3);
  g.quadraticCurveTo(l-9,h-2,l,w);
  for(var i=0;i<5;i++){
    var x=l-i*(4+fold),y=w+i*(6-2*beat);
    g.quadraticCurveTo(x-2,y+6,x-13,y+8);
    if(i<4)g.lineTo(x-4-fold,y+6-2*beat);
  }
  g.quadraticCurveTo(10,10,2,2);g.closePath();g.stroke();g.fill();
  g.beginPath();
  for(i=0;i<4;i++){
    g.moveTo(l-i*4-3,w+i*(6-2*beat)+3);
    g.quadraticCurveTo(20,h+5+i*3,5,3);g.lineTo(19,h+3+i*4);
  }
  g.fillStyle=wine;g.fill();
  if(!lite)poly(g,plum,[3,2,13,h,23,h,33,h+1,23,h+5,29,h+6,19,h+9,24,h+11,13,5]);
  stroke(g,3,2,29,h+1,-9,5,rose,paper);
  if(!lite)stroke(g,9,2,25,h+6,3,2.5,rose,gold);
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
  // 여백이 좁은 기술 구경에서도 봉투 윗변은 보이게 하되 그림자와 꽂힌 깃의 자리는 바꾸지 않는다.
  var k=v.k||1,top=(v.cam&&v.cam.y||0)+24+((v.inset&&v.inset.top)||0)/k;
  var room=!v.skillPreview&&v.H/k>170?max(40,126/k):26;
  return max(a.y*16-room,min(top,a.y*16-7));
}
R.start=function(c,big){
  var origin=c.e.from||[c.ux,c.uy],end=c.S.beats[0];
  var a=c.post={x:origin[0],y:origin[1],at:c.V.gclk,mark:c.V.gclk,end:end,n:0,big:big,fin:false,cancel:false};
  c.dim(end+.32).castPose(rose).sfx('swoosh');
  c.fx('narae_wings',{a:a,x:a.x,y:a.y,dur:end+.46});
  if(big)c.fx('narae_letter',{a:a,x:a.x,y:a.y,dur:end+.29});
};
R.cancel=function(c){
  if(c.post)c.post.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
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
    (c.V.scenes||[]).forEach(function(p){
      if(p.qid===c.qid&&p.caster===c.u.id&&p.sk===c.e.sk)p.post=a;
    });
    c.fx('narae_reply',{a:a,x:a.x,y:a.y,x1:c.u.x,y1:c.u.y,dur:1.2});
  }
};
paint('narae_wings',0,function(g,v,a,p,f,x,y){
  var lite=small(v),calm=v.calmN,t=v.gclk-a.at,dt=v.gclk-a.mark;
  var u=calm?1:out(t*5),fold=calm?0:a.fin?ramp(dt*3.4):1-u;
  var beat=calm?-.22:a.fin?sin(10*dt):-.52*cos(8*t)+.45*sin(14*dt)*sat(1-dt*4);
  var cy=a.big?head(v,a):y-9;
  g.globalAlpha*=P.fade(f,.05,.72);
  place(g,x,cy,0,(a.big?1.08:.9)*(lite?.74:1)*(.62+.38*u));
  if(a.big){
    var r=21+2*sin(pi*a.n/5);
    if(!lite)oval(g,0,0,r+4,r+4,'#ffaebb42');
    oval(g,0,0,r,r,gold);oval(g,0,0,r-1,r-1,paper);
    oval(g,0,-3,r-3,r-3,plum);
    if(!lite)for(var j=-1;j<=1;j+=2)B.spark(g,j*17,-15,3+sin(t*13+j),paper,1);
  }
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.translate(a.big?9:1,0);wing(g,beat,fold,lite);g.restore();
  }
  g.restore();
});
paint('narae_letter',1,function(g,v,a,p,f,x){
  var t=v.gclk-a.at,open=v.calmN?0:ramp((t-a.end*.38)*4);
  var sheet=v.calmN?0:sin(pi*ramp((t-.45*a.end)/(.5*a.end)));
  if(a.fin&&!v.calmN&&!(v.fxK<1))g.globalAlpha*=1-ramp((v.gclk-a.mark)*8);
  g.globalAlpha*=P.fade(f,.05,.78);
  place(g,x,head(v,a),0,(small(v)?.79:1.05)*(v.calmN?1:out(t*6)));
  letter(g,open,0,sheet);g.restore();
});
// 깃촉이 닿은 곳은 원점이다. 바람에 들릴 때만 깃대와 깃촉이 함께 떠오른다.
function quill(g,r,lite){
  g.scale(r,r);
  g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(-9,-11,1,-24);
  g.lineTo(1,-17);g.lineTo(3,-19);g.quadraticCurveTo(4,-15,3,-11);
  g.lineTo(5,-13);g.quadraticCurveTo(4,-6,0,1);g.closePath();
  g.lineWidth=1.2;g.strokeStyle=pink;g.stroke();g.fillStyle=ink;g.fill();
  stroke(g,0,3,0,-20,-4,2.4,rose,paper);
  if(!lite)poly(g,gold,[-3,-7,0,-9,3,-9,-1,-5]);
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
    if(!a.big)quill(g,(lite?.62:.82)*(first?1:1.24),lite);
    else{
      var r=p.last?16:11;
      stroke(g,0,-r*1.6,0,r*.55,-4,7,plum,rose);
      poly(g,paper,[1,-r*1.55,-3,-r*.45,1,r*.5,-1,-r*.45]);
    }
    B.spark(g,0,0,(p.last?9:6)*(1-speed),paper,1);
    if(p.last&&!lite)stroke(g,-9,-6,9,3,3,3*(1-speed),rose,paper);
    g.restore();
  }
});
paint('narae_arrive',0,function(g,v,a,p,f,x,y){
  var u=v.calmN?.64:out(f);
  g.globalAlpha*=1-ramp(f);
  place(g,x,y+6,0,1);g.scale(1,.35);
  B.ring(g,0,0,7+u*16,2,pink,1);g.restore();
  if(!small(v))for(var i=-1;i<=1;i+=2){
    place(g,x+i*(6+11*u),y+8-10*sin(f*pi),i*u,.55);quill(g,1,true);g.restore();
  }
});
// 땅을 떠난 곳에서 접힌 종이가 마지막 판정 뒤 실제로 옮긴 곳까지 한 번에 미끄러져 간다.
D.SKFX.w_narae_x.motion='편지가 제비로 접혀 새 자리로 날아온다';
var solo=M.solo.narae={};
solo.delay=0;solo.span=1.2;
solo.scene=function(g,p){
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
  if(p.post)reply(g,v,p.post,t,false);
};
// 자동 절약 중에는 장면을 만들지 않아도 답장은 한 번만 돌려준다.
paint('narae_reply',1,function(g,v,a,p,f){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.post===a;}))return;
  g.globalAlpha*=P.fade(f,.08,.77);reply(g,v,a,f,true);
});
})(DS);
