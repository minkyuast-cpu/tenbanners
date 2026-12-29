// 포구가 열릴 때마다 빛을 모으고, 실제 발사 신호가 오면 포신이 뒤로 밀린다.
// 타격 횟수와 맞은 사람은 그림에서 추정하지 않는다. 도중에 채널링이 끊길 수도 있다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100d22',slate='#27203f',steel='#524d75',silver='#999fc8',white='#fffaff',
    brass='#b96130',gold='#ffb746',honey='#fff8a2';
var violet={shade:'#41146e',edge:'#7130c6',hot:'#d65fff',light:'#ffd3ff'},
    azure={shade:'#142987',edge:'#0961c2',hot:'#21ddff',light:'#c0fff9'};
// 직선 관통의 타격, 방어 약화와 동료에게 실제로 돌아간 게이지.
M.pierceBeat=function(c,ev,i,trace){
  var a=c.motionState,v=c.V,e=ev[i];
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid||e.sk!==c.e.sk)return;
  var b={at:v.gclk,index:e.i,pulse:e.t==='ultPulse',hits:[],blocks:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    // 전부 막아도 방어는 내려갈 수 있다. 같은 박자에 교체된 갑옷에는 자국을 남기지 않는다.
    if(e.last&&h.t==='buff'&&h.s==='def'){
      M.claspLoss(c,w,ev,i,trace);
      if(w.splinter&&w.splinter.a===a)a.plates.push(h.id);
    }
    if(w.u.veil||!(h.v>0))continue;
    if(h.t==='hit'&&h.by===a.id&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid)
       &&b.hits.indexOf(h.id)<0)b.hits.push(h.id);
    if(h.t==='shd'&&b.blocks.indexOf(h.id)<0)b.blocks.push(h.id);
  }
  return b;
};
M.bindPierce=function(c,key,read,big,times){
  var f=c.e.from||[c.ux,c.uy],tip=c.tiles[c.tiles.length-1]||f;
  var dx=tip[0]-f[0],dy=tip[1]-f[1],len=Math.hypot(dx,dy);
  return M.bindCast(c,key,read,{big:big,source:c.v,x:f[0]*16+8,y:f[1]*16+8,
    dx:Math.sign(dx),dy:Math.sign(dy),angle:len?Math.atan2(dy,dx):c.ang,
    len:len*16,times:times,taps:[],gifts:[],plates:[]});
};
function read(c,ev,i){
  var a=c.twinbore,v=c.V,e=ev[i],b=M.pierceBeat(c,ev,i,fracture);
  if(!b||!M.visibleCaster(v,a))return;
  if(e.last&&a.gifts.length)c.sfx('buff');
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(e.last)c.boom(a.big?'thunderBig':'thunder').shake(a.big?.44:.29).stop(a.big?.082:.057);
  else c.sfx(b.pulse?'hf_laser':'zap').shake(b.pulse?.07:.15);
  if(v.calmN)return;
  if(e.last){
    var h0=v.vu[b.hits[b.hits.length-1]];
    c.light(h0.x,h0.y,a.big?42:31,violet.hot,.74,.34);
    if(a.big)c.flash(azure.light,.072).wash(violet.shade,.085,.45);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shuri',big),{tier:big?5:4,own:1,guest:'shuri',
    motion:big?'두 포를 번갈아 쏘고 한 줄로 모으기':'포구를 활짝 열어 네 번 쏘기',
    cast:function(c){
      var times=M.beatTimes(c.S);
      D.WI_FXH.con(c);c.dim(c.e.dur+.42).castPose(violet.hot).sfx('swell');
      M.windup(c,'back',times[0],big?5:4);
      var a=M.bindPierce(c,'twinbore',read,big,times);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('boreRails',{a:a,dur:c.e.dur+1.48});
      c.fx('boreSalvo',{a:a,dur:c.e.dur+1.13});
      if(!c.calm)c.light(c.ux,c.uy,34,violet.hot,.44,times[0]);
    },cancel:M.cancelCast
  });
});
function spark(g,x,y,angle,z,c){
  place(g,x,y,angle,z);
  poly(g,c,[-14,0,-3,-2,0,-10,2,-2,14,0,2,2,0,10,-3,2]);
  poly(g,white,[-10,0,-1,-1,0,-7,1,-1,10,0,1,1,0,7,-1,1]);g.restore();
}
// 여섯 조각의 안쪽 꼭짓점이 같은 각도만큼 비켜나면서 포구가 열린다.
// 조리개의 외곽은 움직이지 않으므로 바깥 고정쇠와 빛을 따로 그린다.
function iris(g,c,k,small){
  g.save();g.scale(.71,1);
  oval(g,0,0,15,15,ink);oval(g,0,0,13.3,13.3,silver);oval(g,0,0,12.1,12.1,slate);
  oval(g,0,0,11.2,11.2,c.shade);
  var r=.8+7.25*k;
  oval(g,0,0,r+1.2,r+1.2,c.hot);
  oval(g,0,0,r*.86,r*.86,c.light);
  oval(g,0,0,r*.55,r*.55,white);
  for(var i=0;i<6;i++){
    var ang=.59*(1-k),x=r*cos(ang),y=r*sin(ang);
    var nx=r*cos(ang+pi/3),ny=r*sin(ang+pi/3);
    poly(g,ink,[12,0,10,6,6,10,nx,ny,x,y]);
    poly(g,i%2?steel:silver,[11.4,.4,9.8,5.7,5.9,9.3,nx+.7,ny,x+.7,y]);
    poly(g,c.light,[11.4,.3,9.6,6,x+.7,y]);
    poly(g,c.hot,[x,y,x+.9,y,nx+1,ny,nx,ny]);
    if(!small){
      poly(g,ink,[12.1,-3,14.5,-2,14.5,2,12,3]);
      poly(g,i%2?gold:c.hot,[12.7,-1.5,14,-1.7,14,1.8,12.7,1.5]);
    }
    g.rotate(pi/3);
  }
  g.restore();
}
// 뒤쪽의 축전지 세 칸은 포구가 열리는 순서로 켜진다. 반동은 포신에만 준다.
function barrel(g,c,charge,kick,small){
  poly(g,ink,[-43,-5,-38,-11,-28,-10,-25,-13,-11,-13,-8,-8,-1,-7,-1,8,-19,9,-25,14,-37,12,-43,5]);
  poly(g,steel,[-41,-4,-37,-9,-20,-8,-14,-4,-15,8,-25,12,-36,10,-40,5]);
  poly(g,silver,[-41,-4,-37,-9,-23,-8,-17,-4,-31,-5,-35,0,-40,2]);
  poly(g,slate,[-40,3,-31,-3,-18,-3,-19,8,-27,11,-36,9]);
  poly(g,brass,[-38,2,-35,-2,-30,9,-34,8]);
  poly(g,gold,[-38,2,-35,-2,-34,1,-36,5]);
  poly(g,ink,[-25,-12,-21,-15,-8,-13,-12,-4,-30,-4]);
  poly(g,c.edge,[-24,-11,-20,-13,-10,-12,-14,-6,-27,-6]);
  poly(g,c.light,[-24,-11,-20,-13,-10,-12,-18,-10]);
  for(var i=0;i<3;i++){
    var x=-32+i*4.3;
    poly(g,charge>(i+.4)/3?c.hot:steel,[x,-1,x+3,-2,x+5,5,x+2,6]);
    if(!small&&charge>(i+.4)/3)poly(g,white,[x+.6,-.5,x+2,-1,x+3.6,3]);
  }
  g.save();g.translate(-7*kick,0);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-20,0,-23,6,-18,12,-9,15,0,15,4,0]);
    poly(g,s<0?silver:steel,[-19,0,-20,6,-17,11,-8,13,0,13,0,0]);
    poly(g,slate,[-19,0,-20,5,-11,11,-7,10,-4,1]);
    poly(g,c.hot,[-18,3,-11,4,-8,9,-13,7]);
    poly(g,s<0?white:c.edge,[-16,12,-11,10,-3,12,0,14,-9,14]);
    if(!small){
      // 위아래 덮개는 포구가 열릴 때마다 뒤로 밀려 올라간다.
      place(g,-11,11,-.37*charge,1);
      poly(g,ink,[-17,-2,-11,3,0,4,4,-1,-6,-4]);
      poly(g,c.edge,[-14,-2,-10,2,0,3,2,-1,-6,-3]);
      poly(g,c.light,[-14,-2,-11,1,-2,1,0,3,-10,2]);g.restore();
    }
    g.restore();
  }
  iris(g,c,charge,small);
  g.restore();
}
// 빛이 축에 들어온 뒤에는 처음 겨눈 줄만 따라간다. 모서리에서는 두 포구도 안으로 물린다.
function bolt(g,x,y,len,c,z,tail,small){
  var d=Math.max(x+1,Math.min(len,26)),w=z*4.6;
  poly(g,c.shade,[x,y-w,d,-w-2,len,-w,len+6,0,len,w,d,w+2,x,y+w]);
  poly(g,c.hot,[x,y-w*.76,d,-w,len,-w*.71,len+4,0,len,w*.7,d,w,x,y+w*.75]);
  poly(g,c.light,[x,y-w*.4,d,-w*.68,len,-w*.39,len+2,0,len,w*.31,d,w*.4,x,y+w*.32]);
  poly(g,white,[x,y,d,-w*.36,len,0,d,w*.23]);
  // 꺾이는 곳에 있는 작은 거울이 위아래 포구에서 날아온 빛을 앞으로 돌린다.
  if(!small&&d<len-8){
    place(g,d,0,0,.56+z*.23);
    poly(g,ink,[-4,-13,3,-9,5,0,3,9,-4,13,-7,0]);
    poly(g,c.hot,[-3,-11,2,-8,4,0,2,8,-3,11,-5,0]);
    poly(g,c.light,[-3,-11,1,-7,-1,0,2,7,-3,11,-4,0]);
    poly(g,white,[-6,0,0,-6,7,0,0,6]);g.restore();
    for(var j=-1;j<=1;j+=2){
      var u=(tail+.31*j+1)%1,m=d+u*(len-d-5);
      stroke(g,d,j*w,len,j*2,j*(12-8*u),2.3*z,c.edge,c.hot);
      place(g,m,j*w,0,z);g.scale(1,j);
      poly(g,c.hot,[-10,4,-4,4,7,1,0,7,-15,7]);
      poly(g,white,[-10,4,-4,4,7,1,-1,5]);g.restore();
    }
  }
}
function cannon(g,a,side,still,small,t,d){
  var n=a.taps.length,b=a.taps[n-1],T=a.times,last=n===T.length;
  var c=a.big&&side===1?azure:violet;
  var active=!a.big||last||side===(n%2?-1:1);
  var next=!a.big||n===T.length-1||side===(n%2?1:-1);
  var step=n===0?0:T[n-1],q=last?1:sat((t-step)/(T[n]-step));
  var age=b?t-(b.at-a.at):0,burst=still||!b||!active?0:1-ramp(age/(last?.51:a.big?.186:.26));
  var recoil=burst*(.56+.44*out(age/.051));
  var wind=still?.87:last?burst:Math.max(next?out(q*.96):.16,burst);
  var fade=still?0:ramp((d-.34)/.48);
  if(fade===1)return;
  var open=still?1:out((t+.054)/T[0]),lock=still||!a.big?0:ramp((t-T[6])/(T[8]-T[6]));
  var z=(a.big?.81:.85)*(small?.9:1)*(.73+.27*open)*(1-.48*fade);
  var x=Math.min(a.len*.36,7+6*open+2*wind)-6*recoil;
  var y=side*((a.big?19:15)+10*(1-open)+5*recoil-5*lock+fade*10);
  var tilt=-side*(.15+.18*wind+.17*lock+.13*recoil);
  g.save();g.globalAlpha*=1-fade;
  place(g,x,y,tilt,z);
  barrel(g,c,wind,recoil,small);
  g.restore();
  var mx=x-7*z*recoil*cos(tilt),my=y-7*z*recoil*sin(tilt);
  if(burst>.02){
    g.save();g.globalAlpha*=Math.min(1,2.4*burst);
    bolt(g,mx,my,a.len,c,(last?1.53:b.pulse?.72:.96)*(.37+.63*burst),age*4,small);
    spark(g,mx,my,tilt,(last?1.64:1.03)*burst,c.light);
    if(!small){
      for(var j=-1;j<=1;j+=2)
        stroke(g,mx,my,mx+10,my+j*(12+11*recoil),-7*j,5*burst,c.hot,white);
    }
    g.restore();
  }else if(!still&&wind>.02){
    // 모이는 빛은 포구에만 머문다. 타격 전에는 빛줄기를 쏘지 않는다.
    for(var i=0;i<(small?2:5);i++){
      var f=(t*3+i*.28)%1,r=(1-f)*14+7;
      var p=t*6+i*2*pi/5;
      spark(g,mx+r*cos(p),my+r*sin(p),p,.39*sin(f*pi)*wind,c.hot);
    }
  }
  g.restore();
}
// 마지막 한 줄이 꺼질 때는 갈라진 금속과 빛의 파편이 따로 떨어진다.
function discharge(g,a,d,small){
  if(d>.94)return;
  var k=out(d/.45),n=small?7:19;
  for(var i=0;i<n;i++){
    var f=sat(d/(.54+i%4*.121));if(f===1)continue;
    var q=out(f),s=i%2?1:-1,c=a.big&&s>0?azure:violet;
    var h=(a.big?32:21)*(.43+.57*Math.abs(sin(i*2.8)))*q;
    place(g,9+(a.len-9)*(i+.5)/n+s*q*6,s*(4+h),-a.angle,1);
    place(g,0,27*f*f,i*.83+s*f*5,1-f*f);
    poly(g,ink,[-5,-2,4,-3,6,1,0,3,-6,1]);
    poly(g,i%3?c.hot:silver,[-4,-1,3,-2,5,1,0,2]);
    poly(g,white,[-4,-1,3,-2,1,0]);g.restore();g.restore();
  }
  if(k>=1)return;
  for(s=-1;s<=1;s+=2){
    c=a.big&&s>0?azure:violet;
    stroke(g,8,0,a.len,0,s*k*(a.big?56:32),11*(1-k),c.edge,c.light);
  }
  spark(g,a.len,0,.14,(a.big?2.2:1.5)*(1-k),honey);
}
function contact(g,a,b,v){
  var q=sat((v.gclk-b.at)/(b===a.end?.32:.17));
  if(q>=1)return;
  var c=!a.big||a.taps.length%2?violet:azure;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    var s=i%2?1:-1;
    place(g,w.x*16+8,w.y*16+5,a.angle,1-q);
    g.scale(1,s);
    poly(g,c.hot,[-8,-9,0,-1,-1,-5,7,10,0,3,1,7]);
    poly(g,white,[-8,-9,2,1,7,10,-2,0]);
    spark(g,4,6,.39,b.pulse?.52:.77,c.light);
    g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    w=v.vu[b.blocks[i]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+5,a.angle,1-q);
    stroke(g,1,-11,1,11,13,5,brass,honey);spark(g,-5,0,.44,.55,gold);g.restore();
  }
}
// 충전 표시는 실제로 찬 양에 맞춰 켠다. 이미 가득 찬 사람은 불이 들어오지 않는다.
function cell(g,n,big){
  poly(g,ink,[-6,-7,-3,-7,-3,-10,3,-10,3,-7,6,-7,6,8,-6,8]);
  poly(g,silver,[-5,-6,-2,-6,-2,-8,2,-8,2,-6,5,-6,5,7,-5,7]);
  poly(g,slate,[-4,-5,4,-5,4,6,-4,6]);
  for(var i=0;i<3;i++){
    g.fillStyle=i*10<n?(big?azure.hot:violet.hot):steel;g.fillRect(-3,2-i*3.3,6,2.6);
  }
}
function energy(g,a,v,d){
  for(var i=0;i<a.gifts.length;i++){
    var h=a.gifts[i],w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var q=out(d/.59);
    place(g,w.x*16+8+(w.u.face<0?9:-9),w.y*16+11-12*q,0,.86);
    g.globalAlpha*=1-ramp((d-.39)/.38);
    cell(g,h.n,a.big);g.restore();
  }
}
X.kind('boreSalvo',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.len)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  if(d>=.96)return;
  place(g,a.x,a.y-3,a.angle,1);
  if(still)g.globalAlpha*=1-ramp((d-.17)/.39);
  var side=a.dx<0&&!a.big?1:-1;
  cannon(g,a,side,still,small,t,d);
  if(a.big)cannon(g,a,1,still,small,t,d);
  if(!still&&a.end)discharge(g,a,d,small);
  g.restore();
  if(!still&&a.taps.length)contact(g,a,a.taps[a.taps.length-1],v);
  if(a.end&&d<.78)energy(g,a,v,still?.28:d);
}});
// 불길은 마지막 칸까지만 달린다. 닫히던 양쪽 판은 한 번에 한 칸씩 차갑게 식는다.
X.kind('boreRails',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1];if(!b||!M.visibleCaster(v,a)||!a.len||v.calmN)return;
  var age=v.gclk-b.at,d=a.end?age:-1,small=M.compactCast(v);
  var k=1-ramp(age/(a.end?.63:.31)),fade=1-ramp((d-.48)/.83);
  if(!fade)return;
  place(g,a.x,a.y+5,a.angle,1);g.globalAlpha*=fade;
  var n=Math.round(a.len/16);
  for(var s=-1;s<=1;s+=2){
    var c=s>0&&a.big?azure:violet;
    g.save();g.scale(1,s);
    stroke(g,2,0,a.len+5,0,9,8,ink,c.shade);
    stroke(g,2,10,a.len+5,10,6,3,slate,c.hot);
    stroke(g,6,0,a.len,0,3,1.5+3*k,c.edge,c.light);
    for(var i=0;i<n;i++){
      var q=1-ramp((d-.21-(n-i)*.088)/.34);
      place(g,13+i*16,6+q*(3+k*5),.09*(i%2?-1:1),.85);
      poly(g,ink,[-7,-4,8,-4,8,2,4,7,-7,5,-9,1]);
      poly(g,steel,[-6,-3,7,-3,7,2,3,6,-6,4,-8,1]);
      poly(g,q>.3?c.edge:slate,[-6,-3,7,-3,5,2,-6,2]);
      poly(g,ink,[-5,3,-2,3,0,6,-3,5,0,3,3,3,4,6,1,6]);
      if(!small&&q){
        g.globalAlpha*=q;
        poly(g,k>.44?white:c.hot,[-5,-2,5,-2,3,0,-5,0]);
        if(a.end&&k>.04){
          var h=k*(7+(i%3)*4);
          poly(g,c.hot,[-7,6,-2,6,3,6+h,-1,6+h]);
          poly(g,c.light,[-5,6,-3,6,1,5+h]);
        }
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 쇠판이 갈라진 틈은 약화가 풀리면 사라진다. 타격을 받으면 틈 양옆의 조각이 서로 다르게 튄다.
function fracture(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still||w.t>=1?0:sin(pi*w.t)*(step===1?1:-1);
  var hit=still||!w.hit?0:sin(pi*sat(w.hit.t)),turn=still||!w.lunge?0:sin(pi*sat(w.lunge.t));
  place(g,-1+1.35*turn,-3.1+.34*walk,.16*walk-.31*turn,.79);
  for(var s=-1;s<=1;s+=2){
    var c=a.big&&s<0?azure:violet;
    place(g,s*(1+1.9*hit),s*(.76*walk+1.1*hit),s*(hit*.48+.12*walk),1);
    g.scale(s,1);
    poly(g,ink,[0,-5,6,-4,7,2,3,6,0,5,2,1,-1,0]);
    poly(g,c.hot,[1,-4,5,-3,6,2,3,5,2,5,3,1,0,0]);
    poly(g,steel,[2,-2,5,-2,4,2,2,0]);
    poly(g,c.light,[1,-4,5,-3,6,2,4,-1,1,-2]);g.restore();
  }
  poly(g,hit>.35?honey:white,[1,-5,-2,1,0,1,-1,6,2,-1,0,-1]);
  if(hit>.1)spark(g,0,0,.34,.44*hit,gold);
  g.restore();
}
M.solo.shuri={floor:0,delay:.19,span:.8,
  scene:function(g,p){
    var a=p.twinbore,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil||!a.len)return;
    // 준비 중에는 포신 뒤쪽의 냉각 날개만 펴 둔다.
    place(g,a.x,a.y-3,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var c=a.big&&s>0?azure:violet;
      stroke(g,-17,0,7,s*11,-s*(24+14*p.pulse),4+4*p.pulse,c.edge,c.light);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.twinbore;
    if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    // 자투리 판이 적의 갑옷에서 차례로 떨어진다. 이미 벗은 판에서는 더 나오지 않는다.
    for(var j=0;j<a.plates.length;j++){
      var target=v.vu[a.plates[j]],r=target&&M.worn(v,target,'splinter');
      if(!r||r.a!==a)continue;
      var u=sat((t-.06*j)/.65),fall=u*u;
      if(u<=0||u>=1)continue;
      var lift=sin(pi*u),sign=j%2?1:-1;
      place(g,target.x*16+8+sign*(6+7*u),target.y*16+9-11*lift+fall*20,u*5*sign,.82*(1-fall));
      poly(g,ink,[-5,-3,1,-7,6,-2,3,5,-5,2]);
      poly(g,sign>0?azure.hot:violet.hot,[-4,-2,1,-6,5,-1,2,4,-4,1]);
      poly(g,white,[-4,-2,1,-6,5,-1,1,-3]);g.restore();
    }
    // 남은 전기는 실제로 게이지가 오른 동료에게 돌아간다. 받은 사람이 걷는 동안에는 도착점도 함께 간다.
    var q=ramp(t),h=sin(pi*q);
    for(var i=0;i<a.gifts.length;i++){
      var b=a.gifts[i],w=v.vu[b.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var s=i%2?1:-1,c=s>0?azure:violet;
      var x=a.x+a.dx*a.len,y=a.y+a.dy*a.len,tx=w.x*16+8+(w.u.face<0?9:-9),ty=w.y*16;
      var xx=x+(tx-x)*q,yy=y+(ty-y)*q+s*h*33;
      place(g,xx,yy,0,.61+.4*h);g.globalAlpha*=1-ramp((t-.83)/.17);
      stroke(g,(x-tx)*.36*h,(y-ty)*.37*h,0,0,-s*h*22,6,c.edge,c.light);
      cell(g,b.n,true);spark(g,-4,-5,.4,h*.74,c.light);g.restore();
    }
  }
};
})(DS);
