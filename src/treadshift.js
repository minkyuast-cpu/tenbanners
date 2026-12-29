// 캐시 랭. 짧게 차는 한 발과 뒤축을 구르고 뛰어올라 내려찍는 두 발.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#1b102e',sole='#4f2766',purple='#7b43b2',lilac='#bb93ff',pearl='#fff6ff',
    rose='#db358b',pink='#ff87ba',sun='#ffe27a',dirt='#684054',dust='#d18761';
function read(c,events,i){
  var a=c.treadshift,v=c.V,e=events[i],ids=e.ids||[];
  if(a.end||a.cut||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id&&h.t==='leap'&&h.dash)a.land=[h.x,h.y];
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(e.last&&a.big&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0)){
      M.clasp(c,w,'st','slow',tread);w.snare.full=w.u.st.slow.t;
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  if(e.last)c.boom(a.big?'quakeHit':'slam').shake(a.big?.46:.3).stop(a.big?.072:.045);
  else c.sfx('kick').shake(.15);
  if(!c.calm)c.light((a.cx-8)/16,(a.cy-8)/16,e.last?46:25,pink,.6,.25);
}
function cast(c){
  var big=!!c.S.wa,o=c.e.from||[c.ux,c.uy],q=c.tiles[0]||o,dx=q[0]-o[0],dy=q[1]-o[1],n=0;
  // 기병 전법의 양옆 두 칸은 발을 옮기는 길에 넣지 않는다.
  while(n<c.tiles.length&&c.tiles[n][0]===o[0]+dx*(n+1)&&c.tiles[n][1]===o[1]+dy*(n+1))n++;
  var x=o[0]*16+8,y=o[1]*16+8;
  D.WI_FXH.con(c);c.dim(c.e.dur+.4).castPose(rose).sfx('swoosh');
  M.windup(c,big?'hop':'back',big?.33:.14,big?4:2);
  var a=M.bindCast(c,'treadshift',read,{big:big,x:x,y:y,dx:dx,dy:dy,s:dx||c.u.face||1,
    cx:x+dx*8*(n+1),cy:y+dy*8*(n+1),owner:c.u,tiles:c.tiles,times:M.beatTimes(c.S),taps:[],push:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('wi_doom_cassie',{a:a,dur:c.e.dur+.84});
    c.fx('treadFlint',{a:a,dur:c.e.dur+.61});
  }
}
D.WI_DOOM_FX.kinds.cassie='wi_doom_cassie';
D.WI_VFX.doom_cassie={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('cassie',big),{guest:'cassie',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'뒤축을 구르고 솟아올라 바닥 내리찍기':'한걸음에 커진 운동화로 걷어차기'});
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 밑창 자국에 끼인 자갈. 발을 내디디면 갈라지고, 몸을 내질러도 뒤꿈치에 끌려온다.
function tread(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,k=calm||!w.lunge?0:sin(w.lunge.t*pi),flinch=calm||!w.hit?0:sin(w.hit.t*pi);
  var walk=calm||!step?0:sin(w.t*pi)*(step===1?1:-1),life=sat(w.u.st.slow.t/w.snare.full);
  place(g,-1-2*k,-1+walk*.5,-.14*walk,.8+.2*life);
  g.globalAlpha*=ramp(life*6);
  for(var j=-1;j<=1;j+=2){
    place(g,j*(3+flinch*2)-k+(j<0?-1:0),-Math.max(0,j*walk*2)-j*k,.17*j+.4*walk,1);
    poly(g,ink,[-3,0,-2,-3,1,-3,3,-1,3,1,-2,2]);
    poly(g,sole,[-2,0,-1,-2,1,-2,2,0,-1,1]);
    box(g,j>0?pink:lilac,-1,-2,2,2);
    g.restore();
  }
  if(k&&!M.compact(v))stroke(g,-4,0,-6-k*9,1,-2,2*k,rose,pearl);
  g.restore();
}
// 밑창의 접힘선을 기준으로 뒤꿈치가 먼저 들린다. 끈은 발목이 젖혀질 때 한 박자 늦게 휘어진다.
function shoe(g,flex,tail,small){
  if(!small){
    stroke(g,-9,-17,-36-6*tail,-16-7*tail,-8,4,rose,pink);
    stroke(g,-8,-19,-29-5*tail,-22-6*tail,-4,3,purple,lilac);
  }
  place(g,-3,-3,flex,1);
  poly(g,ink,[-19,-18,-12,-18,-9,-15,-4,-15,-1,-20,4,-20,7,-11,11,-8,7,-1,2,2,-18,2,-20,-4,-18,-11]);
  poly(g,purple,[-17,-16,-12,-16,-8,-13,-2,-13,0,-18,3,-18,6,-9,10,-6,3,0,-16,0,-18,-4,-16,-10]);
  poly(g,lilac,[-17,-16,-13,-16,-9,-13,-4,-13,-8,-10,-15,-12,-16,-6]);
  poly(g,pearl,[-16,-14,-11,-14,-4,-10,-9,-10,-16,-12]);
  poly(g,sole,[-17,-4,-11,-9,-7,-6,0,-8,8,-4,5,0,-17,0]);
  poly(g,rose,[-18,-5,-11,-8,-2,-6,-4,-3,-18,-1]);
  box(g,pink,-17,-6,6,2);box(g,ink,-14,-12,5,5);box(g,sun,-13,-11,3,3);
  g.restore();
  poly(g,ink,[-23,-6,-12,-6,-7,-13,2,-16,10,-11,18,-10,23,-7,24,-3,22,1,14,4,2,4,-3,2,-8,2,-10,4,-21,4,-23,2]);
  poly(g,pearl,[-21,-5,-11,-4,-6,-12,1,-14,9,-9,18,-8,21,-6,22,-3,16,-1,3,-1,-6,-3,-21,-2]);
  poly(g,lilac,[-11,-4,-4,-10,1,-9,7,-5,13,-7,17,-5,21,-5,16,-2,6,-1,-4,-2]);
  for(var i=0;i<3;i++){
    place(g,-5+4*i,-12+2*i,-.63,1);
    box(g,sole,-1,0,2,6);box(g,rose,-1,0,2,2);g.restore();
  }
  poly(g,rose,[-21,-2,-9,-3,2,0,16,-1,22,-3,21,0,15,2,2,2,-5,0,-9,0,-11,2,-20,2]);
  box(g,pink,-20,-2,9,2);box(g,pink,6,0,9,1);
  for(i=3;i<19;i+=5)box(g,ink,i,1,2,2);
  box(g,ink,-17,1,2,2);
}
function soleprint(g,a,t,d,small){
  var k=a.end?1:out(t*8),fade=1-ramp((d-.19)/.55);
  g.save();g.globalAlpha*=fade*.81;
  for(var i=0;i<a.tiles.length;i++){
    var tile=a.tiles[i];
    place(g,tile[0]*16+8,tile[1]*16+13,Math.atan2(a.dy,a.dx),.55+.45*k);
    poly(g,ink,[-8,0,-4,-4,4,-5,8,-1,5,4,-3,5]);
    poly(g,a.end?rose:purple,[-6,1,-4,-3,6,-2,4,2,-3,4]);
    for(var j=-1;j<=1;j++)box(g,sole,4*j-1,-2,2,4);
    g.restore();
  }
  if(a.end){
    for(i=0;i<a.push.length;i++){
      var r=a.push[i],z=out(d/.22);
      stroke(g,r.x,r.y,r.x+r.dx*z,r.y+r.dy*z,3,6,dirt,dust);
      if(!small)stroke(g,r.x,r.y,r.x+r.dx*z,r.y+r.dy*z,-3,2,rose,sun);
    }
  }
  g.restore();
}
X.kind('wi_doom_cassie',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,small=M.compactCast(v);
  if(d>=.74)return;
  if(v.calmN){if(!a.end)soleprint(g,a,.1,0,true);return;}
  soleprint(g,a,t,d,small);
  if(d>.45)return;
  // 뒤축은 몸무게에 눌렸다 튀어 오른다. 정점에서 발끝이 내려가고 착지 순간에 다시 납작해진다.
  var up=a.big?ramp((t-.115)/.53):0,drop=a.big?sat((t-.64)/(a.times[1]-.64)):0;
  drop*=drop;
  var jump=up*(1-drop),run=out(t/a.times[0]),release=ramp((d-.13)/.32);
  var toe=a.big?0:out(d/.19),z=(.26+(a.big?.77:1.21)*run+(a.big?.74*up:0))*(1-.73*release);
  var x=a.x+(a.cx-a.x)*run+a.dx*(toe*16+6*jump),y=a.y+(a.cy-a.y)*run+3+a.dy*(toe*16+6*jump);
  var crush=a.taps.length?1-ramp((v.gclk-a.taps[a.taps.length-1].at)/.14):0;
  var angle=a.big?-.31*(1-up)+(.07+.24*drop)*jump-.28*release:-.58*(1-run)+.23*toe;
  if(a.land){
    x+=(a.land[0]*16+8-x)*release;
    y+=(a.land[1]*16+12-y)*release;
  }
  place(g,x,y-24*jump-10*(1-run)-sin(pi*release)*8,0,z);
  g.globalAlpha*=1-release;g.scale(a.s*(1+.09*crush),1-.22*crush);g.rotate(angle);
  shoe(g,-.18*jump+.13*crush+.25*release,run-jump,small);
  g.restore();
}});
// 발자국과 운동화는 병사 뒤에 둔다. 앞에는 실제로 맞은 지점에서 튄 돌조각만 보인다.
X.kind('treadFlint',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(v.calmN||!M.visibleCaster(v,a))return;
  var small=M.compactCast(v);
  for(var i=0;i<a.taps.length;i++){
    var b=a.taps[i],z=(v.gclk-b.at)/.42;if(z>=1)continue;
    var strength=a.end===b?(a.big?1.24:1):.63;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];
      place(g,h.x,h.y,0,strength);g.globalAlpha*=1-z*z;
      if(z<.35)stroke(g,-7,-2,9,2,-1,(1-z/.35)*4,rose,pearl);
      for(var s=-1;s<=1;s+=2){
        var k=sin(pi*z),r=s*(4+12*z);
        place(g,r,2-k*(s>0?10:15),s*(.1+z*4),1-.42*z);
        poly(g,ink,[-4,2,-2,-4,3,-2,3,1,0,3]);
        poly(g,dirt,[-3,1,-2,-3,2,-2,1,1]);
        poly(g,sun,[-2,-3,2,-2,0,0,-3,1]);g.restore();
        if(!small)box(g,pink,1.45*r,-7*k,2,2);
      }
      g.restore();
    }
  }
}});
M.solo.cassie={floor:1,delay:.01,span:.57,
  scene:function(g,p){
    var a=p.treadshift;if(!a||a.cut||a.owner.dead||a.owner.veil||a.end)return;
    var q=out(p.t/a.times[0]),lift=a.big?sin(pi*sat(p.t/a.times[1])):0;
    // 첫 걸음에 눌린 길 양옆으로 작은 흙덩이가 들썩인다.
    place(g,a.cx,a.cy+5,Math.atan2(a.dy,a.dx),1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      stroke(g,-29,6,18*q,8+6*lift,7,2.4,purple,pink);
      for(var j=-1;j<=1;j++){
        var x=j*13,y=10+(j===0?10:7)*lift;
        poly(g,dirt,[x-4,y+1,x-2,y-3,x+3,y-2,x+4,y+1]);
        box(g,j===0?sun:dust,x-2,y-3,4,2);
      }
      g.restore();
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.treadshift;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 발밑이 갈라지는 충격은 밀려나지 않는 상대에게도 남는다.
    var q=out(t);
    for(var j=0;j<a.end.hits.length;j++){
      var h=a.end.hits[j];
      place(g,h.x,h.y+3,Math.atan2(a.dy,a.dx),1);
      for(var k=-1;k<=1;k+=2)poly(g,dirt,[0,0,4*k,2,6*k,-2,17*k*q,0,6*k,1,4*k,5]);
      g.restore();
    }
    for(var i=0;i<a.push.length;i++){
      var r=a.push[i];
      place(g,r.x+r.dx*q,r.y+r.dy*q,Math.atan2(r.dy,r.dx),1);
      for(var s=-1;s<=1;s+=2)stroke(g,-7,0,7,12*s*q,5*s,4*(1-t),dirt,sun);
      g.restore();
    }
  }
};
})(DS);
