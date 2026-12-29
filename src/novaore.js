// 네 조각을 번갈아 쏘는 별돌. 각성하면 두 광맥이 포개지며 갈수록 굵은 빛줄기를 보낸다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#170e2b',slate='#413762',rim='#877baf',white='#ffffed',
    gold=['#882039','#fe441b','#ffb51f','#fff292'],ice=['#292376','#3b58f8','#32d8ff','#aeffff'];
function read(c,ev,i){
  var a=c.nova,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(!e.last||h.t!=='status'||!(h.s==='burn'||h.s==='mark'&&a.big))continue;
    var mark=h.s==='mark',st=M.activeStatus(c,w,ev,i,mark?a.power:a.heat);
    if(!st)continue;
    M.clasp(c,w,'st',h.s,mark?prism:spurs);
    w[mark?'seam':'cinder'].full=st.t;a[h.s].push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  var n=a.taps.length;
  if(e.last)c.boom(a.big?'thunderBig':'meteorHit');
  else c.sfx(n%2?'star':'emberPop');
  if(!b.hits.length||v.calmN)return;
  if(e.last)c.shake(a.big?.46:.32).stop(a.big?.07:.05);
  else if(n===1)c.shake(.18).stop(.024);
  c.light((a.x-8)/16,(a.y-8)/16,e.last?53:28,a.big?ice[3]:gold[3],e.last?.69:.24,e.last?.42:.17);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('carol',big),{guest:'carol',tier:big?5:4,own:1,
    motion:big?'두 별을 맞물려 아홉 번째에 폭발':'별돌을 네 조각으로 쪼개 내리쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(gold[2]).sfx('charge');
      var aim=M.diamondCenter(c,c.tiles);
      var a=M.bindCast(c,'nova',read,{big:big,s:c.dx<0?-1:1,source:c.v,x:aim.x,y:aim.y,
        times:M.beatTimes(c.S).map(function(t){return t+c.e.fall;}),
        heat:c.S.eff.find(function(h){return h.s==='burn';}).p,
        power:big&&c.S.eff.find(function(h){return h.s==='mark';}).p,taps:[],burn:[],mark:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'rise',c.e.dur,big?6:4);
      c.fx('novaore',{a:a,dur:c.e.dur+.94});
      c.fx('novaore',{a:a,dur:c.e.dur+.94,L:0});
    },cancel:M.cancelCast
  });
});
function spark(g,x,y,r,z,C){
  place(g,x,y,r,z);
  poly(g,C[1],[0,-12,3,-3,9,0,3,3,0,12,-3,3,-9,0,-3,-3]);
  poly(g,C[3],[0,-9,2,-2,7,0,2,2,0,9,-2,2,-7,0,-2,-2]);
  poly(g,white,[0,-5,3,0,0,5,-3,0]);g.restore();
}
// 화상은 발뒤꿈치에 남고 표식은 손목에서 열린다. 서로 다른 상태라 한쪽만 풀릴 수도 있다.
function spurs(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===2?-1:step===1?1:0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var pulse=still?0:sin(17*v.gclk),k=ramp(4*w.u.st.burn.t/w.cinder.full);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+atk+hit),-1.6*Math.max(0,s*walk)-hit,.19*walk+.36*s*hit-.28*atk,.71+.19*k);
    var y=-6-s*pulse-3*hit;
    poly(g,ink,[3,-3,2,1,-4,1,-6,-3,-7,y,-4,-4,-3,-7,0,-4]);
    poly(g,gold[1],[2,-2,1,0,-4,0,-6,y+2,-3,-3,-3,-5,-1,-3]);
    poly(g,gold[3],[1,-1,-3,0,-4,-3,-2,-2]);
    if(hit>.1&&!M.compact(v))spark(g,-4,y,0,.38*hit,gold);
    g.restore();
  }
}
function prism(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.seam,name,still?'':pose);
  var gait=still?0:step===2?-1:step===1?1:0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var shine=still?0:sin(6*v.gclk),k=ramp(4*w.u.st.mark.t/w.seam.full);
  place(g,h.x+1+atk*2,h.y+gait,h.angle+.24*gait+.18*shine+.87*hit-.48*atk,h.z*(.43+.11*k+.23*hit));
  poly(g,ink,[-8,-1,-3,-7,3,-7,8,0,2,7,-4,7]);
  poly(g,ice[1],[-6,-1,-2,-6,3,-6,7,0,2,5,-4,6]);
  spark(g,0,0,.2+atk,1+.17*shine,ice);
  if(atk)stroke(g,-16,0,12,0,-4,6*atk,ice[1],white);
  g.restore();
}
// 두 광석의 금을 따라 흐르는 빛은 같지만, 뜨거운 쪽은 노랗고 차가운 쪽은 푸르다.
var rows=[
  '.....kkkkk.....','...kkrsssokk...','..krrsssoogak..','.krssooogawagk.',
  '.kssgooaawggok.','krsgagawawgoosk','ksogwwwawgossrk','ksogawwwwwagosk',
  'ksogawwwwaogssk','kssgawaawgoossk','.ksgagoogogssk.','.ksoogssgoorkk.',
  '..ksosssoorkk..','...kksssokk....','.....kkkkk.....'];
var ore=[];
function core(g,x,y,z,r,cold){
  var C=cold?ice:gold,b=ore[+cold];
  if(!b){
    b=ore[+cold]=document.createElement('canvas');b.width=b.height=15;
    var pen=b.getContext('2d'),pal={k:ink,r:rim,s:slate,o:C[0],g:C[1],a:C[2],w:C[3]};
    for(var j=0;j<15;j++)for(var i=0;i<15;i++){
      var color=pal[rows[j][i]];if(!color)continue;
      pen.fillStyle=color;pen.fillRect(i,j,1,1);
    }
  }
  place(g,x,y,r,z);g.imageSmoothingEnabled=false;g.drawImage(b,-7.5,-7.5);g.restore();
}
function tooth(g,x,y,r,z,C){
  place(g,x,y,r,z);
  poly(g,ink,[-6,-3,0,-16,7,-7,5,1,-2,4]);
  poly(g,slate,[-5,-3,0,-14,5,-7,4,0,-2,3]);
  poly(g,rim,[-5,-3,0,-14,2,-9,-1,-7,-2,-4]);
  poly(g,C[1],[-5,-3,-1,-5,2,-10,5,-7,3,-6,4,0,-2,3]);
  poly(g,C[3],[-4,-2,1,-4,3,-8,3,0,-1,2]);g.restore();
}
// 쏘는 쪽은 다음 박자까지 남은 시간만 읽는다. 닿는 쪽은 실제로 맞은 사건이 있어야 열린다.
function launch(g,w,v,a,t,n,small){
  var start=n?a.times[n-1]:0,finish=a.times[n],still=v.calmN;
  var q=still?.53:sat((t-start)/(finish-start)),go=ramp((q-(n?.12:.47))/(n?.88:.53));
  var charge=still?1:out((t+.045)/.34),big=a.big,s=a.s,k=big?.6+.085*n:1;
  var x=w.x*16+8,y=w.y*16+8,above=y-v.cam.y,sign=above<63&&above<v.H/v.k*.5?1:-1;
  // 여유가 있으면 말풍선 위쪽과 등 뒤로 띄우고, 좁은 곳에서는 바로 위에 모은다.
  var room=sign>0?0:ramp((above-82)/44);
  var rear=s>0?x-v.cam.x:v.W/v.k-(x-v.cam.x);
  var cx=x+s*(6-39*room*ramp((rear-36)/38)),cy=y+sign*(22+(22+19*room)*charge);
  var angle=big?4*t:.75*t;
  var dx=cos(angle)*15,dy=sin(angle)*9;
  if(big){
    var active=n%2?-1:1;
    for(var j=-1;j<=1;j+=2){
      var recoil=j===active?sin(q*pi)*4:0;
      var xx=cx+j*dx-s*recoil,yy=cy+j*dy,C=j<0?ice:gold;
      if(!small)stroke(g,cx-j*dx,cy-j*dy,xx,yy,15,6,C[1],C[3]);
      core(g,xx,yy,charge*(1.11+.18*k),j*t*2,j<0);
      spark(g,xx,yy,angle,.44*charge,C);
    }
    cx+=active*dx;cy+=active*dy;
  }else{
    core(g,cx,cy,(1.24-.15*n)*charge,-angle,false);
    for(var i=n;i<4;i++){
      var turn=angle+i*pi/2,dist=10+charge*4+(i===n?go*3:0);
      tooth(g,cx+sin(turn)*dist,cy-cos(turn)*dist,turn,.78*charge,gold);
    }
  }
  var cold=big&&n%2===1,c=cold?ice:gold,tx=cx+(a.x-cx)*go,ty=cy+(a.y-cy)*go;
  var bend=big?active*11:-10*s;
  if(!small){
    stroke(g,cx,cy,tx,ty,bend,11*k,c[0],c[1]);
    stroke(g,cx,cy,tx,ty,bend,6*k,c[2],white);
  }
  if(go>0){
    var turnTo=Math.atan2(a.y-cy,a.x-cx)+pi/2;
    if(big)spark(g,tx,ty,turnTo,.97*k,c);
    else tooth(g,tx,ty,turnTo,.72,c);
  }
}
function burst(g,a,b,v,small){
  var still=v.calmN,last=a.end===b,big=a.big,n=a.taps.length;
  var u=still?.26:sat((v.gclk-b.at)/(last?.82:big?.23:.36));
  if(u>=1)return;
  var k=out(u*1.62),size=(last?(big?58:44):big?13+n*2.7:25)*(.45+.55*k);
  var C=big&&n%2===0?ice:gold;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((u-.36)/.64);
  // 중심을 열어 체력과 몸이 보이게 한다. 큰 폭발은 두 색의 광맥 사이로 파편이 튄다.
  for(var i=0;i<(last?12:6);i++){
    var angle=i*pi/(last?6:3)+.44*n+.23*u,arr=big&&i%2?ice:C;
    var radius=size*(i%2?.71:1),hole=.55*size*k;
    place(g,0,0,angle,1);
    var w=last?6:3.5;
    poly(g,arr[1],[hole,0,hole+5,-w,radius,-1,radius+3,0,hole+3,w]);
    poly(g,arr[3],[hole,0,hole+6,-w*.55,radius,0,hole+5,w*.52]);
    if(last&&!small)poly(g,white,[hole,0,hole+6,-1,radius-5,0,hole+5,2]);
    g.restore();
  }
  if(!small&&u<.48)spark(g,0,0,u*2,size*(1-u*2)/20,C);
  g.restore();
  for(var j=0;j<b.hits.length&&j<(small?4:9);j++){
    var target=v.vu[b.hits[j]];
    if(!target||target.gone||target.u.veil||target.u.dead||!v.onScreen(target.x,target.y))continue;
    var x=target.x*16+8,y=target.y*16+9;
    spark(g,x+(j%2?1:-1)*k*6,y-8*k,j+u,(1-u)*(last?.88:.64),C);
  }
}
X.kind('novaore',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,n=a.taps.length,b=a.taps[n-1],t=still?.45:v.gclk-a.at;
  if(p.L){
    if(!a.end&&n<a.times.length)launch(g,w,v,a,t,n,small);
    if(b)burst(g,a,b,v,small);return;
  }
  var fade=a.end&&!still?ramp((v.gclk-a.end.at-.27)/.62):0;
  if(fade===1)return;
  place(g,a.x,a.y+5,0,1);g.globalAlpha*=1-fade;
  var width=24+12*out(t/.38);
  if(!small){
    g.save();g.globalAlpha*=.28;oval(g,0,0,width,16,ink);g.restore();
  }
  // 처음 겨눈 칸에 광맥이 쌓인다. 채널이 끊기면 다음 갈래도 그리지 않는다.
  for(var i=0;i<n;i++){
    var turn=pi*2*i/a.times.length-.5,scale=still?1:out((v.gclk-a.taps[i].at+.01)/.25);
    var x=width*cos(turn)*scale,y=18*sin(turn)*scale,C=a.big&&i%2?ice:gold;
    stroke(g,0,0,x,y,6,5,C[0],C[2]);
    if(!small)tooth(g,x,y,turn+pi*.5,.55*scale,C);
  }
  g.restore();
}});
M.solo.carol={floor:1,delay:.04,span:1.02,
  scene:function(g,p){
    var a=p.nova;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var q=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2){
      stroke(g,p.x,p.y+4,p.x+s*13,p.y-18-6*q,s*12,6*q,a.big&&s<0?ice[2]:gold[2],white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.nova;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var k=out(t*1.37),r=14+36*k,fall=sin(pi*t);
    for(var i=0;i<9;i++){
      var turn=pi*2*i/9+.63*k,x=a.x+cos(turn)*r,y=a.y+sin(turn)*r*.52;
      tooth(g,x,y-(i%2?9:18)*fall,turn+1.57+4*t,(1-.55*t)*(i%2?.73:1.07),i%2?ice:gold);
    }
    for(var j=0;j<a.mark.length&&j<9;j++){
      var w=v.vu[a.mark[j]],rune=w&&M.worn(v,w,'seam');
      if(!rune||rune.a!==a||!v.onScreen(w.x,w.y))continue;
      spark(g,w.x*16+8,w.y*16+12,pi*t,.96*fall,ice);
    }
  }
};
})(DS);
