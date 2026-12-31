
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,stamp=P.stamps(true),B=D.stellar.brush;
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#141733',blue='#234db4',sky='#65bdff',ice='#aeffff',white='#fffce3';
var gold='#ffca4a',brass='#ae5924',red='#dc3346',navy='#1c315f';
function gem(g,x,y,r,c){
  poly(g,c,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5]);
}

function hilt(g,big){
  P.rect(g,-19,-2,19,4,ink);P.rect(g,-18,-1,18,2,blue);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-4,0,-5,11,8,18,4,11,13,11,7,6,17,5,3,0]);
    poly(g,brass,[-3,0,-4,10,6,16,2,9,11,10,4,4,15,5,2,0]);
    poly(g,gold,[-3,0,-3,9,5,14,0,7,9,9,1,2,13,5,2,0]);
    poly(g,white,[-2,2,-2,8,3,12,0,7,5,7]);
    if(big){
      poly(g,blue,[3,12,12,13,27,9,18,15,33,12,20,19,9,19,16,24,5,20]);
      poly(g,ice,[3,12,12,12,27,9,12,15,6,15,20,16,33,12,20,18,8,18,15,23,6,19]);
      poly(g,white,[6,14,10,12,27,9,12,14]);
    }
    g.restore();
  }
  gem(g,-18,0,3,gold);gem(g,0,0,6,ink);gem(g,0,0,5,gold);gem(g,0,0,3,red);
  gem(g,-1,-1,1,white);
  for(var j=0;j<3;j++)gem(g,-7-3*j,0,1,gold);
}
function steel(g){
  poly(g,ink,[0,-7,9,-9,77,-5,100,0,77,5,9,9,0,7]);
  poly(g,gold,[0,-6,9,-8,78,-4,99,0,78,4,9,8,0,6]);
  poly(g,white,[0,-5,9,-7,78,-3,97,0,78,3,9,7,0,5]);
  poly(g,ice,[4,0,96,0,76,3,9,7,0,5]);
  poly(g,sky,[9,4,78,2,9,6]);
  poly(g,blue,[2,0,13,-2,87,0,13,3]);
  poly(g,white,[20,0,88,0,20,1]);
  for(var j=0;j<3;j++)gem(g,9+4*j,0,1,white);
}
function blade(g,l,k,big){
  g.save();g.scale(l/100,k*1.13);stamp(g,'edge',0,-10,101,20,steel);g.restore();
  g.save();g.scale(k,k);stamp(g,big?'king':'hilt',-22,-25,56,50,hilt,big);g.restore();
}
function stone(g,t,calm){
  var q=calm?0:out(t/.18);
  place(g,12,-20-q*15,pi/2+.21*q,1);
  blade(g,23,.61,false);g.restore();
  place(g,12,4,0,1);
  poly(g,ink,[-16,5,-11,-7,-3,-10,10,-8,16,4,2,7]);
  poly(g,'#57678f',[-14,4,-10,-6,0,-5,14,3,3,6]);
  poly(g,'#b2cfdf',[-10,-6,-1,-9,9,-7,13,3,4,-3,0,3,-3,-4]);
  poly(g,ink,[-4,-7,4,-7,-1,-4,1,-1,-3,4,-1,-1,-5,-4]);
  stroke(g,0,-7,-3,4,-2,1+2*q,gold,white);g.restore();
}
function oak(g){
  oval(g,0,4,40,24,ink);oval(g,0,3,39,23,brass);oval(g,0,0,40,24,gold);
  oval(g,0,0,38,22,navy);oval(g,0,0,27,16,brass);oval(g,0,0,26,15,ink);
  for(var i=0;i<12;i++){
    var r=i*pi/6;
    gem(g,33*cos(r),19*sin(r),2.4,blue);
    r+=pi/12;stroke(g,26*cos(r),15*sin(r),39*cos(r),23*sin(r),0,2,brass,gold);
  }
}
function knight(g){
  poly(g,ink,[-7,-1,0,-1,2,-3,14,-2,22,0,14,2,2,3,0,1,-7,1]);
  poly(g,sky,[0,-2,14,-1.4,21,0,14,1.4,0,2]);
  poly(g,white,[0,-2,14,-1.4,21,0,0,0]);
  poly(g,gold,[-6,0,1,-1,4,-6,-1,-5,-1,5,4,6,1,1]);
  gem(g,0,0,1.5,red);
}

function oath(g,a,t,d,calm){
  var close=a.fin?1:calm?0:ramp((t-a.split-.27)/(a.end-a.split-.27));
  var k=calm?1:.72+.28*out(t/.16),c=cos(a.r),s=sin(a.r);
  place(g,0,4,0,k);
  if(a.fin)g.globalAlpha*=1-ramp((d-.04)/.36);
  stamp(g,'oak',-41,-25,82,54,oak);
  for(var i=0;i<12;i++){
    var side=i%2?1:-1,r=side*((i>>1)+1)*pi/6,x=33*cos(r),y=19*sin(r);
    if(i===11){x=33;y=0;}
    if(i<a.n){gem(g,x,y,3,gold);gem(g,x,y,1.5,white);}
    if(i===11||a.fin)continue;
    var u=i>=a.n?0:calm?1:out((t-a.times[i])/.28);
    var z=ramp((close-.04*i)/.6);
    if(z>=1)continue;
    var dx=11+i*(a.len-22)/10+9*z,dy=side*(26+10*sin(i*pi/10))*(1-z);
    var rot=a.r-side*1.04*(1-z),turn=rot-r;
    place(g,x+(c*dx-s*dy-x)*u,y+(s*dx+c*dy-y-4)*u,r+Math.atan2(sin(turn),cos(turn))*u,.76+.24*u);
    stamp(g,'knight',-8,-7,31,14,knight);g.restore();
  }
  g.restore();
}
function swing(g,a,t,d,small,calm){
  var big=a.big,n=a.n,fin=a.fin,l=a.len+5,k=1,x=11,r=0;
  if(big&&n<11)return;
  if(big){
    var q=fin?1:ramp((t-a.split)/(a.end-a.split));
    if(!fin){x-=14*q;l*=.28+.6*q;k=.54+.61*q;}
    else{x+=calm?0:8*sin(pi*out(d/.31));k=1.32;}
  }else if(!fin){
    var u=out(d/.19);
    r=n===1?.29*(1-u):n===2?-.96*ramp(d/.19):-.96*(1-ramp(d/.19));
    k=n===1?.72:.88;
  }
  if(calm)r=0;
  var power=fin?1-ramp(d/.34):big?q:1-ramp(d/.21);
  if(fin)g.globalAlpha*=1-ramp((d-.26)/.36);
  g.translate(x,-3);
  if(!big&&!calm&&n>1){

    g.save();g.globalAlpha*=.33*power;g.fillStyle=n===2?sky:gold;
    g.beginPath();g.moveTo(0,0);g.arc(0,0,l,n===2?r:-.96,n===2?0:r);g.fill();g.restore();
  }
  g.rotate(r);
  if(!small){
    g.save();g.globalAlpha*=.55+.3*power;
    for(var side=-1;side<=1;side+=2){
      stroke(g,8,side*9*k,l*.85,side*2,side*(5+11*power),3+2*power,blue,ice);
      stroke(g,5,side*13*k,l*.68,side*4,side*(6+14*power),2*power,gold,white);
    }
    g.restore();
  }
  blade(g,l,k,big);
  if(!small)B.spark(g,l-2,0,5+5*power,white,.95);
}
function cut(g){
  stroke(g,-7,15,8,-15,4,6,gold,white);B.spark(g,2,-1,8,ice,.95);
}
X.kind('roundtable',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    g.translate(x,y);
    if(p.floor){oath(g,a,t,d,calm);return;}
    if(!a.n){if(!a.big)stone(g,t,calm);return;}
    g.save();g.rotate(a.r);
    if(a.big&&!a.fin&&a.n<11)stroke(g,3,0,a.len+6,0,0,10,blue,white);
    swing(g,a,t,d,small,calm);g.restore();
    g.globalAlpha*=1-ramp(d/(a.fin?.28:.13));
    for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i];
      place(g,h.x,h.y,a.n%2?0:-1.05,a.fin?1:.62);
      stamp(g,'cut',-11,-16,23,32,cut);g.restore();
    }
  }finally{g.restore();}
}});
function crest(g){
  poly(g,ink,[-11,-7,0,-11,11,-7,10,5,0,14,-10,5]);
  poly(g,gold,[-10,-6,0,-10,10,-6,9,5,0,12,-9,5]);
  poly(g,blue,[-8,-5,0,-8,8,-5,7,4,0,10,-7,4]);
  poly(g,sky,[0,-8,8,-5,7,4,0,10]);
  poly(g,gold,[-6,-4,-3,-1,0,-6,3,-1,6,-4,4,3,-4,3]);
  gem(g,0,0,1.6,red);
}

function brace(g,a,w,v,front,spn,pose){
  var hit=!v.calmN&&pose==='hit',q=v.calmN?0:1-ramp((v.gclk-a.mark-.22)/.46);
  place(g,hit?5:4,-4-6*q,hit?-.26:0,(hit?.5:.31)+q*.26);
  stamp(g,'crest',-12,-12,24,27,crest);g.restore();
}
function read(c,events,i){
  var a=c.table;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type==='magic'){
      var w=c.V.vu[e.id];
      if(w&&!w.u.veil&&c.ids.indexOf(e.id)>=0)a.hits.push({id:e.id,x:(w.x-a.x)*16,y:(w.y-a.y)*16});
    }
    if(a.fin&&e.t==='buff'&&e.s==='def'&&M.bestow(c,events,i,'def',brace))a.party.push(e.id);
  }
}
function strike(c,last,beat){
  var a=c.table;
  a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.n++;a.fin=last;a.hits=[];
  if(!beat)return;
  if(!c.calm)c.lunge(cos(a.r),sin(a.r));
  if(!last){
    c.sfx(a.big?'slash':'soroCut').shake(.16);
    M.windup(c,'back',a.big?.6:.16,4);return;
  }
  c.boom('yoruCut').light(c.cx,c.cy,40,white,.58,.3).shake(a.big?.35:.24).stop(a.big?.08:.055);
  c.at(.25,function(){if(a.party.length&&!c.V.sim.result)c.sfx('shield');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('arthur',big),{tier:big?5:4,guest:'arthur',own:1,
    motion:big?'열한 검을 모아 한 번에 찌르기':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats;
      c.dim(big?1.28:.88).castPose(gold).sfx('leap').light(c.ux,c.uy,34,gold,.48,.36);
      var a=M.bindCast(c,'table',read,{mark:c.V.gclk,split:b[0],end:b[b.length-1],n:0,big:big,fin:false,cancel:false,
        x:c.ux,y:c.uy,r:c.ang,len:c.S.len*16,times:[],hits:[],party:[]});
      M.windup(c,'back',big?.1:.17,4);
      if(big)c.fx('roundtable',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,L:0,floor:1,dur:a.end+.41,a:a});
      c.fx('roundtable',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.end+.65,a:a});
    },
    pulse:function(c){strike(c,false,false);},
    beat:function(c,i,last){strike(c,last,true);},
    cancel:function(c){c.table.cancel=true;M.cancelCast(c);}
  });
});
M.solo.arthur={delay:.23,span:.68,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*14,p.y+3,p.x+s*8,p.y-10,s*9,2+2*p.pulse,blue,gold);
  },
  draw:function(g,p,t,v){
    var a=p.table,w=a&&v.vu[a.id],r=w&&M.worn(v,w,'plate');
    if(!r||r.a!==a)return;
    var q=out(t/.4),k=1-ramp((t-.66)/.34);
    place(g,p.x,p.y-15-5*q,0,.55+.35*q);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s*q*k,1);
      poly(g,gold,[5,-3,18,-4,32,-11,26,-2,17,2,27,0,20,6,10,7,5,5]);
      poly(g,white,[7,-2,19,-3,30,-9,22,-1,10,3]);g.restore();
    }
    stamp(g,'crest',-12,-12,24,27,crest);B.spark(g,0,-9,6*k,white,k);
    g.restore();
  }
};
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

;document.getElementById('firstLight').parts++;
