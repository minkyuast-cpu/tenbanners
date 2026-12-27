// 아킬레우스. 분노의 창은 한꺼번에 펴고, 트로이의 분노는 두 말이 번갈아 달려들며 창을 내민다.
(function(D){
'use strict';
var T=D.bronze={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#24152b',night='#253856',red='#ea3434',wine='#8d1832',bronze='#ac511c',gold='#ffbd43',sun='#fff094',white='#fffde4',ice='#a4f3ff';
// 첫 타는 wiStab을 내지 않는다. 다섯 타가 끝나기 전에 적이 다 쓰러지면 거기서 멈춘다.
T.flurry=function(events,i){
  var e=events[i],ids=[];
  for(var j=i+1;j<events.length&&ids.length<5;j++){
    var h=events[j];
    if(/^(skill|beat|ultPulse|seqEnd|atk|zoneTick|wiCon)$/.test(h.t))break;
    if(h.t==='hit'&&h.by===e.id&&!/^(reflect|poison|burn)$/.test(h.type))ids.push(h.id);
  }
  return Object.assign({},e,{thrusts:ids});
};
T.start=function(c,big){
  var end=big?c.S.beats[0]:0;
  var a=c.bronze={big:big,x:c.ux,y:c.uy,s:c.s0,at:c.V.gclk,marks:[],cancel:false,fin:false};
  c.fx('bronze',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:end+.8,a:a});
};
T.tap=function(c,last){
  var a=c.bronze,ids=a.big?c.ids:c.e.thrusts||c.ids,n=a.marks.length;
  if(!ids||!ids.length||a.cancel)return;
  for(var i=0;i<ids.length;i++){
    var id=ids[i],v=c.V.vu[id];
    if(!v||v.u.veil)continue;
    var x=v.x,y=v.y;
    a.marks.push({id:id,x:(x-a.x)*16,y:(y-a.y)*16-2,at:c.V.gclk});
  }
  if(a.marks.length===n)return;
  a.fin=last;
  if(!last||ids.length>1)c.sfx('slash');
  if(!last){c.light(x,y,18,gold,.36,.09);return;}
  if(a.big)(c.V.scenes||[]).forEach(function(p){
    if(p.qid===c.qid&&p.caster===c.u.id)p.landing=[x*16+8,y*16+6];
  });
  c.boom('crit').light(x,y,34,sun,.65,.25);
  if(!c.calm)c.shake(a.big?.31:.2).stop(a.big?.065:.045);
};
T.cancel=function(c){
  c.bronze.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
// 비스듬히 세운 둥근 청동 방패. 테의 못과 가운데 둥근 쇠가 같이 돌아간다.
function shield(g,x,y,q,small){
  place(g,x,y,-.18,.91);
  g.scale(.51+.36*q,1);
  oval(g,-2,0,14,15,ink);oval(g,0,0,14,15,ink);
  oval(g,0,0,12.9,13.8,gold);oval(g,0,0,11.5,12.4,bronze);
  oval(g,0,0,10.6,11.2,night);
  for(var i=0;i<8;i++){
    var a=i*pi/4+.5*q;
    if(!small)oval(g,cos(a)*12,sin(a)*12.9,.8,.8,sun);
    place(g,0,0,a,1);
    poly(g,i%2?gold:sun,[1,-2,9.7,0,1,2]);g.restore();
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,4,4,bronze);oval(g,-.8,-1,3,3,gold);
  oval(g,-1,-2,1.6,1.3,white);g.restore();
}
// 크산토스와 발리오스. 앞다리는 발굽을 먼저 걷고, 고삐와 갈기는 달려드는 쪽 반대로 흐른다.
function horse(g,s,t,k,small){
  var pale=s<0,c=pale?white:night,h=pale?ice:'#576e91',wave=sin(t*20+2*s);
  place(g,0,0,-.15*k,.87);
  poly(g,wine,[-4,-10,-12,-9,-21,-5,-15,-5,-23,3+wave*3,-11,0,-18,9,-1,3]);
  poly(g,red,[-4,-10,-15,-9,-21,-6+wave*3,-10,-7,-18,0,-6,-3]);
  for(var j=1;j>=0;j--){
    var d=(j?-1:1)*wave;
    place(g,0,6,-.7-.65*d,.9);
    poly(g,ink,[-3,-1,2,-1,4,7,-1,13,-4,12,0,6]);
    poly(g,j?h:c,[-2,-1,1,-1,3,7,-1,12,-2,11,1,6]);
    poly(g,gold,[-3,10,0,11,-2,14,-5,13]);g.restore();
  }
  poly(g,ink,[-14,10,-11,-1,-5,-10,-6,-16,0,-12,5,-12,8,-7,15,1,12,5,8,5,2,1,3,8,-4,12]);
  poly(g,c,[-13,9,-10,-1,-4,-9,-5,-14,0,-11,4,-11,7,-6,14,1,12,4,9,4,1,-1,2,7,-4,10]);
  poly(g,h,[-13,9,-7,1,-3,-4,-3,5,1,7,-4,10]);
  poly(g,gold,[-10,0,-4,4,2,3,2,6,-5,7,-11,3]);
  poly(g,red,[-4,-8,5,-10,6,-8,0,-7,9,1,11,-2,13,0,9,4]);
  poly(g,ink,[0,-7,5,-6,3,-4]);oval(g,3,-5,1,1,pale?bronze:ice);
  if(!small){
    oval(g,12,1,.9,.7,ink);oval(g,-4,5,1.6,1.6,sun);
    stroke(g,9,2,-19,9+wave*3,7,2,red,gold);
  }
  g.restore();
}
// 각 타격마다 고정한 도착점을 축으로 창을 그린다. 앞선 발의 자국은 다음 표적을 따라가지 않는다.
function spear(g,a,m,i,age,calm,small){
  var big=a.big,last=big&&i===5,j=big?(i%2?1:-1):i-(a.marks.length-1)/2;
  var q=calm?.35:out(age/(last?.19:big?.075:.16)),back=calm?0:ramp((age-(big&&!last?.06:.21))/(big&&!last?.15:.27));
  var life=1-back;if(!life)return;
  var angle=Math.atan2(m.y+2,m.x),tilt=big?(last?0:j*.49):j*.29;
  var len=Math.hypot(m.x,m.y+2)+14+(big?5:0);
  place(g,m.x,m.y,angle-tilt,1);g.globalAlpha*=life;
  var reach=(last?24:big?15:16)*q-back*19,w=last?1.26:big?.93:.77;
  if(!small)stroke(g,-len-9,0,reach+12,0,0,7*w,big?red:bronze,gold);
  var tail=reach-len;
  poly(g,ink,[tail-8,0,tail,-2*w,reach,-2*w,reach,2*w,tail,2*w]);
  poly(g,gold,[tail-6,0,tail,-w,reach,-w,reach,w,tail,w]);
  place(g,reach,0,0,w);
  poly(g,ink,[-13,0,-5,-5,12,0,-5,5]);
  poly(g,last?ice:gold,[-11,0,-5,-4,10,0,-5,4]);
  poly(g,white,[-10,0,-5,-4,9,0]);
  poly(g,bronze,[-10,0,5,0,-5,1.5]);
  if(!small)poly(g,red,[-13,-2,-10,-2,-14,4,-25,7+q*3,-20,3,-27,2]);
  g.restore();
  if(!calm&&age<.16){
    B.spark(g,2,0,(last?14:7)*(1-age/.16),white,g.globalAlpha);
    stroke(g,5,0,18+q*14,-6,2,2,red,sun);
  }
  g.restore();
}
D.skfx.kind('bronze',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1,n=a.marks.length;
  var t=v.gclk-a.at,d=n?v.gclk-a.marks[n-1].at:0,r=calm?0:out(t/.116),end=a.fin?ramp((d-.21)/.45):0;
  g.save();
  try{
    g.translate(x,y);
    g.save();g.scale(a.s,1);g.globalAlpha*=1-end;
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        var rush=calm?0:n&&(n%2? -1:1)===s?1-ramp(d/.16):0;
        var px=-17+r*19+rush*9+end*19,py=s*28-3+(calm?0:sin(t*22)*2);
        if(!small)stroke(g,px-25,py+s*6,px+7,py,5*s,6,red,gold);
        place(g,px,py,0,calm?.67:.56+.38*r);
        horse(g,s,calm?0:t,rush,small);g.restore();
      }
    }else{
      var shift=calm?0:sin(pi*ramp(t/.48));
      for(var k=-1;k<=1;k+=2)stroke(g,-11,0,-43,18*k*shift,-9*k,6,red,gold);
      shield(g,-16+5*shift,1,r,small);
    }
    g.restore();
    for(var i=0;i<n;i++)spear(g,a,a.marks[i],i,v.gclk-a.marks[i].at,calm,small);
  }finally{g.restore();}
}});
// 마지막 창이 지나간 자리에 월계수 두 가지가 자라 맞닿은 뒤, 잎부터 흩어진다.
function wreath(g,p,t){
  var r=13+9*out(t*2),drop=ramp((t-.6)/.4);
  place(g,p.landing?p.landing[0]:p.tx,p.landing?p.landing[1]:p.ty-1,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<8;i++){
      var q=out(t*3-i*.17);if(!q)continue;
      var a=i*.38+.13,x=sin(a)*r,y=cos(a)*r;
      place(g,x+drop*(6+i),y+drop*(14-i),a+drop,1);
      stroke(g,0,3,0,-6*q,-1,2,bronze,gold);
      stroke(g,0,1,6*q,-9*q,2,4.9,gold,sun);
      stroke(g,0,0,-4*q,-6*q,-2,3,bronze,gold);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
M.solo.achilles={floor:0,delay:.025,span:.8,draw:wreath,scene:function(g,p){
  for(var s=-1;s<=1;s+=2)
    stroke(g,p.x-6,p.y+6,p.x+s*(18+p.pulse*10),p.y+9,7,3,bronze,gold);
}};
})(DS);
