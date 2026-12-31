// 장금. 첫술과 두 번째 술, 차례로 열리는 다섯 칸 찬합과 후식 홍시.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,stroke=P.stroke,place=P.place,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,stamp=P.stamps(true);
var ink='#24162b',wine='#761733',red='#c62f30',orange='#ff762c',pink='#ff89a0';
var gold='#ffbc39',brass='#ad5722',ivory='#fff4b6',white='#fffff5',ice='#bdefff';
var pine='#124b58',jade='#11a584',mint='#9dffd5',green='#82cf34',blue='#3666c4';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 체력과 최대 체력이 함께 차도 한 사람에겐 그릇 하나. 한 박자 안의 회복량을 합친다.
function read(c,evs,i){
  var a=c.meal;
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var heal=e.t==='heal'&&e.v>0&&!e.drain;
    var def=e.t==='buff'&&e.s==='def'&&e.p>0;
    if(!heal&&!def&&e.t!=='cleanse')continue;
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.dead||w.u.veil||w.u.side!==a.side)continue;
    var b=a.served[e.id]||(a.served[e.id]={n:0,hp:0});
    if(heal){
      if(b.n!==a.n){b.n=a.n;b.hp=0;b.at=a.mark;b.slot=a.port++;}
      b.hp+=e.v;
    }else if(def)b.guard=w.u.buffs.def;
    else b.clean=a.mark;
  }
}
function course(c,last){
  var a=c.meal;
  a.mark=c.V.gclk;a.n++;a.fin=last;a.port=0;
  c.sfx(last?'heal':a.n===1?'ready':'coinTick').light(c.ux,c.uy,last?34:24,last?gold:mint,last?.53:.39,.28);
}
// 도감에선 머리 위, 키 큰 전장에선 이름표와 회복 숫자를 피해 발아래에 상을 놓는다.
function seat(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  var low=t+h-y>115,z=Math.min(low?1.18:.91,w/140),gap=65*z;
  return {x:Math.max(l+gap,Math.min(l+w-gap,x)),y:low?y+62*z:Math.max(t+34*z,y-70*z),s:s,z:z};
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('janggeum',big),{tier:big?5:4,guest:'janggeum',own:1,
    motion:big?'다섯 칸 찬합이 열리고 홍시가 놓인다':'밥그릇 뚜껑이 열리고 금수저가 밥을 뜬다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(.28).castPose(big?gold:mint);
      var v=c.V,dur=c.S.beats[0]+1.38;
      var a=c.meal={big:big,side:c.u.side,n:0,at:v.gclk,mark:v.gclk,fin:false,cancel:false,
        served:Object.create(null),cast:c.v&&c.v.cast,loc:seat(v,c.ux*16+8,c.uy*16+8,c.u.face<0?-1:1)};
      if(v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.mealAt=a.loc;p.mealSim=v.sim;break;}
      }
      if(c.on)c.fx('royalMeal',{a:a,dur:dur});
      c.fx('warmRice',{a:a,dur:dur});
    },
    pulse:function(c){course(c,false);},beat:function(c,i,last){course(c,last);},
    cancel:function(c){c.meal.cancel=true;M.cancelPose(c,c.meal);}
  });
});
function plum(g,x,y,r,c){
  for(var i=0;i<5;i++){
    var z=.4*pi*i;
    oval(g,x+sin(z)*r*.63,y-cos(z)*r*.63,.44*r,.44*r,c);
  }
  oval(g,x,y,r*.34,r*.34,gold);
}
function persimmon(g,x,y,r){
  place(g,x,y,0,r);
  oval(g,0,0,1,.84,wine);oval(g,0,-.09,.96,.78,red);
  oval(g,-.09,-.19,.82,.67,orange);oval(g,-.55,-.3,.16,.11,ivory);
  poly(g,pine,[-.86,-.79,-.27,-.82,.04,-1.05,.21,-.78,.9,-.66,.31,-.54,-.08,-.31,-.26,-.62]);
  poly(g,green,[-.7,-.77,-.04,-.74,-.13,-.47]);box(g,-.09,-1.28,.18,.58,brass);g.restore();
}
function steam(g,x,y,t,k){
  var w=3*sin(6*t+k),h=17+4*sin(4*t+k);
  stroke(g,x,y,x+w,y-h*.56,5,2.5,ice,white);
  stroke(g,x+w,y-h*.56,x-w,y-h,-4,1.8,ivory,white);
}
// 푸른 백자에 고봉밥. 뚜껑이 비켜서면 두 번째 박자에 금수저가 한술 떠오른다.
function rice(g,small){
  oval(g,0,23,19,3,ink);
  box(g,-10,16,20,7,ink);box(g,-8,16,16,5,blue);box(g,-8,20,16,1,ice);
  poly(g,ink,[-24,0,24,0,20,12,12,19,-12,19,-20,12]);
  poly(g,ice,[-22,0,22,0,18,11,10,17,-10,17,-18,11]);
  poly(g,white,[-21,1,15,1,10,12,-12,15,-17,11]);
  for(var s=-1;s<=1;s+=2)stroke(g,s*5,15,s*18,7,4*s,4,blue,ice);
  plum(g,0,12,4.7,blue);
  oval(g,0,0,24,8,ink);oval(g,0,-1,22.8,7.5,gold);oval(g,0,-1,21,6,blue);
  oval(g,0,-4,19.6,8.6,ice);oval(g,-1,-6,18,9,white);
  for(var j=0;j<7;j++)oval(g,(j-3)*4,-11-(3-Math.abs(j))*1.4,3.5,2.6,white);
  if(!small)for(j=0;j<11;j++)oval(g,13*cos(j*2.4),-7+sin(j*4)*4,1.3,.75,j%2?ice:ivory);
  stroke(g,-1,-5,9,-11,-3,5,pine,green);plum(g,-4,-7,3.7,red);
}
function bowl(g,t,d,fin,calm,small){
  var u=calm?1:out(t/.45),lift=fin?(calm?1:ramp(d/.35)):0;
  stamp(g,small?'plain':'rice',-25,-20,50,47,rice,small);
  if(!small)steam(g,1,-15,t,0);
  place(g,-13*u,-4-18*u-lift,-.45*u-.34*lift,1-.39*u);
  oval(g,0,-3,24,8,ink);oval(g,0,-4,23,7,blue);oval(g,0,-6,21,6,ice);
  oval(g,0,-7,19,4,white);oval(g,0,-10,6,4,ink);oval(g,0,-11,5,3,gold);
  g.restore();
  place(g,11+12*lift,-3-17*lift,-.99+.55*lift,1+.26*lift);
  box(g,0,-2,21,4,ink);box(g,0,-1.3,20,2.6,gold);box(g,2,-1,17,.85,ivory);
  oval(g,0,0,8,5,ink);oval(g,0,-.6,7,4,gold);oval(g,0,-.9,5,2.6,brass);
  if(fin){oval(g,0,-2,6,4,white);oval(g,-2,-3,1.8,1.4,red);}
  g.restore();
}
// 다섯 가지 반찬을 서로 다른 모양으로 담는다.
function dish(g,i){
  oval(g,0,0,8.3,7.4,ink);oval(g,0,-.6,7.6,6.9,ivory);oval(g,0,-.6,6.5,5.8,brass);
  if(i===0){
    oval(g,0,-1,6,5.5,white);plum(g,0,-1,3.6,red);
  }else if(i===1){
    for(var j=-1;j<=1;j++)stroke(g,-4,j*3+1,5,j*3-3,j,4,j?green:jade,mint);
  }else if(i===2){
    for(j=-1;j<=1;j++){box(g,j*3-1.5,-5-j,3,9,red);box(g,j*3-1,-4-j,1.8,6,orange);}
  }else if(i===3){
    for(j=0;j<3;j++){
      var x=sin(j*2.1)*3.7,y=-1-cos(j*2.1)*3;
      oval(g,x,y,3,3,white);oval(g,x,y,1.9,2,gold);
    }
  }else plum(g,0,-1,5.7,pink);
}
// 옻칠 소반의 굽과 금테. 상판과 작은 반찬은 모양이 같아 한 번만 그린다.
function table(g){
  oval(g,0,27,46,5,ink);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[30,13,42,12,46,26,39,30,36,22,29,22]);
    poly(g,brass,[33,15,40,15,44,25,40,27,38,20]);g.restore();
  }
  oval(g,0,5,61,21,ink);oval(g,0,4,60,20,wine);
  oval(g,0,1,61,21,ink);oval(g,0,0,60,21,gold);
  oval(g,0,0,58,20,brass);oval(g,0,0,56,19,'#502029');
  oval(g,0,-1,53,17,'#983832');
  stroke(g,-46,13,46,13,15,1.5,orange,ivory);
}
function side(g,i,x,y,z){
  place(g,x,y,0,z);g.scale(1,.78);stamp(g,i,-9,-9,18,18,dish,i);g.restore();
}
function cover(g){
  oval(g,0,1,11,8,ink);oval(g,0,0,10,7.5,gold);
  oval(g,0,0,9,6.5,red);plum(g,0,0,5,ivory);
}
// 두 번째 술에 앞줄 두 접시가 더 올라온다.
function first(g,a,t,d,calm,small){
  for(var i=0;i<6;i++){
    var u=i>=4&&!a.fin?0:calm?1:out(((i<4?t:d)-i%2*.07)/.29);
    if(!u)continue;
    var x=i<2?31:i<4?43:23,y=i<2?-9:i<4?2:10;
    x=(i%2?-1:1)*(x+14*(1-u));
    side(g,i%5,x,y-14*(1-u),1.08*u);
    if(i<2&&u===1&&!calm)steam(g,x,y-4,small?0:t,i);
  }
  place(g,0,-4,0,.7);g.scale(1.13,1);bowl(g,t,d,a.fin,calm,small);g.restore();
}
function tray(g){
  oval(g,0,3,11,8,ink);oval(g,0,2,10,7,gold);oval(g,0,1,10,7,wine);
}
// 찬합 다섯 칸을 펴고 한 칸씩 뚜껑을 열어 앞줄에 덜어 놓는다.
function feast(g,a,t,d,calm,small,short){
  var spread=calm?1:out(t/.4),u=calm?1:out(d/.34);
  for(var i=0;i<5;i++){
    var j=[-2,2,-1,1,0][i],k=i<a.n-1?1:i<a.n?u:0;
    var x=j*(11+10*spread),y=3.2*j*j-13;
    place(g,x,y,0,1);
    stamp(g,'tray',-12,-7,24,19,tray);
    if(k)side(g,i,0,-1,1.13);
    if(k<1){
      place(g,4*k*j,-14*k,k*j*.45,1-k*k);
      stamp(g,'lid',-12,-9,24,19,cover);g.restore();
    }
    if(k&&!calm&&(i<2||i===a.n-1&&!small))steam(g,0,-7,small?0:t,i);
    g.restore();
    if(k&&j)side(g,(i+2)%5,j*(21-5*k),y+k*(24-3*j*j)-9*sin(pi*k),1.06*k);
  }
  if(!a.fin)return;
  if(short){
    place(g,0,-3,0,1);
    dessert(g,calm?1:out(d/.36),0);g.restore();
  }else{
    oval(g,0,9,13,6,ink);oval(g,0,8,12,5,gold);oval(g,0,7,11,5,ivory);
    persimmon(g,0,5-13*(1-u),5+5*u);
  }
}
X.kind('royalMeal',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim&&v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.59)/.63);
    var u=calm?1:out(t/.29),hit=a.fin&&!calm?sin(pi*ramp(d/.41)):0;
    place(g,a.loc.x,a.loc.y+6*(1-u),0,a.loc.z*(.65+.35*u)*(1+hit*.08));
    g.scale(a.loc.s*(a.big?1:.88),1);
    stamp(g,'table',-63,-23,126,56,table);
    if(a.big)feast(g,a,t,d,calm,small,M.compactCast(v));
    else first(g,a,t,d,calm,small);
    g.restore();
  }finally{g.restore();}
}});
function serving(g,big){
  poly(g,ink,[-7,-2,7,-2,4,4,-4,4]);poly(g,jade,[-6,-1,6,-1,3,3,-3,3]);
  oval(g,0,-2,5.7,2.6,white);oval(g,0,-2,2,1.4,big?orange:green);
}
// 방어는 금빛 받침으로, 정화는 양옆으로 흩어지는 잎으로 표시한다.
X.kind('warmRice',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((v.gclk-a.mark-.4)/.43);
    for(var id in a.served){
      var b=a.served[id],w=v.vu[id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
      var named=v.sel===id&&!v.skillPreview,age=v.gclk-b.at;
      var x=w.x*16+(named?18:8),y=w.y*16+(named?10:15),z=named?.83:1;
      place(g,x,y,0,z);
      if(b.guard&&b.guard===w.u.buffs.def&&b.guard.t>0){
        stroke(g,-9,-3,9,-3,7,6,brass,gold);
        stroke(g,-8,-3,8,-3,6,2,gold,ivory);
      }
      if(b.clean!=null&&v.gclk-b.clean<.45){
        var r=v.calmN?1:out((v.gclk-b.clean)/.45);
        for(var j=-1;j<=1;j+=2)stroke(g,j*4,1,j*(7+r*4),-4-r*5,j*4,4,jade,mint);
      }
      if(b.hp&&age<.45){
        // 같은 술에 회복한 사람마다 상의 다른 자리에서 한 그릇씩 건넨다.
        var u=M.compact(v)?1:ramp(age/.28),arc=sin(pi*u),slot=(b.slot+2)%3-1;
        var dx=(a.loc.x+slot*26*a.loc.s*a.loc.z-x)/z,dy=(a.loc.y-y)/z;
        var k=.75+Math.min(.47,1.6*b.hp/w.u.mhp);
        place(g,dx*(1-u)+slot*a.loc.s*16*arc,dy*(1-u)-12*arc-1,0,k+.25*arc);
        g.globalAlpha*=1-ramp((age-.29)/.16);
        stamp(g,'serving'+a.big,-8,-6,16,11,serving,a.big);
        if(!M.compact(v)&&u===1)stroke(g,-2,-4,0,-12,4,2,ivory,white);
        g.restore();
      }
      g.restore();
    }
  }finally{g.restore();}
}});
// 절약 중에는 각성 후속 장면을 따로 쓰지 않으므로 마지막 상에 홍시를 그대로 올린다.
function dessert(g,u,q){
  for(var i=0;i<5;i++){
    var h=i*.4*pi+.45*(1-u);
    place(g,0,0,h,u);
    stroke(g,-1,-5,0,-25,9,11,pine,green);g.restore();
  }
  oval(g,0,9*u,19*u,7*u,brass);oval(g,0,7*u,19*u,7*u,gold);
  oval(g,0,6*u,17*u,6*u,ivory);
  persimmon(g,0,0,8+7*u);
  if(q){B.spark(g,-9,-6,6*q,white,1);B.spark(g,17,7,4*q,white,1);}
}
M.solo.janggeum={floor:1,delay:.21,span:1.25,
  scene:function(g,p){if(!p.landed&&!(p.mealSim&&p.mealSim.result))stroke(g,p.x-7,p.y+5,p.x+7,p.y+5,4,2,jade,mint);},
  draw:function(g,p,t,v){
    if(v.sim&&v.sim.result)return;
    var loc=p.mealAt||seat(v,p.x,p.y,cos(p.a)<0?-1:1);
    var u=out(t/.68),q=sin(pi*t);
    place(g,loc.x,loc.y+3-9*u,0,loc.z);
    dessert(g,u,q);g.restore();
  }
};
})(DS);
