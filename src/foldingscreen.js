// 전우치. 부적을 붙인 자리에 낙관을 찍는다. 각성하면 여섯 번 맞춰 펴는 산수화에서 학이 빠져나온다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,rect=P.rect,B=D.stellar.brush;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,out=P.out,ramp=P.ramp;
var red='#d33924',sun='#ff6e32',ink='#15223b',lake='#246078',jade='#47acaa';
var rice='#fff6cd',gold='#ffc44c',wax='#8e251e',sin=Math.sin,stamp=P.stamps(true);
// 비스듬히 돌아도 붉은 붓끝과 접힌 모서리가 읽히게 한다.
function charm(g){
  rect(g,-4.6,-9.5,9.2,19,ink);rect(g,-4,-9,8,18,gold);
  rect(g,-3.4,-8.4,6.8,15,'#fff088');
  rect(g,-3,-8,6,.8,rice);
  poly(g,wax,[-3,-5,0,-7.4,3,-5,1,-5,2,-3,0,-4,-2,-3,-1,-5]);
  poly(g,red,[-1,-4,1,-4,0,-2,3,-1,0,1,2,1,-1,6,0,2,-3,2,0,-.6,-2,-1]);
  rect(g,-3,6,6,1.5,red);
  poly(g,rice,[4,5,4,9,0,9]);
}
function paper(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'paper',-5,-10,10,20,charm);g.restore();
}
// 병풍의 폭을 좁혀 접히는 면을 보인다. 매 폭은 같은 산등성이의 일부다.
function panel(g,j){
  var x=14*j-42;
  rect(g,0,-21,14,42,ink);rect(g,.6,-20.2,12.8,40.4,'#b97934');
  g.beginPath();g.rect(1,-18,12,36);g.clip();g.translate(-x,0);
  rect(g,x,-18,14,36,j%2?'#eec785':rice);
  oval(g,10,-9,6.2,6.2,red);
  poly(g,'#7bb4af',[-43,7,-38,-6,-29,1,-17,-15,-8,-5,-4,-10,7,1,19,-3,31,-12,42,0,42,17,-43,17]);
  poly(g,lake,[-43,-3,-37,3,-31,-5,-21,5,-12,-8,0,9,16,3,23,-6,28,0,36,-9,42,-6,42,19,-43,19]);
  poly(g,ink,[-43,1,-32,8,-24,4,-15,10,-8,7,-1,14,18,8,33,-3,43,4,43,18,-43,18]);
  stroke(g,-39,-4,-5,-4,2,1.8,'#cce6cd',rice);
  stroke(g,1,0,36,-3,4,2,gold,rice);
  poly(g,jade,[-30,18,-1,14,-12,13,15,9,-5,13,9,14,-4,18]);
  rect(g,30,7,5,6,red);rect(g,31,9,3,1,rice);rect(g,32,8,1,4,rice);
}
function mark(g,h,t,fin,calm){
  var k=calm?1:out(t/.17);
  place(g,h[0]+5,h[1]+4,-.19,fin?1.5-.5*k:.72);
  g.globalAlpha*=1-ramp((t-.09)/.23);
  rect(g,-5,-5,10,10,wax);rect(g,-4,-4,8,8,red);
  rect(g,-3,-3,6,1,rice);rect(g,-2,-2,1,5,rice);rect(g,-1,0,4,1,rice);rect(g,2,-1,1,4,rice);
  if(fin&&!calm)B.spark(g,-4,-4,11*(1-k),rice,.8);
  g.restore();
}
function mist(g){
  for(var i=-1;i<=1;i++){
    oval(g,i*7,i*i*2,7,5,lake);oval(g,i*7,i*i*2-1,6.4,4.5,'#b5e7dc');
    stroke(g,i*7-6,1,i*7+5,0,-6,2,jade,rice);
  }
  stroke(g,-26,5,21,2,-2,3,jade,rice);
}
// 종이가 바닥에 붙었다가 불붙은 귀퉁이부터 터진다.
function flame(g){
  poly(g,wax,[0,6,-6,1,-8,-7,-4,-4,-3,-12,1,-7,5,-17,5,-6,9,-9,6,2]);
  poly(g,sun,[0,5,-5,1,-6,-4,-2,-2,-2,-9,1,-5,4,-12,4,-3,7,-6,5,1]);
  poly(g,gold,[0,4,-4,-2,-1,-1,0,-6,2,-2,4,-4,3,1]);
  poly(g,rice,[-3,1,0,0,1,-4,2,1,4,2,0,3]);
}
function blaze(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'fire',-10,-18,20,25,flame);g.restore();
}
// 앞줄은 첫 낙관과 함께, 뒷줄은 바람을 타고 조금씩 늦게 붙는다. 가운데는 사람과 숫자 자리다.
function rain(g,a,t,d,calm,small){
  if(calm&&a.fin&&d>=.25)return;
  var n=small?5:9,end=a.plan[a.plan.length-1],first=a.plan[a.big?2:0];
  var i,j,x,y,r,k,u,b,base=g.globalAlpha;
  for(i=0;i<2*n;i++){
    j=i%n;
    var back=i<n,ang=(j+(back?.23:.72))*Math.PI/n;
    x=42*Math.cos(ang)*a.dir;y=(back?-20:23)*sin(ang)+4*sin(7*i);
    var start=(back?0:first*.64)+(j*5%7)*.03,land=(back?first:end-.03)-.015*(j*3%7);
    u=calm?1:B.sat((t-start)/(land-start));
    if(u<=0)continue;
    var drift=sin(8*u+i*2.5),air=1-u;
    b=a.fin&&!calm?B.sat((d-.018*(i%5))/.28):0;
    r=.38*sin(4*i);k=1+.13*sin(i*2);
    if(b>0){
      if(b<1){
        g.globalAlpha=base*(1-ramp(b));
        blaze(g,x*(1+.23*b),y-9*b,x*.017,k*(.5+.7*out(b)));
      }
      continue;
    }
    g.globalAlpha=base*(calm?.8*(a.fin?1-ramp(d/.25):1):ramp(u*6));
    place(g,x+air*(9*drift+x*.36),y-(a.low?36:67)*air,r+air*drift,k);
    g.scale(.74+.26*Math.cos(7*u+i)*air+.26*u,1-.45*ramp((u-.82)/.18));
    if(!small&&air>.14)rect(g,-.6,-19,1.2,11,gold);
    stamp(g,'paper',-5,-10,10,20,charm);g.restore();
  }
  g.globalAlpha=base;
  if(!a.big)return;
  // 각성은 마지막 폭을 덮은 큰 부적이 여섯째 타에 갈라지며 그 뒤의 산과 학이 드러난다.
  u=calm?1:ramp((t-.18)/.55);
  if(!u)return;
  x=a.dir*(48-12*u);y=a.low?30:-27-43*(1-u);
  if(!a.fin){
    place(g,x,y,a.dir*(.6-.46*u),2.9*u);charm(g);g.restore();
  }else if(!calm&&d<.36){
    u=out(d/.36);
    for(i=-1;i<=1;i+=2){
      place(g,x+i*16*u,y-8*u,i*u,.99);
      g.globalAlpha*=1-ramp(d/.36);
      g.scale(i,1);blaze(g,0,12,.6,1.8+.62*u);
      g.restore();
    }
  }
}
X.kind('foldingscreen',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compactCast(v);
  var i,u,r,b,base=g.globalAlpha;
  g.save();
  try{
    g.translate(x,y);
    if(a.big){
      g.save();
      g.translate(0,a.low?62:-6);
      g.globalAlpha*=.94*(a.fin?1-ramp((d-.19)/.28):1);
      for(i=0;i<a.n;i++){
        u=calm?1:out((v.gclk-a.times[i])/.14);
        var j=a.dir===1?i:5-i,fold=j%2?2:-2;
        g.save();g.translate(14*j-42,fold-26);g.transform(.1+.9*u,-fold/7,0,1,0,0);
        stamp(g,j,0,-21,14,42,panel,j);
        if(i===a.n-1&&d<.13)rect(g,0,-21,1.8,42,gold);
        g.restore();
      }
      g.restore();
      // 새로 펼친 폭의 모서리와 땅 사이가 붉은 선으로 이어진다.
      if(a.n&&!small&&d<.21){
        b=(14*a.n-49)*a.dir;
        g.globalAlpha=base*(1-ramp(d/.21));
        stroke(g,b,a.low?21:-47,b*.72,10,-9*a.dir,3,red,rice);
        g.globalAlpha=base;
      }
    }
    rain(g,a,t,d,calm,small);
    if(a.n){
      for(i=0;i<a.hits.length;i++)mark(g,a.hits[i],d,a.fin,calm);
    }
    if(!a.fin)return;
    // 구름은 표적이 아니라 실제로 옮겨 간 시전자 발아래를 따라간다.
    u=out(d/.31);
    if(!small){
      for(i=-1;i<=1;i+=2){
        r=18+u*28;
        g.globalAlpha=base*(1-ramp(d/.36));
        stroke(g,0,4,i*r,-5,20*i,5,wax,gold);
        stroke(g,i*r,0,i*(r+6),-17,6*i,3,red,rice);
      }
    }
    var z=M.visibleCaster(v,a);
    if(a.jump&&z){
      g.globalAlpha=base*(1-ramp((d-.23)/.37));
      place(g,(z.x-a.x)*16,(z.y-a.y)*16+5,0,calm?.65:.63+.48*u);
      stamp(g,'mist',-27,-7,50,16,mist);g.restore();
    }
  }finally{g.restore();}
}});
// 움직임을 늦춘 발에는 종이를, 공격을 낮춘 손에는 낙관을 남긴다.
function bind(g){paper(g,-5,1,.7,.43);}
function seal(g,a,w,v,front,spn,pose){
  mark(g,[pose==='atk'?3:0,-9],0,false,true);
}
function read(c,events,i){
  var a=c.scroll,e=events[i],v=c.V;
  a.n++;a.fin=!!e.last;a.mark=v.gclk;a.times.push(a.mark);a.hits=[];
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump=true;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&!w.u.veil)
      a.hits.push([(w.x-a.x)*16,(w.y-a.y)*16]);
    if(h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0))M.clasp(c,w,'st','slow',bind);
    if(e.last&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,seal);
  }
  if(!e.last){c.sfx('flip');return;}
  c.boom('boom').light(a.x,a.y,a.big?44:36,gold,.68,.32);
  if(a.hits.length)c.shake(a.big?.38:.25).stop(a.big?.075:.06);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeonwoochi',big),{tier:big?5:4,guest:'jeonwoochi',own:1,
    motion:big?'여섯 폭 산수화에서 날아오르는 학':'비처럼 내린 부적 터뜨리기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,v=c.V;
      c.dim(.45).castPose(gold).sfx('chant');
      M.windup(c,'shake',b[0],3);
      var a=M.bindCast(c,'scroll',read,{n:0,mark:v.gclk,fin:false,cancel:false,plan:M.beatTimes(c.S),
        x:c.cx,y:c.cy,big:big,dir:c.dx<0?-1:1,hits:[],times:[],low:c.cy*16+8-(v.cam?v.cam.y:0)<48});
      c.fx('foldingscreen',{x:a.x,y:a.y,dur:b[b.length-1]+.64,a:a});
    },
    cancel:function(c){c.scroll.cancel=true;M.cancelCast(c);}
  });
});
// 날개를 한 번 접고 사뿐히 솟는다. 그림에 찍었던 붉은 인장이 정수리가 된다.
M.solo.jeonwoochi={delay:.09,span:.91,floor:0,
  scene:function(g,p){
    var k=out(p.t/.26),s=p.tx<p.x?-1:1;
    if(p.landed||p.t>.47)return;
    place(g,p.x+10*s,p.y-6,-.22*s,k);
    for(var i=-1;i<=1;i++)paper(g,i*5,Math.abs(i)*2,.58*i,.78);
    g.restore();
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var s=p.tx<p.x?-1:1,k=ramp((t-.08)/.92),wave=sin(9*t+.6);
    place(g,p.tx-s*(45*k+17),p.ty-26-22*k+3*wave,-.26*k,.55+.49*out(t/.35));
    g.scale(-s,1);
    stroke(g,-27,3,1,0,-2,1.3,ink,ink);
    stroke(g,-25,5,1,1,.3,1,ink,ink);
    poly(g,ink,[-17,-2,-4,-3,0,2,-18,5,-14,2]);
    oval(g,-1,0,10,4,rice);
    stroke(g,4,1,15,-5,-4,3.7,'#a3dcdb',rice);
    oval(g,15,-5,3,2,ink);oval(g,15,-6.4,2,1.3,red);
    poly(g,gold,[17,-6,26,-5,17,-4]);
    place(g,-2,0,.72*wave,1);
    poly(g,ink,[2,0,-3,-11,-21,-18,-17,-13,-21,-14,-16,-10,-19,-10,-11,-4]);
    poly(g,rice,[6,0,1,-10,-16,-16,-12,-10,-16,-11,-8,-5,-12,-6,-5,0]);
    g.restore();g.restore();
  }
};
})(DS);
