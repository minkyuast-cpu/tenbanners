// 비늘칼. 물기둥에서 솟은 두 물결이 차례로 줄을 훑는다. 젖음과 공격 강화는 받은 쪽에 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#091632',deep='#123677',blue='#155bcd',sea='#00a5ea',aqua='#07ded9',
  crest='#89fff4',white='#f7ffff',gold='#ffcb5d',pearl='#fff6b9',coral='#ff5f71';

function read(c,events,i){
  var e=events[i],v=c.V,a=c.fin,b={at:v.gclk,hits:[],drain:[],last:e.last};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff'&&M.bestow(c,events,i,'atk',carry))a.allies.push(h.id);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='magic')b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='status'&&h.s==='wet'){
      var sign=w.u.st.wet;
      if(sign&&(!c.ally||sign.by===a.id))M.clasp(c,w,'st','wet',drip);
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain.push({id:h.id,x:w.x*16+8,y:w.y*16+7,lost:-h.v});
  }
  if(e.t!=='beat')return;
  a.waves.push(b);
  // 물기둥과 물보라는 두 번만 솟는다. 움직여 끊은 뒤에는 예약한 물소리도 남기지 않는다.
  if(!c.calm){c.pose('back',.22,4);a.pose=c.v&&c.v.skp;}
  c.at(.25,function(){
    if(!M.visibleCaster(v,a))return;
    c.boom('water').shake(b.last?(a.big?.4:.3):.2);
    if(c.calm)return;
    c.light(c.cx,c.cy,34,sea,.6,.2);
    for(var j=0;j<Math.min(b.hits.length,6);j++){
      var z=b.hits[j];
      c.burst(z.x/16-.5,z.y/16-.8,[sea,white,deep],b.last?6:4,{spd:70,up:40,life:.5,grav:120,size:2});
    }
  });
  if(e.last)c.at(.75,function(){
    if(!M.visibleCaster(v,a))return;
    c.sfx('water');if(c.calm)return;
    for(var j=0;j<Math.min(4,b.hits.length);j++){
      var z=b.hits[j];
      c.fx('shock',{x:z.x/16-.5,y:z.y/16-.3,r0:4,r:20,w:3,c:white,dur:.4});
    }
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kisame',big),{guest:'kisame',own:1,tier:big?5:4,
    motion:big?'물 상어 떼를 보내고 아군에게 비늘칼 나누기':'비늘칼로 물기둥을 갈라 물 상어 두 번 보내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.S.beats[0]+.6).castPose(sea).sfx('water');
      if(!c.calm)c.pose('back',c.S.beats[0],3);
      var a=M.bindCast(c,'fin',read,{big:big,times:M.beatTimes(c.S),beats:[],waves:[],allies:[],
        x:c.ux*16+8,y:c.uy*16+8,ang:c.ang,dx:c.dx,dy:c.dy,len:c.S.len*16,s:c.dx<-.01?-1:1,
        pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
      c.fx('finWake',{a:a,dur:c.e.dur+1.12});
      c.fx('finBreach',{a:a,dur:c.e.dur+1.04});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.fin.pose)c.v.skp=null;
    }
  });
});

function drop(g,x,y,r,light){
  place(g,x,y,0,r);
  poly(g,ink,[-4,0,0,-8,4,0,3,3,0,5,-3,3]);
  poly(g,light?gold:sea,[-3,0,0,-6,3,0,2,3,-1,4,-3,2]);
  poly(g,light?pearl:crest,[-2,0,0,-5,1,0,-2,2]);
  oval(g,-1,0,1,1,white);g.restore();
}
// 첫 물결을 맞은 뒤 시전이 끊겨도 이미 젖은 몸에서 물은 계속 떨어진다.
function drip(g,a,w,v,front,name,pose,step){
  var t=v.calmN?.38:((v.gclk-a.at)*1.6+w.x*.31)%1,s=!v.calmN&&step===1?-1:1;
  drop(g,-5*s,-10+9*t,.47-.16*t,false);
  stroke(g,-6,-2,6,-3,4,1.8,blue,crest);
  if(!M.compact(v))oval(g,5*s,-8+4*t,.8,1.2,white);
}
// 손잡이부터 끝까지 겹친 비늘. 뒤쪽부터 한 장씩 펴며 비늘 아래 금빛 날을 드러낸다.
function scale(g,big){
  poly(g,ink,[-2,0,1,-6,12,-12,9,-5,14,-3,7,3]);
  poly(g,big?gold:aqua,[0,0,2,-5,10,-10,7,-4,11,-3,7,1]);
  poly(g,blue,[1,-1,4,-5,8,-8,6,-3,9,-2,6,0]);
  poly(g,white,[0,0,2,-5,10,-10,4,-4]);
}
function blade(g,big,k,small){
  var trim=big?gold:crest;
  poly(g,ink,[-11,-2,9,-3,36,-6,48,-2,37,7,7,5,-11,2]);
  poly(g,deep,[-9,-1,11,-1,36,-4,46,-2,36,5,10,4,-9,1]);
  poly(g,trim,[5,2,34,4,46,-2,36,6,5,4]);
  poly(g,white,[20,4,35,4,45,-1,35,5]);
  var n=small?3:5;
  for(var i=n-1;i>=0;i--){
    var q=i/(n-1);
    place(g,7+27*q,1-q*3,.54-sat(k*1.5-q*.5)*.76,small?1.18:1);
    scale(g,big);g.restore();
  }
  poly(g,ink,[0,0,3,-7,8,0,4,7]);
  poly(g,trim,[1,0,3,-5,7,0,4,5]);
  poly(g,white,[2,0,4,-2,5,0,4,2]);
}
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit;
  var cut=l?sin(pi*sat(l.t)):0,back=h?sin(pi*sat(h.t)):0,walk=!still&&w.t<1?sin(pi*w.t):0;
  var angle=(-1+q.angle-.4*back+.26*walk*(step===1?1:-1))*(1-cut);
  if(l)angle+=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))*cut;
  place(g,q.x,q.y,angle,q.z*(w.u.id===a.id?.35:.29)*(1+.34*cut));
  if(cut>.1&&!M.compact(v))stroke(g,4,-23,44,-4,-12,7*cut,sea,white);
  blade(g,true,.31+.69*cut+.21*walk,true);g.restore();
}

// 꼬리와 아래턱은 몸통에 묶고, 물 밖으로 솟을 때 벌렸다가 내려오며 닫는다.
function swimmer(g,big,q,small){
  var swing=sin(3*pi*q),trim=big?gold:aqua;
  place(g,-18,0,.49*swing,1);
  poly(g,ink,[5,-2,-2,-2,-13,-15,-10,0,-14,10,-3,3,5,2]);
  poly(g,blue,[4,-1,-3,-1,-11,-12,-8,0,-12,7,-3,2,5,1]);
  poly(g,trim,[-11,-12,-8,0,-12,7,-6,1]);g.restore();
  poly(g,ink,[-13,-2,-6,-8,-6,-17,3,-9,7,-5]);
  poly(g,deep,[-11,-3,-5,-8,-5,-15,6,-4]);
  poly(g,trim,[-5,-15,6,-4,1,-5]);
  poly(g,ink,[-22,1,-8,-6,6,-8,16,-5,24,0,17,2,5,2,8,5,-4,6,-16,2]);
  poly(g,blue,[-21,0,-8,-5,6,-7,16,-4,22,0,6,1,0,5,-14,1]);
  poly(g,sea,[-17,-1,-6,-5,6,-7,16,-4,4,-5,-6,-2]);
  poly(g,crest,[-18,0,-6,0,5,-1,21,0,5,2,4,5,-5,5]);
  poly(g,white,[-9,2,5,1,5,5,0,5]);
  var gap=sin(pi*ramp(q/.8));
  poly(g,coral,[5,1,20,.5,17,2+gap*9,6,3+gap*2]);
  place(g,5,1,.05+.74*gap,1);
  poly(g,ink,[-2,0,17,-1,15,2,3,5,-3,4]);
  poly(g,white,[-1,1,15,0,3,4,-2,4]);
  if(!small&&gap>.3)poly(g,white,[3,.4,4,-gap*2,6,.2,8,-gap*3,10,0,12,-gap*3,14,0,10,1]);
  g.restore();
  for(var i=0;i<4;i++){
    var x=6+3.6*i;
    poly(g,white,[x,.55,x+3,.55,x+2,1.5+2*gap]);
  }
  poly(g,ink,[8,-5,16,-2,11,-2]);oval(g,12,-3,1.2,.75,trim);
  poly(g,ink,[2,1,-9,11,-6,2]);poly(g,sea,[0,2,-7,9,-5,2]);
  poly(g,trim,[-7,9,-5,2,-3,2]);
  if(!small)for(i=0;i<3;i++)stroke(g,i*2-3,-5,i*2-2,1,-1,1.7,ink,trim);
}
function breach(g,a,b,d,v,i){
  var q=(d-i*.15)/(i?.67:.75);if(q<0||q>=1)return;
  // 큰 물결은 먼저 전열을 넘고, 두 작은 물결은 서로 다른 높이에서 뒤따른다.
  var small=M.compact(v),limit=Math.max(5,a.y-(v.cam?v.cam.y:0)-34);
  var h=i===1?-17:i===2?Math.min(36,limit):Math.min(25,limit);
  var len=a.len*(i?.84:.77)-10,dist=10+len*(q+.55*q*(1-q)),k=4*q*(1-q);
  var x=a.x+dist*a.dx,y=a.y-6+dist*a.dy-h*k;
  if(i&&Math.abs(a.dy)>.7)x+=(i===1?15:-15)*k;
  var angle=Math.atan2(a.dy*len-2*h*(1-2*q),a.dx*len);
  var swell=sat(q/.14)*sat((1-q)/.19);
  place(g,x,y,angle,(i?.81:b.last?1.82:1.54)*(.58+.42*swell));
  g.globalAlpha*=swell;
  if(a.s<0)g.scale(1,-1);
  g.save();g.globalAlpha*=.72;
  stroke(g,-39,10,6,1,4,7,blue,aqua);
  stroke(g,-34,-7,-4,-2,11,5,sea,white);
  g.restore();
  if(!small&&!i)for(var j=0;j<6;j++){
    var f=(q*2+j*.17)%1;
    oval(g,-13-32*f,6+sin(j*3.3+f*7)*9,2.9-f,1.4-f,crest);
  }
  swimmer(g,a.big,q,small||!!i);g.restore();
}
// 물기둥과 바닥의 물살은 적의 몸 아래로 흐르게 한다.
X.kind('finWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at;
  place(g,a.x,a.y+5,a.ang,1);
  g.globalAlpha*=.82*sat((1-d)/.3);
  for(var i=0;i<3;i++){
    var q=(t*1.7+i/3)%1;
    stroke(g,-8+i*8,i*3-5,a.len+6*q,i*4-5,14*sin(q*pi*2),11-2*i,blue,i===1?sea:crest);
  }
  g.restore();
  for(i=0;i<a.waves.length;i++){
    var b=a.waves[i],r=v.gclk-b.at;
    if(r>=1||r<=0)continue;
    place(g,a.x+12*a.dx,a.y+5+12*a.dy,0,1);
    var lift=out(r/.2)*sat((1-r)/.43);
    g.globalAlpha*=sat(lift*2);g.scale(a.s,1);
    for(var j=0;j<4;j++){
      var x=j*5-9,h=lift*(45+5*cos(13*r+j));
      stroke(g,x,1,x-7,-h,-14,15-j,blue,j===3?white:sea);
      oval(g,x-7,-h,6,3,j%2?white:crest);
    }
    g.restore();
  }
}});
X.kind('finBreach',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.beats.length,b=a.beats[n-1],d=b?v.gclk-b.at:0,still=v.calmN,small=M.compact(v);
  if(!a.end||d<.23){
    var t=v.gclk-a.at,cut=n&&!still?1-ramp(d/.2):0;
    var up=still?.55:ramp(t/a.times[0]);
    place(g,w.x*16+8+a.s*3,w.y*16+5,0,1);
    if(a.end)g.globalAlpha*=1-d/.23;
    g.scale(a.s,1);
    if(!small&&cut>.01)stroke(g,1,-37,35,5,-27,10*cut,sea,white);
    g.rotate(-1.65+.72*up+1.16*cut);
    g.scale(.67,.67);blade(g,a.big,up-.58*cut,small);g.restore();
  }
  if(still)return;
  // 물갈퀴가 갈라지는 곳은 방패에 완전히 막히지 않은 이번 박자의 피해 위치다.
  if(b&&d<.22)for(var j=0;j<b.hits.length;j++){
    var z=b.hits[j],q=d/.22,s=(j+n)%2?1:-1;
    stroke(g,z.x-7*s,z.y+5,z.x+(4+6*q)*s,z.y-6-16*q,11*s,9*(1-q),sea,white);
  }
  for(var i=0;i<a.waves.length;i++){
    var wave=a.waves[i],age=v.gclk-wave.at;
    if(age>1)continue;
    if(a.big&&wave.last&&!small){
      breach(g,a,wave,age,v,2);breach(g,a,wave,age,v,1);
    }
    breach(g,a,wave,age,v,0);
  }
}});

M.solo.kisame={floor:0,delay:.12,span:.94,
  scene:function(g,p){
    var a=p.fin;if(!a||a.cut||a.end)return;
    var k=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*(18+17*k),p.y+5,p.x,p.y-11,s*16,6*k,blue,crest);
  },
  draw:function(g,p,t,v){
    var a=p.fin;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    // 실제로 깎인 기력만큼 물방울이 솟고, 공격이 오른 아군 손으로 금빛 비늘이 날아간다.
    var i,q,h;
    for(i=0;i<a.end.drain.length;i++){
      var z=a.end.drain[i];
      q=ramp((t-i*.028)/.66);h=sin(pi*q);if(h<.01)continue;
      drop(g,z.x+(a.x-z.x)*q,z.y+2+(a.y-z.y)*q-h*35,(.4+z.lost*.01)*h,false);
    }
    for(i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'rally');if(!r||r.a!==a)continue;
      q=ramp((t-.14-i*.06)/.74);h=sin(pi*q);if(h<.01)continue;
      var x=w.x*16+8+(w.u.face<0?-4:4),y=w.y*16+3;
      var tx=a.x+(x-a.x)*q+sin(i*2+q*pi)*h*13,ty=a.y+(y-a.y)*q-32*h;
      stroke(g,a.x,a.y,tx,ty,15*h,4*h,gold,white);
      place(g,tx,ty,q*pi*2,h);scale(g,true);g.restore();
    }
  }
};
})(DS);
