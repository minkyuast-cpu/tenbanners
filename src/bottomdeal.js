// 패의 뒷면에서 뜨는 푸른 눈. 밑장을 잡는 황동 장갑과 패에 새긴 붉은 해.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#120f25',iron='#363050',slate='#6e6a91',white='#fffefa',paper='#ffeac4';
var ruby='#a01836',red='#f53239',gold='#ffbb44',brass='#99512e',sun='#fff19a';
var blue='#195da1',ice='#59d6ff',lit='#dbffff',dark='#122549',green='#155449';
function read(c,ev,i){
  var v=c.V,a=c.deal,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id],b={at:v.gclk};
  a.taps.push(b);
  if(e.last)a.end=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.tid=id;b.x=w.x*16+8;b.y=w.y*16+8;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(a.big&&h.id===a.id&&h.t==='heal'&&!h.drain&&h.v>0)b.heal=(b.heal||0)+h.v;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hit=h.v;
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
    if(h.t==='status'&&h.s==='slow'&&w.u.st.slow&&(!c.ally||w.u.st.slow.by===a.id))
      M.clasp(c,w,'st','slow',frost);
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&w.u.buffs.atk&&w.u.buffs.atk.p===h.p)
      M.clasp(c,w,'buffs','atk',band);
  }
  if(!b.hit)return;
  if(e.last){
    c.boom(a.big?'slam':'freeze').shake(a.big?.39:.26).stop(a.big?.085:.053);
    if(!c.calm)c.light(w.x,w.y,a.big?45:34,a.big?gold:ice,.72,.31);
  }else if(e.t==='beat')c.boom(a.big?'flip':'frost');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('agwi',big),{guest:'agwi',tier:big?5:4,own:1,
    motion:big?'여섯 장을 돌린 뒤 밑장을 낚아채기':'패에 새긴 푸른 눈으로 세 번 얼리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.33).castPose(big?gold:ice).sfx(big?'flip':'dark');
      var a=M.bindCast(c,'deal',read,{big:big,tid:M.castTarget(c),s:c.dx<0?-1:1,
        ox:c.ux*16+8,oy:c.uy*16+8,x:c.cx*16+8,y:c.cy*16+8,plan:M.beatTimes(c.S),span:c.e.dur,taps:[]});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('dealHand',{a:a,dur:a.span+.85});
        c.fx('wi_kr_agwi',{a:a,dur:a.span+.85});
      }
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[-8,0,-2,-2,0,-10,1.6,-2,8,0,1.6,2,0,10,-2,2]);
  poly(g,white,[-4,0,0,-5,4,0,0,5]);g.restore();
}
// 그림패는 해 뜨는 절벽과 소나무. 뒤집으면 붉은 옻칠 위에 금박 매듭이 보인다.
// 똑같은 앞뒷면은 처음 보일 때 한 번씩만 그린다. 뒤집기는 종이 두께만 남을 때까지 폭을 줄인다.
var prints=[];
function card(g,x,y,r,z,flip,small,raw){
  place(g,x,y,r,z);g.scale(Math.max(.09,Math.abs(flip)),1);
  if(!raw&&g.drawImage&&typeof document!=='undefined'){
    var id=(flip<0?1:0)+(small?2:0),c=prints[id];
    if(!c){
      c=document.createElement('canvas');c.width=40;c.height=60;
      card(c.getContext('2d'),20,30,0,2,flip<0?-1:1,small,true);
      prints[id]=c;
    }
    g.drawImage(c,-10,-15,20,30);g.restore();return;
  }
  box(g,-10,-15,20,30,ink);box(g,-9,-14,18,27,ruby);box(g,-8,-13,16,25,flip<0?red:paper);
  if(flip<0){
    box(g,-7,-12,14,23,ruby);
    poly(g,gold,[-7,0,0,-10,7,0,0,10]);poly(g,red,[-5,0,0,-8,5,0,0,8]);
    poly(g,sun,[-3,0,0,-5,3,0,0,5]);
    if(!small)for(var s=-1;s<=1;s+=2)box(g,5*s-1,9*s-1,2,2,paper);
  }else{
    oval(g,2,-6,5.5,5.5,red);oval(g,1,-7,4.2,3.6,'#ff603a');
    poly(g,ink,[-8,0,-4,-4,1,3,6,1,8,0,8,12,-8,12]);
    poly(g,iron,[-8,2,-5,-1,0,5,6,3,-4,9,-8,7]);
    poly(g,green,[-8,-4,-5,-7,0,-5,-3,-4,4,-2,-3,-1]);
    poly(g,gold,[-8,8,-1,5,5,2,8,2,-2,8,-8,10]);
    if(!small){
      box(g,1,-5,7,1,white);box(g,-8,-10,6,1.3,white);
      box(g,-6,-4,2,7,ink);box(g,-4,9,7,1,red);
    }
  }
  g.restore();
}
// 지면에서 솟은 얼음과 손목에 남은 금속 고리는 실제 약화가 사라질 때 함께 걷힌다.
function frost(g,a,w,v,front,name,pose,step){
  var t=v.calmN?0:sin((step||0)*pi*.5);
  for(var i=-1;i<=1;i+=2){
    place(g,i*3,0,i*(.25+.22*t),1);
    poly(g,dark,[-4,1,0,-6,3,-3,4,2]);poly(g,ice,[-3,1,0,-5,2,-2,3,1]);
    poly(g,lit,[-3,1,0,-5,0,0]);g.restore();
  }
}
function band(g,a,w,v){
  var t=v.calmN||!w.lunge?0:sin(w.lunge.t*pi);
  place(g,5+2*t,-7,-.3+.66*t,1);
  box(g,-3,-2,6,4,ink);box(g,-2,-1,4,2,gold);
  card(g,1,3,.32,.26,-1,true);g.restore();
}
function target(a,v){
  var w=v.vu[a.tid];return a.end&&a.end.x!=null?a.end:w&&!w.gone&&!w.u.veil?{x:w.x*16+8,y:w.y*16+8}:a;
}
// 각성의 초록 판은 한쪽씩 펴지고 아래쪽 황동 테두리에 맞은 순서대로 빛이 들어온다.
function table(g,a,b,t,d,small,still){
  var open=still?1:out((t+.03)/.33),close=still?0:ramp((d-.31)/.43);
  place(g,b.x,b.y+5,0,1);g.scale(a.s*(.19+.81*open)*(1-.86*close),.55+.45*open);
  var size=small?.85:1;g.scale(size,size);
  poly(g,ink,[-68,-9,-49,-22,49,-22,68,-9,68,14,50,27,-50,27,-68,14]);
  poly(g,brass,[-66,-9,-49,-20,49,-20,66,-9,66,13,49,25,-49,25,-66,13]);
  poly(g,gold,[-66,-9,-49,-20,49,-20,66,-9,66,10,49,22,-49,22,-66,10]);
  poly(g,green,[-63,-8,-48,-19,48,-19,63,-8,63,8,48,20,-48,20,-63,8]);
  poly(g,'#21785b',[-56,-7,-44,-15,44,-15,56,-7,56,6,44,16,-44,16,-56,6]);
  for(var i=0;i<7;i++){
    var x=i*10-30;
    poly(g,a.taps[i]&&a.taps[i].hit?sun:ink,[x-4,21,x,18,x+4,21,x,24]);
  }
  if(!small)for(i=-1;i<=1;i+=2){
    box(g,56*i-1,-3,3,6,gold);box(g,56*i-3,-1,7,2,gold);
  }
  g.restore();
}
X.kind('wi_kr_agwi',{L:0,draw:function(g,p,f,time,v,x,y){
  if(!p.a){card(g,x,y,p.dx*.3,p.up?1.4:1,p.up?-1:1,p.lean,true);return;}
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.74)return;
  var b=target(a,v);
  g.save();g.globalAlpha*=1-ramp((d-.32)/.42);
  if(a.big)table(g,a,b,t,d,small,still);
  else{
    var q=still?1:out((t+.04)/.29),wide=a.end&&a.end.hit?1:0;
    place(g,b.x,b.y+6,0,q);
    oval(g,0,0,27+13*wide,6+4*wide,dark);
    oval(g,0,-1,24+12*wide,5+3*wide,blue);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      for(var i=0;i<a.taps.length;i++)if(a.taps[i].hit){
        var h=still?1:out((v.gclk-a.taps[i].at+.02)/.14),x=i*10+11;
        poly(g,blue,[x-8,1,x+10,-(10+7*i)*h,x+4,1]);
        poly(g,ice,[x-6,0,x+10,-(10+7*i)*h,x,0]);
        poly(g,lit,[x-6,0,x+10,-(10+7*i)*h,x-4,0]);
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 은박 눈 두 개를 새긴 커다란 접이식 검은 패. 날이 하나씩 뽑힐 때마다 눈이 가늘어진다.
function gaze(g,a,b,t,d,small,still){
  var k=a.taps.length,last=a.taps[k-1],u=still?1:out((t+.026)/.18);
  var blink=still||!last?0:1-ramp((t+a.at-last.at)/.14);
  for(var i=-1;i<=1;i+=2){
    place(g,b.x+a.s*i*(4+20*u),b.y-35-3*u,0,u*(small?.76:1));g.scale(a.s*i,1);
    g.rotate(-.09-.1*u);
    poly(g,ink,[-25,-15,26,-13,32,-5,25,0,35,8,19,9,23,15,-21,13,-25,4]);
    poly(g,blue,[-23,-13,24,-11,27,-8,21,0,29,7,14,7,16,12,-19,11,-23,4]);
    poly(g,dark,[-22,-11,21,-10,19,-1,24,6,-19,9]);
    box(g,-19,-10,12,1.5,ice);
    g.scale(1,.96-.68*blink);
    poly(g,ice,[-21,2,-10,-6,5,-7,22,-3,11,5,-6,7]);
    poly(g,white,[-20,2,-7,-3,16,-3,6,4,-6,5]);
    oval(g,-3,0,6,6,blue);oval(g,-3,0,3.6,5,ink);oval(g,-5,-2,1.7,1.7,white);
    g.restore();
  }
  for(i=0;i<3;i++){
    if(a.taps[i])continue;
    var h=still?.19:ramp((t-a.plan[i]+.19)/.19),s=(i-1)*a.s;
    var x=b.x+s*27*(1-h),y=b.y-25+25*h;
    stroke(g,x+s*6,y-12,x,y+5,0,4,blue,white);
    card(g,x,y,s*(.52-.3*h),.56+.12*h,still?-1:cos(h*pi),small);
  }
}
// 네 마디가 따로 접히는 장갑. 손가락 끝이 먼저 닿고 나서 엄지가 밑장을 걸어 채 간다.
function glove(g,snap,curl,small){
  box(g,-12,-30,24,20,ink);box(g,-10,-28,20,16,ruby);box(g,-8,-28,7,15,red);
  poly(g,ink,[-14,-17,14,-17,19,-4,18,10,-18,10,-20,-6]);
  poly(g,iron,[-12,-15,12,-15,17,-4,16,8,-16,8,-18,-6]);
  poly(g,slate,[-12,-15,12,-15,16,-5,13,-2,2,-10,-14,-1]);
  box(g,-16,-19,32,8,ink);box(g,-15,-18,30,6,brass);box(g,-15,-18,30,4,gold);
  box(g,-12,-18,13,1.5,sun);
  for(var j=0;j<5;j++){
    var thumb=j===4,x=thumb?-16:(j-1.5)*9,y=thumb?-2:5;
    var r=thumb?.9-.62*curl:(1.5-j)*(.24-.08*snap-.2*curl);
    var len=(thumb?14:[18,23,21,16][j])*(1-.59*curl);
    place(g,x,y,r,1);
    box(g,-5,-1,10,len+3,ink);box(g,-3.7,0,7.4,len,brass);box(g,-3.7,0,5.4,len,gold);
    box(g,-3.7,len*.46,7.4,2,ink);box(g,-3.7,len*.46,5.4,1,red);
    box(g,-3.2,-1,6.4,3,sun);
    if(!small)box(g,-3,len*.6,1.6,len*.32,white);
    g.restore();
  }
  poly(g,ink,[-12,-2,0,-12,12,-2,0,10]);
  poly(g,gold,[-10,-2,0,-10,10,-2,0,8]);
  poly(g,ruby,[-8,-2,0,-8,8,-2,0,6]);poly(g,red,[-8,-2,0,-8,2,0,0,6]);
  poly(g,sun,[-5,-3,0,-7,-2,-2]);
}
function deal(g,a,b,t,d,small,still){
  var open=still?1:out((t+.02)/.28),end=a.end&&a.end.hit;
  var slip=still?.94:ramp((t-a.plan[3])/(a.span-.12-a.plan[3]));
  var rise=still?1:ramp((t-a.span+.57)/.23),drop=still?.78:ramp((t-a.span+.19)/.19);
  var catchIt=still?0:end?ramp(d/.16):0,pull=still?0:end?ramp((d-.14)/.45):0;
  var x=17*slip+19*(1-drop)+28*pull,y=-36+25*drop-38*pull;
  place(g,b.x,b.y,0,1);g.scale(a.s,1);
  if(!small){
    g.save();g.globalAlpha*=.18*open;
    poly(g,sun,[-40,-46,-28,-46,44,20,-63,20]);g.restore();
    place(g,-34,-52+6*open,-.06,open);
    box(g,-2,-25,4,19,ink);
    poly(g,ink,[-13,2,-7,-8,7,-8,13,2,12,5,-12,5]);
    poly(g,green,[-11,2,-6,-6,6,-6,11,2]);box(g,-8,-3,13,2,gold);
    oval(g,0,4,10,3,gold);oval(g,0,4,8,2,white);g.restore();
  }
  // 3장씩 두 번 부채처럼 날아간다. 맞은 장만 초록 판 위의 양쪽으로 흩어진다.
  for(var i=0;i<6;i++){
    var h=a.taps[i],j=i%3-1,s=i<3?-1:1,flight=still?.7:ramp((t-a.plan[i]+.34)/.34);
    if(!h&&flight<=0||h&&!h.hit)continue;
    var u=h?still?1:out((a.at+t-h.at)/.27):0;
    var xx=-33*(1-flight)+(6*j+39)*s*u,yy=4*(1-flight)-sin(pi*flight)*(30+10*j)+(j*10-5)*u;
    place(g,xx,yy,s*(.35+flight*2.8+u+.36*j),.51-.21*u);
    g.globalAlpha*=1-ramp((t-a.span+.2)/.22);
    card(g,0,0,0,1,cos(flight*pi),small);g.restore();
  }
  // 밑장이 쌓인 패보다 먼저 보이지 않도록 옆면부터 드러낸다.
  var slide=-30+47*slip;
  card(g,slide+28*pull,12-42*pull,.1+.23*slip-.62*pull,1.08*(1-.3*pull),1,small);
  for(i=0;i<4;i++){
    place(g,-30,12-i*2,.1,.98);g.scale(1,.73);
    if(i<3){
      box(g,-10,-15,20,30,ink);box(g,-9,-14,18,28,i===1?paper:red);
    }else card(g,0,0,0,1,-1,small);
    g.restore();
  }
  if(rise>0){
    place(g,x,y-8*(1-rise),.23-.21*drop+.36*pull,.84+.17*drop);
    g.globalAlpha*=rise;
    glove(g,drop,catchIt,small);g.restore();
  }
  g.restore();
}
// 7연타에서 실제로 회복된 패만 판에서 돌아온다. 체력이 이미 가득 찼으면 손으로 돌아올 패도 없다.
function contact(g,a,v,b,i,d,small,still){
  if(b.x==null||d>.54)return;
  var last=b===a.end;
  if(b.heal){
    var w=v.vu[a.id];
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      var f=still?.88:out(d/.54),x=b.x+(w.x*16+8-b.x)*f,y=b.y+(w.y*16+5-b.y)*f;
      g.save();g.globalAlpha*=1-ramp((d-.37)/.17);
      place(g,x,y-21*sin(f*pi),f*3,.37+(last?.14:0));
      card(g,0,0,0,1,-1,true);
      box(g,-6,-2,12,4,white);box(g,-2,-6,4,12,white);
      g.restore();g.restore();
    }
  }
  if(!b.hit||d>(last?.44:.16))return;
  var q=still?.48:d/(last?.44:.16),u=out(q),z=last?1:.52,C=a.big?gold:ice;
  place(g,b.x,b.y+3,0,z);
  g.globalAlpha*=1-ramp(q);
  for(var j=0;j<(small?4:8);j++){
    var r=j*pi/(small?2:4)+i*.28,dx=cos(r),dy=sin(r);
    var range=(j%2?29:41)*(1+u*.32);
    stroke(g,dx*14*u,dy*14*u,dx*range,dy*range,0,5,C,white);
  }
  spark(g,0,0,1.55*(1-.65*u),C);
  if(last&&a.loss){
    for(j=0;j<(small?2:4);j++){
      var side=j%2?-1:1;
      place(g,side*(16+u*(12+4*j)),u*(j*9-15),q*pi,1);
      poly(g,paper,[-3,-2,3,-2,2,2,-3,2]);box(g,-3,-2,5,1,red);g.restore();
    }
  }
  g.restore();
}
X.kind('dealHand',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;
  if(a.cut)return;
  var b=target(a,v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.72)return;
  g.save();g.globalAlpha*=1-ramp((d-.29)/.43);
  if(a.big)deal(g,a,b,t,d,small,still);
  else gaze(g,a,b,t,d,small,still);
  for(var i=a.taps.length-1;i>=0;i--){
    var h=a.taps[i],age=v.gclk-h.at;if(age>.54)break;
    if(!small||i===a.taps.length-1)contact(g,a,v,h,i,age,small,still);
  }
  g.restore();
}});
// 마지막에 남은 패가 모서리부터 들려 올라갔다가 사라진다.
M.solo.agwi={floor:1,delay:.05,span:.76,
  scene:function(g,p){
    var a=p.deal;if(!a||a.cut||a.end)return;
    stroke(g,a.ox,a.oy+6,p.tx-25*a.s,p.ty+11,10,3,ink,a.big?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.deal;if(!a||a.cut||!a.end||!a.end.hit)return;
    for(var i=-1;i<=1;i+=2){
      var u=out(t),x=a.end.x+a.s*i*(34+17*u),y=a.end.y+11-30*sin(pi*t)+14*t;
      card(g,x,y,i*(u*2+.26),.43-.19*u,cos(t*pi*3),true);
      spark(g,x,y-8,.29,gold);
    }
  }
};
})(DS);
