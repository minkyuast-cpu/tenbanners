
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
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var sat=B.sat,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,out=P.out,ramp=P.ramp;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#160f2e',plum='#5f1648',coral='#ff2379',rose='#ff98ab',gold='#ffc448',white='#fff9dc';
var navy='#0d214e',deep='#19388c',blue='#1275d0',sea='#11c9cd',ice='#9bffff';
function read(c,es,i){
  var a=c.deal,e=es[i],ids=e.ids||[],b={at:c.V.gclk,hits:[],last:!!e.last};
  if(!a.steps.length&&a.cards&&a.big)a.lock=ids.slice();
  a.steps.push(b);
  if(b.last)a.end=b.at;
  while(++i<es.length){
    e=es[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.v>0&&e.by===a.id&&e.type!=='reflect')
      b.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+9});
    if(b.last&&e.t==='status'&&e.s===(a.cards?'mark':'wet'))a.signs.push({id:e.id,mark:w.u.st[e.s]});
  }
  if(!b.hits.length)return;
  if(b.last)c.boom(a.cards?'emberPop':'water').shake(a.big?.24:.14).stop(a.big?.046:.024);
  else if(!(a.steps.length%2)||!a.big)c.sfx(a.cards?'runeTick':'water');
}
function register(id,big){
  var cards=id==='gambit';
  X.reg(D.wiUlt(id,big),{guest:id,own:1,tier:big?5:4,
    motion:cards?(big?'뒤집힌 한 장과 따라붙는 불씨':'다섯 장을 부채로 펼치기'):
      (big?'물살을 감아 올린 뒤 소용돌이로 거두기':'번갈아 세 번 솟는 파도'),
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(cards?.48:.64).castPose(cards?rose:ice).sfx(cards?'swoosh':'water');
      var t=c.S.tempo,at=c.S.beats,plan=[];
      for(var i=0;i<at.length;i++)for(var j=0;j<t.pieces[i];j++)
        plan.push((c.e.fall||0)+D.ultPart({tempo:t,at:at,bi:i,sub:j}).at);
      var a=M.bindCast(c,'deal',read,{cards:cards,big:big,plan:plan,steps:[],signs:[],tiles:c.tiles,
        x:c.ux*16+8,y:c.uy*16+8,tx:c.cx*16+8,ty:c.cy*16+11,side:c.dx<0?-1:1});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx(cards?'lacquerDeck':'tidalWell',{a:a,dur:c.e.dur+.8});
    },cancel:M.cancelCast
  });
}
[false,true].forEach(function(big){register('gambit',big);register('namora',big);});

function card(g,x,y,r,z,turn){
  place(g,x,y,r,z);g.scale(Math.max(.07,Math.abs(turn)),1);
  var face=turn>0;
  poly(g,ink,[-6,-11,6,-11,8,-9,8,9,6,11,-6,11,-8,9,-8,-9]);
  poly(g,face?white:gold,[-7,-9,6,-10,7,9,-6,10]);
  poly(g,face?coral:plum,[-6,-8,5,-9,6,8,-5,9]);
  poly(g,face?white:ink,[-5,-7,4,-8,5,7,-4,8]);
  poly(g,face?plum:gold,[0,-6,4,0,0,6,-4,0]);
  poly(g,face?coral:rose,[0,-5,2.8,0,0,4,-2.8,0]);poly(g,white,[0,-4,0,1,-2,0]);
  poly(g,gold,[-7,-9,-2,-9,-7,-4]);poly(g,gold,[7,9,2,9,7,4]);
  g.restore();
}
function target(v,a,i){
  if(!a.lock)return [a.tiles[i][0]*16+8,a.tiles[i][1]*16+10];
  var w=v.vu[a.lock[i]];
  if(w&&!w.gone&&!w.u.veil&&!w.u.dead)return [w.x*16+8,w.y*16+10];
}
function burst(g,x,y,t,big,small){
  var q=out(t),d=big?20:11;
  place(g,x,y,pi*.25,d*q);g.globalAlpha=1-ramp(t);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    poly(g,plum,[.1,-.2,1.13,0,.1,.2]);poly(g,big?gold:rose,[.14,-.12,1,0,.14,.12]);
    poly(g,white,[.01,-.08,.74,0,.01,.08]);
    if(!small)poly(g,coral,[.66,.17,1.23,.33,.5,.27]);
  }
  g.restore();
}
X.kind('lacquerDeck',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,n=a.steps.length,total=a.plan.length;
  var i,j,k,s=a.side,hand=a.x-s*31,h=a.y-3,left=total-n;
  if(left){
    var count=Math.min(left,small?2:5),open=still?.45:out(t/.21);
    for(i=0;i<count;i++){
      var r=(i-(count-1)*.5)*.42*open;
      card(g,hand+sin(r)*12,h+12-cos(r)*12,r,.69,a.big?-1:1);
    }
    if(!still)for(i=n;i<Math.min(n+2,total);i++){
      var last=a.big&&i===total-1,q=sat(1-(a.plan[i]-t)/(last?.54:.16));
      if(!q)continue;
      for(j=0;j<(a.lock||a.tiles).length;j++){
        var pos=target(v,a,j);if(!pos)continue;
        var x=pos[0],y=pos[1],dir=(i+j)%2?1:-1;
        if(last){
          k=ramp(q);
          card(g,x+s*(1-k)*16,y-(1-k)*29,s*(1-k)*.52,.89+.18*k,-cos(pi*k));
        }else{
          var cx=hand+(x-hand)*q,cy=h+(y-h)*q+dir*12*sin(q*pi);
          if(!small)stroke(g,hand,h,cx,cy,dir*s*12*q,2.6,coral,rose);
          card(g,cx,cy,dir*q*3,.53,cos(pi*q*2));
        }
      }
    }
  }

  for(i=n-1;i>=Math.max(0,n-2);i--){
    var b=a.steps[i],u=(v.gclk-b.at)/(b.last?.42:.135);
    if(u>=1||i<n-1&&(small||b.at===a.steps[n-1].at))continue;
    for(j=0;j<b.hits.length;j++){
      var hit=b.hits[j];
      burst(g,hit.x,hit.y,still?.42:.18+.82*u,a.big&&b.last,small);
    }
  }
}});

function crest(g,x,y,s,q,z,small){
  var h=sin(pi*q)*z,lip=9+13*q;
  if(h<.03)return;
  place(g,x,y,0,h);g.scale(s,1);
  g.beginPath();g.moveTo(-15,0);g.bezierCurveTo(0,-6,-14,-32,11,-31);
  g.quadraticCurveTo(lip+3,-31,lip,-19+q*6);g.bezierCurveTo(7,-34,-1,-4,15,0);
  g.closePath();g.fillStyle=deep;g.fill();g.strokeStyle=navy;g.lineWidth=1.8;g.stroke();
  stroke(g,-12,-1,8,-30,-15,8,blue,ice);
  stroke(g,7,-2,12,-27,-11,6,sea,ice);
  stroke(g,-4,-23,lip,-19+q*6,-17,6,ice,white);
  for(var j=0;j<(small?2:5);j++)
    oval(g,lip-j*4,-23-8*sin((j+q)*.72)-q*4,2.1-j*.2,2.6-j*.25,j%2?white:ice);
  if(!small)stroke(g,-15,-2,-14,-24,8,3,blue,ice);
  g.restore();
}
function basin(g,x,y,k,angle,small){
  place(g,x,y,0,k);g.scale(1,.36);g.rotate(angle);
  for(var j=0;j<(small?2:4);j++){
    g.rotate(pi/2);
    g.beginPath();g.moveTo(30,-21);g.bezierCurveTo(47,11,11,35,-13,12);
    g.bezierCurveTo(7,24,33,15,30,-21);g.fillStyle=j%2?deep:blue;g.fill();
    stroke(g,32,-14,11,24,-18,4,sea,ice);
  }
  g.restore();
}
X.kind('tidalWell',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,x=a.tx,y=a.ty,small=M.compact(v),still=v.calmN;
  var n=a.steps.length,b=n?a.steps[n-1]:null,age=b?v.gclk-b.at:0,i;
  var fade=a.end==null?1:1-ramp(age/.63);
  if(fade<=0)return;
  g.save();g.globalAlpha*=fade;
  if(a.big)basin(g,x,y,still?.84:(.48+.48*out(t/a.plan[0])+.15*sat(1-age*5))*fade,still?0:t*3+n*.36,small);
  if(a.end==null){
    var q=still?1:sat(t/a.plan[0]);
    var dx=a.x+(x-a.x)*q,dy=a.y+(y-a.y)*q-17*sin(pi*q);
    stroke(g,a.x,a.y+3,dx,dy,still?0:-a.side*18*q,5,deep,ice);
    if(!small)stroke(g,a.x,a.y+4,dx,dy,-a.side*(11+8*sin(10*t))*q,2.8,sea,white);
    if(!b){
      place(g,dx,dy,still?0:t*4,.72+.28*q);
      oval(g,0,0,6.4,5,navy);oval(g,0,0,5.5,4.3,blue);
      stroke(g,-5,-1,5,1,-7,3,sea,white);oval(g,2,-1,1.5,1.4,white);
      if(!small)stroke(g,-10,2,9,-2,13,3,sea,ice);
      g.restore();
    }
  }
  if(b&&b.hits.length){
    var side=n%2?1:-1;
    if(still)crest(g,x+side*15,y,side,.51,.67,true);
    else if(!a.big)crest(g,x-side*17,y,side,sat((age+.052)/.49),b.last?1.27:.94,small);
    else for(i=-1;i<=1;i+=2){
      var pull=out(age/.29);
      crest(g,x+i*(b.last?8+pull*11:31-pull*15),y,b.last?i:-i,
        sat((age+.045)/(b.last?.59:.34)),b.last?1.42:.53,small);
    }
    for(i=0;i<b.hits.length;i++){
      var hit=b.hits[i],r=still?.52:sat(age/.28);
      if(r<1){
        g.globalAlpha=fade*(1-r);
        stroke(g,hit.x-10,hit.y+2,hit.x+10,hit.y+2,5+6*r,3,sea,white);
        if(!small)oval(g,hit.x+side*7,hit.y-13*sin(pi*r),1.4,2.7,ice);
      }
    }
  }
  g.restore();
}});
function finish(g,p,t,v){
  var a=p.deal;if(!a||a.cut||a.end==null)return;
  for(var j=0;j<a.signs.length;j++){
    var h=a.signs[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.st[a.cards?'mark':'wet']!==h.mark)continue;
    var x=w.x*16+8,y=w.y*16+12,k=out(t);
    if(a.cards){

      for(var i=0;i<4;i++){
        place(g,x,y,pi*.25+pi*.5*i,1);
        var r=16-10*k;
        poly(g,plum,[r-4,0,r,-3,r+6,0,r,3]);poly(g,gold,[r-2,0,r,-2,r+4,0,r,2]);
        poly(g,coral,[r+1,0,r+4,-1,r+10-6*k,0,r+4,1]);g.restore();
      }
    }else{
      stroke(g,x-14+7*k,y-5,x+14-7*k,y-5,14-7*k,3,blue,ice);
      if(!M.compact(v))stroke(g,x+12-7*k,y-3,x-12+7*k,y-3,10-6*k,2,navy,sea);
    }
  }
}
M.solo.gambit={floor:0,delay:.04,span:.66,draw:finish,scene:function(g,p){
  var a=p.deal;if(!a||a.cut||p.landed)return;
  stroke(g,a.x-a.side*44,a.y-13,a.x-a.side*16,a.y+7,a.side*18,2,coral,gold);
}};
M.solo.namora={floor:1,delay:.04,span:.78,draw:finish,scene:function(g,p){
  var a=p.deal;if(!a||a.cut||p.landed)return;
  stroke(g,a.tx-28,a.ty,a.tx+28,a.ty,18,3,deep,ice);
  stroke(g,a.tx+28,a.ty,a.tx-28,a.ty,18,3,blue,sea);
}};
})(DS);

;document.getElementById('firstLight').parts++;
