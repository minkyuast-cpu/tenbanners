// 짧게 뽑아 베는 톱날과 머리 위에서 무게를 싣는 도끼날. 포위로 바뀌면 양옆의 칸도 갈라진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat;
var ink='#160f24',blue='#302c4a',steel='#656488',mist='#bdcfe4',ice='#edffff',
  red='#bd2535',fire='#ff5727',rust='#853422',gold='#ffba23',lemon='#ffe963',bone='#fff5bc',white='#fffdf1';
// 칼의 길이는 첫 칸과 마지막 칸의 순서 대신 겨눈 축에 투영한 거리로 잰다. 포위 때는 첫 칸이 중심이다.
function start(c,big){
  D.WI_FXH.con(c);
  var q=c.e.from||[c.ux,c.uy],first=c.tiles[0]||q,dx=Math.sign(first[0]-q[0]),dy=Math.sign(first[1]-q[1]);
  if(!dx&&!dy)dx=c.u.face<0?-1:1;
  var d=0;
  for(var i=0;i<c.tiles.length;i++){
    var z=c.tiles[i];d=Math.max(d,(z[0]-q[0])*dx+(z[1]-q[1])*dy);
  }
  c.dim(big?1.14:.67).castPose(gold).sfx(big?'charge':'swoosh');
  var a=M.bindCast(c,'cleft',read,{big:big,x:q[0]*16+8,y:q[1]*16+8,dx:dx,dy:dy,
    angle:Math.atan2(dy,dx),s:dx||(c.u.face<0?-1:1),len:16*d,dur:c.e.dur,tiles:c.tiles,hits:[]});
  if(c.on||c.tiles.some(function(r){return c.vis(r[0],r[1]);})){
    c.fx('cleftVein',{a:a,dur:a.dur+(big?1.54:1.14)});
    c.fx('cleftEdge',{a:a,dur:a.dur+.74});
  }
}
function read(c,events,i){
  var a=c.cleft,v=c.V,e=events[i],ids=e.ids||[],big=a.big,latest;
  a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(big&&h.t==='buff')M.wearEvent(c,events,i,'atk',dress);
    if(h.id===a.id&&h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+8];
    if(h.id===a.id&&h.t==='ride'&&h.kind==='net')a.net=true;
    // 첫 타에 쓰러지면 추가 공격 자체가 없다. 가장 큰 상대는 약점이나 밀린 뒤의 위치로 짐작하지 않는다.
    if(h.id===a.id&&h.t==='wiMore'&&h.k==='top'&&latest&&latest.id===h.tid){
      a.top=a.hits.pop();continue;
    }
    if(h.t==='knock'||(latest&&h.id===latest.id&&(h.t==='shd'||h.t==='miss')))latest=null;
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    latest={id:h.id,x:w.x*16+8,y:w.y*16+8};a.hits.push(latest);
  }
  if(!v.calmN)c.lunge(a.dx,a.dy);
  if(!a.hits.length&&!a.top)return;
  var z=a.top||a.hits[0],x=(z.x-8)/16,y=(z.y-8)/16;
  c.boom('yoruCut').shake(big?.45:.28).stop(big?.09:.06).light(x,y,big?42:32,lemon,.71,.32);
  if(big)c.sfx('quakeHit');
  if(v.calmN)return;
  if(big)c.flash(bone,.08);
  c.spray(x,y,[gold,white,fire],big?15:9,a.angle,1.3,{spd:103,up:54,life:.48,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('donquixote',big),{guest:'donquixote',own:1,tier:big?5:4,
    motion:big?'내리친 도끼날에 금빛 이빨이 돋는다':'톱날로 베고 큰 적에게 한 번 더',
    cast:function(c){start(c,big);},cancel:M.cancelCast
  });
});
// 예전 황금빛 해골을 코등이의 상아 장식으로 줄였다. 턱과 칼등의 이가 동시에 닫힌다.
function jaw(g,open){
  place(g,0,4+open*3,0,1);
  poly(g,ink,[-6,-1,6,-1,5,4,3,6,-3,6,-5,4]);
  poly(g,gold,[-5,0,5,0,4,3,1,5,-3,4]);
  for(var i=-3;i<4;i+=3){g.fillStyle=bone;g.fillRect(i-1,0,2,3);}
  g.restore();
  poly(g,ink,[-10,-6,-6,-11,5,-11,10,-7,10,-1,6,2,6,5,-6,5,-6,2,-10,-1]);
  poly(g,gold,[-9,-6,-5,-10,5,-10,9,-6,9,-2,5,1,5,4,-5,4,-5,1,-9,-1]);
  poly(g,bone,[-8,-6,-5,-10,3,-10,8,-6,6,-1,3,1,3,4,-5,4,-5,0,-8,-2]);
  poly(g,white,[-8,-6,-5,-10,3,-10,-3,-8,-6,-5]);
  for(i=-1;i<=1;i+=2){
    place(g,0,0,0,1);g.scale(i,1);
    poly(g,ink,[1,-3,7,-6,6,-1,3,0,1,-1]);
    g.fillStyle=red;g.fillRect(3,-3,2,2);
    g.fillStyle=ink;g.fillRect(1,2,1,2);g.restore();
  }
  poly(g,ink,[0,-1,1.5,1.5,-1.5,1.5]);
}
function tooth(g){
  poly(g,ink,[-6,2,0,-10,7,-12,4,2]);
  poly(g,rust,[-5,1,1,-9,6,-11,3,1]);
  poly(g,gold,[-4,1,1,-9,6,-11,1,1]);
  poly(g,bone,[-4,1,1,-9,6,-11,2,-8]);
}
// 칼몸과 머리의 비율은 따로 둔다. 긴 돌진에서는 중앙의 홈만 늘리고 날 끝의 각은 유지한다.
function blade(g,d,big,open,hot,small){
  var h=big?10:4.5,n=big?4:3;
  g.fillStyle=ink;g.fillRect(-12,-2,19,4);
  g.fillStyle=bone;g.fillRect(-11,-1.2,17,2.4);
  g.fillStyle=rust;for(var i=-10;i<4;i+=3)g.fillRect(i,-1.2,1,2.4);
  place(g,6,0,0,1);g.scale((d-6)/46,h/10);
  if(big)for(i=0;i<n;i++){
    place(g,8+i*8,-3-open*(i+2),-.34*open,.92);tooth(g);g.restore();
  }
  poly(g,ink,[0,-4,7,-9,11,-7,15,-10,19,-8,24,-11,28,-9,34,-12,40,-12,48,-6,46,5,41,10,7,8,0,4]);
  poly(g,steel,[2,-3,7,-7,11,-5,15,-8,19,-6,24,-9,28,-7,34,-10,40,-10,46,-5,44,4,40,8,7,6,2,3]);
  poly(g,blue,[2,-3,7,-7,11,-5,15,-8,19,-6,24,-9,28,-7,34,-10,40,-10,44,-6,37,-4,30,-1,9,2]);
  poly(g,mist,[5,4,35,1,46,-5,44,4,40,8,7,6]);
  poly(g,hot?lemon:ice,[6,5,40,5,46,-5,44,4,40,8,7,6]);
  poly(g,white,[10,6,40,6,44,4,40,8]);
  poly(g,big?fire:gold,[7,-1,15,-4,28,-4,35,-8,41,-7,33,-3,18,-2]);
  poly(g,bone,[20,-3,31,-5,36,-7,33,-4]);
  if(big&&!small){
    poly(g,ink,[32,0,37,-5,41,-2,36,3]);
    poly(g,hot?white:gold,[34,0,37,-3,39,-2,36,1]);
    poly(g,white,[15,5,19,0,23,-1,20,5]);
    poly(g,white,[22,5,26,-1,27,-1,24,5]);
  }
  g.restore();
  place(g,5,0,0,big?.87:.63);
  if(small){
    poly(g,ink,[-5,0,0,-10,6,-4,6,4,0,10]);
    poly(g,gold,[-3,0,0,-8,4,-3,4,3,0,7]);
  }else jaw(g,open);
  g.restore();
}
// 땅의 금은 원래 칸에 두고 밀려난 사람만 따로 따라간다.
function seam(g,x,y,d,r,width,hot){
  place(g,x,y,r,1);g.scale(d/40,width);
  poly(g,ink,[0,0,8,-3,13,-1,18,-4,28,-2,35,-5,40,0,34,-1,29,2,18,0,13,3,6,1]);
  poly(g,hot?gold:rust,[1,0,8,-2,13,0,18,-3,28,-1,35,-4,40,0,35,-2,29,1,18,-1,13,2,7,0]);
  if(hot)poly(g,white,[6,-1,13,0,18,-3,27,-1,18,-2,13,1]);
  g.restore();
}
X.kind('cleftVein',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var before=a.end==null,t=before?0:v.gclk-a.end,big=a.big,still=v.calmN;
  place(g,a.x,a.y+5,a.angle,1);g.scale(1,a.s);
  if(before){
    g.globalAlpha*=still?.46:.32+.5*sat((v.gclk-a.at)/a.dur);
    stroke(g,0,0,a.len,0,0,1.8,gold,bone);
  }else{
    var fade=ramp((t-.5)/(big?.92:.56));
    g.globalAlpha*=(1-fade)*(still?.56:1);
    seam(g,0,0,a.len,0,still?.65:(big?1.74:1.14)*(1-.61*fade),t<.53);
  }
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i],dx=z[0]*16+8-a.x,dy=z[1]*16+8-a.y;
    var x=dx*a.dx+dy*a.dy,y=(dy*a.dx-dx*a.dy)*a.s;
    if(y&&!before)seam(g,x,0,Math.abs(y),y<0?-pi/2:pi/2,.86,t<.32);
    if(!before||still)continue;
    place(g,x,y,0,big?1:.73);
    poly(g,bone,[-3,-4,0,-7,3,-4,0,-5]);poly(g,gold,[-3,4,0,7,3,4,0,5]);g.restore();
  }
  g.restore();
}});
// 고정된 부채 대신 칼등과 날끝 사이의 호를 좁혀 가며 뽑아낸다.
function arc(g,d,lo,hi){
  if(hi-lo<.01)return;
  for(var j=0;j<3;j++){
    var r=d*(1+j*.036);
    g.fillStyle=j===0?'rgba(255,162,26,.33)':j===1?gold:white;
    g.beginPath();g.arc(0,0,r,lo,hi);
    g.arc(0,0,r*(j===0?.31:j===1?.92:.976),hi,lo,true);g.closePath();g.fill();
  }
}
function cut(g,a,t,v,w){
  var big=a.big,still=v.calmN,small=M.compact(v),landed=a.end!=null;
  var u=still?.6:sat((v.gclk-a.at)/a.dur),drop=landed?1:ramp((u-(big?.65:0))/(big?.36:1.12));
  var up=big?out(u*1.48):.86,open=up*(1-drop);
  var recoil=landed&&!still?ramp((t-.06)/.38):0,angle=(-1.04-.92*up)*(1-drop)+.094*drop;
  var d=(big?25+19*up:27)*(1-drop)+Math.max(13,a.len-2)*drop;
  var k=still?.61:1-ramp((t-.16)/(a.land?.15:.3));
  if(!k||d<10)return;
  var grip=9+5*open;
  var x=a.x+a.dx*grip,y=a.y-1+a.dy*grip;
  // 들어 올린 날의 무게로 손잡이 끈이 늘어지다가 내리긋는 순간 손목에 감긴다.
  if(!landed){
    var q=M.wrist(a,w.dn,'cast'),r=a.angle+a.s*angle;
    var x0=w.x*16+8+a.s*q.x,y0=w.y*16+14+q.y,x1=x-7*cos(r),y1=y-7*sin(r);
    stroke(g,x0,y0,x1,y1,a.s*(3+7*open),5,ink,rust);
    stroke(g,x0,y0,x1,y1,a.s*(3+7*open),3,red,gold);
    place(g,x1,y1,r,.84);
    poly(g,ink,[-2,-4,2,-4,3,4,-2,4]);
    poly(g,gold,[-1,-3,1,-3,2,3,-1,3]);g.restore();
  }
  place(g,x,y,a.angle,1);g.scale(1,a.s);
  g.globalAlpha*=k;
  if(!small&&drop>.03){
    g.save();g.globalAlpha*=.96*(1-ramp(t/.29));
    arc(g,d,angle-(big?1.94:1.06)*drop*(1-ramp(t/.27)),angle);g.restore();
  }
  // 칼의 무게로 끝이 한 번 처진 뒤 손잡이를 거둔다. 돌파 때엔 지나간 길 위에 칼빛만 남는다.
  g.rotate(angle+(still?0:.12*sin(pi*sat(t/.22))-.5*recoil));
  g.scale(1-.6*recoil,1-.5*recoil);
  blade(g,d,big,open,landed,small);
  g.restore();
}
function impact(g,a,t,v){
  var big=a.big,still=v.calmN,small=M.compact(v);
  for(var i=0;i<a.hits.length;i++){
    var hit=a.hits[i],w=v.vu[hit.id];
    if(!w||w.u.veil||w.gone)continue;
    var k=still?.48:1-ramp((t-.05)/.25);
    if(k){
      place(g,w.x*16+8,w.y*16+6,a.angle-(big?.54:.36)*a.s,1);
      stroke(g,-15*k,0,15*k,0,0,(big?6:3.5)*k,fire,white);g.restore();
    }
    if(small||t>.55)continue;
    var h=(big?1.52:.76)*out(t/.13)*(1-ramp((t-.16)/.39));
    if(h>.02){
      place(g,hit.x,hit.y+7,0,1);g.scale(a.s*(a.net&&hit.y<a.y?-1:1),h);
      poly(g,rust,[-7,0,-3,-8,6,-15,3,-8,7,-10,4,0]);
      poly(g,gold,[-6,0,-2,-8,5,-14,2,-5,6,-8,3,0]);
      poly(g,bone,[-3,0,0,-8,3,-11,0,0]);g.restore();
    }
  }
  // 추가 타격의 빛만 밀리는 한 사람을 쫓는다.
  var z=a.top,target=z&&v.vu[z.id];
  if(!target||target.u.veil||target.gone||t>.52)return;
  var f=still?.7:1-ramp((t-.22)/.3),r=big?23:17;
  place(g,target.x*16+8,target.y*16+6,a.angle+.84*a.s,f);
  poly(g,ink,[-r,0,-3,-3,0,-9,3,-3,r,0,3,3,0,9,-3,3]);
  poly(g,gold,[-r,0,-2,-2,0,-7,2,-2,r,0,2,2,0,7,-2,2]);
  poly(g,white,[-r,0,0,-1.6,r,0,0,1.6]);g.restore();
}
X.kind('cleftEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=a.end==null?0:v.gclk-a.end;
  cut(g,a,t,v,w);
  if(a.end!=null)impact(g,a,t,v);
}});
// 각성으로 올린 공격이 남아 있는 동안만 짧은 도끼날을 쥔다. 평타의 실제 방향으로 날이 들어간다.
function dress(g,a,w,v,front,name,pose,step){
  var q=M.wrist(a,name,pose),still=v.calmN,walk=!still&&(step||w.t<1)?1:0;
  var l=!still&&w.lunge,push=l?sin(pi*l.t):0,hit=pose==='hit'&&!still?1:0;
  var open=still?1:ramp((v.gclk-a.end-.17)/.28),s=w.u.face<0?-1:1;
  if(!front){
    place(g,-3,-5,.45+.29*walk+.44*push,q.z*.61);g.scale(-1,1);
    poly(g,ink,[0,-4,15,-3,11,1,15,4,2,3]);
    poly(g,red,[0,-3,13,-2,9,1,12,3,1,2]);
    poly(g,gold,[0,-3,13,-2,9,0,5,-1]);g.restore();return;
  }
  if(!open)return;
  var angle=-.92+.28*walk-.52*hit+q.angle*.34;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*s)-angle;
    angle+=Math.atan2(sin(turn),cos(turn))*push;
  }
  var d=12.5+4*push;
  place(g,q.x,q.y,angle,q.z*open);
  if(push&&!M.compact(v))arc(g,d,-1.28*push,0);
  g.scale(.26,.21);blade(g,d/.26,true,walk*.45+push,push>.1,true);g.restore();
}
M.solo.donquixote={floor:0,delay:.22,span:.76,
  scene:function(g,p){
    var a=p.cleft;if(!a||a.cut||a.end!=null||!a.big)return;
    // 겨눈 칸 양쪽에서 금빛 칼바람이 붙는다.
    place(g,a.x,a.y+5,a.angle,1);
    var u=ramp(p.t/a.dur),d=a.len;
    for(var s=-1;s<=1;s+=2)stroke(g,4,s*3,d,s*(16-14*u),s*(15-13*u),2.6,fire,lemon);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.cleft,w=a&&M.visibleCaster(v,a);
    if(!w||a.end==null||!w.attire||w.attire.a!==a||!M.worn(v,w))return;
    // 땅에 박힌 금빛 이가 손잡이로 돌아오며 네 겹의 칼등을 이룬다.
    for(var i=0;i<4;i++){
      var u=ramp((t-.058*i)*1.22),b=sin(pi*u),d=a.len*(1-i*.22);
      var x=a.x+d*a.dx,y=a.y+5+d*a.dy;
      var x1=w.x*16+8+6*(w.u.face<0?-1:1),y1=w.y*16+3;
      place(g,x+(x1-x)*u,y+(y1-y)*u+(i%2?-1:1)*b*(14+4*i),a.angle+a.s*(i*.32+u*4),(.8-.55*u));
      tooth(g);g.restore();
    }
  }
};
})(DS);
