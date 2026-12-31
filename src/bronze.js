// 아킬레우스. 분노의 창은 한꺼번에 펴고, 트로이의 분노는 두 말이 번갈아 달려들며 창을 내민다.
(function(D){
'use strict';
var T=D.bronze={},M=D.ultMotion,P=M.pen,stamp=P.stamps(true);
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,out=P.out,ramp=P.ramp,rect=P.rect;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#24152b',night='#253856',red='#ea3434',wine='#8d1832',bronze='#ac511c',gold='#ffbd43',sun='#fff094',white='#fffde4',ice='#a4f3ff';
// 첫 타는 wiStab을 내지 않는다. 다섯 타가 끝나기 전에 적이 다 쓰러지면 거기서 멈춘다.
T.flurry=function(events,i){
  var e=events[i],ids=[],guard,split;
  for(var j=i+1;j<events.length&&ids.length<5;j++){
    var h=events[j];
    if(M.beatBoundary(h.t)||h.t==='wiCon')break;
    // 보호막이 깨지면 shd와 hit가 같은 한 자루에서 나온다.
    if(h.t==='shd'&&h.id!==e.id){guard=h.id;ids.push(h.id);}
    if(h.t==='hit'&&h.by===e.id&&!/^(reflect|poison|burn)$/.test(h.type)){
      if(guard!==h.id)ids.push(h.id);
      else split=h.id;
      guard=null;
    }
    if(h.t==='wiStab'&&h.id===e.id){
      // 첫 창이 막을 남김없이 쓰고 둘째가 몸에 닿아도 shd, hit가 잇따른다.
      if(h.i===0&&ids.length===1&&split===h.tid)ids.push(h.tid);
      guard=null;
    }
  }
  return Object.assign({},e,{thrusts:ids});
};
T.start=function(c,big){
  var dur=big?c.S.beats[0]+.82:1.04;
  if(!c.calm&&c.v)c.windup=c.v.skp;
  var a=M.bindCast(c,'bronze',null,{big:big,x:c.ux,y:c.uy,s:c.s0,marks:[],cancel:false,fin:false});
  c.fx('bronze',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:dur,a:a});
};
T.tap=function(c,last){
  var a=c.bronze,ids=a.big?c.ids:c.e.thrusts||c.ids,n=a.marks.length;
  if(!ids||!ids.length||a.cancel)return;
  for(var i=0;i<ids.length;i++){
    var id=ids[i],v=c.V.vu[id];
    if(!v||v.gone||v.u.veil||v.u.side===c.u.side)continue;
    var x=v.x,y=v.y;
    a.marks.push({id:id,x:(x-a.x)*16,y:(y-a.y)*16-2,at:c.V.gclk});
  }
  if(a.marks.length===n)return;
  a.fin=last;
  if(!last||ids.length>1)c.sfx('slash');
  if(!last){c.light(x,y,18,gold,.36,.09);return;}
  c.boom('crit').light(x,y,a.big?44:36,sun,.74,.27);
  if(!c.calm)c.shake(a.big?.39:.29).stop(a.big?.08:.065);
};
T.cancel=function(c){
  c.bronze.cancel=true;
  M.cancelCast(c);
};
// 비스듬히 세운 둥근 청동 방패. 테의 못과 가운데 둥근 쇠가 같이 돌아간다.
function shield(g){
  oval(g,-2,0,14,15,ink);oval(g,0,0,14,15,ink);
  oval(g,0,0,12.9,13.8,gold);oval(g,0,0,11.5,12.4,bronze);
  oval(g,0,0,10.6,11.2,night);
  for(var i=0;i<8;i++){
    var a=i*pi/4;
    oval(g,cos(a)*12,sin(a)*12.9,.8,.8,sun);
    place(g,0,0,a,1);
    poly(g,i%2?gold:sun,[1,-2,9.7,0,1,2]);g.restore();
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,4,4,bronze);oval(g,-.8,-1,3,3,gold);
  oval(g,-1,-2,1.6,1.3,white);
}
// 크산토스와 발리오스. 앞다리는 발굽을 먼저 걷고, 고삐와 갈기는 달려드는 쪽 반대로 흐른다.
function hoof(g,c){
  poly(g,ink,[-3,-1,2,-1,4,7,-1,13,-4,12,0,6]);
  poly(g,c,[-2,-1,1,-1,3,7,-1,12,-2,11,1,6]);
  poly(g,gold,[-3,10,0,11,-2,14,-5,13]);
}
function horse(g,s,wave){
  poly(g,wine,[-4,-10,-12,-9,-21,-5,-15,-5,-23,3+wave*3,-11,0,-18,9,-1,3]);
  poly(g,red,[-4,-10,-15,-9,-21,-6+wave*3,-10,-7,-18,0,-6,-3]);
  for(var j=1;j>=0;j--){
    var d=(j?-1:1)*wave;
    place(g,0,6,-.7-.65*d,.9);
    var c=s<0?(j?ice:white):(j?'#576e91':night);
    stamp(g,c,-6,-2,11,17,hoof,c);g.restore();
  }
  stamp(g,s<0?'pale':'dark',-15,-17,31,30,steed,s);
  stroke(g,9,2,-19,9+wave*3,7,2,red,gold);
}
function steed(g,s){
  var pale=s<0,c=pale?white:night,h=pale?ice:'#576e91';
  poly(g,ink,[-14,10,-11,-1,-5,-10,-6,-16,0,-12,5,-12,8,-7,15,1,12,5,8,5,2,1,3,8,-4,12]);
  poly(g,c,[-13,9,-10,-1,-4,-9,-5,-14,0,-11,4,-11,7,-6,14,1,12,4,9,4,1,-1,2,7,-4,10]);
  poly(g,h,[-13,9,-7,1,-3,-4,-3,5,1,7,-4,10]);
  poly(g,gold,[-10,0,-4,4,2,3,2,6,-5,7,-11,3]);
  poly(g,red,[-4,-8,5,-10,6,-8,0,-7,9,1,11,-2,13,0,9,4]);
  poly(g,ink,[0,-7,5,-6,3,-4]);oval(g,3,-5,1,1,pale?bronze:ice);
  oval(g,12,1,.9,.7,ink);oval(g,-4,5,1.6,1.6,sun);
}
// 투구 깃을 뒤로 길게 빼고 눈과 코, 뺨을 가르는 홈을 비워 옆모습을 살린다.
function helm(g){
  poly(g,ink,[-20,6,-20,-7,-17,-15,-10,-21,-3,-23,6,-23,13,-20,10,-9,0,-8,-8,-5,-13,1,-13,-5]);
  poly(g,wine,[-18,2,-18,-8,-14,-16,-6,-21,5,-22,11,-19,9,-10,-3,-10,-11,-5,-11,-10]);
  poly(g,red,[-18,-3,-15,-13,-8,-19,-2,-21,5,-21,11,-19,10,-14,0,-15,-8,-13,-14,-8,-12,-13]);
  poly(g,'#ff8150',[-14,-13,-7,-20,-1,-22,6,-22,11,-19,0,-20,-2,-16,-2,-20,-7,-18,-6,-14,-9,-17]);
  poly(g,sun,[-13,-11,-8,-17,-2,-20,5,-20,10,-18,9,-16,5,-18,-1,-18,-7,-16]);
  poly(g,ink,[-13,5,-11,-6,-7,-11,1,-13,9,-11,12,2,9,1,9,12,1,9,-4,5]);
  poly(g,bronze,[-11,4,-9,-6,-6,-10,1,-12,8,-10,10,0,7,-1,7,10,1,7,-4,3]);
  poly(g,gold,[-9,2,-8,-5,-4,-10,0,-11,7,-10,9,-2,3,-3,4,7,0,5,-3,-1]);
  poly(g,sun,[-5,-6,0,-11,7,-10,9,-4,6,-6,5,-9,2,-6]);
  poly(g,ink,[-3,-4,9,-2,11,5,8,5,7,0,4,2,6,9,0,1,1,-2]);
  poly(g,white,[2,-1,7,0,3,1]);
  rect(g,-7,-4,2,2,sun);rect(g,2,-10,4,2,white);
}
// 갑옷 아래로 뒷발은 버티고 앞무릎만 내밀어 찌른다.
function armour(g){
  poly(g,ink,[-10,-11,3,-13,11,-9,10,-1,6,5,12,13,-16,11,-9,0]);
  poly(g,bronze,[-8,-9,4,-12,9,-8,7,1,-7,3]);
  poly(g,gold,[-5,-9,4,-11,9,-7,8,-4,4,-2,5,1,-3,1,1,-3]);
  poly(g,sun,[3,-10,8,-8,9,-5,5,-6]);
  poly(g,red,[-7,3,5,3,10,11,2,11,0,7,-1,11,-9,10,-7,6,-12,9]);
  rect(g,-7,2,14,2,ink);rect(g,1,2,4,2,sun);
}
function greave(g){
  poly(g,ink,[-4,0,5,0,2,12,7,15,7,17,-3,17]);
  poly(g,bronze,[-3,0,3,0,1,13,6,16,-2,16]);
  poly(g,gold,[-3,3,3,2,0,13,-2,11]);rect(g,-2,3,4,2,sun);
}
function warrior(g,lunge,flap){
  var x=-3+7*lunge;
  oval(g,0,26,27,3,'#19132880');
  for(var s=-1;s<=1;s+=2){
    place(g,s*7,9,-s*(.18+.25*lunge),1.08);
    stamp(g,'leg',-5,-1,13,19,greave);g.restore();
  }
  place(g,x,0,-.06+.23*lunge,1);
  var h=8-18*lunge+flap;
  poly(g,wine,[1,-10,-16,-14,-47,h-8,-37,h-6,-55,h+10,-27,h+4,-33,h+14,-5,9]);
  stroke(g,2,-9,-53,h+3,12,19,red,'#ff6242');
  stroke(g,-3,-6,-47,h+8,6,3,gold,sun);
  stamp(g,'body',-17,-14,30,28,armour);
  place(g,2,-20,-.08+.12*lunge,1.13);
  stamp(g,'helm',-21,-24,35,37,helm);g.restore();
  place(g,-11,-1,-.4+.6*lunge,1.07);g.scale(.61+.31*lunge,1);
  stamp(g,'shield',-17,-16,32,32,shield);
  g.restore();g.restore();
}
// 긴 날의 등과 홈, 자루를 감싼 술. 큰 창에는 중앙 능선이 한 겹 더 있다.
function point(g,big){
  poly(g,ink,[-22,0,-14,-4,-16,-8,-4,-7,19,0,-4,7,-16,8,-14,4]);
  poly(g,big?ice:gold,[-20,0,-12,-4,-14,-7,-4,-6,16,0,-4,6,-14,7,-12,4]);
  poly(g,white,[-18,0,-11,-4,-14,-7,-4,-6,16,0]);
  poly(g,big?night:bronze,[-17,0,11,0,-5,4,-12,5]);
  poly(g,gold,[-19,0,-8,-2,13,0,-8,2]);
  poly(g,wine,[-21,-2,-18,-1,-21,6,-33,12,-31,8,-41,10,-27,3]);
  stroke(g,-18,-1,-39,8,3,5,red,gold);
  rect(g,-22,-3,4,6,bronze);rect(g,-21,-3,2,4,sun);
}
function burst(g){
  for(var i=0;i<8;i++){
    place(g,0,0,i*pi/4+.19,i%2?.58:1);
    poly(g,red,[2,0,9,-4,29,0,10,4]);
    poly(g,sun,[0,-4,30,0,0,4]);
    poly(g,white,[0,-6,17,0,0,6]);g.restore();
  }
}
// 다섯 자루는 같은 순간 표적을 뚫고 펼쳐진다. 추격은 말의 높이에서 내려오고 마지막만 손에서 곧게 뻗는다.
function spear(g,a,m,i,age,calm,small,x,y){
  var big=a.big,main=a.fin&&i===a.marks.length-1;
  var q=calm?.87:out(age/(main?.22:big?.084:.17)),back=ramp((age-(main?(big?.28:.41):big?.04:.18))/(main?.35:big?.15:.22));
  if(back>=1)return;
  var j=i%2?1:-1;
  var r=Math.atan2(m.y-y,m.x-x)+(big||main?0:j*(i<2?.74:.37));
  var len=Math.hypot(m.x-x,m.y-y),reach=(main?big?67:50:big?19:i<2?28:37)*q;
  var w=main?big?1.5:1.2:.63,tail=-len+(main?-10:q*17);
  place(g,m.x,m.y,r,1);g.globalAlpha*=1-back;
  if(!small)stroke(g,tail-7,0,reach+26*w,0,0,14*w,big?red:bronze,sun);
  rect(g,tail,-3*w,reach-tail,6*w,ink);
  rect(g,tail+1,-2*w,reach-tail,4*w,main?gold:bronze);
  rect(g,tail+1,-2*w,reach-tail,1.6*w,white);
  place(g,reach,0,0,w);
  stamp(g,main&&big?'silver':'gold',-42,-9,62,22,point,main&&big);g.restore();
  if(main){
    place(g,-len,0,0,1);
    poly(g,ink,[-10,-4,3,-5,6,-2,5,5,-12,6]);
    poly(g,bronze,[-10,-3,3,-4,5,0,3,4,-11,5]);
    for(var k=-4;k<=2;k+=3){
      rect(g,k,-3,2,7,gold);rect(g,k,-3,2,3,sun);
    }
    g.restore();
  }
  if(!calm&&(main||big)&&age<(main?.24:.12)){
    var z=age/(main?.24:.12);
    place(g,0,0,.17*q,(main?big?1.45:1:.47)*(.66+.62*q));g.globalAlpha*=1-z*z;
    stamp(g,'burst',-32,-32,64,64,burst);g.restore();
  }
  g.restore();
}
D.skfx.kind('bronze',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,n=a.marks.length;if(!M.visibleCaster(v,a)||!a.big&&!n)return;
  var calm=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,d=n?v.gclk-a.marks[n-1].at:0;
  var end=a.fin?ramp((d-(a.big?.39:.62))/.38):0,k=calm?1:out(t/.13);
  var pulse=n?1-ramp(d/.14):0;
  var push=calm?.72:a.fin?out(d/.14)-ramp((d-(a.big?.32:.43))/.32):k*.1+.28*pulse;
  // 화면 가장자리에서 붉은 깃과 코가 잘리지 않게 몸을 안으로 들인다.
  var room=a.s>0?x-v.cam.x:v.cam.x+v.W/v.k-x;
  var anchor=Math.max(-40,Math.min(0,31-room))+5*push;
  place(g,x,y,0,1);
  try{
    g.globalAlpha*=1-end;
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        var rush=calm?0:a.fin?push:n&&(n%2?-1:1)===s?1-ramp(d/.2):0;
        // 글자에 머리가 묻히지 않게 두 말은 창이 들어갈 때마다 표적 양옆으로 치고 나온다.
        var hx=calm?29:-10+25*k+3*n+13*rush+34*end,hy=s*(29+3*push)-3+(calm?0:sin(t*22+s)*2);
        if(!small)stroke(g,-20*a.s,hy+s*4,a.s*hx,hy,7*s,10,red,gold);
        place(g,a.s*hx,hy,-.28*a.s*rush,.77+.31*k);
        g.scale(a.s,1);horse(g,s,calm?s:sin(t*21+2*s));g.restore();
      }
    }
    var sides=a.fin?n-1:n;
    for(var i=0;i<sides;i++){
      var m=a.marks[i];
      spear(g,a,m,i,v.gclk-m.at,calm,small,a.s*(a.big?-6:anchor+13),a.big?(i%2?28:-28):-4);
    }
    place(g,anchor*a.s,0,0,.94+.11*k);
    g.scale(a.s,1);warrior(g,push,calm?0:4*sin(17*t));g.restore();
    if(a.fin)spear(g,a,a.marks[n-1],n-1,d,calm,small,(anchor+10+8*push)*a.s,-5);
  }finally{g.restore();}
}});
// 마지막 창이 지나간 자리에 월계수 두 가지가 맞닿고, 잎부터 흩어진다.
function leaf(g){
  stroke(g,0,5,0,-6,-1,2.6,bronze,gold);
  stroke(g,0,1,6,-9,2,5,gold,sun);
  stroke(g,0,0,-4,-6,-2,3,bronze,gold);
}
function wreath(g,p,t,v){
  var a=p.bronze;if(!a||!a.fin||!M.visibleCaster(v,a))return;
  var m=a.marks[a.marks.length-1],r=16+11*out(t*2),drop=ramp((t-.6)/.4);
  place(g,a.x*16+8+m.x,a.y*16+8+m.y,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<8;i++){
      var q=out(t*3-i*.17);if(!q)continue;
      var b=i*.38+.13,x=sin(b)*r,y=cos(b)*r;
      place(g,x+drop*(6+i),y+drop*(14-i),-b+drop,q);
      stamp(g,'leaf',-6,-10,14,16,leaf);g.restore();
    }
    g.restore();
  }
  g.restore();
}
M.solo.achilles={floor:0,delay:.08,span:.91,draw:wreath,scene:function(g,p){
  if(!p.bronze||p.bronze.cut||p.landed)return;
  for(var s=-1;s<=1;s+=2)
    stroke(g,p.x-6,p.y+6,p.x+s*(18+p.pulse*10),p.y+9,7,3,bronze,gold);
}};
})(DS);
