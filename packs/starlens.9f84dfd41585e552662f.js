
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#181631',night='#22215a',blue='#4354a6',violet='#bca5ff',sky='#96cfff',white='#fffde1';
var gold='#ffcd55',bronze='#ad5828',stone='#c0b09c',edge='#77728a',jade='#09a783',mint='#8cffe0';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gem(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,ink,[0,-1.2,.47,-.46,1.1,0,.47,.46,0,1.2,-.47,.46,-1.1,0,-.47,-.46]);
  B.spark(g,0,0,1,c,1);B.spark(g,0,0,.58,white,1);g.restore();
}

function seat(v,x,y){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var s=x-l<=w*.5?1:-1;
  if(h>160&&t+h-y>84)y+=37;
  return [Math.max(l+32,Math.min(l+w-32,x+65*s)),Math.max(t+36,Math.min(t+h-34,y-8))];
}
function watch(g,a,t,d,small,calm){
  var k=calm?1:out(t/.35),u=calm?1:out(d/.41),i;
  oval(g,0,25,20,4,ink);rect(g,-17,20,34,5,edge);rect(g,-16,20,31,2,white);

  for(i=0;i<27;i++){
    var f=i/26,w=7+7*(1-f)*(1-f),y=20-1.43*i-4*(1-k);
    rect(g,-w-.8,y-1.9,w*2+1.6,2,ink);
    rect(g,-w,y-1.7,w*2,1.32,edge);rect(g,-w,y-1.7,w*1.53,1.32,stone);
    if(!small){
      rect(g,-w+1,y-1.7,w*.33,.79,white);
      for(var j=-1;j<=1;j++)rect(g,w*(j*.54+(i%2?.25:0)),y-1.8,.6,1.42,ink);
    }
  }
  for(i=0;i<2;i++){
    rect(g,-10-i,-20-i*3,20+2*i,3.8,ink);
    rect(g,-9-i,-19-i*3,18+2*i,1.8,stone);rect(g,-9-i,-19-i*3,8,1,white);
  }
  rect(g,-4,-6,8,10,ink);rect(g,-3,-5,6,8,gold);rect(g,-2,-4,4,6,white);
  if(!small)B.glow(g,0,-1,13+7*(1-u),gold,.62);
  else B.spark(g,0,-1,6,gold,.85);
  for(i=0;i<2;i++){
    var x=i?19:-19,b=i?-18:-25;
    if(i>=a.n){B.ring(g,x,b,2.8,1.2,sky,.9);continue;}
    var q=i===a.n-1?u:1;
    stroke(g,x,b,0,-1,i?10:-10,1.8,bronze,gold);
    if(!calm&&q<1)B.spark(g,x*(1-q),b+(Math.abs(b)-1)*q,4,white,1);
    gem(g,x,b,5+1.4*(1-q),gold);
  }
}

var course=[[-17,-12],[-10,4],[0,-6],[10,7],[19,-9]];
function skyMap(g,a,t,d,small,calm){
  var f=calm?1:out(d/.36),i;
  oval(g,0,0,30,30,ink);oval(g,0,0,27,27,night);
  B.ring(g,0,0,29,1.5,gold,1);B.ring(g,0,0,25,.9,sky,.76);
  if(!small){
    place(g,0,0,t*.25,1);
    for(i=0;i<24;i++){
      g.rotate(pi/12);rect(g,-.5,-28,1,i%3?1.4:3,i%3?sky:gold);
      var q=4+17*X.hs(i,18);oval(g,0,q,.52,.52,sky);
    }
    g.restore();
    B.glow(g,0,0,23,blue,.65);
  }
  for(i=0;i<5;i++){
    var p=course[i],b=course[i-1],lit=i<a.n;
    if(i)B.line(g,b[0],b[1],p[0],p[1],lit?1.5:.7,lit?gold:sky,lit?1:.5);
    if(!lit){B.ring(g,p[0],p[1],2.5,1,sky,.76);continue;}
    gem(g,p[0],p[1],3.4+i*.44+(a.n===i+1?(1-f)*2:0),gold);
  }
  var angle=pi*(1.23+a.n*.306-.306*(1-f));
  gem(g,28*cos(angle),28*sin(angle),4,mint);
  for(i=-1;i<=1;i+=2)stroke(g,0,22,22*i,1,i*20,4,blue,sky);
  if(a.fin)gem(g,0,-17,5,gold);
}
function live(v,id,side){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.side===side&&v.onScreen(w.x,w.y)?w:null;
}
X.kind('starLens',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var loc=seat(v,a.x,a.y),x=loc[0],y=loc[1],i,w;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-(a.big?.24:.39))/.41);
    if(!small&&d<.4){
      for(i=0;i<a.heals.length&&i<8;i++){
        w=live(v,a.heals[i],a.side);if(!w)continue;
        stroke(g,x,y,w.x*16+8,w.y*16+15,(i%2?1:-1)*17,(1-d/.4)*4,jade,mint);
      }
    }
    place(g,x,y,0,calm?1:.7+.3*out(t/.31));
    if(a.big)skyMap(g,a,t,d,small,calm);else watch(g,a,t,d,small,calm);
    g.restore();
  }finally{g.restore();}
}});

X.kind('starGuard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lowFx||v.lite||v.fxK<1;
  var i,j,s,w,u=calm?1:out(d/.34);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.43)/.35);
    for(i=0;i<a.guards.length;i++){
      var b=a.guards[i];
      w=live(v,b.id,a.side);
      if(!w||w.u._wDg!==b.guard||!b.guard.n||b.guard.t<=v.sim.t)continue;
      var named=v.sel===b.id&&!v.skillPreview;
      place(g,w.x*16+(named?17:8),w.y*16+(named?10:15),0,named?.9:1);
      stroke(g,-7,-2,7,-2,6,4,bronze,gold);
      for(j=0;j<b.guard.n;j++)gem(g,b.guard.n===1?0:j?3.5:-3.5,1,3.3,gold);
      g.restore();
    }
    if(d<.4)for(i=0;i<a.heals.length;i++){
      w=live(v,a.heals[i],a.side);if(!w)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      g.globalAlpha*=1-ramp((d-.1)/.3);
      for(s=-1;s<=1;s+=2){
        var h=(a.big?4+a.n:6)*u;
        stroke(g,s*3,0,s*7,-h,s*5,4,jade,mint);
        if(!small)B.spark(g,s*7,-h,2.5,white,1);
      }
      g.restore();
    }
    if(t<.56)for(i=0;i<a.clears.length;i++){
      w=live(v,a.clears[i],a.side);if(!w)continue;
      var k=calm?.54:out(t/.56);
      for(s=-1;s<=1;s+=2){
        place(g,w.x*16+8+s*(6+k*7),w.y*16+10+5*k,s*k,1);
        g.globalAlpha*=1-ramp(t/.56);
        poly(g,violet,[-2,-4,2,-2,0,3,-3,1]);B.spark(g,0,-3,3,white,1);g.restore();
      }
    }
  }finally{g.restore();}
}});
function readBeat(c,events,i){
  var a=c.lens;
  while(++i<events.length){
    var e=events[i];
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
    if(e.t==='wiMark'&&e.k==='dodge'&&e.id===c.u.id){
      e.ids.forEach(function(id){
        var w=c.V.vu[id];
        if(w&&w.u._wDg)a.guards.push({id:id,guard:w.u._wDg});
      });
    }
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)a.heals.push(e.id);
    if(e.t==='cleanse')a.clears.push(e.id);
  }
}
function pulse(c,last){
  var a=c.lens;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.heals=[];
  if(last)c.boom('holy').light(c.ux,c.uy,29,gold,.44,.32);
  else c.sfx(a.n===1?'guard':'runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seondeok',big),{tier:big?5:4,guest:'seondeok',own:1,
    motion:big?'다섯 별이 이어져 금관이 된다':'첨성대 창에 별 두 개가 빛난다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=readBeat;
      var duration=c.S.beats[0]+.93;
      var a=c.lens={big:big,side:c.u.side,x:c.ux*16+8,y:c.uy*16+8,at:c.V.gclk,mark:c.V.gclk,
        n:0,heals:[],guards:[],clears:[],fin:false,cancel:false};
      c.dim(.49).castPose(gold).sfx('starFall');
      c.fx('starLens',{a:a,dur:duration});c.fx('starGuard',{a:a,dur:duration});
    },
    pulse:function(c){pulse(c,false);},beat:function(c,i,last){pulse(c,last);},
    cancel:function(c){
      c.lens.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});

M.solo.seondeok={floor:1,delay:.14,span:1.05,
  scene:function(g,p){
    if(!p.landed)B.spark(g,p.x+8,p.y+5,3+sin(p.t*5),gold,1);
  },
  draw:function(g,p,t,v){
    var origin=seat(v,p.from[0]*16+8,p.from[1]*16+8),u=ramp(t/.49),h=sin(pi*t);
    place(g,origin[0],origin[1]-3*h,0,1);
    for(var i=0;i<5;i++){
      var a=course[i],z=i-2,x=a[0]+(z*11-a[0])*u,y=a[1]-(a[1]+18-Math.abs(z)*6)*u;
      stroke(g,x*.72,15,x,y,-z*3,5*u,bronze,gold);
      if(i%2===0){
        stroke(g,x*.82,9,x-5,y+5,-2,3*u,bronze,gold);
        stroke(g,x*.82,9,x+5,y+5,2,3*u,bronze,gold);
      }
      gem(g,x,y,4.6,gold);
      if(u>.42){
        place(g,x+3,y+7,.56*sin(10*t+i),u);
        oval(g,0,0,2,2,mint);stroke(g,-1,0,3,5,3,4,jade,mint);g.restore();
      }
    }
    if(u>0){
      g.globalAlpha*=u;
      poly(g,ink,[-21,9,21,9,19,20,-19,20]);poly(g,gold,[-20,10,20,10,18,19,-18,19]);
      rect(g,-18,12,36,5,bronze);
      for(i=-2;i<=2;i++)gem(g,i*7,14.5,3,i?mint:white);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var box=P.rect,stamp=P.stamps(true),sin=Math.sin,pi=Math.PI,ink='#21162e',wine='#891d36',red='#ed313b',
  gold='#ffbb42',cream='#ffefb9',paper='#fffce2',tan='#d28a48',sea='#103052',jade='#71fbdf',wood='#914029';

var type=['f1111','f1f11','26996','f888f','f8f8f','8888f','99f9f',
  'f555f','f999f','f2269','2f269','22269','f0696','2f696',
  '06996','f1f8f','0269f','00200','000f0','22222','0222f',
  '44744','f2220','11f11','0555f','47474','f5550','17171'];
function glyph(g,i,x,y,c){
  g.fillStyle=c;
  for(var j=0;j<5;j++){
    var row=parseInt(type[i][j],16);
    for(var k=0;k<4;k++)if(row&(8>>k))g.fillRect(x+k,y+j,1,1);
  }
}

var title=[
  ['3050','1272','243353646556362524','0878','4849','1a1b8b'],
  ['0050550500','8087','181b8b'],
  ['0050','3155','3105','8086','5282','293868797a6b3b2a29'],
  ['112060717364241311','0787','191b7b7919']
];
function letter(g,i,x,y,z,c){
  place(g,x,y,0,z);g.strokeStyle=c;g.lineCap='square';g.lineWidth=1.13;
  g.beginPath();
  for(var j=0;j<title[i].length;j++){
    var s=title[i][j];
    g.moveTo(parseInt(s[0],16)-4,parseInt(s[1],16)-5.5);
    for(var k=2;k<s.length;k+=2)g.lineTo(parseInt(s[k],16)-4,parseInt(s[k+1],16)-5.5);
  }
  g.stroke();g.restore();
}

function leaf(g,big){
  poly(g,ink,[-1,-13,9,-19,40,-17,45,16,10,17,0,21]);
  poly(g,big?sea:wine,[0,-11,10,-17,39,-15,43,15,10,15,0,19]);
  poly(g,big?'#15999b':red,[1,16,11,12,42,10,43,14,10,15,1,18]);
  poly(g,wood,[0,10,39,6,40,12,9,13,0,17]);
  poly(g,gold,[0,10,40,8,40,10,10,11,0,15]);
  poly(g,paper,[0,-12,7,-17,18,-19,37,-17,40,8,10,9,0,14]);
  poly(g,cream,[0,-12,9,-17,7,10,0,14]);
  poly(g,tan,[0,-12,4,-14,2,13,0,14]);
  poly(g,gold,[37,14,42,9,43,15]);
  if(big){
    box(g,5,-15,31,24,tan);box(g,5,-16,31,24,sea);
    for(var j=0;j<4;j++)box(g,7,-11+j*6,27,1,'#286383');
  }else{
    for(var i=-1;i<=1;i+=2)box(g,6,-4+i*10,29,.8,tan);
    box(g,34,4,3,4,red);box(g,35,5,1,2,paper);
  }
}
function book(g,a,x,y,t,d,still){
  var big=a.big,q=still?1:out(t/(big?.23:.11)),lift=sin(pi*q),i;
  var jump=still||!a.n?0:1-out(d/.17);
  place(g,x,y+jump*2,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.transform(s*(.1+.9*q),-.37*lift,0,1,0,0);
    stamp(g,big?'tray':'paper',-1,-20,47,42,leaf,big);
    g.scale(s,1);
    if(big){
      for(i=0;i<4;i++){
        var n=i*2+(s<0?1:2);
        if(a.n<n)break;
        for(var j=0;j<(s<0?4:3);j++){
          var first=s<0?0:4;
          glyph(g,i*7+first+j,(s<0?-33:11)+j*(s<0?7:8),-15+6*i,n===a.n?cream:jade);
        }
      }
    }else{
      for(i=s<0?0:2;i<(s<0?2:4)&&i<a.n;i++)
        letter(g,i,(i-1.5)*15+s*5,-4,1.23,i===a.n-1?wine:ink);
    }
    g.restore();
  }
  poly(g,ink,[-3,11,3,11,4,25,0,22,-3,25]);
  poly(g,red,[-2,11,2,11,3,23,0,21,-2,23]);box(g,-2,16,4,2,gold);
  g.restore();
}
function scroll(g,x,y,d,still){
  var w=still?42:42*out(d/.24);if(w<1)return;
  place(g,x,y,0,1);
  box(g,-w,-11,2*w,23,ink);box(g,-w,-10,2*w,20,tan);
  box(g,-w,-9,2*w,17,paper);
  for(var s=-1;s<=1;s+=2){
    var u=s*w;
    box(g,u-3,-14,6,28,ink);box(g,u-2,-13,4,26,gold);
    box(g,u-2,-10,4,20,wine);box(g,u-1,-9,2,18,red);box(g,u-1,-12,3,1,cream);
  }
  if(w>36)for(var i=0;i<4;i++)letter(g,i,(i-1.5)*18,-.5,1.16,ink);
  if(w>40){box(g,34,2,4,5,red);box(g,35,3,2,3,paper);box(g,36,4,1,1,red);}
  g.restore();
}

function mold(g,big){
  box(g,-5,-6,10,13,ink);box(g,-4,-5,8,11,wood);box(g,-4,-5,8,9,gold);
  box(g,-3,-4,6,7,big?sea:wine);box(g,-4,-5,6,1,paper);
  box(g,3,-4,1,8,tan);box(g,-4,4,8,1,tan);box(g,-3,4,1,2,cream);box(g,2,4,1,2,cream);
}
function shower(g,a,x,y,t,d,next,small){
  var big=a.big,n=a.n-(next?0:1),end=n===a.times.length-1;
  if(n<0||n>=a.times.length||!next&&d>(end?.44:.16))return;
  var span=a.times[n]-(a.times[n-1]||0),q=next?ramp((t-a.times[n]+span)/span):0;
  var z=next?0:out(d/(end?.44:.16)),h=next?1-q*q:sin(pi*z),s=n%2?1:-1;
  var size=big?(s<0?4:3):7,first=big?7*Math.floor(n/2)+(s>0?4:0):n*7;
  place(g,x,y+9,0,1);
  g.globalAlpha*=next?out(q*4):1-z;
  for(var j=0;j<size;j++){
    var i=j-(size-1)/2;
    var dx=i*(big?14:10)*(1+.85*z)+(big?s*37*h:0),dy=-3+Math.abs(i)*1.5;
    dy-=h*(next?(big?33:41)+5*(j%3):end?33:14);
    if(!small&&next)stroke(g,dx,dy,dx+(big?s*14:0),dy-18,0,3.3*q,big?jade:gold,paper);
    place(g,dx,dy,h*(big?s*.66:i*.17),(big?1.12:.87)*(end?1.14:1));
    stamp(g,big?'blue':'red',-5,-6,10,13,mold,big);
    glyph(g,first+j,-2,-3,big?jade:paper);g.restore();
  }
  g.restore();
}
function splash(g,big){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,3,4,-7,5,-2,17,-5,10,0,14,2,6,2]);
    poly(g,big?jade:gold,[0,2,4,-5,4,0,15,-4,8,0,11,1,6,1]);
    poly(g,paper,[0,2,4,-1,10,-2,6,1]);
    box(g,9,-6,2,2,ink);box(g,13,-8,1,1,gold);g.restore();
  }
}

function seal(g,a,w,v,front,name,pose){
  var h=!v.calmN&&pose==='hit'?1.26:1;
  place(g,-3,-3,.18,h*.55);
  box(g,-4,-4,8,8,ink);box(g,-3,-3,6,6,red);glyph(g,6,-2,-2,cream);g.restore();
}
function slip(g,redSeal){
  box(g,-6,-4,12,8,ink);box(g,-5,-3,10,6,paper);
  box(g,-4,-2,5,1,wood);box(g,-4,0,4,1,wood);
  box(g,1,-1,3,3,redSeal?red:sea);box(g,2,0,1,1,cream);
}
function cuff(g,a,w,v,front,name,pose){
  if(!v.calmN&&v.gclk-a.mark<.45+a.gifts.indexOf(w.u.id)*.023)return;
  var q=M.wrist(w.rally,name,v.calmN?'':pose),l=!v.calmN&&w.lunge,k=l?sin(pi*l.t):0;
  place(g,q.x,q.y,q.angle-.15-.54*k,q.z*(.57+.18*k));
  if(k)stroke(g,0,0,25*k,-5,7,6,wine,gold);
  slip(g,true);g.restore();
}
function notes(g,a,v,x,y,d,still,sealed){
  var ids=sealed?a.gifts:a.ink;
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];if(!w||w.u.dead||w.u.veil||w.gone)continue;
    if(sealed){var r=M.worn(v,w,'rally');if(!r||r.a!==a)continue;}
    var t=still?1:ramp((d-i*.023)/.37);if(!t||sealed&&t>=1)continue;
    var h=sin(pi*t),s=i%2?1:-1,dx=w.x*16+8+(w.u.face<0?-4:4)-x,dy=w.y*16+5-y;
    place(g,x+t*dx+23*h*s,y+t*dy-29*h,h*s,.65+h*.6);
    slip(g,sealed);g.restore();
  }
}

function read(c,events,i){
  var a=c.press,b=events[i];
  if(!b.last)return;
  while(++i<events.length){
    var e=events[i],w=c.V.vu[e.id];
    if(M.beatBoundary(e.t))break;
    if(e.t==='buff'&&e.s==='atk'&&M.bestow(c,events,i,'atk',cuff))a.red[e.id]=true;
    if(e.t==='status'&&e.s==='mark'&&w&&b.ids.indexOf(e.id)>=0&&M.activeStatus(c,w,events,i,a.power))
      M.clasp(c,w,'st','mark',seal);
  }
  a.gifts=Object.keys(a.red).slice(0,8);
}
D.printshop={
  open:function(c,big){
    var a=M.bindCast(c,'press',read,{big:big,n:0,fin:false,cancel:false,mark:c.V.gclk,times:M.beatTimes(c.S),
      power:c.S.eff.find(function(e){return e.s==='mark';}).p,marks:[],red:Object.create(null),gifts:[],ink:[]});
    c.windup=c.v&&c.v.skp;
    c.V.sim.units.forEach(function(u){
      if(u!==c.u&&u.ult&&!u.dead&&u.side===c.u.side&&a.ink.length<8)a.ink.push(u.id);
    });
    c.fx('typePress',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.S.beats[0]+1.13});
  },
  press:function(c,last){
    var a=c.press;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.marks.length=0;
    c.hits(function(x,y,i,u){if(!u.veil)a.marks.push([x*16+8,y*16+13,u.id]);},13);
    if(last)c.boom('holy').light(c.cx,c.cy,42,gold,.72,.34).stop(.04);
    else if(!a.big||a.n%2)c.sfx('runeTick');
  },
  stop:function(c){c.press.cancel=true;M.cancelCast(c);}
};
D.skfx.kind('typePress',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,still=v.calmN,small=M.compactCast(v);
  var left=v.cam.x,top=v.cam.y,right=left+v.W/v.k,bottom=top+v.H/v.k;
  var cx=w.x*16+8,cy=w.y*16+8,s=x>=cx?-1:1;
  var bx=Math.max(left+46,Math.min(right-46,cx+42*s)),by=cy-top>60?cy-(v.skillPreview?Math.min(48,cy-top-21):37):cy+37;
  var sx=Math.max(left+46,Math.min(right-46,x)),sy=bottom-y>49?y+36:y-39;
  if(Math.abs(bx-sx)<88&&Math.abs(by-sy)<39)sy=by>y?Math.max(top+15,y-39):Math.min(bottom-15,y+36);
  g.save();
  if(a.fin)g.globalAlpha*=1-ramp((d-.58)/.38);
  book(g,a,bx,by,t,d,still);
  if(t<.59&&a.ink.length){
    g.save();g.globalAlpha*=1-ramp((t-.4)/.19);
    notes(g,a,v,bx,by,t*1.3,still,false);g.restore();
  }
  if(!still&&!a.fin)shower(g,a,x,y,t,d,true,small);
  if(a.n){
    if(!still)shower(g,a,x,y,t,d,false,small);
    if(d<.23){
      var q=still?1:out(d/.17);
      for(var i=0;i<a.marks.length;i++){
        var pt=a.marks[i];
        place(g,pt[0],pt[1],0,(a.fin?1.05:.63)*(.72+.36*q));
        g.globalAlpha*=1-ramp((d-.05)/.18);
        stamp(g,a.big?'wet':'dry',-18,-9,36,13,splash,a.big);g.restore();
      }
    }
  }
  if(a.big&&a.fin){
    scroll(g,sx,sy,d,still);
    notes(g,a,v,sx,sy,d-.08,still,true);
  }
  g.restore();
}});

M.solo.sejong={delay:.04,span:.81,floor:1,
  scene:function(g,p){
    if(p.landed||!p.press||p.press.cut)return;
    var s=p.tx>=p.x?-1:1;
    place(g,p.x+10*s,p.y+3,-s*(.23+.12*sin(p.t*10)),.88);
    box(g,-2,-27,4,23,ink);box(g,-1,-26,2,21,gold);box(g,-2,-9,4,2,red);
    poly(g,paper,[-2,-6,2,-6,3,0,0,6,-3,0]);poly(g,ink,[-3,-2,0,1,3,-2,0,7]);
    P.oval(g,0,6,1.3,1.8,p.aw?jade:red);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.press;if(!a||!a.fin||!M.visibleCaster(v,a))return;
    var r=24+19*out(t*2.3)+3*t;
    place(g,p.tx,p.ty+6,0,r/43);g.scale(1,.69);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      box(g,-43,-43,86,10,sea);box(g,-43,-43,86,2,gold);box(g,-33,-34,66,1,jade);
      box(g,-41,-41,6,6,wine);box(g,-40,-40,4,4,cream);box(g,-39,-39,2,2,red);
      for(var j=0;j<7;j++)glyph(g,i*7+j,j*10-32,-40,t*36>i*7+j?cream:jade);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#181329',iron='#404460',wood='#8e3521',red='#e83217',fire='#ff7623',gold='#ffca50';
var ivory='#fff5cb',aqua='#77fff3',blue='#137fa0',bronze='#c27637',lead=.55;
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
var stamp=P.stamps(true),shipScale=1.62;
function strike(c,last){
  var a=c.wheel;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];a.times.push(a.mark);
}

function readBeat(c,events,i){
  var a=c.wheel,seen=Object.create(null),wet=false;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='wiMore'&&e.id===c.u.id&&e.k==='vWater')wet=true;
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    var h=seen[e.id],w=c.V.vu[e.id];
    if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===c.u.id&&(!e.series||e.series===c.qid)){
      if(h)h.more=true;
      else{
        h=seen[e.id]={id:e.id,x:(w.x-a.x)*16,y:(w.y-a.y)*16};
        a.hits.push(h);
      }
    }
    if(h&&e.t==='status'&&e.s==='burn')h.burn=true;
  }
  a.wet=wet;
  if(!a.hits.length)return;
  a.blows.push({i:a.n-1,at:a.mark,last:a.fin});
  if(a.fin){
    c.boom('boom').light(a.x,a.y,39,fire,.55,.31);
    if(!c.calm)c.shake(a.big?.35:.2).stop(.05);
  }else if(!a.big||a.n%3===0)c.sfx('boom');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('choemuseon',big),{tier:big?5:4,guest:'choemuseon',own:1,
    motion:big?'화포 배가 세 발씩 세 차례 쏜다':'화통에서 불화살 세 발이 날아간다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var v=c.V,delay=c.e.fall||c.S.fall.delay,s=c.dx<0?-1:1;
      var plan=M.beatTimes(c.S).map(function(t){return t+delay;});
      var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
      var pad=big?51:28,x=Math.max(l+pad,Math.min(l+w-pad,c.ux*16+8-(big?48:34)*s));
      var y=Math.max(top+(big?67:43),Math.min(top+h-(big?21:32),c.uy*16+8+(big?10:0)));
      c.dim(.64).castPose(fire).sfx('charge').light(c.ux,c.uy,23,gold,.4,.34);
      var a=M.bindCast(c,'wheel',readBeat,{big:big,s:s,x:c.cx,y:c.cy,dx:x-c.cx*16-8,dy:y-c.cy*16-8,
        sim:v.sim,mark:v.gclk,plan:plan,times:[],blows:[],hits:[],n:0,fin:false,cancel:false});
      c.fx('firewheel',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:plan[plan.length-1]+.72});
      c.fx('choemuseon_blast',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:plan[plan.length-1]+.62});
      plan.forEach(function(at,i){
        if(!big||i%3===0)c.at(at-lead,function(){if(!a.cancel&&!v.sim.result)c.boom('fire');});
      });
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.wheel.cancel=true;M.cancelCast(c);
    }
  });
});
function flare(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,red,[0,0,-.55,-.74,.08,-.55,.39,-1.42,.61,-.38,.95,-.66,.61,0]);
  poly(g,gold,[-.13,0,.25,-.86,.48,0]);g.restore();
}
function barrel(g){
  box(g,-14,-6,34,12,ink);box(g,-13,-5,32,10,iron);box(g,-12,-4,31,2,'#a9c7c7');
  for(var i=0;i<4;i++){
    var x=i*9-10;
    box(g,x-1,-7,5,14,ink);box(g,x,-6,3,12,bronze);box(g,x,-5,3,4,gold);
  }
  oval(g,21,0,2,6,ink);oval(g,21,0,1.3,4,fire);
}

function tube(g,t,k,port,calm){
  oval(g,-2,28,24,4,ink);
  poly(g,ink,[-22,22,-9,-22,-3,-22,14,22]);poly(g,wood,[-19,20,-7,-18,10,20]);
  box(g,-5,-20,6,40,ink);box(g,-4,-20,2,40,bronze);
  for(var i=0;i<3;i++){
    var hit=port===i?k:0,z=i-1;
    place(g,z*4,z*18-5,calm?-.6:-.27-.33*out((t-i*.07)/.36),1.14);
    g.translate(-6*hit,0);
    stamp(g,'tube',-15,-8,39,16,barrel);
    if(hit){place(g,20,0,pi/2,hit*15);flare(g,0,0,1);g.restore();}
    g.restore();
  }
  box(g,-18,16,36,6,ink);box(g,-17,17,34,2,bronze);
  for(i=0;i<2;i++){
    place(g,i?12:-10,i?22:20,-k*.5,i?.95:1.28);
    oval(g,0,0,8,8,ink);B.ring(g,0,0,6,2,bronze,1);
    for(var j=0;j<6;j++){g.rotate(pi/3);box(g,0,-.6,5,1.2,wood);}
    oval(g,0,0,2,2,gold);g.restore();
  }
}

function hull(g){
  var i,x;
  box(g,8,-29,2,22,ink);
  poly(g,ink,[10,-29,19,-25,23,-18,23,-11,10,-7]);
  poly(g,ivory,[10,-28,18,-24,22,-18,22,-12,10,-8]);
  for(i=0;i<3;i++)box(g,10,i*4-23,10+i,.9,bronze);
  box(g,-9,-37,3,34,ink);box(g,-8,-37,1,34,gold);
  oval(g,-7.5,-37,2,2,gold);
  poly(g,ink,[-7,-34,6,-31,10,-21,10,-11,-7,-7]);
  poly(g,bronze,[-6,-33,6,-30,9,-21,9,-12,-6,-9]);
  poly(g,ivory,[-6,-33,4,-30,7,-21,7,-13,-6,-9]);
  for(i=0;i<3;i++)box(g,-6,i*5-27,13+i,.9,bronze);
  oval(g,2,-21,4,4,red);flare(g,1,-18,4);
  poly(g,ink,[-27,-11,-17,-7,17,-7,27,-15,24,1,16,9,-17,9,-25,3]);
  poly(g,wood,[-25,-9,-16,-5,18,-5,25,-12,22,0,15,7,-16,7,-23,1]);
  poly(g,red,[-25,-9,-16,-5,18,-5,25,-12,23,-5,18,-2,-17,-2,-24,-5]);
  box(g,-20,-5,40,1.6,gold);box(g,-18,5,34,1,bronze);
  for(i=0;i<3;i++){
    x=i*13-13;
    oval(g,x,0,4.7,4.7,ink);B.ring(g,x,0,3.4,1.3,bronze,1);
    oval(g,x,0,2,2,iron);
  }
}
function ship(g,t,k,port,small){
  var q=sin(t*7);
  stroke(g,-33,10,29,6,4+q,8,blue,aqua);
  place(g,-k*2,q*.86,-k*.045,1);
  stamp(g,'ship',-28,-40,56,50,hull);
  poly(g,red,[-9,-36,-27,-39+q*3,-21,-34,-27,-30+q*2,-9,-31]);
  poly(g,gold,[-10,-35,-22,-36+q*2,-10,-33]);
  if(port>=0){
    var x=(1-port)*13;
    oval(g,x,0,2,2,gold);
    if(k){place(g,x,0,.7,12*k);flare(g,0,0,1);g.restore();}
  }
  g.restore();
  if(!small)for(var i=0;i<4;i++)stroke(g,i*12-26,8,i*12-13,6,-3+q,3,blue,ivory);
}

var aimX=[-14,14,0],aimY=[-6,3,0];
function landing(a,i){
  var j=a.big?Math.floor(i/3):i;
  return [aimX[j]*a.s,aimY[j]+(a.big&&i%3<2?(i%3?6:-6):0)];
}
function ammunition(g,b){
  poly(g,fire,[-19,-3,-11,0,-17,3,1,3,1,-3]);poly(g,ivory,[-13,0,0,-2,0,2]);
  if(b){
    oval(g,0,0,4.6,4.6,gold);oval(g,0,0,3.6,3.6,ink);
    oval(g,1,-1,1.6,1.3,fire);oval(g,1,-1,1,1,ivory);
  }else{
    box(g,-11,-1,13,2,ink);box(g,-11,-.7,13,.8,gold);
    poly(g,ink,[-2,-4,7,0,-2,4]);poly(g,ivory,[-1,-2.5,5,0,-1,2.5]);
  }
}
function flight(g,a,i,u,small){
  var z=i%3-1,b=a.big,end=landing(a,i);
  var sx=a.dx+a.s*(b?-z*13*shipScale:20+4*z),sy=a.dy+(b?0:18*z-19);
  var dx=end[0]-sx,dy=end[1]-sy,h=b?32+z*9:24+z*4;
  var x=sx+dx*u,y=sy+dy*u-4*h*u*(1-u);
  place(g,x,y,Math.atan2(dy-4*h*(1-2*u),dx),i===a.plan.length-1?1.38:1.08);
  if(!small)stroke(g,-25,1,1,0,3,6,red,gold);
  stamp(g,b?'ball':'arrow',-20,-6,29,12,ammunition,b);
  g.restore();
}

function rays(g){
  for(var i=0;i<12;i++){
    g.rotate(pi/6);
    var r=33+i*7%13;
    stroke(g,8,0,r,-2,i%2?5:-4,i%2?8:5,fire,ivory);
    oval(g,r,-2,i%3?1.6:2.6,1.6,gold);
  }
}
function cloud(g){
  for(var j=0;j<4;j++){
    place(g,0,0,.23*j,1-j*.17);
    g.fillStyle=[red,fire,gold,ivory][j];
    g.beginPath();g.moveTo(18,0);
    for(var i=0;i<7;i++){
      var h=i*2*pi/7,r=i%2?25:33;
      g.quadraticCurveTo(r*cos(h+.36),r*sin(h+.36),18*cos(h+2*pi/7),18*sin(h+2*pi/7));
    }
    g.fill();g.restore();
  }
}
function blast(g,a,b,d,calm,small){
  var main=!a.big||b.i%3===2,span=b.last?.61:main?.39:.22;
  if(d>=span)return;
  var pos=landing(a,b.i),f=d/span,u=calm?1:out(f*2.1),sz=b.last?(a.big?1.42:1.2):main?1.04:.62;
  place(g,pos[0],pos[1]-6*u,0,sz);
  g.globalAlpha*=(calm?.6:main?.96:.7)*(1-ramp((f-.33)/.67));
  if(!small||main){
    place(g,0,calm?0:10*f*f,b.i*1.7,.43+.57*u);
    stamp(g,'rays',-50,-50,100,100,rays);
    g.restore();
  }

  g.globalAlpha*=1-(main?ramp((f-.46)/.4):ramp((f-.25)/.53));
  place(g,0,0,b.i,.62+(main?.47:.38)*(calm?1:out(f*3.6)));
  stamp(g,'cloud',-26,-26,52,52,cloud);
  g.restore();g.restore();
}

X.kind('choemuseon_blast',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,calm=v.calmN,small=M.compact(v),i;
  place(g,x,y,0,1);
  try{
    for(i=0;i<a.blows.length;i++)blast(g,a,a.blows[i],v.gclk-a.blows[i].at,calm,small);
    if(!calm)for(i=a.n;i<a.plan.length;i++){
      var u=1-(a.plan[i]-t)/lead;
      if(u<=0)break;
      if(u<1)flight(g,a,i,u,small);
    }
  }finally{g.restore();}
}});
function ember(g){
  oval(g,0,0,8,3,red);oval(g,0,0,6,2,gold);
}
X.kind('firewheel',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  var k=0,port=-1,i;
  g.save();
  try{
    g.translate(x,y);
    for(i=0;i<a.plan.length;i++){
      var dt=t+lead-a.plan[i];if(dt<0)break;
      k=calm?0:1-ramp(dt/(a.big?.12:.24));port=i%3;
    }
    if(!a.fin||d<.27){
      place(g,a.dx,a.dy,0,a.big?shipScale:1);g.scale(a.s,1);
      g.globalAlpha*=out(t/.28)*(a.fin?1-ramp(d/.27):1);
      if(a.big)ship(g,calm?0:t,k,port,small);
      else tube(g,t,k,port,calm);
      g.restore();
    }
    if(a.fin&&a.hits.length&&d<.7){
      g.save();g.globalAlpha*=.62*(1-ramp(d/.7));
      oval(g,0,3,33,22,ink);g.restore();
    }
    for(i=0;i<a.hits.length;i++){
      var h=a.hits[i],span=h.burn?.63:a.fin?.32:.21;
      if(d>=span)continue;
      place(g,h.x,h.y+6,0,1);
      g.globalAlpha*=1-ramp(d/span);
      stamp(g,'ember',-9,-4,18,8,ember);
      if(h.burn)flare(g,6,0,calm?5:9+sin(d*16)*2);
      if(a.wet&&h.more){
        stroke(g,-4,2,-11,-8,-7,5,blue,aqua);
        oval(g,-12,-9,1.6,2.2,aqua);
      }
      g.restore();
    }
  }finally{g.restore();}
}});

M.solo.choemuseon={floor:1,delay:.08,span:.86,
  scene:function(g,p){
    var a=p.wheel;if(!a||a.cancel||a.sim.result||p.landed)return;
    var u=ramp(p.t/(a.plan[0]-lead));
    if(u>=1)return;
    var x=p.x+(p.tx+a.dx-p.x)*u,y=p.y+(p.ty+a.dy-(a.big?0:23)-p.y)*u;
    B.spark(g,x,y-9*sin(pi*u),6,gold,1);
  },
  draw:function(g,p,t,v){
    if(v.sim.result||!p.wheel||p.wheel.cancel||!p.wheel.hits.length)return;
    var u=out(t/.74),r=19+u*31;
    place(g,p.tx,p.ty+5,0,1);
    for(var i=0;i<9;i++){
      var h=i*2*pi/9,w=r+(i%3===1?6:0),x=cos(h)*w,y=sin(h)*w*.6+15*t*t-6;
      stroke(g,x*.39,y*.32,x,y,-11*cos(h),9*(1-t),i%3===1?blue:red,i%3===1?aqua:gold);
      B.spark(g,x,y,4*(1-t)+1,ivory,1);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#201526',rust='#7e301b',red='#d33820',amber='#ff8a1e',gold='#ffd34b',white='#fff8ca';
var blue='#243453',teal='#0a776c';
function lean(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;}

function flank(v,x,y){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=x-cam.x,ty=y-cam.y,s=tx>=w/2-1?-1:1;
  var room=Math.max(tx,w-tx),k=Math.max(.46,Math.min(1,(room-42)/60));
  return {s:s,x:s*(36+30*k),y:Math.max(34*k-ty,Math.min(-30,h-ty-35*k)),k:k};
}
D.sunBorder={
  start:function(c,big){
    var t=c.V.gclk,f=c.e.from||[c.ux,c.uy],beats=c.S.beats;
    var a=c.sunBorder={x:f[0],y:f[1],big:big,at:t,mark:t,end:beats[beats.length-1],
      group:big?3:2,rows:beats.length,taps:[],push:[],gifts:[],cut:false,fin:false};
    a.flank=flank(c.V,a.x*16+8,a.y*16+8);
    c.readBeat=D.sunBorder.read;
    c.dim(big?.26:.19).castPose(gold).sfx('shout');a.cast=c.v&&c.v.cast;
    c.fx('gwang_land',{x:a.x,y:a.y,a:a,dur:a.end+1.24});
    c.fx(big?'gwang_sun':'gwang_rear',{x:a.x,y:a.y,a:a,dur:a.end+.68});
    c.fx('gwang_hoof',{x:a.x,y:a.y,a:a,dur:a.end+.76});
  },
  tap:function(c,last){
    var a=c.sunBorder;a.mark=c.V.gclk;a.fin=last;
    if(last){
      c.boom('quakeHit').light(a.x,a.y,38,gold,.58,.43);
      if(c.ids&&c.ids.length)c.shake(a.big?.28:.19).stop(.05);
    }else if((a.taps.length+1)%a.group===0)c.sfx('quakeHit');
  },
  read:function(c,events,i){
    var a=c.sunBorder,e,w,ids=events[i].ids||[],m={at:a.mark,hits:[]};
    a.taps.push(m);
    while(++i<events.length){
      e=events[i];
      if(e.t==='skill'||e.t==='beat'||e.t==='ultPulse'||e.t==='atk'||e.t==='seqEnd'||e.t==='zoneTick')break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
        m.hits.push([w.x*16+8,w.y*16+10]);
      if(!a.fin)continue;

      if(e.t==='knock'&&!e.pull&&ids.indexOf(e.id)>=0&&(w.tx!==e.x||w.ty!==e.y))
        a.push.push({x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
      if(e.t==='gauge'&&e.v>0&&e.by===c.u.id)a.gifts.push(e.id);
    }
  },
  cancel:function(c){
    var a=c.sunBorder;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function gate(g,h,big,open){
  var gap=open*5;
  if(open)poly(g,white,[-gap,0,-gap,-h,gap,-h,gap,0]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,0,9,0,8,-h,0,-h]);
    poly(g,rust,[gap+1,0,8,0,7,-h,gap+1,-h]);
    poly(g,red,[gap+1,0,6,0,6,-h,gap+1,-h]);
    B.line(g,7,0,7,-h,1.6,gold,1);
    if(big)for(var j=1;j<=2;j++)oval(g,3+gap*.6,-h*j/3,1,1,gold);
    g.restore();
  }
  poly(g,ink,[-14,-h-4,-8,-h-3,0,-h-7,8,-h-3,14,-h-4,10,-h+2,-10,-h+2]);
  poly(g,teal,[-12,-h-3,0,-h-6,12,-h-3,8,-h,0,-h-1,-8,-h]);
  stroke(g,-14,-h-4,14,-h-4,7,3,gold,white);
  oval(g,0,-h-2,2.4,2.4,gold);oval(g,0,-h-2,1.4,1.4,red);
}

function walls(g,a,v){
  var n=a.taps.length,small=lean(v),dt=v.gclk-a.mark;
  var q=n&&!v.calmN?out(dt/.09):1,b=(n-1+q)/(a.rows*a.group);
  var r=14+30*b,h=1+b*4,num=small?4:7;
  g.save();g.globalAlpha*=.14;
  poly(g,amber,[-r,0,0,-r*.8,r,0,0,r*.8]);g.restore();
  for(var i=0;i<4;i++){
    var sx=i===1||i===2?-1:1,sy=i<2?1:-1;
    var dx=-sx*r/num,dy=sy*r*.8/num;
    for(var j=0;j<num;j++){
      var x=sx*r+j*dx,y=j*dy,z=h+(j%2?0:1.7);
      poly(g,i<2?rust:blue,[x,y,x+dx,y+dy,x+dx,y+dy-z,x,y-z]);
      B.line(g,x,y-z,x+dx,y+dy-z,1.7,j%2?gold:white,1);
    }
    if(!small&&n){
      var X=i%2?0:sx*r,Y=i%2?sy*r*.8:0;
      B.line(g,X,Y,X,Y-z-4,2.2,ink,1);
      poly(g,red,[X,Y-z-5,X+6,Y-z-6,X+4,Y-z-4,X+6,Y-z-2,X,Y-z-1]);
    }
  }
  if(a.fin&&(!a.big||small)){
    place(g,r*.5,r*.44,0,.78*(v.calmN?1:out(dt/.22)));gate(g,9,false,0);g.restore();
  }
}
D.skfx.kind('gwang_land',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.72)/.46);
    if(!v.calmN&&d<.48)for(var i=0;i<a.push.length;i++){
      var m=a.push[i],q=out(d/.28);
      stroke(g,m.x,m.y,m.x+m.dx*q,m.y+m.dy*q,2,4*(1-d/.48),amber,white);
    }
    g.translate(x,y+5);walls(g,a,v);
  }finally{g.restore();}
}});
function shoe(g,r){
  g.beginPath();g.arc(0,0,r,-.27*pi,1.27*pi);
  g.lineWidth=r*.43;g.strokeStyle=ink;g.stroke();
  g.lineWidth=r*.28;g.strokeStyle=gold;g.stroke();
  for(var i=0;i<5;i++){
    var t=(i-2)*.91+pi/2;
    oval(g,r*cos(t),r*sin(t),.72,.72,rust);
  }
}

function mount(g,t,n,lift,small){
  var i;
  for(i=-1;i<=1;i+=2){
    var y=14-(n%2?i:-i)*lift*3;
    stroke(g,-3,0,i*8,y-3,i*4,4,ink,red);
    place(g,i*8,y,i*.21,.88);shoe(g,7);g.restore();
  }
  place(g,0,-4-lift*6,-lift*.38,.99);
  for(i=0;i<4;i++)stroke(g,-4-i*2,-12+i*3,-24,-12+i*6+sin(t*12+i)*2,-5,6,red,amber);
  poly(g,ink,[-15,10,-13,-4,-6,-14,-5,-21,1,-15,7,-21,6,-14,14,-6,19,0,15,5,10,5,5,1,2,9,6,14,-15,14]);
  poly(g,gold,[-13,10,-10,-4,-4,-14,-3,-18,1,-12,5,-17,4,-12,16,0,14,3,10,2,4,-2,-1,9,3,12,-12,12]);
  poly(g,rust,[-10,8,-8,-4,-3,-10,1,-3,-4,6,-2,10,-9,11]);
  poly(g,red,[2,-12,6,-10,3,-5,-3,4,-6,1]);
  B.line(g,12,-4,10,2,2,red,1);oval(g,6,-7,1.5,1,ink);oval(g,14,0,1,.7,ink);
  if(!small)for(i=0;i<3;i++)oval(g,-10+i*4,7-i*4,1.5,1.5,white);
  g.restore();
}
function crow(g,lift,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,-4,0,1);g.scale(s,1);
    var top=-4-14*lift;
    poly(g,ink,[0,2,6,-6,18,top,29,top-5,24,top+5,17,top+9,14,7,6,10,0,7]);
    for(var j=0;j<4;j++){
      var x=28-j*4,y=top+6+j*3;
      poly(g,ink,[5,1,x+2,y-6,x-1,y+2,x-5,y+4,6,7]);
      if(!small||j===2)stroke(g,8,2,x,y-3,-2,1.95,rust,amber);
    }
    g.restore();
  }
  poly(g,ink,[-5,-3,-3,-13,1,-16,5,-15,6,-13,12,-10,4,-9,6,-1,4,7,0,10,-6,7]);
  oval(g,3,-13,1,1,white);
  for(var i=-1;i<=1;i++){
    var u=i*7;
    B.line(g,i*3,6,u,12,2,ink,1);B.line(g,u,12,u,17,2,ink,1);
    poly(g,ink,[u-4,20,u,15,u+4,20,u,18]);
  }
}
function emblem(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,t=v.gclk-a.at,d=v.gclk-a.mark,z=a.fin?d:0,still=v.calmN,small=lean(v);
  var r=a.flank,lift=still?.6:a.fin?1-out(z/.18):n?out(d/.13):out(t/.14);
  var k=still?1:(.55+.45*out(t/.15))*(1-.36*out(z/.34));
  g.save();
  try{
    g.globalAlpha*=1-ramp((z-.18)/.43);
    if(!small){
      var u=out(t/.17);
      stroke(g,x,y+6,x+r.x*u,y+r.y*u,-12,3,red,gold);
    }
    place(g,x+r.x,y+r.y+(still?0:-9*out(z/.24)),0,r.k*k);g.scale(-r.s,1);
    if(a.big){
      if(!small)for(var i=0;i<15;i++){
        place(g,0,0,2*pi*i/15,1);poly(g,i<n?white:red,[-2,-21,0,i<n?-31:-25,2,-21]);g.restore();
      }
      oval(g,0,0,24,24,rust);oval(g,0,0,23,23,red);oval(g,0,0,21,21,gold);
      B.ring(g,0,0,18,1,white,.9);
      crow(g,lift,small);
    }else mount(g,still?0:t,n,lift,small);
    g.restore();
  }finally{g.restore();}
}
D.skfx.kind('gwang_rear',{L:0,draw:emblem});
D.skfx.kind('gwang_sun',{L:0,draw:emblem});
D.skfx.kind('gwang_hoof',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var i,j,n=a.taps.length,d=v.gclk-a.mark;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(lean(v)?1:a.group);i--){
      var m=a.taps[i],q=v.gclk-m.at;
      if(q>.15)continue;
      var u=v.calmN?0:out(q/.15),s=i%a.group-(a.group-1)*.5;
      for(j=0;j<m.hits.length;j++){
        var h=m.hits[j];place(g,h[0]+s*4,h[1],s*.43,1-u*.8);
        if(a.big)stroke(g,0,-6,0,6,-2,4,amber,white);
        else shoe(g,4);
        g.restore();
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.42)/.25);
    for(i=0;i<a.gifts.length;i++){
      var w=v.vu[a.gifts[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      place(g,w.x*16+8,w.y*16+17,0,.64);
      poly(g,ink,[-9,0,-4,2,0,-5,4,2,9,0,5,5,-5,5]);
      poly(g,gold,[-7,1,-4,3,0,-3,4,3,7,1,4,4,-4,4]);g.restore();
    }
  }finally{g.restore();}
}});

M.solo.gwanggaeto={floor:1,delay:.09,span:1.04,
  scene:function(g,p){
    if(!p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    for(var i=-1;i<=1;i++)stroke(g,x+i*3,y+9,x+i*10,y+23,i*2,3,rust,gold);
  },
  draw:function(g,p,t){
    var q=out(t/.36);
    place(g,p.from[0]*16+8,p.from[1]*16+48,0,1.13);
    var open=1-ramp((t-.26)/.24);
    gate(g,13*q,true,open);
    if(t>=.5){
      var flare=sin((t-.5)*2*pi);
      for(var j=-1;j<=1;j+=2)stroke(g,0,-7,j*24*flare,-7,2,4*flare,gold,white);
    }
    for(var i=-1;i<=1;i++){
      var x=i*5,y=-16*q-3;
      stroke(g,x,y,x+i*6*q,y-(i?6:11)*q,-i*2,5,red,gold);
    }
    g.restore();
  }
};
D.stellar.designs.w_gwanggaeto_x.draw=function(g,p,f,x,y){
  for(var i=0;i<4;i++){
    var q=out(f),dx=cos(i*pi*.5),dy=sin(i*pi*.5);
    stroke(g,x+dx*12,y+dy*12,x+dx*(19+22*q),y+dy*(19+22*q),3,2,amber,white);
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#19172b',wine='#712038',red='#e33135',rust='#933e1c',gold='#ffc34a',ivory='#fff1ac';
var blue='#163754',jade='#0a7184',ice='#affffc',white='#fffefa';

function read(c,events,i){
  var a=c.shieldWall,e,w;
  while(++i<events.length){
    e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='taunt'&&e.id===c.u.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if(e.t!=='buff'||!(e.p>0)||(e.s!=='def'&&e.s!=='ctr'&&e.s!=='atk')||c.ids.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.side!==c.u.side||w.u.dead||w.u.veil||!M.lastBuff(events,i))continue;
    var b=w.u.buffs[e.s];
    if(!b||b.p!==e.p||b.t<=0)continue;
    a[e.s].push({id:e.id,buff:b,t:c.V.sim.t});
    if(e.s==='ctr'){
      if(e.id===a.id)M.wear(c,'ctr',counter);
    }else M.bestow(c,events,i,e.s,e.s==='def'?guard:mantle);
  }
}
D.shieldWall={
  start:function(c,big){
    var v=c.V;
    c.dim(big?.36:.33).castPose(big?gold:ice).sfx(big?'shout':'shieldUp');
    M.windup(c,'sink',c.S.beats[0]+.07,3);
    var a=M.bindCast(c,'shieldWall',read,{x:c.ux,y:c.uy,big:big,mark:v.gclk,s:c.u.face<0?-1:1,
      n:0,fin:false,cancel:false,foes:[],def:[],ctr:[],atk:[]});
    c.fx('leonidas_wall',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.62});
  },
  ready:function(c,last){
    var a=c.shieldWall;
    a.mark=c.V.gclk;a.n++;a.fin=last;
    if(!last)return;
    c.boom(a.big?'shieldSlam':'guard').shake(.15);
    if(!c.calm)c.at(.35,function(){
      if(!a.cancel&&!c.V.sim.result&&a.def.length)c.sfx('arrow');
    }).at(.83,function(){
      if(!a.cancel&&!c.V.sim.result&&a.ctr.length)c.boom(a.big?'shout':'shieldSlam').shake(a.big?.27:.19);
    });
  },
  cancel:function(c){
    c.shieldWall.cancel=true;M.cancelCast(c);
  }
};

function face(g,big){
  oval(g,0,0,14,14,ink);oval(g,0,0,12.9,12.9,rust);
  oval(g,-.4,-.8,12.3,12.2,gold);oval(g,-1,-1.6,11.4,11.2,ivory);
  oval(g,0,0,10.8,10.8,ink);oval(g,0,0,9.7,9.7,big?wine:blue);
  oval(g,-1,-1.5,8.4,8.1,big?red:jade);
  for(var i=0;i<12;i++){
    var r=pi*i/6;
    oval(g,11.7*cos(r),11.7*sin(r),.73,.73,i<6?ivory:rust);
  }
  poly(g,ink,[-8,6,0,-9,8,6,3,6,0,-1,-3,6]);
  poly(g,gold,[-7,5,0,-9,7,5,3.5,5,0,-3,-3.5,5]);
  poly(g,white,[-7,5,0,-9,0,-3,-3.5,5]);
  oval(g,0,4,1.6,1.6,ivory);
}
function shield(g,x,y,q,k,big){
  place(g,x,y,0,k);g.scale(q,1);
  stamp(g,big?'red':'blue',-15,-15,30,30,face,big);
  g.restore();
}
function spear(g,big){
  g.fillStyle=ink;g.fillRect(-1.8,-33,3.6,36);
  g.fillStyle=rust;g.fillRect(-1,-32,2,34);
  g.fillStyle=gold;g.fillRect(-1,-32,.75,33);
  poly(g,ink,[0,-49,4.8,-35,0,-30,-4.8,-35]);
  poly(g,big?gold:ice,[0,-46,3.5,-35,0,-32,-3.5,-35]);
  poly(g,white,[0,-46,0,-33,-3.5,-35]);
  g.fillStyle=gold;g.fillRect(-2,-32,4,2);g.fillRect(-2,-29,4,1);
}
function lance(g,x,y,angle,k,big,wind){
  place(g,x,y,angle,k);
  stamp(g,big?'pike':'shaft',-6,-50,12,54,spear,big);
  if(wind!=null){
    poly(g,wine,[0,-30,14,-32+wind,23,-27+wind,16,-26+wind,21,-22+wind,0,-23]);
    poly(g,red,[0,-30,14,-32+wind,23,-27+wind,14,-28+wind,0,-24]);
    poly(g,gold,[0,-30,13,-32+wind,16,-30+wind,0,-28]);
  }
  g.restore();
}

function guard(g,a,w,v,front,spn,pose){
  if(a.cancel)return;
  var block=!v.calmN&&pose==='hit';
  shield(g,5,block?-6:-3,.77,block?.4:.28,a.big);
}
function mantle(g,a,w,v,front,spn,pose){
  if(!a.cancel)stroke(g,-2,-7,!v.calmN&&pose==='atk'?-13:-8,-1,3,3.5,wine,red);
}
function counter(g,a,w,v,front){
  if(!front||a.cancel)return;
  var r=w.attire.riposte,q=r&&!v.calmN?(v.gclk-r.at)/.27:2;
  if(q<0||q>=1)return;
  var angle=Math.atan2(r.dy,r.dx*(w.u.face<0?-1:1));
  place(g,0,-5,angle,1);
  var h=1-ramp((q-.39)/.61);
  stroke(g,-6,0,21*h,0,0,6*h,a.big?red:jade,ivory);
  lance(g,0,0,pi/2,(.31+.18*sin(pi*q))*h,a.big);
  g.restore();
}

function rock(g){
  var tones=['#975f49','#684451','#463347'];
  for(var j=0;j<3;j++){
    var edge=[],x=-184,i=0,y;
    while(x<180){
      y=j*14+4*sin(i*2.1+j*4)-Math.max(0,9-Math.abs(x-46)*.24);
      edge.push(x,y);x+=13+5*cos(i*4+j);i++;
    }

    var foot=[];
    for(i=edge.length-2;i>=0;i-=2)foot.push(edge[i]-4,edge[i+1]+22+3*sin(i));
    poly(g,ink,edge.concat(foot));
    g.save();g.translate(0,1.6);
    poly(g,j?'#bc8764':'#ffd991',edge.concat(foot));
    g.translate(0,2.1);poly(g,tones[j],edge.concat(foot));g.restore();
    for(i=2;i<edge.length;i+=2){
      x=edge[i];y=edge[i+1];
      if(y>edge[i-1])poly(g,j?'#392738':'#633a38',[edge[i-2],edge[i-1]+3,x,y+3,x-7,y+17,x-14,y+15]);
      else poly(g,j?'#8c5b51':'#cb855c',[edge[i-2],edge[i-1]+3,x,y+3,x-4,y+11]);
      if(i%6===2)poly(g,ink,[x,y+1,x-4,y+6,x-3,y+8,x-8,y+15,x-5,y+8]);
    }
  }
}
function pass(g,t,calm){
  var gap=calm?0:26*(1-out(t/.32));
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.translate(i*6,36+gap);
    stamp(g,'ridge',-165,-14,330,78,rock);
    g.restore();
  }
}
function helm(g){
  poly(g,ink,[-11,3,-13,-9,-8,-16,2,-17,8,-11,6,-5,0,-5,-5,6]);
  poly(g,red,[-11,-2,-11,-9,-7,-15,2,-15,6,-11,4,-8,-5,-8]);
  poly(g,'#ff8853',[-11,-9,-7,-15,2,-15,5,-12,-6,-13]);
  oval(g,0,-1,8,8,ink);oval(g,0,-1,6.6,6.6,rust);
  poly(g,gold,[-7,-1,-5,-6,0,-8,6,-5,7,-1,3,-2,2,5,-2,5,-3,-2]);
  poly(g,ink,[-5,-2,0,-1,5,-2,4,0,1,1,0,6,-1,1,-4,0]);
  stroke(g,-5,-4,4,-6,-3,2,ivory,white);
}
function arrow(g){
  poly(g,ink,[-24,-4,-17,-2,-6,-2,-7,-4,1,0,-7,4,-6,2,-17,2,-24,4,-21,0]);
  g.fillStyle=gold;g.fillRect(-18,-.8,14,1.6);
  poly(g,white,[-6,-2,0,0,-6,2,-5,0]);
  poly(g,ivory,[-22,-2,-16,0,-22,2,-20,0]);
}

function rain(g,x,y,d,i){
  var q=d-.36-.065*i;
  if(q<-.22||q>.35)return 0;
  var b=q/.35,h=Math.max(0,b),u=Math.max(0,-q/.22),r=2.13+i*.055;
  place(g,x+u*61+h*36,y-u*72-46*h+60*h*h,r-h*6.8,.79);
  g.globalAlpha*=1-ramp(h);stamp(g,'arrow',-25,-5,27,10,arrow);
  g.restore();
  var hit=1-ramp(q/.14);
  if(q<0||!hit)return 0;
  place(g,x,y,.42,hit);poly(g,white,[-10,0,-2,-2,0,-12,2,-2,9,0,2,2,0,8,-2,2]);g.restore();
  return hit;
}

function line(g,a,t,d,calm,small,step){
  for(var i=0;i<5;i++){
    var q=calm?1:out((t-i*.019)/.18),k=.75+.065*i;
    var x=63-i*7+step*10,y=-27+i*14;
    var hit=0;
    if(!calm&&a.fin&&a.def.length&&(!small||!(i%2))){
      hit=rain(g,x+8,y-4,d,i);
      if(!small)rain(g,x+9,y+1,d,i+3);
    }
    x-=hit*3+(1-q)*25;y+=8*(1-q);
    if(a.ctr.length){
      var lift=calm?1:out(d/.25);
      lance(g,x-7,y-5,.47+lift*.78+step*.19,(.35+lift*.49+step*.24)*k,false);
    }
    if(!a.def.length)continue;
    place(g,x-10*k,y-9*k,-.12+step*.19,k*.84);stamp(g,'helm',-14,-18,23,27,helm);g.restore();
    shield(g,x,y,.24+q*.53,k,false);
  }
}

function wings(g,a,t,d,calm,small,step){
  var lift=calm?1:out(t/.3),wind=calm?0:sin(15*t)*3;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(a.atk.length){
      stroke(g,9,29,79,-12+wind-10*step,33+wind,16,wine,red);
      stroke(g,11,32,79,-12+wind-10*step,27+wind,3,gold,ivory);
    }
    if(a.ctr.length)for(var i=2;i>=0;i--){
      lance(g,30+9*i,23-i*6,-.34+.41*i+.42*(1-lift)+step*(.47+.14*i),
        (.55+.66*lift+.29*step)*(1-.13*i),true,!i&&a.atk.length?wind:null);
    }
    if(a.def.length)for(i=3;i>0;i--){
      var q=calm?1:out((d-.023*(3-i))/.22),x=19*i+32*(1-q)+step*i*2,y=33-2.7*i*i+step*2;
      var hit=0;
      if(!calm&&(!small||i===3))hit=rain(g,x+7,y-7,d,(3-i)*2+(s>0?1:0));
      if(i===3){
        place(g,x-3,y-10,0,.84);stamp(g,'helm',-14,-18,23,27,helm);g.restore();
      }
      shield(g,x-4*hit,y,.35+.54*q,1.04-.064*i,true);
    }
    g.restore();
  }
  if(a.def.length){
    var lock=calm?1:out(d/.3);
    shield(g,0,33+7*(1-lock),.96,.61+.5*lock+.13*step,true);
  }
}
function badge(g,key){
  if(key==='call'){
    poly(g,red,[-4,0,1,-4,3,-4,0,0,3,4,1,4]);
    poly(g,ivory,[-5,0,0,-4,-2,0,0,4]);
  }else if(key==='def'){
    stroke(g,-9,-2,9,-2,7,5,blue,ice);
    stroke(g,-8,-2,8,-2,6,2,ice,white);
  }else if(key==='atk'){
    for(var j=-1;j<=1;j+=2)stroke(g,j*4,0,j*11,-9,-2*j,4,red,gold);
  }else poly(g,gold,[-3,1,0,-3,3,1,0,4]);
}

function signs(g,a,v){
  var i,w,dx,dy,b;
  for(i=0;i<a.foes.length;i++){
    w=v.vu[a.foes[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    dx=w.x-a.x;dy=w.y-a.y;
    place(g,dx*16,dy*16+6,Math.atan2(dy,dx),1);
    stamp(g,'call',-6,-5,10,10,badge,'call');g.restore();
  }
  for(var n=0;n<3;n++){
    var key=n===0?'def':n===1?'atk':'ctr',list=a[key];
    for(i=0;i<list.length;i++){
      b=list[i];w=v.vu[b.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs[key]!==b.buff||b.buff.t<=0)continue;
      place(g,(w.x-a.x)*16,(w.y-a.y)*16+7,0,1);
      stamp(g,key,-13,-11,26,19,badge,key);
      if(n===2&&!v.calmN&&w.u.ctrT>=b.t&&w.lunge){
        var t=(v.sim.t-w.u.ctrT)/.22;
        if(t>=0&&t<1)lance(g,0,-6,pi/2+Math.atan2(w.lunge.dy,w.lunge.dx),.32+.18*sin(pi*t),a.big);
      }
      g.restore();
    }
  }
}
D.skfx.kind('leonidas_wall',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.n||v.sim.result)return;
  var calm=v.calmN,t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var step=calm?0:out((d-.77)/.12)-ramp((d-1.01)/.32);
  g.save();
  try{
    g.translate(x,y);g.globalAlpha*=1-ramp((f-.77)/.23);
    g.save();g.scale(a.s,1);
    if(!a.big)pass(g,t,calm);
    (a.big?wings:line)(g,a,t,d,calm,M.compactCast(v),step);
    g.restore();
    signs(g,a,v);
  }finally{g.restore();}
}});

function leaf(g){stroke(g,0,0,10,0,1,5,gold,ivory);}
M.solo.leonidas={floor:1,delay:.07,span:1.23,
  scene:function(g,p){
    if(p.landed||p.shieldWall&&p.shieldWall.cancel)return;
    for(var s=-1;s<=1;s+=2){
      var h=out(p.h),r=24+h*23;
      stroke(g,p.x+s*9,p.y+27,p.x+s*r,p.y+19,-s*8,5,p.aw?red:jade,p.aw?gold:ice);
    }
  },
  draw:function(g,p,t,v){
    if(v.sim.result||p.shieldWall&&p.shieldWall.cancel)return;
    var u=out(t/.7),k=ramp((t-.59)/.41);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y,0,1);g.scale(s,1);
      g.beginPath();g.strokeStyle=gold;g.lineWidth=1.6;
      for(var i=0;i<=22;i++){
        var b=2.86*i*u/22+.28,xx=69*sin(b),yy=43*cos(b);
        if(!i)g.moveTo(xx,yy);else g.lineTo(xx,yy);
      }
      g.stroke();
      for(i=6;i<=22;i++){
        b=2.86*i/22+.28;
        var q=out((u-i/23)*9);
        if(!q)continue;
        place(g,69*sin(b)+k*(i-5),43*cos(b)-12*k*sin(i),-b+(i%2?.46:-.65)+k*2,q);
        stamp(g,'leaf',-1,-4,12,8,leaf);g.restore();
      }
      stroke(g,0,-43,26*k,-49+9*k,7,10*k,wine,red);
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#172039',deep='#083365',sea='#086dab',teal='#0cafbc',ice='#87f6fc',snow='#f1ffff';
var wood='#9b4728',wine='#731e36',red='#e83526',gold='#ffbd32',sun='#ffeb97',cream='#fff7d3';

function schedule(s){
  var times=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,bi:i,sub:j,at:s.beats});
    times.push(part?part.at:s.beats[i]);
  }
  return times;
}
function read(c,evs,i){
  var a=c.wake,e,w,h;
  if(!a.fin)return;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='knock'&&e.t!=='status'&&e.t!=='gauge')continue;
    for(var j=0;j<a.hits.length;j++){
      h=a.hits[j];
      if(h.id!==e.id)continue;
      if(e.t==='status'&&e.s==='wet')h.wet=true;
      if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)h.loss=-e.v;
      if(e.t==='knock'&&!e.pull){

        w=c.V.vu[h.id];h.dx=e.x-w.tx;h.dy=e.y-w.ty;
      }
    }
  }
}
D.islandWake={
  start:function(c,big){
    var start=c.e.from||c.o,end=c.tiles[c.tiles.length-1]||start,x=end[0]-start[0],y=end[1]-start[1];
    var len=Math.hypot(x,y),v=c.V;
    var a=c.wake={big:big,x:start[0],y:start[1],dx:len?x/len:c.dx,dy:len?y/len:c.dy,
      len:len*16,plan:schedule(c.S),at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,hits:[]};
    c.readBeat=read;
    c.dim(big?.45:.32).castPose(big?gold:ice).sfx('water');
    a.cast=c.v&&c.v.cast;
    c.fx('anyongbok_wake',{x:a.x,y:a.y,x1:end[0],y1:end[1],dur:a.plan[a.plan.length-1]+1.09,a:a});
  },
  hit:function(c,last){
    var a=c.wake;a.n++;a.fin=last;a.mark=c.V.gclk;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16,dx:0,dy:0,wet:false,loss:0});
    },12);
    if(!a.hits.length)return;
    if(a.n%2)c.sfx('water');
    if(last)c.boom('quakeHit').shake(a.big?.23:.15).stop(a.big?.05:.03);
  },
  cancel:function(c){
    var a=c.wake;a.cancel=true;
    M.cancelPose(c,a);
  }
};

function sail(g,x,y,k,big,wind,open,small){
  place(g,x,y,0,k);
  g.fillStyle=ink;g.fillRect(-1,-34,2.3,34);
  g.fillStyle=gold;g.fillRect(-.6,-33,.7,32);
  poly(g,red,[0,-33,-14,-34+wind,-10,-31+wind,-15,-29+wind,0,-29]);
  poly(g,gold,[0,-33,-14,-34+wind,-5,-32,0,-32]);
  var h=6+17*open;
  g.translate(0,-5-h);
  for(var i=0;i<4;i++){
    var u=h*i/4,v=h*(i+1)/4,l=11+sin(pi*i/4)*5,r=11+sin(pi*(i+1)/4)*5;
    poly(g,ink,[-5,u,l+1,u,r+1,v+1,-5,v+2]);
    poly(g,big?red:cream,[-4,u+1,l,u+1,r,v,-4,v+1]);
    poly(g,big?wine:gold,[l-3,u+1,l,u+1,r,v,r-3,v]);
    if(!small)poly(g,big?gold:wood,[-5,u,l+2,u,l+2,u+.9,-5,u+.9]);
  }
  g.restore();
}
function skiff(g,big,t,oar,open,small){
  var wind=2*sin(t*13);
  if(big)sail(g,-13,-2,.68,true,-wind,open,small);
  sail(g,big?0:-4,-2,1,big,wind,open,small);
  stroke(g,-3,-28,-18,-4,1,1.5,wood,sun);
  stroke(g,big?1:-3,-28,21,-5,-1,1.4,wood,cream);
  poly(g,ink,[-24,-8,-15,-5,14,-6,26,-13,24,-3,16,6,-16,6,-23,-1]);
  poly(g,wood,[-22,-6,-15,-4,15,-5,24,-10,21,-2,16,4,-15,4]);
  poly(g,big?red:teal,[-21,-5,15,-5,24,-10,21,-5,15,-2,-18,-2]);
  poly(g,sun,[-23,-7,15,-6,25,-12,24,-10,15,-4,-22,-5]);
  poly(g,gold,[-17,0,18,-1,16,1,-15,2]);
  oval(g,19,-5,1.9,1.8,cream);oval(g,19,-5,.88,.83,ink);
  if(!small)for(var j=-13;j<=9;j+=5)oval(g,j,-3,1,1,ink);
  place(g,-11,-4,oar,1);
  g.fillStyle=ink;g.fillRect(-1,-8,2,21);
  g.fillStyle=gold;g.fillRect(-1,-8,1.2,21);
  poly(g,wood,[-1,9,2,9,3,17,-3,17]);
  poly(g,sun,[-1,9,0,9,-1,16,-2,16]);
  g.restore();
  stroke(g,-30,5,23,2,4,5,teal,snow);
}

function cliff(g,x,y,k,side,small){
  place(g,x,y,0,k);g.scale(side,1);
  poly(g,ink,[-22,1,-19,-9,-14,-15,-12,-13,-8,-24,-3,-31,2,-29,8,-17,14,-15,19,-7,22,1]);
  poly(g,'#335077',[-20,0,-14,-13,-9,-9,-6,-24,-3,-29,0,-26,5,-7,11,-13,19,-1]);
  poly(g,'#759899',[-6,-24,-2,-30,2,-27,6,-16,11,-14,18,-3,9,-8,5,-4,0,-17,-2,-9]);
  poly(g,'#87b752',[-18,-9,-14,-15,-11,-14,-8,-23,-3,-31,2,-29,7,-19,3,-20,1,-24,-3,-20,-7,-14,-12,-11]);
  poly(g,sun,[-6,-25,-3,-31,2,-29,5,-22,1,-27,-3,-26]);
  if(!small){
    poly(g,ice,[8,-15,12,-14,18,-4,12,-10,10,-10]);
    for(var i=0;i<4;i++)stroke(g,-13+i*6,-2,-12+i*5,-9-6*sin(i),2,2,ink,teal);
  }
  stroke(g,-27,0,26,0,3,6,sea,ice);
  stroke(g,-22,4,15,3,1,2.5,ice,snow);
  g.restore();
}
function islands(g,a,t,d,small,calm){
  var rise=calm?1:out(t/.35),drift=calm?0:sin(t*3),k=a.fin&&!calm?1-ramp((d-.6)/.47):1;
  var x=a.dx*a.len*.59,y=a.dy*a.len*.59-12,sky=y-15-rise*10;
  place(g,x,y,0,k);
  oval(g,0,sky-y,16,16,gold);oval(g,0,sky-y+1,15,15,'#fc6a2e');
  for(var j=0;j<4;j++)stroke(g,-22+j*3,sky-y+j*3,21-j*2,sky-y+j*3,0,1.5+j*.5,gold,cream);
  stroke(g,-49,0,50,0,-5,12,deep,sea);
  stroke(g,-44,3,45,2,3,4,teal,ice);
  cliff(g,-19,0,.76*rise,-1,small);
  cliff(g,18,1,.97*rise,1,small);
  for(j=0;j<3;j++)stroke(g,-8+j,-4+4*j,6+drift*3,-4+4*j,2,3,gold,sun);
  g.restore();
}

function breaker(g,x,y,k,wind,small){
  place(g,x,y,0,k);
  g.beginPath();g.moveTo(-32,3);
  g.bezierCurveTo(-10,1,-9,-21,5,-21);
  g.bezierCurveTo(19,-23,24,-12,17,-8);
  g.bezierCurveTo(17,-17,5,-17,8,-8);
  g.quadraticCurveTo(10,0,23,2);
  g.quadraticCurveTo(0,10,-32,3);
  g.fillStyle=deep;g.fill();
  stroke(g,-32,3,11,-18,-9,13,sea,teal);
  stroke(g,-22,5,4,-15,-2,5,teal,ice);
  stroke(g,-17,5,3,-11,2,2,ice,snow);
  g.beginPath();g.moveTo(-21,-2);
  g.bezierCurveTo(-9,-9,-8,-24,7,-24);
  g.quadraticCurveTo(21,-24,21,-11);
  g.lineTo(16,-15);g.lineTo(17,-10);
  g.quadraticCurveTo(13,-17,6,-14);g.lineTo(8,-18);
  g.quadraticCurveTo(1,-17,-7,-9);g.lineTo(-6,-13);
  g.closePath();g.fillStyle=ice;g.fill();
  stroke(g,-12,-12,21,-14,-19,6,snow,snow);
  if(!small)for(var j=0;j<8;j++){
    var r=.68+j*.29;
    oval(g,6-15*cos(r),-11-(13+wind*sin(j*4))*sin(r),2.6-j*.13,1.95,snow);
    oval(g,9-18*cos(r),-11-(17+wind*cos(j))*sin(r),1.2,1.1,ice);
  }
  g.restore();
}

function net(g,x,y,k,small){
  place(g,x,y,0,k);
  stroke(g,0,0,-44,5,9,2,wood,sun);
  stroke(g,0,0,-44,-10,-4,2,wood,sun);
  for(var i=0;i<5;i++){
    var u=i/5,v=u+.2;
    if(!small){
      stroke(g,-45*u,9*u,-45*v,-10*v,1,1.1,cream,sun);
      stroke(g,-45*u,-10*u,-45*v,9*v,-1,1.1,cream,sun);
    }
    oval(g,-44*v,-10*v,1.9,1.9,red);oval(g,-44*v,-10*v-.6,1.6,.9,cream);
  }
  g.restore();
}
function crossing(g,a,t,d,small,calm){
  var big=a.big,n=a.n,plan=a.plan,last=plan.length-1,stop=plan[last];
  var next=n>last?stop:plan[n],start=n?plan[n-1]:0;
  var h=calm?.6:a.fin?1:ramp((t-start)/(next-start));
  var oar=calm?0:sin(pi*(n+h)),close=a.fin&&!calm?ramp((d-.18)/.64):0;
  var swell=calm?0:a.fin?1-ramp(d/.52):sin(pi*h);
  var run=calm?.54:big?ramp((t-plan[last-2])/(stop-plan[last-2])):out(t/stop);
  var length=a.len,bow=big?length*(.21+.57*run):length*(.05+.75*run),s;
  var surge=big?(n<last-1?.54:1):.73;
  var dir=a.dx<0?-1:1;

  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  g.globalAlpha*=1-close*.83;
  stroke(g,-6,0,length+6,0,2,28,deep,sea);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var lift=big?28+11*swell:22+8*swell;
    stroke(g,-11,1,length+7,4,lift,15,sea,teal);
    stroke(g,-1,6,length+9,4,lift,5,teal,ice);
    stroke(g,-1,1,length,1,lift*.62,2,ice,snow);
    var crest=calm?.7:((n%2)+h)*.5;
    if(big)crest=calm?.64:h;
    var front=length*(.12+.83*crest),height=9+4*swell;
    if(big||s<0){
      var wave=big&&n>=last-1?1.06:big?.68:.58;
      breaker(g,front,height*.7,wave*(1-.8*close),oar*2,small);
    }
    if(!small){
      for(var j=0;j<7;j++){
        var m=(j/7+.2*t)%1,dx=m*length,dy=12+7*sin(pi*m)+2*sin(m*19+t*8);
        stroke(g,dx-8,dy-2,dx+5,dy,2,2,ice,snow);
      }
    }
    g.restore();
  }
  g.restore();
  if(close>=1)return;
  var u=big?out((t-plan[last-2]+.18)/.33):out(t/.19);
  if(calm)u=1;
  if(u<=0)return;
  var py=27-4*swell+2*oar;
  var boatX=bow*a.dx-a.dy*py,boatY=bow*a.dy+a.dx*dir*py;
  place(g,boatX,boatY,0,1);
  g.globalAlpha*=u*(1-close);
  g.scale(dir,1);
  if(!big)net(g,-14,1,(.34+.58*run)*(1-close),small);
  breaker(g,9,5,surge*(.82+.18*swell),oar*2,small);
  place(g,0,-1-surge*4,-.16*swell+.09*oar,big?.88:.76);
  skiff(g,big,t,-.45+oar*.68,(.28+.72*u)*(1-close),small);
  g.restore();
  stroke(g,-26,3,24,4,6,5,teal,snow);
  g.restore();
}
function touches(g,a,d,v,calm,small){
  var q=calm?.3:out(d/(a.fin?.36:.18)),s=a.n%2?1:-1;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],w=v.vu[h.id];
    if(!w||w.u.veil)continue;
    var x=h.x,y=h.y+6;
    if(a.fin&&(h.dx||h.dy)){
      var dx=(w.x-a.x)*16-x,dy=(w.y-a.y)*16+6-y;
      if(!calm&&d<.43){
        stroke(g,x,y,x+dx,y+dy,2,8,sea,teal);
        stroke(g,x,y+2,x+dx,y+dy,3,3,ice,snow);
      }
      x+=dx;y+=dy;
    }
    if(q<1){
      place(g,x,y,0,1);g.scale(s,1);
      g.globalAlpha*=1-q*q;
      stroke(g,-6,2,8,-6-9*q,-6,7,ice,snow);
      stroke(g,-3,3,10,-2-6*q,3,5,teal,ice);
      if(!small)oval(g,6+4*q,-8-14*q,1.6,2.1,snow);
      g.restore();
    }
    if(h.wet){
      stroke(g,x-8,y,x+9,y,6,4,teal,snow);
      poly(g,ice,[x,y+1,x+2.7,y+5,x,y+8,x-2.7,y+5]);
    }
    if(h.loss){
      var drop=calm?2:out(d/.47)*8;
      for(var j=0;j<Math.ceil(h.loss/20);j++){
        var b=y+drop+3*j;
        poly(g,gold,[x+2,b,x+6,b+1,x+10,b,x+6,b+4]);
      }
    }
  }
}
D.skfx.kind('anyongbok_wake',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.len)return;
  var calm=v.calmN,small=M.compact(v);
  var t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  g.save();
  try{
    g.translate(x,y);
    g.globalAlpha*=1-ramp((f-.82)/.18);
    if(a.big)islands(g,a,t,d,small,calm);
    crossing(g,a,t,d,small,calm);
    touches(g,a,d,v,calm,small);
  }finally{g.restore();}
}});
M.solo.anyongbok={floor:1,delay:.05,span:1.03,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y,z=Math.hypot(dx,dy);
    if(!z)return;
    place(g,x,y,Math.atan2(dy,dx),1);
    var skim=(p.h*p.count)%1;
    for(var i=-1;i<=1;i+=2){
      var b=15+3*sin(pi*skim);
      stroke(g,z*skim-9,b*i,z*skim+6,i*(b-1),3*i,2.6,p.aw?gold:ice,snow);
    }
    g.restore();
  },

  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y;
    var r=sin(pi*t),side=dx<0?-1:1;
    place(g,x+.59*dx,y+.59*dy-15,0,1);g.scale(side,1);
    for(var i=0;i<3;i++){
      var u=ramp((t-i*.075)/.83),h=sin(u*pi),b=5*sin(7*pi*u+i);
      place(g,(i-1)*(8+22*h)-52*u,-(23+7*i)*h+4*i,-.23*cos(pi*u),(.75+.2*i)*(.5+.57*r));
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,1,11*s,b,s*(-7+b*.44),4,deep,ink);
        stroke(g,0,0,11*s,b-1,s*(-7+b*.44),3,cream,snow);
      }
      poly(g,snow,[-4,0,0,-2,4,2,0,1]);
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp;
var ink='#241d31',wood='#863d24',red='#dc3820',amber='#ff871d',gold='#ffd55a',ivory='#fffbda';
var sail='#ffdf94',shade='#c46b35',jade='#42ecd6',deep='#0a4c63',blue='#29899e';
function clamp(x,lo,hi){return Math.max(lo,Math.min(hi,x));}

function route(a,v){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,dx=a.x-a.ox,dy=a.y-a.oy;
  var pad=v.inset||{},top=a.y-cam.y-(pad.top||0)/v.k,below=cam.y+h-(pad.bottom||0)/v.k-a.y;
  a.dir=Math.atan2(dy,dx);a.s=dx<0?-1:1;
  a.high=top>57||top>below?-1:1;
  var room=a.high<0?top:below;

  a.k=clamp(Math.min(room/69,w/(a.big?167:145)),.5,1);
  var margin=Math.min(w*.44,(a.big?73:60)*a.k);
  a.left=cam.x+margin;a.right=cam.x+w-margin;
  a.sky=a.y+a.high*clamp(room-30*a.k,27,61);
}
function craft(a,t,i,still){
  var f=clamp(t/a.end,0,1),q=still?.45:f*(1.19-.19*f),l=still?0:out((t-a.end)/.39);
  var x=a.ox+(a.x-a.ox)*q+a.s*a.k*(q-.5)*18;
  var y=a.sky,span=54;
  if(!still){
    var lift=1-out(t/.31);
    x+=a.s*a.k*(l*12+9*lift);
    y+=(a.oy-a.sky)*lift+a.k*(4*sin(9*t+i)-a.high*(4*sin(pi*f)+9*l));
    span+=5*sin(pi*f)-30*lift;
  }
  x=clamp(x,a.left,a.right);
  return [x+a.s*i*span*a.k,y+(i?12*a.k:0)];
}

function schedule(a,S) {
  var t=S.tempo,plan=[],n=0;
  for(var i=0;i<S.beats.length;i++)for(var j=0;j<t.pieces[i];j++,n++){
    if(!a.big&&j)continue;
    var hit=D.ultPart({tempo:t,bi:i,at:S.beats,sub:j}).at;
    var id=a.big?[0,-1,1][j]:0,from=Math.max(0,hit-.22),w=craft(a,from,id,false);
    var d=2*pi*i/S.beats.length+a.dir;
    plan.push({n:n,from:from,hit:hit,ox:w[0],oy:w[1]+4,x:a.x+12*cos(d)+id*8,y:a.y+8*sin(d)+4});
  }
  return plan;
}
D.wingMill={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],b=c.S.beats;
    var a=c.wingMill={ox:f[0]*16+8,oy:f[1]*16+8,x:c.cx*16+8,y:c.cy*16+8,big:big,
      at:c.V.gclk,mark:c.V.gclk,end:b[b.length-1],hits:[],fire:[],shields:[],cut:false,fin:false};
    route(a,c.V);a.plan=schedule(a,c.S);
    c.readBeat=D.wingMill.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid){p.wingMill=a;a.scene=true;}});
    c.dim(big?.28:.18).castPose(sail).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('dav_plan',{x:c.cx,y:c.cy,a:a,dur:a.end+.71});
    c.fx('dav_fly',{x:c.cx,y:c.cy,a:a,dur:a.end+.64});
    c.fx('dav_boom',{x:c.cx,y:c.cy,a:a,dur:a.end+1.06});
  },
  tap:function(c,last){
    var a=c.wingMill;
    a.mark=c.V.gclk;a.fin=last;
    if(last){
      c.boom('boom').light(c.cx,c.cy,32,amber,.56,.32);
      if(c.ids&&c.ids.length)c.shake(a.big?.26:.17).stop(.047);
    }else if((a.hits.length+1)%(a.big?3:2)===0)c.sfx('boom');
  },
  read:function(c,events,i){
    var a=c.wingMill,e,w,ids=events[i].ids||[],m={at:a.mark,marks:[]};
    a.hits.push(m);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        m.marks.push([w.x*16+8,w.y*16+10]);
      if(!a.fin)continue;

      if(e.t==='status'&&e.s==='burn'&&ids.indexOf(e.id)>=0&&w.u.st.burn)a.fire.push({id:e.id,b:w.u.st.burn});
      if(e.t==='buff'&&e.s==='shd'&&e.p>0&&w.u.side===c.u.side&&w.u.buffs.shd)
        a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:function(c){
    var a=c.wingMill;a.cut=true;
    M.cancelPose(c,a);
  }
};

var stamp=P.stamps();
function gear(g,x,y,r,turn,small){
  place(g,x,y,turn,r/8);
  stamp(g,small?'hub':'gear',-12,-12,24,24,cog,small);
  g.restore();
}
function cog(g,small){
  if(!small)for(var i=0;i<8;i++){
    g.rotate(pi/4);g.fillStyle=wood;g.fillRect(-2.5,-10.2,5,4);
    g.fillStyle=gold;g.fillRect(-1.8,-9.5,3.6,3.5);
  }
  oval(g,0,0,7.4,7.4,ink);oval(g,0,0,6.3,6.3,gold);oval(g,0,0,4,4,wood);
  oval(g,0,0,2,2,ivory);
}

function wing(g,k,near,small){
  var h=7+9*k,b=6+15*k;
  poly(g,ink,[0,0,21,-h,44,-b,59,4-b,50,12-b,42,23-b,34,17-b,25,18-h,15,12-h,4,6]);
  poly(g,near?ivory:sail,[2,0,21,2-h,44,2-b,56,5-b,49,11-b,42,20-b,34,15-b,25,16-h,15,10-h,4,4]);
  g.fillStyle=near?sail:shade;g.beginPath();
  g.moveTo(21,1-h);g.lineTo(15,10-h);g.lineTo(25,16-h);
  g.moveTo(21,1-h);g.lineTo(34,15-b);g.lineTo(44,1-b);
  g.moveTo(44,1-b);g.lineTo(42,20-b);g.lineTo(49,11-b);g.fill();
  g.beginPath();g.moveTo(1,0);g.lineTo(21,1-h);g.lineTo(44,1-b);g.lineTo(56,5-b);
  g.moveTo(15,11-h);g.lineTo(21,1-h);g.lineTo(25,17-h);g.moveTo(21,1-h);g.lineTo(34,16-b);
  g.lineTo(44,1-b);g.lineTo(42,21-b);g.moveTo(44,1-b);g.lineTo(49,11-b);
  g.strokeStyle=wood;g.lineWidth=1.3;g.stroke();
  if(!small){
    stroke(g,1,1,44,2-b,-3,2.3,amber,gold);
    oval(g,21,1-h,2,2,wood);oval(g,21,1-h,1,1,gold);
  }
}
function falcon(g,t,still,small,open){
  var k=still?.69:.5+.5*sin(12*t),spin=still?0:t*7;
  for(var i=-1;i<=1;i+=2){
    place(g,0,-2,0,1);g.scale(i*open*(i>0?.92:1.05),1);
    wing(g,k,i<0,small);g.restore();
  }
  stroke(g,-15,-1,-28,3+2*sin(spin),3,5,red,gold);
  poly(g,ink,[-21,-10,-15,-9,-10,-2,7,-4,19,-1,11,5,1,7,-12,3,-21,7,-18,0]);
  poly(g,red,[-20,-9,-16,-8,-10,-1,-13,2,-19,5,-16,0]);
  poly(g,gold,[-14,0,7,-3,16,-1,10,3,1,5,-8,2]);
  poly(g,wood,[-9,0,11,-1,7,3,-4,2]);oval(g,10,-1,1,1,ivory);
  gear(g,1,1,5.5,spin,small);
  B.line(g,15,-1,20,-1,1.8,ink,1);
  var e=cos(4*spin);
  stroke(g,19+e*3,-9,19-e*3,7,3*e,3,wood,ivory);
  oval(g,19,-1,1.7,1.7,red);
}
function screw(g,t,still,small){
  var turn=still?0:t*13,frame=Math.round(turn*16/pi)&31;
  stamp(g,'fan'+frame,-17,-22,34,30,fan,frame*pi/16);
  gear(g,0,1,4.5,-turn,small);
}
function fan(g,turn){
  B.line(g,0,-19,0,6,2,ink,1);
  for(var i=0;i<3;i++){
    var y=-15+i*4,r=6+4*i,d=sin(turn+i*1.4)*r;
    oval(g,0,y,r+1,4,wood);oval(g,0,y-1,r,3.4,i===2?sail:ivory);
    stroke(g,d*.6,y-4,d,y+2,2,3,red,gold);
  }
  poly(g,ink,[-10,-2,10,-2,5,6,-5,6]);poly(g,deep,[-8,-1,8,-1,4,4,-4,4]);
}
function payload(g,p,t,small){
  var u=clamp((t-p.from)/(p.hit-p.from),0,1),x=p.ox+(p.x-p.ox)*u,y=p.oy+(p.y-p.oy)*u*u;
  if(!small)stroke(g,x-(p.x-p.ox)*.16,y-(p.y-p.oy)*.25,x,y,-1,1.8,amber,ivory);
  place(g,x,y,u*4,1.15);
  stamp(g,'bomb',-10,-10,20,20,bomb);g.restore();
}
function bomb(g){
  oval(g,0,0,4.5,4.5,ink);oval(g,0,0,3.5,3.5,blue);oval(g,-1,-1,1.6,1.3,ivory);
  B.line(g,-3,-3,-5,-5,1.6,wood,1);
  poly(g,gold,[-8,-5,-5.5,-6,-5,-9,-4,-6,-2,-5,-5,-3]);
}
D.skfx.kind('dav_fly',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.09)/.39);
    for(var i=a.big?-1:0;i<=(a.big?1:0);i++){
      var z=craft(a,t,i,still),open=still?1:(.28+.72*out(t/.31))*(1-.72*ramp(d/.4));
      var k=a.k*(i?.89:a.big?1:.95)*(still?1:.63+.37*out(t/.23));
      place(g,z[0],z[1],still?0:a.s*(.11*sin(6*t)+.12*(1-out(t/.21))-.26*out(d/.41)),k);
      g.scale(a.s,1);
      if(i)screw(g,t+i,still,small);else falcon(g,t,still,small,open);
      g.restore();
    }
    if(!still)for(i=0;i<a.plan.length;i++){
      var m=a.plan[i];
      if(m.n>=a.hits.length&&t>=m.from&&t<m.hit)payload(g,m,t,small);
    }
  }finally{g.restore();}
}});

function cloud(g,r,h,k,col){
  g.fillStyle=col;g.beginPath();
  for(var i=0;i<9;i++){
    var e=2*pi*i/9+k,x=r*.69*cos(e),y=r*h*sin(e),b=r*(i%2?.33:.44);
    g.moveTo(x+b,y);g.arc(x,y,b,0,2*pi);
  }
  g.fill();
}
function blast(g,a,m,n,t,still,small){
  var last=a.fin,life=last?.6:.24,f=t/life,u=still?.74:out(f*1.95);
  var scale=last?(a.big?44:37):a.big?20:n%2?17:21;
  var r=scale*(last?.4+.6*u:.68+.32*u),heat=still?1:1-ramp((f-.34)/.61),turn=last?0:n;
  place(g,last?a.x:m.x,last?a.y+4:m.y,0,1);
  g.globalAlpha*=1-ramp((f-.48)/.52);
  oval(g,0,0,r*.72,r*.6,'#502933');
  cloud(g,r,.5,turn,'#502933');
  cloud(g,r*.92,.47,turn+.19,'#9a4023');
  if(heat>0){
    var b=r*heat;
    g.save();g.translate(0,still?0:-u*r*.15);
    cloud(g,b*.82,.48,turn+.28,red);
    cloud(g,b*.68,.51,turn,amber);
    oval(g,0,1,b*.62,b*.48,gold);oval(g,0,1,b*.42,b*.36,ivory);
    g.restore();
  }
  if(last&&a.big&&heat){

    for(var side=-1;side<=1;side+=2){
      stroke(g,side*r*.33,3,side*r*1.55,-r*.46,-2,heat*12,red,gold);
      stroke(g,side*r*.51,0,side*r*1.41,-r*.42,-1,heat*5,gold,ivory);
    }
  }
  if(!small&&!still){
    var fly=out(f*.95);
    for(var i=0;i<(last?6:3);i++){
      var e=turn+2*pi*i/(last?6:3),x=scale*(.55+.94*fly)*cos(e);
      var y=scale*((.4+.7*fly)*sin(e)-.45*sin(f*pi));
      stroke(g,x*.62,y*.62,x,y,1,3.5*heat,red,gold);
      gear(g,x,y,last?5:3.6,(i%2?-7:7)*f,false);
    }
  }
  g.restore();
}

D.skfx.kind('dav_plan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,n=a.hits.length,still=v.calmN,small=M.compact(v),d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    place(g,a.x,a.y+4,0,still?1:.68+.32*out(t/.2));
    g.globalAlpha*=1-ramp(d/.26);
    g.scale(1,.71);
    stamp(g,small?'target':'plan',-42,-42,84,84,plan,small);
    g.restore();
    if(!n)return;
    var h=a.hits[n-1],age=v.gclk-h.at,m=a.plan[a.big?n-1:Math.floor((n-1)/2)];
    if(m&&(!still||a.fin)&&h.marks.length&&age<(a.fin?.6:.24))blast(g,a,m,n,age,still,small);
  }finally{g.restore();}
}});
function plan(g,small){
  B.ring(g,0,0,35,1.1,ivory,.75);B.ring(g,0,0,32,1.3,wood,.72);
  for(var i=0;i<4;i++){
    g.rotate(pi*.5);
    B.line(g,0,27,0,40,1.3,gold,1);
    poly(g,ivory,[0,25,-2,30,2,30]);
  }
  if(!small){
    g.strokeStyle=sail;g.lineWidth=.85;g.strokeRect(-23,-23,46,46);
    for(i=0;i<12;i++){g.rotate(pi/6);B.line(g,0,32,0,35,1.6,ivory,1);}
  }
}
function shield(g,m,v,k,spread){
  var w=v.vu[m.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==m.b||m.b.p<=0||m.b.t<=0)return;
  place(g,w.x*16+8,w.y*16+15,0,k);
  var fold=Math.round(spread*18);
  stamp(g,'shield'+fold,-21,-16,42,32,plates,fold/18);g.restore();
}
function plates(g,spread){
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,i*(.45*spread),1);g.scale(i,1);
    poly(g,deep,[0,1,6,-3,9+9*spread,-10,8+5*spread,-1,8,2,2,4]);
    poly(g,jade,[2,0,6,-1,8+8*spread,-8,7+5*spread,-2,7,1,3,3]);
    if(spread){
      poly(g,sail,[5,-1,8+8*spread,-8,7+6*spread,-3,8,0]);
      B.line(g,7,-1,8+6*spread,-5,1,wood,1);
    }
    g.restore();
  }
  poly(g,ink,[-6,-5,0,-7,6,-5,5,2,0,7,-5,2]);
  poly(g,gold,[-5,-4,0,-6,5,-4,4,2,0,5,-4,2]);
  poly(g,deep,[-3,-3,0,-4,3,-3,3,1,0,4,-3,1]);
  poly(g,jade,[0,-4,3,-3,3,1,0,4]);oval(g,0,-1,1.6,1.6,ivory);
}
function flash(g){
  poly(g,amber,[-7,0,-2,-2,0,-7,2,-2,7,0,2,2,0,7,-2,2]);
  poly(g,ivory,[-4,0,0,-4,4,0,0,4]);
}
D.skfx.kind('dav_boom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.hits.length;if(a.cut||!n||v.sim.result)return;
  var d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),i,j;
  g.save();
  try{
    for(i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.hits[i],t=v.gclk-m.at;
      if(t>.18)continue;
      var k=still?.72:1-.83*ramp(t/.18);
      for(j=0;j<m.marks.length;j++){
        var z=m.marks[j];
        place(g,z[0],z[1],still?0:i*.72,k);
        stamp(g,'flash',-8,-8,16,16,flash);g.restore();
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.48)/.46);
    for(i=0;i<a.fire.length;i++){
      var b=a.fire[i],w=v.vu[b.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.burn!==b.b||b.b.t<=0)continue;
      place(g,w.x*16+13,w.y*16+15,0,.76);
      poly(g,red,[0,0,-5,-3,-3,-9,0,-6,3,-13,6,-4,4,-1]);
      poly(g,gold,[0,0,-3,-4,1,-3,3,-8,4,-3]);g.restore();
    }
    if(!a.big||!a.scene||small)for(i=0;i<a.shields.length;i++)
      shield(g,a.shields[i],v,small?.72:.88,still?.28:1-ramp(d/.65));
  }finally{g.restore();}
}});
M.solo.davinci={floor:0,delay:0,span:1.07,
  scene:function(g,p){
    if(p.landed||!p.wingMill)return;
    var a=p.wingMill;
    stroke(g,a.ox-7,a.oy+8,a.ox+7,a.oy+8,4,2,wood,gold);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var a=p.wingMill;if(!a||a.cut||!a.fin||M.compact(v))return;
    var f=out(t/.21)*(1-ramp((t-.31)/.48));
    for(var i=0;i<a.shields.length;i++)shield(g,a.shields[i],v,.86+.16*f,f);
  }
};
D.stellar.designs.w_davinci_x.draw=function(g,p,f,x,y){
  for(var i=0;i<3;i++){
    var z=pi*i*2/3+2*f;
    gear(g,x+35*cos(z),y+24*sin(z),3,-9*f,true);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#16132d',jade='#0c8778',mint='#86ffdc',pine='#164450',sea='#177786',snow='#d6f7ff';
var ochre='#a35429',gold='#ffca4c',ivory='#fffac1',red='#db3527',wine='#6a1b36',pink='#ff89b5';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function read(c,events,i){
  var a=c.bell,now=c.V.gclk,aura=false;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='aura'){aura=e.id===c.u.id;continue;}
    if(e.t!=='heal'&&e.t!=='buff')continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.side!==c.u.side||w.u.veil||w.u.dead)continue;
    if(e.t==='heal'){
      if(aura&&e.v>0&&!e.drain)a.heals.push({id:e.id,at:now});
    }else if((e.s==='def'||e.s==='ctr')&&e.p>0&&c.ids&&c.ids.indexOf(e.id)>=0){
      a[e.s].push({id:e.id,at:now,time:c.V.sim.t,buff:w.u.buffs[e.s]});
    }
  }
}
function chime(c,last){
  var a=c.bell;
  a.n++;a.fin=last;a.mark=c.V.gclk;
  if(last===a.big)c.sfx('shieldUp').light(c.ux,c.uy,26,gold,.41,.33);
  else c.sfx('runeTick').light(c.ux,c.uy,31,mint,.42,.36);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seosan',big),{tier:big?5:4,guest:'seosan',own:1,
    motion:big?'눈 덮인 절의 문이 열리고 연등이 떠오른다':'풍경 아래 물고기가 바람을 가른다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(.32).castPose(big?mint:gold);
      var v=c.V,dur=c.S.beats[0]+1.24;
      var a=c.bell={big:big,side:c.u.side,sign:c.u.face<0?-1:1,
        x:c.ux*16+8,y:c.uy*16+8,at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,
        heals:[],def:[],ctr:[],cast:c.v&&c.v.cast};
      c.fx('templeBell',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('bellKnots',{a:a,dur:dur});
    },
    pulse:function(c){chime(c,false);},beat:function(c,i,last){chime(c,last);},
    cancel:function(c){
      var a=c.bell;a.cancel=true;
      M.cancelPose(c,a);
    }
  });
});

function seat(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  if((s>0?l+w-x:x-l)<85)s=-s;
  return [Math.max(l+29,Math.min(l+w-29,x+64*s)),Math.max(t+39,Math.min(t+h-32,y-4)),s];
}
function petal(g,x,y,r,rot,c,h){
  place(g,x,y,rot,r);
  poly(g,c,[0,0,-.34,-.43,-.28,-.7,0,-1,.28,-.7,.34,-.43]);
  poly(g,h,[0,-.11,-.18,-.51,0,-.92,.08,-.59]);g.restore();
}
function lotus(g,x,y,r,f){
  place(g,x,y,0,r);
  for(var i=-2;i<=2;i++)petal(g,0,0,1-Math.abs(i)*.06,i*(.19+.54*f),i%2?red:pink,ivory);
  stroke(g,-1,0,-1.22,-.26,.09,.36,jade,mint);
  stroke(g,1,0,1.22,-.26,-.09,.36,jade,mint);
  oval(g,0,0,.69,.17,gold);g.restore();
}
function bead(g,x,y,r,c,h){
  oval(g,x,y,r+.7,r+.7,ink);oval(g,x,y,r,r,c);oval(g,x-.28*r,y-.26*r,r*.44,r*.44,h);
}

function windBell(g,t,d,fin,small,calm){
  var swing=calm?0:.32*sin(10*t)*Math.exp(-2*t)+(fin?.43*sin(12*d)*Math.exp(-2*d):0);
  place(g,0,-24,-.39*swing,1);
  B.ring(g,0,-2,4.1,2,wine,1);B.ring(g,0,-2,3.7,1,gold,1);
  bead(g,0,3,3,red,ivory);
  poly(g,ink,[-5,4,-12,9,-14,21,-18,26,18,26,14,21,12,9,5,4]);
  poly(g,ochre,[-4,5,-11,10,-13,22,-16,25,16,25,13,22,11,10,4,5]);
  poly(g,pine,[-5,7,-10,11,-12,21,11,21,9,11,4,7]);
  poly(g,jade,[-4,7,-9,11,-10,21,3,21,4,11,2,7]);
  box(g,-10,10,20,1.3,gold);box(g,-13,21,26,1.7,gold);
  if(!small)for(var i=-2;i<=2;i++)petal(g,i*4,20,7,i*.2,i?gold:ivory,ivory);
  else lotus(g,0,19,6,.7);
  oval(g,0,26,18,4,ink);oval(g,0,26,16.8,3.2,gold);oval(g,0,26,14.8,2.2,wine);
  place(g,0,26,swing*1.9,1);
  B.line(g,0,0,0,15,1.2,gold,1);bead(g,0,4,2.5,red,ivory);
  place(g,0,17,swing*.7,1);
  poly(g,ink,[-14,-6,-7,-2,-2,-5,5,-5,12,0,6,5,-1,5,-7,2,-14,6,-12,0]);
  poly(g,gold,[-13,-4,-6,-1,-2,-4,5,-4,11,0,5,4,-1,4,-7,1,-13,4,-11,0]);
  poly(g,red,[-6,0,1,-3,-1,2]);oval(g,6,-1,1.3,1.3,ink);
  stroke(g,4,3,-4,1,3,2,ochre,ivory);g.restore();g.restore();g.restore();
}
function roof(g,y,k,small){
  place(g,0,y,0,k);
  poly(g,ink,[-29,-4,-21,-1,-8,-5,0,-11,8,-5,21,-1,29,-4,24,4,17,7,-17,7,-24,4]);
  poly(g,pine,[-27,-2,-19,0,-7,-4,0,-9,7,-4,19,0,27,-2,23,3,15,5,-15,5,-23,3]);
  if(!small)for(var i=-4;i<=4;i++)B.line(g,i*3,-6+Math.abs(i)*1.6,i*5,4,.94,sea,1);
  poly(g,snow,[-28,-3,-20,-1,-9,-5,0,-10,9,-5,20,-1,28,-3,23,1,17,1,0,-6,-17,1,-23,1]);
  box(g,-19,4,38,2,jade);box(g,-16,6,32,1,gold);
  bead(g,0,-9,2.2,gold,ivory);g.restore();
}
function gate(g,t,d,fin,small,calm,lift){
  var open=calm?1:out(t/.35),close=fin?(calm?1:out(d/.37)):0;
  oval(g,0,23,26,4,ink);box(g,-22,19,44,4,sea);box(g,-20,18,40,2,snow);
  for(var j=-1;j<=1;j+=2){
    place(g,j*15,0,0,1);
    box(g,-4,-10,8,28,ink);box(g,-3,-10,6,28,wine);box(g,-2,-10,3,27,red);
    box(g,-4,14,8,4,ochre);box(g,-4,14,8,1.3,gold);
    box(g,-4,-9,8,4,jade);box(g,-4,-8,8,1.4,mint);
    place(g,j*7,-10,calm?0:.25*sin(t*10-j*.4),1);
    box(g,-.6,0,1.2,11,ivory);bead(g,0,6,3.5,red,gold);box(g,-1,10,2,4,red);g.restore();
    g.restore();
  }
  box(g,-18,-20,36,9,wine);box(g,-15,-18,30,4,red);
  if(!small)for(var i=-3;i<=3;i++)box(g,i*4-1,-19,2,6,gold);
  roof(g,-19-3*open,.73,small);roof(g,-12,1,small);

  for(j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    var width=10-8*open;
    box(g,11-width,-5,width,22,ochre);box(g,10-width,-5,1,22,gold);
    if(close>0){
      box(g,11*(1-close),12,11*close,3,ochre);
      box(g,11*(1-close),12,11*close,1,gold);
    }
    g.restore();
  }

  lotus(g,0,11-23*lift,10,open);
  if(close>0)bead(g,0,14,2.6*close,gold,ivory);
}
function live(v,a,b,k){
  var w=v.vu[b.id];
  if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))return;
  if(k&&(!b.buff||b.buff.t<=0||w.u.buffs[k]!==b.buff))return;
  return w;
}
X.kind('templeBell',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  var loc=seat(v,a.x,a.y,a.sign),x=loc[0],y=loc[1],i,b,w;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.58)/.51);
    if(!small)for(i=0;i<a.heals.length&&i<8;i++){
      b=a.heals[i];w=live(v,a,b);
      var age=v.gclk-b.at;if(!w||age>.56)continue;
      var tx=w.x*16+8,ty=w.y*16+14;
      stroke(g,x,y+12,tx,ty,(i%2?-1:1)*18,5*(1-ramp(age/.56)),jade,mint);
    }
    place(g,x,y,0,calm?1:.73+.27*out(t/.24));g.scale(-loc[2],1);
    var lift=a.fin&&!calm&&(v.lite||v.lowFx)&&!D.direction.finishPreview(v)?ramp((d-.24)/.55):0;
    if(a.big)gate(g,t,d,a.fin,small,calm,lift);
    else windBell(g,t,d,a.fin,small,calm);
    g.restore();
  }finally{g.restore();}
}});

X.kind('bellKnots',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=M.compact(v);
  var d=v.gclk-a.mark,i,j,k,b,w,u;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.55)/.38);
    for(j=0;j<3;j++){
      k=j===0?'heals':j===1?'def':'ctr';
      for(i=0;i<a[k].length;i++){
        b=a[k][i];w=live(v,a,b,j?k:null);if(!w)continue;
        var named=v.sel===b.id&&!v.skillPreview,at=v.gclk-b.at;
        place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.82:1);
        u=calm?1:out(at/.25);
        if(j===0){
          g.globalAlpha*=1-ramp((at-.28)/.36);
          for(var s=-1;s<=1;s+=2)petal(g,s*5,0,5+5*u,s*.47,jade,mint);
        }else if(j===1){
          stroke(g,-6-u*2,-2,6+u*2,-2,6,5,ochre,gold);
          stroke(g,-6,-2,6,-2,5,1.7,gold,ivory);
        }else{
          bead(g,0,1,2.5,red,ivory);
          if(!small&&w.lunge&&w.u.ctrT!=null&&w.u.ctrT>=b.time){
            var age=(v.sim.t-w.u.ctrT)/.22;
            if(age>=0&&age<1){
              place(g,named?-12:0,named?-2:-6,Math.atan2(w.lunge.dy,w.lunge.dx),1);
              stroke(g,2,0,17,0,-8*(1-age),6*(1-age),red,gold);g.restore();
            }
          }
        }
        g.restore();
      }
    }
  }finally{g.restore();}
}});
M.solo.seosan={floor:1,delay:.12,span:1.12,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-9,p.y+5,p.x+9,p.y+5,7,2,jade,mint);},
  draw:function(g,p,t,v){
    var loc=seat(v,p.from[0]*16+8,p.from[1]*16+8,cos(p.a)<0?-1:1);
    var rise=ramp((t-.16)/.8),sway=sin(2*pi*t);
    place(g,loc[0]+sway*3,loc[1]+10-rise*29,sway*.1,1);
    for(var i=0;i<8;i++){
      var h=i*pi/4+t*.86,r=16+8*rise;
      B.spark(g,cos(h)*r,sin(h)*r+5*rise,1.6+i%3*.53,snow,.94);
    }
    var k=out(t/.47);
    box(g,-.6,0,1.2,10*k,gold);bead(g,0,7*k,1.6,red,ivory);
    stroke(g,0,7*k,sway*4,16*k,2,3,red,gold);
    oval(g,0,-4,7*k,8*k,ivory);lotus(g,0,0,10+5*k,1-rise*.55);
    B.spark(g,0,-7,4+2*k,ivory,1);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#181934',navy='#20345e',brass='#a95c27',gold='#ffbe36',ivory='#fff4c5';
var red='#e82939',ruby='#871b42',jade='#38cf9d',blue='#4dcdff',ice='#cefffc';
function star(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,ivory,[-1,0,-.2,-.16,0,-1.38,.2,-.16,1,0,.2,.16,0,1.38,-.2,.16]);g.restore();
}
function arc(g,x,y,w,h,tilt,to,c,l){
  g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.ellipse(x,y,w,h,tilt,0,to);g.stroke();
}
function leaf(g,x,y,r,s){
  place(g,x,y,r,s);poly(g,ink,[0,0,4,-5,12,-6,10,0,4,2]);poly(g,jade,[1,0,5,-4,11,-5,8,0,4,1]);
  stroke(g,1,0,8,-3,0,1,navy,gold);g.restore();
}

var stamp=P.stamps(true);
function skin(g,half){
  g.beginPath();g.moveTo(0,-7);
  g.bezierCurveTo(12,-15,17,1,8,9);g.quadraticCurveTo(5,12,0,9);
  if(!half){
    g.quadraticCurveTo(-5,12,-8,9);g.bezierCurveTo(-17,1,-12,-15,0,-7);
  }
  g.closePath();g.fillStyle=ruby;g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke();
  g.beginPath();g.moveTo(0,-6);
  g.bezierCurveTo(10,-14,16,1,6,6);g.quadraticCurveTo(3,7,0,6);
  if(!half){
    g.quadraticCurveTo(-3,7,-6,6);g.bezierCurveTo(-16,1,-10,-14,0,-6);
  }
  g.fillStyle=red;g.fill();
  if(half){
    oval(g,1,1,4.7,8.6,ivory);oval(g,1,1,1.3,2.4,ink);
  }else{
    stroke(g,0,-5,-2,-15,2,3.3,ink,brass);leaf(g,0,-10,-.12,1);
    oval(g,-7,-4,2,2.7,ivory);oval(g,-9,.1,.85,.85,ivory);
  }
  stroke(g,10,1,4,8,-3,2.8,'#ff7b31',gold);
}
function fruit(g,x,y,r,s,half){
  place(g,x,y,r,s);
  if(half)g.scale(half,1);
  stamp(g,half?'half':'whole',-14,-19,28,32,skin,half);
  g.restore();
}

function read(c,events,i){
  var a=c.gravity;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(!a.hit&&e.t==='knock'&&e.pull&&(w.x!==e.x||w.y!==e.y))
      a.paths.push([w.x*16+8,w.y*16+12,e.x*16+8,e.y*16+12]);
    if(a.hit&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.spent.push(e.id);
  }
}
D.applefall={
  start:function(c,big){
    var b=c.S.beats;
    c.gravity={big:big,mark:c.V.gclk,span:b[b.length-1]-b[0],sign:c.dx<0?-1:1,
      paths:[],spent:[],cast:c.v&&c.v.cast,cut:false,hit:false};
    c.readBeat=read;
  },
  land:function(c,last){
    var a=c.gravity;a.mark=c.V.gclk;a.hit=last;
    if(!last){
      var spec={x:c.cx,y:c.cy,a:a,dur:a.span+.84};
      c.fx('nw_pull',spec);
      c.fx('nw_apple',{x:c.cx,y:c.cy,a:a,dur:a.span+.78});
      c.sfx('fallWhistle');
    }else c.boom('meteorHit').shake(a.big?.31:.19).stop(a.big?.065:.04).light(c.cx,c.cy,32,gold,.54,.27);
  }
};
D.skfx.kind('nw_pull',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var d=v.gclk-a.mark,still=v.calmN,simple=M.compact(v),i;
  g.save();
  try{
    if(!a.hit){
      var t=still?1:out(d/.38);
      for(i=0;i<a.paths.length;i++){
        var u=a.paths[i];
        var dx=u[0]+(u[2]-u[0])*t,dy=u[1]+(u[3]-u[1])*t;
        stroke(g,u[0],u[1],dx,dy,0,3.5*(1-t*.83),a.big?navy:brass,a.big?ice:ivory);
        star(g,dx,dy,3.4-2*t);
      }
      var w=still?12:5+(a.big?19:14)*ramp(d/a.span);
      oval(g,x,y+4,w,4,ink);arc(g,x,y+4,w,4,0,2*pi,gold,1);
      return;
    }
    var k=still?1:out(d/.46);
    g.globalAlpha*=1-ramp((d-.36)/.38);
    for(i=0;i<(simple?4:8);i++){
      var h=i*(simple?.5:.25)*pi,dist=(i%2?26:42)*k;
      stroke(g,x,y+4,x+cos(h)*dist,y+4+sin(h)*dist*.54,3*sin(3*h),3.6,ink,a.big?blue:gold);
    }
    for(i=0;i<a.spent.length;i++){
      var who=v.vu[a.spent[i]];if(!who||who.u.veil||who.gone)continue;
      var px=who.x*16+8,py=who.y*16+13+k*3;
      poly(g,navy,[px-4,py-2,px,py,px+4,py-2,px,py+4]);poly(g,ice,[px-3,py,px,py+1,px+3,py,px,py+3]);
    }
  }finally{g.restore();}
}});

function tree(g,q,h,side,simple){
  var load=4*(ramp(q/.27)-ramp((q-.27)/.12));
  place(g,0,-h-18,0,1);g.scale(side,1);g.globalAlpha*=1-ramp((q-.4)/.38);
  stroke(g,-63,1,0,load,-7+load,8,ink,brass);
  stroke(g,-46,-2,-38,7,2,3,ink,brass);leaf(g,-38,6,1.62,1);
  if(!simple){
    stroke(g,-40,-2,-24,-9,1,3,ink,brass);leaf(g,-25,-8,.89,.94);
    leaf(g,-26,-1,1.7-load*.12,1.1);
  }
  g.restore();
}

function orbit(g,x,y,q,simple){
  var t=2*pi*q,tilt=-.26;
  place(g,x,y,tilt,1);
  arc(g,0,0,33,12,0,2*pi,ink,3);arc(g,0,0,33,12,0,2*pi,ivory,1);
  if(!simple){
    arc(g,0,0,26,9,.86,2*pi,gold,1.5);
    for(var i=0;i<12;i++)oval(g,33*cos(i*pi/6),12*sin(i*pi/6),1,1,gold);
    var phi=1.5-t*1.4;
    place(g,0,0,.86,1);oval(g,26*cos(phi),9*sin(phi),3.5,3.5,ink);oval(g,26*cos(phi),9*sin(phi),2.5,2.5,blue);g.restore();
  }
  oval(g,0,0,7,7,ink);oval(g,0,0,6,6,gold);star(g,0,0,5);
  var ax=33*sin(t),ay=-12*cos(t);
  stroke(g,0,0,ax,ay,0,3,brass,ivory);g.restore();
}

function drop(g,q,a,side,h,small,size){
  var launch=a.big?.51:.27,b=Math.max(0,(q-launch)/(1-launch));
  var z=a.big?.91+(size-.91)*ramp((q-.4)/.53):1.29+(size-1.29)*b;
  var x=0,y=-h+(h+5-11*size)*b*b,r=side*(.23*sin(5*q)+.22*b);
  if(a.big){
    var t=ramp(q/launch),f=.25-.81*(1-t),angle=2*pi*f;
    var u=33*(sin(angle)-1),w=-12*cos(angle);
    x=side*(u*cos(.26)+w*sin(.26));
    y+=w*cos(.26)-u*sin(.26);
    g.save();g.globalAlpha*=1-ramp(b/.64);
    g.scale(side,1);orbit(g,-33*cos(.26),-h+33*sin(.26),f,small);g.restore();
  }else{
    tree(g,q,h,side,small);
    y-=4*(1-ramp(q/launch));
  }
  if(!small&&b>.35)for(var j=-1;j<=1;j+=2)
    stroke(g,j*z*9,y-z*6,j*z*9,y-z*6-28*b*b,0,2*b,brass,a.big?ice:ivory);

  g.globalAlpha*=1-.36*ramp((b-.55)/.45);
  fruit(g,x,y,r,z,0);
}

function bounce(g,d,big,still,small,z){
  var split=big?.23:.19,t=still?1:Math.min(1,Math.max(0,(d-.055)/(2*(split-.055))));
  var rise=4*t*(1-t)*(big?23:18);
  if(d<split&&!still){
    var press=1-ramp((d-.055)/.067);
    g.globalAlpha*=.83-.19*press;
    place(g,0,5-rise,0,1);
    g.scale(1+press*.38,1-press*.42);
    fruit(g,0,-11*z,0,z,0);g.restore();
    return;
  }
  var b=still?1:Math.min(1,(d-split)/.4),spin=b*(2-b),spread=spin*(big?43:35);
  g.globalAlpha*=(.83+.17*spin)*(1-ramp((d-.47)/.23));
  for(var j=-1;j<=1;j+=2){
    var x=j*(spread+1),y=5-rise-z*10+spin*14;
    fruit(g,x,y,j*spin*1.37,z*(1-.4*spin),j);
    if(!small)leaf(g,x*1.25,y-10-10*sin(pi*b),j*5*b,.88);
  }
}
D.skfx.kind('nw_apple',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var small=M.compact(v),still=v.calmN,d=v.gclk-a.mark,q=still?.23:Math.min(1,d/a.span);
  var top=y-v.cam.y,left=x-v.cam.x,right=v.W/v.k-left;
  var side=left<78?-1:right<78?1:a.sign;
  var h=Math.max(25,Math.min(102,top-(a.big?24:29))),z=a.big?1.92:1.48;
  place(g,x,y,0,1);
  try{
    if(!a.hit)drop(g,q,a,side,h,small,z);
    else bounce(g,d,a.big,still,small,z);
  }finally{g.restore();}
}});

M.solo.newton={floor:0,delay:.34,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.x,p.y+13,0,1);
    var s=5+4*sin(p.t*7);
    for(var i=-1;i<=1;i+=2)stroke(g,0,-8,i*s,6,0,3,ink,gold);
    oval(g,0,-8,2.6,2.6,brass);oval(g,0,-8,1.3,1.3,ivory);g.restore();
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var w=v.W/v.k,h=v.H/v.k,left=v.cam.x,top=v.cam.y;
    var ax=Math.max(left+32,Math.min(left+w-32,p.x)),ay=p.y-top>=49?p.y-32:p.y+33;
    var open=.1+.9*ramp(t/.23);
    place(g,ax,Math.min(ay,top+h-18),-.06,1);
    g.scale(open,1);
    for(var i=-1;i<=1;i+=2){
      g.save();g.scale(i,1);
      poly(g,ink,[0,-13,26,-16,29,15,0,17]);
      poly(g,brass,[0,-11,25,-14,27,13,0,15]);
      poly(g,ivory,[0,-10,24,-13,25,11,0,13]);
      poly(g,navy,[1,-9,23,-11,24,9,1,11]);
      star(g,16,-6,1.9);star(g,20,5,1.55);star(g,8,7,1.65);
      g.restore();
    }
    var a=2*pi*ramp((t-.12)/.64),qx=18*cos(a),qy=6*sin(a);
    arc(g,0,0,18,6,0,a,ice,1.4);
    oval(g,-6,0,3.3,3.3,gold);star(g,-6,0,2);
    if(a<2*pi){
      stroke(g,-6,0,0,-16,0,2.2,brass,gold);
      stroke(g,0,-16,qx,qy,0,2.2,brass,ivory);
      oval(g,0,-16,2.7,2.7,ink);oval(g,0,-16,1.7,1.7,gold);
    }
    fruit(g,qx,qy,0,.38,0);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#141e43',steel='#4067a4',silver='#acdcff',ice='#68f1ff',white='#f5ffff';
var red='#ef2744',wine='#811740',gold='#ffd45a';

function lane(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,x=a.x-cam.x,y=a.y-cam.y;
  var side=a.dy?(x>w/2?-1:1):(h-y<43&&y>h-y?-1:1);
  var room=a.dy?(side<0?x:w-x):(side<0?y:h-y);
  a.k=Math.max(.42,Math.min(1,(room-13)/43));a.edge=13+20*a.k;
  a.side=side;
}
function path(g,a){
  g.translate(a.x,a.y);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);else g.scale(a.dx||1,a.side);
}
D.dragonPath={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.dragonPath={x:f[0]*16+8,y:f[1]*16+8,id:c.u.id,
      dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),len:Math.max(16,c.tiles.length*16),
      big:big,at:c.V.gclk,mark:c.V.gclk,group:c.S.tempo.pieces[0],beats:b,
      taps:[],def:null,call:[],dash:null,cut:false,fin:false};
    lane(c.V,a);c.readBeat=D.dragonPath.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid)p.dragonPath=a;});
    var d=b[b.length-1];
    c.dim(big?.29:.18).castPose(white).sfx('charge');a.cast=c.v&&c.v.cast;
    c.fx('dragon_pike',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:d+.73});
    c.fx('dragon_guard',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:d+1.05});
  },
  tap:function(c,last){
    var a=c.dragonPath;a.fin=last;a.mark=c.V.gclk;
    if(last){
      c.boom('sword').light(c.cx,c.cy,30,ice,.52,.37);
      if(c.ids&&c.ids.length)c.shake(a.big?.32:.22).stop(.044);
    }else if((a.taps.length+1)%a.group===0)c.sfx('swoosh');
  },
  read:function(c,events,i){
    var a=c.dragonPath,e,w,ids=events[i].ids||[],tap={at:a.mark,hits:[]};
    a.taps.push(tap);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        tap.hits.push([w.x*16+8,w.y*16+10]);
      if(!a.fin||e.id!==a.id)continue;

      if(e.t==='buff'&&e.s==='def'&&e.p>0)a.def=w.u.buffs.def;
      if(e.t==='taunt'&&e.ids&&!e.g)a.call=e.ids.slice();
      if(e.t==='leap'&&e.dash)a.dash=(e.x*16+8-a.x)*a.dx+(e.y*16+8-a.y)*a.dy;
    }
  },
  cancel:function(c){
    var a=c.dragonPath;a.cut=true;
    M.cancelPose(c,a);
  }
};
function glint(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,white,[-1,0,-.23,-.2,0,-1.3,.18,-.2,1,0,.2,.19,0,1.3,-.22,.18]);g.restore();
}
function scale(g,small){
  poly(g,ink,[-5,-3,1,-6,6,-3,4,2,0,6,-4,2]);
  poly(g,steel,[-4,-2,1,-5,5,-2,3,2,0,5,-3,2]);
  poly(g,silver,[-4,-2,0,-4,4,-2,3,0,0,3,-3,0]);
  poly(g,white,[-4,-2,0,-5,3,-3,0,-2,-1,2]);
  if(!small)oval(g,1,-2,1,1,gold);
}

function tassel(g,t,k,small){
  for(var i=-1;i<=1;i++){
    var y=i*(7+k*5)+sin(t+i)*3;
    stroke(g,-25,0,-58+i*3,y,8*i-sin(t+1)*4,7,wine,red);
    if(!small)stroke(g,-25,i,-55+i*3,y,7*i-sin(t+1)*4,2,red,gold);
  }
}
function spear(g,big,sw,k,small,tip){
  var tail=-Math.min(104,Math.max(61,tip+46));
  poly(g,ink,[tail,0,tail+7,-3,-19,-3,-19,3,tail+7,3]);
  B.line(g,tail+4,0,-20,0,3.4,steel,1);B.line(g,tail+5,-1,-20,-1,1,white,1);
  for(var i=0;i<4;i++)B.line(g,tail+14+i*4,-2,tail+17+i*4,2,1.6,gold,1);
  tassel(g,sw,k,small);
  poly(g,ink,[-26,0,-31,-6,-16,-8,1,0,-16,8,-31,6]);
  poly(g,steel,[-29,-5,-16,-7,0,0,-16,7,-29,5,-24,0]);
  poly(g,white,[-28,-5,-16,-6,0,0,-23,1]);
  poly(g,silver,[-23,0,-1,0,-17,4,-26,4]);
  poly(g,ice,[-28,-4,-17,-5,-3,-1,-18,-2]);
  if(big)for(var s=-1;s<=1;s+=2){
    place(g,-28,0,0,1);g.scale(1,s);
    poly(g,ink,[0,2,-2,7,-14,13,-9,7,-15,8,-9,3]);
    poly(g,gold,[-2,4,-4,7,-11,11,-7,6,-13,7,-8,4]);
    B.line(g,-6,6,-10,7,1.4,white,1);g.restore();
  }
  B.line(g,-28,-5,-28,5,4,gold,1);
  oval(g,-26,0,4.2,4.2,ink);oval(g,-26,0,3.3,3.3,gold);oval(g,-26,0,2.3,2.3,red);
  if(!small)glint(g,-23,-2,3.7);
}

var horse=[-28,-22,-24,-27,-17,-29,-9,-27,7,-27,16,-30,23,-30,29,-42,34,-47,36,-51,38,-46,42,-44,48,-38,46,-35,41,-35,36,-38,33,-26,30,-18,24,-14,16,-13,9,-14,0,-12,-11,-14,-21,-13,-26,-16];
function rider(g,gp,small){
  var i,x,y,q,sw,kx,fx;
  if(!small){
    for(i=0;i<3;i++)stroke(g,-78+i*7,-20-i*10,-23,-21-i*9,1,2.4,silver,white);
    stroke(g,-72,-2,18,-1,5,4,steel,ice);
  }
  g.lineJoin='round';
  for(i=0;i<4;i++){
    x=(i<2?-18:14)+(i%2)*6;sw=sin(gp+i*pi*.5)*.7;
    kx=x+sw*11+(i<2?-4:4);fx=kx+sw*12+(i<2?-6:0);
    g.beginPath();g.moveTo(x,-16);g.lineTo(kx,-8);g.lineTo(fx,0);
    g.strokeStyle=ink;g.lineWidth=6;g.stroke();
    g.strokeStyle=i%2?white:silver;g.lineWidth=3.5;g.stroke();
    poly(g,ink,[fx-2,-3,fx+2,-2,fx+5,1,fx-2,1]);
  }
  for(i=0;i<5;i++)stroke(g,-24,-20,-40-i*2,-14+i*4+sin(gp+i)*2,3,5,silver,white);
  poly(g,'#f8f8f4',horse);g.strokeStyle=steel;g.lineWidth=1.8;g.stroke();
  poly(g,silver,[15,-27,28,-43,21,-41,35,-47,32,-41,28,-38,29,-33,26,-35,25,-28]);
  poly(g,steel,[21,-41,34,-47,29,-42,18,-33,22,-39]);
  poly(g,steel,[43,-39,48,-38,46,-35,41,-35]);
  poly(g,red,[36,-39,40,-36,26,-22,12,-25,26,-25]);
  if(!small){
    poly(g,silver,[-25,-19,-16,-17,-5,-19,3,-15,13,-17,24,-21,30,-24,26,-16,15,-14,9,-15,0,-13,-10,-15,-22,-14]);
    poly(g,wine,[-13,-28,13,-28,10,-20,-9,-20]);
    poly(g,gold,[-10,-24,11,-24,10,-22,-9,-22]);
  }
  oval(g,39,-41,1.6,1.6,ink);

  var cape=[],hem=[];
  for(i=0;i<=6;i++){
    x=-2-i*7;y=-44+i*2.6+sin(gp*.6+i)*2;q=3+.5*i;
    cape.push(x,y-q);hem.unshift(x,y+q);
  }
  poly(g,red,cape.concat(hem));g.strokeStyle=wine;g.lineWidth=1.5;g.stroke();
  poly(g,'#d8e0ea',[-6,-26,-6,-44,-2,-48,8,-48,10,-42,8,-26]);
  g.strokeStyle=ink;g.stroke();
  poly(g,steel,[-6,-42,0,-37,8,-40,6,-27,12,-23,9,-19,1,-24,-12,-24,-6,-31]);
  poly(g,ink,[1,-29,10,-26,8,-18,11,-16,6,-16,5,-22,-1,-23]);
  oval(g,3,-53,5.7,5.7,steel);g.stroke();
  poly(g,silver,[-5,-54,1,-59,6,-58,11,-53,2,-53,-2,-47]);
  poly(g,ink,[1,-53,10,-53,7,-49,1,-48]);
  if(!small)poly(g,white,[2,-52,8,-52,5,-51,2,-51]);
  poly(g,red,[1,-57,-8,-64,3,-59]);
  oval(g,9,-38,5.5,4.5,'#f0e0c8');g.strokeStyle='#a16a32';g.stroke();
  oval(g,11,-40,2.3,2.3,'#e8b890');
  poly(g,steel,[-4,-42,0,-42,3,-37,11,-36,11,-33,1,-33]);
  poly(g,white,[-6,-44,0,-46,3,-43,2,-41,-6,-41]);
  B.line(g,4,-35,52,-35,3,ink,1);B.line(g,5,-35,52,-35,1,gold,1);
  poly(g,white,[52,-38,64,-35,52,-32]);g.strokeStyle=steel;g.lineWidth=1;g.stroke();
  if(!small)glint(g,64,-35,4);
}
function ride(g,v,a,t,d){
  if(!a.big||a.taps.length<a.group||!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,b=a.beats[0],u=Math.max(0,t-b);
  if(d>=.33)return;
  var k=small?.61:.88,progress=still?.58:Math.min(1,u/(a.beats[2]-b+.23));
  var travel=-21+Math.max(25,a.len-5)*progress;
  var x=a.x+a.dx*travel,y=a.y+a.dy*travel,cam=v.cam||{x:0,y:0};
  if(a.dy){
    x+=a.side*Math.min(a.edge+32,(a.side<0?x-cam.x:cam.x+v.W/v.k-x)-k*42);y+=k*30;
  }else y-=4;
  y=Math.max(cam.y+64*k,Math.min(cam.y+v.H/v.k-3,y));
  place(g,x,y,0,k);g.scale(a.dx||-a.side,1);
  g.globalAlpha*=(still?1:ramp(u/.09))*(1-ramp((d-.16)/.17));
  rider(g,still?0:u*22,small);g.restore();
}

function wake(g,tip,y,q,k,small){
  var len=Math.min(126,tip+15),h=(13+9*q)*k;
  for(var s=-1;s<=1;s+=2){
    var tail=tip-len,edge=y+s*h;
    stroke(g,tail,edge,tip+4,y,s*10*k,12*k,steel,ice);
    stroke(g,tail+2,edge,tip+3,y,s*11*k,8*k,white,white);
    if(!small)stroke(g,tail+26,edge+s*4,tip-7,y+s*5,s*8*k,2*k,ice,white);
  }
  if(!small)glint(g,tip+1,y,4+4*q);
}

function thrust(g,v,a,t,d){
  var n=a.taps.length,still=v.calmN,small=M.compact(v);
  var j=Math.min(a.beats.length-1,Math.floor(n/a.group)),b=j?a.beats[j-1]:0;
  var q=still?(n?1:0):ramp((t-b)/(a.beats[j]-b)),f=still?0:sin(t*18);
  var r=j%2?-1:1,reach=a.len+3;
  var tip=!j?22+(reach-22)*out(q):reach-Math.min(68,a.len*.64)*sin(pi*q);
  if(a.fin)tip=reach;
  var y=a.edge+(a.fin?0:r*(1-q)*5*a.k),drop=a.fin&&a.dash&&!still?out(d/.18):0;
  if(a.fin&&a.dash)tip+=(a.dash-reach)*drop;
  g.save();
  g.globalAlpha*=1-ramp((d-.17)/.39);
  y-=drop*a.edge*.60;
  if(n){
    var full=!!a.dash&&a.fin?Math.min(a.len,a.dash):a.len;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,4+s*3,full+6,4,s*(6+f),5,steel,s>0?ice:white);
    }
  }
  wake(g,tip,y,q,a.k*(1-.65*drop),small);
  place(g,tip,y,still?0:r*(q-1)*.084,Math.min(small?1:1.32,.75+a.len/180));
  g.scale(1,a.k);
  spear(g,a.big,still?0:t*22,q,small,tip);g.restore();
  g.restore();
}

var rim=[[6,-12],[13,-10],[14,-3],[13,4],[10,10],[5,15]];
function plates(g,v,a,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN;
  if(!a.big||!n)return;
  var u=a.fin&&guarded(a,v.vu[a.id])?(still?1:out(d/.42)):0;
  for(var i=0;i<n;i++){
    var side=i%2?1:-1,j=Math.floor(i/2),p=rim[j];
    var x=(j+.5)*a.len/6,y=a.edge+side*14*a.k;
    var k=still?1:.36+.64*out((v.gclk-a.taps[i].at)/.11);
    if(u){
      var dx=p[0]*side*a.k,dy=p[1]*a.k;
      x+=((a.dash||0)+(a.dy?dy*a.dy:dx*a.dx)-x)*u;
      y+=(a.edge+(a.dy?dx:dy)*a.side-y)*u;
    }
    place(g,x,y,0,(.71+u*.2)*a.k*k);
    upright(g,a);g.rotate((1-u)*side*.48);scale(g,small);g.restore();
  }
}
function upright(g,a){
  if(a.dy)g.transform(0,a.side,a.dy,0,0,0);else g.scale(a.dx||1,a.side);
}
D.skfx.kind('dragon_pike',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    ride(g,v,a,t,d);
    path(g,a);
    g.globalAlpha*=1-ramp((d-.43)/.26);
    thrust(g,v,a,t,d);plates(g,v,a,d);
  }finally{g.restore();}
}});
function guarded(a,w){
  return a.def&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.buffs.def===a.def&&a.def.t>0;
}
function crest(g,v,a,d){
  var w=v.vu[a.id],still=v.calmN;
  if(!w||w.gone||w.u.dead||w.u.veil)return;
  var x=w.x*16+8,y=w.y*16+16;
  if(guarded(a,w)){
    place(g,x,y,0,.64);
    for(var side=-1;side<=1;side+=2){
      place(g,0,0,0,1);g.scale(side,1);
      poly(g,ink,[0,2,11,-5,8,3,0,8]);
      poly(g,ice,[0,3,9,-3,7,2,0,7]);g.restore();
    }
    scale(g,true);g.restore();
  }

  for(var i=0;i<a.call.length;i++){
    var e=v.vu[a.call[i]];
    if(!e||e.gone||e.u.veil||e.u.dead||e.u.hate!==a.id||e.u.hateT<=v.sim.t)continue;
    var ex=e.x*16+8,ey=e.y*16+16;
    place(g,ex,ey,Math.atan2(y-ey,x-ex),still?.74:.57+.24*out(d/.23));
    poly(g,ink,[7,0,-4,-5,-2,0,-4,5]);
    poly(g,red,[6,0,-3,-4,-1,0,-3,4]);
    poly(g,gold,[6,0,1,-2,2,0,1,2]);g.restore();
  }
}
D.skfx.kind('dragon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,still=v.calmN,small=M.compact(v),d=v.gclk-a.mark;
  g.save();
  try{
    for(var i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.taps[i],t=v.gclk-m.at;if(t>.14)continue;
      var q=still?0:out(t/.14),s=i%a.group-(a.group-1)*.5;
      var point=!small&&a.fin&&i===n-1;
      for(var j=0;j<m.hits.length;j++){
        var h=m.hits[j];
        place(g,h[0],h[1],Math.atan2(a.dy,a.dx)+s*.38,(point?1.13:.86)-q*.71);
        if(point){
          stroke(g,-13,-8,5,2,2,3,wine,gold);
          stroke(g,-9,9,5,0,-2,3,steel,ice);
        }
        poly(g,steel,[-10,-1,1,-2,10,0,1,3,-10,1]);
        poly(g,i%2?ice:white,[-9,0,0,-2,10,0,1,1]);
        if(!small)glint(g,1,0,point?7:4);g.restore();
      }
    }
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.58)/.36);
      crest(g,v,a,d);
    }
  }finally{g.restore();}
}});

function buckler(g,t){
  var u=out(t/.4);
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,0,1);g.scale(i,1);
    for(var j=0;j<3;j++){
      var x=u*(24-j*4),y=-16+j*6;
      if(x<9)continue;
      poly(g,ink,[7,-6+j*5,x,y,x-4,y+7,9,j*5]);
      poly(g,white,[8,-5+j*5,x-2,y+3,x-5,y+6,9,j*5-1]);
    }
    g.restore();
  }
  poly(g,ink,[0,-21,19,-13,16,6,0,23,-16,6,-19,-13]);
  poly(g,steel,[0,-18,16,-11,13,5,0,20,-13,5,-16,-11]);
  poly(g,silver,[0,-18,0,19,-13,5,-16,-11]);
  for(i=0;i<12;i++){
    var p=rim[Math.floor(i/2)];
    place(g,p[0]*(i%2?1:-1),p[1],0,.91);scale(g,false);g.restore();
  }
  poly(g,ink,[0,-15,10,-6,9,3,0,16,-9,3,-10,-6]);
  poly(g,gold,[0,-13,8,-5,7,3,0,14,-7,3,-8,-5]);
  for(i=-1;i<=1;i+=2){
    stroke(g,0,-6,i*18*u,11,11*i,6,wine,red);
    stroke(g,0,-6,i*18*u,11,10*i,1.7,red,gold);
  }
  oval(g,0,0,7,7,ink);oval(g,0,0,6,6,gold);oval(g,0,0,4,4,red);
  glint(g,2,-2,2.4+2*sin(pi*t));
}
M.solo.zhaoyun={floor:1,delay:.29,span:.91,
  scene:function(g,p){
    var a=p.dragonPath;if(!a||a.cut||p.landed)return;
    g.save();path(g,a);
    stroke(g,-3,6,14,6,3,3,steel,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.dragonPath;if(!a||a.cut||!a.fin||!guarded(a,v.vu[a.id]))return;
    g.save();path(g,a);
    place(g,a.dash||0,a.edge,0,a.k*(1+.05*sin(pi*t)));
    upright(g,a);buckler(g,t);g.restore();g.restore();
  }
};
D.stellar.designs.w_zhaoyun_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=-1;i<=1;i+=2)stroke(g,-16,10*i,18,8*i,i*7,2,silver,white);
  g.restore();
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15112a',navy='#152462',blue='#2c58c4',sky='#57baf7',ice='#b3f5ff',white='#ffffec';
var ochre='#ac5622',gold='#ffbf36',cream='#ffe395',red='#db2e30',coral='#ff895b',lilac='#d1a0ff';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function position(v,x,y,s,big){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;

  var field=!v.skillPreview&&w>206,half=big?80:63;
  var k=Math.min(field&&!big?1.18:1,(w-6)/(2*half),(h-6)/84);
  if((s>0?l+w-x:x-l)<half*k)s=-s;
  var cx=Math.max(l+half*k,Math.min(l+w-half*k,x+(field?s*48:0)));
  var back=big&&field?Math.min(1.85,(s>0?cx-l:l+w-cx)/(80*k)):1;
  return {x:cx,y:Math.max(t+38*k,Math.min(t+h-46*k,y-(field?52:38)*k)),s:s,k:k,back:back};
}

function read(c,events,i){
  var a=c.vow;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g){a.foes=e.ids.slice();M.readTaunt(c,e);}
    if((e.t!=='buff'&&e.t!=='cleanse')||!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.side!==a.side||w.u.dead)continue;
    if(e.t==='cleanse')a.clear.push({id:e.id,at:c.V.gclk});
    else if((e.s==='shd'||e.s==='atk')&&e.p>0){
      var r=e.s==='shd'?M.wardEvent(c,w,events,i,guard):M.bestow(c,events,i,'atk',silk);
      if(r)a[e.s].push({id:e.id,b:r.shd||r.buff,at:c.V.gclk});
    }
  }
}
function signal(c,last){
  var a=c.vow;
  a.n++;a.fin=last;a.mark=c.V.gclk;
  if(a.big===last)c.sfx('shieldUp').light(c.ux,c.uy,24,ice,.42,.33);
  else c.sfx('swoosh').light(c.ux,c.uy,26,gold,.43,.28);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeanne',big),{tier:big?5:4,guest:'jeanne',own:1,
    motion:big?'빛의 검 양옆에 흰 깃발이 펼쳐진다':'방패 위로 푸른 깃발이 나부낀다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      var a=M.bindCast(c,'vow',read,{big:big,side:c.u.side,loc:position(v,x,y,s,big),mark:v.gclk,
        atk:[],shd:[],clear:[],foes:[],calls:[],n:0,cancel:false,fin:false});
      c.dim(big?.89:.67).castPose(big?gold:ice).sfx('gandalHorn');
      a.cast=c.v&&c.v.cast;
      var dur=c.S.beats[0]+(big?1.62:1.41);
      if(c.on)c.fx('vowFlag',{a:a,dur:dur});
      c.fx('vowBonds',{a:a,dur:dur});
    },
    pulse:function(c){signal(c,false);},beat:function(c,i,last){signal(c,last);},
    cancel:function(c){
      var a=c.vow;a.cancel=true;
      M.cancelCast(c);
    }
  });
});
function lily(g,x,y,r,c,h){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.25,-.47,.11,.14,.19,.8,0,1,-.19,.8,-.11,.14,-.25,-.47]);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    poly(g,c,[.08,.34,.27,-.27,.62,-.49,.91,-.18,.73,.24,.63,-.04,.42,-.05,.23,.25,.49,.68,.16,.56]);
    g.restore();
  }
  box(g,-.47,.17,.94,.16,h);g.restore();
}
function shield(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-13,13,-8,11,5,6,12,0,16,-6,12,-11,5,-13,-8]);
  poly(g,gold,[0,-11,11,-7,9,5,5,11,0,14,-5,11,-9,5,-11,-7]);
  poly(g,blue,[0,-9,9,-6,7,5,0,11,-7,5,-9,-6]);poly(g,navy,[0,-9,9,-6,7,5,0,11]);
  lily(g,0,0,6.5,white,gold);g.restore();
}

function cloth(g,t,u,big,small,back){
  var w=Math.round(13+(big?76*back-13:85)*u),h=big?36:33,n=small?24:48;
  var phase=t*9,top=[],hem=[],i,j,x,y,q;
  for(i=0;i<=n;i++){
    q=i/n;
    var wave=8*q-phase;
    top[i]=Math.round(q*(6*sin(wave)-4+1.8*sin(14*q-phase*1.5)));
    hem[i]=Math.round(h+q*(6*sin(wave-.75)-3+1.8*sin(14*q-phase*1.5-.6)));
  }

  function edge(c,inset){
    var end=w-inset*2;
    g.beginPath();g.moveTo(0,inset);
    for(i=1;i<=n;i++){
      x=Math.min(end,Math.round(w*i/n));
      g.lineTo(x,top[i-1]+inset);g.lineTo(x,top[i]+inset);
    }
    g.lineTo(Math.round(w*.74)-inset,Math.round((top[n*3/4]+hem[n*3/4])*.5));
    g.lineTo(end,hem[n]-inset);
    for(i=n-1;i>=0;i--){
      x=Math.min(end,Math.round(w*i/n));
      g.lineTo(x,hem[i+1]-inset);g.lineTo(x,hem[i]-inset);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  edge(ink,0);edge(gold,1.5);edge(big?white:blue,3.5);
  if(u<.12)return;
  for(i=2;i<n*.7;i++){
    q=i/n;
    var shade=cos(8*q-phase),dx=Math.round(w*(i+1)/n)-Math.round(w*q);
    x=Math.round(w*q);y=top[i]+4;
    var col=shade<-.8?(big?'#ffedbe':'#5691f1'):shade>.89?(big?'#94b9ee':navy):shade>.55?(big?'#d6e7ff':'#1d3897'):null;
    if(col){
      var fold=Math.round(20*(1-Math.abs(shade)));
      box(g,x,y+fold,dx,hem[i]-y-4-fold*2,col);
    }
    if(!small&&shade<-.97)box(g,x,y,dx,9,big?white:sky);
    if(!small&&i%3===0){
      box(g,x,hem[i]-6,2,1,big?gold:cream);box(g,x,top[i]+2,2,1,white);
    }
  }

  j=Math.round(n*(big?back>1.3?.59:.48:.38));x=Math.round(w*j/n);y=Math.round((top[j]+hem[j])*.5);
  place(g,x,y,.13*cos(8*j/n-phase),Math.min(1,u*2));
  lily(g,0,1,13,big?navy:ink,ochre);
  lily(g,0,0,11.5,big?blue:gold,big?gold:white);g.restore();
}
function standard(g,t,d,fin,small,calm){
  var u=calm?1:out(t/.21),fly=fin?(calm?1:out(d/.46)):0;
  place(g,48,45,calm?0:.19*(1-u),1);
  oval(g,0,-1,12,2,ink);
  var y=-43-23*u;
  box(g,-2,y,4,-y,ink);box(g,-1,y,2,-y,ochre);box(g,-1,y,1,-y,cream);
  g.save();g.translate(0,y+2);g.scale(-1,1);
  cloth(g,calm?0:t,fly,false,small);
  if(!small&&fly>0)stroke(g,0,0,62*fly,-6+sin(t*9)*4,7,5,red,cream);
  g.restore();
  poly(g,ink,[-6,y,0,y-14,6,y,0,y+4]);poly(g,gold,[-4,y,0,y-11,4,y,0,y+2]);
  poly(g,white,[-4,y,0,y-11,0,y+1]);
  box(g,-4,y+2,8,3,ochre);box(g,-4,y+2,8,1,cream);
  shield(g,0,-17,.62+.48*u);
  g.restore();
}
function sword(g,light){
  poly(g,ink,[-5,12,-4,-22,0,-34,4,-22,5,12,2,15,2,27,-2,27,-2,15]);
  poly(g,sky,[-3.6,12,-2.6,-21,0,-30,2.6,-21,3.6,12]);
  poly(g,white,[-3.6,12,-2.6,-21,0,-30,0,12]);box(g,-.65,-20,1.3,30,light?gold:blue);
  box(g,-2,14,4,12,ochre);box(g,-1,16,2,9,navy);
  poly(g,ink,[-14,5,-8,8,0,9,8,8,14,5,12,12,0,17,-12,12]);
  poly(g,gold,[-12,7,-7,10,0,11,7,10,12,7,11,11,0,15,-11,11]);
  oval(g,0,12,4,4,ochre);oval(g,0,12,3,3,light?white:red);
  poly(g,ink,[-4,27,0,23,4,27,0,31]);B.spark(g,0,27,3,gold,1);
}
function beacon(g,t,d,fin,small,calm,back){
  var u=calm?1:out(t/.32),lift=fin?(calm?1:out(d/.58)):0;
  var time=calm?0:t;
  if(fin&&!small){

    for(var j=-1;j<=1;j+=2){
      stroke(g,0,10,j*75*lift*(j<0?back:1),22+6*sin(time*8+j),j*19,10,ochre,gold);
      stroke(g,0,10,j*52*lift*(j<0?back:1),30+5*cos(time*9+j),j*16,6,gold,cream);
    }
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(0,-18);
    cloth(g,time+s*.13,lift,true,small,s<0?back:1);
    g.restore();
  }
  place(g,0,10*(1-u),.31*(1-u),.73+.27*u);
  sword(g,fin);
  if(fin)B.spark(g,0,-29,calm?5:4+6*(1-lift),white,1);
  g.restore();
}
X.kind('vowFlag',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-(a.big?1:.8))/.55);
    g.translate(a.loc.x,a.loc.y);g.scale(a.loc.s*a.loc.k,a.loc.k);
    if(a.big)beacon(g,t,d,a.fin,small,calm,a.loc.back);
    else standard(g,t,d,a.fin,small,calm);
  }finally{g.restore();}
}});


function guard(g,a,w,v){
  var r=w.vow,k=r.shd.p/r.full;
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.79))return;
  var z=2+6*k;
  stroke(g,-z,-3,z,-3,7,3,navy,ice);
}
function silk(g,a,w,v,front,spn,pose){
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.79))return;
  var attack=!v.calmN&&(pose==='atk'||w.lunge&&w.lunge.t<.7);
  stroke(g,5,-1,attack?12:8,attack?-10:-5,3,attack?4:2,ochre,gold);
}
function seen(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}

function badge(g,v,a,key,calm){
  for(var i=0;i<a[key].length;i++){
    var b=a[key][i],w=seen(v,b.id);
    if(!w||w.u.side!==a.side)continue;
    if(key!=='clear'&&(w.u.buffs[key]!==b.b||b.b.t<=0||b.b.p<=0))continue;
    var named=v.sel===b.id&&!v.skillPreview,age=v.gclk-b.at;
    var u=calm?1:out(age/.25);
    place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.85:1);
    if(key==='shd'){
      var span=(.5+.5*u)*Math.min(1,b.b.p/(b.b.mx||b.b.p));
      stroke(g,-9*span,-3,9*span,-3,7,6,navy,ice);
      stroke(g,-8*span,-3,8*span,-3,6,3,sky,white);
    }else if(key==='atk'){
      var tip=-5-3*u;
      poly(g,ink,[-3,0,-2,tip+3,0,tip-1,2,tip+3,3,0,0,3]);
      poly(g,gold,[-2,0,0,tip,2,0,0,2]);box(g,-3.5,-1,7,1.3,cream);
    }else if(age<.55){
      g.globalAlpha*=1-ramp((age-.14)/.4);
      for(var j=-1;j<=1;j+=2){
        place(g,j*(5+6*u),-4-5*u,j*u,1);
        poly(g,lilac,[-2,-4,2,-3,1,0,-2,2,0,-2]);B.spark(g,0,0,2.3,white,1);g.restore();
      }
    }
    g.restore();
  }
}
X.kind('vowBonds',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim.result)return;
  var d=v.gclk-a.mark,calm=v.calmN,caller=seen(v,a.id);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.61)/.47);
    badge(g,v,a,'clear',calm);badge(g,v,a,'shd',calm);badge(g,v,a,'atk',calm);

    if(!caller)return;
    for(var i=0;i<a.calls.length;i++){
      var h0=a.calls[i],w=seen(v,h0.id);
      if(!w||w.u.hate!==a.id||w.u.hateT!==h0.until||w.u.hateT<=v.sim.t)continue;
      var h=Math.atan2(caller.y-w.y,caller.x-w.x);
      place(g,w.x*16+8,w.y*16+15,h,1);
      poly(g,ink,[-4,-3,1,-3,5,0,1,3,-4,3,-1,0]);
      poly(g,red,[-3,-2,1,-2,4,0,1,2,-3,2,0,0]);poly(g,coral,[0,-2,4,0,0,2,1,0]);
      g.restore();
    }
  }finally{g.restore();}
}});

M.solo.jeanne={floor:1,delay:.57,span:1.04,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-8,p.y+6,p.x+8,p.y+6,4,2,navy,ice);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var loc=p.vow&&p.vow.loc||position(v,p.x,p.y,cos(p.a)<0?-1:1,true),u=out(t/.65),open=ramp((t-.22)/.48);
    place(g,loc.x,loc.y,0,loc.k);
    g.globalAlpha*=.32+.68*open;
    B.ring(g,0,0,23*u,3,ink,1);B.ring(g,0,0,23*u,1.5,gold,1);
    for(var i=0;i<12;i++){
      place(g,0,0,pi*i/6+.51*(1-u),u);
      poly(g,ink,[0,-7,-6,-16,0,-24,6,-16]);
      poly(g,i%2?sky:blue,[0,-9,-4.8,-16,0,-22,4.8,-16]);
      poly(g,i%2?white:ice,[0,-10,-2,-16,0,-20,2,-16]);
      if(i%3===0)B.spark(g,0,-25,4,white,1);
      g.restore();
    }
    oval(g,0,0,11*open,11*open,navy);B.ring(g,0,0,11*open,1.5,gold,1);
    lily(g,0,0,10*open,gold,white);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#17172c',navy='#2d3863',wine='#730e30',red='#e71830',hot='#ff5e33';
var bronze='#9e441f',gold='#ffb62f',cream='#ffefac',white='#fffaf5',edge='#a3edff';

function read(c,evs,i){
  var a=c.tide,w=c.v,e;
  if(!a.fin||!w||!w.u._wDg||w.u.dead)return;
  while(++i<evs.length){
    e=evs[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='wiMark'||e.id!==c.u.id||e.k!=='dodge'||e.ids.indexOf(c.u.id)<0)continue;
    var b=a.guard=w.u._wDg;

    if(b.n>0&&b.t>c.V.sim.t)w.redTide={guard:b,left:b.n};
    break;
  }
}
D.redTide={
  start:function(c,big){
    var a=c.tide={big:big,id:c.u.id,x:c.ux,y:c.uy,face:c.u.face<0?-1:1,at:c.V.gclk,
      mark:c.V.gclk,n:0,fin:false,cancel:false,hits:[],guard:null};
    c.readBeat=read;
    c.dim(big?.41:.23).castPose(hot).sfx('swoosh');a.cast=c.v&&c.v.cast;
    c.fx('gwakjaeu_silk',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.19});
  },
  slash:function(c,last){
    var a=c.tide;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y});
    },12);
    if(!a.hits.length)return;
    c.boom(a.big&&last?'yoruCut':a.n===2?'soroCut':'slash');
    if(last)c.shake(a.big?.22:.14).stop(a.big?.047:.028);
  },
  cancel:function(c){
    var a=c.tide;a.cancel=true;
    M.cancelPose(c,a);
  },
  dodge:function(v,evs,i){
    var e=evs[i],w=v.vu[e.id],p=w.redTide,b=p.guard;
    if(w.u._wDg!==b||b.t<=v.sim.t||w.u.dead||b.n>=p.left)return;
    var used=p.left-b.n,q=v.vu[e.by],h=evs[i+1];
    p.left=b.n;

    if(used!==1||!q||q.u.side===w.u.side||q.u.veil)return;
    for(var j=i+1;j<evs.length;j++)if(evs[j].t==='miss'&&evs[j].id===e.id)return;
    var back=b.ctr&&h&&h.t==='hit'&&h.by===e.id&&h.id===e.by&&h.v>0&&!h.series&&
      Math.abs(q.u.x-w.u.x)+Math.abs(q.u.y-w.u.y)<=2;
    p.turn={at:v.gclk,x:w.x,y:w.y,dx:(q.x-w.x)*16,dy:(q.y-w.y)*16,back:!!back};
  }
};
function jewel(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-4,4,0,0,4,-4,0]);poly(g,gold,[0,-3.2,3.2,0,0,3.2,-3.2,0]);
  poly(g,white,[0,-3.1,0,2,-3.1,0]);poly(g,red,[0,-2,2,0,0,2,-2,0]);
  g.restore();
}

D.redTide.active=function(v,w){
  var p=w.redTide,b=p.guard;
  if(w.gone||w.u.dead||w.u._wDg!==b||v.sim.t>=b.t)return false;
  return b.n>0||!!(p.turn&&!v.calmN&&v.gclk-p.turn.at<.31);
};
D.redTide.draw=function(g,v,w){
  if(w.u.veil||!v.onScreen(w.x,w.y))return;
  var p=w.redTide,b=p.guard,t=p.turn,d=t?v.gclk-t.at:1;
  g.save();
  try{
    for(var i=0;i<b.n;i++)jewel(g,w.x*16+8+(i-(b.n-1)/2)*4.5,w.y*16+14,.69);
    if(!t||d>=.31||v.calmN)return;
    var h=out(d/.31),r=Math.hypot(t.dx,t.dy);
    place(g,t.x*16+8,t.y*16+8,Math.atan2(t.dy,t.dx),1);
    g.globalAlpha*=1-h*h;
    stroke(g,-5,1,-3,10+12*h,-9,6,red,cream);
    if(t.back){
      stroke(g,0,2,r,1,8,5,wine,hot);
      stroke(g,r-5,9,r+6,-7,3,4,gold,white);
    }
    g.restore();
  }finally{g.restore();}
};

function saber(g,small){
  poly(g,ink,[-2,-3,31,-4,47,-10,43,-4,33,0,9,3,-2,3]);
  poly(g,edge,[-1,-2,31,-3,45,-8,41,-4,29,0,-1,2]);
  poly(g,white,[-1,0,31,-1,45,-8,41,-4,30,0,-1,2]);
  poly(g,navy,[0,-2,32,-3,39,-5,31,-2,0,-.6]);
  poly(g,ink,[-22,-3,-1,-3,-1,3,-22,3]);
  g.fillStyle=wine;g.fillRect(-20,-2,19,4);
  if(!small)for(var j=-16;j<=-5;j+=4)poly(g,gold,[j,-2,j+2,0,j,2,j-2,0]);
  oval(g,-20,0,2.1,3.2,gold);oval(g,-20,0,1.1,1.8,red);
  oval(g,0,0,3.3,8.6,ink);oval(g,0,0,2.2,7,gold);oval(g,0,0,1,4,cream);
}
function sheath(g){
  poly(g,ink,[-1,-5,34,-6,49,-10,48,-2,30,3,-1,5]);
  poly(g,wine,[1,-4,32,-5,48,-9,46,-3,28,1,1,4]);
  poly(g,red,[1,-4,32,-5,48,-9,43,-6,29,-3,1,-1]);
  poly(g,gold,[40,-7,49,-10,48,-2,42,-.4]);
  g.fillStyle=gold;g.fillRect(0,-5,4,10);
  jewel(g,12,-.6,1.1);
}

function silk(g,x,y,dx,dy,b,w,phase,small){
  var count=small?7:14,px=x,py=y,ax=x,ay=y,bx=x,by=y;
  for(var i=1;i<=count;i++){
    var q=i/count,z=sin(pi*q),wave=sin(q*8+phase);
    var u=x+dx*q+6*z*wave,r=y+dy*q+b*z+4*q*wave;
    var h=w*(.32+.77*z)*(.86+.14*wave),nx=u-(r-py)*.17,ny=r+h;
    var lx=u+(r-py)*.17,ly=r-h;
    poly(g,wine,[ax,ay,bx,by,nx,ny,lx,ly]);
    poly(g,red,[ax,ay,lx,ly,u,r+2,px,py+2]);
    poly(g,hot,[ax,ay,lx,ly,lx,ly+h*.3,ax,ay+h*.3]);
    if(!small)poly(g,gold,[bx,by,nx,ny,nx,ny-1.35,bx,by-1.35]);
    px=u;py=r;ax=lx;ay=ly;bx=nx;by=ny;
  }
  poly(g,red,[ax,ay,ax+dx*.18,ay+4,px,py,bx+dx*.11,by+6,bx,by]);
}
function badge(g,x,y,t,k,small){
  place(g,x,y,t*.18,k);
  if(!small){
    stroke(g,-2,0,-6+t*3,10,-1,5,wine,red);
    stroke(g,1,0,2+t*3,11,3,5,red,gold);
  }
  jewel(g,0,0,1.47);g.restore();
}
function basic(g,a,t,d,calm,small){
  var u=calm?.86:a.n?out(d/.27):0,fold=calm?0:ramp((d-.46)/.56);
  var open=(1-fold)*(.38+.62*u),x=7+29*open,y=23+3*u;
  var angle=-.12-.19*open,wind=calm?0:sin(t*9);

  var lock=ramp((fold-.08)/.46),reach=61*open;
  var grip=x-reach*(1-lock+lock*cos(angle)),gy=y-4*open*(1-lock)-reach*lock*sin(angle);
  var tilt=calm?-.6:angle-.74*(1-u)+.37*u*(1-lock);
  if(open>.06){
    silk(g,x,y,35*open,-26*open,-8*open,8*open,wind,small);
    silk(g,grip,gy,-37*open,-42*open,10*open,11*open,t*11,small);
  }
  place(g,grip,gy,tilt,.92-.17*lock);
  saber(g,small);g.restore();
  place(g,x,y,angle,.75);
  sheath(g);g.restore();
  if(a.n&&!calm&&a.hits.length&&d<.38){
    g.save();g.globalAlpha*=1-ramp(d/.38);
    stroke(g,-51,22,62,-20,43,18,red,gold);
    stroke(g,-45,25,59,-17,40,8,edge,white);
    g.restore();
  }
}
function split(g,a,t,d,calm,small){
  var n=a.n,fold=calm||!a.fin?0:ramp((d-.34)/.65),spread=calm?1:out(t/.21);
  var final=a.fin?(calm?1:out(d/.28)):0;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var i=s<0?1:2,cut=n===i,pass=n>=i;
    var u=calm?1:cut?out(d/.18):pass?1:0;
    var arm=(.56+.44*spread)*(1-.82*fold),wind=calm?0:sin(t*11+s);
    var x=(57-14*u+4*final)*arm,y=-11+25*arm+4*wind;
    silk(g,7,16,51*arm,(8-32*final)*arm,8+wind*2,10*arm,t*8+s,small);
    silk(g,4,22,59*arm,(-7-40*final)*arm,-12,9*arm,t*7-s,small);
    if(!small)stroke(g,0,21,75*arm,15-44*final,18,3,hot,cream);
    place(g,x,y,-1.36-.65*u+.43*final,.87*(1-fold));
    saber(g,small);g.restore();
    if(!calm&&a.hits.length&&cut){
      g.save();g.globalAlpha*=1-ramp(d/.205);
      stroke(g,56,32,-49,-18,13,19,wine,red);
      stroke(g,56,29,-49,-18,16,8,cream,white);
      g.restore();
    }
    g.restore();
  }
  if(n===2||a.fin){
    var show=calm?1:a.fin?(1-final):out(d/.15);
    if(show>0){
      place(g,0,-32-28*(1-show),pi*.5,.96*show);
      saber(g,small);g.restore();
    }
  }
  if(a.fin&&!calm&&d<.33&&a.hits.length){
    g.save();g.globalAlpha*=1-ramp(d/.33);
    for(s=-1;s<=1;s+=2){
      stroke(g,0,-49,s*59,25,-31*s,18,wine,red);
      stroke(g,1,-42,s*54,25,-28*s,6,cream,white);
    }
    g.restore();
  }
}

function seals(g,a,v,t,d,small,calm){
  var b=a.guard,w=v.vu[a.id];
  if(!b||!w||w.u._wDg!==b||b.t<=v.sim.t||!b.n)return;
  var open=calm?1:out(d/.24),fold=calm?0:ramp((d-.68)/.4);
  var h=(a.big?4:3),k=open*(1-fold);
  for(var j=0;j<b.n;j++){
    var x=(j-(h-1)*.5)*24*k,y=8+(20-3*Math.abs(j-(h-1)*.5))*k,wind=calm?0:sin(t*12+j);
    badge(g,x,y,wind,k,small);
  }
}
D.skfx.kind('gwakjaeu_silk',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];
  if(a.cancel||!w||w.gone||w.u.veil)return;
  var calm=v.calmN,small=M.compact(v);
  var t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.79)/.21);
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.face,1);
    if(a.big)split(g,a,t,d,calm,small);
    else basic(g,a,t,d,calm,small);
    seals(g,a,v,t,d,small,calm);
    g.restore();
    if(!a.n||d>.24)return;
    var q=calm?.55:out(d/.24),angle=a.big?(a.n===1?.69:a.n===2?-.69:1.52):-.44;
    g.globalAlpha*=1-q*q;
    for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i];
      place(g,h.x*16+8,h.y*16+9,angle*a.face,1);
      stroke(g,-11-q*6,0,11+q*6,0,1,6,red,cream);
      stroke(g,-10,-1,12,-1,1,2,edge,white);
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.gwakjaeu={floor:1,delay:.04,span:1.05,
  scene:function(g,p){
    if(p.landed)return;
    var held=p.aw?1-Math.abs(p.h*2-1):1-p.h;
    for(var s=-1;s<=1;s+=2){
      var x=p.x+s*55;
      stroke(g,x,p.y+23,x+s*8,p.y-10-22*held,-17*s,5,red,cream);
    }
  },

  draw:function(g,p,t){
    var h=sin(pi*t),k=ramp((t-.54)/.46),loop=out(t/.69);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y+17,0,1);g.scale(s,1);
      var x=0,y=2,r=(1-k*.8),count=22;
      for(var j=1;j<=count;j++){
        var q=j/count,theta=pi*q*2*loop;
        var u=(29-29*cos(theta)+9*sin(theta))*r;
        var w=(3-23*sin(theta)-14*(1-cos(theta)))*r;
        stroke(g,x,y,u,w,0,6*h,bronze,red);
        stroke(g,x,y-1,u,w-1,0,2.2*h,gold,cream);
        if(j%4===0)jewel(g,u,w,h*.78);
        x=u;y=w;
      }
      stroke(g,0,0,45*(1-k),12,11,10*h,wine,hot);
      g.restore();
    }
    jewel(g,p.x,p.y+16,1.42*h);
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,stroke=P.stroke,place=P.place,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,stamp=P.stamps(true);
var ink='#24162b',wine='#761733',red='#c62f30',orange='#ff762c',pink='#ff89a0';
var gold='#ffbc39',brass='#ad5722',ivory='#fff4b6',white='#fffff5',ice='#bdefff';
var pine='#124b58',jade='#11a584',mint='#9dffd5',green='#82cf34',blue='#3666c4';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

function read(c,evs,i){
  var a=c.meal;
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var heal=e.t==='heal'&&e.v>0&&!e.drain;
    var def=e.t==='buff'&&e.s==='def'&&e.p>0;
    if(!heal&&!def&&e.t!=='cleanse')continue;
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.dead||w.u.veil||w.u.side!==a.side)continue;
    var b=a.served[e.id]||(a.served[e.id]={n:0,hp:0});
    if(heal){
      if(b.n!==a.n){b.n=a.n;b.hp=0;b.at=a.mark;b.slot=a.port++;}
      b.hp+=e.v;
    }else if(def)b.guard=w.u.buffs.def;
    else b.clean=a.mark;
  }
}
function course(c,last){
  var a=c.meal;
  a.mark=c.V.gclk;a.n++;a.fin=last;a.port=0;
  c.sfx(last?'heal':a.n===1?'ready':'coinTick').light(c.ux,c.uy,last?34:24,last?gold:mint,last?.53:.39,.28);
}

function seat(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var low=t+h-y>115,z=Math.min(low?1.18:.91,w/140),gap=65*z;
  return {x:Math.max(l+gap,Math.min(l+w-gap,x)),y:low?y+62*z:Math.max(t+34*z,y-70*z),s:s,z:z};
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('janggeum',big),{tier:big?5:4,guest:'janggeum',own:1,
    motion:big?'다섯 칸 찬합이 열리고 홍시가 놓인다':'밥그릇 뚜껑이 열리고 금수저가 밥을 뜬다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(.28).castPose(big?gold:mint);
      var v=c.V,dur=c.S.beats[0]+1.38;
      var a=c.meal={big:big,side:c.u.side,n:0,at:v.gclk,mark:v.gclk,fin:false,cancel:false,
        served:Object.create(null),cast:c.v&&c.v.cast,loc:seat(v,c.ux*16+8,c.uy*16+8,c.u.face<0?-1:1)};
      if(v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.mealAt=a.loc;p.mealSim=v.sim;break;}
      }
      if(c.on)c.fx('royalMeal',{a:a,dur:dur});
      c.fx('warmRice',{a:a,dur:dur});
    },
    pulse:function(c){course(c,false);},beat:function(c,i,last){course(c,last);},
    cancel:function(c){c.meal.cancel=true;M.cancelPose(c,c.meal);}
  });
});
function plum(g,x,y,r,c){
  for(var i=0;i<5;i++){
    var z=.4*pi*i;
    oval(g,x+sin(z)*r*.63,y-cos(z)*r*.63,.44*r,.44*r,c);
  }
  oval(g,x,y,r*.34,r*.34,gold);
}
function persimmon(g,x,y,r){
  place(g,x,y,0,r);
  oval(g,0,0,1,.84,wine);oval(g,0,-.09,.96,.78,red);
  oval(g,-.09,-.19,.82,.67,orange);oval(g,-.55,-.3,.16,.11,ivory);
  poly(g,pine,[-.86,-.79,-.27,-.82,.04,-1.05,.21,-.78,.9,-.66,.31,-.54,-.08,-.31,-.26,-.62]);
  poly(g,green,[-.7,-.77,-.04,-.74,-.13,-.47]);box(g,-.09,-1.28,.18,.58,brass);g.restore();
}
function steam(g,x,y,t,k){
  var w=3*sin(6*t+k),h=17+4*sin(4*t+k);
  stroke(g,x,y,x+w,y-h*.56,5,2.5,ice,white);
  stroke(g,x+w,y-h*.56,x-w,y-h,-4,1.8,ivory,white);
}

function rice(g,small){
  oval(g,0,23,19,3,ink);
  box(g,-10,16,20,7,ink);box(g,-8,16,16,5,blue);box(g,-8,20,16,1,ice);
  poly(g,ink,[-24,0,24,0,20,12,12,19,-12,19,-20,12]);
  poly(g,ice,[-22,0,22,0,18,11,10,17,-10,17,-18,11]);
  poly(g,white,[-21,1,15,1,10,12,-12,15,-17,11]);
  for(var s=-1;s<=1;s+=2)stroke(g,s*5,15,s*18,7,4*s,4,blue,ice);
  plum(g,0,12,4.7,blue);
  oval(g,0,0,24,8,ink);oval(g,0,-1,22.8,7.5,gold);oval(g,0,-1,21,6,blue);
  oval(g,0,-4,19.6,8.6,ice);oval(g,-1,-6,18,9,white);
  for(var j=0;j<7;j++)oval(g,(j-3)*4,-11-(3-Math.abs(j))*1.4,3.5,2.6,white);
  if(!small)for(j=0;j<11;j++)oval(g,13*cos(j*2.4),-7+sin(j*4)*4,1.3,.75,j%2?ice:ivory);
  stroke(g,-1,-5,9,-11,-3,5,pine,green);plum(g,-4,-7,3.7,red);
}
function bowl(g,t,d,fin,calm,small){
  var u=calm?1:out(t/.45),lift=fin?(calm?1:ramp(d/.35)):0;
  stamp(g,small?'plain':'rice',-25,-20,50,47,rice,small);
  if(!small)steam(g,1,-15,t,0);
  place(g,-13*u,-4-18*u-lift,-.45*u-.34*lift,1-.39*u);
  oval(g,0,-3,24,8,ink);oval(g,0,-4,23,7,blue);oval(g,0,-6,21,6,ice);
  oval(g,0,-7,19,4,white);oval(g,0,-10,6,4,ink);oval(g,0,-11,5,3,gold);
  g.restore();
  place(g,11+12*lift,-3-17*lift,-.99+.55*lift,1+.26*lift);
  box(g,0,-2,21,4,ink);box(g,0,-1.3,20,2.6,gold);box(g,2,-1,17,.85,ivory);
  oval(g,0,0,8,5,ink);oval(g,0,-.6,7,4,gold);oval(g,0,-.9,5,2.6,brass);
  if(fin){oval(g,0,-2,6,4,white);oval(g,-2,-3,1.8,1.4,red);}
  g.restore();
}

function dish(g,i){
  oval(g,0,0,8.3,7.4,ink);oval(g,0,-.6,7.6,6.9,ivory);oval(g,0,-.6,6.5,5.8,brass);
  if(i===0){
    oval(g,0,-1,6,5.5,white);plum(g,0,-1,3.6,red);
  }else if(i===1){
    for(var j=-1;j<=1;j++)stroke(g,-4,j*3+1,5,j*3-3,j,4,j?green:jade,mint);
  }else if(i===2){
    for(j=-1;j<=1;j++){box(g,j*3-1.5,-5-j,3,9,red);box(g,j*3-1,-4-j,1.8,6,orange);}
  }else if(i===3){
    for(j=0;j<3;j++){
      var x=sin(j*2.1)*3.7,y=-1-cos(j*2.1)*3;
      oval(g,x,y,3,3,white);oval(g,x,y,1.9,2,gold);
    }
  }else plum(g,0,-1,5.7,pink);
}

function table(g){
  oval(g,0,27,46,5,ink);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[30,13,42,12,46,26,39,30,36,22,29,22]);
    poly(g,brass,[33,15,40,15,44,25,40,27,38,20]);g.restore();
  }
  oval(g,0,5,61,21,ink);oval(g,0,4,60,20,wine);
  oval(g,0,1,61,21,ink);oval(g,0,0,60,21,gold);
  oval(g,0,0,58,20,brass);oval(g,0,0,56,19,'#502029');
  oval(g,0,-1,53,17,'#983832');
  stroke(g,-46,13,46,13,15,1.5,orange,ivory);
}
function side(g,i,x,y,z){
  place(g,x,y,0,z);g.scale(1,.78);stamp(g,i,-9,-9,18,18,dish,i);g.restore();
}
function cover(g){
  oval(g,0,1,11,8,ink);oval(g,0,0,10,7.5,gold);
  oval(g,0,0,9,6.5,red);plum(g,0,0,5,ivory);
}

function first(g,a,t,d,calm,small){
  for(var i=0;i<6;i++){
    var u=i>=4&&!a.fin?0:calm?1:out(((i<4?t:d)-i%2*.07)/.29);
    if(!u)continue;
    var x=i<2?31:i<4?43:23,y=i<2?-9:i<4?2:10;
    x=(i%2?-1:1)*(x+14*(1-u));
    side(g,i%5,x,y-14*(1-u),1.08*u);
    if(i<2&&u===1&&!calm)steam(g,x,y-4,small?0:t,i);
  }
  place(g,0,-4,0,.7);g.scale(1.13,1);bowl(g,t,d,a.fin,calm,small);g.restore();
}
function tray(g){
  oval(g,0,3,11,8,ink);oval(g,0,2,10,7,gold);oval(g,0,1,10,7,wine);
}

function feast(g,a,t,d,calm,small,short){
  var spread=calm?1:out(t/.4),u=calm?1:out(d/.34);
  for(var i=0;i<5;i++){
    var j=[-2,2,-1,1,0][i],k=i<a.n-1?1:i<a.n?u:0;
    var x=j*(11+10*spread),y=3.2*j*j-13;
    place(g,x,y,0,1);
    stamp(g,'tray',-12,-7,24,19,tray);
    if(k)side(g,i,0,-1,1.13);
    if(k<1){
      place(g,4*k*j,-14*k,k*j*.45,1-k*k);
      stamp(g,'lid',-12,-9,24,19,cover);g.restore();
    }
    if(k&&!calm&&(i<2||i===a.n-1&&!small))steam(g,0,-7,small?0:t,i);
    g.restore();
    if(k&&j)side(g,(i+2)%5,j*(21-5*k),y+k*(24-3*j*j)-9*sin(pi*k),1.06*k);
  }
  if(!a.fin)return;
  if(short){
    place(g,0,-3,0,1);
    dessert(g,calm?1:out(d/.36),0);g.restore();
  }else{
    oval(g,0,9,13,6,ink);oval(g,0,8,12,5,gold);oval(g,0,7,11,5,ivory);
    persimmon(g,0,5-13*(1-u),5+5*u);
  }
}
X.kind('royalMeal',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim&&v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.59)/.63);
    var u=calm?1:out(t/.29),hit=a.fin&&!calm?sin(pi*ramp(d/.41)):0;
    place(g,a.loc.x,a.loc.y+6*(1-u),0,a.loc.z*(.65+.35*u)*(1+hit*.08));
    g.scale(a.loc.s*(a.big?1:.88),1);
    stamp(g,'table',-63,-23,126,56,table);
    if(a.big)feast(g,a,t,d,calm,small,M.compactCast(v));
    else first(g,a,t,d,calm,small);
    g.restore();
  }finally{g.restore();}
}});
function serving(g,big){
  poly(g,ink,[-7,-2,7,-2,4,4,-4,4]);poly(g,jade,[-6,-1,6,-1,3,3,-3,3]);
  oval(g,0,-2,5.7,2.6,white);oval(g,0,-2,2,1.4,big?orange:green);
}

X.kind('warmRice',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((v.gclk-a.mark-.4)/.43);
    for(var id in a.served){
      var b=a.served[id],w=v.vu[id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
      var named=v.sel===id&&!v.skillPreview,age=v.gclk-b.at;
      var x=w.x*16+(named?18:8),y=w.y*16+(named?10:15),z=named?.83:1;
      place(g,x,y,0,z);
      if(b.guard&&b.guard===w.u.buffs.def&&b.guard.t>0){
        stroke(g,-9,-3,9,-3,7,6,brass,gold);
        stroke(g,-8,-3,8,-3,6,2,gold,ivory);
      }
      if(b.clean!=null&&v.gclk-b.clean<.45){
        var r=v.calmN?1:out((v.gclk-b.clean)/.45);
        for(var j=-1;j<=1;j+=2)stroke(g,j*4,1,j*(7+r*4),-4-r*5,j*4,4,jade,mint);
      }
      if(b.hp&&age<.45){

        var u=M.compact(v)?1:ramp(age/.28),arc=sin(pi*u),slot=(b.slot+2)%3-1;
        var dx=(a.loc.x+slot*26*a.loc.s*a.loc.z-x)/z,dy=(a.loc.y-y)/z;
        var k=.75+Math.min(.47,1.6*b.hp/w.u.mhp);
        place(g,dx*(1-u)+slot*a.loc.s*16*arc,dy*(1-u)-12*arc-1,0,k+.25*arc);
        g.globalAlpha*=1-ramp((age-.29)/.16);
        stamp(g,'serving'+a.big,-8,-6,16,11,serving,a.big);
        if(!M.compact(v)&&u===1)stroke(g,-2,-4,0,-12,4,2,ivory,white);
        g.restore();
      }
      g.restore();
    }
  }finally{g.restore();}
}});

function dessert(g,u,q){
  for(var i=0;i<5;i++){
    var h=i*.4*pi+.45*(1-u);
    place(g,0,0,h,u);
    stroke(g,-1,-5,0,-25,9,11,pine,green);g.restore();
  }
  oval(g,0,9*u,19*u,7*u,brass);oval(g,0,7*u,19*u,7*u,gold);
  oval(g,0,6*u,17*u,6*u,ivory);
  persimmon(g,0,0,8+7*u);
  if(q){B.spark(g,-9,-6,6*q,white,1);B.spark(g,17,7,4*q,white,1);}
}
M.solo.janggeum={floor:1,delay:.21,span:1.25,
  scene:function(g,p){if(!p.landed&&!(p.mealSim&&p.mealSim.result))stroke(g,p.x-7,p.y+5,p.x+7,p.y+5,4,2,jade,mint);},
  draw:function(g,p,t,v){
    if(v.sim&&v.sim.result)return;
    var loc=p.mealAt||seat(v,p.x,p.y,cos(p.a)<0?-1:1);
    var u=out(t/.68),q=sin(pi*t);
    place(g,loc.x,loc.y+3-9*u,0,loc.z);
    dessert(g,u,q);g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#10203e',night='#103576',blue='#1256c7',sky='#5ccfff',foam='#f5fffd';
var pool='#04576b',jade='#008d99',mint='#62ffdf',wood='#7b3d24',oak='#cf8045';
var red='#df3934',gold='#ffbd2b',lemon='#fff6ae';

function shore(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,x=a.x-cam.x,y=a.y-cam.y;
  var side=a.dy?(x>w/2?-1:1):(h-y<32&&y>h-y?-1:1);
  var room=a.dy?(side<0?x:w-x):(side<0?y:h-y);
  a.k=Math.max(.46,Math.min(1,(room-12)/43));
  a.side=side;a.edge=12+23*a.k;
}
function axis(g,a){
  g.translate(a.x,a.y);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);else g.scale(a.dx||1,a.side);
}
D.floodgate={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.floodgate={x:f[0]*16+8,y:f[1]*16+8,dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      len:16*Math.max(1,c.tiles.length),big:big,river:c.u._wiK>1,at:c.V.gclk,mark:c.V.gclk,
      end:b[b.length-1],taps:[],wet:[],push:[],loss:[],cut:false,fin:false};
    shore(c.V,a);c.readBeat=D.floodgate.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid)p.floodgate=a;});
    c.dim(big?.33:.23).castPose(mint).sfx('water');a.cast=c.v&&c.v.cast;
    c.fx('gang_dam',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:a.end+.94});
    c.fx('gang_spray',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:a.end+.79});
  },
  tap:function(c,last){
    var a=c.floodgate;a.fin=last;a.mark=c.V.gclk;
    if(last){
      c.boom('quakeHit').light(c.cx,c.cy,40,sky,.6,.38).sfx('water');
      if(c.ids&&c.ids.length)c.shake(a.big?.25:.16).stop(.042);
    }else if(!a.big||a.taps.length===2)c.sfx('swoosh');
  },
  read:function(c,events,i){
    var a=c.floodgate,ids=events[i].ids||[],tap={at:a.mark,hits:[]};
    a.taps.push(tap);
    while(++i<events.length){
      var e=events[i],w=c.V.vu[e.id];
      if(M.beatBoundary(e.t))break;
      if(!w||w.u.veil||ids.indexOf(e.id)<0)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+10]);
      if(e.t==='status'&&e.s==='wet'&&w.u.st.wet)a.wet.push({id:e.id,b:w.u.st.wet});
      if(!a.fin)continue;

      if(e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
        a.push.push({id:e.id,x:w.tx*16+8,y:w.ty*16+14,dx:(e.x-w.tx)*16,dy:(e.y-w.ty)*16});
      if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
    }
  },
  cancel:function(c){
    c.floodgate.cut=true;M.cancelPose(c,c.floodgate);
  }
};
function star(g,x,y,r){
  place(g,x,y,0,r/10);
  poly(g,gold,[0,-12,3,-5,9,-8,6,-2,12,0,5,3,7,8,2,6,0,12,-3,5,-9,8,-6,2,-12,0,-5,-3,-7,-8,-2,-6]);
  poly(g,lemon,[0,-10,2,-2,10,0,2,2,0,10,-2,2,-10,0,-2,-2]);
  oval(g,0,0,3,3,foam);g.restore();
}

function log(g,k,small){
  poly(g,ink,[-11,-3,10,-3,12,0,10,3,-11,3,-13,0]);
  poly(g,wood,[-11,-2,10,-2,11,0,10,2,-11,2]);
  B.line(g,-10,-1,10,-1,1.4,oak,1);
  if(!small)oval(g,10,0,1.3,1.8,lemon);
  for(var s=-1;s<=1;s+=2)B.line(g,s*6,-2.5,s*7,2.5,1.8,k?gold:oak,1);
}
function dam(g,a,v,t,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN,i;
  var h=still?(n?1:.7):.38+.62*out(t/.46),swell=h*(a.river?1:.73);
  var free=a.fin?(still?1:out(d/.48)):0;
  poly(g,ink,[-18,-13,8,-13,8,17,-18,17]);
  poly(g,night,[-17,-11,6,-11,6,15,-17,15]);
  var top=14-26*swell;
  poly(g,blue,[-17,top,5,top,6,15,-17,15]);
  B.line(g,-17,top,5,top,2,foam,1);
  for(i=0;i<4;i++)B.line(g,-17,10-i*6,-14,10-i*6,1,i*.25<swell?mint:wood,1);
  for(i=0;i<6;i++){
    var lit=i<(a.big?n:n*3),y=i*5-11;
    var shift=lit?(i%2?1:-1)*2:0;
    var x=1+shift+free*(.28+.092*i)*a.len;
    place(g,x,y+free*5*sin(i*3),shift*.04+(still?0:free*(i%2?2:-2)*(1+i*.3)),1-free*.34);
    log(g,lit,small);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var px=12*s;
    B.line(g,px,17,px,-17,5,ink,1);B.line(g,px,16,px,-14,3,wood,1);
    for(i=0;i<3;i++)B.line(g,px-2,i*12-11,px+2,i*12-11,1.8,gold,1);
    if(!free)B.line(g,px,-11,-px,13,1.7,lemon,1);
  }
  if(a.big){
    poly(g,ink,[-17,-19,-8,-18,0,-23,8,-18,17,-19,13,-13,-13,-13]);
    poly(g,jade,[-14,-18,-7,-17,0,-21,7,-17,14,-18,11,-15,-11,-15]);
    stroke(g,-17,-19,17,-19,6,3,red,gold);
  }
  if(!free){
    oval(g,0,1,7,7,ink);oval(g,0,1,6,6,red);
    star(g,0,1,a.big?5.4:4.5);
  }
}

function breaker(g,x,y,s,k,small){
  place(g,x,y,0,k);g.scale(1,s);
  var c=s>0?blue:jade,l=s>0?sky:mint;
  g.beginPath();g.moveTo(-32,0);g.bezierCurveTo(-19,-3,-12,-24,5,-18);
  g.bezierCurveTo(18,-14,15,-3,9,-4);g.bezierCurveTo(12,-11,2,-13,3,-6);
  g.quadraticCurveTo(4,0,16,0);g.lineTo(-32,0);g.fillStyle=s>0?night:pool;g.fill();
  poly(g,c,[-28,-1,-14,-10,-8,-13,1,-12,-2,-6,4,-1]);
  stroke(g,-27,-1,4,-16,-4,7,l,foam);
  stroke(g,-14,-2,5,-13,-5,4,c,l);
  g.beginPath();g.moveTo(-10,-14);g.bezierCurveTo(-1,-23,17,-20,12,-6);
  g.quadraticCurveTo(10,-14,6,-11);g.quadraticCurveTo(4,-16,2,-13);
  g.quadraticCurveTo(-2,-17,-10,-14);g.fillStyle=foam;g.fill();
  if(!small)for(var i=0;i<4;i++)oval(g,7+i*3,-17+i*i*.62,1.5,1.2,i%2?l:foam);
  g.restore();
}

function stream(g,len,t,y,h,s,small){
  var count=small?5:9,w=(len-10)/count;
  for(var i=0;i<3;i++){
    var j,r=h*(1-.36*i),phase=t*11+i*.9;
    g.beginPath();g.moveTo(10,y);
    for(j=0;j<count;j++){
      var x=10+j*w;
      g.quadraticCurveTo(x+w*.54,y-s*(r+3*sin(j*1.8-phase)),x+w,y-s*r);
    }
    for(j=count;j>0;j--){
      x=10+j*w;
      g.quadraticCurveTo(x-w*.4,y+s*(r+4*cos(j*2.4-phase)),x-w,y+s*r*.44);
    }
    g.closePath();
    g.fillStyle=s>0?(i===0?night:i===1?blue:sky):(i===0?pool:i===1?jade:mint);g.fill();
  }
}
function surge(g,a,v,t,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN;
  var age=v.gclk-a.mark,u=still?1:out(age/.24);
  var join=a.fin?(still?1:out(d/.28)):0;
  var power=(a.river?1:.8)*(a.big?.78+n*.04:1);
  var i,z,j;
  for(i=0;i<(a.big?2:1);i++){
    var s=i?-1:1,y=s*(a.big?2+3*(1-join):8),r=a.big?8:11;
    var l=i?mint:sky;
    stream(g,a.len,t,y,r*power,s,small);
    if(!small)for(j=0;j<7;j++){
      z=(t*83+j*39)%a.len;
      stroke(g,z,y+sin(t*9+j)*4,z+10,y,2,2.6,l,foam);
    }
    var lead=28+Math.max(0,a.len-35)*u-i*15*(1-join);
    breaker(g,lead,y,s,power,small);
    if(!small){
      for(j=0;j<5;j++){
        z=sin(pi*u)*(7+2*j);
        oval(g,lead-12+j*3+7*u,y-s*(6+z),1.2,1.4,j%2?l:foam);
      }
    }
  }
}
D.skfx.kind('gang_dam',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,t=still?0:v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    axis(g,a);g.globalAlpha*=1-ramp((d-.35)/.52);
    if(a.taps.length){
      stroke(g,0,5,a.len+5,5,3,11,night,blue);
      stroke(g,0,6,a.len+6,5,-4,4,mint,foam);
    }
    g.translate(2,a.edge);g.scale(a.k,a.k);
    dam(g,a,v,t,d);
    if(a.taps.length){
      g.scale(1/a.k,1);
      surge(g,a,v,t,d);
    }
  }finally{g.restore();}
}});
function drop(g,x,y,k){
  place(g,x,y,0,k);poly(g,ink,[-4,1,0,-7,4,1,3,4,0,5,-3,4]);
  poly(g,sky,[-3,1,0,-5,3,1,2,3,0,4,-2,3]);oval(g,-1,1,1,1.6,foam);g.restore();
}
D.skfx.kind('gang_spray',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(a.cut||!n)return;
  var i,m,w,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(d<.24){
      var q=still?.32:out(d/.24),b=Math.atan2(a.dy,a.dx);
      var h=a.taps[n-1].hits;
      for(i=0;i<h.length;i++){
        place(g,h[i][0],h[i][1],b,1-.65*q);
        stroke(g,-8,1,6,-2,-3,6,blue,foam);
        stroke(g,-6,3,8,2,5,5,jade,mint);
        if(!small)oval(g,6,-5,1.6,1.6,foam);
        g.restore();
      }
    }
    if(a.fin)g.globalAlpha*=1-ramp((d-.43)/.29);
    for(i=0;i<a.wet.length;i++){
      m=a.wet[i];w=v.vu[m.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.wet!==m.b||m.b.t<=0)continue;
      drop(g,w.x*16+4,w.y*16+16,.7);
    }
    if(!a.fin)return;
    for(i=0;i<a.push.length;i++){
      m=a.push[i];
      var u=still?1:out(d/.26);
      stroke(g,m.x,m.y,m.x+m.dx*u,m.y+m.dy*u,4,4,blue,foam);
    }
    for(i=0;i<a.loss.length;i++){
      m=a.loss[i];w=v.vu[m.id];
      if(!w||w.u.dead||w.u.veil||w.gone)continue;
      place(g,w.x*16+12,w.y*16+16,0,.55+.25*Math.min(1,m.n/40));
      poly(g,ink,[-6,-3,0,0,6,-3,5,2,0,6,-5,2]);
      poly(g,gold,[-5,-2,0,1,5,-2,4,1,0,5,-4,1]);g.restore();
    }
  }finally{g.restore();}
}});

M.solo.gangkamchan={floor:1,delay:.34,span:1.12,
  scene:function(g,p){
    var a=p.floodgate;if(!a||a.cut||p.landed)return;
    g.save();axis(g,a);
    for(var i=0;i<6;i++){
      var x=18+(a.len-24)*i/5;
      oval(g,x,11,1.8,1.8,ink);oval(g,x,11,1.15,1.15,i<a.taps.length?gold:sky);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.floodgate;if(!a||a.cut||!a.fin)return;
    var h=sin(pi*t),k=out(t/.49),x=a.len*.57;
    g.save();axis(g,a);g.translate(x,a.edge);g.scale(1,a.k);
    for(var i=0;i<3;i++){
      var r=16+24*((t+i/3)%1);
      stroke(g,-r,7,r,7,5+i*2,4,blue,mint);
      stroke(g,-r+5,7,r-5,7,-6-i,2,jade,foam);
    }
    for(i=-1;i<=1;i+=2){
      stroke(g,i*36,0,i*(32-32*k),-h*7,10*i,4,gold,lemon);
      star(g,i*30*(1-k),-h*7,4*(1-k));
    }
    star(g,0,-4,4+9*h);
    stroke(g,-6,9,7,9,1,2.6,lemon,foam);g.restore();
  }
};
D.stellar.designs.w_gangkamchan_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=0;i<8;i++)oval(g,i*10-35,8+3*sin(i+f*12),2,1.4,foam);
  g.restore();
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,rect=P.rect,stamp=P.stamps(true),place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111831',wood='#793421',oak='#c27337',bronze='#ad5120',gold='#ffb52a',sun='#ffef9c';
var red='#dc2336',wine='#741838',navy='#182e60',deep='#084577',sea='#057fbb',jade='#09b8bb';
var cream='#fff4c9',sky='#63c7e5',foam='#97fff3',snow='#faffff';

function beach(c){
  var best=-1,p=[c.cx,c.cy],z=c.tiles;
  for(var i=0;i<z.length;i++){
    var n=0;
    for(var j=0;j<z.length;j++)if(Math.abs(z[i][0]-z[j][0])+Math.abs(z[i][1]-z[j][1])===1)n++;
    if(n>best){best=n;p=z[i];}
  }
  return p;
}
function read(c,es,i){
  var a=c.shore,v=c.V,h,j,e,w,mark=null;
  if(!a.fin)return;

  while(++i<es.length){
    e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='wiMark'&&e.k==='gather'&&e.id===c.u.id){mark=e.ids;continue;}
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0){
      for(j=0;j<a.hits.length;j++){h=a.hits[j];if(h.id===e.id)h.loss=-e.v;}
    }
    if(mark||e.t!=='leap'&&e.t!=='buff')continue;
    w=v.vu[e.id];
    if(!w||w.u.side!==c.u.side||w.u.veil||w.u.dead)continue;
    if(e.t==='leap'&&(e.x!==w.tx||e.y!==w.ty))
      a.moves.push({id:e.id,x:w.x,y:w.y,tx:e.x,ty:e.y});
    if(e.t==='buff'&&e.s==='def'&&e.p>0)
      a.flags.push({id:e.id,i:i,p:e.p});
  }
  function joined(m){return mark&&mark.indexOf(m.id)>=0;}
  a.moves=a.moves.filter(joined);
  a.flags=a.flags.filter(function(m){
    var r=joined(m)&&M.bestow(c,es,m.i,'def',brace);
    if(r)m.b=r.buff;
    return !!r;
  });
}
D.shoreParty={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],p=beach(c),dx=p[0]-z[0],dy=p[1]-z[1],v=c.V;
    c.dim(c.S.beats[0]+.14).castPose(big?gold:foam).sfx('water');
    var a=M.bindCast(c,'shore',read,{big:big,x:z[0],y:z[1],tx:p[0],ty:p[1],ang:Math.atan2(dy,dx),
      len:16*Math.hypot(dx,dy),stop:c.S.beats[0],mark:v.gclk,n:0,fin:false,cancel:false,
      moves:[],flags:[],hits:[]});
    M.windup(c,'back',a.stop/.7,big?4:2.8);
    c.fx('wanggeon_harbor',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+1.28});
    c.fx('wanggeon_guard',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+.99});
  },
  land:function(c,last){
    var a=c.shore;a.n++;a.fin=last;a.mark=c.V.gclk;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y,loss:0});
    },12);
    c.boom('water');
    if(a.hits.length)c.shake(a.big?.42:.30).stop(a.big?.07:.05);
  },
  cancel:function(c){c.shore.cancel=true;M.cancelCast(c);}
};
function gem(g,x,y,r){
  oval(g,x,y,r,r,ink);oval(g,x,y,r*.8,r*.8,gold);
  oval(g,x-.18*r,y-.22*r,r*.47,r*.47,sun);
}

function sail(g,big){
  rect(g,-1.6,-68,3.2,53,ink);
  poly(g,ink,[-26,-63,0,-65,26,-63,29,-49,27,-30,0,-24,-27,-30,-29,-49]);
  poly(g,big?gold:'#d99452',[-24,-61,0,-63,24,-61,27,-49,25,-31,0,-26,-25,-31,-27,-49]);
  poly(g,big?red:cream,[-19,-62,17,-62,21,-49,19,-29,-20,-29,-23,-46]);
  poly(g,big?wine:'#d5b577',[-19,-62,-6,-62,-12,-50,-10,-28,-20,-29,-23,-46]);
  for(var i=0;i<4;i++)stroke(g,-27,-61+i*8,27,-61+i*8,i*4-2,2.3,wood,gold);
  for(i=-1;i<=1;i+=2)stroke(g,0,-67,i*36,-30,3*i,2.1,ink,sun);
  gem(g,0,-67,2.6);
}
function oars(g){
  for(var i=0;i<3;i++){
    place(g,-6*i,5*i,.13*i,1);
    rect(g,0,-1.3,25,2.6,ink);rect(g,0,-.7,26,1.4,gold);
    poly(g,ink,[20,-2,34,-3,34,3,20,2]);
    poly(g,oak,[21,-1,33,-2,33,2,21,1]);
    rect(g,28,-1.5,2,3,sun);g.restore();
  }
}

function prow(g,big){
  poly(g,ink,[-39,-37,-15,-29,15,-29,39,-37,34,-21,22,-6,0,5,-22,-6,-34,-21]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,s<0?wood:oak,[0,-25,36,-34,32,-21,20,-7,0,3]);
    for(var i=0;i<4;i++){
      var y=-20+i*5;
      stroke(g,0,y,33-i*4,y-8,5,2.5,ink,s<0?bronze:gold);
    }
    poly(g,ink,[3,-16,4,-29,20,-30,39,-37,32,-25,16,-19]);
    poly(g,big?red:deep,[6,-20,5,-27,18,-28,36,-34,31,-26]);
    stroke(g,1,-27,39,-37,10,5,gold,cream);
    for(i=0;i<3;i++)gem(g,13+8*i,-23-i*i,2.6);
    if(big){
      poly(g,ink,[-1,-42,11,-37,28,-40,20,-31,-1,-30]);
      poly(g,deep,[-1,-40,11,-35,24,-38,20,-33,-1,-32]);
      stroke(g,-1,-32,27,-39,9,3,gold,cream);
    }
    g.restore();
  }
  poly(g,ink,[-10,-25,0,-31,10,-25,8,-3,0,5,-8,-3]);
  poly(g,navy,[-7,-23,0,-28,7,-23,6,-3,0,2,-6,-3]);
  if(big)gem(g,0,-37,4.7);
}
function gate(g,big){
  rect(g,-8,-25,16,25,ink);rect(g,-7,-24,14,23,big?wine:wood);
  for(var j=0;j<5;j++)rect(g,-6,-23+j*4.5,12,3.5,j%2?oak:bronze);
  for(j=-1;j<=1;j+=2)rect(g,j*6-1,-24,2,24,gold);
  rect(g,-7,-24,14,2,sun);
}
function flare(g,color){
  rect(g,-1.3,-22,2.6,23,ink);rect(g,-.7,-22,1.2,22,gold);
  gem(g,0,-22,2.4);
  poly(g,ink,[1,-21,21,-20,16,-13,20,-6,1,-8]);
  poly(g,color,[1,-20,19,-19,14,-13,18,-7,1,-9]);
  poly(g,sun,[1,-20,19,-19,17,-17,1,-18]);
  poly(g,cream,[4,-14,8,-17,12,-14,8,-11]);
}

function wave(g){
  g.beginPath();g.moveTo(-4,4);
  g.bezierCurveTo(12,0,23,-41,44,-33);
  g.quadraticCurveTo(60,-31,55,-15);g.quadraticCurveTo(50,-24,43,-19);
  g.quadraticCurveTo(52,-3,70,-1);g.quadraticCurveTo(53,8,30,4);
  g.quadraticCurveTo(15,9,-4,4);g.fillStyle=deep;g.fill();
  stroke(g,-4,4,51,-28,-24,23,sea,foam);
  stroke(g,1,4,44,-22,-20,14,jade,snow);
  stroke(g,10,4,59,0,7,6,sea,sky);
  stroke(g,27,-23,55,-16,-28,12,sky,snow);
  stroke(g,50,-22,69,-1,9,6,jade,foam);
  for(var i=0;i<5;i++)oval(g,33+i*5,-31+(i-2)*(i-2)*.98,3.7,2.4,snow);
}
function ship(g,a,x,y,t,go,d,calm,small,v){
  var big=a.big,s,j,back=1-go,fold=calm?0:ramp((d-.48)/.53);
  var surge=calm?0:sin(pi*ramp(d/.25)),tr=cos(a.ang);

  var w=v.W/v.k||176,h=v.H/v.k||122,left=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0;
  var scale=Math.min(1.19,w/172,h/102)*(big?1.05:.91)*(.57+.43*go+.06*surge-.11*fold);
  var dx=tr*((big?32:29)+Math.min(48,a.len)*back+8*fold-5*surge);
  var dy=Math.max(11-16*back-6*fold+4*surge,Math.min(26,top+72*scale-y));
  dx=x-Math.max(left+33*scale,Math.min(left+w-33*scale,x-dx));
  place(g,x-dx,y+dy,0,scale);
  var wind=calm?1:.58+.42*go-.3*fold;
  g.save();g.translate(0,-29);g.scale(.85+.15*go,wind);g.translate(0,29);
  stamp(g,big?'full':'sail',-37,-70,74,49,sail,big);
  g.restore();
  if(big){
    var high=calm?1:out((t-.09)/.31);
    for(j=-1;j<=1;j++){
      var rise=calm?1:out((t-(j+1)*.07)/.23);
      place(g,j*(38-8*high)-8,-36-(j?1:6)*rise,-.05+.14*sin(12*t+j),rise*(1-.3*fold));
      stamp(g,'flag'+j,-3,-25,25,27,flare,j<0?jade:j?navy:red);g.restore();
    }
    stroke(g,-39,-38,23,-38,8-8*high,2.3,bronze,sun);
  }
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(25,-20);g.rotate(.08+.31*sin(14*t));
    stamp(g,'row',-14,-5,50,31,oars);g.restore();
  }
  stamp(g,big?'royal':'hull',-41,-44,82,51,prow,big);
  for(s=-1;s<=1;s+=2){
    var splash=calm?.6:out(d/.47);
    g.save();g.translate(s*(3+14*splash),4+6*fold);
    g.scale(s*(.51+.27*go+.16*splash),.28+.24*go+.53*surge+.16*splash-.42*fold);
    stamp(g,'wave',-6,-39,79,48,wave);
    if(!small)for(j=0;j<4;j++){
      var f=(t*1.7+j/4)%1;
      oval(g,34+f*27,-31-16*sin(f*pi)+29*f*f,1.7,2.4,foam);
    }
    g.restore();
  }
  var open=!a.fin?0:calm?1:ramp(d/.16)*(1-fold),side=Math.min(1,Math.abs(dx)/16);
  g.save();g.transform(1-.68*open*side,-tr*.83*open,-dx*open/(25*scale),1-(1.65-.38*side)*open,0,-4);
  stamp(g,big?'red':'gate',-9,-26,18,27,gate,big);g.restore();
  g.restore();
}
function wake(g){
  stroke(g,0,0,36,0,1,10,sea,jade);
  for(var s=-1;s<=1;s+=2)stroke(g,0,s*5,36,s*2,s*5,3,foam,snow);
}
function skiff(g,big){
  poly(g,ink,[-16,-6,0,-7,13,0,0,7,-16,6,-13,0]);
  poly(g,oak,[-13,-5,0,-5,10,0,0,5,-13,5,-10,0]);
  rect(g,-10,-4,9,8,big?wine:deep);
  rect(g,-8,-5,2,10,gold);rect(g,-3,-5,2,10,sun);gem(g,5,0,2);
}

function boats(g,a,v,d,calm){
  if(!a.fin||d>.82)return;
  g.save();g.globalAlpha*=1-ramp((d-.23)/.59);
  for(var j=0;j<a.moves.length;j++){
    var m=a.moves[j],w=v.vu[m.id];
    if(!w||w.u.dead||w.u.veil)continue;
    var dx=(m.tx-m.x)*16,dy=(m.ty-m.y)*16,len=Math.hypot(dx,dy);
    if(!len)continue;
    var dist=Math.max(0,Math.min(len,((w.x-m.x)*16*dx+(w.y-m.y)*16*dy)/len));
    if(w.tx!==m.tx||w.ty!==m.ty)dist=len;
    place(g,m.x*16+8,m.y*16+13,Math.atan2(dy,dx),1);
    if(!calm&&dist>0){
      g.save();g.globalAlpha*=.51;g.scale(dist/36,.68);stamp(g,'wake',0,-10,36,20,wake);g.restore();
    }
    if(m.id!==a.id){
      place(g,dist,0,0,calm?.58:.99);
      stamp(g,a.big?'escort':'skiff',-17,-8,31,16,skiff,a.big);g.restore();
    }
    g.restore();
  }
  g.restore();
}
function foamHit(g){
  stroke(g,-11,-3,11,-3,9,8,sea,foam);
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*4,0,s*11,-19,s*6,4,foam,snow);
    oval(g,s*11,-23,1.6,2.3,snow);
  }
}
function loss(g){
  poly(g,wine,[-6,0,0,2,6,0,0,7]);
  poly(g,gold,[-5,-1,0,1,5,-1,0,5]);
}
function impact(g,a,d,calm){
  if(!a.fin||d>.65)return;
  var u=calm?.5:out(d/.54);
  g.save();g.globalAlpha*=1-ramp((d-.18)/.47);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h.x*16+8,y=h.y*16+13;
    place(g,x,y,0,1);g.scale(1,.28+.72*u);
    stamp(g,'hit',-15,-27,30,33,foamHit);g.restore();
    if(h.loss){
      place(g,x,y+4*u,0,.5+h.loss*.012);
      stamp(g,'loss',-7,-2,14,10,loss);g.restore();
    }
  }
  g.restore();
}
D.skfx.kind('wanggeon_harbor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var calm=v.calmN,small=M.compactCast(v),t=calm?0:v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var go=calm||a.fin?1:ramp(t/a.stop);
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.71)/.29);
    var x=a.tx*16+8,y=a.ty*16+8;
    place(g,x,y,a.ang,1);
    stroke(g,-a.len,1,6,0,0,21,deep,sea);
    stroke(g,-a.len,4,10,0,7,10,jade,foam);
    g.restore();
    ship(g,a,x,y,t,go,d,calm,small,v);
    boats(g,a,v,d,calm);
    impact(g,a,d,calm);
  }finally{g.restore();}
}});
function shield(g,big){
  poly(g,ink,[-6,-2,0,-4,6,-2,4,2,0,5,-4,2]);
  poly(g,big?gold:foam,[-5,-2,0,-3,5,-2,3,2,0,4,-3,2]);
  poly(g,navy,[-3,-1,0,-2,3,-1,0,3]);
  poly(g,snow,[-2,0,0,-2,2,0,0,1]);
}

function brace(g,a,w,v,front,spn,pose){
  if(v.gclk-a.mark<.83)return;
  var hit=!v.calmN&&pose==='hit';
  place(g,hit?5:4,-4,hit?-.31:0,hit?.92:.54);
  stamp(g,a.big?'shieldX':'shield',-7,-5,14,11,shield,a.big);g.restore();
}
D.skfx.kind('wanggeon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.fin||a.cancel||v.sim.result)return;
  var d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.66)/.34);
    for(var i=0;i<a.flags.length;i++){
      var b=a.flags[i],w=v.vu[b.id];
      var r=w&&M.worn(v,w,'plate');
      if(!r||r.a!==a)continue;
      var k=v.calmN?1:1+.35*sin(pi*ramp(d/.23));
      place(g,w.x*16+8,w.y*16+14,0,k);
      stamp(g,a.big?'shieldX':'shield',-7,-5,14,11,shield,a.big);
      g.restore();
    }
  }finally{g.restore();}
}});
function ring(g){
  oval(g,0,0,10,10,ink);oval(g,0,0,8.5,8.5,gold);
  oval(g,0,0,6,6,navy);gem(g,0,0,4.2);
  rect(g,7,-2,22,4,ink);rect(g,7,-1,22,2,gold);
}
M.solo.wanggeon={floor:1,delay:.08,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    place(g,p.tx,p.ty,Math.atan2(p.ty-y,p.tx-x),1);
    for(var s=-1;s<=1;s+=2){
      var z=14+12*(1-p.h);
      stroke(g,-5,z*s,13,9*s,4*s,4,p.aw?gold:foam,snow);
    }
    g.restore();
  },

  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var a=p.shore,b=sin(pi*t),u=out(t/.51),k=ramp((t-.53)/.47);
    var x=a?a.tx*16+8:p.tx,y=a?a.ty*16+8:p.ty;
    place(g,x,y,0,1);g.scale(x<p.from[0]*16+8?-1:1,1);
    var to=41-12*k,depth=3+12*u;
    for(var i=-1;i<=1;i++){
      var from=-42+16*k,tail=22+9*i;
      stroke(g,from,tail,to,depth+(1-u)*i*21,-i*15*b,4*b,bronze,sun);
      var q=ramp((t-i*.055)/.61);
      gem(g,from+(to-from)*q,tail+(depth-tail)*q-26*i*b*q*(1-q),3*b);
    }
    place(g,to,depth,.65+.64*u,b);
    stamp(g,'ring',-11,-11,41,22,ring);
    for(var s=-1;s<=1;s+=2){
      place(g,27,0,-s*k*.8,1);g.scale(1,s);
      stroke(g,0,0,-14,18,-12,9,bronze,gold);
      poly(g,sun,[-15,18,-14,9,-8,16]);
      g.restore();
    }
    g.restore();g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#100e28',shade='#391957',plum='#7927bb',lilac='#d486ff';
var brass='#a25733',gold='#ffc465',ivory='#fff7dd',glass='#86f9ff';
function gem(g,x,y,r,c){
  poly(g,ink,[x-r-1,y,x,y-r*1.5-1,x+r+1,y,x,y+r*1.5+1]);
  poly(g,c,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5]);
  poly(g,ivory,[x-r,y,x,y-r*1.5,x,y]);
}
function spear(g,len,open,big){
  var h=len*.55,w=big?6:4;
  poly(g,ink,[-2,-len,2,-len,2,-h,w+1,-h+6,0,2,-w-1,-h+6,-2,-h]);
  poly(g,lilac,[-1,-len,0,-len,0,-h,-1,-h]);
  poly(g,plum,[0,-h-2,w,-h+6,0,0,-w,-h+6]);
  poly(g,shade,[0,-h,0,-2,-w,-h+6]);
  poly(g,ivory,[0,-h,w,-h+6,0,0,w-2,-h+6]);
  poly(g,lilac,[-w,-h+6,0,-h,-w+2,-h+7,0,0]);
  for(var i=-1;i<=1;i+=2){
    place(g,i*2,-h,-i*open*.98,1);g.scale(i,1);
    poly(g,ink,[0,1,-1,-4,6,-9,4,-4,9,8,3,4]);
    poly(g,big?gold:lilac,[0,-2,4,-6,2,-3,7,6,2,2]);
    g.restore();
  }
  gem(g,0,-h,3,big?glass:lilac);
  gem(g,0,-len+2,2.3,big?gold:lilac);
}

function escapement(g,x,y,open,wind,small){
  for(var j=-1;j<=1;j+=2){
    place(g,x+j*open*12,y+open*3,j*open*.37,1);
    g.scale(j,1);
    g.beginPath();g.arc(0,0,18,-1.47,1.47);
    g.lineWidth=7;g.strokeStyle=ink;g.stroke();g.lineWidth=4;g.strokeStyle=brass;g.stroke();
    g.lineWidth=1.7;g.strokeStyle=gold;g.stroke();
    for(var i=-2;i<=2;i++){
      place(g,0,0,i*.56,1);
      poly(g,ink,[16,-2,22,-3,23,3,16,2]);
      poly(g,i?gold:glass,[17,-1,21,-2,22,1,17,1]);
      if(!small)stroke(g,15,0,10,0,0,2,brass,ivory);
      g.restore();
    }
    stroke(g,20,0,open*13,0,0,4,ink,ivory);
    if(j>0){
      var a=pi*wind;
      stroke(g,0,0,13*sin(a),-13*cos(a),0,3,shade,glass);
      stroke(g,0,0,8*sin(a*.4),8*cos(a*.4),0,3,shade,gold);
    }
    g.restore();
  }
}
function read(c,events,i){
  var a=c.spike;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.spent.push(e.id);
    if(e.t==='status'&&e.s==='mark')a.mark.push(e.id);
    if(e.t==='status'&&e.s==='slow')a.slow.push(e.id);
  }
}
D.starSpike={
  start:function(c,big){
    var a=c.spike={big:big,at:c.V.gclk,span:c.e.dur,hit:false,cut:false,cast:c.v&&c.v.cast,
      sign:c.dx<0?-1:1,mark:[],slow:[],spent:[]};
    c.readBeat=read;
    c.fx('spike_lock',{x:c.cx,y:c.cy,a:a,dur:a.span+.74});
    c.fx('spike_dial',{x:c.cx,y:c.cy,a:a,dur:a.span+.94});
    c.sfx('dark');
  },
  land:function(c){
    var a=c.spike;
    a.hit=true;a.at=c.V.gclk;
    c.boom('dark').sfx('quakeHit').shake(a.big?.34:.22).stop(.065).light(c.cx,c.cy,38,lilac,.7,.28);
  }
};
D.skfx.kind('spike_lock',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),s=a.sign;
  var q=a.hit?1:still?.4:ramp(t/a.span),u=a.hit?(still?1:out(t/.39)):0;
  var fall=a.hit?1:ramp((q-.6)/.4),open=still?.5:ramp((q-.24)/.52);
  var top=y-v.cam.y,len=Math.max(26,Math.min(49,top-9)),space=Math.min(24,Math.max(5,top-len-3));
  g.save();
  try{
    var tilt=s*(a.big?.25:.44),rise=(1-fall)*(space-5*(1-open));
    var headX=x+sin(tilt)*rise,headY=y+4-cos(tilt)*rise;
    if(a.big){
      g.save();g.globalAlpha*=1-u;
      escapement(g,x+sin(tilt)*len*.63,y-Math.min(top-24,len*.63),open,q*1.5,small);g.restore();
    }
    g.globalAlpha*=1-ramp((t-.27)/.38)*(a.hit?1:0);
    place(g,headX,headY,tilt+u*s*.09,1);
    if(!small&&fall>0)for(var i=-1;i<=1;i+=2)
      stroke(g,0,-2,i*(8+11*u),-len-5,i*6,5*(1-u)*fall,plum,lilac);
    spear(g,len-4*u,open*(1-u),a.big);
    g.restore();
    if(a.hit&&!small)for(var j=-1;j<=1;j+=2){
      place(g,x+j*(6+30*u),y-5-23*sin(pi*u)+4*u,j*(u+1)*2,.8);
      if(a.big)poly(g,ink,[-6,-3,0,-2,6,-4,4,1,2,1,2,5,-2,5,-2,1,-6,1]);
      gem(g,0,0,2.5,a.big?gold:lilac);g.restore();
    }
  }finally{g.restore();}
}});
D.skfx.kind('spike_dial',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,k=still?1:out(t/.3);
  g.save();
  try{
    if(!a.hit){
      var w=still?10:17-10*ramp(t/a.span);
      stroke(g,x-w,y+3,x+w,y+3,0,3,ink,lilac);
      return;
    }
    g.globalAlpha*=1-ramp((t-.55)/.32);
    oval(g,x,y+4,20*k,6*k,ink);
    for(var i=0;i<a.mark.length;i++){
      var id=a.mark[i],b=v.vu[id];if(!b||b.u.veil||b.gone)continue;
      var px=b.x*16+8,py=b.y*16+13;
      place(g,px,py,0,1);
      if(a.spent.indexOf(id)>=0){
        var dy=3*k;
        poly(g,ink,[-6,dy-3,0,dy,6,dy-3,0,dy+4]);poly(g,lilac,[-4,dy,0,dy+1,4,dy,0,dy+3]);
      }
      if(a.slow.indexOf(id)>=0){
        var r=(still?0:1-k)*pi;
        stroke(g,0,1,-9*cos(r),-4*sin(r),0,3,ink,gold);
        stroke(g,0,1,5,-3,0,3,ink,glass);
        gem(g,0,1,1.6,gold);
      }else gem(g,0,1,1.6,lilac);
      g.restore();
    }
  }finally{g.restore();}
}});

M.solo.frank={floor:0,delay:.28,span:.88,
scene:function(g,p){
  if(p.landed)return;
  var h=6+8*ramp(p.h);
  for(var i=-1;i<=1;i+=2){
    stroke(g,p.x+i*h,p.y+4,p.x+i*(h+4),p.y-5,2*i,2,ink,lilac);
    gem(g,p.x+i*(h+4),p.y-5,1.5,p.aw?gold:lilac);
  }
},
draw:function(g,p,t,v){
  var x=Math.max(v.cam.x+22,Math.min(v.cam.x+v.W/v.k-22,p.x)),y=p.y-v.cam.y>52?p.y-45:p.y+20;
  var split=out((t-.55)/.45),swing=sin(t*11)*(1-ramp(t/.55));
  for(var i=-1;i<=1;i+=2){
    place(g,x+split*14*i,y+split*6,swing*.6+i*split*.5,1);
    g.scale(i,1);
    stroke(g,0,0,2,17,0,2,ink,gold);
    poly(g,ink,[0,12,6,19,0,26]);poly(g,glass,[0,14,4,19,0,24]);g.restore();
  }
}};
})(DS);

;document.getElementById('firstLight').parts++;
