// 손끝의 작은 별이 적의 무기에 무거운 추로 남는다. 각성의 큰 별에서 떨어진 빛은 나은 동료에게 돌아간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#241634',night='#471355',violet='#913ccd',pink='#ff49da',ice='#e9e5ff',white='#fffdf3',
    rust='#983438',red='#ff2849',fire='#ff7930',gold='#ffbf30',sun='#fff68c',mint='#6bffca';
// 한 화면에 여럿이 맞고 피해가 반올림으로 빠진 사람도 있다. 쏠 때마다 닿은 대상만 갱신한다.
function read(c,ev,i){
  var a=c.shackle,e=ev[i],v=c.V,b={at:v.gclk,hits:[],i:e.i,n:++a.count,fin:e.last},x=0,y=0;
  a.pulse=b;
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='heal'&&h.v>0&&!h.drain&&!w.u.dead)a.healed.push(h.id);
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,ev,i,weight);
    if(h.t!=='hit'||h.type!=='magic'||h.by!==a.id||h.series&&h.series!==c.qid||h.v<=0||w.u.veil)continue;
    b.hits.push(h.id);a.hits++;x+=w.x;y+=w.y;
    a.rays[h.id]=b;
  }
  if(!M.visibleCaster(v,a))return;
  if(a.healed.length)c.sfx('heal');
  if(!b.hits.length)return;
  a.shot=b;
  if(e.last){
    x/=b.hits.length;y/=b.hits.length;
    b.x=x*16+8;b.y=y*16+8;
    c.boom(a.big?'meteorHit':'thunder').shake(a.big?.45:.3).stop(a.big?.09:.07);
    if(!c.calm)c.light(x,y,a.big?49:36,a.big?fire:pink,.8,.42);
    if(!M.compactCast(v)){
      c.flash(a.big?sun:ice,.07);
      if(a.big)c.fx('crack',{x:x,y:y+.3,r:46,n:12,c:fire,dur:2.1});
      else b.hits.forEach(function(id){
        var w=v.vu[id];c.fx('crack',{x:w.x,y:w.y+.3,r:14,n:5,c:pink,dur:1.35});
      });
    }
  }else if(e.t==='beat')c.sfx(a.big&&e.i===2?'dark':'thunder').shake(.09);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('frieza',big),{tier:big?5:4,guest:'frieza',own:1,
    motion:big?'금빛 손끝에서 붉은 별 떨어뜨리기':'빛줄기로 적의 무기에 별 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.53).castPose(big?gold:pink).sfx('charge');
      var a=M.bindCast(c,'shackle',read,{big:big,s:c.dx<0?-1:1,x:c.cx*16+8,y:c.cy*16+8,
        source:c.v,span:c.e.dur,count:0,hits:0,healed:[],rays:Object.create(null)});
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'back',big?.36:.19,big?5:3);
      if(big)c.fx('redOrbit',{a:a,dur:a.span+1});
      c.fx('starGauntlet',{a:a,dur:a.span+.8});
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,rot,z,col){
  place(g,x,y,rot,z);
  poly(g,col,[0,-11,2,-3,9,0,2,2,0,11,-2,3,-9,0,-2,-2]);
  poly(g,white,[0,-7,1,-1,6,0,1,1,0,7,-1,1,-6,0,-1,-1]);g.restore();
}
// 손목의 빗장부터 마디가 닫히고, 마지막에는 검지를 접어 빛줄기를 거둔다.
function glove(g,big,small,pull,bend,curl){
  var dark=big?rust:night,shade=big?fire:'#9284c4',body=big?gold:ice,light=big?sun:white;
  poly(g,ink,[-33,-14,-15,-11,-9,-14,7,-14,13,-9,10,12,0,16,-19,12,-33,14]);
  poly(g,shade,[-31,-12,-13,-9,-8,-12,6,-12,10,-8,9,10,0,14,-20,9,-31,11]);
  poly(g,body,[-31,-11,-15,-8,-8,-12,6,-12,8,6,-6,9,-27,6]);
  poly(g,light,[-31,-11,-15,-8,-8,-12,6,-12,-4,-8,-10,-4,-31,-7]);
  // 접힌 세 손가락을 조금씩 달리 당긴다.
  for(var j=0;j<3;j++){
    place(g,11-2*j-(3-j)*pull,1+5*j,.11+.18*pull,1);
    poly(g,ink,[-10,-3,1,-4,4,-2,4,2,1,4,-9,3,-12,0]);
    poly(g,shade,[-9,-2,1,-3,3,-1,2,2,-8,2,-10,0]);
    poly(g,body,[-8,-2,1,-3,3,-1,0,1,-7,1]);g.restore();
  }
  poly(g,ink,[-13,-6,-7,-16,3,-18,8,-14,7,-9,2,-5,-7,-1]);
  poly(g,shade,[-11,-6,-6,-14,3,-16,6,-13,5,-10,0,-7,-8,-2]);
  poly(g,body,[-11,-6,-6,-14,3,-16,5,-13,1,-11,-3,-10,-5,-6]);
  poly(g,dark,[-30,-14,-15,-11,-15,13,-30,15]);
  poly(g,big?violet:gold,[-28,-12,-17,-10,-17,11,-28,13]);
  poly(g,dark,[-26,-8,-19,-8,-19,8,-26,10]);
  glint(g,-22,0,0,.83,big?gold:pink);
  place(g,6,-8,bend,1);
  poly(g,ink,[-3,-5,13,-5,17,-3,17,3,14,5,-2,5]);
  poly(g,shade,[-2,-3,14,-3,15,3,-1,3]);
  poly(g,body,[-3,-3,14,-3,14,1,-3,2]);
  g.fillStyle=light;g.fillRect(-2,-3,14,1.5);
  place(g,14,0,curl,1);
  poly(g,ink,[0,-5,9,-5,15,-2,15,2,10,5,0,5]);
  poly(g,shade,[1,-3,8,-3,13,-1,13,1,9,3,1,3]);
  poly(g,body,[1,-3,8,-3,12,0,1,2]);
  if(!small){
    g.fillStyle=dark;g.fillRect(5,-4,2,8);
    g.fillStyle=light;g.fillRect(3,-4,2,7);
  }
  g.restore();g.restore();
}
// 꿰뚫은 빛은 적 뒤로 길게 빠지고 마지막에 가는 실처럼 끊긴다.
function ray(g,x,y,w,b,t,big,small,still,j,charge){
  var dx=w.x*16+8-x,dy=w.y*16+6-y,d=Math.hypot(dx,dy);
  var fin=b.fin,k=still?.2:sat(t/(fin?.37:.15));
  var width=(fin?3.6:still||j===b.i%4?2.65:1.32)*(1-k*.61)*(1-.28*charge);
  var col=big?gold:pink,l=d+(small?16:41)*(1-.35*k),tail=l*ramp((k-.45)/.55);
  // 별이 손끝에서 커지면 빛은 별의 그늘을 거쳐 적 앞에서 다시 나타난다.
  tail=Math.max(tail,(d-7)*charge);
  place(g,x,y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((k-.57)/.43);
  if(!big||!fin){
    function line(r,c){
      var h=tail+(l-tail)*.64;
      poly(g,c,[tail,0,tail+2,-r,h,-r*.92,l,0,h,r*.92,tail+2,r]);
    }
    if(!small)line(width*3.1,big?'rgba(255,66,44,.27)':'rgba(242,54,255,.27)');
    line(width*1.5,big?red:violet);line(width*1.17,col);line(width*.6,white);
  }
  if(!small&&!charge){
    g.beginPath();g.ellipse(d+k*6,0,3+k*3,7+k*12,0,0,pi*2);
    g.strokeStyle=col;g.lineWidth=1.4;g.stroke();
  }
  glint(g,d,0,still?0:.33*b.n,(fin?1.21:.63)*(1-k*.54),col);
  g.restore();
}
X.kind('starGauntlet',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var small=M.compactCast(v),still=v.calmN,big=a.big,s=a.s,b=a.shot,age=a.end?v.gclk-a.end.at:0;
  if(age>.68)return;
  var t=still?.35:sat((v.gclk-a.at)/a.span),lift=big?ramp((t-.35)/.32):0;
  var crush=big?ramp((t-.8)/.2):0,charge=big?ramp((t-.49)/.22):0;
  var prep=still?1:out(t*(big?5:9)),back=still?0:ramp((age-.12)/.46);
  var kick=still||!b?0:(1-ramp((v.gclk-b.at)/.115))*(.55+.45*sin(pi*(b.i+1)*.44));
  var size=(small?.66:.88)*(.63+.37*prep-.3*back),turn=.55-.64*lift-.6*(1-prep)-.56*back-.17*kick+.49*crush;
  var x=u.x*16+8-s*(20+kick*4+lift*11+back*9),y=u.y*16+8-33-3*lift+7*back;
  var curl=1.26*(1-prep)+1.14*back+.38*crush;
  var bend=.58*back+.27*(1-prep)+.28*crush-.16*kick;
  var dx=6+14*cos(bend)+15*cos(bend+curl),dy=-8+14*sin(bend)+15*sin(bend+curl);
  var sx=x+s*size*(dx*cos(turn)-dy*sin(turn)),sy=y+size*(dx*sin(turn)+dy*cos(turn));
  if(charge&&!crush&&!small){
    g.save();g.globalAlpha*=charge;
    stroke(g,sx,sy,a.x,a.y-37,4,7,fire,sun);g.restore();
  }
  // 손끝에서 각 적까지 한 줄만 그린다. 한 프레임에 여러 타가 와도 앞서 맞은 사람을 지우지 않는다.
  var j=0;
  for(var id in a.rays){
    var r=a.rays[id],w=v.vu[id],dt=v.gclk-r.at;
    if(!w||w.gone||w.u.veil||dt>=(r.fin?.37:.15))continue;
    ray(g,sx,sy,w,r,dt,big,small,still,j++,charge);
  }
  place(g,x,y,0,size);g.scale(s,1);g.rotate(turn);
  g.globalAlpha*=1-back;
  glove(g,big,small,kick,bend,curl);g.restore();
  g.save();g.globalAlpha*=1-back;
  glint(g,sx,sy,still?0:t*2,(.61+.6*kick+.26*lift)*prep*(1-crush*.46),big?gold:pink);
  g.restore();
}});
// 붉은 행성의 앞뒤로 금빛 띠가 돌고, 그림자가 먼저 땅에 닿는다.
function globe(g,spin,small){
  function belt(top){
    g.save();g.rotate(-.41+.11*sin(spin*2));
    g.beginPath();g.ellipse(0,0,47,11,0,top?0:pi,top?pi:2*pi);
    g.strokeStyle=fire;g.lineWidth=4;g.stroke();
    g.strokeStyle=sun;g.lineWidth=1.8;g.stroke();g.restore();
  }
  belt(false);
  oval(g,0,0,37,37,'rgba(255,73,39,.26)');
  // 둥근 가장자리도 도트 계단을 살린다. 뜨거운 균열은 띠를 거슬러 흐른다.
  function rock(x,y,z,c){
    place(g,x,y,0,z);
    poly(g,c,[-8,-32,8,-32,8,-30,14,-30,14,-28,18,-28,18,-25,22,-25,22,-22,25,-22,25,-18,
      28,-18,28,-14,30,-14,30,-8,32,-8,32,8,30,8,30,14,28,14,28,18,25,18,25,22,22,22,22,25,
      18,25,18,28,14,28,14,30,8,30,8,32,-8,32,-8,30,-14,30,-14,28,-18,28,-18,25,-22,25,-22,22,
      -25,22,-25,18,-28,18,-28,14,-30,14,-30,8,-32,8,-32,-8,-30,-8,-30,-14,-28,-14,-28,-18,
      -25,-18,-25,-22,-22,-22,-22,-25,-18,-25,-18,-28,-14,-28,-14,-30,-8,-30]);
    g.restore();
  }
  rock(0,0,1,sun);rock(1,1,.93,fire);rock(3,3,.83,red);
  oval(g,6,5,23,24,'#ae103b');oval(g,8,7,20,20,'#68103c');
  g.save();g.rotate(-spin);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    poly(g,fire,[-18,-16,-7,-23,2,-21,12,-26,21,-16,13,-19,6,-15,-4,-18]);
    poly(g,sun,[-18,-16,-7,-23,2,-21,-8,-21]);
    if(!small)poly(g,red,[-5,-16,-3,-7,3,-5,0,0,7,-6,0,-10]);
  }
  g.restore();belt(true);glint(g,-18,-18,.3,.96,sun);
  if(!small)glint(g,43*cos(spin*2),-17*cos(spin*2)+10*sin(spin*2),spin,.72,sun);
}
X.kind('redOrbit',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,b=a.end,hit=b&&b.hits.length;
  var t=sat((v.gclk-a.at)/a.span),age=b?v.gclk-b.at:0;
  if(t<.45||age>.78||b&&!hit)return;
  var q=still?.64:out((t-.45)/.39),drop=still?0:ramp((t-.79)/.21),burst=still?.46:sat(age/.78);
  var tx=hit?b.x:a.x,ty=hit?b.y:a.y,x=tx-a.s*(1-drop)*(20-23*q),y=ty-36+36*drop;
  g.save();
  oval(g,tx,ty+6,(12+26*q)*(1-burst),6+10*q,'rgba(76,2,43,.39)');
  if(!hit||age<.14&&!still){
    place(g,x,y,0,(small?.61:1)*q*(1+.18*drop));
    g.scale(a.s,1-.26*drop);globe(g,still?.24:t*4,small);g.restore();
  }
  if(hit){
    var rise=out(burst*2.5),n=small?8:14;
    place(g,tx,ty+4,0,(small?.65:1)*(.41+.59*rise));g.scale(1,.72);
    g.globalAlpha*=1-ramp((burst-.38)/.62);
    for(var j=0;j<n;j++){
      var h=56+21*(j%3===0?1:.15)+7*sin(4*j);
      place(g,0,0,2*pi*j/n+.17,1);
      poly(g,j%2?red:fire,[5,-7,39,-9,h,0,44,6,8,6]);
      poly(g,j%2?gold:sun,[8,-3,32,-6,h-6,0,33,1,10,4]);
      if(!small){
        var dx=40+rise*14+burst*19,dy=burst*burst*16-9*burst;
        poly(g,ink,[dx-9,dy-3,dx+7,dy-1,dx,dy+4]);
        poly(g,gold,[dx-9,dy-3,dx+7,dy-1,dx,dy]);
      }
      g.restore();
    }
    oval(g,0,0,33,30,sun);oval(g,0,0,29,27,fire);oval(g,0,0,24,22,rust);
    g.restore();
  }
  g.restore();
}});
// 손목에 물린 고리에서 별 모양 추가 늘어진다. 걸을 때 뒤로 처지고 휘두를 때 고리가 팽팽해진다.
function weight(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,z=M.wrist(w.smudge,name,calm?'':pose),b=w.u.buffs.atk;
  var left=sat(b.t/(a.big?10:9)),push=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var stride=!calm&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0,hit=!calm&&w.hit?sin(pi*w.hit.t):0;
  var loose=calm?0:1-ramp((v.gclk-a.end.at)/.41);
  var aim=push?Math.atan2(w.lunge.dy||0,(w.lunge.dx||0)*(w.u.face<0?-1:1)):0;
  place(g,z.x+1+push*2+stride,z.y-.4*stride,z.angle+.44*stride+(aim-1.26)*push+.67*hit,z.z);
  oval(g,0,0,3.2,2.2,ink);oval(g,0,0,2.3,1.2,a.big?gold:pink);
  var length=3+2.6*left+3*push+3*loose;
  stroke(g,0,0,1,length,-1,2.1,ink,a.big?sun:ice);
  if(push&&!M.compact(v)){
    stroke(g,-1,length+2,7,length-5,-3,4*push,night,a.big?gold:pink);
    glint(g,5,length-5,.42,.48*push,a.big?gold:pink);
  }
  place(g,1,length,pi+.57*stride,.48+.37*left+.22*push);
  poly(g,ink,[0,-6,2,-3,6,-3,4,1,4,5,0,3,-4,5,-4,1,-6,-3,-2,-3]);
  poly(g,a.big?red:violet,[0,-5,1,-2,5,-2,3,1,3,4,0,2,-3,4,-3,0,-5,-2,-1,-2]);
  poly(g,a.big?gold:pink,[-5,-2,0,0,0,-5,2,-2,5,-2,0,1,-3,4,-2,0]);
  poly(g,ink,[-1,-5,1,-2,-1,0,1,3,-2,0,0,-2]);
  g.fillStyle=white;g.fillRect(1,-2,1.5,1.5);g.restore();g.restore();
}
M.solo.frieza={floor:0,delay:.16,span:.93,
  scene:function(g,p){
    var a=p.shackle,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    for(var i=0;i<4;i++){
      var r=pi*i/2+p.h*1.6,d=11+21*(1-p.h);
      glint(g,p.x+cos(r)*d,p.y+4+sin(r)*d*.49,r,.53,a.big?gold:pink);
    }
  },
  draw:function(g,p,t,v){
    var a=p.shackle;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var b=a.end,x=b.hits.length?b.x:a.x,y=b.hits.length?b.y:a.y;
    for(var i=0;i<a.healed.length;i++){
      var w=v.vu[a.healed[i]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var q=ramp((t-.07*(i%3))/.64),h=sin(pi*q),s=i%2?1:-1;
      var tx=x+(w.x*16+8-x)*q+s*13*h,ty=y+(w.y*16+3-y)*q-30*h;
      if(q<1){
        stroke(g,tx,ty,tx+14*a.s,ty+14*h,-9*s,6,fire,sun);
        glint(g,tx,ty,q*pi,1.13,gold);
      }else{
        stroke(g,tx-10,ty,tx+10,ty,15,6,'#1ca67d',mint);
        glint(g,tx,ty,0,.86,mint);
      }
    }
  }
};
})(DS);
