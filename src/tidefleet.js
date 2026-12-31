// 이순신. 학익진은 양 날개가 차례로 쏘고, 열두 척은 세 척씩 서로 다른 쪽에서 점사한다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161b34',wine='#7a2336',red='#e43127',gold='#ffbf38',cream='#ffebb5',white='#f7ffff';
var deep='#073765',sea='#086fa5',surf='#0aaebf',foam='#a5fff5',jade='#287d75',steel='#6dc7af';
// 포탄은 박자를 예고할 뿐이다. 물보라와 젖음, 강화는 서로 다른 사건이라 방패나 면역에 따로 반응한다.
function read(c,events,i){
  var a=c.fleet,v=c.V,e=events[i];
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.bestow(c,events,i,'atk',flag);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='status'&&h.s==='wet'&&M.activeStatus(c,w,events,i,0))M.clasp(c,w,'st','wet',wash);
    if(w.u.veil||h.by!==a.id)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.v>0&&(!h.series||h.series===c.qid))
      a.hits.push({id:h.id,x:(w.x-a.x)*16,y:(w.y-a.y)*16});
    if(h.t==='gauge'&&h.v<0)a.drain.push({id:h.id,lost:-h.v,x:(w.x-a.x)*16,y:(w.y-a.y)*16});
  }
  if(!a.hits.length)return;
  if(!a.big||a.n%3===1)c.boom('boom');
  if(e.last){
    c.boom('water').shake(a.big?.26:.16).stop(a.big?.05:.03);
    if(!c.calm)c.light(c.cx,c.cy,34,foam,.48,.24);
  }
}
D.tideFleet={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||z;
    // 이동해도 물길은 처음 겨눈 곳에 남는다. 지도 끝에서는 마지막 칸까지만 잇는다.
    var x=end[0]-z[0],y=end[1]-z[1],r=Math.hypot(x,y),v=c.V;
    c.dim(big?.28:.36).castPose(foam).sfx('water');
    var a=M.bindCast(c,'fleet',read,{x:z[0],y:z[1],dx:r?x/r:c.dx,dy:r?y/r:c.dy,len:r*16,big:big,
      plan:M.beatTimes(c.S),mark:v.gclk,n:0,fin:false,cancel:false,hits:[],drain:[]});
    var span=a.plan[a.plan.length-1]+1.02;
    c.fx('yisunsin_volley',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
    c.fx('yisunsin_wave',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
  },
  hit:function(c,last){
    var a=c.fleet;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
  },
  cancel:function(c){
    c.fleet.cancel=true;M.cancelCast(c);
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 판옥선의 대나무 살과 돛대, 거북선의 등판과 용머리. 수직 사격에서도 돛은 위로 세운다.
function ship(g,turtle,spent){
  stroke(g,-22,5,16,5,3,6,sea,foam);
  if(turtle){
    poly(g,ink,[-15,-2,-10,-10,-1,-13,8,-11,14,-4,14,0]);
    poly(g,jade,[-13,-3,-9,-9,-1,-11,7,-10,13,-3]);
    for(var i=-2;i<=2;i++){
      var x=i*4,y=-11+Math.abs(i);
      poly(g,steel,[x-2,y+3,x,y+1,x+2,y+4,x,y+6]);
      poly(g,cream,[x-1,y+1,x,y-5,x+1,y+1]);
    }
    poly(g,ink,[9,-3,14,-13,23,-11,24,-6,17,-6,12,0]);
    poly(g,gold,[10,-3,15,-12,22,-10,23,-7,16,-8,12,-1]);
    poly(g,red,[16,-10,10,-14,14,-8]);rect(g,17,-10,2,2,ink);
    rect(g,19,-8,5,1,wine);rect(g,21,-7,1,2,cream);
    rect(g,13,-12,3,1,cream);rect(g,10,-7,2,2,cream);
  }else{
    rect(g,-3,-27,2.2,25,ink);
    var h=spent?12:21;
    poly(g,ink,[-11,-h,7,-h,11,-6,-11,-4,-8,-13]);
    poly(g,spent?steel:cream,[-9,-h+1,6,-h+1,9,-7,-9,-6,-6,-13]);
    poly(g,spent?jade:gold,[-9,-h+1,-4,-h+1,-5,-7,-9,-6,-6,-13]);
    for(var j=0;j<(spent?1:3);j++)rect(g,-7,-h+3.2+j*4,15,1,spent?deep:wine);
  }
  poly(g,ink,[-17,-6,-11,-4,12,-4,18,-7,13,4,-12,4]);
  poly(g,wine,[-15,-3,15,-3,11,2,-11,2]);
  rect(g,-13,-4,27,1.5,gold);
  rect(g,-10,2,21,1,red);
  for(var m=-10;m<=8;m+=6){
    rect(g,m,-2,4,3,ink);rect(g,m,-2,2,1,steel);
  }
  stroke(g,-17,6,20,1,4,3,surf,white);
}
// 열두 척의 살과 판자를 매번 그리지 않게 돛을 편 배, 접은 배, 거북선을 한 번씩만 찍어 둔다.
var hulls=[];
function launch(g,turtle,spent,wind){
  var key=turtle?2:spent?1:0,c=hulls[key];
  if(!c){
    c=hulls[key]=document.createElement('canvas');c.width=52;c.height=40;
    var b=c.getContext('2d');b.translate(24,29);ship(b,turtle,spent);
  }
  g.drawImage(c,-24,-29);
  if(!turtle)poly(g,spent?sea:red,[-2,-27,-15,-27+wind,-11,-24,-16,-22+wind,-2,-23]);
}
// 가까운 배부터 펼쳐 양쪽 날개 끝의 거북선이 마지막에 적을 감싼다.
function fleet(g,a,t,d,calm,small){
  var big=a.big,open=calm?1:out(t/(big?.35:.43)),fold=a.fin?ramp(d/.58):0;
  if(fold===1)return;
  g.save();g.globalAlpha*=1-fold;
  g.imageSmoothingEnabled=false;
  var ships=big?a.plan.length:6,bow=calm?1:ramp(t/a.plan[a.plan.length-1]);
  var span=Math.min(a.len,big?112:96);
  for(var i=0;i<ships;i++){
    var n=big?i:i<3?0:1,j=i%3+(big&&i>=6?3:0),side=(i<3||i>=9)?-1:1;
    var spent=n<a.n,lead=Math.min(a.plan[n],big?.175:.32),u=1-(a.plan[n]-t)/lead;
    var fire=!calm&&!spent&&u>0&&u<1,release=spent&&a.n===n+1&&!calm?1-ramp(d/.15):0;
    var kick=fire?sin(pi*u):0,wind=calm?0:sin(t*14+i*2.1);
    var q=j/(big?5:2),turtle=q===1;
    var turn=bow*q*q*q;
    var rear=big?-31:-25;
    var ahead=rear+q*(span*.63-rear-(big?22:32)*(1-open))+turn*(big?8:5);
    var spread=16+q*24+sin(pi*q)*6-turn*11;
    ahead+=open*14-14+(calm?0:fold*(5+13*q));
    // 큰 물마루 쪽 거북선은 파도를 딛고 오르고 반대편은 고개를 돌려 퇴로를 막는다.
    var high=side===(a.dx<0?1:-1);
    if(high)spread+=17*turn*(calm?1:1-fold);
    var off=side*(spread*(.76+.24*open)+kick*3+release*2);
    var x=a.dx*ahead-a.dy*off,y=a.dy*ahead+a.dx*off+wind*1.3;
    var k=(turtle?(big?.99:1.2):(big?.59:.94))*(.65+.35*span/(big?112:96));
    var dir=a.dx<0?-1:a.dx>0?1:side*a.dy;
    var angle=wind*.055+(turtle&&!calm?dir*((high?.13:.29)*turn-.18*open):0);
    place(g,x,y,angle,k);g.scale(dir,1);
    launch(g,turtle,spent,wind*2);
    g.restore();
    if(!fire)continue;
    var target=Math.min(a.len,16*(big?1+j:1+2*j));
    var mx=dir*k*(turtle?22:8),my=k*(turtle?-8:-1);
    x+=cos(angle)*mx-sin(angle)*my;y+=sin(angle)*mx+cos(angle)*my;
    var dx=a.dx*target-x,dy=a.dy*target-y,arc=big?8:19;
    // 포구에서 수면까지의 포물선. 발사한 배만 뒤로 밀리고 연기가 걷힌다.
    var px=x+u*dx,py=y+u*dy-4*arc*u*(1-u);
    var m=Math.max(0,u-.34);
    stroke(g,x+m*dx,y+m*dy-4*arc*m*(1-m),px,py,-1,small?1.2:2.1,red,cream);
    rect(g,px-3,py-2,6,4,ink);rect(g,px-2,py-3,4,6,ink);rect(g,px-2,py-2,3,3,gold);
    if(!small&&u<.62){
      oval(g,x,y,6*(1-u),5*(1-u),red);oval(g,x,y,4*(1-u),4*(1-u),cream);
    }
  }
  g.restore();
}
// 큰 물마루의 안쪽은 짙은 남빛으로 비우고 바깥 사면에는 휘감기는 흰 물줄기를 남긴다.
// 배와 적보다 낮은 층에서만 솟는다. 마지막에 물마루가 접히면 양쪽에 포말이 남는다.
function crest(g){
  poly(g,deep,[-84,1,-60,-6,-40,-16,-23,-37,-10,-43,3,-43,15,-38,21,-29,21,-20,15,-27,6,-28,1,-21,2,-15,8,-8,31,1]);
  poly(g,'#0857b5',[-89,1,-55,-9,-27,-36,-12,-41,9,-39,-3,-34,-10,-24,-8,-13,-3,-6,13,1]);
  poly(g,'#008ed0',[-87,1,-60,-7,-45,-16,-28,-34,-9,-42,2,-41,-12,-35,-21,-20,-20,-8,-13,1]);
  poly(g,surf,[-86,0,-54,-11,-43,-22,-32,-33,-14,-39,-28,-28,-43,-9,-15,-34,-28,-8,-32,0]);
  poly(g,foam,[-72,-2,-51,-14,-35,-33,-17,-43,-25,-36,-43,-17,-54,-10,-27,-26,-39,-12]);
  poly(g,foam,[-34,-29,-26,-40,-12,-46,4,-46,16,-40,22,-32,24,-18,19,-25,17,-20,12,-28,8,-25,6,-32,0,-30,2,-36,-12,-35,-10,-38,-24,-35]);
  poly(g,white,[-32,-32,-26,-41,-19,-42,-17,-46,-4,-48,-2,-45,5,-46,9,-43,16,-42,22,-35,23,-25,17,-34,15,-29,8,-38,7,-33,4,-38,-6,-39,-3,-42,-15,-39,-12,-43]);
  poly(g,sea,[0,-31,-7,-21,-3,-10,11,-2,2,-11,-2,-19]);
  stroke(g,-65,-4,-9,-42,-8,4,foam,white);
  stroke(g,-50,-4,-7,-38,-11,3,foam,white);
  stroke(g,-28,-2,-5,-35,-8,3,surf,foam);
  stroke(g,11,-27,21,-15,-6,6,foam,white);
}
// 흰 마루와 속의 물줄기는 한 덩어리로 새기고, 부서지는 물방울은 따로 흩어진다.
var curl;
function breaker(g,x,h,t,small,fall){
  if(!curl){
    curl=document.createElement('canvas');curl.width=124;curl.height=52;
    var b=curl.getContext('2d');b.translate(91,49);crest(b);
  }
  place(g,x,0,0,1);g.scale(1+fall*.18,h/44);
  g.imageSmoothingEnabled=false;
  g.drawImage(curl,-91,-49);
  if(!small)for(var i=0;i<12;i++){
    var u=(t*1.9+i*.37)%1,r=3+u*7;
    rect(g,Math.round(i*4-20+u*6),Math.round(-46+i*i*.11-sin(i*1.77+u*3)*r),i%2?2:3,2,i%3?white:foam);
  }
  g.restore();
}
function lane(g,a,t,d,small,calm){
  if(!a.len)return;
  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  var l=a.len*(calm?1:out(t/.31)),k=calm?0:t,dt=a.fin?d:0;
  var u=calm?1:ramp(t/a.plan[a.plan.length-1]),fold=calm?0:ramp((dt-.12)/.55);
  g.globalAlpha*=1-ramp((dt-.22)/.56);
  // 수면에서 양쪽 뱃길이 벌어졌다가 거북선이 돌아서는 차례에 닫힌다.
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    var y=(26+14*u)*(1-fold),x=l*(.64+.25*u);
    g.save();g.globalAlpha*=.84;
    g.fillStyle=deep;g.beginPath();g.moveTo(-31,1);
    g.bezierCurveTo(-12,y*.73,x*.43,y*1.23,x+2,y*.68);
    g.quadraticCurveTo(x+8,y*.4,l,0);g.fill();
    stroke(g,-31,7,x,y*.66,y*.7,17,sea,surf);
    g.restore();
    stroke(g,-34,11,x+5,y*.66,y*.68,7,surf,foam);
    stroke(g,-9,1,l,0,16+sin(k*11)*3,8,surf,foam);
    if(!small)for(var i=0;i<8;i++){
      var m=(k*.92+i*.127)%1,z=(x+21)*m-29;
      rect(g,z,6+(i%3)*y*.25+2*sin(13*m+i),5+i%4,1,i%2?white:foam);
    }
    g.restore();
  }
  if(a.dx<0)g.scale(1,-1);
  var rise=calm?.83:out(t/.49)*(.59+.41*u),h=(a.big?59:54)*rise*(1-fold);
  if(h>1)breaker(g,l*(.38+.41*u+(calm?0:.05*out(dt/.55))),h,k,small,fold);
  if(a.fin&&!a.big)for(s=-1;s<=1;s+=2)
    stroke(g,0,s*27,a.len,0,s*(calm?13:24-52*out(d/.65)),9,sea,foam);
  g.restore();
}
function volley(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    g.translate(x,y);
    lane(g,a,t,d,small,calm);
    fleet(g,a,t,d,calm,small);
  }finally{g.restore();}
}
// 포탄은 타격 직전에 사라지고 그 박자에 맞은 사람의 발치에서만 물이 솟는다.
var jet;
function splash(g,k,seed,small,calm){
  if(!jet){
    jet=document.createElement('canvas');jet.width=13;jet.height=27;
    var b=jet.getContext('2d');b.translate(0,26);
    poly(b,surf,[1,1,2,-15,6,-26,13,-26,9,-20,6,0]);
    poly(b,white,[1,0,3,-17,6,-26,13,-26,6,-18]);
  }
  var h=calm?7:11+15*sin(pi*k),r=calm?6:4+5*k;
  rect(g,-r,0,r*2,2,foam);
  for(var s=-1;s<=1;s+=2){
    var m=h*((seed%2?1:-1)===s?.68:1);
    g.save();g.scale(s,1);
    g.drawImage(jet,0,-m,r+4,m+1);
    if(!small)rect(g,r+2,-m-4,2,2,foam);
    g.restore();
  }
}
// 젖은 발밑에는 파도 한 자락, 공격이 오른 자리에는 함대가 접은 돛의 깃발이 남는다.
function wash(g,a,w,v){
  var q=v.calmN?.6:((v.gclk-a.at)*1.7+w.x*.23)%1;
  stroke(g,-7,-2,7,-1,4,2.4,sea,foam);
  rect(g,-6,-7+6*q*q,1.6,2.5,foam);
}
function flag(g,a,w,v){
  var h=v.calmN?1:out((v.gclk-a.mark)/.23),wind=v.calmN?0:sin(v.gclk*11+w.y);
  place(g,-5,0,0,.8*h);
  rect(g,-1,-11,2,11,ink);
  poly(g,wine,[0,-11,-10,-12+wind,-6,-8,-10,-5+wind,0,-6]);
  poly(g,gold,[0,-11,-8,-11+wind,-4,-9,-6,-7,0,-8]);g.restore();
}
function wave(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||!a.n||v.sim.result)return;
  var d=v.gclk-a.mark,k=d/(a.fin?.43:a.big?.16:.31),calm=v.calmN,small=M.compact(v);
  g.save();
  try{
    g.translate(x,y);
    if(k<1){
      g.save();g.globalAlpha*=1-ramp((k-.41)/.59);
      for(var i=0;i<a.hits.length;i++){
        var w=a.hits[i];
        place(g,w.x,w.y+6,0,a.fin?1.07:.8);
        splash(g,k,i+a.n,small,calm);g.restore();
      }
      g.restore();
    }
    if(!a.fin)return;
    if(!calm&&d<.39)for(var j=0;j<a.drain.length;j++){
      var z=a.drain[j],u=d/.39;
      stroke(g,z.x-3,z.y+5,z.x+10,z.y+4-z.lost*.68*sin(pi*u),-9,7*(1-u),sea,white);
    }
  }finally{g.restore();}
}
D.skfx.kind('yisunsin_volley',{L:0,draw:volley});
D.skfx.kind('yisunsin_wave',{L:0,draw:wave});
M.solo.yisunsin={floor:1,delay:.04,span:.96,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+12;
    var dx=p.tx-x,dy=p.ty+4-y,h=Math.hypot(dx,dy);
    if(!h)return;
    place(g,x,y,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      var u=h*(p.h*(p.aw?4:2)%1);
      stroke(g,u,s*7,Math.min(h,u+19),s*10,3*s,3,sea,foam);
    }
    g.restore();
  },
  // 두 갈래 물살이 뱃길 끝에서 서로 마주 말리고 열두 개의 흰 포말로 풀린다.
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y,len=Math.hypot(dx,dy);
    if(!len)return;
    var u=out(t/.71),h=sin(pi*t),r=6+8*h;
    place(g,x,y+4,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      var b=6+(len-6)*u-Math.min(len*.3,25)*h;
      stroke(g,b*.2,5,b,10,19*h,14*h,deep,surf);
      stroke(g,b*.2,7,b,12,23*h,6*h,foam,white);
      g.translate(b,10);
      g.beginPath();g.moveTo(0,0);
      for(var i=1;i<=24;i++){
        var q=i/24,theta=q*pi*(1.4+.75*u),m=r*(1-.68*q);
        g.lineTo(m*sin(theta),r-m*cos(theta));
      }
      g.lineWidth=9*h;g.strokeStyle=deep;g.stroke();
      g.lineWidth=6*h;g.strokeStyle=surf;g.stroke();
      g.lineWidth=3*h;g.strokeStyle=foam;g.stroke();
      for(i=0;i<6;i++){
        var angle=(i+1)*.43+u*.96,bubble=r*(1.38-i*.087);
        oval(g,bubble*sin(angle),r-bubble*cos(angle),(3-i*.27)*h,2*h,white);
      }
      g.restore();
    }
    g.restore();
  }
};
})(DS);
