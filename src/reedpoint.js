// 꿰뚫는 창. 창날의 은빛과 붉은 매듭은 돌진이 멎은 뒤에도 공격 강화가 남은 동안 손에 따라붙는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly;
var ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#100e21',slate='#40516f',steel='#a5c7dc',ice='#e1f7ff',white='#fffefa',
    wine='#6b103c',red='#eb1943',rose='#ff754c',gold='#ffda84',jade='#008775',mint='#50ffcd';
function read(c,ev,i){
  var e=ev[i],a=c.reedpoint,v=c.V,b={at:v.gclk,hits:[]};
  a.beats.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(h.by===a.id&&e.ids&&e.ids.indexOf(h.id)>=0&&w&&!w.gone&&!w.u.veil){
      if(h.t==='hit'&&h.v>0&&h.type==='phys')b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id});
      // 보호막에 피해가 막혀도 발은 묶인다. 우두머리의 짧은 시간도 실제로 풀릴 때까지 읽는다.
      if(h.t==='wiHold')a.pins.push({id:h.id,until:w.u._wHoldT});
    }
    if(!e.last||h.id!==a.id)continue;
    M.wearEvent(c,ev,i,'atk',carry);
    if(h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+8];
  }
  if(e.last){
    a.end=b;
    if(!a.land)a.land=[e.from[0]*16+8,e.from[1]*16+8];
    if(b.hits.length){
      c.boom(a.big?'slash':'arrow').shake(a.big?.41:.28).stop(a.big?.075:.05);
      if(!c.calm)c.light(c.cx,c.cy,38,ice,.63,.24).streak(a.big?8:5,a.angle,steel,.25,.19);
    }else c.sfx('swoosh');
  }else if(b.hits.length&&(!a.sound||b.at-a.sound>.094)){
    c.sfx('arrow');a.sound=b.at;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('lancelot',big),{guest:'lancelot',tier:big?5:4,own:1,
    motion:big?'여덟 번 꿰뚫고 은빛 창날 갈라 펼치기':'한 번에 꿰뚫고 발밑에 창 꽂기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+(big?.66:.28)).castPose(ice).sfx('charge');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f,dx=to[0]-f[0],dy=to[1]-f[1];
      var a=M.bindCast(c,'reedpoint',read,{big:big,x:f[0]*16+8,y:f[1]*16+8,angle:Math.atan2(dy,dx),
        len:16*Math.hypot(dx,dy),times:M.beatTimes(c.S),beats:[],pins:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('reedThrust',{a:a,dur:c.e.dur+.83});
        c.fx('reedPin',{a:a,dur:c.e.dur+(big?2.25:1.75)});
      }
    },cancel:M.cancelCast
  });
});
function flash(g,x,y,r){
  place(g,x,y,.22,r);
  poly(g,white,[0,-1,.12,-.14,.7,0,.12,.14,0,1,-.12,.14,-.7,0,-.12,-.14]);g.restore();
}
// 날밑에 물린 두 잎은 각성 때 바깥으로 젖혀진다.
function blade(g,big,k){
  poly(g,ink,[2,0,-16,-7,-28,-9,-34,-3,-34,3,-28,9,-16,7]);
  poly(g,big?jade:slate,[0,0,-17,-6,-28,-7,-33,0,-28,7,-17,6]);
  poly(g,big?mint:steel,[0,0,-17,-6,-28,-7,-33,0]);
  poly(g,white,[1,0,-17,-6,-28,-7,-31,-3,-25,-5,-17,-4]);
  poly(g,ice,[0,0,-17,6,-28,7,-32,1,-26,5]);
  poly(g,ink,[-5,0,-26,-3,-32,0,-26,3]);
  poly(g,red,[-8,0,-26,-1.6,-30,0,-26,1.6]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.translate(-32,0);g.rotate(big?.35*k:0);
    poly(g,ink,[0,2,-7,6,-14,6,-8,1,0,-1,9,1,16,6,6,5]);
    poly(g,big?mint:steel,[0,1,-10,5,-7,2,0,0,9,2,13,5,6,4]);
    poly(g,white,[0,1,13,5,9,2]);g.restore();
  }
  poly(g,wine,[-27,0,-34,-5,-39,0,-34,5]);
  poly(g,gold,[-29,0,-34,-4,-38,0,-34,4]);
  poly(g,red,[-31,0,-34,-3,-37,0,-34,3]);
}
function lance(g,big,k,t,small){
  g.fillStyle=ink;g.fillRect(-91,-2.8,59,5.6);
  g.fillStyle=wine;g.fillRect(-90,-1.5,56,3);
  g.fillStyle=steel;g.fillRect(-90,-1.7,56,1.1);
  for(var j=0;j<4;j++){
    var x=-89+j*6;
    poly(g,j?rose:gold,[x,-2,x+3,-2,x+1,2,x-2,2]);
  }
  if(!small){
    var y=sin(t)*4,h=8+sin(t-1)*5;
    poly(g,wine,[-35,0,-55,4+y,-72,h,-90,h-2,-82,h+3,-89,h+7,-68,h+6,-55,10+y,-35,3]);
    poly(g,red,[-35,0,-55,4+y,-72,h,-89,h-2,-79,h+3,-86,h+5,-70,h+4,-55,8+y,-35,2]);
    poly(g,rose,[-35,0,-55,4+y,-72,h,-54,6+y]);
    stroke(g,-35,1,-71,-10+y,-10,4,wine,red);
  }
  blade(g,big,k);
  if(!small)flash(g,-26,-6,3+5*k);
}
// 걸을 때 앞쪽으로 기울고 평타의 몸을 내미는 순간 창날이 길어진다.
function carry(g,a,w,v,front){
  var l=!v.calmN&&w.lunge,q=l?sin(pi*l.t):0,small=M.compact(v),big=a.big;
  var stride=!v.calmN&&w.t<1?sin(pi*w.t):0;
  var r=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):-1.12+stride*.53;
  var reach=14+14*q,col=big?mint:rose;
  place(g,2,-6,r,1);
  if(!front){
    stroke(g,-14,0,reach+2,0,0,6+3*q,big?jade:wine,col);
    if(!small)stroke(g,-14-stride*5,-9,reach,-1,-4-5*q,3,red,col);
  }else{
    if(q){
      stroke(g,1,2,reach+6,0,0,4,red,white);
      if(!small)stroke(g,6,9,reach,0,6,3,big?jade:wine,col);
    }
    place(g,reach,0,0,.31+.145*q);
    lance(g,big,.7+q*.3,v.time*14,small);g.restore();
    if(q)flash(g,reach,0,6*q);
  }
  g.restore();
}
X.kind('reedThrust',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var big=a.big,small=M.compact(v),still=v.calmN,n=a.beats.length,b=a.beats[n-1];
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,back=b?a.times[n-1]:0;
  var progress=a.end?1:still?.6:ramp((t-back)/(a.times[n]-back));
  var pull=n&&!a.end?sin(pi*progress):0,tip=n?a.len+4-23*pull:21+(a.len-17)*progress;
  var sign=n%2?1:-1,y=4+sign*pull*4,fade=1-ramp((d-.13)/.25),col=big?mint:rose;
  place(g,a.x,a.y,a.angle,1);
  if(n){
    g.globalAlpha*=1-ramp((d-.4)/.4);
    stroke(g,0,7,a.len+7,7,0,3.6,ink,steel);
  }
  if(fade){
    g.globalAlpha*=fade;
    stroke(g,-5,4,tip+9,y,0,7,big?jade:wine,col);
    if(!small){
      stroke(g,-13,-7,tip+7,y,-15-13*pull,4,big?jade:red,ice);
      stroke(g,16,16,tip,y,14+8*pull,3,big?steel:wine,col);
    }
    place(g,tip,y,pull*sign*.09,small?.66:big?1.12:.97);
    lance(g,big,n?1-pull:progress,t*23,small);
    g.restore();
  }
  g.restore();
  if(!n||!b.hits.length||d>.26)return;
  // 1틱에 여러 타가 몰려도 마지막 빛만 남긴다.
  var k=still?.25:ramp((v.gclk-b.at)/(a.end?.26:.11));
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,a.angle+sign*(i%2?.96:-1.08),small?.52:a.end?1:.74);
    g.globalAlpha*=1-k;
    stroke(g,-6,1,16+8*k,0,-1,4,red,ice);
    if(!small)stroke(g,3,3,12,9+8*k,-2,2.7,gold,col);
    flash(g,3,0,5);g.restore();
  }
}});
X.kind('reedPin',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.end)return;
  var big=a.big,small=M.compact(v),still=v.calmN,d=v.gclk-a.end.at;
  for(var i=0;i<a.pins.length;i++){
    var pin=a.pins[i],w=v.vu[pin.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==pin.until||v.sim.t>=pin.until)continue;
    var t=d-.11-i*.044;if(t<0)continue;
    var fall=still?1:out(t/.14),z=small?.21:.45-.25*ramp((t-.36)/.36);
    place(g,w.x*16+13,w.y*16+15,0,1);
    if(fall===1)P.oval(g,0,-1,4,1.5,wine);
    place(g,0,0,1.24+(i%2)*.2,z);g.translate(-72*(1-fall),0);
    lance(g,big,1,0,true);g.restore();
    if(!small&&t<.39)flash(g,0,-1,6*sin(pi*t/.39));
    g.restore();
  }
  if(big||small)return;
  for(i=0;i<a.end.hits.length;i++){
    var h=a.end.hits[i],u=(d-.33-i*.04)/.31;
    if(u<0||u>=1)continue;
    place(g,h.x,h.y,i%2?-.89:.89,1);
    g.globalAlpha*=sin(pi*u);
    stroke(g,-18,0,19,0,0,4,wine,red);
    stroke(g,-19,0,20,0,0,1.5,rose,white);g.restore();
  }
}});
// 각성의 마지막 관통을 따라 회빛 실금이 생겼다가 한꺼번에 벌어진다.
M.solo.lancelot={floor:0,delay:.28,span:1.06,
  scene:function(g,p){
    var a=p.reedpoint;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,-12,6,a.len,6,3,1.8,wine,rose);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.reedpoint;if(!a||a.cut||!a.end||!a.end.hits.length)return;
    var small=M.compact(v),rise=ramp((t-.36)/.19),fall=ramp((t-.62)/.37),k=rise*(1-fall);
    place(g,a.x,a.y,a.angle,1);
    g.save();g.globalAlpha*=.38*(1-fall);
    P.oval(g,a.len/2,0,a.len*.59,26,slate);g.restore();
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],grow=out((t-.05*i)/.26)*(1-fall);
      if(!grow)continue;
      var dx=h.x-a.x,dy=h.y-a.y,at=dx*Math.cos(a.angle)+dy*sin(a.angle);
      place(g,at,0,(i%2?1:-1)*(.78+.16*k),grow*(small?.7:1));
      stroke(g,-25,0,30,0,0,2+6*k,ink,steel);
      stroke(g,-24,0,29,0,0,.85+3*k,jade,white);
      if(!small)flash(g,16*k,0,7*k);
      g.restore();
    }
    g.restore();
    if(rise&&a.land)flash(g,a.land[0],a.land[1]-7,12*k);
  }
};
})(DS);
