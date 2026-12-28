// 감긴 전깃줄을 풀며 날아가는 두 바퀴. 각성하면 두 발과 손목에 바퀴가 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111834',steel='#394771',indigo='#4035a1',blue='#137cec',ice='#38f4ff',white='#f0ffff',gold='#ffcf5d';
function pos(x,y){return {x:x*16+8,y:y*16+8};}
function read(c,ev,i){
  var a=c.arc,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  a.end=v.gclk;a.near=pos(e.from[0],e.from[1]);
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side){
    a.tid=id;a.target=pos(w.x,w.y);
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='leap')a.behind=pos(h.x,h.y);
      if(a.big)M.wearEvent(c,ev,i,'atk',runner);
    }else if(h.id===id&&h.by===a.id&&a.target){
      if(h.t==='hit'&&h.type!=='reflect'&&h.v>0)a.hit=h.v;
      if(h.t==='wiHold'){
        a.hold={id:id,until:w.u._wHoldT};
        if(c.fangArt)c.fangArt.dur=Math.max(c.fangArt.dur,c.fangArt.t+h.dur+v.gdt);
      }
    }
  }
  if(a.hit){
    c.boom(a.big?'sasukeBirds':'stibuClang').sfx('slash').shake(a.big?.31:.2).stop(a.big?.068:.044);
    c.light(w.x,w.y,a.big?42:31,ice,.62,.32);
    if(a.big&&!v.calmN)c.wash(ink,.08,.55);
  }
}
[false,true].forEach(function(big){
  var id=D.wiUlt('hannibal',big),old=D.SKFX[id];
  X.reg(id,{tier:big?5:4,guest:'hannibal',own:1,
    motion:big?'번개 바퀴를 발과 손에 감기':'두 바퀴를 던져 전깃줄로 묶기',
    cast:function(c){
      old.cast(c);
      var o=c.e.from||c.o;
      var a=M.bindCast(c,'arc',read,{big:big,span:c.e.dur,tid:M.castTarget(c),s:c.s,
        origin:pos(c.ux,c.uy),near:pos(o[0],o[1]),aim:pos(c.cx,c.cy)});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('stormTrack',{a:a,dur:a.span+1.14});
        // wi_fx2의 번개 덫과 같이, 실제로 붙잡힌 적에게만 고리를 한 벌 그린다.
        c.fangArt=c.fx('stormCable',{a:a,dur:a.span+1.27});
      }
    },cancel:M.cancelCast
  });
});
// 한 가닥 안에 두 번 꺾인 갈래가 있다. 작은 장비에서는 앞쪽 한 가닥만 보인다.
function arc(g,x,y,tx,ty,t,w,small){
  var dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);if(d<.4)return;
  var h=Math.min(d*.15,7)*(.69+.28*sin(t));
  place(g,x,y,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);g.lineTo(.24*d,-h*.72);g.lineTo(.46*d,h);
  g.lineTo(.54*d,-h);g.lineTo(.72*d,h*.51);g.lineTo(d,0);
  if(!small&&d>19){
    g.moveTo(.24*d,-h*.72);g.lineTo(.35*d,-2.2*h);g.lineTo(.45*d,-1.8*h);
    g.lineTo(.52*d,-2.44*h);
  }
  g.lineJoin='bevel';g.lineWidth=w*3.4;g.strokeStyle=indigo;g.stroke();
  g.lineWidth=w*2.25;g.strokeStyle=ice;g.stroke();g.lineWidth=w;g.strokeStyle=white;g.stroke();
  g.restore();
}
// 3개의 굽은 구리판을 물린 축. 제자리의 안쪽 축과 회전하는 바깥 날을 나눈다.
function coil(g,x,y,r,z,big,small){
  place(g,x,y,0,z);
  oval(g,0,0,12.8,12.8,ink);oval(g,0,0,11.4,11.4,ice);
  oval(g,0,0,9.9,9.9,steel);oval(g,0,0,8.2,8.2,ink);
  g.save();g.rotate(r);
  for(var j=0;j<3;j++){
    g.rotate(2*pi/3);
    poly(g,big?gold:blue,[1,-3,5,-10,10,-6,7,-6,6,1,2,3]);
    poly(g,big?white:ice,[2,-2,5,-9,8,-7,5,-6,5,-1]);
    if(!small){
      poly(g,white,[-2,-12,2,-12,4,-10,-3,-11]);
      poly(g,indigo,[-4,-5,-1,-9,3,-8,0,-5,-3,-3]);
    }
  }
  g.restore();
  oval(g,0,0,4.2,4.2,ink);oval(g,0,0,2.9,2.9,blue);oval(g,-.45,-.52,1.9,1.9,white);
  g.restore();
}
// 실제 발이 닿은 칸까지만 흔적이 남는다. 벽에 막혀 뒤로 못 넘었을 때는 앞에서 멈춘다.
function trail(g,o,b,q,t,small){
  place(g,o.x,o.y+5,Math.atan2(b.y-o.y,b.x-o.x),1);
  var len=Math.hypot(b.x-o.x,b.y-o.y),x=len*q;
  for(var j=-1;j<=1;j+=2){
    var y=j*4;
    poly(g,ink,[0,y,x*.68,y-1.8,x,y-1,x+2,y+1,x*.31,y+1]);
    poly(g,ice,[0,y,x*.68,y-.8,x+1,y,x*.35,y+.55]);
  }
  if(!small)for(var i=0;i<x;i+=9){
    place(g,i,0,0,.85+.15*sin(i+t));
    poly(g,blue,[-4,-4,0,-4,4,0,0,4,-4,4,0,0]);
    poly(g,white,[-1,-4,1,-4,5,0,1,4,-1,4,3,0]);g.restore();
  }
  g.restore();
}
function live(v,a){
  var w=v.vu[a.id];
  return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
X.kind('stormTrack',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d>=1.1)return;
  g.save();g.globalAlpha*=1-ramp((d-.37)/.73);
  trail(g,a.origin,a.near,still||a.end!=null?1:out(t/a.span),t*15,small);
  if(a.behind)trail(g,a.near,a.behind,still?1:out(d/.14),t*18,small);
  if(a.hit&&!small){
    var h=out(d/.71),z=a.big?1:.76;
    for(var i=0;i<(a.big?8:4);i++){
      var r=pi*(.125+i*(a.big?.25:.5));
      place(g,a.target.x,a.target.y+5,0,z);g.scale(1,.66);g.rotate(r);
      var len=15+22*h;
      poly(g,blue,[6,1,12,-2,len*.57,0,len,-4,len*.6,3,13,0,9,2]);
      poly(g,white,[9,1,12,-1,len*.61,1,len,-4,len*.61,2,12,0]);
      g.restore();
    }
  }
  g.restore();
}});
//  묶인 적은 끌려간 뒤에도 따라가고 풀린 자리에는 전깃줄을 남기지 않는다.
function trap(g,a,v,small,t){
  var k=a.hold,w=k&&v.vu[k.id];
  if(!w||w.gone||w.u.dead||w.u.veil||k.until!==w.u._wHoldT||k.until<=v.sim.t)return;
  var x=w.x*16+8,y=w.y*16+9;
  for(var j=-1;j<=1;j+=2){
    var dx=j*(9+sin(t*7)*.76);
    arc(g,x+j*6,y+4,x+dx,y-9,t*17+j,.8,true);
    if(!small)coil(g,x+dx,y-9,t*j*4,.22,a.big,true);
  }
  arc(g,x-6,y+4,x+6,y+4,t*13,.72,true);
}
X.kind('stormCable',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var w=v.vu[a.tid],small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at;
  var d=a.end==null?0:v.gclk-a.end;
  if(w&&!w.gone&&!w.u.veil&&d<.89){
    var x=w.x*16+8,y=w.y*16+5,q=still?.7:out(d/.36),back=still?0:ramp((d-.38)/.49);
    g.save();g.globalAlpha*=1-back;
    for(var j=-1;j<=1;j+=2){
      var z=(a.big?2*pi:pi*.43)*q+j*pi*.5;
      var tx=x+cos(z)*(a.big?40:29),ty=y+sin(z)*(a.big?28:30);
      var u=v.vu[a.id],hx=u.x*16+8,hy=u.y*16+9;
      tx+=(hx-tx)*back;ty+=(hy-ty)*back;
      arc(g,hx,hy,tx,ty,t*19+j,small?.88:1.3,small);
      coil(g,tx,ty,j*t*16,(small?.52:a.big?.83:1)-.25*back,a.big,small);
    }
    g.restore();
    if(a.big&&a.hit&&!small&&d<.58){
      g.save();X.KINDS.killua_hops.draw(g,{tid:a.tid,n:6,gap:.045,dur:.58},d/.58,time,v);g.restore();
    }
  }
  if(a.hold)trap(g,a,v,small,t);
}});
// 발뒤꿈치 바퀴와 팔목의 축을 하나의 줄로 잇는다. 달릴 때 풀린 줄을 평타의 방향으로 던진다.
function runner(g,a,w,v,front,name,pose,step){
  var small=M.compact(v),still=v.calmN,l=!still&&w.lunge,kick=l?sin(pi*l.t):0;
  var run=still?0:step?1:w.t<1?.68:0,t=still?0:v.gclk-a.end,wind=run+.48*kick;
  if(!front){
    var tail=10+9*wind;
    place(g,-3,-5-kick,.24*wind+.06*sin(t*6),1);
    poly(g,ink,[2,2,-6,1,-tail,-6,-tail+6,-5,-tail-1,-10,-3,-5]);
    poly(g,blue,[0,1,-5,0,-tail+3,-5,-tail+8,-3,-tail+2,-8,-4,-4]);
    poly(g,ice,[-1,0,-4,-1,-tail+4,-5,-tail+11,-2,-tail+4,-7,-3,-3]);
    poly(g,white,[-1,-1,-2,-3,-tail+7,-5]);
    g.restore();
    arc(g,-3,-1,-tail,1.3*sin(t*11),t*14,.72,true);
    return;
  }
  var dx=pose==='atk'?4.6:pose==='hit'?2.1:3.2,dy=pose==='atk'?-5.5:pose==='cast'?-7:-4.2;
  var mx=dx+kick*(l&&l.dx||0)*(w.u.face<0?-1:1)*10,my=dy+kick*(l&&l.dy||0)*10;
  if(kick)arc(g,dx,dy,mx,my,t*21,.93,true);
  coil(g,mx,my,t*8+kick*4,.23+.16*kick,true,small);
  for(var j=-1;j<=1;j+=2){
    var x=j*(2+run*1.7),y=-.94-(j<0?run:0);
    if(run&&!small)arc(g,x,y,x-7*run,y-.45,t*11,.53,true);
    coil(g,x,y,t*(4+run*10),.17,true,true);
  }
}
M.solo.hannibal={floor:1,delay:.54,span:.73,
  scene:function(g,p){
    var a=p.arc;if(!a||a.cut||a.end!=null)return;
    coil(g,p.x,p.y-7,p.t*14,.64,a.big,false);
  },
  draw:function(g,p,t,v){
    var a=p.arc;if(!a||!a.hit||!live(v,a)||M.compact(v))return;
    var w=v.vu[a.tid];
    if(!w||w.gone||w.u.veil)return;
    g.save();X.KINDS.killua_claw.draw(g,{dur:.73},t,v.time,v,w.x*16+8,w.y*16+7);g.restore();
  }
};
})(DS);
