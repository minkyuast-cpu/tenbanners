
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


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,stamp=P.stamps(true);
var ink='#351b40',red='#bb255d',pink='#ff83ae',peach='#ffd3c1',ivory='#fffce7',gold='#ffcb62',jade='#157d87',mint='#8dffe1',blue='#405695';

function head(g,big){
  for(var s=-1;s<=1;s+=2){
    g.beginPath();g.ellipse(6*s,-9,4,5,.5*s,0,2*pi);
    g.strokeStyle=ink;g.lineWidth=3;g.stroke();
  }
  oval(g,0,0,8,9,ink);oval(g,0,2,6,6,peach);
  poly(g,ink,[-7,2,-5,-5,5,-5,7,1,1,-3,-2,0]);
  poly(g,gold,[-11,-7,11,-8,10,-6,-11,-6]);
  poly(g,big?gold:pink,[-4,-7,-5,-12,-2,-10,0,-14,2,-10,5,-12,4,-7]);
  oval(g,0,-8,1.5,1.5,red);
  for(s=-1;s<=1;s+=2)oval(g,2.6*s,2,1.1,.65,ink);
}
function fan(g){
  for(var j=-2;j<=2;j++){
    place(g,0,0,j*.42,1);
    poly(g,red,[0,0,-4,-16,0,-19,4,-16]);
    poly(g,pink,[0,0,-4,-14,0,-17,4,-14]);
    poly(g,ivory,[0,0,-3,-10,0,-13,3,-10]);
    poly(g,gold,[-.8,0,0,-15,.8,0]);g.restore();
  }
}

function feather(g){
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(19,-37,60,-43,81,-26);
  g.bezierCurveTo(62,-26,56,-5,37,-2);g.quadraticCurveTo(22,-1,0,4);
  g.lineWidth=3;g.strokeStyle=blue;g.stroke();g.fillStyle='#dedaff';g.fill();
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(35,-37,79,-26);
  g.bezierCurveTo(53,-26,48,-5,0,0);g.fillStyle=ivory;g.fill();
  stroke(g,4,0,65,-25,-9,2.5,pink,gold);
}
function wings(g,a,t,open,calm){
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-8,0,1);g.scale(s,1);
    for(var j=0;j<3&&j<a.n;j++){
      var h=calm?1:out((t-a.times[j])*7);
      place(g,0,0,.76-.18*j-.39*open+.45*(1-h),(.38+.12*j+.32*open)*(.5+.5*h));
      stamp(g,'wing',-3,-39,90,46,feather);g.restore();
    }
    g.restore();
  }
}
function dance(g,a,t,d,small,calm){
  var big=a.big,open=a.fin?(calm?1:out(.23+d*5)):0,turn=calm?.26:sin(7*t-1);
  var up=calm?1:out(t*6),lift=a.fin&&!calm?ramp((d-.17)*1.55):0;
  var size=(big?.78+.17*open:.68+.2*open)*(.76+.24*up);
  place(g,(big?14:9)*turn,-9-10*up-4*open-7*lift,turn*.13,size);
  if(big)wings(g,a,t,open,calm);
  var swing=calm?0:sin(t*7-2.3),w=13+13*open,c=-10*swing;
  g.beginPath();g.moveTo(-5,-2);g.quadraticCurveTo(c-8,16,c-w,22);
  g.quadraticCurveTo(c,33,c+w,21);g.quadraticCurveTo(c+7,14,5,-2);
  g.fillStyle=red;g.fill();
  poly(g,pink,[-4,0,c-w*.77,23,c,27,c+w*.8,22,4,0]);
  poly(g,peach,[-1,0,c-9,25,c+1,27,2,0]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var r=.9*(1-open)-.07+s*.54*turn+.2*lift, x=33*cos(r),y=-9+33*sin(r);

    var z=calm?0:sin(t*7+s),h=42+s*13+6*z+8*lift,l=30+open*36+9*z;
    g.beginPath();g.moveTo(x,y);
    g.bezierCurveTo(l+18,y-7,l+22,h+18*s,4,h);
    g.bezierCurveTo(-19,h-5*s,-l+16,h-31*s,-l,h-17*s+14*swing);
    g.lineWidth=10;g.strokeStyle=s===1?red:jade;g.stroke();
    g.lineWidth=7.5;g.strokeStyle=s===1?pink:mint;g.stroke();
    if(!small){g.translate(0,-2);g.lineWidth=1.6;g.strokeStyle=ivory;g.stroke();g.translate(0,2);}
    place(g,0,-9,r,1);
    poly(g,ivory,[1,-3,17,-6,31,-7,34,8,18,7,5,5]);
    poly(g,jade,[27,-7,31,-7,34,8,30,8]);
    if(!big){
      place(g,35,0,.84-.35*open,.7+.3*open);g.scale(.18+.82*open,1);
      stamp(g,'fan',-18,-20,36,21,fan);g.restore();
    }
    oval(g,34,0,3,2,peach);g.restore();g.restore();
  }
  poly(g,ivory,[-6,-13,6,-13,5,2,-5,2]);
  poly(g,blue,[-6,-13,0,-7,6,-13,0,-3]);
  stroke(g,-2,-4,9-11*turn,15,7,5,red,gold);
  place(g,0,-19,-.25*turn,1);stamp(g,'head'+big,-13,-17,26,27,head,big);g.restore();
  g.restore();
}
function contact(g){
  stroke(g,-11,6,10,-5,8,5,red,ivory);
  stroke(g,-7,7,13,-7,9,2,gold,ivory);
}
function contacts(g,a,d){
  g.save();g.globalAlpha*=1-ramp((d-.05)/.18);
  for(var j=0;j<a.hits.length;j++){
    var h=a.hits[j];
    place(g,h[0],h[1]+3,a.n%2?.45:-.45,a.fin?1.28:.9);
    stamp(g,'hit',-13,-10,28,21,contact);g.restore();
  }
  g.restore();
}

function gift(g,air){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(air){
      stroke(g,6,0,16,-10,-6,5,blue,ivory);
      stroke(g,6,0,15,-4,-4,4,gold,ivory);
    }else{
      stroke(g,0,2,10,-6,5,4,jade,mint);
      stroke(g,0,3,12,-2,6,2,mint,ivory);
    }
    g.restore();
  }
  if(!air)poly(g,mint,[-1,-2,1,-2,1,0,3,0,3,2,1,2,1,4,-1,4,-1,2,-3,2,-3,0,-1,0]);
}
function gifts(g,v,ids,d,air){
  var k=v.calmN?1:out(d*3.7);
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+(air?10-5*k:15),0,.6+.4*k);
    stamp(g,air?'air':'heal',-18,-13,36,20,gift,air);g.restore();
  }
}
X.kind('silkDance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(v.sim.result||a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,small=M.compactCast(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.67)/.45);
    place(g,a.x*16+8,a.y*16+8,0,1);
    if(M.visibleCaster(v,a))dance(g,a,t,d,small,v.calmN);
    if(a.n&&d<.23)contacts(g,a,d);
    g.restore();
    if(a.fin){gifts(g,v,a.heals,d,false);gifts(g,v,a.air,d,true);}
  }finally{g.restore();}
}});

D.silkGifts=function(c,events,i){
  var a=c.silk;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='heal'&&e.v>0&&!e.drain){
      var w=c.V.vu[e.id];
      if(w&&w.u.side===c.u.side&&a.heals.indexOf(e.id)<0)a.heals.push(e.id);
    }
    if(e.t==='wiMark'&&e.k==='aloft'&&e.id===c.u.id)a.air=e.ids.slice();
  }
};
function tap(c,last){
  var a=c.silk;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.hits=[];
  a.x=c.u.x;a.y=c.u.y;
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  c.sfx('swoosh');
  if(last){
    c.boom('heal').light(a.x,a.y,39,pink,.58,.38);
    if(!c.calm)c.shake(a.big?.2:.12).stop(.036);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seonnyeo',big),{tier:big?5:4,guest:'seonnyeo',own:1,
    motion:big?'날개옷이 펼쳐지고 동료가 날아오른다':'두 부채를 펼쳐 긴 소매로 춤추기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(big?1.24:.73).castPose(pink).sfx('chant');
      var a=M.bindCast(c,'silk',null,{big:big,x:c.ux,y:c.uy,mark:c.V.gclk,n:0,fin:false,
        cancel:false,times:[],heals:[],air:[],hits:[]});
      M.windup(c,'rise',big?.76:.35,4);
      c.fx('silkDance',{a:a,dur:c.S.beats[0]+1.23});
    },pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:function(c){
      c.silk.cancel=true;
      M.cancelCast(c);
    }
  });
});

M.solo.seonnyeo={delay:.48,span:.96,floor:1,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-17,p.y+4,p.x+17,p.y+4,9,4,pink,ivory);
  },
  draw:function(g,p,t,v){
    var a=p.silk;if(!a||!a.fin||!M.visibleCaster(v,a))return;
    place(g,a.x*16+8,a.y*16+17,0,1);g.scale(1,.5);
    var r=72*out(t*2.5);
    for(var i=0;i<8;i++){
      place(g,0,0,pi*i/4+.38*t,r/72);
      g.beginPath();g.moveTo(0,0);g.bezierCurveTo(93,-41,93,41,0,0);
      g.lineWidth=10-5*t;g.strokeStyle=i%2?ivory:i%4?pink:mint;g.stroke();
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp;
var sin=Math.sin,night='#12234a',sea='#125c97',jade='#09bdb2',foam='#b9fff1',ivory='#fff6ce',gold='#ffca48',red='#e83928';
var spark=D.stellar.brush.spark,stamp=P.stamps(true);

function read(c,events,i){
  var a=c.voyage,key=a.ward?'shd':'quick';
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t!=='buff'||e.s!==key||!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.u.side!==c.u.side)continue;
    if(a.ward?M.wardEvent(c,w,events,i,keel):M.bestow(c,events,i,key,wind))a.ports.push(e.id);
  }
}

function keel(g,a,w,v){
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.62))return;
  var half=2+6*w.vow.shd.p/w.vow.full;
  stroke(g,-half,-2,half,-2,5,3,sea,foam);
}
function wind(g,a,w,v,front,spn,pose){
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.62))return;
  var n=!v.calmN&&(pose==='atk'||w.lunge&&w.lunge.t<.7)?13:8;
  stroke(g,-2,-1,-n,-5,-4,2.6,red,ivory);
  stroke(g,-3,0,-n+1,-2,-2,1.6,jade,gold);
}
D.searoad={
  start:function(c,big){
    var v=c.V,b=c.S.beats[0];
    if(!c.calm)c.windup=c.v&&c.v.skp;
    var a=M.bindCast(c,'voyage',read,{big:big,wait:b,dir:c.u.face<0?-1:1,fin:false,cancel:false,ports:[]});

    var h=v.H/v.k||122,w=v.W/v.k||176,k=a.k=Math.min(1.28,w/176,h/120);
    var x=c.ux*16+8,y=c.uy*16+8,l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
    a.x=Math.max(l+86*k,Math.min(l+w-86*k,x));
    a.y=Math.max(top+60*k,Math.min(top+h-60*k,y));
    a.depth=Math.min(27,Math.max(0,(a.y-top)/k-60));
    a.long=(top+h-a.y)/k>97;
    c.fx('searoad',{x:c.ux,y:c.uy,dur:b+(big?1.76:1.47),a:a});
  },
  arrive:function(c,last){
    var a=c.voyage;
    a.ward=a.big!==last;a.fin=last;a.mark=c.V.gclk;a.ports.length=0;
  },
  cancel:function(c){
    c.voyage.cancel=true;M.cancelCast(c);
  }
};

function sails(g,big){
  for(var i=0;i<(big?3:2);i++){
    place(g,i===2?-14:i===1?10:big?-2:-5,0,0,i===2?.54:i===1?.71:1);
    poly(g,night,[-8,-21,5,-19,8,-15,10,-8,9,-3,-10,-1,-6,-8,-6,-15]);
    poly(g,big?red:ivory,[-6.5,-19.5,4,-18,7,-14,9,-7,8,-4,-8,-2.5,-5,-8,-5,-15]);
    poly(g,big?'#ff8e32':'#6fc8cc',[-6.5,-19.5,-2,-18,-1,-13,-1,-4,-8,-2.5,-5,-8,-5,-15]);
    for(var j=0;j<3;j++)stroke(g,-6,-16+j*4,6+j,-15+j*4,1.3,1.35,big?'#9c2426':sea,big?gold:night);
    g.restore();
  }
}
function hull(g){

  poly(g,night,[-19,-5,-19,-11,-12,-11,-12,-2]);
  g.fillStyle=gold;g.fillRect(-18,-9,2,3);g.fillRect(-15,-9,2,3);
  poly(g,sea,[-22,-12,-16,-13,-9,-11,-12,-9,-19,-10]);
  stroke(g,-22,-12,-9,-11,2,1.4,gold,ivory);
  poly(g,night,[-23,-8,-11,-3,10,-3,24,-9,15,6,-14,6]);
  poly(g,'#a53c27',[-19,-5,-9,-1,10,-1,21,-6,14,4,-13,4]);
  stroke(g,-23,-8,24,-9,13,3,gold,ivory);
  for(var j=-12;j<14;j+=6)oval(g,j,2,1,1,gold);
  stroke(g,10,-17,22,-7,1,1.3,night,gold);

  g.fillStyle=sea;g.beginPath();g.moveTo(-40,8);
  g.quadraticCurveTo(-34,10,-28,4);g.quadraticCurveTo(-26,7,-17,3);
  g.bezierCurveTo(-7,7,15,6,22,-2);g.quadraticCurveTo(18,9,6,9);
  g.quadraticCurveTo(-1,10,-8,8);g.quadraticCurveTo(-18,12,-25,8);
  g.quadraticCurveTo(-32,12,-40,8);g.fill();
  stroke(g,2,7,25,-5,6,4,jade,ivory);
  stroke(g,-26,4,-5,6,5,3,jade,foam);
  stroke(g,-39,8,-25,4,3,2.5,jade,foam);
}
function wake(g){stroke(g,0,0,-12,1,3,3,jade,ivory);}
function ship(g,x,y,k,t,full,big){
  var r=sin(t*11),m=big?-2:-5;
  place(g,x,y+r*k,.054*r,k);
  g.fillStyle=night;g.fillRect(m-1,-25,2,23);g.fillRect(9,-17,1.4,15);
  if(big)g.fillRect(-15,-13,1.4,11);
  poly(g,big?gold:red,[m,-25,m-7,-24,m-16,-26+r*3,m-12,-22+r*2,m-17,-20+r*3,m,-22]);
  g.save();g.scale(1,full);
  stamp(g,big?'three':'two',-21,-22,40,23,sails,big);
  g.restore();stamp(g,'keel',-41,-18,68,30,hull);

  for(var i=0;i<(k>1?4:2);i++){
    var f=t*1.6+i*.25;f-=Math.floor(f);
    var b=sin(f*Math.PI),z=23-69*f,h=7-10*(1-out(f*4))+1.5*sin(f*18);
    if(b>.007){
      place(g,z,h,0,b);stamp(g,'wake',-13,-4,14,9,wake);g.restore();
    }
  }
  g.restore();
}
function port(g,lit){
  poly(g,night,[-14,0,-7,-4,-4,-4,-3,-11,3,-11,5,-3,12,0]);
  poly(g,red,[-3,-5,-3,-10,3,-10,3,-5]);
  poly(g,night,[-9,-13,-5,-12,0,-16,5,-12,9,-13,5,-9,-5,-9]);
  stroke(g,-9,-13,9,-13,6,1.8,red,gold);
  oval(g,0,-8,2,2,lit?ivory:gold);
  if(lit)spark(g,0,-8,5,gold,.95);
  stroke(g,-16,0,15,0,2,4,jade,ivory);
  stroke(g,-6,4,8,4,1,2,sea,gold);
}

function convoy(g,a,t,d,turn,calm){
  var u=calm?1:ramp(t/a.wait),q=calm?.5:d/1.32,far=a.long?38:-40-a.depth,near=a.long?82:51;
  var tail=1-u,i;
  place(g,64,near+2,0,1);stamp(g,a.fin?'lit':'off',-17,-18,34,26,port,a.fin);g.restore();
  for(i=0;i<3;i++)
    ship(g,-31-i*42+q*145-tail*18,far-2+i%2*2,.56,turn+i,.24+u*.76,false);
  for(i=0;i<2;i++)
    ship(g,-37-i*76+q*193-tail*19,far+(a.long?19:16),.79,turn-i-.2,.26+u*.74,false);
  ship(g,-76+q*191-tail*12,near,a.long?1.34:1.07,turn,.19+u*.81,false);
}

function harbor(g,a,t,d,turn,calm,small){
  var u=calm?1:ramp(t/a.wait),run=calm?.55:ramp(d/1.53),north=a.long?78:-25-a.depth,south=a.long?35:49;
  var sy=north-4-10*u;
  oval(g,0,sy,19,19,gold);oval(g,0,sy,16,16,'#ff632f');
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    stroke(g,0,a.long?-42:north+4,63,-7,-11,6,sea,jade);
    stroke(g,0,south,63,-7,29,9,sea,foam);
    stroke(g,0,south,63,-7,29,2,gold,ivory);
    place(g,63,-7,0,1);stamp(g,a.fin?'lit':'off',-17,-18,34,26,port,a.fin);g.restore();
    for(var j=0;j<(small?2:3);j++){
      var q=calm?.91-j*.33:Math.max(0,.38*u+.92*d-j*.30);
      if(q<=0||q>1.32)continue;
      var x=65*sin(q*1.56),y=south-3-(south-3)*q*q;
      g.save();g.globalAlpha*=ramp(q/.18)*(1-ramp((q-.9)/.36));
      ship(g,x,y,.61-.1*q,turn+j*.6,.25+.75*u,true);
      g.restore();
    }
    g.restore();
  }
  place(g,0,south,0,1);stamp(g,a.fin?'lit':'off',-17,-18,34,26,port,a.fin);g.restore();
  ship(g,-43+12*u+run*84,north,1.23,turn,.19+.81*u,true);
}
function crest(g,ward){
  if(ward){
    poly(g,night,[-11,-5,0,-2,11,-5,8,1,0,5,-8,1]);
    poly(g,jade,[-10,-4,0,-1,10,-4,7,0,0,4,-7,0]);
    poly(g,ivory,[-9,-4,0,-2,9,-4,0,0]);
    poly(g,gold,[0,-3,2,0,0,3,-2,0]);
  }else{
    for(var i=-1;i<=1;i+=2){
      stroke(g,0,3,i*13,-5,6*i,4,jade,ivory);
      stroke(g,0,5,i*10,0,3*i,2.5,red,gold);
    }
  }
}

function signal(g,x,y,d,ward,calm){
  var f=calm?1:out(d/.22);
  place(g,x,y,0,.8+.2*f);
  if(!ward)g.scale(.76+.24*f,1);
  stamp(g,ward?'shield':'wind',-16,-9,32,18,crest,ward);
  g.restore();
}
D.skfx.kind('searoad',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var calm=v.calmN,t=v.gclk-a.at,d=v.gclk-a.mark,run=a.fin?d:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((run-(a.big?1.14:.94))/.48);
    g.save();g.translate(a.x,a.y);g.scale(a.dir*a.k,a.k);
    (a.big?harbor:convoy)(g,a,t,run,calm?0:t,calm,M.compactCast(v));
    g.restore();
    if(a.fin)g.globalAlpha*=1-ramp((d-.32)/.32);
    for(var i=0;i<a.ports.length;i++){
      var w=v.vu[a.ports[i]],r=w&&M.worn(v,w,a.ward?'vow':'pace');
      if(r&&r.a===a)signal(g,w.x*16+8,w.y*16+15,d,a.ward,calm);
    }
  }finally{g.restore();}
}});

M.solo.jangbogo={floor:1,delay:.02,span:1.1,
  scene:function(g,p){
    if(p.landed)return;
    var k=out(p.t/p.stop);
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x+i*33,p.y+4,p.x+i*(23-17*k),p.y+9,-9*i,3,jade,ivory);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var k=out(t),rise=sin(Math.PI*t),s,j;
    if(p.voyage){
      var a=p.voyage;
      g.translate(a.x,a.y);g.scale(a.k,a.k);g.translate(-p.x,-p.y);
    }
    for(s=-1;s<=1;s+=2){
      place(g,p.x+s*(29+43*k),p.y+20,0,.32+rise*.57);g.scale(s,1);
      g.fillStyle=sea;g.beginPath();g.moveTo(-42,9);
      g.bezierCurveTo(-6,8,-21,-30,8,-27);
      g.quadraticCurveTo(-2,-20,1,-8);g.lineTo(13,4);g.fill();
      stroke(g,-41,9,7,-27,-24,9,jade,foam);
      stroke(g,-26,9,6,-26,-16,4,sea,ivory);
      stroke(g,7,-27,15,-15,-9,5,foam,ivory);
      for(j=0;j<6;j++){
        var x=8+j*2,y=-26+28*t*t-(9+j%3*7)*rise;
        oval(g,x,y,1,1.8,foam);
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI,min=Math.min,max=Math.max;
var ink='#15243c',blue='#2957a5',paper='#fff9d7',tan='#d49848',gold='#ffce4f',red='#e63938';
var jade='#00694d',mint='#96ffc1',green='#26bd78',lime='#e8ff80';
function spare(v){return v.calmN||v.lowFx||v.lite||v.fxK<1;}
function live(a,v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===a.side&&v.onScreen(w.x,w.y)?w:null;
}
D.apothecary={
  start:function(c,big){
    var v=c.V,b=c.S.beats,a=c.herbs={big:big,id:c.u.id,side:c.u.side,pose:c.v&&c.v.skp,
      at:v.gclk,mark:v.gclk,turns:[],ids:[],heals:[],wards:[],fin:false,cancel:false};

    var y=c.uy*16+8-(v.cam?v.cam.y:0);
    a.below=v.H/v.k-y>103;
    c.fx('herbalBook',{a:a,dur:b[b.length-1]+.94});
    c.fx('herbalDew',{a:a,dur:b[b.length-1]+.94});
  },
  turn:function(c,last){
    var a=c.herbs;
    a.ids=c.ids||[];a.heals=[];a.fin=last;a.mark=c.V.gclk;a.turns.push(a.mark);
    if(a.turns.length===1&&a.big)c.sfx('shield');
    c.sfx(a.big||a.turns.length===1?'flip':'runeTick');
    if(last)c.boom('heal').light(c.ux,c.uy,34,gold,.56,.4);
  },
  gifts:function(c,events,i){
    var a=c.herbs;

    while(++i<events.length){
      var e=events[i];
      if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
      if(a.ids.indexOf(e.id)<0)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain)a.heals.push(e.id);
      if(e.t==='buff'&&e.s===(a.big?'shd':'def'))a.wards.push(e.id);
    }
  },
  cancel:function(c){
    c.herbs.cancel=true;
    if(c.v&&c.v.skp===c.herbs.pose)c.v.skp=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};

var print=P.stamps(true);
function leaf(g,x,y,r,z,bright){
  if(z<=0)return;
  place(g,x,y,r,z);
  print(g,bright?'spring':'leaf',-1,-7,19,12,veins,bright);
  g.restore();
}
function veins(g,bright){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(2,-8,16,-3);g.quadraticCurveTo(9,6,0,0);
  g.lineWidth=1.35;g.strokeStyle=ink;g.stroke();g.fillStyle=bright?green:jade;g.fill();
  poly(g,bright?lime:mint,[0,0,6,-3,15,-3,6,-1]);
}
function berry(g,x,y,k){
  oval(g,x,y,3.4*k,3.4*k,ink);oval(g,x,y,2.9*k,2.9*k,red);oval(g,x-.7*k,y-k,1*k,1*k,paper);
}

function root(g,fin){
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,-10,10*s,4,-6*s,4,tan,paper);
    stroke(g,s*3,-16,13*s,-11,4*s,2,tan,gold);
    stroke(g,0,-20,16*s,-36,5*s,3,jade,lime);
    leaf(g,12*s,-30,s===1?.19:3.32,1.17,false);
    leaf(g,15*s,-34,s===1?-.57:3.99,.86,true);
  }
  stroke(g,0,-11,0,-39,3,3,jade,lime);
  stroke(g,-1,-22,1,-4,3,10,tan,paper);
  stroke(g,-2,-20,0,-6,0,3,gold,paper);
  for(var j=-1;j<=1;j++)berry(g,j*4,-39+3*Math.abs(j),fin?1.2:.82);
}

function script(g,x,y,n){
  g.fillStyle='#664a39';
  for(var j=0;j<n;j++){
    var h=3+(j%2)*2;
    g.fillRect(x+j*3,y,1.35,h);g.fillRect(x+j*3,y+h+1,1,6-j%3);
  }
}
function chart(g){
  g.strokeStyle='#704437';g.lineWidth=1.4;g.fillStyle='#efbd81';
  g.beginPath();g.moveTo(-3,-10);
  g.bezierCurveTo(-10,-21,10,-21,3,-10);
  g.lineTo(3,-9);g.quadraticCurveTo(12,-9,13,7);g.lineTo(10,7);g.lineTo(7,-1);
  g.quadraticCurveTo(6,2,7,13);g.lineTo(-7,13);g.quadraticCurveTo(-6,2,-7,-1);
  g.lineTo(-10,7);g.lineTo(-13,7);g.quadraticCurveTo(-12,-9,-3,-9);g.closePath();g.fill();g.stroke();
  g.fillStyle='#a43323';g.fillRect(-.7,-10,1.4,22);
  oval(g,0,-4,3.3,3.1,red);oval(g,0,3,4,2.3,jade);oval(g,0,9,2.5,1.9,gold);
}
function pins(g,lit){
  for(var i=0;i<3;i++){
    var x=(i-1)*10,y=i===1?-4:0,q=ramp(lit*2-i*.45);
    if(q<=0)continue;
    g.fillStyle=ink;g.fillRect(x-.6,y-13+q*4,1.2,9);
    g.fillStyle=tan;g.fillRect(x-1.3,y-16+q*4,2.6,4);
    B.spark(g,x,y,4*q,gold,.95);B.spark(g,x,y,2*q,paper,1);
  }
}

function spread(g,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,7,62,4,59,-48,0,-44]);
    poly(g,blue,[0,5,60,2,57,-46,0,-42]);
    poly(g,gold,[50,1,58,-6,58,1]);
    for(var j=0;j<2;j++){
      var x=57-j*2,y=1-j*4;
      g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(27,y-9,x,y-2);
      g.lineTo(x-2,-46);g.quadraticCurveTo(28,-52,0,-42);g.closePath();
      g.fillStyle=j?paper:tan;g.fill();
    }
    poly(g,'#f2db9e',[0,-3,0,-42,7,-44,3,-22,6,-5]);
    g.fillStyle='#ba783c';g.fillRect(49,-43,.8,34);
    if(!small){
      script(g,7,-39,2);script(g,7,-25,2);
      g.lineWidth=.65;g.strokeStyle=tan;
      g.beginPath();g.moveTo(6,-42);g.quadraticCurveTo(24,-49,49,-43);
      g.lineTo(49,-10);g.quadraticCurveTo(24,-14,6,-8);g.stroke();
    }
    g.fillStyle=red;g.fillRect(43,-17,4,6);
    g.restore();
  }
  poly(g,red,[-2,-3,2,-3,3,13,0,10,-2,14]);
  g.translate(30,-24);chart(g);
}
function book(g,open,flip,grow,t,lit,small){
  g.save();g.scale(.23+.77*open,1);
  print(g,small?'plain':'folio',-63,-53,126,68,spread,small);
  if(!small&&lit>0){place(g,30,-24,0,1);pins(g,lit);g.restore();}
  if(flip>0&&flip<1){
    var w=cos(pi*flip)*52,h=sin(pi*flip)*9;
    g.beginPath();g.moveTo(0,-3);g.quadraticCurveTo(w*.56+8,-11-h,w,-5-h);
    g.lineTo(w,-46-h);g.quadraticCurveTo(w*.56+8,-53-h,0,-42);g.closePath();
    g.fillStyle=flip<.5?'#ffdfa1':'#fff5c6';g.fill();
    g.lineWidth=1;g.strokeStyle=tan;g.stroke();
    if(!small){g.save();g.translate(w*.55,-42-h);g.scale(w/52,1);script(g,0,0,5);g.restore();}
  }

  place(g,-30,-9,.08*sin(t*5),.5+.38*grow+.18*lit);
  print(g,lit>.2?'ripe':'sprout',-34,-45,68,52,root,lit>.2);g.restore();
  g.restore();
}

function shelves(g,a,t,join,small,calm){
  for(var i=0;i<a.turns.length;i++){
    var u=t-(a.turns[i]-a.at),col=[-2,2,-1,1,0][i],side=col<0?-1:1;
    for(var j=0;j<5;j++){
      var q=calm?1:out((u-j*.034)*3.55),h=sin(pi*q);
      if(q<=0)continue;
      var x=(col*23+side*(col?24*(1-join):0))*q+side*14*h;
      var y=(-45+j*11+Math.abs(col)*2)*q-16*h-12*(1-q);
      place(g,x,y,side*(.65*h+.09*(1-join)),(.55+.45*q)*(1+.09*join));
      g.fillStyle=ink;g.fillRect(-11,-8,22,15);
      g.fillStyle=i===4?'#a72c35':j%2?'#156460':blue;g.fillRect(-10,-7,20,12);
      g.fillStyle=gold;g.fillRect(-8,-7,1,12);
      g.fillStyle='#151e424d';g.fillRect(-6,-1,10,6);
      g.fillStyle=tan;g.fillRect(-9,3,18,2);
      g.fillStyle=paper;g.fillRect(4,-6,4,9);g.fillRect(-9,3,18,1);
      if(!small){
        for(var k=0;k<3;k++)g.fillRect(-10,k*4-5,4,.8);
        g.fillStyle=tan;g.fillRect(5,-5,1,6);
      }
      g.restore();
    }
  }
}
function pages(g,d){
  for(var i=0;i<5;i++){
    var u=ramp((d-.12-i*.035)*2);
    if(u<=0)continue;
    for(var s=-1;s<=1;s+=2){
      place(g,s*((32+i*5)+(45+i*4)*u),-36+i*9-16*sin(pi*u),s*(u*3-i*.34),.5+.54*u);
      g.fillStyle=tan;g.fillRect(-7,-8,14,18);g.fillStyle=paper;g.fillRect(-6,-8,12,16);
      script(g,-4,-6,3);g.restore();
    }
  }
}
function library(g,a,v,t,d){
  var w=live(a,v,a.id);if(!w)return;
  var y=w.y*16+8,x=w.x*16+8,cam=v.cam||{},top=cam.y||0,left=cam.x||0;
  var width=v.W/v.k||176,small=spare(v),calm=v.calmN,big=a.big;

  var z=min(a.below?1.13:1,width/176),sy=a.below?min(1.04,z):min(z,max(.44,(y-top-18)/56));
  var yy=a.below?y+28+52*sy:max(top+55*sy,y-19);
  g.translate(max(left+86*z,min(left+width-86*z,x)),yy);g.scale(z,sy);
  var q=calm?1:out(t*3),flip=calm?0:ramp(d*3.6),lit=a.fin?(calm?1:out(d*3)):0;
  var fold=a.fin&&!calm?ramp((d-.49)*2.7):0;
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,3,81*s*q,-6,-18*s,6,jade,big?gold:mint);
    leaf(g,s*57*q,4,s===1?-.86:4.45,q*1.72,true);
    leaf(g,s*57*q,4,s===1?.17:3.45,q*1.54,false);
  }
  if(big)shelves(g,a,t,lit,small,calm);
  if(!big||lit<1){
    var size=big?.84-.24*(calm?1:ramp((t-.9)*1.6))-.6*lit:1;
    place(g,0,(size-1)*22,0,size);
    book(g,q*(1-fold),flip,calm?1:out((t-.11)*2.5),calm?0:t,big?0:lit,small);
    g.restore();
  }
  if(big&&a.fin&&!small)pages(g,d);
}
function dew(g,a,v,t,d){
  if(!a.turns.length)return;
  var small=spare(v),u=v.calmN?1:out(d*3.2),s;
  for(var i=0;i<a.ids.length;i++){
    var w=live(a,v,a.ids[i]);if(!w)continue;
    var healed=a.heals.indexOf(w.u.id)>=0,ward=a.wards.indexOf(w.u.id)>=0;
    if(!healed&&!ward)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(s=-1;s<=1;s+=2){
      if(ward)stroke(g,0,3,s*(8+4*(healed?u:0)),-4,-5*s,3,jade,a.big?gold:mint);
      if(!healed)continue;
      leaf(g,0,3,s===1?-.1-u*.21:3.58+u*.21,.48+.14*u,true);
      if(!small&&d<.36){
        var h=1-ramp(d/.36);
        g.fillStyle=paper;g.fillRect(s*9-.5,-23*h,1,12*h);
        oval(g,s*9,-23*h,1.5,1.5,gold);
      }
    }
    if(a.big&&ward)poly(g,gold,[-4,0,0,1,4,0,3,4,0,6,-3,4]);
    g.restore();
  }
}
function paint(k,L,draw){
  D.skfx.kind(k,{L:L,draw:function(g,p,f,time,v){
    var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
    var d=v.gclk-a.mark;
    g.save();
    try{
      if(a.fin)g.globalAlpha*=1-ramp((d-.48)/.41);
      draw(g,a,v,v.gclk-a.at,d);
    }finally{g.restore();}
  }});
}
paint('herbalBook',0,library);
paint('herbalDew',1,dew);
M.solo.heojun={
  floor:0,delay:.03,span:1.03,
  scene:function(g,p){
    if(p.landed)return;
    var q=out(p.t*4);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*(33-23*q),p.y+9,p.x,p.y+7,-8*s,4,jade,p.aw?gold:mint);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;

    for(var s=-1;s<=1;s+=2){
      for(var i=0;i<4;i++){
        var q=ramp((t-.06*i)*1.3),x=p.x+s*(16+q*(37+5*i)),y=p.y+7-42*sin(pi*q)+i*6;
        leaf(g,x,y,s*5*q+i,.45+.42*sin(pi*q),i%2);
        if(!i)B.spark(g,x,y,4,gold,.86);
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var stamp=P.stamps(true),rect=P.rect,pine='#133b46',silk='#14b986',blush='#ffdae1';
var sin=Math.sin,pi=Math.PI,ink='#361930',wood='#8f3d37',rose='#dc365d',pink='#ff91a4',ivory='#fff9db';
var jade='#08776a',mint='#83ffbd',gold='#ffc34b',blue='#284364',snow='#c0f1ff';
D.oathGarden={
  start:function(c,big){
    var v=c.V,at=v.gclk,wait=c.S.beats[0];
    c.dim(.28).castPose(pink).sfx('chant');
    var a=M.bindCast(c,'oathGarden',null,{big:big,side:c.u.side,mark:at,n:0,fin:false,cancel:false,heals:[],guards:[]});

    a.half=c.u._wiS===c.e.sk&&c.u._wiK<1;

    var l=v.cam?v.cam.x:0,w=v.W/v.k||176,h=v.H/v.k||104,y=c.uy*16+8;
    var top=y-(v.cam?v.cam.y:0),room=h-top,low=room>108||room>top&&top<57;
    var z=a.scale=Math.max(.38,Math.min(1.09,w/176,(low?room-20:top-36)/(big?55:68)));
    a.x=Math.max(l+84*z,Math.min(l+w-84*z,c.ux*16+8+(low?0:9)));
    a.y=y+(low?Math.min(room-12,76*z+11):-35);
    c.fx('oathgarden',{a:a,dur:wait+1.05});
  },
  tap:function(c,last){
    var a=c.oathGarden;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.heals=[];
    c.sfx(a.big?'liubeiKnock':'guard');
    if(last)c.boom('heal').light(c.ux,c.uy,37,gold,.57,.38);
  },

  read:function(c,evs,i){
    var a=c.oathGarden,ids=evs[i].ids||[],e,w,list;
    while(++i<evs.length){
      e=evs[i];
      if(M.beatBoundary(e.t))break;
      if(ids.indexOf(e.id)<0)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain)list=a.heals;
      else if(e.t==='buff'&&M.bestow(c,evs,i,'def',sleeve))list=a.guards;
      else continue;
      w=c.V.vu[e.id];
      if(w&&w.u.side===c.u.side&&list.indexOf(e.id)<0)list.push(e.id);
    }
  },
  cancel:function(c){c.oathGarden.cancel=true;M.cancelCast(c);}
};

function bloom(g){
  for(var i=0;i<5;i++){
    g.rotate(pi*.4);
    oval(g,0,-5,4.9,6,ink);
    oval(g,0,-5,4.2,5.3,rose);
    oval(g,0,-6.3,3.9,4,pink);
    oval(g,-.5,-7.4,3.1,2.7,blush);
    oval(g,-1.7,-8.2,1.3,1.2,ivory);
  }
  oval(g,0,0,3.6,3.6,wood);oval(g,0,0,2.6,2.6,gold);
  for(i=0;i<5;i++){g.rotate(pi*.4);oval(g,0,-3,1,1,ivory);}
}
function flower(g,x,y,t,k){
  place(g,x,y,t,k);stamp(g,'b',-12,-12,24,24,bloom);g.restore();
}
function tree(g){
  poly(g,ink,[0,0,13,-8,20,-24,8,-26,-9,-40,12,-32,22,-31,36,-49,31,-35,55,-40,29,-27,22,-10,25,0]);
  poly(g,wood,[6,0,16,-8,23,-26,14,-28,1,-35,23,-29,32,-41,27,-32,42,-35,26,-28,19,-7,19,0]);
  stroke(g,12,-2,27,-33,6,3,wood,gold);
  stroke(g,-9,-36,5,-20,12,9,pine,silk);
  stroke(g,21,-39,2,-58,7,13,pine,mint);
  stroke(g,45,-31,61,-27,-10,9,pine,silk);
}
var bud=[[0,-36,.92],[14,-44,1.19],[31,-51,1.31],[47,-44,1.13],[59,-50,.73],[30,-32,.83]];
function orchard(g,k,t){
  stamp(g,'t',-12,-60,76,62,tree);
  for(var i=0;i<bud.length;i++){
    var b=bud[i],q=.42+.58*out(k*1.7-i*.14);
    flower(g,b[0],b[1],i+.24*q+.07*sin(t*6+i),b[2]*q);
  }
}
function pole(g){
  rect(g,-2,-55,4,56,ink);rect(g,-1,-54,2,54,gold);
  poly(g,ink,[0,-66,5,-56,0,-51,-5,-56]);
  poly(g,gold,[0,-63,3,-56,0,-53,-3,-56]);
  poly(g,ivory,[0,-63,0,-55,-2,-56]);
}

function flag(g,q,t){
  stamp(g,'p',-6,-67,12,70,pole);
  var a=2*sin(t),b=3*sin(t-1.7),c=5*sin(t-3);
  g.save();g.scale(.1+.9*q,1);
  g.translate(0,-52);
  poly(g,ink,[0,-2,22,a-3,41,b,66,c-5,52,c+12,66,c+27,40,b+33,22,a+30,0,32]);
  poly(g,gold,[1,0,22,a-1,41,b+2,62,c-2,49,c+12,62,c+26,40,b+31,22,a+28,1,30]);
  poly(g,jade,[2,2,22,a+1,41,b+4,57,c+1,46,c+12,57,c+25,40,b+29,22,a+26,2,28]);
  poly(g,pine,[2,2,9,2,6,27,2,28]);
  poly(g,silk,[11,2,22,a+1,32,b+3,29,a+27,22,a+26,8,27]);
  poly(g,pine,[35,b+3,41,b+4,48,c+3,42,c+12,46,c+27,40,b+29,34,b+28]);
  poly(g,ivory,[0,0,20,a-1,35,b+1,20,a+1]);
  flower(g,20,14+a,.1,.99);
  g.restore();
}
function cup(g,col){
  poly(g,ink,[-12,-12,12,-12,8,-4,4,-2,7,1,-7,1,-4,-2,-8,-4]);
  poly(g,col,[-10,-10,10,-10,6,-4,-6,-4]);
  rect(g,-6,-9,2,4,ivory);
  oval(g,0,-12,12,4,ink);oval(g,0,-12,11,3,gold);
  oval(g,0,-12,9,2,wood);oval(g,1,-11.6,6,1.3,ivory);oval(g,0,-1,5,1.5,gold);
}
function table(g){

  oval(g,-48,0,22,4,'#15142270');oval(g,10,8,53,5,'#15142270');
  for(var x=-28;x<=48;x+=76){
    rect(g,x-4,0,8,9,ink);rect(g,x-2,3,4,5,wood);rect(g,x-1,4,1,3,gold);
  }
  rect(g,-39,-3,98,7,ink);rect(g,-37,-2,94,4,wood);rect(g,-38,-2,96,1,gold);
}
function cups(g,k,join,t,half){
  place(g,-62,-2,-.08,1);orchard(g,k,t);g.restore();
  place(g,half?16:4,-1,.06,.95);flag(g,half?k*.54:k,9*t);g.restore();
  stamp(g,'table',-71,-5,136,19,table);
  for(var i=-1;i<=1;i++){
    var j=join*(i?4:7);
    place(g,10+i*(34-8*join),-2-j-3*sin(join*pi),-i*join*.32,1);
    stamp(g,'u'+i,-13,-17,26,20,cup,i<0?jade:i?rose:blue);g.restore();
  }
}

function house(g){
  rect(g,-33,-30,66,31,ink);rect(g,-31,-29,62,29,wood);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    rect(g,14,-23,14,19,gold);rect(g,15,-22,12,17,blue);
    for(var i=0;i<3;i++)rect(g,16+4*i,-21,2,15,snow);
    rect(g,15,-14,12,2,ink);g.restore();
  }
  rect(g,-12,-25,24,25,gold);rect(g,-10,-23,20,23,ivory);
  poly(g,ink,[-43,-22,-26,-43,-16,-49,16,-49,26,-43,43,-22,32,-24,19,-22,6,-24,-9,-22,-22,-24,-33,-22]);
  poly(g,'#dd7829',[-39,-25,-24,-42,-16,-47,16,-47,24,-42,39,-25,31,-27,19,-24,6,-26,-9,-24,-22,-26]);
  for(i=-5;i<=5;i++)stroke(g,i*3,-47,i*7,-25,-i,4,wood,gold);
  rect(g,-37,-1,74,4,ink);rect(g,-35,-1,70,2,gold);
}
function frost(g){
  poly(g,blue,[-39,-30,-26,-46,-18,-51,18,-51,26,-46,39,-30,22,-34,11,-28,1,-33,-12,-30,-24,-35]);
  poly(g,snow,[-36,-32,-25,-45,-17,-50,17,-50,25,-45,36,-32,22,-36,11,-30,1,-35,-12,-32,-24,-37]);
  stroke(g,-29,-40,30,-39,-13,12,snow,ivory);
}
function lamp(g,lit){
  oval(g,0,0,7.5,9,ink);oval(g,0,0,6.3,8,lit?rose:blue);
  oval(g,0,0,4,7,lit?gold:pine);oval(g,0,0,2,5,lit?ivory:snow);
  rect(g,-3,-10,6,3,wood);rect(g,-3,7,6,2,gold);
  poly(g,rose,[-2,10,0,8,2,10,1,16,-1,16]);
}
function cottage(g,n,door,k,step,t,half){
  var s,i,knock=sin(step*pi);
  for(s=-1;s<=1;s+=2){
    var q=s<0?k:n<2?0:n===2?step:1;
    place(g,34*s,0,0,.65);g.scale(s,1);g.rotate(.08+.18*door);
    flag(g,half?q*.54:q,t*8+s);
    g.restore();
  }
  oval(g,0,2,48,6,'#15142270');
  stamp(g,'h',-44,-50,88,54,house);
  g.save();g.globalAlpha*=1-door;
  stamp(g,'sn',-41,-53,82,27,frost);g.restore();
  for(s=-1;s<=1;s+=2){
    place(g,12*s,0,0,1);g.scale(s*(1-.94*door),1);
    rect(g,-12,-25,12,25,ink);
    for(i=0;i<3;i++)rect(g,-11,-21+i*6,9,5,n>=2?gold:snow);
    rect(g,-12,-3-2*knock,12,2,wood);g.restore();
  }
  for(i=0;i<3;i++){
    var lit=i<n,m=n===i+1?knock:0;
    place(g,(i-1)*25,-27+3*m,.16*m,1+.18*m);
    stamp(g,lit?'l':'off',-9,-11,18,28,lamp,lit);g.restore();
  }
  if(!door)return;
  g.save();g.globalAlpha*=.57*door;
  for(s=-1;s<=1;s+=2){
    g.scale(-1,1);
    poly(g,gold,[0,-13,58*door,2,15,6,1,8]);
    poly(g,ivory,[0,-13,22*door,5,0,9]);
  }
  g.restore();
  for(s=-1;s<=1;s+=2){
    place(g,s*31,3,0,.57*door);g.scale(s,1);g.rotate(.62);
    orchard(g,door,t);g.restore();
  }
}
function ribbon(g){
  poly(g,ink,[-4,-4,9,-2,5,1,9,5,-4,2]);
  poly(g,jade,[-3,-3,7,-2,3,1,7,4,-3,1]);
  rect(g,-3,-3,2,5,gold);rect(g,0,-2,1,2,mint);
}

function sleeve(g,a,w,v,front,spn,pose,step){
  var calm=v.calmN,h=M.wrist(w.plate,spn,calm?'':pose),leg=calm?0:step===1?1:step===2?-1:0;
  var hit=calm?0:w.hit?sin(pi*w.hit.t):pose==='hit'?.8:0;
  var swing=calm?0:w.lunge?sin(pi*w.lunge.t):pose==='atk'?.8:0;
  place(g,h.x,h.y,h.angle+.53-1.6*hit-.93*swing+.31*leg,h.z*(.45+.5*hit+.25*swing));
  stamp(g,'r',-5,-5,15,11,ribbon);g.restore();
}
function rim(g){
  poly(g,ink,[-8,-3,0,-1,8,-3,6,1,0,4,-6,1]);
  poly(g,gold,[-7,-2,0,0,7,-2,0,3]);
}
function gifts(g,v,a,d){
  var w,i,k=v.calmN?1:out(d/.28);
  for(i=0;i<a.guards.length;i++){
    w=v.vu[a.guards[i]];
    var r=w&&M.worn(v,w,'plate');
    if(!r||r.a!==a)continue;
    place(g,w.x*16+8,w.y*16+16,0,1);
    stamp(g,'v',-9,-4,18,9,rim);g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side)continue;
    var x=w.x*16+8,y=w.y*16+17-k;
    if(k<1&&!M.compactCast(v)){
      var u=1-k,s=i%2?1:-1;
      rect(g,x+(a.x-x)*u+s*14*sin(pi*k),y+(a.y-13*a.scale-y)*u,3,2,pink);
    }
    flower(g,x,y,k,.35+.21*sin(pi*k));
  }
}
D.skfx.kind('oathgarden',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!M.visibleCaster(v,a))return;
  var calm=v.calmN,t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  var k=calm?1:out(t/.36),step=calm?1:out(d/.26),open=a.fin?(calm?1:out(d/.28)):0;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.52)/.49);
    place(g,a.x,a.y,0,a.scale*(.72+.28*k));
    if(a.big)cottage(g,a.n,open,k,step,t,a.half);
    else cups(g,k,open,t,a.half);
    if(a.fin&&!M.compactCast(v))for(var i=0;i<11;i++){
      var q=ramp((d-i*.012)/.87),s=i%2?1:-1;
      var x=a.big?s*(6+i*2+49*q):-61+i*5+78*q,y=a.big?-12-(24+i%5*5)*sin(q*pi)+18*q:-33-5*(i%4)+53*q;
      place(g,x+6*sin(q*7+i),y,i+6*q,1);
      oval(g,0,0,1.8,3.6,i%3?pink:ivory);g.restore();
    }
    g.restore();
    gifts(g,v,a,d);
  }finally{g.restore();}
}});

M.solo.liubei={floor:1,delay:.06,span:1,
  scene:function(g,p){
    if(p.landed||!p.oathGarden||p.oathGarden.cancel)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+19*s,p.y+2,p.x+6*s,p.y+7,s*8,3,jade,mint);
  },
  draw:function(g,p,t,v){
    var a=p.oathGarden;if(!a||a.cancel||!a.fin||!M.visibleCaster(v,a))return;
    var k=out(t*1.5),w=sin(t*pi);
    place(g,a.x,a.y,0,a.scale);
    for(var s=-1;s<=1;s+=2){
      var x=76*k,y=6-24*t;
      stroke(g,2*s,-5,s*x,y,s*29*w,6*w,jade,gold);
      flower(g,s*x,y,s*t*3,.91*w);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=2*pi,ramp=P.ramp,out=P.out;
var ink='#140d29',wine='#640d38',red='#ed1646',rose='#ff7591',ivory='#fff8df',gold='#ffbd5e';
function ruby(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ivory,[0,-7,5,-1,0,7,-5,-1]);
  poly(g,red,[0,-6,4,-1,0,6,-4,-1]);
  poly(g,wine,[4,-1,0,6,-3,-1,0,1]);
  poly(g,rose,[0,-5,0,-1,-3,-1]);
  g.restore();
}

function wings(g,fl,simple){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var h=-6-9*fl,b=-3-6*fl;
    g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(8,b-6,22,h);
    g.quadraticCurveTo(18,b,21,b+5);g.quadraticCurveTo(15,b+3,14,b+9);
    g.quadraticCurveTo(9,b+6,8,8);g.quadraticCurveTo(4,5,0,7);
    g.closePath();g.fillStyle=ink;g.fill();
    g.lineWidth=1;g.strokeStyle=rose;g.stroke();
    poly(g,wine,[2,1,10,b-1,19,h+1,14,b+2,13,b+6,8,3,7,6]);
    if(!simple){
      stroke(g,0,2,22,h,-4,2,red,gold);
      poly(g,red,[3,1,10,b,8,4,8,b+3]);
      poly(g,rose,[10,b,18,b+3,11,b+2]);
    }
    g.restore();
  }
}
function bat(g,x,y,r,k,fl){
  place(g,x,y,r,k);wings(g,fl,true);
  poly(g,ink,[-4,-6,-1,-3,1,-3,4,-6,3,4,0,9,-3,4]);
  oval(g,0,1,2,1,ivory);g.restore();
}
function simple(v){return v.calmN||v.lowFx||v.lite||v.fxK<1;}
X.kind('batwing',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var big=a.big,t=v.gclk-a.at,d=v.gclk-a.mark,small=simple(v),calm=v.calmN;
  var rise=calm?1:out(t/.29),fold=a.fin?ramp((d-.13)/.37):0;
  if(fold>=1)return;
  var pulse=calm||!a.waves.length?0:1-ramp(d/.18);
  var r=(big?17:12)+pulse*1.4,light=a.lit/a.total,i,h;
  place(g,x,y-(big?31:27)*rise,0,(.22+.78*rise)*(calm?1:1-fold));
  g.globalAlpha*=1-fold;
  if(big){
    place(g,0,0,0,1.3+.9*rise);
    wings(g,calm?.3:.33+.56*sin(t*10)-pulse*.55,small);g.restore();
  }
  oval(g,0,0,r+2,r+2,ink);oval(g,0,0,r+1,r+1,big?gold:rose);
  oval(g,0,0,r,r,wine);oval(g,0,0,r-2,r-2,red);

  g.save();g.clip();
  oval(g,(1-light)*r*1.86,0,r-3,r-3,ink);
  if(!small){
    poly(g,ink,[-15,13,-9,1,-6,6,-5,-2,-3,2,0,-11,3,2,5,-2,6,6,9,1,15,13]);
    for(i=-1;i<=1;i++)oval(g,i*5,4*Math.abs(i),.7,1.7,gold);
  }
  g.restore();
  for(i=0;i<a.total;i++){
    h=-pi/2+i*tau/a.total;
    ruby(g,cos(h)*(r+2),sin(h)*(r+2),i<a.lit?.51:.23);
  }
  if(!calm){
    var n=small?2:big?5:4;
    for(i=0;i<n;i++){
      h=i*tau/n+t*4.5;
      var orbit=(big?36:29)+15*(1-rise)-pulse*9;
      bat(g,cos(h)*orbit,14+sin(h)*orbit*.73,.46*cos(h),.33+.11*sin(h),sin(23*t+i));
    }
  }
  g.restore();
}});
function feed(g,a,v,w,i,t,x,y){
  var small=simple(v),calm=v.calmN,last=a.fin&&i===a.waves.length-1;
  var life=last?.47:a.big?.23:.28,q=ramp(t/life),side=i%2?1:-1;
  if(q>=1)return;
  for(var j=0;j<w.hits.length;j++){
    var h=w.hits[j],pos=D.ultfx.follow(v,h),dx=pos[0]-x,dy=pos[1]-y;
    if(v.vu[h.tid]&&v.vu[h.tid].u.veil)continue;
    if(q<.63){
      place(g,dx,dy,calm?0:side*.25,last?1:.76);
      g.globalAlpha*=1-ramp(q/.63);
      var b=calm?0:out(q/.24)*3;
      for(var s=-1;s<=1;s+=2){
        g.save();g.scale(s,1);
        poly(g,red,[.7,-9+b,7,-10+b,4,6+b]);
        poly(g,ivory,[2,-8+b,6,-9+b,4,4+b]);
        g.restore();
      }
      g.restore();
    }
    if(calm)continue;
    var ex=0,ey=last?-6:a.big?-31:-27,bend=(dx>0?1:-1)*(8+4*side);
    var arc=4*q*(1-q),bx=dx*(1-q)+arc*bend,by=dy*(1-q)+ey*q-arc*12;
    if(!small){
      var z=Math.max(0,q-.45),u=4*z*(1-z);
      stroke(g,dx*(1-z)+u*bend,dy*(1-z)+ey*z-u*12,bx,by,-3*side,last?4:2.5,red,rose);
    }
    if(!small&&(last||j===i%w.hits.length))bat(g,bx,by-3,side*.23,.39,sin(25*t));
    ruby(g,bx,by,(last?.74:.51)*(1-.5*q));
  }
}
X.kind('batbite',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  g.save();g.translate(x,y);

  for(var i=a.waves.length-1;i>=0;i--){
    var w=a.waves[i],t=v.gclk-w.at;
    if(t>.47)break;
    feed(g,a,v,w,i,t,x,y);
  }
  if(a.fin&&a.lit){
    var q=ramp((v.gclk-a.mark-.22)/.41);
    if(q>0&&q<1){
      g.globalAlpha*=sin(q*pi);
      ruby(g,0,v.calmN?-14:-23+19*q,a.big?1.36:1);
    }
  }
  g.restore();
}});
M.solo.dracula={delay:.39,span:.69,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-s*21,p.y+6,p.x+s*21,p.y+6,s*15,2+2*p.pulse,wine,rose);
  },
  draw:function(g,p,t){
    var k=out(t/.43),close=ramp((t-.43)/.52);
    place(g,p.x,p.y-8-18*k+17*close,0,.46+.54*k);
    g.save();g.scale(1.74*(1-.94*close),1.45);
    wings(g,1-1.2*k+1.4*close,false);g.restore();
    poly(g,gold,[-12,-9,-5,-5,0,-14,5,-5,12,-9,8,3,0,10,-8,3]);
    poly(g,ink,[-9,-5,-4,-2,0,-10,4,-2,9,-5,7,2,0,8,-7,2]);
    ruby(g,0,0,1.22);
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#191a37',sea='#16508a',jade='#18b6af',mint='#93ffed',ivory='#fffde0';
var brass='#b75821',gold='#ffcd52',red='#d62828',orange='#ff7624';
D.eastwind={
  start:function(c,big){
    if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
    var b=c.S.beats,t=c.V.gclk;
    var a=c.wind={x:c.ux,y:c.uy,at:t,mark:t,r:c.ang,s:c.dx<-.01?-1:1,big:big,
      len:c.tiles.length*16,times:[],hits:[],n:0,fin:false,cancel:false};
    c.dim(big?.64:.42).castPose(mint).sfx('wind').light(a.x,a.y-1,big?38:28,mint,.55,b[0]);
    c.fx('eastwind',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:b[b.length-1]+.64,a:a});
    c.at(.3,function(){if(!a.cancel)c.sfx('wind');});
  },
  blow:function(c,beat,last){
    var a=c.wind;
    a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.n++;a.fin=last;a.hits=[];
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16});
    });
    if(!beat)return;
    c.sfx(last?'fireRoar':'fire').shake(last?(a.big?.42:.3):.1);
    if(last)c.stop(.06).light(c.cx,c.cy,70,orange,.8,.5);
  },
  cancel:function(c){
    c.wind.cancel=true;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};

function fan(g,a,t,d,lite,calm){
  var open=calm?1:out(t/.12),beat=calm||!a.n?0:1-ramp(d/(a.big?.43:.22));
  var fold=a.fin?ramp(d/.32):0;
  if(fold>=1)return;
  var angle=calm?0:-.73+.58*open+.74*beat-.52*fold;
  place(g,-5*a.s,-9,angle*a.s,(a.big?1:.84)*(1-.45*fold));
  g.scale(a.s,1);g.globalAlpha*=1-fold;
  poly(g,ink,[-2,-8,2,-8,2,10,-2,10]);
  poly(g,gold,[-1,-8,1,-8,1,9,-1,9]);
  var n=lite?2:4;
  for(var i=-n;i<=n;i++){
    var k=i/n,h=28-5*k*k;
    place(g,0,0,k*(.08+.86*open)*(1-fold),1);
    g.scale((lite?1.4:1)*(.6+.4*open),1);
    poly(g,ink,[0,1,-4,-13,-3,-22,0,-h-1,4,-20,4,-13]);
    poly(g,mint,[0,0,-3.5,-13,-2.5,-21,0,-h,3.5,-20,3.5,-13]);
    poly(g,ivory,[0,-2,0,-h,3,-20,1,-17,3,-18,3,-13]);
    poly(g,jade,[0,0,-3,-14,0,-10,3,-14]);
    if(!lite)poly(g,sea,[-.5,0,0,-h+4,.64,0]);
    g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);oval(g,0,0,2,2,red);
  stroke(g,0,9,-8,15,beat*9,3,red,orange);g.restore();
}
function fire(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,red,[-2,1,-6,-6,-4,-5,-3,-14,-1,-11,3,-22,3,-10,6,-13,5,-5,2,1]);
  poly(g,orange,[-2,0,-4,-6,-2,-5,-2,-11,0,-8,2,-17,2,-6,4,-8,2,0]);
  poly(g,gold,[-2,0,0,-9,1,-6,3,-8,1,0]);
  poly(g,ivory,[-1,0,0,-5,1,0]);g.restore();
}

function ship(g,a,x,y,u,lite,calm){
  var rock=calm?0:sin(8*u),sink=ramp((u-.68)/.32);
  place(g,x,y+8*sink,.11*rock-.38*sink,.9);
  g.scale(a.s,1);
  stroke(g,-29,1,23,0,5,5,sea,mint);
  poly(g,ink,[-18,-9,-10,-7,10,-7,19,-12,14,-3,10,1,-13,1]);
  poly(g,brass,[-16,-7,9,-6,17,-10,11,-1,-12,-1]);
  poly(g,gold,[-17,-8,9,-7,18,-11,12,-6,-14,-6]);
  if(!lite)for(var i=-2;i<=2;i++)oval(g,i*4,-3.4,1,1,ivory);
  place(g,-3,-7,.23*rock+1.2*sink,1);
  poly(g,ink,[-1,0,-1,-25,1,-25,1,0]);
  poly(g,red,[0,-25,-15,-24,-11,-22,-15,-20,0,-21]);
  var w=calm?1:.3+.7*out(u/.28);
  g.scale(w,1);
  poly(g,ink,[-8,-18,6,-21,11,-13,12,-3,-6,-3,-5,-10]);
  poly(g,gold,[-7,-17,5,-20,10,-13,11,-4,-5,-4,-4,-10]);
  poly(g,ivory,[-7,-17,5,-20,7,-16,-5,-14,-5,-10,8,-12,9,-8,-4,-7,-4,-10]);
  poly(g,red,[-5,-14,8,-16,9,-12,-4,-10,-4,-7,10,-8,11,-4,-5,-4]);
  g.restore();
  var heat=ramp((u-.2)/.33);
  fire(g,-9,-7,-.47,.49+heat*.72);
  if(!lite)fire(g,6,-7,-.34,.24+heat*.7);
  g.restore();
}
function river(g,a,t,lite,calm){
  var i,u,x,y,s=a.s,dx=cos(a.r),dy=sin(a.r);

  var count=Math.ceil(a.n/3),span=a.len<68?.46:.91;
  for(i=count-1;i>=0;i--){
    u=calm?.42:(t-a.times[i*3])/span;
    if(u>=1)break;
    x=10+(a.len-12)*u;y=s*(30+(calm?0:3*sin(i+u*6)));
    place(g,x*dx-y*dy,x*dy+y*dx,0,1);
    g.globalAlpha*=calm?.78:P.fade(u,.13,.8);
    ship(g,a,0,0,u,lite,calm);g.restore();
    if(calm||lite)break;
  }
}

function gust(g,a,t,d,lite,calm){
  var k=a.fin?ramp(d/.49):0,i,u,l=a.len;
  place(g,0,0,a.r,1);g.scale(1,a.s);
  var from=4+(l-4)*k;
  stroke(g,from,6,l+5,6,9,a.big?12:7,a.big?sea:jade,mint);
  stroke(g,from,6,l+5,6,6,3,orange,ivory);
  if(!calm)for(i=a.n-1;i>=0;i--){
    u=(t-a.times[i])/(a.big?.51:.39);
    if(u>=1)break;
    var x=7+u*(l-4),s=i%2?1:-1,h=s*(9+5*sin(pi*u));
    place(g,x,h,0,a.fin?1.18:1);
    g.globalAlpha*=1-ramp((u-.74)/.26);
    g.scale(1,s);
    var hot=u>.39||a.big;
    stroke(g,-Math.min(x,32),-4,4,-1,12,6,hot?red:jade,hot?gold:ivory);
    if(!lite){
      g.beginPath();g.moveTo(-17,3);g.bezierCurveTo(12,15,16,-12,1,-11);
      g.bezierCurveTo(-9,-10,-6,1,1,-3);g.bezierCurveTo(-2,-6,6,-10,5,-5);
      g.quadraticCurveTo(5,4,-17,3);g.fillStyle=hot?orange:mint;g.fill();
      stroke(g,-15,5,8,-5,11,2.4,gold,ivory);
    }
    g.restore();
    if(lite)break;
  }
  g.restore();
}
D.skfx.kind('eastwind',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,lite=v.lite||v.lowFx||v.fxK<1||calm;
  g.save();
  try{
    g.translate(x,y);
    fan(g,a,t,d,lite,calm);
    if(!a.n)return;
    if(a.fin)g.globalAlpha*=1-ramp((d-.22)/.39);
    if(a.big)river(g,a,t,lite,calm);
    gust(g,a,t,d,lite,calm);

    for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i],w=v.vu[h.id];
      if(w&&w.u.veil)continue;
      var hx=w&&!w.gone?(w.x-a.x)*16:h.x,hy=w&&!w.gone?(w.y-a.y)*16:h.y;
      var q=calm?.4:1-ramp(d/(a.fin?.42:.175));
      fire(g,hx+5*a.s,hy+6,a.s*(calm?.3:.48+.2*sin(a.n+i)),(a.fin?.8:.39)+q*.52);
      if(!lite)stroke(g,hx-7,hy+5,hx+9,hy+3,6,3+q*3,red,ivory);
    }
  }finally{g.restore();}
}});
M.solo.zhugeliang={floor:0,delay:.1,span:.85,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx<p.x?-1:1;
    stroke(g,p.x-s*5,p.y+3,p.x+s*14,p.y-6,9*s,3+3*p.pulse,jade,ivory);
  },
  draw:function(g,p,t){

    var dx=cos(p.a),dy=sin(p.a),s=p.tx<p.x?-1:1;
    place(g,p.tx-30*dx-27*dy*s,p.ty-30*dy+27*dx*s,0,1);
    g.scale(s,1);
    for(var i=0;i<5;i++){
      var u=out(t),x=(i-2)*12*u-14+14*t,y=sin(t*7+i)*4;
      stroke(g,x-15,y,x+10,y+1,4,3,sea,mint);
      oval(g,x,y-(i%2?24:15)*t,1.7,2.8,gold);
    }
    place(g,0,0,-.35+.59*sin(t*6),1);
    poly(g,ink,[-12,-1,14,-2,15,1,-12,1]);
    poly(g,red,[10,-1,10,-10,-3,-12,1,-9,-4,-6,10,-5]);
    g.restore();g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#351932',wine='#8c192e',red='#f63823',coral='#ff9470',gold='#ffc33f',brass='#b8631e';
var sky='#237995',mist='#76e2ea',cream='#ffed9e',white='#ffffe6';
D.cloudStaff={
  start:function(c,big){
    c.readBeat=D.cloudStaff.read;
    var t=c.V.gclk,s=c.S,a=c.cloudStaff={big:big,id:c.u.id,face:c.u.face<0?-1:1,
      n:0,count:s.tempo.count,mark:t,at:t,fin:false,cancel:false,hits:[],clones:[]};

    if(!big){
      a.gaps=[];
      for(var i=0,at=0;i<a.count;i++){
        var end=D.ultPart({tempo:s.tempo,bi:0,sub:i,at:s.beats}).at;
        a.gaps.push(end-at);at=end;
      }
    }
    c.dim(big?.52:.3).castPose(gold).sfx('swoosh');
    a.cast=c.v&&c.v.cast;

    c.fx('cloudstaff',{x:c.ux,y:c.uy,a:a,dur:s.beats[0]+1.06});
  },
  hit:function(c,last){
    var a=c.cloudStaff;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){if(!u.veil)a.hits.push(u.id);});
    if(!a.hits.length)return;
    if(last){
      c.boom('quakeHit').shake(a.big?.28:.16).stop(.05);
      if(!c.calm)c.light(c.ux,c.uy,33,gold,.48,.22);
    }else if((a.n-1)%(a.big?24:4)===0)c.boom('whirl');
  },

  read:function(c,events,i){
    if(!events[i].last)return;
    var a=c.cloudStaff,e,u;
    while(++i<events.length){
      e=events[i];
      if(e.t==='seqEnd'||e.t==='skill'||e.t==='beat')break;
      if(e.t!=='spawn')continue;
      u=c.V.sim.byId[e.id];
      if(u&&u.owner===a.id&&u.type==='m_sword')a.clones.push(e.id);
    }
    if(a.clones.length)c.sfx('star');
  },
  cancel:function(c){
    var a=c.cloudStaff;a.cancel=true;
    if(c.v&&a.cast===c.v.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===a.id)c.V.ultDim=null;
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function curl(g,x,y,r,c,b){
  g.beginPath();g.arc(x,y,r,.45,pi*2+.22);
  g.quadraticCurveTo(x+r*.32,y+r*.9,x-.16*r,y);
  g.strokeStyle=c;g.lineWidth=b;g.stroke();
}

function cloud(g,x,y,r,k,big){
  place(g,x,y,r,k);
  var shade=big?sky:brass,light=big?mist:cream;
  g.beginPath();g.moveTo(-21,2);g.quadraticCurveTo(-8,2,-9,-2);
  g.bezierCurveTo(-8,-5,-6,-4,-5,-4);g.bezierCurveTo(-4,-11,6,-10,6,-3);
  g.bezierCurveTo(13,-5,13,5,6,5);g.lineTo(-5,5);g.quadraticCurveTo(-16,5,-21,2);
  g.fillStyle=light;g.fill();g.lineWidth=1.4;g.strokeStyle=shade;g.stroke();
  oval(g,0,-2,5,5,white);oval(g,6,0,4,2,white);oval(g,-6,0,3.3,2.3,white);
  curl(g,.4,-2,3.25,shade,1.1);g.restore();
}

function staff(g,len,small,big){
  rect(g,-len,-2.9,len*2,5.8,ink);
  rect(g,-len,-2,len*2,4,wine);rect(g,-len,-2,len*2,2.8,red);
  rect(g,-len,-1.9,len*2,1,coral);
  for(var i=0;i<2;i++){
    g.scale(-1,1);
    var x=len-8;
    if(i&&!small){
      stroke(g,x,0,x-11,-11,7,4,wine,red);
      stroke(g,x,0,x-4,-14,6,2.5,red,gold);
    }
    rect(g,x,-4,9,8,ink);rect(g,x+1,-3.1,7,6.2,brass);
    rect(g,x+1,-3.1,7,4.4,gold);rect(g,x+1,-2.6,7,1.3,white);
    rect(g,x-2.4,-2.8,1.3,5.6,gold);
    if(!small)poly(g,big?sky:wine,[x+2,0,x+4.5,-2.4,x+7,0,x+4.5,2.4]);
  }
}
function trail(g,r,arc,w,col){
  g.beginPath();g.arc(0,0,r,-arc,0);
  g.lineWidth=w;g.strokeStyle=col;g.stroke();
}

function sweep(g,a,t,d,small,calm){
  var big=a.big,close=a.fin?ramp(d/.26):0,f=a.n/a.count;
  if(close>=1)return;
  if(!big&&!a.fin)f+=Math.min(1,d/a.gaps[a.n])/a.count;
  var theta=calm?.26:-.64+tau*f*(big?3:1)+close*.52;
  var k=calm?1:out(t/(big?.13:.18));
  var reach=big?(calm?51:46+10*f):46;
  var r=reach*(.54+.46*k)*(calm?1:1-.52*close),n=big?Math.min(3,1+Math.floor(a.n/24)):1;
  g.save();g.scale(a.face,.72);g.globalAlpha*=1-close;
  for(var j=0;j<n;j++){
    var h=theta+j*tau/3;
    place(g,0,0,h,1);
    if(a.n){
      var arc=big?1.52:2.16;
      trail(g,r,arc,big?6:8,big?sky:wine);
      trail(g,r-1,arc*.9,4,big?mist:gold);
      trail(g,r-2,arc*.73,1.7,white);
      if(!small){
        trail(g,r+6,arc*.57,1.2,cream);
        cloud(g,r*cos(-arc),r*sin(-arc),pi/2-arc,big?.73:.86,big);
      }
    }
    var start=big?11: -16;
    place(g,(r+start)/2,0,0,1);
    g.scale(1,1.31);staff(g,(r-start)/2,small,big);
    g.restore();g.restore();
  }
  g.restore();
}
function sparks(g,v,a,x,y,d,calm){
  var fade=1-ramp(d/.18);
  if(!fade)return;
  for(var i=0;i<a.hits.length;i++){
    var w=v.vu[a.hits[i]];
    if(!w||w.gone||w.u.veil)continue;
    var dx=w.x*16+8-x,dy=w.y*16+8-y;
    place(g,dx,dy+5,calm?0:Math.atan2(dy,dx),calm?.6:a.fin?1.34:.86);
    g.globalAlpha*=fade;
    poly(g,red,[-6,2,0,-2,4,-7,3,-2,11,0,4,1,7,6,0,2]);
    poly(g,white,[-3,0,1,-1,3,-4,2,-1,8,0,2,1,4,4,1,1]);
    g.restore();
  }
}
function divide(g,v,a,x,y,d,calm){
  for(var i=0;i<a.clones.length;i++){
    var w=v.vu[a.clones[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var dx=w.x*16+8-x,dy=w.y*16+15-y;
    var h=calm?1:out(d/.34),s=dx<0?-1:1;
    g.save();g.globalAlpha*=1-ramp((d-.4)/.42);
    if(h<1)stroke(g,0,0,dx*h,dy*h-15*sin(pi*h),-12,3,gold,white);
    g.translate(dx,dy+1);g.scale(s,.8);
    cloud(g,0,0,0,calm?.88:.42+.61*h,a.big);g.restore();
  }
}
D.skfx.kind('cloudstaff',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a,w=v.vu[a.id];if(a.cancel||!w||w.gone)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  x=w.x*16+8;y=w.y*16+8;
  g.save();
  try{
    g.translate(x,y);
    sweep(g,a,t,d,small,calm);
    if(a.n)sparks(g,v,a,x,y,d,calm);
    if(a.fin&&d<.82)divide(g,v,a,x,y,d,calm);
  }finally{g.restore();}
}});
M.solo.sunwukong={floor:1,delay:.09,span:.94,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x+6*s,p.y+7,p.x+29*s,p.y+12+sin(p.h*pi)*7,6,3,brass,cream);
  },

  draw:function(g,p,t){
    var u=out(t/.55),fold=ramp((t-.56)/.44);
    place(g,p.x,p.y+29+7*sin(t*pi),0,1-fold*.77);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var x=10+26*(1-u),y=-6*u;
      stroke(g,x,y,53-8*u,-9,19,7,brass,gold);
      stroke(g,x,y-1,53-8*u,-10,19,2,cream,white);
      curl(g,x,y,8,ink,6);curl(g,x,y,8,gold,4);
      curl(g,x,y-.7,8,white,1.1);
      cloud(g,44+11*u,-10*u,0,1-.58*u,true);g.restore();
    }
    poly(g,red,[0,-6,5,1,0,8,-5,1]);poly(g,cream,[0,-4,2,1,0,4,-2,1]);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#241438',wine='#86183c',rose='#e43353',sea='#124277',jade='#11b7af',ice='#91fff3';
var gold='#ffc749',brass='#b05a16',white='#fffad8',violet='#8d62e4';
function star(g,x,y,r,c){
  place(g,x,y,0,r);poly(g,c,[0,-1,.22,-.22,.83,0,.22,.22,0,1,-.22,.22,-.83,0,-.22,-.22]);g.restore();
}
function lamp(g,big){
  g.beginPath();g.moveTo(-7,1);g.bezierCurveTo(-24,-10,-18,8,-9,2);
  g.strokeStyle=ink;g.lineWidth=4;g.stroke();g.strokeStyle=gold;g.lineWidth=1.9;g.stroke();
  poly(g,ink,[-9,-3,-5,-7,3,-7,8,-3,12,-4,20,-9,23,-8,16,1,7,5,4,6,9,9,-10,9,-6,6,-12,2,-13,-3]);
  poly(g,brass,[-11,-2,8,-2,14,-4,21,-8,15,0,5,5,1,6,6,8,-7,8,-3,6,-10,3]);
  poly(g,gold,[-11,-2,8,-2,14,-4,21,-8,14,-1,4,3,-4,3,-10,1]);
  poly(g,gold,[-8,-3,-4,-6,3,-6,6,-3]);oval(g,-1,-7,1.7,1.7,gold);
  poly(g,white,[-10,-2,10,-2,1,0,-8,-.5]);oval(g,-1,0,3,3,brass);
  poly(g,big?jade:rose,[-3,0,-1,-2,1,0,-1,2]);star(g,-2,-1,1.3,white);
}

function knot(g,big){
  poly(g,gold,[-10,0,-5,-2,0,-6,5,-2,10,0,5,2,0,6,-5,2]);
  poly(g,big?sea:wine,[-7,0,0,-4,7,0,0,4]);
  star(g,0,0,3.6,white);
}
function tassels(g){
  for(var i=-2;i<=2;i++){
    var y=i*4,x=8-Math.abs(i);
    stroke(g,0,y,x,y+2,1,2,brass,gold);
    oval(g,x,y+2,1.3,1.3,brass);oval(g,x,y+1.6,.95,.95,white);
  }
}

function carpet(g,a,t,small,calm){
  var n=a.n,big=a.big,d=t-a.last,L=a.len;
  var u=calm||a.fin?1:ramp(d/a.span),v=calm?0:a.fin?ramp((d-.06)/.5):0;
  var h=calm?0:sin(pi*u),tip=(n===1?1-u:u)*L;
  var start=-8+v*(L-2),end=n?L+3:8+L*u-5*u;
  var w=big?12:10,turn=n===1?1-.88*h:1,back=cos(a.angle)<-.5?-1:1;
  if(v>=1)return;
  function wave(x){
    if(calm)return 0;
    var k=(x-tip)/17;
    return back*((4+3*v)*sin((x-tip)*.105-1.4+v*3)-h*(n===2?32:n===1?22:12)/(1+k*k)-v*24);
  }
  function cloth(b,c){
    g.beginPath();
    for(var i=0;i<=36;i++){
      var s=i>18?1:-1,x=start+(end-start)*(1-Math.abs(i-18)/18),y=s*b;
      g.lineTo(x+y*.42,wave(x)+y*turn);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  place(g,-a.dy*8,9*(1-Math.abs(a.dy)),a.angle,1);
  g.globalAlpha*=1-v;
  cloth(w+1.5,ink);cloth(w,gold);cloth(w-1,big?sea:wine);
  cloth(w-3,white);cloth(w-4,big?jade:rose);
  for(var x=start+11;x<end-7;x+=20){
    place(g,x,wave(x),0,1);g.transform(1,(wave(x+5)-wave(x-5))*.1,.42,turn,0,0);
    stamp(g,'k'+big,-11,-7,22,14,knot,big);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    x=s>0?end:start;
    place(g,x,wave(x),0,1);g.transform(s,calm?0:sin(t*18+s)*.52,.42,turn*w/10,0,0);
    stamp(g,'tassels',-1,-9,12,22,tassels);g.restore();
  }
  if(!calm&&!a.fin){
    var y=wave(tip),dir=n===1?-1:1;
    stroke(g,tip-dir*40*u,y+back*9,tip+dir*6,y,back*11,5,gold,white);
    star(g,tip,y,small?6:10,white);
  }
  g.restore();
}
var colors={hp:jade,atk:gold,hit:rose};

function spark(g,k){
  stroke(g,-4,10,0,0,6,4,colors[k],white);
  star(g,0,0,5,colors[k]);star(g,0,0,3,white);star(g,-5,6,2,gold);
}
function gifts(g,a,v,d){
  for(var i=0;i<a.gifts.length;i++){
    var r=a.gifts[i],w=v.vu[r.id],k=r.k,u=ramp((d-.07-r.i*.19)/.65);
    if(!u||u>=1||!w||w.gone||w.u.veil||w.u.dead||(r.buff&&w.rally!==r.buff))continue;
    var b=v.calmN?0:u,s=k==='atk'?-1:1;
    place(g,w.x*16+8+s*(7+3*sin(pi*b)),w.y*16+8-10*b,0,v.calmN?.65:sin(pi*u));
    g.scale(s,1);
    stamp(g,'wish'+k,-8,-6,15,18,spark,k);g.restore();
  }
}

function spirit(g){
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    poly(g,ink,[0,-13,12,-10,21,-17,19,-5,15,3,9,9,0,15]);
    poly(g,sea,[0,-12,12,-9,19,-14,18,-4,10,6,0,13]);
    poly(g,jade,[0,12,8,4,14,2,12,7,7,9]);
    poly(g,ice,[0,12,8,8,13,4,10,9]);
    poly(g,ink,[0,-6,14,-8,10,2,4,6,0,8]);
    poly(g,gold,[0,-2,7,-7,15,-8,20,-15,17,-5,8,-3,3,0]);
    poly(g,white,[2,1,12,-3,8,2,4,3]);
    oval(g,6,1,.85,1.9,brass);
    poly(g,gold,[0,-8,6,-13,9,-17,9,-11,6,-7,0,-4]);
    oval(g,15,6,2,2,gold);star(g,15,9,3,white);g.restore();
  }
  poly(g,brass,[0,-18,5,-11,0,-4,-5,-11]);
  poly(g,rose,[0,-17,4,-11,0,-6,-4,-11]);star(g,-1,-12,3,white);
}
function plume(g){
  poly(g,ink,[0,5,7,-3,23,-6,36,-12,32,-3,24,3,32,1,26,8,15,10,6,8]);
  stroke(g,0,6,34,-10,6,16,sea,jade);
  stroke(g,5,5,30,3,7,9,violet,ice);
  stroke(g,7,5,34,-10,6,6,jade,white);
  star(g,26,-5,3,gold);
}
function sky(a,v,x,y){
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,W=v.W/v.k,H=v.H/v.k;
  var z=Math.min(W/125,H/130,a.big?1.25:1.13),px=x+a.mx,py=y+a.my;
  if(Math.abs(a.dy)>.7)px+=px-l<W*.5?53:-53;
  px=Math.max(l+56*z,Math.min(l+W-56*z,px));
  var below=H>185&&py-top<H-115;
  return {x:px,y:below?py+74:Math.max(top+23*z,py-51*z-9),z:z,
    lamp:below?py+116:Math.min(top+H-15,py+33)};
}
function wishes(g,a,d,small,calm,q){
  var z=calm?1:out(d/.17),b=calm?0:sin(d*8),k=calm?1:out((d-.06)/.34);
  var up=calm?0:ramp((d-(a.big?.89:.68))/.34);
  place(g,q.x,q.lamp,0,1);
  var height=(q.y-q.lamp)*(q.y<q.lamp-50?.87+.13*k:k)*(1-up*.22),sw=4*b;
  if(!small&&k){
    var bend=q.y>q.lamp-50?16:73;
    stroke(g,2,-9,sw,height,bend*k,20*k,sea,violet);
    stroke(g,2,-9,sw,height,(bend+7)*k,9*k,jade,ice);
  }
  place(g,sw,height,0,q.z*k*(1-up));
  for(var s=-1;s<=1;s+=2){
    place(g,s*9,0,s*(.84*(1-k)-.11*b),1);
    g.scale(s*(.35+.65*k),1);
    stamp(g,'wing',-1,-13,39,25,plume);g.restore();
  }
  stamp(g,'spirit',-22,-19,44,36,spirit);g.restore();
  place(g,-22,0,calm?0:-.22*(1-z),z*1.2);
  if(!small)oval(g,-1,10,15,2,ink);
  stamp(g,'lamp'+a.big,-20,-11,45,22,lamp,a.big);g.restore();
  g.restore();
}
function burst(g,big){
  for(var i=0;i<4;i++){
    place(g,0,0,i<2?(i?-.68:.68):0,[1,1,1.33,1][i]);
    g.scale(i<2?.84:2.2,1);star(g,0,0,15,[big?jade:rose,gold,gold,white][i]);g.restore();
  }
}
X.kind('lampWish',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=t-a.last,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    g.translate(x,y);
    if(!a.fin||d<.56)carpet(g,a,t,small,calm);
    if(a.n&&d<.30){
      var u=ramp(d/.30);
      for(var i=0;i<a.hits.length;i++){
        var hit=a.hits[i],r=calm?.43:a.fin&&i===a.focus?(a.big?1.95:1.57):.61;
        place(g,hit[0],hit[1],a.n%2?.12:-.12,calm?r:r*(.55+.53*sin(pi*u)));
        g.globalAlpha*=1-u*u;
        stamp(g,'pop'+a.big,-38,-21,76,42,burst,a.big);g.restore();
      }
    }
    if(!a.fin||!a.ks.length)return;
    g.translate(-x,-y);g.globalAlpha*=1-ramp((d-(a.big?.93:.72))/.30);
    wishes(g,a,d,small,calm,sky(a,v,x,y));
    gifts(g,a,v,d);
  }finally{g.restore();}
}});

D.lampWishes=function(v,e){
  var c=v.skLast&&v.skLast[e.id],a=c&&c.lamp;
  if(a&&a.fin&&!a.cancel&&!a.ks.length&&e.ks)a.ks=e.ks.slice(0,a.big?2:1);
};

function cuff(g,a,w,v,front,spn,pose){
  var atk=!v.calmN&&pose==='atk';
  place(g,atk?5:3,-4,atk?-.7:.84,atk?.59:.36);
  stamp(g,'tassels',-1,-9,12,22,tassels);g.restore();
}
function read(c,es,i){
  if(!es[i].last)return;
  var start=i;
  while(++i<es.length&&!M.beatBoundary(es[i].t)){
    var e=es[i];
    if(e.t==='wiWish'&&e.id===c.u.id){
      var order=-1;
      for(var j=start+1;j<i;j++){
        var h=es[j];
        if(h.t==='say'&&h.id===c.u.id&&!h.sk){order++;continue;}
        var k=e.ks[order],buff=null;
        if(k==='atk'&&h.t==='buff'&&h.s==='atk')buff=M.bestow(c,es,j,'atk',cuff);
        if(buff||k==='hp'&&h.t==='heal'&&h.v>0&&!h.drain||k==='hit'&&h.t==='hit'&&h.v>0&&h.by===c.u.id)
          c.lamp.gifts.push({id:h.id,i:order,k:k,buff:buff});
      }
      return;
    }
  }
}
function strike(c,last){
  var a=c.lamp,near=Infinity;
  a.n++;a.last=c.V.gclk-a.at;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){
    if(u.veil)return;
    var d=Math.hypot(x-c.cx,y-c.cy);
    if(d<near){near=d;a.focus=a.hits.length;}
    a.hits.push([(x-a.x)*16,(y-a.y)*16]);
  },6);
  if(!last){c.sfx('swoosh');return;}
  c.boom('holy').light(c.cx,c.cy,30,gold,.48,.31);
  if(!c.calm&&a.hits.length)c.shake(a.big?.4:.24).stop(a.big?.065:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aladdin',big),{tier:big?5:4,guest:'aladdin',own:1,
    motion:big?'양탄자가 세 번 날고 두 소원이 빛난다':'양탄자를 펴고 소원 하나 밝히기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var s=c.S,span=s.beats[0]/s.tempo.count,from=c.e.from||[c.ux,c.uy],len=0;
      c.tiles.forEach(function(tile){len=Math.max(len,Math.hypot(tile[0]-from[0],tile[1]-from[1])*16);});
      c.dim(big?.89:.47).castPose(gold).sfx('swoosh');
      var a=M.bindCast(c,'lamp',read,{last:0,n:0,big:big,fin:false,cancel:false,ks:[],hits:[],gifts:[],span:span,
        x:from[0],y:from[1],mx:(c.cx-from[0])*16,my:(c.cy-from[1])*16,dy:c.dy,len:len||16,angle:c.ang});
      c.fx('lampWish',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,a:a,dur:s.beats[0]+1.32});
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.lamp.cancel=true;
      M.cancelCast(c);
    }
  });
});

function tower(g){
  poly(g,ink,[-6,0,-6,-10,-8,-12,-5,-18,0,-22,5,-18,8,-12,6,-10,6,0]);
  poly(g,jade,[-7,-12,-4,-18,0,-21,4,-18,7,-12]);
  poly(g,sea,[0,-21,4,-18,7,-12,2,-12]);
  P.rect(g,-7,-12,14,2,gold);
  for(var j=-1;j<=1;j++)oval(g,j*3.5,-5,1,2.2,gold);
  star(g,0,-22,3,white);
}
M.solo.aladdin={floor:1,delay:.1,span:1.02,
  scene:function(g,p){
    if(!p.landed&&!(p.lamp&&p.lamp.cancel))star(g,p.x-8*cos(p.a),p.y+4,4+p.h*3,gold);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cancel||v.sim.result||!a.ks.length)return;
    var q=sky(a,v,a.x*16+8,a.y*16+8);
    place(g,q.x,q.y,0,q.z);
    for(var i=-1;i<=1;i+=2){
      for(var j=0;j<2;j++){
        var h=out((t-j*.13)/.31)*(1-ramp((t-.7)/.3));
        place(g,i*(31+14*j),8-h*5,0,h*(j?.69:1.04));
        stamp(g,'tower',-9,-26,18,27,tower);g.restore();
      }
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var stamp=P.stamps(true),rect=P.rect;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#142041',wood='#863732',red='#ec3948',gold='#ffc14d';
var cream='#fff3cb',teal='#086b79',ice='#73edff',blue='#2054c4',snow='#f6ffff';
D.skfx.sound('snowDrum',function(tone,noise){
  noise(.054,.17,660,1.2);tone(182,73,.22,'sine',.16);tone(90,51,.28,'sine',.12,.012);
},1.1);
D.clubFire={
  start:function(c,big){
    c.dim(.32).castPose(big?gold:ice);
    var a=M.bindCast(c,'clubFire',D.clubFire.read,{big:big,mark:c.V.gclk,n:0,fin:false,
      wait:c.S.beats[0],sim:c.V.sim,heals:[],shields:[]});
    c.fx('clubfire',{a:a,dur:a.wait+1.46});
  },
  tap:function(c,last){
    var a=c.clubFire;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.heals=[];
    c.sfx(a.big?'open':'snowDrum');
    if(last)c.boom('heal').light(c.ux,c.uy,32,a.big?gold:ice,.48,.35);
  },

  read:function(c,events,i){
    var a=c.clubFire,ids=events[i].ids||[],e,w;
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      if(ids.indexOf(e.id)<0)continue;
      w=c.V.vu[e.id];
      if(!w||w.u.side!==c.u.side)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain&&a.heals.indexOf(e.id)<0)a.heals.push(e.id);
      if(a.n===1&&M.wardEvent(c,w,events,i,ward))a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:M.cancelCast
};

function ward(g,a,w,v){

  if(v.sim.result||(!a.cut&&(!a.fin||v.gclk-a.mark<.85)))return;
  var k=w.vow.shd.p/w.vow.full;
  crystal(g,-5,0,0,.25+.32*k);
}
function crystal(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'snow',-10,-10,20,20,flake);g.restore();
}
function flake(g){
  for(var i=0;i<6;i++){
    g.rotate(pi/3);
    poly(g,blue,[-1,0,-1.5,-3,-4,-6,-1,-5,0,-9,1,-5,4,-6,1.5,-3,1,0]);
    poly(g,ice,[-1,0,-1,-3,-3,-6,0,-4,3,-6,1,-3,1,0]);
    poly(g,snow,[-1,0,0,-8,1,0]);
  }
}
function flame(g,x,y,k,t,warm){
  place(g,x,y,sin(t)*.18,k);
  stamp(g,warm?'day':'night',-9,-17,18,24,fire,warm);
  g.restore();
}
function fire(g,warm){
  for(var i=0;i<3;i++){
    g.fillStyle=i===2?snow:i?warm?gold:ice:warm?red:blue;
    g.beginPath();g.moveTo(0,6);
    g.bezierCurveTo(-11,4,-6,-5,-6,-9);
    g.quadraticCurveTo(-2,-4,-2,-7);
    g.quadraticCurveTo(-3,-12,5,-16);
    g.bezierCurveTo(2,-8,13,-1,0,6);g.fill();
    g.translate(0,1.5);g.scale(.64,.67);
  }
}

function drum(g,a,t,d,still){
  var up=still?.65:out(d/.32)*(a.fin?1:1-.88*ramp((t/a.wait-.74)/.26));
  var hit=still?0:1-out(d/.26);
  stamp(g,'feet',-29,-28,34,32,feet);
  place(g,-13,-25,0,1+.09*hit);
  stamp(g,'skin',-27,-23,50,46,skin);
  crystal(g,0,0,up,.95+hit*.6);g.restore();
  place(g,29,-7,-1.13+.97*up,1);
  stamp(g,'stick',-12,-48,25,61,stick);
  g.restore();
}
function feet(g){
  for(var i=-1;i<=1;i+=2)stroke(g,-12,-23,-12+14*i,0,0,7,wood,gold);
}
function skin(g){
  oval(g,-4,0,22,22,ink);oval(g,-4,0,20.4,20.5,red);
  oval(g,0,0,21,21,ink);oval(g,0,0,19.5,19.5,gold);oval(g,0,0,17,17,cream);
  for(var i=0;i<16;i++)oval(g,18.2*cos(pi*i/8),18.2*sin(pi*i/8),.95,.95,wood);
  oval(g,0,0,13,13,blue);
  g.fillStyle=red;g.beginPath();g.arc(0,0,13,pi,2*pi);g.arc(6.5,0,6.5,0,pi,true);
  g.arc(-6.5,0,6.5,0,pi);g.fill();
}
function stick(g){
  poly(g,ink,[-3,3,-3,-18,-8,-23,-8,-42,0,-47,8,-42,8,-23,3,-18,3,3]);
  poly(g,wood,[-2,2,-2,-20,-6,-24,-6,-41,0,-45,6,-41,6,-24,2,-20,2,2]);
  for(var i=0;i<3;i++){
    var y=-24-8*i;
    poly(g,gold,[-7,y-2,7,y-2,7,y+1,-7,y+1]);
    poly(g,cream,[-11,y,0,y-3,11,y,0,y+2]);
  }
  stroke(g,0,0,7,11,-4,4,red,gold);
  oval(g,0,1,3.4,3.4,gold);oval(g,0,1,2,2,teal);
}

function fold(g,i){
  var h=i?22:32,j=54-h;
  poly(g,ink,[0,0,-6,-54,6,-54]);
  poly(g,i?cream:snow,[-1.5,-15,-5.2,-51,5.2,-51,1.5,-15]);
  poly(g,red,[-5,-50,-5.3,-53,5.3,-53,5,-50]);
  poly(g,i?teal:blue,[-1.5,-15,-h*.1,-h,j*.1,-j,1.5,-15]);
  stroke(g,0,0,-2,-18,0,3,wood,gold);
  stroke(g,-1.7,-17,-5,-50,0,.95,wood,gold);
}
function fan(g,a,d,t,still,lite){
  var step=still?1:out(d/.29),q=a.fin?(still?1:ramp((d-.24)/.34)):0;
  var angle=.31+.35*(a.n-1+step),count=lite?8:14,i,b=angle/count;
  if(q<1){
    place(g,0,0,0,1-.63*q);
    g.globalAlpha*=1-q;
    for(i=0;i<count;i++){
      place(g,0,0,-angle+(2*i+1)*b,1);
      g.scale(10*sin(b),cos(b));stamp(g,'fold'+(i%2),-7,-55,14,56,fold,i%2);
      g.restore();
    }
    oval(g,0,-38,8,8,red);oval(g,0,-38,5,5,gold);
    for(i=-1;i<=1;i+=2){
      place(g,0,0,i*angle,1);
      stroke(g,0,3,0,-56,0,4,wood,gold);oval(g,0,-53,2,2,gold);
      g.restore();
    }
    oval(g,0,0,6,6,ink);oval(g,0,0,4.5,4.5,gold);oval(g,0,0,2.8,2.8,red);
    g.restore();
  }
  for(i=0;i<a.n;i++){
    var s=i===0?0:i===1?-1:1,z=s*angle*.73;
    flame(g,51*sin(z)*(1-q)+s*q*45,(-51*cos(z)-3)*(1-q)-(s?34:67)*q,
      (i+1===a.n?.65+.35*step:1)*(1-.31*q),t*6+i,i===2);
  }
}

function blade(g){
  poly(g,blue,[0,2,-12,-18,-9,-13,-14,-41,-7,-35,-6,-51,6,-51,7,-32,15,-42,10,-14,14,-19]);
  poly(g,ice,[0,0,-10,-22,-7,-18,-10,-37,0,-51,9,-33,7,-16,11,-22]);
  poly(g,ink,[0,1,-6,-12,-7,-49,-3,-50,-3,-68,3,-68,3,-50,7,-49,6,-12]);
  poly(g,snow,[0,-2,-4,-13,-5,-48,5,-48,4,-13]);
  poly(g,'#63a4ee',[0,-4,0,-47,5,-47,4,-13]);
  rect(g,-2,-67,4,17,wood);
  for(var i=0;i<4;i++)rect(g,-2,-66+4*i,4,1,red);
  poly(g,ink,[-18,-54,-7,-51,0,-54,7,-51,18,-54,13,-46,0,-44,-13,-46]);
  poly(g,gold,[-16,-52,-6,-49,0,-52,6,-49,16,-52,12,-47,0,-45,-12,-47]);
  oval(g,0,-67,4,4,gold);oval(g,0,-67,2.4,2.4,ice);
}
function winter(g,a,t,d,still,lite){
  var q=a.fin?(still?1:ramp((d-.08)/.31)):0;
  if(q<1){
    place(g,0,0,0,1.1-.63*q);g.globalAlpha*=1-q;
    drum(g,a,t,d,still);g.restore();
  }
  if(q){
    place(g,0,0,0,q);
    for(var s=-1;s<=1;s+=2){
      var wind=sin(t*7+s);
      stroke(g,2*s,0,s*(15+5*wind),-63,-19*s,14,blue,ice);
      stroke(g,s*5,-4,s*(24-3*wind),-38,-13*s,8,teal,snow);
      flame(g,s*(13+wind*3),-41,.96,t*6+s,false);
    }
    stamp(g,'blade',-20,-72,40,75,blade);
    crystal(g,0,-49,t*2,.84);g.restore();
  }
  for(var i=0;i<(lite?7:a.fin?20:10);i++){
    var u=(t*(.39+.045*(i%4))+i*.39)%1,x=(i%2?1:-1)*(22+i*17%65+9*sin(u*5+i));
    crystal(g,x,-75+u*93,i+u*3,(i<10?.68+(i%3?.12:.84)*q:(i%3?1.28:1.67)*q)*sin(pi*u));
  }
}

function valley(g){
  rect(g,-34,-66,68,67,ink);
  rect(g,-29,-62,58,62,'#7fc6ef');
  rect(g,-29,-46,58,46,'#ffdfac');
  oval(g,10,-44,10,10,cream);oval(g,10,-44,7,7,snow);
  poly(g,'#5273a4',[-29,-39,-17,-50,2,-33,18,-40,29,-36,29,-14,-29,-14]);
  poly(g,snow,[-27,-41,-17,-50,-4,-38,-17,-44,-20,-41,-19,-44]);
  poly(g,teal,[-29,-33,-6,-26,29,-36,29,0,-29,0]);
  poly(g,'#73bd78',[-29,-23,-5,-19,29,-26,29,0,-29,0]);
  g.fillStyle=snow;g.beginPath();g.moveTo(-6,-27);g.bezierCurveTo(16,-24,-12,-18,-18,0);
  g.lineTo(18,0);g.bezierCurveTo(-8,-16,22,-24,-6,-27);g.fill();
  for(var i=0;i<31;i++)oval(g,(i%2?1:-1)*(10+i*7%17),-23+i*9%17,1.5,1.2,i%4?snow:cream);
  for(i=-1;i<=1;i+=2){
    rect(g,32*i-2,-64,4,64,red);rect(g,32*i,-64,1,64,gold);
  }
  poly(g,ink,[-44,-74,-19,-69,19,-69,44,-74,35,-62,-35,-62]);
  poly(g,teal,[-40,-71,-14,-67,14,-67,40,-71,35,-65,-35,-65]);
  poly(g,cream,[-43,-74,0,-71,43,-74,33,-70,0,-68,-33,-70]);
  rect(g,-35,-64,70,1,gold);
}
function panel(g){
  rect(g,0,-62,29.5,62,wood);rect(g,1,-61,27,60,'#bb2936');
  for(var i=0;i<2;i++){
    var y=-58+32*i;
    rect(g,4,y,21,22,wood);rect(g,5,y+1,19,20,red);
    for(var j=0;j<3;j++)rect(g,9+5*j,y+1,1,20,wood);
  }
  oval(g,23,-31,4,4,ink);oval(g,23,-31,3,3,gold);oval(g,23,-31,1.7,1.7,wood);
}
function flowers(g){
  for(var i=-1;i<=1;i++){
    var x=i*4,y=-8-4*(1-i*i);
    stroke(g,0,1,x,y,2,1.6,teal,'#a7ed88');
    oval(g,x,y,3,3,'#efafa9');oval(g,x-1,y,2,2,snow);oval(g,x+1,y-2,2,2,snow);
  }
}
function gateway(g,d,still,lite,side){
  var up=still?1:ramp((d-.14)/.28),swing=still?1:ramp((d-.43)/.38);
  if(!up)return;
  place(g,0,0,0,1);g.scale(1,up);g.globalAlpha*=up;
  stamp(g,'gate',-45,-75,90,77,valley);
  for(var s=-1;s<=1;s+=2){

    place(g,-29*s,0,0,1);
    g.transform(s*cos(swing*2.12),.18*sin(swing*2.12),0,1,0,0);
    stamp(g,'panel',-1,-63,32,64,panel);g.restore();
    for(var i=0;i<(lite?4:8);i++){
      var k=still?1:out((d-.64-i*.038)/.27);
      if(!k)continue;
      var r=i/(lite?3:7);
      place(g,s*(18+67*r+side*r*.6)-side*r,5-30*r*r,s*.14*sin(d*3+i),k*(1.22+.28*(i%2)));
      stamp(g,'flowers',-9,-18,18,20,flowers);g.restore();
    }
  }
  g.restore();
}
function seal(g,big){
  poly(g,ink,[-9,-4,0,-1,9,-4,7,1,0,5,-7,1]);
  poly(g,big?gold:ice,[-8,-3,0,0,8,-3,6,1,0,4,-6,1]);
}
function badges(g,v,a,d,from,x0,y0){
  var i,m,w;
  for(i=0;i<a.shields.length;i++){
    m=a.shields[i];w=v.vu[m.id];
    var r=w&&M.worn(v,w,'vow');if(!r||r.shd!==m.b)continue;
    place(g,w.x*16+8,w.y*16+15,0,.55+.45*m.b.p/r.full);
    stamp(g,a.big?'gold':'ice',-10,-5,20,11,seal,a.big);
    g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var k=v.calmN?1:out(d/.38),x=w.x*16+18,y=w.y*16+14-6*k;
    if(from&&i<4&&k<1){
      var sx=x0+(x>x0?26:-26),sy=y0-26;
      stroke(g,sx,sy,x,y,(x>x0?1:-1)*29,4*sin(pi*k),a.big?red:blue,a.big?gold:ice);
    }
    if(a.big)flame(g,x,y,.37+.08*a.n,v.calmN?0:d*5,a.fin);
    else crystal(g,x,y,k,.53+.15*a.n);
  }
}
D.skfx.kind('clubfire',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n||v.sim.result)return;
  var w=M.visibleCaster(v,a),still=v.calmN,lite=M.compactCast(v),d=v.gclk-a.mark,t=still?0:v.gclk-a.at;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-1.02)/.38);
    if(w){
      var x=w.x*16+8,y=w.y*16+8,top=y-v.cam.y,room=v.H/v.k-top;

      var below=room>112||top<51,k=Math.max(.33,Math.min(1.26,(below?room-26:top-22)/78));
      var left=v.cam.x,right=left+v.W/v.k;

      var side=v.skillPreview&&!below?36:0;x+=side*k;
      if(x>=left&&x<=right)x=Math.max(left+55*k,Math.min(right-55*k,x));
      var base=y+(below?22+76*k:-22);
      place(g,x,base,0,k);
      if(a.big){
        if(a.fin)gateway(g,still?1:d,still,lite,side);
        fan(g,a,d,t,still,lite);
      }else winter(g,a,t,d,still,lite);
      g.restore();
    }
    badges(g,v,a,d,w&&!lite,x,base);
  }finally{g.restore();}
}});

M.solo.dokkaebi={floor:1,delay:.32,span:.79,
  scene:function(g,p){
    var a=p.clubFire;if(!a||a.cut||a.sim.result||p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*6,p.y+6,p.x+s*19,p.y,p.pulse*12*s,2,blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.clubFire;if(!a||a.cut||!a.fin||v.sim.result)return;
    for(var s=-1;s<=1;s+=2){
      var k=out(t),x=p.x+s*(12+36*k),y=p.y+5-12*sin(pi*t);
      stroke(g,p.x+s*6,p.y+6,x,y,18*s,5*sin(pi*t),s<0?teal:red,gold);
      crystal(g,x,y,t*4,.86*sin(pi*t));
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,oval=P.oval,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#141b3b',pine='#174265',sky='#328ec9',blue='#96e1ff',snow='#f8ffff';
var red='#bb1733',fire='#fc4924',gold='#ffbc45',pink='#ff789d';
D.snowPass={
  cast:function(c,big){
    var S=c.S,T=S.tempo,first=T&&D.ultPart({tempo:T,bi:0,sub:0,at:S.beats});
    var a=c.pass={x:c.ux,y:c.uy,r:c.a0,n:0,big:big,at:c.V.gclk,mark:c.V.gclk,fin:false,cancel:false,
      lead:first?first.at:S.beats[0],end:S.beats[S.beats.length-1],len:Math.min(S.len,c.tiles.length)*16,hits:[]};
    c.castPose(fire).pose('back',a.lead,3).sfx('swoosh').light(a.x,a.y,23,gold,.55,a.lead);
    c.fx('snowPass',{a:a,x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.end+.69});
  },
  strike:function(c,last){
    var a=c.pass;
    if(!a.n)a.breakAt=c.V.gclk;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);});
    if(last)c.boom('quakeHit').shake(.17).stop(.055);
    else if(a.n===1)c.sfx('fire');
  }
};

function crag(g,x,y,h,q,fall){
  place(g,x,y,0,h);
  poly(g,ink,[-19,0,-10,-9,-7,-9,0,-24,6,-15,9,-14,18,0]);
  poly(g,sky,[-17,-1,-9,-8,-6,-8,0,-22,4,-6,15,-1]);
  poly(g,pine,[0,-22,5,-14,8,-13,16,-1,10,-2,3,-6,-1,-3,2,-12]);

  g.save();
  if(fall){g.translate(0,fall*6);g.globalAlpha*=1-.78*fall;}
  poly(g,snow,[-12,-6,-7,-9,0,-23,5,-14,9,-11,4,-12,2,-9,0,-16,-5,-6,-6,-9]);
  poly(g,blue,[0,-23,5,-14,9,-11,4,-12,2,-9,3,-14]);
  g.restore();
  if(q){
    poly(g,fire,[-13,-3,-3,-13,-4,-15,0,-19,7,-11,3,-11,9,-4,0,-10,2,-13,0,-16,-2,-14,-1,-12]);
    poly(g,gold,[-10,-6,-2,-13,-3,-15,0,-18,5,-12,2,-12,6,-7,0,-11,2,-13,0,-17,-2,-15,-1,-13]);
  }
  g.restore();
}

function steed(g,t,j,small){
  var b=sin(t*23+j),step=cos(t*23+j);
  for(var i=-1;i<=1;i+=2)for(var s=-1;s<=1;s+=2){
    var u=i*step,d=i*s*5+u*8,heel=10+u*3;
    place(g,s*7,0,0,1);
    poly(g,i<0?sky:blue,[-3,0,3,0,d*.72+3,5,d+1,heel,d-2,heel,d*.72-2,6]);
    stroke(g,d,heel,d-12,heel+3,-2,2,sky,snow);g.restore();
  }
  stroke(g,-9,-4,-36,-5+b*7,-11,8,sky,snow);
  poly(g,pine,[-15,-2,-9,-8,3,-7,9,-17,14,-21,15,-16,22,-10,20,-6,14,-9,9,1,6,4,-5,3,-11,5]);
  poly(g,snow,[-13,-2,-9,-7,3,-6,10,-15,13,-18,14,-14,21,-10,20,-8,13,-11,8,1,1,2,-6,0,-11,3]);
  poly(g,blue,[-10,-4,2,-3,11,-13,8,-1,1,2,-6,0,-11,3]);
  stroke(g,12,-15,-8,-14+3*b,6,5,sky,blue);
  oval(g,15,-12,1,.8,ink);
  if(!small)stroke(g,8,-8,-25,-12-b*5,-8,5,red,pink);
  oval(g,8,-7,2,2,gold);
}
function flake(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,pine,[-3,2,-1,-6,3,-12,4,-3,2,3]);
  poly(g,blue,[-2,2,0,-6,3,-11,3,-3,1,2]);
  poly(g,snow,[0,0,0,-6,3,-11]);g.restore();
}

function bank(g,x,y,z,turn){
  place(g,x,y,turn,z);
  g.beginPath();g.moveTo(-24,7);g.quadraticCurveTo(-13,3,-10,-5);
  g.bezierCurveTo(-4,-20,13,-12,12,-2);g.quadraticCurveTo(16,9,3,12);
  g.quadraticCurveTo(-5,14,-24,7);g.fillStyle=sky;g.fill();
  oval(g,0,0,12,10,'#b8dcfa');
  oval(g,-5,-2,8,8,snow);oval(g,1,-4,8,7,snow);
  g.beginPath();g.moveTo(-22,6);g.quadraticCurveTo(-14,5,-9,-6);
  g.bezierCurveTo(-4,-16,10,-12,10,-4);g.quadraticCurveTo(10,4,1,3);
  g.quadraticCurveTo(8,1,5,-4);g.quadraticCurveTo(-1,7,-22,6);g.fillStyle=snow;g.fill();
  g.restore();
}
function slide(g,front,width,t,small){
  place(g,front,0,0,width);
  var w=front/width;
  poly(g,sky,[-w,-6,-24,-32,0,-24,5,21,-24,33,-w,7]);
  poly(g,blue,[-w,-6,-21,-29,0,-24,2,21,-21,30,-w,5]);
  for(var i=-2;i<=2;i++){
    var b=i*1.9+t*14,x=-Math.abs(i)*6+4*sin(b),y=i*12+3*cos(b);
    if(!small){
      stroke(g,-w,y*.4,x,y,i*6,6,sky,snow);
      bank(g,x-21,y,.92+.17*sin(b+2),.22*i);
    }
    bank(g,x,y,1.22+.19*cos(b),.2*i+.23*sin(b));
  }
  if(!small)for(i=0;i<18;i++){
    var k=(i*.387+t*1.85)%1,h=(i%2?1:-1)*(10+26*sin(k*pi)+i%7);
    stroke(g,-w*(1-k)-8,h,-w*(1-k)+i%5*4,h+i%3-1,1,2+i%2,blue,snow);
    oval(g,-w*(1-k)+13,h+3,1+i%2,1,snow);
    oval(g,5+16*k,h*.93,2.1-k*1.7,2.1-k*1.7,snow);
  }
  g.restore();
}
function draw(g,p,f,time,V,x,y){
  var a=p.a;if(a.cancel)return;
  var t=V.gclk-a.at,d=V.gclk-a.mark,calm=V.calmN,small=M.compact(V);
  var L=a.len,r=a.r,X=cos(r),Y=sin(r),i,u,side,q=calm?1:out(t/a.lead),drift=calm?0:out(d/.36);
  var fade=a.fin?1-ramp((d-.12)/.42):1;
  var fall=a.n?(calm?1:out((V.gclk-a.breakAt)/.26)):0;
  var h=(small?1.75:2.55)*(.55+.45*q),px=X*17+Y*18,py=-4+Y*10;
  g.save();g.translate(x,y);g.globalAlpha*=fade;

  if(!a.fin||d<.32){
    g.save();g.globalAlpha*=a.fin?1-ramp((d-.08)/.24):.96;
    if(!small){
      crag(g,px+34,py-2,h*.64,false);crag(g,px-29,py,h*.76,false);
    }
    crag(g,px,py+fall*6,h,a.n,fall);
    var ax=px,ay=py-h*17;
    if(!a.n){
      var v=calm?1:ramp(t/a.lead);
      place(g,ax*v,ay*v-7*sin(v*pi),Math.atan2(ay,ax),.83);
      stroke(g,-35*q,0,5,0,0,6,red,gold);
      poly(g,fire,[-15,-6,12,0,-15,6,-9,0]);poly(g,snow,[-6,-3,9,0,-6,3]);g.restore();
    }else if(fall<1){
      for(i=-1;i<=1;i++)bank(g,px+i*15+X*25*fall,ay*(1-fall)+i*i*8,.73+fall*.45,1.57-i*.53);
      oval(g,ax,ay,12*(1-fall),12*(1-fall),fire);
      oval(g,ax,ay,8*(1-fall),8*(1-fall),gold);
    }
    g.restore();
  }
  place(g,0,0,r,1);
  if(a.n){

    u=calm?.77:ramp((V.gclk-a.breakAt)/(a.end-a.lead+.19));
    var front=14+Math.max(0,L-21)*u;
    slide(g,front,(small?.66:a.big?1.08:.96)*(.52+.48*fall),calm?0:t,small);
  }
  for(side=-1;side<=1;side+=2){
    stroke(g,3,side*6,L+6,side*6,side*(a.n?5:1),a.n?4:2,a.n?sky:red,a.n?snow:gold);
  }
  g.restore();
  if(a.n){
    for(i=0;i<a.hits.length;i++){
      var hit=a.hits[i],s=i%2?1:-1;
      place(g,hit[0],hit[1]+3,r,1);
      flake(g,6+9*drift,s*6,s*.96,.93);
      if(!small)flake(g,3+18*drift,-s*7,-s*1.4,.57);
      if(d<.09)stroke(g,-7,-s*8,11,s*7,4,4,a.n===1?fire:sky,snow);
      g.restore();
    }
    if(a.big){
      for(i=small?0:-1;i<=(small?0:1);i++){
        var k=front+2-Math.abs(i)*11;
        place(g,X*k-Y*i*23,Y*k+X*i*23-5+(calm?0:sin(23*t+i)*2),0,(.58+.42*fall)*(small||i?.92:1.26));
        if(X<-.5)g.scale(-1,1);
        steed(g,calm?0:t,2*i,small);g.restore();
      }
    }
  }
  g.restore();
}
D.skfx.kind('snowPass',{L:0,draw:draw});
function bloom(g,x,y,r,z){
  place(g,x,y,r,z);
  for(var j=0;j<5;j++){
    g.rotate(2*pi/5);
    oval(g,0,-5.2,4.7,5.9,red);
    oval(g,0,-5.2,4,5.1,pink);
    oval(g,0,-6,3.1,3.7,'#ffe2eb');
    poly(g,snow,[0,0,-2,-5,0,-9,2,-5]);
    poly(g,pink,[0,0,-.8,-4,0,-7,.8,-4]);
  }
  oval(g,0,0,2.2,2.2,gold);g.restore();
}
M.solo.mulan={delay:.13,span:1.04,floor:0,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-11,p.y+6,p.x+11,p.y+6,5,3,red,gold);
  },
  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,r=Math.atan2(p.ty-y,p.tx-x),L=Math.min(108,Math.hypot(p.tx-x,p.ty-y));
    place(g,x,y,r,1);g.translate(0,8);
    var q=out(t/.63);
    stroke(g,L,0,L*(1-q),0,7,4,ink,red);
    for(var i=0;i<5;i++){
      var k=i/6,a=out((t-k*.59)/.26),s=i%2?1:-1;
      if(!a)continue;
      var v=L*(1-k),tip=s*(i===2?38:10)*a;
      stroke(g,v,3,v-12*a,tip,s*5,i===2?4:2,ink,gold);
      bloom(g,v-12*a,tip,-r+t*.35,(i===2?2.08:i===4?1.26:.88)*a);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1b162c',lacquer='#992621',red='#f94824',gold='#ffc034',sun='#ff7d16',bone='#fffacf';
var sea='#0f4646',jade='#27c6a7',mint='#c6fff3';
function delay(v,from){
  return Math.max(0,Math.min(10,Math.hypot(v.x-from[0],v.y-from[1]))-1)*.016;
}
D.sunstring={
  delay:delay,
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],q=c.tiles[c.tiles.length-1]||f;
    var dx=q[0]-f[0],dy=q[1]-f[1],len=Math.max(Math.abs(dx),Math.abs(dy))*16;
    var mark=c.S.eff.find(function(e){return e.s==='mark';});

    c.dim(big?.65:.32).castPose(big?gold:jade);
    var a=M.bindCast(c,'sunstring',D.sunstring.read,{big:big,x:f[0],y:f[1],angle:Math.atan2(dy,dx),len:len||16,
      wait:c.S.beats[0],power:mark&&mark.p,shot:false,marks:[],brands:[]});
    if(big)c.sfx('charge');
    c.fx('jumong_bow',{a:a,x:a.x,y:a.y,x1:q[0],y1:q[1],dur:a.wait+.66});
  },
  loose:function(c){
    var a=c.sunstring;
    a.shot=true;a.release=c.V.gclk;
    c.fx('jumong_arrow',{a:a,marks:a.marks,x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.big?.97:.69});
    c.sfx('arrow');
  },
  read:function(c,events,i){
    var a=c.sunstring,ids=events[i].ids||[],w,e,d,ally,n=0,seen=Object.create(null);

    while(++i<events.length){
      e=events[i];
      if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk'||e.t==='zoneTick')break;
      if(e.t!=='hit'&&!(e.t==='status'&&e.s==='mark'))continue;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='status'){
        if(a.big&&ids.indexOf(e.id)>=0&&M.activeStatus(c,w,events,i,a.power)){
          M.clasp(c,w,'st','mark',fletching);
          a.brands.push({id:e.id,b:w.u.st.mark});
        }
        continue;
      }
      if(seen[e.id]||e.v<=0||e.type!=='phys')continue;
      ally=w.u.side===c.u.side;

      if(ally){
        if(e.by||w.u===c.u||!c.tiles.some(function(q){return q[0]===w.u.x&&q[1]===w.u.y;}))continue;
      }else{
        if(e.by!==c.u.id||ids.indexOf(e.id)<0)continue;
        n++;
      }
      seen[e.id]=true;
      d=Math.max(16,Math.min(a.len,16*((w.u.x-a.x)*cos(a.angle)+(w.u.y-a.y)*sin(a.angle))));
      a.marks.push({id:e.id,d:d,ally:ally,at:delay(w,[a.x,a.y])});
    }
    a.marks.sort(function(x,y){return x.d-y.d;});
    if(a.marks.length){
      c.boom(a.big?'thunderBig':'guard').shake(a.big?.26:.13).stop(a.big?.05:.025);
      a.instant=n<2||c.calm||c.V.spd>=2;
      if(a.instant)for(i=0;i<a.marks.length;i++)a.marks[i].at=0;
    }
  },
  cancel:M.cancelCast
};
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-.78,0,-.13,-.16,0,-1,.13,-.16,.78,0,.13,.16,0,1,-.13,.16]);g.restore();
}

function light(g,x,w,h){
  oval(g,x,0,w,h,'#ffad2114');oval(g,x,0,w*.76,h*.7,'#ffb12422');
  oval(g,x,0,w*.48,h*.43,'#ffdb5139');
}
var stamp=P.stamps();
function daylight(g,x,k,turn,lite){
  place(g,x,0,turn,k);
  stamp(g,lite?'disc':'sun',-21,-21,42,42,rays,lite);g.restore();
}
function rays(g,lite){
  if(!lite){
    g.beginPath();
    for(var i=0;i<12;i++){
      g.rotate(pi/6);
      g.moveTo(8,-2);g.lineTo(i%2?14:20,1);g.lineTo(9,2);
    }
    g.fillStyle=gold;g.fill();
  }
  oval(g,0,0,11,11,lacquer);oval(g,0,0,10,10,sun);oval(g,0,0,9,9,gold);
  oval(g,1,0,6.8,6.8,bone);
}

function arrow(g,x,big,open,lite){
  var col=big?red:jade,lightCol=big?gold:mint;
  place(g,x,0,0,1);
  if(open===undefined){
    poly(g,ink,[-34,0,-39,-6,-27,-5,-22,-2,-6,-2,-6,2,-22,2,-27,5,-39,6]);
    poly(g,col,[-33,0,-37,-5,-28,-4,-22,0,-28,4,-37,5]);
    poly(g,lightCol,[-30,0,-34,-4,-31,-4,-26,0,-31,4,-34,4]);
    B.line(g,-34,0,-6,0,1.65,bone,1);
  }
  var k=(big?.84:.7)+(open||0)*(big?.47:.33);
  g.scale(k,k);
  if(!lite&&open)light(g,-11,19,13);
  stamp(g,big?'flame':'point',-30,-11,31,22,arrowhead,big);
  g.restore();
}
function arrowhead(g,big){
  poly(g,big?lacquer:sea,[0,0,-22,-10,-18,-4,-29,-6,-22,0,-29,6,-18,4,-22,10]);
  poly(g,gold,[0,0,-20,-8.4,-15,-2,-26,-5,-20,0,-26,5,-15,2,-20,8.4]);
  poly(g,sun,[-2,0,-19,7,-14,1,-21,0]);
  poly(g,bone,[0,0,-18,-5,-13,-1.4,-23,0,-13,1.4,-18,5]);
}

function limb(g,big,draw,nock,s,lite){
  var x=3-9*draw,h=(big?41:28)-4*draw;
  g.save();g.scale(1,s);
  B.line(g,x,h,nock,0,2,ink,1);B.line(g,x,h,nock,0,1,bone,1);
  function edge(w,c){
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(11,0);
    g.bezierCurveTo(11,9,19,h*.33,8,h*.61);
    g.bezierCurveTo(2,h*.75,x-7,h-5,x,h);g.stroke();
  }
  edge(big?6:5,ink);edge(big?4.4:3.5,big?red:jade);edge(2,gold);edge(.85,bone);
  poly(g,gold,[x-3,h-3,x+3,h-2,x+6,h+3,x,h+2]);
  if(big){
    stroke(g,11,10,20,h*.86,-8,6,lacquer,gold);
    stroke(g,8,h*.62,13,h+3,-7,5,red,bone);
    if(!lite)stroke(g,x,h-1,x-15,h+5,-6,4,red,gold);
  }
  g.fillStyle=gold;g.fillRect(8,-.75,6,1.5);g.fillRect(8,3.25,6,1.5);
  g.fillStyle=ink;g.fillRect(8,1.25,6,1.5);
  g.restore();
}
D.skfx.kind('jumong_bow',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,d=a.shot?v.gclk-a.release:0;
  var t=still?1:out((v.gclk-a.at)/a.wait),draw=.65+.35*t;
  if(a.shot)draw=still?0:cos(66*d)*Math.exp(-16*d);
  var nock=-2-16*draw;
  place(g,x,y-3,a.angle,1);
  try{
    g.globalAlpha*=1-ramp((d-.18)/.41);
    var k=(a.big?1:.65)*(.68+.42*t)*(still&&a.shot?0:1-ramp(d/.29));
    if(k){
      if(!lite)light(g,nock,30*k,31*k);
      daylight(g,nock,k,still?0:.55*t+d,lite);
    }
    limb(g,a.big,draw,nock,1,lite);limb(g,a.big,draw,nock,-1,lite);
    if(!a.shot)arrow(g,nock+34,a.big);
  }finally{g.restore();}
}});

function impact(g,m,d,big,lite,still){
  var t=d-m.at;if(t<0)return;
  var q=still?.72:out(t/.23),life=1-ramp((t-.13)/(big?.44:.27));
  if(!life)return;
  var c=m.ally?red:big?sun:jade;
  place(g,m.d,0,0,1);g.globalAlpha*=life;
  if(!lite&&q<1)oval(g,3,0,19*(1-q),14*(1-q),'#ffe5608a');
  g.scale((big?.94:.74)*(.72+.28*q),(big?.94:.74)*(.42+.58*q));
  g.translate(2*q,0);

  var gap=q*3;
  function vane(color,x,w,h,bend){
    g.beginPath();
    for(var s=-1;s<=1;s+=2){
      g.moveTo(x,s*gap);g.quadraticCurveTo(6,s*(gap+bend),18,s*h);
      g.quadraticCurveTo(8,s*(h-w),x,s*gap);
    }
    g.fillStyle=color;g.fill();
  }
  vane(c,-5,1,16,2);
  vane(m.ally?sun:gold,-2,4,16,1);
  vane(bone,-3,4,14,3);
  if(big&&!lite)vane(gold,4,2,8,0);
  g.restore();
}

function flight(g,a,d,lite,still){
  var last=a.marks[a.marks.length-1],head=still?a.len:(a.instant?last.d:16)+d*1000;
  var tail=still?7:7+(a.len-7)*ramp((d-.15)/.38),big=a.big;
  if(last&&!still&&head>last.d){
    var z=head-last.d,gap=a.len-last.d,flare=Math.min(gap,29);
    head=last.d+flare*out(z/87)+(gap-flare)*ramp((z-60)/290);
  }
  var end=Math.min(a.len,head),w=big?9:6;
  if(end-tail>1){
    if(!lite)stroke(g,tail,0,end,0,0,w*2.6,'#ffac233a','#ffed7a44');
    stroke(g,tail,0,end,0,0,w,big?sun:sea,gold);
    stroke(g,tail,0,end,0,0,w*.68,gold,bone);
    B.line(g,tail,0,end,0,big?2.3:1.6,bone,1);
    if(big&&!lite){
      var k=out(d/.19)*(1-ramp((d-.23)/.19));
      for(var s=-1;s<=1;s+=2)stroke(g,tail,0,end,0,s*13*k,1.55,gold,bone);
    }
  }
  var fade=ramp((d-(big?.24:.16))/.19);
  if(fade<1){
    g.save();g.globalAlpha*=1-fade;
    arrow(g,end,big,still?1:out(d/.04),lite);
    g.restore();
  }
}
D.skfx.kind('jumong_arrow',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,d=v.gclk-a.release;
  if(a.cut||!a.shot||v.sim.result)return;
  var i;
  place(g,x,y-3,a.angle,1);
  try{
    g.globalAlpha*=1-ramp((d-(a.big?.58:.4))/.25);
    for(i=0;i<a.marks.length;i++)impact(g,a.marks[i],d,a.big,lite,still);
    flight(g,a,d,lite,still);
  }finally{g.restore();}

  if(a.big&&d>.14){
    g.save();g.globalAlpha*=1-ramp((d-.63)/.3);
    for(i=0;i<a.brands.length;i++){
      var m=a.brands[i],w=v.vu[m.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==m.b)continue;
      daylightAtFoot(g,w,still?1:out((d-.14)/.19),lite);
    }
    g.restore();
  }
}});

function fletching(g,a,w,v){
  var d=v.gclk-a.release;
  if(d<=.63)return;
  var k=v.calmN?0:w.hit?sin(pi*ramp(w.hit.t)):0;
  g.globalAlpha*=ramp((d-.63)/.3);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(4-2*k),-1,-s*.4*k,1);g.scale(s,1);
    poly(g,lacquer,[-3,0,4,-4,3,0,0,2]);
    poly(g,gold,[-3,0,4,-4,2,-1,0,1]);g.restore();
  }
}
function daylightAtFoot(g,w,t,lite){
  place(g,w.x*16+8,w.y*16+17,-pi/2,.29*t);
  daylight(g,0,1,0,lite);g.restore();
}

D.stellar.designs.w_jumong_x.draw=function(g,p,f,x,y){
  var t=sat(f/p.hit);
  place(g,x+p.dx,y+p.dy-3,p.angle,1);
  for(var i=0;i<10;i++){
    var u=(t+i*.23)%1;
    star(g,-6-28*u,(i%2?1:-1)*(14+23*u),2.4*sin(pi*u),gold);
  }
  g.restore();
};
M.solo.jumong={floor:1,delay:.2,span:.85,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.from[0]*16+8,p.from[1]*16+5,p.a,1);
    for(var i=-1;i<=1;i+=2)stroke(g,-32,i*22,-14,i*4,-12*i,2.3,red,gold);
    g.restore();
  },

  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var k=out(t),a=p.tiles&&p.tiles[0],b=a?Math.atan2(a[1]-p.from[1],a[0]-p.from[0]):p.a;
    place(g,p.from[0]*16+8,p.from[1]*16+5,b,1);
    for(var i=-1;i<=1;i+=2){
      var x=8-33*k,y=i*(11+32*k);
      stroke(g,11,0,x,y,-i*(14+23*t),4*(1-t),red,gold);
      stroke(g,11,i*7,x+12,y-i*7,-i*18,2.4*(1-t),gold,bone);
      star(g,x,y,5*(1-t),bone);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#20172b',wood='#65313a',plank='#cc7141',amber='#ffb55a',gold='#ffdb76',paper='#fff8d5';
var wine='#961334',red='#f93135',deep='#152859',blue='#25689e',jade='#1ba99f',mist='#89fff0';

var handled=new WeakSet();

function read(c,events,i){
  var a=c.bridgeCry,e,w,duration=0;
  if(!a.fin)return;
  if(!a.big&&events[i].from){a.x=events[i].from[0];a.y=events[i].from[1];}
  while(++i<events.length){
    e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='wiHold'||e.by!==c.u.id)continue;
    handled.add(e);
    if(a.hits.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.dead||!(w.u._wHoldT>c.V.sim.t))continue;

    var j=i+1;
    for(;j<events.length;j++)if(events[j].t==='wiHold'&&events[j].id===e.id)break;
    if(j<events.length)continue;
    a.holds.push({id:e.id,dur:e.dur,until:w.u._wHoldT});
    duration=Math.max(duration,e.dur);
  }
  if(duration)c.fx('bridgepin',{holds:a.holds,mark:a.mark,dur:duration+c.V.gdt+.03});
}
D.bridgeCry={
  handled:function(e){return handled.has(e);},
  start:function(c,big){

    var z=c.e.from||[c.ux,c.uy],t=c.V.gclk,a=c.bridgeCry={x:z[0],y:z[1],big:big,
      id:c.u.id,side:c.u.face<0?-1:1,at:t,mark:t,wait:c.S.beats[0],fin:false,cancel:false,n:0,hits:[],holds:[]};
    c.readBeat=read;
    c.dim(.66).castPose(amber);
    a.cast=c.v&&c.v.cast;
    c.fx('bridgecry',{x:a.x,y:a.y,a:a,dur:a.wait+1.09});
  },
  strike:function(c,last){
    var a=c.bridgeCry;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push(w.id);},13);
    if(!a.hits.length)return;
    var echo=a.big&&last;
    c.boom(echo?'quakeHit':'shout').shake(echo?.33:last?.23:.14);
    if(!c.calm)c.light(a.x,a.y,34,echo?mist:amber,.4,.23);
    if(last)c.stop(echo?.052:.039);
  },
  cancel:function(c){
    var a=c.bridgeCry;a.cancel=true;
    M.cancelPose(c,a);
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

var sunset,skin;
function plate(w,h){
  var cv=document.createElement('canvas');
  cv.width=w*2;cv.height=h*2;
  var g=cv.getContext('2d');g.scale(2,2);return g;
}
function horizon(){
  var g=plate(98,72);g.translate(49,68);
  for(var i=-36;i<=26;i+=2){
    var r=Math.round(Math.sqrt(37*37-i*i)),y=i-27;
    if(i>9&&i%6===0)continue;
    rect(g,-r,y,r*2,2,i<-29?'#ff5b39':i<-20?'#ff7d3e':i<-9?'#ff9e4b':i<2?amber:gold);
  }
  rect(g,-46,-29,24,1,amber);rect(g,-43,-26,17,1,gold);rect(g,19,-39,23,1,red);

  poly(g,ink,[-24,-22,-10,-26,10,-26,18,-26,23,-32,28,-43,34,-46,39,-45,45,-40,44,-36,40,-36,36,-39,32,-29,29,-18,18,-14,-14,-14,-24,-16,-28,-20]);
  g.lineWidth=1.3;g.strokeStyle=amber;g.stroke();
  poly(g,ink,[21,-35,27,-43,27,-49,32,-44,34,-51,37,-44,33,-39]);
  poly(g,ink,[-23,-22,-33,-21,-44,-12,-35,-15,-44,-6,-30,-12,-23,-20]);
  for(i=0;i<4;i++){
    var x=i<2?-21+10*i:14+(i-2)*10,b=i%2?2:-3;
    poly(g,ink,[x-3,-18,x+3,-18,x+b+2,-8,x+b*2+4,0,x+b*2-2,0,x+b-3,-8]);
  }
  rect(g,-32,-1,63,2,ink);rect(g,35,-43,2,2,red);
  poly(g,red,[-15,-26,8,-25,6,-19,-5,-16,-15,-21]);
  poly(g,gold,[-14,-23,-4,-19,6,-22,-4,-17]);

  poly(g,ink,[-8,-25,-6,-34,-11,-40,-8,-45,-4,-46,-4,-50,2,-50,3,-46,8,-44,10,-39,6,-33,7,-26]);
  poly(g,ink,[-5,-48,-10,-50,-6,-52,-7,-57,-12,-62,-4,-59,-2,-65,0,-59,4,-57,5,-54,9,-53,5,-52,7,-48,2,-46,-1,-49]);
  poly(g,wine,[-4,-57,-16,-60,-23,-55,-14,-57,-18,-52,-5,-55]);
  poly(g,gold,[-8,-56,6,-56,7,-55,-8,-54]);
  rect(g,1,-54,3,2,'#ff713f');rect(g,4,-52,4,1,paper);
  poly(g,amber,[-10,-42,-6,-45,4,-45,-3,-43,-6,-40]);
  poly(g,ink,[3,-39,8,-42,13,-37,19,-36,19,-32,10,-32,6,-35]);
  rect(g,16,-37,2,5,red);
  return g.canvas;
}
function dusk(g,a,d,t,calm){
  var echo=a.big&&a.fin,k=calm?1:out((t+.04)/.16),q=!a.n||calm?0:out(d/.14)*(1-ramp((d-.21)/.38));
  var u=echo?(calm?1:out(d/.17)):0;
  g.save();g.scale(a.side,1);
  g.translate(-45,-4);g.globalAlpha*=k;
  var z=(a.big?.88:.83)+.07*u;
  g.scale(z,z);
  g.drawImage(sunset||(sunset=horizon()),-49,-68,98,72);
  place(g,3+q*7,-31,-.18+.13*q+.3*u,1);
  rect(g,-39,-2,106,4,ink);rect(g,-39,-2,102,1,gold);
  rect(g,57,-3,6,6,amber);rect(g,59,-3,2,6,ink);
  poly(g,ink,[62,-2,70,-6,80,-2,89,-5,108,0,89,1,81,5,71,2,62,4]);
  g.lineWidth=1.1;g.strokeStyle=gold;g.stroke();
  poly(g,paper,[64,-1,70,-5,80,-1,89,-4,103,0,89,-2,80,2,70,-2]);
  poly(g,red,[57,1,50,11,32-9*q,12+6*q,43,7,29,7,45,4]);
  g.restore();g.restore();
}

function drumSkin(){
  var g=plate(26,30);g.translate(13,15);
  oval(g,0,0,12,14,ink);oval(g,0,0,11,13,gold);
  oval(g,0,0,10,12,wine);oval(g,0,0,8,9.6,paper);
  for(var i=0;i<12;i++)rect(g,9*cos(i*pi/6)-.6,11*sin(i*pi/6)-.6,1.2,1.2,gold);
  poly(g,red,[-5,0,0,-6,5,0,0,6]);rect(g,-1,-1,2,2,gold);
  return g.canvas;
}
function drum(g,x,y,k,s,q,small){
  place(g,x,y,0,k);g.scale(s,1);
  poly(g,ink,[-12,18,-4,5,4,5,12,18,6,18,0,12,-6,18]);
  if(!small)poly(g,red,[4,-8,22+q*6,-17-7*q,15,-7,23+q*5,-6-5*q,7,3]);
  oval(g,2,0,13,14,ink);oval(g,3,0,11,12,red);
  g.translate(-2+q*3,0);g.scale(1-q*.16,1+.06*q);
  g.drawImage(skin||(skin=drumSkin()),-13,-15,26,30);
  g.restore();
}

function span(g,s,r,fall,bend,small){
  g.save();g.scale(s,1);g.translate(r,0);
  g.rotate(-fall*.46);
  poly(g,ink,[0,4,-r,0,-r,-10,0,-4]);
  for(var i=0;i<6;i++){
    var x=-r*(i+1)/6,y=2-i*.7-bend*sin(i*pi/6);
    rect(g,x+.4,y-8,r/6-1,7,i%2?plank:wood);
    rect(g,x+.4,y-8,r/6-1,1.4,amber);
    if(!small)rect(g,x+1,y-5,2,1,ink);
  }
  for(i=0;i<=2;i++){
    x=-i*r/3-1;y=-i*1.5;
    rect(g,x-2,y-14,4,19,ink);rect(g,x-1,y-12,1.4,15,plank);
    rect(g,x-2,y-13,4,2,gold);
  }
  g.beginPath();g.moveTo(0,-11);
  g.quadraticCurveTo(-r*.46,-6,-r*.68,-14);
  g.quadraticCurveTo(-r*.88,-11+9*fall,-r+8*fall,-14+16*fall);
  g.lineWidth=2.1;g.strokeStyle=wood;g.stroke();
  g.lineWidth=.9;g.strokeStyle=gold;g.stroke();
  g.restore();
}

function water(g,r,q,small,front){
  if(!front)oval(g,0,3,r,8,deep);
  oval(g,0,4,r*.92,front?4:6,jade);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    rect(g,5,3,r*.8,1,mist);rect(g,12,6,r*.47,1,blue);rect(g,3,8,12,1,paper);
    if(q>.01){
      var h=q*26;
      poly(g,blue,[2,3,7,-h,11,-h*.3,22,-h*.8,17,-4,33,-h*.44,25,4]);
      poly(g,mist,[3,2,7,-h,10,-h*.4,7,-h*.6,8,2,22,-h*.8,17,-4,33,-h*.44,21,2]);
      rect(g,7,-h,1.5,h*.29,paper);rect(g,20,-h*.77,2,2,paper);
      if(!small)for(var i=0;i<3;i++)rect(g,13+i*5+q*11,-h*(1.3-i*.31),2,3,paper);
    }
    g.restore();
  }
}

function waves(g,echo,d,small,calm,side){
  if(d>=.49)return;
  var u=calm?.54:out(d/.49);
  g.save();g.globalAlpha*=1-ramp((d-.19)/.3);
  for(var s=-1;s<=1;s+=2){
    if(!echo&&s!==side)continue;
    g.save();g.scale(s,1);
    for(var i=0;i<(small?1:3);i++){
      var r=echo?66-49*u+6*i:16+66*u-9*i;
      g.beginPath();
      for(var j=-8;j<=8;j++){
        var v=j*.1,x=echo?r+v*v*23:r*(1-v*v*.5)+(j%2?4:-1);
        g.lineTo(x,(echo?-2:-17)+v*(echo?42:r*.67));
      }
      g.lineJoin='bevel';g.lineWidth=7-1.5*i;g.strokeStyle=echo?blue:wine;g.stroke();
      g.lineWidth-=2;g.strokeStyle=i?echo?mist:gold:paper;g.stroke();
    }
    g.restore();
  }
  g.restore();
}
function marks(g,v,a,x,y,d,calm){
  var i,w;
  if(d<.26)for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.u.veil||w.gone)continue;
    place(g,w.x*16+8-x,w.y*16+14-y,0,calm?.72:1);
    g.globalAlpha*=1-ramp(d/.26);
    poly(g,a.big&&a.fin?mist:gold,[-12,-7,-5,-2,-6,-6,0,-1,8,-6,5,-1,12,-4,6,2,-7,2]);
    g.restore();
  }
}
D.skfx.kind('bridgepin',{L:1,draw:function(g,a,f,time,v){
  if(v.sim.result)return;
  var d=v.gclk-a.mark,calm=v.calmN;
  for(var i=0;i<a.holds.length;i++){
    var b=a.holds[i],w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==b.until||v.sim.t>=b.until)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    var h=calm?1:out(d/.16);
    g.globalAlpha*=ramp((b.until-v.sim.t)/.17);
    var c=b.dur>3?mist:gold;
    rect(g,-6,-1,12,3,ink);rect(g,-6,0,12*h,1,c);
    for(var s=-1;s<=1;s+=2){
      var x=s*(9-3*h);
      rect(g,x-1.5,-4,3,6,ink);rect(g,x-1,-3,2,4,wood);
      rect(g,x-1.5,-3,3,1,c);
    }
    g.restore();
  }
}});
D.skfx.kind('bridgecry',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var x=a.x*16+8,y=a.y*16+8,d=v.gclk-a.mark,t=v.gclk-a.at;
  var calm=v.calmN,small=M.compactCast(v),echo=a.big&&a.fin,r=a.big?54:46;
  var drop=a.fin?(calm?.76:ramp((d-.09)/.46)):0;
  var swell=calm||!a.n?0:sin(pi*Math.min(1,d/.39));
  var thump=calm||!a.n?0:1-ramp(d/.22),k=calm?1:.7+.3*out(t/.15);
  var w=v.vu[a.id];
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.55)/.41);
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.x===a.x&&w.u.y===a.y)dusk(g,a,d,t,calm);
    if(a.n&&a.hits.length)waves(g,echo,d,small,calm,a.side);
    g.save();g.translate(0,26);g.scale(k,1);
    g.save();g.scale(1,1+.84*drop);
    water(g,r+7,drop?0:.4*swell,small);
    g.restore();
    for(var s=-1;s<=1;s+=2){
      span(g,s,r,echo||s===a.side?drop:0,3*swell,small);
      if(a.big||s!==a.side)drum(g,s*r,-13,a.big?.96:.87,s,thump,small);
    }
    if(drop>.05){
      g.translate(echo?0:a.side*drop*11,drop*12);
      water(g,32,calm?.58:sin(pi*ramp((d-.15)/.58))*(echo?1.24:.82),small,true);
    }
    g.restore();
    if(a.n)marks(g,v,a,x,y,d,calm);
  }finally{g.restore();}
}});
M.solo.zhangfei={floor:1,delay:.08,span:.93,
  scene:function(g,p){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,u=p.h;
    if(!p.aw){

      var spread=p.landed?out(1-p.pulse):1-u;
      if(p.landed&&!p.pulse)return;
      for(var side=-1;side<=1;side+=2){
        var tip=x+side*(6+24*spread);
        stroke(g,x+side*3,y+20,tip,y+12-5*spread,5,2,red,gold);
        oval(g,tip,y+12-5*spread,2,1.4,paper);
      }
      return;
    }
    if(p.landed)return;

    for(var s=-1;s<=1;s+=2){
      var d=54*sin(pi*u);
      stroke(g,x,y+21,x+d*s,y+11,-12,3,red,amber);
      oval(g,x+d*s,y+11,3,3,paper);
    }
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+40;
    var h=sin(t*pi),u=out(t/.46);

    for(var s=-1;s<=1;s+=2){
      g.save();g.translate(x,y);g.scale(s,1);
      stroke(g,0,0,48*u,-8*h,17*h,7*h,blue,mist);
      stroke(g,7,1,46*u,-16*h,20*h,3*h,mist,paper);
      for(var i=0;i<5;i++){
        var q=i/5;
        place(g,(11+32*q)*u,6*t-16*sin((.5+q)*pi*t),s*(t*5+i),h);
        rect(g,-3,-1,6,3,wood);rect(g,-3,-1,6,1,amber);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#13213c',wood='#843c1c',red='#e04126',brass='#cb7730',gold='#ffd560',paper='#fff1c4';
var sea='#154482',blue='#207de5',sky='#69ceff',jade='#039ca7',mint='#71f8da',foam='#f6fffb';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function wheel(g,h){
  place(g,0,-19,h,1);
  oval(g,0,0,6,6,ink);oval(g,0,0,5,5,brass);oval(g,0,0,4,4,ink);
  for(var i=0;i<6;i++){g.rotate(pi/3);rect(g,0,-.7,4.5,1.4,gold);}
  oval(g,0,0,2,2,red);g.restore();
}

function gate(g,big,k,h,time,small){
  var i,s;
  rect(g,-17,-20,34,22,ink);
  rect(g,-12,-17,24,17,sea);
  rect(g,-12,-14*k,24,14*k,big?jade:blue);
  rect(g,-12,-14*k,24,1.6,big?mint:sky);
  for(i=0;i<5;i++){
    var x=-12+i*5;
    rect(g,x,-17,4,17*(1-h),wood);
    rect(g,x,-17,1,17*(1-h),brass);
  }
  for(s=-1;s<=1;s+=2){
    x=14*s;
    rect(g,x-2,-20,4,21,big?red:brass);
    rect(g,x-3,-20,6,3,gold);
    for(i=1;i<=3;i++)rect(g,x-2,-i*5,4,1.7,k*3>=i-.2?foam:wood);
    rect(g,x-4,0,8,4,ink);rect(g,x-3,.5,6,1.4,sky);
  }
  rect(g,-13,-3-14*h,26,3,ink);rect(g,-12,-2.5-14*h,24,1,gold);
  if(big){
    poly(g,ink,[-22,-24,-13,-23,-8,-28,8,-28,13,-23,22,-24,15,-18,-15,-18]);
    poly(g,jade,[-19,-23,-12,-22,-8,-27,8,-27,12,-22,19,-23,13,-20,-13,-20]);
    stroke(g,-22,-24,22,-24,7,3,red,gold);
    if(!small){
      rect(g,9,-38,1.6,13,wood);
      var b=sin(time*11)*2;
      poly(g,red,[10,-38,17,-37+b,24,-39,21,-35,25,-32,17,-31+b,10,-32]);
      stroke(g,10,-37,23,-38,b+2,1.7,gold,paper);
    }
  }else{
    rect(g,-21,-24,42,5,ink);rect(g,-20,-23,40,3,brass);rect(g,-19,-23,38,1,gold);
  }
  wheel(g,k*2+h*3);
}

function dam(g,big,k,h,t,small){
  var w=big?56:48,y=-16-14*k+13*h,c=big?jade:blue,l=big?mint:sky,i,j;
  rect(g,-w,y,w*2,-y,sea);
  rect(g,-w,y,w*2,11,c);
  if(small)rect(g,-w,y-1,w*2,3,l);
  else for(i=-w;i<w;i+=4){
    var lip=y-1+1.3*sin(i*.2+t*7);
    rect(g,i,lip,4,y+3-lip,l);rect(g,i,lip,4,1,foam);
  }
  if(!small)for(i=-3;i<=3;i++)rect(g,i*13-5+3*sin(t*9+i),y+2+2*(i&1),9,1.4,foam);
  rect(g,-w,-16,2*w,18,ink);
  for(i=0;i<3;i++)for(j=-w;j<w;){
    var n=Math.min(w-j,j===-w&&i===1?8:16);
    rect(g,j+1,i*5-15,n-1,4.5,i===0?'#a46a44':'#694037');
    rect(g,j+1,i*5-15,n-1,1.3,i===0?'#ffd991':'#b88057');j+=n;
  }
  for(i=-1;i<=1;i+=2){
    var x=(w-4)*i;
    rect(g,x-4,-18,8,22,ink);rect(g,x-3,-17,6,20,wood);
    rect(g,x-2,-17,1.5,19,brass);rect(g,x-4,-16,8,3,gold);
    rect(g,x-4,-2,8,2,brass);
  }
  for(i=0;i<(big?2:1);i++){
    place(g,big?(i?25:-25):0,0,0,big?1:1.13);
    gate(g,big,k,h,t,small);g.restore();
  }
}

function crest(g,big,u,small){
  var c=big?jade:blue,l=big?mint:sky,z=12*u;
  g.beginPath();g.moveTo(-62,15);
  g.bezierCurveTo(-20,11,-31,-34,9,-34);g.bezierCurveTo(23,-34,32,-22,25,-10+z);
  g.bezierCurveTo(18,-23,6,-17,10,-7);g.quadraticCurveTo(15,6,46,12);
  g.quadraticCurveTo(0,27,-62,15);g.fillStyle=sea;g.fill();
  g.beginPath();g.moveTo(-58,15);g.bezierCurveTo(-20,9,-29,-31,8,-31);
  g.lineTo(22,-26);g.bezierCurveTo(-9,-26,-5,12,41,12);
  g.quadraticCurveTo(7,20,-22,13);g.fillStyle=c;g.fill();
  g.beginPath();g.moveTo(-53,15);g.bezierCurveTo(-16,5,-27,-24,4,-28);
  g.bezierCurveTo(-21,-14,-10,6,-53,15);g.moveTo(-31,14);
  g.quadraticCurveTo(-10,6,-6,-15);g.quadraticCurveTo(-4,8,22,13);
  g.quadraticCurveTo(-3,10,-9,2);g.quadraticCurveTo(-15,13,-31,14);g.fillStyle=l;g.fill();
  g.beginPath();g.moveTo(-23,-13);
  g.quadraticCurveTo(-19,-31,-9,-31);g.quadraticCurveTo(-3,-39,6,-35);
  g.quadraticCurveTo(15,-40,20,-32);g.quadraticCurveTo(35,-30,29,-16+z);
  g.quadraticCurveTo(31,-9+z,24,-6+z);g.quadraticCurveTo(24,-23,16,-20);
  g.quadraticCurveTo(17,-28,7,-24);g.quadraticCurveTo(7,-31,-5,-25);
  g.quadraticCurveTo(-12,-29,-23,-13);g.moveTo(-60,15);
  g.quadraticCurveTo(-20,18,5,12);g.quadraticCurveTo(7,7,14,11);
  g.quadraticCurveTo(20,3,26,9);g.quadraticCurveTo(31,4,37,11);g.lineTo(48,12);
  g.quadraticCurveTo(26,11,18,17);g.quadraticCurveTo(-8,23,-60,15);
  if(!small)for(var i=0;i<9;i++){
    var x=-5+i*5+u*13,y=-38-5*sin(i*8)-14*sin(u*pi)+u*u*(30+i);
    g.moveTo(x+2,y);g.arc(x,y,i%3?1.1:2,0,pi*2);
  }
  g.fillStyle=foam;g.fill();
}

function race(g,a,d,small,calm){
  var b=a.big,m=calm?1:out(d/.26),q=calm?.5:ramp((d-(b?.19:0))/.68),i,s;
  if(d<.43){
    g.save();g.globalAlpha*=1-ramp((d-.18)/.25);
    for(i=0;i<(b?2:1);i++){
      s=b?(i?1:-1):0;
      place(g,s*25,-23,0,1);g.scale(s||1,.1+m);
      g.beginPath();g.moveTo(-11,-1);g.lineTo(11,-1);
      g.quadraticCurveTo(8,25,b?0:25,45);
      g.lineTo(b?-52:-27,45);g.quadraticCurveTo(-10,17,-11,-1);
      g.fillStyle=b?jade:blue;g.fill();
      g.beginPath();g.moveTo(-11,-1);g.quadraticCurveTo(-11,20,b?-52:-27,45);
      g.quadraticCurveTo(-4,20,-7,-1);g.moveTo(10,-1);
      g.quadraticCurveTo(7,24,b?0:25,45);g.quadraticCurveTo(4,19,5,-1);
      g.fillStyle=foam;g.fill();g.restore();
      if(b&&d<.32&&!calm){
        place(g,s*(49-32*ramp(d/.3)),1,-s*.09,.9);
        g.globalAlpha*=1-ramp((d-.18)/.14);
        g.scale(-s,1.15*m);crest(g,true,m*.32,true);g.restore();
      }
    }
    g.restore();
  }
  var lift=calm?1:out((d-(b?.21:0))/.17);
  if(!lift)return;

  var len=Math.hypot(a.flowX,a.flowY),r=len?((b?0:-14)*(1-lift)+4+q*45)/len:0;
  place(g,a.flowX*r,7+a.flowY*r,0,b?1.3:1.09);
  g.scale((a.flowX<0?-1:1)*(.58+.42*lift),lift*(1-.68*ramp((q-.43)/.57)));
  crest(g,b,q,small);g.restore();
  if(!small&&d<.68)for(i=0;i<4;i++){
    s=i%2?1:-1;
    place(g,s*(16+(i<2?39:22)*m),-11+(i<2?28:58)*d-23*sin(d*5),s*(.4+6*d+i),1);
    rect(g,-6,-2,12,4,wood);rect(g,-6,-2,12,1.5,brass);g.restore();
  }
}

function wakes(g,a,v,d,small,calm){
  var list=a.fin?a.push:a.pull;
  if(d>=.54||!list.length)return;
  var k=calm?1:out(d/.19),i,q;
  g.save();g.globalAlpha*=1-ramp((d-.16)/.38);g.beginPath();
  for(i=0;i<list.length;i++){
    q=list[i];
    var w=v.vu[q.id];if(!w||w.gone||w.u.veil)continue;
    var x=q.x*16+8,y=q.y*16+14,u=x+(q.tx-q.x)*16*k,z=y+(q.ty-q.y)*16*k;
    g.moveTo(x,y);g.quadraticCurveTo((x+u)/2,(y+z)/2+8,u,z);
    g.quadraticCurveTo((x+u)/2,(y+z)/2+2,x,y);
    g.moveTo(u-10,z-8*k);g.quadraticCurveTo(u,z+3,u+10,z-8*k);
    g.quadraticCurveTo(u,z+10,u-10,z-8*k);
    if(!small){g.moveTo(u+10,z-11*k);g.arc(u+9,z-11*k,1.4,0,2*pi);}
  }
  g.fillStyle=foam;g.fill();g.restore();
}
X.kind('sluice',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim&&v.sim.result)return;
  var calm=v.calmN,small=M.compactCast(v);
  var d=v.gclk-a.mark,t=v.gclk-a.at,k=calm?1:ramp(t/a.span),x=a.x*16+8,y=a.y*16+8;
  var h=a.fin?(calm?1:out(d/.12)):0,i;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.46)/.5);
    place(g,x,y,0,1);g.scale(a.s,1);
    var swell=a.fin?(calm?1:out(d/.29)):0;
    var r=(calm?28:26+16*k-20*ramp((t/a.span-.74)/.26))+swell*(a.big?48:39);
    g.save();g.globalAlpha*=1-.74*swell;
    g.save();g.globalAlpha*=.31+.31*k;
    oval(g,0,6,r,.6*r,a.big?jade:blue);g.restore();
    if(swell<.95)for(i=0;i<2;i++){
      var z=pi*i+(calm?0:t*4);
      stroke(g,-r*cos(z),6-r*sin(z)*.6,r*cos(z),6+r*sin(z)*.6,r*1.2,5,a.big?mint:sky,foam);
    }
    g.restore();
    if(!a.fin||d<.32){
      place(g,0,-23,0,calm?1:.72+.28*out(t*5));
      if(a.fin)g.globalAlpha*=1-ramp((d-.09)/.23);
      dam(g,a.big,k,h,calm?0:t,small);g.restore();
    }
    if(a.fin)race(g,a,d,small,calm);
    g.restore();
    wakes(g,a,v,d,small,calm);
  }finally{g.restore();}
}});

function readBeat(c,events,i){
  var a=c.sluice;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='wiPull'&&e.id===c.u.id){
      a.x=e.x;a.y=e.y;
      var v=c.V,left=a.x*16+8-v.cam.x,right=v.W/v.k-left;
      if(right<63&&left>right)a.s=-1;
      else if(left<63&&right>left)a.s=1;
    }
    if(e.t==='hit'&&e.by===c.u.id&&a.fin&&a.hits.indexOf(e.id)<0)a.hits.push(e.id);
    if(e.t!=='knock'||!!e.pull===a.fin)continue;
    var w=c.V.vu[e.id];if(!w||w.u.veil||w.u.side===c.u.side)continue;
    if(e.x===w.tx&&e.y===w.ty)continue;
    if(a.fin){a.flowX+=(e.x-w.tx)*a.s;a.flowY+=e.y-w.ty;}
    (a.fin?a.push:a.pull).push({id:e.id,x:w.tx,y:w.ty,tx:e.x,ty:e.y});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('euljimundeok',big),{tier:big?5:4,guest:'euljimundeok',own:1,
    motion:big?'두 수문이 열리고 물살이 맞부딪친다':'둑에 물을 모았다가 수문 열기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=readBeat;
      var b=c.S.beats,span=b[b.length-1]-b[0];
      var a=c.sluice={at:c.V.gclk,mark:c.V.gclk,span:span,big:big,x:c.cx,y:c.cy,s:c.dx<0?-1:1,
        cancel:false,fin:false,n:0,flowX:0,flowY:0,pull:[],hits:[],push:[]};
      c.dim(.62).castPose(mint).sfx('water');
      c.fx('sluice',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:b[b.length-1]+1.05});
    },
    beat:function(c,i,last){
      var a=c.sluice;a.n++;a.mark=c.V.gclk;a.fin=last;
      if(!last)return;
      c.boom('boom').light(a.x,a.y,38,a.big?mint:sky,.55,.38);
      if(!c.calm&&c.ids&&c.ids.length)c.shake(a.big?.28:.18).stop(.045);
    },
    cancel:function(c){
      c.sluice.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

function letter(g){
  poly(g,ink,[-8,-4,8,-4,8,5,-8,5]);rect(g,-7,-3,14,7,paper);
  poly(g,wood,[-7,-3,0,2,7,-3,0,.4]);oval(g,0,1,1.6,1.6,red);
}
M.solo.euljimundeok={floor:1,delay:.32,span:.88,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.tx-3,p.ty+26,.2*sin(p.t*8),.83);letter(g);g.restore();
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var u=ramp(t),r=37-24*u;
    place(g,p.tx,p.ty+6,0,1);g.scale(1,.73);
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,t*4+s*pi*.5,1);
      stroke(g,-r,0,r,0,-r*1.88,10*(1-u),jade,mint);
      stroke(g,-r,0,r,0,-r*2,3*(1-u),sky,foam);
      g.restore();
    }
    g.restore();
    place(g,p.tx+sin(4*t)*r,p.ty+28+6*sin(t*6),-.3+t,.8+.23*sin(t*pi));
    letter(g);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161b34',wine='#7a2336',red='#e43127',gold='#ffbf38',cream='#ffebb5',white='#f7ffff';
var deep='#073765',sea='#086fa5',surf='#0aaebf',foam='#a5fff5',jade='#287d75',steel='#6dc7af';

function read(c,events,i){
  var a=c.fleet,v=c.V,e=events[i];
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.bestow(c,events,i,'atk',flag);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='status'&&h.s==='wet'&&M.activeStatus(c,w,events,i,0))M.clasp(c,w,'st','wet',wash);
    if(w.u.veil||h.by!==a.id)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid))
      a.hits.push({id:h.id,x:(w.x-a.x)*16,y:(w.y-a.y)*16});
    if(h.t==='gauge'&&h.v<0)a.drain.push({id:h.id,lost:-h.v,x:(w.x-a.x)*16,y:(w.y-a.y)*16});
  }
  if(!a.hits.length)return;
  if(!a.big||a.n%3===1)c.boom('boom');
  if(e.last){
    c.boom('water').shake(a.big?.26:.16).stop(a.big?.05:.03);
    if(!c.calm)c.light(c.cx,c.cy,34,foam,.48,.24);
  }
}
D.tideFleet={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||z;

    var x=end[0]-z[0],y=end[1]-z[1],r=Math.hypot(x,y),v=c.V;
    c.dim(big?.28:.36).castPose(foam).sfx('water');
    var a=M.bindCast(c,'fleet',read,{x:z[0],y:z[1],dx:r?x/r:c.dx,dy:r?y/r:c.dy,len:r*16,big:big,
      plan:M.beatTimes(c.S),mark:v.gclk,n:0,fin:false,cancel:false,hits:[],drain:[]});
    var span=a.plan[a.plan.length-1]+1.02;
    c.fx('yisunsin_volley',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
    c.fx('yisunsin_wave',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
  },
  hit:function(c,last){
    var a=c.fleet;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
  },
  cancel:function(c){
    c.fleet.cancel=true;M.cancelCast(c);
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function ship(g,turtle,spent){
  stroke(g,-22,5,16,5,3,6,sea,foam);
  if(turtle){
    poly(g,ink,[-15,-2,-10,-10,-1,-13,8,-11,14,-4,14,0]);
    poly(g,jade,[-13,-3,-9,-9,-1,-11,7,-10,13,-3]);
    for(var i=-2;i<=2;i++){
      var x=i*4,y=-11+Math.abs(i);
      poly(g,steel,[x-2,y+3,x,y+1,x+2,y+4,x,y+6]);
      poly(g,cream,[x-1,y+1,x,y-5,x+1,y+1]);
    }
    poly(g,ink,[9,-3,14,-13,23,-11,24,-6,17,-6,12,0]);
    poly(g,gold,[10,-3,15,-12,22,-10,23,-7,16,-8,12,-1]);
    poly(g,red,[16,-10,10,-14,14,-8]);rect(g,17,-10,2,2,ink);
    rect(g,19,-8,5,1,wine);rect(g,21,-7,1,2,cream);
    rect(g,13,-12,3,1,cream);rect(g,10,-7,2,2,cream);
  }else{
    rect(g,-3,-27,2.2,25,ink);
    var h=spent?12:21;
    poly(g,ink,[-11,-h,7,-h,11,-6,-11,-4,-8,-13]);
    poly(g,spent?steel:cream,[-9,-h+1,6,-h+1,9,-7,-9,-6,-6,-13]);
    poly(g,spent?jade:gold,[-9,-h+1,-4,-h+1,-5,-7,-9,-6,-6,-13]);
    for(var j=0;j<(spent?1:3);j++)rect(g,-7,-h+3.2+j*4,15,1,spent?deep:wine);
  }
  poly(g,ink,[-17,-6,-11,-4,12,-4,18,-7,13,4,-12,4]);
  poly(g,wine,[-15,-3,15,-3,11,2,-11,2]);
  rect(g,-13,-4,27,1.5,gold);
  rect(g,-10,2,21,1,red);
  for(var m=-10;m<=8;m+=6){
    rect(g,m,-2,4,3,ink);rect(g,m,-2,2,1,steel);
  }
  stroke(g,-17,6,20,1,4,3,surf,white);
}

var hulls=[];
function launch(g,turtle,spent,wind){
  var key=turtle?2:spent?1:0,c=hulls[key];
  if(!c){
    c=hulls[key]=document.createElement('canvas');c.width=52;c.height=40;
    var b=c.getContext('2d');b.translate(24,29);ship(b,turtle,spent);
  }
  g.drawImage(c,-24,-29);
  if(!turtle)poly(g,spent?sea:red,[-2,-27,-15,-27+wind,-11,-24,-16,-22+wind,-2,-23]);
}

function fleet(g,a,t,d,calm,small){
  var big=a.big,open=calm?1:out(t/(big?.35:.43)),fold=a.fin?ramp(d/.58):0;
  if(fold===1)return;
  g.save();g.globalAlpha*=1-fold;
  g.imageSmoothingEnabled=false;
  var ships=big?a.plan.length:6,bow=calm?1:ramp(t/a.plan[a.plan.length-1]);
  var span=Math.min(a.len,big?112:96);
  for(var i=0;i<ships;i++){
    var n=big?i:i<3?0:1,j=i%3+(big&&i>=6?3:0),side=(i<3||i>=9)?-1:1;
    var spent=n<a.n,lead=Math.min(a.plan[n],big?.175:.32),u=1-(a.plan[n]-t)/lead;
    var fire=!calm&&!spent&&u>0&&u<1,release=spent&&a.n===n+1&&!calm?1-ramp(d/.15):0;
    var kick=fire?sin(pi*u):0,wind=calm?0:sin(t*14+i*2.1);
    var q=j/(big?5:2),turtle=q===1;
    var turn=bow*q*q*q;
    var rear=big?-31:-25;
    var ahead=rear+q*(span*.63-rear-(big?22:32)*(1-open))+turn*(big?8:5);
    var spread=16+q*24+sin(pi*q)*6-turn*11;
    ahead+=open*14-14+(calm?0:fold*(5+13*q));

    var high=side===(a.dx<0?1:-1);
    if(high)spread+=17*turn*(calm?1:1-fold);
    var off=side*(spread*(.76+.24*open)+kick*3+release*2);
    var x=a.dx*ahead-a.dy*off,y=a.dy*ahead+a.dx*off+wind*1.3;
    var k=(turtle?(big?.99:1.2):(big?.59:.94))*(.65+.35*span/(big?112:96));
    var dir=a.dx<0?-1:a.dx>0?1:side*a.dy;
    var angle=wind*.055+(turtle&&!calm?dir*((high?.13:.29)*turn-.18*open):0);
    place(g,x,y,angle,k);g.scale(dir,1);
    launch(g,turtle,spent,wind*2);
    g.restore();
    if(!fire)continue;
    var target=Math.min(a.len,16*(big?1+j:1+2*j));
    var mx=dir*k*(turtle?22:8),my=k*(turtle?-8:-1);
    x+=cos(angle)*mx-sin(angle)*my;y+=sin(angle)*mx+cos(angle)*my;
    var dx=a.dx*target-x,dy=a.dy*target-y,arc=big?8:19;

    var px=x+u*dx,py=y+u*dy-4*arc*u*(1-u);
    var m=Math.max(0,u-.34);
    stroke(g,x+m*dx,y+m*dy-4*arc*m*(1-m),px,py,-1,small?1.2:2.1,red,cream);
    rect(g,px-3,py-2,6,4,ink);rect(g,px-2,py-3,4,6,ink);rect(g,px-2,py-2,3,3,gold);
    if(!small&&u<.62){
      oval(g,x,y,6*(1-u),5*(1-u),red);oval(g,x,y,4*(1-u),4*(1-u),cream);
    }
  }
  g.restore();
}


function crest(g){
  poly(g,deep,[-84,1,-60,-6,-40,-16,-23,-37,-10,-43,3,-43,15,-38,21,-29,21,-20,15,-27,6,-28,1,-21,2,-15,8,-8,31,1]);
  poly(g,'#0857b5',[-89,1,-55,-9,-27,-36,-12,-41,9,-39,-3,-34,-10,-24,-8,-13,-3,-6,13,1]);
  poly(g,'#008ed0',[-87,1,-60,-7,-45,-16,-28,-34,-9,-42,2,-41,-12,-35,-21,-20,-20,-8,-13,1]);
  poly(g,surf,[-86,0,-54,-11,-43,-22,-32,-33,-14,-39,-28,-28,-43,-9,-15,-34,-28,-8,-32,0]);
  poly(g,foam,[-72,-2,-51,-14,-35,-33,-17,-43,-25,-36,-43,-17,-54,-10,-27,-26,-39,-12]);
  poly(g,foam,[-34,-29,-26,-40,-12,-46,4,-46,16,-40,22,-32,24,-18,19,-25,17,-20,12,-28,8,-25,6,-32,0,-30,2,-36,-12,-35,-10,-38,-24,-35]);
  poly(g,white,[-32,-32,-26,-41,-19,-42,-17,-46,-4,-48,-2,-45,5,-46,9,-43,16,-42,22,-35,23,-25,17,-34,15,-29,8,-38,7,-33,4,-38,-6,-39,-3,-42,-15,-39,-12,-43]);
  poly(g,sea,[0,-31,-7,-21,-3,-10,11,-2,2,-11,-2,-19]);
  stroke(g,-65,-4,-9,-42,-8,4,foam,white);
  stroke(g,-50,-4,-7,-38,-11,3,foam,white);
  stroke(g,-28,-2,-5,-35,-8,3,surf,foam);
  stroke(g,11,-27,21,-15,-6,6,foam,white);
}

var curl;
function breaker(g,x,h,t,small,fall){
  if(!curl){
    curl=document.createElement('canvas');curl.width=124;curl.height=52;
    var b=curl.getContext('2d');b.translate(91,49);crest(b);
  }
  place(g,x,0,0,1);g.scale(1+fall*.18,h/44);
  g.imageSmoothingEnabled=false;
  g.drawImage(curl,-91,-49);
  if(!small)for(var i=0;i<12;i++){
    var u=(t*1.9+i*.37)%1,r=3+u*7;
    rect(g,Math.round(i*4-20+u*6),Math.round(-46+i*i*.11-sin(i*1.77+u*3)*r),i%2?2:3,2,i%3?white:foam);
  }
  g.restore();
}
function lane(g,a,t,d,small,calm){
  if(!a.len)return;
  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  var l=a.len*(calm?1:out(t/.31)),k=calm?0:t,dt=a.fin?d:0;
  var u=calm?1:ramp(t/a.plan[a.plan.length-1]),fold=calm?0:ramp((dt-.12)/.55);
  g.globalAlpha*=1-ramp((dt-.22)/.56);

  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var y=(26+14*u)*(1-fold),x=l*(.64+.25*u);
    g.save();g.globalAlpha*=.84;
    g.fillStyle=deep;g.beginPath();g.moveTo(-31,1);
    g.bezierCurveTo(-12,y*.73,x*.43,y*1.23,x+2,y*.68);
    g.quadraticCurveTo(x+8,y*.4,l,0);g.fill();
    stroke(g,-31,7,x,y*.66,y*.7,17,sea,surf);
    g.restore();
    stroke(g,-34,11,x+5,y*.66,y*.68,7,surf,foam);
    stroke(g,-9,1,l,0,16+sin(k*11)*3,8,surf,foam);
    if(!small)for(var i=0;i<8;i++){
      var m=(k*.92+i*.127)%1,z=(x+21)*m-29;
      rect(g,z,6+(i%3)*y*.25+2*sin(13*m+i),5+i%4,1,i%2?white:foam);
    }
    g.restore();
  }
  if(a.dx<0)g.scale(1,-1);
  var rise=calm?.83:out(t/.49)*(.59+.41*u),h=(a.big?59:54)*rise*(1-fold);
  if(h>1)breaker(g,l*(.38+.41*u+(calm?0:.05*out(dt/.55))),h,k,small,fold);
  if(a.fin&&!a.big)for(s=-1;s<=1;s+=2)
    stroke(g,0,s*27,a.len,0,s*(calm?13:24-52*out(d/.65)),9,sea,foam);
  g.restore();
}
function volley(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    g.translate(x,y);
    lane(g,a,t,d,small,calm);
    fleet(g,a,t,d,calm,small);
  }finally{g.restore();}
}

var jet;
function splash(g,k,seed,small,calm){
  if(!jet){
    jet=document.createElement('canvas');jet.width=13;jet.height=27;
    var b=jet.getContext('2d');b.translate(0,26);
    poly(b,surf,[1,1,2,-15,6,-26,13,-26,9,-20,6,0]);
    poly(b,white,[1,0,3,-17,6,-26,13,-26,6,-18]);
  }
  var h=calm?7:11+15*sin(pi*k),r=calm?6:4+5*k;
  rect(g,-r,0,r*2,2,foam);
  for(var s=-1;s<=1;s+=2){
    var m=h*((seed%2?1:-1)===s?.68:1);
    g.save();g.scale(s,1);
    g.drawImage(jet,0,-m,r+4,m+1);
    if(!small)rect(g,r+2,-m-4,2,2,foam);
    g.restore();
  }
}

function wash(g,a,w,v){
  var q=v.calmN?.6:((v.gclk-a.at)*1.7+w.x*.23)%1;
  stroke(g,-7,-2,7,-1,4,2.4,sea,foam);
  rect(g,-6,-7+6*q*q,1.6,2.5,foam);
}
function flag(g,a,w,v){
  var h=v.calmN?1:out((v.gclk-a.mark)/.23),wind=v.calmN?0:sin(v.gclk*11+w.y);
  place(g,-5,0,0,.8*h);
  rect(g,-1,-11,2,11,ink);
  poly(g,wine,[0,-11,-10,-12+wind,-6,-8,-10,-5+wind,0,-6]);
  poly(g,gold,[0,-11,-8,-11+wind,-4,-9,-6,-7,0,-8]);g.restore();
}
function wave(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||!a.n||v.sim.result)return;
  var d=v.gclk-a.mark,k=d/(a.fin?.43:a.big?.16:.31),calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    g.translate(x,y);
    if(k<1){
      g.save();g.globalAlpha*=1-ramp((k-.41)/.59);
      for(var i=0;i<a.hits.length;i++){
        var w=a.hits[i];
        place(g,w.x,w.y+6,0,a.fin?1.07:.8);
        splash(g,k,i+a.n,small,calm);g.restore();
      }
      g.restore();
    }
    if(!a.fin)return;
    if(!calm&&d<.39)for(var j=0;j<a.drain.length;j++){
      var z=a.drain[j],u=d/.39;
      stroke(g,z.x-3,z.y+5,z.x+10,z.y+4-z.lost*.68*sin(pi*u),-9,7*(1-u),sea,white);
    }
  }finally{g.restore();}
}
D.skfx.kind('yisunsin_volley',{L:0,draw:volley});
D.skfx.kind('yisunsin_wave',{L:0,draw:wave});
M.solo.yisunsin={floor:1,delay:.04,span:.96,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+12;
    var dx=p.tx-x,dy=p.ty+4-y,h=Math.hypot(dx,dy);
    if(!h)return;
    place(g,x,y,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      var u=h*(p.h*(p.aw?4:2)%1);
      stroke(g,u,s*7,Math.min(h,u+19),s*10,3*s,3,sea,foam);
    }
    g.restore();
  },

  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y,len=Math.hypot(dx,dy);
    if(!len)return;
    var u=out(t/.71),h=sin(pi*t),r=6+8*h;
    place(g,x,y+4,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      var b=6+(len-6)*u-Math.min(len*.3,25)*h;
      stroke(g,b*.2,5,b,10,19*h,14*h,deep,surf);
      stroke(g,b*.2,7,b,12,23*h,6*h,foam,white);
      g.translate(b,10);
      g.beginPath();g.moveTo(0,0);
      for(var i=1;i<=24;i++){
        var q=i/24,theta=q*pi*(1.4+.75*u),m=r*(1-.68*q);
        g.lineTo(m*sin(theta),r-m*cos(theta));
      }
      g.lineWidth=9*h;g.strokeStyle=deep;g.stroke();
      g.lineWidth=6*h;g.strokeStyle=surf;g.stroke();
      g.lineWidth=3*h;g.strokeStyle=foam;g.stroke();
      for(i=0;i<6;i++){
        var angle=(i+1)*.43+u*.96,bubble=r*(1.38-i*.087);
        oval(g,bubble*sin(angle),r-bubble*cos(angle),(3-i*.27)*h,2*h,white);
      }
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#172039',bronze='#99451f',gold='#ffbd29',sun='#ffe06b',ivory='#fffadb';
var red='#e33232',blue='#2052c5',green='#04846d',jade='#6dfbd0',sky='#adf0ff';
var stamp=P.stamps(true);
var flags=[red,green,blue],stone=['#984826','#146f67','#3c5489'],rim=['#ffa951','#69deba','#9dbef7'];
function spark(g,x,y,k){
  place(g,x,y,0,k);poly(g,ivory,[-1,0,-.21,-.18,0,-1.25,.19,-.18,1,0,.19,.19,0,1.25,-.2,.19]);g.restore();
}

function stage(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=a.x*16+8-cam.x,ty=a.y*16+8-cam.y;
  a.side=a.dy?(tx>w/2?1:-1):(ty<57&&h-ty>ty?-1:1);
  var room=a.dy?Math.max(tx,w-tx):a.side===1?ty:h-ty;
  a.room=room;
  a.scale=Math.max(.46,Math.min(1,(room-14)/54));
}
D.sillaBlade={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a={x:f[0],y:f[1],dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      length:16*Math.max(1,c.tiles.length),big:big,mark:c.V.gclk,end:b[b.length-1],
      beats:[],hits:[],gifts:[],fin:false,dash:null};
    stage(c.V,a);
    c.dim(big?.5:.25).castPose(gold).sfx('charge');
    M.bindCast(c,'sillaBlade',D.sillaBlade.read,a);
    M.windup(c,'sink',b[0],4);
    c.fx('silla_ridge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+1});
    c.fx('silla_edge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+.83});
  },
  tap:function(c,last){
    var a=c.sillaBlade;
    a.mark=c.V.gclk;a.beats.push(a.mark);a.fin=last;
    if(last){
      if(!c.calm)c.lunge(a.dx,a.dy);
      c.boom('sword').light(c.cx,c.cy,34,gold,.52,.36);
      if(c.ids&&c.ids.length)c.shake(a.big?.27:.16).stop(.045);
    }else c.sfx(a.big&&a.beats.length%2===0?'guard':'quakeHit');
  },
  read:function(c,events,i){
    var a=c.sillaBlade,w,e,ids=events[i].ids||[],hits=[];
    a.hits.push(hits);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        hits.push([w.x*16+8,w.y*16+6]);
      if(!a.fin)continue;

      if(e.t==='leap'&&e.id===c.u.id&&e.dash)a.dash=[e.x,e.y];
      if(e.t==='buff'&&M.bestow(c,events,i,'atk',knot))
        a.gifts.push({id:e.id,b:w.u.buffs.atk});
    }
  },
  cancel:M.cancelCast
};

function steel(g,big){
  var l=big?51:39;
  poly(g,ink,[-3,1,-3,-l,0,-l-7,4,-l+3,4,1]);
  poly(g,big?gold:sky,[-2,0,-2,-l,.3,-l-5,3,-l+3,3,0]);
  poly(g,ivory,[0,0,.3,-l-5,3,-l+3,3,0]);
  B.line(g,-1,0,-1,-l+1,.95,big?bronze:blue,1);
  poly(g,ink,[-9,-4,-2,-2,2,-2,9,-4,7,2,2,3,2,13,-2,13,-2,3,-7,2]);
  poly(g,gold,[-8,-3,0,-1,8,-3,6,1,0,2,-6,1]);
  for(var j=0;j<3;j++)B.line(g,-2,3+j*3,2,5+j*3,1.7,red,1);
  B.ring(g,0,15,4,3.3,ink,1);B.ring(g,0,15,4,1.9,gold,1);
}
function blade(g,big,k,wave,small){
  stamp(g,'blade'+big,-10,-59,20,81,steel,big);
  if(big&&!small)for(var i=0;i<3;i++)spark(g,.2,-10-i*10,k>i?3.4:1.3);
  stroke(g,0,19,-14+wave,26,6,5,red,gold);
  stroke(g,0,19,5+wave,29,-5,3,red,gold);
}

function steed(g){
  poly(g,ink,[-13,-4,-7,-7,3,-6,8,-14,6,-14,13,-18,14,-22,17,-18,21,-16,22,-13,27,-7,25,-3,21,-3,16,-7,15,0,11,5,1,6,-8,5,-14,2]);
  poly(g,'#713739',[-13,0,-11,-4,-6,-6,3,-4,9,-13,15,-17,20,-15,25,-7,23,-5,17,-9,14,-8,13,0,9,4,2,4,-10,3]);
  poly(g,'#df7136',[3,-4,10,-14,14,-17,19,-15,15,-14,9,-6,9,-1,6,2]);
  poly(g,red,[4,-8,7,-14,3,-13,11,-19,15,-18,10,-13,9,-8]);
  poly(g,gold,[12,-16,17,-17,22,-11,24,-11,21,-6,19,-8,21,-10,16,-14,14,-9]);
  poly(g,ink,[15,-13,21,-14,19,-11]);oval(g,18,-12.5,1,1,ivory);
  poly(g,gold,[-12,-5,-3,-5,-3,5,-8,9,-12,5]);poly(g,red,[-11,-4,-4,-4,-4,4,-8,7,-11,4]);
  poly(g,gold,[7,-7,9,-9,15,-3,14,1,10,4,13,-2]);
  oval(g,11,-4,2,2,ivory);stroke(g,22,-6,1,-10,8,2,ink,sun);
}
function guard(g){
  poly(g,ink,[-7,0,-6,-10,-8,-11,-6,-19,-2,-23,3,-21,6,-16,4,-11,5,-7,3,-2,6,6,2,7,-2,2]);
  poly(g,gold,[-7,-12,-5,-20,0,-23,4,-20,6,-16,-2,-15,-4,-12]);
  poly(g,red,[0,-21,-4,-25,-14,-23,-20,-17,-10,-20,-3,-19]);
  poly(g,ivory,[0,-15,5,-15,3,-13,1,-13]);
  poly(g,gold,[-7,-9,-4,-12,2,-11,4,-5,0,-3,-6,-5]);
  poly(g,ink,[-6,-8,-3,-10,0,-8,0,-5,-5,-6]);
  poly(g,red,[-7,0,-6,-4,4,-3,4,-1]);B.line(g,2,6,7,5,1.6,sun,1);
}
function leg(g,front){
  poly(g,ink,[-3,-2,3,0,4,6,0,10,0,14,-4,15,-3,9,0,5]);
  poly(g,front?'#be6033':'#673038',[-2,0,2,1,3,6,-1,10,-2,13,-2,9,1,5]);
  poly(g,gold,[-3,12,0,11,0,14,-4,15]);
}
function ride(g,a,t,d,still,small){
  var go=a.fin?(still?1:out(d/.24)):0,lift=still?0:ramp((t-a.end+.44)/.32)*(1-go);
  var run=still?0:sin(t*17+d*9),k=a.scale*(a.big?1.04:.91)*(still?1:.63+.37*out(t/.25));
  var dx=a.dash?16*(Math.abs(a.dash[0]-a.x)+Math.abs(a.dash[1]-a.y)):0;

  var x=-16-3*lift+go*(13+dx);
  var y=-13-a.scale*(17+lift*4+(still?0:3*sin(pi*go)+run));
  place(g,x,y,0,k);
  if(a.dy)g.transform(0,1,a.dy,0,0,0);else g.scale(1,a.side);
  g.globalAlpha*=1-ramp((d-.2)/.31);
  place(g,0,0,-.4*lift,1);
  stroke(g,-9,-4,-29,6+run*5,-7,8,ink,red);
  for(var i=0;i<4;i++){
    var front=i%2,step=(i<2?-1:1)*run;
    place(g,front?9:-10,2,(front?-.45-lift:.25)+step*.6+(front?-.6:.6)*sin(go*pi),1);
    stamp(g,front,-5,-3,10,19,leg,front);g.restore();
  }
  stamp(g,'horse',-15,-23,43,33,steed);g.restore();
  place(g,-2,-4,.52*go-.13*lift,1);
  poly(g,red,[-4,-12,-17,-12+run,-28,-6+run*3,-19,-6,-27,1+run*2,-6,-3]);
  stamp(g,'guard',-21,-26,29,34,guard);g.restore();

  var h=-18-lift*5+go*6,b=-8+go*22,ang=(-1.11-.23*lift)*(1-go)+1.71*go;
  var reach=a.big?63:51,room=(a.room+y-2)/k+h;
  var size=a.dy||a.side<0?.59:Math.max(.23,Math.min(.59,room/(reach*Math.max(.1,Math.cos(ang)))));
  B.line(g,-1,-13,b,h,5,ink,1);B.line(g,-1,-13,b,h,2.6,gold,1);
  place(g,b,h,ang,.59);g.scale(1,size/.59);
  g.translate(0,-5);blade(g,a.big,a.beats.length/2,4*run,small);g.restore();g.restore();
}

function sweep(g,a,d,still,small){
  var big=a.big,q=still?1:out(d/.14),k=a.scale,h=big?16:12;
  var x=-21,end=a.length+(big?41:24),l=(end-x)*(.26+.74*q);
  place(g,x,-13-13*k,0,1);g.scale(l,k);g.globalAlpha*=1-ramp((d-.29)/.3);
  function edge(c,w){
    g.fillStyle=c;g.beginPath();g.moveTo(0,8);
    g.bezierCurveTo(.25,-12-h*w,.64,-17-h*w,1,-3);
    g.bezierCurveTo(.67,-17+h*w,.31,-12+h*w,0,8);g.fill();
  }
  if(!small){g.save();g.globalAlpha*=.28;edge(g,gold,1.36);g.restore();}
  edge(ink,.93);edge(big?gold:sky,.81);edge(ivory,.57);
  g.restore();
}
function pennant(g,i){
  B.line(g,0,0,0,-13,2,ink,1);B.line(g,0,0,0,-13,1,sun,1);
  place(g,0,-13,0,1);var b=-.5;
  poly(g,ink,[-1,-1,10,-1+b,15,-2+b,12,3,15,8+b,0,7]);
  poly(g,flags[i],[0,0,10,b,13,-1+b,10,3,13,7+b,0,6]);
  stroke(g,0,1,12,b,2,1.35,sun,ivory);
  poly(g,ivory,[2,3,5,1,8,3,5,5]);g.restore();
}
function cliff(g,i){

  var b=13;
  poly(g,ink,[-17,1,-12,-b+3,0,-b-1,13,-b-3,18,1]);
  poly(g,stone[i],[-15,0,-11,-b+4,12,-b-2,16,0]);
  poly(g,rim[i],[-14,0,-10,-b+4,-4,-b+3,-9,-1]);
}
function summit(g,i){
  var b=13,h=30;
  poly(g,ink,[-12,-b+3,-9,-h*.66,-5,-h*.77,-2,-h,2,-h+1,9,-h*.68,13,-b-3]);
  poly(g,stone[i],[-11,-b+2,-8,-h*.64,-1,-h+1,8,-h*.65,12,-b-4]);
  poly(g,rim[i],[-10,-b+2,-7,-h*.65,-1,-h+1,0,-h*.68,-4,-b+1]);
  poly(g,ivory,[-6,-h*.76,-2,-h,2,-h+2,5,-h*.73,0,-h*.82,-3,-h*.74]);
}
function peak(g,i,up,lit,split,wave,big,small){
  var h=big?(i===1?34:27):25+i*3,b=13;
  g.scale(1,h*up/30);
  stamp(g,'cliff'+i,-18,-17,37,19,cliff,i);
  if(split)stroke(g,-13,-b+3,13,-b-3,0,3,bronze,sun);
  place(g,-13*split,5*split,0,1);
  stamp(g,'summit'+i,-13,-31,27,22,summit,i);
  if(lit){
    if(!small)poly(g,gold,[-12,-b+3,13,-b-3,0,-b,4,-21,-2,-b+1]);
    if(big){
      place(g,-2,-30,.07*wave,lit);g.scale(1,30/h);
      stamp(g,'flag'+i,-2,-16,18,17,pennant,i);g.restore();
    }
  }
  g.restore();
}
function path(g,a){
  g.translate(a.x*16+8,a.y*16+8);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);
  else g.scale(a.dx||1,a.side);
}
D.skfx.kind('silla_ridge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,small=M.compact(v),n=a.beats.length;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var wave=still?0:sin(t*10);
  g.save();
  try{

    if(a.fin&&a.big&&d>.45&&d<.93&&M.compactCast(v)){
      g.save();g.globalAlpha*=ramp((d-.45)/.1)*(1-ramp((d-.78)/.15));
      regalia(g,a,.62,.87);g.restore();
    }
    if(d>=.7)return;
    if(a.dash&&!still&&d<.4){
      var run=out(d/.4);
      stroke(g,a.x*16+8,a.y*16+14,a.dash[0]*16+8,a.dash[1]*16+14,5,7*(1-run),a.big?gold:jade,ivory);
    }
    path(g,a);
    g.globalAlpha*=1-ramp((d-.25)/.45);
    g.save();g.translate(0,-13);
    stroke(g,4,1,a.length+7,1,2,5,ink,gold);
    for(var i=0;i<(a.big?3:2);i++){
      var index=i*(a.big?2:1);
      if(index>=n)break;
      var up=still?1:.28+.72*out((v.gclk-a.beats[index])/.125);
      var lit=!a.big?1:n>index+1?(still?1:.36+.64*out((v.gclk-a.beats[index+1])/.11)):0;
      var x=a.length*(i+.81)/(a.big?3:2);
      var split=a.fin?(still?1:out((d-.028*i)/.34)):0;
      place(g,x,0,0,1);g.scale(1.16,1.13*a.scale);
      peak(g,a.big?i:2-i,up,lit,split,wave,a.big,small);
      if(!small&&up<1)for(var j=0;j<2;j++){
        var h=sin(pi*up)*(12+4*j);
        oval(g,(j%2?1:-1)*(7+up*(12+j)),-h,1.5,2,rim[i]);
      }
      g.restore();
    }
    g.restore();
    if(a.fin)sweep(g,a,d,still,small);
    if(M.visibleCaster(v,a))ride(g,a,t,d,still,small);
  }finally{g.restore();}
}});

function knot(g,a,w,v,front,name,pose){
  var hand=M.wrist(w.rally,name,v.calmN?'':pose),l=!v.calmN&&w.lunge;
  var push=l?sin(pi*B.sat(l.t)):0;
  place(g,hand.x,hand.y,hand.angle+.5*push,hand.z);
  B.ring(g,0,0,1.7,1.1,ink,1);B.ring(g,0,0,1.7,.7,sun,1);
  stroke(g,0,1,-4-push*5,5-push*4,2,2,red,gold);
  if(a.big)stroke(g,0,1,-2-push*5,6-push*3,-1,2,green,jade);
  g.restore();
}
function gifts(g,v,a,d){
  var k=v.calmN?1:out(d/.18);
  for(var i=0;i<a.gifts.length;i++){
    var m=a.gifts[i],w=v.vu[m.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.atk!==m.b||m.b.t<=0)continue;
    place(g,w.x*16+8,w.y*16+17,0,.68+.32*k);
    poly(g,ink,[-7,0,0,-5,7,0,7,4,0,0,-7,4]);
    poly(g,gold,[-6,0,0,-4,6,0,6,2,0,-1,-6,2]);g.restore();
  }
}
function flash(g,big){stroke(g,-8,0,9,0,0,3.2,big?gold:jade,ivory);}
D.skfx.kind('silla_edge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,small=M.compact(v),i,j,d=v.gclk-a.mark;
  g.save();
  try{
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.47)/.31);
      gifts(g,v,a,d);
      g.save();path(g,a);
      var z=still?0:out(d/.32);
      if(z<1)stroke(g,1,0,a.length+6,-2,-6,(1-z)*(a.big?9:5),gold,ivory);
      g.restore();
    }
    for(i=a.hits.length-1;i>=0&&i>=a.hits.length-2;i--){
      var t=v.gclk-a.beats[i],u=still?0:out(t/(a.fin?.26:.15));
      if(u>=1||still&&(i!==a.hits.length-1||t>.2))continue;
      for(j=0;j<a.hits[i].length;j++){
        var h=a.hits[i][j];
        place(g,h[0],h[1],Math.atan2(a.dy,a.dx)+(i%2?-.63:.63),.85-u*.68);
        stamp(g,'flash'+a.big,-9,-4,19,8,flash,a.big);
        if(!small)spark(g,1,0,4.7);
        g.restore();
      }
    }
  }finally{g.restore();}
}});

function crown(g,t){
  for(var i=-1;i<=1;i++){
    var q=out(t*2.4-.24*Math.abs(i));
    place(g,i*(30-18*q),0,i*.25,q);
    stamp(g,'branch'+i,-8,-26,16,27,branch,i);g.restore();
  }
  function branch(g,i){
    var h=i?16:22;
    B.line(g,0,0,0,-h,4,bronze,1);B.line(g,0,0,0,-h,2.4,sun,1);
    for(var j=1;j<3;j++)for(var s=-1;s<=1;s+=2){
      var y=-h*j/3;
      poly(g,gold,[0,y,s*5,y-4,s*5,y-8,s*7,y-8,s*7,y-3,0,y+3]);
      oval(g,s*6,y-6,1.25,1.3,ivory);
    }
    oval(g,0,-h,3.5,3.5,gold);oval(g,0,-h,2.3,2.3,flags[i+1]);
  }
  stroke(g,-18,-3,18,-3,8,9,bronze,sun);
  stroke(g,-18,-2,18,-2,8,5,gold,ivory);
  for(i=-1;i<=1;i+=2){
    var x=19*i+sin(11*t)*3;
    B.line(g,17*i,-2,x,8,1,gold,1);
    oval(g,x,7,2.2,3.6,green);oval(g,x-.5,6,1.1,2,jade);
  }
}

D.stellar.designs.w_kimyusin_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=0;i<13;i++)spark(g,(i-6)*6,10+sin(i*6+f*9)*4,1.6+sin(i*7+f*11));
  g.restore();
};
function regalia(g,a,t,k){
  var h=(-13-(a.dy?28:a.side<0?31:10)*a.scale)*a.side;
  place(g,a.x*16+8+(a.dy?h:a.dx*a.length*.53),a.y*16+8+(a.dy?a.dy*a.length*.53:h),0,a.scale*k);
  crown(g,t);g.restore();
}
M.solo.kimyusin={floor:1,delay:.26,span:.92,
  scene:function(g,p){
    if(p.landed)return;
    var f=p.from;
    for(var i=-1;i<=1;i+=2)stroke(g,f[0]*16+8+i*12,f[1]*16+14,f[0]*16+8,f[1]*16+16,i*5,2,bronze,gold);
  },
  draw:function(g,p,t,v){
    var a=p.sillaBlade;if(!a||a.cut||v.sim.result)return;
    regalia(g,a,t,.96+.23*sin(t*pi));
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var box=P.rect,stamp=P.stamps(true),sin=Math.sin,pi=Math.PI,ink='#21162e',wine='#891d36',red='#ed313b',
  gold='#ffbb42',cream='#ffefb9',paper='#fffce2',tan='#d28a48',sea='#103052',jade='#71fbdf',wood='#914029';

var type=['f1111','f1f11','26996','f888f','f8f8f','8888f','99f9f',
  'f555f','f999f','f2269','2f269','22269','f0696','2f696',
  '06996','f1f8f','0269f','00200','000f0','22222','0222f',
  '44744','f2220','11f11','0555f','47474','f5550','17171'];
function glyph(g,i,x,y,c){
  g.fillStyle=c;
  for(var j=0;j<5;j++){
    var row=parseInt(type[i][j],16);
    for(var k=0;k<4;k++)if(row&(8>>k))g.fillRect(x+k,y+j,1,1);
  }
}

var title=[
  ['3050','1272','243353646556362524','0878','4849','1a1b8b'],
  ['0050550500','8087','181b8b'],
  ['0050','3155','3105','8086','5282','293868797a6b3b2a29'],
  ['112060717364241311','0787','191b7b7919']
];
function letter(g,i,x,y,z,c){
  place(g,x,y,0,z);g.strokeStyle=c;g.lineCap='square';g.lineWidth=1.13;
  g.beginPath();
  for(var j=0;j<title[i].length;j++){
    var s=title[i][j];
    g.moveTo(parseInt(s[0],16)-4,parseInt(s[1],16)-5.5);
    for(var k=2;k<s.length;k+=2)g.lineTo(parseInt(s[k],16)-4,parseInt(s[k+1],16)-5.5);
  }
  g.stroke();g.restore();
}

function leaf(g,big){
  poly(g,ink,[-1,-13,9,-19,40,-17,45,16,10,17,0,21]);
  poly(g,big?sea:wine,[0,-11,10,-17,39,-15,43,15,10,15,0,19]);
  poly(g,big?'#15999b':red,[1,16,11,12,42,10,43,14,10,15,1,18]);
  poly(g,wood,[0,10,39,6,40,12,9,13,0,17]);
  poly(g,gold,[0,10,40,8,40,10,10,11,0,15]);
  poly(g,paper,[0,-12,7,-17,18,-19,37,-17,40,8,10,9,0,14]);
  poly(g,cream,[0,-12,9,-17,7,10,0,14]);
  poly(g,tan,[0,-12,4,-14,2,13,0,14]);
  poly(g,gold,[37,14,42,9,43,15]);
  if(big){
    box(g,5,-15,31,24,tan);box(g,5,-16,31,24,sea);
    for(var j=0;j<4;j++)box(g,7,-11+j*6,27,1,'#286383');
  }else{
    for(var i=-1;i<=1;i+=2)box(g,6,-4+i*10,29,.8,tan);
    box(g,34,4,3,4,red);box(g,35,5,1,2,paper);
  }
}
function book(g,a,x,y,t,d,still){
  var big=a.big,q=still?1:out(t/(big?.23:.11)),lift=sin(pi*q),i;
  var jump=still||!a.n?0:1-out(d/.17);
  place(g,x,y+jump*2,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.transform(s*(.1+.9*q),-.37*lift,0,1,0,0);
    stamp(g,big?'tray':'paper',-1,-20,47,42,leaf,big);
    g.scale(s,1);
    if(big){
      for(i=0;i<4;i++){
        var n=i*2+(s<0?1:2);
        if(a.n<n)break;
        for(var j=0;j<(s<0?4:3);j++){
          var first=s<0?0:4;
          glyph(g,i*7+first+j,(s<0?-33:11)+j*(s<0?7:8),-15+6*i,n===a.n?cream:jade);
        }
      }
    }else{
      for(i=s<0?0:2;i<(s<0?2:4)&&i<a.n;i++)
        letter(g,i,(i-1.5)*15+s*5,-4,1.23,i===a.n-1?wine:ink);
    }
    g.restore();
  }
  poly(g,ink,[-3,11,3,11,4,25,0,22,-3,25]);
  poly(g,red,[-2,11,2,11,3,23,0,21,-2,23]);box(g,-2,16,4,2,gold);
  g.restore();
}
function scroll(g,x,y,d,still){
  var w=still?42:42*out(d/.24);if(w<1)return;
  place(g,x,y,0,1);
  box(g,-w,-11,2*w,23,ink);box(g,-w,-10,2*w,20,tan);
  box(g,-w,-9,2*w,17,paper);
  for(var s=-1;s<=1;s+=2){
    var u=s*w;
    box(g,u-3,-14,6,28,ink);box(g,u-2,-13,4,26,gold);
    box(g,u-2,-10,4,20,wine);box(g,u-1,-9,2,18,red);box(g,u-1,-12,3,1,cream);
  }
  if(w>36)for(var i=0;i<4;i++)letter(g,i,(i-1.5)*18,-.5,1.16,ink);
  if(w>40){box(g,34,2,4,5,red);box(g,35,3,2,3,paper);box(g,36,4,1,1,red);}
  g.restore();
}

function mold(g,big){
  box(g,-5,-6,10,13,ink);box(g,-4,-5,8,11,wood);box(g,-4,-5,8,9,gold);
  box(g,-3,-4,6,7,big?sea:wine);box(g,-4,-5,6,1,paper);
  box(g,3,-4,1,8,tan);box(g,-4,4,8,1,tan);box(g,-3,4,1,2,cream);box(g,2,4,1,2,cream);
}
function shower(g,a,x,y,t,d,next,small){
  var big=a.big,n=a.n-(next?0:1),end=n===a.times.length-1;
  if(n<0||n>=a.times.length||!next&&d>(end?.44:.16))return;
  var span=a.times[n]-(a.times[n-1]||0),q=next?ramp((t-a.times[n]+span)/span):0;
  var z=next?0:out(d/(end?.44:.16)),h=next?1-q*q:sin(pi*z),s=n%2?1:-1;
  var size=big?(s<0?4:3):7,first=big?7*Math.floor(n/2)+(s>0?4:0):n*7;
  place(g,x,y+9,0,1);
  g.globalAlpha*=next?out(q*4):1-z;
  for(var j=0;j<size;j++){
    var i=j-(size-1)/2;
    var dx=i*(big?14:10)*(1+.85*z)+(big?s*37*h:0),dy=-3+Math.abs(i)*1.5;
    dy-=h*(next?(big?33:41)+5*(j%3):end?33:14);
    if(!small&&next)stroke(g,dx,dy,dx+(big?s*14:0),dy-18,0,3.3*q,big?jade:gold,paper);
    place(g,dx,dy,h*(big?s*.66:i*.17),(big?1.12:.87)*(end?1.14:1));
    stamp(g,big?'blue':'red',-5,-6,10,13,mold,big);
    glyph(g,first+j,-2,-3,big?jade:paper);g.restore();
  }
  g.restore();
}
function splash(g,big){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,3,4,-7,5,-2,17,-5,10,0,14,2,6,2]);
    poly(g,big?jade:gold,[0,2,4,-5,4,0,15,-4,8,0,11,1,6,1]);
    poly(g,paper,[0,2,4,-1,10,-2,6,1]);
    box(g,9,-6,2,2,ink);box(g,13,-8,1,1,gold);g.restore();
  }
}

function seal(g,a,w,v,front,name,pose){
  var h=!v.calmN&&pose==='hit'?1.26:1;
  place(g,-3,-3,.18,h*.55);
  box(g,-4,-4,8,8,ink);box(g,-3,-3,6,6,red);glyph(g,6,-2,-2,cream);g.restore();
}
function slip(g,redSeal){
  box(g,-6,-4,12,8,ink);box(g,-5,-3,10,6,paper);
  box(g,-4,-2,5,1,wood);box(g,-4,0,4,1,wood);
  box(g,1,-1,3,3,redSeal?red:sea);box(g,2,0,1,1,cream);
}
function cuff(g,a,w,v,front,name,pose){
  if(!v.calmN&&v.gclk-a.mark<.45+a.gifts.indexOf(w.u.id)*.023)return;
  var q=M.wrist(w.rally,name,v.calmN?'':pose),l=!v.calmN&&w.lunge,k=l?sin(pi*l.t):0;
  place(g,q.x,q.y,q.angle-.15-.54*k,q.z*(.57+.18*k));
  if(k)stroke(g,0,0,25*k,-5,7,6,wine,gold);
  slip(g,true);g.restore();
}
function notes(g,a,v,x,y,d,still,sealed){
  var ids=sealed?a.gifts:a.ink;
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];if(!w||w.u.dead||w.u.veil||w.gone)continue;
    if(sealed){var r=M.worn(v,w,'rally');if(!r||r.a!==a)continue;}
    var t=still?1:ramp((d-i*.023)/.37);if(!t||sealed&&t>=1)continue;
    var h=sin(pi*t),s=i%2?1:-1,dx=w.x*16+8+(w.u.face<0?-4:4)-x,dy=w.y*16+5-y;
    place(g,x+t*dx+23*h*s,y+t*dy-29*h,h*s,.65+h*.6);
    slip(g,sealed);g.restore();
  }
}

function read(c,events,i){
  var a=c.press,b=events[i];
  if(!b.last)return;
  while(++i<events.length){
    var e=events[i],w=c.V.vu[e.id];
    if(M.beatBoundary(e.t))break;
    if(e.t==='buff'&&e.s==='atk'&&M.bestow(c,events,i,'atk',cuff))a.red[e.id]=true;
    if(e.t==='status'&&e.s==='mark'&&w&&b.ids.indexOf(e.id)>=0&&M.activeStatus(c,w,events,i,a.power))
      M.clasp(c,w,'st','mark',seal);
  }
  a.gifts=Object.keys(a.red).slice(0,8);
}
D.printshop={
  open:function(c,big){
    var a=M.bindCast(c,'press',read,{big:big,n:0,fin:false,cancel:false,mark:c.V.gclk,times:M.beatTimes(c.S),
      power:c.S.eff.find(function(e){return e.s==='mark';}).p,marks:[],red:Object.create(null),gifts:[],ink:[]});
    c.windup=c.v&&c.v.skp;
    c.V.sim.units.forEach(function(u){
      if(u!==c.u&&u.ult&&!u.dead&&u.side===c.u.side&&a.ink.length<8)a.ink.push(u.id);
    });
    c.fx('typePress',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.S.beats[0]+1.13});
  },
  press:function(c,last){
    var a=c.press;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.marks.length=0;
    c.hits(function(x,y,i,u){if(!u.veil)a.marks.push([x*16+8,y*16+13,u.id]);},13);
    if(last)c.boom('holy').light(c.cx,c.cy,42,gold,.72,.34).stop(.04);
    else if(!a.big||a.n%2)c.sfx('runeTick');
  },
  stop:function(c){c.press.cancel=true;M.cancelCast(c);}
};
D.skfx.kind('typePress',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,still=v.calmN,small=M.compactCast(v);
  var left=v.cam.x,top=v.cam.y,right=left+v.W/v.k,bottom=top+v.H/v.k;
  var cx=w.x*16+8,cy=w.y*16+8,s=x>=cx?-1:1;
  var bx=Math.max(left+46,Math.min(right-46,cx+42*s)),by=cy-top>60?cy-(v.skillPreview?Math.min(48,cy-top-21):37):cy+37;
  var sx=Math.max(left+46,Math.min(right-46,x)),sy=bottom-y>49?y+36:y-39;
  if(Math.abs(bx-sx)<88&&Math.abs(by-sy)<39)sy=by>y?Math.max(top+15,y-39):Math.min(bottom-15,y+36);
  g.save();
  if(a.fin)g.globalAlpha*=1-ramp((d-.58)/.38);
  book(g,a,bx,by,t,d,still);
  if(t<.59&&a.ink.length){
    g.save();g.globalAlpha*=1-ramp((t-.4)/.19);
    notes(g,a,v,bx,by,t*1.3,still,false);g.restore();
  }
  if(!still&&!a.fin)shower(g,a,x,y,t,d,true,small);
  if(a.n){
    if(!still)shower(g,a,x,y,t,d,false,small);
    if(d<.23){
      var q=still?1:out(d/.17);
      for(var i=0;i<a.marks.length;i++){
        var pt=a.marks[i];
        place(g,pt[0],pt[1],0,(a.fin?1.05:.63)*(.72+.36*q));
        g.globalAlpha*=1-ramp((d-.05)/.18);
        stamp(g,a.big?'wet':'dry',-18,-9,36,13,splash,a.big);g.restore();
      }
    }
  }
  if(a.big&&a.fin){
    scroll(g,sx,sy,d,still);
    notes(g,a,v,sx,sy,d-.08,still,true);
  }
  g.restore();
}});

M.solo.sejong={delay:.04,span:.81,floor:1,
  scene:function(g,p){
    if(p.landed||!p.press||p.press.cut)return;
    var s=p.tx>=p.x?-1:1;
    place(g,p.x+10*s,p.y+3,-s*(.23+.12*sin(p.t*10)),.88);
    box(g,-2,-27,4,23,ink);box(g,-1,-26,2,21,gold);box(g,-2,-9,4,2,red);
    poly(g,paper,[-2,-6,2,-6,3,0,0,6,-3,0]);poly(g,ink,[-3,-2,0,1,3,-2,0,7]);
    P.oval(g,0,6,1.3,1.8,p.aw?jade:red);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.press;if(!a||!a.fin||!M.visibleCaster(v,a))return;
    var r=24+19*out(t*2.3)+3*t;
    place(g,p.tx,p.ty+6,0,r/43);g.scale(1,.69);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      box(g,-43,-43,86,10,sea);box(g,-43,-43,86,2,gold);box(g,-33,-34,66,1,jade);
      box(g,-41,-41,6,6,wine);box(g,-40,-40,4,4,cream);box(g,-39,-39,2,2,red);
      for(var j=0;j<7;j++)glyph(g,i*7+j,j*10-32,-40,t*36>i*7+j?cream:jade);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#201526',rust='#7e301b',red='#d33820',amber='#ff8a1e',gold='#ffd34b',white='#fff8ca';
var blue='#243453',teal='#0a776c';
function lean(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;}

function flank(v,x,y){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=x-cam.x,ty=y-cam.y,s=tx>=w/2-1?-1:1;
  var room=Math.max(tx,w-tx),k=Math.max(.46,Math.min(1,(room-42)/60));
  return {s:s,x:s*(36+30*k),y:Math.max(34*k-ty,Math.min(-30,h-ty-35*k)),k:k};
}
D.sunBorder={
  start:function(c,big){
    var t=c.V.gclk,f=c.e.from||[c.ux,c.uy],beats=c.S.beats;
    var a=c.sunBorder={x:f[0],y:f[1],big:big,at:t,mark:t,end:beats[beats.length-1],
      group:big?3:2,rows:beats.length,taps:[],push:[],gifts:[],cut:false,fin:false};
    a.flank=flank(c.V,a.x*16+8,a.y*16+8);
    c.readBeat=D.sunBorder.read;
    c.dim(big?.26:.19).castPose(gold).sfx('shout');a.cast=c.v&&c.v.cast;
    c.fx('gwang_land',{x:a.x,y:a.y,a:a,dur:a.end+1.24});
    c.fx(big?'gwang_sun':'gwang_rear',{x:a.x,y:a.y,a:a,dur:a.end+.68});
    c.fx('gwang_hoof',{x:a.x,y:a.y,a:a,dur:a.end+.76});
  },
  tap:function(c,last){
    var a=c.sunBorder;a.mark=c.V.gclk;a.fin=last;
    if(last){
      c.boom('quakeHit').light(a.x,a.y,38,gold,.58,.43);
      if(c.ids&&c.ids.length)c.shake(a.big?.28:.19).stop(.05);
    }else if((a.taps.length+1)%a.group===0)c.sfx('quakeHit');
  },
  read:function(c,events,i){
    var a=c.sunBorder,e,w,ids=events[i].ids||[],m={at:a.mark,hits:[]};
    a.taps.push(m);
    while(++i<events.length){
      e=events[i];
      if(e.t==='skill'||e.t==='beat'||e.t==='ultPulse'||e.t==='atk'||e.t==='seqEnd'||e.t==='zoneTick')break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
        m.hits.push([w.x*16+8,w.y*16+10]);
      if(!a.fin)continue;

      if(e.t==='knock'&&!e.pull&&ids.indexOf(e.id)>=0&&(w.tx!==e.x||w.ty!==e.y))
        a.push.push({x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
      if(e.t==='gauge'&&e.v>0&&e.by===c.u.id)a.gifts.push(e.id);
    }
  },
  cancel:function(c){
    var a=c.sunBorder;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function gate(g,h,big,open){
  var gap=open*5;
  if(open)poly(g,white,[-gap,0,-gap,-h,gap,-h,gap,0]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,0,9,0,8,-h,0,-h]);
    poly(g,rust,[gap+1,0,8,0,7,-h,gap+1,-h]);
    poly(g,red,[gap+1,0,6,0,6,-h,gap+1,-h]);
    B.line(g,7,0,7,-h,1.6,gold,1);
    if(big)for(var j=1;j<=2;j++)oval(g,3+gap*.6,-h*j/3,1,1,gold);
    g.restore();
  }
  poly(g,ink,[-14,-h-4,-8,-h-3,0,-h-7,8,-h-3,14,-h-4,10,-h+2,-10,-h+2]);
  poly(g,teal,[-12,-h-3,0,-h-6,12,-h-3,8,-h,0,-h-1,-8,-h]);
  stroke(g,-14,-h-4,14,-h-4,7,3,gold,white);
  oval(g,0,-h-2,2.4,2.4,gold);oval(g,0,-h-2,1.4,1.4,red);
}

function walls(g,a,v){
  var n=a.taps.length,small=lean(v),dt=v.gclk-a.mark;
  var q=n&&!v.calmN?out(dt/.09):1,b=(n-1+q)/(a.rows*a.group);
  var r=14+30*b,h=1+b*4,num=small?4:7;
  g.save();g.globalAlpha*=.14;
  poly(g,amber,[-r,0,0,-r*.8,r,0,0,r*.8]);g.restore();
  for(var i=0;i<4;i++){
    var sx=i===1||i===2?-1:1,sy=i<2?1:-1;
    var dx=-sx*r/num,dy=sy*r*.8/num;
    for(var j=0;j<num;j++){
      var x=sx*r+j*dx,y=j*dy,z=h+(j%2?0:1.7);
      poly(g,i<2?rust:blue,[x,y,x+dx,y+dy,x+dx,y+dy-z,x,y-z]);
      B.line(g,x,y-z,x+dx,y+dy-z,1.7,j%2?gold:white,1);
    }
    if(!small&&n){
      var X=i%2?0:sx*r,Y=i%2?sy*r*.8:0;
      B.line(g,X,Y,X,Y-z-4,2.2,ink,1);
      poly(g,red,[X,Y-z-5,X+6,Y-z-6,X+4,Y-z-4,X+6,Y-z-2,X,Y-z-1]);
    }
  }
  if(a.fin&&(!a.big||small)){
    place(g,r*.5,r*.44,0,.78*(v.calmN?1:out(dt/.22)));gate(g,9,false,0);g.restore();
  }
}
D.skfx.kind('gwang_land',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.72)/.46);
    if(!v.calmN&&d<.48)for(var i=0;i<a.push.length;i++){
      var m=a.push[i],q=out(d/.28);
      stroke(g,m.x,m.y,m.x+m.dx*q,m.y+m.dy*q,2,4*(1-d/.48),amber,white);
    }
    g.translate(x,y+5);walls(g,a,v);
  }finally{g.restore();}
}});
function shoe(g,r){
  g.beginPath();g.arc(0,0,r,-.27*pi,1.27*pi);
  g.lineWidth=r*.43;g.strokeStyle=ink;g.stroke();
  g.lineWidth=r*.28;g.strokeStyle=gold;g.stroke();
  for(var i=0;i<5;i++){
    var t=(i-2)*.91+pi/2;
    oval(g,r*cos(t),r*sin(t),.72,.72,rust);
  }
}

function mount(g,t,n,lift,small){
  var i;
  for(i=-1;i<=1;i+=2){
    var y=14-(n%2?i:-i)*lift*3;
    stroke(g,-3,0,i*8,y-3,i*4,4,ink,red);
    place(g,i*8,y,i*.21,.88);shoe(g,7);g.restore();
  }
  place(g,0,-4-lift*6,-lift*.38,.99);
  for(i=0;i<4;i++)stroke(g,-4-i*2,-12+i*3,-24,-12+i*6+sin(t*12+i)*2,-5,6,red,amber);
  poly(g,ink,[-15,10,-13,-4,-6,-14,-5,-21,1,-15,7,-21,6,-14,14,-6,19,0,15,5,10,5,5,1,2,9,6,14,-15,14]);
  poly(g,gold,[-13,10,-10,-4,-4,-14,-3,-18,1,-12,5,-17,4,-12,16,0,14,3,10,2,4,-2,-1,9,3,12,-12,12]);
  poly(g,rust,[-10,8,-8,-4,-3,-10,1,-3,-4,6,-2,10,-9,11]);
  poly(g,red,[2,-12,6,-10,3,-5,-3,4,-6,1]);
  B.line(g,12,-4,10,2,2,red,1);oval(g,6,-7,1.5,1,ink);oval(g,14,0,1,.7,ink);
  if(!small)for(i=0;i<3;i++)oval(g,-10+i*4,7-i*4,1.5,1.5,white);
  g.restore();
}
function crow(g,lift,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,-4,0,1);g.scale(s,1);
    var top=-4-14*lift;
    poly(g,ink,[0,2,6,-6,18,top,29,top-5,24,top+5,17,top+9,14,7,6,10,0,7]);
    for(var j=0;j<4;j++){
      var x=28-j*4,y=top+6+j*3;
      poly(g,ink,[5,1,x+2,y-6,x-1,y+2,x-5,y+4,6,7]);
      if(!small||j===2)stroke(g,8,2,x,y-3,-2,1.95,rust,amber);
    }
    g.restore();
  }
  poly(g,ink,[-5,-3,-3,-13,1,-16,5,-15,6,-13,12,-10,4,-9,6,-1,4,7,0,10,-6,7]);
  oval(g,3,-13,1,1,white);
  for(var i=-1;i<=1;i++){
    var u=i*7;
    B.line(g,i*3,6,u,12,2,ink,1);B.line(g,u,12,u,17,2,ink,1);
    poly(g,ink,[u-4,20,u,15,u+4,20,u,18]);
  }
}
function emblem(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,t=v.gclk-a.at,d=v.gclk-a.mark,z=a.fin?d:0,still=v.calmN,small=lean(v);
  var r=a.flank,lift=still?.6:a.fin?1-out(z/.18):n?out(d/.13):out(t/.14);
  var k=still?1:(.55+.45*out(t/.15))*(1-.36*out(z/.34));
  g.save();
  try{
    g.globalAlpha*=1-ramp((z-.18)/.43);
    if(!small){
      var u=out(t/.17);
      stroke(g,x,y+6,x+r.x*u,y+r.y*u,-12,3,red,gold);
    }
    place(g,x+r.x,y+r.y+(still?0:-9*out(z/.24)),0,r.k*k);g.scale(-r.s,1);
    if(a.big){
      if(!small)for(var i=0;i<15;i++){
        place(g,0,0,2*pi*i/15,1);poly(g,i<n?white:red,[-2,-21,0,i<n?-31:-25,2,-21]);g.restore();
      }
      oval(g,0,0,24,24,rust);oval(g,0,0,23,23,red);oval(g,0,0,21,21,gold);
      B.ring(g,0,0,18,1,white,.9);
      crow(g,lift,small);
    }else mount(g,still?0:t,n,lift,small);
    g.restore();
  }finally{g.restore();}
}
D.skfx.kind('gwang_rear',{L:0,draw:emblem});
D.skfx.kind('gwang_sun',{L:0,draw:emblem});
D.skfx.kind('gwang_hoof',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var i,j,n=a.taps.length,d=v.gclk-a.mark;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(lean(v)?1:a.group);i--){
      var m=a.taps[i],q=v.gclk-m.at;
      if(q>.15)continue;
      var u=v.calmN?0:out(q/.15),s=i%a.group-(a.group-1)*.5;
      for(j=0;j<m.hits.length;j++){
        var h=m.hits[j];place(g,h[0]+s*4,h[1],s*.43,1-u*.8);
        if(a.big)stroke(g,0,-6,0,6,-2,4,amber,white);
        else shoe(g,4);
        g.restore();
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.42)/.25);
    for(i=0;i<a.gifts.length;i++){
      var w=v.vu[a.gifts[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      place(g,w.x*16+8,w.y*16+17,0,.64);
      poly(g,ink,[-9,0,-4,2,0,-5,4,2,9,0,5,5,-5,5]);
      poly(g,gold,[-7,1,-4,3,0,-3,4,3,7,1,4,4,-4,4]);g.restore();
    }
  }finally{g.restore();}
}});

M.solo.gwanggaeto={floor:1,delay:.09,span:1.04,
  scene:function(g,p){
    if(!p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    for(var i=-1;i<=1;i++)stroke(g,x+i*3,y+9,x+i*10,y+23,i*2,3,rust,gold);
  },
  draw:function(g,p,t){
    var q=out(t/.36);
    place(g,p.from[0]*16+8,p.from[1]*16+48,0,1.13);
    var open=1-ramp((t-.26)/.24);
    gate(g,13*q,true,open);
    if(t>=.5){
      var flare=sin((t-.5)*2*pi);
      for(var j=-1;j<=1;j+=2)stroke(g,0,-7,j*24*flare,-7,2,4*flare,gold,white);
    }
    for(var i=-1;i<=1;i++){
      var x=i*5,y=-16*q-3;
      stroke(g,x,y,x+i*6*q,y-(i?6:11)*q,-i*2,5,red,gold);
    }
    g.restore();
  }
};
D.stellar.designs.w_gwanggaeto_x.draw=function(g,p,f,x,y){
  for(var i=0;i<4;i++){
    var q=out(f),dx=cos(i*pi*.5),dy=sin(i*pi*.5);
    stroke(g,x+dx*12,y+dy*12,x+dx*(19+22*q),y+dy*(19+22*q),3,2,amber,white);
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#19172b',wine='#712038',red='#e33135',rust='#933e1c',gold='#ffc34a',ivory='#fff1ac';
var blue='#163754',jade='#0a7184',ice='#affffc',white='#fffefa';

function read(c,events,i){
  var a=c.shieldWall,e,w;
  while(++i<events.length){
    e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='taunt'&&e.id===c.u.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if(e.t!=='buff'||!(e.p>0)||(e.s!=='def'&&e.s!=='ctr'&&e.s!=='atk')||c.ids.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.side!==c.u.side||w.u.dead||w.u.veil||!M.lastBuff(events,i))continue;
    var b=w.u.buffs[e.s];
    if(!b||b.p!==e.p||b.t<=0)continue;
    a[e.s].push({id:e.id,buff:b,t:c.V.sim.t});
    if(e.s==='ctr'){
      if(e.id===a.id)M.wear(c,'ctr',counter);
    }else M.bestow(c,events,i,e.s,e.s==='def'?guard:mantle);
  }
}
D.shieldWall={
  start:function(c,big){
    var v=c.V;
    c.dim(big?.36:.33).castPose(big?gold:ice).sfx(big?'shout':'shieldUp');
    M.windup(c,'sink',c.S.beats[0]+.07,3);
    var a=M.bindCast(c,'shieldWall',read,{x:c.ux,y:c.uy,big:big,mark:v.gclk,s:c.u.face<0?-1:1,
      n:0,fin:false,cancel:false,foes:[],def:[],ctr:[],atk:[]});
    c.fx('leonidas_wall',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.62});
  },
  ready:function(c,last){
    var a=c.shieldWall;
    a.mark=c.V.gclk;a.n++;a.fin=last;
    if(!last)return;
    c.boom(a.big?'shieldSlam':'guard').shake(.15);
    if(!c.calm)c.at(.35,function(){
      if(!a.cancel&&!c.V.sim.result&&a.def.length)c.sfx('arrow');
    }).at(.83,function(){
      if(!a.cancel&&!c.V.sim.result&&a.ctr.length)c.boom(a.big?'shout':'shieldSlam').shake(a.big?.27:.19);
    });
  },
  cancel:function(c){
    c.shieldWall.cancel=true;M.cancelCast(c);
  }
};

function face(g,big){
  oval(g,0,0,14,14,ink);oval(g,0,0,12.9,12.9,rust);
  oval(g,-.4,-.8,12.3,12.2,gold);oval(g,-1,-1.6,11.4,11.2,ivory);
  oval(g,0,0,10.8,10.8,ink);oval(g,0,0,9.7,9.7,big?wine:blue);
  oval(g,-1,-1.5,8.4,8.1,big?red:jade);
  for(var i=0;i<12;i++){
    var r=pi*i/6;
    oval(g,11.7*cos(r),11.7*sin(r),.73,.73,i<6?ivory:rust);
  }
  poly(g,ink,[-8,6,0,-9,8,6,3,6,0,-1,-3,6]);
  poly(g,gold,[-7,5,0,-9,7,5,3.5,5,0,-3,-3.5,5]);
  poly(g,white,[-7,5,0,-9,0,-3,-3.5,5]);
  oval(g,0,4,1.6,1.6,ivory);
}
function shield(g,x,y,q,k,big){
  place(g,x,y,0,k);g.scale(q,1);
  stamp(g,big?'red':'blue',-15,-15,30,30,face,big);
  g.restore();
}
function spear(g,big){
  g.fillStyle=ink;g.fillRect(-1.8,-33,3.6,36);
  g.fillStyle=rust;g.fillRect(-1,-32,2,34);
  g.fillStyle=gold;g.fillRect(-1,-32,.75,33);
  poly(g,ink,[0,-49,4.8,-35,0,-30,-4.8,-35]);
  poly(g,big?gold:ice,[0,-46,3.5,-35,0,-32,-3.5,-35]);
  poly(g,white,[0,-46,0,-33,-3.5,-35]);
  g.fillStyle=gold;g.fillRect(-2,-32,4,2);g.fillRect(-2,-29,4,1);
}
function lance(g,x,y,angle,k,big,wind){
  place(g,x,y,angle,k);
  stamp(g,big?'pike':'shaft',-6,-50,12,54,spear,big);
  if(wind!=null){
    poly(g,wine,[0,-30,14,-32+wind,23,-27+wind,16,-26+wind,21,-22+wind,0,-23]);
    poly(g,red,[0,-30,14,-32+wind,23,-27+wind,14,-28+wind,0,-24]);
    poly(g,gold,[0,-30,13,-32+wind,16,-30+wind,0,-28]);
  }
  g.restore();
}

function guard(g,a,w,v,front,spn,pose){
  if(a.cancel)return;
  var block=!v.calmN&&pose==='hit';
  shield(g,5,block?-6:-3,.77,block?.4:.28,a.big);
}
function mantle(g,a,w,v,front,spn,pose){
  if(!a.cancel)stroke(g,-2,-7,!v.calmN&&pose==='atk'?-13:-8,-1,3,3.5,wine,red);
}
function counter(g,a,w,v,front){
  if(!front||a.cancel)return;
  var r=w.attire.riposte,q=r&&!v.calmN?(v.gclk-r.at)/.27:2;
  if(q<0||q>=1)return;
  var angle=Math.atan2(r.dy,r.dx*(w.u.face<0?-1:1));
  place(g,0,-5,angle,1);
  var h=1-ramp((q-.39)/.61);
  stroke(g,-6,0,21*h,0,0,6*h,a.big?red:jade,ivory);
  lance(g,0,0,pi/2,(.31+.18*sin(pi*q))*h,a.big);
  g.restore();
}

function rock(g){
  var tones=['#975f49','#684451','#463347'];
  for(var j=0;j<3;j++){
    var edge=[],x=-184,i=0,y;
    while(x<180){
      y=j*14+4*sin(i*2.1+j*4)-Math.max(0,9-Math.abs(x-46)*.24);
      edge.push(x,y);x+=13+5*cos(i*4+j);i++;
    }

    var foot=[];
    for(i=edge.length-2;i>=0;i-=2)foot.push(edge[i]-4,edge[i+1]+22+3*sin(i));
    poly(g,ink,edge.concat(foot));
    g.save();g.translate(0,1.6);
    poly(g,j?'#bc8764':'#ffd991',edge.concat(foot));
    g.translate(0,2.1);poly(g,tones[j],edge.concat(foot));g.restore();
    for(i=2;i<edge.length;i+=2){
      x=edge[i];y=edge[i+1];
      if(y>edge[i-1])poly(g,j?'#392738':'#633a38',[edge[i-2],edge[i-1]+3,x,y+3,x-7,y+17,x-14,y+15]);
      else poly(g,j?'#8c5b51':'#cb855c',[edge[i-2],edge[i-1]+3,x,y+3,x-4,y+11]);
      if(i%6===2)poly(g,ink,[x,y+1,x-4,y+6,x-3,y+8,x-8,y+15,x-5,y+8]);
    }
  }
}
function pass(g,t,calm){
  var gap=calm?0:26*(1-out(t/.32));
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.translate(i*6,36+gap);
    stamp(g,'ridge',-165,-14,330,78,rock);
    g.restore();
  }
}
function helm(g){
  poly(g,ink,[-11,3,-13,-9,-8,-16,2,-17,8,-11,6,-5,0,-5,-5,6]);
  poly(g,red,[-11,-2,-11,-9,-7,-15,2,-15,6,-11,4,-8,-5,-8]);
  poly(g,'#ff8853',[-11,-9,-7,-15,2,-15,5,-12,-6,-13]);
  oval(g,0,-1,8,8,ink);oval(g,0,-1,6.6,6.6,rust);
  poly(g,gold,[-7,-1,-5,-6,0,-8,6,-5,7,-1,3,-2,2,5,-2,5,-3,-2]);
  poly(g,ink,[-5,-2,0,-1,5,-2,4,0,1,1,0,6,-1,1,-4,0]);
  stroke(g,-5,-4,4,-6,-3,2,ivory,white);
}
function arrow(g){
  poly(g,ink,[-24,-4,-17,-2,-6,-2,-7,-4,1,0,-7,4,-6,2,-17,2,-24,4,-21,0]);
  g.fillStyle=gold;g.fillRect(-18,-.8,14,1.6);
  poly(g,white,[-6,-2,0,0,-6,2,-5,0]);
  poly(g,ivory,[-22,-2,-16,0,-22,2,-20,0]);
}

function rain(g,x,y,d,i){
  var q=d-.36-.065*i;
  if(q<-.22||q>.35)return 0;
  var b=q/.35,h=Math.max(0,b),u=Math.max(0,-q/.22),r=2.13+i*.055;
  place(g,x+u*61+h*36,y-u*72-46*h+60*h*h,r-h*6.8,.79);
  g.globalAlpha*=1-ramp(h);stamp(g,'arrow',-25,-5,27,10,arrow);
  g.restore();
  var hit=1-ramp(q/.14);
  if(q<0||!hit)return 0;
  place(g,x,y,.42,hit);poly(g,white,[-10,0,-2,-2,0,-12,2,-2,9,0,2,2,0,8,-2,2]);g.restore();
  return hit;
}

function line(g,a,t,d,calm,small,step){
  for(var i=0;i<5;i++){
    var q=calm?1:out((t-i*.019)/.18),k=.75+.065*i;
    var x=63-i*7+step*10,y=-27+i*14;
    var hit=0;
    if(!calm&&a.fin&&a.def.length&&(!small||!(i%2))){
      hit=rain(g,x+8,y-4,d,i);
      if(!small)rain(g,x+9,y+1,d,i+3);
    }
    x-=hit*3+(1-q)*25;y+=8*(1-q);
    if(a.ctr.length){
      var lift=calm?1:out(d/.25);
      lance(g,x-7,y-5,.47+lift*.78+step*.19,(.35+lift*.49+step*.24)*k,false);
    }
    if(!a.def.length)continue;
    place(g,x-10*k,y-9*k,-.12+step*.19,k*.84);stamp(g,'helm',-14,-18,23,27,helm);g.restore();
    shield(g,x,y,.24+q*.53,k,false);
  }
}

function wings(g,a,t,d,calm,small,step){
  var lift=calm?1:out(t/.3),wind=calm?0:sin(15*t)*3;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(a.atk.length){
      stroke(g,9,29,79,-12+wind-10*step,33+wind,16,wine,red);
      stroke(g,11,32,79,-12+wind-10*step,27+wind,3,gold,ivory);
    }
    if(a.ctr.length)for(var i=2;i>=0;i--){
      lance(g,30+9*i,23-i*6,-.34+.41*i+.42*(1-lift)+step*(.47+.14*i),
        (.55+.66*lift+.29*step)*(1-.13*i),true,!i&&a.atk.length?wind:null);
    }
    if(a.def.length)for(i=3;i>0;i--){
      var q=calm?1:out((d-.023*(3-i))/.22),x=19*i+32*(1-q)+step*i*2,y=33-2.7*i*i+step*2;
      var hit=0;
      if(!calm&&(!small||i===3))hit=rain(g,x+7,y-7,d,(3-i)*2+(s>0?1:0));
      if(i===3){
        place(g,x-3,y-10,0,.84);stamp(g,'helm',-14,-18,23,27,helm);g.restore();
      }
      shield(g,x-4*hit,y,.35+.54*q,1.04-.064*i,true);
    }
    g.restore();
  }
  if(a.def.length){
    var lock=calm?1:out(d/.3);
    shield(g,0,33+7*(1-lock),.96,.61+.5*lock+.13*step,true);
  }
}
function badge(g,key){
  if(key==='call'){
    poly(g,red,[-4,0,1,-4,3,-4,0,0,3,4,1,4]);
    poly(g,ivory,[-5,0,0,-4,-2,0,0,4]);
  }else if(key==='def'){
    stroke(g,-9,-2,9,-2,7,5,blue,ice);
    stroke(g,-8,-2,8,-2,6,2,ice,white);
  }else if(key==='atk'){
    for(var j=-1;j<=1;j+=2)stroke(g,j*4,0,j*11,-9,-2*j,4,red,gold);
  }else poly(g,gold,[-3,1,0,-3,3,1,0,4]);
}

function signs(g,a,v){
  var i,w,dx,dy,b;
  for(i=0;i<a.foes.length;i++){
    w=v.vu[a.foes[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    dx=w.x-a.x;dy=w.y-a.y;
    place(g,dx*16,dy*16+6,Math.atan2(dy,dx),1);
    stamp(g,'call',-6,-5,10,10,badge,'call');g.restore();
  }
  for(var n=0;n<3;n++){
    var key=n===0?'def':n===1?'atk':'ctr',list=a[key];
    for(i=0;i<list.length;i++){
      b=list[i];w=v.vu[b.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs[key]!==b.buff||b.buff.t<=0)continue;
      place(g,(w.x-a.x)*16,(w.y-a.y)*16+7,0,1);
      stamp(g,key,-13,-11,26,19,badge,key);
      if(n===2&&!v.calmN&&w.u.ctrT>=b.t&&w.lunge){
        var t=(v.sim.t-w.u.ctrT)/.22;
        if(t>=0&&t<1)lance(g,0,-6,pi/2+Math.atan2(w.lunge.dy,w.lunge.dx),.32+.18*sin(pi*t),a.big);
      }
      g.restore();
    }
  }
}
D.skfx.kind('leonidas_wall',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.n||v.sim.result)return;
  var calm=v.calmN,t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var step=calm?0:out((d-.77)/.12)-ramp((d-1.01)/.32);
  g.save();
  try{
    g.translate(x,y);g.globalAlpha*=1-ramp((f-.77)/.23);
    g.save();g.scale(a.s,1);
    if(!a.big)pass(g,t,calm);
    (a.big?wings:line)(g,a,t,d,calm,M.compactCast(v),step);
    g.restore();
    signs(g,a,v);
  }finally{g.restore();}
}});

function leaf(g){stroke(g,0,0,10,0,1,5,gold,ivory);}
M.solo.leonidas={floor:1,delay:.07,span:1.23,
  scene:function(g,p){
    if(p.landed||p.shieldWall&&p.shieldWall.cancel)return;
    for(var s=-1;s<=1;s+=2){
      var h=out(p.h),r=24+h*23;
      stroke(g,p.x+s*9,p.y+27,p.x+s*r,p.y+19,-s*8,5,p.aw?red:jade,p.aw?gold:ice);
    }
  },
  draw:function(g,p,t,v){
    if(v.sim.result||p.shieldWall&&p.shieldWall.cancel)return;
    var u=out(t/.7),k=ramp((t-.59)/.41);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y,0,1);g.scale(s,1);
      g.beginPath();g.strokeStyle=gold;g.lineWidth=1.6;
      for(var i=0;i<=22;i++){
        var b=2.86*i*u/22+.28,xx=69*sin(b),yy=43*cos(b);
        if(!i)g.moveTo(xx,yy);else g.lineTo(xx,yy);
      }
      g.stroke();
      for(i=6;i<=22;i++){
        b=2.86*i/22+.28;
        var q=out((u-i/23)*9);
        if(!q)continue;
        place(g,69*sin(b)+k*(i-5),43*cos(b)-12*k*sin(i),-b+(i%2?.46:-.65)+k*2,q);
        stamp(g,'leaf',-1,-4,12,8,leaf);g.restore();
      }
      stroke(g,0,-43,26*k,-49+9*k,7,10*k,wine,red);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#172039',deep='#083365',sea='#086dab',teal='#0cafbc',ice='#87f6fc',snow='#f1ffff';
var wood='#9b4728',wine='#731e36',red='#e83526',gold='#ffbd32',sun='#ffeb97',cream='#fff7d3';

function schedule(s){
  var times=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,bi:i,sub:j,at:s.beats});
    times.push(part?part.at:s.beats[i]);
  }
  return times;
}
function read(c,evs,i){
  var a=c.wake,e,w,h;
  if(!a.fin)return;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='knock'&&e.t!=='status'&&e.t!=='gauge')continue;
    for(var j=0;j<a.hits.length;j++){
      h=a.hits[j];
      if(h.id!==e.id)continue;
      if(e.t==='status'&&e.s==='wet')h.wet=true;
      if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)h.loss=-e.v;
      if(e.t==='knock'&&!e.pull){

        w=c.V.vu[h.id];h.dx=e.x-w.tx;h.dy=e.y-w.ty;
      }
    }
  }
}
D.islandWake={
  start:function(c,big){
    var start=c.e.from||c.o,end=c.tiles[c.tiles.length-1]||start,x=end[0]-start[0],y=end[1]-start[1];
    var len=Math.hypot(x,y),v=c.V;
    var a=c.wake={big:big,x:start[0],y:start[1],dx:len?x/len:c.dx,dy:len?y/len:c.dy,
      len:len*16,plan:schedule(c.S),at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,hits:[]};
    c.readBeat=read;
    c.dim(big?.45:.32).castPose(big?gold:ice).sfx('water');
    a.cast=c.v&&c.v.cast;
    c.fx('anyongbok_wake',{x:a.x,y:a.y,x1:end[0],y1:end[1],dur:a.plan[a.plan.length-1]+1.09,a:a});
  },
  hit:function(c,last){
    var a=c.wake;a.n++;a.fin=last;a.mark=c.V.gclk;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16,dx:0,dy:0,wet:false,loss:0});
    },12);
    if(!a.hits.length)return;
    if(a.n%2)c.sfx('water');
    if(last)c.boom('quakeHit').shake(a.big?.23:.15).stop(a.big?.05:.03);
  },
  cancel:function(c){
    var a=c.wake;a.cancel=true;
    M.cancelPose(c,a);
  }
};

function sail(g,x,y,k,big,wind,open,small){
  place(g,x,y,0,k);
  g.fillStyle=ink;g.fillRect(-1,-34,2.3,34);
  g.fillStyle=gold;g.fillRect(-.6,-33,.7,32);
  poly(g,red,[0,-33,-14,-34+wind,-10,-31+wind,-15,-29+wind,0,-29]);
  poly(g,gold,[0,-33,-14,-34+wind,-5,-32,0,-32]);
  var h=6+17*open;
  g.translate(0,-5-h);
  for(var i=0;i<4;i++){
    var u=h*i/4,v=h*(i+1)/4,l=11+sin(pi*i/4)*5,r=11+sin(pi*(i+1)/4)*5;
    poly(g,ink,[-5,u,l+1,u,r+1,v+1,-5,v+2]);
    poly(g,big?red:cream,[-4,u+1,l,u+1,r,v,-4,v+1]);
    poly(g,big?wine:gold,[l-3,u+1,l,u+1,r,v,r-3,v]);
    if(!small)poly(g,big?gold:wood,[-5,u,l+2,u,l+2,u+.9,-5,u+.9]);
  }
  g.restore();
}
function skiff(g,big,t,oar,open,small){
  var wind=2*sin(t*13);
  if(big)sail(g,-13,-2,.68,true,-wind,open,small);
  sail(g,big?0:-4,-2,1,big,wind,open,small);
  stroke(g,-3,-28,-18,-4,1,1.5,wood,sun);
  stroke(g,big?1:-3,-28,21,-5,-1,1.4,wood,cream);
  poly(g,ink,[-24,-8,-15,-5,14,-6,26,-13,24,-3,16,6,-16,6,-23,-1]);
  poly(g,wood,[-22,-6,-15,-4,15,-5,24,-10,21,-2,16,4,-15,4]);
  poly(g,big?red:teal,[-21,-5,15,-5,24,-10,21,-5,15,-2,-18,-2]);
  poly(g,sun,[-23,-7,15,-6,25,-12,24,-10,15,-4,-22,-5]);
  poly(g,gold,[-17,0,18,-1,16,1,-15,2]);
  oval(g,19,-5,1.9,1.8,cream);oval(g,19,-5,.88,.83,ink);
  if(!small)for(var j=-13;j<=9;j+=5)oval(g,j,-3,1,1,ink);
  place(g,-11,-4,oar,1);
  g.fillStyle=ink;g.fillRect(-1,-8,2,21);
  g.fillStyle=gold;g.fillRect(-1,-8,1.2,21);
  poly(g,wood,[-1,9,2,9,3,17,-3,17]);
  poly(g,sun,[-1,9,0,9,-1,16,-2,16]);
  g.restore();
  stroke(g,-30,5,23,2,4,5,teal,snow);
}

function cliff(g,x,y,k,side,small){
  place(g,x,y,0,k);g.scale(side,1);
  poly(g,ink,[-22,1,-19,-9,-14,-15,-12,-13,-8,-24,-3,-31,2,-29,8,-17,14,-15,19,-7,22,1]);
  poly(g,'#335077',[-20,0,-14,-13,-9,-9,-6,-24,-3,-29,0,-26,5,-7,11,-13,19,-1]);
  poly(g,'#759899',[-6,-24,-2,-30,2,-27,6,-16,11,-14,18,-3,9,-8,5,-4,0,-17,-2,-9]);
  poly(g,'#87b752',[-18,-9,-14,-15,-11,-14,-8,-23,-3,-31,2,-29,7,-19,3,-20,1,-24,-3,-20,-7,-14,-12,-11]);
  poly(g,sun,[-6,-25,-3,-31,2,-29,5,-22,1,-27,-3,-26]);
  if(!small){
    poly(g,ice,[8,-15,12,-14,18,-4,12,-10,10,-10]);
    for(var i=0;i<4;i++)stroke(g,-13+i*6,-2,-12+i*5,-9-6*sin(i),2,2,ink,teal);
  }
  stroke(g,-27,0,26,0,3,6,sea,ice);
  stroke(g,-22,4,15,3,1,2.5,ice,snow);
  g.restore();
}
function islands(g,a,t,d,small,calm){
  var rise=calm?1:out(t/.35),drift=calm?0:sin(t*3),k=a.fin&&!calm?1-ramp((d-.6)/.47):1;
  var x=a.dx*a.len*.59,y=a.dy*a.len*.59-12,sky=y-15-rise*10;
  place(g,x,y,0,k);
  oval(g,0,sky-y,16,16,gold);oval(g,0,sky-y+1,15,15,'#fc6a2e');
  for(var j=0;j<4;j++)stroke(g,-22+j*3,sky-y+j*3,21-j*2,sky-y+j*3,0,1.5+j*.5,gold,cream);
  stroke(g,-49,0,50,0,-5,12,deep,sea);
  stroke(g,-44,3,45,2,3,4,teal,ice);
  cliff(g,-19,0,.76*rise,-1,small);
  cliff(g,18,1,.97*rise,1,small);
  for(j=0;j<3;j++)stroke(g,-8+j,-4+4*j,6+drift*3,-4+4*j,2,3,gold,sun);
  g.restore();
}

function breaker(g,x,y,k,wind,small){
  place(g,x,y,0,k);
  g.beginPath();g.moveTo(-32,3);
  g.bezierCurveTo(-10,1,-9,-21,5,-21);
  g.bezierCurveTo(19,-23,24,-12,17,-8);
  g.bezierCurveTo(17,-17,5,-17,8,-8);
  g.quadraticCurveTo(10,0,23,2);
  g.quadraticCurveTo(0,10,-32,3);
  g.fillStyle=deep;g.fill();
  stroke(g,-32,3,11,-18,-9,13,sea,teal);
  stroke(g,-22,5,4,-15,-2,5,teal,ice);
  stroke(g,-17,5,3,-11,2,2,ice,snow);
  g.beginPath();g.moveTo(-21,-2);
  g.bezierCurveTo(-9,-9,-8,-24,7,-24);
  g.quadraticCurveTo(21,-24,21,-11);
  g.lineTo(16,-15);g.lineTo(17,-10);
  g.quadraticCurveTo(13,-17,6,-14);g.lineTo(8,-18);
  g.quadraticCurveTo(1,-17,-7,-9);g.lineTo(-6,-13);
  g.closePath();g.fillStyle=ice;g.fill();
  stroke(g,-12,-12,21,-14,-19,6,snow,snow);
  if(!small)for(var j=0;j<8;j++){
    var r=.68+j*.29;
    oval(g,6-15*cos(r),-11-(13+wind*sin(j*4))*sin(r),2.6-j*.13,1.95,snow);
    oval(g,9-18*cos(r),-11-(17+wind*cos(j))*sin(r),1.2,1.1,ice);
  }
  g.restore();
}

function net(g,x,y,k,small){
  place(g,x,y,0,k);
  stroke(g,0,0,-44,5,9,2,wood,sun);
  stroke(g,0,0,-44,-10,-4,2,wood,sun);
  for(var i=0;i<5;i++){
    var u=i/5,v=u+.2;
    if(!small){
      stroke(g,-45*u,9*u,-45*v,-10*v,1,1.1,cream,sun);
      stroke(g,-45*u,-10*u,-45*v,9*v,-1,1.1,cream,sun);
    }
    oval(g,-44*v,-10*v,1.9,1.9,red);oval(g,-44*v,-10*v-.6,1.6,.9,cream);
  }
  g.restore();
}
function crossing(g,a,t,d,small,calm){
  var big=a.big,n=a.n,plan=a.plan,last=plan.length-1,stop=plan[last];
  var next=n>last?stop:plan[n],start=n?plan[n-1]:0;
  var h=calm?.6:a.fin?1:ramp((t-start)/(next-start));
  var oar=calm?0:sin(pi*(n+h)),close=a.fin&&!calm?ramp((d-.18)/.64):0;
  var swell=calm?0:a.fin?1-ramp(d/.52):sin(pi*h);
  var run=calm?.54:big?ramp((t-plan[last-2])/(stop-plan[last-2])):out(t/stop);
  var length=a.len,bow=big?length*(.21+.57*run):length*(.05+.75*run),s;
  var surge=big?(n<last-1?.54:1):.73;
  var dir=a.dx<0?-1:1;

  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  g.globalAlpha*=1-close*.83;
  stroke(g,-6,0,length+6,0,2,28,deep,sea);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var lift=big?28+11*swell:22+8*swell;
    stroke(g,-11,1,length+7,4,lift,15,sea,teal);
    stroke(g,-1,6,length+9,4,lift,5,teal,ice);
    stroke(g,-1,1,length,1,lift*.62,2,ice,snow);
    var crest=calm?.7:((n%2)+h)*.5;
    if(big)crest=calm?.64:h;
    var front=length*(.12+.83*crest),height=9+4*swell;
    if(big||s<0){
      var wave=big&&n>=last-1?1.06:big?.68:.58;
      breaker(g,front,height*.7,wave*(1-.8*close),oar*2,small);
    }
    if(!small){
      for(var j=0;j<7;j++){
        var m=(j/7+.2*t)%1,dx=m*length,dy=12+7*sin(pi*m)+2*sin(m*19+t*8);
        stroke(g,dx-8,dy-2,dx+5,dy,2,2,ice,snow);
      }
    }
    g.restore();
  }
  g.restore();
  if(close>=1)return;
  var u=big?out((t-plan[last-2]+.18)/.33):out(t/.19);
  if(calm)u=1;
  if(u<=0)return;
  var py=27-4*swell+2*oar;
  var boatX=bow*a.dx-a.dy*py,boatY=bow*a.dy+a.dx*dir*py;
  place(g,boatX,boatY,0,1);
  g.globalAlpha*=u*(1-close);
  g.scale(dir,1);
  if(!big)net(g,-14,1,(.34+.58*run)*(1-close),small);
  breaker(g,9,5,surge*(.82+.18*swell),oar*2,small);
  place(g,0,-1-surge*4,-.16*swell+.09*oar,big?.88:.76);
  skiff(g,big,t,-.45+oar*.68,(.28+.72*u)*(1-close),small);
  g.restore();
  stroke(g,-26,3,24,4,6,5,teal,snow);
  g.restore();
}
function touches(g,a,d,v,calm,small){
  var q=calm?.3:out(d/(a.fin?.36:.18)),s=a.n%2?1:-1;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],w=v.vu[h.id];
    if(!w||w.u.veil)continue;
    var x=h.x,y=h.y+6;
    if(a.fin&&(h.dx||h.dy)){
      var dx=(w.x-a.x)*16-x,dy=(w.y-a.y)*16+6-y;
      if(!calm&&d<.43){
        stroke(g,x,y,x+dx,y+dy,2,8,sea,teal);
        stroke(g,x,y+2,x+dx,y+dy,3,3,ice,snow);
      }
      x+=dx;y+=dy;
    }
    if(q<1){
      place(g,x,y,0,1);g.scale(s,1);
      g.globalAlpha*=1-q*q;
      stroke(g,-6,2,8,-6-9*q,-6,7,ice,snow);
      stroke(g,-3,3,10,-2-6*q,3,5,teal,ice);
      if(!small)oval(g,6+4*q,-8-14*q,1.6,2.1,snow);
      g.restore();
    }
    if(h.wet){
      stroke(g,x-8,y,x+9,y,6,4,teal,snow);
      poly(g,ice,[x,y+1,x+2.7,y+5,x,y+8,x-2.7,y+5]);
    }
    if(h.loss){
      var drop=calm?2:out(d/.47)*8;
      for(var j=0;j<Math.ceil(h.loss/20);j++){
        var b=y+drop+3*j;
        poly(g,gold,[x+2,b,x+6,b+1,x+10,b,x+6,b+4]);
      }
    }
  }
}
D.skfx.kind('anyongbok_wake',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.len)return;
  var calm=v.calmN,small=M.compact(v);
  var t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  g.save();
  try{
    g.translate(x,y);
    g.globalAlpha*=1-ramp((f-.82)/.18);
    if(a.big)islands(g,a,t,d,small,calm);
    crossing(g,a,t,d,small,calm);
    touches(g,a,d,v,calm,small);
  }finally{g.restore();}
}});
M.solo.anyongbok={floor:1,delay:.05,span:1.03,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y,z=Math.hypot(dx,dy);
    if(!z)return;
    place(g,x,y,Math.atan2(dy,dx),1);
    var skim=(p.h*p.count)%1;
    for(var i=-1;i<=1;i+=2){
      var b=15+3*sin(pi*skim);
      stroke(g,z*skim-9,b*i,z*skim+6,i*(b-1),3*i,2.6,p.aw?gold:ice,snow);
    }
    g.restore();
  },

  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y;
    var r=sin(pi*t),side=dx<0?-1:1;
    place(g,x+.59*dx,y+.59*dy-15,0,1);g.scale(side,1);
    for(var i=0;i<3;i++){
      var u=ramp((t-i*.075)/.83),h=sin(u*pi),b=5*sin(7*pi*u+i);
      place(g,(i-1)*(8+22*h)-52*u,-(23+7*i)*h+4*i,-.23*cos(pi*u),(.75+.2*i)*(.5+.57*r));
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,1,11*s,b,s*(-7+b*.44),4,deep,ink);
        stroke(g,0,0,11*s,b-1,s*(-7+b*.44),3,cream,snow);
      }
      poly(g,snow,[-4,0,0,-2,4,2,0,1]);
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp;
var ink='#241d31',wood='#863d24',red='#dc3820',amber='#ff871d',gold='#ffd55a',ivory='#fffbda';
var sail='#ffdf94',shade='#c46b35',jade='#42ecd6',deep='#0a4c63',blue='#29899e';
function clamp(x,lo,hi){return Math.max(lo,Math.min(hi,x));}

function route(a,v){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,dx=a.x-a.ox,dy=a.y-a.oy;
  var pad=v.inset||{},top=a.y-cam.y-(pad.top||0)/v.k,below=cam.y+h-(pad.bottom||0)/v.k-a.y;
  a.dir=Math.atan2(dy,dx);a.s=dx<0?-1:1;
  a.high=top>57||top>below?-1:1;
  var room=a.high<0?top:below;

  a.k=clamp(Math.min(room/69,w/(a.big?167:145)),.5,1);
  var margin=Math.min(w*.44,(a.big?73:60)*a.k);
  a.left=cam.x+margin;a.right=cam.x+w-margin;
  a.sky=a.y+a.high*clamp(room-30*a.k,27,61);
}
function craft(a,t,i,still){
  var f=clamp(t/a.end,0,1),q=still?.45:f*(1.19-.19*f),l=still?0:out((t-a.end)/.39);
  var x=a.ox+(a.x-a.ox)*q+a.s*a.k*(q-.5)*18;
  var y=a.sky,span=54;
  if(!still){
    var lift=1-out(t/.31);
    x+=a.s*a.k*(l*12+9*lift);
    y+=(a.oy-a.sky)*lift+a.k*(4*sin(9*t+i)-a.high*(4*sin(pi*f)+9*l));
    span+=5*sin(pi*f)-30*lift;
  }
  x=clamp(x,a.left,a.right);
  return [x+a.s*i*span*a.k,y+(i?12*a.k:0)];
}

function schedule(a,S) {
  var t=S.tempo,plan=[],n=0;
  for(var i=0;i<S.beats.length;i++)for(var j=0;j<t.pieces[i];j++,n++){
    if(!a.big&&j)continue;
    var hit=D.ultPart({tempo:t,bi:i,at:S.beats,sub:j}).at;
    var id=a.big?[0,-1,1][j]:0,from=Math.max(0,hit-.22),w=craft(a,from,id,false);
    var d=2*pi*i/S.beats.length+a.dir;
    plan.push({n:n,from:from,hit:hit,ox:w[0],oy:w[1]+4,x:a.x+12*cos(d)+id*8,y:a.y+8*sin(d)+4});
  }
  return plan;
}
D.wingMill={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],b=c.S.beats;
    var a=c.wingMill={ox:f[0]*16+8,oy:f[1]*16+8,x:c.cx*16+8,y:c.cy*16+8,big:big,
      at:c.V.gclk,mark:c.V.gclk,end:b[b.length-1],hits:[],fire:[],shields:[],cut:false,fin:false};
    route(a,c.V);a.plan=schedule(a,c.S);
    c.readBeat=D.wingMill.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid){p.wingMill=a;a.scene=true;}});
    c.dim(big?.28:.18).castPose(sail).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('dav_plan',{x:c.cx,y:c.cy,a:a,dur:a.end+.71});
    c.fx('dav_fly',{x:c.cx,y:c.cy,a:a,dur:a.end+.64});
    c.fx('dav_boom',{x:c.cx,y:c.cy,a:a,dur:a.end+1.06});
  },
  tap:function(c,last){
    var a=c.wingMill;
    a.mark=c.V.gclk;a.fin=last;
    if(last){
      c.boom('boom').light(c.cx,c.cy,32,amber,.56,.32);
      if(c.ids&&c.ids.length)c.shake(a.big?.26:.17).stop(.047);
    }else if((a.hits.length+1)%(a.big?3:2)===0)c.sfx('boom');
  },
  read:function(c,events,i){
    var a=c.wingMill,e,w,ids=events[i].ids||[],m={at:a.mark,marks:[]};
    a.hits.push(m);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        m.marks.push([w.x*16+8,w.y*16+10]);
      if(!a.fin)continue;

      if(e.t==='status'&&e.s==='burn'&&ids.indexOf(e.id)>=0&&w.u.st.burn)a.fire.push({id:e.id,b:w.u.st.burn});
      if(e.t==='buff'&&e.s==='shd'&&e.p>0&&w.u.side===c.u.side&&w.u.buffs.shd)
        a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:function(c){
    var a=c.wingMill;a.cut=true;
    M.cancelPose(c,a);
  }
};

var stamp=P.stamps();
function gear(g,x,y,r,turn,small){
  place(g,x,y,turn,r/8);
  stamp(g,small?'hub':'gear',-12,-12,24,24,cog,small);
  g.restore();
}
function cog(g,small){
  if(!small)for(var i=0;i<8;i++){
    g.rotate(pi/4);g.fillStyle=wood;g.fillRect(-2.5,-10.2,5,4);
    g.fillStyle=gold;g.fillRect(-1.8,-9.5,3.6,3.5);
  }
  oval(g,0,0,7.4,7.4,ink);oval(g,0,0,6.3,6.3,gold);oval(g,0,0,4,4,wood);
  oval(g,0,0,2,2,ivory);
}

function wing(g,k,near,small){
  var h=7+9*k,b=6+15*k;
  poly(g,ink,[0,0,21,-h,44,-b,59,4-b,50,12-b,42,23-b,34,17-b,25,18-h,15,12-h,4,6]);
  poly(g,near?ivory:sail,[2,0,21,2-h,44,2-b,56,5-b,49,11-b,42,20-b,34,15-b,25,16-h,15,10-h,4,4]);
  g.fillStyle=near?sail:shade;g.beginPath();
  g.moveTo(21,1-h);g.lineTo(15,10-h);g.lineTo(25,16-h);
  g.moveTo(21,1-h);g.lineTo(34,15-b);g.lineTo(44,1-b);
  g.moveTo(44,1-b);g.lineTo(42,20-b);g.lineTo(49,11-b);g.fill();
  g.beginPath();g.moveTo(1,0);g.lineTo(21,1-h);g.lineTo(44,1-b);g.lineTo(56,5-b);
  g.moveTo(15,11-h);g.lineTo(21,1-h);g.lineTo(25,17-h);g.moveTo(21,1-h);g.lineTo(34,16-b);
  g.lineTo(44,1-b);g.lineTo(42,21-b);g.moveTo(44,1-b);g.lineTo(49,11-b);
  g.strokeStyle=wood;g.lineWidth=1.3;g.stroke();
  if(!small){
    stroke(g,1,1,44,2-b,-3,2.3,amber,gold);
    oval(g,21,1-h,2,2,wood);oval(g,21,1-h,1,1,gold);
  }
}
function falcon(g,t,still,small,open){
  var k=still?.69:.5+.5*sin(12*t),spin=still?0:t*7;
  for(var i=-1;i<=1;i+=2){
    place(g,0,-2,0,1);g.scale(i*open*(i>0?.92:1.05),1);
    wing(g,k,i<0,small);g.restore();
  }
  stroke(g,-15,-1,-28,3+2*sin(spin),3,5,red,gold);
  poly(g,ink,[-21,-10,-15,-9,-10,-2,7,-4,19,-1,11,5,1,7,-12,3,-21,7,-18,0]);
  poly(g,red,[-20,-9,-16,-8,-10,-1,-13,2,-19,5,-16,0]);
  poly(g,gold,[-14,0,7,-3,16,-1,10,3,1,5,-8,2]);
  poly(g,wood,[-9,0,11,-1,7,3,-4,2]);oval(g,10,-1,1,1,ivory);
  gear(g,1,1,5.5,spin,small);
  B.line(g,15,-1,20,-1,1.8,ink,1);
  var e=cos(4*spin);
  stroke(g,19+e*3,-9,19-e*3,7,3*e,3,wood,ivory);
  oval(g,19,-1,1.7,1.7,red);
}
function screw(g,t,still,small){
  var turn=still?0:t*13,frame=Math.round(turn*16/pi)&31;
  stamp(g,'fan'+frame,-17,-22,34,30,fan,frame*pi/16);
  gear(g,0,1,4.5,-turn,small);
}
function fan(g,turn){
  B.line(g,0,-19,0,6,2,ink,1);
  for(var i=0;i<3;i++){
    var y=-15+i*4,r=6+4*i,d=sin(turn+i*1.4)*r;
    oval(g,0,y,r+1,4,wood);oval(g,0,y-1,r,3.4,i===2?sail:ivory);
    stroke(g,d*.6,y-4,d,y+2,2,3,red,gold);
  }
  poly(g,ink,[-10,-2,10,-2,5,6,-5,6]);poly(g,deep,[-8,-1,8,-1,4,4,-4,4]);
}
function payload(g,p,t,small){
  var u=clamp((t-p.from)/(p.hit-p.from),0,1),x=p.ox+(p.x-p.ox)*u,y=p.oy+(p.y-p.oy)*u*u;
  if(!small)stroke(g,x-(p.x-p.ox)*.16,y-(p.y-p.oy)*.25,x,y,-1,1.8,amber,ivory);
  place(g,x,y,u*4,1.15);
  stamp(g,'bomb',-10,-10,20,20,bomb);g.restore();
}
function bomb(g){
  oval(g,0,0,4.5,4.5,ink);oval(g,0,0,3.5,3.5,blue);oval(g,-1,-1,1.6,1.3,ivory);
  B.line(g,-3,-3,-5,-5,1.6,wood,1);
  poly(g,gold,[-8,-5,-5.5,-6,-5,-9,-4,-6,-2,-5,-5,-3]);
}
D.skfx.kind('dav_fly',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.09)/.39);
    for(var i=a.big?-1:0;i<=(a.big?1:0);i++){
      var z=craft(a,t,i,still),open=still?1:(.28+.72*out(t/.31))*(1-.72*ramp(d/.4));
      var k=a.k*(i?.89:a.big?1:.95)*(still?1:.63+.37*out(t/.23));
      place(g,z[0],z[1],still?0:a.s*(.11*sin(6*t)+.12*(1-out(t/.21))-.26*out(d/.41)),k);
      g.scale(a.s,1);
      if(i)screw(g,t+i,still,small);else falcon(g,t,still,small,open);
      g.restore();
    }
    if(!still)for(i=0;i<a.plan.length;i++){
      var m=a.plan[i];
      if(m.n>=a.hits.length&&t>=m.from&&t<m.hit)payload(g,m,t,small);
    }
  }finally{g.restore();}
}});

function cloud(g,r,h,k,col){
  g.fillStyle=col;g.beginPath();
  for(var i=0;i<9;i++){
    var e=2*pi*i/9+k,x=r*.69*cos(e),y=r*h*sin(e),b=r*(i%2?.33:.44);
    g.moveTo(x+b,y);g.arc(x,y,b,0,2*pi);
  }
  g.fill();
}
function blast(g,a,m,n,t,still,small){
  var last=a.fin,life=last?.6:.24,f=t/life,u=still?.74:out(f*1.95);
  var scale=last?(a.big?44:37):a.big?20:n%2?17:21;
  var r=scale*(last?.4+.6*u:.68+.32*u),heat=still?1:1-ramp((f-.34)/.61),turn=last?0:n;
  place(g,last?a.x:m.x,last?a.y+4:m.y,0,1);
  g.globalAlpha*=1-ramp((f-.48)/.52);
  oval(g,0,0,r*.72,r*.6,'#502933');
  cloud(g,r,.5,turn,'#502933');
  cloud(g,r*.92,.47,turn+.19,'#9a4023');
  if(heat>0){
    var b=r*heat;
    g.save();g.translate(0,still?0:-u*r*.15);
    cloud(g,b*.82,.48,turn+.28,red);
    cloud(g,b*.68,.51,turn,amber);
    oval(g,0,1,b*.62,b*.48,gold);oval(g,0,1,b*.42,b*.36,ivory);
    g.restore();
  }
  if(last&&a.big&&heat){

    for(var side=-1;side<=1;side+=2){
      stroke(g,side*r*.33,3,side*r*1.55,-r*.46,-2,heat*12,red,gold);
      stroke(g,side*r*.51,0,side*r*1.41,-r*.42,-1,heat*5,gold,ivory);
    }
  }
  if(!small&&!still){
    var fly=out(f*.95);
    for(var i=0;i<(last?6:3);i++){
      var e=turn+2*pi*i/(last?6:3),x=scale*(.55+.94*fly)*cos(e);
      var y=scale*((.4+.7*fly)*sin(e)-.45*sin(f*pi));
      stroke(g,x*.62,y*.62,x,y,1,3.5*heat,red,gold);
      gear(g,x,y,last?5:3.6,(i%2?-7:7)*f,false);
    }
  }
  g.restore();
}

D.skfx.kind('dav_plan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,n=a.hits.length,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    place(g,a.x,a.y+4,0,still?1:.68+.32*out(t/.2));
    g.globalAlpha*=1-ramp(d/.26);
    g.scale(1,.71);
    stamp(g,small?'target':'plan',-42,-42,84,84,plan,small);
    g.restore();
    if(!n)return;
    var h=a.hits[n-1],age=v.gclk-h.at,m=a.plan[a.big?n-1:Math.floor((n-1)/2)];
    if(m&&(!still||a.fin)&&h.marks.length&&age<(a.fin?.6:.24))blast(g,a,m,n,age,still,small);
  }finally{g.restore();}
}});
function plan(g,small){
  B.ring(g,0,0,35,1.1,ivory,.75);B.ring(g,0,0,32,1.3,wood,.72);
  for(var i=0;i<4;i++){
    g.rotate(pi*.5);
    B.line(g,0,27,0,40,1.3,gold,1);
    poly(g,ivory,[0,25,-2,30,2,30]);
  }
  if(!small){
    g.strokeStyle=sail;g.lineWidth=.85;g.strokeRect(-23,-23,46,46);
    for(i=0;i<12;i++){g.rotate(pi/6);B.line(g,0,32,0,35,1.6,ivory,1);}
  }
}
function shield(g,m,v,k,spread){
  var w=v.vu[m.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==m.b||m.b.p<=0||m.b.t<=0)return;
  place(g,w.x*16+8,w.y*16+15,0,k);
  var fold=Math.round(spread*18);
  stamp(g,'shield'+fold,-21,-16,42,32,plates,fold/18);g.restore();
}
function plates(g,spread){
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,i*(.45*spread),1);g.scale(i,1);
    poly(g,deep,[0,1,6,-3,9+9*spread,-10,8+5*spread,-1,8,2,2,4]);
    poly(g,jade,[2,0,6,-1,8+8*spread,-8,7+5*spread,-2,7,1,3,3]);
    if(spread){
      poly(g,sail,[5,-1,8+8*spread,-8,7+6*spread,-3,8,0]);
      B.line(g,7,-1,8+6*spread,-5,1,wood,1);
    }
    g.restore();
  }
  poly(g,ink,[-6,-5,0,-7,6,-5,5,2,0,7,-5,2]);
  poly(g,gold,[-5,-4,0,-6,5,-4,4,2,0,5,-4,2]);
  poly(g,deep,[-3,-3,0,-4,3,-3,3,1,0,4,-3,1]);
  poly(g,jade,[0,-4,3,-3,3,1,0,4]);oval(g,0,-1,1.6,1.6,ivory);
}
function flash(g){
  poly(g,amber,[-7,0,-2,-2,0,-7,2,-2,7,0,2,2,0,7,-2,2]);
  poly(g,ivory,[-4,0,0,-4,4,0,0,4]);
}
D.skfx.kind('dav_boom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.hits.length;if(a.cut||!n||v.sim.result)return;
  var d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),i,j;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.hits[i],t=v.gclk-m.at;
      if(t>.18)continue;
      var k=still?.72:1-.83*ramp(t/.18);
      for(j=0;j<m.marks.length;j++){
        var z=m.marks[j];
        place(g,z[0],z[1],still?0:i*.72,k);
        stamp(g,'flash',-8,-8,16,16,flash);g.restore();
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.48)/.46);
    for(i=0;i<a.fire.length;i++){
      var b=a.fire[i],w=v.vu[b.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.burn!==b.b||b.b.t<=0)continue;
      place(g,w.x*16+13,w.y*16+15,0,.76);
      poly(g,red,[0,0,-5,-3,-3,-9,0,-6,3,-13,6,-4,4,-1]);
      poly(g,gold,[0,0,-3,-4,1,-3,3,-8,4,-3]);g.restore();
    }
    if(!a.big||!a.scene||small)for(i=0;i<a.shields.length;i++)
      shield(g,a.shields[i],v,small?.72:.88,still?.28:1-ramp(d/.65));
  }finally{g.restore();}
}});
M.solo.davinci={floor:0,delay:0,span:1.07,
  scene:function(g,p){
    if(p.landed||!p.wingMill)return;
    var a=p.wingMill;
    stroke(g,a.ox-7,a.oy+8,a.ox+7,a.oy+8,4,2,wood,gold);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var a=p.wingMill;if(!a||a.cut||!a.fin||M.compact(v))return;
    var f=out(t/.21)*(1-ramp((t-.31)/.48));
    for(var i=0;i<a.shields.length;i++)shield(g,a.shields[i],v,.86+.16*f,f);
  }
};
D.stellar.designs.w_davinci_x.draw=function(g,p,f,x,y){
  for(var i=0;i<3;i++){
    var z=pi*i*2/3+2*f;
    gear(g,x+35*cos(z),y+24*sin(z),3,-9*f,true);
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#181934',navy='#20345e',brass='#a95c27',gold='#ffbe36',ivory='#fff4c5';
var red='#e82939',ruby='#871b42',jade='#38cf9d',blue='#4dcdff',ice='#cefffc';
function star(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,ivory,[-1,0,-.2,-.16,0,-1.38,.2,-.16,1,0,.2,.16,0,1.38,-.2,.16]);g.restore();
}
function arc(g,x,y,w,h,tilt,to,c,l){
  g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.ellipse(x,y,w,h,tilt,0,to);g.stroke();
}
function leaf(g,x,y,r,s){
  place(g,x,y,r,s);poly(g,ink,[0,0,4,-5,12,-6,10,0,4,2]);poly(g,jade,[1,0,5,-4,11,-5,8,0,4,1]);
  stroke(g,1,0,8,-3,0,1,navy,gold);g.restore();
}

var stamp=P.stamps(true);
function skin(g,half){
  g.beginPath();g.moveTo(0,-7);
  g.bezierCurveTo(12,-15,17,1,8,9);g.quadraticCurveTo(5,12,0,9);
  if(!half){
    g.quadraticCurveTo(-5,12,-8,9);g.bezierCurveTo(-17,1,-12,-15,0,-7);
  }
  g.closePath();g.fillStyle=ruby;g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke();
  g.beginPath();g.moveTo(0,-6);
  g.bezierCurveTo(10,-14,16,1,6,6);g.quadraticCurveTo(3,7,0,6);
  if(!half){
    g.quadraticCurveTo(-3,7,-6,6);g.bezierCurveTo(-16,1,-10,-14,0,-6);
  }
  g.fillStyle=red;g.fill();
  if(half){
    oval(g,1,1,4.7,8.6,ivory);oval(g,1,1,1.3,2.4,ink);
  }else{
    stroke(g,0,-5,-2,-15,2,3.3,ink,brass);leaf(g,0,-10,-.12,1);
    oval(g,-7,-4,2,2.7,ivory);oval(g,-9,.1,.85,.85,ivory);
  }
  stroke(g,10,1,4,8,-3,2.8,'#ff7b31',gold);
}
function fruit(g,x,y,r,s,half){
  place(g,x,y,r,s);
  if(half)g.scale(half,1);
  stamp(g,half?'half':'whole',-14,-19,28,32,skin,half);
  g.restore();
}

function read(c,events,i){
  var a=c.gravity;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(!a.hit&&e.t==='knock'&&e.pull&&(w.x!==e.x||w.y!==e.y))
      a.paths.push([w.x*16+8,w.y*16+12,e.x*16+8,e.y*16+12]);
    if(a.hit&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.spent.push(e.id);
  }
}
D.applefall={
  start:function(c,big){
    var b=c.S.beats;
    c.gravity={big:big,mark:c.V.gclk,span:b[b.length-1]-b[0],sign:c.dx<0?-1:1,
      paths:[],spent:[],cast:c.v&&c.v.cast,cut:false,hit:false};
    c.readBeat=read;
  },
  land:function(c,last){
    var a=c.gravity;a.mark=c.V.gclk;a.hit=last;
    if(!last){
      var spec={x:c.cx,y:c.cy,a:a,dur:a.span+.84};
      c.fx('nw_pull',spec);
      c.fx('nw_apple',{x:c.cx,y:c.cy,a:a,dur:a.span+.78});
      c.sfx('fallWhistle');
    }else c.boom('meteorHit').shake(a.big?.31:.19).stop(a.big?.065:.04).light(c.cx,c.cy,32,gold,.54,.27);
  }
};
D.skfx.kind('nw_pull',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var d=v.gclk-a.mark,still=v.calmN,simple=M.compact(v),i;
  g.save();
  try{
    if(!a.hit){
      var t=still?1:out(d/.38);
      for(i=0;i<a.paths.length;i++){
        var u=a.paths[i];
        var dx=u[0]+(u[2]-u[0])*t,dy=u[1]+(u[3]-u[1])*t;
        stroke(g,u[0],u[1],dx,dy,0,3.5*(1-t*.83),a.big?navy:brass,a.big?ice:ivory);
        star(g,dx,dy,3.4-2*t);
      }
      var w=still?12:5+(a.big?19:14)*ramp(d/a.span);
      oval(g,x,y+4,w,4,ink);arc(g,x,y+4,w,4,0,2*pi,gold,1);
      return;
    }
    var k=still?1:out(d/.46);
    g.globalAlpha*=1-ramp((d-.36)/.38);
    for(i=0;i<(simple?4:8);i++){
      var h=i*(simple?.5:.25)*pi,dist=(i%2?26:42)*k;
      stroke(g,x,y+4,x+cos(h)*dist,y+4+sin(h)*dist*.54,3*sin(3*h),3.6,ink,a.big?blue:gold);
    }
    for(i=0;i<a.spent.length;i++){
      var who=v.vu[a.spent[i]];if(!who||who.u.veil||who.gone)continue;
      var px=who.x*16+8,py=who.y*16+13+k*3;
      poly(g,navy,[px-4,py-2,px,py,px+4,py-2,px,py+4]);poly(g,ice,[px-3,py,px,py+1,px+3,py,px,py+3]);
    }
  }finally{g.restore();}
}});

function tree(g,q,h,side,simple){
  var load=4*(ramp(q/.27)-ramp((q-.27)/.12));
  place(g,0,-h-18,0,1);g.scale(side,1);g.globalAlpha*=1-ramp((q-.4)/.38);
  stroke(g,-63,1,0,load,-7+load,8,ink,brass);
  stroke(g,-46,-2,-38,7,2,3,ink,brass);leaf(g,-38,6,1.62,1);
  if(!simple){
    stroke(g,-40,-2,-24,-9,1,3,ink,brass);leaf(g,-25,-8,.89,.94);
    leaf(g,-26,-1,1.7-load*.12,1.1);
  }
  g.restore();
}

function orbit(g,x,y,q,simple){
  var t=2*pi*q,tilt=-.26;
  place(g,x,y,tilt,1);
  arc(g,0,0,33,12,0,2*pi,ink,3);arc(g,0,0,33,12,0,2*pi,ivory,1);
  if(!simple){
    arc(g,0,0,26,9,.86,2*pi,gold,1.5);
    for(var i=0;i<12;i++)oval(g,33*cos(i*pi/6),12*sin(i*pi/6),1,1,gold);
    var phi=1.5-t*1.4;
    place(g,0,0,.86,1);oval(g,26*cos(phi),9*sin(phi),3.5,3.5,ink);oval(g,26*cos(phi),9*sin(phi),2.5,2.5,blue);g.restore();
  }
  oval(g,0,0,7,7,ink);oval(g,0,0,6,6,gold);star(g,0,0,5);
  var ax=33*sin(t),ay=-12*cos(t);
  stroke(g,0,0,ax,ay,0,3,brass,ivory);g.restore();
}

function drop(g,q,a,side,h,small,size){
  var launch=a.big?.51:.27,b=Math.max(0,(q-launch)/(1-launch));
  var z=a.big?.91+(size-.91)*ramp((q-.4)/.53):1.29+(size-1.29)*b;
  var x=0,y=-h+(h+5-11*size)*b*b,r=side*(.23*sin(5*q)+.22*b);
  if(a.big){
    var t=ramp(q/launch),f=.25-.81*(1-t),angle=2*pi*f;
    var u=33*(sin(angle)-1),w=-12*cos(angle);
    x=side*(u*cos(.26)+w*sin(.26));
    y+=w*cos(.26)-u*sin(.26);
    g.save();g.globalAlpha*=1-ramp(b/.64);
    g.scale(side,1);orbit(g,-33*cos(.26),-h+33*sin(.26),f,small);g.restore();
  }else{
    tree(g,q,h,side,small);
    y-=4*(1-ramp(q/launch));
  }
  if(!small&&b>.35)for(var j=-1;j<=1;j+=2)
    stroke(g,j*z*9,y-z*6,j*z*9,y-z*6-28*b*b,0,2*b,brass,a.big?ice:ivory);

  g.globalAlpha*=1-.36*ramp((b-.55)/.45);
  fruit(g,x,y,r,z,0);
}

function bounce(g,d,big,still,small,z){
  var split=big?.23:.19,t=still?1:Math.min(1,Math.max(0,(d-.055)/(2*(split-.055))));
  var rise=4*t*(1-t)*(big?23:18);
  if(d<split&&!still){
    var press=1-ramp((d-.055)/.067);
    g.globalAlpha*=.83-.19*press;
    place(g,0,5-rise,0,1);
    g.scale(1+press*.38,1-press*.42);
    fruit(g,0,-11*z,0,z,0);g.restore();
    return;
  }
  var b=still?1:Math.min(1,(d-split)/.4),spin=b*(2-b),spread=spin*(big?43:35);
  g.globalAlpha*=(.83+.17*spin)*(1-ramp((d-.47)/.23));
  for(var j=-1;j<=1;j+=2){
    var x=j*(spread+1),y=5-rise-z*10+spin*14;
    fruit(g,x,y,j*spin*1.37,z*(1-.4*spin),j);
    if(!small)leaf(g,x*1.25,y-10-10*sin(pi*b),j*5*b,.88);
  }
}
D.skfx.kind('nw_apple',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var small=M.compact(v),still=v.calmN,d=v.gclk-a.mark,q=still?.23:Math.min(1,d/a.span);
  var top=y-v.cam.y,left=x-v.cam.x,right=v.W/v.k-left;
  var side=left<78?-1:right<78?1:a.sign;
  var h=Math.max(25,Math.min(102,top-(a.big?24:29))),z=a.big?1.92:1.48;
  place(g,x,y,0,1);
  try{
    if(!a.hit)drop(g,q,a,side,h,small,z);
    else bounce(g,d,a.big,still,small,z);
  }finally{g.restore();}
}});

M.solo.newton={floor:0,delay:.34,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.x,p.y+13,0,1);
    var s=5+4*sin(p.t*7);
    for(var i=-1;i<=1;i+=2)stroke(g,0,-8,i*s,6,0,3,ink,gold);
    oval(g,0,-8,2.6,2.6,brass);oval(g,0,-8,1.3,1.3,ivory);g.restore();
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var w=v.W/v.k,h=v.H/v.k,left=v.cam.x,top=v.cam.y;
    var ax=Math.max(left+32,Math.min(left+w-32,p.x)),ay=p.y-top>=49?p.y-32:p.y+33;
    var open=.1+.9*ramp(t/.23);
    place(g,ax,Math.min(ay,top+h-18),-.06,1);
    g.scale(open,1);
    for(var i=-1;i<=1;i+=2){
      g.save();g.scale(i,1);
      poly(g,ink,[0,-13,26,-16,29,15,0,17]);
      poly(g,brass,[0,-11,25,-14,27,13,0,15]);
      poly(g,ivory,[0,-10,24,-13,25,11,0,13]);
      poly(g,navy,[1,-9,23,-11,24,9,1,11]);
      star(g,16,-6,1.9);star(g,20,5,1.55);star(g,8,7,1.65);
      g.restore();
    }
    var a=2*pi*ramp((t-.12)/.64),qx=18*cos(a),qy=6*sin(a);
    arc(g,0,0,18,6,0,a,ice,1.4);
    oval(g,-6,0,3.3,3.3,gold);star(g,-6,0,2);
    if(a<2*pi){
      stroke(g,-6,0,0,-16,0,2.2,brass,gold);
      stroke(g,0,-16,qx,qy,0,2.2,brass,ivory);
      oval(g,0,-16,2.7,2.7,ink);oval(g,0,-16,1.7,1.7,gold);
    }
    fruit(g,qx,qy,0,.38,0);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#141e43',steel='#4067a4',silver='#acdcff',ice='#68f1ff',white='#f5ffff';
var red='#ef2744',wine='#811740',gold='#ffd45a';

function lane(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,x=a.x-cam.x,y=a.y-cam.y;
  var side=a.dy?(x>w/2?-1:1):(h-y<43&&y>h-y?-1:1);
  var room=a.dy?(side<0?x:w-x):(side<0?y:h-y);
  a.k=Math.max(.42,Math.min(1,(room-13)/43));a.edge=13+20*a.k;
  a.side=side;
}
function path(g,a){
  g.translate(a.x,a.y);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);else g.scale(a.dx||1,a.side);
}
D.dragonPath={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.dragonPath={x:f[0]*16+8,y:f[1]*16+8,id:c.u.id,
      dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),len:Math.max(16,c.tiles.length*16),
      big:big,at:c.V.gclk,mark:c.V.gclk,group:c.S.tempo.pieces[0],beats:b,
      taps:[],def:null,call:[],dash:null,cut:false,fin:false};
    lane(c.V,a);c.readBeat=D.dragonPath.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid)p.dragonPath=a;});
    var d=b[b.length-1];
    c.dim(big?.29:.18).castPose(white).sfx('charge');a.cast=c.v&&c.v.cast;
    c.fx('dragon_pike',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:d+.73});
    c.fx('dragon_guard',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:d+1.05});
  },
  tap:function(c,last){
    var a=c.dragonPath;a.fin=last;a.mark=c.V.gclk;
    if(last){
      c.boom('sword').light(c.cx,c.cy,30,ice,.52,.37);
      if(c.ids&&c.ids.length)c.shake(a.big?.32:.22).stop(.044);
    }else if((a.taps.length+1)%a.group===0)c.sfx('swoosh');
  },
  read:function(c,events,i){
    var a=c.dragonPath,e,w,ids=events[i].ids||[],tap={at:a.mark,hits:[]};
    a.taps.push(tap);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        tap.hits.push([w.x*16+8,w.y*16+10]);
      if(!a.fin||e.id!==a.id)continue;

      if(e.t==='buff'&&e.s==='def'&&e.p>0)a.def=w.u.buffs.def;
      if(e.t==='taunt'&&e.ids&&!e.g)a.call=e.ids.slice();
      if(e.t==='leap'&&e.dash)a.dash=(e.x*16+8-a.x)*a.dx+(e.y*16+8-a.y)*a.dy;
    }
  },
  cancel:function(c){
    var a=c.dragonPath;a.cut=true;
    M.cancelPose(c,a);
  }
};
function glint(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,white,[-1,0,-.23,-.2,0,-1.3,.18,-.2,1,0,.2,.19,0,1.3,-.22,.18]);g.restore();
}
function scale(g,small){
  poly(g,ink,[-5,-3,1,-6,6,-3,4,2,0,6,-4,2]);
  poly(g,steel,[-4,-2,1,-5,5,-2,3,2,0,5,-3,2]);
  poly(g,silver,[-4,-2,0,-4,4,-2,3,0,0,3,-3,0]);
  poly(g,white,[-4,-2,0,-5,3,-3,0,-2,-1,2]);
  if(!small)oval(g,1,-2,1,1,gold);
}

function tassel(g,t,k,small){
  for(var i=-1;i<=1;i++){
    var y=i*(7+k*5)+sin(t+i)*3;
    stroke(g,-25,0,-58+i*3,y,8*i-sin(t+1)*4,7,wine,red);
    if(!small)stroke(g,-25,i,-55+i*3,y,7*i-sin(t+1)*4,2,red,gold);
  }
}
function spear(g,big,sw,k,small,tip){
  var tail=-Math.min(104,Math.max(61,tip+46));
  poly(g,ink,[tail,0,tail+7,-3,-19,-3,-19,3,tail+7,3]);
  B.line(g,tail+4,0,-20,0,3.4,steel,1);B.line(g,tail+5,-1,-20,-1,1,white,1);
  for(var i=0;i<4;i++)B.line(g,tail+14+i*4,-2,tail+17+i*4,2,1.6,gold,1);
  tassel(g,sw,k,small);
  poly(g,ink,[-26,0,-31,-6,-16,-8,1,0,-16,8,-31,6]);
  poly(g,steel,[-29,-5,-16,-7,0,0,-16,7,-29,5,-24,0]);
  poly(g,white,[-28,-5,-16,-6,0,0,-23,1]);
  poly(g,silver,[-23,0,-1,0,-17,4,-26,4]);
  poly(g,ice,[-28,-4,-17,-5,-3,-1,-18,-2]);
  if(big)for(var s=-1;s<=1;s+=2){
    place(g,-28,0,0,1);g.scale(1,s);
    poly(g,ink,[0,2,-2,7,-14,13,-9,7,-15,8,-9,3]);
    poly(g,gold,[-2,4,-4,7,-11,11,-7,6,-13,7,-8,4]);
    B.line(g,-6,6,-10,7,1.4,white,1);g.restore();
  }
  B.line(g,-28,-5,-28,5,4,gold,1);
  oval(g,-26,0,4.2,4.2,ink);oval(g,-26,0,3.3,3.3,gold);oval(g,-26,0,2.3,2.3,red);
  if(!small)glint(g,-23,-2,3.7);
}

var horse=[-28,-22,-24,-27,-17,-29,-9,-27,7,-27,16,-30,23,-30,29,-42,34,-47,36,-51,38,-46,42,-44,48,-38,46,-35,41,-35,36,-38,33,-26,30,-18,24,-14,16,-13,9,-14,0,-12,-11,-14,-21,-13,-26,-16];
function rider(g,gp,small){
  var i,x,y,q,sw,kx,fx;
  if(!small){
    for(i=0;i<3;i++)stroke(g,-78+i*7,-20-i*10,-23,-21-i*9,1,2.4,silver,white);
    stroke(g,-72,-2,18,-1,5,4,steel,ice);
  }
  g.lineJoin='round';
  for(i=0;i<4;i++){
    x=(i<2?-18:14)+(i%2)*6;sw=sin(gp+i*pi*.5)*.7;
    kx=x+sw*11+(i<2?-4:4);fx=kx+sw*12+(i<2?-6:0);
    g.beginPath();g.moveTo(x,-16);g.lineTo(kx,-8);g.lineTo(fx,0);
    g.strokeStyle=ink;g.lineWidth=6;g.stroke();
    g.strokeStyle=i%2?white:silver;g.lineWidth=3.5;g.stroke();
    poly(g,ink,[fx-2,-3,fx+2,-2,fx+5,1,fx-2,1]);
  }
  for(i=0;i<5;i++)stroke(g,-24,-20,-40-i*2,-14+i*4+sin(gp+i)*2,3,5,silver,white);
  poly(g,'#f8f8f4',horse);g.strokeStyle=steel;g.lineWidth=1.8;g.stroke();
  poly(g,silver,[15,-27,28,-43,21,-41,35,-47,32,-41,28,-38,29,-33,26,-35,25,-28]);
  poly(g,steel,[21,-41,34,-47,29,-42,18,-33,22,-39]);
  poly(g,steel,[43,-39,48,-38,46,-35,41,-35]);
  poly(g,red,[36,-39,40,-36,26,-22,12,-25,26,-25]);
  if(!small){
    poly(g,silver,[-25,-19,-16,-17,-5,-19,3,-15,13,-17,24,-21,30,-24,26,-16,15,-14,9,-15,0,-13,-10,-15,-22,-14]);
    poly(g,wine,[-13,-28,13,-28,10,-20,-9,-20]);
    poly(g,gold,[-10,-24,11,-24,10,-22,-9,-22]);
  }
  oval(g,39,-41,1.6,1.6,ink);

  var cape=[],hem=[];
  for(i=0;i<=6;i++){
    x=-2-i*7;y=-44+i*2.6+sin(gp*.6+i)*2;q=3+.5*i;
    cape.push(x,y-q);hem.unshift(x,y+q);
  }
  poly(g,red,cape.concat(hem));g.strokeStyle=wine;g.lineWidth=1.5;g.stroke();
  poly(g,'#d8e0ea',[-6,-26,-6,-44,-2,-48,8,-48,10,-42,8,-26]);
  g.strokeStyle=ink;g.stroke();
  poly(g,steel,[-6,-42,0,-37,8,-40,6,-27,12,-23,9,-19,1,-24,-12,-24,-6,-31]);
  poly(g,ink,[1,-29,10,-26,8,-18,11,-16,6,-16,5,-22,-1,-23]);
  oval(g,3,-53,5.7,5.7,steel);g.stroke();
  poly(g,silver,[-5,-54,1,-59,6,-58,11,-53,2,-53,-2,-47]);
  poly(g,ink,[1,-53,10,-53,7,-49,1,-48]);
  if(!small)poly(g,white,[2,-52,8,-52,5,-51,2,-51]);
  poly(g,red,[1,-57,-8,-64,3,-59]);
  oval(g,9,-38,5.5,4.5,'#f0e0c8');g.strokeStyle='#a16a32';g.stroke();
  oval(g,11,-40,2.3,2.3,'#e8b890');
  poly(g,steel,[-4,-42,0,-42,3,-37,11,-36,11,-33,1,-33]);
  poly(g,white,[-6,-44,0,-46,3,-43,2,-41,-6,-41]);
  B.line(g,4,-35,52,-35,3,ink,1);B.line(g,5,-35,52,-35,1,gold,1);
  poly(g,white,[52,-38,64,-35,52,-32]);g.strokeStyle=steel;g.lineWidth=1;g.stroke();
  if(!small)glint(g,64,-35,4);
}
function ride(g,v,a,t,d){
  if(!a.big||a.taps.length<a.group||!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,b=a.beats[0],u=Math.max(0,t-b);
  if(d>=.33)return;
  var k=small?.61:.88,progress=still?.58:Math.min(1,u/(a.beats[2]-b+.23));
  var travel=-21+Math.max(25,a.len-5)*progress;
  var x=a.x+a.dx*travel,y=a.y+a.dy*travel,cam=v.cam||{x:0,y:0};
  if(a.dy){
    x+=a.side*Math.min(a.edge+32,(a.side<0?x-cam.x:cam.x+v.W/v.k-x)-k*42);y+=k*30;
  }else y-=4;
  y=Math.max(cam.y+64*k,Math.min(cam.y+v.H/v.k-3,y));
  place(g,x,y,0,k);g.scale(a.dx||-a.side,1);
  g.globalAlpha*=(still?1:ramp(u/.09))*(1-ramp((d-.16)/.17));
  rider(g,still?0:u*22,small);g.restore();
}

function wake(g,tip,y,q,k,small){
  var len=Math.min(126,tip+15),h=(13+9*q)*k;
  for(var s=-1;s<=1;s+=2){
    var tail=tip-len,edge=y+s*h;
    stroke(g,tail,edge,tip+4,y,s*10*k,12*k,steel,ice);
    stroke(g,tail+2,edge,tip+3,y,s*11*k,8*k,white,white);
    if(!small)stroke(g,tail+26,edge+s*4,tip-7,y+s*5,s*8*k,2*k,ice,white);
  }
  if(!small)glint(g,tip+1,y,4+4*q);
}

function thrust(g,v,a,t,d){
  var n=a.taps.length,still=v.calmN,small=M.compact(v);
  var j=Math.min(a.beats.length-1,Math.floor(n/a.group)),b=j?a.beats[j-1]:0;
  var q=still?(n?1:0):ramp((t-b)/(a.beats[j]-b)),f=still?0:sin(t*18);
  var r=j%2?-1:1,reach=a.len+3;
  var tip=!j?22+(reach-22)*out(q):reach-Math.min(68,a.len*.64)*sin(pi*q);
  if(a.fin)tip=reach;
  var y=a.edge+(a.fin?0:r*(1-q)*5*a.k),drop=a.fin&&a.dash&&!still?out(d/.18):0;
  if(a.fin&&a.dash)tip+=(a.dash-reach)*drop;
  g.save();
  g.globalAlpha*=1-ramp((d-.17)/.39);
  y-=drop*a.edge*.60;
  if(n){
    var full=!!a.dash&&a.fin?Math.min(a.len,a.dash):a.len;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,4+s*3,full+6,4,s*(6+f),5,steel,s>0?ice:white);
    }
  }
  wake(g,tip,y,q,a.k*(1-.65*drop),small);
  place(g,tip,y,still?0:r*(q-1)*.084,Math.min(small?1:1.32,.75+a.len/180));
  g.scale(1,a.k);
  spear(g,a.big,still?0:t*22,q,small,tip);g.restore();
  g.restore();
}

var rim=[[6,-12],[13,-10],[14,-3],[13,4],[10,10],[5,15]];
function plates(g,v,a,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN;
  if(!a.big||!n)return;
  var u=a.fin&&guarded(a,v.vu[a.id])?(still?1:out(d/.42)):0;
  for(var i=0;i<n;i++){
    var side=i%2?1:-1,j=Math.floor(i/2),p=rim[j];
    var x=(j+.5)*a.len/6,y=a.edge+side*14*a.k;
    var k=still?1:.36+.64*out((v.gclk-a.taps[i].at)/.11);
    if(u){
      var dx=p[0]*side*a.k,dy=p[1]*a.k;
      x+=((a.dash||0)+(a.dy?dy*a.dy:dx*a.dx)-x)*u;
      y+=(a.edge+(a.dy?dx:dy)*a.side-y)*u;
    }
    place(g,x,y,0,(.71+u*.2)*a.k*k);
    upright(g,a);g.rotate((1-u)*side*.48);scale(g,small);g.restore();
  }
}
function upright(g,a){
  if(a.dy)g.transform(0,a.side,a.dy,0,0,0);else g.scale(a.dx||1,a.side);
}
D.skfx.kind('dragon_pike',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    ride(g,v,a,t,d);
    path(g,a);
    g.globalAlpha*=1-ramp((d-.43)/.26);
    thrust(g,v,a,t,d);plates(g,v,a,d);
  }finally{g.restore();}
}});
function guarded(a,w){
  return a.def&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.buffs.def===a.def&&a.def.t>0;
}
function crest(g,v,a,d){
  var w=v.vu[a.id],still=v.calmN;
  if(!w||w.gone||w.u.dead||w.u.veil)return;
  var x=w.x*16+8,y=w.y*16+16;
  if(guarded(a,w)){
    place(g,x,y,0,.64);
    for(var side=-1;side<=1;side+=2){
      place(g,0,0,0,1);g.scale(side,1);
      poly(g,ink,[0,2,11,-5,8,3,0,8]);
      poly(g,ice,[0,3,9,-3,7,2,0,7]);g.restore();
    }
    scale(g,true);g.restore();
  }

  for(var i=0;i<a.call.length;i++){
    var e=v.vu[a.call[i]];
    if(!e||e.gone||e.u.veil||e.u.dead||e.u.hate!==a.id||e.u.hateT<=v.sim.t)continue;
    var ex=e.x*16+8,ey=e.y*16+16;
    place(g,ex,ey,Math.atan2(y-ey,x-ex),still?.74:.57+.24*out(d/.23));
    poly(g,ink,[7,0,-4,-5,-2,0,-4,5]);
    poly(g,red,[6,0,-3,-4,-1,0,-3,4]);
    poly(g,gold,[6,0,1,-2,2,0,1,2]);g.restore();
  }
}
D.skfx.kind('dragon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,still=v.calmN,small=M.compact(v),d=v.gclk-a.mark;
  g.save();
  try{
    for(var i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.taps[i],t=v.gclk-m.at;if(t>.14)continue;
      var q=still?0:out(t/.14),s=i%a.group-(a.group-1)*.5;
      var point=!small&&a.fin&&i===n-1;
      for(var j=0;j<m.hits.length;j++){
        var h=m.hits[j];
        place(g,h[0],h[1],Math.atan2(a.dy,a.dx)+s*.38,(point?1.13:.86)-q*.71);
        if(point){
          stroke(g,-13,-8,5,2,2,3,wine,gold);
          stroke(g,-9,9,5,0,-2,3,steel,ice);
        }
        poly(g,steel,[-10,-1,1,-2,10,0,1,3,-10,1]);
        poly(g,i%2?ice:white,[-9,0,0,-2,10,0,1,1]);
        if(!small)glint(g,1,0,point?7:4);g.restore();
      }
    }
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.58)/.36);
      crest(g,v,a,d);
    }
  }finally{g.restore();}
}});

function buckler(g,t){
  var u=out(t/.4);
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,0,1);g.scale(i,1);
    for(var j=0;j<3;j++){
      var x=u*(24-j*4),y=-16+j*6;
      if(x<9)continue;
      poly(g,ink,[7,-6+j*5,x,y,x-4,y+7,9,j*5]);
      poly(g,white,[8,-5+j*5,x-2,y+3,x-5,y+6,9,j*5-1]);
    }
    g.restore();
  }
  poly(g,ink,[0,-21,19,-13,16,6,0,23,-16,6,-19,-13]);
  poly(g,steel,[0,-18,16,-11,13,5,0,20,-13,5,-16,-11]);
  poly(g,silver,[0,-18,0,19,-13,5,-16,-11]);
  for(i=0;i<12;i++){
    var p=rim[Math.floor(i/2)];
    place(g,p[0]*(i%2?1:-1),p[1],0,.91);scale(g,false);g.restore();
  }
  poly(g,ink,[0,-15,10,-6,9,3,0,16,-9,3,-10,-6]);
  poly(g,gold,[0,-13,8,-5,7,3,0,14,-7,3,-8,-5]);
  for(i=-1;i<=1;i+=2){
    stroke(g,0,-6,i*18*u,11,11*i,6,wine,red);
    stroke(g,0,-6,i*18*u,11,10*i,1.7,red,gold);
  }
  oval(g,0,0,7,7,ink);oval(g,0,0,6,6,gold);oval(g,0,0,4,4,red);
  glint(g,2,-2,2.4+2*sin(pi*t));
}
M.solo.zhaoyun={floor:1,delay:.29,span:.91,
  scene:function(g,p){
    var a=p.dragonPath;if(!a||a.cut||p.landed)return;
    g.save();path(g,a);
    stroke(g,-3,6,14,6,3,3,steel,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.dragonPath;if(!a||a.cut||!a.fin||!guarded(a,v.vu[a.id]))return;
    g.save();path(g,a);
    place(g,a.dash||0,a.edge,0,a.k*(1+.05*sin(pi*t)));
    upright(g,a);buckler(g,t);g.restore();g.restore();
  }
};
D.stellar.designs.w_zhaoyun_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=-1;i<=1;i+=2)stroke(g,-16,10*i,18,8*i,i*7,2,silver,white);
  g.restore();
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#17172c',navy='#2d3863',wine='#730e30',red='#e71830',hot='#ff5e33';
var bronze='#9e441f',gold='#ffb62f',cream='#ffefac',white='#fffaf5',edge='#a3edff';

function read(c,evs,i){
  var a=c.tide,w=c.v,e;
  if(!a.fin||!w||!w.u._wDg||w.u.dead)return;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='wiMark'||e.id!==c.u.id||e.k!=='dodge'||e.ids.indexOf(c.u.id)<0)continue;
    var b=a.guard=w.u._wDg;

    if(b.n>0&&b.t>c.V.sim.t)w.redTide={guard:b,left:b.n};
    break;
  }
}
D.redTide={
  start:function(c,big){
    var a=c.tide={big:big,id:c.u.id,x:c.ux,y:c.uy,face:c.u.face<0?-1:1,at:c.V.gclk,
      mark:c.V.gclk,n:0,fin:false,cancel:false,hits:[],guard:null};
    c.readBeat=read;
    c.dim(big?.41:.23).castPose(hot).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('gwakjaeu_silk',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.19});
  },
  slash:function(c,last){
    var a=c.tide;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y});
    },12);
    if(!a.hits.length)return;
    c.boom(a.big&&last?'yoruCut':a.n===2?'soroCut':'slash');
    if(last)c.shake(a.big?.22:.14).stop(a.big?.047:.028);
  },
  cancel:function(c){
    var a=c.tide;a.cancel=true;
    M.cancelPose(c,a);
  },
  dodge:function(v,evs,i){
    var e=evs[i],w=v.vu[e.id],p=w.redTide,b=p.guard;
    if(w.u._wDg!==b||b.t<=v.sim.t||w.u.dead||b.n>=p.left)return;
    var used=p.left-b.n,q=v.vu[e.by],h=evs[i+1];
    p.left=b.n;

    if(used!==1||!q||q.u.side===w.u.side||q.u.veil)return;
    for(var j=i+1;j<evs.length;j++)if(evs[j].t==='miss'&&evs[j].id===e.id)return;
    var back=b.ctr&&h&&h.t==='hit'&&h.by===e.id&&h.id===e.by&&h.v>0&&!h.series&&
      Math.abs(q.u.x-w.u.x)+Math.abs(q.u.y-w.u.y)<=2;
    p.turn={at:v.gclk,x:w.x,y:w.y,dx:(q.x-w.x)*16,dy:(q.y-w.y)*16,back:!!back};
  }
};
function jewel(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-4,4,0,0,4,-4,0]);poly(g,gold,[0,-3.2,3.2,0,0,3.2,-3.2,0]);
  poly(g,white,[0,-3.1,0,2,-3.1,0]);poly(g,red,[0,-2,2,0,0,2,-2,0]);
  g.restore();
}

D.redTide.active=function(v,w){
  var p=w.redTide,b=p.guard;
  if(w.gone||w.u.dead||w.u._wDg!==b||v.sim.t>=b.t)return false;
  return b.n>0||!!(p.turn&&!v.calmN&&v.gclk-p.turn.at<.31);
};
D.redTide.draw=function(g,v,w){
  if(w.u.veil||!v.onScreen(w.x,w.y))return;
  var p=w.redTide,b=p.guard,t=p.turn,d=t?v.gclk-t.at:1;
  g.save();
  try{
    for(var i=0;i<b.n;i++)jewel(g,w.x*16+8+(i-(b.n-1)/2)*4.5,w.y*16+14,.69);
    if(!t||d>=.31||v.calmN)return;
    var h=out(d/.31),r=Math.hypot(t.dx,t.dy);
    place(g,t.x*16+8,t.y*16+8,Math.atan2(t.dy,t.dx),1);
    g.globalAlpha*=1-h*h;
    stroke(g,-5,1,-3,10+12*h,-9,6,red,cream);
    if(t.back){
      stroke(g,0,2,r,1,8,5,wine,hot);
      stroke(g,r-5,9,r+6,-7,3,4,gold,white);
    }
    g.restore();
  }finally{g.restore();}
};

function saber(g,small){
  poly(g,ink,[-2,-3,31,-4,47,-10,43,-4,33,0,9,3,-2,3]);
  poly(g,edge,[-1,-2,31,-3,45,-8,41,-4,29,0,-1,2]);
  poly(g,white,[-1,0,31,-1,45,-8,41,-4,30,0,-1,2]);
  poly(g,navy,[0,-2,32,-3,39,-5,31,-2,0,-.6]);
  poly(g,ink,[-22,-3,-1,-3,-1,3,-22,3]);
  g.fillStyle=wine;g.fillRect(-20,-2,19,4);
  if(!small)for(var j=-16;j<=-5;j+=4)poly(g,gold,[j,-2,j+2,0,j,2,j-2,0]);
  oval(g,-20,0,2.1,3.2,gold);oval(g,-20,0,1.1,1.8,red);
  oval(g,0,0,3.3,8.6,ink);oval(g,0,0,2.2,7,gold);oval(g,0,0,1,4,cream);
}
function sheath(g){
  poly(g,ink,[-1,-5,34,-6,49,-10,48,-2,30,3,-1,5]);
  poly(g,wine,[1,-4,32,-5,48,-9,46,-3,28,1,1,4]);
  poly(g,red,[1,-4,32,-5,48,-9,43,-6,29,-3,1,-1]);
  poly(g,gold,[40,-7,49,-10,48,-2,42,-.4]);
  g.fillStyle=gold;g.fillRect(0,-5,4,10);
  jewel(g,12,-.6,1.1);
}

function silk(g,x,y,dx,dy,b,w,phase,small){
  var count=small?7:14,px=x,py=y,ax=x,ay=y,bx=x,by=y;
  for(var i=1;i<=count;i++){
    var q=i/count,z=sin(pi*q),wave=sin(q*8+phase);
    var u=x+dx*q+6*z*wave,r=y+dy*q+b*z+4*q*wave;
    var h=w*(.32+.77*z)*(.86+.14*wave),nx=u-(r-py)*.17,ny=r+h;
    var lx=u+(r-py)*.17,ly=r-h;
    poly(g,wine,[ax,ay,bx,by,nx,ny,lx,ly]);
    poly(g,red,[ax,ay,lx,ly,u,r+2,px,py+2]);
    poly(g,hot,[ax,ay,lx,ly,lx,ly+h*.3,ax,ay+h*.3]);
    if(!small)poly(g,gold,[bx,by,nx,ny,nx,ny-1.35,bx,by-1.35]);
    px=u;py=r;ax=lx;ay=ly;bx=nx;by=ny;
  }
  poly(g,red,[ax,ay,ax+dx*.18,ay+4,px,py,bx+dx*.11,by+6,bx,by]);
}
function badge(g,x,y,t,k,small){
  place(g,x,y,t*.18,k);
  if(!small){
    stroke(g,-2,0,-6+t*3,10,-1,5,wine,red);
    stroke(g,1,0,2+t*3,11,3,5,red,gold);
  }
  jewel(g,0,0,1.47);g.restore();
}
function basic(g,a,t,d,calm,small){
  var u=calm?.86:a.n?out(d/.27):0,fold=calm?0:ramp((d-.46)/.56);
  var open=(1-fold)*(.38+.62*u),x=7+29*open,y=23+3*u;
  var angle=-.12-.19*open,wind=calm?0:sin(t*9);

  var lock=ramp((fold-.08)/.46),reach=61*open;
  var grip=x-reach*(1-lock+lock*cos(angle)),gy=y-4*open*(1-lock)-reach*lock*sin(angle);
  var tilt=calm?-.6:angle-.74*(1-u)+.37*u*(1-lock);
  if(open>.06){
    silk(g,x,y,35*open,-26*open,-8*open,8*open,wind,small);
    silk(g,grip,gy,-37*open,-42*open,10*open,11*open,t*11,small);
  }
  place(g,grip,gy,tilt,.92-.17*lock);
  saber(g,small);g.restore();
  place(g,x,y,angle,.75);
  sheath(g);g.restore();
  if(a.n&&!calm&&a.hits.length&&d<.38){
    g.save();g.globalAlpha*=1-ramp(d/.38);
    stroke(g,-51,22,62,-20,43,18,red,gold);
    stroke(g,-45,25,59,-17,40,8,edge,white);
    g.restore();
  }
}
function split(g,a,t,d,calm,small){
  var n=a.n,fold=calm||!a.fin?0:ramp((d-.34)/.65),spread=calm?1:out(t/.21);
  var final=a.fin?(calm?1:out(d/.28)):0;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var i=s<0?1:2,cut=n===i,pass=n>=i;
    var u=calm?1:cut?out(d/.18):pass?1:0;
    var arm=(.56+.44*spread)*(1-.82*fold),wind=calm?0:sin(t*11+s);
    var x=(57-14*u+4*final)*arm,y=-11+25*arm+4*wind;
    silk(g,7,16,51*arm,(8-32*final)*arm,8+wind*2,10*arm,t*8+s,small);
    silk(g,4,22,59*arm,(-7-40*final)*arm,-12,9*arm,t*7-s,small);
    if(!small)stroke(g,0,21,75*arm,15-44*final,18,3,hot,cream);
    place(g,x,y,-1.36-.65*u+.43*final,.87*(1-fold));
    saber(g,small);g.restore();
    if(!calm&&a.hits.length&&cut){
      g.save();g.globalAlpha*=1-ramp(d/.205);
      stroke(g,56,32,-49,-18,13,19,wine,red);
      stroke(g,56,29,-49,-18,16,8,cream,white);
      g.restore();
    }
    g.restore();
  }
  if(n===2||a.fin){
    var show=calm?1:a.fin?(1-final):out(d/.15);
    if(show>0){
      place(g,0,-32-28*(1-show),pi*.5,.96*show);
      saber(g,small);g.restore();
    }
  }
  if(a.fin&&!calm&&d<.33&&a.hits.length){
    g.save();g.globalAlpha*=1-ramp(d/.33);
    for(s=-1;s<=1;s+=2){
      stroke(g,0,-49,s*59,25,-31*s,18,wine,red);
      stroke(g,1,-42,s*54,25,-28*s,6,cream,white);
    }
    g.restore();
  }
}

function seals(g,a,v,t,d,small,calm){
  var b=a.guard,w=v.vu[a.id];
  if(!b||!w||w.u._wDg!==b||b.t<=v.sim.t||!b.n)return;
  var open=calm?1:out(d/.24),fold=calm?0:ramp((d-.68)/.4);
  var h=(a.big?4:3),k=open*(1-fold);
  for(var j=0;j<b.n;j++){
    var x=(j-(h-1)*.5)*24*k,y=8+(20-3*Math.abs(j-(h-1)*.5))*k,wind=calm?0:sin(t*12+j);
    badge(g,x,y,wind,k,small);
  }
}
D.skfx.kind('gwakjaeu_silk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];
  if(a.cancel||!w||w.gone||w.u.veil)return;
  var calm=v.calmN,small=M.compact(v);
  var t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.79)/.21);
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.face,1);
    if(a.big)split(g,a,t,d,calm,small);
    else basic(g,a,t,d,calm,small);
    seals(g,a,v,t,d,small,calm);
    g.restore();
    if(!a.n||d>.24)return;
    var q=calm?.55:out(d/.24),angle=a.big?(a.n===1?.69:a.n===2?-.69:1.52):-.44;
    g.globalAlpha*=1-q*q;
    for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i];
      place(g,h.x*16+8,h.y*16+9,angle*a.face,1);
      stroke(g,-11-q*6,0,11+q*6,0,1,6,red,cream);
      stroke(g,-10,-1,12,-1,1,2,edge,white);
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.gwakjaeu={floor:1,delay:.04,span:1.05,
  scene:function(g,p){
    if(p.landed)return;
    var held=p.aw?1-Math.abs(p.h*2-1):1-p.h;
    for(var s=-1;s<=1;s+=2){
      var x=p.x+s*55;
      stroke(g,x,p.y+23,x+s*8,p.y-10-22*held,-17*s,5,red,cream);
    }
  },

  draw:function(g,p,t){
    var h=sin(pi*t),k=ramp((t-.54)/.46),loop=out(t/.69);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y+17,0,1);g.scale(s,1);
      var x=0,y=2,r=(1-k*.8),count=22;
      for(var j=1;j<=count;j++){
        var q=j/count,theta=pi*q*2*loop;
        var u=(29-29*cos(theta)+9*sin(theta))*r;
        var w=(3-23*sin(theta)-14*(1-cos(theta)))*r;
        stroke(g,x,y,u,w,0,6*h,bronze,red);
        stroke(g,x,y-1,u,w-1,0,2.2*h,gold,cream);
        if(j%4===0)jewel(g,u,w,h*.78);
        x=u;y=w;
      }
      stroke(g,0,0,45*(1-k),12,11,10*h,wine,hot);
      g.restore();
    }
    jewel(g,p.x,p.y+16,1.42*h);
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#10203e',night='#103576',blue='#1256c7',sky='#5ccfff',foam='#f5fffd';
var pool='#04576b',jade='#008d99',mint='#62ffdf',wood='#7b3d24',oak='#cf8045';
var red='#df3934',gold='#ffbd2b',lemon='#fff6ae';

function shore(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,x=a.x-cam.x,y=a.y-cam.y;
  var side=a.dy?(x>w/2?-1:1):(h-y<32&&y>h-y?-1:1);
  var room=a.dy?(side<0?x:w-x):(side<0?y:h-y);
  a.k=Math.max(.46,Math.min(1,(room-12)/43));
  a.side=side;a.edge=12+23*a.k;
}
function axis(g,a){
  g.translate(a.x,a.y);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);else g.scale(a.dx||1,a.side);
}
D.floodgate={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.floodgate={x:f[0]*16+8,y:f[1]*16+8,dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      len:16*Math.max(1,c.tiles.length),big:big,river:c.u._wiK>1,at:c.V.gclk,mark:c.V.gclk,
      end:b[b.length-1],taps:[],wet:[],push:[],loss:[],cut:false,fin:false};
    shore(c.V,a);c.readBeat=D.floodgate.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid)p.floodgate=a;});
    c.dim(big?.33:.23).castPose(mint).sfx('water');a.cast=c.v&&c.v.cast;
    c.fx('gang_dam',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:a.end+.94});
    c.fx('gang_spray',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:a.end+.79});
  },
  tap:function(c,last){
    var a=c.floodgate;a.fin=last;a.mark=c.V.gclk;
    if(last){
      c.boom('quakeHit').light(c.cx,c.cy,40,sky,.6,.38).sfx('water');
      if(c.ids&&c.ids.length)c.shake(a.big?.25:.16).stop(.042);
    }else if(!a.big||a.taps.length===2)c.sfx('swoosh');
  },
  read:function(c,events,i){
    var a=c.floodgate,ids=events[i].ids||[],tap={at:a.mark,hits:[]};
    a.taps.push(tap);
    while(++i<events.length){
      var e=events[i],w=c.V.vu[e.id];
      if(M.beatBoundary(e.t))break;
      if(!w||w.u.veil||ids.indexOf(e.id)<0)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+10]);
      if(e.t==='status'&&e.s==='wet'&&w.u.st.wet)a.wet.push({id:e.id,b:w.u.st.wet});
      if(!a.fin)continue;

      if(e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
        a.push.push({id:e.id,x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
      if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
    }
  },
  cancel:function(c){
    c.floodgate.cut=true;M.cancelPose(c,c.floodgate);
  }
};
function star(g,x,y,r){
  place(g,x,y,0,r/10);
  poly(g,gold,[0,-12,3,-5,9,-8,6,-2,12,0,5,3,7,8,2,6,0,12,-3,5,-9,8,-6,2,-12,0,-5,-3,-7,-8,-2,-6]);
  poly(g,lemon,[0,-10,2,-2,10,0,2,2,0,10,-2,2,-10,0,-2,-2]);
  oval(g,0,0,3,3,foam);g.restore();
}

function log(g,k,small){
  poly(g,ink,[-11,-3,10,-3,12,0,10,3,-11,3,-13,0]);
  poly(g,wood,[-11,-2,10,-2,11,0,10,2,-11,2]);
  B.line(g,-10,-1,10,-1,1.4,oak,1);
  if(!small)oval(g,10,0,1.3,1.8,lemon);
  for(var s=-1;s<=1;s+=2)B.line(g,s*6,-2.5,s*7,2.5,1.8,k?gold:oak,1);
}
function dam(g,a,v,t,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN,i;
  var h=still?(n?1:.7):.38+.62*out(t/.46),swell=h*(a.river?1:.73);
  var free=a.fin?(still?1:out(d/.48)):0;
  poly(g,ink,[-18,-13,8,-13,8,17,-18,17]);
  poly(g,night,[-17,-11,6,-11,6,15,-17,15]);
  var top=14-26*swell;
  poly(g,blue,[-17,top,5,top,6,15,-17,15]);
  B.line(g,-17,top,5,top,2,foam,1);
  for(i=0;i<4;i++)B.line(g,-17,10-i*6,-14,10-i*6,1,i*.25<swell?mint:wood,1);
  for(i=0;i<6;i++){
    var lit=i<(a.big?n:n*3),y=i*5-11;
    var shift=lit?(i%2?1:-1)*2:0;
    var x=1+shift+free*(.28+.092*i)*a.len;
    place(g,x,y+free*5*sin(i*3),shift*.04+(still?0:free*(i%2?2:-2)*(1+i*.3)),1-free*.34);
    log(g,lit,small);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var px=12*s;
    B.line(g,px,17,px,-17,5,ink,1);B.line(g,px,16,px,-14,3,wood,1);
    for(i=0;i<3;i++)B.line(g,px-2,i*12-11,px+2,i*12-11,1.8,gold,1);
    if(!free)B.line(g,px,-11,-px,13,1.7,lemon,1);
  }
  if(a.big){
    poly(g,ink,[-17,-19,-8,-18,0,-23,8,-18,17,-19,13,-13,-13,-13]);
    poly(g,jade,[-14,-18,-7,-17,0,-21,7,-17,14,-18,11,-15,-11,-15]);
    stroke(g,-17,-19,17,-19,6,3,red,gold);
  }
  if(!free){
    oval(g,0,1,7,7,ink);oval(g,0,1,6,6,red);
    star(g,0,1,a.big?5.4:4.5);
  }
}

function breaker(g,x,y,s,k,small){
  place(g,x,y,0,k);g.scale(1,s);
  var c=s>0?blue:jade,l=s>0?sky:mint;
  g.beginPath();g.moveTo(-32,0);g.bezierCurveTo(-19,-3,-12,-24,5,-18);
  g.bezierCurveTo(18,-14,15,-3,9,-4);g.bezierCurveTo(12,-11,2,-13,3,-6);
  g.quadraticCurveTo(4,0,16,0);g.lineTo(-32,0);g.fillStyle=s>0?night:pool;g.fill();
  poly(g,c,[-28,-1,-14,-10,-8,-13,1,-12,-2,-6,4,-1]);
  stroke(g,-27,-1,4,-16,-4,7,l,foam);
  stroke(g,-14,-2,5,-13,-5,4,c,l);
  g.beginPath();g.moveTo(-10,-14);g.bezierCurveTo(-1,-23,17,-20,12,-6);
  g.quadraticCurveTo(10,-14,6,-11);g.quadraticCurveTo(4,-16,2,-13);
  g.quadraticCurveTo(-2,-17,-10,-14);g.fillStyle=foam;g.fill();
  if(!small)for(var i=0;i<4;i++)oval(g,7+i*3,-17+i*i*.62,1.5,1.2,i%2?l:foam);
  g.restore();
}

function stream(g,len,t,y,h,s,small){
  var count=small?5:9,w=(len-10)/count;
  for(var i=0;i<3;i++){
    var j,r=h*(1-.36*i),phase=t*11+i*.9;
    g.beginPath();g.moveTo(10,y);
    for(j=0;j<count;j++){
      var x=10+j*w;
      g.quadraticCurveTo(x+w*.54,y-s*(r+3*sin(j*1.8-phase)),x+w,y-s*r);
    }
    for(j=count;j>0;j--){
      x=10+j*w;
      g.quadraticCurveTo(x-w*.4,y+s*(r+4*cos(j*2.4-phase)),x-w,y+s*r*.44);
    }
    g.closePath();
    g.fillStyle=s>0?(i===0?night:i===1?blue:sky):(i===0?pool:i===1?jade:mint);g.fill();
  }
}
function surge(g,a,v,t,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN;
  var age=v.gclk-a.mark,u=still?1:out(age/.24);
  var join=a.fin?(still?1:out(d/.28)):0;
  var power=(a.river?1:.8)*(a.big?.78+n*.04:1);
  var i,z,j;
  for(i=0;i<(a.big?2:1);i++){
    var s=i?-1:1,y=s*(a.big?2+3*(1-join):8),r=a.big?8:11;
    var l=i?mint:sky;
    stream(g,a.len,t,y,r*power,s,small);
    if(!small)for(j=0;j<7;j++){
      z=(t*83+j*39)%a.len;
      stroke(g,z,y+sin(t*9+j)*4,z+10,y,2,2.6,l,foam);
    }
    var lead=28+Math.max(0,a.len-35)*u-i*15*(1-join);
    breaker(g,lead,y,s,power,small);
    if(!small){
      for(j=0;j<5;j++){
        z=sin(pi*u)*(7+2*j);
        oval(g,lead-12+j*3+7*u,y-s*(6+z),1.2,1.4,j%2?l:foam);
      }
    }
  }
}
D.skfx.kind('gang_dam',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,t=still?0:v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    axis(g,a);g.globalAlpha*=1-ramp((d-.35)/.52);
    if(a.taps.length){
      stroke(g,0,5,a.len+5,5,3,11,night,blue);
      stroke(g,0,6,a.len+6,5,-4,4,mint,foam);
    }
    g.translate(2,a.edge);g.scale(a.k,a.k);
    dam(g,a,v,t,d);
    if(a.taps.length){
      g.scale(1/a.k,1);
      surge(g,a,v,t,d);
    }
  }finally{g.restore();}
}});
function drop(g,x,y,k){
  place(g,x,y,0,k);poly(g,ink,[-4,1,0,-7,4,1,3,4,0,5,-3,4]);
  poly(g,sky,[-3,1,0,-5,3,1,2,3,0,4,-2,3]);oval(g,-1,1,1,1.6,foam);g.restore();
}
D.skfx.kind('gang_spray',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(a.cut||!n)return;
  var i,m,w,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(d<.24){
      var q=still?.32:out(d/.24),b=Math.atan2(a.dy,a.dx);
      var h=a.taps[n-1].hits;
      for(i=0;i<h.length;i++){
        place(g,h[i][0],h[i][1],b,1-.65*q);
        stroke(g,-8,1,6,-2,-3,6,blue,foam);
        stroke(g,-6,3,8,2,5,5,jade,mint);
        if(!small)oval(g,6,-5,1.6,1.6,foam);
        g.restore();
      }
    }
    if(a.fin)g.globalAlpha*=1-ramp((d-.43)/.29);
    for(i=0;i<a.wet.length;i++){
      m=a.wet[i];w=v.vu[m.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.wet!==m.b||m.b.t<=0)continue;
      drop(g,w.x*16+4,w.y*16+16,.7);
    }
    if(!a.fin)return;
    for(i=0;i<a.push.length;i++){
      m=a.push[i];
      var u=still?1:out(d/.26);
      stroke(g,m.x,m.y,m.x+m.dx*u,m.y+m.dy*u,4,4,blue,foam);
    }
    for(i=0;i<a.loss.length;i++){
      m=a.loss[i];w=v.vu[m.id];
      if(!w||w.u.dead||w.u.veil||w.gone)continue;
      place(g,w.x*16+12,w.y*16+16,0,.55+.25*Math.min(1,m.n/40));
      poly(g,ink,[-6,-3,0,0,6,-3,5,2,0,6,-5,2]);
      poly(g,gold,[-5,-2,0,1,5,-2,4,1,0,5,-4,1]);g.restore();
    }
  }finally{g.restore();}
}});

M.solo.gangkamchan={floor:1,delay:.34,span:1.12,
  scene:function(g,p){
    var a=p.floodgate;if(!a||a.cut||p.landed)return;
    g.save();axis(g,a);
    for(var i=0;i<6;i++){
      var x=18+(a.len-24)*i/5;
      oval(g,x,11,1.8,1.8,ink);oval(g,x,11,1.15,1.15,i<a.taps.length?gold:sky);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.floodgate;if(!a||a.cut||!a.fin)return;
    var h=sin(pi*t),k=out(t/.49),x=a.len*.57;
    g.save();axis(g,a);g.translate(x,a.edge);g.scale(1,a.k);
    for(var i=0;i<3;i++){
      var r=16+24*((t+i/3)%1);
      stroke(g,-r,7,r,7,5+i*2,4,blue,mint);
      stroke(g,-r+5,7,r-5,7,-6-i,2,jade,foam);
    }
    for(i=-1;i<=1;i+=2){
      stroke(g,i*36,0,i*(32-32*k),-h*7,10*i,4,gold,lemon);
      star(g,i*30*(1-k),-h*7,4*(1-k));
    }
    star(g,0,-4,4+9*h);
    stroke(g,-6,9,7,9,1,2.6,lemon,foam);g.restore();
  }
};
D.stellar.designs.w_gangkamchan_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=0;i<8;i++)oval(g,i*10-35,8+3*sin(i+f*12),2,1.4,foam);
  g.restore();
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,rect=P.rect,stamp=P.stamps(true),place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111831',wood='#793421',oak='#c27337',bronze='#ad5120',gold='#ffb52a',sun='#ffef9c';
var red='#dc2336',wine='#741838',navy='#182e60',deep='#084577',sea='#057fbb',jade='#09b8bb';
var cream='#fff4c9',sky='#63c7e5',foam='#97fff3',snow='#faffff';

function beach(c){
  var best=-1,p=[c.cx,c.cy],z=c.tiles;
  for(var i=0;i<z.length;i++){
    var n=0;
    for(var j=0;j<z.length;j++)if(Math.abs(z[i][0]-z[j][0])+Math.abs(z[i][1]-z[j][1])===1)n++;
    if(n>best){best=n;p=z[i];}
  }
  return p;
}
function read(c,es,i){
  var a=c.shore,v=c.V,h,j,e,w,mark=null;
  if(!a.fin)return;

  while(++i<es.length){
    e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='wiMark'&&e.k==='gather'&&e.id===c.u.id){mark=e.ids;continue;}
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0){
      for(j=0;j<a.hits.length;j++){h=a.hits[j];if(h.id===e.id)h.loss=-e.v;}
    }
    if(mark||e.t!=='leap'&&e.t!=='buff')continue;
    w=v.vu[e.id];
    if(!w||w.u.side!==c.u.side||w.u.veil||w.u.dead)continue;
    if(e.t==='leap'&&(e.x!==w.tx||e.y!==w.ty))
      a.moves.push({id:e.id,x:w.x,y:w.y,tx:e.x,ty:e.y});
    if(e.t==='buff'&&e.s==='def'&&e.p>0)
      a.flags.push({id:e.id,i:i,p:e.p});
  }
  function joined(m){return mark&&mark.indexOf(m.id)>=0;}
  a.moves=a.moves.filter(joined);
  a.flags=a.flags.filter(function(m){
    var r=joined(m)&&M.bestow(c,es,m.i,'def',brace);
    if(r)m.b=r.buff;
    return !!r;
  });
}
D.shoreParty={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],p=beach(c),dx=p[0]-z[0],dy=p[1]-z[1],v=c.V;
    c.dim(c.S.beats[0]+.14).castPose(big?gold:foam).sfx('water');
    var a=M.bindCast(c,'shore',read,{big:big,x:z[0],y:z[1],tx:p[0],ty:p[1],ang:Math.atan2(dy,dx),
      len:16*Math.hypot(dx,dy),stop:c.S.beats[0],mark:v.gclk,n:0,fin:false,cancel:false,
      moves:[],flags:[],hits:[]});
    M.windup(c,'back',a.stop/.7,big?4:2.8);
    c.fx('wanggeon_harbor',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+1.28});
    c.fx('wanggeon_guard',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+.99});
  },
  land:function(c,last){
    var a=c.shore;a.n++;a.fin=last;a.mark=c.V.gclk;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y,loss:0});
    },12);
    c.boom('water');
    if(a.hits.length)c.shake(a.big?.42:.30).stop(a.big?.07:.05);
  },
  cancel:function(c){c.shore.cancel=true;M.cancelCast(c);}
};
function gem(g,x,y,r){
  oval(g,x,y,r,r,ink);oval(g,x,y,r*.8,r*.8,gold);
  oval(g,x-.18*r,y-.22*r,r*.47,r*.47,sun);
}

function sail(g,big){
  rect(g,-1.6,-68,3.2,53,ink);
  poly(g,ink,[-26,-63,0,-65,26,-63,29,-49,27,-30,0,-24,-27,-30,-29,-49]);
  poly(g,big?gold:'#d99452',[-24,-61,0,-63,24,-61,27,-49,25,-31,0,-26,-25,-31,-27,-49]);
  poly(g,big?red:cream,[-19,-62,17,-62,21,-49,19,-29,-20,-29,-23,-46]);
  poly(g,big?wine:'#d5b577',[-19,-62,-6,-62,-12,-50,-10,-28,-20,-29,-23,-46]);
  for(var i=0;i<4;i++)stroke(g,-27,-61+i*8,27,-61+i*8,i*4-2,2.3,wood,gold);
  for(i=-1;i<=1;i+=2)stroke(g,0,-67,i*36,-30,3*i,2.1,ink,sun);
  gem(g,0,-67,2.6);
}
function oars(g){
  for(var i=0;i<3;i++){
    place(g,-6*i,5*i,.13*i,1);
    rect(g,0,-1.3,25,2.6,ink);rect(g,0,-.7,26,1.4,gold);
    poly(g,ink,[20,-2,34,-3,34,3,20,2]);
    poly(g,oak,[21,-1,33,-2,33,2,21,1]);
    rect(g,28,-1.5,2,3,sun);g.restore();
  }
}

function prow(g,big){
  poly(g,ink,[-39,-37,-15,-29,15,-29,39,-37,34,-21,22,-6,0,5,-22,-6,-34,-21]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,s<0?wood:oak,[0,-25,36,-34,32,-21,20,-7,0,3]);
    for(var i=0;i<4;i++){
      var y=-20+i*5;
      stroke(g,0,y,33-i*4,y-8,5,2.5,ink,s<0?bronze:gold);
    }
    poly(g,ink,[3,-16,4,-29,20,-30,39,-37,32,-25,16,-19]);
    poly(g,big?red:deep,[6,-20,5,-27,18,-28,36,-34,31,-26]);
    stroke(g,1,-27,39,-37,10,5,gold,cream);
    for(i=0;i<3;i++)gem(g,13+8*i,-23-i*i,2.6);
    if(big){
      poly(g,ink,[-1,-42,11,-37,28,-40,20,-31,-1,-30]);
      poly(g,deep,[-1,-40,11,-35,24,-38,20,-33,-1,-32]);
      stroke(g,-1,-32,27,-39,9,3,gold,cream);
    }
    g.restore();
  }
  poly(g,ink,[-10,-25,0,-31,10,-25,8,-3,0,5,-8,-3]);
  poly(g,navy,[-7,-23,0,-28,7,-23,6,-3,0,2,-6,-3]);
  if(big)gem(g,0,-37,4.7);
}
function gate(g,big){
  rect(g,-8,-25,16,25,ink);rect(g,-7,-24,14,23,big?wine:wood);
  for(var j=0;j<5;j++)rect(g,-6,-23+j*4.5,12,3.5,j%2?oak:bronze);
  for(j=-1;j<=1;j+=2)rect(g,j*6-1,-24,2,24,gold);
  rect(g,-7,-24,14,2,sun);
}
function flare(g,color){
  rect(g,-1.3,-22,2.6,23,ink);rect(g,-.7,-22,1.2,22,gold);
  gem(g,0,-22,2.4);
  poly(g,ink,[1,-21,21,-20,16,-13,20,-6,1,-8]);
  poly(g,color,[1,-20,19,-19,14,-13,18,-7,1,-9]);
  poly(g,sun,[1,-20,19,-19,17,-17,1,-18]);
  poly(g,cream,[4,-14,8,-17,12,-14,8,-11]);
}

function wave(g){
  g.beginPath();g.moveTo(-4,4);
  g.bezierCurveTo(12,0,23,-41,44,-33);
  g.quadraticCurveTo(60,-31,55,-15);g.quadraticCurveTo(50,-24,43,-19);
  g.quadraticCurveTo(52,-3,70,-1);g.quadraticCurveTo(53,8,30,4);
  g.quadraticCurveTo(15,9,-4,4);g.fillStyle=deep;g.fill();
  stroke(g,-4,4,51,-28,-24,23,sea,foam);
  stroke(g,1,4,44,-22,-20,14,jade,snow);
  stroke(g,10,4,59,0,7,6,sea,sky);
  stroke(g,27,-23,55,-16,-28,12,sky,snow);
  stroke(g,50,-22,69,-1,9,6,jade,foam);
  for(var i=0;i<5;i++)oval(g,33+i*5,-31+(i-2)*(i-2)*.98,3.7,2.4,snow);
}
function ship(g,a,x,y,t,go,d,calm,small,v){
  var big=a.big,s,j,back=1-go,fold=calm?0:ramp((d-.48)/.53);
  var surge=calm?0:sin(pi*ramp(d/.25)),tr=cos(a.ang);

  var w=v.W/v.k||176,h=v.H/v.k||122,left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
  var scale=Math.min(1.19,w/172,h/102)*(big?1.05:.91)*(.57+.43*go+.06*surge-.11*fold);
  var dx=tr*((big?32:29)+Math.min(48,a.len)*back+8*fold-5*surge);
  var dy=Math.max(11-16*back-6*fold+4*surge,Math.min(26,top+72*scale-y));
  dx=x-Math.max(left+33*scale,Math.min(left+w-33*scale,x-dx));
  place(g,x-dx,y+dy,0,scale);
  var wind=calm?1:.58+.42*go-.3*fold;
  g.save();g.translate(0,-29);g.scale(.85+.15*go,wind);g.translate(0,29);
  stamp(g,big?'full':'sail',-37,-70,74,49,sail,big);
  g.restore();
  if(big){
    var high=calm?1:out((t-.09)/.31);
    for(j=-1;j<=1;j++){
      var rise=calm?1:out((t-(j+1)*.07)/.23);
      place(g,j*(38-8*high)-8,-36-(j?1:6)*rise,-.05+.14*sin(12*t+j),rise*(1-.3*fold));
      stamp(g,'flag'+j,-3,-25,25,27,flare,j<0?jade:j?navy:red);g.restore();
    }
    stroke(g,-39,-38,23,-38,8-8*high,2.3,bronze,sun);
  }
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(25,-20);g.rotate(.08+.31*sin(14*t));
    stamp(g,'row',-14,-5,50,31,oars);g.restore();
  }
  stamp(g,big?'royal':'hull',-41,-44,82,51,prow,big);
  for(s=-1;s<=1;s+=2){
    var splash=calm?.6:out(d/.47);
    g.save();g.translate(s*(3+14*splash),4+6*fold);
    g.scale(s*(.51+.27*go+.16*splash),.28+.24*go+.53*surge+.16*splash-.42*fold);
    stamp(g,'wave',-6,-39,79,48,wave);
    if(!small)for(j=0;j<4;j++){
      var f=(t*1.7+j/4)%1;
      oval(g,34+f*27,-31-16*sin(f*pi)+29*f*f,1.7,2.4,foam);
    }
    g.restore();
  }
  var open=!a.fin?0:calm?1:ramp(d/.16)*(1-fold),side=Math.min(1,Math.abs(dx)/16);
  g.save();g.transform(1-.68*open*side,-tr*.83*open,-dx*open/(25*scale),1-(1.65-.38*side)*open,0,-4);
  stamp(g,big?'red':'gate',-9,-26,18,27,gate,big);g.restore();
  g.restore();
}
function wake(g){
  stroke(g,0,0,36,0,1,10,sea,jade);
  for(var s=-1;s<=1;s+=2)stroke(g,0,s*5,36,s*2,s*5,3,foam,snow);
}
function skiff(g,big){
  poly(g,ink,[-16,-6,0,-7,13,0,0,7,-16,6,-13,0]);
  poly(g,oak,[-13,-5,0,-5,10,0,0,5,-13,5,-10,0]);
  rect(g,-10,-4,9,8,big?wine:deep);
  rect(g,-8,-5,2,10,gold);rect(g,-3,-5,2,10,sun);gem(g,5,0,2);
}

function boats(g,a,v,d,calm){
  if(!a.fin||d>.82)return;
  g.save();g.globalAlpha*=1-ramp((d-.23)/.59);
  for(var j=0;j<a.moves.length;j++){
    var m=a.moves[j],w=v.vu[m.id];
    if(!w||w.u.dead||w.u.veil)continue;
    var dx=(m.tx-m.x)*16,dy=(m.ty-m.y)*16,len=Math.hypot(dx,dy);
    if(!len)continue;
    var dist=Math.max(0,Math.min(len,((w.x-m.x)*16*dx+(w.y-m.y)*16*dy)/len));
    if(w.tx!==m.tx||w.ty!==m.ty)dist=len;
    place(g,m.x*16+8,m.y*16+13,Math.atan2(dy,dx),1);
    if(!calm&&dist>0){
      g.save();g.globalAlpha*=.51;g.scale(dist/36,.68);stamp(g,'wake',0,-10,36,20,wake);g.restore();
    }
    if(m.id!==a.id){
      place(g,dist,0,0,calm?.58:.99);
      stamp(g,a.big?'escort':'skiff',-17,-8,31,16,skiff,a.big);g.restore();
    }
    g.restore();
  }
  g.restore();
}
function foamHit(g){
  stroke(g,-11,-3,11,-3,9,8,sea,foam);
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*4,0,s*11,-19,s*6,4,foam,snow);
    oval(g,s*11,-23,1.6,2.3,snow);
  }
}
function loss(g){
  poly(g,wine,[-6,0,0,2,6,0,0,7]);
  poly(g,gold,[-5,-1,0,1,5,-1,0,5]);
}
function impact(g,a,d,calm){
  if(!a.fin||d>.65)return;
  var u=calm?.5:out(d/.54);
  g.save();g.globalAlpha*=1-ramp((d-.18)/.47);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h.x*16+8,y=h.y*16+13;
    place(g,x,y,0,1);g.scale(1,.28+.72*u);
    stamp(g,'hit',-15,-27,30,33,foamHit);g.restore();
    if(h.loss){
      place(g,x,y+4*u,0,.5+h.loss*.012);
      stamp(g,'loss',-7,-2,14,10,loss);g.restore();
    }
  }
  g.restore();
}
D.skfx.kind('wanggeon_harbor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var calm=v.calmN,small=M.compactCast(v),t=calm?0:v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var go=calm||a.fin?1:ramp(t/a.stop);
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.71)/.29);
    var x=a.tx*16+8,y=a.ty*16+8;
    place(g,x,y,a.ang,1);
    stroke(g,-a.len,1,6,0,0,21,deep,sea);
    stroke(g,-a.len,4,10,0,7,10,jade,foam);
    g.restore();
    ship(g,a,x,y,t,go,d,calm,small,v);
    boats(g,a,v,d,calm);
    impact(g,a,d,calm);
  }finally{g.restore();}
}});
function shield(g,big){
  poly(g,ink,[-6,-2,0,-4,6,-2,4,2,0,5,-4,2]);
  poly(g,big?gold:foam,[-5,-2,0,-3,5,-2,3,2,0,4,-3,2]);
  poly(g,navy,[-3,-1,0,-2,3,-1,0,3]);
  poly(g,snow,[-2,0,0,-2,2,0,0,1]);
}

function brace(g,a,w,v,front,spn,pose){
  if(v.gclk-a.mark<.83)return;
  var hit=!v.calmN&&pose==='hit';
  place(g,hit?5:4,-4,hit?-.31:0,hit?.92:.54);
  stamp(g,a.big?'shieldX':'shield',-7,-5,14,11,shield,a.big);g.restore();
}
D.skfx.kind('wanggeon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.fin||a.cancel||v.sim.result)return;
  var d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.66)/.34);
    for(var i=0;i<a.flags.length;i++){
      var b=a.flags[i],w=v.vu[b.id];
      var r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      var k=v.calmN?1:1+.35*sin(pi*ramp(d/.23));
      place(g,w.x*16+8,w.y*16+14,0,k);
      stamp(g,a.big?'shieldX':'shield',-7,-5,14,11,shield,a.big);
      g.restore();
    }
  }finally{g.restore();}
}});
function ring(g){
  oval(g,0,0,10,10,ink);oval(g,0,0,8.5,8.5,gold);
  oval(g,0,0,6,6,navy);gem(g,0,0,4.2);
  rect(g,7,-2,22,4,ink);rect(g,7,-1,22,2,gold);
}
M.solo.wanggeon={floor:1,delay:.08,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    place(g,p.tx,p.ty,Math.atan2(p.ty-y,p.tx-x),1);
    for(var s=-1;s<=1;s+=2){
      var z=14+12*(1-p.h);
      stroke(g,-5,z*s,13,9*s,4*s,4,p.aw?gold:foam,snow);
    }
    g.restore();
  },

  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var a=p.shore,b=sin(pi*t),u=out(t/.51),k=ramp((t-.53)/.47);
    var x=a?a.tx*16+8:p.tx,y=a?a.ty*16+8:p.ty;
    place(g,x,y,0,1);g.scale(x<p.from[0]*16+8?-1:1,1);
    var to=41-12*k,depth=3+12*u;
    for(var i=-1;i<=1;i++){
      var from=-42+16*k,tail=22+9*i;
      stroke(g,from,tail,to,depth+(1-u)*i*21,-i*15*b,4*b,bronze,sun);
      var q=ramp((t-i*.055)/.61);
      gem(g,from+(to-from)*q,tail+(depth-tail)*q-26*i*b*q*(1-q),3*b);
    }
    place(g,to,depth,.65+.64*u,b);
    stamp(g,'ring',-11,-11,41,22,ring);
    for(var s=-1;s<=1;s+=2){
      place(g,27,0,-s*k*.8,1);g.scale(1,s);
      stroke(g,0,0,-14,18,-12,9,bronze,gold);
      poly(g,sun,[-15,18,-14,9,-8,16]);
      g.restore();
    }
    g.restore();g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#100e28',shade='#391957',plum='#7927bb',lilac='#d486ff';
var brass='#a25733',gold='#ffc465',ivory='#fff7dd',glass='#86f9ff';
function gem(g,x,y,r,c){
  poly(g,ink,[x-r-1,y,x,y-r*1.5-1,x+r+1,y,x,y+r*1.5+1]);
  poly(g,c,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5]);
  poly(g,ivory,[x-r,y,x,y-r*1.5,x,y]);
}
function spear(g,len,open,big){
  var h=len*.55,w=big?6:4;
  poly(g,ink,[-2,-len,2,-len,2,-h,w+1,-h+6,0,2,-w-1,-h+6,-2,-h]);
  poly(g,lilac,[-1,-len,0,-len,0,-h,-1,-h]);
  poly(g,plum,[0,-h-2,w,-h+6,0,0,-w,-h+6]);
  poly(g,shade,[0,-h,0,-2,-w,-h+6]);
  poly(g,ivory,[0,-h,w,-h+6,0,0,w-2,-h+6]);
  poly(g,lilac,[-w,-h+6,0,-h,-w+2,-h+7,0,0]);
  for(var i=-1;i<=1;i+=2){
    place(g,i*2,-h,-i*open*.98,1);g.scale(i,1);
    poly(g,ink,[0,1,-1,-4,6,-9,4,-4,9,8,3,4]);
    poly(g,big?gold:lilac,[0,-2,4,-6,2,-3,7,6,2,2]);
    g.restore();
  }
  gem(g,0,-h,3,big?glass:lilac);
  gem(g,0,-len+2,2.3,big?gold:lilac);
}

function escapement(g,x,y,open,wind,small){
  for(var j=-1;j<=1;j+=2){
    place(g,x+j*open*12,y+open*3,j*open*.37,1);
    g.scale(j,1);
    g.beginPath();g.arc(0,0,18,-1.47,1.47);
    g.lineWidth=7;g.strokeStyle=ink;g.stroke();g.lineWidth=4;g.strokeStyle=brass;g.stroke();
    g.lineWidth=1.7;g.strokeStyle=gold;g.stroke();
    for(var i=-2;i<=2;i++){
      place(g,0,0,i*.56,1);
      poly(g,ink,[16,-2,22,-3,23,3,16,2]);
      poly(g,i?gold:glass,[17,-1,21,-2,22,1,17,1]);
      if(!small)stroke(g,15,0,10,0,0,2,brass,ivory);
      g.restore();
    }
    stroke(g,20,0,open*13,0,0,4,ink,ivory);
    if(j>0){
      var a=pi*wind;
      stroke(g,0,0,13*sin(a),-13*cos(a),0,3,shade,glass);
      stroke(g,0,0,8*sin(a*.4),8*cos(a*.4),0,3,shade,gold);
    }
    g.restore();
  }
}
function read(c,events,i){
  var a=c.spike;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.spent.push(e.id);
    if(e.t==='status'&&e.s==='mark')a.mark.push(e.id);
    if(e.t==='status'&&e.s==='slow')a.slow.push(e.id);
  }
}
D.starSpike={
  start:function(c,big){
    var a=c.spike={big:big,at:c.V.gclk,span:c.e.dur,hit:false,cut:false,cast:c.v&&c.v.cast,
      sign:c.dx<0?-1:1,mark:[],slow:[],spent:[]};
    c.readBeat=read;
    c.fx('spike_lock',{x:c.cx,y:c.cy,a:a,dur:a.span+.74});
    c.fx('spike_dial',{x:c.cx,y:c.cy,a:a,dur:a.span+.94});
    c.sfx('dark');
  },
  land:function(c){
    var a=c.spike;
    a.hit=true;a.at=c.V.gclk;
    c.boom('dark').sfx('quakeHit').shake(a.big?.34:.22).stop(.065).light(c.cx,c.cy,38,lilac,.7,.28);
  }
};
D.skfx.kind('spike_lock',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),s=a.sign;
  var q=a.hit?1:still?.4:ramp(t/a.span),u=a.hit?(still?1:out(t/.39)):0;
  var fall=a.hit?1:ramp((q-.6)/.4),open=still?.5:ramp((q-.24)/.52);
  var top=y-v.cam.y,len=Math.max(26,Math.min(49,top-9)),space=Math.min(24,Math.max(5,top-len-3));
  g.save();
  try{
    var tilt=s*(a.big?.25:.44),rise=(1-fall)*(space-5*(1-open));
    var headX=x+sin(tilt)*rise,headY=y+4-cos(tilt)*rise;
    if(a.big){
      g.save();g.globalAlpha*=1-u;
      escapement(g,x+sin(tilt)*len*.63,y-Math.min(top-24,len*.63),open,q*1.5,small);g.restore();
    }
    g.globalAlpha*=1-ramp((t-.27)/.38)*(a.hit?1:0);
    place(g,headX,headY,tilt+u*s*.09,1);
    if(!small&&fall>0)for(var i=-1;i<=1;i+=2)
      stroke(g,0,-2,i*(8+11*u),-len-5,i*6,5*(1-u)*fall,plum,lilac);
    spear(g,len-4*u,open*(1-u),a.big);
    g.restore();
    if(a.hit&&!small)for(var j=-1;j<=1;j+=2){
      place(g,x+j*(6+30*u),y-5-23*sin(pi*u)+4*u,j*(u+1)*2,.8);
      if(a.big)poly(g,ink,[-6,-3,0,-2,6,-4,4,1,2,1,2,5,-2,5,-2,1,-6,1]);
      gem(g,0,0,2.5,a.big?gold:lilac);g.restore();
    }
  }finally{g.restore();}
}});
D.skfx.kind('spike_dial',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,k=still?1:out(t/.3);
  g.save();
  try{
    if(!a.hit){
      var w=still?10:17-10*ramp(t/a.span);
      stroke(g,x-w,y+3,x+w,y+3,0,3,ink,lilac);
      return;
    }
    g.globalAlpha*=1-ramp((t-.55)/.32);
    oval(g,x,y+4,20*k,6*k,ink);
    for(var i=0;i<a.mark.length;i++){
      var id=a.mark[i],b=v.vu[id];if(!b||b.u.veil||b.gone)continue;
      var px=b.x*16+8,py=b.y*16+13;
      place(g,px,py,0,1);
      if(a.spent.indexOf(id)>=0){
        var dy=3*k;
        poly(g,ink,[-6,dy-3,0,dy,6,dy-3,0,dy+4]);poly(g,lilac,[-4,dy,0,dy+1,4,dy,0,dy+3]);
      }
      if(a.slow.indexOf(id)>=0){
        var r=(still?0:1-k)*pi;
        stroke(g,0,1,-9*cos(r),-4*sin(r),0,3,ink,gold);
        stroke(g,0,1,5,-3,0,3,ink,glass);
        gem(g,0,1,1.6,gold);
      }else gem(g,0,1,1.6,lilac);
      g.restore();
    }
  }finally{g.restore();}
}});

M.solo.frank={floor:0,delay:.28,span:.88,
scene:function(g,p){
  if(p.landed)return;
  var h=6+8*ramp(p.h);
  for(var i=-1;i<=1;i+=2){
    stroke(g,p.x+i*h,p.y+4,p.x+i*(h+4),p.y-5,2*i,2,ink,lilac);
    gem(g,p.x+i*(h+4),p.y-5,1.5,p.aw?gold:lilac);
  }
},
draw:function(g,p,t,v){
  var x=Math.max(v.cam.x+22,Math.min(v.cam.x+v.W/v.k-22,p.x)),y=p.y-v.cam.y>52?p.y-45:p.y+20;
  var split=out((t-.55)/.45),swing=sin(t*11)*(1-ramp(t/.55));
  for(var i=-1;i<=1;i+=2){
    place(g,x+split*14*i,y+split*6,swing*.6+i*split*.5,1);
    g.scale(i,1);
    stroke(g,0,0,2,17,0,2,ink,gold);
    poly(g,ink,[0,12,6,19,0,26]);poly(g,glass,[0,14,4,19,0,24]);g.restore();
  }
}};
})(DS);

;document.getElementById('firstLight').parts++;
