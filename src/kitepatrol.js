// 정찰기. 두 날개를 편 뒤 과녁의 양옆으로 갈라진다. 넷을 겨눠도 실제로 맞은 곳에만 붉은 빛을 잇는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#09172f',slate='#324964',steel='#82a3bb',white='#f6ffff',teal='#007672',mint='#53ffcc',
    gold='#ffc248',sun='#fff6ae',ruby='#bb1433',red='#ff3b43',sky='#4aeaff',blue='#0477bc';

// 손목의 조종기는 내가 건 표식이 하나라도 남아 있는 동안만 켠다. 다른 표식으로 갈아 끼우면 바로 꺼진다.
function tracking(a,w,v){
  for(var i=0;i<a.marks.length;i++){
    var h=v.vu[a.marks[i]],r=h&&h.seam;
    if(r&&r.a===a&&!h.gone&&!h.u.dead&&r.keep(a,h))return true;
  }
  return false;
}
function read(c,events,i){
  var a=c.patrol,v=c.V,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[],index:a.shots.length};
  a.shots.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(e.last&&h.t==='gauge'&&h.v>0&&h.by===a.id&&w.u.side===c.u.side)a.gains.push(h.id);
    if(e.last&&h.t==='blink'&&h.id===a.id)a.landing={x:h.x*16+8,y:h.y*16+8};
    if(w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&(a.big?h.series===e.qid:h.type===(c.u.dtype||'phys'))&&h.v>0&&!w.u.veil)b.hits.push(h.id);
    if(e.last&&h.t==='status'&&h.s==='mark'&&!w.u.dead){
      var m=w.u.st.mark;
      if(m&&m.p===a.power&&m.t>0&&(!c.ally||m.by===a.id)){
        M.clasp(c,w,'st','mark',beacon);a.marks.push(h.id);
      }
    }
  }
  if(e.last&&a.marks.length)M.wearWhile(c,tracking,control);
  if(e.t!=='beat'||!b.hits.length)return;
  c.sfx(e.last?'zap':'arrow');
  if(c.calm)return;
  c.shake(e.last?.22:.1);
  for(var j=0;j<b.hits.length;j++){
    var z=v.vu[b.hits[j]];
    c.burst(z.x,z.y-.38,[red,white,a.big?gold:mint],M.compact(v)?2:4,{spd:60,up:20,life:.35});
  }
  c.light(a.cx/16-.5,a.cy/16-.5,30,red,.4,.2);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('joaquin',big),{guest:'joaquin',tier:big?5:4,own:1,
    motion:big?'정찰기 둘이 엇갈려 쏘고 손목으로 돌아오기':'정찰기가 날개를 펴고 내리쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.6).castPose(sky).sfx('leap');
      var t=M.beatTimes(c.S),mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
      if(!c.calm)c.light(c.ux,c.uy,22,sky,.4,t[0]);
      var a=M.bindCast(c,'patrol',read,{big:big,s:c.u.face<0?-1:1,shots:[],marks:[],gains:[],times:t,
        x:c.ux*16+8,y:c.uy*16+8,cx:c.cx*16+8,cy:c.cy*16+8,power:mark.p});
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      c.fx('kitePatrol',{a:a,dur:c.e.dur+1.12});
    },cancel:M.cancelCast
  });
});
function flare(g,x,y,r,col){
  place(g,x,y,.27,r);
  poly(g,col,[0,-1,.21,-.22,.86,0,.2,.2,0,1,-.2,.2,-.86,0,-.21,-.22]);
  poly(g,white,[0,-.65,.12,-.1,.6,0,.1,.12,0,.65,-.1,.12,-.6,0,-.12,-.1]);g.restore();
}
// 등판 아래 두 축에 날개를 끼운다. 날개 뒤의 작은 판은 본 날개보다 늦게 젖혀진다.
function scout(g,big,second,open,bank,heat,small){
  var trim=big?gold:mint,lens=second?sky:red,coat=second?blue:teal;
  if(!small)stroke(g,-11,0,-19-open*4-heat*2+4*Math.abs(bank),0,1,6,coat,white);
  poly(g,ink,[-14,-3,-4,-5,10,-4,17,0,10,4,-4,5,-14,3]);
  poly(g,trim,[-13,-1,-7,-2,-7,2,-13,1]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s*(.84+s*bank*.28));g.translate(0,3);
    g.rotate((1-open)*.91);
    if(!small){
      poly(g,ink,[-7,-1,-2,0,-9,10,-17,13,-14,6]);
      poly(g,coat,[-7,0,-3,0,-10,9,-15,11,-13,6]);
      poly(g,trim,[-14,10,-11,6,-7,5,-10,8]);
    }
    poly(g,ink,[-8,1,2,-3,7,-1,-2,15,-13,19,-9,10,-11,5]);
    poly(g,second?steel:white,[-7,1,3,-2,5,-.4,-3,14,-11,17,-7,9,-9,5]);
    poly(g,coat,[-4,1,3,-1,-3,12,-9,15,-6,9,-8,5]);
    poly(g,trim,[1,2,-4,12,-10,16,-8,12,-5,10]);
    if(!small){
      poly(g,ink,[-7,3,0,0,-3,7,-8,7]);
      poly(g,white,[-6,4,-2,2,-3,4,-7,6]);
      poly(g,lens,[-6,8,-5,7,-4,9,-7,11]);
    }
    g.restore();
  }
  poly(g,ink,[-11,-2,-4,-6,7,-5,17,0,7,5,-4,6,-11,2]);
  poly(g,steel,[-9,-2,-3,-5,7,-4,15,0,7,4,-3,5,-9,2]);
  poly(g,white,[-9,-2,-3,-5,7,-4,14,0,4,-2,-8,0]);
  poly(g,slate,[-8,1,-4,-2,4,-3,8,0,2,3,-4,3]);
  poly(g,trim,[-9,-1,-4,-4,-1,-3,-5,0,-1,3,-4,4]);
  oval(g,8,0,5.1,4,ink);oval(g,8,0,3.7,3.2,lens);oval(g,9,-.5,1.7,1.3,white);
  if(heat>0)flare(g,13,0,3+heat*5,lens);
}
// 출격과 선회는 미리 겨눈 칸을 따른다. 마지막 발을 쏘고 나면 자리를 옮긴 주인의 손으로 돌아온다.
function path(a,w,t,d,second,small,still,trim){
  var side=(second?1:-1)*a.s,big=a.big,up=still?1:out(t/(big?.15:.21));
  var cross=still?0:ramp((t-(big?.17:.21))/(big?.42:.30)),bank=sin(pi*cross);
  var pull=big&&!still?ramp((t-.55)/.23)-ramp((t-.78)/.16):0;
  var back=a.end?ramp((d-.15)/(big?.7:.46)):0,bow=sin(back*pi);
  var mid=a.cx+Math.max(-10,Math.min(10,(a.x-a.cx)*.4)),reach=(small?34:42)+pull*3;
  var x=mid+side*reach*(1-2*cross),y=a.cy-36-4*pull+(second?12:-11)*bank+trim*(second?.36:1);
  var px=a.x+side*9+(x-a.x-side*9)*up,py=a.y-14+(y-a.y+14)*up-9*sin(pi*up);
  var ang=Math.atan2(a.cy-py,a.cx-px);
  var home=w.x*16+8+(w.u.face<0?-4:4),end=w.y*16+8;
  var tx=px+(home-px)*back-side*11*bow,ty=py+(end-py)*back-11*bow;
  var z=(small?.64:1)*(second?1.27:big?1.62:1.53)*(.39+.61*up)*(1-.29*bank)*(1-.81*back);
  var turn=Math.atan2(end-py,home-px)-ang;
  var spin=ang+side*(1-up)*1.7+Math.atan2(sin(turn),cos(turn))*ramp(back*2)-side*bow*.18;
  return {x:tx,y:ty,trim:trim,angle:spin,z:z,open:up*(1-.35*pull)*(1-back),bank:side*bank,
    mx:tx+cos(spin)*13*z,my:ty+sin(spin)*13*z};
}
// 가속 구간에서 한 화면 안에 두 발이 들어오면 빛의 끝과 맞은 자리를 조금씩 벌려서 남긴다.
function fire(g,a,v,b,q,wing,wing2,small){
  var final=b===a.end,n=b.index;
  for(var i=0;i<b.hits.length;i++){
    var h=v.vu[b.hits[i]];if(!h||h.gone||h.u.veil)continue;
    var x=h.x*16+8+((n%3)-1)*2,y=h.y*16+4,other=wing2&&(i+n)%2;
    var start=other?wing2:wing,col=other?sky:red,fill=other?blue:ruby;
    if(wing2&&final&&!small){
      var twin=other?wing:wing2;
      stroke(g,twin.mx,twin.my,x,y,0,2.2*q,other?red:sky,white);
    }
    stroke(g,start.mx,start.my,x,y,0,(final?5.2:3.3)*q,fill,col);
    stroke(g,start.mx,start.my,x,y,0,(final?2.4:1.6)*q,col,white);
    flare(g,x,y,(small?4:final?10:7)*q,final?gold:col);
  }
}
// 두 날개가 방금 지나온 자리를 꼬리로 쓴다. 몸을 틀어도 선 끝이 앞질러 돌아서지 않는다.
function drawWing(g,o,a,k,second,small,w,t,d){
  if(!small){
    var prev=path(a,w,Math.max(0,t-.115),d-.115,second,false,false,o.trim);
    for(var s=-1;s<=1;s+=2){
      var y=s*(10*o.open+3),u=s*(10*prev.open+3);
      var x0=o.x-(10*cos(o.angle)+y*sin(o.angle))*o.z;
      var y0=o.y+(y*cos(o.angle)-10*sin(o.angle))*o.z;
      var x1=prev.x-(19*cos(prev.angle)+u*sin(prev.angle))*prev.z;
      var y1=prev.y+(u*cos(prev.angle)-19*sin(prev.angle))*prev.z;
      stroke(g,x0,y0,x1,y1,s*5+o.bank*9,3.2*o.open,second?sky:mint,white);
    }
  }
  place(g,o.x,o.y,o.angle,o.z);
  scout(g,a.big,second,o.open,o.bank,k,small);g.restore();
}
X.kind('kitePatrol',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var end=a.big?.85:.61;
  if(a.end&&(still||d>=end))return;
  // 짧은 도감에서는 잘린 윗여백만큼 선회를 낮춘다. 두 번째 기체는 교차할 때 표적을 가리지 않게 한다.
  var trim=v.skillPreview?Math.max(0,Math.min(9,v.cam.y-1)):0;
  var lead=path(a,w,t,d,false,small,still,trim),other=a.big&&path(a,w,t,d,true,small,still,trim),k=0;
  g.save();g.globalAlpha*=1-ramp((d-end+.18)/.18);
  if(!still){
    for(var i=a.shots.length-1;i>=0;i--){
      var b=a.shots[i],q=1-ramp((v.gclk-b.at)/(b===a.end?.19:.12));
      if(q<=0||small&&i<a.shots.length-1)break;
      if(!b.hits.length)continue;
      k=Math.max(k,q);fire(g,a,v,b,q,lead,other,small);
    }
    if(!small&&a.end&&d<.42){
      var up=out(d/.42);
      for(var j=0;j<a.gains.length;j++){
        var h=v.vu[a.gains[j]];if(!h||h.gone||h.u.veil||h.u.dead)continue;
        var x=h.x*16+8,y=h.y*16+6-18*up;
        stroke(g,x,y+12,x,y,4,4*(1-up),teal,mint);flare(g,x,y,4*(1-up),mint);
      }
    }
  }
  if(other)drawWing(g,other,a,k,true,small,w,t,d);
  drawWing(g,lead,a,k,false,small,w,t,d);
  g.restore();
}});
// 걸쇠의 양옆이 맞을 때 안으로 오므라들고 달릴 때는 발에 맞춰 흔들린다.
function beacon(g,a,w,v,front,name,pose,step){
  var still=v.calmN,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,walk=!still&&w.t<1?sin(pi*w.t):0;
  var strike=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,lock=still?0:1-ramp((v.gclk-a.end.at)/.44);
  place(g,0,-1.3-strike*2,(step===1?.21:-.21)*walk,.81+lock*.38);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.translate(2+lock*5-hit*2+strike,0);
    poly(g,ink,[0,1,5,-1,8,-5,8,2,0,4]);
    poly(g,a.big?gold:white,[1,1,5,0,7,-3,7,1,1,3]);
    poly(g,red,[2,2,6,0,7,-2,6,1]);g.restore();
  }
  oval(g,0,1,3.3,3.3,ink);oval(g,0,1,2.35,2.35,red);
  poly(g,white,[0,-1,1.2,1,0,3,-1.2,1]);g.restore();
}
function control(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var attack=l?sin(pi*sat(l.t)):0,walk=!still&&w.t<1?sin(pi*w.t):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var angle=h.angle-.72+(step===1?.32:-.26)*walk-.65*hit;
  if(attack){
    var dir=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=Math.atan2(sin(dir),cos(dir))*attack;
  }
  place(g,h.x,h.y,angle,h.z*(.31+.1*attack));
  if(attack&&!M.compact(v))stroke(g,10,0,45,0,-4,7*attack,red,white);
  scout(g,a.big,false,.23+.64*attack+.22*walk,walk,attack,true);g.restore();
}
M.solo.joaquin={floor:0,delay:.05,span:.82,
  scene:function(g,p){
    var a=p.patrol;if(!a||a.cut||a.end)return;
    var r=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y,p.x+s*(42+r*19),p.y-18,s*20,4*r,teal,mint);
  },
  draw:function(g,p,t,v){
    var a=p.patrol,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||v.calmN)return;
    var q=out(t),lift=sin(pi*t),h=a.landing;
    if(h){
      var x=a.x+(h.x-a.x)*q,y=a.y+(h.y-a.y)*q-16*lift;
      stroke(g,a.x,a.y,x,y,-12,4*lift,teal,mint);flare(g,x,y,6*lift,gold);
    }
    // 착지한 자리에서 조종기의 신호를 두 정찰기가 받고, 이동 중에도 손까지 따라간다.
    var rig=M.worn(v,w);
    if(!rig||rig.a!==a)return;
    for(var s=-1;s<=1;s+=2){
      var reach=(1-ramp(t))*34+4,b=w.x*16+8,c=w.y*16+6;
      stroke(g,b+reach*s,c-20*lift,b,c,12*s*lift,4*lift,s===1?sky:red,sun);
    }
  }
};
})(DS);
