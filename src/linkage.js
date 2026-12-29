// 첫 박자에 실제로 늘어난 최대 체력만큼 정비한다. 적에게 건넨 회복에는 쇠붙이를 달지 않는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#11172e',iron='#354668',slate='#5c7399',blue='#96b5d8',ice='#c8eeff',white='#ffffed',
    rust='#982f26',red='#fa4f2e',copper='#ba581d',gold='#ffaf24',sun='#fff185',jade='#009781',mint='#60ffce';
function keeps(a,w){return w.u._wMhp===a.power;}
function read(c,ev,i){
  var a=c.linkage,v=c.V,e=ev[i],b={at:v.gclk,heal:[],foe:[],clean:[]};
  a.pulses.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead)continue;
    var ally=w.u.side===c.u.side;
    if(ally&&h.t==='cleanse')b.clean.push(h.id);
    if(h.t!=='heal'||h.drain||h.v<=0)continue;
    var list=ally?b.heal:b.foe;
    if(list.indexOf(h.id)<0)list.push(h.id);
    // 회복이 겹쳐도 이미 정비한 팔다리는 바꾸지 않는다. 같은 묶음에서 더 센 효과가 왔으면 뒤에 맡긴다.
    if(!ally||h.wMhp!==a.power||!keeps(a,w)||a.pulses.length!==1)continue;
    a.party.push(h.id);w.traces=true;
    w.linkage={a:a,draw:brace,keep:keeps,epoch:v.wearEpoch};
  }
  if(e.last)c.boom('shieldUp').sfx('heal').shake(.12);
  else c.sfx(a.pulses.length===1?'ready':'guard');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('schweitzer',big),{guest:'schweitzer',own:1,tier:big?5:4,
    motion:big?'톱니 세 개를 돌려 강철 손을 펴고 나사 보내기':'강철 팔을 맞추고 팔꿈치 나사 조이기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.61).castPose(gold).light(c.ux,c.uy-1,42,sun,.45,.6);
      var a=M.bindCast(c,'linkage',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        power:c.S.eff.find(function(e){return e.t==='wMhp';}).p,pulses:[],party:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('repairArm',{a:a,dur:c.e.dur+1.13});
      c.fx('repairAid',{a:a,dur:c.e.dur+.67});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function bolt(g,x,y,r,t){
  place(g,x,y,t,r/6);
  poly(g,ink,[-7,0,-4,-6,4,-6,7,0,4,6,-4,6]);
  poly(g,copper,[-5,0,-3,-5,3,-5,5,0,3,5,-3,5]);
  poly(g,gold,[-5,0,-3,-5,3,-5,5,0,2,3,-3,3]);
  box(g,sun,-3,-5,6,2);box(g,ink,-3,-1,6,2);g.restore();
}
function glint(g,x,y,r){
  place(g,x,y,0,r);
  for(var i=0;i<2;i++){
    box(g,gold,-2,-7,4,14);box(g,white,-1,-10,2,20);g.rotate(pi/2);
  }
  box(g,white,-3,-3,6,6);g.restore();
}
// 걸을 때 뒷다리의 용수철이 접히고 손은 반대로 흔들린다. 공격할 때만 손목의 피스톤이 뻗는다.
function brace(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit,walk=still?0:step===1?1:step===2?-1:0;
  var q=M.wrist(w.linkage,name,still?'':pose),push=l?sin(pi*sat(l.t)):0,lock=h?sin(pi*sat(h.t)):0;
  var k=(still?1:.66+.34*out((v.gclk-a.at)/.28))*q.z,angle=q.angle+.19*walk-.21;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=push*Math.atan2(sin(turn),cos(turn));
  }else if(h)angle-=lock*.87;
  place(g,-2.2-1.55*walk-1.6*push,-1.3-Math.max(0,walk)-lock,.32*walk+.35*push,k);
  box(g,ink,-2,-2.7,3.8,4);box(g,blue,-1.3,-2.2,2.5,3);
  box(g,ink,-2,-.8,5,2.2);box(g,ice,-1.5,-.5,3.6,1);box(g,a.big?mint:gold,-1.3,-2.3,2.3,1);
  if(walk<0&&!M.compact(v))box(g,sun,-4,.2,1.5,1);
  g.restore();
  place(g,q.x,q.y+walk*.6,angle,k);
  var reach=push*(a.big?8:6),thick=1+lock*.5;
  g.scale(1,thick);
  box(g,ink,-2,-1.8,5+reach,3.6);box(g,ice,-1,-1,3+reach,2);
  box(g,slate,-1,0,4+reach,1);box(g,ink,-2.4,-2.4,4.4,4.8);
  box(g,blue,-1.7,-1.8,3,3.6);box(g,white,-1.7,-1.8,3,1);
  box(g,ink,1+reach,-2,3,4);box(g,a.big?mint:gold,1.6+reach,-1.25,1.7,2.5);
  box(g,a.big?gold:red,-1.5,-.3,2.7,1.3);
  if(push>.05&&!M.compact(v)){
    box(g,sun,1,-2.6,reach,1);box(g,mint,2,2,reach,1);
    glint(g,4+reach,0,.47*push);
  }
  g.restore();
}
function aid(g,w,v,b,foe){
  var t=(v.gclk-b.at)/.44;if(t>=1||!w||w.u.dead||w.gone||w.u.veil||!v.onScreen(w.x,w.y))return;
  var f=v.calmN?.45:out(t),s=w.u.face<0?-1:1;
  place(g,w.x*16+8-s*(foe?7:10),w.y*16+11-f*(foe?6:11),0,foe?.47:.73);
  g.globalAlpha*=1-ramp((t-.62)/.38);
  box(g,ink,-6,-2.5,12,5);box(g,ink,-2.5,-6,5,12);
  box(g,foe?ice:mint,-5,-1.5,10,3);box(g,foe?ice:mint,-1.5,-5,3,10);
  box(g,white,-1,-4,1,5);
  if(!foe&&b.clean.indexOf(w.u.id)>=0)glint(g,26*s,-3,.97);
  g.restore();
}
X.kind('repairAid',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  for(var i=0;i<a.pulses.length;i++){
    var b=a.pulses[i];if(v.gclk-b.at>=.44)continue;
    for(var j=0;j<Math.min(10,b.heal.length);j++)aid(g,v.vu[b.heal[j]],v,b,false);
    for(j=0;j<Math.min(6,b.foe.length);j++)aid(g,v.vu[b.foe[j]],v,b,true);
  }
}});
// 금속판 모서리와 밝은 윗면은 작은 화면에서도 각이 남도록 한 칸씩 깎는다.
function plate(g,x,y,w,h,c,d){
  box(g,ink,x+2,y,w-4,h);box(g,ink,x,y+2,w,h-4);
  box(g,d,x+2,y+1.5,w-4,h-3);box(g,c,x+2,y+2,w-4,h*.49);
  box(g,white,x+3,y+2,w-7,1.5);
}
function wheel(g,x,y,r,t){
  place(g,x,y,t,r/20);
  for(var i=0;i<10;i++){
    box(g,ink,-4,-21,8,9);box(g,gold,-2.5,-19.5,5,7);
    box(g,sun,-2.5,-19.5,5,1.5);g.rotate(pi/5);
  }
  oval(g,0,0,17,17,ink);oval(g,0,0,15.5,15.5,gold);oval(g,0,0,13,13,copper);
  oval(g,0,0,10,10,iron);
  for(i=0;i<5;i++){box(g,gold,-1.5,-11,3,10);g.rotate(pi*.4);}
  bolt(g,0,0,6,0);g.restore();
}
function key(g,tilt){
  place(g,0,0,tilt,1);
  plate(g,-46,-5,41,10,ice,slate);plate(g,-53,-7,26,14,red,rust);
  box(g,iron,-26,-1,15,2);
  for(var i=0;i<3;i++)box(g,rust,-41+i*4,-4,2,7);
  oval(g,-47,0,3,3,ink);oval(g,-47,0,1.5,1.5,gold);
  poly(g,ink,[-13,-5,-6,-13,7,-13,13,-6,-2,-6,-7,0,-2,6,13,6,7,13,-6,13,-13,5]);
  poly(g,blue,[-11,-5,-5,-11,6,-11,9,-8,-3,-8,-9,0,-3,8,9,8,6,11,-5,11,-11,5]);
  box(g,white,-5,-11,11,1.5);box(g,ice,-4,8,10,1.5);
  g.restore();
}
function hand(g,curl){
  plate(g,33,-10,17,20,blue,iron);
  box(g,ice,37,-7,4,13);box(g,slate,38,-3,3,9);
  for(var i=0;i<4;i++){
    var fold=ramp(curl*1.35-.1*i),len=8+(i===1?2:i===3?-2:0);
    place(g,46,i*5-7.5,(i-1.5)*.049*(1-fold),1);
    box(g,ink,-2,-2.8,12,5.6);box(g,blue,-1,-1.8,9,3.6);box(g,white,-1,-1.8,8,1.3);
    box(g,iron,1,-1.8,1.5,3.6);
    g.translate(9,0);g.scale(1-fold*.73,1);
    box(g,ink,0,-2.8,len+2,5.6);box(g,fold>.5?gold:ice,1,-1.7,len,3.4);box(g,white,2,-1.7,len-2,1);
    g.restore();
  }
  place(g,40,7,.9-curl*1.21,1);plate(g,0,-4,16,9,ice,slate);g.restore();
}
function sparks(g,t){
  if(t<=0||t>=1)return;
  var r=out(t);
  for(var i=0;i<9;i++){
    place(g,0,0,i*2.8+.2,1);
    var x=10+r*(14+i%3*8);
    box(g,gold,x,-1,11*(1-t),2);box(g,white,x,-1,6*(1-t),1.5);g.restore();
  }
  glint(g,0,0,1.7*(1-t));
}
// 윗줄 체력 막대와 기술 이름을 피해 전장에서는 높게, 도감에서는 짧은 화면에 맞춰 손을 든다.
function bench(v,w,a){
  var x=w.x*16+8,y=w.y*16,left=v.cam.x,top=v.cam.y,W=v.W/v.k,small=M.compactCast(v);
  var z=Math.min(W/155,small?.68:a.big?.99:.88,Math.max(.58,(y-top-32)/36)),margin=69*z;
  var line=Math.max(y-62,Math.min(y-32,top+36*z));
  return {x:Math.max(left+margin,Math.min(left+W-margin,x)),y:line,z:z,small:small,short:line-top<57*z};
}
function mount(g,q,x,y){
  g.save();g.translate(x*(1-q),y*(1-q));g.globalAlpha*=sat(q*3);
}
X.kind('repairArm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=bench(v,w,a),big=a.big,still=v.calmN,t=still?1:v.gclk-a.at,tail=a.end?v.gclk-a.end.at:0;
  var fade=ramp((tail-(big?.21:.49))/(big?.38:.46));if(fade>=1)return;
  var n=a.pulses.length,k=still?1:.2+.8*out(t/(big?.41:.24)),turn=still?.5:ramp(tail/.24);
  var jaw=big?n>1?v.gclk-a.pulses[1].at:-1:t-.19,ratchet=still?1:out(jaw/.28);
  var curl=still?0:big?ratchet*(1-turn):turn;
  place(g,b.x,b.y+7*(1-k),-.06*a.s,b.z*(still?1:1-fade*.27));
  g.scale(a.s,1);g.globalAlpha*=1-fade;
  if(big&&!b.small){
    mount(g,k,0,-12);
    wheel(g,-33,-8,20,t*1.8);wheel(g,1,-11,17,-t*1.8);wheel(g,34,-8,19,t*1.8);g.restore();
  }
  mount(g,.25+.75*out(t/.19),-23,-7);
  plate(g,-44,-8,44,16,blue,iron);
  box(g,ink,-36,-5,27,10);box(g,gold,-35,-4,25,3);box(g,mint,-35,1,25,2);
  plate(g,-52,-15,22,30,ice,slate);plate(g,-56,-11,8,22,red,rust);
  bolt(g,-41,0,7,t*3);g.restore();
  var fit=still?1:ramp((t-.05)/(big?.42:.24));
  mount(g,fit,16,-15);
  g.rotate(-.13*curl);
  plate(g,1,-6,42,12,ice,slate);
  mount(g,still?1:ramp((t-.16)/(big?.39:.22)),19,13);
  hand(g,curl);g.restore();
  plate(g,5,-11,29,22,ice,slate);
  box(g,ink,9,-4,14,9);
  for(var i=0;i<3;i++)box(g,(big?i<n:i<2*n)?mint:slate,10+i*4,-3,3,6);
  box(g,rust,25,-10,6,20);box(g,red,25,-9,6,13);box(g,sun,25,-9,6,3);
  g.restore();
  mount(g,k,0,25);
  oval(g,0,0,12,12,ink);oval(g,0,0,10,10,blue);oval(g,0,0,8,8,iron);
  bolt(g,0,0,7,turn*1.2+ratchet);g.restore();
  var take=still?1:out((t-(big?.36:.14))/(big?.32:.29));
  if(take>0){
    mount(g,take,15,b.short?-2:-24);
    key(g,b.short?.55-.26*ratchet+(big?.07:0)-turn*.51:.89-.58*ratchet+(big?.4:0)-turn*.78);g.restore();
  }
  if(!still&&!b.small){if(big)sparks(g,jaw/.32);sparks(g,tail/.38);}
  g.restore();
}});
// 마지막에 손바닥을 펴면 각자 받은 관절로 나사가 날아간다. 더 큰 회복으로 바뀐 몸은 건너뛴다.
M.solo.schweitzer={floor:0,delay:.08,span:1.08,
  scene:function(g,p){
    var a=p.linkage,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    var z=out(p.t/.29);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*10,p.y+6,0,z);g.scale(s,1);
      box(g,ink,0,-2,10,4);box(g,gold,1,-1,8,2);
      box(g,ink,5,-6,5,4);box(g,ice,6,-5,3,3);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.linkage,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var b=bench(v,w,a),x=b.x+44*a.s*b.z,y=b.y-3;
    var open=out(t/.33),split=ramp((t-.37)/.4);
    place(g,x,y,0,b.z);g.scale(a.s,1);
    g.globalAlpha*=1-split;
    for(var s=-1;s<=1;s+=2){
      place(g,s*17*open,-s*11*open,s*t*3,.62*open);
      wheel(g,0,0,16,0);g.restore();
    }
    bolt(g,0,0,8*open,t*6);glint(g,0,0,1.55*sin(pi*open));g.restore();
    var n=0;
    for(var j=0;j<a.party.length;j++){
      var r=v.vu[a.party[j]],o=r&&M.worn(v,r,'linkage');
      if(!o||o.a!==a||!v.onScreen(r.x,r.y))continue;
      var u=sat((t-.17-n*.033)/.59),q=ramp(u),dx=r.x*16+8+(r.u.face<0?-4:4),dy=r.y*16+10;
      var side=(n%2?-1:1)*a.s,bow=sin(pi*q);
      if(u>0&&u<1){
        var bx=x+(dx-x)*q+side*(17+n*4)*bow,by=y+(dy-y)*q-20*bow;
        P.stroke(g,bx,by,bx+side*13*bow,by-17*bow,side*6,3*bow,copper,sun);
        bolt(g,bx,by,6-3*q,q*8);
        if(q>.76)glint(g,bx,by,sin((q-.76)/.24*pi));
      }
      if(++n>=6)break;
    }
  }
};
})(DS);
