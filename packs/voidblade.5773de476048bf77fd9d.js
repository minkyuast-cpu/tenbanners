
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#100f1a',wash='#514963',paper='#fff4d4',white='#fbffff',ice='#99dfff',blue='#2460ac';
var lacquer='#8f152d',red='#f53739',gold='#ffca58',bronze='#9b4821';
var stamp=P.stamps(true),hs=D.skfx.hs,slant=.47,up=.63;
D.voidBlade={
  start:function(c,big){
    var b=c.S.beats,f=c.e.from||[c.ux,c.uy];
    c.dim(big?.52:.36).castPose(paper).sfx('swoosh');
    M.windup(c,'back',b[0]*1.42,big?4:3);
    var a=M.bindCast(c,'voidBlade',D.voidBlade.read,{
      big:big,x:f[0]*16+8,y:f[1]*16+8,tx:c.cx*16+8,ty:c.cy*16+8,
      first:b[0],last:b[b.length-1],s:c.s,mark:c.V.gclk,
      power:c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';}).p,
      cuts:[],seal:null,counter:null,fin:false});
    c.fx('void_draw',{x:f[0],y:f[1],x1:c.cx,y1:c.cy,a:a,dur:a.last+1.14});
    c.fx('void_stamp',{x:f[0],y:f[1],x1:c.cx,y1:c.cy,a:a,dur:a.last+1.01});
  },
  tap:function(c,last){
    var a=c.voidBlade;
    a.mark=c.V.gclk;a.fin=last;c.sfx('musashiInk');
  },
  read:function(c,events,i){
    var a=c.voidBlade,id=(events[i].ids||[])[0],w=c.V.vu[id];

    var m={id:id,at:a.mark,x:w?w.x*16+8:a.tx,y:w?w.y*16+8:a.ty,hit:false};
    a.cuts.push(m);
    while(++i<events.length){
      var e=events[i];
      if(M.beatBoundary(e.t))break;
      if(e.t==='hit'&&e.by===a.id&&e.id===id&&e.v>0&&e.type!=='reflect'&&w&&!w.gone&&!w.u.veil&&(!e.series||e.series===c.qid))m.hit=true;
      if(!a.fin)continue;
      if(e.t==='status'&&e.s==='mark'&&e.id===id&&w&&!w.gone&&M.activeStatus(c,w,events,i,a.power)){
        a.seal={id:id,b:w.u.st.mark};M.clasp(c,w,'st','mark',seal);
      }
      if(M.selfBuff(c,events,i,'ctr')){
        a.counter=c.u.buffs.ctr;M.wear(c,'ctr',brace);
      }
    }
    if(m.hit){
      if(!c.calm&&M.visibleCaster(c.V,a)){c.lunge();a.lunge=c.v.lunge;}
      c.shake(a.fin?(a.big?.34:.24):.14).stop(a.fin?(a.big?.075:.061):.03);
      if(a.fin){
        c.light(w.x,w.y,a.big?35:23,paper,.46,.22);
        if(a.big)c.sfx('yoruCut');
      }
    }
  },
  cancel:function(c){
    if(c.v&&c.v.lunge&&c.v.lunge===c.voidBlade.lunge)c.v.lunge=null;
    M.cancelCast(c);
  }
};
function flash(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,white,[-1,0,-.19,-.18,0,-1.45,.19,-.18,1,0,.19,.18,0,1.45,-.19,.18]);g.restore();
}

function etch(g,short){
  var l=short?29:41,c=short?red:blue,metal=short?gold:ice;
  g.beginPath();g.moveTo(-l,-1);
  g.quadraticCurveTo(-l*.36,-1,-1,-6);g.lineTo(1,-6);g.lineTo(-3,0);
  g.quadraticCurveTo(-l*.34,5,-l,5);g.closePath();g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.38,0,-1,-5);g.lineTo(-4,-.7);
  g.quadraticCurveTo(-l*.42,4,-l,4);g.closePath();g.fillStyle=white;g.fill();
  stroke(g,-l,1,-1,-5,4,2.8,metal,short?bronze:blue);
  place(g,-l,1,0,1);
  poly(g,ink,[-16,-2,2,-3,2,3,-16,2]);
  B.line(g,-15,0,-1,0,3,c,1);
  for(var i=0;i<3;i++){
    var x=-5-i*3;
    poly(g,paper,[x-1.2,0,x,-1.4,x+1.2,0,x,1.4]);
  }
  B.line(g,-16,-2,-16,2,2,gold,1);
  oval(g,0,0,3.5,8,ink);oval(g,0,0,2.3,6.8,gold);oval(g,0,0,1.4,4.6,c);
  B.line(g,3,-2,3,3,1.3,bronze,1);
  if(short)stroke(g,-15,1,-26,4,5,4,lacquer,red);
  g.restore();
}

function blade(g,short){
  stamp(g,short?'short':'long',-60,-8,62,19,etch,short);
}

function swash(g){
  function brush(k,col){
    g.save();g.scale(k>1?1.04:1,k);
    g.beginPath();g.moveTo(-50,0);
    g.bezierCurveTo(-51,-8,-43,-12,-29,-9);
    g.quadraticCurveTo(4,-5,35,-4);g.lineTo(57,-1.5);
    g.lineTo(25,-.7);g.lineTo(49,1);g.lineTo(20,.7);g.lineTo(45,4);
    g.bezierCurveTo(-8,2,-26,10,-39,9);
    g.quadraticCurveTo(-50,8,-50,0);g.closePath();g.fillStyle=col;g.fill();g.restore();
  }
  brush(1.27,paper);brush(1,ink);
  stroke(g,-47,-6,53,-1,-3,2.3,wash,ink);
  stroke(g,-41,7,24,1,-6,1.1,wash,ink);
  stroke(g,-46,-5,-13,-7,-3,.83,paper,wash);
  stroke(g,-44,5,33,2,-4,2.6,ink,wash);
  for(var j=0;j<9;j++){
    var y=j-4;
    stroke(g,-9+19*hs(j,3),y,37+23*hs(j,6),y*.91+1,-1,.68,ink,ink);
    stroke(g,6*j-32,y*1.4,51-j,y*.86,j%3?.51:-1,.68,paper,j%3?wash:paper);
    oval(g,-45-hs(j,8)*11,-3+y*2.8,.5+hs(j,7)*1.3,.8,ink);
  }
  poly(g,ink,[-43,-4,-54,-9,-46,-7,-43,-12,-38,-5]);
  poly(g,ink,[-44,2,-53,6,-47,5,-48,9,-40,4]);
}

function moon(g){
  oval(g,0,0,34,34,paper);oval(g,1,-1,31,31,'#fffce8');

  for(var j=0;j<4;j++){
    var x=j<2?-21:20,y=j<2?-13-4*j:14+4*(j-2);
    stroke(g,x-14,y,x+15-j,y-1,-1,2.5,'#e4c89d','#f9e6bf');
  }
  function loop(start,stop,r,w,col){
    g.beginPath();
    for(var side=-1;side<=1;side+=2)for(var i=start;i<=stop;i++){
      var u=(side<0?i:start+stop-i)/100,h=1.92+6.18*u;
      var k=Math.sqrt(Math.min(1,u*16+.09))*Math.pow(1.02-u,.62);
      var d=r+w*k*side+hs(side*i,7)*.68;
      g.lineTo(cos(h)*d,sin(h)*d);
    }
    g.closePath();g.fillStyle=col;g.fill();
  }
  loop(0,100,34,9.3,paper);loop(0,100,34,7.8,ink);
  loop(3,87,39,1,wash);loop(4,26,28.4,.48,wash);
  loop(27,96,32.6,1.14,paper);loop(37,95,36,.78,paper);
  loop(12,70,35,.59,wash);loop(45,82,31,.4,gold);
  for(j=0;j<13;j++){
    var z=1.84+.58*hs(j,2),r=39+hs(j,8)*7;
    oval(g,cos(z)*r,sin(z)*r,.6+hs(j,9),.68+hs(j,5),ink);
  }
}
function disc(g){stamp(g,'moon',-47,-47,94,94,moon);}
function divide(g,v,a,x,y,t,d){
  var hit=a.cuts[1]&&a.cuts[1].hit;
  var q=v.calmN?1:out(t/a.last),z=!hit?0:v.calmN?.78:out((d-.03)/.52);
  place(g,x,y,0,.81+.19*q);g.scale(a.s,1);
  if(z===0){
    if(q<1){
      g.beginPath();g.moveTo(0,0);g.arc(0,0,49,1.92,1.92+2*pi*(.085+.915*q));g.closePath();g.clip();
    }
    disc(g);
  }else for(var side=-1;side<=1;side+=2){
    place(g,0,0,slant,1);g.translate(-side*10*z,side*12*z);g.rotate(-side*.04*z);
    g.beginPath();g.rect(-48,0,96,48*side);g.clip();g.rotate(-slant);
    disc(g);g.rotate(slant);
    stroke(g,-40,0,39,0,side,3.2,ink,ink);
    stroke(g,-39,0,39,0,side*.6,1.4,gold,white);g.restore();
  }
  g.restore();
}

function trace(g,v,a,i,age){
  var big=a.big,still=v.calmN,q=still?1:out(age/.092);
  var fade=big?ramp((age-(i?.14:.12))/(i?.25:.2)):ramp((age-(i?.31:.52))/.37);
  if(fade===1)return;
  g.save();g.globalAlpha*=1-fade;
  g.rotate(i?-slant:-up);
  g.scale(big?(i?1.28:1.15):(i?1.02:1.07),i?1.12:.93);
  if(q<1){
    g.beginPath();g.rect(-60,-16,72+50*q,32);g.clip();
  }

  g.save();if(!i)g.scale(-1,1);
  stamp(g,'sumi',-59,-15,120,30,swash);g.restore();
  if(i)stroke(g,-52,0,15+46*q,0,0,2.6,big?gold:ice,white);
  if(!still&&!M.compact(v)){
    var k=out(age/.42);
    g.beginPath();
    for(var j=0;j<10;j++){
      var s=j%2?1:-1,x=39+k*(12+16*hs(j,4)),y=k*s*(8+hs(j,5)*13)+16*age*age;
      g.moveTo(x,y);g.ellipse(x,y,3.5-k*2,.5+hs(j,2),s*.63,0,2*pi);
    }
    g.fillStyle=ink;g.fill();
  }
  g.restore();
}
function swords(g,v,a,t,d){
  var still=v.calmN,first=a.cuts[0],second=a.cuts[1],target=second||first;
  var x=target?target.x:a.tx,y=target?target.y:a.ty;
  if(a.big)divide(g,v,a,x,y,t,d);
  for(var i=0;i<2;i++){
    var m=a.cuts[i],s=(i?-1:1)*a.s;
    var ready=i?(t-a.first)/(a.last-a.first):t/a.first;
    var u=m?1:still?0:ramp(ready),age=m?v.gclk-m.at:0;
    place(g,m?m.x:x,m?m.y:y,0,1);g.scale(s,1);
    if(m&&m.hit)trace(g,v,a,i,age);

    if(age<.28){
      var angle=i?-slant:-up,l=i?29:41,k=still?0:out(age/.21);
      g.globalAlpha*=1-ramp((age-.075)/.205);
      g.translate(-(i?21:15)*(1-u),-5*(1-u));
      g.rotate(angle);g.translate(7-l+12*k,5+6*k);
      g.rotate(-1.34*(1-u)+.31*k);g.translate(l,0);
      blade(g,i);
      if(m&&m.hit&&!still&&!M.compact(v))flash(g,-l*.31,-2,4.4*(1-k));
    }
    g.restore();
  }
}
D.skfx.kind('void_draw',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.59)/.47);
    swords(g,v,a,t,d);
  }finally{g.restore();}
}});

function crest(g){
  poly(g,ink,[-6,-6,6,-6,6,6,-6,6]);poly(g,red,[-5,-5,5,-5,5,5,-5,5]);
  stroke(g,-4,4,4,-4,-2,3,paper,white);stroke(g,4,4,-4,-4,1,2.6,paper,white);
}
function seal(g,a,w,v){
  var q=v.calmN?1:out((v.gclk-a.mark)/.5);
  place(g,9-q,-5-q,-.14,.93-.42*q);
  stamp(g,'seal',-7,-7,14,14,crest);g.restore();
}

function brace(g,a,w,v,front){
  if(!front)return;
  var r=w.attire.riposte,age=r?v.gclk-r.at:1,k=v.calmN?0:1-ramp(age/.26);
  var q=v.calmN?1:ramp((v.gclk-a.mark-.19)/.64),s=w.u.face<0?-1:1;
  if(k){
    place(g,0,-6,Math.atan2(r.dy,r.dx*s),.7+.3*k);g.globalAlpha*=k;
    stroke(g,1,-1,23,0,-7,6*k,ink,paper);
    g.translate(9+8*k,2);g.scale(.37,.37);blade(g,0);g.restore();
  }
  place(g,1+6*q,5-8*q,0,.51-.29*q);g.globalAlpha*=1-k;
  for(var i=0;i<2;i++){
    place(g,0,0,0,1);g.scale(i?-1:1,1);
    g.rotate(-.78-.2*(1-q));g.translate(i?17:20,-1.5);
    blade(g,i);g.restore();
  }
  oval(g,0,0,3.4,3.4,ink);oval(g,0,0,2.3,2.3,gold);g.restore();
}
D.skfx.kind('void_stamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,small=M.compact(v);
  for(var i=0;i<a.cuts.length;i++){
    var m=a.cuts[i],age=v.gclk-m.at;
    if(!m.hit||age>.21)continue;
    var u=still?.48:out(age/.21),len=(i?(a.big?65:53):43)*(.47+.53*u);
    place(g,m.x,m.y,0,1);g.scale(i?-a.s:a.s,1);g.rotate(i?-slant:-up);
    g.globalAlpha*=1-ramp((age-.043)/.167);
    stroke(g,-len,0,len,0,0,i?6:4,ink,ink);
    stroke(g,-len+2,0,len-2,0,0,i?4:2.7,i?gold:ice,white);
    if(!small)flash(g,len-6,0,(i?7:5)*(1-u*.56));
    g.restore();
  }
}});

M.solo.musashi={floor:1,delay:.12,span:.92,
  scene:function(g,p){
    var a=p.voidBlade;if(!a||a.cut||p.landed)return;
    stroke(g,a.x-7,a.y+9,a.x+8,a.y+9,2,3,ink,paper);
  },
  draw:function(g,p,t,v){
    var a=p.voidBlade,w=a&&M.visibleCaster(v,a);
    if(!w||!a.fin||!a.counter||w.u.buffs.ctr!==a.counter||a.counter.t<=0)return;
    place(g,w.x*16+8,w.y*16+18,0,.35+.14*out(t/.6));g.scale(1,.31);
    g.beginPath();g.arc(0,0,28,0,pi*2);g.rect(-47,-47,94,94);g.clip('evenodd');
    disc(g);g.restore();
  }
};
D.stellar.designs.w_musashi_x.draw=function(g,p,f,x,y){
  for(var i=-1;i<=1;i+=2){
    var u=out(f);
    stroke(g,x+i*(18+u*9),y+15,x+i*(20+u*11),y-14,i*8,2.7,wash,paper);
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,rect=P.rect,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#1c172d',night='#213151',stone='#51698b',sky='#93b9cd',jade='#1d887c',mint='#8dfbd8';
var wood='#85362e',wine='#811b38',red='#ed3034',flame='#ff7731',gold='#ffbf37',sun='#ffed9e',white='#f9ffff';
var stamp=P.stamps(true);

function plate(g,a,w,v,front,spn,pose){
  if(v.gclk-a.mark<.63)return;
  var u=!v.calmN&&pose==='hit'?1.35:1;
  place(g,0,-1,0,.72*u);
  stamp(g,'plate',-9,-5,18,11,crest);g.restore();
}
function read(c,evs,i){
  var a=c.fort,e,w;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    w=c.V.vu[e.id];
    if(e.id===a.tid){
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&(!e.series||e.series===c.qid))a.struck=true;
      if(e.t==='status'&&e.s==='mark'&&w&&M.activeStatus(c,w,evs,i,a.power)){
        a.marked=true;a.tag=w.u.st.mark;
      }
      if(e.t==='buff'&&e.s==='atk'&&e.p<0&&w&&M.lastBuff(evs,i)){
        a.weaken=-e.p;a.weak=w.u.buffs.atk;
      }
      if(e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss=-e.v;
    }
    if(a.big&&e.t==='buff'&&e.s==='def'&&M.bestow(c,evs,i,'def',plate))
      a.flags.push({id:e.id,b:w.u.buffs.def});
  }
  if(a.struck&&!c.V.sim.result)c.boom('arrow').stop(a.big?.08:.055).shake(a.big?.34:.23);
}
D.fortressBow={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],v=c.V,stop=c.S.beats[0];
    c.dim(stop*.84).castPose(big?gold:mint).sfx('charge');
    M.windup(c,'back',stop,2);
    var a=M.bindCast(c,'fort',read,{tid:M.castTarget(c),sim:v.sim,x:z[0],y:z[1],tx:c.cx,ty:c.cy,big:big,
      mark:v.gclk,stop:stop,n:0,fin:false,cancel:false,power:c.S.eff.find(function(e){return e.s==='mark';}).p,
      struck:false,marked:false,weaken:0,loss:0,flags:[]});
    c.fx('ansi_bow',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+1.08});
    c.fx('ansi_sign',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+.89});
  },
  hit:function(c,last){
    var a=c.fort;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.tid=c.ids&&c.ids[0];
    if(c.v){a.x=c.v.x;a.y=c.v.y;}
    var w=c.V.vu[a.tid];
    if(w){a.tx=w.x;a.ty=w.y;}
  },
  cancel:function(c){c.fort.cancel=true;M.cancelCast(c);}
};
function cap(g,x,y,k){
  place(g,x,y,0,k);stamp(g,'cap',-4,-4,8,8,jewel);g.restore();
}
function jewel(g){
  oval(g,0,0,4,4,ink);oval(g,0,0,3.2,3.2,gold);oval(g,0,0,2.3,2.3,red);
  oval(g,-.7,-.8,1.1,.9,sun);
}
function tower(g,x,y,k,big){
  place(g,x,y,0,k);stamp(g,big?'lit':'blue',-19,-24,38,25,roof,big);g.restore();
}
function roof(g,big){
  rect(g,-10,-16,20,16,ink);rect(g,-9,-15,18,14,wood);
  for(var j=-6;j<=6;j+=6){
    rect(g,j-1.8,-13,3.6,10,night);rect(g,j-1,-11,2,7,sun);
  }
  rect(g,-11,-4,22,3,big?gold:sky);
  poly(g,ink,[-18,-16,-10,-18,-5,-23,4,-23,10,-18,18,-16,13,-12,-13,-12]);
  poly(g,big?jade:stone,[-16,-16,-8,-17,-4,-21,4,-21,8,-17,16,-16,11,-14,-11,-14]);
  for(j=-4;j<=4;j+=2)stroke(g,j,-21,j*2,-14,0,1.5,night,sky);
  stroke(g,-18,-16,18,-16,5,3,big?gold:sky,sun);
  rect(g,-7,-23,14,2,big?gold:ink);
}
function beacon(g,x,y,t,k,small){
  place(g,x,y,0,k);
  g.scale(1,1+.1*sin(18*t));
  stamp(g,small?'fire':'flame',-13,-22,26,27,fire,small);g.restore();
}
function fire(g,small){
  if(!small){
    g.save();g.globalAlpha*=.2;oval(g,0,-7,12,14,flame);g.restore();
  }
  poly(g,red,[-4,0,-7,-10,-3,-7,-2,-19,2,-9,6,-12,4,0]);
  poly(g,gold,[-3,0,-3,-7,-1,-5,1,-13,4,-3,2,0]);
  poly(g,white,[-2,0,0,-7,2,-1]);
  poly(g,ink,[-7,-2,7,-2,4,4,-4,4]);rect(g,-6,-1,12,1.5,gold);
}
function ramparts(g,big,t,open,small,calm){
  place(g,0,(big?39:32)+6*(1-open),0,1);g.globalAlpha*=open;
  var n=big?6:4;
  for(var j=-n;j<=n;j++){
    var x=j*7.5,b=-.2*j*j;
    rect(g,x-4,b-8,8.5,11,ink);rect(g,x-3.5,b-7,7,5,stone);
    rect(g,x-3.5,b-7,7,1.6,sky);rect(g,x-3.5,b-1,7,3,night);
    if(!(j%2)){
      rect(g,x-3,b-12,6,6,ink);rect(g,x-2,b-11,4,4,sky);
    }
  }
  if(big){
    for(var s=-1;s<=1;s+=2){
      tower(g,s*37,-9,1,true);
      beacon(g,s*37,-33,calm?0:t+s,calm?1:out((t-(s>0?.31:.1))/.24),small);
    }
  }else tower(g,-21,-8,.86,false);
  g.restore();
}

function glove(g){
  poly(g,ink,[-12,-4,-6,-5,-3,-7,3,-6,5,-3,4,5,0,7,-6,6,-12,5]);
  rect(g,-11,-3,6,7,wine);rect(g,-9,-4,2,9,gold);
  poly(g,wood,[-6,-3,-3,-6,3,-5,4,-2,3,5,0,6,-5,5]);
  for(var j=-3;j<5;j+=2.4){
    rect(g,-3,j,6,1.9,'#ffbb7e');rect(g,-1,j,3,.8,sun);
  }
  poly(g,ink,[-5,-4,1,-5,3,-2,-4,1]);
  poly(g,'#ffc37e',[-5,-4,1,-4,2,-2,-4,0]);
}
function vane(g,len){
  poly(g,ink,[-1,-4,len+2,-7,len-2,-1,7,5,-3,4]);
  poly(g,gold,[0,-3,len,-6,len-3,-1,6,4,-2,3]);
  poly(g,sun,[0,-3,len,-6,6,1]);
  poly(g,red,[2,2,len-6,-1,6,4]);
}

function horn(g,big,pull,open,small,q){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var x=5-19*pull,y=32-4*pull;
    if(big&&q<1){
      for(var j=small?1:2;j>=0;j--){
        var h=ramp((open-j*.16)/.66);
        place(g,9-j*5,8+j*7,.6-j*.12-.67*h,h*(1-q));
        stamp(g,'v'+j,-4,-8,32,14,vane,25-3*j);g.restore();
      }
    }
    var tx=x+7,ty=y+4;
    g.lineCap='round';
    function bend(w,c){
      g.beginPath();g.moveTo(15,0);
      g.bezierCurveTo(17,15,5,19,x,23);
      g.quadraticCurveTo(x-6,y+1,tx,ty);
      g.lineWidth=w;g.strokeStyle=c;g.stroke();
    }
    bend(7,ink);bend(5,big?red:wood);bend(2,big?gold:mint);
    if(!small)cap(g,x,23,.82);
    stroke(g,tx,ty,3-31*pull,0,0,1.8,white,sun);
    poly(g,gold,[tx-3,ty-2,tx+6,ty+2,tx-4,ty+2]);
    g.restore();
  }
  rect(g,11,-7,8,14,ink);rect(g,12,-6,6,12,big?red:jade);cap(g,15,0,1.15);
}
function arrow(g,big){
  g.scale(1.48,big?1.16:.94);
  rect(g,-37,-1.6,33,3.2,ink);rect(g,-37,-.65,33,1.3,big?gold:sun);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,big?red:jade,[-38,0,-41,5,-31,5,-24,0]);
    poly(g,big?gold:mint,[-41,5,-34,2,-27,2,-31,5]);
    g.restore();
  }
  poly(g,ink,[0,0,-14,-6,-11,0,-14,6]);
  poly(g,big?gold:sky,[-1,0,-12,-4,-10,0,-12,4]);
  poly(g,white,[-1,0,-12,-4,-10,0]);
}


function shot(g,a,v,t,d,small,calm){
  var w=v.vu[a.tid],caster=M.visibleCaster(v,a);
  if(!a.fin&&(!caster||w&&(w.gone||w.u.dead||w.u.veil)))return;
  var x=(a.fin?a.x:caster.x)*16+8,y=(a.fin?a.y:caster.y)*16+8;
  var tx=(w&&!a.fin?w.x:a.tx)*16+8,ty=(w&&!a.fin?w.y:a.ty)*16+5;
  var side=tx<x?-1:1,big=a.big,open=calm?1:out(t/(big?.23:.12));
  var fold=calm||!a.fin?0:ramp((d-.08)/.38);
  place(g,x,y,0,1);g.scale(side,1);
  ramparts(g,big,t,open*(1-(big?.31:.73)*fold),small,calm);
  g.restore();
  if(fold===1||!caster)return;
  var dx=tx-x+side*6,dy=ty-y+13,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);
  var fire=a.stop-(big?.21:.129),load=calm?1:ramp(t/(fire*.83));
  var q=calm?0:a.fin?1:ramp((t-fire)/(a.stop-fire));
  var pull=calm?1:a.fin?.16*sin(45*d)*(1-ramp(d/.17)):load*(1-out(q*3));
  var k=Math.min(big?1.22:1.1,len/54)*open,head=(58-31*load)*k;
  var tip=Math.min(len*.995,head+(len-head)*q);
  place(g,x-side*6,y-13,ang,1);
  if(!a.fin)stroke(g,tip,0,len,0,0,big?2:1.3,big?red:sky,sun);
  place(g,0,0,0,k*(1-fold));g.globalAlpha*=1-fold;
  horn(g,big,pull,load,small,q);
  g.restore();
  if(!a.fin&&open>.16){
    if(q>0)stroke(g,-24,0,tip,0,0,big?12:7,big?flame:jade,white);
    place(g,tip,0,0,k);
    if(big&&q>0)fins(g,0,q/k);
    stamp(g,big?'gold':'steel',-62,-8,63,16,arrow,big);
    if(!calm&&load>.91&&q<.26){
      var glint=out((load-.91)/.09)*(1-q/.26);
      stroke(g,-1,-9,-1,9,0,3*glint,sun,white);
      stroke(g,-7,0,5,0,0,2*glint,sun,white);
    }
    g.restore();
  }
  place(g,0,0,0,k*(1-fold));g.globalAlpha*=1-fold;
  if(side<0)g.scale(1,-1);
  place(g,13,5,0,.94);g.scale(-1,1);stamp(g,'glove',-13,-8,19,16,glove);g.restore();
  if(q<.7){
    place(g,3-31*load-10*out(q*2),5+6*q,.22*q,1.13);
    g.globalAlpha*=1-ramp(q/.7);stamp(g,'glove',-13,-8,19,16,glove);g.restore();
  }
  g.restore();
  g.restore();
}

function rays(g,big){
  for(var i=0;i<8;i++){
    g.rotate(pi/4);
    var r=i%2?25:44;
    poly(g,big?gold:mint,[1,0,11,-3,r,0,11,3]);
    poly(g,white,[1,0,11,-2,r,0,11,1]);
  }
}

function fins(g,z,k){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var j=0;j<3;j++){
      var q=out((z-j*.042)*2.4);
      place(g,-3-3*j-6*q,4+12*q-j*1.7,pi-.14-q*(1.27-.47*j),k*(.47+.82*q)*(1-.11*j));
      stamp(g,'v'+j,-4,-8,32,14,vane,25-3*j);g.restore();
    }
    g.restore();
  }
}
function impact(g,a,d,calm){
  var tx=a.tx*16+8,ty=a.ty*16+5,dx=(a.tx-a.x)*16,dy=(a.ty-a.y)*16;
  var side=dx<0?-1:1,len=Math.hypot(dx+side*6,dy+10),big=a.big;
  var z=calm?.48:d/(big?.66:.53),u=out(z*2.6),bright=big?gold:mint;
  if(z>=1)return;
  place(g,tx,ty,Math.atan2(dy+10,dx+side*6),1);
  g.globalAlpha*=1-ramp((z-.34)/.66);
  var alpha=g.globalAlpha;
  g.globalAlpha*=.32;
  oval(g,0,0,11+26*u,11+26*u,bright);
  stroke(g,-len,0,0,0,0,big?21:15,bright,white);
  g.globalAlpha=alpha;
  stroke(g,-len,0,0,0,0,big?9:6,big?flame:jade,white);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,-len,1,0,1,11+16*u,3,bright,white);
    g.restore();
  }
  if(big)fins(g,z,1);
  place(g,0,0,.18,(big?1.19:1)*(.52+.59*u));
  g.globalAlpha*=1-ramp((z-.14)/.55);
  stamp(g,big?'sun':'star',-45,-45,90,90,rays,big);
  oval(g,0,0,11-8*u,11-8*u,white);
  g.restore();g.restore();
}
function crest(g){
  for(var j=-1;j<=1;j+=2){
    rect(g,j*6-2,-3,4,6,night);rect(g,j*6-1.5,-3,3,2,gold);rect(g,j*6-1.5,1,3,1.5,sky);
  }
  poly(g,ink,[-6,-3,0,-1,6,-3,5,2,0,5,-5,2]);
  poly(g,mint,[-5,-2,0,0,5,-2,3,2,0,4,-3,2]);
  poly(g,gold,[-2,1,0,-3,2,1,0,3]);
}
D.skfx.kind('ansi_bow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.72)/.28);
    shot(g,a,v,v.calmN?0:v.gclk-a.at,v.gclk-a.mark,M.compactCast(v),v.calmN);
  }finally{g.restore();}
}});
D.skfx.kind('ansi_sign',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.fin||v.sim.result)return;
  var w=v.vu[a.tid],d=v.gclk-a.mark,u=v.calmN?1:out(d/.26);
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.72)/.28);
    if(a.struck&&d<.66&&(!w||!w.u.veil))impact(g,a,d,v.calmN);
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+8,0,1);
      if(a.marked&&w.u.st.mark===a.tag&&a.tag.t>0){
        for(var s=-1;s<=1;s+=2){
          g.save();g.scale(s,1);g.translate(5*(1-u),0);
          poly(g,wine,[6,-6,13,0,6,6,9,0]);
          poly(g,gold,[7,-4,12,0,7,4,10,0]);g.restore();
        }
      }
      if(a.weak&&a.weak.t>0&&w.u.buffs.atk===a.weak&&a.weak.p===-a.weaken){
        poly(g,red,[-6,5,0,7,6,5,0,11]);poly(g,white,[-4,5,0,6,4,5,0,8]);
      }
      if(a.loss){
        var width=a.loss*.21;
        rect(g,-width/2,10+u*2,width,2.3,wine);rect(g,-width/2,10+u*2,width,1,gold);
      }
      g.restore();
    }
    if(d<.63)for(var i=0;i<a.flags.length;i++){
      w=v.vu[a.flags[i].id];
      var r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      place(g,w.x*16+8,w.y*16+17-3*u,0,.72+.33*sin(pi*u));
      stamp(g,'plate',-9,-5,18,11,crest);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.yangmanchun={floor:1,delay:.08,span:.99,
  scene:function(g,p){
    if(p.landed||p.fort&&(p.fort.cancel||p.fort.sim.result))return;
    place(g,p.tx,p.ty,0,1);
    for(var i=0;i<4;i++){
      g.rotate(pi*.5);
      var q=22-9*p.h;
      stroke(g,q,3,q-3,9,-2,3,p.aw?gold:mint,white);
    }
    g.restore();
  },

  draw:function(g,p,t,v){
    if(v.sim.result||p.fort&&p.fort.cancel)return;
    var h=sin(pi*t),lock=out(t/.68);
    place(g,p.x,p.y+42,0,1.11);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var x=16-15*lock;
      rect(g,x,-14,12,15,ink);rect(g,x+1,-13,10,13,wood);
      for(var j=0;j<3;j++)rect(g,x+1+4*j,-12,2,11,red);
      stroke(g,x+1,-7,x+12,-7,0,3,wood,gold);
      stroke(g,8,0,55,-23,15,8*h,jade,mint);
      for(j=1;j<=5;j++){
        var q=out((t-j*.087)/.32),u=12+j*8;
        place(g,u,-.74*j*j,0,q);
        rect(g,-4,-3,9,6,night);rect(g,-3,-6,6,6,stone);
        rect(g,-3,-6,6,2,gold);
        if(j===5)beacon(g,0,-7,t,.89*h,false);
        g.restore();
      }
      g.restore();
    }
    rect(g,-13*lock,-8,26*lock,3,gold);cap(g,0,-6,lock);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,box=P.rect,B=D.stellar.brush;
var poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,pi=Math.PI,stamp=P.stamps(true);
var ink='#17112b',navy='#14366f',blue='#1687e9',sky='#77efff',teal='#087977';
var red='#de3422',wine='#761b35',sun='#ff7021',gold='#ffbf36',wood='#924321';
var ivory='#fff1ae',white='#fffdf5',stone='#72718d',pearl='#d3daf3';

function guard(g,a,w,v){
  if(v.gclk-a.mark<.67)return;
  g.scale(.42+.42*w.vow.shd.p/w.vow.full,.68);
  stamp(g,'guard',-12,-7,24,11,feathers);
}
function read(c,evs,i){
  var a=c.kite;
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||w.gone)continue;
    if(e.t==='hit'&&e.by===c.u.id&&c.ids&&c.ids.indexOf(e.id)>=0){
      var h={id:e.id,x:w.x*16+8,y:w.y*16+8};
      a.hits.push(h);

      if(!a.far||(h.x-a.far.x)*a.dx+(h.y-a.far.y)*a.dy>0)a.far=h;
    }
    if(!a.fin||w.u.side!==c.u.side||w.u.dead)continue;
    if(M.wardEvent(c,w,evs,i,guard))a.wards.push(e.id);
    if(e.t==='gauge'&&e.v>0&&e.by===c.u.id)a.gauge[e.id]=e.v;
  }
  if(a.fin&&a.wards.length)c.sfx('shieldUp');
  if(!a.hits.length)return;
  if(a.fin){
    a.tip=a.far;
    c.boom('slam').shake(a.big?.42:.28).stop(a.big?.084:.056);
  }
  else if(a.n%(a.big?3:2)===1)c.sfx('slam').shake(.11);
}
D.kiteWing={
  start:function(c,big){
    var v=c.V,o=c.e.from||c.o,end=c.tiles[c.tiles.length-1]||o;
    var x=end[0]-o[0],y=end[1]-o[1],d=Math.hypot(x,y);
    var sched=M.beatTimes(c.S),len=sched[sched.length-1];
    c.dim(.21).castPose(big?gold:sky).sfx('wind');
    if(!c.calm)c.windup=c.v&&c.v.skp;
    var a=M.bindCast(c,'kite',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,dx:d?x/d:c.dx,dy:d?y/d:c.dy,
      len:16*d,plan:sched,total:len,mark:v.gclk,n:0,fin:false,cancel:false,
      broken:c.u._wiS===c.e.sk&&c.u._wiK<.8,times:[],hits:[],wards:[],gauge:Object.create(null)});
    if(c.on||c.vis(end[0],end[1]))c.fx('kiteFlight',{a:a,dur:len+1.23});
    c.fx('kiteShards',{a:a,dur:len+1.14});
  },
  drop:function(c,last){
    var a=c.kite;
    a.n++;a.mark=c.V.gclk;a.times.push(a.mark);a.hits.length=0;a.far=null;a.fin=last;
  },
  cancel:function(c){c.kite.cancel=true;M.cancelCast(c);}
};

function foil(g,big){
  var c=big?red:blue,k=big?wine:navy,h=big?gold:sky;
  g.fillStyle=ink;g.beginPath();g.moveTo(18,1);g.quadraticCurveTo(10,-21,-9,-33);
  g.lineTo(-23,-31);g.lineTo(-18,-23);g.lineTo(-28,-22);g.lineTo(-21,-14);
  g.lineTo(-30,-11);g.lineTo(-16,1);g.fill();
  poly(g,k,[15,0,8,-12,-2,-24,-10,-31,-20,-30,-15,-22,-25,-21,-18,-13,-27,-11,-14,0]);
  poly(g,c,[15,0,8,-12,-10,-30,-19,-29,-13,-21,-24,-20,-17,-13,-25,-10,-14,0]);
  poly(g,white,[15,0,6,-13,-10,-27,-17,-26,-12,-20,-22,-18,-15,-12,-22,-9,-13,0]);
  poly(g,ivory,[15,0,-9,-25,-7,-17,-19,-18,-10,-10,-18,-10,-11,-1]);
  for(var i=0;i<3;i++){
    var x=12-i*9,y=-12-i*5;
    poly(g,wood,[x,-2,y-2,-28+i*9,y,-28+i*9,x+2,-2]);
    stroke(g,x,-2,y,-28+i*9,1,1,gold,ivory);
  }
  poly(g,k,[-14,-4,-16,-8,4,-9,10,-4]);
  poly(g,h,[-13,-5,-14,-7,3,-8,8,-5]);
}

function hull(g,big){
  var c=big?red:blue;
  poly(g,ink,[-16,-4,-34,-14,-37,-10,-30,0,-37,10,-34,14,-16,4,17,5,29,0,27,-8,17,-9,12,-6]);
  poly(g,c,[-16,-2,-34,-11,-27,0,-34,11,-16,2]);
  poly(g,ivory,[-16,0,-31,-7,-25,0,-31,7]);
  poly(g,wood,[-23,-1,-12,-4,16,-4,19,-7,26,-7,27,-1,16,3,-12,2]);
  box(g,-18,-2,36,1.6,gold);
  poly(g,ink,[25,-7,36,-2,26,1]);poly(g,gold,[26,-6,34,-2,26,-1]);
  poly(g,ivory,[26,-6,34,-2,26,-4]);
  oval(g,22,-4,2.6,2.5,ink);oval(g,22.7,-4.5,1.25,1.25,white);
  poly(g,ink,[-10,-3,-7,-11,2,-11,6,-6,10,-10,11,-3]);
  poly(g,c,[-8,-4,-6,-10,0,-9,6,-4]);
  stroke(g,-4,-7,10,-7,4,3,ivory,white);
  oval(g,-2,-12,5,5,ink);oval(g,-1,-11,3.5,3.2,'#ffc881');
  box(g,0,-12,1.2,2,ink);box(g,-6,-16,9,3,ink);box(g,-5,-17,5,2,ink);box(g,-6,-15,8,1.3,c);
  poly(g,ink,[-16,-4,13,-4,9,5,-11,5]);
  poly(g,wood,[-13,-2,11,-2,8,3,-10,3]);
  box(g,-12,-2,22,1.6,gold);oval(g,0,0,5,5,ink);oval(g,0,0,3.8,3.8,c);
}
function craft(g,a,t,z,escort,calm){
  var big=a.big,broken=a.broken&&!escort,wave=calm?0:sin(t*13),lift=calm?1:out(t/.24);
  if(!escort&&!calm){
    stroke(g,-20,0,-54,2+wave*6,-6,3.8,big?red:blue,white);
    stroke(g,-20,1,-46,9-wave*4,2,2.7,big?gold:sky,ivory);
  }
  for(var s=-1;s<=1;s+=2){
    var torn=broken&&s===1;
    g.save();g.scale(1,s*z*(.31+.62*lift+wave*.08)*(torn?.69:1));
    g.rotate(.5*(1-lift)+(torn?-.34+.13*wave:0));
    stamp(g,big?'red':'blue',-31,-34,50,36,foil,big);
    if(torn)poly(g,ink,[-14,-30,-4,-17,-11,-19,-4,-5,-16,-22,-9,-20]);
    g.restore();
  }
  if(!escort)stroke(g,-4,-10,-25,-16+wave*4,4,4,big?red:blue,white);
  stamp(g,big?'gold':'wood',-38,-18,75,34,hull,big);
  if(broken){
    poly(g,ink,[-4,-4,2,-1,0,1,4,4,-3,1,-1,-1]);
    if(!calm)for(var j=0;j<3;j++){
      var u=(t*3+j*.33)%1;
      oval(g,-7-u*28,4+6*u,3-u,2.6-u,stone);
    }
  }else if(!escort)B.spark(g,0,0,3.6,white,1);
}
function clamp(x,l,r){return Math.max(l,Math.min(r,x));}

function track(a,t,v,s){
  var q=v.calmN?.54:clamp(t/a.total,0,1),up=v.calmN?1:out(t/.4),leave=v.calmN?0:Math.max(0,t-a.total);
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var tall=a.y-top>117,k=Math.min(w/180,tall?1.37:1)*(a.big?1.05:.98);
  var rise=tall?86:47,arc=up*(rise+sin(pi*q)*(tall?10:5)),along=-21+(a.len-7)*q;
  var x=a.x+a.dx*along,y=a.y+a.dy*along,side=a.x-l>w*.5?-1:1;
  if(!a.dy)y-=14+arc*.82;
  else x+=side*(24+arc*.44);
  var pad=Math.min(35*k,w*.28),edge=Math.min(21*k,h*.24);
  x=clamp(x,l+pad,l+w-pad);y=clamp(y,top+edge,top+h-edge);
  var front=leave*58,back=s?(36+20*up+18*leave)*k:0,spread=s*(10+5*up+33*leave)*k;
  x+=a.dx*(front-back)-a.dy*spread;y+=a.dy*(front-back)+a.dx*spread;
  if(s)y=Math.max(top+14*k,y);
  y-=leave*(s?s*32:46);
  return {x:x,y:y,k:k*(.67+.33*up)*(s?.43:1)*(1-.46*leave),span:!a.dy&&!tall?.65:1,
    angle:v.calmN?0:-.34*(1-up)+.07*sin(t*10)-leave*.56+s*(.11+.68*leave)};
}
function fly(g,a,t,v,s){
  var p=track(a,t,v,s);
  place(g,p.x,p.y,a.dy?Math.atan2(a.dy,a.dx):0,p.k);
  if(a.dx<0)g.scale(-1,1);
  g.rotate(p.angle);craft(g,a,t+(s?.06:0),s?1:p.span,s,v.calmN);
  g.restore();
}
function rock(g,big){
  poly(g,ink,[-10,-1,-6,-9,2,-10,10,-3,8,7,-1,10,-9,4]);
  poly(g,stone,[-8,-1,-5,-7,2,-8,8,-2,6,5,-1,8,-7,3]);
  poly(g,pearl,[-8,-1,-5,-7,2,-8,5,-4,0,0,-6,1]);
  poly(g,'#403854',[-1,8,-1,3,7,-2,6,5]);
  if(big){
    poly(g,gold,[-7,-7,-1,-3,-4,1,7,6,0,0,2,-4]);
    poly(g,white,[-6,-6,0,-3,-2,0,4,4,-3,1,-1,-3]);
  }
}
function fall(g,big){
  poly(g,big?sun:blue,[-9,1,-6,-22,-3,-15,0,-34,5,-17,8,-23,9,1]);
  poly(g,big?gold:sky,[-7,0,-4,-15,-2,-11,0,-25,4,-9,6,-14,7,1]);
  poly(g,white,[-3,0,0,-17,4,0]);
}

function stones(g,a,t,v,small){
  for(var i=a.plan.length-1;i>=a.n;i--){
    var last=i===a.plan.length-1,span=Math.min(a.plan[i],last?.27:.16);
    var start=a.plan[i]-span;if(start>t)continue;
    var u=clamp((t-start)/span,0,.99),s=a.big&&i%3!==2?(i%3?-1:1):0;
    var pos=track(a,start,v,s),d=16+(a.len-16)*i/(a.plan.length-1);
    var x0=pos.x+4*a.dx,y0=pos.y+(last?10:4);
    var dx=(last&&a.far?a.far.x:a.x+a.dx*d)-x0,dy=(last&&a.far?a.far.y:a.y+a.dy*d)-y0;
    var x=x0+dx*u,y=y0+dy*u*u-3*sin(pi*u);
    var r=(last?(a.big?14:10):5.7)*(.77+.23*u);
    place(g,x,y,Math.atan2(dy*u*2,dx)-pi/2,r*.1);
    if(!small||last){
      g.save();g.scale(1,.22+u*.86);
      stamp(g,a.big?'flame':'wind',-10,-35,20,37,fall,a.big);
      g.restore();
    }
    g.rotate(5*u+i);
    stamp(g,last?'split':'rock',-11,-11,22,22,rock,last);
    g.restore();
  }
}

function gate(g){
  box(g,-64,-13,128,14,ink);
  for(var i=0;i<12;i++){
    var x=-63+i*10.5;
    box(g,x,-18,8,6,ink);box(g,x+1,-17,6,5,pearl);
    box(g,x,-11,9.7,5,stone);box(g,x+2,-5,9,4,'#9898ac');
  }
  box(g,-18,-27,36,28,ink);
  box(g,-17,-20,34,4,teal);box(g,-16,-16,32,2,gold);
  for(i=-2;i<=2;i++){
    box(g,i*7-1.5,-26,3,8,red);box(g,i*7-1,-25,1,7,sun);
  }
  for(i=-1;i<=1;i+=2){
    box(g,i*14-2,-13,4,13,wine);box(g,i*14-1,-13,1,12,red);
  }
  poly(g,ink,[-32,-27,-18,-27,-8,-38,8,-38,18,-27,32,-27,18,-20,-18,-20]);
  poly(g,teal,[-27,-26,-17,-26,-8,-36,8,-36,17,-26,27,-26,17,-22,-17,-22]);
  for(i=-3;i<=3;i++)stroke(g,i*2.7,-35,i*5,-25,0,1.3,navy,sky);
  stroke(g,-29,-26,29,-26,6,2.4,sun,gold);
  box(g,-11,-38,22,2,gold);
}
function lantern(g){
  box(g,-3,-7,6,15,ink);box(g,-2,-6,4,13,gold);
  oval(g,0,0,5.6,6,wine);oval(g,0,-.5,4.7,5.5,red);oval(g,0,-.5,3,5,sun);
  oval(g,-.3,-1,1.9,3.9,ivory);
}
function court(a,v){
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var tall=a.y-top>117,k=Math.min(tall?1.27:1,w/135,h/112);
  return {x:clamp(a.x+a.dx*(tall?-36:22),l+63*k,l+w-63*k),k:k,tall:tall,
    y:tall?a.y-15:clamp(a.y+48,top+41*k,top+h-4)};
}
function castle(g,a,v,t,d){
  var b=court(a,v),u=v.calmN?1:out(t/.24);
  place(g,b.x,b.y+17*(1-u),0,b.k);
  g.globalAlpha*=u*(1-ramp((d-.69)/.52));
  stamp(g,'gate',-65,-39,130,41,gate);
  var open=v.calmN?+a.fin:ramp(d/.42);
  box(g,-10,-13,20,13,ivory);
  for(var s=-1;s<=1;s+=2){
    box(g,s*(5+4*open)-5,-13,10,13,wine);
    box(g,s*(5+4*open)-4,-12,8,12,red);
    for(var j=0;j<3;j++){
      place(g,s*(20+j*16),-18-j%2*4-6*u,0,j?.58:.78);
      stamp(g,'lamp',-6,-8,12,17,lantern);g.restore();
    }
  }
  g.restore();
}
X.kind('kiteFlight',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var d=a.fin?v.gclk-a.mark:0,t=a.fin?a.total+d:v.gclk-a.at,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    if(a.big)castle(g,a,v,t,d);
    if(d>.67)return;
    g.globalAlpha*=1-ramp((d-.16)/.51);
    if(!small){
      var pos=track(a,t,v,0);
      g.save();g.globalAlpha*=.34;
      oval(g,pos.x,a.y+(a.dy?a.dy*a.len*clamp(t/a.total,0,1):0)+6,24*pos.k,5*pos.k,ink);
      g.restore();
    }
    if(a.big){
      fly(g,a,t,v,-1);fly(g,a,t,v,1);
    }
    fly(g,a,t,v,0);
    if(!a.fin&&!calm)stones(g,a,t,v,small);
  }finally{g.restore();}
}});
function fracture(g,big){
  poly(g,ink,[-20,6,-9,0,-17,-5,-6,-3,1,-8,10,-4,17,-5,10,0,21,4,11,4,7,9,-2,5,-14,9,-8,5]);
  poly(g,big?sun:blue,[-16,5,-4,0,-13,-4,1,-2,14,-4,6,1,16,4,5,2,6,7,0,3,-10,7,-4,3]);
  poly(g,big?gold:sky,[-9,4,0,-1,10,2,1,2]);
}
function dust(g,big){
  var k=big?gold:sky;
  poly(g,big?sun:blue,[-12,-1,-9,-2,-14,-11,-7,-7,-7,-16,2,-4,8,-13,7,-6,14,-9,9,-1,3,2,-6,2]);
  poly(g,k,[-10,-1,-11,-8,-4,-3,-6,-12,1,-3,6,-10,5,-3,11,-6,8,0,1,2]);
  poly(g,white,[-9,-2,-5,-1,-3,-7,1,-2,6,-5,6,-2,10,-3,6,1,-5,1]);
}
function debris(g,a,h,v,u){
  var main=a.tip===h,big=a.big,r=main?(big?1.82:1.32):a.fin?.76:.5;
  place(g,h.x,h.y+6,0,1);
  g.save();g.globalAlpha*=1-ramp((u-.46)/.54);
  g.scale(r*(.64+.36*out(u*3)),r*.75);
  stamp(g,big?'lava':'frost',-22,-9,44,19,fracture,big);g.restore();
  if(u<.55){
    g.save();g.scale(r,r*(1-ramp(u/.55)));
    stamp(g,big?'dust':'snow',-15,-17,30,21,dust,big);g.restore();
  }
  if(!M.compactCast(v)){
    var k=big?gold:sky,n=main?8:2;
    for(var j=0;j<n;j++){
      var s=j%2?-1:1,arc=sin(pi*u),b=main?2+j*.55:1;
      var x=s*(4+u*(8+5*b)),y=3*u-(3+b*4)*arc;
      place(g,x,y,3*u+j+a.n,(1-u)*(main?.39:.21));
      stamp(g,'rock',-11,-11,22,22,rock);g.restore();
    }
    if(main)for(s=-1;s<=1;s+=2){
      var w=(big?48:34)*out(u*1.7);
      stroke(g,s*3,2,s*w,-10*arc,s*13,8*(1-u),k,white);
      stroke(g,s*7,1,s*w*.82,-21*arc,s*15,5*(1-u),big?sun:blue,k);
    }
  }
  g.restore();
}
function feathers(g){
  poly(g,ink,[-11,-6,0,-1,11,-6,9,-2,11,-2,7,1,0,3,-7,1,-11,-2,-9,-2]);
  poly(g,blue,[-10,-5,0,0,10,-5,6,-1,9,-1,0,2,-9,-1,-6,-1]);
  poly(g,sky,[-9,-4,0,0,9,-4,4,0,0,1,-4,0]);
}
function charge(g){
  poly(g,ink,[-4,0,0,-5,4,0,0,4]);poly(g,gold,[-3,0,0,-4,3,0,0,3]);
  poly(g,ivory,[-3,0,0,-4,0,3]);
}
X.kind('kiteShards',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result||!a.n)return;
  var d=v.gclk-a.mark,u=d/(a.fin?.57:.15);
  g.save();
  try{
    if(u<1){
      g.save();g.globalAlpha*=1-ramp((u-.33)/.66);
      for(var i=0;i<a.hits.length;i++)debris(g,a,a.hits[i],v,v.calmN?.31:u);
      g.restore();
    }
    if(!a.fin)return;

    var k=v.calmN?1:out(d/.28);
    g.globalAlpha*=1-ramp((d-.43)/.32);
    for(i=0;i<a.wards.length;i++){
      var w=v.vu[a.wards[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+15,0,(.67+.33*k)*(.55+.45*r.shd.p/r.full));
      stamp(g,'guard',-12,-7,24,11,feathers);g.restore();
    }
    for(var id in a.gauge){
      w=v.vu[id];if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+13-k*3,0,1);
      stamp(g,'gem',-5,-6,10,11,charge);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.jeongpyeonggu={floor:1,delay:.04,span:1.18,
  scene:function(g,p){if(!p.landed)stroke(g,p.x,p.y+6,p.tx,p.ty+6,2,2,teal,sky);},
  draw:function(g,p,t,v){
    var a=p.kite;if(!a||a.cancel||v.sim.result)return;
    var b=court(a,v),k=b.k;
    for(var i=-3;i<=3;i++){
      var r=out((t-Math.abs(i)*.074)*1.4);if(!r)continue;
      place(g,b.x+i*k*(10+r*11),b.y-k*(8+r*(b.tall?78:62)-i*i*3),.16*sin(t*9+i),k*(.45+.5*r));
      stamp(g,'lamp',-6,-8,12,17,lantern);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171328',pine='#10404b',bronze='#177568',mint='#75ffda',red='#dc3825';
var rust='#87401d',gold='#ffb32d',cream='#fff5ab',white='#ffffef';

function read(c,events,i){
  var a=c.peal,tap=a.taps[a.taps.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      tap.hits.push([w.x*16+8,w.y*16+9]);
    if(e.id!==a.id)continue;
    if(e.t==='wiMark'&&e.k==='cover'&&e.ids){
      var ally=c.V.vu[e.ids[0]],cv=ally&&ally.u._wCv;
      if(cv&&cv.by===a.id&&ally.u.side===c.u.side)a.link={id:e.ids[0],cv:cv,at:tap.at};
    }
    if(e.t==='buff'&&e.s==='def'&&e.p>0)a.def=w.u.buffs.def;
  }
  if(tap.hits.length){
    c.sfx(a.fin?'holy':'punch');
    if(a.fin)c.shake(a.big?.32:.21).stop(a.big?.062:.04).light(c.ux,c.uy,31,a.big?gold:mint,.54,.31);
  }
}
function ring(c,last){
  var a=c.peal;a.fin=last;a.mark=c.V.gclk;
  a.taps.push({at:a.mark,hits:[]});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('samyeong',big),{guest:'samyeong',own:1,tier:big?5:4,
    motion:big?'양쪽에서 금빛 종을 여섯 번 치기':'나무로 큰 종을 세 번 치기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.4).castPose(big?gold:mint).sfx('runeTick');
      var v=c.V,b=c.S.beats,dur=b[b.length-1]+1;
      var a=c.peal={big:big,id:c.u.id,sign:c.u.face<0?-1:1,at:v.gclk,mark:v.gclk,cast:c.v&&c.v.cast,
        taps:[],first:big?b[0]/c.S.tempo.pieces[0]:b[0],cut:false,fin:false};
      c.readBeat=read;
      (v.scenes||[]).forEach(function(p){if(p.qid===c.qid&&p.caster===a.id)p.peal=a;});
      c.fx('bronzePeal',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('pealEcho',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    beat:function(c,i,last){ring(c,last);},pulse:function(c){ring(c,false);},
    cancel:function(c){c.peal.cut=true;M.cancelPose(c,c.peal);}
  });
});
function live(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
}
function covered(v,a){
  var b=a.link,w=b&&live(v,b.id);
  if(w&&w.u._wCv===b.cv&&b.cv.t>v.sim.t&&live(v,a.id))return w;
}
function bead(g,x,y,r,c){
  oval(g,x,y,r+.75,r+.75,ink);oval(g,x,y,r,r,c);oval(g,x-r*.27,y-r*.39,r*.36,r*.29,white);
}

function mallet(g,s,h){
  place(g,0,0,0,1);g.scale(s,1);
  var x=14+8*h,y=4-3*h*h;
  for(var k=3;k<14;k+=10)B.line(g,12+k,-17,x+k,y,1.3,ink,1);
  place(g,x,y,0,1);
  poly(g,ink,[-1,-4,15,-4,17,-2,17,3,15,4,-1,4]);
  poly(g,rust,[0,-3,15,-3,16,2,0,3]);
  B.line(g,0,-2,15,-2,1.5,gold,1);
  for(k=3;k<14;k+=10)B.line(g,k,-3,k,3,2,cream,1);
  oval(g,0,0,1.4,3.1,red);g.restore();g.restore();
}
function bell(g,big,small,q){
  var c=big?gold:bronze,h=big?cream:mint,d=big?rust:pine;
  B.ring(g,0,-18,4,4,ink,1);B.ring(g,0,-18,4,2,h,1);
  poly(g,ink,[-17,13,-14,5,-12,-11,-7,-16,7,-16,12,-11,14,5,17,13]);
  poly(g,d,[-15,12,-12,4,-11,-11,-7,-14,7,-14,11,-11,12,4,15,12]);
  poly(g,c,[-12,10,-10,-10,-6,-14,2,-14,6,-10,7,10]);
  poly(g,h,[-10,9,-8,-10,-5,-13,-6,-2,-6,9]);
  for(var i=-1;i<=1;i+=2){
    B.line(g,-12,i*9,12,i*9,3,ink,1);B.line(g,-12,i*9-1,12,i*9-1,1.6,h,1);
    if(!small)for(var j=0;j<3;j++)oval(g,i*8,j*4-5,1.05,1.05,h);
  }
  oval(g,0,1,6,6,ink);oval(g,0,1,5,5,big?red:pine);
  B.spark(g,0,1,4+q*2,cream,1);
  oval(g,0,13,17,3.8,ink);oval(g,0,12,15.8,2.9,h);oval(g,0,13,13.9,1.8,d);
}

function seat(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,l=v.cam.x,t=v.cam.y,r=l+v.W/v.k,b=t+v.H/v.k;
  var s=a.sign,k=Math.min(a.big?1:.91,(r-l)/121,(b-t)/75);
  if((s>0?x-l:r-x)<76*k)s=-s;
  return [Math.max(l+41*k,Math.min(r-41*k,x-s*53*k)),Math.max(t+27*k,Math.min(b-28*k,y-32*k)),s,k];
}
X.kind('bronzePeal',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=live(v,a.id);if(a.cut||!w)return;
  var n=a.taps.length,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),big=a.big;
  var q=n&&!still?1-out(d/(a.fin?.34:.14)):0,loc=seat(v,w,a);
  var s=loc[2],dir=big&&n%2===0?-s:s,i;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.27)/.48);
    place(g,loc[0],loc[1],0,loc[3]);
    var ready=still?.53:n?1-q:1-ramp(d/a.first);
    mallet(g,-s,dir===s||!n?ready:1);
    if(big)mallet(g,s,n&&dir!==s?ready:1);
    place(g,0,-18,-dir*q*sin(d*39)*.19,1);g.translate(0,18);
    bell(g,big,small,q);g.restore();
    if(q&&!small)B.spark(g,-dir*14,4,8*q,white,1);
    var count=big?6:3;
    for(i=0;i<count;i++){
      var x=(i-(count-1)/2)*(big?6:9);
      bead(g,x*s,22-x*x*.014,2.35,i<n?(big?gold:mint):pine);
    }
    g.restore();
    var z=still?.25:out(d/.18);
    if(n&&d<.18){
      var hits=a.taps[n-1].hits;
      for(i=0;i<hits.length;i++){
        var e=hits[i],angle=Math.atan2(e[1]-w.y*16-8,e[0]-w.x*16-8);
        place(g,e[0],e[1],angle,(a.fin?1.3:1)*(1-z*.72));
        stroke(g,-5,0,10,0,-5,5,big?rust:pine,big?cream:mint);
        B.spark(g,3,0,5,white,1);g.restore();
      }
    }
    if(a.fin)g.globalAlpha=1-ramp((d-.57)/.4);
    var ally=covered(v,a),cx=w.x*16+8,cy=w.y*16+15;
    if(ally){
      var h=still?1:out((v.gclk-a.link.at)/.19),ax=ally.x*16+8,ay=ally.y*16+15;
      stroke(g,cx,cy,cx+(ax-cx)*h,cy+(ay-cy)*h,8,3,pine,mint);
      place(g,ax,ay,0,.7+.3*h);
      poly(g,ink,[-6,-4,0,-6,6,-4,5,2,0,6,-5,2]);
      poly(g,mint,[-5,-3,0,-5,5,-3,4,1,0,5,-4,1]);
      poly(g,bronze,[0,-4,4,-2,3,1,0,4]);g.restore();
    }
    if(a.def&&w.u.buffs.def===a.def&&a.def.t>0){
      stroke(g,cx-8,cy-3,cx+8,cy-3,9,6,rust,gold);bead(g,cx,cy+1,2.1,cream);
    }
  }finally{g.restore();}
}});
X.kind('pealEcho',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=live(v,a.id);if(a.cut||!w||v.calmN)return;
  var n=a.taps.length;
  g.save();
  for(var i=Math.max(0,n-(M.compact(v)?1:3));i<n;i++){
    var last=a.fin&&i===n-1,t=(v.gclk-a.taps[i].at)/(last?.47:.26);
    if(t>=1)continue;
    var r=9+(last?34:20)*out(t);
    g.globalAlpha=(1-t)*.88;g.beginPath();g.ellipse(w.x*16+8,w.y*16+13,r,r*.66,0,0,pi*2);
    g.lineWidth=3;g.strokeStyle=ink;g.stroke();g.lineWidth=1.7;g.strokeStyle=a.big?gold:mint;g.stroke();
  }
  g.restore();
}});

M.solo.samyeong={floor:1,delay:.25,span:.94,
  scene:function(g,p){
    if(p.landed||p.beat>=0)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+5*s,p.y+6,p.x+s*(15-4*p.h),p.y-3,s*4,3,ink,p.aw?gold:mint);
  },
  draw:function(g,p,t,v){
    var a=p.peal,w=a&&live(v,a.id);if(!w||!a.fin||a.cut)return;
    var loc=seat(v,w,a),target=covered(v,a)||w;
    for(var i=0;i<6;i++){
      var k=ramp((t-i*.052)/.63),ang=pi*i/3;
      var x=loc[0]+(i-2.5)*6*loc[2]*loc[3],y=loc[1]+(22-Math.pow(i-2.5,2)*.5)*loc[3];
      var tx=target.x*16+8+cos(ang)*10,ty=target.y*16+15+sin(ang)*5;
      bead(g,x+(tx-x)*k,y+(ty-y)*k-12*sin(pi*k),2.2,i%2?red:gold);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,place=P.place,out=P.out,ramp=P.ramp,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var dark='#191731',navy='#25396b',blue='#387bba',aqua='#6fe4ef',mint='#9affd4';
var bronze='#863e29',copper='#cd6726',gold='#ffc451',cream='#fff2a6',white='#ffffed';


function read(c,events,i){
  var a=c.watch;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var focus=e.t==='mend'&&e.id===c.u.id&&!e.ward&&!e.dark;
    var heal=e.t==='heal'&&e.v>0&&!e.drain,quick=e.t==='buff'&&e.s==='quick'&&e.p>0;
    if(!focus&&!heal&&!quick&&e.t!=='cleanse')continue;
    var id=focus?e.tid:e.id,w=c.V.vu[id];
    if(!w||w.u.side!==a.side||w.u.dead||w.u.veil||!c.ids||c.ids.indexOf(id)<0)continue;
    if(focus){a.focus=id;continue;}
    var b=a.lit[id]||(a.lit[id]={n:0,hp:0});
    if(heal){
      if(b.n!==a.n){b.n=a.n;b.hp=0;b.at=a.mark;}
      b.hp+=e.v;
    }else if(quick)b.quick=w.u.buffs.quick;
    else b.clean=a.mark;
  }
}
function raise(c,last){
  var a=c.watch;
  a.n++;a.mark=c.V.gclk;a.fin=last;
  c.sfx(last?'heal':a.n===1?'chant':'runeTick');
}
function ledge(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  if((s>0?l+w-x:x-l)<82)s=-s;
  var cx=Math.max(l+32,Math.min(l+w-32,x+s*64)),cy=Math.max(t+40,Math.min(t+h-39,y-8));

  function free(py){
    if(py<t+40||py>t+h-39)return false;
    for(var id in v.vu){
      var u=v.vu[id];
      if(!u.gone&&!u.u.dead&&!u.u.veil&&Math.abs(u.x*16+8-cx)<36&&Math.abs(u.y*16+6-py)<47)return false;
    }
    return true;
  }
  if(h>144&&!free(cy))cy=free(cy+57)?cy+57:free(cy-57)?cy-57:cy;
  return {s:s,x:cx,y:cy};
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nightingale',big),{tier:big?5:4,guest:'nightingale',own:1,
    motion:big?'별등의 여섯 창이 차례로 밝아지고 초승달이 뜬다':'등잔의 심지가 세 번 올라간다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(.33).castPose(big?aqua:gold);
      var v=c.V,dur=c.S.beats[0]+1.24;
      var a=c.watch={big:big,side:c.u.side,n:0,at:v.gclk,mark:v.gclk,fin:false,cancel:false,
        cast:c.v&&c.v.cast,lit:Object.create(null),loc:ledge(v,c.ux*16+8,c.uy*16+8,c.u.face<0?-1:1)};
      if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.lampAt=a.loc;break;}
      }
      if(c.on)c.fx('watchLamp',{a:a,dur:dur});
      c.fx('watchWicks',{a:a,dur:dur});
    },
    pulse:function(c){raise(c,false);},beat:function(c,i,last){raise(c,last);},
    cancel:function(c){c.watch.cancel=true;M.cancelPose(c,c.watch);}
  });
});
function flame(g,x,y,k,lean){
  place(g,x,y,0,k);
  g.beginPath();g.moveTo(lean,-17);g.bezierCurveTo(lean-2,-11,-8,-9,-5,-3);
  g.bezierCurveTo(-2,3,9,-1,4,-11);g.quadraticCurveTo(4,-8,2,-8);
  g.quadraticCurveTo(4,-13,lean,-17);g.fillStyle=copper;g.fill();
  oval(g,0,-5,4,5,gold);poly(g,gold,[-4,-5,lean,-13,4,-5]);
  oval(g,0,-3,2.7,3.6,white);poly(g,white,[-2.6,-4,lean*.4,-9,2.6,-4]);
  g.restore();
}
function hanger(g,y){
  B.ring(g,0,y,6,4,dark,1);B.ring(g,0,y,6,2,gold,1);
  B.line(g,-3,y-5,1,y-6,1.5,cream,1);
}
function lamp(g,n,u,sway,small){
  var lift=(n-1+u)*2.5;
  hanger(g,-26);
  oval(g,0,24,19,4,dark);
  poly(g,dark,[-12,-15,12,-15,18,4,14,18,-14,18,-18,4]);
  poly(g,blue,[-10,-14,10,-14,16,4,12,16,-12,16,-16,4]);
  poly(g,aqua,[-9,-14,8,-14,12,4,10,15,-11,14,-14,3]);
  oval(g,0,4,11.8,12.8,cream);
  if(!small)B.glow(g,0,1,25,gold,.81);
  B.line(g,0,14,0,12-lift,3,dark,1);
  flame(g,0,12-lift,.71+.26*n,sway);
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    stroke(g,11,-15,13,17,-9,5,bronze,gold);
    stroke(g,10,-10,13,0,-1.7,2.8,white,white);
    g.restore();
  }
  poly(g,dark,[-17,-12,-10,-18,-5,-22,5,-22,10,-18,17,-12]);
  poly(g,gold,[-13,-14,-4,-21,4,-21,13,-14]);poly(g,cream,[-10,-15,-4,-20,0,-20,-4,-15]);
  oval(g,0,17,16,4,bronze);oval(g,0,15,16,3,gold);
  poly(g,dark,[-13,17,13,17,17,24,-17,24]);B.line(g,-14,24,14,24,2,gold,1);
  for(j=0;j<3;j++)oval(g,7*j-7,20.5,2.3,2.2,j<n?cream:blue);
}

function starLamp(g,n,u,sway,small){
  hanger(g,-31);
  B.ring(g,0,0,25,4,dark,1);B.ring(g,0,0,25,2,gold,1);
  for(var j=0;j<6;j++){
    var on=j<n,k=j<n-1?1:on?u:0;
    place(g,0,0,j*pi/3,1);
    g.translate(0,-6*k);
    poly(g,dark,[-9,-16,0,-25,9,-16,0,-5]);
    poly(g,on?gold:blue,[-7.4,-16,0,-23,7.4,-16,0,-7]);
    poly(g,on?cream:navy,[0,-23,7.4,-16,0,-7]);
    poly(g,on?copper:dark,[-4.5,-16,0,-21,4.5,-16,0,-10]);
    if(on)B.spark(g,0,-16,3+1.8*k,white,1);
    if(!small&&j===n-1)B.spark(g,0,-26,6*(1-k),aqua,1);
    g.restore();
  }
  oval(g,0,0,13,13,dark);oval(g,0,0,11.6,11.6,gold);oval(g,0,0,10,10,navy);
  if(!small)B.glow(g,0,0,19,aqua,.55);
  flame(g,0,7,.84+.18*(1-u),sway);
  poly(g,dark,[-6,28,6,28,0,37]);poly(g,aqua,[-4,29,4,29,0,35]);
}
X.kind('watchLamp',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var calm=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=v.gclk-a.mark;
  var u=calm?1:out(d/.28),lift=calm?1:out(t/.3),sway=calm?0:1.7*sin(13*t);
  place(g,a.loc.x,a.loc.y+9*(1-lift),calm?0:.08*sin(t*6)*(1-lift),.8+.2*lift);
  try{
    g.scale(a.loc.s,1);
    if(a.fin)g.globalAlpha*=1-ramp((d-(a.big?.24:.51))/.51);
    if(!small)B.glow(g,0,0,47+5*(1-u),a.big?aqua:gold,.59);
    if(a.big)starLamp(g,a.n,u,sway,small);
    else lamp(g,a.n,u,sway,small);
  }finally{g.restore();}
}});

X.kind('watchWicks',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var now=v.gclk,calm=v.calmN,small=M.compact(v);
  for(var id in a.lit){
    var b=a.lit[id],w=v.vu[id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
    var focus=id===a.focus&&b.n===1,age=now-b.at,life=focus?.64:.34;
    var x=w.x*16+8,y=w.y*16+13,s=a.loc.s;
    if(focus&&!small&&age<life)stroke(g,a.loc.x,a.loc.y,x,y,-18*s,4*(1-age/life),gold,cream);
    place(g,x,y,0,1);
    if(a.fin)g.globalAlpha*=1-ramp((now-a.mark-.34)/.35);
    if(b.quick&&w.u.buffs.quick===b.quick&&b.quick.t>0&&b.quick.p>0){
      for(var j=0;j<2;j++)stroke(g,-7+j*5,3,2+j*5,0,3,4,navy,mint);
    }
    if(b.clean!=null&&now-b.clean<.51){
      var r=calm?1:out((now-b.clean)/.51);
      for(j=-1;j<=1;j+=2)stroke(g,j*6,0,j*(7+6*r),-6-6*r,j*6,4,blue,white);
    }
    if(b.hp&&age<life){
      var u=calm?1:out(age/.23),k=.45+Math.min(.27,b.hp/w.u.mhp);
      g.globalAlpha*=1-ramp((age/life-.66)/.34);
      g.translate(s*(focus?10:8),-u*3);
      if(focus){oval(g,0,0,5,2,dark);oval(g,0,-1,4,1.4,gold);}
      flame(g,0,-1,focus?.81:k,0);
    }
    g.restore();
  }
}});
M.solo.nightingale={floor:1,delay:.24,span:1.14,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-8,p.y+5,p.x+8,p.y+5,5,3,bronze,cream);},
  draw:function(g,p,t,v){
    var loc=p.lampAt||ledge(v,p.x,p.y,cos(p.a)<0?-1:1),u=out(t/.72),q=sin(pi*t);
    place(g,loc.x,loc.y+9-14*u,0,1);g.scale(loc.s,1);
    oval(g,0,0,20*u,20*u,navy);B.glow(g,0,0,36,aqua,.42);
    place(g,0,0,0,u);
    g.beginPath();g.arc(0,0,16,-1.5,1,false);
    g.bezierCurveTo(-5,7,-7,-5,1,-16);g.fillStyle=cream;g.fill();
    B.spark(g,-8,-2,5,white,1);g.restore();
    for(var j=0;j<6;j++){
      var r=22+6*u,h=j*pi/3+.54*u;
      B.spark(g,r*sin(h),-r*cos(h),4*q,gold,1);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#101733',glass='#b1eeff',white='#ffffec',deep='#00635c';
var jade='#00c9a4',lime='#bcff4c',mint='#74ffcf',violet='#7848d9',blue='#62dbff',gold='#ffbe46';
function start(c,big){
  var s=c.S,at=c.V.gclk,a=c.trail={big:big,at:at,mark:at,sign:c.dx<0?-1:1,cut:false,fin:false,
    taps:[],seeds:[],poison:[],loss:[],tiles:[],count:s.tempo.count};

  a.next=D.ultPart({tempo:s.tempo,bi:0,sub:big?1:0,at:s.beats}).at;
  c.readBeat=read;
  D.WI_FXH.con(c);
  c.dim(big?.52:.35).castPose(mint).sfx('magic');a.cast=c.v&&c.v.cast;
  c.fx('cu_tracks',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:c.e.dur+.83});
  c.fx('cu_glass',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:c.e.dur+.72});
}
function tap(c,last){
  var a=c.trail;
  a.mark=c.V.gclk;a.fin=last;
  a.taps.push({at:a.mark,hits:[]});
}

function read(c,events,i){
  var a=c.trail,n=a.taps.length,tap=a.taps[n-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(a.fin&&e.t==='hazard'&&e.id===c.u.id&&e.k==='poison')a.tiles=e.tiles;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'){
      tap.hits.push([w.x*16+8,w.y*16+9]);
      if(a.big&&n===1)a.seeds.push(e.id);
    }
    if(a.fin&&e.t==='status'&&e.s==='poison')a.poison.push(e.id);
    if(a.fin&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push(e.id);
  }
  if(!tap.hits.length)return;
  if(a.fin){
    c.boom('poison').shake(a.big?.26:.15).stop(.042);
    if(!c.calm)c.light(c.cx,c.cy,34,mint,.5,.3);
  }else if(!a.big||n===1||n===2)c.sfx('star');
}
[false,true].forEach(function(big){
  D.skfx.reg(D.wiUlt('curie',big),{tier:big?5:4,guest:'curie',own:1,
    motion:big?'빛나는 돌을 붙이고 여덟 줄기 빛을 쏜다':'유리관에서 빛나는 네 방울을 떨어뜨린다',
    cast:function(c){start(c,big);},pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:function(c){c.trail.cut=true;M.cancelPose(c,c.trail);}
  });
});
function stone(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,ink,[0,-8,6,-2,4,5,-1,8,-6,2,-5,-4]);
  poly(g,col,[0,-6,4,-2,3,4,-1,6,-5,1,-4,-3]);
  poly(g,white,[-4,-3,0,-6,2,-2,-2,0]);
  poly(g,deep,[-2,0,3,4,-1,6,-5,1]);
  g.restore();
}
function drop(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-7,4,-1,4,2,2,5,-2,5,-4,2,-4,-1]);
  oval(g,0,1,3,3,jade);poly(g,mint,[0,-5,3,1,-3,1]);oval(g,-1,0,1,1.5,white);g.restore();
}
function vial(g,n,q,small){
  poly(g,ink,[-10,-16,10,-16,10,-10,8,-10,8,9,3,13,2,18,-2,18,-3,13,-8,9,-8,-10,-10,-10]);
  poly(g,glass,[-7,-11,7,-11,7,8,2,12,1,17,-1,17,-2,12,-7,8]);
  poly(g,'#164563',[-5,-11,5,-11,5,8,0,12,-5,8]);
  if(n<4){
    var top=-8+n*4;
    poly(g,deep,[-5,top,5,top,5,8,0,12,-5,8]);
    poly(g,jade,[-5,top,3,top,3,7,0,11,-5,8]);
    oval(g,0,top,5,1.5,mint);
    if(!small)oval(g,-2,top,2,1,white);
  }
  poly(g,gold,[-9,-15,9,-15,9,-12,-9,-12]);oval(g,0,-15,8,1.6,white);
  for(var i=0;i<4;i++)stroke(g,6,-8+4*i,1,-8+4*i,0,2,ink,i<n?glass:lime);
  stroke(g,-5,-10,-5,8,-1,2,glass,white);
  if(n<4)drop(g,0,17+5*q,.34+.54*q);
}

function chamber(g,n,q,k,small){
  oval(g,0,0,16,16,ink);oval(g,0,0,14,14,violet);oval(g,0,0,12,12,ink);
  for(var i=0;i<8;i++){
    var lit=i<q*8,spent=i<n-1;
    place(g,0,0,i*pi/4,1);g.translate(0,spent?-5-9*k:-2*q);
    poly(g,ink,[-6,-9,-5,-17,0,-21,5,-17,6,-9,0,-6]);
    poly(g,spent?violet:lit?gold:blue,[-5,-10,-4,-16,0,-19,4,-16,5,-10,0,-8]);
    poly(g,spent?ink:lit?white:glass,[0,-18,3,-15,0,-10,-3,-15]);
    if(!small)stroke(g,0,-16,0,-12,0,2,violet,ink);
    g.restore();
  }
  if(!small){
    for(var j=0;j<3;j++){
      var theta=j*2*pi/3+q*4;
      oval(g,7*cos(theta),7*sin(theta),1.2,1.2,white);
    }
  }
  stone(g,0,0,.82+q*.46,lime);
}

D.skfx.kind('cu_glass',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,d=v.gclk-a.mark,n=a.taps.length;
  var away=a.fin?(still?1:out(d/.55)):0,cam=v.cam,side=a.sign;
  var dx=x-cam.x,room=v.W/v.k,top=y-cam.y;
  if(dx<63)side=-1;else if(dx>room-63)side=1;
  var ox=x-side*Math.min(32,Math.max(0,(side>0?dx:room-dx)-27));
  var oy=y-(top>57?Math.min(top-26,43):Math.max(0,top-24)),k=still?1:.6+.4*out(t/.16);
  var q=still?.65:a.big?ramp(t/a.next):ramp(d/a.next);
  g.save();
  try{
    for(var i=n-1;i>=0;i--){
      var tap=a.taps[i],age=v.gclk-tap.at;
      if(age>.26||((small||!a.big)&&i!==n-1))break;
      var b=still?.55:ramp(age/.26),bend=side*(i%2?-1:1)*(a.big?13:7);
      g.save();g.globalAlpha*=1-b;
      for(var j=0;j<tap.hits.length;j++){
        var h=tap.hits[j],hx=h[0],hy=h[1],r=1-b;
        if(!still){
          stroke(g,ox,oy+(a.big?0:16),hx,hy,bend,4*r,a.big?violet:deep,a.big?blue:mint);
          if(!small)stroke(g,ox,oy+(a.big?0:16),hx,hy,bend,1.35*r,white,white);
        }
        stroke(g,hx-8*r,hy+5*r,hx+8*r,hy-5*r,0,4*r,deep,white);
        if(!small)stroke(g,hx-4*r,hy-9*r,hx+4*r,hy+9*r,0,3*r,lime,white);
      }
      g.restore();
    }
    g.globalAlpha*=1-(a.fin?ramp((d-.19)/.4):0);
    place(g,ox,oy,still?0:side*(a.big?q*pi/4:sin(t*6)*.13),k);
    if(a.big)chamber(g,n,q,away,small);
    else vial(g,n,q,small);
    g.restore();
    if(a.fin&&!small)for(i=0;i<(a.big?8:4);i++){
      var angle=i*pi*(a.big?.25:.5)+.22;
      var px=ox+cos(angle)*away*33,py=oy+sin(angle)*away*15+away*away*31;
      if(a.big)stone(g,px,py,.56,blue);else drop(g,px,py,.65);
    }
  }finally{g.restore();}
}});

D.skfx.kind('cu_tracks',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var d=v.gclk-a.mark,still=v.calmN,simple=M.compact(v),k=still?1:out(d/.38);
  g.save();
  try{
    if(!a.fin){
      if(a.big)for(var i=0;i<a.seeds.length;i++){
        var w=v.vu[a.seeds[i]];if(!w||w.u.veil||w.u.dead||w.gone)continue;
        stone(g,w.x*16+14,w.y*16+13,.59,lime);
      }
      return;
    }
    g.globalAlpha*=1-ramp((d-.4)/.35);
    for(i=0;i<a.tiles.length;i++){
      var tile=a.tiles[i],tx=tile[0]*16+8,ty=tile[1]*16+10;
      oval(g,tx,ty,7*k,4*k,deep);oval(g,tx,ty-1,6*k,3*k,jade);
      if(!simple)oval(g,tx-2,ty-1,2*k,1*k,mint);
    }
    for(i=0;i<a.poison.length;i++){
      w=v.vu[a.poison[i]];if(!w||w.u.veil||w.gone)continue;
      drop(g,w.x*16+14,w.y*16+12-6*k,.68);
    }
    for(i=0;i<a.loss.length;i++){
      w=v.vu[a.loss[i]];if(!w||w.u.veil||w.gone)continue;
      place(g,w.x*16+8,w.y*16+12+4*k,0,1);
      poly(g,ink,[-6,-3,0,-1,6,-3,6,0,0,4,-6,0]);
      poly(g,gold,[-5,-2,0,0,5,-2,0,3]);g.restore();
    }
  }finally{g.restore();}
}});

M.solo.curie={floor:0,delay:.29,span:1.05,
  scene:function(g,p){
    if(p.landed)return;
    var side=p.tx<p.x?-1:1;
    stroke(g,p.x+side*7,p.y,p.x+side*18,p.y-12,-4*side,3,deep,glass);
    stone(g,p.x+side*18,p.y-12,.54+p.pulse*.22,p.aw?lime:mint);
  },
  draw:function(g,p,t,v){
    var cx=Math.max(v.cam.x+26,Math.min(v.cam.x+v.W/v.k-26,p.x));
    var up=p.y-v.cam.y>60?-1:1,tilt=ramp((t-.11)/.6),cy=p.y+up*(32+7*tilt);
    place(g,cx,cy,-.25+.32*tilt,.84+.16*out(t/.25));
    poly(g,ink,[-22,-15,22,-15,22,15,-22,15]);poly(g,glass,[-20,-13,20,-13,20,13,-20,13]);
    poly(g,'#17375c',[-18,-11,18,-11,18,11,-18,11]);
    for(var i=-1;i<=1;i+=2){
      var q=ramp((t-.11)/.6),a=q*pi*1.6,r=8-6*q;
      g.beginPath();
      for(var j=0;j<=18;j++){
        var s=q*j/18,h=s*pi*1.6,w=8-6*s;
        g.lineTo(-9+17*s+w*sin(h),i*(-3+w*cos(h)));
      }
      g.lineWidth=1.3;g.strokeStyle=i<0?mint:blue;g.stroke();
      oval(g,-9+17*q+r*sin(a),i*(-3+r*cos(a)),1.5,1.5,white);
    }
    stone(g,-13,0,.78,lime);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,cos=Math.cos,sin=Math.sin,stamp=P.stamps(true),box=P.rect;
var ink='#100f24',plank='#512432',oak='#a9512c',red='#c72437',gold='#ffbb37',cream='#fff1bb';
var blue='#245382',steel='#8ccfe3',sky='#eaffff',sea='#088f9a',foam='#64fff6',fire='#ff551b';
function ring(g,x,y,r,col,w){
  g.beginPath();g.arc(x,y,r,0,pi*2);g.strokeStyle=col;g.lineWidth=w;g.stroke();
}
function read(c,evs,i){
  var a=c.port,shot=a.shots[a.shots.length-1],ids=evs[i].ids||[];
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var b=c.V.vu[e.id];if(!b||b.u.veil)continue;
    if(!shot&&e.t==='buff'&&e.s==='atk'&&e.p<0){
      (b.u.side===c.u.side?a.smoke:a.fear).push(e.id);
      M.claspLoss(c,b,evs,i,trace);
    }
    if(shot&&e.t==='hit'&&(!e.series||e.series===c.qid)&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      shot.hits.push([b.x*16+8,b.y*16+12]);
  }
}
function fireGun(c,last){
  var a=c.port;
  a.shots.push({at:c.V.gclk,hits:[]});
  c.sfx(last&&a.big?'boom':'hf_gun');
  if(last){a.done=true;c.shake(a.big?.32:.17).stop(a.big?.055:.03);}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('captainhook',big),{tier:big?5:4,guest:'captainhook',own:1,
    motion:big?'포문 네 곳이 차례로 열리고 닻이 내린다':'쇠갈고리를 걷고 권총 두 발 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.39).castPose(gold).sfx('sword');
      var a=M.bindCast(c,'port',read,{big:big,side:c.u.side==='enemy'?-1:1,smoke:[],fear:[],shots:[],done:false});
      var dur=c.e.dur+.83;
      c.fx('gunport',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('saltflash',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    pulse:function(c){fireGun(c,false);},
    beat:function(c,i,last){
      if(i===0){c.port.warn=c.V.gclk;c.sfx('tellTick');}
      else fireGun(c,last);
    },
    cancel:M.cancelCast
  });
});

function hook(g){
  function edge(c,w){
    g.beginPath();g.moveTo(-16,9-w);g.lineTo(4,9-w);
    g.bezierCurveTo(19-w,9-w,21-w,-9+w,8,-13+w*.5);
    g.lineTo(10,-12+w);g.lineTo(-1,-14);g.lineTo(10,-19-w*.35);
    g.bezierCurveTo(31+w,-16,29+w,13+w,6,13+w);
    g.lineTo(-16,13+w);g.fillStyle=c;g.fill();
  }
  edge(ink,5);edge(blue,3);edge(steel,1);
  stroke(g,-14,8,17,4,6,3,sky,sky);
  stroke(g,24,1,11,-18,8,3,steel,sky);
  poly(g,ink,[-37,-1,-11,-1,-9,21,-36,20,-31,14,-35,8]);
  poly(g,red,[-33,1,-12,1,-11,18,-32,18,-29,13,-32,7]);
  box(g,-18,0,6,19,gold);box(g,-17,2,3,8,cream);
  poly(g,plank,[-29,12,-19,13,-19,17,-31,17]);
  ring(g,-24,6,2,gold,2);
}
function sweep(g,a,v,x,y,t){
  var still=v.calmN,back=ramp((t-(a.big?.43:.41))/.24);
  if(back===1)return;
  var w=v.W/v.k,h=v.H/v.k,k=Math.min(a.big?1.17:1,w/154,h/119);
  var l=v.cam.x,top=v.cam.y,b=dock(v,x,y);

  var dy=Math.max(top+26*k,b.up?b.y-52*k:y-86*k);
  var q=still?.64:out((t-.07)/.36),cx=-29+65*q,cy=still?0:9*sin(q*pi);
  place(g,Math.max(l+71*k,Math.min(l+w-71*k,x)),dy,0,k);g.scale(a.side,1);
  g.globalAlpha*=1-back;
  if(!still&&q>0){
    stroke(g,-68,-5,cx+3,cy-5,21*q,9,plank,cream);
    stroke(g,-58,5,cx,cy+3,19*q,4,red,gold);
  }
  place(g,cx,cy-(still?0:back*13),still?0:.26-q*.57-.39*back,1);
  stamp(g,'hook',-38,-23,71,46,hook);
  if(!still&&q>.4&&!M.compact(v)){
    var d=sin(pi*ramp((t-.16)/.27));
    stroke(g,7,-17-10*d,7,-17+10*d,0,4*d,cream,sky);
    stroke(g,7-11*d,-17,7+11*d,-17,0,3*d,gold,cream);
  }
  g.restore();g.restore();
}
function flint(g){
  poly(g,ink,[-22,10,-14,0,-16,-7,20,-7,20,2,-4,3,-7,10,-17,14]);
  poly(g,oak,[-20,10,-13,-1,9,-1,7,2,-6,2,-10,9,-17,12]);
  poly(g,gold,[-20,8,-16,13,-19,14,-22,10]);
  box(g,-14,-6,34,5,blue);box(g,-11,-6,29,1,sky);box(g,16,-7,4,7,gold);
  for(var j=0;j<2;j++)box(g,1+7*j,-6,2,5,gold);
  ring(g,-4,4,3,ink,2.5);ring(g,-4,4,3,gold,1);
  box(g,-17,-10,4,8,ink);box(g,-19,-11,7,4,gold);
  box(g,-7,-5,5,5,gold);box(g,-6,-4,3,3,cream);
}

function hull(g){
  poly(g,ink,[-69,-24,-47,-21,-42,-15,42,-15,70,-24,55,1,37,16,-37,16,-58,5]);
  poly(g,oak,[-65,-21,-48,-19,-44,-13,42,-13,65,-20,53,0,36,13,-37,13,-56,4]);
  poly(g,plank,[-57,-5,56,-5,42,8,-43,8]);
  poly(g,gold,[-67,-23,-46,-20,-43,-15,42,-15,68,-23,65,-19,44,-12,-45,-12,-49,-17,-65,-19]);
  box(g,-44,-15,87,1,cream);box(g,-42,7,85,3,gold);
  for(var i=0;i<4;i++){
    var x=i*20-30;
    box(g,x-9,-11,18,18,ink);box(g,x-8,-10,16,16,plank);
  }
  for(i=0;i<3;i++)box(g,-60+i*5,-15+i,3,5,cream);
  stroke(g,44,3,62,-14,6,4,red,gold);
}

function jaw(g,top){
  var green='#286257',light='#70ba87';
  poly(g,ink,[-3,4,0,-8,4,-11,10,-8,21,-7,27,-9,30,-6,29,2,6,3]);
  poly(g,green,[-1,3,1,-7,5,-9,9,-6,22,-5,26,-7,28,-5,28,0,6,1]);
  poly(g,light,[0,-3,4,-9,11,-6,21,-5,26,-7,28,-4,7,-4]);
  if(top){
    oval(g,6,-5,3.5,3.5,ink);oval(g,6,-5,2.2,2.3,gold);box(g,6,-7,1,4,ink);
    box(g,25,-6,2,2,ink);
  }
  for(var j=0;j<4;j++){
    var x=(top?8:11)+5*j;
    poly(g,cream,[x,0,x+4,0,x+2,5]);
  }
}
function gun(g,fired){
  poly(g,ink,[-8,8,-8,0,8,0,8,8]);box(g,-6,1,11,6,blue);box(g,-5,1,2,6,steel);
  oval(g,0,0,9,8,ink);oval(g,0,0,8,7,fired?steel:gold);
  oval(g,0,1,6,5.4,ink);stroke(g,-5,-3,5,-3,-4,2,cream,sky);
  oval(g,0,2,3,2,fired?blue:fire);
}
function spray(g){
  poly(g,blue,[-26,-2,0,0,6,-7,6,-1,20,-11,16,-3,27,-3,14,4,-15,6]);
  poly(g,sea,[-26,-2,1,-1,4,-6,5,0,21,-12,16,-2,26,-4,11,2,-12,4]);
  poly(g,sky,[-26,-2,6,-1,21,-12,11,-2,21,-3,9,0,-10,1]);
}
function wave(g,k){
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.translate(29+7*k,12);g.scale(1,1+.52*k);
    stamp(g,'wave',-27,-13,55,20,spray);g.restore();
  }
  stroke(g,-42,13,43,13,6,6,sea,foam);
}
function smoke(g){
  oval(g,0,0,10,6,blue);oval(g,0,-4,6,5,steel);
  oval(g,-6,-1,4,4,sky);oval(g,6,0,5,5,steel);
  stroke(g,-4,-7,5,-6,-3,2,sky,sky);
}
function mark(g){
  poly(g,ink,[-7,-4,0,-2,7,-4,7,0,0,6,-7,0]);
  poly(g,red,[-6,-3,0,-1,6,-3,6,-1,0,4,-6,-1]);
  stroke(g,-5,-2,4,-2,5,2,gold,cream);
}

function trace(g,a,b,v,front,name,pose){
  if(a.cut||v.sim.result)return;
  var h=M.wrist(b.smudge,name,pose),attack=!v.calmN&&pose==='atk';
  g.translate(h.x,h.y);
  if(a.fear.indexOf(b.u.id)>=0){
    g.rotate(attack?.4:0);g.scale(.13,.13);
    stamp(g,'hook',-38,-23,71,46,hook);
  }else{
    g.translate(attack?-3:0,attack?-2:0);g.scale(.37,.37);
    stamp(g,'smoke',-12,-10,24,18,smoke);
  }
}

function dock(v,x,y){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,k=Math.min(1.08,w/155,h/129);
  var up=t+h-y<50*k,py=y+(up?-54:51)*k;
  return {x:Math.max(l+72*k,Math.min(l+w-72*k,x)),y:Math.max(t+26*k,Math.min(t+h-19*k,py)),k:k,up:up};
}
function flash(g){
  poly(g,red,[-12,1,-6,-3,-8,-14,-3,-10,0,-22,4,-8,10,-13,7,-2,14,2,4,4,0,8,-4,4]);
  poly(g,fire,[-9,0,-5,-2,-7,-9,-2,-6,0,-18,3,-5,9,-9,6,-2,11,0,3,2,0,6,-3,1]);
  poly(g,cream,[-6,0,-2,-2,0,-13,2,-2,6,0,0,3]);
}
function blaze(g,x,y,size,angle){
  if(size<.03)return;
  place(g,x,y,angle,size);stamp(g,'flash',-13,-23,28,32,flash);g.restore();
}
function guns(g,a,v,x,y){
  var b=dock(v,x,y),still=v.calmN,small=M.compact(v),n=a.shots.length,shot=n&&a.shots[n-1];
  var t=v.gclk-a.at,d=n?v.gclk-shot.at:0,fade=a.done?ramp((d-.21)/.43):0;
  var kick=!still&&n?(1-ramp(d/(a.big?.18:.28)))*(a.done?1:.77):0;
  var rise=still?1:out((t-.06)/(a.big?.23:.41)),mx,my,angle=b.up?pi:0;
  if(fade===1||!rise)return;
  place(g,b.x,b.y,0,b.k);g.scale(a.side,1);g.globalAlpha*=(1-fade)*rise;
  if(a.big){
    var roll=still?0:.024*sin(9*t)+.065*kick*(n<3?-1:1),heave=11*(1-rise)+kick*3+fade*8;
    g.save();g.transform(1,roll,0,1,0,heave);
    stamp(g,'hull',-70,-25,142,43,hull);
    for(var i=0;i<4;i++){
      var px=i*20-30,fired=!!a.shots[i],open=still||fired?1:ramp((t-.06-i*.14)/.2);
      var r=i===n-1?kick:0,py=1-(b.up?-1:1)*(8*open-7*r);
      place(g,px,py,b.up?pi:0,(i===3?1.16:1)*(.66+.34*open-.35*r));
      stamp(g,fired?'cold':'gun',-10,-9,20,18,gun,fired);g.restore();
      var h=17*(1-open);
      box(g,px-8,-11,16,h,red);box(g,px-6,-11,2,h,fire);box(g,px-8,-11+h,16,1,gold);
      if(i===n-1){mx=px;my=py+roll*px+heave;}
    }
    var gape=still||a.done?0:out((t-.23)/.45);
    place(g,43,-18,-.06-.38*gape,1);
    stamp(g,'snout',-4,-12,35,19,jaw,true);g.restore();
    place(g,43,-14,-.06,1);g.scale(1,-.69);
    stamp(g,'jaw',-4,-12,35,19,jaw,false);g.restore();
    g.restore();wave(g,kick);
  }else{
    var turn=b.up?.49+.36*kick:-.53-.32*kick+.6*(1-rise),scale=1.26;
    var ox=-42-5*kick-5*(1-rise),oy=(b.up?5:-10)+6*(1-rise)+fade*5;
    place(g,ox,oy,turn,scale);stamp(g,'flint',-23,-12,45,27,flint);
    for(i=0;i<n;i++)box(g,1+i*7,-6,2,5,steel);
    g.restore();
    mx=ox+scale*(20*cos(turn)+3*sin(turn));my=oy+scale*(20*sin(turn)-3*cos(turn));
    angle=turn+pi/2;
  }
  if(n&&!still&&d<.34){
    var puff=out(d/.34);
    if(!small){
      place(g,mx+12*puff*sin(angle),my-13*puff*cos(angle)-4*puff,0,.42+puff);
      g.globalAlpha*=1-ramp(d/.34);stamp(g,'smoke',-12,-10,24,18,smoke);g.restore();
    }
    blaze(g,mx,my,(a.done?1.36:.89)*(1-ramp(d/.19)),angle);
  }
  g.restore();
  if(!n||d>=.23)return;
  var k=still?.37:ramp(d/.23);
  for(i=0;i<shot.hits.length;i++){
    var hit=shot.hits[i],dx=b.x+a.side*mx*b.k-hit[0],dy=b.y+my*b.k-hit[1];
    if(!still&&i<(small?1:12))
      stroke(g,hit[0]+dx*(1-k),hit[1]+dy*(1-k),hit[0],hit[1],(i%2?1:-1)*4*(1-k),(a.done?5:3)*(1-k),fire,cream);
    blaze(g,hit[0],hit[1],(a.done?.89:.61)*(1-k),0);
  }
}
X.kind('gunport',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  sweep(g,a,v,x,y,v.gclk-a.at);
}});
X.kind('saltflash',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  guns(g,a,v,x,y);
  var t=a.warn==null?-1:v.gclk-a.warn;
  if(t<0||t>=.64)return;
  for(var j=0;j<2;j++){
    var ids=j?a.smoke:a.fear;
    for(var i=0;i<ids.length;i++){
      var b=v.vu[ids[i]];
      if(!b||!b.smudge||b.smudge.a!==a||!M.worn(v,b,'smudge'))continue;
      place(g,b.x*16+8,b.y*16+14,0,j?.8:1);
      g.globalAlpha*=1-ramp((t-.32)/.32);
      if(j)stamp(g,'smoke',-12,-10,24,18,smoke);
      else stamp(g,'fear',-8,-5,16,12,mark);
      g.restore();
    }
  }
}});

M.solo.captainhook={floor:1,delay:.28,span:.89,
  scene:function(g,p){
    if(!p.port||p.port.cut||p.port.warn!=null)return;
    stroke(g,p.x-10,p.y+9,p.x+10,p.y+9,5,3,ink,gold);
  },
  draw:function(g,p,t,v){
    var a=p.port;if(!a||!a.done||a.cut||v.sim.result)return;
    var b=dock(v,p.x,p.y),fall=ramp(t/.52),splash=out((t-.46)/.54);
    place(g,b.x,b.y,0,b.k);
    place(g,0,-9+15*fall+8*splash,-.47*a.side*(1-fall),1.14);
    box(g,-2,-21,4,25,ink);box(g,-1,-19,2,22,gold);
    ring(g,0,-20,4,ink,5);ring(g,0,-20,4,cream,2);
    box(g,-12,-12,24,4,ink);box(g,-11,-12,22,2,gold);
    stroke(g,-18,-5,18,-5,23,9,ink,steel);
    for(var j=-1;j<=1;j+=2)poly(g,blue,[j*18,-8,j*20,1,j*12,-2]);
    g.restore();
    if(splash>0)wave(g,sin(pi*splash)*2);
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#18112c',slate='#3a4162',stone='#838da6',silver='#cde1ec',ivory='#fff6d5';
var red='#d82c22',orange='#ff7518',gold='#ffce42',navy='#133b83',blue='#2084cf',ice='#8cffff';
var lead=.42;

function sling(c,big){
  if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
  var v=c.V,b=c.S.beats,t=c.S.tempo,plan=[],o=c.e.from||[c.ux,c.uy];
  for(var i=0;i<b.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,bi:i,sub:j,at:b});
    plan.push(c.e.fall+(part?part.at:b[i]));
  }
  var s=c.dx<0?-1:1,cam=v.cam,w=v.W/v.k||176,h=v.H/v.k||104;
  var x=o[0]*16+8,y=o[1]*16+8;
  var a=c.apron={big:big,s:s,plan:plan,at:v.gclk,mark:v.gclk,taps:[],def:[],slow:[],loss:[],cut:false,fin:false,
    x:Math.max(cam.x+29,Math.min(cam.x+w-29,x-17*s)),y:Math.max(cam.y+19,Math.min(cam.y+h-23,y-38)),
    tx:c.cx*16+8,ty:c.cy*16+8,top:cam.y,tiles:c.tiles};
  c.readBeat=read;
  c.dim(.39).castPose(big?gold:ice).sfx('charge');
  a.cast=c.v&&c.v.cast;
  (v.scenes||[]).forEach(function(p){if(p.qid===c.qid&&p.caster===c.u.id)p.apron=a;});
  c.fx('apronFort',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:c.e.dur+1});
  c.fx('apronStones',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:c.e.dur+1.2});
}
function tap(c,last){
  var a=c.apron;
  a.mark=c.V.gclk;a.fin=last;
  a.taps.push({at:a.mark,hits:[]});
}
function read(c,events,i){
  var a=c.apron,n=a.taps.length,tap=a.taps[n-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i],w=c.V.vu[e.id];
    if(M.beatBoundary(e.t))break;
    if(!w||w.u.veil||w.gone)continue;

    if(a.fin&&e.t==='buff'&&e.s==='def'&&e.p>0&&w.u.side===c.u.side)
      a.def.push({id:e.id,b:w.u.buffs.def});
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+12]);
    if(a.fin&&e.t==='status'&&e.s==='slow'&&w.u.st.slow)a.slow.push({id:e.id,b:w.u.st.slow});
    if(a.fin&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
  if(!tap.hits.length)return;
  if(a.fin)c.boom('quakeHit').light(c.cx,c.cy,33,a.big?gold:silver,.57,.3).shake(a.big?.32:.23).stop(.046);
  else if(!a.big||n%2)c.sfx('slam');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gwonyul',big),{guest:'gwonyul',own:1,tier:big?5:4,
    motion:big?'붉은 천에서 불붙은 돌 열두 개 날리기':'행주치마로 돌 여섯 개 날리기',
    cast:function(c){sling(c,big);},
    beat:function(c,i,last){tap(c,last);},pulse:function(c){tap(c,false);},
    cancel:function(c){c.apron.cut=true;M.cancelPose(c,c.apron);}
  });
});
function block(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function rock(g,x,y,r,ang,hot){
  place(g,x,y,ang,r/7);
  poly(g,ink,[-8,-1,-5,-6,1,-8,7,-4,8,2,4,7,-4,7,-7,4]);
  poly(g,slate,[-7,-1,-4,-5,1,-7,6,-4,7,2,3,6,-4,6]);
  poly(g,hot?orange:stone,[-6,-1,-4,-5,1,-7,6,-4,3,-1,1,4,-5,2]);
  poly(g,hot?gold:silver,[-6,-1,-4,-5,1,-7,4,-5,-1,-3,-2,-1]);
  if(hot)poly(g,ivory,[5,-5,1,0,4,0,0,6,1,2,-1,1]);
  g.restore();
}

function wall(g,big,small){
  block(g,-23,0,46,12,ink);
  var c=big?navy:slate,h=big?gold:silver;
  for(var i=-2;i<=2;i++){
    var x=i*9;
    block(g,x-4,1,8,5,stone);block(g,x-4,7,8,4,c);
    block(g,x-4,-5,8,7,ink);block(g,x-3,-4,6,5,c);block(g,x-3,-4,6,1.7,h);
    if(!small)block(g,x-1,-2,2,2,ink);
  }
  block(g,-23,3,46,1.5,h);
}
function apron(g,big,lift,fill,small,phase){
  var d=8-9*lift,c=big?red:navy,h=big?gold:ice;
  for(var j=-1;j<=1;j+=2){
    var x=j*19;
    B.line(g,x,-9,x,13,3.7,ink,1);B.line(g,x,-9,x,12,1.6,gold,1);
    stroke(g,x,-8,j*28,2+sin(phase+j)*3,j*6,6,c,h);
    oval(g,x,-9,2,2,ink);oval(g,x,-9,1.2,1.2,ivory);
  }
  g.beginPath();g.moveTo(-19,-7);g.quadraticCurveTo(0,d-10,19,-7);
  g.lineTo(13,d+5);g.quadraticCurveTo(0,d+12,-13,d+5);g.closePath();
  g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-17,-6);g.quadraticCurveTo(0,d-9,17,-6);
  g.lineTo(12,d+4);g.quadraticCurveTo(0,d+10,-12,d+4);g.closePath();
  g.fillStyle=c;g.fill();
  for(var i=0;i<fill;i++){
    var k=i===3?0:(i-(Math.min(3,fill)-1)/2)*9;
    rock(g,k,d*.45-6-(i===3?6:0),5.4,i*.7,big);
  }
  g.beginPath();g.moveTo(-18,-7);g.quadraticCurveTo(1,d+9,18,-7);
  g.lineTo(13,d+3);g.quadraticCurveTo(-1,d+12,-13,d+3);g.closePath();
  g.fillStyle=ivory;g.fill();
  stroke(g,-18,-7,18,-7,2*(d+7)*.58,3,c,h);
  for(j=-1;j<=1;j+=2){
    stroke(g,j*16,-4,j*7,d+6,j*4,3,c,h);
    if(!small)stroke(g,j*10,1,j*4,d+6,0,1.7,c,h);
  }
}
X.kind('apronFort',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,t=v.gclk-a.at,d=v.gclk-a.mark,small=M.compact(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.16)/.44);
    place(g,a.x,a.y+11+(still?0:9*(1-out(t/.28))),0,1);
    wall(g,a.big,small);g.restore();
    if(!a.taps.length)return;
    var k=still?.42:out(d/.32),r=5+11*k;
    g.globalAlpha*=1-k;
    for(var i=0;i<a.tiles.length;i++){
      var e=a.tiles[i],x=e[0]*16+8,y=e[1]*16+13;
      if(small&&i%2)continue;
      stroke(g,x-r*.43,y,x+r*.46,y-2,i%2?-3:3,3,ink,a.big?orange:silver);
    }
  }finally{g.restore();}
}});

function traces(g,a,v,d){
  var still=v.calmN,h=still?1:out(d/.3);
  for(var j=0;j<3;j++){
    var list=j===0?a.slow:j===1?a.loss:a.def;
    for(var i=0;i<list.length;i++){
      var q=list[i],w=v.vu[q.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      if(j!==1&&(!q.b||q.b.t<=0||(j?w.u.buffs.def:w.u.st.slow)!==q.b))continue;
      var named=v.sel===q.id&&!v.skillPreview;
      place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.78:1);
      if(j===0){
        for(var s=-1;s<=1;s+=2){
          place(g,s*6,0,-s*.24,1);
          poly(g,ink,[-3,3,-3,-2,1,-6,4,3]);poly(g,ice,[-2,2,-2,-1,1,-4,2,2]);g.restore();
        }
      }else if(j===1){
        g.translate(0,-2+4*h);g.scale(1,.55+.45*Math.min(1,q.n/30));
        poly(g,ink,[-6,-4,0,-1,6,-4,5,1,0,5,-5,1]);poly(g,gold,[-4,-2,0,0,4,-2,0,3]);
      }else{
        g.translate(0,2-4*h);g.scale(.34,.52);
        wall(g,true,true);
      }
      g.restore();
    }
  }
}
function flight(g,a,i,k,small){
  var s=a.s,x=a.x+s*(i%3-1)*6,y=a.y-4,tx=a.tx+s*(i%3-1)*9,ty=a.ty+4;
  var height=Math.min(28+i%3*6,Math.max(6,Math.min(y,ty)-a.top-7+Math.abs(ty-y)*.21));
  var px=x+(tx-x)*k,py=y+(ty-y)*k-4*height*k*(1-k);
  var angle=Math.atan2(ty-y-4*height*(1-2*k),tx-x);
  var r=(i===a.plan.length-1?7:4.8)+sin(pi*k)*1.25;
  place(g,px,py,angle,1);
  if(a.big){
    poly(g,red,[1,-r,-9,-r*.8,-20,-6,-14,-2,-24,1,-15,3,-17,6,2,r]);
    stroke(g,-21,0,3,1,1,8,orange,gold);
    stroke(g,-14,-3,0,2,2,4,gold,ivory);
  }else stroke(g,-18,1,2,0,-2,4,blue,ice);
  if(!small)stroke(g,-10,r+1,2,r,1,2,silver,ivory);
  rock(g,0,0,r,i+5*k*s,a.big);g.restore();
}
function debris(g,a,tap,v,small){
  var t=(v.gclk-tap.at)/.25;if(t>=1)return;
  var k=v.calmN?.28:out(t);
  for(var i=0;i<tap.hits.length;i++){
    var h=tap.hits[i];
    place(g,h[0],h[1],0,1);
    g.globalAlpha*=1-ramp(t);
    stroke(g,-9,0,9,0,3,4,ink,a.big?gold:ice);
    B.spark(g,0,-1,7*(1-k),ivory,1);
    if(!small)for(var j=-1;j<=1;j+=2)rock(g,j*(3+6*k),-8*sin(pi*t),2.5-k,j*(i+k*5),a.big);
    g.restore();
  }
}
X.kind('apronStones',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,n=a.taps.length,still=v.calmN,small=M.compact(v);
  var sent=0,lift=0,i;
  for(i=0;i<a.plan.length;i++){
    var diff=t-a.plan[i]+lead;
    if(diff>=0)sent++;
    lift=Math.max(lift,1-ramp(Math.abs(diff)/.09));
  }
  var group=a.big?4:2,fill=sent===a.plan.length?0:group-sent%group;
  g.save();
  try{
    place(g,a.x,a.y,0,1);
    if(a.fin)g.globalAlpha*=1-ramp((d-.12)/.41);
    g.scale(a.s*(still?1:.57+.43*out(t/.22)),1);
    apron(g,a.big,still?.3:lift,fill,small,still?0:t*11);g.restore();
    if(!still)for(i=n;i<sent;i++)flight(g,a,i,Math.min(.98,1+(t-a.plan[i])/lead),small);
    for(i=Math.max(0,n-(small?1:2));i<n;i++)debris(g,a,a.taps[i],v,small);
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.71)/.43);
      traces(g,a,v,d);
    }
  }finally{g.restore();}
}});

M.solo.gwonyul={floor:1,delay:.19,span:1.18,
  scene:function(g,p){
    var a=p.apron;if(!a||a.cut||p.landed||a.taps.length)return;
    for(var i=-1;i<=1;i+=2)stroke(g,a.tx+10*i,a.ty+2,a.tx+i*(18-6*p.h),a.ty-4,i*4,3,ink,a.big?gold:ice);
  },
  draw:function(g,p,t){
    var a=p.apron;if(!a||a.cut||!a.fin)return;
    var k=out(t/.48),wind=sin(10*t);
    place(g,a.x,a.y-8,0,1);g.scale(a.s,1);
    for(var i=0;i<2;i++){
      var h=out((t-i*.16)/.44);
      place(g,(i?1:-1)*23*(1-h),19-i*9+8*(1-h),0,(1-i*.28)*h);
      wall(g,true,false);g.restore();
    }
    var y=10-k*21;
    B.line(g,-4,9,-4,y,3,ink,1);B.line(g,-4,9,-4,y,1.4,gold,1);
    place(g,-4,y,0,k);
    poly(g,ink,[0,-1,12,-3,26,wind*2,19,6,26,11+wind,12,8,0,11]);
    poly(g,red,[0,0,12,-2,23,wind*2,17,6,23,10+wind,12,7,0,10]);
    stroke(g,0,4,20,4+wind,-2,4,gold,ivory);
    g.restore();g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,place=P.place,out=P.out,ramp=P.ramp,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#21152b',steel='#77a5c5',ice='#c6f5ff',white='#ffffef';
var wine='#74142c',red='#d62e25',fire='#ff7636',gold='#ffc24a',pale='#fff2ad',clay='#95462a';

function read(c,events,i){
  var a=c.stand,ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.id===c.u.id){
      if(e.t==='wiMore'&&e.k==='alone')a.back=e.n;
      if(e.t==='buff'&&e.s==='atk'&&e.p>0)a.atk=c.u.buffs.atk;
      continue;
    }
    var w=c.V.vu[e.id];
    if(!w||w.u.veil||ids.indexOf(e.id)<0||!(e.v>0))continue;
    if(e.t!=='shd'&&(e.t!=='hit'||e.by!==c.u.id||e.type==='reflect'))continue;
    var b=a.marks[e.id]||(a.marks[e.id]={x:w.x*16+8,y:w.y*16+6,n:0,blocked:0});
    if(e.t==='shd')b.blocked+=e.v;
    else b.n++;
  }
  if(a.back)c.sfx('soroCut');
  if(Object.keys(a.marks).length)c.shake(a.big?.24:.12).stop(a.big?.047:.024);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gyebaek',big),{tier:big?5:4,guest:'gyebaek',own:1,
    motion:big?'억새를 가른 고리자루칼이 황산벌에 꽂힌다':'칼집에서 뽑아 한 바퀴 베고 혼자면 되벤다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(big?.47:.19).castPose(big?gold:red).sfx(big?'charge':'ready');
      var v=c.V,wind=c.S.beats[0],a=c.stand={big:big,id:c.u.id,wind:wind,at:v.gclk,mark:v.gclk,
        x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1,cast:c.v&&c.v.cast,back:0,
        marks:Object.create(null),fin:false,cancel:false};
      if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.stand=a;break;}
      }
      c.fx('oathField',{a:a,dur:wind+1.02});
      c.fx('lastStandEdge',{a:a,dur:wind+.92});
    },
    beat:function(c,i,last){
      var a=c.stand;
      a.fin=last;a.mark=c.V.gclk;a.x=c.ux*16+8;a.y=c.uy*16+8;
      c.sfx(big?'yoruCut':'slash');
    },
    cancel:function(c){c.stand.cancel=true;M.cancelPose(c,c.stand);}
  });
});

function sword(g,big,tail,small){
  var l=big?48:40;
  poly(g,ink,[-16,-2.7,0,-3,1,-5,l,-4,l-7,3,0,4,-16,2.7]);
  poly(g,steel,[0,-3,l-3,-2.8,l-8,2,0,3]);
  poly(g,white,[1,.4,l-8,-.5,l-3,-2.8,l-8,2,1,3]);
  B.line(g,4,-1.8,l-10,-1.8,1,ice,1);
  poly(g,wine,[-15,-1.8,1,-2,0,2,-15,1.8]);
  for(var j=0;j<4;j++)B.line(g,-14+j*3,1.6,-12+j*3,-1.7,1.5,gold,1);
  oval(g,0,0,3.4,7.4,ink);oval(g,0,0,2.4,6,gold);oval(g,0,-2,1.4,3,pale);
  B.ring(g,-19,0,5,4.6,ink,1);B.ring(g,-19,0,5,2.6,gold,1);
  if(big){
    stroke(g,-20,4,-36+tail,15-tail,7,6,wine,red);
    stroke(g,-20,4,-25-tail,19+tail,-5,5,red,fire);
    oval(g,-20,4,2.6,2.6,gold);
    if(!small)B.spark(g,-21,-4,3,white,1);
  }
}
function drawOut(g,a,k,small){
  place(g,4+11*k,27,-.14,.79);
  place(g,-8-22*k,0,0,1);sword(g,a.big,k*4,small);g.restore();
  g.translate(-5+22*k,0);
  poly(g,ink,[0,-5,48,-5,44,5,0,5]);
  poly(g,wine,[1,-3,46,-3,43,3,1,3]);B.line(g,3,-2,42,-2,2,red,1);
  for(var j=0;j<3;j++)B.line(g,2+j*19,-4,2+j*19,4,3,gold,1);
  if(!small)B.spark(g,1,-3,3+4*k,pale,1);
  g.restore();
}

function reeds(g,wind,scatter,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    for(var j=0;j<(small?3:5);j++){
      var x=40+j*5,y=26+(j%2)*4,h=16+3*((j*3)%5);
      var m=x-9*wind+4*scatter;
      stroke(g,x,y,m,y-h,-6,2.6,clay,gold);
      stroke(g,x,y,x+8,y-15,-5,4,clay,gold);
      var d=scatter*(8+3*j);
      place(g,m+d,y-h-d*.95,-wind*.4+scatter,1);
      stroke(g,0,1,-4,-15,-3,5,gold,pale);
      if(!small)stroke(g,1,-1,1,-12,3,3,fire,pale);
      g.restore();
    }
    g.restore();
  }
}

function turn(g,a,u,back,small){
  var h=(back?1:-1)*(2.62-5.86*u),r=back?45:a.big?60:53;
  var n=small?11:24;
  for(var j=0;j<3;j++){
    var w=(10-j*3)*(a.big?1:.82);
    g.beginPath();
    for(var i=0;i<=n;i++){
      var q=i/n,z=h+(back?1:-1)*q*(4.85+u),k=r-w*q*.46;
      g.lineTo(k*cos(z),k*.55*sin(z));
    }
    for(i=n;i>=0;i--){
      q=i/n;z=h+(back?1:-1)*q*(4.85+u);k=r-w*q*.46-w*sin(pi*q);
      g.lineTo(k*cos(z),k*.55*sin(z));
    }
    g.closePath();g.fillStyle=j===0?ink:j===1?(back?red:fire):(back?gold:white);g.fill();
  }
  if(!small)B.spark(g,r*cos(h),r*.55*sin(h),5,pale,1);
  return h;
}
X.kind('oathField',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,small=M.compact(v),calm=v.calmN;
  var k=calm?.68:ramp((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y+3,0,1);
  try{
    g.scale(a.s,1);
    if(a.fin)g.globalAlpha*=1-ramp((d-.37)/.48);
    if(a.big)reeds(g,a.fin?.81:k,a.fin?(calm?.5:ramp(d/.72)):0,small);
    if(!a.fin){drawOut(g,a,k,small);return;}
    var u=calm?.5:out(d/.48),b=calm?.48:out(d/.58);
    var h=turn(g,a,u,false,small);
    if(a.back)h=turn(g,a,b,true,small);
    if(a.big&&!small)g.globalAlpha*=1-ramp((d-.29)/.13);
    var ox=cos(h),oy=sin(h),r=a.back?45:a.big?60:53,len=a.big?48:40;
    var angle=Math.atan2(.55*oy,ox),scale=.81-.15*Math.abs(oy);
    place(g,r*ox-len*scale*cos(angle),r*.55*oy-len*scale*sin(angle),angle,scale);
    sword(g,a.big,calm?0:sin(12*d)*4,small);g.restore();
  }finally{g.restore();}
}});

X.kind('lastStandEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.fin)return;
  var d=v.gclk-a.mark,k=v.calmN?.7:out(d/.24),small=M.compact(v),s=a.s;
  if(d<.46)for(var id in a.marks){
    var m=a.marks[id];
    place(g,m.x,m.y,0,1);g.scale(s,1);g.globalAlpha*=1-ramp((d-.18)/.28);
    if(m.blocked)for(var j=-1;j<=1;j+=2)stroke(g,0,2,j*(6+5*k),-9,5*j,4,steel,ice);
    if(m.n){
      stroke(g,-9,8,5+6*k,-7-k*4,3,5,red,white);
      if(a.back&&m.n>1)stroke(g,9,8,-5-6*k,-7-k*4,-3,5,fire,pale);
      if(!small)B.spark(g,0,0,6-3*k,pale,1);
    }
    g.restore();
  }
  var w=v.vu[a.id];
  if(!a.atk||!w||w.u.dead||w.u.veil||w.gone||w.u.buffs.atk!==a.atk||a.atk.t<=0||a.atk.p<=0)return;
  place(g,w.x*16+8,w.y*16+14,0,1);g.globalAlpha*=1-ramp((d-.56)/.32);
  for(j=-1;j<=1;j+=2)stroke(g,0,0,j*10,-5,j*5,4,wine,gold);
  g.restore();
}});
M.solo.gyebaek={floor:1,delay:.4,span:1.21,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-7,p.y+6,p.x+7,p.y+6,4,3,wine,gold);},
  draw:function(g,p,t,v){
    var a=p.stand,s=a?a.s:cos(p.a)<0?-1:1,x=a?a.x:p.x,y=a?a.y:p.y;
    var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
    if((s>0?l+w-x:x-l)<76)s=-s;
    var cx=Math.max(l+23,Math.min(l+w-23,x+s*55)),cy=Math.max(top+48,Math.min(top+h-33,y-3));
    var u=ramp(t/.33),q=sin(pi*t);
    place(g,cx,cy,0,1);g.scale(s,1);
    oval(g,0,25,21,4,ink);
    poly(g,clay,[-20,24,-10,20,0,21,7,18,19,25,4,28]);
    stroke(g,-18,23,13,21,-3,4,fire,gold);
    place(g,4,-20+13*u,pi*.54,.8);sword(g,true,sin(7*t)*3,false);g.restore();
    for(var j=0;j<7;j++){
      var r=(j%2?1:-1)*(3+j*2.2);
      stroke(g,r*.7,25,r+7*q,16-j*3,-5,2,clay,gold);
      stroke(g,r+7*q,16-j*3,r+10*q,8-j*3,3,4,gold,pale);
    }
    B.spark(g,5,-14,5*q,white,1);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#18162d',navy='#23396a',steel='#6886b9',frost='#d0efff';
var brass='#ae5521',gold='#ffaa24',fire='#ff531b',lemon='#ffed77',white='#fffde6',smoke='#a6b2cf';
function read(c,evs,i){
  var a=c.battery,tap=a.taps[a.taps.length-1],ids=evs[i].ids||[];
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+12]);
    if(a.end&&e.t==='status'&&e.s==='slow'&&M.activeStatus(c,w,evs,i,0)){
      M.clasp(c,w,'st','slow',mud);
      a.slow.push(e.id);
    }
    if(a.end&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
}

D.fogBattery={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy];
    c.dim(.35).castPose(gold).sfx('gandalHorn');
    var a=M.bindCast(c,'battery',read,{big:big,s:c.dx<0?-1:1,
      x:f[0]*16+8,y:f[1]*16+8,end:false,taps:[],loss:[],slow:[]});
    c.fx('np_dawn',{x:c.cx,y:c.cy,x1:f[0],y1:f[1],a:a,dur:c.e.dur+.93});
    c.fx('np_round',{x:c.cx,y:c.cy,x1:f[0],y1:f[1],a:a,dur:c.e.dur+.76});
  },
  warn:function(c,e){
    var a=c.battery;

    a.first=e.dur;a.fire=e.dur*.35;
    c.at(a.fire,function(){if(!a.cut&&!a.taps.length)c.boom('quakeHit');});
    c.at(e.dur*.69,function(){if(!a.cut&&!a.taps.length)c.sfx('fallWhistle');});
  },
  land:function(c,last){
    var a=c.battery;
    a.taps.push({at:c.V.gclk,hits:[]});a.end=last;
    c.boom(a.taps.length===1?'meteorHit':'quakeHit');
    if(c.ids&&c.ids.length)c.shake(last?.24:.14).stop(last?.045:.023);
    if(!c.calm)c.light(c.cx,c.cy,36,last?gold:fire,.58,.23);
  },
  cancel:M.cancelCast
};
var stamp=P.stamps();

function mud(g,a,w,v,front,spn,pose,step){
  var tilt=!v.calmN&&w.t<1?.2*sin(pi*w.t)*(step===2?-1:1):0;
  place(g,0,-1,tilt,.84);
  stamp(g,'mud',-11,-4,22,8,puddle);g.restore();
}
function puddle(g){
  for(var j=-1;j<=1;j+=2){
    oval(g,j*6,0,3.4,2.3,ink);oval(g,j*6,-.5,2.5,1.5,frost);oval(g,j*6,0,1.7,.8,navy);
  }
  stroke(g,-5,0,5,0,2,3,navy,frost);
}
function wheel(g,r,small){
  place(g,-3,6,r,1);
  oval(g,0,0,11,11,ink);oval(g,0,0,9.5,9.5,gold);oval(g,0,0,8,8,brass);oval(g,0,0,6.7,6.7,ink);
  for(var i=0;i<(small?3:5);i++){
    g.rotate(pi/(small?3:5));
    g.fillStyle=gold;g.fillRect(-.76,-8,1.52,16);
  }
  oval(g,0,0,3.5,3.5,ink);oval(g,0,0,2.3,2.3,lemon);g.restore();
}
function howitzer(g,kick,turn,aim,big,small){
  poly(g,ink,[-25,12,1,-5,9,2,-20,16,-25,16]);poly(g,brass,[-22,12,1,-3,6,2,-20,14]);
  place(g,0,0,-aim-.14*kick,1);g.translate(5-5*kick,0);g.scale(1.32,1);
  poly(g,ink,[-18,-3,-13,-8,14,-6,15,-8,20,-8,20,8,15,8,14,6,-13,8,-18,3]);
  poly(g,big?navy:brass,[-16,-2,-12,-6,17,-4,17,4,-12,6,-16,2]);
  poly(g,big?steel:gold,[-14,-3,-12,-6,16,-4,16,0,-14,0]);
  stroke(g,-14,-4,16,-3,0,2,lemon,white);
  for(var j=0;j<3;j++){
    var x=j===0?-11:j===1?6:16;
    g.fillStyle=gold;g.fillRect(x,-6,2.4,12);g.fillStyle=lemon;g.fillRect(x,-6,2.4,3);
  }
  g.fillStyle=brass;g.fillRect(16,3,2.4,3);
  if(big)poly(g,gold,[-7,0,-3,-4,1,0,-3,4]);
  g.restore();wheel(g,turn,small);
}

function shot(g,v,a,x,y,t,small,still){
  var fireAt=a.fire,fall=a.first,dt=t-fireAt;
  if(!fall||t>fall+.39)return;
  var k=a.big?1.52:1.1,s=a.s,left=v.cam.x,right=left+v.W/v.k;
  var ox=Math.max(left+27*k,Math.min(right-27*k,a.x-s*29));
  var oy=Math.min(v.cam.y+v.H/v.k-18*k,a.y+13);
  var h=Math.max(6,Math.min(a.big?53:43,Math.min(oy,y)-v.cam.y-19));
  var theta=Math.atan2(Math.max(9,1.65*h+oy-y),Math.max(3,s*(x-ox)));
  var rise=still?1:out(t/fireAt),kick=still?0:out(dt/.07)*(1-ramp((dt-.08)/.27));
  var mx=ox+s*31*k*cos(theta),my=oy-31*k*sin(theta);
  h=Math.max(4,Math.min(h,(my+y)*.5-v.cam.y-16));
  g.save();g.globalAlpha*=1-ramp((t-fall)/.33);
  place(g,ox-s*(9*(1-rise)+kick*4),oy,0,k);g.scale(s,1);
  howitzer(g,kick,(1-rise)*-1.7-kick*.3,.15+(theta-.15)*rise,a.big,small);g.restore();
  if(!still&&dt>=0&&dt<.52){
    var puff=out(dt/.5);
    place(g,mx,my,s>0?-theta:pi+theta,k);
    g.save();g.globalAlpha*=.74*(1-ramp(dt/.52));
    for(var j=0;j<(small?2:4);j++)oval(g,(4+j*4)*puff,(j%2?6:-6)*puff,4+7*puff,4+5*puff,j%2?smoke:frost);
    g.restore();
    if(dt<.21){
      var flare=1-ramp(dt/.21);g.scale(flare,flare);
      poly(g,fire,[-6,-5,13,-15,9,-7,36,0,10,6,14,14,-6,5]);poly(g,lemon,[-5,-4,21,-1,8,3,9,8,-5,4]);
    }
    g.restore();
  }
  if(!a.taps.length&&(still||dt>=0)){
    var u=still?.51:Math.min(.985,dt/(fall-fireAt)),r=a.big?9.4:5.6;
    for(var i=small?0:6;i>=0;i--){
      var b=u-.037*i;if(b<0)continue;
      var px=mx+(x-mx)*b,py=my+(y-my)*b-h*4*b*(1-b);
      if(i){oval(g,px,py,r*(.97-i*.11),r*(.97-i*.11),i>3?smoke:i>1?fire:gold);continue;}
      oval(g,px,py,r+1,r+1,lemon);oval(g,px,py,r,r,ink);oval(g,px-r*.11,py-r*.15,r*.8,r*.75,navy);
      stroke(g,px-r*.77,py,px+r*.44,py-r*.7,-r*.61,r*.36,steel,white);
    }
  }
  g.restore();
}

function horizon(g,x,y,r,u,t,small){
  var alpha=g.globalAlpha;
  g.save();g.translate(x,y);
  if(u>0){
    g.save();g.beginPath();g.rect(-3*r,-3*r,6*r,3*r);g.clip();
    g.translate(0,r*(1-1.29*u));
    g.globalAlpha=alpha*.18;
    oval(g,0,0,r*1.2,r*1.2,gold);
    g.globalAlpha=alpha*.65*u;g.fillStyle=lemon;g.beginPath();
    var count=small?5:9;
    for(var i=-count;i<=count;i++){
      var a=i*1.5/count,l=r*(1+u*(i%2?.53:1.23)),dx=sin(a),dy=-cos(a);
      g.moveTo(dx*r-2,dy*r-3*dx);g.lineTo(dx*l,dy*l);g.lineTo(dx*r+2,dy*r+3*dx);
    }
    g.fill();g.globalAlpha=alpha;
    oval(g,0,0,r,r,fire);oval(g,0,0,r-2,r-2,gold);
    oval(g,0,-1,r*.83,r*.83,lemon);oval(g,0,-2,r*.72,r*.72,white);
    g.restore();
  }
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(side,1);
    g.translate(r*(.48*u-.16),0);
    poly(g,navy,[-8,1,8,-1,24,-4,32,-9,47,-4,51,-5,72,1,30,4]);
    poly(g,steel,[2,0,24,-4,32,-9,45,-4,33,-5,38,-2,23,-2]);
    poly(g,frost,[18,-3,32,-9,42,-5,33,-7,29,-4,29,-6]);
    g.translate(r*(.66*u-.25),0);
    for(i=0;i<(small?1:2);i++){
      g.save();g.translate(9*sin(t*3+side+i*3)-9,8*i+side*1.5);
      g.globalAlpha=alpha*(i?.52:.66);g.fillStyle=i?frost:smoke;
      g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(11,-2,15,-5);
      g.quadraticCurveTo(24,-18-3*side,36,-8);g.quadraticCurveTo(50,-15,57,-4);
      g.quadraticCurveTo(71,-7,98,-1);g.quadraticCurveTo(49,11,0,-1);g.fill();
      stroke(g,-6,-1,84,-2,-3,4,u>.4?'#ffce80':frost,white);g.restore();
    }
    g.restore();
  }
  if(u>0)stroke(g,-r*1.4,0,r*1.4,0,0,3,lemon,white);
  g.restore();
}

function blast(g,x,y,d,n,big,still){
  if(d>.47)return;
  var u=still?.68:out(d/.32),w=big?(n===3?74:n===2?58:36):48;
  g.save();g.translate(x,y+7);g.globalAlpha*=still?.54:1-ramp((d-.16)/.31);
  g.scale(w*u/50,(big?(n===3?1.46:n===2?.96:1.24):1)*(.53+.47*u));
  if(n===2)g.transform(1,0,.72,1,0,0);
  for(var j=0;j<3;j++){
    g.fillStyle=j===0?fire:j===1?gold:white;
    g.beginPath();g.moveTo(0,-9);
    for(var side=-1;side<=1;side+=2){
      var s=n===2&&side>0?.35*side:side;
      g.quadraticCurveTo(9*s,-4,14*s,-23-4*side);g.quadraticCurveTo(13*s,-8,31*s,-19-4*side);
      g.quadraticCurveTo(26*s,-6,52*s,-16+4*side);g.quadraticCurveTo(37*s,-4,54*s,0);
      g.quadraticCurveTo(34*s,5,0,4);g.moveTo(0,-9);
    }
    g.fill();g.scale(.78,.73);
  }
  g.restore();
}
D.skfx.kind('np_dawn',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length;
  var d=n?v.gclk-a.taps[n-1].at:0,b=still?.82:out(d/.42),sun=a.big?39:27;
  var h=still?1:out((d-.065)/.53);
  if(a.big)h=n===1?.17*h:n===2?.17+.18*h:.35+.65*h;
  g.save();
  try{
    if(a.end)g.globalAlpha*=1-ramp((d-.55)/.32);
    var hy=Math.max(v.cam.y+sun*1.34,y-18);
    horizon(g,x-a.s*11,hy,sun,n?h:0,still?0:v.gclk-a.at,small);
    if(!n)return;

    var r=a.big?(n===1?28*b:18+5*n+5*b):30*b;
    g.save();g.translate(x,y+4);g.scale(r/32,r/32);
    poly(g,ink,[-46,5,-32,0,-35,-3,-28,-4,-17,-12,-4,-11,10,-15,7,-11,31,-5,42,-9,32,-2,37,4,26,7,24,13,15,10,2,13,-17,12,-30,16,-24,9,-34,5,-28,4]);
    oval(g,0,-1,31,11,brass);oval(g,0,1,28,10,ink);
    poly(g,fire,[-32,1,-17,2,-8,-7,12,-6,9,-4,27,-3,20,0,30,3,8,2,11,5,-9,8,-4,4]);
    if(d<.44)oval(g,0,0,23*(1-b),7*(1-b),lemon);
    g.restore();
    blast(g,x,y,d,n,a.big,still);
    for(var i=0;i<a.loss.length;i++){
      var w=v.vu[a.loss[i].id];if(!w||w.u.veil||w.u.dead||w.gone)continue;
      place(g,w.x*16+8,w.y*16+14+4*b,0,1);
      stamp(g,'loss',-6,-4,12,9,loss);g.restore();
    }
  }finally{g.restore();}
}});
function loss(g){
  poly(g,ink,[-5,-3,0,-1,5,-3,5,1,0,4,-5,1]);
  poly(g,lemon,[-4,-1,0,0,4,-1,0,3]);
}
function chip(g){
  poly(g,ink,[-5,0,-2,-4,4,-3,5,2,-1,4]);poly(g,brass,[-4,-1,-2,-3,3,-2,1,1]);
  stroke(g,-4,-1,4,-3,-2,2,fire,lemon);
}
D.skfx.kind('np_round',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,n=a.taps.length;
  g.save();
  try{
    shot(g,v,a,x,y,t,small,still);
    if(!n)return;
    var tap=a.taps[n-1],d=v.gclk-tap.at;
    if(d>.5)return;
    var k=still?.62:ramp(d/.48),b=still?.81:out(d/.35),s=n===2?-1:1;
    g.globalAlpha*=1-k;
    for(var i=0;i<tap.hits.length;i++){
      var pos=tap.hits[i],tx=pos[0],ty=pos[1];
      stroke(g,tx-7*s,ty+1,tx+6*s,ty-10,4*s,5*(1-k),fire,white);
    }
    if(small)return;
    for(i=0;i<6;i++){
      var side=i%2?1:-1,l=i>>1;
      if(n===2&&side>0)continue;
      place(g,x+side*(17+l*16+side*4)*b*(n===3?1.37:1),y+7-((l%2?17:28)+4*side+l*3)*4*k*(1-k),side*4*k,.58+.18*l);
      stamp(g,'chip',-6,-6,12,12,chip);g.restore();
    }
  }finally{g.restore();}
}});

M.solo.napoleon={floor:0,delay:.27,span:1.12,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx<p.x?-1:1;
    for(var i=0;i<2;i++)stroke(g,p.x-s*30,p.y+17+i*4,p.x+s*6,p.y+17+i*4,-1,3,ink,brass);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var x=Math.max(v.cam.x+32,Math.min(v.cam.x+v.W/v.k-33,p.x)),s=p.tx<p.x?-1:1;
    var y=p.y-v.cam.y>55?p.y-31:p.y+29,b=out(t/.48);
    place(g,x,y,0,1);g.scale(s,1);
    for(var j=-1;j<=1;j+=2)stroke(g,0,0,j*9,15,0,4,ink,gold);
    g.rotate(.25-.62*b);
    for(var i=0;i<3;i++){
      var dx=-22+i*(8+5*b),h=4+i*1.5;
      poly(g,ink,[dx,-h,dx+17,-h,dx+17,h,dx,h]);
      poly(g,i===1?navy:brass,[dx+1,1-h,dx+16,1-h,dx+16,h-1,dx+1,h-1]);
      stroke(g,dx,2-h,dx+16,2-h,0,2,gold,white);
    }
    var edge=10+10*b;
    oval(g,edge,0,4,8,ink);oval(g,edge,0,3,7,frost);oval(g,edge,1,2,4,gold);
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#120e24',night='#243052',jade='#04787c',mint='#57fbe4',frost='#eefffc';
var red='#e22a3d',wine='#791932',gold='#ffbc4a',paper='#fff1bc',wood='#6d352d';

function read(c,evs,i){
  var a=c.seal,b=a.taps[a.taps.length-1],w=c.V.vu[b.id];
  if(!w||w.u.veil)return;
  while(++i<evs.length){
    var e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      b.hit=true;b.x=w.x*16+8;b.y=w.y*16+8;
      b.angle=Math.atan2(w.y-a.y,w.x-a.x);
    }
    if(e.t==='knock')b.push=[e.x*16+8,e.y*16+8];
    if(e.t==='status'&&e.s==='slow')b.slow=true;
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)b.loss=-e.v;
  }
  if(!b.hit)return;
  if(a.fin)c.boom('sword').shake(a.big?.29:.17).stop(a.big?.055:.03);
  else if(!a.big||a.taps.length%3===0)c.sfx(a.big?'wind':'flip');
}
function tap(c,last){
  var a=c.seal;a.mark=c.V.gclk;a.fin=last;
  if(c.v){a.x=c.v.x;a.y=c.v.y;}
  a.taps.push({at:a.mark,id:c.ids&&c.ids[0],hit:false});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('haewonmaek',big),{guest:'haewonmaek',tier:big?5:4,own:1,
    motion:big?'검은 부채로 칼바람 열두 번 보내기':'명부에서 붉은 패 네 장 꺼내 묶기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.32).castPose(big?mint:red).sfx(big?'wind':'flip');
      var v=c.V,b=c.S.beats,dur=b[b.length-1]+1;
      var a=M.bindCast(c,'seal',read,{big:big,x:c.ux,y:c.uy,mark:v.gclk,taps:[],fin:false});
      c.fx('spiritBook',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('spiritCut',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h);}
function tag(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,ink,[-5,-9,5,-9,5,10,0,8,-5,10]);
  poly(g,red,[-4,-8,4,-8,4,8,0,6,-4,8]);
  box(g,-3,-7,6,2,gold);box(g,-3,4,6,1,wine);
  poly(g,paper,[0,-4,2.5,-1,0,2,-2.5,-1]);
  g.restore();
}
function book(g,n,u){
  var w=20*u;
  box(g,-w,-10,w*2,20,ink);box(g,-w,-9,w*2,18,paper);
  box(g,-w,6,w*2,2,gold);
  for(var i=0;i<4;i++){
    var x=(i-1.5)*9*u;
    if(i<n)oval(g,x,0,1.4,1.4,wine);
    else tag(g,x,0,0,.82*u);
  }
  for(i=-1;i<=1;i+=2){
    box(g,i*w-2.5,-13,5,26,ink);box(g,i*w-1.5,-11,3,22,wood);
    box(g,i*w-2,-12,4,3,gold);box(g,i*w-2,9,4,3,gold);
  }
}

function fan(g,n,u,small){
  var step=u*.198;
  for(var j=0;j<12;j++){
    place(g,0,9,(j-5.5)*step,1);g.scale(Math.max(.1,u),1);
    poly(g,ink,[0,0,-4,-24,-2,-30,4,-26,3,-19]);
    poly(g,j<n?jade:night,[0,-4,-2.9,-24,-2,-28,2.8,-25,2,-20]);
    poly(g,j<n?mint:gold,[-3,-24,-2,-29,3,-25,2,-23,-1,-25]);
    if(!small||j===n-1)stroke(g,0,0,-1,-23,0,j===n-1?3:1,j<n?mint:jade,j===n-1?frost:gold);
    g.restore();
  }
  oval(g,0,9,4,4,ink);oval(g,0,9,3,3,gold);oval(g,0,9,1.7,1.7,red);
}

function dock(a,v){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,k=Math.min(1,w/85,h/92);
  var x=a.x*16+8,y=a.y*16+8,up=y-t>49*k;
  return [Math.max(l+30*k,Math.min(l+w-30*k,x)),Math.max(t+23*k,Math.min(t+h-16*k,y+(up?-31:31)*k)),k];
}
X.kind('spiritBook',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,loc=dock(a,v),d=v.gclk-a.mark,t=v.gclk-a.at,still=v.calmN;
  var fold=a.fin?ramp((d-.08)/.38):0,u=still?1:out(t/.19)*(1-fold);
  g.save();
  try{
    g.globalAlpha*=1-fold;
    var b=a.taps[n-1];
    if(b&&b.hit&&!still&&d<.18){
      var bend=(n%2?1:-1)*(a.big?21:10);
      stroke(g,loc[0],loc[1],b.x,b.y,bend,(a.big?7:3)*(1-d/.18),a.big?ink:wine,a.big?mint:gold);
    }
    place(g,loc[0],loc[1],still?0:sin(t*14)*(a.big?.12:.04),loc[2]);
    if(a.big)fan(g,n,u,M.compact(v));else book(g,n,u);
    g.restore();
  }finally{g.restore();}
}});
function blade(g,x,y,r,k){
  place(g,x,y,r,k);
  stroke(g,-25,7,25,7,-23,13,ink,jade);
  stroke(g,-26,7,25,7,-29,4,jade,mint);
  stroke(g,-18,1,17,-1,-10,2,mint,frost);
  g.restore();
}
function bind(g,b,i,dt,fin,still){
  var q=still?1:out(dt/.14),r=14+(1-q)*12-(fin?4:0);
  place(g,b.x,b.y,i*pi*.5,1);
  stroke(g,r,0,0,r,-6,2.6,wine,gold);
  tag(g,r,0,.18+(1-q)*1.4,.8);g.restore();
}
X.kind('spiritCut',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.taps.length)return;
  var n=a.taps.length,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),b=a.taps[n-1];
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.36)/.55);
    for(var i=a.big?Math.max(0,n-(small?1:3)):0;i<n;i++){
      var h=a.taps[i],dt=v.gclk-h.at;
      if(!h.hit)continue;
      if(a.big){
        if(dt>.25)continue;
        var q=still?.3:out(dt/.25);
        g.save();g.globalAlpha*=1-ramp(dt/.25);
        blade(g,h.x,h.y,h.angle+(i%2?1:-1)*(.56+q*.86),.54+.45*q);g.restore();
      }else bind(g,h,i,dt,a.fin,still);
    }
    if(!a.fin||!b.hit)return;
    var w=v.vu[b.id];
    if(a.big&&b.push){
      var dx=b.push[0]-b.x,dy=b.push[1]-b.y,u=still?1:out(d/.32);
      place(g,b.x,b.y,Math.atan2(dy,dx),1);
      var len=Math.hypot(dx,dy)*u;
      for(var s=-1;s<=1;s+=2)stroke(g,-10,s*11,len,s*4,s*12,6,ink,mint);
      if(d<.41)blade(g,len,0,pi*.5,1.12);
      g.restore();
    }
    if(!a.big&&d<.32){
      g.save();g.globalAlpha*=1-ramp(d/.32);
      stroke(g,b.x-20,b.y+13,b.x+20,b.y-13,-3,6,wine,paper);g.restore();
    }
    if(!w||w.u.dead||w.u.veil)return;
    place(g,w.x*16+8,w.y*16+8,0,1);
    if(b.slow&&w.u.st.slow){
      for(i=-1;i<=1;i+=2)poly(g,a.big?mint:gold,[i*3,5,i*9,2,i*9,6,i*3,9]);
    }
    if(b.loss){
      var width=b.loss*.18;
      box(g,-width/2,10,width,2,ink);box(g,-width/2,10,width*(still?1:1-ramp(d/.69)),1.3,a.big?mint:gold);
    }
    g.restore();
  }finally{g.restore();}
}});

M.solo.haewonmaek={floor:1,delay:.18,span:.82,
  scene:function(g,p){
    if(p.landed||p.beat>=0)return;
    stroke(g,p.x-6,p.y+7,p.x+6,p.y+7,5,3,ink,p.aw?mint:gold);
  },
  draw:function(g,p,t,v){
    var a=p.seal;if(!a||!a.fin||a.cut)return;
    var b=a.taps[a.taps.length-1],w=v.vu[b.id];
    if(!b.hit||!w||w.u.dead||w.u.veil)return;
    for(var i=0;i<3;i++){
      var r=i*pi*2/3+2*t,h=11+14*t;
      blade(g,w.x*16+8+h*cos(r),w.y*16+8+h*sin(r),r+pi*.5,.45*(1-t*.68));
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin;
var frost='#9ddfff',white='#f8ffff',steel='#324e87';
var ink='#141633',bronze='#b65222',gold='#ffb328',ivory='#fff6bc',cyan='#65f9ff',blue='#1562ec',violet='#7327d5';
function seat(v,id){
  var w=v.vu[id];
  if(w&&!w.u.veil&&!w.gone)return {id:id,x:w.x*16+8,y:w.y*16+8};
}
function read(c,evs,i){
  var a=c.storm,v=c.V,ids=evs[i].ids||[],e;
  a.mark=v.gclk;

  while(++i<evs.length){
    e=evs[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&ids.indexOf(e.id)>=0&&!a.route.length){
      var first=seat(v,e.id);if(first)a.route.push(first);
    }
    if(e.t!=='chain'||e.id!==a.id)continue;
    var from=seat(v,e.a),to=seat(v,e.b);
    if(!from||!to)continue;
    if(v.vu[e.b].u.side===c.u.side)a.wet.push([from,to]);
    else{
      if(!a.route.length)a.route.push(from);
      a.route.push(to);
    }
  }

  a.land=a.hold+Math.max(0,a.route.length-1)*a.step;
  a.back=a.land+(a.big?.16:.07);
  if(a.route.length){
    var p=a.route[0],x=(p.x-8)/16,y=(p.y-8)/16;
    c.light(x,y,a.big?44:36,frost,.73,.41);
    c.boom('slam').shake(a.big?.37:.27).stop(a.big?.08:.064);
    if(!c.calm){
      c.fx('crack',{x:x,y:y+.28,r:a.big?33:24,n:c.lite?5:9,c:frost,dur:1.3});
      c.burst(x,y,[white,cyan,gold,steel],a.big?16:10,{spd:95,up:43,grav:240,life:.42,size:1.6});
    }
    if(a.route.length>1)c.at(a.hold+a.step,function(){c.sfx('zap');});
    if(a.big&&a.route.length>1)c.at(a.land,function(){
      if(a.cut)return;
      c.boom('thunderBig').shake(.41).stop(.08);
    });
    else c.at(.06,function(){if(!a.cut)c.boom('thunderBig');});
  }
  c.at(a.back,function(){c.sfx('swoosh');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('thor',big),{tier:big?5:4,guest:'thor',own:1,
    motion:big?'천둥 바퀴를 깨고 망치 회수':'튀어 오른 망치 되받기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var d=c.S.beats[0];
      c.dim(big?1.36:.83).castPose(big?cyan:frost).sfx('whirl');
      var a=M.bindCast(c,'storm',read,{big:big,wind:d,hold:big?.15:.12,step:big?.079:.094,
        x:c.ux*16+8,y:c.uy*16+8,aim:{x:c.cx*16+8,y:c.cy*16+8},
        route:[],wet:[]});
      if(c.on||c.vis(c.cx,c.cy))c.fx('stormHammer',{a:a,dur:d+1.47});
    },
    beat:function(c){c.storm.aim={x:c.cx*16+8,y:c.cy*16+8};},

    chain:function(){},
    cancel:M.cancelCast
  });
});

function hammer(g,x,y,r,s,big){
  place(g,x,y,r,s);
  var h=big?cyan:frost,c=big?blue:steel;
  poly(g,ink,[-2,5,2,5,2,18,3,18,3,22,1,22,1,23,-1,23,-1,22,-3,22,-3,18,-2,18]);
  g.fillStyle=bronze;g.fillRect(-1.3,5,2.6,15);
  for(var j=8;j<18;j+=3){
    g.fillStyle=gold;g.fillRect(-1.5,j,3,1);
    g.fillStyle=ivory;g.fillRect(-1.5,j,1,1);
  }
  g.fillStyle=gold;g.fillRect(-2,19,4,2);
  g.fillStyle=h;g.fillRect(-1,19,2,3);
  poly(g,ink,[-14,-5,-11,-8,-4,-8,-4,-9,4,-9,4,-8,11,-8,14,-5,14,5,11,8,4,8,4,9,-4,9,-4,8,-11,8,-14,5]);
  for(var k=0;k<2;k++){
    g.scale(-1,1);
    poly(g,c,[0,-7,10,-7,13,-4,13,4,10,7,0,7]);
    poly(g,h,[1,-7,10,-7,13,-4,10,-2,6,-3,5,2,1,2]);
    poly(g,white,[4,-7,10,-7,12,-5,6,-5]);
    poly(g,ink,[8,-7,10,-7,10,7,8,7]);
    g.fillStyle=gold;g.fillRect(8,-6,1.3,12);
    g.fillStyle=ivory;g.fillRect(8,-6,1.3,4);
    g.fillStyle=h;g.fillRect(11,-4,2,8);
    g.fillStyle=white;g.fillRect(12,-4,1,6);
    poly(g,ink,[4,-6,7,-3,7,3,4,6,2,3]);
    poly(g,h,[4,-3,6,-1,6,1,4,3]);
  }
  poly(g,gold,[-3,-8,3,-8,5,0,3,8,-3,8,-5,0]);
  poly(g,ink,[-2,-7,2,-7,4,0,2,7,-2,7,-4,0]);
  poly(g,big?cyan:gold,[0,-5,3,-5,0,-1,3,-1,-2,6,0,1,-3,1]);
  if(big){
    g.fillStyle=white;g.fillRect(-1,-1,2,2);
    for(k=0;k<2;k++){
      g.scale(-1,1);
      poly(g,ink,[4,-7,10,-12,9,-7]);
      poly(g,cyan,[5,-7,9,-10,8,-7]);
    }
  }
  g.restore();
}

function lightning(g,v,b,f,big,flip,lean){
  if(f>=1)return;
  var calm=v.calmN,h=Math.max(38,b.y-v.cam.y+12),q=1-ramp(f),w=(big?1.35:1)*(calm?1:.42+.58*q);
  place(g,b.x,b.y+4,0,1);
  g.scale(flip*w,h/62);
  g.globalAlpha*=q*(calm?.65:1);
  g.lineJoin='bevel';
  g.beginPath();
  g.moveTo(0,0);g.lineTo(-5,-14);g.lineTo(2,-13);g.lineTo(-4,-26);g.lineTo(5,-38);
  g.lineTo(-2,-37);g.lineTo(3,-51);g.lineTo(-1,-62);
  if(!lean&&!calm){g.strokeStyle='#3457fe68';g.lineWidth=22;g.stroke();}
  g.strokeStyle=blue;g.lineWidth=calm?3:10;g.stroke();
  g.strokeStyle=cyan;g.lineWidth=calm?1.5:6.4;g.stroke();
  g.strokeStyle=white;g.lineWidth=calm?.8:4;g.stroke();
  if(!calm){
    g.beginPath();
    g.moveTo(-4,-26);g.lineTo(-16,-30);g.lineTo(-14,-24);g.lineTo(-23,-21);
    g.lineTo(-28,-12);g.lineTo(-37,-9);
    g.moveTo(3,-51);g.lineTo(16,-45);g.lineTo(15,-40);g.lineTo(27,-36);g.lineTo(32,-25);
    if(big){

      g.moveTo(-37,-62);g.lineTo(-25,-43);g.lineTo(-32,-44);g.lineTo(-19,-35);
      g.lineTo(-16,-30);g.moveTo(32,-25);g.lineTo(22,-27);g.lineTo(23,-20);
      g.lineTo(8,-14);g.lineTo(0,0);
    }
    g.strokeStyle=big?violet:blue;g.lineWidth=big?4:2.6;g.stroke();
    g.strokeStyle=white;g.lineWidth=big?1.7:1;g.stroke();
    if(!lean){
      B.glow(g,0,-24,32,cyan,.39);
      B.spark(g,-4,-26,6,white,.88);
    }
  }
  g.restore();
}

function splinter(g,b,f,big,lean){
  if(f>=1)return;
  var k=out(f),r=big?44:33;
  place(g,b.x,b.y+5,0,1);
  g.globalAlpha*=1-ramp(f);
  B.glow(g,0,0,r,blue,.9);
  for(var i=0;i<2;i++){
    g.scale(-1,1);
    var x=r*(.52+.65*k);
    poly(g,cyan,[1,-4,x,-9,x*.65,-4,x+5,-2,8,4]);
    poly(g,white,[1,-2,x,-9,x*.37,-1,x+5,-2,7,2]);
    if(!lean)for(var j=0;j<5;j++){
      var u=.28+f*(.55+j*.08),l=3+(j*5+i*3)%6;
      place(g,(j+2)*r*u/5,-l*11*u*(1-u),i+j+f*6,1);
      poly(g,ink,[-2,-1,1,-l*.63,2,1,-1,2]);
      poly(g,j%2?gold:frost,[-2,-1,1,-l*.63,0,0]);
      g.restore();
    }
  }
  g.restore();
}

function spark(g,a,b,hue,w){
  var dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
  var x=a.x+dx*.45-dy*4/l,y=a.y+dy*.45+dx*4/l;
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(x,y);g.lineTo(a.x+dx*.56+dy*3/l,a.y+dy*.56-dx*3/l);
  g.lineTo(b.x,b.y);g.lineWidth=w;g.strokeStyle=hue;g.stroke();
  g.lineWidth=w*.38;g.strokeStyle=ivory;g.stroke();
}
function flight(g,a,v){
  var big=a.big,h=big?cyan:frost,calm=v.calmN,lean=M.compactCast(v),z=seat(v,a.id)||a;
  var t=v.gclk-a.at,b=a.aim,phase=sat(t/a.wind),u=big?ramp((phase-.48)/.52):phase;
  var x,y,r,s,sign=b.x<a.x?-1:1;
  if(a.mark==null){
    if(calm){hammer(g,a.x,a.y-18,-.36,.78,big);return;}
    x=a.x+(b.x-a.x)*u;
    y=a.y+(b.y-a.y)*u-10-(big?10+sin(pi*phase)*12:6)*(1-u);
    r=sign*(2.12-(big?2.64:.97)*pi*(1-phase));
    if(big){
      if(!lean)B.glow(g,x,y,30,blue,.75);
      if(phase>.12)lightning(g,v,{x:x,y:y},.68-.2*phase,false,sign,true);
    }
    stroke(g,a.x,a.y-6,x,y,-17*sign,6,blue,h);
    hammer(g,x,y,r,(big?1.06:.85)+.53*u,big);
    return;
  }
  var d=v.gclk-a.mark,Q=a.route,n=Q.length,last=n?Q[n-1]:b;
  var ret=sat((d-a.back)/(big?.4:.27));
  if(ret>=1){
    var fade=sat(1-(d-a.back-(big?.4:.27))/.18);
    if(fade&&z!==a&&!calm)B.spark(g,z.x,z.y-9,9*fade,h,fade);
    return;
  }
  var hop=Math.max(0,(d-a.hold)/a.step),i,f;
  if(n){
    b=Q[0];sign=b.x<a.x?-1:1;
    if(!calm&&d<.31){
      f=1-ramp(d/.31);
      g.save();g.globalAlpha*=f;
      stroke(g,a.x,a.y-3,b.x,b.y-8,-31*sign,11*f,blue,h);
      spark(g,a,b,big?violet:blue,big?5:3);
      g.restore();
    }
    lightning(g,v,b,d/(big?.44:.38),big,sign,lean);
    if(!calm){
      splinter(g,b,d/.38,big,lean);
      if(n>1&&d>=a.land){
        f=(d-a.land)/(big?.47:.31);
        lightning(g,v,last,f,big,-sign,lean);
        splinter(g,last,f,big,lean);
      }
    }
  }
  if(d<.33)for(i=0;i<a.wet.length;i++)spark(g,a.wet[i][0],a.wet[i][1],'#ff526b',2.6);
  g.save();g.globalAlpha*=.89*(1-ret);
  for(i=1;i<n;i++)if(calm||hop>i-1)spark(g,Q[i-1],Q[i],blue,3);
  g.restore();
  if(calm){hammer(g,z.x,z.y-18,-.36,.78,big);return;}
  if(d>=a.back){
    u=ramp(ret);
    x=last.x+(z.x-last.x)*u;y=last.y-7+(z.y-last.y-1)*u-(big?30:21)*sin(pi*ret);
    stroke(g,last.x,last.y,x,y,28*ret*sign,7*(1-ret),big?violet:blue,h);
    r=sign*(2.12-ret*2*pi+Math.max(0,n-1)*pi);
    s=(big?1.38:1.07)-.46*u;
  }else{
    i=Math.floor(hop);u=hop-i;
    var from=Q[i]||last,to=Q[i+1]||last;
    x=from.x+(to.x-from.x)*u;y=from.y-7+(to.y-from.y)*u-9*sin(pi*u)*(i<n-1?1:0);
    r=sign*(2.12+Math.min(hop,Math.max(0,n-1))*pi);
    s=big?.92:.76;
    if(n){

      var release=sat((d-a.land)/(a.back-a.land));
      var first=1-ramp(n>1?hop:release),end=n>1?ramp(hop-n+2):1-first;
      s+=first*(big?.67:.55)+end*(big?.46:.31);
      y-=3*first;
      B.spark(g,from.x,from.y,11*(1-(i<n-1?u:release)),h,.87);
    }
  }
  hammer(g,x,y,r,s,big);
}
X.kind('stormHammer',{L:1,draw:function(g,p,f,time,v){
  if(p.a.cut)return;
  g.save();try{flight(g,p.a,v);}finally{g.restore();}
}});

function wheel(g,x,y,t,split){
  place(g,x,y+4,0,1);
  g.scale(1,.54);g.rotate(t);
  var r=23+split*15;
  B.glow(g,0,0,r+17,blue,.6);
  g.beginPath();
  for(var i=0;i<6;i++){
    g.rotate(pi/3);g.moveTo(0,0);g.lineTo(r*.43,6);
    g.lineTo(r*.59,0);g.lineTo(r-1,4);g.lineTo(r,0);
    g.lineTo(r-4,-11);g.lineTo(r*.65,-13);g.lineTo(r*.5,-r*.866);
  }
  g.lineWidth=4;g.strokeStyle=blue;g.stroke();g.lineWidth=1.3;g.strokeStyle=cyan;g.stroke();
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    place(g,r,0,split*.9,.85);
    poly(g,ink,[0,-16,11,-10,14,5,9,13,-2,9,2,2,-8,-5,3,-3]);
    poly(g,violet,[3,-12,10,-8,12,5,8,10,2,8,6,1,-4,-4,5,0]);
    poly(g,cyan,[3,-12,10,-8,12,5,8,-5,4,-5]);
    poly(g,ivory,[0,-4,9,0,3,8,5,2]);
    g.restore();
  }
  g.restore();
}
M.solo.thor={floor:1,delay:0,span:.9,
  scene:function(g,p){
    var a=p.storm;if(!a||a.cut)return;
    if(!p.aw){

      var d=p.t-p.stop,f=ramp(d/.23);
      if(d>=.23||p.landed&&!a.route.length)return;
      var b=p.landed?a.route[0]:a.aim;
      place(g,b.x,b.y,0,1);
      g.globalAlpha*=(1-f)*out(p.h*2);
      g.scale(1,.56);
      for(var i=0;i<2;i++){
        g.scale(-1,1);
        var x=6+9*(1-p.h)+13*f;
        poly(g,ink,[x+5,-9,x,0,x+5,9,x-1,7,x-5,0,x-1,-7]);
        poly(g,gold,[x+2,-7,x-1,0,x+2,7,x-4,0]);
      }
      g.restore();return;
    }
    if(p.t-p.stop>.11)return;
    if(p.landed)g.globalAlpha*=1-sat((p.t-p.stop)/.11);
    place(g,p.tx,p.ty,0,out(p.h*2));
    wheel(g,0,0,p.h*1.5,1-p.h);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.storm;if(!a||a.cut||!a.route.length)return;
    var b=a.route[0],k=out((t-a.land/p.span)/.48);
    g.globalAlpha*=1-k;wheel(g,b.x,b.y,1.5+t*2.8,k);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#0b112a',blue='#193b69',sea='#098d9c',ice='#69fff4';
var plum='#53205b',coral='#ff6974',gold='#ffbd49',cream='#fff3a9',white='#f6ffff';

function read(c,events,i){
  var a=c.rain,t=a.taps[a.taps.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')t.hits.push([w.x*16+8,w.y*16+9]);
    if(e.t==='wiHold'&&e.by===a.id)a.held.push(e.id);
    if(e.t==='status'&&e.s==='mark')a.marks.push(e.id);
  }
  if(t.hits.length){
    c.sfx(a.fin?'quakeHit':'swoosh');
    if(a.fin)c.shake(a.big?.27:.15).stop(a.big?.05:.03).light(c.cx,c.cy,39,a.big?gold:ice,.5,.24);
  }
}
function tap(c,last){
  var a=c.rain;
  a.fin=last;a.at=c.V.gclk;
  a.taps.push({at:a.at,hits:[]});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hela',big),{guest:'hela',own:1,tier:big?5:4,
    motion:big?'유리칼을 세 번씩 세 줄로 내리기':'검은 칼 네 자루를 줄지어 쏘기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.38).castPose(big?gold:ice).sfx('runeTick');
      var span=c.e.dur+.97;
      var a=M.bindCast(c,'rain',read,{big:big,ang:c.ang,x:c.ux*16+8,y:c.uy*16+8,tiles:c.tiles,
        taps:[],held:[],marks:[],fin:false});
      c.fx('glassRain',{x:c.cx,y:c.cy,a:a,dur:span});
      c.fx('glassLock',{x:c.cx,y:c.cy,a:a,dur:span});
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});

function blade(g,big,small){
  poly(g,ink,[1,0,-16,-4,-20,-2,-23,-5,-22,0,-23,5,-20,2,-16,4]);
  poly(g,big?plum:blue,[-1,0,-16,-3,-20,0,-16,3]);
  poly(g,big?coral:sea,[-1,0,-16,3,-14,.4]);
  poly(g,big?gold:ice,[-1,0,-16,-3,-19,-1,-15,-1.6]);
  poly(g,white,[-1,0,-14,.4,-16,3]);
  if(!small){
    poly(g,big?gold:ice,[-15,0,-18,-2,-21,0,-18,2]);
    poly(g,white,[-17,0,-18,-2,-20,0]);
  }
}

function prism(g,x,y,k,turn,small){
  place(g,x,y,turn,k);
  for(var i=0;i<3;i++){
    g.rotate(2*pi/3);
    poly(g,ink,[-10,6,0,-12,2,-6,-4,5]);
    poly(g,i?coral:gold,[-8,5,0,-10,0,-5,-4,4]);
    poly(g,cream,[0,-10,-1,-5,-8,5]);
    if(!small)B.spark(g,0,-10,2.4,white,1);
  }
  g.restore();
}
function contact(g,a,p,age,small){
  var f=out(age/.2);
  for(var i=0;i<p.hits.length;i++){
    var w=p.hits[i],x=w[0],y=w[1];
    place(g,x,y,a.big?pi*.6:a.ang-.58,1-f*.7);
    stroke(g,-8,3,8,-2,-2,4,a.big?coral:sea,a.big?cream:ice);
    if(!small)B.spark(g,0,0,5,white,1);
    g.restore();
  }
}
X.kind('glassRain',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,d=v.gclk-a.at,still=v.calmN,small=M.compact(v),i,j,t,u,x,y;
  if(a.fin&&d>.58)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.21)/.35);
    if(!a.big){

      place(g,a.x,a.y,a.ang,1);
      var len=a.tiles.length*16;
      if(!n){place(g,14,0,0,.78);blade(g,false,small);g.restore();}
      for(i=Math.max(0,n-(small?1:4));i<n;i++){
        t=(v.gclk-a.taps[i].at)/.31;if(t>=1)continue;
        u=still?.64:out(t);x=12+(len-12)*u;y=(i%2?1:-1)*(i<2?8:4)*(1-u*.65);
        place(g,x,y,0,(1-ramp((t-.67)/.33))*.94);
        if(!small&&x>20)stroke(g,-Math.min(x,46),-y,-14,0,y,4,sea,ice);
        blade(g,false,small);g.restore();
      }
      g.restore();
    }else{
      var s=cos(a.ang)<-.1?-1:1,tilt=((Math.max(n,1)-1)%3-1)*.42;
      var turn=still?0:(n-(1-out(d/.15)))*(2*pi/9);
      prism(g,a.x+s*12,a.y-12,1.24,turn,small);

      for(j=0;j<a.tiles.length;j++){
        var cell=a.tiles[j],vert=Math.abs(sin(a.ang))>.8;
        x=cell[0]*16+8;y=cell[1]*16+13;
        var ang=vert?pi*.21+tilt*.65:pi*.5+tilt;
        if(vert&&j%2)ang=pi-ang;
        var lift=still?5:n?11*ramp((d-.12)/.12)*(a.fin?0:1):9;
        u=still?.6:n?out(d/.18):0;
        var scale=a.fin?1.08-.54*ramp(d/.38):.69+.2*(1-u);
        place(g,x-lift*cos(ang),y-lift*sin(ang),ang,scale);
        if(!small&&n&&u<1)stroke(g,-29,0,-15,0,1,3*(1-u),coral,cream);
        blade(g,true,small);
        if(!small&&a.fin&&d<.36){
          for(i=-1;i<=1;i+=2){
            var h=out(d/.36);
            place(g,-4-13*sin(pi*h),i*(4+6*h),i*h*4,1-h);
            poly(g,i>0?cream:ice,[-5,-1,1,0,3,3]);g.restore();
          }
        }
        g.restore();
      }
    }
    if(n&&d<.2)contact(g,a,a.taps[n-1],still?.06:d,small);
  }finally{g.restore();}
}});
function target(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
X.kind('glassLock',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var d=v.gclk-a.at,k=v.calmN?1:out(d/.23),i,j,w,x,y;
  g.save();
  try{
    if(!a.fin){
      var b=a.tiles[a.tiles.length-1];
      if(b)stroke(g,a.x,a.y+6,b[0]*16+8,b[1]*16+14,0,3,ink,a.big?gold:ice);
      return;
    }
    g.globalAlpha*=1-ramp((d-.54)/.4);
    for(i=0;i<a.held.length;i++){
      w=target(v,a.held[i]);if(!w||w.u._wHoldT<=v.sim.t)continue;
      x=w.x*16+8;y=w.y*16+14;
      for(j=-1;j<=1;j+=2){
        place(g,x+j*(11-k*5),y,0,1);g.scale(j,1);
        poly(g,ink,[-6,3,2,2,2,-6,-2,-2]);
        poly(g,a.big?gold:ice,[-5,2,1,1,1,-4,-1,0]);
        g.restore();
      }
    }
    for(i=0;i<a.marks.length;i++){
      w=target(v,a.marks[i]);if(!w||!w.u.st.mark)continue;
      x=w.x*16+8;y=w.y*16+16;
      poly(g,ink,[x-5,y-1,x,y+1,x+5,y-1,x,y+5]);
      poly(g,a.big?coral:ice,[x-4,y,x,y+2,x+4,y,x,y+4]);
    }
  }finally{g.restore();}
}});

M.solo.hela={floor:0,delay:.33,span:.69,
  scene:function(g,p){
    if(!p.rain||p.rain.cut||p.rain.taps.length)return;
    stroke(g,p.x-7,p.y+6,p.x+7,p.y+6,-3,3,ink,p.aw?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.rain;if(!a||a.cut||!a.fin)return;
    for(var i=0;i<a.marks.length;i++){
      var w=target(v,a.marks[i]);if(!w||!w.u.st.mark)continue;
      var k=ramp((t-i*.035)/.78);
      prism(g,w.x*16+8,w.y*16+16+7*sin(pi*k),.63*(1-k),pi*k,true);
    }
  }
};
})(DS);



(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var ink='#18172b',slate='#405575',jade='#146964',sea='#4bc8ae',snow='#edffed',red='#ba4328',coral='#ff8950';
var brass='#a95b20',gold='#ffd664',light='#fff6b2',pi=Math.PI;
var box=P.rect,stamp=P.stamps(true);
function beam(g,x,y,w,h,c,d){
  box(g,x-1,y-1,w+2,h+2,ink);box(g,x,y,w,h,c);box(g,x,y,w,1,d);
}
function wheel(g){
  oval(g,0,0,8,8,ink);oval(g,0,0,7,7,brass);oval(g,0,0,6.4,6.4,gold);oval(g,0,0,5.5,5.5,ink);
  for(var i=0;i<3;i++){g.rotate(pi/3);box(g,-6,-.8,12,1.6,gold);}
  oval(g,0,0,2.6,2.6,brass);oval(g,0,0,1.6,1.6,light);
}
function pulley(g,x,y,r,a){
  place(g,x,y,a,r/8);stamp(g,'wheel',-8,-8,16,16,wheel);g.restore();
}
function rock(g){
  poly(g,ink,[-21,-10,-13,-24,7,-28,17,-23,21,-12,18,-4,10,0,-12,0]);
  poly(g,slate,[-19,-10,-14,-20,15,-17,17,-5,10,-2,-11,-2]);
  poly(g,'#8397ae',[-19,-10,-12,-23,9,-19,2,-7,-9,-5]);
  poly(g,'#d2dbd8',[-16,-16,-11,-23,7,-26,16,-22,4,-17]);
  poly(g,'#61748e',[6,-16,16,-21,19,-12,16,-6,10,-3,1,-7]);
  poly(g,snow,[-13,-18,-10,-22,4,-24,-3,-19]);
  poly(g,ink,[-4,-1,0,-7,-3,-10,2,-15,-1,-10,2,-7,0,-1]);
  for(var s=-9;s<=9;s+=18)beam(g,s,-24,2,23,brass,gold);
}

function arch(g){
  box(g,0,-27,28,9,ink);box(g,11,-19,17,19,ink);
  for(var i=0;i<4;i++){
    var y=-25+6*i;
    box(g,i?13:0,y,i?14:27,5,i%2?'#8698a8':'#b3c2c8');
    box(g,i?13:0,y,i?14:27,1,snow);
    box(g,i%2?21:17,y,1,5,slate);
  }
  poly(g,ink,[0,-23,7,-22,14,-16,14,-1,9,-1,9,-12,5,-17,0,-18]);
  poly(g,'#ffedbb',[0,-22,6,-21,12,-16,13,-2,10,-2,10,-13,5,-18,0,-19]);
  box(g,0,-28,29,2,brass);box(g,0,-28,29,1,gold);
}
function gate(g,open){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stamp(g,'arch',0,-28,30,29,arch);
    g.translate(10*open,0);g.scale(1-open*.86,1);
    poly(g,ink,[0,0,0,-19,5,-18,10,-13,10,0]);
    poly(g,red,[1,-1,1,-17,4,-16,9,-12,9,-1]);
    box(g,1,-17,1,16,coral);
    for(var j=4;j<14;j+=8){box(g,2,-j,7,2,brass);box(g,2,-j,6,1,gold);}
    oval(g,4,-8,1.4,1.4,gold);g.restore();
  }
}

function roof(g){
  beam(g,-18,-3,36,7,red,coral);
  for(var i=-15;i<=15;i+=6){box(g,i-1,-1,3,4,jade);box(g,i-1,-1,3,1,light);}
  poly(g,ink,[-27,-8,-17,-8,-11,-14,11,-14,17,-8,27,-8,23,-2,15,0,-15,0,-23,-2]);
  poly(g,slate,[-24,-6,-15,-7,-10,-13,10,-13,15,-7,24,-6,19,-3,-19,-3]);
  for(i=-4;i<=4;i++)stroke(g,i*2.2,-12,i*4.4,-4,1,1.5,ink,sea);
  stroke(g,-25,-6,25,-6,4,3,jade,sea);
  beam(g,-12,-15,24,2,brass,gold);
}
function eaves(g,y,k){
  place(g,0,y,0,k);stamp(g,'roof',-28,-17,56,23,roof);g.restore();
}

function weight(g,a,w,v,front,spn,pose){
  var d=v.calmN?0:pose==='atk'?2:pose==='hit'?-1:0;
  box(g,-6-d,-1,8+d,1,gold);
  beam(g,-7-d,-2,4,3,slate,snow);box(g,-6-d,-2,1,3,gold);
}
function mark(c,es,i){
  var a=c.lift,last=a.beats[a.beats.length-1],w;
  for(i++;i<es.length;i++){
    var e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&c.ids.indexOf(e.id)>=0){
      w=c.V.vu[e.id];
      if(w&&!w.u.veil)last.hits.push([16*w.x+8,16*w.y+12]);
    }
    if(e.t==='status'&&e.s==='slow'&&a.big&&a.done&&c.ids.indexOf(e.id)>=0){
      w=c.V.vu[e.id];
      if(w&&w.u.side!==c.u.side&&M.activeStatus(c,w,es,i,0))M.clasp(c,w,'st','slow',weight);
    }
    if(e.t==='wiWall'&&e.id===c.u.id)a.wall=[16*e.x+8,16*e.y+8];
  }
}
function land(c,last){
  var a=c.lift;
  a.beats.push({at:c.V.gclk,hits:[]});a.done=last;
  c.boom(a.beats.length===1?'slam':'quakeHit');
  if(c.ids&&c.ids.length)c.stop(last?.047:.025).shake(last?.28:.16);
  if(!c.calm)c.light(c.cx,c.cy,34,gold,.55,.16);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeongyakyong',big),{guest:'jeongyakyong',own:1,tier:big?5:4,
    motion:big?'두 번째 울림에 성문 세우기':'줄을 풀어 바위 떨어뜨리기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.86).castPose(gold).sfx('charge');
      var a=M.bindCast(c,'lift',mark,{big:big,beats:[],first:c.e.dur,done:false});
      var t=M.diamondCenter(c,c.e.tiles);
      c.fx('jy_lift',{x:t.x/16-.5,y:t.y/16-.5,a:a,dur:c.e.dur+.77});
      c.fx('jy_stone',{x:t.x/16-.5,y:t.y/16-.5,a:a,dur:c.e.dur+.67});
    },
    mark:function(c,e){
      var a=c.lift;a.first=e.dur;a.gap=c.e.dur-e.dur;
      c.at(e.dur*.66,function(){if(!a.cut&&!a.beats.length&&!c.V.sim.result)c.sfx('fallWhistle');});
    },
    pulse:function(c){land(c,false);},
    beat:function(c,i,last){land(c,last);},
    cancel:M.cancelCast
  });
});

function load(v,a,y){
  var u=(v.gclk-a.at)/a.first,h=Math.max(46,Math.min(a.big?85:77,y-v.cam.y-9));
  var up=v.calmN?1:ramp((u-.08)/.55),q=v.calmN?0:Math.max(0,Math.min(1,(u-.68)/.32));
  return {h:h,y:8-(h-35)*up*(1-q*q),r:v.calmN?1:out(u*5)};
}
function rig(g,a,z,b,still){
  var span=a.big?43:35,h=z.h,top=span-13;
  var hook=z.y-30-(still?0:(h-33)*out(b/.32)),turn=still?0:(hook+22)*.3;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[top-4,-h,top+4,-h,span+4,10,span-4,10]);
    poly(g,red,[top-3,-h,top+3,-h,span+3,8,span-3,8]);
    poly(g,coral,[top-3,-h,top-1,-h,span-1,8,span-3,8]);
    beam(g,span-6,6,12,4,slate,snow);
    stroke(g,top-11,-h,top+3,-h+17,0,6,ink,gold);
    poly(g,gold,[top-2,-h,top,-h,span-8,-8,span-10,-8]);
    if(!b&&!a.big)box(g,8,hook,2,7,gold);
    pulley(g,span-3,-8,8,turn);
    for(var i=5;i<=15;i+=10){
      box(g,i-1,-h,2,h+hook,ink);box(g,i-.5,-h,1.1,h+hook,light);
    }
    g.restore();
  }
  beam(g,-top-7,-h-5,2*top+14,6,jade,sea);
  beam(g,-18,hook-2,36,3,brass,gold);
  for(s=-15;s<=15;s+=10){
    pulley(g,s,-h,4.8,(s<0?-1:1)*turn);
    pulley(g,s,hook,3,(s<0?1:-1)*turn);
  }
}
function fortress(g,a,b,dt,still){
  var open=still?1:ramp(b/.44),rise=still?1:out((b-.15)/.51);
  var lock=still?1:ramp(1+(b-a.gap)/.28);
  for(var s=-1;s<=1;s+=2){
    beam(g,s*17-2,-27-15*rise,4,15*rise,red,coral);
    if(a.done){
      var w=still?19:19*out(dt/.23);
      for(var i=0;i<3;i++)beam(g,s<0?-27-w:27,-17+6*i,w,5,slate,snow);
      beam(g,s*(24+w)-1,-33,2,16,brass,gold);
      poly(g,red,[s*(24+w),-34,s*(24+w+12),-31,s*(24+w+6),-24,s*(24+w),-24]);
    }
  }
  gate(g,open);
  if(rise>0){
    beam(g,-12,-26-22*rise,24,10*rise,jade,sea);
    eaves(g,-28-14*rise,1.32*rise);
    eaves(g,-29-22*rise-9*(1-lock),.93*rise);
  }
}
X.kind('jy_lift',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var n=a.beats.length,b=n?v.gclk-a.beats[0].at:0,dt=a.done?v.gclk-a.beats[n-1].at:0,z=load(v,a,y);
  place(g,x,y,0,1);
  try{
    g.globalAlpha*=z.r*(1-ramp((dt-.22)/.43));
    if(!n||b<.34){
      g.save();g.globalAlpha*=1-ramp(b/.34);
      rig(g,a,z,b,v.calmN);
      if(!n){g.globalAlpha*=.47;oval(g,0,8,(a.big?30:22)+z.y*.18,5,ink);}
      g.restore();
    }
    if(!n)return;
    if(a.big){
      place(g,0,8,0,1);fortress(g,a,b,dt,v.calmN);g.restore();
    }
    if(a.wall)stroke(g,a.wall[0]-x-8,a.wall[1]-y+7,a.wall[0]-x+8,a.wall[1]-y+7,4,3,ink,gold);
  }finally{g.restore();}
}});
X.kind('jy_stone',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var n=a.beats.length,z=load(v,a,y),tap=a.beats[n-1],dt=n?v.gclk-tap.at:0;
  if(dt>.48)return;
  place(g,x,y+8,0,1);
  try{
    if(!n||!a.big){
      g.save();g.globalAlpha*=z.r*(1-ramp((dt-.05)/.2));
      g.translate(0,n?0:z.y-8);
      if(a.big)gate(g,0);else stamp(g,'rock',-22,-29,44,30,rock);
      g.restore();
    }
    if(!n)return;
    var q=v.calmN?.65:out(dt/.46);
    g.globalAlpha*=1-ramp(dt/.48);
    for(var i=0;i<tap.hits.length;i++){
      var pt=tap.hits[i],px=pt[0]-x,py=pt[1]-y-4;
      stroke(g,px-6,py,px+6,py,(n===1?-1:1)*q*7,5,brass,light);
    }
    if(M.compact(v))return;
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      var r=q*(n===1?32:47);
      g.scale(.23+.77*q,.36+.64*q);
      poly(g,ink,[3,3,r,6,r-6,10,r+12,18,r-14,11,r-9,8]);
      poly(g,gold,[5,1,16+r,-5,10+r,-1,24+r,2,8+r,5]);
      poly(g,light,[6,1,10+r,-3,4+r,0,20+r,2]);
      for(var j=0;j<4;j++){
        var d=r+(8*j+4)*q;
        beam(g,d,-2-(j%3+1)*6*Math.sin(pi*dt/.48),3+j%2,2+j%2,slate,snow);
      }
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.jeongyakyong={floor:1,delay:.13,span:1.15,
  scene:function(g,p){
    if(!p.lift||p.lift.cut||p.lift.beats.length)return;
    var s=p.x>p.tx?-1:1;
    stroke(g,p.x+3*s,p.y,p.tx-(p.aw?40:32)*s,p.ty-8,2,2,ink,gold);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var k=out(t/.56),r=15+25*k;

    place(g,p.tx,p.ty,0,1);
    g.scale(1,.56);g.beginPath();g.arc(0,0,r,-pi/2,-pi/2+k*2*pi);
    g.strokeStyle=sea;g.lineWidth=2;g.stroke();g.restore();
    var x=p.x,y=p.y+12,d=11*ramp((1-t)*2);
    stroke(g,x,y-12,x-d,y+4,0,4,ink,gold);stroke(g,x,y-12,x+d,y+4,0,4,ink,sea);
    oval(g,x,y-12,2.6,2.6,ink);oval(g,x,y-12,1.6,1.6,light);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,stamp=P.stamps(),ink='#111329',blue='#253157',slate='#52567a',haze='#b4bde2';
var sea='#147687',foam='#65ffed',red='#bc3736',fire='#ff7136',gold='#ffbd4b',cream='#fff2a4',white='#fafff8';
function read(c,events,i){
  var a=c.keel,e=events[i],fog=e.i===0,ids=e.ids||[],shot;
  if(fog)a.fog=c.V.gclk;
  else{
    shot={at:c.V.gclk,hits:[]};
    a.shots.push(shot);
    a.fin=!!e.last;
  }
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.u.veil)continue;
    if(fog&&e.t==='buff'&&e.s==='atk'&&e.p<0){

      a.weak.push({id:e.id,ally:w.u.side===c.u.side,p:e.p});
      M.claspLoss(c,w,events,i,soot);
    }
    if(!fog&&e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      shot.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+9});
  }
  if(fog)c.sfx('dark');
  else if(shot.hits.length){
    c.boom(a.big?'boom':'hf_gun').shake(a.big&&a.fin?.29:.15);
    if(a.fin)c.stop(.04);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('blackbeard',big),{guest:'blackbeard',own:1,tier:big?5:4,
    motion:big?'연기 속 배에서 세 번 포 쏘기':'연기를 피우고 한 발 쏘기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.38).castPose(gold).sfx('fire');
      var span=c.e.dur+.93;
      var a=M.bindCast(c,'keel',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,sign:c.u.face<0?-1:1,
        fog:null,weak:[],shots:[],fin:false});
      c.fx('smokeWake',{x:c.ux,y:c.uy,a:a,dur:span});
      c.fx('smokeKeel',{x:c.ux,y:c.uy,a:a,dur:span});
    },
    cancel:M.cancelCast
  });
});

function berth(v,a){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,s=a.sign;
  var k=Math.min(1,w/176,h/115),edge=(a.big?51:41)*k;
  if((s>0?a.x-l:l+w-a.x)<edge+22*k)s=-s;
  var x=Math.max(l+edge,Math.min(l+w-edge,a.x-s*(a.big?58:53)*k));
  var y=Math.max(t+(a.big?67:32)*k,Math.min(t+h-24*k,a.y-30*k));
  return {x:x,y:y,s:s,k:k};
}
function cloud(g){
  oval(g,0,0,10,5.7,ink);
  for(var j=0;j<3;j++){
    var x=j*5-5,y=j===1?-5:-2+j;
    oval(g,x,y,5,4.6,slate);oval(g,x-1,y+1,4,4,blue);
    stroke(g,x-3,y-2,x+4,y-1,-4,1.5,slate,haze);
  }
  oval(g,-1,0,6,4,ink);
  stroke(g,-9,2,6,2,4,2.8,blue,slate);
}
function smoke(g,x,y,k){
  place(g,x,y,0,k);stamp(g,'cloud',-12,-11,23,18,cloud);g.restore();
}

function soot(g,a,w,v,front,name,pose){
  if(a.cut||v.sim.result)return;
  var still=v.calmN,h=M.wrist(w.smudge,name,still?'':pose),q=!still&&pose==='atk';
  g.globalAlpha*=.86;
  smoke(g,h.x,h.y,q?.45:.31);
  if(q)smoke(g,h.x+4,h.y-3,.23);
}
function flint(g){
  poly(g,ink,[-28,13,-21,0,-28,-6,-24,-11,-9,-9,24,-9,25,-11,30,-11,30,2,3,2,-7,6,-16,7,-20,18,-28,17]);
  B.ring(g,-6,2,6,3,ink,1);B.ring(g,-6,2,5,1.4,gold,1);
  poly(g,red,[-26,14,-18,-1,-24,-7,15,-4,-13,3,-18,7,-21,15]);
  poly(g,gold,[-26,11,-20,13,-21,16,-27,15]);
  poly(g,slate,[-9,-7,28,-8,28,-1,-9,-1]);
  B.line(g,-8,-6,28,-7,2,white,1);
  for(var i=0;i<3;i++)B.line(g,6+i*10,-8,7+i*10,0,3,gold,1);
  B.line(g,-13,-8,-6,4,2,gold,1);
  B.ring(g,-14,-3,5,2,gold,1);B.ring(g,-14,-3,2,2,cream,1);
}
function pistol(g,h,still,ready){
  stamp(g,'flint',-30,-13,62,33,flint);
  place(g,-14,-4,ready?-.6:.26,1);
  poly(g,ink,[-3,0,-5,-14,5,-15,6,-9,1,-8,1,0]);
  poly(g,gold,[-1,0,-3,-12,4,-13,3,-10,-1,-10]);
  if(ready){
    var r=still?1:out(h/.3);
    stroke(g,2,-12,18-13*r,-22+8*r,4,2.7,fire,cream);
    B.spark(g,18-13*r,-22+8*r,3+2*r,cream,1);
    smoke(g,7,-22,still?.48:.28+.27*r);
  }
  g.restore();
}

function canvas(g){
  poly(g,cream,[-17,0,12,0,17,9,18,19,15,30,8,26,6,32,1,26,-5,33,-9,26,-16,31,-12,17,-12,10]);
  poly(g,'#090a18',[-15,1,11,1,15,10,16,19,14,27,7,23,6,28,1,23,-5,30,-8,23,-14,28,-10,17,-10,10]);
  poly(g,'#28253c',[-11,2,9,2,13,10,14,18,12,24,8,21,7,13,5,21,0,19,-6,25,-4,14,-6,8]);
  poly(g,slate,[-11,2,6,2,10,5,-5,4,-3,8]);
  poly(g,slate,[10,3,15,13,14,23,11,13]);
  B.line(g,-18,0,14,0,2,gold,1);
}
function sail(g,x,y,k,roll,r){
  place(g,x,y,0,k);
  g.transform(1,0,roll, .15+.85*r,0,0);
  stamp(g,'cloth',-20,-2,40,36,canvas);g.restore();
}
function hull(g){

  for(var j=0;j<3;j++){
    var x=-27+j*22,y=j===1?-58:-44;
    B.line(g,x,-12,x,y,2.6,ink,1);
    B.line(g,x,y,x+14,-14,1,cream,1);
    B.line(g,x,y,x-13,-15,1,ink,1);
  }
  B.line(g,17,-43,50,-19,1.3,gold,1);
  poly(g,cream,[31,-31,45,-20,33,-20]);
  poly(g,ink,[32,-28,41,-21,34,-21]);
  poly(g,ink,[-45,-25,-28,-23,-24,-16,22,-16,51,-21,36,-9,26,4,-26,4,-39,-5]);
  poly(g,red,[-42,-23,-29,-21,-26,-15,21,-14,45,-18,28,-4,24,2,-25,2,-37,-6]);
  poly(g,blue,[-37,-13,-21,-10,37,-14,25,-2,-26,-2]);
  B.line(g,-43,-22,-29,-21,2,gold,1);
  B.line(g,-39,-14,2,-11,2,gold,1);
  B.line(g,2,-11,45,-17,2,gold,1);
  B.line(g,-26,0,26,0,2,cream,1);
  for(j=0;j<3;j++){
    P.rect(g,-40+j*4,-20,2,4,cream);
    x=(j-1)*18;
    oval(g,x,-7,6,6,gold);oval(g,x,-7,5,5,ink);
  }
}
function cannon(g){
  poly(g,ink,[-3,1,-1,-4,8,-4,8,-6,12,-6,12,5,8,5,7,3,-2,3]);
  poly(g,slate,[-1,-3,9,-3,9,1,-1,1]);
  B.line(g,0,-3,8,-3,1.4,haze,1);
  oval(g,10,0,3,5,gold);oval(g,11,0,2,3,ink);
}
function ship(g,h,n,kick,wind,still){
  var r=still?1:out(h/.46);
  stamp(g,'hull',-46,-60,99,66,hull);
  sail(g,-27,-42,.57,.1*wind,r);
  sail(g,17,-42,.72,.15*wind,r);
  sail(g,-5,-53,1.08,.11*wind,still?1:ramp((h-.05)/.31));
  place(g,-5,-58,0,1);g.transform(1,.09*wind,0,1,0,0);
  poly(g,ink,[1,-3,-11,-6,-30,-1,-21,0,-26,5,-11,2,1,4]);
  poly(g,red,[0,-2,-11,-5,-26,-2,-16,0,-22,3,-11,1,0,3]);
  B.line(g,-11,-4,-24,-2,1,fire,1);g.restore();
  for(var j=0;j<3;j++){
    var retract=j===n-1?kick:0;
    place(g,(j-1)*18,-7,.39,1);
    g.scale(.42+.58*r-.49*retract,1);
    stamp(g,'cannon',-4,-7,20,14,cannon);g.restore();
  }
}
function blast(g){
  poly(g,red,[-4,0,9,-9,8,-4,24,-6,15,-2,35,2,14,4,21,10,7,5,5,9]);
  poly(g,fire,[-3,0,6,-5,6,-2,17,-4,13,0,29,2,10,3,14,6,3,4]);
  poly(g,white,[-2,0,12,-2,9,0,20,2,6,2,7,4]);
}
function burst(g){
  B.spark(g,0,0,9,fire,1);B.spark(g,0,0,6,cream,1);
  B.spark(g,4,-6,2.5,white,1);
}

function broadside(g,a,v,back){
  var n=a.shots.length,shot=n&&a.shots[n-1],dt=n?v.gclk-shot.at:0;
  if(!back&&(!shot||dt>=.36))return;
  var h=v.gclk-a.at,b=berth(v,a),still=v.calmN,small=M.compact(v),big=a.big,fin=big&&a.fin;
  var kick=still||!n?0:1-ramp(dt/.3),rise=still?1:out(h/(big?.38:.29)),wind=still?0:sin(h*7);
  var roll=big?wind*.035-.087*kick:.29-(1-rise)*.84-.54*kick;
  var x=b.x-b.s*b.k*((1-rise)*24+(big?5:10)*kick),y=b.y+b.k*((1-rise)*9-2*kick);
  var mx=big?(n-2)*18+10-5*kick:29,my=(big?-3-2*kick:-4)+roll*mx;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((dt-.25)/.51);
    place(g,x,y,0,b.k);g.scale(b.s,1);
    if(back){
      g.save();g.transform(1,roll,0,1,0,0);
      if(big)ship(g,h,n,kick,wind,still);
      else pistol(g,h,still,!shot);
      g.restore();
      if(big){
        stroke(g,-48,4,38,4,-2,8,sea,foam);
        stroke(g,-42,6,28,6,3,4,blue,white);
        if(!small)stroke(g,22,4,45,-6-kick*8,9,5,sea,foam);
      }
      g.restore();return;
    }
    if(!still){
      var puff=out(dt/.36);
      if(!small){
        g.save();g.globalAlpha*=.85*(1-ramp(dt/.36));
        smoke(g,mx+13*puff,my-10*puff,.48+.9*puff);
        smoke(g,mx-2,my-18*puff,.34+.6*puff);g.restore();
      }
      if(dt<.2){
        place(g,mx,my,.42,(fin?1.37:.9)*(1-ramp(dt/.2)));
        stamp(g,'fire',-5,-10,41,21,blast);g.restore();
      }
    }
    g.restore();
    if(dt>=.3)return;
    var k=still?.5:ramp(dt/.3);
    for(var i=0;i<shot.hits.length;i++){
      var w=shot.hits[i];
      var dx=x+b.s*mx*b.k-w.x,dy=y+my*b.k-w.y;
      if(!small&&i<12)stroke(g,w.x+dx*(1-k),w.y+dy*(1-k),w.x,w.y,-4*(1-k),(fin?5:3)*(1-k),fire,cream);
      place(g,w.x,w.y,0,(fin?1.45:1)*(1-k));
      stamp(g,'burst',-11,-11,22,22,burst);g.restore();
    }
  }finally{g.restore();}
}

X.kind('smokeKeel',{L:1,draw:function(g,p,f,time,v){
  if(!p.a.cut&&!v.sim.result)broadside(g,p.a,v,false);
}});
function loss(g,ally){
  for(var j=0;j<(ally?1:2);j++){
    poly(g,ink,[-6,-3,0,-1,6,-3,6,0,0,4,-6,0]);
    poly(g,ally?foam:fire,[-5,-2,0,0,5,-2,5,0,0,3,-5,0]);g.translate(0,-3);
  }
}
X.kind('smokeWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  broadside(g,a,v,true);
  if(a.fog===null)return;
  var d=v.gclk-a.fog,still=v.calmN,small=M.compact(v),r=still?1:out(d/.29),n=a.shots.length;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((v.gclk-a.shots[n-1].at-.38)/.52);
    for(var i=0;i<a.weak.length;i++){
      var w=a.weak[i],b=v.vu[w.id];
      if(!b||!b.smudge||b.smudge.a!==a||!M.worn(v,b,'smudge'))continue;
      place(g,b.x*16+8,b.y*16+14,0,w.ally?.77:1);
      var drift=still?0:sin(d*6+i)*1.8;
      smoke(g,drift,-2+3*r,.63+.5*r);
      if(!small&&d<.64)smoke(g,-5*r,2-8*r,.66*(1-ramp((d-.27)/.37)));
      g.translate(0,2+r*2);stamp(g,w.ally?'ally':'enemy',-7,-7,14,12,loss,w.ally);
      g.restore();
    }
  }finally{g.restore();}
}});

M.solo.blackbeard={floor:0,delay:.35,span:.81,
  scene:function(g,p){
    if(!p.keel||p.keel.cut||p.keel.fog!==null)return;
    stroke(g,p.x-9,p.y+6,p.x+9,p.y+5,-4,4,ink,gold);
  },
  draw:function(g,p,t,v){
    var a=p.keel;if(!a||!a.fin||a.cut||v.sim.result)return;
    var b=berth(v,a),h=ramp(t/.72);
    place(g,b.x,b.y+6+h*10,b.s*(1-h)*.5,b.k);
    B.ring(g,0,-12,3,2,gold,1);B.line(g,0,-9,0,4,3,ink,1);
    B.line(g,-5,-6,5,-6,2,cream,1);
    poly(g,ink,[-10,-4,-5,-3,-6,-1,0,2,6,-1,5,-3,10,-4,8,1,0,6,-8,1]);
    stroke(g,-9,-2,9,-2,13,3,gold,cream);g.restore();
    stroke(g,b.x-24*h,b.y+14,b.x+24*h,b.y+14,4,4,sea,foam);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1a102a',wine='#68173d',red='#ef3647',copper='#be5b20',gold='#ffbb30',sun='#fff4aa';
var violet='#59319c',lilac='#ce9eff',blue='#366593',ice='#90eaff',white='#fffdf3';
function target(c){
  var q=c.V.sim.sq||[];
  for(var j=0;j<q.length;j++)if(q[j].id===c.qid&&q[j].tgt)return q[j].tgt.id;
}
function tap(c,last){
  var a=c.knot;
  a.tid=c.ids&&c.ids[0];a.mark=c.V.gclk;a.fin=last;
  a.taps.push({id:a.tid,at:a.mark,hit:false});
}
function read(c,events,i){
  var a=c.knot,b=a.taps[a.taps.length-1],w=c.V.vu[b.id];
  if(!w||w.u.veil)return;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      b.hit=true;b.x=w.x*16+8;b.y=w.y*16+8;
      b.r=c.v?Math.atan2(w.y-c.v.y,w.x-c.v.x):a.r;
    }
    if(e.t==='buff'&&e.s==='def'&&e.p<0){a.def=w.u.buffs.def;a.weak=-e.p;}
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss=-e.v;
  }
  if(!b.hit)return;
  if(a.fin){
    c.boom(a.big?'quakeHit':'sword').shake(a.big?.41:.26).stop(a.big?.08:.058);
    if(!c.calm)c.light(w.x,w.y,a.big?43:34,sun,.69,.28);
  }else if(a.big&&a.taps.length===8)c.sfx('charge');
  else if(!a.big||a.taps.length%3===1)c.sfx(a.big?'slash':'guard');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('alexander',big),{guest:'alexander',tier:big?5:4,own:1,
    motion:big?'긴 창 여덟 번 뒤 금빛 창으로 뚫기':'세 번 조인 매듭을 한 칼에 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.32).castPose(big?lilac:gold).sfx('leap');
      var v=c.V,from=c.e.from||[c.ux,c.uy],dur=c.e.dur+1;
      var a=M.bindCast(c,'knot',read,{tid:target(c),mark:v.gclk,
        x:c.cx*16+8,y:c.cy*16+8,r:Math.atan2(c.cy-from[1],c.cx-from[0]),
        big:big,end:c.e.dur,taps:[],fin:false,weak:0,loss:0});
      c.fx('knotCharge',{x:c.cx,y:c.cy,a:a,dur:dur});
      c.fx('knotEdge',{x:c.cx,y:c.cy,a:a,dur:dur});
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function cord(g,lit,small){
  g.beginPath();g.moveTo(26,0);g.bezierCurveTo(26,-22,-13,-6,-13,9);
  g.bezierCurveTo(-13,19,-9,26,0,26);
  function twist(c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke();}
  twist(ink,7.5);twist(lit?gold:copper,5.8);twist(lit?sun:gold,3.5);twist(lit?white:sun,1.2);
  if(!small){
    g.setLineDash([1,4.3]);twist(lit?copper:wine,5);g.setLineDash([]);
  }
}
function knot(g,n,open,split,small){

  for(var s=-1;s<=1;s+=2){
    place(g,0,0,-.58,1);
    if(split){
      g.translate(s*7*split,s*21*split);g.rotate(s*split*.43);
      g.beginPath();g.rect(-72,s<0?-72:0,144,72);g.clip();
    }
    for(var j=0;j<4;j++){
      place(g,0,0,j*pi/2+.44,open);
      cord(g,j<n,small);g.restore();
    }
    g.restore();if(!split)break;
  }
}
function lance(g,tip,ang,k,grand,wave){
  place(g,tip,0,ang,k);
  box(g,-58,-1.8,46,3.6,ink);box(g,-57,-.93,45,1.86,grand?gold:blue);
  box(g,-57,-1,45,.72,grand?sun:ice);

  var h=-7-wave*4;
  poly(g,ink,[-15,-2,-26,h,-37,h+1,-32,h+5,-40,h+8,-27,h+8,-15,2]);
  poly(g,grand?red:violet,[-16,-1,-26,h+1,-35,h+2,-30,h+5,-37,h+7,-27,h+7,-16,1]);
  stroke(g,-16,0,-35,h+2,3,1.8,grand?gold:lilac,white);
  box(g,-17,-3,5,6,ink);box(g,-16,-2.5,3,5,gold);
  poly(g,ink,[0,0,-12,-5,-16,0,-12,5]);
  poly(g,grand?gold:ice,[-1,0,-12,-4,-14,0,-12,4]);
  poly(g,white,[-1,0,-12,-4,-14,0]);poly(g,grand?copper:blue,[-3,0,-11,3,-9,0]);
  if(grand){
    for(var s=-1;s<=1;s+=2){
      poly(g,gold,[-15,0,-25,s*8,-21,s*2,-26,0]);
      poly(g,sun,[-16,0,-24,s*6,-21,s*2]);
    }
    oval(g,-15,0,2.5,2.5,wine);oval(g,-15,0,1.6,1.6,sun);
  }
  g.restore();
}

function horse(g, C, k) {      // 달리는 말의 옆모습 (+x). C = [몸, 갈기]. k = 다리의 흔들림(-1~1)
  function leg(x, y, r, a) { place(g,x,y,r,1);poly(g,C[0],a);g.restore(); } leg(14, -8, k * 0.5, [-3, -3, 14, 5, 25, 11, 30, 18, 23, 16, 11, 10, -3, 5]); leg(-18, -9, -k * 0.5, [-4, -3, -14, 11, -26, 17, -30, 22, -22, 22, -9, 15, 6, 5]); leg(10, -7, -k * 0.6, [-4, -2, 9, 8, 3, 19, -2, 19, 3, 9, -5, 4]); leg(-12, -7, k * 0.6, [-4, -2, 4, 11, -5, 19, 1, 21, 10, 11, 6, 1]);
  poly(g,C[0], [-27, -11, -19, -18, -4, -15, 10, -17, 17, -24, 22, -34, 26, -40, 28, -35, 37, -29, 41, -24, 37, -20, 29, -22, 25, -14, 22, -6, 12, -3, -6, -4, -16, -2, -25, -3]); poly(g,C[1], [22, -36, 13, -35, 4, -26, 8, -25, 0, -18, 12, -18, 20, -26]); poly(g,C[1], [-25, -14, -38, -20, -50, -11, -41, -12, -46, -3, -26, -7]);
}
function rider(g, C) { poly(g, C[0], [-7, -13, -10, -26, -5, -36, 5, -36, 9, -27, 8, -13]); oval(g,1,-41,5,5,C[1]); }


function charge(g,a,z,t,d,land,still,small){
  var left=a.end-t,show=still||land?1:.25+.75*out(d/.18);
  var rush=still?.8:land?1:.81*ramp(1-left/.22),thru=land&&!still?out(d/.37):0;
  var wave=still?0:sin(t*20)*(.4+.6*rush);
  var x=-43+15*rush+16*thru,y=8-6*sin(rush*pi),side=cos(z[2])<-.01?-1:1;
  place(g,z[0],z[1],0,1);g.scale(side,1);g.globalAlpha*=show*(land?1-ramp((d-.07)/.33):1);
  if(land&&!still){
    for(var h=-1;h<=1;h+=2){
      stroke(g,-52,11,42*thru,12+h*13*thru,h*7,7*(1-thru),copper,sun);
    }
  }
  place(g,x,y,-.53*(1-rush),small?.93:1.07);
  if(!small){
    place(g,0,-1,0,1.05);horse(g,[gold,gold],wave);rider(g,[gold,gold]);g.restore();
  }
  horse(g,[ink,'#493558'],wave);
  poly(g,violet,[-5,-34,-30,-30+wave*3,-36,-14,-22,-18,-10,-12,4,-20]);
  rider(g,[gold,'#d8a070']);poly(g,gold,[-5,-43,-2,-48,5,-47,7,-42]);
  poly(g,white,[-2,-47,-9,-54,1,-54,7,-48]);
  if(!small){
    stroke(g,-5,-33,-34,-19+wave*3,-8,6,violet,lilac);
    stroke(g,37,-22,3,-23,-10,2,copper,gold);
    poly(g,gold,[27,-33,32,-32,28,-22,24,-21]);oval(g,33,-28,1.4,1.1,sun);
  }
  g.translate(0,-23);g.rotate(.02+.48*rush);
  lance(g,36+24*rush,0,1.34,true,wave);
  g.restore();g.restore();
}

function pikes(g,n,t,d,still,small){
  var k=small?2:3,ready=still?1:out(t/.16),wave=still?0:sin(t*17);
  for(var j=-k;j<=k;j++){
    if(!j)continue;
    var h=j*8,x=-9-6*Math.abs(j)-19*(1-ready)+(still||!n?0:6*sin(j*2+n*1.7)*(1-ramp(d/.14)));
    box(g,x-79,h-1.9,71,3.8,ink);box(g,x-79,h-.96,71,1.92,gold);
    box(g,x-15,h-2.4,5,4.8,violet);
    poly(g,blue,[x,h,x-12,h-3.8,x-15,h,x-12,h+3.8]);
    poly(g,white,[x,h,x-12,h-3.8,x-14,h,x-12,h+1]);
  }
  lance(g,-8-12*(1-ready),0,1.02,false,wave);
}
function aim(a,v){
  var w=v.vu[a.tid],b=a.taps[a.taps.length-1];
  if(a.fin&&b.hit)return [b.x,b.y,b.r];
  if(!w)return [a.x,a.y,a.r];
  if(w.u.dead||w.u.veil)return;
  var u=v.vu[a.id];
  return [w.x*16+8,w.y*16+8,u?Math.atan2(w.y-u.y,w.x-u.x):a.r];
}
X.kind('knotCharge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var z=aim(a,v);if(!z)return;
  var n=a.taps.length,d=v.gclk-a.mark,t=v.gclk-a.at,still=v.calmN,small=M.compact(v);
  var b=a.taps[n-1],land=a.fin&&b.hit;
  if(a.big&&n>=8)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.15)/.39);
    g.translate(z[0],z[1]);
    if(!a.big){
      var split=!land?0:still?.47:out(d/.43);
      knot(g,n,still?1.02:1.24-.085*Math.min(n,3)+.24*(1-out(t/.24)),split,small);
    }else{
      g.rotate(z[2]);pikes(g,n,t,d,still,small);
    }
  }finally{g.restore();}
}});
function shield(g,a,v,d){
  var w=v.vu[a.tid];
  if(!w||w.u.dead||w.u.veil)return;
  var q=v.calmN?1:out(d/.23),split=q*a.weak*.11;
  place(g,w.x*16+8,w.y*16+15,0,.58+.13*q);
  if(a.def&&w.u.buffs.def===a.def&&a.def.t>0){
    for(var s=-1;s<=1;s+=2){
      place(g,s*split,0,s*.17*q,1);g.scale(s,1);
      poly(g,ink,[0,-6,8,-4,7,3,0,8,2,1,0,0]);
      poly(g,red,[1,-5,7,-3,6,2,2,5,4,0,1,-1]);
      poly(g,sun,[1,-5,7,-3,6,-1,2,-3]);
      g.restore();
    }
  }
  if(a.loss){
    var len=a.loss*.33;
    box(g,-len/2,8,len,2.6,ink);box(g,-len/2,8,len*(v.calmN?1:1-ramp(d/.67)),1.7,ice);
  }
  g.restore();
}
X.kind('knotEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(a.cut||!n)return;
  var d=v.gclk-a.mark,small=M.compact(v),still=v.calmN;
  g.save();
  try{

    if(a.big&&n>=8&&(!a.fin||d<.4&&a.taps[n-1].hit)){
      var z=aim(a,v);if(z)charge(g,a,z,v.gclk-a.at,d,a.fin,still,small);
    }
    for(var i=Math.max(0,n-(small?1:2));i<n;i++){
      var b=a.taps[i],last=a.fin&&i===n-1,t=v.gclk-b.at,life=last?.38:.17;
      if(!b.hit||t>=life)continue;
      var q=still?.28:out(t/life);
      place(g,b.x,b.y,a.big?b.r:-.58,1);
      g.globalAlpha*=1-ramp(t/life);
      if(!last&&a.big){
        var dir=[-.38,0,.38,.24,-.24,.38,0,-.38][i];
        g.rotate(dir);lance(g,8-18*q,0,.85,false,q);
      }
      if(last){
        var length=(a.big?72:58)*(.74+.26*q),w=(a.big?19:15)*(1-.74*q);
        g.save();g.globalAlpha*=.44;
        stroke(g,-length,0,length,0,0,w*1.8,a.big?violet:wine,gold);
        g.restore();
        stroke(g,-length,0,length,0,0,w,gold,sun);
        stroke(g,-length*.82,0,length,0,0,w*.51,white,white);
        if(!small)poly(g,white,[-13,0,-2,-2,0,-w*1.6,2,-2,13,0,2,2,0,w*1.6,-2,2]);
      }
      if(!still){
        for(var j=0;j<(small?3:7);j++){
          var r=j*2.4+i*1.45,h=(last?24:8)*(1+j%2*.33)*q;
          stroke(g,cos(r)*h*.5,sin(r)*h*.5,cos(r)*(h+6),sin(r)*(h+6),1,3,a.big?ice:gold,white);
        }
      }
      g.restore();
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.58)/.38);
    shield(g,a,v,d);
  }finally{g.restore();}
}});

M.solo.alexander={floor:1,delay:.19,span:.85,
  scene:function(g,p){
    if(p.landed||p.beat>=0)return;
    stroke(g,p.x-6,p.y+7,p.x+6,p.y+7,5,3,wine,p.aw?lilac:gold);
  },
  draw:function(g,p,t){
    var a=p.knot;if(!a||!a.fin||a.cut)return;
    var b=a.taps[a.taps.length-1];if(!b.hit)return;
    place(g,b.x,b.y,b.r,1);
    for(var s=-1;s<=1;s+=2){
      var h=s*18*sin(t*pi),x=-28+31*t;
      stroke(g,x-16,h*.48,x+8,h,s*12,7*(1-t),violet,lilac);
      stroke(g,x-5,h*.75,x+11,h,s*3,3,gold,sun);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,sat=B.sat,ramp=P.ramp,out=P.out,pi=Math.PI;
var ink='#15142b',deep='#183681',sea='#007bc7',tide='#14dee2',foam='#e7fffe';
var wine='#751437',red='#ef3423',brass='#bb641c',gold='#ffc336',ivory='#ffffb7';
function reach(a,tiles){
  var last=tiles&&tiles[tiles.length-1];
  if(!last)return;
  var dx=last[0]*16+8-a.x,dy=last[1]*16+8-a.y;
  a.len=Math.hypot(dx,dy);a.angle=Math.atan2(dy,dx);
}
function read(c,events,i){
  var a=c.river,v=c.V,ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0){
      var w=v.vu[e.id];
      if(w&&!w.gone&&!w.u.veil)a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});
    }
    if(e.id!==a.id)continue;
    if(e.t==='leap'&&e.dash)a.land=[e.x*16+8,e.y*16+8];
    if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gain=e.v;
    if(e.t==='buff'&&e.s==='def'&&e.p<0)a.loss=c.u.buffs.def;
  }
  if(a.hits.length)c.boom(a.big?'slam':'water').shake(a.big?.24:.13).stop(a.big?.053:.03);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('caesar',big),{guest:'caesar',tier:big?5:4,own:1,
    motion:big?'붉은 방패를 맞대고 돌파':'강물을 양쪽으로 가르기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var o=c.e.from||[c.ux,c.uy],wind=c.S.beats[0];
      c.dim(big?.87:.56).castPose(big?gold:tide).sfx(big?'gandalHorn':'swoosh');
      var a=M.bindCast(c,'river',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,angle:c.ang,len:0,
        wind:wind,hits:[],gain:0});
      reach(a,c.tiles);
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('riverBanks',{a:a,dur:wind+1.18});
        c.fx('riverFront',{a:a,dur:wind+1.18});
      }
    },
    beat:function(c){var a=c.river;a.mark=c.V.gclk;reach(a,c.tiles);},
    cancel:M.cancelCast
  });
});

X.kind('riverBanks',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.mark==null?-1:v.gclk-a.mark,lean=M.compact(v),d=v.calmN?.27:t;
  var w=a.len*.32,gap=out(d/.32)*(a.big?17:19),k=v.calmN?0:Math.sin(11*(v.gclk-a.at));
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=.91*(1-ramp((t-.49)/.56));
  for(var s=-1;s<=1;s+=2){
    place(g,a.len*.52,0,0,1);g.scale(w/26,s);

    var y=gap;
    g.beginPath();g.moveTo(-27,y);
    g.bezierCurveTo(-31,31,-17,45,-26,79);g.lineTo(23,79);
    g.bezierCurveTo(36,44,18,33,26,y);g.closePath();g.fillStyle=deep;g.fill();
    g.beginPath();g.moveTo(-23,y);
    g.bezierCurveTo(-28,30,-14,47,-23,78);g.lineTo(19,78);
    g.bezierCurveTo(31,41,15,34,23,y);g.closePath();g.fillStyle=sea;g.fill();
    for(var j=0;j<3;j++){
      var x=j*15-17;
      if(!lean)stroke(g,x,29+k*4,x+3,72-j*7,-5,2,tide,foam);
      place(g,x,y+1+k*(j-1),0,1);
      g.beginPath();g.moveTo(-7,1);g.quadraticCurveTo(2,-5,13,2);
      g.quadraticCurveTo(4,0,1,6);g.lineTo(7,4);
      g.quadraticCurveTo(-1,16,-7,1);g.fillStyle=tide;g.fill();
      stroke(g,-7,1,12,2,-5,2,foam,foam);
      g.restore();
    }
    g.restore();
    if(t>=0){
      var col=a.big?brass:sea,hi=a.big?ivory:foam;
      stroke(g,1,s*2,a.len,s*2,s*(gap+6),5,col,hi);
      if(!lean)stroke(g,3,s*6,a.len-7,s*5,s*(gap+16),2,a.big?gold:tide,hi);
    }
  }
  g.restore();
}});
function shield(g,x,y,tilt,z){
  place(g,x,y,tilt,z);
  poly(g,ink,[-11,-13,0,-16,11,-13,11,13,0,16,-11,13]);
  poly(g,gold,[-10,-12,0,-14,10,-12,10,12,0,14,-10,12]);
  poly(g,wine,[-8,-11,0,-12,8,-11,8,11,0,12,-8,11]);
  poly(g,red,[-8,-11,0,-12,6,-11,6,7,0,9,-8,8]);
  for(var i=0;i<2;i++){
    g.rotate(pi);poly(g,ivory,[0,1,-7,-9,-1,-6,0,-10,1,-6,7,-9]);
  }
  oval(g,0,0,5,5,ink);oval(g,-.3,-.7,4,4,brass);oval(g,-1,-2,3,2.5,gold);
  g.fillStyle=ivory;g.fillRect(-2,-4,2,2);g.restore();
}
function front(g,a,v,t){
  var calm=v.calmN,small=M.compact(v),d=calm?.19:t;
  var u=t<0?calm?0:ramp(((v.gclk-a.at)/a.wind-.26)/.74):1;
  var x=u*a.len,k=out(d/.39);
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=1-ramp((t-.35)/.48);
  if(a.big){
    if(!small)for(var s=-1;s<=1;s+=2){
      var y=s*(17+11*k);
      stroke(g,0,s*4,x-12,y,-s*9,5,wine,gold);
      shield(g,x-12-k*a.len*.35,y,s*(.23+k*.43),.69);
    }
    shield(g,x,0,-.15*(1-u),.86+.19*u-.31*k);
  }else{

    for(var j=-1;j<=1;j+=2){
      place(g,x,0,0,1);g.scale(Math.min(a.len/60,1),j);
      var h=k*20;
      stroke(g,-57,4,-4,h+5,-13+h,7,deep,foam);
      poly(g,sea,[0,0,-5,h+7,-14,h+13,-25,h+9,-14,h+8,-28,h,-15,h+2,-9,h]);
      poly(g,tide,[0,0,-5,h+7,-14,h+13,-21,h+10,-15,h+10,-9,h+6]);
      poly(g,foam,[0,0,-6,h+7,-14,h+13,-17,h+11,-13,h+11,-7,h+5]);
      if(!small)B.spark(g,-6-h*.24,h+14,2,foam,1);
      g.restore();
    }
    g.translate(x,0);
    poly(g,ink,[-22,-7,5,0,-22,7,-16,0]);
    poly(g,gold,[-18,-5,3,0,-18,5,-12,0]);
    poly(g,ivory,[-18,-5,3,0,-12,0]);
  }
  g.restore();
}
X.kind('riverFront',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.mark==null?-1:v.gclk-a.mark;
  g.save();
  try{
    front(g,a,v,t);
    if(t<0)return;
    var q=v.calmN?.53:out(t/.38);
    if(t<.38)for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i];
      B.spark(g,h.x,h.y,10-5*q,a.big?gold:foam,1-q);
    }

    var w=v.vu[a.id];
    if(!w||w.gone||w.u.dead||w.u.veil)return;
    var x=w.x*16+8,y=w.y*16+8;
    g.globalAlpha*=1-ramp((t-.57)/.37);
    if(a.loss&&a.loss===w.u.buffs.def&&a.loss.t>0){
      for(var j=-1;j<=1;j+=2){
        place(g,x+j*(2+5*q),y+9,j*q*.42,1);g.scale(j,1);
        poly(g,ink,[0,-5,6,-6,5,2,-1,6,0,1,-2,-2]);
        poly(g,red,[1,-4,5,-5,4,1,0,4,2,1,0,-2]);g.restore();
      }
    }
    if(a.gain)B.spark(g,x,y-13,5+q*5,ivory,1);
  }finally{g.restore();}
}});

M.solo.caesar={floor:1,delay:.16,span:.78,
  scene:function(g,p){
    var a=p.river;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,0,0,a.len,0,0,2,brass,ivory);g.restore();
  },
  draw:function(g,p,t){
    var a=p.river;if(!a||a.cut||!a.land)return;
    place(g,a.land[0],a.land[1],a.angle,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-19,0,12,s*14,s*13,2,brass,gold);
      for(var j=0;j<5;j++){
        var q=out(t*2.5-.31*j);
        if(!q)continue;
        var x=-18+j*6,y=s*(6+Math.sin(j*.5)*10);
        stroke(g,x,y,x+4*q,y+9*s*q,-2*s,4*q,gold,ivory);
      }
    }
    g.restore();
  }
};
})(DS);

;document.getElementById('firstLight').parts++;
