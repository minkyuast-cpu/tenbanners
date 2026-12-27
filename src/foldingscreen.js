// 전우치. 부적을 붙인 자리에 낙관을 찍는다. 각성하면 여섯 번 맞춰 펴는 산수화에서 학이 빠져나온다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval,out=P.out,ramp=P.ramp;
var red='#d33924',sun='#ff6e32',ink='#15223b',lake='#246078',jade='#47acaa';
var rice='#fff6cd',gold='#ffc44c',wax='#8e251e',sin=Math.sin,pi=Math.PI;
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function paper(g,x,y,r,k){
  place(g,x,y,r,k);
  rect(g,-4,-9,8,18,wax);rect(g,-3.4,-8.4,6.8,16.8,gold);
  rect(g,-3,-8,6,12,rice);
  poly(g,red,[-3,-6,0,-8,3,-6,1,-6,2,-3,0,-4,-2,-3,-1,-6]);
  stroke(g,-2,-2,2,0,-2,1.4,wax,red);
  poly(g,red,[-1,-4,1,-4,0,1,3,1,-1,6,0,2,-2,2]);
  g.restore();
}
// 병풍의 폭을 좁혀 접히는 면을 보인다. 매 폭은 같은 산등성이의 일부다.
function panel(g,j,open,lit,simple){
  var y=(j%2?1:-1)*2,x=14*j-42;
  g.save();g.translate(x,y-26);g.transform(open,-y/7,0,1,0,0);
  rect(g,0,-21,14,42,ink);rect(g,.6,-20.2,12.8,40.4,lit?gold:'#b97934');
  g.beginPath();g.rect(1,-18,12,36);g.clip();g.translate(-x,0);
  rect(g,x,-18,14,36,j%2?'#eec785':rice);
  oval(g,10,-9,6.2,6.2,red);
  poly(g,'#7bb4af',[-43,7,-38,-6,-29,1,-17,-15,-8,-5,-4,-10,7,1,19,-3,31,-12,42,0,42,17,-43,17]);
  poly(g,lake,[-43,-3,-37,3,-31,-5,-21,5,-12,-8,0,9,16,3,23,-6,28,0,36,-9,42,-6,42,19,-43,19]);
  poly(g,ink,[-43,1,-32,8,-24,4,-15,10,-8,7,-1,14,18,8,33,-3,43,4,43,18,-43,18]);
  if(!simple){
    stroke(g,-39,-4,-5,-4,2,1.8,'#cce6cd',rice);
    stroke(g,1,0,36,-3,4,2,gold,rice);
    poly(g,jade,[-30,18,-1,14,-12,13,15,9,-5,13,9,14,-4,18]);
    rect(g,30,7,5,6,red);rect(g,31,9,3,1,rice);rect(g,32,8,1,4,rice);
  }
  if(lit)rect(g,x,-18,1.8,36,rice);
  g.restore();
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
function mist(g,x,y,k){
  place(g,x,y,0,k);
  for(var i=-1;i<=1;i++){
    oval(g,i*7,i*i*2,7,5,lake);oval(g,i*7,i*i*2-1,6.4,4.5,'#b5e7dc');
    stroke(g,i*7-6,1,i*7+5,0,-6,2,jade,rice);
  }
  stroke(g,-26,5,21,2,-2,3,jade,rice);
  g.restore();
}
X.kind('foldingscreen',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var i,u,h,r,b,base=g.globalAlpha;
  g.save();
  try{
    g.translate(x,y);
    if(a.big){
      g.save();
      g.translate(0,a.low?62:-6);
      g.globalAlpha*=.94*(a.fin?1-ramp((d-.19)/.28):1);
      for(i=0;i<a.n;i++){
        u=calm?1:out((v.gclk-a.times[i])/.14);
        panel(g,a.dir===1?i:5-i,.1+.9*u,i===a.n-1&&d<.13,small);
      }
      g.restore();
      // 새로 펼친 폭의 모서리와 땅 사이가 붉은 선으로 이어진다.
      if(a.n&&!small&&d<.21){
        b=(14*a.n-49)*a.dir;
        g.globalAlpha=base*(1-ramp(d/.21));
        stroke(g,b,a.low?21:-47,b*.72,10,-9*a.dir,3,red,rice);
        g.globalAlpha=base;
      }
    }else if(!a.fin){
      // 부채꼴로 흩어진 종이는 첫 타에 붙고 두 번째 타에 타 버린다.
      var count=small?3:5;
      for(i=0;i<count;i++){
        u=calm?1:ramp((t-.018*i)/.45);
        if(u<=0)continue;
        b=(i/(count-1)-.5)*68;
        var dx=b*(.35+.65*u),dy=(a.low?45:-48)*(1-u)+u*(9+9*(i%2));
        if(!small&&u<1)stroke(g,dx*.7,dy-14,dx,dy,-4,2,red,gold);
        paper(g,dx,dy,b*.012+1.2*(1-u),.95);
      }
    }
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
    var z=v.vu[a.id];
    if(z&&!z.gone&&!z.u.dead){
      g.globalAlpha=base*(1-ramp((d-.23)/.37));
      mist(g,(z.x-a.x)*16,(z.y-a.y)*16+5,calm?.65:.5+.4*u);
    }
  }finally{g.restore();}
}});
function land(c,last){
  var a=c.scroll;a.n++;a.fin=last;a.mark=c.V.gclk;a.times.push(a.mark);a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  if(!last){c.sfx('flip');return;}
  c.boom('boom').light(a.x,a.y,37,gold,.56,.32);
  if(!c.calm)c.shake(a.big?.28:.18).stop(.05);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jeonwoochi',big),{tier:big?5:4,guest:'jeonwoochi',own:1,
    motion:big?'여섯 폭 산수화에서 날아오르는 학':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,v=c.V,a=c.scroll={n:0,at:v.gclk,mark:v.gclk,fin:false,cancel:false,
        x:c.cx,y:c.cy,id:c.u.id,big:big,dir:c.dx<0?-1:1,hits:[],times:[],low:c.cy*16+8-(v.cam?v.cam.y:0)<48};
      c.dim(.47).castPose(gold).sfx('chant');
      if(!c.calm){c.pose('shake',b[0],3);a.pose=c.v&&c.v.skp;}
      c.fx('foldingscreen',{x:a.x,y:a.y,dur:b[b.length-1]+.64,a:a});
    },
    pulse:function(c){land(c,false);},
    beat:function(c,i,last){land(c,last);},
    cancel:function(c){c.scroll.cancel=true;if(c.v&&c.v.skp===c.scroll.pose)c.v.skp=null;if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;}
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
  draw:function(g,p,t){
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
