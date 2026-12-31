
(function(D){
'use strict';
var T=D.tales={},M=D.ultMotion,P=M.pen,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#10132d',blue='#255695',sky='#77dfff',snow='#f4ffff',gold='#ffc75f',red='#ed3846',rose='#f04480';
function spare(v){return v.lite||v.lowFx||v.calmN||v.fxK<1;}
function paint(key,layer,fn){
  D.skfx.kind(key,{L:layer,draw:function(g,p,f,time,v,x,y){
    if(p.a.cancel)return;
    g.save();
    try{g.translate(x,y);fn(g,p.a,v,f,p);}finally{g.restore();}
  }});
}
function light(g,x,y,r,color){
  var h=g.createRadialGradient(x,y,0,x,y,r);
  h.addColorStop(0,color);h.addColorStop(1,'rgba(0,0,0,0)');
  oval(g,x,y,r,r,h);
}
function glint(g,x,y,r){
  poly(g,'#fff8c5',[x-r,y,x-r*.16,y-r*.15,x,y-1.6*r,x+r*.2,y-r*.17,x+r,y,x+r*.15,y+r*.2,x,y+1.6*r,x-r*.15,y+r*.16]);
}

T.start=function(c,big,sign,girl){
  var beats=c.S.beats,end=beats[beats.length-1],a=c.story={big:big,sign:sign,girl:girl,
    at:c.V.gclk,mark:c.V.gclk,n:0,end:end,fin:false,cancel:false};
  if(girl){

    var v=c.V,cam=v.cam||{},cx=c.ux*16+8,cy=c.uy*16+8;
    var w=v.W/v.k||176,h=v.H/v.k||122;
    a.zoom=Math.min(1,w/156,h/76);
    var left=(cam.x||0)+76*a.zoom,right=(cam.x||0)+w-76*a.zoom;
    var preferred=0;
    c.who(true,function(x,y){if(y<=c.uy&&x!==c.ux)preferred+=x<c.ux?1:-1;});
    a.dx=Math.max(left,Math.min(right,cx+30*(preferred?Math.sign(preferred):sign)))-cx;

    var above=cy-(cam.y||0);
    a.dy=Math.max(54*a.zoom-above,Math.min(h-18*a.zoom-above,above<55?26:-58));
    a.origin=[cx+a.dx,cy+a.dy];
    c.dim(.46).castPose(sky).pose('rise',.4,4).sfx('water');
    c.fx('inDang',{x:c.ux,y:c.uy,dur:end+.62,a:a});
  }else{
    c.dim(spare(c.V)?.5:end+.24).castPose(sky).sfx('swoosh');

    var x=0,y=0,n=0;
    c.who(false,function(tx,ty){x+=tx;y+=ty;n++;});
    a.x=n?x/n:c.cx;a.y=n?y/n:c.cy;
    a.ox=sign*(c.ux-a.x)*16;a.oy=(c.uy-a.y)*16;
    c.fx('eightRoads',{x:a.x,y:a.y,dur:end+.28,a:a});
  }
};
T.cancel=function(c){
  if(c.story)c.story.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function pulse(c,last){
  var a=c.story;
  a.n++;a.mark=c.V.gclk;a.fin=last;
  if(last&&a.big){
    var scenes=c.V.scenes||[];
    for(var i=0;i<scenes.length;i++){
      var p=scenes[i];
      if(p.qid===c.qid&&p.caster===c.u.id&&p.sk===c.e.sk){
        p.origin=a.girl?a.origin:[a.x*16+8,a.y*16+8];p.sign=a.sign;
      }
    }
  }
  return a;
}

function hat(g,x,y,tilt){
  place(g,x,y,tilt,1);
  poly(g,ink,[-12,1,-5,-1,-4,-9,3,-10,5,-2,13,-1,6,2,-8,3]);
  poly(g,'#535076',[-4,-8,3,-9,4,-3,1,-6,-4,-5]);
  stroke(g,-12,1,13,-1,1,1.4,blue,sky);
  stroke(g,-5,-1,5,-2,.4,1.5,red,gold);
  g.restore();
}
function runner(g,x,y,flip,z,lean,cut,ghost){
  place(g,x,y,lean,z);g.scale(flip,1);
  var reach=cut*9,foot=8+reach,coat=ghost?'#457baf':'#163460';

  poly(g,ink,[-2,-8,-14-reach,2,-19-reach,0,-14-reach,-3,-6,-14,6,-18,foot,-12,foot-4,-4,foot,-1,foot-10,-1,foot-8,-10,2,-10]);
  poly(g,coat,[-6,-21,-28-reach,-16,-19,-13,-29-reach,-5,-13,-6,-6,-2,7,-14,6,-24]);
  stroke(g,-29-reach,-5,3,-20,9,4,blue,sky);
  poly(g,ink,[-8,-15,-5,-27,4,-32,10,-24,5,-14]);
  poly(g,blue,[-8,-16,-4,-26,5,-31,7,-26,1,-18]);
  poly(g,snow,[-3,-28,3,-25,8,-29,2,-21]);
  oval(g,5,-31,4.6,5,'#ffcd96');
  poly(g,ink,[0,-31,9,-29,6,-25,0,-26]);
  hat(g,4,-34,.12);
  stroke(g,-26,-29,1,-28,10,3,ink,sky);
  stroke(g,-8,-16,6,-18,3,4,red,gold);
  stroke(g,-6,-17,-37-reach,-22+reach,10-reach*2,4,red,'#ff9471');
  place(g,3,-24,-1.17+cut*1.25,1);
  poly(g,coat,[-3,3,3,-4,15,-2,12,3,7,9]);
  stroke(g,0,-3,14,-2,1,2,blue,sky);
  poly(g,gold,[14,-5,16,-5,16,4,14,4]);
  stroke(g,15,-1,41,-10,6,3,sky,snow);
  g.restore();g.restore();
}
var roads=[3.55,.41,-.41,2.73,4.32,1.18,1.96,5.10];
function road(a,i){return a.big?roads[i]:[3.38,-.24,2.90,.24][i];}


function perch(a,v,i){
  var angle=road(a,i);
  if(spare(v)){
    var r=a.big?44:31;
    return [r*cos(angle),r*.59*sin(angle)];
  }
  var cam=v.cam||{},w=v.W/v.k||176,h=v.H/v.k||122;
  var rx=a.big?Math.min(66,w*.38):49,ry=a.big?Math.min(40,h*.32):36;
  var cx=a.x*16+8-(cam.x||0),cy=a.y*16+8-(cam.y||0);
  var x=rx*cos(angle),y=ry*sin(angle);
  if(a.big){
    x+=a.sign*Math.max(-21,Math.min(21,Math.max(rx+20,Math.min(w-rx-20,cx))-cx));
    y+=Math.max(-17,Math.min(17,Math.max(ry+24,Math.min(h-ry-13,cy))-cy));
  }
  return [x,y];
}

function mist(g,x,y,s,z){
  place(g,x,y,0,z);g.scale(s,1);
  g.fillStyle='#95d7ff';g.strokeStyle=snow;g.lineWidth=1.1;
  g.beginPath();g.moveTo(-25,2);g.quadraticCurveTo(-17,2,-14,-2);
  g.bezierCurveTo(-14,-7,-7,-8,-5,-5);g.bezierCurveTo(-2,-13,9,-10,9,-5);
  g.bezierCurveTo(17,-7,18,4,10,4);g.quadraticCurveTo(3,8,-6,4);
  g.quadraticCurveTo(-13,6,-25,2);g.fill();g.stroke();
  g.beginPath();g.moveTo(-17,2);g.bezierCurveTo(-7,4,-4,-6,1,-6);
  g.bezierCurveTo(9,-7,7,3,2,1);g.quadraticCurveTo(-1,-1,3,-3);g.stroke();
  stroke(g,11,4,-22,7,5,3,blue,sky);g.restore();
}

function bolt(g,x,y,dx,dy,wide){
  var d=Math.hypot(dx-x,dy-y);
  if(d<2)return;
  place(g,x,y,Math.atan2(dy-y,dx-x),1);g.scale(d/100,wide);
  poly(g,'#266bdc',[0,0,35,-6,30,1,67,-5,63,1,100,0,56,7,59,1,23,7,27,0]);
  poly(g,snow,[0,0,33,-4,28,3,65,-3,61,3,100,0,58,5,61,-1,25,5,30,-2]);
  poly(g,sky,[31,-3,50,-12,49,-8,66,-14,45,-5,46,-9]);
  g.restore();
}
paint('eightRoads',1,function(g,a,v,f){
  if(v.calmN)return;
  var simple=spare(v),count=a.big?8:4,d=v.gclk-a.mark,t=sat(d*count/a.end),q=ramp(t);
  g.scale(a.sign,1);
  if(!simple){
    var rise=out((v.gclk-a.at+.025)*7),fade=1-ramp(d/.24);
    if(!a.n){
      g.save();g.globalAlpha*=1-ramp(t);
      mist(g,a.ox-9*rise,a.oy-7*rise,1,.6+rise*.53);
      mist(g,a.ox+11*rise,a.oy,-1,.45+rise*.51);g.restore();
    }
    if(a.big&&(!a.fin||fade))for(var i=0;i<count;i++){
      var slot=perch(a,v,i),dx=slot[0],dy=slot[1]+7,dir=dx<0?1:-1;
      var spent=i<a.n,wait=(dy<-15?.67:.39)+.05*sin(i*3+(v.gclk-a.at)*8);
      g.save();g.globalAlpha*=a.fin?fade:spent?.49:1;
      mist(g,dx,dy+2,dir,.62+.22*rise);

      if(i!==a.n&&(!spent||i<a.n-1)){
        runner(g,dx,dy-1,dir,.59+.05*rise,.06*dir,wait,true);
      }
      g.restore();
    }
  }
  if(a.fin)return;
  var pt=perch(a,v,a.n),x=pt[0],y=pt[1],s=x<0?1:-1;
  var cx=x*(1-.86*q),cy=y*(1-q)-8*sin(pi*q);
  if(!simple&&!a.big)mist(g,x,y+7,s,1-.36*q);
  stroke(g,x,y,cx,cy,6*s,4,blue,sky);
  var cut=!simple&&a.big&&y<-20?.69+.31*q:q;
  runner(g,cx,cy+7,s,simple?.48:.71,s*(.08+.25*q),cut,false);
});
T.cut=function(c,last){
  var a=pulse(c,last),hits=[];
  function collect(x,y,j,u){if(!u.veil)hits.push([(x-a.x)*16,(y-a.y)*16]);}
  c.hits(collect);
  c.fx('windCut',{x:a.x,y:a.y,dur:last?.32:a.big?.18:.12,a:a,hits:hits,i:a.n-1,last:last});

  if(last&&a.big&&!c.calm&&!(c.V.fxK<1)){
    c.fx('gatReturn',{x:a.x,y:a.y,a:a,id:c.u.id,qid:c.qid,dur:.64});
  }
  if(last)c.boom('slash').shake(a.big?.29:.18).stop(.05);
  else if(a.big||a.n%2)c.sfx('slash');
};
paint('windCut',1,function(g,a,v,f,p){
  var b=road(a,p.i),x=cos(b),y=.59*sin(b),r=a.big?44:31,u=out(f*1.52),lite=spare(v);
  g.scale(a.sign,1);g.globalAlpha*=1-ramp((f-.32)/.68);
  var dir=x<0?1:-1;
  if(!v.calmN&&p.hits.length){
    var from=perch(a,v,p.i),dx=-x*u*r,dy=-y*u*r;
    if(!lite){
      if(p.last){

        light(g,0,0,41,'#95edffbd');
        for(var i=0;i<(a.big?8:4);i++){
          var end=perch(a,v,i),k=out(f*3);
          bolt(g,0,0,end[0]*k,end[1]*k,.95*(1-f));
          if(a.big)glint(g,end[0]*k,end[1]*k,4*(1-f));
        }
      }
      stroke(g,from[0],from[1],dx,dy,dir*13,9*(1-f),'#163d80ce',sky);
      bolt(g,from[0],from[1],dx*1.21,dy*1.21,1-f);
    }
    stroke(g,from[0],from[1],dx*1.23,dy*1.23,dir*8,3*(1-f),sky,snow);
    if(!a.fin||p.last)runner(g,dx,dy+7,dir,lite?.42:.73,dir*(.25-u*.35),1,false);
  }
  for(var j=0;j<p.hits.length;j++){
    var pt=p.hits[j],px=a.sign*pt[0],py=pt[1],len=p.last?13:8;
    place(g,px,py,Math.atan2(y,x)+.22*(j%2),1);
    if(!lite)stroke(g,-len,-1,len,0,4,5,ink,red);
    stroke(g,-len,0,len,0,3,p.last?3:1.8,p.last?gold:sky,snow);
    if(!lite)glint(g,-u*len*.74,1,(p.last?5:2.3)*(1-f));
    g.restore();
  }
});

function home(g,p,t){
  var origin=p.origin||[p.tx,p.ty],s=p.sign||1,q=ramp(t);
  var x=origin[0]+(p.x-origin[0])*q,y=origin[1]+(p.y-origin[1])*q-6-25*sin(pi*t);
  place(g,x,y,0,1);g.scale(s,1);
  var w=sin(t*6);
  stroke(g,-33,-7+w*10,3,0,16*w,4*(1-t),red,gold);
  stroke(g,0,0,24,10-w*13,-10*w,2.6*(1-t),red,snow);
  hat(g,0,-2,.34*cos(pi*t*3));g.restore();
}
paint('gatReturn',1,function(g,a,v,f,p){
  if(!v.lowFx||v.fxK<1||v.calmN||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var u=v.vu[p.id];
  if(!u)return;
  g.globalAlpha*=P.fade(f,.1,.72);
  home(g,{origin:[0,0],x:(u.x-a.x)*16,y:(u.y-a.y)*16,sign:a.sign},f);
});
function cloud(g,p){
  var q=out(p.h),w=16+20*q;
  if(p.landed){
    g.save();g.globalAlpha*=.8*(1-p.tail);
    mist(g,p.x,p.y+6,p.sign||1,1-.4*p.tail);g.restore();
  }
  for(var i=-1;i<=1;i+=2)stroke(g,p.x+i*4,p.y+5,p.x+i*w,p.y-3,-i*12,3*(1-p.tail),'#406ca890',sky);
}
M.solo.honggildong={scene:cloud,delay:.08,span:.56,draw:home,floor:0};


var print=P.stamps(true);
function rice(g){oval(g,0,0,1.25,2.5,gold);oval(g,.3,-.4,.85,1.9,snow);}
function grain(g,x,y,a,z){
  place(g,x,y,a,z);
  print(g,'rice',-2,-3,4,6,rice);g.restore();
}
function ripple(g,x,y,w,h,color){
  g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.lineWidth=1;g.strokeStyle=color;g.stroke();
}
function petal(g,angle,height,width,hue,small){
  place(g,0,0,angle,1);

  g.scale(width/8,height/22);
  if(small)vein(g,hue,true);
  else print(g,hue,-9,-23,18,24,vein,hue);
  g.restore();
}
function vein(g,hue,small){
  var top=-22,w=8;
  var color=small?hue:g.createLinearGradient(0,0,0,top);
  if(!small){
    color.addColorStop(0,'#722653');color.addColorStop(.45,hue);
    color.addColorStop(.83,'#ffd7d7');color.addColorStop(1,'#fffbea');
  }
  g.fillStyle=color;g.strokeStyle='#ffd8d4';g.lineWidth=.62;
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(-w*1.2,top*.28,-w*.77,top*.71,0,top);
  g.bezierCurveTo(w*.35,top*.68,w*1.42,top*.48,0,0);g.fill();g.stroke();
  if(!small)stroke(g,0,-1,0,top*.91,2,1.3,hue,'#fff5c9');
}
T.tide=function(c,last){
  var a=pulse(c,last);
  if(last)c.boom('heal').light(c.ux,c.uy-.8,32,a.big?'#ffb183':sky,.6,.32);
  else if(a.n>1)c.sfx('water');
  c.fx('seaBell',{x:c.ux,y:c.uy,dur:last?.52:.37,a:a,last:last});
};
paint('seaBell',0,function(g,a,v,f,p){
  if(v.sim&&v.sim.result)return;
  var w=v.calmN?18:9+(p.last?48:34)*out(f);
  g.globalAlpha*=1-f;
  ripple(g,0,5,w,w*.36,a.big?gold:sky);
  if(!spare(v))ripple(g,0,5,w-4,w*.36-2,snow);
});

function ferry(g){
  poly(g,ink,[-13,-43,-11,-43,-10,-8,-13,-8]);
  poly(g,red,[-12,-42,-28,-45,-23,-41,-30,-39,-12,-38]);
  poly(g,'#8b4924',[-12,-37,3,-34,9,-24,7,-15,-16,-16,-18,-27]);
  poly(g,'#ffe39c',[-11,-36,2,-33,7,-24,6,-17,-15,-17,-16,-26]);
  for(var j=0;j<3;j++)stroke(g,-16,-32+6*j,j?7:4,-29+5*j,1,1.5,'#914727',snow);
  poly(g,ink,[-30,-16,-18,-11,12,-11,31,-20,22,-3,14,4,-19,4]);
  poly(g,'#ab572c',[-26,-13,-18,-9,12,-9,26,-15,20,-5,0,-2,-22,-5]);
  stroke(g,-30,-16,31,-20,17,3,'#df7733','#ffe092');
  stroke(g,-25,-9,24,-11,10,1.5,ink,gold);
}

function breakers(g,time,k){
  g.save();g.globalAlpha*=.9;
  for(var j=0;j<3;j++){
    var y=j*4;
    g.fillStyle=j===0?snow:j===1?'#38bce0':'#13457a';
    g.beginPath();g.moveTo(-76,y);
    for(var i=0;i<8;i++){
      var x=-76+i*19,h=(9+3*sin(time*6+i*2+j)+k*8)*(1-j*.28);
      g.bezierCurveTo(x+7,y,x+9,y-h,x+17,y-h*.78);
      g.quadraticCurveTo(x+11,y-h*.38,x+19,y);
    }
    g.bezierCurveTo(65,19,-61,20,-76,y);g.fill();
  }
  g.restore();
}
function dawn(g,r){
  g.save();g.globalAlpha*=.42*r;
  g.beginPath();g.fillStyle='#ffde75';
  for(var i=-3;i<=3;i++){
    g.moveTo(0,4);g.lineTo((i*14-4)*r,-44+2*i*i);g.lineTo((i*14+4)*r,-44+2*i*i);
  }
  g.fill();
  g.restore();
}
paint('inDang',0,function(g,a,v,f,p){
  if(v.sim&&v.sim.result)return;
  var t=v.gclk-a.at,short=spare(v),calm=v.calmN,d=v.gclk-a.mark;
  var stage=a.n? a.n-1+(calm?1:out(d*3.7)) : 0;
  var wave=calm?0:sin(t*7),u=calm?0:sat((t/a.end-.3)/.7);
  var splash=a.fin&&!a.big?(calm?.6:out(d*8)*(1-ramp((d-.17)/.32))):0;
  g.globalAlpha*=a.fin?1-ramp((d-.23)/.36):1;
  g.translate(a.dx,a.dy);g.scale(a.sign*a.zoom,a.zoom);
  if(!a.big){
    var boat=-40-3*u;
    place(g,boat,wave,.04*wave,1);print(g,'ferry',-32,-46,65,51,ferry);g.restore();
    if(!a.fin){
      place(g,boat+16+34*u,-20+wave-34*u+64*u*u,.06+1.1*u*u,.67);
      a.girl(g,3*wave,0);g.restore();
    }
  }
  breakers(g,calm?0:t,splash);
  if(!short){
    for(var i=0;i<6;i++){
      var k=i*2.4+t*.72,x=(i-2.5)*21+4*cos(k),y=8+3*sin(k);
      stroke(g,x-7,y,x+6,y-1,1.4,1,sky,snow);
      grain(g,x,y-2-4*sin(k*2),k,.77);
    }
  }
  if(a.big){

    var open=ramp((stage-1)/.94),inner=ramp((stage-2)/.92),rise=ramp(stage-3);
    if(rise&&!short)dawn(g,rise);
    g.translate(0,2-3*sat(stage));g.scale(1.52,1.31);
    if(!short)light(g,0,-8,22+13*inner,'#ff9571c0');
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(14+17*open),-4+2*wave,6*s,9,'#14545a','#76fadc');
      petal(g,s*(.39+open*.88),10+15*sat(stage),8,rose,short);
      petal(g,s*(.13+inner*.66),12+11*sat(stage),9,'#fd7295',short);
    }
    if(rise>0){
      place(g,0,-4-10*rise,0,.58*rise);a.girl(g,2*wave,rise);g.restore();
    }else glint(g,0,-10-5*inner,3+inner);
    for(var j=-1;j<=1;j++)petal(g,j*(.45+.62*inner),10+5*open-5*rise,7,'#ff80a2',short);
  }else if(a.fin){
    g.translate(20,0);
    if(!short)dawn(g,ramp((d-.08)*5));
    for(var m=-3;m<=3;m++){
      var height=(39-2*m*m)*splash,x=m*(calm?9:13*out(d*5));
      stroke(g,m*3,6,x,-height,m*4,10*splash,sky,snow);
      if(!short)grain(g,x,-height-5,m,.94);
    }
    oval(g,0,4,13,3,'#fff6c1');
  }
});
function foam(g,p){
  var r=16+15*p.h;
  for(var j=-1;j<=1;j+=2){
    stroke(g,p.x+j*5,p.y+8,p.x+j*r,p.y-5,-14*j,3,'#1c699a',sky);
    stroke(g,p.x+j*8,p.y+6,p.x+j*r*.87,p.y-5,-14*j,1,sky,snow);
  }
}
function drift(g,p,t,v){
  if(v.sim&&v.sim.result)return;
  var origin=p.origin||[p.x,p.y-24],r=ramp(t);
  g.translate(origin[0],origin[1]);

  for(var i=0;i<6;i++){
    var s=i%2?-1:1,h=sin(t*pi),x=s*(17+6*(i>>1)),y=12;
    if(p.targets&&i<p.targets.length){
      x=p.targets[i].x-origin[0];y=p.targets[i].y-origin[1]+24;
    }
    place(g,x*r+s*(9+2*i)*h,y*r-(8+i)*h,s*(t*3+i),1);
    petal(g,0,9-3*t,3.7,rose,false);g.restore();
    glint(g,x*r+s*(7+2*i)*h,y*r-5-(10+i)*h,2*h);
  }
}
M.solo.simcheong={scene:foam,delay:.03,span:.79,draw:drift,floor:0};
})(DS);


(function(D){
'use strict';
var T=D.seaStars={},M=D.ultMotion,P=M.pen,B=D.stellar.brush,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,sat=B.sat,ramp=P.ramp;
var ink='#101c3f',gold='#ffca60',ice='#f0fffa',sky='#72eeed',blue='#2372b2';
function spare(v){return v.lite||v.lowFx||v.calmN||v.fxK<1;}
function ring(g,x,y,w,h,c,weight){
  g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.strokeStyle=c;g.lineWidth=weight;g.stroke();
}
T.start=function(c,big,sea){
  var v=c.V,beats=c.S.beats,end=beats[beats.length-1];
  var a=c.voyage={big:big,sea:sea,sign:c.s,n:0,fin:false,cancel:false,at:v.gclk,mark:v.gclk,
    first:beats[0],end:end,x:sea?c.ux:c.cx,y:sea?c.uy:c.cy};
  var cam=v.cam||{},x=a.x*16+8-(cam.x||0),y=a.y*16+8-(cam.y||0);

  if(sea){
    var width=v.W/v.k||176;
    a.side=x<66?1:x>width-66?-1:-a.sign;
    a.offset=Math.min(57,(a.side<0?x:width-x)-(big?32:22));
    a.base=Math.max(-7,62-y);
  }else a.height=Math.max(10,Math.min(34,y-19));
  c.dim(.44).castPose(sea?sky:gold).pose('rise',Math.min(.34,end*.33),3).sfx(sea?'water':'starFall');
  c.fx('seaStars',{L:sea?0:1,x:a.x,y:a.y,dur:end+.55,a:a});
};
T.tap=function(c,last){
  var a=c.voyage;
  a.n++;a.mark=c.V.gclk;a.fin=last;
  if(last){
    c.boom(a.sea?'quakeHit':'meteorHit').shake(a.big?.29:.16).stop(.05);
    c.light(a.x,a.y,36,a.sea?sky:gold,.56,.25);
  }else if(!a.big||a.n%3===0)c.sfx(a.sea?'water':'starFall');
};
T.cancel=function(c){
  if(c.voyage)c.voyage.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};

function beacon(g,t,flip,hit){
  var x=flip*(30+56*cos(t)),y=17*sin(t)-20;
  poly(g,'#ffe07059',[0,-30,x,y-8,x,y+8,0,-28]);
  stroke(g,0,-29,x,y,0,1.6,gold,ice);
  var red='#d34043',shade='#37658b';
  poly(g,ink,[-15,2,-7,-5,7,-4,15,2,8,5,-13,4]);
  poly(g,shade,[-12,1,-6,-5,6,-3,2,1]);
  poly(g,ice,[-7,0,-4,-24,4,-24,7,0]);
  poly(g,red,[-6.4,-5,-5.8,-10,5.8,-10,6.4,-5]);
  poly(g,red,[-5,-15,-4.5,-20,4.5,-20,5,-15]);
  poly(g,'#16254180',[2,0,1,-24,4,-24,7,0]);
  g.fillStyle=ink;g.fillRect(-1.5,-5,3,5);g.fillRect(-1,-19,2,3);
  poly(g,ink,[-8,-26,8,-26,5,-22,-5,-22]);
  g.fillStyle=gold;g.fillRect(-8,-26,16,1);
  g.fillStyle='#ffe389';g.fillRect(-4,-32,8,6);
  for(var i=-1;i<=1;i++){g.fillStyle=ink;g.fillRect(i*4-.5,-32,1,6);}
  poly(g,red,[-7,-32,0,-39,7,-32]);poly(g,'#832645',[0,-39,7,-32,2,-32]);
  oval(g,0,-29,10,10,'#ffce4538');
  B.spark(g,0,-29,5+hit*4,ice,1);
}

function wheel(g,a,turn){
  place(g,0,0,turn,1);
  oval(g,0,0,16,16,'#102548de');
  for(var j=0;j<2;j++){
    g.beginPath();
    for(var i=0;i<12;i++){
      if((i<a.n)===!!j){
        g.moveTo(-1.3,-4);g.lineTo(-.7,-16);g.lineTo(-2,-19);
        g.lineTo(0,-22);g.lineTo(2,-19);g.lineTo(.7,-16);g.lineTo(1.3,-4);
      }
      g.rotate(pi/6);
    }
    g.fillStyle=j?gold:'#b86e3f';g.fill();g.strokeStyle=ink;g.lineWidth=.55;g.stroke();
  }
  ring(g,0,0,14,14,ink,4.5);ring(g,0,0,14,14,'#975036',3);
  ring(g,0,0,15.6,15.6,gold,.85);
  for(i=0;i<12;i++){
    g.fillStyle=i<a.n?ice:ink;g.fillRect(-1,-15,2,2);
    if(i===a.n-1)B.spark(g,0,-19,4,ice,1);
    g.rotate(pi/6);
  }
  oval(g,0,0,5,5,'#713833');ring(g,0,0,4.5,4.5,gold,1.2);
  B.spark(g,0,0,a.fin?6:3.6,ice,1);g.restore();
}

function vortex(g,w,turn,mini){
  place(g,0,4,0,w/70);g.scale(1,.63);g.rotate(turn);
  for(var i=0;i<3;i++){
    g.beginPath();g.moveTo(72,-18);
    g.bezierCurveTo(70,74,-65,72,-33,-7);
    g.quadraticCurveTo(-31,26,7,22);
    g.bezierCurveTo(42,20,59,-3,53,-40);
    g.quadraticCurveTo(68,-32,63,-9);g.closePath();
    g.fillStyle='#0a427b';g.fill();g.strokeStyle=sky;g.lineWidth=2;g.stroke();
    g.beginPath();g.moveTo(72,-18);
    g.bezierCurveTo(70,74,-65,72,-33,-7);
    g.bezierCurveTo(-34,50,46,35,57,2);
    g.quadraticCurveTo(56,9,51,16);g.quadraticCurveTo(65,7,72,-18);
    g.fillStyle='#14a3b1';g.fill();
    g.strokeStyle=ice;g.lineWidth=2.4;g.stroke();
    if(!mini){
      stroke(g,48,-12,-23,28,-39,4,blue,sky);
      g.beginPath();
      for(var j=0;j<6;j++)g.rect(67-j*j*.66,9+4*j,1.6,2);
      g.fillStyle=ice;g.fill();
    }
    g.rotate(2*pi/3);
  }
  g.restore();
}

function surf(g,w,t,hit,mini){
  g.beginPath();
  var x=0,y=0;
  for(var i=0;i<=49;i++){
    var k=pi*i/24,r=w+2*sin(9*k+t*5)+1.5*cos(6*k-t*7);
    var u=r*cos(k),v=4+.56*r*sin(k);
    if(i===1)g.moveTo((u+x)/2,(v+y)/2);
    else if(i)g.quadraticCurveTo(x,y,(u+x)/2,(v+y)/2);
    x=u;y=v;
  }
  g.closePath();g.fillStyle='#10488072';g.fill();
  g.lineWidth=12+4*hit;g.strokeStyle=ink;g.stroke();
  g.lineWidth-=2;g.strokeStyle='#13a4b8';g.stroke();
  g.lineWidth=2+2*hit;g.strokeStyle=ice;g.stroke();
  if(!mini)ring(g,0,4,w-7,w*.54-3,sky,1);
}

function curl(g,w,away,h){
  for(var s=-1;s<=1;s+=2){
    place(g,s*(w-4),9,0,1);
    g.scale(away?s:-s,h);
    g.beginPath();g.moveTo(-21,4);g.bezierCurveTo(-10,-3,-15,-24,2,-24);
    g.quadraticCurveTo(14,-24,13,-13);g.bezierCurveTo(6,-20,-1,-8,14,1);
    g.quadraticCurveTo(1,13,-21,4);
    g.fillStyle=blue;g.fill();g.lineWidth=1.2;g.strokeStyle=sky;g.stroke();
    stroke(g,-16,4,2,-21,-13,6,sky,ice);
    g.beginPath();g.moveTo(-10,-13);
    g.bezierCurveTo(-8,-29,16,-29,13,-12);
    g.quadraticCurveTo(10,-17,8,-11);g.quadraticCurveTo(4,-22,1,-14);
    g.quadraticCurveTo(0,-22,-10,-13);g.fillStyle=ice;g.fill();
    g.restore();
  }
}
function water(g,a,v,t,d){
  var mini=spare(v),still=v.calmN,hit=a.n&&!still?1-sat(d*5):0;
  var u=still?0:sat(t/a.end),back=a.fin&&!still?out(d*3.6):0;
  var turn=4.6*u*u-3.3*back,z=(mini?1.1:1.38)*(still?1:out(t*7))*(1-.17*back);
  if(!still)g.globalAlpha*=ramp(t*8);
  if(a.big){
    var r=still?61:22+43*out(t*4)+17*back+3*hit;
    oval(g,0,4,r,r*.6,'#143c73a3');
    vortex(g,r,turn,mini);
    if(a.fin&&!still)surf(g,26+50*back,t,hit,mini);
  }else{
    var w=still?54:68-27*ramp(2*u)+9*ramp(4*u-3)+26*back;
    surf(g,w,still?0:t,hit,mini);
    curl(g,w,a.fin&&!still,(mini?.53:.72)+.29*hit+.34*back);
  }
  place(g,a.side*a.offset,a.base-(a.big?24:0),0,z);
  if(a.big)wheel(g,a,turn);else beacon(g,still?0:2*pi*u,-a.side,hit);
  g.restore();
}

function jewel(g,x,y,r,angle,warm,press,small){
  place(g,x,y,angle,r);
  g.scale(1+press*.25,1-press*.31);
  var col=warm?'#ffdc55':'#99e5ff',edge=warm?'#e97a24':'#4268db';
  g.lineJoin='round';
  poly(g,small===2?'transparent':col,[0,-1,.3,-.4,.98,-.29,.48,.19,.61,.84,0,.54,-.61,.84,-.48,.19,-.98,-.29,-.3,-.4]);
  g.lineWidth=.24;g.strokeStyle=ink;g.stroke();
  g.lineWidth=.1;g.strokeStyle=small?ice:edge;g.stroke();
  if(!small){
    g.beginPath();
    for(var i=0;i<5;i++){
      g.moveTo(0,-.9);g.lineTo(.28,-.37);g.lineTo(0,-.46);g.rotate(pi*.4);
    }
    g.fillStyle=edge;g.fill();
    for(i=-1;i<=1;i+=2){
      oval(g,i*.2,-.035,.075,.13-.1*press,ink);
      oval(g,i*.34,.15,.089,.055,'#ff8296');
    }
    g.beginPath();g.moveTo(-.14,.12);g.quadraticCurveTo(0,warm?.48:.29,.14,.12);g.fillStyle=ink;g.fill();
    B.spark(g,-.16,-.52,.15,ice,1);
  }
  g.restore();
}

function burst(g,a,v,d){
  if(!a.n||d>.39)return;
  var fin=a.fin,h=v.calmN?.8:out(d*4),w=(a.big?55:fin?48:36)*h+6;
  g.save();g.globalAlpha*=1-ramp((d-.14)*4);
  ring(g,0,3,w,w*.4,fin?gold:sky,2.4-h);
  if(!spare(v)&&h>0){
    jewel(g,0,0,w*.65,0,fin,1,2);
    for(var j=0;j<(fin?6:4);j++){
      var k=j%2?1:-1,b=j>>1;
      jewel(g,k*w*(1-.18*b),4+(15-21*b)*h,7-h,k*h,b===1,0,true);
    }
  }
  g.restore();
}
function comet(g,x,y,r,angle,alpha){
  if(alpha<=0)return;
  place(g,x,y,angle,r);
  g.globalAlpha*=alpha;
  poly(g,'#719cffbc',[-1,0,1,0,0,-4]);
  poly(g,'#ff9abc',[-.72,0,.72,0,0,-4]);
  poly(g,'#fff4a9',[-.36,0,.36,0,0,-4]);
  g.restore();
}
function twins(g,a,v,t,d){
  var still=v.calmN;
  burst(g,a,v,d);
  for(var i=0;i<2;i++){
    var k=i?1:-1,q=sat(i?(t-a.first)/(a.end-a.first):t/a.first),hit=a.n>i;
    if(hit&&a.n!==i+1)continue;
    var r=(i?15+7*q:17)*(still?.8:1),h=hit?out(d*4):0;
    var left=a.x*16+8-((v.cam&&v.cam.x)||0),room=k*a.sign<0?left:v.W/v.k-left;
    var span=Math.max(18,Math.min(i?49:79,room-17));
    var x=k*(still?Math.min(32,span):hit?Math.min(span,40)*h:span*(1-q*q));
    var y=still?-a.height:hit?-3-23*sin(pi*sat(d*2.4)):-3-(a.height-3)*(1-q*q);
    g.save();
    if(hit)g.globalAlpha*=1-ramp((d-.19)*4);
    if(!spare(v))comet(g,hit?0:x,hit?-3:y,r,k*.93,sat(q*2)*(1-h));
    jewel(g,x,y,r*(1-h*.36),still?0:k*(hit?.42*h:.46*(1-q)),i,hit&&!still?1-sat(d*10):0);
    g.restore();
  }
}
function skywhale(g,a,v,t,d){
  var q=sat((t-a.first)/(a.end-a.first)),still=v.calmN,stars=M.whaleStars;
  var dive=a.fin?out(d*4):0,arc=sin(pi*q),s=spare(v)?.72:.94;
  var dir=still?0:-.38+.99*q*q,x=still?-27:-36+14*q,y=still?-a.height:-15-(a.height-15)*arc-6*q;

  if(dive<1){
    place(g,x,y+(still?0:23*dive),dir,s);
    g.globalAlpha*=1-dive;
    if(a.n>=6)M.whale(g,still?.16:q);
    else for(var i=0;i<a.n;i++){
      var n=i*2;
      if(n)B.line(g,stars[n-2],stars[n-1],stars[n],stars[n+1],1.4,sky,1);
      B.spark(g,stars[n],stars[n+1],i===a.n-1?7:4,gold,1);
    }
    g.restore();
  }
  if(a.fin)burst(g,a,v,d);
  var u=still?0:sat((q-.55)/.45),rise=still?0:sin(pi*sat(d*2.5));
  if(a.n<6)jewel(g,0,still?-24:-a.height*(1-sat(t/a.first)),13,0,false,0);
  else{
    var sx=still?12:36*(1-u*u)+44*dive,sy=still?-23:-3-(a.height-3)*(1-u*u)-22*rise;
    var r=14+16*u*u;
    if(!spare(v))comet(g,a.fin?0:sx,a.fin?-3:sy,r,.63,u*(1-dive));
    jewel(g,sx,sy,r*(1-.62*dive),still?0:.34*(1-u),true,a.fin&&!still?1-sat(d*10):0);
  }
}
D.skfx.kind('seaStars',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
  var t=Math.max(0,v.gclk-a.at),d=Math.max(0,v.gclk-a.mark);
  g.save();
  try{
    g.translate(x,y);g.scale(a.sea?1:a.sign,1);
    g.globalAlpha*=a.fin?1-ramp(d*2.1):1;
    if(a.sea)water(g,a,v,t,d);
    else if(a.big)skywhale(g,a,v,t,d);
    else twins(g,a,v,t,d);
  }finally{g.restore();}
}});

M.solo.haesol.scene=function(g,p){
  for(var i=-1;i<=1;i+=2)stroke(g,p.x,p.y+4,p.x+22*i,p.y+6,-10*i,2*(1-p.tail),blue,sky);
};
M.solo.byeol.scene=function(g,p){B.spark(g,p.x,p.y-10,5,gold,1-p.tail);};
})(DS);


(function(D){
'use strict';
var G=D.gustsail={},M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,ink='#102d35',mint='#67ffc0',lime='#d3fd65',ice='#ffffd6',gold='#ffd164',red='#ed3b39';
G.start=function(c,big){
  var b=c.S.beats,t=b[b.length-1],a=c.gust={big:big,angle:c.a0,n:0,at:c.V.gclk,mark:c.V.gclk,fin:false,cancel:false};
  var range=0;
  c.tiles.forEach(function(z){
    range=Math.max(range,(z[0]-c.o[0])*cos(a.angle)+(z[1]-c.o[1])*sin(a.angle));
  });
  a.len=16*Math.min(c.S.len,range||c.S.len);
  a.total=c.S.tempo.count;
  c.dim(.58).castPose(lime).sfx('wind');
  if(!c.calm)c.pose('back',b[0],4);

  c.fx('baram_field',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:t+.85});
  c.fx('baram_leaf',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:t+.58});
};
G.strike=function(c,last){
  var a=c.gust;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([16*(x-c.o[0]),16*(y-c.o[1])]);});
  if(!c.calm)c.lunge(cos(a.angle),sin(a.angle));
  if(last)c.boom('slash').sfx('wind').shake(a.big?.28:.18).stop(a.big?.065:.04);
  else if(a.n%2)c.sfx('slash');
};
G.cancel=function(c){
  if(c.gust)c.gust.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function layer(name,z,paint){
  D.skfx.kind(name,{L:z,draw:function(g,p,f,time,v,x,y){
    var a=p.a,d=v.gclk-a.mark;
    if(a.cancel)return;
    g.save();
    try{
      g.translate(x,y);
      if(a.fin)g.globalAlpha*=1-ramp((d-(z?.22:.38))/(z?.31:.42));
      paint(g,a,v,d,v.calmN||v.lite||v.lowFx||v.fxK<1,x,y);
    }finally{g.restore();}
  }});
}

function sail(g,t,n,split,lean,small){
  var swell=2+2*sin(9*t)+n*.36,tear=out(split*3),s;
  g.fillStyle=ink;g.fillRect(-1.6,-57,3.2,63);g.fillRect(-22,-49,44,3.2);
  g.fillStyle=gold;g.fillRect(-.8,-56,1.3,60);g.fillRect(-21,-48,42,1);
  poly(g,red,[0,-57,lean*9,-58,lean*19,-55,lean*14,-54,lean*17,-50,lean*9,-53,0,-51]);
  for(s=-1;s<=1;s+=2){
    place(g,0,-46,0,1);g.scale(s,1);
    var w=20+swell+split*4,h=48-14*split,k=16*split,bow=lean*s*swell;
    g.rotate(-split*.26);
    g.beginPath();g.moveTo(tear*2,0);g.lineTo(18,0);g.quadraticCurveTo(w+3+bow,17,w,h-4);
    g.quadraticCurveTo(w-6,h+2,k,h);g.lineTo(k*.48,26);g.lineTo(k*.6,23);g.lineTo(k*.28,21);g.closePath();
    g.fillStyle=s<0?'#c32d45':red;g.fill();g.strokeStyle='#501932';g.lineWidth=1.5;g.stroke();
    g.save();g.clip();
    if(!small){
      stroke(g,13,0,w-6,h,-5-bow,10,'#ff7653','#ffb46a');
      stroke(g,0,2,18,2,2,2,gold,ice);
      stroke(g,k,h-3,w,h-7,5,2,gold,ice);
    }

    poly(g,gold,[k*.4,6,k*.4+9,16,k*.4+7,22,k*.4,30,k*.4+3,19]);
    poly(g,ice,[k*.4+3,14,k*.4+7,17,k*.4+4,22]);
    g.restore();
    if(tear)stroke(g,0,44,k*.2,42-44*tear,1,3*(1-split),gold,ice);
    g.restore();
  }
}
layer('baram_field',0,function(g,a,v,d,small,x,y){
  var calm=v.calmN,t=calm?0:v.gclk-a.at,dx=cos(a.angle),dy=sin(a.angle),L=a.len;
  var part=a.fin?(calm?1:ramp(d*2.65)):0;
  if(a.big){

    var X=x+dx*(L+7),Y=y-2+dy*(L+7),cam=v.cam||{},top=Y-(cam.y||0);
    var down=top<35&&((v.H/v.k||120)-top>top);
    var height=down?(v.H/v.k||120)-top:top;
    var left=X-(cam.x||0),right=(v.W/v.k||176)-left;
    var scale=Math.max(.46,Math.min(1,(height-3)/58,Math.min(left,right)/32));
    place(g,X-x,Y-y,0,scale);
    g.scale(1,(down?-1:1)*(calm?1:.1+.9*out(t*5)));
    sail(g,t,a.n,part,dx<0?-1:1,small);g.restore();
  }
  g.rotate(a.angle);

  var count=small?6:12;
  for(var j=0;j<(small?2:3);j++){
    g.beginPath();
    for(var s=-1;s<=1;s+=2)for(var i=0;i<count;i++){
      var f=(i+.42)/count,u=5+f*(L-6)+2*sin(14*i+j),r=s*(8+1.2*j+sin(i*9+s)*2);
      var q=calm?.6:sat(1-Math.abs((d*(a.big?14:8)-f-.07*j)*1.6));
      var b=calm?1:out(t*6-f*.92),h=(10+5*sin(11*i+s+j)+j*2)*(1-q*.77)*b;
      g.moveTo(u,r);g.quadraticCurveTo(u+3,r+s*h*.9,u+(7+9*q)*b,r+s*h);
      g.quadraticCurveTo(u+6,r+s*h*.62,u+3,r);
    }
    g.fillStyle=j===0?ink:j===2||small?lime:'#209976';g.fill();
  }
  if(!a.big&&a.fin&&!calm){

    for(i=0;i<6;i+=small?2:1){
      var bloom=out(d*3.8-.14*i),px=12+(L-18)*i/6,py=(i%2?1:-1)*(19+4*sin(i));
      place(g,px,py,i,bloom);poly(g,ice,[-5,0,-2,-1,-2,-4,0,-2,3,-4,2,-1,5,1,2,1,1,5,-1,2,-4,3,-2,0]);
      P.oval(g,0,0,1.6,1.6,gold);g.restore();
    }
  }
});
layer('baram_leaf',1,function(g,a,v,d,small){
  var calm=v.calmN,last=a.fin,L=a.len,sign=a.n%2?-1:1;
  var pull=a.n/a.total,q=calm?0:last?ramp((d-.14)*3.2):ramp((d-.017)*(a.big?14:7.7));
  var tip=a.n?L+(last?16:2+6*pull)-q*(last?L*.52:L*.62):23;
  var side=last||calm?0:sign*(2+2*q),size=last?(a.big?1.34:1.15):.7+.34*pull;
  var socket=Math.max(3,tip-22*size);
  place(g,0,-2,a.angle,1);g.translate(0,side);
  if(a.n&&!calm){
    stroke(g,1,0,L+10,-side,sign*(7+6*q),last?10:5,'#46ffb975',mint);
    stroke(g,4,0,tip,0,0,4,ink,ice);
  }
  g.fillStyle=ink;g.fillRect(3,-1.7,socket-3,3.4);
  g.fillStyle=gold;g.fillRect(3,-.9,socket-3,1.2);
  place(g,socket,0,0,size);
  if(!small)stroke(g,1,0,-20,sign*(7-11*q),-12*sign,4,red,gold);
  poly(g,ink,[-3,-3,0,-3,5,-7,12,-5,24,0,12,5,5,7,0,3,-3,3]);
  poly(g,mint,[0,0,5,-5.7,12,-4,22,0,10,4,4,5]);
  poly(g,'#08745d',[0,0,20,0,5,5]);
  poly(g,ice,[0,0,7,-5,5,-1,13,-3,10,-.7,24,0,7,1]);
  g.fillStyle=gold;g.fillRect(-2,-3,3,6);
  g.restore();g.restore();
  if(!a.n)return;
  var r=last?11:5+3*pull;
  g.globalAlpha*=1-ramp(d/(last?.32:.14));
  g.beginPath();
  for(var i=0;i<a.hits.length;i++){
    var x=a.hits[i][0],y=a.hits[i][1]-2;
    g.moveTo(x-r,y);g.lineTo(x-1.8,y-1.3);g.lineTo(x-sign*3,y-r);
    g.lineTo(x+1.7,y-1);g.lineTo(x+r,y);g.lineTo(x+1.5,y+1);g.lineTo(x+sign*3,y+r);g.lineTo(x-1.8,y+1);
  }
  g.fillStyle=last?ice:lime;g.fill();
});

M.solo.baram.scene=function(g,p){
  place(g,p.x,p.y,p.a,1);
  for(var s=-1;s<=1;s+=2)stroke(g,-10,7*s,15,2*s,s*(9+5*p.pulse),2,ink,mint);
  g.restore();
};
})(DS);


(function(D){
'use strict';
var R=D.moonride={},M=D.ultMotion,P=M.pen,B=D.stellar.brush,sat=B.sat;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var min=Math.min,max=Math.max,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#11214e',deep='#23458d',blue='#447ce7',ice='#83e5ff',white='#f4fcff',gold='#ffc454',cream='#fff7c6';
function small(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;}
function paint(k,L,fn){
  D.skfx.kind(k,{L:L,draw:function(g,p,f,time,v,x,y){
    if(p.a.cancel||!M.visibleCaster(v,p.a))return;
    g.save();
    try{g.translate(x,y);fn(g,p.a,v,f,p);}finally{g.restore();}
  }});
}
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-.2*r,y-.23*r,x,y-r*1.58,x+.2*r,y-.23*r,x+r,y,x+.2*r,y+.23*r,x,y+1.58*r,x-.2*r,y+.23*r]);
}
function ripple(g,x,y,r,c){
  g.beginPath();g.ellipse(x,y,r,r*.32,0,0,pi*2);g.strokeStyle=c;g.lineWidth=.94;g.stroke();
}
function disk(g,r,phase,lite){
  if(!lite)B.glow(g,0,0,r*1.68,phase===1?gold:ice,.61);
  oval(g,0,0,r+1.15,r+1.15,ice);oval(g,0,0,r,r,ink);
  var w=(1-2*phase)*r;
  g.save();g.beginPath();g.arc(0,0,r,-pi/2,pi/2);
  g.ellipse(0,0,Math.abs(w),r,0,pi/2,-pi/2,w>=0);
  g.closePath();g.fillStyle=phase>.5?cream:white;g.fill();g.clip();
  if(!lite){
    oval(g,.63*r,-.37*r,.15*r,.15*r,'#eca86066');
    oval(g,.45*r,-.58*r,.07*r,.07*r,'#eca86066');
    oval(g,-.52*r,-.3*r,.17*r,.17*r,'#eca86066');
    stroke(g,-r,.26*r,r,.14*r,3,2,'#ffc4546e',white);
  }
  g.restore();
}

function legs(g,k,far){
  var c=far?'#73a5dc':white,l=far?deep:'#9fcdf9';
  for(var s=-1;s<=1;s+=2){
    var reach=sin(k+s*.8),lift=cos(k+s*.8),x=s*11,y=-12;
    var knee=x+s*(5+5*reach+2*lift),foot=x+s*(3+13*reach),h=lift*3;
    poly(g,ink,[x-4,y-3,knee-2,-6+h,foot-2,2+h,foot+3,2+h,knee+2,-6+h,x+4,y-3]);
    poly(g,c,[x-3,y-4,knee-1.36,-6+h,foot-1,1+h,foot+1,1+h,knee+1,-6+h,x+3,y-4]);
    poly(g,l,[foot-1.6,0+h,foot+1.3,0+h,foot+3,3+h,foot-2,3+h]);
    poly(g,ink,[foot-2,2+h,foot+3,2+h,foot+3,3.5+h,foot-2,3.5+h]);
  }
}
function lantern(g,x,y,r){
  place(g,x,y,0,r);
  oval(g,0,0,6,6,'#ffb53359');
  oval(g,0,0,3.5,4.5,'#ec803a');oval(g,0,-.5,2.4,3.5,cream);
  g.fillStyle=gold;g.fillRect(-2,-5,4,1.7);g.fillRect(-2,3.2,4,1.4);
  g.restore();
}
function rider(g,k,jump,thrust,lite){
  var wave=sin(k),bob=1.8*wave,sh='#b6daff';
  legs(g,k+1.62,true);
  stroke(g,-13,-17,-43,-11+5*wave,8,11,deep,ice);
  stroke(g,-13,-16,-41,-16+6*wave,6,6,blue,white);
  legs(g,k,false);
  place(g,0,bob*.35,-.12*jump,1);
  g.lineJoin='round';g.strokeStyle=ink;g.lineWidth=2;
  g.beginPath();g.moveTo(-15,-9);g.bezierCurveTo(-26,-24,-10,-23,4,-21);
  g.quadraticCurveTo(11,-21,16,-34);g.lineTo(18,-39);g.lineTo(21,-35);
  g.lineTo(25,-37);g.lineTo(24,-33);g.lineTo(34,-26);g.lineTo(32,-22);
  g.lineTo(23,-25);g.bezierCurveTo(17,-7,12,-4,3,-7);
  g.lineTo(-11,-8);g.closePath();g.stroke();g.fillStyle=white;g.fill();
  poly(g,sh,[-16,-11,-10,-15,9,-13,17,-17,23,-26,20,-17,13,-8,6,-7,-11,-9]);
  poly(g,deep,[18,-34,11,-32,2,-23,-4,-25,-10,-18,7,-19,15,-26]);
  stroke(g,18,-34,-10,-26,6,5,blue,ice);
  poly(g,ink,[30,-26,34,-26,32,-22,29,-23]);oval(g,24,-30,1.2,1,ink);
  stroke(g,21,-34,28,-24,-2,2.4,blue,ice);
  stroke(g,26,-25,11,-11,-2,2,deep,gold);
  poly(g,ink,[-14,-21,6,-21,3,-9,-7,-5,-14,-11]);
  poly(g,blue,[-13,-20,5,-20,2,-10,-7,-7,-13,-11]);
  stroke(g,-13,-11,2,-10,5,2.5,gold,cream);

  place(g,-3,-21,.14+.14*thrust-.19*jump,1);
  stroke(g,0,-14,-31,-11+6*wave,-10,7,blue,ice);
  stroke(g,0,-13,-39,-7+4*wave,9,4,deep,white);
  poly(g,ink,[-5,-14,4,-17,8,-12,2,-1,8,3,2,11,5,14,-3,13,-2,6,-6,0]);
  poly(g,blue,[-4,-14,4,-16,6,-11,1,-2,-5,-1]);
  poly(g,white,[-2,-15,3,-8,6,-15,3,-18]);
  stroke(g,-5,-1,3,-2,2,2.5,gold,cream);
  oval(g,2,-21,6.5,7.5,ink);oval(g,4,-20,4.1,5,'#ffc186');
  poly(g,deep,[-5,-23,-7,-27,4,-29,9,-23,4,-24,-1,-18]);
  poly(g,ink,[6,-21,8,-22,7,-19,6,-19]);
  stroke(g,-4,-23,9,-24,-1,2,blue,ice);
  stroke(g,0,-30,11,-31,11,4.5,gold,cream);
  var angle=-1.03+.64*thrust;
  stroke(g,4,-13,12,-11,2,5,deep,ice);
  place(g,11,-12,angle,1);
  poly(g,ink,[-23,-1.4,24,-1.4,24,1.4,-23,1.4]);
  g.fillStyle=ice;g.fillRect(-22,-1,46,.9);
  stroke(g,21,-10,21,10,-17,7,gold,cream);
  g.restore();
  if(!lite){
    var x=11+17*cos(angle),y=-12+17*sin(angle);
    stroke(g,x,y,x-5,y+7,1,1.5,gold,cream);
    lantern(g,x-5,y+10,.74);
  }
  g.restore();g.restore();
}
R.start=function(c,big){
  var origin=c.e.from||[c.ux,c.uy],tiles=c.tiles,last=tiles[tiles.length-1]||origin;
  var dx=last[0]-origin[0],dy=last[1]-origin[1];
  var beats=c.S.beats,end=beats[beats.length-1];
  var a=c.moon={id:c.u.id,x:origin[0],y:origin[1],dx:16*dx,dy:16*dy,sign:dx?Math.sign(dx):c.u.face<0?-1:1,
    at:c.V.gclk,mark:c.V.gclk,end:end,n:0,big:big,fin:false,cancel:false};
  c.dim(end+.24).castPose(ice).sfx('leap');
  a.cast=c.v&&c.v.cast;
  c.fx('moonRoad',{x:a.x,y:a.y,x1:last[0],y1:last[1],a:a,dur:end+.57});
  c.fx('moonRider',{x:a.x,y:a.y,x1:last[0],y1:last[1],a:a,dur:end+.47});
};
R.cancel=function(c){
  if(!c.moon)return;
  c.moon.cancel=true;M.cancelPose(c,c.moon);
};
R.step=function(c,last){
  var a=c.moon,hits=[];
  a.n++;a.fin=last;a.mark=c.V.gclk;
  c.hits(function(x,y,i,u){if(!u.veil)hits.push([(x-a.x)*16,(y-a.y)*16]);});
  if(hits.length)c.fx('moonEdge',{x:a.x,y:a.y,x1:a.x+hits[0][0]/16,y1:a.y+hits[0][1]/16,
    a:a,hits:hits,n:a.n,last:last,dur:last?.33:max(.145,c.V.gdt+.03)});
  if(!last){c.sfx(a.n%2?'step':'swoosh');return;}

  a.land=[(c.u.x-a.x)*16,(c.u.y-a.y)*16];
  c.boom(a.big?'slam':'slash').shake(a.big?.31:.18).stop(.05);
  if(a.big&&!c.calm&&!(c.V.fxK<1)){
    (c.V.scenes||[]).forEach(function(p){
      if(p.qid===c.qid&&p.caster===c.u.id&&p.sk===c.e.sk)p.moonEnd=[c.u.x*16+8,c.u.y*16+8];
    });
    c.fx('moonGuide',{x:a.x,y:a.y,x1:c.u.x,y1:c.u.y,a:a,qid:c.qid,dur:1.07});
  }
};

function leap(a,v){
  var q=sat((v.gclk-a.at)/a.end),big=a.big,dt=v.gclk-a.mark;
  var pull=big?35:23,t=sat((q-(big?.52:.24))/(big?.48:.76)),land=a.fin?sat(dt/(big?.23:.17)):0;
  var air=big?.7*t+.3*land:.55*t+.45*land;
  var x=-a.sign*pull*(1-t)+a.dx*.13*t,y=a.dy*.13*t;
  if(a.land){x+=(a.land[0]-x)*land;y+=(a.land[1]-y)*land;}
  var h=4*air*(1-air);
  return {x:x,y:y,h:h,tilt:big?-.23*sin(pi*t)+.22*sin(pi*land):-.08*h,land:land};
}
paint('moonRoad',0,function(g,a,v,f){
  var lite=small(v),calm=v.calmN,q=calm?1:out((v.gclk-a.at)/a.end*1.7);
  g.globalAlpha*=P.fade(f,.08,.6);
  place(g,0,6,Math.atan2(a.dy,a.dx),1);
  var d=Math.hypot(a.dx,a.dy)*q;
  stroke(g,-7,0,d+8,0,0,15,'#1d478cbf','#4f98eab8');
  stroke(g,-8,1,d+7,1,1,6,'#2074bfaa',ice);
  stroke(g,-5,2,d+6,0,1,2.2,ice,a.big&&a.fin?gold:white);
  if(!lite)for(var i=-1;i<=1;i+=2){
    stroke(g,-5,i*3,d+5,i*4,i*11,1.5,blue,white);
    for(var j=0;j<5;j++){
      var x=d*((j+f)*.19),y=i*(6+sin(f*18+j*1.7)*2);
      star(g,x,y,1.2+j%2,cream);
    }
  }
  g.restore();
  var pos=leap(a,v),w=[pos.x,pos.y];
  var q1=sat((v.gclk-a.mark)*3.9);
  if(calm&&a.land)w=a.land;
  if(a.fin||!calm)ripple(g,w[0],w[1]+7,calm?13:5+16*q1,a.fin?gold:ice);
  if(!lite&&a.fin){

    stroke(g,0,16,a.dx,a.dy+16,0,3,deep,ice);
    for(i=1;i<=a.n;i++){
      var u=(i-.5)/a.n,b=sat(q1*1.65-u*.6);
      if(b<=0)continue;
      place(g,a.dx*u,a.dy*u+16,0,b);g.scale(-a.sign,1);
      disk(g,a.big?4+i*.45:6,a.big?i/5:.5,true);g.restore();
    }
  }
  if(!lite&&a.n){
    for(i=-1;i<=1;i+=2){
      var sx=w[0]+i*(8+10*q1),sy=w[1]+7-(i===1?12:8)*sin(pi*q1);
      stroke(g,w[0]+i*6,w[1]+7,sx,sy,5*i,3*(1-q1),ice,white);
      star(g,sx,sy,2*(1-q1),white);
    }
  }
});
paint('moonRider',1,function(g,a,v,f){
  var lite=small(v),calm=v.calmN,dt=v.gclk-a.mark,t=v.gclk-a.at;
  var pos=leap(a,v),w=v.vu[a.id],hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var h=calm?0:pos.h,phase=a.big?[.18,.28,.42,.60,.78,1][a.n]:.5;
  var z=lite?.69:a.big?.91:.83;
  var cam=v.cam||{},left=(cam.x||0)-a.x*16-8,top=(cam.y||0)-a.y*16-8;
  var width=v.W/v.k||176,height=v.H/v.k||124;
  var k=calm?0:t*(a.big?21:26),thrust=calm?.72:a.fin?1-pos.land*.3:.42+.31*sin(k)+.27*sat(1-dt*8);
  var r=(a.big?31:22)*(lite?.8:1),mx=max(left+r+2,min(left+width-r-2,-a.sign*(a.big?31:23)));
  var my=max(top+r+6,min(top+height-r-2,-39));
  g.globalAlpha*=P.fade(f,.09,.77);
  place(g,mx,my,0,1);g.scale(-a.sign,1);
  disk(g,r,phase,lite);
  if(!lite){
    star(g,-r,-r*.5,2.5+sin(k*.4),white);
    star(g,r*.84,-r*.72,3+sin(k*.5),cream);
  }
  g.restore();
  if(calm||a.fin&&(w.lunge||w.cast&&w.cast!==a.cast))return;

  var lift=a.big?31:12;
  z=min(z,max(.74,(-top-lift-7)/62));
  var x=pos.x-a.sign*hit*5,y=pos.y-2-min(lift,max(0,-top-7-62*z))*h;
  var cx=max(left+44*z,min(left+width-44*z,x)),cy=max(top+62*z+5,min(top+height-8,y));
  if(!lite){
    var dx=cx-mx,arc=min(a.big?31:12,max(0,dx*a.sign*.52)),mid=(my+r+cy)*.5-arc;
    g.save();g.globalAlpha*=min(1,1.2*h+.85*pos.land);
    g.beginPath();g.moveTo(mx,my+r);
    g.quadraticCurveTo(mx+.5*dx,mid,cx,cy);
    g.quadraticCurveTo(mx+.5*dx,mid+18,mx,my+r);
    g.fillStyle=a.big?cream:ice;g.strokeStyle=deep;g.lineWidth=2.6;g.stroke();g.fill();
    g.beginPath();g.moveTo(mx,my+r+3);g.quadraticCurveTo(mx+.5*dx,mid+24,cx,cy+3);
    g.lineWidth=1.4;g.strokeStyle=ice;g.stroke();g.restore();
  }
  place(g,cx,cy,0,z);g.scale(a.sign,1);g.rotate(pos.tilt-.14*hit);
  rider(g,k,h,thrust-.55*hit,lite);
  g.restore();
});
paint('moonEdge',1,function(g,a,v,f,p){
  var lite=small(v),u=v.calmN?.5:out(f*1.55),side=p.n%2?1:-1;
  g.globalAlpha*=1-ramp((f-.27)/.73);
  for(var i=0;i<p.hits.length;i++){
    var pt=p.hits[i],r=p.last?(a.big?18:15):8;
    place(g,pt[0],pt[1],Math.atan2(a.dy,a.dx)+side*.48,1);
    if(!lite)stroke(g,-r*.8,-r,r*.25,r,p.last?-16:-8,p.last?10:5,ink,blue);
    stroke(g,-r*.8,-r,r*.25,r,p.last?-16:-8,p.last?6:3,p.last?gold:ice,white);
    star(g,2,-r+2*r*u,p.last?4:2.6,p.last?cream:white);
    if(p.last&&!lite){
      stroke(g,1,0,6*u,-12*u,2,2.2*(1-f),gold,white);
      stroke(g,1,0,12*u,-5*u,-3,1.4*(1-f),ice,white);
    }
    g.restore();
  }
});

var solo=M.solo.dalma,back=solo.draw;
solo.delay=.24;solo.span=.83;
solo.scene=function(g,p){
  var w=p.aw?8:6,x=p.x,y=p.y+6;
  for(var i=-1;i<=1;i+=2)stroke(g,x-i*w,y,x+i*w,y,i*4,1.7,blue,cream);
};
solo.draw=function(g,p,t){
  var end=p.moonEnd||[p.x,p.y];
  back(g,{from:p.from,tx:end[0],ty:end[1]},t);
};

paint('moonGuide',1,function(g,a,v,f,p){
  if(!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var t=sat((f*1.07-solo.delay)/solo.span),u=1-ramp(t);
  g.globalAlpha*=P.fade(t,.12,.8);
  lantern(g,a.land[0]*u,a.land[1]*u-9-sin(t*pi)*15,1.3);
});
})(DS);


(function(D){
'use strict';
var T=D.gatewatch={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin,ink='#161933',deep='#22385b',blue='#427aa1',sky='#8dd9e9';
var bronze='#994c28',gold='#ffbe4d',warm='#fff1b4',chili='#d83c28',stone='#b3a48a';
var stamp=P.stamps(true);

function read(c,events,i){
  if(!events[i].last)return;
  var a=c.watch,e,w;
  for(i++;i<events.length&&!M.beatBoundary(events[i].t);i++){
    e=events[i];w=c.V.vu[e.id];
    if(e.t!=='buff'||e.s!=='shd'||!w||w.u.side!==c.u.side||!M.lastBuff(events,i))continue;
    a.wards.push(e.id);a.shields.push(w.u.buffs.shd);
  }
}
T.start=function(c,big){
  var b=c.S.beats,v=c.V,end=b[b.length-1];
  c.dim(.51).castPose(gold).sfx('ready');
  var a=M.bindCast(c,'watch',read,{big:big,n:0,fin:false,cancel:false,marks:[],mark:v.gclk,end:end,first:b[0],
    x:c.ux,y:c.uy,hits:[],wards:[],shields:[],sim:v.sim});
  var py=a.y*16+8-((v.cam&&v.cam.y)||0);
  a.low=py<52;
  a.height=a.low?1.21:Math.min(1.48,(py-14)/40);
  M.windup(c,'sink',b[0],3);
  c.fx('gatewatch',{x:a.x,y:a.y,dur:end+.61,a:a});
};
T.tap=function(c,last){
  var a=c.watch,v=c.V;
  a.n++;a.fin=last;a.mark=v.gclk;a.marks.push(a.mark);a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  if(!last){
    c.sfx(a.big?'shield':'slam');
    if(!a.big&&!c.calm)c.shake(.14).stop(.03);
    return;
  }
  c.boom('slam').light(c.ux,c.uy,27,warm,.48,.24);
  if(!c.calm)c.shake(a.big?.3:.22).stop(.055);
};
T.cancel=function(c){
  if(c.watch)c.watch.cancel=true;
  M.cancelCast(c);
};
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function seal(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,ink,[-1,0,0,-1.28,1,0,0,1.28]);
  poly(g,gold,[-.84,0,0,-1.08,.84,0,0,1.08]);
  poly(g,warm,[-.84,0,0,-1.08,0,0]);
  poly(g,bronze,[0,0,.84,0,0,1.08]);
  poly(g,deep,[-.4,0,0,-.52,.4,0,0,.52]);g.restore();
}

function door(g,s,q,age,small){
  var open=1-q,edge=4*open;
  g.save();g.scale(s,1);g.translate(33,0);
  poly(g,ink,[0,0,4,-2,4,-34,0,-32]);
  box(g,deep,-4,-36,7,37);box(g,stone,-3,-35,3,35);box(g,warm,-4,-36,8,2);
  box(g,ink,-5,-3,10,5);box(g,blue,-4,-2,8,2);

  var recoil=small||age<0?0:1.8*sin(pi*sat(age/.13));
  var face=.45-1.45*q;
  if(edge)box(g,deep,33*face-edge*.5,open*6-32,edge,32);
  g.transform(face,open*.19,0,1,recoil,0);
  box(g,ink,0,-32,33,32);box(g,'#605764',1,-31,31,30);
  for(var i=0;i<5;i++){
    var y=-30+i*6,w=i%2?10:19;
    box(g,stone,2,y,w,5);box(g,'#8a8593',w+3,y,28-w,5);
    box(g,'#e6cf9d',2,y,w,1);
    if(!small)box(g,'#d4bf9b',w+3,y,28-w,1);
  }
  box(g,ink,30,-32,3,32);box(g,gold,30,-31,1,30);
  for(i=0;i<2;i++){
    y=i?-11:-27;
    poly(g,ink,[0,y,24,y,29,y+3,24,y+6,0,y+6]);
    box(g,blue,0,y+1,24,1);box(g,deep,0,y+2,24,3);
    for(var j=3;j<27;j+=7)box(g,gold,j-1,y+2,2,2);
  }
  seal(g,22,-20,4.8);
  var swing=small||age<0?0:sin(34*age)*Math.max(0,1-age*4);
  place(g,22,-20,swing*.76,1);
  oval(g,0,4,4.7,5,ink);oval(g,0,4,3.8,4.1,gold);oval(g,0,4,2.5,2.7,deep);
  box(g,warm,-2,6,4,1);g.restore();

  if(s===1){
    oval(g,9,-5,5,5,ink);box(g,ink,4,-5,10,5);
    if(age>=0){box(g,gold,6,-7,1.8,2);box(g,gold,10,-7,1.8,2);}
  }
  g.restore();
}
function gate(g,a,t,d,calm,small){
  g.save();g.translate(0,a.low?54:-8);g.scale(1.4,a.height);
  box(g,ink,-37,-35,74,4);box(g,stone,-36,-34,72,2);
  for(var j=-3;j<=3;j++){
    box(g,ink,j*10-3,-39,6,5);box(g,stone,j*10-2,-38,4,4);
    box(g,warm,j*10-2,-38,4,1);
  }
  for(var i=0;i<2;i++){
    var s=i?-1:1,age=a.n>i?t-(a.marks[i]-a.at):-1;
    var q=age>=0?1:calm?0:.93*Math.pow(sat(1+(t-(i?a.end:a.first))/.27),2);
    door(g,s,q,age,small);
    if(age>=0&&age<.24){
      B.spark(g,0,-23+i*9,8,warm,1-age/.24);

      if(!small){
        var u=out(age/.24);
        g.save();g.scale(s,1);g.globalAlpha*=1-ramp(age/.24);
        poly(g,stone,[28,1,38,-5,39,-2,41+13*u,-6*u,46,0,53+10*u,2,34,3]);
        stroke(g,25,0,52+6*u,-4*u,4,3,bronze,warm);
        g.restore();
      }
    }
  }
  if(a.fin){
    var x=calm?0:19*(1-out(d*8));
    if(!small)box(g,warm,-1,-31,2,30*(1-out(d*4)));
    box(g,ink,-18+x,-13,36,5);box(g,gold,-17+x,-12,34,3);box(g,warm,-16+x,-12,32,1);
    seal(g,x,-11,5);
  }
  g.restore();
}
function shield(g,k){stamp(g,k?'guard':'ward',-13,-12,26,25,plate,k);}
function plate(g,k){
  poly(g,ink,[-12,-7,0,-11,12,-7,11,4,6,9,0,12,-6,9,-11,4]);
  poly(g,gold,[-11,-6,0,-10,11,-6,10,4,0,11,-10,4]);
  poly(g,deep,[-9,-5,0,-8,9,-5,8,3,0,9,-8,3]);
  poly(g,blue,[-9,-5,0,-8,0,9,-8,3]);
  poly(g,sky,[-9,-5,0,-8,-6,-4,-8,3]);
  if(k)seal(g,0,0,5);
}

function fort(g,x,y,h,w){
  if(h<.1)return;
  g.save();g.translate(x,y);g.scale(w/20,h/20);
  stamp(g,'fort',-11,-25,22,26,brick);g.restore();
}
function brick(g){
  box(g,ink,-11,-21,22,22);box(g,stone,-10,-20,20,20);
  box(g,'#7a7886',4,-20,6,20);
  for(var k=0;k<3;k++){
    var b=-18+k*6;
    box(g,deep,-10,b,20,1);box(g,'#f4dfb1',-10,b+1,14,1);
    box(g,deep,k%2?-5:1,b,1,6);
    var x0=k*8-10;
    box(g,ink,x0-1,-25,6,5);box(g,stone,x0,-24,4,5);box(g,warm,x0,-24,4,1);
  }
  box(g,ink,-2,-16,4,7);box(g,gold,-1,-15,1,5);
}
function rampart(g,a,t,d,calm){
  for(var i=0;i<5&&i<a.n;i++){
    var j=Math.ceil(i/2)*(i%2?1:-1),u=calm?1:out((t-a.marks[i]+a.at)*6);
    fort(g,j*24,(a.low?48:-17)+5*j*j,23*u,24);
  }
  for(var s=-1;s<=1;s+=2){
    if(a.n<(s>0?4:5))continue;
    var age=t-a.marks[s>0?3:4]+a.at;
    for(i=0;i<3;i++){
      var rise=calm?1:out((age-.08*i)*6);
      fort(g,s*(56-i*3),(a.low?53:2)+i*10+12*rise,(i===2?26:15)*rise,18);
    }
    if(!a.fin)continue;
    for(i=0;i<2;i++){
      var q=calm?1:out((d-.036*i)*7);
      fort(g,s*(31-20*i+(1-q)*9),(a.low?75:40)+4*i,16*q,21);
    }
  }
}
function portrait(g,index){
  var small=index>=5,i=index%5;
  var hair=['#302032','#d8d0c9','#883d27','#382634','#543024'][i];
  var c=i%2?blue:chili;
  if(i===2||i===3)oval(g,-3,-24,3,3,hair);
  oval(g,0,-19,6,6,ink);oval(g,0,-19,5.2,5.2,hair);
  poly(g,'#ffd3a4',[-4,-20,2,-21,4,-19,4,-15,0,-13,-4,-15]);
  box(g,ink,-3,-19,1.5,2);box(g,ink,1.5,-19,1.5,2);
  if(i!==1){
    box(g,c,-5,-22,10,2);
    if(!small)poly(g,c,[-4,-21,-10,-24,-8,-21,-13,-19,-5,-20]);
  }
}

function wall(g,a,t,d,calm,small){
  rampart(g,a,t,d,calm);
  var lift=calm||a.fin?0:sin(pi*sat((t-a.end+.36)/.36));
  for(var i=0;i<5;i++){
    var side=i%2?1:-1,j=Math.ceil(i/2)*side,age=i<a.n?t-(a.marks[i]-a.at):-1;
    var y=(a.low?47:-19)+4*j*j;
    var x=j*24;
    if(age<0){
      if(!small){
        stroke(g,x-8,y,x+8,y,2,2,bronze,gold);
        var draw=out((t-i*.055)*4);
        if(draw){
          place(g,x,y-7*draw,0,draw*.72);
          g.globalAlpha*=.38;
          poly(g,deep,[-11,-5,0,-10,11,-5,9,5,0,11,-9,5]);
          stroke(g,-11,-5,0,-10,0,2,bronze,gold);stroke(g,0,-10,11,-5,0,2,bronze,gold);
          g.restore();
        }
      }
      continue;
    }
    var hit=calm?0:1-sat(age/.2),move=hit*hit,fling=a.fin&&!calm?sin(pi*sat(d*4)):0;
    place(g,x+side*move*5,y-8*lift,0,1.12);
    oval(g,0,0,10,2,ink);
    box(g,ink,-6,-6,4,6);box(g,ink,2,-6,4,6);
    g.translate(0,2*hit+2*fling);
    box(g,deep,-5,-18,10,14);box(g,blue,-11,-13,22,3);
    g.translate(0,-3+lift*2);
    stamp(g,(small?'head':'band')+i,-14,-29,22,17,portrait,small?i+5:i);
    g.translate(0,3-lift*2);
    place(g,0,-8-3*lift,side*move*.6-j*.08,.89+.08*fling);
    shield(g,true);g.restore();
    if(!small){
      box(g,warm,-10,-10,2,3);box(g,warm,8,-10,2,3);
    }
    if(hit)B.spark(g,side*8,-10,8,warm,hit);
    g.restore();
  }
}
D.skfx.kind('gatewatch',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a,t=v.gclk-a.at,d=v.gclk-a.mark,small=v.lite||v.lowFx||v.calmN||v.fxK<1;
  if(a.cancel||v.sim.result)return;
  g.save();
  try{
    g.translate(x,y);
    var u=out(d/.38),i;
    g.save();
    g.globalAlpha*=out(t*8)*(a.fin?1-ramp((d-.19)/.31):1);
    if(a.big)wall(g,a,t,d,v.calmN,small);
    else gate(g,a,t,d,v.calmN,small);
    g.restore();
    if(a.n&&d<.32){
      var r=13+(v.calmN?15:u*21);
      g.save();g.globalAlpha*=.84*(1-ramp(d/.32));
      g.beginPath();g.moveTo(-r,0);g.lineTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.closePath();
      g.lineWidth=a.fin?3:1.6;g.strokeStyle=gold;g.stroke();
      if(a.fin&&!small){
        for(i=0;i<8;i++){
          place(g,0,0,i*pi/4,1);
          poly(g,warm,[r-10,0,r,-2,r+7,0,r,2]);g.restore();
        }
      }
      g.restore();
      for(i=0;i<a.hits.length;i++){
        var h=a.hits[i];
        B.spark(g,h[0]+5,h[1]+4,a.fin?11:6,warm,1-ramp(d/.24));
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.34)/.23);
    for(i=0;i<a.wards.length;i++){
      var z=v.vu[a.wards[i]];
      if(!z||z.u.dead||z.gone||z.u.veil||!a.shields[i]||z.u.buffs.shd!==a.shields[i])continue;
      var dx=(z.x-a.x)*16,dy=(z.y-a.y)*16+4;
      if(!small)stroke(g,0,2,dx*u,dy*u,6*(1-u),1.8,bronze,warm);
      place(g,dx,dy,0,v.calmN?.62:.4+.35*out(d/.13));
      shield(g,false);g.restore();
    }
  }finally{g.restore();}
}});

T.flags=function(g,p,t){
  var a=p.watch;
  if(!a||a.sim.result||a.cancel)return;
  var x=a.x*16+8,y=a.y*16+8+(a.low?48:8);
  for(var s=-1;s<=1;s+=2){
    place(g,x+s*49,y+5,0,out(t*6));
    g.scale(s,1);
    var w=sin(t*14);
    box(g,ink,-1,-26,2,24);box(g,gold,-1,-25,1,23);
    poly(g,ink,[0,-24,15,-24+w*2,11,-18,16,-12+w*3,0,-12]);
    poly(g,chili,[0,-23,13,-23+w*2,9,-18,14,-13+w*3,0,-13]);
    seal(g,5,-18,3);B.spark(g,0,-26,4,warm,1-t);g.restore();
  }
};
M.solo.seongdol.floor=0;
M.solo.seongdol.scene=function(g,p){
  if(!p.watch||p.watch.sim.result)return;
  for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y+5,p.x+s*(12+6*p.pulse),p.y-2,5,2,bronze,warm);
};
})(DS);

;document.getElementById('firstLight').parts++;
