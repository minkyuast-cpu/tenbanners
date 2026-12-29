// 손에서 튀는 한 발과 날개를 기울여 쫓는 다섯 발. 맞은 자리와 옮겨 간 자리는 따로 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#151229',navy='#273456',steel='#687999',ivory='#efe4c9',white='#ffffe2',
    wine='#882035',red='#fb3134',fire='#ff7725',gold='#ffd455',teal='#00869d',ice='#61ffff';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.quickdraw,e=ev[i],v=c.V,b=M.readVolley(c,ev,i,brake);
  if(!b)return;
  var id=e.ids&&e.ids[0],w=v.vu[id];
  b.id=id;b.loss=0;
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t==='gauge'&&h.by===a.id&&h.id===id&&h.v<0)b.loss-=h.v;
      if(h.t==='blink'&&h.id===a.id)a.jump={x:e.from[0]*16+8,y:e.from[1]*16+12,tx:h.x*16+8,ty:h.y*16+12};
    }
    if(w&&w.snare&&w.snare.a===a){
      w.snare.full=w.u.st.slow.t;
      M.wearLinked(c,[id],'snare',sidearm);
    }
  }
  if(!w||w.gone||w.u.veil||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){c.sfx('hf_laser').shake(.1);return;}
  c.boom(a.big?'boom':'hf_gun').shake(a.big?.42:.3).stop(a.big?.085:.069);
  if(!c.calm&&!M.compactCast(v))c.light(w.x,w.y,a.big?45:34,red,.69,.35).flash(gold,a.big?.088:.055);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hansolo',big),{guest:'hansolo',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'비행선으로 다섯 발 쏘고 자리를 옮기기':'허리에서 뽑은 광선총으로 한 발 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.49).castPose(big?ice:red);
      var a=M.bindVolley(c,'quickdraw',big,read);
      a.target=M.castTarget(c);a.first=(c.u._wiN||0)<=1;
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      if(big)c.sfx('swoosh');
      M.windup(c,big?'sink':'back',big?c.e.dur:.26,big?4:2);
      a.pose=c.windup;
      for(var j=0;j<2;j++)c.fx('quickdraw',{L:j,a:a,dur:c.e.dur+.89});
    }
  });
});
// 닳은 황동 손잡이. 발사 직후 윗덮개만 젖혀지며 붉은 약통을 뒤로 뱉는다.
function pistol(g,open,first,small){
  poly(g,ink,[-6,-4,17,-4,18,-5,24,-5,24,3,11,3,8,7,3,7,1,12,-7,12,-4,3,-7,1]);
  poly(g,wine,[-3,1,4,1,0,10,-5,10]);
  poly(g,first?gold:steel,[-2,2,1,2,-1,9,-4,10]);
  poly(g,steel,[2,1,11,1,7,6,4,6,4,5,7,5,8,3,2,3]);
  box(g,navy,2,-2,20,4);box(g,first?gold:ivory,19,-4,4,6);
  box(g,red,9,-1,12,2);box(g,white,13,-1,8,1);
  place(g,-2,0,-.54*open,1);
  poly(g,ink,[-5,1,-6,-5,-2,-7,10,-7,14,-4,16,-4,16,-1,6,-1,3,2]);
  poly(g,steel,[-4,0,-4,-4,-1,-6,9,-6,14,-2,5,-2,2,1]);
  poly(g,ivory,[-3,-4,0,-6,9,-6,10,-4]);
  box(g,first?gold:navy,4,-5,4,3);box(g,red,-3,-3,4,2);
  if(!small){box(g,white,-3,-3,2,1);box(g,ink,1,-9,3,3);}
  g.restore();
}
// 발목에 물린 제동판. 걸을 때 뒤로 끌리고 맞으면 세워진다.
function brake(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var x=-3+walk-2*push,y=1-walk*.85-hit;
  g.globalAlpha*=ramp(w.u.st.slow.t*5/w.snare.full);
  stroke(g,3,-1,x-6,y+1,1-walk,3+hit,ink,a.big?ice:gold);
  place(g,x,y,walk*.21+.64*hit-.37*push,1);
  poly(g,ink,[-8,-4,-2,-2,1,-3,5,0,3,3,-3,3]);
  poly(g,a.big?teal:wine,[-6,-2,1,-2,4,0,2,2,-2,2]);
  poly(g,a.big?ice:fire,[-6,-2,0,-1,0,1,-3,1]);box(g,white,1,-1,2,2);
  g.restore();
}
function sidearm(g,a,w,v,front,name,pose,step){
  if(!front||!a.big&&a.end&&v.gclk-a.end.at<.52)return;
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var f=!v.calmN&&w.lunge?sat(w.lunge.t):0,push=sin(pi*f),hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var aim=f?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,h.x+push*2-hit,h.y-.6*walk+hit,(.51+h.angle+.19*walk)*(1-push)+push*aim-.8*hit,.37*h.z);
  pistol(g,ramp((f-.46)*6)*(1-ramp((f-.78)*5)),a.first,true);
  if(push>.7){
    var z=(push-.7)/.3;
    stroke(g,22,0,24+21*z,0,0,9*z,a.big?ice:red,white);
  }
  g.restore();
}
// 앞날이 긴 비행선. 선회할 때 가까운 날개와 먼 날개의 폭이 반대로 바뀐다.
function wing(g,s,roll,thrust,first,small){
  place(g,-2,s*3,0,1);g.scale(1,s*(.77+roll*s*.32));
  var dx=roll*s*6;
  poly(g,ink,[-15,-1,10,-1,0,10,-17+dx,22,-31+dx,24,-20,11]);
  poly(g,steel,[-12,0,8,0,-1,9,-18+dx,21,-28+dx,22,-18,10]);
  poly(g,ivory,[4,1,-2,9,-21+dx,20,-12,7]);
  poly(g,red,[-10,12,-24+dx,21,-16,11,-8,7]);
  place(g,-11+dx*.5,12,0,1);
  var tail=small?17:30+thrust*14;
  stroke(g,-6,0,-tail,0,-2,8,teal,ice);
  stroke(g,-7,0,-tail*.78,0,0,3,ice,white);
  poly(g,ink,[-10,-4,4,-4,10,0,3,4,-10,4]);
  poly(g,navy,[-9,-2,5,-2,8,0,3,3,-9,2]);
  poly(g,first?gold:steel,[-7,-3,3,-3,6,-1,-7,0]);
  box(g,ice,-10,-2,2,4);g.restore();g.restore();
}
function skiff(g,roll,thrust,first,small){
  wing(g,-1,roll,thrust,first,small);
  poly(g,ink,[-23,-5,-31,-14,-17,-11,-5,-6,11,-8,23,-4,34,1,19,6,4,9,-21,5]);
  poly(g,wine,[-21,-5,-27,-12,-18,-9,-7,-5]);
  poly(g,red,[-19,-5,-26,-12,-20,-10,-14,-6]);
  poly(g,steel,[-20,-4,9,-7,28,1,17,5,2,7,-19,4]);
  poly(g,ivory,[-20,-4,8,-7,31,1,4,1,-11,3]);
  poly(g,red,[12,-4,21,-3,31,1,15,1,18,0]);
  poly(g,ink,[-6,-3,3,-10,11,-9,19,-3,9,0,1,0]);
  poly(g,teal,[-3,-3,4,-9,10,-8,16,-4,8,-1,2,-1]);
  poly(g,ice,[0,-4,4,-9,10,-8,7,-4]);box(g,white,5,-8,4,2);
  box(g,navy,-20,-5,8,8);box(g,ice,-21,-4,3,6);
  wing(g,1,roll,thrust,first,small);
  poly(g,ink,[1,4,15,4,12,10,4,10]);box(g,red,5,6,7,3);box(g,white,7,8,4,1);
}
// 한 번 쏜 다음엔 빛만 줄인다. 이미 맞은 뒤 날아가는 새 탄환이 생기지 않는다.
function beam(g,x,y,h,k,first,big,small){
  var dx=h.x-x,dy=h.y-y,r=Math.atan2(dy,dx),d=Math.hypot(dx,dy),w=(big?5:4)*(first?1:.7)*k;
  if(!k||!d)return;
  place(g,x,y,r,1);
  if(!small){
    g.save();g.globalAlpha*=.38*k;
    poly(g,wine,[-8,0,4,-w*2,d,-w*1.6,d+9,0,d,w*1.6,4,w*2]);g.restore();
  }
  poly(g,red,[-2,0,1,-w,d,-w*.64,d+6,0,d,w*.64,1,w]);
  poly(g,first?gold:fire,[0,0,6,-w*.7,d,-w*.35,d+4,0,d,w*.35,6,w*.7]);
  poly(g,white,[-2,0,5,-w*.42,d,0,4,w*.42]);
  if(!small)poly(g,white,[-4,0,2,-w,4,-w*2,5,-w*.66,15,0,6,w*.66,2,w*2,2,w]);
  g.restore();
}
function flash(g,h,age,last,first,small){
  var f=sat(age/(last?.34:.12));if(f===1)return;
  var z=(last?.84:.51)*(first?1:.78),k=out(f*1.7);
  place(g,h.x,h.y,0,z);
  var n=small?5:9;
  for(var i=0;i<n;i++){
    var r=i*pi*2/n+.39,len=(i%2?15:23)+k*14;
    place(g,0,0,r,1);g.scale(1,1-f);
    var x=k*f*len;
    poly(g,red,[x,0,x+5,-5,len,0,x+4,4]);
    poly(g,gold,[x,0,x+4,-3,len*.91,0,x+3,2]);g.restore();
  }
  if(f<.56){
    place(g,0,0,-.27,(1-f)*z);
    poly(g,white,[-19,1,-4,-3,-2,-19,3,-4,16,-5,6,1,10,9,3,4,-1,17,-4,4]);g.restore();
  }
  g.restore();
}
// 게이지에서 실제로 잘려 나간 만큼만 금속 조각을 튕긴다. 마지막 조각은 남은 양만큼 짧다.
function splinters(g,h,loss,age){
  var f=sat(age/.59),n=Math.ceil(loss/10);
  if(!f||f===1)return;
  for(var i=0;i<n;i++){
    var u=i-(n-1)*.5,x=h.x+u*(5+9*out(f)),y=h.y+23*f-(i%2?15:21)*sin(pi*f);
    place(g,x,y,(i%2?-1:1)*f*6,(1-f*f)*(.34+.43*sat(loss/10-i)));
    box(g,ink,-3,-4,6,9);box(g,fire,-2,-3,4,7);box(g,gold,-2,-3,3,5);box(g,white,-2,-3,2,2);
    g.restore();
  }
}
function scorch(g,h,f,big,small){
  var k=out(f*4),n=small?5:8;
  place(g,h.x,h.y+8,0,big?1:.77);g.scale(1,.53);g.globalAlpha*=1-ramp((f-.47)/.53);
  oval(g,0,0,19*k,18*k,wine);oval(g,0,0,15*k,15*k,ink);
  for(var i=0;i<n;i++){
    var d=24+8*(i%2),r=(i+.5)*pi*2/n;place(g,0,0,r,k);
    poly(g,ink,[4,-6,18,-4,d,1,17,1,15,5]);
    poly(g,red,[7,-5,20,-2,d,1,15,0,13,3]);
    poly(g,gold,[8,-4,d-6,0,13,0]);g.restore();
  }
  g.restore();
}
function drawGun(g,a,w,h,t,b,age,still,small){
  var pose=w.skp===a.pose&&a.pose,handX=w.x*16+8+(pose?pose.ox:0),handY=w.y*16+5+(pose?pose.oy:0);
  var dx=h.x-handX,dy=h.y-handY,s=dx===0?a.s:dx<0?-1:1;
  var pull=b?1:out(t/a.times[0]),k=b&&!still?out(age/.14)*(1-ramp((age-.2)/.38)):0;
  // 반동의 축을 손 앞에 둬서 뚜껑이 열릴 때도 얼굴을 가리지 않는다.
  var retract=b?ramp((age-.39)/.24):0;
  var x=handX+s*(10+2*k-4*retract),y=handY-3+Math.sin(Math.atan2(dy,dx))*6;
  var angle=Math.atan2(h.y-y,h.x-x),z=Math.min(.93,Math.hypot(h.x-x,h.y-y)/33)*(.68+.32*pull)*(1-.7*retract);
  var rot=angle+s*(.72*(1-pull)-.72*k+.39*retract);
  g.save();g.globalAlpha*=1-retract;
  if(b&&(b.hits.length||b.blocks.length)){
    beam(g,x+cos(angle)*22*z,y+sin(angle)*22*z,h,1-ramp(age/.13),a.first,false,small);
    if(!small&&age>0&&age<.51){
      var f=sat(age/.51);
      place(g,x-s*20*f,y-25*sin(pi*f)+12*f,s*9*f,1-f*f);
      box(g,ink,-3,-6,6,12);box(g,red,-2,-5,4,10);box(g,gold,-2,-5,4,3);box(g,white,-2,-1,2,4);g.restore();
    }
  }
  place(g,x,y,rot,z);g.scale(1,s);pistol(g,k,a.first,small);g.restore();
  g.restore();
}
// 5타를 마친 뒤에는 총구가 닫히고 기체만 가속한다. 낮은 구경 창에서는 상단에 맞춰 고도를 낮춘다.
function fly(g,v,a,t,b,h,age,still,small,front){
  var end=a.end,q=still?.45:end?1:sat(t/a.times[a.times.length-1]),away=end&&!still?sat(age/.47):0;
  if(away>=1)return;
  var s=a.s,roll=still?0:sin(q*4.1-.9),z=(.78+.26*sin(pi*q))*(1-away*.36);
  var x=a.x+(h.x-a.x)*q+s*(-25+42*q+25*q*q*q+93*away*away);
  var y=Math.max(v.cam.y+24,a.y+(h.y-a.y)*q-42-6*sin(pi*q))-28*away*away;
  var rot=still?0:.15*cos(pi*q)-.33*away;
  g.save();g.globalAlpha*=1-ramp((away-.47)/.53);
  if(!front){
    g.globalAlpha*=.29;oval(g,x,h.y+10,29*z,6*z,ink);
  }else{
    var mx=x+s*z*(8*cos(rot)-9*sin(rot)),my=y+z*(8*sin(rot)+9*cos(rot));
    if(b&&(b.hits.length||b.blocks.length)){
      beam(g,mx,my,h,1-ramp(age/(end?.23:.12)),a.first,true,small);
    }
    place(g,x,y,rot*s,z);g.scale(s,1);
    skiff(g,roll,.5+.5*cos(t*39),a.first,small);g.restore();
  }
  g.restore();
}
X.kind('quickdraw',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.taps[a.taps.length-1],z=v.vu[b?b.id:a.target];
  if(!w||!z||z.u.veil||z.gone)return;
  var h=b&&(b.hits[0]||b.blocks[0])||{x:z.x*16+8,y:z.y*16+6};
  var still=v.calmN,small=M.compactCast(v),t=still?.28:v.gclk-a.at,age=b?(still?.052:v.gclk-b.at):0;
  if(a.big)fly(g,v,a,t,b,h,age,still,small,p.L);
  else if(p.L)drawGun(g,a,w,h,t,b,age,still,small);
  if(!b)return;
  if(!p.L){
    if(a.end&&b.hits.length)scorch(g,h,still?.25:sat(age/.8),a.big,small);
    if(a.jump&&!still&&age<.45){
      var j=a.jump;stroke(g,j.x,j.y,j.tx,j.ty,0,9*(1-age/.45),teal,ice);
    }
    return;
  }
  if(b.hits.length&&!still)flash(g,h,age,a.end,a.first,small);
  else if(b.blocks.length&&age<.16)stroke(g,h.x-5,h.y-11,h.x-5,h.y+12,-11,6,teal,ice);
  if(b.loss&&!still)splinters(g,h,b.loss,age);
}});
M.solo.hansolo={floor:1,delay:.03,span:.67,
  scene:function(g,p){
    var a=p.quickdraw,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.gone||w.u.veil||a.end)return;
    var n=a.times.length-a.taps.length;
    for(var i=0;i<n;i++)box(g,a.first?gold:steel,p.x+a.s*(3+i*3),p.y+6,2,3);
  },
  draw:function(g,p,t,v){
    var a=p.quickdraw,w=a&&M.visibleCaster(v,a),j=a&&a.jump;
    if(!w||!j)return;
    // 착지한 칸에서 한 쌍의 날개 자국을 접는다. 옮길 자리가 없으면 자국도 없다.
    var f=out(t*1.6),dx=j.tx-j.x,dy=j.ty-j.y;
    place(g,j.x+dx*f,j.y+dy*f,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,s*(.13+.65*sin(pi*t)),1-t*t);g.scale(1,s);
      poly(g,navy,[1,0,-9,7,-32,9,-17,2,-21,-1]);
      poly(g,teal,[1,0,-9,6,-26,8,-14,2,-17,0]);
      poly(g,ice,[0,0,-8,4,-22,6,-14,2]);g.restore();
    }
    g.restore();
  }
};
})(DS);
