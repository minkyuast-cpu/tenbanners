// 붉은 끈을 당겨 두 칼을 뽑는다. 한 손씩 찍다가 두 날을 모아 꽂고, 각성하면 양쪽에서 엇갈려 벤다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#140f29',night='#353048',steel='#5c6e90',ice='#a9e7fc',white='#fffce9',
    wine='#690e35',red='#d21339',rose='#ff4b54',pink='#ffad85',amber='#e97820',gold='#ffcf49';
function read(c,ev,i){
  var a=c.stitch,v=c.V,e=ev[i];
  if(a.cut||a.end||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var b={n:a.taps.length,i:e.i,at:v.gclk,hits:[],blocks:[],x:0,y:0,count:0};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(!e.last||w.u.dead||w.u.veil)continue;
      if(h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      if(h.t==='blink'&&h.id===a.id)a.jump={x:w.x*16+8,y:w.y*16+8,tx:h.x*16+8,ty:h.y*16+8};
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    // 0으로 반올림된 타격, 보호막만 깎인 타격, 표식만 남은 타격은 서로 다르다.
    if(!w.u.veil&&(h.t==='shd'||h.t==='hit'&&h.by===a.id&&(!h.series||h.series===c.qid))&&h.v>0){
      var q={id:h.id,x:w.x*16+8,y:w.y*16+5};
      if(h.t==='shd')b.blocks.push(q);
      else{
        b.hits.push(q);
        if(v.onScreen(w.x,w.y)){b.x+=q.x;b.y+=q.y;b.count++;}
      }
    }
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var st=M.activeStatus(c,w,ev,i,a.power);
      if(st){M.clasp(c,w,'st','mark',pin);w.seam.full=st.t;a.mark.push(h.id);}
    }
  }
  if(e.last)M.wearLinked(c,a.mark,'seam',grip);
  if(!M.visibleCaster(v,a))return;
  if(!b.count){if(e.last&&b.blocks.length)c.sfx('guard');return;}
  b.x/=b.count;b.y/=b.count;
  if(!e.last){
    if(e.t==='beat')c.sfx(e.i===c.S.beats.length-2?'fallWhistle':'slash').shake(.1);
    return;
  }
  c.boom('quakeHit').shake(a.big?.42:.3).stop(a.big?.08:.06);
  if(c.calm||M.compactCast(v))return;
  c.flash(white,a.big?.08:.06).light((b.x-8)/16,(b.y-5)/16,42,rose,.65,.41);
  if(a.big)c.wash(red,.065,.54);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mikasa',big),{tier:big?5:4,guest:'mikasa',own:1,cancel:M.cancelCast,
    motion:big?'두 칼로 엇갈려 베고 붉은 끈 거두기':'붉은 끈을 풀어 두 칼로 번갈아 찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.43).castPose(rose).sfx('swoosh');
      M.windup(c,big?'hop':'rise',c.e.dur,big?8:5);
      var a=M.bindCast(c,'stitch',read,{big:big,pose:c.windup,plan:M.beatTimes(c.S),span:c.e.dur,
        power:c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';}).p,
        w:c.v,s:c.u.face<0?-1:1,taps:[],mark:[],gifts:[],x:c.cx*16+8,y:c.cy*16+5});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('redStitch',{a:a,L:0,dur:a.span+.8});
      c.fx('redStitch',{a:a,L:1,dur:a.span+.8});
    }});
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-1,y-1,x,y-r*1.5,x+1,y-1,x+r,y,x+1,y+1,x,y+r*1.5,x-1,y+1]);
}
// 천의 앞뒷면과 잘린 끝. 칼이 돌아서도 장식은 자루에 붙어 같이 돈다.
function sash(g,x,y,d,l,bend,k,z){
  place(g,x,y,d,z);
  var u=-l*.34,v=-l*.71,e=-l;
  poly(g,wine,[0,-3,u,bend-4,v,k-3,e,bend-3,e+4,bend+1,e-2,bend+6,v,k+4,u,bend+4,0,2]);
  poly(g,red,[0,-2,u,bend-4,v,k-3,e,bend-3,e+6,bend,e+1,bend+4,v,k+2,u,bend+2,0,1]);
  poly(g,rose,[0,-2,u,bend-4,v,k-3,u,bend-1]);
  poly(g,rose,[v,k-3,e,bend-3,e+4,bend-1,v,k+1]);
  poly(g,pink,[u,bend-4,v,k-3,u-2,bend-2]);
  g.restore();
}
// 끝이 아래쪽이고 칼등 네 마디에 빛이 비친다.
function knife(g,x,y,d,z,s,big,small){
  place(g,x,y,d,z);g.scale(s,1);
  poly(g,ink,[-4,-40,4,-40,4,-7,1,1,-4,-4]);
  poly(g,steel,[-3,-39,3,-39,3,-7,1,-2,-3,-5]);
  poly(g,ice,[-1,-39,3,-39,3,-7,1,-2,-1,-5]);
  poly(g,white,[1,-39,3,-39,3,-7,1,-2]);
  if(!small)for(var i=-33;i<-5;i+=8)poly(g,night,[-3,i,3,i+3,-3,i+2]);
  box(g,ink,-2,-51,4,13);box(g,wine,-1,-50,2,11);box(g,rose,0,-49,1,10);
  poly(g,ink,[-7,-41,-5,-44,5,-44,7,-40,4,-37,-6,-37]);
  box(g,big?amber:steel,-5,-42,10,3);box(g,big?gold:ice,-4,-42,8,1);
  box(g,red,-2,-43,4,5);box(g,white,-1,-42,2,2);
  if(big)poly(g,gold,[-4,-36,-1,-37,-2,-20]);
  g.restore();
}
// 표식이 남은 동안만 칼자루의 끈과 상대 어깨의 매듭이 함께 움직인다.
function pin(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var thrust=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,recoil=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4-thrust+recoil,-7-walk*.6,walk*.23+.64*thrust-.8*recoil,1);
  g.globalAlpha*=ramp(w.u.st.mark.t/w.seam.full*5);
  poly(g,wine,[-1,-2,1,1,-2,6,-3,4,-6,5,-4,1]);
  poly(g,rose,[-1,-1,0,1,-2,5,-3,3,-5,4]);
  poly(g,ink,[-3,-1,-1,-3,2,-2,2,1,-1,3]);
  poly(g,a.big?gold:red,[-2,-1,0,-2,2,0,0,2]);
  box(g,white,-1,-1,1.5,1.5);g.restore();
}
function grip(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var atk=!v.calmN&&w.lunge?sat(w.lunge.t):0,push=sin(atk*pi);
  var back=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(!front){
    sash(g,-1,-7,.14*walk-.4*back,16+6*push,walk*2+3*push,-3+5*back,.66);
    knife(g,-7-walk-3*push,-1+walk-back,-.68+walk*.12+back*.37,.19,1,a.big,true);
    return;
  }
  var x=h.x+2*push-back,y=h.y+walk*.5+back,d=h.angle-2.06+walk*.17-back*.68+push*(2.1*atk+.3);
  place(g,x,y,d,h.z);
  if(push)stroke(g,7,-2,0,12,9,5*push,red,a.big?gold:white);
  knife(g,0,11,0,.26,-1,a.big,true);g.restore();
}
// 각성은 머리 위에서 두 칼이 교차한다. 기본은 왼손과 오른손이 번갈아 내려간다.
function lift(g,v,a,t,b,hx,hy,small,still){
  var f=sat(t/a.span),big=a.big,open=out(t/(big?.13:a.plan[0])),x=b&&b.count?b.x:a.x,y=b&&b.count?b.y:a.y;
  // 먼 곳을 겨눠도 손에서 풀려 나가는 칼과 실은 보이게 한다. 상처는 실제로 맞은 곳에만 그린다.
  if(!v.onScreen((x-8)/16,(y-5)/16)){
    var dx0=x-hx,dy0=y-hy,r=46/Math.max(46,Math.sqrt(dx0*dx0+dy0*dy0));
    stroke(g,hx,hy,x,y,still?0:18*sin(pi*f*2),14,red,rose);
    x=hx+r*dx0;y=hy+r*dy0;
  }
  var cx=hx+(x-hx)*open,cy=hy+(y-hy)*open;
  var s,arc=still?.7:sin(f*pi),pulse=b&&!still?1-sat((t+a.at-b.at)/.12):0;
  for(s=-1;s<=1;s+=2){
    var high=big?0:sin(f*3.5*pi)*s,tilt=big?.95*cos(f*pi*2.5)*open+.9*(1-open):.26*(1-open)+.12*high;
    var d=s*tilt,dx=cx+s*(6+open*(big?11:6)+6*arc),dy=cy-4-20*sin(pi*open)-13*arc+high*14+4*pulse;
    var z=(big?.98:.84)+.13*open,ax=dx+sin(d)*44*z,ay=dy-cos(d)*44*z;
    if(!small||s<0){
      var length=32+24*open,k=still?0:sin(t*17+s)*7;
      sash(g,ax,ay,(big?s:a.s)>0?0:pi,length,5*s+k,-5*s-k,small?.65:1.14);
      stroke(g,hx,hy,ax,ay,s*15,2.2,wine,ice);
    }
    if(!small)stroke(g,dx+s*10,dy-54,dx,dy,-10*s,6,red,pink);
    knife(g,dx,dy,d,z,s,big,small);
    if(!small)star(g,ax,ay,2+2*pulse,big?gold:white);
  }
}
function contacts(g,a,b,age,small,still){
  var t=sat(age/(a.end?.36:.13));if(t>=1)return;
  var u=out(t);
  g.save();g.globalAlpha*=1-t*t;
  b.blocks.forEach(function(q){star(g,q.x,q.y-5,4,ice);});
  b.hits.forEach(function(q,j){
    var dir=(j+(still?0:b.i))%2?1:-1,dist=a.end?23:12;
    place(g,q.x,q.y,a.end?0:dir*(a.big?.9:.32),1);
    stroke(g,0,-dist-8*u,1,dist,dir*4,7*(1-t),wine,red);
    stroke(g,0,-dist-8*u,1,dist,dir*4,3*(1-t),a.big?gold:ice,white);
    if(!small)star(g,dir,dist-5,3*(1-t),white);
    g.restore();
  });
  g.restore();
}
// 칼이 닿은 자리의 갈라진 땅과 실제 이동을 따라가는 끈은 발아래에 둔다.
function ground(g,a,b,age,hx,hy,small,still){
  if(!a.end){
    var k=still?0:sin((b?b.i:0)*1.4);
    stroke(g,hx-a.s*32,hy-11+k*6,hx+a.s*13,hy+6,19*a.s,9,wine,rose);
    return;
  }
  if(b.count){
    var split=.32+.68*out(age/.23);
    for(var s=-1;s<=1;s+=2){
      place(g,b.x,b.y+9,0,split);g.scale(s,1);
      poly(g,ink,[0,-4,8,-2,26,-8,18,0,42,8,15,6,22,20,6,8,0,7]);
      poly(g,red,[0,-2,8,0,19,-4,13,1,32,7,13,4,18,15,7,6,0,5]);
      poly(g,a.big?gold:pink,[0,0,14,2,10,4,0,3]);
      if(!small)for(var i=0;i<4;i++){
        var u=sat(age/.52);
        place(g,9+u*(16+8*i),5+u*17-(23+i%2*18)*sin(pi*u),u*8+i,1-u);
        poly(g,night,[-5,1,-2,-4,4,-1,4,3,-2,3]);
        poly(g,rose,[-5,1,-2,-4,4,-1,-1,-1]);g.restore();
      }
      g.restore();
    }
  }
  var j=a.jump;
  if(j&&!still&&age<.43){
    var f=out(age/.43);
    stroke(g,j.x,j.y,j.tx,j.ty,-26,14*(1-f),wine,rose);
    stroke(g,j.x,j.y,j.tx,j.ty,-24,6*(1-f),gold,white);
  }
}
// 원래의 쌍칼 낙하는 끝 타격에서 땅에 닿도록 맞춘다. 빗나가면 내리찍지 않는다.
function dive(g,v,a,b,f,small){
  g.save();
  X.KINDS.mika_dive.draw(g,{dur:1,go:.1,sz:(a.big?.6:.53)*(small?.81:1)},f,v.time,v,b.x,b.y);
  g.restore();
}
function finish(g,v,a,b,t,small,still){
  if(b.count&&t<.39)dive(g,v,a,b,.1+.9*sat(t/.39),small);
  if(still)return;
  // 게이지를 실제로 받은 사람에게만 금빛 띠를 보낸다. 이미 다 찬 동료에게는 남지 않는다.
  a.gifts.forEach(function(q,i){
    var w=v.vu[q.id],u=sat((t-i*.055)/.44);if(!u||u===1||!w||w.gone||w.u.dead||w.u.veil)return;
    var x=w.x*16+8,y=w.y*16+3,dx=b.count?b.x:a.x,dy=b.count?b.y:a.y;
    var fx=dx+(x-dx)*u,fy=dy+(y-dy)*u-21*sin(pi*u);
    if(!small)stroke(g,dx,dy,fx,fy,18,5*(1-u),amber,gold);
    star(g,fx,fy,3+q.n*.11,gold);star(g,fx,fy,2,white);
  });
}
X.kind('redStitch',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,t=still?a.span*.48:v.gclk-a.at;
  var b=a.taps[a.taps.length-1],age=b?still?.06:Math.max(0,v.gclk-b.at):0;
  var pose=!still&&a.pose&&w.skp===a.pose&&a.pose;
  var hx=w.x*16+8+a.s*4+(pose?pose.ox:0),hy=w.y*16+5+(pose?pose.oy:0);
  g.save();
  if(a.end)g.globalAlpha*=1-ramp((age-.29)/.42);
  if(!p.L)ground(g,a,b,age,hx,hy,small,still);
  else{
    if(!a.end){
      var drop=!still&&!small&&b&&b.count?ramp((t-a.span+.16)/.16):0;
      g.save();g.globalAlpha*=1-drop;
      lift(g,v,a,t,b,hx,hy,small,still);g.restore();
      if(drop)dive(g,v,a,b,.075+.025*drop,false);
    }
    if(b)contacts(g,a,b,age,small,still);
    if(a.end)finish(g,v,a,b,age,small,still);
  }
  g.restore();
}});
M.solo.mikasa={floor:0,delay:.18,span:.75,
  scene:function(g,p){
    var a=p.stitch,w=a&&a.w;if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var k=ramp(p.t/a.span);
    if(k>.6&&a.taps.length){
      var b=a.taps[a.taps.length-1];
      if(b.count)for(var s=-1;s<=1;s+=2)
        stroke(g,b.x+s*14,b.y-82,b.x+s*6,b.y-18,4*s,11*(k-.6),rose,white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.stitch,w=a&&M.visibleCaster(v,a),b=a&&a.end;if(!w||!b||!b.count)return;
    // 두 자루를 바깥으로 벌린 뒤 옮겨 간 손으로 끌어온다.
    var k=ramp(t),u=sin(k*pi),tx=w.x*16+8,ty=w.y*16+4;
    for(var s=-1;s<=1;s+=2){
      var x=b.x+(tx-b.x)*k+s*(7+32*u),y=b.y+(ty-b.y)*k+9-24*u;
      var d=s*(pi*2*k-.08),z=.47+.43*u-.26*k;
      var ax=x+sin(d)*43*z,ay=y-cos(d)*43*z;
      stroke(g,tx,ty,ax,ay,s*(28*u+10),9,wine,rose);
      stroke(g,tx,ty,ax,ay,s*(28*u+10),3,rose,gold);
      knife(g,x,y,d,z,s,true,false);
    }
  }
};
})(DS);
