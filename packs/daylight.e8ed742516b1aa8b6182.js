
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document==='undefined'||!DS.View) return;
var V=DS.View.prototype, ambient=V.drawAmbient, sky, town;
var dark={styx:1,nether:1,blood:1,lava:1,moon:1};
function smooth(x) {x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function sun(t) {
  var height=Math.sin(t*Math.PI/90);
  return {t:t, night:smooth((height+.20)/1.03), gold:1-smooth(Math.abs(height)/.83)};
}

DS.daylight=function (v) {
  if((v&&v.calmN)||DS.fxFreeze)return sun(0);
  var s=DS.G&&DS.G.save, elapsed=s&&s.time;
  return sun(isFinite(elapsed)&&elapsed>=0 ? elapsed%180 : (v&&v.time||0)%180);
};
function surface(w,h) {
  var c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
function bloom(g,x,y,w,h,color,a) {
  g.save();g.translate(x,y);g.scale(w,h);
  var grad=g.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,color);grad.addColorStop(.34,color+'9c');grad.addColorStop(1,color+'00');
  g.fillStyle=grad;g.globalAlpha=a;g.fillRect(-1,-1,2,2);g.restore();
}

function air(dawn,moon) {
  var c=surface(144,224),g=c.getContext('2d'),grad=g.createLinearGradient(120,0,27,224);
  if(dawn) {g.translate(144,0);g.scale(-1,1);}
  if(moon) {
    grad.addColorStop(0,'#4972debb');grad.addColorStop(.5,'#284aa0bd');grad.addColorStop(1,'#261876d9');
  } else {
    grad.addColorStop(0,dawn?'#ffc19799':'#ff9d3388');
    grad.addColorStop(.38,dawn?'#ffdc8035':'#ff571f35');
    grad.addColorStop(.76,dawn?'#624c7c28':'#80336238');
    grad.addColorStop(1,dawn?'#30396651':'#24144778');
  }
  g.fillStyle=grad;g.fillRect(0,0,144,224);
  if(!moon) {

    g.transform(1,0,-.64,1,0,0);
    [53,68,118,139,151,193].forEach(function(x,i) {
      var w=[6,16,2,11,3,18][i], fall=g.createLinearGradient(x-w,0,x+w,0);
      fall.addColorStop(0,'#ffef9700');fall.addColorStop(.55,'#fff7ae35');fall.addColorStop(1,'#ffef9700');
      g.fillStyle=fall;g.fillRect(x-w,0,2*w,224);
    });
  }
  return c;
}

function mirror(tint,gleam) {
  var c=surface(96,384),g=c.getContext('2d');
  for(var i=0;i<12;i++) {
    var y=i*32;
    bloom(g,48,y+16,47,16,tint,.35);
    for(var j=0;j<6;j++) {
      var dx=Math.sin(i*3.2+j*17)*(j===1?10:18);
      bloom(g,48+dx,y+3+5*j,8+(7*i+3*j)%18,1+(3*i+5*j)%3,gleam,.74);
    }
  }
  return c;
}
function textures() {
  var lamp=surface(80,80),g=lamp.getContext('2d');
  bloom(g,40,40,40,40,'#ff933f',.65);bloom(g,40,40,20,19,'#ffde81',.55);
  var shadow=surface(48,32);g=shadow.getContext('2d');
  g.translate(24,16);g.rotate(-.45);bloom(g,0,0,24,10,'#311444',.6);
  return {dusk:air(false,false),dawn:air(true,false),moon:air(false,true),lamp:lamp,shadow:shadow, silver:mirror('#85bdff','#d9f5ff'), amber:mirror('#ff8f36','#fff5ba')};
}

var panes={
  house:[[-13,-2],[0,-2],[13,-2],[0,-11],[-13,4]],
  forge:[[-19.5,-27],[-19.5,2.4],[-3,2],[16,1.5]], item:[[0,-20],[-13,3],[0,4],[13,3]], arena:[[-15.7,2],[15.7,2]], blades:[[9.6,-5.6]], merc:[[-17,3],[17,3],[17,7]],
  church:[[-12.5,1],[12.5,1],[0,-4]], hall:[[-11.5,7.5],[11.5,7.5]]
};
function village(v,w3) {
  var c=surface(v.mw*32,v.mh*32), g=c.getContext('2d');
  g.scale(2,2);
  v.map.pois.forEach(function(p) {
    if(p.t!=='shop'||!panes[p.kind])return;
    var x=p.bx*16+24,y=p.by*16+16;
    (w3?panes[p.kind]:[[-13.5,6],[12.5,6]]).forEach(function(q) {
      var cx=x+q[0],cy=y+q[1];
      bloom(g,cx,cy,13,10,'#ff7922',.46);bloom(g,cx,cy,4,4,'#ffdd78',.86);
    });
    bloom(g,x,y+15,26,13,'#ff9239',.38);
    if(p.kind==='house'||p.kind==='church') {
      g.save();g.translate(x,y+13);g.transform(1,0,.24,1,0,0);
      var spill=g.createLinearGradient(0,0,0,12);
      spill.addColorStop(0,'#ffd0716b');spill.addColorStop(1,'#ffcc5600');
      g.fillStyle=spill;
      for(var j=-1;j<=1;j+=2) for(var k=0;k<2;k++)g.fillRect(13*j-3+k*3.5,0,2.8,12);
      g.restore();
    }
  });
  for(var row=0;row<2;row++)for(var i=0;i<5;i++) {
    var u=12+i*18,f=(u-5)/86,xx=130+u*66/96,yy=61+row*96+(10+26*f*(1-f))*32/36;
    bloom(g,xx,yy,10,11,i%2?'#ffc260':'#ff7625',.72);
    bloom(g,xx,yy,3,4,'#ffd97f',.89);
    bloom(g,xx,yy+13,13,8,'#ff9c38',.32);
  }
  return {w3:w3,cv:c};
}
function reflection(v,g,night,gold,angle) {

  var axis=v.cam.x+v.W/v.k*(.50+.21*Math.cos(angle)+.17*Math.sin(angle)),wet=v.wet;
  var top=Math.max(0,Math.floor(v.cam.y/16)),bottom=Math.min(v.mh,Math.ceil((v.cam.y+v.H/v.k)/16));
  var n=0;
  for(var i=top;i<bottom&&n<24;i++) {
    var x=axis+Math.sin(i*3.1+35*angle)*5, k=Math.floor(x/16), a=i*v.mw;
    if(k<0||k>=v.mw||wet[a+k]!==1)continue;
    var left=k,right=k+1;
    while(left>0&&left>k-2&&wet[a+left-1]===1)left--;
    while(right<v.mw&&right<k+3&&wet[a+right]===1)right++;
    var r=Math.min(21,x-left*16-1,right*16-1-x);
    if(r<2)continue;
    var alpha=(.53+.12*Math.sin(i*7.7+58*angle))*r/21, y=i*16+1;
    if(gold>.01){g.globalAlpha=alpha*gold;g.drawImage(sky.amber,0,i%12*32,96,32,x-r,y,r*2,14);}
    if(night>.01){g.globalAlpha=alpha*night;g.drawImage(sky.silver,0,i%12*32,96,32,x-r,y,r*2,14);}
    n++;
  }
}
function paint(v,g,s,isTown) {
  var x=v.cam.x,y=v.cam.y,w=v.W/v.k,h=v.H/v.k,dim=!!dark[v.theme],rain=v.rain&&v.rain.length;
  var night=s.night, gold=s.gold*(dim ? .25 : rain ? .4 : 1), east=s.t>45&&s.t<135;
  if(night<.003&&gold<.003)return;
  if(!sky)sky=textures();
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';
  g.beginPath();g.rect(0,0,v.mw*16,v.mh*16);g.clip();

  if(v.lowFx) {
    g.globalAlpha=night*(dim ? .21 : isTown ? .61 : .48);g.fillStyle='#0e1742';g.fillRect(x,y,w,h);
    if(gold>.003) {
      g.globalAlpha=gold*.14;g.fillStyle=east?'#ffd987':'#ff9d5b';g.fillRect(x,y,w,h);
    }
    if(!isTown)return;
  } else if(gold>.003) {
    g.globalAlpha=gold*.78;g.drawImage(east?sky.dawn:sky.dusk,x,y,w,h);

    g.save();if(east)g.scale(-1,1);
    var top=Math.max(0,Math.floor(y/16)-2),bottom=Math.min(v.mh,Math.ceil((y+h)/16)+1);
    var left=Math.max(0,Math.floor(x/16)-2),right=Math.min(v.mw,Math.ceil((x+w)/16)+2);
    g.globalAlpha=gold*.60;
    for(var j=top;j<bottom;j++)for(var i=left;i<right;i++) {
      var ch=v.map.rows[j][i];
      if((ch==='f'||ch==='M'||ch==='H')&&v.map.rows[j+1]&&v.map.rows[j+1][i]!==ch)
        g.drawImage(sky.shadow,(east?-1:1)*(i*16+8)-28,j*16+8,35,22);
    }
    g.restore();
  }
  if(!v.lowFx&&night>.003) {
    g.globalAlpha=night*(dim ? .4 : isTown ? 1 : .78);
    g.globalCompositeOperation='multiply';g.drawImage(sky.moon,x,y,w,h);
  }

  var strength=Math.min(1,night+gold*(east ? .09 : .24));
  if(!v.lowFx)g.globalCompositeOperation='lighter';
  if(!v.lowFx&&!dim&&v.wet&&v.wetN>0&&(!DS.gfxOpt||DS.gfxOpt.water!==0))
    reflection(v,g,night,gold,s.t*Math.PI/90);
  if(isTown) {
    var w3=!!(v.maps&&v.maps[0]&&v.maps[0]._w3);
    if(!town||town.w3!==w3)town=village(v,w3);
    g.globalAlpha=strength*.87;g.drawImage(town.cv,0,0,v.mw*16,v.mh*16);
  } else for(var k=0;k<v.pois.length;k++) {
    var p=v.pois[k];
    if(p.done||p.state==='lock'||!(p.t==='rest'||(!dim&&(p.t==='gate'||p.t==='dungeon'))))continue;
    var px=p.x*16+8,py=p.y*16+6;
    if(px<x-28||px>x+w+28||py<y-28||py>y+h+28)continue;
    g.globalAlpha=strength*(p.t==='rest' ? .68 : .35);g.drawImage(sky.lamp,px-26,py-22,52,44);
  }
  var hero=v.vu&&v.vu[v.sel];
  if(!v.lowFx&&!dim&&hero&&hero.dying<0&&hero.u&&!hero.u.dead) {
    g.globalAlpha=strength*.41;g.drawImage(sky.lamp,hero.x*16-27,hero.y*16-19,70,62);
  }
}
V.drawAmbient=function(g,dt) {
  var r=ambient.apply(this,arguments);
  if(!DS.G||DS.G.view!==this||DS.G.scn||!this.sim||!this.map||!this.map.rows||
    (this.sim.mode!=='town'&&this.sim.mode!=='zone')||(this.lite&&!this.lowFx)||DS.fxLite()||
    DS.ART==='pixel'||(DS.gfxOpt&&DS.gfxOpt.light===0))return r;
  g.save();
  try {paint(this,g,DS.daylight(this),this.sim.mode==='town');}
  finally {g.restore();}
  return r;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document==='undefined'||!DS.View) return;
var V=DS.View.prototype, ambient=V.drawAmbient, sheet;
var dogW=38, dogH=28, cartW=56, cartH=40, Q=5, stops=[120,68,120,203];


function market() {
  var c=document.createElement('canvas');
  c.width=cartW*8*Q; c.height=(dogH+cartH)*Q;
  var g=c.getContext('2d'), ink='#372030', honey='#f5933c', fur='#fff5db', sun='#ffe48b';
  g.scale(Q,Q);
  function shape(col,edge) {
    g.fillStyle=col; g.fill();
    if (edge) { g.strokeStyle=ink; g.lineWidth=edge*.83; g.stroke(); }
  }
  function oval(x,y,w,h,col,edge) {
    g.beginPath(); g.ellipse(x,y,w,h,0,0,Math.PI*2); shape(col,edge);
  }
  function path(col,edge,p) {
    g.beginPath(); g.moveTo(p[0],p[1]);
    for(var j=2;j<p.length;j+=2) g.lineTo(p[j],p[j+1]);
    g.closePath(); shape(col,edge);
  }
  function line(col,w,p) {
    g.beginPath(); g.moveTo(p[0],p[1]);
    for(var j=2;j<p.length;j+=2) g.lineTo(p[j],p[j+1]);
    g.strokeStyle=col; g.lineWidth=w; g.stroke();
  }
  g.lineJoin='round'; g.lineCap='round';
  function pup(i) {
    var run=i<4, step=run?[2,0,-2,0][i]:0, jump=run&&!step?2:0, wag=[-1,.25,1,.25][i%4];
    oval(19,25,13-jump,2,'#30203555');
    g.translate(0,-jump);

    var feet=[10+step,15-step,21-step,24+step];
    for (var k=0;k<4;k++) oval(feet[k],22.5-(k%2?jump:0),2.2,2.4,k%2?fur:'#b06642',1.5);
    g.save(); g.translate(10,17); g.rotate(.56*wag);
    line(ink,5.4,[0,0,-4,-3,-4,-7]); line(honey,3.2,[0,0,-4,-3,-4,-7]);
    line(fur,3.2,[-4,-6,-4,-7]); g.restore();
    oval(17,17,10,6,honey,1.6);
    path(fur,0,[11,20,17,20,20,15,26,16,24,21,18,22]);
    path('#ce3441',1,[18,14,25,16,24,21,19,18,15,18]);
    if (!run) { g.translate(23,16); g.rotate(.075*wag); g.translate(-23,-16); }
    path(honey,1.7,[17,13,16,4,22,7,26,7,30,4,31,11,34,13,33,17,29,19,21,18,17,16]);
    path('#cc5c48',0,[18,6,21,8,18.5,10]); path('#cc5c48',0,[27,8,29.5,6,29.5,10]);
    path(fur,0,[19,14,24,14,26,9,28,13,33,13,33,16,29,18,23,18]);
    if (i===7) { line(ink,1.4,[21,12,23,12]); line(ink,1.4,[28.5,12,30,12]); }
    else { oval(22,12,1.3,1.8,ink); oval(29.5,11.8,1.1,1.5,ink); }
    oval(31,14,1.9,1.25,ink);
    if (!run) oval(28,17.4,1.45,1.75,'#ff7377',1);
    line(ink,1,[26,15,27,16,29,16]);
  }
  function cart(i) {
    var bob=i<4&&i%2?1:0, stride=[3,0,-3,0,0,0,0,0][i], tip=[0,0,0,0,0,2,4,3][i];
    oval(27,37,24,2.8,'#30203548');

    oval(11-stride,34,3.5,2.6,'#73423d',1.6); oval(17+stride,34-bob,3.5,2.6,'#934e38',1.6);
    g.save(); g.translate(0,-bob);
    path('#2d7d86',1.7,[7,32,9,21,18,21,21,32,16,34]);
    line('#68c7bd',2,[10,30,11,24]);
    line('#713044',3,[9,24,17,25,20,23]);
    line(ink,4,[17,27,29,29]); line('#ca7944',2,[17,27,29,29]);
    oval(21,27,2.3,2.3,'#ffca98',1.45);
    oval(14,17,9,7,'#69333a',1.7);
    oval(15.8,18,7,5.7,'#ffce9e',1.4);
    if (tip) { line(ink,1.4,[12,19,13,18,14,19]); line(ink,1.4,[18,19,19,18,20,19]); }
    else { oval(14,18.5,1.1,1.6,ink); oval(20,18.5,1.1,1.6,ink); }
    line('#bb4c44',1.1,[16,21,17.5,21]);
    if (tip) {
      line(ink,5,[9,26,4,21,5,15-tip]); line('#49a2a0',3,[9,26,4,21,5,15-tip]);
      oval(5,15-tip,2.5,2.7,'#ffce9e',1.3);
    }
    g.translate(13,14-tip); g.rotate(.055*tip-.08);
    oval(0,-2,9,6,'#e8a448',1.7); oval(-2,-5,5,1.6,sun);
    line('#bf3747',2.6,[-8,-2,8,-2]);
    oval(0,.6,12,2.4,'#f6bd55',1.7); line(sun,1.1,[-9,0,-2,-1,6,-.5]);
    g.restore();

    oval(39,25,12,6,'#36594b',1.5);
    var flowers=[[30,22,'#ef5362'],[36,18,'#ffc032'],[43,19,'#d764a5'],[49,23,'#ffd249'],[39,24,'#fff7db']];
    flowers.forEach(function (a,k) {
      var x=a[0], y=a[1]-(k%2?bob:0);
      path('#76b645',1,[x,y+5,x-4,y-5,x+1,y-2,x+4,y-5,x+2,y+4]);
      oval(x,y,3.5,3.5,a[2],1.1); oval(x-.5,y-.6,1.6,1.55,k===4?'#e09624':'#fff8d3');
    });
    path('#ad5937',1.6,[25,26,53,26,49,34,29,34]);
    line('#ffcf6b',1.8,[27,27.5,51,27.5]); line('#703932',1.1,[29,31,50,31]);
    g.save(); g.translate(38,33);
    if(i<4) g.rotate(i*Math.PI/8);
    oval(0,0,5,5,'#875044',1.7);
    line('#f6b856',1.6,[-3.5,0,3.5,0]); line('#f6b856',1.6,[0,-3.5,0,3.5]);
    oval(0,0,1.7,1.7,sun,1); g.restore();
  }
  for (var i=0;i<8;i++) {
    g.save(); g.translate(i*dogW,0); pup(i); g.restore();
    g.save(); g.translate(i*cartW,dogH); cart(i); g.restore();
  }
  return c;
}
function walk(a,goal,amount) {
  var dx=goal-a.x;
  if(Math.abs(dx)<.1) return false;
  a.dir=dx>0?1:-1;
  var step=Math.min(amount,Math.abs(dx));
  a.x+=a.dir*step; a.distance+=step;
  return true;
}
function tick(s,u,dt) {
  var d=s.dog, c=s.cart, x=u?u.x*16+8:0;
  s.time+=dt;

  var near=u&&Math.abs(u.y-6)<2.2&&Math.abs(x-d.x)<78;
  var to=near?Math.max(42,Math.min(255,x+(d.x>x?19:-19))):188;
  var trot=walk(d,to,dt*(near?40:16));
  if(!trot) d.dir=near&&x>d.x?1:-1;
  d.frame=trot?Math.floor(d.distance/2.8)%4:s.time%4.8>4.65?7:5+Math.round(Math.sin(s.time*(near?10:4)));

  var greet=u&&Math.abs(u.y-12)<1.8&&Math.abs(x-c.x)<38;
  if(greet&&!c.near) c.hello=1.35;
  c.near=!!greet;
  if(c.hello>0) {
    c.hello-=dt;
    c.frame=c.hello>1.12||c.hello<.22?5:c.hello<.45?7:6;
  } else if(c.wait>0) {
    c.wait-=dt; c.frame=4;
  } else {

    var park=DS.cartAtPark(), stop=park?249:stops[c.next], dist=Math.abs(x-c.x);

    if(greet&&Math.abs(u.y-12)<.8&&dist>16&&dist<=23&&(x-c.x)*(stop-c.x)>0) c.frame=4;
    else if(walk(c,stop,dt*13)) c.frame=Math.floor(c.distance)%4;
    else if(park) { c.dir=1; c.frame=6; }
    else { c.wait=2.6; c.next=(c.next+1)%4; c.frame=4; }
  }
}
function stamp(g,a,y,w,h,top) {
  g.save();
  g.translate(a.x,y); g.scale(a.dir,1);
  g.drawImage(sheet,a.frame*w*Q,top*Q,w*Q,h*Q,-w/4,-h/2,w/2,h/2);
  g.restore();
}
V.drawAmbient=function (g,dt) {
  var result=ambient.apply(this,arguments), G=DS.G;
  if(!G||this!==G.view) return result;
  if(!this.sim||this.sim.mode!=='town'||this.sim.combat||G.scn||!G.zone||G.zone.id!=='haemil') {
    this._townlife=null; return result;
  }
  var s=this._townlife;
  if(!s||s.map!==this.map) {
    s=this._townlife={map:this.map,time:0,dog:{x:188,dir:-1,frame:4,distance:0},cart:{x:139,dir:-1,frame:4,distance:0,next:0,wait:0,hello:0}};
  }
  if(!sheet) sheet=market();
  if(!this.lite&&!this.calmN&&!this.lowFx&&!DS.fxFreeze&&!DS.fxLite()&&DS.ART!=='pixel'&&!G.pause&&!G.hold&&!G.mournOn)
    tick(s,this.vu[G.sel],Math.min(.08,dt||0));
  g.save();
  try {
    g.imageSmoothingEnabled=DS.ART!=='pixel'&&DS.TOON!==false;
    stamp(g,s.dog,111,dogW,dogH,0);
    stamp(g,s.cart,205,cartW,cartH,dogH);
  } finally { g.restore(); }
  return result;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View || typeof document === 'undefined') return;
var V=DS.View.prototype, ambient=V.drawAmbient, sin=Math.sin;
var coats={
  grass:[hare,'#fff5da','#d79c71','#ffaea7'], meadow:[hare,'#ffc378','#97553d','#ffadaa'],
  highland:[hare,'#dfc8a7','#816258','#ffb99f'], desert:[hare,'#ffe6ac','#c47338','#ed8973'],
  snow:[hare,'#ffffff','#849ac3','#cbdfff'], moon:[hare,'#dcdeff','#9885d6','#94faff'],

  coast:[kingfisher,'#ffbd54','#ae4732','#ffd585'], isle:[kingfisher,'#b5e766','#387337','#ffe588'],
  styx:[kingfisher,'#dc9aff','#734692','#ffe876'],
  nether:[bat,'#9077de','#463973','#9dfffa'], blood:[bat,'#e08675','#6c3356','#ffde7b'],
  lava:[bat,'#ff9448','#833846','#fff090']
};
var ink='#332639', white='#fff9e6';
function oval(g,x,y,w,h,color,edge,angle) {
  g.beginPath(); g.ellipse(x,y,w,h,angle||0,0,6.284);
  g.fillStyle=color; g.fill();
  if (edge) { g.strokeStyle=ink; g.lineWidth=.52; g.stroke(); }
}
function hare(g,c,t,run,h) {

  var ear=run ? .44+.64*h : .37+.23*sin(3*t), nibble=run ? 0 : Math.max(0,sin(t*1.7));
  oval(g,-4.65-h,-3.2,1.32,1.32,white,true);
  oval(g,-.9,-2.7,3.5+h,2.6-.65*h,c[2],true);
  oval(g,-1,-3.3,3.3+h,2-.65*h,c[1]);
  oval(g,-2.4-h,-1.3,1.8+h,1,c[1],true,-h*.42);
  oval(g,1.9+h,-.85,1.4,.65,white,true,h*.32);
  g.translate(2.35+h,-4.6+1.9*nibble);
  g.rotate(.5*nibble);
  oval(g,-2.38,-2.86,1,2.73,c[2],true,-.78-.42*h);
  oval(g,0,0,2.55,2.3,c[1],true);
  g.save(); g.translate(-1,-1.5); g.rotate(-ear);
  oval(g,0,-1.9,1.05,2.65,c[1],true);
  oval(g,0,-1.95,.53,1.86,c[3]); g.restore();
  oval(g,.95,1.15,1.5,.78,white);
  oval(g,.91,-.31,.62,!run && sin(2.3*t)>.992 ? .13 : .8,ink);
  oval(g,2.51,.56,.38,.31,ink);
}
function kingfisher(g,c,t,run) {
  var dip=run?0:Math.max(0,sin(t*2.6));
  if (!run) {
    g.fillStyle=ink; g.fillRect(-.7,-2,.58,2); g.fillRect(.64,-2,.58,2);
  }
  g.translate(0,-3.8); g.rotate(run?-.25:dip*.55);
  oval(g,-3.8,.6,2.52,.8,c[2],true,-.26);
  oval(g,0,0,3.55,2.67,c[3],true,-.27);
  oval(g,1.67,-.14,1.68,1.86,white);
  oval(g,1.54,-2.35,2.76,2.15,c[1],true);
  oval(g,1.88,-2.09,2.17,1.25,c[2]);
  oval(g,2.56,-2.28,.77,.77,ink);
  oval(g,2.79,-2.56,.23,.23,white);
  g.fillStyle=ink; g.beginPath(); g.moveTo(3.5,-2.65); g.lineTo(7.57,-2.1); g.lineTo(3.48,-1.45); g.fill();
  g.rotate(run?sin(t*21)*1.14:-.21);
  oval(g,run?-3:-2,-.56,run?3.7:2.7,1.61,c[2],true);
  oval(g,-2,-1.13,1.83,.69,c[1]);
}
function bat(g,c,t,run) {
  var flap=sin(t*(run ? 21 : 13));
  for (var s=-1;s<=1;s+=2) {
    g.save(); g.scale(s,1); g.rotate(flap*.57);
    g.beginPath(); g.moveTo(.6,-1); g.quadraticCurveTo(3,-4.5,8,-3.4);
    g.quadraticCurveTo(6,-2,6.3,.48); g.quadraticCurveTo(4.6,-.64,4,1.44);
    g.quadraticCurveTo(3,.25,1.1,2.2); g.closePath();
    g.fillStyle=c[2]; g.strokeStyle=ink; g.lineWidth=.52; g.fill(); g.stroke();
    g.strokeStyle=c[1]; g.beginPath(); g.moveTo(1,-.1); g.quadraticCurveTo(3,-3.7,7,-3);
    g.moveTo(3.6,-2); g.lineTo(4.1,.5); g.stroke(); g.restore();
    oval(g,1.46*s,-1.68,.76,1.75,c[1],true,.53*s);
  }
  oval(g,0,.36,2.44,2.18,c[2],true);
  oval(g,-.96,.21,.51,.65,c[3]); oval(g,.96,.21,.51,.65,c[3]);
}
function distance(a,x,y) { return (a.x-x)*(a.x-x)+(a.y-y)*(a.y-y); }
function free(rows,x,y) {
  return rows[y] && '.dhr'.indexOf(rows[y][x])>=0 && rows[y+1] && 'MfH'.indexOf(rows[y+1][x])<0;
}

function habitat(map,ground) {
  var sites=[], rows=map.rows, seed=map.seed, pois=map.pois, w=rows[0].length, h=rows.length;
  var zone=DS.G.zone, spawns=zone && zone.rows===rows ? zone.spawns : (map.spawns || []);
  function room(x,y) {
    if (!free(rows,x,y) || rows[y][x]==='r') return false;

    if (ground && !(free(rows,x-1,y) && free(rows,x+1,y)) && !(free(rows,x,y-1) && free(rows,x,y+1))) return false;
    var j;
    for (j=0;j<sites.length;j++) if (distance(sites[j],x,y)<121) return false;
    for (j=0;j<spawns.length;j++) if (distance(spawns[j],x,y)<9) return false;
    for (j=0;j<pois.length;j++) if (distance(pois[j],x,y)<(pois[j].t==='gate'||pois[j].t==='dungeon'?22:7)) return false;
    return true;
  }
  function add(x,y) { sites.push({x:x,y:y,phase:DS.hash2(x,y,seed)*12,start:null}); }
  pois.forEach(function (p) {
    if (p.t!=='exit') return;
    var best=Infinity, bx, by;
    for (var i=-4;i<=4;i++) for (var j=-4;j<=4;j++) {
      var x=p.inx+i,y=p.iny+j, d=i*i+j*j;
      if (d<8 || d>18 || !room(x,y)) continue;
      var score=d+Math.abs(Math.abs(i)-2)*2+DS.hash2(x,y,seed);
      if (score<best) { best=score; bx=x; by=y; }
    }
    if (bx!=null) add(bx,by);
  });
  for (var k=0;k<192;k++) {
    var x=2+Math.floor(DS.hash2(k,13,seed)*(w-4)), y=2+Math.floor(DS.hash2(23,k,seed)*(h-4));
    if (room(x,y)) add(x,y);
  }
  return {map:map,sites:sites};
}

function flee(rows,a,u,t,flying) {
  var dx=a.x-u.x,dy=a.y-u.y, best=0;
  a.start=t; a.vx=0; a.vy=0;
  if (flying) { a.vx=dx<0?-4:4; a.vy=dy<0?-1:1; return; }
  for (var i=0;i<4;i++) {
    var x=i===0?1:i===1?-1:0, y=i===2?1:i===3?-1:0, dot=dx*x+dy*y;
    if (dot<0) continue;
    for (var d=1;d<=3;d++) {
      if (!free(rows,a.x+d*x,a.y+d*y)) break;
      if (dot+d>best) { best=dot+d; a.vx=x*d; a.vy=y*d; }
    }
  }
}
V.drawFieldLife=function (g) {
  var c=coats[this.theme], u=this.vu && this.vu[this.sel];
  if (!c || !u || u.dying>=0 || (u.u && u.u.dead) || !this.map || !this.map.pois || !this.sim || this.sim.mode!=='zone' || this.sim.combat ||
      this.lowFx || this.lite || this.calmN || DS.fxFreeze || DS.fxLite() || DS.ART==='pixel') return;
  var r=this._fieldLife,t=this.time, cx=this.cam.x,cy=this.cam.y,w=this.W/this.k,h=this.H/this.k;
  if (!r || r.map!==this.map) r=this._fieldLife=habitat(this.map,c[0]===hare);
  for (var i=0;i<r.sites.length;i++) {
    var a=r.sites[i], x=a.x*16+8,y=a.y*16+11;
    if (a.start!==null && t-a.start>1.4) {

      if (t-a.start>12 && (x<cx-12 || x>cx+w+12 || y<cy-12 || y>cy+h+12)) a.start=null;
      continue;
    }
    var flying=c[0]!==hare;
    if (a.start===null && distance(a,u.x,u.y)<5.4) flee(this.map.rows,a,u,t,flying);
    var run=a.start!==null, secs=run?t-a.start:0, clock=t+a.phase;
    if (!run && (x<cx-10 || x>cx+w+10 || y<cy-10 || y>cy+h+28)) continue;
    var jumps=run && !flying ? Math.abs(a.vx)+Math.abs(a.vy) : 0;
    var p=Math.min(1,Math.max(0,(secs-.1)/(flying?1.24:.32*Math.max(1,jumps))));
    if (p>=1) continue;
    if (run) { x+=a.vx*16*p; y+=a.vy*16*p; }
    var hop=jumps ? Math.abs(sin(p*Math.PI*jumps)) : 0;
    var height=flying ? (c[0]===bat?10+1.9*sin(clock*3):0)+45*p : hop*6;
    if (x<cx-10 || x>cx+w+10 || y<cy-10 || y-height>cy+h+15) continue;
    g.save(); g.translate(x,y); g.scale((run && a.vx ? a.vx<0 : a.phase<6)?-1:1,1);
    g.globalAlpha=Math.min(1,(1-p)*3);
    oval(g,0,0,4.9-hop,1.4,flying?'#19112b45':'#20162263');
    g.translate(0,-height); c[0](g,c,clock,run,hop);
    g.restore();
  }
};
V.drawAmbient=function(g,dt) {
  var result=ambient.apply(this,arguments);
  if (DS.G && DS.G.view===this && !DS.G.scn && this.sim && this.sim.mode==='zone') this.drawFieldLife(g);
  return result;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.Audio || !DS.Audio.def || !DS.View || !DS.ui) return;
var A = DS.Audio, V = DS.View.prototype, voices = [], scene, nextAir = 0, nextShop = 0, nextFoot = 0, foot = 0, turn = 0;
var panels = document.getElementsByClassName('ov');


function sound(id, play) {
  A.def(id, function (tone, noise, a, t) {
    var pitch = a && a.pitch || 1, vol = a && a.vol || 1;
    function keep(g, at, len) {
      if (!a || !a.live) return;
      if (g.context.state !== 'running') { g.disconnect(); return; }
      voices.push({ g: g, start: t + at, end: t + at + len + 0.04 });
    }
    function note(at, hz, to, len, v) {
      keep(tone(hz * pitch, to * pitch, len, 'sine', v * vol, at), at, len);
    }

    function air(at, hz, len, v, rise) {
      var g = noise(len, v * vol, hz * pitch, 0.82, at);
      keep(g, at, len);
      if (rise) {
        var p = g.gain, start = t + at;
        p.cancelScheduledValues(0);
        p.setValueAtTime(0.0001, start);
        p.linearRampToValueAtTime(v * vol, start + rise);
        p.exponentialRampToValueAtTime(0.0001, start + len);
      }
    }
    play(note, air);
  });
}
function hush() {
  for (var i = 0; i < voices.length; i++) {
    var g = voices[i].g, t = g.context.currentTime;
    if (document.hidden || t <= voices[i].start || g.context.state !== 'running') { g.disconnect(); continue; }
    if (g.gain.cancelAndHoldAtTime) g.gain.cancelAndHoldAtTime(t);
    else { var v = g.gain.value; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(v, t); }
    g.gain.setTargetAtTime(0, t, 0.005);
  }
  voices.length = 0;
}
document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); });
window.addEventListener('pagehide', hush);


sound('walkStone', function (n, a) { n(0, 245, 112, 0.073, 0.033); a(0, 710, 0.097, 0.14); a(0.025, 1660, 0.05, 0.043); });
sound('walkWood', function (n, a) { n(0, 235, 188, 0.12, 0.026); n(0, 458, 398, 0.089, 0.018); a(0, 970, 0.058, 0.095); });
sound('walkGrass', function (n, a) { n(0, 202, 107, 0.084, 0.025); a(0, 820, 0.104, 0.087); a(0.012, 2730, 0.135, 0.051, 0.022); });
sound('walkSand', function (n, a) { a(0, 427, 0.12, 0.105); a(0, 1740, 0.19, 0.066, 0.03); });
sound('walkSnow', function (n, a) { a(0, 608, 0.145, 0.095, 0.014); a(0.029, 2300, 0.115, 0.07); });
sound('walkWet', function (n, a) { a(0, 680, 0.17, 0.118, 0.015); n(0.01, 370, 748, 0.1, 0.022); n(0.07, 640, 910, 0.08, 0.013); });
sound('walkHoof', function (n, a) { n(0, 255, 148, 0.072, 0.034); a(0, 800, 0.06, 0.124); n(0.071, 308, 190, 0.081, 0.028); a(0.071, 770, 0.065, 0.1); });
sound('walkWing', function (n, a) { a(0, 510, 0.26, 0.084, 0.05); a(0.09, 935, 0.19, 0.038, 0.04); });


sound('landBell', function (n) { n(0, 392, 391, 1.56, 0.013); n(0, 787, 784, 0.95, 0.007); n(0, 1175, 1172, 0.69, 0.003); });
sound('landForge', function (n, a) { a(0, 1200, 0.092, 0.083); n(0, 855, 846, 0.34, 0.017); n(0, 1476, 1472, 0.28, 0.011); a(0.39, 740, 0.12, 0.091); n(0.39, 851, 840, 0.23, 0.012); });
sound('landBird', function (n) { n(0, 1190, 1810, 0.17, 0.017); n(0.155, 1770, 1195, 0.164, 0.018); n(0.44, 1840, 1380, 0.166, 0.012); });
sound('landOwl', function (n) { n(0, 460, 398, 0.34, 0.011); n(0.34, 424, 369, 0.79, 0.012); });
sound('landWater', function (n, a) { a(0, 1080, 1.39, 0.041, 0.27); n(0.1, 480, 975, 0.1, 0.012); n(0.32, 630, 1010, 0.087, 0.01); n(0.58, 310, 592, 0.11, 0.011); });
sound('landSurf', function (n, a) { a(0, 430, 2.04, 0.083, 0.64); a(0.22, 1550, 1.64, 0.039, 0.56); a(0.91, 715, 1.24, 0.031, 0.24); });
sound('landWind', function (n, a) { a(0, 360, 1.88, 0.067, 0.51); a(0.32, 847, 1.24, 0.039, 0.36); });
sound('landEmber', function (n, a) { a(0, 273, 1.46, 0.089, 0.36); a(0.11, 1220, 0.091, 0.068); a(0.24, 2420, 0.07, 0.037); a(0.68, 1850, 0.12, 0.049); });
sound('landChill', function (n, a) { a(0, 715, 1.66, 0.05, 0.32); n(0.13, 1175, 1175, 0.85, 0.007); n(0.52, 880, 880, 1.21, 0.008); });

function ground(z, u, e) {
  var tile = z.rows[e.y] && z.rows[e.y][e.x];
  if (u.mt === 'fly') return 'walkWing';
  if (tile === 'w' || tile === '~' || tile === 's') return 'walkWet';
  if (u.mt === 'horse') return 'walkHoof';
  if (tile === '=') return 'walkWood';
  if (tile === 'i' || z.theme === 'snow') return 'walkSnow';
  if (tile === 'd' || z.theme === 'desert') return 'walkSand';
  return tile === 'r' || tile === 'h' || tile === '_' ? 'walkStone' : 'walkGrass';
}
function weather(z, u, view, passing) {
  var dark = DS.daylight && !view.calmN && !DS.fxFreeze && DS.daylight(view).night > 0.55;
  var bird = dark ? 'landOwl' : 'landBird';
  if (z.town) {
    for (var i = 0; i < z.pois.length; i++) {
      var p = z.pois[i], d = Math.abs(p.x - u.x) + Math.abs(p.y - u.y);
      if (d > (passing ? 2 : 4) || p.t !== 'shop') continue;
      if (p.kind === 'church' || (p.kind === 'forge' && !dark)) {
        return { id: p.kind === 'church' ? 'landBell' : 'landForge', vol: 1 - d * 0.09 };
      }
    }
  }
  if (passing) return null;
  if (z.theme === 'coast' || z.theme === 'isle') return { id: 'landSurf', pitch: z.theme === 'isle' ? 1.16 : 0.87 };
  for (var y = u.y - 2; y <= u.y + 2; y++) {
    var row = z.rows[y];
    if (row && row.slice(Math.max(0, u.x - 2), u.x + 3).indexOf('w') >= 0) return { id: 'landWater' };
  }
  switch (z.theme) {
    case 'styx': return { id: turn % 2 ? 'landOwl' : 'landWater', pitch: 0.76 };
    case 'nether': return { id: 'landWind', pitch: 0.69 };
    case 'blood': case 'lava': return { id: 'landEmber', pitch: z.theme === 'blood' ? 1.27 : 0.94 };
    case 'moon': case 'snow': return { id: turn % 2 ? 'landWind' : 'landChill' };
    case 'desert': return { id: 'landWind', pitch: 1.64 };
    case 'highland': case 'meadow': return { id: turn % 3 ? 'landWind' : bird, pitch: z.theme === 'highland' ? 0.82 : 1.14 };
    default: return { id: turn % 3 ? bird : z.town ? 'landBell' : 'landWind' };
  }
}


function outside(s) { return s && (s.mode === 'town' || s.mode === 'zone') && !s.combat; }
var sfx = V.sfx;
V.sfx = function (id) {
  if (id === 'step' && outside(this.sim) && DS.G && this === DS.G.view && !DS.G.scn) return;
  return sfx.apply(this, arguments);
};
var pitches = [1, 0.87, 1.05, 0.95, 1.09, 0.91], waits = [9100, 12700, 8100, 10600, 14400];
function listen(now, events) {
  var g = DS.G, s = g && g.sim, z = g && g.zone, u = s && s.byId[s.leader];
  if (scene !== s) { hush(); scene = s; nextAir = now + 2400; nextShop = nextFoot = 0; }
  if (!outside(s) || !z || !u || u.dead || g.pause || g.hold || g.scn || g.ending || g.mournOn || !g.running ||
      !g.save || !g.save.opt.sfx || g.saveStale || document.hidden || (DS.cineBusy && DS.cineBusy())) {
    if (voices.length) hush();
    nextAir = Math.max(now + 2200, nextAir);
    return;
  }
  for (var i = voices.length - 1; i >= 0; i--) if (voices[i].g.context.currentTime >= voices[i].end) voices.splice(i, 1);
  var step = null;
  if (now >= nextFoot && !s.hunt && events) {
    for (var j = 0; j < events.length; j++) if (events[j].t === 'move' && events[j].id === u.id) step = events[j];
  }
  if (!step && now < nextAir && !voices.length) return;
  if (document.getElementById('s-game').hidden || (panels.length && document.querySelector('.ov:not(.ghost)'))) { hush(); nextAir = Math.max(now + 2200, nextAir); return; }
  if (step && g.view.onScreen(step.x, step.y)) {
    A.sfx(ground(z, u, step), { live: true, pitch: pitches[foot % pitches.length], vol: foot % 2 ? 0.79 : 1 });
    nextFoot = now + (u.mt === 'fly' ? 450 : 225);
    foot++;
  }
  if (now >= nextAir || (step && z.town && now >= nextShop)) {
    var q = weather(z, u, g.view, now < nextAir);
    if (!q) return;
    q.live = true;
    A.sfx(q.id, q);
    nextShop = now + (q.id === 'landForge' || q.id === 'landBell' ? 8000 : 2400);
    nextAir = now + waits[turn++ % waits.length];
  }
}
var frame = DS.fieldFrame;
DS.fieldFrame = function (now, events) {
  var r = frame && frame.apply(this, arguments);
  listen(now, events);
  return r;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var last, sheet;
DS.atlas = function (z, flat) {
  var T = DS.THEMES[z.theme];
  if (DS.ART === 'pixel' || !T) return flat;
  if (last === z) return sheet;
  var c = document.createElement('canvas'), g = c.getContext('2d'), rows = z.rows;
  if (!g) return flat;
  c.width = z.w * 8; c.height = z.h * 8;
  g.imageSmoothingEnabled = false;
  g.drawImage(flat, 0, 0, c.width, c.height);

  var x, y, X, Y, t, h, n, e, s, w, snow = z.theme === 'snow';
  function rect(color, x, y, a, b) { g.fillStyle = color; g.fillRect(x, y, a, b); }
  function poly(color, points) {
    g.fillStyle = color; g.beginPath(); g.moveTo(points[0], points[1]);
    for (var i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i+1]);
    g.closePath(); g.fill();
  }
  function trail(k) { return k === 'r' || k === '='; }

  function shore(dx, dy, a, b, col) {
    rect(col, X + dx, Y + dy, a, b);
    rect('#fff2bc65', X + (dx ? 7 : 0), Y + (dy ? 7 : 0), a === 8 ? 8 : 1, b === 8 ? 8 : 1);
  }
  for (y = 0; y < z.h; y++) for (x = 0; x < z.w; x++) {
    X = 8*x; Y = 8*y; t = rows[y][x];
    h = Math.imul(x+61, 29171) ^ Math.imul(y+31, 98111);
    h = (Math.imul(h ^ h >>> 11, 15485863) >>> 3);
    n = y ? rows[y-1][x] : t; s = y+1 < z.h ? rows[y+1][x] : t;
    w = rows[y][x-1] || t; e = rows[y][x+1] || t;
    if (t === 'w' || t === 'L') {
      var lava = t === 'L', rim = lava ? T.lavaH+'80' : T.waterL+'70';
      rect(lava ? '#60133160' : '#12395d68', X, Y, 8, 8);
      if (w !== t || e !== t || n !== t || s !== t) rect(lava ? '#f0534320' : '#65becd30',X,Y,8,8);
      if (n !== t && n !== '=') shore(0, 0, 8, 3, rim);
      if (w !== t && w !== '=') shore(0, 0, 3, 8, rim);
      if (s !== t && s !== '=') shore(0, 5, 8, 3, rim);
      if (e !== t && e !== '=') shore(5, 0, 3, 8, rim);
      if (h % 6 === 0) {
        rect(lava ? '#ffad5099' : '#98deee77', X+1, Y+3, 4, 1);
        rect(lava ? '#ffc58077' : '#98deee44', X+4, Y+5, 3, 1);
      }
    } else if (t === 'r' || t === '=') {

      var vertical = n === '=' || s === '=' || n === 'r' && s === 'r';
      rect('#231d2dad', X, Y, 8, 8);
      var road = '#e5b675';
      if (trail(n) && trail(w) && rows[y-1] && trail(rows[y-1][x-1])) rect(road, X, Y, 2, 2);
      if (trail(s) && trail(w) && rows[y+1] && trail(rows[y+1][x-1])) rect(road, X, Y+6, 2, 2);
      if (trail(n) && trail(e) && rows[y-1] && trail(rows[y-1][x+1])) rect(road, X+6, Y, 2, 2);
      if (trail(s) && trail(e) && rows[y+1] && trail(rows[y+1][x+1])) rect(road, X+6, Y+6, 2, 2);
      rect(road, X+2, Y+2, 4, 4);
      if (trail(n)) rect(road, X+2, Y, 4, 2);
      if (trail(s)) rect(road, X+2, Y+6, 4, 2);
      if (trail(w)) rect(road, X, Y+2, 2, 4);
      if (trail(e)) rect(road, X+6, Y+2, 2, 4);
      if (t === '=') for (var i = 0; i < 8; i += 4) rect('#ffe193', X+(vertical ? 0 : i), Y+(vertical ? i : 0), vertical ? 8 : 3, vertical ? 3 : 8);
    } else if (t === 'h') {
      if (n !== t) rect('#fff2b94a', X, Y, 8, 1);
      if (s !== t) rect('#100e2959', X, Y+6, 8, 2);
      if (w !== t) rect('#fff2b932', X, Y, 1, 8);
      if (e !== t) rect('#100e2922', X+7, Y, 1, 8);
    } else if (t === 'f' || t === 'M') {
      rect(t === 'f' ? '#0a1b3070' : '#140f2566', X,Y,8,8);
    } else if (h%6 === 0) {
      rect('#fffab534', X+(h%5), Y+4, 3, 1);
      rect('#fffab525', X+4, Y+2, 2, t === 's' ? 4 : 1);
    }
    if (t !== 'r' && t !== '=') rect((h&4) ? '#0713340b' : '#fff0af07', X,Y,8,8);
  }

  for (y = 0; y < z.h; y++) for (x = 0; x < z.w; x++) {
    t = rows[y][x]; if (t !== 'M' && t !== 'f') continue;
    h = ((x+5)*(y+13)*331 + x*181 + y*37) % 17;
    X = x*8+4; Y = y*8+7;
    if (t === 'f') {
      if (h < 3 && rows[y][x+1] === t) continue;
      if (rows[y][x-1] === t && rows[y][x+1] === t) X += h%4-2;
      Y -= h%2;
      var top = Y - (rows[y-1] && rows[y-1][x] === 'f' ? 8+h%5 : 6);
      rect('#090e22aa', X-1,Y-2,3,3);
      poly(T.treeD, [X,top, X+4,Y, X-4,Y]);
      poly(T.treeL+(h%2 ? 'bf' : '90'), [X,top, X,Y-2, X-4,Y-1, X-2,Y-4, X-3,Y-4]);
      poly(T.tree, [X,top+2, X+3,Y-1, X,Y-2]);
    } else {
      if (x > 0 && rows[y][x-1] === 'M' && (x+y)%2 !== 0) continue;
      if (y%2 === 0 && rows[y+1] && rows[y+1][x] === 'M' && rows[y-1] && rows[y-1][x] === 'M') continue;
      var a = rows[y][x+1] === 'M' ? 8 : 4;
      var b = rows[y-1] && rows[y-1][x] === 'M' && (a === 4 || rows[y-1][x+1] === 'M') ? 11+h%4 : 6;
      X += a-4; if (b > 6) Y -= h%2;
      poly('#111325', [X-a,Y, X,Y-b-1, X+a,Y]);
      poly(T.rockD, [X-a+1,Y-1, X,Y-b, X+a-1,Y-1]);
      poly(T.rockL+'d0', [X-a+1,Y-1, X,Y-b, X-2,Y-b/2, X,Y-b/2, X-1,Y-2]);
      if (b > 7 && (snow || h%3 === 1)) poly(T.snow+'b0', [X-a*.5,Y-b*.5, X,Y-b, X+a*.5,Y-b*.5, X+1,Y-b*.6, X-1,Y-b*.45, X-2,Y-b*.6]);
    }
  }

  var shade = g.createRadialGradient(c.width/2, c.height/2, 0, c.width/2, c.height/2, Math.hypot(c.width,c.height)/2);
  shade.addColorStop(0,'#10192b0a'); shade.addColorStop(.7,'#15152a22'); shade.addColorStop(1,'#080f24a8');
  rect(shade, 0, 0, c.width, c.height);
  last = z; sheet = c; return c;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View || !DS.ui) return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
var kinds = ['rest','chest','stele'], names = {rest:'쉼터',chest:'보물 상자',stele:'표석'};
var plates = {}, colors = {rest:'#8ceecf',chest:'#ffdc89',stele:'#bfceff'};
function stamp(k) {
  if (plates[k]) return plates[k];
  var c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = c.height = 16;
  function r(x,y,w,h,col) { g.fillStyle = col; g.fillRect(x,y,w,h); }
  var ink = '#161622', trim = colors[k];
  if (k === 'rest') {
    r(2,11,12,4,ink); r(1,12,14,2,ink);
    r(3,12,10,2,'#966552'); r(3,12,3,1,'#ffe3a3'); r(11,12,2,1,'#f3ab5e');
    r(6,1,4,11,ink); r(8,3,3,9,ink); r(4,5,9,7,ink); r(3,7,11,4,ink);
    r(7,2,1,3,'#dbfff4'); r(7,4,3,7,trim); r(5,6,7,5,'#3ec8a3'); r(4,8,9,2,trim);
    r(7,6,2,6,'#fffbce'); r(6,9,5,2,'#fffbce'); r(12,2,1,2,trim); r(3,3,1,1,trim);
  } else if (k === 'chest') {
    r(1,4,14,10,ink); r(2,3,12,1,ink); r(0,5,16,5,ink);
    r(2,5,12,3,'#ca5838'); r(3,4,10,1,trim); r(2,5,12,1,'#ff9755');
    r(2,9,12,4,'#813632'); r(3,10,10,2,'#b0472c'); r(2,9,12,1,trim);
    r(3,5,1,8,'#e6af54'); r(12,5,1,8,'#d8953d'); r(1,7,14,1,trim);
    r(6,7,4,5,ink); r(7,8,2,3,'#ffdc6d'); r(7,8,2,1,'#fffbd5');
    r(12,1,1,5,'#fff7c0'); r(11,2,3,2,'#fff7c0');
  } else {
    r(3,4,10,10,ink); r(4,2,8,2,ink); r(6,1,4,1,ink); r(1,12,14,3,ink);
    r(4,4,8,8,'#707aa6'); r(4,4,6,8,'#a3b8ea'); r(5,3,6,1,trim); r(4,4,1,7,'#efffff');
    r(7,5,2,5,'#354078'); r(6,6,4,3,'#354078'); r(7,6,2,2,'#e4ffff');
    r(3,12,10,1,trim); r(2,13,12,1,'#686c92');
  }
  return plates[k] = c;
}
DS.wayIcon = function (g,k,x,y,size) {
  g.drawImage(stamp(k),Math.round(x - size/2),Math.round(y - size/2),size,size);
};
DS.wayOpen = function (sim,z,p) {
  if (!p || !p.fp || !names[p.t] || p.mini === false || p.used) return false;
  return p.t === 'rest' ? !!(sim.pl && !sim.pl.rest[p.k]) : !DS.fpDone(G.save,z.id,p.k);
};

function nearest(z,sim,me) {
  var found = {}, pl = DS.partyL(G.save);
  sim.flood(me,400,2);
  z.pois.forEach(function (p) {
    if (!DS.wayOpen(sim,z,p)) return;
    var i = p.y*z.w+p.x, prev = found[p.t], len = 0;
    if (sim._st[i] !== sim.stamp || prev && prev.cost <= sim._d[i]) return;
    for (var j = i; sim._p[j] >= 0; j = sim._p[j]) len++;
    found[p.t] = {poi:p, cost:sim._d[i], steps:len};
  });

  var foes = sim.units.filter(function(u) { return !u.dead && !u.gone && u.side === 'enemy' && pl < DS.halfOfL(u.L); });
  kinds.forEach(function (k) {
    var a = found[k]; if (!a) return;
    for (var j = a.poi.y*z.w+a.poi.x; j >= 0 && !a.risk; j = sim._p[j]) {
      var x = j%z.w, y = Math.floor(j/z.w);
      for (var n=0; n<foes.length; n++) {
        var u = foes[n], reach = u.role === 'boss' ? 6 : sim.hushT > sim.t ? 2 : 4;
        if (Math.abs(u.x-x)+Math.abs(u.y-y) <= reach) { a.risk = true; break; }
      }
    }
  });
  return found;
}
DS.wayPanel = function (el,c,z,sim) {
  var me = sim.byId[G.sel], U = DS.ui;
  if (!el || !me || me.dead || c._places) return;
  var places = c._places = nearest(z,sim,me), busy = sim.combat || DS.travelHeld();
  var tip = sim.combat ? '싸움이 끝나면 갈 수 있다' : busy ? '지금은 이동할 수 없다' : '길에서 적을 만날 수 있다';
  el.innerHTML = '<div><b>가까운 곳으로 걷기</b><span>' + tip + '</span></div>' + kinds.map(function (k) {
    var a = places[k], desc = !a ? '없음' : !a.steps ? '여기' : a.steps + '칸';
    return '<button type="button" data-way="' + k + '" style="--ink:' + colors[k] + '"' + (!a || busy ? ' disabled' : '') +
      '><canvas width="16" height="16" aria-hidden="true"></canvas><span>' + names[k] + '<small>' + (a && a.risk ? '<b>위험</b> ' : '') + desc + '</small></span></button>';
  }).join('');
  kinds.forEach(function (k) {
    var b = el.querySelector('[data-way="'+k+'"]');
    DS.wayIcon(b.querySelector('canvas').getContext('2d'),k,8,8,16);
    b.addEventListener('click',function () {
      var menu = el.closest('.ov.menu'), a = places[k];
      if (!a || !menu || !menu.isConnected || menu.classList.contains('ghost')) return;
      var why = sim.byId[G.sel] !== me ? '부대가 바뀌었다' : DS.placeWalk(sim,a.poi);
      if (why) { U.A('cancel'); U.toast(why); return; }
      menu.close(); U.A('ok');
    });
  });
};

function course(s) {
  if (!s || s !== G.sim || G.scn || G.ending || s.combat || G.aim) return null;
  var me = s.byId[G.sel], o = me && !me.dead && me.order;
  return o && o.t === 'move' && !o.joy && o.path && o.path.length ? o.path : null;
}
DS.wayLine = function (g,s,S,big) {
  var a = course(s);
  if (!a) return;
  var u = s.byId[G.sel];
  g.save(); g.lineJoin = g.lineCap = 'round'; g.beginPath();
  g.moveTo((u.x+.5)*S,(u.y+.5)*S);
  for (var i=0; i<a.length; i++) g.lineTo((a[i]%s.w+.5)*S,(Math.floor(a[i]/s.w)+.5)*S);
  g.lineWidth = big ? 8 : 5; g.strokeStyle = '#122539d9'; g.stroke();
  g.lineWidth = big ? 4 : 2.5; g.strokeStyle = '#83ffe2'; g.stroke(); g.restore();
};

function swift(g,x,y,dir,t) {
  var beat = Math.sin(t*16), tip = Math.sin(t*16-.6);
  g.save(); g.translate(x,y-3-Math.sin(t*5)*1.2); g.scale(dir,1);
  g.beginPath(); g.ellipse(-1,5+Math.sin(t*5),3.5,1.1,0,0,Math.PI*2);
  g.fillStyle = '#101c3266'; g.fill();
  function wing(side) {
    g.beginPath(); g.moveTo(1,0); g.lineTo(side*1.8-1,beat*4-1);
    g.lineTo(-5+side,tip*6.6); g.lineTo(-3,beat*2.9+1); g.lineTo(-1,1); g.closePath();
    g.strokeStyle = '#143054'; g.lineWidth = 1.25; g.stroke();
    g.fillStyle = side > 0 ? '#8bf8fc' : '#2598c7'; g.fill();
  }
  g.lineJoin = 'round'; wing(-1);
  g.beginPath(); g.moveTo(-6,-1); g.lineTo(-2,-.6); g.lineTo(2,-2); g.lineTo(4,-2);
  g.lineTo(5,0); g.lineTo(2,1.8); g.lineTo(-2,1); g.lineTo(-6,3); g.lineTo(-4,.5); g.closePath();
  g.fillStyle = '#2a83c6'; g.strokeStyle = '#102039'; g.lineWidth = 1.5; g.stroke(); g.fill();
  g.fillStyle = '#fff9da'; g.fillRect(-.5,.1,4,1.4); g.fillStyle = '#ffc451'; g.fillRect(4.5,-1,2,1);
  g.fillStyle = '#0f1b2f'; g.fillRect(2.8,-1.5,1,1);
  wing(1); g.restore();
}
V.drawGround = function (g) {
  ground.call(this,g);
  var s = this.sim, a = course(s);
  if (!a) return;
  var calm = this.calmN || DS.fxFreeze || DS.fxLite() || DS.ART === 'pixel';
  var t = calm || this.lowFx ? 0 : this.time, n = Math.min(a.length,10), x, y, w = s.w;
  g.save();
  for (var i=0; i<n; i++) {
    x = a[i]%w*16+8; y = Math.floor(a[i]/w)*16+8;
    var r = i === a.length-1 ? 3.4 : 1.55+.38*Math.sin(6*t-i*.9);
    g.globalAlpha = 1-i*.058; g.strokeStyle = '#18384d'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(x,y-r-1); g.lineTo(x+r,y); g.lineTo(x,y+r+1); g.lineTo(x-r,y); g.closePath();
    g.stroke(); g.fillStyle = i === a.length-1 ? '#ffdd83' : '#92ffe5'; g.fill();
    g.fillStyle = '#fffde6'; g.fillRect(x-.6,y-1,1.2,1.4);
  }
  if (!calm && G.goal && a.length >= 4) {
    var lead = this.vu[G.sel], me = s.byId[G.sel];
    var f = lead ? Math.min(1,Math.abs(me.x-lead.x)+Math.abs(me.y-lead.y)) : 0;
    var b = a[2], c = a[1], dx = b%w - c%w;
    x = (b%w - f*dx)*16 + 8;
    y = ((1-f)*Math.floor(b/w) + f*Math.floor(c/w))*16 + 8;
    if (dx) this._wayDir = dx;
    g.globalAlpha = 1;
    swift(g,x,y,this._wayDir || 1,t);
  }
  g.restore();
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || typeof Path2D === 'undefined' || !DS.View) return;
var V = DS.View.prototype, ambient = V.drawAmbient;

var kinds = {
  leaf: ['#133735','#217358','#58ad71','#ffecae','#697565', 'M0 -4L2.1 -1 0 2 -2.1 -1Z M0 4Q-4 3 -4 -1L0 2.5 4 -1Q4 3 0 4'],
  fire: ['#481935','#a63633','#fa7535','#ffe5a1','#765955', 'M-1 4Q-5 2 -3 -2L-2 0Q0 -2 0 -5L2 0 3 -2Q5 2 1 4L0 1Z'],
  wave: ['#132747','#195888','#32b7b1','#e1ffdf','#536b77', 'M-4 2Q-1 -6 3 -2Q4 -1 3 1Q2 -2 -1 2L0 2Q2 1 4 2Q1 5 -4 2'],
  sun: ['#4f2335','#a54e27','#df9840','#fff0b5','#97715b', 'M0 -5L1 -2 3 -3 2 -1 4 0 2 1 3 3 1 2 0 5 -1 2 -3 3 -2 1 -4 0 -2 -1 -3 -3 -1 -2Z M0 -2L-1.5 0 0 2 1.5 0Z'],
  ice: ['#293366','#4375b7','#82ccd8','#f4ffff','#7285a6', 'M0 -5L2 0 0 5 -2 0Z M-4 -2L-2 0 -2 2 -4 0Z M4 -2L2 0 2 2 4 0Z'],
  wing: ['#24233f','#484372','#8371ad','#ffe1a4','#645c75', 'M0 5L-1 2 -3 1 -1 1 -4 0 -2 0 -4 -3 0 -1 4 -3 2 0 4 0 1 1 3 1 1 2Z'],
  crown: ['#361a46','#6f3072','#c35c83','#ffe0a4','#624d6d', 'M-4 -3L-1.5 -1 0 -4 1.5 -1 4 -3 3 2 -3 2Z M-3 3H3L0 4Z']
};
var land = {grass:'leaf',ruins:'leaf',rot:'leaf',plague:'leaf',volcano:'fire',lava:'fire',blood:'fire',
  coast:'wave',lake:'wave',styx:'wave',desert:'sun',canyon:'sun',snow:'ice',sky:'ice',highland:'wing',war:'wing'};
function path(g,d,fill,stroke,w) {
  var p = new Path2D(d);
  if (fill) { g.fillStyle=fill; g.fill(p,'evenodd'); }
  if (stroke) { g.strokeStyle=stroke; g.lineWidth=w; g.stroke(p); }
}
function cloth(g,c,side) {
  var ink='#241b2b', gold='#c19356', light='#ffdc8f';
  g.save(); g.scale(side,1);
  path(g,'M-8 1Q-6 -2 5 -2L14 3Q-4 5 -8 1','#160e225c');
  path(g,'M0 -2L.5 -26',null,ink,2.3);
  path(g,'M-.25 -2L.25 -26',null,gold,.8);
  path(g,'M-5 1L-4 -2 -2 -2 -1 -4 2 -4 4 -1 6 0 5 2 -3 2Z','#60505a',ink,.6);
  path(g,'M-4 -1L-2 -2 -1 -4 2 -4 0 -2 1 -1Z','#b09780');
  path(g,'M-6 -24Q-9 -21 -7 -17T-10 -8L-7 -10 -7 -9Q-4 -14 -5 -17T-5 -23Z',c[2],c[0],.55);
  var dye=g.createLinearGradient(-6,0,6,0);
  dye.addColorStop(0,c[0]); dye.addColorStop(.3,c[1]); dye.addColorStop(.66,c[2]); dye.addColorStop(1,c[1]);
  path(g,'M-5.5 -24H6Q5 -16 7 -8L4 -10 4 -9 3 -10 1 -5 -1 -9 -5 -7Q-6 -12 -5.5 -24Z',dye,ink,.75);
  path(g,'M-4.5 -23V-10L-2 -11 1 -8 4 -12 5 -11 4.7 -23',null,gold,.55);
  path(g,'M-5.5 -24H6V-21Q2 -20 -5.5 -22Z','#1b11274f');
  path(g,'M-7 -24H8M0 -24V-28',null,ink,2);
  path(g,'M-7 -24.3H8M0 -24V-28',null,gold,1);
  path(g,'M0 -31L2 -27 0 -25 -2 -27Z',light,ink,.6);
  path(g,'M0 -30L1.5 -27 0 -26Z',gold);
  g.translate(.25,-16.2); path(g,c[5],c[3],c[0],.4);
  g.restore();
}

function base(g,c,id) {
  g.save();
  g.scale(1,.34);
  var shade=g.createRadialGradient(0,0,17,0,0,56);
  shade.addColorStop(0,'#140f2159'); shade.addColorStop(.56,'#140f214a'); shade.addColorStop(1,'#140f2100');
  g.fillStyle=shade; g.fillRect(-56,-56,112,112); g.restore();
  g.save(); g.globalAlpha=.52;
  path(g,'M-25 -10L-15 -14 10 -15 24 -11 27 5 12 11 -13 11 -23 6Z',c[4],c[0],1);
  path(g,'M-23 -10L-12 -12 8 -13 21 -11 18 4 10 8 -10 8 -20 4Z',c[0],c[3],.65);
  for (var i=1;i<=28;i++) {
    var a=i*2.4+id, x=(43+(id+i)%9)*Math.cos(a), y=(14+i%7)*Math.sin(a);
    if (x*x<300) continue;
    g.save(); g.translate(x,y); g.scale(.5+i%3*.26,.6);
    path(g,'M-2 1L-2 -1 1 -2 2 0 1 2Z',c[4],c[0],.7);
    path(g,'M-2 -1L1 -2 0 0 -2 0Z','#fff6d690');
    g.restore();
  }
  g.restore();
}
function stone(g,c,id) {

  base(g,c,id); g.save(); g.globalAlpha=.65;
  for (var side=-1; side<=1; side+=2) {
    g.save(); g.scale(side,1);
    for (var i=0;i<4;i++) {
      g.save(); g.translate(0,i*6);
      var w=44-i*i-(id+i)%3, x=19-i*i, y=-9-i*2;
      var block='M'+x+' -10L'+w+' '+y+'l-4 6 -6 1 -1 -1 -1 1L'+(x-1)+' -5Z';
      g.translate(0,1); path(g,block,c[0],'#241928',.7);
      g.translate(0,-1); path(g,block,c[4],'#221a29',.55);
      path(g,'M'+x+' -10L'+w+' '+y+'l-4 3 -5 0Z','#fff8dc40');
      path(g,'M'+(x+1)+' -7.5L'+(w-4)+' '+(y+2.2),null,c[3],.65);
      if ((id+i+side)%3===0) {
        g.translate(x+7,-9);
        path(g,'M0 0L2 1 1 2 3 4 0 2Z','#251d32bc');
      }
      g.restore();
    }
    path(g,'M2 11L19 8 10 14 1 18Z',c[4],c[0],.8);
    path(g,'M4 13L15 10 5 15Z',c[3]);
    g.restore();
  }
  path(g,'M0 7L7 14 0 21 -7 14Z',c[0],c[4],1.4);
  g.translate(0,14); path(g,c[5],c[3]);
  g.restore();
}
function bake(map,s) {
  var cv=document.createElement('canvas'), g=cv.getContext('2d'), rows=map.rows;
  var c=kinds[land[map.theme]||'crown'], x,y;

  var boss=DS.BOSSES[s.boss], size=boss && boss.sz;
  var cx=size && size[0]%2===0 ? 112 : 104, cy=size && size[1]>1 ? 49 : 45;
  cv.width=408; cv.height=180;
  g.scale(3,3); g.translate(-40,-12); g.lineJoin='round'; g.lineCap='round';

  g.save(); g.beginPath();
  for (y=1;y<=4;y++) for (x=2;x<=10;x++) {
    if ('Mw#HpFvL~s'.indexOf(rows[y][x])<0) g.rect(x*16,y*16,16,16);
  }
  g.clip(); g.translate(cx,cy); stone(g,c,s.id); g.restore();
  for (var side=-1;side<=1;side+=2) {
    for (var d=3;d>=2;d--) {
      x=6+d*side;
      if ('Mw#HpFvL~s'.indexOf(rows[2][x])>=0) continue;
      g.save(); g.translate(x*16+8+cx-104,47); cloth(g,c,side); g.restore();
      break;
    }
  }
  return cv;
}
V.drawAmbient=function(g,dt) {
  var r=ambient.apply(this,arguments), s=DS.G&&DS.G.scn;
  if (!s||s.pit||s.gen||s.id<1||s.id>DS.SCENARIOS.length||DS.G.view!==this||!this.sim||this.sim.mode!=='scn'||
      !this.map||!this.map.rows||this.lite||this.lowFx||DS.fxLite()||DS.ART==='pixel') return r;

  if (!this._arenaScene || this._arenaScene.rows!==this.map.rows)
    this._arenaScene={rows:this.map.rows,cv:bake(this.map,s)};
  g.save(); g.imageSmoothingEnabled=true;
  g.drawImage(this._arenaScene.cv,40,12,136,60); g.restore();
  return r;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View) return;
var V = DS.View.prototype, handle = V.handle1, draw = V.drawFx, unit = V.drawUnit;
var art = {}, limit = 4;
function active(v) {
  var G = DS.G;
  return G && G.view === v && v.sim === G.sim && v.sim && !v.sim.expRound &&
    DS.ART === 'new' && !v.calmN && !v.lite && !v.lowFx;
}

function ribbon(kind, foe) {
  var key = kind + (foe ? '1' : '0');
  if (art[key]) return art[key];
  var cv = document.createElement('canvas'), bolt = kind === 'bolt';
  cv.width = 96; cv.height = 32;
  var g = cv.getContext('2d'), color = foe ? '#ff715d' : bolt ? '#bd82ff' : '#ffc34d';
  g.scale(4,4); g.translate(0,4);
  var ramp = g.createLinearGradient(0,0,24,0);
  ramp.addColorStop(0,color+'00'); ramp.addColorStop(0.65,color+'ac'); ramp.addColorStop(1,color);
  g.fillStyle = ramp; g.beginPath(); g.moveTo(0,0);
  if (bolt) {
    g.bezierCurveTo(8,-6,14,2,23,-2.2); g.lineTo(24,0);
    g.bezierCurveTo(20,5,9,-2,2,2.5);
  } else {
    g.lineTo(19,-1.5); g.lineTo(24,0); g.lineTo(19,1.5);
  }
  g.fill(); g.fillStyle = '#fff9da'; g.beginPath(); g.moveTo(3,0);
  if (bolt) {
    g.bezierCurveTo(9,-3,15,1.5,24,-0.8); g.lineTo(24,0.4);
    g.bezierCurveTo(16,2,11,-2,3,0);
  } else {
    g.lineTo(20,-0.62); g.lineTo(24,0); g.lineTo(20,0.62);
  }
  g.fill();
  return art[key] = cv;
}
function shield() {
  if (art.guard) return art.guard;
  var cv = document.createElement('canvas');
  cv.width = 40; cv.height = 72;
  var g = cv.getContext('2d');
  g.scale(4,4); g.translate(6,9); g.fillStyle = '#4baff4bd'; g.strokeStyle = '#b7faff';
  g.lineWidth = 0.65; g.beginPath(); g.moveTo(-5,-8); g.quadraticCurveTo(5,0,-5,8);
  g.quadraticCurveTo(0,0,-5,-8); g.fill(); g.stroke();
  g.fillStyle = '#f6ffff'; g.beginPath(); g.moveTo(-2,0); g.lineTo(0,-3.8);
  g.lineTo(2.5,0); g.lineTo(0,3.8); g.fill();
  return art.guard = cv;
}
function add(view, p) {
  var list = view.strokeFx || (view.strokeFx = []);
  if (list.length >= limit) {
    if (!p.guard && !p.main) return;
    var i = 0;
    while (i < limit && (list[i].guard || list[i].main)) i++;
    if (i === limit) return;
    list.splice(i,1);
  }
  list.push(p);
}


function spear(view,e,sim) {
  if (!sim || !sim.duet || sim.mode!=='scn' || !active(view) || e.id!==DS.G.sel) return;
  var hook=e.t==='skill' && e.sk==='harpoon', a=view.vu[e.id], u=a && a.u;
  if (!u || u.role!=='cmd' || u.side!=='ally' || (!hook && !(u.fx && u.fx.seal))) return;
  var ch=DS.G.save.chars[u.ch], g=ch && DS.gear(ch.w);
  if (!g || g.core!==(hook?'lance.volko':'lance.claw')) return;
  var tile=hook ? e.tiles && e.tiles[0] : [e.tx,e.ty];
  if (!tile || !view.onScreen(tile[0],tile[1])) return;
  view.spearTrace={id:e.id,hook:hook,x:tile[0]*16+8,y:tile[1]*16+6,at:view.time};
}
function spearDraw(view,g) {
  var p=view.spearTrace;
  if(!p)return;
  var t=(view.time-p.at)/(p.hook ? .58 : .32), a=view.vu[p.id];
  if (!a || a.u.dead || !active(view) || t<0 || t>=1) {view.spearTrace=null;return;}
  var x=a.x*16+8,y=a.y*16+6,dx=p.x-x,dy=p.y-y,len=Math.hypot(dx,dy);
  if (len<3)return;
  g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));g.lineJoin=g.lineCap='round';
  g.globalAlpha*=Math.min(1,(1-t)*5);
  function stroke(col,w){
    g.lineWidth=w+1.2;g.strokeStyle='#15111e';g.stroke();
    g.lineWidth=w;g.strokeStyle=col;g.stroke();
  }
  if(p.hook){
    var f=Math.min(1,t/.33,(1-t)/.43), tip=4+(len-4)*(1-(1-f)*(1-f));
    g.beginPath();g.moveTo(2,0);g.quadraticCurveTo(tip*.55,Math.sign(dx||1)*9*(1-f),tip,0);
    stroke('#ffda84',1);
    g.translate(tip,0);
    g.beginPath();g.moveTo(-8,0);g.lineTo(2,0);g.lineTo(-3,-3.5);g.lineTo(-2,-1);
    g.moveTo(2,0);g.lineTo(-3,3.5);g.lineTo(-2,1);stroke('#78fff4',1.6);
  } else {
    g.translate(len,0);
    var gap=7*Math.pow(Math.max(0,1-t*2.6),2)+Math.max(0,t-.6)*6;
    for (var k=-1;k<=1;k+=2) {
      g.beginPath();g.moveTo(-11,k*2);g.quadraticCurveTo(0,k*(13+gap),6,k*gap);
      g.lineTo(2,k*(3+gap));stroke('#ff7355',2.3);
      g.beginPath();g.moveTo(-5,k*(5+gap*.5));g.lineTo(1,k*(4+gap*.8));g.lineTo(6,k*gap);stroke('#ffde95',.9);
    }
  }
  g.restore();
}
V.handle1 = function (e, sim) {
  if (e.t==='atk' || e.t==='skill' && e.sk==='harpoon') spear(this,e,sim);
  var before = e.t === 'atk' && this.projs.length, value = handle.apply(this,arguments);
  if (e.t === 'atk' || e.t === 'skill' || e.t === 'ctr') this.strokeContact = null;
  if ((e.t !== 'atk' && e.t !== 'shd' && e.t !== 'hit') || !active(this)) return value;
  var a = this.vu[e.id], b, p, dx, dy;
  if (!a || !this.onScreen(a.x,a.y)) return value;
  if (e.t === 'atk' && a.lunge) {
    a.lunge.weapon = e.kind;
    b = this.vu[e.tid];
    if (b) this.strokeContact = { owner:b, by:e.id, swing:a.lunge, x:e.tx, y:e.ty };
    if (this.projs.length > before && (e.kind === 'arrow' || e.kind === 'bolt')) {
      p = this.projs[this.projs.length-1]; dx = p.x1-p.x0; dy = p.y1-p.y0;
      if (b) this.strokeContact.flight = p;
      if (!p.hf) add(this,{ owner:a, flight:p, kind:e.kind, main:e.id === this.sel, foe:a.u.side === 'enemy',
        angle:Math.atan2(dy,dx), span:Math.sqrt(dx*dx+dy*dy) });
    }
  } else {
    p = this.strokeContact;
    if (!p || p.owner !== a) return value;
    if (e.t === 'hit') {
      if (p.by === e.by && (e.crit || e.over)) p.swing.heavy = true;
      return value;
    }

    if (e.end) p.broken = true;
    else if (!p.guard) {
      p.guard = true; p.t = 0; p.angle = Math.atan2(-p.swing.dy,-p.swing.dx);
      add(this,p);
    }
  }
  return value;
};


V.drawUnit = function (g,v) {
  var l = v.lunge, saved = v.skp;
  if (!l || !l.weapon || saved || v.dying >= 0 || v.u.shade || v.u.fw > 1 || v.u.fh > 1 || !active(this))
    return unit.apply(this,arguments);
  if (l.body && DS.HITFX) {      // 사람마다의 몸짓 (hitfx.js)
    v.skp = DS.HITFX.pose(l,l.grip || (l.grip = {}));
    try { return unit.apply(this,arguments); } finally { v.skp = saved; }
  }
  var t = l.t, bow = l.weapon === 'arrow', magic = l.weapon === 'bolt', spear = l.weapon === 'thrust';
  var peak = bow ? 0.22 : magic ? 0.34 : spear ? 0.28 : 0.32;
  var q = t < peak ? t / peak : (1-t) / (1-peak);
  var reach = (bow ? -1.65 : magic ? -1.15 : spear ? 5 : 4) * q*q*(3-2*q);
  if (l.heavy) reach *= 1.18;
  var shift = reach - 4*Math.sin(t*Math.PI), pose = l.grip || (l.grip = {});
  pose.ox = shift*l.dx; pose.oy = shift*l.dy - (magic ? Math.sin(t*Math.PI) : 0);
  v.skp = pose;
  try { return unit.apply(this,arguments); } finally { v.skp = saved; }
};

function clear(view,x,y,w,h) {
  var s = view.sim, k = view.k, row, col, i;
  if ((y-h-view.cam.y)*k < view.inset.top || (y+h-view.cam.y)*k > view.H-view.inset.bottom) return false;
  for (row = Math.max(0,Math.floor((y-h)/16)); row <= Math.min(s.h-1,Math.floor((y+h)/16)); row++) {
    for (col = Math.max(0,Math.floor((x-w)/16)); col <= Math.min(s.w-1,Math.floor((x+w)/16)); col++) {
      i = row*s.w+col;
      if (s.dz.ally[i] || s.dz.enemy[i]) return false;
    }
  }
  return true;
}
function paint(view,g,p,dt) {
  var f = p.flight, t = f ? (f.t+dt*(view.spdV || 1))/f.dur : 1;
  var x,y,w,h,cv,alpha;
  if (view.vu[p.owner.u.id] !== p.owner || p.broken) return false;
  if (p.guard) {
    if (t < 1) return true;
    p.flight = null; p.t += dt;
    var part = p.t/0.24;
    if (part >= 1) return false;
    var r = 6 + 3*(1-(1-part)*(1-part));
    x = p.x*16+8+r*Math.cos(p.angle); y = p.y*16+6+r*Math.sin(p.angle);
    if (!clear(view,x,y,11,11)) return true;
    cv = shield(); alpha = 1-part*part; w = 10; h = 18;
  } else {
    if (t >= 1) return false;
    w = Math.min(24,t*p.span-4);
    if (w < 3) return true;
    h = p.kind === 'bolt' ? 8 : 6;
    x = f.x0+(f.x1-f.x0)*t; y = f.y0+(f.y1-f.y0)*t;
    if (!clear(view,x,y,w+4,w+4)) return true;
    cv = ribbon(p.kind,p.foe); alpha = p.main ? 0.94 : 0.72;
  }
  g.save(); g.translate(x,y); g.rotate(p.angle); g.globalAlpha *= alpha;
  g.drawImage(cv,p.guard ? -6 : -w,-h/2,w,h); g.restore();
  return true;
}
V.drawFx = function (g,dt) {
  this.strokeContact = null;
  var list = this.strokeFx;
  if (list && list.length) {
    if (!active(this)) list.length = 0;
    for (var i = list.length-1; i >= 0; i--) if (!paint(this,g,list[i],dt)) list.splice(i,1);
  }
  var result=draw.apply(this,arguments);
  spearDraw(this,g);
  return result;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.Audio || !DS.Audio.def || !DS.View || !DS.ui) return;
var A = DS.Audio, V = DS.View.prototype, voices = [], scene;
var levels = { Edge: 1.5, Pike: 1.37, Fist: 1.24, Arrow: 1.46, Bolt: 1.36, Guard: 1.34, Crit: 1.44 };
function contact(kind, view) {
  if (kind !== 'Arrow' && kind !== 'Bolt') return 0.02;
  return (kind === 'Arrow' ? 0.1 : 0.14) / (view && view.spdV || 1) + Math.max(0, view && view.stop || 0);
}
Object.keys(levels).forEach(function (id) {
  A.def('strike' + id, function (tone, noise, a, t) {
    var k = a && a.pitch || 1, v = a && a.vol || 1, kind = a && a.kind || id;
    var at = a && a.at || contact(kind);
    function track(g, dur, delay) {
      if (!a || !a.live) return;
      if (g.context.state !== 'running') { g.disconnect(); return; }
      voices.push({ g: g, end: t + delay + dur + 0.03 });
    }
    function note(hz, to, len, vol, delay, type) {
      track(tone(hz * k, to * k, len, type || 'sine', vol * v, delay), len, delay);
    }
    function air(hz, len, vol, delay) {
      track(noise(len, vol * v, hz * k, 0.86, delay), len, delay);
    }

    if (kind === 'Arrow') {
      note(435, 180, 0.14, 0.065, 0, 'triangle');
      air(3100, 0.18, 0.068, 0.007);
    } else if (kind === 'Bolt') {
      note(460, 1280, 0.23, 0.053, 0);
      note(705, 1520, 0.19, 0.032, 0.038);
    } else air(kind === 'Pike' ? 1800 : 970, 0.09, 0.06, 0);

    switch (id) {
      case 'Edge':
        air(2750, 0.075, 0.17, at);
        note(330, 98, 0.145, 0.096, at, 'triangle');
        note(1390, 1020, 0.19, 0.046, at + 0.006);
        break;
      case 'Pike':
        air(1900, 0.046, 0.13, at);
        note(612, 360, 0.08, 0.115, at, 'triangle');
        note(285, 144, 0.136, 0.083, at + 0.013);
        break;
      case 'Fist':
        air(1140, 0.11, 0.17, at);
        note(228, 60, 0.198, 0.115, at, 'triangle');
        note(484, 120, 0.086, 0.06, at + 0.006);
        break;
      case 'Arrow':
        air(1540, 0.065, 0.145, at);
        note(335, 130, 0.158, 0.098, at, 'triangle');
        note(795, 510, 0.078, 0.066, at + 0.009);
        break;
      case 'Bolt':
        air(2100, 0.105, 0.133, at);
        note(443, 111, 0.146, 0.097, at);
        note(886, 904, 0.21, 0.042, at + 0.009);
        break;
      case 'Guard':
        air(2100, 0.045, 0.16, at);
        note(402, 390, 0.16, 0.102, at, 'triangle');
        note(916, 908, 0.28, 0.057, at + 0.003);
        note(1528, 1514, 0.19, 0.043, at + 0.009);
        break;
      case 'Crit':
        air(2530, 0.087, 0.2, at);
        note(290, 64, 0.24, 0.124, at, 'triangle');
        note(790, 782, 0.19, 0.064, at + 0.009);
        note(1175, 1175, 0.27, 0.048, at + 0.045);
        break;
    }
  }, levels[id]);
});
function quiet() {
  var g = DS.G;
  return !g || !g.running || g.pause || g.hold || g.ending || g.mournOn || g.saveStale ||
    !g.save || !g.save.opt.sfx || document.hidden || (DS.cineBusy && DS.cineBusy());
}

DS.battleVoice = function (g, end) {
  if (!g) return;
  if (g.context.state !== 'running') { g.disconnect(); return; }
  voices.push({ g: g, end: end });
};
function hush() {
  while (voices.length) voices.pop().g.disconnect();
  scene = null;
}
document.addEventListener('visibilitychange', function () { if (document.hidden) hush(); });
var frame = DS.fieldFrame;
DS.fieldFrame = function () {
  var r = frame && frame.apply(this, arguments);
  if (voices.length) {
    if (quiet() || scene !== DS.G.sim) hush();
    else while (voices.length && voices[0].g.context.currentTime >= voices[0].end) voices.shift();
  }
  if (!voices.length) scene = null;
  return r;
};


var turns = [1, 0.95, 1.025, 0.97, 1.045], handle = V.handle, one = V.handle1, sfx = V.sfx;
V.handle = function () {
  var s = this.sim, g = DS.G;
  if (!g || this !== g.view || !s || s !== g.sim || s.expRound || (s.mode !== 'zone' && s.mode !== 'scn')) return handle.apply(this, arguments);
  var m = this.strikeMix = {}, r;
  try { r = handle.apply(this, arguments); } finally { this.strikeMix = null; }
  if (m.warn) this.strikeAfter = this.time + 0.22;
  var b = m.best;
  if (b && !(this.time < this.strikeAfter) && !quiet()) {
    if (s !== scene) { hush(); scene = s; }
    var i = this.strikeTurn || 0, at = contact(b.kind, this);
    this.strikeTurn = (i + 1) % turns.length;
    this.strikeAfter = this.time + at + (b.focus ? 0.085 : 0.125);
    sfx.call(this, 'strike' + b.id, { kind: b.kind, at: at, live: true, vol: b.focus ? 1 : 0.68, pitch: turns[i] * b.pitch });
    if (b.hf) sfx.call(this, b.hf, { live: true });      // 그 사람 평타의 제 소리 한 겹 (hitfx.js). 총과 활은 쏘는 때의 소리라 곧바로 난다. 멈추거나 화면을 가리면 함께 멎는다
  }
  return r;
};
function pick(v, m, id, pitch) {
  var a = m.atk, focus = a.id === v.sel || a.tid === v.sel;
  var rank = (focus ? 4 : 0) + (id === 'Crit' ? 3 : id === 'Guard' ? 2 : a.id === v.sel ? 1 : 0);
  if (!m.best || rank > m.best.rank) m.best = { id: id, rank: rank, focus: focus, kind: m.kind, pitch: pitch, hf: m.hf };
}
V.handle1 = function (e, s) {
  var m = this.strikeMix;
  if (m) {
    m.event = e;
    if (e.t === 'atk' || e.t === 'ctr') {
      var u = s.byId[e.id];
      m.atk = e; m.hf = null;
      m.kind = e.kind === 'bolt' ? 'Bolt' : e.kind === 'arrow' ? 'Arrow' : e.kind === 'thrust' ? 'Pike' :
        e.t === 'ctr' || (u && u.cls === 'cle') ? 'Fist' : 'Edge';
    } else if (e.t === 'skill') m.atk = null;
    else if (e.t === 'shd' && m.atk && e.id === m.atk.tid) {
      var target = s.byId[e.id];
      if (target && this.onScreen(target.x, target.y)) pick(this, m, 'Guard', 1);
    }
  }
  return one.apply(this, arguments);
};

V.sfx = function (id, arg) {
  var m = this.strikeMix, e = m && m.event;
  if (e) {
    if (id === 'warn' || id === 'warnBig' || id === 'phase' || id === 'shdBreak') m.warn = true;
    if (m.atk === e && (id === 'magic' || id === 'arrow' || id === 'slash' || id === 'punch')) return;
    if (m.atk && e.t === 'hit' && m.atk.id === e.by && m.atk.tid === e.id && e.type !== 'poison' && e.type !== 'burn' && (id === 'hit' || id === 'crit')) {
      pick(this, m, e.crit ? 'Crit' : m.kind, arg || 1);
      return;
    }
  }
  return sfx.apply(this, arguments);
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui) return;
var box, bar, chip, hp, face, cast, last, oldHp, hits = [], clock, prevWidth;
var css = document.createElement('style'), top = 'html body #app#app #s-game #top';
var q = top+' #boss.bm', small = top+':has(#boss.bm:not([hidden]))';
css.textContent = [
  q+'{grid-template-columns:minmax(0,1fr) auto;gap:0 4px;align-items:center;align-content:center;padding-block:0;min-height:44px}',
  q+' > b{grid-area:1/1/2/-1;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:15px}',
  q+' > em{display:none}',
  q+'.bmLong > b{font-size:12px;letter-spacing:-.6px}',
  q+' .bbar{grid-area:2/1/3/2;height:7px;border-radius:2px}',
  q+' .bbar u{position:relative;border-radius:2px;background:linear-gradient(#ff9980,#e34c42 45%,#b52a33 55%,#e4453b)}',
  q+' .bmChip{position:absolute;inset:0 auto 0 0;background:#ffdc92}',
  q+' .bmHp{grid-area:2/2/3/3;color:#fff0df;font:700 12px/12px var(--f-11);font-variant-numeric:tabular-nums;text-align:right;min-width:36px}',
  q+' .bct:not(:empty){grid-area:3/1/4/-1;display:flex;align-items:center;justify-content:space-between;gap:2px;color:#ffda89;font:700 12px/13px var(--f-11);overflow:hidden}',
  q+' .bmMove{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  q+' .bmTime{flex:none;color:#fff3ce;font-variant-numeric:tabular-nums}',
  q+' .cbar{grid-area:4/1/5/-1;height:2px;background:#1b0b0a}',
  q+' .cbar u{background:#ffd675}',
  q+':not(.bmTimed) .cbar{display:none}',
  q+' .bmFace{display:none;pointer-events:none}',
  '@media(orientation:portrait) and (min-width:380px){'+q+'{padding-right:94px}}',
  '@media(orientation:landscape) and (max-height:560px){',
  q+'{padding-right:110px}',
  q+'.fbon{padding-right:80px}',
  '}',
  '@media(orientation:landscape) and (max-height:560px) and (max-width:840px){',
  small+'{grid-template-columns:37% minmax(0,1fr) max(184px,28%)}',
  small+' #quest.retreat{display:flex;padding:0 4px;gap:0;clip-path:none;background:none}',
  small+' #quest.retreat .qm{display:none}',
  q+':not(.fbon){padding-right:58px}',
  '}',
  '@media(min-width:380px) and (orientation:portrait),(min-width:800px) and (min-height:561px){'+q+'.bmArt{padding-left:40px}'+q+' .bmFace:not(:empty){position:absolute;left:5px;top:50%;transform:translateY(-50%);display:grid;place-items:center;border-radius:6px;border:1px solid #a55d50;background:radial-gradient(#8c4137,#260f17);width:31px;height:31px}'+q+' .bmFace canvas{width:28px!important;height:28px!important}}'
].join('\n');
document.head.appendChild(css);
function add(root, tag, cls) {
  var el = document.createElement(tag);
  el.className = cls; root.appendChild(el); return el;
}
function mount() {
  box = document.getElementById('boss');
  box.classList.add('bm');
  bar = box.querySelector('.bbar'); cast = box.querySelector('.bct');
  chip = add(bar,'i','bmChip');
  bar.insertBefore(chip,bar.firstChild);
  hp = add(box,'span','bmHp');
  face = add(box,'span','bmFace'); face.setAttribute('aria-hidden','true');
}
function portrait(b) {
  face.textContent = '';
  var sp = b && DS.unitSprite && DS.unitSprite(b);
  if (sp && sp[0]) {
    face.innerHTML = DS.ui.sprTag(DS.ui.esc(sp[0]),DS.ui.esc(sp[1] || ''),1.5,true);
    DS.ui.hydrate(face);
  }
  box.classList.toggle('bmArt',!!face.firstChild);
  box.classList.toggle('bmLong',box.querySelector('b').textContent.length >= 9);
}

function showCast(bc) {
  if (!cast || !cast.firstChild || cast.firstElementChild) return;
  var timed = !!(bc && bc.tid), text = cast.textContent.replace(/^▶\s*/, '');
  var split = timed ? text.lastIndexOf(' ') : -1;
  cast.textContent = '';
  add(cast,'span','bmMove').textContent = split < 0 ? text : text.slice(0,split);
  if (split >= 0) add(cast,'span','bmTime').textContent = text.slice(split);
}
DS.bossMeter = function () {
  var G = DS.G, sim = G.sim;
  if (!G.bossId || !sim) { last = null; return; }
  if (!box) mount();
  var b = sim.byId[G.bossId], t = sim.t;
  var pct = b && !b.dead && b.mhp > 0 ? Math.max(0,Math.min(100,b.hp / b.mhp * 100)) : 0;
  var fresh = last !== b || t < clock;
  if (fresh) portrait(b);

  if (fresh || pct > oldHp || (DS.calmFx && DS.calmFx()) || (DS.fxLite && DS.fxLite())) {
    hits.length = 0;
  } else if (pct < oldHp) {
    hits.push({ hp:oldHp, t:t });
  }
  while (hits.length && t - hits[0].t >= 0.6) hits.shift();
  var w = pct;
  for (var i = 0; i < hits.length; i++) {
    var h = hits[i], f = Math.min(1,(h.t + 0.6 - t) / 0.4);
    w = Math.max(w,pct + (h.hp - pct) * f);
  }
  if (prevWidth !== w) { chip.style.width = w.toFixed(2) + '%'; prevWidth = w; }
  var value = (pct > 0 ? Math.max(1,Math.round(pct)) : 0) + '%';
  if (hp.textContent !== value) hp.textContent = value;
  box.classList.toggle('bmTimed',!!(G.bcast && G.bcast.tid));
  showCast(G.bcast);
  last = b; oldHp = pct; clock = t;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.showResult) return;
function landscape(s) {
  var cv = document.createElement('canvas'), g = cv.getContext('2d');
  if (!g || typeof Path2D === 'undefined') return;
  cv.width = 640; cv.height = 288; cv.className = 'victory-art'; cv.setAttribute('aria-hidden','true');
  g.scale(2,2);
  function path(d, col, edge, w) {
    var p = new Path2D(d);
    if (col) { g.fillStyle = col; g.fill(p); }
    if (edge) { g.lineWidth = w || 1; g.strokeStyle = edge; g.stroke(p); }
  }
  function grad(l, colors) {
    colors.forEach(function (c,i) { l.addColorStop(i/(colors.length-1), c); });
    return l;
  }
  function rect(col,x,y,w,h) { g.fillStyle=col; g.fillRect(x,y,w,h); }
  function disc(col,x,y,r) { g.fillStyle=col; g.beginPath(); g.arc(x,y,r,0,2*Math.PI); g.fill(); }
  var sea = s.zone === 'coast' || s.zone === 'isle', cold = s.theme === 'snow',
      dark = s.theme === 'nether' || s.zone === 'mire' || s.zone === 'spire',
      fire = s.layout === 'volcano' || s.zone === 'desert' || s.theme === 'desert';
  var sky = cold ? ['#12284b','#73b2d6','#f6fcff'] : dark ? ['#101730','#62457e','#f9bbac'] :
    sea ? ['#0f304b','#359ca6','#fff2bd'] : fire ? ['#431c3a','#d2503c','#ffca6a'] : ['#27345a','#bf6671','#ffdb91'];
  var ink = '#15182a', gold = grad(g.createLinearGradient(0,0,0,140),['#fff3c1','#ce9743','#fff8b8','#925031','#ffd694']);
  rect(grad(g.createLinearGradient(0,0,0,74),sky),0,0,320,144);
  disc(grad(g.createRadialGradient(56,55,9,56,55,60),['#ffedaeae','#ffc3864a','#ffa34700']),56,55,60);
  disc(cold || dark ? '#fdffff' : '#fff1b5',56,55,14);
  path('M0 29l26 4 19 1-10 2H0M36 50l21-1 10-3 26-1 3 6M12 56l18-3 18 2 27 1M233 37l25-6 28 2-20 3M272 22l34-3 14-5v10', '#ffdfba65');
  path('M13 27q4-1 6 2 1-4 6-5-4 2-5 7m9-12q3 0 4 2 1-3 4-4-3 2-4 6m-4 10q3 0 4 1 1-2 4-3-3 2-4 5', ink);
  path('M0 45l10 7 9-1 39 19 22-9 40 16H226l19-32 9 7 16-17 10 13 10-4 12 10 18-20V139H0Z', '#5a39587d');
  if (cold) path('M256 49l14-14 10 13-8-4-2 5-3-7ZM305 53l15-19v15l-4-3-3 4-1-3Z','#fbf9eea1');
  if (s.layout === 'volcano') {
    path('M0 74L14 63 25 37H39L60 66 74 88Z','#422138');
    path('M24 37H39L49 53 38 44 32 53 27 40 16 59M18 26l4 3-3-1M34 31l4-8-2 9M26 22l-2-4 3 2','#ffae55');
  }
  if (dark || cold) {
    for (var k=1;k<38;k++) disc('#fffae8b5',(k*89)%320,(k*k*23)%53,k%3*.28+.32);
    path('M31 13l13 8-4-4Z M254 21l9 6-4-4Z','#fff4bc');
  }
  path('M0 75l20-13 27 11 11 1 17 5 17-13 164 11 31-7 21-10 12 4V144H0Z', '#2b2843af');

  if (sea) {
    rect('#28617a',0,79,320,45);
    path('M22 81H73L58 83H34M44 85H84L61 87M19 90H70L41 91M264 83H295L269 85','#ffedbcaa');
    path('M8 85l29 1-5 5H13ZM22 85V48h1v37M22 49l11 2-11 3',ink);
    path('M20 55L7 80l13 2ZM25 56v26l12-4Z','#ffe9ba');
  } else {
    path('M0 82l57-5 38 18 145-3 50-13 30-1v66H0Z','#342640b8');
    if (s.zone === 'windy' || s.id === 1) {
      path('M13 88l4-29-4 1 10-10 10 10-4-1 4 29M23 55L5 44l4-5 14 15 10-17 5 4-14 14 17 10-4 5-14-14-10 17-5-3Z',ink);
      rect('#ffcb71',21,67,3,5);
    } else if (s.layout !== 'volcano') path('M0 61L14 39l7 17 9-4 15 13 8-4 30 29H0Z','#322c45');
  }
  function tower(x,y,k) {
    g.save(); g.translate(x,y); g.scale(k,k);
    path('M-7 54V19l-2-2v-3h2L0-5l7 19h2v3l-2 2v35ZM-1-5v-9h1v9',ink);
    path('M0-13q6-3 16 1l-5 1 3 3Q5-10 0-8','#961f2f');
    path('M-7 14L0-5l-3 19M-7 19h4v24l-4 2','#b85a59');
    for (var i=-1;i<2;i++) rect('#ffd785',i*4-1,22,1.8,5);
    g.restore();
  }
  tower(269,58,.75); tower(302,50,.8); tower(285,37,1.1);
  for (var i=0;i<10;i++) rect(ink,261+i*5,76,3,6);
  rect(ink,261,80,48,13);
  path('M0 77l14 5 24 2 19 9 14-2 32 16 126-11 28-8 9-5 36 2 18-13v72H0Z',ink);
  for (i=0;i<15;i++) {
    var x=i*6, y=88+x*.27, h=(12+(i*17)%18)*(sea ? .39 : .9);
    g.save(); g.translate(x,y); g.scale(h/24,h/24);
    path('M0-24L-4-14l2-1-4 7 3-1-5 8h16L3-9l3 1-4-7 2 1Z',ink);
    g.restore();
  }
  rect(grad(g.createLinearGradient(0,86,0,144),['#0c111d00','#0c111d','#160d15']),0,83,320,61);

  path('M78 0H242L226 102 160 137 94 102Z','#1108169c');
  path('M82 0H238L222 100 160 132 98 100Z',grad(g.createLinearGradient(82,0,238,0),
    ['#542035','#a6383c','#50112a','#3a1122','#651532','#9c2939','#4e1225']),gold,2);
  path('M87 0H233L218 97 160 127 102 97Z',null,'#edb36d',.8);
  path('M89 0L102 97 113 103 110 0M231 0L218 97 207 103 210 0','#2a0b1a60');
  for (i=0;i<2;i++) {
    g.save();
    if (i) { g.translate(320,0); g.scale(-1,1); }
    path('M79 46Q77 83 119 101',null,gold,1.5);
    for (var j=0;j<6;j++) {
      g.save();
      var t = .1+j*.155;
      g.translate(79-4*t+44*t*t,46+74*t-19*t*t); g.rotate(-1.18+t*.8);
      path('M0 0Q3-8 14-14Q13-4 0 0M0 0Q-4-9-17-13Q-15-3 0 0','#a46931');
      path('M0 0Q3-8 14-14M0 0Q-4-9-17-13','#ffdd8e');
      g.restore();
    }
    path('M79 50l-4-8 4-12 4 12Z',gold);
    g.restore();
  }

  for (i=0;i<2;i++) {
    x= i ? 224 : 96; y=i ? 21 : 83;
    path('M'+x+' '+(y-7)+'l1 6 4 1-4 1-1 6-1-6-4-1 4-1Z','#fff2b3');
  }
  return cv;
}

var css = [
  '.rhead{position:relative;isolation:isolate;justify-self:stretch;min-width:0;margin:0 -7px;gap:0;padding:6px 4px 8px;background:#191328;border-radius:7px;border:1px solid #b08754;box-shadow:0 2px 7px #0009}',
  '.rhead>.laurel{display:none}',
  '.rhead>.victory-art{position:absolute;z-index:0;inset:0;width:100%;height:100%;border-radius:inherit;pointer-events:none}',
  '.rhead .rn{position:relative;z-index:1;min-width:0;margin:3px 0 0}',
  '.rhead .rn>span{background:linear-gradient(90deg,#33182500,#130f1cde 15%,#130f1cde 85%,#33182500);box-shadow:none;color:#ffe4b1;word-break:keep-all;padding:4px 19px;font-size:13px}',
  '.rhead h2{font-size:min(39px,calc(var(--vw,1vw)*11));margin-top:0;filter:drop-shadow(0 2px 2px #160511)}',
  '.strl{margin:0;gap:4px 8px}',
  '.strl .strt{padding:2px 8px;background:#100d16b8;border:1px solid #ad834756;border-radius:12px;color:#e7d5b4}',
  '.rbody>.sec-h{margin:3px 0 0}',
  '.rbody>.rw{display:flex;flex-wrap:wrap;justify-content:center;align-items:start;gap:8px 4px;margin:0 0 4px}',
  '.rw .slot{min-width:0;flex:0 0 calc(25% - 3px);max-width:88px}',
  '.rw .slot .q{font-size:12px;white-space:nowrap;min-width:28px;text-align:center;padding:2px 4px}',
  '.rw .slot small{line-height:1.3;font-size:12px;overflow-wrap:anywhere}',
  '.rw .slot:not(.gr4):not(.gr5) small{color:#eadfcd}',
  '.rw .slot:has(.q) small{margin-top:7px}',
  '.rw .slot:first-child .q{color:#ffdb87}',
  '.rw .slot:first-child .box{--gc:#ecc360;--gd:#915c24}',
  '.rw .slot:first-child .q.long{font-size:10px;padding-inline:2px}'
];

var glint = '@keyframes laurelsGlint{0%,100%{opacity:0;transform:scale(.2) rotate(-30deg)}40%{opacity:1;transform:scale(1) rotate(0)}}' +
  '@media(prefers-reduced-motion:no-preference){html:not(.calm) .result.laurels.sparkle .rw .slot::after{content:"";position:absolute;pointer-events:none;top:-4px;left:calc(50% + 13px);width:17px;height:19px;' +
  'background:linear-gradient(#ffdb7d,#fff,#ffe1a0);clip-path:polygon(50% 0,61% 37%,100% 50%,61% 63%,50% 100%,39% 63%,0 50%,39% 37%);opacity:0;animation:laurelsGlint .48s ease-out calc(.7s + var(--i,0)*.09s)}}';

var toast = 'html body #app#app:has(.ov.res26:not(.ghost) .result.laurels) #s-game > #toast.over{top:max(4px,var(--up-t,env(safe-area-inset-top,0px)))!important;padding:5px 16px}';
var styled;
function decorate(box,s) {
  var head = box.querySelector('.rhead'), art = landscape(s);
  if (!head || !art) return;
  if (!styled) {
    var sheet = document.createElement('style');
    sheet.textContent = css.map(function (rule) { return 'html body #app#app#app .result.r26.laurels ' + rule; }).join('') + glint + toast;
    document.head.appendChild(sheet);
    styled = true;
  }
  box.classList.add('laurels');
  head.insertBefore(art,head.firstChild);
  if (!DS.fxFreeze && !DS.fxLite() && !DS.calmFx() && !(DS.G.view && DS.G.view.lowFx)) box.classList.add('sparkle');
  var q = box.querySelector('.rw .slot:first-child .q');
  if (q && q.textContent.length > 7) q.classList.add('long');
}
var show = DS.showResult;
DS.showResult = function (s,out,cb) {
  var r = show.apply(this,arguments);
  if (!s || s.pit || s.stand || DS.ART === 'pixel') return r;
  try {
    var boxes = document.querySelectorAll('.ov.res26:not(.ghost) .result.rsplit'), box = boxes[boxes.length - 1];
    if (box && box.classList.contains('r3s') && !box.classList.contains('laurels')) decorate(box,s);
  } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View || !DS.ui) return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
var dx = [0,1,0,-1], dy = [-1,0,1,0], dirs = ['위','오른쪽','아래','왼쪽'];
var btn, info, shown, pressed, send, groupPlan, hand, ignoreClick;

function available(s,u) {
  if (!s || s !== G.sim || s.result || s.expRound || (s.mode !== 'zone' && s.mode !== 'scn')) return false;
  if (!u || u.veil || u !== s.byId[G.sel] || u.dead || u.side !== 'ally' || u.role !== 'cmd' || u.casting) return false;
  if (G.hold || G.ending || G.aim || G.itemsOpen || (DS.Joy && (DS.Joy.live || DS.Joy.steer))) return false;
  if ((s.tri && s.tri.run) || (DS.trioUI && DS.trioUI.aim)) return false;
  return !(u.order && (u.order.t === 'skill' || u.order.t === 'item' || u.order.t === 'call')) &&
    s.dz && s.dz.ally && s.dz.ally[u.y*s.w+u.x];
}
function exitAt(s,x,y) {
  if (s.mode !== 'zone' || !G.zone) return false;
  var ps = G.zone.pois || [];
  for (var i=0;i<ps.length;i++) if (ps[i].t === 'exit') {
    var a = ps[i].tiles;
    for (var k=0;k<a.length;k++) if (a[k][0] === x && a[k][1] === y) return true;
  }
  return false;
}


function opening(s,u,p) {
  var fx = u.fx || {}, range = s.reachAt(u,p.x,p.y), min = u.rng[0];
  var target = u.order && u.order.t === 'attack' && u.order.tid;
  var alone = true, mates = 0, i, v, d, hit, first, chain, ally, help, aim;
  p.risk = 0; p.dist = Infinity; p.rank = 0; p.reason = '';
  for (i=0;i<s.units.length;i++) {
    v = s.units[i];
    if (v === u || v.dead || v.veil) continue;
    d = DS.fpTile(p.x,p.y,v);
    if (v.side === 'enemy') {
      p.dist = Math.min(p.dist,d);
      if (v.rng && d <= s.reach(v)) p.risk++;
      if (!v.aggro || d > range || d < min) continue;
      if (v.id === target) aim = v;
      if (fx.stackHit && u._sk && u._sk.id === v.id) chain = v;
      if (!first && fx.firstHit && (!u._fh || !u._fh[v.id])) first = v;
      if (!hit || d < DS.fpTile(p.x,p.y,hit)) hit = v;
    } else if (v.side === u.side && v.role === 'cmd') {
      mates++;
      if (d <= 2) alone = false;

      if ((fx.cover && d === 1) || (fx.guardAlly && d <= 2 && u.hp > u.mhp/2)) {
        if (!ally || v.hp/v.mhp < ally.hp/ally.mhp) ally = v;
      }
      if (v.hp < v.mhp && !s.dz.ally[v.y*s.w+v.x] && (!help || v.hp/v.mhp < help.hp/help.mhp)) {
        var moves = u.skills || [];
        for (var k=0;k<moves.length;k++) {
          var sk = DS.SKILLS[moves[k]];
          if (sk && sk.tg === 'ally' && sk.rng && d >= sk.rng[0] && d <= sk.rng[1] &&
              (sk.eff[0].t === 'heal' || (sk.eff[0].s === 'shd' && !v.buffs.shd))) { help = v; break; }
        }
      }
    }
  }

  if (aim) { p.rank = 6; p.reason = '조준 유지'; p.focus = aim.id; }
  else if (ally) { p.rank = 5; p.reason = fx.cover ? '곁 지키기' : '대신 받기'; p.friend = ally.id; }
  else if (fx.lone && mates && alone) { p.rank = 5; p.reason = '홀로 서기'; }
  else if (help) { p.rank = 4; p.reason = '지원 거리'; p.friend = help.id; }
  else if (!target && (chain || first)) {
    p.rank = 3; p.reason = chain ? '이어 치기' : '첫 타격'; p.focus = (chain || first).id;
  } else if (!target && hit && range > 1) { p.rank = 2; p.reason = '사거리 유지'; }
  return p;
}
function better(a,b) {
  if (a.cost !== b.cost) return a.cost < b.cost;
  if (a.risk !== b.risk) return a.risk < b.risk;
  if (a.rank !== b.rank) return a.rank > b.rank;
  return a.dist > b.dist;
}

function plan(s,u) {
  if (!available(s,u) || (u.order && u.order.evade)) return null;
  return routes(s,u);
}
function routes(s,u,all) {
  var start = u.y*s.w+u.x, q = [{j:start,path:[],cost:0}], costs = {}, best = null;
  var i, d, n, j, x, y, c;
  costs[start] = 0;
  for (i=0;i<q.length;i++) {
    n = q[i];
    if (n.path.length >= 4 || (best && n.path.length >= best.path.length)) break;
    for (d=0;d<4;d++) {
      x = n.j%s.w+dx[d]; y = Math.floor(n.j/s.w)+dy[d]; j = y*s.w+x;
      if (!s.pass(u.mt,x,y) || s.occ[j] || exitAt(s,x,y)) continue;
      c = n.cost+s.stepCost(u,j);
      if (u.leash) {
        var l=u.leash, dist=Math.abs(x-l.x)+Math.abs(y-l.y);
        if(dist>l.r && dist>Math.abs(n.j%s.w-l.x)+Math.abs(Math.floor(n.j/s.w)-l.y)) continue;
      }
      if (costs[j] <= c) continue;
      costs[j] = c;
      if (s.dz.ally[j]) q.push({j:j,path:n.path.concat(j),cost:c});
      else if (!best || c <= best.cost) {
        var p = opening(s,u,{s:s,u:u,start:start,x:x,y:y,path:n.path.concat(j),cost:c});
        if (all) all.push(p);
        if (!best || better(p,best)) best = p;
      }
    }
  }
  return best;
}
DS.sidePlan = plan;


function candidates(s,u) {
  var all=[], best=routes(s,u,all);
  if(!best)return [];
  return all.filter(function(p){
    return p.path.length===best.path.length && p.cost===best.cost && p.risk===best.risk &&
      (!best.focus || p.focus===best.focus) &&
      !p.path.some(function(j){return s.kind[j]==='lava' && s.burns(u);});
  });
}
function promised(s,u) {
  return u.rsv || u.rsvU || u.casting || u.leash || u.arena || u.dead || u.veil ||
    (s.watch && s.watch.pick && s.watch.pick.id===u.id) || (s.rear && s.rear.line[u.id]);
}
function crosses(list,p) {
  for(var i=0;i<list.length;i++)for(var j=0;j<p.path.length;j++)
    if(list[i].path.indexOf(p.path[j])>=0)return true;
  return false;
}


function formation(s,team,list,boss) {
  var score=0;
  for(var i=0;i<list.length;i++){
    var p=list[i],u=p.u,fx=u.fx||{},near=99,weak=99;
    for(var j=0;j<team.length;j++){
      var v=team[j];
      if(v===u || v.veil)continue;
      var q=v;
      for(var k=0;k<list.length;k++)if(list[k].u===v){q=list[k];break;}
      if(s.dz.ally[q.y*s.w+q.x])continue;
      var gap=Math.abs(p.x-q.x)+Math.abs(p.y-q.y);
      near=Math.min(near,gap);
      if(v.hp<v.mhp)weak=Math.min(weak,gap);
    }
    if((fx.cover && near===1) || (fx.guardAlly && near<=2 && u.hp>u.mhp/2) || (fx.lone && near>2))score+=40;
    if(weak<99 && (u.skills||[]).some(function(id){
      var a=DS.SKILLS[id];
      return a && a.tg==='ally' && a.rng && a.rng[0]<=weak && weak<=a.rng[1] && a.eff[0].t==='heal';
    }))score+=25;
    var d=DS.fpTile(p.x,p.y,boss), reach=s.reachAt(u,p.x,p.y);
    if(d>=u.rng[0] && d<=reach)score+=12;

    score-=Math.min(8,Math.abs(d-reach));
    if(p.focus)score+=4;
  }
  return score;
}
function together(s,u) {
  if(!s || !s.duet || s.mode!=='scn' || !s.tele.length || !available(s,u) || promised(s,u) ||
     u.order && u.order.t!=='attack')return null;
  var team=s.cmds(), warning=null, mates;
  s.tele.forEach(function(t){
    if(t.u.side!=='enemy' || t.u.dead || !(t.t>0) || warning && t.t>=warning.t || !covers(t.tiles,u.x,u.y))return;
    var free=team.filter(function(v){
      return v!==u && !promised(s,v) && !v.order && !v.evadeAim && !(v.holdT>s.t) &&
        covers(t.tiles,v.x,v.y) && s.dz.ally[v.y*s.w+v.x];
    });
    if(free.length){warning=t;mates=free;}
  });
  if(!warning)return null;
  var options=[u].concat(mates).map(function(v){return candidates(s,v);});
  var list=[],pick=null,best=-Infinity;
  function tryNext(i){
    if(i===options.length){
      if(list.length<2 || pick && list.length<pick.length)return;
      var score=formation(s,team,list,warning.u);
      if(!pick || list.length>pick.length || score>best){pick=list.slice();best=score;}
      return;
    }
    for(var j=0;j<options[i].length;j++){
      var p=options[i][j];
      if(crosses(list,p))continue;
      list.push(p);tryNext(i+1);list.pop();
    }
    if(i>0)tryNext(i+1);
  }
  tryNext(0);
  return pick && {moves:pick,cast:warning};
}
DS.sideGroup=together;

function same(a,b) {
  return a && b && a.s === b.s && a.u === b.u && a.start === b.start && a.focus === b.focus && a.friend === b.friend && a.reason === b.reason && a.path.join() === b.path.join();
}
function sameGroup(a,b){
  return a && b && a.cast===b.cast && a.moves.length===b.moves.length &&
    a.moves.every(function(p,i){return same(p,b.moves[i]);});
}
function wording(){
  var p=shown;
  if(!p)return;
  var count=groupPlan && groupPlan.moves.length, drag=hand && hand.drag;
  var d=[-p.s.w,1,p.s.w,-1].indexOf(p.path[0]-p.start);
  var call=count===3?'셋이':'둘이';
  btn.style.setProperty('--dir',((drag?0:90*d)-45)+'deg');
  btn.querySelector('b').textContent=drag?(hand.ready?call+' 비키기':'취소'):'비키기';
  btn.querySelector('small').textContent=drag?'':p.path.length+'칸';
  btn.lastChild.textContent=drag?(hand.ready?'놓으면 이동':'손을 떼면 취소'):count?(p.reason?p.reason+' · ↑ '+call:'↑ 밀면 '+call+' 함께'):p.reason;
  btn.classList.toggle('with-plan',!!btn.lastChild.textContent);
  btn.classList.toggle('together',!!count);
  btn.classList.toggle('calling',!!drag);
  var dest=p.s.byId[p.focus || p.friend];
  btn.setAttribute('aria-label',dirs[d]+'부터 '+p.path.length+'칸 비키기'+(p.reason?', '+(dest?dest.name+' ':'')+p.reason:'')+
    (count?', 위로 밀면 '+call+' 함께 비키기':''));
}

function markTeam(ready){
  hand.plan.moves.forEach(function(p,i){
    var chip=G.chipEls[p.u.id];
    if(!chip)return;
    if(ready)chip.el.style.setProperty('--step-ink',colors[i]);
    else chip.el.style.removeProperty('--step-ink');
    chip.el.classList.toggle('step-preview',ready);
  });
}
function changedRoute(){
  if(hand && hand.ready && G.view && shown && G.sim===shown.s && !G.ending)
    G.view.float(shown.u.x,shown.u.y,'길이 바뀌었어요','#ffe2a3',{life:1,dy:-8});
  endHand();
}
function endHand(){
  if(!hand)return;
  markTeam(false);
  hand=null;pressed=null;ignoreClick=true;
  wording();
}
function steer(e){
  if(!hand || hand.id!==e.pointerId)return;
  var rise=hand.y-e.clientY, side=Math.abs(hand.x-e.clientX);
  if(!hand.drag && Math.max(Math.abs(rise),side)<12)return;
  var ready=rise>=25 && rise>=side*.8;
  if(hand.drag && hand.ready===ready)return;
  hand.drag=true;
  hand.ready=ready;
  markTeam(ready);
  wording();
}
function startHand(e){
  if(!e.isPrimary || e.button!==0)return;
  ignoreClick=false;pressed=shown;
  if(!groupPlan)return;
  hand={id:e.pointerId,x:e.clientX,y:e.clientY,plan:groupPlan};
  btn.setPointerCapture(e.pointerId);
}
function release(e){
  if(!hand || hand.id!==e.pointerId)return;
  steer(e);
  if(!hand.drag){hand=null;return;}
  var h=hand, v=G.view;
  if(!h.ready || !shown || !sameGroup(h.plan,together(G.sim,shown.u))){changedRoute();return;}
  endHand();
  var moves=h.plan.moves;
  G.goal=G.guideExit=G.pendPoi=null;
  moves.forEach(function(p){p.order=command(p);send(p.u,p.order);});
  v.mark=v.stepWord=null;
  v.sideCall={cast:h.plan.cast.id,moves:moves};
  if(DS.reelStep)DS.reelStep(G.sim,moves[0].u,h.plan.cast.id);
  clear();
}
function command(p){
  var o={t:'move',x:p.x,y:p.y,path:p.path.slice(),evade:true};
  if(p.focus)o.followHit=p.focus;
  return o;
}
function clear() {
  shown=groupPlan=null;
  endHand();
  if (btn && !btn.hidden) { btn.hidden = true; info.classList.remove('step-now'); }
}
function choose(e) {
  e.stopPropagation();
  if(ignoreClick && e.detail){ignoreClick=false;return;}
  var p = shown, old = pressed;
  pressed = null;
  if (!p || (old && !same(old,p)) || !same(p,plan(G.sim,p.u))) { clear(); return; }
  G.goal = G.guideExit = G.pendPoi = null;
  send(p.u,command(p));
  if(DS.reelStep)DS.reelStep(G.sim,p.u);
  if (G.view) {
    G.view.mark = null;
    G.view.stepWord = p.focus || p.friend ? {u:p.u, x:p.x, y:p.y, until:p.s.t+8, foe:p.focus, mate:p.friend} : null;
  }
  clear();
}
function init() {
  info = document.getElementById('info');
  btn = document.createElement('button'); btn.id = 'sideStep'; btn.type = 'button'; btn.hidden = true;
  btn.innerHTML = '<i></i><b>비키기</b><small></small><em></em>';
  info.insertBefore(btn,document.getElementById('infoFx'));
  btn.addEventListener('pointerdown',startHand);
  btn.addEventListener('pointermove',steer);
  btn.addEventListener('pointerup',release);
  ['pointercancel','lostpointercapture'].forEach(function(type){
    btn.addEventListener(type,function(e){if(hand && e.pointerId===hand.id)endHand();});
  });
  window.addEventListener('blur',endHand);
  window.addEventListener('resize',endHand);
  document.addEventListener('visibilitychange',endHand);
  btn.addEventListener('click',choose);
  var css = document.createElement('style'), a = 'html body #app#app#app #s-game #bot.dock #info.step-now';
  css.textContent =
    a+'{overflow:visible}'+a+' #infoText{display:none}'+
    a+' #sideStep{position:relative;z-index:5;grid-area:1/2/3/3;flex:1 1 0;min-width:0;height:44px;margin:calc(var(--dk-info,24px) - 46px) 0 0;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 3px;white-space:nowrap;touch-action:manipulation;color:#f2fff6;background:linear-gradient(#226459,#123935 52%,#102924);border:1px solid #a1ffe2;border-radius:11px;box-shadow:0 0 0 2px #091917,0 3px 7px #060b12aa,inset 0 0 0 2px #77ffe533;font:inherit;text-shadow:0 1px 2px #00191e}'+
    a+' #sideStep b{font-size:14px}'+a+' #sideStep small{color:#aeffdc;font-size:12px}'+
    a+' #sideStep i{width:9px;height:9px;box-sizing:border-box;transform:rotate(var(--dir));border:solid #99ffda;border-width:3px 3px 0 0}'+
    a+' #sideStep em{display:none}'+
    a+' #sideStep.with-plan{display:grid;grid-template-columns:10px auto auto;grid-template-rows:19px 16px;align-content:center;gap:0 5px}'+
    a+' #sideStep.with-plan em{display:block;grid-column:1/-1;font:600 12px/16px var(--f-ui);color:#ffe1a4}'+
    a+' #sideStep.together{touch-action:none;border-color:#fbd581;background:linear-gradient(165deg,#23565b,#173239 60%,#102630)}'+
    a+' #sideStep.calling{background:linear-gradient(#83532e,#543222);border-color:#ffdfa7}'+
    '#app #s-game #chips .step-preview{outline:2px solid var(--step-ink);outline-offset:-2px}'+
    a+' #sideStep.calling small{display:none}'+
    a+' #sideStep:active{filter:brightness(1.35)}'+
    '@media(max-width:350px){'+a+' #sideStep{gap:4px}'+a+' #sideStep b{font-size:13px}}';
  document.head.appendChild(css);
}
DS.sideHud = function (u,danger,order) {
  var s = G.sim, p = danger && plan(s,u);
  if (!p) { clear(); return; }
  var squad=together(s,u);
  if(same(shown,p) && (sameGroup(groupPlan,squad) || !squad&&!groupPlan))return;
  if(!btn)init();
  if(hand && !sameGroup(hand.plan,squad))changedRoute();
  send=order;shown=p;groupPlan=squad;
  wording();
  info.classList.add('step-now'); btn.hidden = false;
};


var one = V.handle1;
function covers(a,x,y) {
  for (var i=0;i<a.length;i++) if (a[i][0] === x && a[i][1] === y) return true;
  return false;
}
function follow(v,s) {
  return v === G.view && s && s === G.sim && (s.mode === 'zone' || s.mode === 'scn') && !s.expRound &&
    !G.ending && !v.lowFx && !v.lite && !v.calmN && !DS.fxFreeze && DS.ART !== 'pixel';
}

function stepWord(view,e,s) {
  var a = view.stepWord;
  if (view !== G.view || s !== G.sim || s.byId[a.u.id] !== a.u || s.t > a.until || s.result || a.u.dead) {
    view.stepWord = null; return;
  }
  if (e.id !== a.u.id) return;
  if (e.t === 'arrive') { a.here = a.u.x === a.x && a.u.y === a.y; a.until = s.t+5; return; }
  if (!a.here) return;
  if (e.t === 'move') { view.stepWord = null; return; }
  var line;
  if (a.foe && e.t === 'atk') {
    view.stepWord = null;
    if (e.tid !== a.foe) return;
    line = a.u.cls === 'mar' ? '악! 옆으로도 때린다!' :
      a.u.cls === 'arc' ? '난 비켰지. 넌?' : a.u.cls === 'cav' ? '말도 널 기억해.' :
      a.u.cls === 'mag' ? '계산대로야. 거의.' : '아까 하던 얘기 마저.';
  } else if (a.mate && e.t === 'gearfx' && e.tid === a.mate && (e.k === 'cover' || e.k === 'guardAlly')) {
    view.stepWord = null;
    line = a.u.cls === 'mar' ? '악! 내 뒤로 붙는다!' :
      e.k === 'cover' ? '둘이 입어도 맞네.' : '반은 아니고, 조금만.';
  }
  if (line && DS.bark && !G.ending && !(view.barks && view.barks.length)) DS.bark(a.u,'skill',true,line);
}


var replies={
  inf:'다 나왔지? 방패 내린다.',cav:'말이 나보다 먼저 알더라.',fly:'위에서 보니 딱 한 칸 남더라.',
  mar:'악! 인원 이상 무!',pike:'창 끝에 옷 걸린 사람?',arc:'휴, 화살 세느라 못 볼 뻔했네.',
  cle:'다들 무릎은 괜찮아?',mon:'넘어진 사람 없지?',mag:'저게 내 주문이었으면 좋겠다.',sha:'방금 내 그림자 밟은 사람?'
};
function checkCall(v,e,s){
  var c=v.sideCall;
  if(v!==G.view || s!==G.sim || s.result || G.ending){v.sideCall=null;return;}
  if(e.t==='move'){
    c.moves.forEach(function(p){
      if(e.id===p.u.id && e.x===p.x && e.y===p.y && p.u.order===p.order)p.reached=true;
    });
  }
  if(e.t!=='castEnd' || e.tid!==c.cast)return;
  v.sideCall=null;
  if(e.cancel || !c.moves.every(function(p){
    var u=p.u;
    return p.reached && !u.dead && !u.veil && s.byId[u.id]===u && !(u.order && u.order!==p.order) &&
      u.x===p.x && u.y===p.y && !s.dz.ally[u.y*s.w+u.x];
  }))return;
  var lead=c.moves[0].u;
  if(follow(v,s))v.stepRing={at:s.t,moves:c.moves};
  if(DS.bark && !(v.barks && v.barks.length))DS.bark(lead,'skill',true,(DS.reelReply && DS.reelReply(s,e.tid)) || replies[lead.cls] || '다들 나왔지?');
}
V.handle1 = function (e,s) {
  if (this.stepWord && s) stepWord(this,e,s);
  if ((e.t === 'castEnd' || (e.t === 'move' && e.id === G.sel)) && follow(this,s)) {
    var v = this.vu[G.sel], u = v && v.u, t, p;
    if (u && !u.dead && u.side === 'ally' && u.role === 'cmd') {
      if (e.t === 'move') {
        for (var id in this.tele) {
          t = this.tele[id];
          if (t.side === 'enemy' && covers(t.tiles,v.tx,v.ty) && !covers(t.tiles,e.x,e.y))
            t.leftBy = {u:u,at:s.t,dx:e.x-v.tx,dy:e.y-v.ty};
        }
      } else if (!e.cancel) {
        t = this.tele[e.tid]; p = t && t.leftBy;
        if (p && p.u === u && s.t-p.at <= 0.6 && !covers(t.tiles,u.x,u.y) &&
            !s.dz.ally[u.y*s.w+u.x] && !(this.windUntil > s.t) && this.onScreen(u.x,u.y)) {
          this.windUntil = s.t+2.5;
          this.slipWind = {at:s.t,x:u.x*16+8,y:u.y*16+12,a:Math.atan2(p.dy,p.dx)};
          this.float(u.x,u.y,'아슬아슬!', '#acffe5',{life:0.66,dy:-7});
        }
      }
    }
  }

  var result=one.apply(this,arguments);
  if(this.sideCall && s)checkCall(this,e,s);
  return result;
};
function wind(v,g) {
  var p = v.slipWind, s = v.sim;
  if (!p) return;
  var f = (s.t-p.at)/0.62;
  if (f < 0 || f >= 1 || !follow(v,s)) { v.slipWind = null; return; }
  g.save(); g.translate(p.x,p.y); g.rotate(p.a);
  g.globalAlpha *= (1-f)*(1-f);
  for (var d=-1;d<=1;d+=2) {
    g.beginPath(); g.moveTo(-14+15*f,d*1.5);
    g.quadraticCurveTo(-8+10*f,d*(7+4*f),5+6*f,d*(4+3*f));
    g.quadraticCurveTo(-6+10*f,d*(9+4*f),-14+15*f,d*1.5);
    g.fillStyle = d > 0 ? '#8affdf' : '#f1ffdb'; g.fill();
  }
  g.restore();
}


var colors=['#8fffda','#ffdf83','#a8dbff'];
function ring(view,g,s){
  var r=view.stepRing;
  if(!r)return;
  var f=(s.t-r.at)/.68;
  if(f>=1 || f<0 || !follow(view,s)){view.stepRing=null;return;}
  g.save();g.globalAlpha*=1-f;g.lineWidth=1.25;
  r.moves.forEach(function(p,i){
    g.beginPath();g.strokeStyle=colors[i];g.arc(p.x*16+8,p.y*16+8,6+10*f,0,Math.PI*2);g.stroke();
  });
  g.restore();
}

function trails(g,moves,w){
  moves.forEach(function(p,i){
    g.save();g.lineCap=g.lineJoin='round';
    g.beginPath();g.moveTo(p.start%w*16+8,Math.floor(p.start/w)*16+8);
    p.path.forEach(function(j){g.lineTo(j%w*16+8,Math.floor(j/w)*16+8);});
    g.lineWidth=4;g.strokeStyle='#06151d';g.stroke();
    g.lineWidth=1.8;g.strokeStyle=colors[i];g.stroke();
    g.translate(p.x*16+8,p.y*16+8);
    g.beginPath();g.arc(0,0,7,0,Math.PI*2);g.fillStyle='#102436';g.fill();g.lineWidth=1;g.stroke();
    var dir=p.path[p.path.length-1]-(p.path[p.path.length-2]||p.start);
    g.rotate(dir===1?0:dir===-1?Math.PI:dir>0?Math.PI/2:-Math.PI/2);
    g.beginPath();g.moveTo(-2.1,-3.4);g.lineTo(2,0);g.lineTo(-2.1,3.4);g.lineWidth=2;g.stroke();g.restore();
  });
}
V.drawGround = function (g) {
  ground.apply(this,arguments);
  wind(this,g);
  var p = shown, s = this.sim;
  ring(this,g,s);
  if (!p || p.s !== s || !available(s,p.u) || p.u.y*s.w+p.u.x !== p.start) return;
  if(hand && hand.drag){
    if(hand.ready)trails(g,hand.plan.moves,s.w);
    return;
  }
  var w = s.w, a = p.start, t = (this.calmN || this.lowFx || this.lite || G.pause || DS.fxFreeze || DS.ART === 'pixel') ? 0 : Math.sin(this.time*6);
  g.save(); g.lineJoin = g.lineCap = 'round';

  var dest = s.byId[p.focus || p.friend];
  if (dest && !dest.dead && !dest.veil) {
    var edge = DS.fpNear(dest,p.x,p.y);
    g.save(); g.beginPath(); g.moveTo(p.x*16+8,p.y*16+8); g.lineTo(edge.x*16+8,edge.y*16+8);
    g.setLineDash([2,2]); g.lineWidth = 1.4; g.strokeStyle = p.friend ? '#95dcff' : '#ffce6e'; g.stroke();
    g.restore();
  }
  for (var i=0;i<p.path.length;i++) {
    var b = p.path[i], x = b%w*16+8, y = Math.floor(b/w)*16+8;
    g.save(); g.translate(x,y);
    g.rotate(b-a === 1 ? 0 : b-a === -1 ? Math.PI : b > a ? Math.PI/2 : -Math.PI/2);
    g.beginPath();
    if (i === p.path.length-1) {
      g.fillStyle = 'rgba(4,60,57,.65)'; g.fillRect(-6,-6,12,12);
      for (var k=0;k<4;k++) {
        g.moveTo(2.7,-6.4); g.lineTo(6.4,-6.4); g.lineTo(6.4,-2.7); g.rotate(Math.PI/2);
      }
    }
    g.moveTo(-1.5+t*.55,-2.6); g.lineTo(1.4+t*.55,0); g.lineTo(-1.5+t*.55,2.6);
    g.lineWidth = 2.8; g.strokeStyle = '#071e21'; g.stroke();
    g.lineWidth = 1.32; g.strokeStyle = '#91ffdb'; g.stroke();
    g.restore(); a = b;
  }
  g.restore();
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.View) return;
var V=DS.View.prototype, handle=V.handle, text=V.drawText;
function active(v) {
  var g=DS.G, s=v.sim;
  return g && g.view===v && s && g.sim===s && !g.quiet && !g.ending && !s.result && !s.expRound &&
    (s.mode==='scn' || s.mode==='zone') && DS.ART==='new' && !v.lite && !v.lowFx && !v.calmN &&
    !v.dz && !(v.finT>0) && !DS.fxLite() && !DS.calmFx() && DS.cineMode()!=='off';
}
V.handle=function (events) {
  var out=handle.apply(this,arguments), s=this.sim, p=this.salute, list, best, i, j, a, b, e, item;
  if (p && p.scene===this.vu && this.time<p.next) return out;
  for (i=0;i<events.length;i++) {
    e=events[i];
    if (e.t!=='die' || e.flee) continue;
    if (!list) {
      if (!active(this)) return out;
      list=[];
    }
    a=this.vu[e.by]; b=s.byId[e.id];
    if (b && (b.side==='ally' || b.role==='boss')) return out;
    if (!a || a.u.dead || a.u.side!=='ally' || a.u.role==='boss' || !b || b.side!=='enemy' ||
        b.fake || b.deadT==null || !this.onScreen(a.x,a.y)) continue;

    for (j=0;j<list.length;j++) if (list[j].owner===a && list[j].stamp===b.deadT) break;
    if (j===list.length) list.push({owner:a,stamp:b.deadT,n:0,ids:Object.create(null)});
    item=list[j];
    if (item.ids[b.id]) continue;
    item.ids[b.id]=true; item.n++;
    if (item.n>=2 && (!best || item.n>best.n || (item.n===best.n && a.u.id===this.sel))) best=item;
  }
  if (best) {
    best.scene=this.vu; best.start=this.time; best.next=this.time+2;
    this.salute=best;
  }
  return out;
};

function room(v,p,x,y) {
  var k=v.k, s=v.sim, i, a, u, xx, yy;
  if (x<49 || x>v.W-49 || y<v.inset.top+128 || y>v.H-v.inset.bottom-25) return false;
  var l=Math.floor((v.cam.x+(x-46)/k)/16), r=Math.floor((v.cam.x+(x+46)/k)/16);
  var t=Math.floor((v.cam.y+(y-18)/k)/16), b=Math.floor((v.cam.y+(y+18)/k)/16);
  for (yy=Math.max(0,t);yy<=Math.min(s.h-1,b);yy++) for (xx=Math.max(0,l);xx<=Math.min(s.w-1,r);xx++) {
    i=yy*s.w+xx;
    if (s.dz.ally[i] || s.dz.enemy[i]) return false;
  }
  for (i=0;i<s.units.length;i++) {
    u=s.units[i]; a=v.vu[u.id];
    if (!a || a===p.owner || u.dead) continue;
    if (Math.abs((a.x*16+8-v.cam.x)*k-x)<46+(u.fw||1)*8*k &&
        Math.abs((a.y*16+8-v.cam.y)*k-y)<19+(u.fh||1)*11*k) return false;
  }
  return true;
}
function pennant(g,p,x,y,t) {
  var k=1-.2*Math.pow(Math.max(0,1-t*9),2);
  g.save();
  g.translate(Math.round(x),Math.round(y)); g.scale(k,k);
  g.globalAlpha*=Math.min(1,t*20,(.8-t)*5);
  function poly(c,d) {
    g.fillStyle=c; g.beginPath(); g.moveTo(d[0],d[1]);
    for (var i=2;i<d.length;i+=2) g.lineTo(d[i],d[i+1]);
    g.fill();
  }
  poly('#140e21',[-43,-11,34,-11,40,0,34,12,-43,12,-37,0]);
  poly('#e9b35c',[-42,-10,27,-10,27,10,-42,10,-36,0]);
  poly('#702235',[-40,-9,27,-9,27,9,-40,9,-35,0]);
  poly('#481526',[-35,0,27,0,27,9,-40,9]);
  poly('#392030',[24,-16,40,-8,40,8,24,16,9,8,9,-8]);
  poly('#f8c460',[24,-15,39,-7,39,7,24,15,10,7,10,-7]);
  poly('#ffedb9',[24,-15,39,-7,24,-4,10,-7]);
  poly('#592335',[24,-12,36,-6,36,6,24,12,13,6,13,-6]);
  g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#fff2cb';
  g.font='bold 12px "TB Body B",sans-serif'; g.fillText('한 번에',-12,1,40);
  g.fillStyle='#ffdb74'; g.font='bold 17px "TB Body B",sans-serif'; g.fillText(p.n,24,1,21);
  if (t<.36) {
    var d=5*Math.sin(t*Math.PI/.36);
    g.translate(37,-7); poly('#fff6d9',[0,-d*1.5,1,-1,d,0,1,1,0,d*1.5,-1,1,-d,0,-1,-1]);
  }
  g.restore();
}
V.drawText=function (g,dt) {
  var p=this.salute;
  if (p) {
    var a=p.owner, t=this.time-p.start;
    if (p.scene!==this.vu || a!==this.vu[a.u.id] || t<0 || this.time>=p.next) this.salute=null;
    else if (t<.8 && !a.u.dead && active(this)) {
      var pt=this.screenOf(a.x,a.y), x=pt.x, y=pt.y+8*this.k+34;
      if (room(this,p,x,y)) pennant(g,p,x,y,t);
    }
  }
  return text.apply(this,arguments);
};
})();

;document.getElementById('firstLight').parts++;
