// 무사시. 긴 칼로 먹을 긋고 짧은 칼로 끊는다. 칼끝이 닿은 순간과 되치기 자세를 따로 그린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#100f1a',wash='#514963',paper='#fff4d4',white='#fbffff',ice='#99dfff',blue='#2460ac';
var lacquer='#8f152d',red='#f53739',gold='#ffca58',bronze='#9b4821';
var stamp=P.stamps(true),hs=D.skfx.hs,slant=.47,up=.63;
D.voidBlade={
  start:function(c,big){
    var b=c.S.beats,f=c.e.from||[c.ux,c.uy];
    c.dim(big?.52:.36).castPose(paper).sfx('swoosh');
    M.windup(c,'back',b[0]*1.42,big?4:3);
    var a=M.bindCast(c,'voidBlade',D.voidBlade.read,{
      big:big,x:f[0]*16+8,y:f[1]*16+8,tx:c.cx*16+8,ty:c.cy*16+8,
      first:b[0],last:b[b.length-1],s:c.s,mark:c.V.gclk,
      power:c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';}).p,
      cuts:[],seal:null,counter:null,fin:false});
    c.fx('void_draw',{x:f[0],y:f[1],x1:c.cx,y1:c.cy,a:a,dur:a.last+1.14});
    c.fx('void_stamp',{x:f[0],y:f[1],x1:c.cx,y1:c.cy,a:a,dur:a.last+1.01});
  },
  tap:function(c,last){
    var a=c.voidBlade;
    a.mark=c.V.gclk;a.fin=last;c.sfx('musashiInk');
  },
  read:function(c,events,i){
    var a=c.voidBlade,id=(events[i].ids||[])[0],w=c.V.vu[id];
    // 첫 칼에 쓰러지면 각성의 두 번째 칼은 다른 적에게 닿는다. 지난 칸은 첫 먹자국에만 남긴다.
    var m={id:id,at:a.mark,x:w?w.x*16+8:a.tx,y:w?w.y*16+8:a.ty,hit:false};
    a.cuts.push(m);
    while(++i<events.length){
      var e=events[i];
      if(M.beatBoundary(e.t))break;
      if(e.t==='hit'&&e.by===a.id&&e.id===id&&e.v>0&&e.type!=='reflect'&&w&&!w.gone&&!w.u.veil&&(!e.series||e.series===c.qid))m.hit=true;
      if(!a.fin)continue;
      if(e.t==='status'&&e.s==='mark'&&e.id===id&&w&&!w.gone&&M.activeStatus(c,w,events,i,a.power)){
        a.seal={id:id,b:w.u.st.mark};M.clasp(c,w,'st','mark',seal);
      }
      if(M.selfBuff(c,events,i,'ctr')){
        a.counter=c.u.buffs.ctr;M.wear(c,'ctr',brace);
      }
    }
    if(m.hit){
      if(!c.calm&&M.visibleCaster(c.V,a)){c.lunge();a.lunge=c.v.lunge;}
      c.shake(a.fin?(a.big?.34:.24):.14).stop(a.fin?(a.big?.075:.061):.03);
      if(a.fin){
        c.light(w.x,w.y,a.big?35:23,paper,.46,.22);
        if(a.big)c.sfx('yoruCut');
      }
    }
  },
  cancel:function(c){
    if(c.v&&c.v.lunge&&c.v.lunge===c.voidBlade.lunge)c.v.lunge=null;
    M.cancelCast(c);
  }
};
function flash(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,white,[-1,0,-.19,-.18,0,-1.45,.19,-.18,1,0,.19,.18,0,1.45,-.19,.18]);g.restore();
}
// 푸른 자루의 긴 칼과 붉은 자루의 짧은 칼. 끝을 원점에 두면 날 길이와 무관하게 같은 자리를 겨눈다.
function etch(g,short){
  var l=short?29:41,c=short?red:blue,metal=short?gold:ice;
  g.beginPath();g.moveTo(-l,-1);
  g.quadraticCurveTo(-l*.36,-1,-1,-6);g.lineTo(1,-6);g.lineTo(-3,0);
  g.quadraticCurveTo(-l*.34,5,-l,5);g.closePath();g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.38,0,-1,-5);g.lineTo(-4,-.7);
  g.quadraticCurveTo(-l*.42,4,-l,4);g.closePath();g.fillStyle=white;g.fill();
  stroke(g,-l,1,-1,-5,4,2.8,metal,short?bronze:blue);
  place(g,-l,1,0,1);
  poly(g,ink,[-16,-2,2,-3,2,3,-16,2]);
  B.line(g,-15,0,-1,0,3,c,1);
  for(var i=0;i<3;i++){
    var x=-5-i*3;
    poly(g,paper,[x-1.2,0,x,-1.4,x+1.2,0,x,1.4]);
  }
  B.line(g,-16,-2,-16,2,2,gold,1);
  oval(g,0,0,3.5,8,ink);oval(g,0,0,2.3,6.8,gold);oval(g,0,0,1.4,4.6,c);
  B.line(g,3,-2,3,3,1.3,bronze,1);
  if(short)stroke(g,-15,1,-26,4,5,4,lacquer,red);
  g.restore();
}
// 칼날과 붓털은 미리 그려 놓고 손잡이의 회전과 붓을 떼는 자리만 매번 바꾼다.
function blade(g,short){
  stamp(g,short?'short':'long',-60,-8,62,19,etch,short);
}
// 먹을 눌러 찍은 곳은 종이에 번지고, 빠져나가는 쪽은 빗살처럼 가늘게 갈린다.
function swash(g){
  function brush(k,col){
    g.save();g.scale(k>1?1.04:1,k);
    g.beginPath();g.moveTo(-50,0);
    g.bezierCurveTo(-51,-8,-43,-12,-29,-9);
    g.quadraticCurveTo(4,-5,35,-4);g.lineTo(57,-1.5);
    g.lineTo(25,-.7);g.lineTo(49,1);g.lineTo(20,.7);g.lineTo(45,4);
    g.bezierCurveTo(-8,2,-26,10,-39,9);
    g.quadraticCurveTo(-50,8,-50,0);g.closePath();g.fillStyle=col;g.fill();g.restore();
  }
  brush(1.27,paper);brush(1,ink);
  stroke(g,-47,-6,53,-1,-3,2.3,wash,ink);
  stroke(g,-41,7,24,1,-6,1.1,wash,ink);
  stroke(g,-46,-5,-13,-7,-3,.83,paper,wash);
  stroke(g,-44,5,33,2,-4,2.6,ink,wash);
  for(var j=0;j<9;j++){
    var y=j-4;
    stroke(g,-9+19*hs(j,3),y,37+23*hs(j,6),y*.91+1,-1,.68,ink,ink);
    stroke(g,6*j-32,y*1.4,51-j,y*.86,j%3?.51:-1,.68,paper,j%3?wash:paper);
    oval(g,-45-hs(j,8)*11,-3+y*2.8,.5+hs(j,7)*1.3,.8,ink);
  }
  poly(g,ink,[-43,-4,-54,-9,-46,-7,-43,-12,-38,-5]);
  poly(g,ink,[-44,2,-53,6,-47,5,-48,9,-40,4]);
}
// 같은 달의 위아래를 칼날과 나란히 잘라야 어긋난 틈으로 전장이 보인다.
function moon(g){
  oval(g,0,0,34,34,paper);oval(g,1,-1,31,31,'#fffce8');
  // 달의 어두운 쪽엔 옅은 구름, 밝은 쪽엔 붓의 결만 남긴다.
  for(var j=0;j<4;j++){
    var x=j<2?-21:20,y=j<2?-13-4*j:14+4*(j-2);
    stroke(g,x-14,y,x+15-j,y-1,-1,2.5,'#e4c89d','#f9e6bf');
  }
  function loop(start,stop,r,w,col){
    g.beginPath();
    for(var side=-1;side<=1;side+=2)for(var i=start;i<=stop;i++){
      var u=(side<0?i:start+stop-i)/100,h=1.92+6.18*u;
      var k=Math.sqrt(Math.min(1,u*16+.09))*Math.pow(1.02-u,.62);
      var d=r+w*k*side+hs(side*i,7)*.68;
      g.lineTo(cos(h)*d,sin(h)*d);
    }
    g.closePath();g.fillStyle=col;g.fill();
  }
  loop(0,100,34,9.3,paper);loop(0,100,34,7.8,ink);
  loop(3,87,39,1,wash);loop(4,26,28.4,.48,wash);
  loop(27,96,32.6,1.14,paper);loop(37,95,36,.78,paper);
  loop(12,70,35,.59,wash);loop(45,82,31,.4,gold);
  for(j=0;j<13;j++){
    var z=1.84+.58*hs(j,2),r=39+hs(j,8)*7;
    oval(g,cos(z)*r,sin(z)*r,.6+hs(j,9),.68+hs(j,5),ink);
  }
}
function disc(g){stamp(g,'moon',-47,-47,94,94,moon);}
function divide(g,v,a,x,y,t,d){
  var hit=a.cuts[1]&&a.cuts[1].hit;
  var q=v.calmN?1:out(t/a.last),z=!hit?0:v.calmN?.78:out((d-.03)/.52);
  place(g,x,y,0,.81+.19*q);g.scale(a.s,1);
  if(z===0){
    if(q<1){
      g.beginPath();g.moveTo(0,0);g.arc(0,0,49,1.92,1.92+2*pi*(.085+.915*q));g.closePath();g.clip();
    }
    disc(g);
  }else for(var side=-1;side<=1;side+=2){
    place(g,0,0,slant,1);g.translate(-side*10*z,side*12*z);g.rotate(-side*.04*z);
    g.beginPath();g.rect(-48,0,96,48*side);g.clip();g.rotate(-slant);
    disc(g);g.rotate(slant);
    stroke(g,-40,0,39,0,side,3.2,ink,ink);
    stroke(g,-39,0,39,0,side*.6,1.4,gold,white);g.restore();
  }
  g.restore();
}
// 칼이 닿은 자리에서 붓을 마저 뺀다. 첫 획은 기본에서만 남아 짧은 칼의 획과 엇갈린다.
function trace(g,v,a,i,age){
  var big=a.big,still=v.calmN,q=still?1:out(age/.092);
  var fade=big?ramp((age-(i?.14:.12))/(i?.25:.2)):ramp((age-(i?.31:.52))/.37);
  if(fade===1)return;
  g.save();g.globalAlpha*=1-fade;
  g.rotate(i?-slant:-up);
  g.scale(big?(i?1.28:1.15):(i?1.02:1.07),i?1.12:.93);
  if(q<1){
    g.beginPath();g.rect(-60,-16,72+50*q,32);g.clip();
  }
  // 긴 칼은 끝에서 힘을 주고 짧은 칼은 손목에서 세게 출발한다.
  g.save();if(!i)g.scale(-1,1);
  stamp(g,'sumi',-59,-15,120,30,swash);g.restore();
  if(i)stroke(g,-52,0,15+46*q,0,0,2.6,big?gold:ice,white);
  if(!still&&!M.compact(v)){
    var k=out(age/.42);
    g.beginPath();
    for(var j=0;j<10;j++){
      var s=j%2?1:-1,x=39+k*(12+16*hs(j,4)),y=k*s*(8+hs(j,5)*13)+16*age*age;
      g.moveTo(x,y);g.ellipse(x,y,3.5-k*2,.5+hs(j,2),s*.63,0,2*pi);
    }
    g.fillStyle=ink;g.fill();
  }
  g.restore();
}
function swords(g,v,a,t,d){
  var still=v.calmN,first=a.cuts[0],second=a.cuts[1],target=second||first;
  var x=target?target.x:a.tx,y=target?target.y:a.ty;
  if(a.big)divide(g,v,a,x,y,t,d);
  for(var i=0;i<2;i++){
    var m=a.cuts[i],s=(i?-1:1)*a.s;
    var ready=i?(t-a.first)/(a.last-a.first):t/a.first;
    var u=m?1:still?0:ramp(ready),age=m?v.gclk-m.at:0;
    place(g,m?m.x:x,m?m.y:y,0,1);g.scale(s,1);
    if(m&&m.hit)trace(g,v,a,i,age);
    // 날 끝이 실제 표적을 지나고 손잡이가 뒤따른다. 첫 칼을 거두는 동안 다른 손이 올라온다.
    if(age<.28){
      var angle=i?-slant:-up,l=i?29:41,k=still?0:out(age/.21);
      g.globalAlpha*=1-ramp((age-.075)/.205);
      g.translate(-(i?21:15)*(1-u),-5*(1-u));
      g.rotate(angle);g.translate(7-l+12*k,5+6*k);
      g.rotate(-1.34*(1-u)+.31*k);g.translate(l,0);
      blade(g,i);
      if(m&&m.hit&&!still&&!M.compact(v))flash(g,-l*.31,-2,4.4*(1-k));
    }
    g.restore();
  }
}
D.skfx.kind('void_draw',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    g.globalAlpha*=1-ramp((d-.59)/.47);
    swords(g,v,a,t,d);
  }finally{g.restore();}
}});
// 낙관은 적에게, 맞댄 칼은 무사시에게 붙인다. 둘은 풀리는 시점이 다르다.
function crest(g){
  poly(g,ink,[-6,-6,6,-6,6,6,-6,6]);poly(g,red,[-5,-5,5,-5,5,5,-5,5]);
  stroke(g,-4,4,4,-4,-2,3,paper,white);stroke(g,4,4,-4,-4,1,2.6,paper,white);
}
function seal(g,a,w,v){
  var q=v.calmN?1:out((v.gclk-a.mark)/.5);
  place(g,9-q,-5-q,-.14,.93-.42*q);
  stamp(g,'seal',-7,-7,14,14,crest);g.restore();
}
// 자세를 취한 것만으로 적에게 칼을 뻗지 않는다. 되치기 사건이 있을 때만 상대가 있는 쪽으로 튕긴다.
function brace(g,a,w,v,front){
  if(!front)return;
  var r=w.attire.riposte,age=r?v.gclk-r.at:1,k=v.calmN?0:1-ramp(age/.26);
  var q=v.calmN?1:ramp((v.gclk-a.mark-.19)/.64),s=w.u.face<0?-1:1;
  if(k){
    place(g,0,-6,Math.atan2(r.dy,r.dx*s),.7+.3*k);g.globalAlpha*=k;
    stroke(g,1,-1,23,0,-7,6*k,ink,paper);
    g.translate(9+8*k,2);g.scale(.37,.37);blade(g,0);g.restore();
  }
  place(g,1+6*q,5-8*q,0,.51-.29*q);g.globalAlpha*=1-k;
  for(var i=0;i<2;i++){
    place(g,0,0,0,1);g.scale(i?-1:1,1);
    g.rotate(-.78-.2*(1-q));g.translate(i?17:20,-1.5);
    blade(g,i);g.restore();
  }
  oval(g,0,0,3.4,3.4,ink);oval(g,0,0,2.3,2.3,gold);g.restore();
}
D.skfx.kind('void_stamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,small=M.compact(v);
  for(var i=0;i<a.cuts.length;i++){
    var m=a.cuts[i],age=v.gclk-m.at;
    if(!m.hit||age>.21)continue;
    var u=still?.48:out(age/.21),len=(i?(a.big?65:53):43)*(.47+.53*u);
    place(g,m.x,m.y,0,1);g.scale(i?-a.s:a.s,1);g.rotate(i?-slant:-up);
    g.globalAlpha*=1-ramp((age-.043)/.167);
    stroke(g,-len,0,len,0,0,i?6:4,ink,ink);
    stroke(g,-len+2,0,len-2,0,0,i?4:2.7,i?gold:ice,white);
    if(!small)flash(g,len-6,0,(i?7:5)*(1-u*.56));
    g.restore();
  }
}});
// 반격이 걸렸을 때만 거둔 칼 밑에 번지는 먹물.
M.solo.musashi={floor:1,delay:.12,span:.92,
  scene:function(g,p){
    var a=p.voidBlade;if(!a||a.cut||p.landed)return;
    stroke(g,a.x-7,a.y+9,a.x+8,a.y+9,2,3,ink,paper);
  },
  draw:function(g,p,t,v){
    var a=p.voidBlade,w=a&&M.visibleCaster(v,a);
    if(!w||!a.fin||!a.counter||w.u.buffs.ctr!==a.counter||a.counter.t<=0)return;
    place(g,w.x*16+8,w.y*16+18,0,.35+.14*out(t/.6));g.scale(1,.31);
    g.beginPath();g.arc(0,0,28,0,pi*2);g.rect(-47,-47,94,94);g.clip('evenodd');
    disc(g);g.restore();
  }
};
D.stellar.designs.w_musashi_x.draw=function(g,p,f,x,y){
  for(var i=-1;i<=1;i+=2){
    var u=out(f);
    stroke(g,x+i*(18+u*9),y+15,x+i*(20+u*11),y-14,i*8,2.7,wash,paper);
  }
};
})(DS);
