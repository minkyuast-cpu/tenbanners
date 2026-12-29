// 빙하가 내린 자리. 물이 쏟아지는 한 방과 빙하가 내려앉고 갈라지고 터지는 세 박자.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#101c49',deep='#253e9c',blue='#1678db',sea='#0dc6e9',mint='#6dfff1',
    frost='#cfffff',white='#ffffff',iris='#8973ee',gold='#ffb332',sun='#fff59b';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
function land(c,ev,i){
  var a=c.glacier,v=c.V,e=ev[i];
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b=M.readFall(c,ev,i,null,boots);
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];
      if(!w||w.gone||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
      if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.chips.push({id:h.id,lost:-h.v});
      if(h.t==='status'&&h.s==='wet'&&M.activeStatus(c,w,ev,i,0)){
        M.clasp(c,w,'st','wet',drip);a.wet.push(h.id);
      }
    }
    M.wearLinked(c,a.wet,'spray',skate);
  }
  if(!M.visibleCaster(v,a))return;
  var x=(a.x-8)/16,y=(a.y-8)/16;
  if(!a.big)c.boom('water');
  else if(a.end)c.boom('iceBreak').sfx('water');
  else c.boom(a.taps.length===1?'meteorHit':'freeze');
  if(b.hits.length)c.shake(a.end?a.big?.45:.31:.23).stop(a.end?.075:.04);
  if(v.calmN)return;
  c.light(x,y,a.end?50:34,mint,a.end?.75:.56,.4);
  if(a.end){
    c.spray(x,y,[sea,frost,white],M.compactCast(v)?4:16,-pi/2,1.42,{up:18,spd:99,grav:240,life:.63,size:2});
    if(a.big)c.flash(frost,.08).wash(deep,.1,.7);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dooly',big),{guest:'dooly',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'빙하를 내려찍고 갈라 터뜨리기':'얼음 사이로 폭포 쏟기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(sun).sfx('chant');
      var p=M.diamondCenter(c,c.tiles),a=M.bindCast(c,'glacier',land,{x:p.x,y:p.y,big:big,
        s:c.dx<0?-1:1,source:c.v,wait:c.e.fall,taps:[],wet:[],slow:[],chips:[],hitType:c.u.dtype||'phys'});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,big?'hop':'rise',a.wait,big?7:4);
      c.fx('glacierfall',{a:a,L:0,dur:c.e.dur+1.35});
      if(!c.calm)c.fx('glacierfall',{a:a,L:1,dur:c.e.dur+.8});
    },
    mark:function(c,e){c.glacier.wait=e.dur;}
  });
});
// 조각의 어두운 물속 면은 보라색, 빛을 받는 면은 옥색으로 남긴다.
function chip(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-6,1,-4,-5,2,-6,6,-2,4,4,-3,5]);
  poly(g,blue,[-5,1,-3,-4,2,-5,5,-2,3,3,-3,4]);
  poly(g,mint,[-5,1,-3,-4,2,-5,5,-2,0,1]);
  poly(g,white,[-4,0,-3,-4,2,-5,0,-2,-2,-2]);g.restore();
}
function gleam(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,gold,[-9,0,-3,-2,-1,-10,1,-10,3,-2,9,0,3,2,0,11,-3,2]);
  poly(g,sun,[-7,0,-1,-1,0,-9,1,-1,7,0,1,1,0,8,-1,1]);box(g,white,-2,-2,4,4);g.restore();
}
// 눈 덮인 지붕과 물에 잠긴 단면. 갈라지는 안쪽 면이 드러나도록 왼쪽과 오른쪽 덩이를 따로 굴린다.
function cliff(g,s,z,x,y,r,split,small){
  place(g,x,y,r*s,z);g.scale(s,s<0?.82:1);
  poly(g,ink,[-5,0,-1,-13,-4,-23,4,-42,16,-38,21,-23,28,-27,35,-17,38,-3,24,6,7,5]);
  poly(g,deep,[-3,-1,1,-13,-2,-23,5,-40,15,-37,20,-21,27,-25,34,-16,36,-4,23,4,7,3]);
  poly(g,blue,[5,-40,15,-37,21,-18,27,-25,34,-16,36,-4,28,-2,22,-12,13,-3,6,-13,3,-21]);
  poly(g,sea,[5,-40,15,-37,19,-19,11,-9,12,-22,8,-18,6,-26,2,-17]);
  poly(g,mint,[5,-40,15,-37,18,-23,15,-16,14,-25,9,-18,10,-28,5,-22,0,-23]);
  poly(g,split?iris:sea,[0,-22,6,-29,4,-18,9,-12,4,-4,0,-1,3,-14]);
  poly(g,frost,[4,-41,15,-37,20,-22,15,-29,11,-28,9,-24,7,-30,3,-27,-3,-23]);
  poly(g,white,[4,-41,14,-37,8,-36,7,-33,4,-34,-2,-25]);
  poly(g,mint,[20,-21,28,-26,35,-16,32,-9,29,-15,26,-8]);
  poly(g,white,[20,-21,28,-26,34,-17,27,-20,25,-16]);
  poly(g,iris,[-3,-1,12,-5,18,-1,35,-4,23,4,7,3]);
  poly(g,frost,[-3,-1,12,-7,18,-2,37,-5,19,0,11,-4]);
  if(split)poly(g,sun,[3,-33,11,-21,9,-14,15,-8,32,-15,15,-5,6,-13,8,-21]);
  if(!small){box(g,white,12,-31,2,8);box(g,mint,27,-5,5,1);box(g,iris,15,-14,2,4);}
  g.restore();
}
// 윗물이 끊긴 뒤에도 아래 물은 바닥까지 내려간다.
function torrent(g,t,q,tail,small){
  if(q<=0)return;
  place(g,0,-39+44*tail,0,1);g.scale(1,q*44/48);
  poly(g,deep,[-13,4,-7,-1,-3,2,2,-2,8,0,12,4,8,23,15,48,-16,48,-8,26]);
  poly(g,sea,[-11,5,-7,1,-3,4,3,0,10,4,6,22,12,48,-15,48,-6,25]);
  poly(g,mint,[-6,1,-4,4,4,0,1,30,5,47,-11,47,-3,18]);
  for(var i=0;i<(small?3:7);i++){
    var x=-6+i*5%14,d=(t*95+17*i)%33;
    box(g,i%2?frost:white,x,d,2,i%3+9);
  }
  g.restore();
}
// 물줄기는 양옆에서 안으로 말리며 부서진다. 끝의 거품은 물보다 늦게 떨어진다.
function surf(g,x,y,s,z,q,small){
  place(g,x,y,s*(.24*q-.13),z);g.scale(s,1);
  poly(g,deep,[-24,2,-11,-6,-8,-18,-1,-25,8,-28,16,-22,17,-15,12,-13,8,-15,6,-9,10,-3,22,0,7,5]);
  poly(g,blue,[-19,2,-10,-5,-7,-17,0,-24,8,-26,14,-22,16,-16,11,-15,8,-19,4,-10,8,-3,16,0,5,3]);
  poly(g,sea,[-14,0,-6,-10,-4,-19,3,-23,11,-21,6,-20,2,-14,2,-6,9,0]);
  poly(g,mint,[-18,0,-9,-9,-7,-20,1,-26,10,-26,15,-21,16,-16,11,-15,9,-18,12,-20,7,-22,0,-20,-5,-15,-7,-7]);
  box(g,white,-8,-21,6,5);box(g,white,-4,-25,8,5);box(g,white,1,-27,8,4);
  box(g,white,7,-25,6,4);box(g,white,12,-22,4,6);box(g,white,9,-18,5,4);
  if(!small)for(var i=0;i<5;i++)box(g,i%2?mint:white,i*7-7,-21-i%3*6-13*sin(q*pi+i*.27),2+i%2,3);
  g.restore();
}
function pool(g,t,k,small){
  place(g,0,6,0,k);g.scale(1,.55);
  P.oval(g,0,0,44,41,deep);P.oval(g,0,-2,43,39,blue);P.oval(g,0,-4,37,33,ink);
  for(var s=-1;s<=1;s+=2){
    stroke(g,-42,0,41,0,71*s,9,sea,frost);
    stroke(g,-31,5,31,5,36*s,6,blue,mint);
  }
  if(!small)for(var i=0;i<10;i++){
    var theta=i*2.39+t*1.54,r=23+i%3*7;
    box(g,i%3?mint:white,r*cos(theta)-3,r*sin(theta),5+i%4,2);
  }
  g.restore();
}
function splash(g,v,b,q,small){
  if(q>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.u.veil||w.gone||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+13,0,1-q*q);
    poly(g,sea,[-9,-6,-2,-2,2,-6,3,-2,10,-9,6,1,-6,1]);
    box(g,frost,-5,-1,10,2);if(!small)box(g,white,7,-9-5*q,2,3);g.restore();
  }
}
X.kind('glacierfall',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var t=still?.42:v.gclk-a.at,d=b?still?.12:v.gclk-b.at:0,q=sat(t/a.wait);
  if(p.L){
    if(still)return;
    if(!b){
      var k=out(q*1.55),x=w.x*16+8+6*a.s,y=w.y*16+3+(w.skp?w.skp.oy:0);
      var tx=x+(a.x-x)*k,ty=y+(a.y-32-y)*k-12*sin(pi*k);
      if(!small&&k<1)stroke(g,x,y,tx,ty,-11*a.s,4,blue,mint);
      gleam(g,tx,ty,.62+.47*sin(pi*q));
    }else splash(g,v,b,sat(d/.28),small);
    return;
  }
  if(still&&a.end&&v.gclk-a.end.at>.27)return;
  var fade=a.end?ramp((d-.43)/.84):0;if(fade>=1)return;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  g.save();g.globalAlpha*=(1-fade)*.82;pool(g,t,b?.8+.2*out(d/.23):.21+.51*q,small);g.restore();
  var open=out((q-.08)/.59),fall=ramp((q-.43)/.57),split=a.big&&n>=2,burst=a.end?out(d/.44):0;
  var spread=a.big?(split?out((still?.34:v.gclk-a.taps[1].at)/.34)*9:0):fall*13;
  var z=a.big?open*(.65+.49*fall)*(1-burst):open*.57*(1-burst);
  var h=a.big?-24+fall*24+(n===2?sin(pi*sat(d/.53))*5:0):-33;
  if(!a.big&&d<.36){
    var tail=ramp(d/.36);
    torrent(g,t,fall*(1-tail),tail,small);
  }
  for(var s=-1;s<=1;s+=2){
    if(z>.01)cliff(g,s,z,(spread+burst*20)*s-(1-fall)*(a.big?25:0),h+burst*13,
      (split?.18:0)+burst*.7+(1-fall)*.19,split,small);
    if(!b)continue;
    var wave=a.end?.86:.52,k=sat(d/wave);
    if(k<1)surf(g,(13+out(k)*(a.end?26:20))*s,9,s,(a.end?a.big?1.38:1.08:.76)*(.42+.72*out(k*3))*(1-ramp((k-.34)/.66)),k,small);
  }
  g.restore();
}});
// 각성의 끝에서만 빙하 파편이 날아간다. 실제로 잃은 게이지가 많을수록 금빛 조각이 길다.
M.solo.dooly={floor:0,delay:.04,span:.94,
  scene:function(g,p){
    var a=p.glacier,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    place(g,p.x,p.y,0,1);g.scale(a.s,1);
    stroke(g,-14,6,15,3,8,4,sea,frost);
    if(a.big)chip(g,10,-6-2*sin(p.t*10),p.t*4,.81);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.glacier;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var i,s,q;
    for(i=0;i<8;i++){
      s=i%2?1:-1;q=sat((t-.045*(i%3))/.86);
      if(!q||q===1)continue;
      chip(g,a.x+s*(4+out(q)*(13+i*5)),a.y+8-sin(pi*q)*(21+11*(i%4)),
        s*q*5,(.86+i%3*.47)*(1-q*q));
    }
    var r=sat(t*1.65);if(r>=1)return;
    for(i=0;i<a.chips.length;i++){
      var u=a.chips[i],w=v.vu[u.id];if(!w||w.gone||w.u.veil)continue;
      var x=w.x*16+8,y=w.y*16-3+18*r;
      stroke(g,x-5,y,x+5,y,3,2+u.lost*.14,gold,sun);
    }
  }
};
// 물기는 어깨에서, 얼음은 발끝에서 따로 걷힌다. 젖음과 둔화의 남은 시간이 다르다.
function motion(w,v,step){
  var still=v.calmN;
  return {walk:still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    jab:still||!w.lunge?0:sin(pi*sat(w.lunge.t)),hit:still||!w.hit?0:sin(pi*sat(w.hit.t))};
}
function drip(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),d=v.calmN?.32:(v.gclk-a.end.at)*1.61%1;
  place(g,-5-1.5*m.jab-m.walk,-9+6*d-2*m.hit,.31*m.walk-.5*m.jab+.61*m.hit,.84+.21*m.hit);
  poly(g,deep,[-2,0,0,-6,2,0,1,2,-1,2]);box(g,sea,-1,-2,2,3);box(g,white,-1,-2,1,1);
  if(!M.compact(v))box(g,mint,11,4-d*6,1.7,2.4);g.restore();
}
function boots(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),left=v.calmN?1:ramp(3*w.u.st.slow.t/w.snare.full);
  for(var s=-1;s<=1;s+=2){
    var up=Math.max(0,s*m.walk);
    place(g,s*(3.6+m.jab)-m.hit,-1.8*up-m.hit,.36*m.walk-.4*m.jab+s*.54*m.hit,.69+.16*left);
    poly(g,ink,[-4,0,-3,-5,0,-3,3,-6,4,0,2,2,-2,2]);
    poly(g,a.big?iris:blue,[-3,0,-3,-4,0,-2,3,-5,3,0,2,1,-2,1]);
    poly(g,frost,[-3,-4,0,-1,3,-5,2,0,-2,0]);g.restore();
  }
}
function skate(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),t=v.calmN?0:v.gclk-a.end.at;
  if(!front){
    place(g,0,0,.12*m.walk-.23*m.jab+.26*m.hit,a.big?1.13:.9);
    poly(g,ink,[-12,-3,-4,-2,4,-2,13,-4,8,2,1,4,-8,2]);
    poly(g,blue,[-10,-2,11,-3,7,1,1,3,-7,1]);
    poly(g,mint,[-10,-2,12,-3,8,0,-7,0]);
    box(g,white,-6,-2,10,1);
    if(!M.compact(v)){
      var l=11+5*Math.abs(m.walk)+11*m.jab;
      stroke(g,-4,1,-l-3,-5-2*sin(t*7),-4,4,sea,frost);
      stroke(g,-5,0,-l,4,-3,3,blue,mint);
    }
    g.restore();return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose),k=.44+.31*m.jab+.1*m.hit;
  place(g,h.x,h.y+.77*m.walk,h.angle-.23*m.walk+.72*m.hit,h.z);
  if(m.jab)stroke(g,0,0,13,-6,10,6*m.jab,blue,mint);
  if(a.big)gleam(g,3+9*m.jab,-2-2*m.hit,k);
  else chip(g,3+9*m.jab,-2-2*m.hit,t*2.9,k+.14);
  g.restore();
}
})(DS);
