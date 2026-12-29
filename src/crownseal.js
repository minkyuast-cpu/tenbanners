// 쇠가면이 부른 번개. 각성은 다섯 개의 금속 날을 차례로 세우고 왕의 도장을 내리찍는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,round=Math.round;
var ink='#0a1624',iron='#273249',silver='#aec9d6',ice='#e4fffd',pine='#035451',
    jade='#00c67d',mint='#76ff9a',lime='#d7ff58',white='#fffde9',brass='#a65a28',gold='#ffbd37',sun='#fff295';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),w,h);}
// 작은 피해가 반올림으로 사라지는 박자도 있다. 방전과 명중, 표식과 둔화를 따로 읽는다.
function read(c,ev,i){
  var a=c.crown,v=c.V,e=ev[i],b={at:v.gclk,hits:[],drain:0};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)){
      b.hits.push(h.id);
      if(!w.u.veil&&!v.calmN)c.burst(w.x,w.y-.3,[mint,white,a.big?gold:jade],e.last?5:2,{spd:60,up:40,life:.4});
    }
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain-=h.v;
    if(h.t!=='status'||!(h.s==='mark'||a.big&&h.s==='slow'))continue;
    var mark=h.s==='mark',st=M.activeStatus(c,w,ev,i,mark?a.power:0);
    if(!st)continue;
    M.clasp(c,w,'st',h.s,mark?pin:boot);
    w[mark?'seam':'snare'].full=st.t;
    a[h.s].push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('thunder').shake(a.big?.42:.28).stop(a.big?.06:.04);
    if(!v.calmN){
      c.light(c.cx,c.cy,46,mint,.8,.3);
      c.fx('crack',{x:c.cx,y:c.cy+.3,r:a.big?30:22,n:7,c:pine,dur:1.6});
      if(a.big)c.wash(pine,.1,.6);
    }
  }else if(b.hits.length){
    c.sfx('zap').shake(.09);
    if(!v.calmN)c.light(c.cx,c.cy,25,jade,.5,.18);
  }
}
function cast(c){
  var big=!!c.S.wa;
  var times=M.beatTimes(c.S).map(function(t){return c.e.fall+t;});
  D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(mint).sfx('chant');
  var mark=c.S.eff.find(function(h){return h.s==='mark';});
  var a=M.bindCast(c,'crown',read,{big:big,power:mark.p,source:c.v,x:c.cx*16+8,y:c.cy*16+8,
    times:times,taps:[],mark:[],slow:[]});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,'rise',big?.57:.3,3);
  if(!c.calm)c.light(c.cx,c.cy,34,mint,.5,times[0]);
  c.fx('wi_doom_doom',{a:a,big:big,hit:.56,dur:c.e.dur+.91});
}
D.WI_DOOM_FX.kinds.doom='wi_doom_doom';
D.WI_VFX.doom_doom={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('doom',big),{guest:'doom',tier:big?5:4,own:1,
    motion:big?'번개 다섯 줄기를 모아 왕의 도장 찍기':'쇠가면에서 번개를 내려 표식 박기',
    cast:cast,cancel:M.cancelCast
  });
});
// 손목 걸쇠에는 표식이, 발등의 쇠신에는 둔화가 남는다. 면역과 해제도 제 부위에만 적용한다.
function pin(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var z=still?1:ramp(w.u.st.mark.t/w.seam.full*4);
  place(g,h.x+2+atk,h.y-1+walk*.75,h.angle+.29*walk+1.23*atk-.74*hit,.81*h.z);
  g.globalAlpha*=.42+.58*z;
  box(g,ink,-3,-2,7,5);box(g,a.big?gold:silver,-2,-1,5,3);
  box(g,ink,-1,-1,3,3);box(g,hit>.4?white:mint,0,0,1,1);
  rod(g,0,-1,0,.49*(.72+.28*z),a.big,hit>.35);
  if(!M.compact(v)&&(hit>.3||atk>.4)){
    box(g,mint,-1,-12,2,4);box(g,white,0,-14,3,2);box(g,lime,2,-16,1,2);
  }
  g.restore();
}
function boot(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var z=still?1:ramp(w.u.st.slow.t/w.snare.full*5);
  for(var s=-1;s<=1;s+=2){
    var up=Math.max(0,s*walk);
    place(g,s*(3.5+atk+hit)-atk,1-2*up-s*hit,.23*walk+.34*s*hit-.32*atk,.82);
    g.globalAlpha*=.48+.52*z;
    box(g,ink,-3,-4,6,5);box(g,ink,2,-2,3,3);box(g,iron,-2,-3,4,3);
    box(g,hit>.4?white:gold,-2,-3,4,1);box(g,mint,1,-1,3,1);
    if(!M.compact(v)&&!up&&(walk||atk))box(g,lime,-6,0,2,1);
    g.restore();
  }
}
// 11×20 쇠날. 날끝은 바깥으로, 전기를 받는 홈은 도장 쪽으로 향한다.
var blades=[],rows=[
  '.....s.....','....swg....','....swg....','...kswgk...','...kswgk...',
  '..kkswgkk..','..kgswgsk..','.kkgswgskk.','.kgkswgkgk.','ksgkswgkgsk',
  'kgkkswgkkgk','kgkgggggkgk','kkswwwwwskk','.kgkmmmkgk.','.kkkmwmkkk.',
  '..kgmmmgk..','..kswwwsk..','...kgkgk...','....kmk....','.....k.....'];
function rod(g,x,y,r,k,big,on){
  var idx=(big?2:0)+(on?1:0),cv=blades[idx];
  if(!cv){
    cv=blades[idx]=document.createElement('canvas');cv.width=11;cv.height=20;
    var b=cv.getContext('2d'),pal={k:ink,s:big?gold:silver,w:on?white:big?sun:ice,g:big?brass:iron,m:on?lime:jade};
    for(var j=0;j<rows.length;j++)for(var i=0;i<11;i++){
      var c=pal[rows[j][i]];if(c)box(b,c,i,j,1,1);
    }
  }
  place(g,round(x),round(y),r,k);g.imageSmoothingEnabled=false;g.drawImage(cv,-5,-19);g.restore();
}
// 세 갈래로 솟은 도장 손잡이. 가운데 옥이 양쪽 날보다 먼저 불을 받는다.
function seal(g,x,y,k,flash){
  place(g,round(x),round(y),0,k);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    box(g,ink,0,-10,21,10);box(g,ink,0,-13,18,4);
    box(g,brass,0,-9,19,8);box(g,gold,0,-9,19,5);box(g,sun,0,-9,14,2);
    box(g,ink,0,-6,17,2);box(g,flash?white:mint,0,-5,17,1);
    box(g,ink,0,-15,15,5);box(g,iron,0,-13,16,2);
    box(g,ink,0,-21,12,7);box(g,pine,0,-19,10,5);
    box(g,gold,7,-16,6,2);box(g,sun,7,-16,4,1);
    box(g,brass,15,-8,3,5);box(g,white,16,-7,1,3);
    rod(g,11,-15,s*.46,.84,true,flash);g.restore();
  }
  rod(g,0,-14,0,1.35,true,true);
  box(g,ink,-5,-22,11,11);box(g,ink,-3,-24,7,15);
  box(g,gold,-4,-21,9,9);box(g,sun,-2,-23,5,13);
  box(g,pine,-3,-20,7,7);box(g,jade,-2,-21,5,8);
  box(g,mint,-2,-20,3,6);box(g,flash?white:lime,-1,-21,3,3);box(g,white,-2,-20,2,2);
  g.restore();
}
// 바탕과 빛이 같은 꺾임을 지나도록 번개 한 줄의 경로는 한 번만 만든다.
function zap(g,x,y,tx,ty,seed,heavy){
  var dx=tx-x,dy=ty-y,len=Math.sqrt(dx*dx+dy*dy)||1;
  g.beginPath();g.moveTo(round(x),round(y));
  for(var i=1;i<8;i++){
    var t=i/8,w=(i%2?-1:1)*(3+2*sin(seed+i*2.21))*sin(pi*t)/len;
    g.lineTo(round(x+t*dx-w*dy),round(y+t*dy+w*dx));
  }
  g.lineTo(round(tx),round(ty));g.lineJoin='bevel';
  g.strokeStyle=pine;g.lineWidth=heavy?7:4;g.stroke();
  g.strokeStyle=heavy?lime:mint;g.lineWidth=heavy?5:2.8;g.stroke();
  g.strokeStyle=white;g.lineWidth=heavy?2.6:1.3;g.stroke();
}
// 첫 방전은 원래 있던 쇠가면과 녹색 진을 쓴다. 기다리는 시간은 낙하 예고까지 포함한다.
function mask(g,p,a,v,dt){
  var b=a.taps[0],age=b?v.gclk-b.at:0;
  if(age>.56)return;
  var f=v.calmN?.5:b?p.hit+.44*sat((age+.02)/.58):p.hit*sat((dt+.04)/a.times[0]);
  g.save();
  X.KINDS.doom_mask.draw(g,p,f,v.gclk,v,a.x,a.y);
  g.restore();
}
// 다섯 홈을 돌아가며 번개를 내린다. 마지막 홈이 닫히면 금속 날들이 도장으로 모인다.
function prongs(g,a,dt,now,small,still){
  var n=a.taps.length,r=still?.9:out((dt+.045)/.7);
  var close=still?0:ramp((dt-a.times[4])/(a.times[5]-a.times[4]));
  var turn=still?0:.26*sin(dt*3)*ramp((dt-1)/.4),x=a.x,y=a.y;
  for(var i=0;i<5;i++){
    var angle=(i===4?0:(i%2?1:-1)*(i<2?1.54:.88))+turn;
    var dx=sin(angle),dy=-cos(angle);
    var b=a.taps[i],age=b?now-b.at:0,pulse=b&&!still?1-ramp(age/.32):0;
    var tx=x+dx*(27+10*r-9*pulse)*(1-close),ty=y-13+dy*(24+6*r)-16*close;
    if(i===4)ty-=11*(1-close)*(1-ramp((dt-1)/.5));
    if(!still&&pulse&&i===n-1&&age<.32){
      g.save();g.globalAlpha*=1-ramp((age-.16)/.16);
      zap(g,tx,ty,x,y+2,age*22+i,!small);
      g.restore();
    }
    if(close>=1)continue;
    g.save();g.globalAlpha*=(1-.8*close)*(b||still?1:.73);
    rod(g,tx,ty,angle,(.53+.64*r+.26*pulse)*(1-.42*close),true,!!b);
    g.restore();
  }
}
// 도장이 부딪친 자리 양옆으로 톱니처럼 금이 뻗는다. 손잡이가 반동으로 먼저 올라간다.
function blow(g,a,age,small){
  var big=a.big,x=a.x,y=a.y+5;
  var t=sat(age/.78),k=out(t),lift=sin(pi*sat((t-.07)/.93));
  g.save();g.globalAlpha*=1-ramp((t-.34)/.66);
  for(var s=-1;s<=1;s+=2){
    var l=(big?58:39)*(.31+.69*k);
    zap(g,x,y,x+s*l,y+5,2*s+k,big&&!small);
    if(!small){
      var n=big?5:3;
      for(var i=0;i<n;i++){
        var r=(18+i*8)*(.35+.65*k),h=lift*(38-i*6);
        box(g,i%2?mint:big?gold:silver,x+s*r,y-h,3,4);
        box(g,white,x+s*r,y-h,2,2);
      }
      if(big)zap(g,x+s*l,y+5,x+s*(l+7),y-lift*37,s*4+t,false);
    }
  }
  if(big){
    var yy=y-20*lift-9*t;
    if(t<.48&&!small)zap(g,x,y,x,yy-70,age*20,true);
    seal(g,x,yy,1.2-.15*t,t<.18);
  }else{
    rod(g,x,y-1-7*lift,0,1.52,big,t<.44);
  }
  g.restore();
}
X.kind('wi_doom_doom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var dt=v.gclk-a.at,still=v.calmN,small=M.compactCast(v),d=a.end?v.gclk-a.end.at:0;
  if(still&&a.end){
    if(d<.52){
      if(a.big)seal(g,a.x,a.y-18,.9,false);
      else rod(g,a.x,a.y-12,0,1.25,false,true);
    }
    return;
  }
  mask(g,p,a,v,dt);
  if(a.end){
    if(d<.78)blow(g,a,d,small);
    return;
  }
  if(a.big){
    prongs(g,a,dt,v.gclk,small,still);
    if(a.taps.length===5&&!still){
      var q=sat((dt-a.times[4])/(a.times[5]-a.times[4]));
      if(q>.18)seal(g,a.x,a.y-39+42*q*q*q,.61+.59*q,true);
    }
  }else{
    var q=still?.44:sat((dt+.04)/a.times[0]);
    for(var s=-1;s<=1;s+=2)
      rod(g,a.x+s*(26-20*q*q*q),a.y-8-14*sin(pi*q),s*(1.27-q),.77+.39*q,false,true);
  }
}});
// 마지막 도장 자국은 소모한 기운을 금빛 칸으로 남기고, 네 모서리부터 떨어져 나간다.
M.solo.doom={floor:1,delay:.05,span:1.12,
  scene:function(g,p,pen){
    var a=p.crown,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    if(a.big&&a.taps.length)D.direction.book.doom.draw(g,p,pen);
    var h=sin(pi*p.h),s=w.u.face<0?-1:1;
    rod(g,p.x+s*(8+5*h),p.y-3,-s*(.26+.41*h),.63+.19*h,a.big,true);
  },
  draw:function(g,p,t,v){
    var a=p.crown;if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    var fade=ramp((t-.5)/.5),r=round(27+10*out(t*3)+12*fade),span=round((1-fade)*r);
    place(g,round(a.x),round(a.y+4),0,1);g.scale(1,.57);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      box(g,ink,-r,-r,span+3,6);box(g,ink,-r,-r,6,span+3);
      box(g,gold,1-r,1-r,span,3);box(g,sun,1-r,1-r,3,span);
      box(g,mint,7-r,7-r,span,2);box(g,mint,7-r,7-r,2,span);
      box(g,ink,-r-3,-r-3,10,10);box(g,lime,-r-1,-r-1,6,6);box(g,white,-r,-r,3,3);
      if(a.end.drain)for(var j=0;j<5&&j*10<a.end.drain;j++)box(g,gold,j*6-13,11-r,4,4);
    }
    g.restore();
  }
};
})(DS);
