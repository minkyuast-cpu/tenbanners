// 한 방울이 기와를 가르고 물결이 번진다. 각성은 마지막 박자 사이에 물 상어 두 마리가 교차한다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#101732',navy='#142d63',deep='#1654a0',blue='#128ddd',aqua='#00caca',surf='#70fff0',pale='#c4f8ff',white='#fffef5';
var kiln='#411c33',clay='#ab462e',ochre='#e47838',gold='#ffcf66';
function read(c,ev,i){
  var a=c.breaker,v=c.V,e=ev[i],r={at:v.gclk,hits:[],wave:e.t==='beat',x:e.from[0]*16+8,y:e.from[1]*16+12};
  a.beats.push(r);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.series===c.qid)r.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(!e.last)continue;
    if(h.t==='status'&&(h.s==='wet'||h.s==='slow')){
      var sign=w.u.st[h.s];
      if(sign&&(!c.ally||sign.by===a.id))M.clasp(c,w,'st',h.s,h.s==='wet'?drip:undertow);
    }
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.moves.push({id:h.id,x:w.x*16+8,y:w.y*16+13,tx:h.x*16+8,ty:h.y*16+13});
  }
  if(e.last)a.end=r;
  if(!r.hits.length)return;
  if(e.last)c.boom('quakeHit').sfx('water').shake(a.big?.44:.33).stop(a.big?.084:.063);
  else if(a.beats.length===1)c.boom('punch').shake(.18);
  else if(r.wave)c.sfx('water');
  if(!c.calm&&r.wave)c.light(e.from[0],e.from[1],e.last?49:32,surf,.55,.24);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jinbe',big),{guest:'jinbe',own:1,tier:big?5:4,
    motion:big?'물 상어 둘을 맞부딪쳐 물살로 밀기':'물방울로 기와를 깨고 세 겹 파도 보내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.17).castPose(surf).sfx('charge');
      var a=M.bindCast(c,'breaker',read,{big:big,beats:[],moves:[],times:M.beatTimes(c.S),
        s:c.u.face<0?-1:1,x:c.ux*16+8,y:c.uy*16+12});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('wi_opn_jinbe',{a:a,dur:c.e.dur+1.12});
        c.fx('doubleBreach',{a:a,dur:c.e.dur+.71});
      }
    },cancel:M.cancelCast
  });
});
function pearl(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,navy,[-5,0,-2,-5,0,-9,5,-2,5,2,2,5,-2,5,-5,3]);
  poly(g,blue,[-4,0,0,-7,4,0,3,3,0,4,-3,3]);
  poly(g,surf,[-4,0,0,-6,2,-3,-2,1,-1,3,-4,2]);
  g.fillStyle=white;g.fillRect(-2,-2,2,2);g.restore();
}
// 옷에서 떨어지는 물은 걸음마다 자리가 바뀌고, 느려진 발만 물살에 묶인다.
function drip(g,a,w,v,front,spn,pose,step){
  var k=v.calmN?.5:(v.gclk-a.end.at)*1.8%1;
  var s=!v.calmN&&step%2?-1:1;
  pearl(g,-6*s,-9+7*k,.46-.11*k);
  g.fillStyle=pale;g.fillRect(5*s,-5+k*3,1.8,2);
}
function undertow(g,a,w,v){
  var t=v.calmN?0:sin((v.gclk-a.end.at)*5);
  for(var s=-1;s<=1;s+=2){
    place(g,s*t,-2,0,.89);g.scale(s,1);
    poly(g,navy,[-8,-5,-3,-1,4,-1,8,-6,8,0,6,2,-4,2,-8,0]);
    poly(g,surf,[-7,-3,-2,0,4,0,7,-4,6,1,-4,1]);g.restore();
  }
}
function tile(g,x,y,z,k){
  place(g,x,y,k,z);
  poly(g,kiln,[-9,-4,-1,-1,8,-4,10,0,7,3,-2,6,-10,2]);
  poly(g,clay,[-8,-2,0,0,8,-3,8,1,-1,4,-8,1]);
  poly(g,ochre,[-8,-2,0,0,8,-3,8,-1,0,2,-8,0]);
  poly(g,gold,[-8,-2,0,0,-1,1,-7,-1]);g.restore();
}
// 물결이 닿을 때 기와 더미가 가운데부터 갈라진다.
function pottery(g,a,v){
  var small=M.compact(v),still=v.calmN,n=small?2:4,t=v.gclk-a.at;
  var d=a.beats.length?v.gclk-a.beats[0].at:0;
  if(d>.72)return;
  g.save();g.globalAlpha*=1-ramp((d-.39)/.31);
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,u=i<2?1:-1,x=s*(i<2?30:44),y=u*18;
    for(var j=0;j<(small?2:3);j++){
      var k=still?(d?.67:0):sat((d-.034*(2-j)-i*.019)/.54);
      if(k===1)continue;
      var r=still?1:.52+.48*out((t-.038*j)/.12);
      if(!k)tile(g,x,y-j*5,.94*r,-s*.06);
      else for(var b=-1;b<=1;b+=2){
        var mix=sin(4*i+3*j+b);
        tile(g,x+b*4+s*k*(19+7*j+9*mix)+b*k*8,y-j*4+u*k*13-sin(pi*k)*(12+j*7-9*mix),.48+.11*mix,b*k*(4+j+3*mix));
      }
    }
  }
  g.restore();
}
function crest(g,t,r,z){
  place(g,cos(t)*r,sin(t)*r*.59,t,z);
  poly(g,navy,[-6,-12,5,-5,11,-8,8,-1,15,3,9,9,2,12,-4,7,-6,2]);
  poly(g,blue,[-5,-9,5,-4,9,-6,6,0,13,3,6,9,-3,6,0,2]);
  poly(g,aqua,[-3,-7,3,-3,7,-4,4,0,11,4,2,7,4,3,0,3]);
  poly(g,pale,[4,-3,9,-6,7,0,13,3,8,6,9,3,5,2]);
  g.fillStyle=white;g.fillRect(13,-3,2.5,2.5);g.restore();
}
function swell(g,r,q,last,small){
  var n=small?6:last?13:8;
  place(g,r.x,r.y,0,1);
  g.globalAlpha*=1-ramp((q-.3)/.69);
  var len=13+out(q)*(last?53:34);
  for(var i=0;i<n;i++){
    var t=i*2*pi/n+.31*q;
    g.beginPath();g.ellipse(0,0,len,len*.59,0,t,t+6/n);
    g.lineWidth=last?8:4;g.strokeStyle=deep;g.stroke();
    g.lineWidth=last?4:2;g.strokeStyle=surf;g.stroke();
    crest(g,t,len,(last?1.05:.65)*(1-q*.32));
  }
  g.restore();
}
X.kind('wi_opn_jinbe',{L:0,draw:function(g,p,f,time,v,cx,cy){
  // 전투 밖에서 조각만 그릴 때는 시전 기록이 없다. 같은 물결과 물 상어에 조각의 시계를 쓴다.
  if(!p.a){
    var k=p.still?.46:sat(f),lean=p.lean||p.still;
    place(g,cx,cy,Math.atan2(p.dy,p.dx),1);
    g.globalAlpha*=X.env(f,.08,.23);
    swell(g,{x:0,y:0},k,p.up,lean);
    if(p.up){
      place(g,34*k-17,-24*sin(pi*k),-.7*cos(pi*k),lean?.56:.84);
      shark(g,k,lean);g.restore();
    }else pearl(g,k*18,-12-16*sin(pi*k),1.3);
    g.restore();return;
  }
  var a=p.a;if(a.cut)return;
  var w=v.vu[a.id],small=M.compact(v),still=v.calmN,i;
  for(i=0;i<a.beats.length;i++){
    var b=a.beats[i],last=b===a.end;
    if(!b.wave)continue;
    var q=(v.gclk-b.at)/(last?.85:.38);
    if(q<1)swell(g,b,still?.4:q,last,small);
  }
  var x=w?w.x*16+8:a.x,y=w?w.y*16+12:a.y;
  place(g,x,y,0,1);
  if(!a.big)pottery(g,a,v);
  if(!a.end){
    // 파도가 깨지는 사이에도 발밑에서 물을 끌어모은다.
    var pull=still?.38:sat((v.gclk-a.at)/(a.times[0]*2)),turn=still?0:(v.gclk-a.at)*3;
    var rad=17+14*(1-pull);
    for(i=0;i<3;i++){
      var angle=i*2*pi/3+turn;
      g.beginPath();g.ellipse(0,0,rad,rad*.55,0,angle,angle+1.67);
      g.lineWidth=3;g.strokeStyle=deep;g.stroke();
      g.lineWidth=1.4;g.strokeStyle=surf;g.stroke();
      if(!small)pearl(g,rad*cos(angle),rad*.55*sin(angle),.59);
    }
  }
  g.restore();
  if(!a.end)return;
  var d=v.gclk-a.end.at;if(d>.8)return;
  for(i=0;i<a.moves.length;i++){
    var z=a.moves[i],u=v.vu[z.id],slide=d<.16&&u&&!u.gone&&!u.u.veil&&!still;
    var tx=slide?u.x*16+8:z.tx,ty=slide?u.y*16+13:z.ty;
    place(g,z.x,z.y,Math.atan2(ty-z.y,tx-z.x),1);
    g.globalAlpha*=1-ramp((d-.17)/.62);
    var len=Math.hypot(tx-z.x,ty-z.y);
    stroke(g,-3,0,len+3,0,2,8,deep,aqua);
    stroke(g,0,1,len,0,2,3,blue,white);
    g.restore();
  }
}});
// 물로 된 등지느러미와 꼬리가 먼저 솟고, 두 마리의 코가 가운데에서 맞닿는다.
function shark(g,q,small){
  var tail=sin(pi*q*3)*.36;
  place(g,-12,0,tail,1);
  poly(g,ink,[3,-5,-5,-3,-17,-12,-14,-1,-19,9,-5,4,4,4]);
  poly(g,deep,[2,-3,-6,-2,-15,-9,-12,-1,-16,7,-4,2,4,2]);
  poly(g,surf,[-6,-2,-15,-9,-13,-4,-5,0,-14,5,-4,2]);g.restore();
  poly(g,ink,[-19,-2,-11,-5,-8,-15,0,-8,11,-8,19,-5,25,0,21,5,11,9,4,10,-5,15,-3,8,-13,5]);
  poly(g,deep,[-17,-1,-10,-4,-7,-12,0,-6,10,-7,17,-4,23,0,20,4,9,8,-1,6,-4,12,-2,6,-12,3]);
  poly(g,blue,[-15,-1,-8,-4,-6,-9,0,-6,10,-6,17,-4,22,0,14,2,0,3,-8,0]);
  poly(g,aqua,[-13,-1,-6,-4,6,-6,15,-4,18,-2,8,-3,-2,1,-4,-1,-8,0]);
  poly(g,pale,[-12,2,-2,3,5,1,21,1,20,4,11,8,5,8,-4,5]);
  poly(g,ink,[9,2,23,0,18,5,11,5]);
  poly(g,white,[12,2,14,4,15,1,17,3,19,1]);
  poly(g,navy,[-4,4,2,4,-4,12]);
  poly(g,surf,[-11,-3,-7,-12,-6,-5,4,-7,10,-6,-3,-4,-7,-1]);
  oval(g,14,-2,2.2,2.1,ink);oval(g,14,-2,1,1,gold);
  if(!small){
    for(var i=0;i<3;i++)stroke(g,4+i*2,-2,3+i*2,2,1,1.3,navy,surf);
    g.fillStyle=white;g.fillRect(8,-6,4,1);g.fillRect(-2,-3,2,1.5);g.fillRect(-7,0,2,1.5);
  }
}
X.kind('doubleBreach',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w)return;
  var still=v.calmN,small=M.compact(v),d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,j;
  var x=a.end?a.end.x:w.x*16+8,y=a.end?a.end.y:w.y*16+12;
  if(!a.beats.length){
    var k=still?.57:sat(t/a.times[0]);
    var py=y-9-23*(1-k),px=x+11*a.s;
    pearl(g,px,py,1.35+.58*sin(pi*k));
    if(!small){
      stroke(g,px-6,py-3,px-2,py-10,-2,2,white,pale);
      for(j=0;j<4;j++){
        var r=(still?0:k*3)+j*pi/2;
        pearl(g,px+cos(r)*(23-14*k),py+sin(r)*9,.48);
      }
    }
  }
  if(a.big&&a.beats.length>=4&&d<.16){
    var q=still?.58:a.end?1:sat((t-a.times[3])/(a.times[6]-a.times[3]));
    for(var s=-1;s<=1;s+=2){
      var rise=sin(pi*q),z=(small?.56:1)*(.59+.49*rise);
      var px=x+s*(64-52*q),py=y-5-38*rise;
      place(g,px,py,0,1);
      g.scale(-s,1);g.globalAlpha*=(1-ramp(d/.15))*out(q/.25);
      if(!small){
        // 물 상어가 뛰어 오른 자리에서 꼬리까지 두 겹의 물기둥을 잇는다.
        var tx=-(9+52*q),ty=12+38*rise;
        stroke(g,0,0,tx,ty,16+43*q,16,deep,aqua);
        stroke(g,-5,0,tx,ty,14+40*q,6,surf,white);
        stroke(g,-7,-3,tx+11,ty,10+31*q,5,blue,pale);
        pearl(g,tx+5,ty-7,.88);pearl(g,tx-4,ty-17,.65);
      }
      g.rotate(-1.03*cos(pi*q));g.scale(z,z);
      // 코끝은 같은 칸에 닿도록 두고, 긴 등과 꼬리만 뒤로 뻗는다.
      if(!small){g.translate(24,0);g.scale(1.27,1.17);g.translate(-24,0);}
      shark(g,q,small);g.restore();
    }
  }
  var n=a.beats.length;
  if(!n)return;
  var b=a.beats[n-1],age=(v.gclk-b.at)/(a.end?.39:.15);
  if(age>=1)return;
  for(j=0;j<b.hits.length;j++){
    var h=b.hits[j],fwd=Math.atan2(h.y-b.y,h.x-b.x);
    place(g,h.x,h.y,fwd,1);g.globalAlpha*=1-ramp(age);
    for(var i=-1;i<=1;i+=2){
      var len=still?9:6+out(age)*(a.end?15:6);
      stroke(g,0,0,len,i*7,-i*5,4,aqua,white);
      if(!small)pearl(g,len,i*7,.43);
    }
    g.restore();
  }
}});
M.solo.jinbe={floor:1,delay:.04,span:.94,
  scene:function(g,p){
    var a=p.breaker;if(!a||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+8*s,p.y+3,p.x+s*27,p.y+8,7,6,blue,pale);
  },
  draw:function(g,p,t,v){
    var a=p.breaker,b=a&&a.end;if(!b||a.cut)return;
    var n=M.compact(v)?6:14;
    for(var i=0;i<n;i++){
      var r=i*pi*2/n,q=sat((t-.06*(i%4))/.82);
      var len=19+q*(i%2?52:39),rise=4*q*(1-q)*(i%3?28:44);
      if(q>0&&q<1)pearl(g,b.x+len*cos(r),b.y+len*.56*sin(r)-rise,.47+.56*sin(q*pi));
    }
  }
};
})(DS);
