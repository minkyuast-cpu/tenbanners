// 표식을 꽂는 짧은 작살과, 쐐기 둘을 맞물려 바위를 꿰는 긴 창.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#12162c',iron='#36425e',steel='#768da5',frost='#bcdeec',white='#fffdf2';
var pine='#073d47',jade='#008a76',leaf='#3ad296',lime='#c3ff73',mint='#bbffe3';
var grape='#64183c',red='#e4253e',poppy='#ff7648',brass='#b86627',gold='#ffc443',sun='#fff8a3';
// 전법의 마지막 칸은 창이 향한 끝이 아니라 옆으로 친 자리다.
// 처음 달린 방향을 따라간 거리와 양옆 거리를 따로 잰다. 벽에 막힌 쪽에는 날개를 달지 않는다.
function measure(a,tiles){
  for(var i=0;i<tiles.length;i++){
    var x=tiles[i][0]*16+8-a.x,y=tiles[i][1]*16+8-a.y;
    var along=x*a.dx+y*a.dy,across=y*a.dx-x*a.dy;
    if(across)a.wings.push({x:along,y:across});
    else a.len=Math.max(a.len,along);
  }
}
function read(c,events,i){
  var a=c.borepoint,v=c.V,e=events[i];
  if(a.cut||a.shot||!e.last||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var seen=Object.create(null),blocked=Object.create(null);
  var b=a.shot={at:v.gclk,hits:[],blocks:[],push:[],signs:[]};
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='leap'&&h.dash)b.land=[h.x,h.y];
      if(h.t==='ride'&&h.kind==='split')b.split=h.to;
      continue;
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='status'&&h.s===a.status&&M.activeStatus(c,w,events,i,a.power)){
      M.clasp(c,w,'st',h.s,a.big?weight:barb);b.signs.push(h.id);
    }
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type===(c.u.dtype||'phys')&&!seen[h.id]&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,x:x,y:y});
    }
    if(h.t==='shd'&&h.v>0&&!blocked[h.id]){blocked[h.id]=true;b.blocks.push({id:h.id,x:x,y:y});}
    // 뒤가 막혀도 밀림 사건은 온다. 실제로 바뀐 칸만 흙먼지와 잇는다.
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+8,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){c.sfx(b.blocks.length?'guard':'swoosh');return;}
  c.boom(a.big?'quakeHit':'slam').shake(a.big?.42:.24).stop(a.big?.07:.037);
  if(!v.calmN){
    var z=b.hits[0];c.light((z.x-8)/16,(z.y-8)/16,a.big?46:33,a.big?lime:poppy,.68,.32);
    if(a.big)c.flash(mint,.066);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rak',big),{guest:'rak',tier:big?5:4,own:1,
    motion:big?'두 쐐기를 모아 바위를 꿰뚫기':'붉은 끈을 묶은 창으로 표식 꽂기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(big?leaf:poppy).sfx(big?'swell':'charge');
      var f=c.e.from||[c.ux,c.uy],t=c.tiles[0],dx=t?t[0]-f[0]:c.u.face<0?-1:1,dy=t?t[1]-f[1]:0;
      var h=c.S.eff.find(function(e){return e.t==='status';});
      var a=M.bindCast(c,'borepoint',read,{big:big,source:c.v,wait:c.e.dur,status:h.s,power:h.p||0,
        x:f[0]*16+8,y:f[1]*16+8,angle:Math.atan2(dy,dx),dx:dx,dy:dy,len:0,wings:[]});
      measure(a,c.tiles);
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.wait,big?6:3);
      c.fx('boreWake',{a:a,dur:a.wait+1.18});
      c.fx('borePoint',{a:a,dur:a.wait+.95});
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-13,0,-2,-2,0,-9,2,-2,13,0,2,2,0,9,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);g.restore();
}
// 작살의 붉은 끈은 걸을 때 흔들리고 맞을 때 위로 들린다.
function barb(g,a,w,v,front,name,pose,step){
  var still=v.calmN,s=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var h=still||!w.hit?0:sin(pi*sat(w.hit.t)),k=still||!w.lunge?0:sin(pi*sat(w.lunge.t));
  place(g,-3.7-s,-5.4+.71*s-k,.19*s+.61*h-.34*k,.8);
  stroke(g,0,0,-10-3*k,-2+2*s-5*h,-4,4.8,grape,poppy);
  poly(g,ink,[-5,-5,1,-3,5,2,1,2,-1,5,-4,1]);
  poly(g,gold,[-4,-4,1,-2,4,1,0,1,-1,4,-3,0]);
  poly(g,sun,[-4,-4,1,-2,4,1,-1,-1]);oval(g,-1,-1,1.7,1.7,red);g.restore();
}
// 무거운 돌은 양쪽 발목에서 엇갈려 끌린다. 칼을 내지르면 앞발이 먼저 차고 나간다.
function weight(g,a,w,v,front,name,pose,step){
  var still=v.calmN,s=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
  var h=still||!w.hit?0:sin(pi*sat(w.hit.t)),k=still||!w.lunge?0:sin(pi*sat(w.lunge.t));
  for(var j=-1;j<=1;j+=2){
    var foot=j*s;
    place(g,j*(3+1.1*s+1.4*h)+k,-1.4-Math.max(0,foot)-j*k-h,j*(.39*h-.41*k)+.3*foot,.8);
    poly(g,ink,[-4,0,-3,-4,2,-4,4,0,3,3,-4,2]);
    poly(g,iron,[-3,0,-2,-3,2,-3,3,1,1,2,-3,1]);
    poly(g,steel,[-2,-3,2,-3,3,0,0,-1,-3,0]);
    poly(g,leaf,[-3,-1,1,-1,3,0,0,1,-3,0]);g.restore();
  }
}
function rivet(g,x,y,z,col){
  place(g,x,y,0,z);
  poly(g,ink,[-6,0,-3,-5,3,-5,6,0,3,5,-3,5]);
  poly(g,brass,[-5,0,-2,-4,2,-4,5,0,2,4,-2,4]);
  poly(g,gold,[-5,0,-2,-4,2,-4,5,0,1,1,-3,2]);
  oval(g,0,0,2.8,2.8,ink);oval(g,0,0,1.9,1.9,col);oval(g,-.6,-.85,1,1,white);g.restore();
}
// 양끝 고리로 묶은 자루. 뒤쪽 천은 당길 때 아래로 느슨하게, 창이 나갈 때 곧게 펴진다.
function haft(g,big,pull,release,small){
  var x=big?-39:-30;
  poly(g,ink,[-83,0,-75,-5,-69,-3,x,-4,x,4,-69,3,-75,5]);
  poly(g,pine,[-81,0,-74,-3,-69,-2,x,-3,x,3,-69,2,-75,3]);
  poly(g,big?jade:brass,[-80,0,-74,-3,-69,-2,x,-3,x,-1,-74,1]);
  poly(g,big?mint:sun,[-76,-2,x,-3,x,-2,-71,-1]);
  for(var j=0;j<4;j++){
    var u=-67+5*j;
    poly(g,iron,[u,-3,u+4,-3,u+1,3,u-3,3]);
    poly(g,steel,[u,-3,u+4,-3,u+3,-1,u-1,-1]);
  }
  var y=12+8*pull-14*release;
  stroke(g,x,1,x-34-12*release,y,12-4*pull,9,grape,red);
  stroke(g,x+1,0,x-34-12*release,y,7-5*pull,6,red,poppy);
  if(!small)stroke(g,x,2,x-38-9*release,y+7,8,3,brass,gold);
  rivet(g,-74,0,.8,big?leaf:red);
}
function harpoon(g){
  poly(g,ink,[-39,0,-30,-6,-33,-13,-18,-9,0,0,-18,9,-33,13,-30,6]);
  poly(g,steel,[-30,-11,-18,-8,-1,0,-18,8,-30,11,-26,4,-33,0,-26,-4]);
  poly(g,white,[-30,-11,-18,-8,-1,0,-18,-3,-26,-4]);
  poly(g,iron,[-1,0,-18,8,-30,11,-26,4,-20,1]);
  poly(g,frost,[-1,0,-18,8,-30,11,-18,5]);
  poly(g,grape,[-34,0,-24,-5,-7,0,-24,5]);
  poly(g,red,[-31,0,-24,-4,-8,0,-24,3]);
  poly(g,poppy,[-31,0,-24,-4,-8,0,-23,-1]);
  rivet(g,-32,0,1.32,red);
}
// 머리의 두 쐐기는 서로를 향해 미끄러진다. 모이는 순간 안에 들어 있던 밝은 날이 드러난다.
function chisel(g,q,k,small){
  poly(g,ink,[-47,-8,-31,-10,-1,0,-31,10,-47,8]);
  poly(g,gold,[-45,-5,-32,-7,-3,0,-32,7,-45,5]);
  poly(g,sun,[-45,-5,-32,-7,-3,0,-32,-2,-45,-1]);
  poly(g,mint,[-34,-3,0,0,-34,3]);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);g.translate(-7*(1-q),7*(1-q)+3*k);g.rotate(.18*(1-q));
    poly(g,ink,[-51,3,-41,0,0,0,-17,10,-27,12,-40,17,-38,12,-46,13]);
    poly(g,pine,[-49,4,-41,1,-4,1,-18,9,-27,11,-38,15,-36,11,-45,12]);
    poly(g,jade,[-49,4,-41,1,-4,1,-23,6,-33,6,-40,10,-45,10]);
    poly(g,leaf,[-41,1,-4,1,-23,4,-35,4,-41,7,-46,7]);
    poly(g,mint,[-41,1,-4,1,-24,2,-36,3,-40,5,-43,5]);
    poly(g,steel,[-4,1,-18,9,-27,11,-38,15,-31,9,-19,6]);
    poly(g,white,[-4,1,-18,9,-27,11,-18,7]);
    poly(g,gold,[-44,2,-40,2,-35,9,-28,9,-38,14,-36,10,-40,10]);
    if(!small)for(var i=0;i<3;i++){
      var x=-33+i*5;poly(g,ink,[x,3,x+3,3,x+5,6,x+2,6]);
    }
    g.restore();
  }
  rivet(g,-42,0,1.51,lime);
}
// 일곱 면은 같은 모서리를 쓴다. 한 덩어리로 솟고 맞은 뒤에만 각 조각의 속도와 회전이 갈린다.
var shell=[[-17,-11,-8,-3],[-6,-20,-7,-11],[12,-16,2,-7],[22,1,13,-3],[12,15,4,11],[-10,19,-3,5],[-20,5,-11,1]];
function boulder(g,a,q,d,still,small){
  var scale=ramp((q-.08)/.55);
  if(!scale||d>.69||!a.len)return;
  var t=still?(a.shot?.3:0):sat(d/.69),u=out(t),lift=4*t*(1-t),size=(1-.68*t)*scale;
  var x=Math.max(7,a.len-6);
  place(g,x,8*(1-scale),0,.9);g.globalAlpha*=1-ramp((t-.53)/.47);
  for(var i=0;i<shell.length;i++){
    var l=shell[i],r=shell[(i+1)%shell.length],dx=(l[0]+r[0])*.5,dy=(l[1]+r[1])*.5;
    var px=(dx+8)*u*1.54,py=dy*u*1.59;
    // 세로 시전에서도 파편은 화면 위로 솟았다 땅으로 돌아온다.
    var fall=14*t*t-(8+i%3*6)*lift;
    place(g,px+a.dy*fall,py+a.dx*fall,(i%2?-1:1)*t*2.35,size);
    var x1=l[0],y1=l[1],x2=r[0],y2=r[1],n=dx*.76,m=dy*.76;
    poly(g,ink,[-2,1,l[2],l[3],x1*1.12,y1*1.12,x2*1.12,y2*1.12,r[2],r[3]]);
    poly(g,dy<0?steel:iron,[-2,1,l[2],l[3],x1,y1,x2,y2,r[2],r[3]]);
    poly(g,dy<0?frost:steel,[x1,y1,x2,y2,n,m,l[2],l[3]]);
    poly(g,pine,[-2,1,l[2],l[3],n,m,r[2],r[3]]);
    poly(g,i%2?jade:leaf,[-2,1,l[2],l[3],n*.68,m*.68]);
    if(!small)poly(g,t>0?lime:mint,[-2,1,l[2],l[3],x1*.84,y1*.84,l[2]+1,l[3]+1]);
    g.restore();
  }
  if(!small&&scale===1&&t<.31)glint(g,0,0,0,.36+u*.69,mint);
  g.restore();
}
// 창축에서 옆으로 튄 바람은 전법의 양옆 칸까지만 뻗는다.
function flanks(g,a,q){
  for(var i=0;i<a.wings.length;i++){
    var w=a.wings[i],y=w.y;
    g.save();g.translate(w.x,0);g.scale(1,y<0?-1:1);
    var h=Math.abs(y),back=6+7*q;
    poly(g,ink,[-back,0,-8,h-4,4,h,0,0]);
    poly(g,a.big?jade:red,[-back+2,0,-7,h-5,2,h-1,-3,0]);
    poly(g,a.big?mint:sun,[-5,0,-6,h-6,2,h-1,-4,h-3]);
    g.restore();
  }
}
function rush(g,v,a,d,still,small){
  var b=a.shot;
  if(!b||d>1)return;
  var t=still?.13:d;
  if(a.len&&t<.67){
    var q=ramp(t/.67);
    place(g,a.x,a.y+4,a.angle,1);g.globalAlpha*=1-q;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,a.len,0,s*(18+7*q),10*(1-q),a.big?pine:grape,a.big?leaf:poppy);
      if(!small)stroke(g,3,0,a.len,0,s*(26+9*q),4*(1-q),a.big?jade:brass,a.big?lime:sun);
    }
    flanks(g,a,q);
    g.restore();
  }
  // 남은 말발굽은 창끝과 달라서 실제로 도착한 칸에서 멎는다.
  if(!still&&b.land&&t<.99){
    var dx=b.land[0]*16+8-a.x,dy=b.land[1]*16+8-a.y,len=Math.hypot(dx,dy);
    place(g,a.x,a.y+5,Math.atan2(dy,dx),1);g.globalAlpha*=1-ramp((t-.45)/.54);
    for(var i=0;i<len/9;i++){
      var k=sat((t-i*.019)/.18),x=i*9+4,y=i%2?3:-3;
      if(!k)continue;
      place(g,Math.min(x,len),y,0,k);
      poly(g,ink,[-3,-2,1,-3,3,0,1,3,-3,2,0,1,0,-1]);
      poly(g,a.big?leaf:gold,[-2,-1.5,1,-2,2,0,1,2,-2,1.5,1,1,1,-1]);g.restore();
    }
    g.restore();
  }
  if(t<.57){
    var p=out(t/.57);
    for(var j=0;j<b.push.length;j++){
      var z=b.push[j],w=vUnit(v,z);
      if(!w)continue;
      var endX=z.x+z.dx,endY=z.y+z.dy;
      stroke(g,z.x+p*z.dx,z.y+p*z.dy+5,endX,endY+5,4,6*(1-p),iron,a.big?mint:sun);
    }
  }
}
function vUnit(v,z){
  var w=v.vu[z.id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);
}
X.kind('boreWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.shot,still=v.calmN,q=still||b?1:sat((v.gclk-a.at)/a.wait),d=b?v.gclk-b.at:0;
  if(!b){
    place(g,a.x,a.y+5,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-12,s*(15-7*q),22,0,-s*12,5,a.big?pine:grape,a.big?leaf:poppy);
    }
    g.restore();
  }
  rush(g,v,a,d,still,M.compactCast(v));
}});
function strike(g,v,a,b,t){
  if(t>.33)return;
  var k=1-ramp(t/.33);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];if(!vUnit(v,h))continue;
    glint(g,h.x,h.y,a.angle+(i%2?-.34:.34),k*(a.big?1.24:.9),a.big?lime:sun);
  }
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];if(!vUnit(v,h))continue;
    place(g,h.x,h.y,a.angle,k);
    stroke(g,1,-10,1,10,-12,5,steel,white);g.restore();
  }
}
X.kind('borePoint',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),b=a.shot,d=b?v.gclk-b.at:0;
  if(d>.74)return;
  var q=still?.58:sat((v.gclk-a.at)/a.wait),t=still?.1:d;
  var pull=ramp(q/.68),fire=b?1:ramp((q-.73)/.33);
  place(g,a.x,a.y,a.angle,1);
  if(a.big)boulder(g,a,b?1:q,d,still,small);
  if(d<.54){
    // 힘을 모을 때 창끝을 들고 자루를 끌어당긴다. 박자 직전까지는 끝 칸에 닿지 않는다.
    var raised=(1-fire),reach=Math.min(a.len*.7,43)-pull*Math.min(11,a.len*.24);
    var tip=reach+(a.len-reach)*fire,shake=b&&!still?sin(t*50)*Math.exp(-t*15):0;
    var z=a.big?.92:.79,lift=(a.big?22:14)*raised,fade=b?ramp((t-.17)/.35):0;
    if(a.big&&!b)tip=Math.min(tip,Math.max(7,a.len-29)+.46*lift);
    g.scale(1,a.dx<0?-1:1);
    g.translate(tip-2*shake-8*fade,-lift-2*fade);
    g.rotate(-(.61-.43*pull)*raised+.036*shake);g.scale(z,z);
    g.globalAlpha*=1-fade;
    if(fire>0&&!small){
      for(var s=-1;s<=1;s+=2){
        stroke(g,-94,s*14,-4,s*2,s*6,7*fire,a.big?pine:grape,a.big?mint:poppy);
        stroke(g,-77,s*12,-6,0,s*9,3*fire,a.big?lime:gold,white);
      }
    }
    haft(g,a.big,pull,fire,small);
    if(a.big)chisel(g,b?1:pull,b?out(t/.43):0,small);else harpoon(g);
    if(!small)glint(g,-2,0,.28,b?1-ramp(t/.24):.8*pull,a.big?lime:sun);
  }
  g.restore();
  if(b)strike(g,v,a,b,t);
}});
M.solo.rak={floor:1,delay:.06,span:.96,
  scene:function(g,p){
    var a=p.borepoint,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.shot)return;
    var t=sat(p.t/a.wait);
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      var near=8+12*t;
      stroke(g,-23,s*(22-9*t),near,0,s*12,4,a.big?jade:brass,a.big?mint:sun);
    }
    g.restore();
  },
  // 바위를 뚫은 뒤 밀린 적의 발목으로 남은 옥 조각이 감긴다. 사라진 둔화는 따라가지 않는다.
  draw:function(g,p,t,v){
    var a=p.borepoint;if(!a||!a.shot||!M.visibleCaster(v,a))return;
    var q=out(t),b=a.shot,x=a.x+a.len*a.dx,y=a.y+a.len*a.dy;
    for(var i=0;i<b.signs.length;i++){
      var w=v.vu[b.signs[i]],mark=w&&M.worn(v,w,'snare');
      if(!mark||mark.a!==a||!v.onScreen(w.x,w.y))continue;
      var tx=w.x*16+8,ty=w.y*16+14;
      var sx=x+(tx-x)*q,sy=y+(ty-y)*q-14*sin(t*pi);
      stroke(g,sx,sy,tx,ty,(i%2?1:-1)*9,4,pine,leaf);
      place(g,sx,sy,6*t,1-t*.65);
      poly(g,ink,[-6,-2,1,-4,4,0,1,5,-3,3]);
      poly(g,jade,[-4,-1,1,-3,3,0,0,3,-2,2]);
      poly(g,mint,[-4,-1,1,-3,3,0,-1,1]);g.restore();
    }
  }
};
})(DS);
