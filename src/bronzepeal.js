// 사명대사. 주먹 한 번에 종 한 번. 지키는 사람이 정해진 뒤에만 염주를 잇는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171328',pine='#10404b',bronze='#177568',mint='#75ffda',red='#dc3825';
var rust='#87401d',gold='#ffb32d',cream='#fff5ab',white='#ffffef';
// 여섯 타는 3, 2, 1로 나뉜다. 적이 바뀌거나 한 화면에 여러 번 닿아도 한 타마다 따로 읽는다.
function read(c,events,i){
  var a=c.peal,tap=a.taps[a.taps.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      tap.hits.push([w.x*16+8,w.y*16+9]);
    if(e.id!==a.id)continue;
    if(e.t==='wiMark'&&e.k==='cover'&&e.ids){
      var ally=c.V.vu[e.ids[0]],cv=ally&&ally.u._wCv;
      if(cv&&cv.by===a.id&&ally.u.side===c.u.side)a.link={id:e.ids[0],cv:cv,at:tap.at};
    }
    if(e.t==='buff'&&e.s==='def'&&e.p>0)a.def=w.u.buffs.def;
  }
  if(tap.hits.length){
    c.sfx(a.fin?'holy':'punch');
    if(a.fin)c.shake(a.big?.32:.21).stop(a.big?.062:.04).light(c.ux,c.uy,31,a.big?gold:mint,.54,.31);
  }
}
function ring(c,last){
  var a=c.peal;a.fin=last;a.mark=c.V.gclk;
  a.taps.push({at:a.mark,hits:[]});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('samyeong',big),{guest:'samyeong',own:1,tier:big?5:4,
    motion:big?'양쪽에서 금빛 종을 여섯 번 치기':'나무로 큰 종을 세 번 치기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.4).castPose(big?gold:mint).sfx('runeTick');
      var v=c.V,b=c.S.beats,dur=b[b.length-1]+1;
      var a=c.peal={big:big,id:c.u.id,sign:c.u.face<0?-1:1,at:v.gclk,mark:v.gclk,cast:c.v&&c.v.cast,
        taps:[],first:big?b[0]/c.S.tempo.pieces[0]:b[0],cut:false,fin:false};
      c.readBeat=read;
      (v.scenes||[]).forEach(function(p){if(p.qid===c.qid&&p.caster===a.id)p.peal=a;});
      c.fx('bronzePeal',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('pealEcho',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    beat:function(c,i,last){ring(c,last);},pulse:function(c){ring(c,false);},
    cancel:function(c){c.peal.cut=true;M.cancelPose(c,c.peal);}
  });
});
function live(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
}
function covered(v,a){
  var b=a.link,w=b&&live(v,b.id);
  if(w&&w.u._wCv===b.cv&&b.cv.t>v.sim.t&&live(v,a.id))return w;
}
function bead(g,x,y,r,c){
  oval(g,x,y,r+.75,r+.75,ink);oval(g,x,y,r,r,c);oval(g,x-r*.27,y-r*.39,r*.36,r*.29,white);
}
// 긴 장대가 양쪽에서 번갈아 다가온다. 종의 어깨는 매단 자리에서만 회전한다.
function mallet(g,s,h){
  place(g,0,0,0,1);g.scale(s,1);
  var x=14+8*h,y=4-3*h*h;
  for(var k=3;k<14;k+=10)B.line(g,12+k,-17,x+k,y,1.3,ink,1);
  place(g,x,y,0,1);
  poly(g,ink,[-1,-4,15,-4,17,-2,17,3,15,4,-1,4]);
  poly(g,rust,[0,-3,15,-3,16,2,0,3]);
  B.line(g,0,-2,15,-2,1.5,gold,1);
  for(k=3;k<14;k+=10)B.line(g,k,-3,k,3,2,cream,1);
  oval(g,0,0,1.4,3.1,red);g.restore();g.restore();
}
function bell(g,big,small,q){
  var c=big?gold:bronze,h=big?cream:mint,d=big?rust:pine;
  B.ring(g,0,-18,4,4,ink,1);B.ring(g,0,-18,4,2,h,1);
  poly(g,ink,[-17,13,-14,5,-12,-11,-7,-16,7,-16,12,-11,14,5,17,13]);
  poly(g,d,[-15,12,-12,4,-11,-11,-7,-14,7,-14,11,-11,12,4,15,12]);
  poly(g,c,[-12,10,-10,-10,-6,-14,2,-14,6,-10,7,10]);
  poly(g,h,[-10,9,-8,-10,-5,-13,-6,-2,-6,9]);
  for(var i=-1;i<=1;i+=2){
    B.line(g,-12,i*9,12,i*9,3,ink,1);B.line(g,-12,i*9-1,12,i*9-1,1.6,h,1);
    if(!small)for(var j=0;j<3;j++)oval(g,i*8,j*4-5,1.05,1.05,h);
  }
  oval(g,0,1,6,6,ink);oval(g,0,1,5,5,big?red:pine);
  B.spark(g,0,1,4+q*2,cream,1);
  oval(g,0,13,17,3.8,ink);oval(g,0,12,15.8,2.9,h);oval(g,0,13,13.9,1.8,d);
}
// 두 전장을 나란히 보아도 피해 숫자와 겹치지 않도록 종을 옆으로 뺀다.
function seat(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,l=v.cam.x,t=v.cam.y,r=l+v.W/v.k,b=t+v.H/v.k;
  var s=a.sign,k=Math.min(a.big?1:.91,(r-l)/121,(b-t)/75);
  if((s>0?x-l:r-x)<76*k)s=-s;
  return [Math.max(l+41*k,Math.min(r-41*k,x-s*53*k)),Math.max(t+27*k,Math.min(b-28*k,y-32*k)),s,k];
}
X.kind('bronzePeal',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=live(v,a.id);if(a.cut||!w)return;
  var n=a.taps.length,d=v.gclk-a.mark,still=v.calmN,small=M.compact(v),big=a.big;
  var q=n&&!still?1-out(d/(a.fin?.34:.14)):0,loc=seat(v,w,a);
  var s=loc[2],dir=big&&n%2===0?-s:s,i;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.27)/.48);
    place(g,loc[0],loc[1],0,loc[3]);
    var ready=still?.53:n?1-q:1-ramp(d/a.first);
    mallet(g,-s,dir===s||!n?ready:1);
    if(big)mallet(g,s,n&&dir!==s?ready:1);
    place(g,0,-18,-dir*q*sin(d*39)*.19,1);g.translate(0,18);
    bell(g,big,small,q);g.restore();
    if(q&&!small)B.spark(g,-dir*14,4,8*q,white,1);
    var count=big?6:3;
    for(i=0;i<count;i++){
      var x=(i-(count-1)/2)*(big?6:9);
      bead(g,x*s,22-x*x*.014,2.35,i<n?(big?gold:mint):pine);
    }
    g.restore();
    var z=still?.25:out(d/.18);
    if(n&&d<.18){
      var hits=a.taps[n-1].hits;
      for(i=0;i<hits.length;i++){
        var e=hits[i],angle=Math.atan2(e[1]-w.y*16-8,e[0]-w.x*16-8);
        place(g,e[0],e[1],angle,(a.fin?1.3:1)*(1-z*.72));
        stroke(g,-5,0,10,0,-5,5,big?rust:pine,big?cream:mint);
        B.spark(g,3,0,5,white,1);g.restore();
      }
    }
    if(a.fin)g.globalAlpha=1-ramp((d-.57)/.4);
    var ally=covered(v,a),cx=w.x*16+8,cy=w.y*16+15;
    if(ally){
      var h=still?1:out((v.gclk-a.link.at)/.19),ax=ally.x*16+8,ay=ally.y*16+15;
      stroke(g,cx,cy,cx+(ax-cx)*h,cy+(ay-cy)*h,8,3,pine,mint);
      place(g,ax,ay,0,.7+.3*h);
      poly(g,ink,[-6,-4,0,-6,6,-4,5,2,0,6,-5,2]);
      poly(g,mint,[-5,-3,0,-5,5,-3,4,1,0,5,-4,1]);
      poly(g,bronze,[0,-4,4,-2,3,1,0,4]);g.restore();
    }
    if(a.def&&w.u.buffs.def===a.def&&a.def.t>0){
      stroke(g,cx-8,cy-3,cx+8,cy-3,9,6,rust,gold);bead(g,cx,cy+1,2.1,cream);
    }
  }finally{g.restore();}
}});
X.kind('pealEcho',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=live(v,a.id);if(a.cut||!w||v.calmN)return;
  var n=a.taps.length;
  g.save();
  for(var i=Math.max(0,n-(M.compact(v)?1:3));i<n;i++){
    var last=a.fin&&i===n-1,t=(v.gclk-a.taps[i].at)/(last?.47:.26);
    if(t>=1)continue;
    var r=9+(last?34:20)*out(t);
    g.globalAlpha=(1-t)*.88;g.beginPath();g.ellipse(w.x*16+8,w.y*16+13,r,r*.66,0,0,pi*2);
    g.lineWidth=3;g.strokeStyle=ink;g.stroke();g.lineWidth=1.7;g.strokeStyle=a.big?gold:mint;g.stroke();
  }
  g.restore();
}});
// 여섯 알이 종 아래에서 풀려 동료의 방패를 감싼다. 혼자라면 자기 발밑으로 돌아온다.
M.solo.samyeong={floor:1,delay:.25,span:.94,
  scene:function(g,p){
    if(p.landed||p.beat>=0)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+5*s,p.y+6,p.x+s*(15-4*p.h),p.y-3,s*4,3,ink,p.aw?gold:mint);
  },
  draw:function(g,p,t,v){
    var a=p.peal,w=a&&live(v,a.id);if(!w||!a.fin||a.cut)return;
    var loc=seat(v,w,a),target=covered(v,a)||w;
    for(var i=0;i<6;i++){
      var k=ramp((t-i*.052)/.63),ang=pi*i/3;
      var x=loc[0]+(i-2.5)*6*loc[2]*loc[3],y=loc[1]+(22-Math.pow(i-2.5,2)*.5)*loc[3];
      var tx=target.x*16+8+cos(ang)*10,ty=target.y*16+15+sin(ang)*5;
      bead(g,x+(tx-x)*k,y+(ty-y)*k-12*sin(pi*k),2.2,i%2?red:gold);
    }
  }
};
})(DS);
