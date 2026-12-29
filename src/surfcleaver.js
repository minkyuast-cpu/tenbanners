// 양날이 물을 한 번씩 감아 올리고 각성하면 고래가 마지막 물살을 가른다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#09142d',navy='#132963',blue='#1554ad',sea='#008eca',jade='#0ccdbf',mint='#7effe7',
    ice='#a5eaff',white='#f8ffff',brass='#a04e22',gold='#ffb630',bone='#fff2b6',slate='#406288';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 물살과 해저 절벽이 함께 읽는 젖음, 둔화, 밀려난 자리.
M.surfBeat=function(c,ev,i,wetDraw,slowDraw){
  var e=ev[i],v=c.V,a=c.surf,b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  // 여진은 처음 휘두른 자리에 남고, 점사는 새 칸을 중심으로 다시 퍼진다.
  if(a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+8;}
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    // 사이 타격에는 대상 목록이 없을 수 있다. 그때는 이 기술의 연속 타격 번호로 가린다.
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&
        (h.series?h.series===c.qid:e.ids))b.hits.push(h.id);
    if(!e.last)continue;
    if(h.t==='status'&&(h.s==='wet'||a.big&&h.s==='slow')&&M.activeStatus(c,w,ev,i,0)){
      var wet=h.s==='wet';
      M.clasp(c,w,'st',h.s,wet?wetDraw:slowDraw);
      w[wet?'spray':'snare'].full=w.u.st[h.s].t;
      a[h.s].push(h.id);
    }
    if(h.t==='knock'&&!h.pull&&!w.u.veil&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  return b;
};
function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.surf,b=M.surfBeat(c,ev,i,drip,drag);
  if(!M.visibleCaster(v,a)||e.t!=='beat')return;
  if(!e.last&&e.i===0){M.windup(c,'spin',c.S.beats[1]-c.S.beats[0],3);c.sfx('whirl');}
  if(!b.hits.length)return;
  c.boom(e.last?'water':'wind').shake(e.last?(a.big?.45:.3):.16).stop(e.last?.05:.02);
  if(!c.calm)c.light(a.x/16-.5,a.y/16-.5,43,ice,.44,.22);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('attuma',big),{guest:'attuma',own:1,tier:big?5:4,
    motion:big?'양날로 물살을 감아 고래와 함께 내려찍기':'양날을 거꾸로 돌려 두 물결 일으키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.52).castPose(ice).sfx('whirl');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'surf',read,{big:big,owner:c.u,s:c.u.face<0?-1:1,x:o[0]*16+8,y:o[1]*16+8,
        times:M.beatTimes(c.S),span:c.e.dur,taps:[],push:[],wet:[],slow:[]});
      M.windup(c,'spin',c.S.beats[0],3);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('surfCurrent',{a:a,dur:a.span+1.06});
      c.fx('surfEdge',{a:a,dur:a.span+.82});
    },cancel:M.cancelCast
  });
});
// 어깻죽지에 맺힌 물이 얻어맞을 때 튀고 걸음을 옮길 때 떨어진다.
function drip(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.wet.t/w.spray.full),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var t=v.calmN?.25:((v.gclk-a.end.at)*1.56+w.u.x*.31)%1,hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-5+.7*walk-2*hit,-8.5+5*t*t-hit*2,.2*walk,.6+.32*f);
  poly(g,ink,[0,-5,3,0,3,2,1,4,-2,3,-3,0]);
  poly(g,sea,[0,-3,2,0,2,2,0,3,-2,1]);box(g,mint,-1,0,2,2);box(g,white,-1,-1,1,2);g.restore();
  if(!M.compact(v))box(g,ice,4-walk,-9+7*t,1.4,1.6);
}
// 둔화는 발을 당기는 작은 역류다. 물방울과 별개로 풀려야 한다.
function drag(g,a,w,v,front,name,pose,step){
  var f=sat(w.u.st.slow.t/w.snare.full),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var pull=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,walk-1.5*pull,-1.6,.1*walk-.13*pull,.8+.18*f);
  var x=7+3*pull;
  poly(g,ink,[-x,0,-x-2,-4,-4,-2,4,-1,6,-5,9,-4,7,1,3,3,-4,2]);
  poly(g,blue,[-x,0,-x-1,-2,-4,-1,5,0,6,-4,8,-3,6,1,3,2,-4,1]);
  poly(g,mint,[-x-1,-2,-4,-1,5,0,6,-4,8,-3,6,0,2,1,-4,0]);
  box(g,white,6,-4,2,1);g.restore();
}
// 쌍날의 굽은 등과 이빨을 나눈다. 손잡이가 기울면 양쪽 끝의 크기가 엇갈린다.
function blade(g,side,small){
  var edge=side?gold:mint;
  poly(g,ink,[-3,-3,1,-5,4,-4,11,-10,17,-12,16,-7,21,-8,18,0,20,6,15,5,15,10,8,8,2,4,-3,3]);
  poly(g,slate,[-2,-2,5,-3,13,-9,15,-10,14,-5,19,-6,16,0,18,4,13,3,13,8,8,6,4,3,-2,2]);
  poly(g,bone,[4,-3,14,-10,13,-4,18,-6,15,0,17,4,12,2,13,8,7,5,10,2,11,-4]);
  poly(g,white,[4,-3,14,-10,13,-7,9,-4,8,-2]);
  poly(g,ink,[0,0,9,-3,7,0,10,2,4,3]);
  poly(g,edge,[1,0,7,-2,5,0,8,2,4,2]);
  box(g,ink,-3,-4,4,8);box(g,brass,-2,-3,2,6);box(g,gold,-2,-3,2,3);
  if(!small){box(g,ice,0,-2,2,2);box(g,white,11,2,2,2);}
}
function spin(g,a,t,small,still){
  var T=a.times,mid=T[a.big?1:0],end=T[a.big?3:1],ret=still?0:ramp((t-end)/(a.big?.23:.42));
  if(ret>=1)return;
  var q=still?.35:t<mid?t/mid:1+sat((t-mid)/(end-mid)),dir=q<1?1:-1;
  var phase=q<1?q:2-q,turn=pi*(-.27+2*(.22*phase+.78*ramp(phase)))-ret*1.3;
  var z=sin(turn),x=cos(turn),reach=(a.big?28:25)*(.76+.24*out(t/.2)),r=still?1:1-.36*ret;
  if(still)reach=24;
  place(g,0,-4,0,r);g.globalAlpha*=1-ret;
  var angle=Math.atan2(z*.64,x),len=reach*Math.hypot(x,z*.64);
  // 두 날이 지나간 물길은 반 바퀴씩만 남겨 반대쪽 공격을 가리지 않는다.
  for(var j=-1;j<=1;j+=2){
    var tip=1+.15*j*z;
    place(g,0,0,angle+(j<0?pi:0),1);
    box(g,ink,0,-2,len+2,4);box(g,slate,0,-1,len,2);box(g,bone,0,-1,len,1);
    for(var k=3;k<len-3;k+=5){box(g,ink,k,-2,3,4);box(g,gold,k+1,-2,1,3);}
    place(g,len,0,0,tip);
    if(!still&&!small)stroke(g,13,0,3,-dir*23,dir*13,7,sea,white);
    blade(g,a.big&&j>0,small);g.restore();g.restore();
  }
  g.restore();
}
// 한 물결 안에서도 바깥 거품이 앞서가고 깊은 층은 한 박자 늦게 돌아간다.
function curl(g,x,y,size,sign){
  place(g,x,y,0,size);g.scale(sign,1);
  poly(g,ink,[-17,5,-11,1,-8,-8,-4,-12,4,-14,10,-11,12,-6,7,-8,4,-6,6,-1,13,2,5,6,-7,7]);
  poly(g,blue,[-14,4,-9,1,-7,-7,-3,-11,4,-13,9,-10,4,-10,2,-6,5,0,11,2,4,5,-6,6]);
  poly(g,jade,[-13,4,-8,1,-6,-6,-1,-11,4,-11,1,-8,0,-3,5,2,8,2,3,4,-3,3,-4,0,-6,3]);
  poly(g,mint,[-10,1,-7,-7,-3,-11,4,-13,9,-10,10,-8,6,-9,3,-7,3,-4,0,-6,-3,-5,-5,-1,-6,-3]);
  poly(g,white,[-8,-5,-5,-10,1,-13,6,-12,10,-9,5,-10,3,-8,2,-10,-1,-9,-2,-7,-4,-8]);
  box(g,white,-5,-14,3,2);box(g,ice,9,-5,2,2);g.restore();
}
function stream(g,a,t,d,small,still){
  if(d>.93)return;
  var T=a.times,mid=T[a.big?1:0],end=T[a.big?3:1],u=still?.4:t<mid?t/mid:1+sat((t-mid)/(end-mid));
  var launch=still?1:out(t/.31),breaks=ramp(d/.34),fall=ramp((d-.26)/.67);
  var turn=u<1?u:2-u,ang=pi*(-.27+2*(.22*turn+.78*ramp(turn)))-breaks*1.48;
  var radius=26+17*launch+12*breaks+6*fall,n=small?10:19;
  g.save();g.globalAlpha*=1-fall;
  for(var s=-1;s<=1;s+=2){
    var ph=ang+(s<0?pi:0);
    for(var j=0;j<4;j++){
      var w=(7-j*1.7)*(1+.24*breaks),k;
      g.beginPath();
      for(k=0;k<=2*n+1;k++){
        var h=k>n?2*n+1-k:k,f=h/n,b=ph-f*pi*.93;
        var r=radius-5*f+(k>n?-1:1)*w*(1-.8*f)+2*sin(11*f+ph)+j;
        g.lineTo(cos(b)*r,sin(b)*r*.63+2-2*j);
      }
      g.closePath();g.fillStyle=j===0?ink:j===1?blue:j===2?jade:ice;g.fill();
    }
    var crest=.68+.33*launch+.34*breaks-.59*fall;
    curl(g,radius*cos(ph),radius*.63*sin(ph)-2,crest,s);
    if(!small)for(j=1;j<=6;j++){
      var a0=ph-j*.41,l=radius+j%3*4;
      box(g,j%2?white:mint,l*cos(a0),l*.63*sin(a0)-5-(j%3)*3,3,2);
    }
  }
  g.restore();
}
// 몸은 포물선을 따르고 꼬리와 가슴지느러미는 각기 다른 때에 물을 누른다.
function whale(g,a,t,d,small,still){
  var begin=a.times[1],q=still?.55:sat((t-begin)/(a.span-begin)),sink=ramp(d/.25);
  if(q<=0||sink>=1)return;
  var lift=4*q*(1-q),x=-48+77*q+10*sink,y=8-lift*41-23*q+47*sink;
  var angle=-.92+1.58*q+.56*sink,k=sin(q*2*pi-.9);
  g.save();g.beginPath();g.rect(-86,-80,172,89);g.clip();
  place(g,x,y,angle,(small?.86:1.05)*(.78+.22*out(q*4)));
  place(g,-17,1,.33*k-.19,1);
  poly(g,ink,[5,-7,-13,-3,-22,-12,-31,-12,-27,-6,-20,0,-27,7,-29,14,-20,11,-12,4,4,6]);
  poly(g,blue,[4,-5,-14,-2,-23,-10,-28,-11,-25,-6,-18,0,-25,7,-27,11,-21,9,-12,2,4,4]);
  poly(g,mint,[-20,-6,-25,-8,-28,-11,-23,-10,-14,-2,-17,-3]);
  poly(g,sea,[-12,2,-21,9,-27,11,-25,8,-19,6]);g.restore();
  poly(g,ink,[-23,0,-18,-7,-14,-8,-18,-15,-11,-14,-6,-11,5,-14,18,-14,26,-11,32,-6,34,0,31,6,23,11,13,14,1,13,-15,7]);
  poly(g,navy,[-23,0,-17,-6,-10,-7,-15,-13,-10,-12,-6,-9,6,-12,18,-12,25,-10,30,-6,32,0,30,5,20,10,11,12,1,11,-14,6]);
  poly(g,blue,[-22,0,-17,-6,-7,-8,5,-12,18,-12,25,-10,30,-6,31,-3,20,-4,8,-2,-2,3,-9,3,-13,1]);
  poly(g,sea,[-18,-4,-9,-8,4,-12,18,-12,25,-10,29,-7,16,-8,5,-6,1,-3,-9,-5]);
  poly(g,mint,[-15,-6,4,-12,18,-12,23,-10,8,-10,1,-7,-5,-7]);
  poly(g,ice,[-13,5,-2,6,10,3,20,4,31,0,29,5,22,9,13,12,1,11]);
  poly(g,white,[2,7,11,4,20,5,30,1,28,4,17,7,10,6]);
  poly(g,ink,[10,2,20,3,31,-1,29,1,20,5]);
  if(!small)for(var j=0;j<4;j++){
    var r=11+j*4;
    poly(g,slate,[r,6,r+2,6,r-2,12-j,r-4,12-j]);
    box(g,ice,-8+j*4,-3-j%2*2,2,1.5);
  }
  box(g,ink,11,-3,6,5);box(g,gold,12,-2,4,3);box(g,white,13,-2,2,2);
  place(g,4,4,-.48+.79*lift+.26*k,1);
  poly(g,ink,[-6,-2,4,-3,2,4,-7,13,-19,16,-16,11]);
  poly(g,blue,[-5,-1,2,-2,0,4,-8,11,-16,14,-14,11]);
  poly(g,ice,[1,1,0,4,-8,11,-16,14,-9,9]);g.restore();
  g.restore();g.restore();
  if(still||small)return;
  if(q<.55)curl(g,-49,3,1.15-1.4*q,-1);
  if(q>.82)curl(g,49,5,1.39*ramp((q-.82)/.18),1);
}
X.kind('surfCurrent',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN&&a.end)return;
  var age=a.end?v.gclk-a.end.at:0;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  stream(g,a,v.gclk-a.at,age,M.compactCast(v),v.calmN);g.restore();
  if(!a.end||age>.41)return;
  // 막힌 칸에는 밀린 꼬리가 없다. 실제로 밀려난 칸 수만큼 물길을 긋는다.
  for(var i=0;i<a.push.length;i++){
    var h=a.push[i],k=age/.41,u=v.vu[h.id];if(!u||u.gone||u.u.veil)continue;
    stroke(g,h.x,h.y,h.x+h.dx,h.y+h.dy,4,9*(1-k),blue,mint);
    stroke(g,h.x,h.y,h.x+h.dx,h.y+h.dy,-5,5*(1-k),sea,white);
  }
}});
X.kind('surfEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.taps[a.taps.length-1],still=v.calmN;
  if(!M.visibleCaster(v,a)||still&&a.end)return;
  var d=a.end?v.gclk-a.end.at:0,t=v.gclk-a.at,small=M.compactCast(v);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  spin(g,a,t,small,still);
  if(a.big)whale(g,a,t,d,small,still);
  g.restore();
  if(!b||still)return;
  var q=sat((v.gclk-b.at)/(a.end?.34:a.big?.135:.26));if(q===1)return;
  var sign=a.taps.length%2?1:-1;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+8,-sign*.55,(a.end?1:.74)*(1-q*q));
    poly(g,ink,[-14,1,-4,-2,-7,-9,1,-3,12,-4,6,0,11,6,2,3,-1,7,-4,3]);
    poly(g,a.big?gold:mint,[-12,1,-2,-1,-5,-7,1,-2,9,-3,4,0,8,4,1,2,-1,5,-3,2]);
    poly(g,white,[-11,1,0,-1,8,-3,1,1,-1,3]);g.restore();
  }
}});
// 각성 뒤에 따로 솟는 꼬리. 물속으로 사라질 때까지 같은 쪽 수면을 가른다.
M.solo.attuma={floor:0,delay:.07,span:.74,
  scene:function(g,p){
    var a=p.surf;if(!a||a.end||a.cut||a.owner.veil||a.owner.dead)return;
    var k=out(p.t/a.span);
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x-46*s*k,a.y+3,a.x+46*s*k,a.y+3,s*36,4,sea,ice);
  },
  draw:function(g,p,t,v){
    var a=p.surf;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    var k=sin(pi*t),x=45+11*t;
    place(g,a.x,a.y+6,0,1);g.scale(a.s,1);
    place(g,x,0,-.47+.68*t,k);
    poly(g,ink,[-5,0,-6,-10,-20,-17,-23,-27,-11,-25,0,-18,12,-27,24,-28,20,-18,7,-10,4,0]);
    poly(g,navy,[-4,0,-4,-11,-18,-18,-21,-25,-11,-23,0,-15,13,-25,22,-26,18,-19,5,-11,3,0]);
    poly(g,sea,[-3,0,-4,-11,-18,-18,-21,-25,-13,-22,-6,-16,0,-14,13,-25,22,-26,13,-21,2,-12]);
    poly(g,mint,[0,-15,13,-25,22,-26,14,-23,8,-17]);
    poly(g,ice,[-2,-15,-12,-22,-21,-25,-11,-23]);g.restore();
    for(var j=-1;j<=1;j+=2){
      curl(g,x+j*(8+18*t),1,.83*k,j);
      for(var i=0;i<4;i++){
        var q=ramp(t),h=4*q*(1-q)*(17+i*6);
        box(g,i%2?white:mint,x+j*(9+q*(20+i*4)),-h,2,3);
      }
    }
    g.restore();
  }
};
})(DS);
