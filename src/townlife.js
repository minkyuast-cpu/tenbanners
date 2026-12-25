// 전민동의 두 가로길에만 다닌다. 길을 막거나 말을 거는 마을 사람과 달리 배경에 남긴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document==='undefined'||!DS.View) return;
var V=DS.View.prototype, ambient=V.drawAmbient, sheet;
var dogW=38, dogH=28, cartW=56, cartH=40, Q=5, stops=[120,68,120,203];

// 걸음과 인사를 한 장에 구워 둔다. 걷는 동안은 발걸음에 맞춰 바퀴와 꽃도 움직인다.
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
    // 흰 양말과 꼬리 끝, 빨간 목수건은 잔디 위에서도 보인다.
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
    // 꽃수레를 미는 아이. 길손을 만나면 밀짚모자를 들고 눈웃음으로 인사한다.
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
    // 꽃송이를 한 줌으로 묶어 흔들리게 하고, 바퀴는 땅에 붙인다.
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
  // 맹주가 큰길에 나오면 강아지가 반긴다. 발밑을 가리지 않도록 한 칸 옆에서 멈춘다.
  var near=u&&Math.abs(u.y-6)<2.2&&Math.abs(x-d.x)<78;
  var to=near?Math.max(42,Math.min(255,x+(d.x>x?19:-19))):188;
  var trot=walk(d,to,dt*(near?40:16));
  if(!trot) d.dir=near&&x>d.x?1:-1;
  d.frame=trot?Math.floor(d.distance/2.8)%4:s.time%4.8>4.65?7:5+Math.round(Math.sin(s.time*(near?10:4)));
  // 영웅관, 전당, 성당 앞을 오간다. 한 손을 놓고 인사할 때는 수레도 쉰다.
  var greet=u&&Math.abs(u.y-12)<1.8&&Math.abs(x-c.x)<38;
  if(greet&&!c.near) c.hello=1.35;
  c.near=!!greet;
  if(c.hello>0) {
    c.hello-=dt;
    c.frame=c.hello>1.12||c.hello<.22?5:c.hello<.45?7:6;
  } else if(c.wait>0) {
    c.wait-=dt; c.frame=4;
  } else {
    // 손주가 공원에 닿은 뒤에는 길을 그대로 걸어가 벤치 앞에 수레를 세운다.
    var park=DS.cartAtPark(), stop=park?249:stops[c.next], dist=Math.abs(x-c.x);
    // 길에서 기다리는 동안 수레가 맹주를 밀고 지나가지 않도록 한 걸음 앞에서 쉰다.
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
