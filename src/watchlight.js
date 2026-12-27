// 나이팅게일. 심지가 세 번 오르는 등잔과, 여섯 유리창이 한 칸씩 밝아지는 별등.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var oval=P.oval,poly=P.poly,place=P.place,out=P.out,ramp=P.ramp,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var dark='#191731',navy='#25396b',blue='#387bba',aqua='#6fe4ef',mint='#9affd4';
var bronze='#863e29',copper='#cd6726',gold='#ffc451',cream='#fff2a6',white='#ffffed';
// 집중 치료와 전체 회복이 같은 사람에게 들어가면 한 불꽃에 합친다.
// 첫 박자에 체력이 다 찬 동료에게 다음 회복의 불꽃을 덧붙이지 않는다.
function read(c,events,i){
  var a=c.watch;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var focus=e.t==='mend'&&e.id===c.u.id&&!e.ward&&!e.dark;
    var heal=e.t==='heal'&&e.v>0&&!e.drain,quick=e.t==='buff'&&e.s==='quick'&&e.p>0;
    if(!focus&&!heal&&!quick&&e.t!=='cleanse')continue;
    var id=focus?e.tid:e.id,w=c.V.vu[id];
    if(!w||w.u.side!==a.side||w.u.dead||w.u.veil||!c.ids||c.ids.indexOf(id)<0)continue;
    if(focus){a.focus=id;continue;}
    var b=a.lit[id]||(a.lit[id]={n:0,hp:0});
    if(heal){
      if(b.n!==a.n){b.n=a.n;b.hp=0;b.at=a.mark;}
      b.hp+=e.v;
    }else if(quick)b.quick=w.u.buffs.quick;
    else b.clean=a.mark;
  }
}
function raise(c,last){
  var a=c.watch;
  a.n++;a.mark=c.V.gclk;a.fin=last;
  c.sfx(last?'heal':a.n===1?'chant':'runeTick');
}
function ledge(v,x,y,s){
  var l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
  if((s>0?l+w-x:x-l)<82)s=-s;
  var cx=Math.max(l+32,Math.min(l+w-32,x+s*64)),cy=Math.max(t+40,Math.min(t+h-39,y-8));
  // 넓은 전장에서는 등잔 자리에 부대가 있으면 위나 아래 빈 자리부터 쓴다.
  function free(py){
    if(py<t+40||py>t+h-39)return false;
    for(var id in v.vu){
      var u=v.vu[id];
      if(!u.gone&&!u.u.dead&&!u.u.veil&&Math.abs(u.x*16+8-cx)<36&&Math.abs(u.y*16+6-py)<47)return false;
    }
    return true;
  }
  if(h>144&&!free(cy))cy=free(cy+57)?cy+57:free(cy-57)?cy-57:cy;
  return {s:s,x:cx,y:cy};
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nightingale',big),{tier:big?5:4,guest:'nightingale',own:1,
    motion:big?'별등의 여섯 창이 차례로 밝아지고 초승달이 뜬다':'등잔의 심지가 세 번 올라간다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=read;
      c.dim(.33).castPose(big?aqua:gold);
      var v=c.V,dur=c.S.beats[0]+1.24;
      var a=c.watch={big:big,side:c.u.side,n:0,at:v.gclk,mark:v.gclk,fin:false,cancel:false,
        cast:c.v&&c.v.cast,lit:Object.create(null),loc:ledge(v,c.ux*16+8,c.uy*16+8,c.u.face<0?-1:1)};
      if(big&&v.scenes)for(var i=v.scenes.length-1;i>=0;i--){
        var p=v.scenes[i];
        if(p.qid===c.qid&&p.caster===c.u.id){p.lampAt=a.loc;break;}
      }
      if(c.on)c.fx('watchLamp',{a:a,dur:dur});
      c.fx('watchWicks',{a:a,dur:dur});
    },
    pulse:function(c){raise(c,false);},beat:function(c,i,last){raise(c,last);},
    cancel:function(c){c.watch.cancel=true;M.cancelPose(c,c.watch);}
  });
});
function flame(g,x,y,k,lean){
  place(g,x,y,0,k);
  g.beginPath();g.moveTo(lean,-17);g.bezierCurveTo(lean-2,-11,-8,-9,-5,-3);
  g.bezierCurveTo(-2,3,9,-1,4,-11);g.quadraticCurveTo(4,-8,2,-8);
  g.quadraticCurveTo(4,-13,lean,-17);g.fillStyle=copper;g.fill();
  oval(g,0,-5,4,5,gold);poly(g,gold,[-4,-5,lean,-13,4,-5]);
  oval(g,0,-3,2.7,3.6,white);poly(g,white,[-2.6,-4,lean*.4,-9,2.6,-4]);
  g.restore();
}
function hanger(g,y){
  B.ring(g,0,y,6,4,dark,1);B.ring(g,0,y,6,2,gold,1);
  B.line(g,-3,y-5,1,y-6,1.5,cream,1);
}
function lamp(g,n,u,sway,small){
  var lift=(n-1+u)*2.5;
  hanger(g,-26);
  oval(g,0,24,19,4,dark);
  poly(g,dark,[-12,-15,12,-15,18,4,14,18,-14,18,-18,4]);
  poly(g,blue,[-10,-14,10,-14,16,4,12,16,-12,16,-16,4]);
  poly(g,aqua,[-9,-14,8,-14,12,4,10,15,-11,14,-14,3]);
  oval(g,0,4,11.8,12.8,cream);
  if(!small)B.glow(g,0,1,25,gold,.81);
  B.line(g,0,14,0,12-lift,3,dark,1);
  flame(g,0,12-lift,.71+.26*n,sway);
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    stroke(g,11,-15,13,17,-9,5,bronze,gold);
    stroke(g,10,-10,13,0,-1.7,2.8,white,white);
    g.restore();
  }
  poly(g,dark,[-17,-12,-10,-18,-5,-22,5,-22,10,-18,17,-12]);
  poly(g,gold,[-13,-14,-4,-21,4,-21,13,-14]);poly(g,cream,[-10,-15,-4,-20,0,-20,-4,-15]);
  oval(g,0,17,16,4,bronze);oval(g,0,15,16,3,gold);
  poly(g,dark,[-13,17,13,17,17,24,-17,24]);B.line(g,-14,24,14,24,2,gold,1);
  for(j=0;j<3;j++)oval(g,7*j-7,20.5,2.3,2.2,j<n?cream:blue);
}
// 유리창은 불이 붙는 순간 밖으로 펴지고 안쪽의 별이 비친다.
function starLamp(g,n,u,sway,small){
  hanger(g,-31);
  B.ring(g,0,0,25,4,dark,1);B.ring(g,0,0,25,2,gold,1);
  for(var j=0;j<6;j++){
    var on=j<n,k=j<n-1?1:on?u:0;
    place(g,0,0,j*pi/3,1);
    g.translate(0,-6*k);
    poly(g,dark,[-9,-16,0,-25,9,-16,0,-5]);
    poly(g,on?gold:blue,[-7.4,-16,0,-23,7.4,-16,0,-7]);
    poly(g,on?cream:navy,[0,-23,7.4,-16,0,-7]);
    poly(g,on?copper:dark,[-4.5,-16,0,-21,4.5,-16,0,-10]);
    if(on)B.spark(g,0,-16,3+1.8*k,white,1);
    if(!small&&j===n-1)B.spark(g,0,-26,6*(1-k),aqua,1);
    g.restore();
  }
  oval(g,0,0,13,13,dark);oval(g,0,0,11.6,11.6,gold);oval(g,0,0,10,10,navy);
  if(!small)B.glow(g,0,0,19,aqua,.55);
  flame(g,0,7,.84+.18*(1-u),sway);
  poly(g,dark,[-6,28,6,28,0,37]);poly(g,aqua,[-4,29,4,29,0,35]);
}
X.kind('watchLamp',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var calm=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=v.gclk-a.mark;
  var u=calm?1:out(d/.28),lift=calm?1:out(t/.3),sway=calm?0:1.7*sin(13*t);
  place(g,a.loc.x,a.loc.y+9*(1-lift),calm?0:.08*sin(t*6)*(1-lift),.8+.2*lift);
  try{
    g.scale(a.loc.s,1);
    if(a.fin)g.globalAlpha*=1-ramp((d-(a.big?.24:.51))/.51);
    if(!small)B.glow(g,0,0,47+5*(1-u),a.big?aqua:gold,.59);
    if(a.big)starLamp(g,a.n,u,sway,small);
    else lamp(g,a.n,u,sway,small);
  }finally{g.restore();}
}});
// 집중 치료는 금빛 등잔, 빨라진 행동은 두 깃, 실제로 풀린 상태 이상은 양쪽으로 벗겨지는 푸른 조각.
X.kind('watchWicks',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var now=v.gclk,calm=v.calmN,small=M.compact(v);
  for(var id in a.lit){
    var b=a.lit[id],w=v.vu[id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side||!v.onScreen(w.x,w.y))continue;
    var focus=id===a.focus&&b.n===1,age=now-b.at,life=focus?.64:.34;
    var x=w.x*16+8,y=w.y*16+13,s=a.loc.s;
    if(focus&&!small&&age<life)stroke(g,a.loc.x,a.loc.y,x,y,-18*s,4*(1-age/life),gold,cream);
    place(g,x,y,0,1);
    if(a.fin)g.globalAlpha*=1-ramp((now-a.mark-.34)/.35);
    if(b.quick&&w.u.buffs.quick===b.quick&&b.quick.t>0&&b.quick.p>0){
      for(var j=0;j<2;j++)stroke(g,-7+j*5,3,2+j*5,0,3,4,navy,mint);
    }
    if(b.clean!=null&&now-b.clean<.51){
      var r=calm?1:out((now-b.clean)/.51);
      for(j=-1;j<=1;j+=2)stroke(g,j*6,0,j*(7+6*r),-6-6*r,j*6,4,blue,white);
    }
    if(b.hp&&age<life){
      var u=calm?1:out(age/.23),k=.45+Math.min(.27,b.hp/w.u.mhp);
      g.globalAlpha*=1-ramp((age/life-.66)/.34);
      g.translate(s*(focus?10:8),-u*3);
      if(focus){oval(g,0,0,5,2,dark);oval(g,0,-1,4,1.4,gold);}
      flame(g,0,-1,focus?.81:k,0);
    }
    g.restore();
  }
}});
M.solo.nightingale={floor:1,delay:.24,span:1.14,
  scene:function(g,p){if(!p.landed)stroke(g,p.x-8,p.y+5,p.x+8,p.y+5,5,3,bronze,cream);},
  draw:function(g,p,t,v){
    var loc=p.lampAt||ledge(v,p.x,p.y,cos(p.a)<0?-1:1),u=out(t/.72),q=sin(pi*t);
    place(g,loc.x,loc.y+9-14*u,0,1);g.scale(loc.s,1);
    oval(g,0,0,20*u,20*u,navy);B.glow(g,0,0,36,aqua,.42);
    place(g,0,0,0,u);
    g.beginPath();g.arc(0,0,16,-1.5,1,false);
    g.bezierCurveTo(-5,7,-7,-5,1,-16);g.fillStyle=cream;g.fill();
    B.spark(g,-8,-2,5,white,1);g.restore();
    for(var j=0;j<6;j++){
      var r=22+6*u,h=j*pi/3+.54*u;
      B.spark(g,r*sin(h),-r*cos(h),4*q,gold,1);
    }
    g.restore();
  }
};
})(DS);
