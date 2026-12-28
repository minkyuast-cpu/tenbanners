// 빙하의 용골이 먼저 땅을 찍는다. 각성은 깨진 등성이를 양옆으로 세운 다음 물로 쓸어낸다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#101945',deep='#18367f',sea='#1559b2',blue='#158ddd',aqua='#3fdffe',ice='#acfaff',white='#faffff';
function read(c,ev,i){
  var a=c.icekeel,e=ev[i],v=c.V,b={at:v.gclk,hits:[],tracks:[],loss:[]};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push({x:w.x*16+8,y:w.y*16+4,n:-h.v});
    if(h.t==='status'&&h.s==='wet'&&M.activeStatus(c,w,ev,i,0))M.clasp(c,w,'st','wet',drench);
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.tracks.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(a.beats.length===1){
    c.boom('iceBreak').shake(a.big?.44:.35).stop(b.hits.length?.073:.03);
    if(!c.calm)c.light(a.x/16-.5,a.y/16-.5,49,ice,.73,.32);
  }else if(e.last)c.boom('water').shake(.31).stop(b.hits.length?.054:.026);
  else c.sfx('iceShot').shake(.14);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sindbad',big),{tier:big?5:4,guest:'sindbad',own:1,
    motion:big?'빙하가 두 번 뒤집히고 녹은 물이 덮친다':'눈 덮인 빙하를 떨어뜨려 산산이 깨뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(ice).dim(c.e.dur+.08).sfx('freeze');
      M.windup(c,'rise',.4,3);
      var q=c.V.sim.sq.find(function(o){return o.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var a=M.bindCast(c,'icekeel',read,{beats:[],x:x*16+8,y:y*16+10,big:big,
        head:c.e.fall+M.beatTimes(c.S)[0],s:x<c.ux?-1:1,ox:c.ux*16+8,oy:c.uy*16+11});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('iceShelf',{a:a,dur:c.e.dur+.88});
      c.fx('iceKeel',{a:a,dur:c.e.dur+.71});
    },cancel:M.cancelCast
  });
});
function gleam(g,x,y,r){
  poly(g,white,[x-r,y,x-1,y-1,x,y-r*1.4,x+1,y-1,x+r,y,x+1,y+1,x,y+r*1.4,x-1,y+1]);
}
function shard(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,deep,[-5,1,-3,-8,2,-16,5,-5,3,3,-2,5]);
  poly(g,blue,[-4,1,-2,-8,2,-15,4,-5,2,2,-1,4]);
  poly(g,aqua,[-4,1,-2,-8,2,-15,0,-4,-2,3]);
  poly(g,white,[-4,1,-2,-8,2,-15,0,-7,-1,-8]);
  poly(g,ice,[-2,3,3,-4,2,1]);
  g.restore();
}
// 단면 아래 층마다 갇힌 기포와 푸른 얼음. 눈 쌓인 턱부터 고드름을 매단다.
function berg(g,x,y,z,r,big,d,small){
  place(g,x,y,r,z);g.scale(1+.22*d,1-.43*d);
  poly(g,ink,[-34,-12,-26,-24,-7,-31,11,-30,32,-20,35,5,27,22,3,33,-21,26,-31,15]);
  poly(g,ice,[-33,-12,-25,-23,-7,-30,11,-29,31,-19,34,5,26,21,3,32,-20,25,-30,15]);
  poly(g,blue,[-31,-13,8,-6,30,-18,32,5,25,20,3,30,-20,23,-28,14]);
  poly(g,sea,[-29,0,-24,10,-14,13,-8,1,-9,13,5,17,2,29,-20,23,-28,13]);
  poly(g,deep,[8,-6,30,-18,32,4,25,20,3,30]);
  poly(g,sea,[10,-4,29,-16,24,6,21,4,17,16,15,5,5,25]);
  poly(g,blue,[10,-4,26,-12,18,-4,12,11]);
  poly(g,aqua,[-31,-13,8,-6,6,15,2,-2,-8,7,-18,7,-12,-4,-24,3,-26,-5,-28,11]);
  poly(g,ice,[-29,-11,-8,-6,-23,-4,-26,2]);
  poly(g,aqua,[-24,14,-12,16,-10,13,-10,17,3,21,13,14,4,25,-16,21]);
  poly(g,ice,[8,-7,4,29,5,-4,-9,-5]);
  poly(g,white,[7,-7,24,-15,9,-4,6,14]);
  poly(g,white,[-32,-13,-25,-22,-7,-29,10,-28,31,-18,8,-5,-11,-7,-12,-5,-22,-8,-27,-8,-30,-3]);
  poly(g,ice,[-29,-14,-23,-20,-8,-26,10,-26,26,-18,7,-8,-7,-10,1,-13,-13,-12]);
  poly(g,aqua,[-15,-20,-7,-22,0,-19,17,-20,10,-16,-5,-15]);
  poly(g,white,[-25,-16,-7,-25,10,-24,-10,-20,-16,-15]);
  poly(g,white,[-23,-9,-17,-8,-21,3,-21,-6,-24,-2]);
  poly(g,ice,[19,-11,24,-14,20,-2,19,-9,15,1]);
  poly(g,deep,[-25,-21,-14,-18,-17,-15,-9,-9,-12,-3,-11,1,-16,12,-14,2,-15,-3,-11,-9,-20,-15,-17,-17]);
  poly(g,white,[-10,-8,-13,-3,-12,2,-16,12,-11,3,-2,-2,-10,1,-11,-3]);
  if(big){
    shard(g,-7,-18,-.33,.88);
    shard(g,5,-17,.22,1.3);
    shard(g,13,-16,.58,.85);
  }
  if(!small){
    g.fillStyle=ice;
    g.fillRect(-24,8,2,2);g.fillRect(-21,6,1,1);g.fillRect(-2,9,2,2);g.fillRect(17,12,2,2);
    gleam(g,7,-6,5);gleam(g,-22,20,3);
  }
  if(d){
    poly(g,white,[3,30,1,9,-5,5,0,-4,5,5,25,-1,6,10,19,16,5,14]);
    poly(g,ice,[0,17,-10,17,-27,5,-15,18,-18,23,-11,19,0,23]);
  }
  g.restore();
}
function droplet(g,x,y,k){
  oval(g,x,y,k,k*1.32,sea);
  oval(g,x,y-k*.2,k*.84,k,aqua);
  oval(g,x-k*.3,y-k*.6,k*.42,k*.47,white);
}
// 발밑의 고인 물과, 몸을 돌리거나 공격할 때 튀는 소맷물은 젖음이 풀리면 함께 사라진다.
function drench(g,a,w,v,front,name,pose,step){
  var q=v.calmN?.58:((v.gclk-a.end.at)*1.6+w.u.y*.19)%1;
  var r=v.calmN?0:pose==='atk'?4:pose==='hit'?3:step?2:w.skid?1:0;
  oval(g,0,.1,6+r*.5,1.3,deep);
  stroke(g,-7-r,-1,6,0,3,2.1,blue,ice);
  droplet(g,-5-q*r,-10+9*q*q,1.55);
  if(!M.compact(v))droplet(g,5+r*(1-q),-6+6*q*q-r,1.2);
}
function shelf(g,x,y,z,r){
  place(g,x,y,r,z);
  poly(g,sea,[-10,-3,2,-6,11,-3,9,3,0,6,-9,4]);
  poly(g,aqua,[-10,-3,2,-6,11,-3,8,1,-1,4,-9,2]);
  poly(g,ice,[-10,-3,2,-6,11,-3,0,-2,-4,1]);
  poly(g,white,[-10,-3,2,-6,-4,-3,-9,1]);
  g.restore();
}
X.kind('iceShelf',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var h=v.calmN?.72:sat(t/a.head),q=v.calmN?.5:n?out((v.gclk-a.beats[n-1].at)/.38):h;
  var x=a.x,y=a.y,r=n?29+10*q:9+21*h,small=M.compactCast(v),i;
  g.save();g.globalAlpha*=1-ramp(d/.86);
  g.save();g.globalAlpha*=n?.8:.58;
  oval(g,x,y,r+3,r*.57,ink);oval(g,x,y,r,r*.51,n>2?blue:deep);g.restore();
  if(!n){
    for(i=1;i<=5;i++){
      var k=i/6;
      if(k<2*h)shelf(g,a.ox+(x-a.ox)*k,a.oy+(y-a.oy)*k,.42+.13*sin(i),i*.61);
    }
  }
  var count=small?6:11;
  for(i=0;i<count;i++){
    var l=i*2*pi/count,cr=cos(l),sr=sin(l),m=n?r*(.77+.2*sin(i*7)):r;
    if(n)stroke(g,x,y,x+cr*m,y+sr*m*.6,sin(4*i)*8,3.2,blue,white);
    shelf(g,x+cr*m,y+sr*m*.6,(n?.77:.19+.25*h)+.12*cr,sr*.48);
  }
  if(a.end)a.end.tracks.forEach(function(o){
    stroke(g,o.x,o.y,o.x+o.dx*out(d/.23),o.y+o.dy*out(d/.23),0,6,sea,ice);
  });
  g.restore();
}});
// 얼음이 밀어 올린 물기둥. 파도의 끝이 공중에서 꺾일 때 거품이 먼저 떨어진다.
function crest(g,x,y,s,h,k,small){
  place(g,x,y,.06*s,k);g.scale(s,1);
  poly(g,deep,[-17,3,-4,-7,6,-21,16,-29,25,-29,29,-22,23,-24,18,-18,13,-5,5,1]);
  poly(g,blue,[-16,2,-3,-7,7,-21,16,-28,24,-28,28,-23,22,-25,16,-19,13,-9,6,-2]);
  poly(g,aqua,[-16,2,-2,-9,6,-22,13,-26,12,-30,21,-27,25,-30,30,-22,24,-23,17,-24,13,-17,11,-20,4,-7,2,-12]);
  poly(g,white,[-3,-7,6,-22,14,-26,9,-32,21,-28,28,-33,25,-28,30,-24,21,-26,20,-23,14,-24,10,-20,8,-21]);
  stroke(g,-11,3,16,-18,5,3,aqua,ice);
  if(!small){
    droplet(g,29+5*h,-27-7*h,2.3);droplet(g,37,-20-5*h,1.5);
    droplet(g,11,-36+4*h,1.7);
  }
  g.restore();
}
function split(g,a,n,q,small){
  var x=a.x,y=a.y,s=a.s,r=out(q),k=sin(pi*(.14+.86*q)),i;
  if(n===1){
    for(i=-1;i<=1;i+=2){
      shard(g,x+i*(17+20*r),y+8,i*.51,k*1.44);
      shard(g,x+i*(9+14*r),y+11,i*.22,k*.89);
    }
    return;
  }
  if(n===2){
    // 첫 여진. 중심에서 양쪽으로 두 파도가 물러난다.
    for(i=-1;i<=1;i+=2)crest(g,x+i*27*r,y+3,i,r,k*(i===s?1.28:.94),small);
  }else if(n===3){
    // 두 번째 여진은 다시 안으로 모여 빙벽을 들어 올린다.
    for(i=-2;i<=2;i++){
      var m=2-Math.abs(i);
      shard(g,x+i*(16-10*r),y+6-m*3,.29*i-.47*s*r,(1.38+.55*m)*k);
    }
    for(i=-1;i<=1;i+=2)stroke(g,x+i*40,y+4,x,y-19*r,i*21,10*k,blue,ice);
  }else{
    for(i=-1;i<=1;i+=2){
      crest(g,x+i*29*r,y+10,i,1-r,k*1.21,small);
      stroke(g,x,y-27,x+i*65*r,y+13,i*31,11*k,blue,white);
    }
  }
}
function burst(g,a,q,small){
  var count=small?6:a.big?17:12;
  for(var i=0;i<count;i++){
    var l=i*2.4,r=12+(18+i%3*12)*out(q),x=a.x+r*cos(l);
    var y=a.y-11+sin(l)*r*.46-(19+i%4*7)*4*q*(1-q)+14*q;
    shard(g,x,y,l+q*5,(.62+.18*cos(i))*(1-q*q));
  }
}
// 손에서 솟은 작은 결정이 목표 위에서 맞물린다. 몸통이 떨어질수록 가장자리의 작은 조각은 뒤처진다.
function fall(g,a,k,small){
  var q=out(k/.48),z=a.big?1.34:1,r=sat((k-.48)/.52),d=1-r*r;
  var x=a.ox+(a.x-a.ox)*q,y=a.oy+(a.y-a.oy)*q-(17*z+29*d)*q-5;
  var i,s=a.s;
  if(k<.48){
    for(i=-1;i<=1;i++)shard(g,x+i*(19-12*q),y+9+5*sin(i),i*.34-.5*s*(1-q),.55+q);
  }
  if(k>.26){
    var scale=z*(.12+.88*ramp((k-.26)/.47));
    if(!small)for(i=-2;i<=2;i++){
      var dx=12*i*scale,dy=y-14*scale;
      stroke(g,x+dx,dy,x+dx-5*s,dy-47*r-6,1,3*r,blue,white);
      if(i)shard(g,x+dx*1.52,y+11*sin(8*k+i),i+4*k,.42);
    }
    berg(g,x-5*s*d,y+5*r*r,scale,-s*d*.31,a.big,0,small);
  }
}
X.kind('iceKeel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,small=M.compactCast(v),still=v.calmN;
  if(!n){
    fall(g,a,still?.84:sat((v.gclk-a.at)/a.head),small);
    return;
  }
  var b=a.beats[n-1],age=v.gclk-b.at,dur=n===1?.54:n===4?.68:.41;
  if(age>=dur)return;
  var q=still?.44:sat(age/dur),k=out(q),x=a.x,y=a.y,z=a.big?1.34:1;
  g.save();g.globalAlpha*=1-ramp((age/dur-.61)/.39);
  if(n===1){
    var crush=still?.9:out(age/.16);
    if(age<.24){
      g.save();g.globalAlpha*=1-ramp((age-.065)/.175);
      berg(g,x,y-17*z+8*crush,z,0,a.big,crush,small);g.restore();
    }
    if(age>.065)burst(g,a,still?.34:(age-.065)/.475,small);
  }
  split(g,a,n,q,small);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],s=i%2?1:-1;
    gleam(g,h.x+s*6*k,h.y-9*k,9*(1-q));
    if(!small)shard(g,h.x-s*13*k,h.y+7*k-10*sin(pi*q),-s*(2*q+.38),.63*(1-q));
  }
  for(i=0;i<b.loss.length;i++){
    var o=b.loss[i];
    stroke(g,o.x-3,o.y,o.x+3,o.y+14*q,1,.11*o.n,deep,aqua);
    droplet(g,o.x+3,o.y+14*q,1.7);
  }
  g.restore();
}});
M.solo.sindbad={floor:1,delay:.055,span:.84,
  scene:function(g,p){
    var a=p.icekeel;if(!a||a.cut||!a.big||a.beats.length)return;
    var t=p.t/a.head;
    for(var i=1;i<=6;i++){
      var k=i/7,r=sin(pi*sat((t-k*.48)/.52));
      if(r>0)shard(g,a.ox+(a.x-a.ox)*k,a.oy+(a.y-a.oy)*k,.28*a.s,r*(.73+i%3*.25));
    }
  },
  // 물에 뜬 빙판은 두 쪽으로 흩어지고 뒤의 포말만 제자리로 돌아온다.
  draw:function(g,p,t,v){
    var a=p.icekeel;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    var q=out(t),h=sin(pi*t);
    for(var i=-1;i<=1;i+=2){
      var x=a.x+i*(9+42*q),y=a.y+15-8*h;
      stroke(g,x,y,a.x+i*(4+34*(1-t)),a.y-10,i*25,7*h,sea,ice);
      shelf(g,x,y,1.18-.72*t,i*(.1+.5*t));
      shelf(g,x-i*11,y+7,.68-.49*t,-i*.49);
      droplet(g,x+i*4,y-14*h,1.8);
    }
  }
};
})(DS);
