
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#231a40',brass='#a85424',gold='#ffba33',sun='#fff19c',white='#ffffed';
var deep='#103b67',jade='#058b75',mint='#69ffa9',aqua='#75fbff',sky='#4996ff';
var plum='#81255d',pink='#ff6286',blush='#ffbec0';

function read(c,events,i){
  var a=c.lamp,ids=events[i].ids||[],b={at:c.V.gclk,heals:[]};
  a.pulses.push(b);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)b.heals.push(e.id);
    if(a.pulses.length!==1)continue;
    if(e.t==='cleanse')a.clean.push(e.id);
    if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gains.push({id:e.id,n:e.v});
    if(e.t==='buff'&&e.s==='shd'&&e.p>0)a.guards.push({id:e.id,shield:w.u.buffs.shd});
  }
  if(a.pulses.length===1&&a.clean.length)c.sfx('star');
  else if(b.heals.length)c.sfx(a.pulses.length===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('genie',big),{guest:'genie',tier:big?5:4,own:1,
    motion:big?'연꽃등을 세 번 피우고 보호막 두르기':'등불을 두 번 열어 빛 나누기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.57:.37).castPose(big?pink:mint);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-(v.cam?v.cam.x:0),top=y-(v.cam?v.cam.y:0);
      var side=left>v.W/v.k*.5?-1:1;
      var a=M.bindCast(c,'lamp',read,{big:big,count:c.S.tempo.count,
        x:x+side*56,y:y+(top+47>v.H/v.k?-22:14),side:side,on:c.on,
        pulses:[],clean:[],gains:[],guards:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('wishLamp',{a:a,dur:c.e.dur+.7});
    },cancel:M.cancelCast
  });
});
function gem(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,ink,[0,-5,4,0,0,5,-4,0]);
  poly(g,col,[0,-4,3,0,0,4,-3,0]);
  poly(g,white,[0,-4,0,1,-3,0]);
  g.restore();
}

function petal(g,angle,k){
  place(g,0,9,angle,k);
  poly(g,plum,[0,1,-6,-6,-6,-13,-2,-19,0,-24,5,-17,7,-9,5,-4]);
  poly(g,pink,[0,0,-5,-7,-5,-13,0,-21,4,-16,6,-9,4,-5]);
  poly(g,blush,[0,0,-5,-7,-5,-13,0,-21,-2,-12]);
  poly(g,sun,[0,0,1,-12,3,-7]);
  g.restore();
}
function lantern(g,big,n,q,small){
  var rise=big?5*q:0;
  if(big)for(var s=-1;s<=1;s+=2)petal(g,s*(.52+q*.73),1);

  poly(g,ink,[-12,-9-rise,12,-9-rise,10,7,5,11,-5,11,-10,7]);
  poly(g,deep,[-10,-7-rise,10,-7-rise,8,6,4,9,-4,9,-8,6]);
  oval(g,0,0,7,8,jade);
  place(g,0,4,.17*(q-.5),.83+.4*q);
  poly(g,mint,[0,3,-5,0,-6,-6,-2,-4,-2,-9,3,-15,2,-9,6,-5,5,0]);
  poly(g,white,[0,2,-3,-1,1,-9,3,-1]);
  g.restore();
  for(s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    place(g,9,6,.4*q,1);
    poly(g,ink,[-4,2,-5,-14,3,-16,4,0]);
    poly(g,brass,[-3,1,-4,-13,2,-15,3,0]);
    poly(g,gold,[-2,1,-3,-13,1,-14,2,0]);
    poly(g,sun,[-2,0,-3,-13,-1,-13]);
    gem(g,0,-7,.75,big?pink:jade);
    g.restore();g.restore();
  }
  place(g,0,-rise,0,1);
  if(!small)for(var i=0;i<2;i++){
    g.beginPath();g.arc(0,-18,4,0,2*pi);g.strokeStyle=i?gold:ink;g.lineWidth=i?2:4;g.stroke();
  }
  poly(g,ink,[-15,-7,-14,-11,-7,-13,-2,-18,2,-18,7,-13,14,-11,15,-7]);
  poly(g,brass,[-14,-8,-12,-10,-5,-13,-1,-17,2,-17,6,-13,13,-10,14,-8]);
  poly(g,gold,[-13,-9,-5,-13,-1,-17,2,-17,5,-13,13,-9]);
  poly(g,sun,[-12,-9,-5,-13,-1,-17,-2,-12]);
  gem(g,0,-12,.92,big?pink:mint);
  g.restore();
  if(big)for(s=-1;s<=1;s+=2)petal(g,s*(.61+.54*q),.68);
  poly(g,ink,[-12,6,12,6,9,12,3,13,0,17,-3,13,-9,12]);
  poly(g,brass,[-10,7,10,7,8,11,0,14,-8,11]);
  poly(g,gold,[-10,7,10,7,8,9,0,12,-8,9]);
  for(i=0;i<(big?3:2);i++)gem(g,(i-(big?1:.5))*6,10,.72,i<n?white:deep);
}
function friend(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}

function stream(g,x,y,w,f,link,small,still){
  var tx=w.x*16+8,ty=w.y*16+14,dx=tx-x,dy=ty-y;
  var wave=out(f),bow=ty>y?19:13;
  if(link&&Math.hypot(dx,dy)<124){
    var mx=x+dx*.53,my=y+dy*.53+bow;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,tx,ty);
    g.lineWidth=small?2:3.6;g.strokeStyle=jade;g.stroke();
    g.lineWidth=small?1:1.7;g.strokeStyle=mint;g.stroke();
    if(!small){
      var z=1-wave;
      gem(g,z*z*x+2*z*wave*mx+wave*wave*tx,z*z*y+2*z*wave*my+wave*wave*ty,.86,sun);
    }
  }
  place(g,tx,ty,0,1);
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*(8+wave*3),-7,s,0,5*s,4,jade,mint);
    if(!small&&!still)B.spark(g,7*s,-wave*10,3,mint,1);
  }
  g.restore();
}
function wash(g,a,v,k,small){
  for(var i=0;i<a.clean.length;i++){
    var w=friend(v,a.clean[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+12,0,1);
    for(var s=-1;s<=1;s+=2){
      var x=s*(5+k*6);
      stroke(g,0,0,x,-13*k,11*s,4,sky,aqua);
      if(!small)gem(g,x,-13*k,.76,aqua);
    }
    g.restore();
  }
  for(i=0;i<a.gains.length;i++){
    var h=a.gains[i];w=friend(v,h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+16-k*5,0,.54+.014*h.n);
    poly(g,ink,[-6,3,0,-5,6,3,0,1]);poly(g,sun,[-5,2,0,-4,5,2,0,0]);
    g.restore();
  }
}
function guard(v,h){
  var w=friend(v,h.id),b=h.shield;
  return w&&b&&b===w.u.buffs.shd&&b.t>0&&b.p>0?w:null;
}
X.kind('wishLamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.pulses.length;if(a.cut||!n)return;
  var b=a.pulses[n-1],small=M.compact(v),still=v.calmN;
  var t=still?.22:v.gclk-b.at,k=ramp(t/.58),q=still?.8:sin(pi*B.sat(t/.6));
  var x=a.x+a.side*(still?0:4*cos((v.gclk-a.at)*5)),y=a.y-7*q;
  g.save();g.globalAlpha*=B.sat((1-f)*6);
  if(k<1){
    g.save();g.globalAlpha*=1-ramp((k-.6)/.4);
    var links=0;
    for(var i=0;i<b.heals.length;i++){
      var w=friend(v,b.heals[i]);if(!w)continue;
      stream(g,x,y+10,w,k,a.on&&links++<(small?2:4),small,still);
    }
    if(n===1)wash(g,a,v,k,small);
    g.restore();
  }
  if(a.on){
    place(g,x,y,still?0:.13*a.side*sin((v.gclk-a.at)*5),small?.74:1);
    lantern(g,a.big,n,q,small);
    g.restore();
  }
  for(i=0;i<a.guards.length;i++){
    w=guard(v,a.guards[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,s*9,-6,0,3,-5*s,3,deep,aqua);
    g.restore();
  }
  g.restore();
}});
M.solo.genie={floor:1,delay:.08,span:.62,
  scene:function(g,p){
    var a=p.lamp;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*20,a.y+14,a.x,a.y+19,4*s,2,brass,sun);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cut||a.pulses.length!==a.count)return;
    for(var i=0;i<a.guards.length;i++){
      var w=guard(v,a.guards[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+13,0,.52);
      for(var s=-1;s<=1;s+=2)petal(g,s*(1.34-out(t)*.74),1);
      gem(g,0,4,1.1,aqua);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,out=P.out,ramp=P.ramp,pi=Math.PI;
var night='#101932',sea='#0e535f',jade='#28daba',ice='#b9fffb',sun='#fff68c',gold='#ffb32b',rust='#aa4e23',white='#fffdec';
function ally(v,a,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===a.side?w:null;
}
function read(c,events,i){
  var a=c.course,v=c.V,beat=events[i],at=v.gclk;
  if(beat.last)a.end=at;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='wiMark'&&e.k==='aloft'&&e.id===a.id){
      a.lift=at;
      for(var j=0;j<e.ids.length;j++){
        var w=ally(v,a,e.ids[j]);
        if(w&&w.u._wAir>v.sim.t)a.stars.push({id:e.ids[j],until:w.u._wAir});
      }
      if(a.stars.length)c.sfx('swoosh');
    }
    if(e.t!=='buff'||e.s!=='quick'||e.p<=0||!beat.ids||beat.ids.indexOf(e.id)<0)continue;
    var u=ally(v,a,e.id),b=u&&u.u.buffs.quick;
    if(!b||b.p!==e.p||b.t<=0)continue;
    if(a.fast==null)c.sfx('runeTick');
    a.fast=at;a.speed.push({id:e.id,b:b});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('peterpan',big),{guest:'peterpan',tier:big?5:4,own:1,
    motion:big?'나침반을 돌려 하늘길 잇기':'금빛 별가루로 띄우기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.65:.47).castPose(big?ice:sun);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      var l=v.cam.x,r=l+v.W/v.k,top=v.cam.y;

      var a=M.bindCast(c,'course',read,{big:big,side:c.u.side,s:s,stars:[],speed:[],
        x:Math.max(l+43,Math.min(x,r-43)),y:y-top<55?y+37:Math.max(top+(big?14:18),y-51)});
      c.fx('skyCourse',{a:a,dur:c.e.dur+1.16});
    },cancel:M.cancelCast
  });
});
function star(g,x,y,z,hue){
  place(g,x,y,0,z);
  poly(g,night,[0,-11,3,-3,10,0,3,3,0,11,-3,3,-10,0,-3,-3]);
  poly(g,hue,[0,-9,2,-2,8,0,2,2,0,9,-2,2,-8,0,-2,-2]);
  poly(g,white,[0,-6,1,-1,6,0,1,1,0,6,-1,1,-6,0,-1,-1]);
  g.restore();
}
function dial(g,angle,small){
  oval(g,0,0,13,13,night);
  oval(g,0,0,11.7,11.7,gold);
  oval(g,0,0,10.5,10.5,sea);
  oval(g,0,0,8.6,8.6,night);
  if(!small)for(var j=0;j<12;j++){
    g.rotate(pi/6);g.fillStyle=j%3?jade:sun;g.fillRect(-.58,-10,1.16,j%3?1.8:3.7);
  }
  place(g,0,0,angle,1);
  poly(g,night,[-12,0,0,-4,15,0,0,4]);
  poly(g,jade,[-11,0,0,-3,0,3]);
  poly(g,ice,[-11,0,0,-3,0,0]);
  poly(g,gold,[0,-3,14,0,0,3]);
  poly(g,sun,[0,-3,14,0,0,0]);
  oval(g,0,0,2.6,2.6,rust);oval(g,0,0,1.6,1.6,white);g.restore();
}
function flight(v,a,b){
  var w=ally(v,a,b.id);
  return w&&w.u._wAir===b.until&&b.until>v.sim.t&&v.onScreen(w.x,w.y)?w:null;
}

function chart(g,v,a,t,small){
  var n=a.stars.length,last=a.big?[[12,-4],[-12,-4]]:[null];
  place(g,a.x,a.y,0,small?.74:1);g.scale(a.s,1);
  if(a.big){
    dial(g,v.calmN?-.4:-2.8+2.44*out((v.gclk-a.at)/.42),small);
  }
  for(var i=0;i<n;i++){
    if(!flight(v,a,a.stars[i]))continue;
    var q=v.calmN?1:out((t-.045*i)/.32);if(!q)continue;
    var x=a.big?(i%2?-1:1)*(20+8*(i>>1)):(i-(n-1)*.5)*24;
    var y=(a.big?(i%3-1)*7:i%2?-6:3)+5*(1-q);
    var side=a.big?i%2:0,from=last[side];
    if(from){
      var bend=a.big?-4:7;
      stroke(g,from[0],from[1],x,y,bend,3*q,a.big?sea:rust,a.big?ice:sun);

      if(!small&&a.fast!=null){
        var u=ramp((v.gclk-Math.max(a.lift,a.fast)-.19*(a.big?i>>1:i-1))/.32);
        if(u>0&&u<1){
          var dx=x-from[0],dy=y-from[1],h=2*bend*u*(1-u)/Math.hypot(dx,dy);
          oval(g,from[0]+u*dx-h*dy,from[1]+u*dy+h*dx,2,2,white);
        }
      }
    }
    star(g,x,y,(a.big?.55:i===1?1:.68)*q,a.big?jade:gold);
    if(!small){
      for(var j=0;j<3;j++){
        var d=(t*1.3+.33*j+i*.16)%1;
        oval(g,x+4*Math.sin(i+d*5+j),y+4+d*10,.9,1.4*(1-d),j%2?sun:white);
      }
    }
    last[side]=[x,y];
  }
  g.restore();
}
X.kind('skyCourse',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),t=a.lift==null?0:v.gclk-a.lift;
  var h=v.calmN?1:out(t/.38),k=v.calmN?.54:a.fast==null?0:out((v.gclk-a.fast)/.46);
  var w,i;
  g.save();if(a.end!=null)g.globalAlpha*=1-ramp((v.gclk-a.end-.59)/.46);
  if(a.big||a.stars.length)chart(g,v,a,t,small);
  for(i=0;i<a.stars.length;i++){
    w=flight(v,a,a.stars[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,1,s*9,-3-h*5,5*s,3,sea,ice);
      if(!small)star(g,s*9,-3-h*5,.29,a.big?jade:gold);
    }
    g.restore();
  }
  for(i=0;i<a.speed.length;i++){
    var b=a.speed[i];
    w=ally(v,a,b.id);
    if(!w||w.u.buffs.quick!==b.b||b.b.t<=0||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+15,0,1);g.scale(a.s,1);
    for(var j=0;j<(small?1:2);j++){
      place(g,5*k-5*j,0,0,1);
      poly(g,rust,[-4,-4,3,0,-4,4,-2,0]);
      poly(g,sun,[-3,-3,2,0,-3,3,-1,0]);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});
M.solo.peterpan={floor:1,delay:.01,span:1.02,
  scene:function(g,p){
    var a=p.course;if(!a||a.cut||p.landed||!a.big)return;
    place(g,a.x,a.y,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,s*15,0,s*(15+22*p.h),0,6*s,3,sea,ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.course;if(!a||a.cut)return;
    for(var i=0;i<a.stars.length;i++){
      var w=flight(v,a,a.stars[i]);if(!w)continue;
      var q=out((t-.04*i)/.78),s=i%2?-1:1;
      place(g,w.x*16+8,w.y*16+15,0,1);g.scale(s,1);
      stroke(g,0,3,12,-14*q,11,4*(1-q),jade,sun);
      star(g,12,-14*q,.45*(1-q),gold);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#161632',indigo='#35266d',blue='#215bd5',sky='#64dcff',ice='#bdffff',snow='#fffef4';
var brass='#994129',gold='#ffb52b',sun='#fff393',ruby='#d91b59',pink='#ff90a8',mint='#81ffd4';

function read(c,ev,i){
  var a=c.ranks,ids=ev[i].ids,tap={at:c.V.gclk,hits:[]},last=ev[i].t!=='ultPulse';
  a.taps.push(tap);
  if(last)a.end=tap.at;
  while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(!last)continue;
      if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gifts.push({id:e.id,n:e.v});
      if(e.id===a.id&&e.t==='leap'&&e.dash)a.land=[e.x*16+8,e.y*16+13];
      if(e.id===a.id&&e.t==='ride'&&e.kind==='save')a.saved=e.aid;
      continue;
    }
    if(ids&&ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      tap.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+10});
    if(last&&e.t==='status'&&e.s==='mark'&&w.u.st.mark)
      a.marks.push({id:e.id,sign:w.u.st.mark});
  }
  if(!tap.hits.length)return;
  if(last)c.boom('charge').shake(a.big?.23:.15).stop(a.big?.047:.031);
  else if(a.taps.length%3===1)c.sfx('swoosh');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('valkyrie',big),{guest:'valkyrie',tier:big?5:4,own:1,
    motion:big?'두 줄로 선 창 여덟 자루가 번갈아 날아간다':'흰 날개를 펴고 창으로 돌파하기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.31:.19).castPose(big?gold:sky).sfx('wind');
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o;
      var dx=z[0]-o[0],dy=z[1]-o[1],plan=[],wind=c.e.dur||0;
      if(big)for(var j=0;j<c.S.tempo.count;j++)
        plan.push(D.ultPart({tempo:c.S.tempo,at:c.S.beats,bi:0,sub:j}).at);
      if(!c.qid)c.readInstant=read;
      var a=M.bindCast(c,'ranks',c.qid?read:null,{big:big,x:o[0]*16+8,y:o[1]*16+8,
        r:Math.atan2(dy,dx),len:16*Math.hypot(dx,dy),plan:plan,taps:[],marks:[],gifts:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('wingLances',{a:a,dur:wind+1});
        c.fx('wingSeals',{a:a,dur:wind+1.07});
      }
    },cancel:M.cancelCast
  });
});

function feather(g,x,y,r,z,col,small){
  place(g,x,y,r,z);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-6,-6,-19,-3);
  g.lineTo(-16,-2);g.quadraticCurveTo(-22,-2,-29,-6);
  g.bezierCurveTo(-24,0,-19,3,-14,3);g.lineTo(-11,1);g.lineTo(-12,3);
  g.quadraticCurveTo(-3,4,0,0);g.closePath();
  g.lineWidth=1.5;g.strokeStyle=ink;g.stroke();g.fillStyle=col;g.fill();
  stroke(g,-1,0,-27,-5,-4,3.1,snow,snow);
  if(!small)stroke(g,1,0,-22,-2,-1,1.3,blue,ice);
  g.restore();
}
function wings(g,k,big,small){
  for(var s=-1;s<=1;s+=2){
    place(g,-25,0,0,1);g.scale(1,s);
    var n=small?3:5;
    for(var i=n-1;i>=0;i--){
      var f=i/(n-1),z=(1.31-.38*f)*(big?1.18:1),r=.11+.26*k+f*(.14+.8*k);
      feather(g,-9+8*f,-2-f*7*k,r,z,i%2?ice:sky,small);
    }
    poly(g,ink,[0,-1,1,-12,-6,-10,-12,-15,-11,-9,-23,-10,-14,-2,-9,2]);
    poly(g,big?gold:sky,[0,-3,0,-10,-5,-8,-11,-13,-9,-7,-20,-9,-13,-3,-7,0]);
    poly(g,snow,[0,-9,-5,-6,-9,-10,-8,-5,-17,-8,-6,-2]);
    g.restore();
  }
}

function lance(g,big,k,small){
  var base=big?brass:indigo,col=big?gold:sky,hi=big?sun:ice;
  if(k>0)wings(g,k,big,small);
  poly(g,ink,[-70,0,-63,-4,-57,-2,-19,-2,-19,2,-57,2,-63,4]);
  poly(g,base,[-68,0,-63,-2,-18,-1.6,-18,1,-63,2]);
  poly(g,col,[-67,0,-63,-2,-18,-1.6,-18,0]);
  if(!small)for(var j=0;j<4;j++){
    g.fillStyle=gold;g.fillRect(-59+5*j,-2,2,4);
  }
  poly(g,ink,[1,0,-22,-8,-30,-4,-26,0,-30,4,-22,8]);
  poly(g,col,[-2,0,-22,-6.6,-28,-4,-25,0,-28,4,-22,6.6]);
  poly(g,snow,[-2,0,-22,-6.6,-18,-3,-23,0]);
  poly(g,base,[-5,0,-22,5,-18,2,-23,0]);
  poly(g,hi,[-4,0,-20,-2,-23,0,-20,2]);
  poly(g,ink,[-17,0,-26,-6,-36,0,-26,6]);
  poly(g,gold,[-19,0,-26,-5,-34,0,-26,5]);
  poly(g,big?ruby:blue,[-21,0,-26,-3.5,-31,0,-26,3.5]);
  oval(g,-26,-1,1.6,1,snow);
}

function ranks(g,a,time,v,small){
  var n=a.taps.length,last=a.plan.length-1;
  for(var i=small?Math.max(0,n-1):0;i<last;i++){
    var age=i<n?v.gclk-a.taps[i].at:-1;
    if(age>.19||small&&i>n+1)continue;
    var s=i%2?1:-1,row=i>>1,u=sat(1-(a.plan[i]-time)/.12);
    var k=v.calmN?.08:age>=0?1:ramp(u),h=s*(43-row*8);
    var x=(13+row*11)*(1-k)+a.len*k,y=h*(1-k),dy=s*8*sin(pi*k);
    if(v.calmN&&age>=0)continue;
    place(g,x,y+dy,-s*.17*k,.51);
    if(age>=0)g.globalAlpha*=1-out(age/.2);
    else g.globalAlpha*=.78+.22*k;
    if(k>.2)stroke(g,-2*x,-y,0,0,h,6,brass,sun);
    lance(g,true,0,true);
    g.restore();
  }
}
X.kind('wingLances',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var calm=v.calmN,small=M.compact(v),t=v.gclk-a.at;
  var ended=a.end!=null,d=calm?.09:ended?v.gclk-a.end:0;
  var last=a.plan.length-1,pre=ended?1:calm?.41:ramp(1-(a.plan[last]-t)/.18);
  place(g,a.x,a.y,a.r,1);g.globalAlpha*=sat((1-f)*4);
  var col=a.big?gold:sky,hi=a.big?sun:ice;

  if(v.skillPreview)g.scale(1,.79);
  if(a.big)ranks(g,a,t,v,small);
  if(d<.68){
    var open=calm?.8:ended?.34+.66*sin(pi*sat(d/.5)):.8-.64*pre;
    var tip=ended?a.len+7*sin(pi*sat(d/.58)):Math.min(a.len,26)+(a.len-Math.min(a.len,26))*pre;

    var lift=a.big?0:out(d/.38),side=Math.cos(a.r)<-.01?-1:1;
    g.save();g.globalAlpha*=1-ramp((d-.31)/.37);
    for(var s=-1;s<=1;s+=2){
      var y=s*(6+out(d*3)*11);
      stroke(g,0,0,a.len,0,y*2,small?2:5,a.big?brass:blue,hi);
      stroke(g,0,y,a.len,0,y*.63,2,col,snow);
    }
    place(g,tip,-side*lift*19,side*lift*.39,Math.min(small?.66:a.big?1.09:.94,.49+a.len/150));
    lance(g,a.big,open,small);g.restore();g.restore();
  }
  if(ended&&!small){
    for(var i=0;i<10;i++){
      var q=sat((d-.12-i*.018)/.65),dir=i%2?1:-1;
      if(!q||q===1)continue;
      var px=a.len*(.31+i%5*.14)+13*sin(i+q*4),py=dir*(12+29*out(q))+q*q*12;
      feather(g,px,py,dir*(i+2*q),(.37+.13*sin(i))*sin(pi*q),i%3?ice:col,true);
    }
  }
  g.restore();
  if(!a.land)return;
  place(g,a.land[0],a.land[1],0,1);
  for(var j=-1;j<=1;j+=2)stroke(g,-11,0,11,0,j*(6+4*out(d*3)),3,col,snow);
  g.restore();
}});
function unit(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
function marked(v,m){
  var w=unit(v,m.id);return w&&w.u.st.mark===m.sign&&m.sign.t>0?w:null;
}
X.kind('wingSeals',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,small=M.compact(v),calm=v.calmN,i,w,s;
  if(!n)return;
  var b=a.taps[n-1],k=1-ramp((v.gclk-b.at)/.16);
  if(k&&!calm)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];s=n%2?1:-1;
    stroke(g,h.x-8,h.y+s*4,h.x+8,h.y-s*4,0,6*k,a.big?gold:blue,snow);
  }
  if(a.end==null)return;
  var d=calm?.22:v.gclk-a.end,u=out(d/.45);
  g.save();g.globalAlpha*=sat((1-f)*5);
  for(i=0;i<a.marks.length;i++){
    w=marked(v,a.marks[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+14,0,.68+.32*u);
    poly(g,ink,[-8,-5,0,-1,8,-5,5,1,0,4,-5,1]);
    poly(g,ruby,[-7,-4,0,0,7,-4,4,1,0,3,-4,1]);
    poly(g,pink,[-6,-3,0,1,6,-3,0,2]);g.restore();
  }

  for(i=0;i<a.gifts.length;i++){
    var gift=a.gifts[i];w=unit(v,gift.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,.62+gift.n*.01);
    for(s=-1;s<=1;s+=2){
      place(g,s*4,0,0,1);g.scale(-s,1);
      feather(g,0,0,.22+.66*u,small?.25:.36,mint,true);
      if(!small)stroke(g,0,1,-10,-8-6*u,-4,2,mint,snow);
      g.restore();
    }
    g.restore();
  }
  w=unit(v,a.saved);
  if(w&&!small)stroke(g,a.x,a.y+5,w.x*16+8,w.y*16+14,13,4,mint,snow);
  g.restore();
}});
M.solo.valkyrie={floor:1,delay:.04,span:.87,
  scene:function(g,p){
    var a=p.ranks;if(!a||a.cut)return;

    if(a.end!=null&&a.big)return;
    var t=a.big?0:ramp(p.h);
    place(g,a.x,a.y,a.r,1);
    stroke(g,a.len*t,0,a.len,0,0,4*(1-t),blue,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.ranks;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=marked(v,a.marks[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      for(var s=-1;s<=1;s+=2){
        var k=out((t-i*.045)/.52);
        feather(g,s*(2+13*(1-k)),0,s<0?.89:pi-.89,.3*k,gold,true);
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,ink='#14173b',cobalt='#214bb6',sea='#0789ae';
var ice='#69f9ff',white='#f5ffff',violet='#8767ed',pink='#ffafeb';
var copper='#a54031',gold='#ffad31',sun='#fff4a5';
function read(c,events,i){
  var a=c.frost,e=events[i],b={at:c.V.gclk,hits:[]},ids=e.ids||[];
  a.beats.push(b);
  if(e.last)a.end=b.at;

  if(!a.big&&!e.last)a.tags=ids;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=c.V.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+14});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('iceBreak').shake(a.big?.24:.14).stop(.04);
  else c.sfx(a.big?'runeTick':'freeze');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('douma',big),{guest:'douma',tier:big?5:4,own:1,
    motion:big?'얼음꽃 여섯 잎을 차례로 피우기':'금빛 부채로 얼음 붙여 터뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.53:.37).castPose(ice).sfx('wind');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;

      var left=x-v.cam.x,width=v.W/v.k,z=M.compact(v)?.73:1;
      if((s===1?left:width-left)<86*z)s=-s;
      var ox=Math.max(v.cam.x+33*z,Math.min(v.cam.x+width-33*z,x-55*s*z));
      var a=M.bindCast(c,'frost',read,{big:big,side:c.u.side,s:s,x:x,y:y,z:z,
        ox:ox,oy:Math.max(v.cam.y+34*z,Math.min(v.cam.y+v.H/v.k-34*z,y-36*z)),
        on:c.on,wind:c.e.dur,beats:[],tags:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('frostFan',{a:a,dur:a.wind+.81});
    },cancel:M.cancelCast
  });
});

function fan(g,open,tilt,small){
  var da=.025+.126*open,w=32*Math.tan(da);
  place(g,0,13,tilt,1);
  for(var i=0;i<8;i++){
    place(g,0,0,(i-3.5)*2*da,1);g.scale(w,1);
    poly(g,ink,[-1.1,-33,0,-35,1.1,-33,.35,-11,0,2,-.35,-11]);
    poly(g,copper,[-1,-32,0,-34,1,-32,.32,-12,0,1,-.32,-12]);
    poly(g,gold,[-1,-32,0,-34,.93,-32,.31,-13,0,-12,-.31,-13]);
    poly(g,sun,[-1,-32,0,-34,0,-12,-.31,-13]);
    poly(g,sea,[-.86,-29,0,-31,.86,-29,.6,-22,0,-17,-.6,-22]);
    poly(g,ice,[-.86,-29,0,-31,0,-17,-.6,-22]);
    if(!small)poly(g,white,[-.46,-28,0,-30,0,-24]);
    g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*8*da,1);
    poly(g,ink,[-2,3,-1,-34,1,-34,2,3]);poly(g,gold,[-1,2,0,-33,1,2]);
    g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);oval(g,-.5,-.5,1.5,1.5,sun);
  place(g,0,3,-tilt*1.35,1);
  poly(g,ink,[0,-1,4,10,0,13,-4,10]);poly(g,copper,[0,0,3,10,0,12,-3,10]);
  poly(g,pink,[0,0,1,8,-2,10]);oval(g,0,3,2,1.2,gold);
  g.restore();g.restore();
}

function crystal(g,odd,small){
  poly(g,ink,[0,2,-7,-12,-6,-18,0,-27,6,-18,7,-12]);
  poly(g,cobalt,[0,1,-6,-12,-5,-18,0,-25,5,-18,6,-12]);
  poly(g,odd?violet:sea,[0,0,0,-15,5,-18,6,-12]);
  poly(g,odd?pink:ice,[0,-25,5,-18,0,-14,0,-3,-6,-12,-5,-18]);
  poly(g,white,[0,-25,0,-14,-4,-18]);
  if(!small)poly(g,white,[-6,-12,-5,-18,-3,-10,0,-3]);
}
function flower(g,a,t,still,small){
  var n=a.beats.length,age=n?t-a.beats[n-1].at:0;
  var split=still||a.end==null?0:ramp((t-a.end-.17)/.46);
  var turn=still?0:(t-a.at)*.34;
  place(g,0,0,turn,1);
  for(var i=0;i<6;i++){
    var k=still?1:i===n-1?.35+.65*out(age/.18):1;
    place(g,0,0,i*pi/3,1);
    if(i<n){
      g.translate(0,-5-16*split);g.rotate(split*1.7);
      g.scale(k*(1-split),k*(1-split));
      crystal(g,i%2,small);
      if(!small){
        for(var s=-1;s<=1;s+=2){
          place(g,0,-6,s*1.03,.36);crystal(g,0,true);g.restore();
        }
        if(i===n-1)B.spark(g,0,-24,6,white,1-ramp(age/.24));
      }
    }else{
      poly(g,ink,[0,-13,-3,-20,0,-25,3,-20]);
      poly(g,ice,[0,-16,-1.7,-20,0,-24,1.7,-20]);
    }
    g.restore();
  }
  poly(g,ink,[0,-10,9,-5,9,5,0,10,-9,5,-9,-5]);
  poly(g,copper,[0,-9,8,-4,8,4,0,9,-8,4,-8,-4]);
  poly(g,gold,[0,-9,8,-4,4,3,0,7,-8,4,-8,-4]);
  poly(g,sun,[0,-9,4,-3,0,6,-8,-4]);
  B.spark(g,0,-1,6,white,1);g.restore();
}

function seals(g,a,v,b,still,small){
  var wait=still?.6:ramp((v.gclk-b.at)/Math.max(.01,a.wind-b.at+a.at));
  for(var i=0;i<a.tags.length;i++){
    var w=v.vu[a.tags[i]];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.side===a.side)continue;
    place(g,w.x*16+8,w.y*16+14,0,1);
    g.scale(1,.48);
    g.beginPath();g.arc(0,0,8,0,pi*2);
    g.strokeStyle=ink;g.lineWidth=4;g.stroke();g.strokeStyle=ice;g.lineWidth=2;g.stroke();
    g.beginPath();g.arc(0,0,8,-pi/2,pi*(2*wait-.5));g.strokeStyle=gold;g.stroke();
    g.restore();
    if(!small)for(var s=-1;s<=1;s+=2){
      place(g,w.x*16+8+s*6,w.y*16+16,s*.44,.15+.12*wait);
      crystal(g,0,true);g.restore();
    }
  }
}
function impact(g,b,age,last,odd,small,still){
  var k=still?.52:out(age/(last?.36:.22));
  if(k>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,0,1);
    for(var j=-1;j<=1;j+=2){
      if(!last&&j!==(odd?1:-1))continue;
      place(g,j*(4+k*5),-4*k,j*(.25+.84*k),(last?.55:.39)*(1-k*.49));
      crystal(g,odd,true);g.restore();
    }
    if(!small)B.spark(g,0,-4,8*(1-k),white,1);
    g.restore();
  }
}
X.kind('frostFan',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,b=a.beats[n-1],t=v.gclk,age=b?t-b.at:0;
  var last=a.end!=null,small=M.compact(v),still=v.calmN;
  g.save();
  if(last)g.globalAlpha*=1-ramp((age-.28)/.46);
  if(a.on){
    var lift=still?0:sin((t-a.at)*5)*2;
    if(!small&&(!last||age<.26)){
      var power=b?1-ramp(age/.28):0;
      stroke(g,a.ox,a.oy+7,a.x,a.y+3,31,2+3*power,sea,ice);
      if(power>0)stroke(g,a.ox,a.oy+4,a.x+12*a.s,a.y-1,6,5*power,cobalt,white);
    }
    place(g,a.ox,a.oy+lift,0,small?Math.min(a.z,.73):a.z);g.scale(a.s,1);
    if(a.big)flower(g,a,t,still,small);
    else{
      var turn=last?-.1+.76*out(age/.23):-.48+.38*out((t-a.at)/.22);
      var open=last?1-.9*ramp((age-.15)/.35):.08+.92*out((t-a.at)/.32);
      fan(g,still?1:open,still?0:turn,small);
    }
    g.restore();
  }
  if(b){
    if(!a.big&&!last)seals(g,a,v,b,still,small);
    if(age<(last?.36:.22))impact(g,b,age,last,n%2,small,still);
  }
  g.restore();
}});

M.solo.douma={floor:1,delay:.08,span:.66,
  scene:function(g,p){
    var a=p.frost;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-12*s,p.y+8,p.x+8*s,p.y+6,6*s,3,cobalt,ice);
  },
  draw:function(g,p,t,v){
    var a=p.frost;if(!a||a.cut||a.end==null||M.compact(v))return;
    var hits=a.beats[a.beats.length-1].hits,k=out(t);
    for(var i=0;i<hits.length;i++){
      var h=hits[i];
      for(var s=-1;s<=1;s+=2){
        place(g,h.x+s*12*k,h.y-19*k+24*t*t,s*k*4,.27*(1-t));
        crystal(g,s>0,true);g.restore();
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var ink='#11172f',iron='#365377',ice='#77edfb',snow='#ffffe6',teal='#008aab';
var brass='#ac5325',gold='#ffbc46',wine='#870f44',red='#fb1646',peach='#ff9c68';
function target(v,a){
  var w=v.vu[a.tid];
  return w&&!w.gone&&!w.u.veil&&!w.u.dead?w:null;
}
function read(c,events,i){
  var a=c.hawser,e=events[i],b={id:(e.ids||[])[0],at:c.V.gclk,beam:e.i===1,hit:false};
  a.taps.push(b);a.tid=b.id;
  if(e.last)a.end=b.at;
  var w=c.V.vu[b.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0)b.hit=true;

    if(e.t==='knock'&&e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.pull={x:w.tx,y:w.ty,tx:e.x,ty:e.y,at:b.at};
    if(e.t==='status'&&e.s==='mark'&&a.end!=null)a.sign=w.u.st.mark;
  }
  if(!b.hit)return;
  if(a.end!=null)c.boom('zap').shake(a.big?.23:.14).stop(a.big?.05:.03);
  else if(a.pull&&a.pull.at===b.at&&!b.beam)c.sfx('hook');
  else if(a.taps.length===1)c.sfx('arrow');
  else if(b.beam&&a.taps.length===a.teeth+1)c.sfx('zap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('blackmanta',big),{guest:'blackmanta',tier:big?5:4,own:1,
    motion:big?'작살로 끌어와 붉은 빛으로 다섯 번 베기':'작살줄을 감고 두 줄기 빛 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.5:.34).castPose(ice).sfx('charge');
      var v=c.V,from=c.e.from||[c.ux,c.uy],teeth=c.S.tempo.pieces[0];
      var a=M.bindCast(c,'hawser',read,{big:big,tid:M.castTarget(c),teeth:teeth,taps:[],wind:c.S.beats[0]/teeth,
        x:from[0]*16+8,y:from[1]*16+7,tx:c.cx*16+8,ty:c.cy*16+7});

      var s=c.dx<0?-1:1,h=c.dy<-.35?1:-1;
      var left=a.x-(v.cam?v.cam.x:0),top=a.y-(v.cam?v.cam.y:0);
      if(top<60)h=1;
      if(v.H/v.k-top<60)h=-1;
      a.cx=a.x+(left<32?13:v.W/v.k-left<32?-13:-13*s);
      a.cy=a.y+36*h;
      c.fx('hawser',{x:from[0],y:from[1],x1:c.cx,y1:c.cy,a:a,dur:c.e.dur+.76});
    },cancel:M.cancelCast
  });
});

function spool(g,a,turn,gap,hot,small){
  var edge=hot?red:teal,light=hot?peach:ice;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    poly(g,ink,[-14,6,-18,13,-6,12,7,6,11,0,-4,0]);
    poly(g,iron,[-12,6,-16,11,-6,10,5,6]);
    if(gap>9){
      poly(g,ink,[-7,6,1,gap+4,9,gap,-1,5]);
      poly(g,iron,[-5,7,2,gap+3,7,gap,-1,6]);
      B.line(g,-3,8,3,gap,1.4,gold,1);
    }
    place(g,3,gap,0,1);
    poly(g,ink,[-5,-1,0,6,10,6,19,1,12,-3,5,-3]);
    poly(g,edge,[-2,-1,1,5,9,5,17,1,12,-2,5,-2]);
    poly(g,light,[2,4,9,4,17,1,7,2]);
    poly(g,snow,[11,0,17,1,12,2,8,1]);
    if(a.big)poly(g,gold,[-2,0,2,5,10,8,1,8,-5,1]);
    g.restore();g.restore();
  }
  oval(g,0,0,12,12,ink);oval(g,0,0,10.4,10.4,iron);
  place(g,0,0,turn,1);
  for(var j=0;j<6;j++){
    g.rotate(Math.PI/3);
    poly(g,brass,[2,-2,10,-3,11,1,2,3]);
    poly(g,gold,[4,-2,10,-3,10,0,4,1]);
    if(!small)poly(g,snow,[8,-2,10,-3,10,-1,8,0]);
  }
  g.restore();
  oval(g,0,0,6,6,ink);oval(g,0,0,4.4,4.4,edge);
  for(var k=0;k<a.teeth;k++){
    var y=(k-(a.teeth-1)/2)*4;
    B.line(g,-15,y,-11,y,2.6,ink,1);
    B.line(g,-15,y,-12,y,1.5,k<a.taps.length-(hot?a.teeth:0)?light:iron,1);
  }
  poly(g,snow,[-3,0,1,-3,3,0,1,3]);
}
function hook(g,latch,big){
  poly(g,ink,[-24,-3,-8,-3,6,0,-8,3,-24,3]);
  poly(g,gold,[-23,-1.6,-6,-1.6,0,0,-6,1.6,-23,1.6]);
  for(var s=-1;s<=1;s+=2){
    place(g,-3,0,0,1);g.scale(1,s);g.rotate(-.39*latch);
    poly(g,ink,[8,0,-13,9,-10,3,-17,2,-18,0]);
    poly(g,teal,[6,0,-11,7,-8,2,-15,1,-15,0]);
    poly(g,s===1?ice:snow,[6,0,-11,7,-6,2]);
    if(big)poly(g,ice,[-9,1,-18,6,-16,2]);
    g.restore();
  }
  oval(g,-19,0,3.8,3.8,ink);oval(g,-19,0,2.2,2.2,gold);
}
function tether(g,d,sag,small){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.5,sag,d,0);
  g.strokeStyle=ink;g.lineWidth=4;g.stroke();
  g.strokeStyle=gold;g.lineWidth=2.1;g.stroke();
  if(!small){
    g.setLineDash([2,3]);g.lineDashOffset=-d;g.strokeStyle=snow;g.stroke();g.setLineDash([]);
  }
}
function cut(g,d,big,k,spread,small,scale){
  for(var s=-1;s<=1;s+=2){
    var x=18*scale,y=spread*s*scale;
    if(!small)B.line(g,x,y,d,0,8+k*3,red,.24);
    B.line(g,x,y,d,0,(big?5:3)+2*k,red,1);
    B.line(g,x,y,d,0,1.3+k,snow,1);
    if(big&&!small)stroke(g,x,y,d,0,s*(6+k*10),1.5+k,red,peach);
  }
}
function spark(g,d,big,beam,k,n){
  place(g,d,0,(n%2?1:-1)*.46,1);
  var len=(big?25:17)*k,col=beam?red:teal,tip=beam?gold:ice;
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,0,0,s*len,s*3,7*k,col,snow);
    stroke(g,1,0,11*k,s*len*.63,s,3*k,tip,snow);
  }
  B.spark(g,0,0,9*k,snow,1);g.restore();
}
function marked(a,w){
  return w&&a.sign&&a.sign.t>0&&w.u.st.mark===a.sign;
}
function lock(g,w,r,big){
  place(g,w.x*16+8,w.y*16+7,0,1);
  for(var j=0;j<4;j++){
    g.rotate(Math.PI/2);
    poly(g,ink,[r,0,r+5,-6,r+4,0,r+5,6]);
    poly(g,big?gold:red,[r+1,0,r+4,-4,r+3,0,r+4,4]);
  }
  g.restore();
}
X.kind('hawser',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var w=target(v,a),n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compact(v);
  if(!w&&a.tid!=null)return;
  var tx=w?w.x*16+8:a.tx,ty=w?w.y*16+7:a.ty,dx=tx-a.cx,dy=ty-a.cy;
  var d=Math.hypot(dx,dy),scale=small?.72:a.big?1:.88,beam=b&&b.beam;
  var dt=b?v.gclk-b.at:0,k=b&&b.hit&&!still?1-ramp(dt/.18):0;
  var t=a.end==null?-1:v.gclk-a.end,fade=1-ramp((t-.14)/.24);
  var fly=b?1:still?.35:ramp((v.gclk-a.at)/a.wind)*.96;

  var open=beam?1:a.pull?(still?1:ramp((v.gclk-a.pull.at)/.17)):0;
  var gap=6+open*(a.big?9+(beam&&!small?4*k:0):4);
  var tip=21*scale+(d-21*scale)*fly;
  place(g,a.cx,a.cy,Math.atan2(dy,dx),1);
  g.globalAlpha*=fade;
  if(beam){
    if(b.hit)cut(g,d,a.big,k,gap,small,scale);
  }else{

    var tight=a.pull&&w&&(w.x!==a.pull.tx||w.y!==a.pull.ty);
    var sag=tight||still?0:Math.min(18,tip*.32)*(1-k);
    tether(g,tip-19*scale,dx<0?-sag:sag,small);
    place(g,tip,0,0,scale);
    hook(g,b?1-.31*k:0,a.big);g.restore();
  }
  place(g,0,0,0,scale);
  spool(g,a,still?0:tip/10-.51*(n-k),gap,beam,small);g.restore();
  if(k&&!small)spark(g,d,a.big,beam,k,n);
  g.restore();
  if(t>=0&&marked(a,w)){
    g.save();g.globalAlpha*=1-ramp((t-.37)/.25);
    lock(g,w,still?9:9+8*(1-out(t/.32)),a.big);g.restore();
  }
}});
M.solo.blackmanta={floor:0,delay:.07,span:.56,
  scene:function(g,p){
    var a=p.hawser;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.cx,a.cy,a.x,a.y,s*11,3,iron,ice);
  },
  draw:function(g,p,t,v){
    var a=p.hawser;if(!a||a.cut||a.end==null)return;
    var w=target(v,a);if(!marked(a,w))return;
    place(g,w.x*16+8,w.y*16+13,0,1);
    for(var s=-1;s<=1;s+=2){
      var x=s*(13+21*(1-out(t*2)));
      stroke(g,x,-2,0,5,s*4,5,wine,peach);
      stroke(g,0,-5,x,-2,s*4,3,red,gold);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,ramp=P.ramp;
var ink='#31143f',rose='#eb286c',pink='#ff91ba',peach='#ffe2be',gold='#ffbb39',white='#ffffe6';
var pine='#084854',mint='#73ffc0',blue='#82ecff',violet='#8650db';

function read(c,events,i){
  var a=c.press,ids=events[i].ids,b={at:c.V.gclk,heals:Object.create(null)};
  a.doses.push(b);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t)||e.t==='wiFour')break;
    if(!ids||ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)b.heals[e.id]=(b.heals[e.id]||0)+e.v;
    if(a.doses.length!==1)continue;
    if(e.t==='cleanse'&&a.big)a.clean.push(e.id);
    if(e.t==='buff'&&e.p>0&&/^(def|quick|atk)$/.test(e.s))
      a.gifts.push({id:e.id,k:e.s,buff:w.u.buffs[e.s]});
  }
  if(a.doses.length===1&&a.clean.length)c.sfx('star');
  else if(Object.keys(b.heals).length)c.sfx(a.doses.length===a.count?'heal':'water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tamayo',big),{guest:'tamayo',own:1,tier:big?5:4,
    motion:big?'네 송이를 차례로 눌러 약 짜기':'향수병에서 꽃향기 세 번 뿜기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.5:.32).castPose(big?blue:pink);

      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,top=y-v.cam.y;
      var s=left>v.W/v.k/2?-1:1,room=s<0?left:v.W/v.k-left;
      var a=M.bindCast(c,'press',read,{x:x+Math.min(58,room-25)*s,
        y:y+(top+45>v.H/v.k?-22:24),
        s:s,big:big,count:c.S.tempo.count,on:c.on,doses:[],clean:[],gifts:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('petalPress',{a:a,dur:c.e.dur+.69});
    },cancel:M.cancelCast
  });
});

function bloom(g,x,y,k,h,col){
  place(g,x,y,.45*h,k);
  g.beginPath();
  for(var j=0;j<5;j++){
    g.save();g.rotate((j-2)*1.257*h);g.moveTo(0,1);
    g.bezierCurveTo(-7,-5,-3,-10,0,-7);
    g.bezierCurveTo(3,-10,7,-5,0,1);g.restore();
  }
  g.strokeStyle=ink;g.lineWidth=2;g.stroke();
  g.fillStyle=col;g.fill();
  oval(g,0,0,2.7,2.7,rose);oval(g,-.6,-.5,1.8,1.8,white);
  g.restore();
}
function bottle(g,a,n,q,k,small){
  var big=a.big,col=big?blue:pink,h=big?6*q:3*q,i;

  if(big){
    poly(g,ink,[-14,-7,-14,12,14,12,14,-7,17,-7,17,16,-17,16,-17,-7]);
    for(i=-1;i<=1;i+=2)B.line(g,15*i,-5,15*i,14,1.8,gold,1);
  }else{
    stroke(g,1,-8,20,-4,-10,4,ink,gold);
    oval(g,17+q*2,-3,7-q*3,6+q,ink);
    oval(g,17+q*2,-4,6-q*3,4+q,rose);
    oval(g,16+q*2,-6,3-q*2,1.6,peach);
  }
  oval(g,0,5,big?14:12,12,ink);oval(g,0,5,big?12:10,10,col);
  oval(g,0,5,big?11:9,9,ink);

  var level=2+(n-1+P.out(k*2))*8/a.count;
  oval(g,0,level*.5+7,big?10:8,7-level*.5,big?violet:rose);
  oval(g,0,level,8,1.8,col);
  stroke(g,-9,6,-1,-4,-5,3,white,white);
  if(!small)B.spark(g,6,5,4,white,1);
  poly(g,gold,[-10,13,10,13,12,16,-12,16]);
  poly(g,ink,[-6,-3,-6,-10,6,-10,6,-3,-13,-3,-18,-1,-18,-8,-13,-6]);
  poly(g,gold,[-5,-4,-5,-10,5,-10,5,-4,-13,-4,-17,-3,-17,-7,-13,-5]);
  place(g,0,h,0,1);
  for(i=0;i<a.count;i++){
    var r=(i-(a.count-1)/2)*(big?11:13),y=-27+.42*Math.abs(r);
    var active=i===n-1,open=i<n;
    stroke(g,0,-9,r,y,r*.16,4,pine,mint);
    bloom(g,r,y,(open?.74:.53)+(active?.32*q:0),active?.12+.88*P.out(k*2):open?1:.1,
      open?i%2?peach:pink:mint);
  }
  if(big){
    oval(g,0,-13,18,4,ink);oval(g,0,-14,17,3,gold);
    oval(g,0,-15,14,2,rose);oval(g,0,-15,8,1,peach);
  }else oval(g,0,-10,7,2,peach);
  g.restore();
}
function friend(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
function herbs(g,a,v,k){
  var i,w,h;
  for(i=0;i<a.gifts.length;i++){
    h=a.gifts[i];w=friend(v,h.id);
    if(!w||!h.buff||w.u.buffs[h.k]!==h.buff||h.buff.t<=0||h.buff.p<=0)continue;
    place(g,w.x*16+8,w.y*16+16,0,.75+k*.25);
    if(h.k==='def')poly(g,blue,[-7,-3,0,0,7,-3,5,2,0,5,-5,2]);
    else if(h.k==='atk')poly(g,pink,[-7,1,0,-7,7,1,0,-2]);
    else for(var j=0;j<2;j++)stroke(g,-9,-j*4,9,-5-j*4,2,4,gold,white);
    g.restore();
  }
}
X.kind('petalPress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.doses.length;if(a.cut||!n)return;
  var b=a.doses[n-1],small=M.compact(v),k=v.calmN?.45:ramp((v.gclk-b.at)/.5);
  var q=v.calmN?.68:Math.sin(Math.PI*k),z=small?.74:1;
  g.save();g.globalAlpha*=B.sat(7*(1-f));
  if(a.on){
    place(g,a.x,a.y,0,z);g.scale(a.s,1);bottle(g,a,n,q,k,small);g.restore();
  }
  var links=0,w,x,y;
  if(k<1){
    g.save();g.globalAlpha*=1-k*k;
    for(var id in b.heals){
      w=friend(v,id);if(!w)continue;
      x=w.x*16+8;y=w.y*16+15;
      var r=2+n*.64;
      if(a.on&&!small&&Math.hypot(x-a.x,y-a.y)<125&&links++<3)
        stroke(g,a.x-17*z*a.s,a.y-5*z,x,y,-18*a.s,r*q,rose,peach);
      stroke(g,x-10,y-5,x+10,y-5,13,r,pine,mint);
      if(!small)B.spark(g,x+9,y-7*k,r,white,1);
    }
    if(n===1)for(var i=0;i<a.clean.length;i++){
      w=friend(v,a.clean[i]);if(!w)continue;
      x=w.x*16+8;y=w.y*16+14;
      for(var s=-1;s<=1;s+=2)stroke(g,x,y,x+s*13,y-18*k,s*10,5,blue,white);
    }
    g.restore();
  }
  herbs(g,a,v,q);
  g.restore();
}});
M.solo.tamayo={floor:0,delay:.08,span:.65,
  scene:function(g,p){
    var a=p.press;if(!a||a.cut)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x,a.y+17,a.x+22*s,a.y+10,8*s,6,pine,mint);
  },
  draw:function(g,p,t){
    var a=p.press;if(!a||a.cut||a.doses.length!==a.count)return;

    for(var i=0;i<4;i++){
      var s=i%2?1:-1,r=P.out(t),x=a.x+s*(10+r*(i<2?13:17)),y=a.y-10+r*(i<2?-24:19);
      stroke(g,a.x,a.y-11,x,y,s*11,4*(1-t),violet,peach);
      place(g,x,y,s*(t*4+i),1-.55*t);
      stroke(g,0,5,0,-7,4,7,i<2?blue:pink,white);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat,pi=Math.PI;
var ink='#181128',steel='#495478',blue='#208ed4',ice='#97ebff',white='#ffffeb',gold='#ffbf49';
var wine='#8c1e34',red='#ec3325',fire='#ff791b',sun='#ffeb65';
function read(c,events,i){
  var a=c.orbit,e=events[i],last=e.last,b={id:(e.ids||[])[0],at:c.V.gclk,axe:a.taps.length%2===1,hit:false};
  a.taps.push(b);a.tid=b.id;
  if(last)a.end=b.at;
  var w=c.V.vu[b.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      b.hit=true;b.heavy=!!e.heavy;b.x=w.x*16+8;b.y=w.y*16+7;
      a.hits++;
    }
    if(!last)continue;
    if(e.t==='status'&&e.s==='burn')a.burn=w.u.st.burn;
    if(e.t==='knock'&&!e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.push={x:w.tx,y:w.ty,tx:e.x,ty:e.y};
  }
  if(!b.hit)return;
  if(last)c.boom(b.heavy?'quakeHit':'slam').shake(b.heavy?.32:.16).stop(b.heavy?.068:.036);
  else if(a.hits%4===1)c.sfx(b.axe?'slash':'hook');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gyomei',big),{guest:'gyomei',tier:big?5:4,own:1,
    motion:big?'달군 철구와 도끼로 마지막 한 번에 내리치기':'철구와 도끼로 번갈아 열 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.48:.3).castPose(big?fire:ice);
      var from=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'orbit',read,{big:big,tid:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],hits:0,
        x:from[0]*16+8,y:from[1]*16+7,tx:c.cx*16+8,ty:c.cy*16+7});
      c.fx('ironOrbit',{a:a,x:from[0],y:from[1],x1:c.cx,y1:c.cy,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});

function axe(g,hot){
  var c=hot?red:blue,h=hot?sun:ice;
  poly(g,ink,[-5,-12,1,-11,-1,17,-8,22,-9,16,-6,9]);
  poly(g,wine,[-4,-10,0,-10,-2,16,-7,20,-7,16,-5,10]);
  B.line(g,-2,-9,-4,14,1.5,gold,1);
  for(var i=0;i<3;i++)B.line(g,-7,6+i*3,-2,8+i*3,1.2,h,1);
  poly(g,ink,[-11,-10,-4,-8,4,-9,12,-14,16,-6,15,5,8,13,3,7,4,1,-4,-3,-12,-2]);
  poly(g,steel,[-10,-8,-3,-6,4,-8,11,-12,14,-5,13,5,8,11,5,7,6,0,-3,-4,-10,-3]);
  poly(g,c,[-1,-5,11,-10,13,-2,11,6,6,6,8,0]);
  poly(g,h,[11,-12,15,-5,14,5,8,11,11,3,12,-5]);
  poly(g,white,[11,-12,15,-5,14,5,13,-3]);
  poly(g,gold,[-10,-8,-7,-7,-8,-4,-11,-3]);
  oval(g,-2,-5,3,3,ink);oval(g,-2,-5,1.8,1.8,gold);
}

function weight(g,hot,spin,small){
  var c=hot?red:blue,h=hot?sun:ice;
  place(g,0,0,spin,1);
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    poly(g,ink,[6,-5,16,-1,16,1,6,5]);
    poly(g,h,[8,-3,15,0,8,2]);poly(g,c,[8,0,15,0,8,2]);
  }
  oval(g,0,0,11,11,ink);oval(g,0,0,9.5,9.5,hot?wine:steel);
  for(j=0;j<3;j++){
    g.rotate(2*pi/3);
    poly(g,c,[0,-3,8,-5,10,0,8,4,1,2]);
    poly(g,h,[0,-1,10,0,7,2,0,1]);
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,3.2,3.2,hot?sun:gold);
  g.restore();
  if(!small)stroke(g,-9,0,0,-9,-5,4,h,white);
}

function chain(g,x,y,bend,hot,small){
  var d=Math.hypot(x,y),n=Math.min(16,Math.ceil(d/5)),h=hot?gold:ice;
  if(d<2)return;
  place(g,0,0,Math.atan2(y,x),1);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d/2,bend,d,0);
  g.strokeStyle=ink;g.lineWidth=3.6;g.stroke();
  g.strokeStyle=hot?red:steel;g.lineWidth=1.7;g.stroke();
  if(small){
    g.setLineDash([2.6,2]);g.strokeStyle=h;g.stroke();
  }else for(var i=0;i<n;i++){
    var t=(i+.5)/n;
    place(g,t*d,2*bend*t*(1-t),Math.atan2(2*bend*(1-2*t),d),1);
    if(i%2)B.line(g,-3,0,3,0,1.8,h,1);
    else{
      oval(g,0,0,4,3,ink);oval(g,0,-.25,3.2,2.1,h);oval(g,0,0,1.9,1.1,ink);
    }
    g.restore();
  }
  g.restore();
}
function swing(g,a,d,n,f,t,lower,small,still,short){
  var last=t>=0,b=a.taps[n-1],s=lower?1:-1,wind=a.big&&n===a.plan.length-1;
  var active=b&&b.axe===lower,clash=last&&b.heavy,hot=a.big&&a.hits>=(lower?2:1);
  var q=active?1-ramp(f):ramp(f);
  if(!n)q=lower?0:ramp(f);
  if(wind)q=active?1-ramp(f*2.7)+ramp((f-.5)*2):ramp((f-.5)*2);
  if(last)q=clash||active?1-ramp((t-.07)/.28):0;
  if(still)q=last?.86:.56;
  var z=(small?.65:.82)*(clash?1.21:1),reach=Math.max(d-12*z,d*.56);

  var lift=wind?(lower?26:33):23;
  if(lower&&short)lift=clash?7:wind?19:17;
  var x=reach-(1-q)*(reach*.52+4),y=s*((clash||still?12:4)*z+(1-q)*lift);
  var rot=lower?-.12-.86*(1-q):0;
  var cx=lower?x-z*(6*Math.cos(rot)+17*Math.sin(rot)):x;
  var cy=lower?y+z*(17*Math.cos(rot)-6*Math.sin(rot)):y;
  if(!small){
    var tail=s*(lift+5);
    stroke(g,reach*.34,tail,x+8*z,y,-tail*.5,5+q*4,hot?red:blue,hot?sun:ice);
  }

  place(g,6,2,0,1);
  chain(g,cx-6,cy-2,s*(4+12*(1-q)),hot,small);g.restore();
  place(g,x,y,rot,z);
  if(lower)axe(g,hot);else weight(g,hot,still?0:(n+f)*.65,small);
  g.restore();
}
function visible(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
function burning(w,a){return visible(w)&&a.burn&&a.burn.t>0&&w.u.st.burn===a.burn;}
function embers(g,w,t,still){
  place(g,w.x*16+8,w.y*16+11,0,1);
  for(var j=-1;j<=1;j++){
    var x=j*7,h=still?11:12+4*Math.sin(14*t+j*2);
    poly(g,wine,[x-5,2,x-3,-6,x-4,-h,x+1,-6,x+3,-9,x+5,0,x,4]);
    poly(g,fire,[x-4,1,x-2,-5,x-3,-h+2,x+2,-4,x+3,0,x,3]);
    poly(g,sun,[x-2,1,x-1,-6,x+2,1]);
  }
  g.restore();
}

function skid(g,p,w,t,hot){
  var dx=p.tx-p.x,dy=p.ty-p.y,len=Math.hypot(dx,dy);
  var d=16*len*sat(((w.x-p.x)*dx+(w.y-p.y)*dy)/(len*len));
  if(d<3)return;
  place(g,p.x*16+8,p.y*16+14,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((t-.19)/.21);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,2*s,d,3*s,s*3,4,ink,hot?fire:ice);
    for(var x=3;x<d;x+=8){
      var y=s*(4+(x%3));
      poly(g,ink,[x-3,y,x-1,y+s*4,x+2,y+s*2,x+1,y]);
      poly(g,hot?gold:ice,[x-2,y,x-1,y+s*3,x+1,y+s*2]);
    }
  }
  g.restore();
}

X.kind('ironOrbit',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,b=a.taps[n-1],w=v.vu[a.tid],u=v.vu[a.id],small=M.compact(v),still=v.calmN;
  var x=u?u.x*16+8:a.x,y=u?u.y*16+7:a.y;
  var dt=b?v.gclk-b.at:v.gclk-a.at,t=a.end==null?-1:dt;
  var dx=(w?w.x*16+8:a.tx)-x,dy=(w?w.y*16+7:a.ty)-y;
  var r=Math.atan2(dy,dx),s=dx<0?-1:1,d=Math.hypot(dx,dy);
  if(a.push&&t<.4&&visible(w)&&!small)skid(g,a.push,w,t,b.heavy);
  if((a.tid==null||visible(w))&&t<.42){
    var span=n?a.plan[n]-a.plan[n-1]:a.plan[0],hold=n?.024:0;
    var phase=t<0?sat((dt-hold)/Math.max(.025,span-hold)):0;
    place(g,x,y,r,1);g.scale(1,s);g.globalAlpha*=1-ramp((t-.13)/.28);
    swing(g,a,d,n,phase,t,true,small,still,v.skillPreview&&v.H/v.k<112);
    swing(g,a,d,n,phase,t,false,small,still);
    g.restore();
  }
  if(b&&b.hit&&!still&&!(w&&w.u.veil)&&dt<(b.heavy?.34:.14)){
    var k=1-ramp(dt/(b.heavy?.34:.14));
    place(g,b.x,b.y,b.axe?.72:-.72,(b.heavy?1.35:small?.54:.82)*k);
    stroke(g,-22,0,22,0,0,7,a.big?fire:blue,white);
    B.spark(g,0,0,9,white,1);
    g.restore();
  }
  if(t>=0&&burning(w,a)){
    g.save();g.globalAlpha*=1-ramp((t-.43)/.28);
    embers(g,w,t,still);g.restore();
  }
}});
M.solo.gyomei={floor:1,delay:.05,span:.56,
  scene:function(g,p){
    var a=p.orbit;if(!a||a.cut||p.landed)return;
    var col=a.big&&a.hits?red:blue;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x-17,p.y+s*3,p.x+18,p.y-s*3,s*(18+p.pulse*8),3,col,a.big?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.orbit;if(!a||a.cut||a.end==null)return;
    var b=a.taps[a.taps.length-1],w=v.vu[b.id];if(!b.heavy||w&&w.u.veil)return;

    for(var i=-3;i<=3;i++){
      var h=25+(i*7+24)%19,x=i*12*t,y=38*t-4*t*(1-t)*h;
      stroke(g,b.x+x*.6,b.y+y*.75,b.x+x,b.y+y,4,3,red,sun);
      B.spark(g,b.x+x,b.y+y,3*(1-t),gold,1);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#18133c',deep='#302874',amethyst='#744edc',lilac='#cea6ff',sky='#378aec';
var cyan='#58f3ff',white='#f5ffff',gold='#ffb12e',cream='#fff79f',coral='#ff4f75';
function pos(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.veil)return {id:id,x:w.x*16+8,y:w.y*16+8};
}
function read(c,ev,i){
  var a=c.cell,v=c.V,e=ev[i],b={at:v.gclk,links:[]},ids=e.ids||[];
  a.beats.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0&&ids.indexOf(h.id)>=0)b.hit=pos(v,h.id);
    if(h.t!=='chain'||h.id!==a.id)continue;

    var from=pos(v,h.a),to=pos(v,h.b);
    if(from&&to)b.links.push({from:from,to:to,wet:v.vu[h.b].u.side===c.u.side});
  }
  if(!b.hit&&!b.links.length)return;
  if(e.last)c.boom('thunderBig').shake(a.big?.26:.18).stop(.045);
  else c.sfx(a.big&&a.beats.length%2?'runeTick':'zap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('storm',big),{guest:'storm',tier:big?5:4,own:1,
    motion:big?'태풍의 눈에서 번개 여덟 번 내리기':'먹구름을 세 번 울려 번개 잇기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.51:.35).castPose(big?cyan:cream).sfx('wind');
      var v=c.V,s=c.dx<0?-1:1,x=c.cx*16+8,y=c.cy*16+8;

      var z=M.compact(v)?.71:1,top=y-v.cam.y,width=v.W/v.k;
      var gap=top<53*z?58:42;
      if((s>0?x-v.cam.x:v.cam.x+width-x)<(gap+38)*z)s=-s;
      var a=M.bindCast(c,'cell',read,{big:big,beats:[],z:z,s:s,
        x:Math.max(v.cam.x+38*z,Math.min(x-s*gap*z,v.cam.x+width-38*z)),
        y:Math.max(v.cam.y+22*z,Math.min(y-46*z,v.cam.y+v.H/v.k-22*z))});
      if(c.on||c.vis(c.cx,c.cy))c.fx('rainCell',{a:a,dur:c.e.dur+.91});
    },

    chain:function(){},cancel:M.cancelCast
  });
});

function cloud(g,t,k,small){
  var swell=sin(t*4)*1.4;
  oval(g,0,3,30,10,ink);
  for(var i=-2;i<=2;i++){
    var x=i*12,y=i*i*2.7-7+(i%2?swell:-swell),r=13-1.45*i*i;
    oval(g,x,y,r+1,r+1,ink);oval(g,x,y,r,r,sky);
    oval(g,x,y+2,r,r-1,deep);
    if(!small)stroke(g,x-r*.7,y-r*.53,x+r*.56,y-r*.62,-r*.58,2.3,cyan,white);
  }
  oval(g,1,5,26,7,deep);
  for(i=-1;i<=1;i++){
    x=i*14;y=5+(i%2?swell:0);
    oval(g,x,y,10,7,amethyst);oval(g,x,y+2,10,6,ink);
  }
  poly(g,k>.5?cream:gold,[-25,7,-9,6,-11,9,4,5,2,9,25,6,0,12,0,9,-15,12,-13,9]);
  if(!small)for(i=0;i<9;i++){
    var u=(t*1.83+i*.37)%1;
    x=i*6-26+u*6;y=13+u*17;
    stroke(g,x,y,x+2,y+5,0,1.4*(1-u),sky,cyan);
  }
}

function cyclone(g,t,n,k,small){
  g.save();g.scale(1,.52);
  oval(g,0,2,30,29,ink);
  place(g,0,0,t*2.6,1);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    g.beginPath();g.moveTo(-14,7);
    g.bezierCurveTo(-30,0,-35,-28,-10,-37);
    g.bezierCurveTo(-21,-28,-13,-17,-2,-18);
    g.bezierCurveTo(13,-19,15,-13,19,-7);
    g.bezierCurveTo(6,-12,-11,-7,-14,7);
    g.fillStyle=deep;g.fill();g.lineWidth=1.8;g.strokeStyle=ink;g.stroke();
    stroke(g,-17,3,-10,-36,-23,12,amethyst,lilac);
    stroke(g,-23,-26,18,-9,10,8,sky,cyan);
    if(!small){
      var bulge=sin(t*4+i*2);
      oval(g,-23,-17,6+bulge,8,lilac);oval(g,-21,-15,7,8,amethyst);
      oval(g,-27,-9,5,6+bulge,lilac);oval(g,-25,-7,5,6+bulge,amethyst);
      stroke(g,-16,-19,14,-13,-8,4,cyan,white);
      stroke(g,-28,-5,-22,-33,-12,2,lilac,white);
    }
  }
  g.restore();
  var r=14-3*k;
  oval(g,0,0,r+3,r+3,ink);oval(g,0,0,r,r,cyan);
  oval(g,0,0,r-2,r-2,ink);
  for(i=0;i<8;i++){
    var angle=i*pi/4-pi/2;
    oval(g,cos(angle)*19,sin(angle)*19,2.5,3.4,ink);
    oval(g,cos(angle)*19,sin(angle)*19,1.85,2.6,i<n?cream:amethyst);
  }
  g.restore();
  B.spark(g,0,1,4+6*k,white,.95);
}

function bolt(g,x,y,q,hue,bright,main,w,phase,small){
  var dx=q.x-x,dy=q.y-y,d=Math.hypot(dx,dy);if(d<1)return;
  var bend=Math.min(d*.16,main?7:3)*phase;
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(.38*d,bend);
  g.lineTo(.34*d,-.33*bend);g.lineTo(.72*d,-.69*bend);
  g.lineTo(.64*d,.34*bend);g.lineTo(d,0);
  g.lineJoin='bevel';
  if(!small){
    g.save();g.globalAlpha*=.35;g.lineWidth=2.1*w;g.strokeStyle=hue;g.stroke();g.restore();
  }
  g.strokeStyle=hue;g.lineWidth=w;g.stroke();
  g.strokeStyle=bright;g.lineWidth=.45*w;g.stroke();
  if(main&&!small){
    poly(g,hue,[.38*d,bend,.24*d,2*bend,.31*d,1.94*bend,.27*d,3*bend,.37*d,1.68*bend,.3*d,1.7*bend,.4*d,bend]);
    poly(g,bright,[.38*d,bend,.27*d,1.91*bend,.33*d,1.75*bend]);
    poly(g,bright,[.7*d,-.6*bend,.62*d,-2*bend,.81*d,-2.53*bend,.66*d,-1.88*bend]);
  }
  g.restore();
}
function discharge(g,a,b,age,k,z,small,still){
  var big=a.big,hue=big?sky:gold,core=big?white:cream,last=a.end!=null;
  var n=a.beats.length,phase=still?1:(n%2?1:-1)*(1+.27*sin(33*age));
  if(b.hit&&k>0){
    var at=big?0:(n-2)*13*z;
    g.save();g.globalAlpha*=1-(1-k)*(1-k);
    bolt(g,a.x+at*a.s,a.y+(big?0:9*z),b.hit,hue,white,true,(last?7:5)*(.37+.63*k),phase,small);
    B.spark(g,b.hit.x,b.hit.y,3+7*k,core,1);
    g.restore();
  }

  for(var i=0;i<b.links.length;i++){
    var l=b.links[i],f=still?.5:ramp((age-i*.055)/.17);
    var power=1-Math.abs(2*f-1);
    g.save();g.globalAlpha*=1-ramp((age-.32)/.34);
    bolt(g,l.from.x,l.from.y,l.to,l.wet?coral:hue,white,false,2.5+power*1.7,i%2?-1:1,small);
    B.spark(g,l.to.x,l.to.y,2+5*power,l.wet?coral:core,1);
    g.restore();
  }
}
X.kind('rainCell',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,clock=v.gclk-a.at;
  var n=a.beats.length,b=a.beats[n-1],age=b?v.gclk-b.at:0,last=a.end!=null;
  var k=b?(still?.5:1-ramp(age/(last?.39:a.big?.23:.32))):0;
  var t=still?0:clock,z=small?Math.min(a.z,.71):a.z;
  var shrink=last&&!still?ramp((age-.15)/.52):0;
  g.save();
  if(last)g.globalAlpha*=1-ramp((age-.47)/.38);
  z*=(still?1:.66+.34*out(clock/.2))*(1-.74*shrink);
  place(g,a.x,a.y,0,z);
  g.scale(a.s,1);
  if(!small)B.glow(g,0,0,39,a.big?amethyst:sky,.48);
  if(a.big)cyclone(g,t,n,k,small);
  else cloud(g,t,k,small);
  g.restore();
  if(b)discharge(g,a,b,age,k,z,small,still);
  g.restore();
}});
function wind(g,q,r,k,col){
  for(var s=-1;s<=1;s+=2){
    place(g,q.x,q.y+6,0,1);g.scale(s,.45*s);
    stroke(g,-r,0,r,1,2*r,4*k,amethyst,col);
    g.restore();
  }
}

M.solo.storm={floor:1,delay:.16,span:.68,
  scene:function(g,p){
    var a=p.cell;if(!a||a.cut||p.landed)return;
    var b=a.beats[a.beats.length-1];
    if(b&&b.hit)wind(g,b.hit,11,.67,a.big?cyan:cream);
  },
  draw:function(g,p,t){
    var a=p.cell;if(!a||a.cut||a.end==null)return;
    var b=a.beats[a.beats.length-1],k=out(t);
    if(b.hit)wind(g,b.hit,9+11*k,1-t,cyan);
    for(var i=0;i<b.links.length;i++){
      var h=b.links[i];
      wind(g,h.to,4+6*k,1-t,h.wet?coral:cyan);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var ink='#14142f',rust='#943c24',brass='#ffaf22',sun='#fff195',white='#ffffee';
var red='#fa3744',wine='#802049',sky='#58ddff',sea='#2267ad',deep='#133464';
function read(c,events,i){
  var a=c.horn,e=events[i],ids=e.ids||[],v=c.V;
  a.n++;a.mark=v.gclk;a.last=!!e.last;
  var guard=false,call=false;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;

    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if(ids.indexOf(e.id)<0)continue;
    var w=v.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='cleanse')a.clean.push(e.id);
    if(e.t!=='buff'||e.p<=0||(e.s!=='atk'&&e.s!=='shd'))continue;
    a[e.s].push({id:e.id,buff:w.u.buffs[e.s]});
    if(e.s==='shd')guard=true;else call=true;
  }
  if(guard){a.lock=v.gclk;c.sfx('wallUp');}
  if(call){a.lift=v.gclk;c.sfx('shout');}
  a.blue=guard;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('boromir',big),{guest:'boromir',own:1,tier:big?5:4,
    motion:big?'성벽 위로 깃발 두 개 펼치기':'깃발을 든 뒤 성벽 세우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.56:.34).castPose(big?sky:brass).sfx('wind');

      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,width=v.W/v.k,s=left>width/2?-1:1;
      var foot=Math.min(v.cam.y+v.H/v.k-6,y+44);
      var a=M.bindCast(c,'horn',read,{x:x,y:foot,s:s,height:Math.min(1,Math.max(.7,(foot-y-21)/23)),
        hx:x+s*Math.min(52,(s<0?left:width-left)-25),hy:Math.max(v.cam.y+18,y-32),
        n:0,big:big,on:c.on,atk:[],shd:[],clean:[],foes:[]});
      if(c.on)c.fx('hornRampart',{a:a,dur:c.e.dur+.96});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('hornCall',{a:a,dur:c.e.dur+.96});
    },cancel:M.cancelCast
  });
});
function live(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
function active(v,h,k){
  var w=live(v,h.id),b=h.buff;
  return w&&b&&w.u.buffs[k]===b&&b.t>0&&b.p>0?w:null;
}
function any(a,v,k){
  for(var i=0;i<a[k].length;i++)if(active(v,a[k][i],k))return true;
  return false;
}

function horn(g,big,blue,q,small){
  var lit=blue?sky:sun,c=blue?sea:red;
  g.beginPath();g.moveTo(22,-9);
  g.bezierCurveTo(13,4,0,6,-14,-14);
  g.lineTo(-18,7);g.bezierCurveTo(-4,20,16,15,25,-7);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.fillStyle=rust;g.fill();
  g.beginPath();g.moveTo(22,-9);g.bezierCurveTo(13,5,0,6,-14,-14);
  g.lineTo(-17,5);g.bezierCurveTo(-4,16,14,13,22,-9);g.fillStyle=brass;g.fill();
  stroke(g,-15,-11,19,-5,25,6,sun,white);
  for(var i=0;i<2;i++){
    place(g,i?11:-4,i?6:4,i?.46:-.44,1);
    var h=i?4:7;
    g.fillStyle=ink;g.fillRect(-3,-h,6,h*2);
    g.fillStyle=big?sea:wine;g.fillRect(-2,-h,4,h*2-1);
    g.fillStyle=big?sky:sun;g.fillRect(-2,-h,1,h*2-2);
    g.restore();
  }
  poly(g,ink,[19,-10,21,-14,28,-7,25,-4]);
  poly(g,sun,[20,-10,21,-12,26,-7,25,-5]);
  place(g,-16,-3,.2,1+.09*q);
  oval(g,0,0,8,13,ink);oval(g,0,0,7,12,brass);oval(g,-1,0,6,11,sun);
  oval(g,-1,0,5,10,ink);oval(g,1,0,3,7,c);oval(g,2,-2,1.6,4,lit);
  if(!small)B.spark(g,-4,-9,3+2*q,white,1);
  g.restore();
}
function standard(g,x,lift,wind,big){
  var h=(big?29:21)*lift,w=18*lift;
  place(g,x,-h,0,1);
  g.fillStyle=ink;g.fillRect(-1.8,-2,3.6,h+2);
  g.fillStyle=brass;g.fillRect(-1,-2,1.5,h+2);
  poly(g,wine,[0,0,w,-2+wind,w*.72,4+wind,w,9+wind,0,11]);
  poly(g,red,[0,0,w,-2+wind,w*.72,4+wind,w*.88,6+wind,0,8]);
  poly(g,sun,[0,0,w,-2+wind,w*.85,wind,0,2]);
  oval(g,0,-2,2,2,brass);g.restore();
}
function tower(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[-8,0,-7,-11,-9,-13,-9,-21,-3,-21,-3,-17,2,-17,2,-21,9,-21,9,-13,7,-11,8,0]);
  poly(g,sea,[-7,-1,-6,-12,6,-12,7,-1]);
  poly(g,sky,[-7,-1,-6,-12,1,-12,1,-1]);
  poly(g,white,[-8,-13,-8,-20,-4,-20,-4,-16,3,-16,3,-20,8,-20,8,-13]);
  g.fillStyle=ink;g.fillRect(-1,-9,2,6);g.restore();
}
X.kind('hornRampart',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n)return;
  var small=M.compact(v),hold=any(a,v,'shd'),fly=any(a,v,'atk'),big=a.big;
  var up=hold?(v.calmN?1:.15+.85*out((v.gclk-a.lock)/.26)):0;
  var k=fly?(v.calmN?1:.21+.79*out((v.gclk-a.lift)/.23)):0;
  place(g,a.x,a.y,0,small?.72:1);g.scale(1,a.height);g.globalAlpha*=B.sat((1-f)*5);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    if(k)standard(g,big?31:23,k,v.calmN?0:2*Math.sin((v.gclk-a.lift)*14+s),big);
    if(up){
      g.scale(1,up);
      poly(g,ink,[0,1,34,-3,34,-15,0,-10]);
      poly(g,deep,[0,0,33,-4,33,-13,0,-9]);
      poly(g,sky,[0,-9,33,-14,33,-11,0,-7]);
      if(!small)for(var i=1;i<5;i++){
        g.fillStyle=sea;g.fillRect(i*6,-6-i*.74,4,5);
      }
      if(big)tower(g,28,-3,.85);
    }
    g.restore();
  }
  if(up)tower(g,0,1,up*(big?1:.79));
  g.restore();
}});
X.kind('hornCall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n)return;
  var small=M.compact(v),k=v.calmN?.44:ramp((v.gclk-a.mark)/.46),q=Math.sin(Math.PI*k);
  g.save();g.globalAlpha*=B.sat((1-f)*5);
  if(a.on){
    place(g,a.hx,a.hy,0,small?.72:1);g.scale(a.s,1);g.rotate(v.calmN?0:.12*q);
    if(k<1){
      var x=-22-17*k;
      stroke(g,x,-18,x,14,16,6*q,a.blue?sea:rust,a.blue?sky:sun);
      if(!small)stroke(g,x+6,-14,x+6,11,12,3*q,a.blue?sky:brass,white);
    }
    horn(g,a.big,a.blue,q,small);g.restore();
  }
  var i,w,s,caster=live(v,a.id);
  for(i=0;i<a.foes.length;i++){
    w=live(v,a.foes[i]);
    if(!w||!caster||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;

    var dx=caster.x-w.x,dy=caster.y-w.y,above=dy>0&&Math.abs(dx)<.5;
    place(g,w.x*16+8+(above?6:0),w.y*16+(above?12:14),Math.atan2(dy,dx),.83);
    poly(g,wine,[5,0,-3,-4,-1,0,-3,4]);poly(g,brass,[4,0,-2,-3,0,0,-2,3]);
    g.restore();
  }
  for(i=0;i<a.atk.length;i++){
    w=active(v,a.atk[i],'atk');if(!w)continue;
    stroke(g,w.x*16+3,w.y*16+17,w.x*16+14,w.y*16+11,3,4,red,sun);
  }
  for(i=0;i<a.shd.length;i++){
    w=active(v,a.shd[i],'shd');if(!w)continue;
    stroke(g,w.x*16,w.y*16+12,w.x*16+16,w.y*16+12,10,5,sea,sky);
  }
  if(a.clean.length){
    var r=v.calmN?.5:ramp((v.gclk-a.lock)/.45);
    for(i=0;r<1&&i<a.clean.length;i++){
      w=live(v,a.clean[i]);if(!w)continue;
      for(s=-1;s<=1;s+=2)stroke(g,w.x*16+8,w.y*16+14,w.x*16+8+s*13,w.y*16+10-18*r,s*10,6*(1-r),sky,white);
    }
  }
  g.restore();
}});
M.solo.boromir={floor:1,delay:.06,span:.84,
  scene:function(g,p){
    var a=p.horn;if(!a||a.cut||p.landed)return;
    stroke(g,a.hx-20,a.hy+18,a.hx+20,a.hy+18,8,3,brass,sun);
  },
  draw:function(g,p,t,v){
    var a=p.horn;if(!a||a.cut||!a.last||!any(a,v,'atk'))return;

    var z=M.compact(v)?.72:1;
    place(g,a.x,a.y,0,z);g.scale(1,a.height);
    for(var s=-1;s<=1;s+=2){
      var x=s*47,y=-25,dx=24*out(t),dy=30*ramp(t)-8;
      stroke(g,x,y,x+s*dx,y+dy,s*17,10,wine,red);
      stroke(g,x,y-2,x+s*dx,y+dy,s*17,2,brass,sun);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,spark=D.stellar.brush.spark,pi=Math.PI;
var ink='#13132c',gun='#3b4865',steel='#90b9d5',brass='#ba6035',gold='#ffbd55',white='#ffffd7';
var blue='#1568c9',ice='#70fff7',red='#f1334d';
function resolve(c,ev,i){
  var a=c.sight,e=ev[i],id=e.ids&&e.ids[0],w=c.V.vu[id];
  a.end=c.V.gclk;
  if(!w||w.gone||w.u.veil)return;
  a.target=id;a.tx=w.x*16+8;a.ty=w.y*16+8;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')a.hits++;
    if(a.big&&h.t==='status'&&h.s==='mark')a.mark=w.u.st.mark;
  }

  if(a.hits)c.boom('boom').shake(a.big?.22:.12).stop(a.big?.055:.03);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('riza',big),{guest:'riza',tier:big?5:4,own:1,
    motion:big?'조리개를 조여 쏜 뒤 표식에 두 날개 접기':'바로 쏘고 탄피 튕기기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(big?ice:gold).dim(big?.57:.22);
      var a=M.bindCast(c,'sight',resolve,{big:big,x:c.ux*16+8,y:c.uy*16+8,wind:c.e.dur,hits:0,
        tx:c.cx*16+8,ty:c.cy*16+8,target:M.castTarget(c)});
      if(c.on||c.vis(c.cx,c.cy))c.fx('shutterSight',{a:a,dur:a.wind+.72});
    },cancel:M.cancelCast
  });
});

function barrel(g,big,k,lean){
  poly(g,ink,[-20,-2,-3,-5,5,-3,15,-3,15,3,4,4,2,9,-2,8,-1,4,-7,4,-19,8]);
  poly(g,brass,[-18,0,-6,-2,-6,2,-18,6]);
  poly(g,gold,[-18,0,-7,-2,-7,0,-18,2]);
  poly(g,gun,[-6,-3,5,-2,5,2,-6,3]);poly(g,steel,[2,-2,14,-2,14,0,2,1]);
  poly(g,ink,[12,-4,16,-4,16,4,12,4]);poly(g,big?ice:gold,[13,-3,15,-3,15,3,13,3]);
  g.translate(-4*k,0);
  oval(g,-3,0,2,2,gold);oval(g,-3,0,1,1,ink);
  if(!big)return;
  poly(g,ink,[-10,-10,4,-10,10,-13,10,-3,-10,-4]);
  poly(g,steel,[-8,-9,6,-9,6,-6,-8,-6]);
  oval(g,7,-8,3,4,blue);oval(g,8,-8,1.5,3,ice);
  if(!lean)stroke(g,-6,-8,6,-8,-2,1.2,blue,white);
}
function iris(g,x,y,focus,calm,lean){
  var r=23-12*focus;
  place(g,x,y,calm?0:(1-focus)*.78,1);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    if(!lean){
      g.beginPath();g.arc(0,0,r+4,.18,1.34);g.strokeStyle=ice;g.lineWidth=1;g.stroke();
      stroke(g,r+4,3,r+1,10,-1,2,blue,white);
    }
    poly(g,ink,[r+7,-4,r+7,4,r-4,0]);poly(g,ice,[r+6,-2,r+6,2,r-2,0]);
  }
  g.restore();
}
X.kind('shutterSight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var lean=M.compact(v),still=v.calmN,age=v.gclk-a.at,land=a.end!=null,dt=land?(still?.09:v.gclk-a.end):0;
  var w=v.vu[a.target],x=a.tx,y=a.ty,hot=a.big?ice:gold;
  if(!land&&w&&!w.gone&&!w.u.veil){x=w.x*16+8;y=w.y*16+8;}
  var dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),face=dx>=0?1:-1;
  var zoom=Math.min(lean?.62:.87,d/56),kick=land&&!still?1-ramp(dt/.25):0;
  g.save();g.globalAlpha*=1-ramp((dt-.24)/.39);
  if(a.big&&!land)iris(g,x,y,still?1:ramp(age/a.wind),still,lean);
  place(g,a.x,a.y,angle,1);

  place(g,9+13*zoom-kick*4,0,-kick*.15*face,zoom);g.scale(1,face);
  barrel(g,a.big,kick,lean);g.restore();
  if(!land&&a.big){
    g.globalAlpha*=.6;
    stroke(g,9+26*zoom,0,d-6,0,0,.9,blue,ice);
  }else if(land&&a.hits){
    if(dt<.24){
      var k=1-out(dt/.24),m=9+27*zoom-kick*4;
      stroke(g,m,0,d+6,0,0,1+5*k,a.big?blue:brass,hot);
      spark(g,m,0,3+6*k,white,1);
      for(var s=-1;s<=1;s+=2){
        stroke(g,d-4,0,d+8*k,s*(a.hits>1?15:7),s*2,1+3*k,red,white);
        if(a.hits>1)stroke(g,d-15,s*11,d,0,-s*5,3,brass,gold);
      }
    }
    if(!lean){
      var t=out(dt/.6),h=dt/.6;
      place(g,10+7*zoom-t*20,face*(h*h*52-h*44-3),h*7,1);
      poly(g,ink,[-5,-2,5,-2,5,2,-5,2]);poly(g,brass,[-4,-1,4,-1,4,1,-4,1]);
      stroke(g,-4,-1,4,-1,0,1,gold,white);oval(g,-4,0,1,2,gold);g.restore();
    }
  }
  g.restore();g.restore();
}});
M.solo.riza={floor:0,delay:.02,span:.81,
  scene:function(g,p){
    var a=p.sight;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.x-7,a.y+9,a.x+7,a.y+9,5,2,blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.sight;if(!a||a.cut||!a.mark)return;
    var w=v.vu[a.target];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==a.mark||a.mark.t<=0)return;
    var x=w.x*16+8,y=w.y*16+10,q=ramp(t/.68);
    for(var s=-1;s<=1;s+=2){
      place(g,x,y,0,1);g.scale(s,1);
      place(g,8,-1,(1-q)*-.84,1-.35*q);
      for(var j=0;j<3;j++){
        var u=j*4,L=19-j*4;
        poly(g,ink,[0,0,L+3,u-8,L-1,u-2,0,6]);
        poly(g,j===1?gold:ice,[1,1,L+1,u-7,L-1,u-4,0,5]);
      }
      g.restore();g.restore();
    }
    stroke(g,x-8,y+5,x+8,y+5,9,3,red,gold);
    spark(g,x,y+10,2+q*3,white,1);
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,pi=Math.PI,spark=D.stellar.brush.spark;
var ink='#1c1829',basalt='#433952',slate='#85768b',bone='#ebcea3',rim='#fff1c7';
var rust='#c85030',gold='#ffb738',blue='#1678bc',sky='#69f8ff',leaf='#65ffbd';
function wave(c,ev,i){
  var a=c.quarry,e=ev[i],b={at:c.V.gclk,layer:e.i,hits:[]},ids=e.ids||[];
  a.waves.push(b);
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+14;
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=c.V.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push(h.id);
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+14});
    if(e.last&&h.t==='knock')a.to[h.id]=[h.x*16+8,h.y*16+14];
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss[h.id]=-h.v;
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('quakeHit').shake(a.big?.31:.19).stop(a.big?.062:.038);
  else if(e.t==='beat')c.sfx('wallUp');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('edward',big),{guest:'edward',tier:big?5:4,own:1,
    motion:big?'세 겹 돌창을 접어 큰 돌주먹으로 찍기':'두 겹 돌창 뒤에 돌손 내리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(sky).dim(big?.72:.46).sfx('zap');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+14,left=x-v.cam.x,width=v.W/v.k;

      var dir=left>width*.5?-1:1,z=(big?1:.78)*(M.compact(v)?.69:1);
      var a=M.bindCast(c,'quarry',wave,{big:big,x:x,y:y,wind:c.e.dur,dir:dir,z:z,
        ox:x+dir*Math.min(57,Math.max(left,width-left)-26*z),
        oy:Math.max(v.cam.y+65*z,Math.min(v.cam.y+v.H/v.k-5*z,y+44*z)),
        waves:[],to:Object.create(null),loss:Object.create(null),gifts:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('stonePress',{a:a,dur:a.wind+.72});
    },cancel:M.cancelCast
  });
});

function block(g,x,y,w,h,glint){
  place(g,x,y,0,1);
  poly(g,ink,[-w+3,-h,w-2,-h,w+1,-h+4,w,h-3,w-3,h,-w,h-1,-w-1,-h+4]);
  poly(g,basalt,[-w+1,-h+5,w-1,-h+2,w-2,h-3,-w+2,h-2]);
  poly(g,slate,[-w+1,-h+4,0,-h+1,w-3,0,w-5,h-5,-w+2,h-4]);
  poly(g,bone,[-w+1,-h+4,-w+3,-h+1,w-3,-h+1,w-5,-h+5,-w+4,-h+7,-w+2,h-4]);
  if(glint)stroke(g,-w+1,h-3,w-2,h-5,0,2,sky,rim);
  g.restore();
}
function fist(g,form,fold,hot){
  block(g,0,-12,16,12,hot);
  for(var j=0;j<4;j++){
    var dx=j-1.5,k=ramp(form*2.2-j*.34);
    if(!k)continue;
    place(g,dx*(9+5*(1-k)),(1-k)*10-17+fold*3,dx*(1-fold)*.24,k);
    block(g,0,-6,4.6,8,hot);block(g,0,-18+16*fold,4.4,7,true);
    g.restore();
  }
  place(g,-15+5*fold,-9,.8+fold*.65,1);block(g,0,-4,6,10,hot);g.restore();
  poly(g,ink,[-7,-9,0,-15,7,-9,0,-3]);
  poly(g,hot?gold:blue,[-5,-9,0,-13,5,-9,0,-5]);spark(g,0,-9,3,rim,1);
}
function erupt(g,a,h,b,t,lean,still){
  var dx=h.x-a.x,dy=h.y-a.y,d=Math.hypot(dx,dy),r=Math.atan2(dy,dx);
  var k=still?.64:out(t/.12)*(1-ramp((t-.13)/.19));
  place(g,h.x,h.y,r,1);
  stroke(g,-d,0,-d*.4,3,1,2,basalt,sky);
  stroke(g,-d*.4,3,4,0,-2,2,ink,sky);
  var l=8+b.layer*3+(a.big?3:0);
  if(k>0){
    place(g,2,0,(b.layer%2?1:-1)*.34,k);
    poly(g,ink,[-2,-3,l*.48,-5,l+3,0,l*.53,5,-2,4]);
    poly(g,bone,[0,-2,l*.52,-3,l,0,0,2]);
    poly(g,slate,[0,0,l,0,l*.5,3,0,2]);
    stroke(g,0,-2,l,0,-1,2,blue,sky);
    if(!lean)poly(g,sky,[-1,-3,3,-2,2,4,1,3]);
    g.restore();
  }
  g.restore();
}
function split(g,a,h,q){
  var to=a.to[h.id],loss=a.loss[h.id];
  if(to){
    var dx=to[0]-h.x,dy=to[1]-h.y;
    if(dx||dy){
      place(g,h.x,h.y,Math.atan2(dy,dx),1);
      var d=Math.hypot(dx,dy)*q;
      stroke(g,0,0,d*.45,-4,0,4,ink,rust);stroke(g,d*.45,-4,d,0,0,3,rust,gold);
      g.restore();
    }
  }
  if(loss){
    var x=to?to[0]:h.x,y=to?to[1]:h.y;
    place(g,x,y+5*q,0,.55+loss*.012);
    poly(g,ink,[-6,-4,0,-2,6,-4,0,4]);poly(g,gold,[-5,-3,0,0,5,-3,0,2]);g.restore();
  }
}
X.kind('stonePress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.waves.length,b=a.waves[n-1],still=v.calmN,lean=M.compact(v);
  var t=v.gclk-a.at,dt=a.end==null?-1:still?.12:v.gclk-a.end;
  var f1=still?1:ramp((t-.07)/(a.wind*.65)),fold=still?1:ramp((t/a.wind-.5)*3);
  var lift=still?0:dt<0?16*fold*(1-ramp((t-a.wind+.14)/.14)):0;
  g.save();g.globalAlpha*=1-ramp((dt-.22)/.4);
  if(t<.25){
    var z=still?0:13*(1-out(t/.14));
    for(var j=-1;j<=1;j+=2)stroke(g,a.x+j*(z+3),a.y-12,a.x+j*z,a.y,4*j,4,blue,sky);
  }
  place(g,a.ox,a.oy-lift,0,a.z);g.scale(-a.dir,1);
  if(f1)fist(g,f1,fold,dt>=0);g.restore();
  if(dt>=0){
    stroke(g,a.ox,a.oy,a.x,a.y,8,5,blue,sky);
    if(!lean)spark(g,a.ox,a.oy,9*(1-ramp(dt/.28)),rim,1);
    for(var k=0;k<b.hits.length;k++)split(g,a,b.hits[k],still?1:out(dt/.17));
  }else if(b){
    var age=v.gclk-b.at;
    if(age<.33||still)for(var i=0;i<b.hits.length;i++)erupt(g,a,b.hits[i],b,age,lean,still);
  }
  g.restore();
}});
M.solo.edward={floor:1,delay:.025,span:.77,
  scene:function(g,p){
    var a=p.quarry;if(!a||a.cut||p.landed)return;
    for(var j=0;j<(a.big?3:2);j++){
      var r=14+j*9;
      g.beginPath();g.ellipse(a.x,a.y,r,r*.55,0,0,pi*2);g.strokeStyle=a.waves.length&&j<=a.waves[a.waves.length-1].layer?sky:bone;g.lineWidth=.85;g.stroke();
    }
  },
  draw:function(g,p,t,v){
    var a=p.quarry;if(!a||a.cut||a.end==null)return;
    var q=out(t),b=a.waves[a.waves.length-1];
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],d=Math.atan2(h.y-a.y,h.x-a.x);
      place(g,h.x,h.y,d,1);
      for(var j=-1;j<=1;j+=2)stroke(g,0,0,6+q*19,j*(4+6*q),j*4,4*(1-t),rust,gold);
      g.restore();
    }
    for(var k=0;k<a.gifts.length;k++){
      var w=v.vu[a.gifts[k]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var x=w.x*16+8,y=w.y*16+14;
      stroke(g,a.x,a.y,x,y,16,4*(1-q),blue,leaf);
      place(g,x,y+7*(1-q),0,1);
      poly(g,ink,[-8,4,0,-5,8,4,0,1]);poly(g,leaf,[-6,2,0,-3,6,2,0,-1]);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#11263f',navy='#163f68',blue='#226ea0',sea='#319dad',jade='#79d4c9',foam='#effff3';
function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],last=e.last,ids=e.ids||[];
  var b={at:v.gclk,x:c.v?c.v.x*16+8:a.x,y:c.v?c.v.y*16+10:a.y,hits:[]};
  a.cuts.push(b);
  if(last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(last&&a.big&&h.t==='buff'&&h.id===a.id&&h.s==='atk'&&h.p>0){
      M.wear(c,'atk',wrap);
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(last&&h.t==='status'&&h.s==='mark')a.marks.push({id:h.id,sign:w.u.st.mark});
  }
  if(!b.hits.length)return;
  if(last)c.boom(a.big?'water':'yoruTick').shake(a.big?.17:.06).stop(.042);
  else if(a.cuts.length%2)c.sfx('soroCut');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('giyu',big),{guest:'giyu',tier:big?5:4,own:1,
    motion:big?'물살을 감아 열 번 베기':'잔잔한 물 위로 한 번 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.44:.21).castPose(sea).sfx('water');
      var plan=M.beatTimes(c.S);plan.unshift(0);
      var a=M.bindCast(c,'tide',read,{big:big,s:c.u.face<0?-1:1,plan:plan,cuts:[],marks:[],
        x:c.ux*16+8,y:c.uy*16+10});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('tidePool',{a:a,dur:c.e.dur+.91});
        c.fx('tideEdge',{a:a,dur:c.e.dur+.72});
      }
    },cancel:M.cancelCast
  });
});

function curl(g,x,y,r,z,small){
  place(g,x,y,r,z);
  g.beginPath();g.moveTo(-18,3);
  g.bezierCurveTo(-8,1,-8,-7,-2,-10);
  g.bezierCurveTo(5,-14,11,-10,11,-5);
  g.bezierCurveTo(6,-10,1,-6,5,-2);
  g.quadraticCurveTo(7,1,16,2);
  g.bezierCurveTo(9,6,1,3,-3,4);
  g.quadraticCurveTo(-12,6,-18,3);
  g.fillStyle=navy;g.fill();
  g.beginPath();g.moveTo(-14,3);
  g.bezierCurveTo(-4,0,-6,-9,3,-10);
  g.quadraticCurveTo(-3,-7,0,-3);
  g.quadraticCurveTo(2,1,10,2);
  g.bezierCurveTo(2,3,-3,1,-6,2);
  g.quadraticCurveTo(-10,4,-14,3);g.fillStyle=blue;g.fill();
  g.beginPath();g.moveTo(-13,2);
  g.bezierCurveTo(-4,-2,-7,-10,3,-11);
  g.quadraticCurveTo(8,-11,10,-7);
  g.bezierCurveTo(0,-11,-3,-1,4,1);
  g.quadraticCurveTo(-4,1,-3,-5);
  g.quadraticCurveTo(-7,1,-13,2);g.fillStyle=jade;g.fill();
  poly(g,foam,[-9,-2,-5,-9,-1,-11,1,-13,4,-12,7,-13,7,-11,11,-10,12,-6,8,-8,7,-6,5,-9,3,-7,3,-9,-1,-9,-4,-6,-5,-7]);
  if(!small){
    oval(g,12,-10,1,1.2,foam);oval(g,9,-14,.85,.76,jade);
    poly(g,foam,[-14,4,-4,1,1,2,10,2,4,3,-4,2]);
  }
  g.restore();
}

function edge(g,z,small){
  poly(g,ink,[-6,-1.5,0,-1.5,18,-2,26,-4,23,-.5,17,1,0,1.3,-6,1.3]);
  poly(g,sea,[0,-1,18,-1.5,25,-3,21,-.5,0,.6]);
  poly(g,foam,[1,0,18,-1,25,-3,22,-1,18,0,1,1]);
  poly(g,ink,[-1,-3,1,-3,1,3,-1,3]);
  poly(g,jade,[0,-3,.7,-2,.7,2,0,3]);
  if(!small)for(var i=0;i<3;i++)poly(g,sea,[-6+i*1.6,-1,-5+i*1.6,-1,-4+i*1.6,1,-5+i*1.6,1]);
  curl(g,19,-1,-.3,z,small);
}

function wake(g,k,small){
  place(g,0,0,0,1);g.scale(1,k);
  g.beginPath();g.moveTo(25,-1);
  g.bezierCurveTo(28,-20,8,-32,-10,-26);
  g.bezierCurveTo(6,-25,19,-12,17,-3);
  g.quadraticCurveTo(22,3,25,-1);g.fillStyle=navy;g.fill();
  g.beginPath();g.moveTo(24,0);
  g.bezierCurveTo(27,-14,10,-30,-7,-26);
  g.bezierCurveTo(10,-26,22,-8,20,-1);
  g.fillStyle=blue;g.fill();
  g.beginPath();g.moveTo(-4,-26);g.bezierCurveTo(13,-28,26,-14,25,-4);
  g.bezierCurveTo(23,-13,11,-25,-4,-26);g.fillStyle=jade;g.fill();
  if(!small){
    curl(g,15,-18,.65,.55,false);
    poly(g,foam,[24,-4,24,-14,26,-10,26,-5]);
  }
  g.restore();
}

function glint(g,x,y,w,h,c){
  poly(g,c,[x-w,y,x-w*.42,y-h,x+w,y,x+w*.3,y+h]);
}
function step(a,t){
  var n=a.cuts.length,plan=a.plan;
  if(n===plan.length-1)return n;
  return n+.93*ramp((t-a.at-plan[n])/(plan[n+1]-plan[n]));
}
X.kind('tidePool',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.cuts.length,b=a.cuts[n-1]||a,small=M.compact(v),still=v.calmN;
  var t=still?0:v.gclk-a.at,age=a.end==null?0:v.gclk-a.end;
  var turn=still?0:step(a,v.gclk)*pi*.4+out(age/.68);
  var r=(still?1:.54+.46*out(t/.15))*(small?.83:1);
  place(g,b.x,b.y+3,0,r);
  g.globalAlpha*=1-ramp((age-.2)/.65);
  g.scale(a.s,1);
  g.save();g.globalAlpha*=.58;
  oval(g,0,0,31,15,navy);oval(g,0,1,28,12,blue);
  g.restore();
  for(var i=-3;i<=3;i++){
    var dx=sin(i*13+t*4);
    glint(g,dx*10,i*3.9,12-i*i*.63,.64,i%2?jade:sea);
  }
  if(a.big){
    for(i=0;i<(small?2:3);i++){
      var ang=turn+i*pi*2/(small?2:3);
      place(g,29*cos(ang),14*sin(ang),Math.atan2(.5*cos(ang),-sin(ang)),.73);
      curl(g,0,0,0,.95,small);g.restore();
    }
  }else{
    var rise=still?.63:n?1-.76*out(age/.47):1;
    for(var s=-1;s<=1;s+=2){
      place(g,s*24,s*3,0,.78);g.scale(-s,rise);
      curl(g,0,0,0,1,small);g.restore();
    }
  }
  g.restore();
}});
X.kind('tideEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.cuts.length,b=a.cuts[n-1]||a,small=M.compact(v),still=v.calmN;
  var age=a.end==null?0:v.gclk-a.end;
  var t=step(a,v.gclk),q=still?0:out(age/(a.big?.32:.47));
  var turn=still?-.4:a.big?t*pi*.4-.55+.88*q:-1.35*(1-t)-.08+.18*q;
  var drop=ramp(age/(a.big?.38:.63));
  place(g,b.x,b.y,0,small?.8:1);
  g.scale(a.s,1);g.globalAlpha*=1-drop;
  if(!a.big&&n)glint(g,0,0,28+9*q,1.3*(1-q),foam);
  g.translate(3.5*cos(turn),2*sin(turn));
  g.rotate(turn);
  if(a.big&&!still)wake(g,(.32+.075*t)*(1-.9*q),small);
  g.scale(1-.63*q,1-.23*q);
  edge(g,a.big?.36+.034*t:.32,small);
  g.restore();

  for(var i=Math.max(0,n-(small?1:2));i<n;i++){
    var cut=a.cuts[i],d=v.gclk-cut.at;
    if(d>(a.big?.15:.36))continue;
    var k=still?.4:ramp(d/(a.big?.15:.36));
    for(var j=0;j<cut.hits.length;j++){
      var h=cut.hits[j],ang=a.big?(i*.4+.1)*pi:0;
      place(g,h.x,h.y,0,1);g.scale(a.s,1);g.rotate(ang);
      g.globalAlpha*=(1-k)*(i===n-1?1:.5);
      glint(g,0,0,10+6*k,2.4,navy);glint(g,1,-.4,11+6*k,1,foam);
      if(!small)glint(g,-4,1.5,4,1,jade);
      g.restore();
    }
  }
}});

function grip(a,name,pose){
  if(a.grip&&a.grip.name===name&&a.grip.pose===pose)return a.grip;
  var o=D.dressParse(String(name||'').split('#')[1]),act=o.act&&D.heroActSpec({wi:o.wi,age:o.g,wa:o.wa},o.act);
  var atk=pose==='atk',hit=pose==='hit',cast=pose==='cast',sz=o.g==='child'?.74:o.g==='teen'?.9:1;
  var h=act&&act.hand||(atk?[48.5,42]:hit?[42,45.5]:cast?[43.5,33]:[44.5,47.5]);
  var lean=(atk?.12:hit?-.17:cast?-.05:0)+(act?act.lean:0)+(o.g==='elder'?.15:0);
  var x=h[0]-31,y=h[1]-51,dx=atk?1.2:hit?-1.6:0;
  return a.grip={name:name,pose:pose,z:sz,
    x:(dx+sz*(cos(lean)*x-sin(lean)*y-1))*.25,
    y:(sz*(sin(lean)*x+cos(lean)*y-10.5)-2.5)*.25,
    angle:lean+(act?act.turn:0)+(atk?.32:hit?-.18:.05)-pi/2};
}
function wrap(g,a,w,v,front,name,pose,step){
  var q=grip(a,name,pose),small=M.compact(v),still=v.calmN;
  var t=still?0:(v.gclk-a.end)*5;
  var kick=still?0:w.lunge?sin(pi*w.lunge.t):step?.27:0;
  place(g,q.x,q.y,q.angle,q.z);
  if(!front){

    g.scale(1,-1);
    curl(g,5.5+.5*sin(t),-.85,-.19,.32+.14*kick,small);
    if(!small){
      g.beginPath();g.moveTo(5,-2);
      g.bezierCurveTo(1,-4,-.8,-2,-3,-4);
      g.bezierCurveTo(-1,-1.5,1,0,5,-2);
      g.fillStyle=blue;g.fill();
      glint(g,.25,-2.45,1.8,.45,jade);
    }
  }else{

    for(var i=0;i<2;i++){
      var x=2.3+i*3.3+.62*sin(t),s=i?1:-1;
      place(g,x,0,0,1);g.scale(1,s);
      g.beginPath();g.moveTo(-2,-1.6);
      g.bezierCurveTo(.6,-3.2,-.1,1.3,2,1.66);
      g.bezierCurveTo(-1.3,2,-1.2,-1.8,-2,-1.6);
      g.fillStyle=i?jade:sea;g.fill();
      glint(g,-.56,-1.1,.78,.46,foam);
      g.restore();
    }
    if(!small){
      glint(g,7.1+.6*cos(t),0,1.55+kick*4,.67,foam);
      oval(g,8.8+.43*sin(t),-1.2,.49,.61,jade);
    }
  }
  g.restore();
}

M.solo.giyu={floor:0,delay:.12,span:.71,
  scene:function(g,p){
    var a=p.tide;if(!a||a.cut||p.landed)return;
    glint(g,p.x,p.y+6,13,.9,jade);
  },
  draw:function(g,p,t,v){
    var a=p.tide;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id];
      if(!w||w.gone||w.u.dead||w.u.veil||!h.sign||w.u.st.mark!==h.sign)continue;
      var k=out(t);
      place(g,w.x*16+8,w.y*16+14,0,.53-.28*k);
      g.scale(a.s,1);curl(g,0,0,0,1,true);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#180e27',wine='#620d35',red='#e9163f',coral='#ff644b',light='#ffbd7a';
var brass='#a54725',gold='#ffae2c',sun='#fff1af',tile='#293051',slate='#526484';
var jade='#209498',ice='#79ffed',white='#fffff3';
function read(c,ev,i){
  var a=c.cord,v=c.V,e=ev[i],b={at:v.gclk,hits:[],loss:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+13});
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push({id:h.id,n:-h.v,x:w.x*16+8,y:w.y*16+13});
    if(h.t!=='status'||(h.s!=='slow'&&h.s!=='mark'))continue;

    var sign=w.u.st[h.s];
    if(!sign||sign.t<=0||w.u.dead||c.ally&&sign.by!==a.id)continue;
    if(h.s==='slow'){
      a.slow.push(h.id);
      M.clasp(c,w,'st','slow',ankles);
    }else if(sign.p===a.power){
      a.marks.push(h.id);
      M.clasp(c,w,'st','mark',charm);
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'dark':'ward').shake(a.big?.24:.13).stop(a.big?.066:.038);
  else c.sfx('hook').shake(.07);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gangrim',big),{guest:'gangrim',tier:big?5:4,own:1,
    motion:big?'밧줄을 당겨 저승문 닫기':'세 가닥 붉은 밧줄로 발 묶기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(coral).dim(big?1.24:.59).sfx('hook');
      var v=c.V,q=(v.sim.sq||[]).find(function(z){return z.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'cord',read,{big:big,x:x*16+8,y:y*16+13,s:x<c.ux?-1:1,
        ox:c.ux*16+8,oy:c.uy*16+7,first:c.e.fall+M.beatTimes(c.S)[0],span:c.e.dur,
        taps:[],slow:[],marks:[],power:mark&&mark.p});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        if(big)c.fx('netherGate',{a:a,dur:a.span+.76});
        c.fx('wi_kr_gangrim',{a:a,dur:a.span+.75});
        c.fx('netherCast',{a:a,dur:a.span+.62});
      }
    },cancel:M.cancelCast
  });
});
function bar(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function braid(g,w,small,shine){
  g.strokeStyle=ink;g.lineWidth=w+1.4;g.stroke();
  g.strokeStyle=red;g.lineWidth=w;g.stroke();
  if(!small){
    g.setLineDash([2.2,3.6]);g.lineDashOffset=shine;
    g.strokeStyle=light;g.lineWidth=w*.61;g.stroke();g.setLineDash([]);
  }
}
function weight(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-10,-3,-6,-2,-3,-5,4,-5,10,0,4,5,-3,5,-6,2,-10,3]);
  poly(g,brass,[-8,-2,-4,-1,-2,-4,4,-4,8,0,4,4,-2,4,-4,1,-8,2]);
  poly(g,gold,[-3,-2,-2,-4,4,-4,8,0,3,1,-2,0]);
  poly(g,sun,[-2,-4,4,-4,6,-2,0,-2]);
  bar(g,-5,-2,2,4,red);bar(g,1,-3,2,6,wine);
  g.restore();
}

function weave(g,r,k,small){
  for(var i=0;i<4;i++){
    place(g,0,0,pi*.5*i+.64,1);
    g.beginPath();g.moveTo(-3,0);
    g.bezierCurveTo(.48*r,-.28*r,r,-.51*r,r,0);
    g.bezierCurveTo(r,.6*r,.34*r,.11*r,2,2);
    braid(g,small?1.6:2.4,small,k*12);
    bar(g,r-1,-3,2,6,gold);bar(g,r,-2,1,2,sun);
    g.restore();
  }
  place(g,0,0,.78,1);
  bar(g,-7,-7,14,14,ink);bar(g,-6,-6,12,12,wine);
  bar(g,-5,-6,3,12,coral);bar(g,2,-6,3,12,red);
  bar(g,-7,-5,14,3,red);bar(g,-7,2,14,3,coral);
  bar(g,-2,-2,4,4,gold);bar(g,-1,-2,2,2,sun);
  g.restore();
}

X.kind('wi_kr_gangrim',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var small=v?M.compact(v):p.lean,still=v?v.calmN:p.still;
  var t=a?v.gclk-a.at:f*p.dur,first=a?a.first:p.dur*.48;
  var h=still?.84:out(t/first),d=a&&a.taps.length?v.gclk-a.taps[0].at:0;
  var k=still?.5:out(d/.17),after=a&&a.end!=null?v.gclk-a.end:0;
  var shrink=still?0:ramp((after-.16)/.46);
  place(g,a?a.x:x,a?a.y:y,0,small?.84:1);
  g.globalAlpha*=.88*(1-ramp((after-.26)/.43));
  g.scale(1,.78);
  weave(g,(11+29*h-12*k)*(1-.7*shrink),k,small);
  g.restore();
}});

function cast(g,a,v,small,still){
  var t=v.gclk-a.at,d=a.taps.length?v.gclk-a.taps[0].at:0;
  if(d>.36)return;
  var w=v.vu[a.id],ox=w?w.x*16+8:a.ox,oy=w?w.y*16+7:a.oy;
  if(w&&(w.gone||w.u.veil))return;
  var hit=a.taps.length>0,k=sat(t/a.first);
  var sag=hit&&!still?.02:1;
  var u=still?.73:hit?1:k*(1.62-.62*k);
  g.save();g.globalAlpha*=1-ramp((d-.07)/.29);
  for(var j=-1;j<=1;j++){
    var dx=a.x-ox+14*j,dy=a.y-oy+(j?6:-10);
    var h=(j*16-14)*sag,sw=a.s*j*10*sag;
    var x=ox+dx*u+4*sw*u*(1-u),y=oy+dy*u+4*h*u*(1-u);
    g.beginPath();g.moveTo(ox,oy);
    g.quadraticCurveTo(ox+(.5*dx+2*sw)*u,oy+(.5*dy+2*h)*u,x,y);
    braid(g,j?1.8:2.7,small,-u*16);
    weight(g,x,y,Math.atan2(dy+4*h*(1-2*u),dx+4*sw*(1-2*u)),(j?.61:.82)*(1-.76*out(d/.19)));
  }
  g.restore();
}

function ankles(g,a,w,v,front,name,pose,step){
  var small=M.compact(v),kick=v.calmN?0:step?.65:w.lunge?sin(pi*w.lunge.t):0;
  var r=5.1+kick;
  for(var i=-1;i<=1;i+=2){
    g.beginPath();g.moveTo(-r,-2+i*1.4);g.quadraticCurveTo(0,-1.6,r,-2-i*1.4);
    braid(g,1.1,true,0);
  }
  place(g,-3.7,-2,.45,.56);
  bar(g,-3,-3,6,6,ink);bar(g,-2,-2,4,4,gold);
  if(!small)bar(g,-1,-2,2,2,sun);g.restore();
}
function charm(g,a,w,v){
  var sway=v.calmN?0:sin((v.gclk-a.end)*6)*.2;
  place(g,5,-3,.2+sway,.76);
  poly(g,ink,[-3,-5,3,-5,3,5,0,4,-3,5]);
  poly(g,gold,[-2,-4,2,-4,2,4,0,3,-2,4]);
  bar(g,-2,-4,4,2,sun);bar(g,-1,-1,2,3,wine);
  g.restore();
}

function lantern(g,x,turn,small){
  place(g,x,-34,turn,1);
  bar(g,-.7,0,1.4,14,ink);
  bar(g,-3,4,6,10,ink);bar(g,-4,6,8,6,wine);
  bar(g,-3,6,6,6,red);bar(g,-2,6,4,5,gold);bar(g,-2,7,2,3,sun);
  bar(g,-2,13,4,1,gold);bar(g,-1,14,2,5,red);
  if(!small)bar(g,-1,15,1,2,light);
  g.restore();
}
function gate(g,open,swing,small,t){
  bar(g,-21,-35,42,36,ink);bar(g,-18,-32,36,31,wine);
  bar(g,-17,-30,34,29,red);

  var j;
  bar(g,-17,-21,34,8,coral);bar(g,-17,-16,34,5,light);
  oval(g,0,-18,6,6,gold);oval(g,0,-18,5,5,sun);
  poly(g,wine,[-17,-22,-10,-15,-8,-17,-2,-12,3,-13,8,-18,11,-16,17,-23,17,-9,-17,-9]);
  poly(g,ink,[-17,-19,-10,-13,-7,-14,-3,-10,17,-10,17,-1,-17,-1]);
  poly(g,red,[-12,-11,13,-11,7,-8,-3,-7,11,-1,-10,-1,-5,-5,3,-9]);
  for(j=0;j<4;j++){
    var y=-10+j*2.5,x=sin(t*5+j*2)*1.5;
    bar(g,x-2-j,y,4+j,1,j%2?coral:light);
  }
  if(!small){
    bar(g,-13,-20,11,1,light);bar(g,3,-16,9,1,light);
    for(j=0;j<6;j++)bar(g,Math.round(11*sin(j*5+t)),-2-Math.floor((j*9+t*9)%25),1,1.6,sun);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);

    place(g,18,-1,0,1);g.scale(1-open*.89,1);
    bar(g,-18,-31,18,31,ink);bar(g,-17,-30,15,29,tile);
    for(j=0;j<3;j++)bar(g,-14+j*4,-28,1,26,wine);
    bar(g,-16,-28,13,1,slate);bar(g,-16,-4,13,1,slate);
    for(j=0;j<3;j++){
      bar(g,-16,-24+j*9,15,2,ink);
      bar(g,-6,-24+j*9,3,1,gold);
    }
    oval(g,-14,-15,3.3,3.8,ink);oval(g,-14,-15,2.7,3,gold);oval(g,-14,-15,1.6,1.8,brass);
    bar(g,-15,-16,2,2,sun);g.restore();
    bar(g,17,-33,7,34,ink);bar(g,18,-32,4,30,wine);bar(g,18,-32,1,29,coral);
    bar(g,15,-5,11,6,ink);bar(g,16,-4,9,2,slate);bar(g,17,-7,7,2,brass);
    bar(g,17,-7,6,1,gold);bar(g,17,-30,7,2,gold);

    poly(g,ink,[0,-49,16,-49,18,-51,21,-51,20,-46,31,-40,39,-43,36,-37,29,-34,26,-29,0,-29]);
    poly(g,tile,[0,-47,17,-47,31,-39,37,-41,30,-36,0,-34]);
    poly(g,slate,[0,-46,16,-46,21,-44,7,-45,0,-44]);
    for(j=0;j<(small?4:7);j++){
      var q=j*(small?7:4);
      poly(g,ink,[q*.65,-46,q*.65+1,-45,q*1.23+2,-36-q*.07,q*1.23,-36-q*.07]);
    }
    poly(g,jade,[0,-36,25,-37,36,-40,29,-36,0,-34]);
    poly(g,ice,[22,-37,36,-40,28,-37]);
    bar(g,0,-33,27,2,wine);bar(g,0,-33,25,1,red);
    for(j=0;j<5;j++)bar(g,6+j*4,-33,2,2,gold);
    lantern(g,29,s*swing,small);g.restore();
  }
  bar(g,-6,-40,12,12,ink);bar(g,-5,-39,10,10,brass);bar(g,-4,-38,8,8,tile);
  poly(g,gold,[0,-38,4,-34,0,-30,-4,-34]);poly(g,red,[0,-36,2,-34,0,-32,-2,-34]);
  bar(g,-26,0,52,2,ink);bar(g,-28,2,56,2,slate);
}
X.kind('netherGate',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,first=a.taps[0];
  var d=first?v.gclk-first.at:0,after=a.end==null?0:v.gclk-a.end;
  var up=still?1:out(t/.35)*(1-ramp((after-.23)/.48));
  if(up<=0)return;
  var open=still?.45:out(d/.39)*(1-out(after/.12));
  var z=small?.68:1,top=v.cam.y,left=v.cam.x;
  var x=Math.max(left+39*z,Math.min(a.x-a.s*26*z,left+v.W/v.k-39*z));
  var y=Math.max(top+53*z,Math.min(a.y-10*z,top+v.H/v.k-6*z));
  var swing=still?0:sin(t*7)*.08+sin(after*22)*.45*(1-ramp(after/.63));
  var k=still?.6:ramp((t-a.first)/Math.max(.1,a.span-a.first));
  place(g,x,y,0,z);g.globalAlpha*=1-ramp((after-.23)/.48);
  g.beginPath();g.rect(-42,-55,84,60);g.clip();
  g.translate(0,55*(1-up));gate(g,open,swing,small,still?0:t);
  g.restore();
  if(!first||after>.32)return;

  g.save();g.globalAlpha*=.94*(1-ramp(after/.32));
  for(var s=-1;s<=1;s+=2){
    var pivot=x+s*(4+12*open)*z;
    g.beginPath();g.moveTo(pivot,y-16*z);
    g.quadraticCurveTo((pivot+a.x)*.5+s*(1-k)*20,a.y-14+(1-k)*6,a.x+s*6,a.y);
    braid(g,1.9,small,12*k);
  }
  g.restore();
}});
function recoil(g,x,y,k,small){
  place(g,x,y,0,1);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    stroke(g,0,0,10+8*k,-7*k,1,4-2*k,red,sun);
    if(!small)stroke(g,2,-1,6,-11*k,1,3,coral,white);
    g.restore();
  }
  g.restore();
}
X.kind('netherCast',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN;
  cast(g,a,v,small,still);
  var b=a.taps[a.taps.length-1];if(!b)return;
  var age=v.gclk-b.at,k=still?.5:out(age/.33),i;
  if(age<.33){
    g.save();g.globalAlpha*=1-ramp(age/.33);
    for(i=0;i<b.hits.length;i++){
      var h=b.hits[i];
      recoil(g,h.x,h.y-3,k,small);
    }
    g.restore();
  }
  if(a.end==null||age>.55)return;

  g.save();g.globalAlpha*=1-ramp(age/.55);
  for(i=0;i<b.loss.length;i++){
    var q=b.loss[i],n=small?1:Math.ceil(q.n/15),u=still?.43:sat(age/.55);
    for(var j=0;j<n;j++){
      var dx=(j-n*.5+.5)*12+(i%2?5:-5);
      place(g,q.x+u*dx,q.y+u*(28*u-21-j*4),u*5+j,1);
      bar(g,-1.5,-2,3,5,ink);bar(g,-1,-1,2,3,gold);bar(g,-1,-1,1,2,sun);g.restore();
    }
  }
  g.restore();
}});
M.solo.gangrim={floor:1,delay:.08,span:.84,
  scene:function(g,p){
    var a=p.cord;if(!a||a.cut||a.taps.length)return;
    weight(g,a.ox,a.oy,pi*.5,.55);
  },
  draw:function(g,p,t,v){
    var a=p.cord;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],m=w&&M.worn(v,w,'seam');
      if(!m||m.a!==a)continue;

      var k=out(t),x=w.x*16+8,y=w.y*16+14;
      place(g,x,y,0,1);
      for(var s=-1;s<=1;s+=2){
        var h=s*(14-9*k);
        stroke(g,0,0,h,7-6*k,-9,2.5,wine,coral);
        weight(g,h,7-6*k,s*(1-k),.43-.24*k);
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,stroke=P.stroke,sat=B.sat,spark=B.spark,pi=Math.PI,sin=Math.sin;
var ink='#27203b',brass='#8c4832',amber='#e58a37',gold='#ffcf5b',cream='#fff3ac',white='#ffffef';
var deep='#204269',cobalt='#24749e',sea='#33c1c0',ice='#b3ffec',fern='#167255',leaf='#6ef2a2';
function live(w,r,k){
  var b=r[k];return b&&b===w.u.buffs[k]&&b.t>0&&b.p>0;
}
function keep(a,w){
  var r=w.shelter;
  return live(w,r,'def')||live(w,r,'shd');
}

function grant(c,w,k){
  var b=w.u.buffs[k],a=c.shelter,v=c.V;
  if(!b||b.p<=0||b.t<=0||w.u.dead)return;
  var r=w.shelter;
  if(!r||r.epoch!==v.wearEpoch)r=w.shelter={epoch:v.wearEpoch,draw:guard,keep:keep};
  r.a=a;r[k]=b;
  if(k==='shd'){r.block=null;r.open=v.gclk;}
  var z=a.gifts[w.u.id]||(a.gifts[w.u.id]={id:w.u.id});
  z[k]=b;
}
function read(c,ev,i){
  var v=c.V,a=c.shelter,e=ev[i],b={at:v.gclk,heal:[],clean:[]};
  a.pulses.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side!==c.u.side)continue;
    if(h.t==='buff'&&h.p>0&&(h.s==='def'||(a.big&&h.s==='shd')))grant(c,w,h.s);
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,hp:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
  }
  if(b.heal.length)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('heiter',big),{guest:'heiter',own:1,tier:big?5:4,
    motion:big?'금빛 날개로 감싸고 세 번 회복하기':'잔에 빛을 모아 두 번 회복하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.32:.23).castPose(cream).sfx('holy');

      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,wide=v.W/v.k,top=y-v.cam.y;
      var dx=0;
      for(var i=0;i<c.tiles.length;i++)dx+=c.tiles[i][0]-c.ux;
      var side=left<68?1:wide-left<68?-1:dx>0?-1:1;
      var z=top<52?1:Math.min(1,(top-4)/67);
      var a=M.bindCast(c,'shelter',read,{big:big,s:side,x:x,y:y,
        ox:x+side*30,oy:y+(top<52?32:-32*z),z:z,pulses:[],gifts:Object.create(null)});
      if(c.on)c.fx('votiveCup',{a:a,dur:c.e.dur+1.14});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('votiveDew',{a:a,dur:c.e.dur+.69});
    },cancel:M.cancelCast
  });
});

function quill(g,cool,small){
  var edge=cool?deep:brass,base=cool?sea:gold,lit=cool?ice:cream;
  g.beginPath();g.moveTo(0,1);g.bezierCurveTo(3,-7,10,-2,19,-11);
  g.quadraticCurveTo(17,-4,13,-2);g.lineTo(15,-2);g.quadraticCurveTo(11,3,0,1);
  g.fillStyle=edge;g.fill();
  poly(g,base,[1,0,5,-3,12,-5,17,-8,13,-3,9,-1,13,-1,8,1,2,1]);
  poly(g,lit,[2,-1,6,-3,12,-5,17,-8,11,-3,7,-2,9,-1,4,0]);
  if(!small){
    poly(g,white,[3,-1,6,-3,12,-5,9,-3]);
    poly(g,edge,[6,0,9,-1,7,1]);
    stroke(g,-2,2,15,-6,2,1,base,white);
  }
}

function guard(g,a,w,v,front){
  var r=w.shelter,def=live(w,r,'def'),shield=live(w,r,'shd'),still=v.calmN,small=M.compact(v);
  var close=shield&&!still&&r.block!=null?1-ramp((v.gclk-r.block-.038)/.27):0;
  var opening=shield&&!still?1-out((v.gclk-r.open)/.26):0;
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-6,0,1);g.scale(s,1);
    if(!front){
      if(def){
        poly(g,ink,[-2,-2,3,-3,5,0,4,5,0,3]);
        poly(g,amber,[-1,-1,3,-2,4,0,3,4,0,2]);
        poly(g,cream,[0,-1,3,-2,4,0,2,0,1,1]);
      }
      if(shield){
        place(g,0,2,.15-.45*opening-.79*close,.57-.14*close);
        quill(g,true,true);
        if(!small){g.rotate(.49);g.scale(.74,.73);quill(g,false,true);}
        g.restore();
      }
    }else{
      if(def){
        poly(g,brass,[0,-2,3,-3,4,0,1,2,-2,1]);
        poly(g,gold,[0,-1,3,-2,3,0,1,1,-1,0]);
        poly(g,white,[0,-1,3,-2,1,0]);
      }
      if(shield){
        place(g,3-3.5*close,2-close,.3+close*.42,.78+.4*close);
        poly(g,deep,[-2,-4,2,-6,4,-1,1,4,-2,2]);
        poly(g,sea,[-1,-3,2,-5,3,-1,1,3,-1,2]);
        poly(g,ice,[-1,-3,2,-5,2,-2,0,1]);
        if(close>.1)spark(g,0,-1,3*close,white,close);
        g.restore();
      }
    }
    g.restore();
  }
}

function cup(g,big,k,small){
  poly(g,ink,[-10,12,-7,10,-3,9,-3,0,3,0,3,9,7,10,10,12,9,15,-9,15]);
  poly(g,brass,[-9,12,-2,9,-2,1,2,1,2,9,8,11,8,14,-8,14]);
  poly(g,gold,[-8,12,-1,9,-1,1,1,1,1,10,7,12,5,13,-7,13]);
  poly(g,cream,[-8,12,-2,10,1,10,-2,12]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[9,-10,15,-11,18,-8,17,-3,11,1,7,0,9,-3,14,-5,14,-8,9,-7]);
    poly(g,gold,[10,-9,15,-10,17,-8,16,-4,10,0,8,0,15,-5,15,-8,10,-8]);
    g.restore();
  }
  poly(g,ink,[-13,-11,13,-11,12,-5,9,0,3,4,-3,4,-9,0,-12,-5]);
  poly(g,brass,[-12,-10,12,-10,10,-4,7,0,2,3,-3,3,-9,-1]);
  poly(g,amber,[-11,-9,10,-9,7,-2,3,1,-3,2,-8,-2]);
  poly(g,gold,[-11,-9,1,-9,-3,-5,1,2,-6,0,-10,-4]);
  poly(g,cream,[-10,-9,-5,-9,-7,-4,-5,-1,-9,-4]);
  oval(g,0,-10,13,3.9,ink);oval(g,0,-10,12,3,gold);
  oval(g,0,-10,10,2.2,'#802139');oval(g,0,-9.6,9.7,1.6,'#d23953');
  oval(g,-4,-10,3.4,.56,'#ffb59a');
  if(!small){
    poly(g,cream,[-10,-6,-5,-3,0,-5,6,-3,11,-7,7,-2,0,0,-6,-2]);
    oval(g,0,6,4,2,ink);oval(g,0,6,3,1.45,gold);
  }
  poly(g,ink,[-4,-2,0,-7,4,-2,0,3]);
  poly(g,big?sea:amber,[-3,-2,0,-6,3,-2,0,2]);
  poly(g,big?ice:white,[-3,-2,0,-6,1,-3,0,-1]);
  spark(g,-8,-11,2+2*k,white,1);
}

function halo(g,big,small,t,pulse){
  if(!small){
    B.glow(g,0,-7,44+10*pulse,big?ice:gold,.59);
    for(var i=0;i<14;i++){
      var a=t*.28+2*pi*i/14,r=(i%2?42:61)+pulse*6;
      place(g,0,-6,a,1);g.globalAlpha*=.17;
      poly(g,cream,[0,0,r,-3,r*1.1,2]);g.restore();
    }
  }
  g.save();g.scale(1,.56);
  B.ring(g,0,-8,big?23:19,1.2,gold,.89);
  B.ring(g,0,-8,big?21:17,.65,white,.82);
  g.restore();
}
function wings(g,big,n,k,h,small){
  var cnt=small?3:big?6:4;
  for(var s=-1;s<=1;s+=2){
    place(g,s*9,-4,0,1);g.scale(s,1);
    for(var j=cnt-1;j>=0;j--){
      var f=j/(cnt-1),spread=big?.92:.69;
      var angle=.47-.52*k+f*spread-.08*h+(big?.08*(2-n):0);
      var z=(big?1.96:1.31)*(.61+.39*k)*(1-.39*f);
      place(g,4-4*f,f*3,angle,z);
      quill(g,big&&j%2===1,small);
      g.restore();
    }
    if(!small)for(j=0;j<3;j++){
      place(g,1,1+j*.9,.35*j-.22*k,.76-j*.1);quill(g,false,true);g.restore();
    }
    g.restore();
  }
}

function pour(g,a,b,v,x,y,age,small){
  if(age>.58)return;
  var t=v.calmN?.22:age,head=out((t+.026)/.24),tail=ramp((t-.28)/.3);
  var count=small?8:14;
  for(var j=0;j<b.heal.length;j++){
    var h=b.heal[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var dx=w.x*16+8-x,dy=w.y*16+11-y,d=Math.hypot(dx,dy);
    if(d>117)continue;
    var bend=a.s*(14+4*(j%3)),power=.82+.48*sat(h.hp/126);
    var px=x,py=y;
    for(var i=0;i<=count;i++){
      var f=tail+(head-tail)*i/count,q=1-f;
      var u=x+dx*f*f*(3-2*f)-3*q*f*(bend*q-f*6*a.s);
      var z=y+dy*f-9*q*f+3*sin(pi*2*f)*q;
      if(i){
        var thick=power*(1.2+1.4*sin(pi*f))*(1-tail);
        B.line(g,px,py,u,z,thick+1.5,a.big?cobalt:brass,.77);
        B.line(g,px,py,u,z,thick,a.big?sea:amber,1);
        B.line(g,px,py,u,z,thick*.5,white,1);
      }
      px=u;py=z;
    }
    if(!small)for(var k=0;k<3;k++){
      var r=sat((t-k*.073)/.34),l=1-r;
      if(!r||r>=1)continue;
      var xx=x+dx*r*r*(3-2*r)-3*l*r*(bend*l-r*6*a.s)+(k-1)*sin(pi*r)*5;
      var yy=y+dy*r-9*l*r+3*sin(2*pi*r)*l;
      oval(g,xx,yy,1.6,2,a.big?ice:gold);oval(g,xx,yy-.4,.84,1,white);
    }
    spark(g,px,py,3.4*(1-tail),cream,1);
  }
}
X.kind('votiveCup',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.pulses.length,b=a.pulses[n-1],small=M.compact(v),still=v.calmN;
  var t=still?.6:v.gclk-a.at,age=a.end==null?0:v.gclk-a.end;
  var h=still?.6:b?1-ramp((v.gclk-b.at)/.48):0;
  var rise=out(t/.38),k=still?.87:ramp(t/.51)*(1-ramp((age-.52)/.55));
  var x=a.ox-a.s*(1-rise)*19,y=a.oy+(a.y-a.oy)*(1-rise)-2*h;
  var z=a.z*(small?.73:1)*(.66+.34*rise);
  var elapsed=b?v.gclk-b.at:1,tilt=b&&b.heal.length?(still?.23:.38*(1-ramp((elapsed-.22)/.31))):0;
  place(g,x,y,0,z);
  g.globalAlpha*=1-ramp((age-.42)/.66);
  halo(g,a.big,small,t,h);
  wings(g,a.big,n,k,h,small);
  g.save();g.rotate(-a.s*tilt);cup(g,a.big,h,small);g.restore();
  if(!small){
    for(var i=0;i<(a.big?8:4);i++){
      var j=(i*.38+t*.9)%1,dx=sin(i*4+1)*(13+22*j);
      spark(g,dx,-9-20*j,3*sin(pi*j),i%2?ice:cream,1);
    }
  }
  g.restore();
  if(b)pour(g,a,b,v,x-a.s*z*(11*Math.cos(tilt)+10*sin(tilt)),y+z*(11*sin(tilt)-10*Math.cos(tilt)),elapsed,small);
}});

function unbind(g,q,small){
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+11*q),-7-6*q,s*q,1-q*.62);g.scale(s,1);
    poly(g,ink,[-2,-3,4,-3,7,0,4,4,-2,3,2,0]);
    poly(g,'#bf8ee1',[-1,-2,4,-2,6,0,4,3,-1,2,3,0]);
    poly(g,white,[1,-1,4,-2,5,0,3,1]);
    if(!small)spark(g,-3,-1,3,ice,1);
    g.restore();
  }
}
function bud(g,hp,q,small){
  var amp=.69+.37*sat(hp/100);
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-2-8*q,-s*(.24+q*.72),amp);g.scale(s,1);
    poly(g,fern,[0,0,2,-4,10,-6,8,-1,3,1]);
    poly(g,leaf,[0,0,3,-3,9,-5,6,-1,2,0]);
    poly(g,ice,[1,0,4,-3,9,-5,5,-2]);
    if(!small)spark(g,9,-5,3.5*(1-q),white,1);
    g.restore();
  }
}
X.kind('votiveDew',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=a.pulses[a.pulses.length-1];if(!b)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-b.at;
  if(t>.62)return;
  var q=still?.47:ramp(t/.6);
  for(var i=0;i<b.heal.length+b.clean.length;i++){
    var clean=i>=b.heal.length,h=clean?null:b.heal[i];
    var w=v.vu[clean?b.clean[i-b.heal.length]:h.id];
    if(!w||w.gone||w.u.veil||w.u.dead||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+14,0,small?.76:1);
    g.globalAlpha*=1-ramp((t-.23)/.38);
    if(clean)unbind(g,q,small);
    else bud(g,h.hp,q,small);
    g.restore();
  }
}});
M.solo.heiter={floor:1,delay:.055,span:1.07,
  scene:function(g,p){
    var a=p.shelter;if(!a||a.cut||p.landed)return;

    stroke(g,p.x-10,p.y+6,p.x+10,p.y+6,3,2,amber,cream);
  },
  draw:function(g,p,t,v){
    var a=p.shelter;if(!a||a.cut||a.end==null)return;
    var j=0;
    for(var id in a.gifts){
      var w=v.vu[id];
      if(!w||w.gone||w.u.dead||w.u.veil||!live(w,a.gifts[id],'shd')||!v.onScreen(w.x,w.y))continue;

      var s=j%2?1:-1,u=ramp((t-j%3*.067)/.86);
      var x=w.x*16+8+s*(9+5*sin(pi*u)),y=w.y*16+12-27*(1-u);
      place(g,x,y,s*(1.2-1.72*u),.57-.24*u);g.scale(-s,1);
      quill(g,j%2,true);g.restore();
      spark(g,x,y,2.2,white,1-u);j++;
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#211629',wine='#711b37',red='#ee4432',rust='#94401c',gold='#ffad32',sun='#fff393';
var steel='#4b5673',silver='#a0c9de',white='#fffdf4',green='#459f71',lime='#c9ff79';
function read(c,ev,i){
  var a=c.foil,e=ev[i],v=c.V,ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.jabs.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(!e.last)continue;
      if(h.t==='buff'&&h.s==='def'&&h.p<0&&c.u.buffs.def&&c.u.buffs.def.p<0){
        a.open=c.u.buffs.def;
        M.clasp(c,v.vu[a.id],'buffs','def',torn);
      }
      if(h.t==='gauge'&&h.by===a.id&&h.v>0)a.gain=h.v;
      if(h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+14];
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('sword').shake(a.big?.24:.16).stop(a.big?.062:.041);
  else if(a.jabs.length%3===1)c.sfx('pike_thrust');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('puss',big),{guest:'puss',tier:big?5:4,own:1,
    motion:big?'아홉 번 찌르고 칼끝으로 인사하기':'한 줄을 꿰뚫는 번개 찌르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.74:.57).castPose(gold).sfx('swoosh');
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o;
      var dx=z[0]-o[0],dy=z[1]-o[1];
      var a=M.bindCast(c,'foil',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),len:Math.hypot(dx,dy)*16,jabs:[],gain:0});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('foilTrail',{a:a,dur:c.e.dur+.83});
        c.fx('foilPoint',{a:a,dur:c.e.dur+.92});
      }
    },cancel:M.cancelCast
  });
});

function flash(g,x,y,z,col){
  place(g,x,y,0,z);
  poly(g,col,[-12,0,-2,-1,-1,-3,0,-8,2,-1,12,0,2,1,0,8,-2,1]);
  poly(g,white,[-8,0,-1,-1,0,-5,1,-1,8,0,1,1,0,5,-1,1]);
  g.restore();
}

function plume(g,x,y,r,k,small){
  place(g,x,y,r,k);
  poly(g,ink,[2,0,-8,-5,-12,-5,-16,-9,-15,-6,-23,-9,-18,-2,-13,0,-15,2,-7,3]);
  poly(g,silver,[0,0,-10,-4,-12,-4,-14,-6,-13,-4,-21,-7,-17,-3,-11,0,-13,1,-7,2]);
  poly(g,white,[-1,0,-10,-4,-13,-4,-20,-7,-14,-3,-10,-3,-11,-2]);
  if(!small)stroke(g,4,1,-18,-5,1.8,1.15,rust,sun);
  g.restore();
}

function gaze(g,a,t,small,still){
  var focus=still?.5:ramp((t-.41)/.075),k=still?1:.48+.52*out(t/.13);
  var pupil=still?2:1.15+3.05*out((t-.085)/.26)*(1-focus);
  if(t>.74)return;
  place(g,a.x+(small?-6:2)*cos(a.angle),a.y-(small?39:34),0,(small?.63:a.big?1.24:1.13)*k);

  if(!small){
    g.save();g.globalAlpha*=.84;
    for(var j=-1;j<=1;j+=2){
      place(g,0,0,0,1);g.scale(j,1);
      var ear=6*focus;
      poly(g,ink,[-.4,-10,9,-9,21+ear,-17+ear,20,-5,24,3,21,2,25,7,17,6,20,10,8,12,0,19]);
      poly(g,rust,[9,-9,21+ear,-17+ear,19,-6,18,-10,16,-8,18,-13+ear,12,-8]);
      poly(g,gold,[9,-9,21+ear,-17+ear,18+ear,-14+ear]);
      poly(g,wine,[0,16,7,9,14,7,11,11,6,12]);
      stroke(g,7,7,32+7*focus,3+4*focus,-3,1.6,rust,sun);
      stroke(g,7,8,29,12+4*focus,-2,1.2,rust,gold);
      g.restore();
    }
    g.restore();
  }
  g.globalAlpha*=1-ramp((t-.48)/.26);
  for(var s=-1;s<=1;s+=2){
    place(g,10*s,-1,0,1);g.scale(s,1-.48*focus);
    poly(g,ink,[-9,4,-8,-2,-2,-7,5,-8,16,-11,11,-4,8,2,4,6,-2,7]);
    poly(g,rust,[-8,3,-7,-1,-2,-6,7,-7,13,-9,9,-4,7,2,3,5,-2,6]);
    poly(g,gold,[-8,3,-6,-2,0,-6,6,-6,12,-8,6,-3,0,2]);
    poly(g,sun,[-7,0,-2,-5,8,-7,1,-4]);
    oval(g,0,0,7.5,6.3,ink);oval(g,0,.4,6.2,5.15,green);
    poly(g,lime,[-6,0,-3,2,0,-1,6,-2,5,3,2,5,-3,5]);
    oval(g,0,.15,pupil,5.6,ink);
    oval(g,-s*2.35,-2.7,1.6,1.7,white);
    if(!small)oval(g,s*2.8,2.5,.8,1,white);
    g.restore();
  }
  flash(g,0,3,.42+.55*focus,gold);
  g.restore();
}

function rapier(g,d,big,small,k){
  var c=big?red:gold;
  poly(g,ink,[-14,-2,2,-2.6,d*.55,-1.8,d+2,0,d*.55,1.8,2,2.6,-14,2]);
  poly(g,steel,[2,-1.7,d*.55,-1,d,0,d*.53,1,2,1.7]);
  poly(g,silver,[3,0,d,0,5,1.5]);
  poly(g,white,[3,-1.6,d*.6,-1,d,0,3,.32]);
  poly(g,gold,[3,-2,13,0,3,2]);
  poly(g,wine,[-12,-1,1,-1,1,1,-12,1]);
  if(!small)for(var j=0;j<4;j++){
    g.fillStyle=sun;g.fillRect(-11+2*j,-1.33,.92,2.66);
  }
  stroke(g,-12,0,1,4,9,4,ink,gold);
  stroke(g,-12,0,1,4,9,1.5,rust,sun);
  oval(g,-13,0,3,3,ink);oval(g,-13,0,2,2,gold);
  oval(g,-13.4,-.4,1,1,white);
  poly(g,ink,[-5,-12,-1,-9,1,-4,6,-1,6,1,1,5,3,10,6,12,1,11,-2,6,-4,1,-4,-2,-2,-6]);
  poly(g,gold,[-4,-10,-1,-7,0,-3,5,0,-1,4,2,10,0,8,-3,2,-3,-2,-1,-6]);
  poly(g,sun,[-3,-8,0,-3,4,0,-2,-2]);
  oval(g,0,0,3.7,3.7,ink);oval(g,0,0,2.9,2.9,c);oval(g,-.5,-.8,1.45,1.2,sun);
  if(big||!small)plume(g,-11,-1,k,.77,small);
}

X.kind('foilTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.jabs.length,age=a.end==null?0:v.gclk-a.end;
  var small=M.compact(v),still=v.calmN,fade=ramp(age/.76),d=a.len;
  gaze(g,a,v.gclk-a.at,small,still);
  place(g,a.x,a.y+6,a.angle,1);
  g.globalAlpha*=.8*(1-fade);
  oval(g,-1,0,11,2.9,ink);
  if(n){
    poly(g,ink,[1,-2,d*.75,-1,d+4,0,d*.6,2,6,2]);
    poly(g,a.big?red:gold,[2,0,d*.52,-1,d+3,0,d*.35,1]);
    if(!small)for(var j=0;j<n;j++){
      var u=3+(j+1)*d/(a.big?10:2);
      poly(g,gold,[u-3,-2,u,-3,u+4,-2,u,0]);
    }
  }
  g.restore();
  if(a.land){
    place(g,a.land[0],a.land[1],a.angle,1);
    var q=still?.4:out(age/.6);
    g.globalAlpha*=1-fade;
    oval(g,0,0,12,2,ink);
    for(var s=-1;s<=1;s+=2){
      place(g,-3,0,0,1);g.scale(1,s);
      stroke(g,0,0,-12-11*q,4+5*q,3,4,rust,gold);
      poly(g,sun,[-5,0,-12-7*q,5,-10,2]);g.restore();
    }
    g.restore();
  }
}});

var angles=[-.127,.117,-.078,.069,-.143,.132,-.046,.044,0];
X.kind('foilPoint',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.jabs.length,small=M.compact(v),still=v.calmN,big=a.big;
  var age=a.end==null?0:v.gclk-a.end,t=v.gclk-a.at;
  var pull=still?0:ramp((age-.09)/(big?.29:.41)),rise=still?0:ramp((age-.27)/.37);
  var r=still||!n||!big?0:angles[n-1];

  if(a.gain&&age<.5){
    var w=v.vu[a.id];
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+8,0,1);
      g.globalAlpha*=1-ramp(age/.5);
      flash(g,0,still?-8:3-14*out(age/.45),.9,lime);g.restore();
    }
  }
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=1-ramp((age-.18)/.51);
  if(big&&!small)for(var i=Math.max(0,n-3);i<n-1;i++){
    place(g,3,0,angles[i],1);
    g.globalAlpha*=(1-pull)*(i===n-2?.73:.43);
    stroke(g,2,1,a.len,0,.15,4,wine,red);
    stroke(g,4,0,a.len,0,0,1.4,gold,sun);
    g.restore();
  }
  var d=n?a.len:Math.min(a.len,22),hand=n?12:5;
  hand-=pull*6;
  d=Math.max(8,d-hand)*(1-pull*.76);
  g.rotate(r-rise*.8);g.translate(hand,0);
  rapier(g,d,big,small,still?0:.16*sin(t*15)+.31*pull);
  var glint=still?.4:n?out((t-a.jabs[n-1].at)/.19):0;
  flash(g,d,0,(big?1.23:.97)*(1-.64*glint),gold);
  if(n&&!small)flash(g,d*glint,0,.37,white);
  g.restore();
  if(!n)return;
  var b=a.jabs[n-1],k=still?.28:ramp((v.gclk-b.at)/(a.end!=null?.33:.14));
  if(k>=1)return;
  for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,a.angle,small?.65:1);g.globalAlpha*=1-k;
    var s=still?1:(i+n)%2?-1:1;
    g.scale(1,s);
    stroke(g,-5,6,6,-8-4*k,0,3.7,ink,big?red:gold);
    flash(g,1,-.5,big?.72:.61,big?gold:silver);
    if(!small)poly(g,sun,[4,-3,6+2*k,-10-4*k,8+3*k,-9-3*k]);
    g.restore();
  }
}});

function torn(g,a,w,v,front,name,pose,step){
  if(!front||!a.open||a.open.p>=0)return;
  var k=v.calmN?0:sin(5*(v.gclk-a.end))*.65-(step?1:0);
  place(g,pose==='atk'?1:0,-4,0,1);
  poly(g,ink,[-4,-2,-8,-3,-11,k,-15,1+k,-12,3+k,-14,5+k,-9,4+k,-4,1]);
  poly(g,wine,[-4,-1,-8,-2,-11,1+k,-13,1+k,-10,2+k,-12,4+k,-8,3+k]);
  poly(g,red,[-4,-1,-8,-2,-13,1+k,-9,1+k,-7,0]);
  poly(g,sun,[-5,-1,-9,0,-13,1+k,-9,-1]);
  for(var s=-1;s<=1;s+=2){
    place(g,s*5,s*.7,s*.31,1);g.scale(s,1);
    poly(g,ink,[-3,-1,0,-3,4,-3,4,2,1,3,-3,1,-1,0]);
    poly(g,steel,[-2,-1,1,-2,3,-2,3,1,1,2,-1,1,0,0]);
    poly(g,gold,[-2,-1,2,-2,3,-1,1,-1,0,1]);
    g.restore();
  }
  g.restore();
}
M.solo.puss={floor:0,delay:.14,span:.82,
  scene:function(g,p){
    var a=p.foil;if(!a||a.cut||a.jabs.length)return;
    stroke(g,a.x-10,a.y+5,a.x+4,a.y+4,2,2,gold,sun);
  },
  draw:function(g,p,t,v){
    var a=p.foil,w=a&&v.vu[a.id];
    if(!w||a.cut||a.end==null||!a.open||a.open!==w.u.buffs.def||a.open.t<=0||a.open.p>=0||w.gone||w.u.dead||w.u.veil)return;
    var k=ramp(t),s=w.u.face<0?-1:1;
    place(g,w.x*16+8,w.y*16+9,0,1);g.scale(s,1);
    place(g,4,0,-.71-1.08*sin(k*pi),.76);
    rapier(g,30,true,M.compact(v),.68*k);
    flash(g,30,0,.42+sin(k*pi)*.67,sun);g.restore();
    if(!M.compact(v)){
      plume(g,6-17*k,-16-11*sin(k*pi)+9*k,-.55+1.4*k,.63,false);
      for(var i=0;i<a.jabs.length;i++){
        var r=-.56-.16*i;
        if(k>1-i*.108)continue;
        flash(g,24*cos(r),24*sin(r),i?.24:.5,i?gold:lime);
      }
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var ink='#162538',deep='#214765',sea='#306e86',jade='#559898',wash='#9dcec3',foam='#ecf3dc';
var iron='#435465',silver='#a6bcc4',rim='#dbdfd4',cedar='#784238',cord='#ae5141',bronze='#c48d66';
function live(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
function land(c,events,i){
  var a=c.breakwater,e=events[i],ids=e.ids||[],w;
  a.end=c.V.gclk;
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+14;}
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='taunt'&&e.id===a.id&&e.ids)a.foes=e.ids;
    if(w.u.side!==c.u.side){
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
        a.hits.push({x:w.x*16+8,y:w.y*16+11});
      continue;
    }
    if(e.t!=='buff'||!(e.p>0))continue;
    if(e.s==='shd'&&w.u.buffs.shd)a.guards.push({id:e.id,sign:w.u.buffs.shd});
    if(e.s==='ctr'&&e.id===a.id&&w.u.buffs.ctr){
      a.counter=w.u.buffs.ctr;M.wear(c,'ctr',brace);
    }
  }
  c.boom('water');
  if(a.hits.length)c.shake(a.big?.2:.11).stop(a.big?.042:.024);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hector',big),{guest:'hector',tier:big?5:4,own:1,
    motion:big?'큰 물결을 가르고 방패 뒤에서 되치기':'창으로 파도를 갈라 아군 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.47:.26).castPose(wash).sfx('guard');
      var o=c.e.from||[c.ux,c.uy],a=M.bindCast(c,'breakwater',land,
        {big:big,x:o[0]*16+8,y:o[1]*16+14,s:c.u.face<0?-1:1,wind:c.e.dur,guards:[],hits:[],foes:[]});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('breakwater',{a:a,dur:a.wind+.86});
        c.fx('breakwaterTip',{a:a,dur:a.wind+.98});
      }
    },cancel:M.cancelCast
  });
});

function shaft(g,big,small){
  poly(g,ink,[-8,-1.1,9,-1.1,9,1.1,-8,1.1,-10,0]);
  B.line(g,-8,0,9,0,1,cedar,1);B.line(g,-7,-.4,8,-.4,.55,bronze,1);
  poly(g,ink,[6,-1,10,-3,15,-2,21,0,13,2,9,1,6,2]);
  poly(g,iron,[7,0,10,-2.3,15,-1.5,20,0,13,1.2,9,.4]);
  poly(g,rim,[8,0,10,-2.3,14,-1.6,20,0,12,-.5]);
  poly(g,silver,[10,.2,19,0,13,1.2]);
  if(big){
    poly(g,ink,[7,0,12,.5,10,4,5,4,8,2]);
    poly(g,silver,[8,1,11,1,9.5,3.2,6.5,3.5,9,2]);
  }
  if(!small){
    B.line(g,5,-1.2,5,1.2,1.4,cord,1);
    B.line(g,7,-1.2,7,1.2,1,bronze,1);
  }
}

function plate(g,big,small,open){
  if(big){
    place(g,-2-open*1.6,0,-open*.13,1);
    poly(g,ink,[-2,-5,2,-4,2,6,-1,4,-3,-2]);
    poly(g,jade,[-1.6,-4,1,-3,1,4,-1,3,-2,-2]);
    B.line(g,-2,-3,1,-2,.8,rim,1);g.restore();
  }
  poly(g,ink,[-3,-5,1,-7,4,-5,4,1,2,5,0,7,-3,3,-4,-2]);
  poly(g,silver,[-2.5,-4.5,1,-6,3.4,-4.5,3,1,1,5,0,6,-2.4,3,-3.2,-2]);
  poly(g,deep,[-2,-4,1,-5,2.7,-4,2,1,.2,4.5,-1.6,2]);
  poly(g,sea,[-2,-4,.6,-5,0,4,-1.6,2]);
  poly(g,bronze,[0,-5,1,-5,.8,3,0,5]);
  if(!small){
    B.line(g,-2,-4,1,-5.4,.7,foam,1);
    oval(g,.3,-.4,1.7,1.8,ink);oval(g,.4,-.6,1.2,1.3,silver);
  }
}

function brace(g,a,w,v,front){
  var small=M.compact(v),j=v.calmN?null:w.lunge,h=v.calmN?null:w.hit;
  var push=j?Math.sin(Math.PI*sat(j.t)):0,block=h?Math.sin(Math.PI*sat(h.t)):0;
  var open=v.calmN?1:out((v.gclk-a.end)/.32);
  if(!front){
    var r=-1.42+.54*open-.2*block;
    place(g,5+2*push,-6,r+(Math.atan2(j?j.dy:0,j?Math.abs(j.dx):1)-r)*push,a.big?.94:.84);
    shaft(g,a.big,small);g.restore();
  }else{

    place(g,4.5+push,-6,0,1);
    oval(g,0,0,1.5,1.7,ink);oval(g,0,-.3,1.1,1.1,bronze);
    g.restore();
    for(var i=0;i<a.guards.length;i++){
      var b=a.guards[i];if(b.id!==a.id||b.sign!==w.u.buffs.shd||b.sign.p<=0||b.sign.t<=0)continue;
      place(g,5.8-1.4*block-1.2*push,-5.5,.1-.25*block+.24*push,(a.big?.94:.69)*(.7+.3*open));
      plate(g,a.big,small,open);g.restore();break;
    }
  }
}

function breaker(g,f,big,small){
  var roll=ramp((f-.27)/.55),tip=7*roll;
  g.beginPath();g.moveTo(-16,1);g.bezierCurveTo(-4,-4,-5,-23,8,-22);
  g.bezierCurveTo(14,-22,19+tip,-16,14+tip,-10);
  g.bezierCurveTo(10+tip,-17,3,-10,10,-5);
  g.quadraticCurveTo(14,-2,19,1);g.bezierCurveTo(8,4,-2,1,-16,1);
  g.fillStyle=deep;g.fill();
  g.beginPath();g.moveTo(-13,0);g.bezierCurveTo(0,-5,-6,-22,9,-21);
  g.quadraticCurveTo(14,-21,15+tip,-14);g.bezierCurveTo(6,-20,2,-5,17,0);
  g.lineTo(5,-1);g.lineTo(8,1);g.fillStyle=sea;g.fill();
  g.beginPath();g.moveTo(-9,-3);g.bezierCurveTo(-1,-8,-4,-20,10,-20);
  g.quadraticCurveTo(1,-16,5,-7);g.lineTo(2,-11);g.lineTo(1,-7);
  g.lineTo(-1,-8);g.fillStyle=jade;g.fill();
  g.beginPath();g.moveTo(-8,-7);g.bezierCurveTo(-3,-14,-3,-24,8,-23);
  g.bezierCurveTo(13,-24,20+tip,-17,15+tip,-10);
  g.quadraticCurveTo(15+tip,-14,10+tip,-14);g.lineTo(12+tip,-16);
  g.quadraticCurveTo(8,-19,5,-15);g.lineTo(6,-18);g.quadraticCurveTo(1,-18,0,-13);
  g.lineTo(-1,-15);g.fillStyle=wash;g.fill();
  g.beginPath();g.moveTo(-4,-15);g.bezierCurveTo(0,-22,1,-25,8,-23);
  g.quadraticCurveTo(16+tip,-23,16+tip,-14);g.lineTo(13+tip,-18);
  g.quadraticCurveTo(9,-20,7,-17);g.lineTo(7,-20);g.quadraticCurveTo(2,-22,-4,-15);
  g.fillStyle=foam;g.fill();
  if(small)return;
  stroke(g,-13,.2,2,-14,-6,1.8,wash,foam);
  stroke(g,4,-13,14,0,6,1.4,jade,wash);
  for(var i=0;i<(big?5:3);i++){
    var n=(i*7)%5,t=sat(f*1.38-i*.057);
    oval(g,4+n*2+(i+4)*t,-19-(8+n)*t*(1-t)*4+18*t*t,1.4-t,1.6-t,i%2?wash:foam);
  }
}
X.kind('breakwater',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=a.end==null?-1:v.gclk-a.end;
  var wind=still?.65:sat((v.gclk-a.at)/a.wind),u=t<0?0:still?.43:sat(t/.69);
  var spread=t<0?18-13*wind:5+34*out(u*1.45);
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.44)/.32);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    var r=spread+10;
    place(g,0,0,0,1);g.globalAlpha*=.58;
    poly(g,deep,[0,-6,r*.8,-8,r,0,r*.54,5,3,4,0,7]);
    poly(g,sea,[0,-4,r*.65,-6,r-3,-1,r*.5,3,0,2]);g.restore();
    stroke(g,0,5,r,0,5,2,jade,wash);
    if(t>=0&&u<1){
      var h=(a.big?1.26:.96)*(small?.7:1)*(.38+.62*out(u*4))*(1-ramp((u-.49)*2));
      if(h>.02){
        place(g,spread,-1,0,1);g.scale(.83,h);breaker(g,u,a.big,small);g.restore();
        if(a.big&&!small){
          place(g,spread*.69,6,0,.58);g.scale(1,h);breaker(g,u,false,true);g.restore();
        }
      }
    }
    g.restore();
  }
  g.restore();
}});
X.kind('breakwaterTip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v),still=v.calmN;
  if(t<0){
    var w=v.vu[a.id];if(!live(w))return;
    var u=still?.5:sat((v.gclk-a.at)/a.wind),lift=Math.sin(Math.PI*u);
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    place(g,6,-7-lift*6,-.76-.66*ramp(u),1+(a.big?.48:.22)*lift);
    shaft(g,a.big,small);g.restore();g.restore();return;
  }
  var q=still?.43:out(t/.38);
  if(t<.38)for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];
    place(g,h.x,h.y,0,1);g.globalAlpha*=1-ramp(t/.38);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(4+8*q),-4-q*7,s*4,4,jade,foam);
      if(!small)oval(g,s*(5+9*q),-6-24*q*(1-q),1.1,1.5,wash);
    }
    g.restore();
  }
  if(t>.82)return;
  for(i=0;i<a.guards.length;i++){
    var b=a.guards[i],ally=v.vu[b.id];
    if(b.id===a.id||!live(ally)||b.sign!==ally.u.buffs.shd||b.sign.p<=0||b.sign.t<=0)continue;
    place(g,ally.x*16+8+a.s*6,ally.y*16+11,0,1);g.globalAlpha*=1-ramp((t-.49)/.32);
    g.scale(a.s*.64,.65);g.translate(0,6*(1-q));plate(g,a.big,small,q);g.restore();
  }
}});
M.solo.hector={floor:1,delay:.08,span:.58,
  scene:function(g,p){
    var a=p.breakwater;if(!a||a.cut||p.landed)return;

    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*(6+18*(1-p.h)),p.y+5,0,1);g.scale(s,1);
      stroke(g,8,0,-7,0,5,3,sea,wash);
      stroke(g,10,2,-1,3,2,1.4,jade,foam);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.breakwater;if(!a||a.cut||a.end==null)return;

    for(var i=0;i<a.foes.length;i++){
      var w=v.vu[a.foes[i]];
      if(!live(w)||w.u.hate!==a.id||!(w.u.hateT>v.sim.t))continue;
      var x=w.x*16+8,y=w.y*16+14;
      place(g,x,y,Math.atan2(a.y-y,a.x-x),1);
      var d=out(t)*9;stroke(g,d-10,-1,d,0,3,2.5,deep,foam);
      stroke(g,d-7,3,d-1,1,-1,1.6,sea,wash);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI;
var ink='#100f22',shade='#27203e',fold='#483c65',edge='#9081b4',silver='#dfd9ed';
var wine='#842542',silk='#f25e63';
function read(c,events,i){
  var a=c.mantle,v=c.V,e=events[i],ids=e.ids||[],b;
  if(e.i===0)a.start=v.gclk;
  else{
    b={at:v.gclk,n:a.waves.length,last:!!e.last,hits:[]};
    a.waves.push(b);
    if(b.last)a.end=b.at;
  }
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;

    if(!b&&e.t==='buff'&&e.id===a.id){
      if(e.s==='atk'&&e.p>0)M.wear(c,'atk',cloth);
      if(e.s==='def'&&e.p<0)a.cost=c.u.buffs.def;
    }
    if(!b||ids.indexOf(e.id)<0)continue;
    var w=v.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0)
      b.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+7});
    if(b.last&&e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
      a.pushes.push({id:e.id,x:w.tx,y:w.ty,dx:e.x-w.tx,dy:e.y-w.ty});
  }
  if(b&&b.hits.length){
    c.sfx('slash');
    if(b.last)c.shake(a.big?.23:.15).stop(.04);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('raven',big),{guest:'raven',tier:big?5:4,own:1,
    motion:big?'망토의 깃날을 한 겹씩 풀어 네 번 베기':'접은 망토를 펼쳐 둘레 한 번 베기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.36:.28).castPose(edge).sfx('dark');
      var a=M.bindCast(c,'mantle',read,{big:big,waves:[],pushes:[]});
      c.fx('inkPleats',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.64});
      c.fx('inkEdges',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.42});
    },cancel:M.cancelCast
  });
});

function blade(g,small,lit){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(8,-7,19,-5);
  g.quadraticCurveTo(26,-4,34,-9);
  g.quadraticCurveTo(29,-2,22,0);g.lineTo(24,-2.5);
  g.lineTo(17,1.4);g.lineTo(18,-.5);g.quadraticCurveTo(12,4,0,0);
  g.fillStyle=ink;g.fill();
  poly(g,shade,[1,0,10,-3.6,21,-4,30,-6,20,-1,16,-.5,17,-2,10,.5]);
  poly(g,fold,[2,-.5,11,-4,21,-4.4,28,-5.2,19,-2.9,16,-3.6,17,-2.8]);
  stroke(g,2,-1,22,-4.9,-2.6,1.35,edge,lit?silver:edge);
  if(small)return;
  poly(g,lit?silver:edge,[21,-4.9,27,-5.9,34,-9,28,-5.4,24,-5]);
  poly(g,ink,[9,-1,13,-3.6,12,-1.6]);
  stroke(g,7,0,28,-4,1.4,.8,fold,lit?silver:edge);
}

function cloth(g,a,w,v,front){
  var torn=a.cost&&w.u.buffs.def===a.cost&&a.cost.p<0&&a.cost.t>0;
  var dash=!v.calmN&&w.lunge?Math.sin(pi*sat(w.lunge.t)):0;
  var tuck=!v.calmN&&w.hit?Math.sin(pi*sat(w.hit.t)):0;
  var flare=dash*(1-tuck)-.65*tuck,small=M.compact(v);
  if(!front){
    place(g,-2,-7,.09*tuck,1);g.scale(-1,1);
    var n=a.big?3:2;
    for(var j=0;j<n;j++){
      place(g,0,0,.78-.29*j-(.28+.07*j)*flare,(.405+.024*j)*(1+.28*flare));
      g.scale(1,1.52);blade(g,small,j===n-1);g.restore();
    }
    if(torn){
      var x=12+3*flare,y=5-3*flare;
      poly(g,wine,[0,0,x-1,y-3,x+2,y,x-2,y-1,x+1,y+1,3,3]);
      stroke(g,2,1,x+2,y+1,1.4,1.9,wine,silk);
    }
    g.restore();return;
  }
  poly(g,ink,[-5,-9,-1,-6,3,-7,1,-5,-3,-4,-6,-6]);
  poly(g,fold,[-5,-9,-2,-6,2,-6,-2,-5,-6,-7]);
  poly(g,torn?silk:edge,[-5,-8,-1,-5,-4,-6,-6,-4]);
  if(!small)poly(g,silver,[-1,-6,2,-6,0,-5]);
}

function drag(g,k,w,t){
  var d=Math.hypot(k.dx,k.dy),r=16*sat(((w.x-k.x)*k.dx+(w.y-k.y)*k.dy)/(d*d))*d;
  if(r<.5)return;
  place(g,k.x*16+8,k.y*16+14,Math.atan2(k.dy,k.dx),1);
  g.globalAlpha*=1-ramp((t-.18)/.34);
  stroke(g,0,-1,r,-.5,-3,4,ink,fold);
  stroke(g,1,2,r*.91,1,2,1.7,shade,edge);
  g.restore();
}
X.kind('inkPleats',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var w=v.vu[a.id],small=M.compact(v),still=v.calmN;
  var n=a.waves.length,b=a.waves[n-1],dt=b?v.gclk-b.at:-1;
  if(a.end!=null&&!small)for(var i=0;i<a.pushes.length;i++){
    var k=a.pushes[i],z=v.vu[k.id];if(z&&!z.gone&&!z.u.veil)drag(g,k,z,dt);
  }
  if(!w||w.gone||w.u.veil||a.end!=null&&dt>.28)return;
  var lift=still?.55:out((v.gclk-a.at)/(a.big?.24:.4));
  var drop=b&&b.last?ramp(dt/.26):0;
  var flex=b&&b.hits.length&&!still?Math.sin(pi*sat(dt/.15)):0;
  var layers=a.big?Math.max(1,4-n):2;
  place(g,w.x*16+8,w.y*16+7,0,small?.87:1.24);
  g.globalAlpha*=1-drop;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var j=layers-1;j>=0;j--){
      var r=-.95+lift*(.42+.365*j)+drop*.96+flex*(s===(n%2?1:-1)?.54:-.16);
      place(g,2,2,r,(.46+.51*lift)*(1-.088*j)*(1-.56*drop));
      g.scale(1,1.3);blade(g,small,j===0);g.restore();
    }
    g.restore();
  }
  g.restore();
}});

X.kind('inkEdges',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v);
  for(var n=a.waves.length-1;n>=0;n--){
    var b=a.waves[n],t=(v.gclk-b.at)/(b.last?.29:.145);
    if(t>=1)break;
    var u=v.calmN?.43:out(t*1.3);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(w&&w.u.veil)continue;
      place(g,h.x,h.y,(n%2?1:-1)*(.68+i*.11),b.last?1:.76);
      g.globalAlpha*=1-ramp((t-.42)/.58);
      var x=-9+u*11,y=3+u*13;
      stroke(g,x-4,2,y,-1,3,4.5,ink,edge);
      stroke(g,x-5,1,y+1,-2,2,1.38,edge,silver);
      if(!small){
        poly(g,shade,[y-5,0,y+3,-4,y-1,0,y-7,2]);
        stroke(g,x,5,y-1,1,2,1.4,wine,silk);
      }
      g.restore();
    }
  }
}});

M.solo.raven={floor:1,delay:.055,span:.55,
  scene:function(g,p){
    var a=p.mantle;if(!a||a.cut||p.landed||!a.cost)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y+5,p.x+17*s,p.y+12,6*s,2,wine,silk);
  },
  draw:function(g,p,t,v){
    var a=p.mantle;if(!a||a.cut||a.end==null)return;
    var b=a.waves[a.waves.length-1];
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(w&&w.u.veil)continue;
      var s=i%2?1:-1;
      place(g,h.x+s*(5+9*t),h.y+12*t-29*t*(1-t),s*(1+t*2),.31-.18*t);
      blade(g,false,false);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,ink='#321f28',hide='#945139',copper='#dc8847',honey='#ffcb75';
var linen='#ffefd0',seam='#ac8264',pine='#16434d',glass='#65d5ba';
function active(w,k,b){return b&&w.u.buffs[k]===b&&b.t>0&&b.p>0;}
function keep(a,w){return active(w,'atk',a.atk)||active(w,'def',a.def);}
function grow(a,w,v){
  if(!active(w,'atk',a.atk))return 1;
  var t=v.gclk-a.first;
  return 1+(a.big?.41:.18)*(v.calmN?1:.56*out(t*4)+.44*ramp((t-.24)*3));
}
function bracer(g,big,open){
  poly(g,ink,[-3,-2,-1,-3,2,-3,4,-1,4,1,2,3,-2,3,-3,1]);
  poly(g,hide,[-2,-1,0,-2,2,-2,3,0,2,2,-2,2]);
  poly(g,copper,[-2,-1,0,-2,2,-2,3,0,-2,1]);
  poly(g,linen,[-2,-1,-1,-2,0,2,-1,2]);
  if(!big)return;

  for(var i=0;i<2;i++){
    place(g,.7+1.6*i+open*i,0,-.2+open*.27,1);
    poly(g,ink,[-1,-2.6,1,-2.6,2,0,1,2.4,-1,2.4,0,0]);
    poly(g,i?honey:copper,[-.6,-2,.6,-2,1.4,0,.5,1.6,0,1.6,.5,0]);
    g.restore();
  }
}
function suit(g,a,w,v,front,spn,pose,step){
  var atk=active(w,'atk',a.atk),def=active(w,'def',a.def);
  var lift=v.calmN?1:out((v.gclk-a.first)*4),stride=step===2?1:-step;
  if(!front){
    if(!def)return;
    place(g,-4+stride*.45,-5,(-.2+stride*.09)*lift,lift);
    poly(g,ink,[-4,-4,2,-4,5,4,-2,5,-4,2]);
    poly(g,hide,[-3,-3,1,-3,4,3,-2,4]);
    poly(g,copper,[-3,-3,1,-3,3,0,-2,1]);
    g.fillStyle=honey;g.fillRect(-2,-.5,1.3,1.3);
    if(a.big){
      g.fillStyle=pine;g.fillRect(-3.5,-5,2,4);g.fillStyle=glass;g.fillRect(-3,-4,1,2);
      stroke(g,-1,2,-6,6+stride,3,2,pine,glass);
    }
    g.restore();return;
  }
  if(def){
    poly(g,pine,[-4,-6,1,-4,4,-6,5,-1,0,-3,-4,-1]);
    poly(g,linen,[-4,-6,-2,-6,2,-3,4,-6,5,-6,2,-2]);
    g.fillStyle=honey;g.fillRect(0,-4,1.2,1.2);
  }
  if(!atk)return;
  var push=!v.calmN&&pose==='atk'?1:0,brace=pose==='hit'?1:0;
  for(var s=-1;s<=1;s+=2){
    var reach=s>0?push*4:-push;
    place(g,s*(5.15+reach+.5*stride)-brace,-5.55-push*1.4-brace*1.5+stride*s*.55,
      s*(.46-push*.6-brace*1.1),lift*(a.big?1.18:.81));
    g.scale(s,1);bracer(g,a.big,push);g.restore();
  }
}
function read(c,ev,i){
  var a=c.coat,v=c.V,b={at:v.gclk,ids:[]},e;
  if(ev[i].last)a.end=b.at;
  if(!a.doses.length)a.first=b.at;
  a.doses.push(b);
  while(++i<ev.length){
    e=ev[i];if(M.beatBoundary(e.t))break;
    if(e.t==='mend'&&e.id===a.id)a.patient=e.tid;
    if(e.t==='heal'&&b.ids.indexOf(e.id)<0)b.ids.push(e.id);
    if(e.t==='buff'&&e.id===a.id&&e.p>0&&(e.s==='atk'||e.s==='def')){
      a[e.s]=c.u.buffs[e.s];
    }
  }
  if(a.doses.length===1){
    if(a.atk||a.def)M.wearWhile(c,keep,suit,grow,a.atk||a.def);
    if(b.ids.length)c.sfx('heal');
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('chopper',big),{guest:'chopper',tier:big?5:4,own:1,
    motion:big?'몸을 두 번 키워 진료복을 펼치고 양팔에 철판 잠그기':'약가방을 메고 다친 동료에게 붕대 감기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.27:.2).castPose(glass);
      var a=M.bindCast(c,'coat',read,{big:big,doses:[]});
      c.fx('foldCoat',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.58});
    },cancel:M.cancelCast
  });
});

X.kind('foldCoat',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var small=M.compact(v),x=w.x*16+8,y=w.y*16+8;
  for(var i=a.doses.length-1;i>=0;i--){
    var b=a.doses[i],t=(v.gclk-b.at)/.47;
    if(t>=1)break;
    var d=i%2?-1:1,u=v.calmN?.83:out(t*1.45);
    for(var j=0;j<b.ids.length;j++){
      var id=b.ids[j],o=v.vu[id];if(!o||o.gone||o.u.dead||o.u.veil)continue;
      var xx=o.x*16+8,yy=o.y*16+11,h=id===a.patient;
      g.save();g.globalAlpha*=1-ramp((t-.5)*2);
      if(!small&&h&&i===0&&id!==a.id)
        stroke(g,x,y,x+(xx-x)*u,y+(yy-y)*u,d*12*(1-t),2.3,pine,glass);
      place(g,xx,yy+(1-u)*4,-d*.23,h?1:.74);g.scale(d,1);
      stroke(g,-9,0,-9+18*u,0,6,3,h?seam:pine,h?linen:glass);
      if(h)stroke(g,8,1,8-14*u,-4,5,2,linen,honey);
      g.restore();g.restore();
    }
  }
}});
M.solo.chopper={floor:1,delay:.02,span:.61,
  scene:function(g,p){var a=p.coat;if(!a||a.cut||p.landed)return;
    stroke(g,p.x-10,p.y+5,p.x+10,p.y+5,6,2,pine,glass);
  },
  draw:function(g,p,t,v){
    var a=p.coat;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.patient]||v.vu[a.id];if(!w||w.gone||w.u.veil)return;
    place(g,w.x*16+8,w.y*16+13,0,1);
    var h=out(t),r=12-8*h;
    for(var d=-1;d<=1;d+=2)
      stroke(g,d*r,-4+5*h,-d*3,1,d*(9-6*h),2.8,seam,linen);
    oval(g,0,1,2*h,1.3*h,glass);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,out=P.out,ramp=P.ramp,sat=B.sat;
var ink='#191e2b',cold='#374054',steel='#566b82',blue='#839eb3',rim='#c1d5d8',lit='#f1f1e0';
var strap='#7a4437',rust='#ba644a',clay='#8c7468',dust='#d1b391',rock='#514846';

function read(c,list,i){
  var a=c.rivet,e=list[i],ids=e.ids||[],w,b={at:c.V.gclk,last:!!e.last,marks:[]};
  a.beats.push(b);
  if(b.last)a.end=b.at;
  while(++i<list.length){
    e=list[i];if(M.beatBoundary(e.t))break;
    if(e.id===a.id&&e.t==='buff'&&e.s==='def'&&e.p>0&&c.u.buffs.def){
      a.armor=c.u.buffs.def;M.wear(c,'def',dress);
    }
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0){
      var x=w.x*16+8,y=w.y*16+14;
      b.marks.push({id:e.id,x:x,y:y,r:Math.atan2(y-a.y,x-a.x)});
    }
    if(e.t==='knock'&&!e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.moved.push({id:e.id,x:w.tx,y:w.ty,tx:e.x,ty:e.y});
  }
  if(!b.marks.length)return;
  if(b.last)c.boom('quakeHit').shake(a.big?.32:.2).stop(a.big?.05:.033);
  else c.sfx('slam').shake(a.big?.09:.12);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('alphonse',big),{guest:'alphonse',tier:big?5:4,own:1,
    motion:big?'여섯 번 두드리고 어깨와 팔에 철판 잠그기':'첫 충격을 남겨 땅에서 한 번 더 올려치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.46:.31).castPose(rim).sfx('guard');
      var plan=M.beatTimes(c.S),o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'rivet',read,{big:big,x:o[0]*16+8,y:o[1]*16+14,plan:plan,beats:[],moved:[]});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('rivetGround',{a:a,dur:c.e.dur+.73});
        c.fx('rivetGuard',{a:a,dur:c.e.dur+.61});
      }
    },cancel:M.cancelCast
  });
});

function cap(g,big,small,lock){
  var gap=1-lock;
  if(big){
    place(g,.7+gap*.65,.8+gap*.7,0,1);
    poly(g,ink,[-2,-1,2,-2,4,0,4,3,0,4,-2,2]);
    poly(g,steel,[-1,0,2,-1,3.3,0,3.2,2.3,0,3.4,-1,2]);
    B.line(g,.2,2.7,3,1.9,.7,rim,1);g.restore();
  }
  poly(g,ink,[-2,-2,1,-3,4,-1,4,2,0,3.2,-2,2]);
  poly(g,blue,[-1,-2,1,-2.3,3,-1,3,1.4,0,2.3,-1,2]);
  poly(g,ink,[-3,-.5,-2.4,-3.5,0,-4.4,2.7,-3.7,4.7,-1,3.7,.8,-.8,1.8]);
  poly(g,steel,[-2,-.8,-2,-3,.3,-3.5,2,-3,3.8,-1,3,.2,-.6,1]);
  poly(g,rim,[-2,-.8,-2,-3,0,-3.6,2.3,-3,3.4,-1.5,1,-2,-1,-1]);
  poly(g,blue,[.4,-2,2,-2,3.7,-1,-1,.3]);
  if(!small){
    B.line(g,-2,-2.7,0,-3.5,.7,lit,1);
    oval(g,1.9,-.3,.73,.72,cold);oval(g,1.8,-.5,.4,.4,lit);
  }
}

function arm(g,big,small,lock,push,angle){
  var elbow=2+push-.6*lock,drop=2.5-push*1.4-.8*lock;
  B.line(g,0,0,elbow,drop,4.4,ink,1);B.line(g,0,0,elbow,drop,2.8,strap,1);
  place(g,0,-.35*lock,-.27*lock-.24*push,1);
  cap(g,big,small,lock);g.restore();
  place(g,elbow,drop,.96+(angle-.96)*push-2.17*lock,1);
  poly(g,ink,[-2,-1,0,-2.6,4,-2.7,5,-1,4,2.4,0,2.7,-2,1]);
  poly(g,steel,[-1,-.6,0,-2,4,-2,3,1,-1,2]);
  poly(g,rim,[0,-2,3,-2,3,-1,-1,0]);
  if(!small){oval(g,0,0,1.25,1.25,cold);oval(g,0,-.3,.7,.7,blue);}
  B.line(g,3,-2,3,2,1,big?rust:strap,1);
  place(g,3.5+(big?1.5:1)*push,0,-.09,1);
  poly(g,ink,[-1,-2,1,-2.6,3,-2,3.5,1,2,2.3,-.5,2]);
  poly(g,steel,[0,-1.7,1,-2,2,-1.5,2.6,1,0,1.5]);
  if(small)B.line(g,.5,-1.3,2,-1,.86,rim,1);
  else for(var i=-1;i<2;i++)B.line(g,.5,i,2,i-.2,.72,i<1?rim:blue,1);
  g.restore();g.restore();
}
function dress(g,a,w,v,front){
  var j=!v.calmN&&w.lunge,h=!v.calmN&&w.hit,t=v.gclk-a.end;
  var join=v.calmN?0:1-ramp(t/.31),push=j?Math.sin(Math.PI*sat(j.t)):0;
  var stop=h?Math.sin(Math.PI*sat(h.t)):0,lock=Math.max(stop,join);
  var s=front?1:-1;
  place(g,s*(4.5-.8*lock)+push,-8-.54*lock,0,front?.9:.83);
  g.scale(s,1);
  arm(g,true,M.compact(v),lock,front?push*(1-lock):0,j?Math.atan2(j.dy,Math.abs(j.dx)):0);
  g.restore();
}

function slab(g,lift,small){
  place(g,0,0,0,1);g.scale(1,lift);
  poly(g,ink,[-6,0,-6,-5,-1,-10,5,-8,7,-2,4,0]);
  poly(g,rock,[-5,-1,-5,-5,0,-9,5,-7,6,-3,4,-1]);
  poly(g,clay,[-5,-5,-1,-9,4,-7,1,-4,-4,-2]);
  poly(g,dust,[-5,-5,-1,-9,4,-7,-1,-7]);
  if(!small)poly(g,rim,[-4,-5,0,-8,3,-7,-1,-5]);
  g.restore();
}
X.kind('rivetGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=M.compact(v),n=a.beats.length,b=a.beats[n-1];
  var t=b?v.gclk-b.at:0;
  if(t>.66)return;
  if(a.end==null){

    var q=still?.6:ramp((v.gclk-a.at-(n?a.plan[n-1]:0))/(a.plan[n]-(n?a.plan[n-1]:0)));
    for(var s=-1;s<=1;s+=2){
      place(g,a.x+s*(14-7*q),a.y,0,1);g.scale(s,1);
      poly(g,cold,[-4,-2,4,-3,6,1,3,4,-3,3]);
      poly(g,blue,[-4,-2,4,-3,4,0,-3,2]);
      poly(g,rim,[-4,-2,3,-3,-2,0]);g.restore();
    }
  }
  if(!b)return;
  var u=still?.35:sat(t/(b.last?.48:.26));
  var lift=(b.last?(a.big?1.5:1.17):.77)*(.5+.5*out(u*6))*(1-ramp((u-.34)/.66));
  g.save();g.globalAlpha*=1-ramp((t-.29)/.32);
  for(var i=0;i<b.marks.length;i++){
    var z=b.marks[i];
    place(g,z.x,z.y,0,1);
    poly(g,rock,[-10,0,-4,-2,0,-1,4,-2,10,0,6,2,-3,3,-7,1]);
    var side=(i+n)%2?1:-1;
    if(lift>.03){
      place(g,side*(4+5*u),0,-side*.42,1);slab(g,lift,small);g.restore();
      if(b.last&&!small){
        place(g,-side*(5+5*u),0,side*.55,.73);slab(g,lift,true);g.restore();
      }
    }
    g.restore();
  }
  g.restore();
}});

X.kind('rivetGuard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,w=v.vu[a.id],n=a.beats.length,b=a.beats[n-1];
  var t=b?v.gclk-b.at:0;
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&(!b||!b.last||(!a.armor&&t<.32))){
    var prev=n?a.plan[n-1]:0,last=b&&b.last;
    var span=last?.32:a.plan[n]-prev;
    var q=still?.53:sat((v.gclk-a.at-prev)/span),wind=ramp((q-.54)*2.18);
    var lock=still?.28:last?1-ramp(q):0;
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    if(last)g.globalAlpha*=1-ramp(t/.32);
    for(var s=-1;s<=1;s+=2){
      var next=(n%2?-1:1)===s;
      var thrust=still?.23:last?0:next?wind:!n?0:1-ramp(q*2.35);
      var rise=still?0:Math.sin(q*Math.PI)*(!last&&next?1:0);
      place(g,s*(5.4+thrust*1.8),-9-rise*2.5,.25*s*rise,a.big?1.14:1);
      g.scale(s,1);arm(g,a.big,small,lock,thrust,.29);g.restore();
    }
    g.restore();
  }
  if(!b||t>(b.last?.44:.245))return;

  var k=still?.38:sat(t/(b.last?.44:.245));
  for(var i=0;i<b.marks.length;i++){
    var z=b.marks[i],dx=Math.cos(z.r),dy=Math.sin(z.r);
    place(g,z.x,z.y,0,b.last?1.1:.85);g.globalAlpha*=1-ramp((k-.54)/.46);
    for(var j=0;j<(small?1:b.last?4:2);j++){
      var h=9+(3*i+7*j)%10,side=(j%2?1:-1)*(1+Math.floor(j/2));
      var x=side*(3+4*k)+dx*(3+6*k),y=dy*(2+6*k)-h*k*(1-k)*4;
      place(g,x,y,k*side*1.8,j>1?.63:.9);
      poly(g,rock,[-2,0,-1,-2,2,-1,1,2,-1,2]);poly(g,dust,[-2,0,-1,-2,2,-1,0,.4]);
      g.restore();
    }
    g.restore();
  }
}});
M.solo.alphonse={floor:1,delay:.01,span:.59,
  scene:function(g,p){
    var a=p.rivet;if(!a||a.cut||a.beats.length)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x+s*(19-11*p.h),a.y+1,0,.8);
      g.scale(s,1);slab(g,.55*(1-p.h),true);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.rivet;if(!a||a.cut)return;

    var b=a.beats[a.beats.length-1];if(!b||!b.last)return;
    for(var j=0;j<b.marks.length;j++){
      var z=b.marks[j],unit=v.vu[z.id];if(!unit||unit.u.veil)continue;
      place(g,z.x,z.y,z.r,1);
      var l=out(t)*8,h=3*(1-t);
      poly(g,rock,[-2,0,2,-h,l+2,-h*.4,l+4,0,3,h*.7]);
      poly(g,dust,[0,0,2,-h,l+2,-h*.4,3,-h*.3]);
      poly(g,clay,[3,h,5,h*.5,3+l,h*.7,2+l,2*h]);g.restore();
    }

    for(var i=0;i<a.moved.length;i++){
      var m=a.moved[i],w=v.vu[m.id];
      if(!w||w.gone||w.u.veil)continue;
      var dx=m.tx-m.x,dy=m.ty-m.y;
      var d=Math.min(Math.hypot(dx,dy),Math.hypot(w.x-m.x,w.y-m.y))*16;
      if(d<1)continue;
      place(g,m.x*16+8,m.y*16+14,Math.atan2(dy,dx),1);
      poly(g,rock,[0,-2,d*.6,-3,d,-1,d,2,d*.5,1,2,3]);
      poly(g,clay,[1,0,d*.75,-2,d,0,d*.34,1]);
      poly(g,dust,[3,2,d*.72,.7,d,1]);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#191d32',indigo='#314166',denim='#566a90',hem='#acb6c7',cloth='#ffefd4',linen='#fffdf2';
var brick='#9b3344',stitch='#e96348';

function guarding(a,w,v){
  var f=v.sim.byId[a.ally];
  return f&&!f.dead&&f._wCv===a.cover&&a.cover&&a.cover.by===a.id&&a.cover.t>v.sim.t;
}
function read(c,events,i){
  var a=c.knot,v=c.V,e=events[i],ids=e.ids||[];
  var b={at:v.gclk,x:c.v?c.v.x*16+8:a.x,y:c.v?c.v.y*16+13:a.y,hits:[]};
  a.kicks.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='wiMark'&&h.k==='cover'&&h.ids){
        var ally=v.sim.byId[h.ids[0]];
        if(ally&&ally.side===c.u.side&&ally._wCv&&ally._wCv.by===a.id){
          a.ally=ally.id;a.cover=ally._wCv;a.tied=v.gclk;
          M.wearWhile(c,guarding,belt);
        }
      }
      if(h.t==='buff'&&h.s==='def'&&h.p>0)a.def=c.u.buffs.def;
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
  }
  if(!a.cover&&a.def&&a.tied==null){a.tied=v.gclk;M.wear(c,'def',belt);}
  if(!b.hits.length)return;
  if(e.last)c.boom('kick').shake(a.big?.23:.13).stop(a.big?.055:.04);
  else c.sfx(a.kicks.length%2?'punch':'swoosh');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ran',big),{guest:'ran',own:1,tier:big?5:4,
    motion:big?'일곱 발차기와 두 겹의 보호띠':'세 발차기와 보호 매듭',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(cloth).dim(big?.34:.23).sfx('ready');
      var a=M.bindCast(c,'knot',read,{big:big,x:c.ux*16+8,y:c.uy*16+13,s:c.u.face<0?-1:1,
        first:c.S.beats[0]/c.S.tempo.pieces[0],kicks:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('knotStep',{a:a,dur:c.e.dur+.57});
        c.fx('knotHeel',{a:a,dur:c.e.dur+.53});
      }
    },cancel:M.cancelCast
  });
});

function knot(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-5,-2,-1,-3,4,-2,5,1,2,4,-3,3]);
  poly(g,brick,[-4,-1,-2,-2,3,-1,4,1,2,3,-2,2]);
  poly(g,stitch,[-4,-1,-1,-2,4,0,3,2,-2,1]);
  poly(g,cloth,[-2,-2,1,-3,3,-2,-1,2,-3,1]);
  g.restore();
}
function sash(g,d,h,big,small){

  var m=d*.45;
  poly(g,ink,[0,-1,m,-3+h,d,-1,d,1,m,3+h,0,1]);
  poly(g,big?indigo:hem,[0,0,m,-2+h,d,0,m,2+h]);
  poly(g,linen,[0,0,m,-2+h,d,0,m,h]);
  poly(g,big?denim:cloth,[m,-2+h,d,0,m,2+h,m*.7,h*.7]);
  if(!small)poly(g,stitch,[m,h-.9,d,0,m,h+.6,m*.7,.7*h]);
}

function belt(g,a,w,v,front,name,pose,step){
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.tied;
  var kick=still?0:w.lunge?sin(pi*w.lunge.t):step?.27:0;
  var lift=still?0:sin(t*5)*.9-kick*3,dx=pose==='atk'?.7:pose==='hit'?-.6:0;
  if(!front){
    if(a.cover){
      var f=v.vu[a.ally];
      if(f&&!f.gone&&!f.u.veil){
        var sx=(w.u.face<0?-1:1)*(f.x-w.x)*16,sy=(f.y-w.y)*16,d=Math.hypot(sx,sy);

        var q=still?.56:t<.78?t/.78:small?1:(t-.78)%2.9/.74;
        if(d>2&&d<90&&q<1){
          place(g,0,-3,Math.atan2(sy,sx),1);
          g.globalAlpha*=still?.42:sin(q*pi);
          sash(g,d,3,a.big,small);
          if(!small)knot(g,out(q)*d,3*sin(pi*out(q)),0,.49);
          g.restore();
        }
      }
    }
    place(g,dx-2,-5.5,0,1.06);
    poly(g,ink,[2,-1,-6,-2+lift,-10,1+lift,-7,1.2+lift,-9,3+lift,-4,2+lift,2,1]);
    poly(g,indigo,[1,0,-6,-1+lift,-9,.7+lift,-6,.5+lift,-7,2.3+lift,-4,1.4+lift]);
    poly(g,cloth,[0,0,-5,-.5+lift,-7,.2+lift,-5,.1+lift]);
    poly(g,stitch,[-6,-1.3+lift,-5,-1+lift,-4,1.6+lift,-5,1.7+lift]);
    if(a.big)poly(g,stitch,[-1,0,-7,-4+lift*.6,-10,-4.5+lift*.6,-6,-2+lift*.6,-3,-1]);
    g.restore();
  }else{
    place(g,dx,-5.5,0,1);
    poly(g,ink,[-4,-1.5,4,-1,3,1.6,-4,1]);
    poly(g,cloth,[-3,-1,3,-.8,3,.5,-3,.2]);
    knot(g,1,.15,lift*.07,.6);
    g.restore();
  }
}

function tread(g,small){
  poly(g,ink,[-4,-1,-2,-3,4,-3,6,-1,5,2,1,3,-3,2]);
  poly(g,brick,[-3,-1,0,-2,4,-2,5,-1,4,1,1,2,-3,1]);
  if(!small)for(var i=-2;i<=2;i+=2)poly(g,cloth,[i,-1.8,i+1,-1.8,i+2,.7,i+1,1]);
  poly(g,ink,[-6,-2,-6,2,-10,1,-10,-1]);
}
X.kind('knotStep',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.kicks.length,b=a.kicks[n-1]||a,small=M.compact(v);
  var q=a.end==null?0:ramp((v.gclk-a.end)/.52);
  place(g,b.x,b.y+1,0,1);g.scale(a.s,1);g.globalAlpha*=.75*(1-q);
  oval(g,0,0,12,3,ink);
  place(g,-4,1,n%2?-.27:.28,.84);tread(g,small);g.restore();
  g.restore();
  if(!n)return;
  var t=ramp((v.gclk-b.at)/.33);if(t>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y+4,Math.atan2(h.y-b.y,h.x-b.x),.76);
    g.globalAlpha*=(1-t)*.85;tread(g,small);g.restore();
  }
}});

function shoe(g,small,big){
  poly(g,ink,[-14,-4,-7,-5,-4,-3,2,-1,7,0,9,2,8,5,-11,5,-14,3]);
  poly(g,hem,[-13,-3,-8,-4,-4,-2,3,0,7,1,8,3,1,4,-10,3,-12,2]);
  poly(g,linen,[-12,-3,-8,-4,-5,-2,1,0,6,.6,8,2,1,2,-5,1,-10,-1]);
  poly(g,big?indigo:brick,[-12,-3,-8,-4,-5,-2,-7,2,-12,1]);
  poly(g,cloth,[-11,-3,-10,-3,-8,1,-9,1]);
  poly(g,ink,[-12,2,1,3,9,2,8,5,-11,5]);
  poly(g,stitch,[-11,3,0,4,8,3,7,4,0,4.6,-10,4]);
  if(!small){
    for(var i=-5;i<1;i+=2)poly(g,denim,[i,-1,i+.9,-.9,i+.4,1.3,i-.8,1]);
    poly(g,linen,[1,3.6,6,3.2,5,4,1,4.5]);
  }
}
X.kind('knotHeel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.kicks.length,b=a.kicks[n-1]||a,small=M.compact(v),still=v.calmN;
  var d=n?v.gclk-b.at:v.gclk-a.at,fin=a.end!=null;
  var pull=n?out(fin?(d-.05)/.38:d/.17):1,fall=fin?out(d/.47):0;
  var h=n&&b.hits.length&&b.hits[(n-1)%b.hits.length];
  var s=h&&h.x!==b.x?(h.x<b.x?-1:1):a.s;
  var k=still?.19:pull,dx=h?h.x-b.x:7*s,dy=h?h.y-b.y:-3;
  var x=b.x+(1-k)*dx+s*5*k,y=b.y+(1-k)*dy-3*k;

  var twist=still?0:(n%2?-1:1)*(.26+.9*k);
  if(!n&&!still){
    var lift=out(d/a.first);
    x+=s*(4-2*lift);y+=4-3*lift;twist=.08-.56*lift;
  }
  place(g,x,y,0,small?.68:fin?1.02:.85);
  g.globalAlpha*=1-fall;
  g.scale(s,1);g.rotate((h?Math.atan2(dy,Math.abs(dx)):0)+twist);
  g.translate(-4,0);
  if(!small){
    place(g,-10,-2,pi,1);
    sash(g,10+12*(1-k),5-9*k,a.big,false);
    if(a.big)sash(g,14,7*k-4,false,true);
    g.restore();
  }
  shoe(g,small,a.big);
  g.restore();
  if(!n||d>.26)return;
  var q=still?.22:ramp(d/.26);
  for(var i=0;i<b.hits.length;i++){
    h=b.hits[i];var r=Math.atan2(h.y-b.y,h.x-b.x);
    place(g,h.x,h.y,r,(fin?1.32:.91)*(small?.78:1));g.globalAlpha*=1-q;
    g.translate(3+5*q,0);

    poly(g,ink,[0,-5,4,-3,5,2,0,6,2,2]);
    poly(g,linen,[1,-4,3,-2,4,2,1,5,2.5,2]);
    if(!small)for(var j=-1;j<=1;j++){
      var x0=5-j*j;
      poly(g,stitch,[x0,j*3-1,x0+3,j*3-2,x0+.5,j*3+1]);
    }
    g.restore();
  }
}});
M.solo.ran={floor:0,delay:.08,span:.74,
  scene:function(g,p){
    var a=p.knot;if(!a||a.cut||a.kicks.length)return;
    place(g,p.x,p.y+5,0,1);g.scale(a.s,1);
    sash(g,11,-3,a.big,true);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.knot;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.id],f=a.cover?v.vu[a.ally]:w;
    if(!w||!f||w.u.dead||f.u.veil||f.gone)return;
    if(a.cover?!guarding(a,w,v):!a.def||a.def!==w.u.buffs.def||a.def.t<=0)return;
    var r=out(t),x=f.x*16+8,y=f.y*16+12;
    place(g,x,y,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,s*(14-13*r),0,.55*s*(1-r),1);g.scale(s,1);
      sash(g,13-6*r,-3,true,M.compact(v));g.restore();
    }
    knot(g,0,0,0,.54+.51*sin(t*pi));g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI;
var char='#302231',bark='#694032',ash='#af7548',sap='#f3c782',white='#fffbee';
var leaf='#396057',jade='#67b996',frost='#bef9d8',pearl='#c2e7ef',slate='#527396';
function read(c,events,i){
  var a=c.staff,v=c.V,ids=events[i].ids||[];
  a.end=v.gclk;
  var from=events[i].from||[c.ux,c.uy];a.x=from[0]*16+8;a.y=from[1]*16+13;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];if(!w||w.gone||w.u.veil)continue;

    if(w.u.side===c.u.side){
      if(e.t==='buff'&&e.s==='shd'&&e.p>0){
        a.wards.push({id:e.id,buff:w.u.buffs.shd});
        if(e.id===a.id)M.wear(c,'shd',held);
      }
      if(a.big&&e.t==='cleanse')a.clean.push(e.id);
      continue;
    }
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+13});
    if(e.t==='knock'&&!e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.pushes.push({id:e.id,x:w.tx,y:w.ty,dx:e.x-w.tx,dy:e.y-w.ty});
    if(e.t==='wiHold'&&e.by===a.id){
      a.knots.push({id:e.id,until:w.u._wHoldT});
      if(c.rootArt)c.rootArt.dur=Math.max(c.rootArt.dur,c.rootArt.t+e.dur+v.gdt);
    }
  }
  c.boom('slam').shake(a.big?.24:.14).stop(a.big?.05:.03);
  if(a.clean.length)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gandalf',big),{guest:'gandalf',tier:big?5:4,own:1,
    motion:big?'지팡이에 힘을 모아 묶고 아군의 상태 이상 풀기':'곧장 지팡이를 찍어 뿌리로 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.48:.23).castPose(big?pearl:sap).sfx(big?'holy':'wind');
      var a=M.bindCast(c,'staff',read,{big:big,wind:c.S.beats[0],wards:[],hits:[],pushes:[],knots:[],clean:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('ashGrain',{a:a,dur:c.e.dur+.76});
        c.rootArt=c.fx('ashRoots',{a:a,dur:c.e.dur+1.05});
      }
    },cancel:M.cancelCast
  });
});

function stave(g,big,k,small){
  var pale=big?pearl:sap,dark=big?slate:ash;
  poly(g,char,[-1,0,-2,-12,-1,-22,-2,-31,2,-31,1,-21,2,-12,1,0]);
  poly(g,ash,[-.6,-1,-1.3,-12,0,-22,-1,-31,1,-31,.3,-20,1.1,-12]);
  poly(g,sap,[-.7,-11,-.2,-17,.5,-11,.1,-3]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,-26,s*(k-.5)*.34,s===1?.84:1);g.scale(s,1);
    g.beginPath();g.moveTo(-1,2);g.bezierCurveTo(2,-6,9,-8,2,-18);
    g.bezierCurveTo(13,-11,6,-4,1,2);g.fillStyle=char;g.fill();
    stroke(g,1,0,3,-17,10,3.3,bark,ash);
    stroke(g,0,-1,3,-17,9,1.4,ash,pale);
    if(!small)poly(g,pale,[5,-8,8,-11,6,-6,3,-4]);
    g.restore();
  }
  place(g,0,-34-k*1.5,.2,.58+.48*k);
  poly(g,char,[-3,-1,0,-6,3,-1,2,3,0,5,-3,2]);
  poly(g,dark,[-2,-1,0,-5,2,-1,1.6,2,0,4,-2,2]);
  poly(g,pale,[0,-5,2,-1,0,4,-1,0]);
  poly(g,white,[-2,-1,0,-5,0,-1,-1,1]);
  g.restore();
  poly(g,char,[-3,-27,2,-29,2,-24,-2,-23]);
  poly(g,pale,[-3,-27,2,-28,2,-26,-2,-25]);
  poly(g,dark,[-2,-24,2,-25,2,-24,-2,-23]);
  if(!small){
    stroke(g,-.6,-11,.2,-26,1,.85,ash,sap);
    poly(g,char,[-1.5,-5,1.5,-6,1,0,-1,0]);
    poly(g,pale,[-1,-5,1,-5,1,-4,-1,-3]);
  }
}

function held(g,a,w,v,front){
  if(!front)return;
  var shield=w.u.buffs.shd,k=sat(shield.p/(shield.mx||shield.p)),dt=v.gclk-a.end;
  var push=!v.calmN&&w.lunge?Math.sin(pi*sat(w.lunge.t)):0;
  var recoil=!v.calmN&&w.hit?Math.sin(pi*sat(w.hit.t)):0;
  var rest=v.calmN?1:ramp((dt-.11)/.32);

  place(g,6,0,.28*rest+.28*push-.21*recoil,(a.big?1.07:.95)*(1-rest)+.43*rest);
  stave(g,a.big,k,M.compact(v));g.restore();
}
function visible(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}

function furrow(g,k,w,t){
  var d=Math.hypot(k.dx,k.dy),len=16*d*sat(((w.x-k.x)*k.dx+(w.y-k.y)*k.dy)/(d*d));
  if(len<1)return;
  place(g,k.x*16+8,k.y*16+14,Math.atan2(k.dy,k.dx),1);
  g.globalAlpha*=1-ramp((t-.17)/.46);
  stroke(g,0,0,len,0,-4,4.3,char,ash);
  stroke(g,len*.22,-1,len*.74,4,4,2.5,bark,sap);
  if(len>17)stroke(g,len*.6,-1,len*.81,-6,-2,2,bark,ash);
  g.restore();
}
X.kind('ashGrain',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.end==null)return;
  var t=v.gclk-a.end,i,small=M.compact(v);
  if(!small)for(i=0;i<a.pushes.length;i++){
    var k=a.pushes[i],w=v.vu[k.id];if(visible(w))furrow(g,k,w,t);
  }
  if(t>.32)return;
  var open=v.calmN?1:out(t/.18);
  for(i=0;i<a.hits.length;i++){
    var h=a.hits[i],z=v.vu[h.id];if(z&&z.u.veil)continue;
    place(g,h.x,h.y,Math.atan2(h.y-a.y,h.x-a.x),.7+.3*open);
    g.globalAlpha*=1-ramp((t-.1)/.22);
    poly(g,char,[-9,-1,-3,-3,1,-6,0,-2,8,-4,3,0,7,3,-4,2]);
    poly(g,sap,[-8,-1,-1,-2,1,-4,0,-1,6,-3,1,0,2,1]);
    g.restore();
  }
}});

function vine(g,w,k,t,v){
  var left=k.until-v.sim.t;
  if(left<=0||k.until!==w.u._wHoldT)return;
  var rise=v.calmN?1:out(t/.2);
  place(g,w.x*16+8,w.y*16+14,0,.78+.22*rise);
  g.globalAlpha*=sat(left/.22)*(1-.24*ramp((t-.59)/.36));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,-8,1,7,-6*rise,4,3.5,char,sap);
    stroke(g,-7,1,7,-6*rise,3,2,bark,ash);
    if(!M.compact(v)){
      poly(g,leaf,[4,-2,6,-7,10,-8,8,-4]);
      poly(g,jade,[4,-2,6,-7,10,-8]);
    }
    g.restore();
  }
  g.restore();
}

function guard(g,w,t,v,big,clean){
  var rise=v.calmN?1:out(t/.22),h=rise*(big?11:8);
  place(g,w.x*16+8,w.y*16+14,0,1);g.globalAlpha*=1-ramp((t-.27)/.4);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,big?slate:bark,[0,2,6,1,10,-3,10,-h,7,-h+1,6,-3,3,-1]);
    poly(g,big?pearl:sap,[0,2,7,-1,10,-h,8,-h+1,5,-2]);
    if(!M.compact(v))stroke(g,0,2,10,-h,5,1.4,pearl,white);
    if(clean){
      var x=8+(v.calmN?1:10*ramp(t/.58));
      poly(g,leaf,[x-2,-8,x+2,-7,x+1,-2,x-1,-5]);
      stroke(g,2,-3,x+2,-11,4,3,jade,frost);
    }
    g.restore();
  }
  g.restore();
}
X.kind('ashRoots',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var w=v.vu[a.id],small=M.compact(v);
  if(a.end==null){
    if(!visible(w))return;
    var q=sat((v.gclk-a.at)/a.wind),up=v.calmN?.35:(a.big?out(q*2):1)*(1-ramp((q-.68)/.32));
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    place(g,6,-12*up,up*(a.big?.31:-.2),small?.79:a.big?1.07:.95);
    stave(g,a.big,a.big?q:1,small);g.restore();g.restore();return;
  }
  var t=v.gclk-a.end;
  for(var i=0;i<a.knots.length;i++){
    var k=a.knots[i];w=v.vu[k.id];if(visible(w))vine(g,w,k,t,v);
  }
  if(t>.67)return;
  for(i=0;i<a.wards.length;i++){
    var d=a.wards[i];w=v.vu[d.id];
    if(visible(w)&&w.u.buffs.shd===d.buff&&d.buff.p>0&&d.buff.t>0)
      guard(g,w,t,v,a.big,a.clean.indexOf(d.id)>=0);
  }
}});
M.solo.gandalf={floor:1,delay:.025,span:.56,
  scene:function(g,p){
    var a=p.staff;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x,p.y+5,p.x+s*(a.big?17:9),p.y+7,5*s,2.5,bark,a.big?pearl:sap);
  },
  draw:function(g,p,t,v){
    var a=p.staff;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.wards.length;i++){
      var d=a.wards[i],w=v.vu[d.id];
      if(!visible(w)||w.u.buffs.shd!==d.buff||d.buff.t<=0||d.buff.p<=0)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      for(var s=-1;s<=1;s+=2)stroke(g,s*3,2,s*(13+6*t),-9*t,5*s,2.2,slate,pearl);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var deep='#11274b',under='#244484',blue='#267ac4',lagoon='#1fbacd',surf='#83f5e3',quill='#fff1c5';

function feather(g,n,h,lit,small){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.25*n,-h,.62*n,-h*.54);
  g.quadraticCurveTo(.84*n,-h*.27,n,-h*.75);
  g.quadraticCurveTo(n*.78,h*.19,.63*n,h*.22);
  if(!small){g.lineTo(.67*n,-.03*h);g.lineTo(.55*n,h*.26);}
  g.quadraticCurveTo(.2*n,h*.65,0,0);g.fillStyle=lit?blue:deep;g.fill();
  stroke(g,0,0,n,-h*.75,.41*h,.56*h,lit?surf:blue,lit?quill:lagoon);
  if(!small)stroke(g,.09*n,0,n*.76,-.25*h,-.17*h,.15*h,lagoon,surf);
}
function sail(g,x,y,d,angle,len,open,small){
  place(g,x,y,angle*d,len);g.scale(d,1);
  var k=small?3:5;
  for(var i=k-1;i>=0;i--){
    var t=i/(k-1);
    place(g,2+t*1.5,-1+t*2,t*(.36+open*.92),1);
    feather(g,18-7*t,5.7-1.3*t,!i,small);g.restore();
  }
  poly(g,under,[0,1,3,-3,10,-4,6,-1,9,-1,4,2]);
  stroke(g,0,0,11,-4,-2,2,lagoon,surf);g.restore();
}
function flying(a,w,v){return w.u._wAir===a.until&&a.until>v.sim.t;}
function pinion(g,a,w,v,front,spn,pose){
  if(front)return;
  var moving=!v.calmN,attack=moving&&pose==='atk',fold=moving&&pose==='hit';
  var lift=attack?1:fold?-.3:moving?.28*Math.sin((v.gclk-a.end)*4):0;

  var small=M.compact(v);
  for(var d=-1;d<=1;d+=2){
    sail(g,d*2,-6,d,-.42-.35*lift,.65+.15*lift,.44+lift*.35,small);
    if(!small){
      place(g,d*4,-5,d*(.38+.18*lift),.91);
      g.scale(d,1);feather(g,10,3,true,true);g.restore();
    }
  }
}
function carry(g,a,w,v){
  var q=v.calmN?0:Math.sin((v.gclk-a.end)*4);
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-2,-s*(.32+.18*q),1);g.scale(s,1);
    feather(g,9,4,true,true);
    if(!M.compact(v)){g.rotate(.53);feather(g,6,3,false,true);}
    g.restore();
  }
}
function read(c,events,i){
  var v=c.V,a=c.flight,e=events[i],b={at:v.gclk,x:c.v.x*16+8,y:c.v.y*16+8,hits:[],heal:[]};
  a.sweeps.push(b);if(e.last)a.end=b.at;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];if(!w||w.gone)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&w.u.side!==c.u.side)
      b.hits.push({x:w.x*16+8,y:w.y*16+9,id:e.id});
    if(e.t==='heal'&&w.u.side===c.u.side)b.heal.push(e.id);
    if(e.t==='wiMark'&&e.k==='aloft'&&e.id===a.id){
      a.until=c.u._wAir;a.aloft=e.ids;
      for(var j=0;j<e.ids.length;j++){
        w=v.vu[e.ids[j]];if(!w||w.gone)continue;
        if(w===c.v)M.wearWhile(c,flying,pinion);
        else w.borrowed={a:a,epoch:v.wearEpoch,keep:flying,draw:carry};
      }
    }
  }
  if(b.hits.length)c.sfx('wind');
  if(a.aloft)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('marco',big),{guest:'marco',tier:big?5:4,own:1,
    motion:big?'세 번 날갯짓한 뒤 동료의 발에 날개 달기':'낮게 날개를 펼쳐 푸른 불로 상처 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.31:.23).castPose(surf);
      var a=M.bindCast(c,'flight',read,{big:big,sweeps:[]});
      c.fx('bluePinion',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.64});
    },cancel:M.cancelCast
  });
});
X.kind('bluePinion',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var small=M.compact(v),n=a.sweeps.length,b=a.sweeps[n-1],x=w.x*16+8,y=w.y*16+8;
  var t=b?(v.gclk-b.at)/.54:0;if(t>=1)return;
  var u=v.calmN?.72:out(t*1.36),dir=n===2?-1:1;
  g.save();g.globalAlpha*=1-ramp((t-.52)/.48);
  for(var d=-1;d<=1;d+=2){
    var angle=b?-.65+dir*(u-.6)*(a.big?1.45:.78):-.85;
    sail(g,x+d*2,y,d,angle,b?(a.big?1.5:1.13)*(.8+.2*u):.6,.25+.7*u,small);
  }
  if(b){
    for(var i=0;i<b.hits.length;i++){
      var hit=b.hits[i];if(v.vu[hit.id]&&v.vu[hit.id].u.veil)continue;
      place(g,hit.x-5,hit.y+5-dir*u*5,-.6*dir,.79);feather(g,16,6,true,small);g.restore();
    }
    for(var j=0;j<b.heal.length;j++){
      var o=v.vu[b.heal[j]];if(!o||o.gone||o.u.veil)continue;
      var xx=o.x*16+8,yy=o.y*16+13;
      stroke(g,xx-10,yy,xx+10,yy-6*u,10,3,lagoon,quill);
    }
  }
  g.restore();
}});
M.solo.marco={floor:1,delay:.045,span:.73,
  scene:function(g,p){var a=p.flight;if(!a||a.cut||p.landed)return;
    stroke(g,p.x-8,p.y,p.x+8,p.y,8,2,under,surf);
  },
  draw:function(g,p,t,v){
    var a=p.flight;if(!a||a.cut||!a.aloft)return;
    for(var i=0;i<a.aloft.length;i++){
      var w=v.vu[a.aloft[i]];if(!w||w.gone||w.u.veil||!flying(a,w,v))continue;
      var dx=i%2?1:-1;
      place(g,w.x*16+8+dx*(4+7*t),w.y*16+15-19*out(t),dx*(.4-1.7*t),1-.58*t);
      g.scale(dx,1);feather(g,11,4,true,false);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,out=P.out,ramp=P.ramp,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#211a28',clay='#7e392e',red='#be4b28',sun='#ff9650',sand='#ffcf74',ivory='#fff8cb';
function read(c,events,i){
  var a=c.dune,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  if(!w||w.gone||w.u.veil)return;
  var hit=false,crack=false;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)hit=true;
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p)crack=true;
  }
  if(crack)M.clasp(c,w,'buffs','def',seam);
  if(!hit)return;
  var b={at:v.gclk,x:w.x*16+8,y:w.y*16+8};
  a.cuts.push(b);
  if(e.last){
    a.end=b;
    c.boom('slash').sfx('crit').shake(a.big?.42:.32).stop(a.big?.08:.052);
    if(!c.calm)c.light(w.x,w.y,36,sand,.65,.23);
  }else if(a.cuts.length%2)c.sfx('sword');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('drogo',big),{guest:'drogo',tier:big?5:4,own:1,
    motion:big?'다섯 번 엇베고 고삐를 당겨 크게 올려베기':'뛰어들며 한 칼에 갑옷 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.51:.22).castPose(sun).sfx('charge');
      var a=M.bindCast(c,'dune',read,{big:big,s:c.dx<0?-1:1,x:c.ux*16+8,y:c.uy*16+9,
        tx:c.cx*16+8,ty:c.cy*16+8,span:c.e.dur,cuts:[]});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('duneStep',{a:a,dur:a.span+.69});
        c.fx('duneSteel',{a:a,dur:a.span+.79});
      }
    },cancel:M.cancelCast
  });
});

function leg(g,x,y,upper,lower,far){
  var kx=x+cos(upper)*8,ky=y+sin(upper)*8,px=kx+cos(lower)*7,py=ky+sin(lower)*7;
  var c=far?clay:ink;
  poly(g,c,[x-2.8,y,x+2.4,y-1,kx+1.5,ky,kx-.9,ky+1]);
  poly(g,c,[kx-.9,ky,kx+1.5,ky-.7,px+1,py,px+2.7,py+1.6,px-.8,py+1.3,px-.9,py]);
  g.fillStyle=far?red:sun;g.fillRect(px-.6,py-.4,1.9,.75);
}
function stallion(g,r,t,leap){
  g.save();g.translate(-9,4);g.rotate(-.66*r);g.translate(9,-4);
  var h=sin(t),b=sin(t+.9);
  leg(g,-9,2,1.65-.53*h+.8*leap,1.6+.65*b+.4*leap,true);
  leg(g,7,2,1.44-.64*h-r*1.23-leap*.56,1.58+.56*b+r*.73-leap,true);

  P.stroke(g,-10,-2,-31,5-3*h,10,5,ink,clay);
  P.stroke(g,-10,-3,-29,3-4*h,5,5,ink,ink);
  poly(g,ink,[-14,0,-13,-5,-9,-7,1,-5,6,-6,10,-14,14,-17,18,-20,17,-16,21,-14,25,-9,23,-6,19,-7,16,-10,14,-7,13,0,10,5,3,6,-6,4,-11,6]);
  poly(g,clay,[-13,-3,-9,-6,-2,-4,7,-4,13,-14,10,-5,4,0,-3,-2,-10,-1]);
  poly(g,ink,[15,-16,8,-14,2,-15,7,-12,0,-10,5,-9,-2,-6,8,-7]);
  poly(g,sun,[-14,-3,-11,-7,-8,-7,0,-5,-9,-6,-12,-5]);
  poly(g,sand,[15,-16,18,-16,24,-11,18,-14]);
  g.fillStyle=ivory;g.fillRect(19,-12.7,1.7,.85);
  P.stroke(g,22,-8,3,-5,5,1.35,red,sun);
  leg(g,-9,1,1.25+.49*h+.32*leap,2.1-.51*b+.54*leap,false);
  leg(g,9,1,1.42+.51*h-r*1.48-leap*1.17,1.52-.42*b+r*.45-leap*.87,false);
  poly(g,clay,[-10,-2,-5,-4,-3,1,-8,4,-6,0]);
  g.restore();
}
function sunset(g,z){
  oval(g,0,0,z,z,red);oval(g,0,-1,z-1,z-1,sun);
  oval(g,0,-4,z*.79,z*.79,sand);
  poly(g,ivory,[-z*.84,-6,-z*.26,-7,z*.66,-6,-z*.5,-5]);
  for(var i=0;i<3;i++){
    var y=6+i*5,x=Math.sqrt(z*z-y*y);
    poly(g,clay,[-x,y,x,y-.4,x*.38,y+1,-x*.85,y+1+i]);
  }
}
X.kind('duneStep',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,s=a.s,b=a.big,small=M.compact(v),still=v.calmN;
  var rise=b?ramp(t/.24):1,q=still?0:ramp(b?(t-.49)/.4:t/.46);

  var x=a.x+(a.tx-a.x)*(.39+.19*q)-s*6,y=a.y+(a.ty-a.y)*q-7;
  var fade=1-ramp((t-a.span)/(b?.44:.6));
  if(fade<=0)return;
  g.save();g.translate(x,y);g.scale(s,1);
  g.globalAlpha=fade*(small?.45:.83);
  if(!small){
    P.place(g,-2,-11,0,.83+.17*rise);sunset(g,b?34:29);g.restore();
    var k=sin(q*pi);
    g.translate(-1,-7*k-6);g.scale(1.23,1.23);
    stallion(g,rise*(1-q),t*15,k);
  }else{

    oval(g,-2,0,16,5,clay);P.stroke(g,-28,2,7,0,-4,3,sun,sand);
  }
  g.restore();
}});

function moon(g,r,w,start,end,c,h){
  var n=Math.ceil((end-start)*11);
  if(n<1)return;
  for(var j=0;j<3;j++){
    var outer=r-j*.54;
    g.beginPath();g.arc(0,0,outer,start,end);
    for(var i=n;i>=0;i--){
      var t=i/n,angle=start+(end-start)*t;
      var d=outer-w*(j===0?1:j===1?.82:.34)*sin(pi*t)*(.62+t*.52);
      g.lineTo(d*cos(angle),d*sin(angle));
    }
    g.closePath();g.fillStyle=j===0?ink:j===1?c:h;g.fill();
  }
}
function blade(g,a,b,t,small,still){
  var k=still?.75:out((t+.036)/.23),leave=still?0:ramp((t-.22)/.42),r=a.big?66:55;
  g.save();g.translate(b.x,b.y);g.scale(a.s,1);
  g.rotate(a.big?-.54:.58);g.translate(-r+4,0);
  g.globalAlpha=(1-ramp((t-.26)/.4))*(small?.74:1);
  var from=-1.46+1.24*leave,to=1.29*k;
  moon(g,r,a.big?12:9,from,to,a.big?sun:sand,ivory);
  if(!small){
    moon(g,r-9,4,from+.18,to-.32,red,sun);
    moon(g,r+3,1.7,from+.6,to+.08,ivory,ivory);
    for(var i=0;i<4;i++){
      var angle=to-.12-i*.15,reach=r+6+i*2;
      P.stroke(g,reach*cos(angle),reach*sin(angle),(reach+1)*cos(angle-.1),(reach+1)*sin(angle-.1),.6,1.5,sun,ivory);
    }
    var d=cos(to)*r,h=sin(to)*r;
    P.stroke(g,d,h,d-14,h+11,-2,2,sun,ivory);
    P.stroke(g,r-27,1,r+22,0,1,2.2*(1-leave),sun,ivory);
  }
  g.restore();
}
function chip(g,x,y,turn,scale){
  P.place(g,x,y,turn,scale);
  poly(g,ink,[-4,-3,3,-2,5,1,-1,4,-4,2]);
  poly(g,clay,[-3,-2,2,-1,3,1,-1,3,-3,2]);
  poly(g,sun,[-4,-3,2,-2,3,-1,-2,0]);
  g.fillStyle=sand;g.fillRect(-2,.5,1.3,1.3);
  g.restore();
}
X.kind('duneSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN;
  for(var i=a.cuts.length-1;i>=0;i--){
    var b=a.cuts[i],t=v.gclk-b.at;
    if(b===a.end){
      if(t<.66)blade(g,a,b,t,small,still);
      if(!small&&t<.53){
        for(var j=0;j<4;j++){
          var u=t/.53;
          chip(g,b.x+a.s*(9+j*7)*out(u),b.y-4-(10+4*j)*sin(u*pi)+13*u,u*(3+j),1-u);
        }
      }
    }else{
      if(t>.18||small&&i!==a.cuts.length-1)break;
      var q=still?.4:out(t/.18);
      g.save();g.translate(b.x,b.y);g.scale(a.s,i%2?-1:1);
      g.globalAlpha=still?.69:1-t/.18;
      g.rotate((i-2)*.35);g.translate(-17,0);
      moon(g,19+i,4,-1.36,.26+q,red,ivory);g.restore();
    }
  }
}});

function seam(g,a,w,v){
  var k=w.hit&&!v.calmN?sin(pi*Math.max(0,w.hit.t)):0;
  chip(g,-5-k*1.7,-5-k,.21+k*.42,.69);
  chip(g,-3.8,-2.2+k,-.08-k*.26,.52);
}
M.solo.drogo={floor:1,delay:.09,span:.7,
  scene:function(g,p){
    var a=p.dune;if(a&&!a.cut&&!a.end)P.stroke(g,a.x,a.y+7,a.tx,a.ty+6,-3,1.5,clay,sand);
  },
  draw:function(g,p,t){
    var a=p.dune,b=a&&a.end;if(!b||a.cut)return;
    var x=b.x,y=b.y+7;
    for(var j=0;j<4;j++){
      var u=ramp(t+j*.04);
      P.stroke(g,x+a.s*(4+u*30),y+j*1.6,x-a.s*(20+56*u),y+6-j*3,-j*4,5*(1-u),clay,j%2?red:sun);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#10223c',steel='#447497',pale='#b3edff',snow='#ffffec',bronze='#ad492e',gold='#ffb236',sun='#fff588';
var pine='#124754',leaf='#13a674',lime='#a5ff63',sea='#0cd9d3',rose='#ff4555';
function read(c,events,i){
  var a=c.signal,v=c.V,e=events[i],b={at:v.gclk,blade:e.i===1,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;

    if(h.t==='wiSummonAt'&&h.id===a.id){
      a.call=b.at;a.x=h.x*16+8;a.y=h.y*16+8;
      for(var j=0;j<h.ids.length;j++){
        var u=v.sim.byId[h.ids[j]];
        if(u&&u.owner===a.id&&u.role==='summon'&&u.type==='m_sword'&&u.side===c.u.side)a.crew.push(u.id);
      }
      continue;
    }
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id});
    if(e.last&&h.t==='status'&&h.s==='mark'&&w.u.st.mark&&w.u.st.mark.p===a.power&&(!c.ally||w.u.st.mark.by===a.id)){
      a.marks.push({id:h.id,sign:w.u.st.mark});
      M.clasp(c,w,'st','mark',tag);
    }
  }
  if(a.call===b.at&&e.i===0&&e.t==='beat')c.boom('boom').shake(.09);
  if(!b.hits.length)return;
  if(e.last)c.boom('slash').stop(a.big?.06:.043).shake(a.big?.21:.13);
  else if(b.blade)c.sfx('soroCut');
  else if(e.t==='ultPulse')c.sfx('arrow');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('odysseus',big),{guest:'odysseus',tier:big?5:4,own:1,
    motion:big?'신호탄 세 발과 네 자루 칼':'초록 신호탄에 맞춰 세 칼 뽑기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.64:.77).castPose(big?sea:lime).sfx('arrow');
      var q=(c.V.sim.sq||[]).find(function(z){return z.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'signal',read,{big:big,power:mark.p,ox:c.ux*16+8,oy:c.uy*16+4,x:x*16+8,y:y*16+8,
        s:x===c.ux?(c.u.face<0?-1:1):x<c.ux?-1:1,plan:M.beatTimes(c.S),taps:[],crew:[],marks:[]});
      if(c.on||c.vis(x,y)){
        c.fx('signalBed',{a:a,dur:c.e.dur+.77});
        c.fx('signalFire',{a:a,dur:c.e.dur+.81});
      }
    },cancel:M.cancelCast
  });
});
function flare(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-12,0,-3,-1,-5,-5,-1,-2,0,-9,1,-2,5,-5,3,-1,12,0,3,1,5,5,1,2,0,9,-1,2,-5,5,-3,1]);
  poly(g,snow,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);
  g.restore();
}

function smoke(g,x,y,z,col,hi){
  place(g,Math.round(x),Math.round(y),0,z);
  poly(g,pine,[-6,-2,-4,-2,-4,-4,-2,-4,-2,-6,3,-6,3,-4,5,-4,5,-1,7,-1,7,3,4,3,4,5,-3,5,-3,3,-6,3]);
  poly(g,col,[-6,-2,-4,-2,-4,-4,-2,-4,-2,-6,3,-6,3,-4,5,-4,5,-1,7,-1,7,2,3,2,3,3,0,3,0,1,-6,1]);
  poly(g,hi,[-4,-2,-4,-4,-2,-4,-2,-6,3,-6,3,-4,0,-4,0,-3,-2,-3,-2,-2]);
  g.restore();
}

function flight(g,a,j,t,small,still){
  var start=a.big?j*.074:0,span=a.plan[j]-start,hit=a.taps[j];
  var d=hit?t+a.at-hit.at:0;
  if(t<start||d>.47||still&&hit)return;
  var u=still?.63:hit?1:Math.min(.974,(t-start)/span);
  var dx=a.x-a.ox,dy=a.y-a.oy,h=a.big?23+9*j:40,n=small?8:17,prev;
  var hue=a.big?(j===1?gold:sea):lime,shade=a.big?(j===1?bronze:steel):leaf;
  for(var i=0;i<=n;i++){
    var q=u*i/n,age=still?.07:t-start-q*span,k=1-ramp(age/.56);
    var x=a.ox+dx*q,y=a.oy+dy*q-4*h*q*(1-q);
    if(k>0){
      g.save();g.globalAlpha*=k*(.58+.42*q);
      if(i%2===0)smoke(g,x+a.s*age*8,y-age*12,.34+.77*(1-k),shade,hue);
      if(prev)stroke(g,prev[0],prev[1],x,y,0,k*(small?4.5:7),shade,hue);
      g.restore();
    }
    prev=[x,y];
  }
  if(hit)return;
  place(g,x,y,Math.atan2(dy+4*h*(2*u-1),dx),small?.68:.9);
  poly(g,hue,[-22,0,-10,-3,-4,-2,-4,2,-10,3]);
  poly(g,snow,[-16,0,-5,-1,-5,1]);
  poly(g,ink,[-10,-4,-5,-4,-5,-3,1,-3,3,0,1,3,-5,3,-5,4,-10,4]);
  g.fillStyle=gold;g.fillRect(-9,-3,3,6);g.fillStyle=bronze;g.fillRect(-9,1,3,2);
  g.fillStyle=sun;g.fillRect(-9,-3,3,1);g.fillStyle=hue;g.fillRect(-5,-2,5,4);
  g.fillStyle=snow;g.fillRect(-4,-2,4,1);flare(g,2,0,.78,hue);g.restore();
}

function sword(g,big,k,small){
  var hue=big?sea:lime;
  poly(g,ink,[-9,-2,1,-2,4,-4,21,-3,30,0,21,3,4,4,1,2,-9,2]);
  poly(g,steel,[2,-1,5,-3,21,-2,28,0,21,2,5,3,2,1]);
  poly(g,snow,[3,0,5,-3,21,-2,28,0,20,-.5]);
  poly(g,pale,[3,1,18,1,27,0,20,2,5,3]);
  poly(g,ink,[-3,-2,4,-8,4,-4,2,0,4,4,4,8,-3,2]);
  poly(g,gold,[-2,-1,3,-6,1,0,3,6,-2,1]);
  poly(g,hue,[-9,-1,-12,-4-k,-19,-6-k,-15,-2-k,-17,0,-12,-1,-9,1]);
  g.fillStyle=gold;g.fillRect(-9,-2,2,4);
  if(!small){g.fillStyle=sun;g.fillRect(-6,-1,1,2);g.fillRect(-4,-1,1,2);flare(g,18+k,-2,.52,snow);}
}
function soldier(a,v,i){
  var w=v.vu[a.crew[i]];
  return w&&!w.gone&&!w.u.veil&&!w.u.dead&&w.u.life>0&&w.u.owner===a.id?w:null;
}
function blades(g,a,v,small){
  if(a.call==null)return;
  var age=v.gclk-a.call,last=a.end!=null,d=last?v.gclk-a.end:0;
  if(d>.47)return;
  var k=v.calmN?.28:last?1:ramp(1-(a.at+a.plan[a.plan.length-1]-v.gclk)/.17);
  var back=v.calmN?0:out(d/.44);
  for(var i=0;i<a.crew.length;i++){
    var w=soldier(a,v,i);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+8,r=Math.atan2(a.y-y,a.x-x);
    var z=small?.53:a.big?.93:.79,side=i%2?1:-1;
    var u=v.calmN?1:out((age-.018*i)/.14);
    var reach=(Math.hypot(a.y-y,a.x-x)+11+5*u)*(1-k)+k*24*z;
    var angle=side*(1-k)*(.85-.32*u)+side*.64*back;
    place(g,a.x,a.y,r,1);g.globalAlpha*=(1-ramp(d/.47))*(.25+.75*u);
    g.translate(-reach,0);g.rotate(angle);
    if(!v.calmN)stroke(g,4,0,28,-side*(12+20*k),side*16,8,a.big?sea:leaf,snow);
    g.scale(z,z);sword(g,a.big,u*3,small);g.restore();
  }
}

function spray(g,a,v,small){
  if(a.call==null)return;
  var d=v.gclk-a.call,k=v.calmN?.48:sat(d/.83),n=small?3:a.big?7:5;
  if(d>.83)return;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((d-.42)/.41);
  for(var i=0;i<n;i++){
    var j=i-(n-1)*.5,dx=(a.big?18:20)*j*k,dy=(-41+j*j*2.6)*4*k*(1-k);
    var hue=a.big?(i%2?gold:sea):lime;
    for(var l=small?1:4;l>=0;l--){
      var f=k*(1-l*.115),x=dx*(1-l*.115),y=(-41+j*j*2.6)*4*f*(1-f);
      g.save();g.globalAlpha*=.82-l*.155;
      smoke(g,x,y,.38+l*.11,a.big?(i%2?bronze:steel):leaf,hue);g.restore();
    }
    flare(g,dx,dy,.58+.25*cos(i),hue);
  }
  g.restore();
}

function furrow(g,a,d){
  if(d>.59||!a.taps[a.taps.length-1].hits.length)return;
  var q=out(d/.49),lift=sin(pi*sat(d/.54)),size=a.big?1:.78;
  place(g,a.x,a.y+5,0,size);g.globalAlpha*=1-ramp((d-.18)/.41);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    var len=20+q*58,tint=a.big?sea:lime;
    stroke(g,0,1,len,-8*q,14,15*(1-q)+4,pine,tint);
    stroke(g,1,0,len*.74,5,21*q,6-4*q,steel,snow);
    for(var i=0;i<4;i++){
      var x=(11+12*q)+i*(4+9*q),y=2-i*2-lift*(5+i*5);
      smoke(g,x,y,(1.3-.18*i)*(.46+lift),a.big?steel:leaf,i%2?tint:snow);
      stroke(g,x*.69,y*.56,x+4,y-(i+2)*lift,4,2.6,sun,snow);
    }
    g.restore();
  }
  g.restore();
}
X.kind('signalBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var end=a.end==null?0:v.gclk-a.end;
  if(a.end!=null&&!M.compact(v))furrow(g,a,end);
  var h=v.calmN?1:a.taps.length?1:out((v.gclk-a.at)/a.plan[0]);
  var hue=a.big?sea:lime;
  place(g,a.x,a.y+4,0,1);
  g.globalAlpha*=(1-ramp(end/.68))*.78;
  for(var j=0;j<4;j++){
    place(g,0,0,j*pi/2,1);
    var b=26-6*h+7*out(end/.31);
    poly(g,pine,[b-5,0,b+2,-6,b+2,-2,b+5,0,b+2,2,b+2,6]);
    poly(g,hue,[b-3,0,b+1,-4,b,-1,b+3,0,b,1,b+1,4]);
    g.restore();
  }
  g.restore();
  for(j=0;j<a.crew.length;j++){
    var w=soldier(a,v,j);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    g.globalAlpha*=1-ramp(end/.54);
    P.oval(g,0,0,10,4,pine);P.oval(g,0,0,8,3,hue);P.oval(g,0,0,5,2,ink);
    g.restore();
  }
}});
X.kind('signalFire',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i;
  for(i=0;i<(a.big?3:1);i++)flight(g,a,i,still?a.plan[0]*.63:t,small,still);
  spray(g,a,v,small);blades(g,a,v,small);
  for(i=Math.max(0,a.taps.length-(small?1:2));i<a.taps.length;i++){
    var b=a.taps[i],d=v.gclk-b.at;
    if(d>.32)continue;
    var k=still?.31:out(d/.32);
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],r=(i%2?1:-1)*.72;
      place(g,h.x,h.y,r,1);g.globalAlpha*=1-ramp(d/.32);
      if(b.blade){
        var z=13+15*k+(a.end!=null&&!small?(a.big?29:15)*k:0);
        stroke(g,-z,0,z,0,-6*(1-k),7*(1-k)+2,ink,snow);
        stroke(g,-z,0,z,0,-5*(1-k),5*(1-k)+1.5,a.big?gold:lime,snow);
        if(a.end!=null&&!small){
          stroke(g,0,-z,0,z,4*(1-k),7*(1-k)+3,rose,sun);
          stroke(g,2,-z*.9,1,z*.8,1,1.8,sun,snow);
        }
      }
      flare(g,0,0,(1.55-k)*(small?.65:1),b.blade?gold:lime);
      g.restore();
    }
  }
}});

function tag(g,a,w,v){
  var t=v.calmN?0:sin((v.gclk-a.end)*6);
  place(g,5,-2,.14*t,.66);
  poly(g,ink,[-3,-4,6,-5,4,-1,6,2,-3,1]);
  poly(g,rose,[-2,-3,5,-4,3,-1,5,1,-2,0]);
  poly(g,a.big?sun:lime,[-2,-3,1,-3,-1,0,-2,0]);g.restore();
}
M.solo.odysseus={floor:0,delay:.09,span:.76,
  scene:function(g,p){
    var a=p.signal;if(!a||a.cut||a.call!=null)return;
    flare(g,a.ox,a.oy,.68,a.big?sea:lime);
  },
  draw:function(g,p,t,v){
    var a=p.signal;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==h.sign||h.sign.t<=0||h.sign.p!==a.power||!w.seam||w.seam.a!==a||!M.worn(v,w,'seam'))continue;
      var k=out(t),x=w.x*16+8,y=w.y*16+14;
      for(var s=-1;s<=1;s+=2){
        place(g,x+s*(24-17*k),y,0,1);g.scale(s,1);
        poly(g,ink,[0,0,9,-7,8,-2,15,0,8,2,9,7]);
        poly(g,rose,[1,0,8,-5,6,-1,13,0,6,1,8,5]);
        poly(g,sun,[2,0,6,-2,5,0,6,2]);g.restore();
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#11213f',blue='#2360a0',sky='#72d7ff',jade='#167580',mint='#73f9da',ice='#f1ffff',gold='#ffcf72';
function active(a,w,k){
  var b=a[k];
  return b&&w.u.buffs[k]===b&&b.t>0&&b.p>0;
}
function guarded(a,w){return active(a,w,'def')||active(a,w,'ctr');}
function read(c,ev,i){
  var a=c.palm,e=ev[i],v=c.V,ids=e.ids||[],h;
  if(c.v){a.x=c.v.x*16+8;a.y=c.v.y*16+8;}
  if(e.last)a.end=v.gclk;
  if(e.i)a.pulses++;
  while(++i<ev.length){
    var k=ev[i];if(M.beatBoundary(k.t))break;
    if(!e.i&&k.t==='buff'&&k.id===a.id&&k.p>0&&(k.s==='def'||k.s==='ctr')){
      a[k.s]=c.u.buffs[k.s];
    }
    if(!e.i||k.t!=='hit'||k.by!==a.id||k.type==='reflect'||!(k.v>0)||ids.indexOf(k.id)<0)continue;
    var w=v.vu[k.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;

    h=a.hit={id:k.id,at:v.gclk,x:w.x*16+8,y:w.y*16+8,stage:e.i,last:e.last};
    a.count++;
  }
  if(!e.i){
    if(a.def||a.ctr){
      a.start=v.sim.t;M.wearWhile(c,guarded,cuff,null,a.def||a.ctr);
    }
    return;
  }
  if(!h)return;
  if(e.last)c.boom('shieldSlam').shake(a.big?.28:.18).stop(a.big?.067:.05);
  else if(!a.big||a.sound==null||v.gclk-a.sound>=.115){
    c.sfx(!a.big||a.count%2?'punch':'swoosh');a.sound=v.gclk;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('neji',big),{guest:'neji',tier:big?5:4,own:1,
    motion:big?'바람을 풀어 128번 치고 다시 감기':'바람을 감고 손바닥으로 세 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?mint:sky).dim(big?.54:.63).sfx('whirl');
      var a=M.bindCast(c,'palm',read,{big:big,s:c.u.face<0?-1:1,x:c.ux*16+8,y:c.uy*16+8,pulses:0,count:0});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('palmCourt',{a:a,dur:c.e.dur+.69});
        c.fx('palmGust',{a:a,dur:c.e.dur+.6});
      }
    },cancel:M.cancelCast
  });
});

X.kind('palmCourt',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,big=a.big,t=v.gclk-a.at;
  var fog=a.end==null?0:ramp((v.gclk-a.end)/.62);
  var z=(big?1.12:.98)*(small?.83:1)*(still?1:(.34+.66*out(t/.21))*(1-.69*fog));
  place(g,a.x,a.y+6,0,z);
  g.scale(a.s,.47);g.globalAlpha*=1-fog;
  g.save();g.globalAlpha*=.65;oval(g,0,0,36,36,ink);g.restore();
  var c=big?mint:sky;
  for(var j=0;j<8;j++){
    place(g,0,0,j*pi/4,1);
    var open=still?1:out((t-.012*j)/.19);
    g.translate((open-1)*9,0);
    poly(g,ink,[14,-5,35,-14,40,0,35,14,14,5]);
    poly(g,big?jade:blue,[16,-5,34,-12,38,0,34,12,16,5]);
    poly(g,c,[32,-12,35,-13,39,0,35,13,32,12,36,0]);
    poly(g,ice,[35,-12,39,0,35,-6]);
    if(!small)poly(g,c,[9,-3,16,-6,19,0,16,6]);

    g.fillStyle=!still&&big&&a.count&&j===Math.floor((a.count-1)/16)?gold:ice;
    for(var k=0;k<3;k++){
      var x=22+k*4;
      if((j>>k)&1)g.fillRect(x,-5,2,10);
      else {g.fillRect(x,-5,2,3.6);g.fillRect(x,1.4,2,3.6);}
    }
    g.restore();
  }
  g.restore();
}});

function vane(g,big,small){
  var c=big?mint:sky;
  g.beginPath();g.moveTo(-9,9);
  g.bezierCurveTo(-35,-3,-27,-33,8,-30);
  g.lineTo(5,-28);g.lineTo(15,-28);g.lineTo(10,-24);
  g.bezierCurveTo(-11,-21,-16,-3,-9,9);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-11,6);
  g.bezierCurveTo(-33,-6,-23,-31,6,-29);
  g.lineTo(2,-27);g.lineTo(12,-27);g.lineTo(9,-25);
  g.bezierCurveTo(-12,-21,-17,-3,-11,6);g.fillStyle=big?jade:blue;g.fill();
  g.beginPath();g.moveTo(-14,1);
  g.bezierCurveTo(-27,-16,-12,-28,2,-28);
  g.lineTo(-3,-25);g.lineTo(7,-26);
  g.bezierCurveTo(-10,-22,-18,-9,-14,1);g.fillStyle=c;g.fill();
  stroke(g,-18,-4,-1,-27,-14,2.2,ice,ice);
  if(!small){
    stroke(g,-24,-13,-3,-32,-9,1.4,c,ice);
    stroke(g,-25,5,-18,-27,-14,1.7,big?jade:blue,c);
    stroke(g,-27,-7,-24,-23,-4,1,ice,ice);
    poly(g,c,[-31,-7,-32,-11,-30,-13,-29,-9]);
    oval(g,-25,-23,1.2,.96,ice);
    poly(g,ice,[-23,-20,-19,-25,-15,-26,-18,-24]);
    poly(g,big?gold:ice,[9,-31,16,-30,12,-28,8,-29]);
  }
}

function imprint(g,x,y,r,z,big,s,fin){
  place(g,x,y,r,z);g.scale(1,s);
  var c=fin?gold:big?mint:sky;
  poly(g,ink,[-7,2,-5,-5,1,-6,5,-4,5,4,2,6,-4,6,-7,4]);
  poly(g,big?jade:blue,[-6,2,-4,-4,2,-5,4,-3,4,4,1,5,-4,4]);
  poly(g,c,[-6,3,-4,-4,1,-5,4,-3,4,3,0,4,2,1,1,-2,-2,-2]);
  poly(g,ice,[-5,2,-3,-4,2,-4,3,-3,-2,-2]);
  for(var i=0;i<4;i++){
    var d=i===1?11:i===2?10:i===0?9:8,y0=-4.7+i*2.5;
    poly(g,ink,[2,y0,d-1,y0-1,d+1,y0,d,y0+1.6,2,y0+2]);
    poly(g,c,[2,y0,d,y0-.4,d,y0+.9,3,y0+1.5]);
    g.fillStyle=ice;g.fillRect(d-2,y0-.3,2,1.35);
  }
  poly(g,ink,[-6,-2,-6,-6,0,-10,3,-9,1,-6,-2,-5,-3,-2]);
  poly(g,ice,[-5,-3,-5,-6,0,-9,2,-8,-3,-5]);
  g.restore();
}

function crack(g,q,fin,big,small){
  var z=1+.38*q;
  for(var s=-1;s<=1;s+=2){
    place(g,2+5*q,0,0,z);g.scale(1,s*(fin?1.2:.85));
    poly(g,ink,[0,1,3,-7,-3,-14,7,-8,6,-3,10,-5,5,1]);
    poly(g,big?mint:sky,[1,.5,4,-7,-1,-12,6,-8,5,-1,8,-3,5,.5]);
    poly(g,ice,[2,0,5,-7,2,-10,6,-7,4,0]);
    if(!small){
      poly(g,fin?gold:ice,[7,-4,16+4*q,-9,11,-5]);
      poly(g,ice,[4,-12,4,-16,6,-15,6,-13]);
      if(fin){
        stroke(g,-6,-5,10+6*q,-13-8*q,-2,2.4,sky,ice);
        poly(g,gold,[9,-14,11,-18,13,-17,11,-14]);
        oval(g,14+5*q,-9-6*q,1,1,ice);
      }
    }
    g.restore();
  }
}
X.kind('palmGust',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,big=a.big,h=a.hit,t=v.gclk-a.at;
  var age=a.end==null?0:v.gclk-a.end,fade=ramp(age/.45);
  var open=still?.82:.44+.56*out(t/.22);
  var fold=still?0:big?ramp(a.count/110):ramp((t-.37)/.29);
  var turn=still?0:big?t*3.2+a.count*.043:t*10;
  place(g,a.x,a.y-4,0,(small?.71:1)*open*(1-.45*fold));
  g.scale(a.s,.9);g.globalAlpha*=(1-fade)*(1-.52*fold);
  var n=small?2:big?4:3;
  for(var i=0;i<n;i++){
    place(g,0,0,turn+i*2*pi/n,1);vane(g,big,small);g.restore();
  }
  g.restore();
  if(!h)return;
  var d=v.gclk-h.at,fin=h.last,span=fin?.48:big?.12:.19;
  if(d>=span)return;
  var q=still?.24:ramp(d/span),dx=h.x-a.x,dy=h.y-a.y,len=Math.hypot(dx,dy);
  var s=still?1:h.stage===2?1:-1;
  place(g,a.x,a.y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-q;
  var push=fin||still?0:s*(big?4*sin(a.count*.084):4);
  if(!still){
    var bow=fin?0:big?s*(12+9*cos(a.count*.12)):s*17;
    if(big&&!small){
      for(i=-1;i<=1;i+=2){
        var bend=i*(20+6*sin(a.count*.097));
        stroke(g,1,i*8,len-4,push,bend,5,jade,mint);
        stroke(g,4,i*9,len-6,push,bend*.85,1.4,ice,mint);
      }
    }
    stroke(g,5,s*4,len,push,bow,fin?10:6,ink,big?mint:sky);
    stroke(g,6,s*3,len,push,bow,fin?6:3,big?mint:sky,ice);
  }
  g.translate(len,push);
  place(g,0,0,0,(small?.66:1)*(fin?1.23:.85));
  crack(g,q,fin,big,small);
  imprint(g,-5-4*q,0,fin?0:s*.24,fin?1.12:1,big,s,fin);g.restore();
  g.restore();
}});

function cuff(g,a,w,v,front){
  var t=v.calmN?0:(v.sim.t-a.start)*4,u=w.u;
  var def=active(a,w,'def'),ctr=active(a,w,'ctr');
  if(!front){
    if(def)for(var s=-1;s<=1;s+=2){
      place(g,s*2,-7,0,.35);g.scale(s,.93);vane(g,a.big,true);g.restore();
    }
    return;
  }
  if(def)stroke(g,-8,-3,8,-3,5+sin(t),2.7,blue,a.big?mint:sky);
  if(!ctr)return;
  var r=u.ctrT==null?-1:(v.sim.t-u.ctrT)/.22;
  var parry=!v.calmN&&u.ctrT>=a.start&&r>=0&&r<1&&w.lunge;
  var angle=parry?Math.atan2(w.lunge.dy,w.lunge.dx*(u.face<0?-1:1)):0;
  place(g,0,-6,angle,1);
  if(parry){
    var k=sin(pi*r);
    stroke(g,4,0,10+9*k,0,-3,4,jade,ice);
    imprint(g,8+6*k,0,0,.41+.2*k,a.big,1);
  }
  place(g,8+sin(t)*.7,0,0,.84);
  poly(g,ink,[-2,-5,3,-1,3,1,-2,5,-1,0]);
  poly(g,gold,[-1,-4,2,-1,2,1,-1,4,0,0]);
  poly(g,ice,[0,-2,4,0,0,2]);g.restore();g.restore();
}
M.solo.neji={floor:0,delay:.11,span:.75,
  scene:function(g,p){
    var a=p.palm;if(!a||a.cut||a.count)return;
    stroke(g,p.x-17,p.y+3,p.x+17,p.y+3,11,2,sky,ice);
  },
  draw:function(g,p,t,v){
    var a=p.palm,w=a&&v.vu[a.id];
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end==null||!guarded(a,w))return;
    var k=ramp(t),x=w.x*16+8,y=w.y*16+8;
    for(var s=-1;s<=1;s+=2){
      place(g,x+s*(17-15*k),y-2,0,.67-.32*k);g.scale(s,1);
      g.rotate((1-k)*pi);vane(g,true,M.compact(v));g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#241626',shadow='#59283a',brick='#a53d27',rust='#dc5628',clay='#ff9137',gold='#ffca64',sun='#fff3b6';
var slate='#404263',steel='#73869a',sky='#95edf1';

function read(c,ev,i){
  var a=c.basalt,v=c.V,e=ev[i],b={x:a.big?e.from[0]*16+8:a.x,y:a.big?e.from[1]*16+14:a.y,at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(e.last&&a.big&&h.t==='buff'&&h.s==='def'&&h.p>0)M.wear(c,'def',armor);
      if(e.last&&h.t==='taunt')a.targets=h.ids||[];
      continue;
    }
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.type!=='reflect'&&h.v>0&&h.by===a.id)
      b.hits.push({id:h.id,x:16*w.x+8,y:16*w.y+14});
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.skids.push({id:h.id,x:w.tx,y:w.ty,dx:h.x-w.tx,dy:h.y-w.ty});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('quakeHit').shake(a.big?.36:.26).stop(a.big?.067:.048);
  else c.sfx('punch').shake(.11).stop(.024);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('thing',big),{guest:'thing',tier:big?5:4,own:1,
    motion:big?'땅을 찍고 바위 갑옷 두르기':'바위 주먹으로 올려 치고 땅 찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(clay).dim(c.e.dur+.19).sfx('swell');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'basalt',read,{big:big,x:o[0]*16+8,y:o[1]*16+14,s:c.u.face<0?-1:1,
        beats:[],plan:M.beatTimes(c.S),skids:[],targets:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('basaltFloor',{a:a,dur:c.e.dur+.91});
        c.fx('basaltFist',{a:a,dur:c.e.dur+.64});
      }
    },cancel:M.cancelCast
  });
});

function rock(g,x,y,r,z,small){
  place(g,x,y,r,z);
  poly(g,ink,[-6,-5,-3,-8,4,-8,7,-5,7,4,3,8,-4,7,-6,4]);
  poly(g,brick,[-5,-4,-2,-7,4,-7,6,-4,5,4,2,6,-3,5,-5,3]);
  poly(g,rust,[-5,-4,-2,-7,4,-7,5,-4,3,2,-3,4,-5,2]);
  poly(g,clay,[-5,-4,-2,-7,3,-7,5,-4,2,-1,-4,0]);
  poly(g,gold,[-5,-4,-2,-7,3,-7,1,-5,-3,-4,-5,0]);
  if(!small){
    poly(g,shadow,[6,-2,4,2,1,2,3,3,2,6,5,4]);
    g.fillStyle=sun;g.fillRect(-3,-6,3,1);g.fillStyle=brick;g.fillRect(-3,1,2,1);
  }
  g.restore();
}
function fist(g,big,small,open){

  poly(g,ink,[-12,3,12,2,13,19,6,23,-8,22,-13,18]);
  poly(g,slate,[-11,8,10,8,11,18,6,21,-7,20,-11,17]);
  poly(g,steel,[-11,9,-6,12,-6,20,-10,17]);
  poly(g,big?sky:gold,[-11,14,1,16,11,14,11,16,0,18,-11,16]);
  poly(g,ink,[-16,-11,14,-10,13,6,8,13,-8,13,-15,6]);
  poly(g,big?gold:brick,[-14,-8,13,-9,11,6,7,11,-7,11,-14,5]);
  rock(g,-7-open,1,-.32,.97,small);
  rock(g,5+open,0,.23,1.11,small);
  rock(g,-1,7,1.47,.69,small);
  for(var j=0;j<4;j++){
    var h=j===1?0:j===2?1:j===0?2:4;
    rock(g,(j-1.5)*(8+open),-11+h-open,.08*(j-1),j===3?.64:.75,small);
  }
  rock(g,-14-open,1,-.44-open*.2,.84,small);
  if(big){
    for(var j=-1;j<=1;j+=2){
      place(g,j*13,14,.17*j,.69);g.scale(j,1);
      poly(g,ink,[-5,-7,5,-6,6,3,-1,11,-5,10]);
      poly(g,steel,[-3,-6,3,-5,4,3,-2,8]);
      poly(g,sky,[-3,-6,3,-5,4,0,1,-3,-3,-1]);g.restore();
    }
    poly(g,ink,[-11,6,-3,10,2,9,9,6,10,9,2,13,-4,13,-11,9]);
    poly(g,sky,[-10,7,-3,11,2,10,9,7,8,9,1,12,-3,12,-10,9]);
    poly(g,sun,[-15,-5,-6,-6,-4,-3,1,-7,8,-5,1,-5,-5,0,-7,-5]);
  }
}

function lift(g,a,n,k,small,still){
  var back=a.big&&n===1,side=a.s*(n===2?-1:1);
  var q=still?.52:back?1-.25*sin(pi*k):ramp((k-(a.big?.08:.23))/(a.big?.92:.77));
  if(n===2){

    var drift=still?0:ramp(k);
    place(g,a.s*(24+12*drift),-38-3*drift,-a.s*(.47+.26*drift),small?.67:1);
    g.scale(a.s,1);fist(g,true,small,0);g.restore();
  }
  var z=(small?.67:1)*(a.big?1:.92);
  if(!still&&!back)z*=.63+.37*out(k*3);
  var x=side*(33+9*sin(pi*q)-9*q),y=-4-34*q+(back&&!still?6*sin(pi*k):0);
  place(g,x,y,side*(.23-.7*q),z);g.scale(side,1);
  if(!small&&q>.06){
    for(var i=-1;i<=1;i++){
      var d=i*10;
      poly(g,i?clay:gold,[d-3,10,d+3,10,d+4,23,d+6,23+19*q,d,22]);
    }
  }
  if(n===2&&!still)g.globalAlpha*=out(k*5);
  fist(g,a.big,small,still?0:1.1*(1-q));
  g.restore();
}
function slam(g,a,k,age,small,still){
  var drop=age>=0?1:still?.37:Math.pow(sat((k-.42)/.58),2.4);
  var q=still?0:out(age/.32),z=(small?.66:1)*(a.big?1.02:.88);
  var up=still?1:ramp(k*2.32),h=still?0:sin(pi*k)*7;
  for(var s=-1;s<=1;s+=2){
    var raised=a.big&&s===a.s,tilt=raised?.73:.47;
    var x=(raised?36:24)*(1-up)+up*(40-8*drop-6*q);
    var y=(raised?-41:-38)*(1-drop)-16*z*drop-h+4*q;
    place(g,s*x,y,-s*(tilt*(1-up)+up*(pi-.58+.49*drop)),z);
    g.scale(s,1);
    if(s!==a.s&&!a.big)g.globalAlpha*=up;
    if(!small&&drop>.02&&age<.1){
      for(var i=-1;i<=1;i+=2)
        poly(g,gold,[10*i,8,15*i,8,14*i,23,17*i,37,11*i,26]);
    }
    fist(g,a.big,small,up*(1-drop));
    g.restore();
  }
}

X.kind('basaltFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,b=a.beats[n-1]||a,small=M.compact(v),still=v.calmN;
  var t=v.gclk-b.at,age=a.end==null?-1:t,prev=n?a.plan[n-1]:0;
  var k=age>=0?1:sat((v.gclk-a.at-prev)/(a.plan[n]-prev));
  if(age<.36){
    place(g,b.x,b.y,0,1);
    g.globalAlpha*=1-ramp((age-.11)/.25);
    if(n>=a.plan.length-1)slam(g,a,k,age,small,still);
    else lift(g,a,n,k,small,still);
    g.restore();
  }
  if(!n||t>(age<0?.26:.53))return;
  var u=still?.32:sat(t/(age<0?.26:.53));
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j],dx=h.x-b.x,dy=h.y-b.y;
    place(g,h.x,h.y,0,1);g.globalAlpha*=1-ramp((u-.52)/.48);
    if(u<.52){
      place(g,0,-4,age<0?-.32*a.s:Math.atan2(dy,dx)+pi*.5,1-.94*ramp(u/.52));
      poly(g,clay,[-9,-5,-3,-3,0,-14,3,-2,10,-7,3,0,6,4,0,2,-6,4,-4,0]);
      poly(g,sun,[-6,-3,-1,-1,0,-12,1,-2,8,-5,2,0,1,2,-3,1]);g.restore();
    }
    if(!still)for(var i=0;i<(small?1:age<0?2:4);i++){
      var r=(i%2?1:-1)*(6+u*(9+3*i)),height=(age<0?9:15)+(j*3+i*7)%11;
      rock(g,r+dx*u*.42,dy*u*.45-height*4*u*(1-u),r*.31,.17+(i%3)*.084,true);
    }
    g.restore();
  }
}});

function ridge(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-7,1,-6,-12,-1,-16,5,-14,7,-2,4,1]);
  poly(g,slate,[-5,0,-5,-12,3,-13,6,-2,3,0]);
  poly(g,steel,[-5,-11,-1,-15,4,-13,2,-9,-2,-8]);
  poly(g,hot?gold:clay,[-5,-11,-1,-15,4,-13,0,-13]);
  poly(g,hot?clay:rust,[-5,-10,-1,-8,-3,-4,-2,0,-5,-1]);
  poly(g,ink,[-5,-6,0,-4,5,-7,1,-3]);
  g.restore();
}
X.kind('basaltFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,b=a.beats[n-1]||a,small=M.compact(v),still=v.calmN;
  var last=a.end!=null,age=last?v.gclk-a.end:0,t=still?.18:age;
  var q=last?out(t/.25):0,heat=last?1-ramp((t-.15)/.42):0;
  place(g,b.x,b.y,0,1);g.globalAlpha*=1-ramp((age-.48)/.39);
  g.save();g.globalAlpha*=last?.78:.46;
  oval(g,0,1,31+q*12,13+q*6,ink);oval(g,0,1,26+q*10,10+q*5,shadow);
  g.restore();
  var count=small?6:a.big?12:9;
  for(var i=0;i<count;i++){
    var ang=(i+.32)*pi*2/count,dx=cos(ang),dy=sin(ang);
    var reach=last?25+q*(24+i%3*5):23+2*n;
    var x=dx*reach,y=dy*reach*.64;
    place(g,0,0,Math.atan2(y,x),1);g.scale(Math.hypot(x,y)/48,i%2?1:-1);
    poly(g,ink,[3,0,16,-4,26,1,34,-3,48,0,35,-1,26,4,18,1]);
    poly(g,heat>.5?gold:brick,[4,0,16,-3,27,2,35,-2,47,0,35,-1,26,3,17,-1]);
    if(!small)poly(g,heat>.5?clay:shadow,[26,2,33,5,38,5,42,8,37,6,32,6]);
    g.restore();
    if(last){
      var lift=out((t-i%3*.022)/.15)*(1-ramp((t-.25-i%3*.035)/.33));
      if(lift>.02)ridge(g,x,y,.54*dx,lift*(i%2?.74:1.1),a.big);
    }else rock(g,x,y,.6*i,.44+.09*n,small);
  }
  g.restore();

  for(i=0;i<a.skids.length;i++){
    var m=a.skids[i],w=v.vu[m.id];if(!w||w.gone||w.u.veil)continue;
    var d=Math.hypot(m.dx,m.dy),len=16*d*sat(((w.x-m.x)*m.dx+(w.y-m.y)*m.dy)/(d*d));
    if(len<3)continue;
    place(g,m.x*16+8,m.y*16+14,Math.atan2(m.dy,m.dx),1);
    g.globalAlpha*=1-ramp((age-.39)/.39);
    poly(g,ink,[0,-3,len*.5,-5,len,-2,len,2,len*.76,4,0,3]);
    poly(g,brick,[0,-2,len,-1,len,2,1,1]);
    for(var j=3;j<len;j+=small?11:6)rock(g,j,j%4>1?-4:4,j,.24,true);
    g.restore();
  }
}});

function armor(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),s=front?1:-1;
  var open=still?0:1-ramp((v.gclk-a.end)/.36);
  var guard=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var thrust=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,s*(5.4+open*6-guard)+thrust,-7.7+open*5-guard,0,front?.87:.82);
  g.scale(s,1);
  poly(g,ink,[-3,-2,3,-4,5,1,4,6,-1,5]);
  poly(g,slate,[-2,-1,3,-3,4,1,3,5,0,4]);
  for(var i=1;i>=0;i--){
    place(g,1+i*(1+thrust),i*(3+open*2)-thrust,.24+open*.43-guard*.3,.54);
    rock(g,0,0,1.3,1,small);
    poly(g,sky,[-6,1,3,3,7,0,4,5,-3,4]);
    g.restore();
  }
  g.restore();
}

M.solo.thing={floor:0,delay:.12,span:.78,
  scene:function(g,p){
    var a=p.basalt;if(!a||a.cut||a.beats.length)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x+s*(36-4*p.h),a.y+1,0,.76);
      g.scale(s,1);
      poly(g,ink,[-16,1,-12,-3,-7,-2,1,-6,6,-4,14,-5,18,0,6,4,-3,3,-7,5]);
      poly(g,rust,[-14,0,-7,-1,2,-4,11,-3,17,0,6,1,2,0,-4,3]);
      poly(g,gold,[-10,0,1,-2,11,-1,2,0,-4,2]);
      ridge(g,10,0,.51,.51,a.big);
      if(a.big)ridge(g,4,-2,.23,.68,true);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.basalt;if(!a||a.cut||a.end==null)return;
    var self=v.vu[a.id];if(!self||self.gone||self.u.veil||self.u.dead)return;
    for(var i=0;i<a.targets.length;i++){
      var w=v.vu[a.targets[i]];
      if(!w||w.gone||w.u.veil||w.u.dead||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
      place(g,w.x*16+8,w.y*16+14,Math.atan2(self.y-w.y,self.x-w.x),1);
      g.translate(8+5*out(t),0);
      poly(g,ink,[-4,-6,7,0,-4,6,-1,0]);
      poly(g,clay,[-2,-4,5,0,-2,4,0,0]);poly(g,sun,[-2,-4,5,0,0,0]);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#112044',deep='#103d73',blue='#126baf',sea='#1398bd',reef='#22c6bc',surf='#76edeb',foam='#ebfffa';
function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],r={at:v.gclk,hits:[]};
  a.beats.push(r);
  if(e.last)a.end=r.at;
  while(++i<ev.length){
    var h=ev[i];
    if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type!=='reflect')r.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+13});
    if(!e.last||h.t!=='status'||w.u.dead||(h.s!=='wet'&&h.s!=='slow'))continue;
    var sign=w.u.st[h.s];
    if(!sign||sign.t<=0||c.ally&&sign.by!==a.id)continue;
    M.clasp(c,w,'st',h.s,h.s==='wet'?wake:ice);
  }
  if(!r.hits.length)return;
  if(e.last)c.boom('iceBreak').shake(a.big?.32:.2).stop(a.big?.068:.043);
  else if(a.beats.length===1)c.boom('water').shake(.18).stop(.028);
  else if(!a.big||a.beats.length===4)c.sfx('iceShot');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mera',big),{tier:big?5:4,guest:'mera',own:1,
    motion:big?'일곱 물창을 쏘고 파도를 방패처럼 접기':'굳은 물을 떨어뜨려 세 번 깨뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(surf).dim(c.e.dur+.1).sfx('water');
      var v=c.V,q=v.sim.sq.find(function(z){return z.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var a=M.bindCast(c,'tide',read,{big:big,x:x*16+8,y:y*16+13,ox:c.ux*16+8,oy:c.uy*16+8,
        s:x<c.ux?-1:1,beats:[],fall:c.e.fall,times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('tidalBasin',{a:a,dur:c.e.dur+.69});
        c.fx('tidalGlass',{a:a,dur:c.e.dur+.53});
      }
    },cancel:M.cancelCast
  });
});

function drop(g,x,y,k){
  oval(g,x,y,k*.83,k,deep);
  oval(g,x,y-k*.12,k*.7,k*.76,reef);
  oval(g,x-k*.27,y-k*.4,k*.37,k*.34,foam);
}
function block(g,x,y,z,r){
  place(g,x,y,r,z);
  poly(g,ink,[-12,-8,-3,-15,8,-12,14,-3,9,8,2,13,-10,8]);
  poly(g,blue,[-11,-7,-3,-14,8,-11,13,-3,8,7,2,12,-9,7]);
  poly(g,surf,[-11,-7,-3,-14,8,-11,3,-4]);
  poly(g,reef,[-11,-7,3,-4,2,10,-8,6]);
  poly(g,deep,[3,-4,12,-3,8,6,2,11]);
  poly(g,sea,[3,-4,8,-10,11,-4,5,1]);
  poly(g,foam,[-11,-7,-3,-14,6,-11,-3,-12,-7,-7,0,-5,-9,-5,-9,3]);
  poly(g,surf,[-8,5,2,9,11,-1,8,6,2,11]);
  poly(g,blue,[-6,0,-2,-2,1,-1,2,4,-4,4,-1,2]);
  poly(g,foam,[-6,0,-3,-2,3,-4,6,-3,3,-2,-1,3,-1,0]);
  g.restore();
}
function dart(g,x,y,r,k,small){
  place(g,x,y,r,k);
  poly(g,ink,[0,1,-6,-16,-3,-23,-5,-33,0,-30,5,-36,3,-24,6,-17]);
  poly(g,blue,[0,0,-5,-16,-2,-23,-4,-31,1,-28,4,-33,2,-23,5,-17]);
  poly(g,surf,[0,-1,-5,-16,-2,-23,-3,-29,0,-25,2,-19]);
  poly(g,reef,[0,-2,0,-17,4,-17]);
  poly(g,deep,[0,-5,2,-18,0,-24,4,-18]);
  poly(g,foam,[0,0,-5,-16,-1,-23,-3,-15,-1,-16,0,-21]);
  if(!small)poly(g,surf,[-4,-12,0,-18,4,-14,0,-15]);
  g.restore();
}

function curl(g,x,y,side,k,small){
  if(k<.01)return;
  g.save();g.translate(x,y);g.scale(side*(.83+.17*k),k);
  poly(g,deep,[0,3,18,-3,28,-12,31,-25,28,-36,22,-38,13,-32,16,-40,23,-44,32,-42,41,-33,45,-22,44,-10,38,-2,26,3,14,5]);
  poly(g,blue,[4,3,24,-3,34,-17,30,-34,23,-40,33,-40,40,-32,43,-21,40,-10,34,-3,24,2]);
  poly(g,sea,[8,2,23,-5,30,-16,31,-27,26,-36,34,-32,37,-21,34,-10,28,-4]);
  poly(g,reef,[28,-16,30,-27,25,-36,15,-34,19,-41,32,-40,39,-33,42,-24,35,-30,38,-17,33,-25,33,-17,27,-10]);
  poly(g,surf,[12,-30,15,-40,22,-45,32,-43,39,-37,43,-29,37,-34,40,-28,32,-35,26,-38,20,-37]);
  poly(g,foam,[10,-31,13,-39,19,-44,24,-46,34,-43,41,-35,32,-40,33,-36,27,-40,20,-39,21,-36,16,-37]);
  stroke(g,3,3,29,-18,10,2.3,reef,foam);
  if(!small){
    stroke(g,19,5,43,-18,11,3.1,sea,surf);
    stroke(g,31,-4,36,-28,8,1.1,blue,foam);
    drop(g,9,-37,1.7);drop(g,15,-46,2.2);drop(g,37,-44,1.6);
  }
  g.restore();
}
function froth(g,x,y,k,r,small){
  var n=small?6:12;
  for(var i=0;i<n;i++){
    var q=2*pi*i/n+.28,dx=r*cos(q),dy=r*.45*sin(q);
    var high=4+(i*7)%13,px=x+dx*(.47+.59*k),py=y+dy*(.47+.59*k)-high*4*k*(1-k);
    stroke(g,px-dx*.25,py+(1-2*k)*high*.8,px,py,dx*.055,2.2,sea,foam);
    drop(g,px,py,1.2+(i%3)*.45);
  }
}
X.kind('tidalBasin',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,n=a.beats.length,still=v.calmN,small=M.compact(v),last=a.beats[n-1];
  var elapsed=last?v.gclk-last.at:0,d=a.end==null?0:v.gclk-a.end;
  var k=still?.75:out(t/.48),x=a.x,y=a.y;
  var r=n?31+(still?6:9*out(elapsed/.31)):4+17*k;
  g.save();g.globalAlpha*=1-ramp(d/.67);
  g.save();g.globalAlpha*=n?.6:.36;
  oval(g,x,y,r+3,r*.5,ink);oval(g,x,y,r+1,r*.46,blue);
  oval(g,x,y-1,r-2,r*.4,reef);oval(g,x,y,r*.77,r*.34,deep);g.restore();
  if(n){
    var h=still?.64:out(elapsed/.4),b=a.big?(n<4?.55:n<7?.83:1):.47;
    for(var i=-1;i<=1;i+=2){
      if(a.big)curl(g,x,y,i,b*(still?1:.67+.33*h)*(1-ramp(d/.49)),small);
      stroke(g,x+i*r,y,x-i*2,y+6,10,3,sea,surf);
      if(!small)stroke(g,x-i*r,y+2,x+2*i,y-8,-12,2.5,reef,foam);
    }
  }
  g.restore();
}});

function ice(g,a,w,v,front,name,pose,step){
  var r=step&&!v.calmN?6:4;
  for(var i=-1;i<=1;i+=2){
    place(g,i*r,-1,i*.3,.85);
    poly(g,deep,[-3,0,-2,-6,1,-8,3,-1,0,1]);
    poly(g,surf,[-2,0,-1,-6,1,-7,2,-2]);
    poly(g,foam,[-2,0,-1,-6,1,-7,0,-3]);
    g.restore();
  }
}
function wake(g,a,w,v,front,name,pose,step){
  var hit=v.calmN?0:w.hit?sin(pi*sat(w.hit.t)):0;
  var k=v.calmN?.56:((v.gclk-a.end)*1.7+(w.u.x+w.u.y)*.31)%1;
  oval(g,0,.1,6+hit,1.35,deep);
  stroke(g,-6,-1,7,0,3.8,2.2,reef,foam);
  drop(g,6+2*hit,-9+7*k*k-3*hit,1.7);
  if(!M.compact(v)&&(step||w.skid||hit))drop(g,-7-2*hit,-3-(step||0)-5*hit,1.3);
}

var lanes=[-2,1,0,2,-1,.5,0];
X.kind('tidalGlass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,n=a.beats.length,head=a.times[0]+a.fall;
  var x=a.x,y=a.y,i,k,r,q;
  if(!n){
    k=still?.76:sat(t/head);
    var reach=ramp(k*1.6),px=a.ox+(x-a.ox)*reach,py=a.oy+(y-a.oy)*reach-43*out(k*1.8);
    g.save();g.globalAlpha*=1-ramp((k-.56)/.42);
    stroke(g,a.ox,a.oy,px,py,-22*a.s,6*reach,blue,surf);
    if(!small)stroke(g,a.ox-5*a.s,a.oy+6,px,py,12*a.s,4*reach,reef,foam);
    drop(g,px,py,2+4*reach);g.restore();
  }
  for(i=0;i<a.times.length;i++){
    var when=a.fall+a.times[i],impact=a.beats[i],age=impact?v.gclk-impact.at:0;
    if(age>.22)continue;
    var h=a.big?.32:.43;
    if(!impact&&t<when-h&&!still)continue;
    var tx=x+(a.big?lanes[i]*11:i===1?15:i===2?-14:0)*a.s,ty=y+(i%3-1)*6;
    var lean=a.big?(.62*lanes[i]-.12)*.57:i===1?.35:i===2?-.33:0;
    q=impact?1:still?.77:ramp((t-when+h)/h);
    if(still&&i!==Math.min(n,a.times.length-1))continue;
    var z=a.big?(i===6?1.34:1):(i?.7:1.12);
    var dx=sin(lean)*48,dy=cos(lean)*48;
    var xx=tx+dx*(1-q),yy=ty-dy*(1-q);
    g.save();g.globalAlpha*=sat(q*4)*(1-ramp(age/.22));
    if(!small&&q<1)stroke(g,tx+dx,ty-dy,xx,yy,4,4,blue,surf);
    if(a.big)dart(g,xx,yy,lean,z*(1-ramp(age/.22)),small);
    else block(g,xx,yy-6,z*(1-ramp(age/.22)),lean+(1-q)*1.5);
    g.restore();
  }
  if(!n)return;
  var b=a.beats[n-1],d=v.gclk-b.at;
  if(d>.48)return;
  k=still?.25:sat(d/.46);
  g.save();g.globalAlpha*=1-ramp(k);
  if(!small||a.end!=null)froth(g,x,y,k,a.big?40:31,small);
  for(i=0;i<b.hits.length;i++){
    var o=b.hits[i];
    r=out(k*1.45);
    place(g,o.x,o.y-1,0,1);
    for(var j=-1;j<=1;j+=2){
      stroke(g,0,1,j*(4+6*r),-9+6*r,5*j,2.6,blue,foam);
      if(!small)drop(g,j*(5+7*r),-3-10*sin(pi*k),1.5);
    }
    g.restore();
  }
  g.restore();
}});
M.solo.mera={floor:1,delay:.055,span:.84,
  scene:function(g,p){
    var a=p.tide;
    if(!a||a.cut||a.beats.length)return;
    drop(g,a.ox+a.s*4,a.oy-2,2.2);
  },
  draw:function(g,p,t,v){
    var a=p.tide;if(!a||a.cut||a.end==null)return;

    var k=out(t),x=a.x,y=a.y;
    for(var i=-1;i<=1;i+=2){
      stroke(g,x+i*42,y-17*(1-k),x+i*(20-18*k),y+5+11*k,-i*(24-12*k),4*(1-t),sea,surf);
      for(var j=0;j<4;j++){
        var d=sat(t*1.3-j*.09);
        drop(g,x+i*(30-6*j+24*d),y-6+(j%2)*5-(13+j*6)*4*d*(1-d),2.6*(1-.72*d));
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#190f29',plum='#49245e',violet='#9654ff',lilac='#e7caff',silver='#92bbdc',white='#fffdf0';
var wine='#791332',red='#df2141',coral='#ff7451',copper='#aa5628',gold='#ffbd47',sun='#fff090';
function read(c,ev,i){
  var a=c.pikeGuard,e=ev[i],v=c.V,ids=e.ids||[],h={at:v.gclk,hits:[]};
  a.taps.push(h);
  while(++i<ev.length){
    var k=ev[i];if(M.beatBoundary(k.t))break;
    var w=v.vu[k.id];
    if(k.t==='hit'&&k.by===a.id&&k.type!=='reflect'&&k.v>0&&ids.indexOf(k.id)>=0&&w&&!w.gone&&!w.u.veil)
      h.hits.push({x:w.x*16+8,y:w.y*16+8,id:k.id});
    if(!e.last||k.id!==a.id)continue;
    if(k.t==='buff'&&k.s==='def'&&k.p>0&&c.u.buffs.def&&c.u.buffs.def.p===k.p){
      a.def=c.u.buffs.def;M.wear(c,'def',guard);
    }
    if(k.t==='taunt'&&k.sk&&!k.g&&k.ids)a.call=k.ids.slice();

    if(k.t==='leap'&&k.dash)a.land=[k.x*16+8,k.y*16+8];
  }
  if(e.last){
    a.end=h;
    if(!a.land)a.land=[e.from[0]*16+8,e.from[1]*16+8];
    if(h.hits.length){
      c.boom('charge').shake(a.big?.34:.22).stop(a.big?.063:.044);
      if(!c.calm)c.light(c.cx,c.cy,34,lilac,.6,.23);
    }
    if(a.def)c.at(.29,function(){if(!a.cut&&!c.u.dead&&c.u.buffs.def===a.def&&a.def.t>0)c.boom('shieldSlam');});
  }else if(h.hits.length&&a.sound!==h.at){
    c.sfx(a.taps.length===2?'swoosh':'sword');a.sound=h.at;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('okoye',big),{guest:'okoye',tier:big?5:4,own:1,
    motion:big?'세 번 찌르고 길을 뚫어 방패 펼치기':'한 번에 뚫고 창을 세워 지키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.84:.39).castPose(big?lilac:sun).sfx('whirl');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f;
      var dx=to[0]-f[0],dy=to[1]-f[1],s=dx?Math.sign(dx):c.u.face<0?-1:1;
      var a=M.bindCast(c,'pikeGuard',read,{big:big,x:f[0]*16+8,y:f[1]*16+8,s:s,
        angle:Math.atan2(dy,Math.abs(dx)),len:Math.hypot(dx,dy)*16,times:M.beatTimes(c.S),taps:[],call:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('pikeRush',{a:a,dur:c.e.dur+1.04});
        c.fx('pikeShard',{a:a,dur:c.e.dur+.81});
      }
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.16,-.15,.86,0,.14,.15,0,1,-.14,.15,-.86,0,-.15,-.15]);g.restore();
}

function silk(g,t,q,big){
  var a=sin(t)*4,b=sin(t-1)*5;
  poly(g,ink,[-20,1,-37,7+a,-51,3+b,-68,10+b,-62,3+b,-71,2+b,-51,-5+b,-36,-1+a,-20,-4]);
  poly(g,wine,[-21,0,-37,6+a,-51,2+b,-65,8+b,-60,2+b,-68,2+b,-51,-4+b,-36,a,-21,-3]);
  poly(g,red,[-21,-2,-35,5+a,-47,1+b,-62,4+b,-60,1+b,-67,2+b,-51,-4+b,-36,a]);
  poly(g,coral,[-21,-2,-34,2+a,-51,-1+b,-66,2+b,-51,-4+b,-36,a]);
  if(big){
    stroke(g,-22,1,-56,11+q*8,-2+a,6,wine,red);
    stroke(g,-22,1,-56,11+q*8,-2+a,2,copper,sun);
  }
  poly(g,gold,[-37,a,-50,-3+b,-57,b,-50,-1+b]);
  poly(g,sun,[-21,-3,-36,1+a,-38,a]);
}
function head(g,big,hot){
  var light=big?lilac:silver;
  poly(g,ink,[-25,0,-29,-7,-16,-8,-8,-5,3,0,-8,5,-16,8,-29,7]);
  poly(g,big?violet:plum,[-23,0,-27,-6,-16,-7,1,0,-16,7,-27,6]);
  poly(g,light,[-25,-5,-16,-7,1,0,-17,0]);
  poly(g,white,[-26,-6,-16,-7,1,0,-16,-5]);
  poly(g,light,[-23,4,-16,5,0,0,-15,7,-26,6]);
  poly(g,ink,[-24,0,-18,-3,-4,0,-18,3]);
  poly(g,hot?white:gold,[-24,0,-18,-1.8,-5,0,-18,1.8]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    if(big){
      poly(g,ink,[-23,4,-27,10,-17,11,-38,14,-33,7,-35,4]);
      poly(g,copper,[-24,5,-29,11,-23,11,-36,13,-32,7]);
      poly(g,gold,[-25,5,-33,9,-36,13,-31,11]);
      poly(g,sun,[-25,5,-30,7,-36,13,-32,7]);
    }
    poly(g,gold,[-17,0,-26,5,-23,0]);g.restore();
  }
}
function pike(g,t,k,big,small){
  g.fillStyle=ink;g.fillRect(-75,-2.6,55,5.2);
  g.fillStyle=plum;g.fillRect(-74,-1.5,52,3);
  g.fillStyle=silver;g.fillRect(-74,-1.5,52,1);
  poly(g,ink,[-82,0,-74,-4,-70,0,-74,4]);
  poly(g,gold,[-80,0,-74,-3,-71,0,-74,3]);
  for(var j=0;j<4;j++){
    var x=-68+j*4;
    poly(g,j%2?red:gold,[x,-2,x+2,-2,x+4,2,x+2,2]);
  }
  if(!small)silk(g,t,k,big);
  head(g,big,k>.75);
  g.fillStyle=ink;g.fillRect(-30,-4,8,8);
  g.fillStyle=gold;g.fillRect(-29,-3,6,6);
  g.fillStyle=sun;g.fillRect(-29,-3,6,1.4);
  poly(g,red,[-29,0,-26,-3,-23,0,-26,3]);
  if(!small)glint(g,-16,-6,2+4*k,white);
}

function plate(g,big,small){
  poly(g,ink,[0,-16,8,-9,7,5,0,15,-7,5,-8,-9]);
  poly(g,copper,[0,-14,7,-8,6,5,0,13,-6,5,-7,-8]);
  poly(g,gold,[0,-14,7,-8,5,-4,0,13,-6,5,-7,-8]);
  poly(g,sun,[0,-14,7,-8,0,-11,-6,-5,-6,3,-7,-8]);
  poly(g,ink,[0,-11,5.6,-6,4.7,4,0,10,-4.7,4,-5.6,-6]);
  poly(g,big?plum:wine,[0,-9,4.6,-5,4,4,0,9,-4,4,-4.6,-5]);
  poly(g,big?violet:red,[0,-9,0,9,-4,3,-4.6,-5]);
  poly(g,gold,[-5,-5,0,-2,5,-5,0,5]);
  poly(g,sun,[-5,-5,0,-2,0,5]);
  if(!small){
    glint(g,0,-6,2,white);
    g.fillStyle=white;g.fillRect(-5,3,1.6,1.6);g.fillRect(3.5,3,1.6,1.6);
  }
}
function lane(g,a){
  g.save();g.translate(a.x,a.y);g.scale(a.s,1);g.rotate(a.angle);
}

X.kind('pikeRush',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,big=a.big,n=a.taps.length,fin=a.end;
  var t=v.gclk-a.at,d=fin?v.gclk-fin.at:0;
  if(d>.89)return;
  var start=n?a.times[n-1]:0,k=fin?1:still?.62:ramp((t-start)/(a.times[n]-start));
  var hold=n&&!fin?sin(pi*k):0,reach=a.len+3,tip=n?reach-hold*reach*(n===3?.79:.36):20+(reach-20)*k;
  var y=5+(still?0:(n%2?-1:1)*hold*2);
  var turn=fin?(still?1:ramp((d-.06)/.26)):0,fade=1-ramp((d-.49)/.39);
  var z=(small?.56:big?.87:.77)*(1-.26*turn);
  lane(g,a);
  g.globalAlpha*=fade*(1-turn);
  if(turn<1){
    stroke(g,0,y,tip,y,0,big?7:5,ink,plum);
    stroke(g,0,y,tip,y,0,big?4:3,big?violet:silver,white);
    if(!small&&big)stroke(g,-3,y+5,tip-12,y,7,3,plum,lilac);
  }
  g.restore();
  var dx=Math.cos(a.angle),dy0=sin(a.angle),x=(tip*dx-y*dy0)*a.s,yy=tip*dy0+y*dx;
  if(fin){
    x+=(a.land[0]-a.x+a.s*10-x)*turn;
    yy+=(a.land[1]-a.y+7-yy)*turn-80*z*sin(pi*.5*turn);
  }
  place(g,a.x+x,a.y+yy,0,z);
  g.scale(a.s,1);g.rotate(a.angle*(1-turn)-pi*.5*turn);
  g.globalAlpha*=fade;
  pike(g,still?0:t*18,fin?1-turn:k,big,small);g.restore();
  if(!fin||d<.25)return;
  var j=still?.25:out((d-.25)/.38);
  place(g,a.land[0]+a.s*10,a.land[1]+7,0,1);g.globalAlpha*=fade*(1-j);
  for(var s=-1;s<=1;s+=2){
    g.scale(-1,1);
    poly(g,ink,[0,0,7,-2,10,1,25*j+5,0,10,4,6,1]);
    stroke(g,0,0,8+15*j,-1,-6,3,violet,white);
    if(!small)glint(g,6+8*j,-3-13*j,3,gold);
  }
  g.restore();
}});

X.kind('pikeShard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length,h=a.taps[n-1];
  if(!n)return;
  var d=v.gclk-h.at,fin=h===a.end,span=fin?.34:.15;
  if(d<span)for(var i=0;i<h.hits.length;i++){
    var hit=h.hits[i],k=still?.2:ramp(d/span);
    place(g,hit.x,hit.y,0,(small?.5:.8)*(fin?1:.83));g.scale(a.s,1);g.rotate(a.angle);
    g.globalAlpha*=1-k;
    poly(g,ink,[0,2,2,-4,10,-10,7,-3,12,-5,3,3]);
    poly(g,a.big?lilac:sun,[1,1,3,-4,9,-8,5,-1,10,-4,3,2]);
    if(!small){
      stroke(g,1,1,9+9*k,-12-3*k,1,3,violet,white);
      if(fin)stroke(g,1,0,5+5*k,10+11*k,-2,4,copper,sun);
    }
    glint(g,3,0,fin?6:3,white);g.restore();
  }
  if(!fin||d>.68)return;

  for(i=0;i<a.call.length;i++){
    var w=v.vu[a.call[i]];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    place(g,w.x*16+8,w.y*16+13,0,small?.7:.86);
    g.globalAlpha*=1-ramp((d-.4)/.28);
    poly(g,ink,[-7,-4,0,-2,7,-4,0,4]);
    poly(g,red,[-6,-3,0,0,6,-3,0,3]);
    glint(g,0,0,2.6,sun);g.restore();
  }
}});

function guard(g,a,w,v,front){
  var hit=!v.calmN&&w.hit,atk=!v.calmN&&!hit&&w.lunge;
  var stride=!v.calmN&&w.t<1?sin(pi*w.t):0;
  var b=hit?sin(pi*Math.max(0,hit.t)):0,q=atk?sin(pi*atk.t):0;
  if(!front){
    place(g,-6,-18,-1.36+.32*stride+.5*q,.23);
    pike(g,0,q,a.big,true);g.restore();return;
  }
  var dir=hit?-1:1,o=hit||atk,r=o?Math.atan2(dir*o.dy,dir*o.dx*(w.u.face<0?-1:1)):0;
  place(g,0,-6,r,1);
  if(atk){
    stroke(g,4,0,11+12*q,0,0,3,plum,lilac);
    place(g,11+12*q,0,0,.32);head(g,a.big,true);g.restore();
  }
  place(g,8+2*b-stride-2*q,3*q,-.14+stride*.33+q*.81,.46+.19*b);
  plate(g,a.big,true);
  if(hit)glint(g,6,-2,6*b,white);
  g.restore();g.restore();
}
M.solo.okoye={floor:1,delay:.19,span:.94,
  scene:function(g,p){
    var a=p.pikeGuard;if(!a||a.cut||a.end)return;
    lane(g,a);stroke(g,3,6,a.len,6,3,1.4,red,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.pikeGuard,w=a&&v.vu[a.id];
    if(!w||!a.end||a.cut||!a.def||w.gone||w.u.dead||w.u.veil||w.u.buffs.def!==a.def||a.def.t<=0||a.def.p<=0)return;
    var small=M.compact(v),fold=ramp((t-.55)/.45),n=small?1:2;

    place(g,w.x*16+8,w.y*16+13,0,1);
    for(var j=-n;j<=n;j++){
      var gap=Math.abs(j),rise=out((t-.055*gap)/.33),open=rise*(1-fold);
      if(!rise)continue;
      place(g,j*11*open+(w.u.face<0?-8:8)*fold,-(19-3*gap)*open-3,j*.24*open,rise*(1.22-gap*.12)*(1-.6*fold));
      plate(g,true,small);
      if(!small)glint(g,-4,-12,5*(1-Math.abs(t*2-1)),white);
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#170f32',plum='#482464',iris='#9955ff',lilac='#e4b8ff',aqua='#68faff',white='#fffdea';
var ruby='#b4214d',red='#ff4c42',amber='#ff962d',sun='#ffef83',brass='#9d462b',smoke='#51314e';
function read(c,events,i){
  var a=c.fletch,v=c.V,e=events[i],b={at:v.gclk,hits:[]};

  if(a.big&&!a.taps.length)a.lock=e.ids.slice();
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      var hit={id:h.id,x:w.x*16+8,y:w.y*16+7};
      b.hits.push(hit);
      if(a.big&&!e.last)a.pins[h.id]=hit;
    }
    if(!e.last||h.t!=='status'||h.s!=='mark')continue;
    var mark=w.u.st.mark;
    if(mark&&mark.t>0&&mark.p===a.power&&!w.u.dead&&(!c.ally||mark.by===a.id)){
      a.marks.push(h.id);M.clasp(c,w,'st','mark',badge);
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'boom':'arrow').shake(a.big?.31:.15).stop(a.big?.072:.04);
  else if(e.t==='beat')c.sfx('arrow').shake(.08);
}
function hand(w){return {x:w.x*16+8,y:w.y*16+6};}
function volley(c,a,i,start,angle){
  var z={i:i,start:start,r:angle,hit:a.plan[i]};
  a.waves.push(z);

  c.at(start,function(){
    if(a.cut||a.end!=null)return;
    z.from=c.v?hand(c.v):a.origin;
    c.sfx('arrow');
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('klintu',big),{guest:'klintu',tier:big?5:4,own:1,
    motion:big?'불화살을 쏘고 박힌 촉 터뜨리기':'시위를 두 번 당겨 화살 비 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(big?amber:iris).dim(big?.65:.56);
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'fletch',read,{big:big,origin:hand({x:c.ux,y:c.uy}),s:c.dx<0?-1:1,
        plan:M.beatTimes(c.S),tiles:c.tiles,power:mark.p,waves:[],taps:[],pins:Object.create(null),marks:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      if(big){
        volley(c,a,0,0,-.18);
        volley(c,a,1,a.plan[1]-.28,-.56);
        volley(c,a,3,a.plan[3]-.31,-.85);
      }else{
        volley(c,a,0,a.plan[0]-.26,-.27);
        volley(c,a,1,a.plan[1]-.28,-.62);
      }
      c.fx('fletchBed',{a:a,dur:c.e.dur+.79});
      c.fx('wi_guest_klintu',{a:a,dur:c.e.dur+.32});
      c.fx('fletchFlight',{a:a,dur:c.e.dur+.83});
    },cancel:M.cancelCast
  });
});
function flare(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,c,[-13,0,-3,-2,-5,-6,-1,-3,0,-10,2,-2,6,-5,3,-1,13,0,3,2,5,6,1,3,0,10,-2,2,-6,5,-3,1]);
  poly(g,white,[-9,0,-1,-1,0,-7,1,-1,9,0,1,1,0,7,-1,1]);g.restore();
}

function arrow(g,big){
  poly(g,ink,[-26,-2,-28,-6,-21,-5,-17,-2,-9,-2,-12,-6,-5,-4,0,0,-5,4,-12,6,-9,2,-17,2,-21,5,-28,6,-26,2]);
  for(var s=-1;s<=1;s+=2){
    poly(g,big?red:iris,[-26,5*s,-24,1*s,-17,1*s,-21,4*s]);
    poly(g,big?sun:lilac,[-26,5*s,-22,s,-20,s,-23,4*s]);
    poly(g,s<0?white:big?amber:aqua,[-10,4*s,-7,0,-1,0]);
  }
  g.fillStyle=big?amber:lilac;g.fillRect(-26,-1,19,2);
  g.fillStyle=white;g.fillRect(-24,-1,16,1);
  if(big){
    g.fillStyle=brass;g.fillRect(-15,-2,6,4);
    g.fillStyle=sun;g.fillRect(-14,-2,4,2);
    g.fillStyle=red;g.fillRect(-14,0,4,1);
  }
}

function limb(g,big,k,small){
  var x=-7-5*k,y=32-3*k,t=big?amber:iris,l=big?sun:aqua;
  poly(g,ink,[-2,2,4,3,9,10,8,19,x+4,y-4,x+3,y+8,x-4,y+1,x-4,y-3,-1,15,-3,9]);
  poly(g,plum,[-1,4,3,4,7,11,6,18,x+2,y-3,x,y+4,x-2,y,-1,18,1,13]);
  poly(g,t,[1,4,7,11,6,18,x,y,2,16,3,12]);
  poly(g,l,[6,10,7,13,6,18,x+1,y-2,4,17]);
  poly(g,amber,[-2,4,3,3,5,6,-2,8]);
  poly(g,sun,[-1,4,3,3,4,4,-1,6]);
  if(big){
    poly(g,ink,[5,12,13,7,12,17,4,24,-3,26]);
    poly(g,ruby,[5,14,12,9,10,17,3,23]);
    poly(g,amber,[6,15,12,9,9,16,1,23]);
    poly(g,white,[6,15,12,9,8,15]);
  }
  place(g,x,y,.42*k,1);
  poly(g,ink,[-4,-2,-2,-4,2,-4,4,-2,4,2,2,4,-2,4,-4,2]);
  poly(g,t,[-3,-1,-1,-3,2,-3,3,-1,3,2,1,3,-2,3,-3,1]);
  poly(g,white,[-3,0,-1,-3,2,-3,0,-1]);
  g.fillStyle=ink;g.fillRect(-1,-1,2,2);g.restore();
  if(!small){
    poly(g,white,[3,10,5,13,4,16,3,15]);
    if(k>.4)flare(g,x,y,.47*k,l);
  }
}
X.kind('wi_guest_klintu',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var w=a&&v.vu[a.id];if(w&&(w.gone||w.u.veil||w.u.dead))return;
  var big=a?a.big:p.up,small=v?M.compact(v):p.lean,still=v?v.calmN:p.still;
  var t=a?v.gclk-a.at:f*p.dur,dir=a?a.s:p.dx<0?-1:1,at=w?hand(w):{x:x,y:y};
  var waves=a?a.waves:[{r:-.24,start:p.dur*.56}],j=0;
  while(j+1<waves.length&&t>waves[j].start+.09)j++;
  var z=waves[j],dt=t-z.start,h=j?waves[j-1].start+.09:0;
  var k=still?.73:dt<0?ramp((t-h)/(z.start-h)):Math.max(0,1-dt/.073);
  var r=still?-.32:z.r+(dt<0?.32*(1-k):-.11*sin(48*dt)*(1-ramp(dt/.22)));
  if(dt>.38)return;
  place(g,at.x,at.y,0,1);g.scale(dir,1);g.rotate(r);g.translate(8,0);
  var scale=small?.68:big?1.04:.92;
  g.scale(scale,scale);g.globalAlpha*=1-ramp((dt-.12)/.26);
  var n=-7-15*k+(still||dt<0?0:2*sin(82*dt)*(1-ramp(dt/.18)));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    g.beginPath();g.moveTo(n,0);g.lineTo(-7-5*k,32-3*k);
    g.strokeStyle=ink;g.lineWidth=2;g.stroke();g.strokeStyle=big?sun:aqua;g.lineWidth=1;g.stroke();
    limb(g,big,k,small);g.restore();
  }
  g.fillStyle=ink;g.fillRect(-2,-4,5,8);
  g.fillStyle=lilac;g.fillRect(-1,-3,1,6);
  if(still||dt<=0){
    place(g,n+26,0,0,1);arrow(g,big);g.restore();
    if(!small)flare(g,n+23,0,.3+.48*k,big?amber:aqua);
  }else if(dt<.12&&!small)flare(g,6,0,1-dt/.12,big?sun:aqua);
  g.restore();
}});


function flight(g,a,v,z,t,small){
  if(!z.from||a.taps[z.i]||v.calmN)return;
  var f=sat((t-z.start)/(z.hit-z.start)),ox=z.from.x+a.s*12*cos(z.r),oy=z.from.y+12*sin(z.r);
  var list=a.lock||a.tiles,l=a.big?sun:aqua;
  for(var j=0;j<list.length;j++){
    var w=a.lock&&v.vu[list[j]];
    if(a.lock&&(!w||w.gone||w.u.veil||w.u.dead))continue;
    var dx=(w?w.x:list[j][0])*16+8-ox,dy=(w?w.y:list[j][1])*16+7-oy;
    var u=sat(f*(1+.042*j)-.042*j),b=a.s*(j-(list.length-1)/2)*9,h=12+5*(j%3)+(a.big?13:0)+5*z.i;
    var x=ox+dx*u+4*b*u*(1-u),y=oy+dy*u-4*h*u*(1-u);
    if(!small){
      g.beginPath();g.moveTo(ox,oy);
      g.quadraticCurveTo(ox+(.5*dx+2*b)*u,oy+(.5*dy-2*h)*u,x,y);
      g.save();g.globalAlpha*=.6*u;g.strokeStyle=a.big?red:iris;g.lineWidth=3;g.stroke();
      g.strokeStyle=l;g.lineWidth=1;g.stroke();g.restore();
    }
    place(g,x,y,Math.atan2(dy-4*h*(1-2*u),dx+4*b*(1-2*u)),small?.52:.78);
    stroke(g,-40,0,-4,0,0,5,a.big?red:iris,l);
    arrow(g,a.big);g.restore();
  }
}

function pin(g,a,x,y,i,k,fuse,small){
  place(g,x,y,0,1);
  g.scale(a.s,1);g.rotate(.82+.22*(i%3)+.13*(1-k)*sin(16*k));
  var z=(small?.55:.8)*(1-.28*k);
  g.scale(z,z);arrow(g,a.big);
  if(a.big){
    var x0=-25+15*fuse;
    stroke(g,-25,-1,-8,-2,-3,3,red,sun);
    flare(g,x0,-3,(small?.52:.83)+.21*fuse,amber);
  }
  g.restore();
}
function blast(g,x,y,j,d,small,still){
  if(d>.69)return;

  var t=still?.26:sat(d/.68),k=out(t*2),h=sin(pi*t),n=small?3:7;
  place(g,x,y,0,small?.64:1);
  g.globalAlpha*=1-ramp((d-.26)/.42);
  for(var i=0;i<n;i++){
    var r=(i+j*.23)*2*pi/n,dx=cos(r)*(16+6*(i%3)),dy=sin(r)*17;
    var px=k*dx,py=k*dy-14*h+13*t*t;
    stroke(g,px*t,py*t,px,py,3*h,6*(1-t),i%2?ruby:amber,sun);
    if(!small){
      place(g,px,py,r+4*t,1);
      poly(g,ink,[-3,-1,1,-2,4,1,0,2]);poly(g,i%2?amber:red,[-3,-1,1,-2,3,0,0,1]);
      g.restore();
    }
  }
  if(t<.45)flare(g,0,0,1.74*(1-t/.45),amber);
  g.restore();
}
X.kind('fletchFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i,j;
  for(i=0;i<a.waves.length;i++)flight(g,a,v,a.waves[i],t,small);
  if(a.big&&a.end==null&&a.lock){
    var fuse=still?.4:ramp((t-a.plan[3])/(a.plan[5]-a.plan[3]));
    for(i=0;i<a.lock.length;i++){
      var id=a.lock[i],w=v.vu[id];
      if(!w||!a.pins[id]||w.gone||w.u.veil||w.u.dead)continue;
      pin(g,a,w.x*16+8,w.y*16+7,i,1,fuse,small);
    }
  }
  for(i=Math.max(0,a.taps.length-2);i<a.taps.length;i++){
    var b=a.taps[i],d=v.gclk-b.at,k=still?.6:out(d/.32),last=b.at===a.end&&i===a.taps.length-1;
    if(d>(last?.7:.34))continue;
    for(j=0;j<b.hits.length;j++){
      var hit=b.hits[j],x=hit.x,y=hit.y;
      if(a.big&&last){
        blast(g,x,y,j,d,small,still);
        continue;
      }
      place(g,x,y,0,1);
      g.globalAlpha*=1-ramp(d/(last?.64:.34));
      if(!a.big){
        pin(g,a,0,0,j,k,0,small);
        if(last&&!small){
          var l=13+14*k;
          stroke(g,0,0,a.s*l,l,-4,5*(1-k)+1,iris,aqua);
          stroke(g,0,0,-a.s*l,l*.62,-2,4*(1-k)+1,iris,white);
        }
      }
      if(d<.25)flare(g,0,0,(1.17-k)*(small?.72:1),a.big?amber:aqua);
      g.restore();
    }
  }
}});
function plume(g,x,y,i,d,still){
  var t=still?.31:sat(d/.74),q=out(t*2.4),h=sin(pi*t);
  place(g,x,y,0,1);g.globalAlpha*=1-ramp((d-.28)/.46);
  for(var j=-1;j<=1;j++){
    var s=j||.12,r=q*(j?17:29+i%3*8),dx=s*r*(.4+.55*t),dy=-r+15*t;
    place(g,dx,dy,-.4*s+t,1);
    var z=(.2+.88*h)*(j?.7:1);
    g.scale(z,z);
    poly(g,ink,[-11,2,-11,-4,-8,-4,-8,-8,-5,-8,-5,-12,4,-12,4,-9,8,-9,8,-6,11,-6,11,3,6,3,6,8,-5,8,-5,2]);
    poly(g,smoke,[-10,1,-10,-3,-7,-3,-7,-7,-4,-7,-4,-11,3,-11,3,-8,7,-8,7,-5,10,-5,10,2,5,2,5,7,-4,7,-4,1]);
    poly(g,red,[-9,-2,-3,-1,2,-4,1,0,10,-2,5,2,5,6,-4,6,-5,1]);
    g.restore();
    stroke(g,0,0,dx,dy-6,6*s,16*(1-t),ruby,red);
    stroke(g,0,0,dx*.82,dy,5*s,11*(1-t),amber,sun);
    stroke(g,0,0,dx*.59,dy*.74,4*s,6*(1-t),sun,white);
  }
  g.restore();
}
X.kind('fletchBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),d=a.end==null?0:v.gclk-a.end;
  if(d>.72)return;
  var list=a.end!=null?a.taps[a.taps.length-1].hits:a.lock||a.tiles;
  for(var i=0;i<list.length;i++){
    var hit=list[i],w=a.end==null&&a.lock&&v.vu[hit];
    if(a.end==null&&a.lock&&(!w||w.gone||w.u.dead||w.u.veil))continue;
    var x=a.end!=null?hit.x:(w?w.x:hit[0])*16+8,y=a.end!=null?hit.y+7:(w?w.y:hit[1])*16+14;
    if(a.end!=null&&a.big&&!small)plume(g,x,y,i,d,v.calmN);
    var k=v.calmN?.5:out(d/.54),z=1-ramp((d-.2)/.51);
    place(g,x,y,0,1);g.globalAlpha*=z;
    oval(g,0,0,8+8*k,3+3*k,ink);
    oval(g,0,-1,7+7*k,2+2*k,a.big?red:iris);
    oval(g,0,-1,5+5*k,1+k,a.big?sun:aqua);
    if(a.end!=null&&!small){
      for(var s=-1;s<=1;s+=2){
        var dx=s*(12+k*(a.big?29:14));
        stroke(g,0,0,dx,-6,8,5-3*k,a.big?red:plum,a.big?sun:aqua);
      }
    }
    g.restore();
  }
}});

function badge(g,a,w,v){
  place(g,5,-1,v.calmN?0:.09*sin(v.gclk*6),.68);
  poly(g,ink,[-3,1,1,-6,7,-8,5,-4,7,-4,3,0]);
  poly(g,a.big?red:iris,[-2,0,2,-5,6,-7,3,-3,5,-3,2,-1]);
  poly(g,a.big?sun:aqua,[-2,0,2,-5,6,-7]);g.restore();
}
M.solo.klintu={floor:0,delay:.14,span:.79,
  scene:function(g,p){
    var a=p.fletch;if(!a||a.cut||a.taps.length)return;
    stroke(g,p.x-3*a.s,p.y+5,p.x-26*a.s,p.y+11,4,4,plum,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.fletch;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],m=w&&M.worn(v,w,'seam');if(!m||m.a!==a)continue;

      for(var s=-1;s<=1;s+=2){
        var k=ramp(t),x=w.x*16+8+s*(27-21*k),y=w.y*16+13-18*sin(t*pi);
        stroke(g,x+s*(11-9*k),y-7,x,y,s*3,4,ruby,amber);
        flare(g,x,y,.43,sun);
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,ramp=P.ramp,out=P.out,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100d22',blue='#35215a',violet='#7931d2',lilac='#c89aff',pink='#ff65d6',ice='#8bf6ff';
var brass='#ab5534',gold='#ffc550',ivory='#fff7d9',white='#fffefb',red='#dd3052';
function read(c,events,i){
  var a=c.quill,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var n=a.taps.length,b={at:v.gclk,i:n,hit:false};
  a.taps.push(b);
  if(e.last)a.end=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.tid=id;
  b.x=w.x*16+8;b.y=w.y*16+7;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id&&h.t==='blink')a.jump={x:h.x*16+8,y:h.y*16+13};
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hit=true;
    if(!e.last)continue;
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&w.u.buffs.atk&&w.u.buffs.atk.p===h.p)
      M.clasp(c,w,'buffs','atk',smudge);
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
  }
  if(!b.hit)return;
  if(e.last){
    c.boom(a.big?'fireRoar':'slash').shake(a.big?.4:.29).stop(a.big?.08:.055);
    if(!c.calm)c.light(w.x,w.y,a.big?42:32,pink,.68,.25);
  }else if(e.t==='beat')c.sfx(a.big?'fire':'sword');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sooyoung',big),{guest:'sooyoung',tier:big?5:4,own:1,
    motion:big?'원고지에 불을 붙여 큰 펜으로 검은 불기둥 올리기':'금촉과 은촉으로 번갈아 긋고 엇갈려 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.23).castPose(lilac).sfx(big?'flip':'dark');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'quill',read,{big:big,tid:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],
        s:c.dx<0?-1:1,ox:o[0]*16+8,oy:o[1]*16+7,x:c.cx*16+8,y:c.cy*16+7,span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('wi_kr_sooyoung',{a:a,dur:a.span+.8});
        c.fx('quillTip',{a:a,dur:a.span+.74});
      }
    },cancel:M.cancelCast
  });
});

function pen(g,x,y,r,z,silver,small){
  var rim=silver?ice:gold,dark=silver?'#336592':brass,lit=silver?white:ivory;
  place(g,x,y,r,z);
  poly(g,ink,[-.9,1,-7,-12,-5,-16,-5,-20,-3,-38,-4,-44,0,-50,4,-44,3,-38,5,-20,5,-16,7,-12,.9,1]);
  poly(g,blue,[-4,-19,-2,-41,0,-47,2,-42,3,-20]);
  poly(g,silver?'#56b7ec':violet,[-4,-20,-2,-40,-1,-41,-1,-19]);
  poly(g,rim,[-3,-43,0,-48,3,-43,0,-39]);
  poly(g,lit,[-2,-43,0,-47,0,-41]);
  poly(g,dark,[-5,-19,5,-19,5,-16,-5,-16]);
  poly(g,rim,[-5,-19,3,-19,3,-17,-5,-17]);
  poly(g,lit,[-3,-19,-1,-19,-1,-16,-3,-16]);
  poly(g,dark,[0,0,-6,-12,-4,-15,4,-15,6,-12]);
  poly(g,rim,[-6,-12,-4,-15,1,-15,4,-11,0,0]);
  poly(g,lit,[-6,-12,-3,-15,-2+sin(r),-14,-2,-7]);
  poly(g,ink,[0,0,-.7,-9,.7,-9]);
  oval(g,0,-9,1.65,1.65,ink);
  if(!small){
    poly(g,lilac,[2,-37,3,-34,4,-21,2,-25]);
    for(var j=0;j<3;j++){
      var h=-35+j*5;
      poly(g,j===1?rim:lit,[-1,h,0,h-2,1,h,0,h+2]);
    }
    poly(g,white,[-6,-12,-2,-14,-4,-11]);
    oval(g,-.4,-8.6,.62,.5,silver?ice:pink);
  }
  g.restore();
}
function target(a,v){
  if(a.end)return a.end.x!=null?a.end:a;
  var w=v.vu[a.tid];
  return w&&!w.gone&&!w.u.veil?{x:w.x*16+8,y:w.y*16+7}:a;
}

function swipe(g,b,s,d,small,still){
  var last=b.i>=6,z=last?1.22:1,fade=1-ramp((d-(last?.2:.04))/(last?.25:.14));
  if(!b.hit||fade<=0)return;
  var u=still?1:out(d/.095),w=(last?8:5)*fade,m=b.i%3;
  place(g,b.x,b.y,0,z);g.scale(s,1);g.globalAlpha*=fade;
  var x=(last?39:28)*u,y=(last?23:12+m*4)*u,col=b.i%2?ice:pink;
  g.rotate((m-1)*.11);
  stroke(g,-31,-18,x,y,2,w+3,col,lilac);
  stroke(g,-32,-19,x,y,-1,w,ink,blue);
  if(!small){
    stroke(g,-18,-14,x+5,y,4,1.25,white,white);
    for(var i=0;i<5;i++){
      var q=out((d+.015)/(.12+i*.03)),dx=x+q*(3+i*3),dy=y+q*(i%2?i+2:-i*2);
      oval(g,dx,dy,(i%3+1)*.85,.9+i%2,ink);
      oval(g,dx-.5,dy-.6,.65,.4,col);
    }
  }
  g.restore();
}

function twins(g,a,v,t,small,still){
  var n=a.taps.length,now=v.gclk,i;
  for(i=n-1;i>=0;i--){
    var b=a.taps[i],d=now-b.at;
    if(d>.46||small&&i<n-2)break;
    swipe(g,b,(i%2?-1:1)*a.s,d,small,still);
  }
  var dest=target(a,v),split=still?1:out(t/a.plan[0]),after=a.end?now-a.end.at:0;
  for(i=0;i<2;i++){
    var s=(i?-1:1)*a.s,k=n+(n%2===i?0:1),prev=a.taps[k-2];
    var age=prev?now-prev.at:1,lead=still||k>=a.plan.length?0:ramp((t-a.plan[k]+.086)/.086);
    var reach=still?0:age<.072?1+out(age/.072):2*(1-ramp((age-.072)/.1));
    if(k>=a.plan.length&&age>.072&&!still)reach=2+.44*out((age-.072)/.24);
    var u=lead+reach-1,arc=reach>0&&!still&&age>.072&&k<a.plan.length?sin(pi*reach*.5):0;
    var x=dest.x+s*22*u,y=dest.y+14*u-25*arc;
    if(prev&&age<.072&&prev.hit&&!still){x=prev.x+s*22*u;y=prev.y+14*u;}
    var fade=1-ramp((after-.12)/.26);
    if(!fade)continue;
    g.save();g.globalAlpha*=fade;
    pen(g,a.ox+(x-a.ox)*split,a.oy+(y-a.oy)*split,-s*(.85-.21*u)*split,
      (small?.72:1)*(.55+.45*split),i===1,small);
    g.restore();
  }
}

function flame(g,x,y,w,h,t,phase,small){
  var k=sin(t*15+phase),l=cos(t*11+phase);
  g.save();g.translate(x,y);g.scale(w,h);
  for(var i=0;i<3;i++){
    g.save();g.scale(1-i*.14,1-i*.097);g.fillStyle=i===0?pink:i===1?violet:ink;
    g.beginPath();g.moveTo(-.1,.04);
    g.bezierCurveTo(-1.1,.03,-1.1,-.22,-.85+k*.16,-.59);
    g.quadraticCurveTo(-.84,-.4,-.47,-.38);
    g.bezierCurveTo(-.68+k*.19,-.66,.32,-.72,-.27+.46*l,-1);
    g.bezierCurveTo(.81,-.74,.13,-.58,.56,-.39);
    g.quadraticCurveTo(.89,-.5,.8+.18*k,-.71);
    g.bezierCurveTo(1.28,-.39,1.13,.04,-.1,.04);g.fill();
    g.restore();
  }
  if(!small){
    poly(g,lilac,[-.63,-.33,-.5,-.18,-.13,-.08,-.46,-.1]);
    poly(g,ivory,[.49,-.3,.54,-.18,.25,-.08]);
  }
  g.restore();
}

function sheet(g,hot,t,j,small){
  poly(g,ink,[-10,-13,5,-13,10,-8,10,14,-10,14]);
  poly(g,hot?'#ffc08c':ivory,[-9,-12,5,-12,9,-8,9,13,-9,13]);
  poly(g,hot?red:'#d9998e',[4,-12,9,-7,4,-7]);
  poly(g,white,[-9,-12,4,-12,4,-10,-8,-10,-8,11,-9,13]);
  g.fillStyle=red;g.fillRect(-7,-9,7,2);
  if(!small){
    g.beginPath();
    for(var i=0;i<=4;i++){
      g.moveTo(-7,-5+i*3.7);g.lineTo(7,-5+i*3.7);
      g.moveTo(-7+i*3.5,-5);g.lineTo(-7+i*3.5,9.8);
    }
    g.lineWidth=.56;g.strokeStyle='#c77669';g.stroke();
  }
  g.fillStyle=blue;
  for(var m=0;m<3;m++)g.fillRect(-6,-4+m*3.7,12-((m+j)%3)*3,1.65);
  g.fillStyle=red;g.fillRect(3,6,3,3);
  if(hot)flame(g,0,13,8,12+12*hot,t,j,small);
}
function circle(g,a,v,t,small,still,front){
  var b=target(a,v),d=a.end?v.gclk-a.end.at:0;
  if(d>.25)return;
  var clock=still?0:t,n=small?3:6;
  for(var j=0;j<n;j++){
    var r=clock*2.3+j*2*pi/n+.28,y=sin(r),x=cos(r);
    if((y>0)!==front)continue;
    var u=still?1:out((t-j*.013)/.23);if(u<=0)continue;
    var close=still?0:ramp((t-a.plan[8])/.56);
    var dx=x*(43-12*close),dy=-10+y*29+3*sin(9*clock+j);
    var heat=a.taps[small?j*3:j%3*3+(j>2?1:0)];
    var hot=heat&&heat.hit?still?.72:out((v.gclk-heat.at+.04)/.22):0;
    var peel=still?0:out(d/.26);
    place(g,a.ox+(b.x-a.ox+dx*a.s)*u+15*x*peel,a.oy+(b.y-a.oy+dy)*u-21*peel-18*sin(pi*u),
      a.s*(x*.24+.16*sin(6*clock+j)+x*peel),(.8+.14*y)*u);
    g.globalAlpha*=1-ramp(d/.25);g.scale(.82+.18*cos(r*2),1);
    sheet(g,hot,clock,j,small);
    g.restore();
  }
}

function pyre(g,a,v,t,small,still){
  var b=target(a,v),clock=still?0:t,d=a.end?v.gclk-a.end.at:0;
  if(d>.63)return;
  for(var i=a.taps.length-1;i>=0;i--){
    var h=a.taps[i],age=v.gclk-h.at;if(age>.19)break;
    if(!h.hit||h===a.end||small&&i!==a.taps.length-1)continue;
    var k=still?.8:1-ramp(age/.19);
    flame(g,h.x+((i%3)-1)*6*a.s,h.y+6,6*k,11+10*k,clock,i,small);
  }
  if(a.end&&a.end.hit){
    var u=still?.75:out((d+.015)/.19),cool=still?0:ramp((d-.19)/.44);
    place(g,b.x,b.y+8,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.28)/.35);
    for(i=-1;i<=1;i+=2){
      place(g,i*(13+5*u),0,i*.32,1);
      flame(g,0,0,10*u,(40+5*i)*u*(1-.56*cool),clock,i,small);g.restore();
    }
    flame(g,0,0,19*u,73*u*(1-.42*cool),clock,3,small);
    if(!small)for(i=0;i<10;i++){
      var q=(i*.37+d*1.9)%1;
      place(g,(i%2?1:-1)*(20+i*2+q*7),4-q*63,q*4+i,1-q*.73);
      poly(g,i%2?pink:ivory,[-2,-3,2,-2,2,3,-1,2]);
      poly(g,i%2?white:red,[-2,-3,2,-2,-1,0]);g.restore();
    }
    g.restore();
  }

  var draw=still?1:ramp((t-a.plan[8]+.05)/.22),drop=still?0:ramp((t-a.span+.23)/.23);
  if(draw>0&&d<.24){
    g.save();g.globalAlpha*=draw*(1-ramp((d-.07)/.17));
    pen(g,b.x+15*a.s*(1-drop),b.y-21+21*drop+(still?0:7*out(d/.15)),
      a.s*(.63-.5*drop),(.81+.47*drop)*(small?.78:1),false,small);
    g.restore();
  }
}
X.kind('quillTip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN;
  if(a.big){
    pyre(g,a,v,t,small,still);
    circle(g,a,v,t,small,still,true);
  }else twins(g,a,v,t,small,still);
}});

X.kind('wi_kr_sooyoung',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var small=a?M.compact(v):p.lean,still=a?v.calmN:p.still,b=a?target(a,v):{x:x,y:y};
  var t=a?v.gclk-a.at:f*p.dur,d=a&&a.end?v.gclk-a.end.at:0;
  if(a&&a.big)circle(g,a,v,t,small,still,false);
  if(d>.73)return;
  if(!a)pen(g,x,y,p.dx*.75,p.up?1:.8,false,small);
  var pool=a&&a.end&&a.end.hit,wet=pool?(still?.68:out(d/.23)):0;
  var z=(still?1:out(t/.15))*(small?.7:1);
  place(g,b.x,b.y+7,0,z);g.scale(a?a.s:1,1);
  g.globalAlpha*=.74*(1-ramp((d-.23)/.5));
  var r=13+14*wet;
  oval(g,0,0,r,4+4*wet,violet);oval(g,0,0,r-2,3+4*wet,ink);
  stroke(g,-10,1,3,2,3,1.3,lilac,white);
  for(var i=-1;i<=1;i+=2){
    g.fillStyle=pink;g.fillRect(i*(r+1),-1,2,1.5);
    if(!small&&pool){
      stroke(g,i*7,0,i*(r+18),5*i,-7,6*wet,ink,violet);
      oval(g,i*(r+8),-4*i,3,1.45,ink);
    }
  }
  g.restore();
}});

function smudge(g,a,w,v){
  var q=w.hit&&!v.calmN?sin(pi*w.hit.t):0;
  place(g,6,-7,0,1);
  poly(g,ink,[-3,-2,2,-3,3,-1,-2,1]);
  poly(g,a.big?pink:ice,[-2,-1.5,2,-2,1,-1,-2,0]);
  g.translate(1,3*q);
  poly(g,ink,[0,-1,-2,2,-2,3,0,4,2,3,2,2]);
  oval(g,-.6,2,.74,.85,lilac);
  g.restore();
}
M.solo.sooyoung={floor:1,delay:.06,span:.73,
  scene:function(g,p){
    var a=p.quill;if(!a||a.cut||a.end)return;
    stroke(g,a.ox,a.oy+6,p.tx,p.ty+5,10,2.2,blue,lilac);
  },
  draw:function(g,p,t){
    var a=p.quill;if(!a||a.cut||!a.end||!a.end.hit)return;

    if(a.loss)for(var j=0;j<4;j++){
      var s=(j%2?-1:1)*a.s,k=out(t);
      stroke(g,a.end.x+12*s,a.end.y-15,a.end.x+s*(24+5*j)*k,a.end.y-39*k+7*j,
        -18*s,3*(1-t),gold,ivory);
    }
    if(a.jump)for(var i=0;i<3;i++){
      var x=a.jump.x,y=a.jump.y,h=out(t+i*.065);
      place(g,x+a.s*(i-1)*(7+9*h),y-14*h+5*i,(i-1)*.7+t,.38*(1-.55*t));
      sheet(g,0,0,i,true);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#251332',wine='#771037',rose='#ea1545',red='#ff4751',peach='#ffa791',gold='#ffb440',sun='#fff794';
var teal='#13617c',mint='#72ffe7',snow='#fffceb';
function read(c,events,i){
  var a=c.quills,v=c.V,e=events[i],b={at:v.gclk,hits:[],last:e.last};
  var next=a.plan[a.taps.length+1];
  b.life=e.last?.39:Math.max(.11,Math.min(.19,next-a.plan[a.taps.length]));
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.id===a.id&&h.v>0)a.refill=h.v;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    }
    if(a.big&&e.last&&h.t==='status'&&h.s==='mark'){
      var mark=w.u.st.mark;
      if(mark&&mark.p===a.power&&mark.t>0&&!w.u.dead&&(!c.ally||mark.by===a.id)){
        a.marks.push(h.id);
        M.clasp(c,w,'st','mark',seal);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('slash').stop(a.big?.055:.038).shake(a.big?.23:.15);
  else if(e.t==='beat')c.sfx('arrow').shake(.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('earhart',big),{guest:'earhart',tier:big?5:4,own:1,
    motion:big?'붉은 깃과 쇠깃을 맞물려 베기':'바람을 타고 세 차례 깃털 흩뿌리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(red).dim(big?.48:.41).sfx('wind');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'quills',read,{big:big,x:c.ux*16+8,y:c.uy*16+7,r:c.ang,s:c.dx<0?-1:1,
        len:c.tiles.length*16,span:c.e.dur,plan:M.beatTimes(c.S),ends:c.S.beats,
        taps:[],marks:[],power:mark&&mark.p,refill:0});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('quillGale',{a:a,dur:a.span+.93});
        c.fx('quillEdge',{a:a,dur:a.span+.98});
      }
    },cancel:M.cancelCast
  });
});

function plume(g,steel,lean){
  var c=steel?gold:red,h=steel?sun:peach;
  poly(g,ink,[-36,1,-29,-1,-25,-5,-19,-6,-20,-4,-15,-7,-8,-6,1,-1,-8,5,-19,7,-16,4,-25,6,-29,2]);
  poly(g,wine,[-29,1,-14,-1,-1,-1,-9,4,-17,6,-13,3,-24,5,-21,2]);
  poly(g,rose,[-28,0,-25,-4,-21,-5,-22,-2,-14,-6,-8,-5,-1,-1,-10,2,-20,4,-16,2,-25,3]);
  poly(g,c,[-27,-2,-13,-6,-8,-5,-1,-1,-14,-2,-22,0]);
  poly(g,h,[-25,-3,-13,-6,-7,-5,-18,-4]);
  poly(g,steel?mint:snow,[-34,1,-12,-2,-1,-1,-14,0]);
  if(lean)return;
  poly(g,snow,[-15,-6,-8,-5,-2,-2,-11,-4]);
  poly(g,h,[-19,4,-9,1,-14,4]);
  if(steel){
    poly(g,ink,[-27,0,-23,-4,-17,-2,-21,2]);
    poly(g,teal,[-25,0,-23,-3,-19,-2,-22,1]);
    poly(g,mint,[-24,-1,-22,-3,-19,-2]);
  }
}
function glint(g,x,y,z,h){
  place(g,x,y,-.27,z);
  poly(g,h,[-12,0,-2,-1,0,-8,2,-1,12,0,2,1,0,8,-2,1]);
  poly(g,snow,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);
  g.restore();
}
function align(g,a){
  place(g,a.x,a.y,a.r,1);g.scale(1,a.s);
}

function fan(g,a,u,s,small){
  var count=small?3:a.big?6:5,spread=.48+.52*sin(pi*u);
  for(var i=0;i<count;i++){
    var k=i/(count-1),z=(small?.73:1)*(1.19-.39*k);
    var angle=-s*(.57+(1-k)*.99*spread-.41*u);
    place(g,2-4*k,s*(2+4*k),angle,z);
    g.translate(-34,0);g.rotate(pi);
    plume(g,a.big&&i%2===0,small);
    if(a.big&&!i&&!small)glint(g,-3,-2,.62,sun);
    g.restore();
  }
}
X.kind('quillGale',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,d=t-a.span;
  if(d>.9)return;
  var u=still?.42:sat(t/a.span),b=still?.33:out((t+.04)/.29),k=still?.51:out((t+.04)/(a.span+.28));
  align(g,a);
  var L=a.len;
  for(var s=-1;s<=1;s+=2){
    g.save();
    g.globalAlpha*=1-ramp((d-.12)/.77);
    var y=s*(8+7*k);
    stroke(g,-17,0,L*k,y,s*26,6,teal,mint);
    stroke(g,-8,0,L*k,y,s*24,2,mint,snow);
    if(!small){
      stroke(g,2,0,L*k-10,y+8*s,s*35,2,teal,snow);
      stroke(g,0,s*6,L*k-16,s*3,s*8,4,wine,red);
    }
    g.restore();
    if(d>.19)continue;
    g.save();g.globalAlpha*=1-ramp((d+.12)/.31);
    g.translate(-6+u*5,0);
    g.scale(.68+.32*b,.59+.41*b);
    fan(g,a,u,s,small);g.restore();
  }
  g.restore();
}});


function salvo(g,a,j,t,s,steel,small){
  var end=a.ends[j],start=j?a.ends[j-1]-.052:0;
  if(t<start||t>end)return;
  var u=sat((t-start)/(end-start)),n=a.len/16,step=small?2:1;
  for(var i=1;i<=n;i+=step){
    var k=i/n,h=s*(13+13*k+4*j),q=sat(u*(1+.18*k)-.18*k),x=i*16;
    var px=x*q,py=h*4*q*(1-q),r=Math.atan2(4*h*(1-2*q),x);
    var z=(small?.36:steel?.51:.59)*(.66+.34*sin(pi*q));
    if(q<.03)continue;
    if(!small){
      g.save();g.globalAlpha*=q;
      stroke(g,0,0,px,py,s*35*q*q,3,steel?teal:wine,steel?mint:peach);
      g.restore();
    }
    place(g,px,py,r,z);
    plume(g,steel,small);g.restore();
  }
}

function slash(g,a,b,h,d,j,small,still){
  var s=(j%2?1:-1)*a.s,t=still?.38:out(d/b.life);
  var l=(b.last?20:11)*(small?.65:1)*(1+.2*sin(j)),y=1.4*t-.66;
  place(g,h.x,h.y,0,1);
  g.globalAlpha*=1-ramp(d/b.life);
  for(var side=0;side<=(b.last&&a.big?1:0);side++){
    var x=(side?-s:s)*l*.47,c=side?teal:wine,w=side?mint:b.last?sun:peach;
    stroke(g,-x,-l,x*(1+y),l+5*t,x,3.6*(1-t)+1,c,side?mint:red);
    stroke(g,-x,-l,x,l,-x*.4,2*(1-t)+.75,w,snow);
  }
  if(!small)glint(g,0,0,(b.last?.77:.43)*(1-t),a.big?sun:peach);
  g.restore();
}

function lift(g,a,b,d,small,still){
  if(d>.86||d<.04||still)return;
  var f=sat(d/.86),u=out(1.36*f),scale=small?.51:.79;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],s=(i%2?1:-1),x=a.s*(7+23*u-38*f*f);
    for(var j=0;j<=(a.big&&!small?1:0);j++){
      var dy=(j?-s:s)*(15+16*sin(pi*f)+3*(i%3))*u,dx=x*(j?-.81:1);
      place(g,h.x,h.y,0,1);
      g.globalAlpha*=ramp(f*7)*(1-ramp((f-.43)/.57));
      stroke(g,0,0,dx,dy,dy*.5,6*(1-f),j?teal:wine,j?mint:red);
      place(g,dx,dy,Math.atan2(dy,dx)+s*f*f*3.6,scale*(1-.58*f));
      plume(g,!!j,small);g.restore();
      g.restore();
    }
  }
}

function returnWind(g,a,v,d,small){
  var w=v.vu[a.id];
  if(!a.refill||!w||w.gone||w.u.dead||w.u.veil||v.calmN||d>.94)return;
  var k=ramp((d-.14)/.63);
  if(!k)return;
  var x=w.x*16+8,y=w.y*16+7,ox=a.x+a.len*cos(a.r),oy=a.y+a.len*sin(a.r);
  for(var s=-1;s<=1;s+=2){
    var h=sin(pi*k)*s*(a.big?40:32),px=ox+(x-ox)*k,py=oy+(y-oy)*k;
    px-=sin(a.r)*h;py+=cos(a.r)*h;
    if(!small)stroke(g,ox,oy,px,py,s*k*69,3*(1-k),teal,mint);
    if(k<1){
      place(g,px,py,a.r+pi+s*(k-.5)*1.8,small?.35:.56);
      plume(g,true,small);g.restore();
    }
    if(k>.75)glint(g,x+s*8,y-3,(1-ramp((d-.73)/.21))*ramp((k-.75)*4),mint);
  }
}
X.kind('quillEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i;
  if(a.end==null&&!still){
    align(g,a);
    for(i=0;i<3;i++){
      var s=i===1?1:-1;
      salvo(g,a,i,t,s,false,small);
      if(a.big&&!small)salvo(g,a,i,t,-s,true,small);
    }
    g.restore();
  }
  var b=a.taps[a.taps.length-1];if(!b)return;
  var d=v.gclk-b.at;
  if(b.last){
    lift(g,a,b,d,small,still);
    returnWind(g,a,v,d,small);
  }
  if(d<b.life){
    for(i=0;i<b.hits.length;i++)slash(g,a,b,b.hits[i],d,a.taps.length+i,small,still);
  }
}});
function seal(g,a,w,v,front){
  if(!front)return;
  place(g,-4,0,-1.12,.36);g.translate(12,0);plume(g,true,true);g.restore();
}
M.solo.earhart={floor:0,delay:.09,span:.79,
  scene:function(g,p){
    var a=p.quills;if(!a||a.cut||a.taps.length)return;
    align(g,a);
    for(var s=-1;s<=1;s+=2)stroke(g,-31,s*13,-2,s*9,8*s,3,teal,mint);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.quills;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+13,k=ramp(t),l=13-7*k;
      stroke(g,x-l,y-5,x+l,y-4,11,5-3*k,rose,sun);
      glint(g,x+l,y-4,.51,mint);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#21192c',wood='#824131',amber='#d57838',sand='#ffb959';
var deep='#0d4043',fir='#117348',grass='#45b847',lime='#abef4e',light='#fff89c',white='#fffbe9',rose='#fa6584';
function read(c,ev,i){
  var v=c.V,a=c.sapwood,e=ev[i],b={at:v.gclk,heal:[],clean:[],sun:[]};
  a.pulses.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,hp:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.sun.push(h.id);
    if(h.t==='buff'&&h.s==='def'&&h.p>0&&!w.u.dead){
      var d=w.u.buffs.def;
      if(!d||d.p!==h.p||d.t<=0)continue;
      w.bark={epoch:v.wearEpoch,a:a,def:d,p:d.p,at:b.at,keep:keep,draw:guard};
      a.gifts[h.id]=d;
    }
  }
  if(b.heal.length)c.sfx('heal');
  if(e.last)c.boom('holy');
}
function keep(a,w){
  var r=w.bark;
  return w.u.buffs.def===r.def&&r.def.t>0&&r.def.p===r.p;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('grut',big),{guest:'grut',own:1,tier:big?5:4,
    motion:big?'큰 나무를 길러 다섯 번 꽃 피우기':'도토리를 깨워 두 번 새잎 틔우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.65:.45).castPose(lime).sfx('guard');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+14;

      var left=x-v.cam.x,right=v.W/v.k-left,top=y-v.cam.y,dx=0;
      for(var k in v.vu){
        var w=v.vu[k];
        if(!w.gone&&!w.u.dead&&w.u.side===c.u.side)dx+=w.x-c.ux;
      }
      var s=left<68?1:right<68?-1:dx?dx>0?-1:1:c.u.face<0?1:-1;
      var z=Math.min(1,Math.max(.48,(top-3)/(big?72:55)),Math.max(.45,((s>0?right:left)-3)/(big?86:78)));
      var a=M.bindCast(c,'sapwood',read,{big:big,x:x,y:y,s:s,z:z,reach:big?46:51,pulses:[],gifts:Object.create(null)});
      if(c.on||c.tiles.some(function(u){return c.vis(u[0],u[1]);})){
        c.fx('wi_guest_grut',{a:a,dur:c.e.dur+.93});
        c.fx('sapling',{a:a,dur:c.e.dur+.71});
      }
    },cancel:M.cancelCast
  });
});

function leaf(g,x,y,r,z,pale,small){
  place(g,x,y,r,z);
  poly(g,deep,[-1,1,-6,-5,-4,-5,-7,-10,-5,-10,-4,-14,0,-19,4,-15,5,-10,7,-11,5,-6,6,-6,1,1]);
  poly(g,pale?lime:grass,[0,0,-4,-4,-2,-4,-5,-9,-4,-9,-3,-13,0,-17,3,-14,4,-8,5,-9,3,-5,4,-5]);
  poly(g,pale?grass:fir,[0,0,0,-16,3,-13,4,-8,5,-9,3,-5,4,-5]);
  if(!small){
    poly(g,light,[0,0,-1,-7,-4,-10,-1,-9,0,-16,1,-10,3,-12,1,-8]);
    poly(g,white,[-3,-11,-3,-14,0,-17]);
  }
  g.restore();
}

function nut(g,x,y,split,z,small){
  for(var i=-1;i<=1;i+=2){
    place(g,x+i*2*split,y,i*.67*split,z);g.scale(i,1);
    poly(g,ink,[-.1,1,7,0,11,-4,10,-9,8,-10,7,-17,4,-21,0,-25]);
    poly(g,amber,[-.1,-4,8,-6,6,-16,4,-19,0,-22]);
    poly(g,sand,[0,-8,4,-10,5,-16,0,-22]);
    poly(g,light,[.5,-11,3,-15,2,-18,0,-20]);
    poly(g,wood,[0,-1,7,-2,9,-5,8,-9,0,-7]);
    poly(g,sand,[0,-6,8,-9,8,-7,0,-5]);
    g.fillStyle=light;g.fillRect(2,-4,2,1.5);
    if(!small)poly(g,amber,[5,-4,6,-6,8,-5,6,-3]);
    g.restore();
  }
}

function guard(g,a,w,v,front){
  var q=v.calmN?0:w.hit?sin(pi*w.hit.t):0,grow=v.calmN?1:.55+.45*out((v.gclk-w.bark.at)/.26);
  for(var i=-1;i<=1;i+=2){
    place(g,i*(4-q),-5,i*.22*q,grow);g.scale(i,1);
    if(!front)leaf(g,1,1,.66-.45*q,a.big?.53:.41,a.big,true);
    else{
      poly(g,ink,[-2,-1,0,-3,4,-2,3,2,0,4,-1,2]);
      poly(g,wood,[-1,-1,0,-2,3,-1,2,2,0,3]);
      poly(g,amber,[-1,-1,0,-2,3,-1,1,2]);
      poly(g,a.big?light:lime,[-1,-1,0,-2,3,-1,2,0]);
    }
    g.restore();
  }
}
function flower(g,x,y,z,r,small){
  place(g,x,y,r,z);
  if(!small){
    for(var j=0;j<5;j++){
      poly(g,rose,[-1,0,-4,-4,-3,-7,0,-6,3,-7,4,-4,1,0]);
      poly(g,white,[-1,-1,-3,-4,-2,-6,0,-4,2,-6,3,-4,1,-1]);
      g.rotate(pi*.4);
    }
  }else poly(g,white,[-5,-2,-2,-2,-2,-5,2,-5,2,-2,5,-2,5,2,2,2,2,5,-2,5,-2,2,-5,2]);
  oval(g,0,0,2.6,2.6,amber);oval(g,-.45,-.5,1.7,1.8,light);
  g.restore();
}

function crown(g,x,y,r,z,b,now,t,small,still){
  var open=b?still?1:out((now-b.at)/.34):0;
  place(g,x,y,r,z*(1+.115*sin(pi*open)));
  poly(g,deep,[-19,-3,-14,-5,-16,-9,-9,-12,-8,-16,0,-15,6,-19,11,-14,16,-13,15,-9,21,-7,18,-2,20,2,14,3,13,7,7,6,3,10,-5,7,-12,7,-11,4,-18,3]);
  poly(g,fir,[-17,-2,-12,-6,-14,-8,-7,-12,-6,-14,1,-13,6,-17,10,-12,14,-12,12,-8,18,-6,16,-2,17,0,11,1,10,4,5,3,1,7,-6,4,-11,5,-9,1]);
  poly(g,grass,[-17,-3,-11,-5,-14,-8,-6,-11,-6,-14,0,-13,6,-17,9,-12,13,-11,11,-9,16,-5,10,-4,9,-1,2,-3,-2,0,-7,-4]);
  poly(g,lime,[-14,-8,-6,-11,-6,-14,0,-13,6,-17,9,-12,13,-11,7,-9,5,-11,0,-8,-3,-10,-7,-7]);
  if(!small){
    for(var i=0;i<6;i++){
      var h=i*5-14,k=(i%3)*3-7;
      poly(g,i%2?grass:light,[h,k,h-2,k-3,h+2,k-2,h+3,k-4,h+3,k-1]);
    }
    leaf(g,9,-5,1.46+.15*sin(t*6),.58,true,true);
    leaf(g,-7,1,-1.91,.52,false,true);
  }
  if(open>0){
    flower(g,0,-2,open,open*.63,small);
    if(!small){
      flower(g,10,-7,.39*open,.55,false);
      flower(g,-10,1,.29*open,-.25,false);
    }
  }
  g.restore();
}

var limbs=[[-21,-36,-.38,.82],[17,-42,.22,.86],[0,-52,0,.95],[-4,-30,.22,.87],[13,-28,.16,.68]];
function tree(g,a,v,t,small,still){
  var up=still?1:out(t/.66);
  place(g,a.reach,0,0,1);g.scale(.5+.5*up,up);
  poly(g,ink,[-21,3,-10,-5,-5,-22,-13,-29,-20,-30,-26,-43,-10,-36,-6,-39,-8,-51,3,-58,8,-44,21,-50,17,-32,11,-26,7,-16,11,-3,23,4,6,2,-2,5,-7,1]);
  poly(g,wood,[-19,2,-8,-5,-3,-22,-12,-31,-20,-33,-23,-40,-5,-33,-6,-49,2,-54,5,-39,18,-46,16,-34,8,-27,5,-16,9,-3,19,2,5,0,-2,3,-7,-1]);
  poly(g,amber,[-17,2,-8,-4,-3,-19,0,-15,-1,-6,-6,-2]);
  poly(g,sand,[-6,-3,-3,-14,-3,-7,-1,-9,-1,-6]);
  poly(g,amber,[-19,-35,-9,-31,-2,-23,-1,-19,3,-24,-2,-33,-3,-44,-5,-34,-4,-30]);
  poly(g,sand,[-13,-31,-4,-28,-1,-22,-5,-26]);
  poly(g,amber,[1,-16,9,-33,15,-39,6,-26,4,-16,7,-2,3,0]);
  if(!small){
    poly(g,ink,[-3,-15,0,-20,3,-16,1,-9]);
    poly(g,light,[-1,-15,0,-18,1,-15,0,-12]);
    poly(g,ink,[3,-9,5,-6,4,-8,7,-1,3,-4]);
    stroke(g,-6,0,0,-11,-4,1.3,sand,light);
    leaf(g,6,-2,.72,.79,true,false);
    leaf(g,-8,-3,-1.11,.68,false,false);
  }
  for(var i=0;i<limbs.length;i++){
    var q=limbs[i],z=still?1:out((t-.045*i)/.51);
    if(z>0)crown(g,q[0],q[1],q[2]+sin(t*3+i)*.046,q[3]*z,a.pulses[i],v.gclk,t+i,small,still);
  }
  g.restore();
}

function shoot(g,a,v,t,small,still){
  var up=still?1:out((t+.04)/.3),b=a.pulses[1],bloom=!b?0:still?1:out((v.gclk-b.at)/.25);
  var crack=still?1:ramp((t-.08)/.47);
  place(g,a.reach,0,0,up);
  if(crack>0){
    var h=(24+9*bloom)*crack;
    stroke(g,0,-3,0,-h,-6,5,deep,grass);stroke(g,0,-3,0,-h,-5,2,lime,light);
    leaf(g,-1,-h,.84+.15*sin(t*5),1.29*crack,true,small);
    leaf(g,-3,-h+6,-1.21+.14*sin(t*4),.94*crack,false,small);
    if(bloom){
      leaf(g,0,-h,-.46,1.1*bloom,true,small);
      flower(g,0,-h,bloom*.89,t*.72,small);
    }
  }
  nut(g,0,0,crack,1.14,small);
  g.restore();
}
function visible(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}

function root(g,x,y,u,h,t,small,still){
  var len=Math.sqrt(x*x+y*y);if(len<2)return;
  place(g,0,0,Math.atan2(y,x),1);
  var dx=len*u,bow=h*Math.min(len*.31,14);
  stroke(g,0,0,dx,0,bow,6,ink,wood);
  stroke(g,0,0,dx,0,bow-1,3.9,wood,amber);
  stroke(g,0,0,dx,0,bow-2,1.7,grass,lime);
  if(!small)leaf(g,.68*dx,.43*bow,h*1.23,.65,true,true);
  if(!still){
    var j=out(t/.38),ax=j*dx,ay=2*j*(1-j)*bow;
    oval(g,ax,ay,3.4,1.9,light);oval(g,ax,ay,1.9,1.2,white);
  }
  g.restore();
}
X.kind('wi_guest_grut',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(!a){nut(g,x,y,p.still?.8:ramp(f*2),p.up?1:.8,p.lean);return;}
  if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,tail=a.end==null?0:v.gclk-a.end;
  if(tail>.86)return;
  var beat=a.pulses[a.pulses.length-1],age=beat?v.gclk-beat.at:0,go=still?1:out((t+.04)/.35);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((tail-.19)/.67);
  var n=0;
  for(var id in a.gifts){
    var w=visible(v,id);
    if(!w||w.u.buffs.def!==a.gifts[id]||w.u.id===a.id)continue;
    root(g,(w.x*16+8-a.x)*a.s,w.y*16+14-a.y,go,w.y*16+14<a.y?-2.5:2.5,age,small,still);
    if(++n>=(small?4:10))break;
  }
  g.scale(a.z,a.z);
  oval(g,a.reach,2,23*go,5*go,deep);
  root(g,a.reach,0,go,2.5,age,small,still);
  if(a.big)tree(g,a,v,t,small,still);
  else shoot(g,a,v,t,small,still);
  g.restore();
}});

X.kind('sapling',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN;
  for(var i=a.pulses.length-1;i>=0;i--){
    var b=a.pulses[i],age=v.gclk-b.at;
    if(age>.6)break;
    var u=still?.58:out((age+.03)/.53),s=(i%2?-1:1)*a.s,w,j;
    g.save();g.globalAlpha*=1-ramp((age-.29)/.31);
    for(j=0;j<b.heal.length;j++){
      w=visible(v,b.heal[j].id);if(!w)continue;
      place(g,w.x*16+8,w.y*16+13,0,1);g.scale(s,1);
      var h=4+10*u,r=8+4*sin(u*pi);
      leaf(g,5,1,.3+u,.72,false,true);
      if(!small){
        leaf(g,6,-1,.17+.44*u,.8,true,false);
        stroke(g,5,1,r,-h,4,2,lime,white);
      }
      flower(g,r,-h,.36+.39*u,u,small);
      g.restore();
    }
    for(j=0;j<b.clean.length;j++){
      w=visible(v,b.clean[j]);if(!w)continue;
      place(g,w.x*16+8-10*s,w.y*16+6-12*u,0,1);
      poly(g,'#6bedff',[-4,0,0,-7,4,0,2,3,-2,3]);
      poly(g,white,[-2,0,0,-6,0,2]);
      for(var h0=-1;h0<=1;h0+=2){
        place(g,h0*6*u,6*u,u*h0,1-u);
        poly(g,'#64419b',[-4,0,-2,-4,3,0,1,3]);g.restore();
      }
      g.restore();
    }
    if(!small)for(j=0;j<b.sun.length;j++){
      w=visible(v,b.sun[j]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+12,0,1);
      stroke(g,-12,-5,1,0,5,2.5,sand,white);
      stroke(g,1,0,12,-5,5,2.5,sand,white);
      g.restore();
    }
    g.restore();
  }
}});

M.solo.grut={floor:1,delay:.03,span:.9,
  scene:function(g,p){
    var a=p.sapwood;if(!a||a.cut||p.landed)return;
    var u=out(p.t/.28);
    leaf(g,p.x-6,p.y+6,-.95,.53*u,true,true);
    leaf(g,p.x+6,p.y+6,.95,.53*u,false,true);
  },
  draw:function(g,p,t,v){
    var a=p.sapwood;if(!a||a.cut||a.end==null||!visible(v,a.id))return;
    place(g,a.x,a.y,0,a.z);g.scale(a.s,1);
    for(var j=0;j<9;j++){
      var z=(j*3%11),u=ramp((t-.016*z)/.8);
      var x=a.reach-20+4*z+11*sin(u*5+j),y=-42+4*(j%4)+u*41;
      place(g,x,y,u*7+j,.7);
      poly(g,j%2?rose:light,[0,-4,2,-1,1,3,-2,2,-2,-2]);
      poly(g,white,[0,-4,0,1,-2,-2]);g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,sat=D.stellar.brush.sat;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var tire='#151627',slate='#393849',chrome='#a5c5d5',white='#fffde3',green='#058779',mint='#61ffce';
var rust='#872d22',orange='#ff571a',gold='#ffbf29',sun='#fff397',brick='#a86f45';
function read(c,ev,i){
  var v=c.V,a=c.freewheel,e=ev[i],ids=e.ids||[],h={at:v.gclk,hits:[]};
  a.steps.push(h);
  while(++i<ev.length){
    var k=ev[i];if(M.beatBoundary(k.t))break;
    var w=v.vu[k.id];
    if(w&&!w.gone&&!w.u.veil&&ids.indexOf(k.id)>=0){
      if(k.t==='hit'&&k.by===a.id&&k.type!=='reflect'&&k.v>0)h.hits.push({id:k.id,x:w.x*16+8,y:w.y*16+10});

      if(k.t==='knock'&&!k.pull&&(w.tx!==k.x||w.ty!==k.y))
        a.pushed.push({id:k.id,x:w.tx*16+8,y:w.ty*16+14,toX:k.x*16+8,toY:k.y*16+14});
    }
    if(!e.last||k.id!==a.id)continue;
    if(k.t==='buff'&&k.s==='shd'&&k.p>0&&c.u.buffs.shd&&Math.round(c.u.buffs.shd.mx)===k.p){
      a.shd=c.u.buffs.shd;a.full=a.shd.p;
      M.wear(c,'shd',brace);
    }
    if(k.t==='taunt'&&k.sk&&!k.g&&k.ids)a.called=k.ids.slice();
    if(k.t==='leap'&&k.dash)a.land=[k.x*16+8,k.y*16+8];
  }
  if(e.last){
    a.end=h;
    if(!a.land)a.land=[a.x,a.y];
    if(a.shd)c.sfx('shieldUp');
    if(h.hits.length)c.boom('slam').shake(a.big?.38:.26).stop(a.big?.066:.045);
  }else if(h.hits.length&&a.sound!==h.at){
    c.sfx(a.steps.length===1?'charge':'guard').shake(.13);a.sound=h.at;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mumen',big),{guest:'mumen',tier:big?5:4,own:1,
    motion:big?'앞바퀴로 찍고 뒷바퀴로 쳐서 밀어내기':'힘껏 달려 부딪치고 바퀴를 방패로 쓰기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.83:.66).castPose(big?mint:sun).sfx('coin');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f;
      var dx=to[0]-f[0],dy=to[1]-f[1],s=dx?Math.sign(dx):c.u.face<0?-1:1;
      var a=M.bindCast(c,'freewheel',read,{big:big,x:f[0]*16+8,y:f[1]*16+8,s:s,
        ang:Math.atan2(dy,Math.abs(dx)),len:Math.hypot(dx,dy)*16,times:M.beatTimes(c.S),
        steps:[],pushed:[],called:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('tread',{a:a,dur:c.e.dur+.84});
        c.fx('chainring',{a:a,dur:c.e.dur+.76});
      }
    },cancel:M.cancelCast
  });
});
function arc(g,r,w,c,s,l){
  g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.arc(0,0,r,s,s+l);g.stroke();
}
function bar(g,x,y,tx,ty,w,c){
  g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x,y);g.lineTo(tx,ty);g.stroke();
}

function wheel(g,r,big,small,charge){
  var edge=big?mint:gold;
  if(charge){
    oval(g,0,0,9,9,big?green:rust);
    arc(g,13,3.5,tire,-pi*charge,2*pi*charge);
    arc(g,13,2,edge,-pi*charge,2*pi*charge);
  }
  g.save();g.rotate(r);g.beginPath();
  for(var i=0;i<(small?3:5);i++){
    var t=i*pi/(small?3:5),x=cos(t)*8,y=sin(t)*8;
    g.moveTo(-x,-y);g.lineTo(x,y);
  }
  g.lineWidth=small?1.7:1;g.strokeStyle=white;g.stroke();
  arc(g,9,5,tire,0,2*pi);arc(g,7.8,1.45,edge,0,2*pi);
  for(i=0;i<2;i++){
    g.rotate(pi);arc(g,9.9,1.6,slate,.1,1.5);arc(g,9.6,1.5,white,.25,.47);
    if(!small){arc(g,6,2,orange,1,.53);arc(g,9.7,1.5,edge,2.2,.44);}
  }
  g.restore();
  arc(g,11,.95,chrome,3.65,.94);
  oval(g,0,0,3,3,tire);oval(g,0,0,2,2,edge);oval(g,-.4,-.6,.9,.9,white);
}
function tube(g,x,y,tx,ty,c,h){
  bar(g,x,y,tx,ty,4.6,tire);bar(g,x,y,tx,ty,2.8,c);bar(g,x,y-.65,tx,ty-.65,.95,h);
}
function chassis(g,r,big,small){
  var color=big?green:orange,light=big?mint:sun;
  g.save();g.translate(-30,0);wheel(g,r,big,small);g.restore();
  g.lineCap='round';
  tube(g,-30,0,-19,-13,color,light);
  tube(g,-19,-13,-4,-14,color,light);
  tube(g,-4,-14,-16,1,color,light);
  tube(g,-16,1,-21,-17,color,light);
  bar(g,-30,0,-16,1,3.5,tire);bar(g,-30,-1,-16,0,1,chrome);

  oval(g,-16,1,4.2,4.2,tire);oval(g,-16,1,3,3,gold);
  var x=-16+4*cos(r*.55),y=1+4*sin(r*.55);
  bar(g,-16,1,x,y,2,slate);bar(g,x-2,y,x+2,y,2.6,tire);bar(g,x-2,y-1,x+2,y-1,1.2,white);
  tube(g,0,0,-6,-19,chrome,white);
  poly(g,tire,[-27,-20,-17,-19,-14,-16,-24,-15,-27,-17]);
  poly(g,rust,[-26,-19,-18,-18,-16,-17,-24,-16]);
  bar(g,-7,-19,0,-21,4,tire);bar(g,-6,-19,0,-21,1.4,chrome);
  poly(g,tire,[-5,-16,-2,-18,2,-18,2,-12,-2,-12]);
  poly(g,gold,[-4,-16,1,-17,1,-13,-3,-14]);bar(g,1,-16,1,-14,2,white);
  if(!small){
    poly(g,tire,[-39,-9,-33,-13,-26,-13,-22,-10,-29,-11,-34,-10,-39,-5]);
    bar(g,-35,-11,-29,-12,1.6,light);
    poly(g,orange,[-38,-12,-34,-12,-35,-9,-39,-9]);
    poly(g,sun,[-19,-12,-11,-12,-15,-9,-17,-9]);
  }
}
function track(g,a){
  g.save();g.translate(a.x,a.y);g.scale(a.s,1);g.rotate(a.ang);
}

function phase(a,v){
  var n=a.steps.length,t=v.gclk-a.at,last=a.end,start=n?a.times[n-1]:0;
  var q=last?1:v.calmN?.62:sat((t-start)/(a.times[n]-start));
  var swing=v.calmN?0:sin(pi*q),z=M.compact(v)?.6:.76;
  var x=n?a.len-(a.big?5:14)*swing:13+(a.len-13)*q*q;
  var turn=n?(n===1?(a.big?.68:.34):-.29)*swing:a.big?-.48*swing:0;
  return {x:x,z:z,r:v.calmN?0:x/(11*z),turn:turn,y:14-(11-30*Math.min(0,sin(turn)))*z};
}
X.kind('tread',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=phase(a,v),d=a.end?v.gclk-a.end.at:0;
  if(d>.77)return;
  track(g,a);g.globalAlpha*=1-ramp((d-.23)/.53);
  for(var x=0;x<b.x-3;x+=5){
    poly(g,tire,[x,13,x+3,13,x+5,16,x+2,16]);
    if(!M.compact(v))bar(g,x,12,x+2,12,1,brick);
  }
  if(!a.end)oval(g,b.x-12,14,20,1.8,tire);
  if(!M.compact(v))for(var j=0;j<5;j++){
    var q=(j*.2+(v.gclk-a.at)*2.9)%1;
    place(g,b.x-23-31*q,13-13*sin(pi*q)*(j%2?.44:.75),-q*4,1-q);
    poly(g,tire,[-4,-2,1,-3,4,1,1,3,-3,1]);
    poly(g,brick,[-3,-1,1,-2,3,1,-2,1]);g.restore();
  }
  g.restore();
}});
function spark(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,tire,[0,-1,.24,-.3,.78,-.5,.4,.12,1,.42,.19,.4,-.19,1,-.27,.28,-1,.16,-.27,-.15]);
  poly(g,gold,[0,-.78,.18,-.2,.57,-.32,.28,.13,.7,.34,.12,.27,-.16,.72,-.17,.21,-.74,.12,-.2,-.12]);
  poly(g,white,[0,-.5,.17,0,.42,.2,0,.19,-.13,.48,-.22,0]);g.restore();
}
function impact(g,a,v,d){
  var n=a.steps.length,h=a.steps[n-1],small=M.compact(v),i;
  if(!h)return;
  var q=v.calmN?.23:sat((v.gclk-h.at)/(a.end?.35:.22));
  if(q<1)for(i=0;i<h.hits.length;i++){
    var z=h.hits[i];
    place(g,z.x,z.y,0,(small?.61:1)*(1-q*.7));
    g.scale(a.s,1);g.rotate(a.ang);g.globalAlpha*=1-q*q;
    spark(g,3+6*q,-6*q,a.end?11:8);
    if(!small)stroke(g,0,2,13+12*q,-11-10*q,0,3,orange,sun);
    g.restore();
  }
  if(!a.end||d>.66)return;
  var k=v.calmN?.55:out(d/.32);
  g.save();g.globalAlpha*=1-ramp((d-.31)/.35);
  for(i=0;i<a.pushed.length;i++){
    var m=a.pushed[i];
    stroke(g,m.x,m.y,m.x+(m.toX-m.x)*k,m.y+(m.toY-m.y)*k,0,7,green,mint);
  }
  for(i=0;i<a.called.length;i++){
    var w=v.vu[a.called[i]];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    place(g,16*w.x+8,16*w.y+16,0,small?.65:.85);
    g.rotate(.25*sin(pi*k));
    poly(g,tire,[-6,2,-4,-1,-3,-4,0,-6,3,-4,4,-1,6,2,1,2,0,4,-2,2]);
    poly(g,orange,[-4,1,-2,-3,0,-4,2,-3,4,1]);
    g.fillStyle=sun;g.fillRect(-2,-2,2,2);g.fillRect(-1,1,2,1.6);g.restore();
  }
  g.restore();
}
X.kind('chainring',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=phase(a,v),small=M.compact(v),d=a.end?v.gclk-a.end.at:0;
  var k=a.end?(v.calmN?1:ramp(d/.34)):0;
  if(k<1){
    track(g,a);
    place(g,b.x-15*k,b.y+5*k,b.turn+.45*k,b.z*(1-.27*k));
    g.globalAlpha*=1-k;
    if(!small){
      var len=a.steps.length?19:42;
      stroke(g,-30,0,-30-len,-4,1,4,a.big?green:rust,a.big?mint:sun);
      if(!a.steps.length){
        poly(g,'#ffda5a55',[0,-17,21,-22,21,-9,0,-13]);
        stroke(g,0,-15,19,-15,0,3,gold,white);
      }
      stroke(g,-27,-10,-27-len*.6,-12,1,2,chrome,white);
    }
    chassis(g,b.r,a.big,small);
    g.restore();g.restore();

    var x=a.x+a.s*(b.x*cos(a.ang)-b.y*sin(a.ang)),y=a.y+b.x*sin(a.ang)+b.y*cos(a.ang);
    x+=k*((a.land?a.land[0]:a.x)+a.s*7-x);y+=k*((a.land?a.land[1]:a.y)-y);
    place(g,x+a.s*20*sin(pi*k),y-14*sin(pi*k),0,b.z-.27*k);
    g.scale(a.s,1);g.globalAlpha*=1-k*k;
    wheel(g,b.r+k*7,a.big,small);g.restore();
  }
  impact(g,a,v,d);
}});

function brace(g,a,w,v,front){
  if(!front)return;
  var still=v.calmN;
  var hit=!still&&w.react&&w.react.kind==='block'&&w.react;
  var block=hit?1-ramp((v.time-hit.at)/.26):0;
  var step=!still&&w.t<1?sin(pi*w.t):0,j=!still&&w.lunge?sin(pi*w.lunge.t):0;
  var t=still?1:out((v.gclk-a.end.at)/.35);
  var angle=block?Math.atan2(-hit.y,-hit.x*(w.u.face<0?-1:1)):0;
  place(g,0,-5,angle*block,1);
  place(g,7+2*block+3*j,-step,0,.43+.11*block);
  g.scale(.8-.34*step+.16*j,1);g.globalAlpha*=.38+.62*t;
  wheel(g,step*2+block*1.4+j,a.big,true,a.shd.p/a.full);
  if(block)spark(g,12,0,12*block);
  g.restore();g.restore();
}
M.solo.mumen={floor:1,delay:.16,span:.84,
  scene:function(g,p){
    var a=p.freewheel;if(!a||a.cut||a.end)return;
    track(g,a);stroke(g,0,15,a.len,15,0,2,brick,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.freewheel,w=a&&v.vu[a.id];
    if(!a||a.cut||!a.end||!a.shd||!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==a.shd||a.shd.t<=0||a.shd.p<=0)return;

    var fold=ramp((t-.5)/.5),side=w.u.face<0?-1:1;
    place(g,w.x*16+8+7*side,w.y*16+11,0,1);
    g.scale(side,1);g.globalAlpha*=1-fold*fold;
    for(var i=0;i<5;i++){
      var lock=out((t-i*.043)/.32),r=7+4*(1-lock)-fold,ang=(i-2)*.49-.3*(1-lock);
      if(lock<=0)continue;
      place(g,0,0,ang,1);g.translate(r,0);g.globalAlpha*=lock;
      poly(g,tire,[-1,-1.6,1,-2,3,-1,2,1.5,-1,2]);
      poly(g,i===2?gold:chrome,[0,-1.4,1,-1.6,2,-.9,1,1.1,-.5,1.3]);
      if(lock>.82)stroke(g,1,-1,1.5,.5,0,.85,green,mint);
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI;
var ink='#15132b',slate='#383257',indigo='#513a83',iris='#9364cb',lilac='#d1a6f4',ice='#f9efff',steel='#8194c1';
function strike(c,events,i){
  var a=c.nightfold,ids=events[i].ids||[];
  a.end=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0&&!w.u.veil)
      a.hits.push([w.x*16+8,w.y*16+12]);
    if(e.t!=='buff'||!(e.p>0)||w.u.side!==c.u.side)continue;
    if(e.s==='shd')M.ward(c,w,e,fold);
    if(e.s==='ctr'&&e.id===a.id&&w.u.buffs.ctr&&w.u.buffs.ctr.p===e.p)M.wear(c,'ctr',brace);
  }
  c.boom('quakeHit').sfx('magic').light(c.ux,c.uy,a.big?70:53,iris,.72,.46);
  if(a.hits.length)c.shake(a.big?.4:.3).stop(.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('saturn',big),{guest:'saturn',tier:big?5:4,own:1,
    motion:big?'두 날을 포개 궤도를 유리벽으로 세우기':'낫을 꽂아 유리벽 접어 두르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.54:.33).castPose(lilac).sfx('dark');
      var a=M.bindCast(c,'nightfold',strike,{big:big,x:c.ux*16+8,y:c.uy*16+14,wind:c.e.dur,hits:[]});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('nightGlass',{a:a,dur:a.wind+.98});c.fx('nightEdge',{a:a,dur:a.wind+.56});
      }
    },cancel:M.cancelCast
  });
});

function blade(g,big,open){
  poly(g,ink,[-10,0,-8,-1,10,-1,12,0,10,1,-8,1]);
  poly(g,steel,[-8,-.5,9,-.6,9,0,-7,.5]);g.fillStyle='#a36d79';g.fillRect(5,-1,2,2);
  poly(g,ink,[6,-1,11,-4,16,-4,22,-2,26,2,21,1,16,1,11,3,8,2,9,0]);
  poly(g,indigo,[8,-1,12,-3,16,-3.4,21,-2,25,1,17,0,11,2,10,0]);
  poly(g,lilac,[9,-1,12,-3,17,-3,22,-1,25,1,19,-1,13,-1]);
  poly(g,ice,[11,-3,16,-3.6,21,-2,25,1,20,-1.5,16,-2,12,-2]);
  if(big){
    place(g,9,0,(1-open)*-.88,1);
    poly(g,ink,[-2,0,3,1,9,7,10,12,6,8,0,5,-2,2]);
    poly(g,iris,[-1,1,3,2,8,7,9,10,5,6,0,4]);
    poly(g,ice,[0,4,5,6,9,10,5,7]);g.restore();
  }
  poly(g,iris,[6,0,9,-3,12,0,9,2]);oval(g,9,-.4,1,1,ice);
}
function brace(g,a,w,v,front){
  if(front)return;
  var r=w.attire.riposte,dt=r&&!v.calmN?v.gclk-r.at:1;
  var kick=dt<.34?1-ramp(dt/.34):0,lean=v.calmN?0:w.lunge?.31*Math.sin(pi*sat(w.lunge.t)):0;
  var face=w.u.face<0?-1:1,d=-1.27+lean;
  if(kick){

    var turn=Math.atan2(r.dy,r.dx*face)-d;
    d+=Math.atan2(Math.sin(turn),Math.cos(turn))*kick;
  }
  var set=v.calmN?1:out((v.gclk-a.end)/.34);
  var size=(a.big?.85:.73)+kick*.21+(a.big?.95:.62)*(1-set);
  place(g,5,-6-(size*9-6)*(1-set),-pi*.5+(d+pi*.5)*set,size);
  if(kick>.01)stroke(g,3,-2,25,0,-16*kick,5*kick,iris,ice);
  blade(g,a.big,1);g.restore();
}
function fold(g,a,w,v){
  var r=w.vow,p=r.shd.p/r.full,dt=v.gclk-a.end;
  var tuck=v.calmN?1:out(dt/.46),block=v.calmN||r.block==null?0:1-ramp((v.gclk-r.block)/.29);
  place(g,6+4*(1-tuck)-2*block,-6,block*.38,1);
  for(var s=-1;s<=1;s+=2){
    if(p<.45&&s<0)continue;
    place(g,0,0,-s*(1-tuck)*.62,.78+p*.26);g.scale(1,s);
    poly(g,ink,[-2,0,-1,-5,2,-6,4,-2,3,1]);
    poly(g,block>.3?ice:iris,[-1,0,0,-4,2,-5,3,-1]);
    poly(g,lilac,[0,0,2,-5,3,-2]);g.restore();
  }
  g.fillStyle=a.big?ice:steel;g.fillRect(-2,-1,5,1);g.restore();
}

function glass(g,r,h,n,turn){
  for(var i=0;i<n;i++){
    var t=i*2*pi/n+turn,b=t+5.98/n,x=r*Math.cos(t),y=r*.56*Math.sin(t);
    var u=r*Math.cos(b),v=r*.56*Math.sin(b),lift=h*(.83+.17*Math.cos(t*4));
    if(h>1){
      g.save();g.globalAlpha*=.61;
      poly(g,i%2?indigo:slate,[x,y,u,v,u*.88,v-lift,x*.87,y-lift]);
      poly(g,i%2?iris:steel,[x,y,u*.88,v-lift,x*.87,y-lift]);
      var mid=(x+u)*.44,cap=(y+v)*.5-lift;
      poly(g,indigo,[u,v,mid,cap+lift*.44,x,y]);
      poly(g,lilac,[x*.87,y-lift,mid,cap+lift*.34,mid,cap+lift*.15,u*.88,v-lift]);
      g.restore();
      stroke(g,x,y,x*.87,y-lift,-1,1.3,lilac,ice);
    }
    stroke(g,x*.87,y-lift,u*.88,v-lift,1,1.9,lilac,ice);
  }
}
X.kind('nightGlass',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),wind=v.calmN?.63:sat((v.gclk-a.at)/a.wind);
  var t=a.end==null?-1:v.gclk-a.end,q=t<0?0:v.calmN?.35:sat(t/.83);
  var r=t<0?12+32*(1-wind):12+(a.big?46:34)*out(q*2.65),h=out(q*5)*(1-ramp((q-.38)/.58));
  place(g,a.x,a.y,0,1);g.globalAlpha*=t<0?.22+wind*.63:1-ramp((t-.48)/.39);
  g.save();g.globalAlpha*=.64;oval(g,0,0,r,r*.57,ink);g.restore();
  glass(g,r,h*(a.big?32:23),small?8:a.big?16:12,wind*.93+.36*q);
  if(a.big&&!small){
    place(g,0,-4,-.31,1);
    g.beginPath();g.ellipse(0,0,r+9,r*.38,0,0,pi*2);g.strokeStyle=lilac;g.lineWidth=1.4;g.stroke();
    var z=wind*5+q*1.83;
    oval(g,(r+9)*Math.cos(z),r*.38*Math.sin(z),3,3,ice);g.restore();
  }
  g.restore();
}});
X.kind('nightEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var t=a.end==null?-1:v.gclk-a.end;
  if(t<0){
    var u=v.calmN?.66:sat((v.gclk-a.at)/a.wind),drop=ramp((u-.7)/.3),lift=Math.sin(pi*u);
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    var size=(a.big?1.8:1.35)*(.71+.29*out(3*u));
    place(g,5,-9*size-11*lift,-.48-1.58*ramp(u*1.63)+.49*drop,size);
    if(!M.compact(v))stroke(g,9,0,5,9+3*lift,-7,2,iris,lilac);
    blade(g,a.big,ramp((u-.23)*2));g.restore();g.restore();return;
  }
  if(t>.48)return;
  var q=v.calmN?.5:out(t/.47);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];place(g,h[0],h[1],0,1);g.globalAlpha*=1-ramp(t/.47);
    stroke(g,-5,2,4+q*3,-8-q*14,5,4,iris,ice);
    if(a.big)stroke(g,7,0,-6,-9-q*9,-3,3,lilac,ice);
    g.restore();
  }
}});
M.solo.saturn={floor:1,delay:.08,span:.74,
  scene:function(g,p){
    var a=p.nightfold;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y+4,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,s*(22-16*p.h),0,s*3,0,8,2.6,iris,ice);
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.nightfold;if(!a||a.cut||a.end==null)return;

    place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.53)/.47);
    for(var i=0;i<10;i++){
      var z=i*pi/5,r=24+40*out(t),y=4*t*(1-t)*(i%2?21:32);
      place(g,r*Math.cos(z),r*.58*Math.sin(z)-y,z+t*1.8,1);
      poly(g,iris,[-7,0,0,-2,4,1,1,3]);poly(g,ice,[-7,0,0,-2,2,0]);g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,sat=D.stellar.brush.sat;
var ramp=P.ramp,out=P.out,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0b0c24',navy='#1b2443',slate='#435786',silver='#b1d1ee',blue='#2473bf',ice='#65edff',white='#fffcf2';
var wine='#941341',red='#ff2953',copper='#bd572b',gold='#ffb643',sun='#fff2a7';
function block(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,z,c){
  place(g,x,y,-.21,z);
  poly(g,c,[-13,0,-2,-2,0,-12,2,-2,13,0,2,2,0,12,-2,2]);
  poly(g,white,[-9,0,-1,-1,0,-8,1,-1,9,0,1,1,0,8,-1,1]);g.restore();
}

function read(c,events,i){
  var a=c.glass,v=c.V,e=events[i],tid=e.ids[0];
  a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var u=w.u;
    if(u.side===c.u.side){
      if(a.big&&h.t==='buff'&&h.s==='def'&&h.p===a.guard&&u.buffs.def&&u.buffs.def.p===h.p&&!u.dead){
        a.friends.push(h.id);
        M.clasp(c,w,'buffs','def',coat);
      }
      continue;
    }
    if(h.id!==tid)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      a.hit={x:w.x*16+8,y:w.y*16+7};
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain=-h.v;
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&u.buffs.atk&&u.buffs.atk.p===h.p)M.clasp(c,w,'buffs','atk',splint);
    if(h.t==='status'&&h.s==='mark'){
      var mark=u.st.mark;
      if(mark&&mark.p===a.power&&(!c.ally||mark.by===a.id))M.clasp(c,w,'st','mark',cross);
    }
  }
  if(!a.hit)return;
  c.boom('iceBreak').shake(a.big?.34:.23).stop(a.big?.084:.062);
  if(!c.calm)c.light((a.hit.x-8)/16,(a.hit.y-7)/16,a.big?42:30,ice,.71,.22);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('akai',big),{guest:'akai',tier:big?5:4,own:1,
    motion:big?'달빛을 모아 쏘고 은빛 방패 펼치기':'조준경을 좁혀 은빛 탄환 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      var span=c.e.dur,mark=c.S.eff.find(function(h){return h.s==='mark';});
      var def=c.S.eff.find(function(h){return h.s==='def';});
      c.dim(span+.19).castPose(ice).sfx('ready');
      var a=M.bindCast(c,'glass',read,{big:big,tid:M.castTarget(c),from:hand(c),s:c.dx<0?-1:1,
        x:c.cx*16+8,y:c.cy*16+7,span:span,go:span-(big?.29:.22),
        power:mark.p,guard:def&&def.p,friends:[],drain:0});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.at(a.go-.14,function(){if(!a.cut&&a.end==null)c.sfx('tellTick');});
      c.at(a.go,function(){
        if(a.cut||a.end!=null)return;
        a.from=hand(c);a.fired=true;
        c.boom(big?'thunder':'iceShot').shake(.12);
      });
      c.fx('glassDusk',{a:a,dur:span+.78});
      c.fx('glassBolt',{a:a,dur:span+.97});
    },cancel:M.cancelCast
  });
});
function hand(c){return {x:(c.v?c.v.x:c.ux)*16+8,y:(c.v?c.v.y:c.uy)*16+8};}

function aim(a,v){
  var w=v.vu[a.tid],u=v.vu[a.id];
  if(!a.hit&&a.tid&&(!w||w.gone||w.u.dead||w.u.veil))return;
  var x=a.hit?a.hit.x:w?w.x*16+8:a.x,y=a.hit?a.hit.y:w?w.y*16+7:a.y;
  var ox=a.fired||a.end!=null||!u?a.from.x:u.x*16+8,oy=a.fired||a.end!=null||!u?a.from.y:u.y*16+8;
  var dx=x-ox,dy=y-oy;
  return {x:x,y:y,ox:ox,oy:oy,r:Math.atan2(dy,dx),len:Math.sqrt(dx*dx+dy*dy),s:dx<0?-1:dx>0?1:a.s};
}

function moon(g,a,h,t,small,still){
  var u=still?.85:ramp(t/a.go),z=small?.63:.79+.19*u;
  place(g,h.ox+h.s*6,h.oy-39,0,z);
  if(!small){
    for(var k=-1;k<=1;k+=2){
      stroke(g,-33,8*k,33,8*k,k*35,3,blue,ice);
      star(g,k*18,-17,.52,sun);
    }
  }
  oval(g,0,0,24,24,ink);oval(g,0,0,23,23,blue);oval(g,0,0,22,22,sun);
  g.beginPath();g.arc(0,0,22,0,2*pi);g.clip();
  oval(g,3,-4,21,21,white);
  oval(g,11,-12,4,3,sun);oval(g,5,-15,2,1,sun);
  stroke(g,21,-7,2-17*u,-4,-1,3,silver,white);
  stroke(g,-22,-13,-14+11*u,-12,-2,2,slate,ice);
  for(var i=-4;i<=4;i++){
    var x=i*6-3,y=12-Math.round(11*Math.abs(sin(i*7+1)))-Math.round(6*u);
    block(g,slate,x+3,y+4,7,24);block(g,navy,x,y+2,6,26);
    if(i===-1){block(g,navy,x+1,y-6,4,10);block(g,ink,x+2,y-12,1,8);block(g,red,x+2,y-12,1,2);}
    if(!small)for(var j=0;j<4;j++)block(g,(j+i)%3?silver:gold,x+1+(j%2)*2,y+4+j*4,1,2);
  }
  poly(g,ink,[-23,10,-16,12,-4,10,6,18,24,10,24,24,-23,24]);
  g.restore();
}

function barrel(g,a,q,k,small){
  var metal=a.big?gold:silver;
  block(g,ink,1,-3,28,6);block(g,slate,3,-2,26,3);block(g,white,12,-2,18,1);
  block(g,ink,23,-4,6,8);block(g,metal,24,-3,4,2);block(g,blue,24,0,4,2);
  block(g,ink,29,-3,3,6);block(g,metal,30,-2,1,4);
  poly(g,ink,[-19,-4,12,-5,20,-3,18,3,9,4,9,10,4,10,3,4,-3,4,-6,10,-11,10,-9,4,-19,7]);
  poly(g,slate,[-18,-3,10,-4,18,-2,16,1,-9,1,-18,5]);
  poly(g,metal,[-18,-2,10,-4,17,-2,-10,0,-18,3]);
  block(g,ink,-6,-7,3,5);block(g,ink,4,-7,3,5);
  block(g,ink,-10,-12,21,6);block(g,slate,-9,-11,18,4);block(g,white,-7,-11,12,1);
  block(g,ink,6,-14,7,10);block(g,metal,7,-13,2,8);block(g,blue,10,-13,2,8);block(g,ice,11,-12,1,4);
  block(g,ink,-11,-13,4,8);block(g,metal,-10,-12,2,5);
  block(g,ink,-6,-3,11,5);block(g,copper,-4-k*6,-2,8,3);block(g,sun,-4-k*6,-2,7,1);
  if(!small){
    for(var i=0;i<3;i++)block(g,ink,11+2*i,-1,1,3);
    block(g,blue,5,4,3,5);block(g,ice,6,4,1,4);
    if(a.big)poly(g,ice,[-18,6,-14,3,-6,2,-12,4]);
    star(g,12,-10,.18+q*.57,ice);
  }
}
X.kind('glassDusk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=t-a.go,h=aim(a,v),small=M.compact(v),still=v.calmN;
  if(!h||d>.73)return;
  g.save();
  g.globalAlpha*=1-ramp((d-.19)/.54);
  if(a.big)moon(g,a,h,t,small,still);
  var q=still?1:out((t+.04)/a.go),k=still?0:ramp(d/.06)*(1-ramp((d-.06)/.28));
  var z=Math.min(small?.81:1.17,h.len/53);
  place(g,h.ox,h.oy,h.r,z);
  g.scale(1,h.s);g.rotate((1-q)*.65-k*.15);
  g.translate(-k*6,0);
  barrel(g,a,q,k,small);
  g.restore();
  if(!small&&d>=0&&!still){
    var u=sat(d/.68);
    place(g,h.ox-h.s*34*u,h.oy-4-29*sin(pi*u)+11*u,u*13*h.s,1);
    block(g,ink,-5,-3,10,6);block(g,copper,-4,-2,8,4);block(g,sun,-4,-2,8,1);block(g,gold,-4,-2,1,4);
    g.restore();
  }
  g.restore();
}});

function scope(g,a,h,t,small,still){
  var u=still?1:ramp(t/(a.go-.07)),z=small?.68:1;
  var k=still?0:out((t-a.go)/.29),r=(a.big?20:17)+12*(1-u)+9*k;
  place(g,h.x,h.y,0,z);g.globalAlpha*=1-ramp((t-a.go)/.28);
  for(var i=0;i<4;i++){
    g.save();g.rotate(i*pi*.5);
    block(g,ink,6,-1,r-4,2);block(g,red,6,-.5,r-4,1);
    if(!small)for(var j=9;j<r-1;j+=5)block(g,sun,j,-1,1,2);
    g.rotate((1-u)*.65-k*.44+.785);
    g.translate(r,0);
    poly(g,ink,[-3,-8,0,-13,3,-10,5,-3,7,-3,7,3,5,3,3,10,0,13,-3,8,0,4,0,-4]);
    poly(g,a.big?gold:silver,[-1,-9,1,-10,4,-2,4,3,0,11,-1,8,1,3,1,-5]);
    block(g,ink,-2,-4,6,8);block(g,slate,-1,-3,4,6);block(g,ice,-1,-3,2,5);
    poly(g,red,[-9,0,-2,-3,-2,3]);block(g,white,-4,-1,2,2);
    if(!small&&a.big)star(g,1,-9,.36+u*.19,sun);
    g.restore();
  }
  block(g,red,-1,-1,2,2);g.restore();
}
function bullet(g,a,small){
  poly(g,ink,[-18,-5,-8,-5,0,-2,3,0,0,2,-8,5,-18,5]);
  poly(g,silver,[-17,-4,-8,-4,1,0,-9,3,-17,3]);
  poly(g,white,[-17,-3,-8,-4,-2,-1,-16,-1]);
  poly(g,blue,[-16,1,0,0,-9,4,-16,4]);
  block(g,a.big?gold:ice,-17,-4,3,8);
  if(!small)star(g,-6,-3,.41,a.big?sun:ice);
}
function shoot(g,a,h,t,small,still){
  var d=t-a.go,bar=Math.min(small?.81:1.17,h.len/53)*32;
  var u=still?1:sat(d/(a.span-a.go)),x=bar+(h.len-bar)*u;
  place(g,h.ox,h.oy,h.r,1);g.scale(1,h.s);
  if(d<0){
    block(g,red,bar,0,Math.max(0,h.len-bar-5),.7);
  }else{
    g.globalAlpha*=1-ramp((t-a.span)/.4);
    stroke(g,bar,0,x,0,0,a.big?8:4,blue,ice);
    stroke(g,bar,0,x,0,0,2,silver,white);
    if(!small&&!still){
      for(var s=-1;s<=1;s+=2){
        stroke(g,bar-4,0,x-5,0,s*(12+u*5),3,a.big?copper:blue,a.big?gold:ice);
        if(a.big)stroke(g,bar-13,0,x,0,s*29,2,blue,white);
      }
      star(g,bar,0,(1-ramp(d/.29))*1.45,gold);
    }
    if(a.end==null&&!still){
      place(g,x,0,0,small?.56:.84);bullet(g,a,small);g.restore();
    }
  }
  g.restore();
}

function fracture(g,a,h,d,small,still){
  if(d>.91)return;
  var t=still?.3:sat(d/.91),u=out(t*1.68),n=small?5:a.big?15:10;
  place(g,h.x,h.y,h.r,1);g.scale(1,h.s);g.globalAlpha*=1-ramp((d-.24)/.65);
  var reach=(a.big?48:35)*u;
  if(!small){
    for(var s=-1;s<=1;s+=2){
      stroke(g,-15,s*3,reach,s*(8+12*u),s*5,5*(1-t),blue,ice);
      stroke(g,-2,0,reach*.92,s*(11+12*u),s*4,2*(1-t),silver,white);
    }
  }
  stroke(g,-13,0,reach,0,0,15*(1-u),blue,white);
  star(g,0,0,(a.big?2.31:1.74)*(1-u),ice);
  for(var i=0;i<n;i++){
    var r=i*2.41,b=4+u*(13+13*Math.abs(sin(i*8))),k=(1-t)*(small?.74:1);
    var x=cos(r)*b+13*u,y=sin(r)*b+(still?0:17*t*t);
    if(!small)stroke(g,x*.3,y*.3,x,y,2,1.57*k,blue,white);
    place(g,x,y,r+t*3,k);
    poly(g,ink,[-5,-3,5,0,-3,4]);poly(g,i%3?ice:a.big?gold:silver,[-4,-2,4,0,-2,3]);
    poly(g,white,[-4,-2,4,0,-1,0]);g.restore();
  }
  g.restore();
  if(a.drain){
    place(g,h.x,h.y+10+(still?0:17*t),0,1);
    g.globalAlpha*=1-ramp((d-.19)/.42);
    for(var j=0;j<Math.min(5,Math.ceil(a.drain/10));j++){
      block(g,wine,-8+4*j,j%2,3,4);block(g,red,-8+4*j,j%2,3,2);
    }
    g.restore();
  }
}
X.kind('glassBolt',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,h=aim(a,v),small=M.compact(v),still=v.calmN;
  if(!h)return;
  if(a.end==null&&t<a.go+.28)scope(g,a,h,t,small,still);
  if(t<a.span+.4&&(a.end==null||a.hit))shoot(g,a,h,t,small,still);
  if(a.hit)fracture(g,a,h,v.gclk-a.end,small,still);
}});
function cross(g,a){
  block(g,ink,-9,-10,6,6);block(g,red,-9,-8,6,2);block(g,red,-7,-10,2,6);
  block(g,a.big?sun:white,-7,-8,2,2);
}
function splint(g){
  poly(g,ink,[2,-4,6,-2,10,-4,10,-1,6,3,2,-1]);
  poly(g,red,[3,-3,6,-1,9,-3,9,-1,6,2,3,-1]);
}
function plate(g,z){
  place(g,0,0,0,z);
  poly(g,ink,[-7,-6,0,-9,7,-6,6,3,0,8,-6,3]);
  poly(g,gold,[-6,-5,0,-7,6,-5,5,2,0,6,-5,2]);
  poly(g,blue,[-4,-4,0,-6,4,-4,3,2,0,5,-3,2]);
  poly(g,ice,[0,-6,4,-4,3,2,0,5]);block(g,white,-1,-4,2,6);g.restore();
}
function coat(g){g.translate(6,-2);plate(g,.56);}
M.solo.akai={floor:0,delay:.02,span:.86,
  scene:function(g,p){
    var a=p.glass;if(!a||a.cut||a.end!=null)return;
    for(var j=-1;j<=1;j+=2)stroke(g,a.from.x-21*a.s,a.from.y+j*11,a.from.x,a.from.y+j*8,7*j,3,slate,silver);
  },
  draw:function(g,p,t,v){
    var a=p.glass;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.friends.length;i++){
      var w=v.vu[a.friends[i]],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var x=w.x*16+8,y=w.y*16+7,k=v.calmN?.72:out(t*1.42);
      place(g,x+11*a.s,y+11-15*k,0,1);
      g.globalAlpha*=1-ramp((t-.62)/.38);plate(g,.59+.79*(1-k));
      if(!M.compact(v))star(g,4,-5,.58*sin(pi*t),ice);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#15172e',dark='#1a2d65',blue='#1857c1',sky='#33bafa',silver='#829cc6',ice='#a9eeff',white='#fffff3';
var copper='#974027',amber='#f3801c',gold='#ffd055',sun='#fff5a2',red='#ed2446';
function read(c,ev,i){
  var v=c.V,a=c.steelVow,ids=ev[i].ids||[];
  a.end=v.gclk;
  while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];
    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g&&e.ids)a.call=e.ids.slice();
    if(!w||w.gone)continue;
    if(e.t==='hit'&&e.v>0&&e.by===a.id&&e.type!=='reflect'&&!w.u.veil&&ids.indexOf(e.id)>=0)
      a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});

    if(e.t!=='buff'||e.s!=='shd'||e.p<=0||w.u.side!==c.u.side)continue;
    if(M.ward(c,w,e,guard))a.allies.push(e.id);
  }
  if(a.hits.length)c.boom('shieldSlam').sfx('slash').shake(a.big?.39:.24).stop(a.big?.063:.038);
  if(a.allies.length)c.sfx('shieldUp');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('brienne',big),{guest:'brienne',own:1,tier:big?5:4,
    motion:big?'칼을 휘두르고 방패를 열어 동료 감싸기':'방패를 꽂고 둘레를 한 번에 베기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.79:.36).castPose(ice).sfx('guard');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1,left=x-v.cam.x,right=v.W/v.k-left;
      if((s<0?left:right)<70)s=-s;
      var a=M.bindCast(c,'steelVow',read,{x:x,y:y,s:s,big:big,span:c.e.dur,hits:[],allies:[],call:[],
        reach:Math.min(47,Math.max(18,(s>0?right:left)-22))});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('vowSteel',{a:a,dur:c.e.dur+1.21});
        c.fx('vowEdge',{a:a,dur:c.e.dur+.95});
      }
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,white,[0,-1,.14,-.15,.82,0,.12,.15,0,1,-.14,.15,-.82,0,-.14,-.15]);g.restore();
}

function half(g,big,lit){
  poly(g,ink,[-1,-23,6,-19,13,-19,14,-16,17,-15,16,1,13,1,13,7,10,7,10,11,0,21,-1,20]);
  poly(g,silver,[0,-21,6,-17,12,-17,13,-14,15,-14,14,-1,11,-1,11,6,8,6,8,10,0,19]);
  poly(g,lit?ice:blue,[0,-18,7,-15,13,-14,12,-3,10,-2,9,5,0,16]);
  poly(g,lit?blue:dark,[0,-18,6,-15,12,-14,11,-4,8,-4,8,3,0,13]);
  poly(g,lit?sky:blue,[0,-17,9,-13,5,-9,7,-5,0,10]);
  poly(g,ink,[0,10,7,3,12,2,10,6,7,6,0,16]);
  poly(g,big?gold:ice,[0,11,6,5,10,4,6,7,0,15]);
  poly(g,white,[0,-21,6,-18,12,-18,13,-15,10,-16,6,-16]);
  poly(g,lit?white:ice,[0,-10,8,-13,7,-9,6,-6,9,-8,8,-5,0,1]);
  if(big){
    poly(g,ink,[8,-15,16,-22,18,-22,17,-13,13,-11]);
    poly(g,amber,[10,-15,17,-21,15,-13]);
    poly(g,sun,[10,-15,17,-21,14,-16]);
  }
  g.fillStyle=ink;g.fillRect(11,-12,3,3);g.fillRect(10,-1,3,3);
  g.fillStyle=gold;g.fillRect(11,-12,2,2);g.fillRect(10,-1,2,2);
  g.fillStyle=white;g.fillRect(11,-12,1,1);g.fillRect(10,-1,1,1);
}
function boss(g,big){
  poly(g,ink,[-7,-1,-7,-6,0,-12,7,-6,7,-1,0,7]);
  poly(g,copper,[-6,-2,-6,-5,0,-10,6,-5,6,-2,0,5]);
  poly(g,gold,[-6,-2,-6,-5,0,-10,6,-5,1,-1,0,5]);
  poly(g,sun,[-6,-4,0,-10,5,-5,0,-8]);
  poly(g,ink,[-4,-4,0,-8,4,-4,0,2]);
  poly(g,big?red:amber,[-3,-4,0,-7,3,-4,0,0]);
  poly(g,white,[-3,-4,0,-7,1,-4,-1,-3]);
}
function sword(g,big,small){
  poly(g,ink,[-12,0,-9,-3,3,-2,5,-5,28,-4,38,0,28,4,5,5,3,2,-9,3]);
  poly(g,silver,[5,0,6,-4,27,-3,36,0,27,3,6,4]);
  poly(g,white,[6,-4,27,-3,36,0,6,0]);
  poly(g,ice,[5,3,26,2,36,0,27,3,6,4]);
  poly(g,big?red:blue,[7,0,11,-2,28,0,11,2]);
  poly(g,ink,[-1,-2,1,-9,6,-11,4,-4,6,0,4,4,6,11,1,9,-1,2]);
  poly(g,gold,[-1,0,2,-8,5,-10,3,-4,5,0,3,4,5,10,2,8]);
  g.fillStyle=copper;g.fillRect(-9,-1,8,2);
  g.fillStyle=gold;g.fillRect(-10,-2,3,4);g.fillRect(-5,-1,1,2);
  if(!small)glint(g,27,-2,4);
}
function member(v,a,id){
  var w=v.vu[id],r=w&&M.worn(v,w,'vow');
  return r&&r.a===a?w:null;
}
function origin(g,a){
  g.save();g.translate(a.x,a.y);g.scale(a.s,1);
}

X.kind('vowSteel',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,hit=a.end!=null,t=hit?v.gclk-a.end:0;
  var q=hit?1:still?.75:ramp((v.gclk-a.at)/a.span);
  var fold=a.big&&!still?ramp((t-.32)/.31):0,fade=1-ramp((t-(a.big?.81:.54))/.33);
  if(!fade)return;
  origin(g,a);g.globalAlpha*=fade;
  var x=18+(a.reach-18)*q,y=2-24*(1-q),z=small?.67:a.big?1.15:1;
  if(hit){
    var crack=still?.62:out(t/.23);
    for(var i=-1;i<=1;i+=2){
      g.save();g.translate(x,2+19*z);g.scale(i,1);
      poly(g,ink,[0,0,6,-4,11,-2,8,-1,16,0,22*crack,4,12,2,10,4,5,1,2,3]);
      poly(g,silver,[0,0,6,-3,8,-2,5,0,13,1,10,2]);
      stroke(g,0,0,18*crack,2,-1,1.5,blue,ice);
      if(!small&&t<.42){
        var h=sin(pi*t/.42);
        place(g,5+15*t,-14*h,t*8,.4+h*.6);
        poly(g,ink,[-3,1,0,-4,4,-1,1,3]);poly(g,silver,[-2,1,0,-3,2,-1]);g.restore();
      }
      g.restore();
    }
  }
  place(g,x,y,-.28*(1-q),z);
  if(fold)poly(g,copper,[-8,-3,0,-14,8,-3,0,13]);
  for(var s=-1;s<=1;s+=2){
    place(g,4.5*s*fold,0,.17*s*fold,1);g.scale(s,1);
    half(g,a.big,s===-1);g.restore();
  }
  boss(g,a.big);
  if(!small)glint(g,-2,-6,3+6*sin(pi*fold));
  g.restore();g.restore();
}});

function turn(g,a,t,q,small,still){
  var k=still?.32:1-Math.pow(1-sat(t/.54),1.7),angle=-2.25+1.64*q+k*5.22;
  var rest=still?0:ramp((t-.39)/.22),s=small?.68:.91;
  place(g,7+(a.reach-17)*rest,6+4*rest,0,s);
  if(!small&&q>=1&&k<1){
    var c=a.big?red:blue;
    for(var j=0;j<3;j++){
      var r=38-j*4,span=(1-k*.7)*(1.71-j*.32);
      g.beginPath();g.arc(0,0,r,angle-span,angle);
      for(var i=0;i<=9;i++){
        var u=i/9,h=angle-u*span,r2=r-(4-j)*(1-u);
        g.lineTo(r2*cos(h),r2*sin(h));
      }
      g.closePath();g.fillStyle=j===0?ice:j===1?c:white;g.fill();
    }
    glint(g,36*cos(angle-span*.49),36*sin(angle-span*.49),4);
  }
  g.rotate(angle);sword(g,a.big,small);g.restore();
}
X.kind('vowEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,hit=a.end!=null,t=hit?v.gclk-a.end:0;
  var q=hit?1:still?.75:ramp((v.gclk-a.at)/a.span);
  origin(g,a);g.globalAlpha*=1-ramp((t-.55)/.28);
  turn(g,a,t,q,small,still);g.restore();
  if(!hit)return;
  var k=still?.25:out(t/.31),j;
  if(t<.31)for(j=0;j<a.hits.length;j++){
    var m=a.hits[j];
    place(g,m.x,m.y,Math.atan2(m.y-a.y,m.x-a.x),small?.5:.65);
    g.globalAlpha*=1-t/.31;
    poly(g,ink,[-3,4,1,-7,16+7*k,-12,6,0,8,3,-5,8]);
    poly(g,a.big?red:blue,[-2,3,2,-6,15+7*k,-11,4,0,6,2,-4,6]);
    poly(g,white,[-2,3,3,-5,15+7*k,-11]);
    glint(g,3,-2,6);g.restore();
  }

  if(t>.82||t<.08)return;
  for(j=0;j<a.call.length;j++){
    var w=v.vu[a.call[j]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    place(g,w.x*16+8,w.y*16+14,Math.atan2(a.y-8-w.y*16,a.x-8-w.x*16),small?.5:.62);
    g.globalAlpha*=1-ramp((t-.52)/.3);
    poly(g,ink,[-5,-5,1,-6,8,0,1,6,-5,5,-1,0]);
    poly(g,red,[-4,-4,1,-4,6,0,1,4,-4,4,1,0]);
    poly(g,sun,[3,-2,6,0,3,2]);g.restore();
  }
}});

function guard(g,a,w,v){
  var r=w.vow,still=v.calmN,k=sat(r.shd.p/r.full);
  var b=!still&&r.block!=null?1-ramp((v.gclk-r.block-.035)/.26):0;
  var step=!still&&w.t<1?sin(pi*w.t):0,h=!still&&w.lunge?sin(pi*w.lunge.t):0;
  var react=b&&w.react&&w.react.kind==='block'&&w.react;
  var dir=react?Math.atan2(-react.y,-react.x*(w.u.face<0?-1:1)):0;
  place(g,0,-6,dir*b,1);
  place(g,7+2*b-step,2*h,-.13+.32*step+.64*h,1+.35*b);
  g.scale(.87-.29*step,.89);
  poly(g,ink,[-5,-6,0,-8,5,-6,5,2,0,8,-5,2]);
  poly(g,a.big?gold:ice,[-4,-5,0,-7,4,-5,4,2,0,6,-4,2]);
  poly(g,dark,[-3,-4,0,-5,3,-4,3,1,0,5,-3,1]);
  poly(g,b?white:sky,[-3,2-6*k,0,1-6*k,3,2-6*k,0,5]);
  poly(g,a.big?red:gold,[-2,-1,0,-3,2,-1,0,1]);
  if(b)glint(g,4,-1,b*7);g.restore();g.restore();
}
M.solo.brienne={floor:1,delay:.22,span:.92,
  scene:function(g,p){
    var a=p.steelVow;if(!a||a.cut||a.end!=null)return;
    origin(g,a);stroke(g,1,6,a.reach,22,-7,3,blue,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.steelVow;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.allies.length;i++){
      var w=member(v,a,a.allies[i]);if(!w)continue;
      var q=ramp((t-.035*(i%4))/.72),k=sin(pi*q);
      var x=a.x+a.s*a.reach,y=a.y-1,tx=w.x*16+8,ty=w.y*16+13;
      var bend=(ty<y?-1:1)*(9+Math.abs(tx-x)*.22);
      stroke(g,x,y,tx,ty,2*bend,5,blue,ice);
      if(!M.compact(v)){
        place(g,x+(tx-x)*q,y+(ty-y)*q+k*bend,k*a.s,.49+.28*k);
        boss(g,true);glint(g,-2,-6,4+4*k);g.restore();
      }
      if(q>.65){
        place(g,tx,ty,0,q);
        poly(g,ink,[-13,-3,-6,-2,0,3,6,-2,13,-3,6,4,0,7,-6,4]);
        poly(g,gold,[-11,-2,-6,-1,0,4,6,-1,11,-2,0,6]);g.restore();
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#24132e',wine='#7a214c',berry='#be286c',pink='#ff569b',blush='#ffd1e0';
var brass='#a24c27',gold='#ffb53f',cream='#fff1ad',white='#fffef6',steel='#6e5382';
var colors=[pink,'#ffb943','#68ffd4','#65caff','#d898ff'];
function read(c,events,i){
  var a=c.loom,v=c.V,e=events[i],b={at:v.gclk,x:e.from[0]*16+8,y:e.from[1]*16+8,hits:[],loss:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push({id:h.id,x:x,y:y,n:-h.v});
    if(w.u.dead)continue;
    if(h.t==='status'&&h.s==='slow'&&w.u.st.slow&&(!c.ally||w.u.st.slow.by===a.id)){
      M.clasp(c,w,'st','slow',bind);a.slow.push(h.id);
    }
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p){
      M.clasp(c,w,'buffs','def',fray);a.torn.push(h.id);
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('yoruCut').shake(a.big?.32:.2).stop(a.big?.07:.043);
    if(!c.calm)c.light(e.from[0],e.from[1],36,pink,.63,.32);
  }else if(e.t==='beat')c.sfx('dof_str');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('doflamingo',big),{guest:'doflamingo',tier:big?5:4,own:1,
    motion:big?'다섯 북에서 색실을 내려 베고 되감기':'분홍 실을 엮어 새장을 조이기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(blush).dim(c.e.dur+.21).sfx('dof_str');
      var a=M.bindCast(c,'loom',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,span:c.e.dur,
        plan:M.beatTimes(c.S),taps:[],slow:[],torn:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('loomFloor',{a:a,dur:a.span+.8});
        c.fx('h1_sha_doflamingo',{a:a,dur:a.span+.74});
      }
    },cancel:M.cancelCast
  });
});

function bind(g,a,w,v,front,spn,pose,step){
  var q=v.calmN?0:sin((step||0)*pi*.5);
  place(g,0,-1,0,1);
  poly(g,ink,[-7,-2,-1,-1,6,-3,7,0,2,1,-6,0]);
  poly(g,a.big?colors[2]:blush,[-6,-1.7,0,-.6,6,-2,6,-1,0,.6]);
  poly(g,berry,[-4,-1,-2,-3,0,-1,-2,1]);
  poly(g,pink,[-3,-1,-5,2+q,-8,2,-5,1]);
  g.restore();
}
function fray(g,a,w,v){
  var q=v.calmN||!w.hit||w.hit.t<=0?0:sin(w.hit.t*pi);
  place(g,4,-7,0,1);
  poly(g,ink,[-4,-2,0,-3,-1,0,3,-2,4,1,1,4,-2,2]);
  poly(g,gold,[-3,-2,-1,-2,-2,1,2,-1,0,2,-2,2]);
  for(var j=0;j<2;j++)stroke(g,-2,j,6+j*2+q*2,1+j*2-q,j?3:-4,1.6,berry,j?white:pink);
  g.restore();
}

function silk(g,x,y,tx,ty,h,k,col,w,small){
  g.beginPath();g.moveTo(x,y);
  g.bezierCurveTo(x+(tx-x)*.27+h,y+(ty-y)*.24+k,x+(tx-x)*.71+h,y+(ty-y)*.66+k,tx,ty);
  g.lineWidth=w+1.05;g.strokeStyle=wine;g.stroke();
  g.lineWidth=w;g.strokeStyle=col;g.stroke();
  if(!small&&w>=1.4){g.lineWidth=.55;g.strokeStyle=white;g.stroke();}
}

function shuttle(g,x,y,r,z,col,q,small){
  place(g,x,y,r,z);
  poly(g,ink,[-15,0,-10,-5,-6,-6,6,-6,10,-5,15,0,10,5,6,6,-6,6,-10,5]);
  poly(g,brass,[-13,0,-9,-4,9,-4,13,0,9,4,-9,4]);
  poly(g,gold,[-13,0,-9,-4,9,-4,13,0,9,-1,-9,-1]);
  poly(g,cream,[-12,0,-9,-4,-7,-4,-8,-2]);
  for(var i=-1;i<=1;i+=2){
    g.fillStyle=gold;g.fillRect(i*7-1,-5,2,10);
    poly(g,cream,[i*8,-4,i*6,-5,i*6,0,i*8,-1]);
    oval(g,10*i,0,1.1,1.35,ink);
  }
  poly(g,wine,[-6,-5,6,-5,6,5,-6,5]);
  poly(g,col,[-5,-4,5,-4,5,2,0,4,-5,3]);
  if(!small){
    for(i=0;i<3;i++){
      var d=-5+(i+q%1)*2.7;
      poly(g,blush,[d,3,d+1,-4,d+2,-4,d+.6,3]);
    }
  }
  poly(g,white,[-5,-3,4,-3,2,-1,-5,-2]);
  g.restore();
}
function pin(g,x,y,z,r,col){
  place(g,x,y,r,z);
  poly(g,ink,[0,2,-4,-10,-2,-20,2,-20,4,-10]);
  poly(g,steel,[0,0,-3,-11,-1,-19,1,-19,3,-11]);
  poly(g,white,[0,0,-3,-11,-1,-19,0,-19]);
  poly(g,col,[0,-3,0,-19,2,-12]);
  oval(g,0,-15,1,2.8,ink);g.restore();
}
function frame(a,v){
  var w=v.vu[a.id],b=a.end||a.taps[a.taps.length-1]||a;
  var x=!a.end&&w?w.x*16+8:b.x,y=!a.end&&w?w.y*16+8:b.y,still=v.calmN;
  var age=a.end?v.gclk-a.end.at:0,t=still?0:v.gclk-a.at;
  var top=Math.max(19,Math.min(40,y-v.cam.y-9));
  return {x:x,y:y,top:top,small:M.compact(v),still:still,t:t,d:age,
    open:still?1:out((t+.015)/(a.big?.23:.155)),reel:still?0:ramp((age-.093)/.46),
    pull:still?0:ramp((t-a.plan[a.big?4:2])/(a.span-a.plan[a.big?4:2]))};
}

function trap(g,a,f,front){
  var r=(49-14*f.pull)*(1-f.reel)*f.open,y=-f.top*f.open*(1-f.reel);
  var n=f.small?3:5,bias=(f.pull-.5)*.48;
  for(var i=0;i<n;i++){
    var u=(i+.5)/n*pi+(front?0:pi),x=cos(u+bias)*r,h=sin(u+bias)*r*.66;
    var side=i%2?1:-1,col=front?i%2?pink:blush:berry;
    var spread=x*.42+side*13*(1-f.pull);
    if(f.d>.075&&!f.still){
      var end=1-f.reel,xx=x+side*9,endY=y+(h-y)*end,tip=x*end+side*12*sin(f.reel*pi);
      silk(g,side*3,y,tip,endY,spread*end,-8*end,col,1.35,f.small);
      stroke(g,xx,h,xx+side*9*end,h+12*end,5,1.7*end,pink,white);
    }else{
      silk(g,side*3,y,x,h,spread,-8*f.open,col,1.5,f.small);
      if(!f.small&&i%2===0)silk(g,side*3,y,x,h,-spread*.34,6,pink,.7,true);
      if(front)pin(g,x,h,.55,-x*.009,pink);
    }
    if(i<n-1&&!f.reel){
      var z=u+pi/n;
      silk(g,x,h,r*cos(z+bias),r*.66*sin(z+bias),0,front?2:-2,col,1.4,f.small);
    }
  }
  if(front){
    var distance=11+24*(1-f.open)+3*sin(12*f.t);
    for(var s=-1;s<=1;s+=2){
      var q=f.open+f.pull-f.reel*2;
      shuttle(g,s*distance,y+4,-s*(.36+(1-f.open)*1.1),.79,s>0?pink:blush,q*2,f.small);
    }
    poly(g,ink,[-6,y,0,y-8,6,y,0,y+10]);
    poly(g,gold,[-4,y,0,y-6,4,y,0,y+8]);
    poly(g,white,[-2,y,0,y-4,2,y,0,y+4]);
  }
}

function loom(g,a,f,front){
  var span=(1-f.reel)*f.open,count=a.taps.length,t=f.t,i;
  var lift=-15*f.reel;

  if(front&&span>0){
    place(g,0,lift,0,span);
    poly(g,ink,[-52,-f.top+9,-34,-f.top+1,-21,-f.top-6,0,-f.top-9,21,-f.top-6,34,-f.top+1,52,-f.top+9,0,-f.top+2]);
    poly(g,brass,[-44,-f.top+6,-21,-f.top-5,0,-f.top-8,21,-f.top-5,44,-f.top+6,0,-f.top]);
    poly(g,gold,[-31,-f.top,-20,-f.top-5,0,-f.top-8,20,-f.top-5,31,-f.top,0,-f.top-6]);
    g.restore();
  }
  for(i=0;i<5;i++){
    var j=i-2,col=colors[i],p=j*21*span,k=lift-(f.top-2*j*j)*span;
    var cast=a.taps[i],cut=a.taps[i+5];
    var start=f.still?1:cast?out((t-(cast.at-a.at)+.03)/.17):.08;
    var u=f.still?0:cut?1:ramp((t-a.plan[i+5]+.126)/.126);
    var needleX=(j*12+10*sin(5*t+i)*(1-u))*span;
    var needleY=k+14+(20-k+lift)*start*(.45+.55*u)-32*f.reel;
    var wind=sin(7*t+j)*9*(1-u);
    if(!front){
      silk(g,p,k,needleX,needleY,wind,3,col,2.1,f.small);
      if(!f.small&&count>i){
        var across=(j*17+20*sin(t*3+i))*(1-f.reel);
        silk(g,needleX,needleY,across,27-2*j*j,wind,4,col,1.1,true);
      }
      if(!cut&&cast&&u===0&&!f.still)pin(g,needleX,needleY,.68,.15*j,col);
      if(cut&&cut.hits.length){
        var w=1-ramp((t-(cut.at-a.at)-.09)/.3);
        if(w>0)stroke(g,p,k+8,needleX,needleY,0,w*9,ink,col);
      }
      continue;
    }
    var age=cut?t-(cut.at-a.at):0;
    if(cut&&cut.hits.length&&age<.27&&!f.still){
      var z=1-ramp(age/.27);
      stroke(g,p,k,needleX,needleY+5,3,8*z,col,white);
    }
    if(u>0||f.still){
      silk(g,p,k,needleX,needleY,wind,3,col,1.45,f.small);
      pin(g,needleX,needleY,.91-.28*f.reel,.072*j,col);
    }
    shuttle(g,p,k,.08*j+sin(t*6+j)*.12,.69*(.57+.43*span),col,(start+u-2*f.reel)*2,f.small);
  }
}

function contact(g,a,f,v){
  for(var k=a.taps.length-1;k>=0;k--){
    var b=a.taps[k],age=v.gclk-b.at,final=b===a.end;
    if(age>(final?.52:.142)||k<a.taps.length-(f.small?1:2))break;
    var fade=1-ramp((age-(final?.13:.037))/(final?.39:.105));
    var tight=f.still?1:out((age+.02)/.11),col=a.big?colors[k%5]:pink;
    g.save();g.globalAlpha*=fade;
    for(var j=0;j<b.hits.length&&j<12;j++){
      var p=b.hits[j],s=(j+k)%2?1:-1;
      place(g,p.x,p.y,0,1);g.scale(a.s*s,1);
      var x=final?12:8,h=final?8:4;
      stroke(g,-x,h,x*tight,-h*tight,-2,final?3.4:2,col,white);
      if(final){
        stroke(g,-x,-h,x*tight,h*tight,1.6,1.8,col,white);
        if(!f.small){
          var d=out(age/.46);
          for(var i=-1;i<=1;i+=2){
            place(g,i*(6+11*d),5-10*d,2*d*i,1-d*.83);
            poly(g,col,[-2,0,-1,-4,2,-8,1,-3,3,-3,0,2]);
            poly(g,white,[-2,0,0,-2,1,-5]);g.restore();
          }
        }
      }
      g.restore();
    }
    g.restore();
  }
}
X.kind('loomFloor',{L:0,draw:function(g,p,z,time,v){
  var a=p.a;if(a.cut)return;
  var f=frame(a,v);if(f.d>.78)return;
  place(g,f.x,f.y,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((f.d-.25)/.53);
  if(a.big)loom(g,a,f,false);else trap(g,a,f,false);
  if(!f.small){
    for(var i=0;i<5;i++){
      var col=a.big?colors[i]:berry,h=f.open*2*pi/5*i+f.t*.4;
      var x=cos(h)*42,y=sin(h)*31;
      stroke(g,x,y,x-12*sin(h),y+9*cos(h),1,2,col,white);
    }
  }
  g.restore();
  if(!f.small)for(i=0;i<a.taps.length;i++){
    var b=a.taps[i],age=v.gclk-b.at;if(age>.36)continue;
    for(var k=0;k<b.loss.length&&k<9;k++){
      var loss=b.loss[k],u=out(age/.36);
      stroke(g,loss.x,loss.y+4,loss.x-14*a.s*u,loss.y+17*u,8,3*(1-u),gold,cream);
    }
  }
}});
X.kind('h1_sha_doflamingo',{L:1,draw:function(g,p,z,time,v,x,y){
  var a=p.a;
  if(!a){shuttle(g,x,y,p.still?0:z*2,.9,p.up?colors[2]:pink,z,p.lean);return;}
  if(a.cut)return;
  var f=frame(a,v);if(f.d>.7)return;
  contact(g,a,f,v);
  place(g,f.x,f.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((f.d-.24)/.36);
  if(a.big)loom(g,a,f,true);else trap(g,a,f,true);
  g.restore();
}});
M.solo.doflamingo={floor:1,delay:.04,span:.71,
  scene:function(g,p){
    var a=p.loom;if(!a||a.cut||a.end)return;
    var b=a.taps[a.taps.length-1];if(!b)return;
    var k=1-ramp((p.t-b.at+a.at)/.19);
    for(var j=0;j<b.hits.length&&j<7;j++){
      var h=b.hits[j];
      stroke(g,p.x,p.y+3,h.x,h.y,5*k,1.8*k,a.big?colors[j%5]:pink,white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||a.cut||!a.end)return;
    for(var j=0;j<a.end.hits.length&&j<9;j++){
      var h=a.end.hits[j],w=v.vu[h.id];
      if(!w||!w.splinter||w.splinter.a!==a||!M.worn(v,w,'splinter'))continue;
      var x=w.x*16+8,y=w.y*16+12,u=out(t);
      var tx=x+(a.end.x-x)*u,ty=y+(a.end.y-y)*u;
      silk(g,x,y,tx,ty,13*a.s*sin(t*pi*2+j),14*(1-u),colors[j%5],1.3,false);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#111533',iron='#3a4165',edge='#9ab3d3',gold='#ffbb53',brass='#aa5336',white='#fffcf0';
var cold=['#114d91','#23bbff','#a0ffff'],hot=['#512498','#b350ff','#ffbbff'];
function point(x,y){return {x:x*16+8,y:y*16+8};}
function read(c,ev,i){
  var v=c.V,a=c.arc,b=ev[i],id=b.ids&&b.ids[0],w=v.vu[id];
  a.end=v.gclk;
  a.near=point(b.from[0],b.from[1]);
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side){
    a.tid=id;a.target=point(w.x,w.y);
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='leap')a.behind=point(h.x,h.y);
      if(a.big&&h.t==='buff'&&h.s==='atk'&&h.p>0){
        var sign=c.u.buffs.atk;
        if(sign&&sign.p===h.p&&sign.t>0){
          a.buff=sign;a.power=h.p;
          M.wearWhile(c,charged,grip,null,sign);
        }
      }
    }else if(h.id===id&&h.by===a.id&&a.target){
      if(h.t==='hit'&&h.type!=='reflect'&&h.v>0)a.hit=h.v;
      if(h.t==='wiHold'){
        a.hold={id:id,until:w.u._wHoldT};
        if(c.fangArt)c.fangArt.dur=Math.max(c.fangArt.dur,c.fangArt.t+h.dur+v.gdt);
      }
    }
  }
  if(!a.hit)return;
  c.boom(a.big?'thunderBig':'thunder').shake(a.big?.33:.2).stop(a.big?.075:.046);
  if(!c.calm)c.light(w.x,w.y,a.big?44:32,a.c[1],.77,.29);
}
function charged(a,w){
  var b=w.u.buffs.atk;
  return b===a.buff&&b.t>0&&b.p===a.power;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kakashi',big),{tier:big?5:4,guest:'kakashi',own:1,
    motion:big?'보랏빛 번개를 칼끝에 받아 내려찍기':'번개 칼로 스쳐 베고 강철 이빨로 묶기',
    cast:function(c){
      D.WI_FXH.con(c);var color=big?hot:cold,from=c.e.from;
      c.dim(big?.69:.46).castPose(color[2]).sfx('zap');
      var a=M.bindCast(c,'arc',read,{big:big,c:color,tid:M.castTarget(c),s:c.dx<0?-1:1,
        origin:point(c.ux,c.uy),near:point(from[0],from[1]),aim:point(c.cx,c.cy),span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('stepScorch',{a:a,dur:a.span+.98});
        c.fangArt=c.fx('h1_cav_kakashi',{a:a,dur:a.span+.98});
      }
    },cancel:M.cancelCast
  });
});

function fork(g,x,y,tx,ty,size,C,k,small){
  var dx=tx-x,dy=ty-y,len=Math.sqrt(dx*dx+dy*dy);
  if(len<1||size<.04)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  var w=Math.min(len*.11,6)*(.7+.25*sin(k));
  g.beginPath();g.moveTo(0,0);g.lineTo(len*.22,w*.8);
  g.lineTo(len*.37,-w);g.lineTo(len*.48,w);
  g.lineTo(len*.67,-w*.37);g.lineTo(len*.63,w*.72);g.lineTo(len,0);
  g.lineJoin='bevel';
  g.lineWidth=size*3;g.strokeStyle=C[0];g.stroke();
  g.lineWidth=size*2;g.strokeStyle=C[1];g.stroke();
  g.lineWidth=size;g.strokeStyle=white;g.stroke();
  if(!small&&len>21){
    g.beginPath();g.moveTo(len*.37,-w);g.lineTo(len*.3,-w*2.8);
    g.lineTo(len*.43,-w*2.3);g.lineTo(len*.46,-w*3.5);
    g.lineWidth=size*1.35;g.strokeStyle=C[1];g.stroke();
    g.lineWidth=size*.63;g.strokeStyle=white;g.stroke();
  }
  g.restore();
}

function blade(g,C,t,small){
  poly(g,ink,[-18,0,-15,-4,-12,-3,1,-3,3,-7,29,-5,42,0,29,6,7,6,2,4,-14,3]);
  poly(g,iron,[-16,0,-14,-2,0,-2,0,2,-13,2]);
  for(var j=-13;j<-2;j+=3){
    poly(g,j===-13?gold:C[1],[j,-2,j+2,-2,j+1,2,j-1,2]);
  }
  poly(g,iron,[3,-5,28,-4,39,0,28,5,6,5]);
  poly(g,edge,[3,0,39,0,28,5,7,5,3,3]);
  poly(g,white,[4,1,28,3,39,0,28,5,8,5]);
  poly(g,C[0],[5,-5,29,-4,40,0,24,-1,7,0]);
  poly(g,C[2],[4,-5,28,-4,39,0,27,-3,8,-3]);
  for(j=0;j<3;j++){
    var d=8+j*6;
    poly(g,C[1],[d,0,d+4,-4,d+6,-4,d+1,1]);
    if(!small)poly(g,sin(t*25-j)>0?white:C[2],[d,0,d+4,-4,d+5,-4,d+2,-1]);
  }
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    poly(g,ink,[-4,1,-3,-6,8,-12,4,-5,2,1]);
    poly(g,brass,[-3,0,-2,-5,6,-10,3,-5,1,0]);
    poly(g,gold,[-3,0,-2,-5,6,-10,0,-4,0,0]);
    g.restore();
  }
  poly(g,ink,[-5,0,0,-5,5,0,0,5]);
  poly(g,C[1],[-3,0,0,-3,3,0,0,3]);
  poly(g,white,[-2,0,0,-3,1,0,0,1]);
}

function jaw(g,C,small){
  poly(g,ink,[-4,5,3,6,13,-3,14,-15,11,-25,5,-28,8,-20,1,-20,7,-15,0,-11,6,-9,-1,-4,-6,-1]);
  poly(g,iron,[-2,4,3,4,11,-3,13,-15,10,-24,7,-26,10,-18,4,-19,9,-14,3,-11,9,-10,1,-4]);
  poly(g,C[1],[2,4,9,-5,11,-19,13,-15,11,-4]);
  poly(g,edge,[-1,-3,6,-9,9,-10,7,-6]);
  poly(g,white,[1,-3,6,-9,9,-10]);
  poly(g,white,[1,-11,8,-15,9,-12]);
  poly(g,C[2],[2,-20,9,-18,8,-15]);
  poly(g,white,[5,-28,10,-24,11,-19]);
  if(!small){
    poly(g,C[2],[6,0,10,-7,9,-3]);
    poly(g,gold,[9,-15,11,-20,11,-13]);
  }
  oval(g,0,0,6,6,ink);oval(g,0,0,4.7,4.7,brass);oval(g,-.5,-.6,3.8,3.8,gold);
  oval(g,0,0,2,2,iron);
  g.fillStyle=white;g.fillRect(-2,-3,2,1.5);
}
function clamp(g,a,v,d,small,still){
  var h=a.hold,w=h&&v.vu[h.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==h.until||v.sim.t>=h.until||v.sim.result)return;
  var C=a.c,x=w.x*16+8,y=w.y*16+14;
  var open=still?0:1-ramp((d-.14)/.18),shrink=still?1:ramp((d-.36)/.32);
  var size=(still?1:.45+.55*out(d/.16))*(1-.72*shrink);
  place(g,x,y,0,1);
  g.globalAlpha*=ramp((h.until-v.sim.t)/.18);
  for(var i=-1;i<=1;i+=2){
    var z=5+7*open;
    place(g,i*z,1,i*(open*.82-.23),size);g.scale(i,1);
    jaw(g,C,small||shrink>.7);
    g.restore();
  }
  if(!shrink)fork(g,-14,0,14,1,1.1,C,d*30,small);
  else stroke(g,-6,1,6,1,2,1.8,C[0],C[2]);
  g.restore();
}
function destination(a,v){
  if(a.target)return a.target;
  var w=v.vu[a.tid];return w&&!w.gone&&!w.u.veil?point(w.x,w.y):a.aim;
}

function scar(g,p,q,go,d,C,small,still){
  var dx=q.x-p.x,dy=q.y-p.y;
  if(dx*dx+dy*dy<1)return;
  var x=p.x+dx*go,y=p.y+dy*go;
  stroke(g,p.x,p.y+6,x,y+6,2,7,ink,C[0]);
  fork(g,p.x,p.y+6,x,y+6,1.55,C,still?0:d*26,small);
  if(!small){
    for(var i=1;i<=3;i++){
      var u=i*.22,s=i%2?1:-1;
      var h=s*9*(1-ramp(d/.55));
      stroke(g,p.x+dx*u*go,p.y+dy*u*go+4,p.x+dx*u*go-9,p.y+dy*u*go+h,2,2,C[1],white);
    }
  }
}

function bite(g,a,b,d,small,still){
  if(d>.55)return;
  var C=a.c,close=still?.7:out((d-.19)/.24),go=still?1:out((d+.025)/.18);
  place(g,b.x,b.y,0,1);g.scale(a.s,1);
  g.rotate(Math.atan2(b.y-a.origin.y,(b.x-a.origin.x)*a.s));
  g.translate(-51+16*go+7*close,0);
  g.globalAlpha*=go*(1-ramp((d-.32)/.23));
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.rotate(-(.49*(1-close)+.03));
    poly(g,ink,[-30,-28,-9,-14,9,-15,7,-19,44,-14,51,-6,44,3,40,-4,5,-3,-11,1,-5,-6,-22,-5,-15,-10]);
    poly(g,C[0],[-26,-24,-9,-13,12,-13,10,-17,43,-13,49,-6,44,1,41,-5,4,-4,-6,-1,-2,-7,-18,-6,-12,-10]);
    poly(g,C[1],[-26,-24,-8,-13,12,-13,10,-17,43,-13,49,-6,42,-10,17,-13,19,-10,-9,-11]);
    poly(g,C[2],[-16,-18,-8,-13,9,-13,-8,-12]);
    for(var j=0;j<4;j++){
      var x=8+j*9;
      poly(g,C[1],[x,-6,x+9,-6,x+6,j%2?2:4]);
      poly(g,white,[x,-6,x+7,-6,x+6,j%2?2:4]);
    }
    poly(g,white,[31,-13,43,-13,49,-6,42,-11]);
    if(!small)fork(g,-4,-9,-33,-10,1.6,C,d*34+i,true);
    g.restore();
  }
  g.restore();
}
X.kind('stepScorch',{L:0,draw:function(g,p,z,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,age=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d>.92)return;
  g.save();g.globalAlpha*=1-ramp((d-.37)/.55);
  scar(g,a.origin,a.near,still?1:out((age+.01)/.16),d,a.c,small,still);
  if(a.behind)scar(g,a.near,a.behind,1,d,a.c,small,still);
  var b=destination(a,v);
  if(a.hit){
    if(!a.big)bite(g,a,b,d,small,still);
    var size=still?1:out((d+.02)/.23);
    for(var i=-1;i<=1;i+=2){
      place(g,b.x,b.y+7,0,size);g.scale(i,1);
      poly(g,ink,[0,-2,12,-4,20,0,36,-4,21,2,23,6,9,2,0,4]);
      poly(g,a.c[1],[0,-1,12,-3,21,1,12,-1,8,1,14,2,0,1]);
      g.restore();
    }
  }
  g.restore();
}});

function crown(g,a,b,t,d,small,still){
  if(d>.52)return;
  var C=a.c,open=still?1:out((t+.03)/a.span),drop=still?.6:a.hit?out(d/.19):0;
  place(g,b.x,b.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((d-.23)/.29);
  for(var s=-1;s<=1;s+=2){
    var x=s*(12+17*open+10*drop),y=-24-14*open+21*drop;
    place(g,x,y,s*(.15+.78*drop),.72+.28*open);g.scale(s,1);
    poly(g,ink,[-10,-8,2,-10,12,-6,10,6,6,14,3,3,-2,6,-5,0,-11,-1]);
    poly(g,iron,[-8,-7,2,-9,10,-5,9,5,6,11,4,0,0,4,-4,-2,-9,-2]);
    poly(g,gold,[-8,-7,2,-9,10,-5,7,-3,2,-7,-7,-5]);
    poly(g,C[1],[-9,-1,2,-6,6,-1,6,11,4,0,0,4,-3,-1]);
    poly(g,C[2],[-4,-2,2,-4,3,0,0,3]);
    poly(g,white,[-5,-3,2,-5,-2,-1]);
    g.restore();
    if(a.hit){
      fork(g,x,y,0,3,2.1,C,t*42+s,small);
      if(!small)fork(g,x,y,x*1.4,14,1,C,t*34-s,true);
    }
  }
  if(!a.hit)fork(g,-24,-36,24,-36,1.3,C,t*42,small);
  else{
    fork(g,0,-62,0,-1,3.9*(1-.6*drop),C,t*32,small);
    if(!small)fork(g,-5,-38,-14,-6,1.7,C,t*48,false);
  }
  g.restore();
}
function flash(g,a,v,t,d,small,still){
  var b=destination(a,v),C=a.c;
  if(a.big)crown(g,a,b,t,d,small,still);
  if(d>.41)return;

  var tilt=a.big?1.23:.34,aim=Math.atan2(b.y-a.origin.y,(b.x-a.origin.x)*a.s);
  var charge=still?1:out(t/a.span),strike=still?.52:a.hit?out((d+.024)/.16):0;
  var ang=aim-tilt*(1-strike)-.35*(1-charge)+.32*strike;
  var x=a.origin.x+(b.x-a.origin.x)*charge,y=a.origin.y+(b.y-a.origin.y)*charge;
  var k=still?.75:(.64+.32*charge)*(1-.58*ramp((d-.16)/.24));
  var reach=(37-25*strike)*k;
  place(g,x-a.s*reach*cos(ang),y-reach*sin(ang),0,1);g.scale(a.s,1);g.rotate(ang);g.scale(k,k);
  g.globalAlpha*=1-ramp((d-.13)/.28);
  blade(g,C,t,small);
  fork(g,1,-5,42,0,1.18,C,31*t,small);
  if(!small)fork(g,-14,0,28,6,.86,C,34*t+6,true);
  g.restore();
  if(!a.hit||d>.32)return;
  var radius=still?22:14+32*out(d/.14);
  place(g,b.x,b.y,0,1);g.scale(a.s,1);g.rotate(aim);
  g.globalAlpha*=1-ramp((d-.073)/.25);
  if(!a.big){
    stroke(g,-37,0,radius+7,-4,1,10,C[0],C[1]);
    stroke(g,-39,1,radius+6,-4,2,4,C[2],white);
    for(var i=-1;i<=1;i+=2){
      fork(g,0,0,radius*.8,i*radius*.53,1.64,C,i+23*t,small);
      if(!small)fork(g,-4,0,radius*.39,i*radius*.8,1.12,C,i+31*t,true);
    }
  }
  poly(g,white,[-11,0,-3,-2,0,-9,2,-2,12,0,2,2,0,9,-3,2]);
  g.restore();
}
X.kind('h1_cav_kakashi',{L:1,draw:function(g,p,z,time,v,x,y){
  var a=p.a;
  if(!a){place(g,x,y,0,.8);g.scale(p.dx<0?-1:1,1);blade(g,p.up?hot:cold,p.still?0:z,p.lean);g.restore();return;}
  if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d<.53)flash(g,a,v,t,d,small,still);
  if(a.hold)clamp(g,a,v,d,small,still);
}});

function hand(a,name,pose){
  var b=a.hand;if(b&&b.name===name&&b.pose===pose)return b;
  var o=D.dressParse(String(name||'').split('#')[1]),mount=D.WI_MOUNT[o.wi];
  var seat=mount&&!mount.none?mount.at||[27.6,44.6,.8]:[31,51,1];
  var act=o.act&&D.heroActSpec({wi:o.wi,age:o.g,wa:o.wa},o.act);
  var atk=pose==='atk',hit=pose==='hit',cast=pose==='cast';
  var h=act&&act.hand||(atk?[48.5,42]:hit?[42,45.5]:cast?[43.5,33]:[44.5,47.5]);
  var lean=(atk?.12:hit?-.17:cast?-.05:0)+(act?act.lean:0)+(o.g==='elder'?.15:0);
  var z=o.g==='child'?.74:o.g==='teen'?.9:1,dx=atk?1.2:hit?-1.6:0,x=h[0]-31,y=h[1]-51;
  return a.hand={name:name,pose:pose,
    x:(seat[0]-32+seat[2]*(dx+1+z*(x*cos(lean)-y*sin(lean)-1)))*.25,
    y:(seat[1]-64+seat[2]*(10.5+z*(x*sin(lean)+y*cos(lean)-10.5)))*.25,
    angle:lean+(act?act.turn:0)+(atk?1.2:hit?-.55:cast?-.12:.32)-pi/2,z:z*seat[2]};
}
function grip(g,a,w,v,front,name,pose,step){
  var h=hand(a,name,pose),still=v.calmN,small=M.compact(v),t=still?0:v.gclk-a.end;
  var swing=still?0:w.lunge?sin(w.lunge.t*pi):step?.2:0;
  var length=9+4*swing;
  place(g,h.x,h.y,h.angle,h.z);
  if(!front){
    stroke(g,-2,0,length+2,0,0,4+swing*2,hot[0],hot[1]);
    if(!small)fork(g,-1,0,length,-3-swing,.9,hot,t*28,true);
  }else{
    fork(g,0,1,length,0,1,hot,t*38,true);
    poly(g,white,[length-2,0,length,-2,length+2,0,length,2]);
    if(!small&&swing>0)fork(g,length*.7,0,length+4,5*swing,.74,hot,t*35,true);
  }
  g.restore();
}
M.solo.kakashi={floor:1,delay:.05,span:.77,
  scene:function(g,p){
    var a=p.arc;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.origin.x,a.origin.y,a.near.x,a.near.y,-5,3,a.c[0],a.c[2]);
  },
  draw:function(g,p,t,v){
    var a=p.arc;if(!a||a.cut||!a.hit||!a.behind)return;
    var b=a.target,h=a.behind,u=out(t);
    for(var i=-1;i<=1;i+=2){
      var x=b.x+(h.x-b.x)*u,y=b.y+(h.y-b.y)*u;
      fork(g,x,y+5,x+i*(17-8*u),y-16*sin(t*pi),1.2,a.c,t*22+i,false);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#171329',slate='#433249',iron='#675879',steel='#a6b2d1',white='#fffcef';
var plum='#6c164b',rose='#e42872',pink='#ff92bb',pale='#ffe3dd',jade='#00816f',mint='#60ffd3';
var earth='#542f33',ochre='#a45237',clay='#d7884f',sand='#ffd586';
function read(c,ev,i){
  var v=c.V,a=c.faultline,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  a.end=v.gclk;
  if(!w||w.gone||w.u.veil)return;
  var z={id:id,x:w.x*16+8,y:w.y*16+13};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)z.hit=true;
    if(h.t==='shd'&&h.v>0)z.block=true;
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p){
      M.clasp(c,w,'buffs','def',split);
      z.armor=w.u.buffs.def;
    }

    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty)){
      z.move={x:h.x*16+8,y:h.y*16+13,n:Math.abs(h.x-w.tx)+Math.abs(h.y-w.ty)};
    }
  }
  if(!z.hit&&!z.block&&!z.armor&&!z.move)return;
  a.mark=z;
  if(z.hit)c.boom('quakeHit').shake(a.big?.46:.32).stop(a.big?.077:.051);
  else c.sfx('guard');
  if(!c.calm)c.light(w.x,w.y,a.big?44:29,a.big?pink:mint,.7,.25);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sakura',big),{guest:'sakura',own:1,tier:big?5:4,
    motion:big?'바위를 쪼개고 두 칸 밀어내기':'돌장갑으로 땅을 깨고 갑옷 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.91:.53).castPose(mint).sfx('charge');
      var a=M.bindCast(c,'faultline',read,{big:big,span:c.e.dur,tid:M.castTarget(c),
        s:c.cx===c.ux?(c.u.face<0?-1:1):c.cx>c.ux?1:-1,x:c.cx*16+8,y:c.cy*16+13});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('splitStone',{a:a,dur:a.span+1.73});
        c.fx('stoneMitt',{a:a,dur:a.span+.93});
      }
    },cancel:M.cancelCast
  });
});
function flash(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,white,[0,-1,.19,-.17,.92,0,.18,.18,0,1,-.16,.16,-.92,0,-.16,-.15]);g.restore();
}
function petal(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,plum,[0,2,-5,-3,-4,-8,-1,-9,0,-6,3,-8,5,-5,4,-2]);
  poly(g,pink,[0,1,-4,-4,-2,-8,0,-5,3,-7,4,-3]);
  poly(g,pale,[0,1,-4,-4,-2,-8,0,-5]);g.restore();
}

function gauntlet(g,big,small,q){
  var c=big?rose:jade,h=big?pink:mint;
  poly(g,ink,[-14,-23,-11,-30,9,-31,14,-23,16,-11,11,-4,-11,-3,-17,-13]);
  poly(g,slate,[-12,-22,-8,-28,9,-29,12,-23,14,-13,5,-6,-12,-9]);
  poly(g,iron,[-11,-21,-6,-25,1,-21,11,-23,4,-15,-10,-11]);
  poly(g,c,[-13,-23,0,-26,12,-23,8,-18,0,-14,-8,-16]);
  poly(g,h,[-12,-23,0,-25,10,-23,3,-22,-1,-17,-4,-21]);
  poly(g,ink,[-14,-36,-4,-33,10,-36,14,-34,12,-25,0,-22,-13,-26]);
  poly(g,c,[-12,-34,1,-30,13,-34,10,-26,0,-24,-11,-27]);
  poly(g,h,[-12,-34,0,-31,12,-34,11,-31,0,-28,-11,-32]);
  if(big){
    poly(g,ink,[-5,-30,-2,-36,4,-38,7,-30,1,-23]);
    poly(g,jade,[-3,-30,-1,-35,3,-36,5,-30,1,-25]);
    poly(g,mint,[-3,-30,2,-35,2,-29,1,-25]);
    flash(g,0,-32,4+q*3);
  }
  for(var i=0;i<4;i++){
    place(g,-11+i*7.1,i===1?0:i===0?-1:i===2?-1.2:-3,(i-1.6)*-.046,i===3?.85:1);
    poly(g,ink,[-5,-4,-4,-15,1,-18,5,-15,5,-3,3,0,-3,0]);
    poly(g,slate,[-3,-4,-3,-14,1,-16,3,-14,3,-3,1,-1,-1,-1]);
    poly(g,iron,[-3,-5,-3,-13,2,-14,2,-7,0,-4]);
    poly(g,steel,[-3,-11,-2,-14,1,-15,2,-13,-1,-13]);
    poly(g,h,[-3,-7,3,-9,3,-7,-3,-5]);
    g.fillStyle=q>.8?white:steel;g.fillRect(-2,-3,3,1.3);
    g.restore();
  }
  poly(g,ink,[-12,-23,-20,-18,-19,-9,-13,-7,-8,-14,-3,-16,-4,-21]);
  poly(g,iron,[-12,-21,-18,-17,-17,-10,-13,-10,-9,-16,-5,-18]);
  poly(g,steel,[-12,-21,-18,-17,-14,-16,-10,-19,-6,-18]);
  poly(g,mint,[-17,-15,-12,-12,-13,-10,-17,-13]);
  if(!small)flash(g,7,-14,2+q*3);
}
function slab(g,size,big){
  var c=big?rose:jade,h=big?pink:mint;
  place(g,0,0,0,size);
  poly(g,ink,[-9,0,-8,-12,-4,-21,4,-18,9,-13,7,-2,3,2,-4,2]);
  poly(g,earth,[-7,0,-7,-11,-4,-18,3,-16,7,-12,5,0]);
  poly(g,ochre,[-7,0,-7,-10,-3,-18,0,-10,-2,-7,-1,0]);
  poly(g,clay,[-7,-11,-3,-19,4,-16,7,-12,0,-9]);
  poly(g,sand,[-7,-11,-3,-19,1,-17,-2,-16,-4,-11]);
  poly(g,c,[-7,0,-6,-8,-2,-11,-4,-7,1,-7,5,-12,3,-5,-3,-4]);
  poly(g,h,[-7,0,-6,-8,-2,-11,-5,-7,-4,-5]);g.restore();
}

function fault(g,x,y,ang,r,big,hot){
  place(g,x,y,ang,r);
  poly(g,ink,[-2,-3,14,-4,19,-1,31,-4,28,0,43,1,24,3,25,0,17,3,10,-1,0,5]);
  poly(g,earth,[0,3,5,-2,13,-3,17,0,28,-3,23,0,16,2,10,-2]);
  if(hot){
    g.globalAlpha*=hot;
    poly(g,big?rose:jade,[0,2,8,-3,16,0,28,-3,23,0,40,1,22,2,25,-1,15,2,9,-1]);
    poly(g,big?pink:mint,[0,0,9,-3,16,1,26,-2,16,2,8,-1]);
    poly(g,white,[3,0,9,-3,14,0,9,-2]);
  }
  g.restore();
}
X.kind('splitStone',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,z=a.mark;if(a.cut||!z)return;
  var d=v.gclk-a.end,small=M.compact(v),still=v.calmN,n=small?4:a.big?8:6;
  var q=still?1:.28+.72*out(d/.21),hot=1-ramp((d-.42)/.62),i;
  if(d>=1.62)return;
  place(g,z.x,z.y,0,1);
  g.globalAlpha*=1-ramp((d-.99)/.63);
  g.scale(1,.53);
  oval(g,0,0,17*q,15*q,ink);
  for(i=0;i<n;i++){
    var ang=2*pi*i/n+.23,len=(i%2?.85:1)*(a.big?1.24:.86);
    fault(g,0,0,ang,len*q,a.big,hot);
  }
  oval(g,0,0,10*q,7*q,earth);
  if(hot){g.save();g.globalAlpha*=hot;oval(g,0,0,8*q,6*q,a.big?pink:mint);g.restore();}
  g.restore();

  if(z.move){
    var w=v.vu[z.id],m=z.move,follow=d<.17&&w&&!w.gone&&!w.u.veil;
    var dx=(follow?w.x*16+8:m.x)-z.x,dy=(follow?w.y*16+13:m.y)-z.y;
    g.save();g.globalAlpha*=1-ramp((d-.85)/.65);
    if(Math.hypot(dx,dy)>1)fault(g,z.x,z.y,Math.atan2(dy,dx),Math.hypot(dx,dy)/43,a.big,hot);
    g.restore();
  }
  if(d>.94)return;
  place(g,z.x,z.y,0,1);
  g.globalAlpha*=1-ramp((d-.56)/.38);
  for(i=0;i<n;i++){
    var b=i*2*pi/n+.47,x=cos(b),y=sin(b),rad=(a.big?37:26)*q;
    var up=still?.64:out((d-.015*(i%3))/.19)*(1-ramp((d-.46)/.42));
    if(!up)continue;
    place(g,x*rad,y*rad*.48,.67*x,up*(i%2?.71:1)*(small?.64:1));
    slab(g,a.big?1.01:.78,a.big);g.restore();
  }
  g.restore();
}});

X.kind('stoneMitt',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,z=a.mark;if(a.cut||a.end!=null&&!z)return;
  var w=v.vu[a.tid],small=M.compact(v),still=v.calmN,t=v.gclk-a.at,d=z?v.gclk-a.end:0;
  if(!z&&w&&(w.u.veil||w.gone))return;
  var x=z?z.x:w?w.x*16+8:a.x,y=z?z.y:w?w.y*16+13:a.y;
  var q=z?1:still?.47:sat(t/a.span),lift=still?.5:sin(pi*q),drop=q*q*q;
  var recoil=still?0:out((d-.056)/.31);
  var room=Math.max(0,y-v.cam.y-(a.big?39:32)),rise=Math.min(room,(1-drop)*(27+14*lift));
  var px=x-a.s*(16*(1-drop)+12*recoil),py=y-rise-16*recoil;
  var size=small?.62:a.big?1:.85;
  if(d<.44){
    place(g,px,py,0,size);
    g.scale(a.s,1);g.rotate(-.23-.52*lift-.56*recoil);
    g.globalAlpha*=1-ramp((d-.14)/.27);
    if(!small){
      for(var i=-1;i<=1;i+=2){
        stroke(g,11*i,-24,i*8,-44-19*drop,7*i,5,plum,pink);
        stroke(g,13*i,-22,i*19,-42,-8*i,3,jade,mint);
      }
    }
    gauntlet(g,a.big,small,q);
    g.restore();
  }
  if(!z||d>.85)return;
  var j=still?.4:out(d/.25),n=small?3:a.big?9:6;
  place(g,z.x,z.y,0,1);g.scale(a.s,1);
  if(d<.29){
    g.save();g.globalAlpha*=1-d/.29;
    for(i=-1;i<=1;i+=2){
      g.scale(-1,1);
      poly(g,ink,[-2,0,10,-8,9,-3,18+11*j,-9,14,-1,25,-2,7,4]);
      poly(g,a.big?pink:mint,[0,1,8,-5,7,-1,16+11*j,-8,10,0,20,-1,5,3]);
      poly(g,white,[0,2,7,-1,11,0,19,-3,11,2]);
    }
    flash(g,0,-1,11*(1-j));g.restore();
  }
  if(!small){
    g.globalAlpha*=1-ramp((d-.5)/.34);
    for(i=0;i<n;i++){
      var k=still?.47:sat(d/(.52+.12*(i%3))),r=(i%2?-1:1)*(12+8*(i%5));
      if(k>=1)continue;
      var tx=k*r,ty=k*(i%3-1)*16-4*k*(1-k)*(18+i%4*7);
      if(i%3===1)petal(g,tx,ty,2*k+i,.87);
      else{
        place(g,tx,ty,i+5*k,.39+.32*(i%2));
        poly(g,ink,[-6,-1,-2,-6,5,-4,4,3,-1,5]);
        poly(g,clay,[-4,-1,-2,-5,4,-3,-1,1]);g.restore();
      }
    }
  }
  g.restore();
}});

function split(g,a,w,v){
  var d=v.gclk-a.end,h=v.calmN?0:w.hit?sin(pi*w.hit.t):0;
  var k=v.calmN?0:1-out(d/.32),c=a.big?pink:mint;
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+1.4*h+3*k),-5-h,-s*(.19+.34*h),.88);g.scale(s,1);
    poly(g,ink,[-3,-4,1,-5,4,-3,3,3,-1,5,-2,2,0,0]);
    poly(g,iron,[-2,-3,1,-4,3,-2,2,2,0,3,1,0]);
    poly(g,c,[-2,-3,1,-4,1,-2,3,0,1,-1,0,2,0,-1]);
    if(k>.34)flash(g,2,0,4*k);
    g.restore();
  }
}
M.solo.sakura={floor:1,delay:.15,span:.99,
  scene:function(g,p){
    var a=p.faultline;if(!a||a.cut||a.end!=null)return;
    var k=ramp((p.t||0)/a.span),target=p.targets[0];
    place(g,target?target.x:a.x,target?target.y+5:a.y,0,1);
    for(var i=0;i<5;i++){
      var r=i*pi*.4+k*2;
      petal(g,cos(r)*(21-13*k),sin(r)*9-9*k,r,.68);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.faultline,z=a&&a.mark;if(!z||a.cut)return;

    var n=M.compact(v)?4:7;
    for(var i=0;i<n;i++){
      var k=sat((t-.037*i)/.68);if(!k||k===1)continue;
      var r=i*pi*.71,s=i%2?-1:1,x=s*(13+42*k+7*sin(r)),y=14*cos(r)+15*k-37*sin(pi*k);
      place(g,z.x+x,z.y+y,0,1);
      stroke(g,0,0,-s*12,8-14*k,3,3,plum,pink);
      petal(g,0,0,r+k*4,(.61+.55*sin(pi*k))*(i%3?.76:1));g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171931',night='#34365c',slate='#64699a',mist='#aec6e4',ice='#dcfbff',milk='#fffef1';
var teal='#147a89',mint='#58ffe6',red='#f04942',rust='#af4828',brass='#ffbc50',cream='#fff19e';
function pos(w){return {x:w.x*16+8,y:w.y*16+7};}
function actor(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.veil?pos(w):null;
}
function read(c,events,i){
  var a=c.coil,v=c.V,e=events[i],b={at:v.gclk,last:e.last,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  if(!e.i&&e.t==='beat'){
    a.grip=b.at;

    if(c.stars)c.stars.t=c.stars.dur;
  }
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    a.tid=h.id;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      b.hits.push(h.id);b.point=pos(w);
    }
    if(h.t==='knock'&&h.pull&&(h.x!==w.tx||h.y!==w.ty))a.from=pos(w);
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var mark=w.u.st.mark;
      if(mark&&mark.t>0&&mark.p===a.power&&!w.u.dead&&(!c.ally||mark.by===a.id)){
        a.mark=h.id;M.clasp(c,w,'st','mark',seal);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('slam').stop(a.big?.072:.045).shake(a.big?.31:.21);
  else if(e.t==='beat')c.boom('hook').shake(.13);
  else c.sfx(e.i?'swoosh':'wind');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hook',big),{guest:'hook',tier:big?5:4,own:1,
    motion:big?'두 갈래 연기 뱀이 휘감고 쇠몽둥이 내리치기':'연기 뱀으로 물어 와 쇠몽둥이 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.35:.54).castPose(ice).sfx('wind');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'coil',read,{big:big,tid:M.castTarget(c),s:c.dx<0?-1:1,
        origin:pos({x:c.ux,y:c.uy}),aim:pos({x:c.cx,y:c.cy}),span:c.e.dur,
        plan:M.beatTimes(c.S),split:c.S.beats[0],taps:[],power:mark.p});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('coilWake',{a:a,dur:a.span+.81});
        c.fx('coilJaw',{a:a,dur:a.span+.71});
      }
    },cancel:M.cancelCast
  });
});
function gleam(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,col,[-9,0,-2,-2,0,-13,2,-2,9,0,2,2,0,13,-2,2]);
  poly(g,milk,[-5,0,-1,-1,0,-8,1,-1,5,0,1,1,0,8,-1,1]);g.restore();
}

function wisp(g,x,y,s,z){
  place(g,x,y,0,z);g.scale(s,1);
  poly(g,slate,[-15,3,-7,0,-4,-6,3,-7,7,-3,6,3,2,6,-7,6]);
  poly(g,mist,[-16,3,-8,0,-4,-7,3,-8,8,-4,6,2,2,4,-3,4,-4,0,0,-3,3,-2,0,-1,0,1,3,1,4,-3,0,-5,-4,-3,-6,2]);
  poly(g,ice,[-15,3,-8,0,-4,-7,3,-8,8,-4,5,0,5,-3,0,-6,-5,-4,-7,1]);
  g.restore();
}

function jaws(g,k,big){
  var trim=big?brass:mint;
  place(g,-7,2,.29*k,1);
  poly(g,ink,[-3,-1,12,-1,13,-5,16,-6,15,2,5,5,-4,3]);
  poly(g,mist,[-3,0,13,0,15,-4,14,1,6,4,-2,2]);
  poly(g,milk,[5,1,14,0,7,3]);g.restore();
  place(g,-7,-1,-.24*k,1);
  poly(g,ink,[-8,0,-17,-7,-7,-6,-11,-12,0,-8,9,-7,13,-4,20,-3,21,1,18,3,16,9,13,10,14,3,7,4,6,8,3,4,-5,6]);
  poly(g,slate,[-13,-6,-3,-3,1,0,17,1,1,3,-6,5,-3,1]);
  poly(g,mist,[-9,-10,2,-6,9,-6,13,-3,20,-2,19,1,8,0,1,3,-6,3,-2,0]);
  poly(g,milk,[-9,-10,1,-7,9,-6,13,-3,20,-2,19,0,12,-2,8,-4,-1,-5]);
  poly(g,ice,[15,2,17,2,14,8]);
  poly(g,milk,[5,2,7,2,6,6]);
  poly(g,ink,[0,-5,11,-1,7,1,3,0]);
  poly(g,big?red:teal,[1,-4,10,-1,6,0,4,-1]);
  poly(g,trim,[3,-3,9,-1,6,0]);
  poly(g,ink,[15,-1,18,-1,17,0]);
  poly(g,trim,[-15,-9,-4,-6,1,-3,-7,-5]);g.restore();
}
function serpent(g,a,t,d,side,small,still){
  var k=ramp(t/a.plan[0]),b=a.taps[a.taps.length-1],time=a.at+t;
  var back=a.grip==null?0:ramp((time-a.grip)/(a.big?.36:.22));
  if(back>=1)return;
  var jaw=b&&b.hits.length?out((time-b.at)/.17):1;
  var z=(a.big?1:.86)*(.57+.43*k)*(1-.42*back);
  var x=(d-5)*k+4*(1-k),y=-(a.big?8:4)*(1-back)-8*(1-k);
  var arch=(a.big?21:14)*(1-back),wave=still?0:4*sin(t*15);
  g.save();g.scale(1,side);g.globalAlpha*=1-back;

  function flank(col,w,dy){
    g.beginPath();g.moveTo(-11,6+dy);
    g.bezierCurveTo(-16,-14+dy,x*.23,-arch*2+dy,x*.51,-arch+dy);
    g.quadraticCurveTo(x*.73,-arch+wave+dy,x-5,y+dy);
    g.lineWidth=w*z;g.strokeStyle=col;g.stroke();
  }
  flank(night,10,0);flank(mist,8,0);flank(ice,5,-1);flank(milk,2,-2);
  if(!small){
    wisp(g,-9,-6,1,z*.88);
    wisp(g,x*.26,-arch*1.23,1,z*.78);
    stroke(g,-13,-2,x*.61,-arch+2,-arch,2.4,slate,milk);
  }
  place(g,x,y,still?0:.34*k,z);
  poly(g,ink,[-17,-7,-12,-6,-13,6,-19,4]);
  poly(g,a.big?rust:teal,[-16,-6,-13,-5,-14,5,-18,3]);
  poly(g,a.big?cream:mint,[-16,-6,-13,-5,-14,-2,-17,-3]);
  jaws(g,jaw,a.big);g.restore();g.restore();
}
function path(g,a,v,target){
  var h=actor(v,a.id)||a.origin,dx=target.x-h.x,dy=target.y-h.y;
  g.save();g.translate(h.x,h.y);g.scale(a.s,1);g.rotate(Math.atan2(dy,dx*a.s));
  return Math.sqrt(dx*dx+dy*dy);
}
function target(a,v){
  if(!a.tid)return a.aim;
  if(v.vu[a.tid]&&v.vu[a.tid].u.veil)return;
  var b=a.taps[a.taps.length-1];
  return actor(v,a.tid)||(b&&b.point);
}
X.kind('coilWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var q=target(a,v);if(!q)return;
  var t=v.gclk-a.at,small=M.compact(v),u=a.end==null?0:sat((v.gclk-a.end)/.69);
  if(a.big&&a.end==null){
    var d=path(g,a,v,q);serpent(g,a,t,d,-1,small,v.calmN);g.restore();
  }

  if(a.from&&v.gclk-a.grip<.44){
    g.save();g.globalAlpha*=1-ramp((v.gclk-a.grip)/.44);
    for(var s=-1;s<=1;s+=2)stroke(g,a.from.x,a.from.y+6+s*3,q.x,q.y+6,-8*s,5,mist,milk);
    g.restore();
  }
  if(u>=1)return;
  place(g,q.x,q.y+6,0,1);
  g.globalAlpha*=1-u;
  oval(g,0,0,11+u*8,4,ink);
  var r=14+u*17;
  for(var j=-1;j<=1;j+=2){
    stroke(g,-r,0,r,0,j*r*.76,3+u*3,slate,ice);
    poly(g,a.big?brass:mint,[j*(r+5),0,j*r,-2,j*(r-2),0,j*r,2]);
    if(u&&!small)wisp(g,r*.82*j,-6*u,j,1-u*.4);
  }
  g.restore();
}});

function baton(g,big){
  poly(g,ink,[-5,-42,-5,-46,4,-46,4,-32,9,-32,9,-27,4,-27,4,-21,9,-21,9,-12,2,-12,2,1,-6,1,-6,-27,-9,-27,-9,-32,-5,-32]);
  poly(g,red,[-4,-45,2,-45,2,-31,-4,-31]);
  for(var i=0;i<3;i++)poly(g,night,[-4,-44+i*4,3,-42+i*4,3,-40+i*4,-4,-42+i*4]);
  poly(g,slate,[-5,-28,2,-28,2,-20,8,-20,8,-14,2,-14,1,-1,-5,-1]);
  poly(g,mist,[-5,-28,-2,-28,-2,-1,-5,-1]);
  poly(g,milk,[-5,-28,-4,-28,-4,-1,-5,-1]);
  poly(g,ink,[2,-18,6,-18,6,-15,2,-15]);
  poly(g,big?brass:teal,[-8,-31,8,-31,8,-28,-8,-28]);
  poly(g,big?cream:mint,[-8,-31,4,-31,1,-29,-8,-29]);
  poly(g,big?brass:mint,[-4,-6,1,-6,1,-3,-4,-3]);
  if(big){
    poly(g,rust,[1,-42,7,-46,15,-42,22,-45,15,-39,9,-42,1,-39]);
    poly(g,red,[1,-44,7,-47,15,-43,22,-45,15,-41,9,-44,1,-40]);
    gleam(g,-4,-27,.21,.56,brass);
  }
}

function sweep(g,k,d,small){
  var f=out(k),u=sat(d/.41);
  if(!f||u>=1)return;
  place(g,3,-1,-.5*(1-f),.6+.4*f);
  g.globalAlpha*=f*(1-ramp(u));
  var r=10*u;
  poly(g,teal,[-37-r,-34,-25,-15,-13,-9,-4,-6,12,-7,25,-12,17,-3,3,4,-12,4,-24,-4,-32-r,-15]);
  poly(g,mint,[-39-r,-36,-29,-15,-16,-6,-5,-2,9,-3,25,-12,15,-2,5,3,-13,2,-27,-7,-34-r,-19]);
  poly(g,milk,[-37-r,-30,-29,-16,-16,-6,-5,-2,10,-3,23,-10,7,0,-12,-2,-26,-10]);
  stroke(g,-41-r,-19,19,2,29,4,slate,milk);
  if(!small){
    stroke(g,-38,-39,-5,-2,18,8,slate,ice);
    stroke(g,-45-r,-26,-12,8,19,2.6,brass,milk);
    for(var j=0;j<4;j++){
      var x=-17-j*4-r,y=-6-j*j;
      poly(g,cream,[x-6,y-5,x,y-2,x+2,y+3,x-4,y]);
    }
  }
  g.restore();
}
function strike(g,a,v,t,small){
  var i=a.taps.length,next=a.plan[i],prev=a.plan[i-1],b=a.taps[i-1];
  var d=a.end==null?0:v.gclk-a.end;
  if(d>.41||b.last&&!b.hits.length)return;
  var k=b.last?1:ramp((t-prev)/(next-prev)),s=a.big?.99:.78;
  var pull=b.last?0:ramp((t-a.split)/.15),rise=b.last?0:sin(pi*k)*6;
  var h=b.last?2:-23*(1-k*k)-rise;
  var angle=v.calmN?-.32:(i%2?1:-1)*(.92*(1-k)-.24);
  if(b.last)angle=-.24-.49*ramp(d/.31);
  var heavy=a.big&&i>=a.plan.length-1;
  if(heavy){
    if(!v.calmN)sweep(g,ramp((k-.36)/.64),d,small);
    s*=1+.18*k;
  }
  g.save();g.globalAlpha*=(b.last?1-ramp(d/.33):.3+.7*pull);
  var x=-13*(1-k)-4*(d/.33);
  if(!small&&!heavy){
    stroke(g,x-19,h-27,x,h+3,-9,8,teal,mint);
    stroke(g,x-24,h-32,x+3,h-6,-12,4,mist,milk);
  }
  place(g,x,h-9*ramp(d/.33),angle,s);
  if(heavy)g.scale(1+.38*k,1);
  baton(g,a.big);g.restore();g.restore();
}
function crush(g,a,b,d,small){
  var u=sat(d/(b.last?.43:.16));if(u>=1)return;
  var k=out(u),z=(b.last?1:.49)*(a.big?1.29:1);
  place(g,0,0,0,z);g.globalAlpha*=1-u;
  if(a.big&&b.last&&!small){
    for(var s=-1;s<=1;s+=2){
      wisp(g,s*(9+16*k),2-10*k,s,1.24-.31*u);
      wisp(g,s*(13+20*k),3-23*k,s,.47+.3*u);
      gleam(g,s*(12+k*18),2-15*k,s*.24,.63,brass);
    }
  }
  var n=small?4:8;
  for(var i=0;i<n;i++){
    place(g,0,2,pi*2*(i+.1)/n,1);
    var x=8+k*(i%2?19:12),w=3-2*u;
    poly(g,ink,[5*k,0,x-7,-w-1,x,0,x-6,w+1]);
    poly(g,i%2?mint:brass,[6*k,0,x-7,-w,x-1,0,x-6,w]);
    poly(g,milk,[6*k,0,x-3,-1,x-1,0]);
    g.restore();
  }
  gleam(g,0,0,.19,1.24-k*.56,a.big?brass:mint);g.restore();
}
X.kind('coilJaw',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var q=target(a,v);if(!q)return;
  var t=v.gclk-a.at,small=M.compact(v),b=a.taps[a.taps.length-1];
  if(a.end==null){
    var d=path(g,a,v,q);serpent(g,a,t,d,1,small,v.calmN);g.restore();
  }
  if(!b)return;
  place(g,q.x,q.y,0,1);g.scale(a.s,1);
  if(a.grip!=null)strike(g,a,v,t,small);
  if(b.hits.length)crush(g,a,b,v.gclk-b.at,small);
  g.restore();
}});
function seal(g,a,w,v,front){
  if(!front)return;
  place(g,-6,2,-.28,.39);
  jaws(g,0,a.big);g.restore();
}
M.solo.hook={floor:0,delay:.09,span:.73,
  scene:function(g,p){
    var a=p.coil;if(!a||a.cut||a.grip!=null)return;
    wisp(g,a.origin.x-17*a.s,a.origin.y+6,a.s,1.27);
  },
  draw:function(g,p,t,v){
    var a=p.coil;if(!a||a.cut||a.mark==null)return;
    var w=v.vu[a.mark],r=w&&M.worn(v,w,'seam');
    if(!r||r.a!==a)return;
    var q=pos(w),k=ramp(t);
    for(var s=-1;s<=1;s+=2){
      wisp(g,q.x+s*(20-12*k),q.y+4-12*sin(t*pi),s,1.12-.71*k);
      gleam(g,q.x+s*(16-9*k),q.y-4,.15,.49,brass);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161128',plum='#402346',steel='#4a5579',zinc='#94a9bd',silver='#ceebf1',hot='#fe5b57',tip='#fff0b0';
var blush='#ff98c4',field='#b542df',lilac='#f2baff',white='#fffdf6';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}

function read(c,events,i){
  var e=events[i],v=c.V,a=c.forge,b={at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p)
      M.clasp(c,w,'buffs','def',rent);
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('shieldSlam').stop(a.big?.08:.05).shake(a.big?.42:.3);
    if(!c.calm)c.light(e.from[0],e.from[1],60,field,.7,.39);
  }else if(e.t==='beat')c.sfx('zap').shake(.12);
}
D.ironCast=function(c,big){
  D.WI_FXH.con(c);c.castPose(lilac).dim(c.e.dur+.42).sfx('zap');
  var a=M.bindCast(c,'forge',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,span:c.e.dur,
    hand:c.u.face<0?-1:1,taps:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('ironSpan',{a:a,dur:a.span+.78});c.fx('ironShear',{a:a,dur:a.span+.74});
  }
};

function rent(g,a,w,v){
  var k=v.calmN||!w.hit?0:sin(pi*w.hit.t);
  place(g,5+2*k,-3,k*.48,.78);
  poly(g,ink,[-3,-4,3,-6,6,-3,4,1,1,0,2,5,-2,3,-3,0]);
  poly(g,zinc,[-2,-3,3,-5,5,-3,3,0,0,-2,0,2,-2,1]);
  poly(g,silver,[-2,-3,3,-5,4,-4,-1,-1]);poly(g,hot,[-2,2,1,-1,2,2,5,1,2,4]);
  g.restore();
}
function bolt(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-10,-3,-5,-3,-5,-6,1,-6,1,-3,7,-3,10,0,7,3,1,3,1,6,-5,6,-5,3,-10,3]);
  box(g,steel,-9,-2,16,4);box(g,silver,-9,-2,16,1);
  box(g,zinc,-4,-5,4,10);box(g,white,-4,-5,4,3);box(g,steel,-4,2,4,3);
  for(var i=1;i<7;i+=2)box(g,zinc,i,-1,1,2);
  box(g,hot,6,-2,2,4);box(g,tip,6,-1,3,2);g.restore();
}

function girder(g,small){
  for(var i=0;i<4;i++){
    var x=i*11;
    place(g,x,0,0,1);if(i%2)g.scale(1,-1);
    poly(g,ink,[-2,-5,2,-5,14,5,9,5]);poly(g,zinc,[0,-5,2,-5,12,5,10,5]);
    g.restore();
  }
  box(g,ink,-2,-8,50,5);box(g,steel,-1,-7,48,3);box(g,silver,-1,-7,48,1);
  box(g,ink,-3,3,50,6);box(g,steel,-2,4,48,3);box(g,zinc,-2,4,48,1);
  for(i=0;i<5;i++){
    x=11*i;
    box(g,plum,x-2,-8,4,16);box(g,i===4?hot:zinc,x-1,-8,2,15);
    box(g,white,x-1,-7,2,2);
    if(!small){box(g,ink,x-1,3,3,4);box(g,blush,x-1,3,2,2);}
  }

  if(!small){
    poly(g,ink,[-13,-12,-4,-9,2,-9,1,-5,-5,-6,-14,-10]);
    poly(g,silver,[-13,-11,-5,-8,1,-8,-1,-7,-5,-7]);
    poly(g,steel,[-10,9,-6,5,1,4,0,6,-5,7,-10,11]);
    box(g,ink,31,-9,12,5);box(g,hot,32,-8,10,3);
    for(var n=0;n<2;n++){
      place(g,32+5*n,-8,0,1);
      poly(g,plum,[2,0,4,0,2,3,0,3]);g.restore();
    }
    box(g,white,2,-8,24,1);box(g,silver,25,5,18,1);
  }
  poly(g,ink,[-4,-7,2,-7,0,0,3,6,-4,6,-7,0]);
  poly(g,hot,[-3,-6,1,-6,-2,0,1,5,-3,5,-5,0]);box(g,tip,-4,-2,2,4);
}
function span(g,a,t,d,small,still){
  var up=still?1:out(t/.58),open=still?0:ramp((t-.44)/.72);
  var eject=still?0:out(d/.45);
  var angle=.07+open*.87-(still?0:ramp((t-1.36)/.51)*.64)+eject*.85;
  var y=21-53*up+open*15+eject*35;
  for(var i=-1;i<=1;i+=2){
    var x=7+24*open+eject*40;
    g.save();g.scale(i,1);
    if(!small){
      stroke(g,3,4,x+3,y,11,5,plum,field);
      stroke(g,3,3,x+3,y,11,2,field,lilac);
      stroke(g,6,11,x+33,y-8,41,2,field,blush);
    }
    place(g,x,y,-angle,small?.68:1);girder(g,small);g.restore();
    g.restore();
  }
}
function orbit(g,a,t,d,small,still,front){
  var rise=still?1:out((t+.04)/.36),k=still?0:out(d/.47);
  var n=a.big?4:6;
  for(var i=0;i<n;i++){
    var r=2*pi*i/n+(still?.39:t*2.55)*a.hand;
    if((sin(r)>0)!==front)continue;
    var x=(32+9*rise+44*k)*cos(r),y=sin(r)*(22+15*k)+16-21*rise;
    var fired=!a.big&&a.taps[i],s=fired&&!still?out((t+a.at-fired.at)/.19):0;
    if(s>=1)continue;
    if(!small)stroke(g,x*.72,y*.72,x+8*sin(r)*a.hand,y-4*cos(r)*a.hand,-6,3,field,lilac);
    bolt(g,x*(1+s*.5),y*(1+s*.5),r+.9*(1-s)*a.hand,(small?.48:a.big?.57:.83)*(1-s));
  }
}
X.kind('ironSpan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.68)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((d-.18)/.49);
  var k=still?1:out((t+.02)/.43);
  for(var j=-1;j<=1;j+=2){
    var r=(a.big?33:28)*k;
    g.strokeStyle=field;g.lineWidth=1.3;
    g.beginPath();g.ellipse(j*r,3,r,r*.48,0,0,2*pi);g.stroke();
    if(!small)stroke(g,1,3,j*2*r,3,-r*(1+.25*sin(4*t)),2,field,lilac);
    if(a.big)oval(g,j*(30+12*k),15,23,2.5,'#24102966');
  }
  if(a.big)span(g,a,t,d,small,still);
  orbit(g,a,t,d,small,still,false);g.restore();
}});
function contact(g,a,v,small,still){
  for(var j=a.taps.length-1;j>=0;j--){
    var b=a.taps[j],d=v.gclk-b.at,last=b===a.end;
    if(d>(last?.52:.19))break;
    var k=still?.18:out(d/(last?.52:.19));
    for(var i=0;i<b.hits.length&&i<(small?5:10);i++){
      var h=b.hits[i],dx=h.x-a.x,dy=h.y-a.y,r=Math.atan2(dy,dx);
      place(g,h.x,h.y,r,small?.66:1);g.globalAlpha*=1-k;
      if(!small)stroke(g,-Math.sqrt(dx*dx+dy*dy),0,12*k,0,((j%2)*2-1)*11,last?7:3,field,lilac);
      if(last)bolt(g,2+19*k,0,k*2,.95*(1-k));
      for(var s=-1;s<=1;s+=2){
        stroke(g,-4,0,7+13*k,s*(last?20:9),s*3,last?6:3,hot,tip);
        if(!small)stroke(g,0,0,23+7*k,s*(last?11:5),0,3,blush,white);
      }
      g.restore();
    }
  }
}
X.kind('ironShear',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(d>.62)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((d-.08)/.46);
  orbit(g,a,t,d,small,v.calmN,true);
  if(a.end&&!a.big){
    var r=v.calmN?19:34*(1-ramp(d/.48));
    stroke(g,-r,4,r,4,19,3,field,lilac);
  }
  g.restore();
  contact(g,a,v,small,v.calmN);
}});

M.solo.magneto={floor:1,delay:.04,span:.74,
  scene:function(g,p){
    var a=p.forge;if(!a||a.cut||a.end)return;
    var k=out(p.t/.42);
    for(var j=-1;j<=1;j+=2)stroke(g,a.x,a.y+6,a.x+j*63*k,a.y+9,-21,3,plum,blush);
  },
  draw:function(g,p,t){
    var a=p.forge;if(!a||a.cut||!a.end)return;
    var b=t<.56?t/.56:(t-.56)/.44;
    place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.58)/.42);
    for(var j=0;j<8;j++){
      var side=j%2?1:-1,x=side*(12+(22+j*4)*out(t)),y=12+sin(j*1.5)*13;
      oval(g,x,y,4,1,plum);
      bolt(g,x,y-3-sin(pi*b)*(t<.56?19:6),side*(t*8+j),.59-.17*t);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var pi=Math.PI,cos=Math.cos,sin=Math.sin,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#160d24',dark='#32254a',iron='#625982',tin='#c7d5f4',white='#fffdf0';
var night='#32338d',blue='#526dff',ice='#67edff',wine='#90153b',red='#ff2546',rose='#ff8494';
var wood='#b4592f',hay='#efa442',gold='#ffcc58',cream='#fff6ab';
function pos(w){return {x:w.x*16+8,y:w.y*16+7};}
function read(c,ev,i){
  var a=c.straw,e=ev[i],v=c.V,b={at:v.gclk,j:e.i,hits:[]};
  a.taps.push(b);
  if(e.last){a.end=b.at;if(c.stars)c.stars.t=c.stars.dur;}
  if(e.i===2&&e.t==='beat')a.lift=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.tid=h.id;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect'){
      b.hits.push(h.id);b.point=pos(w);
      if(e.last)a.blow=b.point;
      else a.pins[e.i]=b;
    }
    if(!e.last)continue;
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))a.from=pos(w);
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
    if(h.t==='status'&&h.s==='slow'&&!w.u.dead){
      var slow=w.u.st.slow;
      if(slow&&slow.t>0&&!slow.p&&(!c.ally||slow.by===a.id)){
        M.clasp(c,w,'st','slow',tie);a.slow=h.id;
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom(a.big?'thunderBig':'slam').sfx('guard').stop(a.big?.089:.062).shake(a.big?.36:.23);
    if(!c.calm)c.light((a.blow.x-8)/16,(a.blow.y-7)/16,39,a.big?red:blue,.74,.44);
  }else if(e.t==='beat')c.sfx(e.i===2?'runeTick':'arrow').shake(.09);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nobara',big),{guest:'nobara',tier:big?5:4,own:1,
    motion:big?'못 셋을 두 번씩 울린 뒤 검은 번개로 밀어내기':'못 셋을 걸고 짚 인형의 못을 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.28).castPose(big?red:ice).sfx('curse');
      var a=M.bindCast(c,'straw',read,{big:big,tid:M.castTarget(c),origin:pos({x:c.ux,y:c.uy}),
        aim:pos({x:c.cx,y:c.cy}),s:c.dx<0?-1:1,span:c.e.dur,taps:[],pins:[],loss:0,
        beats:c.S.beats,plan:c.S.tempo.pieces?M.beatTimes(c.S):c.S.beats});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('strawKnot',{a:a,dur:a.span+.9});
        c.fx('wi_jjk_nobara',{a:a,dur:a.span+.82});
      }
    },cancel:M.cancelCast
  });
});
function block(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-12,0,-2,-2,0,-13,2,-2,12,0,2,2,0,13,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-9,1,-1,8,0,1,1,0,9,-1,1]);g.restore();
}

function nail(g,big){
  poly(g,ink,[-22,-5,-17,-5,-17,-2,-5,-2,1,0,-5,2,-17,2,-17,5,-22,5]);
  poly(g,iron,[-19,-1,-5,-1,-1,0,-5,1,-19,1]);
  poly(g,white,[-18,-1,-5,-1,-2,0,-18,0]);
  block(g,big?red:blue,-21,-4,3,8);
  block(g,big?cream:ice,-21,-4,2,4);
  block(g,ink,-15,-2,3,4);block(g,gold,-15,-2,2,2);
}
function hammer(g,big){
  block(g,ink,-20,-3,8,38);block(g,wood,-19,-2,5,35);
  block(g,hay,-16,1,2,31);
  block(g,ink,-21,21,10,14);
  for(var j=0;j<3;j++)poly(g,j%2?wine:red,[-20,23+j*4,-12,21+j*4,-12,24+j*4,-20,26+j*4]);
  poly(g,ink,[-35,0,-30,-7,-21,-10,-12,-10,-8,-7,-6,-10,0,-10,1,-8,1,8,-1,10,-7,10,-9,7,-20,9,-23,4,-29,4,-35,7,-33,2]);
  poly(g,big?wine:iron,[-34,2,-29,-6,-21,-8,-13,-8,-8,-5,-7,5,-19,7,-22,2,-29,2,-33,5,-30,0]);
  poly(g,big?red:tin,[-33,1,-29,-6,-21,-8,-13,-8,-9,-5,-21,-4,-28,-3]);
  poly(g,dark,[-29,1,-22,-4,-10,-3,-10,4,-20,6,-21,1]);
  block(g,iron,-7,-9,6,18);block(g,big?red:ice,-4,-9,4,17);
  block(g,white,-3,-8,2,10);block(g,ink,-8,-6,2,12);
  poly(g,ink,[-24,-1,-17,-8,-10,-1,-17,6]);
  poly(g,big?gold:ice,[-22,-1,-17,-6,-12,-1,-17,4]);
  poly(g,big?red:night,[-20,-1,-17,-4,-14,-1,-17,2]);
  block(g,white,-18,-3,2,2);
  if(big)glint(g,-5,-8,-.18,.62,cream);
}

function bundle(g,x,y,r,n){
  place(g,x,y,r,1);
  poly(g,ink,[-4,0,-6,-n,-3,2-n,-2,-n-2,1,2-n,5,-n,4,0]);
  poly(g,wood,[-3,0,-5,2-n,-2,4-n,-2,1-n,1,4-n,4,2-n,3,0]);
  poly(g,hay,[-2,0,-3,2-n,1,5-n,3,3-n,2,0]);
  poly(g,cream,[-1,0,-2,1-n,1,5-n,0,0]);
  block(g,wine,-4,4-n,8,3);block(g,red,-2,4-n,5,2);g.restore();
}
function straw(g,big){
  bundle(g,-1,3,-2.71,17);bundle(g,1,3,2.64,17);
  bundle(g,-2,-2,-1.39,14);bundle(g,2,-2,1.22,14);
  poly(g,ink,[-6,-17,-2,-21,5,-19,7,-13,4,-8,6,3,4,9,-4,9,-7,2,-4,-9,-7,-12]);
  poly(g,wood,[-5,-17,-1,-20,4,-18,6,-13,3,-8,4,7,-3,8,-5,1,-3,-8,-6,-13]);
  poly(g,hay,[-3,-18,1,-19,4,-16,4,-11,1,-9,3,6,-2,6,-2,-10,-4,-13]);
  poly(g,cream,[-2,-17,1,-18,3,-15,0,-14,1,-10,-1,-11]);
  poly(g,wood,[-4,-16,-3,-18,-1,-10,-3,-11]);
  poly(g,wood,[1,-18,2,-17,3,-12,2,-10]);
  poly(g,cream,[2,-18,4,-16,4,-12,3,-13]);
  block(g,ink,-5,-10,10,4);block(g,red,-4,-9,8,2);
  poly(g,ink,[-6,-6,0,-4,6,-6,7,6,2,8,-7,6]);
  poly(g,red,[-6,-5,6,3,6,6,-6,-2]);poly(g,rose,[-6,3,5,-5,5,-2,-6,6]);
  poly(g,ink,[-6,0,0,-6,6,0,0,6]);poly(g,big?red:blue,[-4,0,0,-4,4,0,0,4]);
  block(g,cream,-1,-1,2,2);
}
function rig(g,x,y,s,k,big,t,quiet,small){
  var recoil=quiet?0:sin(pi*sat(t/.29))*5,hit=ramp((k-.73)/.27),h=hit*7;
  var z=(big?1.03:.89)*(.48+.52*out(4*k));
  place(g,x,y,0,z);g.scale(s,1);
  g.globalAlpha*=(1-ramp(t/.57))*sat(k*8);
  place(g,h*.7,0,quiet?0:.16*hit-.08,1);
  straw(g,big);g.restore();
  place(g,h-2,0,0,.69);nail(g,big);g.restore();
  var a=quiet?-.09:-.64+.91*hit-.27*hit*hit-.047*recoil;
  if(big&&!small&&hit>0&&t<.25){
    stroke(g,-55,-19,-13,0,-24,11,wine,red);
    stroke(g,-58,-14,-14,0,-24,4,red,cream);
  }
  g.translate(-33+h,29);g.rotate(a);g.translate(16,-29);hammer(g,big);
  if(t>=0)glint(g,0,0,.06,1.37*(1-ramp(t/.32)),big?gold:ice);
  g.restore();
}
function point(a,v){
  var w=v.vu[a.tid];
  if(w&&w.u.veil)return;
  return w&&!w.gone?pos(w):a.blow||(!a.tid&&a.aim);
}
function thread(g,x,y,q,big,d){
  var dx=q.x-x,dy=q.y-y,l=Math.sqrt(dx*dx+dy*dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  if(d<0)stroke(g,0,0,l,0,15,3,ink,big?red:ice);
  else {
    poly(g,ink,[0,0,l*.41,-9,l*.37,-3,l*.66,-12,l*.61,-4,l,0,l*.54,4,l*.58,-4,l*.27,6,l*.32,-2]);
    poly(g,big?red:blue,[0,0,l*.39,-7,l*.32,2,l*.62,-10,l*.58,-2,l,0,l*.56,2,l*.6,-7,l*.29,4,l*.36,-4]);
  }
  g.restore();
}
X.kind('strawKnot',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var q=point(a,v);if(!q)return;
  var d=a.end==null?-1:v.gclk-a.end,u=out(Math.max(0,d)/.56),s;
  if(a.end!=null&&!a.blow)return;
  if(a.from&&d<.6){
    for(s=-1;s<=1;s+=2)stroke(g,a.from.x,a.from.y+4*s,q.x,q.y+6*s,9*s,6*(1-u),dark,red);
  }
  place(g,q.x,q.y+6,0,1);
  g.globalAlpha*=1-ramp(d/.81);
  var l=14+18*u;
  oval(g,0,0,l*.79,5,ink);
  for(s=-1;s<=1;s+=2){
    stroke(g,-l,0,l,0,9*s,4,ink,a.big?red:ice);
    poly(g,a.big?gold:ice,[l*s,0,(l+4)*s,-2,(l+6)*s,0,(l+4)*s,2]);
  }
  g.restore();
}});

function fire(g,a,q,j,t,small,quiet){
  var x=q.x-a.origin.x,y=q.y-a.origin.y,d=Math.sqrt(x*x+y*y);
  var s=j-1,first=a.big?a.plan[2*j]:a.beats[j],fly=a.big?.146:.211;
  var k=ramp((t-first+fly)/fly),pin=a.pins[j],z=pin?1:k;
  if(!pin&&t>first+.026)return;
  var y0=s*11-15,x0=Math.min(19,d*.45),dx=d-2,dy=s*4;
  var u=pin&&pin.at!=null?ramp((t+a.at-pin.at)/.13):0;
  var i=pin?1-u:0,step=pin&&a.big&&pin.at<a.at+a.beats[j]-.014?-5:0;
  var tx=dx+step+i*2,ty=dy+step*.3*s;
  var h=quiet?0:-10*sin(pi*z);
  var x1=x0+(tx-x0)*z,y1=y0+(ty-y0)*z+h;
  g.save();g.translate(a.origin.x,a.origin.y);g.scale(a.s,1);g.rotate(Math.atan2(y,x*a.s));
  if(!small&&!pin)stroke(g,-20,y0,x1,y1,-7,6,a.big?wine:night,a.big?rose:ice);
  place(g,x1,y1,-s*(pin?.72:.13+.59*z),pin?.86:1);
  nail(g,a.big);
  if(pin&&i>0)glint(g,-1,0,.46,.8*i,a.big?red:ice);
  g.restore();g.restore();
}
function bolt(g,x,y,r,z,big){
  place(g,x,y,r,z);
  poly(g,ink,[0,-4,22,-8,18,-2,37,-6,32,0,51,-2,25,5,29,0,10,7,13,0,0,4]);
  poly(g,big?red:blue,[0,-2,20,-7,15,0,35,-5,30,1,48,-2,27,4,31,-2,12,5,15,-2,0,3]);
  poly(g,big?rose:ice,[1,0,18,-5,14,3,32,-3,14,4,16,-3]);
  g.restore();
}
function shatter(g,a,q,t,small,quiet){
  var u=sat(t/.61);if(u>=1)return;
  var k=out(u*3),r=1-ramp((u-.52)*2.08),z=(a.big?1.1:.89)*r;
  var hi=a.big?red:ice,lo=a.big?wine:blue,n=small?6:a.big?12:9;
  place(g,q.x,q.y,0,z);
  g.globalAlpha*=1-ramp((u-.59)/.41);
  if(a.big&&!small){
    for(var i=0;i<5;i++)bolt(g,0,0,i*2*pi/5+.27,k*(1-ramp((u-.4)*2.2)),true);
  }
  for(var j=0;j<n;j++){
    var b=j*2*pi/n-.16+(quiet?0:.19*u),l=(j%2?28:40)*k;
    var back=ramp((u-.41)*2.8);
    place(g,0,0,b,1);g.translate(12*back,0);g.scale(1-.51*back,1-.51*back);
    poly(g,ink,[4,-4,l*.59,-3,l,0,l*.36,5,4,5]);
    poly(g,a.big?dark:iron,[5,-3,l*.56,-2,l-2,0,l*.36,3,6,4]);
    poly(g,lo,[7,0,l*.51,-1,l-2,0,l*.36,3,9,3]);
    poly(g,hi,[7,0,l-3,0,l*.36,2]);
    if(j%2)poly(g,white,[8,-1,l*.8,0,11,1]);
    if(!small&&u>.13)poly(g,j%2?gold:hi,[l+4,0,l+8,-2,l+10,1,l+6,2]);
    g.restore();
  }
  glint(g,0,0,.37,1.63*(1-sat(u*1.6)),hi);
  g.restore();
}

function filings(g,a,q,d){
  if(!a.loss||d>.64)return;
  var n=Math.min(8,Math.ceil(a.loss/10)),k=sat(d/.64);
  for(var i=0;i<n;i++){
    var b=i%2?1:-1,x=q.x+b*(6+i*2)*out(k*2),y=q.y+24*k*k-(i%3+1)*sin(pi*k)*6;
    place(g,x,y,b*(i+.9+k*3),1-k);
    block(g,ink,-2,-3,5,8);block(g,red,-1,-2,3,6);block(g,rose,-1,-2,1,5);g.restore();
  }
}
X.kind('wi_jjk_nobara',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;

  if(!a){rig(g,x,y,p.dx<0?-1:1,p.still?.8:sat(f*1.4),p.up,f-.72,p.still,p.lean);return;}
  if(a.cut)return;
  var q=point(a,v);if(!q)return;
  var t=v.gclk-a.at,d=a.end==null?-1:v.gclk-a.end,small=M.compact(v),quiet=v.calmN;
  var j,tx=a.origin.x+19*a.s,ty=a.origin.y-30;
  if(d<0)for(j=0;j<3;j++)fire(g,a,q,j,t,small,quiet);
  if(a.lift!=null&&d<.58){
    var k=d<0?ramp((t-a.beats[2])/(a.span-a.beats[2])):1;
    if(!small&&k>.25&&d<.24&&(d<0||a.blow))thread(g,tx,ty,q,a.big,d);
    rig(g,tx,ty,a.s,k,a.big,d,quiet,small);
  }
  if(a.blow){
    shatter(g,a,q,d,small,quiet);
    if(!small)filings(g,a,q,d);
  }
}});

function tie(g,a,w,v,front){
  if(!front)return;
  poly(g,ink,[-8,-3,-2,-1,7,-4,8,-1,1,2,-7,1]);
  poly(g,hay,[-7,-2,0,0,7,-3,4,0,-2,1]);
  place(g,4,2,1.18,.47);nail(g,a.big);g.restore();
}
M.solo.nobara={floor:0,delay:.09,span:.71,
  scene:function(g,p){
    var a=p.straw;if(!a||a.cut||a.lift!=null)return;
    place(g,a.origin.x,a.origin.y,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-16,s*6,16,s*6,s*14,4,ink,a.big?red:ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.straw;if(!a||a.cut||!a.slow||t<.31)return;
    var w=v.vu[a.slow],r=w&&M.worn(v,w,'snare');
    if(!r||r.a!==a)return;
    var q=pos(w),k=ramp(t),s;
    for(s=-1;s<=1;s+=2){
      place(g,q.x+5*s,q.y+6,s<0?.69:pi-.69,.84-.39*k);
      nail(g,true);g.restore();
    }
    stroke(g,q.x-13,q.y+4,q.x+13,q.y+3,7,4,red,cream);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#21152a',plum='#641331',red='#cc2521',hot='#ff6120',honey='#ffb51b',pale='#fff097',white='#fffdf0';
function read(c,ev,i){
  var a=c.sunforge,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  a.tid=id;
  if(w&&!w.gone&&!w.u.veil){a.x=w.x*16+8;a.y=w.y*16+8;}
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='buff'&&h.id===a.id&&h.s==='def'&&h.p>0&&c.u.buffs.def&&c.u.buffs.def.p===h.p){
      M.wear(c,'def',parry);
    }

    if(h.t!=='hit'||h.type==='reflect'||h.type==='poison'||h.type==='burn'||h.by!==a.id||h.v<=0)continue;
    w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id,main:h.series===c.qid});
  }
  if(e.last){
    a.end=b;
    if(b.hits.length)c.boom(a.big?'yoruCut':'fireRoar').stop(a.big?.087:.058).shake(a.big?.45:.32);
    else c.sfx('guard');
  }else if(b.hits.length&&a.sound!==b.at){
    c.sfx(a.beats.length%3?'slash':'fire');a.sound=b.at;
  }
  if(!c.calm&&b.hits.length)c.light((a.x-8)/16,(a.y-8)/16,e.last?43:19,honey,e.last?.74:.34,.15);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('yoriichi',big),{guest:'yoriichi',own:1,tier:big?5:4,
    motion:big?'열두 칼길로 해를 쪼개고 불꽃 두르기':'칼길 여섯 줄로 해를 그려 막기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.21).castPose(hot).sfx('charge');
      var a=M.bindCast(c,'sunforge',read,{big:big,x:c.cx*16+8,y:c.cy*16+8,tid:M.castTarget(c),
        s:c.dx<0?-1:c.dx>0?1:c.u.face<0?-1:1,times:M.beatTimes(c.S),beats:[]});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('sunEtch',{a:a,dur:c.e.dur+1.37});
        c.fx('sunEdge',{a:a,dur:c.e.dur+.94});
      }
    },cancel:M.cancelCast
  });
});

function aim(a,v){
  var w=v.vu[a.tid];
  if(!a.end&&w){
    if(w.gone||w.u.veil)return;
    return {x:w.x*16+8,y:w.y*16+8};
  }
  return a;
}
function flare(g,z){
  place(g,0,0,0,z);
  poly(g,white,[-1,-2,0,-9,1,-2,6,0,1,1,0,8,-1,1,-6,0]);g.restore();
}
function tooth(g,x,y,t,z){
  place(g,x,y,t,z);
  poly(g,plum,[0,-3,6,-5,11,-4,16,-7,12,-1,6,3,-1,3]);
  poly(g,red,[1,-2,8,-4,11,-3,14,-5,10,0,5,2,1,2]);
  poly(g,honey,[1,-1,6,-3,5,-1,11,-2,6,1,1,2]);
  poly(g,pale,[1,0,6,-2,5,0,2,1]);g.restore();
}
function guard(g,big){
  oval(g,0,0,4,6,ink);oval(g,0,0,3,5,big?honey:red);
  oval(g,0,0,2.5,3,red);oval(g,0,0,1.5,2,pale);
  if(big)poly(g,white,[-2,0,0,-4,2,0,0,4]);
}
function blade(g,big){
  poly(g,ink,[-10,-1,0,-2,0,2,-10,2]);poly(g,red,[-9,0,0,-1,0,1,-9,1]);
  g.fillStyle=honey;g.fillRect(-9,-1,1.5,3);g.fillRect(-5,-1,1,2);
  poly(g,ink,[0,-3,14,-4,27,-6,36,-10,33,-4,24,0,17,1,0,3]);
  poly(g,big?hot:plum,[1,-2,17,-3,27,-5,34,-8,31,-4,23,-1,0,2]);
  poly(g,big?pale:red,[1,-2,16,-3,27,-5,34,-8,29,-5,26,-4,14,-2,1,0]);
  poly(g,big?plum:hot,[2,0,10,-2,8,0,15,-2,13,-1,25,-3,19,-1,2,1]);
  poly(g,white,[0,1,19,-1,29,-4,35,-9,32,-4,23,-1,16,0,0,2]);
  guard(g,big);
}
function parry(g,a,w,v,front){
  if(!front)return;
  var block=!v.calmN&&w.hit?sin(pi*w.hit.t):0,cut=!v.calmN&&w.lunge?sin(pi*w.lunge.t):0;
  var open=v.calmN?0:1-ramp((v.gclk-a.end.at)/.39);
  place(g,7-2*block+cut,-5-block,-.21+cut*.52-block*.38,.85+.21*block+open*.44);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[0,1,-4,-4,-3,-9,3,-6,5,0]);
    poly(g,block>.3?pale:hot,[0,0,-3,-4,-2,-7,2,-5,4,0]);
    poly(g,honey,[1,-1,-2,-6,1,-5,3,-1]);g.restore();
  }
  guard(g,a.big);
  if(block>.1){g.translate(5,0);flare(g,block);}
  g.restore();
}

function eclipse(g,charge,d,still){
  var split=still?.31:out(d/.57);
  place(g,0,-29-11*charge+6*split,-.29,.49+.43*charge);
  g.globalAlpha*=charge*(1-ramp((d-.35)/.42));
  for(var s=-1;s<=1;s+=2){
    place(g,s*split*19,s*split*6,s*.3*split,1);g.scale(s,1);
    for(var j=0;j<6;j++){
      var t=(j-2.5)*pi/6;
      tooth(g,13*cos(t),13*sin(t),t+.49,.75+.12*(j%2));
    }
    for(j=0;j<4;j++){
      g.fillStyle=[ink,hot,pale,plum][j];g.beginPath();
      g.arc(0,0,17-2*j,-pi/2,pi/2);g.fill();
    }
    for(j=-2;j<=2;j++){
      var band=j*4;
      g.fillStyle=j<0?red:hot;g.fillRect(0,band,Math.sqrt(109-band*band),1.3);
    }
    if(split){g.fillStyle=white;g.fillRect(-1,-15,2,30);}
    g.restore();
  }
  g.restore();
}
X.kind('sunEtch',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,t=aim(a,v);if(a.cut||!t)return;
  var n=a.beats.length,total=a.times.length,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  var q=v.calmN?.52:out(d/.52),r=(a.big?32:26)+(a.big?11:8)*q;
  place(g,t.x,t.y+4,0,1);g.scale(a.s,1);
  if(a.big&&!small&&n>=total-1)eclipse(g,a.end?1:ramp((v.gclk-a.at-a.times[total-2])/.4),d,v.calmN);
  g.globalAlpha*=1-ramp((d-.49)/.73);
  g.scale(1,.7);
  for(var i=0;i<n;i++){
    var z=-pi*.65+i*2*pi/total+.79*q,heat=1-ramp((v.gclk-a.beats[i].at)/.21);
    var wide=2*pi/total*(.89-.22*q),fire=a.end?1-ramp(d/.52):heat;
    g.beginPath();g.arc(0,0,r,z,z+wide);g.lineWidth=6;g.strokeStyle=plum;g.stroke();
    g.lineWidth=3;g.strokeStyle=fire>.4?white:hot;g.stroke();
    if(!small){
      g.beginPath();g.arc(0,0,r-2,z,z+wide*.78);g.lineWidth=1.5;g.strokeStyle=honey;g.stroke();
      tooth(g,r*cos(z),r*sin(z),z+.98+.61*q,1.15+heat*.48+fire*.48);
      if(a.end&&!v.calmN){
        var dz=z+.26*q,rise=4*q*(1-q)*(i%2?37:26);
        tooth(g,(r+11*q)*cos(dz),(r+11*q)*sin(dz)-rise,dz+q*2,(1-q)*1.25);
      }
    }
  }
  g.restore();
}});
X.kind('sunEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,t=aim(a,v),w=v.vu[a.id];if(a.cut||!t||!w||w.u.veil)return;
  var n=a.beats.length,last=a.end,d=last?v.gclk-last.at:0,small=M.compact(v),still=v.calmN;
  var x=w.x*16+8,y=w.y*16+8,ang=Math.atan2(t.y-y,(t.x-x)*a.s);
  var prev=n?a.times[n-1]:0,next=a.times[n],hold=a.big&&n===11;
  var q=last?1:still?.55:sat((v.gclk-a.at-prev)/(next-prev));
  var swing=still?0:last?.9*out(d/.32):hold?-1.55*ramp(q*1.55)*(1-ramp((q-.74)/.26)):(n%2?1:-1)*sin(pi*q)*1.04;
  if(d<.38){
    place(g,x,y,0,1);g.scale(a.s,1);g.rotate(ang);
    place(g,6,-1,.18+swing,small?.68:a.big?1.22:.97);
    g.globalAlpha*=1-ramp((d-.09)/.29);
    if(!small){
      var dir=swing<0?1:-1;
      g.save();g.globalAlpha*=hold?.67:.83;
      stroke(g,34,-7,10,dir*24,dir*-13,6,red,honey);
      stroke(g,30,-6,16,dir*23,dir*-6,3,hot,pale);
      stroke(g,19,-1,10,dir*18,dir*-6,3,red,hot);
      g.restore();
    }
    blade(g,a.big);g.restore();g.restore();
  }
  for(var i=Math.max(0,n-(small?1:3));i<n;i++){
    var b=a.beats[i],age=v.gclk-b.at;if(age>.24)continue;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],k=still?.45:out(age/.24);
      place(g,h.x,h.y,(h.main?(i%2?-.72:.65):1.2)*a.s,h.main?1:.78);
      g.globalAlpha*=1-ramp(age/.24);
      stroke(g,-12,-1,13+16*k,0,-7,5,red,white);
      if(!small&&k<.8)flare(g,1-k);
      g.restore();
    }
  }
}});
M.solo.yoriichi={floor:1,delay:.04,span:.97,
  scene:function(g,p){
    var a=p.sunforge;if(!a||a.cut||a.end)return;
    stroke(g,p.x-3*a.s,p.y+4,p.x-23*a.s,p.y+9,5,3,red,honey);
  },
  draw:function(g,p,t,v){
    var a=p.sunforge;if(!a||a.cut||!a.end)return;
    var q=out(t),n=M.compact(v)?4:12;
    for(var i=0;i<n;i++){
      var z=2*pi*i/n+.41*q,r=27+42*q,y=14*t*t-23*sin(t*pi)*(i%2?1:.5);
      tooth(g,a.x+r*cos(z),a.y+r*.63*sin(z)+y,z+pi*.87,.86*(1-t));
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#120f25',iron='#363050',slate='#6e6a91',white='#fffefa',paper='#ffeac4';
var ruby='#a01836',red='#f53239',gold='#ffbb44',brass='#99512e',sun='#fff19a';
var blue='#195da1',ice='#59d6ff',lit='#dbffff',dark='#122549',green='#155449';
function read(c,ev,i){
  var v=c.V,a=c.deal,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id],b={at:v.gclk};
  a.taps.push(b);
  if(e.last)a.end=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.tid=id;b.x=w.x*16+8;b.y=w.y*16+8;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(a.big&&h.id===a.id&&h.t==='heal'&&!h.drain&&h.v>0)b.heal=(b.heal||0)+h.v;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hit=h.v;
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
    if(h.t==='status'&&h.s==='slow'&&w.u.st.slow&&(!c.ally||w.u.st.slow.by===a.id))
      M.clasp(c,w,'st','slow',frost);
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&w.u.buffs.atk&&w.u.buffs.atk.p===h.p)
      M.clasp(c,w,'buffs','atk',band);
  }
  if(!b.hit)return;
  if(e.last){
    c.boom(a.big?'slam':'freeze').shake(a.big?.39:.26).stop(a.big?.085:.053);
    if(!c.calm)c.light(w.x,w.y,a.big?45:34,a.big?gold:ice,.72,.31);
  }else if(e.t==='beat')c.boom(a.big?'flip':'frost');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('agwi',big),{guest:'agwi',tier:big?5:4,own:1,
    motion:big?'여섯 장을 돌린 뒤 밑장을 낚아채기':'패에 새긴 푸른 눈으로 세 번 얼리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.33).castPose(big?gold:ice).sfx(big?'flip':'dark');
      var a=M.bindCast(c,'deal',read,{big:big,tid:M.castTarget(c),s:c.dx<0?-1:1,
        ox:c.ux*16+8,oy:c.uy*16+8,x:c.cx*16+8,y:c.cy*16+8,plan:M.beatTimes(c.S),span:c.e.dur,taps:[]});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('dealHand',{a:a,dur:a.span+.85});
        c.fx('wi_kr_agwi',{a:a,dur:a.span+.85});
      }
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[-8,0,-2,-2,0,-10,1.6,-2,8,0,1.6,2,0,10,-2,2]);
  poly(g,white,[-4,0,0,-5,4,0,0,5]);g.restore();
}


var prints=[];
function card(g,x,y,r,z,flip,small,raw){
  place(g,x,y,r,z);g.scale(Math.max(.09,Math.abs(flip)),1);
  if(!raw&&g.drawImage&&typeof document!=='undefined'){
    var id=(flip<0?1:0)+(small?2:0),c=prints[id];
    if(!c){
      c=document.createElement('canvas');c.width=40;c.height=60;
      card(c.getContext('2d'),20,30,0,2,flip<0?-1:1,small,true);
      prints[id]=c;
    }
    g.drawImage(c,-10,-15,20,30);g.restore();return;
  }
  box(g,-10,-15,20,30,ink);box(g,-9,-14,18,27,ruby);box(g,-8,-13,16,25,flip<0?red:paper);
  if(flip<0){
    box(g,-7,-12,14,23,ruby);
    poly(g,gold,[-7,0,0,-10,7,0,0,10]);poly(g,red,[-5,0,0,-8,5,0,0,8]);
    poly(g,sun,[-3,0,0,-5,3,0,0,5]);
    if(!small)for(var s=-1;s<=1;s+=2)box(g,5*s-1,9*s-1,2,2,paper);
  }else{
    oval(g,2,-6,5.5,5.5,red);oval(g,1,-7,4.2,3.6,'#ff603a');
    poly(g,ink,[-8,0,-4,-4,1,3,6,1,8,0,8,12,-8,12]);
    poly(g,iron,[-8,2,-5,-1,0,5,6,3,-4,9,-8,7]);
    poly(g,green,[-8,-4,-5,-7,0,-5,-3,-4,4,-2,-3,-1]);
    poly(g,gold,[-8,8,-1,5,5,2,8,2,-2,8,-8,10]);
    if(!small){
      box(g,1,-5,7,1,white);box(g,-8,-10,6,1.3,white);
      box(g,-6,-4,2,7,ink);box(g,-4,9,7,1,red);
    }
  }
  g.restore();
}

function frost(g,a,w,v,front,name,pose,step){
  var t=v.calmN?0:sin((step||0)*pi*.5);
  for(var i=-1;i<=1;i+=2){
    place(g,i*3,0,i*(.25+.22*t),1);
    poly(g,dark,[-4,1,0,-6,3,-3,4,2]);poly(g,ice,[-3,1,0,-5,2,-2,3,1]);
    poly(g,lit,[-3,1,0,-5,0,0]);g.restore();
  }
}
function band(g,a,w,v){
  var t=v.calmN||!w.lunge?0:sin(w.lunge.t*pi);
  place(g,5+2*t,-7,-.3+.66*t,1);
  box(g,-3,-2,6,4,ink);box(g,-2,-1,4,2,gold);
  card(g,1,3,.32,.26,-1,true);g.restore();
}
function target(a,v){
  var w=v.vu[a.tid];return a.end&&a.end.x!=null?a.end:w&&!w.gone&&!w.u.veil?{x:w.x*16+8,y:w.y*16+8}:a;
}

function table(g,a,b,t,d,small,still){
  var open=still?1:out((t+.03)/.33),close=still?0:ramp((d-.31)/.43);
  place(g,b.x,b.y+5,0,1);g.scale(a.s*(.19+.81*open)*(1-.86*close),.55+.45*open);
  var size=small?.85:1;g.scale(size,size);
  poly(g,ink,[-68,-9,-49,-22,49,-22,68,-9,68,14,50,27,-50,27,-68,14]);
  poly(g,brass,[-66,-9,-49,-20,49,-20,66,-9,66,13,49,25,-49,25,-66,13]);
  poly(g,gold,[-66,-9,-49,-20,49,-20,66,-9,66,10,49,22,-49,22,-66,10]);
  poly(g,green,[-63,-8,-48,-19,48,-19,63,-8,63,8,48,20,-48,20,-63,8]);
  poly(g,'#21785b',[-56,-7,-44,-15,44,-15,56,-7,56,6,44,16,-44,16,-56,6]);
  for(var i=0;i<7;i++){
    var x=i*10-30;
    poly(g,a.taps[i]&&a.taps[i].hit?sun:ink,[x-4,21,x,18,x+4,21,x,24]);
  }
  if(!small)for(i=-1;i<=1;i+=2){
    box(g,56*i-1,-3,3,6,gold);box(g,56*i-3,-1,7,2,gold);
  }
  g.restore();
}
X.kind('wi_kr_agwi',{L:0,draw:function(g,p,f,time,v,x,y){
  if(!p.a){card(g,x,y,p.dx*.3,p.up?1.4:1,p.up?-1:1,p.lean,true);return;}
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.74)return;
  var b=target(a,v);
  g.save();g.globalAlpha*=1-ramp((d-.32)/.42);
  if(a.big)table(g,a,b,t,d,small,still);
  else{
    var q=still?1:out((t+.04)/.29),wide=a.end&&a.end.hit?1:0;
    place(g,b.x,b.y+6,0,q);
    oval(g,0,0,27+13*wide,6+4*wide,dark);
    oval(g,0,-1,24+12*wide,5+3*wide,blue);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      for(var i=0;i<a.taps.length;i++)if(a.taps[i].hit){
        var h=still?1:out((v.gclk-a.taps[i].at+.02)/.14),x=i*10+11;
        poly(g,blue,[x-8,1,x+10,-(10+7*i)*h,x+4,1]);
        poly(g,ice,[x-6,0,x+10,-(10+7*i)*h,x,0]);
        poly(g,lit,[x-6,0,x+10,-(10+7*i)*h,x-4,0]);
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});

function gaze(g,a,b,t,d,small,still){
  var k=a.taps.length,last=a.taps[k-1],u=still?1:out((t+.026)/.18);
  var blink=still||!last?0:1-ramp((t+a.at-last.at)/.14);
  for(var i=-1;i<=1;i+=2){
    place(g,b.x+a.s*i*(4+20*u),b.y-35-3*u,0,u*(small?.76:1));g.scale(a.s*i,1);
    g.rotate(-.09-.1*u);
    poly(g,ink,[-25,-15,26,-13,32,-5,25,0,35,8,19,9,23,15,-21,13,-25,4]);
    poly(g,blue,[-23,-13,24,-11,27,-8,21,0,29,7,14,7,16,12,-19,11,-23,4]);
    poly(g,dark,[-22,-11,21,-10,19,-1,24,6,-19,9]);
    box(g,-19,-10,12,1.5,ice);
    g.scale(1,.96-.68*blink);
    poly(g,ice,[-21,2,-10,-6,5,-7,22,-3,11,5,-6,7]);
    poly(g,white,[-20,2,-7,-3,16,-3,6,4,-6,5]);
    oval(g,-3,0,6,6,blue);oval(g,-3,0,3.6,5,ink);oval(g,-5,-2,1.7,1.7,white);
    g.restore();
  }
  for(i=0;i<3;i++){
    if(a.taps[i])continue;
    var h=still?.19:ramp((t-a.plan[i]+.19)/.19),s=(i-1)*a.s;
    var x=b.x+s*27*(1-h),y=b.y-25+25*h;
    stroke(g,x+s*6,y-12,x,y+5,0,4,blue,white);
    card(g,x,y,s*(.52-.3*h),.56+.12*h,still?-1:cos(h*pi),small);
  }
}

function glove(g,snap,curl,small){
  box(g,-12,-30,24,20,ink);box(g,-10,-28,20,16,ruby);box(g,-8,-28,7,15,red);
  poly(g,ink,[-14,-17,14,-17,19,-4,18,10,-18,10,-20,-6]);
  poly(g,iron,[-12,-15,12,-15,17,-4,16,8,-16,8,-18,-6]);
  poly(g,slate,[-12,-15,12,-15,16,-5,13,-2,2,-10,-14,-1]);
  box(g,-16,-19,32,8,ink);box(g,-15,-18,30,6,brass);box(g,-15,-18,30,4,gold);
  box(g,-12,-18,13,1.5,sun);
  for(var j=0;j<5;j++){
    var thumb=j===4,x=thumb?-16:(j-1.5)*9,y=thumb?-2:5;
    var r=thumb?.9-.62*curl:(1.5-j)*(.24-.08*snap-.2*curl);
    var len=(thumb?14:[18,23,21,16][j])*(1-.59*curl);
    place(g,x,y,r,1);
    box(g,-5,-1,10,len+3,ink);box(g,-3.7,0,7.4,len,brass);box(g,-3.7,0,5.4,len,gold);
    box(g,-3.7,len*.46,7.4,2,ink);box(g,-3.7,len*.46,5.4,1,red);
    box(g,-3.2,-1,6.4,3,sun);
    if(!small)box(g,-3,len*.6,1.6,len*.32,white);
    g.restore();
  }
  poly(g,ink,[-12,-2,0,-12,12,-2,0,10]);
  poly(g,gold,[-10,-2,0,-10,10,-2,0,8]);
  poly(g,ruby,[-8,-2,0,-8,8,-2,0,6]);poly(g,red,[-8,-2,0,-8,2,0,0,6]);
  poly(g,sun,[-5,-3,0,-7,-2,-2]);
}
function deal(g,a,b,t,d,small,still){
  var open=still?1:out((t+.02)/.28),end=a.end&&a.end.hit;
  var slip=still?.94:ramp((t-a.plan[3])/(a.span-.12-a.plan[3]));
  var rise=still?1:ramp((t-a.span+.57)/.23),drop=still?.78:ramp((t-a.span+.19)/.19);
  var catchIt=still?0:end?ramp(d/.16):0,pull=still?0:end?ramp((d-.14)/.45):0;
  var x=17*slip+19*(1-drop)+28*pull,y=-36+25*drop-38*pull;
  place(g,b.x,b.y,0,1);g.scale(a.s,1);
  if(!small){
    g.save();g.globalAlpha*=.18*open;
    poly(g,sun,[-40,-46,-28,-46,44,20,-63,20]);g.restore();
    place(g,-34,-52+6*open,-.06,open);
    box(g,-2,-25,4,19,ink);
    poly(g,ink,[-13,2,-7,-8,7,-8,13,2,12,5,-12,5]);
    poly(g,green,[-11,2,-6,-6,6,-6,11,2]);box(g,-8,-3,13,2,gold);
    oval(g,0,4,10,3,gold);oval(g,0,4,8,2,white);g.restore();
  }

  for(var i=0;i<6;i++){
    var h=a.taps[i],j=i%3-1,s=i<3?-1:1,flight=still?.7:ramp((t-a.plan[i]+.34)/.34);
    if(!h&&flight<=0||h&&!h.hit)continue;
    var u=h?still?1:out((a.at+t-h.at)/.27):0;
    var xx=-33*(1-flight)+(6*j+39)*s*u,yy=4*(1-flight)-sin(pi*flight)*(30+10*j)+(j*10-5)*u;
    place(g,xx,yy,s*(.35+flight*2.8+u+.36*j),.51-.21*u);
    g.globalAlpha*=1-ramp((t-a.span+.2)/.22);
    card(g,0,0,0,1,cos(flight*pi),small);g.restore();
  }

  var slide=-30+47*slip;
  card(g,slide+28*pull,12-42*pull,.1+.23*slip-.62*pull,1.08*(1-.3*pull),1,small);
  for(i=0;i<4;i++){
    place(g,-30,12-i*2,.1,.98);g.scale(1,.73);
    if(i<3){
      box(g,-10,-15,20,30,ink);box(g,-9,-14,18,28,i===1?paper:red);
    }else card(g,0,0,0,1,-1,small);
    g.restore();
  }
  if(rise>0){
    place(g,x,y-8*(1-rise),.23-.21*drop+.36*pull,.84+.17*drop);
    g.globalAlpha*=rise;
    glove(g,drop,catchIt,small);g.restore();
  }
  g.restore();
}

function contact(g,a,v,b,i,d,small,still){
  if(b.x==null||d>.54)return;
  var last=b===a.end;
  if(b.heal){
    var w=v.vu[a.id];
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      var f=still?.88:out(d/.54),x=b.x+(w.x*16+8-b.x)*f,y=b.y+(w.y*16+5-b.y)*f;
      g.save();g.globalAlpha*=1-ramp((d-.37)/.17);
      place(g,x,y-21*sin(f*pi),f*3,.37+(last?.14:0));
      card(g,0,0,0,1,-1,true);
      box(g,-6,-2,12,4,white);box(g,-2,-6,4,12,white);
      g.restore();g.restore();
    }
  }
  if(!b.hit||d>(last?.44:.16))return;
  var q=still?.48:d/(last?.44:.16),u=out(q),z=last?1:.52,C=a.big?gold:ice;
  place(g,b.x,b.y+3,0,z);
  g.globalAlpha*=1-ramp(q);
  for(var j=0;j<(small?4:8);j++){
    var r=j*pi/(small?2:4)+i*.28,dx=cos(r),dy=sin(r);
    var range=(j%2?29:41)*(1+u*.32);
    stroke(g,dx*14*u,dy*14*u,dx*range,dy*range,0,5,C,white);
  }
  spark(g,0,0,1.55*(1-.65*u),C);
  if(last&&a.loss){
    for(j=0;j<(small?2:4);j++){
      var side=j%2?-1:1;
      place(g,side*(16+u*(12+4*j)),u*(j*9-15),q*pi,1);
      poly(g,paper,[-3,-2,3,-2,2,2,-3,2]);box(g,-3,-2,5,1,red);g.restore();
    }
  }
  g.restore();
}
X.kind('dealHand',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;
  if(a.cut)return;
  var b=target(a,v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.72)return;
  g.save();g.globalAlpha*=1-ramp((d-.29)/.43);
  if(a.big)deal(g,a,b,t,d,small,still);
  else gaze(g,a,b,t,d,small,still);
  for(var i=a.taps.length-1;i>=0;i--){
    var h=a.taps[i],age=v.gclk-h.at;if(age>.54)break;
    if(!small||i===a.taps.length-1)contact(g,a,v,h,i,age,small,still);
  }
  g.restore();
}});

M.solo.agwi={floor:1,delay:.05,span:.76,
  scene:function(g,p){
    var a=p.deal;if(!a||a.cut||a.end)return;
    stroke(g,a.ox,a.oy+6,p.tx-25*a.s,p.ty+11,10,3,ink,a.big?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.deal;if(!a||a.cut||!a.end||!a.end.hit)return;
    for(var i=-1;i<=1;i+=2){
      var u=out(t),x=a.end.x+a.s*i*(34+17*u),y=a.end.y+11-30*sin(pi*t)+14*t;
      card(g,x,y,i*(u*2+.26),.43-.19*u,cos(t*pi*3),true);
      spark(g,x,y-8,.29,gold);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#101732',navy='#142d63',deep='#1654a0',blue='#128ddd',aqua='#00caca',surf='#70fff0',pale='#c4f8ff',white='#fffef5';
var kiln='#411c33',clay='#ab462e',ochre='#e47838',gold='#ffcf66';
function read(c,ev,i){
  var a=c.breaker,v=c.V,e=ev[i],r={at:v.gclk,hits:[],wave:e.t==='beat',x:e.from[0]*16+8,y:e.from[1]*16+12};
  a.beats.push(r);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.series===c.qid)r.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(!e.last)continue;
    if(h.t==='status'&&(h.s==='wet'||h.s==='slow')){
      var sign=w.u.st[h.s];
      if(sign&&(!c.ally||sign.by===a.id))M.clasp(c,w,'st',h.s,h.s==='wet'?drip:undertow);
    }
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.moves.push({id:h.id,x:w.x*16+8,y:w.y*16+13,tx:h.x*16+8,ty:h.y*16+13});
  }
  if(e.last)a.end=r;
  if(!r.hits.length)return;
  if(e.last)c.boom('quakeHit').sfx('water').shake(a.big?.44:.33).stop(a.big?.084:.063);
  else if(a.beats.length===1)c.boom('punch').shake(.18);
  else if(r.wave)c.sfx('water');
  if(!c.calm&&r.wave)c.light(e.from[0],e.from[1],e.last?49:32,surf,.55,.24);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jinbe',big),{guest:'jinbe',own:1,tier:big?5:4,
    motion:big?'물 상어 둘을 맞부딪쳐 물살로 밀기':'물방울로 기와를 깨고 세 겹 파도 보내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.17).castPose(surf).sfx('charge');
      var a=M.bindCast(c,'breaker',read,{big:big,beats:[],moves:[],times:M.beatTimes(c.S),
        s:c.u.face<0?-1:1,x:c.ux*16+8,y:c.uy*16+12});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('wi_opn_jinbe',{a:a,dur:c.e.dur+1.12});
        c.fx('doubleBreach',{a:a,dur:c.e.dur+.71});
      }
    },cancel:M.cancelCast
  });
});
function pearl(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,navy,[-5,0,-2,-5,0,-9,5,-2,5,2,2,5,-2,5,-5,3]);
  poly(g,blue,[-4,0,0,-7,4,0,3,3,0,4,-3,3]);
  poly(g,surf,[-4,0,0,-6,2,-3,-2,1,-1,3,-4,2]);
  g.fillStyle=white;g.fillRect(-2,-2,2,2);g.restore();
}

function drip(g,a,w,v,front,spn,pose,step){
  var k=v.calmN?.5:(v.gclk-a.end.at)*1.8%1;
  var s=!v.calmN&&step%2?-1:1;
  pearl(g,-6*s,-9+7*k,.46-.11*k);
  g.fillStyle=pale;g.fillRect(5*s,-5+k*3,1.8,2);
}
function undertow(g,a,w,v){
  var t=v.calmN?0:sin((v.gclk-a.end.at)*5);
  for(var s=-1;s<=1;s+=2){
    place(g,s*t,-2,0,.89);g.scale(s,1);
    poly(g,navy,[-8,-5,-3,-1,4,-1,8,-6,8,0,6,2,-4,2,-8,0]);
    poly(g,surf,[-7,-3,-2,0,4,0,7,-4,6,1,-4,1]);g.restore();
  }
}
function tile(g,x,y,z,k){
  place(g,x,y,k,z);
  poly(g,kiln,[-9,-4,-1,-1,8,-4,10,0,7,3,-2,6,-10,2]);
  poly(g,clay,[-8,-2,0,0,8,-3,8,1,-1,4,-8,1]);
  poly(g,ochre,[-8,-2,0,0,8,-3,8,-1,0,2,-8,0]);
  poly(g,gold,[-8,-2,0,0,-1,1,-7,-1]);g.restore();
}

function pottery(g,a,v){
  var small=M.compact(v),still=v.calmN,n=small?2:4,t=v.gclk-a.at;
  var d=a.beats.length?v.gclk-a.beats[0].at:0;
  if(d>.72)return;
  g.save();g.globalAlpha*=1-ramp((d-.39)/.31);
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,u=i<2?1:-1,x=s*(i<2?30:44),y=u*18;
    for(var j=0;j<(small?2:3);j++){
      var k=still?(d?.67:0):sat((d-.034*(2-j)-i*.019)/.54);
      if(k===1)continue;
      var r=still?1:.52+.48*out((t-.038*j)/.12);
      if(!k)tile(g,x,y-j*5,.94*r,-s*.06);
      else for(var b=-1;b<=1;b+=2){
        var mix=sin(4*i+3*j+b);
        tile(g,x+b*4+s*k*(19+7*j+9*mix)+b*k*8,y-j*4+u*k*13-sin(pi*k)*(12+j*7-9*mix),.48+.11*mix,b*k*(4+j+3*mix));
      }
    }
  }
  g.restore();
}
function crest(g,t,r,z){
  place(g,cos(t)*r,sin(t)*r*.59,t,z);
  poly(g,navy,[-6,-12,5,-5,11,-8,8,-1,15,3,9,9,2,12,-4,7,-6,2]);
  poly(g,blue,[-5,-9,5,-4,9,-6,6,0,13,3,6,9,-3,6,0,2]);
  poly(g,aqua,[-3,-7,3,-3,7,-4,4,0,11,4,2,7,4,3,0,3]);
  poly(g,pale,[4,-3,9,-6,7,0,13,3,8,6,9,3,5,2]);
  g.fillStyle=white;g.fillRect(13,-3,2.5,2.5);g.restore();
}
function swell(g,r,q,last,small){
  var n=small?6:last?13:8;
  place(g,r.x,r.y,0,1);
  g.globalAlpha*=1-ramp((q-.3)/.69);
  var len=13+out(q)*(last?53:34);
  for(var i=0;i<n;i++){
    var t=i*2*pi/n+.31*q;
    g.beginPath();g.ellipse(0,0,len,len*.59,0,t,t+6/n);
    g.lineWidth=last?8:4;g.strokeStyle=deep;g.stroke();
    g.lineWidth=last?4:2;g.strokeStyle=surf;g.stroke();
    crest(g,t,len,(last?1.05:.65)*(1-q*.32));
  }
  g.restore();
}
X.kind('wi_opn_jinbe',{L:0,draw:function(g,p,f,time,v,cx,cy){

  if(!p.a){
    var k=p.still?.46:sat(f),lean=p.lean||p.still;
    place(g,cx,cy,Math.atan2(p.dy,p.dx),1);
    g.globalAlpha*=X.env(f,.08,.23);
    swell(g,{x:0,y:0},k,p.up,lean);
    if(p.up){
      place(g,34*k-17,-24*sin(pi*k),-.7*cos(pi*k),lean?.56:.84);
      shark(g,k,lean);g.restore();
    }else pearl(g,k*18,-12-16*sin(pi*k),1.3);
    g.restore();return;
  }
  var a=p.a;if(a.cut)return;
  var w=v.vu[a.id],small=M.compact(v),still=v.calmN,i;
  for(i=0;i<a.beats.length;i++){
    var b=a.beats[i],last=b===a.end;
    if(!b.wave)continue;
    var q=(v.gclk-b.at)/(last?.85:.38);
    if(q<1)swell(g,b,still?.4:q,last,small);
  }
  var x=w?w.x*16+8:a.x,y=w?w.y*16+12:a.y;
  place(g,x,y,0,1);
  if(!a.big)pottery(g,a,v);
  if(!a.end){

    var pull=still?.38:sat((v.gclk-a.at)/(a.times[0]*2)),turn=still?0:(v.gclk-a.at)*3;
    var rad=17+14*(1-pull);
    for(i=0;i<3;i++){
      var angle=i*2*pi/3+turn;
      g.beginPath();g.ellipse(0,0,rad,rad*.55,0,angle,angle+1.67);
      g.lineWidth=3;g.strokeStyle=deep;g.stroke();
      g.lineWidth=1.4;g.strokeStyle=surf;g.stroke();
      if(!small)pearl(g,rad*cos(angle),rad*.55*sin(angle),.59);
    }
  }
  g.restore();
  if(!a.end)return;
  var d=v.gclk-a.end.at;if(d>.8)return;
  for(i=0;i<a.moves.length;i++){
    var z=a.moves[i],u=v.vu[z.id],slide=d<.16&&u&&!u.gone&&!u.u.veil&&!still;
    var tx=slide?u.x*16+8:z.tx,ty=slide?u.y*16+13:z.ty;
    place(g,z.x,z.y,Math.atan2(ty-z.y,tx-z.x),1);
    g.globalAlpha*=1-ramp((d-.17)/.62);
    var len=Math.hypot(tx-z.x,ty-z.y);
    stroke(g,-3,0,len+3,0,2,8,deep,aqua);
    stroke(g,0,1,len,0,2,3,blue,white);
    g.restore();
  }
}});

function shark(g,q,small){
  var tail=sin(pi*q*3)*.36;
  place(g,-12,0,tail,1);
  poly(g,ink,[3,-5,-5,-3,-17,-12,-14,-1,-19,9,-5,4,4,4]);
  poly(g,deep,[2,-3,-6,-2,-15,-9,-12,-1,-16,7,-4,2,4,2]);
  poly(g,surf,[-6,-2,-15,-9,-13,-4,-5,0,-14,5,-4,2]);g.restore();
  poly(g,ink,[-19,-2,-11,-5,-8,-15,0,-8,11,-8,19,-5,25,0,21,5,11,9,4,10,-5,15,-3,8,-13,5]);
  poly(g,deep,[-17,-1,-10,-4,-7,-12,0,-6,10,-7,17,-4,23,0,20,4,9,8,-1,6,-4,12,-2,6,-12,3]);
  poly(g,blue,[-15,-1,-8,-4,-6,-9,0,-6,10,-6,17,-4,22,0,14,2,0,3,-8,0]);
  poly(g,aqua,[-13,-1,-6,-4,6,-6,15,-4,18,-2,8,-3,-2,1,-4,-1,-8,0]);
  poly(g,pale,[-12,2,-2,3,5,1,21,1,20,4,11,8,5,8,-4,5]);
  poly(g,ink,[9,2,23,0,18,5,11,5]);
  poly(g,white,[12,2,14,4,15,1,17,3,19,1]);
  poly(g,navy,[-4,4,2,4,-4,12]);
  poly(g,surf,[-11,-3,-7,-12,-6,-5,4,-7,10,-6,-3,-4,-7,-1]);
  oval(g,14,-2,2.2,2.1,ink);oval(g,14,-2,1,1,gold);
  if(!small){
    for(var i=0;i<3;i++)stroke(g,4+i*2,-2,3+i*2,2,1,1.3,navy,surf);
    g.fillStyle=white;g.fillRect(8,-6,4,1);g.fillRect(-2,-3,2,1.5);g.fillRect(-7,0,2,1.5);
  }
}
X.kind('doubleBreach',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var still=v.calmN,small=M.compact(v),d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,j;
  var x=a.end?a.end.x:w.x*16+8,y=a.end?a.end.y:w.y*16+12;
  if(!a.beats.length){
    var k=still?.57:sat(t/a.times[0]);
    var py=y-9-23*(1-k),px=x+11*a.s;
    pearl(g,px,py,1.35+.58*sin(pi*k));
    if(!small){
      stroke(g,px-6,py-3,px-2,py-10,-2,2,white,pale);
      for(j=0;j<4;j++){
        var r=(still?0:k*3)+j*pi/2;
        pearl(g,px+cos(r)*(23-14*k),py+sin(r)*9,.48);
      }
    }
  }
  if(a.big&&a.beats.length>=4&&d<.16){
    var q=still?.58:a.end?1:sat((t-a.times[3])/(a.times[6]-a.times[3]));
    for(var s=-1;s<=1;s+=2){
      var rise=sin(pi*q),z=(small?.56:1)*(.59+.49*rise);
      var px=x+s*(64-52*q),py=y-5-38*rise;
      place(g,px,py,0,1);
      g.scale(-s,1);g.globalAlpha*=(1-ramp(d/.15))*out(q/.25);
      if(!small){

        var tx=-(9+52*q),ty=12+38*rise;
        stroke(g,0,0,tx,ty,16+43*q,16,deep,aqua);
        stroke(g,-5,0,tx,ty,14+40*q,6,surf,white);
        stroke(g,-7,-3,tx+11,ty,10+31*q,5,blue,pale);
        pearl(g,tx+5,ty-7,.88);pearl(g,tx-4,ty-17,.65);
      }
      g.rotate(-1.03*cos(pi*q));g.scale(z,z);

      if(!small){g.translate(24,0);g.scale(1.27,1.17);g.translate(-24,0);}
      shark(g,q,small);g.restore();
    }
  }
  var n=a.beats.length;
  if(!n)return;
  var b=a.beats[n-1],age=(v.gclk-b.at)/(a.end?.39:.15);
  if(age>=1)return;
  for(j=0;j<b.hits.length;j++){
    var h=b.hits[j],fwd=Math.atan2(h.y-b.y,h.x-b.x);
    place(g,h.x,h.y,fwd,1);g.globalAlpha*=1-ramp(age);
    for(var i=-1;i<=1;i+=2){
      var len=still?9:6+out(age)*(a.end?15:6);
      stroke(g,0,0,len,i*7,-i*5,4,aqua,white);
      if(!small)pearl(g,len,i*7,.43);
    }
    g.restore();
  }
}});
M.solo.jinbe={floor:1,delay:.04,span:.94,
  scene:function(g,p){
    var a=p.breaker;if(!a||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+8*s,p.y+3,p.x+s*27,p.y+8,7,6,blue,pale);
  },
  draw:function(g,p,t,v){
    var a=p.breaker,b=a&&a.end;if(!b||a.cut)return;
    var n=M.compact(v)?6:14;
    for(var i=0;i<n;i++){
      var r=i*pi*2/n,q=sat((t-.06*(i%4))/.82);
      var len=19+q*(i%2?52:39),rise=4*q*(1-q)*(i%3?28:44);
      if(q>0&&q<1)pearl(g,b.x+len*cos(r),b.y+len*.56*sin(r)-rise,.47+.56*sin(q*pi));
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp;
var ink='#1e1431',iron='#46435f',steel='#a2aec3',white='#fffef0',cream='#ffe6b5';
var brass='#a56035',gold='#ffbc3c',sun='#fffc98',green='#0c623f',mint='#67ffae';
var jade=[green,'#22c377',mint],fire=['#931334','#ff4334','#ffb833'],bloom=[brass,gold,sun];
function read(c,ev,i){
  var a=c.heels,v=c.V,e=ev[i],n=a.taps.length,b={at:v.gclk,hits:[],n:n};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.v>0&&h.by===a.id)a.gifts.push({id:h.id,n:h.v});
      if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+13};
      continue;
    }
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0&&!w.u.dead&&w.u.buffs.def&&w.u.buffs.def.p===h.p){
      M.clasp(c,w,'buffs','def',split);a.cracks.push(h.id);
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom(a.big?'quakeHit':'slam').shake(a.big?.38:.23).stop(a.big?.079:.047);
    if(!c.calm)c.light(b.hits[0].x/16-.5,b.hits[0].y/16-.5,38,a.C[1],.66,.24);
  }else if(!(n%4))c.sfx('kick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rocklee',big),{tier:big?5:4,guest:'rocklee',own:1,
    motion:big?'붉은 소용돌이로 내려찍고 아군에게 꽃잎 보내기':'발목의 추를 떼고 붕대를 풀어 차올리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.16).castPose(big?gold:mint).sfx('swoosh');
      var a=M.bindCast(c,'heels',read,{big:big,C:big?fire:jade,ox:c.ux*16+8,oy:c.uy*16+8,
        s:c.u.face<0?-1:1,span:c.e.dur,plan:M.beatTimes(c.S),taps:[],gifts:[],cracks:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('wi_opn_rocklee',{a:a,dur:a.span+.94});
        c.fx('heelBoot',{a:a,dur:a.span+.94});
      }
    },cancel:M.cancelCast
  });
});

function split(g,a,w,v){
  var t=v.calmN||!w.hit?0:sin(pi*w.hit.t);
  place(g,5,-6,0,1);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.translate(.5+t,0);
    poly(g,ink,[0,-4,4,-3,4,1,0,4,1,0,0,-1]);
    poly(g,steel,[1,-3,3,-2,3,1,1,2,2,0,1,-1]);
    poly(g,a.C[2],[0,-3,1,-1,2,0,1,3,1,0,0,-1]);g.restore();
  }
  g.restore();
}

function boot(g,C,small,curl){

  if(curl!=null){
    var y=-14+curl*8;
    stroke(g,-11,-14,-42,y,-16*curl,7,ink,brass);
    stroke(g,-11,-14,-41,y,-16*curl,5,cream,white);
    if(!small)stroke(g,-9,-13,-31,y+5,-3+12*curl,3,brass,cream);
  }
  poly(g,ink,[-17,-18,-1,-18,2,-8,11,-6,18,-7,22,-3,20,3,11,7,-17,6]);
  poly(g,C[0],[-15,-16,-3,-16,0,-7,10,-4,18,-6,20,-2,16,2,-15,2]);
  poly(g,C[1],[-15,-8,-2,-10,2,-5,16,-3,14,0,-8,-2,-15,0]);
  poly(g,iron,[-15,1,12,2,19,-1,18,2,11,5,-15,4]);
  poly(g,steel,[-15,1,12,2,19,-1,14,3,-15,3]);
  poly(g,gold,[9,-5,17,-6,20,-3,19,-1,12,1]);
  poly(g,sun,[11,-5,17,-6,20,-3,14,-4]);
  poly(g,brass,[-16,-16,-2,-17,-1,-9,-15,-7]);
  poly(g,cream,[-16,-16,-2,-17,-2,-14,-16,-13]);
  poly(g,white,[-15,-12,-2,-14,-2,-11,-15,-9]);
  poly(g,cream,[-15,-15,-1,-11,-1,-9,-16,-12]);
  poly(g,ink,[-14,-4,-10,-9,-5,-5,-10,0]);
  poly(g,gold,[-13,-4,-10,-7,-7,-5,-10,-1]);
  poly(g,white,[-12,-4,-10,-7,-10,-3]);
  if(!small)for(var j=0;j<3;j++){
    var x=-6+j*4;
    poly(g,C[2],[x,-7,x+3,-6,x,-1,x-2,-2]);
  }
}

function weight(g,C){
  poly(g,ink,[-10,-6,-7,-9,7,-9,10,-6,10,4,7,8,-7,8,-10,4]);
  poly(g,iron,[-8,-5,-6,-7,6,-7,8,-5,8,4,5,6,-6,6,-8,3]);
  poly(g,steel,[-8,-5,-6,-7,6,-7,8,-5,5,-4,-6,-4]);
  poly(g,C[0],[-8,-2,8,-3,8,3,-8,4]);
  poly(g,C[1],[-8,-2,8,-3,8,-1,-8,1]);
  poly(g,gold,[-3,-4,3,-4,3,3,-3,3]);poly(g,ink,[-1,-2,1,-2,1,1,-1,1]);
}
function petal(g,x,y,r,k,C){
  place(g,x,y,r,k);
  poly(g,C[0],[0,0,2,-9,10,-13,10,-4,6,-1]);
  poly(g,C[1],[0,0,4,-9,10,-13,8,-6,6,-3]);
  poly(g,C[2],[1,0,5,-8,9,-11,6,-5]);g.restore();
}
function blossom(g,C,k,small){
  for(var i=0;i<(small?5:8);i++){
    var r=i*2*pi/(small?5:8);
    place(g,0,0,r,k);
    poly(g,ink,[1,0,10,-3,18,-1,28,-6,16,2,10,1,5,4]);
    poly(g,C[1],[1,0,11,-2,17,0,8,0,5,2]);
    petal(g,8,0,.75,.82,C);g.restore();
  }
}
X.kind('wi_opn_rocklee',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(!a){
    place(g,x,y,p.dx*.2,1);weight(g,p.up?fire:jade);
    g.fillStyle=white;g.fillRect(-6,-7,6,1);g.restore();return;
  }
  if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.85)return;
  var land=still?1:out((t+.02)/.29),dy=still?0:sin(land*pi)*14;
  g.save();g.globalAlpha*=1-ramp((d-.36)/.49);
  for(var i=-1;i<=1;i+=2){
    var xx=a.ox+i*(5+13*land),yy=a.oy+8;
    oval(g,xx,yy+1,8*land,2.4*land,ink);
    place(g,xx,yy-dy-4,i*(.54+land*2.8),.56);weight(g,a.C);g.restore();
  }
  if(a.end){
    var k=still?1:out((d+.035)/.26);
    for(i=0;i<a.end.hits.length;i++){
      var b=a.end.hits[i];place(g,b.x,b.y+6,0,1);g.scale(1,.51);
      blossom(g,a.C,k*(a.big?1.12:.87),small);g.restore();
    }
    if(a.jump){
      var h=a.jump;
      for(i=-1;i<=1;i+=2){
        stroke(g,h.x,h.y,h.x+i*23*k,h.y-5,-5,4,a.C[0],a.C[2]);
        petal(g,h.x+14*i*k,h.y-2,.43*i,k*.58,a.C);
      }
    }
  }
  g.restore();
}});

function spiral(g,C,x,y,size,t,height,small){
  place(g,x,y,0,size);
  var count=small?12:22;
  for(var i=0;i<count;i++){
    var q=i/count,z=(i+1)/count;
    var a=t+q*4*pi,b=t+z*4*pi;
    var r=6+q*21,s=6+z*21;
    var x0=r*cos(a),y0=-height*q+sin(a)*r*.27,x1=s*cos(b),y1=-height*z+sin(b)*s*.27;
    var w=1.2+q*3.7,front=sin((a+b)*.5)>0;
    poly(g,front?ink:C[0],[x0,y0-w,x1,y1-w,x1,y1+w,x0,y0+w]);
    poly(g,front?cream:C[1],[x0,y0-w+.8,x1,y1-w+.8,x1,y1+w-.8,x0,y0+w-.8]);
    if(front&&!small)poly(g,white,[x0,y0-w+.8,x1,y1-w+.8,x1,y1,x0,y0]);
  }
  g.restore();
}

function kick(g,a,b,q,small,still,lead){
  var C=a.C,s=a.s*(b.n%2?-1:1),main=b.n%b.hits.length;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],r=still?.46:out(q);
    place(g,h.x,h.y,0,i===main?1:.74);
    g.scale(s,1);g.rotate(a.big?(b.n%4)*.85-.8:-.18-.6*r);
    g.globalAlpha*=(lead?1:.45)*(1-ramp((q-.44)/.56));
    stroke(g,-22,8,15,-6,-20+9*r,9,C[0],C[1]);
    stroke(g,-25,5,18,-6,-17+8*r,3,C[2],white);
    poly(g,white,[-8,0,-2,-2,0,-9,2,-2,8,0,1,2,0,8,-2,1]);
    if(i===main&&lead){
      place(g,-14+21*r,8-15*r,-.04-.53*r,.73);boot(g,C,small,r*2-1);g.restore();
    }
    g.restore();
  }
}
function lift(g,a,h,d,small,still){
  var q=still?.76:out((d+.028)/.33),off=still?0:ramp((d-.22)/.33);
  place(g,h.x,h.y+5,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((d-.33)/.28);
  spiral(g,a.C,0,0,(.45+.61*q)*(1-.6*off),still?0:d*21,53,small);
  place(g,-7+10*q,-28*q-.5,-.13-1.14*q,.94*(1-off));
  boot(g,a.C,small,1-q*1.6);g.restore();
  g.restore();
}
function dive(g,a,h,t,d,small,still){
  var ready=still?1:ramp((t-a.span+.45)/.19),down=still?.59:ramp((t-a.span+.24)/.25);
  var off=still?0:ramp((d-.11)/.33),C=a.C;
  if(!ready||d>.44)return;
  place(g,h.x,h.y,0,1);g.scale(a.s,1);g.globalAlpha*=ready*(1-off);
  var wide=1.08-.29*down+.43*off;
  spiral(g,C,0,0,wide,still?0:-25*t,45-16*down,small);
  for(var i=-1;i<=1;i+=2){
    stroke(g,i*28,-47,i*7,-2,i*23,6,C[0],C[1]);
    stroke(g,i*26,-48,i*6,-2,i*23,2,gold,white);
  }
  place(g,11-11*down,-32+29*down,.44-.77*down,1.06);boot(g,C,small,down-.32);
  g.restore();g.restore();
}

function finish(g,a,d,small,still){
  var C=a.C,u=still?.79:out((d+.025)/.28);
  if(d>.63)return;
  for(var i=0;i<a.end.hits.length;i++){
    var h=a.end.hits[i];
    place(g,h.x,h.y+3,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.22)/.41);
    for(var j=-1;j<=1;j+=2){
      stroke(g,0,1,j*(14+9*u),-16*u,j*11,6,C[1],white);
      petal(g,j*17*u,4-19*u,j*.46,u*.76,C);
      if(!small)petal(g,j*9*u,5-27*u,j*1.42,u*.49,C);
    }
    if(i)spiral(g,C,0,0,.48*u,still?0:26*d,25,small);
    g.restore();
  }
}

function gifts(g,a,v,d,small,still){
  var q=still?1:ramp(d/.55);
  if(d>.84)return;
  var b=a.end.hits[0]||{x:a.ox,y:a.oy};
  for(var i=0;i<a.gifts.length;i++){
    var w=v.vu[a.gifts[i].id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+2,k=sin(q*pi),tx=b.x+(x-b.x)*q,ty=b.y+(y-b.y)*q-14*k;
    g.save();g.globalAlpha*=1-ramp((d-.55)/.29);
    if(!small&&k>.02)stroke(g,b.x,b.y,tx,ty,-18*k,4*k,brass,gold);
    for(var j=-1;j<=1;j+=2){
      place(g,tx+j*4,ty+3,0,1);g.scale(j,1);
      petal(g,0,0,.45*(1-q),.69,q<.78?fire:bloom);g.restore();
    }
    if(q>.82)poly(g,white,[tx-4,ty,tx-1,ty-1,tx,ty-6,tx+1,ty-1,tx+4,ty,tx,ty+4]);
    g.restore();
  }
}
X.kind('heelBoot',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  var latest=a.taps[a.taps.length-1],C=a.C;
  if(!a.end&&(!latest||!latest.hits.length)){
    var u=still?.5:out((t+.02)/Math.max(.08,a.plan[0]));
    place(g,a.ox,a.oy,0,1);g.scale(a.s,1);
    stroke(g,-22,3,16,-7,-26,8,C[0],C[1]);
    place(g,13*u,-6-7*u,-.49*u,.65);boot(g,C,small);g.restore();g.restore();
  }
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],age=v.gclk-b.at;if(age>.18)break;
    if(b===a.end||!b.hits.length||i<a.taps.length-2||small&&b!==latest)continue;
    kick(g,a,b,still?.39:age/.18,small,still,b===latest);
  }
  var h=latest&&latest.hits[0];
  if(h&&a.big)dive(g,a,h,t,d,small,still);
  if(!a.end)return;
  if(h&&!a.big&&d<.61)lift(g,a,h,d,small,still);
  finish(g,a,d,small,still);
  if(a.gifts.length)gifts(g,a,v,d,small,still);
}});
M.solo.rocklee={floor:1,delay:.04,span:.81,
  scene:function(g,p){
    var a=p.heels;if(!a||a.cut||a.end)return;
    var h=a.taps[a.taps.length-1];
    if(!h)return;
    for(var i=0;i<h.hits.length;i++){
      var b=h.hits[i];
      stroke(g,a.ox,a.oy+6,b.x,b.y+6,9+i*4,2,a.C[0],a.C[2]);
    }
  },
  draw:function(g,p,t,v){
    var a=p.heels;if(!a||a.cut||!a.end)return;
    var q=out(t);
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i];
      for(var s=-1;s<=1;s+=2){
        var z=s*(q*26+5),k=sin(pi*t);
        petal(g,h.x+z,h.y+6-28*k,s*q*pi,.68*(1-.64*q),fire);
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#171632',plum='#493065',wine='#942750',pink='#fe4c87',rose='#ffadbe';
var moss='#15544c',fern='#2d9d5f',lime='#aeec56',mint='#7bffdc',ice='#cdf8f9';
var copper='#a64e24',amber='#ff942d',gold='#ffcf36',sun='#fff58c',milk='#fffdf2';
function pos(w){return {id:w.u.id,x:w.x*16+8,y:w.y*16+7};}
function read(c,ev,i){
  var a=c.pollen,v=c.V,e=ev[i],b={at:v.gclk,last:e.last,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={from:pos(w),x:h.x*16+8,y:h.y*16+7};
      continue;
    }
    if(e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hits.push(pos(w));
    if(e.last&&h.t==='status'&&h.s==='mark'&&!w.u.dead){
      var mark=w.u.st.mark;
      if(mark&&mark.p===a.power&&mark.t>0&&(!c.ally||mark.by===a.id)){
        M.clasp(c,w,'st','mark',bud);a.marks.push(h.id);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('starFall').stop(a.big?.049:.031).shake(a.big?.23:.13);
  else if(e.t==='beat')c.sfx('star').shake(.058);
}
D.pollenCast=function(c,big){
  D.WI_FXH.con(c);
  c.dim(c.e.dur+.32).castPose(gold).sfx('star');
  var s=c.u.face<0?-1:1,x=c.ux*16+8,y=c.uy*16+7;
  var mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
  var a=M.bindCast(c,'pollen',read,{big:big,s:s,x:x,y:y,tiles:c.tiles,span:c.e.dur,
    plan:M.beatTimes(c.S),power:mark.p,taps:[],marks:[],gifts:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('pollenBed',{a:a,dur:a.span+.88});
    c.fx('wi_scr_tinker',{a:a,dur:a.span+.91});
  }
};
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function flash(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-10,0,-2,-2,0,-14,2,-2,10,0,2,2,0,14,-2,2]);
  poly(g,milk,[-7,0,-1,-1,0,-9,1,-1,7,0,1,1,0,9,-1,1]);g.restore();
}
function leaf(g,x,y,r,z,bright){
  place(g,x,y,r,z);
  poly(g,ink,[-1,0,-8,-9,-7,-16,2,-23,8,-16,7,-9]);
  poly(g,moss,[0,0,-7,-10,-6,-16,2,-22,7,-16,6,-10]);
  poly(g,bright?mint:lime,[0,-1,-6,-12,-5,-16,2,-22,0,-10]);
  poly(g,fern,[1,-6,2,-18,6,-15,6,-11]);
  poly(g,ice,[0,-3,0,-13,2,-19]);g.restore();
}

function bell(g,k,quiet){
  var w=quiet?0:k*4;
  place(g,0,3,quiet?0:.27*k,1);
  poly(g,ink,[-14,10,-10,6,-7,-6,-3,-10,5,-10,9,-5,11,4,15,10,8,13,-9,13]);
  poly(g,copper,[-12,10,-8,6,-4,-8,4,-9,9,-4,10,5,13,10,7,12,-7,12]);
  poly(g,amber,[-12,10,-8,5,-6,-5,0,-9,6,-7,9,1,8,4,3,9,-2,6,-7,9]);
  poly(g,gold,[-9,7,-6,-5,-2,-7,2,-6,6,0,7,7,1,5,-1,7,-5,4]);
  poly(g,milk,[-7,3,-5,-4,-2,-6,-3,1,-5,-1]);
  poly(g,milk,[-13,10,-6,7,-2,9,3,7,8,9,13,9,9,11,3,9,-2,11,-6,9]);
  poly(g,ink,[-2,10,1,10,w+2,18,w-2,18]);
  poly(g,gold,[-1,10,1,10,w,18]);
  place(g,w,18,0,.87);
  poly(g,ink,[-5,0,0,-5,5,0,0,6]);poly(g,sun,[-4,0,0,-4,4,0,0,5]);
  box(g,-2,-2,3,3,milk);g.restore();
  leaf(g,0,-8,-.98,.69,false);leaf(g,0,-7,.96,.78,false);
  poly(g,ink,[-8,-9,-4,-14,4,-14,9,-9,5,-7,3,-4,-1,-8,-5,-5]);
  poly(g,lime,[-7,-10,-3,-13,4,-13,8,-9,4,-9,3,-6,-1,-10,-4,-7]);g.restore();
}
function petal(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-2,1,-7,-10,-6,-16,-1,-21,1,-18,4,-20,7,-11,4,-4]);
  poly(g,hot?wine:moss,[-1,1,-6,-10,-5,-16,-1,-20,1,-17,4,-19,6,-11,3,-4]);
  poly(g,hot?pink:mint,[0,-2,-5,-10,-5,-16,-1,-20,1,-17,4,-19,5,-13,2,-8]);
  poly(g,hot?rose:ice,[-3,-9,-5,-14,-1,-20,1,-17,4,-19,4,-16,0,-13]);
  poly(g,milk,[-5,-15,-1,-20,1,-17,-2,-16]);
  g.restore();
}

function clock(g,t,k,small,quiet){
  var angle=quiet?0:t*pi*2;
  for(var j=0;j<8;j++){
    var r=j*pi/4+angle*.38;
    place(g,0,0,r,1);petal(g,0,-7,.21+.13*k,.86+.1*k,j%2===0);g.restore();
  }
  place(g,0,0,-angle,1);
  for(var i=0;i<2;i++){
    g.beginPath();
    for(j=0;j<8;j++){
      g.rotate(pi/4);g.rect(-3+i,-16+i,6-2*i,6-2*i);
    }
    g.fillStyle=i?gold:ink;g.fill();
  }
  g.restore();
  oval(g,0,0,14,14,ink);oval(g,0,0,12.6,12.6,copper);oval(g,0,-1,12,12,gold);
  oval(g,0,0,10,10,plum);oval(g,0,1,9,9,ink);
  g.beginPath();
  for(j=0;j<8;j++){
    g.rotate(pi/4);g.rect(-.8,-9,1.6,j%2?1.6:3);
  }
  g.fillStyle=sun;g.fill();
  place(g,0,0,angle,1);
  poly(g,mint,[-1,1,-1,-5,0,-10,1,-5,1,1]);g.restore();
  place(g,0,0,1.24+angle*.33,1);
  poly(g,pink,[-2,1,0,-7,2,1]);g.restore();
  flash(g,0,0,0,.32,sun);box(g,-1,-1,2,2,milk);
  if(!small)for(j=0;j<4;j++){
    r=j*pi*.5+angle*.38+.22;
    flash(g,25*sin(r),-25*cos(r),r,.31+.15*k,sun);
  }
}
function flower(g,a,x,y,t,k,d,small,quiet){
  var z=(1-ramp(d/.61))*(.53+.47*out(t/.16));
  if(z<=0)return;
  place(g,x,y,0,z);g.scale(a.s,1);
  if(a.big)clock(g,t,k,small,quiet);
  else bell(g,k,quiet);
  if(!small){

    g.beginPath();
    for(var j=0;j<12;j++){
      var b=j*pi/6+t*2,r=(a.big?26:19)+4*sin(5*t+j),s=j%3?1.4:2.3;
      g.rect(Math.round(cos(b)*r),Math.round(sin(b)*r+2),s,s);
    }
    g.fillStyle=sun;g.fill();
  }
  g.restore();
}

function center(a){
  return {x:a.x-31*a.s,y:a.y+(a.y<43?32:-33)};
}
function vine(g,a,h,z){
  var x=a.x,y=a.y;
  stroke(g,x,y+4,h.x,h.y,21*a.s,6*z,moss,lime);
  if(!a.big)stroke(g,x+1,y+4,h.x,h.y-11,28*a.s,3*z,fern,mint);
  leaf(g,x-a.s*6,y-3,-a.s*1.31,.87*z,a.big);
  leaf(g,x-a.s*10,y-9,a.s*.18,.7*z,false);
}
function flare(g,x,y,j,z,big){
  place(g,x,y,j,z);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    poly(g,ink,[-2,-2,-4,-7,0,-13,4,-7,2,-2]);
    poly(g,big?pink:amber,[-1,-2,-3,-7,0,-12,3,-7,1,-2]);
    poly(g,big?ice:sun,[-1,-5,0,-11,2,-7]);
  }
  flash(g,0,0,.37,.54,big?gold:mint);g.restore();
}
X.kind('pollenBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var h=center(a),d=a.end==null?0:v.gclk-a.end,k=1-ramp(d/.6),j;
  if(k>0)vine(g,a,h,k);
  if(a.end==null){
    for(j=0;j<a.tiles.length;j++){
      var cell=a.tiles[j],x=cell[0]*16+8,y=cell[1]*16+13;
      stroke(g,x-10,y-1,x+10,y-1,8,5,moss,a.big?rose:sun);
      leaf(g,x+7,y,1,.34,a.big);
    }
  }else if(a.jump&&d<.71){
    var q=a.jump,dx=q.x-q.from.x,dy=q.y-q.from.y,u=out(d/.56);
    g.save();g.globalAlpha*=1-ramp(d/.71);
    stroke(g,q.from.x,q.from.y,q.x,q.y,-12,6,fern,mint);
    for(j=0;j<6;j++){
      var r=u*(1-j/6);
      petal(g,q.from.x+dx*r+8*sin(r*2*pi),q.from.y+dy*r-9*sin(r*pi),j+u*3,.43,j%2===0);
    }
    g.restore();
  }
}});

function pollen(g,a,h,t,small,quiet){
  var i=a.taps.length,next=a.plan[i],prev=i?a.plan[i-1]:0;
  var k=ramp((t-prev)/(next-prev)),u=quiet?.62:k;
  for(var j=0;j<a.tiles.length;j++){
    var tile=a.tiles[j],x=tile[0]*16+8,y=tile[1]*16+7;
    var dx=x-h.x,dy=y-h.y,arc=(j%2?14:22)+3*(i%3),lift=sin(pi*u);
    var tx=h.x+dx*u,ty=h.y+dy*u-lift*arc;
    var rot=Math.atan2(dy-pi*arc*cos(pi*u),dx);
    if(!small){
      var r=Math.max(0,u-.43),ox=h.x+dx*r,oy=h.y+dy*r-sin(pi*r)*arc;
      g.save();g.globalAlpha*=.72;
      stroke(g,ox,oy,tx,ty,-8*a.s,3,a.big?pink:amber,a.big?ice:sun);
      g.restore();
      for(var n=1;n<4;n++){
        r=u-n*.09;
        if(r<=0)break;
        var px=h.x+dx*r,py=h.y+dy*r-sin(pi*r)*arc+(n%2?4:-4);
        box(g,px,py,2.7-.38*n,2.7-.38*n,n===1?milk:sun);
      }
    }
    place(g,tx,ty,rot,.76);
    poly(g,ink,[-7,0,0,-4,4,0,0,4]);
    poly(g,a.big?rose:gold,[-6,0,0,-3,3,0,0,3]);
    poly(g,milk,[-4,0,0,-2,2,0]);g.restore();
  }
}
function deposit(g,a,v,d,small){
  if(d>.67)return;
  var u=ramp(d/.67),j,s;
  g.save();g.globalAlpha*=1-ramp((d-.35)/.32);
  for(j=0;j<a.gifts.length;j++){
    var gift=a.gifts[j],w=v.vu[gift.id];
    if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+6;
    for(s=-1;s<=1;s+=2){
      var r=s*(8+5*sin(pi*u));
      leaf(g,x+r,y+5-16*u,s*.69,.46+gift.n/190,false);
      if(!small)flash(g,x+r*1.5,y+3-18*u,.23,.39,sun);
    }
  }
  if(a.jump){
    var q=a.jump;
    for(j=0;j<4;j++){
      var b=j*pi/2+u;
      flash(g,q.x+16*sin(b),q.y+11*cos(b),b,.64-.25*u,mint);
    }
  }
  g.restore();
}
X.kind('wi_scr_tinker',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;

  if(!a){
    flower(g,{big:p.up,s:p.dx<0?-1:1},x,y,time,sin(f*2*pi),0,p.lean,p.still);
    return;
  }
  if(a.cut)return;
  var h=center(a),i=a.taps.length,t=v.gclk-a.at,small=M.compact(v),quiet=v.calmN;
  var b=a.taps[i-1],d=b?v.gclk-b.at:t,k=quiet?0:cos(t*3*pi/a.span);
  if(a.end==null)pollen(g,a,h,t,small,quiet);
  flower(g,a,h.x,h.y,t,k,a.end==null?0:d,small,quiet);
  if(!b)return;
  var u=d/(b.last?.39:a.big?.12:.23);
  if(u<1)for(var j=0;j<b.hits.length;j++){
    var hit=b.hits[j],z=(b.last?1:a.big?.57:.73)*(1-ramp(u));
    flare(g,hit.x,hit.y,i*.6+pi*u*.22,z,a.big);
    if(!small&&b.last){
      for(var s=-1;s<=1;s+=2){
        petal(g,hit.x+s*(6+7*u),hit.y-9*sin(pi*u),s*(1+u),.59*(1-u),true);
      }
    }
  }
  if(a.end!=null)deposit(g,a,v,d,small);
}});

function bud(g,a,w,v,front,spn,pose,step){
  if(!front)return;
  var k=v.calmN?0:sin((step||0)*pi*.5);
  place(g,5,0,.12*k,.48);
  poly(g,ink,[-5,0,-11,-9,-2,-8,2,-12,11,-10,7,0]);
  poly(g,lime,[-3,0,-9,-8,-2,-6,1,-1,9,-9,6,-1]);
  poly(g,ink,[-6,-7,-5,-14,-2,-12,1,-16,4,-13,7,-14,6,-7,1,-4]);
  poly(g,a.big?pink:amber,[-5,-9,-4,-13,-2,-11,1,-15,4,-11,6,-12,5,-8,1,-5]);
  poly(g,sun,[-3,-10,1,-12,4,-9,1,-6]);g.restore();
}
M.solo.tinker={floor:0,delay:.16,span:.73,
  scene:function(g,p){
    var a=p.pollen;if(!a||a.cut||a.end!=null)return;
    var h=center(a);
    for(var s=-1;s<=1;s+=2){
      stroke(g,h.x+s*19,h.y-12,h.x+s*13,h.y+17,18*s,3,a.big?rose:amber,sun);
    }
  },
  draw:function(g,p,t,v){
    var a=p.pollen;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a)continue;
      var k=ramp(t),x=w.x*16+8,y=w.y*16+12;
      for(var s=-1;s<=1;s+=2)petal(g,x+5*s,y,s*(1.18-k*.78),.53-.25*k,s<0);
      flash(g,x,y-1,0,.55-.31*k,sun);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#181228',steel='#3d3a61',zinc='#8682ac',pink='#ff406c',wine='#8e223f',sun='#ffdc80';
var orange='#f87c27',mint='#62ffef',blue='#127aa4',milk='#fffde0';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.reels,v=c.V,e=ev[i],b={at:v.gclk,last:e.last,hits:[],sign:a.beats.length%2?1:-1};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(h.t==='buff')M.wearEvent(c,ev,i,'quick',drive);
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect'&&w.u.side!==c.u.side&&e.ids.indexOf(h.id)>=0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('hf_note').shake(a.big?.33:.19).stop(a.big?.055:.032);
  else if(b.sign<0)c.sfx('hf_laser');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('quill',big),{tier:big?5:4,own:1,guest:'quill',
    motion:big?'두 바퀴를 거꾸로 돌려 테이프 한 번에 감기':'로켓 신발로 뜨며 두 총 번갈아 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(sun).pose('rise',.18,3).sfx('chant');
      var a=M.bindCast(c,'reels',read,{big:big,x:c.u.x*16+8,y:c.u.y*16+8,s:c.u.face<0?-1:1,beats:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('tapedeck',{a:a,dur:c.e.dur+.83});
    },cancel:M.cancelCast
  });
});

function jet(g,len,c,h){
  poly(g,c,[0,-2,-len*.64,-2,-len,0,-len*.35,2,0,2]);
  poly(g,h,[0,-1,-len*.7,0,-len*.3,1,0,1]);
}
function drive(g,a,w,v,front,spn,pose,step){
  var still=v.calmN,l=!still&&w.lunge,small=M.compact(v),k=l?sin(l.t*pi):0;
  var sign=w.u.face<0?-1:1,run=w.t<1&&!w.skid,thrust=still?0:run?sin(pi*w.t):0;
  if(!front){
    var dx=(w.tx-w.fx)*sign,dy=w.ty-w.fy,ang=thrust?Math.atan2(dy,dx):-.54;
    for(var i=-1;i<=1;i+=2){
      place(g,-2+i*3,-2+thrust*i,ang,1);
      rect(g,ink,-4,-2,6,4);rect(g,steel,-3,-1,4,2);rect(g,i<0?mint:sun,-4,-1,2,2);
      jet(g,6+3*k+thrust*(a.big&&!small?16:9),i<0?blue:orange,i<0?mint:milk);
      g.restore();
    }
    return;
  }
  place(g,5-k*2,-7-k,l?Math.atan2(l.dy,l.dx*sign):.38-thrust*.62,1);
  rect(g,ink,-2,-3,10,5);rect(g,zinc,-1,-2,8,2);rect(g,a.big?pink:orange,0,0,5,1);
  if(a.big){rect(g,steel,0,2,7,2);rect(g,mint,4,2,2,1);}
  if(k>.04){
    place(g,8,0,pi,1);jet(g,(small?7:14)*k+2,pink,sun);g.restore();
    if(!small)stroke(g,6,1,7+18*k,-1,4*k,3,mint,milk);
  }
  g.restore();
}
function spool(g,x,y,r,rot){
  place(g,x,y,rot,r/6);
  oval(g,0,0,6,6,ink);oval(g,0,0,5,5,milk);oval(g,0,0,3,3,steel);
  for(var j=0;j<4;j++){rect(g,ink,2,-1,2,2);g.rotate(pi/2);}
  g.restore();
}

function deck(g,t,k){
  poly(g,ink,[-22,-10,-19,-13,19,-13,22,-10,22,10,19,12,-19,12,-22,9]);
  rect(g,steel,-20,-10,40,18);rect(g,orange,-18,-9,36,8);rect(g,sun,-18,-7,36,2);
  rect(g,ink,-16,-4,32,9);rect(g,pink,-3,-2,6,3);
  for(var s=-1;s<=1;s+=2){
    spool(g,s*10,0,5.8,t*s);rect(g,zinc,s*18-1,5,2,2);
  }
  poly(g,ink,[-14,12,-10,6,10,6,14,12]);rect(g,zinc,-9,8,18,2);
  rect(g,mint,-8,8,16*k,2);
}
function gun(g,hot,rot,big){
  poly(g,ink,[-9,-4,-4,-6,9,-6,11,-4,18,-4,18,3,5,3,1,8,-5,8,-3,3,-9,3]);
  rect(g,steel,-7,-3,23,5);rect(g,zinc,1,-4,8,2);rect(g,hot,2,-2,13,2);
  rect(g,ink,10,-4,2,6);rect(g,milk,13,-3,4,1);rect(g,hot,-3,4,3,3);
  if(big){rect(g,ink,5,2,11,3);rect(g,mint,6,2,8,1);}
  spool(g,-4,-1,5,rot);
}
function pop(g,x,y,r,k,big,c){
  place(g,x,y,r,k);
  poly(g,ink,[-14,-2,-4,-3,-2,-10,2,-3,10,-5,5,0,11,7,1,4,-3,9,-4,2]);
  poly(g,c,[-11,-1,-3,-2,-2,-7,2,-1,7,-3,3,0,8,5,0,2,-3,6,-2,1]);
  poly(g,milk,[-7,0,-1,-1,0,-4,1,0,4,2,0,1,-2,3]);
  if(big){rect(g,sun,5,-10,2,4);rect(g,c,-9,5,4,2);}
  g.restore();
}
X.kind('tapedeck',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w||w.u.veil||w.u.dead)return;
  var t=v.gclk-a.at,n=a.beats.length,last=a.end,d=last?v.gclk-last.at:0;
  var b=a.beats[n-1],small=M.compact(v),still=v.calmN;
  var x=w.x*16+8,y=w.y*16+8,rot=still?0:t*7+n*.65;
  var start=still?1:out(t/.18),pull=still?(last?1:0):out(d/.58),open=start*(1-pull);
  var live=b&&b.hits.length,flash=live?1-ramp((v.gclk-b.at)/(last?.28:.19)):0;
  if(a.big&&open>.01){
    place(g,x-a.s*15*open,y-27*open,still?0:-.11+.06*sin(t*8),open*(small?.53:.86));
    deck(g,rot,n/8);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var kick=live&&(s===b.sign||last)?flash:0;
    var ax=x+a.s*(3+open*(s<0?2:8)-kick*4),ay=y+open*s*(a.big?13:11);
    var aim=live&&b.hits[last&&s>0&&live>1?1:0];
    var angle=aim?Math.atan2(aim.y-ay,(aim.x-ax)*a.s):s*.75*(1-start);
    if(open>.01){
      place(g,ax,ay,0,open*(small?.51:.88));g.scale(a.s,1);g.rotate(angle);gun(g,s<0?orange:mint,rot,a.big);g.restore();
    }
    if(!small&&!last)stroke(g,x+s*4,y+5,x+s*8,y+13+4*flash,s*2,5,s<0?orange:blue,milk);
    if(!kick)continue;
    var reach=(small?9:15)*open,mx=ax+cos(angle)*a.s*reach,my=ay+sin(angle)*reach;
    if(!small){
      place(g,mx,my,0,kick);g.scale(a.s,1);g.rotate(angle);
      poly(g,s<0?pink:blue,[-3,0,7,-7,5,-2,last?26:16,0,7,2,10,7]);
      poly(g,milk,[-2,0,5,-3,4,-1,14,0,4,2]);g.restore();
    }
    for(var i=0;i<b.hits.length;i++){
      if(last&&i%2!==+(s>0))continue;
      var h=b.hits[i],c=(i+n)%2?sun:mint,tip=b.last?1.27:.82;
      g.save();g.globalAlpha*=flash;
      stroke(g,mx,my,h.x,h.y,still?0:s*(a.big?10:4),small?1.8:last?5:3.8,c,milk);
      pop(g,h.x,h.y,s*.48,tip*flash,!!last,c);g.restore();
    }
  }
  if(!last||!last.hits.length||small||d>.61)return;

  g.globalAlpha*=1-ramp((d-.14)/.47);
  for(i=0;i<last.hits.length;i++){
    h=last.hits[i];
    var q=out(d/.55),side=i%2?1:-1;
    var reachX=13+q*7,sw=side*reachX;
    stroke(g,h.x-sw,h.y+6,h.x+sw,h.y+4-q*14,side*11,7*(1-q*.55),a.big?pink:blue,a.big?sun:mint);
    for(var j=0;j<3;j++){
      var dx=side*(11+j*7),dy=j*10-13;
      stroke(g,h.x+dx*q*.47,h.y+dy*q*.4,h.x+dx*q,h.y+dy*q,0,3.2,j===1?mint:pink,milk);
    }
    if(a.big){
      place(g,h.x+q*side*16,h.y+7-14*q,side*.25,1.18);
      oval(g,0,0,3.4,2.3,ink);oval(g,0,0,2.7,1.6,sun);rect(g,sun,1,-8,1.6,8);rect(g,sun,2,-8,3,2);g.restore();
    }
  }
}});
M.solo.quill={floor:0,delay:.08,span:.63,
  scene:function(g,p){
    var a=p.reels;if(!a||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*4,a.y+5,a.x+s*12,a.y+15,s*3,4,blue,mint);
  },
  draw:function(g,p,t,v){
    var a=p.reels,w=a&&v.vu[a.id];if(!w||a.cut||!a.end||!a.end.hits.length)return;
    var x=w.x*16+8,y=w.y*16+9,k=out(t);
    for(var s=-1;s<=1;s+=2){
      var h=a.end.hits[s<0?0:a.end.hits.length-1];
      stroke(g,x,y,x+(h.x-x)*(1-k),y+(h.y-y)*(1-k),s*24*(1-k),5,wine,s>0?sun:mint);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly;
var ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#100e21',slate='#40516f',steel='#a5c7dc',ice='#e1f7ff',white='#fffefa',
    wine='#6b103c',red='#eb1943',rose='#ff754c',gold='#ffda84',jade='#008775',mint='#50ffcd';
function read(c,ev,i){
  var e=ev[i],a=c.reedpoint,v=c.V,b={at:v.gclk,hits:[]};
  a.beats.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(h.by===a.id&&e.ids&&e.ids.indexOf(h.id)>=0&&w&&!w.gone&&!w.u.veil){
      if(h.t==='hit'&&h.v>0&&h.type==='phys')b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id});

      if(h.t==='wiHold')a.pins.push({id:h.id,until:w.u._wHoldT});
    }
    if(!e.last||h.id!==a.id)continue;
    M.wearEvent(c,ev,i,'atk',carry);
    if(h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+8];
  }
  if(e.last){
    a.end=b;
    if(!a.land)a.land=[e.from[0]*16+8,e.from[1]*16+8];
    if(b.hits.length){
      c.boom(a.big?'slash':'arrow').shake(a.big?.41:.28).stop(a.big?.075:.05);
      if(!c.calm)c.light(c.cx,c.cy,38,ice,.63,.24).streak(a.big?8:5,a.angle,steel,.25,.19);
    }else c.sfx('swoosh');
  }else if(b.hits.length&&(!a.sound||b.at-a.sound>.094)){
    c.sfx('arrow');a.sound=b.at;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('lancelot',big),{guest:'lancelot',tier:big?5:4,own:1,
    motion:big?'여덟 번 꿰뚫고 은빛 창날 갈라 펼치기':'한 번에 꿰뚫고 발밑에 창 꽂기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+(big?.66:.28)).castPose(ice).sfx('charge');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f,dx=to[0]-f[0],dy=to[1]-f[1];
      var a=M.bindCast(c,'reedpoint',read,{big:big,x:f[0]*16+8,y:f[1]*16+8,angle:Math.atan2(dy,dx),
        len:16*Math.hypot(dx,dy),times:M.beatTimes(c.S),beats:[],pins:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('reedThrust',{a:a,dur:c.e.dur+.83});
        c.fx('reedPin',{a:a,dur:c.e.dur+(big?2.25:1.75)});
      }
    },cancel:M.cancelCast
  });
});
function flash(g,x,y,r){
  place(g,x,y,.22,r);
  poly(g,white,[0,-1,.12,-.14,.7,0,.12,.14,0,1,-.12,.14,-.7,0,-.12,-.14]);g.restore();
}

function blade(g,big,k){
  poly(g,ink,[2,0,-16,-7,-28,-9,-34,-3,-34,3,-28,9,-16,7]);
  poly(g,big?jade:slate,[0,0,-17,-6,-28,-7,-33,0,-28,7,-17,6]);
  poly(g,big?mint:steel,[0,0,-17,-6,-28,-7,-33,0]);
  poly(g,white,[1,0,-17,-6,-28,-7,-31,-3,-25,-5,-17,-4]);
  poly(g,ice,[0,0,-17,6,-28,7,-32,1,-26,5]);
  poly(g,ink,[-5,0,-26,-3,-32,0,-26,3]);
  poly(g,red,[-8,0,-26,-1.6,-30,0,-26,1.6]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.translate(-32,0);g.rotate(big?.35*k:0);
    poly(g,ink,[0,2,-7,6,-14,6,-8,1,0,-1,9,1,16,6,6,5]);
    poly(g,big?mint:steel,[0,1,-10,5,-7,2,0,0,9,2,13,5,6,4]);
    poly(g,white,[0,1,13,5,9,2]);g.restore();
  }
  poly(g,wine,[-27,0,-34,-5,-39,0,-34,5]);
  poly(g,gold,[-29,0,-34,-4,-38,0,-34,4]);
  poly(g,red,[-31,0,-34,-3,-37,0,-34,3]);
}
function lance(g,big,k,t,small){
  g.fillStyle=ink;g.fillRect(-91,-2.8,59,5.6);
  g.fillStyle=wine;g.fillRect(-90,-1.5,56,3);
  g.fillStyle=steel;g.fillRect(-90,-1.7,56,1.1);
  for(var j=0;j<4;j++){
    var x=-89+j*6;
    poly(g,j?rose:gold,[x,-2,x+3,-2,x+1,2,x-2,2]);
  }
  if(!small){
    var y=sin(t)*4,h=8+sin(t-1)*5;
    poly(g,wine,[-35,0,-55,4+y,-72,h,-90,h-2,-82,h+3,-89,h+7,-68,h+6,-55,10+y,-35,3]);
    poly(g,red,[-35,0,-55,4+y,-72,h,-89,h-2,-79,h+3,-86,h+5,-70,h+4,-55,8+y,-35,2]);
    poly(g,rose,[-35,0,-55,4+y,-72,h,-54,6+y]);
    stroke(g,-35,1,-71,-10+y,-10,4,wine,red);
  }
  blade(g,big,k);
  if(!small)flash(g,-26,-6,3+5*k);
}

function carry(g,a,w,v,front){
  var l=!v.calmN&&w.lunge,q=l?sin(pi*l.t):0,small=M.compact(v),big=a.big;
  var stride=!v.calmN&&w.t<1?sin(pi*w.t):0;
  var r=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):-1.12+stride*.53;
  var reach=14+14*q,col=big?mint:rose;
  place(g,2,-6,r,1);
  if(!front){
    stroke(g,-14,0,reach+2,0,0,6+3*q,big?jade:wine,col);
    if(!small)stroke(g,-14-stride*5,-9,reach,-1,-4-5*q,3,red,col);
  }else{
    if(q){
      stroke(g,1,2,reach+6,0,0,4,red,white);
      if(!small)stroke(g,6,9,reach,0,6,3,big?jade:wine,col);
    }
    place(g,reach,0,0,.31+.145*q);
    lance(g,big,.7+q*.3,v.time*14,small);g.restore();
    if(q)flash(g,reach,0,6*q);
  }
  g.restore();
}
X.kind('reedThrust',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var big=a.big,small=M.compact(v),still=v.calmN,n=a.beats.length,b=a.beats[n-1];
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,back=b?a.times[n-1]:0;
  var progress=a.end?1:still?.6:ramp((t-back)/(a.times[n]-back));
  var pull=n&&!a.end?sin(pi*progress):0,tip=n?a.len+4-23*pull:21+(a.len-17)*progress;
  var sign=n%2?1:-1,y=4+sign*pull*4,fade=1-ramp((d-.13)/.25),col=big?mint:rose;
  place(g,a.x,a.y,a.angle,1);
  if(n){
    g.globalAlpha*=1-ramp((d-.4)/.4);
    stroke(g,0,7,a.len+7,7,0,3.6,ink,steel);
  }
  if(fade){
    g.globalAlpha*=fade;
    stroke(g,-5,4,tip+9,y,0,7,big?jade:wine,col);
    if(!small){
      stroke(g,-13,-7,tip+7,y,-15-13*pull,4,big?jade:red,ice);
      stroke(g,16,16,tip,y,14+8*pull,3,big?steel:wine,col);
    }
    place(g,tip,y,pull*sign*.09,small?.66:big?1.12:.97);
    lance(g,big,n?1-pull:progress,t*23,small);
    g.restore();
  }
  g.restore();
  if(!n||!b.hits.length||d>.26)return;

  var k=still?.25:ramp((v.gclk-b.at)/(a.end?.26:.11));
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,a.angle+sign*(i%2?.96:-1.08),small?.52:a.end?1:.74);
    g.globalAlpha*=1-k;
    stroke(g,-6,1,16+8*k,0,-1,4,red,ice);
    if(!small)stroke(g,3,3,12,9+8*k,-2,2.7,gold,col);
    flash(g,3,0,5);g.restore();
  }
}});
X.kind('reedPin',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.end)return;
  var big=a.big,small=M.compact(v),still=v.calmN,d=v.gclk-a.end.at;
  for(var i=0;i<a.pins.length;i++){
    var pin=a.pins[i],w=v.vu[pin.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==pin.until||v.sim.t>=pin.until)continue;
    var t=d-.11-i*.044;if(t<0)continue;
    var fall=still?1:out(t/.14),z=small?.21:.45-.25*ramp((t-.36)/.36);
    place(g,w.x*16+13,w.y*16+15,0,1);
    if(fall===1)P.oval(g,0,-1,4,1.5,wine);
    place(g,0,0,1.24+(i%2)*.2,z);g.translate(-72*(1-fall),0);
    lance(g,big,1,0,true);g.restore();
    if(!small&&t<.39)flash(g,0,-1,6*sin(pi*t/.39));
    g.restore();
  }
  if(big||small)return;
  for(i=0;i<a.end.hits.length;i++){
    var h=a.end.hits[i],u=(d-.33-i*.04)/.31;
    if(u<0||u>=1)continue;
    place(g,h.x,h.y,i%2?-.89:.89,1);
    g.globalAlpha*=sin(pi*u);
    stroke(g,-18,0,19,0,0,4,wine,red);
    stroke(g,-19,0,20,0,0,1.5,rose,white);g.restore();
  }
}});

M.solo.lancelot={floor:0,delay:.28,span:1.06,
  scene:function(g,p){
    var a=p.reedpoint;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,-12,6,a.len,6,3,1.8,wine,rose);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.reedpoint;if(!a||a.cut||!a.end||!a.end.hits.length)return;
    var small=M.compact(v),rise=ramp((t-.36)/.19),fall=ramp((t-.62)/.37),k=rise*(1-fall);
    place(g,a.x,a.y,a.angle,1);
    g.save();g.globalAlpha*=.38*(1-fall);
    P.oval(g,a.len/2,0,a.len*.59,26,slate);g.restore();
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],grow=out((t-.05*i)/.26)*(1-fall);
      if(!grow)continue;
      var dx=h.x-a.x,dy=h.y-a.y,at=dx*Math.cos(a.angle)+dy*sin(a.angle);
      place(g,at,0,(i%2?1:-1)*(.78+.16*k),grow*(small?.7:1));
      stroke(g,-25,0,30,0,0,2+6*k,ink,steel);
      stroke(g,-24,0,29,0,0,.85+3*k,jade,white);
      if(!small)flash(g,16*k,0,7*k);
      g.restore();
    }
    g.restore();
    if(rise&&a.land)flash(g,a.land[0],a.land[1]-7,12*k);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#140f28',navy='#22355c',iron='#48608b',steel='#9ac4e7',ice='#96ffff',white='#fffce5';
var gold='#ffbf38',sun='#fff599',brass='#ab531a',red='#ec3728',wine='#8e1733',blue='#087ddd',aqua='#00d6ff';
function read(c,events,i){
  var a=c.piston,e=events[i],v=c.V,w=v.vu[e.ids[0]];
  if(!e.last){a.load=v.gclk;a.tid=e.ids[0];}
  else a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(!e.last){
      if(h.id!==a.id)continue;
      if(h.t==='heal'&&h.v>0)a.healed=h.v;
      M.wearEvent(c,events,i,'atk',rig);
      continue;
    }
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||h.id!==w.u.id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.heavy&&h.v>0)
      a.hit={id:h.id,x:w.x*16+8,y:w.y*16+6};
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.slide={id:h.id,x:w.x*16+8,y:w.y*16+6,tx:h.x*16+8,ty:h.y*16+6};
  }
  if(!e.last){
    if(a.healed)c.sfx('heal');
    if(!c.calm)c.light(c.ux,c.uy,27,ice,.55,.22);
  }else if(a.hit){
    c.boom('punch').sfx(a.big?'slam':'crit').shake(a.big?.41:.27).stop(a.big?.084:.055);
    if(!c.calm)c.lunge(c.dx,c.dy).light(w.x,w.y,a.big?47:32,gold,.68,.27);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('popeye',big),{guest:'popeye',own:1,tier:big?5:4,
    motion:big?'콜라 세 병으로 불을 뿜고 쇠장갑 날리기':'콜라 한 병으로 쇠장갑 날리기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?red:aqua).dim(c.e.dur+.22).sfx('press');
      var a=M.bindCast(c,'piston',read,{big:big,s:c.u.face<0?-1:1,tid:M.castTarget(c),span:c.e.dur,
        x:c.ux*16+8,y:c.uy*16+6,tx:c.cx*16+8,ty:c.cy*16+6});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('pistonTrack',{a:a,dur:a.span+.96});
        c.fx('pistonArm',{a:a,dur:a.span+.72});
      }
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function fist(g,big,k,small){
  var shell=big?red:blue,rim=big?gold:ice;
  poly(g,ink,[-22,-9,-12,-10,-9,-14,5,-14,12,-9,13,9,7,14,-8,14,-12,10,-22,9]);
  poly(g,big?wine:navy,[-20,-7,-10,-8,-7,-12,5,-12,9,-8,9,8,4,12,-7,12,-12,8,-20,7]);
  poly(g,shell,[-20,-7,-10,-8,-7,-12,5,-12,7,6,-9,5,-20,3]);
  poly(g,rim,[-20,-7,-10,-8,-7,-12,4,-12,-3,-10,-7,-6,-20,-4]);
  box(g,-18,-9,4,18,ink);box(g,-17,-8,2,16,steel);box(g,-17,-7,2,5,white);
  if(big)for(var s=-1;s<=1;s+=2){
    place(g,-11,s*6,s*k*.26,1);g.scale(1,s);
    poly(g,ink,[-15,1,-1,0,4,5,0,9,-12,9,-15,6]);
    poly(g,brass,[-13,2,-2,2,1,5,-3,7,-13,7]);
    poly(g,gold,[-13,2,-2,2,1,5,-12,4]);
    box(g,-12,2,2,5,sun);box(g,-8,3,5,2,red);g.restore();
  }
  for(var j=0;j<4;j++){
    place(g,5+(j===3?-2:j===0?-1:0),j*7-10.5,0,1);
    poly(g,ink,[-2,-4,7,-4,11,-1,10,4,-1,4,-3,1]);
    poly(g,iron,[-1,-3,6,-3,9,-1,8,3,0,3,-1,1]);
    poly(g,big?gold:steel,[-1,-3,6,-3,9,-1,7,1,0,1]);
    box(g,3,-2,3,2,white);g.restore();
  }
  poly(g,ink,[-9,6,5,4,10,9,6,14,-6,14,-11,11]);
  poly(g,iron,[-8,7,4,6,8,9,5,12,-5,12,-9,10]);
  poly(g,steel,[-8,7,4,6,7,9,-4,10]);
  oval(g,-6,-1,8.5,8.5,ink);oval(g,-6,-1,7,7,big?gold:steel);
  oval(g,-6,-1,5.6,5.6,navy);oval(g,-6,-1,4.4,4.4,aqua);
  if(!small){
    for(j=0;j<3;j++){
      place(g,-6,-1,(j-1)*1.05,1);box(g,-.5,-5,1,2,j===2?red:white);g.restore();
    }
    place(g,-6,-1,2.5*k-1.3,1);poly(g,ink,[-1,2,0,-5,1,2]);g.restore();
  }
  oval(g,-6,-1,1.5,1.5,white);
}

function exhaust(g,big,q){
  if(q<=0)return;
  for(var i=big?-1:0;i<=(big?1:0);i++){
    place(g,i?-22:-18,i*12,-.23*i,q*(i?.74:1));
    poly(g,wine,[0,-7,-33,-3,-25,0,-48,1,-17,7,-20,4,0,8]);
    poly(g,red,[0,-6,-26,-3,-18,-1,-43,1,-13,5,-16,2,0,7]);
    poly(g,gold,[0,-4,-21,-2,-15,0,-34,1,-8,4,0,5]);
    poly(g,white,[0,-2,-25,1,0,3]);g.restore();
  }
}

function rig(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),stride=still?0:step===1?1:step===2?-1:0;
  var l=!still&&w.lunge,p=l?sin(pi*sat(l.t)):0,open=still?1:out((v.gclk-a.load+.02)/.16);
  if(!front){
    place(g,-5.8-1.2*p,-7.5+.65*stride,.16*stride-.15,open);
    for(var j=0;j<(a.big?2:1);j++){
      place(g,-j*3,2*j,-.26*j,1);
      poly(g,ink,[-2,-6,1,-6,3,-3,3,5,-2,6,-3,3,-3,-3]);
      box(g,-2,-4,4,8,a.big?red:blue);box(g,-2,-4,4,1,gold);
      box(g,-1,-3,1,5,ice);box(g,-2,2,4,1,steel);
      if(p&&!small)poly(g,sun,[-2,-4,-1,-5-p*6,1,-4]);g.restore();
    }
    g.restore();return;
  }
  var aim=l?Math.atan2(l.dy,Math.abs(l.dx)):0;
  place(g,3.6+stride*.63,-5.4+.37*stride,(.23+.18*stride)*(1-p)+aim*p,open);
  var extend=p*(a.big?6.8:5);
  box(g,-1,-1.7,extend+4,3.4,ink);box(g,0,-1,extend+3,1.4,steel);
  place(g,4+extend,0,0,(a.big?.34:.28)+.06*p);
  if(p>.12&&!small)exhaust(g,false,p*.48);
  fist(g,a.big,p,true);g.restore();g.restore();
}

function fuel(g,a,t,still,small){
  if(t>.48)return;
  var n=a.big?3:1;
  for(var i=0;i<n;i++){
    var s=i-(n-1)/2,u=still?.28:sat((t-i*.039)/.33),q=still?1:out((t+.036-i*.028)/.11);
    if(q<=0)continue;
    place(g,a.x-a.s*10+14*s,a.y-28-9*q+6*Math.abs(s),a.s*(.14+2.84*ramp(u))+.22*s,q*(small?.69:.88));
    g.globalAlpha*=1-ramp((t-.3)/.18);
    poly(g,ink,[-3,-15,3,-15,3,-7,7,-2,6,6,7,12,5,15,-5,15,-7,12,-6,6,-7,-2,-3,-7]);
    poly(g,ice,[-2,-13,2,-13,2,-6,5,-1,4,6,5,13,-5,13,-4,6,-5,-1,-2,-6]);
    var level=-5+16*u;
    box(g,-3.5,level,7,12-level,'#59191b');box(g,-3.5,level,7,1.6,sun);
    box(g,-5,1,10,6,red);box(g,-5,4,10,1,white);
    box(g,-4,-15,8,3,red);box(g,-4,-15,8,1,gold);box(g,-3,-3,1,6,white);
    if(!small)for(var j=0;j<5;j++){
      var z=(u+j/5)%1;
      oval(g,8+3*cos(4*z+j),8-23*z,1.8-z,1.8-z,j%2?white:a.healed?'#90ff8a':ice);
    }
    g.restore();
  }
}

function chain(g,d,bend,small){
  if(d<2)return;
  var n=Math.min(25,Math.ceil(d/(small?9:7))),r=d/n*.64;
  for(var j=0;j<n;j++){
    var u=(j+.5)/n,h=j%2?1.7:3.3;
    place(g,d*u,bend*sin(pi*u),Math.atan2(pi*bend*cos(pi*u),d),1);
    oval(g,0,0,r+1,h+1,ink);oval(g,0,0,r,h,j%2?steel:gold);
    if(j%2===0)oval(g,0,0,r*.72,h*.48,navy);
    box(g,-r*.6,-h,r,1,white);g.restore();
  }
}
function launch(g,a,v,t,d,still,small){
  var w=v.vu[a.tid],o=v.vu[a.id],land=a.end!=null;
  var x=o?o.x*16+8:a.x,y=o?o.y*16+6:a.y;
  var h=a.hit||a.slide;
  if(land&&!h)return;
  var tx=h?h.x:a.tx,ty=h?h.y:a.ty;
  if(w&&!w.gone&&!w.u.veil&&(!land||a.slide)){

    var mix=land?ramp((d-.12)/.12):0;
    tx=(w.x*16+8)*(1-mix)+(mix?a.slide.tx*mix:0);
    ty=(w.y*16+6)*(1-mix)+(mix?a.slide.ty*mix:0);
  }
  var pressure=still?.8:ramp(t/a.span);
  var shoot=land?1:still?0:ramp(1+(t-a.span)/(a.big?.18:.115));
  var back=still?0:ramp((d-(a.big?.24:.16))/.32);
  var z=(small?.73:1)*(a.big?1.05:.83),reach=Math.hypot(tx-x,ty-y);
  var size=z*(.39+.96*shoot)*(1-back*.72);
  var angle=Math.atan2(ty-y,tx-x),head=19+shoot*(reach-19+4)-12*size;
  place(g,x,y,angle,1);
  g.globalAlpha*=1-ramp((d-.38)/.22);
  var pos=head*(1-back)+8*back;
  chain(g,pos-16*size,still?0:sin(pi*back)*9,small);
  place(g,pos,0,0,size);
  if(!still&&shoot>0)exhaust(g,a.big,.8*shoot*(1-ramp((d-.085)/.13)));
  fist(g,a.big,pressure,small);g.restore();g.restore();
}

function burst(g,a,d,still,small){
  if(!a.hit||d>.49)return;
  var u=still?.68:out((d+.02)/.26),n=small?7:11;
  place(g,a.hit.x,a.hit.y,0,(a.big?1.23:.92)*(small?.68:1));
  g.globalAlpha*=1-ramp((d-.08)/.41);
  for(var i=0;i<n;i++){
    var r=(i%2?28:36)*u,k=still?.4:ramp(d/.33);
    place(g,0,0,i*2*pi/n,1);
    poly(g,blue,[r*.25,-3,r*.55,-6,r,.7,r*.48,4]);
    poly(g,gold,[r*.16,-.7,r*.55,-4,r-1,.7,r*.43,2]);
    poly(g,white,[r*.16,0,r*.48,-2,r*.82,0,r*.44,1]);
    if(!small)box(g,r+6*k,-4,4,2,i%2?steel:gold);
    g.restore();
  }
  g.restore();
}
X.kind('pistonArm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),d=a.end==null?0:v.gclk-a.end;
  if(d>.62)return;
  fuel(g,a,t,still,small);
  burst(g,a,d,still,small);
  if(a.load!=null)launch(g,a,v,t,d,still,small);
}});
X.kind('pistonTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end,still=v.calmN,small=M.compact(v);
  if(d>.9)return;
  g.save();g.globalAlpha*=1-ramp((d-.41)/.49);
  var k=still?1:out((t+.03)/a.span);
  if(d<.32)for(var s=-1;s<=1;s+=2){
    place(g,a.x,a.y+7,0,1);g.scale(s,1);
    stroke(g,-2,0,-2,-2,24*k,4,blue,ice);
    poly(g,gold,[9,0,17+8*k,-2,14+5*k,1,18+8*k,3]);g.restore();
  }
  if(a.hit){
    var q=still?.8:out((d+.02)/.19);
    place(g,a.hit.x,a.hit.y+7,0,q*(a.big?1.28:.91));g.scale(1,.47);
    for(var j=0;j<(small?4:7);j++){
      place(g,0,0,j*2.69,1);
      poly(g,ink,[2,-2,13,-3,11,0,24,3,7,1,10,-1,2,3]);
      poly(g,gold,[2,-1,11,-2,9,0,17,2,7,0]);g.restore();
    }
    g.restore();
  }
  var b=a.slide;
  if(b){
    var dx=b.tx-b.x,dy=b.ty-b.y,r=Math.hypot(dx,dy);
    place(g,b.x,b.y+7,Math.atan2(dy,dx),1);
    for(var j=1;j<=Math.round(r/16);j++){
      var u=still?1:out((d+.025)/.16*r/16-j+1);
      if(!u)continue;
      place(g,16*j,0,0,u);
      poly(g,brass,[-8,0,-5,-6,3,-8,-3,-3,0,0,-2,4,3,8,-6,6]);
      poly(g,sun,[-6,0,-4,-5,3,-8,-3,-4,-2,0,-3,4,3,8,-5,5]);g.restore();
    }
    g.restore();
  }
  g.restore();
}});

M.solo.popeye={floor:0,delay:.19,span:.69,
  scene:function(g,p){
    var a=p.piston;if(!a||a.cut||a.end!=null)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y,p.a,1);
      stroke(g,4,11*s,29,8*s,s*11,3,a.big?red:blue,sun);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.piston;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.id];if(!w||w.gone||w.u.dead||w.u.veil)return;
    place(g,w.x*16+8,w.y*16+6,0,1);g.scale(a.s,1);
    for(var j=-1;j<=1;j++){
      var x=-13-out(t)*(20+j*9),y=-24*t+j*9;
      stroke(g,-6,1,x,y,10*j,5*(1-t),steel,ice);
      oval(g,x,y,2+t,1+t,white);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#180e26',plum='#611333',red='#de133c',fire='#ff4755',gold='#ffbd57',ivory='#fff2cc';
function read(c,ev,i){
  var a=c.fangs,v=c.V,e=ev[i],ids=e.ids||[],opening=e.i===0;
  if(opening){
    a.open=v.gclk;
    if(!v.calmN)c.pose('sink',.31,a.big?4:3);
    c.light(c.ux,c.uy-.6,29,red,.5,.39).sfx('wallUp');
  }
  var b={at:v.gclk,hits:[]};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(opening){
      M.wearEvent(c,ev,i,'atk',dress);
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
  }
  if(opening)return;
  a.cuts.push(b);
  if(e.last){
    a.end=b.at;

    if(b.hits.length){
      c.ids=b.hits.map(function(z){return z.id;});
      a.finish(c,e.i,true);
    }
  }else if(b.hits.length&&a.cuts.length%(a.big?15:6)===1)c.sfx('suk_cut');
}
[false,true].forEach(function(big){
  var id=D.wiUlt('jekyll',big),old=D.SKFX[id];
  X.reg(id,{tier:big?5:4,guest:'jekyll',own:1,
    motion:big?'네 칼날을 돌려 엇갈려 베기':'두 칼날을 맞물려 베기',
    cast:function(c){
      old.cast(c);
      var a=M.bindCast(c,'fangs',read,{big:big,s:c.u.face<0?-1:1,finish:old.beat,cuts:[],times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('fangGate',{a:a,dur:c.e.dur+.86});
        c.fx('fangRain',{a:a,dur:c.e.dur+.46});
      }
    },cancel:M.cancelCast
  });
});

function fang(g,big,small){
  poly(g,ink,[-5,-3,3,-6,6,-4,12,-6,10,-4,17,-5,16,-3,22,-3,27,0,31,10,24,6,16,4,5,4,1,6,-5,4,-2,0]);
  poly(g,plum,[-3,-2,3,-5,6,-3,9,-4,6,-1,15,-4,12,-1,22,-2,26,1,29,7,23,4,14,3,-3,3]);
  poly(g,red,[0,2,10,-1,8,1,20,-1,25,1,29,7,23,4,14,3]);
  poly(g,big?gold:fire,[3,1,11,2,20,0,25,2,30,9,23,5,14,3,3,3]);
  poly(g,ivory,[4,2,15,2,24,4,30,9,24,6,15,4,5,4]);
  if(!small){
    poly(g,ink,[9,1,15,-1,14,1,20,0,16,2]);
    poly(g,fire,[4,-2,8,-3,6,-1,12,-2,5,0]);
  }
  oval(g,1,0,4,4,ink);oval(g,1,0,2.8,2.8,big?gold:fire);
  oval(g,1,0,1.45,1.45,ink);oval(g,.3,-1,.86,.86,ivory);
}

function dress(g,a,w,v,front,name,pose,step){
  var q=M.wrist(a,name,pose),small=M.compact(v),still=v.calmN,l=!still&&w.lunge;
  var t=still?0:v.gclk-a.open,kick=l?sin(pi*l.t):0,walk=!still&&step?1:0;
  var rise=still?1:.38+.62*out(t/.22),breath=still?0:sin(5*t)*.06;
  if(!front){
    place(g,-1.8,-4.4,.1*walk+.24*kick,q.z*rise);

    stroke(g,1,1,-10-1.5*walk,3-2*walk+breath*8,-3,4.2,ink,red);
    place(g,-.5,-.4,-1.98-breath-.26*walk-.4*kick,.4);
    g.scale(1,-1);fang(g,a.big,small);g.restore();
    if(a.big){
      place(g,-1,0,-2.63+.23*walk+.49*kick,.33);g.scale(1,-1);
      fang(g,true,small);g.restore();
    }
    g.restore();return;
  }
  var tilt=-1.03+q.angle*.48+breath+.24*walk;
  if(l)tilt+=(Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-.22-tilt)*kick;
  place(g,q.x,q.y,tilt,q.z*rise*(.3+.14*kick));
  if(a.big){
    place(g,0,0,1.28-.72*kick,.89);g.scale(1,-1);
    fang(g,true,small);g.restore();
  }
  if(kick&&!small){
    stroke(g,30,9,7,-25,-18,10*kick,plum,red);
    stroke(g,30,9,10,-26,-22,3*kick,a.big?gold:fire,ivory);
  }
  fang(g,a.big,small);g.restore();
}

function active(v,a){
  var w=v.vu[a.id];
  return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w;
}
X.kind('fangGate',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=active(v,a);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,n=a.cuts.length;
  var age=a.end==null?0:v.gclk-a.end,fall=still?0:ramp(age/.76);
  var lift=still?1:out(t/.35),wind=still?.28:n/(a.times.length-1);
  place(g,w.x*16+8,w.y*16+8,0,small?.78:1);
  g.scale(a.s,1);
  if(a.open!=null){
    var sz=a.big?.93:.71;
    g.save();
    X.KINDS.jekyll_shrine.draw(g,{sz:sz},still?.65:.52*lift+.47*fall,time,v,6*sz,0);
    g.restore();
  }

  var drop=still?0:out(age/.43);
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    var x=12+lift*(a.big?21:14),y=-6-lift*(a.big?21:15)+14*drop;
    var r=a.big?-1.3+pi*2*wind+drop:-1.49+1.33*sin(wind*pi*2)+.85*drop;
    place(g,x,y,r,(a.big?1.05:.91)*(.37+.63*lift)*(1-.58*drop));
    g.globalAlpha*=1-fall;
    for(var i=0;i<(a.big?2:1);i++){
      if(i)g.rotate(pi);
      if(!small&&n&&!fall){
        stroke(g,30,9,7,-28,-22,7,plum,fire);
        stroke(g,34,8,10,-30,-21,1.9,red,ivory);
      }
      fang(g,a.big,small);
    }
    g.restore();g.restore();
  }
  g.restore();
}});
X.kind('fangRain',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=active(v,a);if(!w)return;
  var n=a.cuts.length,small=M.compact(v),x=w.x*16+8,y=w.y*16+8;
  if(!small&&n){
    g.save();
    X.KINDS.jekyll_rain.draw(g,{n:a.big?19:11,R:a.big?38:29,sd:p.sd},f,time,v,x,y);
    g.restore();
  }

  if(v.calmN)return;
  for(var i=Math.max(0,n-(small?1:2));i<n;i++){
    var b=a.cuts[i],t=(v.gclk-b.at)/.13;
    if(t>=1||a.end!=null)continue;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],k=out(t);
      place(g,h.x,h.y,a.s*(a.big?i*.41:i%2?.81:-.81),small?.75:1);
      g.globalAlpha*=(1-t)*(i===n-1?.9:.47);
      stroke(g,-11+9*k,0,9+11*k,0,1,2.6,ink,a.big?gold:fire);
      g.restore();
    }
  }
}});

M.solo.jekyll={floor:0,delay:.11,span:.77,
  scene:function(g,p){
    var a=p.fangs;if(!a||a.cut||a.open!=null)return;
    for(var j=-1;j<=1;j+=2){
      place(g,p.x+19*j,p.y-10,-.77*j,.41);g.scale(j,1);
      fang(g,a.big,true);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.fangs;if(!a||a.end==null||!active(v,a))return;
    var flight=out((t-.32)/.68),lock=ramp(t/.32);
    for(var j=-1;j<=1;j+=2){
      place(g,p.x,p.y,0,1);g.scale(j,1);
      for(var i=-1;i<=1;i+=2){
        var x=26+17*flight,y=-18+i*(21-10*lock+6*flight)-18*sin(pi*flight);
        place(g,x,y,i*(1.6-1.3*lock+3*flight),.75*(1-.9*flight));
        g.scale(1,-i);fang(g,true,M.compact(v));g.restore();
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#100e29',dark='#1d3169',blue='#215aec',sky='#1bc3ff',ice='#a8fbff',white='#fffeef',
    plum='#522795',violet='#ae71ff',silver='#91acd1',fire='#ff5b22',gold='#ffbf46';
function read(c,ev,i){
  var v=c.V,a=c.skySpar,e=ev[i],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys'&&!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(ev,i)&&M.ward(c,w,h,clasp))
      a.allies.push(h.id);
  }
  if(e.last){
    a.end=b;

    a.px=c.u.x*16+8;a.py=c.u.y*16+8;
    if(a.allies.length)c.sfx('shieldUp');
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('meteorHit').shake(a.big?.42:.28).stop(a.big?.06:.04);
    if(!c.calm)c.light(c.cx,c.cy,39,ice,.67,.28);
  }else c.sfx('wind').shake(.14);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sam',big),{tier:big?5:4,guest:'sam',own:1,
    motion:big?'세 번 내리꽂고 강철 날개를 나누기':'급강하 뒤 날개 접어 동료 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(ice).sfx('leap');
      if(!c.calm)c.pose('rise',.2,6);
      var times=M.beatTimes(c.S);
      for(var i=0;i<times.length;i++)times[i]+=c.e.fall||0;
      var a=M.bindCast(c,'skySpar',read,{big:big,times:times,beats:[],allies:[],s:c.dx<0?-1:1,
        x:c.cx*16+8,y:c.cy*16+8,px:c.ux*16+8,py:c.uy*16+8});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sparDive',{a:a,dur:c.e.dur+1.11});
        c.fx('sparEcho',{a:a,dur:c.e.dur+.7});
        c.at(times[0]*.4,function(){if(!a.cut&&!a.end)c.sfx('fallWhistle');});
      }
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,white,[0,-1,.18,-.18,1,0,.18,.18,0,1,-.18,.18,-1,0,-.18,-.18]);g.restore();
}

function rotor(g,big,hot){
  poly(g,ink,[-10,-4,-4,-9,5,-9,11,-3,11,3,5,9,-4,9,-10,4]);
  poly(g,big?violet:sky,[-8,-3,-3,-7,4,-7,9,-2,9,2,4,7,-3,7,-8,3]);
  poly(g,dark,[-6,-2,-3,-6,3,-6,7,-2,7,2,3,6,-3,6,-6,2]);
  poly(g,fire,[-5,0,0,-5,6,0,0,5]);
  poly(g,hot?white:gold,[-4,0,0,-3,5,0,0,3]);
}

function rig(g,big,fold,power,small){
  var n=small?3:5;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var i=n-1;i>=0;i--){
      var k=i/(n-1),len=52-21*k,dy=2+3*k;
      place(g,-k*6,dy,1.68+k*.91-fold*(.57+1.47*k),1);
      g.scale(1-.28*fold,small?1.44:1);
      poly(g,ink,[0,-5,len*.76,-6,len+3,-1,len-7,6,12,5,0,2]);
      poly(g,big?plum:dark,[3,-3,len*.76,-4,len,-1,len-8,4,12,3]);
      poly(g,i%2?silver:ice,[4,-3,len*.76,-4,len,-1,len-12,-1]);
      poly(g,big?violet:blue,[5,0,len-5,0,len-8,3,12,3]);
      poly(g,white,[len-12,-4,len-4,-2,len-8,-1,len-16,-1]);
      if(!small){
        poly(g,power>.45?ice:sky,[10,-1,len-10,-1,len-14,1,12,1]);
        poly(g,gold,[len-18,0,len-14,0,len-18,3,len-22,3]);
      }
      g.restore();
    }
    place(g,2,0,1.71-.58*fold,1-.26*fold);
    poly(g,ink,[0,-6,18,-9,35,-7,49,0,18,1,0,5]);
    poly(g,silver,[0,-4,18,-7,35,-5,45,-1,16,-1,0,3]);
    poly(g,white,[0,-4,18,-7,35,-5,17,-4]);
    poly(g,big?gold:blue,[5,-1,20,-5,32,-4,19,-2]);
    if(!small)glint(g,33,-5,2+5*power);
    g.restore();g.restore();
  }
  if(!fold){
    stroke(g,-5,0,-34-power*18,0,0,9,big?plum:blue,ice);
    stroke(g,-5,0,-24-power*11,0,0,5,sky,white);
  }
  rotor(g,big,power>.58);
}
X.kind('sparDive',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,fin=a.end,small=M.compact(v),still=v.calmN,s=a.s;
  var scale=small?.57:a.big?1.08:.9,at=v.gclk-a.at,tip=a.big?violet:sky;
  if(!fin){
    var t0=n?a.times[n-1]:0,r=still?.66:sat((at-t0)/(a.times[n]-t0));
    var turn=n===1?-s:s,dist=n?33:Math.min(68,Math.max(21,Math.abs(a.x-a.px)));
    var rise=n?sin(pi*r):1-r*r,dx=-turn*dist*rise,dy=-(n?31:36)*rise;
    var angle=n?1.03+(1-r)*.94:.75+r*.23;
    place(g,a.x+dx,a.y+dy-4,0,scale*(1-(n?.24:.4)*rise));g.scale(turn,1);g.rotate(angle);
    if(!small&&r>.32)for(var j=-1;j<=1;j+=2)
      stroke(g,-80,j*26,-5,j*18,-7*j,4,tip,ice);
    rig(g,a.big,0,r,small);g.restore();return;
  }
  var d=v.gclk-fin.at;if(d>1.06)return;
  var q=still?1:ramp((d-.05)/.41),fold=still?1:ramp((d-.14)/.37);
  var x=a.x+(a.px+s*16-a.x)*q,y=a.y-4+(a.py-a.y)*q-23*sin(q*pi);
  place(g,x,y,0,scale);g.scale(s,1);g.rotate((1-q)*1.12);
  g.globalAlpha*=1-ramp((d-.68)/.37);
  if(fold>.32){
    g.save();g.globalAlpha*=.56*fold;
    stroke(g,8,-37,8,37,-37,7,blue,ice);
    stroke(g,12,-30,12,30,-22,3,tip,white);g.restore();
  }
  rig(g,a.big,fold,1-ramp(d/.7),small);
  g.restore();
}});
X.kind('sparEcho',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.beats[a.beats.length-1];if(!b||!b.hits.length||a.cut)return;
  var d=v.gclk-b.at,small=M.compact(v),k=v.calmN?.53:out(d/.43);
  if(d>.46)return;
  place(g,a.x,a.y+4,0,.45+.64*k);g.globalAlpha*=1-ramp(d/.46);
  g.beginPath();g.ellipse(0,0,37,20,0,0,pi*2);g.lineWidth=3.5;g.strokeStyle=blue;g.stroke();
  g.lineWidth=1.5;g.strokeStyle=ice;g.stroke();g.restore();
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],r=Math.atan2(h.y-a.y-5,h.x-a.x);
    place(g,h.x,h.y,r,small?.53:.87);g.globalAlpha*=1-ramp(d/.32);
    stroke(g,-4,0,8+14*k,0,1,6,fire,gold);
    if(!small)stroke(g,1,0,8+6*k,-12,-3,4,sky,white);
    glint(g,2,0,7*(1-k));g.restore();
  }
}});

function clasp(g,a,w,v){
  var r=w.vow,still=v.calmN,k=sat(r.shd.p/r.full),small=M.compact(v),big=a.big;
  var b=still||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.29);
  var step=!still&&w.t<1?sin(pi*w.t):0,l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var n=k>.65?3:k>.24?2:1,tint=big?violet:sky;
  place(g,0,-6,0,w.u.id===a.id?1.1:.87);
  for(var i=0;i<n;i++){
    place(g,-5,2-i*1.6,.17+.33*i-.39*step+.32*h,.82+k*.21);
    poly(g,ink,[1,-2,-5,-4,-11,-4,-8,1,1,2]);
    poly(g,i%2?tint:silver,[0,-1,-5,-3,-10,-3,-7,0,-1,1]);
    poly(g,white,[-2,-1,-9,-3,-7,-3,-4,-2]);g.restore();
  }
  if(step||h)stroke(g,-6,1,-16-6*step-4*h,1,1,4,tint,ice);
  g.rotate(turn);
  if(h)stroke(g,4,2,22+h*4,0,-3,5,blue,ice);
  place(g,7+10*h+2*b,-1+2*step,.18*step,.84+.17*k+.32*b);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.rotate(-.41*h+.31*b);
    poly(g,ink,[-3,0,-4,-4,-1,-7,4,-2,4,0]);
    poly(g,big?gold:ice,[-2,0,-3,-4,-1,-6,3,-2,3,0]);
    poly(g,big?plum:blue,[-2,-2,-1,-5,2,-2]);g.restore();
  }
  place(g,0,0,0,.37);rotor(g,big,b||h);g.restore();
  if(!small&&h)glint(g,4,0,5*h);
  if(b)stroke(g,0,-10,0,11,-15,4,tint,white);
  g.restore();g.restore();
}
M.solo.sam={floor:0,delay:.32,span:.92,
  scene:function(g,p){
    var a=p.skySpar;if(!a||a.cut||a.end)return;
    stroke(g,a.x-23,a.y+4,a.x+25,a.y+4,15,2,blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.skySpar;if(!a||a.cut||!a.end)return;
    var small=M.compact(v);
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var x=a.px+25*a.s,y=a.py-5,tx=w.x*16+8,ty=w.y*16+4;
      var q=ramp((t-(i%4)*.05)/.52),k=sin(pi*q),bend=(ty<y?-1:1)*16;
      if(q<1&&!small){
        place(g,x+q*(tx-x),y+q*(ty-y)+k*bend,k*2,.4+.32*k);
        rotor(g,true,true);g.restore();
      }
      if(q>.51){
        place(g,tx,ty,0,.5+.5*q);
        stroke(g,-13,3,13,3,-28,5,blue,ice);
        if(!small)stroke(g,-11,2,11,2,-23,2,violet,white);
        glint(g,0,-11,6*q);g.restore();
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#231434',deep='#39316c',violet='#6050ac',wine='#9c1b62',rose='#f84796',pink='#ffaecd';
var white='#fffef0',aqua='#6dfff4',lake='#238eae',gold='#ffc04d',sun='#fff6a4',ice='#bdfaff';
function active(a,w,key){
  var b=a[key];return b&&w.u.buffs[key]===b&&b.t>0&&b.p>0;
}
function wearing(a,w){return active(a,w,'atk')||active(a,w,'def');}

function space(a,v){
  var patient=v.vu[a.patient],side=-a.s;
  if(patient&&patient.x*16+8!==a.x)side=patient.x*16+8<a.x?1:-1;
  var edge=a.x+side*71-v.cam.x;
  return edge<0||edge>v.W/v.k?-side:side;
}
function read(c,events,i){
  var a=c.joinery,v=c.V,e=events[i],tap={at:v.gclk,ids:[]},buff,w;
  if(e.last)a.end=v.gclk;
  a.taps.push(tap);
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='buff'&&(h.s==='atk'||h.s==='def')&&h.p>0){
        buff=M.selfBuff(c,events,i,h.s);if(buff)a[h.s]=buff;
      }
      if(h.t==='mend'&&!h.dark&&!h.ward)tap.mend=h.tid;
    }
    if(h.t!=='heal'||h.v<=0||h.drain)continue;
    w=v.vu[h.id];if(!w||w.u.side!==c.u.side||w.u.veil)continue;
    if(tap.mend===h.id)a.patient=h.id;
    if(tap.ids.indexOf(h.id)<0)tap.ids.push(h.id);
  }
  if(a.taps.length===1){
    a.side=space(a,v);
    if(a.atk||a.def)M.wearWhile(c,wearing,gear,null,a.atk||a.def);
    if(a.patient)c.sfx('iceBreak');
    if(tap.ids.length)c.boom('heal');
  }
  if(e.last){
    c.sfx('shieldUp');
    if(!c.calm)c.light(c.ux,c.uy,37,pink,.56,.31);
  }else if(!c.calm&&(a.lastSound==null||v.gclk-a.lastSound>.16)){
    c.sfx('punch');a.lastSound=v.gclk;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('josuke',big),{guest:'josuke',own:1,tier:big?5:4,
    motion:big?'두 주먹으로 여덟 번 두드려 금테 방패 맞추기':'세 번 두드려 보석 방패 맞추기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(rose).dim(.31).sfx('magic');
      var a=M.bindCast(c,'joinery',read,{big:big,s:c.u.face<0?-1:1,side:c.u.face<0?1:-1,taps:[],plan:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+6});
      c.fx('joinGround',{a:a,dur:c.e.dur+.77});
      c.fx('joinShield',{a:a,dur:c.e.dur+.71});
    },cancel:M.cancelCast
  });
});

function gem(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-10,8,-2,6,4,0,11,-6,4,-8,-2]);
  poly(g,wine,[0,-8,6,-2,5,3,0,9,-5,3,-6,-2]);
  poly(g,rose,[0,-8,6,-2,0,9,-4,-1]);
  poly(g,pink,[-6,-2,0,-8,-1,-2,0,9,-5,3]);
  poly(g,white,[-6,-2,0,-8,-1,-3,3,-1,-2,0]);g.restore();
}
function spark(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,gold,[-6,0,-1,-2,0,-9,2,-1,6,0,1,2,0,8,-2,1]);
  poly(g,white,[-4,0,0,-6,4,0,0,6]);g.restore();
}

function shield(g,big,gap,lock,tiny){
  for(var j=0;j<6;j++){
    var r=pi*j/3;
    place(g,cos(r)*gap,sin(r)*gap,r+(j%2?1:-1)*gap*.046,1);
    poly(g,ink,[0,0,17,-10,19,9,16,12,9,5,8,8]);
    poly(g,j%2?deep:violet,[1,0,16,-8,17,9,11,6,9,5,8,6]);
    poly(g,j%2?lake:aqua,[4,0,13,-5,13,4,10,2,9,5]);
    poly(g,j%2?aqua:ice,[5,0,13,-5,9,1,10,2]);
    poly(g,big?gold:ice,[13,-6,16,-8,17,8,13,6,15,1]);
    if(!tiny){
      poly(g,white,[14,-6,16,-8,16,-1]);oval(g,15.5,3,1,1,ink);
      poly(g,sun,[2,0,7,4,9,3,14,7,9,5,7,6]);
    }
    g.restore();
  }
  if(lock>0){
    oval(g,0,0,9.4*lock,9.4*lock,ink);oval(g,0,0,8*lock,8*lock,big?gold:ice);
    oval(g,0,0,6.7*lock,6.7*lock,deep);gem(g,0,0,lock);
  }
}

function glove(g,big){
  poly(g,ink,[-14,-5,-7,-6,-3,-10,7,-8,10,-4,10,6,5,10,-2,9,-7,6,-14,6]);
  poly(g,wine,[-13,-4,-6,-5,-3,-8,5,-7,7,7,-2,8,-7,4,-13,5]);
  poly(g,rose,[-13,-4,-6,-5,-3,-8,5,-7,5,2,-5,4,-13,1]);
  poly(g,pink,[-12,-3,-6,-5,-3,-8,3,-7,-1,-5,-8,-2]);
  poly(g,big?gold:ice,[-12,-6,-8,-6,-9,6,-13,6]);
  for(var j=-1;j<=1;j++){
    place(g,7-Math.abs(j),5*j,0,1);
    poly(g,ink,[-4,-3,2,-3,5,-1,4,3,-3,3]);
    poly(g,big?pink:ice,[-3,-2,2,-2,3,0,2,2,-2,2]);
    poly(g,white,[-3,-2,2,-2,0,0,-2,0]);g.restore();
  }
  poly(g,ink,[-6,4,1,3,6,7,4,10,-3,10]);
  poly(g,pink,[-4,5,1,5,4,8,-2,8]);gem(g,-2,-1,.6);
}
function gear(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,p=l?sin(pi*sat(l.t)):0;
  var stride=still?0:step===1?1:step===2?-1:0,brace=!still&&pose==='hit'?1:0;
  var k=still?1:out((v.gclk-a.taps[0].at+.02)/.24);
  if(!front&&active(a,w,'def')){
    place(g,-6.2-.6*p+stride*.56,-7.4+stride*.6-brace,.24+stride*.13+p*.43,k*(a.big?.37:.3));
    shield(g,a.big,brace*2,1,true);g.restore();
  }
  if(front&&active(a,w,'def')){
    poly(g,ink,[-6,-7,0,-4,4,-6,3,-2,0,0,-6,-3]);
    poly(g,a.big?gold:aqua,[-6,-6,0,-3,4,-5,0,-1]);
  }
  if(!active(a,w,'atk'))return;
  var dir=front?1:-1,reach=front?p*6:-p*2,angle=l?Math.atan2(l.dy,Math.abs(l.dx)):0;
  place(g,dir*(5.8+reach+stride*.7),-4.8-dir*stride*.73-brace,
    (.3+stride*.16)*(1-p)+angle*p,k);g.scale(dir,1);
  if(front&&p&&!M.compact(v)){
    stroke(g,-12,0,4,-1,3,5*p,wine,pink);spark(g,6,0,p*.68);
  }
  place(g,1,0,0,(a.big?.46:.38)+.12*p);glove(g,a.big);g.restore();g.restore();
}

X.kind('joinGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=M.compact(v);
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],t=v.gclk-b.at;if(t>.34)break;
    var u=still?.45:out(t/.34);
    for(var j=0;j<b.ids.length;j++){
      var w=v.vu[b.ids[j]];if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+13,0,1);g.globalAlpha*=still?.85:1-ramp((t-.15)/.19);
      for(var s=-1;s<=1;s+=2){
        place(g,0,0,0,1);g.scale(s,1);
        stroke(g,1,3,12,-1,7,4,lake,aqua);
        poly(g,white,[5,3,9,0,11,-7*u,13,0]);
        if(!small)gem(g,10,-9*u,.27);g.restore();
      }
      g.restore();
    }
    if(small)break;
  }
  var w=v.vu[a.patient];if(!w||w.u.dead||w.gone||w.u.veil)return;
  var t=v.gclk-a.taps[0].at;if(t>.68)return;
  var h=still?0:1-out(t/.52);
  place(g,w.x*16+8,w.y*16+13,0,1);g.scale(1,.44);
  g.globalAlpha*=1-ramp((t-.36)/.32);
  for(var j=0;j<6;j++){
    var r=j*pi/3;
    place(g,cos(r)*10*h,sin(r)*10*h,r+(j%2?1:-1)*h*.44,1);
    poly(g,ink,[0,0,14,-8,18,-2,15,9]);
    poly(g,'#976262',[1,0,13,-6,16,-2,14,7]);
    poly(g,'#ffbf95',[2,0,12,-6,15,-2,12,-3,7,0]);
    poly(g,aqua,[0,0,7,2,14,7,7,4]);g.restore();
  }
  g.restore();
}});

function tap(g,a,v,i,small){
  var b=a.taps[i],d=b?v.gclk-b.at:v.gclk-a.at-a.plan[i];
  if(d<-.14||d>.19)return;
  var side=(i%2?1:-1),q=b?out(d/.19):ramp(-d/.14),turn=(i%3-1)*.45;
  var x=17+q*23,y=-5+q*turn*24;
  place(g,0,0,turn,1);g.scale(-side,1);
  g.globalAlpha*=1-q*q;
  if(!small){
    stroke(g,-x-25,y*1.4-6,-x+4,y-2,-4,6,wine,pink);
    stroke(g,-x-31,y*1.4+2,-x+5,y+1,6,5,rose,white);
  }
  place(g,-x,y,0,(a.big?1.13:.96)*(1+.14*(1-q)));
  glove(g,a.big);g.restore();
  if(b){
    spark(g,-10,-6,1.3*(1-q));
    if(!small)spark(g,-16,-12,.77*(1-q));
  }
  g.restore();
}
X.kind('joinShield',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w||w.gone||w.u.dead||w.u.veil)return;
  var still=v.calmN,small=M.compact(v),n=a.taps.length,t=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d>.67)return;
  var close=still?0:ramp((d-.27)/.36),k=still?1:out((t+.06)/.22);
  var x=w.x*16+8+a.side*(small?32:47)*(1-close)-a.s*6*close;
  var y=w.y*16+6-(small?15:26)*(1-close);
  var size=(small?.63:a.big?1.08:.92)*(1-close*.68);
  var done=a.end!=null,build=n/a.plan.length;
  place(g,x,y,0,size*k);g.globalAlpha*=1-ramp((d-.39)/.28);
  if(a.patient&&t<.46&&!small){
    var r=v.vu[a.patient];
    if(r&&!r.gone&&!r.u.dead&&!r.u.veil){
      var dx=(r.x*16+8-x)/(size*k),dy=(r.y*16+9-y)/(size*k);
      g.save();g.globalAlpha*=1-ramp((t-.2)/.26);
      stroke(g,0,0,dx,dy,-20*a.side,4,rose,white);spark(g,dx,dy,1);g.restore();
    }
  }
  var lock=still?1:done?out((d+.02)/.12):0;
  var spread=still?0:(1-lock)*(3+8*(1-build));
  place(g,0,0,still?0:(1-build)*.62,1);shield(g,a.big,spread,lock,small);g.restore();
  if(!still){
    if(n<a.plan.length)tap(g,a,v,n,small);
    if(n)tap(g,a,v,n-1,small);
  }
  if(done&&d<.37){
    for(var j=0;j<(small?3:6);j++){
      var a0=2*pi*j/(small?3:6),z=still?19:15+11*out(d/.37);
      spark(g,z*cos(a0),z*sin(a0),still?.7:sin(pi*d/.37));
    }
  }
  g.restore();
}});
M.solo.josuke={floor:0,delay:.18,span:.75,
  scene:function(g,p){
    var a=p.joinery;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.x,a.y+2,a.x+45*a.side,a.y-26,19*a.side,6,wine,pink);
  },
  draw:function(g,p,t,v){
    var a=p.joinery;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.id];if(!w||w.gone||w.u.dead||w.u.veil)return;

    for(var j=0;j<a.taps.length;j++){
      var u=sat(t*1.31-.04*j),x=w.x*16+8+a.side*46*(1-u)-a.s*6*u,y=w.y*16-20+28*u;
      var r=j*.78;
      place(g,x+cos(r)*22*sin(pi*u),y+sin(r)*26*sin(pi*u),r+u*pi,sin(pi*u));
      poly(g,gold,[0,-6,3,0,0,6,-3,0]);poly(g,white,[0,-6,0,4,-3,0]);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111834',steel='#394771',indigo='#4035a1',blue='#137cec',ice='#38f4ff',white='#f0ffff',gold='#ffcf5d';
function pos(x,y){return {x:x*16+8,y:y*16+8};}
function read(c,ev,i){
  var a=c.arc,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  a.end=v.gclk;a.near=pos(e.from[0],e.from[1]);
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side){
    a.tid=id;a.target=pos(w.x,w.y);
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='leap')a.behind=pos(h.x,h.y);
      if(a.big)M.wearEvent(c,ev,i,'atk',runner);
    }else if(h.id===id&&h.by===a.id&&a.target){
      if(h.t==='hit'&&h.type!=='reflect'&&h.v>0)a.hit=h.v;
      if(h.t==='wiHold'){
        a.hold={id:id,until:w.u._wHoldT};
        if(c.fangArt)c.fangArt.dur=Math.max(c.fangArt.dur,c.fangArt.t+h.dur+v.gdt);
      }
    }
  }
  if(a.hit){
    c.boom(a.big?'sasukeBirds':'stibuClang').sfx('slash').shake(a.big?.31:.2).stop(a.big?.068:.044);
    c.light(w.x,w.y,a.big?42:31,ice,.62,.32);
    if(a.big&&!v.calmN)c.wash(ink,.08,.55);
  }
}
[false,true].forEach(function(big){
  var id=D.wiUlt('hannibal',big),old=D.SKFX[id];
  X.reg(id,{tier:big?5:4,guest:'hannibal',own:1,
    motion:big?'번개 바퀴를 발과 손에 감기':'두 바퀴를 던져 전깃줄로 묶기',
    cast:function(c){
      old.cast(c);
      var o=c.e.from||c.o;
      var a=M.bindCast(c,'arc',read,{big:big,span:c.e.dur,tid:M.castTarget(c),s:c.s,
        origin:pos(c.ux,c.uy),near:pos(o[0],o[1]),aim:pos(c.cx,c.cy)});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('stormTrack',{a:a,dur:a.span+1.14});

        c.fangArt=c.fx('stormCable',{a:a,dur:a.span+1.27});
      }
    },cancel:M.cancelCast
  });
});

function arc(g,x,y,tx,ty,t,w,small){
  var dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);if(d<.4)return;
  var h=Math.min(d*.15,7)*(.69+.28*sin(t));
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(.24*d,-h*.72);g.lineTo(.46*d,h);
  g.lineTo(.54*d,-h);g.lineTo(.72*d,h*.51);g.lineTo(d,0);
  if(!small&&d>19){
    g.moveTo(.24*d,-h*.72);g.lineTo(.35*d,-2.2*h);g.lineTo(.45*d,-1.8*h);
    g.lineTo(.52*d,-2.44*h);
  }
  g.lineJoin='bevel';g.lineWidth=w*3.4;g.strokeStyle=indigo;g.stroke();
  g.lineWidth=w*2.25;g.strokeStyle=ice;g.stroke();g.lineWidth=w;g.strokeStyle=white;g.stroke();
  g.restore();
}

function coil(g,x,y,r,z,big,small){
  place(g,x,y,0,z);
  oval(g,0,0,12.8,12.8,ink);oval(g,0,0,11.4,11.4,ice);
  oval(g,0,0,9.9,9.9,steel);oval(g,0,0,8.2,8.2,ink);
  g.save();g.rotate(r);
  for(var j=0;j<3;j++){
    g.rotate(2*pi/3);
    poly(g,big?gold:blue,[1,-3,5,-10,10,-6,7,-6,6,1,2,3]);
    poly(g,big?white:ice,[2,-2,5,-9,8,-7,5,-6,5,-1]);
    if(!small){
      poly(g,white,[-2,-12,2,-12,4,-10,-3,-11]);
      poly(g,indigo,[-4,-5,-1,-9,3,-8,0,-5,-3,-3]);
    }
  }
  g.restore();
  oval(g,0,0,4.2,4.2,ink);oval(g,0,0,2.9,2.9,blue);oval(g,-.45,-.52,1.9,1.9,white);
  g.restore();
}

function trail(g,o,b,q,t,small){
  place(g,o.x,o.y+5,Math.atan2(b.y-o.y,b.x-o.x),1);
  var len=Math.hypot(b.x-o.x,b.y-o.y),x=len*q;
  for(var j=-1;j<=1;j+=2){
    var y=j*4;
    poly(g,ink,[0,y,x*.68,y-1.8,x,y-1,x+2,y+1,x*.31,y+1]);
    poly(g,ice,[0,y,x*.68,y-.8,x+1,y,x*.35,y+.55]);
  }
  if(!small)for(var i=0;i<x;i+=9){
    place(g,i,0,0,.85+.15*sin(i+t));
    poly(g,blue,[-4,-4,0,-4,4,0,0,4,-4,4,0,0]);
    poly(g,white,[-1,-4,1,-4,5,0,1,4,-1,4,3,0]);g.restore();
  }
  g.restore();
}
function live(v,a){
  var w=v.vu[a.id];
  return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
X.kind('stormTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d>=1.1)return;
  g.save();g.globalAlpha*=1-ramp((d-.37)/.73);
  trail(g,a.origin,a.near,still||a.end!=null?1:out(t/a.span),t*15,small);
  if(a.behind)trail(g,a.near,a.behind,still?1:out(d/.14),t*18,small);
  if(a.hit&&!small){
    var h=out(d/.71),z=a.big?1:.76;
    for(var i=0;i<(a.big?8:4);i++){
      var r=pi*(.125+i*(a.big?.25:.5));
      place(g,a.target.x,a.target.y+5,0,z);g.scale(1,.66);g.rotate(r);
      var len=15+22*h;
      poly(g,blue,[6,1,12,-2,len*.57,0,len,-4,len*.6,3,13,0,9,2]);
      poly(g,white,[9,1,12,-1,len*.61,1,len,-4,len*.61,2,12,0]);
      g.restore();
    }
  }
  g.restore();
}});

function trap(g,a,v,small,t){
  var k=a.hold,w=k&&v.vu[k.id];
  if(!w||w.gone||w.u.dead||w.u.veil||k.until!==w.u._wHoldT||k.until<=v.sim.t)return;
  var x=w.x*16+8,y=w.y*16+9;
  for(var j=-1;j<=1;j+=2){
    var dx=j*(9+sin(t*7)*.76);
    arc(g,x+j*6,y+4,x+dx,y-9,t*17+j,.8,true);
    if(!small)coil(g,x+dx,y-9,t*j*4,.22,a.big,true);
  }
  arc(g,x-6,y+4,x+6,y+4,t*13,.72,true);
}
X.kind('stormCable',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var w=v.vu[a.tid],small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at;
  var d=a.end==null?0:v.gclk-a.end;
  if(w&&!w.gone&&!w.u.veil&&d<.89){
    var x=w.x*16+8,y=w.y*16+5,q=still?.7:out(d/.36),back=still?0:ramp((d-.38)/.49);
    g.save();g.globalAlpha*=1-back;
    for(var j=-1;j<=1;j+=2){
      var z=(a.big?2*pi:pi*.43)*q+j*pi*.5;
      var tx=x+cos(z)*(a.big?40:29),ty=y+sin(z)*(a.big?28:30);
      var u=v.vu[a.id],hx=u.x*16+8,hy=u.y*16+9;
      tx+=(hx-tx)*back;ty+=(hy-ty)*back;
      arc(g,hx,hy,tx,ty,t*19+j,small?.88:1.3,small);
      coil(g,tx,ty,j*t*16,(small?.52:a.big?.83:1)-.25*back,a.big,small);
    }
    g.restore();
    if(a.big&&a.hit&&!small&&d<.58){
      g.save();X.KINDS.killua_hops.draw(g,{tid:a.tid,n:6,gap:.045,dur:.58},d/.58,time,v);g.restore();
    }
  }
  if(a.hold)trap(g,a,v,small,t);
}});

function runner(g,a,w,v,front,name,pose,step){
  var small=M.compact(v),still=v.calmN,l=!still&&w.lunge,kick=l?sin(pi*l.t):0;
  var run=still?0:step?1:w.t<1?.68:0,t=still?0:v.gclk-a.end,wind=run+.48*kick;
  if(!front){
    var tail=10+9*wind;
    place(g,-3,-5-kick,.24*wind+.06*sin(t*6),1);
    poly(g,ink,[2,2,-6,1,-tail,-6,-tail+6,-5,-tail-1,-10,-3,-5]);
    poly(g,blue,[0,1,-5,0,-tail+3,-5,-tail+8,-3,-tail+2,-8,-4,-4]);
    poly(g,ice,[-1,0,-4,-1,-tail+4,-5,-tail+11,-2,-tail+4,-7,-3,-3]);
    poly(g,white,[-1,-1,-2,-3,-tail+7,-5]);
    g.restore();
    arc(g,-3,-1,-tail,1.3*sin(t*11),t*14,.72,true);
    return;
  }
  var dx=pose==='atk'?4.6:pose==='hit'?2.1:3.2,dy=pose==='atk'?-5.5:pose==='cast'?-7:-4.2;
  var mx=dx+kick*(l&&l.dx||0)*(w.u.face<0?-1:1)*10,my=dy+kick*(l&&l.dy||0)*10;
  if(kick)arc(g,dx,dy,mx,my,t*21,.93,true);
  coil(g,mx,my,t*8+kick*4,.23+.16*kick,true,small);
  for(var j=-1;j<=1;j+=2){
    var x=j*(2+run*1.7),y=-.94-(j<0?run:0);
    if(run&&!small)arc(g,x,y,x-7*run,y-.45,t*11,.53,true);
    coil(g,x,y,t*(4+run*10),.17,true,true);
  }
}
M.solo.hannibal={floor:1,delay:.54,span:.73,
  scene:function(g,p){
    var a=p.arc;if(!a||a.cut||a.end!=null)return;
    coil(g,p.x,p.y-7,p.t*14,.64,a.big,false);
  },
  draw:function(g,p,t,v){
    var a=p.arc;if(!a||!a.hit||!live(v,a)||M.compact(v))return;
    var w=v.vu[a.tid];
    if(!w||w.gone||w.u.veil)return;
    g.save();X.KINDS.killua_claw.draw(g,{dur:.73},t,v.time,v,w.x*16+8,w.y*16+7);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#150e20',iron='#38314d',cold='#737999',edge='#bed1ed',snow='#fff5e8';
var plum='#751d44',red='#ef2445',hot='#ff8369',purple='#9768fe';

function read(c,events,i){
  var a=c.oath,v=c.V,e=events[i],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&w.u.side!==c.u.side&&e.ids.indexOf(h.id)>=0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(events,i)&&M.ward(c,w,h,armour))
      a.allies.push(h.id);
  }
  if(a.end&&a.allies.length)c.sfx('shieldUp');
  if(!b.hits.length)return;
  if(b===a.beats[a.drop]){
    if(!c.calm)c.lunge(cos(a.angle),sin(a.angle));
    c.boom('yoruCut').shake(a.big?.45:.33).stop(a.big?.075:.045);
    if(!c.calm)c.light(c.cx,c.cy,43,hot,.63,.26);
  }else if(e.last)c.boom('quakeHit').shake(.26);
  else if(a.beats.length%2===1)c.sfx('slash').shake(.13);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('igris',big),{guest:'igris',own:1,tier:big?5:4,
    motion:big?'엇갈린 칼 사이로 큰 칼을 떨어뜨려 아군에게 갑옷 입히기':'큰 칼로 길을 쪼개고 칼등을 방패로 접기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(red).sfx('charge');
      if(!c.calm)c.pose('sink',.22,3);
      var times=M.beatTimes(c.S),a=M.bindCast(c,'oath',read,{big:big,times:times,drop:big?times.length-1:0,
        angle:c.ang,x:c.ux*16+8,y:c.uy*16+8,beats:[],allies:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('oathFurrow',{a:a,dur:c.e.dur+.86});
      c.fx('oathEdge',{a:a,dur:c.e.dur+.66});
      if(big)c.at(times[a.drop]-.38,function(){if(!a.cut&&!a.end)c.sfx('charge');});
    },cancel:M.cancelCast
  });
});

function blade(g,big,small){
  var line=big?purple:red;
  poly(g,ink,[-12,-3,0,-3,3,-11,9,-14,6,-6,13,-7,20,-5,65,-5,81,0,68,6,20,6,13,8,5,6,8,14,2,11,0,3,-12,3]);
  poly(g,iron,[4,-3,14,-5,20,-3,65,-3,77,0,65,4,10,4]);
  poly(g,cold,[5,-3,16,-5,23,-2,66,-4,77,0,65,-1,23,0,11,-2]);
  poly(g,plum,[8,2,21,1,65,0,43,3,16,5]);
  poly(g,edge,[9,3,15,5,25,3,68,3,78,0,68,5,20,5,14,7]);
  poly(g,snow,[17,5,68,3,78,0,68,4]);
  poly(g,red,[5,-1,19,-2,64,0,19,2,5,1]);poly(g,hot,[14,-1,55,0,14,0]);
  poly(g,cold,[-11,-2,-2,-2,-4,1,-10,1]);
  poly(g,ink,[0,-3,4,-6,11,0,4,6,0,3]);
  poly(g,line,[1,0,4,-4,9,0,4,4]);poly(g,snow,[3,0,4,-2,6,0,4,1]);
  if(small)return;
  for(var j=0;j<3;j++){
    var x=19+j*15;
    poly(g,ink,[x,-3,x+4,-7,x+12,-7,x+10,-3,x+3,-1]);
    poly(g,line,[x+3,-4,x+5,-6,x+10,-6,x+8,-4,x+4,-3]);
  }
  poly(g,edge,[1,-3,4,-10,7,-12,4,-6]);
  poly(g,red,[1,4,4,10,6,11,5,7]);
}

function split(g,d,big,small){
  var q=out(d/.21);
  for(var i=0;i<7;i++){
    var x=i*12+8,h=(i%2?9:15)*q*(big?1.6:1),s=i%2?1:-1;
    stroke(g,x-6,2-s,x+10,2+s,1,5,plum,big?purple:red);
    poly(g,ink,[x-4,4,x+s*4,4-h,x+4,4]);
    poly(g,big?purple:red,[x-4,4,x+s*4,4-h,x,2]);
    if(!small)poly(g,hot,[x-3,3,x+s*3,5-h,x-1,4]);
    if(d<.39&&!small){
      var y=-h-sin(d*8)*(i%3+1)*3;
      poly(g,cold,[x-1,y,x+3,y-2,x+1,y+2]);
    }
  }
}
X.kind('oathFurrow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(d>.76)return;
  place(g,a.x,a.y+4,a.angle,1);
  g.globalAlpha*=1-ramp((d-.29)/.45);
  stroke(g,2,0,86,0,1,small?5:11,ink,plum);
  if(a.end)split(g,d,a.big,small);
  else stroke(g,3,0,84,0,0,2.2,red,snow);
  g.restore();
}});

function sentries(g,a,v,small){
  var end=a.end?v.gclk-a.end.at:0;
  if(end>.28)return;
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=(1-ramp((end-.06)/.22))*(small?.54:.89);
  for(var i=0;i<Math.min(a.drop,a.beats.length);i++){
    var b=a.beats[i];if(!b.hits.length)continue;
    var q=out((v.gclk-b.at+.025)/.17),side=i%2?1:-1;
    place(g,18+23*(i>>1),side*(22+14*end),-side*(1.05+.37*q),(.32+.18*q)*(small?.72:1));
    blade(g,i%2===0,true);g.restore();
  }
  g.restore();
}
X.kind('oathEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),n=a.beats.length;
  var b=a.beats[a.drop],d=b?v.gclk-b.at:0,lead=a.times[a.drop];
  if(a.big)sentries(g,a,v,small);

  if(t>=lead-.49&&d<.47){
    var lift=out((t-lead+.49)/.24),sweep=b?1:ramp((t-lead+.16)/.16);
    var dir=cos(a.angle)<0?-1:1,delta=Math.atan2(sin(a.angle+pi/2),cos(a.angle+pi/2));
    var angle=-pi/2+delta*sweep+.11*dir*(1-sweep),len=(a.big?1.05:1)*lift;
    var q=out(d/.42);
    place(g,a.x,a.y-3+q*7,angle,len*(small?.78:1));
    g.globalAlpha*=1-ramp((d-.17)/.30);

    g.scale(.54+.49*sweep-.15*q,1);
    if(!small&&sweep>.04){
      for(var j=0;j<3;j++){
        var back=(j+1)*dir*(1-q)*sweep;
        stroke(g,6,-dir*4,83,-back*9,back*6,9-j*2,j===0?red:plum,j===0?snow:red);
      }
    }
    g.scale(1,(.82+.18*sweep)*(a.big?1.24:1));
    blade(g,a.big,small);g.restore();
  }
  var z=a.beats[n-1];if(!z)return;
  var u=1-ramp((v.gclk-z.at)/(a.end?.24:.14));
  if(u<=0)return;
  for(var i=0;i<z.hits.length;i++){
    var h=z.hits[i],side=(i+n)%2?1:-1;
    place(g,h.x,h.y,side*.33,u*(small?.55:1));
    stroke(g,-8,8,9,-10,side*3,5,a.big?purple:red,snow);
    if(a.end)stroke(g,-9,-6,9,5,0,4,red,snow);
    g.restore();
  }
}});
function shoulder(g,k,big){
  poly(g,ink,[-6,-1,-3,-6,3,-5,6,0,2,3,-4,4]);
  poly(g,iron,[-4,-1,-2,-5,3,-4,4,0,-3,3]);
  poly(g,edge,[-5,0,-2,-5,3,-4,-1,-3]);
  poly(g,big?purple:red,[-5,1,3,-3,4,-1,-4,3]);
  if(k>.6)poly(g,ink,[-5,3,5,0,2,4,-4,6]);
  if(k>.6)poly(g,big?red:cold,[-4,3,4,1,1,3,-4,5]);
}
function armour(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=r.shd.p/r.full,still=v.calmN,walk=!still&&w.t<1?sin(pi*w.t):0;
  var hit=still||r.block==null?0:1-ramp((v.gclk-r.block)/.27);
  var l=!still&&w.lunge,u=l?sin(l.t*pi):0;
  place(g,-4+3*hit,-6+walk,-walk*.45+hit*.7,.92+hit*.23);
  shoulder(g,k,a.big);
  if(still&&r.block!=null&&v.gclk-r.block<.27)poly(g,snow,[-6,-1,-3,-7,4,-6,3,-4,-2,-5]);
  g.restore();
  if(w.u.id!==a.id){
    stroke(g,-5,-4,-10-6*walk,-1-u*4,1,3,plum,a.big?purple:red);return;
  }
  var hand=M.wrist(a,name,pose),turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var angle=(-1.28+walk*.58)*(1-u)+turn*u;
  place(g,hand.x+hit,hand.y-3,angle,(.20+.11*u)*hand.z);
  if(u&&!M.compact(v))stroke(g,3,6,89,-5,-22*u,18,plum,red);
  blade(g,a.big,true);g.restore();
  if(hit)stroke(g,1,-15,8,2,-6,6*hit,red,snow);
}
M.solo.igris={floor:0,delay:.09,span:.74,
  scene:function(g,p){
    var a=p.oath;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y+2,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,4,s*3,84,s*6,s*5,2,plum,red);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.oath;if(!a||a.cut||!a.end)return;
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var q=ramp((t-.05*(i%4))/.84),arc=sin(q*pi);
      var d=18+23*(i%3),x=a.x+cos(a.angle)*d,y=a.y+sin(a.angle)*d;
      var dx=w.x*16+5-x,dy=w.y*16+3-y;
      stroke(g,x+q*dx,y+q*dy-arc*10,x+dx,y+dy,-arc*8,4,plum,red);
      place(g,x+q*dx,y+q*dy-arc*10,arc*2,.92+arc*.37);
      shoulder(g,1,true);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#190f2f',plum='#68203b',rust='#ad4933',gold='#ffb432',honey='#ffe579',cream='#fff9d9';
var jade='#12dcd1',teal='#076780',red='#fa3043',flame='#ff7633';
function read(c,ev,i){
  var a=c.drum,v=c.V,e=ev[i],b={at:v.gclk,j:e.i,x:e.from[0]*16+8,y:e.from[1]*16+14,hits:[],push:[]};
  a.taps.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(e.last&&M.selfBuff(c,ev,i,'atk'))M.wear(c,'atk',rig,size);
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.x*16+8,y:w.y*16+14,tx:h.x*16+8,ty:h.y*16+14});
  }
  a.x=b.x;a.y=b.y;
  if(e.last)a.end=b;
  if(e.t!=='beat'||!b.hits.length)return;
  if(!c.calm){
    if(e.last)c.pose('sink',.22,5);
    else c.pose('hop',a.big?.27:.095,a.big?4.2:1.9,(e.i%2?-1:1)*a.s,0);
    a.pose=c.v&&c.v.skp;
  }
  if(!e.last)c.sfx('quakeHit').shake(a.big?.16:.11);
  else{
    c.boom('slam').sfx('quakeHit').shake(a.big?.46:.29).stop(a.big?.09:.065);
    if(!c.calm)c.light(e.from[0],e.from[1],a.big?49:34,gold,.72,.39);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('panda',big),{tier:big?5:4,own:1,guest:'panda',
    motion:big?'큰북을 양팔로 내리쳐 두 칸 밀기':'양팔의 북을 번갈아 두드리기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?gold:jade).dim(c.e.dur+.3).sfx('charge');
      var a=M.bindCast(c,'drum',read,{big:big,s:c.u.face<0?-1:1,taps:[],beats:c.S.beats,
        x:c.ux*16+8,y:c.uy*16+14});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('drumStage',{a:a,dur:c.e.dur+1.06});
        c.fx('drumEcho',{a:a,dur:c.e.dur+.71});
      }
    },cancel:function(c){
      if(c.v&&c.v.skp===c.drum.pose)c.v.skp=null;
      M.cancelCast(c);
    }
  });
});
function rim(g,x,y,r,h,c,w){
  g.beginPath();g.ellipse(x,y,r,h,0,0,2*pi);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}

function barrel(g,big,k,small){
  var shell=big?red:teal,edge=big?flame:jade;
  oval(g,-9,0,6,13,ink);
  poly(g,ink,[-10,-13,6,-13,6,13,-10,13]);
  poly(g,shell,[-10,-11.5,6,-11.5,6,11,-10,11,-13,6,-13,-6]);
  poly(g,big?plum:ink,[-13,3,5,5,5,11,-10,11,-13,6]);
  poly(g,edge,[-12,-7,-10,-11,6,-11,6,-5,-9,-4]);
  if(big){
    poly(g,ink,[-10,-9,-19,-14,-17,-3,-21,0,-17,4,-19,14,-10,9]);
    poly(g,gold,[-11,-7,-17,-11,-15,-3,-19,0,-15,3,-17,11,-11,7]);
  }
  poly(g,gold,[-11,-11,-8,-12,-10,-5,-10,5,-8,12,-11,11,-13,5,-13,-5]);
  if(!small)for(var j=-1;j<=1;j++){
    var y=6*j;
    poly(g,honey,[-10,y-3,3,y,3,y+1,-10,y+3,-10,y+1.6,-3,y,-10,y-1.6]);
  }
  oval(g,6,0,9,13.6,ink);oval(g,6,0,7.7,12.2,gold);oval(g,6,0,6.3,10,plum);
  oval(g,6,0,5.6,9.1,k>.65?cream:honey);oval(g,6,-1,5,7.4,cream);
  if(!small)for(j=0;j<10;j++){
    var r=j*pi/5;
    oval(g,6+7*cos(r),11*sin(r),.73,.85,j<5?rust:cream);
  }
  oval(g,6,0,3,5,shell);oval(g,6,0,1.8,3,k>.4?cream:edge);
}

function size(a,w,v){
  return 1+(a.big?.14:.085)*(v.calmN?1:ramp((v.gclk-a.end.at+.04)/.25));
}
function rig(g,a,w,v,front,name,pose,step){
  var still=v.calmN,small=M.compact(v),s=front?1:-1,big=a.big;
  var walk=still?0:step===1?1:step===2?-1:0,l=!still&&w.lunge;
  var t=still?0:v.gclk-a.end.at,k=l?sin(pi*sat(l.t)):0,wind=still?0:sin(4*t+s)*.38;
  var q=still?1:out((t+.02)/.3),turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var heel=s*(2.6+k)+walk*s*1.35,lift=Math.max(0,-walk*s);
  place(g,heel,-1.1-lift*1.8,-.31*lift,q);
  poly(g,ink,[-2,-1,1,-1,3,.6,2,1.6,-2,1.4]);
  poly(g,big?gold:jade,[-1.7,0,1,0,2.4,.9,-1.7,.8]);
  if((walk||k)&&!lift&&!small)stroke(g,0,1,-6-k*4,1,-1.6,1.4,rust,honey);
  g.restore();
  var x=s*3.4-walk*s*.78,y=-5.6+walk*s*.85+wind;
  place(g,x,y,front?(.12+.22*walk)*(1-k)+turn*k:pi+.29+.37*walk+.78*k,q);
  var d=front?4+k*(big?6.6:5.2):3.9+.72*k;
  poly(g,ink,[-1,-1.5,d,-2,d,2,-1,1.5]);
  if(front&&k>.15){
    poly(g,gold,[0,-.7,d,-1,d,.6,0,.6]);
    if(!small)stroke(g,d+3,-7,d+3,7,-11*k,3.2*k,big?red:teal,cream);
  }
  place(g,d,0,0,(big?.37:.31)*(front?1+.31*k:.83));
  barrel(g,big,k,true);
  g.restore();g.restore();
}

function stage(g,a,k,small){
  var big=a.big,r=big?44:32,h=r*.51;
  oval(g,0,6,r+2,h+2,ink);oval(g,0,5,r+1,h+1,big?plum:teal);
  oval(g,0,3,r+1,h+1,big?red:jade);oval(g,0,0,r+2,h+2,ink);
  oval(g,0,0,r,h,big?red:teal);oval(g,0,0,r-4,h-2,plum);
  oval(g,0,k,r-5,h-3-k,big?'#ffcc7b':'#8edac8');
  oval(g,0,k,r-9,h-5-k,big?'#ffe3a3':'#beefd7');
  if(!small)for(var i=0;i<24;i++){
    var b=i*pi/12;
    oval(g,(r-2)*cos(b),(h-1)*sin(b),1.13,1,gold);
  }
}

function swing(g,a,t,d,small,still){
  var b=a.taps[a.taps.length-1],big=a.big,n=b?b.j:0;
  var back=still?0:ramp((d-.09)/.38),j=b&&n+1<a.beats.length&&t>=a.beats[n]&&!a.end?n+1:n;
  var phase=sat((t-(a.beats[j-1]||0))/(a.beats[j]-(a.beats[j-1]||0)));
  for(var s=-1;s<=1;s+=2){
    var side=s*a.s,down=j===a.beats.length-1||s===(j%2?1:-1);
    var press=still?.52:a.end?1:down?ramp((phase-.12)*1.45):j?1-ramp(phase*2.35):0;
    var drop=press*(1-back),spread=big?39:30,high=big?39:26;
    var x=side*(spread-11*drop)*(1-back*.77),y=-high+(high-1)*drop+back*(high-6);
    var z=(big?1.08:.88)*(1-.67*back);
    var bend=side*(big?14:10)*(1-back);
    stroke(g,side*3,-6,x,y,bend,12*z,ink,ink);
    stroke(g,side*3,-6,x,y,bend,7*z,big?red:teal,gold);
    if(!small&&!still&&press>.28&&!back){
      stroke(g,x+side*13,-high-12,x,y,side*8,6,big?flame:jade,cream);
      stroke(g,x+side*5,-high-8,x,y,side*5,2,gold,cream);
    }
    place(g,x,y,0,z);g.scale(side,1);g.rotate(-.43+1.28*drop);
    barrel(g,big,press,small);g.restore();
  }
}

function furrows(g,b,d,still){
  for(var i=0;i<b.push.length;i++){
    var z=b.push[i],dx=z.tx-z.x,dy=z.ty-z.y,len=Math.hypot(dx,dy)*(still?1:out((d+.02)/.16));
    place(g,z.x,z.y,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      poly(g,ink,[0,2,len*.45,1,len,2,len,6,len*.7,4]);
      poly(g,gold,[1,2,len,3,len,4]);g.restore();
    }
    g.restore();
  }
}
function active(a,v){
  var w=v.vu[a.id];
  return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
X.kind('drumStage',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!active(a,v))return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,b=a.taps[a.taps.length-1];
  var d=a.end?v.gclk-a.end.at:0;if(d>1)return;
  var k=!still&&b?1-ramp((v.gclk-b.at)/.11):0;
  if(d<.62){
    place(g,a.x,a.y,0,(still?1:out((t+.035)/.17))*(small?.77:1));
    g.globalAlpha*=1-ramp((d-.2)/.41);
    stage(g,a,k,small);
    if(b){
      var wave=still?.66:out((v.gclk-b.at+.02)/.18);
      rim(g,(a.end?0:b.j%2?1:-1)*a.s*9*(1-wave),0,29*wave,14*wave,cream,2+k);
    }
    swing(g,a,still?0:t,d,small,still);g.restore();
  }
  if(!a.end)return;
  g.save();g.globalAlpha*=1-ramp((d-.47)/.53);
  furrows(g,b,d,still);
  if(b.hits.length){
    var amp=still?.78:out((d+.035)/.35),r=(a.big?69:54)*amp;
    place(g,a.x,a.y,0,1);g.scale(1,.62);
    for(var i=0;i<(small?1:3);i++){
      var h=r*(1-.18*i);
      rim(g,0,0,h,h,ink,4);rim(g,0,0,h,h,i===1?gold:cream,2.4);
    }
    if(!small)for(i=0;i<11;i++){
      place(g,0,0,i*2*pi/11,amp);
      poly(g,ink,[15,-1,30,-6,35,-3,54,-6,33,1,29,-2]);
      poly(g,flame,[18,-1,30,-5,34,-2,49,-5,34,0,29,-3]);g.restore();
    }
    g.restore();
  }
  g.restore();
  if(small||!b.hits.length||d>.64)return;
  g.save();g.globalAlpha*=1-ramp((d-.22)/.42);
  for(i=0;i<12;i++){
    var r=i*pi/6+.2,u=sat(d/.59),dist=(a.big?51:38)*out(u)+9;
    place(g,a.x+cos(r)*dist,a.y+sin(r)*dist*.61-4*u*(1-u)*(18+i%4*7),r+u*6,1.15-.67*u);
    poly(g,ink,[-4,-1,-1,-5,4,-2,3,3,-2,4]);poly(g,rust,[-3,-1,-1,-4,3,-2,2,2,-1,3]);
    poly(g,gold,[-3,-1,-1,-4,3,-2]);g.restore();
  }
  g.restore();
}});
X.kind('drumEcho',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];if(!b||!active(a,v))return;
  var small=M.compact(v),still=v.calmN,d=v.gclk-b.at,k=still?.55:out((d+.012)/(a.end?.31:.147));
  if(d>.66||!b.hits.length)return;
  g.save();g.globalAlpha*=1-ramp(d/(a.end?.48:.16));
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,Math.atan2(h.y-a.y+6,h.x-a.x),a.end?.92:.7);
    for(var s=-1;s<=1;s+=2){
      if(s<0&&small)continue;
      stroke(g,1,s*3,9+12*k,s*(3+k*8),-3*s,5,a.big?red:teal,honey);
      stroke(g,1,s*3,9+8*k,s*(3+k*6),-3*s,2.1,gold,cream);
    }
    g.restore();
  }
  g.restore();
}});

M.solo.panda={floor:1,delay:.19,span:.84,
  scene:function(g,p){
    var a=p.drum;if(!a||a.end||a.cut)return;
    for(var i=0;i<3;i++){
      var r=i*pi*2/3+p.t*6,x=a.x+cos(r)*23,y=a.y-39+sin(r)*9;
      place(g,x,y,0,i===1?1:.7);
      oval(g,0,0,6,6,ink);oval(g,0,0,5,5,i===0?jade:i===1?flame:honey);
      oval(g,-1,-1,2,2,cream);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.drum;if(!a||!a.end||!active(a,v))return;
    var w=v.vu[a.id],r=M.worn(v,w);if(!r||r.a!==a)return;
    var x=w.x*16+8,y=w.y*16+11;
    for(var s=-1;s<=1;s+=2){
      place(g,x,y,0,1);g.scale(s,1);
      var d=9+42*(1-ramp(t)),h=13*sin(t*pi);
      stroke(g,6,1,d,-h,-21,7*(1-t),red,gold);
      stroke(g,6,1,d,-h,-21,2*(1-t),honey,cream);
      oval(g,d,-h,2,2,cream);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#150e25',ruby='#b90e3b',red='#ff3046',sun='#ffad34',gold='#ffe185',white='#fff9df',blue='#4a5e9e',ice='#bcf3ff';
function read(c,ev,i){
  var a=c.links,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,ev,i,'atk',dress);
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
  }
  a.blows.push(b);
  if(!e.last){
    if(b.hits.length&&a.blows.length%2)c.sfx('guard');
    if(a.big&&a.blows.length===2)c.sfx('fallWhistle');
    return;
  }
  a.end=b.at;
  if(!b.hits.length)return;
  var big=a.big;
  c.boom('slam').shake(big?.45:.3).stop(big?.09:.06).light(c.cx,c.cy,44,red,.85,.5);
  if(!v.calmN){
    c.flash(gold,big?.09:.06);
    if(big)c.wash(ruby,.1,.7);
    c.fx('crack',{x:c.cx,y:c.cy+.3,r:big?46:34,n:big?11:8,c:ruby,dur:1.8});
    if(!M.compact(v))for(var j=0;j<Math.min(6,b.hits.length);j++){
      var z=b.hits[j];c.burst((z.x-8)/16,(z.y-8)/16,[red,white,big?sun:ice],4,{spd:86,up:40,grav:180,life:.52,size:2});
    }
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('faust',big),{tier:big?5:4,guest:'faust',own:1,
    motion:big?'세 갈래 사슬로 적을 따라가며 여섯 번 치기':'시곗바늘처럼 사슬을 돌려 두 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.84:1.38).castPose(red).sfx('curse');
      var a=M.bindCast(c,'links',read,{big:big,x:c.cx*16+8,y:c.cy*16+8,times:M.beatTimes(c.S),blows:[],dur:c.e.dur});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('linkDial',{a:a,dur:a.dur+.96});
        c.fx('linkFall',{a:a,dur:a.dur+.84});
      }
    },cancel:M.cancelCast
  });
});

function chain(g,x,y,u,v,h,r,big){
  var dx=u-x,dy=v-y,d=Math.hypot(dx,dy);
  if(d<.1)return;
  var u0=x,v0=y,n=Math.min(21,1+2*Math.floor((d+Math.abs(h))/(9.6*r)));
  g.save();g.lineCap='round';g.beginPath();
  for(var i=1;i<=n;i++){
    var f=i/n,b=x+dx*f,c=y+dy*f+4*h*f*(1-f);
    var q=Math.atan2(c-v0,b-u0),l=Math.hypot(c-v0,b-u0)*.68;
    var m=(u0+b)*.5,k=(v0+c)*.5;
    if(i%2){g.moveTo(m+l*cos(q),k+l*sin(q));g.ellipse(m,k,l,1.65*r,q,0,tau);}
    else {g.moveTo(u0,v0);g.lineTo(b,c);}
    u0=b;v0=c;
  }
  g.strokeStyle=ink;g.lineWidth=r*2.15;g.stroke();
  g.strokeStyle=big?sun:ice;g.lineWidth=r*1.08;g.stroke();g.restore();
}

function weight(g,x,y,q,r,big){
  place(g,x,y,q,r);
  var c=big?gold:ice;
  for(var i=0;i<6;i++){
    var d=i===0?(big?24:20):big&&i%2===0?16:12;
    poly(g,ink,[3,-4,d,0,3,4]);
    poly(g,big?sun:blue,[4,-2,d-2,0,4,2]);
    poly(g,white,[4,-2,d-2,0,4,0]);g.rotate(pi/3);
  }
  oval(g,0,0,8,8,ink);oval(g,0,0,6.6,6.6,c);oval(g,0,0,5.3,5.3,ruby);
  poly(g,red,[-4,0,0,-5,4,0,0,4]);poly(g,white,[-4,0,0,-5,1,-2,-1,1]);
  g.restore();
}

function dress(g,a,w,v,front,name,pose,step){
  var q=M.wrist(a,name,pose),still=v.calmN,t=still?0:v.gclk-a.end,l=!still&&w.lunge;
  var stepOn=!still&&step,kick=l?sin(pi*l.t):0,bob=stepOn?(step===1?1:-1):.35*sin(5*t);
  var wind=still?1:.28+.72*out(t/.19),s=w.u.face<0?-1:1;
  if(!front){
    if(!a.big)return;
    place(g,-2,-5,0,wind*q.z);
    var x=-6.8-bob-2*kick,y=-2.4+2*bob-3*kick;
    chain(g,0,0,x,y,2.5-kick,.39,true);
    weight(g,x,y,-bob+.7*kick,.28,true);g.restore();
    return;
  }
  place(g,q.x,q.y,0,q.z*wind);
  var angle=.48+.21*bob-(stepOn?1.14:0);
  if(l)angle+=(Math.atan2(l.dy,l.dx*s)-angle)*kick-.86*sin(l.t*tau);
  var d=6.5+6.8*kick+(stepOn?1:0),dx=d*cos(angle),dy=d*sin(angle);
  if(kick&&!M.compact(v))stroke(g,dx,dy,dy,-dx,-10,3.2*kick,ruby,a.big?sun:ice);
  chain(g,0,0,dx,dy,(1-kick)*(stepOn?1:1.85),.39,a.big);
  weight(g,dx,dy,angle+kick*2,(a.big?.31:.28)+.09*kick,a.big);
  g.rotate(q.angle-.38);
  poly(g,ink,[-2.6,-2.2,2,-1.9,3,0,2,2,-2.6,2.2,-1.8,0]);
  poly(g,a.big?sun:ice,[-2,-1.7,1.6,-1.4,2.5,0,1.6,1.5,-2,1.7,-1,0]);
  poly(g,ruby,[-1,0,.5,-1.4,2,0,.5,1.4]);oval(g,0,-.3,.48,.48,white);
  g.restore();
}
function caster(a,v){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w;
}

function focus(a,v){
  if(!a.big||!a.blows.length)return a;
  var list=a.blows[a.blows.length-1].hits,x=0,y=0,n=0;
  for(var i=0;i<list.length;i++){
    var w=v.vu[list[i].id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    x+=w.x*16+8;y+=w.y*16+8;n++;
  }
  return n?{x:x/n,y:y/n}:a;
}
X.kind('linkDial',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?.44:v.gclk-a.at,z=focus(a,v);
  var age=a.end==null||still?0:v.gclk-a.end,h=out(t/.31),fall=ramp(age/.9);
  var r=(big?42:36)*(.28+.72*h)*(1+.25*out(age/.26));
  place(g,z.x,z.y+4,0,1);g.scale(1,.68);g.globalAlpha*=(1-fall)*.88;
  oval(g,0,0,r,r,'#2a092ba8');
  g.strokeStyle=big?red:ice;g.lineWidth=1.6;g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
  if(!small){
    g.strokeStyle=big?gold:white;g.lineWidth=.55;g.beginPath();g.arc(0,0,r-3,0,tau);g.stroke();
  }
  for(var i=0;i<12;i++){
    g.rotate(pi/6);
    poly(g,i%3?big?gold:ice:white,[r-7,0,r-1,-1,r+(i%3?1:5),0,r-1,1]);
  }
  g.rotate(tau*sat(t/a.dur)-pi/2);
  for(i=0;i<(big?3:1);i++){
    poly(g,ruby,[-8,0,3,-3,r-4,0,3,3]);poly(g,gold,[-8,0,3,-2,r-4,0]);g.rotate(tau/3);
  }
  if(age>0&&age<.56){
    var shock=out(age/.56);
    g.globalAlpha*=1-age/.56;
    g.lineWidth=4*(1-shock)+.65;g.strokeStyle=big?red:ice;
    g.beginPath();g.arc(0,0,8+shock*(big?54:43),0,tau);g.stroke();
  }
  g.restore();
}});
X.kind('linkFall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?.43:v.gclk-a.at;
  var z=focus(a,v),age=a.end==null||still?0:v.gclk-a.end,fade=ramp((age-.25)/.55);
  var rise=out(t/.42),fall=ramp((t-a.dur+.32)/.32),recoil=out(age/.28);
  var n=a.blows.length,b=n&&a.blows[n-1],s=w.u.face<0?-1:1;
  var x=w.x*16+8+4*s,y=w.y*16+3,reach=out(t/.25);

  if(!small&&t<a.dur){
    g.save();X.KINDS.kura_eyes.draw(g,{r:big?16:12.5},t/a.dur,time,v,w.x*16+8,w.y*16-(big?44:38));g.restore();
  }
  g.save();g.globalAlpha*=1-fade;

  for(var j=big?-1:0;j<=(big?1:0);j++){
    var dx=j*((13+3*sin(t*7))*(1-fall)+32+10*recoil);
    var dy=-(j?27+10*sin(t*6+j):47)*rise*(1-fall)+fall*(j?9:4)-9*recoil;
    if(!big){dx=-40*cos(t*5.65)*(1-fall)+32*recoil;dy+=26*(1-sin(t*5.65))*(1-fall);}
    var tx=x+(z.x+dx-x)*reach,ty=y+(z.y+dy-y)*reach;
    var k=small?.7:1;
    if(t<a.dur-.06)chain(g,x,y,tx,ty,(j<0?-13:j>0?26:-17)*(1-fall),k,big);
    if(!still&&t>a.dur-.52){
      var lift=out((t-a.dur+.52)/.29),height=lift*(74+32*fall);
      chain(g,tx,ty,tx+j*height*.42,ty-height,0,k*1.52,big);
      if(!small)stroke(g,tx,ty,tx+j*height*.42,ty-height,10,6*(1-recoil),ruby,gold);
    }
    weight(g,tx,ty,(big?1.57+.34*j:1.57)+(pi+sin(6*t))*(1-fall)+recoil,k*(.56+.39*rise+.42*fall-.24*recoil),big);
  }
  g.restore();
  if(!b||still)return;
  var u=(v.gclk-b.at)/.23;if(u>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var hit=b.hits[i];
    place(g,hit.x,hit.y+1,(n%2?1:-1)*.72,small?.7:1);g.globalAlpha*=1-u;
    stroke(g,-10-u*6,0,10+u*6,0,0,4,ruby,big?gold:ice);
    B.spark(g,1,0,4,white,1);g.restore();
  }
}});
M.solo.faust={floor:0,delay:.22,span:.87,
  scene:function(g,p){
    var a=p.links;if(!a||a.cut||a.end!=null)return;
    for(var i=0;i<(p.aw?3:1);i++){
      var q=p.t*4+i*tau/3;
      weight(g,p.x+cos(q)*11,p.y-5+sin(q)*7,q,.29,p.aw);
    }
  },
  draw:function(g,p,t,v){
    var a=p.links,w=a&&caster(a,v);if(!w||a.end==null||!w.attire||w.attire.a!==a||!M.worn(v,w))return;
    var b=a.blows[a.blows.length-1],n=Math.min(b.hits.length,M.compact(v)?2:5);
    for(var i=0;i<n;i++){
      var hit=b.hits[i],u=ramp((t-.047*i)*1.25),x=hit.x+(p.x-hit.x)*u,y=hit.y+(p.y-hit.y)*u;
      var bend=sin(pi*u)*(12+4*i)*(i%2?1:-1);
      place(g,x,y+bend,i+u*tau,.68-.49*u);
      chain(g,-6,0,6,0,0,1.76,true);B.spark(g,4,-2,3.2,white,1);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#180f22',iron='#343049',steel='#8999b4',edge='#d8f5ff',white='#fffdeb',
    red='#c11237',rust='#84152f',fire='#ff5621',gold='#ffbc26',hot='#fff281';
function read(c,events,i){
  var e=events[i],v=c.V,a=c.ripsaw,b={at:v.gclk,hits:[],pushed:[]};
  a.teeth++;a.bite=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.id===a.id){
      if(!e.last)continue;
      if(h.t==='leap'&&h.dash)a.dash=[h.x,h.y];
      if(h.t==='taunt')a.taunt=h.ids;
      if(h.t==='buff'&&h.s==='shd'&&h.p>0&&M.lastBuff(events,i)&&M.ward(c,w,h,guard))c.sfx('shieldUp');
    }else if(!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0){
      if(h.t==='hit'&&h.series===c.qid&&h.by===a.id&&h.v>0&&h.type==='phys')b.hits.push(h.id);

      if(h.t==='knock'&&(h.x!==w.tx||h.y!==w.ty))b.pushed.push(h.id);
    }
  }
  if(e.last)a.end=v.gclk;
  if(!b.hits.length)return;
  if(e.last){
    c.boom('slash').shake(a.big?.4:.26).stop(a.big?.078:.045);
    if(!c.calm)c.light(c.cx,c.cy,39,gold,.67,.31);
  }else if(a.teeth===1)c.boom('fireRoar').shake(.16);
  else if(a.teeth%7===0&&v.gclk-(a.sound||a.at)>.14){a.sound=v.gclk;c.sfx('zap');}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('denji',big),{tier:big?5:4,guest:'denji',own:1,
    motion:big?'쌍톱을 엇갈려 긋고 두 바퀴로 막기':'톱바퀴를 되감아 방패로 쓰기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.62:.4).castPose(gold).sfx('charge');
      var o=c.e.from||[c.ux,c.uy],t=c.tiles[c.tiles.length-1]||o;
      var dx=t[0]-o[0],dy=t[1]-o[1];
      var a=M.bindCast(c,'ripsaw',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,ang:Math.atan2(dy,dx),
        len:Math.hypot(dx,dy)*16,span:c.e.dur,teeth:0,taunt:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sawRail',{a:a,dur:a.span+1.08});
        c.fx('sawBite',{a:a,dur:a.span+.72});
      }
    },cancel:M.cancelCast
  });
});
function live(v,a){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}

function saw(g,x,y,size,r,big,small,k){
  place(g,x,y,0,size);
  var n=small?7:11,h=12+5*k,i;
  g.save();g.rotate(r);
  oval(g,0,0,12,12,ink);
  for(i=0;i<n;i++){
    g.rotate(2*pi/n);
    poly(g,ink,[9,-5,h+1,-3,h+2,4,h-3,2,10,6]);
    poly(g,big?gold:steel,[10,-3,h,-2,h+1,2,h-3,1,10,4]);
    poly(g,big?hot:white,[10,-3,h,-2,h+1,2,h-1,0]);
  }
  oval(g,0,0,11,11,big?red:edge);oval(g,0,0,9.5,9.5,ink);
  for(i=0;i<3;i++){
    g.rotate(2*pi/3);
    poly(g,big?fire:red,[1,-3,6,-7,9,-4,8,3,6,-1,1,3]);
    poly(g,big?white:gold,[1,-3,6,-7,9,-4,6,-5]);
    if(!small)oval(g,6,-3,1,1,ink);
  }
  g.restore();
  oval(g,0,0,5,5,ink);oval(g,0,0,3.7,3.7,big?gold:fire);
  oval(g,-.6,-.9,2,2,white);g.restore();
}
function belt(g,d,t,big,small){
  if(d<=0)return;
  poly(g,ink,[0,-3,d,-3,d,3,0,3]);
  poly(g,fire,[0,-1.8,d,-1.8,d,1.8,0,1.8]);
  for(var i=(t*89)%9;i<d;i+=9){
    place(g,i,0,0,1);
    poly(g,iron,[-4,-2,3,-3,5,0,3,3,-4,2,-5,0]);
    poly(g,big?gold:edge,[-4,-2,3,-3,4,-1,-3,-.5]);
    if(!small)oval(g,1,0,1,1,white);g.restore();
  }
}

X.kind('sawRail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,u=still?.74:sat(t/a.span),
      age=a.end==null?0:v.gclk-a.end,back=still?0:ramp((age-.08)/.56),open=still?1:out(u*4),
      y=a.big?(8+13*sin(pi*u))*(1-2*ramp((u-.72)/.28)):7,spin=still?0:9*t+a.teeth*.22;
  if(age>1.03)return;
  var stop=a.dash?Math.hypot(a.dash[0]*16+8-a.x,a.dash[1]*16+8-a.y):0;
  place(g,a.x,a.y+3,a.ang,1);g.globalAlpha*=1-ramp((age-.39)/.64);
  var end=a.len*open;
  stroke(g,0,0,end+7,0,0,6,rust,fire);
  stroke(g,1,0,end+7,0,0,2,gold,white);
  for(var s=a.big?-1:1;s<=1;s+=2){
    var dx=a.len*(.08+.92*u)+(s<0?-6:0)*sin(u*pi),dy=s*y*open;
    dx+=(stop-dx)*back;dy*=1-back;
    place(g,0,0,Math.atan2(dy,dx),1);
    belt(g,Math.hypot(dx,dy),t,a.big,small);g.restore();
    var z=(small?.63:a.big?1.15:1.02)*(.59+.41*open)*(1-.71*back);
    if(!small)stroke(g,dx-31,dy+s*18,dx+10,dy,-s*12,7*z,red,hot);
    saw(g,dx,dy,z,s*spin,a.big,small,1);
  }
  g.restore();
}});
function chips(g,x,y,t,size){
  place(g,x,y,0,size);
  for(var i=0;i<5;i++){
    var u=(t+i*.37)%1,k=1-u,xx=-(13+i*3)*u,yy=-(4+i%3*9)*u+10*u*u;
    stroke(g,xx+9*k,yy+3*k,xx,yy,0,2.6*k,i%2?fire:gold,white);
  }
  g.restore();
}
X.kind('sawBite',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.bite;if(!b||!live(v,a))return;
  var age=v.gclk-b.at,small=M.compact(v),fin=a.end!=null,k=v.calmN?.5:out(age/.32);
  if(fin&&!small&&age>.1&&age<.66){

    var target=v.vu[a.id],q=(age-.1)/.56;
    for(var i=0;i<a.taunt.length;i++){
      var foe=v.vu[a.taunt[i]];if(!foe||foe.gone||foe.u.dead||foe.u.veil)continue;
      place(g,foe.x*16+8,foe.y*16+15,Math.atan2(target.y-foe.y,target.x-foe.x),sin(q*pi));
      poly(g,ink,[-4,-4,6,0,-4,4,-1,0]);
      poly(g,gold,[-2,-2,4,0,-2,2,0,0]);g.restore();
    }
  }
  if(age>(fin?.48:.12))return;
  for(var j=0;j<b.hits.length;j++){
    var id=b.hits[j],w=v.vu[id];if(!w||w.gone||w.u.veil)continue;
    var sign=v.calmN?1:(j+a.teeth)%2?-1:1;
    place(g,w.x*16+8,w.y*16+8,a.ang,small?.61:1);
    g.globalAlpha*=1-ramp(age/(fin?.48:.12));
    if(!small)chips(g,3,3,4*(v.gclk-a.at)+.16*j,fin?1.28:.8);
    if(fin){
      g.rotate(sign*.88);
      stroke(g,-15+8*k,0,12+12*k,0,2,6,red,white);
      if(b.pushed.indexOf(id)>=0)stroke(g,-6,10,13+12*k,-14,-4,6,fire,hot);
    }else stroke(g,-5,sign*6,6,-sign*6,1,3,gold,white);
    g.restore();
  }
}});

function guard(g,a,w,v){
  var r=w.vow,still=v.calmN,small=M.compact(v),k=sat(r.shd.p/r.full);
  var t=still?0:v.gclk-a.end,l=!still&&w.lunge,h=l?sin(pi*l.t):0,
      step=!still&&w.t<1?sin(pi*w.t):0,block=still||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.29);
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var spin=t*2.7+(l?l.t*4:0)+(step?w.t*3.59:0)-block*2;
  if(a.big){
    if(step||h)stroke(g,-7,0,-17-9*step-6*h,-1,1,4,fire,hot);
    saw(g,-7,-3+step,.23+.057*k,spin,true,true,k);
  }
  place(g,0,-6,turn,1);
  var d=9+7*h+step-1.7*block,y=2+step-4*h;
  place(g,1,2,Math.atan2(y-2,d),1);belt(g,d,t,a.big,true);g.restore();
  if(h)stroke(g,6,-5,d+4,7,-13,7*h,red,hot);
  if(!small&&step)chips(g,d,7,t*4,.59*step);
  place(g,d,y,-.32*h,.86+.18*k+.28*block+.24*h);
  saw(g,0,0,a.big?.433:.38,spin,a.big,true,k);
  for(var i=-1;i<=1;i++){
    if(k<(i+1)*.34)continue;
    place(g,0,0,i*(.69+.37*block),1);
    poly(g,ink,[4,-3,8,-4,10,-1,9,3,4,3,6,0]);
    poly(g,a.big?gold:edge,[5,-2,8,-3,9,0,8,2,6,2,7,0]);
    poly(g,fire,[7,-2,9,0,7,1]);g.restore();
  }
  if(block){
    stroke(g,6,-12,6,12,-13,5*block,fire,white);
    if(!small)chips(g,10,0,t*4,block);
  }
  g.restore();g.restore();
}
M.solo.denji={floor:0,delay:.06,span:.88,
  scene:function(g,p){
    var a=p.ripsaw;if(!a||a.cut||a.end!=null||p.t>.35)return;
    var pull=sin(pi*sat(p.t/.3));
    place(g,a.x,a.y+2,a.ang,1);
    stroke(g,2,2,-9-16*pull,-3-6*pull,2,3,ink,edge);
    place(g,-9-16*pull,-3-6*pull,.21,1);
    poly(g,ink,[-3,-7,2,-6,2,6,-3,7]);
    poly(g,fire,[-2,-6,1,-5,1,5,-2,6]);g.restore();g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.ripsaw;if(!a||a.end==null||!live(v,a))return;
    var w=v.vu[a.id],r=M.worn(v,w,'vow');if(!r||r.a!==a)return;
    var x=w.x*16+8,y=w.y*16+6,k=ramp(t*1.63),small=M.compact(v);

    for(var s=-1;s<=1;s+=2){
      place(g,x,y,a.ang+s*(.71-k*.56),small?.73:1);g.scale(1,s);
      var reach=(1-k)*Math.hypot(a.x+a.len*Math.cos(a.ang)-x,a.y+a.len*sin(a.ang)-y),dy=24-10*k;
      stroke(g,reach+20,-dy-19*(1-k),-20,-dy,22+15*k,10,red,gold);
      stroke(g,reach+15,-dy-18*(1-k),-14,-dy,18+13*k,4,fire,white);
      for(var i=0;i<4;i++){
        place(g,0,0,i*.48-.41,1);
        var b=-24+(k*11)-3*sin(pi*t);
        poly(g,ink,[-4,b+3,-4,b-2,4,b-7,4,b+2]);
        poly(g,i%2?fire:gold,[-3,b+2,-3,b-1,3,b-5,3,b+1]);
        poly(g,white,[-3,b-1,3,b-5,2,b-3]);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#130f2a',iron='#343253',navy='#253663',steel='#6993bc',ice='#85eeff',ivory='#fffad9';
var red='#f44532',wine='#8c1e2e',bronze='#9f4b21',gold='#ffa71e',sun='#fff371',mist='#d7fcff';
function read(c,ev,i){
  var v=c.V,a=c.keel,e=ev[i],b={at:v.gclk,j:e.i,hits:[],push:[]};
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+13;a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(!e.last)continue;
      if(h.t==='cleanse')a.free.push(h.id);
      if(h.t==='buff'&&(h.s==='atk'||h.s==='def')){
        var atk=h.s==='atk',r=M.bestow(c,ev,i,h.s,atk?lance:shield);
        if(r)a.parts.push({id:h.id,slot:atk?'rally':'plate'});
      }
      continue;
    }
    if(w.u.veil||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.x*16+8,y:w.y*16+13,tx:h.x*16+8,ty:h.y*16+13});
  }
  if(e.last&&a.parts.length)c.sfx('shieldUp');
  if(e.t!=='beat'||!b.hits.length)return;
  if(!c.calm){
    c.pose('sink',e.last?.25:.13,e.last?5:2.2);
    a.pose=c.v&&c.v.skp;
  }
  if(e.last){
    c.boom('quakeHit').sfx('slam').shake(a.big?.45:.32).stop(a.big?.09:.07);
    if(!c.calm)c.light(e.from[0],e.from[1],a.big?56:41,sun,.82,.39);
  }else c.sfx('slam').shake(a.big?.22:.14);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('spartacus',big),{guest:'spartacus',tier:big?5:4,own:1,
    motion:big?'공성추 둘을 내려찍고 장갑과 갑옷 나누기':'공성추로 쳐내고 동료에게 장갑 나누기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(gold).dim(c.e.dur+.32).sfx('press');
      var a=M.bindCast(c,'keel',read,{big:big,x:c.ux*16+8,y:c.uy*16+13,s:c.u.face<0?-1:1,
        taps:[],parts:[],free:[],beats:c.S.beats});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('keelForge',{a:a,dur:c.e.dur+1.2});
        c.fx('keelSteel',{a:a,dur:c.e.dur+.78});
      }
    },cancel:function(c){
      if(c.v&&c.v.skp===c.keel.pose)c.v.skp=null;
      M.cancelCast(c);
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function bolt(g,x,y,z,big){
  oval(g,x,y,z,z,ink);oval(g,x,y,z*.76,z*.76,big?ice:gold);oval(g,x,y,z*.48,z*.48,iron);
  box(g,ivory,x-z*.42,y-z*.1,z*.84,z*.2);
}

function bit(g,big,small){
  poly(g,ink,[-16,-8,-4,-12,0,-9,8,-10,17,0,8,10,0,9,-4,12,-16,8,-12,0]);
  poly(g,bronze,[-13,-7,-5,-10,0,-7,7,-8,14,0,7,8,0,7,-5,10,-13,7,-10,0]);
  poly(g,gold,[-13,-7,-5,-10,0,-7,7,-8,14,0,-10,0]);
  poly(g,sun,[-10,-6,-4,-9,1,-6,7,-7,14,0,5,-4,-2,-3]);
  poly(g,ink,[-9,-5,-4,-5,7,0,-4,5,-9,5,-3,0]);
  poly(g,big?ice:red,[-6,-4,4,0,-6,4,-1,0]);
  if(!small){
    poly(g,ivory,[2,-3,8,-6,15,0,7,-3]);
    bolt(g,-8,-6,1.75,big);bolt(g,-8,6,1.75,big);
  }
}
function plate(g,big,small){
  poly(g,ink,[-9,0,-5,-8,2,-10,10,-7,29,0,17,5,1,9,-6,7]);
  poly(g,big?steel:wine,[-7,0,-4,-6,2,-8,10,-5,25,0,1,7,-5,6]);
  poly(g,big?navy:red,[-5,1,1,-6,12,-4,22,0,2,5]);
  poly(g,big?ice:gold,[-5,-3,2,-8,10,-5,25,0,9,-2,2,-5]);
  poly(g,ivory,[2,-8,15,-4,3,-6,-2,-4]);
  poly(g,gold,[-3,0,8,-1,17,0,4,2]);
  if(!small)bolt(g,0,0,4,big);
}
function walk(v,step){return v.calmN?0:step===1?1:step===2?-1:0;}
function fit(a,w,v){
  return v.calmN?1:.28+.72*out((v.gclk-a.end.at)/.44);
}

function lance(g,a,w,v,front,name,pose,step){
  var leg=walk(v,step),l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):.17*leg;
  var d=3+leg*.7+k*(a.big?8:6),s=fit(a,w,v);
  place(g,2.7,-4.6+leg*.6,-.24+turn+.24*k,s);
  box(g,ink,-2,-1.65,d+2,3.3);box(g,steel,-1,-.7,d+1,1.4);
  if(k>.1&&!M.compact(v)){
    stroke(g,d+4,-1.3,-3-3*k,-2,-3,2*k,gold,sun);
    stroke(g,d+4,1.3,-3-3*k,2,3,2*k,red,gold);
  }
  place(g,d,0,0,(a.big?.33:.28)*(1+.24*k));
  bit(g,a.big,true);g.restore();g.restore();
  place(g,2+leg*1.75+k,-.8-Math.max(0,-leg),0,s);
  poly(g,ink,[-2,-1,1,-1.5,3,0,2,1,-2,1]);box(g,gold,-1,-.5,3,1);g.restore();
}
function shield(g,a,w,v,front,name,pose,step){
  var leg=walk(v,step),k=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-3.1+leg*.46,-6.2+leg*.4,pi,fit(a,w,v));
  for(var i=0;i<2;i++){
    place(g,0,1.6-i*2.5,.71-i*.84+.15*leg-k*.44,(.31-.05*i)*(1+.25*k));
    plate(g,true,true);g.restore();
  }
  g.restore();
}

function ram(g,big,t,k,small){
  var d=21+10*t-3*k,trim=big?ice:gold;
  box(g,ink,0,-7,d+4,14);box(g,steel,2,-5,d,10);
  box(g,navy,1,1,d-2,4);box(g,ivory,3,-5,d-4,1.5);
  for(var i=0;i<3;i++){
    var x=i*(4+t*2);
    box(g,ink,x,-8,4,16);box(g,trim,x+1,-6,2,12);
  }
  place(g,d,0,0,big?1.24:1.09);bit(g,big,small);g.restore();
  bolt(g,0,0,9,big);
}
function frame(g,a,t,d,k,small,still){
  var big=a.big,beats=a.beats,b=a.taps[a.taps.length-1],j=b?b.j:0;
  if(!a.end&&j+1<beats.length&&t>=beats[j])j++;
  var f=ramp((t-(beats[j-1]||0))/(beats[j]-(beats[j-1]||0)));
  var open=still?1:out((t+.035)/.23),retire=still?0:ramp((d-.05)/.43);
  place(g,0,-7,0,(.45+.55*open)*(1-.36*retire));
  var rise=still?1:ramp((t-.03)/.26),lean=still?0:sin(f*pi);
  if(rise>0){
    place(g,0,27+26*(1-rise)+3*k,.06*a.s*lean,.54*rise);
    g.beginPath();g.rect(-62,-160,124,116);g.clip();
    D.ultfx.ramBody(g,lean>.62);
    g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var both=j===beats.length-1,side=s*a.s,lead=side===(j%2?1:-1);
    var drop=still?.48:a.end?1:both||lead?ramp((f-.22)*1.4):j?1-ramp(f*1.65):0;
    var n=big?4:2;
    place(g,0,0,0,1);g.scale(s,1);
    for(var i=n-1;i>=0;i--){
      var angle=-1.16+i*.34+(1-open)*1.46+.09*drop+.4*retire;
      place(g,9+i*4,-17+i*2,angle,(1.48-i*.09)*(1-retire));
      plate(g,big,small);g.restore();
    }
    var elbow=22+drop*8,ey=-22+drop*4;
    poly(g,ink,[0,-19,elbow,-31,elbow+6,ey+4,7,5,0,1]);
    poly(g,big?navy:wine,[2,-17,elbow,-28,elbow+3,ey+2,6,2,2,1]);
    poly(g,big?ice:gold,[2,-17,elbow,-28,elbow+3,-25,7,-16]);
    if(!small&&drop>.12&&!retire)
      stroke(g,elbow+18,ey-28,elbow+31,ey+30*drop,16,9,trimColor(big),ivory);
    place(g,elbow,ey,-1.08+2*drop+.12*k,big?1:.86);
    ram(g,big,drop,k,small);g.restore();g.restore();
  }
  place(g,0,-16,k*.32,1);bolt(g,0,0,11,big);g.restore();
  g.restore();
}
function trimColor(big){return big?ice:gold;}
function active(v,a){
  var w=v.vu[a.id];return !v.sim.result&&!a.cut&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}

function ground(g,a,d,small,still){
  var b=a.end,f=still?.85:out((d+.04)/.4);
  if(b.hits.length){
    place(g,a.x,a.y,0,f*(a.big?1:.82));g.scale(1,.56);
    for(var i=0;i<14;i++){
      place(g,0,0,2*pi*i/14,1-i%3*.12);
      poly(g,ink,[7,0,28,-7,36,-3,73,-6,48,1,32,3,26,-2]);
      poly(g,bronze,[27,-6,36,-2,66,-5,32,1]);
      if(!small){
        poly(g,gold,[11,-1,28,-6,34,-2,57,-4,33,0,28,-4]);
        place(g,53,0,d*4,1-ramp(d*2));
        poly(g,ink,[-4,0,-1,-7,5,-2,6,5]);poly(g,steel,[-3,0,-1,-5,5,-1]);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
  for(i=0;i<b.push.length;i++){
    var z=b.push[i],dx=z.tx-z.x,dy=z.ty-z.y,dist=Math.hypot(dx,dy)*(still?1:out((d+.01)/.16));
    place(g,z.x,z.y,Math.atan2(dy,dx),1);
    poly(g,iron,[0,0,dist,-5,dist-3,0,dist,5]);
    poly(g,trimColor(a.big),[0,0,dist,-3,dist-5,0,dist,3]);g.restore();
  }
}
function distribute(g,a,v,d,small){
  var t=ramp((d+.025)/.46);
  for(var i=0;i<a.parts.length;i++){
    var q=a.parts[i],w=v.vu[q.id],r=w&&M.worn(v,w,q.slot);
    if(!r||r.a!==a)continue;
    var atk=q.slot==='rally',s=atk?1:-1,dir=(i%2?1:-1)*s;
    var x=a.x+dir*39,y=a.y-(atk?5:32),tx=w.x*16+8+s*(w.u.face<0?-6:6),ty=w.y*16+8;
    var px=x+(tx-x)*t,py=y+(ty-y)*t-58*t*(1-t);
    if(!small)stroke(g,px,py,x,y,9*dir,5*(1-t),atk?gold:ice,ivory);
    place(g,px,py,s*(1-t)*pi*1.5,.57-.31*t);
    if(atk)bit(g,a.big,true);else plate(g,true,true);g.restore();
  }
}
X.kind('keelForge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!active(v,a))return;
  var b=a.taps[a.taps.length-1],t=v.gclk-a.at,still=v.calmN,small=M.compact(v);
  var d=a.end?v.gclk-a.end.at:0,k=!still&&b?1-ramp((v.gclk-b.at)/.122):0;
  if(d>1.18)return;
  if(a.end){
    g.save();g.globalAlpha*=1-ramp((d-.43)/.74);
    ground(g,a,d,small,still);g.restore();
  }
  if(d<.51){
    place(g,a.x,a.y,0,small?.77:1);g.globalAlpha*=1-ramp((d-.06)/.45);
    frame(g,a,t,d,k,small,still);g.restore();
  }
  if(a.end&&!still&&d<.45)distribute(g,a,v,d,small);
}});
X.kind('keelSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];if(!b||!active(v,a))return;
  var d=v.gclk-b.at,k=v.calmN?.45:out((d+.014)/.17),small=M.compact(v);
  if(d<.24){
    g.save();g.globalAlpha*=1-ramp(d/.24);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i];
      place(g,h.x,h.y,Math.atan2(h.y-a.y+6,h.x-a.x),a.end?1.17:.78);
      poly(g,ink,[1,0,9,-5,7,-2,9+9*k,0,7,2,9,5]);
      poly(g,trimColor(a.big),[1,0,8,-4,6,-1,8+7*k,0,6,1,8,4]);
      poly(g,ivory,[0,0,8+k*4,-1,8,1]);g.restore();
    }
    g.restore();
  }
  if(!a.end||d>.66)return;
  for(i=0;i<a.free.length;i++){
    var w=v.vu[a.free[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    for(var s=-1;s<=1;s+=2){
      var u=v.calmN?.4:ramp(d/.64);
      place(g,w.x*16+8+s*(5+u*6),w.y*16+8-u*10,-s*u,small?.65:1);
      g.globalAlpha*=1-u;g.scale(s,1);
      poly(g,mist,[0,-4,4,-1,4,1,0,4,2,0]);g.restore();
    }
  }
}});
M.solo.spartacus={floor:1,delay:.18,span:.88,
  scene:function(g,p){
    var a=p.keel;if(!a||a.cut||a.end)return;
    var u=out(p.t/.27);
    if(u===1)return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y,0,u);g.scale(s,1);g.globalAlpha*=1-u*u;
      poly(g,gold,[0,-3,21,-32,26,-24,46,-39,48,-29,81,-47,44,-23,43,-31,23,-16,21,-23]);
      poly(g,ivory,[2,-6,21,-29,25,-22,45,-36,23,-18,21,-25]);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.keel;if(!a||a.cut||!a.end||v.sim.result)return;
    for(var i=0;i<a.parts.length;i++){
      var z=a.parts[i],w=v.vu[z.id],r=w&&M.worn(v,w,z.slot);if(!r||r.a!==a)continue;
      var s=z.slot==='plate'?-1:1,x=w.x*16+8,y=w.y*16+11,h=sin(pi*t);
      place(g,x,y,0,1);g.scale(s*(w.u.face<0?-1:1),1);
      for(var j=0;j<3;j++){
        place(g,4,-1-j*3,-.14-j*.38,1.03*h*(1-j*.18));
        plate(g,s<0,true);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#28122d',wine='#830e3c',red='#e42042',pink='#ff8597',cream='#fff9e5';
var amber='#cb661d',gold='#ffca51',light='#fff1a0',mint='#a6fff6';
function read(c,events,i){
  var a=c.waltz,v=c.V,e=events[i],b={at:v.gclk,heals:[]},before=a.party.length;
  a.beats.push(b);
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='buff'&&M.bestow(c,events,i,'atk',heels)){
      a.given=v.gclk;a.party.push(h.id);
    }
    if(h.t!=='heal'||h.v<=0||h.drain)continue;
    var w=v.vu[h.id];if(!w||w.u.side!==c.u.side||w.u.veil)continue;
    b.heals.push(h.id);
  }
  if(a.party.length>before)c.boom(a.big?'buff':'shout').light(c.ux,c.uy-2,46,gold,.6,.75);
  if(b.heals.length)c.sfx('heal');
  if(e.last){
    a.end=b.at;
    if(!v.calmN)c.pose(a.big?'hop':'back',.28,a.big?4:2.5);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('peggy',big),{tier:big?5:4,guest:'peggy',own:1,
    motion:big?'무도회에서 발을 맞춰 두 번 회복하기':'붉은 모자를 들고 행진하기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(gold).dim(big?1.87:1.39).sfx('buff');
      var a=M.bindCast(c,'waltz',read,{big:big,party:[],beats:[]});
      c.fx('heelStage',{a:a,dur:big?2.2:1.82});
      c.fx('heelSteps',{a:a,dur:big?1.92:1.64});
    },cancel:M.cancelCast
  });
});

function bow(g,x,y,q,k,big){
  place(g,x,y,q,k);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    poly(g,ink,[0,0,5,-4,8,-4,8,2,5,3]);
    poly(g,big?gold:red,[0,0,5,-3,7,-3,7,1,5,2]);
    poly(g,big?cream:pink,[0,0,5,-3,7,-3,6,-1]);
    poly(g,wine,[1,0,5,-1,6,1]);g.restore();
  }
  oval(g,0,0,2.6,2.6,ink);oval(g,0,0,2,2,big?red:gold);oval(g,-.5,-.7,.9,.7,cream);
  g.restore();
}
function heels(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,kick=l?sin(pi*l.t):0;
  var stride=still?0:step===1?1:step===2?-1:0,t=still?0:v.gclk-a.given;
  var rise=still?1:.45+.55*out(t/.22),fly=kick*6+(stride?2:0),wave=sin(t*6)*.44;
  place(g,0,-1.3,0,rise);
  for(var j=-1;j<=1;j+=2){
    var x=j*(1.68+1.18*stride+1.25*kick),y=-Math.max(0,j*stride)*1.1;
    poly(g,ink,[x-1.9,y-1.6,x+1.2,y-1.4,x+2.7,y,x+2.4,y+1,x-1.8,y+1]);
    poly(g,a.big?red:wine,[x-1.5,y-1.1,x+.9,y-1,x+2.3,y+.45,x-1.4,y+.5]);
    poly(g,gold,[x-1.5,y+.5,x+2.2,y+.2,x+2.3,y+.95,x-1.5,y+.99]);
    if(j<0){
      var end=-8.3-fly,top=-2-stride*2-kick*5+wave;
      stroke(g,x,y,end,top,3.5+2*kick,2.9,wine,red);
      if(a.big)stroke(g,x,y,end+1,top-2,-1.9,1.8,amber,gold);
      bow(g,x-1,y-.94,.28*stride+.55*kick,.51,a.big);
    }
  }
  if(kick&&!M.compact(v)){
    var r=kick*(a.big?15:11);
    stroke(g,-r,0,r,-1,7,2.4,red,gold);
    B.spark(g,r,-1,3.6*kick,cream,1);
  }
  g.restore();
}
function caster(a,v){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w;
}

function print(g,x,y,q,k,j,col){
  place(g,x,y,q,k);g.scale(j,1);
  oval(g,0,4,2.2,2.1,ink);oval(g,0,4,1.6,1.6,col);
  poly(g,ink,[-2,2,-3.4,-3,-2.4,-7,1,-8,3,-6,3,-2,1,2]);
  poly(g,col,[-1.5,1,-2.6,-3,-1.9,-6,1,-7,2.3,-5,2,-2,1,1]);
  poly(g,cream,[-2.6,-3,-1.9,-6,1,-7,-.7,-5]);g.restore();
}

function floor(g,k,big,small){
  place(g,0,6,0,k);g.scale(1,.55);
  var r=big?53:41;
  oval(g,0,0,r+1,r+1,wine);oval(g,0,0,r,r,gold);oval(g,0,0,r-1.4,r-1.4,ink);
  if(!small){
    g.save();g.beginPath();g.arc(0,0,r-3,0,tau);g.clip();
    g.rotate(pi*.25);
    for(var i=-4;i<4;i++)for(var j=-4;j<4;j++){
      g.fillStyle=(i+j)%2?(big?'#772548':'#a77347'):(big?'#ac455d':'#d1a768');
      g.fillRect(i*14,j*14,13.55,13.55);
    }
    g.restore();
  }
  for(var z=0;z<12;z++){
    g.rotate(pi/6);
    poly(g,z%2?amber:light,[r-6,0,r-2,-1.5,r+2,0,r-2,1.5]);
  }
  g.restore();
}

function lamps(g,t,k){
  for(var i=-1;i<=1;i+=2){
    place(g,57*i,4,0,k);g.scale(i,1);
    poly(g,ink,[-12,2,12,2,4,-5,2,-32,-2,-32,-4,-5]);
    poly(g,amber,[-9,1,9,1,3,-5,1.7,-34,-1.7,-34,-3,-5]);
    poly(g,light,[-9,1,1,0,0,-30,-1,-30,-2,-4]);
    for(var j=-1;j<=1;j++){
      var x=j*8,y=-34+j*j*6-sin(t*5+j);
      if(j)stroke(g,0,-18,x,y,8*j,4,amber,gold);
      poly(g,gold,[x-3,y,x+3,y,x+1,y+5,x-1,y+5]);
      g.fillStyle=cream;g.fillRect(x-1.5,y-7,3,7);
      B.glow(g,x,y-8,10,gold,.7);
      poly(g,gold,[x-2,y-8,x+sin(t*6+j)-2*ramp((t-.44)/.23),y-14,x+2,y-8,x,y-6]);
      oval(g,x,y-8,1,2,cream);
    }
    bow(g,0,-14,.16,.93,false);g.restore();
  }
}
X.kind('heelStage',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=still?.6:v.gclk-a.at;
  var up=.19+.81*out(t/.43),down=ramp((t-p.dur+.48)/.48),k=up*(1-.55*down);
  place(g,w.x*16+8,w.y*16+8,0,1);
  g.globalAlpha*=1-down;
  if(a.big&&!small)lamps(g,t,k);
  floor(g,k,a.big,small);
  var phase=still?.55:sat(t/p.dur);
  place(g,0,-17,0,a.big?.8:.98);
  X.KINDS.pg_hat.draw(g,{m:a.big},phase,time,v,0,0);g.restore();

  for(var i=0;i<(small?4:10);i++){
    var b=t-.09*i,h=out(b/.14)*(1-ramp((b-.61)/.5));
    if(h<=0)continue;
    var j=i%2?-1:1,q=i*.56;
    if(a.big)print(g,cos(q)*46,6+sin(q)*23,q+1.57,h,j,j<0?gold:pink);
    else print(g,-29+i*6.4,17+3.1*j,pi*.5,.77*h,j,light);
  }
  g.restore();
}});
X.kind('heelSteps',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var small=M.compact(v),still=v.calmN;
  for(var i=0;i<a.party.length;i++){
    var o=v.vu[a.party[i]];
    if(!o||!o.rally||o.rally.a!==a||!M.worn(v,o,'rally')||!v.onScreen(o.x,o.y))continue;
    var t=still?.46:(v.gclk-a.given-i*.041)/1.26;if(t<=0||t>=1)continue;
    var x=o.x*16+8,y=o.y*16+12,k=out(t*4),angle=t*tau;
    place(g,x,y,0,k);g.globalAlpha*=1-ramp((t-.58)/.42);
    if(a.big){
      for(var j=-1;j<=1;j+=2){
        var u=cos(angle)*j*12,d=sin(angle)*j*4;
        stroke(g,u,d,0,2,-j*6,2.5,wine,pink);
        if(!small)bow(g,u,d,.2*j,.46,true);
      }
    }else{
      for(var s=-1;s<=1;s+=2){
        place(g,9*s,-1-out(t)*12,0,.65);
        poly(g,gold,[-4,0,0,-6,4,0,0,-2]);g.restore();
      }
    }
    g.restore();
  }
  for(i=0;i<a.beats.length;i++){
    var b=a.beats[i],h=still?.47:(v.gclk-b.at)/.61;
    if(h<0||h>=1)continue;
    for(var r=0;r<b.heals.length;r++){
      var m=v.vu[b.heals[r]];if(!m||m.gone||m.u.dead||m.u.veil||!v.onScreen(m.x,m.y))continue;
      var dx=(i?1:-1)*(7+sin(h*pi)*5);
      place(g,m.x*16+8,m.y*16+12,0,1);g.globalAlpha*=1-h*h;
      stroke(g,0,0,dx,-16*h,-dx,3,red,mint);B.spark(g,dx,-16*h,5,mint,1);g.restore();
    }
  }
}});
M.solo.peggy={floor:0,delay:.08,span:1.25,
  scene:function(g,p){
    var a=p.waltz;if(!a||a.cut||p.tail>=1||a.given!=null&&p.h>.6)return;
    for(var j=-1;j<=1;j+=2){
      var x=j*(8+4*out(p.h)),y=3-5*sin(p.h*pi);
      bow(g,p.x+x,p.y+y,.3*j,.63,p.aw);
    }
  },
  draw:function(g,p,t,v){
    var a=p.waltz;if(!a||a.end==null||!caster(a,v))return;
    var small=M.compact(v);
    for(var i=0;i<Math.min(a.party.length,small?2:6);i++){
      var o=v.vu[a.party[i]];if(!o||!o.rally||o.rally.a!==a||!M.worn(v,o,'rally'))continue;
      var u=ramp((t-i*.04)/.79),j=i%2?-1:1;
      var x=p.x+j*56+(o.x*16+8-p.x-j*56)*u,y=p.y+4+(o.y*16+8-p.y)*u+sin(u*pi)*23;
      stroke(g,x-10*j,y+4,x,y,-4*j,2.5,wine,red);
      bow(g,x,y,-j*u*pi,.87-.43*u,true);B.spark(g,x,y,3.4,cream,.87);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,sat=D.stellar.brush.sat,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#131e4c',deep='#253798',lake='#175bdc',blue='#17b5ff',sky='#8cefff',white='#f8ffff',
    iris='#9573ff',mint='#54ffc5',pine='#117d85';
function read(c,ev,i){
  var a=c.iceBrake,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.count++;a.strike=b;
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(a.big&&e.last&&h.t==='heal'&&h.v>0&&!h.drain&&!w.u.dead)a.cooled.push(h.id);
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0)b.hits.push(h.id);
    if(e.last&&h.t==='buff'&&h.s==='atk'&&h.p<0&&!w.u.dead&&w.u.buffs.atk&&
       w.u.buffs.atk.p===h.p&&M.lastBuff(ev,i)){
      M.clasp(c,w,'buffs','atk',frost);
      a.bound.push(h.id);
    }
  }
  if(a.cooled.length)c.sfx('heal');
  if(!b.hits.length)return;
  if(e.last){
    c.boom('iceBreak').shake(a.big?.41:.27).stop(a.big?.075:.05);
    if(!c.calm)c.light(c.cx,c.cy,43,sky,.7,.38);
  }else if(e.t==='beat')c.sfx('freeze').shake(.1);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hitsugaya',big),{tier:big?5:4,guest:'hitsugaya',own:1,
    motion:big?'얼음으로 베고 조각을 동료에게 보내기':'적의 무기에 서리를 입히는 얼음 칼날',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.8:.46).castPose(sky).sfx('freeze');
      var a=M.bindCast(c,'iceBrake',read,{big:big,plan:M.beatTimes(c.S),count:0,cooled:[],bound:[],
        tiles:c.tiles,x:c.cx*16+8,y:c.cy*16+8,sign:c.dx<0?-1:1,span:c.e.dur});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        a.path=D.ultfx.icePath(c,a);a.ox=c.ux*16+8;a.oy=c.uy*16+8;
        c.fx('iceAxle',{a:a,r:59,dur:a.span+1.1});
        c.fx('iceSweep',{a:a,dur:a.span+.81});
      }
    },cancel:M.cancelCast
  });
});
function live(v,a){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
function flake(g,x,y,s,r,col){
  place(g,x,y,r,s);
  poly(g,col,[0,-6,1,-1,4,0,1,1,0,6,-1,1,-4,0,-1,-1]);
  g.restore();
}

function blade(g,x,y,r,z,big,small){
  place(g,x,y,r,z);
  poly(g,ink,[-4,4,-8,-3,-4,-15,-7,-20,1,-38,13,-50,9,-28,12,-31,9,-13,4,-4,5,2,0,8]);
  poly(g,big?iris:lake,[-3,3,-6,-3,-2,-16,-5,-20,2,-37,11,-46,6,-23,10,-28,7,-13,2,-4,3,1,0,6]);
  poly(g,blue,[-5,-3,-2,-16,-5,-20,2,-37,11,-46,2,-27,2,-14,0,2]);
  poly(g,sky,[-6,-3,-2,-16,-5,-20,2,-37,11,-46,-1,-20,1,-17]);
  poly(g,white,[-6,-3,-2,-16,-5,-20,2,-37,11,-46,4,-35,-3,-20,0,-17]);
  poly(g,white,[1,-7,5,-22,10,-28,7,-17,6,-20]);
  poly(g,sky,[-2,2,0,-6,3,-2,0,6]);
  if(!small){
    poly(g,big?mint:white,[-2,-13,1,-17,3,-13,-1,-8]);
    poly(g,deep,[2,-25,7,-37,4,-24,2,-20]);
    flake(g,-3,-20,.95,.28,white);
  }
  g.restore();
}

X.kind('iceAxle',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,age=a.end?v.gclk-a.end.at:0;
  if(age>1)return;
  var t=still?.45:sat((v.gclk-a.at)/a.span),open=still?1:out(t*4),
      q=still?0:ramp(age/.75),z=(small?.58:a.big?1.04:.74)*(.34+.66*open);
  var n=a.big?6:4,spin=still?0:t*.8+.15*a.count+q*.55;
  if(a.path&&!small&&t<.89){
    g.save();
    if(a.big)D.ultfx.iceWings(g,a.path,t/.89,v,a.ox,a.oy);
    D.ultfx.iceDragon(g,a.path,t/.89,v);
    g.restore();
  }

  if(a.end&&a.big&&a.end.hits.length&&!small&&age>.14&&age<.95){
    g.save();
    D.ultfx.iceBloom(g,p,(age-.14)/.81,a.x,a.y);
    g.restore();
  }
  if(!small)z*=.22+.78*ramp((t-.56)/.35);
  place(g,a.x,a.y-1,0,z);g.scale(a.sign,.73);
  g.globalAlpha*=1-ramp((age-.17)/(a.big&&!small?.31:.69));
  for(var i=0;i<n;i++){
    var r=spin+2*pi*i/n;
    place(g,0,0,r,1);g.scale(i%2?-1:1,1);
    blade(g,0,-8-17*q,.28*(1-open)+q,.72+.22*sin(pi*t)+q*.21,a.big,small);
    if(!small)stroke(g,-10,-11,-17,-46-17*q,-11,3.8,a.big?iris:lake,sky);
    g.restore();
  }
  g.restore();
}});
function slash(g,x,y,sign,t,size,big,small){
  place(g,x,y,0,size);
  g.scale(sign,1);g.rotate(-.45+.88*t);
  var m=1-ramp((t-.35)/.65);
  g.globalAlpha*=m;
  stroke(g,-11,12,11,-11,6,7,big?iris:lake,sky);
  stroke(g,-12,13,12,-12,4,3,blue,white);
  if(!small){
    flake(g,3,-2,1.2-t*.45,.23,white);
    for(var i=0;i<3;i++){
      var d=(8+8*t)*(i-1),y0=-6-(i%2?17:8)*t+9*t*t;
      place(g,d,y0,i+t*3,1);
      poly(g,sky,[-1,2,-2,-2,1,-6,2,1]);
      poly(g,white,[-1,2,-2,-2,1,-6]);g.restore();
    }
  }
  g.restore();
}
X.kind('iceSweep',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,b=a.strike,clock=v.gclk-a.at;

  if(!a.end){
    var prev=a.count?a.plan[a.count-1]:0,next=a.plan[a.count];
    var q=still?.53:ramp((clock-prev)/(next-prev)),s=still?1:a.count%2?-1:1;
    for(var i=0;i<a.tiles.length;i++){
      var c=a.tiles[i],x=c[0]*16+8,y=c[1]*16+8;
      var k=i%2?-s:s,t=1-q;
      place(g,x,y,0,small?.47:a.big?.76:.63);g.scale(k,1);
      stroke(g,-25*t-9,-24*t-11,-10*t,-6*t,1.7,5,blue,white);
      if(!small)flake(g,-25*t-9,-24*t-11,.88,t,white);
      g.restore();
    }
  }
  if(!b)return;
  var elapsed=v.gclk-b.at,h=still?.47:sat(elapsed/(a.end?.44:.205));
  if(h>=1)return;
  for(var j=0;j<b.hits.length;j++){
    var w=v.vu[b.hits[j]];if(!w||w.gone||w.u.veil)continue;
    slash(g,w.x*16+8,w.y*16+7,still?1:(j+a.count)%2?-1:1,h,small?.5:a.end?1.06:.77,a.big,small);
  }
}});

function frost(g,a,w,v){
  var still=v.calmN,small=M.compact(v),l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var step=!still&&w.t<1?sin(pi*w.t):0,turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var remain=sat(w.u.buffs.atk.t/(a.big?10:9)),chill=a.big?iris:blue;
  var hit=still||!w.hit?0:1-ramp(w.hit.t*2);
  place(g,-4,0,.12+.46*step,.76+remain*.31);
  poly(g,ink,[3,0,-5,1,-8,-4,-4,-3,-3,-7]);
  poly(g,chill,[2,-1,-4,0,-6,-3,-3,-2,-3,-5]);
  poly(g,white,[2,-1,-3,-2,-3,-5]);g.restore();
  if(step&&!small){
    stroke(g,-5,1,-11-8*step,0,2,3,blue,white);
    flake(g,-13,1-3*step,.75*step,.32,sky);
  }
  place(g,0,-5,turn,1);
  var d=7+7*h,dy=1+step-3*h;
  if(h)stroke(g,2,1,d+5,dy,-1,4,chill,white);
  place(g,d,dy,.23-.63*h,.7+remain*.32+.2*hit+.27*h);
  poly(g,ink,[-5,1,-4,-4,1,-7,5,-4,5,0,2,5,0,1,-3,6]);
  poly(g,chill,[-4,1,-3,-4,1,-6,4,-3,4,0,2,3,0,0,-3,4]);
  poly(g,sky,[-4,1,-3,-4,1,-6,4,-3,0,-2,-3,4]);
  poly(g,white,[-3,-4,1,-6,4,-3,1,-4,0,-2,-1,-4]);
  if(a.big&&remain>.38)blade(g,2,-1,.83,.21,true,true);
  if(!small)flake(g,1,-1,.55+.33*hit+.55*h,.25,white);
  g.restore();g.restore();
}
M.solo.hitsugaya={floor:0,delay:.09,span:1.03,
  scene:function(g,p){
    var a=p.iceBrake;if(!a||a.cut||a.end)return;
    var k=sin(pi*p.h);
    place(g,p.x,p.y+3,0,.56+.36*k);g.scale(a.sign,1);
    stroke(g,-7,1,-17,-34,-11,5,blue,white);
    blade(g,-9,2,.55-1.54*k,.75,a.big,true);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.iceBrake;if(!a||!a.end||!live(v,a))return;
    var small=M.compact(v),i,w;
    for(i=0;i<a.bound.length;i++){
      w=v.vu[a.bound[i]];
      var r=w&&M.worn(v,w,'smudge');if(!r||r.a!==a)continue;
      var q=sin(pi*sat(t*1.54));if(q<.01)continue;
      for(var s=-1;s<=1;s+=2)blade(g,w.x*16+8+s*6,w.y*16+14,s*(.22+.71*q),q*(small?.25:.52),true,true);
    }
    for(i=0;i<a.cooled.length;i++){
      w=v.vu[a.cooled[i]];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      var x=w.x*16+8,y=w.y*16+7,u=ramp((t-.035*(i%4))/.52),h=sin(pi*u);
      var dx=a.x+(x-a.x)*u,dy=a.y+(y-a.y)*u-19*h;
      if(u<1){
        stroke(g,dx,dy,dx+10*a.sign,dy-4,4,5,pine,mint);
        flake(g,dx,dy,1.4,u*pi,white);
      }else{
        place(g,x,y,0,.68+out((t-.52)*2)*.67);
        stroke(g,-12,2,12,2,13,5,pine,mint);
        stroke(g,-10,-2,10,-2,12,3,mint,white);
        flake(g,-10,-3,1,.18,white);g.restore();
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#14182a',slate='#373851',ash='#746775',rim='#ccaa87',sand='#ffe5a1',
  deep='#12535d',jade='#30cf93',mint='#acff92',white='#f4ffe1';

function stone(g,bright,small){
  poly(g,ink,[-10,3,-8,-6,-4,-7,-2,-12,6,-10,10,-4,8,3,3,7,-5,6]);
  poly(g,slate,[-8,3,-7,-5,-1,-8,5,-9,8,-3,6,3,2,5,-4,5]);
  poly(g,ash,[-8,2,-7,-5,-3,-6,-1,-10,5,-9,1,-4,3,-2,-5,0]);
  poly(g,rim,[-7,-4,-3,-7,-1,-10,5,-9,0,-7,-2,-5]);
  poly(g,sand,[-2,-8,-1,-10,5,-9,0,-8]);
  poly(g,deep,[-7,3,-1,-1,1,-5,6,-9,8,-4,6,0,1,2]);
  poly(g,bright?mint:jade,[-7,3,0,-2,1,-5,6,-9,4,-3,0,1]);
  poly(g,bright?white:mint,[-5,2,1,-3,2,-5,6,-9,2,-2]);
  if(!small){
    poly(g,ash,[7,-4,6,2,2,4,4,0]);
    poly(g,rim,[-8,2,-5,-1,-4,-1,-6,2]);
    poly(g,ink,[-4,-7,-1,-4,-5,-5]);
  }
}
function chip(g,big,flash){
  poly(g,ink,[-5,1,-2,-4,5,-7,14,-3,8,5,0,5]);
  poly(g,slate,[-3,1,-1,-3,5,-5,12,-3,7,3,0,3]);
  poly(g,rim,[-2,0,0,-3,5,-6,12,-3,5,-4,2,-1]);
  poly(g,flash?white:big?mint:jade,[0,2,4,-2,12,-3,7,1]);
  poly(g,flash?sand:white,[4,-1,6,-2,12,-3,7,-1]);
}
function keep(a,w,v){return a.guard===w.u._wDf&&a.guard.t>v.sim.t;}
function dress(g,a,w,v,front,name,pose,step){
  var still=v.calmN,back=a.back,dt=back?v.gclk-back.at:1;
  var hit=dt>=0&&dt<.28,k=hit&&!still?1-ramp(dt/.28):0;
  var q=M.wrist(a,name,pose),l=!still&&w.lunge,push=l?sin(pi*l.t):0;
  var walk=!still&&step?1:0,lift=still?0:sin((v.gclk-a.end)*6)*.4;
  if(!front){

    var sw=walk*.35+push*.6;
    place(g,-4.6-2*walk,-6+lift,.65+sw,q.z*.59);
    g.scale(-1,1);chip(g,a.big,hit);g.restore();
    if(a.big){place(g,-4,-3+lift,.12+sw,q.z*.51);g.scale(-1,1);chip(g,true,hit);g.restore();}
    return;
  }
  var ang=-.86+.42*walk+.9*push+q.angle*.3;
  if(hit&&!still)ang=Math.atan2(back.dy,back.dx*(w.u.face<0?-1:1));
  else if(l)ang+=(Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-ang)*push;
  var size=q.z*(.52+.16*push+.23*k),x=q.x+1+push*2,y=q.y+lift;
  place(g,x,y,ang,size);
  if(a.big){
    place(g,1,5,.66-.45*push-.84*k,.87);
    g.scale(1,-1);chip(g,true,hit);g.restore();
  }
  chip(g,a.big,hit);
  if(push&&!M.compact(v))stroke(g,10,-2,-4,-11,-8,4*push,deep,mint);
  g.restore();
  if(hit&&!still){

    var dx=back.dx*(w.u.face<0?-1:1),dy=back.dy,t=out(dt/.24);
    place(g,0,-6,0,1);
    stroke(g,dx*t*.76,dy*t*.76,dx*(.19+.81*t),dy*(.19+.81*t),-4*k,3.4*k,jade,white);
    g.restore();
  }
}
function read(c,events,i){
  var a=c.shale,v=c.V,e=events[i],b={at:v.gclk,targets:[]};
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.k==='deflect'&&h.id===a.id&&c.u._wDf){
      a.guard=c.u._wDf;
      M.wearWhile(c,keep,dress);
    }
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.type==='reflect'||(!e.ids||e.ids.indexOf(h.id)<0))continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.targets.push({x:w.x*16+8,y:w.y*16+8});
  }
  a.beats.push(b);
  if(e.last)a.end=v.gclk;
  else if(b.targets.length)c.sfx('wind');
}
D.shale={
  start:function(c,big){
    var a=M.bindCast(c,'shale',read,{big:big,beats:[],x:c.ux*16+8,y:c.uy*16+8});
    if(c.on||c.tiles.some(function(r){return c.vis(r[0],r[1]);})){
      c.fx('shaleFloor',{a:a,dur:c.e.dur+.62});
      c.fx('shaleLift',{a:a,dur:c.e.dur+.74});
    }
  },
  rebound:function(v,e){
    var w=v.vu[e.id],target=v.vu[e.tid],r=w&&w.attire;
    if(!r||r.draw!==dress||!target||target.u.veil||!M.worn(v,w))return false;
    r.a.back={at:v.gclk,dx:(target.x-w.x)*16,dy:(target.y-w.y)*16};
    return true;
  }
};

X.kind('shaleFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],t=b?v.gclk-b.at:0;
  if(t>=.55)return;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.22)/.33);
  var r=v.calmN?30:b?18+22*out(t/.29):14;
  var N=a.big?6:4;
  for(var i=0;i<N;i++){
    place(g,0,0,i*pi*2/N+pi/4,1);
    poly(g,ink,[3,0,r*.43,-4,r*.52,-2,r,-5,r*.6,1,r*.46,0,6,2]);
    poly(g,b?mint:jade,[5,0,r*.42,-3,r*.54,-1,r,-5,r*.55,0,r*.47,-1]);
    g.restore();
  }
  g.restore();
}});
X.kind('shaleLift',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],still=v.calmN,small=M.compact(v);
  var dt=b?v.gclk-b.at:0,end=a.end!=null,go=end?(still?.5:ramp(dt/.62)):0;
  if(go>=1||still&&end&&dt>.32)return;
  var N=small?4:(a.big?8:6),jump=still?0:sin(pi*ramp(dt/.48));
  for(var i=0;i<N;i++){
    var angle=i*2*pi/N+.4+(still?0:go*.25),k=i%2?1:-1;
    var r=(a.big?32:23)+4*k+2*n+go*(a.big?33:28);
    var baseline=n?5+3*(n-(end?1:0)):1;
    var rise=still?4:baseline+(end?(19+6*k)*sin(pi*go)-14*go:(k===1?8:5)*jump);
    var x=a.x+cos(angle)*r,y=a.y+sin(angle)*r*.67;
    g.save();g.globalAlpha*=1-ramp((go-.72)/.28);
    if(!small)oval(g,x,y+3,6,2,'#16172677');
    if(!small&&go>.02)stroke(g,a.x+(x-a.x)*.42,a.y-4,x,y-rise,3*k,3,deep,mint);
    place(g,x,y-rise,still?0:angle*.8+k*(jump*.23+go*1.74),(.82+.11*k+(a.big?.12:0))*(1-go*.32));
    stone(g,b&&dt<.16,small);
    g.restore();g.restore();
  }
  if(!b||dt>.24)return;
  for(var j=0;j<b.targets.length;j++){
    var h=b.targets[j],z=still?0:out(dt/.24);
    place(g,h.x,h.y,0,1-z*.49);
    g.globalAlpha*=1-z;
    for(k=-1;k<=1;k+=2)stroke(g,0,3,12*k,-5-9*z,3*k,5,deep,white);
    g.restore();
  }
}});

M.solo.yoda={floor:0,delay:.1,span:.74,
  scene:function(g,p){
    var a=p.shale;if(!a||a.cut||a.end!=null)return;
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+9*i,p.y-6,-1.58+i*(.3+p.pulse*.48),.64);
      chip(g,a.big,false);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.shale;if(!a||!M.visibleCaster(v,a)||!a.guard||!keep(a,v.vu[a.id],v))return;
    var k=ramp(t);
    for(var i=-1;i<=1;i+=2){
      var x=a.x+(p.x-a.x)*k+i*(51-45*k),y=a.y+(p.y-a.y)*k-6-26*sin(pi*k);
      place(g,x,y,-i*2.9*(1-k),1.22-.69*k);g.scale(i,1);
      chip(g,true,k>.7);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,U=D.ultfx;
var poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,tau=pi*2,sin=Math.sin,cos=Math.cos,sat=B.sat;
var ink='#271329',brown='#803924',bronze='#c7712b',gold='#ffbd36',honey='#ffea84',ivory='#fffde7';
var deep='#084654',jade='#31dbcf',wine='#8d1438',fire='#ff5638';

function read(c,events,i){
  var a=c.bell,v=c.V,e=events[i],id=e.ids&&e.ids[0],target=v.vu[id],big=a.big;
  if(!e.last){
    a.open=v.gclk;
    while(++i<events.length){
      var h=events[i];if(M.beatBoundary(h.t))break;
      if(h.id!==a.id)continue;
      if(h.t==='heal'&&h.v>0&&!h.drain)a.healed+=h.v;
      if(h.t==='buff')M.wearEvent(c,events,i,'atk',dress);
    }
    if(c.v&&c.v.attire&&c.v.attire.a===a)c.v.attire.size=size;
    c.boom('holy');
    if(a.healed&&!c.calm){
      c.ring(c.ux,c.uy,24,honey,{dur:.4});
      c.burst(c.ux,c.uy-.4,[gold,honey,ivory],c.lite?4:8,{spd:30,up:40,life:.6,grav:-20});
    }
    return;
  }
  if(!target||target.gone||target.u.veil||target.u.side===c.u.side)return;

  var b=a.end={at:v.gclk,id:id,x:target.x*16+8,y:target.y*16+8,hit:0};
  a.tid=id;a.lx=target.x;a.ly=target.y;
  while(++i<events.length){
    h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hit=h.v;
    if(h.t==='knock'&&!h.pull&&(h.x!==target.tx||h.y!==target.ty))b.push={x:h.x,y:h.y};
  }
  var angle=Math.atan2(target.y-c.uy,target.x-c.ux);
  if(!c.calm)c.lunge(cos(angle),sin(angle));
  c.boom('shieldSlam').shake(big?.45:.28).stop(big?.07:.04).light(target.x,target.y,46,honey,.8,.4);
  if(big){c.flash(honey,.08);c.wash(bronze,.08,.8);}
  if(b.hit&&!c.calm)c.spray(target.x,target.y-.2,[gold,honey,ivory],c.lite?6:12,angle,.6,{spd:130,up:20,life:.5,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sengoku',big),{guest:'sengoku',own:1,tier:big?5:4,
    motion:big?'두 손을 모아 큰 금빛 손바닥으로 내려치기':'청동 손바닥을 펴서 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.62).castPose(gold).sfx('holy').light(c.ux,c.uy,40,gold,.6,.6);
      if(!c.calm)c.pose('rise',.3,big?5:3);
      var a=M.bindCast(c,'bell',read,{big:big,healed:0,dur:c.e.dur,tid:M.castTarget(c),
        ox:c.ux*16+8,oy:c.uy*16+8,lx:c.cx,ly:c.cy,s:c.dx<-.01?-1:1,pose:c.v&&c.v.skp});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('bellGiant',{a:a,dur:a.dur+1.09});
        c.fx('bellPalm',{a:a,dur:a.dur+.88});
      }
    },
    cancel:function(c){
      if(c.v&&c.v.skp===c.bell.pose)c.v.skp=null;
      M.cancelCast(c);
    }
  });
});
function rim(g,x,y,w,h,c,k){
  g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.strokeStyle=c;g.lineWidth=k;g.stroke();
}

function finger(g,x,y,q,h,big,small){
  place(g,x,y,q,1);
  poly(g,ink,[-2.75,2,-2.6,-h+1.8,-1,-h,1,-h,2.5,-h+1.8,2.6,2]);
  poly(g,big?gold:bronze,[-1.93,1,-1.92,-h+2,-1,-h+.9,1,-h+.9,1.76,-h+2,1.76,1]);
  poly(g,big?honey:gold,[-1.9,0,-1.9,-h+2,-1,-h+.88,1,-h+.88,.16,-h*.4]);
  if(!small){
    poly(g,brown,[-2,-h*.42,2,-h*.45,2,-h*.38,-2,-h*.32]);
    poly(g,ivory,[-1.9,-h*.56,-1.9,-h+2,-.9,-h+1.14,.22,-h+1.14,-1,-h+2.8]);
  }
  g.restore();
}
var lengths=[11,15.6,17,15];
function palm(g,big,spread,small){
  var dark=big?wine:deep,light=big?fire:jade,face=big?honey:gold;
  for(var i=0;i<4;i++){
    var j=i-1.5,h=5+(lengths[i]-5)*spread;
    finger(g,j*4.78,-6.2+Math.abs(j)*1.12,j*(.035+.11*spread),h,big,small);
  }
  poly(g,ink,[-10,-5,-5,-7,3,-7,10,-6,10,4,7,12,-6,12,-10,5]);
  poly(g,big?gold:bronze,[-9,-4,-3,-6,9,-5,9,3,6,11,-5,11,-9,5]);
  poly(g,face,[-9,-4,-3,-6,9,-5,6,0,2,4,-9,1]);
  poly(g,brown,[-9,1,0,5,8,3,6,10,-4,10]);
  poly(g,ink,[-9,9,8,9,11,17,-10,17]);
  poly(g,dark,[-8,10,7,10,9,16,-9,16]);
  poly(g,face,[-8,10,7,10,8,12,-8,11.8,-9,15,9,14,9,16,-9,16]);
  finger(g,8,5,.34+.46*spread,7+7*spread,big,small);
  oval(g,0,2,7,7,ink);oval(g,0,2,6,6,face);oval(g,0,2,4.75,4.75,dark);
  poly(g,light,[-4,2,0,-2,4,2,0,6]);poly(g,ivory,[-3,2,0,-2,1,1,0,3]);
  if(!small){
    poly(g,ivory,[-8,-4,1,-5,-3,-3,-8,-2]);
    for(j=-1;j<=1;j++)oval(g,j*5,13,.88,.88,light);
  }
}

function plate(g,big,open){
  for(var i=2;i>=0;i--){
    place(g,-i*1.7,i*(3.1+open),i*.11,1-i*.07);
    poly(g,ink,[-8,4,-10,-1,-5,-7,4,-8,12,-4,15,4,6,1,-3,5]);
    poly(g,i?(big?wine:deep):bronze,[-7,3,-8,-1,-4,-6,4,-7,11,-3,13,2,6,0,-3,4]);
    poly(g,big?gold:i?jade:gold,[-7,-1,-4,-6,4,-7,11,-3,13,2,9,-1,4,-4,-2,-3]);
    poly(g,ivory,[-4,-6,4,-7,9,-4,3,-6]);
    oval(g,2,-1,1.35,1.35,i?honey:ink);
    g.restore();
  }
}
function size(a,w,v){
  return 1+(a.big?.24:.16)*(v.calmN?1:out((v.gclk-a.open+.02)/.32));
}
function dress(g,a,w,v,front,name,pose,step){
  var big=a.big,small=M.compact(v),still=v.calmN,l=!still&&w.lunge;
  var t=still?0:v.gclk-a.open,walk=still?0:step===1?1:step===2?-1:0;
  var k=l?sin(l.t*pi):0,up=still?1:.31+.69*out(t/.22),bob=sin(t*4)*.32;
  var q=M.wrist(a,name,pose),angle=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  if(!front){
    place(g,-1,-7,0,q.z*up);
    if(big){
      rim(g,-1,-1,8,7.5,wine,1.95);rim(g,-1,-1,8,7.5,honey,.78);
      for(var j=-1;j<=1;j+=2){
        place(g,j*7,-1,j*(.32+walk*.12+k*.59),1);g.scale(j,1);
        poly(g,ink,[-2,5,0,-3,3,-8,4,-4,7,-6,3,3]);
        poly(g,gold,[-1,3,0,-2,3,-7,3,-3,6,-5,2,2]);g.restore();
      }
    }
    place(g,-5.6-walk,2+bob+walk*.77,-.2-.48*k,big?.39:.33);
    g.scale(-1,1);plate(g,big,.25+k);g.restore();
    g.restore();return;
  }
  place(g,0,-3,0,q.z*up);
  poly(g,ink,[-5,-2,0,-.6,5,-2,4,2,-4,2]);
  poly(g,big?gold:jade,[-4.5,-1.4,0,0,4.5,-1.4,4,0,0,1,-4,0]);g.restore();
  place(g,q.x,q.y,angle*k+.12*walk,up*q.z);
  var d=3+1.1*walk+(big?7.5:5.8)*k;
  if(k&&!small){
    stroke(g,0,-2,d+1,-1,-4,4,big?wine:deep,honey);
    rim(g,d+4,0,1+k,3+k*4,big?gold:jade,.8*k);
  }
  place(g,d,-1+walk*.72+bob,.23+q.angle*.14-.2*walk+.32*k,(big?.30:.255)*(1+.31*k));
  palm(g,big,.38+.62*k,true);g.restore();g.restore();
}

function seam(g,a,v,d,small){
  var b=a.end;if(!b||!b.push)return;
  var dx=b.push.x*16+8-b.x,dy=b.push.y*16+8-b.y,length=Math.hypot(dx,dy);
  if(length<1)return;
  var pos=U.follow(v,a),reach=Math.min(length,Math.hypot(pos[0]-b.x,pos[1]+4-b.y));
  if(reach<1)return;
  place(g,b.x,b.y+6,Math.atan2(dy,dx),1);g.globalAlpha*=1-ramp((d-.51)/.52);
  for(var j=-1;j<=1;j+=2){
    stroke(g,0,0,reach,j*4,j*9,4.5,ink,brown);
    if(!small)for(var i=4;i<reach;i+=9){
      var h=(1-ramp(d/.77))*(i%2?8:15);
      poly(g,ink,[i-4,j*5,i+1,j*(6+h),i+4,j*5]);
      poly(g,a.big?fire:jade,[i-3,j*5,i+1,j*(5+h),i,j*6]);
    }
  }
  g.restore();
}
X.kind('bellGiant',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.gclk-a.at>=p.dur)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?.39:v.gclk-a.at;
  var d=a.end&&!still?v.gclk-a.end.at:0,up=still?1:.17+.83*out(t/(big?.39:.2));
  if(!still)seam(g,a,v,d,small);
  var close=ramp((d-.27)/.61),size=(small?.64:big?.81:.9)*(1-close*.42);
  if(close>=1)return;
  place(g,w.x*16+8,w.y*16+6,0,size);
  g.scale(a.s,1);

  g.save();X.KINDS.sengoku_giant.draw(g,{s:1,big:big},.25*up+.75*close,time,v,0,0);g.restore();
  var h=(big?1.3:1.05)*up;
  g.globalAlpha*=1-close;
  place(g,-10,-22*h,0,h);
  for(var j=-1;j<=1;j+=2){
    place(g,j*25,-5,j*(.13-.38*out(d/.24)),1);g.scale(j,1);
    plate(g,big,up);g.restore();
  }
  if(!small){
    rim(g,0,-30,20,20,big?fire:jade,1.4);
    for(var i=0;i<(big?12:6);i++){
      var q=i*tau/(big?12:6)+t*.74;
      place(g,21*cos(q),-30+21*sin(q),q,.85);
      poly(g,big?gold:jade,[-3,0,1,-2,8,0,1,2]);g.restore();
    }
  }
  g.restore();g.restore();
}});

function arm(g,x,y,u,v,r,q,big,spread,small){
  var dx=u-x,dy=v-y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  if(d>5){
    place(g,x,y,a,1);
    g.save();g.globalAlpha*=.6;
    poly(g,big?wine:deep,[0,-5,d,-12*r,d,12*r,0,4]);
    poly(g,gold,[0,-2,d,-8*r,d,9*r,0,2]);g.restore();
    stroke(g,0,-3,d,-10*r,-5,2.7,bronze,ivory);
    stroke(g,0,4,d,9*r,3,2.4,big?fire:jade,honey);
    if(!small)for(var i=1;i<=2;i++){
      var f=.28+.23*i;
      rim(g,d*f,0,2.4,4+8*r*f,brown,3);rim(g,d*f,0,2,4+8*r*f,honey,1.17);
    }
    g.restore();
  }
  place(g,u,v,q,r);
  if(!small)B.glow(g,0,0,24,big?gold:jade,.59);
  palm(g,big,spread,small);g.restore();
}
function impact(g,a,v,d,pos,small){
  if(!a.end.hit||d>.64)return;
  var t=out(d/.55),ang=Math.atan2(a.end.y-a.oy,a.end.x-a.ox);
  place(g,pos[0],pos[1]+3,ang,1);
  g.globalAlpha*=1-ramp(d/.62);
  for(var j=-1;j<=1;j+=2){
    var r=j*(8+t*(a.big?26:19));
    stroke(g,-9,0,10,r,-r*.48,7*(1-t),a.big?fire:jade,ivory);
    if(!small)stroke(g,-16,0,17,r*.49,-r*.2,3*(1-t),gold,ivory);
  }
  for(var i=0;i<(small?1:a.big?3:2);i++){
    var k=sat((d-i*.066)/.4);if(k<=0||k>=1)continue;
    var h=(a.big?25:16)+25*out(k);
    rim(g,1+13*k,0,2+8*k,h,i?gold:ivory,2.7*(1-k));
  }
  g.restore();
}
X.kind('bellPalm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.gclk-a.at>=p.dur)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?a.dur*.51:v.gclk-a.at;
  var b=a.end,d=b&&!still?v.gclk-b.at:0,close=ramp((d-.27)/.53);
  if(close>=1)return;
  var ox=w.x*16+8,oy=w.y*16+6,pos=U.follow(v,a),s=a.s;
  var dx=pos[0]-ox,dy=pos[1]-oy+2,angle=Math.atan2(dy,dx*s);
  var fold=out(t/(big?.62:.17)),push=b?1:ramp((t-a.dur+(big?.19:.11))/(big?.19:.11));
  var press=still?0:sin(pi*sat(d/.2)),back=out(d/.49);
  var k=(big?1.45:1.08)*(.42+.58*fold)*(1+.15*press-.55*close)*(small?.73:1);
  var far=Math.hypot(dx,dy),reach=Math.max(5,far-15*k-10*back);
  var tipX=reach*cos(angle),tipY=reach*sin(angle),lift=big?32:15;
  var x=(big?38-17*fold:8+4*fold)*(1-push)+tipX*push;
  var y=(-5-lift*fold)*(1-push)+tipY*push+3*press;
  var sweep=big?-.55+.73*fold:-.43;
  place(g,ox,oy,0,1);g.scale(s,1);g.globalAlpha*=1-close;
  if(big&&push<1){
    var join=ramp((t-.28)/.44);
    place(g,0,0,0,1);g.scale(-1,1);
    g.globalAlpha*=1-ramp((t-.54)/.25);
    arm(g,18,-16,-x+69*(1-join),y,k,-sweep+1.2*(1-join),true,fold,small);
    g.restore();
  }
  var tilt=sweep*(1-push)+(angle+.12+.39*back)*push;
  arm(g,5,-12,x,y,k,tilt,big,.18+.82*fold,small);
  g.restore();
  if(b&&!still)impact(g,a,v,d,pos,small);
}});
M.solo.sengoku={floor:0,delay:.15,span:.8,
  scene:function(g,p){
    var a=p.bell;if(!a||a.cut||a.open!=null)return;
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*17,p.y-9,s*.24,.6);g.scale(s,1);
      plate(g,a.big,p.h);g.restore();
    }
  },

  draw:function(g,p,t,v){
    var a=p.bell,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||!w.attire||w.attire.a!==a||!M.worn(v,w))return;
    var small=M.compact(v);
    for(var j=-1;j<=1;j+=2){
      for(var i=0;i<(small?1:3);i++){
        var u=ramp((t-.09*i)/.76),x=j*(10+(1-u)*(36-i*9)),y=-6-(1-u)*22+16*sin(u*pi+i);
        place(g,p.x+x,p.y+y,0,1);g.scale(j,1);
        g.rotate(-1.1+i*.36+1.37*u);
        poly(g,ink,[-8,1,-1,-6,15,-3,7,3,0,6]);
        poly(g,i===1?fire:gold,[-6,1,-1,-5,12,-3,6,2,0,5]);
        poly(g,ivory,[-6,1,-1,-5,12,-3,0,-3]);g.restore();
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#211427',bark='#572035',wood='#ac552a',sun='#ffb539',gold='#ffea96',white='#fffef0',
    pine='#084450',leaf='#009376',jade='#43f2a5',mist='#c4fff1',rose='#ce2157',pink='#ff859a',blush='#ffcfce';
function keep(a,w,v){
  var b=a.guard;
  return b===w.u._wDg&&b.t>v.sim.t&&(b.n>0||!!(a.turn&&!v.calmN&&v.gclk-a.turn.at<.31));
}

function onMiss(v,ev,i){
  var e=ev[i],w=v.vu[e.id],a=w.attire.a,b=a.guard;
  if(w.u._wDg!==b||w.u.dead||b.t<=v.sim.t||a.left<=b.n)return;
  var used=a.left-b.n,miss=1;
  for(var j=i+1;j<ev.length;j++)if(ev[j].t==='miss'&&ev[j].id===e.id)miss++;

  if(used!==miss){a.left=b.n;return;}
  a.left--;
  var q=v.vu[e.by],h=ev[i+1];
  if(!q||q.gone||q.u.veil||w.u.veil||q.u.side===w.u.side)return;
  var back=h&&h.t==='hit'&&h.by===a.id&&h.id===e.by&&h.v>0&&!h.series&&
    D.fpDist(w.u,q.u)<=2;
  a.turn={at:v.gclk,id:e.by,back:!!back,dx:(q.x-w.x)*16,dy:(q.y-w.y)*16};
}
function equip(c,ev,i){
  var w=c.v,b=c.u._wDg,a=c.reed;
  if(!w||w.gone||w.u.dead||!b||b.t<=c.V.sim.t)return;
  for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(h.t==='wiMark'&&h.k==='dodge'&&h.ids.indexOf(a.id)>=0)return;
  }
  var grant=c.S.eff.find(function(e){return e.t==='wDodge';});
  if(!grant||b.ctr!==grant.ctr)return;
  a.guard=b;a.left=grant.n;
  M.wearWhile(c,keep,stance);w.attire.onMiss=onMiss;
}
function read(c,events,i){
  var a=c.reed,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var b={at:v.gclk,id:id,group:e.i,hit:false};
  a.taps.push(b);a.tid=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.id===a.id&&h.k==='dodge'&&h.ids.indexOf(a.id)>=0)equip(c,events,i);
    if(h.id!==id||!w||w.gone||w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&h.series===c.qid)b.hit=true;
    if(h.t==='knock'&&(h.x!==w.tx||h.y!==w.ty))a.push={x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16};
  }
  if(e.last)a.end=b;
  if(!b.hit)return;
  if(e.last){
    c.boom('mon_judge').shake(a.big?.44:.34).stop(a.big?.09:.07);
    if(!c.calm)c.light(w.x,w.y,45,jade,.69,.35);
  }else if(e.t==='beat'){
    c.sfx('kick').shake(.16).stop(.02);
    if(!c.calm)c.pose('hop',.12,3);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shifu',big),{guest:'shifu',tier:big?5:4,own:1,
    motion:big?'꽃잎 셋을 두르고 지팡이로 되치기':'발차기 뒤 지팡이로 밀고 비키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.4:.32).castPose(jade).sfx('leap');
      if(!c.calm)c.pose('hop',.16,4);
      var a=M.bindCast(c,'reed',read,{big:big,tid:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],
        x:c.cx*16+8,y:c.cy*16+6,s:c.dx<0?-1:1,span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('reedPond',{a:a,dur:a.span+1.25});
        c.fx('reedStrike',{a:a,dur:a.span+.92});
      }
    },cancel:M.cancelCast
  });
});
function petal(g,x,y,r,z,pale){
  place(g,x,y,r,z);
  poly(g,rose,[-6,0,-1,-4,4,-4,6,-2,4,0,6,2,3,4,-2,3]);
  poly(g,pale?blush:pink,[-5,0,-1,-3,4,-3,3,0,5,2,3,3,-1,2]);
  poly(g,white,[-4,0,0,-2,3,-2,1,-1]);g.restore();
}
function star(g,x,y,r){
  place(g,x,y,.16,r);
  poly(g,white,[0,-1,.2,-.16,1,0,.18,.2,0,1,-.23,.18,-1,0,-.16,-.2]);g.restore();
}

function staff(g,big,small){
  poly(g,ink,[-19,-3,-12,-4,17,-3,29,-4,49,-3,55,-5,61,-2,62,2,56,5,50,3,23,2,-18,4]);
  poly(g,wood,[-18,-2,15,-2,30,-3,55,-2,54,2,27,1,-18,3]);
  poly(g,sun,[-13,-2,16,-2,30,-3,52,-2,31,-1,14,-1,-12,1]);
  poly(g,bark,[-10,-3,10,-3,9,3,-12,3]);
  if(!small)for(var i=-10;i<9;i+=4)poly(g,wood,[i,-3,i+3,-3,i+1,3,i-2,3]);
  for(var j=0;j<3;j++){
    var x=j===0?-17:j===1?10:48;
    poly(g,ink,[x,-4,x+5,-4,x+5,3,x,4]);
    poly(g,big?gold:sun,[x+1,-3,x+4,-3,x+4,2,x+1,3]);
  }
  oval(g,57,0,6.4,5.9,pine);oval(g,57,0,5.2,4.6,big?gold:jade);
  oval(g,57,0,3.8,3.6,leaf);oval(g,56,-1,2.1,2,white);
  if(!small)star(g,56,-2,6);
}

function shoe(g,big){
  poly(g,ink,[-12,-7,0,-7,9,-4,13,2,11,6,-6,6,-11,3]);
  poly(g,big?pine:bark,[-10,-6,-1,-5,8,-3,11,1,8,3,-9,2]);
  poly(g,big?jade:pink,[-10,-6,-1,-5,7,-3,3,-2,-10,-3]);
  poly(g,gold,[-10,2,6,2,11,0,10,4,-6,5]);
  poly(g,white,[-6,-5,-2,-5,2,1,-1,1]);
  poly(g,white,[-5,1,1,-4,4,-3,-1,1]);
  poly(g,wood,[1,3,3,3,2,5,0,5]);
}
function target(a,v){
  var w=v.vu[a.tid];
  if(!M.visibleCaster(v,a)||w&&(w.gone||w.u.veil))return;
  return w?{x:w.x*16+8,y:w.y*16+6}:{x:a.x,y:a.y};
}
function ring(g,x,y,r,c,w){
  g.strokeStyle=c;g.lineWidth=w;
  g.beginPath();g.ellipse(x,y,r,r*.39,0,0,2*pi);g.stroke();
}
X.kind('reedPond',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,q=target(a,v);if(!q)return;
  var small=M.compact(v),still=v.calmN,d=a.end?v.gclk-a.end.at:0,t=still?.32:v.gclk-a.at;
  if(d>=1.12)return;
  var rise=still?.8:out(t*4),open=still?.44:out(d/.59),b=a.push;
  g.save();g.globalAlpha*=1-ramp((d-.56)/.54);
  if(b){
    place(g,b.x,b.y,Math.atan2(b.dy,b.dx),1);
    var dx=Math.hypot(b.dx,b.dy)*(still?1:out(d/.23));
    stroke(g,0,0,dx,0,3,5,pine,jade);
    for(var j=0;j<dx-5;j+=16)stroke(g,j,0,j+12,-6,1,3,ink,gold);
    g.restore();
  }
  if(a.end&&a.end.hit){
    var z=(small?.65:a.big?1.08:.86),r=8+open*46*z;
    ring(g,q.x,q.y+7,r,pine,4.5-2*open);ring(g,q.x,q.y+7,r,jade,2.5-open);
    if(!small)ring(g,q.x,q.y+7,r*.72,gold,1.5);
  }
  var n=small?6:a.big?18:12;
  for(var i=0;i<n;i++){
    var angle=i*2*pi/n+t*(i%2?4:-4),rad=13+rise*(6+i%3*6)+24*open;
    petal(g,q.x+cos(angle)*rad,q.y+sin(angle)*rad*.58-6*rise+13*open,angle+pi*.5,(small?.48:.81)*(1-.46*open),i%3);
  }
  g.restore();
}});

function kick(g,q,a,v,n,small){
  var still=v.calmN,t=v.gclk-a.at,group=n?a.taps[n-1].group:0;
  if(group>=4)return;
  var b=n&&a.taps[n-1],u=still?.7:sat((t-(n?a.plan[n-1]:0))/(a.plan[n]-(n?a.plan[n-1]:0)));
  var angle=[-.57,.63,.07,-.85][group],power=still?.66:n?.93-.23*sin(pi*u):out(t/a.plan[0]);
  place(g,q.x,q.y,0,small?.65:a.big?1.14:1);
  g.scale(a.s,1);g.rotate(angle);
  var x=-28+20*power,side=group%2?1:-1;
  stroke(g,-48,-18*side,x+6,0,21*side,11,a.big?leaf:rose,a.big?mist:blush);
  if(!small){
    stroke(g,-42,-24*side,x,2*side,20*side,5,a.big?gold:pink,white);
    if(a.big)stroke(g,-37,9*side,x+7,-3,-8*side,6,pine,jade);
  }
  place(g,x,-3+power*2,.67*side*(1-power),.63+.26*power);
  shoe(g,a.big);g.restore();
  if(b&&b.hit){
    var h=still?.5:out((v.gclk-b.at)/.13);
    stroke(g,-1,-3,7+14*h,-9,4,5*(1-h),rose,white);
    stroke(g,1,2,9+6*h,7,-4,3*(1-h),gold,white);
    star(g,1,0,7*(1-h));
  }
  g.restore();
}
X.kind('reedStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,q=target(a,v);if(!q)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,n=a.taps.length,d=a.end?v.gclk-a.end.at:0;
  if(d>.82)return;
  kick(g,q,a,v,n,small);

  var start=a.plan[a.plan.length-(a.big?8:4)];
  if(!a.end&&t<start)return;
  var swing=still?1:a.end?1:ramp((t-start)/(a.span-start)),up=still?0:ramp((d-.11)/.5);
  var s=a.s,e=a.end&&a.end.hit,ang=.51+(1-swing)*1.15+.45*up;
  place(g,q.x,q.y+4-(1-swing)*24-8*up,0,(small?.58:a.big?1.1:.93)*(.56+.44*swing));
  g.scale(s,1);g.globalAlpha*=1-ramp((d-.31)/.46);
  if(e&&!small){
    var spread=out(d/.39);
    for(var j=-1;j<=1;j+=2){
      stroke(g,-17,j*4,17+26*spread,j*(5+17*spread),-j*13,8*(1-spread),j===1?rose:leaf,white);
      if(a.big)stroke(g,-12,j*3,7+15*spread,j*(12+22*spread),j*7,6*(1-spread),gold,mist);
    }
  }
  g.rotate(ang);
  if(a.big&&!small){
    stroke(g,-67,-12,4,-2,-6,8,pine,jade);
    stroke(g,-50,11,5,1,4,5,rose,gold);
  }
  g.translate(-57,0);staff(g,a.big,small);
  if(e)star(g,57,0,(a.big?16:11)*(still?.47:1-ramp(d/.34)));
  g.restore();
}});

function stance(g,a,w,v,front,name,pose){
  var still=v.calmN,small=M.compact(v),n=a.guard.n,walk=!still&&w.t<1?sin(pi*w.t):0;
  var l=!still&&w.lunge,h=l?sin(l.t*pi):0,face=w.u.face<0?-1:1,turn=!still&&a.turn;
  var dt=turn?v.gclk-turn.at:1,slip=dt<.31?sin(pi*dt/.31):0,reach=turn&&turn.back?slip:0;
  var k=a.big?jade:blush;
  if(!front){
    if(n){
      place(g,-2,-6,walk*.46-h*.35,1);
      stroke(g,1,0,-13-6*walk-8*h,4,-6,6,a.big?pine:rose,k);
      if(a.big)stroke(g,1,2,-10-6*walk-9*h,8,2,5,rose,gold);g.restore();
    }
    if(slip){
      stroke(g,-10,-9,9,1,15,8*slip,pine,mist);
      if(!small)petal(g,-7-14*slip,-6-8*slip,slip*3,.65,true);
    }
    return;
  }
  for(var i=0;i<n;i++)petal(g,(i-(n-1)/2)*5,1.2+walk,.7*(i-(n-1)/2)-.81,.49,true);
  if(!n&&!reach)return;
  var hand=M.wrist(a,name,pose),x=hand.x,y=hand.y;
  var aim=turn&&reach?Math.atan2(turn.dy,turn.dx*face):l?Math.atan2(l.dy,l.dx*face):0;
  var angle=(-1.09+.52*walk-.51*slip)*(1-h)+aim*h;
  if(reach){
    angle=aim;
    if(!n)g.globalAlpha*=slip;
    stroke(g,x,y,x+turn.dx*face*reach,y+turn.dy*reach,6,6,pine,white);
    star(g,x+turn.dx*face*reach,y+turn.dy*reach,6*slip);
  }
  var len=reach?Math.max(11,Math.hypot(turn.dx,turn.dy)-2)*reach:13+11*h;
  place(g,x,y,angle,hand.z);g.scale(len/57,.36+.09*h+.05*reach);staff(g,a.big,true);g.restore();
  if(!small&&h)stroke(g,x,0,x+cos(aim)*18,y+sin(aim)*18,-11,4*h,leaf,mist);
}
M.solo.shifu={floor:0,delay:.22,span:1.07,
  scene:function(g,p){
    var a=p.reed;if(!a||a.cut||a.end)return;
    var q=sin(pi*p.h);
    place(g,p.x,p.y+5,0,1);g.scale(a.s,1);
    stroke(g,-17,-5,26,-5,17,5,leaf,mist);
    petal(g,-8-9*q,-3-15*q,q*3,.85,true);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.reed;if(!a||a.cut||!a.end)return;
    var w=v.vu[a.id],r=w&&M.worn(v,w),foe=v.vu[a.tid];if(!r||r.a!==a||!foe||foe.u.veil||foe.gone)return;
    var x=w.x*16+8,y=w.y*16+7,dx=foe.x*16+8-x,dy=foe.y*16+7-y;
    var small=M.compact(v),n=a.guard.n;
    for(var i=0;i<n;i++){
      var s=i-1,u=ramp((t-i*.08)/.72),rise=sin(pi*u),ang=2*pi*i/3-1.1;
      var px=x+dx*(1-u)+cos(ang)*17*u,py=y+dy*(1-u)+sin(ang)*13*u+rise*(s*26-8);
      var bend=(s||-.4)*12;
      if(!small)stroke(g,px,py,px+dx*.35*rise,py+dy*.35*rise+bend*rise,-bend*rise,6*rise,pine,mist);
      place(g,px,py,ang+2.7*rise,small?.64:1);
      for(var j=0;j<5;j++){
        g.rotate(2*pi/5);petal(g,5,0,.08,.81,j%2);
      }
      oval(g,0,0,3.5,3.5,bark);oval(g,0,0,2.6,2.6,gold);star(g,0,0,4);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin;
var ink='#200d24',steel='#4e3046',pale='#fff9e0',gold='#ffc14f',deep='#690e25',red='#f22c46',hot='#ff8164';

function read(c,events,i){
  var a=c.plume,v=c.V,e=events[i],b={at:v.gclk,hits:[],drain:[]};
  a.beats.push(b);if(e.last)a.end=b;

  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&w.u.side!==c.u.side&&(!e.ids||e.ids.indexOf(h.id)>=0))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0&&!w.u.veil&&w.u.side!==c.u.side)b.drain.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='leap'&&h.id===a.id&&h.dash)b.leap={x:h.x*16+8,y:h.y*16+8};
    if(h.t==='buff'&&M.bestow(c,events,i,'atk',carry))a.allies.push(h.id);
  }
  if(a.end&&a.allies.length)c.at(.3,function(){
    if(M.visibleCaster(v,a))c.ring(c.v.x,c.v.y,a.big?52:36,gold,{dur:.5,rise:6}).sfx('buff');
  });
  if(!b.hits.length)return;
  if(!e.last){
    if(e.t==='beat'){
      if(a.big){
        if(!e.i&&!c.calm)c.wash(deep,.10,.9);
        if(!c.calm){c.pose('sink',.15,4);a.pose=c.v.skp;}
        c.sfx('shanksHaki').shake(.24);
      }
      else{if(!e.i){c.sfx('swoosh');if(!c.calm)c.lunge();}c.sfx('slash').shake(.14);}
      if(!c.calm)for(var j=0;j<Math.min(b.hits.length,a.big&&e.i?1:3);j++){
        var h1=b.hits[j];
        c.burst(h1.x/16-.5,h1.y/16-.7,[red,ink,gold],a.big?3:4,{spd:55,up:34,life:.4,size:2});
      }
    }
    return;
  }
  var big=a.big,last=b.hits[b.hits.length-1],x=last.x/16-.5,y=last.y/16-.5;
  c.boom(big?'yoruCut':'quakeHit').shake(big?.45:.3).stop(big?.09:.06);
  if(c.calm)return;
  c.pose('back',.2,7).lunge();
  if(b.leap)c.ghost(0,0,red,.4,.5);
  if(big)c.flash('#ffd9d2',.1).streak(8,a.angle,red,.4,.25);
  c.light(big?c.cx:x,big?c.cy:y,44,gold,.7,.3);
  c.fx('crack',{x:x,y:y+.3,r:big?26:22,n:7,c:red,dur:2});
  c.fx('uf_scar',{x:a.x/16-.5+a.dx*.6,y:a.y/16-.15+a.dy*.6,a:a.angle-(big?a.s*.16:0),len:a.len,w:2.2,c:red,c2:gold,grow:.15,dur:2.4});
  c.spray(x,y,[red,gold,ink],big?16:12,a.angle,.9,{spd:130,up:46,life:.55,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shanks',big),{guest:'shanks',own:1,tier:big?5:4,
    motion:big?'검붉은 번개를 모아 가르고 칼깃 나누기':'칼에서 날개를 펼쳐 세 번 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);
      var times=M.beatTimes(c.S),rise=big?.62:.40;
      c.dim(c.e.dur+.45).castPose(red).sfx(big?'dark':'leap');
      if(!c.calm)c.pose('rise',rise,big?5:4);
      var a=M.bindCast(c,'plume',read,{big:big,times:times,beats:[],allies:[],pose:c.v&&c.v.skp,
        x:c.ux*16+8,y:c.uy*16+8,angle:c.ang,dx:c.dx,dy:c.dy,s:c.dx<-.01?-1:1,len:c.tiles.length*16});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('plumeWake',{a:a,dur:c.e.dur+1.1});
      c.fx('plumeEdge',{a:a,dur:c.e.dur+.62});
      if(!big||c.calm)return;
      c.light(c.ux,c.uy-.5,40,red,.5,rise).ring(c.ux,c.uy,40,red,{inv:1,dur:rise});
      c.at(.38,function(){
        if(!M.visibleCaster(c.V,a)||a.end)return;
        c.fx('star',{x:c.ux+a.s*.2,y:c.uy-.55,s:9,c:pale,dur:.24});c.sfx('guard');
      });
      c.at(times[times.length-1]-.48,function(){
        if(!M.visibleCaster(c.V,a)||a.end)return;
        c.pose('back',.44,8).sfx('swoosh');a.pose=c.v.skp;
      });
    },cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.plume.pose)c.v.skp=null;
    }
  });
});

function feather(g){
  poly(g,ink,[0,0,5,-4,24,-4,13,2,2,3]);
  poly(g,gold,[0,0,6,-3,24,-4,12,1,4,2]);
  poly(g,red,[0,0,8,-2,21,-3,10,1]);
}
function blade(g,big,fold,small){
  poly(g,ink,[-13,-2,46,-4,65,-11,57,0,42,4,-13,2]);
  poly(g,big?red:pale,[2,-1,47,-3,64,-10,55,-1,37,3,2,2]);
  poly(g,big?steel:'#df5556',[2,-1,47,-3,60,-8,48,-1,6,2]);
  poly(g,big?ink:deep,[2,-1,36,-2,20,0,2,1]);
  poly(g,pale,[4,2,39,2,57,-2,45,3,4,4]);
  poly(g,gold,[-14,0,-10,-2,-4,0,-10,2]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var j=small?0:big?3:1;j>=0;j--){
      place(g,3,j*1.2,2.6-j*.36+fold*.32,(big?.94:.74)-j*.1);
      feather(g);g.restore();
    }
    poly(g,gold,[0,0,4,11,7,9,4,2,12,0]);g.restore();
  }
  poly(g,ink,[-3,0,2,-5,9,0,2,5]);poly(g,gold,[-2,0,2,-4,8,0,2,4]);poly(g,red,[0,0,2,-2,6,0,2,2]);
}

function accent(g,v,name,p,x,y,d,dur){
  if(d<0||d>=dur)return;
  g.save();p.sd=23;p.dur=dur;X.KINDS['shanks_'+name].draw(g,p,d/dur,v.time,v,x,y);g.restore();
}
X.kind('plumeWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var x=a.x,y=a.y,t=v.gclk-a.at,b=a.beats,n=b.length,z=a.end,d=z?v.gclk-z.at:-1;
  var big=a.big,s=a.s,lean=M.compact(v),still=v.calmN,mid=a.len*.5;
  if(d>=1.1)return;
  if(still){
    place(g,x,y,a.angle,1);stroke(g,0,4,a.len+8,4,0,4,deep,gold);g.restore();
    place(g,x+s*5,y-4,-pi/2+s*.24,s*.55);blade(g,big,0,true);g.restore();return;
  }
  if(big){
    if(b[1])accent(g,v,'haki',{r:92,lean:lean},x,y,v.gclk-b[1].at,.86);
    accent(g,v,'gather',{a:-pi/2-s*.3,r:66},x,y,t-a.times[a.times.length-1]+.48,.52);
    if(z)accent(g,v,'line',{a:a.angle-s*.16,len:190,w:9},x+a.dx*mid,y+a.dy*mid,d,.95);
  }else{
    accent(g,v,'wings',{r:38},x,y,t,.62);
    if(b[0])accent(g,v,'dive',{a:a.angle,len:a.len-2,r:34},x,y-10*sin(pi*ramp((v.gclk-b[0].at)/.42)),v.gclk-b[0].at,.44);
    if(z)accent(g,v,'fall',{s:s,r:44},x+a.dx*(a.len-6),y+a.dy*(a.len-6),d,.50);
  }

  if(d>.47)return;
  var lift=ramp(t/(big?.54:.23)),load=big?ramp((t-1.08)/.51):0;
  var swing=z?out(d/.16):0,recover=z?ramp((d-.17)/.29):0;
  var recoil=n&&!z?1-out((v.gclk-b[n-1].at)/.19):0;
  var up=-pi/2+s*(1.16-1.47*lift+.32*recoil-.22*load);
  var dir=s>0?a.angle:a.dy?pi*2+a.angle:pi;
  var turn=up+(dir-(s<0?pi*2:0)+s*.32-up)*swing;
  var tx=x+s*(6-8*load+3*recoil),ty=y-4-4*lift-5*load;
  if(z&&z.leap){
    tx+=(z.leap.x-x)*swing;ty+=(z.leap.y-y)*swing;
    stroke(g,x,y+5,tx,ty+6,7,6*(1-recover),red,gold);
  }
  if(z){tx+=a.dx*8*swing;ty+=a.dy*8*swing+swing*7;}
  var scale=(big?.43+lift*.31+n*.013+load*.04+.28*swing:.39+lift*.36)*(1-.78*recover);
  place(g,tx,ty,turn-s*.48*recover,scale);g.scale(1,s);g.globalAlpha*=1-recover;
  if(!lean)stroke(g,-12,0,-26-11*lift,-11+sin(t*13)*6,6,5,red,hot);
  blade(g,big,(big?.16*Math.floor(n/2)+.36*load:0)+recover,false);g.restore();
}});
X.kind('plumeEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length;if(!n)return;
  var b=a.beats[n-1],d=v.gclk-b.at;if(d>.38)return;
  var still=v.calmN,q=still?.4:out(d/.31),s=a.s*(n%2?1:-1);
  g.save();g.globalAlpha*=1-q;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],k=6+q*9;
    stroke(g,h.x-k,h.y-s*6,h.x+k,h.y+s*6,2*s,a.end?5:3,red,pale);
  }
  if(a.end)for(i=0;i<b.drain.length;i++){
    h=b.drain[i];place(g,h.x-a.s*(3+4*q),h.y+5+10*q,0,1);
    poly(g,gold,[-3,-3,0,-1,3,-3,0,2]);g.restore();
  }
  g.restore();
}});

function carry(g,a,w,v,front,name,pose,step){
  var hand=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,k=l?sin(pi*l.t):0;
  var walk=!still&&w.t<1?sin(pi*w.t):0,u=w.u,own=u.id===a.id;
  var turn=l?Math.atan2(l.dy,l.dx*(u.face<0?-1:1)):0;
  var angle=((own?-1.10:-.88)+hand.angle+walk*(step===2?.26:.57))*(1-k)+(turn+.12)*k;
  place(g,hand.x,hand.y,angle,hand.z*(own?(a.big?.35:.28):.18)*(1+k*.42));
  if(k)stroke(g,1,2,64,-10,-36*k,20*k,red,pale);
  if(own&&!M.compact(v))stroke(g,-10,0,-14+walk*11,-24-walk*19,12,7,deep,red);
  blade(g,a.big,k,!own);g.restore();
}
M.solo.shanks={floor:1,delay:.12,span:.78,
  scene:function(g,p){
    var a=p.plume;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,6,s*4,a.len+6,s*6,s*6,1.6,deep,gold);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.plume;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'rally');if(!r||r.a!==a)continue;
      var q=ramp((t-.045*(i%4))/.82),arc=sin(q*pi),d=a.len*(1-.19*(i%4));
      var x=a.x+a.dx*d,y=a.y+a.dy*d,dx=w.x*16+8-x,dy=w.y*16+5-y;
      var px=x+q*dx,py=y+q*dy-arc*(14+i%3*7);
      stroke(g,px,py,x+dx,y+dy,-arc*11,4*arc,deep,red);
      place(g,px,py,Math.atan2(dy,dx)+arc,.78*arc);feather(g);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#21152f',plum='#443053',violet='#765592',lilac='#c6a5dc',cream='#fff5db',
    wine='#9d225f',rose='#f53288',pink='#ff87b5',shell='#ffcee0',gold='#ffb62b',white='#ffffff';
function read(c,events,i){
  var v=c.V,a=c.pumice,e=events[i],ids=e.ids||[];
  var fall={at:v.gclk,hits:[]};
  a.drops.push(fall);if(e.last)a.end=fall;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(events,i)&&M.ward(c,w,h,guard))
      a.allies.push(h.id);
    if(w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')fall.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(h.t==='knock'&&(w.tx!==h.x||w.ty!==h.y))a.push.push({x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(e.last)c.boom('slam');else c.sfx('slam');
  if(!c.calm)c.light(c.cx,c.cy,e.last?54:31,shell,.56,.24);
  if(fall.hits.length)c.shake(a.big?.45:e.last?.32:.15).stop(a.big?.08:e.last?.05:.03);
  if(a.allies.length)c.sfx('shieldUp');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ochako',big),{guest:'ochako',own:1,tier:big?5:4,
    motion:big?'바위 다섯을 한꺼번에 놓아 동료 감싸기':'돌을 띄웠다 두 번에 나눠 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.57:.39).castPose(pink).sfx('whirl');
      if(!c.calm)c.pose('rise',c.e.fall,big?5:3);
      var a=M.bindCast(c,'pumice',read,{x:c.cx*16+8,y:c.cy*16+10,s:c.dx<0?-1:1,
        big:big,span:c.e.dur,drops:[],allies:[],push:[]});
      if(c.on||c.tiles.some(function(p){return c.vis(p[0],p[1]);})){
        c.fx('pumiceFault',{a:a,dur:a.span+1.4});
        c.fx('pumiceDrop',{a:a,dur:a.span+1.1});
      }
    },
    mark:function(c,e){
      var a=c.pumice;a.first=e.dur;
      c.at(a.first*.58,function(){if(M.visibleCaster(c.V,a)&&!a.drops.length)c.sfx('tap');});
      if(!big)c.at(a.span-.22,function(){if(M.visibleCaster(c.V,a)&&!a.end)c.sfx('fallWhistle');});
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,k){
  place(g,x,y,.21,k);
  poly(g,white,[0,-1,.15,-.18,.78,0,.13,.1,0,1,-.2,.16,-.77,0,-.14,-.19]);g.restore();
}

function chip(g,x,y,r,k,big){
  place(g,x,y,r,k);
  poly(g,ink,[-6,0,-3,-5,3,-4,7,0,0,6,-5,3]);
  poly(g,big?gold:rose,[-5,0,-2,-4,2,-3,5,0,0,4,-4,2]);
  poly(g,big?cream:shell,[-5,0,-2,-4,2,-3,5,0,-1,-1]);
  poly(g,wine,[-1,-1,4,0,0,4]);g.restore();
}
function stone(g,large,big,small){
  poly(g,ink,[-12,-5,-6,-10,3,-11,11,-6,13,3,6,10,-2,11,-11,7,-13,0]);
  poly(g,plum,[-11,-5,3,-9,11,-3,12,2,6,9,-2,10,-10,6,-12,0]);
  poly(g,violet,[-11,-5,-5,-9,7,-7,10,-4,4,4,-4,7,-11,2]);
  poly(g,lilac,[-11,-5,-6,-9,3,-10,9,-6,4,-4,-6,-3]);
  poly(g,cream,[-10,-5,-6,-9,3,-10,-4,-8,-5,-6]);
  if(!small){
    oval(g,-4,-6,2.3,1.3,violet);oval(g,1,-7,.99,.7,plum);
    oval(g,-8,-1,1.8,1.5,plum);oval(g,-7,-1.4,1,1,ink);
    poly(g,lilac,[-8,3,-2,6,-4,7,-8,6]);
    poly(g,violet,[7,0,10,-3,11,2,7,6]);
  }
  poly(g,ink,[-7,0,-3,0,0,-4,5,-3,9,-6,6,0,0,7,-1,11,-4,5]);
  poly(g,rose,[-5,1,-2,1,0,-3,4,-2,7,-4,5,1,0,5,-1,9,-3,4]);
  poly(g,large?gold:pink,[-3,2,1,-2,5,-2,2,1,0,4,-1,3]);
  poly(g,white,[-3,2,1,-2,3,-2,0,1,-1,4]);
  if(large){
    chip(g,-10,2,.37,.43,big);chip(g,9,-5,.54,.55,big);glint(g,1,1,4);
  }
}
function ring(g,x,y,r,h,rot,col,z,front){
  g.strokeStyle=col;g.lineWidth=z;
  g.beginPath();g.ellipse(x,y,r,h,rot,0,front?pi:pi*2);g.stroke();
}

function offset(i){return i*(i%2?19:15.5);}
function stones(g,a,t,v,small,still){
  var b=a.big;
  for(var i=-2;i<=2;i++){
    var fast=b||Math.abs(i)===2,stage=fast?0:1,at=fast?a.first:a.span;
    var fall=a.drops[stage],d=fall?v.gclk-fall.at:0;
    if(d>=.15||still&&fall)continue;
    var u=still?.52:fall?1:sat(t/at),up=still?1:out((t-.025*(2-Math.abs(i)))/(a.first*.48));
    var drop=still?0:Math.pow(sat((u-.61)/.39),2.4),wake=1-drop;
    var x=offset(i),y=i===0?5:i%2?-7:7;
    var size=(small?.72:1)*(i===0?b?1.25:.96:.67-.073*(Math.abs(i)-1));
    var lift=i===0?(b?59:54):i%2?(b?27:25):17;
    var h=Math.min(lift,Math.max(18,a.y+y-v.cam.y-15))*wake*up;
    var bob=still?0:sin(t*7+i*1.8)*2*wake;
    var px=x+(i===0?0:1.3*cos(i*2+t*5)*wake*up),py=y-h+bob;
    var spin=still?i*.4:(i%2?1:-1)*(.7*up+.32*t+drop*1.3)+i*2.17;
    var r=14*size,tilt=i%2?.32:-.28;
    g.save();g.globalAlpha*=1-ramp(d/.15);
    if(!still&&!small&&drop>0){
      stroke(g,px,y-lift-4,px,py+5,0,r,b?gold:rose,shell);
      stroke(g,px-r*.64,y-lift-9,px-r*.64,py-2,0,3,pink,white);
    }
    if(up>.2&&wake>.28)ring(g,px,py,r,r*.41,tilt,rose,1.65,false);
    place(g,px,py,spin,size*(.3+.7*up)*(1-.57*ramp(d/.15)));
    stone(g,!i,b,small);g.restore();
    if(up>.2&&wake>.28){
      ring(g,px,py,r,r*.41,tilt,b?gold:pink,2.3,true);
      ring(g,px,py,r,r*.41,tilt,white,.75,true);
      if(!small)glint(g,px+r*.56,py+r*.34,2.9);
    }
    g.restore();
  }
}
X.kind('pumiceFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compact(v),t=still?.23:v.gclk-a.at,last=a.end&&v.gclk-a.end.at;
  place(g,a.x,a.y,0,1);
  if(!a.end){
    for(var i=-2;i<=2;i++){
      if(a.drops.length&&Math.abs(i)===2)continue;
      var r=(i===0?13:7)*(still?1:1-.51*sin(pi*sat(t/a.span)));
      oval(g,offset(i),i===0?5:i%2?-7:7,r,r*.39,plum);
    }
    var w=v.vu[a.id],gather=still?.75:ramp((t-(a.drops.length?a.span-.38:0))/.32);
    var x=w.x*16+8-a.x,y=w.y*16+7-a.y;
    if(!small)stroke(g,x,y,0,-34,18*a.s,4*(1-gather),rose,shell);
    for(var s=-1;s<=1;s+=2)for(var j=-2;j<=2;j++){
      var px=x+s*(14-8*gather-.58*j*j),py=y-5+3.45*j;
      oval(g,px,py,1.79,1.79,rose);oval(g,px,py,1.21,1.21,shell);
    }
  }
  for(var k=0;k<a.drops.length;k++){
    var b=a.drops[k],d=v.gclk-b.at,done=b===a.end;
    if(d>1.29)continue;
    var z=still?.65:out(d/.49),scale=small?.7:a.big?1.12:done?.91:.7;
    g.save();g.globalAlpha*=(1-ramp((d-.47)/.8))*(done?1:.77);
    if(d<.54){
      g.save();g.globalAlpha*=1-ramp((d-.18)/.36);
      var rad=(15+38*z)*scale;
      ring(g,0,3,rad,rad*.46,0,plum,7-4*z);
      ring(g,0,3,rad,rad*.46,0,a.big?gold:pink,4-2*z);
      if(!small)ring(g,0,3,rad*.89,rad*.4,0,shell,1);
      g.restore();
    }
    if(done){
      for(var j=0;j<(small?4:8);j++){
        var angle=pi*(j+.15)/4;
        place(g,0,2,angle,scale*(.31+.69*z));
        poly(g,plum,[0,0,14,-5,21,-3,34+j%3*4,-10,20,0,16,-2]);
        if(!small)poly(g,pink,[1,-1,14,-5,20,-3,14,-3]);
        g.restore();
      }
    }
    g.restore();
  }
  if(last!=null&&last<.36&&!still){
    var len=out(last/.24);
    for(var j=0;j<a.push.length;j++){
      var q=a.push[j],x=q.x-a.x,y=q.y-a.y;
      stroke(g,x,y,x+q.dx*len,y+q.dy*len,3,5*(1-last/.36),wine,shell);
    }
  }
  g.restore();
}});

function chips(g,d,big,small){
  var n=small?6:big?15:10;
  for(var j=0;j<n;j++){
    var angle=j*2*pi/n,s=(j%3)*.09+.74,u=sat(d/(.66*s));
    var hop=u<.7?u/.7:(u-.7)/.3;
    var r=(15+40*out(u))*(small?.7:s);
    var height=(u<.7?24+j%4*5:6)*4*hop*(1-hop);
    var x=cos(angle)*r,y=sin(angle)*r*.46-height;
    if(!small&&u<.38)stroke(g,x*.52,y*.52,x,y,-3,4,big?gold:rose,white);
    chip(g,x,y,angle+u*5,(1-ramp((u-.54)/.46))*(.38+.09*(j%4)),big&&j%2);
  }
}
function gifts(g,a,v,t,big){
  if(t<=0||t>=1||v.calmN)return;
  var small=M.compact(v),k=ramp(t),lift=sin(pi*k);
  for(var j=0;j<a.allies.length;j++){
    var w=v.vu[a.allies[j]],r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
    var dx=w.x*16+8-a.x,dy=w.y*16+10-a.y;
    var x=a.x+dx*k+sin(j*2.4)*lift*13,y=a.y+dy*k-(13+7*(j%3))*lift;
    var size=(small?.56:1)*(big?.92:.71)*(.71+.29*lift);
    place(g,x,y,0,size);
    if(!small){
      stroke(g,-dx*.42*lift,-dy*.42*lift+13*cos(pi*k),0,0,-7*a.s,7,rose,shell);
      if(big)stroke(g,-dx*.31*lift,-dy*.36*lift,1,1,11*a.s,6,gold,cream);
    }
    chip(g,0,0,2*pi*k,big?1.1:.96,big);
    if(big)ring(g,0,0,10,3,2*k,pink,1.8,true);
    glint(g,1,-2,4);g.restore();
  }
}
X.kind('pumiceDrop',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?.23:v.gclk-a.at;
  place(g,a.x,a.y,0,1);
  stones(g,a,t,v,small,still);
  for(var j=0;j<a.drops.length;j++){
    var b=a.drops[j],d=v.gclk-b.at;
    if(d>.64)continue;
    if(!still&&d<.61)chips(g,d,a.big,small||b!==a.end);
    if(d>=.29)continue;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      place(g,h.x-a.x,h.y-a.y,0,(small?.62:1)*(1-ramp((d-.048)/.24)));
      if(!small)stroke(g,-5,-13,2,6,3,7,a.big?gold:rose,cream);
      glint(g,0,0,9);g.restore();
    }
  }
  g.restore();
  if(!a.big&&a.end)gifts(g,a,v,(v.gclk-a.end.at-.08)/.59,false);
}});

function guard(g,a,w,v){
  var r=w.vow,still=v.calmN,small=M.compact(v),k=sat(r.shd.p/r.full);
  var step=!still&&w.t<1?sin(pi*w.t):0,l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.042)/.3);
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0,b=a.big;
  var bob=still?0:sin((v.gclk-a.end.at)*4)*1.1;
  var n=Math.ceil(k*(b?3:2)),z=(b?.72:.62)+.16*k+.14*block;
  if(step)stroke(g,-5,1,-18*step,4,-4,4,pink,shell);
  if(n>1)chip(g,-7-5*step+10*block,-1+h-bob,bob*.3-.48,.53,b);
  if(n>2)chip(g,-7+15*h+9*block,-9+2*step+bob,1.1+.44*h,.44,b);
  place(g,0,-5,turn,1);
  var x=8-step*2+10*h,y=3+bob-3*h+step-4*block;
  if(!small)stroke(g,-9,5,x+2,y-2,6,2.9+1.3*h,rose,shell);
  if(h)stroke(g,x-8,y+6,x+4,y-6,7,7*h,b?gold:rose,cream);
  if(block){
    place(g,x,y,0,block);
    poly(g,ink,[-5,-6,4,-8,9,-3,7,5,1,10,-6,6]);
    poly(g,rose,[-4,-5,3,-7,7,-3,6,4,1,9,-4,5]);
    poly(g,shell,[3,-7,7,-3,6,4,1,9,4,3]);g.restore();
  }
  chip(g,x,y,.8+bob*.28+h,z,b);
  if(block)glint(g,x+5,y-3,7*block);
  g.restore();
}
M.solo.ochako={floor:0,delay:.105,span:.91,
  scene:function(g,p){
    var a=p.pumice;if(!a||a.cut||a.end)return;
    var up=sin(p.h*pi);
    for(var i=-1;i<=1;i+=2)chip(g,p.x+i*(10+4*up),p.y+3-15*up,i*up*3,.53,a.big);
  },
  draw:function(g,p,t,v){
    var a=p.pumice;if(!a||!a.end||!M.visibleCaster(v,a))return;
    gifts(g,a,v,t,true);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=B.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#24142d',plum='#482842',violet='#895074',blush='#d69a99',cake='#ffe3cd',rice='#fff9eb',white='#fff';
var jam='#ba174d',pink='#ff5271',rose='#ff9d98',gold='#ffcd77';
function read(c,ev,i){
  var e=ev[i],a=c.dough,v=c.V,b={at:v.gclk,hits:[]};
  a.beats.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff'&&M.bestow(c,ev,i,'def',shell))a.party.push(h.id);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0&&!w.u.veil)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(e.last&&h.t==='status'&&h.s==='slow'){
      var st=w.u.st.slow;
      if(st&&(!c.ally||st.by===a.id))M.clasp(c,w,'st','slow',stick);
    }
  }
  if(e.last)a.end=b.at;
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'quakeHit':'slam').shake(a.big?.45:.33).stop(a.big?.09:.063);
  else if(e.t==='beat')c.boom('punch').shake(.21).stop(.03);
  else if(a.beats.length===1)c.sfx(a.big?'wallUp':'punch');
  if(!v.calmN&&e.t==='beat')c.light(c.cx,c.cy,e.last?46:29,rice,.53,.24);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('katakuri',big),{guest:'katakuri',own:1,tier:big?5:4,
    motion:big?'발밑의 떡을 가시 주먹으로 말아 올리기':'떡 고리를 늘여 두 번씩 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.18).castPose(rice).sfx('charge');
      var a=M.bindCast(c,'dough',read,{big:big,s:c.cx<c.ux?-1:1,x:c.cx*16+8,y:c.cy*16+10,
        ox:c.ux*16+8,oy:c.uy*16+11,beats:[],party:[],
        times:M.beatTimes(c.S).map(function(t){return t+(c.e.fall||0);})});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('kneadFloor',{a:a,dur:c.e.dur+1.26});
        c.fx('kneadFists',{a:a,dur:c.e.dur+.74});
      }
    },cancel:M.cancelCast
  });
});
function drop(g,x,y,t,k,dark){
  place(g,x,y,t,k);
  oval(g,0,0,3.4,2.3,dark?ink:plum);oval(g,-.25,-.3,2.8,1.7,dark?pink:cake);
  oval(g,-1,-.8,1.44,.81,white);g.restore();
}

function stick(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0,span=3.6+Math.abs(walk)*1.5;
  stroke(g,-span,-1,span,-1,2,3.6,blush,rice);
  for(var j=-1;j<=1;j+=2)drop(g,j*span,-.9-Math.max(0,walk*j)*1.7,-walk*.37,.95,a.big&&j>0);
}

function shell(g,a,w,v,front,name,pose,step){
  var still=v.calmN,t=still?1:v.gclk-a.end,l=!still&&w.lunge;
  var walk=still?0:step===1?1:step===2?-1:0,brace=pose==='hit',push=l?sin(pi*l.t):0;
  for(var j=-1;j<=1;j+=2){
    var x=brace?j*3:j*5.7+push*2.8,y=brace?-5.5:-6.7+j*walk*.98;
    place(g,x,y,j*(.31+.27*walk-.48*push),.45+.55*out(t/.24));g.scale(j,1);
    if(a.big){
      poly(g,ink,[-1,-2,5,-6,4,.6,2,2]);
      poly(g,pink,[0,-2,4,-4.6,2,0]);
    }
    for(var i=1;i>=0;i--){
      oval(g,i,i*2.4,3.7,2.55,ink);
      oval(g,i-.1,i*2.4-.23,3.02,1.87,i?a.big?jam:blush:a.big?plum:rice);
      oval(g,i-.6,i*2.4-1,1.87,.62,a.big&&!i?pink:white);
    }
    oval(g,2.1,.24,1.08,1.08,a.big?gold:jam);g.restore();
  }
}

function pull(g,x,y,u,v,bend,w,hot){
  var len=Math.hypot(u-x,v-y);
  if(len<1)return;
  place(g,x,y,Math.atan2(v-y,u-x),1);
  for(var i=0;i<3;i++){
    var r=w*(1-i*.16),edge=i===2?-.24*r:0;
    g.beginPath();g.moveTo(0,-r);
    g.bezierCurveTo(.3*len,bend-r*.33,.72*len,bend-r*.46,len,-r);
    g.lineTo(len,r+edge);
    g.bezierCurveTo(.72*len,bend+r*.46+edge,.3*len,bend+r*.33+edge,0,r+edge);
    g.closePath();g.fillStyle=i===0?plum:i===1?blush:rice;g.fill();
  }
  stroke(g,1,-w*.48,len-1,-w*.42,bend*1.55+w*.44,w*.32,hot?jam:cake,hot?pink:white);
  g.restore();
}

function fist(g,dark,thorn){
  var c=dark?plum:rice,d=dark?violet:cake;
  poly(g,ink,[-12,-10,-7,-14,9,-14,14,-9,17,1,14,10,-12,10,-17,3]);
  poly(g,c,[-11,-9,-6,-12,8,-12,13,-8,15,2,13,8,-12,8,-15,2]);
  poly(g,d,[-10,-8,-6,-12,7,-12,-3,0,-13,2]);
  poly(g,dark?rose:white,[-9,-8,-6,-11,3,-11,-5,-8]);
  for(var j=0;j<4;j++){
    var x=j*7.4-11,y=7+(j===1||j===2?1:0);
    if(thorn){
      poly(g,ink,[x-5,y,x+5,y,x+1,y+11]);poly(g,pink,[x-3,y,x+2,y,x+1,y+8]);
    }
    oval(g,x,y,4.8,5.9,ink);oval(g,x,y,3.65,4.8,c);
    oval(g,x-.4,y-1.15,3.1,2.96,d);oval(g,x-1,y-2.2,1.7,1.12,dark?rose:white);
  }
  place(g,-13,-1,.7,1);
  oval(g,0,0,5,8,ink);oval(g,0,-.24,3.7,6.6,c);oval(g,-1,-2,1.6,3.8,d);g.restore();
  poly(g,ink,[-12,-9,-10,-16,10,-16,12,-9,0,-6]);
  poly(g,jam,[-10,-10,-9,-15,9,-15,10,-10,0,-8]);poly(g,pink,[-9,-13,-8,-15,5,-15,0,-12]);
  oval(g,0,-11,2,2,gold);
}
function hoop(g,x,y,k){
  place(g,x,y,0,k);
  oval(g,0,0,22,9.7,ink);oval(g,0,-1,20.8,8.1,cake);oval(g,0,-2,20,7,jam);
  oval(g,0,-3,19,6,pink);oval(g,0,-2,12,4.6,plum);oval(g,0,-1,10.8,3,ink);
  for(var j=0;j<7;j++){
    var q=j*.83+.64;
    oval(g,16*cos(q),-3+5*sin(q),1.6,.84,j%2?gold:white);
  }
  g.restore();
}

function surface(g,a,v,t,d){
  var still=v.calmN,small=M.compact(v),n=small?6:10,b=a.beats[a.beats.length-1];
  var k=still?.93:(.27+.73*out(t/.55)),p=!still&&b?1-ramp((v.gclk-b.at)/.18):0;
  if(!a.big&&!b)return;
  var r=(a.big?39:17+a.beats.length*2.8)+5*p;
  place(g,a.x,a.y+1,0,k*(1-.31*ramp(d)));g.globalAlpha*=1-ramp((d-.51)/.69);
  for(var j=0;j<3;j++){
    var c=j===0?plum:j===1?a.big?jam:blush:cake;
    oval(g,0,2-j,r,r*.64,c);
    for(var i=0;i<n;i++){
      var q=i*2*pi/n,dx=r*cos(q),dy=.62*r*sin(q),w=11+sin(q*3)*3-j*1.5;
      oval(g,dx,dy+3-j,w,w*.73,c);
      if(j===2){
        oval(g,dx-1,dy-2,w*.77,w*.45,rice);
        if(a.big)stroke(g,dx*.7,dy*.62,dx*1.13,dy*1.12,4,2.8,jam,pink);
      }
    }
  }

  var crest=still?0:ramp((t-a.times[a.times.length-1]+.46)/.46)*(1-ramp(d/.41));
  var fold=still?0:ramp(d/.35);
  if(a.big)for(i=0;i<5;i++){
    q=i*.61+.36;
    var h=(13+7*sin(t*9+i)+9*p+17*crest)*(1-fold);
    dx=cos(q)*46;dy=-sin(q)*25;
    var tx=dx*(1.14-.63*fold);
    if(fold===1)continue;
    pull(g,dx,dy,tx,dy-h,-5+10*cos(q)*crest,8+3*crest,true);
    place(g,tx,dy-h,cos(q)*(.42-.93*crest-fold),(1-fold)*(1+.43*crest));
    poly(g,ink,[-5,0,0,-15,5,0]);
    poly(g,violet,[-3,0,0,-12,0,0]);g.restore();
  }
  g.restore();
}
X.kind('kneadFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,t=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(!M.visibleCaster(v,a)||t>=p.dur)return;
  var still=v.calmN,small=M.compact(v);
  if(!small&&d<.28){
    var open=out(t/.29),close=ramp(d/.28);
    g.save();X.KINDS.kata_man.draw(g,{s:a.s,sz:(a.big?.86:.74)*(.77+.23*open),dur:p.dur},
      .33*open+.67*close,time,v,a.ox-8*a.s,a.oy-4);g.restore();
  }
  surface(g,a,v,still?.2:t,still?0:d);
}});

function punch(g,a,v,t,i){
  var b=a.beats[i],big=a.big,last=i===a.times.length-1,still=v.calmN,small=M.compact(v);
  var lead=big?.29:.217,back=last?.47:big?.225:.145;
  var age=b?v.gclk-b.at:t-a.times[i],early=!big&&!i;
  if(age>=back||(!early&&age< -lead))return;
  var j=big?(i%3===2?0:i%3?-1:1):[-1,-1,1,1,0,0][i];
  var anchor=j*(big?48:27),ay=big?(j?19:35):j?-46:-55;
  var q=still?.66:b?1-ramp((age/back-.21)/.79):ramp((age+lead)/lead);
  var swell=still?1:b?1-ramp(age/.13):0;
  var rise=still?1:b?1-ramp((age/back-.52)/.48):out((age+(early?.83:lead))/.128);
  if(!rise)return;
  var k=rise*(small?.67:1)*(last?1.2:j?.77:.94);
  var x=anchor*(1-.68*q),y=big?ay-(j?28:36)*q:ay+13+(j?23:33)*q;
  var angle=big?pi-j*.78:-j*.33*q;
  place(g,a.x,a.y,0,1);
  if(!big)hoop(g,anchor,ay,k*1.03);
  else{
    place(g,anchor,ay,0,k);
    oval(g,0,0,16,7,plum);oval(g,0,-1,15,6,jam);oval(g,0,-2,14,5,cake);
    g.restore();
  }
  pull(g,anchor,ay,x,y,(big?-j*34:13*j)*sin(pi*q),k*(big?15:10),big);
  if(big){
    place(g,anchor,ay,0,k);
    stroke(g,-15,-2,14,-1,9,6,blush,rice);
    if(!small){drop(g,-12,3,.4,.81,false);drop(g,15,-3,-.42,.66,true);}
    g.restore();
  }
  place(g,x,y,angle,k);
  g.scale(1+.25*swell,1-.26*swell);
  fist(g,big||i>=4,big);g.restore();
  g.restore();
}
function crumbs(g,b,v,last){
  var q=(v.gclk-b.at)/(last?.51:.146);
  if(q>=1||v.calmN)return;
  var k=out(q),n=M.compact(v)?1:last?5:2;
  for(var i=0;i<b.hits.length;i++){
    var r=b.hits[i];
    place(g,r.x,r.y,0,1);g.globalAlpha*=1-ramp(q);
    for(var j=0;j<n;j++){
      var w=j*2*pi/n+i*2.4,h=(7+k*(last?18:8)),x=cos(w)*h,y=sin(w)*h*.67-sin(q*pi)*(last?15:6);
      stroke(g,x*.1,y*.1,x,y,-2,3,blush,rice);
      drop(g,x,y,w+q,.54+.36*(j%2),j===0);
    }
    g.restore();
  }
}
X.kind('kneadFists',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,t=v.gclk-a.at;
  if(!M.visibleCaster(v,a)||t>=p.dur)return;
  var n=a.beats.length;
  if(v.calmN){
    if(!a.end)punch(g,a,v,a.times[n],n);
  }else{
    for(var i=Math.min(n,a.times.length-1);i>=Math.max(0,n-2);i--)punch(g,a,v,t,i);
    if(n)crumbs(g,a.beats[n-1],v,!!a.end);
  }
}});
M.solo.katakuri={floor:0,delay:.13,span:.94,
  scene:function(g,p){
    var a=p.dough;if(!a||a.cut||a.end)return;
    for(var j=-1;j<=1;j+=2)stroke(g,a.ox+j*5,a.oy,a.ox+j*15,a.oy-13,j*8,5,blush,rice);
  },
  draw:function(g,p,t,v){
    var a=p.dough;if(!a||a.cut||!a.end)return;
    for(var i=0;i<a.party.length;i++){
      var w=v.vu[a.party[i]],r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      var k=sat((t-i*.036)/.76),x=w.x*16+8,y=w.y*16+6;
      for(var j=-1;j<=1;j+=2){
        var u=a.x+(x-a.x)*k+j*(24-18*k),h=a.y+(y-a.y)*k-34*sin(pi*k);
        stroke(g,u,h,u+(a.x-x)*.26,h+12*cos(pi*k),4*j,5,blush,rice);
        drop(g,u,h,2*j*k,1.3-.5*k,j>0);
      }
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#111639',iron='#35406a',blue='#1556aa',ice='#a4f7ff',white='#fffdf2';
var edge='#b7d0e7',red='#ee3d32',rust='#8e1833',gold='#ffba58';
function read(c,ev,i){
  var v=c.V,a=c.corner,e=ev[i],b={at:v.gclk,hits:[],push:[],taunt:[]};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.id===a.id&&e.last){
      if(h.t==='buff'&&h.s==='shd'&&h.p>0&&M.lastBuff(ev,i)&&M.ward(c,w,h,carry))b.ward=true;
      if(h.t==='leap'&&h.dash)b.land=[h.x*16+8,h.y*16+8];
      if(h.t==='ride'&&h.kind==='save')b.saved=h.aid;
      if(h.t==='taunt')b.taunt=h.ids;
    }
    if(w.u.side===c.u.side||w.u.veil||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='knock'&&!h.pull&&(w.x!==h.x||w.y!==h.y))
      b.push.push({id:h.id,x:w.x*16+8,y:w.y*16+8,dx:16*(h.x-w.x),dy:16*(h.y-w.y)});
  }
  if(!e.last){
    if(b.hits.length)c.sfx('guard').shake(.10);
    if(!c.calm&&a.beats.length===3){c.pose('back',.48,6);a.pose=c.v.skp;c.sfx('whirl');}
    return;
  }
  if(b.ward)c.sfx('shieldUp');
  if(!b.hits.length)return;
  c.boom('shieldSlam').shake(a.big?.38:.26).stop(a.big?.05:.03);
  if(c.calm)return;
  c.lunge().light(c.cx,c.cy,40,ice,.6,.25);
  for(i=0;i<Math.min(8,b.hits.length);i++){
    var z=b.hits[i];c.burst(z.x/16-.5,z.y/16-.8,[ice,red,white],c.lite?3:5,{spd:70,up:30,life:.4});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('walker',big),{guest:'walker',own:1,tier:big?5:4,
    motion:big?'방패 양쪽 날로 세 번 치고 한데 잠가 밀기':'모서리로 치고 돌아온 방패를 팔에 끼기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.70).castPose(edge).sfx('whirl');
      if(!c.calm)c.pose('back',.20,4).light(c.ux,c.uy,22,edge,.5,c.e.dur);
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o,dx=z[0]-o[0],dy=z[1]-o[1];
      var a=M.bindCast(c,'corner',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,angle:Math.atan2(dy,dx),
        len:16*Math.hypot(dx,dy),beats:[],times:M.beatTimes(c.S),pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('cornerDrive',{a:a,dur:c.e.dur+.88});
      c.fx('cornerDent',{a:a,dur:c.e.dur+.56});
    },cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.corner.pose)c.v.skp=null;
    }
  });
});

function jaw(g,small){
  poly(g,ink,[-17,0,-14,-7,4,-12,18,-3,8,5,-7,4]);
  poly(g,edge,[-15,-1,-13,-6,4,-10,16,-3,5,2,-6,3]);
  poly(g,iron,[-12,0,-10,-5,5,-8,12,-3,4,1]);
  poly(g,red,[-13,-1,-8,-6,4,-8,9,-5,3,-2]);
  poly(g,white,[-13,-6,4,-10,16,-3,4,-7]);
  if(!small)poly(g,gold,[-7,-2,-5,-6,4,-8,1,-6]);
}
function shield(g,big,k,open,small){
  if(big)for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);place(g,-4-open*9,-11-open*5,.12+.55*open,.97);
    jaw(g,small);g.restore();g.restore();
  }
  poly(g,ink,[-16,-10,-9,-19,8,-16,17,-5,15,10,1,21,-13,13]);
  poly(g,edge,[-14,-9,-8,-17,7,-14,15,-4,13,9,1,19,-11,12]);
  poly(g,white,[-14,-9,-8,-17,7,-14,13,-6,6,-10,-8,-12]);
  poly(g,ink,[-11,-9,-7,-14,6,-12,13,-4,10,8,1,16,-9,10]);
  poly(g,rust,[-10,-8,-6,-13,6,-11,12,-4,9,8,1,15,-8,9]);
  poly(g,red,[-10,-8,-6,-13,6,-11,12,-4,5,3,-10,0]);
  poly(g,ink,[-11,-4,1,-11,11,-4,8,8,1,13,-7,7]);
  poly(g,blue,[-9,-3,1,-9,9,-3,7,7,1,11,-6,6]);
  poly(g,k>.33?white:iron,[-8,-1,-5,-5,1,0,6,-6,9,-2,1,7]);
  poly(g,k>.66?ice:ink,[-6,-3,1,4,7,-4,1,7]);
  poly(g,k>0?gold:iron,[-3,-6,1,-10,5,-6,1,-2]);
  if(k<.95)poly(g,ink,[13,-6,6,-3,8,2,3,5,6,1,4,-4]);
  if(k<.5)poly(g,ink,[-11,10,-3,3,-4,7,4,6,-6,10]);
  if(!small)for(s=-1;s<=1;s+=2)P.oval(g,10*s,s*9,1.5,1.5,white);
}

function rush(g,a,t,d,lean){
  var b=a.beats,n=b.length,big=a.big,T=a.times,last=T[T.length-1];
  var fly=0,turn=0,open=0,h=0,brace=0;
  if(d>=0){
    var q=ramp(d/.44),end=a.end.land||[a.x,a.y];
    var lane=(end[0]-a.x)*cos(a.angle)+(end[1]-a.y)*sin(a.angle);
    fly=a.len+(lane+6-a.len)*q;turn=q*pi*2;open=.52*sin(q*pi);h=sin(pi*q)*16;
    stroke(g,0,5,lane,5,6,8*(1-q),blue,ice);
  }else if(big&&n<3){
    var start=n?T[n-1]:0,z=ramp((t-start)/(T[n]-start));
    fly=n?1-.47*sin(z*pi):out(z);
    fly=6+fly*(a.len-6);turn=(n+z)*pi*2/3;
    open=.75-.33*sin(pi*z);h=12+sin(pi*z)*9;
  }else{
    var load=big?ramp((t-T[2])/(last-T[2])):ramp(t/last);
    var drive=big?ramp((load-.65)/.35):ramp((load-.22)/.78);
    brace=big?sin(pi*load):0;open=big?(.75+.25*brace)*(1-drive):0;
    fly=(big?(a.len-5)*(1-out(load*1.9)):0)+5+drive*(a.len-5)-brace*11;
    turn=big?-.47*brace:-pi*2*(1-drive);h=big?12*(1-load):16*sin(pi*drive);
  }
  var home=d<0?0:ramp(d/.44),size=(big?1.02:.92)*(1-home*.59)*(1+.24*brace);
  g.save();g.globalAlpha*=1-ramp((d-.31)/.13);
  for(var s=-1;s<=1;s+=2){
    stroke(g,1,s*6,fly,s*11-h,-s*(h+3),4,blue,ice);
    if(!lean)stroke(g,fly-33,s*18-h,fly,s*9-h,-s*9,6,red,white);
  }
  place(g,fly,-h,turn,size);
  g.scale(.79+.21*cos(turn),1);shield(g,big,1,open,lean);g.restore();g.restore();
}
X.kind('cornerDrive',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.end,t=v.gclk-a.at,d=b?v.gclk-b.at:-1,lean=M.compact(v);
  if(d>.83)return;
  place(g,a.x,a.y,a.angle,1);
  if(v.calmN){
    stroke(g,1,5,a.len,5,0,4,blue,ice);
    if(!b){place(g,9,0,0,.73);shield(g,a.big,1,0,true);g.restore();}
  }else if(d<.44)rush(g,a,t,d,lean);
  g.restore();
  if(!b)return;
  var w=v.vu[a.id],r=M.worn(v,w,'vow');
  if(!r||r.a!==a||v.calmN)return;
  var q=out(d/.43);
  place(g,w.x*16+8,w.y*16+3,0,.7+.3*q);
  g.globalAlpha*=.68*(1-ramp((d-.48)/.32));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);poly(g,ice,[0,-17,15,-10,16,6,0,17,13,5,13,-9]);
    poly(g,blue,[0,-17,13,-9,13,5,0,17,11,5,11,-8]);g.restore();
  }
  g.restore();
}});
X.kind('cornerDent',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.beats[a.beats.length-1];if(!b)return;
  var d=v.gclk-b.at;if(d>.44)return;
  var q=v.calmN?.35:out(d/.44);
  g.save();g.globalAlpha*=1-q;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];place(g,h.x,h.y+2,a.angle,.62+q*.4);
    poly(g,red,[-9,-8,6,0,-9,8,-4,0]);poly(g,white,[-8,-7,7,0,-8,7,1,0]);g.restore();
  }
  for(i=0;i<b.push.length;i++){
    h=b.push[i];stroke(g,h.x,h.y+6,h.x+h.dx*q,h.y+6+h.dy*q,4,6,blue,ice);
  }
  g.restore();
}});

function carry(g,a,w,v,front,name,pose,step){
  var hand=M.wrist(a,name,pose),r=w.vow,k=r.shd.p/r.full,still=v.calmN;
  var d=v.gclk-a.end.at,held=still?1:ramp((d-.27)/.16);
  var block=r.block==null?0:1-ramp((v.gclk-r.block)/.29);
  var hit=still?0:block,l=!still&&w.lunge,bash=l?sin(pi*l.t):0;
  var walk=!still&&w.t<1?sin(pi*w.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  if(!held&&!block)return;
  var x=hand.x+2.2+3*bash+1.5*hit,y=hand.y-2-walk+hit;
  var angle=(step===2?-.28:.17)*walk+turn*bash+.15*hit;
  place(g,x,y,angle,hand.z*(a.big?.43:.38)*(1+.32*bash+.27*hit));
  g.globalAlpha*=Math.max(held,block);
  if(bash)stroke(g,-32,9,20,0,10,15,blue,ice);
  g.scale(.72+.28*(bash+hit),1);
  shield(g,a.big,k,bash+.52*hit,true);
  if(block){
    g.globalAlpha*=still?1:block;
    poly(g,white,[3,-19,19,-9,23,4,2,18,14,3,15,-7]);
    if(!M.compact(v))stroke(g,14,0,36,-17,-4,8,ice,white);
  }
  g.restore();
}
M.solo.walker={floor:1,delay:.11,span:.83,
  scene:function(g,p){
    var a=p.corner;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,4,6*s,a.len+6,6*s,s*4,2,blue,ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.corner;if(!a||!M.visibleCaster(v,a)||!a.end||v.calmN)return;
    var b=a.end,w=v.vu[a.id],x=w.x*16+8,y=w.y*16+11;
    if(b.saved){
      var saved=v.vu[b.saved];
      if(saved&&!saved.gone&&!saved.u.dead&&!saved.u.veil)
        stroke(g,saved.x*16+8,saved.y*16+13,x,y,9,7*sin(t*pi),blue,ice);
    }
    for(var i=0;i<b.taunt.length;i++){
      var u=v.vu[b.taunt[i]];
      if(!u||u.gone||u.u.dead||u.u.veil||u.u.hate!==a.id||u.u.hateT<=v.sim.t)continue;
      var q=ramp(t),px=u.x*16+8,py=u.y*16+12;
      place(g,px+q*(x-px),py+q*(y-py)+sin(q*pi)*10,a.angle+pi,.52*sin(q*pi));
      poly(g,rust,[-8,-6,7,0,-8,6,-5,0]);poly(g,gold,[-5,-5,8,0,-5,5,1,0]);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#0b1738',deep='#153970',blue='#1669cb',sea='#00bcdb',lit='#72faff',foam='#f4ffff',
  gold='#ffb747',pearl='#fff1a5',rose='#ff5489',blush='#ffb2bd';

function read(c,events,i){
  var a=c.brine,v=c.V,e=events[i],b={at:v.gclk,hits:[],push:[]},big=a.big;
  a.beats.push(b);
  if(e.last)a.end=b;

  a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,events,i,'atk',wear);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys')b.hits.push(h.id);

    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+8,tx:h.x*16+8,ty:h.y*16+8});
  }
  if(e.t!=='beat')return;
  if(big&&e.i===1&&!c.calm){c.pose('sink',.48,5).sfx('wind');a.pose=c.v&&c.v.skp;}
  if(!b.hits.length&&!b.push.length)return;
  a.wall=b;
  var x=e.from[0]+1.2*a.s,y=e.from[1];
  if(!c.calm)for(var j=0;j<Math.min(6,b.hits.length);j++){
    var t=v.vu[b.hits[j]];
    c.burst(t.x,t.y,[lit,foam],e.last?4:3,{spd:90,up:80,grav:190,life:.5,size:2.2});
  }
  if(big&&!e.last){c.sfx('punch').shake(.2).stop(.03);return;}
  if(!big&&e.last){c.boom('water').shake(.18);return;}
  c.boom(big?'boom':'slam').sfx('water').shake(big?.5:.34).stop(big?.1:.09);
  if(c.calm)return;
  c.flash(foam,big?.1:.07).light(x,y,48,lit,.8,.5);
  if(big)c.wash(blue,.1,.8);
  c.fx('crack',{x:x,y:y+.4,r:big?46:32,n:10,c:lit,dur:2.3});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('koby',big),{guest:'koby',own:1,tier:big?5:4,
    motion:big?'큰 파도와 함께 치고 물살을 손에 감기':'주먹에 물방울을 모아 내지르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.9:1.5).castPose(lit).sfx('water');
      var a=M.bindCast(c,'brine',read,{big:big,beats:[],times:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1});
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      c.fx('brineSurf',{a:a,dur:c.e.dur+1});
      c.fx('brineFist',{a:a,dur:c.e.dur+.57});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.brine.pose)c.v.skp=null;
    }
  });
});


function glove(g,big,open,small){
  var trim=big?gold:lit;
  if(!small){
    poly(g,ink,[-57,-18,-11,-13,-11,14,-57,19]);
    poly(g,'#9cbbe5',[-55,-16,-14,-11,-14,12,-55,17]);
    poly(g,foam,[-55,-16,-17,-11,-21,0,-55,7]);
    poly(g,'#5984c3',[-55,10,-21,3,-18,8,-55,14]);
  }
  if(big){
    place(g,-11,-7,.06+open*.55,small?.66:1);
    poly(g,ink,[0,6,-29,6,-49,-9,-29,-6,-40,-17,-18,-12]);
    poly(g,gold,[-3,4,-29,4,-44,-7,-23,-3,-35,-14,-19,-10]);
    poly(g,lit,[-3,4,-27,3,-36,-3,-17,0,-28,-10,-17,-6]);
    g.restore();
  }
  poly(g,ink,[-19,-13,6,-20,22,-20,29,-16,32,-11,32,10,25,17,5,17,-19,11]);
  poly(g,big?blue:'#9bd4ef',[-9,-10,6,-17,22,-17,29,-12,29,9,24,14,6,15,-10,10]);
  poly(g,big?sea:foam,[-5,-10,8,-16,20,-15,18,5,4,10,-7,8]);
  poly(g,foam,[-8,-12,6,-18,22,-18,27,-14,8,-14,-5,-5]);
  if(!small)for(var i=0;i<4;i++){
    var y=-17+i*8,x=i===3?29:i===0?30:32;
    poly(g,ink,[14,y+1,26,y-2,x,y+1,x,y+7,26,y+9,13,y+7]);
    poly(g,big?gold:'#c5eaff',[14,y,25,y-1,x-2,y+2,x-2,y+6,25,y+7,14,y+5]);
    poly(g,big?pearl:foam,[16,y,25,y-1,x-2,y+2,25,y+4,20,y+2]);
  }
  poly(g,ink,[-3,0,6,4,15,1,21,3,24,10,21,16,7,18,-5,11]);
  poly(g,big?lit:foam,[-4,3,6,7,15,4,19,6,21,10,19,14,7,15,-4,10]);
  poly(g,big?sea:'#8db3e4',[-3,9,8,12,20,9,19,14,7,15,-4,10]);
  poly(g,ink,[-31,-17,-17,-16,-6,-12,-5,12,-19,16,-31,17,-24,0]);
  poly(g,trim,[-28,-15,-18,-14,-7,-11,-7,11,-20,14,-28,15,-21,0]);
  poly(g,deep,[-23,-13,-10,-10,-8,8,-22,13,-17,0]);
  poly(g,sea,[-23,-12,-14,-9,-12,0,-20,9,-16,0]);
  poly(g,ink,[-10,-15,-4,-17,0,13,-8,16]);
  poly(g,rose,[-8,-14,-5,-15,-2,12,-6,14]);
  poly(g,blush,[-8,-14,-5,-15,-4,-7,-7,-4]);
  if(!small){
    poly(g,ink,[-26,0,-15,-10,-8,0,-15,11]);
    poly(g,trim,[-23,0,-15,-7,-10,0,-15,8]);
    poly(g,blue,[-20,0,-15,-5,-12,0,-15,5]);
    poly(g,foam,[-20,0,-15,-5,-14,-1]);
  }
  var d=20+open*7;
  poly(g,ink,[-6,10,-16,d-4,-28,d-4,-43,d-10,-31,d+2,-18,d+4,-4,15]);
  poly(g,rose,[-6,10,-16,d-3,-28,d-3,-39,d-8,-28,d+1,-18,d+2,-4,14]);
  poly(g,blush,[-6,10,-16,d-3,-28,d-3,-19,d]);
}
function drop(g,x,y,a,z){
  place(g,x,y,a,z);
  g.fillStyle=sea;g.beginPath();g.moveTo(-8,0);g.bezierCurveTo(8,-13,8,13,-8,0);g.fill();
  oval(g,1,-1,2.1,1.6,foam);g.restore();
}

X.kind('brineSurf',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN)return;
  var b=a.wall,n=a.beats.length,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(a.big&&n>=a.times.length-1&&d<.38){
    var lift=v.gclk-a.beats[a.times.length-2].at;
    place(g,a.x,a.y,0,1);g.scale(a.s*1.29,.96);
    X.KINDS.ko_wave.draw(g,{dur:1,go:.66,s:1,sz:.67},lift,time,v,5,0);
    g.restore();
  }
  if(!b)return;
  var end=b===a.end,q=(v.gclk-b.at)/(end?(a.big?.9:.75):.4);
  if(q>=1)return;
  var h=end?(a.big?34:24):13,r=end?(a.big?62:52):26;
  g.save();X.KINDS.ko_ring.draw(g,{r:r,h:h,n:small?6:9},q,time,v,a.x+(end?0:a.s*16),a.y+6);g.restore();
  if(!end||q>.65)return;
  for(var i=0;i<b.push.length;i++){
    var m=b.push[i],u=v.vu[m.id];
    if(!u||u.gone||u.u.veil)continue;
    stroke(g,m.x,m.y+3,m.tx,m.ty+3,4,8*(1-q/.65),blue,lit);
  }
}});
X.kind('brineFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.beats.length,b=a.beats[n-1],d=b?v.gclk-b.at:0,t=v.gclk-a.at;
  var still=v.calmN,small=M.compact(v),last=a.end,heavy=a.big&&n>=a.times.length-1;
  if(last&&d>.56)return;

  var gap=n&&!last?a.times[n]-a.times[n-1]:.22;
  var hold=last?1:n?1-ramp(d/Math.min(.21,gap*.86)):0;
  var thrust=still?0:hold,load=still?0:heavy&&!last?ramp((d-.15)/.33):0;
  var k=last?(still?1:ramp((d-.1)/.34)):0;
  var size=still?.62:(.54+.2*out(t/.16)+.10*thrust+(heavy?.18:0))*(1-.85*k);
  var x=still?6:8+thrust*20+4*load,y=still?-29:-31+thrust*10+16*load;
  if(k<1){
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.s,1);g.globalAlpha*=1-k;
    if(!small&&(!n||load)){
      var q=n?load:ramp(t/a.times[0]);
      for(var i=0;i<8;i++){
        var r=72-53*q,ang=i*pi/4+q*1.5;
        drop(g,x+r*cos(ang),y+r*.72*sin(ang),ang+pi,.8);
      }
    }
    place(g,x,y,still?0:thrust*.09-load*.23+(n%2?-.11:0),size);
    if(thrust){
      stroke(g,-111,-9,-5,-12,4,6*thrust,blue,lit);
      stroke(g,-92,9,-21,9,-6,9*thrust,sea,foam);
      if(!small&&b.hits.length){

        place(g,30,0,0,thrust);
        poly(g,lit,[-4,2,-16,-31,4,-13,13,-26,10,-5,33,-10,16,0,27,5,11,5,23,27,4,12,-4,29]);
        poly(g,foam,[-2,0,-10,-23,5,-9,10,-16,7,-3,25,-7,12,0,19,4,7,3,16,20,2,9,-3,22]);
        for(i=-1;i<=1;i+=2){
          stroke(g,4,0,-37,32*i,32*i,10,sea,foam);
          drop(g,-26,34*i,-3*i,.75);
        }
        g.restore();
      }
    }
    glove(g,a.big,.47*load+.72*thrust,false);
    g.restore();g.restore();
  }
  if(!b||d>(last?.54:.2))return;
  var u=still?.27:out(d/(last?.54:.2));
  for(var z=0;z<b.hits.length;z++){
    var h=v.vu[b.hits[z]];if(!h||h.gone||h.u.veil)continue;
    var px=h.x*16+8,py=h.y*16+9,s=(z+n)%2?1:-1;
    place(g,px,py,0,1);g.globalAlpha*=1-u;
    stroke(g,-4*s,4,(7+9*u)*s,-8-5*u,-4*s,last?6:4,sea,foam);
    if(last&&!small)drop(g,s*(5+10*u),3-21*sin(pi*u),-1.2+2*u,.87);
    g.restore();
  }
}});

function wear(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,hit=!still&&w.hit;
  var jab=l?sin(pi*l.t):0,back=hit&&hit.t>0?sin(pi*hit.t):0,walk=!still&&w.t<1?sin(pi*w.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var dir=(-.46+q.angle+.42*walk*(step===1?1:-1)-.56*back)*(1-jab)+turn*jab;
  place(g,q.x,q.y,dir,q.z*(a.big?.235:.21)*(1+jab*.52+.16*back));
  if(jab)stroke(g,-34,8,50,-2,-13,11*jab,sea,foam);
  glove(g,a.big,jab+walk*.55,true);
  g.restore();
}
M.solo.koby={floor:0,delay:.17,span:.81,
  scene:function(g,p){
    var a=p.brine;if(!a||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2){
      var t=sin(pi*p.h),x=p.x+s*(29+8*t);
      stroke(g,x,p.y+7,p.x,p.y-20,s*20,5*t,blue,lit);
    }
  },
  draw:function(g,p,t,v){
    var a=p.brine;if(!a||!a.end||v.calmN)return;
    var w=M.visibleCaster(v,a),r=w&&M.worn(v,w);if(!r||r.a!==a)return;
    var x=w.x*16+8+(w.u.face<0?-5:5),y=w.y*16+3;
    for(var i=0;i<6;i++){
      var q=ramp((t-i*.044)/.77),h=sin(pi*q),b=i*pi/3;
      var px=a.x+cos(b)*53,py=a.y+sin(b)*32;
      var tx=px+(x-px)*q,ty=py+(y-py)*q-h*(24+i%3*7);
      stroke(g,px,py,tx,ty,-h*27,4*h,blue,lit);
      drop(g,tx,ty,Math.atan2(y-py-80*cos(pi*q),x-px),1.35*h);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var B=D.stellar.brush,sat=B.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#102044',navy='#183e88',blue='#2274e7',sky='#40ceff',ice='#aeffff',white='#faffff',
    gold='#ffb82f',sun='#fff4a4',mint='#64ffbd',sea='#136979';
function read(c,events,i){
  var a=c.canopy,v=c.V,e=events[i],given=Object.create(null),b={at:v.gclk,heal:[],clean:[],quick:[]};
  a.pulses.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;

    if(a.pulses.length===1&&h.t==='buff'&&h.s==='shd'&&h.p>0&&!given[h.id]){
      given[h.id]=true;
      if(M.lastBuff(events,i)&&M.ward(c,w,h,guard))a.allies.push(h.id);
    }
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.v>0&&h.by===a.id)b.quick.push(h.id);
  }
  if(e.last)c.boom('holy');
  else if(a.pulses.length===1)c.sfx('shieldUp');
  else if(b.heal.length)c.sfx('heal');
  if(!c.calm&&c.v)c.light(c.v.x,c.v.y,e.last?44:26,e.last?ice:sky,e.last?.5:.28,.26);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sue',big),{guest:'sue',own:1,tier:big?5:4,
    motion:big?'유리 지붕을 닫아 네 번 회복하기':'유리 방패를 펼쳐 두 번 회복하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.7:.43).castPose(sky);
      if(!c.calm)c.pose('rise',.42,big?4:2);
      var a=M.bindCast(c,'canopy',read,{big:big,s:c.u.face<0?-1:1,allies:[],pulses:[],source:c.v});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('glassHouse',{a:a,dur:c.e.dur+.88});
        c.fx('glassLeaf',{a:a,dur:c.e.dur+.83});
      }
    },cancel:M.cancelCast
  });
});
function jewel(g,x,y,r,size,big){
  place(g,x,y,r,size);
  poly(g,ink,[0,-7,5,-1,5,2,0,7,-5,2,-5,-1]);
  poly(g,big?gold:blue,[0,-6,4,0,0,6,-4,0]);
  poly(g,big?sun:ice,[0,-6,4,0,-1,-1,-4,0]);
  poly(g,white,[0,-6,-1,-1,0,4,-4,0]);g.restore();
}
function arc(g,x,y,r,h,start,end,w,c){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,h,0,start,end);g.stroke();
}

function buckler(g,big,k,spread,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s*(.61+.39*spread),1);
    poly(g,ink,[0,-7,2,-6,6,-6,6,-1,5,3,0,8]);
    poly(g,s<0?sky:blue,[0,-6,2,-5,5,-5,5,-1,4,3,0,7]);
    poly(g,s<0?ice:sky,[0,-6,2,-5,5,-5,2,-3,0,5]);
    poly(g,navy,[0,6,4,1,4,3,0,7]);
    if(k>.36){
      var h=(k-.36)*5;
      poly(g,ink,[1,-5,6,-5-h,6,-4,2,-3]);
      poly(g,big?gold:ice,[1,-5,5,-5-h*.65,5,-4,2,-4]);
    }
    if(big&&k>.68&&!small){
      poly(g,ink,[5,-3,8,-5,7,0,4,3]);
      poly(g,sun,[5,-2,7,-4,6,0,4,2]);
    }
    g.restore();
  }
  jewel(g,0,-1,0,.49,big);
  if(k<.58)poly(g,ink,[-5,-3,-1,0,-3,1,1,5,-1,1,1,0]);
}
function guard(g,a,w,v,front,name,pose){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,small=M.compact(v);
  var step=still||w.t>=1?0:sin(pi*w.t),l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.048)/.29);
  var born=still?0:1-ramp((v.gclk-a.at-.12)/.4);
  var hand=M.wrist(r,name,still?'':pose),x=hand.x+3.12-.84*step+2*h-1.3*block;
  var y=hand.y-.6+1.65*step-1.6*h-.6*block;
  place(g,0,-5,turn*h,1);
  if(h&&!small)stroke(g,x-8,y+11,x+4,y-3,9,6*h,a.big?gold:sky,white);
  place(g,x,y+5,-.16+.41*step+.52*h+.18*block,(.52+.17*k+.39*block+.18*born)*(small?.89:1));
  if(block){
    arc(g,0,0,9,10,-1.4,1.4,2.8*block,sky);
    arc(g,0,0,10,11,-1.22,1.22,1.4*block,white);
  }
  buckler(g,a.big,k,.32+.68*Math.max(block,born,h)-.3*step,small);
  if(block)B.spark(g,7,-3,7*block,white,1);
  g.restore();g.restore();
}

function crown(g,z,small){
  place(g,0,-44,0,z);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[1,4,3,-3,15,-6,11,1,6,4]);
    poly(g,gold,[2,3,4,-2,13,-5,10,0,5,3]);
    poly(g,white,[3,1,4,-2,13,-5,7,-2]);
    poly(g,sky,[5,3,10,0,16,-2,11,3]);
    g.restore();
  }
  jewel(g,0,-1,0,1.26,true);
  if(!small)B.spark(g,-2,-5,4,white,1);
  g.restore();
}
function pane(g,r,b,t,y,z,small,last){

  poly(g,'rgba(48,149,255,.25)',[r,b,t,y,t*.74,y+3,r*.8,b+3]);
  poly(g,'rgba(114,240,255,.29)',[r,b,t,y,t*.88,y+1,r*.96,b+1]);
  poly(g,'rgba(103,204,255,.095)',[0,b+5,r,b,t,y,0,y+5]);
  if(!small){
    poly(g,'rgba(177,255,255,.27)',[t*.73,y+3,t*.56,y+4,r*.67,b+4]);
    poly(g,'rgba(229,255,255,.53)',[t*.8,y+2,t*.76,y+2,r*.75,b+4]);
    B.line(g,r*.8,b+3,t*.74,y+3,.73,ice,.53);
    B.line(g,t,y,0,y+5,.84,ice,.54);
  }
  B.line(g,r,b,t,y,3.5,navy,1);
  B.line(g,r,b,t,y,2,sky,1);
  B.line(g,r-1,b,t-1,y,.84,white,1);
  if(!last)jewel(g,t,y,.25,z*.71,false);
}
function roof(g,a,v,small){
  var n=a.pulses.length,still=v.calmN,end=a.end?v.gclk-a.end.at:0;
  if(end>.57||!n)return;
  var scale=small?.77:1,s=still?1:out((v.gclk-a.at+.04)/.26);
  var flash=still?0:1-ramp((v.gclk-a.pulses[n-1].at)/.32);
  var fade=still?0:ramp((end-.18)/.38);
  g.save();g.globalAlpha*=1-fade;
  g.scale(scale*(.42+.58*s+.07*flash),scale*(1-.06*flash));
  var wall=[46,43,31,0],top=[13,-14,-33,-44];
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(side,1);
    var r=wall[0],b=top[0];
    for(var i=0;i<Math.min(3,n);i++){
      var z=still?1:out((v.gclk-a.pulses[i].at+.04)/.42);
      var t=r+(wall[i+1]-r)*z+sin(pi*z)*7,y=b+(top[i+1]-b)*z;
      pane(g,r,b,t,y,z,small,i===2);
      if(!small&&z<1)B.spark(g,t,y,5,white,1);
      r=t;b=y;
    }

    if(n<3||r>.3)jewel(g,r,b,.42,.94,true);
    g.restore();
  }
  arc(g,0,13,46,12,0,2*pi,2.6,blue);
  arc(g,0,13,46,12,0,pi,1.2,white);
  if(!small){
    arc(g,0,13,42,10,0,2*pi,.79,ice);
    if(n>=3)arc(g,0,7,42,46,pi*1.13,pi*1.38,2.3,ice);
    for(var j=-1;j<=1;j+=2)jewel(g,39*j,19,.26*j,.81,true);
  }
  if(n>=3)crown(g,still?1:out((v.gclk-a.pulses[2].at-.18)/.24)*(1+.24*flash),small);
  if(a.end&&!still){
    var z=out(end/.41);
    arc(g,0,5,46+16*z,48+11*z,pi,2*pi,3.6*(1-z),white);
    B.spark(g,0,-44,12*flash,sun,1);
  }
  g.restore();
}

X.kind('glassHouse',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at;
  place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.s,1);
  if(a.big)roof(g,a,v,small);
  else{
    var d=a.end?v.gclk-a.end.at:0,q=still?1:out((t+.04)/.38),r=12+24*q;
    g.globalAlpha*=1-ramp(d/.56);
    oval(g,0,6,r,8,'rgba(43,131,255,.27)');
    arc(g,0,6,r,8,0,2*pi,1.35,ice);
    if(!small)for(var j=-1;j<=1;j+=2){
      var close=still?0:ramp((d-.12)/.45),burst=still||!a.end?0:1-ramp(d/.32);
      place(g,j*r,6,0,1);g.scale(j,1);
      for(var i=2;i>=0;i--){
        var k=out(q*1.44-i*.2),z=1-.14*i;
        place(g,3,-1,.14+i*.55*k+.57*close-.25*burst,z*(.52+.48*k));
        poly(g,ink,[-4,1,-4,-13,5,-27,8,-12,3,2]);
        poly(g,blue,[-3,0,-3,-13,5,-24,7,-12,2,1]);
        poly(g,sky,[-3,0,-3,-13,5,-24,2,-12]);
        poly(g,white,[-3,-5,-3,-13,5,-24,-1,-12]);
        poly(g,ice,[1,-1,6,-13,5,-8]);
        if(burst)B.spark(g,5,-25,6*burst,white,1);
        g.restore();
      }
      jewel(g,1,-2,.5,.99,false);g.restore();
    }
  }
  g.restore();
}});

function bubble(g,big,d,still,small){
  var rise=still?1:out((d+.06)/.32),bend=still?0:ramp((d-.31)/.31);
  var size=(big?10.45:11.35)*(1-.32*bend)*(small?.84:1);
  g.save();g.globalAlpha*=1-bend;
  oval(g,0,0,size,size,'rgba(85,183,255,.11)');
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var end=pi*.5-rise*pi;
    arc(g,0,0,size,size,end,pi*.5,2.1,navy);
    arc(g,0,0,size,size,end,pi*.5,1.45,big?gold:sky);
    arc(g,0,0,size-1,size-1,end,pi*.5,.86,white);
    if(rise<1)jewel(g,cos(end)*size,sin(end)*size,end,.55,big);
    if(!small&&rise>.73&&s===-1)arc(g,0,0,size-3,size-3,-1.12,-.53,1.71,white);
    g.restore();
  }
  if(rise>.9&&!small)B.spark(g,-size*.66,-size*.69,3.6,white,1);
  g.restore();
}
function recipient(v,a,j){
  var w=v.vu[a.allies[j]],r=w&&w.vow;
  if(r&&r.a===a&&M.worn(v,w,'vow')&&v.onScreen(w.x,w.y))return w;
}
function pulse(g,b,v,still,small){
  var d=v.gclk-b.at;if(d>=.46)return;
  var t=still?.5:out(d/.45),lists=[b.heal,b.clean,b.quick],n=0;
  g.save();g.globalAlpha*=still?1:1-ramp((d-.21)/.25);
  for(var i=0;i<lists.length;i++){
    for(var j=0;j<lists[i].length;j++){
      var w=v.vu[lists[i][j]];
      if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      var s=w.u.face<0?-1:1;
      place(g,w.x*16+8,w.y*16+12,0,small?.76:1);g.scale(s,1);
      if(i===0){
        var x=-7-3*sin(pi*t),y=-11*t;
        poly(g,sea,[x-4,y-1.5,x+4,y-1.5,x+4,y+1.5,x-4,y+1.5]);
        g.fillStyle=sea;g.fillRect(x-1.5,y-4,3,8);
        g.fillStyle=mint;g.fillRect(x-3,y-1,6,2);g.fillRect(x-1,y-3,2,6);
        g.fillStyle=white;g.fillRect(x-1,y-1,2,2);
      }else if(i===1){
        for(var k=-1;k<=1;k+=2){
          var r=6+10*t;
          poly(g,'#f0dbff',[k*r,-5,k*(r+4),-10,k*(r+3),-5,k*(r+1),-3]);
        }
      }else{
        g.translate(0,3-6*t);
        poly(g,gold,[-4,2,0,-2,4,2,0,1]);poly(g,sun,[-3,1,0,-2,3,1,0,0]);
      }
      g.restore();if(++n>=(small?6:14))break;
    }
    if(n>=(small?6:14))break;
  }
  g.restore();
}
X.kind('glassLeaf',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),d=v.gclk-a.at;
  for(var i=0;i<a.pulses.length;i++)pulse(g,a.pulses[i],v,still,small);
  if(a.end)d=v.gclk-a.end.at;
  if(d>.71||a.big&&a.end&&!small)return;
  var n=0;
  for(var j=0;j<a.allies.length;j++){
    var z=recipient(v,a,j);if(!z)continue;
    var t=still?0:d-Math.min(n,4)*.032;
    if(t>=0){
      place(g,z.x*16+8,z.y*16+6,0,1);
      bubble(g,a.big,t,still,small);g.restore();
    }
    if(++n>=(small?4:8))break;
  }
}});

M.solo.sue={floor:0,delay:.08,span:.94,
  scene:function(g,p){
    var a=p.canopy,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var u=sin(pi*p.h),f=out(p.h*5);
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+i*(9+6*u),p.y+3-8*u,i*(.2+.54*u),f);
      g.scale(i,1);
      poly(g,ink,[-2,-5,4,-10,4,4,-1,7,-3,2]);
      poly(g,blue,[-1,-5,3,-8,3,4,-1,6,-2,2]);
      poly(g,ice,[1,-6,3,-8,3,4,1,2]);
      jewel(g,0,0,0,.58,a.big);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.canopy;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var count=0;
    for(var j=0;j<a.allies.length;j++){
      var z=recipient(v,a,j);if(!z)continue;
      var u=sat(t*1.31-count*.044),q=ramp(u*1.5);
      var x=z.x*16+8,y=z.y*16+6,dx=x-p.x,dy=y-p.y;
      var lift=sin(q*pi),r=count%2?-1:1;
      var px=p.x+dx*q+r*lift*(20+3*(count%3)),py=p.y-45+(dy+45)*q-7*lift;
      if(q<1){
        stroke(g,p.x,p.y-45,px,py,12*r*lift,4*lift,sky,white);
        jewel(g,px,py,r*q*pi,.82,true);
      }
      if(u>.56&&u<1){
        place(g,x,y,0,1);bubble(g,true,(u-.56)*1.6,false,false);g.restore();
      }
      if(++count>=7)break;
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var night='#111931',indigo='#273880',blue='#3283ed',sky='#58b8ff',ice='#69faff',white='#efffff',violet='#936aff',red='#ff405c';
function read(c,events,i){
  var a=c.fulgur,v=c.V,e=events[i],b={at:v.gclk},id=e.ids&&e.ids[0],w=v.vu[id];
  a.beats.push(b);if(e.last)a.end=b;
  if(w&&!w.gone)a.tid=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&a.big&&h.t==='buff')M.wearEvent(c,events,i,'ctr',carry);
    if(h.id!==id||!w||w.gone||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil)b.hit=id;
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var m=w.u.st.mark;
      if(m&&m.p===a.power&&(!c.ally||m.by===a.id))M.clasp(c,w,'st','mark',brand);
    }
  }
  if(!b.hit)return;
  var x=w.x,y=w.y,big=a.big;
  if(!e.last){
    if(e.t==='ultPulse'){
      if(!c.calm)c.light(x,y,22,sky,.45,.14);
      return;
    }
    c.sfx('zap').shake(big?.2:.16);
    if(c.calm)return;
    c.light(x,y,big?40:36,white,.7,.2);
    if(big){c.pose('rise',.45,5);a.pose=c.v&&c.v.skp;}
    else{
      c.stop(.04).lunge().ghost(-c.dx*.4,-c.dy*.4,sky,.35,.5);
      c.spray(x,y-.2,[sky,ice,white],12,c.ang,.8,{spd:130,up:20,life:.35,size:2});
    }
    return;
  }
  c.boom(big?'thunderBig':'yoruCut').shake(big?.45:.28).stop(big?.09:.06);
  if(c.calm)return;
  c.light(x,y,44,white,.85,.35);
  c.fx('crack',{x:x,y:y+.3,r:big?34:18,n:big?9:6,c:sky,dur:2.2});
  if(big){
    c.flash(white,.1).ring(x,y+.2,58,sky,{dur:.45,w:3});
    c.fx('stain',{x:x,y:y+.3,r:26,c:night,c2:sky,dur:2.6});
    c.spray(x,y,[sky,ice,white,night],22,-pi/2,2.8,{spd:130,up:50,life:.55,size:2});
  }else{
    b.angle=c.ang-a.s*.85;
    if(v.skLast[a.id]===c)c.lunge();
    c.spray(x,y-.2,[sky,white,indigo],12,b.angle,.5,{spd:130,up:16,life:.45,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sasuke',big),{guest:'sasuke',tier:big?5:4,own:1,
    motion:big?'먹구름에서 벼락을 불러 칼에 감기':'번개를 찔러 넣고 비스듬히 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.65:1.1).castPose(sky).sfx('sasukeBirds');
      if(!c.calm)c.light(c.ux,c.uy-.2,29,sky,.51,.4).pose(big?'rise':'back',big?.4:.62,big?4:5);
      var m=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'fulgur',read,{big:big,s:c.dx<-.01?-1:1,tid:M.castTarget(c),times:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+8,tx:c.cx*16+8,ty:c.cy*16+8,beats:[],power:m.p,pose:c.v&&c.v.skp});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      if(big&&!c.calm)c.fx('star',{x:c.ux+a.s*.15,y:c.uy-.5,s:7,c:red,dur:.3});
      c.fx('fulgurStorm',{a:a,dur:c.e.dur+.78});
      c.fx('fulgurSword',{a:a,dur:c.e.dur+.47});
    },
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.skp===c.fulgur.pose)c.v.skp=null;
    }
  });
});

function fork(g,x,y,u,v,t,width){
  var d=Math.hypot(u-x,v-y),h=Math.min(7,d*.16)*(1+.31*sin(t*23));
  if(d<1||width<.02)return;
  place(g,x,y,Math.atan2(v-y,u-x),1);
  g.lineJoin='bevel';g.beginPath();g.moveTo(0,0);g.lineTo(d*.21,h*.35);g.lineTo(d*.33,h*.84);
  g.lineTo(d*.51,-h);g.lineTo(d*.48,h*.64);g.lineTo(d*.72,-h*.42);g.lineTo(d,0);
  if(d>45){g.moveTo(d*.33,h*.84);g.lineTo(d*.26,h*1.68);g.lineTo(d*.42,h*1.41);g.lineTo(d*.48,h*2.11);}
  g.lineWidth=width*3;g.strokeStyle=blue;g.stroke();
  g.lineWidth=width*1.85;g.strokeStyle=ice;g.stroke();
  g.lineWidth=width;g.strokeStyle=white;g.stroke();
  g.restore();
}

function blade(g,big,t,open,lean){
  var light=big?violet:sky;
  poly(g,night,[-12,-2,4,-2,4,2,-12,2]);
  poly(g,light,[-13,0,-10,-2,-6,0,-10,2]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    place(g,2,0,.17*open,1);
    poly(g,night,[-6,0,-9,10,1,6,11,6,17,3,25,5,41,0]);
    poly(g,light,[-4,1,-7,8,2,4,10,5,19,2,25,4,38,0]);
    poly(g,white,[-6,7,2,3,12,4,20,1,9,3,1,2]);
    poly(g,indigo,[0,1,5,4,19,1,24,3,36,0]);g.restore();
    g.restore();
  }
  poly(g,night,[3,-2,24,-3,34,-2,50,-5,44,1,19,3,3,2]);
  poly(g,ice,[5,-1,25,-2,36,-1,49,-4,42,1,18,2,5,1]);
  poly(g,blue,[6,-1,28,-2,18,0,38,-1,12,1]);
  poly(g,white,[5,2,31,-1,24,1,48,-4,40,1,11,3]);
  poly(g,night,[-4,0,3,-5,10,0,3,5]);poly(g,big?red:sky,[-2,0,3,-3,9,0,3,3]);
  poly(g,white,[1,0,3,-2,6,0,3,1]);
  if(!lean||open>.55)fork(g,7,-1,49,-4,t,1.14+.65*open);
  if(!lean&&open>.1)fork(g,5,1,35,7*open,t+.13,1.2*open);
}

function accent(g,v,k,b,t,span,x,y){
  if(t<0||t>=span)return;
  g.save();b.sd=47;b.dur=span;
  X.KINDS['sasuke_'+k].draw(g,b,t/span,v.time,v,x,y);g.restore();
}
X.kind('fulgurStorm',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),h=v.vu[a.tid];if(!w||h&&(h.gone||h.u.veil))return;
  var x=h?h.x*16+8:a.tx,y=h?h.y*16+8:a.ty,s=a.s,b=a.beats,n=b.length,z=a.end;
  var t=v.gclk-a.at,d=z?v.gclk-z.at:-1,lean=M.compact(v);
  if(d>.73)return;
  if(v.calmN){
    place(g,x,y+4,0,1);
    for(var k=-1;k<=1;k+=2)stroke(g,0,0,k*21,-5,k*4,4,indigo,ice);
    if(a.big)poly(g,blue,[-4,-34,7,-40,1,-31,5,-32,-4,-17,-1,-27,-6,-25]);
    g.restore();return;
  }
  if(!a.big){
    if(b[0]&&b[0].hit)accent(g,v,'spear',{tid:a.tid,w:.15,lean:lean},v.gclk-b[0].at+.26,.72,a.x,a.y);
    if(z&&z.hit)accent(g,v,'cut',{tid:a.tid,a:z.angle,len:78,w:4.6},d+.05,.65);
    return;
  }
  accent(g,v,'sky',{},t,2.05,x,y);
  if(!lean&&!z&&t>0){

    g.save();g.globalAlpha*=.76*ramp(t/.2);
    for(var j=-1;j<=1;j+=2){
      var drift=sin(9*t+j)*3;
      fork(g,x+j*(62-8*ramp(t*3)),y-49,x+j*(13+drift),y-44+drift,t+j,.88);
      stroke(g,x+j*55,y-43,x+j*14,y-44,5,1.6,violet,ice);
    }
    g.restore();
  }
  if(!n)return;
  var last=b[n-1],dt=v.gclk-last.at;
  if(last.hit&&dt<(z?.47:.23)){
    var q=1-ramp(dt/(z?.47:.23)),side=n%2?s:-s;
    fork(g,x+(z?3:side*(n===3?6:33)),y-(z?72:n===3?64:46),x,y-3,t,(z?3.1:n===3?2:1.28)*q);
    if(z&&!lean)for(j=-1;j<=1;j+=2)fork(g,x,y,x+42*j,y-19+27*(1-q),t+j,1.45*q);
  }
}});

X.kind('fulgurSword',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.beats,n=b.length,z=a.end,big=a.big,t=v.gclk-a.at,still=v.calmN,s=a.s;
  var d=z?v.gclk-z.at:-1,h=v.vu[a.tid],lean=M.compact(v);
  if(big&&!still&&b[2]&&b[2].hit&&h&&!h.gone&&!h.u.veil)
    accent(g,v,'beast',{tid:a.tid,s:1.2,dx:24*s,tilt:.85*s,flip:-s,lean:lean},v.gclk-b[2].at-.11,.76);
  if(z&&(big||d>.41))return;
  var x=w.x*16+8+(w.skp?w.skp.ox:0),y=w.y*16+8+(w.skp?w.skp.oy:0);
  var dx=h?h.x-w.x:a.tx-x,dy=h?h.y-w.y:a.ty-y;
  var ang=Math.atan2(dy,s*dx),u=still?.7:ramp(t/a.times[0]);
  var tap=n&&!still?1-out((v.gclk-b[n-1].at)/.23):0;
  var r,scale,charge,hand=6,lift=4,back=0;
  if(still){r=big?-1.27:-.81;scale=big?.62:.51;charge=.42;}
  else if(big){
    var drop=ramp((t-a.times[4])/(a.times[5]-a.times[4]));
    hand+=3*drop;lift+=4*u-5*drop;
    charge=.29+.09*n+.39*tap;scale=.42+.24*u+.1*tap+.09*drop;
    r=-.62-.76*u-.16*tap+.84*drop;
  }else{
    var drive=n?1-ramp((v.gclk-b[0].at-.1)/.29):ramp((u-.82)/.18);
    var swing=z?out(d/.14):0;
    back=z?ramp((d-.14)/.27):0;
    hand+=3*drive;lift+=3*u-3*drive;
    var wind=n?ramp((v.gclk-b[0].at-.12)/.31):0;
    r=ang-1.13+.16*u+.91*drive+1.68*wind-1.6*swing;
    scale=(.43+.18*u+.23*drive+.19*swing)*(1-.78*back);
    charge=n?.55+.45*tap:u;
  }
  place(g,x+s*(hand+1),y-lift,0,1);g.scale(s,1);place(g,0,0,r,scale);
  g.globalAlpha*=1-back;
  if(!lean){
    stroke(g,-10,0,-27,-13-4*cos(13*t),9,5,indigo,big?violet:sky);
    if(n&&tap>.14)stroke(g,1,0,51,-4,-37*tap,10*tap,blue,ice);
  }
  blade(g,big,still?0:t,charge,lean);
  g.restore();g.restore();
}});

function brand(g,a,w,v){
  var k=v.calmN?0:1-ramp((v.gclk-a.end.at)/.42),pulse=M.compact(v)?0:sin(v.gclk*6);
  place(g,0,-4,0,1+k*.38);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,night,[1,3,6,-1,6,-5,11,-8,9,-3,12,-4,8,2]);
    poly(g,ice,[2,2,7,-1,7,-4,10,-7,8,-2,11,-3,7,1]);
    poly(g,blue,[3,2,8,-2,7,1]);g.restore();
  }
  place(g,0,.7-pulse*.42,0,a.big?1:.84);
  poly(g,night,[-4,0,1,-5,4,-5,2,-2,4,-2,-2,4,-1,0]);
  poly(g,a.big?red:ice,[-2,0,2,-5,1,-1,3,-1,-2,3,0,0]);g.restore();g.restore();
}

function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,t=still?0:v.gclk-a.end.at,hand=M.wrist(a,name,pose),face=w.u.face<0?-1:1;
  var walk=!still&&w.t<1?sin(pi*w.t):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var l=!still&&w.lunge,r=!still&&w.attire.riposte,dt=r?v.gclk-r.at:1;
  var parry=1-ramp(dt/.32),swing=parry||(l?sin(pi*l.t):0);
  var set=still?1:ramp(t/.64),rest=-1.17+.68*(1-set)+hand.angle+walk*(step===1?.49:.16)-.41*hit;
  if(swing){
    var move=parry?r:l,turn=Math.atan2(move.dy,face*move.dx)-rest;
    rest+=Math.atan2(sin(turn),cos(turn))*swing;
  }
  place(g,hand.x,hand.y,rest,hand.z*(.39+.29*(1-set)+.19*swing));
  if(swing)stroke(g,0,0,54,-5,-42*swing,16*swing,parry?red:blue,white);
  blade(g,true,t,.24+.76*swing,M.compact(v));
  if(parry)fork(g,4,-1,52+14*parry,-3,t,2.4*parry);
  g.restore();
}
M.solo.sasuke={floor:1,delay:.07,span:.69,
  scene:function(g,p){
    var a=p.fulgur;if(!a||a.cut||a.end)return;

    var q=ramp(p.t/a.times[0]);if(q>=1)return;
    place(g,p.x+a.s*6,p.y-5,0,1);g.globalAlpha*=1-q;
    for(var i=0;i<5;i++){
      g.rotate(pi*.4);
      stroke(g,32-22*q,0,4,0,-6,2,blue,ice);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.fulgur,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!a||!a.end||!r||r.a!==a||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+5;
    for(var i=0;i<(M.compact(v)?2:4);i++){
      var q=sat((t-.09*i)*1.36);if(!q||q>=1)continue;
      var f=ramp(q),arc=sin(pi*q),s=i%2?1:-1;
      var u=x+a.s*(5+f*9)+s*(34+i*8)*(1-f),b=y-14-arc*18-(31-i*9)*(1-f);
      stroke(g,u,s*12+b,x+9*a.s,y-10,-12*s,3.6*arc,indigo,sky);
      place(g,u,b,.1*s,arc);
      poly(g,i===3?red:ice,[-2,-10,3,-1,1,8,-1,2,-4,1]);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#210f26',wine='#870c36',red='#ff1638',coral='#ff7652',white='#fffbde',
  brass='#ffbb52',steel='#8997b6',silver='#d7f7ff';

function read(c,events,i){
  var v=c.V,a=c.rotor,e=events[i],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,events,i,'atk',wear);

    if(e.last&&h.t==='leap'&&h.id===a.id&&h.dash)b.leap={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push(h.id);
    if(e.last&&h.t==='wiHold'&&h.by===a.id&&w.u._wHoldT>v.sim.t){
      a.pins.push({id:h.id,until:w.u._wHoldT});
      if(c.rotorArt)c.rotorArt.dur=Math.max(c.rotorArt.dur,c.rotorArt.t+h.dur+v.gdt);
    }
  }
  if(!e.last)return;
  c.sfx('slash').lunge();
  if(!c.calm){
    c.streak(5,c.ang,red,.4,.3);
    for(var j=0;j<b.hits.length;j++){
      var t=v.vu[b.hits[j]];
      c.burst(t.x,t.y-.3,[white,red,coral],4,{spd:60,up:20,life:.35});
    }
    c.light(c.cx,c.cy,60,red,.7,.4);
  }
  c.shake(a.big?.34:.24).stop(.05);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('maul',big),{guest:'maul',own:1,tier:big?5:4,
    motion:big?'양날을 펼쳐 회오리를 일으키고 쇠구슬 거두기':'양날창을 돌려 달리고 발목에 고정쇠 채우기',
    cast:function(c){
      D.WI_FXH.con(c);
      var d=c.e.dur,reach=0;

      for(var j=0;j<c.tiles.length;j++){
        var z=c.tiles[j];
        reach=Math.max(reach,(z[0]-c.ux)*c.dx+(z[1]-c.uy)*c.dy);
      }
      c.dim(d+.7).castPose(red).pose('back',d,big?5:3).sfx('swoosh');
      if(!c.calm)c.light(c.ux,c.uy-1,big?38:28,red,.55,d);
      var a=M.bindCast(c,'rotor',read,{big:big,times:M.beatTimes(c.S),beats:[],pins:[],
        x:c.ux*16+8,y:c.uy*16+8,ang:c.ang,tiles:c.tiles,len:reach*16,pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('rotorTrail',{a:a,dur:d+1.2});
      c.rotorArt=c.fx('rotorEdge',{a:a,dur:d+.82});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.rotor.pose)c.v.skp=null;
    }
  });
});


function bearing(g,big,turn,small){
  var trim=big?brass:silver;
  oval(g,0,0,7,7,ink);
  oval(g,0,0,5.8,5.8,trim);
  oval(g,0,0,4.7,4.7,ink);
  if(!small)for(var j=0;j<6;j++){
    var t=j*pi/3+turn;
    oval(g,cos(t)*3.8,sin(t)*3.8,1.05,trim);
  }
  oval(g,0,0,2.8,2.8,red);
  oval(g,-.5,-.5,1.65,1.65,white);
}

function glaive(g,big,k,turn,small){
  var trim=big?brass:silver;
  for(var i=0;i<2;i++){
    g.rotate(pi);
    poly(g,ink,[0,-3.1,13,-3.1,16,3.1,0,3.1]);
    poly(g,steel,[4,-1.8,13,-2,13,.9,4,1.7]);
    poly(g,trim,[6,-1.8,14,-2,14,-.8,7,-.3]);
    if(big){
      place(g,12,0,-.26-k*.58,1);
      poly(g,ink,[-3,2,3,-5,14,-7,11,-4,22,-6,12,1,1,3]);
      poly(g,red,[-2,1,4,-4,11,-5,8,-2,18,-4,11,0]);
      poly(g,brass,[0,1,5,-3,11,-5,8,-2,19,-5,11,0]);
      if(!small)poly(g,white,[4,-2,9,-4,6,-2,14,-3]);
      g.restore();
    }
    poly(g,ink,[9,-2,12,-7,19,-4,28,-5,25,-2,36,-3,45,-11,39,0,31,5,19,6,13,4,10,7]);
    poly(g,red,[11,-2,13,-5,19,-3,25,-4,22,-1,36,-2,42,-7,38,-.4,30,4,19,5,13,3,11,5]);
    poly(g,coral,[13,0,26,-.5,24,1,36,-2,42,-7,36,1,25,4,16,3]);
    poly(g,white,[14,.4,27,1,36,-2,42,-7,37,0,29,3,18,3]);
    if(big)poly(g,brass,[16,4,27,3,37,0,31,4,22,5]);
    poly(g,trim,[8,-3,12,-6,15,1,12,6,10,2]);
    if(!small){
      poly(g,wine,[15,-4,21,-1,18,1,24,3,15,2]);
      poly(g,ink,[9,-2,11,-3,12,1,11,3]);
      oval(g,12,0,1,1,white);
    }
  }
  bearing(g,big,turn,small);
}

function fan(g,big,thin){
  for(var i=0;i<2;i++){
    g.rotate(pi);
    g.save();g.globalAlpha*=.28;
    g.beginPath();g.moveTo(42,-6);g.bezierCurveTo(40,-39,6,-56,-28,-34);
    g.bezierCurveTo(-4,-43,19,-31,13,0);g.fillStyle=wine;g.fill();g.restore();
    stroke(g,-22,-35,42,-5,-43,7,red,coral);
    stroke(g,12,-40,42,-5,-12,3,big?brass:coral,white);
    if(!thin){
      stroke(g,-26,-21,29,-5,-35,2,wine,red);
      if(big){
        stroke(g,-14,-46,26,-39,-8,1.7,coral,brass);
        poly(g,white,[26,-38,29,-39,32,-36,29,-35]);
      }
    }
  }
}

function wear(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit;
  var jab=l?sin(pi*sat(l.t)):0,back=h?sin(pi*sat(h.t)):0;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var dir=(-.91+q.angle+.26*walk-.62*back)*(1-jab);
  if(l)dir+=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))*jab;
  place(g,q.x,q.y,dir,q.z*(a.big?.29:.25)*(1+jab*.38+back*.14));
  if(jab>.18&&!M.compact(v)){
    stroke(g,3,18,43,-4,16,5*jab,red,white);
    stroke(g,-2,-14,-38,1,12,4*jab,wine,coral);
  }
  glaive(g,a.big,.48+jab*.5,0,true);g.restore();
}

function phase(v,a){
  if(v.calmN)return 0;
  var n=a.beats.length,prev=n?a.beats[n-1].at:a.at;
  if(a.end)return n;
  var gap=a.times[n]-(n?a.times[n-1]:0);
  return n+sat((v.gclk-prev)/gap);
}
function live(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
function clamp(g,pin,w,v,a,t){
  var left=pin.until-v.sim.t;
  if(left<=0||pin.until!==w.u._wHoldT)return;
  var k=v.calmN?1:out(t/.19);
  place(g,w.x*16+8,w.y*16+13,0,a.big?.89:.8);
  g.globalAlpha*=sat(left/.14);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(3*(1-k),0);
    poly(g,ink,[0,0,5,-2,8,-7,8,1,5,3,0,3]);
    poly(g,red,[0,1,5,-1,7,-4,7,0,5,2,0,2]);
    poly(g,a.big?brass:silver,[3,0,7,-4,5,.6,2,1.6]);
    g.restore();
  }
  oval(g,0,1,1.8,1.8,ink);oval(g,0,1,1,1,a.big?brass:silver);g.restore();
}

X.kind('rotorTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var big=a.big,t=a.end?v.gclk-a.end.at:0,small=M.compact(v),k=phase(v,a)/a.times.length;
  if(t<.79){
    var n=small?3:5;
    place(g,a.x,a.y+4,a.ang,1);
    for(var i=0;i<n;i++){
      var d=i/(n-1),r=(big?29:23)*(.72+.28*d);
      g.globalAlpha=(.17+.42*d)*(1-ramp((t-.21)/.58));
      g.beginPath();g.ellipse(d*a.len*(.1+.78*k),0,r,r*.42,0,0,2*pi);
      g.lineWidth=2;g.strokeStyle=red;g.stroke();
    }
    g.restore();
  }
  if(!a.end||!big||small)return;
  for(var j=1;j<a.tiles.length;j+=2){
    var q=(t-.1-j*.05)/.7;if(q<=0||q>=1)continue;
    var tile=a.tiles[j],h=sin(pi*q)*34;
    place(g,tile[0]*16+8,tile[1]*16+10,0,1);
    for(i=0;i<5;i++){
      var z=6+i*3,b=t*14+i+j;
      g.globalAlpha=(.96-i*.1)*sat((1-q)*4)*sat(q*7);
      g.beginPath();g.ellipse(0,-i*h/5,z,z*.35,0,b,b+4.4);
      g.lineWidth=2;g.strokeStyle=red;g.stroke();
      g.beginPath();g.ellipse(0,-i*h/5,z,z*.35,0,b+3,b+4.4);
      g.lineWidth=1.1;g.strokeStyle=brass;g.stroke();
      var x=z*cos(b+4.4),y=-i*h/5+z*.35*sin(b+4.4);
      poly(g,white,[x-1.3,y,x,y-2,x+1.3,y,x,y+2]);
    }
    g.restore();
  }
}});

function spark(g,a,v,b){
  var t=(v.gclk-b.at)/.16;
  if(t>1)return;
  for(var j=0;j<b.hits.length;j++){
    var w=v.vu[b.hits[j]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+5,a.ang+(a.beats.length%2?-.58:.58),1);
    g.globalAlpha*=1-t;
    stroke(g,-9,0,10+7*t,0,2,3.6,red,white);
    if(a.end)stroke(g,-1,2,6,-9,0,2,coral,white);
    g.restore();
  }
}
X.kind('rotorEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=a.end?v.gclk-a.end.at:0,i,w;
  for(i=0;i<a.pins.length;i++){
    var pin=a.pins[i];w=v.vu[pin.id];if(live(w))clamp(g,pin,w,v,a,t);
  }
  w=M.visibleCaster(v,a);
  if(!w||t>.73||(v.calmN&&a.end))return;
  var n=a.beats.length,b=a.beats[n-1],small=M.compact(v),big=a.big;
  if(b&&!v.calmN)spark(g,a,v,b);
  var z=phase(v,a),k=z/a.times.length,h=ramp((t-.21)/.48);
  var lean=v.calmN?0:sin(pi*k),kick=!v.calmN&&b?sat(1-(v.gclk-b.at)/.075):0;
  var d=a.len*(.1+.59*k),x=a.x+d*cos(a.ang),y=a.y+d*sin(a.ang)-8-9*lean;

  var dest=a.end&&a.end.leap,dx=dest?dest.x:a.x,dy=dest?dest.y:a.y;
  x+=(dx-x)*h;y+=(dy-y)*h-14*sin(h*pi);
  var spin=-.94+z*(big?1.46:1.92)+18*t-9*t*t;
  var scale=(big?.98:.83)*(.89+.11*k+.05*kick)*(1-.75*h);
  place(g,x,y,a.ang,scale);g.globalAlpha*=1-ramp((t-.46)/.25);
  g.scale(1,.75+.1*lean);g.rotate(spin);
  if(!v.calmN)fan(g,big,small);
  glaive(g,big,.31+.69*k,-spin*.65,small);
  g.restore();
}});
M.solo.maul={floor:0,delay:.1,span:.86,
  scene:function(g,p){
    var a=p.rotor;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y+4,a.ang,1);
    var d=a.len*(.2+.8*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,1,0,d,0,s*(7+6*p.pulse),2.4,wine,red);
    g.restore();
  },

  draw:function(g,p,t,v){
    var a=p.rotor,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!a.end)return;
    var x=w.x*16+8+(w.u.face<0?-3:3),y=w.y*16+10;
    for(var i=0;i<6;i++){
      var q=(t-i*.037)/.8;if(q<=0||q>=1)continue;
      var d=a.len*(i+1)/7,s=i%2?-1:1;
      var ox=a.x+cos(a.ang)*d,oy=a.y+sin(a.ang)*d;
      var lift=(i%3)*7+16,u=ramp(q),dx=ox+(x-ox)*u,dy=oy+(y-oy)*u-lift*4*q*(1-q);
      var last=Math.max(0,q-.15),k=ramp(last);
      stroke(g,ox+(x-ox)*k,oy+(y-oy)*k-lift*4*last*(1-last),dx,dy,s*3,3.3,red,brass);
      place(g,dx,dy,s*q*10,.28+.15*sin(pi*q));
      bearing(g,true,q*4,true);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#21173e',rim='#8a8aa8',white='#f4f4f8',purple='#7a3ab8',plum='#48216e',violet='#a15aff',
    lilac='#c8b8ff',green='#5ad84a',lime='#c5ff69',red='#e8303a',cream='#fff6c8';
function land(c,a){
  var x=c.cx,y=c.cy,b=a.big;
  c.boom('meteorHit');
  if(a.end.hits.length)c.shake(b?.46:.34).stop(b?.08:.06);
  if(!c.calm){
    c.light(x,y,50,green,.7,.4);
    c.fx('shock',{x:x,y:y,r0:6,r:b?56:46,w:5,c:white,dust:purple,dur:.5});
    c.fx('crack',{x:x,y:y+.2,r:b?34:28,n:9,c:purple,dur:2});
    c.burst(x,y-.4,[cream,green,purple,white],b?18:12,{spd:90,up:60,life:.6,size:3});
  }
  if(a.allies.length)c.sfx('shield');
}
function read(c,events,i){
  var v=c.V,a=c.slip,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(events,i)&&M.ward(c,w,h,guard))
      a.allies.push(h.id);
    if(w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+9});
    if(h.t==='knock'&&(w.tx!==h.x||w.ty!==h.y))a.push.push({x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(e.last){a.end=b;land(c,a);}
  else if(a.big&&a.taps.length%2)c.sfx('tap');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('buzz',big),{guest:'buzz',own:1,tier:big?5:4,
    motion:big?'양 날개로 번갈아 여덟 번 쏘고 동료 감싸기':'날개를 펴고 네 번 내리친 뒤 방패로 접기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.6:.77).castPose(purple).sfx('fly_swoop');
      if(!c.calm)c.pose('rise',c.e.fall,4);
      var times=M.beatTimes(c.S);
      var a=M.bindCast(c,'slip',read,{big:big,x:c.cx*16+8,y:c.cy*16+10,ox:c.ux*16+8,oy:c.uy*16+6,
        s:c.dx<0?-1:1,pose:!c.calm&&c.v&&c.v.skp,first:c.e.fall+times[0],times:times,
        span:c.e.dur,taps:[],allies:[],push:[]});
      if(c.on||c.tiles.some(function(p){return c.vis(p[0],p[1]);})){
        c.fx('slipWake',{a:a,dur:a.span+.58});
        c.fx('slipWing',{a:a,dur:a.span+.91});
      }
    },
    mark:function(c,e){c.slip.first=e.dur;},
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.skp===c.slip.pose)c.v.skp=null;
    }
  });
});
function star(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,col,[0,-1,.21,-.21,.87,0,.21,.21,0,1,-.21,.21,-.87,0,-.21,-.21]);
  g.restore();
}

function plate(g,x,y,r,k,b){
  place(g,x,y,r,k);
  poly(g,ink,[-3,-8,3,-5,5,1,-1,9,-5,5,-5,-3]);
  poly(g,rim,[-2,-6,2,-4,4,1,-1,7,-4,4,-4,-3]);
  poly(g,white,[-2,-6,2,-4,3,0,-4,4,-4,-3]);
  poly(g,purple,[-4,-2,1,-4,2,-2,-4,1]);
  poly(g,b?lime:green,[-4,4,3,0,-1,7]);
  g.restore();
}

function foil(g,b,small,t,tip,roll){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(roll*(s===tip?1:-.42));
    if(!small){
      var jet=8+sin(t*23+s)+3*(s===tip);
      poly(g,plum,[7,-7,13,-9,12,-10-jet,10,-6-jet,7,-11-jet*.63]);
      poly(g,violet,[8,-7,12,-9,12,-7-jet,10,-3-jet,8,-10-jet*.64]);
      poly(g,cream,[9,-7,11,-8,11,-5-jet*.84]);
      if(b)star(g,34,-15,s===tip?3.3:1.6,lime);
    }
    if(b){
      poly(g,ink,[3,1,14,-4,39,-5,30,3,10,7]);
      poly(g,violet,[6,2,35,-4,30,1,12,6]);
      poly(g,lime,[12,4,29,-1,23,3]);
    }
    poly(g,ink,[0,-7,46,-19,51,-12,45,-3,0,5]);
    poly(g,rim,[0,-6,46,-18,50,-12,44,-4,0,4]);
    poly(g,white,[0,-5,44,-16,47,-12,42,-6,0,2]);
    poly(g,purple,[8,-7,34,-14,34,-11,8,-4]);
    poly(g,green,[42,-16,48,-13,44,-6,40,-9]);
    poly(g,red,[46,-14,49,-12,47,-10,45,-11]);
    if(!small){
      poly(g,plum,[13,-2,26,-6,24,-3,12,0]);
      poly(g,lilac,[27,-8,38,-12,36,-8,26,-5]);
      star(g,47,-12,s===tip?4:1.7,cream);
    }
    plate(g,8,-2,-.37,.82,b);
    g.restore();
  }
  poly(g,ink,[-7,-8,0,-11,7,-8,6,5,0,13,-6,5]);
  poly(g,rim,[-6,-8,6,-8,5,8,0,11,-5,8]);
  poly(g,white,[-5,-7,5,-7,4,7,0,10,-4,7]);
  poly(g,plum,[-4,-5,4,-5,4,1,0,6,-4,1]);
  poly(g,green,[-3,-4,3,-4,3,-1,0,4,-3,-1]);
  star(g,0,-1,b?5:3,cream);
}

function flight(g,a,v,small){
  var still=v.calmN,t=still?a.first*.72:v.gclk-a.at,b=a.big;
  var n=a.taps.length,d=n?v.gclk-a.taps[n-1].at:1;
  if(a.end&&(d>.15||still))return;
  var up=still?1:out(t/(a.first*.74)),travel=still?1:ramp(t/(a.first*1.22));
  var fall=still?0:ramp((t-a.span+(b?.19:.14))/(b?.19:.14));
  var recoil=still?0:1-out(d/(b?.18:.08)),s=a.s*(n%2?-1:1);

  var arc=b&&!still?ramp((t-a.first+.08)/.38)*(1-ramp((t-a.span+.41)/.35)):0;
  var bank=still?0:(s*.084*recoil+a.s*(.088*sin(t*6.6)-.18*arc))*(1-fall);
  var x=a.ox+(a.x-a.ox)*travel-9*a.s*up*(1-fall)-arc*a.s*(32+6*sin(6*t));
  var lift=Math.min(39,Math.max(14,a.y-v.cam.y-(b?36:32)));
  var y=(a.oy+(a.y-a.oy)*up)-(lift+recoil*2+arc*3)*up*(1-fall)-6*fall;
  var size=(b?1.4:1.2)*(small?.68:1)*(.22+.78*up)*(1-.33*fall-.38*arc);
  if(!small&&t<a.first){
    var len=1-ramp(t/a.first);
    for(var j=1;j<=8;j++){
      var h=j/9;
      star(g,x+(a.ox-x)*h*len+5*sin(j+t*12),y+(a.oy-y)*h*len-21*h*(1-len),4.4-4*h,lilac);
    }
  }
  if(!a.end&&!still){
    var mx=s*(b?27:14)*size*(1-fall),dx=x-a.x+mx*cos(bank),dy=y-a.y+mx*sin(bank);
    var due=a.first+a.times[n]-a.times[0],lead=n?Math.min(.208,a.times[n]-a.times[n-1]):.25;
    var prep=ramp((t-due+lead)/lead),trail=1-ramp((prep-.52)/.58);
    if(prep>0){
      var tx=a.x+dx*(1-prep),ty=a.y+dy*(1-prep)-4;
      stroke(g,a.x+dx*trail,a.y+dy*trail,tx,ty,4*s,9,b?violet:purple,lime);
      if(!small){
        stroke(g,a.x+dx*trail+5,a.y+dy*trail,tx+3,ty,2*s,3,purple,white);
        star(g,tx,ty,5,cream);
      }
    }
  }
  var tail=a.end?out(d/.15):0;
  place(g,x,y,bank+a.s*.25*(1-up),size*(1-tail*.45));
  g.globalAlpha*=1-tail;g.scale(1-.42*fall,1);
  foil(g,b,small,t,s,-.49*(1-up)-.37*fall-.12*recoil);
  g.restore();
}
X.kind('slipWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length;
  if(!a.end||still&&v.gclk-a.end.at<.2){
    var angle=still?0:(v.gclk-a.at)*a.s*2.3;
    place(g,a.x,a.y,0,1);g.scale(1,.54);
    for(var j=0;j<4;j++){
      place(g,0,0,angle+j*pi/2,1);
      poly(g,plum,[21,0,31,-8,28,0,31,8]);
      poly(g,a.end||!still&&j===n%4?lime:lilac,[23,0,30,-6,26,0,30,6]);g.restore();
    }
    g.restore();
  }
  if(still||!n)return;
  var d=v.gclk-a.taps[n-1].at;
  if(d<.21){
    var r=out(d/.21);
    place(g,a.x,a.y,.02,1);g.globalAlpha*=1-ramp(d/.21);
    for(var j=0;j<(small?4:8);j++){
      var h=j*pi/(small?2:4);
      stroke(g,0,0,cos(h)*(12+33*r),sin(h)*(8+19*r),4*a.s,8,purple,lime);
    }
    g.restore();
  }
  if(a.end&&d<.36)for(var i=0;i<a.push.length;i++){
    var q=a.push[i],k=out(d/.23);
    stroke(g,q.x,q.y,q.x+q.dx*k,q.y+q.dy*k,3,7*(1-d/.36),purple,cream);
  }
}});

function gifts(g,a,v,t){
  if(t<=0||t>=1||v.calmN)return;
  var small=M.compact(v),k=ramp(t),lift=sin(pi*k);
  for(var i=0;i<a.allies.length;i++){
    var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');if(!r||r.a!==a)continue;
    var dx=w.x*16+8-a.x,dy=w.y*16+9-a.y,s=i%2?-1:1;
    var x=a.x+dx*k+s*7*lift,y=a.y+dy*k-(13+8*(i%3))*lift;
    if(!small){
      stroke(g,x-dx*.4*lift,y-dy*.34*lift+11*cos(pi*k),x,y,12*s,7,violet,lilac);
      if(a.big)stroke(g,x-dx*.31*lift,y-dy*.32*lift,x,y,6*s,4,green,cream);
    }
    var z=(a.big?1.06:.81)*(.67+.48*lift);
    plate(g,x,y,s*(1-k)*pi,z,a.big);
    if(!small)star(g,x+s*4,y-4,5.5*lift,cream);
  }
}
X.kind('slipWing',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v);
  flight(g,a,v,small);
  if(!a.taps.length||v.calmN)return;
  var n=a.taps.length,b=a.taps[n-1],d=v.gclk-b.at;
  if(d<.19)for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,n%2?.24:-.24,(small?.72:1)*(1-ramp((d-.02)/.17)));
    if(!small)stroke(g,0,a.end?-14:-10,0,5,0,a.end?7:5,purple,lime);
    star(g,0,0,a.end?7:4,cream);g.restore();
  }
  if(!a.big&&a.end)gifts(g,a,v,(d-.06)/.55);
}});

function guard(g,a,w,v){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,small=M.compact(v);
  var step=!still&&w.t<1?sin(pi*w.t):0,l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.043)/.28);
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,brace=Math.max(block,hit);
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0,b=a.big;
  var lock=still?1:ramp((v.gclk-a.end.at-.18)/.37);
  var n=Math.ceil(k*(b?3:2)),z=((b?.67:.58)+.12*k+.19*brace)*(.58+.42*lock);
  var x=6.7+6*h-2*brace-step,y=2-3*h-2*brace+step;
  if(n>1){
    if(!small&&step)stroke(g,-6,-3,-19*step,-1,-2,5,green,cream);
    plate(g,-7-3*step+8*brace,-3-step+.7*h,-.73-.58*step+.76*brace,z*.82,b);
  }
  place(g,0,-6,turn,1);
  if(n>2)plate(g,x-5,y+3,1.27-.2*step-.76*brace,z*.72,b);
  if(h&&!small)stroke(g,x-7,y+5,x+4,y-7,8,8*h,violet,cream);
  if(brace){
    place(g,x,y,0,brace);
    poly(g,plum,[-3,-7,4,-9,8,-1,6,6,-1,10,-5,4]);
    poly(g,lime,[0,-7,4,-8,7,0,5,5,-1,9,3,2]);g.restore();
  }
  plate(g,x,y,.65-.45*brace-.37*h+.21*step,z,b);
  if(brace)star(g,x+5,y-2,6*brace,cream);
  g.restore();
}
M.solo.buzz={floor:0,delay:.06,span:.73,
  scene:function(g,p){
    var a=p.slip;if(!a||a.cut||a.end)return;
    var u=sin(pi*p.h);
    for(var i=-1;i<=1;i+=2)plate(g,p.x+i*(7+3*u),p.y+2-6*u,i*(.45+.62*u),.52,a.big);
  },
  draw:function(g,p,t,v){
    var a=p.slip;if(!a||!a.end||!M.visibleCaster(v,a))return;
    gifts(g,a,v,t);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat;
var ink='#160f24',blue='#302c4a',steel='#656488',mist='#bdcfe4',ice='#edffff',
  red='#bd2535',fire='#ff5727',rust='#853422',gold='#ffba23',lemon='#ffe963',bone='#fff5bc',white='#fffdf1';

function start(c,big){
  D.WI_FXH.con(c);
  var q=c.e.from||[c.ux,c.uy],first=c.tiles[0]||q,dx=Math.sign(first[0]-q[0]),dy=Math.sign(first[1]-q[1]);
  if(!dx&&!dy)dx=c.u.face<0?-1:1;
  var d=0;
  for(var i=0;i<c.tiles.length;i++){
    var z=c.tiles[i];d=Math.max(d,(z[0]-q[0])*dx+(z[1]-q[1])*dy);
  }
  c.dim(big?1.14:.67).castPose(gold).sfx(big?'charge':'swoosh');
  var a=M.bindCast(c,'cleft',read,{big:big,x:q[0]*16+8,y:q[1]*16+8,dx:dx,dy:dy,
    angle:Math.atan2(dy,dx),s:dx||(c.u.face<0?-1:1),len:16*d,dur:c.e.dur,tiles:c.tiles,hits:[]});
  if(c.on||c.tiles.some(function(r){return c.vis(r[0],r[1]);})){
    c.fx('cleftVein',{a:a,dur:a.dur+(big?1.54:1.14)});
    c.fx('cleftEdge',{a:a,dur:a.dur+.74});
  }
}
function read(c,events,i){
  var a=c.cleft,v=c.V,e=events[i],ids=e.ids||[],big=a.big,latest;
  a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(big&&h.t==='buff')M.wearEvent(c,events,i,'atk',dress);
    if(h.id===a.id&&h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+8];
    if(h.id===a.id&&h.t==='ride'&&h.kind==='net')a.net=true;

    if(h.id===a.id&&h.t==='wiMore'&&h.k==='top'&&latest&&latest.id===h.tid){
      a.top=a.hits.pop();continue;
    }
    if(h.t==='knock'||(latest&&h.id===latest.id&&(h.t==='shd'||h.t==='miss')))latest=null;
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    latest={id:h.id,x:w.x*16+8,y:w.y*16+8};a.hits.push(latest);
  }
  if(!v.calmN)c.lunge(a.dx,a.dy);
  if(!a.hits.length&&!a.top)return;
  var z=a.top||a.hits[0],x=(z.x-8)/16,y=(z.y-8)/16;
  c.boom('yoruCut').shake(big?.45:.28).stop(big?.09:.06).light(x,y,big?42:32,lemon,.71,.32);
  if(big)c.sfx('quakeHit');
  if(v.calmN)return;
  if(big)c.flash(bone,.08);
  c.spray(x,y,[gold,white,fire],big?15:9,a.angle,1.3,{spd:103,up:54,life:.48,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('donquixote',big),{guest:'donquixote',own:1,tier:big?5:4,
    motion:big?'내리친 도끼날에 금빛 이빨이 돋는다':'톱날로 베고 큰 적에게 한 번 더',
    cast:function(c){start(c,big);},cancel:M.cancelCast
  });
});

function jaw(g,open){
  place(g,0,4+open*3,0,1);
  poly(g,ink,[-6,-1,6,-1,5,4,3,6,-3,6,-5,4]);
  poly(g,gold,[-5,0,5,0,4,3,1,5,-3,4]);
  for(var i=-3;i<4;i+=3){g.fillStyle=bone;g.fillRect(i-1,0,2,3);}
  g.restore();
  poly(g,ink,[-10,-6,-6,-11,5,-11,10,-7,10,-1,6,2,6,5,-6,5,-6,2,-10,-1]);
  poly(g,gold,[-9,-6,-5,-10,5,-10,9,-6,9,-2,5,1,5,4,-5,4,-5,1,-9,-1]);
  poly(g,bone,[-8,-6,-5,-10,3,-10,8,-6,6,-1,3,1,3,4,-5,4,-5,0,-8,-2]);
  poly(g,white,[-8,-6,-5,-10,3,-10,-3,-8,-6,-5]);
  for(i=-1;i<=1;i+=2){
    place(g,0,0,0,1);g.scale(i,1);
    poly(g,ink,[1,-3,7,-6,6,-1,3,0,1,-1]);
    g.fillStyle=red;g.fillRect(3,-3,2,2);
    g.fillStyle=ink;g.fillRect(1,2,1,2);g.restore();
  }
  poly(g,ink,[0,-1,1.5,1.5,-1.5,1.5]);
}
function tooth(g){
  poly(g,ink,[-6,2,0,-10,7,-12,4,2]);
  poly(g,rust,[-5,1,1,-9,6,-11,3,1]);
  poly(g,gold,[-4,1,1,-9,6,-11,1,1]);
  poly(g,bone,[-4,1,1,-9,6,-11,2,-8]);
}

function blade(g,d,big,open,hot,small){
  var h=big?10:4.5,n=big?4:3;
  g.fillStyle=ink;g.fillRect(-12,-2,19,4);
  g.fillStyle=bone;g.fillRect(-11,-1.2,17,2.4);
  g.fillStyle=rust;for(var i=-10;i<4;i+=3)g.fillRect(i,-1.2,1,2.4);
  place(g,6,0,0,1);g.scale((d-6)/46,h/10);
  if(big)for(i=0;i<n;i++){
    place(g,8+i*8,-3-open*(i+2),-.34*open,.92);tooth(g);g.restore();
  }
  poly(g,ink,[0,-4,7,-9,11,-7,15,-10,19,-8,24,-11,28,-9,34,-12,40,-12,48,-6,46,5,41,10,7,8,0,4]);
  poly(g,steel,[2,-3,7,-7,11,-5,15,-8,19,-6,24,-9,28,-7,34,-10,40,-10,46,-5,44,4,40,8,7,6,2,3]);
  poly(g,blue,[2,-3,7,-7,11,-5,15,-8,19,-6,24,-9,28,-7,34,-10,40,-10,44,-6,37,-4,30,-1,9,2]);
  poly(g,mist,[5,4,35,1,46,-5,44,4,40,8,7,6]);
  poly(g,hot?lemon:ice,[6,5,40,5,46,-5,44,4,40,8,7,6]);
  poly(g,white,[10,6,40,6,44,4,40,8]);
  poly(g,big?fire:gold,[7,-1,15,-4,28,-4,35,-8,41,-7,33,-3,18,-2]);
  poly(g,bone,[20,-3,31,-5,36,-7,33,-4]);
  if(big&&!small){
    poly(g,ink,[32,0,37,-5,41,-2,36,3]);
    poly(g,hot?white:gold,[34,0,37,-3,39,-2,36,1]);
    poly(g,white,[15,5,19,0,23,-1,20,5]);
    poly(g,white,[22,5,26,-1,27,-1,24,5]);
  }
  g.restore();
  place(g,5,0,0,big?.87:.63);
  if(small){
    poly(g,ink,[-5,0,0,-10,6,-4,6,4,0,10]);
    poly(g,gold,[-3,0,0,-8,4,-3,4,3,0,7]);
  }else jaw(g,open);
  g.restore();
}

function seam(g,x,y,d,r,width,hot){
  place(g,x,y,r,1);g.scale(d/40,width);
  poly(g,ink,[0,0,8,-3,13,-1,18,-4,28,-2,35,-5,40,0,34,-1,29,2,18,0,13,3,6,1]);
  poly(g,hot?gold:rust,[1,0,8,-2,13,0,18,-3,28,-1,35,-4,40,0,35,-2,29,1,18,-1,13,2,7,0]);
  if(hot)poly(g,white,[6,-1,13,0,18,-3,27,-1,18,-2,13,1]);
  g.restore();
}
X.kind('cleftVein',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var before=a.end==null,t=before?0:v.gclk-a.end,big=a.big,still=v.calmN;
  place(g,a.x,a.y+5,a.angle,1);g.scale(1,a.s);
  if(before){
    g.globalAlpha*=still?.46:.32+.5*sat((v.gclk-a.at)/a.dur);
    stroke(g,0,0,a.len,0,0,1.8,gold,bone);
  }else{
    var fade=ramp((t-.5)/(big?.92:.56));
    g.globalAlpha*=(1-fade)*(still?.56:1);
    seam(g,0,0,a.len,0,still?.65:(big?1.74:1.14)*(1-.61*fade),t<.53);
  }
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i],dx=z[0]*16+8-a.x,dy=z[1]*16+8-a.y;
    var x=dx*a.dx+dy*a.dy,y=(dy*a.dx-dx*a.dy)*a.s;
    if(y&&!before)seam(g,x,0,Math.abs(y),y<0?-pi/2:pi/2,.86,t<.32);
    if(!before||still)continue;
    place(g,x,y,0,big?1:.73);
    poly(g,bone,[-3,-4,0,-7,3,-4,0,-5]);poly(g,gold,[-3,4,0,7,3,4,0,5]);g.restore();
  }
  g.restore();
}});

function arc(g,d,lo,hi){
  if(hi-lo<.01)return;
  for(var j=0;j<3;j++){
    var r=d*(1+j*.036);
    g.fillStyle=j===0?'rgba(255,162,26,.33)':j===1?gold:white;
    g.beginPath();g.arc(0,0,r,lo,hi);
    g.arc(0,0,r*(j===0?.31:j===1?.92:.976),hi,lo,true);g.closePath();g.fill();
  }
}
function cut(g,a,t,v,w){
  var big=a.big,still=v.calmN,small=M.compact(v),landed=a.end!=null;
  var u=still?.6:sat((v.gclk-a.at)/a.dur),drop=landed?1:ramp((u-(big?.65:0))/(big?.36:1.12));
  var up=big?out(u*1.48):.86,open=up*(1-drop);
  var recoil=landed&&!still?ramp((t-.06)/.38):0,angle=(-1.04-.92*up)*(1-drop)+.094*drop;
  var d=(big?25+19*up:27)*(1-drop)+Math.max(13,a.len-2)*drop;
  var k=still?.61:1-ramp((t-.16)/(a.land?.15:.3));
  if(!k||d<10)return;
  var grip=9+5*open;
  var x=a.x+a.dx*grip,y=a.y-1+a.dy*grip;

  if(!landed){
    var q=M.wrist(a,w.dn,'cast'),r=a.angle+a.s*angle;
    var x0=w.x*16+8+a.s*q.x,y0=w.y*16+14+q.y,x1=x-7*cos(r),y1=y-7*sin(r);
    stroke(g,x0,y0,x1,y1,a.s*(3+7*open),5,ink,rust);
    stroke(g,x0,y0,x1,y1,a.s*(3+7*open),3,red,gold);
    place(g,x1,y1,r,.84);
    poly(g,ink,[-2,-4,2,-4,3,4,-2,4]);
    poly(g,gold,[-1,-3,1,-3,2,3,-1,3]);g.restore();
  }
  place(g,x,y,a.angle,1);g.scale(1,a.s);
  g.globalAlpha*=k;
  if(!small&&drop>.03){
    g.save();g.globalAlpha*=.96*(1-ramp(t/.29));
    arc(g,d,angle-(big?1.94:1.06)*drop*(1-ramp(t/.27)),angle);g.restore();
  }

  g.rotate(angle+(still?0:.12*sin(pi*sat(t/.22))-.5*recoil));
  g.scale(1-.6*recoil,1-.5*recoil);
  blade(g,d,big,open,landed,small);
  g.restore();
}
function impact(g,a,t,v){
  var big=a.big,still=v.calmN,small=M.compact(v);
  for(var i=0;i<a.hits.length;i++){
    var hit=a.hits[i],w=v.vu[hit.id];
    if(!w||w.u.veil||w.gone)continue;
    var k=still?.48:1-ramp((t-.05)/.25);
    if(k){
      place(g,w.x*16+8,w.y*16+6,a.angle-(big?.54:.36)*a.s,1);
      stroke(g,-15*k,0,15*k,0,0,(big?6:3.5)*k,fire,white);g.restore();
    }
    if(small||t>.55)continue;
    var h=(big?1.52:.76)*out(t/.13)*(1-ramp((t-.16)/.39));
    if(h>.02){
      place(g,hit.x,hit.y+7,0,1);g.scale(a.s*(a.net&&hit.y<a.y?-1:1),h);
      poly(g,rust,[-7,0,-3,-8,6,-15,3,-8,7,-10,4,0]);
      poly(g,gold,[-6,0,-2,-8,5,-14,2,-5,6,-8,3,0]);
      poly(g,bone,[-3,0,0,-8,3,-11,0,0]);g.restore();
    }
  }

  var z=a.top,target=z&&v.vu[z.id];
  if(!target||target.u.veil||target.gone||t>.52)return;
  var f=still?.7:1-ramp((t-.22)/.3),r=big?23:17;
  place(g,target.x*16+8,target.y*16+6,a.angle+.84*a.s,f);
  poly(g,ink,[-r,0,-3,-3,0,-9,3,-3,r,0,3,3,0,9,-3,3]);
  poly(g,gold,[-r,0,-2,-2,0,-7,2,-2,r,0,2,2,0,7,-2,2]);
  poly(g,white,[-r,0,0,-1.6,r,0,0,1.6]);g.restore();
}
X.kind('cleftEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=a.end==null?0:v.gclk-a.end;
  cut(g,a,t,v,w);
  if(a.end!=null)impact(g,a,t,v);
}});

function dress(g,a,w,v,front,name,pose,step){
  var q=M.wrist(a,name,pose),still=v.calmN,walk=!still&&(step||w.t<1)?1:0;
  var l=!still&&w.lunge,push=l?sin(pi*l.t):0,hit=pose==='hit'&&!still?1:0;
  var open=still?1:ramp((v.gclk-a.end-.17)/.28),s=w.u.face<0?-1:1;
  if(!front){
    place(g,-3,-5,.45+.29*walk+.44*push,q.z*.61);g.scale(-1,1);
    poly(g,ink,[0,-4,15,-3,11,1,15,4,2,3]);
    poly(g,red,[0,-3,13,-2,9,1,12,3,1,2]);
    poly(g,gold,[0,-3,13,-2,9,0,5,-1]);g.restore();return;
  }
  if(!open)return;
  var angle=-.92+.28*walk-.52*hit+q.angle*.34;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*s)-angle;
    angle+=Math.atan2(sin(turn),cos(turn))*push;
  }
  var d=12.5+4*push;
  place(g,q.x,q.y,angle,q.z*open);
  if(push&&!M.compact(v))arc(g,d,-1.28*push,0);
  g.scale(.26,.21);blade(g,d/.26,true,walk*.45+push,push>.1,true);g.restore();
}
M.solo.donquixote={floor:0,delay:.22,span:.76,
  scene:function(g,p){
    var a=p.cleft;if(!a||a.cut||a.end!=null||!a.big)return;

    place(g,a.x,a.y+5,a.angle,1);
    var u=ramp(p.t/a.dur),d=a.len;
    for(var s=-1;s<=1;s+=2)stroke(g,4,s*3,d,s*(16-14*u),s*(15-13*u),2.6,fire,lemon);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.cleft,w=a&&M.visibleCaster(v,a);
    if(!w||a.end==null||!w.attire||w.attire.a!==a||!M.worn(v,w))return;

    for(var i=0;i<4;i++){
      var u=ramp((t-.058*i)*1.22),b=sin(pi*u),d=a.len*(1-i*.22);
      var x=a.x+d*a.dx,y=a.y+5+d*a.dy;
      var x1=w.x*16+8+6*(w.u.face<0?-1:1),y1=w.y*16+3;
      place(g,x+(x1-x)*u,y+(y1-y)*u+(i%2?-1:1)*b*(14+4*i),a.angle+a.s*(i*.32+u*4),(.8-.55*u));
      tooth(g);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#32172b',red='#be1741',rose='#ff4570',blush='#ffa4b0',milk='#fff3df',leaf='#418254',pine='#1d4345';
var crust='#853620',amber='#d96b20',honey='#ffb439',light='#ffe689',tin='#73879e',silver='#e0f5ee';
function read(c,ev,i){
  var a=c.sugar,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.series===c.qid&&!w.u.veil)
      b.hits.push({x:w.x*16+8,y:w.y*16+10});
    if(!e.last||h.t!=='status'||(h.s!=='slow'&&h.s!=='mark'))continue;
    var sign=w.u.st[h.s];
    if(!sign||sign.t<=0||c.ally&&sign.by!==a.id)continue;
    if(h.s==='slow')M.clasp(c,w,'st','slow',feet);
    else if(a.big&&sign.p===a.power){
      M.clasp(c,w,'st','mark',flake);
      a.marked.push(h.id);
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom(a.big?'iceBreak':'arrow').sfx('hit').shake(a.big?.45:.28).stop(a.big?.09:.06);
    if(!v.calmN){
      c.light(a.x/16-.5,a.y/16-.5,44,a.big?honey:blush,.56,.35);
      c.fx('shock',{x:c.ux,y:c.uy+.2,r0:9,r:a.big?64:50,w:4,c:a.big?light:rose,dust:a.big?amber:blush,dur:.5});
    }
  }else if(e.t==='beat')c.boom(a.big?'press':'arrow').shake(.13);
}
[false,true].forEach(function(big){
  var key=D.wiUlt('youngi',big);
  X.reg(key,{guest:'youngi',tier:big?5:4,own:1,
    motion:big?'우산을 따라 바늘로 금을 내고 설탕 쪼개기':'두 발씩 쏠 때마다 다른 가지에 꽃 피우기',
    cast:function(c){
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,mark=c.S.eff.find(function(o){return o.s==='mark';});

      var s=x-v.cam.x<73?1:-1;
      D.WI_FXH.con(c);c.castPose(big?light:blush).dim(c.e.dur+.2).sfx('ready');
      var a=M.bindCast(c,'sugar',read,{big:big,s:s,ox:x,oy:y,x:x+s*43,y:y-26,
        taps:[],marked:[],power:mark&&mark.p,times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sugarBough',{a:a,dur:c.e.dur+.74});
        c.fx('sugarStrike',{a:a,dur:c.e.dur+.63});
      }
    },cancel:M.cancelCast
  });
});
function shard(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,ink,[-5,-4,2,-5,6,1,1,6,-4,3]);
  poly(g,amber,[-4,-3,1,-4,5,1,1,5,-3,2]);
  poly(g,light,[-4,-3,1,-4,3,0,0,3,-3,1]);
  poly(g,honey,[-3,-1,1,-3,3,0,0,3]);g.restore();
}

function feet(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  for(var i=-1;i<=1;i+=2){
    var x=i*(3.5+Math.abs(walk)),y=-.6-Math.max(i*walk,0)*1.7;
    if(a.big){
      shard(g,x,y,.37*i+walk*.7,.51);shard(g,x+i*2.1,y+.55,-walk,.32);
    }else{
      place(g,x,y,i*.42+walk*.63,.71);g.scale(i,1);
      poly(g,pine,[-4,0,-1,-3,1,-2,6,-5,4,1,-2,2]);
      poly(g,red,[-4,0,-3,-5,2,-4,1,1]);
      poly(g,blush,[-3,-1,-2,-4,1,-3,0,0]);g.restore();
    }
  }
}
function flake(g,a,w,v,front,name,pose,step){
  var j=v.calmN?0:step===1?.3:step===2?-.3:0,h=pose==='hit';
  place(g,-5,-7+j,h?-.68:.22+j,h?.94:.78);
  shard(g,-.5,0,-.47,1);poly(g,crust,[-4,-2,0,-1,2,-3,1,0,3,2,-1,0]);
  if(h)stroke(g,0,0,-8,-4,1,2,honey,milk);
  g.restore();
}
function blossom(g,x,y,rot,z,open){
  place(g,x,y,rot,z);
  for(var k=0;k<5;k++){
    g.rotate(pi*.4);place(g,0,0,0,1);
    g.scale(.52+.48*open,.65+.35*open);
    poly(g,ink,[-2,1,-9,-8,-8,-15,-3,-18,0,-16,4,-18,9,-13,8,-7,2,1]);
    poly(g,rose,[-1,0,-8,-9,-7,-14,-3,-17,0,-15,4,-17,8,-13,7,-8,1,0]);
    poly(g,blush,[-6,-10,-6,-14,-3,-16,1,-14,4,-16,7,-12,5,-7,0,-4]);
    poly(g,milk,[-5,-12,-3,-16,1,-14,4,-16,6,-13,3,-8,1,-11,-1,-7]);
    poly(g,red,[-3,-6,0,-4,2,-8,2,0,-2,1]);g.restore();
  }
  oval(g,0,0,4,4,red);stroke(g,-1,1,5,-6,1,2,honey,milk);oval(g,4,-5,2.5,2,light);g.restore();
}
var buds=[[0,0],[17,-13],[-19,-14]];
function tree(g,a,t,age,still){
  var n=a.taps.length,d=n&&!still?t+a.at-a.taps[n-1].at:.22,f=1-sat(d*6);
  place(g,a.x,a.y,0,vigor(t,age));
  g.scale(a.s,1);
  poly(g,ink,[-4,-7,4,-7,11,10,26,24,39,25,31,29,22,28,12,33,15,26,-4,11,-20,7,-26,-9,-5,3]);
  poly(g,'#90503b',[-2,-3,2,-6,9,11,21,23,30,26,19,26,0,10,-18,6,-20,-4,-5,5]);
  stroke(g,0,3,22,25,-4,2.8,crust,honey);
  for(var j=-1;j<=1;j+=2){
    place(g,0,3,0,1);g.scale(j,1);
    stroke(g,0,8,21,-14,6,6,ink,crust);
    poly(g,pine,[8,-4,15,-13,27,-12,24,-5,31,0,25,7,11,6]);
    poly(g,leaf,[13,2,16,-8,24,-10,20,-2,28,-1,24,4,13,5]);
    poly(g,'#a5c764',[18,2,24,-1,25,1,21,3]);g.restore();
  }
  for(var i=2;i>=0;i--){
    var q=buds[i],fired=n>i*2;
    blossom(g,q[0],q[1],.18*i,(i===0?.93:.61)*(fired?1+(n<=i*2+2?f*.24:0):.65),fired?1:0);
  }
  g.restore();
}
function vigor(t,age){return (.22+.78*out(t/.18))*(1-.5*P.ramp((age-.18)/.4));}
var pinholes=[[-16,-3],[-13,-10],[-8,-14],[0,-16],[10,-14],[15,-8],[17,-3],[1,7]];
function umbrella(g){

  poly(g,ink,[-19,0,-16,-9,-11,-14,-4,-17,-1,-17,0,-20,2,-17,6,-17,13,-12,17,-6,19,0,13,-2,7,0,1,-2,1,12,3,15,7,14,9,10,11,11,10,16,7,18,2,18,-2,14,-2,-2,-8,0,-13,-2]);
  poly(g,light,[-17,-2,-13,-10,-7,-14,1,-16,9,-13,15,-7,17,-2,13,-4,7,-2,0,-4,-7,-2,-13,-4]);
  poly(g,honey,[-13,-6,-8,-12,2,-15,-4,-8,-7,-3]);
  poly(g,amber,[1,-15,8,-12,14,-6,8,-3,5,-9]);
  stroke(g,-1,-2,2,16,2,1.8,honey,milk);
  stroke(g,1,15,10,11,5,2.5,amber,light);
}
function press(g,a,t,age,still,compact){
  var n=a.taps.length,cut=age>=0,k=still?1:vigor(t,age);
  var jolt=n&&!still?sin(pi*sat((a.at+t-a.taps[n-1].at)/.102)):0;
  place(g,a.x,a.y+jolt*1.2,still?0:.22*(1-k),k);
  if(!cut){
    oval(g,0,1,28,26,ink);oval(g,0,-.7,27,25,tin);oval(g,0,-1,26,24,silver);
    oval(g,0,0,25,23,crust);oval(g,0,-1,24,22,amber);oval(g,-1,-2,22.5,20,honey);
    for(var j=1;j<=13;j++)oval(g,20*cos(j*2.4),17*sin(j*2.4)-1,j%3*.34+.45,.8,j%2?amber:light);
    umbrella(g);
    for(j=0;j<n;j++){
      var pt=pinholes[j];
      stroke(g,pt[0],pt[1],1.28*pt[0]+(j%2?2:-2),1.35*pt[1],2,1.9,crust,ink);
      oval(g,pt[0],pt[1],1.7,1.45,crust);oval(g,pt[0]-.3,pt[1]-.4,1,.8,ink);
    }
    var u=pinholes[Math.min(7,n)],q=n?pinholes[n-1]:[-8,-24];
    var lift=n<8?1-sat((a.times[n]-t)/.116):0;
    var dx=still?u[0]:q[0]+(u[0]-q[0])*lift,dy=still?u[1]:q[1]+(u[1]-q[1])*lift-sin(lift*pi)*6;
    place(g,dx,dy,a.s*(.98-jolt*.13),1);
    poly(g,ink,[0,0,-2,-8,-2,-31,2,-31,2,-8]);poly(g,silver,[0,-1,-1,-9,-1,-30,1,-30,1,-12]);
    oval(g,0,-31,4,4,ink);oval(g,0,-31,3.1,3.1,red);oval(g,-1,-32,1.1,1.1,milk);g.restore();
  }else{
    if(!still){
      for(var i=0;i<(compact?5:10);i++){
        var ang=2*pi*i/(compact?5:10),d=22+(27+i%4*8)*out(age*2.6);
        shard(g,cos(ang)*d,sin(ang)*d*.68+95*age*age,ang+age*7,1.55-age);
      }
    }
    place(g,0,0,still?0:-.18*sin(10*age),1.22);umbrella(g);g.restore();
  }
  g.restore();
}
X.kind('sugarBough',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,age=a.end==null?-1:v.gclk-a.end;
  if(age>.56||t>=p.dur)return;
  g.save();g.globalAlpha*=1-P.ramp((age-.19)/.37);
  if(a.big)press(g,a,t,age,v.calmN,M.compact(v));
  else tree(g,a,v.calmN?.22:t,v.calmN?-1:age,v.calmN);
  g.restore();
}});
X.kind('sugarStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(!n||!M.visibleCaster(v,a))return;
  var b=a.taps[n-1],d=v.gclk-b.at,end=a.end!=null,compact=M.compact(v);
  if(d>=(end?.32:.136))return;
  var pt=a.big?pinholes[Math.min(7,n-1)]:buds[(n-1)>>1];
  var x=a.x+(end&&a.big?0:pt[0]*(a.big?1:a.s)),y=a.y+(a.big&&end?0:pt[1]);
  var k=v.calmN?.6:out(d/(end?.28:.13));
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],side=h.x>x?1:-1;
    g.save();g.globalAlpha*=1-k*.84;
    if(!v.calmN&&(!compact||i<2)){
      var bend=a.big?(n%2?6:-8):0;
      stroke(g,x,y,h.x,h.y,bend,end?3.6:2,a.big?crust:red,a.big?light:blush);
      stroke(g,x,y,h.x,h.y,bend,1,milk,milk);
    }
    if(a.big){
      shard(g,h.x+side*5,h.y-4,k*side,.71);
      if(end&&!compact)shard(g,h.x-side*(4+10*k),h.y-6*sin(pi*k),-k*4,1.04-k*.4);
    }else{
      for(var j=-1;j<=1;j+=2){
        place(g,h.x+j*(4+3*k),h.y,0,j);
        poly(g,red,[-1,-6,3,-3,3,3,-1,6,1,2,1,-2]);stroke(g,1,-5,1,5,-1,1,blush,milk);g.restore();
      }
    }
    g.restore();
  }
}});
M.solo.youngi={floor:1,delay:.04,span:.63,
  scene:function(g,p){
    var a=p.sugar;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.ox,a.oy+5,a.x,a.y+8,-13*a.s,a.big?3:5,a.big?tin:pine,a.big?silver:leaf);
  },
  draw:function(g,p,t,v){
    var a=p.sugar;if(!a||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marked.length;i++){
      var w=v.vu[a.marked[i]],r=w&&M.worn(v,w,'seam');if(!r||r.a!==a)continue;
      var k=out(t),x=a.x+(w.x*16+8-a.x)*k,y=a.y+(w.y*16+12-a.y)*k;
      shard(g,x,y-13*sin(k*pi),i+5*t,1.62-k);
    }
  }
};
})(DS);





(function (D) {
'use strict';
var book = [

'kimyusin a3 b7 jeanne x22 y32 musashi k f2 gyebaek q9 g62 liubei i2 h3 caesar q6 g35 tanjiro r6 f12 jonsnow p2 s6',
'arthur s4 b12 cheokjungyeong q8 g46 seongdol p2 b6 soro a9 r27 stibu s6 a10 gandal p4 u8 bucky q18 f3 redg s3 b5',
'wolvie a8 r35 mihawk k f9 trunks r8 b13 himmel a6 b9 ichigo s4 p7 giyu q15 a10 rengoku a6 b12 junghyuk k b13',
'igris s4 b7 hooni r6 s12 batman a8 r15 wonder p3 s8 gimli s4 b10 shanks a3 b9 sasuke p2 u6 yoriichi a6 b12',
'yuta c6 u12 chahaein a8 b16 luke p2 r6 boromir y24 x42 brienne q4 g36 gamora q7 a7 puss q5 r9',

'guanyu a3 b5 zhaoyun r6 a12 leonidas x17 y28 zhangfei q5 p2 xiangyu g36 g91 achilles k j64 gwonyul s6 p12 hector g35 g65',
'lancelot q8 r8 spartacus a6 s12 baram s6 a9 tanjiru a4 r10 rokki q15 p3 akua p3 s9 mbaku p2 b5 shuri c4 c9',
'gambit s5 d11 kaido c4 b7 sabo a8 b13 stark p2 b4 byakuya c12 a48 edward s6 b10 erwin a6 s8 jinwoo p4 d9',
'bam q7 a5 hyunsu a6 b8 robin r4 a16 mando s3 p5 frodo q3 g52 okoye q6 b4 oberyn a4 r12 katakuri s6 p9',
'maul r4 a10 renji a4 b7 orm p2 c5 endorsi q5 p2 saturn g55 g114 polnareff k j32 nightking p2 u6',

'gwanggaeto s6 a15 napoleon g12 p3 alexander a4 b9 gwakjaeu q5 s3 lubu g32 g68 hannibal q4 q7 gangkamchan p2 c6 ondal q8 g41',
'donquixote q11 g48 mulan a2 s4 dalma a2 b5 taku q6 r4 skat g26 g63 jjangi r3 u7 cassie q15 p2 dpool r4 s12',
'walker q24 b4 minato r8 a16 maitogai q6 g58 buggy p2 d4 zenitsu q4 r6 yoruichi a8 r32 denji r10 a30 hani a3 b8',
'rak g28 g78 kiyoung q12 s4 flash a16 r80 woody q10 p3 donkey s3 a9 eomer s6 b10 drogo q5 b6 valkyrie k a8',
'mumen p2 b3 iida a6 r18 quicksilver r12 a36 dash a4 r14 jessie p2 s6 grievous r4 a16 kakashi q6 g25',

'genghis s3 d8 robinhood q18 f2 jangyeongsil s8 p20 jumong q8 g37 williamtell q12 g68 choemuseon p3 s9 link q6 g42 yangmanchun g41 g98',
'legolas r6 s12 odysseus p2 s6 nol k p3 youngi s6 b9 klintu p2 d6 gonan g34 g72 kate a4 s9 cyclops c6 u12',
'yelena q7 f2 usopp q12 p3 krillin s4 a12 fern r9 a24 nobara k b7 aki g43 b8 inumaki p3 u6 khun p2 s5',
'huidong q5 c5 goni s6 b10 judy q12 g38 catwoman r3 a9 nick q17 p2 riza q9 g55 hansolo q4 f5 sasha a4 p4',
'quill s4 c8 rocket s8 p16 greenarrow a5 f20 akai g62 g116 kamo q16 g44 haewonmaek a4 f12 tenten r12 d24',

'davinci s8 p15 icarus g22 b5 honggildong r4 s8 daenerys c4 u6 peterpan x18 y35 thor q12 g64 jeongpyeonggu s6 a15 seonnyeo q8 s4',
'aladdin q12 s3 earhart a6 r12 narae p2 s5 ribawi r8 a25 toni c4 c10 sera s8 p10 sam q5 p3 joaquin a4 b7',
'johnny c8 b13 vegeta c5 g6 frieza r12 a30 ochako p2 g21 mikasa a8 r20 hitsugaya s4 p8 mustang s6 b11 pororo s3 p6',
'douner q9 s4 beru r4 a12 superman q5 g38 buzz r4 c8 tinker p3 s9 carol c4 u9 storm p3 c8 kara q9 b5',
'marco q11 p3 boba s6 b9 tatsumaki a8 c15 hange s8 d12 kaitokid r8 d10 gohan c6 u10 ulquiorra q14 g66',

'yisunsin p2 s12 nelson c3 u6 jangbogo y25 x38 wanggeon q14 g42 blackbeard g33 p3 zhenghe q10 b4 hook a4 c6 sindbad q5 p4',
'popeye g22 g55 anyongbok s6 p8 haesol c4 a12 nupi g45 p2 hunk p2 b8 ppopa r8 a15 namor p2 c6 namora c3 u6',
'thing p2 b4 jinbe a6 b7 akainu s6 p16 koby a4 b6 alphonse p2 u6 todo s4 b5 panda r8 s15 gildong a6 r16',
'crong a4 s8 dooly q8 p3 shrek s3 c8 incredible q16 g57 chewie q19 b3 kizaru r9 a18 sengoku g33 g89 kisame c4 u8',
'attuma p2 s6 blackmanta c4 c10 captainhook p2 b4 tsuyu s6 p9 reiner a6 b9 colossus q11 g49 hagrid q9 s3',

'sejong s4 u8 zhugeliang s8 c15 merlin q12 g24 euljimundeok k w jeongyakyong q5 p2 newton k d2 yoda q8 p3 jeonwoochi p2 s6',
'curie c4 d9 gandalf q16 g54 byeol p2 b7 youngu q8 g29 toru c5 p7 elssa p3 u6 reed q6 b4 magneto c6 u12',
'sentry g45 b6 frieren r10 f21 law q4 q9 shoto p2 s4 megumi q7 p3 jogo s8 b12 rukia q14 g41 jongin a4 b8',
'rai q9 g63 gangrim q9 p2 harry c8 f13 hermione q4 g16 dumbledore p2 c5 wanda s6 u12 jeangrey c3 b7 endeavor c8 u15',
'zatanna p2 b3 saruman s3 p6 mcgonagall q5 s4 denken a4 b7 mera p3 s7 yamamoto c8 g112 jiraiya a4 b6',

'dracula c6 u9 faust p2 d6 nostradamus q8 p2 darthvader c6 u9 frankenstein q15 p3 wednesday p2 c4 gumiho d6 a9 medusa q12 r7',
'jekyll a10 r50 phantom p2 s6 muyeong a8 b13 narutto g32 c5 tanosu g44 p2 beida s3 a7 doom q9 u6 mystique p2 s4',
'ghost a4 r9 light g71 g119 dio r15 b31 madara g14 p2 makima q16 g54 mahito q12 c6 hisoka d2 d4 sooyoung s8 b10',
'frank q5 g25 agwi s3 b7 joker q19 b3 snape c6 b8 sauron q14 u5 orochimaru r4 a8 doflamingo r5 s10 chrollo q8 p4',
'douma d2 c6 palpatine c9 u18 bellatrix r6 c12 raven g42 s4 aura q12 p3 hela r4 s9 ryuk q8 g31',

'sunwukong a8 r72 seosan x23 y44 wusong k b5 samyeong s3 b6 luffy r20 r100 naruto s4 a16 brucelee a10 b21 choibaedal k g76',
'ali k a100 kenshiro r12 b16 bitna p3 s8 sanji a6 b11 pito r4 c8 saita g95 g115 shangchi r5 a10 beast s4 b7',
'kurt r4 s6 allmight g54 p2 jotaro r12 b40 rocklee a8 b18 akaza r12 a32 nezuko p2 s6 yor a8 r25 mori g34 b5',
'hyungseok r4 a12 ttochi s6 p8 po q13 g92 tailung a8 b13 elasti p2 s5 sakura q11 g59 neji k r128 tigress s6 b10',
'shifu a10 r20 tien c4 c8 widow q14 s4 ran a3 b7 garou s8 a16 daewi p3 b9 gyomei f10 b15',

'heojun m2 h5 nightingale h3 c6 huatuo i3 t4 janggeum i2 m5 hippocrates i2 m4 seondeok h2 t5 leejema h2 h4 simcheong t2 c4',
'schweitzer i2 m3 chopper i2 i4 onyu h3 h6 dokkaebi t2 t3 grut h2 c5 doraeng i2 i3 sue i2 h4 profx h3 c5',
'peggy x25 i2 tsunade h4 c8 brook y26 h4 king t2 t4 unohana i3 c6 anya i2 h3 leorio i2 m2 dukchun t2 h4',
'sinbi x35 i3 dokja i2 t5 genie h2 h3 olaf h3 h5 grogu i2 c4 heiter i2 t3 recoverygirl m3 m5 shoko t2 m6',
'mantis h2 c4 tamayo t3 t4 seolhwa i3 h4 byunggu m2 c5 galadriel t2 i4 dende m2 c3 josuke i3 h8'
];
var names = { j:'추격 찌르기', w:'물길 열기', f:'추격 연사', d:'시한 폭발', m:'위급 우선', r:'초고속', a:'가속 연타', b:'연타 후 일격', s:'점사', p:'여진', c:'채널링', u:'집중 폭발',
  g:'모아 치기', q:'속공', h:'지속 회복', t:'점점 큰 회복', i:'응급처치', x:'보호 먼저', y:'강화 먼저' };
function ms(n) { return Math.round(n*1000)/1000; }
function opening(e) {
  return e.t === 'cleanse' || e.t === 'wAloft' || e.t === 'taunt' || e.s === 'def' || e.s === 'shd';
}
function compose(s,code) {
  var kind=code[0], n=+code.slice(1), B=s.beats || [0], last=B.length-1;
  if (kind==='k') { s.tempo={kind:kind, name:'고유 동작'}; return; }
  if (kind==='w') {
    s.tempo={kind:kind,name:names.w,pieces:[1,1],count:1};
    s.desc='끌어당긴 뒤 자리를 떠나도 물길이 터진다. '+s.desc;
    return;
  }
  if(kind==='j') {
    var stab=s.eff.find(function(e){return e.t==='wFlurry';});
    s.beats=[n/100];
    s.tempo={kind:kind,name:names.j,pieces:[1+stab.n],count:1+stab.n,reach:stab.r};
    s.desc=names.j+' · '+s.beats[0]+'초. '+s.desc;
    return;
  }
  var buff=kind==='x'||kind==='y', single=kind==='g'||kind==='q', channel=kind==='c'||kind==='u';
  var type=s.eff.some(function(e){return e.t==='dmg';})?'dmg':'heal', heal=!buff && type==='heal';
  var groups=B.map(function(_,i){return s.eff.some(function(e){return e.t===type && (e.b||0)===i;});});
  var total=groups.filter(Boolean).length, finish=kind==='b' && total>1, j=0;

  var count=buff?2:single?1:n, pieces=groups.map(function(has){
    if(buff) return 2;
    if(!has) return 1;
    if(finish && j===total-1) return 1;
    var size=(count-(finish?1:0))/(total-(finish?1:0));
    return Math.round((++j)*size)-Math.round((j-1)*size);
  });
  var duration=single||buff?n/100:
    channel?Math.min(2.45,1.12+.087*n):
    kind==='r'?Math.min(1.14,.22+.018*n):
    kind==='a'?Math.min(1.38,.36+.038*n):
    kind==='d'?Math.min(2.28,.88+.098*n):
    kind==='f'?Math.min(1.75,.24+.073*n):
    kind==='s'?Math.min(1.75,.34+.086*n):
    kind==='p'?Math.min(1.97,.73+.14*n):
    heal?(kind==='i'?.26+.12*n:Math.min(2.3,.42+.29*n)):
    Math.max(B[last],Math.min(1.6,.59+.05*n));
  var start=groups.indexOf(true), wind=start>0?B[start-1]:0;
  if(wind) duration=Math.max(duration,wind+.15*(last-start+1));
  var done=0;
  s.beats=B.map(function(t,i){
    if(i<start || s.wi==='musashi' || s.wi==='mihawk' || s.wi==='newton') return t;
    if(finish && B[last]>0) return ms(t/B[last]*duration);
    if(!groups[i] || single || buff) return ms(duration*(i+1)/B.length);
    done+=pieces[i];
    var f=done/count;
    return ms(wind+(duration-wind)*(kind==='a'?f*(1.7-.7*f):f));
  });
  var label=names[kind], hint=label+' '+count+(heal?'회':'타');
  if(buff) hint=label+' · '+duration+'초 뒤 나머지 강화';
  else if(single) hint=kind==='q'?'속공 한 방':ms(duration+(s.fall?s.fall.delay:0))+'초 모아 한 방';
  else if(channel) hint=label+' '+duration.toFixed(1)+'초 · '+count+(heal?'회 회복':'타')+' (이동 시 중단)';
  else if(kind==='f') hint+=' · 쓰러지면 다음 적';
  else if(kind==='d') hint+=' · 처음 맞은 적을 따라감';
  else if(kind==='m') hint+=' · 체력 35% 이하면 먼저 크게';
  else if(kind==='p') hint+=' · 이동 가능';
  else if(kind==='i') hint+=' · 처음에 절반 이상';
  var t=s.tempo={kind:kind,fireOnLanding:s.wi==='nol',name:label,count:count,pieces:pieces,channel:channel,heal:heal,buff:buff};
  if(buff) {
    t.early=s.eff.map(function(e){return opening(e)===(kind==='x');});
    if(!t.early.some(Boolean)||t.early.every(Boolean)) throw Error(s.name+' 강화 순서');
  }

  var desc=s.desc.split(' 약점:');
  if(!heal && count>total && total>1) {
    desc[0]=desc[0].replace(/(두|세|네|다섯|여섯) 번(?!째)/g,'$1 차례');
    if(s.wi==='luffy') desc[0]=desc[0].replace('다섯 차례 모두','다섯 묶음으로 총');
  }
  if(!heal && s.eff.some(function(e){return e.t==='wDmgN'||e.t==='wTop'||e.t==='wMore';})) {
    hint=hint.replace('모아 한 방','후 첫 타').replace('속공 한 방','속공').replace(/(\d+)타/,'본타 $1회');
  }
  if(s.wi==='junghyuk' && s.wa) desc[0]=desc[0].replace('세 차례 내리긋고','세 차례에 걸쳐 열두 번 긋고');
  if(s.wi==='ali' && s.wa) desc[0]=desc[0].replace('손바닥 둘과 큰 주먹','백 번의 손바닥과 주먹');
  if(s.wi==='lubu') hint='모아 치기';
  s.desc=hint+'. '+desc.join(' 약점:');
}
book.forEach(function(row){
  var r=row.split(' ');
  for(var i=0;i<r.length;i+=3) {
    compose(D.SKILLS[D.wiUlt(r[i],false)],r[i+1]);
    compose(D.SKILLS[D.wiUlt(r[i],true)],r[i+2]);
  }
});


D.ultPart=function(Q) {
  var t=Q.tempo,i=Q.bi,n=t.pieces[i],j=Q.sub||0,k=t.kind;
  if(n<2) return null;
  var begin=i?Q.at[i-1]:0,end=Q.at[i],f=(j+1)/n,lo=j/n,hi=f;
  if(t.buff || t.heal) f=j/(n-1);
  if(k==='p' && !i) f=t.fireOnLanding?j/(n-1):.04+.96*j/(n-1);
  if(k==='j') {lo=0;hi=1;}
  if(k==='d' && n>1) f=j===0?.1:.75+.25*j/(n-1);
  if(k==='a') f=f*(1.65-.65*f);
  if(k==='s' && n>2) f=(j+1+3*Math.floor(j/3))/(n+3*Math.floor((n-1)/3));
  if(k==='b' && t.pieces.length===1 && j<n-1) f*=.62;
  if(k==='t'||k==='u'||(k==='b' && t.pieces.length===1)) { lo*=lo; hi*=hi; }
  if(k==='d') { lo=j?.16+.84*(j-1)/(n-1):0; hi=.16+.84*j/(n-1); }
  if(k==='p'||k==='i') { lo=j?.5+lo*.5:0; hi=.5+hi*.5; }
  return {at:begin+(end-begin)*f,lo:lo,hi:hi,first:j===0,more:j+1<n};
};
D.ultEffects=function(s,t,part) {
  if(t.kind==='j') {
    if(part.first) return s.eff.filter(function(e){return e.t==='dmg';});
    return [Object.assign({},s.eff.find(function(e){return e.t==='wFlurry';}),{n:1})];
  }
  return s.eff.filter(function(e,idx){
    if(t.buff) return t.early[idx]===part.first;
    if(t.heal) return e.t==='heal' || part.first;
    return e.t==='dmg' || !part.more;
  });
};

D.tempoHeal=function(o,v,amt) {
  var part=o.part, lo=part.lo, hi=part.hi;
  if(o.triage) {
    if(o.pools[v.id]==null) o.pools[v.id]=v.hp<=v.mhp*.35;
    if(o.pools[v.id]) { lo=part.first?0:.7+lo*.3; hi=.7+hi*.3; }
  }
  return Math.round(amt*hi)-Math.round(amt*lo);
};

D.tempoNext=function(sim,q,s) {
  var best=null,near=Infinity;
  sim.foes(q.u).forEach(function(v){
    var r=D.fpDist(q.u,v), d=D.fpDist(q.tgt,v);
    if(v.side==='neutral'||r<s.rng[0]||r>(q.tempo.reach||s.rng[1])||d>=near) return;
    best=v; near=d;
  });
  return best;
};


D.tempoRound=function(pool,key,x) {
  if(!pool) return x;
  x+=(pool[key]||0);
  var value=Math.round(x); pool[key]=x-value; return value;
};
})(DS);

(function(A){
'use strict';

A.register('arc',{
  genghis:     ['flock',0,'flight'],
  robinhood:   ['recurve',0,'flight'],
  jangyeongsil:['salvo',0,'field'],
  jumong:      ['recurve',1,'channel'],
  williamtell: ['recurve',2,'flight'],
  choemuseon:  ['salvo',1,'field'],
  link:        ['recurve',3,'trap'],
  yangmanchun: ['recurve',4,'channel'],
  legolas:     ['flock',1,'flight'],
  odysseus:    ['salvo',2,'summon'],
  nol:         ['salvo',3,'field'],
  youngi:      ['chorus',0,'field'],
  klintu:      ['flock',2,'flight'],
  gonan:       ['toss',0,'strike'],
  kate:        ['flock',3,'flight'],
  cyclops:     ['cutter',0,'channel'],
  yelena:      ['breech',0,'strike'],
  usopp:       ['toss',1,'flight','#34983f','#effe86'],
  krillin:     ['cutter',1,'flight'],
  fern:        ['relay',0,'channel'],
  nobara:      ['bind',0,'trap'],
  aki:         ['bind',1,'avatar'],
  inumaki:     ['chorus',1,'channel'],
  khun:        ['relay',1,'field'],
  huidong:     ['toss',2,'flight'],
  goni:        ['cutter',2,'flight'],
  judy:        ['chorus',2,'strike'],
  catwoman:    ['relay',2,'strike'],
  nick:        ['toss',3,'flight'],
  riza:        ['breech',1,'strike'],
  hansolo:     ['breech',2,'strike'],
  sasha:       ['flock',4,'flight'],
  quill:       ['relay',3,'flight'],
  rocket:      ['salvo',4,'field'],
  greenarrow:  ['recurve',5,'flight'],
  akai:        ['breech',3,'channel'],
  kamo:        ['cutter',3,'channel'],
  haewonmaek:  ['bind',2,'trap'],
  tenten:      ['relay',4,'summon']
},function(g,p,D){
  var v=p.v,M=p.mode,A=p.aw,t=p.t,h=p.h,q=p.tail,Q=q*(2-q),f=1-q,F=p.pulse;
  var H=p.hue,L=p.light,B='#18152f',W='#fffdea',pi=Math.PI,S=Math.sin,C=Math.cos,sat=D.sat;
  var i,j,s,n,d,a,b,r,u,w,k,x,y,l=p.len,X=p.tx-p.x,Y=p.ty-p.y,T=p.targets,N=T.length;
  var line=D.line,flash=D.spark;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function plate(c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2)g.lineTo(arguments[j],arguments[j+1]);
    g.closePath();g.fillStyle=c;g.fill();g.globalAlpha=old;
  }
  function silk(x,y,u,v,b,d,w,c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(x,y);
    var a=Math.atan2(d-y,b-x),dx=w*S(a),dy=w*C(a);
    g.quadraticCurveTo(u-dx,v+dy,b,d);g.quadraticCurveTo(u+dx,v-dy,x,y);g.fill();g.globalAlpha=old;
  }
  function dart(x,y,a,r,c,o){
    at(x,y,a);g.scale(r,r);
    plate(c,o,-17,-3,-11,-1,-7,-1,-10,-4,1,0,-10,4,-7,1,-11,1,-17,3,-15,0);
    plate(L,o,-15,0,-6,-.9,-7,-2,1,0,-6,1);g.restore();
  }

  function toward(i){
    var dx=T[i].x-p.x,dy=T[i].y-p.y;
    at(0,0,Math.atan2(dy,dx));return Math.sqrt(dx*dx+dy*dy);
  }
  at(p.x,p.y,0);
  if(M==='recurve'||M==='flock'){
    var fan=M==='flock',again=fan?(v===1||v===4):A&&v===0,step=fan?.1:.52,second=again&&t>=step;
    k=again?(second?sat((t-step)/(fan?.3:.56)):sat(t/step)):h;
    d=fan?.31:v===4?.66:v===1?.35:.49;
    u=sat((k-d)/(1-d));b=sat(k/d);w=b*(1-sat(u*5))-.27*S(5*pi*u)*(1-u);
    r=(A?21:16)+(v===1?3:0)-3*w-8*Q;
    at(0,0,p.a+(fan?(v-2)*.14*(1-u):0));
    for(s=-1;s<=1;s+=2){
      at(8,0,0);g.scale(1,s);
      x=-2-9*w;
      plate(B,f,0,-2,6,4,1,r*.7,x+4,r-3,x,r,-1,6);
      plate(H,f,0,0,5,4,x+5,r-4,x,r,x-2,r-5,-1,7);
      silk(2,0,5,r*.4,x,r,2,L,f);
      line(g,x,r,-3-17*w,0,.95,L,f);
      if(A)plate(L,f,2,8,9,r*.9,4,r*.7,x+3,r+5,1,r*.57);
      g.restore();
    }
    if(!fan){
      x=(5-17*w)*(1-u)+l*u+Q*6;
      y=(v===4?-15:v===0?6:0)*S(pi*u);
      if(second)dart(l,0,0,1.18,H,f);
      if(v===5&&A)for(s=-1;s<=1;s+=2)dart(x-4,y+s*10*(1-u),-.2*s,.8,L,f);
      silk(x,y,x-l*u*.32,y*1.4,4+l*u*Q,0,v===1?7:3,H,.74*f);
      dart(x+8*(1-u),y,y?Math.atan2((v===4?-15:6)*pi*C(pi*u),l):0,v===1?1.75:1.14,H,f);
      if(v===3||v===2)for(i=0;i<(v===3?4:2);i++){
        at(l,0,i*pi/(v===3?2:1)+(v===3?pi*b*(A?2:1):.8*Q));
        r=10+14*(1-u);plate(H,f,r,-6,r+4,0,r,6,r+1,0);line(g,r+2,0,r-5,0,1.25,L,f);g.restore();
      }
      if(v===4&&A)for(i=-1;i<=1;i++){
        at(1-4*Math.abs(i),i*12,0);plate(H,f,0,-6,8,-5,11,0,8,5,0,6,3,0);line(g,7,-4,9,0,1.5,L,f);g.restore();
      }
      if((v===0||v===5)&&q>0)for(i=1;i<N;i++){
        x=T[i].x-p.tx;y=T[i].y-p.ty;a=Math.atan2(y,x)-p.a;d=Math.sqrt(x*x+y*y)*sat(2*Q);
        dart(l+C(a)*d,S(a)*d,a,.83,H,f);
      }
    }
    g.restore();
    if(fan)for(i=0;i<N;i++){
      d=toward(i);s=i%2?1:-1;j=i-(N-1)*.5;
      a=sat((k-.08-i*.052)/(.92-i*.052));x=7-8*w+(d-7)*a;
      b=v===1?(second?-1:1)*12:v===4?-5*Math.sign(T[i].x-p.x):v===2?0:s*(7+i);
      y=(j*4+(A?7:0)*s)*(1-a)+b*S(pi*a*(v===3?2:1));
      silk(x,y,x*.62,y*1.8,x*Q,0,A?3:2,H,.66*f);
      dart(x,y,Math.atan2(-j*4+b*pi*C(pi*a),d),.82,H,f);
      if((A||v===3)&&a>.82)flash(g,d,0,3+S(q*pi)*5,L,f);
      g.restore();
    }
  }else if(M==='salvo'){

    n=v===1?3:v===2?(A?4:3):4;
    at(0,0,p.a);
    if(v===0||v===1){
      r=(A?22:17)-6*F;plate(B,f,4,-11,r,-9,r,9,4,11,7,0);
      for(i=0;i<n;i++){
        y=(i-(n-1)*.5)*(v?7:5);x=r-(p.beat===i?4*F:0);
        line(g,4,y,x,y,4,H,f);line(g,x-3,y,x+1,y,2,i<=p.beat?B:L,f);
        if(A){
          line(g,3,y-2,x-1,y-2,.7,L,f);
          if(i===p.beat)plate(L,F,x,y-4,x+17*F,y,x,y+4);
        }
      }
    }else dart(l*sat(h*3)+4,0,0,1.3,H,f);
    g.restore();at(X,Y,0);
    if(v===2){
      y=-37*S(pi*h);silk(0,0,-5,y*.8,0,y,4,H,f);flash(g,0,y,8,L,f);
      for(i=0;i<n;i++){
        a=2*pi*i/n+(A?h*1.5:0);d=(27-18*h)*(1+Q);
        at(C(a)*d,S(a)*d*.68,0);line(g,0,5,0,-12,1.3,L,f);
        plate(H,f,0,-12,12,-10+3*S(i+15*t),8,-7,11,-3,0,-5);g.restore();
      }
    }else if(v===3){
      for(i=-3;i<=3;i++){
        u=sat(h*2.5-Math.abs(i)*.35);x=i*(4+5*u);y=(A?-26:-16)*u*f*(.84+.16*S(i+27*t));
        silk(x,5,x-7,y*.4,x+(A?10:4)*S(13*t+i),y,6,H,f);flash(g,x,2+y*.35,3,L,f);
      }
    }else for(i=0;i<n;i++){
      k=t-p.fall-(p.times&&p.times[i]||0);if(k<-.27||k>.29)continue;
      u=sat(1+k/.27);b=sat(k/.29);j=i-(n-1)*.5;
      x=j*(A?12:8)-(1-u)*(v===1?X:12);y=-(1-u)*(v===1?Y+99*u:58)+5*S(8*i);
      if(v===4){
        x=j*(7+12*b);y=-12*(1-u)-19*S(pi*b);
        if(k<0){at(x,y,u*(A?6:3));D.ring(g,0,0,A?5:3,4,H,f);line(g,4,0,9,0,2,L,f);g.restore();continue;}
      }
      if(k<0){dart(x,y,v===1?Math.atan2(Y+99*(2*u-1),X):pi*.42,A?1.27:.9,H,f);}
      else for(s=-1;s<=1;s+=2){
        d=(A?21:15)*s*b;silk(x,y,x+d*.4,y-27,x+d,y-16*b,6,H,1-b);flash(g,x+d,y-16*b,5*(1-b),L,1-b);
      }
    }
    g.restore();
  }else if(M==='cutter'){

    at(0,0,p.a);
    var times=v===0?(A?[.3,.5,.86]:[.3,.6]):v===1?(A?[.56,.72,.88]:[.62]):v===2?(A?[.36,.52,.68,1.42]:[.34,.56,.9]):[A?.42:.32];
    for(s=-1;s<=1;s+=2){
      r=13*(1-h)+4+F*4;
      if(v===3)silk(-9,s*r,9,s*r*1.7,14,0,7,H,f);
      else plate(H,f,5,s*r,12,s*(r-4),20,s*r,11,s*(r+1),8,s*(r+5));
      line(g,5,s*r,12,s*(r-4),1,L,f);
      if(v===1&&p.beat>=0)line(g,4,s*Q*10,l,s*Q*10,1+F,L,f);
    }
    for(i=0;i<times.length;i++){
      k=t-times[i];if(k<-.42||k>.25)continue;
      u=sat(1+k/(v===1?.34:.24));b=sat(k*4);x=10+(l-10)*u;
      w=A&&i===times.length-1?1.5:1;
      line(g,x*b,0,x,0,(v===0?9:3)*w,H,.72*(1-b));line(g,x*b,0,x,0,w*1.4,L,1-b);
      if(v===1){
        at(x,0,0);g.scale(.5+.28*S(pi*u),w);g.rotate(15*t);
        g.beginPath();for(j=0;j<20;j++){r=j%2?8:14;g.lineTo(r*C(pi*j/10),r*S(pi*j/10));}
        g.closePath();g.globalAlpha*=1-b;g.fillStyle=H;g.fill();D.ring(g,0,0,6,3,L,1);g.restore();
      }else if(v===2){
        at(x,7*(1-u)*(i-1),pi*u+.27*i);g.scale(w,.13+w*Math.abs(C(2*pi*u)));
        plate(B,1-b,-6,-9,6,-9,6,9,-6,9);plate(H,1-b,-5,-8,5,-8,5,8,-5,8);
        plate(L,1-b,0,-6,4,0,0,6,-4,0);g.restore();
      }else{
        dart(x,0,0,w,H,1-b);flash(g,x,0,8*w,L,1-b);
        if(A)for(s=-1;s<=1;s+=2)silk(8,0,x*.65,s*(v===3?11:5),x,0,s*3,H,1-b);
      }
    }
    g.restore();
  }else if(M==='breech'){

    at(0,0,p.a);k=v===2?.16:v===3?.59:.39;u=sat((h-k)/(1-k));w=S(pi*sat(1.8*u));
    r=15+3*v-8*w;plate(B,f,3,-3,r,-3,r+2,2,9,2,5,8,3,7);
    line(g,5,-2,r,-2,2,H,f);line(g,r-5,-2,r,-2,1.2,L,f);
    for(s=-1;s<=1;s+=2){
      y=s*(3+9*w);plate(H,f,9,y,13,y+s*3,r+5,y,r,y-2*s);
      if(A)silk(r,y,r+9,s*12,r+16,0,4,L,f);
    }
    x=r+(l-r)*u;
    if(u>0){
      k=u*.62+q*.38;at(10-k*25,-38*S(pi*k)*Math.sign(C(p.a)),k*10);
      plate(L,f,-4,-1,3,-1,3,1,-4,1);g.restore();
      line(g,r+(x-r)*Q,0,x,0,v===2?5:2,H,f);flash(g,x,0,4+w*7,L,f);
    }
    n=v===0?3:v===1?4:v===3?6:2;
    for(i=0;i<n;i++){
      at(l,0,pi*2*i/n+(A?pi:1)*(1-u)+v*.25);
      b=8+(v+3)*3*(1-u);
      plate(H,f,b,-6,b+4,0,b,6,b+1,0);line(g,b-5,0,b+4,0,1.3,L,f);g.restore();
    }
    g.restore();
  }else if(M==='toss'){

    at(0,0,p.a);u=sat((h-.34)/.66);
    b=6-14*sat(h/.34)*(1-sat(u*6));
    for(s=-1;s<=1;s+=2){
      plate(H,f,3,0,7,s*10,13,s*12,11,s*7,8,0);line(g,12,s*10,b,0,1.5,L,f);
    }
    g.restore();n=v===1||v===2?N:1;
    for(i=0;i<n;i++){
      x=n===1&&v!==1&&v!==2?X:T[i].x-p.x;y=n===1&&v!==1&&v!==2?Y:T[i].y-p.y;
      a=sat((h-.34-.05*i)/(.66-.05*i));r=v===0?(A?23:0):v===2?31:18;
      k=-r*Math.abs(S(pi*a*(v===0&&A?2:1)));
      x=x*a+C(p.a)*b*(1-a);y=y*a+S(p.a)*b*(1-a)+k;
      silk(0,0,x*.49,y*.42+k,x,y,3,H,.65*f);
      at(x,y,v===0&&!A?p.a:a*pi*(A?4:2));
      if(v===0&&!A)dart(0,0,0,1,H,f);
      else if(v===3||v===2){
        plate(v===3?'#afaaff':L,f,-5,-4,-3,-8,4,-8,6,-4,5,6,-5,6);
        line(g,0,4,0,11,3,H,f);line(g,-3,-4,-3,1,1,W,f);
      }else{
        w=v===0?3+6*a:3;D.ring(g,0,0,w,w,H,f);flash(g,0,0,w,L,f);
      }
      g.restore();
      if(v===1&&A&&q===0)for(s=-1;s<=1;s+=2)plate('#ff8036',a,x,y,x+s*9,y-11,x+s*7,y-3);
      if(q>0&&v!==0)for(s=-1;s<=1;s+=2)silk(x,y+4,x+s*3,y-12*Q,x+s*13*Q,y-11*Q,5,A?'#ff8c32':H,f);
    }
  }else if(M==='bind'){

    k=v===1?(A?.62:.88):v===0?.3:A?.42:.52;u=sat(t/k);
    at(0,0,p.a);
    for(s=-1;s<=1;s+=2){
      silk(4,0,l*.52,s*28*S(pi*u),u*l,0,s*3,H,f);dart(l*u,0,0,.84,H,1-u);
    }
    g.restore();at(X,Y,0);n=v===1?2:3;
    for(i=0;i<n;i++){
      a=2*pi*i/n+(v===0?-.4:v===1?pi*.85:t*3+q);
      at(0,0,a+(A?.68*S(t*7)*(1-h):0));x=(1-u)*19+9-F*6+Q*19;
      if(v===0){
        x+=p.beat<i?10:0;line(g,x-8,0,x+6,0,3,B,f);line(g,x-7,0,x+6,0,1,L,f);
        line(g,x+6,-5,x+6,5,3,H,f);
      }else if(v===1){
        plate(B,f,x,-19,x+10,-10,x+5,11,x-2,17,x-4,6,x+1,8,x-4,-3,x+1,-1);
        silk(x,-19,x+13,4,x-2,17,6,H,f);line(g,x-4,-3,x+1,-1,1.4,L,f);
      }else{
        silk(x,-19,x+17,1,x-8,21,7,B,f);silk(x,-17,x+11,3,x-9,22,3,L,f);
        if(!A)plate('#e42c45',f,x,-6,x+5,-6,x+5,6,x,6);
      }
      if(A&&F>0)plate(L,F,0,0,13,-5,10,-2,26,-3,7,3,8,0);
      if(h>.6&&v===0){r=31*sat((1-h)/.4);silk(r,-16,r+18,0,r,16,6,A?B:H,f);}
      g.restore();
    }
    g.restore();
  }else if(M==='chorus'){

    if(v===0){
      u=sat(2*h);r=(A?25:19)*u;
      line(g,0,-17*u,0,9,2,L,f);
      for(i=-3;i<=3;i++){
        a=(i+.5)*.42+(A?0:h*5);b=a-.42;
        x=r*C(a-pi/2);y=r*S(a-pi/2)-5;
        plate(i%2?L:H,.85*f,0,-4,x,y,r*C(b-pi/2),r*S(b-pi/2)-5);
        line(g,x,y,x*(1+q),y+q*27,1,L,f);
      }
    }else{
      at(0,0,p.a);r=7+F*5;plate(H,f,4,-3,17,-r,17,r,4,3);line(g,16,-r,16,r,2,L,f);g.restore();
      k=v===2?h:p.beat<0?sat(t/.4):p.beat===0?sat((t-.4)/(A?.18:.2)):sat((t-(A?.58:.6))/(A?.6:.4));
      for(i=0;i<(v===2?1:N);i++){
        d=v===2?l:toward(i);if(v===2)at(0,0,p.a);
        x=d*k;r=6+6*k+F*4;
        for(j=0;j<(A?3:2);j++)silk(x-6*j,-r,x+r-6*j,0,x-6*j,r,4,j%2?L:H,f);
        if(A&&q>0)line(g,d-5,-r,d+5,r,2,L,f);g.restore();
      }
    }
  }else if(M==='relay'){

    for(i=0;i<N;i++){
      d=toward(i);s=i%2?1:-1;u=sat((h-i*.073)/(.7-i*.04));r=9+5*S(pi*u);
      y=s*(r+3*(i>>1));x=5+u*(d-5);b=y*(1-u);
      if(v===2||v===4){
        k=(A?32:21)*S(pi*u)*s;if(A)b+=s*12*S(2*pi*u);
        silk(3,0,x*.61,k,x,b,v===2?5:7,H,f);
        silk(3,0,x*.61,k-3,x,b,1.8,L,f);
        if(v===4)line(g,4,y-6,4,y+6,4,L,f);
      }else{
        k=v===1?y*(1-sat((u-.64)/.36)):b+8*S(pi*u*v)*s;if(A)k+=s*13*S(pi*u);
        at(5,y,u*(A?pi*2:pi));w=v===3?3:6;
        plate(B,f,-w,-5,w,-5,w,5,-w,5);plate(H,f,1-w,-4,w-1,-4,w-1,4,1-w,4);
        line(g,-w,-4,w,-4,1.4,L,f);g.restore();
        line(g,5,y,x,k,2.5,H,.78*f);b=k;
      }
      if(v===2)flash(g,x,b,6,L,f);
      else if(v===1)plate(L,f,x-4,b-4,x+4,b-4,x+4,b+4,x-4,b+4);
      else dart(x,b,-s*.4,.76,A?L:H,f);
      if(A&&u===1)line(g,x-4,-10-8*q,x+6,8+8*q,1.7,H,f);
      if(v===3)plate(L,f,3,y-2,-7-8*u,y,3,y+2);
      g.restore();
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

A.register('fly',{
  davinci:       ['hangar',0,'summon'],
  icarus:        ['stoop',0,'flight'],
  honggildong:   ['grapnel',0,'rush'],
  daenerys:      ['strafe',0,'summon'],
  peterpan:      ['updraft',0,'buff'],
  thor:          ['thunder',0,'strike'],
  jeongpyeonggu: ['hangar',1,'flight'],
  seonnyeo:      ['updraft',1,'avatar'],
  aladdin:       ['hangar',2,'flight'],
  earhart:       ['strafe',1,'flight'],
  narae:         ['flock',0,'flight'],
  ribawi:        ['grapnel',1,'rush'],
  toni:          ['lens',0,'channel'],
  sera:          ['flock',1,'avatar'],
  sam:           ['stoop',1,'flight'],
  joaquin:       ['flock',2,'summon'],
  johnny:        ['flare',0,'avatar'],
  vegeta:        ['lens',1,'channel'],
  frieza:        ['lens',2,'channel'],
  ochako:        ['crags',0,'field'],
  mikasa:        ['grapnel',2,'strike'],
  hitsugaya:     ['flock',3,'summon'],
  mustang:       ['flare',1,'field'],
  pororo:        ['stoop',2,'flight'],
  douner:        ['flock',4,'flight'],
  beru:          ['flock',5,'avatar'],
  superman:      ['lens',3,'channel'],
  buzz:          ['stoop',3,'flight'],
  tinker:        ['flock',6,'flight'],
  carol:         ['lens',4,'avatar'],
  storm:         ['thunder',1,'field'],
  kara:          ['stoop',4,'strike'],
  marco:         ['updraft',2,'avatar'],
  boba:          ['strafe',2,'rush'],
  tatsumaki:     ['crags',1,'channel'],
  hange:         ['grapnel',3,'trap'],
  kaitokid:      ['flock',7,'rush'],
  gohan:         ['lens',5,'channel'],
  ulquiorra:     ['stoop',5,'strike']
},function(g,p,D){
  var m=p.mode,v=p.v,aw=p.aw,H=p.hue,L=p.light,B='#17203e';
  var sat=D.sat,pi=Math.PI,tau=pi*2,S=Math.sin,C=Math.cos;
  var t=p.t,h=p.h,z=p.tail,k=p.pulse,dx=p.tx-p.x,dy=p.ty-p.y,aim=p.a,far=p.len;
  var list=p.targets,n=list.length,i,j,a,b,s,x,y,r,u,q,l,w,e,d,f;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function end(c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;g.fill();g.globalAlpha=old;
  }
  function cut(c,o){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    end(c,o);
  }
  function sweep(c,o,x,y,a,b,u,v,w){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);
    var k=w/(Math.sqrt((u-x)*(u-x)+(v-y)*(v-y))||1);
    g.quadraticCurveTo(a+(v-y)*k,b-(u-x)*k,x,y);end(c,o);
  }
  function wing(s,fold,span,type){
    at(0,0,s*fold);g.scale(span,s*span);
    if(type===1)cut(H,1,4,0,1,14,-5,21,-5,13,-10,15,-6,2);
    else if(type===2){
      g.beginPath();g.moveTo(4,0);g.lineTo(5,12);g.lineTo(-8,22);
      g.quadraticCurveTo(-4,14,-12,13);g.quadraticCurveTo(-5,9,-10,4);g.lineTo(4,0);end(H,.94);
    }else cut(H,1,5,0,4,10,0,17,-8,23,-4,15,-11,19,-6,11,-13,14,-7,4);
    cut(L,.94,4,0,3,11,type===1?-5:-7,21,0,10,0,4,-6,5);
    cut(B,.76,-1,6,-2,11,-8,14);g.restore();
  }
  function rock(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-5,-2,-1,-6,4,-5,6,1,2,5,-4,4);
    cut(H,1,-4,-2,0,-5,4,-4,1,1,-3,3);
    cut(L,.95,0,-5,4,-4,2,-2,-4,-2);g.restore();
  }
  at(p.x,p.y,0);
  if(m==='stoop'){

    u=sat(h*1.42);b=S(pi*u);a=v===0?tau*2*u:v===2?tau*u:0;
    r=v===4?47:25+v*2;q=1-(1-u)*(1-u);
    x=dx*q+(v===2?12*S(tau*u):0);y=dy*q-r*b;
    e=sat((h-.704)*2.3+z);
    if(e<.8){
      at(x,y,a+Math.atan2(2*dy*(1-u)-r*pi*C(pi*u),2*dx*(1-u)));
      g.globalAlpha*=sat(1-e*1.3);
      for(s=-1;s<=1;s+=2){
        if(v===4||v===0)sweep(v===4?'#fa2548':H,1,5,0,-16,s*(8+6*S(25*t)),-31,s*(9+3*v),s*15);
        else wing(s,-.25+u*1.3-e,1+b*.12,v===5?2:v===1||v===3?1:0);
        if(aw)sweep(L,.9,-26,s*(10+6*C(t*23)),-9,-s*8,8,0,s*5);
      }
      cut(H,1,-21,-5,6,-4,aw&&v===5?23:11,0,6,4,-21,5,-12,0);
      cut(L,1,-10,-2,aw&&v===5?21:10,0,-12,2);g.restore();
    }
    for(s=-1;s<=1&&e>0;s+=2){
      q=s*(7+e*(aw?31:18));y=6-17*S(e*pi);
      sweep(H,1-e,dx,dy+5,dx+q,dy+12,dx+q,dy+y,s*14);
      sweep(L,1-e,dx,dy+6,dx+q,dy+9,dx+q,dy+y,s*5);
      if(aw)sweep(L,1-e,dx+q*.5,dy+3,dx+q*.64,dy-12,dx+q*1.2,dy-14+9*e,s*6);
    }
  }else if(m==='hangar'){

    u=v?h:sat(h*3);x=dx*u;y=dy*u-(v===2?8+6*S(t*16):22)*sat(t*5);
    if(v===2){
      at(x,y,aim);w=5*S(t*19);
      cut(H,1,-15,-7+w,0,-7,15,-7-w,15,7-w,0,7,-15,7+w);
      for(s=-1;s<=1;s+=2){
        sweep(L,1,-24,9*s+w,-13,4*s+w,15,s*6-w,4*s);
        if(aw||s===1)D.spark(g,-6-z*8,s*(3+z*12),5,L,1);
      }
      cut(L,1,-6,0,1,-4,8,0,1,4);g.restore();
    }else{
      for(i=0;i<(aw&&!v?3:1);i++){
        a=6*t+tau*i/3;at(x+(v?0:16*C(a)*u),y+(v?0:6*S(a)*u),v?aim:a+pi/2);
        r=i?.55:.86;g.scale(r,r);
        for(s=-1;s<=1;s+=2){
          wing(s,.28+.38*S(t*15+i),1,1);D.line(g,-10,0,0,12*s,1,B,1);
        }
        cut(B,1,-13,-3,5,-4,11,0,3,4,-13,3,-9,0);cut(L,1,-9,-1,9,0,-7,2);g.restore();
      }
      for(i=0;i<p.count;i++){
        a=i===p.count-1?(v?(aw?1.16:.78):(aw?1.34:1.16)):.42+i*(aw?.14:.16);
        u=1+(t-a)/.22;if(u<=0||u>1.24)continue;
        q=v?h:1;e=6*(a-.22)+(aw?i*tau/3:0);
        x=q*dx+(v?0:16*C(e));y=q*dy-22*(1-u*u)+(v?0:6*S(e)*(1-u));
        D.line(g,x,y,x,y-9*u,2,L,.94);rock(x,y,9*t,v&&aw&&i===4?1.6:.72);
      }
    }
  }else if(m==='strafe'){

    at(0,0,aim);q=v?h:0;x=q*far;y=v?5*S(h*tau)*(1-q):0;
    at(x,y,0);
    for(s=-1;s<=1;s+=2){
      if(v===2)cut(H,1,8,s*3,-11,s*7,-29-8*k,s*4,-8,0);
      else wing(s,.4+.5*S(t*17),1,v===0?2:0);
      sweep(L,.85,0,0,-14,s*(14+3*k),-32,s*(4+3*S(18*t)),s*3);
    }
    g.restore();
    for(i=0;i<(v?3:2);i++){
      a=v?.1+.25*i:.15+.35*i;u=1+(t-a)/(i?.19:.14);
      if(u<0||u>1.9)continue;
      r=sat(u);b=1-sat(u-1);e=v?sat(a/.6-.31)*far:0;
      q=e+(far-e)*r;
      for(s=-1;s<=1;s+=2){
        a=s*(v?6:aw?12:5);w=v?5:13;
        sweep(H,b,e,a*(1-r),q*.7+e*.3,a,q,0,s*w);
        sweep(L,b,e,0,q*.7+e*.3,a,q,0,s*3);
        if(aw&&v)cut(L,b,q+4,0,q-14,s*7,q-10,0);
        if(v===2&&aw&&i===2)cut(H,b,q+9,0,q-1,s*4,q-15,s*4,q-22,s*8,q-19,0);
      }
      if(aw&&!v)sweep(L,b,0,0,q*.5,-4*S(t*25),q,0,7);
    }
    g.restore();
  }else if(m==='updraft'){

    q=S(pi*h*.5);b=8*q+14*z;
    for(s=-1;s<=1;s+=2){
      at(0,-3,-pi/2);wing(s,.85-q*1.35+.25*S(t*12),.54+.56*q,0);g.restore();
      for(i=0;i<(aw?3:2);i++){
        u=(p.f+i*.31)%1;x=s*(8+u*18);y=9-(v===0?28:17)*u;
        if(v===1)x*=C(t*9+i);
        sweep(H,S(pi*u),s*4,6,s*(v===1?36:10),y+7,x,y,s*(v===2?16:8));
        sweep(L,S(pi*u),s*3,4,s*12,y+6,x,y,s*5);
        if(v===2)cut(L,S(pi*u),x-4,y,x,y-12,x+3,y-3,x,y+4);
      }
      if(aw&&v)cut(L,1-z,s*3,-6-b,s*25,-18-b,s*15,-5-b);
    }
    if(!v)for(i=aw?-1:0;i<=(aw?1:0);i++){
      y=-11-b+6*i;cut(L,1,-8,y+4,0,y-3,8,y+4,0,y+1);
    }
  }else if(m==='grapnel'){

    for(i=0;i<n;i++){
      x=list[i].x-p.x;y=list[i].y-p.y;s=i%2?-1:1;
      a=v===2?pi/2:v===1?t*(aw?24:17)+i:aim+s*(p.beat%2?.84:-.84);
      u=sat(t/(v===0?.22:.28));r=15*(1-k)+z*17;
      q=x*u-r*C(a);b=y*u-r*S(a);
      if(v)D.line(g,q,b,v===3?x:s*9,v===3?y:-12,1,L,.68*(1-z));
      at(q,b,a);g.globalAlpha*=1-z;
      if(v===3){
        cut(B,1,-12,-3,8,-3,14,0,5,3,-12,3);
        if(h>.68)D.spark(g,8,0,4+9*k,L,1-z);
      }
      for(j=-1;j<=1;j+=2){
        if(j===1&&!aw&&v!==2&&v!==1)continue;
        d=j*(v===2?3:9);sweep(H,1,-17,d,-2,-d,16,0,j*9);
        cut(L,1,-9,d*.4,11,-j,17,0,2,2*j);
      }
      if(aw&&h>.73)cut(L,1,-4,-16,0,3,-1,14,4,-3);
      g.restore();
    }
  }else if(m==='lens'){

    u=v===5?sat(h/.3):v===2?sat(t/.32):sat(h*2.5);q=v===5||v===2?k:1-z;
    b=v===5?-12*(1-u):-12*u*(1-z);
    if(v===4){
      for(j=0;j<5;j++){
        at(0,b,t*6+tau*j/5);cut(H,.62,4,-4,15+8*S(t*11),0,5,3);g.restore();
      }
    }
    if(v===2&&aw&&h>.49){
      r=sat((h-.55)/.45);D.glow(g,dx,dy-30+30*r*r,17,H,1);
      D.spark(g,dx,dy-30+30*r*r,10+5*z,L,1);
    }
    for(i=0;i<(v===2?n:1);i++){
      x=v===2?list[i].x-p.x:dx;y=v===2?list[i].y-p.y:dy;
      at(0,b,Math.atan2(y-b,x));d=Math.sqrt(x*x+(y-b)*(y-b));
      w=v===3?2:v===2?1.3:v===1?9:6;
      for(s=-1;s<=1;s+=2){
        l=s*(v===3?2:v===2?0:4+(1-u)*9);e=aw?l*C(t*22):l*.7;
        if(s===1&&v===2)break;
        if(i===0){
          cut(H,1,-8,l,4,l-5,10,l,4,l+5);D.spark(g,4,l,w+3*q,L,1);
          if(v===4||v===0)cut(L,1,-10+s*4,l-6,-1,l,-8+s*4,l+7,-4,l);
        }
        r=d*u;f=q+(1-u)*.4;
        sweep(H,f,4,l,r*.6,e*(aw?2:1),r,v===3?l:0,s*w*(aw?3:1.8));
        D.line(g,4,l,r,v===3?l:0,w*.54,L,f);
        if(aw&&v!==2)cut(L,.83*f,r-21,e*2,r,0,r-18,e);
      }
      g.restore();
    }
  }else if(m==='flare'){

    u=sat((h-.62)/.38);r=(8+20*sat(h*4))*(1-u*u)+36*S(z*pi*.5);
    for(i=0;i<(aw?4:3);i++){
      a=i*tau/(aw?4:3)+(v?.25:14*t);
      q=v?sat((t-.25-i*(aw?.14:.18))/.17):1;
      at(r*q*C(a),r*q*S(a)*.66,a+(v?0:pi/2-u*pi));
      w=11+k*7;cut(H,q,w,0,2,6,-12,3,-8,0,-24,-5,-6,-4,0,-7);
      sweep(L,q,-16,-5,0,4,w,0,9);g.restore();
    }
    if(aw&&u){D.glow(g,0,0,23*u,H,1-z);D.spark(g,0,0,(5+u*10)*(1-z),L,u);}
  }else if(m==='flock'){

    if(v===1||(v===7&&aw)){
      y=-12-10*sat(t*3);r=9+3*k;
      g.beginPath();g.arc(0,y,r,0,tau);end(L,aw?.94:.8);
      if(!aw){g.beginPath();g.arc(4,y-3,r*.86,0,tau);end(B,.98);}
    }
    if(v===4)for(i=0;i<4;i++)D.line(g,-11,5-2*i,14,-3-2*i,1,L,.8);
    if(aw&&(v===6||v===3)){
      at(0,-5,-pi/2);for(s=-1;s<=1;s+=2)wing(s,-.5+.44*S(t*17),.88,0);g.restore();
    }
    for(i=0;i<n;i++){
      s=i%2?-1:1;x=list[i].x-p.x;y=list[i].y-p.y;
      u=sat(t/(v===7?.36:v===1?.32:v===3?.34:v===6?.35:aw?.29:.2));
      a=aim+i*2.4+t*(v===3?13:8);r=(1-k)*u*(h<1?10:10-8*sat(z*3));
      q=x*u+r*C(a);b=y*u-22*S(pi*u)+r*S(a)-(aw?26*z:-9*z);
      if(u<1||(v===3&&!z)||v===4)sweep(H,.86-z,0,0,q*.54+s*8,b*.5-21,q,b,s*(v===3?11:5));
      at(q,b,(v===7||v===1?16*t:Math.atan2(y,x)+s*1.3*z));
      if(v===0){
        cut(H,1,-14,4,-4,-4,9,0,-4,5,-1,2);cut(L,1,-10,3,9,0,-3,2);
      }else if(v===1){
        sweep(H,1,-9,-6,16,0,-9,6,10);sweep(L,1,-9,-6,18,0,-9,6,3);
      }else if(v===2){
        cut(B,1,10,0,-5,-9,-2,0,-5,9);cut(H,1,8,0,-4,-7,1,0,-4,7);
        D.spark(g,4,0,4,L,1);
      }else if(v===3){
        for(j=0;j<(aw&&h>.8?5:2);j++){
          g.rotate(tau/5);cut(L,1,-4,0,5,-3,10+3*k,0,4,2);
        }
      }else if(v===4||v===6){
        D.spark(g,0,0,8,L,1);
        for(j=0;j<3;j++)D.line(g,-9,j*3-3,-16-4*S(t*31+j),j*3-3,1,H,1);
      }else if(v===5){
        for(j=0;j<3;j++)sweep(j===1?L:H,1,j*5-9,-10,j*5+3,0,j*5-9,10,6);
      }else{
        cut(L,1,-7,-5,7,-5,7,5,-7,5);cut(H,1,-4,0,0,-3,4,0,0,3);
      }
      if(aw&&z){
        w=7+5*S(30*t+i);cut(L,1,-13,-w,0,0,-13,w,-6,0);
      }
      g.restore();
    }
  }else if(m==='thunder'){

    u=sat(h*1.55);q=v?1:u*(1-sat(z*1.55));x=dx*q;y=dy*q-(v?0:17*S(q*pi));
    if(!v){
      at(x,y,t*(aw?26:18));cut(L,1,-2,-5,2,-5,1,14,-2,14);
      cut(B,1,-10,-10,9,-10,10,0,-9,1);cut(H,1,-9,-9,8,-9,7,-2,-7,0);
      cut(L,1,-9,-10,-5,-10,-6,0,-9,0);g.restore();
    }
    for(i=0;i<(aw?3:1);i++){
      a=v?x+(i-1)*10+13*C(t*12+i):0;b=v?y-43:0;
      if(v)sweep(H,1-z,x-15,b+i*5,x-2,b-14,x+15,b+4,12);
      for(j=1;j<=5;j++){
        q=j/5;r=(v?x:x*q)+S(pi*q)*10*S(31*t+4*j+i*2);e=v?y-43+43*q:y*q;
        D.line(g,a,b,r,e,3,H,1-z);D.line(g,a,b,r,e,1,L,1-z);a=r;b=e;
      }
    }
  }else if(m==='crags'){

    q=v?sat((h-.69)/.31):sat((h-.34)/.66);
    for(i=0;i<(aw?6:5);i++){
      s=i%2?-1:1;a=t*9+tau*i/6;r=21*(1-q*q)+z*24;
      x=dx+(v?(aw?s*r:r*C(a)):7*(i-(aw?2.5:2)));
      u=v||aw?q:sat(q*1.6-i*.15);y=dy-((v&&aw?10:26)+8*S(a))*sat(t*12)*(1-u*u);
      if(v&&aw)y=dy+7-(2-(i>>1))*10*sat(t*3);
      sweep(H,.8-z,x,y,x-s*7,y-11,x,y-21,s*7);
      rock(x,y,v&&aw?s*.36:a,(v&&aw?1.56:1.05)*(1-z*.5));
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

var rhythm={
  guanyu:[[.4,.78],[.38,.6,.98]], zhaoyun:[[.3,.55],[.28,.48,.85]],
  spartacus:[[.56,.8,1.24],[.56,.78,1,1.5]], baram:[[.38,.58,.98],[.4,.56,.72,1.35]],
  shuri:[[.3,.6],[.3,.5,.86]], gambit:[[.14,.34],[.14,.3,.52]],
  kaido:[[.42,.82],[.4,.62,1]], sabo:[[.34,.47,.6,1],[.34,.47,.6,1.16]],
  stark:[[.36,.64],[.34,.56,.92]], edward:[[.44,.64,1.14],[.44,.6,.76,1.4]],
  erwin:[[.4,.58,1.02],[.42,.58,.74,1.24]], renji:[[.3,.62],[.32,.58,.95]]
};
A.register('pike',{
  guanyu:    ['wyrm',0,'flight'],
  zhaoyun:   ['vanguard',0,'rush'],
  leonidas:  ['phalanx',0,'buff'],
  zhangfei:  ['rupture',0,'field'],
  xiangyu:   ['rupture',1,'strike'],
  achilles:  ['riposte',0,'rush'],
  gwonyul:   ['hammer',0,'field'],
  hector:    ['phalanx',1,'counter'],
  lancelot:  ['auger',0,'rush'],
  spartacus: ['hammer',1,'avatar'],
  baram:     ['pierce',0,'strike'],
  tanjiru:   ['auger',1,'rush'],
  rokki:     ['retinue',0,'summon'],
  akua:      ['shoal',0,'flight'],
  mbaku:     ['rupture',2,'strike'],
  shuri:     ['pierce',1,'channel'],
  gambit:    ['riposte',2,'flight'],
  kaido:     ['rupture',3,'strike'],
  sabo:      ['riposte',3,'strike'],
  stark:     ['pierce',2,'strike'],
  byakuya:   ['retinue',1,'summon'],
  edward:    ['hammer',2,'avatar'],
  erwin:     ['vanguard',1,'rush'],
  jinwoo:    ['retinue',2,'summon'],
  bam:       ['pierce',3,'channel'],
  hyunsu:    ['rupture',4,'field'],
  robin:     ['pierce',4,'strike'],
  mando:     ['rupture',5,'strike'],
  frodo:     ['retinue',3,'summon','#268fed','#c8fcff'],
  okoye:     ['vanguard',2,'rush'],
  oberyn:    ['wyrm',2,'rush'],
  katakuri:  ['hammer',3,'trap'],
  maul:      ['auger',2,'rush'],
  renji:     ['wyrm',1,'channel'],
  orm:       ['shoal',1,'field'],
  endorsi:   ['vanguard',3,'rush'],
  saturn:    ['phalanx',2,'counter'],
  polnareff: ['riposte',1,'strike'],
  nightking: ['retinue',4,'summon']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,C=Math.cos,S=Math.sin,abs=Math.abs,sat=D.sat;
  var v=p.v,m=p.aw,H=p.hue,L=p.light,B='#151732',W='#fffcf1';
  var t=p.t,u=p.h,z=p.tail,k=p.pulse,d=p.len,dx=p.tx-p.x,dy=p.ty-p.y;
  var i,b,n,a,h,w,r,x,y,f,o,l,e,c,j=0,q=u,s=1,last=true,R=rhythm[p.id];
  if(R){
    R=R[m?1:0];
    while(j<R.length-1&&t>R[j]+.034)j++;
    b=j?R[j-1]+.034:0;q=sat((t-b)/(R[j]-b));last=j===R.length-1;s=j%2?-1:1;
  }
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function cut(c,o){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fill();g.globalAlpha=alpha;
  }
  function bow(c,x,y,a,b,r,h,f,l){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,r,h);g.quadraticCurveTo(f,l,x,y);g.fillStyle=c;g.fill();
  }
  function point(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-16,-1.6,-9,-2,-11,-5,2,0,-11,5,-9,2,-16,1.6);
    cut(H,1,-16,-.8,-8,-1,-9,-4,1,0,-9,3,-8,1,-16,.8);
    cut(L,1,1,0,-9,-4,-6,-1,-12,0);g.restore();
  }
  function guard(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-9,-7,0,-11,9,-7,8,4,0,12,-8,4);
    cut(L,1,-8,-6,0,-10,8,-6,7,3,0,10,-7,3);
    cut(H,1,-6,-5,0,-8,6,-5,5,2,0,8,-5,2);
    cut(W,.96,-5,-2,0,-6,5,-2,1,-3,0,5,-1,-3);g.restore();
  }
  at(p.x,p.y,0);
  if(p.mode==='phalanx'){

    f=v?u*u:sat(u*1.4);h=v?sat(5*(u-.8)+z):sat((u-.48)*2);
    if(v===2){
      at(9,9-20*(1-f),-.85*(1-f));D.line(g,0,0,0,-38,2,L,1);
      bow(H,-3,-31,-5,-50,20,-26,7,-36);bow(L,0,-37,10,-40,20,-26,10,-36);g.restore();
    }
    for(i=-1;i<=1;i++){
      x=i*(24-10*f+7*z);y=(i?4:9)+14*(1-f)-6*z;
      if(v===1){
        bow(H,x+8,7,x-16,-12*f,x+4,-23*f,x-6,-10*f);
        bow(L,x-3,-9*f,x-4,-25*f,x+8,-15*f,x,-20*f);
      }
      at(x,y,i*.4*(1-f));a=-pi*.5+i*(m?1:.65);
      r=6+(m?15:10)*S(pi*sat(.82*h+.55*z));
      if(m){b=a+(i?i:-1)*(.64-.36*h);point((r+2)*C(b),(r+2)*S(b),b,.85);}
      point(r*C(a),r*S(a),a,.95);guard(0,0,0,.65+.2*f-.12*abs(i));g.restore();
    }
  }else if(p.mode==='vanguard'){

    if(v===1&&!j){y=-30*S(pi*q*.72);D.line(g,0,0,6,y,2,H,1-q);D.spark(g,6,y,7,L,1-q);}
    g.rotate(p.a);f=q*q*(2-q);x=d*f+10*z;n=v===1||v===2&&m?1:0;
    for(i=-n;i<=n;i++){
      y=i*(15-8*f)+s*5*S(pi*q);r=x-abs(i)*10;
      bow(H,r-35,y+4,r-20,y-6,r,y,r-22,y+1);
      point(r+7,y,0,i?.8:1.15);
      if(v===1){
        D.line(g,r-9,y-13,r-9,y+6,1.2,L,1);
        cut(H,1,r-9,y-13,r-23,y-14+4*S(t*24),r-18,y-9,r-24,y-6,r-9,y-5);
        if(m)cut(B,.85,d-r,10*i-6,d-r-5,10*i-10,d-r+1,10*i-14,d-r+5,10*i-9);
      }
      if(v===1||v===2)guard(r-9,y,.32,i?.46:.68);
    }
    if(!v||v===3){
      at(x-10,y,0);
      for(i=-1;i<=1;i+=2){
        h=i*(9+7*S(pi*q)+8*z);
        bow(v?H:W,4,0,-11,h*1.7,-23,h,-13,h*.55);
        if(m)bow(L,4,1,-8,h*1.25,-25,h*.45,-15,h*.77);
      }
      if(!v)cut(W,1,-9,5,-6,-6,-9,-13,-2,-9,6,-5,8,0,5,2,-1,-1,-3,6);
      else guard(-2,0,pi*.5,.83);g.restore();
    }
  }else if(p.mode==='auger'){

    g.rotate(p.a);x=d*u*(2-u)+z*12;
    for(i=-1;i<=1;i+=2){
      y=i*(m?11:8);a=v===2?(u*(m?3:2)+z)*pi+i*pi/2:i*(.45-u);
      bow(H,x,0,x-12,y*2,x-37,y*.7,x-15,y*.8);
      at(x,0,a);
      if(v===2){
        bow(H,19,0,15,-19,-3,-21,19,-18);
        cut(H,1,0,-3,16,-3,22,0,16,3,0,3);cut(W,1,4,-1,20,0,4,1);
      }else if(v){
        bow(L,-15,y,5,2*y,9,-y,-1,y);cut(H,1,-13,y,-3,0,-6,y,-2,y*1.7);
      }else point(6,y*(1-u),0,1.4);
      g.restore();
      if(m||!v)for(b=1;b<=4;b++){
        f=sat((u+z-.14*b)*4);r=d*b/5;h=y*f;
        if(f)cut(L,1-f*.64,r-6,h,r,0,r+7,-h,r+1,-h*.25);
      }
    }
  }else if(p.mode==='wyrm'){

    g.rotate(p.a);f=sat(q*1.18-.18);x=d*f*f+9*z;
    if(!v&&!last){
      at(0,0,s*(q*4-3));D.line(g,-7,0,16,0,2,L,1);
      bow(H,10,0,38,2,23,-27,22,-3);bow(L,17,-3,34,-6,23,-27,36,-4);
      g.restore();cut(L,q*q,12,-3,x,0,7,4);
    }else{
      e=v===1&&last&&m;if(e)x*=.33;
      if(v===2){at(0,0,u*tau*(m?2:1));point(12,0,0,1.35);g.restore();}
      for(i=0;i<7;i++){
        r=i/7;y=S(10*r-t*18)*S(pi*r)*(v===2?13:8)*(1-.65*f);
        at(x*r,y,.45*C(10*r-t*18));w=4+x/8;
        cut(v===1?L:H,.92,-3,0,w*.3,-4,w,-2,w+3,1,w*.5,4);
        cut(v===1?B:L,.94,-1,-8,1,-1,w,-2,w*.4,-4);g.restore();
      }
      at(x,0,0);h=e?7:2+4*S(q*pi);
      for(i=-1;i<=1;i+=2){
        g.save();g.scale(1,i);cut(H,1,-13,-13,-3,-8,9,-h-3,13,-h,-1,-h,-7,1);
        cut(L,1,-13,-13,2,-h-3,11,-h,7,-h,5,2-h,-2,-h);g.restore();
      }
      cut(B,1,-6,-7,2,-5,-1,-3);D.spark(g,-2,-5,2,W,1);
      if(e){r=d*f+8*z-x;cut(H,1,0,-4,r,-6,r,6,0,4);cut(W,1,0,-1,r,-3,r,3,0,1);}
      if(m&&v!==1)for(i=-1;i<=1;i+=2)bow(L,5,0,-18,i*20,-34,i*7,-24,i*9);
      g.restore();
    }
  }else if(p.mode==='pierce'){

    g.rotate(p.a);e=m&&last;f=q*q;x=d*f+8*z;
    if(v===1||v===2){
      n=e?2:1;
      for(i=0;i<n;i++){
        h=(i?-s:s)*(1-f);at(-4*k,8*h,(v===2?1.8:.6)*h);
        if(v===1){
          cut(B,1,-6,-6,10,-4,12,0,10,4,-6,6,-10,0);
          cut(H,1,-6,-4,9,-3,5,0,10,3,-6,4,-8,0);cut(L,1,-1,0,14,-2,11,2);
        }else{
          D.line(g,-6,0,18,0,2,L,1);bow(H,10,-3,25,0,21,13,16,10);
          bow(L,11,6,19,15,25,11,19,19);
        }
        g.restore();
      }
      if(v===1){cut(H,.88,8,-2,x,-5,x+7,0,x,5,8,2);cut(W,1,9,0,x,-2,x+4,0,x,2);}
      else for(i=0;i<6;i++){
        b=x*i/6;h=(i%2?-1:1)*(3+10*z);
        cut(B,.9,b,0,b+3,h,b+x/6,0,b+3,h*.4);cut(L,.97,b,0,b+2,h,b+x/6,0,b+4,h);
      }
    }else{
      w=v===4?5:v===3?1.5:3;D.line(g,-4,0,x,0,w+1.5,B,1);D.line(g,-4,0,x,0,w,H,1);
      if(v===4)for(i=0;i<6;i++)D.line(g,i*x/5,-3,i*x/5,3,2,L,1);
      else point(x+5,0,0,v===3?.9:1.35);
      if(!v||m)for(i=1;i<8;i++){
        b=d*i/8;h=(i%2?1:-1)*(5+(e?7:2)*S(pi*f));r=sat((f+z-i/8)*6);
        bow(i%2?L:H,b,1,b+7,h,b+16*r,h*(1-r*.8),b+3,h*.35);
      }
      if(!v&&e)for(i=-1;i<=1;i+=2)bow(L,d,i*(1+14*z),d-15,i*11,d+7*z,i*19,d+3,i*10);
    }
  }else if(p.mode==='shoal'){
    g.rotate(p.a);x=d*u*(2-u)+10*z;
    D.line(g,x-30,0,x,0,2,L,1);
    for(i=-1;i<=1;i++){bow(H,x-17,0,x-10,9*i,x,6*i,x-11,3*i);point(x+(i?0:5),i*6,0,.72);}
    for(i=0;i<(m?5:3);i++){
      b=sat(u*1.5-i*.13+z);if(!b)continue;r=x-i*6;h=(i%2?1:-1)*(6+6*S(t*17+i));
      if(!v){
        at(r-11,h,.4*S(t*18+i));cut(H,1,-9,-4,-3,0,0,-4,8,0,1,4,-3,1,-9,4,-7,0);
        cut(L,1,-6,1,8,0,1,3);cut(B,1,3,-2,5,-1,3,0);g.restore();
      }else{
        at(d*(i+1)/(m?5:3),0,-p.a);h=b*(1-.65*z)*(14+(m?14:4)*S(pi*b));
        bow(H,-7,3,5,-h,11,-h,2,-h*.3);bow(L,-5,4,-1,-h-7,10,-h,-2,-h*.65);
        if(m)bow(W,6,-h,16,-h-3,14,4-h,11,-h);g.restore();
      }
    }
  }else if(p.mode==='riposte'){
    if(v>=2)for(l=-1;l<=1;l++)bow(l?H:L,-6,l*3,-13,l*12,9+6*k,l*8,-8,l*4+4);
    if(v<2){

      n=m?6:5;f=u*n;j=Math.min(n-1,Math.floor(f));q=f-j;g.rotate(p.a);
      for(i=Math.max(0,j-2);i<=j;i++){
        h=(i%2?-1:1)*(8+i);b=i===j?sat(q*1.6):1;
        at(d,0,-Math.atan2(h,d+5));g.globalAlpha*=1-.39*(j-i);
        w=Math.sqrt((d+5)*(d+5)+h*h);x=-w*(1-b)+6-12*z;
        cut(H,.8,-w,-3,x,0,-w,3,-w+5,0);D.line(g,-w,0,x,0,v?1:2,L,1);
        if(v)bow(L,x-22,-7,x-10,0,x-22,7,x-17,0);
        else point(x,0,0,.94);
        if(m&&j===n-1)cut(W,1,x,0,x-12,-2,x+11,0,x-14,2);
        g.restore();
      }
    }else for(i=0;i<Math.min(3,p.targets.length);i++){
      c=p.targets[i];r=c.x-p.x;h=c.y-p.y;b=i-1;f=q*q;
      x=r*f+14*b*S(pi*q);y=h*f-(m&&last?32:10)*S(pi*q);
      bow(H,0,0,x*.5+10*b,y*.5-16,x,y,x*.5+10*b,y*.5-9);
      at(x,y,s*(q*3+z)+(v===2?b:pi*.5));
      if(v===2){
        w=(m&&last?1.6:1)*(.4+.6*abs(C(q*6)));g.scale(w,1);
        cut(L,1,-5,-8,5,-8,5,8,-5,8);cut(H,1,-4,-7,4,-7,4,7,-4,7);cut(W,1,0,-5,3,0,0,5,-3,0);
      }else for(l=-1;l<=1;l++){
        b=l*(m&&last?9:5);bow(H,-15,b-9,12,b-3,12,b+8,2,b-2);bow(L,-8,b-6,11,b-4,12,b+8,9,b-2);
      }
      g.restore();
    }
  }else if(p.mode==='hammer'){

    if(!v||v===3){
      for(i=0;i<3;i++){
        var eta=t-p.fall-(p.times&&p.times[i]||0);
        if(eta<-.25){

          x=(i-1)*12;y=-8*sat(t*5)-3*S(t*10+i);
          cut(B,1,x-6,y,x,y-7,x+6,y,x,y+4);
          cut(v?L:H,1,x-5,y,x,y-6,x+4,y,x,y+2);
          continue;
        }
        q=sat(1+eta/.25);f=sat(eta*3);if(!q||f===1)continue;
        x=dx*q+(i-1)*12;y=dy*q-29*S(q*pi)-14*S(f*pi)-(1-q)*(8+3*S(t*10+i));
        at(x,y,v?0:q*4+f*3);g.scale(1+f*(v?1:.2),1-f*(v?.86:.5));
        if(!v){cut(B,1,-8,-4,0,-9,8,-3,6,6,-4,8,-9,1);cut(H,1,-7,-3,0,-8,7,-3,0,3,-6,5);cut(L,1,-7,-3,0,-8,5,-4,-1,-5);}
        else{bow(L,-9,4,-3,-20,9,4,2,12);for(b=-1;b<=1;b++)bow(H,b*5-2,0,b*5,-5,b*5+2,1,b*5,6);}
        g.restore();
        if(m&&f)for(s=-1;s<=1;s+=2)bow(v?L:H,x,dy+6,x+s*16,dy-15*f,x+s*21*f,dy+8,x+s*11,dy);
      }
    }else{
      if(v===2&&!last)for(i=-2;i<=2;i++){
        x=i*10;h=(12+7*j)*q*q;cut(H,1,x-6,6,x+i*3,-h,x+6,6);cut(L,1,x-5,6,x+i*3,-h,x,3);
      }
      for(i=-1;i<=1;i+=2){
        f=last?q*q:sat(q*1.33);x=i*(last?11:18);
        y=last?-34+37*f:!j?14-32*f:-14;
        if(!last)x*=v===2?1-f*.64:i===s?1-1.88*f:1;
        at(x,y,last?i*.27:i*(1-f)*pi*.5);g.scale(m?1.23:1,m?1.23:1);
        cut(B,1,-7,-18,6,-18,10,-3,8,7,-7,8,-10,2);
        cut(H,1,-5,-15,4,-15,8,-2,6,6,-6,6,-9,0);
        for(l=-1;l<=1;l++)cut(L,1,5*l-2,0,5*l+2,-1,5*l+2,5,5*l-1,6);
        cut(W,1,-8,1,-4,-6,3,-4,1,-1,-4,-2);g.restore();
      }
    }
  }else if(p.mode==='rupture'){
    h=q*q;f=sat(1.45*h+z);
    if(v===1||v===2||v===3||v===5){
      at(0,0,v===5||!last?s*tau*h:pi*.5-2*(1-h));D.line(g,-16,0,20,0,3,B,1);D.line(g,-16,0,21,0,1.5,L,1);
      if(v===2||v===3){cut(H,1,3,-4,17,-6,21,0,17,6,3,4);for(i=0;i<3;i++)cut(L,1,4+i*4,-4,8+i*4,-8,8+i*4,4);}
      else point(24,0,0,1);
      g.restore();
    }
    n=v===4?6:m?8:5;
    for(i=0;i<n;i++){
      a=v===4?i*.36+(m?4:2.5)*h-2.4:i*tau/n+(v===5?tau*h*(m?2:1):.35*s);
      at(0,3,a);r=8+17*f+9*z;w=4+(i%2?4:0)+6*k;
      if(m&&i%2)r-=v===2?9*S(pi*q):7*(1-z);
      if(v===4){bow(H,4,0,r,-6,r+7-i*2,10,r-5,1);bow(L,3,0,r+1,-5,r+6-i*2,10,r-1,-2);g.restore();continue;}
      if(!v||v===5){
        bow(H,r-w,-12,r+14,0,r-5,12,r,0);bow(L,r-w,-12,r+10,0,r-2,7,r+5,0);
        if(m)bow(W,r-6,-8,r+2,0,r-9,7,r-3,0);
      }else{
        cut(B,1,4,0,r-8,-w,r+4,0,r-6,w*.6);cut(H,1,5,0,r-8,-w,r+3,0,r-12,1);
        cut(L,1,r-10,-w,r+3,0,r-5,-2);if(m)cut(L,.92,r+3,0,r+7,-5,r+9,2);
      }
      g.restore();
    }
  }else if(p.mode==='retinue'){

    n=m?3:2;f=sat((u-.65)*2.85);h=f*(2-f);
    for(i=0;i<n;i++){
      a=tau*(i/n+u*(m?2:1));r=7+10*u+z*5;
      x=r*C(a);y=r*S(a)*.63+3;
      if(v===2){x=(i%2?1:-1)*(14-30*u)*(1-h)+x*h;y=(18-29*u)*(1-h)+y*h;}
      if(v===3){x*=2-u;y-=S(pi*u)*12;}
      at(x,y,a+pi/2+(pi-tau*i/n)*h);g.scale(.65+.45*f,1);
      bow(H,-13,0,-20,18,-2,22,-15,15);
      if(!v)guard(-3,0,pi*.5,.72);
      if(v===1)for(b=-1;b<=1;b++)bow(b?H:L,-7,0,0,b*14,12,b*8,2,b*3);
      if(v===4)for(b=-1;b<=1;b+=2)cut(L,1,-8,0,-2,8*b,1,3*b,8,0);
      if(v===2)cut(B,1,-14,0,1,-6,13,0,-2,5,-3,2,-6,6);
      point(12+7*z,0,0,1.2);D.line(g,-14,0,1,0,1.4,L,1);g.restore();
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

A.register('cav',{
  gwanggaeto:  ['squadron',0,'field'],
  napoleon:    ['carriage',0,'flight'],
  alexander:   ['breach',0,'strike'],
  gwakjaeu:    ['parry',0,'counter'],
  lubu:        ['breach',1,'rush'],
  hannibal:    ['reversal',0,'rush'],
  gangkamchan: ['breaker',0,'field'],
  ondal:       ['squadron',2,'rush'],
  donquixote:  ['breach',2,'rush'],
  mulan:       ['breaker',1,'field'],
  dalma:       ['breaker',2,'rush'],
  taku:        ['carriage',1,'rush'],
  skat:        ['stride',0,'rush'],
  jjangi:      ['bugle',0,'rush'],
  cassie:      ['stride',1,'strike'],
  dpool:       ['ricochet',0,'rush'],
  walker:      ['bulwark',0,'rush'],
  minato:      ['ricochet',1,'rush'],
  maitogai:    ['stride',2,'strike'],
  buggy:       ['carriage',2,'flight'],
  zenitsu:     ['reversal',2,'rush'],
  yoruichi:    ['ricochet',2,'rush'],
  denji:       ['bulwark',1,'rush'],
  hani:        ['stride',3,'rush'],
  rak:         ['breach',3,'rush'],
  kiyoung:     ['stride',4,'flight'],
  flash:       ['ricochet',3,'rush'],
  woody:       ['squadron',3,'rush'],
  donkey:      ['bugle',1,'rush'],
  eomer:       ['squadron',1,'summon'],
  drogo:       ['breach',4,'strike'],
  valkyrie:    ['squadron',4,'flight'],
  mumen:       ['bulwark',2,'rush'],
  iida:        ['stride',5,'rush'],
  quicksilver: ['ricochet',4,'rush'],
  dash:        ['breaker',3,'rush'],
  jessie:      ['bugle',2,'rush'],
  grievous:    ['parry',1,'counter'],
  kakashi:     ['reversal',1,'rush']
},function(g,p,D){
  var m=p.mode,v=p.v,A=p.aw,H=p.hue,L=p.light,B='#18203d';
  var S=Math.sin,C=Math.cos,P=Math.PI,T=P*2,abs=Math.abs,sat=D.sat;
  var h=p.h,t=p.t,z=p.tail,k=p.pulse,d=p.len,b=p.beat,ls=p.targets,dx=p.tx-p.x,dy=p.ty-p.y;
  var e=z*(2-z),go=h*(1.54-.54*h),x=d*go,y=0,j,i,u,r,w,q,a,s,n;
  function put(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function ink(c,alpha){
    var prev=g.globalAlpha;g.globalAlpha*=sat(alpha);g.fillStyle=c;g.fill();g.globalAlpha=prev;
  }
  function plate(c,alpha){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    ink(c,alpha);
  }
  function bow(c,alpha,x,y,i,j,X,Y,w){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(i,j,X,Y);
    var n=w/(Math.sqrt((X-x)*(X-x)+(Y-y)*(Y-y))||1);
    g.quadraticCurveTo(i+(Y-y)*n,j-(X-x)*n,x,y);ink(c,alpha);
  }
  function wheel(x,y,r,a){
    put(x,y,a);
    D.ring(g,0,0,r,3,B,.92);D.ring(g,0,0,r,1.6,H,1);
    for(var i=0;i<3;i++){
      g.rotate(P/3);plate(L,.94,-r,0,0,-1.5,r,0,0,1.5);
    }
    g.restore();
  }
  function steed(x,y,a,r,step){
    put(x,y,a);g.scale(r,r);
    var f=4*S(step),s=3*C(step);
    bow(H,.85,-5,0,-15,2,-25,4+s,-7);
    plate(B,.9,-10,-2,1,-4,5,-10,12,-11,16,-5,13,-3,9,-5,6,3,-6,4);
    for(var j=-1;j<=1;j+=2){
      plate(j<0?H:L,1,2,1,7,2,10+j*f,5,12+j*f+s,9,8+j*f,7);
      plate(j<0?H:L,1,-4,0,-8,2,-9+j*s,5,-14+j*s-f,8,-9+j*s,8,-3,4);
    }
    plate(H,1,-12,2,-6,-3,2,-3,6,-10,9,-13,10,-10,14,-6,13,-4,8,-7,5,2,-5,3);
    plate(L,1,-11,-6,4,-8,8,-10,4,-5,1,1,-3,-2,-15,-2,0,-5);
    if(v===4)plate(L,.96,3,-3,-13,-17+s,-10,-11,-19,-12+s,-12,-6,-21,-7,-12,-2);
    g.restore();
  }

  put(p.x,p.y,0);
  if(m==='squadron'){
    if(v<2){
      n=v?3:4;
      q=sat((h-.62)/.38);
      if(!q){
        r=8+10*h+5*k;
        for(s=-1;s<=1;s+=2){
          put(s*r,-6-s*2,-s*.26);g.scale(s,1);
          if(v)bow(L,.98,-7,3,12,6,8,-12,13);
          else plate(H,.96,-4,15,-6,-7,-3,-7,-3,-3,1,-3,1,-8,5,-8,3,12);
          g.restore();
        }
      }
      if(v&&C(p.a)<0)g.scale(-1,1);
      for(i=0;i<n;i++){
        a=v?(i-1)*.45*(1-q):i*P/2+(A?P*.25*q:0);
        u=v?(t-(i===0?.38:i===1?(A?.54:.6):.7))/.24:(t-(A?.34+.16*i:.3+.18*i))/.2;
        if(!A&&i>=2)u=2;
        if(!q&&abs(u)>1)continue;
        put(0,v?(i-1)*(9+6*(1-q)):0,a);g.globalAlpha*=q?1:sat(2-2*abs(u));
        x=q?-21+33*q*q+22*e-(A?9*abs(i-1)*S(P*q):0):u*22;
        steed(x,-9*S(P*q),.33*S(T*q),v?.87:.72,t*25+i);
        if(k)plate(L,k,x-12,10,x,6,x+15,11,x,9);
        g.restore();
      }
    }else{
      n=v===4&&A?3:1;
      for(i=0;i<n;i++){
        s=i===0?0:i===1?-1:1;
        u=sat(go-.11*abs(s)*S(P*h));r=S(u*P);
        x=dx*u+12*e*C(p.a)-s*12*S(p.a);
        y=dy*u+12*e*S(p.a)+s*12*C(p.a)-(v===4?24:v===3?8:A?18:12)*r;
        put(x,y,-.28*C(P*u)+(v===3?.25*S(22*t):0));g.scale(C(p.a)<0?-1:1,1);
        steed(0,0,0,s?.72:1.06,31*t);
        if(A&&!s&&v===2)plate(L,.92,-22,-6,-2,-8,17,-6,25,-4,-22,-5);
        if(v===3)bow(L,.93,-9,-5,12,-32,17,A?10*S(t*24):3,6+4*e);
        g.restore();
      }
    }
  }else if(m==='carriage'){

    u=v===1?go:sat(h*2.9);s=C(p.a)<0?-1:1;
    x=v===1?dx*go-13*S(P*h)*S(p.a):s*(5-9*S(P*u));
    y=v===1?dy*go+13*S(P*h)*C(p.a):0;
    if(v!==2){
      put(x,y,v===1?-.55*s*S(T*h):0);g.scale(s,1);
      plate(B,1,-15,-5,13,-6,10,3,-10,4);plate(H,1,-16,-7,11,-6,8,0,-9,1);
      if(!v){
        put(-4,-5,-.64-.24*S(P*u));
        plate(B,1,-5,-4,15,-4,15,-6,19,-6,19,5,-6,4);
        plate(L,.97,-4,-3,18,-4,18,-2,-5,0);g.restore();
      }
      wheel(-8,3,6,t*19);wheel(8,3,5,t*23);g.restore();
      if(v===1){
        plate(L,1,-5+x,y-15,5+x,y-15,x+3,y-6,x-3,y-6);
        plate('#45bff1',1,x-4,y-13,x+4,y-13,x+2,y-8,x-2,y-8);
        for(i=-1;i<=1;i+=2)bow(A?L:H,.9,x,y+i*6,x-dx*.32,y-dy*.32+i*16,x-dx*.45-i*5,y-dy*.45+i*9,A?8:4);
      }
    }
    if(v!==1){
      u=v===0?sat((h-.17)/.83):h;n=A?(v===2?5:3):1;
      for(i=0;i<n;i++){
        s=i-(n-1)/2;r=S(P*u);
        x=dx*u+s*(r*11+e*10);y=dy*u-(v===2?19*abs(S(T*u)):32*r)+abs(s)*5*r;
        put(x,y,u*8+s);g.scale(n===1||!s?1:.65,n===1||!s?1:.65);
        plate(B,.94,-8,0,-5,-7,4,-8,8,-2,7,5,0,8,-6,5);
        plate(H,1,-7,-1,-4,-6,3,-7,6,-3,4,1,0,4,-5,3);
        bow(L,1,-6,-1,-4,-7,4,-6,-5);
        if(v===2)plate(L,1,-2,-6,4,-16,2,-10,7,-10,0,-5);
        g.restore();
      }
      if(z)for(i=-1;i<=1;i+=2)bow(L,1-z,dx,dy,dx+15*i,dy-22*e,dx+28*i*e,dy+2,i*14);
    }
  }else if(m==='ricochet'){

    n=Math.min(4,ls.length)||1;
    var ox=0,oy=0,seq=v===1||v===2;
    for(i=0;i<n;i++){
      var target=ls[i],X=target?target.x-p.x:dx,Y=target?target.y-p.y:dy;
      q=seq?(i===0?h*(v===1?(A?5:3.08):(A?4.36:3.5)):b<i-1?0:b>=i?1:1-k):go*n-i;
      u=sat(q);s=i%2?1:-1;
      if(!u&&i)break;
      x=ox+(X-ox)*u;y=oy+(Y-oy)*u;
      w=(v===4?25:v===1?-13:v===3?6:16)*s;
      bow(H,.74-.35*e,ox,oy,(ox+x)*.5+w*u,(oy+y)*.5-w*u,x,y,9*s);
      bow(L,.94-.35*e,ox,oy,(ox+x)*.5+w*u,(oy+y)*.5-w*u,x,y,3*s);
      a=Math.atan2(Y-oy,X-ox)+s*(.86+v*.3);
      put(x,y,a+(v===4?8*h:0));r=7+6*(u===1?k:1)+4*e;
      if(v===4)wheel(0,0,r*.7,t*5);
      else if(v===3)plate(L,1,-13,-6,4,-3,1,0,14,6,-5,2,-2,-1);
      else for(j=0;j<(v===2?3:v===0?2:1);j++){
        if(v===0)g.rotate(P/2);
        bow(L,1,-r,-4+j*4,r*.2,j*4+6,r,4*j-5,7);
      }
      g.restore();ox=X;oy=Y;
    }
    if(A&&h>.67){
      u=sat((h-.67)*3.03);r=(1-u)*21+6;
      put(x*(1-e),y*(1-e),t*19);
      for(i=0;i<3;i++){g.rotate(T/3);bow(L,.96,-r,0,-r,-r*1.6,r*.75,-r*.7,-9);}
      g.restore();
    }
  }else{
    g.rotate(p.a);
    if(m==='parry'){

      n=v||A?4:3;
      for(i=0;i<n;i++){
        s=A&&i%2?-1:1;
        a=T*i/n+s*((v?8:4)*go-1.2*e);r=11+9*S(P*h)+6*S(P*z);
        put(0,0,a);g.scale(1,s);
        bow(H,.78,-r,-r,1,-1.65*r,r,1,14);
        put(r,0,-.65+1.6*e);
        if(v){
          plate(B,1,-2,9,-2,-14,0,-18,3,-13,2,9);
          plate(L,1,-1,3,-1,-12,0,-18,2,-12,1,3);
          plate(H,1,-5,3,5,2,4,5,-4,5);
        }else{
          plate(H,1,-3,9,-8,-10,-1,-6,4,-14,8,4,3,9);
          bow(L,.97,-7,-10,7,0,3,9,6);
        }
        if(z)D.spark(g,4,1,5*S(P*z),L,1);
        g.restore();g.restore();
      }
    }else if(m==='bulwark'){

      q=sat((h-.72)*3.6+e);x=(x+7)*(1-e)+e*10+(A?6*S(P*q):0);
      if(v===1||v===2){
        put(x,0,A?t*17+e*3:t*17);
        if(v===2){wheel(-7,0,7,t*9);wheel(7,0,7,t*9);D.line(g,-7,0,7,0,2,L,1);}
        else for(i=0;i<9;i++){g.rotate(T/9);plate(H,1,3,-2,14,-8,11,1,4,5);}
        g.restore();
      }
      for(s=-1;s<=1;s+=2){
        put(x-(A?3:0),s*(1-q)*9,s*(1-q)*.74);g.scale(1,s);
        plate(B,.96,-3,0,6,-2,3,12,-7,18,-6,10);
        plate(H,1,-2,1,5,0,2,11,-6,16,0,8);
        plate(L,1,3,0,6,0,2,12,-7,17,1,10);
        if(A)bow(L,.96,3,1,14,13,-14,18,-6);
        g.restore();
      }
    }else if(m==='breach'){
      if(!v&&!A){
        r=19-11*sat(h*1.75);q=sat((h-.76)*4.2+e);
        for(s=-1;s<=1;s+=2){
          put(d+s*q*18,0,s*(.65+q));g.scale(1,s);
          bow(H,1,-r,0,0,-r*2.3,r,0,10);bow(L,.95,r,0,0,r*2.3,-r,0,6);
          g.restore();
        }
      }
      n=!v&&A?3:1;
      for(i=0;i<n;i++){
        u=n===3&&h<.62?sat((t-i*.18)/.36):v?go:sat((h-.6)/.4);
        if(n===3&&h<.62&&i!==Math.min(2,Math.max(0,b+1))&&b!==i)continue;
        a=v===4?P*(1-u)-1.4*e:v===2?1.6-2.8*u:n===3?(i-1)*(.6-.45*u):-.7*(1-u);
        x=d*u+15*e-(1-u)*7+(!v&&A?6*k:0);y=v===4?-18*S(P*u):n===3?(i-1)*16*(1-u):0;
        put(x,y,a+(A?e*1.25:0));
        D.line(g,-26,0,6,0,3,B,1);D.line(g,-26,0,5,0,1.3,L,1);
        if(v===4||v===1){
          bow(H,1,-11,-11,25,-4,6,13,-18);bow(L,1,-11,-11,25,-4,6,13,-6);
        }
        if(v!==4){
          r=v===2?8:v===3?6:4;
          plate(H,1,-12,0,-5,-r,17,v===2?-5:0,-6,r,-5,2);
          plate(L,1,-8,-2,-5,-r,17,v===2?-5:0,-3,0);
        }
        if(A||v===3)plate(L,.84,-9,-3,-31,-9,-23,-3,-35,1,-12,1);
        g.restore();
      }
    }else if(m==='reversal'){

      u=sat(h*1.56);q=sat((h-.64)/.36);s=v===1?-1:1;
      x=v===2?d*go+18*e:(d+21)*u-21*q-10*e;y=v===2?0:21*s*S(P*u);
      n=v===2&&A?6:3;
      for(i=0;i<n;i++){
        r=i%2?1:-1;
        put(x-i*3,y+r*(i*2)*(1-e),v===2?r*(A?.16+u*.53:.27):i*.12+P*q);
        plate(H,.83,-30,r*6,-8,-5,-12,2,10,-1,-19,8,-15,1);
        plate(L,1,-24,r*4,-9,-4,-15,3,9,0,-18,6,-12,-1);
        g.restore();
      }
      if(v!==2&&q)for(i=-1;i<=1;i+=2){
        put(d,0,i*(1-q)*(A?3.1:1.4));g.scale(1,i);
        plate(A?L:H,q,-16,16,-9,6,-2,11,3,v?3:8,12,7,16,15,8,12,0,15);
        g.restore();
      }
    }else if(m==='breaker'){
      n=A?3:2;
      for(i=0;i<n;i++){
        u=v<2?(i===0?sat(t/(v?.15:.2)):sat((h-.21)/.79)):go;
        x=d*u+19*e-i*8;s=i%2?-1:1;
        put(x,0,A&&i===2?-1.4*(1-u):0);g.scale(1,A&&i===2?-1:s);
        if(v===1){
          r=i===0?6:13;
          plate(H,.91,-24,6,-12,-3,-6,-r,7,-7,14,2,5,8);
          plate(i?L:'#ff7b30',1,-23,5,-6,-r,8,-7,14,2,1,-3,-6,3,-9,-2);
        }else if(v===2){
          bow(i?H:L,.94,-9,-16,25,0,-9,16,A?-20:-11);
        }else{
          r=v===3?7:14;
          bow(H,.93,-25,3,12,-r*2,10,4,-20);
          bow(v===3?'#9effff':L,1,-18,-3,9,-r*1.55,13,0,-8);
          bow(L,.97,12,-1,4,10,2,1,-5);
        }
        g.restore();
      }
    }else if(m==='stride'){

      n=v<2?4:v===5?2:3;
      for(i=n-1;i>=0;i--){
        u=sat(h-.105*i);s=i%2?-1:1;
        r=v<2?.26+(v||A?1.48:.43)*sat((u-.67)*4):1-.18*i;
        x=d*u+(v===4?17:8)*e;y=v===5?s*5:v===2?-17*S(P*u):s*6*S(P*u);
        put(x,y,v===4?T*u:v===5?0:s*(1-u)*.86);g.scale(r*(A?1+.53*S(P*u):1),r);
        if(A||v===5)plate(H,.77,-5,-4,-31-i*2,-2,-16,0,-29,4,-6,4);
        plate(B,.94,-11,-4,-4,-4,2,-6,9,-5,13,0,9,6,1,6,-5,3,-11,4);
        plate(H,1,-10,-3,-5,-3,-1,0,1,-5,8,-4,12,0,8,5,3,5,-4,2,-10,3);
        plate(L,1,2,-4,8,-3,11,0,6,-1,2,2);
        g.restore();
      }
    }else if(m==='bugle'){
      y=v===0?8*S(T*h):v===2?-7*S(P*h):0;
      put(x+9*e,y,(v===0?.44:.2)*S(22*t)+(A?.55*S(T*h):0));
      plate(B,1,-15,-2,-4,-4,7,-12,7,12,-5,4,-15,2);
      plate(H,1,-14,-1,-5,-3,6,-10,6,10,-4,3,-14,2);
      plate(L,1,4,-11,8,-13,8,13,4,11);
      for(i=0;i<(A?4:2);i++){
        u=(t*2+i*.28)%1;r=8+u*(v===1?17:12);
        bow(i%2?L:H,1-u,7+u*13,-r,12+u*26,0,7+u*13,r,-9);
      }
      if(A&&v===0)plate(L,1,8,-3,33,0,8,3);
      g.restore();
    }
  }
  g.restore();
});
})(DS.direction);





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = {}, G = {}, M = {}, T = {}, ALIAS = {}, errs = [];
var LIM = { dur: 0.35, d: 0.16, s: 1.5, n: 8, all: 90, busy: 45, few: 10 };      // 조각 하나의 길이 · 늦게 시작 · 크기 · 낱개 수 · 화면의 조각 수 · 이보다 많으면 덧조각을 뺀다 · 이보다 많으면 튀는 것의 수를 줄인다
var HF = DS.HITFX = { K: K, G: G, M: M, T: T, ALIAS: ALIAS, LIM: LIM, errs: errs, off: false, stat: { peak: 0, ms: 0, n: 0 } };
var PI = Math.PI, TAU = PI * 2, RAD = PI / 180, INK = '#1b1626', P2 = typeof Path2D !== 'undefined' ? Path2D : null;
function hs(i, s) { var x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); }
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function eo(f) { f = 1 - f; return 1 - f * f; }      // 빠르게 가다 멎는다
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bad(who, why) { if (errs.length < 60) errs.push((who || '?') + ': ' + why); }
function shade(c, k) { var m = /^#([0-9a-f]{6})$/i.exec(c), n, f; if (!m) return c; n = parseInt(m[1], 16); f = function (v) { return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); }; return '#' + ((1 << 24) + (f(n >> 16 & 255) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }
function pal(c) { if (!c) return null; if (typeof c === 'string') return [c, shade(c, -0.4), '#ffffff']; return [c[0], c[1] || shade(c[0], -0.4), c[2] || '#ffffff']; }



var N = 10, CO = new Float64Array(N + 1), SI = new Float64Array(N + 1), TH = new Float64Array(N + 1), INKA = 0.5;
(function () { for (var j = 0; j <= N; j++) TH[j] = Math.pow(Math.sin(PI * Math.pow(j / N, 1.5)), 0.75) || 0; })();
function band(g, r, w, k0, k1, e, col) {
  var j, q; g.beginPath(); q = r - TH[0] * w * k0 + e; g.moveTo(CO[0] * q, SI[0] * q);
  for (j = 1; j <= N; j++) { q = r - TH[j] * w * k0 + e * (j === N ? 0.5 : 1); g.lineTo(CO[j] * q, SI[j] * q); }
  for (j = N; j >= 0; j--) { q = r - TH[j] * w * k1 - e; g.lineTo(CO[j] * q, SI[j] * q); }
  g.closePath(); g.fillStyle = col; g.fill();
}
function cres(g, r, w, t, h, p, al) {
  if (Math.abs(h - t) < 0.06) return; var j, a;
  for (j = 0; j <= N; j++) { a = t + (h - t) * j / N; CO[j] = Math.cos(a); SI[j] = Math.sin(a); }
  al = al == null ? 1 : al;
  g.globalAlpha = al * INKA; band(g, r, w, 0, 1, 0.6, INK);
  g.globalAlpha = al; band(g, r, w, 0, 1, 0, p.c1); band(g, r, w, 0, 0.66, 0, p.c0); band(g, r, w, 0.04, 0.3, 0, p.c2);
  if (p.e) band(g, r + 0.9, w * 0.3, 0, 1, 0, p.e);
}

function blade(g, x0, x1, w, p, al) {
  var L = x1 - x0, m; if (Math.abs(L) < 0.8) return; m = x0 + L * 0.68; al = al == null ? 1 : al;
  function d(a, b, h, c) { g.beginPath(); g.moveTo(a, 0); g.lineTo(m, -h); g.lineTo(b, 0); g.lineTo(m, h); g.closePath(); g.fillStyle = c; g.fill(); }
  if (!p.few) { g.globalAlpha = al * INKA; d(x0 - 1, x1 + 1, w * 0.5 + 0.75, INK); }
  g.globalAlpha = al; if (p.e) d(x0, x1 + 0.6, w * 0.5 + 0.45, p.e); d(x0, x1, w * 0.5, p.c0); d(x0 + L * 0.3, x1, w * 0.2, p.c2);
}
function dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = c; g.fill(); }
function ell(g, x, y, rx, ry, lw, c) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }

function ink2(g, lw, c, al) { g.lineCap = g.lineJoin = 'round'; g.globalAlpha = al * INKA; g.lineWidth = lw + 1.3; g.strokeStyle = INK; g.stroke(); g.globalAlpha = al; g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }

function pop(g, x, y, r, c, c2, n, rot) {
  n = n || 4; var i, a, q; g.beginPath();
  for (i = 0; i < n * 2; i++) { a = i * PI / n + (rot || 0); q = i % 2 ? r * 0.3 : r * (i % 4 ? 0.72 : 1); if (i) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fillStyle = c; g.fill(); if (r > 2) dot(g, x, y, r * 0.27, c2);
}

function trail(g, x, L, w, c, al) { if (L < 1) return; g.globalAlpha = al; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, -w * 0.5); g.lineTo(x, w * 0.5); g.closePath(); g.fillStyle = c; g.fill(); }

var GL = {}, gln = 0;
function glow(g, x, y, r, c, al) {
  var cv = GL[c], q, m; if (!cv) { if (gln > 60) { GL = {}; gln = 0; } gln++; cv = GL[c] = document.createElement('canvas'); cv.width = cv.height = 96; q = cv.getContext('2d'); m = q.createRadialGradient(48, 48, 2, 48, 48, 47); m.addColorStop(0, c); m.addColorStop(0.35, c + '88'); m.addColorStop(1, c + '00'); q.fillStyle = m; q.fillRect(0, 0, 96, 96); }
  g.globalAlpha = al; g.drawImage(cv, x - r, y - r, r * 2, r * 2);
}



HF.glyph = function (name, L) {
  var out = { f: [], ink: null, src: L }, i, r; G[name] = out; if (!P2) return HF;
  out.ink = new P2();
  for (i = 0; i + 1 < L.length; i += 2) { r = String(L[i]).split(':'); var q = new P2(L[i + 1]); out.f.push([r[0], q, +r[1] || 0]); out.ink.addPath(q); }
  return HF;
};
function roleC(p, r) { return r === 'a' ? p.c0 : r === 'b' ? p.c1 : r === 'c' ? p.c2 : r === 'k' ? INK : r; }

var BK = {}, bkA = 0, FS = 5, SZ = [0.35, 0.5, 0.7, 1, 1.4];
function boxOf(q, p) {      // 그림이 실제로 차지하는 자리 (한 번만 잰다)
  var c = document.createElement('canvas'), g, d, x, y, a = 32, b = 32, m = 32, n = 32; c.width = c.height = 64; g = c.getContext('2d', { willReadFrequently: true }); g.translate(32, 32); g.scale(1.6, 1.6); vec(g, q, p); d = g.getImageData(0, 0, 64, 64).data;
  for (y = 0; y < 64; y++) for (x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 8) { if (x < a) a = x; if (x > m) m = x; if (y < b) b = y; if (y > n) n = y; }
  return [(a - 33) / 1.6, (b - 33) / 1.6, (m - a + 3) / 1.6, (n - b + 3) / 1.6];
}
function vec(g, q, p) {
  var i, L; g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 0.62; g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke(q.ink); g.globalAlpha = 1; if (p.e) { g.lineWidth = 0.9; g.strokeStyle = p.e; g.stroke(q.ink); }
  for (i = 0; i < q.f.length; i++) { L = q.f[i]; if (L[2]) { g.lineWidth = L[2]; g.strokeStyle = roleC(p, L[0]); g.stroke(L[1]); } else { g.fillStyle = roleC(p, L[0]); g.fill(L[1]); } }
}
function gly(g, name, x, y, rot, s, p, al) {
  var q = G[name], i = 0, k, c, h, b, z; if (!q || !q.ink || s <= 0.05) return; b = q.box || (q.box = boxOf(q, p)); while (i < 4 && SZ[i] < s * 0.9) i++;
  k = name + i + p.c0 + p.c1 + p.c2 + (p.e || '') + FS; c = BK[k];
  if (!c) { z = SZ[i] * FS; if (bkA > 3e6) { BK = {}; bkA = 0; } c = BK[k] = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(b[2] * z)); c.height = Math.max(1, Math.ceil(b[3] * z)); bkA += c.width * c.height; h = c.getContext('2d'); h.scale(z, z); h.translate(-b[0], -b[1]); vec(h, q, p); HF.stat.bake = (HF.stat.bake || 0) + 1; }
  g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); g.globalAlpha = al == null ? 1 : al; g.imageSmoothingEnabled = s > 0.6; g.drawImage(c, b[0], b[1], b[2], b[3]); g.restore();
}
function circ(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + r * 2 + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -r * 2 + ' 0Z'; }
function starP(n, R, r, rot) { var s = '', i, a, q; for (i = 0; i < n * 2; i++) { a = i * PI / n - PI / 2 + (rot || 0); q = i % 2 ? r : R; s += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(2) + ' ' + (Math.sin(a) * q).toFixed(2); } return s + 'Z'; }
var GL0 = {

  fist: ['b', 'M-7.4-1.8L-3.6-2.4L-3.6 2.4L-7.4 1.9Z', 'a', 'M-4-1.6Q-3.8-3.6-1.4-3.7L1.6-3.9Q3.2-4 3.4-2.8Q4.8-2.5 4.6-1.2Q5.5-.4 4.7 .6Q5.1 1.9 3.9 2.4Q3.7 3.6 2 3.5L-2 3.3Q-4 3-4 1.4Z', 'b:0.6', 'M3.4-2.7L1-2.4M4.6-1L1.2-.8M4.6 .8L1.2 .8M-2.8-.6Q-.6-1.8 .6 .2Q.4 2-1.6 1.6'],
  foot: ['a', 'M-7-2.4L-1.6-3.2L-.6-.4L4-.6Q5.8 0 5.6 2.4L-2.6 2.6Q-4.4 1.6-7 1.4Z', 'b', 'M-2.8 2.2L5.6 2L5.4 3.6L-2.6 3.7Z'],
  palm: ['a', 'M-2.6 4.6L-3.2-.6L-3.6-3.4Q-2.6-4.6-1.8-3.2L-1.5-1.6L-1.5-5.4Q-.5-6.5.3-5.4L.4-1.8L1-5Q2.1-5.8 2.5-4.6L2-1.2L3.2-3Q4.3-3.3 4.3-2L2.9 1.6L1.9 4.6Z', 'b:0.6', 'M-1.6 1.2Q.4 2.4 2 .8'],
  paw: ['a', 'M-3.4 1.4Q-3-2 0-2Q3-2 3.4 1.4Q3 4 0 3.6Q-3 4-3.4 1.4Z' + circ(-3.4, -2.8, 1.3) + circ(-1.1, -4.4, 1.3) + circ(1.5, -4.3, 1.3) + circ(3.7, -2.6, 1.3), 'c', circ(0, 1.2, 1.6)],
  hand: ['a', 'M-7-1.6Q-3-2.4-1-1.8L2.8-4.6Q4.4-5 4-3.6L1.8-1.4L5.8-2.2Q7.2-1.8 6-.8L2.4 .1L6 1.2Q6.8 2.2 5.2 2.2L1.8 1.6L3.4 3.8Q3.2 5 2 4.2L-1 2.2Q-4 2.6-7 1.6Z'],
  eye: ['c', 'M-5.6 0Q0-5 5.6 0Q0 5-5.6 0Z', 'a', circ(0, 0, 2.3), 'b', circ(0, 0, 1)],
  fang: ['a', 'M-1.6-3.6L1.6-3.6Q1.4 1 0 4.4Q-1.4 1-1.6-3.6Z'],

  sword: ['b', 'M-9-.9L-4-.9L-4 .9L-9 .9Z', 'b', 'M-4.6-2.6L-3.2-2.6L-3.2 2.6L-4.6 2.6Z', 'a', 'M-3.4-1.4L5.4-1.2L8 0L5.4 1.2L-3.4 1.4Z', 'c:0.6', 'M-3 0L6 0'],
  katana: ['b', 'M-9.4-.7L-4-.8L-4 .8L-9.4 .9Z', 'a', 'M-4-1Q2-1.7 8-3.4Q6.4-.2-4 .9Z', 'c:0.5', 'M-3.4 .1Q3-.4 7-2.6'],
  bigsword: ['b', 'M-10-.9L-5-.9L-5 .9L-10 .9Z', 'a', 'M-5-3L6-3L9 .6L6.4 3L-5 3Z', 'c:0.7', 'M-4 2.1L6 2.1'],
  knife: ['b', 'M-5.4-1L-1-1L-1 1L-5.4 1Z', 'a', 'M-1-1.4L3.6-1.2Q5.8-.6 6.8 .9L-1 1.2Z', 'c:0.5', 'M-.4 .5L5 .4'],
  kunai: ['b:1', circ(-5.4, 0, 1.2), 'b', 'M-4.2-.6L-.8-.6L-.8 .6L-4.2 .6Z', 'a', 'M-.8 0L1.2-2L6.6 0L1.2 2Z', 'c:0.5', 'M.4 0L5.4 0'],
  spear: ['b', 'M-13-.7L2-.7L2 .7L-13 .7Z', 'a', 'M1.6-2.1L8 0L1.6 2.1L2.8 0Z'],
  halberd: ['b', 'M-12-.7L3-.7L3 .7L-12 .7Z', 'a', 'M2-1L8 0L2 1ZM-2.4 .6L2 .6Q3.4 3 2.4 6Q-2 6-3.6 3.4Z', 'c:0.6', 'M2 5.4Q-1.6 5.2-3 3.4'],
  trident: ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a:1.2', 'M1 0L8 0M6-3.6Q0-3.4 .6 0Q0 3.4 6 3.6'],
  axe: ['b', 'M-11-.8L3-.8L3 .8L-11 .8Z', 'a', 'M-2.4 .4L2.6 .4Q5.4 3.6 4.6 6.6Q0 8-3.8 5.6Q-1.8 3-2.4 .4Z', 'c:0.7', 'M4.2 6Q0 7.2-3 5.2'],
  hammer: ['b', 'M-11-.8L0-.8L0 .8L-11 .8Z', 'a', 'M-1.6-4.6L4.4-4.6L4.4 4.6L-1.6 4.6Z', 'c', 'M-1.6-4.6L4.4-4.6L4.4-3.2L-1.6-3.2Z', 'b:0.7', 'M-1.6-2.6L4.4-2.6M-1.6 2.8L4.4 2.8'],
  club: ['a', 'M-10-.7Q-4-1 2-2.8Q7-3.4 7 0Q7 3.4 2 2.8Q-4 1-10 .7Z', 'b', circ(3, -1.1, 0.7) + circ(5, 0.7, 0.7) + circ(1.6, 1, 0.7)],
  mace: ['b', 'M-10-.7L0-.7L0 .7L-10 .7Z', 'a', circ(2.4, 0, 3) + 'M2.4-5L3.4-2.6L1.4-2.6ZM2.4 5L3.4 2.6L1.4 2.6ZM7.4 0L5 1L5-1Z', 'c', circ(1.6, -1, 0.9)],
  staff: ['a', 'M-13-.8L9-.8L9 .8L-13 .8Z', 'b', 'M6-1.2L9.4-1.2L9.4 1.2L6 1.2ZM-13-1.2L-10-1.2L-10 1.2L-13 1.2Z'],
  scythe: ['b', 'M-12-.6L3-.6L3 .6L-12 .6Z', 'a', 'M2-1Q6 1 5.4 8Q3.6 3.4-1 1.4Z', 'c:0.5', 'M4.8 6.6Q4.6 2.6 2-.2'],
  hook: ['a:1.4', 'M-5 0L-.4 0Q4.4 0 4.4-2.8Q4-5.4 1.4-4.6', 'c', 'M.2-5.2L2.8-5.6L2-3.4Z'],
  ball: ['a', circ(0, 0, 3.4) + starP(8, 5.6, 3), 'c', circ(-1, -1.2, 1)],
  wrench: ['a', 'M-9-1L2-1Q3-3.6 6-3.2L4.2-.9L4.2 .9L6 3.2Q3 3.6 2 1L-9 1Z'],
  broom: ['b', 'M-13-.6L-1-.6L-1 .6L-13 .6Z', 'a', 'M-1-1.4L6-3.8L6.6 3.8L-1 1.4Z', 'b:0.5', 'M1-1L6-2M1 0L6.4 0M1 1L6.4 2'],
  pan: ['b', 'M-9-.7L-2-.7L-2 .7L-9 .7Z', 'a', circ(2, 0, 4), 'b:0.7', circ(2, 0, 2.8)],
  umbrella: ['b:0.9', 'M-11 0L7 0', 'a', 'M7 0Q1-6-3-5.4Q-1.6-2.8-3 0Q-1.6 2.8-3 5.4Q1 6 7 0Z', 'c:0.5', 'M7 0L-3 0M6-.6Q1-3-2.4-3'],
  shield: ['a', 'M0-6.6A3.4 6.6 0 1 1-.01-6.6Z', 'b:0.9', 'M0-4.6A2.2 4.6 0 1 1-.01-4.6Z', 'c', 'M.4-1.7A1 1.7 0 1 1 .39-1.7Z'],
  saw: ['a', starP(12, 5.8, 4.4), 'b', circ(0, 0, 2.2), 'c', circ(0, 0, 0.9)],
  gear: ['a', starP(8, 5, 3.7, 0.2), 'b', circ(0, 0, 1.6)],

  shuri: ['a', starP(4, 5.8, 1.8), 'b', circ(0, 0, 1)],
  star: ['a', starP(5, 5.2, 2.2), 'c:0.5', 'M-1.6-.8L0-3.6L1.4-1'],
  disc: ['a', circ(0, 0, 5), 'b:1.2', circ(0, 0, 3.2), 'c', circ(0, 0, 1.3)],
  hoop: ['a:1.8', circ(0, 0, 4.4), 'c:0.6', circ(0, 0, 4.4)],
  card: ['a', 'M-2.6-3.8L2.6-3.8L2.6 3.8L-2.6 3.8Z', 'b', 'M0-2L1.5 0L0 2L-1.5 0Z'],
  page: ['a', 'M-3.4-4.2L3-4.5L3.5 4L-3 4.4Z', 'b:0.5', 'M-2-2.4L2-2.6M-1.9-.6L2.1-.8M-1.8 1.2L1.2 1'],
  charm: ['a', 'M-1.9-5L1.9-5L1.9 5L-1.9 5Z', 'b:0.7', 'M0-3.8L0-2.4M-1-1.8L1-1.2L-1 0L1 1L0 3.4'],
  book: ['b', 'M-5-3.6L5-3.6L5 4L-5 4Z', 'a', 'M-4.4-4L0-3L0 3.2L-4.4 2.6ZM4.4-4L0-3L0 3.2L4.4 2.6Z', 'b:0.4', 'M-3.4-2L-1-1.6M-3.4-.4L-1 0M3.4-2L1-1.6M3.4-.4L1 0'],
  coin: ['a', circ(0, 0, 3.6), 'b:0.7', circ(0, 0, 2.3), 'c:0.6', 'M-2.4-1.6Q-1.6-2.8-.4-3'],
  rock: ['a', 'M-4.4-1L-2-4.2L2.4-3.8L4.8-.4L3 3.6L-1.6 4.2L-4.6 2Z', 'b', 'M-4.6 2L-1 1L3 3.6L-1.6 4.2Z', 'c:0.6', 'M-3.4-1.2L-1.6-3.2L1-3'],
  bomb: ['a', circ(-0.4, 0.6, 4), 'b:0.8', 'M1.8-2.8Q3.4-5 5-4', 'c', starP(4, 1.8, 0.6).replace(/^M/, 'M') , 'c', circ(-2, -1, 0.9)],
  potion: ['a', 'M-1.2-1.6L1.2-1.6L3.4 2.4Q3 4.4 0 4.4Q-3 4.4-3.4 2.4Z', 'c', 'M-1.2-4L1.2-4L1.2-1.4L-1.2-1.4Z', 'b', 'M-1.6-4.8L1.6-4.8L1.6-3.8L-1.6-3.8Z'],
  bone: ['a', 'M-3.6-1Q-4.4-2.8-5.6-1.8Q-6.4-.8-5.2 0Q-6.4 .8-5.6 1.8Q-4.4 2.8-3.6 1L3.6 1Q4.4 2.8 5.6 1.8Q6.4 .8 5.2 0Q6.4-.8 5.6-1.8Q4.4-2.8 3.6-1Z'],
  skull: ['a', 'M-4-1Q-4-5 0-5Q4-5 4-1Q4 1.4 2.4 2L2.4 4.4L-2.4 4.4L-2.4 2Q-4 1.4-4-1Z', 'k', circ(-1.6, -0.8, 1.1) + circ(1.6, -0.8, 1.1)],
  tile: ['a', 'M-3-2.2L3-2.2L3 2.2L-3 2.2Z', 'b', 'M-3 2.2L3 2.2L3 3.4L-3 3.4Z'],
  cube: ['a', 'M0-4.4L4-2.2L0 0L-4-2.2Z', 'b', 'M-4-2.2L0 0L0 4.6L-4 2.4Z', 'c', 'M4-2.2L0 0L0 4.6L4 2.4Z'],
  carrot: ['a', 'M-3-1.8Q2-2 6.4 0Q2 2-3 1.8Z', '#6ab04a:0.9', 'M-3 0L-6-2M-3 0L-6.4 0M-3 0L-6 2'],
  candy: ['a', circ(0, 0, 2.8), 'b', 'M-2.6 0L-5.4-2.2L-5.4 2.2ZM2.6 0L5.4-2.2L5.4 2.2Z', 'c:0.7', 'M-1.6-1.4Q0-.2 1.4 1.6'],
  rocket: ['a', 'M-3.6-1.7L3-1.7L6 0L3 1.7L-3.6 1.7Z', 'b', 'M-3.6-1.7L-5.6-3.2L-2-1.7ZM-3.6 1.7L-5.6 3.2L-2 1.7Z', 'c', circ(1.6, 0, 0.8)],

  flame: ['a', 'M0 5Q-4.6 4-3.8 0Q-3.4-1.6-1.6-2.6Q-1.6-5 .6-7Q.6-4.4 2.4-2.6Q4.8 0 3.8 2.6Q3 5 0 5Z', 'c', 'M0 4Q-2 3.4-1.7 1.2Q-1-.2 .2-1.8Q1.8 .6 1.8 2Q1.6 3.8 0 4Z'],
  shard: ['a', 'M-4.6 0L-1.4-1.9L6-.2L-1.2 1.9Z', 'c', 'M-3 0L-1-1L4.6-.2Z'],
  snow: ['c:0.9', 'M0-4.6L0 4.6M-4-2.3L4 2.3M-4 2.3L4-2.3', 'a:0.7', 'M-1.4-4L0-2.6L1.4-4M-1.4 4L0 2.6L1.4 4M-4-.4L-2.4-1.4M4 .4L2.4 1.4'],
  drop: ['a', 'M0-4.6Q3.4 0 3 1.6Q2.4 4 0 4Q-2.4 4-3 1.6Q-3.4 0 0-4.6Z', 'c', circ(-1, 1.2, 0.8)],
  petal: ['a', 'M-3.6 0Q-1-3.2 3-2.2L2.4-.2L3.6 1.2Q0 3.2-3.6 0Z', 'b:0.4', 'M-2.6 0L1.4-.4'],
  leaf: ['a', 'M-4.6 0Q-1-3.6 4.6 0Q-1 3.6-4.6 0Z', 'b:0.6', 'M-5.6 0L3 0'],
  feather: ['a', 'M-5 .6Q-2-3 5.4-1.6Q3 2.4-3 1.8Z', 'b:0.6', 'M-6.4 1.4L4.4-1.2', 'c:0.5', 'M-2-.8L0-1.8'],
  bat: ['a', 'M0 1.6Q-1.4-.6-2.8 .8Q-4-.8-6.6 .2Q-4.8-3.4-1.4-1.6L-1-3L0-2L1-3L1.4-1.6Q4.8-3.4 6.6 .2Q4-.8 2.8 .8Q1.4-.6 0 1.6Z', 'c', circ(-0.6, -1.1, 0.35) + circ(0.6, -1.1, 0.35)],
  bird: ['a', 'M-5.4-3Q-1.6-2.6 0 0Q1.6-2.6 5.4-3Q3 1.2 .6 2L0 3.4L-.6 2Q-3 1.2-5.4-3Z'],
  bug: ['a', 'M-2.6 0Q-2-2 .6-1.8Q3.2-1.4 3.2 0Q3.2 1.4 .6 1.8Q-2 2-2.6 0Z', 'c', 'M-.4-1.4Q-4-5-4.6-2.4Q-3.6-.8-.4-1.4ZM1-1.4Q2-5.4 3.8-4Q4-2 1-1.4Z'],
  butterfly: ['a', 'M0-.6Q-3.6-5.4-5.4-3Q-5.6 0-1 .6Q-4 1.4-3 3.6Q-1 4.4 0 1.4Q1 4.4 3 3.6Q4 1.4 1 .6Q5.6 0 5.4-3Q3.6-5.4 0-.6Z', 'k:0.8', 'M0-1.6L0 2.4', 'c', circ(-3.2, -2.2, 0.8) + circ(3.2, -2.2, 0.8)],
  fish: ['a', 'M-2.4 0Q1-3.6 5.4 0Q1 3.6-2.4 0L-5.6-2.4L-5.6 2.4Z', 'k', circ(3.2, -0.5, 0.5), 'c:0.5', 'M-.6 1.2Q1.4 2 3 1'],
  heart: ['a', 'M0 4.4Q-5.6 .6-4.4-2.6Q-2.4-5 0-2Q2.4-5 4.4-2.6Q5.6 .6 0 4.4Z', 'c', circ(-2.2, -1.8, 0.8)],
  moon: ['a', 'M1.6-5.4A5.4 5.4 0 1 0 1.6 5.4A4.4 4.4 0 0 1 1.6-5.4Z'],
  note: ['a', circ(-1.6, 3, 1.9) + 'M-.6 3L-.6-5L3.6-3.4L3.6-.8L.7-2L.7 3Z'],
  bubble: ['c:0.8', circ(0, 0, 3.2), 'a:0.8', 'M-1.8-1Q-1.2-2.2 0-2.2'],
  cloud: ['a', 'M-5 2.4Q-6.4-.4-3.6-1Q-3-4 .2-3.2Q3-4.4 4 -1.2Q6.6-.6 5.2 2.4Z'],
  thorn: ['a', 'M-2.4 3.4Q-1-.6 .4-7Q1.6-.6 2.6 3.4Z', 'c', 'M.4-5.4Q.2-.6 0 3.2L-1.4 3.2Q-.4-.6 .4-5.4Z'],
  flash: ['a', 'M1.6-6.4L-3 .8L-.4 .8L-1.8 6.4L3.2-1.2L.6-1.2Z'],
  bell: ['a', 'M-4 2.6Q-2.6 1-2.6-1.4Q-2.4-4.6 0-4.6Q2.4-4.6 2.6-1.4Q2.6 1 4 2.6Z', 'b', circ(0, 3.6, 1.1), 'c:0.6', 'M-1.4-1Q-1.3-3 0-3.4'],
  web: ['a:0.6', 'M-7 0L7 0M-3.6-6L3.6 6M-3.6 6L3.6-6M-4.6 0L-2.4-4L2.4-4L4.6 0L2.4 4L-2.4 4ZM-2.3 0L-1.2-2L1.2-2L2.3 0L1.2 2L-1.2 2Z']
};
Object.keys(GL0).forEach(function (k) { HF.glyph(k, GL0[k]); });




HF.kind = function (name, d) { d.o = d.o || {}; d.fr = d.fr || 'dir'; d.at = d.fly ? 'u' : d.at || 't'; d.dur = d.dur || 0.2; d.hit = d.hit == null ? (d.fly ? 0.95 : 0.3) : d.hit; d.L = d.L == null ? 1 : d.L; K[name] = d; return HF; };
HF.alias = function (name, of, o, why) { ALIAS[name] = [of, o || {}, why || '']; return HF; };
var kd = HF.kind, al = HF.alias;
function sweep(f) { var h = eo(Math.min(1, f * 2.3)), t = f > 0.34 ? (f - 0.34) / 0.66 : 0; return [t * t * (3 - 2 * t), h]; }
kd('slash', { dur: 0.19, o: { r: 10, w: 3.6, arc: 150, a: 0 }, why: '초승달 베기', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h; g.translate(-o.r * 0.55, 0); g.rotate(o.a * RAD);
  if (o.glow) glow(g, o.r * 0.7, 0, o.r, p.c0, 0.4 * (1 - f)); cres(g, o.r, o.w * (1 - q[0] * 0.35), -A / 2 + A * q[0], h = -A / 2 + A * q[1], p);
  if (o.g && f < 0.6) gly(g, o.g, Math.cos(h) * (o.r - 3), Math.sin(h) * (o.r - 3), h, 0.75 * o.gs || 0.75, p, 1); } });
kd('cut', { dur: 0.17, hit: 0.25, o: { len: 26, w: 2.6, a: -38 }, why: '곧게 한 줄 긋기', draw: function (g, p, f, o) {
  var q = sweep(f); g.rotate(o.a * RAD); if (o.glow) glow(g, 0, 0, o.len * 0.42, p.c0, 0.42 * (1 - f)); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); } });
kd('cross', { dur: 0.24, hit: 0.25, o: { len: 24, w: 2.4, a: 40 }, why: '엇갈려 두 번 긋기', draw: function (g, p, f, o) {
  for (var i = 0; i < 2; i++) { var q = f * 1.5 - i * 0.42; if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.rotate((i ? -o.a : o.a) * RAD); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); g.restore(); } } });
kd('stab', { dur: 0.17, hit: 0.3, o: { len: 20, w: 3, a: 0 }, why: '곧은 찌르기 (먼 칸도 닿는다)', draw: function (g, p, f, o) {
  var L = Math.max(o.len, p.L + 1), h = eo(Math.min(1, f * 3)), t = f > 0.35 ? (f - 0.35) / 0.65 : 0; g.rotate(o.a * RAD);
  blade(g, -L + 5 + L * t * 0.95, -L + 5 + L * h, o.w * (1 - t * 0.5), p); if (o.g && f < 0.55) gly(g, o.g, -4 + 5 * h, 0, 0, o.gs || 0.8, p, 1);
  if (f > 0.22) { var q = (f - 0.22) / 0.78; g.globalAlpha = 1 - q; g.beginPath(); g.moveTo(1 - q * 2, -2 - q * 5); g.lineTo(5 + q * 2, 0); g.lineTo(1 - q * 2, 2 + q * 5); g.lineWidth = 1; g.strokeStyle = p.c2; g.stroke(); } } });
kd('flurry', { dur: 0.3, hit: 0.18, o: { n: 4, len: 17, w: 2.2, gap: 3.4 }, why: '잇달아 찌르기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.42) - i * 0.42, y = (i % 2 ? 1 : -1) * (Math.floor((i + 1) / 2)) * o.gap, L; if (q <= 0 || q >= 1) continue; L = Math.max(o.len, p.L); g.save(); g.translate(0, y); g.rotate(-y * 0.03); blade(g, -L + 5 + L * (q > 0.4 ? (q - 0.4) / 0.6 : 0), -L + 6 + L * eo(Math.min(1, q * 2.6)), o.w, p); g.restore(); } } });
kd('fist', { dur: 0.18, hit: 0.35, o: { g: 'fist', gs: 0.85, rch: 11 }, why: '주먹 하나 (g 로 다른 것도)', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.42)), b = f > 0.5 ? (f - 0.5) / 0.5 : 0, x = -o.rch * (1 - q) - b * 4, i;
  for (i = -1; i < 2; i++) { g.save(); g.translate(0, i * 2.8); trail(g, x - 4, (9 - Math.abs(i) * 3) * (1 - b), 1.7, i ? p.c1 : p.c0, 0.8 * (1 - b)); g.restore(); }
  if (f > 0.3 && f < 0.85) { g.globalAlpha = 1; pop(g, x + 5, 0, 3 + (f - 0.3) * 13, p.c2, p.c0, 4, 0.4); } gly(g, o.g, x, 0, 0, o.gs * (0.85 + 0.25 * q), p, 1 - b * b); } });
kd('rush', { dur: 0.32, hit: 0.15, o: { n: 5, g: 'fist', gs: 0.62, sp: 6 }, why: '연타 (주먹 · 발 · 무엇이든)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.3) - i * 0.3, y, x; if (q <= 0 || q >= 1) continue; y = (hs(i, p.sd) - 0.5) * 2 * o.sp; if (i % 2 === (y > 0 ? 1 : 0)) y = -y; x = -11 + 12 * eo(Math.min(1, q * 2)); g.save(); g.translate(0, y); trail(g, x - 3, 8 * (1 - q), 2.4, p.c1, 0.75); if (q > 0.4) { g.globalAlpha = 1; pop(g, x + 4, 0, 2 + q * 3, p.c2, p.c0, 4, i); } gly(g, o.g, x, 0, y * -0.04, o.gs, p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });
kd('palm', { dur: 0.22, hit: 0.35, o: { g: 'palm', gs: 1, n: 3, r: 9 }, why: '손바닥과 밀려가는 기운', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), i, u, r; for (i = 0; i < o.n; i++) { u = (f - 0.2 - i * 0.13) / 0.55; if (u <= 0 || u >= 1) continue; r = 3 + o.r * u; g.beginPath(); g.ellipse(-2 + u * 7, 0, r * 0.42, r, 0, -PI * 0.42, PI * 0.42); ink2(g, 1.8 * (1 - u) + 0.4, i % 2 ? p.c2 : p.c0, 1 - u * 0.6); }
  gly(g, o.g, -9 + 8 * q, 0, 0, o.gs * (0.7 + 0.3 * q), p, f > 0.55 ? (1 - f) / 0.45 : 1); } });
kd('claw', { dur: 0.2, hit: 0.25, o: { n: 3, r: 15, w: 2.4, gap: 4, a: -20 }, why: '할퀴기 (줄 셋)', draw: function (g, p, f, o) {
  var i, q; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { q = cl(f * 1.25 - i * 0.07, 0, 1); if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.translate(-o.r + 1 + (i - (o.n - 1) / 2) * o.gap, (i - (o.n - 1) / 2) * 1.2); cres(g, o.r, o.w, -0.62 + 1.24 * q[0], -0.62 + 1.24 * q[1], p); g.restore(); } } });
kd('swing', { dur: 0.22, hit: 0.32, o: { g: 'club', gs: 1, r: 11, w: 4, arc: 165, a: 0 }, why: '무엇이든 크게 휘두르기 (g)', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h = -A / 2 + A * q[1]; g.translate(-o.r * 0.7, 0); g.rotate(o.a * RAD);
  cres(g, o.r + 2, o.w * (1 - q[0] * 0.4), -A / 2 + A * q[0], h - 0.1, p, 0.85); gly(g, o.g, Math.cos(h) * (o.r - 2), Math.sin(h) * (o.r - 2), h, o.gs, p, f > 0.45 ? cl((0.78 - f) / 0.33, 0, 1) : 1); } });
kd('smash', { fr: 'up', dur: 0.25, hit: 0.36, o: { g: 'hammer', gs: 1, h: 13 }, why: '위에서 내려찍기 (g)', draw: function (g, p, f, o) {
  var q = Math.min(1, f / 0.38), e = q * q, x = -9 + 8 * e, y = -o.h + (o.h + 1) * e, r = -1.9 + 2.3 * e, u;
  if (q > 0.25 && f < 0.7) { g.save(); g.translate(-9, 2); cres(g, o.h + 1, 4 * (1 - f), -1.7 + (f > 0.4 ? (f - 0.4) * 3 : 0), -1.75 + 1.7 * e, p, 0.8); g.restore(); }
  if (f > 0.36) { u = (f - 0.36) / 0.64; g.beginPath(); g.ellipse(1, 7, 3 + 9 * eo(u), 1.2 + 3 * eo(u), 0, 0, TAU); ink2(g, 1.6 * (1 - u) + 0.3, p.c0, 1 - u); }
  gly(g, o.g, x, y, r, o.gs, p, f > 0.7 ? (1 - f) / 0.3 : 1); } });
kd('rise', { fr: 'up', dur: 0.2, hit: 0.35, o: { r: 11, w: 4 }, why: '아래에서 올려베기', draw: function (g, p, f, o) {
  var q = sweep(f), h = 1.5 - 2.7 * q[1]; g.translate(-o.r * 0.5, 0); if (o.glow) glow(g, o.r * 0.6, 0, o.r, p.c0, 0.4 * (1 - f)); g.scale(1, -1); cres(g, o.r, o.w * (1 - q[0] * 0.4), -1.5 + 2.7 * q[0], -h, p); if (o.g && f < 0.65) gly(g, o.g, Math.cos(-h) * o.r, Math.sin(-h) * o.r, -h + 1.2, o.gs || 0.9, p, 1); } });
kd('whip', { dur: 0.25, hit: 0.42, o: { amp: 8, w: 1.7, g: '' }, why: '채찍 (g: 끝에 다는 것)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? eo(f / 0.42) : 1 - Math.pow((f - 0.42) / 0.58, 1.6), L = (p.L + 1) * q, A = o.amp * (f < 0.42 ? 1 - f / 0.42 : (f - 0.42) * 1.2), x0 = -p.L + 3; if (L < 3) return;
  g.beginPath(); g.moveTo(x0, 1); g.bezierCurveTo(x0 + L * 0.35, -A * 1.6, x0 + L * 0.65, A * 1.7, x0 + L - 3, 0); ink2(g, o.w, p.c0, 1); g.lineWidth = o.w * 0.35; g.strokeStyle = p.c2; g.stroke();
  if (o.g) gly(g, o.g, x0 + L - 1, 0, 0, o.gs || 0.8, p, 1); if (f > 0.34 && f < 0.72) { g.globalAlpha = 1; pop(g, 1, 0, 2.5 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('chain', { dur: 0.28, hit: 0.4, o: { g: 'ball', gs: 0.9, w: 1.5 }, why: '사슬 끝에 단 것 (g)', draw: function (g, p, f, o) {
  var q = f < 0.4 ? eo(f / 0.4) : 1 - Math.pow((f - 0.4) / 0.6, 1.5), L = (p.L - 3) * q, x0 = -p.L + 3, y = Math.sin(f * 14) * (1 - q) * 6;
  g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + L / 2, y, x0 + L, 0); g.globalAlpha = 1; g.lineCap = 'butt'; g.lineWidth = o.w + 1.6; g.strokeStyle = INK; g.stroke(); g.lineWidth = o.w + 0.5; g.strokeStyle = p.c1; g.stroke(); g.setLineDash([2.2, 1.5]); g.strokeStyle = p.c0; g.stroke(); g.setLineDash([]);
  gly(g, o.g, x0 + L, 0, f * (o.spin || 0), o.gs, p, 1); if (f > 0.34 && f < 0.7) { g.globalAlpha = 1; pop(g, x0 + L + 4, 0, 2 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('saw', { dur: 0.28, hit: 0.15, o: { g: 'saw', gs: 1.1, n: 6, spin: 30 }, why: '도는 톱과 튀는 불똥', draw: function (g, p, f, o) {
  var x = -6 + 6 * eo(Math.min(1, f * 2)), i, u, a; for (i = 0; i < o.n; i++) { u = (f * 2.2 + i / o.n) % 1; a = 2.2 + hs(i, p.sd) * 1.1; g.save(); g.translate(x + 2, 2); g.rotate(a); blade(g, 3 + u * 11, 6 + u * 13, 1.2 * (1 - u), p, 1 - u * 0.5); g.restore(); }
  gly(g, o.g, x, 0, p.t * o.spin, o.gs, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('bash', { dur: 0.2, hit: 0.35, o: { g: 'shield', gs: 1.05, rch: 9 }, why: '방패 밀치기', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), x = -o.rch * (1 - q) - 2, u = (f - 0.3) / 0.7; if (u > 0) { g.beginPath(); g.ellipse(x + 2 + u * 7, 0, 3 + u * 3, 6 + u * 7, 0, -1.2, 1.2); ink2(g, 2.4 * (1 - u) + 0.3, p.c2, 1 - u); }
  gly(g, o.g, x, 0, 0, o.gs, p, f > 0.65 ? (1 - f) / 0.35 : 1); } });
kd('bite', { fr: 'up', dur: 0.22, hit: 0.42, o: { r: 9, n: 4 }, why: '위아래 이빨로 물기', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1, op = (1 - q * q) * 9 + (f > 0.6 ? (f - 0.6) * 8 : 0), i, k, x, w = o.r * 2 / o.n, a = f > 0.7 ? (1 - f) / 0.3 : 1;
  for (k = -1; k < 2; k += 2) { g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); for (i = o.n; i > 0; i--) { x = -o.r + i * w; g.lineTo(x, k * (op + 2.4 + (1 - Math.pow(x / o.r, 2)))); g.lineTo(x - w / 2, k * (op - 1.8)); } g.lineTo(-o.r, k * (op + 2.4)); g.closePath(); g.lineJoin = 'miter'; g.globalAlpha = a; g.lineWidth = 1.7; g.strokeStyle = p.c1; g.stroke(); g.fillStyle = p.c2; g.fill(); g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); g.lineWidth = 1.7; g.strokeStyle = p.c0; g.stroke(); } } });
kd('spin', { fr: 'up', at: 'u', dur: 0.26, hit: 0.3, o: { r: 15, w: 4, n: 2 }, why: '제자리에서 한 바퀴 돌며 베기', draw: function (g, p, f, o) {
  var i, h = f * 7.4, L = 2.1 * Math.sin(Math.min(1, f * 1.15) * PI); g.translate(0, 3); g.scale(1, 0.62); for (i = 0; i < o.n; i++) cres(g, o.r, o.w, h + i * TAU / o.n - L, h + i * TAU / o.n, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('dash', { dur: 0.2, hit: 0.25, o: { n: 3, gap: 4, over: 12, w: 2.4 }, why: '꿰뚫고 지나가는 줄기 (빠른 이)', draw: function (g, p, f, o) {
  var i, y, L = p.L + o.over, q; for (i = 0; i < o.n; i++) { q = cl(f * 1.2 - (i ? 0.1 : 0), 0, 1); if (q <= 0 || q >= 1) continue; y = i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) * o.gap : 0; g.save(); g.translate(-p.L + 4, y); blade(g, L * (q > 0.3 ? (q - 0.3) / 0.7 : 0), L * eo(Math.min(1, q * 2.4)) - (i ? 5 : 0), i ? o.w * 0.5 : o.w, p); g.restore(); } } });
kd('grip', { fr: 'up', dur: 0.28, hit: 0.5, o: { r: 9, n: 3 }, why: '보이지 않는 힘으로 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.18, 0, 1), r; if (q <= 0 || q >= 1) continue; r = 2.5 + o.r * (1 - q * q); g.beginPath(); g.ellipse(0, 1, r, r * 0.72, i * 0.5 - 0.4, q * 2 + i * 2.1, q * 2 + i * 2.1 + 3.4); g.lineCap = 'round'; g.globalAlpha = 0.45 + q * 0.55; g.lineWidth = 1.7; g.strokeStyle = i % 2 ? p.c2 : i ? p.c1 : p.c0; g.stroke(); } glow(g, 0, 0, 9, p.c0, 0.5 * Math.sin(f * PI)); } });
kd('blast', { fr: 'up', dur: 0.26, hit: 0.1, o: { r: 11, n: 7 }, why: '그 자리에서 터지기', draw: function (g, p, f, o) {
  var r = o.r * eo(Math.min(1, f * 1.3)), i, a, q = 1 - f * f; g.globalAlpha = 0.8 * q; g.beginPath(); for (i = 0; i < o.n; i++) { a = i / o.n * TAU + p.sd; g.moveTo(Math.cos(a) * r * 0.75 + 4.6 * (1 - f * 0.7), Math.sin(a) * r * 0.62); g.arc(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.62, 4.6 * (1 - f * 0.7), 0, TAU); } g.fillStyle = p.c1; g.fill(); g.globalAlpha = q * INKA; pop(g, 0, 0, r + 1.6, INK, INK, 6, p.sd); g.globalAlpha = q; pop(g, 0, 0, r, p.c0, p.c2, 6, p.sd); if (f < 0.45) pop(g, 0, 0, r * 0.62, p.c2, p.c2, 5, p.sd + 1); } });
kd('pillar', { fr: 'up', dur: 0.26, hit: 0.25, o: { h: 26, w: 7 }, why: '빛 · 물 · 불 기둥', draw: function (g, p, f, o) {
  var h = o.h * eo(Math.min(1, f * 2.6)), w = o.w * (1 - f * f) * 0.5, b = 8, i, k; for (i = 0; i < 3; i++) { k = [1, 0.66, 0.3][i]; g.globalAlpha = [0.55, 0.85, 1][i] * (1 - f * 0.5); g.beginPath(); g.moveTo(-w * k, b); g.quadraticCurveTo(-w * k * 1.2, b - h * 0.6, 0, b - h * (i ? 0.95 : 1)); g.quadraticCurveTo(w * k * 1.2, b - h * 0.6, w * k, b); g.closePath(); g.fillStyle = [p.c1, p.c0, p.c2][i]; g.fill(); }
  g.globalAlpha = 1 - f; ell(g, 0, b, 3 + o.w * f, 1.2 + 2.4 * f, 1.2, p.c0); } });
kd('spike', { fr: 'up', dur: 0.28, hit: 0.3, o: { n: 3, g: 'thorn', gs: 1.05, gap: 5 }, why: '땅에서 솟는 가시 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.25 - i * 0.09, 0, 1), k = q < 0.35 ? eo(q / 0.35) : 1, a = q > 0.7 ? (1 - q) / 0.3 : 1, x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap; if (q <= 0) continue; g.save(); g.translate(x, 8); g.rotate(x * 0.045); g.scale(1, k); gly(g, o.g, 0, -3.4, 0, o.gs * (i ? 0.8 : 1), p, a); g.restore(); } } });
kd('bind', { fr: 'up', dur: 0.3, hit: 0.35, o: { n: 3, r: 7.5, w: 1.2 }, why: '줄이 몸을 감아 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.4 - i * 0.12, 0, 1), r; if (q <= 0 || q >= 1) continue; r = o.r * (1.6 - 0.7 * eo(Math.min(1, q * 1.8))); g.beginPath(); g.ellipse(0, -3 + i * 4, r, r * 0.34, (i - 1) * 0.16, -1 + q * 3, -1 + q * 3 + 5); ink2(g, o.w, i % 2 ? p.c2 : p.c0, q > 0.7 ? (1 - q) / 0.3 : 1); } } });
kd('glitch', { dur: 0.2, hit: 0.25, o: { n: 5, len: 22, a: -30 }, why: '끊긴 듯 어긋난 조각 베기', draw: function (g, p, f, o) {
  var i, st = Math.floor(f * 5), h; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { h = hs(i, p.sd + st); if (h < f * 0.55) continue; g.globalAlpha = INKA; g.fillStyle = INK; var x = -o.len / 2 + o.len * i / o.n, y = (hs(i + 9, p.sd + st) - 0.5) * 6, w = o.len / o.n + 1; g.fillRect(x - 0.5, y - 1.7, w + 1, 3.4); g.globalAlpha = 1; g.fillStyle = i % 3 ? p.c0 : p.c2; g.fillRect(x, y - 1.1, w, 2.2); g.fillStyle = p.c1; g.fillRect(x + 1.2, y + 1.6, w * 0.6, 0.8); } } });

kd('arrow', { fly: 1, dur: 0.11, o: { len: 10, n: 1, gap: 4, w: 2.4, g: '', wood: '#a8754a' }, why: '화살', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.6), L = o.len; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y);
    trail(g, x - 2, Math.min(x - 4, 17), o.w, p.c0, 0.6); g.globalAlpha = 1; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, 0); ink2(g, 0.9, o.wood, 1); if (o.g) gly(g, o.g, x, 0, 0, o.gs || 0.8, p, 1); else { g.beginPath(); g.moveTo(x + 3, 0); g.lineTo(x - 1.6, -1.8); g.lineTo(x - 0.4, 0); g.lineTo(x - 1.6, 1.8); g.closePath(); ink2(g, 0.4, p.c1, 1); g.fillStyle = p.c2; g.fill(); }
    if (p.e) dot(g, x, 0, 1.6, p.e); g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x - L - 2.4, -1.9); g.lineTo(x - L + 1.6, -1.1); g.lineTo(x - L + 2.4, 0); g.lineTo(x - L + 1.6, 1.1); g.lineTo(x - L - 2.4, 1.9); g.closePath(); g.fillStyle = p.c0; g.fill(); g.restore(); } } });
kd('bullet', { fly: 1, dur: 0.13, hit: 0.5, o: { n: 1, w: 1.5, len: 13, gap: 1.6, muz: 5.5 }, why: '총알과 총구의 불', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.5) - i * 0.5, x, y; if (q <= 0 || q >= 1) continue; y = (i ? (i % 2 ? 1 : -1) : 0) * o.gap; g.save(); g.translate(0, y); if (q < 0.55) { g.globalAlpha = 1; g.save(); g.translate(8, 0); g.scale(1.3, 0.8); pop(g, 1, 0, o.muz * (1 - q), p.c0, p.c2, 5, i); g.restore(); } x = 9 + (p.L - 7) * Math.min(1, q * 2); if (q < 0.6) blade(g, Math.max(8, x - o.len), x, o.w, p); g.restore(); } } });
kd('throw', { fly: 1, dur: 0.12, o: { g: 'rock', gs: 0.9, h: 0, spin: 0, tr: 12, w: 3, n: 1, gap: 4 }, why: '무엇이든 던지기 (g · h 포물선 · spin 돌기)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.18) - i * 0.18, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.5) - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); if (o.h) g.rotate(-Math.cos(q * PI) * o.h * 0.03 * p.uy); trail(g, x, Math.min(x - 4, o.tr), o.w, p.c0, 0.5); g.restore(); gly(g, o.g, x, y, o.spin * f + (o.rot || 0) * RAD, o.gs, p, 1); } } });
kd('disc', { fly: 1, dur: 0.3, hit: 0.42, o: { g: 'disc', gs: 0.9, h: 6, spin: 22 }, why: '갔다가 돌아오는 원반 (g)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1 - (f - 0.42) / 0.58, b = f < 0.42 ? -1 : 1, i, L = Math.max(p.L, 24); for (i = 2; i >= 0; i--) { var u = cl(f - i * 0.05, 0, 1), v = u < 0.42 ? u / 0.42 : 1 - (u - 0.42) / 0.58, x = 5 + (L - 5) * v, y = b * Math.sin(v * PI) * o.h; if (i) { g.globalAlpha = 0.4 / i; dot(g, x, y, 3 * o.gs, p.c0); } else gly(g, o.g, x, y, f * o.spin, o.gs, p, 1); } } });
kd('beam', { fly: 1, dur: 0.2, hit: 0.3, o: { w: 4, n: 1, gap: 2.6, y: 0 }, why: '곧은 빛줄기 (n:2 면 두 눈에서)', draw: function (g, p, f, o) {
  var x1 = 6 + (p.L - 5) * eo(Math.min(1, f * 3.4)), w = o.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7), i, k, y; if (w <= 0.1) return; for (k = 0; k < o.n; k++) { y = o.n > 1 ? (k - (o.n - 1) / 2) * o.gap : 0; for (i = 0; i < 3; i++) { g.globalAlpha = [0.5, 0.95, 1][i]; g.beginPath(); g.moveTo(6, y * 0.6); g.lineTo(x1, y); g.lineCap = 'round'; g.lineWidth = w * [1.5, 1, 0.42][i]; g.strokeStyle = [p.c1, p.c0, p.c2][i]; g.stroke(); } } glow(g, 6, 0, o.w * 1.5, p.c0, 0.6 * (1 - f)); if (x1 > p.L - 2) { g.globalAlpha = 1; pop(g, p.L, 0, 3 + w * 1.3, p.c2, p.c0, 5, f * 4); } } });
kd('orb', { fly: 1, dur: 0.14, o: { r: 3.2, h: 0, n: 1, gap: 5, tr: 15 }, why: '마법알 (빛 꼬리)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.2) - i * 0.2, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * Math.sin(q * PI) * o.gap - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); trail(g, x, Math.min(x - 3, o.tr), o.r * 1.9, p.c1, 0.55); trail(g, x, Math.min(x - 3, o.tr * 0.6), o.r * 1.1, p.c0, 0.8); glow(g, x, 0, o.r * 2.3, p.c0, 0.55); g.globalAlpha = 1; dot(g, x, 0, o.r, p.c1); dot(g, x, 0, o.r * 0.8, p.c0); dot(g, x + o.r * 0.15, -o.r * 0.15, o.r * 0.42, p.c2); if (p.e) ell(g, x, 0, o.r, o.r, 0.7, p.e); g.restore(); } } });
kd('fire', { fly: 1, dur: 0.14, o: { gs: 0.85, tr: 14 }, why: '불덩이', draw: function (g, p, f, o) {
  var x = 5 + (p.L - 5) * f, i; glow(g, x, 0, 9 * o.gs, p.c0, 0.6); for (i = 3; i > 0; i--) { g.globalAlpha = 0.75 - i * 0.18; dot(g, x - i * 3.4, Math.sin(p.t * 50 + i * 2) * 1.5, (3.6 - i * 0.7) * o.gs, i > 1 ? p.c1 : p.c0); } gly(g, 'flame', x, 0, PI / 2 + Math.sin(p.t * 60) * 0.12, o.gs, p, 1); } });
kd('zap', { fly: 1, dur: 0.18, hit: 0.2, o: { w: 2.2, jit: 4.5, n: 1 }, why: '번개 줄기', draw: function (g, p, f, o) {
  var k, i, m = Math.max(4, Math.round(p.L / 7)), jt = o.jit * Math.min(1, p.L / 28), st = p.calm ? 0 : Math.floor(f * 3), y; for (k = 0; k < o.n; k++) { g.beginPath(); g.moveTo(5, 0); for (i = 1; i < m; i++) { y = (i % 2 ? 1 : -1) * jt * (0.35 + hs(i + k * 7, p.sd + st) * 0.8); g.lineTo(5 + (p.L - 5) * i / m, y + (k ? (k % 2 ? 3 : -3) : 0)); } g.lineTo(p.L, 0); g.lineJoin = 'miter'; g.globalAlpha = (1 - f * f) * 0.9; g.lineWidth = o.w * (k ? 0.6 : 1) + 1; g.strokeStyle = p.c1; g.stroke(); g.lineWidth = o.w * (k ? 0.6 : 1); g.strokeStyle = p.c0; g.stroke(); g.lineWidth = o.w * 0.36; g.strokeStyle = p.c2; g.stroke(); } g.globalAlpha = 1 - f; pop(g, p.L, 0, 5, p.c2, p.c0, 5, p.sd + st); } });
kd('water', { fly: 1, dur: 0.22, hit: 0.4, o: { w: 4.6, amp: 2.4 }, why: '물줄기', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 2.4)), t = f > 0.42 ? (f - 0.42) / 0.58 : 0, i, k, x, y, n = 9, a = 5 + (p.L - 5) * t, b = 5 + (p.L - 4) * h, w; if (b - a < 1) return;
  for (k = 0; k < 3; k++) { g.beginPath(); for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); y = Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t); if (i) g.lineTo(x, y - w); else g.moveTo(x, y - w); } for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); g.lineTo(x, Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t) + w); } g.closePath(); g.globalAlpha = k ? 1 : 0.85; g.fillStyle = [p.c1, p.c0, p.c2][k]; g.fill(); } } });
kd('gust', { fly: 1, dur: 0.15, o: { r: 8, w: 3.2, n: 1 }, why: '날아가는 바람 칼날', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.25) - i * 0.25, 0, 1); if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(5 + (p.L - 5) * q - o.r * 0.8, 0); cres(g, o.r * (0.6 + 0.4 * q), o.w, -1.1, 1.1, p, 0.95); g.restore(); } } });
kd('pulse', { fly: 1, dur: 0.24, hit: 0.5, o: { n: 3, r: 7, w: 1.6 }, why: '퍼져 가는 소리 · 기운의 고리', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.5 - i * 0.2, r; if (q <= 0 || q >= 1) continue; r = 2 + o.r * q; g.beginPath(); g.ellipse(5 + (p.L - 4) * eo(q), 0, r * 0.5, r, 0, -1.25, 1.25); ink2(g, o.w * (1.2 - q), i % 2 ? p.c2 : p.c0, 1 - q * q); } } });
kd('thread', { fly: 1, dur: 0.24, hit: 0.3, o: { n: 5, fan: 13, w: 0.7 }, why: '여러 가닥의 실', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 3)), i, y, a = f > 0.55 ? (1 - f) / 0.45 : 1; for (i = 0; i < o.n; i++) { y = (o.n > 1 ? i / (o.n - 1) - 0.5 : 0) * o.fan; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + p.L * 0.5 * h, y * 1.3 * (1 - f), 5 + p.L * h, y * h); ink2(g, o.w, i % 2 ? p.c2 : p.c0, a); if (f > 0.25 && f < 0.75) { var u = cl((f - 0.25) * 2.2 - i * 0.07, 0, 1); dot(g, 5 + p.L * h * u, y * u, 0.9, p.c2); } } } });
kd('web', { fly: 1, dur: 0.26, hit: 0.34, o: { gs: 1, w: 1 }, why: '거미줄 (날아가 펼쳐진다)', draw: function (g, p, f, o) {
  var h = Math.min(1, f / 0.34), x = 6 + (p.L - 6) * h, a = f > 0.6 ? (1 - f) / 0.4 : 1; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + (x - 5) * 0.5, 2.6 * Math.sin(f * 20), x, 0); ink2(g, o.w, p.c0, a * (f > 0.5 ? 0.6 : 1)); gly(g, 'web', x, 0, 0.3, o.gs * (0.3 + 0.75 * eo(cl((f - 0.24) / 0.3, 0, 1))), p, a); } });
kd('swarm', { fly: 1, dur: 0.24, hit: 0.62, o: { g: 'bat', n: 5, gs: 0.5, amp: 6 }, why: '작은 것들의 떼 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.5 / o.n, 0, 1), x, y; if (q <= 0 || q >= 1) continue; x = 4 + (p.L - 2) * q; y = Math.sin(q * 5 + i * 2.4) * o.amp * Math.sin(q * PI) + (hs(i, p.sd) - 0.5) * 5; gly(g, o.g, x, y, Math.sin(p.t * 40 + i) * 0.25, o.gs * (0.8 + 0.4 * hs(i + 4, p.sd)), p, q > 0.85 ? (1 - q) / 0.15 : 1); } } });
kd('drop', { fr: 'up', dur: 0.22, hit: 0.5, o: { g: 'rock', gs: 1.1, h: 30, n: 1, gap: 7, lean: 6, spin: 0, rot: 90, tr: 1 }, why: '하늘에서 떨어지기 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), e = Math.min(1, q / 0.5), x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap, u; e = e * e; if (q <= 0 || q >= 1) continue; u = q > 0.5 ? (q - 0.5) / 0.5 : 0; g.save(); g.translate(x - o.lean * (1 - e), 3 - o.h * (1 - e)); if (!u && o.tr) { g.save(); g.rotate(Math.atan2(o.h, o.lean)); trail(g, 0, 12, 4 * o.gs, p.c0, 0.55); g.restore(); } gly(g, o.g, 0, 0, o.rot * RAD + o.spin * f, o.gs, p, 1 - u); g.restore(); } } });
kd('wave', { fly: 1, dur: 0.26, hit: 0.6, o: { g: 'thorn', gs: 0.85, n: 5 }, why: '땅을 타고 솟아 가는 줄 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.7 - i * 0.7 / o.n, k, x = 7 + (p.L - 7) * (i + 1) / o.n; if (q <= 0 || q >= 1) continue; k = q < 0.3 ? eo(q / 0.3) : 1; g.save(); g.translate(x, 0); g.scale(1, p.up * p.flip); g.rotate(-p.a); g.translate(0, 6); g.scale(1, k); gly(g, o.g, 0, -3, (hs(i, p.sd) - 0.5) * 0.5, o.gs * (0.6 + 0.45 * (i + 1) / o.n), p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });

al('wide', 'slash', { r: 13, w: 4.8, arc: 190, dur: 0.22 }, '넓은 베기'); al('nick', 'slash', { r: 7.5, w: 2.4, arc: 120, dur: 0.15 }, '좁고 빠른 베기'); al('axe', 'swing', { g: 'axe' }, '도끼'); al('scythe', 'swing', { g: 'scythe', arc: 190 }, '낫');
al('kick', 'swing', { g: 'foot', gs: 0.8, r: 9, w: 3.4, arc: 140, dur: 0.19 }, '돌려차기'); al('stomp', 'smash', { g: 'foot', h: 15 }, '밟기'); al('jab', 'fist', { gs: 0.8, dur: 0.14 }, '짧은 주먹'); al('front', 'fist', { g: 'foot' }, '앞차기');
al('shuriken', 'throw', { g: 'shuri', spin: 16, gs: 0.8 }, '수리검'); al('knife', 'throw', { g: 'knife', gs: 0.95 }, '던진 칼'); al('card', 'throw', { g: 'card', spin: 9, w: 2 }, '카드'); al('note', 'throw', { g: 'note', h: 5, tr: 0, dur: 0.16 }, '음표'); al('page', 'throw', { g: 'page', spin: 5, h: 3, tr: 8 }, '책장'); al('charm', 'throw', { g: 'charm', rot: 90, w: 2.6 }, '부적');
al('ice', 'throw', { g: 'shard', gs: 0.95, w: 2.6 }, '얼음 조각'); al('hand', 'throw', { g: 'hand', gs: 1, w: 7, tr: 24, dur: 0.16 }, '그림자 손'); al('bomb', 'throw', { g: 'bomb', h: 9, spin: 5, dur: 0.16, tr: 0 }, '폭탄 던지기'); al('spear', 'throw', { g: 'spear', gs: 0.8, tr: 18 }, '던진 창'); al('coin', 'throw', { g: 'coin', gs: 0.7, spin: 20 }, '동전'); al('eyebeam', 'beam', { n: 2, w: 1.8, gap: 3 }, '두 눈의 빛');



HF.mark = function (name, d) { d.dur = d.dur || 0.3; d.n = d.n || 5; d.s = d.s || 0.5; M[name] = d; return HF; };
var mk = HF.mark;
mk('spark', { n: 5, dur: 0.2, why: '불똥', fn: function (g, p, f, o) { var i, a, u; for (i = 0; i < o.n; i++) { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.7 + (hs(i, p.sd) - 0.5) * 0.4; u = 4 + eo(f) * (6 + hs(i + 3, p.sd) * 9) * o.sp; g.save(); g.rotate(a); blade(g, u, u + (3 + hs(i + 6, p.sd) * 6) * (1 - f * 0.8), 1.35 * (1 - f * 0.5), p); g.restore(); } } });
mk('pow', { n: 5, dur: 0.18, why: '크게 튀는 별', fn: function (g, p, f, o) { g.globalAlpha = INKA * (1 - f); pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp + 1.4, INK, INK, o.n, p.sd); g.globalAlpha = 1 - f * f; pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp, p.c0, p.c2, o.n, p.sd); } });
mk('ring', { n: 1, dur: 0.22, why: '퍼지는 고리', fn: function (g, p, f, o) { for (var i = 0; i < o.n; i++) { var u = cl(f * (1 + i * 0.3) - i * 0.25, 0, 1); if (u <= 0 || u >= 1) continue; g.beginPath(); g.arc(0, 0, (3 + 9 * eo(u)) * o.sp, 0, TAU); ink2(g, 1.8 * (1 - u) + 0.3, i % 2 ? p.c2 : p.c0, 1 - u); } } });
mk('slit', { n: 1, dur: 0.24, why: '베인 자리의 가는 빛', fn: function (g, p, f, o) { g.rotate(p.la - 0.7); blade(g, -9 * o.sp * (1 - f * 0.3), 9 * o.sp * (1 - f * 0.3), 1.8 * (1 - f), p); } });
mk('smoke', { n: 5, dur: 0.33, why: '연기', fn: function (g, p, f, o) { var i, a; g.globalAlpha = 0.62 * (1 - f); g.beginPath(); for (i = 0; i < o.n; i++) { a = hs(i, p.sd) * TAU; var r = (2 + 3 * eo(f)) * (0.7 + hs(i + 5, p.sd) * 0.6) * o.sp, x = Math.cos(a) * 7 * eo(f) * o.sp, y = Math.sin(a) * 4 * eo(f) - f * 5; g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.fillStyle = p.c0; g.fill(); } });
mk('ink', { n: 6, dur: 0.32, why: '먹물 자국', fn: function (g, p, f, o) { var i, a, u; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 0.95; g.beginPath(); for (i = 0; i < o.n; i++) { a = p.la + (hs(i, p.sd) - 0.5) * 3.4; u = (i ? 3 + hs(i + 2, p.sd) * 9 : 0) * eo(Math.min(1, f * 2.2)) * o.sp; var r = (i ? 0.9 + hs(i + 7, p.sd) * 1.3 : 2.8 * eo(Math.min(1, f * 3))) * (1 - f * 0.55) * o.sp; g.moveTo(Math.cos(a) * u + r, Math.sin(a) * u); g.arc(Math.cos(a) * u, Math.sin(a) * u + f * 2, r, 0, TAU); } g.fillStyle = p.c1; g.fill(); } });
mk('crack', { n: 5, dur: 0.35, L: 0, why: '금 가는 땅', fn: function (g, p, f, o) { var i, k, a, r, h = eo(Math.min(1, f * 3)); g.translate(0, 8); g.scale(1, 0.55); g.beginPath(); for (i = 0; i < o.n; i++) { a = (i + hs(i, p.sd) * 0.6) / o.n * TAU; g.moveTo(Math.cos(a) * 2, Math.sin(a) * 2); for (k = 1; k < 4; k++) { r = k * (3 + hs(i + k, p.sd) * 1.8) * h * o.sp; g.lineTo(Math.cos(a + (k % 2 ? 0.28 : -0.22)) * r, Math.sin(a + (k % 2 ? 0.28 : -0.22)) * r); } } g.lineCap = g.lineJoin = 'round'; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 1; g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.8; g.strokeStyle = p.c0; g.stroke(); } });
[['drop', 'drop', 'burst', 6, 0.42, 26, '물방울', ['#6fb8ff', '#2a6ac0', '#eafaff']], ['frost', 'shard', 'burst', 5, 0.55, 4, '얼음 조각', ['#a8e4ff', '#4a98d8', '#ffffff']], ['snow', 'snow', 'fall', 4, 0.5, 0, '눈송이', ['#d8f4ff', '#8ac8f0', '#ffffff']],
  ['petal', 'petal', 'fall', 5, 0.62, 0, '꽃잎', ['#ffb3cf', '#d8628f', '#fff0f6']], ['leaf', 'leaf', 'fall', 5, 0.55, 0, '나뭇잎', ['#8ccf5a', '#3f7a34', '#e8ffc0']], ['feather', 'feather', 'fall', 4, 0.62, 0, '깃털'], ['star', 'star', 'ring', 5, 0.4, 0, '별'], ['shard', 'shard', 'burst', 6, 0.5, 12, '빛 조각'],
  ['chip', 'rock', 'burst', 5, 0.3, 34, '돌 부스러기', ['#b8a68c', '#6a5a4a', '#e8dcc4']], ['flame', 'flame', 'rise', 4, 0.5, 0, '불꽃', ['#ff8a2a', '#c8321e', '#ffe27a']], ['ember', 'drop', 'rise', 5, 0.26, 0, '불티', ['#ffb03a', '#d8481e', '#fff0a0']], ['bubble', 'bubble', 'rise', 5, 0.5, 0, '거품', ['#9fdcff', '#4a9ad0', '#ffffff']],
  ['note', 'note', 'rise', 3, 0.55, 0, '음표'], ['heart', 'heart', 'rise', 3, 0.5, 0, '하트', ['#ff7aa0', '#c8325a', '#ffe0ea']], ['coin', 'coin', 'burst', 5, 0.42, 40, '동전', ['#ffd24a', '#b8801e', '#fff6c0']], ['page', 'page', 'fall', 4, 0.45, 0, '흩어지는 책장'], ['card', 'card', 'burst', 4, 0.5, 14, '흩어지는 카드'],
  ['bat', 'bat', 'rise', 4, 0.5, 0, '박쥐'], ['butterfly', 'butterfly', 'rise', 3, 0.5, 0, '나비'], ['flash', 'flash', 'ring', 4, 0.42, 0, '작은 번개', ['#ffe76a', '#e09a1e', '#ffffff']], ['gear', 'gear', 'burst', 4, 0.42, 34, '톱니', ['#d8a45a', '#7a5030', '#fff0c8']], ['skull', 'skull', 'rise', 2, 0.5, 0, '해골'], ['cube', 'cube', 'burst', 5, 0.42, 24, '네모 조각'], ['bone', 'bone', 'burst', 4, 0.42, 30, '뼈 조각', ['#f0e8d4', '#a89a80', '#ffffff']]
].forEach(function (q) { mk(q[0], { g: q[1], m: q[2], n: q[3], s: q[4], gr: q[5], why: q[6], c: q[7] || null, dur: q[2] === 'burst' || q[2] === 'ring' ? 0.27 : 0.34 }); });
function markDraw(g, p, f, o) {
  var d = p.K, i, a, u, x, y, r, k = f < 0.18 ? f / 0.18 : f > 0.6 ? (1 - f) / 0.4 : 1, s, h;
  if (d.fn) { d.fn(g, p, f, o); return; }
  for (i = 0; i < o.n; i++) { h = hs(i, p.sd); r = 0; s = o.gs * (0.75 + hs(i + 11, p.sd) * 0.5);
    if (d.m === 'burst') { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.8 + (h - 0.5) * 0.5; u = (2 + eo(Math.min(1, f * 1.25)) * (7 + hs(i + 3, p.sd) * 7)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u + (d.gr || 0) * f * f * 0.5 - (d.gr ? 5 * f : 0); r = d.gr > 20 ? h * 6 + f * 7 : a; if (d.g === 'drop') r = a + PI / 2 + f; }
    else if (d.m === 'fall') { x = (h - 0.5) * 20 * o.sp + Math.sin(f * 5 + i * 2) * 2.4; y = -9 + hs(i + 3, p.sd) * 7 + f * 13; r = Math.sin(f * 6 + i) * 1.1 + i; }
    else if (d.m === 'rise') { x = (i / (o.n - 1 || 1) - 0.5) * 15 * o.sp + Math.sin(f * 6 + i * 2.1) * 1.8; y = 5 - (h * 4) - eo(f) * (9 + hs(i + 3, p.sd) * 5); r = Math.sin(f * 5 + i) * 0.3; }
    else if (d.m === 'ring') { a = i / o.n * TAU + p.sd; u = (3 + 9 * eo(f)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u * 0.8; r = f * 3 + i; }
    else { x = 0; y = 0; r = o.rot || 0; s *= 0.6 + 0.5 * eo(f); }
    gly(g, o.g || d.g, x, y, r, s * k, p, 1);
  }
}



function isP(x) { return typeof x === 'string' || (Array.isArray(x) && typeof x[0] === 'string' && (x.length === 1 || (x.length === 2 && x[1] && typeof x[1] === 'object' && !Array.isArray(x[1])))); }
function listP(x) { return x == null || x === '' ? [] : isP(x) ? [x] : Array.isArray(x) ? x : []; }
function piece(x, who, P0, S0, mark) {
  var n = typeof x === 'string' ? x : x[0], o = (typeof x === 'string' ? null : x[1]) || {}, q = {}, k, b, d, few = null, al0 = !mark && own(ALIAS, n) ? ALIAS[n] : null, src = mark ? M : K;
  if (al0) { for (k in al0[1]) q[k] = al0[1][k]; n = al0[0]; }
  if (!own(src, n)) { if (!mark && own(M, n)) return piece(x, who, P0, S0, true); bad(who, '모르는 ' + (mark ? '맞는 자리' : '도구') + ' ' + n); return null; }
  d = src[n]; for (k in o) q[k] = o[k]; b = {}; for (k in d.o) b[k] = d.o[k]; for (k in q) b[k] = q[k];
  if (mark) { b.n = b.n == null ? d.n : b.n; b.sp = b.sp == null ? 1 : b.sp; b.gs = b.gs == null ? d.s : b.gs; }
  if (b.g && !own(G, b.g)) { bad(who, '모르는 그림 ' + b.g); b.g = ''; }
  if (b.n > LIM.n) { bad(who, n + ' n ' + b.n + ' > ' + LIM.n); b.n = LIM.n; }
  var dur = +b.dur || d.dur, dl = +b.d || 0, s = (+b.s || 1) * S0;
  if (dur > LIM.dur + 1e-6 || dl > LIM.d + 1e-6 || s > LIM.s + 1e-6) bad(who, n + ' 너무 길거나 크다 (dur ' + dur + ' d ' + dl + ' s ' + s.toFixed(2) + ')');
  if (mark && b.n > 3) { few = {}; for (k in b) few[k] = b[k]; few.n = Math.ceil(b.n * 0.45); }      // 붐빌 때의 수
  return { K: d, k: n, o: b, few: few, mark: !!mark, dur: cl(dur, 0.06, LIM.dur), d: cl(dl, 0, LIM.d), s: cl(s, 0.4, LIM.s), c: pal(o.c || q.c) || (mark && d.c) || P0, x: +b.x || 0, y: +b.y || 0, flip: b.flip ? -1 : 1 };
}
function build(D, aw, who) {
  var A = aw && D.aw ? D.aw : {}, P0 = pal(A.c || D.c) || ['#fff0a0', '#d89a3a', '#ffffff'], S0 = +(A.s || D.s) || 1, H = A.hits || D.hits, out = { steps: [], crit: null }, i;
  function steps(st) {
    var o = st && !Array.isArray(st) && typeof st === 'object' ? st : { fx: st }, P = pal(o.c) || P0, S = { p: [], body: o.body || A.body || D.body || '', snd: o.snd || A.snd || D.snd || '', strike: o.strike || A.strike || D.strike || '', at: 0.05, fly: false }, L = listP(o.fx).concat(listP(A.add)), m = o.hit != null ? o.hit : A.hit != null ? A.hit : D.hit != null ? D.hit : 'spark', r, j;
    for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0); if (r) S.p.push(r); }
    if (S.p.length) { r = S.p[0]; S.at = r.d + (r.mark ? 0.02 : r.dur * r.K.hit); S.fly = !!r.K.fly; S.body = S.body || (S.fly ? 'back' : 'lean'); }
    S.body = S.body || 'lean'; L = listP(m); for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0, true); if (r) S.p.push(r); }
    if (BODY.indexOf(S.body) < 0) { bad(who, '모르는 몸짓 ' + S.body); S.body = 'lean'; }
    return S;
  }
  if (!Array.isArray(H) || !H.length) { bad(who, 'hits 가 없다'); H = ['slash']; }
  for (i = 0; i < H.length && i < 5; i++) out.steps.push(steps(H[i]));
  out.crit = listP(A.crit || D.crit || [['ring', { sp: 1.2 }], ['spark', { n: 7, sp: 1.3 }]]).map(function (x) { return piece(x, who, P0, S0, own(M, typeof x === 'string' ? x : x[0])); }).filter(Boolean);
  return out;
}
var BODY = ['lean', 'dash', 'hop', 'back', 'still', 'float', 'spin', 'low', 'pull', 'rapid'], built = {}, basics = {};
HF.BODY = BODY;
HF.set = function (id, d) { if (own(T, id)) bad(id, '표가 두 번 있다'); T[id] = d; delete built[id]; delete built[id + '!']; return HF; };
function table(id, aw) { var k = id + (aw ? '!' : ''); return built[k] || (built[k] = build(T[id], aw, id)); }
HF.check = function () { errs.length = 0; Object.keys(T).forEach(function (id) { if (DS.WI && !own(DS.WI, id)) bad(id, '위인 표에 없는 id'); build(T[id], false, id); if (T[id].aw) build(T[id], true, id + ' 각성'); }); Object.keys(BAS).forEach(function (k) { build(BAS[k], false, k); }); return errs.slice(); };

HF.twins = function (cls) { var q = {}; (DS.WI_LIST || []).forEach(function (w) { if ((cls && w.cls !== cls) || !own(T, w.id)) return; var k = table(w.id, false).steps.map(function (s) { return s.p[0] ? s.p[0].k + (s.p[0].o.g || '') : ''; }).join(' '); (q[k] || (q[k] = [])).push(w.id); }); return Object.keys(q).filter(function (k) { return q[k].length > 1; }).map(function (k) { return q[k].join(' = ') + ' (' + k + ')'; }); };
HF.missing = function (cls) { return (DS.WI_LIST || []).filter(function (w) { return (!cls || w.cls === cls) && !own(T, w.id); }).map(function (w) { return w.id; }); };


var CLS = {
  inf: { c: ['#dce8ff', '#5b8fd6', '#ffffff'], hit: 'spark', end: [['bash', { c: ['#7ba6e6', '#33538f', '#ffffff'] }], ['nick', { a: -20 }]] },
  cav: { c: ['#ffd76a', '#b8742a', '#fffbe0'], hit: ['spark', ['smoke', { c: '#cbb58c', n: 4 }]], end: [['dash', { over: 14 }]], body: 'dash' },
  fly: { c: ['#bff0ff', '#4a94d0', '#ffffff'], hit: [['feather', { c: ['#ffffff', '#9fc8e8', '#ffffff'] }]], end: [['rise', { r: 13 }]], body: 'hop' },
  mar: { c: ['#7fd4ff', '#2468b0', '#f2fdff'], hit: 'drop', end: [['wide', {}], ['water', { w: 3 }]] },
  pike: { c: ['#d8f0c8', '#4f8a5a', '#ffffff'], hit: 'spark', end: [['flurry', { n: 3 }]] },
  arc: { c: ['#ffe08a', '#a8742a', '#ffffff'], hit: [['spark', { n: 4 }]], end: [['arrow', { n: 3 }]] },
  cle: { c: ['#ffb45a', '#c4541e', '#fff6d0'], hit: 'pow', end: [['kick', {}]] },
  mon: { c: ['#fff0a8', '#d8a03a', '#ffffff'], hit: [['star', { n: 4 }]], end: [['pillar', { h: 22 }]] },
  mag: { c: ['#b894ff', '#5a3ab8', '#ffffff'], hit: 'shard', end: [['zap', { c: ['#ffe76a', '#c88a1e', '#ffffff'] }]] },
  sha: { c: ['#a86ae0', '#3a1f5c', '#f0dcff'], hit: 'ink', end: [['hand', {}]] }
};
var NEAR = {
  'sword.A': [['slash', { a: -14 }], ['slash', { flip: 1, a: -14 }]], 'sword.B': [['stab', { w: 2.2 }], ['cut', { a: -52 }]], 'lance.A': [['stab', {}], ['slash', { r: 12, w: 2.8, arc: 120 }]], 'lance.B': [['swing', { g: 'halberd', gs: 0.85 }], ['stab', { g: 'halberd', gs: 0.7 }]],
  'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6 }]], 'wand.A': [['swing', { g: 'mace', gs: 0.85 }], ['smash', { g: 'mace', gs: 0.9 }]], 'wand.B': [['swing', { g: 'mace', gs: 0.7, r: 9 }], ['orb', { r: 2.6 }]],
  'staff.A': [['swing', { g: 'staff', gs: 0.75 }], ['smash', { g: 'staff', gs: 0.75 }]], 'staff.B': [['swing', { g: 'staff', gs: 0.75 }], ['palm', { n: 2 }]], 'fist.A': [['fist', {}], ['fist', { flip: 1, y: -3 }]], 'fist.B': [['palm', {}], ['nick', { flip: 1 }]]
};
var FAR = { 'sword.A': [['knife', {}], ['gust', {}]], 'sword.B': [['knife', { n: 2 }], ['knife', {}]], 'lance.A': [['spear', {}], ['spear', {}]], 'lance.B': [['spear', {}], ['axe', {}]], 'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6, n: 2 }]],
  'wand.A': [['orb', { r: 2.8 }], ['orb', { r: 2.8 }]], 'wand.B': [['orb', { r: 2.6, h: 4 }], ['orb', { r: 2.6, h: -4 }]], 'staff.A': [['orb', {}], ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], 'staff.B': [['orb', { h: 5 }], ['ice', { c: ['#a8e4ff', '#4a98d8', '#ffffff'], n: 2 }]], 'fist.A': [['pulse', {}], ['orb', {}]], 'fist.B': [['pulse', {}], ['gust', {}]] };
var DEFW = { inf: 'sword.A', cav: 'lance.A', fly: 'lance.A', mar: 'lance.A', pike: 'lance.A', arc: 'bow.A', cle: 'fist.A', mon: 'wand.A', mag: 'staff.A', sha: 'staff.A' };
function clsOf(c) { var C = DS.CLASSES && DS.CLASSES[c]; if (CLS[c]) return c; c = C && (C.rise || C.up || C.base) || ({ bm: 'cav', tm: 'arc', mm: 'mag' })[c] || (C && C.kind === 'mage' ? 'mag' : C && C.kind === 'arc' ? 'arc' : 'inf'); return CLS[c] ? c : 'inf'; }
function basicCls(cls, w, kind) {
  cls = clsOf(cls); w = NEAR[w] ? w : DEFW[cls]; var key = 'c:' + cls + ':' + w + ':' + kind, C = CLS[cls], far = kind === 'arrow' || kind === 'bolt', b, end;
  if (basics[key]) return basics[key]; b = (far ? FAR : NEAR)[w];
  if (cls === 'sha' && w.slice(0, 5) === 'staff') b = [['orb', { r: 2.8 }], ['swarm', { g: 'bat', n: 4 }]];
  end = far && !/^(arc|mag|sha)$/.test(cls) ? [b[0], ['orb', { r: 2.4 }]] : cls === 'arc' && w.slice(0, 3) !== 'bow' ? [[b[0][0], { n: 3 }]] : cls === 'fly' && w.slice(0, 3) === 'bow' ? [['arrow', { n: 2 }]] : C.end;
  return (basics[key] = build({ c: C.c, hit: C.hit, body: far ? '' : C.body, hits: [b[0], b[1], { fx: end, hit: C.hit }] }, false, key));
}

var BAS = {
  m_griffin: { c: ['#ffe9b0', '#a8743a', '#ffffff'], hits: ['claw', ['claw', { flip: 1 }], ['bite', { r: 6, n: 2 }]], hit: [['feather', { c: ['#f4e4c0', '#a87a44', '#fff'] }]], body: 'hop' }, m_merman: { c: CLS.mar.c, hits: [['stab', { g: 'trident', gs: 0.7 }], ['swing', { g: 'trident', gs: 0.75 }]], hit: 'drop' },
  m_sister: { c: CLS.mon.c, hits: [['swing', { g: 'mace', gs: 0.7 }], ['orb', { r: 2.4 }]], hit: [['star', { n: 4 }]] }, m_templar: { c: ['#f6f2dc', '#c8963a', '#ffffff'], hits: [['slash', { glow: 1 }], ['bash', {}], ['smash', { g: 'mace' }]], hit: 'spark' },
  m_spirit: { c: ['#b8b0a0', '#5e564c', '#f0ead8'], hits: [['fist', { gs: 1.2 }], ['smash', { g: 'rock', gs: 1.2 }]], hit: ['chip', 'crack'] }, m_skeleton: { c: ['#f0e8d4', '#8a7e68', '#ffffff'], hits: [['swing', { g: 'bone', gs: 0.9 }], ['nick', { flip: 1 }]], hit: [['bone', { n: 3 }]] },
  m2_ogre: { c: ['#c8925a', '#6a4228', '#ffe6b0'], s: 1.2, hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', 'crack'] }, m2_wyvern: { c: ['#9ad87a', '#3a7a4a', '#f4ffd0'], s: 1.2, hits: ['claw', 'bite', ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], hit: 'shard' },
  m2_ballista: { c: ['#ffdc8a', '#8a5a2a', '#ffffff'], hits: [['arrow', { len: 15, w: 4, s: 1.2 }]], hit: ['pow', 'chip'] }, m2_abbess: { c: CLS.mon.c, s: 1.1, hits: [['orb', { h: 6 }], ['pillar', {}]], hit: 'star' },

  'dusk:melee': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['nick', ['nick', { flip: 1 }], ['slash', { a: -30 }]], hit: 'ink' }, 'dusk:thrust': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['stab', ['stab', { a: 8 }], ['slash', { r: 11 }]], hit: 'ink' }, 'dusk:arrow': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['arrow', { wood: '#3a2f58' }]], hit: [['ink', { n: 4 }]] }, 'dusk:bolt': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['orb', ['hand', { gs: 0.8 }]], hit: 'ink' },

  'star:melee': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['nick', {}], ['cut', { a: 40 }], ['swing', { g: 'star', gs: 0.9 }]], hit: 'star' }, 'star:thrust': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['stab', ['stab', { g: 'star', gs: 0.7 }]], hit: 'star' }, 'star:arrow': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8 }]], hit: 'star' }, 'star:bolt': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8, h: 5 }], ['drop', { g: 'star', gs: 0.9 }]], hit: 'star' },

  'echo:melee': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['glitch', ['glitch', { a: 34 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:thrust': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['glitch', { a: 0, len: 26, n: 6 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:arrow': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['arrow', { wood: '#7ab8c0' }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:bolt': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['throw', { g: 'cube', gs: 0.7, spin: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },

  'gear:melee': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['swing', { g: 'wrench', gs: 0.9 }], ['fist', { g: 'gear', gs: 1 }], ['saw', { n: 5 }]], hit: [['spark', { n: 5 }], ['smoke', { c: '#d8d8dc', n: 4 }]] }, 'gear:thrust': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['stab', 'saw'], hit: ['spark', 'gear'] }, 'gear:arrow': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['bullet'], hit: 'gear' }, 'gear:bolt': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['throw', { g: 'gear', spin: 14 }]], hit: 'spark' },

  'dough:melee': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['fist', { g: 'cloud', gs: 0.9 }], ['smash', { g: 'club', gs: 0.95 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:thrust': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['stab', { w: 4 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:arrow': { c: ['#d8b078', '#7a5230', '#fff0d0'], hits: [['throw', { g: 'rock', h: 9, spin: 7, dur: 0.15 }]], hit: [['smoke', { c: '#fff4dc', n: 5 }], 'chip'] }, 'dough:bolt': { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: [['orb', { h: 6 }], 'fire'], hit: 'ember' },

  'knight:melee': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['slash', ['slash', { flip: 1 }], ['smash', { g: 'sword' }]], hit: 'spark' }, 'knight:thrust': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['stab', ['dash', { n: 1 }]], hit: 'spark' }, 'knight:arrow': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: [['arrow', { len: 7 }]], hit: [['spark', { n: 4 }]] }, 'knight:bolt': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['orb'], hit: 'shard' },

  'stone:melee': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['fist', { gs: 0.95 }], ['smash', { g: 'rock', gs: 1.05 }]], hit: ['chip', 'crack'] }, 'stone:thrust': { c: ['#d09a6a', '#7a4a30', '#ffe6c8'], hits: ['stab', ['swing', { g: 'spear', gs: 0.8 }]], hit: 'chip' }, 'stone:arrow': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['throw', { g: 'rock', h: 8, spin: 8 }]], hit: 'chip' }, 'stone:bolt': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['wave', {}]], hit: 'chip' },

  'wet:melee': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['wide', ['whip', { w: 3, amp: 10 }]], hit: 'drop' }, 'wet:bolt': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['water', 'orb'], hit: 'drop' },
  'ice:melee': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['claw', ['spike', { g: 'thorn' }]], hit: 'frost' }, 'ice:bolt': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['ice'], hit: 'frost' }, 'fire:melee': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', ['wide', { glow: 1 }]], hit: 'flame' }, 'fire:bolt': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fire'], hit: 'flame' },

  wolf: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, hellhound: { c: ['#c86aa0', '#3a1c38', '#ffd08a'], hits: ['bite', 'claw'], hit: ['ink', 'ember'], body: 'hop' }, imp: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['swarm', { g: 'bat', n: 4 }]], hit: 'ink' }, leech: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['bite', { r: 6, n: 3 }]], hit: 'ink' },
  slime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['fist', { g: 'drop', gs: 0.9 }]], hit: 'ink', body: 'hop' }, bigSlime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], s: 1.2, hits: [['smash', { g: 'drop', gs: 1.2 }]], hit: 'ink', body: 'hop' }, shade: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['dash', { n: 1 }], 'cross'], hit: 'ink', body: 'dash' }, spireEye: { c: ['#a892ff', '#2c2348', '#ffe08a'], hits: [['beam', { w: 2.4 }]], hit: 'ink' }, gobShaman: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['pulse'], hit: 'ink' },
  orc: { c: ['#f0d890', '#8a6a34', '#fffbe0'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['spark', ['leaf', { n: 3, c: ['#e8cc70', '#a0803a', '#fff'] }]] }, scorpion: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['claw', ['whip', { g: 'thorn', gs: 0.7 }]], hit: 'gear' }, iceGolem: { c: ['#dff4ff', '#5a8ab0', '#ffffff'], hits: [['swing', { g: 'pan', gs: 1.05 }]], hit: 'snow' }, iceThorn: { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['spike'], hit: 'frost' }, toad: { c: ['#e89a7a', '#8a3a3a', '#ffe0c8'], hits: [['whip', { w: 2.8, amp: 4 }]], hit: 'gear' }, crab: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['bite', { r: 7, n: 2 }]], hit: 'gear' }, salamander: { c: ['#ff9a3c', '#4a3a3a', '#fff0a0'], hits: ['claw', 'fire'], hit: 'ember' }, magma: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: 'ember' }, boar: { c: ['#d8d8dc', '#6e5a50', '#ffffff'], hits: ['dash'], hit: [['smoke', { n: 6 }]], body: 'dash' }, stormcaller: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['zap'], hit: 'flash' }, gust: { c: ['#dff6ee', '#7ab0b8', '#ffffff'], hits: ['gust'], hit: 'star' }, spring: { c: ['#8fe0ff', '#4a6ad0', '#ffffff'], hits: ['water'], hit: ['drop', 'star'] }, harpy: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['claw', ['cut', { a: 35 }]], hit: 'star', body: 'hop' }, banshee: { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['note', { h: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, mimic: { c: ['#f0c888', '#8a5228', '#ffffff'], hits: ['bite'], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, goldSlime: { c: ['#ffe48a', '#c08a2a', '#ffffff'], hits: [['fist', { g: 'star' }]], hit: 'coin', body: 'hop' }, darkPriest: { c: ['#ffc83a', '#a8641a', '#fff6c0'], hits: [['throw', { g: 'drop', rot: 90, h: 6 }]], hit: ['ember', ['ink', { c: ['#ffc83a', '#c8821e', '#fff'], n: 4 }]] },
  duskking: { c: ['#6a5890', '#120c20', '#e8dcff'], s: 1.1, hits: [['wide', {}], ['wide', { flip: 1 }], ['smash', { g: 'bigsword', gs: 1.1 }]], hit: [['ink', { n: 8, sp: 1.3 }], 'crack'] }, herald: { c: ['#a08ad8', '#2a1c46', '#ffffff'], s: 1.05, hits: ['slash', ['slash', { flip: 1 }], 'cross'], hit: ['ink', 'spark'] },
  shewolf: { c: ['#6f8fe0', '#1c2448', '#f0f4ff'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, fb_dawn: { c: ['#8f6ad0', '#2a1838', '#fff0d0'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, heron: { c: ['#ffffff', '#8ab0c8', '#ffffff'], hits: [['gust', {}], 'wide'], hit: 'feather' }, tormak: { c: ['#f0dcb0', '#9a5a2a', '#ffffff'], hits: [['dash', { n: 2 }], ['rise', { r: 13 }]], hit: ['pow', ['smoke', { c: '#d8a870' }]], body: 'dash' }, pippin: { c: ['#ffe08a', '#4a5a8a', '#ffffff'], hits: [['throw', { g: 'feather', gs: 0.9 }], ['swarm', { g: 'bird', n: 4 }]], hit: 'coin' },
  twinsnake: { c: ['#7ad0e8', '#7a4a30', '#ffffff'], hits: ['bite', ['bite', { x: 2, y: -3 }], 'water'], hit: 'drop' }, volko: { c: ['#d8a45a', '#2f4a78', '#fff0c8'], hits: [['chain', { g: 'hook' }], ['swing', { g: 'wrench' }]], hit: ['drop', 'spark'] }, basil: { c: ['#e8b45a', '#2f6a4a', '#fff4d0'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }], 'gear'] }, shara: { c: ['#ff8a5a', '#8a1f28', '#ffe08a'], hits: ['claw', ['whip', { g: 'thorn', w: 2.6 }]], hit: 'gear' }, belmar: { c: ['#9ff0ee', '#3a5a6a', '#ffffff'], hits: ['pulse', ['throw', { g: 'gear', spin: 12 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },
  gatekeeper: { c: ['#7ac8e8', '#b84a28', '#ffffff'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', ['cube', { n: 4, gs: 0.3 }]] }, ilva: { c: ['#ffffff', '#8aa0d8', '#ffe48a'], hits: [['throw', { g: 'feather', n: 3 }], ['gust', { n: 2 }]], hit: ['feather', ['star', { n: 3 }]] }, kardan: { c: ['#ff9a3c', '#5a3a30', '#fff0a0'], hits: [['swing', { g: 'hammer' }], ['smash', { g: 'hammer' }]], hit: ['ember', 'spark'] }, swarm: { c: ['#d8485a', '#2a2430', '#dff4ff'], hits: [['swarm', { g: 'bug', n: 6 }], 'bite'], hit: [['ink', { n: 4 }]] }, roen: { c: ['#ffd84a', '#b8801e', '#ffffff'], hits: [['swing', { g: 'leaf', gs: 1.4 }], ['gust', {}]], hit: [['leaf', { c: ['#ffd84a', '#b8801e', '#fff6c0'] }]] },
  morga: { c: ['#9ad86a', '#6a4a2a', '#f4ffd0'], hits: [['swing', { g: 'staff', gs: 0.8 }], ['spike', { n: 3 }]], hit: 'leaf' }, bonewyrm: { c: ['#f0e8d4', '#7a8a90', '#ffffff'], hits: ['bite', ['throw', { g: 'bone', spin: 14 }]], hit: 'bone' }, apostle: { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: ['fire', ['smash', { g: 'club', gs: 0.95 }]], hit: 'ember' }, glacia: { c: ['#b8ecff', '#2f6ab8', '#ffffff'], hits: ['claw', 'bite', ['ice', { n: 3 }]], hit: 'frost' }, ignar: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', 'bite', 'fire'], hit: 'flame' }, chime: { c: ['#d8c8a0', '#4a6a80', '#ffffff'], hits: ['pulse', ['pulse', { n: 4, r: 9 }]], hit: 'ring' }, sluice: { c: ['#7ab8e8', '#2f4a88', '#ffffff'], hits: [['swing', { g: 'wrench' }], 'water'], hit: 'drop' },
  fb_windy: { c: ['#e0a860', '#8a3a28', '#fff0c8'], hits: [['dash', { n: 3 }], ['rise', { r: 13 }]], hit: [['smoke', { n: 6, c: '#e8e8ec' }]], body: 'dash' }, fb_coast: { c: ['#7ad0c8', '#1f5a58', '#eafcff'], hits: ['dash', 'water'], hit: ['drop', 'gear'] }, fb_isle: { c: ['#ffe08a', '#4a7a4a', '#ffffff'], hits: [['beam', { w: 3.4 }], ['smash', { g: 'rock' }]], hit: 'chip' }, fb_desert: { c: ['#d8d8dc', '#8a2f28', '#ffffff'], hits: ['saw', ['stab', { w: 5 }]], hit: ['spark', 'chip'] }, fb_spire: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'dash'], hit: 'ink' }, fb_ash: { c: ['#e88a3a', '#2a262c', '#ffe0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: ['ember', 'chip'] }, fb_mire: { c: ['#5a6ad0', '#1c1838', '#ffffff'], hits: ['bite', 'wide'], hit: 'ink' }, fb_end: { c: ['#e87a3a', '#3a3438', '#ffe08a'], hits: ['claw', 'fire'], hit: [['feather', { c: ['#5a5458', '#2a2428', '#ffb060'] }], 'ember'] }, fb_beyond: { c: ['#ffffff', '#4a9ab8', '#ffffff'], hits: ['claw', ['fist', { g: 'cloud', gs: 1.1 }]], hit: 'snow' }, fb_starfall: { c: ['#ffe48a', '#4a3a98', '#ffffff'], hits: ['bite', ['drop', { g: 'star' }]], hit: 'star' },
  pitWorm: { c: ['#e0a090', '#7a4a40', '#ffffff'], hits: ['bite', ['whip', { w: 4, amp: 5 }]], hit: 'chip' }, warden: { c: ['#c4b298', '#5a6a48', '#f4e8d0'], hits: [['bite', { r: 8 }], ['smash', { g: 'rock' }]], hit: ['chip', 'crack'] }, sandworm: { c: ['#d8a45a', '#5a4a40', '#fff0c8'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }]] },
  dawn: { c: ['#ffe9a8', '#e8a83a', '#ffffff'], hits: [['orb', {}], ['orb', { h: 5 }], ['beam', {}]], hit: ['star'] }, kim: { c: ['#ffe48a', '#b8742a', '#ffffff'], hits: [['slash', { glow: 1 }], ['slash', { flip: 1 }], ['wide', { glow: 1 }]], hit: 'spark' }
};
HF.BAS = BAS;
var MERC = { m_sword: 'inf', m_lancer: 'cav', m_pike: 'pike', m_archer: 'arc' }, GRP = {};
(function () {
  var q = { dusk: 'slime goblin gobArcher wolf darkMage imp demon gargoyle bigSlime gobShaman shade hellhound gobRider leech spireEye nameless fb_dawn shewolf fb_spire pc_gobK pc_gobL pc_duskK pc_duskL pc_bloodK pc_bloodL fb_end fb_beyond', star: 'harpy stormcaller frostWisp gust spring goldSlime orbel nuri fb_starfall pc_gemK pc_gemL king ilva', echo: 'skeleton skelArcher ghost mummy skelGuard banshee boneCaller sandMage mistFake pc_tombK pc_tombL belmar gatekeeper bonewyrm',
    gear: 'scorpion iceGolem sandworm toad boar crab iceThorn ashGiant salamander basil sluice fb_windy fb_coast fb_desert fb_ash volko chime shara kardan', dough: 'darkPriest boomer cultist rockOrc magma emberSeer mimic grok apostle', knight: 'darkKnight soldier archer pirate orc hagen tormak roen', stone: 'golem lizard warden tombbeast bargan keeper pitGolem pitWorm pitTitan fb_stone fb_isle pc_sandK pippin', wet: 'mire fb_mire pc_wetK pc_wetL twinsnake pc_rotK swarm pc_rotL morga heron', ice: 'glacia pc_iceK pc_iceL', fire: 'ignar pc_lavaK pc_lavaL' };
  Object.keys(q).forEach(function (g) { q[g].split(' ').forEach(function (t) { GRP[t] = g; }); });
})();
function bas(k) { return own(BAS, k) ? basics[k] || (basics[k] = build(BAS[k], false, k)) : null; }

HF.who = function (u) {
  var o, S; if (!u) return null; if (u.wiShow && DS.WI && own(DS.WI, u.wiShow)) return [u.wiShow, !!u.wiShowA];
  if ((u.side === 'ally' || u.arSide) && (u.ch != null || u.mid != null || u.bear) && DS.unitDress) { try { o = DS.unitDress(u); } catch (x) { o = null; } if (o && o.wi) return [o.wi, !!o.wa]; }
  S = u.ult && DS.SKILLS && DS.SKILLS[u.ult]; return S && S.wi && DS.WI && own(DS.WI, S.wi) ? [S.wi, !!S.wa] : null;
};
function gearOf(u) { var id = u.gearW, S = DS.G && DS.G.save, c, g; if (id === undefined && u.ch != null && S && S.chars && (c = S.chars[u.ch])) id = c.w; try { g = id && DS.gear ? DS.gear(id) : null; } catch (x) { g = null; } return g ? g.cat + '.' + g.line : ''; }
HF.of = function (u) {
  var w = HF.who(u), t = u.type, k = u.atkKind || 'melee', g, r; if (k === 'slash') k = 'melee';
  if (w && own(T, w[0])) return table(w[0], w[1]);
  if (u.pro === 'kim' || t === 'king0') return bas('kim'); if (u.fin === 'dawn') return bas('dawn');
  if (w) return basicCls(DS.WI[w[0]].cls, gearOf(u), k);
  if (MERC[t] && !u.cls) return basicCls(MERC[t], '', k); if ((r = bas(t))) return r;
  if (u.cls) return basicCls(u.cls, gearOf(u), k);
  g = GRP[t] || (DS.BOSSES && DS.BOSSES[t] && GRP[DS.BOSSES[t].like]) || (/undead/.test((u.tags || []).join()) ? 'echo' : 'dusk'); if (u.dtype === 'magic' && k === 'melee' && bas(g + ':bolt') && u.rng && u.rng[1] > 1) k = 'bolt';
  return bas(g + ':' + k) || bas(g + ':melee') || bas('dusk:melee');
};


var S = HF.set;
S('musashi', { c: ['#e6edff', '#4f64a8', '#ffffff'], snd: 'blade', hit: 'slit', hits: [['slash', { a: -22, w: 3 }], ['slash', { a: -22, w: 3, flip: 1 }], [['cross', { len: 28 }], ['ring', { d: 0.06 }]]], body: 'low',
  aw: { c: ['#fff4cc', '#b8862e', '#ffffff'], add: [['cut', { a: 0, len: 32, w: 1.6, d: 0.06 }]] }, crit: [['cross', { a: 65, len: 30 }], 'spark'] });      // 두 칼을 번갈아, 막타는 두 칼을 엇갈려. 각성: 가로로 한 줄이 더 남는다
S('stibu', { c: ['#e05a5a', '#2f5fb8', '#ffffff'], hit: 'spark', hits: [['bash', { g: 'disc', gs: 1 }], ['fist', { c: ['#c8402f', '#6e2a24', '#fff'] }], ['disc', { gs: 1 }]], snd: 'coin', crit: [['ring', { n: 2, sp: 1.3 }], 'pow'], aw: { s: 1.15 } });      // 둥근 방패로 밀고, 막타는 던졌다가 되받는다
S('zenitsu', { c: ['#ffe14a', '#e0861e', '#ffffff'], snd: 'zap', body: 'dash', hit: [['flash', { n: 3 }]], hits: [['dash', { n: 1 }], ['cut', { a: -10, len: 32 }], [['dash', { n: 3 }], ['zap', { d: 0.04, jit: 6 }]]], aw: { c: ['#ffe98a', '#d8481e', '#ffffff'], add: [['zap', { n: 2, d: 0.03 }]] }, crit: ['ring', ['flash', { n: 6 }]] });      // 눈 깜짝할 사이에 지나간 줄 하나
S('toni', { c: ['#a8ecff', '#2f86d8', '#ffffff'], snd: 'laser', body: 'float', hit: 'spark', hits: [['beam', { w: 3 }], ['fist', { c: ['#d8402f', '#c8962e', '#fff'] }], [['beam', { w: 5.5 }], ['ring', { d: 0.07 }]]], aw: { c: ['#fff0b0', '#e08a2e', '#ffffff'], add: [['bullet', { n: 2, d: 0.05, gap: 5 }]] }, crit: [['blast', { r: 9 }]] });      // 손바닥의 빛, 쇠주먹, 센 빛
S('jinbe', { c: ['#7fc4ff', '#1f5aa8', '#f0fbff'], snd: 'water', hit: 'drop', hits: [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['palm', { c: ['#6f9fe0', '#cfeaff', '#fff'] }], [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['water', { w: 5, d: 0.07 }]]], strike: 'Fist', aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5aa8', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 9 }], ['drop', { n: 8, sp: 1.3 }]] });      // 물을 때리는 주먹: 주먹이 멎은 뒤에 물이 간다
S('guanyu', { c: ['#a4f0b4', '#1f7f56', '#f6ffe8'], snd: 'heavy', body: 'pull', hit: [['leaf', { n: 3, c: ['#a4f0b4', '#1f7f56', '#fff'] }], 'spark'], hits: [['swing', { g: 'halberd', c: ['#cfe8dc', '#2f7f5a', '#fff'] }], ['rise', { r: 13, w: 4.6 }], [['wide', { r: 14 }], ['crack', {}]]], aw: { c: ['#c8ffb0', '#0f8f5e', '#ffffff'], s: 1.12 }, crit: [['smash', { g: 'halberd', gs: 1.1 }]] });      // 무거운 언월도: 크게 돌리고, 올려 치고, 넓게 벤다
S('riza', { c: ['#ffe8a0', '#e08a3a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 4 }]], hits: ['bullet', 'bullet', ['bullet', { n: 2, dur: 0.18 }]], aw: { add: [['ring', { n: 2, sp: 0.8, c: ['#8ab0f0', '#2f4a86', '#fff'] }]] }, crit: [['ring', { sp: 0.9, n: 2 }], ['pow', { sp: 0.8 }]] });      // 소총: 짧은 불꽃과 곧은 줄
S('luffy', { c: ['#f6bd92', '#c8402f', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'rapid', hit: 'pow', hits: [['whip', { g: 'fist', gs: 0.85, w: 3, amp: 3 }], ['whip', { g: 'fist', gs: 0.85, w: 3, amp: -4, y: -2 }], ['rush', { n: 6 }]], aw: { c: ['#ffffff', '#c87ad8', '#fff0b0'], s: 1.12, add: [['smoke', { c: '#ffffff', n: 5 }]] }, crit: [['fist', { gs: 1.4 }], 'ring'] });      // 늘어나는 팔 끝의 주먹
S('pito', { c: ['#f4f8ff', '#8fa4d0', '#ffffff'], snd: 'whip', strike: 'Fist', body: 'hop', hit: [['spark', { n: 4 }]], hits: ['web', ['kick', { c: ['#d8302f', '#2f4aa0', '#fff'] }], [['thread', { n: 3, fan: 9 }], ['fist', { c: ['#d8302f', '#2f4aa0', '#fff'], d: 0.05 }]]], aw: { add: [['web', { gs: 1.25, d: 0.04 }]] }, crit: [['bind', { w: 0.8 }], 'pow'] });      // 거미줄을 쏘고, 매달려 차고, 당겨서 친다
S('dokja', { c: ['#fbf3dc', '#54548a', '#ffffff'], snd: 'paper', body: 'lean', hit: [['page', { n: 3 }]], hits: [['swing', { g: 'book', gs: 0.8, r: 9 }], ['page', { n: 3 }], [['cut', { a: -30, len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { d: 0.04, n: 2 }]]], aw: { c: ['#fff0b8', '#7a5ad8', '#ffffff'], add: [['star', { n: 4 }]] }, crit: [['cross', { len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { n: 6 }]] });      // 읽던 책과 날리는 책장
S('elssa', { c: ['#bdeeff', '#4a94dc', '#ffffff'], snd: 'ice', body: 'float', hit: [['frost', { n: 4 }], ['snow', { n: 3 }]], hits: [['ice', {}], ['ice', { n: 3 }], [['wave', { g: 'thorn', n: 5 }], ['snow', { n: 5, d: 0.1 }]]], aw: { c: ['#e4faff', '#7a8cf0', '#ffffff'], add: [['spike', { n: 3, d: 0.08 }]] }, crit: [['spike', { n: 5, gs: 1.1 }], ['frost', { n: 7, sp: 1.3 }]] });      // 얼음 조각, 막타는 땅에서 얼음이 솟아 간다
S('doflamingo', { c: ['#ffd6e8', '#d0468c', '#ffffff'], snd: 'whip', body: 'still', hit: ['slit', ['feather', { n: 2, c: ['#ff9ac8', '#c83a80', '#fff'] }]], hits: [['thread', { n: 5 }], ['cut', { a: 55, len: 28, w: 1.4 }], [['bind', { n: 4, w: 0.9 }], ['thread', { n: 3, fan: 16 }]]], aw: { c: ['#ffffff', '#ff5aa0', '#ffe0ee'], add: [['cut', { a: -50, len: 30, w: 1.2, d: 0.06 }]] }, crit: [['cross', { w: 1.5, len: 30 }], 'ring'] });      // 손끝의 실: 당기고, 베고, 묶는다


HF.pose = function (l, out) {
  var t = l.t, b = l.body, q, x = 0, y = 0, pk = 0.32;
  function hump(p) { var k = t < p ? t / p : (1 - t) / (1 - p); return k * k * (3 - 2 * k); }
  switch (b) {
    case 'dash': x = 9 * hump(0.26); break; case 'hop': x = 5 * hump(0.45); y = -20 * t * (1 - t) * (t < 0.5 ? 1.15 : 0.7); break; case 'back': x = -2 * hump(0.2); break;
    case 'still': break; case 'float': x = 0.8 * hump(0.4); y = -3 * hump(0.4); break; case 'spin': x = 3 * hump(0.4) + Math.cos(t * TAU) * 1.4 - 1.4 * (1 - t); y = Math.sin(t * TAU) * 1.6; break;
    case 'low': x = 6 * hump(0.3); y = 1.4 * hump(0.3); break; case 'pull': x = t < 0.22 ? -2.4 * Math.sin(t / 0.22 * PI * 0.5) : -2.4 + 8.4 * hump(0.45); if (t > 0.6) x *= (1 - t) / 0.4; break;
    case 'rapid': q = Math.sin(t * PI); x = 3.5 * q + Math.sin(t * 25) * 1.3 * q; break; default: x = 4 * hump(pk);
  }
  if (l.heavy) x *= 1.18; x -= 4 * Math.sin(t * PI); out.ox = x * l.dx; out.oy = x * l.dy + y; return out;
};


HF.SND = {};
if (DS.Audio && DS.Audio.def) (function () {

  function d(n, lv, why, fn) { HF.SND[n] = why; DS.Audio.def('hf_' + n, function (tone, noise, a, now) {
    if (!a || !a.live || !DS.battleVoice) return fn(tone, noise);

    fn(function (f0, f1, dur, type, vol, when) { DS.battleVoice(tone(f0, f1, dur, type, vol, when), now + (when || 0) + dur + 0.03); },
      function (dur, vol, freq, q, when, type) { DS.battleVoice(noise(dur, vol, freq, q, when, type), now + (when || 0) + dur + 0.03); });
  }, lv); }
  d('gun', 1.43, '총', function (t, n) { n(0.05, 0.24, 1700, 0.5); n(0.12, 0.12, 420, 0.6, 0.01, 'lowpass'); t(210, 60, 0.07, 'square', 0.06); });
  d('laser', 1.73, '광선총 · 빛줄기', function (t) { t(1700, 420, 0.13, 'sawtooth', 0.04); t(880, 260, 0.13, 'sine', 0.05); });
  d('blade', 3.2, '맑은 칼', function (t, n) { n(0.07, 0.12, 4600, 1.6); t(2100, 1700, 0.13, 'triangle', 0.028, 0.02); });
  d('heavy', 1.18, '무거운 날 · 망치', function (t, n) { n(0.14, 0.2, 300, 0.7, 0.02, 'lowpass'); t(130, 52, 0.17, 'triangle', 0.1, 0.02); });
  d('rubber', 1.97, '고무 · 튕김', function (t) { t(160, 520, 0.08, 'triangle', 0.07); t(520, 190, 0.09, 'sine', 0.06, 0.08); });
  d('whip', 2.88, '채찍', function (t, n) { n(0.08, 0.06, 2400, 0.8); n(0.03, 0.24, 5200, 0.7, 0.08); });
  d('chain', 4.94, '사슬', function (t, n) { [0, 0.035, 0.07].forEach(function (x, i) { n(0.025, 0.12, 3800 + i * 500, 2, x); t(1500 - i * 160, 1400 - i * 160, 0.04, 'square', 0.014, x); }); });
  d('saw', 2.14, '톱', function (t, n) { t(150, 230, 0.2, 'sawtooth', 0.045); n(0.18, 0.08, 3200, 1.2); });
  d('fire', 3.21, '불', function (t, n) { n(0.2, 0.14, 700, 0.5, 0, 'lowpass'); n(0.08, 0.07, 2200, 0.8); });
  d('ice', 3.32, '얼음', function (t, n) { n(0.05, 0.1, 5600, 2); t(1980, 1480, 0.09, 'triangle', 0.035); t(2640, 2200, 0.07, 'sine', 0.02, 0.04); });
  d('zap', 2.33, '번개', function (t, n) { n(0.06, 0.18, 3000, 0.6); t(1500, 260, 0.08, 'sawtooth', 0.04); });
  d('water', 2.23, '물', function (t, n) { n(0.16, 0.12, 1300, 1.1); t(360, 720, 0.09, 'sine', 0.045, 0.03); });
  d('wind', 3.32, '바람', function (t, n) { n(0.16, 0.12, 1900, 1.2); n(0.1, 0.05, 3600, 1.4, 0.05); });
  d('dark', 2.46, '어둠', function (t, n) { t(190, 95, 0.2, 'sawtooth', 0.045); n(0.16, 0.06, 500, 0.6, 0, 'lowpass'); });
  d('holy', 1.65, '맑은 종 · 빛', function (t) { t(1046, 1046, 0.18, 'sine', 0.045); t(1568, 1568, 0.16, 'sine', 0.03, 0.03); });
  d('note', 2.11, '악기', function (t) { t(659, 659, 0.14, 'triangle', 0.055); t(988, 988, 0.12, 'triangle', 0.04, 0.05); });
  d('paper', 4.47, '종이 · 카드', function (t, n) { n(0.05, 0.13, 3600, 1.4); n(0.04, 0.08, 5200, 1.2, 0.04); });
  d('coin', 3.99, '동전 · 작은 쇠', function (t) { t(1976, 1976, 0.05, 'square', 0.025); t(2637, 2637, 0.1, 'triangle', 0.035, 0.04); });
  d('mind', 0.85, '보이지 않는 힘', function (t) { t(300, 620, 0.18, 'sine', 0.06); t(306, 636, 0.18, 'sine', 0.05); });
  d('boom', 1.09, '작은 폭발', function (t, n) { n(0.18, 0.22, 380, 0.5, 0.04, 'lowpass'); t(150, 48, 0.15, 'square', 0.06, 0.04); });
  d('roar', 2.02, '짐승', function (t, n) { t(150, 92, 0.16, 'sawtooth', 0.06); n(0.12, 0.08, 620, 0.7); });
  d('wood', 2, '나무 · 봉', function (t, n) { t(420, 250, 0.06, 'triangle', 0.09); n(0.04, 0.1, 1100, 1.2); });
  d('pop', 2.1, '통 · 가벼운 것', function (t) { t(480, 980, 0.06, 'sine', 0.07); });
})();


if (typeof document === 'undefined' || !DS.View) return;
var V = DS.View.prototype, seed = 0;
function pace(v) { return 1 + ((v.spdV || 1) - 1) * 0.35; }      // 배속에서는 조금만 빨라진다 (두 배로 줄이면 눈에 남지 않는다)
function on() { return !HF.off && DS.ART === 'new' && !!P2; }      // 옛 픽셀 그림 설정은 예전 평타 그대로
function push(view, r, A, d0, few) {
  var L = view.hfx, p = view.hfFree.pop() || {}, a = A.a, o = few && r.few || r.o, k = r.K, dir = !r.mark && k.fr === 'dir';
  p.K = k; p.k = r.k; p.o = o; p.mark = r.mark; p.few = !!few; p.t = -(r.d + d0); p.dur = r.dur; p.s = Math.min(LIM.s, r.s * A.big); p.c0 = r.c[0]; p.c1 = r.c[1]; p.c2 = r.c[2]; p.e = A.e; p.a = a; p.L = A.L; p.la = A.la; p.calm = view.calmN;
  p.fly = !!k.fly; p.dir = dir; p.up = A.sx < 0 ? -1 : 1; p.flip = r.flip; p.uy = 1; p.x = p.fly || k.at === 'u' ? A.x0 : A.x1; p.y = p.fly || k.at === 'u' ? A.y0 : A.y1; p.dx = r.x; p.dy = r.y; p.A = A; p.v = p.fly ? 0.94 : 1; p.sd = (seed = (seed + 1) % 97) + 0.5; p.lay = r.mark ? (k.L == null ? 1 : k.L) : k.L;
  L.push(p); if (L.length > HF.stat.peak) HF.stat.peak = L.length;
}

V.hfAtk = function (e, v, u, ec, ux, uy) {
  if (!on()) return false; if (!this.hfx) { this.hfx = []; this.hfFree = []; }
  var t = this.time, D, S, A, i, r, n = 0, L = this.hfx, m = this.strikeMix, me = e.id === this.sel, lite = this.lite, busy = L.length > LIM.busy && !me, crowd = L.length > LIM.few && !me, nm = 0, x0, y0, x1, y1, dx, dy;
  if (!v.hfD || t - v.hfT > 1) { v.hfD = HF.of(u); v.hfT = t; } D = v.hfD; if (!D) return false;
  v.hfN = v.hfL && t - v.hfL < 3 ? (v.hfN + 1) % D.steps.length : 0; v.hfL = t; S = D.steps[v.hfN];
  x0 = ux * 16 + 8; y0 = uy * 16 + 6; x1 = e.tx * 16 + 8; y1 = e.ty * 16 + 6; dx = x1 - x0; dy = y1 - y0; if (!dx && !dy) dx = u.face < 0 ? -16 : 16;
  A = { x0: x0, y0: y0, x1: x1, y1: y1, a: Math.atan2(dy, dx), L: Math.max(8, Math.sqrt(dx * dx + dy * dy)), sx: dx || (u.face < 0 ? -1 : 1), la: Math.atan2(dy, Math.abs(dx)), e: u.enh > 0 && ec !== '#ffffff' ? ec : null, big: u.big ? 1.2 : 1, id: e.id, tid: e.tid, t: t, at: S.at, D: D };
  if (L.length < LIM.all) for (i = 0; i < S.p.length; i++) { r = S.p[i];
    if (n && (busy || (lite && (r.mark ? r.k === 'crack' : n > 1)) || (crowd && r.mark && nm))) continue;
    push(this, r, A, r.mark ? S.at : 0, r.mark && crowd); n++; if (r.mark) nm++; }
  this.hfA = A; v.lunge.body = S.body;
  if (S.fly) this.projs.push({ x0: x0, y0: y0, x1: x1, y1: y1, t: 0, dur: Math.max(0.05, S.at) * (this.spdV || 1) / pace(this), hf: 1 });      // 보이지 않는 짐: impact.js 의 방패가 닿는 때를 읽는다
  if (m) { m.hf = S.snd ? 'hf_' + S.snd : null; if (S.strike) m.kind = S.strike; } else this.sfx(S.snd && HF.SND[S.snd] ? 'hf_' + S.snd : e.kind === 'arrow' ? 'arrow' : e.kind === 'bolt' ? 'magic' : e.kind === 'thrust' ? 'slash' : 'punch');
  return true;
};

V.hfHit = function (e, v) {
  var A = this.hfA, L = this.hfx, i, C; if (!A || A.tid !== e.id || (e.by && A.id !== e.by) || A.t !== this.time) return;
  v.cutAt = this.time; if (!e.crit || A.crit) return; A.crit = true;
  for (i = 0; i < L.length; i++) if (L[i].A === A) L[i].s *= 1.2;
  if (this.lite || (L.length > LIM.busy / 2 && e.by !== this.sel)) return; C = A.D.crit; for (i = 0; i < C.length; i++) push(this, C[i], A, A.at);
};
V.hfMiss = function (e) { var A = this.hfA, L = this.hfx, i; if (!A || A.tid !== e.id || A.t !== this.time) return; for (i = L.length - 1; i >= 0; i--) if (L[i].A === A && L[i].mark) { this.hfFree.push(L[i]); L.splice(i, 1); } };
V.hfDraw = function (g, dt, lay) {
  var L = this.hfx, i, n = 0, p, f, s, L0; if (!L || !L.length) return; dt *= pace(this); if (lay) FS = cl(Math.round(g.getTransform().a), 2, 10);
  g.save();
  for (i = 0; i < L.length; i++) { p = L[i];
    if (dt) { p.t += dt; if (p.t >= p.dur) { p.A = null; if (this.hfFree.length < 90) this.hfFree.push(p); continue; } L[n++] = p; }
    if (p.t < 0 || p.lay !== lay) continue; f = p.t / p.dur; s = p.s; g.save(); g.translate(p.x, p.y);
    if (p.dir) { g.rotate(p.a); g.scale(s, s * p.up * p.flip); p.uy = Math.abs(Math.cos(p.a)) * p.flip; } else g.scale(p.up * s, s);
    g.translate(p.dx, p.dy); L0 = p.L; p.L = L0 / s;      // 크기를 바꿔도 거리는 그대로
    try { if (p.mark) markDraw(g, p, f, p.o); else p.K.draw(g, p, f, p.o); } catch (x) { HF.lastErr = p.k + ': ' + x; HF.nerr = (HF.nerr || 0) + 1; if (DS.loopErr) DS.loopErr(x, 'hitfx:' + p.k); p.t = p.dur; }
    p.L = L0; g.restore();
  }
  if (dt) L.length = n; g.restore(); g.globalAlpha = 1;
};
})();




(function () { 'use strict'; var X = DS.HITFX; if (!X || !X.set) return; var S = X.set;

X.glyph('inf_flag', ['b:1.4', 'M-12 0L5 0', 'a', 'M5-6L-2-5L0-2.4L-2 .2L5 .2Z']);


S('kimyusin', { c: ['#f0d070', '#a8303a', '#fff8e0'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['cut', { a: -30, len: 24 }], ['nick', { a: 22 }], [['dash', { n: 2, over: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#c8402a', '#ffffff'], add: [['ring', { d: 0.06 }]] }, crit: [['dash', { n: 3, over: 14 }], 'spark'] });      // 말 탄 듯 곧게 베고 달려 꿰뚫는다 (필살기의 돌진을 막타에 줄여서)
S('jeanne', { c: ['#fff2c0', '#4a78c8', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['swing', { g: 'inf_flag', gs: 1, arc: 140 }], ['stab', { len: 18, w: 2.6 }], [['swing', { g: 'inf_flag', gs: 1.15, arc: 200, a: 20 }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff8d8', '#d8a83a', '#ffffff'] }, crit: [['ring', { n: 2 }], ['shard', { n: 6 }]] });      // 깃발을 휘두르고 칼로 찌른다. 막타는 깃발을 크게 한 바퀴
S('gyebaek', { c: ['#f0b8a8', '#7a1e1e', '#ffffff'], snd: 'heavy', body: 'pull', hit: 'slit',
  hits: [['wide', { a: -10, w: 4 }], ['wide', { a: -10, w: 4, flip: 1 }], [['spin', { r: 12, w: 3.6 }], ['chip', { d: 0.05 }]]],
  aw: { c: ['#ffd0c0', '#a8201e', '#ffffff'], add: [['nick', { a: 60, d: 0.07 }]] }, crit: [['spin', { r: 12, n: 1, w: 4 }], ['crack', {}]] });      // 물러설 곳 없는 넓은 베기, 막타는 둘레를 한 바퀴
S('liubei', { c: ['#d8ff9a', '#2a6a2a', '#fffbe0'], snd: 'blade', hit: [['leaf', { n: 2 }]],
  hits: [['cut', { a: -30, len: 22, w: 2.8 }], ['nick', { a: 30, flip: 1, w: 3.2 }], [['cross', { len: 24, w: 2.8 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { c: ['#e8ffc8', '#c8a040', '#ffffff'] }, crit: [['cross', { len: 26, a: 60 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 쌍고검을 가볍게 번갈아, 막타는 엇갈려. 짚신 장수의 풀잎
S('caesar', { c: ['#ffcf70', '#a8202a', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'spark',
  hits: [['stab', { len: 16, g: 'sword' }], ['bash', { g: 'shield', gs: 0.9 }], [['dash', { n: 1, over: 16, w: 3 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8302a', '#ffffff'], add: [['pow', { d: 0.06 }]] }, crit: [['dash', { n: 2, over: 18 }], ['coin', { n: 5 }]] });      // 짧은 칼로 찌르고 방패로 밀친다. 막타는 앞으로 내달린다
S('cheokjungyeong', { c: ['#d8dce8', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'chip',
  hits: [['nick', { a: -40, w: 3 }], ['dash', { n: 1, over: 10, w: 3 }], [['spin', { r: 12, n: 1, w: 3 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a5a74', '#ffd070'] }, crit: [['spin', { r: 12, n: 2 }], ['chip', { n: 6, sp: 1.3 }]] });      // 혼자 뛰어들어 짧게 끊고, 막타는 둘레를 모두 벤다
S('arthur', { c: ['#fff0a0', '#c8962e', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['slash', { a: -25, glow: 1 }], ['cut', { a: 0, len: 28, glow: 1 }], [['rise', { r: 13, w: 4 }], ['pillar', { h: 20, w: 5, d: 0.06 }]]],
  aw: { c: ['#fffad8', '#e0b040', '#ffffff'], add: [['star', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 26, w: 6 }], ['shard', { n: 6 }]] });      // 빛나는 성검: 두 번 긋고 막타에 작은 빛기둥


S('tanjiro', { c: ['#8fd8ff', '#2a6ab8', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['slash', { a: -20, r: 11 }], ['rise', { r: 11 }], [['wide', { r: 12 }], ['water', { w: 4, d: 0.04 }]]],
  aw: { c: ['#ffb060', '#c8401e', '#fff4c0'], hit: 'flame', snd: 'fire' }, crit: [['wide', { r: 14, a: 10 }], ['drop', { n: 6 }]] });      // 물결 같은 베기. 각성하면 불의 춤으로 바뀐다
S('jonsnow', { c: ['#d8f0ff', '#3a5a80', '#ffffff'], snd: 'ice', hit: 'snow',
  hits: [['cut', { a: -45, len: 26, w: 3 }], ['cut', { a: 45, len: 26, w: 3, flip: 1 }], [['wide', { r: 13, w: 4 }], ['frost', { n: 4, d: 0.05 }]]],
  aw: { c: ['#eef8ff', '#5a7aa8', '#ffffff'], add: [['snow', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, w: 5 }], ['frost', { n: 6 }]] });      // 두 손으로 쥔 긴 칼을 비스듬히 두 번, 막타는 눈보라 섞어 넓게
S('gandal', { c: ['#e0e8f0', '#4a5a4a', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['cut', { a: -25, len: 24 }], ['rise', { r: 12 }], [['wide', { r: 13 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#f0f8ff', '#3a6a5a', '#ffffff'], add: [['shard', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, a: -20 }], ['ring', { n: 2 }]] });      // 떠돌이 순찰자의 단정한 칼
S('brienne', { c: ['#c8d8f0', '#3a4a66', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['stab', { len: 20, w: 3.2 }], ['wide', { r: 12, w: 3.6 }], [['bash', { g: 'shield', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e8f0ff', '#c8303a', '#ffffff'], add: [['nick', { a: -50, d: 0.07 }]] }, crit: [['bash', { g: 'shield', gs: 1.2, rch: 8 }], ['crack', {}]] });      // 긴 칼로 찌르고 휘두르고, 막타는 방패를 박는다
S('luke', { c: ['#7aff8a', '#1a6a2a', '#e8ffe8'], snd: 'laser', hit: 'slit',
  hits: [['slash', { a: -25, glow: 1, w: 3 }], ['slash', { a: -25, glow: 1, w: 3, flip: 1 }], [['cut', { a: 0, len: 30, glow: 1, w: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2a8a6a', '#ffffff'], add: [['pulse', { n: 2, r: 7, d: 0.05 }]] }, crit: [['cut', { a: -60, len: 30, glow: 1 }], ['slit', {}]] });      // 초록 빛 칼을 오가며 긋고, 막타는 곧게. 각성하면 포스의 고리
S('boromir', { c: ['#e8cca0', '#7a2a2a', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['cut', { a: -20, w: 3.4, len: 22 }], ['bash', { g: 'shield', gs: 1 }], [['wide', { r: 13, w: 4 }], ['pulse', { n: 2, r: 8, d: 0.05 }]]],
  aw: { c: ['#fff0d0', '#a8302a', '#ffffff'] }, crit: [['wide', { r: 14, a: 15 }], ['pulse', { n: 3, r: 9 }]] });      // 칼과 둥근 방패, 막타에 뿔나팔의 울림
S('gamora', { c: ['#7ad88a', '#1a4a2a', '#f4f8ff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['dash', { n: 1, over: 8, w: 2 }], ['cross', { len: 22 }], [['cut', { a: -60, len: 30, w: 2 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#a8f0b4', '#c83a6a', '#ffffff'] }, crit: [['cross', { len: 28, a: 50 }], ['slit', {}]] });      // 그림자처럼 미끄러져 들어가 접는 칼을 엇갈린다
S('puss', { c: ['#ffe08a', '#a85a1a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['stab', { len: 16, w: 2 }], ['flurry', { n: 3, len: 14 }], [['stab', { len: 22, w: 2.2 }], ['feather', { n: 3, d: 0.05, c: ['#f0ece0', '#a89a80', '#ffffff'] }]]],
  aw: { c: ['#fff4c0', '#c8302a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 16 }], ['star', { n: 5 }]] });      // 가는 칼로 톡톡 찌르고, 막타는 깃털을 날리며 길게


S('soro', { c: ['#b8f0c0', '#2f7f56', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['slash', { a: -20 }], ['slash', { a: -20, flip: 1 }], [['claw', { n: 3, r: 12, a: 0 }], ['cut', { a: 0, d: 0.06 }]]],
  aw: { c: ['#e0c8ff', '#4a2a78', '#ffffff'], add: [['cut', { a: 25, len: 30, d: 0.05 }]] }, crit: [['claw', { n: 3, a: 10, r: 13 }], 'slit'] });      // 세 칼: 막타에 줄이 셋
S('bucky', { c: ['#d8dce8', '#3a3a48', '#ffffff'], strike: 'Fist', hit: 'pow',
  hits: [['jab', {}], ['fist', { g: 'fist', gs: 1 }], [['fist', { gs: 1.2, rch: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a6a8a', '#ffffff'], add: [['spark', { n: 4, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 8 }], ['pow', {}]] });      // 쇠팔: 짧게 끊어 치고 막타는 땅이 갈라지게
S('redg', { c: ['#e0443c', '#5a1c1c', '#fff0e8'], strike: 'Fist', snd: 'heavy', body: 'dash', hit: 'pow',
  hits: [['front', {}], ['jab', { gs: 1 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff6a5a', '#7a2a1e', '#ffffff'] }, crit: [['stomp', { s: 1.1 }], ['chip', { n: 6 }]] });      // 배로 밀고 들어가는 사람: 앞차기, 짧은 주먹, 쿵 밟기
S('wolvie', { c: ['#e8eef8', '#c89a1e', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 3, a: -20 }], ['claw', { n: 3, a: 20, flip: 1 }], [['cross', { len: 24, w: 3 }], ['claw', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0b020', '#fff8c0'] }, crit: [['claw', { n: 3, r: 13, a: 0 }], ['slit', {}]] });      // 세 갈래 발톱을 번갈아, 막타는 엇갈려 긋는다
S('mihawk', { c: ['#8a8a9a', '#101018', '#9af0c0'], snd: 'heavy', body: 'still', hit: 'slit',
  hits: [['wide', { r: 13, w: 3 }], ['cut', { a: 0, len: 30, w: 2 }], [['wide', { r: 14, w: 5, a: 0 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#16161e', '#c0ffd8'] }, crit: [['cut', { a: -90, len: 32, w: 3 }], ['crack', {}]] });      // 검은 큰 칼 하나. 움직이지 않고 한 줄이면 된다 (치명타는 수직으로)
S('trunks', { c: ['#d8c8ff', '#6a4ab8', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['slash', { a: -30 }], ['flurry', { n: 4, len: 16 }], [['cross', { len: 26 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'] }, crit: [['cross', { len: 28, a: 30 }], ['blast', { r: 12 }]] });      // 잘게 썰고 나서 꼭 한 방 쏜다
S('himmel', { c: ['#bfe0ff', '#3a6ab8', '#ffffff'], snd: 'blade', hit: [['petal', { n: 3, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]],
  hits: [['slash', { a: -15, r: 11 }], ['stab', { len: 18, w: 2.6 }], [['wide', { r: 13 }], ['petal', { n: 5, d: 0.05, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]]],
  aw: { c: ['#e8f4ff', '#5a8ae0', '#ffffff'] }, crit: [['wide', { r: 14, a: -10 }], ['petal', { n: 7, sp: 1.3 }]] });      // 용사의 검과 꽃잎 (꽃밭을 좋아한 사람)
S('ichigo', { c: ['#f4f0e8', '#22222c', '#7ad8ff'], snd: 'heavy', hit: 'slit',
  hits: [['swing', { g: 'bigsword', gs: 1 }], ['gust', { r: 8 }], [['slash', { r: 14, w: 5, glow: 1 }], ['gust', { r: 10, d: 0.05 }]]],
  aw: { c: ['#3a3a48', '#101018', '#ff5a5a'] }, crit: [['gust', { r: 12, n: 2 }], ['slit', {}]] });      // 제 키만 한 칼을 휘두르고 초승달 칼바람을 띄운다. 각성은 검은 달
S('giyu', { c: ['#9ad0ff', '#2a4a8a', '#ffffff'], snd: 'water', body: 'still', hit: 'drop',
  hits: [['cut', { a: -10, len: 28, w: 2 }], ['slash', { a: 10, r: 12, w: 2.4 }], [['wide', { r: 13, w: 2 }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8e8ff', '#8a2a3a', '#ffffff'] }, crit: [['wide', { r: 14, w: 2.4, a: 0 }], ['ring', { n: 3 }]] });      // 잔잔한 물: 얇고 고요한 줄, 막타는 물 위의 고리
S('rengoku', { c: ['#ffd04a', '#d8401e', '#fff6d0'], snd: 'fire', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 4 }], ['ember', { n: 6, d: 0.05 }]]],
  aw: { c: ['#ffe88a', '#e0601e', '#ffffff'] }, crit: [['spin', { r: 12, n: 1, w: 5 }], ['flame', { n: 6 }]] });      // 불길을 두른 굵은 칼, 막타는 불이 한 바퀴
S('junghyuk', { c: ['#f7c75b', '#16161e', '#fff1b6'], snd: 'blade', body: 'dash', hit: 'shard',
  hits: [['cut', { a: -60, len: 30, w: 2.4 }], ['dash', { n: 1, over: 12 }], [['cross', { len: 28, w: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#2a2a36', '#ffffff'] }, crit: [['cross', { len: 30, a: 70 }], ['shard', { n: 6 }]] });      // 수없이 되풀이한 한 칼: 비스듬히 긋고 꿰뚫고 엇갈린다
S('igris', { c: ['#e0443c', '#5a1c1c', '#ffd0c8'], snd: 'heavy', hit: 'slit',
  hits: [['smash', { g: 'bigsword', gs: 0.9 }], ['wide', { r: 12, w: 3.6 }], [['smash', { g: 'bigsword', gs: 1, h: 15 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#b08aff', '#3a2a5a', '#ffffff'] }, crit: [['smash', { g: 'bigsword', gs: 1.05, h: 16 }], ['crack', {}]] });      // 붉은 기사의 큰 칼을 내리찍는다. 각성하면 그림자 빛
S('hooni', { c: ['#fff8ea', '#3f6fd0', '#ffffff'], strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', {}], ['jab', {}], [['fist', { gs: 1.2, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0443c', '#ffffff'] }, crit: [['fist', { gs: 1.2, rch: 8, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['ring', {}]] });      // 태권도 발차기와 주먹, 막타는 쇠 사람의 파란 주먹
S('batman', { c: ['#9a9aaa', '#16161e', '#f7c75b'], strike: 'Fist', body: 'low', hit: 'smoke',
  hits: [['throw', { g: 'bat', gs: 0.9, h: 4, spin: 1 }], ['fist', {}], [['kick', {}], ['smoke', { n: 4, d: 0.05 }]]],
  aw: { c: ['#7a7a8a', '#0e0e14', '#ffe07a'] }, crit: [['kick', { s: 1.1 }], ['smoke', { n: 6 }]] });      // 박쥐 꼴 표창을 던지고 다가가 치고, 연기 속에서 돌려찬다
S('wonder', { c: ['#f7c75b', '#c8302a', '#ffffff'], snd: 'whip', hit: 'shard',
  hits: [['whip', { amp: 6 }], ['cut', { a: -30, len: 24 }], [['bind', { n: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#2f5fb8', '#ffffff'] }, crit: [['bind', { n: 3, r: 11 }], ['ring', { n: 2 }]] });      // 빛나는 올가미를 휘두르고 칼로 벤다. 막타는 올가미로 감는다
S('gimli', { c: ['#d8dce8', '#8a4a2a', '#ffffff'], snd: 'heavy', hit: 'chip',
  hits: [['axe', { a: -20 }], ['stomp', {}], [['smash', { g: 'axe', gs: 1.1 }], ['chip', { n: 5, d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#c8642a', '#ffffff'] }, crit: [['smash', { g: 'axe', gs: 1.2, h: 16 }], ['crack', {}]] });      // 도끼를 휘두르고 짧은 다리로 쿵, 막타는 도끼를 내리찍는다
S('seongdol', { c: ['#d8c8a0', '#6a5a3a', '#fff8e0'], snd: 'heavy', hit: 'chip',
  hits: [['stomp', {}], ['bash', { g: 'shield', gs: 1 }], [['smash', { g: 'rock', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0e0b8', '#8a6a3a', '#ffffff'] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16 }], ['chip', { n: 6 }]] });      // 돌문 같은 사람: 밟고 밀치고, 막타에 바위를 내린다


S('shanks', { c: ['#ff6a6a', '#5a1018', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['nick', { a: -20 }], ['wide', { r: 12 }], [['wide', { r: 14, w: 4 }], ['ring', { n: 2, d: 0.05, c: ['#e0303a', '#1c1c24', '#ffffff'] }]]],
  aw: { c: ['#ff8a8a', '#1c1c24', '#ffffff'], add: [['pulse', { n: 2, r: 8, d: 0.05 }]] }, crit: [['ring', { n: 3, sp: 1.4 }], ['flash', { n: 3 }]] });      // 한 팔의 휜 칼, 막타에 패기의 고리
S('sasuke', { c: ['#7ac8ff', '#1a3a8a', '#ffffff'], snd: 'zap', hit: 'flash',
  hits: [['zap', { jit: 4, w: 2 }], ['cut', { a: -30, len: 24 }], [['stab', { len: 18, c: ['#a8e0ff', '#1a3a8a', '#ffffff'] }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d0b0ff', '#5a3a8a', '#ffffff'] }, crit: [['zap', { n: 2, jit: 6 }], ['ring', {}]] });      // 손의 번개, 칼, 번개 실은 찌르기
S('yoriichi', { c: ['#ff7a4a', '#7a1010', '#fff0b0'], snd: 'fire', hit: 'ember',
  hits: [['wide', { r: 12, arc: 200 }], ['cut', { a: 0, len: 26, glow: 1 }], [['spin', { r: 11, n: 2, w: 2.6 }], ['ember', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffb070', '#a8201a', '#ffffff'], add: [['star', { n: 3, d: 0.06, c: ['#fff0b0', '#ff8a2a', '#ffffff'] }]] }, crit: [['ring', { n: 3, sp: 1.2, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }], ['star', { n: 5, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }]] });      // 해가 그리는 둥근 칼길, 막타는 해의 고리
S('yuta', { c: ['#ece8f0', '#3a2a5a', '#b8a0ff'], snd: 'dark', hit: 'smoke',
  hits: [['cut', { a: -35, len: 24 }], ['hand', { gs: 1 }], [['grip', { r: 10 }], ['smoke', { n: 4, d: 0.05, c: '#d8d4dc' }]]],
  aw: { c: ['#ffffff', '#5a3a8a', '#9aa0ff'] }, crit: [['grip', { r: 12, n: 3 }], ['ring', { n: 2 }]] });      // 칼 한 번, 등 뒤의 하얀 손이 한 번, 막타는 그 손이 움켜쥔다
S('chahaein', { c: ['#ffd8f0', '#b84a7a', '#ffffff'], snd: 'blade', body: 'spin', hit: [['petal', { n: 2, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]],
  hits: [['nick', { a: -15 }], ['spin', { r: 11, n: 1 }], [['flurry', { n: 4, len: 18 }], ['petal', { n: 5, d: 0.05, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]]],
  aw: { c: ['#fff0f8', '#d8608a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 20 }], ['petal', { n: 7, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]] });      // 검무: 돌며 베고, 막타는 꽃잎 속 찌르기
})();




(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;

HF.glyph('cav_arakh', ['b:1.2', 'M-11 0L-4 0', 'a', 'M-4-.8Q2-1.6 4.6-5.6Q6.6-1 3.6 2.6Q.6 1.4-4 .8Z', 'c:0.5', 'M-2.6-.2Q2-1 4.2-4.4']);
HF.glyph('cav_shoe', ['a', 'M-6-1.6Q-6-3.4-3.6-3.4L1-3.4Q2.6-1.4 5.4-1Q6.6 0 5.8 2L-5.4 2Q-6.4 1-6-1.6Z', 'c:0.6', 'M-5 1.2L5.2 1.2']);


S('gwanggaeto', { c: ['#ffd86a', '#a8582a', '#fffbe8'], snd: 'heavy', body: 'lean', hit: [['chip', { n: 3 }]],
  hits: [['wide', { r: 12, w: 4, a: -15 }], ['stab', { g: 'spear', len: 22 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8402f', '#ffffff'], add: [['ring', { n: 2, d: 0.05 }]] }, crit: [['ring', { n: 2, sp: 1.3 }], ['chip', { n: 6 }]] });      // 넓게 쓸고, 찌르고, 말발굽으로 땅을 넓힌다
S('napoleon', { c: ['#ffcf7a', '#2f4a8a', '#ffffff'], snd: 'gun', body: 'back', hit: 'smoke',
  hits: [['bullet', { w: 2.4, muz: 7.5, len: 15 }], ['cut', { a: -24, len: 22, c: ['#e8ecf4', '#2f4a8a', '#fff'] }], [['bomb', { h: 10 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffe8a0', '#1f2f6a', '#ffffff'], add: [['smoke', { n: 3, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 총, 군도, 막타는 작은 포탄
S('alexander', { c: ['#f2e2a8', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 24, w: 3.4 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 28, w: 3.6 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#fff2b8', '#a8202a', '#ffffff'], add: [['cut', { a: -45, len: 24, d: 0.06 }]] }, crit: [['cut', { a: -45, len: 30, w: 3.4 }], 'crack'] });      // 창끝으로 파고들고, 치명타는 매듭을 베는 한 줄
S('gwakjaeu', { c: ['#ff6a5a', '#8a1c1c', '#fff0e8'], snd: 'blade', body: 'low', hit: [['slit', {}], ['smoke', { n: 2, c: ['#ff9a8a', '#a8302a', '#fff'] }]],
  hits: [['slash', { a: -10, r: 10 }], ['nick', { a: 30, flip: 1 }], [['spin', { r: 13, n: 2 }], ['smoke', { n: 3, c: ['#ff9a8a', '#a8302a', '#fff'], d: 0.06 }]]],
  aw: { c: ['#ff8a6a', '#6a0c14', '#ffffff'], add: [['nick', { a: -40, d: 0.07 }]] }, crit: [['cross', { len: 26 }], 'ring'] });      // 붉은 옷자락이 돌면서 벤다
S('lubu', { c: ['#ff7a3a', '#7a1414', '#ffe8c0'], snd: 'heavy', body: 'pull', hit: [['spark', { n: 4 }]],
  hits: [['axe', { g: 'halberd', r: 13 }], ['stab', { g: 'halberd', len: 24 }], [['wide', { r: 14, w: 4.4 }], ['crack', { d: 0.04 }]]],
  aw: { c: ['#ffa04a', '#5a0a0a', '#ffffff'], s: 1.1 }, crit: [['smash', { g: 'halberd', gs: 1.15 }], 'ring'] });      // 방천화극: 휘두르고, 찌르고, 가장 넓게
S('gangkamchan', { c: ['#8fd8ff', '#1f5a9a', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['cut', { a: -30, len: 24, c: ['#e0f0ff', '#1f5a9a', '#fff'] }], ['water', { w: 4 }], [['wave', { g: 'drop', n: 5 }], ['drop', { n: 5, d: 0.08 }]]],
  aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5a9a', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 8 }], ['drop', { n: 8, sp: 1.3 }]] });      // 칼 한 줄, 물길, 막타는 땅을 타고 쓸려 가는 물
S('ondal', { c: ['#d8c08a', '#5a4a2a', '#fffbe8'], snd: 'wood', hit: [['chip', { n: 3 }]],
  hits: [['swing', { g: 'club', r: 11 }], ['stab', { g: 'spear', len: 20, c: ['#e8dcc0', '#5a4a2a', '#fff'] }], [['smash', { g: 'club' }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffe0a0', '#6a3a1a', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['smash', { g: 'rock', gs: 1.1 }], ['chip', { n: 6 }]] });      // 산에서 쓰던 몽둥이로 서툴지만 세게
S('mulan', { c: ['#ff9a5a', '#3a5aa8', '#ffffff'], snd: 'blade', hit: [['snow', { n: 3 }]],
  hits: [['nick', { a: -15, c: ['#e8ecf4', '#3a5aa8', '#fff'] }], ['arrow', { c: ['#ffb05a', '#c84a1a', '#fff'] }], [['cut', { a: 20, len: 26 }], ['snow', { n: 5, d: 0.08 }]]],
  aw: { c: ['#ffc07a', '#2a3a8a', '#ffffff'], add: [['snow', { n: 3, d: 0.05 }]] }, crit: [['drop', { g: 'snow', n: 4, gs: 1 }], ['snow', { n: 7, sp: 1.3 }]] });      // 칼, 불화살, 막타에 눈이 흩날린다
S('dalma', { c: ['#d8e8ff', '#3a5aa8', '#ffffff'], snd: 'wind', hit: [['shard', { n: 3 }]],
  hits: [['slash', { a: -30, r: 11, g: 'moon' }], ['stab', { g: 'spear', len: 22, c: ['#e8f0ff', '#3a5aa8', '#fff'] }], [['rise', { r: 12 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff6c8', '#4a5ac8', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['wide', { r: 14, g: 'moon' }], ['shard', { n: 6 }]] });      // 반달 꼴 베기, 달빛 창


S('hannibal', { c: ['#bfe6ff', '#3a5ab8', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['claw', { n: 3, a: 15 }], ['zap', { n: 1, jit: 4 }], [['dash', { n: 2 }], ['claw', { n: 3, a: -15, flip: 1, d: 0.05 }]]],
  aw: { c: ['#e0f4ff', '#6a8af0', '#ffffff'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3, jit: 6 }], ['flash', { n: 5 }]] });      // 손톱처럼 세운 손과 파란 번개
S('donquixote', { c: ['#ffe86a', '#4a3a1a', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'slit',
  hits: [['wide', { r: 13, w: 4.6, a: 10 }], ['smash', { g: 'bigsword' }], [['slash', { r: 14, w: 5, a: -25 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#2a1a0a', '#ffffff'], s: 1.12 }, crit: [['wide', { r: 14, w: 5.4 }], ['ring', { n: 2 }]] });      // 이 빠진 칼로 그냥 벤다. 노란 기운
S('taku', { c: ['#f4f4ee', '#2a2a34', '#7ad0ff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#e8e8e0', '#8a8a94', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2 }], ['gust', { r: 8 }], [['dash', { n: 3, over: 8 }], ['drop', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#16161e', '#9ae0ff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['gust', { r: 11, n: 2 }], ['smoke', { n: 5 }]] });      // 흰 그림자처럼 미끄러져 지나간다. 컵의 물 한 방울
S('skat', { c: ['#ff5a4a', '#2a2a34', '#d8f0ff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['swarm', { g: 'bug', n: 5, gs: 0.7 }], ['fist', { gs: 0.6 }], [['fist', { gs: 1.2 }], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a24', '#ffffff'], add: [['swarm', { g: 'bug', n: 3, gs: 0.6, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 개미 떼, 작은 주먹, 갑자기 커진 주먹
S('jjangi', { c: ['#ffd84a', '#d8342c', '#ffffff'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['jab', { gs: 0.7 }], ['kick', { r: 9 }], [['beam', { w: 3, c: ['#ffe86a', '#d8342c', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffe86a', '#2a3aa8', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['beam', { w: 4.6 }], ['star', { n: 5 }]] });      // 작은 주먹, 엉덩이 치기, 액션 가면 빔
S('cassie', { c: ['#c8a0ff', '#5a2a8a', '#ffffff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 0.7, c: ['#d8b8ff', '#5a2a8a', '#fff'] }], ['kick', { r: 10 }], [['stomp', { s: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e0c8ff', '#7a2aa8', '#ffffff'], s: 1.12 }, crit: [['stomp', { s: 1.2 }], ['pow', { n: 5 }]] });      // 작게 치다가 막타에 커져서 밟는다
S('dpool', { c: ['#ff4a4a', '#2a1a1a', '#ffffff'], snd: 'blade', hit: 'slit',
  hits: [['cross', { len: 22, w: 2.2 }], ['bullet', { n: 2, gap: 4 }], [['slash', { a: -30, r: 12 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#1a0a0a', '#ffffff'], add: [['heart', { n: 2, d: 0.07 }]] }, crit: [['cross', { len: 30, w: 3 }], ['pow', { n: 4 }]] });      // 두 칼, 권총 둘, 넓게 한 번
S('walker', { c: ['#e0e4f0', '#2a2a3a', '#a8b0c4'], snd: 'coin', strike: 'Fist', hit: 'spark',
  hits: [['bash', { g: 'shield', gs: 1 }], ['fist', { c: ['#c8ccd8', '#2a2a3a', '#fff'] }], [['bash', { g: 'shield', gs: 1.15, rch: 8 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f2fa', '#1a1a2a', '#c8ccd8'], add: [['spark', { n: 3, d: 0.05 }]] }, crit: [['smash', { g: 'shield', gs: 1.1 }], 'ring'] });      // 모서리 있는 방패로 민다
S('minato', { c: ['#ffe86a', '#2f4fa8', '#ffffff'], snd: 'wind', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'kunai', spin: 0 }], ['nick', { a: 10 }], [['dash', { n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#c8322c', '#ffffff'], add: [['throw', { g: 'kunai', spin: 0, d: 0.04 }]] }, crit: [['dash', { n: 3, over: 10 }], ['flash', { n: 5 }]] });      // 표식 단 칼을 던지고 그 자리로 번쩍
S('maitogai', { c: ['#4aa85a', '#1f4a2a', '#ffb070'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['front', { g: 'foot' }], ['kick', { r: 11 }], [['front', { g: 'foot', gs: 1.15 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#a8201a', '#ffe0c0'], add: [['flame', { n: 2, d: 0.05 }]] }, crit: [['kick', { r: 14, w: 4.6 }], ['pow', { n: 5 }]] });      // 날아 차기, 돌려차기. 각성은 붉은 김
S('buggy', { c: ['#ff5a5a', '#3f8fd8', '#ffffff'], snd: 'pop', hit: 'smoke',
  hits: [['knife', { n: 3, gap: 3 }], ['hand', {}], [['bomb', { h: 10 }], ['blast', { r: 10, d: 0.1 }]]],
  aw: { c: ['#ff7a7a', '#1f5ab8', '#ffffff'], add: [['knife', { n: 1, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 칼 셋, 떨어져 날아가는 손, 막타는 버기 폭탄
S('yoruichi', { c: ['#d8b0ff', '#5a3a8a', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2, c: ['#e8d0ff', '#5a3a8a', '#fff'] }]],
  hits: [['kick', { r: 10 }], ['dash', { n: 2, c: ['#c8a0ff', '#3a2a6a', '#fff'] }], [['palm', { n: 2 }], ['zap', { n: 2, d: 0.04 }]]],
  aw: { c: ['#f0dcff', '#e8862a', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['palm', { n: 3, r: 12 }], ['flash', { n: 5 }]] });      // 발차기와 순보, 막타는 번개 두른 손바닥
S('denji', { c: ['#ff8a3a', '#5a2a1a', '#ffffff'], snd: 'saw', hit: [['spark', { n: 5 }]],
  hits: [['saw', { gs: 0.9 }], ['cut', { a: -40, len: 24 }], [['saw', { gs: 1.15 }], ['spark', { n: 5, d: 0.04 }]]],
  aw: { c: ['#ffa05a', '#3a0a0a', '#ffffff'], s: 1.1 }, crit: [['saw', { gs: 1.2, n: 2 }], ['spark', { n: 8, sp: 1.3 }]] });      // 머리와 팔의 전기톱
S('hani', { c: ['#ff5a5a', '#2a2a3a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['dash', { n: 2, c: ['#ff7a6a', '#8a1c1c', '#fff'] }], ['kick', { r: 10 }], [['stomp', {}], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a2a', '#ffffff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 달려 들어 차고, 마지막 바퀴처럼 구른다
S('rak', { c: ['#6ad86a', '#1f5a2a', '#ffffff'], snd: 'roar', hit: [['chip', { n: 3 }]],
  hits: [['bite', { r: 9, n: 5 }], ['stab', { g: 'spear', len: 22, c: ['#d8e8c8', '#1f5a2a', '#fff'] }], [['flurry', { n: 4 }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#8af08a', '#0f3a1a', '#ffffff'], s: 1.1 }, crit: [['bite', { r: 12, n: 6 }], ['chip', { n: 6 }]] });      // 악어 이빨, 창, 마구 찌르기
S('kiyoung', { c: ['#5a5a6a', '#16161e', '#ffe46a'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['throw', { g: 'cav_shoe', spin: 1, h: 6 }], ['jab', { gs: 0.7, c: ['#f2d6b0', '#8a6a4a', '#fff'] }], [['kick', { r: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#101018', '#fff07a'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['throw', { g: 'cav_shoe', gs: 1.2, spin: 2 }], ['pow', { n: 5 }]] });      // 고무신 한 짝이 날아간다
S('flash', { c: ['#ffe45c', '#c8322c', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 3 }]],
  hits: [['rush', { n: 6, gs: 0.7 }], ['zap', { jit: 5, c: ['#fff6a0', '#c8322c', '#fff'] }], [['dash', { n: 3, c: ['#ff6a4a', '#8a1414', '#fff'] }], ['flash', { n: 4, d: 0.04 }]]],
  aw: { c: ['#fff6a0', '#a81414', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['rush', { n: 8, gs: 0.9 }], ['flash', { n: 6 }]] });      // 보이지 않는 주먹 연타와 붉은 번개
S('woody', { c: ['#f2c84a', '#7a4a2c', '#ffffff'], snd: 'whip', hit: [['star', { n: 2 }]],
  hits: [['whip', { g: 'hoop', amp: 6, w: 1.6 }], ['bind', { n: 2, w: 1 }], [['fist', { gs: 0.8, c: ['#f2d6b0', '#7a4a2c', '#fff'] }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe07a', '#5a2a14', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['bind', { n: 3 }], ['star', { n: 5 }]] });      // 올가미를 던져 감고 주먹
S('donkey', { c: ['#c8c8d0', '#5a5a68', '#ffffff'], snd: 'roar', strike: 'Fist', hit: [['note', { n: 2 }]],
  hits: [['kick', { r: 10, g: 'foot' }], ['bite', { r: 8, n: 4 }], [['stomp', {}], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e0e0e8', '#3a3a48', '#fff6c0'], add: [['note', { n: 2, d: 0.06 }]] }, crit: [['kick', { r: 13, g: 'foot' }], ['pow', { n: 4 }]] });      // 뒷발로 차고, 물고, 떠든다


S('eomer', { c: ['#c8f0a0', '#3f6a3a', '#ffffff'], snd: 'heavy', body: 'lean', hit: [['spark', { n: 3 }]],
  hits: [['stab', { g: 'halberd', len: 24, c: ['#e8f0d8', '#3f6a3a', '#fff'] }], ['wide', { r: 12, a: -10 }], [['stab', { g: 'halberd', len: 28 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#e0ffc0', '#2a5a2a', '#fffbe0'], add: [['pulse', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['ring', { n: 2 }]] });      // 긴 창, 넓게 한 번, 막타에 뿔피리 소리
S('drogo', { c: ['#e8ecf4', '#6a4a30', '#f2cc5c'], snd: 'blade', body: 'pull', hit: 'slit',
  hits: [['swing', { g: 'cav_arakh', r: 11 }], ['rise', { r: 12, w: 3.6 }], [['swing', { g: 'cav_arakh', r: 13, a: 20 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#a8302c', '#f2cc5c'], add: [['spark', { n: 3, c: ['#f2cc5c', '#8a6a1a', '#fff8d8'], d: 0.06 }]] }, crit: [['rise', { r: 14, w: 4.6 }], 'crack'] });      // 초승달 칼을 아래에서 위로. 각성은 방울 소리
S('valkyrie', { c: ['#e8f0ff', '#5a6a9a', '#ffffff'], snd: 'blade', hit: [['feather', { n: 2 }]],
  hits: [['cut', { a: -50, len: 28, w: 3 }], ['slash', { a: 10, r: 11 }], [['cut', { a: -80, len: 30, w: 3.6 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#4a8ad8', '#e0f2ff'], add: [['feather', { n: 2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 3 }], ['feather', { n: 6 }]] });      // 긴 칼, 막타는 하늘에서 내리꽂고 흰 깃털
S('mumen', { c: ['#f4f0e8', '#3a4a44', '#e8862a'], snd: 'coin', strike: 'Fist', hit: 'pow',
  hits: [['jab', { gs: 0.8 }], ['jab', { gs: 0.8, y: -3, c: ['#e8862a', '#5a2a0a', '#fff'] }], [['disc', { g: 'hoop', gs: 1.1 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#26302c', '#ff9a3a'], add: [['star', { n: 1, d: 0.06 }]] }, crit: [['disc', { g: 'hoop', gs: 1.2 }], ['pow', { n: 4 }]] });      // 힘없는 주먹 둘, 막타는 자전거 바퀴
S('iida', { c: ['#e8ecf0', '#3f6fd0', '#7ac8f8'], snd: 'wind', strike: 'Fist', body: 'dash', hit: [['flame', { n: 2, c: ['#9ad8ff', '#3f6fd0', '#fff'] }]],
  hits: [['front', { g: 'foot', c: ['#e8ecf0', '#3f6fd0', '#fff'] }], ['cut', { a: 0, len: 30, w: 2 }], [['dash', { n: 2, over: 10, c: ['#7ac8f8', '#1f4aa8', '#fff'] }], ['flame', { n: 3, c: ['#9ad8ff', '#3f6fd0', '#fff'], d: 0.05 }]]],
  aw: { c: ['#ffffff', '#1f4aa8', '#bfe8ff'], add: [['flame', { n: 2, c: ['#bfe8ff', '#3f6fd0', '#fff'], d: 0.04 }]] }, crit: [['front', { g: 'foot', gs: 1.15 }], ['ring', { n: 2 }]] });      // 엔진 발차기, 자로 그은 한 줄, 파란 불꽃
S('quicksilver', { c: ['#d8dce4', '#5a6a8a', '#bfe4ff'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2, c: ['#e8f0ff', '#5a6a8a', '#fff'] }]],
  hits: [['jab', { gs: 0.7 }], ['rush', { n: 7, sp: 1.4, gs: 0.6 }], [['dash', { n: 3, c: ['#e8ecf4', '#5a6a8a', '#fff'] }], ['bubble', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4fa', '#3a4a6a', '#d8f0ff'], add: [['note', { n: 1, d: 0.06 }]] }, crit: [['rush', { n: 8, sp: 1.6, gs: 0.7 }], ['star', { n: 5 }]] });      // 은빛 주먹이 한꺼번에. 각성은 음표 하나
S('dash', { c: ['#ff5a4a', '#8a1c1c', '#ffe46a'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'pow',
  hits: [['rush', { n: 6, gs: 0.6, sp: 0.8 }], ['front', { g: 'foot', c: ['#3a3a48', '#16161e', '#fff'] }], [['dash', { n: 2, c: ['#ff7a5a', '#8a1c1c', '#fff'] }], ['drop', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#5a0a0a', '#fff07a'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['rush', { n: 8, gs: 0.7 }], ['pow', { n: 5 }]] });      // 작은 주먹 연타, 앞차기, 물을 튀기며 지나간다
S('jessie', { c: ['#c8322c', '#5a0a14', '#f2c84a'], snd: 'note', hit: [['note', { n: 2 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['kick', { r: 10, c: ['#f4f0e8', '#7a4a2c', '#fff'] }], [['whip', { g: 'hoop', amp: -6 }], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e8423a', '#3a0a10', '#ffe07a'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['note', { n: 6 }]] });      // 요들 소리 고리, 박차기, 막타는 올가미
S('grievous', { c: ['#7ac8f8', '#3a3a48', '#e8f8ff'], snd: 'laser', hit: 'slit',
  hits: [['cross', { len: 24, w: 2.4, c: ['#7ae08a', '#2a4a3a', '#efffef'] }], ['spin', { r: 12, n: 2 }], [['spin', { r: 13, n: 4 }], ['cross', { len: 26, a: 60, d: 0.05 }]]],
  aw: { c: ['#9ad8ff', '#2a2a38', '#ffffff'], add: [['nick', { a: 40, d: 0.06, c: ['#7ae08a', '#2a4a3a', '#fff'] }]] }, crit: [['spin', { r: 12, n: 4, w: 2.8 }], ['slit', { n: 3 }]] });      // 초록과 파란 광선검, 네 팔이 돈다
S('kakashi', { c: ['#cfeaff', '#2a3448', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['stab', { g: 'flash', len: 18, w: 3 }], ['throw', { g: 'kunai', spin: 0, c: ['#b8bcc4', '#2a3448', '#fff'] }], [['dash', { n: 1, c: ['#cfeaff', '#2a3448', '#fff'] }], ['bite', { r: 8, n: 4, c: ['#c8a070', '#6a4e34', '#fff'], d: 0.05 }]]],
  aw: { c: ['#e0d0ff', '#4a2a8a', '#ffffff'], add: [['zap', { n: 1, d: 0.04, c: ['#c8a8ff', '#4a2a8a', '#fff'] }]] }, crit: [['stab', { g: 'flash', len: 24, w: 4 }], ['flash', { n: 6 }]] });      // 번개 손 찌르기, 쿠나이, 막타는 닌자견이 문다
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;

S('davinci', { c: ['#e8c890', '#7a5230', '#fff6dc'], snd: 'pop', body: 'float', hit: 'smoke',
  hits: [['bomb', { gs: 0.8 }], ['throw', { g: 'gear', spin: 1, gs: 0.8 }], [['drop', { g: 'bomb', h: 22, gs: 0.9 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffe0a0', '#8a4a20', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['blast', { r: 10 }], 'chip'] });      // 날틀에서 떨어뜨리는 작은 폭탄, 톱니
S('icarus', { c: ['#ffb060', '#c84a1a', '#fff0c8'], snd: 'boom', body: 'dash', strike: 'Fist', hit: 'ember',
  hits: [['blast', { r: 7 }], ['palm', { g: 'palm', n: 2 }], [['blast', { r: 9 }], ['blast', { r: 6, x: 6, d: 0.06 }]]],
  aw: { c: ['#ffd080', '#e0401a', '#ffffff'], add: [['smoke', { n: 3 }]] }, crit: [['blast', { r: 12 }], 'pow'] });      // 손바닥 폭발, 터지고 또 터지기
S('honggildong', { c: ['#c8d8f8', '#2a3a6a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30 }], ['cut', { a: 30 }], [['dash', { n: 2 }], ['slit', { n: 2 }]]],
  aw: { c: ['#e8e0ff', '#4a2a7a', '#ffffff'], add: [['leaf', { n: 3 }]] }, crit: [['cross', { len: 22 }]] });      // 번쩍 베고 사라지는 의적
S('daenerys', { c: ['#ff8a4a', '#a81c1c', '#fff0b0'], snd: 'fire', body: 'float', hit: 'ember',
  hits: [['fire', { gs: 0.9 }], ['fire', { gs: 0.8, y: -3 }], [['fire', { gs: 1.1 }], ['flame', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffc060', '#c8201c', '#ffffff'], s: 1.08 }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a4a', '#a81c1c', '#fff0b0'] }]] });      // 용의 불덩이
S('peterpan', { c: ['#9ae07a', '#2f6a2a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['nick', { a: -35, r: 9 }], ['stab', { len: 14, g: 'knife' }], [['stab', { len: 16, g: 'knife' }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#c8ff9a', '#2f7a3a', '#fff6c0'], add: [['star', { n: 2, c: ['#fff6a0', '#d8a83a', '#ffffff'] }]] }, crit: [['spin', { r: 12, n: 2 }]] });      // 작은 칼과 요정 가루
S('thor', { c: ['#bfe4ff', '#3a5a9a', '#ffffff'], snd: 'zap', body: 'pull', hit: 'flash',
  hits: [['throw', { g: 'hammer', spin: 1, gs: 0.9 }], ['zap', { jit: 4 }], [['smash', { g: 'hammer' }], ['flash', { n: 3, d: 0.06 }]]],
  aw: { c: ['#e8f4ff', '#4a6ad8', '#fff6a0'], add: [['zap', { w: 1, d: 0.05 }]] }, crit: [['smash', { g: 'hammer', gs: 1.15 }], 'crack'] });      // 던지고 돌아오는 망치, 번개
S('jeongpyeonggu', { c: ['#d8b878', '#6a4a2a', '#fff2d0'], snd: 'wood', body: 'float', hit: 'chip',
  hits: [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['throw', { g: 'rock', gs: 0.75, spin: 1 }], [['drop', { g: 'rock', n: 2, gap: 6, gs: 0.85, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#f0d090', '#7a5226', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, h: 28, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], 'crack'] });      // 비거에서 떨어뜨리는 돌
S('seonnyeo', { c: ['#ffc8e0', '#a8507a', '#ffffff'], snd: 'wind', body: 'float', hit: 'petal',
  hits: [['gust', { r: 7 }], ['wide', { r: 11, w: 2.4, a: 20 }], [['gust', { n: 2 }], ['petal', { n: 5 }]]],
  aw: { c: ['#fff0f8', '#c86a9a', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }]] });      // 날개옷 소매의 바람
S('aladdin', { c: ['#ffd870', '#6a3aa8', '#fff8d0'], snd: 'blade', body: 'dash', hit: 'coin',
  hits: [['slash', { a: -30, r: 10, glow: 1 }], ['orb', { r: 3, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], [['spin', { r: 12 }], ['smoke', { n: 3, c: '#c8a8f0' }]]],
  aw: { c: ['#fff0a0', '#8a4ad8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 4, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], 'ring'] });      // 굽은 칼과 지니의 빛
S('earhart', { c: ['#ff5a4a', '#8a1c1c', '#ffe0d0'], snd: 'wind', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', n: 2, gap: 4, gs: 0.85 }], ['nick', { a: 25 }], [['throw', { g: 'feather', n: 3, gap: 4 }], ['feather', { n: 4 }]]],
  aw: { c: ['#ff8a6a', '#a81c1c', '#ffffff'], add: [['gust', { r: 6, d: 0.05 }]] }, crit: [['dash', { n: 3 }]] });      // 붉은 깃털을 쏘고, 깃털 칼로 벤다
S('narae', { c: ['#ff9cc0', '#6a2a5a', '#fff2f8'], snd: 'dark', body: 'dash', hit: 'feather',
  hits: [['dash', { n: 2, w: 2 }], ['throw', { g: 'feather', gs: 0.8, c: ['#5a2a5a', '#2a1230', '#ff9cc0'] }], [['claw', { n: 2 }], ['smoke', { n: 3, c: '#6a2a5a' }]]],
  aw: { c: ['#ffc8dc', '#8a3a7a', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['cross', { len: 20 }]] });      // 그림자로 스쳐 가는 심부름꾼
S('ribawi', { c: ['#dfe6ee', '#3a5a48', '#ffffff'], snd: 'blade', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2 }], ['nick', { a: 20, w: 2.8 }], [['cross', { len: 24 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#2a4a38', '#d8ffe8'], add: [['cut', { a: -10, len: 20, d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }]] });      // 줄을 감고 도는 회전 베기
S('sera', { c: ['#ffe070', '#d8342c', '#ffffff'], snd: 'holy', body: 'float', hit: 'heart',
  hits: [['disc', { g: 'hoop', gs: 0.85 }], ['orb', { r: 3, c: ['#ffb8d8', '#c84a8a', '#ffffff'] }], [['disc', { g: 'hoop', gs: 1 }], ['star', { n: 4 }]]],
  aw: { c: ['#fff4b0', '#3f6fd0', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 8, c: ['#ffe070', '#d8342c', '#ffffff'] }]] });      // 던졌다 돌아오는 머리띠
S('sam', { c: ['#f4f4f8', '#3a4a8a', '#ffffff'], snd: 'wind', body: 'dash', hit: 'feather',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['wide', { r: 12, w: 3, a: -15 }], [['disc', { g: 'shield', gs: 0.9 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#e8f0ff'], add: [['feather', { n: 2, c: ['#f4f4f8', '#3a4a8a', '#ffffff'] }]] }, crit: [['bash', { g: 'shield', gs: 1.1 }], 'pow'] });      // 방패 밀치기와 날개 끝
S('joaquin', { c: ['#a8e8a0', '#2f6a3a', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['swarm', { g: 'bird', n: 3, gs: 0.7 }], ['bullet', { n: 2, gap: 4 }], [['swarm', { g: 'bird', n: 5, gs: 0.75 }], ['spark', { n: 5 }]]],
  aw: { c: ['#d0ffc8', '#c8322c', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 3 }], 'ring'] });      // 작은 정찰기 떼
S('johnny', { c: ['#ffd04a', '#e0501a', '#fffbe0'], snd: 'fire', body: 'float', hit: 'flame',
  hits: [['beam', { w: 4 }], ['fire', { gs: 0.7 }], [['beam', { w: 5 }], ['ember', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#ff6a1a', '#ffffff'], s: 1.1 }, crit: [['pillar', { h: 22, w: 7 }], 'ember'] });      // 손끝에서 뿜는 불줄기
S('vegeta', { c: ['#bfe0ff', '#2f4fa8', '#ffffff'], snd: 'zap', body: 'pull', strike: 'Fist', hit: 'spark',
  hits: [['orb', { r: 3.2 }], ['fist', { c: ['#f4f0e8', '#2f4fa8', '#ffffff'] }], [['beam', { w: 6 }], ['blast', { r: 8, d: 0.07 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });      // 기 알갱이, 주먹, 한 방 빛
S('frieza', { c: ['#e8a0ff', '#6a2a8a', '#ffffff'], snd: 'laser', body: 'still', hit: 'shard',
  hits: [['beam', { w: 1.6 }], ['whip', { w: 2.6, amp: 6, c: ['#f4f0e8', '#7a4fa8', '#ffffff'] }], [['beam', { w: 1.8, n: 2, gap: 3 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ffe070', '#a86a1a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['orb', { r: 4 }], 'blast'] });      // 손가락 끝의 가는 빛, 꼬리 채찍
S('ochako', { c: ['#ffb8cc', '#a8506a', '#ffffff'], snd: 'pop', body: 'float', hit: 'chip',
  hits: [['palm', { g: 'palm', n: 1 }], ['throw', { g: 'rock', gs: 0.8, h: 6 }], [['drop', { g: 'rock', n: 3, gap: 5, gs: 0.75, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#ffd8e4', '#c84a7a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], 'crack'] });      // 손끝으로 띄우고 떨어뜨리기
S('mikasa', { c: ['#e6ecf2', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['wide', { r: 12, w: 3, a: -10 }], ['rise', { r: 11 }], [['dash', { n: 2, w: 2.4 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#ffe8e8'], add: [['cut', { a: 15, len: 18, d: 0.06 }]] }, crit: [['cross', { len: 26 }]] });      // 낮게 파고드는 두 칼
S('hitsugaya', { c: ['#bff0ff', '#2f7ab0', '#ffffff'], snd: 'ice', body: 'float', hit: 'frost',
  hits: [['ice', { gs: 0.9 }], ['slash', { a: -20, r: 10, glow: 1 }], [['spike', { g: 'shard', n: 3, gs: 0.85 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8fbff', '#4a9ad8', '#ffffff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 3, gs: 1.1 }]] });      // 얼음 조각과 칼끝의 서리
S('mustang', { c: ['#ffa040', '#a8301a', '#fff4c8'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['wave', { g: 'flame', n: 4, gs: 0.8 }], ['blast', { r: 7 }], [['wave', { g: 'flame', n: 6, gs: 0.85 }], ['ember', { n: 4 }]]],
  aw: { c: ['#ffd070', '#c8401a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pillar', { h: 20, w: 6 }]] });      // 손가락을 튕기면 땅을 타고 번지는 불
S('pororo', { c: ['#8fc0ff', '#27447a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'snow',
  hits: [['throw', { g: 'snow', gs: 0.8, h: 7 }], ['stomp', { }], [['drop', { g: 'snow', gs: 0.9, h: 20 }], ['snow', { n: 5 }]]],
  aw: { c: ['#c8e0ff', '#3f6fd0', '#fff6a0'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'snow', gs: 1.15, h: 26 }], 'pow'] });      // 눈덩이와 서툰 착지
S('douner', { c: ['#ffe45c', '#a85a2c', '#ffffff'], snd: 'note', body: 'float', hit: 'note',
  hits: [['note', { gs: 0.85 }], ['pulse', { n: 2, r: 6 }], [['note', { n: 3, gap: 4 }], ['star', { n: 3 }]]],
  aw: { c: ['#fff6a0', '#c8322c', '#ffffff'], add: [['note', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });      // 바이올린 음표
S('beru', { c: ['#8fc8ff', '#2a2a40', '#ffffff'], snd: 'roar', body: 'dash', hit: 'slit',
  hits: [['claw', { n: 3, r: 9 }], ['bite', { r: 8 }], [['pulse', { n: 3, r: 8 }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#b8ffb0', '#2a2a40', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['claw', { n: 4, r: 11 }]] });      // 개미 임금의 손톱과 포효
S('superman', { c: ['#ff6a4a', '#2f4fa8', '#fff0e0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'ember',
  hits: [['eyebeam', { w: 3 }], ['fist', { c: ['#2f4fa8', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], ['eyebeam', { w: 2.4, d: 0.06 }]]],
  aw: { c: ['#ffd070', '#2f4fa8', '#ffffff'], add: [['gust', { r: 6 }]] }, crit: [['fist', { gs: 1.2, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], 'ring'] });      // 두 눈의 붉은 빛
S('buzz', { c: ['#ff5a5a', '#7a4fa8', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['beam', { w: 2.2 }], ['palm', { g: 'hand', n: 1, c: ['#f4f0e8', '#3f8a4a', '#ffffff'] }], [['beam', { w: 3, n: 2, gap: 3 }], ['spark', { n: 4 }]]],
  aw: { c: ['#ff9a9a', '#3f8a4a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['beam', { w: 4 }], 'ring'] });      // 손목의 빨간 광선
S('tinker', { c: ['#fff6a0', '#3f8a4a', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['swarm', { g: 'star', n: 4, gs: 0.55 }], ['orb', { r: 2.4 }], [['swarm', { g: 'star', n: 6, gs: 0.6 }], ['star', { n: 5 }]]],
  aw: { c: ['#ffffd8', '#7ac45a', '#ffffff'], add: [['butterfly', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }], 'star'] });      // 반짝이는 가루

S('carol', { c: ['#ffd84a', '#c8322c', '#fffbe0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'star',
  hits: [['fist', { c: ['#ffd84a', '#c8322c', '#ffffff'] }], ['beam', { w: 3.5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], [['beam', { w: 5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], ['star', { n: 4 }]]],
  aw: { c: ['#fff6c8', '#e0a020', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 10, c: ['#ffd84a', '#c8322c', '#ffffff'] }], 'star'] });      // 별빛 주먹, 주먹에서 나가는 빛
S('storm', { c: ['#e8f6ff', '#3a3a58', '#fff6a0'], snd: 'zap', body: 'float', hit: 'flash',
  hits: [['zap', { w: 1.6, jit: 5 }], ['gust', { r: 8, c: ['#bfe4ff', '#3a3a58', '#ffffff'] }], [['zap', { n: 2, w: 1.8 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffffff', '#2a2a48', '#bfe4ff'], add: [['drop', { n: 2 }]] }, crit: [['zap', { n: 3, w: 2.4 }], 'crack'] });      // 손끝의 번개와 바람
S('kara', { c: ['#8ab8ff', '#c8322c', '#ffffff'], snd: 'wind', body: 'dash', strike: 'Fist', hit: 'pow',
  hits: [['dash', { n: 1, w: 3 }], ['fist', { c: ['#2f6fe0', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], ['frost', { n: 3 }]]],
  aw: { c: ['#bfd8ff', '#c8322c', '#ffffff'], add: [['eyebeam', { w: 2, c: ['#ff6a4a', '#a81c1c', '#ffffff'] }]] }, crit: [['fist', { gs: 1.2, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], 'crack'] });      // 곧장 날아든 주먹, 막타에 얼리는 입김
S('marco', { c: ['#4ad8ff', '#1f5aa8', '#f2e05a'], snd: 'fire', body: 'hop', hit: [['ember', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]],
  hits: [['kick', { c: ['#8ae8ff', '#1f5aa8', '#ffffff'] }], ['fire', { gs: 0.75, c: ['#4ad8ff', '#1f5aa8', '#f2e05a'] }], [['kick', { r: 12 }], ['feather', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]]],
  aw: { c: ['#8ae8ff', '#2f7ad8', '#f2e05a'], s: 1.08 }, crit: [['pulse', { n: 2, r: 9 }], 'feather'] });      // 푸른 불꽃 발차기
S('boba', { c: ['#ff9a3a', '#4a6b52', '#fff2c8'], snd: 'gun', body: 'back', hit: 'spark',
  hits: [['bullet', { n: 1, muz: 3 }], ['fire', { gs: 0.65 }], [['throw', { g: 'rocket', gs: 0.8, h: 4 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffc87a', '#2a3a2e', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['throw', { g: 'rocket', gs: 1, h: 4 }], 'blast'] });      // 블래스터, 손목 불, 손목 로켓
S('tatsumaki', { c: ['#7af08a', '#1f6a3a', '#e8ffe8'], snd: 'mind', body: 'still', hit: 'chip',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.7, spin: 1, h: 10 }], [['grip', { r: 11, n: 3 }], ['chip', { n: 5 }]]],
  aw: { c: ['#b8ffc8', '#2f8a48', '#ffffff'], add: [['ring', { n: 1, c: ['#7af08a', '#1f6a3a', '#ffffff'] }]] }, crit: [['spin', { r: 13, n: 3 }], 'chip'] });      // 손가락 하나로 조이고 비튼다
S('hange', { c: ['#e6ecf2', '#6a4a2c', '#ffffff'], snd: 'blade', body: 'dash', hit: [['slit', {}], ['page', { n: 1 }]],
  hits: [['cut', { a: -30, w: 2.4 }], ['whip', { w: 1.2, amp: 4, c: ['#c9d2e4', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.85, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 7, d: 0.1, c: ['#ffb45a', '#c8401a', '#ffffff'] }]]],
  aw: { c: ['#ffffff', '#3f6b42', '#e8ffe8'], add: [['smoke', { n: 2 }]] }, crit: [['spear', { gs: 1, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 10, c: ['#ffb45a', '#c8401a', '#ffffff'] }]] });      // 칼, 줄, 막타에 늦게 터지는 뇌창
S('kaitokid', { c: ['#ffffff', '#c8322c', '#3a6fd0'], snd: 'paper', body: 'float', hit: 'card',
  hits: [['card', { gs: 0.85 }], ['bullet', { n: 1, muz: 1.6, c: ['#ffffff', '#3a6fd0', '#ffffff'] }], [['card', { n: 3, gap: 4 }], ['smoke', { n: 3, c: '#e8e8e8' }]]],
  aw: { c: ['#fff6c8', '#c8322c', '#3a6fd0'], add: [['feather', { n: 2, c: ['#ffffff', '#c8c8c4', '#ffffff'] }]] }, crit: [['card', { n: 4, gap: 3 }], 'smoke'] });      // 카드 총과 연기
S('gohan', { c: ['#f2e05a', '#6a4a9a', '#ffffff'], snd: 'zap', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { c: ['#f0c8a0', '#6a4a9a', '#ffffff'] }], ['kick', { c: ['#c8a8f0', '#4a2f6a', '#ffffff'] }], [['beam', { w: 6 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#e8f8ff', '#9fe8ff', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['beam', { w: 7 }], 'blast'] });      // 도복의 주먹과 발, 막타에 노란 빛줄기
S('ulquiorra', { c: ['#4ad86a', '#0e2a16', '#d8ffe0'], snd: 'dark', body: 'still', hit: 'shard',
  hits: [['beam', { w: 2.6 }], ['jab', { c: ['#eef0ec', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.9 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#9affb0', '#16161e', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['beam', { w: 4.5 }], ['spear', { gs: 1 }]] });      // 손끝의 초록 빛, 막타에 번개 창
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.HITFX || !DS.HITFX.set) return;
var S = DS.HITFX.set, G = DS.HITFX.glyph;

G('mar_oar', ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a', 'M1-1.2L7-2.6Q8.6 0 7 2.6L1 1.2Z', 'c:0.5', 'M2 0L7 0']);
G('mar_jitte', ['b', 'M-12-.8L-6-.8L-6 .8L-12 .8Z', 'a', 'M-6-1L7-.8L7 .8L-6 1Z', 'a:1', 'M-3 0L-3-4L1-4']);
G('mar_spat', ['b', 'M-12-.6L-1-.6L-1 .6L-12 .6Z', 'a', 'M-1-3L6-3.4L6 3.4L-1 3Z', 'b:0.6', 'M1-1.6L5-1.6M1 0L5 0M1 1.6L5 1.6']);
G('mar_same', ['b', 'M-12-1L-5-1L-5 1L-12 1Z', 'c:0.6', 'M-11-1L-10 1M-9-1L-8 1M-7-1L-6 1', 'a', 'M-5-3L5-3.6Q9 0 5 3.6L-5 3Z', 'b:0.5', 'M-3-3L-2-1.6M0-3.2L1-1.8M3-3.4L4-2M-3 3L-2 1.6M0 3.2L1 1.8M3 3.4L4 2']);
G('mar_harp', ['b:0.8', 'M-13 0L3 0', 'a', 'M3-2.6L8 0L3 2.6Z', 'a:0.8', 'M3-2.6L1-4M3 2.6L1 4']);
var W = '#ffffff';



S('yisunsin', { c: ['#cfe0ff', '#1c3566', W], snd: 'heavy', body: 'lean', hit: 'drop', hits: [['cut', { a: -42, len: 26, w: 2.8 }], ['bullet', { muz: 4.5, len: 12 }], [['wide', { r: 13, a: -15 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#e4eeff', '#2f4a9a', '#ffe9a0'], add: [['ring', { n: 2, c: ['#ffe9a0', '#c8962e', W] }]] }, crit: [['bomb', { h: 8 }], ['blast', { r: 9 }]] });      // 판옥선의 포

S('jangbogo', { c: ['#ffd77a', '#7a4a1c', W], snd: 'coin', hit: [['coin', { n: 3 }]], hits: [['nick', { a: -28, r: 9 }], ['coin', { n: 2 }], [['slash', { a: 10, r: 12 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#9a5a1c', W], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], ['coin', { n: 5 }]] });

S('wanggeon', { c: ['#e8c45a', '#2f5a3a', W], snd: 'blade', body: 'dash', hit: 'spark', hits: [['rise', { r: 11, w: 3.6 }], ['stab', { len: 22 }], [['dash', { n: 2 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#ffe080', '#1f6a4a', W], add: [['ring', { n: 2 }]] }, crit: [['wide', { r: 14 }], ['bubble', { n: 5 }]] });

S('anyongbok', { c: ['#7ac4f0', '#1c3a66', W], snd: 'wood', strike: 'Fist', hit: 'drop', hits: [['swing', { g: 'mar_oar', gs: 1 }], ['water', { w: 4 }], [['smash', { g: 'mar_oar', gs: 1.05 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#a8e0ff', '#1c4a8a', W], add: [['water', { w: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7 }], ['bubble', { n: 6 }]] });

S('blackbeard', { c: ['#6a6a78', '#16161e', '#ffb04a'], snd: 'gun', hit: [['smoke', { n: 3 }]], hits: [['slash', { a: -30, w: 4.4, r: 11 }], ['bullet', { muz: 4 }], [['bullet', { n: 2, gap: 4 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#7a6a7a', '#16161e', '#ff6a2a'], add: [['ember', { n: 3 }]] }, crit: [['cross', { len: 26, w: 3 }], ['blast', { r: 9 }]] });

S('haesol', { c: ['#ff7a6a', '#8a1c2a', W], snd: 'water', body: 'lean', hit: 'drop', hits: [['slash', { a: 30, r: 10, w: 3, flip: 1 }], ['water', { w: 3.6, amp: 3 }], [['cross', { len: 24 }], ['bubble', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffa08a', '#a81c2a', '#fff0d8'], add: [['bubble', { n: 3 }]] }, crit: [['wave', { g: 'drop', n: 5, c: ['#8ad8ff', '#1c4a8a', W] }], ['bubble', { n: 6 }]] });



S('nelson', { c: ['#c8a8ff', '#4a2a78', W], snd: 'heavy', body: 'still', hit: 'chip', hits: [['nick', { a: -8, r: 9, w: 2.4 }], ['cut', { a: 82, len: 26, w: 2.2 }], [['drop', { g: 'rock', gs: 0.9, n: 2, gap: 6 }], ['crack', {}]]],
  aw: { c: ['#dcc4ff', '#5a2a9a', W], add: [['ring', { n: 2, c: ['#b08aff', '#3a1c6a', W] }]] }, crit: [['drop', { g: 'rock', gs: 1.1, n: 3 }], ['crack', {}]] });

S('zhenghe', { c: ['#ffb45a', '#c8601e', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]], hits: [['swing', { g: 'staff', gs: 0.9, r: 10 }], ['orb', { r: 3, h: 4, c: ['#bfe8ff', '#3a7ab8', W] }], [['zap', { jit: 5 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffc87a', '#d8601e', '#fff8d0'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3 }], ['ring', {}]] });

S('hook', { c: ['#f0f0f4', '#5a5a68', W], snd: 'wind', hit: [['smoke', { n: 3 }]], hits: [['whip', { amp: 7, w: 3.4 }], ['swing', { g: 'mar_jitte', gs: 1 }], [['bind', { n: 3, w: 1.2 }], ['smash', { g: 'mar_jitte', gs: 1, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#3a3a48', '#d8d8e0'], add: [['smoke', { n: 4 }]] }, crit: [['grip', { r: 10 }], ['smoke', { n: 6 }]] });

S('sindbad', { c: ['#c8f0ff', '#3a7ab8', W], snd: 'ice', hit: 'frost', hits: [['fist', { c: ['#c8f0ff', '#3a7ab8', W] }], ['ice', { n: 2 }], [['spike', { n: 3, g: 'shard' }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8faff', '#2f5aa8', W], add: [['snow', { n: 3 }]] }, crit: [['spike', { n: 5, g: 'shard', gs: 1.1 }], ['snow', { n: 6 }]] });

S('popeye', { c: ['#7ad8ff', '#2f5fb8', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['fist', { gs: 1.05, rch: 4 }], ['jab', { c: ['#c9d2e4', '#4a5468', W] }], [['fist', { gs: 1.1 }], ['beam', { w: 4, d: 0.06 }]]],
  aw: { c: ['#a8e8ff', '#1f4aa8', '#fff0a0'], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 6 }], ['blast', { r: 9 }]] });

S('nupi', { c: ['#f4e4c8', '#2f4aa0', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['jab', { gs: 0.95 }], ['throw', { g: 'ball', gs: 0.9, h: 7, c: ['#5a5a66', '#22222c', W] }], [['fist', { gs: 1.2 }], ['crack', {}]]],
  aw: { c: ['#fff0d8', '#1f3a90', W], add: [['ring', { n: 1 }]] }, crit: [['fist', { gs: 1.2 }], ['pow', { n: 6 }]] });

S('akainu', { c: ['#ff6a2a', '#8a1c1a', '#ffe08a'], snd: 'fire', strike: 'Fist', hit: [['ember', { n: 4 }]], hits: [['fist', { c: ['#ff6a2a', '#5a1a1a', '#ffe08a'], gs: 1 }], ['fire', { gs: 0.9 }], [['palm', { n: 2, r: 9 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ff8a3a', '#6a0f0f', '#fff0a0'], add: [['flame', { n: 2 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a3a', '#8a1c1a', '#ffe08a'] }], ['ember', { n: 6 }]] });

S('koby', { c: ['#ffb0c8', '#2f4aa0', W], body: 'dash', strike: 'Fist', hit: 'pow', hits: [['flurry', { n: 3, len: 14, w: 2 }], ['kick', { r: 10 }], [['dash', { n: 2, w: 2 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#1f3a90', W], add: [['pulse', { n: 1 }]] }, crit: [['fist', { gs: 1.15 }], ['ring', { n: 2 }]] });



S('hunk', { c: ['#7ac45a', '#2f6a2a', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['fist', { c: ['#7ac45a', '#2f6a2a', W] }], [['stomp', { r: 12 }], ['crack', {}]]],
  aw: { c: ['#9ad86a', '#1f5a1f', W], add: [['chip', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}]] });

S('ppopa', { c: ['#ffe45c', '#a8801c', W], snd: 'pop', body: 'hop', hit: [['bubble', { n: 3 }]], hits: [['swing', { g: 'mar_spat', gs: 0.95, r: 10 }], ['orb', { r: 3.2, c: ['#d8f4ff', '#5aa8d8', W] }], [['smash', { g: 'mar_spat', gs: 1 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#fff07a', '#c8901c', W], add: [['bubble', { n: 2 }]] }, crit: [['blast', { r: 8, c: ['#d8f4ff', '#5aa8d8', W] }], ['bubble', { n: 7 }]] });

S('namor', { c: ['#3ad0b8', '#16405a', W], snd: 'water', body: 'float', hit: 'drop', hits: [['stab', { g: 'spear', len: 22, w: 2.6 }], ['flurry', { n: 3, len: 18 }], [['dash', { n: 2 }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#6ae8d0', '#0f4a6a', W], add: [['bubble', { n: 3 }]] }, crit: [['flurry', { n: 5, len: 20 }], ['bubble', { n: 6 }]] });

S('namora', { c: ['#7ae0e8', '#1a6a7a', W], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }], ['bubble', { n: 2 }]], hits: [['water', { w: 4.6, amp: 5 }], ['nick', { a: 20, r: 9 }], [['throw', { g: 'drop', gs: 1, h: 8 }], ['pillar', { h: 18, w: 6, d: 0.06 }]]],
  aw: { c: ['#a8f0f4', '#0f5a6a', W], add: [['bubble', { n: 2 }]] }, crit: [['throw', { g: 'drop', gs: 1.2, h: 11 }], ['bubble', { n: 6 }]] });

S('thing', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], snd: 'heavy', strike: 'Fist', hit: [['chip', { n: 4 }]], hits: [['jab', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1 }], ['fist', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1.1 }], [['bash', { g: 'fist', gs: 1.1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#ff9a3a', '#6a2a0f', '#fff0c0'], add: [['crack', {}]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });

S('alphonse', { c: ['#c9d2e4', '#4a5468', W], snd: 'heavy', strike: 'Fist', hit: 'spark', hits: [['bash', { g: 'fist', gs: 0.95, rch: 3 }], ['spike', { n: 2, g: 'thorn', c: ['#b8a888', '#5a4a3a', W] }], [['fist', { gs: 1.1 }], ['spike', { n: 3, g: 'thorn', c: ['#b8a888', '#5a4a3a', W], d: 0.05 }]]],
  aw: { c: ['#e0e6f4', '#3a4458', '#ffd0a0'], add: [['flash', { n: 2, c: ['#9ad8ff', '#2f6ab8', W] }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 5 }]] });

S('todo', { c: ['#a88ae8', '#2a1c4a', W], snd: 'pop', strike: 'Fist', hit: 'pow', hits: [['pulse', { n: 2, r: 6 }], ['fist', { c: ['#e8b890', '#4a3a6a', W] }], [['fist', { gs: 1.1, c: ['#22222c', '#a82a3a', '#ff6a6a'] }], ['flash', { n: 3, c: ['#22222c', '#d8343c', W] }]]],
  aw: { c: ['#c0a8ff', '#1a0f3a', W], add: [['pulse', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9, c: ['#22222c', '#d8343c', W] }], ['flash', { n: 5, c: ['#22222c', '#d8343c', W] }]] });

S('panda', { c: ['#f4f0e8', '#22222c', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['palm', { g: 'paw', n: 1 }], ['fist', { g: 'paw', gs: 0.9, c: ['#22222c', '#5a5a66', W] }], [['rush', { g: 'paw', n: 4, gs: 0.8 }], ['pow', { n: 3 }]]],
  aw: { c: ['#ffffff', '#16161e', '#ffe0a0'], add: [['ring', { n: 1 }]] }, crit: [['smash', { g: 'paw', gs: 1.15 }], ['crack', {}]] });

S('gildong', { c: ['#d8b070', '#7a4a2c', W], snd: 'wood', strike: 'Fist', hit: [['smoke', { n: 3, c: ['#d8c8a8', '#8a7a5a', W] }]], hits: [['swing', { g: 'broom', gs: 1, a: -10 }], ['swing', { g: 'broom', gs: 1, a: 20, flip: 1 }], [['smash', { g: 'broom', gs: 1.05 }], ['smoke', { n: 4, c: ['#d8c8a8', '#8a7a5a', W] }]]],
  aw: { c: ['#ffe08a', '#8a5a2c', W], add: [['pulse', { n: 1, c: ['#ffe08a', '#8a5a2c', W] }]] }, crit: [['spin', { r: 13 }], ['smoke', { n: 6 }]] });

S('crong', { c: ['#a8f07a', '#1f5a2a', '#f2e08a'], snd: 'pop', body: 'hop', hit: 'star', hits: [['kick', { r: 9, c: ['#a8f07a', '#1f5a2a', '#f2e08a'] }], ['throw', { g: 'rock', gs: 0.7, h: 6 }], [['stomp', { r: 10 }], ['star', { n: 3 }]]],
  aw: { c: ['#b0f07a', '#2f6a2a', '#fff0a0'], add: [['star', { n: 2 }]] }, crit: [['throw', { g: 'rock', gs: 1, h: 10 }], ['chip', { n: 5 }]] });

S('dooly', { c: ['#8fdcff', '#2f6fa8', '#ffe45c'], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe45c', '#c8901c', W] }], 'drop'], hits: [['throw', { g: 'star', gs: 0.8, h: 5, c: ['#ffe45c', '#c8901c', W] }], ['water', { w: 3.6, amp: 4 }], [['orb', { r: 3.4, n: 2, gap: 4 }], ['frost', { n: 3 }]]],
  aw: { c: ['#c0ecff', '#1f5a98', '#fff07a'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'drop', n: 3, gs: 1 }], ['frost', { n: 5 }]] });

S('shrek', { c: ['#c8e05a', '#2a3a0a', W], snd: 'roar', strike: 'Fist', hit: [['leaf', { n: 3, c: ['#8aa83a', '#3a4a1a', W] }]], hits: [['palm', { n: 1, r: 9, c: ['#c8e05a', '#2a3a0a', '#fff8c0'] }], ['pulse', { n: 3, r: 7, c: ['#e8e8a0', '#4a5a1a', W] }], [['stomp', { r: 12 }], ['smoke', { n: 4, c: ['#8a7a4a', '#4a3a1a', W] }]]],
  aw: { c: ['#c0e06a', '#3a4a0f', W], add: [['leaf', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.15 }], ['crack', {}]] });

S('incredible', { c: ['#e0443c', '#22222c', '#ffe45c'], snd: 'heavy', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['fist', { gs: 1.05, c: ['#e0443c', '#22222c', '#ffe45c'] }], ['throw', { g: 'rock', gs: 1, h: 9 }], [['stomp', { r: 13 }], ['crack', {}]]],
  aw: { c: ['#ff6a4a', '#16161e', '#fff07a'], add: [['pow', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['crack', {}]] });

S('chewie', { c: ['#ff7a5a', '#5a3a1c', '#fff0d8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['bullet', { len: 16, w: 3.2, muz: 4, c: ['#ff4a2a', '#7a1a0a', '#fff0d8'] }], ['claw', { n: 2, c: ['#c88a4a', '#5a3a1c', W] }], [['bullet', { n: 2, gap: 5, len: 16, w: 3 }], ['blast', { r: 7 }]]],
  aw: { c: ['#ffa07a', '#6a3a1c', W], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 5 }], ['blast', { r: 9 }]] });



S('kizaru', { c: ['#fff6a0', '#a88a2c', W], snd: 'laser', body: 'dash', hit: [['star', { n: 3, c: ['#fff6a0', '#c8a82c', W] }]], hits: [['kick', { r: 10, c: ['#fff6a0', '#a88a2c', W] }], ['beam', { w: 2.6 }], [['orb', { n: 3, gap: 4, r: 2.6 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffffff', '#c8a82c', '#fff6a0'], add: [['cut', { a: -40, len: 28, w: 2, d: 0.05 }]] }, crit: [['drop', { g: 'star', n: 3, gs: 0.9 }], ['star', { n: 6 }]] });

S('sengoku', { c: ['#f2c84a', '#8a6a1c', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { n: 2, r: 9 }], ['jab', { c: ['#f2c84a', '#8a6a1c', W] }], [['palm', { n: 3, r: 12 }], ['ring', { n: 2 }]]],
  aw: { c: ['#ffe27a', '#a8801c', W], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3, r: 9 }], ['shard', { n: 6 }]] });

S('kisame', { c: ['#8aa0b8', '#1c3a5a', '#d8f6ff'], snd: 'heavy', body: 'pull', hit: 'drop', hits: [['swing', { g: 'mar_same', gs: 1.1, r: 11 }], ['smash', { g: 'mar_same', gs: 1.1 }], [['bite', { r: 9, n: 5, c: ['#5ab4e8', '#1c4a7a', W] }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#a8c4e0', '#16304a', W], add: [['bubble', { n: 3 }]] }, crit: [['bite', { r: 11, n: 6, c: ['#5ab4e8', '#1c4a7a', W] }], ['bubble', { n: 6 }]] });

S('attuma', { c: ['#e8dcc0', '#1a3a4a', '#7ad8e8'], snd: 'heavy', body: 'lean', hit: [['bubble', { n: 2 }], 'chip'], hits: [['wide', { r: 12, w: 4, a: -20 }], ['axe', { r: 11, a: 30 }], [['wide', { r: 13, a: 15, flip: 1 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#f4ecd8', '#0f2a3a', '#a8f0ff'], add: [['bubble', { n: 2 }]] }, crit: [['wave', { g: 'drop', n: 5 }], ['bubble', { n: 6 }]] });

S('blackmanta', { c: ['#ff4a4a', '#22222c', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['whip', { g: 'mar_harp', amp: 3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 2.6 }], [['whip', { g: 'mar_harp', amp: -3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 3.4, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#16161e', W], add: [['ring', { n: 1 }]] }, crit: [['eyebeam', { w: 5 }], ['blast', { r: 8 }]] });

S('captainhook', { c: ['#d8404a', '#5a1a2a', '#e0c8ff'], snd: 'blade', hit: 'slit', hits: [['swing', { g: 'hook', gs: 1, r: 10, c: ['#c9d2e4', '#5a1a2a', W] }], ['bullet', { muz: 3.5, c: ['#e0c8ff', '#7a4aa8', W] }], [['claw', { n: 1, r: 11, w: 3 }], ['smoke', { n: 4, c: ['#c8a8ff', '#5a3a8a', W] }]]],
  aw: { c: ['#ff5a5a', '#4a0f1a', '#fff0a0'], add: [['spark', { n: 2 }]] }, crit: [['bomb', { h: 9 }], ['blast', { r: 9, c: ['#c8a8ff', '#5a3a8a', W] }]] });

S('tsuyu', { c: ['#ff8aa8', '#2a5a3a', W], snd: 'whip', body: 'hop', hit: 'drop', hits: [['whip', { amp: 5, w: 2.6 }], ['front', { c: ['#4a9a5a', '#2a5a3a', W] }], [['whip', { amp: -6, w: 3 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffa8c0', '#1f4a2a', '#d8f6ff'], add: [['bubble', { n: 2 }]] }, crit: [['whip', { amp: 8, w: 3.4 }], ['leaf', { n: 4, c: ['#7ac45a', '#2a5a3a', W] }]] });

S('reiner', { c: ['#f2e8c8', '#8a6a4a', W], snd: 'heavy', strike: 'Fist', body: 'dash', hit: [['chip', { n: 3 }]], hits: [['bash', { g: 'shield', gs: 0.9, rch: 4, c: ['#e8dcc0', '#8a7a5a', W] }], ['fist', { c: ['#f2d6b0', '#8a6a4a', W] }], [['bash', { g: 'shield', gs: 1.1, c: ['#e8dcc0', '#8a7a5a', W] }], ['crack', {}]]],
  aw: { c: ['#ffffff', '#6a5a3a', '#f2e8c8'], add: [['smoke', { n: 2, c: ['#f4f0e8', '#a89a7a', W] }]] }, crit: [['bash', { g: 'shield', gs: 1.2 }], ['crack', {}]] });

S('colossus', { c: ['#d8e0ec', '#5a6474', '#c8102e'], snd: 'coin', strike: 'Fist', hit: 'spark', hits: [['fist', { gs: 1.1, c: ['#d8e0ec', '#5a6474', W] }], ['smash', { g: 'fist', gs: 1, c: ['#d8e0ec', '#5a6474', W] }], [['throw', { g: 'ball', gs: 1, h: 10, c: ['#c8102e', '#f2c84a', W] }], ['pow', { n: 3 }]]],
  aw: { c: ['#f0f4fa', '#4a5464', '#c8102e'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });

S('hagrid', { c: ['#f08ab8', '#6a4a2c', '#ffe0f0'], snd: 'wood', strike: 'Fist', body: 'lean', hit: [['star', { n: 3, c: ['#ffb0d8', '#c8608a', W] }]], hits: [['swing', { g: 'umbrella', gs: 1.05, r: 11 }], ['orb', { r: 2.8, c: ['#ffb0d8', '#c8608a', W] }], [['smash', { g: 'umbrella', gs: 1.1 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffa8d0', '#5a3a1c', W], add: [['coin', { n: 2 }]] }, crit: [['fist', { gs: 1.2, c: ['#e8b090', '#6a4a2c', W] }], ['coin', { n: 5 }]] });
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;
var GOLD = ['#ffe08a', '#a8742a', '#fffbe8'], POI = ['#9af07a', '#2f6a2a', '#eaffd8'], FIRE = ['#ffb048', '#b8402a', '#fff4c8'], ICE = ['#c8f0ff', '#2a5a8a', '#ffffff'];


S('zhaoyun', { c: ['#e4ecff', '#26407e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 22, w: 3.4, glow: 1 }], ['stab', { a: -14, len: 20, w: 3.2, glow: 1 }], [['dash', { n: 3, over: 6 }], ['stab', { len: 26, w: 3.4, d: 0.05 }]]],
  aw: { c: ['#fff6d8', '#5a7ac8', '#ffffff'], add: [['ring', { n: 2, sp: 0.8 }]] }, crit: [['pow', { n: 4 }]] });

S('leonidas', { c: ['#e8c070', '#8a2a24', '#fff6d8'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['stab', { g: 'spear', len: 18, a: 8 }], [['bash', { gs: 0.95, rch: 6 }], ['stab', { len: 22, d: 0.06 }]]],
  aw: { add: [['spark', { n: 3, c: ['#ffe0a0', '#a8202a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });

S('zhangfei', { c: ['#d0d0e0', '#2a2a36', '#ffffff'], snd: 'roar', body: 'pull', hit: 'crack',
  hits: [['whip', { g: 'spear', amp: 5, w: 2.4 }], ['pulse', { n: 2, r: 8 }], [['stab', { len: 24, w: 4 }], ['pulse', { n: 3, r: 9, d: 0.04 }]]],
  aw: { c: ['#f0e0c0', '#3a2a22', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('xiangyu', { c: ['#ff8a6a', '#2a1a24', '#ffe0d0'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['smash', { g: 'halberd', h: 12 }], ['wide', { r: 13, a: 10, w: 4.4 }], [['smash', { g: 'halberd', h: 14, gs: 1.1 }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3 }]] }, crit: [['crack', { n: 6 }]] });

S('achilles', { c: ['#ffe08a', '#a8282e', '#ffffff'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 3, len: 18 }], ['stab', { g: 'spear', a: -8, len: 20 }], [['flurry', { n: 5, len: 20 }], ['star', { n: 2 }]]],
  aw: { c: ['#fff0b0', '#c8282e', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pow', { n: 4 }]] });

S('gwonyul', { c: ['#c8d0e8', '#2f4f8a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 6 }], ['stab', { g: 'spear', len: 18, c: ['#dfe6f0', '#2f4f8a', '#fff'] }], [['drop', { g: 'rock', gs: 1, n: 2, gap: 6 }], ['chip', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#e0443c', '#7a1a1a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });


S('hector', { c: ['#f4f0e4', '#8a7a5a', '#ffffff'], snd: 'boom', body: 'pull', hit: 'crack',
  hits: [['axe', { g: 'halberd', r: 12 }], ['palm', { n: 2, r: 9 }], [['fist', { gs: 0.95, y: 3 }], ['crack', { n: 5 }], ['pulse', { n: 2, r: 10, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#b8a070', '#fff8e0'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 11 }]] });

S('lancelot', { c: ['#a8b8e8', '#1a1d2e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30, w: 3.4, glow: 1 }], ['stab', { g: 'spear', len: 24, w: 2.6 }], [['dash', { n: 2, over: 6 }], ['cut', { a: 20, len: 24 }]]],
  aw: { c: ['#e0e8ff', '#3a2a5a', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('spartacus', { c: ['#d8e8e0', '#3a6a4a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'slit',
  hits: [['cross', { len: 22 }], ['slash', { a: 20, flip: 1 }], [['fist', { gs: 0.95, y: 3, c: ['#f0c8a0', '#8a5a3a', '#fff'] }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3, c: ['#ffd080', '#c84a2a', '#fff'] }]] }, crit: [['pow', { n: 4 }]] });

S('baram', { c: ['#c8f08a', '#315345', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { r: 7 }], ['stab', { g: 'spear', len: 20, c: ['#e0f0d0', '#315345', '#fff'] }], [['cut', { a: 0, len: 28 }], ['leaf', { n: 5 }]]],
  aw: { c: ['#ffe890', '#3a6a3a', '#ffffff'], add: [['petal', { n: 2 }]] }, crit: [['leaf', { n: 6, sp: 1.2 }]] });

S('tanjiru', { c: ['#a8c8f0', '#3a4a6a', '#ffffff'], snd: 'roar', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, a: -20 }], ['cross', { len: 20, a: 30 }], [['dash', { n: 2, over: 8 }], ['claw', { n: 3, a: 10, d: 0.05 }]]],
  aw: { add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('rokki', { c: ['#9ae8a0', '#1f4a2a', '#f7c75b'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['knife', { n: 2, gap: 4 }], ['stab', { g: 'spear', len: 18, c: GOLD }], [['orb', { r: 3, n: 2 }], ['knife', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8ffb0', '#2a5a2a', '#ffe08a'], add: [['smoke', { n: 2 }]] }, crit: [['shard', { n: 5 }]] });

S('akua', { c: ['#ffb05a', '#2f7a5a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['stab', { g: 'trident', len: 22 }], ['water', { w: 4 }], [['stab', { g: 'trident', len: 26 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffd070', '#2f8a6a', '#ffffff'], add: [['bubble', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });

S('mbaku', { c: ['#d8b080', '#3a2d26', '#fff4e0'], snd: 'wood', body: 'pull', hit: 'chip',
  hits: [['swing', { g: 'staff', r: 10 }], ['smash', { g: 'staff', h: 12 }], [['stomp', {}], ['pulse', { n: 2, r: 8 }]]],
  aw: { add: [['snow', { n: 2 }]] }, crit: [['crack', { n: 4 }]] });

S('shuri', { c: ['#a8d8ff', '#3a2a5a', '#ffffff'], snd: 'laser', body: 'back', hit: 'flash',
  hits: [['beam', { w: 3 }], ['palm', { n: 2, r: 8 }], [['blast', { r: 8, y: 3 }], ['flash', { n: 3 }]]],
  aw: { c: ['#d0b8ff', '#22222c', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['ring', { n: 3 }]] });

S('gambit', { c: ['#ff8ad0', '#6a1a4a', '#ffffff'], snd: 'paper', body: 'back', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['swing', { g: 'staff', r: 10, c: ['#c8a070', '#4a2a1a', '#fff'] }], [['card', { n: 3 }], ['blast', { r: 7, y: 3, d: 0.06 }]]],
  aw: { add: [['ember', { n: 2, c: ['#ff8ad0', '#6a1a4a', '#fff'] }]] }, crit: [['blast', { r: 10 }]] });

S('kaido', { c: ['#c8a8ff', '#3a2a5a', '#ffe86a'], snd: 'heavy', body: 'pull', hit: 'flash',
  hits: [['swing', { g: 'club', r: 12 }], ['zap', { n: 2 }], [['smash', { g: 'club', h: 14, gs: 1.1 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffb048', '#5a2a3a', '#ffe86a'], add: [['flame', { n: 2 }]] }, crit: [['crack', { n: 5 }]] });

S('sabo', { c: FIRE, snd: 'fire', strike: 'Fist', body: 'lean', hit: 'ember',
  hits: [['claw', { n: 3, a: -10 }], ['fire', { gs: 1 }], [['fist', { gs: 1.1 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd060', '#2f4fa8', '#fff8d8'], add: [['flame', { n: 2 }]] }, crit: [['blast', { r: 10 }]] });

S('stark', { c: ['#ff9a7a', '#5a1a1a', '#ffffff'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['axe', { g: 'axe', r: 11 }], ['rise', { r: 11, w: 4 }], [['smash', { g: 'axe', h: 13 }], ['crack', { n: 4 }]]],
  aw: { c: ['#ffc070', '#7a2a1a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('byakuya', { c: ['#ffc8e0', '#22222c', '#ffffff'], snd: 'blade', body: 'still', hit: 'petal',
  hits: [['swarm', { g: 'petal', n: 5, gs: 0.8 }], ['cut', { a: -20, len: 24 }], [['swarm', { g: 'petal', n: 7, gs: 0.9 }], ['petal', { n: 5 }]]],
  aw: { add: [['slit', { n: 2 }]] }, crit: [['petal', { n: 8, sp: 1.2 }]] });

S('edward', { c: ['#ff8a6a', '#22222c', '#f7e08a'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip',
  hits: [['jab', { c: ['#dfe6f0', '#5a6478', '#fff'] }], ['spike', { n: 2, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], [['spike', { n: 4, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], ['flash', { n: 3, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]]],
  aw: { add: [['flash', { n: 2, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]] }, crit: [['chip', { n: 6 }]] });

S('erwin', { c: ['#e8f0d0', '#4a6b52', '#ffffff'], snd: 'blade', body: 'dash', hit: ['slit', ['feather', { n: 2, c: ['#f4f0e8', '#4a6b52', '#fff'] }]],
  hits: [['slash', { a: -30 }], ['slash', { a: 30, flip: 1 }], [['dash', { n: 2, over: 6 }], ['cross', { len: 22, d: 0.05 }]]],
  aw: { c: ['#fff0c8', '#4a6b52', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('jinwoo', { c: ['#b08aff', '#14141f', '#ffffff'], snd: 'dark', body: 'dash', hit: [['smoke', { n: 2, gs: 0.8 }]],
  hits: [['nick', { a: -40 }], ['knife', { n: 2, gap: 3, c: ['#d0b8ff', '#22183a', '#fff'] }], [['dash', { n: 3 }], ['cross', { len: 20, d: 0.05 }]]],
  aw: { c: ['#d0b8ff', '#22183a', '#ffffff'], add: [['smoke', { n: 3, c: ['#7a5ad8', '#14141f', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('bam', { c: ['#e8f0ff', '#2a2a3a', '#8ac8ff'], snd: 'mind', body: 'lean', hit: 'shard',
  hits: [['stab', { len: 24, w: 1.6, glow: 1 }], ['pulse', { n: 2, r: 7 }], [['beam', { w: 3 }], ['shard', { n: 3 }]]],
  aw: { c: ['#a8e0ff', '#1a1a2a', '#ffffff'], add: [['petal', { n: 2, c: ['#8ac8ff', '#2a4a8a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('hyunsu', { c: ['#c8a8ff', '#22222c', '#ffffff'], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['claw', { n: 3, a: 20, r: 10 }], ['wide', { r: 12, a: -10 }], [['spin', { r: 13 }], ['feather', { n: 3, c: ['#3a3a48', '#14141f', '#c8a8ff'] }]]],
  aw: { add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('robin', { c: ['#ffd84a', '#c8322c', '#ffffff'], snd: 'wood', body: 'hop', hit: 'pow',
  hits: [['stab', { g: 'staff', len: 20 }], ['kick', {}], [['swing', { g: 'staff', r: 11 }], ['pow', { n: 3 }]]],
  aw: { add: [['star', { n: 2 }]] }, crit: [['pow', { n: 5 }]] });

S('mando', { c: ['#dfe6f0', '#5a6478', '#ffffff'], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['swing', { g: 'spear', r: 11 }], ['bullet', { n: 1 }], [['smash', { g: 'spear', h: 12 }], ['spark', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#c8d0e0', '#5a6478', '#fff'] }]] }, crit: [['spark', { n: 6 }]] });

S('frodo', { c: ['#a8d8ff', '#3f6a3a', '#ffffff'], snd: 'blade', body: 'lean', hit: 'star',
  hits: [['nick', { a: -20, glow: 1 }], ['stab', { g: 'sword', len: 16 }], [['cut', { a: -40, glow: 1 }], ['star', { n: 2 }]]],
  aw: { c: ['#d8f0ff', '#3f6a3a', '#fff8c8'], add: [['ring', { n: 2, c: GOLD }]] }, crit: [['star', { n: 4 }]] });


S('okoye', { c: ['#ff8a6a', '#6e1a1e', '#f7e08a'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['stab', { g: 'spear', len: 24, w: 2.8 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 26 }], ['ring', { n: 2, c: GOLD }]]],
  aw: { add: [['shard', { n: 2, c: ['#b8a8ff', '#4a3a8a', '#fff'] }]] }, crit: [['spark', { n: 5, c: GOLD }]] });

S('oberyn', { c: ['#f0d060', '#7a4a1a', '#ffffff'], snd: 'blade', body: 'spin', hit: ['slit', ['bubble', { n: 2, c: POI }]],
  hits: [['spin', { r: 11, n: 2 }], ['stab', { g: 'spear', len: 22, c: POI }], [['flurry', { n: 3, c: POI }], ['bubble', { n: 3, c: POI }]]],
  aw: { add: [['bubble', { n: 2, c: POI }]] }, crit: [['bubble', { n: 5, c: POI }]] });

S('katakuri', { c: ['#f4f0e8', '#a8323a', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'still', hit: 'smoke',
  hits: [['fist', { gs: 1.1 }], ['stab', { g: 'trident', len: 22, c: ['#c8c8d8', '#3a3a48', '#fff'] }], [['drop', { g: 'fist', gs: 1, n: 2, gap: 6 }], ['smoke', { n: 3 }]]],
  aw: { add: [['ring', { n: 2, c: ['#ff5a5a', '#7a1a1a', '#fff'] }]] }, crit: [['smoke', { n: 5 }]] });

S('maul', { c: ['#ff5a4a', '#5a1010', '#ffe0d8'], snd: 'laser', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2, w: 2.6 }], ['cut', { a: 30, glow: 1 }], [['cross', { len: 24, glow: 1 }], ['spin', { r: 14, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#3a0808', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['slit', { n: 4 }]] });

S('renji', { c: ['#e8e8f0', '#c8322c', '#ffffff'], snd: 'chain', body: 'pull', hit: 'slit',
  hits: [['whip', { g: 'sword', amp: 6, w: 2.2 }], ['cut', { a: -20, len: 24 }], [['chain', { g: 'skull', gs: 0.75, y: 3 }], ['bone', { n: 3 }]]],
  aw: { c: ['#f0e4c8', '#c8322c', '#ffffff'], add: [['bone', { n: 2 }]] }, crit: [['bone', { n: 5 }]] });

S('orm', { c: ['#8ae0f8', '#1e3a6a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['swing', { g: 'trident', r: 11 }], ['water', { w: 3.6, amp: 3 }], [['pillar', { h: 22, w: 6 }], ['bubble', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#2a4a8a', '#ffffff'], add: [['drop', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });

S('endorsi', { c: ['#a8d8ff', '#4a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'star',
  hits: [['front', {}], ['kick', {}], [['dash', { n: 3, over: 6 }], ['star', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#7a5ab8', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['star', { n: 5 }]] });

S('saturn', { c: ['#d8c8ff', '#3a1e5a', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['scythe', { g: 'scythe', r: 11 }], ['pulse', { n: 2, r: 8 }], [['scythe', { g: 'scythe', r: 13, flip: 1 }], ['ring', { n: 2, sp: 0.8 }]]],
  aw: { c: ['#e8d8ff', '#4a2a7a', '#ffffff'], add: [['feather', { n: 2, c: ['#e8d8ff', '#6a4a9a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('polnareff', { c: ['#e8ecf8', '#5a6078', '#c8b8f0'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 4, len: 20, w: 1.6 }], ['stab', { g: 'sword', len: 22, w: 1.6 }], [['rush', { g: 'sword', n: 5, gs: 0.8 }], ['star', { n: 3 }]]],
  aw: { add: [['shard', { n: 2 }]] }, crit: [['star', { n: 5 }]] });

S('nightking', { c: ICE, snd: 'ice', body: 'still', hit: 'frost',
  hits: [['stab', { g: 'spear', len: 22, c: ['#e0f8ff', '#3a5a7a', '#fff'] }], ['ice', {}], [['spike', { g: 'shard', n: 3 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e0f8ff', '#1e2a40', '#5ac8ff'], add: [['snow', { n: 2 }]] }, crit: [['frost', { n: 6 }]] });
})();




(function () { 'use strict'; var S = DS.HITFX && DS.HITFX.set; if (!S) return;
var W = '#ffffff';


S('genghis', { c: ['#cfe0f0', '#3a5a8a', W], snd: 'wind', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['arrow', { n: 2, gap: 3 }], [['gust', { r: 6 }], ['arrow', { n: 2, gap: 3, d: 0.04, y: -3 }]], [['arrow', { n: 3, gap: 3 }], ['gust', { r: 7, d: 0.05 }]]],
  aw: { c: ['#a8d0ff', '#2a4a8a', W], add: [['gust', { r: 5, d: 0.04 }]] }, crit: [['ring', {}], ['feather', { n: 4 }]] });

S('robinhood', { c: ['#a8e080', '#2f6a2a', W], body: 'back', hit: [['leaf', { n: 2 }]],
  hits: [['arrow', { len: 12, wood: '#8a5a2a' }], [['arrow', { len: 12, wood: '#8a5a2a', g: 'leaf', gs: 0.6, y: -3 }], ['leaf', { n: 2, d: 0.05 }]], [['arrow', { len: 14, w: 2 }], ['arrow', { len: 8, d: 0.06, y: -5 }]]],
  aw: { c: ['#d8f0a0', '#3a7a2a', W], add: [['leaf', { n: 2, d: 0.05 }]] }, crit: [['coin', { n: 3 }]] });

S('jangyeongsil', { c: ['#ffb070', '#c84a2a', '#fff0d0'], snd: 'fire', body: 'back', hit: [['ember', { n: 3 }]],
  hits: [['throw', { g: 'rocket', gs: 0.7, h: 4, tr: 1 }], ['throw', { g: 'rocket', gs: 0.7, h: 8, n: 2, gap: 3, tr: 1 }], [['drop', { g: 'rocket', gs: 0.7, n: 3, gap: 5, h: 24 }], ['ember', { n: 4, d: 0.1 }]]],
  aw: { c: ['#ffd890', '#e06a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['blast', { r: 9 }]] });

S('jumong', { c: ['#fff0c0', '#b8862a', W], body: 'back', hit: [['shard', { n: 2 }]],
  hits: [['arrow', { len: 16, w: 2 }], ['arrow', { len: 16, w: 2, y: -3 }], [['dash', { n: 1, over: 14, w: 2 }], ['arrow', { len: 20, d: 0.03 }]]],
  aw: { c: ['#ffe070', '#c08a1a', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });

S('choemuseon', { c: ['#ff9a4a', '#8a3a1a', '#ffe0a0'], snd: 'boom', body: 'back', hit: [['smoke', {}], ['ember', { n: 2 }]],
  hits: [['bomb', { h: 8 }], ['throw', { g: 'flame', gs: 0.8, h: 6 }], [['bomb', { h: 14, n: 2, gap: 4 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffc060', '#a84a1a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['crack', {}]] });

S('yangmanchun', { c: ['#ffc8a0', '#a8322c', W], body: 'still', hit: [['chip', { n: 3 }]],
  hits: [['arrow', { len: 11, w: 1.8, wood: '#5a3a2a' }], ['arrow', { len: 11, w: 1.8, wood: '#5a3a2a', flip: 1 }], [['drop', { g: 'rock', gs: 0.8, h: 24 }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffe0b0', '#c84a2a', W], add: [['chip', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['pow', {}]] });


S('legolas', { c: ['#e0f4d8', '#4a7a5a', W], body: 'rapid', hit: [['leaf', { n: 2, c: ['#c8f0a0', '#4a7a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 2, len: 9 }], ['arrow', { n: 3, gap: 2, len: 9 }], [['cross', { len: 16, w: 2, c: ['#e8f0f0', '#4a6a6a', W] }], ['arrow', { n: 3, gap: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a9a7a', '#e8fff0'], add: [['shard', { n: 2 }]] }, crit: [['ring', {}], ['leaf', { n: 4 }]] });

S('link', { c: ['#9adcff', '#2a6a9a', W], body: 'back', hit: [['cube', { n: 3 }]],
  hits: [['arrow', { g: 'shard', gs: 0.6 }], ['arrow', { len: 12, y: -3 }], [['arrow', { len: 14 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#c8f4ff', '#3a8a6a', W], add: [['cube', { n: 2, d: 0.06 }]] }, crit: [['cube', { n: 5, sp: 1.2 }]] });

S('nol', { c: ['#ff8a5a', '#a83a2a', '#ffe0b0'], snd: 'fire', body: 'back', hit: [['flame', { n: 2 }]],
  hits: [['arrow', { g: 'flame', gs: 0.7 }], ['arrow', { g: 'flame', gs: 0.7, flip: 1, y: -2 }], [['fire', {}], ['ember', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#c8402a', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['blast', { r: 8 }]] });

S('youngi', { c: ['#ffd8a8', '#e8862a', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['eyebeam', { w: 1.8 }], ['pulse', { n: 2, r: 6 }], [['eyebeam', { w: 3 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#d8424a', W], add: [['petal', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });

S('klintu', { c: ['#c8a8f0', '#4a2a78', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11 }], ['arrow', { n: 2, gap: 3 }], [['arrow', { len: 12, g: 'bomb', gs: 0.5 }], ['blast', { r: 7, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#7a2a58', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });

S('kate', { c: ['#e0b0ff', '#6a2a98', W], body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['arrow', { len: 9, w: 1.4 }], ['arrow', { len: 9, w: 1.4, y: -4, g: 'star', gs: 0.6 }], [['arrow', { n: 3, gap: 3, len: 9 }], ['spark', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffd0f0', '#8a3aa8', W], add: [['star', { n: 2 }]] }, crit: [['heart', { n: 3 }]] });

S('cyclops', { c: ['#ff6a5a', '#8a1a2a', '#ffd0c0'], snd: 'laser', body: 'still', hit: 'pow',
  hits: [['beam', { w: 4 }], ['eyebeam', { w: 2 }], [['beam', { w: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff9a6a', '#a8202a', W], add: [['pow', { d: 0.05 }]] }, crit: [['blast', { r: 8 }]] });

S('odysseus', { c: ['#a8f0a0', '#3a6a3a', W], body: 'back', hit: [['smoke', {}]],
  hits: [['orb', { r: 2.6, h: 10 }], ['cut', { a: -30, len: 18, c: ['#d8e0e8', '#5a6a7a', W] }], [['pillar', { h: 22, w: 5 }], ['smoke', { d: 0.06 }]]],
  aw: { c: ['#f0d080', '#8a6a2a', W], add: [['spark', { n: 2 }]] }, crit: [['ring', {}], ['smoke', { n: 3 }]] });

S('williamtell', { c: ['#e8f4ff', '#4a7ac8', W], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 1.8 }], ['thread', { n: 3, fan: 6 }], [['beam', { w: 3, n: 3, gap: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a90e0', '#dfefff'], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });


S('gonan', { c: ['#c8d8ff', '#2a3a8a', W], snd: 'pop', body: 'back', hit: [['star', { n: 2 }]],
  hits: [['knife', { gs: 0.7, h: 2 }], ['knife', { gs: 0.7, h: 2, flip: 1 }], [['throw', { g: 'ball', gs: 0.9, h: 4, spin: 1 }], ['pow', { d: 0.1 }]]],
  aw: { c: ['#ffe080', '#2a3a8a', W], add: [['pow', { d: 0.08 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });

S('yelena', { c: ['#ffe070', '#3a3a48', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.4, jit: 3 }], ['knife', { gs: 0.7 }], [['zap', { w: 2, n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#5a3a6a', W], add: [['spark', { n: 2 }]] }, crit: [['zap', { w: 2.4, n: 3 }]] });

S('usopp', { c: ['#c8f080', '#5a8a2a', W], snd: 'pop', body: 'back', hit: [['leaf', { n: 2, c: ['#a8e070', '#4a7a2a', W] }]],
  hits: [['throw', { g: 'star', gs: 0.6, h: 3 }], ['throw', { g: 'leaf', gs: 0.7, h: 5 }], [['throw', { g: 'bomb', gs: 0.7, h: 8 }], ['smoke', { d: 0.12 }]]],
  aw: { c: ['#ffb060', '#a8502a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['blast', { r: 8 }]] });

S('krillin', { c: ['#ffe8a0', '#e8862a', W], snd: 'saw', body: 'back', hit: 'slit',
  hits: [['disc', { gs: 0.8, h: 4 }], ['orb', { r: 2.6 }], [['disc', { gs: 1, h: -6 }], ['slit', { d: 0.08 }]]],
  aw: { c: ['#fff4c0', '#f0a040', W], add: [['slit', { d: 0.06 }]] }, crit: [['saw', { gs: 0.8 }]] });

S('fern', { c: ['#d0b0ff', '#5a3a9a', W], snd: 'laser', body: 'rapid', hit: [['shard', { n: 2, c: ['#e8d8ff', '#5a3a9a', W] }]],
  hits: [['orb', { r: 2.2, n: 2, gap: 2 }], ['beam', { w: 1.6, n: 2, gap: 3 }], [['orb', { r: 2.6, n: 4, gap: 2 }], ['shard', { n: 3 }]]],
  aw: { c: ['#ffb0d0', '#8a3a7a', W], add: [['star', { n: 1 }]] }, crit: [['ring', {}], ['shard', { n: 5 }]] });

S('nobara', { c: ['#ffb07a', '#a84a2a', W], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['knife', { n: 3, gap: 3, gs: 0.45 }], ['smash', { g: 'hammer', gs: 0.8, h: 10 }], [['knife', { n: 2, gs: 0.5 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a8a', '#5a1a3a', '#ffe0e0'], add: [['flash', { n: 2 }]] }, crit: [['crack', {}], ['blast', { r: 8 }]] });

S('aki', { c: ['#ffd090', '#c86a2a', W], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['bite', { r: 7, dur: 0.12 }], ['cut', { a: -30, len: 22, c: ['#dce4f0', '#3a3a4a', W] }], [['bite', { r: 8, n: 6, dur: 0.12 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#3a3a5a', W], add: [['smoke', { d: 0.06 }]] }, crit: [['claw', { n: 3 }]] });

S('inumaki', { c: ['#e8ecff', '#5a5a98', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2, c: ['#e8ecff', '#5a5a98', W] }]],
  hits: [['pulse', { n: 2, r: 6 }], ['pulse', { n: 3, r: 7 }], [['pulse', { n: 4, r: 8, w: 2 }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe0f0', '#8a4a8a', W], add: [['ring', { d: 0.05 }]] }, crit: [['grip', { r: 9 }]] });

S('khun', { c: ['#a8e8ff', '#2a5ab0', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'cube', gs: 0.7, h: 10 }], ['beam', { w: 2, c: ['#e0f8ff', '#2a5ab0', W] }], [['drop', { g: 'cube', gs: 0.8, h: 22 }], ['zap', { d: 0.08, w: 1.4 }]]],
  aw: { c: ['#d0f4ff', '#3a6ad0', W], add: [['cube', { n: 2 }]] }, crit: [['cube', { n: 4 }]] });

S('huidong', { c: ['#fff0a0', '#e8862a', W], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe060', '#e8862a', W] }]],
  hits: [['throw', { g: 'potion', gs: 0.7, h: 8 }], ['throw', { g: 'candy', gs: 0.7, h: 6 }], [['bite', { r: 6, dur: 0.12 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#e8604a', W], add: [['drop', { n: 2 }]] }, crit: [['bite', { r: 7, n: 8, dur: 0.12 }]] });

S('goni', { c: ['#ff7a6a', '#22222c', W], snd: 'paper', body: 'back', hit: [['card', { n: 2 }]],
  hits: [['card', {}], ['card', { n: 2, gap: 3 }], [['card', { n: 3, gap: 3, spin: 1 }], ['slit', { d: 0.06 }]]],
  aw: { c: ['#ffe080', '#22222c', W], add: [['card', { n: 1 }]] }, crit: [['card', { n: 5, sp: 1.2 }]] });

S('judy', { c: ['#ffb060', '#2f4fa8', W], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'carrot', gs: 0.8, h: 4 }], ['front', { g: 'foot', gs: 0.8, c: ['#c8c8d0', '#5a5a68', W] }], [['throw', { g: 'carrot', gs: 0.9, h: 2 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#ffd090', '#3a6ad0', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });

S('catwoman', { c: ['#d8d0f0', '#2a2238', W], snd: 'whip', body: 'low', hit: 'slit',
  hits: [['whip', { amp: 6 }], ['claw', { n: 3 }], [['whip', { amp: -8 }], ['coin', { n: 2, d: 0.06 }]]],
  aw: { c: ['#b8f0ff', '#2a2238', W], add: [['shard', { n: 2 }]] }, crit: [['claw', { n: 4 }], ['coin', { n: 3 }]] });

S('nick', { c: ['#ffb0a0', '#3f8a4a', W], snd: 'ice', body: 'back', hit: [['frost', { n: 2 }]],
  hits: [['ice', { gs: 0.7 }], ['throw', { g: 'candy', gs: 0.7, h: 4, c: ['#ff6a5a', '#a8302a', W] }], [['ice', { n: 2 }], ['coin', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffd0b0', '#2a5a3a', W], add: [['coin', { n: 1 }]] }, crit: [['frost', { n: 5 }]] });


S('hansolo', { c: ['#ff6a5a', '#a8202a', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['bullet', { muz: 1.2 }], ['fist', { c: ['#eac6a4', '#6a4a30', W] }], [['bullet', { n: 3, dur: 0.2 }], ['smoke', { d: 0.08 }]]],
  aw: { c: ['#ff9a7a', '#7a1a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });

S('sasha', { c: ['#e0c080', '#3e6a3a', W], body: 'back', hit: [['feather', { n: 2, c: ['#e8e0cc', '#6a5a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 3, wood: '#9a6a3a' }], ['knife', { gs: 0.6, h: 2, c: ['#d8dce4', '#4a5a6a', W] }], [['arrow', { n: 3, gap: 3, wood: '#9a6a3a' }], ['leaf', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0d090', '#2e5a2a', W], add: [['leaf', { n: 2 }]] }, crit: [['bite', { r: 6, dur: 0.1 }], ['leaf', { n: 3 }]] });

S('quill', { c: ['#7ad0ff', '#a8342a', W], snd: 'laser', body: 'float', hit: 'spark',
  hits: [['bullet', { n: 2, muz: 0.8 }], ['note', {}], [['bullet', { n: 4 }], ['note', { n: 2, d: 0.05 }]]],
  aw: { c: ['#a8e8ff', '#c84a3a', W], add: [['note', { n: 1, d: 0.05 }]] }, crit: [['star', { n: 4 }]] });

S('rocket', { c: ['#ffa040', '#3a3a48', '#fff0c0'], snd: 'boom', body: 'back', hit: [['smoke', {}]],
  hits: [['bullet', { w: 2.6, muz: 1.4 }], ['bomb', { h: 10 }], [['beam', { w: 5 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#7ad0ff', '#3a3a48', W], add: [['spark', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });

S('greenarrow', { c: ['#9aff7a', '#1e4a26', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11, wood: '#5a4028' }], ['arrow', { g: 'web', gs: 0.7 }], [['arrow', { g: 'fist', gs: 0.8 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#c8ffb0', '#1e4a26', W], add: [['leaf', { n: 2 }]] }, crit: [['web', { gs: 0.9 }]] });

S('akai', { c: ['#e0e8ff', '#4a5a7a', W], snd: 'gun', body: 'still', hit: [['shard', { n: 2, c: ['#e0e8ff', '#4a5a7a', W] }]],
  hits: [['bullet', { len: 16, w: 1.4, muz: 0.6 }], ['bullet', { len: 16, w: 1.4, muz: 0.6, y: -2 }], [['dash', { n: 1, over: 20, w: 1.6 }], ['ring', { d: 0.04 }]]],
  aw: { c: ['#ffffff', '#8a9ab8', '#dfe8ff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['ring', {}], ['shard', { n: 4 }]] });

S('kamo', { c: ['#e83a3a', '#5a0a10', '#ffb0b0'], snd: 'water', body: 'still', hit: [['drop', { n: 3, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]],
  hits: [['orb', { r: 2.2 }], ['arrow', { len: 12, wood: '#c8202a' }], [['beam', { w: 2.4 }], ['drop', { n: 3, d: 0.05, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]]],
  aw: { c: ['#ff5a5a', '#5a0a10', W], add: [['spark', { n: 3, c: ['#ff5a5a', '#5a0a10', '#ffb0b0'] }]] }, crit: [['ring', {}], ['drop', { n: 5, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]] });

S('haewonmaek', { c: ['#e84a4a', '#3a2a5a', '#ffd0d0'], snd: 'dark', body: 'lean', hit: [['page', { n: 2 }]],
  hits: [['whip', { amp: 5, w: 1.6 }], ['page', {}], [['bind', { n: 3 }], ['pulse', { d: 0.06, c: ['#b8a0ff', '#4a3a8a', W] }]]],
  aw: { c: ['#ff6a6a', '#5a3a9a', W], add: [['pulse', { n: 1, c: ['#b8a0ff', '#4a3a8a', W] }]] }, crit: [['grip', { r: 9, c: ['#b8a0ff', '#4a3a8a', W] }]] });

S('tenten', { c: ['#e8e8f0', '#b8607a', W], snd: 'blade', body: 'hop', hit: 'spark',
  hits: [['throw', { g: 'kunai', gs: 0.8 }], ['shuriken', { n: 2 }], [['drop', { g: 'sword', gs: 0.8, n: 3, gap: 5 }], ['spark', { n: 4, d: 0.1 }]]],
  aw: { c: ['#f0e4b0', '#c84a3a', W], add: [['ember', { n: 2, d: 0.1 }]] }, crit: [['drop', { g: 'kunai', gs: 0.7, n: 4, gap: 4 }]] });
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;

S('sunwukong', { c: ['#f7c75b', '#b8322c', '#fff6c8'], snd: 'wood', strike: 'Fist', body: 'spin', hit: 'pow', hits: [['swing', { g: 'staff', gs: 1, r: 11, a: -20 }], ['stab', { g: 'staff', len: 22 }], [['spin', { r: 13, w: 3 }], ['smoke', { n: 3, c: '#fff6e0' }]]], aw: { c: ['#ffe680', '#d83a2a', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['swing', { g: 'staff', gs: 1.15, r: 13, a: 30 }], 'ring'] });

S('seosan', { c: ['#d8b860', '#4a3a1a', '#fffbe8'], snd: 'holy', strike: 'Fist', body: 'still', hit: [['leaf', { n: 3 }]], hits: [['palm', { g: 'palm', n: 2, r: 8 }], ['gust', { r: 8, n: 2 }], [['pulse', { n: 3, r: 9 }], ['leaf', { n: 4, d: 0.05 }]]], aw: { c: ['#fff2c0', '#8a6a2a', '#ffffff'], add: [['pulse', { n: 1, r: 11, d: 0.06 }]] }, crit: [['pulse', { n: 4, r: 11 }], ['leaf', { n: 6, sp: 1.3 }]] });

S('wusong', { c: ['#9ae07a', '#2f6a2a', '#f4ffe8'], strike: 'Fist', body: 'low', hit: 'pow', hits: [['jab', { g: 'hand', gs: 0.8 }], ['palm', { g: 'palm', n: 1 }], [['fist', { g: 'fist', gs: 1.1 }], ['crack', {}]]], aw: { c: ['#ffe680', '#2f6a2a', '#ffffff'], add: [['pulse', { n: 1, r: 8, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['blast', { r: 10 }]] });

S('samyeong', { c: ['#d8b06a', '#5a3a1e', '#fff4d8'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip', hits: [['fist', { g: 'fist', gs: 0.9, rch: 8 }], ['front', { g: 'foot', gs: 0.85 }], [['stomp', { h: 12 }], ['chip', { n: 4 }]]], aw: { c: ['#f0c878', '#7a2a1e', '#ffffff'], add: [['ring', { d: 0.05 }]] }, crit: [['stomp', { h: 14 }], ['crack', {}]] });

S('naruto', { c: ['#ffa030', '#2a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'smoke', hits: [['jab', { g: 'fist', gs: 0.85 }], ['rush', { n: 4, gs: 0.8 }], [['orb', { r: 3.6, c: ['#9ad8ff', '#2a5ab8', '#ffffff'] }], ['blast', { r: 9, c: ['#9ad8ff', '#2a5ab8', '#ffffff'], d: 0.05 }]]], aw: { c: ['#ffd060', '#d84a1a', '#ffffff'], add: [['smoke', { n: 3, c: '#ffffff' }]] }, crit: [['orb', { r: 4.4, c: ['#b8e8ff', '#2a5ab8', '#ffffff'] }], ['blast', { r: 12, c: ['#b8e8ff', '#2a5ab8', '#ffffff'] }]] });

S('brucelee', { c: ['#f5cf3f', '#1e1e1e', '#fffbe0'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'ring', hits: [['front', { g: 'foot', gs: 0.85, rch: 10 }], ['kick', { r: 10, a: -15 }], [['jab', { g: 'fist', gs: 1, rch: 3 }], ['pulse', { n: 2, r: 8, d: 0.04 }]]], aw: { c: ['#ffe24a', '#c8322c', '#ffffff'], add: [['nick', { r: 9, a: 40, d: 0.05 }]] }, crit: [['jab', { gs: 1.2, rch: 3 }], ['ring', { n: 2 }]] });

S('choibaedal', { c: ['#7ae86a', '#1e5a3a', '#e8fff0'], snd: 'zap', strike: 'Fist', body: 'dash', hit: 'flash', hits: [[['fist', { g: 'fist', gs: 0.9 }], ['zap', { n: 1, w: 1.2 }]], ['kick', { r: 11, a: 20 }], [['fist', { g: 'fist', gs: 1.15 }], ['zap', { n: 2, w: 1.4 }]]], aw: { c: ['#a8ff9a', '#c8322c', '#ffffff'], add: [['flash', { n: 3 }]] }, crit: [['fist', { gs: 1.2 }], ['blast', { r: 11 }]] });

S('ali', { c: ['#ffd86a', '#8a5a1a', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { g: 'palm', n: 2, r: 9 }], ['palm', { g: 'palm', n: 1, r: 7, flip: 1, y: -3 }], [['smash', { g: 'palm', gs: 1.1, h: 13 }], ['ring', { d: 0.05 }]]], aw: { c: ['#fff0a0', '#b8862a', '#ffffff'], add: [['pulse', { n: 1, r: 12, d: 0.06 }]] }, crit: [['smash', { g: 'palm', gs: 1.2, h: 14 }], ['pulse', { n: 3, r: 11 }]] });

S('kenshiro', { c: ['#ff8a9a', '#1a0a14', '#ffe0e4'], snd: 'dark', strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.8, rch: 6 }], ['rush', { n: 3, gs: 0.75, sp: 0.7 }], [['fist', { g: 'fist', gs: 1.05 }], ['zap', { n: 2, w: 1.6, d: 0.08, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]]], aw: { c: ['#ff5a6a', '#0a0408', '#ffffff'], add: [['flash', { n: 2, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]] }, crit: [['zap', { n: 3, w: 1.8, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }], ['blast', { r: 10, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]] });

S('bitna', { c: ['#ffe08a', '#b8862a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'float', hit: [['note', { n: 2 }]], hits: [['pulse', { n: 2, r: 7 }], ['palm', { g: 'palm', n: 2, r: 7 }], [['throw', { g: 'bell', gs: 1, h: 6 }], ['pulse', { n: 3, r: 10, d: 0.05 }]]], aw: { c: ['#fff4b0', '#d8a83a', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['throw', { g: 'bell', gs: 1.2, h: 6 }], ['ring', { n: 2 }]] });

S('sanji', { c: ['#ffa040', '#22222c', '#ffe8b0'], snd: 'fire', strike: 'Fist', body: 'spin', hit: 'ember', hits: [['kick', { r: 11, a: -25 }], ['front', { g: 'foot', gs: 0.9, rch: 9 }], [['kick', { r: 12, w: 4, a: 15 }], ['flame', { n: 4 }]]], aw: { c: ['#ff6a2a', '#22222c', '#fff0b0'], add: [['ember', { n: 4 }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['flame', { n: 6, sp: 1.2 }]] });

S('saita', { c: ['#ffe24a', '#c8322c', '#ffffff'], strike: 'Fist', body: 'still', hit: 'pow', hits: [['fist', { g: 'fist', gs: 0.8, rch: 4 }], ['fist', { g: 'fist', gs: 0.8, rch: 4, y: 3 }], [['fist', { g: 'fist', gs: 1.15, rch: 6 }], ['gust', { r: 9, n: 1, d: 0.04 }]]], aw: { c: ['#fff06a', '#d82a2a', '#ffffff'], add: [['gust', { r: 10, n: 2, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 7 }], ['blast', { r: 13 }]] });

S('shangchi', { c: ['#7ad8ff', '#1e3a8a', '#f0fbff'], snd: 'coin', strike: 'Fist', body: 'spin', hit: 'ring', hits: [['throw', { g: 'hoop', gs: 0.9, n: 2, h: 4, spin: 1 }], ['swing', { g: 'hoop', gs: 0.9, r: 10, a: 20 }], [['spin', { r: 12, w: 2.6 }], ['ring', { n: 2, d: 0.05 }]]], aw: { c: ['#ffd86a', '#1e3a8a', '#ffffff'], add: [['throw', { g: 'hoop', gs: 0.8, d: 0.06 }]] }, crit: [['spin', { r: 14, w: 3 }], ['pulse', { n: 3, r: 10 }]] });

S('beast', { c: ['#6a8ae8', '#1e2a6a', '#e0e8ff'], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['claw', { n: 2, r: 9, a: -20 }], ['kick', { r: 11, a: -60 }], [['smash', { g: 'paw', gs: 1.05, h: 12 }], ['page', { n: 2, d: 0.05 }]]], aw: { c: ['#8aa8ff', '#3a2a8a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['smash', { g: 'paw', gs: 1.2, h: 14 }], ['page', { n: 4 }]] });

S('kurt', { c: ['#9a6ad8', '#2a1a3a', '#efe0ff'], snd: 'dark', strike: 'Fist', body: 'dash', hit: [['smoke', { n: 3, c: '#c8b0e8' }]], hits: [['dash', { n: 1, w: 2.4 }], ['kick', { r: 10, a: 40 }], [['dash', { n: 3, gap: 0.04 }], ['smoke', { n: 5, c: '#c8b0e8' }]]], aw: { c: ['#c08aff', '#3a1a5a', '#ffffff'], add: [['smoke', { n: 2, c: '#e0d0ff' }]] }, crit: [['dash', { n: 3, w: 3 }], ['blast', { r: 9 }]] });

S('allmight', { c: ['#3a6ad8', '#c8322c', '#ffe066'], snd: 'wind', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['gust', { r: 9, n: 1 }], ['fist', { g: 'fist', gs: 1, rch: 10 }], [['fist', { g: 'fist', gs: 1.15, rch: 10 }], ['blast', { r: 11, d: 0.04 }]]], aw: { c: ['#5a8aff', '#d82a2a', '#ffffff'], add: [['gust', { r: 11, n: 2, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 12 }], ['blast', { r: 13 }]] });

S('jotaro', { c: ['#a88ae8', '#2a2a5a', '#ffffff'], strike: 'Fist', body: 'still', hit: 'pow', hits: [['rush', { n: 5, gs: 0.85, sp: 1 }], ['rush', { n: 4, gs: 0.85, sp: 1.2, y: -3 }], [['fist', { g: 'fist', gs: 1.15, rch: 9 }], ['ring', { d: 0.04 }]]], aw: { c: ['#c8a8ff', '#2a2a5a', '#ffe680'], add: [['flash', { n: 2 }]] }, crit: [['fist', { gs: 1.2, rch: 10 }], ['pulse', { n: 2, r: 10 }]] });

S('rocklee', { c: ['#3fbf4a', '#e8862a', '#f0fff0'], snd: 'wind', strike: 'Fist', body: 'hop', hit: [['leaf', { n: 3 }]], hits: [['front', { g: 'foot', gs: 0.9, rch: 10, y: 3 }], ['kick', { r: 10, a: 30, flip: 1 }], [['rise', { r: 12, w: 4 }], ['leaf', { n: 4, d: 0.04 }]]], aw: { c: ['#7aff7a', '#d83a2a', '#ffffff'], add: [['flame', { n: 3 }]] }, crit: [['rise', { r: 13, w: 4.4 }], ['pow', { n: 5 }]] });

S('akaza', { c: ['#ff7ac8', '#2a3aa8', '#e8f8ff'], snd: 'ice', strike: 'Fist', body: 'low', hit: [['snow', { n: 3 }]], hits: [['rush', { n: 3, gs: 0.8, sp: 0.8 }], ['kick', { r: 11, a: -30 }], [['fist', { g: 'fist', gs: 1.05 }], ['snow', { n: 5, d: 0.04 }]]], aw: { c: ['#9ad8ff', '#2a3aa8', '#ffffff'], add: [['frost', { n: 3 }]] }, crit: [['fist', { gs: 1.2 }], ['snow', { n: 7, sp: 1.3 }]] });

S('nezuko', { c: ['#ff6aa0', '#6a1a3a', '#ffe0ec'], snd: 'fire', strike: 'Fist', body: 'hop', hit: [['petal', { n: 3, c: ['#ff9ac0', '#c83a70', '#fff'] }]], hits: [['front', { g: 'foot', gs: 0.8, rch: 8 }], ['kick', { r: 10, a: 50 }], [['kick', { r: 12, w: 4, a: -10 }], ['flame', { n: 4, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]]], aw: { c: ['#ff8ab8', '#8a1a4a', '#ffffff'], add: [['ember', { n: 3, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['flame', { n: 6, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]] });

S('yor', { c: ['#d8303a', '#1e1e26', '#ffd8dc'], snd: 'blade', strike: 'Pike', body: 'dash', hit: 'slit', hits: [['stab', { g: 'kunai', len: 18, w: 1.6, a: -10 }], ['stab', { g: 'kunai', len: 18, w: 1.6, a: 15, y: -3 }], [['cross', { len: 22, w: 1.6 }], ['petal', { n: 4, c: ['#e8303a', '#8a1a24', '#fff'], d: 0.05 }]]], aw: { c: ['#ff4a5a', '#2a0a14', '#ffffff'], add: [['petal', { n: 2, c: ['#e8303a', '#8a1a24', '#fff'] }]] }, crit: [['cross', { len: 26, w: 2 }], ['petal', { n: 6, c: ['#e8303a', '#8a1a24', '#fff'] }]] });

S('mori', { c: ['#ff9a3a', '#5a3a26', '#fff2e0'], snd: 'wind', strike: 'Fist', body: 'spin', hit: 'pow', hits: [['spin', { r: 11, w: 2.4, n: 1 }], ['front', { g: 'foot', gs: 0.85, rch: 9 }], [['kick', { r: 12, w: 4, a: -45 }], ['gust', { r: 8, n: 1, d: 0.04 }]]], aw: { c: ['#ffd06a', '#c8322c', '#ffffff'], add: [['swing', { g: 'staff', gs: 0.9, r: 11, d: 0.05 }]] }, crit: [['kick', { r: 13, w: 4.4, a: -50 }], ['ring', { n: 2 }]] });

S('hyungseok', { c: ['#b8c4e0', '#1a1a2a', '#ffffff'], strike: 'Fist', body: 'lean', hit: [['shard', { n: 3 }]], hits: [['jab', { g: 'fist', gs: 0.85, rch: 7, y: -2 }], ['jab', { g: 'foot', gs: 0.85, rch: 7, y: 3 }], [['fist', { g: 'fist', gs: 1.05 }], ['shard', { n: 5, d: 0.04 }]]], aw: { c: ['#ffffff', '#3a3a5a', '#c8e0ff'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 7, sp: 1.3 }]] });

S('ttochi', { c: ['#ff9db8', '#8a5a3a', '#fff0f4'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['feather', { n: 3, c: ['#ffc0d0', '#c86a8a', '#fff'] }]], hits: [['front', { g: 'foot', gs: 1, rch: 12 }], ['stab', { len: 14, w: 2.4, c: ['#f2c84a', '#8a6a1a', '#fff'] }], [['kick', { r: 12, a: 20 }], ['feather', { n: 5, c: ['#ffc0d0', '#c86a8a', '#fff'] }]]], aw: { c: ['#ffc0d8', '#c8322c', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['feather', { n: 7, c: ['#ffc0d0', '#c86a8a', '#fff'] }]] });

S('po', { c: ['#f4f4ee', '#22222c', '#ffe680'], snd: 'rubber', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['bash', { g: 'palm', gs: 1, rch: 6 }], ['palm', { g: 'palm', n: 2, r: 8 }], [['jab', { g: 'hand', gs: 1, rch: 3 }], ['pulse', { n: 3, r: 10, c: ['#ffe680', '#b8862a', '#fff'], d: 0.06 }]]], aw: { c: ['#ffffff', '#22222c', '#ffd040'], add: [['ring', { c: ['#ffe680', '#b8862a', '#fff'] }]] }, crit: [['jab', { g: 'hand', gs: 1.2, rch: 3 }], ['blast', { r: 12, c: ['#ffe680', '#b8862a', '#fff'] }]] });

S('tailung', { c: ['#b8c4e8', '#4a2a8a', '#ffffff'], snd: 'roar', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 2 }]], hits: [['claw', { n: 3, r: 8, a: 30 }], ['stab', { g: 'hand', len: 14, w: 2 }], [['flurry', { n: 3, len: 14 }], ['flash', { n: 3, d: 0.05 }]]], aw: { c: ['#e8eeff', '#8a5ad8', '#ffffff'], add: [['flash', { n: 2, c: ['#8fd0ff', '#2a5ab8', '#fff'] }]] }, crit: [['flurry', { n: 4, len: 16 }], ['zap', { n: 2 }]] });

S('elasti', { c: ['#e8383a', '#22222c', '#ffe0e0'], snd: 'rubber', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['whip', { g: 'hand', gs: 0.9, w: 2.6, amp: 6 }], ['whip', { g: 'foot', gs: 0.9, w: 2.6, amp: -6, y: 3 }], [['swing', { g: 'fist', gs: 1, r: 13, w: 3 }], ['ring', { d: 0.04 }]]], aw: { c: ['#ff5a5a', '#22222c', '#ffffff'], add: [['whip', { g: 'hand', gs: 0.8, amp: 9, d: 0.05 }]] }, crit: [['swing', { g: 'fist', gs: 1.15, r: 14 }], ['pow', { n: 6 }]] });

S('sakura', { c: ['#f29bb8', '#2e2e38', '#7fe0a0'], snd: 'heavy', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['jab', { g: 'fist', gs: 0.85, rch: 6, c: ['#f29bb8', '#2e2e38', '#fff'] }], ['fist', { g: 'fist', gs: 0.95, c: ['#7fe0a0', '#2e2e38', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['crack', { d: 0.04 }]]], aw: { c: ['#f29bb8', '#6a2a9a', '#c8a0ff'], add: [['shard', { n: 2, c: ['#c8a0ff', '#6a2a9a', '#fff'] }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}], ['chip', { n: 5 }]] });

S('neji', { c: ['#8acaff', '#1e3a7a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'still', hit: [['spark', { n: 3, c: ['#a8d8ff', '#3a3a46', '#fff'] }]], hits: [['stab', { g: 'palm', len: 14, w: 2 }], ['stab', { g: 'palm', len: 14, w: 2, flip: 1, y: 3 }], [['spin', { r: 12, w: 2.4, n: 2 }], ['pulse', { n: 2, r: 9, d: 0.05 }]]], aw: { c: ['#d0ecff', '#2a4a8a', '#ffffff'], add: [['spark', { n: 4 }]] }, crit: [['spin', { r: 14, w: 3, n: 2 }], ['pulse', { n: 4, r: 11 }]] });

S('tigress', { c: ['#ffa040', '#7a1a28', '#fff2d8'], snd: 'roar', strike: 'Fist', body: 'low', hit: 'pow', hits: [['fist', { g: 'paw', gs: 0.9, rch: 8 }], ['fist', { g: 'paw', gs: 0.9, rch: 8, flip: 1, y: 3 }], [['claw', { n: 3, r: 11, w: 2.6, a: 60 }], ['chip', { n: 4, d: 0.05 }]]], aw: { c: ['#ffc040', '#d8a020', '#ffffff'], add: [['claw', { n: 3, r: 8, a: 70, d: 0.05, c: ['#ffd070', '#b86a1a', '#fff'] }]] }, crit: [['claw', { n: 3, r: 13, w: 3, a: 60 }], ['crack', {}]] });

S('shifu', { c: ['#e8f0ff', '#5a2a1e', '#ffffff'], snd: 'wood', strike: 'Fist', body: 'hop', hit: [['ring', { n: 1 }]], s: 0.9, hits: [['front', { g: 'foot', gs: 0.7, rch: 7, y: -4 }], ['kick', { r: 9, a: -40, w: 2.6 }], [['stab', { g: 'staff', len: 16, w: 2 }], ['ring', { n: 2, d: 0.05 }]]], aw: { c: ['#ffffff', '#b8562a', '#e8f0ff'], add: [['pulse', { n: 1, r: 10, d: 0.06 }]] }, crit: [['stab', { g: 'staff', len: 20, w: 2.4 }], ['pulse', { n: 3, r: 10 }]] });

S('tien', { c: ['#ffe060', '#24603a', '#ffffff'], strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.85, rch: 7, c: ['#f2d6b0', '#24603a', '#fff'] }], ['kick', { r: 10, a: 10, c: ['#3a8a4a', '#1a3a24', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['crack', { d: 0.06 }]]], aw: { c: ['#fff090', '#24603a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['crack', {}], ['chip', { n: 4 }]] });

S('widow', { c: ['#6ad0ff', '#1e1e26', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'low', hit: [['flash', { n: 2, c: ['#6ad0ff', '#1e3a6a', '#fff'] }]], hits: [['kick', { r: 10, a: 70, flip: 1, c: ['#c8402a', '#1e1e26', '#fff'] }], ['zap', { n: 1, w: 1.4 }], [['kick', { r: 12, w: 3.6, a: -20, c: ['#c8402a', '#1e1e26', '#fff'] }], ['zap', { n: 2, w: 1.6, d: 0.04 }]]], aw: { c: ['#9ae4ff', '#c8402a', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['zap', { n: 3, w: 1.8 }], ['pow', { n: 5 }]] });

S('ran', { c: ['#ffffff', '#ff6a8a', '#ffe0e8'], strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.9, rch: 9, c: ['#ffffff', '#2a2230', '#ffe0e8'] }], ['kick', { r: 11, a: -20 }], [['kick', { r: 12, w: 4, a: -70 }], ['star', { n: 3, c: ['#ff8aa0', '#c83a5a', '#fff'], d: 0.04 }]]], aw: { c: ['#ffd0dc', '#d83a6a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['fist', { gs: 1.2, rch: 10 }], ['blast', { r: 11 }]] });

S('garou', { c: ['#6ab8ff', '#24242c', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['swing', { g: 'hand', gs: 0.85, r: 10, arc: 180, a: 30 }], ['jab', { g: 'fist', gs: 0.85, rch: 8 }], [['fist', { g: 'fist', gs: 1.05 }], ['chip', { n: 4, d: 0.05 }], ['crack', { d: 0.07 }]]], aw: { c: ['#8ad0ff', '#8a1a24', '#ffffff'], add: [['swing', { g: 'hand', gs: 0.8, r: 9, arc: 180, a: -30, flip: 1, d: 0.05 }]] }, crit: [['swing', { g: 'hand', gs: 1, r: 13, arc: 200 }], ['crack', {}]] });

S('daewi', { c: ['#5ac8e8', '#2a4a8a', '#ffffff'], snd: 'water', strike: 'Fist', body: 'lean', hit: [['drop', { n: 3 }]], hits: [['water', { w: 3.4, amp: 4 }], ['fist', { g: 'fist', gs: 0.95, rch: 8, c: ['#e8c4a0', '#2a4a8a', '#fff'] }], [['fist', { g: 'fist', gs: 1.1, rch: 8 }], ['drop', { n: 5, d: 0.04 }]]], aw: { c: ['#8ae4ff', '#1a5a8a', '#ffffff'], add: [['bubble', { n: 3 }]] }, crit: [['fist', { g: 'fist', gs: 1.2, rch: 8 }], ['drop', { n: 7, sp: 1.3 }]] });

S('gyomei', { c: ['#a8a8b0', '#3a3a30', '#ffffff'], snd: 'chain', strike: 'Fist', body: 'still', hit: 'chip', s: 1.08, hits: [['chain', { g: 'ball', gs: 1, w: 1.6 }], ['swing', { g: 'axe', gs: 0.95, r: 11, a: -20 }], [['smash', { g: 'ball', gs: 1.1, h: 13 }], ['chip', { n: 5, d: 0.05 }]]], aw: { c: ['#ff8a5a', '#5a2a1a', '#ffe0c0'], add: [['ember', { n: 3 }]] }, crit: [['smash', { g: 'ball', gs: 1.2, h: 14 }], ['crack', {}], ['chip', { n: 6 }]] });
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;

G('mon_needle', ['b:0.8', 'M-7 0L-4 0', 'a', 'M-4-.7L6.4 0L-4 .7Z', 'c:0.4', 'M-3 0L4 0']);      // 침: 가늘고 긴 바늘과 손잡이
G('mon_lamp', ['b:1', 'M-9 0L-3 0', 'b', 'M-3-4.4L3-4.4L2.4-3.4L-2.4-3.4Z', 'a', 'M-2.6-3.4L2.6-3.4L3.2 2.6L-3.2 2.6Z', 'c', 'M-1-2L1-2L1.2 1.2L-1.2 1.2Z', 'b', 'M-3.6 2.6L3.6 2.6L3.6 3.8L-3.6 3.8Z']);      // 손등불: 자루 끝에 매단 유리 등
G('mon_cup', ['b', 'M-3.4-3L3.4-3L2.8 3.6L-2.8 3.6Z', 'a', 'M-3-3.6L3-3.6L3-2.4L-3-2.4Z', 'b:1', 'M3.2-1.6Q6-1.4 5.4 1Q5 2.6 3 2.2']);      // 나무 술잔: 둥근 손잡이
G('mon_syringe', ['b:1.2', 'M-10 0L-5 0', 'c', 'M-5-2.2L2-2.2L2 2.2L-5 2.2Z', 'a', 'M-4-1.4L1-1.4L1 1.4L-4 1.4Z', 'b', 'M2-1L4-1L4 1L2 1Z', 'b:0.6', 'M4 0L7 0']);      // 주사기 꼴 지팡이 끝
G('mon_peanut', ['a', 'M-4.6 0Q-4.6-2.6-2.4-2.6Q-.6-2.6 0-1.4Q.6-2.6 2.4-2.6Q4.6-2.6 4.6 0Q4.6 2.6 2.4 2.6Q.6 2.6 0 1.4Q-.6 2.6-2.4 2.6Q-4.6 2.6-4.6 0Z', 'b:0.4', 'M-3-1L-2 1M2-1L3 1']);      // 땅콩 꼬투리
G('mon_bag', ['b', 'M-1.6-5L1.6-5L1.6-3.6L-1.6-3.6Z', 'a', 'M-5-3.6L5-3.6L5 3.6L-5 3.6Z', 'c', 'M-.6-2.4L.6-2.4L.6 2.4L-.6 2.4ZM-2.4-.6L2.4-.6L2.4 .6L-2.4 .6Z']);      // 의사 가방: 손잡이와 십자 대신 흰 띠 둘


S('heojun', { c: ['#a6eab4', '#2f7a52', '#ffffff'], snd: 'wood', body: 'back', hit: [['leaf', { n: 3 }]],
  hits: [['throw', { g: 'leaf', gs: 0.9, spin: 8, h: 4 }], ['throw', { g: 'mon_needle', gs: 0.8, n: 2, gap: 4, h: 1 }], [['palm', { n: 2 }], ['leaf', { n: 5, d: 0.05 }]]],
  aw: { c: ['#fff0a8', '#2f7a52', '#ffffff'], add: [['page', { n: 2, d: 0.05 }]] }, crit: [['page', { n: 4 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 약초 잎과 침, 막타는 손바닥으로 기운을 민다
S('nightingale', { c: ['#ffe39a', '#9a5a22', '#fffbe8'], snd: 'holy', body: 'lean', hit: 'ember',
  hits: [['swing', { g: 'mon_lamp', gs: 0.9, r: 9 }], ['orb', { r: 3 }], [['swing', { g: 'mon_lamp', gs: 1, r: 11, flip: 1 }], ['ember', { n: 5, d: 0.04 }]]],
  aw: { add: [['ring', { n: 1, c: ['#fff0b0', '#9a5a22', '#fff'] }]] }, crit: [['pillar', { h: 18, w: 5 }], 'ember'] });      // 손등불을 휘두르고 등불 빛을 던진다
S('huatuo', { c: ['#e8c8ff', '#7a4ab0', '#ffffff'], snd: 'blade', body: 'dash', hit: [['butterfly', { n: 2 }]],
  hits: [['stab', { len: 22, w: 1.6 }], ['stab', { len: 24, w: 1.4, a: -12 }], [['flurry', { n: 3, w: 1.3 }], ['butterfly', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd0f0', '#7a4ab0', '#ffffff'], add: [['butterfly', { n: 2, d: 0.03 }]] }, crit: [['stab', { len: 26, w: 1.8 }], ['butterfly', { n: 5 }]] });      // 가는 칼로 찌르기만: 독을 넣는 칼
S('janggeum', { c: ['#ffcf8a', '#a8582a', '#fffbe8'], snd: 'coin', body: 'lean', hit: [['smoke', { n: 3, c: '#f4f0e8' }]],
  hits: [['swing', { g: 'pan', gs: 0.8, r: 9 }], ['throw', { g: 'carrot', gs: 0.8, spin: 10 }], [['smash', { g: 'pan', gs: 0.9, h: 10 }], ['smoke', { n: 4, c: '#f4f0e8', d: 0.05 }]]],
  aw: { add: [['star', { n: 2, d: 0.05 }]] }, crit: [['smash', { g: 'pan', gs: 1.1, h: 12 }], 'pow'] });      // 수라간의 솥뚜껑과 당근: 밥 냄새가 김으로 오른다
S('leejema', { c: ['#ffd86a', '#7a5a2a', '#ffffff'], snd: 'wood', body: 'back', hit: 'ring',
  hits: [['throw', { g: 'mon_needle', gs: 0.8, h: 2, rot: 0 }], ['orb', { r: 2.6, n: 2, gap: 5, c: ['#8ab8ff', '#2a4a8a', '#fff'] }], [['pulse', { n: 4, r: 6 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['orb', { r: 2.2, d: 0.04, c: ['#ff9a8a', '#8a2a2a', '#fff'] }]] }, crit: [['pulse', { n: 4, r: 8, w: 2.4 }], ['star', { n: 4 }]] });      // 침 한 대, 네 체질의 빛알, 막타는 네 겹 고리
S('simcheong', { c: ['#ffc0d8', '#3f7ac8', '#ffffff'], snd: 'water', body: 'float', hit: [['drop', { n: 3 }]],
  hits: [['water', { w: 3.4 }], ['throw', { g: 'petal', gs: 0.9, spin: 6 }], [['pillar', { h: 18, w: 6, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 5, d: 0.05 }]]],
  aw: { add: [['petal', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 6 }]] });      // 인당수의 물과 연꽃잎
S('seondeok', { c: ['#ffe57a', '#9a6a2a', '#fffbe0'], snd: 'wind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'star', gs: 0.8, spin: 6 }], [['drop', { g: 'star', gs: 0.8, n: 3, h: 24 }], ['star', { n: 4, d: 0.06 }]]],
  aw: { c: ['#fff4b0', '#6a4ab0', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['drop', { g: 'star', gs: 1.1, n: 4, h: 26 }], 'ring'] });      // 부채 바람, 별 하나, 막타는 별이 내린다
S('onyu', { c: ['#c8a8ff', '#4a3a78', '#ffffff'], snd: 'wind', body: 'low', hit: [['petal', { n: 3, c: ['#d8b8ff', '#4a3a78', '#fff'] }]],
  hits: [['swarm', { g: 'petal', n: 4, gs: 0.7 }], ['whip', { g: 'leaf', amp: 6, w: 1.6, c: ['#7ac45a', '#2a5a2a', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.8 }], ['petal', { n: 5, d: 0.06 }]]],
  aw: { add: [['swarm', { g: 'petal', n: 2, gs: 0.6, d: 0.05 }]] }, crit: [['spike', { n: 4, g: 'thorn', gs: 1 }], ['petal', { n: 6 }]] });      // 그늘에서 피는 꽃잎 떼와 넝쿨


S('hippocrates', { c: ['#ffb070', '#d0502a', '#ffffff'], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['throw', { g: 'shard', gs: 0.8, tr: 1, spin: 0 }], ['orb', { r: 2.8 }], [['dash', { n: 1, w: 2 }], ['shard', { n: 4, d: 0.04 }]]],
  aw: { c: ['#ffd8a0', '#d0502a', '#ffffff'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['dash', { n: 2, w: 2.4 }], ['shard', { n: 6 }]] });      // 머리핀의 작은 요정이 빛 조각으로 날아간다
S('schweitzer', { c: ['#ffd86a', '#3f6fb0', '#ffffff'], snd: 'coin', body: 'lean', hit: [['gear', { n: 2 }]],
  hits: [['swing', { g: 'wrench', gs: 0.9, r: 10 }], ['throw', { g: 'wrench', gs: 0.8, spin: 14 }], [['smash', { g: 'wrench', gs: 1, h: 11 }], ['gear', { n: 3, d: 0.04 }]]],
  aw: { add: [['spark', { n: 3, d: 0.04 }]] }, crit: [['smash', { g: 'wrench', gs: 1.15, h: 13 }], ['gear', { n: 5 }]] });      // 스패너: 휘두르고, 던지고, 내려친다
S('chopper', { c: ['#ffa0c4', '#8a4a2a', '#ffffff'], snd: 'pop', body: 'hop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { g: 'paw', gs: 0.9 }], ['jab', { g: 'paw', gs: 0.8 }], [['palm', { g: 'paw', n: 2 }], ['pow', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['fist', { g: 'paw', gs: 1.2 }], 'ring'] });      // 작은 발굽 주먹, 막타는 발굽으로 꽃처럼 민다
S('dokkaebi', { c: ['#e6ecff', '#2a2a48', '#ffffff'], snd: 'ice', body: 'still', hit: [['snow', { n: 3 }]],
  hits: [['throw', { g: 'snow', gs: 0.9, spin: 6 }], ['slash', { a: -25, w: 2.6, r: 10 }], [['wide', { r: 13, w: 3 }], ['snow', { n: 6, d: 0.05 }]]],
  aw: { add: [['snow', { n: 3, d: 0.04 }]] }, crit: [['cross', { len: 26 }], ['snow', { n: 7, sp: 1.3 }]] });      // 첫눈 한 송이, 가슴의 칼을 뽑아 벤다
S('grut', { c: ['#a8d870', '#6a4a2c', '#f4ffe0'], snd: 'wood', body: 'pull', hit: [['leaf', { n: 3 }], ['chip', { n: 2 }]],
  hits: [['whip', { g: 'leaf', amp: 5, w: 2.6 }], ['swing', { g: 'club', gs: 0.9, c: ['#a8784a', '#5a3a1c', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.9 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { s: 1.1, add: [['leaf', { n: 2, d: 0.04 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 4 }]] });      // 늘어나는 가지 팔, 나무 몸통, 땅에서 솟는 뿌리
S('doraeng', { c: ['#7ac8ff', '#2a5fa8', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'bell', gs: 0.9, spin: 6 }], ['pulse', { n: 2, r: 6 }], [['throw', { g: 'rocket', gs: 0.9, rot: 0, h: 3 }], ['blast', { r: 6, d: 0.08 }]]],
  aw: { c: ['#a8e0ff', '#d8342c', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['blast', { r: 8 }], ['star', { n: 4 }]] });      // 방울, 공기포, 주머니에서 나온 작은 로켓
S('sue', { c: ['#bfe0ff', '#3f6fd0', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['bash', { g: 'shield', gs: 0.9 }], ['grip', { r: 8 }], [['blast', { r: 8 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.03 }]] }, crit: [['grip', { r: 9, n: 2 }], ['ring', { n: 2 }]] });      // 보이지 않는 방패로 밀고, 조이고, 터뜨린다
S('profx', { c: ['#d8b8ff', '#5a3a9a', '#ffffff'], snd: 'mind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['eyebeam', { w: 2 }], [['grip', { n: 3 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#f0e0ff', '#5a3a9a', '#ffffff'], add: [['pulse', { n: 1, r: 5, d: 0.04 }]] }, crit: [['pulse', { n: 3, r: 8, w: 2.2 }], ['star', { n: 5 }]] });      // 머리에서 퍼지는 고리, 눈빛, 조여 드는 생각
S('peggy', { c: ['#ffd0a0', '#8a2a2a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 3 }]],
  hits: [['bullet', { n: 1 }], ['fist', { c: ['#e8c0a0', '#7a2a2a', '#fff'] }], [['bullet', { n: 2, dur: 0.18 }], ['smoke', { n: 3, c: '#d8d8dc', d: 0.05 }]]],
  aw: { add: [['spark', { n: 2, d: 0.04 }]] }, crit: [['bullet', { n: 3 }], 'pow'] });      // 권총 한 발, 주먹 한 번, 두 발
S('tsunade', { c: ['#9ee8a0', '#3f6a4a', '#ffffff'], snd: 'heavy', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['palm', { n: 2 }], [['stomp', {}], ['crack', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['chip', { n: 3, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });      // 손가락 하나로 땅을 가르는 주먹
S('brook', { c: ['#eef0ff', '#22222c', '#ffffff'], snd: 'note', body: 'dash', hit: [['note', { n: 2 }]],
  hits: [['nick', { a: -15, w: 2 }], ['note', { n: 2 }], [['cut', { len: 30, w: 1.6, a: 0 }], ['frost', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4ff', '#3a6ad8', '#ffffff'], add: [['note', { n: 2, d: 0.04 }]] }, crit: [['cut', { len: 32, w: 2, a: 0 }], ['frost', { n: 5 }]] });      // 지팡이 칼로 스치고, 음표, 막타는 얼어붙는 칼
S('king', { c: ['#ffe08a', '#22222c', '#ffffff'], snd: 'boom', body: 'still', hit: [['heart', { n: 2 }]],
  hits: [['pulse', { n: 2, r: 6, w: 2.4 }], ['jab', { gs: 0.8 }], [['pulse', { n: 4, r: 8, w: 3 }], ['heart', { n: 2, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['heart', { n: 4 }]] });      // 쿵쿵 울리는 심장 소리만으로 적이 물러선다
S('unohana', { c: ['#e8eef8', '#2a2a3a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['slash', { a: -18, r: 11, w: 2.6 }], ['rise', { r: 11, w: 3 }], [['cross', { len: 26, w: 2 }], ['bubble', { n: 4, d: 0.05 }]]],
  aw: { c: ['#f4f6ff', '#8a1e2a', '#ffffff'], add: [['cut', { a: 20, len: 26, w: 1.4, d: 0.05 }]] }, crit: [['wide', { r: 14, w: 3.4 }], ['bubble', { n: 5 }]] });      // 웃으며 베는 칼, 막타에 가오리의 거품
S('anya', { c: ['#ffb8d0', '#a8682a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'mon_peanut', gs: 0.8, spin: 10 }], ['jab', { gs: 0.7 }], [['throw', { g: 'mon_peanut', gs: 0.8, n: 3, gap: 4, spin: 10 }], ['heart', { n: 2, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.04 }]] }, crit: [['throw', { g: 'mon_peanut', gs: 1.1, spin: 12 }], ['star', { n: 4 }]] });      // 땅콩 던지기, 작은 주먹, 땅콩 세 알
S('leorio', { c: ['#a8c0ff', '#1c3566', '#ffffff'], snd: 'heavy', body: 'pull', strike: 'Fist', hit: 'pow',
  hits: [['swing', { g: 'mon_bag', gs: 0.9, r: 10 }], ['fist', { gs: 0.9 }], [['palm', { n: 2, c: ['#c8d8ff', '#1c3566', '#fff'] }], ['fist', { gs: 1, d: 0.06 }]]],
  aw: { add: [['ring', { n: 1, d: 0.05 }]] }, crit: [['fist', { gs: 1.2 }], 'ring'] });      // 의사 가방으로 한 대, 주먹, 멀리서 오는 주먹
S('dukchun', { c: ['#ffd0a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: [['butterfly', { n: 2, c: ['#ff9db8', '#c8322c', '#fff'] }]],
  hits: [['charm', { gs: 0.9 }], ['throw', { g: 'butterfly', gs: 0.8, spin: 0 }], [['bind', { n: 3, w: 0.9 }], ['charm', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#c8322c', '#ffffff'], add: [['butterfly', { n: 1, d: 0.04 }]] }, crit: [['charm', { n: 3, gs: 1 }], ['butterfly', { n: 4 }]] });      // 저승의 부적과 나비, 막타는 붉은 끈으로 묶는다
S('sinbi', { c: ['#ffe45c', '#8a5a2c', '#ffffff'], snd: 'coin', body: 'hop', hit: [['coin', { n: 3 }]],
  hits: [['swing', { g: 'club', gs: 1 }], ['coin', { n: 2 }], [['smash', { g: 'club', gs: 1, h: 11 }], ['coin', { n: 5, d: 0.04 }]]],
  aw: { c: ['#fff0a0', '#3f8a4a', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['smash', { g: 'club', gs: 1.2, h: 13 }], ['coin', { n: 7 }]] });      // 도깨비 방망이: 뚝딱 하면 금이 튄다
S('genie', { c: ['#8fe0ff', '#2f6fa8', '#ffffff'], snd: 'mind', body: 'float', hit: [['star', { n: 3, c: ['#ffe45c', '#b8862a', '#fff'] }]],
  hits: [['orb', { r: 3, h: 6 }], ['hand', { gs: 1 }], [['blast', { r: 8 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#a8f0ff', '#d8a42a', '#ffffff'], add: [['smoke', { n: 3, c: '#8fe0ff', d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['star', { n: 6 }]] });      // 손가락 튕기는 마법알, 커다란 손, 펑
S('olaf', { c: ['#f4f8ff', '#7a90c0', '#ffa040'], snd: 'ice', body: 'hop', hit: [['snow', { n: 3 }]],
  hits: [['swing', { g: 'carrot', gs: 0.9, r: 9, c: ['#ffa040', '#a8582a', '#fff'] }], ['throw', { g: 'snow', gs: 0.8, n: 2, gap: 4, spin: 6 }], [['drop', { g: 'snow', gs: 0.9, n: 3, h: 22 }], ['snow', { n: 6, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.05 }]] }, crit: [['drop', { g: 'snow', gs: 1.1, n: 4, h: 24 }], 'snow'] });      // 당근 코로 콕, 눈뭉치, 머리 위의 눈구름
S('grogu', { c: ['#a8e08a', '#4a7a3a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 7 }], ['throw', { g: 'ball', gs: 0.7, spin: 8 }], [['grip', { r: 8, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { add: [['star', { n: 1, d: 0.05 }]] }, crit: [['grip', { r: 9, n: 2 }], ['pow', {}]] });      // 작은 손을 들어 조이고, 훔친 쇠구슬을 던진다
S('heiter', { c: ['#fff2b0', '#2f4fa8', '#ffffff'], snd: 'holy', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['throw', { g: 'feather', gs: 0.9, h: 4, spin: 3 }], ['swing', { g: 'mon_cup', gs: 0.8, r: 9, c: ['#c8904a', '#6a3a1c', '#fff8d0'] }], [['pillar', { h: 18, w: 5 }], ['feather', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fffbe0', '#6a7ac8', '#ffffff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 6 }], ['feather', { n: 6 }]] });      // 여신의 깃털, 술잔으로 꽁, 막타는 빛 기둥
S('recoverygirl', { c: ['#ffc0d8', '#d84a5a', '#ffffff'], snd: 'pop', body: 'lean', hit: [['heart', { n: 2 }]],
  hits: [['stab', { g: 'mon_syringe', len: 16, w: 1.6 }], ['throw', { g: 'candy', gs: 0.8, spin: 10 }], [['swing', { g: 'mon_syringe', gs: 1, r: 10 }], ['heart', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd8e8', '#d84a5a', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['swing', { g: 'mon_syringe', gs: 1.15, r: 12, flip: 1 }], ['heart', { n: 5 }]] });      // 주사기 지팡이로 콕, 사탕, 휘둘러 쪽
S('shoko', { c: ['#a0e8d8', '#2f6a7a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['nick', { a: -35, w: 1.6, r: 9 }], ['throw', { g: 'knife', gs: 0.7, spin: 0 }], [['cross', { len: 22, w: 1.4 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2f6a7a', '#ffffff'], add: [['shard', { n: 2, d: 0.04 }]] }, crit: [['cross', { len: 26, w: 1.8 }], ['shard', { n: 4 }]] });      // 메스: 짧게 긋고, 던지고, 엇갈려 연다
S('mantis', { c: ['#e8f4a0', '#3f6a4a', '#ffffff'], snd: 'mind', body: 'lean', hit: [['star', { n: 2, c: ['#fff4b0', '#7a8a2a', '#fff'] }]],
  hits: [['palm', { g: 'palm', gs: 0.65, n: 2, r: 6 }], ['pulse', { n: 2, r: 5, w: 1.6 }], [['palm', { g: 'palm', gs: 0.75, n: 3, r: 8 }], ['star', { n: 3, d: 0.06 }]]],
  aw: { add: [['pulse', { n: 1, r: 4, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2 }], ['star', { n: 5 }]] });      // 손을 대어 재우기: 손바닥과 잠의 물결
S('tamayo', { c: ['#ffa0c0', '#6a2a5a', '#ffffff'], snd: 'wind', body: 'still', hit: [['petal', { n: 3, c: ['#ff9ab8', '#a82a4a', '#fff'] }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'potion', gs: 0.7, spin: 8, c: ['#e8d8f0', '#c8506a', '#fff'] }], [['swarm', { g: 'petal', n: 6, gs: 0.7 }], ['petal', { n: 4, d: 0.06 }]]],
  aw: { add: [['petal', { n: 2, d: 0.04 }]] }, crit: [['swarm', { g: 'petal', n: 8, gs: 0.8 }], 'smoke'] });      // 향이 바람으로 가고, 약병, 꽃잎 떼
S('seolhwa', { c: ['#8ad8a0', '#2f7a5a', '#ffffff'], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }]],
  hits: [['throw', { g: 'potion', gs: 0.8, spin: 10, h: 8 }], ['orb', { r: 2.6, c: ['#c8a0ff', '#5a2a8a', '#fff'] }], [['blast', { r: 4.6 }], ['drop', { n: 5, c: '#8ad8a0', d: 0.04 }]]],
  aw: { add: [['bubble', { n: 2, d: 0.04, c: ['#c8a0ff', '#5a2a8a', '#fff'] }]] }, crit: [['bubble', { n: 5, gs: 0.8 }], ['drop', { n: 6, c: '#8ad8a0' }]] });      // 약병을 던져 깨뜨리고, 독 한 방울
S('byunggu', { c: ['#fffbe0', '#4a4e58', '#ffffff'], snd: 'holy', body: 'lean', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 3 }], ['palm', { n: 2, c: ['#fffbe0', '#8a8a96', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a7a3a', '#fff8d0'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 6 }]] });      // 손에 감긴 흰 빛: 곧게, 밀고, 기둥으로
S('galadriel', { c: ['#c8ecff', '#4a6aa8', '#ffffff'], snd: 'holy', body: 'float', hit: [['star', { n: 3, c: ['#ffffff', '#8ab0e0', '#fff'] }]],
  hits: [['throw', { g: 'star', gs: 0.8, tr: 1, spin: 4 }], ['water', { w: 3 }], [['pulse', { n: 3, r: 7 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#e0f8ff', '#4a6aa8', '#ffffff'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2.4 }], ['star', { n: 7 }]] });      // 별빛 하나, 물의 반지, 막타는 별빛이 번진다
S('dende', { c: ['#f8f0a0', '#3f8a3a', '#ffffff'], snd: 'holy', body: 'hop', hit: [['flash', { n: 2 }]],
  hits: [['orb', { r: 3.2 }], ['palm', { n: 2, c: ['#a8e08a', '#3f8a3a', '#fff'] }], [['blast', { r: 7 }], ['leaf', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff8c8', '#c8322c', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 8 }], ['flash', { n: 4 }]] });      // 두 손바닥의 노란 빛
S('josuke', { c: ['#ff9ad0', '#2a3a6a', '#ffffff'], snd: 'heavy', body: 'rapid', strike: 'Fist', hit: 'pow',
  hits: [['rush', { n: 5 }], ['fist', { gs: 1 }], [['rush', { n: 7 }], ['shard', { n: 4, c: ['#c8f0ff', '#4a6aa8', '#fff'], d: 0.04 }]]],
  aw: { add: [['shard', { n: 2, d: 0.03, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 6, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] });      // 등 뒤 분신의 주먹 연타, 막타에 조각이 튄다
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;

HF.glyph('mag_apple', ['a', 'M0-4C3-6 6-3 5 1C4 5 1 6 0 5C-1 6-4 5-5 1C-6-3-3-6 0-4Z', 'b:1.2', 'M0-4L1-7', '#5ac85a', 'M1-6C3-8 5-7 5-6C3-5 2-5 1-6Z']);
HF.glyph('mag_hat', ['a', 'M-6 3L6 3L6 4.6L-6 4.6Z', 'a', 'M-4 3L-4-5L4-5L4 3Z', 'b', 'M-4 1L4 1L4 2.4L-4 2.4Z']);
HF.glyph('mag_toad', ['a', 'M-6 2C-6-3-3-5 0-5C3-5 6-3 6 2C6 4 3 5 0 5C-3 5-6 4-6 2Z', '#ffe45c', 'M-5.6-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', '#ffe45c', 'M2.4-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', 'b:0.8', 'M-3 2L3 2']);


S('sejong', { c: ['#ffe08a', '#8a4a2a', '#ffffff'], snd: 'paper', body: 'still', hit: [['page', { n: 2 }], 'star'],
  hits: [['page', { n: 2 }], ['pulse', { n: 2, r: 9, w: 2.4 }], [['throw', { g: 'book', gs: 0.9, h: 8 }], ['page', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#c8322c', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['ring', { n: 2 }], ['star', { n: 5 }]] });      // 스물여덟 글자가 적힌 종이(글자는 그리지 않는다)와 책
S('zhugeliang', { c: ['#ffcf6a', '#c8402a', '#ffffff'], snd: 'wind', body: 'back', hit: ['feather', 'ember'],
  hits: [['gust', { r: 7 }], ['throw', { g: 'feather', gs: 1, h: 6 }], [['gust', { n: 2, r: 9 }], ['fire', { d: 0.05 }]]],
  aw: { c: ['#ffe08a', '#e8501a', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['fire', { gs: 1.2 }], ['ember', { n: 6 }]] });      // 깃털 부채의 동남풍, 막타에 바람이 불을 싣는다
S('merlin', { c: ['#c88aff', '#4a2a98', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['orb', { c: ['#7ab8ff', '#2a4ab8', '#ffffff'] }], ['orb', { c: ['#ff6a6a', '#a82a2a', '#ffffff'], h: -4 }], [['orb', { r: 4.6 }], ['blast', { r: 9, d: 0.06 }]]],
  aw: { c: ['#e0c0ff', '#2a2aa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['grip', { r: 10 }], 'ring'] });      // 푸른 구슬, 붉은 구슬, 둘을 합친 보랏빛
S('euljimundeok', { c: ['#8ad8ff', '#1f5a8a', '#ffffff'], snd: 'water', body: 'pull', hit: 'drop',
  hits: [['water', { w: 4 }], ['pulse', { n: 2, r: 7, c: ['#bfe8ff', '#1f5a8a', '#ffffff'] }], [['spike', { g: 'drop', n: 3 }], ['drop', { n: 6, d: 0.05 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], ['bubble', { n: 5 }]] });      // 끌어들였다가 물을 터뜨린다
S('jeongyakyong', { c: ['#d8c09a', '#6a4a2a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 8 }], ['chain', { g: 'ball', gs: 0.8 }], [['drop', { g: 'rock', gs: 1.1 }], ['crack', {}]]],
  aw: { c: ['#f0d8a8', '#4a3a2a', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 도르래로 든 바위
S('newton', { c: ['#e84a3a', '#6a2a1a', '#ffffff'], snd: 'pop', body: 'still', hit: 'pow',
  hits: [['drop', { g: 'mag_apple', h: 22, gs: 0.9 }], ['throw', { g: 'mag_apple', gs: 0.9, h: 10 }], [['grip', { r: 10, c: ['#ffd27a', '#8a5a2a', '#ffffff'] }], ['drop', { g: 'mag_apple', gs: 1.1, d: 0.06 }]]],
  aw: { add: [['star', { n: 3 }]] }, crit: [['ring', { n: 3 }], ['star', { n: 4 }]] });      // 떨어지는 사과, 막타는 한가운데로 끌어당겼다가 큰 사과
S('yoda', { c: ['#b8f08a', '#3a7a2a', '#ffffff'], snd: 'mind', body: 'hop', hit: 'pow',
  hits: [['grip', { r: 8 }], ['palm', { n: 2 }], [['throw', { g: 'rock', gs: 0.9, h: 12 }], ['pulse', { n: 2, d: 0.05 }]]],
  aw: { add: [['cut', { a: -30, len: 22, w: 2, c: ['#8aff6a', '#2a8a2a', '#ffffff'], d: 0.04 }]] }, crit: [['palm', { n: 3, r: 10 }], 'ring'] });      // 포스로 잡고 밀고 던진다. 각성하면 풀빛 칼이 한 줄
S('jeonwoochi', { c: ['#fff2a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: 'smoke',
  hits: [['charm', {}], ['charm', { n: 3, gap: 5 }], [['blast', { r: 9 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#ffffff', '#3a6ab8', '#fff2a0'], add: [['smoke', { n: 2 }]] }, crit: [['charm', { n: 4 }], ['smoke', { n: 6 }]] });      // 부적 비, 막타에 부적이 터진다
S('curie', { c: ['#a8ff8a', '#2a7a4a', '#ffffff'], snd: 'pop', body: 'back', hit: 'bubble',
  hits: [['throw', { g: 'potion', gs: 0.9, h: 10 }], ['orb', { r: 2.6, n: 2, gap: 4 }], [['blast', { r: 10 }], ['smoke', { c: '#a8ff8a', n: 4 }]]],
  aw: { c: ['#d0ffb0', '#1a6a5a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3 }], ['shard', { n: 5 }]] });      // 빛나는 돌의 병과 푸른 빛
S('gandalf', { c: ['#e8e8f8', '#5a5a78', '#ffffff'], snd: 'holy', body: 'lean', hit: 'shard',
  hits: [['swing', { g: 'staff', gs: 1 }], ['beam', { w: 3 }], [['smash', { g: 'staff' }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a8ab8', '#fff8d0'], add: [['ring', { n: 1 }]] }, crit: [['pillar', { h: 24, w: 7 }], 'shard'] });      // 지팡이로 치고 흰빛을 쏘고 땅을 내리친다
S('byeol', { c: ['#9ae0ff', '#3e5ed4', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['throw', { g: 'star', gs: 0.9, h: 10 }], ['throw', { g: 'star', n: 2, gap: 5, h: 6 }], [['drop', { g: 'star', n: 2, gap: 7 }], ['star', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#464de1', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'star', n: 3, gap: 5 }], 'ring'] });      // 별을 던지고, 막타에 별 둘이 떨어진다
S('youngu', { c: ['#8ac8ff', '#27447a', '#ffffff'], snd: 'water', body: 'still', hit: 'bubble',
  hits: [['throw', { g: 'fish', gs: 1, h: 12 }], ['wave', { g: 'drop', n: 4 }], [['pillar', { h: 20, w: 8 }], ['drop', { n: 6 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['swarm', { g: 'fish', n: 4 }], 'bubble'] });      // 좋은 생각이 나면 고래가 솟는다
S('toru', { c: ['#ffb03a', '#a8401a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ember',
  hits: [['pulse', { n: 2, r: 7 }], ['beam', { w: 2.5 }], [['disc', { g: 'hoop', gs: 1 }], ['ember', { n: 5 }]]],
  aw: { c: ['#ffd27a', '#2f4fa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], 'ember'] });      // 손가락으로 그린 불꽃 고리
S('reed', { c: ['#5a8ae8', '#1c3566', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['whip', { g: 'fist', gs: 0.8, amp: 4 }], ['whip', { g: 'palm', gs: 0.8, amp: -5 }], [['bind', { n: 3, w: 1.6 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#8ab0ff', '#1c3566', '#ffffff'], s: 1.1 }, crit: [['grip', { r: 10 }], 'pow'] });      // 늘어나는 팔: 주먹, 손바닥, 휘감기
S('magneto', { c: ['#c9d2e4', '#a8322c', '#ffffff'], snd: 'coin', body: 'float', hit: 'gear',
  hits: [['throw', { g: 'gear', gs: 0.9, spin: 1, h: 6 }], ['coin', { n: 3, gap: 4 }], [['grip', { r: 10, c: ['#e0b0ff', '#5a2a6a', '#ffffff'] }], ['spike', { g: 'shard', n: 3 }]]],
  aw: { c: ['#e8eef8', '#7a2a8a', '#ffffff'], add: [['gear', { n: 2 }]] }, crit: [['blast', { r: 10 }], 'gear'] });      // 쇠붙이를 띄워 던지고, 막타에 쇠 조각이 솟는다
S('sentry', { c: ['#ffe07a', '#c88a1a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['beam', { w: 3, c: ['#fff0b0', '#c88a1a', '#ffffff'] }], [['fist', { gs: 1.2, rch: 6 }], ['blast', { r: 10, d: 0.05 }]]],
  aw: { c: ['#fff6c0', '#e8a01a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pillar', { h: 24 }], 'shard'] });      // 금빛 주먹
S('frieren', { c: ['#f4f8ff', '#6a7ab8', '#ffffff'], snd: 'laser', body: 'still', hit: ['shard', ['petal', { n: 2 }]],
  hits: [['beam', { w: 2.4 }], ['beam', { n: 2, gap: 5, w: 2 }], [['beam', { w: 5 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#c8a03a', '#fff8d0'], add: [['petal', { n: 3 }]] }, crit: [['beam', { w: 6, n: 3, gap: 4 }], 'shard'] });      // 이제는 누구나 쓰는 졸트라크, 꽃밭의 꽃잎 하나
S('law', { c: ['#8ad8ff', '#2a5a9a', '#ffffff'], snd: 'blade', body: 'low', hit: 'cube',
  hits: [['cut', { a: -10, len: 28, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['pulse', { n: 1, r: 12 }], ['cube', { n: 5 }]]],
  aw: { c: ['#bfe8ff', '#c8a01a', '#ffffff'], add: [['cube', { n: 2 }]] }, crit: [['spin', { r: 13, w: 1.6 }], ['cube', { n: 6 }]] });      // 푸른 막 안에서 썰고, 네모 조각으로 뒤섞는다
S('shoto', { c: ['#ff8a5a', '#2f4fa8', '#ffffff'], snd: 'fire', body: 'still', hit: ['frost', 'ember'],
  hits: [['fire', {}], ['ice', { c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], [['spike', { g: 'shard', n: 3, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], ['fire', { d: 0.05 }]]],
  aw: { add: [['flame', { n: 2 }]] }, crit: [['wave', { g: 'shard', n: 5, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], 'flame'] });      // 왼손은 불, 오른손은 얼음, 막타는 얼음 위에 불
S('megumi', { c: ['#6a7aaa', '#14141f', '#c8d8ff'], snd: 'dark', body: 'low', hit: 'smoke',
  hits: [['bite', { r: 8 }], ['swarm', { g: 'bird', n: 3 }], [['bite', { r: 10 }], ['smoke', { n: 5 }]]],
  aw: { c: ['#8a9aca', '#0a0a14', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['grip', { r: 10 }], 'smoke'] });      // 그림자 개가 물고, 새가 쪼고, 다시 문다
S('jogo', { c: ['#ff7a2a', '#3a2a2a', '#ffd04a'], snd: 'boom', body: 'lean', hit: 'ember',
  hits: [['blast', { r: 8 }], ['fire', { gs: 1 }], [['spike', { g: 'flame', n: 3 }], ['ember', { n: 6 }]]],
  aw: { c: ['#ffa04a', '#2a1a1a', '#ffe07a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], ['flame', { n: 5 }]] });      // 머리의 화산: 터지고, 던지고, 땅에서 불이 솟는다
S('rukia', { c: ['#e8f8ff', '#5a8ac8', '#ffffff'], snd: 'ice', body: 'low', hit: 'snow',
  hits: [['slash', { a: -20, w: 2 }], ['nick', { a: 20 }], [['pulse', { n: 1, r: 10 }], ['pillar', { h: 20, w: 7 }]]],
  aw: { c: ['#ffffff', '#7a9ae8', '#e8f8ff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 4 }], 'snow'] });      // 흰 칼로 베고, 막타는 둥근 달을 그려 얼린다
S('jongin', { c: ['#ff8a3a', '#c8322c', '#ffffff'], snd: 'fire', body: 'back', hit: 'flame',
  hits: [['spear', {}], ['fire', { gs: 0.9 }], [['spear', { gs: 1.1 }], ['blast', { r: 9, d: 0.05 }]]],
  aw: { c: ['#ffb05a', '#a8221a', '#fff0b0'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 22 }], 'ember'] });      // 불로 빚은 창
S('rai', { c: ['#ff4a5a', '#5a0a1a', '#ffffff'], snd: 'dark', body: 'still', hit: 'slit',
  hits: [['whip', { amp: 6, w: 2 }], ['claw', { n: 3, w: 1.6 }], [['grip', { r: 10 }], ['spike', { g: 'thorn', n: 3 }]]],
  aw: { c: ['#ff6a7a', '#3a0010', '#ffe0e8'], add: [['slit', {}]] }, crit: [['pulse', { n: 3 }], 'slit'] });      // 붉은 기운의 채찍과 손톱, 막타는 땅에서 붉은 가시
S('gangrim', { c: ['#ff5a4a', '#22222c', '#ffffff'], snd: 'whip', body: 'lean', hit: 'slit',
  hits: [['bind', { n: 2, w: 1.4 }], ['cut', { a: -40, len: 26 }], [['bind', { n: 4, w: 1.2 }], ['cut', { a: 30, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, c: ['#ff8a7a', '#22222c', '#ffffff'] }]] }, crit: [['cross', {}], 'ring'] });      // 저승 차사의 붉은 밧줄과 칼
S('harry', { c: ['#ff6a5a', '#7a1c20', '#ffffff'], snd: 'zap', body: 'back', hit: 'spark',
  hits: [['zap', { w: 1.6 }], ['beam', { w: 2 }], [['zap', { n: 2 }], ['star', { n: 3 }]]],
  aw: { c: ['#d8f6ff', '#5a7ab8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 4, c: ['#d8f6ff', '#5a7ab8', '#ffffff'] }], 'ring'] });      // 지팡이 끝의 붉은 빛, 각성하면 은빛
S('hermione', { c: ['#c8a8ff', '#5a3a8a', '#ffffff'], snd: 'paper', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', gs: 0.9, h: 14 }], ['zap', { w: 1.2 }], [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['chip', { n: 4 }]]],
  aw: { c: ['#e0c8ff', '#8a2a2a', '#ffffff'], add: [['page', { n: 2 }]] }, crit: [['bind', { n: 3 }], 'star'] });      // 깃털을 띄우고, 막타에 띄운 돌을 떨어뜨린다. 치명타는 몸을 굳히는 주문
S('dumbledore', { c: ['#ffb03a', '#c8322c', '#ffffff'], snd: 'fire', body: 'still', hit: 'ember',
  hits: [['throw', { g: 'bird', gs: 1, h: 10 }], ['fire', {}], [['swarm', { g: 'bird', n: 2 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd06a', '#7a5ad8', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['ring', { n: 2 }], ['feather', { n: 4 }]] });      // 불새와 불


S('wanda', { c: ['#ff4a6a', '#7a1a2a', '#ffffff'], snd: 'mind', body: 'float', hit: 'shard',
  hits: [['thread', { n: 3, fan: 12 }], ['grip', { r: 9 }], [['blast', { r: 10 }], ['chip', { n: 4 }]]],
  aw: { c: ['#ff2a4a', '#4a0a1a', '#ffd0d8'], add: [['chip', { n: 2 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 붉은 실, 조이기, 떠오른 돌이 터진다
S('jeangrey', { c: ['#ff8ad0', '#7a2a5a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.9, h: 14 }], [['fire', { c: ['#ff9a3a', '#c8401a', '#ffe45c'] }], ['feather', { n: 3, c: ['#ffb03a', '#c8401a', '#fff'] }]]],
  aw: { c: ['#ffb03a', '#c8401a', '#ffe45c'], add: [['feather', { n: 2, c: ['#ffb03a', '#c8401a', '#fff'] }]] }, crit: [['grip', { r: 11 }], ['flame', { n: 4 }]] });      // 마음의 힘으로 쥐고 던진다. 막타는 불새의 불
S('endeavor', { c: ['#ff6a1a', '#a8321a', '#ffd04a'], snd: 'fire', strike: 'Fist', body: 'dash', hit: 'flame',
  hits: [['fist', { gs: 1 }], ['fire', { gs: 1 }], [['dash', { n: 2, w: 3 }], ['flame', { n: 5 }]]],
  aw: { c: ['#fff0d0', '#c8501a', '#ffb03a'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불주먹, 불덩이, 막타는 몸째 불줄
S('zatanna', { c: ['#c8a0ff', '#4a2a7a', '#ffffff'], snd: 'paper', body: 'still', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['bind', { n: 2, w: 1.4, c: ['#c8a05a', '#5a3a1a', '#ffffff'] }], [['throw', { g: 'mag_hat', gs: 1, h: 10, c: ['#22222c', '#c8322c', '#ffffff'] }], ['feather', { n: 3, c: ['#ffffff', '#8a8aa0', '#ffffff'] }]]],
  aw: { c: ['#e0c8ff', '#9a5ae8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], 'star'] });      // 카드, 밧줄, 막타는 모자에서 비둘기 깃털
S('saruman', { c: ['#b89aff', '#3a2a6a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['pulse', { n: 3, r: 7 }], ['zap', { w: 1.4 }], [['swing', { g: 'staff', gs: 1, c: ['#5a5a68', '#22222c', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#ff7a3a', '#a8221a', '#ffe07a'] }]]],
  aw: { c: ['#e0d0ff', '#7a5ad8', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['flame', { n: 4 }]] });      // 목소리의 물결, 번개, 막타는 쇠 지팡이와 땅 밑의 불
S('mcgonagall', { c: ['#c8c8d4', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['swing', { g: 'sword', gs: 0.9 }], ['bash', { g: 'shield', gs: 0.9 }], [['smash', { g: 'mace', gs: 1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#e0e0e8', '#a8282c', '#ffffff'], add: [['chip', { n: 2 }]] }, crit: [['smash', { g: 'mace', gs: 1.2 }], 'crack'] });      // 돌 기사의 칼, 방패, 철퇴
S('denken', { c: ['#9ad0e8', '#2a5a6a', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { n: 2, r: 7 }], ['fist', { gs: 0.9, c: ['#e4ccb4', '#8a6a4a', '#ffffff'] }], [['spin', { r: 12, w: 2 }], ['leaf', { n: 4 }]]],
  aw: { add: [['fist', { gs: 0.8, c: ['#e4ccb4', '#8a6a4a', '#ffffff'], d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }], 'pow'] });      // 돌개바람, 마력이 없으면 주먹, 막타는 회오리
S('mera', { c: ['#4ac8e8', '#145a66', '#ffffff'], snd: 'water', body: 'float', hit: 'drop',
  hits: [['throw', { g: 'shard', gs: 1, h: 8 }], ['water', { w: 4 }], [['spike', { g: 'shard', n: 3 }], ['drop', { n: 6 }]]],
  aw: { c: ['#8ae0ff', '#0a4a5a', '#ffffff'], add: [['drop', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], 'drop'] });      // 모서리 진 굳은 물
S('yamamoto', { c: ['#ff6a1a', '#3a1a1a', '#ffd04a'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 3 }], ['flame', { n: 6 }]]],
  aw: { c: ['#3a2a2a', '#ff6a1a', '#ffd04a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불붙은 칼, 막타는 둘레를 감는 불. 각성하면 칼이 검게 그을린다
S('jiraiya', { c: ['#c8702a', '#5a2a1a', '#ffffff'], snd: 'boom', body: 'lean', hit: 'smoke',
  hits: [['throw', { g: 'mag_toad', gs: 1, h: 14 }], ['spike', { g: 'thorn', n: 3, c: ['#f4f4f8', '#8a8aa0', '#ffffff'] }], [['orb', { r: 5, c: ['#7ac8ff', '#2a6ad8', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#bfe8ff', '#2a6ad8', '#ffffff'] }]]],
  aw: { add: [['ring', { n: 1, c: ['#ffb03a', '#c8702a', '#ffffff'] }]] }, crit: [['drop', { g: 'mag_toad', gs: 1.2, h: 30 }], 'smoke'] });      // 두꺼비, 흰 머리카락 바늘, 막타는 푸른 소용돌이 공
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;

G('sha_fan', ['a', 'M0 0L-5.4-4.6Q0-7.4 5.4-4.6Z', 'b:0.6', 'M0 0L-3-6M0 0L0-6.6M0 0L3-6', 'c', 'M-1 0L1 0L1 1.6L-1 1.6Z']);
G('sha_scale', ['b:1.1', 'M0 5L0-5M-5-3.4L5-3.4M-5-3.4L-6.4 0M-5-3.4L-3.6 0M5-3.4L3.6 0M5-3.4L6.4 0', 'a', 'M-6.6 0L-3.4 0Q-5 1.8-6.6 0ZM3.4 0L6.6 0Q5 1.8 3.4 0Z', 'c', 'M-1.2-6.4L1.2-6.4L1.2-4.8L-1.2-4.8Z']);
G('sha_apple', ['a', 'M0-2.4Q3.6-4 4-0.4Q4.2 3.4 0 4Q-4.2 3.4-4-0.4Q-3.6-4 0-2.4Z', 'b:0.8', 'M0-2.4L0.6-4.6', 'c', 'M1-4.4Q3-5.6 3.4-4Q2-3.4 1-4.4Z']);


S('dracula', { c: ['#ff5a6e', '#4a0f1c', '#ffe0e6'], snd: 'dark', body: 'float', hit: [['bat', { n: 3 }]],
  hits: [['swarm', { g: 'bat', n: 4 }], ['bite', { r: 6, n: 4 }], [['swarm', { g: 'bat', n: 6, amp: 10 }], ['bite', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a9a', '#2a0610', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['bite', { r: 8.5, n: 6 }], ['bat', { n: 5 }]] });

S('faust', { c: ['#f2d25c', '#8a5a1a', '#fff6cc'], snd: 'chain', body: 'pull', hit: 'spark',
  hits: [['chain', { g: 'ball', gs: 0.7 }], ['bind', { n: 3, w: 1 }], [['chain', { g: 'hook', gs: 0.9 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ff5a4a', '#8a1410', '#ffe0d0'], add: [['flash', { n: 2 }]] }, crit: [['bind', { n: 5, w: 1.2 }], 'pow'] });

S('nostradamus', { c: ['#b89af0', '#1e1430', '#efe6ff'], snd: 'blade', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['nick', { a: -14, w: 2.4 }], ['beam', { w: 2.4, c: ['#c8a8ff', '#3a1f6a', '#fff'] }], [['grip', { r: 10, n: 4, c: ['#3a3048', '#0e0a16', '#b89af0'] }], ['shard', { n: 4, d: 0.08 }]]],
  aw: { c: ['#d8c8ff', '#2a1a48', '#ffffff'], add: [['cube', { n: 3 }]] }, crit: [['grip', { r: 12, n: 6 }], ['cube', { n: 5 }]] });

S('darthvader', { c: ['#ff4040', '#4a0606', '#ffe8e8'], snd: 'mind', body: 'still', hit: 'slit',
  hits: [['grip', { r: 8, n: 3 }], ['slash', { a: -30, w: 2.6, glow: 1 }], [['slash', { a: 20, w: 3, glow: 1, flip: 1 }], ['grip', { r: 9, d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#2a0404', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['cross', { glow: 1, len: 28 }], ['grip', { r: 11, n: 5 }]] });

S('frankenstein', { c: ['#9a8ab8', '#2a2038', '#e0d8f0'], snd: 'dark', body: 'back', hit: [['smoke', { n: 3 }]],
  hits: [['swarm', { g: 'eye', n: 3, gs: 0.9 }], ['throw', { g: 'eye', gs: 1, h: 6, spin: 0 }], [['whip', { g: 'fang', amp: 10, w: 3 }], ['smoke', { n: 4, d: 0.08 }]]],
  aw: { c: ['#b8a8e0', '#1a1428', '#ffffff'], add: [['skull', { n: 1 }]] }, crit: [['swarm', { g: 'bug', n: 6, gs: 1 }], ['skull', { n: 2 }]] });

S('wednesday', { c: ['#e8e8e4', '#22222c', '#ffffff'], snd: 'pop', body: 'still', hit: [['ink', { n: 3 }]],
  hits: [['hand', { gs: 0.9, spin: 0 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['bind', { n: 3, w: 1, c: ['#e8e8e4', '#22222c', '#fff'] }], ['bubble', { n: 3, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffffff', '#14141f', '#e8e8e4'], add: [['ink', { n: 2 }]] }, crit: [['hand', { gs: 1.2 }], ['bubble', { n: 5, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]] });

S('gumiho', { c: ['#ffb0d8', '#a83a7a', '#fff4fa'], snd: 'fire', body: 'float', hit: [['ember', { n: 3, c: ['#ff9ad0', '#a83a7a', '#fff'] }]],
  hits: [['orb', { r: 3.4, h: 6 }], ['claw', { n: 3, a: -10 }], [['fire', { gs: 1, c: ['#a8e0ff', '#3a5ad8', '#fff'] }], ['ember', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffffff', '#c83a8a', '#ffe8f4'], add: [['orb', { r: 2.4, n: 2, d: 0.05 }]] }, crit: [['claw', { n: 5, r: 12 }], ['heart', { n: 2 }]] });

S('medusa', { c: ['#ff8ad0', '#c8306a', '#ffffff'], snd: 'holy', body: 'still', hit: [['heart', { n: 3 }]],
  hits: [['beam', { w: 3, c: ['#ff9ad8', '#c8306a', '#fff'] }], ['kick', { r: 11, c: ['#ffd0e8', '#a8204a', '#fff'] }], [['throw', { g: 'heart', gs: 1.1 }], ['chip', { n: 5, c: ['#b8b0a8', '#5a5048', '#fff'] }]]],
  aw: { c: ['#ffb0e0', '#e0207a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['throw', { g: 'heart', gs: 1.2 }], ['crack', {}]] });

S('jekyll', { c: ['#ff5a6a', '#3a0812', '#ffe4e8'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, r: 11, w: 2.2, a: -20 }], ['cross', { len: 26, w: 2.2 }], [['wide', { r: 13, w: 3.6 }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff8a8a', '#2a040a', '#ffffff'], add: [['cut', { a: 30, len: 28, w: 1.6, d: 0.05 }]] }, crit: [['claw', { n: 4, r: 13 }], ['fire', { gs: 1.1, d: 0.06 }]] });

S('phantom', { c: ['#e03a5a', '#2a0410', '#ffc8d4'], snd: 'whip', body: 'still', hit: [['spark', { n: 3 }]],
  hits: [['whip', { g: 'thorn', amp: 10, w: 2.2 }], ['whip', { g: 'thorn', amp: -10, w: 2.2, y: -2 }], [['spike', { n: 3, g: 'thorn' }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff5a7a', '#14020a', '#ffffff'], add: [['whip', { g: 'thorn', amp: 6, w: 1.4, d: 0.05 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], 'ring'] });

S('muyeong', { c: ['#c87af0', '#2a1640', '#ffe0f8'], snd: 'blade', body: 'dash', hit: [['smoke', { n: 2, c: ['#5a3a7a', '#221534', '#fff'] }]],
  hits: [['throw', { g: 'kunai', n: 2, gap: 4, h: 2 }], ['dash', { n: 1, w: 2 }], [['throw', { g: 'kunai', n: 3, gap: 4 }], ['smoke', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ee6aad', '#221534', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 3 }], ['smoke', { n: 6 }]] });

S('narutto', { c: ['#7a7a8a', '#0e0e16', '#ff4a4a'], snd: 'wind', body: 'still', hit: [['feather', { n: 3, c: ['#3a3a48', '#0e0e16', '#fff'] }]],
  hits: [['swarm', { g: 'bird', n: 4, c: ['#7a7a8a', '#0e0e16', '#ff4a4a'] }], ['fire', { c: ['#3a2a3a', '#0e0a10', '#ff5a5a'] }], [['shuriken', { n: 2, gap: 4 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ffd0d0'], add: [['flame', { n: 2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }]] }, crit: [['fire', { gs: 1.2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }], ['feather', { n: 4, c: ['#3a3a48', '#0e0e16', '#fff'] }]] });

S('tanosu', { c: ['#f2c84a', '#5a3a8a', '#fff6cc'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['fist', { gs: 1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['palm', { n: 2, c: ['#b88af0', '#3a2a5a', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#7a4fa8', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['blast', { r: 10, d: 0.05 }]] });

S('beida', { c: ['#5ae07a', '#0e4a1e', '#e8ffe8'], snd: 'zap', body: 'still', hit: [['flash', { n: 2, c: ['#7af09a', '#0e4a1e', '#fff'] }]],
  hits: [['beam', { w: 2.2 }], ['orb', { r: 3, h: -8, c: ['#5ae07a', '#0e4a1e', '#fff'] }], [['beam', { w: 3.6, n: 2, gap: 4 }], ['skull', { n: 1, d: 0.06, c: ['#7af09a', '#0e4a1e', '#fff'] }]]],
  aw: { c: ['#8aff9a', '#0a3a14', '#ffffff'], add: [['smoke', { n: 2, c: ['#3f8a4a', '#0e2a14', '#fff'] }]] }, crit: [['zap', { w: 2.6, jit: 6, c: ['#7af09a', '#0e4a1e', '#fff'] }], ['skull', { n: 2 }]] });

S('doom', { c: ['#7af09a', '#1f4a2a', '#f0fff4'], snd: 'boom', body: 'still', hit: [['shard', { n: 3, c: ['#7af09a', '#1f4a2a', '#fff'] }]],
  hits: [['blast', { r: 8, n: 2 }], ['fist', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 4, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#a8ffb8', '#0e2a14', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 5 }]] });

S('mystique', { c: ['#4a7ae8', '#14245a', '#f2c84a'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', { r: 11 }], ['jab', {}], [['front', { gs: 1 }], ['cube', { n: 4, d: 0.05, c: ['#4a7ae8', '#14245a', '#fff'] }]]],
  aw: { c: ['#6a9aff', '#0e1a48', '#ffd84a'], add: [['cube', { n: 2 }]] }, crit: [['kick', { r: 13 }], ['ring', { n: 2 }]] });

S('ghost', { c: ['#d8e0f0', '#4a4a5a', '#ffffff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#d8e0f0', '#4a4a5a', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2.4 }], ['glitch', { n: 3, len: 18 }], [['dash', { n: 3, w: 3 }], ['jab', { d: 0.06, c: ['#5a5a66', '#22222c', '#fff'] }]]],
  aw: { c: ['#f4f8ff', '#3a3a48', '#c9d2e4'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 4, over: 10 }], ['ring', {}]] });

S('light', { c: ['#3a3a48', '#14141f', '#f4f0e8'], snd: 'paper', body: 'still', hit: [['page', { n: 2, c: ['#f4f0e8', '#3a3a48', '#fff'] }]],
  hits: [['page', { n: 2, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: -6, len: 22, w: 1.2, c: ['#f4f0e8', '#3a3a48', '#fff'] }], [['page', { n: 4, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: 60, len: 20, w: 1.6, d: 0.08, c: ['#ff4a4a', '#6a0a0a', '#fff'] }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ff6a6a'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['page', { n: 6 }], ['skull', { n: 1, c: ['#e8e4dc', '#3a3a48', '#fff'] }]] });

S('dio', { c: ['#f2d25c', '#3f8a4a', '#fffbe0'], snd: 'coin', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2 }]],
  hits: [['knife', { n: 2, gap: 4, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['rush', { n: 5, c: ['#f2d25c', '#8a6a1a', '#fff'] }], [['knife', { n: 4, gap: 3, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#fff08a', '#2f7a3a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['rush', { n: 7 }], ['pow', {}]] });

S('madara', { c: ['#ff8a3a', '#5a1c1c', '#ffe8c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['fire', { gs: 1 }], ['swing', { g: 'pan', gs: 0.9, c: ['#c84a3a', '#3a1a1a', '#fff'] }], [['smash', { g: 'rock', gs: 1, h: 14, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffb05a', '#3a0e0e', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['crack', {}]] });

S('makima', { c: ['#ff6a6a', '#5a1a1a', '#ffeedd'], snd: 'gun', body: 'still', hit: [['ring', { n: 1 }]],
  hits: [['bullet', { muz: 2, len: 8, w: 1.2 }], ['grip', { r: 7, n: 2, c: ['#e8d0c0', '#5a1a1a', '#fff'] }], [['bullet', { n: 2, muz: 3 }], ['pulse', { n: 2, r: 6, d: 0.06 }]]],
  aw: { c: ['#ff8a7a', '#3a0a0a', '#ffffff'], add: [['pulse', { n: 1, r: 5 }]] }, crit: [['bullet', { n: 3, muz: 3 }], ['ring', { n: 2 }]] });

S('mahito', { c: ['#8ab8c8', '#2a3a48', '#e8f4f8'], snd: 'mind', strike: 'Fist', body: 'low', hit: [['cube', { n: 3, c: ['#8ab8c8', '#2a3a48', '#fff'] }]],
  hits: [['palm', { n: 2, r: 8 }], ['whip', { g: 'hand', amp: 6, w: 2.6 }], [['spike', { n: 3, g: 'thorn', c: ['#a8c8d8', '#2a3a48', '#fff'] }], ['palm', { d: 0.05 }]]],
  aw: { c: ['#a8e0f0', '#1a2a38', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['palm', { n: 3, r: 11 }], ['bone', { n: 3 }]] });

S('hisoka', { c: ['#ff7aa8', '#8a2a5a', '#fff0f6'], snd: 'paper', body: 'float', hit: [['card', { n: 2 }]],
  hits: [['card', { spin: 1 }], ['whip', { g: 'heart', amp: -8, w: 1.6, c: ['#ff9ac8', '#c83a80', '#fff'] }], [['card', { n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#f4f0e8', '#c83a80', '#fff'] }]]],
  aw: { c: ['#ffa8c8', '#c84a9a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], ['heart', { n: 3 }]] });

S('sooyoung', { c: ['#4a4a5a', '#14141f', '#f4f0e8'], snd: 'fire', body: 'dash', hit: [['flame', { n: 3, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]],
  hits: [['stab', { g: 'knife', len: 18, c: ['#c9d2e4', '#22222c', '#fff'] }], ['fire', { c: ['#2a2a34', '#0e0e16', '#c9d2e4'] }], [['flurry', { n: 3, len: 16, c: ['#c9d2e4', '#22222c', '#fff'] }], ['stab', { g: 'knife', d: 0.06, y: 4 }]]],
  aw: { c: ['#5a5a6a', '#0e0e16', '#ffffff'], add: [['ember', { n: 2, c: ['#3a3a48', '#0e0e16', '#fff'] }]] }, crit: [['flurry', { n: 5 }], ['flame', { n: 5, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]] });

S('frank', { c: ['#a86ae8', '#2a1448', '#f2e4ff'], snd: 'dark', body: 'lean', hit: [['shard', { n: 3, c: ['#a86ae8', '#2a1448', '#fff'] }]],
  hits: [['spear', { gs: 1 }], ['rise', { r: 12, w: 3.6 }], [['spike', { n: 3, g: 'spear', gs: 0.9 }], ['shard', { n: 4, d: 0.06 }]]],
  aw: { c: ['#c88aff', '#1a0a30', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['spike', { n: 5, g: 'spear', gs: 1.1 }], ['ring', {}]] });

S('agwi', { c: ['#e8c64a', '#3a3a48', '#fff8e0'], snd: 'paper', body: 'still', hit: [['card', { n: 2, c: ['#d8342c', '#3a3a48', '#fff'] }]],
  hits: [['throw', { g: 'tile', gs: 0.9, h: 2, spin: 0 }], ['cut', { a: 70, len: 18, w: 3, c: ['#c9c2b4', '#3a3a48', '#fff'] }], [['throw', { g: 'tile', n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#d8342c', '#3a3a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#22222c', '#ffffff'], add: [['coin', { n: 2 }]] }, crit: [['throw', { g: 'tile', gs: 1.2 }], ['card', { n: 5, c: ['#d8342c', '#3a3a48', '#fff'] }]] });

S('joker', { c: ['#9ad85a', '#5a2a8a', '#f8ffe8'], snd: 'pop', body: 'hop', hit: [['smoke', { n: 3, c: ['#9ad85a', '#3a5a1a', '#fff'] }]],
  hits: [['gust', { r: 8, n: 2, c: ['#9ad85a', '#3a5a1a', '#fff'] }], ['bomb', { gs: 0.9, c: ['#7a4fa8', '#3a2a5a', '#fff'] }], [['blast', { r: 10, c: ['#9ad85a', '#7a4fa8', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#c8ff7a', '#3a1a5a', '#ffffff'], add: [['pow', { n: 1 }]] }, crit: [['blast', { r: 12 }], ['petal', { n: 4, c: ['#ff9db8', '#7a4fa8', '#fff'] }]] });

S('snape', { c: ['#d8f0e0', '#16161e', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['cut', { a: -40, len: 24, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['throw', { g: 'potion', gs: 1, c: ['#7ac45a', '#2a4a1a', '#fff'] }], ['bubble', { n: 4, d: 0.06, c: ['#7ac45a', '#2a4a1a', '#fff'] }]]],
  aw: { c: ['#e8fff0', '#0e0e16', '#c9d2e4'], add: [['cut', { a: 35, len: 22, w: 1.2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 2 }], ['bubble', { n: 5, c: ['#7ac45a', '#2a4a1a', '#fff'] }]] });

S('sauron', { c: ['#ff9a3a', '#3a1a14', '#fff0c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['eyebeam', { w: 2.4 }], ['smash', { g: 'mace', gs: 1, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], [['swing', { g: 'mace', gs: 1.05, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffc85a', '#2a0e08', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['pillar', { h: 26, w: 7, c: ['#ff9a3a', '#5a1a0a', '#fff'] }], ['ember', { n: 6 }]] });

S('orochimaru', { c: ['#d8c8ff', '#3a2052', '#f2d25c'], snd: 'whip', body: 'low', hit: [['spark', { n: 2 }]],
  hits: [['whip', { g: 'fang', amp: 7, w: 2.6 }], ['whip', { g: 'fang', amp: -9, w: 2, y: -2, c: ['#ece6e0', '#3a2052', '#f2d25c'] }], [['stab', { g: 'katana', len: 22, c: ['#c9d2e4', '#3a3a48', '#fff'] }], ['whip', { g: 'fang', amp: -7, w: 2, d: 0.06 }]]],
  aw: { c: ['#f0e8ff', '#2a1040', '#f2d25c'], add: [['whip', { g: 'fang', amp: 9, w: 1.6, d: 0.05 }]] }, crit: [['bite', { r: 8.5, n: 6, c: ['#ece6e0', '#3a2052', '#fff'] }], ['ring', {}]] });

S('chrollo', { c: ['#c8a0e8', '#22222c', '#f4ecd8'], snd: 'paper', body: 'lean', hit: [['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]],
  hits: [['swing', { g: 'knife', gs: 0.9, r: 10 }], ['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }], [['orb', { n: 3, gap: 4, r: 2.6, c: ['#e0342c', '#4a8ae8', '#5ac85a'] }], ['page', { n: 2, d: 0.06, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]]],
  aw: { c: ['#e8d8ff', '#14141f', '#f4ecd8'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['orb', { n: 4, r: 3 }], ['page', { n: 5, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]] });

S('douma', { c: ['#e8c64a', '#3a5a7a', '#fff8e0'], snd: 'ice', body: 'spin', hit: [['frost', { n: 3, c: ['#a8e0f0', '#3a5a7a', '#fff'] }]],
  hits: [['swing', { g: 'sha_fan', gs: 1, r: 10, c: ['#e8c64a', '#8a6a1a', '#fff'] }], ['ice', { c: ['#a8e0f0', '#3a5a7a', '#fff'] }], [['gust', { r: 9, n: 2, c: ['#d8f4ff', '#3a5a7a', '#fff'] }], ['snow', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#2a4a6a', '#ffffff'], add: [['frost', { n: 2 }]] }, crit: [['swing', { g: 'sha_fan', gs: 1.2, r: 12 }], ['frost', { n: 6, sp: 1.3 }]] });

S('palpatine', { c: ['#a8c8ff', '#2a3a6a', '#ffffff'], snd: 'zap', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.8, jit: 5 }], ['nick', { a: 25, w: 2.4, glow: 1, c: ['#ff4a4a', '#5a0606', '#fff'] }], [['zap', { w: 2.4, jit: 6, n: 3 }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d8e8ff', '#1a2a5a', '#ffffff'], add: [['zap', { w: 1, jit: 4, d: 0.05 }]] }, crit: [['zap', { w: 3, jit: 7, n: 3 }], ['ring', { n: 2 }]] });

S('bellatrix', { c: ['#f080c0', '#5a2a4a', '#fff0f8'], snd: 'dark', body: 'spin', hit: [['star', { n: 2, c: ['#f080c0', '#5a2a4a', '#fff'] }]],
  hits: [['orb', { r: 2.8, h: 10 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 8, c: ['#f080c0', '#5a2a4a', '#fff'] }], ['bubble', { n: 3, d: 0.06, c: ['#b86ae8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffa8e0', '#3a1030', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 3.6, n: 3, h: 12 }], ['skull', { n: 1, c: ['#f080c0', '#5a2a4a', '#fff'] }]] });

S('raven', { c: ['#7a5ad8', '#1a1030', '#e8e0ff'], snd: 'dark', body: 'float', hit: [['feather', { n: 3, c: ['#2a2a6a', '#0e0a20', '#fff'] }]],
  hits: [['throw', { g: 'bird', gs: 1, h: 4, c: ['#2a2a6a', '#0e0a20', '#9a7aff'] }], ['claw', { n: 3, r: 10, c: ['#7a5ad8', '#1a1030', '#fff'] }], [['blast', { r: 10, c: ['#4a2a8a', '#0e0a20', '#c8b0ff'] }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#9a7aff', '#0e0a20', '#ff4a4a'], add: [['star', { n: 2, c: ['#c8322c', '#2a0a0a', '#fff'] }]] }, crit: [['throw', { g: 'bird', gs: 1.2 }], ['blast', { r: 12 }]] });

S('aura', { c: ['#e8c64a', '#5a3a6a', '#fff8d8'], snd: 'holy', body: 'still', hit: [['ember', { n: 3, c: ['#a8e0c8', '#2a5a48', '#fff'] }]],
  hits: [['swing', { g: 'sha_scale', gs: 1, r: 10 }], ['stab', { g: 'sword', len: 18, c: ['#8a8a98', '#3a3a48', '#fff'] }], [['smash', { g: 'sha_scale', gs: 1, h: 14 }], ['ember', { n: 4, d: 0.08, c: ['#a8e0c8', '#2a5a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#3a2448', '#ffffff'], add: [['ember', { n: 2, c: ['#a8e0c8', '#2a5a48', '#fff'] }]] }, crit: [['smash', { g: 'sha_scale', gs: 1.2, h: 16 }], ['ring', { c: ['#a8e0c8', '#2a5a48', '#fff'] }]] });

S('hela', { c: ['#7ac88a', '#16141c', '#e8fff0'], snd: 'heavy', body: 'lean', hit: [['shard', { n: 3, c: ['#3a3a48', '#16141c', '#7ac88a'] }]],
  hits: [['throw', { g: 'sword', gs: 1, h: 0, spin: 0, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['slash', { a: -26, w: 3, c: ['#3a3a48', '#16141c', '#a8f0b8'] }], [['spike', { n: 3, g: 'sword', gs: 0.9, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#a8f0b8', '#0e0e14', '#ffffff'], add: [['throw', { g: 'sword', gs: 0.8, d: 0.05, spin: 0 }]] }, crit: [['spike', { n: 5, g: 'sword', gs: 1.1 }], ['shard', { n: 5 }]] });

S('ryuk', { c: ['#e83a3a', '#22222c', '#f2d25c'], snd: 'pop', body: 'float', hit: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]],
  hits: [['throw', { g: 'sha_apple', gs: 1, h: 6, spin: 1 }], ['claw', { n: 3, r: 10, c: ['#5a5a6a', '#14141f', '#fff'] }], [['swarm', { g: 'feather', n: 5, c: ['#22222c', '#0e0e16', '#5a5a6a'] }], ['claw', { n: 2, d: 0.06, c: ['#5a5a6a', '#14141f', '#fff'] }]]],
  aw: { c: ['#ff5a5a', '#14141f', '#f2d25c'], add: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]] }, crit: [['throw', { g: 'sha_apple', gs: 1.2 }], ['feather', { n: 6, c: ['#22222c', '#0e0e16', '#fff'] }]] });
})();

;document.getElementById('firstLight').parts++;
