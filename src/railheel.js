// 뒤꿈치에 단 추진기. 밟을 때마다 압축판이 앞으로 튀고, 멈출 때는 노즐을 벌려 앞쪽으로 불을 뿜는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#11142d',navy='#203267',steel='#6d8eb7',ice='#c1e8ff',white='#fffde8',blue='#1361eb';
var deep='#663aca',aqua='#4cffff',mint='#b9fff1',rust='#9a2426',orange='#ff5325',gold='#ffcb32';
// 밀기 사건은 막혀서 제자리여도 온다. 직전 목적지와 달라진 거리만 바닥에 남긴다.
function read(c,ev,i){
  var v=c.V,e=ev[i],a=c.heel,ids=e.ids||[],b={at:v.gclk,hits:[],push:[],n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(e.last&&h.t==='leap'&&h.dash)a.land={x:h.x*16+8,y:h.y*16+8};
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.series===c.qid&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(!a.big||!e.last||h.t!=='status'||h.s!=='slow')continue;
    // 보호막과 둔화 면역은 별개다. 우두머리, 저항, 연장으로 달라진 실제 시간을 기억한다.
    var st=M.activeStatus(c,w,ev,i,0);
    if(st){
      M.clasp(c,w,'st','slow',clamp);
      w.snare.full=st.t;a.brakes.push(h.id);
    }
  }
  if(e.last&&a.land)c.sfx('swoosh');
  if(!b.hits.length||e.t!=='beat')return;
  if(e.last){
    c.boom('kick').sfx('slam').shake(a.big?.33:.23).stop(a.big?.064:.041);
    if(!v.calmN){
      var z=b.hits[b.hits.length-1];
      c.light((z.x-8)/16,(z.y-8)/16,36,a.big?aqua:gold,.55,.32);
    }
  }else c.sfx(e.i?'swoosh':'hit').shake(.1);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('iida',big),{guest:'iida',tier:big?5:4,own:1,
    motion:big?'쌍둥이 추진기로 달려 적의 발목에 제동쇠 채우기':'뒤꿈치에서 불을 뿜어 달리고 거꾸로 쏴 멈추기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(aqua).dim(c.e.dur+.4).sfx('charge');
      var o=c.e.from||[c.ux,c.uy],tile=c.tiles[0]||o,dx=tile[0]-o[0],dy=tile[1]-o[1];
      if(!dx&&!dy)dx=c.u.face<0?-1:1;
      // 전열 쪼개기의 옆 두 칸에는 선로 대신 옆으로 밀어내는 판을 둔다.
      var n=0;
      while(n<c.tiles.length&&c.tiles[n][0]===o[0]+dx*(n+1)&&c.tiles[n][1]===o[1]+dy*(n+1))n++;
      var a=M.bindCast(c,'heel',read,{big:big,owner:c.u,x:o[0]*16+8,y:o[1]*16+8,angle:Math.atan2(dy,dx),
        len:n*16,wings:c.tiles.slice(n),span:c.e.dur,times:M.beatTimes(c.S),taps:[],brakes:[]});
      M.windup(c,'back',a.span*.72,big?4:3);
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('heelRoad',{a:a,dur:a.span+1.35});
        c.fx('heelStep',{a:a,dur:a.span+.83});
      }
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 발목의 두 쇳조각은 걸을 때 엇갈리고 공격하면 뒤쪽에서 버틴다.
// 안쪽 열이 식는 길이는 게임 시계가 아니라 현재 둔화의 남은 시간에 맞춘다.
function clamp(g,a,w,v,front,name,pose,step){
  var still=v.calmN,s=still?0:step===1?1:step===2?-1:0,l=!still&&w.lunge,h=!still&&w.hit;
  var kick=l?sin(pi*sat(l.t)):0,lock=h?sin(pi*sat(h.t)):0;
  var left=sat(w.u.st.slow.t/w.snare.full),pull=kick*2.4;
  for(var j=-1;j<=1;j+=2){
    var leg=s*j;
    place(g,j*(3+leg*1.25+pull)-kick,-1.4-Math.max(0,leg)-lock,.19*leg-j*(.18*lock+.24*kick),1);
    g.scale(j,1);
    poly(g,ink,[-3,-2,2,-3,5,1,4,2,-3,2]);
    box(g,steel,-2,-1.6,4,2.6);box(g,ice,-2,-1.6,3,.8);
    box(g,rust,-2,-.6,4,1.4);box(g,left>.34?gold:orange,-2,-.6,4*left,1.4);
    poly(g,aqua,[1,-2,3,-1,4,1,2,0]);g.restore();
  }
  if((s||kick)&&!M.compact(v)){
    box(g,orange,-8-pull,.5,2,1);box(g,gold,-9-pull,-1,1,1);
  }
}
// 홈이 밝아지는 순서로 실제 타수를 읽는다. 같은 화면에서 여러 번 맞아도 지나간 홈은 모두 남긴다.
function rail(g,a,n,face,small){
  var len=a.len,w=len/a.times.length,c=a.big?aqua:gold;
  box(g,ink,0,-2,len,5);
  box(g,steel,0,-1,len,2);box(g,ice,0,-1,len,1);
  for(var i=0;i<a.times.length;i++){
    var x=i*w,hot=i<n;
    if(!small||hot){
      box(g,ink,x,-4,Math.min(w,4),7);
      box(g,hot?c:steel,x+w*.16,-3,Math.min(w*.55,2),hot?5:2);
    }
  }
  if(!small&&n)box(g,white,n*w-2,-3,2,5);
  poly(g,ink,[len-1,-5,len+6,0,len-1,5]);
  poly(g,face?ice:c,[len,-3,len+4,0,len,3]);
}
// 냉각판을 뒤집은 뒤에는 날개 앞의 작은 구멍으로 짧은 역분사를 낸다.
function plume(g,d,big,k,small){
  if(d<1)return;
  var h=6+3*k;
  poly(g,big?deep:rust,[2,-h,-.55*d,-h*.9,-.42*d,-h*.5,-d,0,-.39*d,h*.5,-.62*d,h,2,h]);
  poly(g,big?blue:orange,[1,1-h,-.46*d,-h*.72,-.32*d,-h*.4,-d*.93,0,-.29*d,h*.35,-.47*d,h*.79,1,h-1]);
  poly(g,big?aqua:gold,[1,-h*.72,-.65*d,0,1,h*.72]);
  poly(g,white,[1,-h*.42,-.4*d,0,1,h*.42]);
  if(!small){
    box(g,big?mint:gold,-d*.92,-h*(.92+k*.27),d*.21,1.4);
    box(g,white,-d*.68,h*(1.15-k*.34),d*.28,1);
  }
}
function drum(g,k,big,small){
  oval(g,0,0,11,11,ink);oval(g,0,0,9,9,ice);oval(g,0,0,7,7,navy);
  if(!small){
    place(g,0,0,k,1);
    for(var i=0;i<6;i++){
      g.rotate(pi/3);
      poly(g,steel,[1,-1,6,-4,7,-1,3,1]);box(g,white,4,-2,2,1);
    }
    g.restore();
  }
  oval(g,0,0,4,4,big?aqua:orange);box(g,white,-2,-2,4,2);
}
// 띠 모양 뒤축과 분리된 앞날. 압축할 때 노즐이 몸통으로 들어가고 발을 떼면 밑창이 접힌다.
function booster(g,big,k,spin,heat,brake,small){
  var accent=big?aqua:gold,middle=big?blue:rust;
  place(g,-19+k*5,-4,0,1);
  plume(g,heat,big,k,small);
  box(g,ink,-3,-9,17,18);box(g,steel,-1,-7,15,14);box(g,ice,-1,-7,15,3);
  for(var i=0;i<3;i++){
    box(g,ink,i*4-2,-10,3,20);box(g,accent,i*4-1,-8,1,16);
  }
  g.restore();
  poly(g,ink,[-13,-18,-2,-18,7,-10,16,-6,23,-3,30,4,30,9,16,14,-13,14,-17,7,-12,-8]);
  poly(g,steel,[-11,-16,-3,-16,6,-8,19,-3,27,4,17,9,-12,10,-14,5]);
  poly(g,ice,[-11,-16,-4,-16,6,-8,19,-3,27,4,18,1,2,-5]);
  poly(g,middle,[3,-6,16,0,26,4,21,8,0,8]);
  box(g,accent,10,3,10,2);box(g,white,16,3,5,1);
  // 역분사와 같은 박자에 낮아진 제동 날이 노면을 긁는다.
  place(g,-8,11,.16*k+.47*brake,1);
  poly(g,ink,[-8,-3,22,-4,40,-8,39,-2,25,5,-9,5]);
  poly(g,navy,[-6,-1,24,-2,37,-6,32,-1,21,3,-7,3]);
  box(g,accent,-6,1,25,2);
  poly(g,white,[19,1,36,-5,30,0,19,3]);g.restore();
  if(brake>.01){
    place(g,26,1,pi-.32,brake);
    plume(g,28,!big,k,small);g.restore();
  }
  place(g,-3,-2,0,1);drum(g,spin,big,small);g.restore();
  place(g,3,-8,-.44-.65*brake,1);
  poly(g,ink,[-2,-4,3,-8,24,-7,11,3,-1,4]);
  poly(g,accent,[0,-3,4,-6,19,-5,10,1,0,2]);
  poly(g,white,[1,-3,4,-6,19,-5,5,-3]);g.restore();
}
// 길 전체를 치는 추진기와 빈칸에서 실제로 멈추는 발뒤꿈치는 서로 다르다.
function drive(g,a,v,d,small){
  var still=v.calmN,t=still?.38:sat((v.gclk-a.at)/a.span),n=a.taps.length;
  var b=a.big,brake=still?0:out(d/.19),last=a.taps[n-1];
  var k=still?.35:last?1-ramp((v.gclk-last.at)/.11):0;
  var rot=still?0:(n*.45+t*t*4+brake)*1.6,scale=(small?.72:1)*(1-ramp((d-.26)/.43));
  var x=a.len*t*(.24+.76*t)-brake*6,heat=(16+32*t+11*k)*(1-brake);
  var swing=still?0:sin(pi*(t+t*t)*2)*(1-brake);
  for(var j=b?-1:1;j<=1;j+=2){
    place(g,x-(b?5:2)+j*6*swing,b?j*(16+4*brake):-14,-.17+j*.08*swing+.14*brake,scale*(b?.76:.93));
    if(b)g.scale(1,-j);
    booster(g,b,k,j*rot,heat,brake,small);g.restore();
  }
}
X.kind('heelRoad',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v),still=v.calmN;
  if(d>=1.29)return;
  place(g,a.x,a.y+4,a.angle,1);
  g.globalAlpha*=1-ramp((d-.34)/.91);
  for(var j=-1;j<=1;j+=2){
    place(g,0,j*(a.big?10:6),0,1);g.scale(1,j);
    rail(g,a,still?0:a.taps.length,j<0,small);g.restore();
  }
  if(d<.69)drive(g,a,v,d,small);
  g.restore();
  if(d<.34)for(var k=0;k<a.wings.length;k++){
    var wing=a.wings[k],x=wing[0]*16+8,y=wing[1]*16+8;
    place(g,x,y+4,a.angle,1);g.globalAlpha*=1-ramp(d/.34);
    g.scale(1,(y-a.y)*Math.cos(a.angle)-(x-a.x)*sin(a.angle)<0?-1:1);
    poly(g,ink,[-10,1,0,9,10,1,9,-4,0,2,-9,-4]);
    poly(g,a.big?aqua:gold,[-8,1,0,7,8,1,8,-2,0,4,-8,-2]);g.restore();
  }
  for(var i=0;i<a.taps.length;i++){
    var b=a.taps[i],age=v.gclk-b.at;
    if(!b.push.length||age>=.9)continue;
    for(j=0;j<b.push.length;j++){
      var q=b.push[j],len=Math.hypot(q.dx,q.dy)*(still?1:out((age+.02)/.19));
      place(g,q.x,q.y,Math.atan2(q.dy,q.dx),1);
      g.globalAlpha*=1-ramp((age-.26)/.64);
      for(var s=-1;s<=1;s+=2){
        box(g,ink,0,s*3-1,len,3);box(g,orange,0,s*3,len,1);
        poly(g,gold,[len,s*3,len-5,s*8,len-2,s*3]);
      }
      g.restore();
    }
  }
}});
// 연타를 한꺼번에 받으면 같은 적의 양쪽에 가장 최근의 두 발만 남긴다.
function tap(g,a,v,small){
  var n=a.taps.length;
  for(var i=n-1;i>=Math.max(0,n-(small?1:2));i--){
    var b=a.taps[i],d=v.gclk-b.at;
    if(d>=.17)continue;
    var f=v.calmN?.55:out((d+.014)/.16),j=b.n%2?1:-1;
    for(var k=0;k<b.hits.length;k++){
      var q=b.hits[k],w=v.vu[q.id];
      if(!w||w.gone||w.u.veil)continue;
      var x=w.u.dead?q.x:w.x*16+8,y=w.u.dead?q.y:w.y*16+8;
      place(g,x,y,a.angle,b===a.end?1:.73);
      g.scale(1,j);g.globalAlpha*=1-ramp((d-.05)/.12);
      poly(g,ink,[-12,12*f,2,1,7,5,15,3,6,11,2,6]);
      poly(g,a.big?aqua:gold,[-8,10*f,2,2,7,7,13,4,6,9,2,4]);
      box(g,white,-4,1+f*2,8,1.5);g.restore();
    }
  }
}
X.kind('heelStep',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);
  if(!w)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v),still=v.calmN;
  if(d>=.77)return;
  tap(g,a,v,small);
  // 마지막에 실제로 뛰어든 발만 따라간다. 막힌 길 너머에 제동 자국을 만들지 않는다.
  if(a.end&&!a.land)return;
  var speed=still?.4:sat((v.gclk-a.at)/a.span),brake=a.end?still?1:out(d/.21):0;
  place(g,w.x*16+8,w.y*16+13,a.angle,1);
  g.globalAlpha*=1-ramp((d-.27)/.5);
  for(var i=-1;i<=1;i+=2){
    var k=still?0:sin(speed*pi*4)*i*(1-brake);
    place(g,-3+k*2,i*3,i*.16,.25);
    if(!small){
      place(g,brake>0?10:-10,0,brake>0?pi:0,1);
      plume(g,brake>0?42*(1-brake):18+36*speed,a.big,.5,true);g.restore();
    }
    box(g,ink,-14,-7,26,14);box(g,ice,-11,-5,20,5);
    box(g,a.big?aqua:gold,-12,1,19,3);box(g,blue,-6,-3,10,3);g.restore();
  }
  g.restore();
}});
M.solo.iida={floor:1,delay:.29,span:.94,
  scene:function(g,p){
    var a=p.heel;if(!a||a.end||a.cut||a.owner.dead||a.owner.veil)return;
    place(g,a.x,a.y+3,a.angle,1);
    var f=ramp(p.t/a.span);
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(1,j);
      box(g,a.big?aqua:gold,-12-22*f,6,18*f,1.6);box(g,white,-18-14*f,10,12*f,1);g.restore();
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.heel;
    if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 달려간 자리에서 제동판이 접힌다. 마지막 연타가 빗나갔다면 발목에 날아가는 조각도 없다.
    var u=out(t*1.86),f=ramp((t-.28)/.72);
    if(a.land){
      place(g,a.land.x,a.land.y+5,a.angle,1);
      for(var j=-1;j<=1;j+=2){
        place(g,-3-18*f,j*(27-16*u),j*(.92-.78*u),1-f);
        g.scale(1,j);
        poly(g,ink,[-23,-4,7,-7,16,3,2,8,-18,6]);
        poly(g,blue,[-20,-2,6,-5,13,3,0,6,-17,4]);
        poly(g,aqua,[-20,-2,6,-5,13,3,4,-2]);
        box(g,ice,-12,0,15,2);
        place(g,-12,0,-t*pi,.56);drum(g,t*pi,true,true);g.restore();g.restore();
      }
      g.restore();
    }
    for(var i=0;i<a.brakes.length;i++){
      var w=v.vu[a.brakes[i]],r=w&&M.worn(v,w,'snare');
      if(!r||r.a!==a)continue;
      place(g,w.x*16+8,w.y*16+13,a.angle,1);
      for(j=-1;j<=1;j+=2){
        place(g,-15+15*f,j*(15-12*f),j*(1-f),1-f*.6);
        box(g,ink,-7,-3,14,6);box(g,ice,-6,-2,12,2);box(g,orange,-5,0,9,2);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
