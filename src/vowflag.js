// 잔 다르크. 오를레앙은 방패를 앞세우고 빛의 깃발은 두 폭 사이에서 검을 먼저 뽑는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15112a',navy='#152462',blue='#2c58c4',sky='#57baf7',ice='#b3f5ff',white='#ffffec';
var ochre='#ac5622',gold='#ffbf36',cream='#ffe395',red='#db2e30',coral='#ff895b',lilac='#d1a0ff';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 화면을 따라갈 때도 깃대가 갑자기 반대쪽으로 넘어가지 않게 꽂을 자리는 한 번만 고른다.
function position(v,x,y,s,big){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  // 본편은 머리 위로 이름과 강화 문구가 떠오른다. 검과 주름을 그 옆에 두고 뒤쪽 천은 부대 너머로 더 편다.
  var field=!v.skillPreview&&w>206,half=big?80:63;
  var k=Math.min(field&&!big?1.18:1,(w-6)/(2*half),(h-6)/84);
  if((s>0?l+w-x:x-l)<half*k)s=-s;
  var cx=Math.max(l+half*k,Math.min(l+w-half*k,x+(field?s*48:0)));
  var back=big&&field?Math.min(1.85,(s>0?cx-l:l+w-cx)/(80*k)):1;
  return {x:cx,y:Math.max(t+38*k,Math.min(t+h-46*k,y-(field?52:38)*k)),s:s,k:k,back:back};
}
// 아군 전체와 도발 거리는 서로 다르다. 실제로 풀린 상태 이상과 더 센 공격 강화가 남은 경우도 나눈다.
function read(c,events,i){
  var a=c.vow;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g){a.foes=e.ids.slice();M.readTaunt(c,e);}
    if((e.t!=='buff'&&e.t!=='cleanse')||!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.side!==a.side||w.u.dead)continue;
    if(e.t==='cleanse')a.clear.push({id:e.id,at:c.V.gclk});
    else if((e.s==='shd'||e.s==='atk')&&e.p>0){
      var r=e.s==='shd'?M.wardEvent(c,w,events,i,guard):M.bestow(c,events,i,'atk',silk);
      if(r)a[e.s].push({id:e.id,b:r.shd||r.buff,at:c.V.gclk});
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
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      var a=M.bindCast(c,'vow',read,{big:big,side:c.u.side,loc:position(v,x,y,s,big),mark:v.gclk,
        atk:[],shd:[],clear:[],foes:[],calls:[],n:0,cancel:false,fin:false});
      c.dim(big?.89:.67).castPose(big?gold:ice).sfx('gandalHorn');
      a.cast=c.v&&c.v.cast;
      var dur=c.S.beats[0]+(big?1.62:1.41);
      if(c.on)c.fx('vowFlag',{a:a,dur:dur});
      c.fx('vowBonds',{a:a,dur:dur});
    },
    pulse:function(c){signal(c,false);},beat:function(c,i,last){signal(c,last);},
    cancel:function(c){
      var a=c.vow;a.cancel=true;
      M.cancelCast(c);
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
// 바람이 깃대에서 꼬리로 지나간다. 윗단과 아랫단은 파도가 닿는 때가 달라 두 자락이 따로 휜다.
function cloth(g,t,u,big,small,back){
  var w=Math.round(13+(big?76*back-13:85)*u),h=big?36:33,n=small?24:48;
  var phase=t*9,top=[],hem=[],i,j,x,y,q;
  for(i=0;i<=n;i++){
    q=i/n;
    var wave=8*q-phase;
    top[i]=Math.round(q*(6*sin(wave)-4+1.8*sin(14*q-phase*1.5)));
    hem[i]=Math.round(h+q*(6*sin(wave-.75)-3+1.8*sin(14*q-phase*1.5-.6)));
  }
  // 가장자리를 두 칸씩 꺾는다. 안감과 금실까지 같은 굽이를 따라가게 한다.
  function edge(c,inset){
    var end=w-inset*2;
    g.beginPath();g.moveTo(0,inset);
    for(i=1;i<=n;i++){
      x=Math.min(end,Math.round(w*i/n));
      g.lineTo(x,top[i-1]+inset);g.lineTo(x,top[i]+inset);
    }
    g.lineTo(Math.round(w*.74)-inset,Math.round((top[n*3/4]+hem[n*3/4])*.5));
    g.lineTo(end,hem[n]-inset);
    for(i=n-1;i>=0;i--){
      x=Math.min(end,Math.round(w*i/n));
      g.lineTo(x,hem[i+1]-inset);g.lineTo(x,hem[i]-inset);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  edge(ink,0);edge(gold,1.5);edge(big?white:blue,3.5);
  if(u<.12)return;
  for(i=2;i<n*.7;i++){
    q=i/n;
    var shade=cos(8*q-phase),dx=Math.round(w*(i+1)/n)-Math.round(w*q);
    x=Math.round(w*q);y=top[i]+4;
    var col=shade<-.8?(big?'#ffedbe':'#5691f1'):shade>.89?(big?'#94b9ee':navy):shade>.55?(big?'#d6e7ff':'#1d3897'):null;
    if(col){
      var fold=Math.round(20*(1-Math.abs(shade)));
      box(g,x,y+fold,dx,hem[i]-y-4-fold*2,col);
    }
    if(!small&&shade<-.97)box(g,x,y,dx,9,big?white:sky);
    if(!small&&i%3===0){
      box(g,x,hem[i]-6,2,1,big?gold:cream);box(g,x,top[i]+2,2,1,white);
    }
  }
  // 백합 문양은 천의 너비와 함께 펴지고 물결을 따라 기울어진다.
  j=Math.round(n*(big?back>1.3?.59:.48:.38));x=Math.round(w*j/n);y=Math.round((top[j]+hem[j])*.5);
  place(g,x,y,.13*cos(8*j/n-phase),Math.min(1,u*2));
  lily(g,0,1,13,big?navy:ink,ochre);
  lily(g,0,0,11.5,big?blue:gold,big?gold:white);g.restore();
}
function standard(g,t,d,fin,small,calm){
  var u=calm?1:out(t/.21),fly=fin?(calm?1:out(d/.46)):0;
  place(g,48,45,calm?0:.19*(1-u),1);
  oval(g,0,-1,12,2,ink);
  var y=-43-23*u;
  box(g,-2,y,4,-y,ink);box(g,-1,y,2,-y,ochre);box(g,-1,y,1,-y,cream);
  g.save();g.translate(0,y+2);g.scale(-1,1);
  cloth(g,calm?0:t,fly,false,small);
  if(!small&&fly>0)stroke(g,0,0,62*fly,-6+sin(t*9)*4,7,5,red,cream);
  g.restore();
  poly(g,ink,[-6,y,0,y-14,6,y,0,y+4]);poly(g,gold,[-4,y,0,y-11,4,y,0,y+2]);
  poly(g,white,[-4,y,0,y-11,0,y+1]);
  box(g,-4,y+2,8,3,ochre);box(g,-4,y+2,8,1,cream);
  shield(g,0,-17,.62+.48*u);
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
function beacon(g,t,d,fin,small,calm,back){
  var u=calm?1:out(t/.32),lift=fin?(calm?1:out(d/.58)):0;
  var time=calm?0:t;
  if(fin&&!small){
    // 검이 멈춘 뒤 금빛 안감이 앞서 뻗고 흰 천이 그 뒤를 따라간다.
    for(var j=-1;j<=1;j+=2){
      stroke(g,0,10,j*75*lift*(j<0?back:1),22+6*sin(time*8+j),j*19,10,ochre,gold);
      stroke(g,0,10,j*52*lift*(j<0?back:1),30+5*cos(time*9+j),j*16,6,gold,cream);
    }
  }
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(0,-18);
    cloth(g,time+s*.13,lift,true,small,s<0?back:1);
    g.restore();
  }
  place(g,0,10*(1-u),.31*(1-u),.73+.27*u);
  sword(g,fin);
  if(fin)B.spark(g,0,-29,calm?5:4+6*(1-lift),white,1);
  g.restore();
}
X.kind('vowFlag',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-(a.big?1:.8))/.55);
    g.translate(a.loc.x,a.loc.y);g.scale(a.loc.s*a.loc.k,a.loc.k);
    if(a.big)beacon(g,t,d,a.fin,small,calm,a.loc.back);
    else standard(g,t,d,a.fin,small,calm);
  }finally{g.restore();}
}});
// 큰 깃발을 거둔 뒤에는 보호막의 남은 너비와 공격을 북돋는 금실만 발치에 잇는다.
// 먼저 끝난 가호는 그 자리에서 걷는다. 병사마다 다른 피격, 교체와 해제는 M.worn이 살핀다.
function guard(g,a,w,v){
  var r=w.vow,k=r.shd.p/r.full;
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.79))return;
  var z=2+6*k;
  stroke(g,-z,-3,z,-3,7,3,navy,ice);
}
function silk(g,a,w,v,front,spn,pose){
  if(!a.cancel&&(!a.fin||v.gclk-a.mark<.79))return;
  var attack=!v.calmN&&(pose==='atk'||w.lunge&&w.lunge.t<.7);
  stroke(g,5,-1,attack?12:8,attack?-10:-5,3,attack?4:2,ochre,gold);
}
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
  var a=p.a;if(a.cancel||!a.n||v.sim.result)return;
  var d=v.gclk-a.mark,calm=v.calmN,caller=seen(v,a.id);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.61)/.47);
    badge(g,v,a,'clear',calm);badge(g,v,a,'shd',calm);badge(g,v,a,'atk',calm);
    // 적이 표적을 바꾸면 즉시 거둔다. 고개를 돌린 쪽은 매 순간 실제 시전자 쪽이다.
    if(!caller)return;
    for(var i=0;i<a.calls.length;i++){
      var h0=a.calls[i],w=seen(v,h0.id);
      if(!w||w.u.hate!==a.id||w.u.hateT!==h0.until||w.u.hateT<=v.sim.t)continue;
      var h=Math.atan2(caller.y-w.y,caller.x-w.x);
      place(g,w.x*16+8,w.y*16+15,h,1);
      poly(g,ink,[-4,-3,1,-3,5,0,1,3,-4,3,-1,0]);
      poly(g,red,[-3,-2,1,-2,4,0,1,2,-3,2,0,0]);poly(g,coral,[0,-2,4,0,0,2,1,0]);
      g.restore();
    }
  }finally{g.restore();}
}});
// 햇살이 유리창의 꽃잎을 한 겹씩 채우고 검 끝에서 백합이 솟는다.
M.solo.jeanne={floor:1,delay:.57,span:1.04,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-8,p.y+6,p.x+8,p.y+6,4,2,navy,ice);
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var loc=p.vow&&p.vow.loc||position(v,p.x,p.y,cos(p.a)<0?-1:1,true),u=out(t/.65),open=ramp((t-.22)/.48);
    place(g,loc.x,loc.y,0,loc.k);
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
