// 무거운 외날이 박힌 자리에 여진이 온다. 각성하면 두 번째 도끼가 맞은편에서 내려온다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1b1025',coal='#362137',slate='#48445d',iron='#727998',silver='#a9d3e9',ice='#ebfcff';
var wine='#70152a',red='#d42234',flare='#ff5521',amber='#ffa125',gold='#ffd75c',sun='#fff6b1',white='#fffef1';
var soil='#502230',rock='#90504a',clay='#dc8460';
function read(c,events,i){
  var a=c.faultaxe,e=events[i],v=c.V;
  if(a.cut||a.end||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var seen=Object.create(null),blocked=Object.create(null);
  var b={at:v.gclk,index:e.i,pulse:e.t==='ultPulse',hits:[],blocks:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      continue;
    }
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    // 막아낸 적도 방어는 깎일 수 있다. 같은 순간에 다른 효과로 갈아입었다면 조각을 달지 않는다.
    if(e.last&&h.t==='buff'&&h.s==='def')M.claspLoss(c,w,events,i,plate);
    if(w.u.veil||!(h.v>0))continue;
    if(h.t==='hit'&&h.type===(c.u.dtype||'phys')&&h.by===a.id&&!seen[h.id]&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    }
    if(h.t==='shd'&&!blocked[h.id]){
      blocked[h.id]=true;b.blocks.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){c.sfx(b.blocks.length?'guard':'swoosh');return;}
  c.boom(e.last?'quakeHit':'slam').shake(e.last?(a.big?.47:.33):b.pulse?.13:.23).stop(e.last?.068:.026);
  if(!v.calmN){
    c.light((a.x-8+a.dx*a.reach)/16,(a.y-12+a.dy*a.reach)/16,e.last?44:27,e.last?gold:flare,.58,.27);
    if(a.big&&e.last)c.flash(amber,.074);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('stark',big),{guest:'stark',tier:big?5:4,own:1,
    motion:big?'세 번째에 두 도끼로 마주 찍기':'도끼를 박고 여진으로 땅 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(red).sfx('swell');
      // 여진은 도끼를 내린 열에 남는다. 시전자가 옆으로 움직여도 끝 칸이 바뀌지 않는다.
      var f=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||f;
      var dx=last[0]-f[0],dy=last[1]-f[1],len=Math.hypot(dx,dy)*16;
      var a=M.bindCast(c,'faultaxe',read,{source:c.v,big:big,x:f[0]*16+8,y:f[1]*16+12,
        s:dx?Math.sign(dx):c.u.face<0?-1:1,angle:Math.atan2(dy,dx),dx:Math.sign(dx),dy:Math.sign(dy),
        len:len,reach:Math.min(len,dx?26:16),times:M.beatTimes(c.S),taps:[],gifts:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'hop',a.times[0],big?4:7);
      c.fx('faultFloor',{a:a,dur:c.e.dur+1.42});
      c.fx('faultAxe',{a:a,dur:c.e.dur+.94});
    },cancel:M.cancelCast
  });
});
function spark(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-10,0,-2,-2,0,-14,2,-2,10,0,2,2,0,14,-2,2]);
  poly(g,white,[-6,0,-1,-1,0,-10,1,-1,6,0,1,1,0,10,-1,1]);g.restore();
}
// 가슴판의 두 조각이 걸을 때 한쪽씩 처지고 다시 맞을 때 금을 따라 갈라진다.
function plate(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,walk=calm||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var hit=calm||!w.hit?0:sin(pi*sat(w.hit.t)),thrust=calm||!w.lunge?0:sin(pi*sat(w.lunge.t));
  place(g,1+thrust,-4+walk*.43,.15*walk-.21*thrust,.82);
  poly(g,hit>.25?sun:flare,[-2,-4,1,-4,-.3,-.9,2,-1,-2,5,-.5,1,-3,1]);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.28+1.55*hit),s*(walk*.85+hit),s*(hit*.24+.08*walk),1);g.scale(s,1);
    poly(g,ink,[s,-4,5,-5,6,-2,5,2,1,5,0,4,-s,0,s,0]);
    poly(g,a.big?amber:iron,[s+1,-3,4,-4,5,-2,4,1,1,4,1-s,.6,1+s,.1]);
    poly(g,a.big?sun:silver,[s+1,-3,4,-4,5,-2,4,0,3,-2,1+s,-1]);
    oval(g,3.15,-.3,.84,.84,white);g.restore();
  }
  g.restore();
}
// 쇳날과 자루는 한 축을 같이 돈다. 반대편 도끼는 높은 등과 불빛이 비치는 두 개의 홈을 냈다.
function axe(g,twin,big,small,glint){
  var edge=twin?gold:silver,bright=twin?sun:ice;
  poly(g,ink,[-61,-2,-56,-6,-49,-4,-5,-4,-5,4,-49,4,-56,6,-61,2]);
  poly(g,soil,[-59,-1,-56,-4,-50,-2,-5,-3,-5,2,-49,2,-56,4,-59,1]);
  poly(g,twin?gold:clay,[-58,-1,-56,-3,-49,-2,-6,-3,-6,-1,-49,0]);
  for(var i=0;i<5;i++){
    var x=-51+i*5;
    poly(g,i%4?wine:amber,[x,-3,x+4,-3,x+2,3,x-2,3]);
    poly(g,i%4?red:sun,[x,-3,x+4,-3,x+3,-1,x-1,0]);
  }
  poly(g,ink,[-22,-5,-7,-5,-6,5,-22,5]);
  poly(g,slate,[-21,-3,-7,-3,-6,3,-21,3]);
  poly(g,edge,[-21,-3,-7,-3,-7,-1,-21,-1]);
  for(i=0;i<2;i++){
    x=-21+9*i;g.fillStyle=amber;g.fillRect(x,-4,2,8);
    g.fillStyle=sun;g.fillRect(x,-4,2,3);
  }
  // 위쪽은 쐐기, 아래쪽은 자루까지 길게 휘어 들어오는 넓은 날.
  poly(g,ink,[-11,-1,-6,-6,-9,-14,1,-12,9,-17,7,-5,11,2,17,3,23,-1,21,11,15,20,4,25,-11,25,-21,21,-28,12,-17,14,-9,10]);
  poly(g,twin?amber:iron,[-9,-1,-4,-6,-6,-12,1,-10,7,-14,5,-4,10,4,17,5,21,3,19,11,14,18,3,23,-10,23,-20,19,-24,14,-17,16,-7,11]);
  poly(g,edge,[-6,-12,1,-10,7,-14,5,-4,1,-3,2,-8,-4,-9]);
  poly(g,bright,[7,-14,5,-4,3,-6,4,-10,1,-9]);
  poly(g,edge,[-24,14,-13,18,-3,17,12,12,21,3,19,11,14,18,3,23,-10,23,-20,19]);
  poly(g,bright,[-24,14,-16,19,-7,21,4,20,15,14,21,3,19,11,14,18,3,23,-10,23,-20,19]);
  poly(g,twin?wine:slate,[-8,0,6,-3,11,5,18,6,11,13,-1,18,-11,19,-18,16,-6,11]);
  poly(g,twin?flare:coal,[-7,0,6,-2,8,5,15,7,9,11,-2,15,-12,17,-6,12]);
  poly(g,twin?sun:big?gold:flare,[-11,16,-3,10,-4,5,2,10,9,7,4,12]);
  if(twin){
    poly(g,ink,[-8,-5,-13,-18,-3,-14,0,-18,4,-15,14,-21,10,-7,2,-2]);
    poly(g,amber,[-7,-6,-10,-15,-2,-11,0,-15,4,-12,11,-17,9,-8,2,-3]);
    poly(g,sun,[-10,-15,-5,-8,-1,-6,-2,-11,0,-15,3,-6,5,-7,11,-17,8,-8,1,-2]);
  }
  poly(g,ink,[-9,-4,-1,-9,8,-4,9,4,0,10,-9,5]);
  poly(g,gold,[-7,-3,-1,-7,6,-3,7,3,0,8,-7,4]);
  poly(g,white,[-7,-3,-1,-7,6,-3,0,-4,-7,1]);
  poly(g,wine,[-5,0,0,-5,5,0,0,6]);
  poly(g,twin?sun:red,[-4,0,0,-4,4,0,0,4]);poly(g,white,[-3,0,0,-3,0,0]);
  if(!small){
    for(i=-1;i<=1;i+=2)oval(g,7*i,0,1.2,1.2,ice);
    if(glint>.04)spark(g,11,18,.27,glint,bright);
  }
}
// 날이 지나간 원호의 앞쪽에만 두께를 준다. 도끼를 다시 들어 올리는 동안에는 잔상이 없다.
function arc(g,r,w,d,c){
  if(w<.15||d<.01)return;
  g.beginPath();g.moveTo(r*cos(d),-r*sin(d));g.arc(0,0,r,-d,0);
  g.lineTo(r-w,0);g.quadraticCurveTo(r-w*.18,-r*d*.49,r*cos(d),-r*sin(d));
  g.fillStyle=c;g.fill();
}
function swing(g,a,v,twin,small){
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-a.at,d=b?v.gclk-b.at:t,calm=v.calmN;
  var lifted=0,trail=0,fade=1,shine=0,z=a.big?.8:.84;
  if(twin&&n<3)return;
  if(a.end){
    if(d>.52)return;
    if(!calm){
      fade=1-ramp((d-.12)/.36);
      lifted=.09*sin(pi*sat(d/.24))+.16*(1-fade);
      trail=a.big?1-out(d/.24):0;
      shine=1-ramp(d/.35);
    }
  }else if(!n){
    var q=calm?.52:sat(t/a.times[0]),pull=ramp(q/.5),cut=ramp((q-.49)/.56);
    lifted=.72+.28*pull-.98*cut;trail=calm?0:cut;shine=pull*(1-cut);
  }else if(!a.big||b.pulse){
    if(!calm){
      lifted=.08*sin(pi*sat(d/.19));trail=1-out(d/.26);
      shine=ramp(d/(a.big?.17:.5));
    }
  }else{
    // 첫 박자는 날끝이 닿고 깊이 박히는 두 타. 둘째와 셋째는 각각 거두었다가 다시 휘두른다.
    var f=calm?.5:sat(d/(a.times[n]-a.times[n-1]));
    var down=ramp((f-.51)/.54);
    lifted=twin?1-.99*down:(n===3?.98:.65)*(ramp(f/.49)-.986*down);
    trail=calm?0:down;shine=sin(pi*f);
    if(twin)fade=ramp(f/.34);
  }
  if(fade<=0)return;
  var paired=a.big&&n>=3,offset=twin?Math.min(a.len-2,a.reach+32):a.reach;
  var x=a.x+a.dx*offset,y=a.y+a.dy*offset+3;
  if(!a.dx&&paired)x+=(twin?1:-1)*a.s*12;
  if(paired&&a.len<54&&a.dx)y+=twin?-9:5;
  if(paired)z=twin?.83:.77;
  var angle=twin?.18:.14,tilt=angle-lifted*1.69;
  place(g,x,y,0,z);g.scale(twin?-a.s:a.s,1);g.globalAlpha*=fade;
  g.translate(-36*cos(angle)+21*sin(angle),-36*sin(angle)-21*cos(angle));
  g.rotate(tilt);
  if(!small&&trail){
    g.save();g.rotate(.29);g.globalAlpha*=.76;
    arc(g,58,27*trail,1.44*trail,twin?amber:red);
    arc(g,58,10*trail,1.44*trail,twin?sun:flare);
    arc(g,61,3*trail,1.21*trail,twin?white:gold);g.restore();
  }
  g.translate(36,0);axe(g,twin,a.big,small,shine);g.restore();
}
// 금의 마디는 찍은 순간부터 닫힐 때까지 같은 곳에 둔다. 마지막 칸 너머로 뻗지 않는다.
var zig=[0,-1,2,-2,1,2,-1,1,-2,2,0,-2,1,-1,2,-1,0];
function split(g,len,w,c){
  g.beginPath();
  for(var s=-1;s<=1;s+=2){
    for(var j=0;j<zig.length;j++){
      var i=s<0?j:zig.length-1-j,k=i/(zig.length-1);
      var x=5+k*(len-5),y=zig[i]+s*w*(i===0||i===zig.length-1?0:.69+.17*(i%3));
      if(!j&&s<0)g.moveTo(x,y);else g.lineTo(x,y);
    }
  }
  g.closePath();g.fillStyle=c;g.fill();
}
function stone(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-6,-2,-3,-5,3,-4,6,-1,4,4,-3,5,-6,2]);
  poly(g,soil,[-5,-1,-2,-4,3,-3,5,-1,3,3,-3,4]);
  poly(g,hot?flare:rock,[-5,-1,-2,-4,3,-3,5,-1,1,2,-2,2]);
  poly(g,hot?gold:clay,[-5,-1,-2,-4,3,-3,0,0]);g.restore();
}
X.kind('faultFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length,b=a.taps[n-1];
  if(!b||!M.visibleCaster(v,a)||a.len<6)return;
  var calm=v.calmN,small=M.compactCast(v),d=v.gclk-b.at;
  if(a.end&&d>1.23)return;
  var t=calm?.15:d,close=a.end?ramp((t-.58)/.65):0;
  var strength=a.end?(a.big?1.34:1):b.pulse?.47:.73;
  var jump=1-ramp(t/.38),w=(1-close)*(4.2+strength*(3+3*jump));
  place(g,a.x,a.y,a.angle,1);g.globalAlpha*=1-close;
  split(g,a.len,w*1.44,soil);split(g,a.len,w*1.16,ink);split(g,a.len,w*.76,wine);
  split(g,a.len,w*(.39+.17*jump),red);split(g,a.len,w*.33,flare);split(g,a.len,w*.15,gold);
  if(jump>.15)split(g,a.len,w*.085,white);
  for(var i=0;i<a.len/8-1;i++){
    var s=i%2?1:-1,x=10+8*i;
    var q=sat((t-i*.009)/.47),lift=q*(1-q)*4*strength;
    var y=s*(w*.87+lift*3),r=(i%3)*.22-.27;
    if(!small){
      g.save();g.translate(x,y);g.scale(1,s);
      poly(g,soil,[-5,-3,3,-1,7,5,1,4,5,11,-2,5,-1,2,-5,3]);
      poly(g,rock,[-5,-3,3,-1,6,4,0,2,-3,3]);
      poly(g,clay,[-5,-3,3,-1,6,4,-2,0]);g.restore();
    }
    stone(g,x,y-.65*lift,r+s*.33*lift,.74+.26*lift,false);
    if(small||calm||lift<.04)continue;
    // 돌조각의 무게는 겨눈 방향과 무관하게 화면 아래로 작용한다.
    var h=(9+(i*7)%15)*lift;
    place(g,x,y+s*lift*8,-a.angle,1);
    stone(g,s*q*6,-h,r+s*q*4,(.48+.16*(i%3))*(1-q*q),i%3===0);
    stroke(g,s*q*6,-h-1,s*q*3,-h*.4,1.2,2.8*lift,red,gold);g.restore();
  }
  g.restore();
}});
// 보호막에 튕긴 푸른 조각과 실제로 베인 자리의 불씨를 나눈다.
function contact(g,b,v,q,blocked){
  var marks=blocked?b.blocks:b.hits;
  for(var i=0;i<marks.length;i++){
    var h=marks[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,h.x,h.y,0,1-q);
    if(blocked){
      for(var s=-1;s<=1;s+=2)stroke(g,s*3,-9,s*3,8,-s*10,4,iron,ice);
    }else{
      spark(g,0,1,i%2?.51:-.42,b.pulse?.55:.91,gold);
      if(!M.compactCast(v))stroke(g,-3,9,6,-11-9*q,3,4,red,sun);
    }
    g.restore();
  }
}
function gift(g,v,h,t){
  var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead||!v.onScreen(w.x,w.y))return;
  var q=out(t/.72),height=6+sat(h.n/30)*8;
  place(g,w.x*16+8,w.y*16+15-height*q,0,.86);
  g.globalAlpha*=1-ramp((t-.3)/.45);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(8+q*2,0);
    poly(g,ink,[-3,1,5,-7,3,3,-4,7]);
    poly(g,amber,[-2,2,4,-5,2,2,-3,5]);
    poly(g,sun,[-2,2,4,-5,0,2,-3,5]);g.restore();
  }
  g.restore();
}
X.kind('faultAxe',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),b=a.taps[a.taps.length-1];
  swing(g,a,v,true,small);swing(g,a,v,false,small);
  if(!b)return;
  var d=v.gclk-b.at,t=v.calmN?.11:d;
  if(d<.31){
    var q=out(t/.32);
    contact(g,b,v,q,true);contact(g,b,v,q,false);
  }
  if(a.end&&d<.76)for(var i=0;i<a.gifts.length;i++)gift(g,v,a.gifts[i],t);
}});
M.solo.stark={floor:1,delay:.06,span:.94,
  scene:function(g,p){
    var a=p.faultaxe,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.taps.length)return;
    var q=sat(p.t/a.times[0]);
    place(g,a.x,a.y,a.angle,1);
    for(var i=0;i<5;i++){
      var x=5+(a.reach-5)*i/5,s=i%2?-1:1;
      stone(g,x,s*(4+q*5),s*q,.23+.22*q,false);
    }
    g.restore();
  },
  // 두 날 사이로 남은 불씨가 양쪽에서 모인다. 이미 땅이 갈라진 자리만 지나간다.
  draw:function(g,p,t,v){
    var a=p.faultaxe;if(!a||!a.end||!M.visibleCaster(v,a)||!a.len)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var x=(a.len+6)/2+s*(a.len-6)*.5*(1-ramp(t)),y=s*6*sin(pi*t);
      var tail=(a.len+6)/2+s*(a.len-6)*.5*(1-ramp(t-.32));
      stroke(g,tail,y*1.2,x,y,s*9,6,wine,flare);
      stroke(g,tail,y*1.2,x,y,s*9,2,amber,sun);
      spark(g,x,y,s*t,.42*sin(pi*t),gold);
    }
    g.restore();
  }
};
})(DS);
