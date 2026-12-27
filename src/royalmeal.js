// 장금. 첫술과 두 번째 술, 차례로 열리는 다섯 칸 찬합과 후식 홍시.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,stroke=P.stroke,place=P.place,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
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
      if(b.n!==a.n){b.n=a.n;b.hp=0;b.at=a.mark;}
      b.hp+=e.v;
    }else if(def)b.guard=w.u.buffs.def;
    else b.clean=a.mark;
  }
}
function course(c,last){
  var a=c.meal;
  a.mark=c.V.gclk;a.n++;a.fin=last;
  c.sfx(last?'heal':a.n===1?'ready':'coinTick').light(c.ux,c.uy,24,last?gold:mint,.39,.28);
}
function seat(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  if((s>0?l+w-x:x-l)<83)s=-s;
  return {x:Math.max(l+37,Math.min(l+w-37,x+s*67)),y:Math.max(t+48,Math.min(t+h-33,y)),s:s};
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
      if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.mealAt=a.loc;break;}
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
function bowl(g,t,d,fin,calm,small){
  var u=calm?1:out(t/.45),lift=fin?(calm?1:ramp(d/.48)):0;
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
  if(!calm)steam(g,1,-15,t,0);
  place(g,-9*u,-4-20*u-3*lift,-.48*u-.52*lift,1-.41*u);
  oval(g,0,-3,24,8,ink);oval(g,0,-4,23,7,blue);oval(g,0,-6,21,6,ice);
  oval(g,0,-7,19,4,white);oval(g,0,-10,6,4,ink);oval(g,0,-11,5,3,gold);
  g.restore();
  place(g,11+5*lift,-3-16*lift,-.99+.48*lift,1);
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
function feast(g,a,t,d,calm,small){
  var u=calm?1:out(d/.35);
  oval(g,0,24,23,4,ink);oval(g,0,13,21,13,wine);
  oval(g,0,15,21,8,gold);oval(g,0,13,21,8,ink);
  oval(g,0,4,26,20,ink);oval(g,0,2,25,20,brass);oval(g,0,0,25,20,wine);
  for(var i=0;i<5;i++){
    var ang=i*.4*pi,k=i<a.n-1?1:i<a.n?u:0;
    var r=13+9*k,x=r*sin(ang),y=-r*.87*cos(ang)-3;
    place(g,x,y,0,.87+.13*k);
    oval(g,0,1.6,10.7,9.9,ink);oval(g,0,0,10.2,9.8,gold);oval(g,0,0,9.4,9,wine);
    if(k>0)dish(g,i);
    if(k<1){
      place(g,6*sin(ang)*k,-7*cos(ang)*k,ang,k<.99?1-k:.01);
      oval(g,0,0,9.6,9.2,red);plum(g,0,0,5.2,gold);
      g.restore();
    }
    if(i===a.n-1&&!small)B.spark(g,6,-6,6*(1-u)+2,white,1);
    g.restore();
  }
  oval(g,0,-2,10,9,ink);oval(g,0,-3,9,8,gold);oval(g,0,-3,7.5,6.5,pine);
  if(!a.fin)plum(g,0,-3,5.3,ivory);
  else persimmon(g,0,-3,5+3*u);
  if(!small)steam(g,0,-27,t,1);
}
X.kind('royalMeal',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.59)/.63);
    place(g,a.loc.x,a.loc.y,0,calm?1:.8+.2*out(t/.24));g.scale(a.loc.s,1);
    if(a.big)feast(g,a,t,d,calm,small);
    else bowl(g,t,d,a.fin,calm,small);
    g.restore();
  }finally{g.restore();}
}});
// 방어는 금빛 받침으로, 정화는 양옆으로 흩어지는 잎으로 표시한다.
X.kind('warmRice',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((v.gclk-a.mark-.4)/.43);
    for(var id in a.served){
      var b=a.served[id],w=v.vu[id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
      var named=v.sel===id&&!v.skillPreview,age=v.gclk-b.at;
      place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.83:1);
      if(b.guard&&b.guard===w.u.buffs.def&&b.guard.t>0){
        stroke(g,-9,-3,9,-3,7,6,brass,gold);
        stroke(g,-8,-3,8,-3,6,2,gold,ivory);
      }
      if(b.clean!=null&&v.gclk-b.clean<.45){
        var r=v.calmN?1:out((v.gclk-b.clean)/.45);
        for(var j=-1;j<=1;j+=2)stroke(g,j*4,1,j*(7+r*4),-4-r*5,j*4,4,jade,mint);
      }
      if(b.hp&&age<.45){
        var u=v.calmN?1:sin(pi*age/.45);
        var k=.65+Math.min(.47,1.6*b.hp/w.u.mhp);
        place(g,0,-2*u,0,k);
        g.globalAlpha*=1-ramp((age-.29)/.16);
        poly(g,ink,[-7,-2,7,-2,4,4,-4,4]);poly(g,jade,[-6,-1,6,-1,3,3,-3,3]);
        oval(g,0,-2,5.7,2.6,white);oval(g,0,-2,2,1.4,a.big?orange:green);
        g.restore();
      }
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.janggeum={floor:1,delay:.21,span:1.25,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-7,p.y+5,p.x+7,p.y+5,4,2,jade,mint);},
  draw:function(g,p,t,v){
    var loc=p.mealAt||seat(v,p.x,p.y,cos(p.a)<0?-1:1);
    var u=out(t/.68),q=sin(pi*t);
    place(g,loc.x,loc.y-3-7*u,0,1);
    for(var i=0;i<5;i++){
      var h=i*.4*pi+.45*(1-u);
      place(g,0,0,h,u);
      stroke(g,-1,-5,0,-25,9,11,pine,green);g.restore();
    }
    oval(g,0,9*u,19*u,7*u,brass);oval(g,0,7*u,19*u,7*u,gold);
    oval(g,0,6*u,17*u,6*u,ivory);
    persimmon(g,0,0,8+7*u);
    B.spark(g,-9,-6,6*q,white,1);B.spark(g,17,7,4*q,white,1);g.restore();
  }
};
})(DS);
