// 칠흑의 씨앗이 바늘로 뻗고, 닿은 줄 끝에 유리꽃이 열린다. 각성은 다섯 번째 찌르기에 꽃받침까지 뒤집힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var black='#100f29',navy='#232177',blue='#214ddd',iris='#6c88ff',sky='#18bfff',
    ice='#8cf9ff',snow='#f4ffff',peach='#ff967c',honey='#ffefab';
function read(c,ev,i){
  var a=c.lily,v=c.V,b=M.pierceBeat(c,ev,i,scar);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx('zap');return;}
  c.boom('thunder').sfx('star');
  if(v.calmN)return;
  c.shake(a.big?.41:.28).stop(a.big?.075:.057);
  c.light((a.x+a.dx*a.len-8)/16,(a.y+a.dy*a.len-8)/16,a.big?49:38,sky,.74,.36);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('bam',big),{guest:'bam',tier:big?5:4,own:1,
    motion:big?'다섯 번 비틀어 찌르고 겹꽃 뒤집기':'검은 바늘 끝에 유리꽃 피우기',
    cast:function(c){
      var times=M.beatTimes(c.S);
      D.WI_FXH.con(c);c.dim(c.e.dur+.56).castPose(ice).sfx('dark');
      M.windup(c,'back',times[0],big?4:2);
      var a=M.bindPierce(c,'lily',read,big,times);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('lilyBed',{a:a,dur:c.e.dur+1.65});
      c.fx('lilySpine',{a:a,dur:c.e.dur+1.21});
    },cancel:M.cancelCast
  });
});
// 철편이 들뜬 틈에 끼인 파편. 걸음에 걸리고 무기를 내밀 때 뒤로 누우며 맞을 때 갈라진다.
function scar(g,a,w,v,front,name,pose,step){
  var foot=v.calmN?0:step===1?1:step===2?-1:0;
  var strike=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4-1.6*strike,-5+foot-hit,-.3+.19*foot-.56*strike,.79);
  poly(g,black,[-5,-4,3,-5,5,1,1,6,-4,3]);
  poly(g,navy,[-4,-3,2,-4,4,1,1,4,-3,2]);
  poly(g,iris,[-4,-3,2,-4,2,-2,-3,0]);
  for(var s=-1;s<=1;s+=2){
    place(g,s*1.6*hit,0,s*(.17+.5*hit),1);
    poly(g,s===1?ice:sky,[0,2,-5,-2,-7,-7,-2,-4]);g.restore();
  }
  poly(g,a.big?honey:snow,[1,-3,-1,0,2,0,0,5,4,-1,1,-1]);g.restore();
}
function seed(g,k){
  oval(g,0,0,k*1.18,k,black);oval(g,0,0,k*1.08,k*.9,sky);
  oval(g,k*.07,0,k*.93,k*.82,black);
  oval(g,-k*.21,-k*.46,k*.37,k*.19,iris);oval(g,-k*.35,-k*.5,k*.23,k*.13,snow);
}
// 갈라진 끝과 접힌 안쪽 면은 꽃봉오리가 벌어지면서 드러난다.
function petal(g,inner,small){
  poly(g,black,[0,-1,7,-7,17,-10,29,-8,41,-2,35,0,38,4,26,9,17,10,6,5]);
  poly(g,inner?blue:navy,[2,-1,8,-6,17,-8,28,-7,38,-2,32,0,36,3,25,7,16,8,6,4]);
  poly(g,inner?sky:iris,[2,-1,11,-5,21,-7,29,-6,38,-2,24,-3,19,-1,12,0]);
  poly(g,inner?ice:sky,[6,1,19,-1,30,-1,34,3,24,6,18,6,24,3]);
  if(!small){
    poly(g,snow,[10,0,21,-5,32,-4,24,-3,18,0]);
    poly(g,ice,[24,6,32,2,34,3,29,6]);
  }
}
function blossom(g,t,big,small){
  var open=out(t/.34),release=ramp((t-.58)/.91);
  for(var j=0;j<2;j++){
    var n=big?5:7,angle=(big&&j?-1:1)*(.54*open+.63*release)+j*pi/n;
    var length=(j?.63:1)*open*(1-.76*release);
    for(var i=0;i<n;i++){
      var theta=angle+2*pi*i/n,spread=release*(i%2?41:54);
      place(g,spread*cos(theta),spread*sin(theta)+17*release*release,theta+release*(i%2?2:-2),length);
      var fold=big?sin(pi*(ramp((t-.07*j)/.42))):0;
      g.scale(big?1.13:1,big?1.52-1.3*fold:.94);
      petal(g,j,small);g.restore();
    }
  }
  seed(g,(big?9:6)*open*(1-release));
}
X.kind('lilyBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.end||!M.visibleCaster(v,a)||!a.len||v.calmN)return;
  var t=v.gclk-a.end.at;if(t>1.55)return;
  place(g,a.x,a.y-1,a.angle,1);
  var k=1-ramp(t/.72),small=M.compactCast(v);
  if(k>0)for(var s=-1;s<=1;s+=2)
    stroke(g,1,0,a.len,0,s*(18+23*out(t/.68)),8*k,navy,s>0?ice:iris);
  g.translate(a.len,0);g.rotate(-a.angle);g.globalAlpha*=1-ramp((t-.79)/.72);
  blossom(g,t,a.big,small);g.restore();
}});
// 가속하는 매 박자에 끌어당긴 바늘의 옆날이 번갈아 튕겨 오른다.
function spear(g,n,flip,size,small){
  g.save();g.scale(n/80,size*flip);
  poly(g,navy,[1,0,16,-6,44,-4,68,-5,86,0,73,4,38,3,12,6]);
  poly(g,black,[1,0,16,-4,34,-2,69,-4,84,0,73,3,38,1,12,5]);
  poly(g,sky,[7,0,33,-1,67,-3,84,0,63,-1,30,1]);
  poly(g,snow,[14,0,69,-2,82,0,64,0]);
  poly(g,ice,[33,1,58,0,71,2,50,2]);
  if(!small){
    poly(g,black,[14,-3,35,-10,40,-6,63,-9,70,-6,85,-9,70,-3,62,-6,36,-3,33,-7]);
    poly(g,ice,[17,-4,34,-9,39,-5,62,-8,69,-5,79,-7,69,-4,62,-7,38,-4,34,-8]);
  }
  g.restore();
}
function shard(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,navy,[-8,-1,-2,-3,-5,-7,4,-1,8,0,2,2,5,7,-4,1]);
  poly(g,ice,[-6,-1,0,-2,-3,-5,3,-1,7,0,0,1,3,5,-3,1]);
  poly(g,snow,[-4,0,1,-1,4,0,-1,1]);g.restore();
}
function scatter(g,a,b,t,v){
  var q=sat(t/.22);if(q>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    shard(g,w.x*16+8,w.y*16+9,a.angle+(i%2?-.84:.84),1-q*q);
  }
}
// 게이지가 실제로 오른 동료를 향해 씨앗이 되돌아간다. 출발점은 마지막 칸이다.
function returnSeeds(g,a,t,v){
  for(var i=0;i<a.gifts.length;i++){
    var gift=a.gifts[i],w=v.vu[gift.id];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var x=a.x+a.dx*a.len,y=a.y+a.dy*a.len-1,tx=w.x*16+8,ty=w.y*16+6;
    var k=ramp(t),h=sin(pi*t),r=Math.atan2(ty-y,tx-x);
    place(g,x+(tx-x)*k,y+(ty-y)*k-h*(i%2?30:-21),r-.62*cos(t*pi),.18+.1*gift.n/30);
    petal(g,true,true);oval(g,31,0,6,4,honey);g.restore();
  }
}
X.kind('lilySpine',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.len)return;
  var n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compactCast(v);
  var t=a.end?v.gclk-a.end.at:0,d=b?v.gclk-b.at:0;
  if(still&&t>.18)return;
  if(t<.66){
    var first=a.times[0],charge=still?1:out((v.gclk-a.at)/first),fold=still?0:ramp((t-.12)/.44);
    var reach=still?a.len:!n?a.len*(.22+.55*charge):a.end?a.len*(1-fold):a.len*(1-.24*sin(pi*sat(d/(a.times[n]-a.times[n-1]))));
    place(g,a.x,a.y-1,a.angle,1);
    if(fold<1){
      spear(g,reach,still||n%2?1:-1,(a.big?1.12:.9)*(1-fold),small);
      g.translate(Math.min(8,reach),0);seed(g,(8-3*charge)*(1-fold));
    }
    g.restore();
  }
  if(still)return;
  if(b)scatter(g,a,b,d,v);
  if(!a.big&&a.end&&t>.28&&t<.93)returnSeeds(g,a,(t-.28)/.65,v);
}});
M.solo.bam={floor:0,delay:.04,span:1.06,
  scene:function(g,p){
    var a=p.lily,w=a&&a.source;if(!w||a.end||a.cut||w.gone||w.u.dead||w.u.veil)return;
    place(g,a.x,a.y-1,a.angle,1);
    var n=a.taps.length;
    for(var s=-1;s<=1;s+=2){
      place(g,1,4*s,s*(pi-.41-n*.19),.42);petal(g,true,true);g.restore();
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.lily;if(!a||!a.end||v.calmN||!M.visibleCaster(v,a))return;
    returnSeeds(g,a,t,v);
    for(var i=0;i<a.plates.length;i++){
      var w=v.vu[a.plates[i]],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var q=sat((t-i*.04)/.84),k=sin(q*pi),s=i%2?1:-1;
      if(q>0&&q<1){
        place(g,w.x*16+8+s*8*k,w.y*16+9-16*k+q*q*17,q*s*4,.26*k);
        petal(g,false,true);oval(g,24,-3,8,3,peach);g.restore();
      }
    }
  }
};
})(DS);
