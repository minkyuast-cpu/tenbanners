// 홍길동과 심청. 시계로는 준비 자세만 잡는다. 실제 박자가 올 때만 칼을 뽑고 꽃잎을 연다.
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
// 기본 타격과 사이사이의 타격을 같은 순서로 센다. 계승 기술도 원 주인의 박자를 쓴다.
T.start=function(c,big,sign,girl){
  var beats=c.S.beats,end=beats[beats.length-1],a=c.story={big:big,sign:sign,girl:girl,
    at:c.V.gclk,mark:c.V.gclk,n:0,end:end,fin:false,cancel:false};
  if(girl){
    // 사람이 몰린 쪽을 피해 배와 꽃을 띄운다. 좁은 화면에서도 정수리까지 들어갈 자리만 고른다.
    var v=c.V,cam=v.cam||{},cx=c.ux*16+8,cy=c.uy*16+8;
    var w=v.W/v.k||176,h=v.H/v.k||122;
    a.zoom=Math.min(1,w/156,h/76);
    var left=(cam.x||0)+76*a.zoom,right=(cam.x||0)+w-76*a.zoom;
    var preferred=0;
    c.who(true,function(x,y){if(y<=c.uy&&x!==c.ux)preferred+=x<c.ux?1:-1;});
    a.dx=Math.max(left,Math.min(right,cx+30*(preferred?Math.sign(preferred):sign)))-cx;
    // 돛 끝과 뛰어오른 머리까지 담는다. 본편에선 병사들의 머리 위로, 짧은 도감에선 빈 쪽으로.
    var above=cy-(cam.y||0);
    a.dy=Math.max(54*a.zoom-above,Math.min(h-18*a.zoom-above,above<55?26:-58));
    a.origin=[cx+a.dx,cy+a.dy];
    c.dim(.46).castPose(sky).pose('rise',.4,4).sfx('water');
    c.fx('inDang',{x:c.ux,y:c.uy,dur:end+.62,a:a});
  }else{
    c.dim(spare(c.V)?.5:end+.24).castPose(sky).sfx('swoosh');
    // 화면 밖에 있는 적 때문에 분신이 빈 땅으로 나가지 않게 한다.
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
// 도술이 풀리며 겉옷과 갓이 서로 다른 방향으로 휘날린다.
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
  // 뒷발을 차며 옷자락이 펴지고 벨 때는 앞 무릎을 접는다.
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
// 갓 쓴 여덟이 구름을 밟고 선다. 짧은 화면에서도 갓과 구름이 들어가도록
// 대기하는 자리만 안으로 당긴다. 칼끝은 항상 실제로 맞은 자리까지 간다.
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
// 흰 구름 끝이 안으로 말려 들어가고 발을 떼면 푸른 꼬리가 풀린다.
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
// 칼날에 붙은 번개는 칼이 지나간 쪽에서만 갈라진다.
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
      // 칼을 살짝 기울여 위쪽 칼끝을 화면에 담는다. 마지막 분신은 칼길 위에만 남긴다.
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
  // 기기가 자동으로 효과를 줄인 경우에도 갓이 본체로 돌아가는 길은 남긴다.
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
        // 마지막 박자에 여태 밟은 구름으로 푸른 번개가 거꾸로 퍼진다.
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
// 순식간에 없어진 자리에서 갓과 붉은 띠만 남아 이동한 본체로 돌아간다.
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

// 인당수. 첫 물결에 실린 쌀알은 마지막 물결을 따라 빛으로 흩어진다.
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
  // 꽃잎은 색마다 한 장만 그리고, 벌어질 때와 날아갈 때 같은 그림을 쓴다.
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
// 돛대 뒤로 바람이 차고 들린 뱃전에서 뛰어내린다. 흔들리는 배와 떠난 사람의 길은 분리한다.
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
// 파도 끝을 뒤로 말아 흰 포말을 남긴다. 물에 닿는 순간엔 양옆 파도도 따라 솟는다.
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
    // 물속에서 솟은 꽃받침, 바깥 꽃잎, 안쪽 꽃잎, 돌아온 심청 순서.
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
  // 마지막 한 겹이 풀리며 꽃잎이 동료 발밑으로 내려온다.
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
