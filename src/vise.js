// 붉은 갈고리를 사슬 끝에 감았다가 던진다. 죄는 쇠손과 힘을 빼는 족쇄는 따로 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#0b0716',iron='#332241',edge='#735285',pale='#ded9ff',rose='#ff84ad',
  wine='#870b36',red='#ff163e',hot='#ff6738',gold='#ffd387',white='#fff9f0';

function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.vise,b={at:v.gclk,hits:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    // 힘이 빠지는 둘레의 적까지 쇠손에 묶이지는 않는다.
    if(e.t==='beat'&&e.i===0&&h.t==='buff'&&h.s==='atk'&&h.p<0&&w.u.buffs.atk&&w.u.buffs.atk.p===h.p&&!w.u.dead&&M.lastBuff(ev,i)){
      M.clasp(c,w,'buffs','atk',cuff);a.weak.push(h.id);
    }
    if(!e.ids||e.ids.indexOf(h.id)<0||h.by!==a.id)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.v>0&&h.series===c.qid)b.hits.push(h.id);
    if(h.t==='wiHold'&&w.u._wHoldT>v.sim.t){
      a.pins.push({id:h.id,at:v.gclk,until:w.u._wHoldT});
      if(c.viseArt)c.viseArt.dur=Math.max(c.viseArt.dur,c.viseArt.t+h.dur+v.gdt);
    }
  }
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  if(e.t!=='beat')return;
  var z=v.vu[a.target];if(!z||z.gone||z.u.veil)return;
  var big=a.big,ang=c.ang;
  if(e.i===0){
    c.sfx('curse');
    if(!c.calm){c.pose('rise',.5,3).light(z.x,z.y-.6,24,iron,.5,.6);a.pose=c.v&&c.v.skp;}
    return;
  }
  if(!b.hits.length)return;
  if(e.i===1){
    a.sweep=b;
    c.sfx('vad_hum').shake(.2).stop(.04);
    if(!c.calm){
      c.lunge(c.dx,c.dy).wash('#120810',.08,.6);a.lunge=c.v&&c.v.lunge;
      c.spray(z.x,z.y-.4,[red,white,wine],7,ang,.8,{spd:90,up:14,life:.35,size:2});
    }
    return;
  }
  c.at(.33,function(){
    if(!M.visibleCaster(v,a)||z.gone||z.u.veil)return;
    c.boom('yoruCut').shake(big?.4:.26).stop(big?.08:.05);
    if(c.calm)return;
    c.light(z.x,z.y,40,red,.7,.4);
    [ang+.8,ang-.8].forEach(function(r){
      c.fx('uf_slit',{x:z.x,y:z.y,tid:z.u.id,lx:z.x,ly:z.y,jx:0,jy:-5,a:r,len:big?64:48,w:big?3.8:3,core:white,c:red,dur:.42});
    });
    c.fx('crack',{x:z.x,y:z.y+.2,r:big?26:18,n:6,c:red,dur:2});
    if(big){c.fx('shock',{x:z.x,y:z.y,r0:4,r:40,w:4,c:red,dur:.5});c.flash(red,.07);}
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('darthvader',big),{guest:'darthvader',own:1,tier:big?5:4,
    motion:big?'쇠손으로 잡고 한 쌍의 붉은 갈고리 던지기':'사슬을 감아 쇠손으로 죄고 붉은 날 돌리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.6).castPose(red).sfx('dark');
      var a=M.bindCast(c,'vise',read,{big:big,times:M.beatTimes(c.S),target:M.castTarget(c),
        beats:[],weak:[],pins:[],x:c.ux*16+8,y:c.uy*16+5,ang:c.ang,s:c.dx<0?-1:1});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('viseCord',{a:a,dur:c.e.dur+.9});
      c.viseArt=c.fx('viseSteel',{a:a,dur:c.e.dur+.97});
    },
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.skp===c.vise.pose)c.v.skp=null;
      if(c.v&&c.v.lunge===c.vise.lunge)c.v.lunge=null;
    }
  });
});

function pivot(g,x,y,r,big){
  oval(g,x,y,r,r,ink);oval(g,x,y,r*.8,r*.8,big?gold:pale);
  oval(g,x,y,r*.61,r*.61,wine);oval(g,x,y,r*.37,r*.37,red);
  oval(g,x-r*.12,y-r*.12,r*.18,r*.18,white);
}
// 약해진 무기는 손목에 채운 쇠테가 끌어당긴다. 공격과 걸음에 맞춰 끊어진 고리가 흔들린다.
function cuff(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=M.wrist(a,name,pose),still=v.calmN,h=!still&&w.hit,l=!still&&w.lunge;
  var rush=l?sin(pi*sat(l.t)):0,walk=!still&&w.t<1?sin(pi*w.t)*(step===1?-1:1):0;
  place(g,q.x,q.y,q.angle+.4*walk+.89*rush-(h?.63*sin(pi*h.t):0),q.z*.65);
  poly(g,ink,[-6,-5,3,-6,6,-3,5,4,0,6,-6,3]);
  poly(g,edge,[-5,-3,1,-5,5,-3,4,3,-1,4,-5,2]);
  poly(g,a.big?hot:red,[-5,-3,-3,-4,4,3,1,4]);
  poly(g,white,[-5,-3,-3,-4,3,2]);
  oval(g,2,-2,1.8,1.8,a.big?gold:rose);
  var x=5*rush+2*walk;
  stroke(g,3,3,x+7,10,-4,4,iron,pale);
  stroke(g,x+7,10,x+9,5,-3,4,red,white);
  g.restore();
}
// 양쪽 턱에 짧은 쇳조각 둘씩을 꿴다. 두 마디가 다른 각도로 감긴다.
function jaw(g,k,big,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.translate(1,4);g.rotate(.85-.8*k);
    poly(g,ink,[-4,-5,7,-4,15,0,16,6,8,7,-4,3]);
    poly(g,edge,[-2,-4,6,-3,14,1,13,5,8,6,-2,2]);
    poly(g,pale,[-2,2,9,4,14,2,13,5,8,6]);
    poly(g,iron,[0,-2,7,-1,13,2,8,3,1,1]);
    g.translate(12,3);g.rotate(.11-1.38*k);
    poly(g,ink,[-3,-4,10,-3,15,-10,15,1,9,5,-3,4]);
    poly(g,big?gold:rose,[-1,-3,11,-2,14,-7,13,1,8,4,-2,2]);
    poly(g,iron,[-1,-2,10,-1,12,-3,11,1,7,3,0,2]);
    poly(g,red,[-1,-3,10,-2,14,-7,10,0,4,0]);
    if(!small)pivot(g,0,0,3.5,big);
    g.restore();
  }
}
function forged(g,k,big,small,winding){
  poly(g,ink,[-16,-9,-5,-7,0,-10,7,-4,7,6,0,11,-7,7,-16,9]);
  poly(g,iron,[-14,-6,-7,-5,1,-8,5,-2,6,5,0,9,-7,5,-14,6]);
  poly(g,big?gold:pale,[-16,-9,-11,-7,-12,6,-16,9]);
  poly(g,red,[-9,-4,-3,-7,-6,2,0,1,-6,8,-5,4,-9,4]);
  if(winding===null)jaw(g,k,big,small);
  else{
    // 쇠손을 보낸 다음에는 손잡이만 남기고 사슬을 감는다.
    place(g,0,0,winding,1);
    oval(g,0,0,9,9,ink);oval(g,0,0,8,8,big?gold:pale);
    for(var i=0;i<3;i++){
      g.rotate(2*pi/3);poly(g,iron,[-5,-5,-2,-12,4,-9,5,-4]);
      poly(g,red,[-3,-5,-2,-10,4,-8,2,-5]);
    }
    g.restore();
  }
  pivot(g,0,0,6,big);
}
function live(w){return w&&!w.gone&&!w.u.veil&&!w.u.dead;}
// 쇠손은 첫 묶임부터 원래 풀리는 시각까지만 남는다. 도중에 시전을 끊어도 묶임은 이어진다.
function grip(g,v,a,pin){
  var z=v.vu[pin.id],left=pin.until-v.sim.t;
  if(!live(z)||left<=0||z.u._wHoldT!==pin.until)return;
  var t=v.gclk-pin.at,still=v.calmN;
  var k=still?1:out(t/.2)*sat(left/.24);
  place(g,z.x*16+8-a.s*(29-16*k),z.y*16+3,0,still?.77:1);
  g.globalAlpha*=sat(left/.13);
  g.scale(a.s,1);jaw(g,.12+.59*k,a.big,M.compact(v));pivot(g,1,0,4,a.big);
  g.restore();
}
function cord(g,x,y,u,z,k,small){
  var dx=u-x,dy=z-y,d=Math.sqrt(dx*dx+dy*dy);
  if(d<1)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  stroke(g,0,0,d,0,-k,5,ink,red);
  if(!small)for(var j=1;j<d/8;j++){
    var f=j*8/d;
    place(g,j*8,-k*f*(1-f)*2,Math.atan2(-k*2*(1-2*f),d),1);
    if(j%2){
      oval(g,0,0,4.1,2.6,ink);oval(g,0,0,3.6,2,pale);oval(g,0,0,2.1,.9,wine);
    }else stroke(g,-4.7,0,4.7,0,0,2.6,red,white);
    g.restore();
  }
  g.restore();
}
// 발밑 그림자의 물결은 공격 박자마다 작아져 쇠손 밑으로 감긴다.
X.kind('viseCord',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=v.vu[a.target];if(!w||!live(z)||v.calmN)return;
  var d=a.end?v.gclk-a.end.at:0;if(d>.64)return;
  var n=a.beats.length,b=a.beats[n-1],t=v.gclk-a.at,small=M.compact(v);
  var k=b?1-ramp((v.gclk-b.at)/.18):0;
  var x=z.x*16+8,y=z.y*16+5;
  g.save();g.globalAlpha*=sat(1-d/.64);
  cord(g,w.x*16+8,w.y*16+4,x,y,a.s*(13-11*k),small);
  place(g,x,y,0,1);g.scale(1,.6);
  g.globalAlpha*=.65;
  oval(g,0,0,20+8*k,21+8*k,ink);
  if(!small)for(var i=0;i<3;i++){
    var q=(t*1.6+i/3)%1,r=38-32*q;
    place(g,0,0,t*3+i,r/18);g.globalAlpha*=sin(pi*q);
    for(var j=0;j<4;j++){
      g.rotate(pi/2);
      stroke(g,-15,-10,10,-15,-11,4,j%2?wine:edge,q>.65?red:rose);
    }
    g.restore();
  }
  g.restore();g.restore();
}});
// 두 반달을 접은 채 던지고, 표적에서 펼친 뒤 손안으로 되감는다.
function hooks(g,q,big){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,s);g.translate(4+q*4,0);g.rotate(.85-.89*q);
    poly(g,ink,[-6,2,1,-7,15,-7,25,0,13,-1,9,5,2,9]);
    poly(g,red,[-5,1,1,-6,15,-6,23,-1,12,-2,8,5,1,7]);
    poly(g,white,[-5,1,1,-6,15,-6,23,-1,13,-4,3,-3,1,2]);
    poly(g,iron,[-4,1,3,-2,13,-3,7,3,0,6]);
    poly(g,big?gold:rose,[0,3,8,-2,5,2,1,5]);
    g.restore();
  }
  pivot(g,0,0,5,big);
}
function arc(g,v,a,z,last,t){
  var f=t/(last?.5:.55);if(f<=0||f>=1)return;
  var p={tid:z.u.id,r:last?(a.big?30:24):(a.big?26:21),w:last?(a.big?8:6):(a.big?7:5.5),
    a0:a.ang+pi*(last?-.4:.9),sw:pi*(last?1.9:1.6)};
  g.save();X.KINDS.vader_arc.draw(g,p,f,v.time,v);g.restore();
}
X.kind('viseSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(v.sim.result)return;
  for(var i=0;i<a.pins.length;i++)grip(g,v,a,a.pins[i]);
  var w=M.visibleCaster(v,a);if(!w)return;
  var z=v.vu[a.target],n=a.beats.length,b=a.beats[n-1],still=v.calmN,small=M.compact(v);
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var k=still?.6:b?1-ramp((v.gclk-b.at)/.21):ramp(t/a.times[0])*.41;
  var x=w.x*16+8+a.s*5,y=w.y*16+3;
  if(d<.78){
    place(g,x+a.s*(9+4*k),y-6-6*k,0,still?.54:.81);
    g.scale(a.s,1);g.rotate(-.46+.65*k);g.globalAlpha*=sat((.78-d)/.24);
    forged(g,.22+.77*k,a.big,small,a.pins.length?(still?0:t*7+k):null);
    g.restore();
  }
  if(!live(z)||still)return;
  var u=z.x*16+8,h=z.y*16+2;
  if(b&&b.hits.length&&k){
    place(g,u,h,a.ang+(n%2?1:-1)*.75,1);
    stroke(g,-12,0,19,0,0,6*k,red,white);g.restore();
  }
  if(a.sweep)arc(g,v,a,z,false,v.gclk-a.sweep.at);
  if(!a.end||!a.end.hits.length)return;
  arc(g,v,a,z,true,d-.33);
  if(d>=.73)return;
  var q=d/.73,go=out(2*Math.min(q,1-q)),lift=sin(pi*q),spin=(a.big?27:21)*q;
  place(g,x+(u-x)*go,y+(h-y)*go-12*lift,a.s*spin,(a.big?.96:.78)*(.56+.44*lift));
  g.globalAlpha*=sat((1-q)*8);
  if(!small)for(i=-1;i<=1;i+=2)stroke(g,23*i,-3*i,-5*i,-23*i,27,8,wine,red);
  hooks(g,lift,a.big);g.restore();
}});

M.solo.darthvader={floor:0,delay:.16,span:.93,
  scene:function(g,p){
    var a=p.vise;if(!a||a.cut||a.end)return;
    var h=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*22,p.y-28*h,p.x,p.y+5,s*17,5*h,iron,rose);
  },
  draw:function(g,p,t,v){
    var a=p.vise,w=a&&M.visibleCaster(v,a);if(!w||!a.end||v.calmN)return;
    // 약해진 손목에서 빠진 고리만 쇠손으로 되돌아온다.
    for(var i=0;i<a.weak.length;i++){
      var z=v.vu[a.weak[i]],r=z&&M.worn(v,z,'smudge');if(!r||r.a!==a)continue;
      var q=ramp((t-i*.053)/.78),h=sin(pi*q);if(h<.02)continue;
      var x=z.x*16+8,y=z.y*16+5,tx=w.x*16+8+a.s*8,ty=w.y*16+2;
      place(g,x+(tx-x)*q,y+(ty-y)*q-h*(21+5*(i%3)),q*pi*3,h);
      oval(g,0,0,7,4,ink);oval(g,0,0,6,3,i%2?red:gold);oval(g,0,0,4,1.7,iron);
      stroke(g,-3,-3,4,-3,-1,2,white,rose);g.restore();
    }
  }
};
})(DS);
