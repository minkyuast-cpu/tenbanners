// 코비. 손목의 분홍 끈을 조여 물결을 모으고 밀어낸 물보라가 다시 건틀릿으로 돌아온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#0b1738',deep='#153970',blue='#1669cb',sea='#00bcdb',lit='#72faff',foam='#f4ffff',
  gold='#ffb747',pearl='#fff1a5',rose='#ff5489',blush='#ffb2bd';

function read(c,events,i){
  var a=c.brine,v=c.V,e=events[i],b={at:v.gclk,hits:[],push:[]},big=a.big;
  a.beats.push(b);
  if(e.last)a.end=b;
  // 둘레 기술은 한 번 칠 때마다 중심도 맞은 사람도 달라질 수 있다.
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,events,i,'atk',wear);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys')b.hits.push(h.id);
    // 벽이나 앞사람 때문에 멈췄을 때는 밀린 자리로 물길을 내지 않는다.
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+8,tx:h.x*16+8,ty:h.y*16+8});
  }
  if(e.t!=='beat')return;
  if(big&&e.i===1&&!c.calm){c.pose('sink',.48,5).sfx('wind');a.pose=c.v&&c.v.skp;}
  if(!b.hits.length&&!b.push.length)return;
  a.wall=b;
  var x=e.from[0]+1.2*a.s,y=e.from[1];
  if(!c.calm)for(var j=0;j<Math.min(6,b.hits.length);j++){
    var t=v.vu[b.hits[j]];
    c.burst(t.x,t.y,[lit,foam],e.last?4:3,{spd:90,up:80,grav:190,life:.5,size:2.2});
  }
  if(big&&!e.last){c.sfx('punch').shake(.2).stop(.03);return;}
  if(!big&&e.last){c.boom('water').shake(.18);return;}
  c.boom(big?'boom':'slam').sfx('water').shake(big?.5:.34).stop(big?.1:.09);
  if(c.calm)return;
  c.flash(foam,big?.1:.07).light(x,y,48,lit,.8,.5);
  if(big)c.wash(blue,.1,.8);
  c.fx('crack',{x:x,y:y+.4,r:big?46:32,n:10,c:lit,dur:2.3});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('koby',big),{guest:'koby',own:1,tier:big?5:4,
    motion:big?'큰 파도와 함께 치고 물살을 손에 감기':'주먹에 물방울을 모아 내지르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.9:1.5).castPose(lit).sfx('water');
      var a=M.bindCast(c,'brine',read,{big:big,beats:[],times:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+8,s:c.u.face<0?-1:1});
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      c.fx('brineSurf',{a:a,dur:c.e.dur+1});
      c.fx('brineFist',{a:a,dur:c.e.dur+.57});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.brine.pose)c.v.skp=null;
    }
  });
});

// 소매 끝에 겹친 조개껍질. 펴고 접는 축은 손목에 두고 주먹을 쥔 마디는 층을 나눈다.
function glove(g,big,open,small){
  var trim=big?gold:lit;
  if(!small){
    poly(g,ink,[-57,-18,-11,-13,-11,14,-57,19]);
    poly(g,'#9cbbe5',[-55,-16,-14,-11,-14,12,-55,17]);
    poly(g,foam,[-55,-16,-17,-11,-21,0,-55,7]);
    poly(g,'#5984c3',[-55,10,-21,3,-18,8,-55,14]);
  }
  if(big){
    place(g,-11,-7,.06+open*.55,small?.66:1);
    poly(g,ink,[0,6,-29,6,-49,-9,-29,-6,-40,-17,-18,-12]);
    poly(g,gold,[-3,4,-29,4,-44,-7,-23,-3,-35,-14,-19,-10]);
    poly(g,lit,[-3,4,-27,3,-36,-3,-17,0,-28,-10,-17,-6]);
    g.restore();
  }
  poly(g,ink,[-19,-13,6,-20,22,-20,29,-16,32,-11,32,10,25,17,5,17,-19,11]);
  poly(g,big?blue:'#9bd4ef',[-9,-10,6,-17,22,-17,29,-12,29,9,24,14,6,15,-10,10]);
  poly(g,big?sea:foam,[-5,-10,8,-16,20,-15,18,5,4,10,-7,8]);
  poly(g,foam,[-8,-12,6,-18,22,-18,27,-14,8,-14,-5,-5]);
  if(!small)for(var i=0;i<4;i++){
    var y=-17+i*8,x=i===3?29:i===0?30:32;
    poly(g,ink,[14,y+1,26,y-2,x,y+1,x,y+7,26,y+9,13,y+7]);
    poly(g,big?gold:'#c5eaff',[14,y,25,y-1,x-2,y+2,x-2,y+6,25,y+7,14,y+5]);
    poly(g,big?pearl:foam,[16,y,25,y-1,x-2,y+2,25,y+4,20,y+2]);
  }
  poly(g,ink,[-3,0,6,4,15,1,21,3,24,10,21,16,7,18,-5,11]);
  poly(g,big?lit:foam,[-4,3,6,7,15,4,19,6,21,10,19,14,7,15,-4,10]);
  poly(g,big?sea:'#8db3e4',[-3,9,8,12,20,9,19,14,7,15,-4,10]);
  poly(g,ink,[-31,-17,-17,-16,-6,-12,-5,12,-19,16,-31,17,-24,0]);
  poly(g,trim,[-28,-15,-18,-14,-7,-11,-7,11,-20,14,-28,15,-21,0]);
  poly(g,deep,[-23,-13,-10,-10,-8,8,-22,13,-17,0]);
  poly(g,sea,[-23,-12,-14,-9,-12,0,-20,9,-16,0]);
  poly(g,ink,[-10,-15,-4,-17,0,13,-8,16]);
  poly(g,rose,[-8,-14,-5,-15,-2,12,-6,14]);
  poly(g,blush,[-8,-14,-5,-15,-4,-7,-7,-4]);
  if(!small){
    poly(g,ink,[-26,0,-15,-10,-8,0,-15,11]);
    poly(g,trim,[-23,0,-15,-7,-10,0,-15,8]);
    poly(g,blue,[-20,0,-15,-5,-12,0,-15,5]);
    poly(g,foam,[-20,0,-15,-5,-14,-1]);
  }
  var d=20+open*7;
  poly(g,ink,[-6,10,-16,d-4,-28,d-4,-43,d-10,-31,d+2,-18,d+4,-4,15]);
  poly(g,rose,[-6,10,-16,d-3,-28,d-3,-39,d-8,-28,d+1,-18,d+2,-4,14]);
  poly(g,blush,[-6,10,-16,d-3,-28,d-3,-19,d]);
}
function drop(g,x,y,a,z){
  place(g,x,y,a,z);
  g.fillStyle=sea;g.beginPath();g.moveTo(-8,0);g.bezierCurveTo(8,-13,8,13,-8,0);g.fill();
  oval(g,1,-1,2.1,1.6,foam);g.restore();
}
// 등 뒤로 일어난 물마루와 둥근 물벽은 전투원 아래로 넘긴다.
X.kind('brineSurf',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN)return;
  var b=a.wall,n=a.beats.length,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(a.big&&n>=a.times.length-1&&d<.38){
    var lift=v.gclk-a.beats[a.times.length-2].at;
    place(g,a.x,a.y,0,1);g.scale(a.s*1.29,.96);
    X.KINDS.ko_wave.draw(g,{dur:1,go:.66,s:1,sz:.67},lift,time,v,5,0);
    g.restore();
  }
  if(!b)return;
  var end=b===a.end,q=(v.gclk-b.at)/(end?(a.big?.9:.75):.4);
  if(q>=1)return;
  var h=end?(a.big?34:24):13,r=end?(a.big?62:52):26;
  g.save();X.KINDS.ko_ring.draw(g,{r:r,h:h,n:small?6:9},q,time,v,a.x+(end?0:a.s*16),a.y+6);g.restore();
  if(!end||q>.65)return;
  for(var i=0;i<b.push.length;i++){
    var m=b.push[i],u=v.vu[m.id];
    if(!u||u.gone||u.u.veil)continue;
    stroke(g,m.x,m.y+3,m.tx,m.ty+3,4,8*(1-q/.65),blue,lit);
  }
}});
X.kind('brineFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.beats.length,b=a.beats[n-1],d=b?v.gclk-b.at:0,t=v.gclk-a.at;
  var still=v.calmN,small=M.compact(v),last=a.end,heavy=a.big&&n>=a.times.length-1;
  if(last&&d>.56)return;
  // 박자 사이에는 팔을 당기고, 실제로 한 타가 오면 바로 끝까지 뻗는다.
  var gap=n&&!last?a.times[n]-a.times[n-1]:.22;
  var hold=last?1:n?1-ramp(d/Math.min(.21,gap*.86)):0;
  var thrust=still?0:hold,load=still?0:heavy&&!last?ramp((d-.15)/.33):0;
  var k=last?(still?1:ramp((d-.1)/.34)):0;
  var size=still?.62:(.54+.2*out(t/.16)+.10*thrust+(heavy?.18:0))*(1-.85*k);
  var x=still?6:8+thrust*20+4*load,y=still?-29:-31+thrust*10+16*load;
  if(k<1){
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.s,1);g.globalAlpha*=1-k;
    if(!small&&(!n||load)){
      var q=n?load:ramp(t/a.times[0]);
      for(var i=0;i<8;i++){
        var r=72-53*q,ang=i*pi/4+q*1.5;
        drop(g,x+r*cos(ang),y+r*.72*sin(ang),ang+pi,.8);
      }
    }
    place(g,x,y,still?0:thrust*.09-load*.23+(n%2?-.11:0),size);
    if(thrust){
      stroke(g,-111,-9,-5,-12,4,6*thrust,blue,lit);
      stroke(g,-92,9,-21,9,-6,9*thrust,sea,foam);
      if(!small&&b.hits.length){
        // 맞은 마디의 물이 양쪽으로 갈라졌다가 팔 뒤로 쓸려 나간다.
        place(g,30,0,0,thrust);
        poly(g,lit,[-4,2,-16,-31,4,-13,13,-26,10,-5,33,-10,16,0,27,5,11,5,23,27,4,12,-4,29]);
        poly(g,foam,[-2,0,-10,-23,5,-9,10,-16,7,-3,25,-7,12,0,19,4,7,3,16,20,2,9,-3,22]);
        for(i=-1;i<=1;i+=2){
          stroke(g,4,0,-37,32*i,32*i,10,sea,foam);
          drop(g,-26,34*i,-3*i,.75);
        }
        g.restore();
      }
    }
    glove(g,a.big,.47*load+.72*thrust,false);
    g.restore();g.restore();
  }
  if(!b||d>(last?.54:.2))return;
  var u=still?.27:out(d/(last?.54:.2));
  for(var z=0;z<b.hits.length;z++){
    var h=v.vu[b.hits[z]];if(!h||h.gone||h.u.veil)continue;
    var px=h.x*16+8,py=h.y*16+9,s=(z+n)%2?1:-1;
    place(g,px,py,0,1);g.globalAlpha*=1-u;
    stroke(g,-4*s,4,(7+9*u)*s,-8-5*u,-4*s,last?6:4,sea,foam);
    if(last&&!small)drop(g,s*(5+10*u),3-21*sin(pi*u),-1.2+2*u,.87);
    g.restore();
  }
}});
// 큰 주먹을 거둔 뒤에는 실제 손목을 축으로 걷고 맞고 치는 동작을 따라간다.
function wear(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,hit=!still&&w.hit;
  var jab=l?sin(pi*l.t):0,back=hit&&hit.t>0?sin(pi*hit.t):0,walk=!still&&w.t<1?sin(pi*w.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var dir=(-.46+q.angle+.42*walk*(step===1?1:-1)-.56*back)*(1-jab)+turn*jab;
  place(g,q.x,q.y,dir,q.z*(a.big?.235:.21)*(1+jab*.52+.16*back));
  if(jab)stroke(g,-34,8,50,-2,-13,11*jab,sea,foam);
  glove(g,a.big,jab+walk*.55,true);
  g.restore();
}
M.solo.koby={floor:0,delay:.17,span:.81,
  scene:function(g,p){
    var a=p.brine;if(!a||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2){
      var t=sin(pi*p.h),x=p.x+s*(29+8*t);
      stroke(g,x,p.y+7,p.x,p.y-20,s*20,5*t,blue,lit);
    }
  },
  draw:function(g,p,t,v){
    var a=p.brine;if(!a||!a.end||v.calmN)return;
    var w=M.visibleCaster(v,a),r=w&&M.worn(v,w);if(!r||r.a!==a)return;
    var x=w.x*16+8+(w.u.face<0?-5:5),y=w.y*16+3;
    for(var i=0;i<6;i++){
      var q=ramp((t-i*.044)/.77),h=sin(pi*q),b=i*pi/3;
      var px=a.x+cos(b)*53,py=a.y+sin(b)*32;
      var tx=px+(x-px)*q,ty=py+(y-py)*q-h*(24+i%3*7);
      stroke(g,px,py,tx,ty,-h*27,4*h,blue,lit);
      drop(g,tx,ty,Math.atan2(y-py-80*cos(pi*q),x-px),1.35*h);
    }
  }
};
})(DS);
