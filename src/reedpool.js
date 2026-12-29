// 두꺼비가 내리누른 진흙과 손목에서 뽑은 실. 마지막 적이 벗어나면 손에 든 도구도 거둔다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#191825',peat='#45232b',rust='#923c27',clay='#e27233',sun='#ffb660',cream='#fff0b9';
var moss='#164653',leaf='#298b81',dew='#87eee0',white='#f4faff',silk='#94bde0',blue='#344d82',red='#e7453a';
function read(c,ev,i){
  var a=c.pool,b=M.readVolley(c,ev,i,a.net?bind:mud,null,'magic');
  if(!b)return;
  if(a.end)M.wearLinked(c,Object.keys(a.tags),'snare',a.net?reel:reed);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){
    c.sfx(a.net?'hook':a.big?'shout':'quakeHit');
    return;
  }
  var x=a.cx/16-.5,y=(a.cy-6)/16;
  c.boom(a.net?'whirl':'quakeHit').shake(a.big?.45:.32).stop(a.big?.083:.061);
  if(!c.calm)c.light(x,y,a.big?42:33,a.net?white:a.big?dew:sun,.72,.33);
  if(!a.net)c.fx('crack',{x:x,y:y+.3,r:a.big?35:24,n:8,c:sun,dur:2});
  c.fx('shock',{x:x,y:y+.22,r0:6,r:a.net?(a.big?56:48):a.big?39:28,w:3,c:a.net?white:cream,dur:.45});
  if(!M.compactCast(c.V))c.burst(x,y,a.net?[silk,white,red]:[rust,sun,cream],a.net?7:12,{spd:65,up:56,life:.55,grav:150,size:2});
}
function cast(c){
  var big=!!c.S.wa,net=c.S.wi==='pito';
  D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(net?red:clay).sfx(net?'swoosh':'spawn');
  var a=M.bindVolley(c,'pool',big,read);
  a.net=net;a.cx=net?a.x:c.cx*16+8;a.cy=net?a.y:c.cy*16+6;
  // 예고 칸이 뜬 다음에야 첫 박자의 시간이 흐른다.
  if(c.e.fall)a.times=a.times.map(function(t){return t+c.e.fall;});
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,net&&big?'rise':'sink',net?Math.min(c.e.dur,.56):a.times[0],big?4:3);
  if(net&&big)c.sfx('zap');
  for(var j=0;j<2;j++)c.fx(net?'silkcast':'reedfall',{L:j,a:a,dur:c.e.dur+(net?1.32:1.09)});
}
function register(id,base,awake){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?awake:base});
  });
}
register('jiraiya','큰 두꺼비가 발을 구르며 땅 누르기','두 목소리로 물살을 휘감아 내리찍기');
register('pito','네 갈래로 줄을 날려 그물 펴기','엇갈린 줄을 차례로 당겨 한 번에 조이기');
function stepOf(w,v,step){
  return {walk:v.calmN?0:step===1?1:step===2?-1:0,k:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),h:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
// 발가락은 바닥에 고정하고 무릎, 목주머니, 눈썹을 따로 움직인다.
function toad(g,x,y,z,squat,call,arm){
  place(g,x,y,0,z);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,peat,[9,-6,14,-13,20,-12,23,-8,22,-3,17,0,10,-1]);
    poly(g,rust,[10,-6,15,-12,20,-11,22,-8,20,-5,13,-2]);
    poly(g,clay,[15,-11,20,-11,21,-9,18,-9,16,-7]);
    poly(g,sun,[16,-11,20,-11,17,-10]);g.restore();
  }
  place(g,0,-10+4*squat,0,1);
  g.scale(1+squat*.08,1-squat*.15);
  poly(g,peat,[-17,-5,-12,-11,11,-11,17,-6,18,3,12,9,4,11,-8,10,-16,6]);
  poly(g,rust,[-16,-3,-10,-10,10,-10,16,-5,16,3,12,7,4,10,-9,8,-15,5]);
  oval(g,0,3,12,6+call, sun);
  oval(g,0,3+call,10,5+call,cream);
  poly(g,peat,[-18,-3,-14,-11,-5,-13,12,-12,17,-6,17,0,9,2,-10,2,-17,0]);
  poly(g,clay,[-17,-4,-12,-10,-3,-12,12,-11,16,-5,16,-1,9,0,-9,0,-16,-1]);
  poly(g,sun,[-12,-3,-5,-7,3,-8,9,-5,14,-2,4,-3,-7,-2]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,peat,[3,-7,5,-14,10,-17,14,-15,16,-9,14,-5,9,-4]);
    poly(g,clay,[4,-8,6,-14,10,-16,14,-14,15,-10,12,-7]);
    poly(g,sun,[4,-8,6,-14,10,-16,13,-14,8,-13]);
    oval(g,9.6,-9.4,4.9,4,ink);
    oval(g,9.4,-9.6,3.8,3.2,'#ffdd57');
    g.fillStyle=ink;g.fillRect(8,-12,1.9,5.5);g.fillRect(1.6,-5,1.5,1.1);
    g.fillStyle=white;g.fillRect(7,-12,1.7,1.5);
    g.fillStyle=rust;g.fillRect(12,-4,2,1);g.fillRect(15,-5,1,2);
    g.restore();
  }
  oval(g,0,.25,10,1+3*call,peat);
  if(call>.2)oval(g,0,1+call,6,1.65*call,red);
  g.restore();
  for(s=-1;s<=1;s+=2){
    var h=arm*s>0?arm*s*6:0;
    g.save();g.scale(s,1);g.translate(0,-h);
    poly(g,peat,[7,-6,14,-9,17,-3,21,0,13,1,8,-1]);
    poly(g,clay,[8,-6,13,-7,16,-3,18,-1,10,-2]);
    poly(g,sun,[9,-6,13,-7,14,-6,10,-5]);
    for(var j=0;j<3;j++){
      oval(g,10+4*j,-1,2.2,1.75,peat);oval(g,10+4*j,-1.6,1.7,1.2,sun);
    }
    g.restore();
  }
  g.restore();
}
function crest(g,x,y,r,t,z){
  place(g,x,y,r,z);
  stroke(g,-19,5,21,-6,16*t,9,moss,dew);
  stroke(g,-14,9,20,-2,13*t,5,leaf,white);
  oval(g,20,-7,2.7,2,white);oval(g,24,-9,1.4,1,dew);g.restore();
}
X.kind('reedfall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var x=a.cx,y=a.cy+7,n=a.taps.length,b=a.taps[n-1],dt=b?v.gclk-b.at:0;
  var t=v.gclk-a.at,big=a.big,still=v.calmN,small=M.compactCast(v),done=a.end;
  var q=done?1:sat(t/a.times[big?5:0]),thump=b?(still?.6:1-ramp(dt/(done?.34:.14))):0;
  var fade=done?ramp((dt-.38)/.56):0;
  g.save();g.globalAlpha*=1-fade;
  if(!p.L){
    oval(g,x,y,(big?40:31)*(.42+.58*q),4+6*q,'#1810279c');
    if(b&&b.hits.length){
      for(var i=0;i<(small?2:6);i++){
        var r=pi*(i/(small?1:3)+.08),l=19+9*thump+(done?out(dt/.55)*19:0);
        var dx=x+cos(r)*l,dy=y+sin(r)*l*.47;
        stroke(g,x,y,dx,dy,6,5,peat,sun);
        oval(g,dx,dy-6*thump,4,2.4,rust);oval(g,dx,dy-1-6*thump,3.2,1.5,sun);
      }
    }
    g.restore();return;
  }
  // 기본은 첫 착지 뒤 앞발을 교대로, 각성은 작은 둘이 먼저 외치고 여섯째에 큰 몸이 떨어진다.
  var k=still?1:ramp((q-(big?.61:.26))/(big?.39:.74));
  if(big){
    for(var s=-1;s<=1;s+=2){
      var u=still?.5:out(t/.48),cx=a.x+(x+s*27-a.x)*u,cy=a.y-9+(y-a.y-7)*u-19*sin(pi*u);
      if(!done||dt<.39)toad(g,cx,cy,.51*(done?1-ramp(dt/.39):1),0,(s===(n%2?1:-1))?thump:0,0);
      var r0=s*pi*.5+(still?0:7*t);
      crest(g,x+cos(r0)*23,y-8+sin(r0)*11,r0+pi*.5,1,.75+thump*.35);
    }
  }
  if(k>0){
    var lift=still?0:(1-k)*96+fade*23;
    toad(g,x,y-lift,(big?1.73:1.34)*(1-.45*fade),thump,done?thump:.06,still||done?0:(n%2?1:-1)*sin(pi*sat(dt/.12)));
  }else if(!big){
    stroke(g,a.x,a.y,x,y,-34,5,leaf,cream);
  }
  if(b&&b.hits.length&&!small)for(var j=0;j<2;j++){
    var d=j?1:-1;
    stroke(g,x+d*14,y,x+d*(40+6*thump),y-22*thump,-d*14,10*thump,clay,cream);
  }
  g.restore();
}});
function reed(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step),j=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    toad(g,-5,-7+m.walk+2*m.h,.39,.22*m.h,m.k,0);
    if(a.big)toad(g,4,-8-m.walk,.35,.14,m.h,0);
    return;
  }
  var r=-1+.18*m.walk+1.24*m.k-.55*m.h;
  place(g,j.x,j.y,r,j.z);
  if(m.k)crest(g,9,0,1,1,.35*m.k);
  poly(g,ink,[-5,-1,14,-1.6,15,1.1,-5,1]);
  poly(g,sun,[-5,-.7,13,-1,13,0,-5,.45]);
  poly(g,leaf,[9,0,10,-4,15,-7,13,-2]);poly(g,dew,[10,-1,12,-4,15,-7,13,-3]);
  oval(g,14,0,2.8,2.4,moss);oval(g,14,-.5,1.8,1.5,a.big?dew:clay);
  g.restore();
}
function mud(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step);
  for(var s=-1;s<=1;s+=2){
    place(g,s*4+m.k*3,-1,-s*.23+.25*m.walk-.6*m.k+.43*m.h,1);
    poly(g,peat,[-5,1,-4,-3,-3,-5,0,-3,2,-7,5,-3,5,1]);
    poly(g,rust,[-4,0,-3,-4,0,-2,2,-6,4,-2,3,0]);stroke(g,-4,-2,4,-2,1,2,clay,a.big?dew:sun);
    g.restore();
  }
}
M.solo.jiraiya={floor:1,delay:.018,span:.8,
  scene:function(g,p){
    var a=p.pool;if(!a||a.cut||a.end)return;
    stroke(g,a.x-9,a.y+7,a.x+9,a.y+7,3,4,peat,sun);
  },
  draw:function(g,p,t,v){
    var a=p.pool;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.end.push.length;i++){
      var z=a.end.push[i],u=out(t);
      crest(g,z.x+u*z.dx,z.y+u*z.dy,Math.atan2(z.dy,z.dx)+pi*.5,1,.62*sin(pi*t));
    }
  }
};
// 줄의 장력이 바뀔 때마다 실북의 양쪽 갈고리가 번갈아 벌어진다.
function shuttle(g,x,y,r,z,k){
  place(g,x,y,r,z);
  poly(g,ink,[-9,0,-3,-4,6,-4,11,0,6,4,-4,4]);
  poly(g,blue,[-8,0,-2,-3,6,-3,9,0,6,3,-4,3]);
  poly(g,red,[-6,0,-1,-2,5,-1,8,0,2,2,-2,2]);
  g.fillStyle=white;g.fillRect(-2,-2,2,4);g.fillRect(1,-2,1.4,4);
  for(var s=-1;s<=1;s+=2){
    place(g,4,0,s*k*.47,1);g.scale(1,s);
    poly(g,ink,[-1,0,2,-4,11,-6,8,-2,8,-4,3,-1]);
    poly(g,white,[0,0,2,-3,10,-5,8,-3,7,-3]);g.restore();
  }
  g.restore();
}
function reel(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    var tail=-12-4*m.walk-6*m.k;
    stroke(g,1,-6,tail,-3+3*m.walk,7*m.h-6,2.4,blue,silk);
    if(a.big)shuttle(g,-6,-5,-2+.22*m.walk+m.h,.55,.74);
    return;
  }
  var x=h.x+9*m.k,y=h.y-2*m.k,r=-.5+.21*m.walk+.52*m.k-.9*m.h;
  if(m.k){
    stroke(g,h.x-6,h.y,x+8,y,-9*m.k,4,blue,white);
    stroke(g,h.x-5,h.y,x+8,y,6*m.k,2,silk,white);
  }
  shuttle(g,x,y,r,h.z*(a.big?.81:.64),.26+.74*m.k);
}
function bind(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step);
  for(var s=-1;s<=1;s+=2){
    var x=6+s*m.walk*2-2*m.h;
    stroke(g,-x,-2+2*s+m.k,x,-2-2*s-m.k,-1+s*m.h*4,2.4,blue,white);
    stroke(g,x,-2-2*s-m.k,8+m.k*5,0,2*s,1.6,blue,white);
  }
}
X.kind('silkcast',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-a.at,d=b?v.gclk-b.at:0;
  var done=a.end,still=v.calmN,big=a.big,small=M.compactCast(v),x=a.x,y=a.y+5;
  var q=still?.65:out(d/(done?.43:big?.22:.11)),pull=done?1-ramp((d-.15)/.62):1;
  if(!p.L){
    // 3칸 그물은 원래의 크기로 두고, 바닥에 펼쳐 몸과 피해 숫자를 비운다.
    g.save();
    if(done){
      var z=sat(d/(big?1.3:1.1));
      // 뻗어 있던 네 줄의 끝에서 그물을 마저 펼친다.
      if(z<.22)z+=(big?.06:.07)*(1-z/.22);
      X.KINDS.pito_web.draw(g,{sz:big?70:60},still?Math.max(.54,z):z,time,v,x,y);
    }else{
      var u=still?.7:ramp(t/a.times[0]);
      for(var j=0;j<4;j++){
        var r0=j*pi/2+.45;
        stroke(g,x,y,x+cos(r0)*(16+30*u),y+sin(r0)*(10+15*u),8,3,blue,silk);
      }
    }
    g.restore();return;
  }
  g.save();
  if(big&&t<.62)X.KINDS.pito_sense.draw(g,p,still?.42:t/.62,time,v,x,y-8);
  // 다 맞은 뒤에는 맞은 적에게만 실이 감긴다. 다음 박자를 기다리는 동안은 양쪽을 엇갈려 짠다.
  if(b&&(!done||d<.59)){
    g.globalAlpha*=done?1-ramp(d/.59):.94-.55*q;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],who=v.vu[h.id];
      if(!who||who.gone||who.u.dead||who.u.veil)continue;
      var ex=who.x*16+8,ey=who.y*16+6,k=(n+i)%2?1:-1;
      stroke(g,x,y-7,ex,ey,k*(2+19*q),done?4:2.4,blue,white);
      if(done||!small)stroke(g,ex-k*9,ey-4,ex+k*9,ey+5,-k*10,4*(1-.54*q),silk,white);
    }
  }
  g.restore();
  var lead=n?a.times[n-1]:0,progress=done?1:still?.75:ramp((t-lead)/(a.times[n]-lead));
  var turn=still?1:done?n:n+progress;
  if(done&&b.hits.length&&!small&&d<.43){
    for(var j=0;j<8;j++){
      var r=j*pi*.25+.13,near=17+q*28,far=25+q*48;
      stroke(g,x+near*cos(r),y+near*.62*sin(r),x+far*cos(r),y+far*.62*sin(r),4,8*(1-q),big?sun:silk,white);
    }
  }
  for(var s=-1;s<=1;s+=2){
    var angle=big?s*(.54+turn*.74):turn*1.37-.8;
    var len=still?28:done?7+pull*((big?33:39)+13*sin(pi*sat(d/.45))):big?23+17*cos(2*pi*progress):19+27*out(t/.26);
    var dx=x+s*len*cos(angle),dy=y-6+s*len*.62*sin(angle);
    stroke(g,x,y-6,dx,dy,s*(big?21:9)*pull,3*pull,silk,white);
    if(pull>0)shuttle(g,dx,dy,angle+(s<0?pi:0),(.75+.26*progress)*pull,progress);
  }
}});
M.solo.pito={floor:1,delay:.024,span:.81,
  scene:function(g,p){
    var a=p.pool;if(!a||a.cut||a.end)return;
    stroke(g,a.x-12,a.y+8,a.x+12,a.y+8,6,3,blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.pool;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<6;i++){
      var r=i*pi/3+.13,x=a.x+cos(r)*66,y=a.y+5+sin(r)*42;
      stroke(g,x,y,x+sin(r)*24*t,y-cos(r)*16*t,6,6*(1-t),sun,cream);
    }
  }
};
})(DS);
