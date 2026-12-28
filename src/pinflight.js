// 도르래 둘에 줄을 물려 네 곳에 쐐기를 박는다. 각성은 첫 타에 붙잡힌 적을 따라가야 한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#130e27',gun='#343456',iron='#7389ae',steel='#bbecff',white='#fffdea';
var rust='#922426',red='#fb4535',amber='#ff9821',gold='#ffe554',sea='#038790',mint='#59ffda';
function read(c,ev,i){
  var a=c.pinflight,e=ev[i],v=c.V;
  if(a.cut||a.end||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,main:e.t==='beat',hits:[],blocks:[]};
  a.taps.push(b);
  if(e.last){
    a.end=b;a.release={x:c.v.x*16+8,y:c.v.y*16+3};
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(!e.last)continue;
      if(h.t==='gauge'&&h.by===a.id&&h.v>0&&!w.u.dead)a.gifts.push({id:h.id,n:h.v});
      if(h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+3};
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',collar);a.marks.push(h.id);
    }
    if(w.u.veil)continue;
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
    if(h.t!=='hit'||h.v<=0||h.by!==a.id||h.type!==(c.u.dtype||'phys')||h.series&&h.series!==c.qid)continue;
    if(b.hits.some(function(z){return z.id===h.id;}))continue;
    // 각성 중간에 적이 빠지면 번호를 다시 매기지 않는다. 줄의 양 끝이 다른 적에게 넘어가기 때문이다.
    if(a.pins[h.id]==null)a.pins[h.id]=a.count++;
    b.hits.push({id:h.id,j:a.pins[h.id],x:w.x*16+8,y:w.y*16+5});
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last&&a.gifts.length)c.sfx('coin');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(e.last){
    c.boom(a.big?'thunderBig':'boom').sfx('zap').shake(a.big?.46:.32).stop(a.big?.088:.062);
    if(v.calmN)return;
    var z=b.hits[0];c.light((z.x-8)/16,(z.y-5)/16,a.big?52:37,gold,.78,.42).flash(white,a.big?.092:.06);
    if(a.big)c.wash(amber,.084,.52);
  }else if(b.main)c.sfx('hook').shake(.15);
  else c.sfx('arrow').shake(.07);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hange',big),{tier:big?5:4,guest:'hange',own:1,
    motion:big?'적에게 걸린 줄을 한꺼번에 당겨 터뜨리기':'줄을 감아 돌며 쐐기 박고 터뜨리기',
    cast:function(c){
      var o=c.e.from,mark=c.S.eff.find(function(h){return h.s==='mark';}),T=M.beatTimes(c.S);
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(big?mint:gold).sfx('swoosh');
      M.windup(c,'rise',T[1],4);
      var a=M.bindCast(c,'pinflight',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+3,s:c.u.face<0?-1:1,
        times:T,tiles:c.tiles,taps:[],power:mark.p,pins:Object.create(null),count:0,marks:[],gifts:[]});
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('pinGround',{a:a,dur:c.e.dur+1.38});
      c.fx('pinFlight',{a:a,dur:c.e.dur+1.02});
    },cancel:M.cancelCast
  });
});
function visible(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
// 줄은 같은 두 점에 묶고, 당길 때 길이만 줄인다. 전기는 줄의 굽은 곳을 그대로 지난다.
function cord(g,x,y,u,v,bend,k,c,small){
  var mx=(x+u)/2,my=(y+v)/2+bend;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,u,v);
  g.strokeStyle=ink;g.lineWidth=2;g.stroke();
  g.strokeStyle=c;g.lineWidth=.87;g.stroke();
  if(k>0&&k<1&&!small){
    var r=1-k;
    oval(g,x*r+u*k,y*r+v*k+2*bend*k*r,2.4,2.4,gold);
    oval(g,x*r+u*k,y*r+v*k+2*bend*k*r,1.25,1.25,white);
  }
}
function drum(g,x,y,z,big,spin){
  place(g,x,y,spin,z);
  oval(g,0,0,9,9,ink);oval(g,0,0,7.7,7.7,big?mint:gold);oval(g,0,0,6,6,gun);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);poly(g,big?sea:amber,[1,-3,5,-5,6,0,0,2]);
    poly(g,white,[2,-3,5,-5,6,-2]);
  }
  oval(g,0,0,3.1,3.1,ink);oval(g,0,0,1.7,1.7,white);g.restore();
}
// 갈고리 한 쌍이 접힐 때 바깥 날이 맞물린다. 같은 부품을 작게 줄여 남은 표식으로 쓴다.
function tooth(g,big,small){
  poly(g,ink,[-9,-5,-6,-10,8,-11,14,-8,17,2,11,-2,7,-5,-4,-1]);
  poly(g,iron,[-7,-5,-5,-9,7,-10,13,-7,15,0,7,-6,-4,-3]);
  poly(g,big?mint:gold,[-7,-5,-5,-9,8,-10,11,-8,-3,-6,-4,-3]);
  poly(g,white,[4,-10,8,-10,13,-7,15,0,11,-6]);
  if(!small)poly(g,gun,[-3,-5,8,-8,11,-5,7,-6,-4,-3]);
}
function grapple(g,big,k,spin,small){
  poly(g,ink,[-26,-4,-22,-9,-8,-9,1,-4,9,0,2,5,-9,9,-22,9,-26,5]);
  poly(g,big?sea:rust,[-24,-4,-21,-7,-9,-7,4,0,-10,7,-22,7,-24,4]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,steel,[-24,-4,-19,-6,-8,-6,3,0,-11,-3,-21,-3]);
    if(!small)poly(g,white,[-20,-6,-9,-6,-5,-4,-17,-5]);
    g.translate(-2,-1);g.rotate(.24-.72*k);
    tooth(g,big,small);g.restore();
  }
  drum(g,-16,0,.8,big,-spin);drum(g,-4,0,.99,big,spin);
}
function bolt(g,big,k,small){
  poly(g,ink,[-2,0,-9,-5,-22,-5,-25,-2,-25,2,-22,5,-9,5]);
  poly(g,big?sea:rust,[-4,0,-9,-4,-22,-4,-24,0,-22,4,-9,4]);
  poly(g,big?mint:amber,[-7,0,-9,-4,-21,-4,-22,1,-9,2]);
  poly(g,white,[-8,-2,-10,-4,-21,-4,-21,-2]);
  poly(g,ink,[2,0,-10,-6,-8,0,-10,6]);
  poly(g,steel,[0,0,-8,-4,-6,0,-8,4]);poly(g,white,[0,0,-8,-4,-6,0]);
  if(!small){
    g.fillStyle=ink;g.fillRect(-14,-4,2,9);g.fillRect(-21,-4,2,9);
  }
  place(g,-18,-3,1.1*k,.52);tooth(g,big,small);g.restore();
}
function pulse(g,t,z,big){
  place(g,0,0,t,z);
  poly(g,big?mint:amber,[-11,0,-2,-2,0,-9,2,-1,13,0,2,2,0,9,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-7,1,-1,9,0,1,1,0,7,-1,1]);g.restore();
}
// 터진 자리는 땅에 남기고, 꽂힌 촉은 맞은 몸을 따라간다.
function blast(g,j,k,big,small){
  var r=(big?1.08:.83)*out((k+.07)*4),fade=1-ramp((k-.26)/.74);
  g.save();g.globalAlpha*=fade;g.rotate(j*1.72);g.scale(r,r);
  var n=small?3:5;
  for(var i=0;i<n;i++){
    g.rotate(pi*2/n);
    var x=6+k*10;
    poly(g,rust,[0,-4,x+5,-4,x+1,-8,x+13,-1,x+7,1,x+10,6,1,3]);
    poly(g,amber,[0,-3,x+7,-2,x+4,-5,x+13,-1,x+3,1,x+6,4,0,2]);
    poly(g,gold,[0,-2,x+4,-1,x+1,0,x+3,2,0,1]);
    if(!small){
      poly(g,big?mint:gold,[5,2,12,-3,13,1,27,-7,15,4,12,0]);
      poly(g,white,[4,3,12,-2,14,2,25,-5,13,3,12,-1]);
    }
  }
  pulse(g,k*.92,1.26*(1-k),big);
  g.restore();
}
function winch(a,b,w,v,small){
  var t=v.gclk-a.at,h=sat(t/a.times[a.times.length-1]);
  var x=w.x*16+8,y=w.y*16+4,count=0;
  if(b)for(var i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i].id];if(!visible(z))continue;
    x+=z.x*16+8;y+=z.y*16+4;count++;
  }
  var lift=out(t/.19),j=(a.big?2.8:2.15)*pi*h;
  x=x/(count+1)+a.s*lift*(25*sin(j-.54)+8);
  y=y/(count+1)-lift*(small?23:34)+6*sin(j*2);
  return {x:x,y:y,angle:1.23+.47*sin(j+.6),spin:j*3,h:h};
}
function spin(g,a,w,v,small){
  var n=a.taps.length,b=a.taps[n-1],f=winch(a,b,w,v,small),q=b?1-sat((v.gclk-b.at)/.16):0;
  var k=sat((f.h-.83)/.17),c=a.big?mint:gold,spin=f.spin;
  cord(g,w.x*16+8,w.y*16+2,f.x,f.y,(1-k)*13,(f.h*3)%1,c,small);
  if(b)for(var j=0;j<b.hits.length;j++){
    var hit=b.hits[j],t=v.vu[hit.id];if(!visible(t))continue;
    var x=t.x*16+8,y=t.y*16+5,ang=Math.atan2(y-f.y,x-f.x),z=.5+.33*q+.06*sin(j);
    var len=z*21,ex=x-cos(ang)*len,ey=y-sin(ang)*len;
    cord(g,f.x,f.y,ex,ey,(1-k)*(6+3*(j%2)),(f.h*4+j*.25)%1,c,small);
    place(g,x,y,ang,z);bolt(g,a.big,k,small);
    if(q){
      stroke(g,-13,-15,5,12,-9,5*q,a.big?sea:red,white);
      pulse(g,.6,q*.64,a.big);
    }
    g.restore();
  }
  if(!small)stroke(g,f.x-25*a.s,f.y+14,f.x,f.y,-20,5,a.big?sea:rust,c);
  place(g,f.x,f.y,f.angle,(a.big?.94:.78)*(small?.78:1));
  grapple(g,a.big,.58+.42*sin(spin),spin,small);g.restore();
}
// 가득 찬 게이지에는 빛을 보내지 않는다. 남은 칸만큼 찼으면 도르래도 그만큼만 커진다.
function returnLine(g,a,v,d,small){
  var k=ramp((d-.08)/.56),fade=1-ramp((d-.56)/.26);
  if(!fade||!k)return;
  for(var i=0;i<a.gifts.length;i++){
    var gift=a.gifts[i],w=v.vu[gift.id];if(!visible(w))continue;
    var r=gift.n/(a.big?30:20),x=w.x*16+8,y=w.y*16+3,bend=(i%2?-1:1)*(9+8*r);
    var u=a.release.x+(x-a.release.x)*k,h=a.release.y+(y-a.release.y)*k+2*bend*k*(1-k);
    g.save();g.globalAlpha*=fade;
    if(k<1)cord(g,a.release.x,a.release.y,u,h,k*k*bend,0,mint,small);
    drum(g,u,h,.36+.46*r,true,k*6);
    if(k>.72){place(g,u,h,0,1);pulse(g,.17,r*k,true);g.restore();}
    g.restore();
  }
}
X.kind('pinGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN||!a.end)return;
  var d=v.gclk-a.end.at,k=out(d/.32),fade=1-ramp((d-.41)/.83);
  if(!fade)return;
  g.save();g.globalAlpha*=fade;
  if(a.jump){
    var x=a.release.x,y=a.release.y,tx=a.jump.x,ty=a.jump.y;
    stroke(g,x,y,tx,ty,-24,6*(1-ramp(d/.61)),sea,white);
    stroke(g,x,y+4,tx,ty,13,3*(1-ramp(d/.61)),ink,mint);
    for(var j=-1;j<=1;j+=2){
      var h=tx-j*(21-14*k);
      stroke(g,h,ty+9,tx,ty+8,j*9,4,sea,mint);
    }
  }
  for(var i=0;i<a.end.hits.length;i++){
    var z=a.end.hits[i],q=v.vu[z.id];if(!q||q.gone||q.u.veil)continue;
    place(g,z.x,z.y+9,0,k);g.scale(1,.44);
    oval(g,0,0,12,8,gun);oval(g,0,0,9,7,ink);
    for(j=0;j<3;j++){
      g.rotate(2*pi/3);poly(g,rust,[1,-2,8,-4,13,-1,17,-3,13,2,9,0,6,3]);
      poly(g,amber,[3,0,9,-3,12,0,17,-3,12,1,9,-1]);
    }
    g.restore();
  }
  g.restore();
}});
X.kind('pinFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.taps[a.taps.length-1],d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v);
  if(d>=.88)return;
  if(v.calmN){
    place(g,w.x*16+8,w.y*16-9,.51,.67);g.scale(a.s,1);
    g.globalAlpha*=1-ramp(d/.37);grapple(g,a.big,.66,.54,true);g.restore();return;
  }
  if(!a.end)spin(g,a,w,v,small);
  else{
    var k=sat(d/(a.big?.66:.48));
    if(k<1)for(var i=0;i<b.hits.length;i++){
      var z=b.hits[i],t=v.vu[z.id];if(!t||t.gone||t.u.veil)continue;
      place(g,z.x,z.y,0,1);blast(g,z.j,k,a.big,small);g.restore();
    }
    returnLine(g,a,v,d,small);
  }
  if(b&&b.blocks.length){
    var q=1-ramp((v.gclk-b.at)/.18);
    for(i=0;i<b.blocks.length&&q;i++){
      t=v.vu[b.blocks[i]];if(!visible(t))continue;
      place(g,t.x*16+8,t.y*16+3,.2,q);
      stroke(g,-6,-6,-6,6,-7,5,gun,steel);g.restore();
    }
  }
}});
// 걸어갈 때 작은 줄이 흔들린다. 공격하면 뒤로 젖혀지고, 맞으면 두 갈고리가 조여든다.
function collar(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var walk=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var jab=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-5.35-1.3*jab+hit,-5.2+.87*walk,.23*walk+.44*jab-.52*hit,.32+.1*hit);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.rotate(.45-.64*hit);
    tooth(g,a.big,true);g.restore();
  }
  stroke(g,-3,4,-6-7*jab+walk*3,17+4*walk,-6,4,ink,a.big?mint:gold);
  drum(g,-5,0,.78,a.big,.37*walk+2.8*hit);
  if(hit)pulse(g,.2,hit,a.big);
  g.restore();
}
M.solo.hange={floor:0,delay:.055,span:.82,
  scene:function(g,p){
    var a=p.pinflight;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    place(g,p.x,p.y-5,0,1);g.scale(a.s,1);
    stroke(g,-15,1,3,-5,-10,3+p.pulse*2,gun,a.big?mint:gold);
    drum(g,-6,0,.71,a.big,-p.h*16);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.pinflight,w=a&&M.visibleCaster(v,a);if(!w||!a.end||v.calmN)return;
    // 뽑힌 안전핀은 실제로 자리를 옮긴 뒤에만 그쪽으로 감겨 돌아간다.
    var k=ramp(t),lift=sin(k*pi);
    for(var i=0;i<a.end.hits.length;i++){
      var z=a.end.hits[i],r=v.vu[z.id];if(!r||r.gone||r.u.veil)continue;
      var aim=a.jump||a.release,dx=aim.x-z.x,dy=aim.y-z.y;
      var x=z.x+k*dx+(i%2?-1:1)*lift*17,y=z.y+k*dy-(21+6*i)*lift;
      stroke(g,x-14*lift,y+11*lift,x,y,5,4,mint,white);
      place(g,x,y,2.4*pi*k+i,.54+.3*lift);
      tooth(g,true,false);drum(g,-5,-3,.55,true,3*k);g.restore();
    }
  }
};
})(DS);
