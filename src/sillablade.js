// 김유신. 바위가 솟는 때와 갈라지는 때를 나눈다. 세 봉우리의 깃빛은 마지막에 금관 하나가 된다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#172039',bronze='#99451f',gold='#ffbd29',sun='#ffe06b',ivory='#fffadb';
var red='#e33232',blue='#2052c5',green='#04846d',jade='#6dfbd0',sky='#adf0ff';
var flags=[red,green,blue],stone=['#984826','#146f67','#3c5489'],rim=['#ffa951','#69deba','#9dbef7'];
function spark(g,x,y,k){
  place(g,x,y,0,k);poly(g,ivory,[-1,0,-.21,-.18,0,-1.25,.19,-.18,1,0,.19,.19,0,1.25,-.2,.19]);g.restore();
}
// 적의 체력과 숫자 쪽은 비운다. 세로로 달리면 산맥을 길 옆에 눕힌다.
function stage(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k;
  var tx=a.x*16+8-cam.x,ty=a.y*16+8-cam.y;
  var room=a.dy?Math.max(tx,w-tx):Math.max(ty,h-ty);
  a.side=a.dy?(tx>w/2?-1:1):(h-ty<48&&ty>h-ty?-1:1);
  if(!a.dy&&a.side>0)room=h-ty;
  a.scale=Math.max(.46,Math.min(1,(room-17)/54));
  a.edge=12+54*a.scale;
}
D.sillaBlade={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.sillaBlade={x:f[0],y:f[1],dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),
      length:16*Math.max(1,c.tiles.length),big:big,at:c.V.gclk,mark:c.V.gclk,end:b[b.length-1],
      beats:[],hits:[],gifts:[],cut:false,fin:false,dash:null};
    stage(c.V,a);
    c.readBeat=D.sillaBlade.read;
    c.dim(big?.47:.23).castPose(gold).sfx('charge');a.cast=c.v&&c.v.cast;
    c.fx('silla_ridge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+1});
    c.fx('silla_edge',{a:a,x:a.x,y:a.y,x1:e[0],y1:e[1],dur:a.end+.83});
  },
  tap:function(c,last){
    var a=c.sillaBlade;
    a.mark=c.V.gclk;a.beats.push(a.mark);a.fin=last;
    if(last){
      c.boom('sword').light(c.cx,c.cy,34,gold,.52,.36);
      if(c.ids&&c.ids.length)c.shake(a.big?.27:.16).stop(.045);
    }else c.sfx(a.big&&a.beats.length%2===0?'guard':'quakeHit');
  },
  read:function(c,events,i){
    var a=c.sillaBlade,w,e,ids=events[i].ids||[],hits=[];
    a.hits.push(hits);
    while(++i<events.length){
      e=events[i];
      if(e.t==='skill'||e.t==='beat'||e.t==='ultPulse'||e.t==='atk'||e.t==='seqEnd'||e.t==='zoneTick')break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        hits.push([w.x*16+8,w.y*16+6]);
      if(!a.fin)continue;
      // 길 끝이 막힐 수도 있고 더 센 공격 강화가 남아 있을 수도 있다. 실제로 일어난 것만 그린다.
      if(e.t==='leap'&&e.id===c.u.id&&e.dash)a.dash=[e.x,e.y];
      if(e.t==='buff'&&e.s==='atk'&&e.p>0&&w.u.side===c.u.side&&w.u.buffs.atk)
        a.gifts.push({id:e.id,b:w.u.buffs.atk});
    }
  },
  cancel:function(c){
    var a=c.sillaBlade;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
// 칼날은 무게가 실리는 등과 빛을 받는 날을 나누고, 자루 뒤쪽 고리에는 술을 늘인다.
function blade(g,big,k,wave){
  var l=big?51:39;
  poly(g,ink,[-3,1,-3,-l,0,-l-7,4,-l+3,4,1]);
  poly(g,big?gold:sky,[-2,0,-2,-l,.3,-l-5,3,-l+3,3,0]);
  poly(g,ivory,[0,0,.3,-l-5,3,-l+3,3,0]);
  B.line(g,-1,0,-1,-l+1,.95,big?bronze:blue,1);
  if(big)for(var i=0;i<3;i++)spark(g,.2,-10-i*10,k>i?3.4:1.3);
  poly(g,ink,[-9,-4,-2,-2,2,-2,9,-4,7,2,2,3,2,13,-2,13,-2,3,-7,2]);
  poly(g,gold,[-8,-3,0,-1,8,-3,6,1,0,2,-6,1]);
  for(var j=0;j<3;j++)B.line(g,-2,3+j*3,2,5+j*3,1.7,red,1);
  B.ring(g,0,15,4,3.3,ink,1);B.ring(g,0,15,4,1.9,gold,1);
  stroke(g,0,19,-14+wave,26,6,5,red,gold);
  stroke(g,0,19,5+wave,29,-5,3,red,gold);
}
function pennant(g,i,k,b){
  B.line(g,0,0,0,-13*k,2,ink,1);B.line(g,0,0,0,-13*k,1,sun,1);
  place(g,0,-13*k,0,k);
  poly(g,ink,[-1,-1,10,-1+b,15,-2+b,12,3,15,8+b,0,7]);
  poly(g,flags[i],[0,0,10,b,13,-1+b,10,3,13,7+b,0,6]);
  stroke(g,0,1,12,b,2,1.35,sun,ivory);
  poly(g,ivory,[2,3,5,1,8,3,5,5]);g.restore();
}
function peak(g,i,up,lit,split,wave,big,small){
  // 봉우리를 잘라낼 때 윗부분과 아랫부분은 같은 빗금을 맞댄다.
  var h=(big?(i===1?34:27):25+i*3)*up,b=Math.max(.5,h*.43);
  poly(g,ink,[-17,1,-12,-b+3,0,-b-1,13,-b-3,18,1]);
  poly(g,stone[i],[-15,0,-11,-b+4,12,-b-2,16,0]);
  poly(g,rim[i],[-14,0,-10,-b+4,-4,-b+3,-9,-1]);
  if(split)stroke(g,-13,-b+3,13,-b-3,0,3,bronze,sun);
  place(g,-10*split,5*split,0,1);
  poly(g,ink,[-12,-b+3,-9,-h*.66,-5,-h*.77,-2,-h,2,-h+1,9,-h*.68,13,-b-3]);
  poly(g,stone[i],[-11,-b+2,-8,-h*.64,-1,-h+1,8,-h*.65,12,-b-4]);
  poly(g,rim[i],[-10,-b+2,-7,-h*.65,-1,-h+1,0,-h*.68,-4,-b+1]);
  poly(g,ivory,[-6,-h*.76,-2,-h,2,-h+2,5,-h*.73,0,-h*.82,-3,-h*.74]);
  if(lit){
    if(!small)poly(g,gold,[-12,-b+3,13,-b-3,0,-b,4,-h*.69,-2,-b+1]);
    if(big){
      place(g,-2,-h,0,1);pennant(g,i,lit,wave);g.restore();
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
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=still||v.lite||v.lowFx||v.fxK<1,n=a.beats.length;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0,q=a.fin?(still?1:out(d/.18)):0;
  var wave=still?0:sin(t*10),split=a.fin?(still?1:out(d/.32)):0;
  g.save();
  try{
    if(a.dash&&!still&&d<.4){
      var run=out(d/.4);
      stroke(g,a.x*16+8,a.y*16+14,a.dash[0]*16+8,a.dash[1]*16+14,5,7*(1-run),a.big?gold:jade,ivory);
    }
    path(g,a);
    g.globalAlpha*=1-ramp((d-.25)/.45);
    g.translate(0,a.edge);
    stroke(g,4,1,a.length+7,1,2,5,ink,gold);
    for(var i=0;i<(a.big?3:2);i++){
      var index=i*(a.big?2:1);
      if(index>=n)break;
      var up=still?1:.28+.72*out((v.gclk-a.beats[index])/.125);
      var lit=!a.big?1:n>index+1?(still?1:.36+.64*out((v.gclk-a.beats[index+1])/.11)):0;
      var x=a.length*(i+.65)/(a.big?3:2);
      place(g,x,0,0,a.scale);
      peak(g,a.big?i:2-i,up,lit,split,wave,a.big,small);
      if(!small&&up<1)for(var j=0;j<4;j++){
        var h=sin(pi*up)*(12+4*j);
        oval(g,(j%2?1:-1)*(7+up*(12+j)),-h,1.5,2,rim[i]);
      }
      g.restore();
    }
    var k=still?1:out(t/.2),hold=still?0:ramp((t/a.end-.65)/.35);
    place(g,-2+q*(a.length*.72),-a.scale*(17+9*(1-q)),(-.25-.38*hold+q*(1.82+.38*hold)),(.6+.4*k)*a.scale*.74);
    blade(g,a.big,n/2,4*wave);g.restore();
    if(a.fin)stroke(g,0,-10*a.scale,a.length+9,-17*a.scale,-5,6*(1-.7*q),gold,ivory);
  }finally{g.restore();}
}});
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
D.skfx.kind('silla_edge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=still||v.lite||v.lowFx||v.fxK<1,i,j,d=v.gclk-a.mark;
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
        stroke(g,-8,0,9,0,0,3.2,a.big?gold:jade,ivory);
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
    var h=i?16:22;
    B.line(g,0,0,0,-h,4,bronze,1);B.line(g,0,0,0,-h,2.4,sun,1);
    for(var j=1;j<3;j++)for(var s=-1;s<=1;s+=2){
      var y=-h*j/3;
      poly(g,gold,[0,y,s*5,y-4,s*5,y-8,s*7,y-8,s*7,y-3,0,y+3]);
      oval(g,s*6,y-6,1.25,1.3,ivory);
    }
    oval(g,0,-h,3.5,3.5,gold);oval(g,0,-h,2.3,2.3,flags[i+1]);
    g.restore();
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
M.solo.kimyusin={floor:1,delay:.26,span:.92,
  scene:function(g,p){
    if(p.landed)return;
    var f=p.from;
    for(var i=-1;i<=1;i+=2)stroke(g,f[0]*16+8+i*12,f[1]*16+14,f[0]*16+8,f[1]*16+16,i*5,2,bronze,gold);
  },
  draw:function(g,p,t,v){
    var a={x:p.from[0],y:p.from[1]},end=p.tiles&&p.tiles[p.tiles.length-1]||p.from;
    a.dy=end[1]-a.y;stage(v,a);
    var x=(end[0]+a.x)*8+8,y=(end[1]+a.y)*8+8;
    var h=(a.edge-14*a.scale)*a.side;
    place(g,x+(a.dy?h:0),y+(a.dy?0:h),0,a.scale*(.86+.23*sin(t*pi)));
    crown(g,t);g.restore();
  }
};
})(DS);
