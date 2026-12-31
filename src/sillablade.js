// 김유신. 바위가 솟는 때와 갈라지는 때를 나눈다. 세 봉우리의 깃빛은 마지막에 금관 하나가 된다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#172039',bronze='#99451f',gold='#ffbd29',sun='#ffe06b',ivory='#fffadb';
var red='#e33232',blue='#2052c5',green='#04846d',jade='#6dfbd0',sky='#adf0ff';
var stamp=P.stamps(true);
var flags=[red,green,blue],stone=['#984826','#146f67','#3c5489'],rim=['#ffa951','#69deba','#9dbef7'];
function spark(g,x,y,k){
  place(g,x,y,0,k);poly(g,ivory,[-1,0,-.21,-.18,0,-1.25,.19,-.18,1,0,.19,.19,0,1.25,-.2,.19]);g.restore();
}
// 적의 체력과 숫자 쪽은 비운다. 세로로 달리면 산맥을 길 옆에 눕힌다.
function stage(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=a.x*16+8-cam.x,ty=a.y*16+8-cam.y;
  a.side=a.dy?(tx>w/2?1:-1):(ty<57&&h-ty>ty?-1:1);
  var room=a.dy?Math.max(tx,w-tx):a.side===1?ty:h-ty;
  a.room=room;
  a.scale=Math.max(.46,Math.min(1,(room-14)/54));
}
D.sillaBlade={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a={x:f[0],y:f[1],dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      length:16*Math.max(1,c.tiles.length),big:big,mark:c.V.gclk,end:b[b.length-1],
      beats:[],hits:[],gifts:[],fin:false,dash:null};
    stage(c.V,a);
    c.dim(big?.5:.25).castPose(gold).sfx('charge');
    M.bindCast(c,'sillaBlade',D.sillaBlade.read,a);
    M.windup(c,'sink',b[0],4);
    c.fx('silla_ridge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+1});
    c.fx('silla_edge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+.83});
  },
  tap:function(c,last){
    var a=c.sillaBlade;
    a.mark=c.V.gclk;a.beats.push(a.mark);a.fin=last;
    if(last){
      if(!c.calm)c.lunge(a.dx,a.dy);
      c.boom('sword').light(c.cx,c.cy,34,gold,.52,.36);
      if(c.ids&&c.ids.length)c.shake(a.big?.27:.16).stop(.045);
    }else c.sfx(a.big&&a.beats.length%2===0?'guard':'quakeHit');
  },
  read:function(c,events,i){
    var a=c.sillaBlade,w,e,ids=events[i].ids||[],hits=[];
    a.hits.push(hits);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        hits.push([w.x*16+8,w.y*16+6]);
      if(!a.fin)continue;
      // 길 끝이 막힐 수도 있고 더 센 공격 강화가 남아 있을 수도 있다. 실제로 일어난 것만 그린다.
      if(e.t==='leap'&&e.id===c.u.id&&e.dash)a.dash=[e.x,e.y];
      if(e.t==='buff'&&M.bestow(c,events,i,'atk',knot))
        a.gifts.push({id:e.id,b:w.u.buffs.atk});
    }
  },
  cancel:M.cancelCast
};
// 칼날은 무게가 실리는 등과 빛을 받는 날을 나누고, 자루 뒤쪽 고리에는 술을 늘인다.
function steel(g,big){
  var l=big?51:39;
  poly(g,ink,[-3,1,-3,-l,0,-l-7,4,-l+3,4,1]);
  poly(g,big?gold:sky,[-2,0,-2,-l,.3,-l-5,3,-l+3,3,0]);
  poly(g,ivory,[0,0,.3,-l-5,3,-l+3,3,0]);
  B.line(g,-1,0,-1,-l+1,.95,big?bronze:blue,1);
  poly(g,ink,[-9,-4,-2,-2,2,-2,9,-4,7,2,2,3,2,13,-2,13,-2,3,-7,2]);
  poly(g,gold,[-8,-3,0,-1,8,-3,6,1,0,2,-6,1]);
  for(var j=0;j<3;j++)B.line(g,-2,3+j*3,2,5+j*3,1.7,red,1);
  B.ring(g,0,15,4,3.3,ink,1);B.ring(g,0,15,4,1.9,gold,1);
}
function blade(g,big,k,wave,small){
  stamp(g,'blade'+big,-10,-59,20,81,steel,big);
  if(big&&!small)for(var i=0;i<3;i++)spark(g,.2,-10-i*10,k>i?3.4:1.3);
  stroke(g,0,19,-14+wave,26,6,5,red,gold);
  stroke(g,0,19,5+wave,29,-5,3,red,gold);
}
// 말과 갑옷은 같은 판을 쓰고 다리와 팔, 칼만 따로 움직인다.
function steed(g){
  poly(g,ink,[-13,-4,-7,-7,3,-6,8,-14,6,-14,13,-18,14,-22,17,-18,21,-16,22,-13,27,-7,25,-3,21,-3,16,-7,15,0,11,5,1,6,-8,5,-14,2]);
  poly(g,'#713739',[-13,0,-11,-4,-6,-6,3,-4,9,-13,15,-17,20,-15,25,-7,23,-5,17,-9,14,-8,13,0,9,4,2,4,-10,3]);
  poly(g,'#df7136',[3,-4,10,-14,14,-17,19,-15,15,-14,9,-6,9,-1,6,2]);
  poly(g,red,[4,-8,7,-14,3,-13,11,-19,15,-18,10,-13,9,-8]);
  poly(g,gold,[12,-16,17,-17,22,-11,24,-11,21,-6,19,-8,21,-10,16,-14,14,-9]);
  poly(g,ink,[15,-13,21,-14,19,-11]);oval(g,18,-12.5,1,1,ivory);
  poly(g,gold,[-12,-5,-3,-5,-3,5,-8,9,-12,5]);poly(g,red,[-11,-4,-4,-4,-4,4,-8,7,-11,4]);
  poly(g,gold,[7,-7,9,-9,15,-3,14,1,10,4,13,-2]);
  oval(g,11,-4,2,2,ivory);stroke(g,22,-6,1,-10,8,2,ink,sun);
}
function guard(g){
  poly(g,ink,[-7,0,-6,-10,-8,-11,-6,-19,-2,-23,3,-21,6,-16,4,-11,5,-7,3,-2,6,6,2,7,-2,2]);
  poly(g,gold,[-7,-12,-5,-20,0,-23,4,-20,6,-16,-2,-15,-4,-12]);
  poly(g,red,[0,-21,-4,-25,-14,-23,-20,-17,-10,-20,-3,-19]);
  poly(g,ivory,[0,-15,5,-15,3,-13,1,-13]);
  poly(g,gold,[-7,-9,-4,-12,2,-11,4,-5,0,-3,-6,-5]);
  poly(g,ink,[-6,-8,-3,-10,0,-8,0,-5,-5,-6]);
  poly(g,red,[-7,0,-6,-4,4,-3,4,-1]);B.line(g,2,6,7,5,1.6,sun,1);
}
function leg(g,front){
  poly(g,ink,[-3,-2,3,0,4,6,0,10,0,14,-4,15,-3,9,0,5]);
  poly(g,front?'#be6033':'#673038',[-2,0,2,1,3,6,-1,10,-2,13,-2,9,1,5]);
  poly(g,gold,[-3,12,0,11,0,14,-4,15]);
}
function ride(g,a,t,d,still,small){
  var go=a.fin?(still?1:out(d/.24)):0,lift=still?0:ramp((t-a.end+.44)/.32)*(1-go);
  var run=still?0:sin(t*17+d*9),k=a.scale*(a.big?1.04:.91)*(still?1:.63+.37*out(t/.25));
  var dx=a.dash?16*(Math.abs(a.dash[0]-a.x)+Math.abs(a.dash[1]-a.y)):0;
  // 열리지 않은 길에서는 말을 제자리로 내린다. 위아래로 달려도 말이 옆으로 눕지 않는다.
  var x=-16-3*lift+go*(13+dx);
  var y=-13-a.scale*(17+lift*4+(still?0:3*sin(pi*go)+run));
  place(g,x,y,0,k);
  if(a.dy)g.transform(0,1,a.dy,0,0,0);else g.scale(1,a.side);
  g.globalAlpha*=1-ramp((d-.2)/.31);
  place(g,0,0,-.4*lift,1);
  stroke(g,-9,-4,-29,6+run*5,-7,8,ink,red);
  for(var i=0;i<4;i++){
    var front=i%2,step=(i<2?-1:1)*run;
    place(g,front?9:-10,2,(front?-.45-lift:.25)+step*.6+(front?-.6:.6)*sin(go*pi),1);
    stamp(g,front,-5,-3,10,19,leg,front);g.restore();
  }
  stamp(g,'horse',-15,-23,43,33,steed);g.restore();
  place(g,-2,-4,.52*go-.13*lift,1);
  poly(g,red,[-4,-12,-17,-12+run,-28,-6+run*3,-19,-6,-27,1+run*2,-6,-3]);
  stamp(g,'guard',-21,-26,29,34,guard);g.restore();
  // 긴 칼을 어깨 뒤에 뉘었다가 앞으로 뺀다. 도감의 낮은 천장에서는 칼끝이 안쪽을 지나간다.
  var h=-18-lift*5+go*6,b=-8+go*22,ang=(-1.11-.23*lift)*(1-go)+1.71*go;
  var reach=a.big?63:51,room=(a.room+y-2)/k+h;
  var size=a.dy||a.side<0?.59:Math.max(.23,Math.min(.59,room/(reach*Math.max(.1,Math.cos(ang)))));
  B.line(g,-1,-13,b,h,5,ink,1);B.line(g,-1,-13,b,h,2.6,gold,1);
  place(g,b,h,ang,.59);g.scale(1,size/.59);
  g.translate(0,-5);blade(g,a.big,a.beats.length/2,4*run,small);g.restore();g.restore();
}
// 말 위에서 내리친 한 칼. 허리보다 높은 날의 배를 따라 세 봉우리를 가른다.
function sweep(g,a,d,still,small){
  var big=a.big,q=still?1:out(d/.14),k=a.scale,h=big?16:12;
  var x=-21,end=a.length+(big?41:24),l=(end-x)*(.26+.74*q);
  place(g,x,-13-13*k,0,1);g.scale(l,k);g.globalAlpha*=1-ramp((d-.29)/.3);
  function edge(c,w){
    g.fillStyle=c;g.beginPath();g.moveTo(0,8);
    g.bezierCurveTo(.25,-12-h*w,.64,-17-h*w,1,-3);
    g.bezierCurveTo(.67,-17+h*w,.31,-12+h*w,0,8);g.fill();
  }
  if(!small){g.save();g.globalAlpha*=.28;edge(g,gold,1.36);g.restore();}
  edge(ink,.93);edge(big?gold:sky,.81);edge(ivory,.57);
  g.restore();
}
function pennant(g,i){
  B.line(g,0,0,0,-13,2,ink,1);B.line(g,0,0,0,-13,1,sun,1);
  place(g,0,-13,0,1);var b=-.5;
  poly(g,ink,[-1,-1,10,-1+b,15,-2+b,12,3,15,8+b,0,7]);
  poly(g,flags[i],[0,0,10,b,13,-1+b,10,3,13,7+b,0,6]);
  stroke(g,0,1,12,b,2,1.35,sun,ivory);
  poly(g,ivory,[2,3,5,1,8,3,5,5]);g.restore();
}
function cliff(g,i){
  // 봉우리를 잘라낼 때 윗부분과 아랫부분은 같은 빗금을 맞댄다.
  var b=13;
  poly(g,ink,[-17,1,-12,-b+3,0,-b-1,13,-b-3,18,1]);
  poly(g,stone[i],[-15,0,-11,-b+4,12,-b-2,16,0]);
  poly(g,rim[i],[-14,0,-10,-b+4,-4,-b+3,-9,-1]);
}
function summit(g,i){
  var b=13,h=30;
  poly(g,ink,[-12,-b+3,-9,-h*.66,-5,-h*.77,-2,-h,2,-h+1,9,-h*.68,13,-b-3]);
  poly(g,stone[i],[-11,-b+2,-8,-h*.64,-1,-h+1,8,-h*.65,12,-b-4]);
  poly(g,rim[i],[-10,-b+2,-7,-h*.65,-1,-h+1,0,-h*.68,-4,-b+1]);
  poly(g,ivory,[-6,-h*.76,-2,-h,2,-h+2,5,-h*.73,0,-h*.82,-3,-h*.74]);
}
function peak(g,i,up,lit,split,wave,big,small){
  var h=big?(i===1?34:27):25+i*3,b=13;
  g.scale(1,h*up/30);
  stamp(g,'cliff'+i,-18,-17,37,19,cliff,i);
  if(split)stroke(g,-13,-b+3,13,-b-3,0,3,bronze,sun);
  place(g,-13*split,5*split,0,1);
  stamp(g,'summit'+i,-13,-31,27,22,summit,i);
  if(lit){
    if(!small)poly(g,gold,[-12,-b+3,13,-b-3,0,-b,4,-21,-2,-b+1]);
    if(big){
      place(g,-2,-30,.07*wave,lit);g.scale(1,30/h);
      stamp(g,'flag'+i,-2,-16,18,17,pennant,i);g.restore();
    }
  }
  g.restore();
}
function path(g,a){
  g.translate(a.x*16+8,a.y*16+8);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);
  else g.scale(a.dx||1,a.side);
}
D.skfx.kind('silla_ridge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,small=M.compact(v),n=a.beats.length;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  var wave=still?0:sin(t*10);
  g.save();
  try{
    // 본편이 자동 절약으로 바뀌면 공용 끝동작이 걷힌다. 그때만 깃발 자리에 작은 금관 한 장을 남긴다.
    if(a.fin&&a.big&&d>.45&&d<.93&&M.compactCast(v)){
      g.save();g.globalAlpha*=ramp((d-.45)/.1)*(1-ramp((d-.78)/.15));
      regalia(g,a,.62,.87);g.restore();
    }
    if(d>=.7)return;
    if(a.dash&&!still&&d<.4){
      var run=out(d/.4);
      stroke(g,a.x*16+8,a.y*16+14,a.dash[0]*16+8,a.dash[1]*16+14,5,7*(1-run),a.big?gold:jade,ivory);
    }
    path(g,a);
    g.globalAlpha*=1-ramp((d-.25)/.45);
    g.save();g.translate(0,-13);
    stroke(g,4,1,a.length+7,1,2,5,ink,gold);
    for(var i=0;i<(a.big?3:2);i++){
      var index=i*(a.big?2:1);
      if(index>=n)break;
      var up=still?1:.28+.72*out((v.gclk-a.beats[index])/.125);
      var lit=!a.big?1:n>index+1?(still?1:.36+.64*out((v.gclk-a.beats[index+1])/.11)):0;
      var x=a.length*(i+.81)/(a.big?3:2);
      var split=a.fin?(still?1:out((d-.028*i)/.34)):0;
      place(g,x,0,0,1);g.scale(1.16,1.13*a.scale);
      peak(g,a.big?i:2-i,up,lit,split,wave,a.big,small);
      if(!small&&up<1)for(var j=0;j<2;j++){
        var h=sin(pi*up)*(12+4*j);
        oval(g,(j%2?1:-1)*(7+up*(12+j)),-h,1.5,2,rim[i]);
      }
      g.restore();
    }
    g.restore();
    if(a.fin)sweep(g,a,d,still,small);
    if(M.visibleCaster(v,a))ride(g,a,t,d,still,small);
  }finally{g.restore();}
}});
// 공격이 오른 동료의 손목에 고리와 술을 남긴다. 평타를 내지를 때 술이 뒤로 젖혀진다.
function knot(g,a,w,v,front,name,pose){
  var hand=M.wrist(w.rally,name,v.calmN?'':pose),l=!v.calmN&&w.lunge;
  var push=l?sin(pi*B.sat(l.t)):0;
  place(g,hand.x,hand.y,hand.angle+.5*push,hand.z);
  B.ring(g,0,0,1.7,1.1,ink,1);B.ring(g,0,0,1.7,.7,sun,1);
  stroke(g,0,1,-4-push*5,5-push*4,2,2,red,gold);
  if(a.big)stroke(g,0,1,-2-push*5,6-push*3,-1,2,green,jade);
  g.restore();
}
function gifts(g,v,a,d){
  var k=v.calmN?1:out(d/.18);
  for(var i=0;i<a.gifts.length;i++){
    var m=a.gifts[i],w=v.vu[m.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.atk!==m.b||m.b.t<=0)continue;
    place(g,w.x*16+8,w.y*16+17,0,.68+.32*k);
    poly(g,ink,[-7,0,0,-5,7,0,7,4,0,0,-7,4]);
    poly(g,gold,[-6,0,0,-4,6,0,6,2,0,-1,-6,2]);g.restore();
  }
}
function flash(g,big){stroke(g,-8,0,9,0,0,3.2,big?gold:jade,ivory);}
D.skfx.kind('silla_edge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var still=v.calmN,small=M.compact(v),i,j,d=v.gclk-a.mark;
  g.save();
  try{
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.47)/.31);
      gifts(g,v,a,d);
      g.save();path(g,a);
      var z=still?0:out(d/.32);
      if(z<1)stroke(g,1,0,a.length+6,-2,-6,(1-z)*(a.big?9:5),gold,ivory);
      g.restore();
    }
    for(i=a.hits.length-1;i>=0&&i>=a.hits.length-2;i--){
      var t=v.gclk-a.beats[i],u=still?0:out(t/(a.fin?.26:.15));
      if(u>=1||still&&(i!==a.hits.length-1||t>.2))continue;
      for(j=0;j<a.hits[i].length;j++){
        var h=a.hits[i][j];
        place(g,h[0],h[1],Math.atan2(a.dy,a.dx)+(i%2?-.63:.63),.85-u*.68);
        stamp(g,'flash'+a.big,-9,-4,19,8,flash,a.big);
        if(!small)spark(g,1,0,4.7);
        g.restore();
      }
    }
  }finally{g.restore();}
}});
// 깃빛 셋이 금관의 나뭇가지와 굽은 옥이 된다.
function crown(g,t){
  for(var i=-1;i<=1;i++){
    var q=out(t*2.4-.24*Math.abs(i));
    place(g,i*(30-18*q),0,i*.25,q);
    stamp(g,'branch'+i,-8,-26,16,27,branch,i);g.restore();
  }
  function branch(g,i){
    var h=i?16:22;
    B.line(g,0,0,0,-h,4,bronze,1);B.line(g,0,0,0,-h,2.4,sun,1);
    for(var j=1;j<3;j++)for(var s=-1;s<=1;s+=2){
      var y=-h*j/3;
      poly(g,gold,[0,y,s*5,y-4,s*5,y-8,s*7,y-8,s*7,y-3,0,y+3]);
      oval(g,s*6,y-6,1.25,1.3,ivory);
    }
    oval(g,0,-h,3.5,3.5,gold);oval(g,0,-h,2.3,2.3,flags[i+1]);
  }
  stroke(g,-18,-3,18,-3,8,9,bronze,sun);
  stroke(g,-18,-2,18,-2,8,5,gold,ivory);
  for(i=-1;i<=1;i+=2){
    var x=19*i+sin(11*t)*3;
    B.line(g,17*i,-2,x,8,1,gold,1);
    oval(g,x,7,2.2,3.6,green);oval(g,x-.5,6,1.1,2,jade);
  }
}
// 각성 공용 그림의 송곳은 적을 덮지 않도록 길 가장자리의 모래로 바꾼다.
D.stellar.designs.w_kimyusin_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=0;i<13;i++)spark(g,(i-6)*6,10+sin(i*6+f*9)*4,1.6+sin(i*7+f*11));
  g.restore();
};
function regalia(g,a,t,k){
  var h=(-13-(a.dy?28:a.side<0?31:10)*a.scale)*a.side;
  place(g,a.x*16+8+(a.dy?h:a.dx*a.length*.53),a.y*16+8+(a.dy?a.dy*a.length*.53:h),0,a.scale*k);
  crown(g,t);g.restore();
}
M.solo.kimyusin={floor:1,delay:.26,span:.92,
  scene:function(g,p){
    if(p.landed)return;
    var f=p.from;
    for(var i=-1;i<=1;i+=2)stroke(g,f[0]*16+8+i*12,f[1]*16+14,f[0]*16+8,f[1]*16+16,i*5,2,bronze,gold);
  },
  draw:function(g,p,t,v){
    var a=p.sillaBlade;if(!a||a.cut||v.sim.result)return;
    regalia(g,a,t,.96+.23*sin(t*pi));
  }
};
})(DS);
