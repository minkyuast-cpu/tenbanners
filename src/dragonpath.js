// 조자룡. 은창이 지나간 자리에 비늘이 남고, 창술이 돌아오면서 비늘이 방패로 맞물린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#141e43',steel='#4067a4',silver='#acdcff',ice='#68f1ff',white='#f5ffff';
var red='#ef2744',wine='#811740',gold='#ffd45a';
// 창의 뿌리는 출발 칸. 세로 찌르기는 칸이 넉넉한 쪽에 창대를 둔다.
function lane(v,a){
  var cam=v.cam||{x:0,y:0},w=v.W/v.k,h=v.H/v.k,x=a.x-cam.x,y=a.y-cam.y;
  var side=a.dy?(x>w/2?-1:1):(h-y<43&&y>h-y?-1:1);
  var room=a.dy?(side<0?x:w-x):(side<0?y:h-y);
  a.k=Math.max(.42,Math.min(1,(room-13)/43));a.edge=13+20*a.k;
  a.side=side;
}
function path(g,a){
  g.translate(a.x,a.y);
  if(a.dy)g.transform(0,a.dy,a.side,0,0,0);else g.scale(a.dx||1,a.side);
}
D.dragonPath={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],e=c.tiles[c.tiles.length-1]||f,b=c.S.beats;
    var a=c.dragonPath={x:f[0]*16+8,y:f[1]*16+8,id:c.u.id,
      dx:Math.sign(e[0]-f[0]),dy:Math.sign(e[1]-f[1]),len:Math.max(16,c.tiles.length*16),
      big:big,at:c.V.gclk,mark:c.V.gclk,group:c.S.tempo.pieces[0],beats:b,
      taps:[],def:null,call:[],dash:null,cut:false,fin:false};
    lane(c.V,a);c.readBeat=D.dragonPath.read;
    (c.V.scenes||[]).forEach(function(p){if(p.qid===c.e.qid)p.dragonPath=a;});
    var d=b[b.length-1];
    c.dim(big?.29:.18).castPose(white).sfx('charge');a.cast=c.v&&c.v.cast;
    c.fx('dragon_pike',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:d+.73});
    c.fx('dragon_guard',{x:f[0],y:f[1],x1:e[0],y1:e[1],a:a,dur:d+1.05});
  },
  tap:function(c,last){
    var a=c.dragonPath;a.fin=last;a.mark=c.V.gclk;
    if(last){
      c.boom('sword').light(c.cx,c.cy,30,ice,.52,.37);
      if(c.ids&&c.ids.length)c.shake(a.big?.32:.22).stop(.044);
    }else if((a.taps.length+1)%a.group===0)c.sfx('swoosh');
  },
  read:function(c,events,i){
    var a=c.dragonPath,e,w,ids=events[i].ids||[],tap={at:a.mark,hits:[]};
    a.taps.push(tap);
    while(++i<events.length){
      e=events[i];
      if(M.beatBoundary(e.t))break;
      w=c.V.vu[e.id];if(!w||w.u.veil)continue;
      if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0&&e.type!=='reflect')
        tap.hits.push([w.x*16+8,w.y*16+10]);
      if(!a.fin||e.id!==a.id)continue;
      // 줄 밖의 적도 도발된다. 돌진할 자리가 없거나 더 큰 방어 강화가 남은 경우도 따로 읽는다.
      if(e.t==='buff'&&e.s==='def'&&e.p>0)a.def=w.u.buffs.def;
      if(e.t==='taunt'&&e.ids&&!e.g)a.call=e.ids.slice();
      if(e.t==='leap'&&e.dash)a.dash=(e.x*16+8-a.x)*a.dx+(e.y*16+8-a.y)*a.dy;
    }
  },
  cancel:function(c){
    var a=c.dragonPath;a.cut=true;
    M.cancelPose(c,a);
  }
};
function glint(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,white,[-1,0,-.23,-.2,0,-1.3,.18,-.2,1,0,.2,.19,0,1.3,-.22,.18]);g.restore();
}
function scale(g,small){
  poly(g,ink,[-5,-3,1,-6,6,-3,4,2,0,6,-4,2]);
  poly(g,steel,[-4,-2,1,-5,5,-2,3,2,0,5,-3,2]);
  poly(g,silver,[-4,-2,0,-4,4,-2,3,0,0,3,-3,0]);
  poly(g,white,[-4,-2,0,-5,3,-3,0,-2,-1,2]);
  if(!small)oval(g,1,-2,1,1,gold);
}
// 창의 붉은 실 세 갈래. 자루가 빠져나갈 때 묶은 쪽부터 차례로 휜다.
function tassel(g,t,k,small){
  for(var i=-1;i<=1;i++){
    var y=i*(7+k*5)+sin(t+i)*3;
    stroke(g,-25,0,-58+i*3,y,8*i-sin(t+1)*4,7,wine,red);
    if(!small)stroke(g,-25,i,-55+i*3,y,7*i-sin(t+1)*4,2,red,gold);
  }
}
function spear(g,big,sw,k,small,tip){
  var tail=-Math.min(104,Math.max(61,tip+46));
  poly(g,ink,[tail,0,tail+7,-3,-19,-3,-19,3,tail+7,3]);
  B.line(g,tail+4,0,-20,0,3.4,steel,1);B.line(g,tail+5,-1,-20,-1,1,white,1);
  for(var i=0;i<4;i++)B.line(g,tail+14+i*4,-2,tail+17+i*4,2,1.6,gold,1);
  tassel(g,sw,k,small);
  poly(g,ink,[-26,0,-31,-6,-16,-8,1,0,-16,8,-31,6]);
  poly(g,steel,[-29,-5,-16,-7,0,0,-16,7,-29,5,-24,0]);
  poly(g,white,[-28,-5,-16,-6,0,0,-23,1]);
  poly(g,silver,[-23,0,-1,0,-17,4,-26,4]);
  poly(g,ice,[-28,-4,-17,-5,-3,-1,-18,-2]);
  if(big)for(var s=-1;s<=1;s+=2){
    place(g,-28,0,0,1);g.scale(1,s);
    poly(g,ink,[0,2,-2,7,-14,13,-9,7,-15,8,-9,3]);
    poly(g,gold,[-2,4,-4,7,-11,11,-7,6,-13,7,-8,4]);
    B.line(g,-6,6,-10,7,1.4,white,1);g.restore();
  }
  B.line(g,-28,-5,-28,5,4,gold,1);
  oval(g,-26,0,4.2,4.2,ink);oval(g,-26,0,3.3,3.3,gold);oval(g,-26,0,2.3,2.3,red);
  if(!small)glint(g,-23,-2,3.7);
}
// 예전 일신시담의 백마와 아이를 품은 기수. 세로로 뚫을 때도 기수는 바로 세운다.
var horse=[-28,-22,-24,-27,-17,-29,-9,-27,7,-27,16,-30,23,-30,29,-42,34,-47,36,-51,38,-46,42,-44,48,-38,46,-35,41,-35,36,-38,33,-26,30,-18,24,-14,16,-13,9,-14,0,-12,-11,-14,-21,-13,-26,-16];
function rider(g,gp,small){
  var i,x,y,q,sw,kx,fx;
  if(!small){
    for(i=0;i<3;i++)stroke(g,-78+i*7,-20-i*10,-23,-21-i*9,1,2.4,silver,white);
    stroke(g,-72,-2,18,-1,5,4,steel,ice);
  }
  g.lineJoin='round';
  for(i=0;i<4;i++){
    x=(i<2?-18:14)+(i%2)*6;sw=sin(gp+i*pi*.5)*.7;
    kx=x+sw*11+(i<2?-4:4);fx=kx+sw*12+(i<2?-6:0);
    g.beginPath();g.moveTo(x,-16);g.lineTo(kx,-8);g.lineTo(fx,0);
    g.strokeStyle=ink;g.lineWidth=6;g.stroke();
    g.strokeStyle=i%2?white:silver;g.lineWidth=3.5;g.stroke();
    poly(g,ink,[fx-2,-3,fx+2,-2,fx+5,1,fx-2,1]);
  }
  for(i=0;i<5;i++)stroke(g,-24,-20,-40-i*2,-14+i*4+sin(gp+i)*2,3,5,silver,white);
  poly(g,'#f8f8f4',horse);g.strokeStyle=steel;g.lineWidth=1.8;g.stroke();
  poly(g,silver,[15,-27,28,-43,21,-41,35,-47,32,-41,28,-38,29,-33,26,-35,25,-28]);
  poly(g,steel,[21,-41,34,-47,29,-42,18,-33,22,-39]);
  poly(g,steel,[43,-39,48,-38,46,-35,41,-35]);
  poly(g,red,[36,-39,40,-36,26,-22,12,-25,26,-25]);
  if(!small){
    poly(g,silver,[-25,-19,-16,-17,-5,-19,3,-15,13,-17,24,-21,30,-24,26,-16,15,-14,9,-15,0,-13,-10,-15,-22,-14]);
    poly(g,wine,[-13,-28,13,-28,10,-20,-9,-20]);
    poly(g,gold,[-10,-24,11,-24,10,-22,-9,-22]);
  }
  oval(g,39,-41,1.6,1.6,ink);
  // 망토와 창술이 같은 바람을 받는다.
  var cape=[],hem=[];
  for(i=0;i<=6;i++){
    x=-2-i*7;y=-44+i*2.6+sin(gp*.6+i)*2;q=3+.5*i;
    cape.push(x,y-q);hem.unshift(x,y+q);
  }
  poly(g,red,cape.concat(hem));g.strokeStyle=wine;g.lineWidth=1.5;g.stroke();
  poly(g,'#d8e0ea',[-6,-26,-6,-44,-2,-48,8,-48,10,-42,8,-26]);
  g.strokeStyle=ink;g.stroke();
  poly(g,steel,[-6,-42,0,-37,8,-40,6,-27,12,-23,9,-19,1,-24,-12,-24,-6,-31]);
  poly(g,ink,[1,-29,10,-26,8,-18,11,-16,6,-16,5,-22,-1,-23]);
  oval(g,3,-53,5.7,5.7,steel);g.stroke();
  poly(g,silver,[-5,-54,1,-59,6,-58,11,-53,2,-53,-2,-47]);
  poly(g,ink,[1,-53,10,-53,7,-49,1,-48]);
  if(!small)poly(g,white,[2,-52,8,-52,5,-51,2,-51]);
  poly(g,red,[1,-57,-8,-64,3,-59]);
  oval(g,9,-38,5.5,4.5,'#f0e0c8');g.strokeStyle='#a16a32';g.stroke();
  oval(g,11,-40,2.3,2.3,'#e8b890');
  poly(g,steel,[-4,-42,0,-42,3,-37,11,-36,11,-33,1,-33]);
  poly(g,white,[-6,-44,0,-46,3,-43,2,-41,-6,-41]);
  B.line(g,4,-35,52,-35,3,ink,1);B.line(g,5,-35,52,-35,1,gold,1);
  poly(g,white,[52,-38,64,-35,52,-32]);g.strokeStyle=steel;g.lineWidth=1;g.stroke();
  if(!small)glint(g,64,-35,4);
}
function ride(g,v,a,t,d){
  if(!a.big||a.taps.length<a.group||!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,b=a.beats[0],u=Math.max(0,t-b);
  if(d>=.33)return;
  var k=small?.61:.88,progress=still?.58:Math.min(1,u/(a.beats[2]-b+.23));
  var travel=-21+Math.max(25,a.len-5)*progress;
  var x=a.x+a.dx*travel,y=a.y+a.dy*travel,cam=v.cam||{x:0,y:0};
  if(a.dy){
    x+=a.side*Math.min(a.edge+32,(a.side<0?x-cam.x:cam.x+v.W/v.k-x)-k*42);y+=k*30;
  }else y-=4;
  y=Math.max(cam.y+64*k,Math.min(cam.y+v.H/v.k-3,y));
  place(g,x,y,0,k);g.scale(a.dx||-a.side,1);
  g.globalAlpha*=(still?1:ramp(u/.09))*(1-ramp((d-.16)/.17));
  rider(g,still?0:u*22,small);g.restore();
}
// 창이 당겨졌다 다시 나갈 때마다 창 양쪽에서 바람이 갈라진다.
function wake(g,tip,y,q,k,small){
  var len=Math.min(126,tip+15),h=(13+9*q)*k;
  for(var s=-1;s<=1;s+=2){
    var tail=tip-len,edge=y+s*h;
    stroke(g,tail,edge,tip+4,y,s*10*k,12*k,steel,ice);
    stroke(g,tail+2,edge,tip+3,y,s*11*k,8*k,white,white);
    if(!small)stroke(g,tail+26,edge+s*4,tip-7,y+s*5,s*8*k,2*k,ice,white);
  }
  if(!small)glint(g,tip+1,y,4+4*q);
}
// 고요한 화면은 박자가 바뀔 때만 동작을 바꾼다.
function thrust(g,v,a,t,d){
  var n=a.taps.length,still=v.calmN,small=M.compact(v);
  var j=Math.min(a.beats.length-1,Math.floor(n/a.group)),b=j?a.beats[j-1]:0;
  var q=still?(n?1:0):ramp((t-b)/(a.beats[j]-b)),f=still?0:sin(t*18);
  var r=j%2?-1:1,reach=a.len+3;
  var tip=!j?22+(reach-22)*out(q):reach-Math.min(68,a.len*.64)*sin(pi*q);
  if(a.fin)tip=reach;
  var y=a.edge+(a.fin?0:r*(1-q)*5*a.k),drop=a.fin&&a.dash&&!still?out(d/.18):0;
  if(a.fin&&a.dash)tip+=(a.dash-reach)*drop;
  g.save();
  g.globalAlpha*=1-ramp((d-.17)/.39);
  y-=drop*a.edge*.60;
  if(n){
    var full=!!a.dash&&a.fin?Math.min(a.len,a.dash):a.len;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,4+s*3,full+6,4,s*(6+f),5,steel,s>0?ice:white);
    }
  }
  wake(g,tip,y,q,a.k*(1-.65*drop),small);
  place(g,tip,y,still?0:r*(q-1)*.084,Math.min(small?1:1.32,.75+a.len/180));
  g.scale(1,a.k);
  spear(g,a.big,still?0:t*22,q,small,tip);g.restore();
  g.restore();
}
// 맞을 때마다 생긴 비늘 두 줄이 그대로 방패 양옆에 맞물린다.
var rim=[[6,-12],[13,-10],[14,-3],[13,4],[10,10],[5,15]];
function plates(g,v,a,d){
  var n=a.taps.length,small=M.compact(v),still=v.calmN;
  if(!a.big||!n)return;
  var u=a.fin&&guarded(a,v.vu[a.id])?(still?1:out(d/.42)):0;
  for(var i=0;i<n;i++){
    var side=i%2?1:-1,j=Math.floor(i/2),p=rim[j];
    var x=(j+.5)*a.len/6,y=a.edge+side*14*a.k;
    var k=still?1:.36+.64*out((v.gclk-a.taps[i].at)/.11);
    if(u){
      var dx=p[0]*side*a.k,dy=p[1]*a.k;
      x+=((a.dash||0)+(a.dy?dy*a.dy:dx*a.dx)-x)*u;
      y+=(a.edge+(a.dy?dx:dy)*a.side-y)*u;
    }
    place(g,x,y,0,(.71+u*.2)*a.k*k);
    upright(g,a);g.rotate((1-u)*side*.48);scale(g,small);g.restore();
  }
}
function upright(g,a){
  if(a.dy)g.transform(0,a.side,a.dy,0,0,0);else g.scale(a.dx||1,a.side);
}
D.skfx.kind('dragon_pike',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.fin?v.gclk-a.mark:0;
  g.save();
  try{
    ride(g,v,a,t,d);
    path(g,a);
    g.globalAlpha*=1-ramp((d-.43)/.26);
    thrust(g,v,a,t,d);plates(g,v,a,d);
  }finally{g.restore();}
}});
function guarded(a,w){
  return a.def&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.buffs.def===a.def&&a.def.t>0;
}
function crest(g,v,a,d){
  var w=v.vu[a.id],still=v.calmN;
  if(!w||w.gone||w.u.dead||w.u.veil)return;
  var x=w.x*16+8,y=w.y*16+16;
  if(guarded(a,w)){
    place(g,x,y,0,.64);
    for(var side=-1;side<=1;side+=2){
      place(g,0,0,0,1);g.scale(side,1);
      poly(g,ink,[0,2,11,-5,8,3,0,8]);
      poly(g,ice,[0,3,9,-3,7,2,0,7]);g.restore();
    }
    scale(g,true);g.restore();
  }
  // 도발에 걸린 적은 실제 돌진 위치를 바라본다. 다른 사람이 도발을 가져가면 멈춘다.
  for(var i=0;i<a.call.length;i++){
    var e=v.vu[a.call[i]];
    if(!e||e.gone||e.u.veil||e.u.dead||e.u.hate!==a.id||e.u.hateT<=v.sim.t)continue;
    var ex=e.x*16+8,ey=e.y*16+16;
    place(g,ex,ey,Math.atan2(y-ey,x-ex),still?.74:.57+.24*out(d/.23));
    poly(g,ink,[7,0,-4,-5,-2,0,-4,5]);
    poly(g,red,[6,0,-3,-4,-1,0,-3,4]);
    poly(g,gold,[6,0,1,-2,2,0,1,2]);g.restore();
  }
}
D.skfx.kind('dragon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,still=v.calmN,small=M.compact(v),d=v.gclk-a.mark;
  g.save();
  try{
    for(var i=n-1;i>=0&&i>=n-(small?1:2);i--){
      var m=a.taps[i],t=v.gclk-m.at;if(t>.14)continue;
      var q=still?0:out(t/.14),s=i%a.group-(a.group-1)*.5;
      var point=!small&&a.fin&&i===n-1;
      for(var j=0;j<m.hits.length;j++){
        var h=m.hits[j];
        place(g,h[0],h[1],Math.atan2(a.dy,a.dx)+s*.38,(point?1.13:.86)-q*.71);
        if(point){
          stroke(g,-13,-8,5,2,2,3,wine,gold);
          stroke(g,-9,9,5,0,-2,3,steel,ice);
        }
        poly(g,steel,[-10,-1,1,-2,10,0,1,3,-10,1]);
        poly(g,i%2?ice:white,[-9,0,0,-2,10,0,1,1]);
        if(!small)glint(g,1,0,point?7:4);g.restore();
      }
    }
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.58)/.36);
      crest(g,v,a,d);
    }
  }finally{g.restore();}
}});
// 흰 말의 갈기를 새긴 은빛 방패. 붉은 실은 가운데 구슬을 감싸고 비늘은 방패 둘레에서 멈춘다.
function buckler(g,t){
  var u=out(t/.4);
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,0,1);g.scale(i,1);
    for(var j=0;j<3;j++){
      var x=u*(24-j*4),y=-16+j*6;
      if(x<9)continue;
      poly(g,ink,[7,-6+j*5,x,y,x-4,y+7,9,j*5]);
      poly(g,white,[8,-5+j*5,x-2,y+3,x-5,y+6,9,j*5-1]);
    }
    g.restore();
  }
  poly(g,ink,[0,-21,19,-13,16,6,0,23,-16,6,-19,-13]);
  poly(g,steel,[0,-18,16,-11,13,5,0,20,-13,5,-16,-11]);
  poly(g,silver,[0,-18,0,19,-13,5,-16,-11]);
  for(i=0;i<12;i++){
    var p=rim[Math.floor(i/2)];
    place(g,p[0]*(i%2?1:-1),p[1],0,.91);scale(g,false);g.restore();
  }
  poly(g,ink,[0,-15,10,-6,9,3,0,16,-9,3,-10,-6]);
  poly(g,gold,[0,-13,8,-5,7,3,0,14,-7,3,-8,-5]);
  for(i=-1;i<=1;i+=2){
    stroke(g,0,-6,i*18*u,11,11*i,6,wine,red);
    stroke(g,0,-6,i*18*u,11,10*i,1.7,red,gold);
  }
  oval(g,0,0,7,7,ink);oval(g,0,0,6,6,gold);oval(g,0,0,4,4,red);
  glint(g,2,-2,2.4+2*sin(pi*t));
}
M.solo.zhaoyun={floor:1,delay:.29,span:.91,
  scene:function(g,p){
    var a=p.dragonPath;if(!a||a.cut||p.landed)return;
    g.save();path(g,a);
    stroke(g,-3,6,14,6,3,3,steel,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.dragonPath;if(!a||a.cut||!a.fin||!guarded(a,v.vu[a.id]))return;
    g.save();path(g,a);
    place(g,a.dash||0,a.edge,0,a.k*(1+.05*sin(pi*t)));
    upright(g,a);buckler(g,t);g.restore();g.restore();
  }
};
D.stellar.designs.w_zhaoyun_x.draw=function(g,p,f,x,y){
  place(g,x,y,p.angle,1);
  for(var i=-1;i<=1;i+=2)stroke(g,-16,10*i,18,8*i,i*7,2,silver,white);
  g.restore();
};
})(DS);
