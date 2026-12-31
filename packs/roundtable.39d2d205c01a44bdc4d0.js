
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#141733',blue='#234db4',sky='#65bdff',ice='#aeffff',white='#fffce3';
var gold='#ffca4a',brass='#ae5924',red='#dc3346',navy='#1c315f';
function gem(g,x,y,r,c){
  poly(g,c,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5]);
}

function blade(g,l,big,simple){
  var tip=l-12;
  poly(g,ink,[-17,-1.8,1,-2,3,-5,tip,-3,l+3,0,tip,3,3,5,1,2,-17,1.8]);
  poly(g,gold,[0,-4.3,tip,-2.5,l+2,0,tip,2.5,0,4.3]);
  poly(g,white,[2,-3.4,tip,-1.8,l,0,tip,1.8,2,3.4]);
  poly(g,sky,[3,0,l-2,0,tip,1.8,2,3.4]);
  poly(g,blue,[2,0,10,-1.6,tip,0,10,1.6]);
  poly(g,ice,[8,0,11,-.6,tip,0,11,.6]);
  poly(g,blue,[-16,-1,0,-1,0,1,-16,1]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-4,0,-5,9,7,15,4,9,12,9,6,5,15,4,3,0]);
    poly(g,brass,[-3,0,-4,8,6,14,1,7,10,8,3,3,12,4,2,0]);
    poly(g,gold,[-3,0,-3,7,5,12,0,6,8,7,1,2,11,4,2,0]);
    poly(g,white,[-2,2,-2,6,3,10,0,6,3,6]);
    if(big&&!simple){
      poly(g,ice,[1,7,10,10,18,9,11,12,6,11,15,14,26,13,14,17,4,14]);
      poly(g,sky,[5,11,14,16,24,14,14,18]);
    }
    g.restore();
  }
  gem(g,-16,0,2.5,gold);gem(g,0,0,5,ink);gem(g,0,0,4,gold);gem(g,0,0,2.6,red);
  if(!simple){
    gem(g,-.6,-1,1,white);
    for(var j=0;j<3;j++)gem(g,-6-3*j,0,1,gold);
    for(j=0;j<3;j++)gem(g,7+5*j,0,1.4,white);
  }
}
function stone(g,t,calm){
  var q=calm?0:out(t/.17);
  place(g,11,-17-10*q,pi/2+.12*q,.65);
  blade(g,32,false,true);g.restore();
  place(g,12,4,0,.89);
  poly(g,ink,[-12,5,-8,-6,-2,-9,8,-7,12,4,2,7]);
  poly(g,'#57678f',[-10,4,-8,-5,0,-5,10,3,3,6]);
  poly(g,'#b2cfdf',[-8,-5,-1,-8,7,-6,10,3,4,-3,0,3,-2,-4]);
  stroke(g,-9,-3,10,-6,0,2+3*q,gold,white);g.restore();
}

function table(g,a,t,d,simple,calm){
  var q=calm?1:.65+.35*out(t/.2),i;
  place(g,0,4,0,q);
  if(a.fin)g.globalAlpha*=1-ramp((d-.1)/.34);
  oval(g,0,2,31,19,ink);oval(g,0,1,30,18,brass);oval(g,0,-1,30,18,gold);
  oval(g,0,-1,28.5,17,navy);oval(g,0,-1,20,12,brass);oval(g,0,-1,19,11,ink);
  for(i=0;i<12;i++){
    var r=(i-2)*pi/6,x=24*cos(r),y=-1+14*sin(r),lit=i<a.n;
    gem(g,x,y,lit?2.5:1.7,lit?gold:blue);
    if(!simple&&lit)gem(g,x,y,1.4,white);
    if(!simple&&!lit&&i!==11){
      place(g,x,y,r,.68);
      poly(g,sky,[0,0,7,-2,15,0,7,2]);poly(g,white,[0,0,7,-2,15,0]);
      stroke(g,3,-5,3,5,0,2,gold,gold);g.restore();
    }
  }
  g.restore();
}
function knight(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,ink,[-6,-1,0,-1,2,-3,13,-2,18,0,13,2,2,3,0,1,-6,1]);
  poly(g,sky,[0,-2,12,-1.4,17,0,12,1.4,0,2]);
  poly(g,white,[0,-2,12,-1.4,17,0,0,0]);
  poly(g,gold,[-5,0,1,-1,4,-6,-1,-4,-1,4,4,6,1,1]);g.restore();
}

function escort(g,a,t,d,simple,calm){
  var close=a.fin?(calm?1:out(d/.18)):0;
  if(close>=1)return;
  var n=Math.min(a.n,11),i;
  for(i=0;i<n;i++){
    var side=i%2?1:-1,u=calm?1:out((t-a.times[i])/.21);
    var x=13+(i>>1)*(a.len-17)/5+(side>0?7:0),y=side*(20+6*sin(i*pi/10))*u;
    if(!simple&&u<1)stroke(g,3,0,x,y,side*7,3*(1-u),blue,white);
    knight(g,x,y*(1-close),-side*(.54+.62*u+close),(.75+.14*u)*(1-close));
  }
}
function swing(g,a,t,d,small,calm){
  var big=a.big,fin=a.fin,n=a.n,l=a.len-6;
  var charge=big&&!fin?(calm?1:ramp((t-a.split)/Math.max(.1,a.end-a.split))):0;
  if(big&&!fin&&n<11)return;
  var side=n%2?1:-1,travel=calm?0:out(d/(fin?.24:.13));
  var y=fin?12*travel:big?16:-side*11*travel;
  var r=fin?.08*travel:big?-.31*(1-charge):-side*.14*travel;
  if(big&&!fin){l*=.54+.46*charge;y+=8-10*charge;}
  if(calm){r=0;y=13;}
  place(g,10,y,r,big?1.02:.8+.045*n);
  if(fin)g.globalAlpha*=1-ramp((d-.19)/.28);
  if(!small){
    var k=fin?1-travel:big?charge:1-travel;
    stroke(g,0,0,l,0,0,14+12*k,blue,ice);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-4,s*12,l+8,0,s*(5+13*k),3+5*k,sky,white);
      stroke(g,4,s*6,l+5,0,s*8,4,gold,white);
    }
  }
  blade(g,l,big,small);
  if(!small)B.spark(g,l,0,7+4*charge,white,.88);
  g.restore();
}
function contact(g,a,d,small){
  var k=1-ramp(d/(a.fin?.34:.14)),s=a.n%2?1:-1;
  if(k<=0)return;
  g.save();g.globalAlpha*=k;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h[0],y=h[1],w=a.fin?14:8;
    stroke(g,x-s*5,y+w,x+s*6,y-w,3*s,a.fin?6:3,gold,white);
    if(!small)B.spark(g,x+3,y+3,a.fin?10:5,ice,.95);
  }
  g.restore();
}
X.kind('roundtable',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(a.big)table(g,a,t,d,small,calm);
    else if(!a.n)stone(g,t,calm);
    if(!a.n)return;
    contact(g,a,d,small);
    g.rotate(a.r);
    if(a.big)escort(g,a,t,d,small,calm);
    if(!small&&d<.17){
      var k=1-ramp(d/.17),s=a.n%2?1:-1;
      stroke(g,3,0,a.len+4,0,0,7*k,sky,white);
      stroke(g,8,-s*13,a.len,6*s,-s*22*k,6*k,gold,white);
    }
    swing(g,a,t,d,small,calm);
  }finally{g.restore();}
}});
function strike(c,last,beat){
  var a=c.table;
  a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.n++;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);});
  if(!beat)return;
  if(!c.calm)c.lunge(cos(a.r),sin(a.r));
  if(!last){
    c.sfx(a.big?'slash':'soroCut').shake(.16);
    if(!c.calm){c.pose('back',a.big?.6:.16,4);a.pose=c.v&&c.v.skp;}
    return;
  }
  c.boom('yoruCut').light(c.cx,c.cy,40,white,.58,.3).shake(a.big?.35:.24).stop(a.big?.08:.055);
  c.at(.25,function(){c.sfx('shield');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('arthur',big),{tier:big?5:4,guest:'arthur',own:1,
    motion:big?'열한 검 사이로 왕의 검 뻗기':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,t=c.V.gclk;
      var a=c.table={at:t,mark:t,split:b[0],end:b[b.length-1],n:0,big:big,fin:false,cancel:false,
        x:c.ux,y:c.uy,r:c.ang,len:c.S.len*16,times:[],hits:[]};
      c.dim(big?.8:.51).castPose(gold).sfx('leap').light(c.ux,c.uy,34,gold,.48,.36);
      if(!c.calm){c.pose('back',big?.1:.17,4);a.pose=c.v&&c.v.skp;}
      c.fx('roundtable',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.end+.54,a:a});
    },
    pulse:function(c){strike(c,false,false);},
    beat:function(c,i,last){strike(c,last,true);},
    cancel:function(c){
      c.table.cancel=true;
      if(c.v&&c.v.skp===c.table.pose)c.v.skp=null;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

M.solo.arthur={delay:.23,span:.68,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*14,p.y+3,p.x+s*8,p.y-10,s*9,2+2*p.pulse,blue,gold);
  },
  draw:function(g,p,t){
    var q=out(t/.4),w=1-ramp((t-.66)/.34);
    place(g,p.x,p.y-15-5*q,0,.55+.35*q);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s*q*w,1);
      poly(g,gold,[5,-3,18,-4,32,-11,26,-2,17,2,27,0,20,6,10,7,5,5]);
      poly(g,white,[7,-2,19,-3,30,-9,22,-1,10,3]);g.restore();
    }
    poly(g,ink,[-11,-7,0,-11,11,-7,10,5,0,14,-10,5]);
    poly(g,gold,[-10,-6,0,-10,10,-6,9,5,0,12,-9,5]);
    poly(g,blue,[-8,-5,0,-8,8,-5,7,4,0,10,-7,4]);
    poly(g,sky,[0,-8,8,-5,7,4,0,10]);
    poly(g,gold,[-6,-4,-3,-1,0,-6,3,-1,6,-4,4,3,-4,3]);
    gem(g,0,0,1.6,red);B.spark(g,0,-9,6*w,white,w);
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#472044',red='#c3376b',pink='#ff86ac',peach='#ffd3c1',ivory='#fffce7',gold='#ffcb62',jade='#169996',mint='#8dffe1',blue='#405695';

function blossom(g,x,y,r,k){
  place(g,x,y,r,k);
  for(var j=0;j<5;j++){g.rotate(2*pi/5);oval(g,0,-2,1.65,2,pink);oval(g,0,-2.9,1.1,1,peach);}
  oval(g,0,0,1.3,1.3,gold);g.restore();
}
function fan(g,q,t,small){
  var w=.09+.24*q;
  for(var j=-3;j<=3;j++){
    place(g,0,0,w*j,1);
    var b=32*Math.tan(w/2);
    poly(g,red,[0,0,-b,-30,0,-33,b,-30]);
    poly(g,j%2?pink:peach,[0,0,-b,-28,0,-31,b,-28]);
    poly(g,ivory,[0,0,-b*.63,-17,0,-20,b*.63,-17]);
    stroke(g,0,0,0,-26,.5,1.6,ink,gold);
    if(!small&&j%2)blossom(g,0,-24,t,.77);
    g.restore();
  }
  oval(g,0,0,3,3,ink);oval(g,0,0,2,2,gold);
  stroke(g,0,0,-9,17,6,2.5,red,pink);
  poly(g,red,[-8,15,-9,24,-15,21]);oval(g,-9,16,2,2,gold);
}

function train(g,k,t,big){
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(14,-34*k,29,15*k,45,-13*k);
  g.bezierCurveTo(40,24*k,13,-17*k,0,0);
  g.fillStyle=big?jade:red;g.fill();g.lineWidth=1;g.strokeStyle=gold;g.stroke();
  stroke(g,1,0,23,-3*k,-17*k,5,big?mint:pink,ivory);
  stroke(g,21,-3*k,45,-13*k,19*k,5,big?mint:peach,ivory);
  if(t>0)blossom(g,11,-9*k,t,.69);
}
function mantle(g,a,t,d,small,calm){
  var q=calm?1:out(t*8),u=a.fin?(calm?1:out(d*4)):0;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(a.big){
      place(g,6,-6,-.7+.46*q-.55*u,.74+.26*q);
      for(var j=0;j<=Math.min(3,a.n);j++){
        var f=calm||!j?1:out((t-a.times[j-1])/.16);
        place(g,0,0,(-.94+j*.43)*f,.6+.4*f);
        var l=42+6*sin(j);
        stroke(g,0,0,l,0,-13,14,blue,ivory);
        stroke(g,1,-1,l-1,-1,-12,11,j===3?pink:j===2?gold:mint,ivory);
        if(!small)stroke(g,5,-2,l-2,-1,-10,1.8,gold,ivory);
        g.restore();
      }
      g.restore();
      place(g,6,-4,.82-.25*q-.55*u,1.16);
      train(g,calm?1:.92+.33*sin(8*t),small?0:t,true);g.restore();
    }else{
      var spin=calm?0:sin(d*6);
      place(g,8+23*u,-4-11*u-6*s*spin,.88-.49*u+s*spin*.43,.65+.35*q);
      fan(g,.08+.92*u,t,small);
      g.restore();
      if(a.fin&&!small){place(g,3,4,.35+.22*spin,1);train(g,.73,t,false);g.restore();}
    }
    g.restore();
  }
}

function contacts(g,a,d,small,calm){
  var u=calm?1:out(d/.2);
  g.save();g.globalAlpha*=1-ramp((d-.05)/.24);
  for(var j=0;j<a.hits.length;j++){
    var h=a.hits[j];
    place(g,h[0],h[1]+3,a.n%2?.45:-.45,1);
    stroke(g,-11,6,10,-5,8,5,red,ivory);
    if(!small)stroke(g,-7,7,13,-7,9,2,gold,ivory);
    blossom(g,9+4*u,-2-5*u,u,.87);g.restore();
  }
  g.restore();
}
function gifts(g,v,a,d,small){
  var k=v.calmN?1:out(d*3.7),w,i,s;
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(s=-1;s<=1;s+=2){
      stroke(g,0,2,10*s,-6*k,5*s,4,jade,mint);
      if(!small)stroke(g,0,3,12*s,-2*k,6*s,2,mint,ivory);
    }
    poly(g,mint,[-1,-2,1,-2,1,0,3,0,3,2,1,2,1,4,-1,4,-1,2,-3,2,-3,0,-1,0]);g.restore();
  }
  for(i=0;i<a.air.length;i++){
    w=v.vu[a.air[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    for(s=-1;s<=1;s+=2){
      place(g,w.x*16+8+s*6,w.y*16+10-5*k,0,1);g.scale(s,1);
      stroke(g,0,0,10,-10*k,-6,5,blue,ivory);
      stroke(g,0,0,9,-4*k,-4,4,gold,ivory);g.restore();
    }
  }
}
X.kind('silkDance',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,small=v.lite||v.lowFx||v.calmN||v.fxK<1;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.42)/.49);
    place(g,a.x*16+8,a.y*16+8,0,1);
    g.save();if(a.fin)g.globalAlpha*=1-ramp((d-.23)/.47);
    mantle(g,a,t,d,small,v.calmN);g.restore();
    if(!small&&a.fin)for(var i=0;i<8;i++){
      var k=ramp((d-.04*i)/.71);
      blossom(g,(i%2?1:-1)*(30+i*3+9*sin(k*6)),-26+57*k,i+5*k,(1-k)*.9);
    }
    if(a.n)contacts(g,a,d,small,v.calmN);
    g.restore();
    if(a.fin)gifts(g,v,a,d,small);
  }finally{g.restore();}
}});

D.silkGifts=function(c,events,i){
  var a=c.silk;
  while(++i<events.length){
    var e=events[i];
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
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
    motion:big?'날개옷이 펼쳐지고 동료가 날아오른다':'꽃부채 두 자루 펼치기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var a=c.silk={big:big,x:c.ux,y:c.uy,at:c.V.gclk,mark:c.V.gclk,n:0,fin:false,
        cancel:false,times:[],heals:[],air:[],hits:[]};
      c.dim(big?.87:.42).castPose(pink).sfx('chant');
      if(!c.calm){c.pose('rise',big?.76:.35,4);a.pose=c.v&&c.v.skp;}
      c.fx('silkDance',{a:a,dur:c.S.beats[0]+.96});
    },pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:function(c){
      c.silk.cancel=true;
      if(c.v&&c.v.skp===c.silk.pose)c.v.skp=null;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

M.solo.seonnyeo={delay:.11,span:.94,floor:1,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.x,p.y+6,0,.73);blossom(g,0,0,p.t*3,1.5);g.restore();
  },
  draw:function(g,p,t){
    var q=out(t*3),u=ramp((t-.25)/.75),b=sin(t*7);
    place(g,p.x,p.y-18-17*u,.08*b,.57+.28*q);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);g.rotate(-.12-.39*q+.25*u);
      train(g,.8+.18*s*b,t,true);
      poly(g,ivory,[2,-6,18,-7,24,-10,24,1,11,5,3,4]);
      poly(g,pink,[20,-8,24,-10,24,1,20,2]);g.restore();
    }
    poly(g,red,[-5,1,5,1,16,19,2,22,-15,18]);
    poly(g,pink,[-4,2,4,2,13,18,1,20,-12,17]);
    stroke(g,-11,17,14,18,5,2,gold,ivory);
    poly(g,ivory,[-6,-7,6,-7,5,4,-5,4]);
    poly(g,blue,[-4,-7,0,-2,5,-7,0,1]);
    stroke(g,0,0,5+4*b,14,5,4,red,pink);
    blossom(g,-2,1,t,.87);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp;
var sin=Math.sin,night='#12234a',sea='#125c97',jade='#09bdb2',foam='#b9fff1',ivory='#fff6ce',gold='#ffca48',red='#e83928';
var spark=D.stellar.brush.spark;
D.searoad={
  start:function(c,big){
    var v=c.V,b=c.S.beats[0];
    var a=c.voyage={big:big,at:v.gclk,wait:b,x:c.ux,y:c.uy,dir:c.u.face<0?-1:1,
      pose:c.v&&c.v.skp,fin:false,cancel:false,ports:[]};

    var top=a.y*16+8-(v.cam?v.cam.y:0);
    a.high=top<48;a.deep=v.H/v.k-top>105;
    c.fx('searoad',{x:a.x,y:a.y,dur:b+1.12,a:a});
  },
  arrive:function(c,last){
    var a=c.voyage;

    a.ward=a.big!==last;a.fin=last;a.mark=c.V.gclk;a.ports=[];
    c.hits(function(x,y,i,u){
      if(!u.dead&&!u.veil&&u.side===c.u.side)a.ports.push(u.id);
    },12);
  },
  cancel:function(c){
    c.voyage.cancel=true;
    if(c.v&&c.v.skp===c.voyage.pose)c.v.skp=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function sail(g,x,y,k,full,big){
  place(g,x,y,0,k);
  g.fillStyle=night;g.fillRect(-1,-22,1.8,23);
  poly(g,big?gold:red,[0,-22,-12,-20,-8,-19,-10,-17,0,-19]);
  g.scale(1,full);
  poly(g,night,[-6,-19,5,-16,10,-4,-8,-1,-5,-7]);
  poly(g,big?red:ivory,[-5,-18,4,-15,9,-5,-7,-2,-4,-7]);
  poly(g,big?'#ff8230':'#72d4cc',[-5,-18,-2,-17,1,-4,-7,-2,-4,-7]);
  for(var i=0;i<3;i++)stroke(g,-5,-14+4*i,6+i,-13+3*i,1,1.1,big?'#8b2228':sea,big?gold:night);
  g.restore();
}
function ship(g,x,y,k,t,full,big,small){
  place(g,x,y,.065*sin(t*11),k);
  stroke(g,-43,5,25,3,-2,8,sea,foam);
  stroke(g,-31,10,19,7,-3,4,jade,ivory);
  sail(g,-5,0,1,full,big);
  sail(g,9,0,.69,full,big);
  poly(g,night,[-21,-5,-9,-2,11,-2,23,-7,14,6,-13,6]);
  poly(g,'#aa4330',[-18,-3,-9,0,10,0,20,-4,13,4,-13,4]);
  stroke(g,-21,-5,23,-7,9,2.8,gold,ivory);
  if(!small)for(var j=-12;j<14;j+=6)oval(g,j,2,1,1,gold);
  stroke(g,-27,7,25,0,6,4,jade,foam);
  stroke(g,11,6,24,-3,6,3,foam,ivory);
  g.restore();
}

function port(g,x,y,lit,t){
  place(g,x,y,0,1);
  poly(g,night,[-14,0,-7,-4,-4,-4,-3,-11,3,-11,5,-3,12,0]);
  poly(g,red,[-3,-5,-3,-10,3,-10,3,-5]);
  poly(g,night,[-9,-13,-5,-12,0,-16,5,-12,9,-13,5,-9,-5,-9]);
  stroke(g,-9,-13,9,-13,6,1.8,red,gold);
  oval(g,0,-8,2,2,lit?ivory:gold);
  if(lit)spark(g,0,-8,5+sin(t*14),gold,.95);
  stroke(g,-16,0,15,0,2,4,jade,ivory);
  stroke(g,-6,4,8,4,1,2,sea,gold);
  g.restore();
}
function signal(g,x,y,d,ward,calm){
  var f=calm?1:out(d/.22);
  place(g,x,y,0,.8+.2*f);
  if(ward){
    poly(g,night,[-11,-5,0,-2,11,-5,8,1,0,5,-8,1]);
    poly(g,jade,[-10,-4,0,-1,10,-4,7,0,0,4,-7,0]);
    poly(g,ivory,[-9,-4,0,-2,9,-4,0,0]);
    poly(g,gold,[0,-3,2,0,0,3,-2,0]);
  }else{
    for(var i=-1;i<=1;i+=2){
      stroke(g,0,3,i*(10+3*f),-5,6*i,4,jade,ivory);
      stroke(g,0,5,i*(7+3*f),0,3*i,2.5,red,gold);
    }
  }
  g.restore();
}
D.skfx.kind('searoad',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1,big=a.big;
  var t=v.gclk-a.at,d=a.ports.length?v.gclk-a.mark:0;
  var wind=calm?1:out(t/a.wait),run=a.fin?(calm?.36:ramp(d/.96)):0;
  var turn=calm?0:t,z=calm?0:sin(t*11),i,w;
  var high=a.high&&!a.deep,baseline=a.deep?(big?78:61):high?41:-27;
  g.save();
  try{
    g.translate(x,y);
    g.globalAlpha*=1-ramp((a.fin?v.gclk-a.mark-.58:t-a.wait-.58)/.49);
    g.save();g.scale(a.dir,1);
    if(big){
      var sun=baseline-5-6*wind;
      oval(g,0,sun,15,15,gold);oval(g,0,sun,13,13,'#ff632f');
      for(i=-1;i<=1;i+=2){
        stroke(g,0,baseline+2,56*i,5,22*i,8,sea,jade);
        stroke(g,0,baseline+2,56*i,5,22*i,2,gold,ivory);
        stroke(g,0,high?-36:38,56*i,5,-13*i,7,sea,foam);
        port(g,56*i,5,a.fin,turn);
        if(!small)ship(g,i*(37-29*run),high?-23:29,.53,turn+i,wind,true,true);
      }
      port(g,0,high?-33:41,a.fin,turn);
    }else{
      stroke(g,-63,baseline+1,62,baseline+5,13,7,sea,jade);
      stroke(g,-63,baseline+1,62,baseline+5,13,2,gold,foam);
      port(g,49,baseline+6,a.fin,turn);
    }
    var mx=(big?-30:-42)*(1-wind*.63)+(big?62:54)*run;
    ship(g,mx,baseline+z,big?1.08:.91,turn,.15+.85*wind,big,small);
    g.restore();
    for(i=0;i<a.ports.length;i++){
      w=v.vu[a.ports[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      signal(g,(w.x-a.x)*16,(w.y-a.y)*16+7,d,a.ward,calm);
    }
  }finally{g.restore();}
}});

M.solo.jangbogo={floor:0,delay:.02,span:1.1,
  scene:function(g,p){
    if(p.landed)return;
    var k=out(p.t/p.stop);
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x+i*33,p.y+4,p.x+i*(23-17*k),p.y+9,-9*i,3,jade,ivory);
  },
  draw:function(g,p,t){
    var k=out(t),rise=sin(Math.PI*t),s,j;
    for(s=-1;s<=1;s+=2){
      place(g,p.x+s*(26+41*k),p.y+21,0,.35+rise*.78);g.scale(s,1);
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
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=2*pi;
var ink='#16152b',sea='#163265',jade='#19b3ad',ice='#a4fcf8',brass='#b6602c',gold='#ffcc58';
var ivory='#fffad7',red='#e53e19',wood='#763414',flame='#ff8524';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,w,c){
  place(g,x,y,0,w);poly(g,c,[0,-1,.25,-.24,.83,0,.25,.24,0,1,-.25,.24,-.83,0,-.25,-.24]);g.restore();
}
function hoop(g,x,y,w,h,r,c,b){
  g.beginPath();g.ellipse(x,y,w,h,r,0,tau);g.lineWidth=b;g.strokeStyle=c;g.stroke();
}

function schedule(s,delay){
  var list=[],i,j,p,T=s.tempo;
  for(i=0;i<s.beats.length;i++)for(j=0;j<T.pieces[i];j++){
    p=D.ultPart({tempo:T,bi:i,sub:j,at:s.beats});
    list.push(delay+(p?p.at:s.beats[i]));
  }
  return list;
}
function strike(c,last){
  var a=c.clock;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];
  c.hits(function(x,y,i,w){if(!w.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  a.times.push(a.mark);
  if(!last){
    if(a.n%(a.big?5:2)===1)c.boom('fire');
    return;
  }
  c.boom('boom').light(a.x,a.y,39,flame,.63,.35);
  if(!c.calm)c.shake(a.big?.32:.19).stop(.055);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jangyeongsil',big),{tier:big?5:4,guest:'jangyeongsil',own:1,
    motion:big?'혼천의가 별 스무 개를 쏘아 올린다':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var v=c.V,s=c.S,d=c.e.fall||s.fall.delay,plan=schedule(s,d),end=plan[plan.length-1];
      var a=c.clock={x:c.cx,y:c.cy,dx:(c.ux-c.cx)*16,dy:(c.uy-c.cy)*16,s:c.dx<0?-1:1,big:big,
        plan:plan,times:[],hits:[],at:v.gclk,mark:v.gclk,fin:false,n:0,cancel:false,
        low:c.uy*16+8-(v.cam?v.cam.y:0)<45};
      c.dim(.52).castPose(gold).sfx('charge').light(c.ux,c.uy,25,gold,.43,.38);
      c.fx('starclock',{x:a.x,y:a.y,x1:c.ux,y1:c.uy,dur:end+.68,a:a});
      c.at(plan[0]-.57,function(){if(!a.cancel)c.boom('fire');});
      c.at(plan[0]-.24,function(){if(!a.cancel)c.sfx('fallWhistle');});
    },
    pulse:function(c){strike(c,false);},
    beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.clock.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
function cart(g,t,spent,calm){
  rect(g,-18,7,35,4,ink);rect(g,-17,7,33,2,brass);
  rect(g,-13,4,15,4,wood);
  place(g,0,0,calm?-.64:-.64*out(t/.36),1);
  rect(g,-15,-11,29,21,ink);rect(g,-14,-10,27,19,wood);
  rect(g,-14,-10,27,1.5,gold);rect(g,-14,7,27,1.4,brass);
  for(var i=0;i<8;i++){
    var x=4-i%4*5,y=i<4?-6:0;
    rect(g,x,y,4,5,ink);
    if(i>=spent){
      rect(g,x+.6,y+.7,2.8,3.6,flame);
      rect(g,x+1,y+1,2,2,ivory);
    }
  }
  rect(g,10,-10,2,18,brass);
  for(i=spent;i<8;i++)poly(g,i%2?gold:ivory,[12,i*2-9,18,i*2-8,12,i*2-6]);
  g.restore();
  place(g,-8,10,0,1);
  oval(g,0,0,7,7,ink);hoop(g,0,0,5,5,0,brass,2);
  for(i=0;i<6;i++){g.rotate(pi/3);rect(g,0,-.5,5,1,gold);}
  oval(g,0,0,2,2,ivory);g.restore();
}
function globe(g,t,spent,small,calm){
  var theta=calm?.57:.28+1.4*t,i;
  oval(g,0,0,20,20,ink);oval(g,0,0,18,18,sea);
  hoop(g,0,0,19,19,0,brass,2);hoop(g,0,0,20,20,0,gold,1);
  for(i=0;i<20;i++){
    var h=i*pi/10-pi/2;
    oval(g,16*cos(h),16*sin(h),1,1,i<spent?brass:ivory);
  }
  if(!small)hoop(g,0,0,14,4,-theta,ice,1);
  hoop(g,0,0,19,5,theta,gold,1.5);
  hoop(g,0,0,24,6,-.5,ink,3.2);
  hoop(g,0,0,24,6,-.5,jade,1.8);
  star(g,0,0,9,gold);star(g,0,0,6,ivory);
  star(g,19*cos(theta),19*sin(theta),4,ice);
}

function bolt(g,a,i,u,sx,sy,small){
  var big=a.big,z=big?(i%5-2):(i%2?1:-1),h=big?24:33;
  var endX=big?z*12:z*16,endY=big?7*(i%3-1):5*(i%4-1);
  var dx=endX-sx,dy=endY-sy,bend=z*(big?10:5),arc=4*u*(1-u);
  var x=sx+dx*u+bend*arc,y=sy+dy*u-h*arc;
  var r=Math.atan2(dy-4*h*(1-2*u),dx+4*bend*(1-2*u));
  place(g,x,y,r,big?.87:1);
  if(!small){
    poly(g,big?jade:red,[-6,-2,-26,0,-6,2]);
    poly(g,big?ice:gold,[-5,-1.2,-19,0,-5,1.2]);
  }
  poly(g,ink,[-10,-1.6,0,-1.6,0,-3,5,0,0,3,0,1.6,-10,1.6]);
  rect(g,-9,-.9,10,1.8,big?ice:gold);
  poly(g,ivory,[-1,-2,4,0,-1,2]);rect(g,-8,-1.3,2,2.6,big?jade:red);
  g.restore();
}
X.kind('starclock',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=v.lowFx||v.lite||v.fxK<1||calm;
  var sx=a.dx-16*a.s,sy=a.dy+(a.low?21:a.big?-23:0),i,u,spent=0;
  g.save();
  try{
    g.translate(x,y);
    for(i=0;i<a.plan.length;i++){
      u=1-(a.plan[i]-t)/.57;
      if(u<=0)break;
      spent=i+1;
      if(!calm&&i>=a.n&&u<1)bolt(g,a,i,u,sx,sy,small);
    }
    if(!a.fin||d<.27){
      g.save();g.translate(sx,sy);g.scale(a.s,1);
      g.globalAlpha*=out(t/.31)*(a.fin?1-ramp(d/.27):1);
      if(a.big)globe(g,t,spent,small,calm);
      else cart(g,t,spent,calm);
      g.restore();
    }
    if(!a.n)return;
    if(d<.22){
      for(i=0;i<a.hits.length;i++){
        var hit=a.hits[i];
        place(g,hit[0]+4,hit[1]+5,0,calm?.72:1);
        g.globalAlpha*=1-ramp(d/.22);
        oval(g,0,0,6,2.6,red);
        star(g,0,-2,a.fin?12:6,flame);star(g,0,-2,a.fin?7:4,ivory);
        g.restore();
      }
    }
    if(!a.fin||!a.hits.length)return;
    g.globalAlpha*=1-ramp((d-.19)/.39);
    var r=calm?28:12+out(d/.32)*22;
    hoop(g,0,3,r,r*.67,0,red,3);
    hoop(g,0,3,r-1,r*.67-1,0,gold,1);
    if(!small)for(i=0;i<8;i++){
      var h=i*pi/4;
      place(g,cos(h)*r,3+sin(h)*r*.67,h,1);
      stroke(g,0,0,12,0,4,4,red,ivory);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.jangyeongsil={floor:0,delay:.02,span:.94,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx<p.x?-1:1;
    stroke(g,p.x,p.y+5,p.x-13*s,p.y+7,-3,2,brass,gold);
  },
  draw:function(g,p,t){
    var x=p.tx,y=p.ty,u=out(t/.54),i;

    place(g,x,y+4,-.35*(1-u),1);
    g.scale(1,.71);
    hoop(g,0,0,27+9*u,27+9*u,0,jade,1);
    for(i=0;i<20;i++){
      var h=(i%4)*pi/2+(Math.floor(i/4)-2)*pi/10*u;
      var r=23+u*13+sin(2*pi*t+i*.4)*2;
      star(g,r*cos(h),r*sin(h),i<4?6:3,i<4?ivory:gold);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen;
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#211a35',wood='#99421d',gold='#ffc747',white='#fffee0';
var jade='#007868',mint='#7dffcf',red='#ba142f',fire='#ff6734',rock='#4d5069',edge='#abb5cd';

function route(a,tiles){
  var pts=a.pts=[{x:0,y:0}],i,last=pts[0];
  for(i=0;i<tiles.length;i++){
    var x=(tiles[i][0]-a.x)*16,y=(tiles[i][1]-a.y)*16;
    if(x===last.x&&y===last.y)continue;
    last.r=Math.atan2(y-last.y,x-last.x);
    last={x:x,y:y,r:last.r};pts.push(last);
  }
  if(pts.length===1)last.r=a.r;
}
function shoe(g,x,y,r,s,hue){
  place(g,x,y,r,s);g.lineCap='round';
  g.beginPath();g.moveTo(-3,-3.6);g.bezierCurveTo(5,-6,5,6,-3,3.6);
  g.strokeStyle=ink;g.lineWidth=3.5;g.stroke();g.strokeStyle=hue;g.lineWidth=1.9;g.stroke();
  oval(g,2.6,0,.8,.8,white);g.restore();
}

function weapon(g,big,t,small){
  var h=big?red:jade;
  if(big){
    poly(g,ink,[-24,-2,4,-2,0,-10,15,-5,29,0,15,5,0,10,4,2,-24,2]);
    poly(g,gold,[-23,-1,5,-1,2,-8,14,-4,27,0,14,4,2,8,5,1,-23,1]);
    poly(g,red,[2,0,6,-5,13,0,6,5]);
    poly(g,white,[4,0,11,-4,27,0,11,4]);
    poly(g,'#70badf',[6,0,25,0,11,3.5]);
  }else{
    poly(g,ink,[-12,-2,0,-2,2,-5,20,-6,26,0,20,6,2,5,0,2,-12,2]);
    poly(g,wood,[0,-4,19,-5,25,0,19,5,0,4]);
    poly(g,gold,[0,-4,19,-5,24,0,17,-1,0,2]);
    poly(g,white,[1,-4,19,-5,21,-3,16,-3,0,-2]);
    stroke(g,5,2,19,1,2,1,gold,gold);
    oval(g,0,0,2.8,8,ink);oval(g,0,0,1.9,7,gold);
  }
  for(var s=-1;s<=1;s+=2){
    var k=s*(10+4*sin(t*17+s));
    stroke(g,-2,0,-31,k,s*11,6,h,big?fire:mint);
    if(!small)stroke(g,-3,0,-24,k*1.8,-s*8,2,gold,white);
  }
  oval(g,-2,0,3.5,3.5,gold);oval(g,-2,0,2.4,2.4,h);oval(g,-3,-1,.9,.9,white);
}
function rush(g,a,t,d,small,calm){
  var n=a.pts.length-1,k=a.fin?(calm?1:ramp(d/.36)):0;
  var j=Math.min(Math.max(0,n-1),Math.floor(n*k)),u=n*k-j;
  var b=a.pts[j],e=a.pts[j+1]||b,h=a.big?red:jade;
  var pull=calm?0:a.fin?1-out(d/.15):ramp(t/a.wind);
  var x=b.x+(e.x-b.x)*u,y=b.y+(e.y-b.y)*u;
  place(g,x,y,b.r,1);
  g.translate(-7*pull,a.big?10:8);
  if(!a.fin)g.rotate(calm?0:a.big?-.84*(1-pull):-1.1-.54*pull);
  else if(!a.big&&!calm)g.rotate(.58-1.16*out(d/.31));
  if(!small&&a.fin){
    stroke(g,-39,0,30,0,0,10,h,gold);
    stroke(g,-41,-7,24,0,-15,4,a.big?fire:mint,white);
    stroke(g,-32,13,24,0,13,5,gold,white);
  }
  weapon(g,a.big,calm?0:t,small);g.restore();
}

function pass(g,a,t,d,small,calm){
  var end=a.pts[a.pts.length-1],up=calm?1:out(t/.34);
  place(g,end.x,end.y,end.r,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var i=0;i<(small?3:6);i++){
      var j=i%3,v=a.fin?(calm?.48:ramp((d-j*.033)/.46)):0;
      var w=(10+j*9)*up+v*(13+5*(i%2));
      place(g,3-7*Math.floor(i/3)+v*(i%2?14:7),w,v*(i%2?2:-1.2),up*(1-.46*v));
      poly(g,ink,[-4,-5,4,-5,4,5,-4,5]);
      poly(g,rock,[-3,-4,3,-4,3,4,-3,4]);
      poly(g,edge,[-3,-4,3,-4,3,4,1,2,0,-2,-3,-2]);
      if(a.fin)poly(g,gold,[-3,-4,-1,-4,2,1,-1,4,0,1]);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
function path(g,a,d,small,calm){
  var n=a.pts.length-1,w=calm?.3:1-ramp(d/.36),i,s;
  var h=a.big?red:jade,l=a.big?fire:mint;
  for(i=0;i<n;i++){
    var b=a.pts[i],e=a.pts[i+1],m=Math.hypot(e.x-b.x,e.y-b.y);
    place(g,b.x,b.y,b.r,1);
    for(s=-1;s<=1;s+=2){
      var y=s*(5+5*w);
      stroke(g,-3,y,m+4,y,s*(3+4*w),3+4*w,h,l);
      if(!small)stroke(g,-2,y*1.5,m+3,y*1.5,s*5,2,gold,white);
    }
    if(!small)stroke(g,-2,0,m+2,0,0,7*w,h,white);
    if(calm||d>=.32*i/n)shoe(g,m*.55,i%2?-3:3,0,.82,a.big?gold:mint);
    g.restore();
  }
}
function contact(g,a,d,small,calm){
  var q=calm?.45:out(d/.28),w=1-ramp((d-.09)/.24);
  if(!w)return;
  g.save();g.globalAlpha*=w;
  for(var i=0;i<a.hits.length;i++){
    var p=a.hits[i];
    place(g,p.x,p.y,i%2?-.34:.34,1);
    for(var j=0;j<(small?2:4);j++){
      g.rotate(small?pi:pi*.5);
      var k=6+q*8;
      poly(g,a.big?fire:jade,[k-6,0,k+1,-4,k+10,0,k,3]);
      poly(g,a.big?gold:mint,[k-6,0,k,-3,k+9,0,k,2]);
      poly(g,white,[k-6,0,k,-1,k+7,0,k,1]);
    }
    g.restore();
  }
  g.restore();
}
X.kind('bridle',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.39)/.33);
    if(a.big)pass(g,a,t,d,small,calm);
    if(a.fin)path(g,a,d,small,calm);
    if(!a.fin||d<.56){
      g.save();
      if(a.fin)g.globalAlpha*=1-ramp((d-.37)/.19);
      rush(g,a,t,d,small,calm);g.restore();
    }
    if(a.fin)contact(g,a,d,small,calm);
  }finally{g.restore();}
}});
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ondal',big),{tier:big?5:4,guest:'ondal',own:1,
    motion:big?'깃창으로 산성 돌파':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var a=c.bridle={x:c.ux,y:c.uy,r:c.ang,at:c.V.gclk,mark:c.V.gclk,wind:c.S.beats[0],
        cancel:false,fin:false,hits:[],big:big};
      route(a,c.tiles);
      c.dim(a.wind+.65).castPose(gold).sfx('leap').light(a.x,a.y,34,gold,.5,.4);
      c.fx('bridle',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.wind+.8,a:a});
    },
    beat:function(c){
      var a=c.bridle;
      a.mark=c.V.gclk;a.fin=true;route(a,c.tiles);
      c.hits(function(x,y,i,u){if(!u.veil)a.hits.push({x:(x-a.x)*16,y:(y-a.y)*16});});
      c.sfx('quakeHit').shake(.18).light(c.cx,c.cy,40,big?gold:mint,.58,.27).stop(big?.09:.06);
      [.12,.24,.36].forEach(function(t){c.at(t,function(){c.sfx('quakeHit').shake(.12);});});
      c.at(big?.5:.42,function(){c.boom(big?'meteorHit':'quakeHit');});
    },
    cancel:function(c){
      c.bridle.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

M.solo.ondal={delay:.34,span:.72,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-11,p.y+5*s,p.x+12,p.y+6*s,s*19,3,p.aw?red:jade,gold);
  },
  draw:function(g,p,t){
    var k=out(t/.35),y=4*sin(10*t);
    place(g,p.from[0]*16+8,p.from[1]*16+12,0,k);
    stroke(g,0,3,0,-38,0,3,ink,gold);
    poly(g,gold,[0,-43,3,-37,0,-31,-3,-37]);
    g.scale(p.tx>p.from[0]*16+8?-1:1,1);
    poly(g,ink,[0,-33,19,-34+y,28,-30+y,21,-23+y,28,-15+y,13,-14,0,-17]);
    poly(g,red,[0,-32,19,-33+y,26,-30+y,19,-23+y,25,-17+y,12,-15,0,-18]);
    stroke(g,0,-32,26,-29+y,-3,2,fire,gold);
    shoe(g,10,-24+y*.3,pi/2,1.45,gold);g.restore();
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
function leaf(g,x,y,r,z,bright){
  place(g,x,y,r,z);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(2,-8,16,-3);g.quadraticCurveTo(9,6,0,0);
  g.lineWidth=1.35;g.strokeStyle=ink;g.stroke();g.fillStyle=bright?green:jade;g.fill();
  poly(g,bright?lime:mint,[0,0,6,-3,15,-3,6,-1]);g.restore();
}
function berry(g,x,y,k){
  oval(g,x,y,3.4*k,3.4*k,ink);oval(g,x,y,2.9*k,2.9*k,red);oval(g,x-.7*k,y-k,1*k,1*k,paper);
}

function root(g,q,t,fin){
  place(g,0,1,.08*sin(t*5),q);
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
  g.restore();
}
function book(g,q,flip,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s*(.2+.8*q),1);
    poly(g,ink,[0,9,35,6,31,-17,0,-12]);
    poly(g,blue,[0,7,33,4,30,-15,0,-10]);
    poly(g,tan,[0,5,31,2,28,-16,0,-11]);
    poly(g,paper,[0,2,13,-2,30,-1,27,-18,14,-18,0,-14]);
    if(!small)for(var j=0;j<4;j++){
      stroke(g,13+j*3,-14,14+j*3,-6+(j%2)*2,0,1.1,jade,ink);
    }
    g.restore();
  }
  poly(g,red,[-2,3,2,3,3,13,0,11,-2,14]);
  if(flip>0&&flip<1){
    var x=28*cos(pi*flip),y=sin(pi*flip)*14;
    poly(g,'#ffe19c',[0,2,x,-1-y,x,-18-y,0,-14]);
    stroke(g,0,1,x,-2-y,-2,2,paper,gold);
  }
}

function bundle(g,x,y,k,z,done,small){
  place(g,x,y,k,z);
  for(var i=0;i<5;i++){
    var h=i*3-6;
    g.fillStyle=ink;g.fillRect(-10,h-2,20,4);
    g.fillStyle=i===4?red:i%2?jade:blue;g.fillRect(-9,h-1.5,18,2.5);
    g.fillStyle=paper;g.fillRect(-4,h-1,12,1.6);
    if(!small){g.fillStyle=gold;g.fillRect(-7,h-1,1.2,1.6);}
  }
  poly(g,ink,[-10,-7,-5,-16,12,-16,10,-7]);
  poly(g,done?red:blue,[-8,-8,-4,-15,11,-15,9,-8]);
  poly(g,paper,[2,-10,4,-14,9,-14,7,-10]);g.restore();
}
function shelves(g,a,t,fold,small,calm){
  for(var i=0;i<a.turns.length;i++){
    var u=t-(a.turns[i]-a.at),k=calm?1:out(u*2.95);
    var col=[-2,2,-1,1,0][i],x=col*27,y=-38+Math.abs(col)*14;
    var h=(.13+.87*k)*(1-fold);
    if(!small&&u<.35)stroke(g,0,0,x*h,y*h,-col*6,5*(1-k),green,gold);
    bundle(g,x*h,y*h-7*sin(pi*k),col*.16*h,.58+.42*h,a.fin,small);
  }
}
function library(g,a,v,t,d){
  var w=live(a,v,a.id);if(!w)return;
  var y=w.y*16+8,x=w.x*16+8,cam=v.cam||{},top=cam.y||0,left=cam.x||0;
  var width=v.W/v.k||176,small=spare(v),calm=v.calmN,big=a.big;
  var z=min(1,width/143,a.below?1:max(.44,(y-top-14)/76));
  var yy=a.below?y+78:max(top+59*z,y-15-15*z);
  g.translate(max(left+70*z,min(left+width-70*z,x)),yy);g.scale(z,z);
  var q=calm?1:out(t*3.5),flip=calm?0:ramp(d*3),fold=a.fin&&!calm?ramp((d-.38)*2.2):0;
  if(!small)B.glow(g,0,-15,54,big?'#654193':jade,.79);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,3,59*s*q,-6,-18*s,6,jade,big?gold:mint);
    if(!big){
      leaf(g,s*36*q,4,s===1?-.74:4.33,q*1.45,true);
      leaf(g,s*36*q,4,s===1?.13:3.49,q*1.25,false);
    }
  }
  if(big)shelves(g,a,t,fold,small,calm);
  book(g,q*(1-fold),flip,small);
  if(!big)root(g,(calm?1:out((t-.11)*2.5))*(1-fold),calm?0:t,a.fin);
  else {
    var size=calm?1:.73+.37*sin(pi*flip);
    for(s=-1;s<=1;s+=2)leaf(g,0,-3,s===1?-.28:3.84,size,true);
    berry(g,0,-10,size);
  }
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
        stroke(g,s*9,-23*h,s*11,-3-8*h,0,1.8,green,paper);
        oval(g,s*9,-23*h,1.5,1.5,gold);
      }
    }
    if(a.big&&ward)poly(g,gold,[-4,0,0,1,4,0,3,4,0,6,-3,4]);
    g.restore();
  }
}
function paint(k,L,draw){
  D.skfx.kind(k,{L:L,draw:function(g,p,f,time,v){
    var a=p.a;if(a.cancel)return;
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
  draw:function(g,p,t){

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
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos;
var ink='#092136',pine='#075654',jade='#0fbc92',foam='#80ffd8',ivory='#ffffdf',gold='#ffc348',red='#e63736';
function flag(g,x,y,q,sway){
  place(g,x,y,0,.86);
  poly(g,ink,[-1,0,-1,-15,0,-19,1,-15,1,0]);
  poly(g,gold,[0,-11,-2,-16,0,-20,2,-16]);
  g.scale(.12+.88*q,1);
  poly(g,gold,[0,-15,14,sway-14,10,sway-10,14,sway-6,0,-7]);
  poly(g,q?red:pine,[1,-14,12,sway-13,8,sway-10,11,sway-7,1,-8]);
  if(q)poly(g,ivory,[3,-11,5,-13,7,-11,5,-9]);
  g.restore();
}

function dao(g,l,q,big,simple){
  var h=l-34;
  place(g,h,0,0,1);
  poly(g,ink,[-h-13,0,-h-7,-3,-h+2,-2,1,-2,1,2,-h+2,2,-h-7,3]);
  poly(g,gold,[-h-12,0,-h-7,-2,-h+2,-1,0,-1,0,1,-h+2,1,-h-7,2]);
  poly(g,pine,[-h-4,-1,-6,-1,-6,1,-h-4,1]);
  poly(g,red,[0,2,-8,10,-21,8+q,-13,13+q,-22,17+q,-7,15,-2,9,-5,16,4,9]);
  stroke(g,0,4,-19,13+q,-6,3,red,gold);
  poly(g,ink,[-5,-4,3,-4,8,-9,12,-7,23,-8,36,-15,32,-4,26,3,15,8,5,9,1,4,-5,4]);
  poly(g,ivory,[0,-2,4,-2,8,-7,12,-5,23,-6,34,-12,30,-3,24,3,15,7,5,8]);
  poly(g,foam,[2,-1,17,-5,32,-10,25,-1,15,4,7,6]);
  poly(g,pine,[0,-2,4,-2,9,-6,13,-4,23,-5,30,-8,21,-1,10,3,3,3]);
  poly(g,big?gold:jade,[1,-3,9,-4,6,-1,18,-3,7,2,4,1]);
  poly(g,gold,[-5,-3,-2,-6,1,-4,4,0,1,4,-2,6,-5,3]);
  oval(g,-1,0,2.3,2.8,ink);oval(g,-1,0,1.5,2,red);
  if(!simple){
    for(var i=1;i<=3;i++)stroke(g,-4-4*i,-1.6,-6-4*i,1.6,0,1.4,gold,ivory);
    stroke(g,6,6,31,-7,8,2,jade,ivory);
  }
  g.restore();
}

function sweep(g,a,tip,amp,back,small){
  if(amp<=0)return;
  var h=(tip+1.65)/2,w=(a.big?26:21)*amp*ramp(h/.86),r=a.len+1;
  g.save();g.scale(1,a.big?.63:.73);g.rotate(tip-h);g.globalAlpha*=amp;
  function moon(radius,width,col){
    var x=radius*cos(h),y=radius*sin(h),k=4*radius*Math.tan(h/2)/3;
    var cx=x+k*sin(h)-4*width/3,cy=y-k*cos(h);
    g.fillStyle=col;g.beginPath();g.arc(0,0,radius,-h,h);
    g.bezierCurveTo(cx,cy,cx,-cy,x,-y);g.fill();
  }
  moon(r+5,w+10,'rgba(71,255,195,.22)');
  moon(r,w,'rgba(5,95,81,.87)');
  moon(r,w*.73,jade);
  moon(r,w*.38,foam);
  moon(r,w*.14,ivory);
  if(!small){
    g.rotate(.15);
    moon(r+6,2.6,back?gold:foam);
    g.rotate(-.35);
    moon(r-10,2.3,back?gold:pine);
    moon(r-20,1.7,foam);
    for(var i=0;i<8;i++){
      var q=.16+i*.102;
      place(g,0,0,(q-.5)*h*1.8,1);
      var z=r-(i%3?18+q*7:-4);
      poly(g,i%3?foam:back?gold:ivory,[z,4,z-3,0,z-5,-13,z,-3]);
      g.restore();
    }
  }
  g.restore();
}
function cut(g,a,t,d,small,calm){
  var n=a.n,back=n>2,s=back?-1:1,l=a.len-6;

  var r=!n?-1.11-.34*out(t/.13)+1.21*ramp((t-.11)/(a.first-.11)):
    n%2?-.18+.62*out(d/.12):.44+.92*out(d/.15);
  var tip=r;

  if(n===2&&a.big){
    var turn=ramp(d/.11);
    r=.44+.77*sin(Math.PI*turn)-.26*turn;
  }
  if(n===4)r-=.38*ramp((d-.18)/.2);
  if(calm)r=n?.24:-.78;
  g.save();g.scale(1,s);
  if(!calm){
    var k=n?n%2?.93:1-.65*ramp((d-.10)/.26):.68*ramp((r+1.44)/1.26);
    sweep(g,a,tip,k,back,small);
  }
  g.scale(1,a.big?.72:.85);
  place(g,4,0,r,calm?1:.72+.28*out(t/a.first));
  if(!small){
    stroke(g,l-45,0,l+5,-14,13,27,'rgba(56,255,190,.35)',foam);
    stroke(g,l-46,4,l+10,-18,19,9,jade,ivory);
  }
  dao(g,l,calm?0:4*sin(16*t),a.big,small);

  if(!small&&n===4){
    var shine=ramp((d-.12)/.23);
    place(g,l-4,-10,-.5,.01+shine);
    poly(g,gold,[-28,0,-3,-2,1,-12,3,-2,15,0,2,2,0,14,-2,2]);
    poly(g,ivory,[-15,0,-2,-1,1,-8,1,-1,12,0,1,1,0,7,-1,1]);g.restore();
  }
  g.restore();g.restore();
}

function head(g,q,lag,big,small){
  var horn=big?gold:ivory;
  poly(g,foam,[-6,10,-27,17,-19,6,-33,4,-17,-2,-34,-15,-19,-12,-24,-22,-2,-10,14,-6,20,-7,28,-3,25,3,11,4]);
  poly(g,pine,[-8,9,-23,14,-15,4,-28,3,-11,-2,-28,-12,-13,-9,-20,-18,0,-8,13,-5,21,-6,26,-3,23,2,10,2,1,9]);
  if(!small){
    stroke(g,-31,-11,6,-8,-9,4,jade,ivory);
    stroke(g,-25,11,1,0,-7,6,jade,foam);
  }
  poly(g,horn,[2,-7,-10,-15,-28,-19,-14,-18,-22,-26,-9,-19,-5,-25,-5,-16,6,-8]);
  poly(g,jade,[-17,-14,3,-9,12,-5,20,-6,24,-3,19,0,9,0,1,5,-12,11,-7,2,-19,4,-10,-3,-21,-6,-9,-5]);
  poly(g,foam,[-15,-11,-2,-9,12,-4,20,-6,23,-4,15,-2,4,-3,-4,-4,-12,1,-7,-5]);
  poly(g,ink,[-7,-9,11,-4,6,1,1,1]);
  poly(g,gold,[-2,-6,9,-4,4,-1,1,-2]);
  poly(g,ivory,[1,-5,7,-4,4,-3]);
  poly(g,pine,[3,-5,4,-2,5,-4]);
  oval(g,19,-3,1.7,1,ink);
  poly(g,ink,[1,2,22,1,16,4+7*q,4,7+2*q]);
  if(!small)poly(g,'#f67956',[3,4,10,3,8,5,15,4+5*q,4,6+2*q]);
  poly(g,ivory,[10,1,15,1,14,6,18,1,23,1,20,7,18,3]);
  place(g,1,4,.43*q,1);
  poly(g,foam,[-9,4,10,0,21,-2,20,3,11,7,-7,7,-17,11]);
  poly(g,pine,[-8,4,9,0,19,-1,17,3,3,6,-5,5]);
  poly(g,ivory,[10,1,13,-3,15,1]);g.restore();

  if(big)g.scale(1,.81);
  g.strokeStyle=ivory;g.lineWidth=1.15;g.beginPath();g.moveTo(21,-2);
  g.bezierCurveTo(37,4,7,29+lag*9,-28,13+lag*9);g.stroke();
  if(!small){
    g.strokeStyle=horn;g.lineWidth=.85;g.beginPath();g.moveTo(22,-2);
    g.bezierCurveTo(44,4,3,28+lag*6,-14,27+lag*5);g.stroke();
    stroke(g,13,-7,-22,-11,13,2,horn,ivory);
  }
}


function dragon(g,a,d,small,calm){
  var big=a.big,s=big?-1:1,rise=calm?1:out(d/.38),phase=calm?0:d*9;
  var len=a.len*(.42+(big?.62:.7)*rise),scale=(big?1.39:1.17)*(.78+.22*rise);
  var lift=calm?0:big?14*sin(phase-.4):10*cos(phase+.2);
  var m=small?14:24,i,x,y,w,u,yy=[],ww=[];
  for(i=0;i<=m;i++){
    u=i/m;
    var neck=ramp((u-.62)/.38);
    yy[i]=s*(big?22:18)*sin(7*u-phase+1)*sin(2.8*u)*(1-neck)+lift*neck;
    ww[i]=scale*(.7+11.8*sin(Math.min(1,u*1.36)*1.57));
  }
  function band(top,bottom,col){
    g.fillStyle=col;g.beginPath();
    for(var i=0;i<=m;i++)g.lineTo(len*i/m,yy[i]+ww[i]*top);
    for(i=m;i>=0;i--)g.lineTo(len*i/m,yy[i]+ww[i]*bottom);
    g.closePath();g.fill();
  }
  if(!small){
    var wave=sin(phase);
    stroke(g,-9,6,len-11,-10,-44+wave*17,3,foam,ivory);
    stroke(g,-5,-6,len+7,8,46+wave*14,3,big?gold:jade,ivory);
  }
  band(-1.5,1.5,'rgba(79,255,203,.28)');
  for(i=2;i<m;i+=2){
    x=len*i/m;y=yy[i];w=ww[i];
    poly(g,i%4?foam:jade,[x,y,x-w*.96,y-w*1.62,x+w*.15,y-w,x+w*.5,y-w*.55]);
  }
  band(-1.1,1.12,ivory);band(-.97,.97,pine);band(-.83,-.17,jade);
  band(-.82,-.63,foam);band(.42,.85,jade);band(.74,.87,foam);
  if(!small)for(i=3;i<m;i+=2){
    x=len*i/m;y=yy[i];w=ww[i];
    poly(g,big?gold:foam,[x-5,y-w*.54,x+1,y,x-5,y+w*.51,x-2,y]);
  }
  place(g,len,yy[m],calm?-.15:.29*cos(phase+(big?-.3:1.4)),scale);
  head(g,calm?.5:1-ramp((d-.15)/.32),calm?.5:1-ramp((d-.23)/.32),big,small);
  g.restore();
}
function contact(g,a,d,small){
  var k=1-ramp(d/(a.fin?.3:.16)),s=a.n%2?1:-1;
  if(!a.n||!k)return;
  g.save();g.globalAlpha*=k;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h[0],y=h[1],w=a.fin?15:9;
    stroke(g,x-6*s,y-w,x+7*s,y+w,s*5,a.fin?7:4,a.big?gold:jade,ivory);
    if(!small)stroke(g,x-8,y+3,x+9,y-2,0,3,foam,ivory);
  }
  g.restore();
}

X.kind('crescent',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y-3);
    contact(g,a,d,small);
    g.rotate(a.r);
    if(cos(a.r)<-.01)g.scale(1,-1);
    if(!calm&&a.fin&&d<.21){
      g.save();if(a.big)g.scale(1,-1);
      sweep(g,a,1.36,(a.big?.35:.91)*(1-ramp(d/.21)),a.big,small);
      g.restore();
    }
    if(a.big){
      g.save();
      if(a.fin)g.globalAlpha*=1-ramp((d-.16)/.29);
      var gust=a.fin&&!calm?10*sin(Math.PI*out(d/.38)):0;
      for(var i=0;i<5;i++){
        var u=i<a.n?(calm||a.fin?1:.28+.72*out((v.gclk-a.times[i])/.13)):0;
        flag(g,11+16*i,22+gust+(calm?6:6*u),u,small?0:sin(t*18-i)*2);
      }
      g.restore();
    }
    if(!a.fin){cut(g,a,t,d,small,calm);return;}
    if(!small&&d<.34){
      var k=1-ramp(d/.34);
      for(var s=-1;s<=1;s+=2)stroke(g,2,0,a.len+11,0,s*31*k,7*k,jade,ivory);
    }
    g.globalAlpha*=1-ramp((d-.35)/.32);

    if(a.big&&v.skillPreview)g.scale(Math.max(.9,Math.min(1,v.W/(192*v.k))),1);
    dragon(g,a,d,small,calm);
  }finally{g.restore();}
}});
function land(c,last,beat){
  var a=c.crescent;
  a.n++;a.mark=c.V.gclk;a.times.push(a.mark);a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){
    if(u.veil)return;
    a.hits.push([(x-a.x)*16,(y-a.y)*16]);
    if(beat&&!c.calm)c.burst(x,y-.3,[foam,ivory,pine],c.lite?3:last?8:4,{spd:80,up:20,life:.45});
  });
  if(!beat)return;
  if(!last){
    c.sfx('slash').shake(.16);
    if(!c.calm)c.lunge(c.dx,c.dy);
    return;
  }
  c.boom('charge').shake(a.big?.42:.26).stop(a.big?.06:.03).light(c.cx,c.cy,48,foam,.7,.4);
  if(a.big&&!c.calm)c.wash(pine,.08,.6);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('guanyu',big),{tier:big?5:4,guest:'guanyu',own:1,
    motion:big?'깃발 다섯을 펴고 청룡 날리기':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,v=c.V,part=D.ultPart({tempo:c.S.tempo,bi:0,sub:0,at:b});
      var a=c.crescent={at:v.gclk,mark:v.gclk,x:c.ux,y:c.uy,r:c.ang,
        len:c.S.len*16,big:big,n:0,first:part?part.at:b[0],times:[],hits:[],fin:false,cancel:false};
      c.dim(b[b.length-1]+.28).castPose(foam).sfx('swoosh').light(c.ux,c.uy,28,foam,.5,b[0]);
      if(!c.calm){c.pose('back',b[0]-.04,big?6:4);a.pose=c.v&&c.v.skp;}
      c.fx('crescent',{L:c.calm?0:1,x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:b[b.length-1]+.72,a:a});
    },
    pulse:function(c){land(c,false,false);},
    beat:function(c,i,last){land(c,last,true);},
    cancel:function(c){
      c.crescent.cancel=true;
      if(c.v&&c.v.skp===c.crescent.pose)c.v.skp=null;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

M.solo.guanyu={delay:.3,span:.69,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    var r=p.aw?16:10;
    stroke(g,p.x-r,p.y+7,p.x+r,p.y+7,9,2+p.pulse*4,pine,gold);
  },
  draw:function(g,p,t){
    var u=out(t/.67);
    place(g,p.x,p.y,p.a,1);
    if(cos(p.a)<-.01)g.scale(1,-1);
    for(var i=0;i<5;i++){
      var x=11+16*i,y=17-30*u;
      stroke(g,x,y,x+(43-x)*u,y-13*u,6,3*(1-u),gold,ivory);
    }
    place(g,43,-11-8*u,-.52+.52*u,.25+.75*u);
    g.beginPath();g.moveTo(-19,-6);g.bezierCurveTo(-9,10,9,10,19,-6);
    g.bezierCurveTo(12,22,-12,22,-19,-6);g.fillStyle=gold;g.fill();
    stroke(g,-17,-4,17,-4,30,2,gold,ivory);
    oval(g,0,-4,4,4,pine);oval(g,0,-4,3,3,foam);oval(g,-1,-5,1.5,1.5,ivory);
    g.restore();g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,pi=Math.PI,ink='#361930',wood='#8f3d37',rose='#dc365d',pink='#ff91a4',ivory='#fff9db';
var jade='#08776a',mint='#83ffbd',gold='#ffc34b',blue='#284364',snow='#c0f1ff';
D.oathGarden={
  start:function(c,big){
    var v=c.V,at=v.gclk,wait=c.S.beats[0];
    var a=c.oathGarden={big:big,x:c.ux,y:c.uy,wait:wait,at:at,mark:at,n:0,fin:false,cancel:false,heals:[],guards:[]};

    var top=a.y*16+8-(v.cam?v.cam.y:0),room=v.H/v.k-top;
    a.below=room>104||top<51;
    a.scale=Math.max(.38,Math.min(1,(a.below?room-4:top-6)/74));
    a.base=a.below?Math.min(room-6,82): -29*a.scale;
    c.dim(.28).castPose(pink).sfx('chant');
    a.cast=c.v&&c.v.cast;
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
      if(e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='seqEnd'||e.t==='atk')break;
      if(e.t==='heal'&&e.v>0&&!e.drain)list=a.heals;
      else if(e.t==='buff'&&e.s==='def'&&e.p>0)list=a.guards;
      else continue;
      w=c.V.vu[e.id];
      if(w&&w.u.side===c.u.side&&ids.indexOf(e.id)>=0&&list.indexOf(e.id)<0)list.push(e.id);
    }
  },
  cancel:function(c){
    var a=c.oathGarden;a.cancel=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function flower(g,x,y,t,k){
  place(g,x,y,t,k);
  for(var i=0;i<5;i++){
    g.rotate(pi*.4);
    oval(g,0,-3,2.6,3.3,rose);
    oval(g,0,-3.8,2.1,2.4,pink);
    oval(g,-.7,-5,.9,1,ivory);
  }
  oval(g,0,0,1.9,1.9,gold);g.restore();
}
function twig(g,s,k,small){
  place(g,0,0,0,1);g.scale(s,1);
  stroke(g,21,1,48,-31,-18,6,ink,wood);
  stroke(g,32,-13,54,-16,5,3,wood,gold);
  stroke(g,33,-14,32,-29,-4,5,jade,mint);
  flower(g,46,-29,k,1.07*k);
  flower(g,52,-15,k+s,.77*k);
  if(!small)flower(g,36,-22,s,.61*k);
  g.restore();
}

function banner(g,x,y,r,k,col,q){
  place(g,x,y,r,k);
  stroke(g,0,1,0,-36,0,2.7,wood,gold);
  poly(g,gold,[0,-38,2,-34,0,-32,-2,-34]);
  g.scale(q,1);
  poly(g,gold,[0,-33,13,-32,23,-35,18,-26,24,-20,12,-17,0,-19]);
  poly(g,col,[1,-32,13,-31,21,-33,16,-26,21,-21,12,-18,1,-20]);
  poly(g,ivory,[6,-26,10,-30,14,-26,10,-21]);
  oval(g,10,-26,1.8,1.8,gold);
  g.restore();
}
function cups(g,k,join,t,small){
  var i;
  stroke(g,-43,-2,43,-2,8,6,wood,gold);
  for(i=-1;i<=1;i++){
    var col=i<0?jade:i?rose:blue;
    place(g,i*(28-15*join),-3-join*(i?6:13)-3*sin(join*pi),-i*join*.43,.82+.18*k);
    poly(g,ink,[-9,-9,9,-9,6,-3,2,-1,5,1,-5,1,-2,-1,-6,-3]);
    poly(g,col,[-8,-8,8,-8,4,-3,-4,-3]);
    oval(g,0,-9,9,2.6,gold);oval(g,0,-9,7.5,1.5,wood);
    oval(g,-1,-9,5,1,ivory);oval(g,0,-.5,5,1.3,gold);
    g.restore();
  }
  banner(g,-8,-6,.02,.8,jade,.09+.91*k);
  for(i=-1;i<=1;i+=2)twig(g,i,.53+.47*k,small);
  if(join>.35)flower(g,0,-24,t,1.31*out((join-.35)/.65));
}

function cottage(g,n,door,step,small){
  var s,i;
  poly(g,ink,[-29,-25,29,-25,29,1,-29,1]);
  poly(g,wood,[-26,-23,26,-23,26,0,-26,0]);
  poly(g,gold,[-10,-22,10,-22,10,0,-10,0]);
  poly(g,ivory,[-7,-18,7,-18,9,0,-9,0]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    place(g,10,0,0,1);g.scale(1-.94*door,1);
    poly(g,ink,[-10,-22,0,-22,0,0,-10,0]);
    for(i=0;i<3;i++){
      g.fillStyle=n>=2?gold:snow;
      g.fillRect(-8.8,-19+5*i,7.4,4);
    }
    g.restore();
    poly(g,gold,[13,-21,25,-21,25,-6,13,-6]);
    poly(g,blue,[14,-20,24,-20,24,-7,14,-7]);
    if(!small)for(i=0;i<3;i++){
      g.fillStyle=ivory;g.fillRect(15+i*3,-19,1,11);
    }
    banner(g,27,0,.35,.93,jade,.22+.78*step);
    if(door)twig(g,1,door,small);
    g.restore();
  }
  poly(g,ink,[-38,-18,-19,-37,19,-37,38,-18]);
  poly(g,'#d77932',[-35,-20,-19,-36,19,-36,35,-20]);
  if(!small)for(i=-5;i<=5;i++)stroke(g,i*3,-35,i*6,-20,1,2,wood,gold);
  g.save();g.globalAlpha*=1-door;
  poly(g,snow,[-30,-24,-18,-38,18,-38,30,-24,18,-28,2,-23,-14,-27]);
  stroke(g,-27,-26,23,-32,-12,7,snow,ivory);
  g.restore();
  for(i=0;i<3;i++){
    var lit=i<n,x=(i-1)*23,y=-22+(n===i+1?step*2:0);
    oval(g,x,y,5.9,7,ink);oval(g,x,y,5,5.9,lit?rose:blue);
    oval(g,x,y,2.7,5.4,lit?gold:snow);
    if(lit)oval(g,x,y,1.4,3.6,ivory);
    stroke(g,x,y+5,x,y+11,0,2.9,rose,gold);
  }
  stroke(g,-34,0,34,0,1,4,wood,gold);
}
function gifts(g,v,a,d,small){
  var w,i,s,k=v.calmN?1:out(d/.24);
  for(i=0;i<a.guards.length;i++){
    w=v.vu[a.guards[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||!w.u.buffs.def)continue;
    place(g,w.x*16+8,w.y*16+16,0,1);
    poly(g,ink,[-8,-3,0,-1,8,-3,6,1,0,4,-6,1]);
    poly(g,gold,[-7,-2,0,0,7,-2,0,3]);g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+16,0,1);
    for(s=-1;s<=1;s+=2)stroke(g,0,2,s*(6+4*k),-6*k,s*4,4,jade,mint);
    if(small)oval(g,0,1,2,2,ivory);
    else flower(g,0,1,k,.48+.24*sin(pi*k));
    g.restore();
  }
}
D.skfx.kind('oathgarden',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var t=v.gclk-a.at,d=v.gclk-a.mark,k=calm?1:out(t/.34),step=calm?1:out(d/.21);
  var open=a.fin?(calm?1:out(d/.36)):0;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.52)/.49);
    place(g,a.x*16+8,a.y*16+8+a.base,0,a.scale*(.78+.22*k));
    if(a.big)cottage(g,a.n,open,step,small);
    else cups(g,k,open,calm?0:t,small);
    if(a.fin&&!small)for(var i=0;i<14;i++){
      var q=ramp((d-i*.012)/.85),s=i%2?1:-1;
      place(g,s*(6+i*2+21*q+6*sin(q*7+i)),-11-(21+i%5*5)*sin(q*pi)+21*q,i+6*q,1);
      oval(g,0,0,1.6,3,i%3?pink:ivory);g.restore();
    }
    g.restore();
    gifts(g,v,a,d,small);
  }finally{g.restore();}
}});

M.solo.liubei={floor:1,delay:.06,span:1,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+27*s,p.y+2,p.x+6*s,p.y+7,s*8,3,jade,mint);
  },
  draw:function(g,p,t){
    var k=out(t*3),w=sin(t*pi);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*(14+20*k),p.y+12+4*w,0,1);g.scale(s,1);
      banner(g,0,0,.24+.28*w,.6+.26*w,rose,k);
      stroke(g,-26,0,26,-6,13,4,jade,gold);
      flower(g,11,-1,t*4,.92);g.restore();
    }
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
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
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

function carpet(g,a,t,small,calm){
  var n=a.n,big=a.big,span=a.span,d=t-a.last;
  var u=calm?1:a.fin?1:ramp(d/span),v=a.fin&&!calm?ramp((d-.08)/.37):0;
  var h=calm?0:sin(pi*u),tip=n%2?1-u:u,L=a.len;
  var start=n?0:-8,end=n?L:Math.max(5,L*u),i,s,w=big?9:7;
  if(a.fin)start=v*(L-3);
  if(v>=1)return;
  function wave(x){
    if(calm)return 0;
    var k=(x/L-tip)*4;
    return 2*sin(x*.14-14*t)-h*7/(1+k*k)-v*6;
  }
  function cloth(y,z,c){
    g.beginPath();
    for(i=0;i<=12;i++){
      var x=start+(end-start)*i/12;
      g.lineTo(x+y*.24,wave(x)+y);
    }
    for(i=12;i>=0;i--){
      x=start+(end-start)*i/12;
      g.lineTo(x+z*.24,wave(x)+z);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  place(g,-a.dy*8,10*(1-Math.abs(a.dy)),a.angle,1);
  g.globalAlpha*=1-v;
  cloth(-w-1,w+2,ink);cloth(-w,w,gold);cloth(-w+1,w-1,big?sea:wine);
  cloth(-w+3,w-3,big?jade:rose);
  for(i=0;i<L;i+=16){
    var x=i+8,y=wave(x);
    if(x<start+4||x>end-4)continue;
    poly(g,gold,[x-7,y,x-1,y-4,x+7,y,x+1,y+4]);
    poly(g,big?sea:wine,[x-4,y,x,y-3,x+4,y,x,y+3]);
    if(!small)star(g,x,y,2.4,white);
  }
  for(s=-1;s<=1;s+=2){
    x=s>0?end:start;y=wave(x);
    for(i=-2;i<=2;i++){
      var yy=y+i*3,b=calm?0:sin(t*18+i)*2;
      stroke(g,x+i*.7,yy,x+7*s,yy+b,2,2.4,brass,gold);
      if(!small)oval(g,x+7*s,yy+b,.8,.8,white);
    }
  }
  if(!calm&&!a.fin){
    x=tip*L;y=wave(x);
    stroke(g,x-5,y-w,x+4,y+w,-3,5,gold,white);
    star(g,x,y-w,4,white);
  }
  g.restore();
}
var colors={hp:jade,atk:gold,hit:rose};

function jewel(g,k){
  poly(g,ink,[-10,0,-7,-7,0,-11,7,-7,10,0,7,7,0,11,-7,7]);
  poly(g,gold,[-9,0,-6,-6,0,-10,6,-6,9,0,6,6,0,10,-6,6]);
  oval(g,0,0,7,7,k==='atk'?wine:colors[k]);
  if(k==='hp')poly(g,white,[-2,-5,2,-5,2,-2,5,-2,5,2,2,2,2,5,-2,5,-2,2,-5,2,-5,-2,-2,-2]);
  else if(k==='atk')for(var y=-2;y<=2;y+=4)poly(g,gold,[-5,y,-.2,y-4,5,y,5,y+3,0,y-1,-5,y+3]);
  else poly(g,white,[0,-6,4,-6,1,-1,5,-1,-3,7,-1,1,-5,1]);
}
function wishes(g,a,d,small,calm){
  var z=calm?1:out(d/.16),b=calm?0:sin(d*8);
  place(g,-19,0,0,z);
  if(!small)oval(g,-1,10,15,2,ink);
  lamp(g,a.big);g.restore();

  for(var i=a.ks.length-1;i>=0;i--){
    var t=d-i*.3;if(t<0)continue;
    var u=calm?1:out(t/.3),x=2+(13+23*i)*u,y=-8+(i?9:0)*u+u*b*2;
    var bend=(i?10:-9)*(1+b*.35);
    if(!small)stroke(g,1,-7,x,y,bend,8,sea,violet);
    stroke(g,1,-7,x,y,bend,4,jade,ice);
    if(!small)star(g,x-9,y+bend*.52,3,white);
    place(g,x,y,calm?0:(1-u)*1.4,u);jewel(g,a.ks[i]);g.restore();
  }
}
X.kind('lampWish',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=t-a.last,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(!a.fin||d<.45)carpet(g,a,t,small,calm);
    if(a.n&&d<.19){
      for(var i=0;i<a.hits.length;i++){
        var hit=a.hits[i],r=calm?6:a.fin?11:8;
        place(g,hit[0],hit[1]+6,a.n%2?.42:-.42,1);
        g.globalAlpha*=1-ramp(d/.19);
        star(g,0,0,r+2,a.big?jade:rose);star(g,0,0,r,gold);star(g,0,0,r*.55,white);g.restore();
      }
    }
    if(!a.fin||!a.ks.length)return;

    var cx=v.cam?v.cam.x:0,cy=v.cam?v.cam.y:0,W=v.W/v.k,H=v.H/v.k;
    var px=x+a.mx,py=y+a.my;
    if(Math.abs(a.dy)>.7)px+=px-cx<W*.5?45:-45;
    else py+=py-cy<H-32?31:-43;
    px=Math.max(cx+40,Math.min(cx+W-50,px));py=Math.max(cy+22,Math.min(cy+H-13,py));
    g.translate(px-x,py-y);
    g.globalAlpha*=1-ramp((d-(a.big?.78:.54))/.31);
    wishes(g,a,d,small,calm);
  }finally{g.restore();}
}});

D.lampWishes=function(v,e){
  var c=v.skLast&&v.skLast[e.id],a=c&&c.lamp;
  if(a&&a.fin&&!a.cancel&&!a.ks.length&&e.ks)a.ks=e.ks.slice(0,a.big?2:1);
};
function strike(c,last){
  var a=c.lamp;
  a.n++;a.last=c.V.gclk-a.at;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},6);
  if(!last){c.sfx('swoosh');return;}
  c.boom('holy').light(c.cx,c.cy,30,gold,.48,.31);
  if(!c.calm&&a.hits.length)c.shake(a.big?.21:.12).stop(.032);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aladdin',big),{tier:big?5:4,guest:'aladdin',own:1,
    motion:big?'양탄자가 세 번 날고 두 소원이 빛난다':'양탄자를 펴고 소원 하나 밝히기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var s=c.S,span=s.beats[0]/s.tempo.count,from=c.e.from||[c.ux,c.uy],len=0;
      c.tiles.forEach(function(tile){len=Math.max(len,Math.hypot(tile[0]-from[0],tile[1]-from[1])*16);});
      var a=c.lamp={at:c.V.gclk,last:0,n:0,big:big,fin:false,cancel:false,ks:[],hits:[],span:span,
        x:from[0],y:from[1],mx:(c.cx-from[0])*16,my:(c.cy-from[1])*16,dy:c.dy,len:len||16,angle:c.ang};
      c.dim(big?.69:.37).castPose(gold).sfx('swoosh');
      c.fx('lampWish',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,a:a,dur:s.beats[0]+1.24});
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.lamp.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

M.solo.aladdin={floor:1,delay:.15,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    star(g,p.x-8*cos(p.a),p.y+4,4+p.h*3,gold);
  },
  draw:function(g,p,t,v){
    var x=(p.x+p.tx)/2,y=(p.y+p.ty)/2-38,h=out(t/.32),u=ramp((t-.69)/.31);
    if(v.cam){
      var left=v.cam.x,right=left+v.W/v.k;
      if(Math.abs(p.ty-p.y)>Math.abs(p.tx-p.x))x+=x-left<(right-left)/2?50:-50;
      x=Math.max(left+36,Math.min(right-36,x));y=Math.max(v.cam.y+26,y);
    }
    place(g,x,y,0,1);
    for(var i=-2;i<=2;i++){
      var w=i%2?3:i?5:9,l=(i%2?14:i?6:11)*h*(1-u),b=i*12*h;
      place(g,b,0,0,1);
      poly(g,ink,[-w,0,-w,-l,w,-l,w,0]);
      for(var j=-1;j<=1;j++)oval(g,j*w*.57,-l*.48,.72,l*.18,gold);
      g.beginPath();g.moveTo(-w,-l);g.bezierCurveTo(-w*1.4,-l-w*.6,-w*.5,-l-w*.7,0,-l-w*1.3);
      g.bezierCurveTo(w*.5,-l-w*.7,w*1.4,-l-w*.6,w,-l);
      g.fillStyle=i?sea:jade;g.fill();g.strokeStyle=gold;g.lineWidth=1;g.stroke();
      star(g,0,-l-w*1.3,2.5,white);g.restore();
    }
    stroke(g,-36,0,36,0,3,4,brass,gold);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#142041',wood='#863732',red='#ec3948',gold='#ffc14d';
var cream='#fff3cb',teal='#086b79',ice='#73edff',blue='#2054c4',snow='#f6ffff';
D.skfx.sound('snowDrum',function(tone,noise){
  noise(.054,.17,660,1.2);tone(182,73,.22,'sine',.16);tone(90,51,.28,'sine',.12,.012);
},1.1);
D.clubFire={
  start:function(c,big){
    c.readBeat=D.clubFire.read;
    var a=c.clubFire={big:big,at:c.V.gclk,mark:c.V.gclk,n:0,fin:false,cut:false,id:c.u.id,
      wait:c.S.beats[0],heals:[],shields:[]};
    c.dim(.32).castPose(big?gold:ice);
    a.cast=c.v&&c.v.cast;
    c.fx('clubfire',{a:a,dur:a.wait+1.04});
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
      if(e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='seqEnd'||e.t==='atk'||e.t==='zoneTick')break;
      if(ids.indexOf(e.id)<0)continue;
      w=c.V.vu[e.id];
      if(!w||w.u.side!==c.u.side)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain&&a.heals.indexOf(e.id)<0)a.heals.push(e.id);
      if(e.t==='buff'&&e.s==='shd'&&e.p>0&&w.u.buffs.shd)a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:function(c){
    var a=c.clubFire;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function crystal(g,x,y,r,k){
  place(g,x,y,r,k);
  for(var i=0;i<6;i++){
    g.rotate(pi/3);
    poly(g,ice,[-1,0,-1.1,-3,-3,-6,0,-4,3,-6,1,-3,1,0]);
    poly(g,snow,[-1,0,0,-8,1,0]);
  }
  g.restore();
}
function flame(g,x,y,k,t,warm){
  place(g,x,y,sin(t)*.18,k);
  var tip=3*sin(t*1.7);
  for(var i=0;i<3;i++){
    g.fillStyle=i===2?snow:i?warm?gold:ice:warm?red:blue;
    g.beginPath();g.moveTo(0,6);
    g.bezierCurveTo(-11,4,-6,-5,-6,-9);
    g.quadraticCurveTo(-2,-4,-2,-7);
    g.quadraticCurveTo(-3,-12,tip+3,-16);
    g.bezierCurveTo(tip,-8,13,-1,0,6);g.fill();
    g.translate(0,1.5);g.scale(.64,.67);
  }
  g.restore();
}

function drum(g,a,t,d,still,lite){
  var up=still?.65:out(d/.32)*(a.fin?1:1-.88*ramp((t/a.wait-.74)/.26));
  var hit=still?0:1-out(d/.26),i;
  for(i=-1;i<=1;i+=2)stroke(g,-12,-23,-12+14*i,0,0,7,wood,gold);
  place(g,-13,-25,0,1+.09*hit);
  oval(g,-4,0,22,22,ink);oval(g,-4,0,20.4,20.5,red);
  oval(g,0,0,21,21,ink);oval(g,0,0,19.5,19.5,gold);oval(g,0,0,17,17,cream);
  if(!lite)for(i=0;i<16;i++)oval(g,18.2*cos(pi*i/8),18.2*sin(pi*i/8),.95,.95,wood);
  oval(g,0,0,13,13,blue);
  g.fillStyle=red;g.beginPath();g.arc(0,0,13,pi,2*pi);g.arc(6.5,0,6.5,0,pi,true);
  g.arc(-6.5,0,6.5,0,pi);g.fill();
  crystal(g,0,0,up,.95+hit*.6);g.restore();
  place(g,29,-7,-1.13+.97*up,1);
  poly(g,ink,[-3,3,-3,-18,-8,-23,-8,-42,0,-47,8,-42,8,-23,3,-18,3,3]);
  poly(g,wood,[-2,2,-2,-20,-6,-24,-6,-41,0,-45,6,-41,6,-24,2,-20,2,2]);
  for(i=0;i<3;i++){
    var y=-24-8*i;
    poly(g,gold,[-7,y-2,7,y-2,7,y+1,-7,y+1]);
    poly(g,cream,[-11,y,0,y-3,11,y,0,y+2]);
  }
  stroke(g,0,0,7,11,-4,4,red,gold);
  oval(g,0,1,3.4,3.4,gold);oval(g,0,1,2,2,teal);
  g.restore();
  if(!still)for(i=0;i<(lite?3:a.fin?12:7);i++){
    var u=(d*.91+i*.27)%1,x=-6+sin(i*7+u*3)*(a.fin?57:43);
    crystal(g,x,-61+u*65,i+u*2,(.54+.42*(i%2))*sin(u*pi));
  }
}

function fan(g,a,d,t,still,lite){
  var step=still?1:out(d/.29),close=still?0:a.fin?ramp((d-.41)/.45):0;
  var angle=(.31+.35*(a.n-1+step))*(1-.87*close),count=lite?8:14,i;
  for(i=0;i<count;i++){
    var b=angle/count,x=sin(b),y=cos(b),h=27+5*sin(i*2.1),j=27+5*sin((i+1)*2.1);
    place(g,0,0,-angle+(2*i+1)*b,1);
    poly(g,ink,[0,0,-54*x-.7,-54*y,54*x+.7,-54*y]);
    poly(g,i%2?cream:snow,[-15*x,-15*y,-51*x,-51*y,51*x,-51*y,15*x,-15*y]);
    poly(g,red,[-50*x,-50*y,-53*x,-53*y,53*x,-53*y,50*x,-50*y]);
    poly(g,i%2?teal:blue,[-15*x,-15*y,-h*x,-h*y,j*x,-j*y,15*x,-15*y]);
    stroke(g,0,0,-18*x,-18*y,0,2.7,wood,gold);
    if(!lite)stroke(g,-17*x,-17*y,-50*x,-50*y,0,.9,wood,gold);
    g.restore();
  }
  oval(g,0,-38,8,8,red);oval(g,0,-38,5,5,gold);
  for(i=-1;i<=1;i+=2){
    place(g,0,0,i*angle,1);
    stroke(g,0,3,0,-56,0,4,wood,gold);oval(g,0,-53,2,2,gold);
    g.restore();
  }
  oval(g,0,0,6,6,ink);oval(g,0,0,4.5,4.5,gold);oval(g,0,0,2.8,2.8,red);
  for(i=0;i<a.n;i++){
    var s=i===0?0:i===1?-1:1,q=a.fin?close:0,z=s*angle*.73;
    flame(g,51*sin(z)+s*q*43,-51*cos(z)-3+q*21,(i+1===a.n?.65+.35*step:1)*(1-.67*q),t*6+i,i===2);
  }
}
function badges(g,v,a,d,lite){
  var i,m,w;
  for(i=0;i<a.shields.length;i++){
    m=a.shields[i];w=v.vu[m.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==m.b||m.b.p<=0||m.b.t<=0)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    poly(g,ink,[-9,-4,0,-1,9,-4,7,1,0,5,-7,1]);
    poly(g,a.big?gold:ice,[-8,-3,0,0,8,-3,6,1,0,4,-6,1]);
    g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var k=v.calmN?1:out(d/.38),x=w.x*16+18,y=w.y*16+14-6*k;
    if(lite)oval(g,x,y,2,2,snow);
    else if(a.big)flame(g,x,y,.37+.08*a.n,d*5,a.fin);
    else crystal(g,x,y,k,.53+.15*a.n);
  }
}
D.skfx.kind('clubfire',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w||!a.n)return;
  var still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,t=v.gclk-a.at,d=v.gclk-a.mark;
  var x=w.x*16+8,y=w.y*16+8,top=y-(v.cam?v.cam.y:0),room=v.H/v.k-top;

  var below=room>104||top<51,k=Math.max(.33,Math.min(1,(below?room-22:top-26)/72));
  var left=v.cam?v.cam.x:0,right=left+v.W/v.k;
  if(x>=left&&x<=right)x=Math.max(left+54*k,Math.min(right-54*k,x));
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.61)/.36);
    place(g,x,y+(below?20+72*k:-24),0,k);
    if(a.big)fan(g,a,d,still?0:t,still,lite);
    else drum(g,a,t,d,still,lite);
    g.restore();
    badges(g,v,a,d,lite);
  }finally{g.restore();}
}});

M.solo.dokkaebi={floor:1,delay:.32,span:.79,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*6,p.y+6,p.x+s*19,p.y,p.pulse*12*s,2,blue,ice);
  },
  draw:function(g,p,t){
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
    var a=c.sunstring={big:big,x:f[0],y:f[1],angle:Math.atan2(dy,dx),len:len||16,
      at:c.V.gclk,wait:c.S.beats[0],shot:false,cut:false,marks:[],brands:[]};

    c.readBeat=D.sunstring.read;
    c.dim(big?.65:.32).castPose(big?gold:jade);
    a.cast=c.v&&c.v.cast;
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
        if(a.big&&ids.indexOf(e.id)>=0&&w.u.st.mark)a.brands.push({id:e.id,b:w.u.st.mark});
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
  cancel:function(c){
    var a=c.sunstring;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-.78,0,-.13,-.16,0,-1,.13,-.16,.78,0,.13,.16,0,1,-.13,.16]);g.restore();
}
function daylight(g,x,k,turn,lite){
  place(g,x,0,turn,k);
  if(!lite)for(var i=0;i<12;i++){
    g.rotate(pi/6);
    poly(g,i%2?red:gold,[9,-1, i%2?16:21,0,9,1]);
  }
  oval(g,0,0,11,11,ink);oval(g,0,0,10,10,gold);oval(g,0,0,8.7,8.7,red);
  oval(g,1,0,7.5,7.5,sun);oval(g,3,0,5,5,bone);g.restore();
}

function arrow(g,x,big){
  place(g,x,0,0,1);
  var col=big?red:jade,light=big?gold:mint;
  poly(g,ink,[-34,-1.7,-6,-1.7,-6,1.7,-34,1.7]);
  poly(g,light,[-34,-.78,-6,-.78,-6,.78,-34,.78]);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    poly(g,ink,[-34,0,-37,-5,-27,-4,-22,0]);
    poly(g,col,[-33,0,-35,-4,-28,-3,-23,0]);
    poly(g,light,[-30,0,-33,-4,-31,-4,-27,0]);
    poly(g,ink,[0,0,-13,-6,-10,0]);
    poly(g,i===1?bone:col,[-1,0,-11,-4.5,-8,0]);
    g.restore();
  }
  B.line(g,-13,0,0,0,1.1,gold,1);g.restore();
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
  edge(big?6:5,ink);edge(big?4.4:3.5,big?red:jade);edge(1.2,bone);
  poly(g,gold,[x-3,h-3,x+3,h-2,x+6,h+3,x,h+2]);
  if(big){
    stroke(g,11,10,20,h*.86,-8,6,lacquer,gold);
    stroke(g,8,h*.62,13,h+3,-7,5,red,bone);
    if(!lite)stroke(g,x,h-1,x-15,h+5,-6,4,red,gold);
  }
  for(var i=0;i<3;i++)B.line(g,8,2*i,14,2*i,1.55,i%2?ink:gold,1);
  g.restore();
}
D.skfx.kind('jumong_bow',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,d=a.shot?v.gclk-a.release:0;
  var t=still?1:out((v.gclk-a.at)/a.wait),draw=.65+.35*t;
  if(a.shot)draw=still?0:cos(66*d)*Math.exp(-16*d);
  var nock=-2-16*draw;
  place(g,x,y-3,a.angle,1);
  try{
    g.globalAlpha*=1-ramp((d-.18)/.41);
    if(a.big)daylight(g,-24,.58+.42*t,still?0:.55*t+d,lite);
    limb(g,a.big,draw,nock,1,lite);limb(g,a.big,draw,nock,-1,lite);
    if(!a.shot)arrow(g,nock+34,a.big);
  }finally{g.restore();}
}});
function impact(g,m,d,big,lite,still){
  var t=d-m.at;if(t<0)return;
  var q=still?0:out(t/.17),life=1-ramp((t-.13)/(big?.44:.27));
  if(!life)return;
  var c=m.ally?red:big?gold:jade;
  place(g,m.d,0,0,1);g.globalAlpha*=life;
  star(g,0,0,11*(1-q),bone);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,-2+4*q,1+3*q,9+5*q,5+5*q,2,2.8,c,bone);
    if(!lite&&big)stroke(g,2*q,3+3*q,5+5*q,6+8*q,3,2.4,red,gold);
    g.restore();
  }
  g.restore();
}
D.skfx.kind('jumong_arrow',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,d=v.gclk-a.release;
  if(a.cut||!a.shot)return;
  var head=still?a.len:a.instant?a.marks[a.marks.length-1].d+d*1000:16+d*1000;
  var tail=still?7:7+(a.len-7)*ramp((d-.15)/.38),end=Math.min(a.len,head),i;
  place(g,x,y-3,a.angle,1);
  try{
    g.globalAlpha*=1-ramp((d-(a.big?.58:.4))/.25);
    if(end-tail>1){
      stroke(g,tail,0,end,0,0,a.big?5:3,a.big?sun:sea,a.big?bone:mint);
      B.line(g,tail,0,end,0,1.12,bone,.94);
    }
    if(head<a.len+34)arrow(g,head,a.big);
    for(i=0;i<a.marks.length;i++)impact(g,a.marks[i],d,a.big,lite,still);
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

  draw:function(g,p,t){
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

function read(c,events,i){
  var a=c.bridgeCry,e,w;
  if(!a.fin)return;
  if(!a.big&&events[i].from){a.x=events[i].from[0];a.y=events[i].from[1];}
  while(++i<events.length){
    e=events[i];
    if(e.t==='seqEnd'||e.t==='skill'||e.t==='beat'||e.t==='ultPulse')break;
    if(e.t!=='wiHold'||e.by!==c.u.id||a.hits.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(w&&!w.u.dead)a.holds.push({id:e.id,dur:e.dur});
  }
}
D.bridgeCry={
  start:function(c,big){

    var z=c.e.from||[c.ux,c.uy],t=c.V.gclk,a=c.bridgeCry={x:z[0],y:z[1],big:big,
      at:t,mark:t,wait:c.S.beats[0],fin:false,cancel:false,n:0,hits:[],holds:[]};
    c.readBeat=read;
    c.dim(.32).castPose(amber);
    a.cast=c.v&&c.v.cast;
    c.fx('bridgecry',{x:a.x,y:a.y,a:a,dur:a.wait+1.09});
  },
  strike:function(c,last){
    var a=c.bridgeCry;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push(w.id);},13);
    if(!a.hits.length)return;
    var echo=a.big&&last;
    c.boom(echo?'quakeHit':'shout').shake(echo?.29:.13);
    if(!c.calm)c.light(a.x,a.y,34,echo?mist:amber,.4,.23);
    if(last)c.stop(echo?.052:.028);
  },
  cancel:function(c){
    var a=c.bridgeCry;a.cancel=true;
    if(c.v&&a.cast===c.v.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function line(g,x,y,b,c,col,w){
  g.beginPath();g.moveTo(x,y);g.lineTo(b,c);g.lineWidth=w;g.strokeStyle=col;g.stroke();
}

function drum(g,x,y,k,s,q,small){
  place(g,x,y,0,k);g.scale(s,1);
  poly(g,ink,[-12,18,-4,5,4,5,12,18,6,18,0,12,-6,18]);
  line(g,-10,17,0,7,plank,2);line(g,10,17,0,7,plank,2);
  if(!small){
    stroke(g,5,-8,20+q*6,-17-7*q,6,6,wine,red);
    stroke(g,7,-6,22+q*5,-6-5*q,7,4,red,gold);
  }
  oval(g,2,0,13,14,ink);oval(g,3,0,11,12,wine);oval(g,2,-1,10,11,red);
  place(g,-2+q*3,0,0,1);g.scale(1-q*.16,1+.06*q);
  oval(g,0,0,12,14,ink);oval(g,0,0,11,13,gold);
  oval(g,0,0,10,12,wine);oval(g,0,0,8,9.6,amber);
  oval(g,0,-.7,7.6,8.4,paper);
  if(!small)for(var i=0;i<12;i++)oval(g,9*cos(i*pi/6),11*sin(i*pi/6),.72,.72,gold);
  poly(g,red,[-5,0,0,-6,5,0,0,6]);oval(g,0,0,2,2,wine);
  g.restore();g.restore();
}

function span(g,s,r,fall,bend,small){
  g.save();g.scale(s,1);g.translate(r,0);
  g.rotate(-fall*.41);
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
  g.quadraticCurveTo(-r*.88,-11+9*fall,-r,-14+16*fall);
  g.lineWidth=2.1;g.strokeStyle=wood;g.stroke();
  g.lineWidth=.9;g.strokeStyle=gold;g.stroke();
  g.restore();
}
function water(g,r,q,small){
  oval(g,0,2,r,8,deep);oval(g,0,3,r*.93,6,jade);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,2,4,r,6,4,3,blue,mist);
    stroke(g,6,0,r*.84,-3,-4,4,blue,paper);
    if(q>.01){
      var h=q*21;
      poly(g,blue,[2,3,7,-h,11,-h*.3,22,-h*.8,17,-4,33,-h*.44,25,4]);
      stroke(g,4,4,8,-h,4,4,jade,mist);
      stroke(g,11,4,22,-h*.8,-2,6,mist,paper);
      if(!small)for(var i=0;i<3;i++)
        oval(g,13+i*5+q*12,-h*(1.3-i*.31),1.4,2.2,mist);
    }
    g.restore();
  }
}

function waves(g,echo,d,small,calm){
  if(d>=.49)return;
  var u=calm?.54:out(d/.49);
  g.save();g.globalAlpha*=1-ramp((d-.19)/.3);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<(small?1:3);i++){
      var r=echo?56-44*u+6*i:14+39*u-5*i;
      var h=r*.7+4;
      stroke(g,r*.55,-h,r*.55,h,echo?-r*.6:r*.83,6-1.4*i,
        echo?blue:wine,i===0?paper:echo?mist:gold);
    }
    g.restore();
  }
  g.restore();
}
function marks(g,v,a,x,y,d,calm){
  var i,w,b;
  if(d<.26)for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.u.veil||w.gone)continue;
    place(g,w.x*16+8-x,w.y*16+14-y,0,calm?.72:1);
    g.globalAlpha*=1-ramp(d/.26);
    poly(g,a.big&&a.fin?mist:gold,[-12,-7,-5,-2,-6,-6,0,-1,8,-6,5,-1,12,-4,6,2,-7,2]);
    g.restore();
  }
  for(i=0;i<a.holds.length;i++){
    b=a.holds[i];w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||d>=b.dur)continue;
    place(g,w.x*16+8-x,w.y*16+15-y,0,1);
    var h=calm?1:out(d/.16);
    rect(g,-8,-1,16,3,ink);rect(g,-7,0,14*h,1.5,b.dur>3?mist:gold);
    for(var s=-1;s<=1;s+=2){
      rect(g,s*(10-3*h)-1,-3,2,6,red);
      rect(g,s*(10-3*h)-1,-3,2,2,gold);
    }
    g.restore();
  }
}
D.skfx.kind('bridgecry',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var x=a.x*16+8,y=a.y*16+8,d=v.gclk-a.mark,t=v.gclk-a.at;
  var calm=v.calmN,small=calm||v.lowFx||v.lite||v.fxK<1;
  var echo=a.big&&a.fin,r=a.big?52:40,drop=echo?(calm?.48:ramp((d-.06)/.49)):0;
  var swell=calm||!a.n?0:sin(pi*Math.min(1,d/.39));
  var thump=calm||!a.n?0:1-ramp(d/.22),k=calm?1:.53+.47*out(t/.19);
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.5)/.46);
    if(a.n&&a.hits.length)waves(g,echo,d,small,calm);
    g.save();g.translate(0,26);g.scale(k,1);
    water(g,r+7,echo?swell:.4*swell,small);
    for(var s=-1;s<=1;s+=2){
      span(g,s,r,drop,3*swell,small);
      if(a.big)drum(g,s*r,-13,.96,s,thump,small);
    }
    if(!a.big)drum(g,0,4,.87,1,thump,small);
    if(echo&&drop>.05){
      g.translate(0,drop*13);
      water(g,22,swell,small);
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
      var d=50*sin(pi*u);
      stroke(g,x,y+21,x+d*s,y+11,-12,3,red,amber);
      oval(g,x+d*s,y+11,3,3,paper);
    }
  },
  draw:function(g,p,t){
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

function crest(g,big,q,small){
  var c=big?jade:blue,l=big?mint:sky;
  g.beginPath();g.moveTo(-34,7);
  g.bezierCurveTo(-14,3,-19,-20,4,-19);g.bezierCurveTo(15,-19,19,-10,14,-4);
  g.bezierCurveTo(12,-10,3,-11,3,-4);g.quadraticCurveTo(4,5,26,7);
  g.closePath();g.fillStyle=sea;g.fill();
  g.beginPath();g.moveTo(-29,6);
  g.bezierCurveTo(-10,-1,-14,-18,4,-17);g.lineTo(13,-12);
  g.bezierCurveTo(-4,-16,-3,5,14,6);g.fillStyle=c;g.fill();
  stroke(g,-23,5,6,-15,-9,7,l,foam);
  stroke(g,-14,6,5,-13,-8,3,c,l);
  g.beginPath();g.moveTo(-8,-15);g.bezierCurveTo(-4,-23,17,-23,15,-6);
  g.quadraticCurveTo(10,-17,5,-13);g.quadraticCurveTo(0,-18,-8,-15);
  g.fillStyle=foam;g.fill();
  stroke(g,-34,6,28,7,4,4,l,foam);
  if(!small)for(var i=0;i<7;i++){
    var x=-2+i*3+q*8,y=-18-((i*7)%5)*sin(q*pi)+q*q*17;
    oval(g,x,y,i%2?1:1.6,1.4,i%2?l:foam);
  }
}

function race(g,a,d,small,calm){
  var k=calm?1:out(d/.48),u=calm?.5:ramp(d/.75),i,h;
  if(d<.42){
    g.save();g.globalAlpha*=1-ramp((d-.13)/.29);
    for(i=0;i<(a.big?2:1);i++){
      h=a.big?(i?1:-1):0;
      stroke(g,43,8+h*18,0,5,h*16,18,sea,a.big?jade:blue);
      stroke(g,43,9+h*18,0,6,h*17,8,a.big?mint:sky,foam);
    }
    g.restore();
  }
  place(g,0,6,0,1);g.scale(a.flowX<0?-1:1,1);
  g.rotate(Math.atan2(a.flowY,Math.abs(a.flowX)));
  for(i=0;i<(a.big?2:1);i++){
    h=a.big?(i?1:-1):0;
    place(g,38*k,h*(15-5*k),-h*.28,.7+.44*k);
    crest(g,a.big,u,small);g.restore();
  }
  g.restore();
}

function wakes(g,a,v,d,small,calm){
  var list=a.fin?a.push:a.pull,i,q,w;
  if(d<.5){
    g.save();g.globalAlpha*=1-ramp((d-.16)/.34);
    for(i=0;i<list.length;i++){
      q=list[i];
      var x=q.x*16+8,y=q.y*16+14,x1=q.tx*16+8,y1=q.ty*16+14;
      stroke(g,x,y,x1,y1,6,7,a.big?jade:blue,foam);
      if(!small)stroke(g,x,y,x1,y1,-3,4,sky,foam);
      var k=calm?1:out(d/.19);
      oval(g,x+(x1-x)*k,y+(y1-y)*k,3,1.5,foam);
    }
    g.restore();
  }
  if(!a.fin||d>=.46)return;
  for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.gone||w.u.veil)continue;
    q=calm?.65:out(d/.24);
    place(g,w.x*16+8,w.y*16+14,0,1);
    g.globalAlpha*=1-ramp((d-.14)/.32);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,1,s*(6+5*q),-4-9*q,s*6,6,a.big?mint:sky,foam);
      if(!small)oval(g,s*(5+4*q),-8-5*q,1.4,1.8,foam);
    }
    g.restore();
  }
}
X.kind('sluice',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var d=v.gclk-a.mark,t=v.gclk-a.at,k=calm?1:ramp(t/a.span),x=a.x*16+8,y=a.y*16+8;
  var h=a.fin?(calm?1:out(d/.19)):0,i;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.34)/.57);
    place(g,x,y,0,1);g.scale(a.s,1);
    g.save();g.globalAlpha*=.23+.29*k;
    oval(g,0,6,17+19*k,10+14*k,a.big?jade:blue);g.restore();
    for(i=0;i<(small?2:5);i++){
      var r=4+i*4+8*k,z=2*pi*i/5+(calm?0:t*3);
      stroke(g,-r*cos(z),6-r*sin(z)*.67,r*cos(z),6+r*sin(z)*.67,r*1.4,2.4,a.big?mint:sky,foam);
    }
    if(!a.fin||d<.53){
      g.save();if(a.fin)g.globalAlpha*=1-ramp((d-.19)/.34);
      for(i=0;i<(a.big?2:1);i++){
        place(g,43,a.big?(i?29:-7):15,0,(a.big?.8:1)*(calm?1:.8+.2*out(t*6)));
        gate(g,a.big,k,h,calm?0:t,small);g.restore();
      }
      g.restore();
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
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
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
  draw:function(g,p,t){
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

function plan(s){
  var times=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var p=D.ultPart({tempo:t,bi:i,sub:j,at:s.beats});
    times.push(p?p.at:s.beats[i]);
  }
  return times;
}
function read(c,events,i){
  var a=c.fleet,e,w;
  if(!a.fin)return;
  while(++i<events.length){
    e=events[i];
    if(e.t==='seqEnd'||e.t==='skill'||e.t==='beat'||e.t==='ultPulse')break;
    if(e.t!=='buff'||e.s!=='atk'||!(e.p>0))continue;
    w=c.V.vu[e.id];
    if(w&&w.u.side===c.u.side&&!w.u.dead&&a.flags.indexOf(e.id)<0)a.flags.push(e.id);
  }
}
D.tideFleet={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||z;

    var x=end[0]-z[0],y=end[1]-z[1],r=Math.hypot(x,y),v=c.V;
    var a=c.fleet={x:z[0],y:z[1],dx:r?x/r:c.dx,dy:r?y/r:c.dy,len:r*16,big:big,
      plan:plan(c.S),at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,hits:[],flags:[]};
    if(big)c.readBeat=read;
    c.dim(big?.28:.36).castPose(foam).sfx('water');
    a.cast=c.v&&c.v.cast;
    var span=a.plan[a.plan.length-1]+1.02;
    c.fx('yisunsin_volley',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
    c.fx('yisunsin_wave',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
  },
  hit:function(c,last){
    var a=c.fleet;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16});
    },12);
    if(!a.hits.length)return;
    if(!a.big||a.n%3===1)c.boom('boom');
    if(last){
      c.boom('water').shake(a.big?.26:.16).stop(a.big?.05:.03);
      if(!c.calm)c.light(c.cx,c.cy,34,foam,.48,.24);
    }
  },
  cancel:function(c){
    var a=c.fleet;a.cancel=true;
    if(c.v&&a.cast===c.v.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function ship(g,turtle,spent,small,wind){
  stroke(g,-22,5,16,5,3,6,sea,foam);
  if(turtle){
    poly(g,ink,[-15,-2,-10,-10,-1,-13,8,-11,14,-4,14,0]);
    poly(g,jade,[-13,-3,-9,-9,-1,-11,7,-10,13,-3]);
    for(var i=-2;i<=2;i++){
      var x=i*4,y=-11+Math.abs(i);
      poly(g,steel,[x-2,y+3,x,y+1,x+2,y+4,x,y+6]);
      if(!small)poly(g,cream,[x-1,y+1,x+.5,y-4,x+1,y+1]);
    }
    poly(g,ink,[9,-3,14,-13,23,-11,24,-6,17,-6,12,0]);
    poly(g,gold,[10,-3,15,-12,22,-10,23,-7,16,-8,12,-1]);
    poly(g,red,[16,-10,10,-14,14,-8]);rect(g,17,-10,2,2,ink);
  }else{
    rect(g,-3,-27,2.2,25,ink);
    poly(g,spent?sea:red,[-2,-27,-13,-27+wind,-10,-24,-14,-22,-2,-23]);
    var h=spent?12:21;
    poly(g,ink,[-11,-h,7,-h,11,-6,-11,-4,-8,-13]);
    poly(g,spent?steel:cream,[-9,-h+1,6,-h+1,9,-7,-9,-6,-6,-13]);
    poly(g,spent?jade:gold,[-9,-h+1,-4,-h+1,-5,-7,-9,-6,-6,-13]);
    if(!small)for(var j=0;j<(spent?1:3);j++)rect(g,-7,-h+3.2+j*4,15,1,spent?deep:wine);
  }
  poly(g,ink,[-17,-6,-11,-4,12,-4,18,-7,13,4,-12,4]);
  poly(g,wine,[-15,-3,15,-3,11,2,-11,2]);
  rect(g,-13,-4,27,1.5,gold);
  for(var m=-9;m<=9;m+=6)rect(g,m,-1.8,3,2.6,ink);
  stroke(g,-17,6,20,1,4,3,surf,white);
}

function fleet(g,a,t,d,calm,small){
  var big=a.big,open=calm?1:out(t/(big?.23:.34)),fold=a.fin?ramp(d/.58):0;
  if(fold===1)return;
  g.save();g.globalAlpha*=1-fold;
  var ships=big?a.plan.length:6;
  for(var i=0;i<ships;i++){
    var n=big?i:i<3?0:1,j=i%3+(big&&i>=6?3:0),side=(i<3||i>=9)?-1:1;
    var spent=n<a.n,lead=Math.min(a.plan[n],big?.175:.32),u=1-(a.plan[n]-t)/lead;
    var fire=!calm&&!spent&&u>0&&u<1,release=spent&&a.n===n+1&&!calm?1-ramp(d/.15):0;
    var kick=fire?sin(pi*u):0,wind=calm?0:sin(t*14+i*2.1);
    var ahead=big?-26+j*22:-28+j*(12+14*open);
    var spread=big?30+5*sin(pi*j/5):15+j*11*open;
    ahead+=open*8-8-(calm?0:fold*14);
    var off=side*(spread*(.72+.28*open)+kick*4+release*2);
    var x=a.dx*ahead-a.dy*off,y=a.dy*ahead+a.dx*off+wind*.9;
    var k=big?(j===5?.64:.54):(j===2?.89:.73),turtle=j===(big?5:2);
    var dir=a.dx<0?-1:a.dx>0?1:side*a.dy;
    place(g,x,y,wind*.044,k);g.scale(dir,1);
    ship(g,turtle,spent,small,wind*2);
    g.restore();
    if(!fire)continue;
    var target=a.len*(big?.14+.72*j/5:.23+.31*j);
    var dx=a.dx*target-x,dy=a.dy*target-y,arc=big?8:19;

    var px=x+u*dx,py=y+u*dy-4*arc*u*(1-u);
    var m=Math.max(0,u-.34);
    stroke(g,x+m*dx,y+m*dy-4*arc*m*(1-m),px,py,-1,small?1.2:2.1,red,cream);
    oval(g,px,py,2.7,2.7,ink);oval(g,px-.6,py-.8,1.5,1.5,gold);
    if(!small&&u<.62){
      oval(g,x,y,6*(1-u),5*(1-u),red);oval(g,x,y,4*(1-u),4*(1-u),cream);
    }
  }
  g.restore();
}
function lane(g,a,t,d,small,calm){
  if(!a.len)return;
  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  var l=a.len*(calm?1:out(t/.26)),h=calm?0:sin(t*14);
  g.globalAlpha*=a.fin?1-ramp((d-.1)/.54):.83;
  stroke(g,0,0,l,0,0,13,deep,sea);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,s*4,l,s*4,s*(6+h),4,surf,foam);
    if(!small)for(var i=0;i<4;i++){
      var x=l*((i*.25+(calm?0:t*.81))%1);
      stroke(g,x,s*5,Math.min(l,x+12),s*4,s*h,1.4,foam,white);
    }
  }
  g.restore();
}
function volley(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    lane(g,a,t,d,small,calm);
    fleet(g,a,t,d,calm,small);
  }finally{g.restore();}
}

function splash(g,k,seed,small,calm){
  var h=calm?7:5+12*sin(pi*k),r=calm?6:4+5*k;
  oval(g,0,0,r+2,3,sea);oval(g,0,0,r,1.8,foam);
  for(var s=-1;s<=1;s+=2){
    var m=h*((seed%2?1:-1)===s?.8:1);
    stroke(g,s*2,0,s*(r+1),-m,-s*6,5,surf,white);
    if(!small)oval(g,s*(r+3),-m-2,1.15,1.7,foam);
  }
}
function flags(g,a,v,d){
  var h=v.calmN?1:out(d/.32);
  for(var i=0;i<a.flags.length;i++){
    var w=v.vu[a.flags[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,(w.x-a.x)*16-8,(w.y-a.y)*16+6,0,h);
    rect(g,-1,-10,2,11,ink);
    poly(g,wine,[0,-11,-9,-12,-6,-8,-9,-5,0,-6]);
    poly(g,gold,[0,-11,-7,-11,-4,-9,-6,-7,0,-8]);g.restore();
  }
}
function wave(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||!a.n)return;
  var d=v.gclk-a.mark,k=d/(a.fin?.43:a.big?.16:.31),calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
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
    g.globalAlpha*=1-ramp((d-.36)/.5);
    if(!a.big){
      place(g,0,5,Math.atan2(a.dy,a.dx),1);
      for(var s=-1;s<=1;s+=2)
        stroke(g,0,s*27,a.len,0,s*(calm?13:22*(1-out(d/.45))),6,sea,foam);
      g.restore();
    }else flags(g,a,v,d);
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

  draw:function(g,p,t){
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
var flags=[red,green,blue],stone=['#984826','#146f67','#3c5489'],rim=['#ffa951','#69deba','#9dbef7'];
function spark(g,x,y,k){
  place(g,x,y,0,k);poly(g,ivory,[-1,0,-.21,-.18,0,-1.25,.19,-.18,1,0,.19,.19,0,1.25,-.2,.19]);g.restore();
}

function stage(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=a.x*16+8-cam.x,ty=a.y*16+8-cam.y;
  var room=a.dy?Math.max(tx,w-tx):Math.max(ty,h-ty);
  a.side=a.dy?(tx>w/2?-1:1):(h-ty<48&&ty>h-ty?-1:1);
  if(!a.dy&&a.side>0)room=h-ty;
  a.scale=Math.max(.46,Math.min(1,(room-17)/54));
  a.edge=12+54*a.scale;
}
D.sillaBlade={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.sillaBlade={x:f[0],y:f[1],dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      length:16*Math.max(1,c.tiles.length),big:big,at:c.V.gclk,mark:c.V.gclk,end:b[b.length-1],
      beats:[],hits:[],gifts:[],cut:false,fin:false,dash:null};
    stage(c.V,a);
    c.readBeat=D.sillaBlade.read;
    c.dim(big?.47:.23).castPose(gold).sfx('charge');a.cast=c.v&&c.v.cast;
    c.fx('silla_ridge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+1});
    c.fx('silla_edge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+.83});
  },
  tap:function(c,last){
    var a=c.sillaBlade;
    a.mark=c.V.gclk;a.beats.push(a.mark);a.fin=last;
    if(last){
      c.boom('sword').light(c.cx,c.cy,34,gold,.52,.36);
      if(c.ids&&c.ids.length)c.shake(a.big?.27:.16).stop(.045);
    }else c.sfx(a.big&&a.beats.length%2===0?'guard':'quakeHit');
  },
  read:function(c,events,i){
    var a=c.sillaBlade,w,e,ids=events[i].ids||[],hits=[];
    a.hits.push(hits);
    while(++i<events.length){
      e=events[i];
      if(e.t==='skill'||e.t==='beat'||e.t==='ultPulse'||e.t==='atk'||e.t==='seqEnd'||e.t==='zoneTick')break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        hits.push([w.x*16+8,w.y*16+6]);
      if(!a.fin)continue;

      if(e.t==='leap'&&e.id===c.u.id&&e.dash)a.dash=[e.x,e.y];
      if(e.t==='buff'&&e.s==='atk'&&e.p>0&&w.u.side===c.u.side&&w.u.buffs.atk)
        a.gifts.push({id:e.id,b:w.u.buffs.atk});
    }
  },
  cancel:function(c){
    var a=c.sillaBlade;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};

function blade(g,big,k,wave){
  var l=big?51:39;
  poly(g,ink,[-3,1,-3,-l,0,-l-7,4,-l+3,4,1]);
  poly(g,big?gold:sky,[-2,0,-2,-l,.3,-l-5,3,-l+3,3,0]);
  poly(g,ivory,[0,0,.3,-l-5,3,-l+3,3,0]);
  B.line(g,-1,0,-1,-l+1,.95,big?bronze:blue,1);
  if(big)for(var i=0;i<3;i++)spark(g,.2,-10-i*10,k>i?3.4:1.3);
  poly(g,ink,[-9,-4,-2,-2,2,-2,9,-4,7,2,2,3,2,13,-2,13,-2,3,-7,2]);
  poly(g,gold,[-8,-3,0,-1,8,-3,6,1,0,2,-6,1]);
  for(var j=0;j<3;j++)B.line(g,-2,3+j*3,2,5+j*3,1.7,red,1);
  B.ring(g,0,15,4,3.3,ink,1);B.ring(g,0,15,4,1.9,gold,1);
  stroke(g,0,19,-14+wave,26,6,5,red,gold);
  stroke(g,0,19,5+wave,29,-5,3,red,gold);
}
function pennant(g,i,k,b){
  B.line(g,0,0,0,-13*k,2,ink,1);B.line(g,0,0,0,-13*k,1,sun,1);
  place(g,0,-13*k,0,k);
  poly(g,ink,[-1,-1,10,-1+b,15,-2+b,12,3,15,8+b,0,7]);
  poly(g,flags[i],[0,0,10,b,13,-1+b,10,3,13,7+b,0,6]);
  stroke(g,0,1,12,b,2,1.35,sun,ivory);
  poly(g,ivory,[2,3,5,1,8,3,5,5]);g.restore();
}
function peak(g,i,up,lit,split,wave,big,small){

  var h=(big?(i===1?34:27):25+i*3)*up,b=Math.max(.5,h*.43);
  poly(g,ink,[-17,1,-12,-b+3,0,-b-1,13,-b-3,18,1]);
  poly(g,stone[i],[-15,0,-11,-b+4,12,-b-2,16,0]);
  poly(g,rim[i],[-14,0,-10,-b+4,-4,-b+3,-9,-1]);
  if(split)stroke(g,-13,-b+3,13,-b-3,0,3,bronze,sun);
  place(g,-10*split,5*split,0,1);
  poly(g,ink,[-12,-b+3,-9,-h*.66,-5,-h*.77,-2,-h,2,-h+1,9,-h*.68,13,-b-3]);
  poly(g,stone[i],[-11,-b+2,-8,-h*.64,-1,-h+1,8,-h*.65,12,-b-4]);
  poly(g,rim[i],[-10,-b+2,-7,-h*.65,-1,-h+1,0,-h*.68,-4,-b+1]);
  poly(g,ivory,[-6,-h*.76,-2,-h,2,-h+2,5,-h*.73,0,-h*.82,-3,-h*.74]);
  if(lit){
    if(!small)poly(g,gold,[-12,-b+3,13,-b-3,0,-b,4,-h*.69,-2,-b+1]);
    if(big){
      place(g,-2,-h,0,1);pennant(g,i,lit,wave);g.restore();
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
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=still||v.lite||v.lowFx||v.fxK<1,n=a.beats.length;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0,q=a.fin?(still?1:out(d/.18)):0;
  var wave=still?0:sin(t*10),split=a.fin?(still?1:out(d/.32)):0;
  g.save();
  try{
    if(a.dash&&!still&&d<.4){
      var run=out(d/.4);
      stroke(g,a.x*16+8,a.y*16+14,a.dash[0]*16+8,a.dash[1]*16+14,5,7*(1-run),a.big?gold:jade,ivory);
    }
    path(g,a);
    g.globalAlpha*=1-ramp((d-.25)/.45);
    g.translate(0,a.edge);
    stroke(g,4,1,a.length+7,1,2,5,ink,gold);
    for(var i=0;i<(a.big?3:2);i++){
      var index=i*(a.big?2:1);
      if(index>=n)break;
      var up=still?1:.28+.72*out((v.gclk-a.beats[index])/.125);
      var lit=!a.big?1:n>index+1?(still?1:.36+.64*out((v.gclk-a.beats[index+1])/.11)):0;
      var x=a.length*(i+.65)/(a.big?3:2);
      place(g,x,0,0,a.scale);
      peak(g,a.big?i:2-i,up,lit,split,wave,a.big,small);
      if(!small&&up<1)for(var j=0;j<4;j++){
        var h=sin(pi*up)*(12+4*j);
        oval(g,(j%2?1:-1)*(7+up*(12+j)),-h,1.5,2,rim[i]);
      }
      g.restore();
    }
    var k=still?1:out(t/.2),hold=still?0:ramp((t/a.end-.65)/.35);
    place(g,-2+q*(a.length*.72),-a.scale*(17+9*(1-q)),(-.25-.38*hold+q*(1.82+.38*hold)),(.6+.4*k)*a.scale*.74);
    blade(g,a.big,n/2,4*wave);g.restore();
    if(a.fin)stroke(g,0,-10*a.scale,a.length+9,-17*a.scale,-5,6*(1-.7*q),gold,ivory);
  }finally{g.restore();}
}});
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
D.skfx.kind('silla_edge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=still||v.lite||v.lowFx||v.fxK<1,i,j,d=v.gclk-a.mark;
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
        stroke(g,-8,0,9,0,0,3.2,a.big?gold:jade,ivory);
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
    var h=i?16:22;
    B.line(g,0,0,0,-h,4,bronze,1);B.line(g,0,0,0,-h,2.4,sun,1);
    for(var j=1;j<3;j++)for(var s=-1;s<=1;s+=2){
      var y=-h*j/3;
      poly(g,gold,[0,y,s*5,y-4,s*5,y-8,s*7,y-8,s*7,y-3,0,y+3]);
      oval(g,s*6,y-6,1.25,1.3,ivory);
    }
    oval(g,0,-h,3.5,3.5,gold);oval(g,0,-h,2.3,2.3,flags[i+1]);
    g.restore();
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
M.solo.kimyusin={floor:1,delay:.26,span:.92,
  scene:function(g,p){
    if(p.landed)return;
    var f=p.from;
    for(var i=-1;i<=1;i+=2)stroke(g,f[0]*16+8+i*12,f[1]*16+14,f[0]*16+8,f[1]*16+16,i*5,2,bronze,gold);
  },
  draw:function(g,p,t,v){
    var a={x:p.from[0],y:p.from[1]},end=p.tiles&&p.tiles[p.tiles.length-1]||p.from;
    a.dy=end[1]-a.y;stage(v,a);
    var x=(end[0]+a.x)*8+8,y=(end[1]+a.y)*8+8;
    var h=(a.edge-14*a.scale)*a.side;
    place(g,x+(a.dy?h:0),y+(a.dy?0:h),0,a.scale*(.86+.23*sin(t*pi)));
    crown(g,t);g.restore();
  }
};
})(DS);

;document.getElementById('firstLight').parts++;
