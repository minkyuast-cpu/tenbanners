// 손에 모은 불을 길 위로 뻗는다. 불주먹이 날아간 뒤에도 실제 시전자는 원래 자리를 지킨다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ash='#321b2f',brick='#92232e',red='#ec3819',hot='#ff8018',amber='#ffc238',sun='#fff797',white='#ffffeb';
function read(c,ev,i){
  var a=c.jet,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[],blocked:0,loss:0};
  a.last=b;a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(h.t==='shd'&&h.v>0)b.blocked++;
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss-=h.v;
    if(h.t==='status'&&h.s==='burn'&&M.activeStatus(c,w,ev,i,a.heat)){
      M.clasp(c,w,'st','burn',cuff);a.burns.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocked)c.sfx('guard');return;}
  if(e.last)c.boom('boom').shake(a.big?.46:.32).stop(a.big?.085:.054);
  else if(e.t==='beat')c.sfx('emberPop').shake(.14);
  if(c.calm)return;
  if(e.last){
    c.flash(sun,a.big?.1:.07).light(a.sx/16-.5,a.sy/16-.375,a.big?76:58,amber,.91,.55);
    c.burst(a.sx/16-.5,a.sy/16-.5,[white,amber,hot],a.big?18:12,{spd:78,up:19,grav:68,life:.71});
  }else if(e.t==='beat')c.light(c.ux,c.uy,28,hot,.64,.22);
}
M.sunbreaker=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.7).castPose(hot).sfx('fireRoar');
  var x=c.ux*16+8,y=c.uy*16+6,len=c.tiles.length*16,reach=Math.max(0,len-13);
  // 세로로 쏠 때도 화면 위로 해가 잘려 나가지 않게 한다.
  var turn=-pi*.5-c.ang;if(turn< -pi)turn+=2*pi;
  var a=M.bindCast(c,'jet',read,{big:big,x:x,y:y,len:len,r:c.ang,flip:c.dx<-.01?-1:1,turn:turn,
    sx:x+c.dx*reach,sy:Math.max(21,y+c.dy*reach-(big?34:33)),span:c.e.dur,plan:M.beatTimes(c.S),burns:[],taps:[],
    heat:c.S.eff.find(function(e){return e.s==='burn';}).p});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,'sink',a.plan[0],4);
  c.fx('jetRush',{a:a,dur:a.span+1.02});
  c.fx('jetHeat',{a:a,dur:a.span+.47});
};
// 화상을 입은 팔에 들러붙은 불똥. 걸을 때 옷자락을 타고 평타에는 손등 쪽으로 길게 번진다.
function cuff(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var t=v.calmN?0:sin(v.gclk*18),len=(a.big?8:6)+atk*6+walk*1.5+t-hit*2;
  place(g,4+atk*2-hit,-3+walk*.7-atk*1.4,.28+.15*walk-.43*hit-.54*atk,.83);
  poly(g,ash,[2,1,-3,1,-len,-4,-4,-3,-5,-7,1,-4,3,-2]);
  poly(g,red,[2,0,-3,0,-len,-4,-3,-2,-4,-6,1,-3]);
  poly(g,amber,[1,0,-2,-1,-len*.81,-3,-2,-2,-2,-4,2,-2]);
  g.fillStyle=a.big?white:sun;g.fillRect(-1,-2,3,1.5);
  if(a.big){g.fillStyle=hot;g.fillRect(-len,-6+t,2,2);}
  g.restore();
}
// 등 뒤로 빠지는 불길. 바깥 혀보다 속불이 짧게 끊겨 앞으로 밀어내는 힘을 보인다.
function jet(g,x,y,r,size,tip,big){
  place(g,x,y,r,size);
  poly(g,brick,[2,3,-11,6,-8,3,-28,6+tip,-21,2,-38,tip,-14,-4,-20,-6,0,-4]);
  poly(g,red,[1,2,-9,5,-5,2,-24,5+tip,-18,1,-35,tip,-11,-3,-14,-5,1,-3]);
  poly(g,big?amber:hot,[1,1,-12,3,-10,1,-27,tip,-7,-2,-9,-4,1,-2]);
  poly(g,big?white:sun,[1,1,-9,0,-5,-1,-18,tip*.6,-5,-2,0,-1]);g.restore();
}
// 불사람의 뻗은 팔과 접힌 팔. 아래로 누른 어깨가 먼저 펴지고 주먹과 두 발은 한 박자 늦게 뒤따른다.
function rush(g,x,y,a,k,t,drive,lift,small){
  place(g,x,y,a.r+a.turn*lift,k);g.scale(1,a.flip);
  var d=4*drive,turn=sin(17*t);
  jet(g,-6,-2,-.18,.85+.28*drive,3*turn,a.big);
  if(!small)jet(g,-7,3,.24,.64+.27*drive,-3*turn,false);
  poly(g,brick,[-12,-3,-4,-8,4,-6,9,-4,5,4,-7,3,-18,8,-11,0,-21,-2]);
  poly(g,red,[-12,-2,-4,-7,5,-5,4,3,-8,2,-16,6,-10,0,-17,-2]);
  poly(g,amber,[-10,-3,-3,-5,5,-4,1,1,-6,0,-12,3,-8,0]);
  place(g,-2,-3,-.38+.48*drive,1);
  poly(g,brick,[0,0,-6,1,-12,-7,-9,-9,-5,-5,1,-5]);
  poly(g,hot,[0,-1,-5,0,-11,-7,-9,-8,-4,-4,0,-4]);g.restore();
  poly(g,brick,[9,-7,2,-5,-9,-13,-1,-12,-5,-16,6,-14,10,-11]);
  poly(g,red,[8,-7,1,-6,-7,-12,0,-11,-3,-15,6,-12,9,-10]);
  poly(g,sun,[8,-8,3,-7,-3,-11,2,-10,1,-13,6,-11,8,-10]);
  g.fillStyle=red;g.fillRect(5,-10,3,1);
  place(g,2,-3,.25-.23*drive,1);
  poly(g,brick,[-1,-3,10+d,-4,14+d,-6,18+d,-3,18+d,1,12+d,3,-1,2]);
  poly(g,hot,[0,-2,11+d,-3,14+d,-5,17+d,-3,17+d,1,11+d,2,0,1]);
  poly(g,a.big?white:sun,[-2,-2,11+d,-2,14+d,-4,16+d,-2,15+d,1,9+d,0]);
  g.fillStyle=amber;g.fillRect(12+d,-2,1,3);g.fillRect(14+d,-2,1,2);
  g.restore();g.restore();
}
// 앞쪽에는 주먹과 닿은 불똥, 뒤쪽에는 해와 길게 끌리는 불줄기를 남긴다.
function thrust(v,a){return a.last&&!v.calmN?1-ramp((v.gclk-a.last.at)/.16):0;}
function flight(g,a,t,v){
  var push=thrust(v,a),heat=out(t/a.plan[0]),load=ramp(t/a.span);
  var start=a.plan[0],stop=a.span-.29,travel=ramp((t-start)/(stop-start));
  // 기본은 불주먹이 줄을 가로지른다. 각성은 양쪽 열기를 끌어 모았다가 마지막에 단숨에 뚫는다.
  var q=a.big?ramp((t-a.span*.58)/(.36*a.span)):travel;
  var dist=Math.max(0,a.len-16)*q,dx=cos(a.r),dy=sin(a.r);
  var x=a.x+dist*dx,y=a.y+dist*dy-2-13*(1-q)*heat-14*sin(pi*q);
  var lift=ramp((t-stop)/.29);
  x+=(a.sx-x)*lift;y+=(a.sy-y)*lift;
  var size=heat*(a.big?.57+.95*load:1.18)*(1-.68*lift);
  if(t<start){
    var r=sin(pi*t/start)*(a.big?11:9);
    place(g,a.x+dx*7,a.y+dy*7,t*3,1);
    for(var i=0;i<6;i++) {
      g.rotate(pi/3);
      poly(g,hot,[-r*.62,r*.34,0,-r*1.4,r*.45,-r*.37]);
    }
    oval(g,0,0,r*.74,r*.74,sun);g.restore();
  }
  if(size>0)rush(g,x,y,a,size,t,push,lift,M.compactCast(v));
}
D.skfx.kind('jetHeat',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.last;if(v.calmN||!M.visibleCaster(v,a))return;
  if(!a.end)flight(g,a,v.gclk-a.at,v);
  if(!b)return;
  var t=v.gclk-b.at;if(t>.2)return;
  var z=1-ramp(t/.2),s=a.taps.length%2?-1:1;
  for(var i=0;i<b.hits.length&&i<8;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var x=h.x,y=h.y+3,j=s*(i%2?-1:1);
    stroke(g,x-5*j,y+3,x+j*(6+6*z),y-6*z,j*3,5*z,hot,white);
    if(a.end)stroke(g,x+5*j,y+4,x-j*13,y-9,6*j,8*z,red,sun);
  }
}});
// 해가 뜰 때 흰 속부터 터지고 홍염은 뒤집혀 바깥으로 말린다.
function flare(g,a,t,small){
  var swell=out(t/.22),fade=1-ramp((t-.31)/.65),k=(a.big?1.12:.88)*swell;
  if(k<=0||fade<=0)return;
  place(g,a.sx,a.sy,t*.7,k);g.globalAlpha*=fade;
  var n=small?6:11;
  for(var i=0;i<n;i++){
    var r=pi*2*i/n,d=24+(i%3)*5+5*sin(t*7+i*4);
    place(g,0,0,r,1);
    poly(g,red,[6,12,17,1,14,-7,d,-4-8*t,17,4,23,10]);
    poly(g,amber,[6,7,13,-5,d-4,-3-7*t,17,3,20,7]);
    if(a.big)stroke(g,15,4,d,-8,12,5,hot,white);
    g.restore();
  }
  oval(g,0,0,18,18,hot);oval(g,-1,-1,15.5,15.5,sun);
  oval(g,0,0,(a.big?14:11)*fade,12*fade,white);g.restore();
}
D.skfx.kind('jetRush',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var t=v.calmN?.3:v.gclk-a.at,dt=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  var push=thrust(v,a);
  if(a.end){
    if(!a.end.hits.length||v.calmN)return;
    var rise=out(dt/.24);
    if(rise<1)stroke(g,a.x,a.y,a.sx,a.sy+24*(1-rise),13,16*(1-rise),red,sun);
    flare(g,a,dt,small);return;
  }
  var heat=out(t/a.plan[0]),load=ramp(t/a.span),wide=1+push*.24;
  place(g,a.x,a.y,a.r,1);
  for(var s=-1;s<=1;s+=2){
    var turn=s*(.33+.28*sin(t*9))*(1-load);
    jet(g,-4,s*5,turn,(.49+.42*heat+.18*push)*(a.big?1.23:.82),s*4*sin(t*24),a.big);
    if(a.big&&heat){
      var bend=s*(30+9*cos(14*t))*(1-load)+s*6;
      stroke(g,-22,s*8,a.len*heat,0,bend,7*wide,red,amber);
      stroke(g,-18,s*7,a.len*heat,0,bend,3*wide,sun,white);
    }
  }
  if(heat)stroke(g,3,1,a.len*heat,0,0,(a.big?14:8)*wide*heat,brick,hot);
  g.restore();
}});
M.solo.endeavor={floor:0,delay:.22,span:1.01,draw:function(g,p,t,v){
  var a=p.jet;if(!a||!a.end||!M.visibleCaster(v,a))return;
  var q=out(t),lift=sin(t*pi);
  for(var i=0;i<a.burns.length&&i<8;i++){
    var w=v.vu[a.burns[i]],r=w&&M.worn(v,w,'cinder');if(!r||r.a!==a)continue;
    var dx=w.x*16+8-a.sx,dy=w.y*16+7-a.sy,s=i%2?-1:1;
    var x=a.sx+dx*q+s*11*lift,y=a.sy+dy*q-15*lift;
    stroke(g,x-dx*lift*.44,y-dy*lift*.54-6*lift,x,y,11*s*lift,6*lift,red,white);
    oval(g,x,y,2.5*lift,3*lift,sun);
  }
}};
})(DS);
