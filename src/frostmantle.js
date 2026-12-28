// 눈바람에 실린 여섯 겹의 얼음깃. 방어가 생겨야 어깨에 걸치고 둔화는 맞은 이의 발목에 따로 묶는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#101933',night='#253668',sea='#2358a6',ice='#429be0',rim='#58eaff',sky='#abfcff',
  snow='#f4ffff',plum='#7052c9',lilac='#ccacff',gold='#fdb954',sun='#fff5b1';
// 같은 얼음 조각을 큰 소용돌이와 작은 어깨깃에 쓴다. 끝은 두 단으로 끊고 안쪽에 다른 빛을 담는다.
function plate(g,b,small){
  poly(g,ink,[-2,-1,0,-6,9,-6,9,-4,15,-4,15,-2,23,-2,19,2,19,4,13,4,13,6,3,6]);
  poly(g,b?plum:sea,[-1,-1,1,-5,8,-5,8,-3,14,-3,14,-1,21,-1,17,3,12,3,12,5,4,5]);
  poly(g,b?lilac:rim,[1,-1,8,-4,8,-3,14,-3,14,-1,21,-1,9,2]);
  poly(g,snow,[1,-5,8,-5,8,-3,14,-3,14,-1,21,-1,13,1,7,-2,1,-2]);
  poly(g,ice,[0,-1,7,-2,12,3,5,4]);
  if(!small){
    poly(g,ink,[0,0,4,-4,8,0,4,4]);
    poly(g,b?gold:rim,[1,0,4,-3,7,0,4,3]);
    g.fillStyle=b?sun:snow;g.fillRect(3,-2,2,3);
    g.fillStyle=sky;g.fillRect(11,2,3,1);
  }
}
function star(g,x,y,k,c){
  g.fillStyle=c;g.fillRect(x-k,y-k*.19,2*k,.38*k);g.fillRect(x-k*.19,y-k,.38*k,2*k);
}
// 발을 들면 반대편의 얼음 고리가 팽팽해지고, 공격으로 디딜 때와 피격으로 밀릴 때가 다르다.
function fetter(g,a,w,v,front,name,pose,step){
  var l=!v.calmN&&w.lunge,h=!v.calmN&&w.hit;
  var walk=v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),thrust=l?sin(pi*sat(l.t)):0;
  var hit=h?sin(pi*sat(h.t)):0,dx=thrust*(l?l.dx:0)*(w.u.face<0?-1:1);
  var x=2*dx-hit,y=.2+thrust*(l?l.dy:0);
  stroke(g,x-5,y-walk,x+5,y+walk,1.6+hit,2.7,sea,rim);
  for(var s=-1;s<=1;s+=2){
    var lift=Math.max(0,-s*walk);
    place(g,x+s*(4+thrust),y-1.6*lift,s*(.24+.65*hit)+walk*.34-dx*.5,1);
    g.scale(s,1+lift*.55+hit*.4);
    poly(g,ink,[-3,0,-2,-4,0,-3,2,-7,3,-1,1,1]);
    poly(g,a.big?plum:ice,[-2,0,-2,-3,0,-2,2,-6,2,-1]);
    poly(g,a.big?lilac:rim,[-1,0,2,-6,2,-2]);g.fillStyle=snow;g.fillRect(0,-3,1.4,2.3);
    g.restore();
  }
}
function mantle(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit,dt=v.gclk-a.end.at;
  var walk=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),hit=h?sin(pi*sat(h.t)):0;
  var atk=l?sin(pi*sat(l.t)):0,dx=atk*(l?l.dx:0)*(w.u.face<0?-1:1),dy=atk*(l?l.dy:0);
  var lean=still?0:pose==='atk'?1.1:pose==='hit'?-.9:0;
  var z=M.wrist(a,name,still?'':pose).z;
  g.translate(lean,-3.8);g.scale(z,z);g.translate(0,-3.8);
  if(!front){
    // 윗깃이 먼저 잠기고 아랫깃은 한 박자 늦게 늘어진다. 걸음에 따라 겹친 부분이 벌어진다.
    for(var s=1;s>=-1;s-=2){
      for(var j=2;j>=0;j--){
        var k=still?1:out((dt-.12-.085*j)/.32);if(!k)continue;
        var sway=still?0:sin(dt*5-j*.8)*.07+walk*(.09+j*.1);
        var r=-.14+j*.39+sway+s*(dx*.43+dy*.3)-hit*(.67-.11*j)-.53*(1-k);
        place(g,s*(3+j*.46),j*1.45+walk*s*.45,0,k);
        g.scale(s,1);g.rotate(r);g.scale((s<0?.57:.43)-j*.041,.48);
        plate(g,true,true);g.restore();
      }
    }
    return;
  }
  var lock=still?1:out(dt/.26);
  if(!lock)return;
  g.scale(lock,lock);
  poly(g,ink,[-8,-2,-4,-2,0,0,5,-2,7,-1,5,1,1,3,-5,2,-8,3]);
  poly(g,ice,[-7,-1,-4,-1,0,1,5,-1,3,1,0,2,-4,1,-7,2]);
  poly(g,snow,[-7,-1,-4,-1,0,1,5,-1,3,.5,0,1.7,-4,.3]);
  poly(g,ink,[-2,1,0,-1,2,1,0,3.4]);g.fillStyle=gold;g.fillRect(-1,0,2,2);
  if(!M.compact(v)&&(hit||dt<.6))star(g,0,1,3*(hit||1-ramp(dt/.6)),sun);
}
function read(c,ev,i){
  var a=c.mantle,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);a.tap=b;
  // 기본 여진은 떠난 뒤에도 첫 자리에 남고 각성은 매 타마다 중심이 바뀐다.
  if(a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+10;}
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(a.big&&e.last&&h.t==='buff'&&h.id===a.id&&h.s==='def'){
      M.wearEvent(c,ev,i,'def',mantle);continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,ev,i,0))M.clasp(c,w,'st','slow',fetter);
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid)&&!w.u.veil)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+9});
  }
  if(e.t!=='beat')return;
  if(!e.last){
    c.sfx('freeze');if(!a.big)c.sfx('wolfHowl');
    if(b.hits.length)c.shake(.12);
    return;
  }
  c.boom('iceBreak').light((a.x-8)/16,(a.y-10)/16,a.big?44:36,sky,.72,.42);
  if(b.hits.length)c.shake(a.big?.45:.31).stop(a.big?.09:.066);
  if(!c.calm){c.flash(sky,.07);if(a.big)c.wash(night,.1,.75);}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jonsnow',big),{guest:'jonsnow',own:1,tier:big?5:4,
    motion:big?'얼음벽을 깨고 여섯 겹의 서리 두르기':'흰 늑대가 달린 자리에 얼음 세우기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.5).castPose(rim).sfx('swoosh').light(c.ux,c.uy,34,ice,.48,.45);
      var from=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'mantle',read,{big:big,source:c.v,x:16*from[0]+8,y:16*from[1]+10,
        s:c.u.face<0?-1:1,taps:[],span:c.e.dur});
      M.windup(c,'sink',c.S.beats[0],big?4:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('rimeSpiral',{a:a,dur:a.span+1.03});
        c.fx('rimeFold',{a:a,dur:a.span+1});
      }
    },cancel:M.cancelCast
  });
});
// 앞뒤로 나눈 나선 두 줄. 고리의 안쪽 끝에 흰 서리가 쌓이고 마지막에는 양쪽으로 꼬리가 풀린다.
function band(g,p,c,top,base){
  var i,n=p.length-2;
  g.beginPath();g.moveTo(p[0],p[1]);
  for(i=2;i<=n;i+=2)g.lineTo(p[i],p[i+1]+top*i/n);
  for(i=n;i>=0;i-=2)g.lineTo(p[i],p[i+1]+base*i/n);
  g.closePath();g.fillStyle=c;g.fill();
}
function curl(g,z,r,h,b,small){
  var n=small?9:17,p=[],x,y,d=b?7:6;
  for(var j=0;j<=n;j++){
    var k=j/n,t=z-(1-k)*3.9,r0=r+(1-k)*14;
    x=cos(t)*r0;y=sin(t)*r0*.62-h*k;p.push(x,y);
    if(!small&&j%3===1)star(g,x*1.12,y-8,k*2.5,sky);
  }
  band(g,p,b?plum:sea,-d,d);
  band(g,p,b?lilac:rim,-.8*d,.49*d);
  band(g,p,snow,-d,-.62*d);
  place(g,x,y,z+pi*.5,b?.96:.78);plate(g,b,small);g.restore();
}
// 앞서 쓰던 흰 늑대의 윤곽은 살리고, 뒤쪽 두 발을 엇갈려 디디게 한다.
var WOLF = [-30, -3, -46, -9, -60, -4, -50, -17, -32, -16, -12, -18, 8, -20, 16, -28, 18, -38, 24, -31, 29, -37, 32, -28, 43, -22, 52, -18, 51, -13, 40, -12, 33, -10, 28, -3, 40, 4, 50, 5, 49, 9, 34, 9, 18, 1, 2, 1, -12, -2, -20, 3, -30, 11, -44, 17, -47, 13, -36, 6];
function wolf(g,a,t,small,still){
  var z=still?-.48:2.5+t*2.35*pi,phase=t*24;
  var dx=-sin(z)*a.s,x=a.x+a.s*cos(z)*45,y=a.y-10+sin(z)*24+Math.max(0,sin(z))*19;
  var run=still?0:sin(phase);
  // 가로질러 갈 때 몸이 병사들을 덮지 않도록 위와 아래의 두 길을 쓴다.
  place(g,x,y-Math.abs(run)*3,run*.085,small?.52:.74);
  g.scale((dx<0?-1:1)*(.67+.33*Math.abs(dx)),1);g.globalAlpha*=still?.76:ramp(t/.1)*(1-ramp((t-.78)/.22));
  for(var i=-1;i<=1;i+=2){
    place(g,i*19,-6,i*run*.61,1);
    poly(g,sea,[-8,-1,6,1,5,13,12,20,9,24,2,22,-4,13]);g.restore();
  }
  g.save();g.scale(1.05,1.13);poly(g,ink,WOLF);g.restore();
  poly(g,snow,WOLF);
  poly(g,'#a9bcd6',[-28,-8,0,-9,20,-6,6,-3,-16,-4]);
  poly(g,ice,[40,-13,51,-13,40,-11]);poly(g,'#ff4a3c',[33,-24,39,-22,35,-20.5]);
  g.fillStyle=ink;g.fillRect(49,-18.5,3.4,2.6);
  if(!small){
    poly(g,sky,[-54,-7,-36,-15,-9,-16,-37,-11]);
    poly(g,rim,[4,-15,14,-12,7,-7,10,0,3,-4,-1,-14]);
  }
  g.restore();
}
// 타격마다 벽 한쪽에 금이 간다. 여섯 번째에만 금 간 조각들이 양옆으로 떨어진다.
function wall(g,a,t,d,small,still){
  var n=small?6:10,dx=132/n,crack=a.taps.length;
  var split=still?0:out(d/.54);
  if(split>=1)return;
  g.save();g.globalAlpha*=1-split*.91;
  for(var j=0;j<n;j++){
    var x=(j-(n-1)*.5)*dx,s=x<0?-1:1;
    var up=still?1:out(t*3.8-(j%3)*.16);
    if(!up)continue;
    var h=(32+j*13%19)*up,r=dx*.53;
    place(g,x*(1+split*.47),-14+27*split*split-12*sin(pi*split),s*split*(.29+j%4*.26),1);
    poly(g,ink,[-r,0,-r,-h+4,r*.4,-h-3,r,-h+2,r,0]);
    poly(g,sea,[-r+1,-2,-r+1,-h+5,r*.4,-h-1,r-1,-h+3,r-1,-2]);
    poly(g,ice,[-r+1,-2,-r+1,-h+5,r*.4,-h-1,-1,-h*.41]);
    poly(g,sky,[-r,-h+4,r*.4,-h-3,r,-h+2,r*.4,-h+1,-r+2,-h+10]);
    if(!small&&j%2===0){
      poly(g,ink,[-9,5,-8,-13,-3,-23,2,-24,7,-19,10,5,4,1,-4,3]);
      g.fillStyle=rim;g.fillRect(-5,-17,3.4,2.4);g.fillRect(1,-17,3.4,2.4);
    }
    if(crack*2>j){
      poly(g,snow,[0,-h,-4,-h*.56,1,-h*.62,-1,0,5,-h*.71,-1,-h*.66]);
      if(!small)star(g,1,-h*.64,3,sky);
    }
    g.restore();
  }
  g.restore();
}
function spires(g,a,d,small,still){
  var k=still?1:out(d/.16),fall=still?0:ramp((d-.27)/.5);
  if(!k||fall>=1)return;
  var b=a.big;
  for(var s=-1;s<=1;s+=2){
    for(var i=0;i<(small?2:4);i++){
      var x=25+i*8,y=i%2?2:14,h=(i===1?52:i===3?39:28)*k*(b?1.13:.93);
      place(g,s*(x+fall*18),y+fall*16,s*(.08+i*.15+fall*.7),1-fall);
      g.scale(s,1);
      poly(g,ink,[-8,1,-7,-h*.6,0,-h-3,6,-h*.45,9,2]);
      poly(g,b?plum:sea,[-7,0,-5,-h*.6,0,-h,5,-h*.45,8,1]);
      poly(g,rim,[-7,0,-5,-h*.6,0,-h,1,-h*.4]);
      poly(g,snow,[-6,-h*.24,-5,-h*.59,0,-h,0,-h*.72]);
      poly(g,b?lilac:ice,[0,-h,5,-h*.45,6,-h*.22,0,-h*.4]);
      if(!small)poly(g,sky,[2,-h*.4,5,-h*.55,6,-h*.31,3,-h*.14]);
      g.restore();
    }
  }
}
X.kind('rimeSpiral',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,small=M.compact(v),still=v.calmN,t=still?.58:sat((v.gclk-a.at)/a.span);
  var age=a.end?v.gclk-a.end.at:0,fall=still?0:out(age/.71),fade=1-ramp((age-.29)/.56);
  if(!fade)return;
  var k=still?1:out(t*3),r=16+18*k+11*fall,z=pi*(.83+t*(b?2.8:2.25)+fall*.86);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  var alpha=g.globalAlpha*fade;g.globalAlpha=alpha*.61;
  P.oval(g,0,1,r+3,r*.68,b?night:sea);
  g.globalAlpha=alpha;
  if(b)wall(g,a,t,age,small,still);
  if(a.end)spires(g,a,age,small,still);
  for(var s=0;s<2;s++)curl(g,z+pi*s,r,6+8*k+fall*7,b,small);
  if(!small&&b&&!a.end){
    var n=6;
    for(var i=0;i<n;i++){
      var ang=i*2*pi/n+z*.5,k0=i<a.taps.length?1:.42;
      place(g,cos(ang)*(r+11),sin(ang)*r*.69-5,ang+.31,k0);
      plate(g,b,false);g.restore();
    }
  }
  g.restore();
}});
// 방어가 막히거나 다른 가호에 자리를 내준 경우, 얼음깃은 몸에 닿지 않고 흩어진다.
X.kind('rimeFold',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.big,small=M.compact(v),still=v.calmN,d=a.end?v.gclk-a.end.at:0;
  if(!b&&!a.end)wolf(g,a,still?.5:sat((v.gclk-a.at)/a.span),small,still);
  var gear=b&&a.end&&M.worn(v,w),join=gear&&gear.a===a;
  if(!still&&a.tap){
    var k=sat((v.gclk-a.tap.at)/(a.end?.34:.15)),size=(1-k)*(a.end?1:.68);
    if(size)for(var j=0;j<a.tap.hits.length;j++){
      var h=a.tap.hits[j],z=v.vu[h.id];if(!z||z.gone||z.u.veil)continue;
      place(g,h.x,h.y,(a.taps.length%2?1:-1)*(.57+k*.56),size);
      poly(g,sea,[-3,2,0,-14,3,2,0,7]);poly(g,sky,[-2,2,0,-14,1,2,0,6]);
      if(!small)star(g,0,-2,4,snow);
      g.restore();
    }
  }
  if(!a.end||still||d>.93)return;
  var n=b?3:2;
  for(var s=-1;s<=1;s+=2)for(var i=0;i<n;i++){
    var q=sat((d-i*.08)/(join?.47:.72));if(q>=1)continue;
    var theta=-.81+i*.71+q*(join?1.18:.86),r=join?40*(1-ramp(q)):35+21*out(q);
    var x=a.x+s*(cos(theta)*r+4),y=a.y-8+i*2+sin(theta)*r*.59;
    if(join){x+=(w.x*16+8-a.x)*q;y+=(w.y*16+10-a.y+6)*q;}
    place(g,x,y,0,(b?1.03:.84)*(join?1-.6*q:1-q));
    g.scale(s,1);g.rotate(theta*(1-q)+q*(-.14+i*.39));plate(g,b,small);
    g.restore();
  }
}});
// 옷을 다 입은 뒤에는 어깨를 잠그는 작은 빛만 남긴다.
M.solo.jonsnow={floor:0,delay:.04,span:.78,
  scene:function(g,p){
    var a=p.mantle,w=a&&a.source;if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2)star(g,a.x+s*9,a.y-8,1.5+p.h,sky);
  },
  draw:function(g,p,t,v){
    var a=p.mantle,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!a.end)return;
    var k=sin(t*pi),x=w.x*16+8,y=w.y*16+7;
    for(var s=-1;s<=1;s+=2){
      stroke(g,x+s*4,y,x+s*(9+17*k),y-14*k,s*12,5*k,plum,lilac);
      star(g,x+s*(9+17*k),y-14*k,3*k,sun);
    }
  }
};
})(DS);
