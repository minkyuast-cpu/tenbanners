// 레오니다스. 낭떠러지 사이를 가로막은 다섯 방패. 각성은 두 날개가 돌아와 일곱 방패를 잠근다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#19172b',wine='#712038',red='#e33135',rust='#933e1c',gold='#ffc34a',ivory='#fff1ac';
var blue='#163754',jade='#0a7184',ice='#affffc',white='#fffefa';
// 두 번의 판정 사이에 진형이 바뀌거나 더 강한 강화가 있어도 실제로 받은 것만 남긴다.
function read(c,events,i){
  var a=c.shieldWall,e,w;
  while(++i<events.length){
    e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='taunt'&&e.id===c.u.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if(e.t!=='buff'||!(e.p>0)||(e.s!=='def'&&e.s!=='ctr'&&e.s!=='atk')||c.ids.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.side!==c.u.side||w.u.dead||w.u.veil||!M.lastBuff(events,i))continue;
    var b=w.u.buffs[e.s];
    if(!b||b.p!==e.p||b.t<=0)continue;
    a[e.s].push({id:e.id,buff:b,t:c.V.sim.t});
    if(e.s==='ctr'){
      if(e.id===a.id)M.wear(c,'ctr',counter);
    }else M.bestow(c,events,i,e.s,e.s==='def'?guard:mantle);
  }
}
D.shieldWall={
  start:function(c,big){
    var v=c.V;
    c.dim(big?.36:.33).castPose(big?gold:ice).sfx(big?'shout':'shieldUp');
    M.windup(c,'sink',c.S.beats[0]+.07,3);
    var a=M.bindCast(c,'shieldWall',read,{x:c.ux,y:c.uy,big:big,mark:v.gclk,s:c.u.face<0?-1:1,
      n:0,fin:false,cancel:false,foes:[],def:[],ctr:[],atk:[]});
    c.fx('leonidas_wall',{x:a.x,y:a.y,a:a,dur:c.S.beats[0]+1.62});
  },
  ready:function(c,last){
    var a=c.shieldWall;
    a.mark=c.V.gclk;a.n++;a.fin=last;
    if(!last)return;
    c.boom(a.big?'shieldSlam':'guard').shake(.15);
    if(!c.calm)c.at(.35,function(){
      if(!a.cancel&&!c.V.sim.result&&a.def.length)c.sfx('arrow');
    }).at(.83,function(){
      if(!a.cancel&&!c.V.sim.result&&a.ctr.length)c.boom(a.big?'shout':'shieldSlam').shake(a.big?.27:.19);
    });
  },
  cancel:function(c){
    c.shieldWall.cancel=true;M.cancelCast(c);
  }
};
// 테를 두른 원판. 한쪽에 빛이 모이고 람다 문양의 양 날이 서로 다른 빛을 받는다.
function face(g,big){
  oval(g,0,0,14,14,ink);oval(g,0,0,12.9,12.9,rust);
  oval(g,-.4,-.8,12.3,12.2,gold);oval(g,-1,-1.6,11.4,11.2,ivory);
  oval(g,0,0,10.8,10.8,ink);oval(g,0,0,9.7,9.7,big?wine:blue);
  oval(g,-1,-1.5,8.4,8.1,big?red:jade);
  for(var i=0;i<12;i++){
    var r=pi*i/6;
    oval(g,11.7*cos(r),11.7*sin(r),.73,.73,i<6?ivory:rust);
  }
  poly(g,ink,[-8,6,0,-9,8,6,3,6,0,-1,-3,6]);
  poly(g,gold,[-7,5,0,-9,7,5,3.5,5,0,-3,-3.5,5]);
  poly(g,white,[-7,5,0,-9,0,-3,-3.5,5]);
  oval(g,0,4,1.6,1.6,ivory);
}
function shield(g,x,y,q,k,big){
  place(g,x,y,0,k);g.scale(q,1);
  stamp(g,big?'red':'blue',-15,-15,30,30,face,big);
  g.restore();
}
function spear(g,big){
  g.fillStyle=ink;g.fillRect(-1.8,-33,3.6,36);
  g.fillStyle=rust;g.fillRect(-1,-32,2,34);
  g.fillStyle=gold;g.fillRect(-1,-32,.75,33);
  poly(g,ink,[0,-49,4.8,-35,0,-30,-4.8,-35]);
  poly(g,big?gold:ice,[0,-46,3.5,-35,0,-32,-3.5,-35]);
  poly(g,white,[0,-46,0,-33,-3.5,-35]);
  g.fillStyle=gold;g.fillRect(-2,-32,4,2);g.fillRect(-2,-29,4,1);
}
function lance(g,x,y,angle,k,big,wind){
  place(g,x,y,angle,k);
  stamp(g,big?'pike':'shaft',-6,-50,12,54,spear,big);
  if(wind!=null){
    poly(g,wine,[0,-30,14,-32+wind,23,-27+wind,16,-26+wind,21,-22+wind,0,-23]);
    poly(g,red,[0,-30,14,-32+wind,23,-27+wind,14,-28+wind,0,-24]);
    poly(g,gold,[0,-30,13,-32+wind,16,-30+wind,0,-28]);
  }
  g.restore();
}
// 각자 받은 방어와 공격은 따로 걷힌다. 큰 방진이 걷혀도 왕은 실제로 되친 쪽을 향해 창을 뻗는다.
function guard(g,a,w,v,front,spn,pose){
  if(a.cancel)return;
  var block=!v.calmN&&pose==='hit';
  shield(g,5,block?-6:-3,.77,block?.4:.28,a.big);
}
function mantle(g,a,w,v,front,spn,pose){
  if(!a.cancel)stroke(g,-2,-7,!v.calmN&&pose==='atk'?-13:-8,-1,3,3.5,wine,red);
}
function counter(g,a,w,v,front){
  if(!front||a.cancel)return;
  var r=w.attire.riposte,q=r&&!v.calmN?(v.gclk-r.at)/.27:2;
  if(q<0||q>=1)return;
  var angle=Math.atan2(r.dy,r.dx*(w.u.face<0?-1:1));
  place(g,0,-5,angle,1);
  var h=1-ramp((q-.39)/.61);
  stroke(g,-6,0,21*h,0,0,6*h,a.big?red:jade,ivory);
  lance(g,0,0,pi/2,(.31+.18*sin(pi*q))*h,a.big);
  g.restore();
}
// 바깥쪽으로 갈수록 어두워지는 세 층. 한 덩어리씩 돌출시켜 방패 끝에 닿는 목을 만든다.
function rock(g){
  var tones=['#975f49','#684451','#463347'];
  for(var j=0;j<3;j++){
    var edge=[],x=-184,i=0,y;
    while(x<180){
      y=j*14+4*sin(i*2.1+j*4)-Math.max(0,9-Math.abs(x-46)*.24);
      edge.push(x,y);x+=13+5*cos(i*4+j);i++;
    }
    // 안쪽은 햇빛을 받는 절리, 바깥쪽은 어둡고 깨진 바위 끝이다.
    var foot=[];
    for(i=edge.length-2;i>=0;i-=2)foot.push(edge[i]-4,edge[i+1]+22+3*sin(i));
    poly(g,ink,edge.concat(foot));
    g.save();g.translate(0,1.6);
    poly(g,j?'#bc8764':'#ffd991',edge.concat(foot));
    g.translate(0,2.1);poly(g,tones[j],edge.concat(foot));g.restore();
    for(i=2;i<edge.length;i+=2){
      x=edge[i];y=edge[i+1];
      if(y>edge[i-1])poly(g,j?'#392738':'#633a38',[edge[i-2],edge[i-1]+3,x,y+3,x-7,y+17,x-14,y+15]);
      else poly(g,j?'#8c5b51':'#cb855c',[edge[i-2],edge[i-1]+3,x,y+3,x-4,y+11]);
      if(i%6===2)poly(g,ink,[x,y+1,x-4,y+6,x-3,y+8,x-8,y+15,x-5,y+8]);
    }
  }
}
function pass(g,t,calm){
  var gap=calm?0:26*(1-out(t/.32));
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.translate(i*6,36+gap);
    stamp(g,'ridge',-165,-14,330,78,rock);
    g.restore();
  }
}
function helm(g){
  poly(g,ink,[-11,3,-13,-9,-8,-16,2,-17,8,-11,6,-5,0,-5,-5,6]);
  poly(g,red,[-11,-2,-11,-9,-7,-15,2,-15,6,-11,4,-8,-5,-8]);
  poly(g,'#ff8853',[-11,-9,-7,-15,2,-15,5,-12,-6,-13]);
  oval(g,0,-1,8,8,ink);oval(g,0,-1,6.6,6.6,rust);
  poly(g,gold,[-7,-1,-5,-6,0,-8,6,-5,7,-1,3,-2,2,5,-2,5,-3,-2]);
  poly(g,ink,[-5,-2,0,-1,5,-2,4,0,1,1,0,6,-1,1,-4,0]);
  stroke(g,-5,-4,4,-6,-3,2,ivory,white);
}
function arrow(g){
  poly(g,ink,[-24,-4,-17,-2,-6,-2,-7,-4,1,0,-7,4,-6,2,-17,2,-24,4,-21,0]);
  g.fillStyle=gold;g.fillRect(-18,-.8,14,1.6);
  poly(g,white,[-6,-2,0,0,-6,2,-5,0]);
  poly(g,ivory,[-22,-2,-16,0,-22,2,-20,0]);
}
// 화살촉을 기준으로 날아와 테에서 꺾인다. 반사된 화살은 피해를 주지 않고 바깥으로 떨어진다.
function rain(g,x,y,d,i){
  var q=d-.36-.065*i;
  if(q<-.22||q>.35)return 0;
  var b=q/.35,h=Math.max(0,b),u=Math.max(0,-q/.22),r=2.13+i*.055;
  place(g,x+u*61+h*36,y-u*72-46*h+60*h*h,r-h*6.8,.79);
  g.globalAlpha*=1-ramp(h);stamp(g,'arrow',-25,-5,27,10,arrow);
  g.restore();
  var hit=1-ramp(q/.14);
  if(q<0||!hit)return 0;
  place(g,x,y,.42,hit);poly(g,white,[-10,0,-2,-2,0,-12,2,-2,9,0,2,2,0,8,-2,2]);g.restore();
  return hit;
}
// 평소에는 비스듬한 한 줄. 창을 세웠다가 화살이 지나간 뒤 일제히 한 걸음 내딛는다.
function line(g,a,t,d,calm,small,step){
  for(var i=0;i<5;i++){
    var q=calm?1:out((t-i*.019)/.18),k=.75+.065*i;
    var x=63-i*7+step*10,y=-27+i*14;
    var hit=0;
    if(!calm&&a.fin&&a.def.length&&(!small||!(i%2))){
      hit=rain(g,x+8,y-4,d,i);
      if(!small)rain(g,x+9,y+1,d,i+3);
    }
    x-=hit*3+(1-q)*25;y+=8*(1-q);
    if(a.ctr.length){
      var lift=calm?1:out(d/.25);
      lance(g,x-7,y-5,.47+lift*.78+step*.19,(.35+lift*.49+step*.24)*k,false);
    }
    if(!a.def.length)continue;
    place(g,x-10*k,y-9*k,-.12+step*.19,k*.84);stamp(g,'helm',-14,-18,23,27,helm);g.restore();
    shield(g,x,y,.24+q*.53,k,false);
  }
}
// 각성은 먼저 깃창이 선다. 방패 두 줄이 양쪽에서 맞물리고 마지막에 깃창이 부채처럼 벌어진다.
function wings(g,a,t,d,calm,small,step){
  var lift=calm?1:out(t/.3),wind=calm?0:sin(15*t)*3;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(a.atk.length){
      stroke(g,9,29,79,-12+wind-10*step,33+wind,16,wine,red);
      stroke(g,11,32,79,-12+wind-10*step,27+wind,3,gold,ivory);
    }
    if(a.ctr.length)for(var i=2;i>=0;i--){
      lance(g,30+9*i,23-i*6,-.34+.41*i+.42*(1-lift)+step*(.47+.14*i),
        (.55+.66*lift+.29*step)*(1-.13*i),true,!i&&a.atk.length?wind:null);
    }
    if(a.def.length)for(i=3;i>0;i--){
      var q=calm?1:out((d-.023*(3-i))/.22),x=19*i+32*(1-q)+step*i*2,y=33-2.7*i*i+step*2;
      var hit=0;
      if(!calm&&(!small||i===3))hit=rain(g,x+7,y-7,d,(3-i)*2+(s>0?1:0));
      if(i===3){
        place(g,x-3,y-10,0,.84);stamp(g,'helm',-14,-18,23,27,helm);g.restore();
      }
      shield(g,x-4*hit,y,.35+.54*q,1.04-.064*i,true);
    }
    g.restore();
  }
  if(a.def.length){
    var lock=calm?1:out(d/.3);
    shield(g,0,33+7*(1-lock),.96,.61+.5*lock+.13*step,true);
  }
}
function badge(g,key){
  if(key==='call'){
    poly(g,red,[-4,0,1,-4,3,-4,0,0,3,4,1,4]);
    poly(g,ivory,[-5,0,0,-4,-2,0,0,4]);
  }else if(key==='def'){
    stroke(g,-9,-2,9,-2,7,5,blue,ice);
    stroke(g,-8,-2,8,-2,6,2,ice,white);
  }else if(key==='atk'){
    for(var j=-1;j<=1;j+=2)stroke(g,j*4,0,j*11,-9,-2*j,4,red,gold);
  }else poly(g,gold,[-3,1,0,-3,3,1,0,4]);
}
// 실제로 도발된 적과 강화받은 아군을 따라간다. 여러 명이 한꺼번에 되쳐도 창은 같은 판을 쓴다.
function signs(g,a,v){
  var i,w,dx,dy,b;
  for(i=0;i<a.foes.length;i++){
    w=v.vu[a.foes[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    dx=w.x-a.x;dy=w.y-a.y;
    place(g,dx*16,dy*16+6,Math.atan2(dy,dx),1);
    stamp(g,'call',-6,-5,10,10,badge,'call');g.restore();
  }
  for(var n=0;n<3;n++){
    var key=n===0?'def':n===1?'atk':'ctr',list=a[key];
    for(i=0;i<list.length;i++){
      b=list[i];w=v.vu[b.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs[key]!==b.buff||b.buff.t<=0)continue;
      place(g,(w.x-a.x)*16,(w.y-a.y)*16+7,0,1);
      stamp(g,key,-13,-11,26,19,badge,key);
      if(n===2&&!v.calmN&&w.u.ctrT>=b.t&&w.lunge){
        var t=(v.sim.t-w.u.ctrT)/.22;
        if(t>=0&&t<1)lance(g,0,-6,pi/2+Math.atan2(w.lunge.dy,w.lunge.dx),.32+.18*sin(pi*t),a.big);
      }
      g.restore();
    }
  }
}
D.skfx.kind('leonidas_wall',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(a.cancel||!a.n||v.sim.result)return;
  var calm=v.calmN,t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var step=calm?0:out((d-.77)/.12)-ramp((d-1.01)/.32);
  g.save();
  try{
    g.translate(x,y);g.globalAlpha*=1-ramp((f-.77)/.23);
    g.save();g.scale(a.s,1);
    if(!a.big)pass(g,t,calm);
    (a.big?wings:line)(g,a,t,d,calm,M.compactCast(v),step);
    g.restore();
    signs(g,a,v);
  }finally{g.restore();}
}});
// 줄기 위에서 월계 잎이 끝부터 하나씩 바람을 타고 마지막에 매듭이 풀린다.
function leaf(g){stroke(g,0,0,10,0,1,5,gold,ivory);}
M.solo.leonidas={floor:1,delay:.07,span:1.23,
  scene:function(g,p){
    if(p.landed||p.shieldWall&&p.shieldWall.cancel)return;
    for(var s=-1;s<=1;s+=2){
      var h=out(p.h),r=24+h*23;
      stroke(g,p.x+s*9,p.y+27,p.x+s*r,p.y+19,-s*8,5,p.aw?red:jade,p.aw?gold:ice);
    }
  },
  draw:function(g,p,t,v){
    if(v.sim.result||p.shieldWall&&p.shieldWall.cancel)return;
    var u=out(t/.7),k=ramp((t-.59)/.41);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y,0,1);g.scale(s,1);
      g.beginPath();g.strokeStyle=gold;g.lineWidth=1.6;
      for(var i=0;i<=22;i++){
        var b=2.86*i*u/22+.28,xx=69*sin(b),yy=43*cos(b);
        if(!i)g.moveTo(xx,yy);else g.lineTo(xx,yy);
      }
      g.stroke();
      for(i=6;i<=22;i++){
        b=2.86*i/22+.28;
        var q=out((u-i/23)*9);
        if(!q)continue;
        place(g,69*sin(b)+k*(i-5),43*cos(b)-12*k*sin(i),-b+(i%2?.46:-.65)+k*2,q);
        stamp(g,'leaf',-1,-4,12,8,leaf);g.restore();
      }
      stroke(g,0,-43,26*k,-49+9*k,7,10*k,wine,red);
      g.restore();
    }
  }
};
})(DS);
