// 약 상자를 펴면 두 칸에서 약병이 솟는다. 각성하면 여닫는 문짝이 동료의 손방패가 된다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#21172f',wine='#572434',hide='#a33d27',tan='#ee7541',copper='#c67a38',gold='#ffbf46',sun='#fff38f',
    navy='#14255c',blue='#334e98',sky='#70d1ff',pine='#0b494e',jade='#078c85',leaf='#25dfa6',mint='#afffd0',milk='#fffeed';
function care(c,events,i){
  var a=c.foldcase,v=c.V;
  M.careBeat(c,events,i,a.big&&guard);
  var w=M.visibleCaster(v,a);if(!w)return;
  if(a.beats.length===1)c.sfx(a.big?'shieldUp':'open');
  else if(!a.end)c.sfx('coinLand');
  else{
    c.boom('heal');
    if(!v.calmN){
      c.shake(a.big?.2:.12).flash(sun,a.big?.09:.06);
      if(a.big)c.wash(blue,.1,.7);
    }
  }
  if(!v.calmN)c.light(w.x,w.y,a.end?44:34,a.end?sun:sky,a.end?.8:.44,.37);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('doraeng',big),{guest:'doraeng',own:1,tier:big?5:4,
    motion:big?'별빛 문을 열고 양쪽 문짝을 접어 방패로 쓰기':'약 상자를 열어 두 번 약병 던지기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(sky);
      var v=c.V,x=c.ux*16+8-v.cam.x-v.W/v.k/2,s=c.u.face<0?-1:1;
      // 걷는 동안 시전자가 화면 가운데를 넘어가도 상자는 같은 쪽에서 따라온다.
      var a=M.bindCast(c,'foldcase',care,{big:big,s:s,source:c.v,beats:[],party:[],
        side:Math.abs(x)<6?s:x<0?1:-1,up:c.uy*16+8-v.cam.y>v.H/v.k/2});
      c.fx('foldcase',{a:a,L:0,dur:c.e.dur+.83});
      c.fx('foldcase',{a:a,dur:c.e.dur+.83});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gem(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-9,2,-3,7,0,2,2,0,9,-2,2,-7,0,-2,-3]);
  poly(g,milk,[0,-5,2,0,0,4,-2,0]);g.restore();
}
// 문짝과 방패의 모서리에 같은 놋쇠 띠를 두른다. 보호량이 줄면 바깥 판부터 경첩 안쪽으로 접힌다.
function wing(g,k,small){
  if(!k)return;
  g.save();g.scale(k,1);
  poly(g,ink,[0,-17,11,-21,17,-17,17,7,13,13,0,20]);
  poly(g,gold,[1,-16,11,-19,15,-16,15,7,12,12,1,18]);
  poly(g,pine,[2,-13,11,-16,13,-14,13,6,10,10,2,14]);
  poly(g,jade,[3,-12,12,-14,12,3,3,9]);
  poly(g,leaf,[3,-11,10,-13,3,2]);
  poly(g,mint,[2,-14,12,-16,4,-12]);
  if(!small){
    for(var j=-9;j<=1;j+=5){
      poly(g,pine,[3,j,13,j-3,13,j-1,3,j+2]);
      poly(g,leaf,[3,j+2,13,j-1,13,j,3,j+3]);
    }
    box(g,13,-15,2,9,sun);box(g,13,4,2,3,copper);
  }
  poly(g,sun,[0,14,11,8,12,10,0,17]);
  g.restore();
}
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,still=v.calmN,h=M.wrist(r,name,still?'':pose),k=sat(r.shd.p/r.full);
  var stride=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var push=still||!w.lunge?0:sin(pi*w.lunge.t),hit=still||r.block==null?0:1-ramp((v.gclk-r.block)/.3);
  var opening=still?1:out((v.gclk-a.at+.04)/.2);
  place(g,h.x+2.5+2*push-hit,h.y+1.1*stride,h.angle-.15+.33*stride-.62*push+.41*hit,h.z*(.23+.07*push+.13*hit));
  g.globalAlpha*=ramp(r.shd.t*4);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,-s*.23*hit,1);g.scale(s,1);
    wing(g,(.15+.85*sat(k*2-(s<0?1:0)))*opening,true);g.restore();
  }
  box(g,-3,-16,6,35,ink);box(g,-2,-15,4,32,gold);
  if(hit)stroke(g,12,-25,15,21,-14,9*hit,leaf,milk);
  gem(g,0,-2,1+hit,hit?milk:sky);g.restore();
}
function bottle(g,blueDose){
  poly(g,ink,[-3,-12,3,-12,3,-6,7,-3,7,6,4,9,-4,9,-7,6,-7,-3,-3,-6]);
  box(g,-3,-11,6,3,copper);box(g,-3,-11,4,1,sun);
  box(g,-4,-8,8,2,gold);box(g,-2,-6,4,4,mint);
  poly(g,milk,[-2,-5,2,-5,6,-2,6,5,3,7,-3,7,-6,5,-6,-2]);
  poly(g,blueDose?blue:jade,[-5,-1,5,-1,5,4,2,6,-3,6,-5,4]);
  box(g,-5,-1,10,3,blueDose?sky:leaf);box(g,-4,-3,2,5,milk);
}
// 가죽 칸을 열고 한 병씩 위로 밀어 올린다. 첫 병이 기울어 돌아오면 옆 칸을 연다.
function casework(g,t,n,q,age,small){
  var lift=out(t/.23)*(1-ramp((age-.22)/.28)),i;
  box(g,-25,-6-15*lift,50,14+15*lift,ink);
  box(g,-23,-4-15*lift,46,12+15*lift,tan);
  box(g,-21,-2-15*lift,42,10+15*lift,wine);
  for(i=-1;i<=1;i+=2){
    var fire=i===(n===1?-1:1)?q:0;
    place(g,11*i,-lift*(8+10*fire),i*(.14+.42*fire),1+.2*fire);
    bottle(g,i>0);g.restore();
  }
  box(g,-28,0,56,19,ink);box(g,-26,2,52,15,wine);box(g,-25,3,50,10,hide);
  box(g,-26,2,52,3,tan);
  for(i=-1;i<=1;i+=2){
    box(g,19*i-4,0,8,18,ink);box(g,19*i-3,1,6,15,copper);
    box(g,19*i-3,2,6,8,gold);box(g,19*i-2,3,4,2,sun);
    if(!small)for(var j=0;j<4;j++)box(g,(6+3*j)*i-1,11,2,1,tan);
  }
  place(g,0,7,-.15*q,1);
  poly(g,ink,[-9,-6,9,-6,9,5,3,10,-3,10,-9,5]);
  box(g,-7,-4,14,9,copper);box(g,-6,-4,12,6,gold);
  gem(g,0,0,.9,sun);g.restore();
}
// 문이 열리면 문 안의 약병이 차례로 떠오른다. 문턱의 세 칸에는 실제 회복 박자마다 불이 켜진다.
function cabinet(g,t,n,q,age,small){
  var spread=ramp((t-.03)/.31)*(1-ramp((age-.23)/.29)),i;
  box(g,-19,-24,38,50,ink);box(g,-17,-23,34,46,copper);
  box(g,-15,-22,30,44,navy);
  poly(g,blue,[-15,0,9,-22,15,-22,15,-11,-15,17]);
  poly(g,sky,[-15,5,15,-21,15,-19,-15,8]);
  poly(g,ink,[-22,-19,-22,-24,-12,-26,-4,-31,4,-31,12,-26,22,-24,22,-19]);
  poly(g,gold,[-20,-21,-20,-23,-10,-25,-3,-29,3,-29,10,-25,20,-23,20,-21]);
  box(g,-20,20,40,4,gold);box(g,-19,20,38,2,sun);
  if(!small)for(i=0;i<5;i++)gem(g,(i%2?-1:1)*10,i*7-14,.26+.1*sin(t*10+i),sky);
  if(spread){
    place(g,0,2-6*q,.24*q*(n===2?-1:1),.94+.34*q);
    bottle(g,n===2);g.restore();
    if(n===3)gem(g,5,-4,1.25*q,sun);
  }
  for(i=-1;i<=1;i+=2){
    place(g,16*i,0,0,1);g.scale(i,1);
    // 문 두 짝은 경첩을 중심으로 돌아간다. 모서리만 보이는 순간에도 경첩은 남는다.
    var turn=spread*2-1;
    g.save();g.scale(turn<0?-1:1,1);wing(g,Math.abs(turn),small);g.restore();
    for(var j=-1;j<=1;j+=2){
      box(g,-3,12*j-5,6,10,ink);box(g,-2,12*j-4,4,8,copper);
      box(g,-2,12*j-3,4,4,gold);box(g,-1,12*j-3,2,3,sun);
    }
    g.restore();
  }
  for(i=0;i<3;i++){
    box(g,-10+7*i,20,6,5,ink);box(g,-9+7*i,21,4,3,i<n?mint:pine);
  }
  gem(g,0,-24,1+.3*q,sun);
}
function seen(v,id){
  var w=v.vu[id];if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 회복 수치와 부대가 보이게 약 상자를 바깥쪽에 띄운다. 위가 좁으면 아래로 내린다.
function stand(v,w,a){
  var W=v.W/v.k,H=v.H/v.k,x=w.x*16+8,y=w.y*16+8;
  var z=Math.min(a.big?1:.95,W/165,H/109),s=a.side;
  return {s:s,z:z,x:Math.max(v.cam.x+36*z,Math.min(v.cam.x+W-36*z,x+s*61*z)),
    y:Math.max(v.cam.y+41*z,Math.min(v.cam.y+H-29*z,y+(a.up?-37:37)*z))};
}
// 체력이 오른 사람에게만 약병과 두 줄기 약빛을 보낸다. 정화와 행동 회복은 서로 다른 사건이다.
function send(g,v,r,b,n,u,small){
  var arch=sin(pi*u),f=ramp(u*1.23),i,w,x,y,s;
  var count=0;
  for(i=0;i<b.heal.length&&count<(small?5:10);i++){
    var h=b.heal[i];w=seen(v,h.id);if(!w)continue;
    count++;x=w.x*16+8;y=w.y*16+12;
    var z=.58+.48*sat(h.n/(w.u.mhp*.27));
    if(!small&&f<1){
      var dx=x-r.x,dy=y-r.y,bow=dy<0?16:-16;
      var ax=r.x+dx*f,ay=r.y+dy*f+bow*4*f*(1-f);
      stroke(g,r.x,r.y,ax,ay,-r.s*bow*f*f*2,z*5*arch,n===2?blue:jade,mint);
      place(g,ax,ay,r.s*(.6-2.3*f),.82*z*sin(pi*f));bottle(g,n===2);g.restore();
    }
    for(s=-1;s<=1;s+=2)stroke(g,x,y,x+s*(8+8*arch),y-20*u,15*s,8*arch*z,jade,mint);
  }
  for(i=0;i<b.clean.length&&i<10;i++){
    w=seen(v,b.clean[i]);if(!w)continue;
    x=w.x*16+8;y=w.y*16+8;
    for(s=-1;s<=1;s+=2)stroke(g,x+4*s,y,x+s*19*u,y-23*u,8*s,5*arch,tan,milk);
  }
  for(i=0;i<b.gauge.length&&i<10;i++){
    w=seen(v,b.gauge[i]);if(!w)continue;
    x=w.x*16+8;y=w.y*16+22-6*arch;
    stroke(g,x-12,y,x+12,y,8,6*arch,gold,sun);
  }
}
X.kind('foldcase',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),n=a.beats.length,b=a.beats[n-1];
  if(!w||!b||!v.onScreen(w.x,w.y))return;
  var r=stand(v,w,a),small=M.compactCast(v),still=v.calmN;
  var t=still?.45:v.gclk-a.at,d=still?.14:v.gclk-b.at,age=a.end?d:0;
  var fade=ramp((age-.4)/.31),u=sat(d/(a.end?.52:a.big?.31:.5)),q=sin(pi*u);
  if(fade>=1)return;
  if(!p.L){
    if(!small){
      place(g,r.x,r.y,0,r.z*(1-fade));g.globalAlpha*=.45;
      oval(g,0,a.big?25:21,a.big?27:30,5,ink);g.restore();
    }
    if(u<1)send(g,v,r,b,n,u,small);
    return;
  }
  var z=r.z*(.48+.52*out(t/.17))*(1-.7*fade);
  place(g,r.x,r.y-2*q+7*fade,a.big?0:.07*r.s*(1-n)*q,z);g.globalAlpha*=1-fade;
  if(a.big)cabinet(g,t,n,q,age,small);
  else casework(g,t,n,q,age,small);
  g.restore();
}});
M.solo.doraeng={floor:1,delay:.035,span:.81,
  scene:function(g,p){
    var a=p.foldcase;
    if(!a||a.cut||a.end||p.h>=1||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var q=sin(pi*p.h);
    for(var i=-1;i<=1;i+=2)gem(g,p.x+i*(9+7*q),p.y+1-12*p.h,.58*q,sun);
  },
  draw:function(g,p,t,v){
    var a=p.foldcase;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<10;i++){
      var w=seen(v,a.party[i]),r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var u=sat(t*1.14-.018*i),lift=sin(pi*u),k=sat(r.shd.p/r.full);
      var x=w.x*16+8,y=w.y*16+12;
      for(var s=-1;s<=1;s+=2){
        place(g,x+s*(3+7*lift),y-9*lift,s*(.35-.68*lift),lift*(.32+.23*k));
        g.scale(s,1);wing(g,k,false);gem(g,13*k,-17,.6,sun);g.restore();
      }
    }
  }
};
})(DS);
