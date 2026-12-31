
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var ink='#211429',patina='#136669',jade='#47ddbe',brass='#ab4c1b',gold='#ffbc40',sun='#ffffcb',fire='#ff4d16';
function read(c,events,i){
  var a=c.mountain,ids=events[i].ids||[],seen=Object.create(null);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0){
      var u=c.V.vu[e.id];
      if(!u||u.gone||u.u.veil)continue;
      var h=seen[e.id]={id:e.id,x:u.x*16+8,y:u.y*16+8,loss:0};
      a.hits.push(h);
    }
    var target=seen[e.id];if(!target)continue;
    if(e.t==='knock')target.end=[e.x*16+8,e.y*16+8];
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)target.loss=-e.v;
  }
  if(a.hits.length)c.boom('quakeHit').shake(a.big?.34:.2).stop(a.big?.072:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('xiangyu',big),{tier:big?5:4,guest:'xiangyu',own:1,
    motion:big?'청동 솥을 들어 창으로 쪼개기':'창을 거꾸로 땅에 찍기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(big?.94:.42).castPose(gold).sfx(big?'shout':'swoosh');
      var a=M.bindCast(c,'mountain',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,
        wind:c.S.beats[0],hits:[],face:c.u.face<0?-1:1});
      M.windup(c,'hop',a.wind,big?7:5);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('peakFault',{a:a,dur:a.wind+1.14});
        c.fx('peakBronze',{a:a,dur:a.wind+.96});
      }
    },
    beat:function(c){c.mountain.mark=c.V.gclk;},
    cancel:M.cancelCast
  });
});

function blade(g){
  poly(g,ink,[-3,-48,3,-48,3,-22,7,-19,0,1,-7,-19,-3,-22]);
  poly(g,gold,[-1.6,-48,1.6,-48,1.6,-19,-1.6,-19]);
  poly(g,sun,[0,0,-5,-18,0,-27,5,-18]);
  poly(g,patina,[0,-2,0,-26,4,-18]);
  poly(g,jade,[0,-6,-3,-18,0,-24]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[1,-26,9,-31,13,-20,5,-9,7,-20,1,-19]);
    poly(g,gold,[2,-25,8,-29,12,-20,7,-13,9,-21,2,-20]);
    poly(g,sun,[8,-29,12,-20,7,-13,10,-20]);
    g.restore();
  }
  oval(g,0,-27,3,3,brass);oval(g,0,-28,2,2,sun);
}
function spear(g,f,small){
  stamp(g,'blade',-14,-49,28,51,blade);
  for(var s=-1;s<=1;s+=2){
    g.scale(-1,1);
    stroke(g,0,-28,18+5*s,-20-19*f,10-20*f,6,'#a50e27',fire);
    if(!small)stroke(g,0,-28,23,-18-21*f,16-26*f,2,fire,gold);
  }
}

function half(g,small){
  poly(g,ink,[6,-6,6,-14,13,-14,13,-5,10,-6,10,-11,9,-11,9,-5]);
  poly(g,gold,[7,-7,7,-13,12,-13,12,-6,11,-6,11,-12,8,-12,8,-7]);
  poly(g,ink,[7,5,12,4,14,13,9,13]);
  poly(g,brass,[8,6,11,6,13,12,10,12]);
  poly(g,ink,[0,-8,17,-8,14,4,10,8,0,10,-2,2,1,-1]);
  poly(g,brass,[0,-6,15,-6,13,4,8,7,0,8]);
  poly(g,patina,[0,-4,15,-4,13,2,6,5,0,5]);
  poly(g,gold,[0,-7,17,-7,16,-5,0,-5]);
  poly(g,sun,[0,-7,13,-7,6,-6,0,-6]);
  poly(g,gold,[1,-3,10,-2,13,-3,10,1,4,2,6,0]);
  if(!small){
    oval(g,7,.5,1.4,1.4,ink);oval(g,7,.2,.8,.8,sun);
    stroke(g,2,6,13,3,1,1.5,gold,sun);
    poly(g,jade,[13,-4,15,-4,12,2]);
  }
}

var stamp=P.stamps(true);
function king(g,down){
  poly(g,gold,[-10,-9,-5,-14,-7,-18,-3,-23,4,-23,9,-17,6,-17,5,-11,10,-6,6,2,10,6,6,8,-10,7,-6,-1]);
  poly(g,ink,[-9,-8,-3,-13,-5,-19,-2,-22,3,-22,8,-17,5,-17,4,-11,9,-7,5,1,8,5,3,7,-8,6,-5,0]);
  poly(g,fire,[-6,-18,-2,-20,7,-18,-2,-18]);
  poly(g,sun,[1,-15,5,-16,2,-14]);
  poly(g,brass,[-6,-11,1,-8,-1,-4,-10,-7]);
  poly(g,gold,[-10,-7,-1,-6,-3,-4,-10,-6]);
  poly(g,fire,[-6,-1,6,0,5,2,-7,1]);
  poly(g,ink,down?[-8,4,6,4,13,18,6,18,0,9,-9,18,-17,18]:[-6,5,9,3,10,14,5,14,4,9,-5,10,-15,6,-12,3]);
}
function warrior(g,x,y,drop,lag){
  place(g,x,y,0,1);
  var f=lag*14;
  poly(g,'#981d32',[-3,-11,-19,-7-f,-34,-12-f,-24,-3-f,-36,3-f,-19,7-f,-6,1]);
  poly(g,fire,[-3,-11,-18,-5-f,-34,-12-f,-20,-10-f]);
  stroke(g,-1,-21,-26,-16-f,12,8,fire,gold);
  stamp(g,'king'+(drop>.56),-18,-24,32,43,king,drop>.56);
  g.restore();
}

function ship(g){
  poly(g,ink,[-15,-7,-10,-3,13,-5,9,2,-9,3]);
  poly(g,gold,[-14,-6,-7,-4,13,-6,8,-3,-9,-2]);
  poly(g,brass,[-3,-20,-1,-20,-1,-3,-3,-3]);
  poly(g,'#ffe1a1',[-1,-19,7,-17,10,-7,-1,-6,2,-12]);
  poly(g,fire,[-3,-20,-12,-18,-3,-16]);
}
function fleet(g,u){
  for(var i=0;i<2;i++){
    var d=ramp((u-.07-.08*i)/.41);
    place(g,i?58:-58,-9,0,1.23);
    g.beginPath();g.rect(-22,-27,44,27);g.clip();
    place(g,0,-5+d*22,(i?1:-1)*d*.84,1);
    stamp(g,'ship',-16,-21,31,25,ship);g.restore();
    stroke(g,-21,0,21,-2,-6,7,patina,sun);g.restore();
  }
}

function rise(v,a){
  return v.calmN?.59:Math.min(.96,sat((v.gclk-a.at)/a.wind));
}
function height(v,a){
  return Math.max(.55,Math.min(1,(a.y+4-(v.cam?v.cam.y:0))/67));
}
X.kind('peakBronze',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=a.mark==null?-1:v.gclk-a.mark,small=M.compactCast(v);
  var u=t<0?rise(v,a):1,big=a.big,lift=out((u-(big?.31:0))*(big?3.35:2.15));
  var drop=Math.pow(sat((u-(big?.76:.66))/(big?.24:.34)),2);
  var arc=t<0?0:v.calmN?.55:sat(t/.76),k=out(arc);
  place(g,a.x,a.y+5,0,1);g.scale(a.face,height(v,a));
  if(big&&u<.6){
    g.save();g.globalAlpha*=sat(u*10)*(1-ramp((u-.37)/.23));fleet(g,u);g.restore();
  }

  var room=a.y+5-(v.cam?v.cam.y:0),high=Math.min(59,Math.max(46,room-27));
  var pot=-high+9*(1-out(u*4.6))+(high-12)*drop*drop;
  if(big){
    g.save();g.globalAlpha*=sat(u*9)*(1-ramp((t-.35)/.4));
    if(t<0)poly(g,brass,[-3,pot+5,3,pot+5,3,pot+17,-3,pot+17]);
    for(var s=-1;s<=1;s+=2){
      place(g,s*53*k,pot-32*Math.sin(arc*Math.PI)+13*arc*arc,s*arc*3.7,1.85-lift*.29-k*.8);
      g.scale(s,1);stamp(g,'pot'+small,-3,-15,21,29,half,small);
      var heat=t<0?ramp((u-.53)*4):1;
      if(heat){
        g.globalAlpha*=heat;
        poly(g,fire,[0,-8,4,-8,1,-1,4,2,0,10,-2,2,1,-1]);
        poly(g,sun,[0,-8,2,-8,0,0,2,2,0,8,-1,2]);
      }
      g.restore();
    }
    g.restore();
  }
  if(t<.39&&lift){
    g.save();g.globalAlpha*=sat(lift*4)*(1-ramp((t-.08)/.31));
    var jump=lift*(1-drop),x=-18-(big?21:3)*jump,y=-16-(big?22:18)*jump;
    var tip=(1-drop)*(big?pot-3:-7-15*lift),scale=1.03-(big?.36:.19)*jump;
    var tilt=big?(-1.45+.42*ramp((u-.38)/.36))*(1-drop):-1.55*(1-ramp(u/.65));
    var hy=tip-32*scale*(big?Math.cos(tilt):1),hx=big?32*scale*Math.sin(tilt)-10*(1-lift):6*Math.sin(tilt);
    warrior(g,x,y,drop,drop*(1-out((v.calmN?.14:t)/.32)));
    poly(g,ink,[x+3,y-11,hx,hy-3,hx,hy+3,x+9,y-5,x+3,y-5]);
    stroke(g,x+3,y-11,hx,hy-3,-1,2,brass,gold);

    place(g,hx,hy,tilt,scale);g.translate(0,32);
    spear(g,t<0?drop:1-out((v.calmN?.18:t)/.29),small);g.restore();
    oval(g,hx,hy,3,2.6,ink);
    stroke(g,hx-3,hy-1,hx+3,hy-1,-3,1.8,gold,sun);
    g.restore();
  }
  g.restore();
}});

function ridge(g,left){
  var h=left?31:39;
  poly(g,ink,[0,-46,8,-36,14,-37,21,-25,32,-h,46,-19,49,-21,61,-7,52,-5,48,0,33,-2,25,4,13,1,8,7,0,4]);
  poly(g,'#713749',[0,-44,9,-34,14,-36,22,-21,32,2-h,44,-15,49,-19,58,-8,44,-7,32,-11,25,-3,11,-7,0,-4]);
  poly(g,brass,[0,-43,7,-34,13,-35,10,-24,14,-27,21,-17,32,2-h,30,-17,36,-22,43,-11,29,-14,18,-9,0,-16]);
  poly(g,gold,[0,-46,8,-36,14,-37,21,-25,32,-h,46,-19,32,4-h,29,-23,28,8-h,21,-18,12,-34,7,-29,8,-33,0,-39]);
  poly(g,sun,[0,-46,8,-36,14,-37,15,-34,8,-35,9,-32]);
  poly(g,'#391d32',[35,-13,41,-10,49,-19,47,-10,58,-8,37,-7,26,-3,11,-5]);
  poly(g,fire,[0,-6,11,-2,20,-3,28,0,42,-6,29,2,15,-1,10,1]);
}
function rubble(g){
  poly(g,ink,[-7,1,-4,-7,6,-4,8,4,-2,7]);
  poly(g,brass,[-6,1,-4,-6,6,-4,1,2]);
  poly(g,gold,[-5,1,-4,-6,6,-4,-2,-4]);
}
function mountain(g,v,a,t){
  var big=a.big,u=t<0?rise(v,a):1,b=big?ramp((u-.25)/.37):out(u*1.85);
  var d=t<0?0:v.calmN?.29:t,f=out(d/(big?.46:.28));
  g.save();g.scale(a.face,height(v,a));
  if(b&&d<.59){
    g.globalAlpha*=sat(b*3)*(1-ramp((t-.12)/.47));
    for(var s=-1;s<=1;s+=2){
      place(g,big?s*32*f:0,-19*b+19*f,s*f*(big?.72:.13),big?1:.9);
      g.scale(s,b*(1-(big?.34:.84)*f));
      stamp(g,'ridge'+s,-1,-47,63,55,ridge,s<0);
      g.restore();
    }
  }
  g.restore();
}

function fissure(g,big){
  poly(g,ink,[0,-4,24,0,27,-5,50,0,29,-1,24,5,0,3]);
  poly(g,big?sun:gold,[0,-2,24,2,27,-3,50,0,28,-2,25,3,0,1]);
}
function drain(g){
  stroke(g,1,0,9,5,2,3,fire,sun);
  stroke(g,-1,0,-9,5,-2,3,fire,sun);
}
function aftershock(g){
  stroke(g,0,-19,0,18,-8,4,fire,sun);
  stroke(g,-4,-9,4,-2,1,2,brass,gold);
}

X.kind('peakFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  place(g,a.x,a.y+5,0,1);
  mountain(g,v,a,a.mark==null?-1:v.gclk-a.mark);
  if(a.mark==null){g.restore();return;}
  var t=v.gclk-a.mark,d=v.calmN?.28:t,k=out(d/.32),small=M.compact(v);
  g.globalAlpha*=1-ramp((t-.46)/.57);
  oval(g,0,0,31*k,13*k,ink);oval(g,0,0,24*k,9*k,a.big?fire:brass);
  for(var i=0;i<(small?6:10);i++){
    var j=i*2*Math.PI/(small?6:10),y=Math.sin(j);
    var r=(i%2?31:23)*k,z=(i%2?19:11)*Math.sin(sat(d/.55)*Math.PI);
    place(g,Math.cos(j)*r,y*r*.55-z,j*.14-.4+(i%2?1:-1)*k*1.8,.72+.16*(i%4));
    stamp(g,'rubble',-8,-8,17,16,rubble);g.restore();
  }
  for(var n=0;n<a.hits.length;n++){
    var h=a.hits[n],x=(h.end?h.end[0]:h.x)-a.x,b=(h.end?h.end[1]:h.y)-a.y;
    var len=Math.hypot(x,b)*(.63+.37*k);
    place(g,0,0,Math.atan2(b,x),1);
    g.scale(len/50,1);
    stamp(g,'crack'+a.big,-1,-6,52,12,fissure,a.big);
    g.restore();
    if(h.loss){
      var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      place(g,w.x*16+8-a.x,w.y*16+13-a.y,0,1);
      g.scale((4+h.loss*.16)/9,.2+.8*k);
      stamp(g,'drain',-10,-2,20,9,drain);
      g.restore();
    }
  }
  g.restore();
}});
M.solo.xiangyu={floor:1,delay:.03,span:.79,
  scene:function(g,p){
    var a=p.mountain;if(!a||a.cut||p.landed)return;
    var d=31-14*ramp(p.t/a.wind);
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x+s*d,a.y-19,a.x+s*10,a.y+7,-s*14,3,brass,gold);
  },
  draw:function(g,p,t){
    var a=p.mountain;if(!a||a.cut)return;
    place(g,a.x,a.y+6,0,1);g.scale(1,.54);
    for(var i=0;i<6;i++){
      g.rotate(Math.PI/3);
      place(g,out(t)*42,0,0,1);
      g.scale(1-t*.6,1);
      stamp(g,'echo',-6,-20,14,40,aftershock);g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,box=P.rect,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,stamp=P.stamps(true),sin=Math.sin,pi=Math.PI;
var ink='#21152b',clay='#ad4e30',wood='#602236',gold='#ffbc43',ivory='#fffbdc';
var pine='#084657',celadon='#24b298',aqua='#a8ffdb',leaf='#adff60',blue='#69d9ff';
var dyes=[leaf,blue,'#ff7060',gold],slots=[[-35,1],[35,1],[-7,-9],[7,1]];
function sprig(g,i){
  var col=dyes[i];
  stroke(g,0,1,0,-17,1,2,pine,ivory);
  for(var j=-1;j<=1;j+=2){
    stroke(g,0,0,9*j,-8,3*j,6,pine,col);
    if(i!==2)stroke(g,0,-4,j*(i===1?5:8),i===1?-17:-13,3*j,5,pine,col);
  }
  if(i===2){
    for(j=-1;j<=1;j++){
      oval(g,j*4,-11-Math.abs(j-1)*2,4,4,ink);
      oval(g,j*4,-11-Math.abs(j-1)*2,3.3,3.3,col);
      oval(g,j*4-1,-12-Math.abs(j-1)*2,1,1,ivory);
    }
  }else stroke(g,0,-4,1,-19,2,6,pine,col);
  if(i===3)for(j=0;j<6;j++)oval(g,4*sin(j*pi/3),-14+4*Math.cos(j*pi/3),2.6,3,gold);
}
function herb(g,i,x,y,z,r){
  place(g,x,y,r||0,z);stamp(g,'h'+i,-11,-22,22,24,sprig,i);g.restore();
}

function remedy(i){
  return function(g,a,w,v,front,spn,pose,step){
    var raised=!v.calmN&&(i===2?pose==='atk':i===1?pose==='hit':step);
    herb(g,i,i===3?-5:5,-1,raised?.52:.33,i===3?-.95:raised?.92:.45);
  };
}
var marks={atk:remedy(2),def:remedy(1),quick:remedy(3)};
function dose(c,events,i){
  var a=c.brew,id=events[i].ids||[],list=Object.create(null);
  a.n++;a.mark=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(id.indexOf(e.id)<0)continue;
    var u=c.V.vu[e.id];if(!u||u.gone||u.u.dead||u.u.veil||u.u.side!==c.u.side)continue;
    if(a.n===1&&e.t==='buff'&&marks[e.s])M.bestow(c,events,i,e.s,marks[e.s]);
    if(e.t==='cleanse'&&a.big)list[e.id]=blue;
    if(e.t==='heal'&&e.v>0&&!e.drain&&!list[e.id])list[e.id]=leaf;
  }
  a.gifts=list;
  if(Object.keys(list).length)c.sfx(a.n===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('leejema',big),{guest:'leejema',tier:big?5:4,own:1,
    motion:big?'약장 네 칸을 열어 네 사람에게 약 건네기':'약장에서 약을 꺼내 청자로 두 번 따르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.72:.43).castPose(celadon);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;

      var w=v.W/v.k||192,h=v.H/v.k||122,low=top+h-y>118,z=Math.min(low?1.21:.93,w/(big?202:142));
      var gap=(big?100:69)*z,ox=Math.max(left+gap,Math.min(left+w-gap,x));
      var a=M.bindCast(c,'brew',dose,{big:big,n:0,count:c.S.tempo.count,mark:v.gclk,
        side:c.u.side,sim:v.sim,z:z,ox:ox,oy:low?y+66*z:Math.max(top+28*z,y-51*z),gifts:{}});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('fourRemedies',{a:a,dur:c.e.dur+.99});
    },cancel:M.cancelCast
  });
});
function pot(g){
  for(var j=0;j<2;j++){
    g.strokeStyle=j?gold:ink;g.lineWidth=j?1.9:4.2;g.beginPath();g.arc(0,0,13,pi,pi*2);g.stroke();
  }
  poly(g,ink,[-9,-5,-16,-6,-21,-13,-15,-13,-7,-10]);
  poly(g,aqua,[-9,-7,-15,-8,-19,-12,-7,-9]);
  oval(g,0,0,13,10,ink);oval(g,0,-1,12,9,pine);oval(g,-1,-2,11,8,celadon);
  oval(g,0,-7,10,3,ink);oval(g,0,-8,9,2,gold);oval(g,0,-9,7,2,pine);oval(g,0,-11,2,2,ivory);
  stroke(g,-11,0,-2,-5,-4,3,aqua,ivory);
  stroke(g,-12,1,11,1,7,2,pine,gold);
  for(var i=-1;i<2;i++)stroke(g,i*5-2,1,i*5+2,-4,-2,3,pine,ivory);
}

function chest(g){
  box(g,-45,-21,90,43,ink);box(g,-44,-20,88,41,wood);
  for(var i=0;i<6;i++)for(var j=0;j<4;j++){
    var x=-35+14*i,y=-14+10*j;
    box(g,x-6.8,y-4.8,13.6,9.6,ink);box(g,x-6,y-4,12,8,clay);
    box(g,x-6,y-4,12,1,'#fc9d51');box(g,x-6,y+1,12,3,'#84322d');
    oval(g,x,y+.6,2.6,2.7,wood);oval(g,x,y,1.8,1.8,gold);oval(g,x-.4,y-.7,.8,.8,ivory);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-20,44,-21,49,-26,46,-18,0,-18]);
    poly(g,gold,[0,-21,40,-21,48,-25,44,-20,0,-19]);
    box(g,42,-19,1,40,gold);box(g,0,20,46,2,ink);box(g,0,20,45,1,gold);
    poly(g,ink,[32,21,45,21,45,25,40,25,38,23,32,23]);g.restore();
  }
}
function open(g,i,k,high){
  var x=slots[i][0],y=slots[i][1],col=dyes[i],h=k*7;
  place(g,x,y,0,1);
  box(g,-7,-5,14,11,ink);box(g,-6,-4,12,3+h,col);
  g.save();g.globalAlpha*=.37*k;
  poly(g,col,[-6,1,6,1,12,-high,-12,-high]);g.restore();
  herb(g,i,0,0,k*(high/19));
  box(g,-8,h-3,16,9,ink);box(g,-7,h-2,14,7,col);box(g,-6,h-1,12,5,wood);
  oval(g,0,h+1,2.4,2.4,gold);oval(g,0,h+1,1.4,1.4,ink);g.restore();
}
function shelf(g,n,u){
  stamp(g,'chest',-50,-27,100,53,chest);
  for(var j=0;j<n;j++)if(j<n-1||u>0)open(g,j,j<n-1?.79:u,j<n-1?14:21);
}

var build=[[11,5,6,-25],[7,10,8,-16],[9,7,6,-21],[6,5,10,-9]];
function person(g,i){
  var b=build[i],s=b[0],m=b[1],l=b[2],col=dyes[i],shade=['#377354','#345ea1','#a53149','#b15b32'][i];
  var skin='#ffc480',low=i===1?-13:-16;

  if(i%2)g.scale(-1,1);
  oval(g,0,-4,12,2.7,wood);
  g.lineWidth=2;g.strokeStyle=ink;g.fillStyle=shade;
  g.beginPath();g.moveTo(-3,-31);g.lineTo(-s,-28);g.quadraticCurveTo(-s-3,-23,-s-2,-13);
  g.lineTo(-m,-12);g.lineTo(-l-1,-5);g.quadraticCurveTo(1,-2,l+1,-5);
  g.lineTo(m,-13);g.lineTo(s+2,-11);g.lineTo(s+2,-21);g.lineTo(s,-27);
  g.lineTo(3,-31);g.closePath();g.stroke();g.fill();
  poly(g,col,[-3,-31,-s,-28,-s-2,-18,-m,-21,-l,-5,0,-6,3,-12,2,-6,l-1,-6,m,-16,s,-27,3,-31]);
  poly(g,ivory,[-4,-31,4,-22,6,-25,0,-31]);
  poly(g,ink,[4,-32,-5,-21,-4,-18,7,-29]);
  poly(g,ivory,[4,-31,-4,-21,-4,-19,6,-29]);
  poly(g,ink,[-m,low-1,m,low-2,m,low+1,-m,low+2]);
  poly(g,shade,[1,low,6,-5,3,-6,-1,low]);
  oval(g,1,low,1.8,1.8,gold);
  poly(g,shade,[-s,-26,-s+2,-21,-1,-15,-4,-11,-s-2,-15]);
  stroke(g,-s,-25,-5,-14,3,2.7,col,ivory);
  poly(g,shade,[s-2,-25,s+1,-20,12,-23,13,-17,7,-13,4,-16]);
  poly(g,col,[s-2,-24,s,-19,11,-22,11,-18,7,-16,6,-18]);
  stroke(g,11,-21,15,-23,1,4,skin,ivory);

  oval(g,0,-35,6,7,ink);
  oval(g,i<2?-1:-5,i<2?-42:-37,3,3,ink);
  if(i>=2){box(g,-9,-38,9,1,gold);oval(g,-9,-37.6,1.7,1.7,col);}
  oval(g,1,-34,4.6,5.2,skin);oval(g,2,-34,3.6,4,ivory);
  poly(g,ink,[-5,-34,-5,-40,3,-41,6,-36,2,-38,-2,-36,-4,-32]);
  if(i<2){
    box(g,-5,-39,10,1.5,col);
    poly(g,ink,[-3,-32,1,-30,5,-32,2,i?-28:-25,-2,-29]);
  }
  box(g,.4,-35,1.2,1.3,ink);box(g,4,-35,1.2,1.3,ink);
}
function people(g,n,q,hit){
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,u=i===n-1?q:1;
    var x=s*((i<2?56:83)+4*hit),y=(i<2?26:23)+9*(1-u)-2*hit;
    place(g,x,y,0,.78+.2*u+.06*hit);
    g.globalAlpha*=u*(.84+.16*hit);
    stamp(g,'p'+i,-16,-46,32,47,person,i);
    herb(g,i,-s*12,-21,.39,-s*.64);
    g.restore();
  }
}

function pour(g,last,q,calm){
  var k=calm?.64:sin(pi*q),angle=(last?.91:.67)*k,x=44+4*k,y=1-(last?10:6)*k;
  var dx=19*Math.cos(angle)+12*sin(angle),dy=19*sin(angle)-12*Math.cos(angle);
  oval(g,17,22,13,2.5,ink);
  poly(g,ink,[1,11,33,11,29,18,22,23,12,23,5,18]);
  poly(g,aqua,[3,12,31,12,27,18,22,21,12,21,6,17]);
  oval(g,17,12,16,4,ink);oval(g,17,12,14,3,ivory);oval(g,17,12,last?13:10,2,clay);
  stroke(g,x-dx,y+dy,17,13,6,8*k,clay,gold);
  stroke(g,x-dx,y+dy,17,13,7,3*k,gold,ivory);
  place(g,x,y,-angle,1);stamp(g,'pot',-22,-16,36,27,pot);g.restore();
  for(var i=-1;i<2;i++)stroke(g,17+i*5,11,14+i*6,-5-9*k,6,2,aqua,ivory);
}
function curl(g,clean){
  stroke(g,-10,-5,10,-2,7,4,pine,clean?blue:leaf);
  for(var s=-1;s<=1;s+=2)herb(g,clean?1:0,s*8,-2,.55,s*(clean?.95:.4));
}
X.kind('fourRemedies',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n||v.sim.result)return;
  var calm=v.calmN,d=v.gclk-a.mark,fin=a.n===a.count;
  var u=calm?1:out(d/.35),q=calm?.5:ramp(d/(a.big?.5:.79));
  var rise=calm?1:out((v.gclk-a.at)/.32),hit=fin&&!calm?sin(q*pi):0;
  g.save();if(fin)g.globalAlpha*=1-ramp((d-.45)/.49);
  place(g,a.ox,a.oy+6*(1-rise),0,a.z*(.67+.33*rise));
  if(a.big){
    people(g,a.n,u,hit);
    place(g,0,0,0,.94+.07*hit);shelf(g,a.n,u);g.restore();
  }else{
    place(g,-22,-2,0,.89);shelf(g,a.n,u);g.restore();pour(g,fin,q,calm);

    if(!calm&&d<.32){
      var hop=ramp(d/.32),lift=sin(pi*hop),sx=-22+slots[a.n-1][0]*.89;
      herb(g,a.n-1,sx+(43-sx)*hop,-6-14*lift,.84*lift,hop*pi);
    }
  }
  g.restore();
  var count=0;
  for(var id in a.gifts){
    var w=v.vu[id];if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
    var x=w.x*16+8,y=w.y*16+13,clean=a.gifts[id]===blue;
    var origin=a.big?slots[a.n-1]:[17,12];
    place(g,x,y,0,1);
    if(!calm)g.globalAlpha*=1-.78*q;
    if(!M.compactCast(v)&&count++<4){
      var dx=a.ox+origin[0]*a.z-x,dy=a.oy+origin[1]*a.z-y;
      stroke(g,dx,dy,0,0,(dx>0?-1:1)*(12+22*q),sin(q*pi)*(fin?7:4),clean?blue:celadon,ivory);
    }
    g.translate(0,-2*q);stamp(g,'c'+clean,-17,-16,34,20,curl,clean);g.restore();
  }
  g.restore();
}});

M.solo.leejema={floor:1,delay:.01,span:.82,
  scene:function(g,p){
    var a=p.brew;if(!a||a.cut||a.sim.result)return;

    for(var i=0;i<a.n;i++){
      var x=p.x+(i-(a.count-1)/2)*5;
      oval(g,x,p.y+7,2.5,1.9,ink);oval(g,x,p.y+7,1.8,1.3,a.big?dyes[i]:aqua);
    }
  },
  draw:function(g,p,t,v){
    var a=p.brew;if(!a||a.cut||a.n!==a.count||v.sim.result)return;
    place(g,a.ox,a.oy,0,a.z);
    var u=out(t/.57),k=sin(t*pi);
    for(var i=0;i<4;i++){
      var x=slots[i][0],y=slots[i][1],s=i%2?1:-1;
      var dx=s*(i<2?56:83)-x,dy=(i<2?26:23)+build[i][3]-y;
      var h=i<2?-18:20;
      stroke(g,x,y,x+u*dx,y+u*dy,h*s,7*k,dyes[i],ivory);
      herb(g,i,x+u*dx,y+u*dy+3,.58*k,s*.34);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,pi=Math.PI,stamp=P.stamps(true),rect=P.rect;
var ink='#171632',iron='#34496c',sky='#8cdfff',red='#b31336',fire='#ff5329',gold='#ffc74c',sun='#ffffe3';
function read(c,batch,i){
  var a=c.breach,main=(batch[i].ids||[])[0],seen=Object.create(null);
  a.mark=c.V.gclk;
  while(++i<batch.length){
    var e=batch[i];if(M.beatBoundary(e.t))break;
    M.wearEvent(c,batch,i,'def',brace);
    if(e.t!=='hit'||e.by!==a.id||e.v<=0||e.type==='reflect'||seen[e.id])continue;
    var u=c.V.vu[e.id];
    if(!u||u.u.side===c.u.side||u.u.veil||u.gone)continue;

    var w=seen[e.id]={id:e.id,x:u.x*16+8,y:u.y*16+8};
    a.hits.push(w);
    if(e.id===main){a.tx=w.x;a.ty=w.y;}
  }
  if(a.hits.length&&M.visibleCaster(c.V,a)){
    c.boom('soroCut').shake(a.big?.31:.2).stop(a.big?.07:.05);
    if(!c.calm)c.light((a.tx-8)/16,(a.ty-8)/16,a.big?39:29,sun,.46,.22);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('cheokjungyeong',big),{guest:'cheokjungyeong',own:1,tier:big?5:4,
    motion:big?'쌍칼로 창을 꺾고 갑옷 두르기':'창대 사이를 단칼에 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.86:.53).castPose(red).sfx('leap');
      var a=M.bindCast(c,'breach',read,{big:big,tx:c.cx*16+8,ty:c.cy*16+8,
        view:c.V,dir:c.dx<-.01?-1:1,dy:c.dy,hits:[],wind:c.e.dur});
      c.fx('brokenPikes',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:a.wind+.94});
    },cancel:M.cancelCast
  });
});

function shaft(g){
  poly(g,ink,[-2,-2,30,-2,30,2,-2,2,1,0]);
  poly(g,'#b47642',[-1,-1,30,-1,30,1,-1,1,2,0]);rect(g,3,-1,25,.7,gold);
}
function point(g){
  poly(g,ink,[-19,0,-9,-4,-6,-2,-1,-2,2,0,-2,2,-6,2,-9,4]);
  poly(g,sky,[-17,0,-9,-3,-6,0,-9,3]);poly(g,sun,[-17,0,-9,-3,-6,0]);
  poly(g,red,[-7,-2,-4,-2,4,-8,1,-3,7,-4,-4,2,-7,2]);rect(g,-7,-2,2,4,gold);
}
function forest(g,big,wind,d,small,calm){
  var n=small?4:big?10:8,k=calm?0:out(d/.46);
  g.save();g.globalAlpha*=1-ramp((d-.27)/.33);
  for(var i=0;i<n;i++){
    var ang=(i+.45)*2*pi/n,r=(big?43:39)+14*(1-wind),s=i%2?1:-1;
    place(g,Math.cos(ang)*r,Math.sin(ang)*r*.66,ang,small?.8:1);
    place(g,16*k,s*14*k,s*.72*k,1);stamp(g,'shaft',-3,-3,34,6,shaft);g.restore();
    place(g,7*k,-s*19*k,-s*3.4*k,1);stamp(g,'point',-20,-9,28,14,point);g.restore();
    g.restore();
  }
  g.restore();
}

function edge(g,hot){
  poly(g,ink,[4,-5,40,-4,54,-6,46,2,4,5]);
  poly(g,hot?gold:sky,[5,-4,40,-3,52,-5,45,1,5,4]);
  poly(g,hot?red:iron,[5,-3,47,-3,32,-1,5,0]);
  poly(g,sun,[5,1,42,-1,52,-5,45,1,5,4]);
  rect(g,-10,-2,15,4,ink);rect(g,-10,-1,15,2,red);
  oval(g,-12,0,4,4,ink);oval(g,-12,0,3,3,gold);oval(g,-12,0,1.6,1.6,ink);
  rect(g,3,-7,4,14,ink);rect(g,4,-6,2,12,gold);
  oval(g,0,0,4,4,ink);rect(g,-3,-3,5,6,iron);
  for(var i=-2;i<=2;i+=2)rect(g,-2,i,4,1,sun);
}
function general(g,big){
  var trim=big?gold:sky;
  poly(g,ink,[-13,-25,-22,-19,-27,-7,-17,-5,-14,-9,-12,2,11,2,15,-9,20,-6,27,-9,22,-19,12,-25]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,trim,[11,-24,21,-18,25,-9,17,-11,11,-17]);
    poly(g,iron,[11,-22,20,-17,23,-12,16,-13,11,-17]);
    for(var j=0;j<3;j++){
      var y=-16+j*5;
      poly(g,iron,[0,y,12,y-2,11,y+2,0,y+5]);rect(g,5,y,2,2,trim);
    }
    g.restore();
  }
  rect(g,-12,-2,24,3,red);rect(g,-3,-3,6,5,gold);
  poly(g,ink,[-13,-17,-11,-31,-6,-37,-1,-39,0,-46,2,-39,8,-35,11,-30,13,-17,7,-20,0,-13,-7,-20]);
  poly(g,iron,[-11,-22,-9,-31,-4,-36,0,-37,7,-34,10,-28,0,-30,-7,-28]);
  poly(g,trim,[-12,-26,-9,-30,0,-32,11,-30,13,-26,0,-29]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,sun,[2,-24,8,-26,7,-23,3,-22]);
    poly(g,iron,[8,-23,11,-25,12,-18,6,-17]);
    if(big)poly(g,gold,[4,-30,12,-34,18,-42,16,-33,10,-27]);
    g.restore();
  }
  poly(g,trim,[-2,-32,0,-40,2,-32,0,-24]);
}

function sweep(g,big,d,calm){
  var q=calm?1:out(d/.32),cool=calm?0:ramp((d-.3)/.44),r=(big?49:43)+4*q;
  var start=-2.32+cool*4.7,end=-1.32+5.19*q;
  g.save();g.scale(1,.64);g.globalAlpha*=1-cool;
  function band(w,c){

    g.beginPath();
    for(var i=0;i<=88;i++){
      var t=i<=44?i/44:(88-i)/44,angle=start+(end-start)*t;
      var radius=r+(i<=44?.48:-.72)*w*Math.sin(t*t*pi*.86);
      g.lineTo(Math.cos(angle)*radius,Math.sin(angle)*radius);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  band(17,big?gold:sky);band(13,sun);band(9,ink);
  if(!calm){
    g.rotate(end);
    poly(g,sun,[r-8,-4,r+7,-3,r+15,1,r+5,4,r-5,22,r-3,4,r-16,-2]);
  }
  g.restore();
}

function rush(g,a,wind,d,struck,calm){
  var b=a.big,advance=calm?0:out(d/.49),run=calm?0:wind-1;

  var x=b?-56*(1-ramp((wind-.36)/.64))+36*advance:-17+run*34+54*advance;
  var y=(b?-14:-8)+run*6+a.dy*(run*15+advance*17);
  var chop=calm||struck?1:ramp((wind-.46)/.56);
  place(g,x,y,0,(b?1.07:.78)*(1+.24*run));g.globalAlpha*=1-ramp((d-.15)/.36);
  var lift=calm?0:7*wind-13*advance;
  stroke(g,-1,-39,-44,-27+lift,11,16,red,fire);
  stroke(g,-1,-40,-36,-37+lift,-9,9,red,gold);
  stamp(g,b?'horns':'helm',-28,-47,56,50,general,b);
  for(var s=b?-1:1;s<=1;s+=2){
    var rot=b?-.85+3.27*chop+.39*advance:-1.72+2.09*chop+.57*advance;
    place(g,s*(b?21:12),b?-7:0,0,1);g.scale(s,1);g.rotate(rot);
    stamp(g,b?'hot':'cold',-17,-8,72,16,edge,b);g.restore();
  }
  g.restore();
}
function plate(g,big){
  poly(g,ink,[-6,-4,5,-7,7,0,5,6,-5,9,-3,2]);
  poly(g,iron,[-5,-3,4,-6,6,0,4,5,-3,7,-2,2]);
  for(var j=0;j<3;j++)stroke(g,-4,j*4-2,6,j*4-5,0,3,big?gold:sky,sun);
}
function brace(g,a,w,v,front,name,pose){
  if(!front||a.cut)return;
  var hit=!v.calmN&&pose==='hit',k=v.calmN?0:1-ramp((v.gclk-a.mark-.19)/.4);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(4+12*k)+(hit?2:0),hit?-6:-4,hit?-.23:0,(hit?.52:.36)+.46*k);g.scale(s,1);
    stamp(g,a.big?'gold':'steel',-7,-8,15,18,plate,a.big);g.restore();
  }
}
X.kind('brokenPikes',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var calm=v.calmN,b=a.big,struck=a.mark!=null,d=struck?v.gclk-a.mark:0;
  var wind=calm||struck?1:ramp((v.gclk-a.at)/a.wind);
  if(struck&&!a.hits.length||d>.74)return;
  place(g,a.tx,a.ty-4,0,1);g.scale(a.dir,1);
  if(d<.6)forest(g,b,wind,d,M.compactCast(v),calm);
  if(struck)sweep(g,b,d,calm);
  if(d<.51)rush(g,a,wind,d,struck,calm);
  g.restore();
  if(!struck||d>.29)return;
  for(var j=0;j<a.hits.length;j++){
    var h=a.hits[j],size=1-ramp(d/.29);
    place(g,h.x,h.y,0,size);
    stroke(g,-10,6,10,-6,0,6,red,sun);
    if(b)stroke(g,-10,-6,10,6,0,6,fire,gold);
    g.restore();
  }
}});
M.solo.cheokjungyeong={floor:1,delay:.02,span:.85,
  scene:function(g,p){
    var a=p.breach;if(!a||p.landed||!M.visibleCaster(a.view,a))return;
    stroke(g,p.x,p.y+7,a.tx,a.ty+6,5,4,iron,sky);
  },
  draw:function(g,p,t,v){
    var a=p.breach;if(!a||!a.hits.length||!M.visibleCaster(v,a))return;
    var k=1-ramp((t-.41)/.59);
    place(g,a.tx,a.ty,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,s*.62,1);
      stroke(g,-60,0,60,0,0,13*k,red,gold);
      stroke(g,-51,0,51,0,0,7*k,ink,sun);g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var stamp=P.stamps(true),sin=Math.sin,pi=Math.PI;
var ink='#241334',ruby='#ab125a',rose='#ff327b',pink='#ff99c1',pearl='#fff7ed';
var brass='#a14b25',gold='#ffba46',sun='#fff7a2',slate='#474467',stone='#9d99bd',white='#e5edff';
function read(c,events,i){
  var a=c.gaze,shot=a.shots[a.shots.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      shot.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+7});
    if(a.end==null)continue;
    if(e.t==='wiHold'&&e.by===a.id&&w.u._wHoldT>c.V.sim.t){
      var j=i+1;
      while(j<events.length&&(events[j].t!=='wiHold'||events[j].id!==e.id))j++;
      if(j===events.length)a.held.push({id:e.id,end:w.u._wHoldT,lag:delay(a,w)});
    }
    if(e.t==='status'&&e.s==='mark'&&M.activeStatus(c,w,events,i,a.power)){
      M.clasp(c,w,'st','mark',seam);
      a.marks.push({id:e.id,lag:delay(a,w)});
    }
  }
  if(!shot.hits.length)return;
  if(a.end!=null)c.boom('freeze').shake(a.big?.21:.12).stop(a.big?.049:.032);
  else if(a.shots.length%3===1)c.sfx('arrow');
}

function delay(a,w){
  return .22*sat(Math.hypot(w.x*16+8-a.x,w.y*16+8-a.y)/a.len);
}
function shoot(c,last){
  var a=c.gaze,t=c.V.gclk;
  a.shots.push({at:t,hits:[]});
  if(last)a.end=t;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('medusa',big),{guest:'medusa',tier:big?5:4,own:1,
    motion:big?'금빛 화살 일곱 발로 묶기':'하트 보석으로 빛 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.05:.77).castPose(big?gold:pink).sfx('runeTick');
      var o=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||o;
      var dx=last[0]-o[0],dy=last[1]-o[1];
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'gaze',read,{big:big,power:mark.p,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),len:16*Math.hypot(dx,dy),wind:c.e.dur,shots:[],held:[],marks:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('gazeLight',{a:a,dur:a.wind+.68});
        c.fx('gazeStone',{a:a,dur:a.wind+1.24});
      }
    },
    pulse:function(c){shoot(c,false);},beat:function(c,i,last){shoot(c,last);},
    cancel:M.cancelCast
  });
});

function jewel(g,x,y,r,z){
  place(g,x,y,r,z);stamp(g,'gem',-15,-11,30,26,facet);g.restore();
}
function facet(g){
  poly(g,ink,[0,-6,5,-10,10,-9,14,-4,13,2,0,14,-13,2,-14,-4,-10,-9,-5,-10]);
  poly(g,ruby,[0,-4,6,-9,11,-7,13,0,0,12,-12,1,-12,-5,-7,-9]);
  poly(g,rose,[-12,0,-7,-8,0,-4,6,-8,12,0,0,7]);
  poly(g,pink,[-12,0,-11,-6,-7,-8,0,-4,-6,-4]);
  poly(g,pearl,[-10,-4,-7,-8,-3,-6,-7,-5,-10,0]);
  poly(g,pink,[0,12,5,0,12,0]);
  poly(g,pearl,[0,-4,6,-8,10,-6,5,-6]);
}

function coil(g,big){
  var dark=big?brass:ruby,light=big?gold:rose,rim=big?sun:pink;
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(9,-49,39,-36,61,-15);
  g.bezierCurveTo(81,3,89,6,100,0);g.bezierCurveTo(82,19,58,-5,42,-14);
  g.quadraticCurveTo(16,-32,0,0);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(2,-4);g.bezierCurveTo(12,-44,37,-36,60,-14);
  g.bezierCurveTo(79,3,89,6,98,2);g.bezierCurveTo(79,15,56,-9,41,-16);
  g.quadraticCurveTo(18,-32,2,-4);g.fillStyle=dark;g.fill();
  stroke(g,2,-4,61,-14,-42,6,light,pearl);
  stroke(g,46,-18,98,1,13,4,rim,pearl);
  for(var i=0;i<6;i++){
    var x=11+i*7.5;
    place(g,x,-27+.019*(x-28)*(x-28),Math.atan(.038*(x-28)),1);
    poly(g,light,[-4,0,0,-4,6,0,1,4]);poly(g,rim,[-3,0,0,-3,5,0]);
    g.restore();
  }
}
function wave(g,a,t,small){
  if(t<0||t>.58)return;
  var k=out(t/.31),shrink=1-ramp((t-.22)/.36),x=Math.min(10,a.len*.4);
  for(var s=-1;s<=1;s+=2){
    place(g,x,0,0,1);g.globalAlpha*=shrink;
    g.scale((a.len-x)/100,s*(a.big?1.12:.89)*(.46+.65*k)*(.35+.65*shrink));
    stamp(g,'coil'+a.big,-1,-38,102,50,coil,a.big);
    g.restore();
  }
  if(!small)for(var i=0;i<4;i++){
    var f=(t-i*.055)/.34;
    if(f<0||f>1)continue;
    jewel(g,x+(a.len-x)*out(f),0,-pi/2,.75*sin(pi*f));
  }
}
function beam(g,a,u,t,small){
  var d=out(t/.37),x=Math.min(a.len,16),w=1-ramp(t/.39);
  if(t>=0){
    stroke(g,x,0,a.len,0,0,12*w,ruby,pink);
    stroke(g,x,0,a.len,0,0,5*w,pink,pearl);
    for(var s=-1;s<=1;s+=2){
      stroke(g,x,s*3,a.len,0,s*(3+d*30),5*w,rose,pearl);
      if(!small)stroke(g,x,s*4,a.len,0,-s*(22-d*14),3*w,pink,pearl);
    }
    B.spark(g,a.len,0,9*w,pearl,1);
  }
  jewel(g,x-5*d,0,-a.angle,(.72+u*.93)*(1-.53*d));
}
function arm(g,small){
  poly(g,ink,[-3,0,5,0,4,12,-3,24,-4,29,0,35,-9,32,-11,26,-6,13]);
  poly(g,brass,[-2,0,4,0,3,12,-5,24,-5,30,-1,34,-8,31,-9,25,-4,14]);
  poly(g,gold,[0,0,4,0,3,12,-6,25,-9,25,-3,12]);
  poly(g,sun,[3,2,4,10,-6,25,1,10]);
  poly(g,rose,[-8,25,-1,28,-6,28,-2,33,-8,30]);
  if(!small)poly(g,pink,[-2,12,9,7,2,18,2,14,-6,22]);
}
function arrow(g){
  poly(g,ink,[0,0,-13,-6,-11,-2,-26,-2,-33,-5,-30,0,-33,5,-26,2,-11,2,-13,6]);
  poly(g,gold,[-1,0,-12,-5,-9,-1,-27,-1,-27,1,-9,1,-12,5]);
  poly(g,pearl,[-1,0,-11,-4,-9,-1,-26,0]);
  poly(g,rose,[-22,0,-31,-4,-29,0,-31,4]);
}

function bow(g,a,t,v,small){
  var n=a.shots.length,age=n?v.gclk-a.shots[n-1].at:0;
  var recoil=v.calmN?0:n?1-out(age/.08):0;
  var x=Math.min(16,a.len),shut=ramp(t/.49),pull=15-9*recoil-9*shut;
  for(var s=-1;s<=1;s+=2){
    place(g,x-3*recoil,0,s*shut*.49,1.27-.7*shut);g.scale(1,s);
    stroke(g,-pull,0,-7,32,0,1.9,rose,pearl);
    stamp(g,'arm'+small,-12,-1,23,37,arm,small);
    g.restore();
  }
  jewel(g,x-3*recoil,0,-a.angle,.71);
  if(!n)return;
  for(var i=Math.max(0,n-(small?1:4));i<n;i++){
    var f=v.calmN?.52:sat((v.gclk-a.shots[i].at)/.23);
    if(f===1)continue;
    var z=out(f),y=(i%2?-1:1)*(i===6?0:7+5*(i%3))*Math.sin(f*Math.PI);
    var tail=Math.min(a.len,i===6?39:29),tip=tail+(a.len-tail)*z;
    place(g,tip,y,0,i===6?1.46:.96);
    g.globalAlpha*=1-ramp((f-.58)/.42);
    if(!small)stroke(g,-tip+x,-y,0,0,y,3,rose,pearl);
    stamp(g,'arrow',-34,-7,35,14,arrow);
    g.restore();
  }
}
X.kind('gazeLight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result||!a.len)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v);
  var d=v.calmN&&t>=0?.17:t,u=v.calmN?.8:sat((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y-2,a.angle,1);
  wave(g,a,d,small);
  g.globalAlpha*=1-ramp((t-.24)/.35);
  if(a.big)bow(g,a,d,v,small);else beam(g,a,u,d,small);
  g.restore();
  if(!a.shots.length||v.calmN)return;
  var b=a.shots[a.shots.length-1],fade=1-ramp((v.gclk-b.at)/.16);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    B.spark(g,h.x,h.y+(a.shots.length%2?3:-3),5*fade,a.big?sun:pearl,fade);
  }
}});
function target(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
function marked(v,a,m){
  var w=target(v,m.id);
  return w&&w.seam&&w.seam.a===a&&M.worn(v,w,'seam')?w:null;
}

function marble(g,side){
  var lit=side<0,h=-31+(Math.abs(side)-2)*(lit?3:-1);
  poly(g,ink,[0,-31,4,h,6,h+4,5,-22,9,-20,9,-14,7,-6,9,-3,9,2,0,2]);
  poly(g,slate,[0,-30,4,h+1,5,h+4,4,-21,8,-19,6,-5,8,-3,8,1,0,1]);
  poly(g,lit?white:stone,[0,-30,4,h+1,5,h+4,4,-22,0,-21]);
  poly(g,lit?stone:slate,[0,-27,5,h+4,3,-23,0,-22]);
  poly(g,lit?stone:'#767294',[0,-22,8,-19,5,-13,6,-5,0,-4]);
  poly(g,lit?white:stone,[0,-21,4,-22,8,-19,5,-19,lit?3:5,-9,3,-18,0,-19]);
  poly(g,slate,[0,-10,3,-15,2,-12,5,-13,1,-9,2,-5]);
  poly(g,ink,[0,-4,6,-6,9,-3,9,2,0,2]);
  poly(g,lit?stone:slate,[0,-3,6,-5,8,-3,8,0,0,1]);
  poly(g,lit?white:stone,[0,-3,6,-5,8,-3,2,-2]);
}
function vein(g,big){
  poly(g,ink,[-1,0,-1,-7,-6,-13,0,-21,0,-27,3,-21,-1,-15,6,-19,4,-16,-2,-12,2,-7]);
  poly(g,big?gold:rose,[-1,0,0,-7,-5,-13,1,-21,0,-27,2,-21,-3,-13,1,-7]);
  poly(g,big?sun:pearl,[-1,0,0,-7,-4,-13,2,-21,-3,-13,5,-17,-2,-12,1,-7]);
}
function shard(g){
  poly(g,ink,[0,5,-4,1,-2,-5,3,-2,3,1]);
  poly(g,stone,[0,4,-3,1,-2,-4,2,-2,2,1]);
  poly(g,white,[0,3,-3,1,-2,-4,0,-2]);
}
function rise(t,big){
  return .16+(big?1.02:.81)*out(t/.15)*(1-ramp((t-.41)/.34));
}
X.kind('gazeStone',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.end==null||v.sim.result)return;
  var t=v.gclk-a.end,small=M.compact(v),i,w,d;
  g.save();g.globalAlpha*=1-ramp((t-.87)/.31);
  for(i=0;i<a.held.length;i++){
    var h=a.held[i];w=target(v,h.id);
    if(!w||w.u._wHoldT!==h.end||h.end<=v.sim.t)continue;
    d=v.calmN?.56:t-h.lag;
    var split=v.calmN?0:sin(pi*ramp((d-.38)/.36));
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,s*split*3,0,s*split*.18,1);g.scale(s,rise(d,a.big));
      var side=s*(1+i%3);
      stamp(g,'marble'+side,-1,-35,11,38,marble,side);g.restore();
      if(small||d<.39||d>.85)continue;
      var k=(d-.39)/.46;
      place(g,s*(4+k*11),-16+22*k-16*sin(k*pi),k*s*4,(1-k)*.95);
      stamp(g,'chip',-5,-6,9,12,shard);g.restore();
    }
    g.restore();
  }
  for(i=0;i<a.marks.length;i++){
    var m=a.marks[i];w=marked(v,a,m);if(!w)continue;
    d=v.calmN?.56:t-m.lag;
    var z=rise(d,a.big)*(.12+.88*ramp((d-.18)/.19));
    place(g,w.x*16+8,w.y*16+15,0,1);
    g.scale(i%2?-1:1,z);stamp(g,'vein'+a.big,-7,-28,14,29,vein,a.big);
    if(!small)B.spark(g,-3,-13,6*sin(pi*sat((d-.18)/.35)),pearl,1);
    g.restore();
  }
  g.restore();
}});

function seam(g,a,w,v){
  if(a.cut||v.sim.result||v.gclk-a.end<.91)return;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,4,0,.21,.32+.34*hit);
  stamp(g,'vein'+a.big,-7,-28,14,29,vein,a.big);
  jewel(g,-1,-6,0,.65);g.restore();
}
function clasp(g){
  poly(g,ink,[0,-2,9,-7,6,-2,7,6,-2,12,0,5]);
  poly(g,gold,[0,0,7,-5,4,-2,6,5,0,10,2,5]);
  poly(g,sun,[4,-2,6,5,0,10,4,5]);
}

M.solo.medusa={floor:0,delay:.08,span:.93,
  scene:function(g,p){
    var a=p.gaze;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)
      stroke(g,6,0,a.len,0,s*(9+7*(1-p.h)),2,a.big?brass:ruby,a.big?sun:pink);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.gaze;if(!a||a.cut||a.end==null||v.sim.result)return;
    for(var i=0;i<a.marks.length;i++){
      var w=marked(v,a,a.marks[i]);if(!w)continue;
      var k=out((t-a.marks[i].lag)*2.1),turn=ramp((t-.51)*2);
      place(g,w.x*16+8,w.y*16+14,turn*.68,.69);
      for(var s=-1;s<=1;s+=2){
        place(g,s*(1-k)*6,0,0,1);g.scale(s,1);
        stamp(g,'clasp',-3,-8,13,21,clasp);
        g.restore();
      }
      jewel(g,0,5,0,.32*k);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var ink='#15132e',blue='#26557f',ice='#6ee8ff',pine='#075141',jade='#0bc689',mint='#a7ffb9';
var rust='#923022',red='#fb5126',gold='#ffb422',sun='#fffa9c',white='#fffff4',pi=Math.PI,stamp=P.stamps(true);

function read(c,events,i){
  var a=c.fold,tap=a.taps[a.taps.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      a.target=tap.id=e.id;
      tap.x=w.x*16+8;tap.y=w.y*16+8;
      tap.angle=Math.atan2(tap.y-(c.v.y*16+8),tap.x-(c.v.x*16+8));
    }
    if(!tap.last||tap.id!==e.id)continue;
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)tap.loss=-e.v;
    if(e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))tap.end=[e.x*16+8,e.y*16+8];
  }
  if(!tap.id)return;
  if(tap.last){
    a.rock=tap;
    c.boom('quakeHit').shake(a.big?.32:.19).stop(a.big?.07:.045)
      .light((tap.x-8)/16,(tap.y-8)/16,34,gold,.61,.37);
  }else c.sfx(tap.i?'swoosh':'slash');
}
function strike(c,i,last){
  c.fold.taps.push({at:c.V.gclk,i:i,last:last,loss:0});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('wusong',big),{guest:'wusong',tier:big?5:4,own:1,
    motion:big?'양쪽에서 네 번 치고 금빛 바위로 밀기':'가위와 종이 뒤에 바위 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.15:.82).castPose(big?gold:mint).sfx('charge');
      var b=c.S.beats,t=c.S.tempo,plan=[];
      for(var i=0;i<b.length;i++)for(var j=0;j<(t.pieces?t.pieces[i]:1);j++){
        var part=t.pieces&&D.ultPart({tempo:t,at:b,bi:i,sub:j});
        plan.push({i:i,at:part?part.at:b[i],side:big&&!j?-1:1});
      }
      var a=M.bindCast(c,'fold',read,{big:big,plan:plan,taps:[],x:c.cx*16+8,y:c.cy*16+8});
      c.who(false,function(x,y,n,w){a.target=w.id;},1);
      c.fx('foldStrike',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.e.dur+.94});
      c.fx('foldFault',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.e.dur+1});
    },
    beat:strike,pulse:function(c,e){strike(c,e.i,false);},cancel:M.cancelCast
  });
});

function blade(g,small){
  poly(g,ink,[-12,-7,3,-4,29,0,2,3,-12,-2]);
  poly(g,blue,[-11,-6,3,-3,26,0,2,1,-11,-3]);
  poly(g,ice,[2,-3,26,0,3,0]);poly(g,white,[3,0,26,0,3,1.7]);
  B.ring(g,-13,-6,5.4,4.8,ink,1);B.ring(g,-13,-6,5.4,2.8,red,1);
  if(!small)stroke(g,-18,-7,-10,-10,-3,1.6,gold,sun);
}
function shears(g,u,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.52-.55*u),1);g.scale(1,s);
    stamp(g,small?'short':'blade',-22,-15,52,20,blade,small);g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);oval(g,-.8,-.9,1.4,1.4,white);
}

function paper(g,u,small){
  var h=6+10*u;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    poly(g,ink,[4,0,-31,-h,-23,-3,-26,0]);
    poly(g,white,[1,0,-28,-h+2,-20,-3]);
    poly(g,mint,[0,0,-21,-3,-24,0]);
    poly(g,jade,[-25,-h+2,-20,-3,-13,-2]);
    if(!small)poly(g,pine,[-21,-3,-17,-6,-9,-4]);
    g.restore();
  }
  poly(g,gold,[-24,0,-17,-2,1,0,-17,2]);
}
function flight(g,plan,x,y,angle,u,t,big,small){
  var s=plan.side,blade=!plan.i,pass=out(t/.18);
  place(g,x,y-4,angle+(big?s*(blade?.72:-.52):blade?-.25:.15),big?1:1.15);
  var z=blade?-12:-1,d=23*(1-u);
  g.translate(z-d+pass*(blade?9:32),s*d*.4);
  if(t>=0)g.globalAlpha*=1-ramp(t/(big?.125:.18));
  if(blade)shears(g,u,small);
  else {
    for(var j=-1;j<=1;j+=2)stroke(g,-48,j*2,-21,j*7,j*7,3,jade,mint);
    paper(g,u,small);
  }
  g.restore();
}

function fist(g,big){
  var dark=big?rust:pine,hot=big?gold:jade,pale=big?sun:mint;
  poly(g,ink,[-26,-9,-15,-11,-9,-15,5,-17,10,-12,10,12,0,16,-14,10,-26,9]);
  poly(g,dark,[-24,-7,-15,-9,-8,-13,5,-15,6,11,0,14,-16,8,-24,7]);
  poly(g,hot,[-17,-9,-7,-13,4,-15,-2,2,-13,6]);
  poly(g,pale,[-16,-9,-8,-13,4,-15,-7,-10]);
  for(var i=0;i<4;i++){
    place(g,9-i*(i-1)*.65,-12+8*i,0,1-i*.045);
    poly(g,ink,[-9,-3,3,-6,8,-3,9,3,5,6,-7,5,-10,1]);
    poly(g,dark,[-8,-2,3,-4,6,-2,7,2,4,4,-6,3]);
    poly(g,hot,[-8,-2,3,-4,6,-2,4,2,-6,2]);
    poly(g,pale,[-8,-2,3,-4,6,-2,5,0,2,-2]);
    poly(g,white,[3,-4,6,-2,5,0,4,-2]);
    g.restore();
  }
  poly(g,ink,[-16,5,-9,3,-5,4,1,0,6,2,8,7,0,16,-7,16,-16,10]);
  poly(g,hot,[-15,7,-10,5,-5,6,1,2,5,3,6,7,-2,14,-7,14]);
  poly(g,pale,[-5,6,1,2,5,3,6,7,3,7,0,5]);
  for(i=0;i<2;i++){
    place(g,-22+i*5,0,0,1);
    poly(g,ink,[-5,-10,2,-12,6,11,0,11]);
    poly(g,white,[-3,-9,1,-10,4,9,1,9]);
    poly(g,ice,[-1,1,3,4,4,9,1,9]);g.restore();
  }
}

function shard(g,key){
  var big=key>1;
  poly(g,ink,[-9,-13,-4,-17,6,-16,9,-13,0,1]);
  poly(g,big?rust:pine,[-8,-12,-4,-16,5,-15,8,-12,0,-1]);
  poly(g,big?gold:jade,[-8,-12,-4,-16,5,-15,4,-11,0,-5]);
  poly(g,big?sun:mint,[-8,-12,-4,-16,5,-15,-2,-13]);
  if(!(key%2))poly(g,white,[0,-2,1,-8,5,-12,2,-8]);
}
function stone(g,v,a,x,y,angle,u,t){
  var big=a.big,small=M.compact(v),h=a.rock,calm=v.calmN;
  var age=Math.max(t,0),q=calm?(t<0?0:.64):out((t-.055)/.5);
  var d=calm?0:1-ramp((u-.44)/.56),z=(big?1.39:1.16)*(.58+.42*out(u*1.8))*(1-(big?.27:.13)*d);
  if(t>=0){
    g.globalAlpha*=1-ramp((age-.3)/.45);
    if(h.end){
      var w=v.vu[h.id],live=w&&!w.gone&&!w.u.veil&&!w.u.dead&&age<.23;
      x=live?w.x*16+8:h.end[0];y=live?w.y*16+8:h.end[1];
    }
  }
  var side=Math.cos(angle)<-.01?-1:1,key=(big?2:0)+(+small);
  place(g,x,y-4,big?angle:pi/2-side*.69,z);g.scale(1,side);
  g.translate(-3-(big?19:12)*d,0);

  if(!small&&q<.74)for(var s=-1;s<=1;s+=2){
    stroke(g,-52,7*s,7,16*s,21*s,8,big?red:pine,big?gold:mint);
    stroke(g,-43,14*s,5,13*s,13*s,3,big?gold:jade,white);
  }
  for(var i=0;i<6;i++){
    var sign=i%2?1:-1;
    place(g,0,0,i*pi/3+d*.85+q*.38,1);
    g.translate(0,-(q*(i%2?29:39)+d*6));g.rotate((q-d*.3)*sign*1.35);
    g.scale(1-q*.48,1-q*.48);
    stamp(g,'rock'+key,-10,-18,20,20,shard,key);g.restore();
  }
  if(q<.82){
    place(g,0,0,.45,1-q);
    poly(g,ink,[0,-10,6,-1,0,10,-6,1]);
    poly(g,big?sun:mint,[0,-8,5,-1,0,8,-4,1]);
    poly(g,big?gold:jade,[0,-8,5,-1,0,8]);poly(g,white,[0,-8,0,1,-4,1]);g.restore();
  }
  if(age<.3){
    var pull=calm?0:ramp((age-.08)/.22);
    place(g,-19-6*d-13*pull,0,-.19*d,1);
    g.globalAlpha*=1-ramp((age-.125)/.175);
    stamp(g,big?'gold':'jade',-28,-19,48,38,fist,big);g.restore();
  }
  if(t>=0&&age<.23)B.spark(g,0,0,10+q*17,sun,1-age/.23);
  g.restore();
}
X.kind('foldStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var n=a.taps.length,plan=a.plan[n],small=M.compact(v),i,h,t;

  for(i=Math.max(0,n-2);i<n;i++){
    h=a.taps[i];if(!h.id||h.last)continue;
    t=v.gclk-h.at;if(t>=.2)continue;
    if(!v.calmN&&i===n-1)flight(g,a.plan[i],h.x,h.y,h.angle,1,t,a.big,small);
    place(g,h.x,h.y-4,h.angle+(a.big?a.plan[i].side*(h.i?-.52:.72):h.i?.15:-.25),1);
    g.globalAlpha*=1-ramp(t/.2);
    stroke(g,-12,0,31,0,0,5,h.i?jade:ice,white);
    B.spark(g,0,0,8,white,1);g.restore();
  }
  g.save();
  if(plan){
    var w=v.vu[a.target],o=M.visibleCaster(v,a);
    if(o&&(!a.target||w&&!w.gone&&!w.u.dead&&!w.u.veil)){
      var x=w?w.x*16+8:a.x,y=w?w.y*16+8:a.y,r=Math.atan2(y-o.y*16-8,x-o.x*16-8);
      var prev=n?a.plan[n-1].at:0,u=v.calmN?.53:sat((v.gclk-a.at-prev)/(plan.at-prev));
      g.globalAlpha*=ramp(u*3);
      if(plan.i<2)flight(g,plan,x,y,r,u,-1,a.big,small);
      else stone(g,v,a,x,y,r,u,-1);
    }
  }else if(a.rock){
    h=a.rock;stone(g,v,a,h.x,h.y,h.angle,1,v.gclk-h.at);
  }
  g.restore();
  h=a.rock;
  if(h&&h.loss){
    var victim=v.vu[h.id],k=v.calmN?.8:out((v.gclk-h.at)/.33);
    if(victim&&!victim.gone&&!victim.u.dead&&!victim.u.veil){
      place(g,victim.x*16+8,victim.y*16+17+4*k,0,1);
      g.globalAlpha*=1-ramp((v.gclk-h.at-.43)/.47);
      var d=4+h.loss*.14;
      poly(g,ink,[-d,-4,0,-1,d,-4,0,6]);poly(g,red,[-d+1,-3,0,0,d-1,-3,0,4]);
      poly(g,sun,[-d+2,-2,0,0,d-2,-2,0,1]);g.restore();
    }
  }
}});

function shock(g,big){
  for(var i=0;i<9;i++){
    place(g,0,0,i*pi*2/9,i%2?.69:1);
    poly(g,big?red:pine,[-4,-16,66,-3,-4,15]);
    poly(g,big?gold:jade,[-4,-11,60,-3,-4,12]);
    poly(g,big?sun:mint,[-4,-7,49,-2,-4,7]);
    poly(g,white,[0,-4,36,-2,0,6]);g.restore();
  }
}
function fault(g,col){
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    poly(g,ink,[0,0,10,-5,16,-3,29,-7,18,1,11,0,7,4]);
    poly(g,col,[0,0,11,-4,16,-2,27,-6,17,-1,11,-2]);
  }
}
X.kind('foldFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,h=a.rock;if(a.cut||!h||v.sim.result)return;
  var t=v.gclk-h.at,k=v.calmN?.8:out(t/.33),col=a.big?gold:jade;
  var x=h.end?h.end[0]:h.x,y=h.end?h.end[1]:h.y;
  if(!v.calmN&&t<.45){
    var b=out(t/.23);
    place(g,h.x,h.y+1,.06,(a.big?1.14:.93)*(.4+.6*b));
    g.scale(1,a.big?.61:.73);g.globalAlpha*=(M.compact(v)?.49:.93)*(1-ramp((t-.09)/.36));
    stamp(g,a.big?'blast':'crash',-68,-68,136,136,shock,a.big);g.restore();
  }
  g.save();g.globalAlpha*=1-ramp((t-.43)/.47);
  if(h.end)for(var s=-1;s<=1;s+=2)
    stroke(g,h.x,h.y+5,x,y+5,s*16,5,ink,col);
  place(g,x,y+5,0,.2+.8*k);g.scale(1,.61);
  stamp(g,a.big?'fault':'cracks',-31,-31,62,62,fault,col);
  g.restore();
  g.restore();
}});
function chip(g){
  poly(g,rust,[-10,0,1,-6,7,0,0,5]);poly(g,gold,[-9,0,1,-5,6,0]);
  poly(g,sun,[1,-5,6,0,2,0]);
}
M.solo.wusong={floor:1,delay:.04,span:.76,
  scene:function(g,p){
    var a=p.fold;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y-3,p.a,1);
    for(var s=-1;s<=1;s+=2){
      var y=s*(12+7*p.pulse);
      stroke(g,-17,0,p.len+7,y/2,y*2,3,p.aw?red:pine,p.aw?gold:mint);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.fold,h=a&&a.rock;if(!h||a.cut||v.sim.result)return;
    var x=h.end?h.end[0]:h.x,y=h.end?h.end[1]:h.y;
    place(g,x,y+4,0,1);g.scale(1,.65);
    for(var i=0;i<6;i++){
      g.rotate(pi/3);
      var u=out(t*1.6-.09*(i%3)),d=13+28*u;
      place(g,d,0,.6*(1-u),1);
      stamp(g,'chip',-11,-7,19,13,chip);g.restore();
      if(i%2)stroke(g,d,-22,d,22,-13,5*(1-t),red,sun);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,cos=Math.cos,sin=Math.sin;
var ink='#1d1329',coal='#4d2436',red='#cc1e25',fire='#ff6412',gold='#ffbe1d',sun='#fffbc4';
var steel='#146273',ice='#72ffec';
function read(c,events,i){
  var a=c.wax,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id],hit;
  var n=a.steps++;
  a.tid=id;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='leap'&&e.back&&e.id===a.id)a.back=[e.x*16+8,e.y*16+8];
    if(e.id!==id||!w||w.u.veil||w.gone)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&!hit){
      hit={id:id,x:w.x*16+8,y:w.y*16+8,n:n,at:v.gclk};
      a.hits.push(hit);
    }
    if(e.t==='status'&&e.s==='burn')a.burn=w.u.st.burn;
  }
  if(!hit)return;
  if(a.mark!=null){
    a.end=hit;
    c.boom(a.big?'quakeHit':'boom').shake(a.big?.32:.18).stop(a.big?.067:.04);
    c.light(w.x,w.y,a.big?39:27,fire,.6,.33);
  }else if(n%2===0)c.sfx('fire');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('icarus',big),{tier:big?5:4,guest:'icarus',own:1,
    motion:big?'불씨 넷 뒤 불덩이 내리꽂기':'불길을 감아 돌며 내리꽂기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.03:.48).castPose(big?ice:gold).sfx(big?'charge':'whirl');
      var v=c.V,s=c.S,plan=[],q=v.sim.sq||[];
      for(var i=0;i<s.tempo.pieces[0]-1;i++)
        plan.push(D.ultPart({bi:0,sub:i,at:s.beats,tempo:s.tempo}).at);
      var a=M.bindCast(c,'wax',read,{big:big,wind:c.e.dur,plan:plan,steps:0,hits:[],
        x:c.ux*16+8,y:c.uy*16+8,tx:c.cx*16+8,ty:c.cy*16+8,sign:c.dx<0?-1:1});
      for(i=0;i<q.length;i++)if(q[i].id===c.qid&&q[i].tgt)a.tid=q[i].tgt.id;
      if(c.on||c.vis(c.cx,c.cy))c.fx('waxDive',{a:a,dur:a.wind+1.03});
    },
    beat:function(c){c.wax.mark=c.V.gclk;},
    cancel:M.cancelCast
  });
});

function curl(g,r,z,small){
  place(g,0,0,r,z);
  g.beginPath();g.moveTo(-4,0);g.bezierCurveTo(5,-20,33,-8,14,16);
  g.lineTo(16,9);g.quadraticCurveTo(13,16,7,15);
  g.bezierCurveTo(19,2,9,-5,-4,0);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-3,0);g.bezierCurveTo(6,-17,29,-8,16,11);
  g.lineTo(17,6);g.lineTo(12,12);g.quadraticCurveTo(17,-5,-3,0);g.fillStyle=fire;g.fill();
  stroke(g,-1,-1,16,6,-12,5,gold,sun);
  if(!small)stroke(g,11,-13,21,9,-7,1.7,red,gold);
  g.restore();
}

function shell(g,x,y,r,z,small){
  place(g,x,y,r,z);
  poly(g,ink,[6,0,-2,-6,-10,-6,-7,0,-10,6,-2,6]);
  poly(g,steel,[3,0,-3,-5,-8,-5,-5,0,-8,5,-3,5]);
  poly(g,ice,[-3,-5,-8,-5,-5,0,-5,-3]);
  poly(g,ink,[8,0,1,-5,-4,0,1,5]);poly(g,gold,[7,0,1,-4,-2,0,1,4]);
  poly(g,sun,[7,0,1,-3,-1,0]);poly(g,red,[2,0,-3,1,1,4]);
  if(!small)poly(g,ice,[-6,0,-4,-2,-3,0,-4,2]);
  poly(g,fire,[-7,0,-14,-3,-12,-1,-21,0,-13,1,-14,3]);poly(g,sun,[-7,0,-11,-1,-16,0,-11,1]);
  g.restore();
}
function charge(g,a,v,small){
  var calm=v.calmN,w=v.vu[a.tid],t=v.gclk-a.at;
  var x=a.tx,y=a.ty;
  if(w&&!w.gone&&!w.u.veil){x=w.x*16+8;y=w.y*16+8;}
  if(!a.big){
    var u=calm?.63:sat(t/a.wind),f=ramp(u),h=Math.min(32,Math.max(9,y-(v.cam?v.cam.y:0)-23));
    var cx=a.x+f*(x-a.x),cy=a.y+f*(y-a.y)-h*sin(pi*u);
    stroke(g,a.x,a.y,cx,cy,-a.sign*18,6,red,gold);
    place(g,cx,cy,0,.55+.28*u);g.scale(a.sign,1);
    for(var j=0;j<3;j++)curl(g,u*5+j*pi*2/3,1,small);
    oval(g,0,0,5,5,sun);g.restore();return;
  }
  place(g,x,y,0,1);g.scale(a.sign,1);
  var plan=a.plan,i;
  for(i=a.steps;i<plan.length;i++){
    var prev=i?plan[i-1]:0,q=calm?0:ramp((t-prev)/(plan[i]-prev));
    var r=(i%2?1:-1)*(i<2?.67:pi-.67),d=32*(1-q);
    shell(g,d*cos(r),d*sin(r),r+pi,.86,small);
  }

  var last=plan[plan.length-1];
  if(a.steps===plan.length){
    var k=calm?.55:sat((t-last)/(a.wind-last)),drop=ramp((k-.53)/.47);
    var rise=Math.min(36,Math.max(16,y-(v.cam?v.cam.y:0)-22));
    var b=-(1-drop)*(18+(rise-18)*out(k*2));
    place(g,0,b,k*2,.52+.48*out(k*2));
    for(i=0;i<4;i++){
      g.rotate(pi/2);
      poly(g,ink,[2,-2,6,-14,15,-10,19,0,9,-2,6,1]);
      poly(g,steel,[4,-3,7,-12,14,-9,17,-2,11,-4]);
      poly(g,ice,[6,-6,7,-12,14,-9,8,-9]);
    }
    oval(g,0,0,10,10,red);oval(g,0,0,8,8,fire);
    poly(g,gold,[0,-14,3,-4,11,0,3,4,0,14,-3,4,-11,0,-3,-4]);
    oval(g,0,0,5,5,sun);g.restore();
  }
  g.restore();
}
function blast(g,a,t,small){
  var k=out(t/.48),hot=1-ramp((t-.08)/.29);
  place(g,a.end.x,a.end.y,0,a.big?1.04:.82);g.scale(a.sign,1);
  g.globalAlpha*=1-ramp((t-.25)/.39);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    if(!a.big)curl(g,k*1.9,.7+.91*k,small);
    else{
      var d=8+28*k;
      place(g,d,-d*.48,k*2.4,1-k*.45);
      poly(g,ink,[-7,-7,3,-8,10,2,1,9,-2,3]);
      poly(g,steel,[-5,-5,2,-6,8,2,1,7,-1,1]);
      poly(g,ice,[-5,-5,2,-6,8,2,2,-3]);
      g.restore();
      stroke(g,0,0,d,-d*.48,7,7*(1-k),fire,sun);
    }
    if(!small)stroke(g,8,6,13+29*k,16,4,3,gold,sun);
    poly(g,red,[4,-3,20+20*k,-8,15+6*k,0,19+13*k,6,6,5]);
    poly(g,fire,[5,-2,16+19*k,-6,13+5*k,0,16+12*k,4,4,3]);
  }
  if(hot>0){
    place(g,0,0,.11,(.65+.66*out(t/.16))*hot);
    for(i=0;i<8;i++){
      g.rotate(pi/4);
      poly(g,gold,[0,-9,i%2?36:23,0,0,9]);
    }
    for(i=0;i<8;i++){
      g.rotate(pi/4);
      poly(g,sun,[0,-6,i%2?25:16,0,0,6]);
    }
    g.restore();
  }
  g.restore();
}
X.kind('waxDive',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),calm=v.calmN,t,d;
  if(a.mark==null)charge(g,a,v,small);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];t=v.gclk-h.at;
    if(h===a.end||t>=.18)continue;
    place(g,h.x,h.y,calm?0:h.n*1.7,1);
    g.globalAlpha*=1-ramp(t/.18);
    var r=calm?13:9+10*out(t/.18);
    for(var j=0;j<5;j++){
      g.rotate(pi*.4);
      poly(g,fire,[1,-4,r,0,1,4]);poly(g,sun,[0,-2,r*.8,0,0,2]);
    }
    g.restore();
  }
  if(a.mark==null)return;
  t=v.gclk-a.mark;d=calm?.15:t;
  if(a.back&&t<.41&&!calm){
    var k=out(t/.19),x=a.back[0],y=a.back[1],u=a.end||{x:a.tx,y:a.ty};
    g.save();g.globalAlpha*=1-ramp(t/.41);
    for(var s=-1;s<=1;s+=2)stroke(g,u.x,u.y,u.x+(x-u.x)*k,u.y+(y-u.y)*k,s*13,5,a.big?steel:red,a.big?ice:gold);
    g.restore();
  }
  if(!a.end)return;
  if(t<.64){
    g.save();if(calm)g.globalAlpha*=1-ramp((t-.25)/.39);
    blast(g,a,d,small);g.restore();
  }
  var w=v.vu[a.end.id];
  if(a.burn&&a.burn.t>0&&w&&!w.gone&&!w.u.veil&&!w.u.dead&&w.u.st.burn===a.burn){
    place(g,w.x*16+8,w.y*16+6,0,1);
    g.globalAlpha*=ramp(t/.29)*(1-ramp((t-.59)/.34));
    for(var n=-1;n<=1;n+=2){
      g.scale(-1,1);
      var b=sin(d*16+n)*2;
      poly(g,red,[4,7,8,1,7,-4,10,-1,13,-11+b,15,1,11,7]);
      poly(g,gold,[6,7,10,2,10,4,13,-4+b,13,3,10,6]);
    }
    g.restore();
  }
}});
M.solo.icarus={floor:1,delay:.04,span:.84,
  scene:function(g,p){
    var a=p.wax;if(!a||a.cut||p.landed)return;
    var r=22+14*(1-p.h);
    place(g,p.tx,p.ty+3,0,1);g.scale(a.sign,.57);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      stroke(g,r,-13,r,13,-13,3,a.big?steel:red,a.big?ice:gold);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.wax;if(!a||a.cut||!a.end)return;
    place(g,a.end.x,a.end.y+6,0,1);g.scale(a.sign,.54);
    for(var i=0;i<8;i++){
      g.rotate(pi/4);
      var r=(i%2?36:49)*out(t*2),k=1-ramp((t-.35)/.65);
      poly(g,ink,[0,-6,r*.4,-10,r*.64,-5,r,-8,r*.68,1,r*.46,-1,0,6]);
      poly(g,coal,[0,-2,r*.42,-8,r*.64,-3,r-6,-5,r*.69,-2,r*.48,-3,1,5]);
      stroke(g,0,0,r,-8,-7,5*k,fire,gold);
      if(k)poly(g,sun,[r-6,-9,r+3*k,-11,r-3,-7]);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat;
var ink='#19152f',wine='#882642',red='#ff4529',wood='#8e4620',gold='#ffb433',sun='#fff598';
var sea='#18398f',blue='#078df0',ice='#75faff',white='#fffffc',pi=Math.PI;
function visible(w){return w&&!w.gone&&!w.u.veil&&!w.u.dead;}
function read(c,es,i){
  var a=c.steppe,b=a.waves[a.waves.length-1],ids=es[i].ids||[];
  if(a.big&&a.waves.length===1)a.lock=ids.slice();
  while(++i<es.length){
    var e=es[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(a.fin&&e.t==='buff'&&e.id===a.id&&e.s==='quick'&&e.p>0)a.quick=w.u.buffs.quick;
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      b.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});
    if(a.fin&&e.t==='status'&&e.s==='slow'&&w.u.st.slow)a.slow.push({id:e.id,b:w.u.st.slow});
  }
  if(!b.hits.length)return;
  if(a.fin)c.boom('arrow').shake(a.big?.22:.12).stop(a.big?.046:.023);
  else if(!a.big||a.waves.length%2)c.sfx('arrow');
}
function volley(c,last){
  var a=c.steppe;
  a.fin=last;a.waves.push({at:c.V.gclk,hits:[]});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('genghis',big),{guest:'genghis',tier:big?5:4,own:1,
    motion:big?'첫 화살을 따라 일곱 번 휘몰아치기':'활시위를 세 번 당겨 흩어 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.71:.58).castPose(big?ice:gold).sfx('wind');
      var b=c.S.beats,t=c.S.tempo,plan=[];
      for(var j=0;j<t.pieces[0];j++)plan.push(D.ultPart({tempo:t,at:b,bi:0,sub:j}).at);
      var a=M.bindCast(c,'steppe',read,{big:big,plan:plan,waves:[],slow:[],tiles:c.tiles,
        sign:c.dx<0?-1:1,x:c.ux*16+8,y:c.uy*16+8,fin:false});
      if(c.on||c.tiles.some(function(z){return c.vis(z[0],z[1]);})){
        c.fx('steppeWind',{a:a,dur:c.e.dur+.97});
        c.fx('steppeBow',{a:a,dur:c.e.dur+.91});
      }
    },
    beat:function(c,i,last){volley(c,last);},pulse:function(c){volley(c,false);},cancel:M.cancelCast
  });
});

function bow(g,big,q,small){
  var h=big?ice:sun,col=big?blue:wood,k=5*q;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    B.line(g,-9-14*q,0,-8-k,24,2,ink,1);B.line(g,-9-14*q,0,-8-k,24,.85,h,1);
    poly(g,ink,[0,-2,6,5,5,11,-5-k,20,-2-k,29,-10-k,24,-11-k,18,-2,9,-4,1]);
    poly(g,col,[0,0,4,5,3,11,-7-k,20,-5-k,26,-9-k,23,-9-k,19,0,10,-2,3]);
    poly(g,gold,[0,0,4,5,3,11,-7-k,20,1,9]);poly(g,h,[-8-k,19,1,9,-1,7]);
    poly(g,sun,[-7-k,20,-5-k,26,-9-k,23]);
    if(!small&&big){
      poly(g,ink,[3,4,11,7,9,16,-2,21,5,13]);
      poly(g,ice,[5,6,10,8,8,15,1,19,7,13]);
      poly(g,white,[6,7,10,8,7,13]);
    }
    g.restore();
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,3.8,3.8,gold);oval(g,0,0,2.9,2.9,big?sea:wine);
  B.spark(g,0,0,3,h,1);
}
function arrow(g,x,y,r,z,big,small){
  place(g,x,y,r,z);
  var c=big?blue:red,h=big?ice:sun;
  if(!small)stroke(g,-35,0,-4,0,1,4,c,h);
  poly(g,ink,[-22,-4,-14,-1.5,-6,-1.5,-8,-4,1,0,-8,4,-6,1.5,-14,1.5,-22,4,-20,0]);
  poly(g,c,[-21,-3,-14,-1,-14,1,-21,3,-19,0]);
  poly(g,h,[-19,-.8,-4,-.8,-4,.8,-19,.8]);
  poly(g,h,[-7,-3,0,0,-7,3,-5,0]);poly(g,white,[-7,-3,0,0,-5,0]);
  g.restore();
}

function target(v,a,i){
  if(!a.lock)return [a.tiles[i][0]*16+8,a.tiles[i][1]*16+5];
  var w=v.vu[a.lock[i]];if(visible(w))return [w.x*16+8,w.y*16+5];
}
function shoot(g,v,a,n,t,x,y,small){
  var dive=a.big&&n>0,num=a.lock?a.lock.length:a.tiles.length;
  var u=sat(1-(a.plan[n]-t)/(dive?.104:.138));
  if(!u||v.calmN)return;
  for(var i=0;i<num;i++){
    var q=target(v,a,i);if(!q)continue;
    var sx=dive?q[0]+(n%2?-24:24)*a.sign:x,sy=dive?q[1]-39:y;
    var dx=q[0]-sx,dy=q[1]-sy,h=dive?0:6+(i%3)*4;
    var tx=sx+dx*u,ty=sy+dy*u-4*h*u*(1-u);
    arrow(g,tx,ty,Math.atan2(dy-4*h*(1-2*u),dx),dive?.8:.88,a.big,small);
  }
}

function fan(g,a,n,t,small,calm){
  var f=calm?.76:ramp((t-a.plan[0])/(a.plan[1]-a.plan[0]-.16));
  for(var i=1;i<a.plan.length;i++){
    if(i<n)continue;
    var u=calm?1:out((f-(i-1)*.108)*3);
    if(!u)continue;
    var r=(i-4)*.44,reach=11+30*u;
    place(g,0,0,r,1);
    arrow(g,reach,0,0,.82*u,true,small);
    g.restore();
  }
}
X.kind('steppeBow',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.waves.length,b=a.waves[n-1],t=v.gclk-a.at,d=b?v.gclk-b.at:0;
  var small=M.compact(v),calm=v.calmN,big=a.big,s=a.sign;
  var left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
  var x=Math.max(left+24,Math.min(left+(v.W/v.k||176)-24,a.x-(big?37:27)*s));
  var y=Math.max(top+32,Math.min(top+(v.H/v.k||124)-32,a.y-(big?26:14)));
  var q=calm?.62:a.fin?0:sat((a.plan[n]-t)/(big&&n?.28:.14));
  place(g,x,y,0,big?1:.88);g.scale(s,1);
  g.globalAlpha*=1-(a.fin?ramp((d-.08)/.46):0);
  if(!small){
    var wave=calm?0:Math.sin(t*14)*4;
    stroke(g,0,5,-35,9+wave,14,8,wine,red);stroke(g,0,5,-27,13-wave,8,3,gold,sun);
  }
  bow(g,big,q,small);
  if(big&&n)fan(g,a,n,t,small,calm);
  else if(q>.92)arrow(g,0,0,0,1,big,true);
  g.restore();
  if(!a.fin)shoot(g,v,a,n,t,x,y,small);
  if(b&&d<.19){
    var k=calm?.4:out(d/.19);
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];
      place(g,h.x,h.y-3,big&&n>1?(n%2?2.1:1.05):0,1);g.scale(s,1);
      g.globalAlpha*=1-ramp(d/.19);
      stroke(g,-11+k*8,0,5+k*10,0,0,4,big?blue:red,white);
      B.spark(g,0,0,7-3*k,big?ice:sun,1);g.restore();
    }
  }
}});

X.kind('steppeWind',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=a.waves[a.waves.length-1],t=v.calmN?.31:v.gclk-a.at,small=M.compact(v);
  var h=a.big?ice:sun,c=a.big?blue:wood,s=a.sign;
  g.save();
  if(a.fin)g.globalAlpha*=1-ramp((v.gclk-b.at-.46)/.44);
  if(!a.fin){
    if(!small){
      place(g,a.x,a.y+6,0,1);g.scale(s,1);
      for(var i=0;i<3;i++){
        var u=(t*2+i/3)%1,y=i*12-17;
        stroke(g,-62+35*u,y,3+39*u,y-5,-6+i*4,3,c,h);
      }
      g.restore();
    }
    if(a.lock)for(var j=0;j<a.lock.length;j++){
      var z=target(v,a,j);if(!z)continue;
      place(g,z[0],z[1]+7,0,1);g.scale(1,.64);g.rotate(t*6);
      for(var l=0;l<3;l++){
        g.rotate(pi*2/3);
        stroke(g,0,-11,10,4,-9,3,blue,ice);
      }
      g.restore();
    }
  }else{
    for(var k=0;k<a.slow.length;k++){
      var m=a.slow[k],w=v.vu[m.id];
      if(!visible(w)||w.u.st.slow!==m.b||m.b.t<=0)continue;
      place(g,w.x*16+8,w.y*16+6,0,1);
      for(var side=-1;side<=1;side+=2){
        g.scale(-1,1);
        poly(g,ink,[-12,-6,-5,-1,-9,0,-6,5,-14,0,-10,-1]);
        poly(g,ice,[-11,-4,-7,-2,-10,0,-8,3,-12,0,-9,-1]);
      }
      g.restore();
    }
    var o=v.vu[a.id];
    if(visible(o)&&a.quick&&a.quick===o.u.buffs.quick&&a.quick.t>0){
      place(g,o.x*16+8,o.y*16+7,0,1);g.scale(s,1);
      for(var r=0;r<3;r++){
        var x=(r-1)*7+5*Math.sin(12*t);
        poly(g,ink,[x-5,-4,x,-4,x+5,0,x,4,x-5,4,x,0]);
        poly(g,gold,[x-3,-3,x,-3,x+4,0,x,3,x-3,3,x+1,0]);
      }
      g.restore();
    }
  }
  g.restore();
}});
M.solo.genghis={floor:1,delay:.05,span:.78,
  scene:function(g,p){
    var a=p.steppe;if(!a||a.cut||p.landed)return;
    place(g,p.x,p.y-5,0,1);g.scale(a.sign,1);
    var y=p.aw?ice:sun;
    stroke(g,-51,-19,1,0,17,4,p.aw?sea:wood,y);
    stroke(g,-40,3,2,-3,-9-9*p.pulse,3,p.aw?blue:red,y);
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.steppe;if(!a||a.cut)return;
    var b=a.waves[a.waves.length-1];if(!b)return;

    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],k=ramp(t),s=a.sign;
      place(g,h.x+s*k*(19+i*3),h.y+4-Math.sin(pi*t)*(19+5*(i%3)),s*(.7+2*t),1);
      poly(g,sea,[-15,0,-7,-5,-2,-6,6,0,-2,4,-5,2,-6,4]);
      poly(g,blue,[-13,0,-6,-4,-3,-5,5,0,-3,3,-5,1,-6,3]);
      poly(g,ice,[-11,0,-6,-4,-3,-5,4,0,-5,-2]);
      stroke(g,-16,0,6,0,0,2,gold,white);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out,sat=B.sat;
var pi=Math.PI,sin=Math.sin;
var ink='#19122a',wine='#790d36',red='#f01a39',flame='#ff6b27',gold='#ffbd36',ivory='#fffbc6';
var iron='#373263',silver='#aedcfa',white='#f6ffff';
function read(c,events,i){
  var a=c.spur,ids=events[i].ids||[],seen=Object.create(null);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id===a.id){
      if(e.t==='ride'&&e.kind==='net')a.net=true;
      if(e.t==='leap'&&e.dash)a.land=[e.x*16+8,e.y*16+8];

      if(e.t==='wiMore'&&e.k==='top'&&seen[e.tid]&&seen[e.tid].n>1)a.top=seen[e.tid];
    }
    if((e.t!=='gauge'&&e.t!=='hit')||e.by!==a.id||ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    var h=seen[e.id];
    if(!h){
      h=seen[e.id]={id:e.id,x:w.x*16+8,y:w.y*16+8,n:0,loss:0};
      a.targets.push(h);
    }
    if(e.t==='hit'&&e.v>0&&e.type!=='reflect'){if(!a.hits)a.first=h;h.n++;a.hits++;}
    if(e.t==='gauge'&&e.v<0)h.loss=-e.v;
  }
  if(a.hits){
    c.sfx('fireRoar').boom(a.big?'sword':'slash').shake(a.big?.35:.24).stop(a.big?.07:.05);
    if(a.top&&!c.calm)c.at(a.big?.62:.4,function(){
      if(!a.cut)c.boom(a.big?'slam':'whirl').shake(a.big?.38:.2);
    });
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('lubu',big),{tier:big?5:4,guest:'lubu',own:1,
    motion:big?'양날 창을 돌려 포위하기':'붉은 술이 달린 창 내지르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.92:.52).castPose(big?gold:red).sfx('charge');
      var o=c.e.from||[c.ux,c.uy],q=c.V.sim.sq||[],plan;
      for(var i=0;i<q.length;i++)if(q[i].id===c.qid)plan=q[i].ride;
      var ring=!!(plan&&plan.kind==='net'),tiles=c.tiles;
      var first=tiles[0]||o,last=ring?first:tiles[tiles.length-1]||o;
      var a=M.bindCast(c,'spur',read,{big:big,wind:c.e.dur,ring:ring,net:false,hits:0,targets:[],
        x:o[0]*16+8,y:o[1]*16+8,
        r:Math.atan2(first[1]-o[1],first[0]-o[0]),len:Math.hypot(last[0]-o[0],last[1]-o[1])*16});
      if(c.on||tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('spurTrack',{a:a,dur:a.wind+1.04});
        c.fx('spurEdge',{a:a,dur:a.wind+(big?1.32:.96)});
      }
    },
    beat:function(c){c.spur.mark=c.V.gclk;},
    cancel:M.cancelCast
  });
});

function crescent(g,big){
  poly(g,ink,[-26,-2,-29,-10,-13,-10,-10,-2,-13,-2,-16,-7,-24,-7,-23,-2]);
  poly(g,gold,[-25,-2,-27,-9,-24,-8,-24,-2,-14,-2,-16,-9,-13,-9,-12,-2]);
  g.beginPath();g.moveTo(-36,-5);g.quadraticCurveTo(-21,-27,-5,-5);
  g.quadraticCurveTo(-21,-12,-36,-5);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-33,-7);g.quadraticCurveTo(-21,-23,-8,-7);
  g.quadraticCurveTo(-21,-13,-33,-7);g.fillStyle=big?gold:silver;g.fill();
  stroke(g,-32,-8,-10,-8,-10,3,big?flame:iron,big?ivory:white);
}

function halberd(g,big,f,small){
  poly(g,ink,[-64,-2,-12,-2,-12,2,-64,2,-69,0]);
  g.fillStyle=wine;g.fillRect(-63,-1,44,2);g.fillStyle=gold;g.fillRect(-62,-1,45,.9);
  for(var i=0;i<3;i++)g.fillRect(-58+i*9,-2,2,4);
  crescent(g,big);
  if(big){g.scale(1,-1);crescent(g,big);g.scale(1,-1);}
  poly(g,ink,[1,0,-14,-6,-22,0,-14,6]);
  poly(g,white,[-1,0,-14,-4,-20,0,-14,4]);poly(g,iron,[-1,0,-20,0,-14,4]);
  poly(g,big?gold:silver,[-4,0,-14,-3,-16,0,-14,2]);
  for(var j=0;j<2;j++){
    var y=(j?1:-1)*(8+f*6);
    stroke(g,-31,0,-66+j*9,y,-y*1.6,7,wine,red);
    if(!small)stroke(g,-31,0,-63+j*12,y,-y*1.42,2,red,gold);
  }
  oval(g,-30,0,5,5,ink);oval(g,-30,0,4,4,gold);oval(g,-30,0,2.6,2.6,red);
  if(!small)oval(g,-31,-1,1.3,1.3,ivory);
}

function steed(g,a,t,small,calm){
  var go=calm?.72:out(t/.34),x=a.x,y=a.y,r=a.r;
  if(a.land){
    x+=(a.land[0]-x)*go;y+=(a.land[1]-y)*go;
  }else if(a.net){
    x+=Math.cos(r)*a.len*go;y+=sin(r)*a.len*go;
  }
  var b=calm?0:sin(t*26),lift=a.land?0:go;
  place(g,x,y+3-4*lift-2*b,0,a.big?1.34:1.13);
  if(Math.cos(r)<-.01)g.scale(-1,1);
  g.rotate(.46*sin(r)-.27*lift);
  g.globalAlpha*=ramp(t/.08)*(1-ramp((t-.29)/.21));

  poly(g,red,[-13,-16,-42,-21,-37,-16,-71,-17-5*b,-46,-10,-63,2,-20,-6]);
  stroke(g,-17,-12,-65,-16+7*b,-5*b,10,flame,ivory);
  for(var i=0;i<5;i++){
    var h=-31+i*4;
    stroke(g,22-i*2,h+4,-9-i*7,h-6+4*sin(i+b),-3,12,i%2?gold:flame,i%2?ivory:gold);
  }
  var u=3*b,w=3*b-1.5*lift;
  poly(g,'#310918',[19,-29,22,-37,25,-31,30,-28,39,-19,38,-14,34,-13,28,-17,24,-16,21,-6,
    37,-10+w,44,-4+w,40,-1+w,36,-6+w,21,1,28,7+w,37,10+w,37,14+w,31,14+w,24,11+w,13,4,
    2,3,-8,0,-14,6,-24,9,-32,17+u,-37,15+u,-27,5,-22,1,-33,3,-42,8-u,-44,4-u,-32,-3,
    -25,-6,-23,-13,-17,-17,-6,-14,6,-15,12,-21,16,-28]);
  g.lineJoin='round';g.strokeStyle=flame;g.lineWidth=2;g.stroke();
  poly(g,ivory,[25,-25,32,-21,27,-21]);
  if(!small){
    poly(g,'#ae1424',[17,-25,10,-9,13,-4,20,-17,18,-7,13,0,-5,-8,4,-7]);
    poly(g,wine,[-22,-8,-16,-15,3,-11,-12,-11,-23,-2]);
    stroke(g,34,-21,10,-12,-9,2.8,red,gold);
    stroke(g,-17,-14,-75,8-5*b,10,6,red,gold);
    stroke(g,12,-23,-56,-29+4*b,-5,5,flame,ivory);
  }
  g.restore();
}

function plunge(g,h,t,small){
  var q=sat((t-.41)/.21),k=out((t-.62)/.45);
  place(g,h.x,h.y+8,0,1);g.globalAlpha*=1-ramp((t-.8)/.37);
  if(k>0){
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(19+36*k),-6,-28*(1-k),18*(1-k),red,gold);
      if(!small)stroke(g,0,0,37*s*k,-36+17*k,-14*s,8*(1-k),flame,ivory);
    }
    B.spark(g,0,-2,21*(1-k),ivory,1);
  }
  place(g,0,86*(q*q-1),pi/2,1.31);
  stroke(g,-76,0,4,0,0,29,flame,gold);
  halberd(g,true,1-2*k,small);g.restore();g.restore();
}
X.kind('spurEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.mark==null?-1:v.gclk-a.mark,small=M.compact(v),calm=v.calmN;
  var u=t<0?calm?.55:sat((v.gclk-a.at)/a.wind):1,d=calm?.12:t;
  var k=out(d/.45),close=ramp((u-.52)/.48),wave=calm?.4:sin(8*u+k*3);
  if(t<(a.hits?.16:.48)){
    place(g,a.x,a.y,a.r,1);
    g.globalAlpha*=1-ramp(a.hits?t/.16:(t-.12)/.36);
    if(a.big&&a.ring){

      g.translate(a.len,0);g.rotate((1-close)*(.84-u*2.3)+k*.72);
      for(var i=0;i<4;i++){
        g.rotate(pi/2);
        place(g,18*(1-close)+2+15*k,0,pi,.49+.1*close);
        halberd(g,true,wave,small);g.restore();
      }
    }else{
      var x=(a.big?close:ramp(u))*a.len+10+11*k;
      if(a.big)stroke(g,0,-6,x,0,29*(1-k),12,wine,gold);
      place(g,x,-11*(1-u),a.big?pi*2*ramp(u)-k*.66:(u-1)*.52+.22*k,a.big?1.02:.82);
      halberd(g,a.big,wave,small);g.restore();
    }
    g.restore();
  }
  if(t<0||!a.hits)return;
  if(t<.5)steed(g,a,t,small,calm);
  if(a.top&&!calm){
    if(a.big&&t>.41)plunge(g,a.top,t,small);
    if(!a.big&&t>.34&&t<.85){

      var arc=ramp((t-.34)/.37);
      place(g,a.top.x,a.top.y,0,1);
      if(Math.cos(a.r)<-.01)g.scale(-1,1);
      g.scale(1,.83);g.rotate(arc*4.7-3);
      g.globalAlpha*=ramp((t-.34)/.09)*(1-ramp((t-.62)/.23));
      g.beginPath();g.arc(0,0,42,-2.6,0);g.lineTo(20,0);
      g.quadraticCurveTo(35,-46,-36,-22);
      g.fillStyle=wine;g.fill();g.strokeStyle=flame;g.lineWidth=2;g.stroke();
      stroke(g,0,-40,39,0,-22,7,flame,ivory);
      place(g,46,0,0,.82);halberd(g,false,arc,small);g.restore();g.restore();
    }
  }
  if(t>=.18)return;
  g.save();g.globalAlpha*=1-ramp((t-.06)/.12);
  for(var j=0;j<a.targets.length;j++){
    var h=a.targets[j];if(!h.n)continue;
    place(g,h.x,h.y,a.r-.84,1);
    stroke(g,-10-3*k,0,10+3*k,0,2,4,red,white);
    if(h===a.top){
      g.rotate(pi*.5);
      stroke(g,-23,0,24,0,-6,9,wine,gold);
      stroke(g,-21,0,24,0,-6,4,gold,ivory);
      if(!small)B.spark(g,2+16*k,-2,7*(1-k),ivory,1);
    }
    g.restore();
  }
  g.restore();
}});

X.kind('spurTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.mark==null)return;
  var t=v.gclk-a.mark,d=v.calmN?.24:t,k=out(d/.39);
  place(g,a.x,a.y+5,a.r,1);g.globalAlpha*=1-ramp((t-.48)/.43);
  if(a.net){
    if(!v.calmN)g.globalAlpha*=1-.86*ramp(t/.15)*(1-ramp((t-.29)/.15));
    g.translate(a.len,0);
    for(var j=0;j<4;j++){
      g.rotate(pi/2);
      var r=32-9*k;
      stroke(g,r,-r,r,r,-11,9,wine,red);
      stroke(g,r,-r,r,r,-11,3,flame,ivory);
    }
  }else if(a.land){
    var len=Math.hypot(a.land[0]-a.x,a.land[1]-a.y);
    for(var s=-1;s<=1;s+=2)stroke(g,0,5*s,len,5*s,8*s*k,9,wine,flame);
    for(var i=0;i<len/11;i++){
      var x=len-i*11,y=i%2?-4:4;
      place(g,x,y,0,1);
      poly(g,ink,[-4,-3,1,-4,4,-2,4,2,1,4,-4,3,2,1,2,-1]);
      stroke(g,-4,-2,3,-1,-3,2,red,gold);g.restore();
    }
  }
  g.restore();
  for(var n=0;n<a.targets.length;n++){
    var h=a.targets[n];if(!h.loss)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+12+4*k,0,1);
    g.globalAlpha*=1-ramp((t-.4)/.46);
    var l=2+h.loss*.14;
    poly(g,wine,[-l,-3,0,0,l,-3,l,0,0,4,-l,0]);poly(g,gold,[-l,-3,0,0,l,-3,0,2]);
    g.restore();
  }
}});
M.solo.lubu={floor:1,delay:.35,span:.73,
  scene:function(g,p){
    var a=p.spur;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.r,1);
    if(a.ring){
      g.translate(a.len,0);g.rotate(p.h*.9);
      for(var i=0;i<4;i++){
        g.rotate(pi/2);
        var r=37-10*p.h;
        stroke(g,r,-17,r,17,-14,5,red,gold);
      }
    }else{
      for(var s=-1;s<=1;s+=2)stroke(g,0,s*5,a.len,s*4,s*(14-8*p.h),4,red,gold);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.spur;if(!a||a.cut||!a.hits)return;
    var h=a.top||a.first,k=out(t),d=13+19*k;
    place(g,h.x,h.y+3,a.r,1);g.rotate(t*1.7);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      place(g,d,0,pi*.5,1-.28*k);
      poly(g,ink,[19,-8,11,3,-7,6,-20,-4,-3,1,8,-2]);
      poly(g,red,[16,-5,10,2,-7,5,-16,-2,-4,2,8,0]);
      stroke(g,19,-8,-19,-4,-18,4,gold,ivory);
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#131537',blue='#15419c',sea='#0786c0',surf='#00decf',foam='#abfff4',white='#fcffff';
var plum='#453674',lilac='#958bff',brass='#ac4425',red='#ff4c28',gold='#ffbc37',sun='#ffffac';

function read(c,events,i){
  var a=c.pilot,tap=a.taps[a.taps.length-1],ids=events[i].ids||[],seen=Object.create(null);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0){
      var h=seen[e.id]={id:e.id,x:w.x*16+8,y:w.y*16+8};
      tap.hits.push(h);
    }
    if(a.end==null)continue;
    if(e.t==='knock'&&seen[e.id])seen[e.id].to=[e.x*16+8,e.y*16+8];
    if(e.t==='wiGold'&&e.id===a.id&&e.v>0)a.coins=e.n;
    if(e.t==='buff'&&e.s==='atk'&&e.p>0&&w.u.side===c.u.side)
      a.flags.push({id:e.id,b:w.u.buffs.atk});
  }
  if(!tap.hits.length)return;
  if(a.end!=null)c.boom(a.big?'thunderBig':'water').shake(a.big?.32:.14).stop(a.big?.06:.032);
  else c.sfx('water');
}
function tap(c,last){
  var a=c.pilot;
  a.taps.push({at:c.V.gclk,hits:[]});
  if(last)a.end=c.V.gclk;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('zhenghe',big),{guest:'zhenghe',tier:big?5:4,own:1,
    motion:big?'소나기 세 번 뒤 물기둥 터뜨리기':'나침반을 따라 파도 밀기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.91:.47).castPose(big?lilac:surf).sfx(big?'thunder':'swoosh');
      var o=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||o;
      var dx=last[0]-o[0],dy=last[1]-o[1];
      var a=M.bindCast(c,'pilot',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),len:16*Math.hypot(dx,dy),wind:c.e.dur,taps:[],coins:0,flags:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('pilotWake',{a:a,dur:a.wind+1.14});
        c.fx('pilotWind',{a:a,dur:a.wind+1.14});
      }
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});

function compass(g,angle,r,small){
  g.save();g.scale(r,r);
  oval(g,0,0,17,17,ink);oval(g,0,0,15,15,brass);
  oval(g,0,-1,14,14,gold);oval(g,0,0,12,12,ink);oval(g,0,0,10,10,blue);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    poly(g,gold,[-3,-6,0,-21,3,-6,0,-1]);
    poly(g,sun,[-3,-6,0,-21,0,-1]);
    if(!small)poly(g,foam,[3,0,9,-9,0,-3]);
  }
  g.rotate(angle);
  poly(g,ink,[-15,0,0,-6,22,0,0,6]);
  poly(g,white,[-13,0,0,-4,0,4]);poly(g,red,[0,-4,20,0,0,4]);
  poly(g,sun,[0,-4,20,0,1,-1]);oval(g,0,0,3,3,ink);oval(g,0,0,1.8,1.8,gold);g.restore();
}

X.kind('pilotWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.end==null?-1:v.gclk-a.end,d=v.calmN&&t>=0?.32:t;
  var k=out(d/.42),small=M.compact(v),z=1-ramp((t-.46)/.58);
  place(g,a.x,a.y+4,a.angle,1);
  g.globalAlpha*=z;g.scale(a.len/96,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s*(.46+.33*a.taps.length/4+.61*k));
    poly(g,ink,[0,0,7,7,28,14,53,11,81,14,96,6,96,0]);
    poly(g,a.big?plum:blue,[0,0,9,6,30,13,55,10,81,13,96,5,96,0]);
    poly(g,sea,[7,0,31,10,51,6,78,10,96,4,96,0]);
    var shift=v.calmN?0:((v.gclk-a.at)*56)%24;
    for(var i=0;i<4;i++){
      var x=i*24+shift,y=6+sin(x*.14)*3;
      place(g,x,y,0,Math.min(1,x/16,(96-x)/14));
      poly(g,surf,[0,0,-7,4,-13,2,-10,-1,-14,-4,-5,-2]);
      if(!small)poly(g,white,[0,0,-7,4,-13,2,-8,2,-6,1]);
      g.restore();
    }
    stroke(g,2,0,96,2,6,3,surf,foam);g.restore();
  }
  g.restore();
  if(t<0)return;
  var hits=a.taps[a.taps.length-1].hits;

  for(var j=0;j<hits.length;j++){
    var h=hits[j];if(!h.to)continue;
    var dx=h.to[0]-h.x,dy=h.to[1]-h.y,len=Math.hypot(dx,dy);
    if(len<1)continue;
    place(g,h.x,h.y+6,Math.atan2(dy,dx),1);
    g.globalAlpha*=z;
    for(var side=-1;side<=1;side+=2)
      stroke(g,0,0,len,side*5,side*(12+9*k),6,surf,white);
    g.restore();
  }
}});

function storm(g,a,v,t,small){
  var d=v.calmN&&t>=0?.24:t,now=v.calmN?.44:v.gclk-a.at;
  var n=a.taps.length,open=out(now/.29),k=out(d/.32),twist=now*9;
  var r=a.len*(.47+.19*k),x=a.x+r*cos(a.angle),y=a.y+r*sin(a.angle);
  var h=Math.max(19,Math.min(43,y-(v.cam?v.cam.y:0)-16)),width=(.55+.45*open)*(1-.25*k);
  place(g,x,y,0,1);
  g.globalAlpha*=1-ramp((t-.28)/.42);
  if(t>=0){

    poly(g,blue,[-17,-h,16,-h,4,-6,2,0,-5,0,-6,-19]);
    for(var j=0;j<5;j++){
      var b=j/5,w=5+13*b,u=sin(twist-j*1.1),lift=-h*b;
      place(g,u*3,lift,u*.23,1);
      poly(g,j%2?sea:surf,[-w-4,-7,w,-10,w+2,-4,-w,2]);
      stroke(g,-w-5,-5,w+5,-8,8,5,foam,white);g.restore();
    }
    for(var s=-1;s<=1;s+=2)
      stroke(g,0,1,s*(13+24*k),-7,-s*27,5,surf,white);
  }
  place(g,0,-h,0,width);

  g.beginPath();g.moveTo(-27,7);
  g.bezierCurveTo(-39,7,-36,-6,-26,-5);g.quadraticCurveTo(-18,-16,-10,-9);
  g.bezierCurveTo(-3,-22,13,-16,14,-10);g.quadraticCurveTo(25,-14,28,-5);
  g.bezierCurveTo(39,-4,37,8,25,7);g.quadraticCurveTo(11,12,-1,7);
  g.quadraticCurveTo(-17,12,-27,7);g.fillStyle=plum;g.fill();
  g.lineWidth=1.6;g.strokeStyle=ink;g.stroke();
  stroke(g,-12,-6,15,-6,-18,6,lilac,foam);
  stroke(g,-29,0,-10,-6,-12,4,lilac,foam);
  stroke(g,9,-5,30,0,-12,4,lilac,foam);
  stroke(g,-31,5,33,4,7,6,blue,surf);
  if(!small)stroke(g,-24,1,17,1,-6,5,ink,lilac);
  if(n>=3){
    poly(g,ink,[2,-9,-9,5,-2,5,-6,15,12,-1,5,-1,10,-9]);
    poly(g,sun,[3,-8,-7,4,-1,4,-5,14,9,0,2,0,8,-8]);
  }
  g.restore();g.restore();
  if(!n||t>=0)return;
  for(var l=Math.max(0,n-(small?1:2));l<n;l++){
    var tap=a.taps[l],f=v.calmN?.3:sat((v.gclk-tap.at)/.26);
    if(f>=1)continue;
    for(var m=0;m<tap.hits.length;m++){
      var p=tap.hits[m],bend=(l-1)*7;
      stroke(g,p.x+bend,p.y-h*(1-f),p.x,p.y+4,bend,4*(1-f),surf,white);
      B.spark(g,p.x,p.y+4,6*(1-f),foam,1);
    }
  }
}
function prizes(g,a,v,t,small){
  var d=v.calmN?.36:t,k=out(d/.51);
  g.save();g.globalAlpha*=1-ramp((t-.67)/.36);
  for(var i=0;i<a.flags.length;i++){
    var f=a.flags[i],w=v.vu[f.id];
    if(!w||w.gone||w.u.dead||w.u.veil||!f.b||f.b.t<=0||w.u.buffs.atk!==f.b)continue;
    place(g,w.x*16+8,w.y*16-2-8*k,0,.83);
    poly(g,ink,[-8,4,0,-5,8,4,0,2]);poly(g,gold,[-6,3,0,-3,6,3,0,0]);
    if(!small)poly(g,sun,[-5,2,0,-3,0,0]);g.restore();
  }
  for(var j=0;j<a.coins;j++){
    var x=15*j-7.5*(a.coins-1);
    place(g,a.x+x*k,a.y-9-26*sin(d*pi)-5*k,0,1);
    g.scale(.34+.66*Math.abs(cos(11*d+j)),1);
    oval(g,0,0,5,6,ink);oval(g,0,0,4,5,gold);oval(g,0,0,2,3,brass);
    if(!small)B.spark(g,-2,-3,3,sun,1);g.restore();
  }
  g.restore();
}
X.kind('pilotWind',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v);
  if(a.big)storm(g,a,v,t,small);
  else{
    var k=out((v.calmN&&t>=0?.2:t)/.43);
    var turn=t<0&&!v.calmN?1-ramp((v.gclk-a.at)/a.wind):0;
    place(g,a.x,a.y-3,0,1);
    g.globalAlpha*=1-ramp((t-.25)/.41);
    g.rotate(a.angle);g.translate(Math.min(14,a.len)*(1-k)+a.len*k,0);
    for(var s=-1;s<=1;s+=2)stroke(g,-a.len*k,s*3,1,0,s*24,7,sea,foam);
    g.rotate(-a.angle);compass(g,a.angle-turn*pi,.71+.24*k,small);
    g.restore();
  }
  if(t<0)return;
  var hits=a.taps[a.taps.length-1].hits;
  var lift=v.calmN?.46:sat(t/.43);
  if(t<.43)for(var j=0;j<hits.length;j++){
    var h=hits[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    B.spark(g,w.x*16+8,w.y*16+9,9*(1-lift),a.big?sun:foam,1-lift);
  }
  prizes(g,a,v,t,small);
}});

M.solo.zhenghe={floor:0,delay:.04,span:.93,
  scene:function(g,p){
    var a=p.pilot;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,0,0,a.len,0,0,2,gold,sun);
    for(var i=1;i<=3;i++){
      var x=a.len*i/4;
      poly(g,foam,[x-4,-4,x+2,0,x-4,4,x-1,0]);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.pilot;if(!a||a.cut||a.end==null)return;
    var u=out(t),x=a.len*(.45+.21*u);
    place(g,a.x,a.y+5,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,a.len,0,s*(29+36*u),8,blue,foam);
      for(var j=0;j<3;j++){
        var r=x+(j-1)*16;
        stroke(g,r,0,r+8,s*(14+19*u),-12*s,4,sea,white);
      }
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,ink='#241432',bronze='#9b442a',gold='#ffb642',sun='#fff6a2';
var violet='#8b36cf',lilac='#ffa9ff',teal='#139b9b',ice='#a2ffed';

M.raisedBeat=function(c,ev,i){
  var a=c.motionState,e=ev[i],last=e.t==='beat',b={at:c.V.gclk,hits:[]};
  a.beats.push(b);
  if(last)a.end=b.at;
  while(++i<ev.length){
    var q=ev[i];if(M.beatBoundary(q.t))break;
    if(q.t==='wiRaise'&&last&&q.id===a.id){
      a.raised=q.tid;a.from=q.from;
    }
    if(q.t!=='hit'||q.by!==a.id||q.type==='reflect'||!(q.v>0)||e.ids&&e.ids.indexOf(q.id)<0)continue;
    var w=c.V.vu[q.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.side)b.hits.push({id:q.id,x:w.x*16+8,y:w.y*16+12});
  }
  return b;
};
function weigh(c,ev,i){
  var a=c.balance,b=M.raisedBeat(c,ev,i);
  if(ev[i].t==='beat'&&b.hits.length)c.boom('slam').shake(a.big?.23:.14).stop(.04);
  else if(b.hits.length)c.sfx('runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aura',big),{guest:'aura',tier:big?5:4,own:1,
    motion:big?'저울을 세 번 기울여 혼불 부르기':'황동 저울에 추 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.59:.33).castPose(gold).sfx('chant');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,top=y-v.cam.y;
      var z=M.compact(v)?.71:big?1:.89;
      if(top>=55)z=Math.min(z,Math.max(.66,(top-36)/41));
      var edge=34*z;

      var ox=Math.max(v.cam.x+edge,Math.min(x+8*c.dx,v.cam.x+v.W/v.k-edge));
      var a=M.bindCast(c,'balance',weigh,{big:big,side:c.u.side,s:c.dx<0?-1:1,
        ox:ox,oy:y+(top<55?26*z:-Math.min(top-12*z,36+29*z)),z:z,wind:c.e.dur,beats:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('soulBalance',{a:a,dur:c.e.dur+.94});
    },cancel:M.cancelCast
  });
});
function gem(g,x,y,z,blue){
  place(g,x,y,0,z);
  poly(g,ink,[0,-8,6,-1,4,4,0,6,-5,3,-6,-1]);
  poly(g,blue?teal:violet,[0,-6,5,-1,3,3,0,5,-4,2,-5,-1]);
  poly(g,blue?ice:lilac,[0,-6,5,-1,1,0,0,5,-3,0,-5,-1]);
  poly(g,'#fffdeb',[0,-6,1,0,-3,0]);
  g.restore();
}

function pan(g,s,angle,sway,drop,small){
  place(g,s*22,0,-angle,1);
  var dx=13*Math.sin(sway),dy=13*Math.cos(sway);
  for(var j=-1;j<=1;j+=2){
    g.beginPath();g.moveTo(0,0);g.lineTo(dx+j*8,dy);
    g.lineWidth=2;g.strokeStyle=ink;g.stroke();g.lineWidth=1;g.strokeStyle=sun;g.stroke();
  }
  oval(g,0,0,2.5,2.5,ink);oval(g,0,0,1.5,1.5,gold);
  g.translate(dx,dy);
  if(drop>0)gem(g,0,-5-12*(1-drop),.86*drop,s<0);
  poly(g,ink,[-11,-1,11,-1,7,4,0,7,-7,4]);
  poly(g,bronze,[-9,0,9,0,6,3,0,5,-6,3]);
  poly(g,gold,[-9,0,9,0,4,2,-6,3]);
  if(!small)poly(g,sun,[-9,0,6,0,-6,2]);
  g.restore();
}
function balance(g,a,v,small){
  var n=a.beats.length,age=n?v.gclk-a.beats[n-1].at:0,calm=v.calmN;
  var sign=n===2?-1:1,load=n?1:out((v.gclk-a.at)/a.wind);
  var tilt=n?sign*(.27+.16*(1-out(age/.28))-.65*(1-out(age/.13))):-.16;
  var sway=n?sign*.18*Math.sin(20*age)*(1-ramp(age/.39)):0;
  if(calm){tilt=.2;sway=0;load=1;}
  place(g,a.ox,a.oy,0,a.z);g.scale(a.s,1);
  poly(g,ink,[0,-9,4,-3,2,12,6,16,10,17,11,21,-11,21,-10,17,-6,16,-2,12,-4,-3]);
  poly(g,bronze,[0,-7,3,-3,1,13,8,18,9,20,-9,20,-8,18,-1,13,-3,-3]);
  poly(g,gold,[0,-7,1,13,-5,17,-1,12,-2,-3]);
  poly(g,sun,[-8,18,8,18,-6,20]);
  place(g,0,0,tilt,1);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-4,17,-2,22,-5,26,0,19,3,5,3,0,6]);
    poly(g,gold,[0,-3,17,-1,22,-4,25,0,19,2,0,3]);
    poly(g,sun,[0,-3,17,-1,22,-4,18,1,0,0]);
    g.restore();
    pan(g,s,tilt,sway,s===1?load:a.big&&n>=2?1:0,small);
  }
  g.restore();
  oval(g,0,0,5,5,ink);oval(g,0,0,4,4,gold);
  gem(g,0,0,.55,n===2);
  g.restore();
}
function summon(a,v){
  var w=v.vu[a.raised];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.owner===a.id&&w.u.side===a.side?w:null;
}
X.kind('soulBalance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),t=a.end==null?-1:v.gclk-a.end,w=summon(a,v);
  g.save();
  g.globalAlpha*=1-ramp((t-.36)/.45);
  if(w){
    var x=w.x*16+8,y=w.y*16+14,k=v.calmN?.8:out(t/.53);
    var light=a.from==null?sun:ice;
    if(!small){
      var dx=x-a.ox,dy=y-a.oy;
      stroke(g,a.ox,a.oy,x,y,-23,3*(1-k),violet,light);
      gem(g,a.ox+dx*k,a.oy+dy*k-17*Math.sin(k*Math.PI),.76,a.from!=null);
    }
    for(var s=-1;s<=1;s+=2)
      stroke(g,x+s*(9+4*k),y-10*k,x,y+1,-s*6,4,bronze,light);
  }
  balance(g,a,v,small);
  var n=a.beats.length;
  if(n&&!v.calmN){
    var b=a.beats[n-1],d=out((v.gclk-b.at)/.24);
    if(d<1)for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],side=n===2?-1:1;
      stroke(g,h.x-8*side,h.y+2,h.x+9*side,h.y-6*d,6,6*(1-d),violet,n===2?ice:lilac);
    }
  }
  g.restore();
}});
M.solo.aura={floor:1,delay:.04,span:.87,
  scene:function(g,p){
    var a=p.balance;if(!a||a.cut||p.landed)return;
    for(var i=0;i<(a.big?3:1);i++)
      oval(g,a.ox+(a.big?i-1:0)*6,a.oy+24*a.z,2,1.5,i<a.beats.length?sun:bronze);
  },
  draw:function(g,p,t,v){
    var a=p.balance;if(!a||a.cut)return;
    var w=summon(a,v);if(!w)return;
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(1,.45);
    for(var i=0;i<3;i++){
      var k=out(t),r=19-9*k;
      place(g,0,0,i*Math.PI*2/3+k*1.35,1);
      stroke(g,r,-8,1,-r,-7,4,bronze,gold);
      gem(g,r,-6,.57,a.from!=null);
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin;
var ink='#071635',deep='#143176',blue='#166bcd',cyan='#12cddd',ice='#89fff3',foam='#f5ffff',gold='#ffe98b';
function land(c,events,i){
  var a=c.whale,ids=events[i].ids||[];
  a.mark=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.u.veil||w.gone||w.u.side===c.u.side)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0)a.hits.push({x:w.x*16+8,y:w.y*16+13});
    if(e.t==='status'&&(e.s==='wet'||e.s==='slow')&&w.u.st[e.s])
      a.signs.push({id:e.id,key:e.s,sign:w.u.st[e.s]});

    if(e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
      a.wakes.push({x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
  }
  c.boom('water');
  if(a.hits.length)c.shake(a.big?.26:.15).stop(a.big?.047:.032);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('youngu',big),{guest:'youngu',own:1,tier:big?5:4,
    motion:big?'대왕고래의 물기둥과 꼬리치기':'고래가 물 위로 뛰어오른다',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.34).castPose(cyan).sfx('water');
      var a=M.bindCast(c,'whale',land,{big:big,wind:c.e.dur,x:c.cx*16+8,y:c.cy*16+13,
        s:c.dx<-.01||Math.abs(c.dx)<.01&&!c.ally?-1:1,hits:[],signs:[],wakes:[]});
      if(c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('whaleSea',{a:a,dur:a.wind+1.06});
        c.fx('whaleDrops',{a:a,dur:a.wind+.81});
      }
    },cancel:M.cancelCast
  });
});

function whale(g,big,bend,fin,small){
  var h=bend*15,rim=big?gold:ice,back=big?deep:blue;
  g.lineJoin='round';
  place(g,-39,h,-bend*.52,1);
  g.beginPath();g.moveTo(4,0);g.bezierCurveTo(-1,-12,-11,-14,-23,-16);
  g.quadraticCurveTo(-17,-5,-8,0);g.quadraticCurveTo(-17,4,-20,15);
  g.bezierCurveTo(-8,12,-3,9,4,0);g.closePath();
  g.lineWidth=2;g.strokeStyle=ink;g.stroke();g.fillStyle=back;g.fill();
  stroke(g,-21,-15,2,0,-7,5,cyan,rim);stroke(g,-19,14,1,0,5,5,cyan,ice);
  g.restore();
  g.beginPath();g.moveTo(-41,h-2);
  g.bezierCurveTo(-34,h-3,-33,-7,-31,-13);g.quadraticCurveTo(-26,-12,-25,-8);
  g.bezierCurveTo(-8,-17,23,-22,38,-12);g.bezierCurveTo(50,-4,48,9,29,14);
  g.bezierCurveTo(-4,25,-26,h+3,-41,h+2);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.fillStyle=back;g.fill();
  g.beginPath();g.moveTo(-40,h);g.bezierCurveTo(-11,h-2,4,-3,45,0);
  g.bezierCurveTo(39,20,10,19,-7,13);g.quadraticCurveTo(-26,h+3,-40,h);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-26,h*.6+2);
  g.bezierCurveTo(3,8,31,5,45,-2);g.bezierCurveTo(46,12,11,25,-11,11);
  g.closePath();g.fillStyle=ice;g.fill();
  stroke(g,0,7,45,-3,12,11,foam,foam);
  for(var i=0;i<3;i++)stroke(g,6,8+i*3,43-i,1+i*2,5,1.4,blue,cyan);
  stroke(g,-28,-6,44,-5,-20,12,big?blue:cyan,ice);
  stroke(g,-18,-10,39,-11,-10,3,rim,foam);
  stroke(g,5,5,45,-3,5,2.6,ink,ink);
  if(!small){
    for(i=0;i<10;i++)oval(g,-22+4*i,-4-4*sin(i*2.42),i%3?.8:1.4,.78,ice);
    if(big)for(i=0;i<3;i++)star(g,1+11*i,-8-i%2*4,3.1-i*.36,gold);
  }
  oval(g,24,-1.5,3.1,3.1,ink);oval(g,24,-1.5,2,2,rim);oval(g,24,-1.5,1.55,1.6,ink);
  oval(g,24.7,-2.3,.8,.8,foam);
  place(g,8,5,fin,1);
  g.beginPath();g.moveTo(-6,-2);g.bezierCurveTo(-16,-1,-23,10,-34,12);
  g.bezierCurveTo(-20,17,-4,10,2,2);g.strokeStyle=ink;g.lineWidth=2.2;g.stroke();
  g.fillStyle=back;g.fill();stroke(g,-32,12,0,0,10,5,cyan,rim);
  g.restore();
}
function star(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,col,[0,-1,.21,-.23,.8,0,.21,.22,0,1,-.21,.22,-.8,0,-.21,-.23]);
  g.restore();
}

function breaker(g,x,y,s,z,small){
  place(g,x,y,0,z);g.scale(s,1);
  g.beginPath();g.moveTo(-22,0);g.bezierCurveTo(2,-3,-2,-25,18,-19);
  g.quadraticCurveTo(25,-17,24,-11);g.bezierCurveTo(16,-18,9,-2,25,1);
  g.quadraticCurveTo(3,7,-22,0);g.fillStyle=blue;g.fill();
  stroke(g,-19,0,16,-18,-3,10,cyan,ice);
  stroke(g,10,-16,22,1,12,6,cyan,foam);
  g.beginPath();g.moveTo(-4,-9);g.bezierCurveTo(4,-24,21,-24,25,-11);
  g.lineTo(20,-14);g.lineTo(21,-10);g.quadraticCurveTo(17,-16,13,-11);
  g.quadraticCurveTo(15,-17,6,-13);g.lineTo(8,-17);g.closePath();g.fillStyle=foam;g.fill();
  if(!small){
    oval(g,24,-20,2,1.7,foam);oval(g,29,-15,1,1,ice);
    stroke(g,-13,2,12,-4,-2,2,ice,foam);
  }
  g.restore();
}
function fountain(g,t,small){
  if(t<=0||t>=1)return;
  var k=sin(pi*t);
  for(var s=-1;s<=1;s+=2){
    var x=s*(7+17*t),y=5*t-16*k;
    stroke(g,0,0,x,y,-s*23*k,6*k,cyan,foam);
    oval(g,x,y,2*k,2.9*k,foam);
    if(!small)for(var i=0;i<4;i++)oval(g,x+(i-1)*3,y+(i%3-1)*6,1.4*k,1.8*k,ice);
  }
}
function breach(g,a,u,d,v,small){
  var big=a.big,dive=ramp(d/(big?.72:.55));
  if(dive>=1)return;
  var room=a.y-(v.cam?v.cam.y:0),lift=out((u-.12)/.88);
  var z=Math.min(small?.62:big?1:.73,Math.max(.42,room/78));
  var x=big?-13+14*lift+24*dive:-39+30*u+38*dive;
  var y=big?26-64*lift+62*dive:18-79*lift+86*dive;
  var ang=big?-.99+.78*ramp((u-.18)/.82)+1.32*dive:-.7+.79*u+.8*dive;
  var bend=big?sin(3.6*u-1.2)+.75*ramp((u-.8)/.2)-.85*dive:.6*sin(u*5-2)-.65*dive;
  place(g,0,0,0,z);
  g.beginPath();g.rect(-110,-117,220,119);g.clip();
  place(g,x,y,ang,1);
  if(big){g.save();g.translate(12,-16);fountain(g,((u-.48)*a.wind+d)/.63,small);g.restore();}
  whale(g,big,bend,-.36+.48*sin(u*4+d*8),small);
  g.restore();g.restore();
}
X.kind('whaleSea',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var hit=a.mark!=null,small=M.compact(v),calm=v.calmN;
  var age=hit?v.gclk-a.mark:0,d=calm&&hit?.14:age;
  var u=calm?.9:hit?1:sat((v.gclk-a.at)/a.wind);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);g.globalAlpha*=sat((1-f)*5);
  var r=15+22*out(u)+12*out(d*3);
  g.save();g.globalAlpha*=.54;
  oval(g,0,0,r,r*.36,deep);oval(g,0,0,r-2,r*.27,cyan);
  oval(g,-12*(1-u),0,r*.72,r*.2,ink);g.restore();
  breach(g,a,u,d,v,small);
  for(var s=-1;s<=1;s+=2){
    stroke(g,-r,0,r,0,s*22,3,cyan,foam);
    if(d<.73){
      var k=a.big?1.16:.76;
      breaker(g,s*(9+28*out(d*2)),5,s,k*(.24+.42*u+.45*out(d*8))*(1-ramp((d-.25)/.48)),small);
    }
  }
  g.restore();
  if(!hit||d>.5)return;
  for(var i=0;i<a.wakes.length;i++){
    var w=a.wakes[i],len=Math.hypot(w.dx,w.dy)*sat(d/.16);
    place(g,w.x,w.y,Math.atan2(w.dy,w.dx),1);g.globalAlpha*=1-ramp(d*2);
    stroke(g,0,0,len,0,0,8,blue,cyan);
    for(s=-1;s<=1;s+=2)stroke(g,0,0,len,s*3,s*7,3,ice,foam);
    g.restore();
  }
}});
X.kind('whaleDrops',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.mark==null)return;
  var d=v.calmN?.18:v.gclk-a.mark,k=out(d/.35),small=M.compact(v);
  g.save();g.globalAlpha*=sat((1-f)*6);
  if(!v.calmN&&d<.35)for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i];
    for(var s=-1;s<=1;s+=2)
      stroke(g,h.x,h.y,h.x+s*(5+8*k),h.y-9*sin(pi*d/.35),3*s,6*(1-k),cyan,foam);
  }
  for(i=0;i<a.signs.length;i++){
    var b=a.signs[i],w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.st[b.key]!==b.sign||b.sign.t<=0)continue;
    var x=w.x*16+8,y=w.y*16+15;
    if(b.key==='slow'){
      stroke(g,x-8,y-3,x+8,y-3,9,3,blue,gold);
      star(g,x,y+1,2.6,gold);
    }else{
      oval(g,x-6,y-2,1.8,2.1,cyan);oval(g,x-6.5,y-3,.8,.8,foam);
      if(!small)oval(g,x+6,y-3-3*sin(d*5),1.1,1.6,ice);
    }
  }
  g.restore();
}});
M.solo.youngu={floor:1,delay:.02,span:.94,
  scene:function(g,p){
    var a=p.whale;if(!a||a.cut||p.landed)return;
    stroke(g,a.x-33,a.y,a.x+33,a.y,-26,2,blue,ice);
  },
  draw:function(g,p,t){
    var a=p.whale;if(!a||a.cut||a.mark==null)return;

    for(var s=-1;s<=1;s+=2)for(var i=0;i<6;i++){
      var u=sat((t-i*.03)*1.21),r=sin(u*pi);
      var x=a.x+s*(12+u*(22+i*5)),y=a.y-r*(58-i*6);
      stroke(g,a.x+s*8,a.y,x,y,-s*25*r,6*r*(1-u),cyan,ice);
      star(g,x,y,3.4*r,i%2?gold:foam);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var ink='#17122d',steel='#466283',silver='#b6e1f9',copper='#b93620',gold='#ffa345';
var blue='#1777d9',ice='#52eaff',red='#d11854',rose='#ff6671',white='#ffffeb',mint='#7fffc0';
function read(c,events,i){
  var a=c.coil,e=events[i],ids=e.ids||[],last=e.t==='beat'&&e.last;
  var shot={at:c.V.gclk,hits:[]};
  a.shots.push(shot);
  if(last)a.end=shot.at;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;

    if(w.u.side===c.u.side){
      if(last&&a.big&&e.t==='gauge'&&e.by===a.id&&e.v>0)a.gifts.push({id:e.id,n:e.v});
      continue;
    }
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      shot.hits.push({x:w.x*16+8,y:w.y*16+11});
    if(last&&e.t==='status'&&e.s==='slow')a.slow.push({id:e.id,sign:w.u.st.slow});
    if(last&&e.t==='gauge'&&e.by===a.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
  if(!shot.hits.length)return;
  if(last)c.boom('zap').shake(a.big?.2:.1).stop(a.big?.046:.026);
  else c.sfx('runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('widow',big),{guest:'widow',tier:big?5:4,own:1,
    motion:big?'두 코일로 네 번 쏘고 아군에 전기 보내기':'전기 침을 한 번에 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.54:.29).castPose(big?rose:ice);
      var v=c.V,o=c.e.from||[c.ux,c.uy],x=o[0]*16+8,y=o[1]*16+11;
      var left=x-(v.cam?v.cam.x:0),top=y-(v.cam?v.cam.y:0),width=v.W/v.k;
      var a=M.bindCast(c,'coil',read,{big:big,x:x,y:y,wind:c.e.dur,
        side:left>width/2?-1:1,down:v.H/v.k-top<43?-1:1,both:Math.min(left,width-left)>64,
        shots:[],slow:[],loss:[],gifts:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('coilStrike',{a:a,dur:a.wind+.84});
    },cancel:M.cancelCast
  });
});

function spindle(g,push,q,hot,small){
  var tint=hot?rose:ice,base=hot?red:blue;
  poly(g,ink,[-17,-8,-12,-10,-9,-8,-9,-5,8,-5,10,-8,15,-8,13,0,15,8,10,8,8,5,-9,5,-9,8,-12,10,-17,8]);
  poly(g,steel,[-15,-7,-11,-8,-10,-4,10,-4,10,4,-10,4,-11,8,-15,7]);
  poly(g,silver,[-15,-7,-11,-8,-11,-5,-15,-4]);
  for(var i=0;i<4;i++){
    var x=-8+i*(4.2+push*.6),lit=4*q>i;
    oval(g,x,0,3,8,ink);oval(g,x,0,2.2,7,lit?base:copper);
    oval(g,x+.45,-1,1.42,5.8,lit?tint:gold);
    if(!small)oval(g,x+.62,-4,1,1.6,white);
  }
  g.translate(2*push,0);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(1,s);
    poly(g,ink,[7,2,9,9,14,9,20,4,17,2]);
    poly(g,base,[8,3,10,8,13,8,19,4,14,5]);
    poly(g,tint,[11,7,13,7,18,4,12,5]);
    g.restore();
  }
  poly(g,ink,[8,-3,15,-3,24+8*push,0,15,3,8,3]);
  poly(g,silver,[9,-2,15,-2,24+8*push,0,9,2]);
  poly(g,white,[9,-2,15,-2,24+8*push,0,9,0]);
}
function arc(g,x,y,dx,dy,s,w,col,tint){
  var len=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(len*.42,-s*3);g.lineTo(len*.37,s*2);
  g.lineTo(len*.76,-s);g.lineTo(len*.7,s*3);g.lineTo(len,0);
  g.lineJoin='round';g.strokeStyle=col;g.lineWidth=w+1.4;g.stroke();
  g.strokeStyle=tint;g.lineWidth=w;g.stroke();g.restore();
}

function launch(g,a,n,dt,q,small,still){
  for(var i=0;i<(a.big?2:1);i++){
    var active=n&&(a.end!=null||i===(n-1)%2);
    var kick=active?(still?.45:1-ramp(dt/.19)):0;
    var s=a.side*(i&&a.both?-1:1),r=still?1:out(q*2);
    var x=s*(57+6*(1-r)-5*kick),y=a.down*(i&&!a.both?-24:24+10*(1-r));
    var len=Math.hypot(x,y),k=(small?.68:.88)*(.69+.31*r);
    place(g,x,y,Math.atan2(-y,-x),k);
    if(kick)arc(g,23+10*kick,0,len/k-23-10*kick,0,i?-1:1,1+kick,i?red:blue,white);
    spindle(g,kick,n?kick:q,i,small);g.restore();
  }
}
function target(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
X.kind('coilStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.shots.length,b=a.shots[n-1],still=v.calmN,small=M.compact(v);
  var dt=still?.08:b?v.gclk-b.at:0,t=a.end==null?-1:still?.22:v.gclk-a.end;
  g.save();g.globalAlpha*=B.sat((1-f)*5);
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.16)/.32);
  launch(g,a,n,dt,still?1:(v.gclk-a.at)/a.wind,small,still);
  g.restore();
  if(b&&dt<.25){
    var wave=out(dt/.25),hot=a.big&&n%2===0;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],dx=h.x-a.x,dy=h.y-a.y,s=(i+n)%2?-1:1;
      g.save();g.globalAlpha*=1-ramp(dt/.25);
      arc(g,a.x,a.y,dx,dy,s*(1-wave),small?1:1.7,hot?red:blue,white);
      place(g,h.x,h.y,Math.atan2(dy,dx)+s*.45,1);
      poly(g,ink,[5,0,-6,-4,-4,0,-6,4]);
      poly(g,hot?rose:ice,[5,0,-5,-3,-2,0,-5,3]);
      if(!small)B.spark(g,4,0,(a.end!=null?8:5)*(1-wave),white,1);
      g.restore();g.restore();
    }
  }
  if(t>=0)charge(g,a,v,t,small);
  g.restore();
}});
function charge(g,a,v,t,small){
  var q=ramp(t/.43),i,w,h,s;
  for(i=0;i<a.slow.length;i++){
    h=a.slow[i];w=target(v,h.id);
    if(!w||!h.sign||w.u.st.slow!==h.sign||h.sign.t<=0)continue;
    place(g,w.x*16+8,w.y*16+14,0,1);
    for(s=-1;s<=1;s+=2)stroke(g,-9,s*2,9,-s*2,s*(8-4*q),3,blue,ice);
    g.restore();
  }
  for(i=0;i<a.loss.length;i++){
    h=a.loss[i];w=target(v,h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+12+7*q,0,.62+.01*h.n);
    poly(g,ink,[-5,-3,0,-1,5,-3,0,4]);poly(g,rose,[-4,-2,0,0,4,-2,0,3]);
    g.restore();
  }
  for(i=0;i<a.gifts.length;i++){
    h=a.gifts[i];w=target(v,h.id);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+14;
    if(!small)stroke(g,a.x,a.y,x,y,10,4*(1-q),blue,mint);
    place(g,x,y+5-5*q,0,.7+h.n*.019);
    poly(g,ink,[-7,3,0,-5,7,3,0,1]);poly(g,mint,[-6,2,0,-4,6,2,0,0]);
    g.restore();
  }
}
M.solo.widow={floor:1,delay:.04,span:.68,
  scene:function(g,p){
    var a=p.coil;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x-16,a.y,a.x+16,a.y,s*(8+11*(1-p.h)),2,s===1&&a.big?red:blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.coil;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.gifts.length;i++){
      var w=target(v,a.gifts[i].id);if(!w)continue;
      var dx=w.x*16+8-a.x,dy=w.y*16+14-a.y;
      place(g,a.x,a.y,Math.atan2(dy,dx),1);
      var x=Math.hypot(dx,dy),k=out(t);
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,0,x,0,s*18,4*(1-t),blue,mint);
        B.spark(g,x*k,36*s*k*(1-k),5*(1-t),white,1);
      }
      g.restore();
    }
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
