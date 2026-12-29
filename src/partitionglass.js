// 유리막을 가르는 접칼. 맞은 이의 발목에는 느려진 동안만, 손목에는 표식이 남은 동안만 유리가 걸린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=2*pi,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#10172f',steel='#48577d',cobalt='#174b99',sea='#2883e0',blue='#64cbff',
    ice='#b5efff',white='#f5feff',brass='#b2662b',sun='#ffd867';
function spray(c,w){
  c.burst(w.x,w.y-.25,[ice,blue,white],c.lite?2:4,{spd:44,up:33,life:.31});
}
function read(c,ev,i){
  var a=c.glass,b=M.readFall(c,ev,i,a.big&&pin,boot,spray);
  if(!M.visibleCaster(c.V,a))return;
  c.boom('slash').shake(a.big?.35:.22).stop(.05);
  if(c.calm)return;
  c.light((a.x-8)/16,(a.y-8)/16,46,blue,.75,.4);
  if(a.big)c.flash(ice,.06);
  if(b.hits.length)c.at(a.big?.43:.19,function(){
    if(M.visibleCaster(c.V,a))c.sfx(a.big?'runeTick':'swoosh');
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('law',big),{guest:'law',tier:big?5:4,own:1,
    motion:big?'엇갈린 두 날로 유리막을 쪼개 표식 박기':'접칼로 막을 갈라 발목에 유리 채우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.68).castPose(blue).sfx('ward');
      var q=M.diamondCenter(c,c.tiles),mark=c.S.eff.find(function(e){return e.s==='mark';});
      var a=M.bindCast(c,'glass',read,{big:big,power:mark&&mark.p,source:c.v,x:q.x,y:q.y,
        reach:c.e.dur,s:q.x===c.ux*16+8?(c.u.face<0?-1:1):q.x<c.ux*16+8?-1:1,slow:[],mark:[],taps:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.reach,4);
      c.fx('partitionglass',{a:a,dur:a.reach+(big?1.15:.84)});
    },cancel:M.cancelCast
  });
});
// 같은 유리 조각을 공중에서는 정육면체로, 손목에 박힐 때는 두 쪽으로 갈라진 채 그린다.
function chip(g,open){
  var gap=open*2.7;
  poly(g,ink,[-6-gap,-3,0,-6-open,6+gap,-3,6+gap,4,0,7+open,-6-gap,4]);
  poly(g,sea,[-5-gap,-3,-gap,0,-gap,5,-5-gap,3]);
  poly(g,cobalt,[gap,0,5+gap,-3,5+gap,3,gap,5]);
  poly(g,ice,[-5-gap,-3,0,-5-open,5+gap,-3,0,0]);
  poly(g,white,[-5-gap,-3,-1,-5,2,-4,-2,-2]);
  if(open)poly(g,sun,[-gap,-4,1,-2,gap,-4,1,1,gap,2,-1,5,-gap,0,0,0]);
}
function pin(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.seam,name,still?'':pose),walk=still?0:step===1?1:step===2?-1:0;
  var hit=still||!w.hit?0:sin(pi*sat(w.hit.t)),atk=still||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var k=still?1:ramp(w.u.st.mark.t/w.seam.full*3);
  place(g,h.x+1.5+atk,h.y-.5+walk*.7,h.angle+walk*.17+atk*.96-hit*.54,h.z*(.42+.2*k));
  chip(g,.36+.64*hit+.28*atk);
  if(!M.compact(v)&&hit>.1)stroke(g,-10,8,10,-9,0,4*hit,sun,white);
  g.restore();
}
function boot(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var hit=still||!w.hit?0:sin(pi*sat(w.hit.t)),atk=still||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var k=still?1:ramp(w.u.st.slow.t/w.snare.full*4);
  for(var s=-1;s<=1;s+=2){
    var up=Math.max(0,s*walk);
    place(g,s*(3.1+atk)+.8*walk-hit,.5-up*1.8+s*hit,.26*walk-.35*atk,.69+.14*k);
    poly(g,ink,[-5,-4,1,-3,5,0,4,2,-4,2]);
    poly(g,cobalt,[-4,-3,1,-2,4,0,3,1,-3,1]);
    poly(g,blue,[-4,-3,1,-2,4,0,-2,0]);
    poly(g,hit>.4?white:ice,[-4,-3,-1,-2,-2,0]);
    if(!M.compact(v))stroke(g,-3,1,-4-(4+5*up+atk*5)*k,2+3*up,-2,1.9,sea,ice);
    g.restore();
  }
}
// 접칼 두 자루의 날밑은 한 축을 공유한다. 손이 돌아가도 끝은 처음 겨눈 자리를 향한다.
function scalpel(g,angle,len){
  place(g,0,0,angle,1);
  poly(g,ink,[-8,-2,2,-2,7,-4,len,-2,len+5,0,len-2,2,3,2,0,3,-8,2]);
  poly(g,steel,[2,-1,7,-3,len+2,0,len-3,1,4,1]);
  poly(g,ice,[5,-1,8,-3,len+2,0,len-3,1]);
  poly(g,white,[8,-3,len,-1,len+2,0,len-4,0]);
  g.fillStyle=brass;g.fillRect(-7,-1,8,2);g.fillStyle=sun;g.fillRect(-6,-1,3,1);
  g.restore();
}
function hand(g,a,w,t,d,still){
  var x=w.x*16+8+a.s*5,y=w.y*16+10,dx=a.x-x,dy=a.y-y;
  var ready=ramp(t/a.reach),cut=a.end?(still?1:out(d/.16)):0,fold=a.end?ramp((d-.2)/.26):0;
  if(fold>=1)return;
  place(g,x,y,Math.atan2(dy,dx),.65+.26*ready);
  g.globalAlpha*=1-fold;
  var turn=.9-.57*ready-.87*cut+.54*fold,len=12+ready*6;
  if(a.big)scalpel(g,turn,len);
  scalpel(g,-turn,len);
  P.oval(g,0,0,3.1,3.1,ink);P.oval(g,0,0,2,2,sun);
  g.restore();
}
// 하나의 막을 기본은 반으로, 각성은 네 쪽으로 벌린다. 잘린 가장자리만 밝아진다.
function dome(g,a,t,d,small){
  var big=a.big,n=big?4:2,R=(big?60:46)*out((t+.045)/.34);
  var gap=a.end?out(d/.36):0,fade=a.end?ramp((d-(big?.63:.37))/.43):0;
  if(fade>=1)return;
  place(g,a.x,a.y-R*.22,0,1);
  g.globalAlpha*=1-fade;g.scale(a.s,.75);
  var turn=big?-.61+.22*sin(t*4)-.36*gap:-.32;
  for(var i=0;i<n;i++){
    var start=turn+i*tau/n,end=start+tau/n,mid=(start+end)/2;
    place(g,cos(mid)*gap*10,sin(mid)*gap*10,0,1-.13*fade);
    g.beginPath();g.moveTo(0,0);g.arc(0,0,R,start,end);g.closePath();
    g.fillStyle=i%2?'rgba(67,169,255,.16)':'rgba(44,94,196,.19)';g.fill();
    if(gap){
      g.lineWidth=gap*1.45;g.strokeStyle=blue;g.stroke();
    }
    g.beginPath();g.arc(0,0,R,start,end);g.strokeStyle=blue;g.lineWidth=1.5;g.stroke();
    if(!small){
      g.beginPath();g.arc(0,0,R-2,start+.08,start+.45);g.strokeStyle=ice;g.lineWidth=2.3;g.stroke();
      g.beginPath();g.arc(0,0,R-2,start+.53,start+.6);g.strokeStyle=white;g.lineWidth=2;g.stroke();
      if(gap>.05)stroke(g,0,0,R*cos(start),R*sin(start),0,2.6*gap,ice,white);
    }
    g.restore();
  }
  if(!small&&gap<1){
    g.globalAlpha*=.78*(1-gap);g.strokeStyle=ice;g.lineWidth=.94;
    g.beginPath();g.ellipse(0,0,R*(.18+.62*ramp(t/a.reach)),R,turn+.3,0,tau);g.stroke();
    g.beginPath();g.ellipse(0,R*.35,R*.96,R*.48,0,0,tau);g.stroke();
  }
  g.restore();
}
// 한 번의 판정에 맞춰 중심부터 잘린 면이 번진다. 뒤따르는 금은 추가 타격이 아니다.
var planes=[-.33,.97,.22],cross=[-.63,.88,.04,-1.26,.48,-.21,1.43];
function cuts(g,a,d,small,still){
  var angles=a.big?cross:planes,n=small?(a.big?3:1):angles.length;
  for(var i=0;i<n;i++){
    var q=still?.36:(d-i*.048)/.32;
    if(q<0||q>=1)continue;
    place(g,a.x,a.y-6,angles[i]*a.s,1);
    var len=(a.big?102:77)*(.47+.53*out(q*3));
    D.ultfx.slit(g,len,(i<2?3.3:2)*(1-q*.44),white,blue,cobalt,1-ramp((q-.4)/.6));
    g.restore();
  }
}
X.kind('partitionglass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,t=still?a.reach*.88:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(v.onScreen(w.x,w.y))hand(g,a,w,t,d,still);
  dome(g,a,t,still?.11:d,small);
  if(a.end)cuts(g,a,d,small,still);
}});
M.solo.law={floor:0,delay:.04,span:1.03,
  scene:function(g,p){
    var a=p.glass;
    if(!a||a.cut||a.end||!a.source||a.source.u.dead||a.source.gone||a.source.u.veil)return;
    var k=ramp(p.t/a.reach);
    stroke(g,p.x,p.y-2,p.x+(a.x-p.x)*k,p.y+(a.y-p.y)*k-2,-10,3,sea,ice);
  },
  draw:function(g,p,t,v){
    var a=p.glass;if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 파편을 잘린 테두리에서 하나씩 떼어 낸다. 겹쳐 선 적들도 각자 다른 면에서 받는다.
    var n=Math.min(8,a.mark.length);
    for(var i=0;i<n;i++){
      var w=v.vu[a.mark[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a||!v.onScreen(w.x,w.y))continue;
      var q=(t-.06-.024*i)/.73;
      if(q<=0||q>=1)continue;
      var k=ramp((q-.45)/.55),angle=i*tau/n-.51+1.06*out(q);
      var x=a.x+52*cos(angle),y=a.y-9+39*sin(angle);
      var tx=w.x*16+8+(w.u.face<0?-4:4),ty=w.y*16+9;
      place(g,x+(tx-x)*k,y+(ty-y)*k,angle*(1-k),.36+.48*sin(pi*q));
      chip(g,.49*(1-k));g.restore();
    }
    var f=sat((t-.36)/.59),radius=16+49*out(f);
    if(f>0&&f<1){
      g.save();g.globalAlpha*=sin(pi*f)*.83;g.strokeStyle=ice;g.lineWidth=2.2*(1-f);
      g.beginPath();g.ellipse(a.x,a.y+3,radius,radius*.62,0,0,tau);g.stroke();g.restore();
    }
  }
};
})(DS);
