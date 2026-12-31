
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

  if(!v.skillPreview&&v.H/v.k>170){g.translate(0,1+4*open);g.scale(1,1-.37*open);}
  letter(g,open,0,sheet);g.restore();
});

function quill(g,lite){
  g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(-9,-11,1,-24);
  g.lineTo(1,-17);g.lineTo(3,-19);g.quadraticCurveTo(4,-15,3,-11);
  g.lineTo(5,-13);g.quadraticCurveTo(4,-6,0,1);g.closePath();
  g.lineWidth=2.2;g.strokeStyle=paper;g.stroke();g.fillStyle=ink;g.fill();
  stroke(g,0,3,0,-20,-4,2.4,rose,paper);
  if(!lite)poly(g,gold,[-3,-7,0,-9,3,-9,-1,-5]);
}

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

paint('narae_reply',1,function(g,v,a,p,f){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.post===a;}))return;
  g.globalAlpha*=P.fade(f,.08,.77);reply(g,v,a,f,true);
});
})(DS);


(function(D){
'use strict';
var R=D.sunsetbow={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var line=B.line,sat=B.sat,sin=Math.sin,cos=Math.cos,min=Math.min,max=Math.max;
var ink='#301731',wine='#892239',red='#eb3031',fire='#ff782c',gold='#ffcd4c',hot='#fff9ce',sea='#2b295e';

function center(lo,hi){return hi-lo===4?(lo+hi)/2:lo===0?hi-2:lo+2;}
R.start=function(c,big){
  var l=Infinity,r=-Infinity,t=l,b=r,v=c.V;
  c.tiles.forEach(function(z){l=min(l,z[0]);r=max(r,z[0]);t=min(t,z[1]);b=max(b,z[1]);});
  var x=c.tiles.length?center(l,r):c.cx,y=c.tiles.length?center(t,b):c.cy;
  var a=c.dusk={big:big,x:x,y:y,ox:16*(c.ux-x),oy:16*(c.uy-y)-6,
    n:0,fin:false,cancel:false,at:v.gclk,fall:c.e.fall||c.S.fall.delay,hits:[]};
  a.sign=a.ox>0?-1:1;
  a.fork=[16*max(0,min(1.4,x-l)),0,16*max(0,min(1.4,r-x))];
  var dur=a.fall+(c.S.beats||[0])[0];
  c.dim(a.fall).castPose(gold).sfx('ready');
  if(!c.calm)c.pose('back',a.fall*.51,3);
  c.at(a.fall*.30,function(){if(!a.cancel&&!a.n)c.sfx('arrow');});
  c.fx('nol_signal',{x:x,y:y,x1:c.ux,y1:c.uy,a:a,dur:dur+1.04});
  c.fx('nol_flight',{x:x,y:y,x1:c.ux,y1:c.uy,a:a,dur:dur+.59});
};
R.land=function(c,last){
  var a=c.dusk;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];
  if(a.n===1)a.lit=a.mark;
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([16*(x-a.x),16*(y-a.y)]);},13);
  c.light(a.x,a.y,last?36:27,fire,.55,.22).shake(last?.25:.12).stop(last?.052:.025);
  if(a.big&&last)c.fx('nol_wing',{x:a.x,y:a.y,a:a,qid:c.qid,dur:1.26});
  if(last)c.boom('boom');else c.sfx(a.n===1?'fire':'swoosh');
};
R.cancel=function(c){
  if(c.dusk)c.dusk.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function paint(name,z,fn){
  D.skfx.kind(name,{L:z,draw:function(g,p,f,time,v,x,y){
    var a=p.a;if(a.cancel)return;
    var dt=v.gclk-a.mark,top=y-((v.cam||{}).y||0);
    g.save();
    try{
      g.translate(x,y);
      fn(g,a,v.gclk-a.at,dt,v.calmN,v.lite||v.lowFx||v.fxK<1||v.calmN,top);
    }finally{g.restore();}
  }});
}

function blaze(g,x,y,w,h,t){
  place(g,x,y,0,1);g.scale(w,h);
  var k=.26*sin(t),j=.09*cos(t*1.6);
  g.beginPath();g.moveTo(-.78,0);g.quadraticCurveTo(-1.2,-.22,-.72,-.68);
  g.lineTo(-.41,-.42);g.quadraticCurveTo(.12,-.71,k-.16,-1);
  g.quadraticCurveTo(.84+k,-.69,.58,-.33);g.lineTo(.98,-.57);
  g.quadraticCurveTo(1.17,-.21,.72,0);g.closePath();g.fillStyle=red;g.fill();
  poly(g,fire,[-.7,0,-.78,-.39,-.5,-.26,.14+k*.7,-.81,.45,-.53,.38,-.2,.86,-.35,.59,0]);
  poly(g,gold,[-.47,0,-.56,-.21,-.32,-.14,j,-.58,.49,-.23,.41,0]);
  poly(g,hot,[-.28,0,-.15,-.25,.02,-.15,.21,-.32,.31,0]);
  g.restore();
}
function bow(g,q,big){
  var pull=1-ramp((q-.24)/.11),k=ramp(q/.24)*pull,tip=-3-6*k;
  g.globalAlpha*=1-ramp((q-.31)*5);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    line(g,-1-10*k,0,tip,17,1.1,hot,.95);
    g.beginPath();g.moveTo(5,0);g.quadraticCurveTo(7,7,tip,15);g.lineTo(tip+2,19);
    g.lineTo(tip-3,16);g.quadraticCurveTo(1,6,1,0);g.fillStyle=wine;g.fill();
    g.strokeStyle=ink;g.lineWidth=1.1;g.stroke();
    stroke(g,4,0,tip,15,-5,2.7,big?fire:red,gold);
    poly(g,gold,[tip-3,16,tip+3,13,tip+2,20,tip,17]);
    if(big)stroke(g,3,5,tip+8,23,-7,5,red,gold);
    g.restore();
  }
  g.fillStyle=gold;g.fillRect(1,-3,5,6);
}
function arrow(g,t,lite){
  if(!lite)B.glow(g,-3,0,11,fire,.96);
  poly(g,ink,[-22,-1.55,-2,-1.55,-2,1.55,-22,1.55]);
  line(g,-21,0,-3,0,1.3,gold,1);
  poly(g,red,[-23,0,-26,-4,-18,-3,-15,0,-18,3,-26,4]);
  line(g,-25,0,-15,0,1,hot,1);
  place(g,-2,0,-Math.PI/2,1);blaze(g,0,0,4.5,13+sin(t),t);g.restore();
  poly(g,ink,[-7,-4,2,0,-7,4,-5,0]);
  poly(g,hot,[-5,-2.4,2,0,-5,2.4,-3,0]);
}

function shoot(g,a,q,t,small,top){
  var h=max(8,min(35,top+a.oy*.5-13)),dx=-a.ox,dy=-a.oy;

  var bowSide=17*a.sign*sat(1-Math.abs(dx)/30);
  var ang=Math.atan2(dy-4*h,dx+4*bowSide),pull=ramp(q/.24)*(1-ramp((q-.24)/.11));
  var u=sat((q-.35)/.65),x=a.ox+(21-10*pull)*cos(ang),y=a.oy+(21-10*pull)*sin(ang);
  if(q<.51){place(g,a.ox,a.oy,ang,1);bow(g,q,a.big);g.restore();}
  var fork=a.big&&u>.34?1:0;
  for(var j=-fork;j<=fork;j++){
    var side=a.fork[j+1]*j,F=sat((u-.34)/.66);
    var X=x*(1-u)+4*bowSide*u*(1-u)+side*F*F,Y=y*(1-u)-4*h*u*(1-u);
    var A=Math.atan2(-y-4*h*(1-2*u),-x+4*bowSide*(1-2*u)+side*2*F/.66);
    if(j&&(!F||!side))continue;
    if(u&&!small){
      var o=max(j?.34:0,u-.45),k=sat((o-.34)/.66),r=x*(1-o)+4*bowSide*o*(1-o)+side*k*k,s=y*(1-o)-4*h*o*(1-o);
      g.beginPath();g.moveTo(r,s);g.quadraticCurveTo((r+X)*.5+(2*bowSide-side/(2*.66*.66))*(u-o)*(u-o),(s+Y)*.5-2*h*(u-o)*(u-o),X,Y);
      g.lineWidth=j?2.3:4.4;g.strokeStyle='#ff492b9e';g.stroke();g.lineWidth=1;g.strokeStyle=gold;g.stroke();
    }
    place(g,X,Y,A,j?.66*out(F*2):1);arrow(g,t,small);g.restore();
  }
}
paint('nol_flight',1,function(g,a,t,d,calm,small,top){
  if(!a.n){
    shoot(g,a,calm?.21:t/a.fall,calm?0:t*20,small,top);
    return;
  }
  var q=sat(d/(a.fin?.44:.35)),u=calm?.32:out(q);
  if(q===1)return;
  g.globalAlpha*=1-ramp((q-.48)*2);
  for(var i=0;i<a.hits.length;i++){
    var pt=a.hits[i];
    place(g,pt[0],pt[1]+4,0,1);
    for(var s=-1;s<=1;s+=2){
      var w=a.n===2?9:5,h=a.fin?14:9;
      stroke(g,s*2,2,s*(4+w*u),-h*u,s*6,a.fin?3.8:2.6,red,gold);
      if(!small&&a.fin&&a.hits.length<4)B.spark(g,s*(5+w*u),-h*u,3,hot,1-q);
    }
    B.spark(g,0,-4,(a.fin?11:7)*(1-u),hot,1);
    g.restore();
  }
});

function beacon(g,d,t,small,calm){
  var lift=calm?1:out(d*6),h=(29+3*sin(t*11))*lift;
  if(!small)B.glow(g,0,-21,39,fire,.69);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,1,0,-17,9,-17,15,-1,16,4,0,4]);
    poly(g,s>0?'#683445':'#aa4b3b',[0,1,0,-16,7,-16,13,1]);
    stroke(g,0,-9,10,-9,1,2,ink,fire);
    line(g,7,-15,12,2,1.3,gold,1);
    poly(g,ink,[0,-13,10,-13,16,-23,11,-20,0,-20]);
    poly(g,gold,[0,-16,9,-16,14,-21,10,-15,0,-15]);
    if(!small){
      line(g,9,-13,17,-10,1.3,gold,1);
      poly(g,red,[13,-12,17,-11,19,-1+sin(8*t),16,-4,14,-2]);
      B.spark(g,15,-11,3,hot,1);
    }
    g.restore();
  }
  g.fillStyle=ink;g.fillRect(-3,-12,6,13);
  g.fillStyle=gold;g.fillRect(-1.5,-10,3,10);
  blaze(g,0,-19,12,h,14*t);
  if(!small)for(var i=0;i<12;i++){
    var f=(t*1.31+i*.37)%1;
    B.spark(g,(10+4*f)*sin(13*i+f*2)+5*f,-16-f*37,1.85,i%2?hot:gold,(1-f)*lift);
  }
}
function vessel(g,t,open,small){
  var wave=sin(t*9);
  g.rotate(.06*wave);
  for(var i=0;i<2;i++){
    place(g,7-12*i,-7,.04*wave,i?1:.69);
    line(g,0,2,0,-26,1.7,ink,1);
    poly(g,gold,[0,-26,-8,-26+wave,-6,-24,-10,-22+wave,0,-23]);
    var w=7+wave*.83,h=3+17*open;
    g.translate(0,-22);
    g.beginPath();g.moveTo(-6,2);g.lineTo(5,0);g.quadraticCurveTo(w+6,h*.5,w,h-2);
    g.lineTo(-9,h+1);g.quadraticCurveTo(-5,h*.5,-6,2);g.closePath();
    g.fillStyle=red;g.fill();g.lineWidth=1;g.strokeStyle=ink;g.stroke();
    poly(g,wine,[-6,2,-3,1,-1,h,-8,h]);
    stroke(g,-4,2,6,0,0,2,gold,hot);
    if(!small)for(var j=1;j<4;j++){
      var y=h*j/4;
      stroke(g,-6-j*.45,y+1,w+1,y-2,2,1.7,ink,fire);
    }
    g.restore();
  }
  poly(g,ink,[-23,-12,-11,-7,11,-7,23,-13,16,-2,9,1,-15,1]);
  poly(g,'#76253d',[-16,-7,3,-5,15,-8,12,-2,-12,-2]);
  stroke(g,-22,-11,22,-12,11,2,gold,hot);
  for(i=-2;i<=2;i++)oval(g,i*5,-3.7,1,1,gold);
  stroke(g,-31,2,24,-1,2,2,fire,hot);
}

function sunset(g,a,d,t,small,calm){
  var open=calm?1:out(t*4.3),sink=a.fin?(calm?1:ramp(d*2)):0;
  var sun=17-3*open,sy=-10+13*sink,i,j;
  var speed=calm?0:t;
  g.scale(a.sign,1);g.translate(0,-11);
  if(!small){
    var glow=g.createRadialGradient(0,-5,5,0,-5,61);
    glow.addColorStop(0,gold);glow.addColorStop(.45,'#fe6940f2');glow.addColorStop(.75,'#b929679e');glow.addColorStop(1,'#67154f00');
    g.save();g.scale(1,.77);g.fillStyle=glow;g.fillRect(-61,-66,122,122);g.restore();
  }
  g.save();g.beginPath();g.rect(-66,-50,132,50);g.clip();
  oval(g,sun,sy,21,21,gold);oval(g,sun,sy,19,19,hot);
  for(i=0;i<4;i++){
    var x=i%2?-28:27,k=-6-5*i;
    stroke(g,x-21+3*speed,k,x+22,k-.3,-.5,2.3,fire,gold);
  }
  for(j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    poly(g,wine,[10,0,28,-9,31,-8,42,-14,57,0]);
    poly(g,ink,[14,0,36,-6,38,-4,49,-8,60,0]);
    g.restore();
  }
  g.restore();
  poly(g,sea,[-61,0,61,0,36,13,40,14,18,23,-24,23,-41,16,-34,15]);
  line(g,-59,0,59,0,1.6,gold,1);
  for(i=0;i<(small?6:13);i++){
    var f=i/(small?6:13),dx=sun*(1-f)+4*sin(i*7+speed*6),w=13-f*9+3*cos(i*21+speed*5);
    stroke(g,dx-w,1+f*22,dx+w,1+f*22,0,2.2,fire,i%3?gold:hot);
    if(!small)stroke(g,-44+16*f,f*16+2,-24+12*f,f*16+2,sin(i),1.25,'#634785','#e46f80');
  }
  var travel=calm?.5:sat(t/2);
  place(g,-32+31*travel,2+travel*3+sin(9*speed),0,.79+.22*travel);
  vessel(g,speed,a.n>1?calm?1:out(d*4+(a.fin?1:0)):.21,small);g.restore();
}
paint('nol_signal',0,function(g,a,t,d,calm,small,top){
  if(!a.n)return;
  var age=t+a.at-a.lit,u=calm?1:out(age*6);
  var fade=a.fin?1-ramp((d-.41)*1.95):1;

  var fit=max(.55,min(1,(top-3)/55));
  g.save();
  g.globalAlpha*=fade*(.44+.56*u);
  g.scale(.37+.63*u,fit);
  if(a.big)sunset(g,a,d,age,small,calm);
  else beacon(g,d,calm?0:age,small,calm);
  g.restore();
  if(calm)return;

  var q=sat(d/.54);
  if(q<1)for(var j=-1;j<=1;j+=2){
    var x=j*(9+31*out(q)),y=6+4*sin(q*5);
    place(g,x,y,.31*j,1-q*q);blaze(g,0,0,5,(a.n===2?24:15)*(1-.7*q),t*15+j);g.restore();
    stroke(g,j*6,6,x,y,11*j,5*(1-q),red,gold);
  }
  if(a.big&&a.fin&&!small)for(var i=-3;i<=3;i++){
    var f=out(d*1.43);
    B.spark(g,i*15*f,4-16*sin(Math.PI*f),4,hot,sat(d*4)*sat((.91-d)*6));
  }
});

D.skfx.kind('nol_wing',{L:0,draw:function(g,p,f,time,v,x,y){
  if(p.a.cancel||!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var t=sat((f-.38)/.62);
  if(!t)return;
  place(g,x+p.a.sign*(t*16-9),y-16-22*t,-.17*p.a.sign,out(4*t));
  g.globalAlpha*=P.fade(t,.22,.73);
  for(var s=-1;s<=1;s+=2){
    var flap=9*cos(10*t);
    stroke(g,0,0,19*s,flap-9,-s*7,9,red,gold);
    stroke(g,0,1,15*s,flap-4,-s*6,4,fire,hot);
    stroke(g,0,1,5*s,17,4*s,4,fire,gold);
  }
  poly(g,gold,[0,8,-4,-3,0,-8,4,-4,2,-3]);B.spark(g,0,0,5,hot,1);
  g.restore();
}});

M.solo.nol.scene=function(g,p){
  if(p.t>=p.fall)return;
  var u=1-ramp(p.t/p.fall);
  for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y+5,p.x+s*21*u,p.y-17*u,s*15,5*u,red,gold);
};
})(DS);


(function(D){
'use strict';
var N=D.nightbloom={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,min=Math.min,max=Math.max;
var ink='#191432',jade='#176158',mint='#81ffc5',gold='#ffbc50',cream='#fff7be',ivory='#fffdf4',rose='#ff86ac',lilac='#b7a1ff';
function spare(v){return v.lite||v.lowFx||v.calmN||v.fxK<1;}
function live(v,id,side){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===side&&v.onScreen(w.x,w.y)?w:null;
}
N.start=function(c,big){
  var v=c.V,beats=c.S.beats,end=beats[beats.length-1];
  var a=c.garden={id:c.u.id,side:c.u.side,sign:c.u.face<0?-1:1,big:big,at:v.gclk,mark:v.gclk,
    marks:[],ids:[],n:0,fin:false,cancel:false};
  c.dim(.31).castPose(mint).sfx('chant');

  c.fx('lilyBough',{a:a,dur:end+.74});
  c.fx('petalRain',{a:a,dur:end+.74});
};
N.tap=function(c,last){
  var a=c.garden;
  a.mark=c.V.gclk;a.marks.push(a.mark);a.n++;a.fin=last;
  a.ids=c.ids||[];
  if(last){
    c.boom('heal');
    if(a.big)c.fx('lilyWing',{a:a,dur:1.05,qid:c.qid});
  }
  else if(a.big&&a.n===1)c.sfx('shield');
  else c.sfx('runeTick');
};
N.cancel=function(c){
  if(c.garden)c.garden.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function leaf(g,x,y,r,l,w,lite){
  place(g,x,y,r,1);
  stroke(g,0,0,l,0,-l*.19,w,jade,mint);
  if(!lite)stroke(g,0,0,l*.84,-2,-l*.14,1.5,'#29bf87',cream);
  g.restore();
}
function petal(g,x,y,r,z,c){
  place(g,x,y,r,z);
  g.fillStyle=c;g.beginPath();g.moveTo(0,4.5);g.bezierCurveTo(-6,-1,-2,-6,0,-3);
  g.bezierCurveTo(3,-6,4,.6,0,4.5);g.fill();
  stroke(g,0,4,-.6,-2,-1,1.5,c,ivory);g.restore();
}
function gleam(g,x,y,r){
  poly(g,cream,[x-r,y,x-.2*r,y-.2*r,x,y-1.5*r,x+.2*r,y-.2*r,x+r,y,x+.2*r,y+.2*r,x,y+1.5*r,x-.2*r,y+.2*r]);
}

function bell(g,q,swing,lit,big,lite){
  g.rotate(swing);
  stroke(g,0,-1,0,7,-1,1.9,jade,mint);
  g.translate(0,4);
  if(!lite&&lit)B.glow(g,0,10,19,big?gold:rose,.67*q);
  g.scale(.48+.52*q,.77+.23*q);
  var w=4+4*q;
  oval(g,0,10,w,2.5,lit?gold:'#67568f');
  if(lit){
    place(g,0,7,swing*.75,q);
    stroke(g,0,0,0,9,0,2.1,gold,cream);
    oval(g,0,8,1.7,2.2,cream);
    if(!lite)gleam(g,0,8,2.6);
    g.restore();
  }
  var c=lit?(big?ivory:'#ffe6eb'):'#967dca';
  if(!lite&&lit){
    c=g.createLinearGradient(-7,1,7,11);
    c.addColorStop(0,big?lilac:rose);c.addColorStop(.46,ivory);c.addColorStop(1,big?'#ffda82':'#fb8da6');
  }
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(-7,0,-4,7,-w,11);
  g.quadraticCurveTo(-w*.53,8,0,12);g.quadraticCurveTo(w*.55,8,w,11);
  g.bezierCurveTo(4,7,7,0,0,0);
  g.lineWidth=.94;g.strokeStyle=lit?cream:ink;g.stroke();g.fillStyle=c;g.fill();
  if(!lite)stroke(g,0,1,-2,10,3,2.4,lit?ivory:lilac,lit?cream:ivory);
  stroke(g,-5,2,4,1,-4,3,jade,mint);
}
function bough(g,a,v,t,side,rise){
  var lite=spare(v),calm=v.calmN,big=a.big,u=calm?1:.16+.84*out(t*3.35);
  var sway=calm?0:sin(4*t)*1.65+sin(11*t)*sat(1-2*t)*3;
  var base=big?-62:-51,span=big?60:87;

  function x(q){return base-10*q+(span+10+sway)*q*q;}
  function y(q){return 5-(134+rise*2)*q+((big?76:84)+rise)*q*q;}
  g.save();g.scale(side,1);
  g.beginPath();g.moveTo(base,5);g.quadraticCurveTo(base-5*u,5-(67+rise)*u,x(u),y(u));
  g.lineWidth=3.7;g.strokeStyle=ink;g.stroke();
  g.lineWidth=2.1;g.strokeStyle='#4bb997';g.stroke();
  g.lineWidth=.82;g.strokeStyle='#e2ffae';g.stroke();

  if(u>.92){
    var r=out((u-.92)*12.5);
    place(g,x(u),y(u),0,r);
    if(!big)leaf(g,0,0,-.23,18,6,lite);
    oval(g,0,0,2.3,2.3,ink);oval(g,0,0,1.64,1.64,gold);
    gleam(g,0,0,a.fin?4:2.3);g.restore();
  }
  for(var j=0;j<3;j++){
    var s=j===1?1:-1;
    leaf(g,base,5,-1.5+s*(.26+j*.25)+sway*.027,(j===0?35:23)*u,9*u,lite);
  }
  for(var i=0;i<3;i++){
    var b=.5+i*.23;
    if(u<=b)continue;
    var grow=out((u-b)*8),k=big?2*i+(side===a.sign?0:1):i;
    var lit=k<a.n,d=lit?t-(a.marks[k]-a.at):0,q=lit?(calm?1:out(d*4.7)):0;
    var swing=calm?0:.085*sin(6*t+i)+.36*sin(d*17)*sat(1-d*1.6);
    if(i<2)leaf(g,x(b),y(b),-2.39+.23*i,13*grow,6*grow,lite);
    place(g,x(b),y(b),0,grow*(big?.94:1.13));
    bell(g,q,swing,lit,big,lite);g.restore();
  }
  g.restore();
}
function canopy(g,a,v,t){
  var w=live(v,a.id,a.side);if(!w)return;
  var x=w.x*16+8,y=w.y*16+8,cam=v.cam||{},left=cam.x||0,top=cam.y||0;
  var width=v.W/v.k||176,margin=a.big?82:69;

  var scale=min(1,width/(margin*2),max(.64,(y-top)/70)),pad=scale*margin;
  g.translate(max(left+pad,min(left+width-pad,x)),max(y,top+69*scale));g.scale(scale,scale);
  if(!spare(v)){
    place(g,0,-28,0,1);g.scale(1.57,.85);
    B.glow(g,0,0,60,a.big?'#271854':'#412049',.88);g.restore();
  }
  var rise=min(28,max(0,y-top-70));
  bough(g,a,v,t,a.sign,rise);
  if(a.big)bough(g,a,v,t,-a.sign,rise);
  if(spare(v))return;

  for(var i=0;i<(a.big?10:12);i++){
    var h=(t*.84+i*.31)%1;
    g.save();g.globalAlpha*=sin(h*pi);
    petal(g,(i*43%112)-56+6*sin(h*7+i),-42-rise+(57+rise)*h,h*5+i,.52+.3*Math.abs(cos(h*6+i)),i%2?rose:ivory);
    g.restore();
  }
}
function garden(g,a,v,t,d){
  var lite=spare(v),calm=v.calmN,q=calm?1:out(d*3.2);
  g.globalAlpha*=a.fin?1-ramp(d*2.2):1;
  for(var i=0;i<a.ids.length;i++){
    var w=live(v,a.ids[i],a.side);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+15;
    place(g,x,y,0,1);

    var r=calm?8:7+3*q;
    g.beginPath();g.ellipse(0,0,r,r*.38,0,0,2*pi);
    g.fillStyle='#29194261';g.fill();g.lineWidth=.71;g.strokeStyle=a.big?'#8afed6b3':'#f18fb5d6';g.stroke();
    for(var s=-1;s<=1;s+=2){
      var angle=s*(.48+q*.64);
      stroke(g,0,3,s*r,-3,-4*s,2.1,jade,mint);
      petal(g,r*s,-3-2*q,angle,.66,a.big?cream:rose);
      if(!lite){
        var h=sat(d*2.44),px=s*(r+3*sin(pi*h)),py=-24+20*h*h;
        if(h<1){
          stroke(g,px,py-6*h,px,py,s,1.6,gold,cream);
          gleam(g,px,py,2.4);
        }
      }
    }
    if(!calm){
      g.globalAlpha*=1-ramp((d-.05)*3.4);
      gleam(g,0,4,4);
    }
    g.restore();
  }
}
function paint(key,L,fn){
  D.skfx.kind(key,{L:L,draw:function(g,p,f,time,v){
    var a=p.a;if(a.cancel||!a.n)return;
    var t=v.gclk-a.at,d=v.gclk-a.mark;
    g.save();
    try{
      if(a.fin&&key!=='lilyWing')g.globalAlpha*=1-ramp((d-.35)/.36);
      fn(g,a,v,t,d,p);
    }finally{g.restore();}
  }});
}
paint('lilyBough',0,canopy);
paint('petalRain',1,garden);
function roots(g,p){
  var q=out(p.t*3.2);
  var x=p.x,y=p.y+6;
  for(var s=-1;s<=1;s+=2){
    stroke(g,x,y,x+s*q*22,y+1,8*s,2.6,jade,mint);
    stroke(g,x+s*8*q,y+3,x+s*27*q,y-4,5*s,2.2,jade,mint);
  }
}
function moth(g,t,lift){
  place(g,16*lift+7*sin(lift*6),-42*lift,.37*cos(lift*6),out(lift*5));
  g.scale(.34+.66*Math.abs(cos(16*t)),1);
  for(var k=-1;k<=1;k+=2){
    petal(g,k*4,-3,k*.75,1.24,lilac);petal(g,k*3,1,k*2.17,.84,cream);
    oval(g,k*5,-4,1.28,1.28,ivory);
  }
  oval(g,0,-1,1,3,ink);g.restore();
}

paint('lilyWing',1,function(g,a,v,t,d,p){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var w=live(v,a.id,a.side);if(!w)return;
  var f=sat((d-.03)/1.02);
  g.translate(w.x*16+20,w.y*16+6);
  g.globalAlpha*=P.fade(f,.15,.74);
  moth(g,f,ramp((f-.1)*1.15));
});

function butterflies(g,p,t,v){
  for(var i=0;i<p.targets.length;i++){
    var z=p.targets[i],w=live(v,z.id,p.side);if(!w)continue;
    var s=z.x<p.x?-1:1,q=out(3.7*t),lift=ramp((t-.29)*1.45);
    place(g,z.x,z.y+9,0,1);g.scale(s,1);
    var x=12*q,y=-11*q;
    stroke(g,0,0,x,y,6,3,jade,mint);
    leaf(g,8,-2,-.42,14*q,5,false);
    place(g,x,y,.5*q,q);
    B.glow(g,0,0,14,rose,.68);
    for(var j=0;j<5;j++){
      g.rotate(pi*.4);petal(g,0,-4,0,.85,j%2?ivory:'#ffbcd6');
    }
    oval(g,0,0,2.5,2.5,gold);gleam(g,0,0,2.5);g.restore();
    if(lift>0){
      g.translate(x,y);moth(g,t,lift);
    }
    g.restore();
  }
}
M.solo.onyu={scene:roots,draw:butterflies,delay:.03,span:1.02,floor:0};
D.SKFX.w_onyu_x.motion='동료 발밑에 꽃이 피고 나비가 날아오른다';
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,rect=P.rect,B=D.stellar.brush;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,out=P.out,ramp=P.ramp;
var red='#d33924',sun='#ff6e32',ink='#15223b',lake='#246078',jade='#47acaa';
var rice='#fff6cd',gold='#ffc44c',wax='#8e251e',sin=Math.sin,stamp=P.stamps(true);

function charm(g){
  rect(g,-4.6,-9.5,9.2,19,ink);rect(g,-4,-9,8,18,gold);
  rect(g,-3.4,-8.4,6.8,15,'#fff088');
  rect(g,-3,-8,6,.8,rice);
  poly(g,wax,[-3,-5,0,-7.4,3,-5,1,-5,2,-3,0,-4,-2,-3,-1,-5]);
  poly(g,red,[-1,-4,1,-4,0,-2,3,-1,0,1,2,1,-1,6,0,2,-3,2,0,-.6,-2,-1]);
  rect(g,-3,6,6,1.5,red);
  poly(g,rice,[4,5,4,9,0,9]);
}
function paper(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'paper',-5,-10,10,20,charm);g.restore();
}

function panel(g,j){
  var x=14*j-42;
  rect(g,0,-21,14,42,ink);rect(g,.6,-20.2,12.8,40.4,'#b97934');
  g.beginPath();g.rect(1,-18,12,36);g.clip();g.translate(-x,0);
  rect(g,x,-18,14,36,j%2?'#eec785':rice);
  oval(g,10,-9,6.2,6.2,red);
  poly(g,'#7bb4af',[-43,7,-38,-6,-29,1,-17,-15,-8,-5,-4,-10,7,1,19,-3,31,-12,42,0,42,17,-43,17]);
  poly(g,lake,[-43,-3,-37,3,-31,-5,-21,5,-12,-8,0,9,16,3,23,-6,28,0,36,-9,42,-6,42,19,-43,19]);
  poly(g,ink,[-43,1,-32,8,-24,4,-15,10,-8,7,-1,14,18,8,33,-3,43,4,43,18,-43,18]);
  stroke(g,-39,-4,-5,-4,2,1.8,'#cce6cd',rice);
  stroke(g,1,0,36,-3,4,2,gold,rice);
  poly(g,jade,[-30,18,-1,14,-12,13,15,9,-5,13,9,14,-4,18]);
  rect(g,30,7,5,6,red);rect(g,31,9,3,1,rice);rect(g,32,8,1,4,rice);
}
function mark(g,h,t,fin,calm){
  var k=calm?1:out(t/.17);
  place(g,h[0]+5,h[1]+4,-.19,fin?1.5-.5*k:.72);
  g.globalAlpha*=1-ramp((t-.09)/.23);
  rect(g,-5,-5,10,10,wax);rect(g,-4,-4,8,8,red);
  rect(g,-3,-3,6,1,rice);rect(g,-2,-2,1,5,rice);rect(g,-1,0,4,1,rice);rect(g,2,-1,1,4,rice);
  if(fin&&!calm)B.spark(g,-4,-4,11*(1-k),rice,.8);
  g.restore();
}
function mist(g){
  for(var i=-1;i<=1;i++){
    oval(g,i*7,i*i*2,7,5,lake);oval(g,i*7,i*i*2-1,6.4,4.5,'#b5e7dc');
    stroke(g,i*7-6,1,i*7+5,0,-6,2,jade,rice);
  }
  stroke(g,-26,5,21,2,-2,3,jade,rice);
}

function flame(g){
  poly(g,wax,[0,6,-6,1,-8,-7,-4,-4,-3,-12,1,-7,5,-17,5,-6,9,-9,6,2]);
  poly(g,sun,[0,5,-5,1,-6,-4,-2,-2,-2,-9,1,-5,4,-12,4,-3,7,-6,5,1]);
  poly(g,gold,[0,4,-4,-2,-1,-1,0,-6,2,-2,4,-4,3,1]);
  poly(g,rice,[-3,1,0,0,1,-4,2,1,4,2,0,3]);
}
function blaze(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'fire',-10,-18,20,25,flame);g.restore();
}

function rain(g,a,t,d,calm,small){
  if(calm&&a.fin&&d>=.25)return;
  var n=small?5:9,end=a.plan[a.plan.length-1],first=a.plan[a.big?2:0];
  var i,j,x,y,r,k,u,b,base=g.globalAlpha;
  for(i=0;i<2*n;i++){
    j=i%n;
    var back=i<n,ang=(j+(back?.23:.72))*Math.PI/n;
    x=42*Math.cos(ang)*a.dir;y=(back?-20:23)*sin(ang)+4*sin(7*i);
    var start=(back?0:first*.64)+(j*5%7)*.03,land=(back?first:end-.03)-.015*(j*3%7);
    u=calm?1:B.sat((t-start)/(land-start));
    if(u<=0)continue;
    var drift=sin(8*u+i*2.5),air=1-u;
    b=a.fin&&!calm?B.sat((d-.018*(i%5))/.28):0;
    r=.38*sin(4*i);k=1+.13*sin(i*2);
    if(b>0){
      if(b<1){
        g.globalAlpha=base*(1-ramp(b));
        blaze(g,x*(1+.23*b),y-9*b,x*.017,k*(.5+.7*out(b)));
      }
      continue;
    }
    g.globalAlpha=base*(calm?.8*(a.fin?1-ramp(d/.25):1):ramp(u*6));
    place(g,x+air*(9*drift+x*.36),y-(a.low?36:67)*air,r+air*drift,k);
    g.scale(.74+.26*Math.cos(7*u+i)*air+.26*u,1-.45*ramp((u-.82)/.18));
    if(!small&&air>.14)rect(g,-.6,-19,1.2,11,gold);
    stamp(g,'paper',-5,-10,10,20,charm);g.restore();
  }
  g.globalAlpha=base;
  if(!a.big)return;

  u=calm?1:ramp((t-.18)/.55);
  if(!u)return;
  x=a.dir*(48-12*u);y=a.low?30:-27-43*(1-u);
  if(!a.fin){
    place(g,x,y,a.dir*(.6-.46*u),2.9*u);charm(g);g.restore();
  }else if(!calm&&d<.36){
    u=out(d/.36);
    for(i=-1;i<=1;i+=2){
      place(g,x+i*16*u,y-8*u,i*u,.99);
      g.globalAlpha*=1-ramp(d/.36);
      g.scale(i,1);blaze(g,0,12,.6,1.8+.62*u);
      g.restore();
    }
  }
}
X.kind('foldingscreen',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compactCast(v);
  var i,u,r,b,base=g.globalAlpha;
  g.save();
  try{
    g.translate(x,y);
    if(a.big){
      g.save();
      g.translate(0,a.low?62:-6);
      g.globalAlpha*=.94*(a.fin?1-ramp((d-.19)/.28):1);
      for(i=0;i<a.n;i++){
        u=calm?1:out((v.gclk-a.times[i])/.14);
        var j=a.dir===1?i:5-i,fold=j%2?2:-2;
        g.save();g.translate(14*j-42,fold-26);g.transform(.1+.9*u,-fold/7,0,1,0,0);
        stamp(g,j,0,-21,14,42,panel,j);
        if(i===a.n-1&&d<.13)rect(g,0,-21,1.8,42,gold);
        g.restore();
      }
      g.restore();

      if(a.n&&!small&&d<.21){
        b=(14*a.n-49)*a.dir;
        g.globalAlpha=base*(1-ramp(d/.21));
        stroke(g,b,a.low?21:-47,b*.72,10,-9*a.dir,3,red,rice);
        g.globalAlpha=base;
      }
    }
    rain(g,a,t,d,calm,small);
    if(a.n){
      for(i=0;i<a.hits.length;i++)mark(g,a.hits[i],d,a.fin,calm);
    }
    if(!a.fin)return;

    u=out(d/.31);
    if(!small){
      for(i=-1;i<=1;i+=2){
        r=18+u*28;
        g.globalAlpha=base*(1-ramp(d/.36));
        stroke(g,0,4,i*r,-5,20*i,5,wax,gold);
        stroke(g,i*r,0,i*(r+6),-17,6*i,3,red,rice);
      }
    }
    var z=M.visibleCaster(v,a);
    if(a.jump&&z){
      g.globalAlpha=base*(1-ramp((d-.23)/.37));
      place(g,(z.x-a.x)*16,(z.y-a.y)*16+5,0,calm?.65:.63+.48*u);
      stamp(g,'mist',-27,-7,50,16,mist);g.restore();
    }
  }finally{g.restore();}
}});

function bind(g){paper(g,-5,1,.7,.43);}
function seal(g,a,w,v,front,spn,pose){
  mark(g,[pose==='atk'?3:0,-9],0,false,true);
}
function read(c,events,i){
  var a=c.scroll,e=events[i],v=c.V;
  a.n++;a.fin=!!e.last;a.mark=v.gclk;a.times.push(a.mark);a.hits=[];
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump=true;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&!w.u.veil)
      a.hits.push([(w.x-a.x)*16,(w.y-a.y)*16]);
    if(h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0))M.clasp(c,w,'st','slow',bind);
    if(e.last&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,seal);
  }
  if(!e.last){c.sfx('flip');return;}
  c.boom('boom').light(a.x,a.y,a.big?44:36,gold,.68,.32);
  if(a.hits.length)c.shake(a.big?.38:.25).stop(a.big?.075:.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeonwoochi',big),{tier:big?5:4,guest:'jeonwoochi',own:1,
    motion:big?'여섯 폭 산수화에서 날아오르는 학':'비처럼 내린 부적 터뜨리기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,v=c.V;
      c.dim(.45).castPose(gold).sfx('chant');
      M.windup(c,'shake',b[0],3);
      var a=M.bindCast(c,'scroll',read,{n:0,mark:v.gclk,fin:false,cancel:false,plan:M.beatTimes(c.S),
        x:c.cx,y:c.cy,big:big,dir:c.dx<0?-1:1,hits:[],times:[],low:c.cy*16+8-(v.cam?v.cam.y:0)<48});
      c.fx('foldingscreen',{x:a.x,y:a.y,dur:b[b.length-1]+.64,a:a});
    },
    cancel:function(c){c.scroll.cancel=true;M.cancelCast(c);}
  });
});

M.solo.jeonwoochi={delay:.09,span:.91,floor:0,
  scene:function(g,p){
    var k=out(p.t/.26),s=p.tx<p.x?-1:1;
    if(p.landed||p.t>.47)return;
    place(g,p.x+10*s,p.y-6,-.22*s,k);
    for(var i=-1;i<=1;i++)paper(g,i*5,Math.abs(i)*2,.58*i,.78);
    g.restore();
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var s=p.tx<p.x?-1:1,k=ramp((t-.08)/.92),wave=sin(9*t+.6);
    place(g,p.tx-s*(45*k+17),p.ty-26-22*k+3*wave,-.26*k,.55+.49*out(t/.35));
    g.scale(-s,1);
    stroke(g,-27,3,1,0,-2,1.3,ink,ink);
    stroke(g,-25,5,1,1,.3,1,ink,ink);
    poly(g,ink,[-17,-2,-4,-3,0,2,-18,5,-14,2]);
    oval(g,-1,0,10,4,rice);
    stroke(g,4,1,15,-5,-4,3.7,'#a3dcdb',rice);
    oval(g,15,-5,3,2,ink);oval(g,15,-6.4,2,1.3,red);
    poly(g,gold,[17,-6,26,-5,17,-4]);
    place(g,-2,0,.72*wave,1);
    poly(g,ink,[2,0,-3,-11,-21,-18,-17,-13,-21,-14,-16,-10,-19,-10,-11,-4]);
    poly(g,rice,[6,0,1,-10,-16,-16,-12,-10,-16,-11,-8,-5,-12,-6,-5,0]);
    g.restore();g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var T=D.dawnbell={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,stamp=P.stamps(true);
var ink='#1d1834',wine='#702d28',copper='#bf5627',gold='#ffbd46',light='#fff5b7',white='#fffef2';
var sea='#123f52',jade='#138b88',mint='#7affdc',red='#f54237';

T.start=function(c,big){
  var b=c.S.beats,v=c.V,first=b[0]/c.S.tempo.pieces[0];
  var a=c.bell={big:big,x:c.ux,y:c.uy,s:c.s,at:v.gclk,end:b[b.length-1],first:first,beats:b,
    n:0,punch:0,marks:[],allies:[],cancel:false,fin:false};

  var room=a.y*16+8-((v.cam&&v.cam.y)||0);
  a.below=room<46;
  a.scale=Math.min((big?1.18:1.02)*(v.skillPreview?1:1.18),a.below?.86:(room-11)/48);
  a.top=a.below?17:-Math.min(room-7,44*a.scale+(v.skillPreview?27:36));
  c.dim(.4).castPose(gold).sfx('ready');
  if(!c.calm)c.pose('back',first,2,c.s,0);
  if(c.v){a.pose=c.v.skp;a.cast=c.v.cast;}
  c.fx('dawnbell',{x:a.x,y:a.y,a:a,dur:a.end+(big?1.06:.67)});
};
T.tap=function(c,last,pulse){
  var a=c.bell,v=c.V,echo=a.big&&!pulse;
  if(!echo)a.punch++;
  var h={at:v.gclk,echo:echo,s:a.punch%2?-a.s:a.s,hits:[],last:last,heavy:a.punch===a.beats.length};

  h.angle=tilt(a,v.gclk);
  c.hits(function(x,y,i,u){
    if(!u.veil)h.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16});
  },25);
  a.n++;a.fin=last;a.marks.push(h);
  if(!echo){
    c.boom('punch');
    if(!v.calmN&&c.v){
      c.pose('hop',a.big?.16:.24,last?4:2.5,-h.s,0);
      a.pose=c.v.skp;
    }
  }
  if(!pulse)c.sfx('bitnaBell');
  if(!last)return;

  var r=c.S.eff.find(function(e){return e.t==='cleanse';}).r;
  Object.keys(v.vu).forEach(function(id){
    var u=v.vu[id].u;
    if(u&&!u.dead&&u.side===c.u.side&&D.fpDist(c.u,u)<=r)a.allies.push(id);
  });
  c.sfx('quakeHit');
  if(!c.calm)c.shake(a.big?.28:.18).stop(.05);
};
T.cancel=function(c){
  var a=c.bell;
  if(!a)return;
  a.cancel=true;
  if(c.v&&a.pose&&c.v.skp===a.pose)c.v.skp=null;
  if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function loop(g,x,y,w,h,c,l){
  g.beginPath();g.ellipse(x,y,w,h,0,0,2*pi);g.strokeStyle=c;g.lineWidth=l;g.stroke();
}

function tilt(a,now){
  var turn=0;
  for(var i=a.n-1;i>=0;i--){
    var m=a.marks[i],dt=now-m.at;
    if(dt>.88)break;
    if(!m.echo)turn+=m.s*(m.heavy?.69:.48)*sin(pi*dt/(a.big?2*a.first:a.first))*Math.exp(-3.7*dt);
  }
  return Math.min(.61,Math.max(-.61,turn));
}

function bronze(g,big){
  loop(g,0,1,5,4,ink,4);loop(g,0,1,5,4,gold,2);
  g.beginPath();g.moveTo(-26,39);g.bezierCurveTo(-12,30,-25,4,0,4);
  g.bezierCurveTo(25,4,12,30,26,39);g.closePath();
  g.fillStyle=big?sea:wine;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.lineJoin='round';g.stroke();
  poly(g,big?jade:copper,[-6,5,5,5,10,12,11,30,15,36,-16,36,-13,13]);
  poly(g,big?'#39ccae':'#f8912b',[-6,5,-1,5,-4,13,-5,33,-14,35,-12,14]);
  poly(g,big?mint:gold,[-6,6,-3,6,-7,15,-10,32,-13,34,-11,14]);
  poly(g,gold,[-14,11,14,11,15,14,-15,14]);
  rect(g,light,-12,11,14,1.1);rect(g,ink,-15,14,30,1.1);
  var n=big?4:3,i;
  for(i=0;i<n;i++){
    var x=(i-(n-1)/2)*6.5;
    oval(g,x,18,2.2,2.1,ink);oval(g,x,18,1.45,1.4,big?jade:copper);
  }
  for(i=0;i<8;i++){
    place(g,0,27,i*pi/4,1);poly(g,gold,[0,-9,-2,-6,0,-4,2,-6]);g.restore();
  }
  oval(g,0,27,6.3,6.3,ink);oval(g,0,27,5,5,gold);oval(g,0,27,3.8,3.8,big?mint:copper);
  if(big)poly(g,gold,[-18,30,-13,26,-8,31,0,27,8,31,13,26,18,30,19,33,13,30,8,34,0,30,-8,34,-13,30,-19,33]);
  poly(g,ink,[-21,32,0,34,21,32,27,38,0,42,-27,38]);
  poly(g,gold,[-20,33,0,35,20,33,25,38,-25,38]);
  oval(g,0,39.5,27.3,4.9,ink);oval(g,0,39.5,26,3.7,gold);oval(g,0,40,24,2.9,ink);
  oval(g,0,41,21,1.4,wine);
}
function bell(g,a,swing,clapper,heat){
  place(g,0,0,swing,1);
  stamp(g,a.big?'jade':'bronze',-28,-6,56,52,bronze,a.big);
  for(var i=0;i<a.punch;i++)oval(g,(i-(a.big?1.5:1))*6.5,18,1.5,1.4,light);
  if(heat){
    B.spark(g,0,27,5+heat*5,white,heat);
    oval(g,0,41,21,1.4,light);
  }
  stroke(g,0,39,clapper,44,0,4,wine,gold);
  oval(g,clapper,44,4.6,4.2,ink);oval(g,clapper,44,3.5,3.1,gold);oval(g,clapper-1,43,1.7,1.1,light);
  g.restore();
}

function fist(g,pull,whip,big,lite){
  var w=big?mint:gold;
  if(!lite)for(var s=-1;s<=1;s+=2){
    stroke(g,-18,3*s,-35+whip*23,(12+pull*3)*s,10*s,4.4,red,gold);
    stroke(g,-19,4*s,-39,7*s,2*s,2,w,light);
  }
  stamp(g,big?'green':'amber',-27,-11,30,22,knuckles,big);
}
function knuckles(g,big){
  var w=big?mint:gold;
  poly(g,ink,[-26,-5,-18,-6,-14,-10,-3,-10,1,-6,1,6,-3,9,-13,9,-17,6,-26,5]);
  poly(g,big?jade:copper,[-25,-4,-16,-5,-14,-9,-4,-9,0,-6,0,5,-4,8,-14,7,-17,5,-25,4]);
  rect(g,ink,-20,-7,5,14);rect(g,w,-19,-6,3,12);
  for(var i=0;i<4;i++){
    var y=-8+i*4;
    poly(g,wine,[-9,y,-4,y-1,-1,y,0,y+3,-9,y+3]);
    rect(g,gold,-8,y,7,2.8);rect(g,light,-4,y,3,2);
  }
  poly(g,ink,[-16,0,-13,-3,-7,-3,-6,1,-11,5,-16,4]);
  poly(g,gold,[-15,0,-13,-2,-8,-2,-8,0,-12,3,-15,3]);
  rect(g,light,-14,-2,5,1.3);
}

function strike(g,a,i,t,swing,calm,lite){
  var j=a.big?i*2:i,h=a.marks[j],hit=!!h;
  var at=i?a.beats[i-1]:0,span=(a.beats[i]-at)/(a.big?2:1);
  var d=hit?t-(h.at-a.at):t-at-span,life=a.big?.19:.28;
  if(d>life||(!hit&&d< -span))return;
  var s=i%2?a.s:-a.s,u=sat(1+d/span),pull=hit?out(d/life):.17+.83*(1-u*u*u);
  var last=i===a.beats.length-1,ang=calm?0:s*(last?.57:.12)*pull;
  var x=s*19*cos(swing)-26*sin(swing),y=26*cos(swing)+s*19*sin(swing);
  var reach=calm?0:pull*(last?26:20);
  place(g,x+reach*s,y+reach*sin(ang)*s,ang,last?1.37:1.1);
  g.scale(-s,1);
  g.globalAlpha*=hit?1-ramp(d/life):out(u*3);
  fist(g,pull,hit&&!calm?sin(pi*d/life):0,a.big,lite);
  if(hit&&!calm)B.spark(g,0,0,last?19:13,white,1-d/.14);
  g.restore();
}

function house(g,a,i,d,calm,lite){
  var s=i%2?1:-1,x=s*(i<2?32:53),y=i<2?19:24;
  place(g,x,y,0,1);
  rect(g,ink,-10,-12,20,14);rect(g,'#59375a',-9,-11,18,12);
  for(var k=0;k<2;k++){
    var lit=a.n>2*i+k,u=a.fin?(calm?1:out((d-.045*i)*5)):0;
    var w=k?2:-8;
    rect(g,ink,w,-9,6,8);rect(g,lit?gold:sea,w+.8,-8,4.4,6);
    if(lit)rect(g,light,w+2,-8,1.5,6);
    if(u){
      rect(g,light,w,-9,6*u,10);
      if(!lite)poly(g,'#ffbe4c55',[w,0,w+6,0,w+10,8,w-3,8]);
    }
  }
  stamp(g,s>0?'east':'west',-15,-22,30,13,roof,s);
  g.restore();
}
function roof(g,s){
  poly(g,ink,[-14,-14,-9,-14,-3,-21,3,-21,9,-14,14,-14,11,-10,-11,-10]);
  poly(g,s>0?'#b84032':'#385784',[-12,-14,-7,-14,-3,-20,3,-20,7,-14,12,-14,10,-12,-10,-12]);
  stroke(g,-14,-14,14,-14,4,2,gold,light);
  rect(g,light,-4,-21,8,1);
}
function rays(g){
  oval(g,0,-4,43,26,'#ff78404a');
  oval(g,0,-4,34,21,'#ff784065');
  for(var i=0;i<11;i++){
    place(g,0,0,-pi*i/10,1);
    poly(g,'#ffb14f75',[8,-2,38,0,8,2]);g.restore();
  }
}
function morning(g,a,d,calm,lite){
  var up=a.fin?(calm?1:out(d*2.2)):0;
  var y=22-a.n*1.5-4*up;
  g.save();
  g.globalAlpha*=1-ramp((d-.57)/.38);
  if(!lite){
    place(g,0,25,0,.85+.23*up);
    stamp(g,'rays',-44,-39,88,63,rays);g.restore();
  }
  oval(g,0,y,14,14,'#fd7241');oval(g,0,y,11,11,gold);oval(g,0,y,8,8,light);
  poly(g,sea,[-62,26,-47,16,-35,19,-19,11,-8,17,1,15,14,20,31,9,52,13,62,26]);
  stroke(g,-65,26,65,26,3,4,copper,gold);
  for(var j=3;j>=0;j--)house(g,a,j,d,calm,lite);
  g.restore();
}

function peal(g,a,h,q,lite){
  var u=q*(2-q),c=h.echo?mint:gold,wide=h.last?(a.big?104:92):h.echo?83:74;
  var r=20+(wide-20)*u,b=4+(wide*.55-4)*u,w=(h.last?6:4)*(1-q)+1;
  var x=-40*a.scale*sin(h.angle),y=a.top+40*a.scale*cos(h.angle);
  place(g,x*(1-u),y*(1-u)+4*u,0,1);
  g.globalAlpha*=1-ramp((q-.18)/.82);
  g.beginPath();g.ellipse(0,0,r,b,0,0,pi*2);
  g.ellipse(0,-w*.4,r-w*.58,b-w*.5,0,pi*2,0,true);
  g.fillStyle=c;g.fill();
  loop(g,0,0,r,b,light,h.last?1.6:1);
  if(!lite){
    loop(g,0,0,r+1,b+1,h.echo?'#103c5280':'#6b271880',1.1);
    if(!a.big||h.last)loop(g,0,0,r*.79,b*.78,white,1.2);
  }
  g.restore();
}

function chime(g,echo){
  var c=echo?mint:gold;
  B.spark(g,0,0,7,c,1);
  stroke(g,-4,5,7,-6,1,3,c,white);
}

function waves(g,a,v,lite){
  for(var i=Math.max(0,a.n-(lite?1:3));i<a.n;i++){
    var h=a.marks[i],d=v.gclk-h.at,q=sat(d/(h.last?(a.big?.8:.65):a.big?.38:.53));
    if(q===1)continue;
    var c=h.echo?mint:gold;
    g.save();
    if(v.calmN){
      g.globalAlpha*=1-ramp(q);
      loop(g,0,4,44,30,c,1.8);
    }else{
      peal(g,a,h,q,lite);
      if(!lite&&h.last&&d>.12)peal(g,a,h,(d-.12)/(a.big?.68:.53),true);
    }
    g.globalAlpha*=1-ramp(d/.21);
    for(var j=0;d<.21&&j<h.hits.length;j++){
      var e=h.hits[j],x=e.x+h.s*6,y=e.y+3;
      if(lite)B.spark(g,x,y,h.last?10:6,c,1-q);
      else{
        place(g,x,y,0,h.last?1.4:.9);
        g.scale(h.s,1);
        stamp(g,h.echo?'echo':'tap',-8,-9,16,18,chime,h.echo);g.restore();
      }
    }
    g.restore();
  }
}
function sprout(g,big){
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,2,s*11,-8,s*6,3,jade,mint);
    B.spark(g,10*s,-10,3.6,big?gold:white,1);
  }
}
function cleanse(g,a,v,d){
  var q=v.calmN?1:out(d*4);
  for(var i=0;i<a.allies.length;i++){
    var u=v.vu[a.allies[i]];
    if(!u||u.gone||u.u.dead||u.u.veil)continue;
    place(g,(u.x-a.x)*16,(u.y-a.y)*16+7,0,1);
    g.globalAlpha*=1-ramp((d-.3)/.32);
    loop(g,0,0,9,3,mint,1.2);
    g.scale(1,.2+.8*q);
    stamp(g,a.big?'dawn':'dew',-14,-15,28,19,sprout,a.big);
    g.restore();
  }
}
D.skfx.kind('dawnbell',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
  var t=v.gclk-a.at,calm=v.calmN,lite=calm||v.lite||v.lowFx||v.fxK<1;
  var h=a.marks[a.n-1],age=h?v.gclk-h.at:0,d=a.fin?age:0,z=a.scale;
  var heat=h&&!calm?1-ramp(age/.15):0;
  var swing=calm?0:tilt(a,v.gclk),clapper=0;
  if(!calm&&h)clapper=a.big?-h.s*19*(h.echo?1-out(age/a.first):ramp(age/a.first)):swing*24;
  g.save();
  try{
    g.translate(x,y);
    waves(g,a,v,lite);
    if(a.fin)cleanse(g,a,v,d);
    var lift=calm?1:out(t/a.first);
    place(g,0,a.top,0,z);
    g.globalAlpha*=out(t*17);
    if(a.big)morning(g,a,d,calm,lite);
    g.globalAlpha*=1-ramp((d-.16)/.36);
    g.translate(0,calm?0:13*(1-lift)-9*ramp(d*2));
    if(!lite){
      if(heat)oval(g,-26*sin(swing),26,27,19,a.big?'#7affdc30':'#ffbd4630');
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,0,s*23,5+s*swing*9,-6*s,3,red,gold);
        stroke(g,0,0,s*17,9-s*swing*9,-3*s,2.2,jade,mint);
      }
    }
    bell(g,a,swing,clapper,heat);
    for(var i=0;i<a.beats.length;i++)strike(g,a,i,t,swing,calm,lite);
    if(h&&h.echo&&!calm){
      place(g,0,0,swing,1);
      B.spark(g,-h.s*26,42,h.last?14:9,white,heat);
      g.restore();
    }
    g.restore();
  }finally{g.restore();}
}});

T.flock=function(g,p,t,v){
  if(v.sim&&v.sim.result)return;
  var top=(p.y-((v.cam&&v.cam.y)||0)<46)?28:v.skillPreview?-48:-67;
  for(var i=0;i<4;i++){
    var s=i%2?1:-1,q=sat((t-i*.064)*1.31),w=sin(q*22+i);
    if(q<=0||q>=1)continue;
    var x=s*((i<2?32:53)-q*67);
    place(g,p.x+x,p.y+top+18*q-13*sin(pi*q)+i*2,s*(.56-q),.8);
    g.scale(-s,1);
    g.globalAlpha*=P.fade(q,.11,.72);
    poly(g,ink,[-3,0,-8,-3,-6,0,-9,3,-3,1,1,3,6,0,3,-2]);
    poly(g,light,[-3,0,1,2,5,0]);
    poly(g,ink,[2,0,-1,-7*w,-8,-10*w,-4,-4*w,-4,0]);
    stroke(g,1,-1,-8,-10*w,-3*w,1.4,gold,light);
    oval(g,2,-1,1.5,1.4,ink);g.restore();
  }
};
function cuffs(g,p){
  for(var s=-1;s<=1;s+=2)stroke(g,p.x+4*s,p.y+3,p.x+s*(11+6*p.pulse),p.y-3,s*7,2.2,jade,gold);
}
M.solo.bitna={draw:T.flock,scene:cuffs,span:.94,delay:.12,floor:0};
D.SKFX.w_bitna_x.motion='한 집씩 불이 켜지고 종소리에 제비가 날아오른다';
})(DS);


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
var needle=P.stamps(true),points=[[-22,9,-.41],[22,9,.41],[-10,16,-.21],[10,15,.12]];
function seam(g,a,t,d,lite,calm){
  var lift=calm||!a.fin?0:ramp((d-.17)*3.7),s=calm?1:out(t*8)*(1-lift);

  var pull=a.fin?(calm?1:out(d*8)):0,tight=1-.04*a.stamps.length-.36*pull;
  if(lift===1)return;
  g.save();g.globalAlpha*=1-lift;
  place(g,0,9,0,s);
  g.scale(tight,1);
  poly(g,ink,[-8,-4,-37,0,-24,5,-31,11,-12,8,0,16,12,8,31,11,24,5,37,0,8,-4]);
  for(var k=-1;k<=1;k+=2)poly(g,pink,[k*3,4,k*10,2,k*6,6,k*3,6]);
  g.restore();
  var eye;
  for(var i=0;i<4;i++){
    var p=points[i],planted=a.groups[i],locked=a.stamps[i]!=null;
    var lead=i?a.times[i-1]:0;
    var drop=planted?1:calm?0:sat((t-lead)/(a.times[i]-lead)*1.7);
    if(!drop)continue;
    var age=locked?a.at+t-a.stamps[i]:0;
    var r=p[2]*(1-.64*pull)+(calm?0:.16*(1-drop)+.1*(locked?sin(age*47)*(1-sat(age*6)):0));
    var h=calm?0:31*(1-drop*drop)+(locked?0:5);
    var x=p[0]*tight+sin(r)*h,y=p[1]-cos(r)*h;
    var size=out(drop*2)*(1-lift),len=(i===3?2.3:1.73)*size;
    var u=x+sin(r)*26*len,v=y-cos(r)*26*len;

    if(!i)eye=[u,v];
    if(i===1&&eye&&!lift)silk(g,eye[0],eye[1],u,v,-25*(1-pull),1.5);
    place(g,x,y,r,1);
    g.scale((i===3?1.45:1.03)*size,len);
    needle(g,i===3?1:0,-6,-35,12,38,pin,i===3);
    g.restore();
    if(!planted)continue;
    for(var j=0;j<planted;j++){
      var side=j?1:-1;
      silk(g,x+side*4,y-2,x-side*4,y+3,1,1.5);
    }
    if(i&&locked)silk(g,x,y,points[i-1][0]*tight,points[i-1][1],(i===2?-12:8)*(1-pull),1.6);
  }
  g.restore();
  if(!calm)for(i=a.n-1;i>=0;i--){
    var m=a.marks[i],f=sat((a.at+t-m.at)*7);
    if(f>=1)break;
    p=points[m.i];
    var tip=p[0]*tight+(m.j?3:-3);
    if(m.i===3&&!lite)stroke(g,tip-32*f,17,tip+32*f,17,5,7*(1-f),pink,ivory);
    B.spark(g,tip,p[1],(m.i===3?18:10)*(1-f),ivory,1-f);
  }
}

function finger(g,x,y,r,len,grip,lit){
  place(g,x,y,r,1);
  var l=len*.55,h=len-l;
  g.beginPath();g.moveTo(0,0);g.lineTo(0,l);g.translate(0,l);g.rotate(grip);
  g.lineTo(0,h);g.lineJoin=g.lineCap='round';
  g.strokeStyle=lilac;g.lineWidth=10.5;g.stroke();
  g.strokeStyle=ink;g.lineWidth=8.5;g.stroke();
  poly(g,lit?pink:plum,[-3,0,0,-2,3,0,0,2]);
  poly(g,lit?ivory:pink,[-4,h,0,h-3,4,h,2,h+6,-2,h+12,-1,h+5]);
  g.restore();
}
function eclipse(g,a,t,d,lite,calm){
  var close=a.fin?1:calm?0:.7*ramp((t-a.times[2]-.34)*5);
  var fall=a.fin&&!calm?ramp((d-.09)*4):0,hit=a.n&&!calm?1-out(d*7):0;
  var q=calm?1:out(t*4),open=calm?1:ramp((t-.07)*3);
  var x=4*(1-close),y=-43+18*(1-q)+23*close+3*hit;
  place(g,x,y,0,q*(1-fall));

  if(!lite){
    oval(g,0,0,46,46,'#ffb23255');
    g.beginPath();g.save();g.rotate(-t*.31);
    for(var i=0;i<12;i++){
      g.moveTo(27,-4);g.lineTo((i%2?39:45)+3*hit,0);g.lineTo(27,4);g.rotate(pi/6);
    }
    g.restore();g.fillStyle=gold;g.fill();
  }
  oval(g,0,0,35,35,red);oval(g,0,0,34,34,gold);oval(g,0,0,31,31,ivory);
  if(open){
    place(g,14*(1-open),-34*(1-open),calm?0:.1*sin(6*t)*(1-close),open);
    oval(g,0,0,29,29,ink);
    finger(g,17,-6,-1.07+.43*close,25,.82+.93*close,false);
    g.lineWidth=1.6;g.strokeStyle=lilac;
    poly(g,ink,[-12,-55,-5,-41,2,-61,6,-40,14,-51,13,-32,21,-14,21,8,0,15,-21,8,-21,-14,-13,-32]);g.stroke();
    var m=a.marks[a.n-1];
    for(i=0;i<4;i++){
      var j=i-1.5,lit=m&&m.j===i&&!a.fin;
      finger(g,j*10.5,10-Math.abs(j),-j*(.32-.18*close),[20,26,28,22][i]+(lit?5:-2)*hit,
        j*(.2+1.04*close)+(lit?.35*hit:0),lit||a.fin);
    }
    var eye=(1-close*.85)*(1-.4*hit);
    poly(g,pink,[-17,-6,0,-6-11*eye,17,-6,0,-6+11*eye]);
    oval(g,0,-6,7,7*eye,gold);oval(g,0,-6,2,6*eye,ink);
    g.restore();
  }
  g.restore();
  if(calm)return;

  for(i=a.n-1;i>=0;i--){
    m=a.marks[i];
    var f=sat((a.at+t-m.at)/.17);
    if(f>=1)break;
    if(m.i===3){
      for(j=0;j<6;j++){
        place(g,0,3,j*pi/3,1);
        stroke(g,8+30*f,0,51,0,11,10*(1-f),pink,ivory);g.restore();
      }
    }else{
      place(g,0,2,[.28,-.68,1.04][m.i],1);
      var k=(m.j-1.5)*4;
      var tail=29-58*out(f);
      stroke(g,tail,k,-29,k+8,14,5*(1-f),pink,ivory);
      B.spark(g,-10,k+7,6*(1-f),gold,1-f);
      g.restore();
    }
  }
}

function returnLight(g,a,d,x,y,lite,calm){
  var q=calm?1:ramp(d*3.5),lift=calm?0:sin(pi*q);
  var u=x*q,v=y*q-22*lift+10*(1-q),c=a.big?gold:pink;
  if(!lite)stroke(g,0,10,u,v,13*lift,3,plum,c);
  oval(g,u,v,4,4,ink);oval(g,u,v,3,3,c);
  if(!calm)B.spark(g,u,v,5+6*(1-lift),ivory,1);
}
D.skfx.kind('inkshadow',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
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


(function(D){
'use strict';
var T=D.bronze={},M=D.ultMotion,P=M.pen,stamp=P.stamps(true);
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,out=P.out,ramp=P.ramp,rect=P.rect;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#24152b',night='#253856',red='#ea3434',wine='#8d1832',bronze='#ac511c',gold='#ffbd43',sun='#fff094',white='#fffde4',ice='#a4f3ff';

T.flurry=function(events,i){
  var e=events[i],ids=[],guard,split;
  for(var j=i+1;j<events.length&&ids.length<5;j++){
    var h=events[j];
    if(M.beatBoundary(h.t)||h.t==='wiCon')break;

    if(h.t==='shd'&&h.id!==e.id){guard=h.id;ids.push(h.id);}
    if(h.t==='hit'&&h.by===e.id&&!/^(reflect|poison|burn)$/.test(h.type)){
      if(guard!==h.id)ids.push(h.id);
      else split=h.id;
      guard=null;
    }
    if(h.t==='wiStab'&&h.id===e.id){

      if(h.i===0&&ids.length===1&&split===h.tid)ids.push(h.tid);
      guard=null;
    }
  }
  return Object.assign({},e,{thrusts:ids});
};
T.start=function(c,big){
  var dur=big?c.S.beats[0]+.82:1.04;
  if(!c.calm&&c.v)c.windup=c.v.skp;
  var a=M.bindCast(c,'bronze',null,{big:big,x:c.ux,y:c.uy,s:c.s0,marks:[],cancel:false,fin:false});
  c.fx('bronze',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:dur,a:a});
};
T.tap=function(c,last){
  var a=c.bronze,ids=a.big?c.ids:c.e.thrusts||c.ids,n=a.marks.length;
  if(!ids||!ids.length||a.cancel)return;
  for(var i=0;i<ids.length;i++){
    var id=ids[i],v=c.V.vu[id];
    if(!v||v.gone||v.u.veil||v.u.side===c.u.side)continue;
    var x=v.x,y=v.y;
    a.marks.push({id:id,x:(x-a.x)*16,y:(y-a.y)*16-2,at:c.V.gclk});
  }
  if(a.marks.length===n)return;
  a.fin=last;
  if(!last||ids.length>1)c.sfx('slash');
  if(!last){c.light(x,y,18,gold,.36,.09);return;}
  c.boom('crit').light(x,y,a.big?44:36,sun,.74,.27);
  if(!c.calm)c.shake(a.big?.39:.29).stop(a.big?.08:.065);
};
T.cancel=function(c){
  c.bronze.cancel=true;
  M.cancelCast(c);
};

function shield(g){
  oval(g,-2,0,14,15,ink);oval(g,0,0,14,15,ink);
  oval(g,0,0,12.9,13.8,gold);oval(g,0,0,11.5,12.4,bronze);
  oval(g,0,0,10.6,11.2,night);
  for(var i=0;i<8;i++){
    var a=i*pi/4;
    oval(g,cos(a)*12,sin(a)*12.9,.8,.8,sun);
    place(g,0,0,a,1);
    poly(g,i%2?gold:sun,[1,-2,9.7,0,1,2]);g.restore();
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,4,4,bronze);oval(g,-.8,-1,3,3,gold);
  oval(g,-1,-2,1.6,1.3,white);
}

function hoof(g,c){
  poly(g,ink,[-3,-1,2,-1,4,7,-1,13,-4,12,0,6]);
  poly(g,c,[-2,-1,1,-1,3,7,-1,12,-2,11,1,6]);
  poly(g,gold,[-3,10,0,11,-2,14,-5,13]);
}
function horse(g,s,wave){
  poly(g,wine,[-4,-10,-12,-9,-21,-5,-15,-5,-23,3+wave*3,-11,0,-18,9,-1,3]);
  poly(g,red,[-4,-10,-15,-9,-21,-6+wave*3,-10,-7,-18,0,-6,-3]);
  for(var j=1;j>=0;j--){
    var d=(j?-1:1)*wave;
    place(g,0,6,-.7-.65*d,.9);
    var c=s<0?(j?ice:white):(j?'#576e91':night);
    stamp(g,c,-6,-2,11,17,hoof,c);g.restore();
  }
  stamp(g,s<0?'pale':'dark',-15,-17,31,30,steed,s);
  stroke(g,9,2,-19,9+wave*3,7,2,red,gold);
}
function steed(g,s){
  var pale=s<0,c=pale?white:night,h=pale?ice:'#576e91';
  poly(g,ink,[-14,10,-11,-1,-5,-10,-6,-16,0,-12,5,-12,8,-7,15,1,12,5,8,5,2,1,3,8,-4,12]);
  poly(g,c,[-13,9,-10,-1,-4,-9,-5,-14,0,-11,4,-11,7,-6,14,1,12,4,9,4,1,-1,2,7,-4,10]);
  poly(g,h,[-13,9,-7,1,-3,-4,-3,5,1,7,-4,10]);
  poly(g,gold,[-10,0,-4,4,2,3,2,6,-5,7,-11,3]);
  poly(g,red,[-4,-8,5,-10,6,-8,0,-7,9,1,11,-2,13,0,9,4]);
  poly(g,ink,[0,-7,5,-6,3,-4]);oval(g,3,-5,1,1,pale?bronze:ice);
  oval(g,12,1,.9,.7,ink);oval(g,-4,5,1.6,1.6,sun);
}

function helm(g){
  poly(g,ink,[-20,6,-20,-7,-17,-15,-10,-21,-3,-23,6,-23,13,-20,10,-9,0,-8,-8,-5,-13,1,-13,-5]);
  poly(g,wine,[-18,2,-18,-8,-14,-16,-6,-21,5,-22,11,-19,9,-10,-3,-10,-11,-5,-11,-10]);
  poly(g,red,[-18,-3,-15,-13,-8,-19,-2,-21,5,-21,11,-19,10,-14,0,-15,-8,-13,-14,-8,-12,-13]);
  poly(g,'#ff8150',[-14,-13,-7,-20,-1,-22,6,-22,11,-19,0,-20,-2,-16,-2,-20,-7,-18,-6,-14,-9,-17]);
  poly(g,sun,[-13,-11,-8,-17,-2,-20,5,-20,10,-18,9,-16,5,-18,-1,-18,-7,-16]);
  poly(g,ink,[-13,5,-11,-6,-7,-11,1,-13,9,-11,12,2,9,1,9,12,1,9,-4,5]);
  poly(g,bronze,[-11,4,-9,-6,-6,-10,1,-12,8,-10,10,0,7,-1,7,10,1,7,-4,3]);
  poly(g,gold,[-9,2,-8,-5,-4,-10,0,-11,7,-10,9,-2,3,-3,4,7,0,5,-3,-1]);
  poly(g,sun,[-5,-6,0,-11,7,-10,9,-4,6,-6,5,-9,2,-6]);
  poly(g,ink,[-3,-4,9,-2,11,5,8,5,7,0,4,2,6,9,0,1,1,-2]);
  poly(g,white,[2,-1,7,0,3,1]);
  rect(g,-7,-4,2,2,sun);rect(g,2,-10,4,2,white);
}

function armour(g){
  poly(g,ink,[-10,-11,3,-13,11,-9,10,-1,6,5,12,13,-16,11,-9,0]);
  poly(g,bronze,[-8,-9,4,-12,9,-8,7,1,-7,3]);
  poly(g,gold,[-5,-9,4,-11,9,-7,8,-4,4,-2,5,1,-3,1,1,-3]);
  poly(g,sun,[3,-10,8,-8,9,-5,5,-6]);
  poly(g,red,[-7,3,5,3,10,11,2,11,0,7,-1,11,-9,10,-7,6,-12,9]);
  rect(g,-7,2,14,2,ink);rect(g,1,2,4,2,sun);
}
function greave(g){
  poly(g,ink,[-4,0,5,0,2,12,7,15,7,17,-3,17]);
  poly(g,bronze,[-3,0,3,0,1,13,6,16,-2,16]);
  poly(g,gold,[-3,3,3,2,0,13,-2,11]);rect(g,-2,3,4,2,sun);
}
function warrior(g,lunge,flap){
  var x=-3+7*lunge;
  oval(g,0,26,27,3,'#19132880');
  for(var s=-1;s<=1;s+=2){
    place(g,s*7,9,-s*(.18+.25*lunge),1.08);
    stamp(g,'leg',-5,-1,13,19,greave);g.restore();
  }
  place(g,x,0,-.06+.23*lunge,1);
  var h=8-18*lunge+flap;
  poly(g,wine,[1,-10,-16,-14,-47,h-8,-37,h-6,-55,h+10,-27,h+4,-33,h+14,-5,9]);
  stroke(g,2,-9,-53,h+3,12,19,red,'#ff6242');
  stroke(g,-3,-6,-47,h+8,6,3,gold,sun);
  stamp(g,'body',-17,-14,30,28,armour);
  place(g,2,-20,-.08+.12*lunge,1.13);
  stamp(g,'helm',-21,-24,35,37,helm);g.restore();
  place(g,-11,-1,-.4+.6*lunge,1.07);g.scale(.61+.31*lunge,1);
  stamp(g,'shield',-17,-16,32,32,shield);
  g.restore();g.restore();
}

function point(g,big){
  poly(g,ink,[-22,0,-14,-4,-16,-8,-4,-7,19,0,-4,7,-16,8,-14,4]);
  poly(g,big?ice:gold,[-20,0,-12,-4,-14,-7,-4,-6,16,0,-4,6,-14,7,-12,4]);
  poly(g,white,[-18,0,-11,-4,-14,-7,-4,-6,16,0]);
  poly(g,big?night:bronze,[-17,0,11,0,-5,4,-12,5]);
  poly(g,gold,[-19,0,-8,-2,13,0,-8,2]);
  poly(g,wine,[-21,-2,-18,-1,-21,6,-33,12,-31,8,-41,10,-27,3]);
  stroke(g,-18,-1,-39,8,3,5,red,gold);
  rect(g,-22,-3,4,6,bronze);rect(g,-21,-3,2,4,sun);
}
function burst(g){
  for(var i=0;i<8;i++){
    place(g,0,0,i*pi/4+.19,i%2?.58:1);
    poly(g,red,[2,0,9,-4,29,0,10,4]);
    poly(g,sun,[0,-4,30,0,0,4]);
    poly(g,white,[0,-6,17,0,0,6]);g.restore();
  }
}

function spear(g,a,m,i,age,calm,small,x,y){
  var big=a.big,main=a.fin&&i===a.marks.length-1;
  var q=calm?.87:out(age/(main?.22:big?.084:.17)),back=ramp((age-(main?(big?.28:.41):big?.04:.18))/(main?.35:big?.15:.22));
  if(back>=1)return;
  var j=i%2?1:-1;
  var r=Math.atan2(m.y-y,m.x-x)+(big||main?0:j*(i<2?.74:.37));
  var len=Math.hypot(m.x-x,m.y-y),reach=(main?big?67:50:big?19:i<2?28:37)*q;
  var w=main?big?1.5:1.2:.63,tail=-len+(main?-10:q*17);
  place(g,m.x,m.y,r,1);g.globalAlpha*=1-back;
  if(!small)stroke(g,tail-7,0,reach+26*w,0,0,14*w,big?red:bronze,sun);
  rect(g,tail,-3*w,reach-tail,6*w,ink);
  rect(g,tail+1,-2*w,reach-tail,4*w,main?gold:bronze);
  rect(g,tail+1,-2*w,reach-tail,1.6*w,white);
  place(g,reach,0,0,w);
  stamp(g,main&&big?'silver':'gold',-42,-9,62,22,point,main&&big);g.restore();
  if(main){
    place(g,-len,0,0,1);
    poly(g,ink,[-10,-4,3,-5,6,-2,5,5,-12,6]);
    poly(g,bronze,[-10,-3,3,-4,5,0,3,4,-11,5]);
    for(var k=-4;k<=2;k+=3){
      rect(g,k,-3,2,7,gold);rect(g,k,-3,2,3,sun);
    }
    g.restore();
  }
  if(!calm&&(main||big)&&age<(main?.24:.12)){
    var z=age/(main?.24:.12);
    place(g,0,0,.17*q,(main?big?1.45:1:.47)*(.66+.62*q));g.globalAlpha*=1-z*z;
    stamp(g,'burst',-32,-32,64,64,burst);g.restore();
  }
  g.restore();
}
D.skfx.kind('bronze',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,n=a.marks.length;if(!M.visibleCaster(v,a)||!a.big&&!n)return;
  var calm=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,d=n?v.gclk-a.marks[n-1].at:0;
  var end=a.fin?ramp((d-(a.big?.39:.62))/.38):0,k=calm?1:out(t/.13);
  var pulse=n?1-ramp(d/.14):0;
  var push=calm?.72:a.fin?out(d/.14)-ramp((d-(a.big?.32:.43))/.32):k*.1+.28*pulse;

  var room=a.s>0?x-v.cam.x:v.cam.x+v.W/v.k-x;
  var anchor=Math.max(-40,Math.min(0,31-room))+5*push;
  place(g,x,y,0,1);
  try{
    g.globalAlpha*=1-end;
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        var rush=calm?0:a.fin?push:n&&(n%2?-1:1)===s?1-ramp(d/.2):0;

        var hx=calm?29:-10+25*k+3*n+13*rush+34*end,hy=s*(29+3*push)-3+(calm?0:sin(t*22+s)*2);
        if(!small)stroke(g,-20*a.s,hy+s*4,a.s*hx,hy,7*s,10,red,gold);
        place(g,a.s*hx,hy,-.28*a.s*rush,.77+.31*k);
        g.scale(a.s,1);horse(g,s,calm?s:sin(t*21+2*s));g.restore();
      }
    }
    var sides=a.fin?n-1:n;
    for(var i=0;i<sides;i++){
      var m=a.marks[i];
      spear(g,a,m,i,v.gclk-m.at,calm,small,a.s*(a.big?-6:anchor+13),a.big?(i%2?28:-28):-4);
    }
    place(g,anchor*a.s,0,0,.94+.11*k);
    g.scale(a.s,1);warrior(g,push,calm?0:4*sin(17*t));g.restore();
    if(a.fin)spear(g,a,a.marks[n-1],n-1,d,calm,small,(anchor+10+8*push)*a.s,-5);
  }finally{g.restore();}
}});

function leaf(g){
  stroke(g,0,5,0,-6,-1,2.6,bronze,gold);
  stroke(g,0,1,6,-9,2,5,gold,sun);
  stroke(g,0,0,-4,-6,-2,3,bronze,gold);
}
function wreath(g,p,t,v){
  var a=p.bronze;if(!a||!a.fin||!M.visibleCaster(v,a))return;
  var m=a.marks[a.marks.length-1],r=16+11*out(t*2),drop=ramp((t-.6)/.4);
  place(g,a.x*16+8+m.x,a.y*16+8+m.y,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<8;i++){
      var q=out(t*3-i*.17);if(!q)continue;
      var b=i*.38+.13,x=sin(b)*r,y=cos(b)*r;
      place(g,x+drop*(6+i),y+drop*(14-i),-b+drop,q);
      stamp(g,'leaf',-6,-10,14,16,leaf);g.restore();
    }
    g.restore();
  }
  g.restore();
}
M.solo.achilles={floor:0,delay:.08,span:.91,draw:wreath,scene:function(g,p){
  if(!p.bronze||p.bronze.cut||p.landed)return;
  for(var s=-1;s<=1;s+=2)
    stroke(g,p.x-6,p.y+6,p.x+s*(18+p.pulse*10),p.y+9,7,3,bronze,gold);
}};
})(DS);

;document.getElementById('firstLight').parts++;
