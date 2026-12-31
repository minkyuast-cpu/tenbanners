// 아서 왕. 바위에서 뽑아 올려 벤 뒤 내려친다. 각성하면 열한 자루가 한 칼날에 포개진다.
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
// 검신과 손잡이를 따로 찍어 끝을 뻗어도 금빛 용 날개와 붉은 보석은 늘어나지 않는다.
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
// 원탁에서 한 자루씩 뽑아 길 양옆에 세운다. 마지막 한 자리는 왕의 검이 나갈 때 밝힌다.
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
    // 위쪽으로 벤 자리에 빛이 잠깐 남았다가 칼등을 따라 반대로 접힌다.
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
// 방어가 오른 아군에게만 왕관 방패가 붙는다. 피격 자세에서는 앞으로 세운다.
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
