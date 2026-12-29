// 황동 저울. 한 번 떨어지는 추와 세 번 번갈아 기우는 접시.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,ink='#241432',bronze='#9b442a',gold='#ffb642',sun='#fff6a2';
var violet='#8b36cf',lilac='#ffa9ff',teal='#139b9b',ice='#a2ffed';
// 소환 판정 직후의 공격과 소환수만 묶는다. 대상이 없어도 부리던 병사는 나올 수 있다.
M.raisedBeat=function(c,ev,i){
  var a=c.motionState,e=ev[i],last=e.t==='beat',b={at:c.V.gclk,hits:[]};
  a.beats.push(b);
  if(last)a.end=b.at;
  while(++i<ev.length){
    var q=ev[i];if(M.beatBoundary(q.t))break;
    if(q.t==='wiRaise'&&last&&q.id===a.id){
      a.raised=q.tid;a.from=q.from;
    }
    if(q.t!=='hit'||q.by!==a.id||q.type==='reflect'||!(q.v>0)||e.ids&&e.ids.indexOf(q.id)<0)continue;
    var w=c.V.vu[q.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.side)b.hits.push({id:q.id,x:w.x*16+8,y:w.y*16+12});
  }
  return b;
};
function weigh(c,ev,i){
  var a=c.balance,b=M.raisedBeat(c,ev,i);
  if(ev[i].t==='beat'&&b.hits.length)c.boom('slam').shake(a.big?.23:.14).stop(.04);
  else if(b.hits.length)c.sfx('runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aura',big),{guest:'aura',tier:big?5:4,own:1,
    motion:big?'저울을 세 번 기울여 혼불 부르기':'황동 저울에 추 떨어뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.59:.33).castPose(gold).sfx('chant');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,top=y-v.cam.y;
      var z=M.compact(v)?.71:big?1:.89;
      if(top>=55)z=Math.min(z,Math.max(.66,(top-36)/41));
      var edge=34*z;
      // 숫자가 떠오르는 곳을 비워 두고, 화면 위쪽에 몰렸을 때는 아래에 세운다.
      var ox=Math.max(v.cam.x+edge,Math.min(x+8*c.dx,v.cam.x+v.W/v.k-edge));
      var a=M.bindCast(c,'balance',weigh,{big:big,side:c.u.side,s:c.dx<0?-1:1,
        ox:ox,oy:y+(top<55?26*z:-Math.min(top-12*z,36+29*z)),z:z,wind:c.e.dur,beats:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('soulBalance',{a:a,dur:c.e.dur+.94});
    },cancel:M.cancelCast
  });
});
function gem(g,x,y,z,blue){
  place(g,x,y,0,z);
  poly(g,ink,[0,-8,6,-1,4,4,0,6,-5,3,-6,-1]);
  poly(g,blue?teal:violet,[0,-6,5,-1,3,3,0,5,-4,2,-5,-1]);
  poly(g,blue?ice:lilac,[0,-6,5,-1,1,0,0,5,-3,0,-5,-1]);
  poly(g,'#fffdeb',[0,-6,1,0,-3,0]);
  g.restore();
}
// 고리와 접시 사이의 사슬은 저울대가 돌아도 아래로 늘어진다.
function pan(g,s,angle,sway,drop,small){
  place(g,s*22,0,-angle,1);
  var dx=13*Math.sin(sway),dy=13*Math.cos(sway);
  for(var j=-1;j<=1;j+=2){
    g.beginPath();g.moveTo(0,0);g.lineTo(dx+j*8,dy);
    g.lineWidth=2;g.strokeStyle=ink;g.stroke();g.lineWidth=1;g.strokeStyle=sun;g.stroke();
  }
  oval(g,0,0,2.5,2.5,ink);oval(g,0,0,1.5,1.5,gold);
  g.translate(dx,dy);
  if(drop>0)gem(g,0,-5-12*(1-drop),.86*drop,s<0);
  poly(g,ink,[-11,-1,11,-1,7,4,0,7,-7,4]);
  poly(g,bronze,[-9,0,9,0,6,3,0,5,-6,3]);
  poly(g,gold,[-9,0,9,0,4,2,-6,3]);
  if(!small)poly(g,sun,[-9,0,6,0,-6,2]);
  g.restore();
}
function balance(g,a,v,small){
  var n=a.beats.length,age=n?v.gclk-a.beats[n-1].at:0,calm=v.calmN;
  var sign=n===2?-1:1,load=n?1:out((v.gclk-a.at)/a.wind);
  var tilt=n?sign*(.27+.16*(1-out(age/.28))-.65*(1-out(age/.13))):-.16;
  var sway=n?sign*.18*Math.sin(20*age)*(1-ramp(age/.39)):0;
  if(calm){tilt=.2;sway=0;load=1;}
  place(g,a.ox,a.oy,0,a.z);g.scale(a.s,1);
  poly(g,ink,[0,-9,4,-3,2,12,6,16,10,17,11,21,-11,21,-10,17,-6,16,-2,12,-4,-3]);
  poly(g,bronze,[0,-7,3,-3,1,13,8,18,9,20,-9,20,-8,18,-1,13,-3,-3]);
  poly(g,gold,[0,-7,1,13,-5,17,-1,12,-2,-3]);
  poly(g,sun,[-8,18,8,18,-6,20]);
  place(g,0,0,tilt,1);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-4,17,-2,22,-5,26,0,19,3,5,3,0,6]);
    poly(g,gold,[0,-3,17,-1,22,-4,25,0,19,2,0,3]);
    poly(g,sun,[0,-3,17,-1,22,-4,18,1,0,0]);
    g.restore();
    pan(g,s,tilt,sway,s===1?load:a.big&&n>=2?1:0,small);
  }
  g.restore();
  oval(g,0,0,5,5,ink);oval(g,0,0,4,4,gold);
  gem(g,0,0,.55,n===2);
  g.restore();
}
function summon(a,v){
  var w=v.vu[a.raised];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.owner===a.id&&w.u.side===a.side?w:null;
}
X.kind('soulBalance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),t=a.end==null?-1:v.gclk-a.end,w=summon(a,v);
  g.save();
  g.globalAlpha*=1-ramp((t-.36)/.45);
  if(w){
    var x=w.x*16+8,y=w.y*16+14,k=v.calmN?.8:out(t/.53);
    var light=a.from==null?sun:ice;
    if(!small){
      var dx=x-a.ox,dy=y-a.oy;
      stroke(g,a.ox,a.oy,x,y,-23,3*(1-k),violet,light);
      gem(g,a.ox+dx*k,a.oy+dy*k-17*Math.sin(k*Math.PI),.76,a.from!=null);
    }
    for(var s=-1;s<=1;s+=2)
      stroke(g,x+s*(9+4*k),y-10*k,x,y+1,-s*6,4,bronze,light);
  }
  balance(g,a,v,small);
  var n=a.beats.length;
  if(n&&!v.calmN){
    var b=a.beats[n-1],d=out((v.gclk-b.at)/.24);
    if(d<1)for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],side=n===2?-1:1;
      stroke(g,h.x-8*side,h.y+2,h.x+9*side,h.y-6*d,6,6*(1-d),violet,n===2?ice:lilac);
    }
  }
  g.restore();
}});
M.solo.aura={floor:1,delay:.04,span:.87,
  scene:function(g,p){
    var a=p.balance;if(!a||a.cut||p.landed)return;
    for(var i=0;i<(a.big?3:1);i++)
      oval(g,a.ox+(a.big?i-1:0)*6,a.oy+24*a.z,2,1.5,i<a.beats.length?sun:bronze);
  },
  draw:function(g,p,t,v){
    var a=p.balance;if(!a||a.cut)return;
    var w=summon(a,v);if(!w)return;
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(1,.45);
    for(var i=0;i<3;i++){
      var k=out(t),r=19-9*k;
      place(g,0,0,i*Math.PI*2/3+k*1.35,1);
      stroke(g,r,-8,1,-r,-7,4,bronze,gold);
      gem(g,r,-6,.57,a.from!=null);
      g.restore();
    }
    g.restore();
  }
};
})(DS);
