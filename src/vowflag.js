// 잔 다르크. 오를레앙은 방패를 앞세우고 빛의 깃발은 두 폭 사이에서 검을 먼저 뽑는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15112a',navy='#152462',blue='#2c58c4',sky='#57baf7',ice='#b3f5ff',white='#ffffec';
var ochre='#ac5622',gold='#ffbf36',cream='#ffe395',red='#db2e30',coral='#ff895b',lilac='#d1a0ff';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 화면을 따라갈 때도 깃대가 갑자기 반대쪽으로 넘어가지 않게 꽂을 자리는 한 번만 고른다.
function position(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  if((s>0?l+w-x:x-l)<84)s=-s;
  return {x:Math.max(l+32,Math.min(l+w-32,x+s*65)),y:Math.max(t+41,Math.min(t+h-33,y-3)),s:s};
}
// 아군 전체와 도발 거리는 서로 다르다. 실제로 풀린 상태 이상과 더 센 공격 강화가 남은 경우도 나눈다.
function read(c,events,i){
  var a=c.vow;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if((e.t!=='buff'&&e.t!=='cleanse')||!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.side!==a.side||w.u.dead||w.u.veil)continue;
    if(e.t==='cleanse')a.clear.push({id:e.id,at:c.V.gclk});
    else if((e.s==='shd'||e.s==='atk')&&e.p>0){
      var b=w.u.buffs[e.s];
      if(b)a[e.s].push({id:e.id,b:b,at:c.V.gclk});
    }
  }
}
function signal(c,last){
  var a=c.vow;
  a.n++;a.fin=last;a.mark=c.V.gclk;
  if(a.big===last)c.sfx('shieldUp').light(c.ux,c.uy,24,ice,.42,.33);
  else c.sfx('swoosh').light(c.ux,c.uy,26,gold,.43,.28);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeanne',big),{tier:big?5:4,guest:'jeanne',own:1,
    motion:big?'빛의 검 양옆에 흰 깃발이 펼쳐진다':'방패 위로 푸른 깃발이 나부낀다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      var a=c.vow={big:big,id:c.u.id,side:c.u.side,loc:position(v,x,y,s),at:v.gclk,mark:v.gclk,
        atk:[],shd:[],clear:[],foes:[],n:0,cancel:false,fin:false};
      if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===a.id){p.vowAt=a.loc;break;}
      }
      c.dim(.29).castPose(big?gold:ice).sfx('gandalHorn');
      a.cast=c.v&&c.v.cast;
      var dur=c.S.beats[0]+1.41;
      if(c.on)c.fx('vowFlag',{a:a,dur:dur});
      c.fx('vowBonds',{a:a,dur:dur});
    },
    pulse:function(c){signal(c,false);},beat:function(c,i,last){signal(c,last);},
    cancel:function(c){
      var a=c.vow;a.cancel=true;
      M.cancelPose(c,a);
    }
  });
});
function lily(g,x,y,r,c,h){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.25,-.47,.11,.14,.19,.8,0,1,-.19,.8,-.11,.14,-.25,-.47]);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    poly(g,c,[.08,.34,.27,-.27,.62,-.49,.91,-.18,.73,.24,.63,-.04,.42,-.05,.23,.25,.49,.68,.16,.56]);
    g.restore();
  }
  box(g,-.47,.17,.94,.16,h);g.restore();
}
function shield(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-13,13,-8,11,5,6,12,0,16,-6,12,-11,5,-13,-8]);
  poly(g,gold,[0,-11,11,-7,9,5,5,11,0,14,-5,11,-9,5,-11,-7]);
  poly(g,blue,[0,-9,9,-6,7,5,0,11,-7,5,-9,-6]);poly(g,navy,[0,-9,9,-6,7,5,0,11]);
  lily(g,0,0,6.5,white,gold);g.restore();
}
// 두 갈래 깃발의 끝을 따로 흔든다. 천이 풀리면 앞쪽 주름부터 금실과 안감까지 드러난다.
function pennant(g,t,open,small){
  var n=small?7:14,w=13+32*open;
  function fold(q){return q*(4*sin(7*q-9*t)-4);}
  function fabric(c,r){
    g.beginPath();g.moveTo(0,r);
    for(var i=1;i<=n;i++)g.lineTo((w-r)*i/n,r+fold(i/n));
    g.lineTo(.73*w-r,12+fold(.75));
    for(i=n;i>=0;i--)g.lineTo((w-r)*i/n,24-r+fold(i/n));
    g.closePath();g.fillStyle=c;g.fill();
  }
  fabric(ink,0);fabric(gold,1);fabric(blue,2.5);
  if(!small)for(var j=1;j<=3;j++){
    var q=.22*j,h=fold(q),x=q*w;
    poly(g,sin(7*q-9*t)>0?sky:navy,[x,3+h,x+4,12+h,x+1,21+h,x+1,12+h]);
  }
  lily(g,.34*w,12+fold(.34),4+3.6*open,gold,white);
}
function standard(g,t,d,fin,small,calm){
  var u=calm?1:out(t/.24),fly=fin?(calm?1:out(d/.34)):0;
  place(g,-15,26,calm?0:-.21*(1-u),1);
  oval(g,2,1,11,3,ink);
  var y=-40-12*u;
  box(g,-2,y,4,-y,ink);box(g,-1,y,2,-y,ochre);box(g,-1,y,.85,-y,cream);
  place(g,0,y+1,0,1);pennant(g,calm?0:t,fly,small);g.restore();
  poly(g,ink,[-5,y,0,y-12,5,y,0,y+4]);poly(g,gold,[-3,y,0,y-9,3,y,0,y+2]);
  poly(g,white,[-3,y,0,y-9,0,y+1]);
  if(fin&&!small)stroke(g,0,y+2,35*fly,y+4+sin(t*9)*4,7,4,red,cream);
  shield(g,4,-11,.62+.38*u);
  g.restore();
}
function sword(g,light){
  poly(g,ink,[-5,12,-4,-22,0,-34,4,-22,5,12,2,15,2,27,-2,27,-2,15]);
  poly(g,sky,[-3.6,12,-2.6,-21,0,-30,2.6,-21,3.6,12]);
  poly(g,white,[-3.6,12,-2.6,-21,0,-30,0,12]);box(g,-.65,-20,1.3,30,light?gold:blue);
  box(g,-2,14,4,12,ochre);box(g,-1,16,2,9,navy);
  poly(g,ink,[-14,5,-8,8,0,9,8,8,14,5,12,12,0,17,-12,12]);
  poly(g,gold,[-12,7,-7,10,0,11,7,10,12,7,11,11,0,15,-11,11]);
  oval(g,0,12,4,4,ochre);oval(g,0,12,3,3,light?white:red);
  poly(g,ink,[-4,27,0,23,4,27,0,31]);B.spark(g,0,27,3,gold,1);
}
function wing(g,t,u,small){
  var w=7+18*u,h=24+12*u,z=sin(t*9)*3*u;
  box(g,0,-15,w,2,ochre);box(g,0,-15,w,1,gold);oval(g,w,-14,2,2,gold);
  place(g,0,-13,0,1);
  poly(g,ink,[2,0,w,0,w+z,h-5,w*.64+z,h-10,w*.38+z,h,3,h-8]);
  poly(g,gold,[3,0,w-1,0,w-1+z,h-7,w*.64+z,h-12,w*.38+z,h-2,4,h-8]);
  poly(g,white,[4,1,w-3,1,w-3+z,h-10,w*.64+z,h-15,w*.38+z,h-6,5,h-10]);
  if(u>.2){
    poly(g,cream,[w*.41,1,w*.43+z,10,w*.54+z,h-14,w*.6,1]);
    if(!small)box(g,w-4,0,1,14,sky);
    lily(g,w*.6+.35*z,11,6*u,blue,gold);
  }
  g.restore();
}
function beacon(g,t,d,fin,small,calm){
  var u=calm?1:out(t/.32),lift=fin?(calm?1:out(d/.4)):0;
  var time=calm?0:t;
  if(fin){
    if(!small)B.glow(g,0,-8,34,gold,.58);
    for(var i=0;i<8;i++){
      var h=i*pi/4,r=17+10*lift;
      stroke(g,0,-7,r*cos(h),-7+r*sin(h),0,6*lift,ochre,cream);
    }
    B.ring(g,0,-7,17*lift,2,gold,1);B.ring(g,0,-7,14*lift,1,white,1);
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);wing(g,time+s*.17,lift,small);g.restore();
  }
  place(g,0,10*(1-u),.31*(1-u),.73+.27*u);
  sword(g,fin);
  if(fin)B.spark(g,0,-29,calm?5:4+6*(1-lift),white,1);
  g.restore();
}
X.kind('vowFlag',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.69)/.55);
    g.translate(a.loc.x,a.loc.y);g.scale(a.loc.s,1);
    if(a.big)beacon(g,t,d,a.fin,small,calm);
    else standard(g,t,d,a.fin,small,calm);
  }finally{g.restore();}
}});
function seen(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
// 남은 보호막만큼 푸른 테를 남기고 공격 강화는 금빛 칼끝으로 구별한다.
function badge(g,v,a,key,calm){
  for(var i=0;i<a[key].length;i++){
    var b=a[key][i],w=seen(v,b.id);
    if(!w||w.u.side!==a.side)continue;
    if(key!=='clear'&&(w.u.buffs[key]!==b.b||b.b.t<=0||b.b.p<=0))continue;
    var named=v.sel===b.id&&!v.skillPreview,age=v.gclk-b.at;
    var u=calm?1:out(age/.25);
    place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.85:1);
    if(key==='shd'){
      var span=(.5+.5*u)*Math.min(1,b.b.p/(b.b.mx||b.b.p));
      stroke(g,-9*span,-3,9*span,-3,7,6,navy,ice);
      stroke(g,-8*span,-3,8*span,-3,6,3,sky,white);
    }else if(key==='atk'){
      var tip=-5-3*u;
      poly(g,ink,[-3,0,-2,tip+3,0,tip-1,2,tip+3,3,0,0,3]);
      poly(g,gold,[-2,0,0,tip,2,0,0,2]);box(g,-3.5,-1,7,1.3,cream);
    }else if(age<.55){
      g.globalAlpha*=1-ramp((age-.14)/.4);
      for(var j=-1;j<=1;j+=2){
        place(g,j*(5+6*u),-4-5*u,j*u,1);
        poly(g,lilac,[-2,-4,2,-3,1,0,-2,2,0,-2]);B.spark(g,0,0,2.3,white,1);g.restore();
      }
    }
    g.restore();
  }
}
X.kind('vowBonds',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var d=v.gclk-a.mark,calm=v.calmN,caller=seen(v,a.id);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.61)/.47);
    badge(g,v,a,'clear',calm);badge(g,v,a,'shd',calm);badge(g,v,a,'atk',calm);
    // 적이 표적을 바꾸면 즉시 거둔다. 고개를 돌린 쪽은 매 순간 실제 시전자 쪽이다.
    if(!caller)return;
    for(var i=0;i<a.foes.length;i++){
      var w=seen(v,a.foes[i]);
      if(!w||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
      var h=Math.atan2(caller.y-w.y,caller.x-w.x);
      place(g,w.x*16+8,w.y*16+15,h,1);
      poly(g,ink,[-4,-3,1,-3,5,0,1,3,-4,3,-1,0]);
      poly(g,red,[-3,-2,1,-2,4,0,1,2,-3,2,0,0]);poly(g,coral,[0,-2,4,0,0,2,1,0]);
      g.restore();
    }
  }finally{g.restore();}
}});
// 햇살이 유리창의 꽃잎을 한 겹씩 채우고 검 끝에서 백합이 솟는다.
M.solo.jeanne={floor:1,delay:.29,span:1.23,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-8,p.y+6,p.x+8,p.y+6,4,2,navy,ice);
  },
  draw:function(g,p,t,v){
    var loc=p.vowAt||position(v,p.x,p.y,cos(p.a)<0?-1:1),u=out(t/.65),open=ramp((t-.22)/.48);
    place(g,loc.x,loc.y-6,0,1);
    g.globalAlpha*=.32+.68*open;
    B.ring(g,0,0,23*u,3,ink,1);B.ring(g,0,0,23*u,1.5,gold,1);
    for(var i=0;i<12;i++){
      place(g,0,0,pi*i/6+.51*(1-u),u);
      poly(g,ink,[0,-7,-6,-16,0,-24,6,-16]);
      poly(g,i%2?sky:blue,[0,-9,-4.8,-16,0,-22,4.8,-16]);
      poly(g,i%2?white:ice,[0,-10,-2,-16,0,-20,2,-16]);
      if(i%3===0)B.spark(g,0,-25,4,white,1);
      g.restore();
    }
    oval(g,0,0,11*open,11*open,navy);B.ring(g,0,0,11*open,1.5,gold,1);
    lily(g,0,0,10*open,gold,white);g.restore();
  }
};
})(DS);
