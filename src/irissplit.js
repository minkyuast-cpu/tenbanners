// 파란 유리와 빨간 유리가 한 덩이로 맞물린다. 각성하면 별이 비치는 유리 바닥부터 양쪽으로 벌어진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out;
var B=D.stellar.brush,glow=B.glow,sat=B.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#0b0824',night='#261256',indigo='#482699',purple='#8b3dfb',violet='#ce73ff',mist='#fac5ff',
    red='#fc285a',pink='#ff9eb4',blue='#1169ff',sky='#51deff',ice='#c1fcff',white='#ffffff',gold='#ffbe38';
// 한 번 맞은 뒤 게이지가 빠지고 곁의 적에게 옮겨 간다. 막힌 자리와 실제로 빠진 양을 따로 기억한다.
function read(c,ev,i){
  var a=c.iris,v=c.V,e=ev[i];
  if(a.cut||a.end||!e.last||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var id=e.ids&&e.ids[0],w=v.vu[id],b=a.end={at:v.gclk,id:id,links:[],drain:0},part=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.target=id;b.x=w.x*16+8;b.y=w.y*16+6;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='gauge'&&h.by===a.id&&h.id===id&&h.v<0)b.drain-=h.v;
    if(a.big&&h.t==='chain'&&h.id===a.id&&h.a===part.id){
      var n=b.links.length;
      M.addChain(c,h,b.links);part=b.links[n]||{};part.id=h.b;
    }
    if(h.id!==part.id||!(h.v>0))continue;
    if(h.t==='shd')part.block=true;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&(!h.series||h.series===c.qid))part.hit=true;
  }
  if(!M.visibleCaster(v,a)||!c.vis(w.x,w.y))return;
  if(!b.hit){if(b.block)c.sfx('guard');return;}
  c.boom('thunderBig').shake(a.big?.49:.34).stop(a.big?.086:.069);
  if(v.calmN)return;
  c.light(w.x,w.y,a.big?64:51,a.big?ice:mist,.85,.44);
  if(!M.compactCast(v))c.flash(a.big?ice:mist,a.big?.096:.07);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(big?sky:violet).sfx('chant');
  var a=M.bindCast(c,'iris',read,{big:big,source:c.v,x:c.ux*16+8,y:c.uy*16+8,
    target:M.castTarget(c),tx:c.cx*16+8,ty:c.cy*16+6,s:c.dx<0||!c.dx&&c.u.face<0?-1:1,
    duration:c.e.dur,power:c.u._wiS===c.e.sk&&c.u._wiK||1});
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!c.calm)c.fx('wi_h_merlin',{L:0,a:a,dur:a.duration+1});
  c.fx('wi_h_merlin',{L:1,a:a,dur:a.duration+.95});
}
D.WI_HFX.merlin=D.WI_VFX.merlin={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('merlin',big),{guest:'merlin',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    // 연쇄는 첫 명중과 같은 시각에 두 끝을 읽어 한 그림으로 그린다.
    chain:function(){},motion:big?'별하늘을 접어 곁의 적에게 빛 잇기':'두 빛을 합쳐 보랏빛 구슬 쏘기'});
});
function star(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,col,[-10,0,-2,-2,0,-13,2,-2,10,0,2,2,0,13,-2,2]);
  poly(g,white,[-7,0,-1,-1,0,-10,1,-1,7,0,1,1,0,10,-1,1]);
  g.restore();
}
// 한쪽은 안으로, 다른 쪽은 바깥으로 갈라져 빛을 가둔다.
function lens(g,k,edge,c,h){
  poly(g,edge,[-1,-8,5,-7,9,-2,8,4,4,8,-1,8,1,3,-2,-2]);
  poly(g,c,[0,-7,5,-6,8,-2,7,4,3,7,0,7,2,3,-1,-2]);
  poly(g,h,[0,-7,5,-6,8,-2,4,0,-1,-2]);
  poly(g,white,[0,-7,4,-6,6,-4,1,-5]);
  poly(g,h,[2,3,7,4,3,7,0,7]);
  poly(g,k?white:ice,[0,-5,4,0,2,3,0,6,-1,-2]);
}
// 발사 전에는 두 빛이 서로 엇갈리고, 날아갈 때는 뒤에 꼬리가 두 가닥 남는다.
function merge(g,a,x,y,t,small,still){
  var s=a.s,k=ramp(t/.57),z=ramp((t-.57)/.43),sw=sin(pi*z);
  var cx=a.x+18*s,cy=a.y-20,ox=cx+(x-cx)*z,oy=cy+(y-cy)*z-8*sw;
  var angle=(1-k)*2.28+.29+t*.76,mix=ramp((k-.72)/.28);
  if(!still&&z>0){
    var dx=ox-cx,dy=oy-cy;
    stroke(g,cx,cy,ox,oy,-5*s,14,indigo,violet);
    for(var j=-1;j<=1;j+=2){
      var bend=(j*15-6)*s;
      stroke(g,cx,cy+5*j,ox,oy,bend,5,j>0?red:blue,j>0?pink:sky);
      if(!small)stroke(g,cx+dx*.24,cy+dy*.24+j*7,ox,oy,bend*.45,2,mist,white);
    }
  }
  place(g,ox,oy,0,(.84+.37*k+.23*sw)*(a.big?1.22:1));g.scale(s,1);g.rotate(angle);
  if(!small)glow(g,0,0,25+11*mix,violet,.67*mix);
  for(var i=0;i<2;i++){
    g.rotate(pi);
    var d=(1-k)*14,col=i?red:blue,h=i?pink:sky;
    place(g,d,0,-(1-k)*.6,1);
    if(!small)glow(g,3,0,18,col,.81*(1-mix));
    if(!still&&k<1)stroke(g,-8,-12,5,2,-13,4,col,h);
    lens(g,mix,ink,col,h);
    if(mix){
      g.globalAlpha*=mix;
      lens(g,true,indigo,purple,i?mist:a.big?ice:violet);
    }
    g.restore();
  }
  if(mix)star(g,0,0,-angle-.23,mix*(.9+.35*sw),a.big?sky:mist);
  g.restore();
}
// 유리 바닥이 열리며 하늘이 거꾸로 보인다. 멀리 있는 별과 가까운 별의 속도가 다르다.
function vault(g,a,x,y,t,age,small){
  var shut=a.end?ramp(age/.57):0,open=out(t*2.9)*(1-shut);
  if(open<.01)return;
  place(g,(a.x+x)*.5,(a.y+y)*.5-3,-.056*a.s,1);
  g.scale(a.s*(.78+.22*open),open);
  g.globalAlpha*=.93*(1-shut);
  var w=Math.max(80,Math.abs(x-a.x)/2+38),h=Math.max(37,Math.abs(y-a.y)/2+19);
  poly(g,night,[-w,0,-w+25,-h,-2,-h+4,w-20,-h,w,0,w-25,h,-14,h-4,-w+20,h]);
  poly(g,ink,[-w,0,-w+26,-h+3,0,-h+8,w-20,-h+2,w,0,w-24,h-4,0,h-6,-w+20,h-3]);
  for(var j=0;j<2;j++){
    g.rotate(pi);
    var c=j?sky:violet;
    poly(g,indigo,[-w,0,-w+25,-h,-w+34,-h+2,-w+13,-17,-14,-8,-w+19,-11]);
    poly(g,c,[-w,0,-w+25,-h,-w+20,-h+13,-w+35,-h+5,-w+16,-h+18]);
    poly(g,white,[-w+5,-8,-w+25,-h,-w+23,-h+5]);
    poly(g,c,[w-48,-h+3,w-19,-h,w,-1,w-21,-h+2]);
    if(!small)for(var m=0;m<17;m++){
      var r=(m*.618+t*.31+age*.51)%1,d=(m*47%113-56)*(1-.42*r);
      g.fillStyle=m%3?ice:c;
      g.fillRect(d,-r*(h-9)-2,m%3?1:1.5,m%3?1:1.5);
    }
    for(var i=0;i<(small?4:8);i++){
      var q=(i*.619+2.4-.53*t-.5*age)%1,px=(i*43%109-54)*q,py=-(4+q*(h-10));
      stroke(g,px,py,px*(1+q*.24),py*(1+q*.16),0,q*1.7+.4,c,white);
      if(i%3===0)star(g,px,py,.16,.17+.27*q,c);
    }
    poly(g,indigo,[-w+4,0,-w+25,-6,-w+58,-4,-w+22,-3]);
    poly(g,c,[-w+4,0,-w+29,-5,-w+23,-3,0,-1]);
  }
  g.restore();
}
// 갈라진 유리 틈으로 어둠이 깊어지고 파란 쪽과 붉은 쪽이 다시 갈라진다.
function breach(g,a,b,t,small){
  var r=out(t/.24),k=1-ramp((t-.23)/.53),wide=a.big;
  if(!k)return;
  place(g,b.x,b.y+4,Math.atan2(b.y-a.y,b.x-a.x),1);
  g.scale((.41+.59*r)*(wide?1.23:1),k*(.45+.55*r)*(wide?1.48:1));
  if(!small)glow(g,0,0,50,violet,.74*k);
  poly(g,ink,[-41,-2,-19,-6,-28,-17,-8,-10,-12,-21,9,-11,27,-17,19,-8,45,0,
    21,6,32,15,12,10,3,18,-7,10,-30,15,-20,8]);
  for(var i=0;i<2;i++){
    var c=i?blue:red,h=i?sky:pink;
    g.rotate(pi);
    poly(g,indigo,[-12,1,0,-8,26,-13,14,-6,49,1,17,4,20,8,11,6]);
    poly(g,purple,[3,-4,22,-11,14,-6,43,-1,11,-3,6,0]);
    poly(g,c,[9,-8,30,-17,17,-6,50,-1,13,-5,22,-12]);
    poly(g,h,[12,-11,32,-18,17,-6,13,-4,27,-15]);
    poly(g,mist,[17,-6,48,0,14,-4]);
    poly(g,white,[6,-2,23,0,18,1,34,2,16,3]);
  }
  g.restore();
}
// 구슬이 닿은 곳이 검게 뚫린다. 바깥쪽만 빛나게 해서 안쪽에 선 적은 그대로 보인다.
function hollow(g,a,b,t){
  var open=(.52+.48*out(t/.21))*(1-ramp((t-.24)/.34));
  if(!open)return;
  var r=(a.big?28:23)*open;
  place(g,b.x,b.y+1,-.29*a.s,1);
  g.scale(1,1-.77*ramp((t-.24)/.25));
  g.beginPath();g.arc(0,0,r,0,pi*2);
  g.fillStyle='#060312';g.fill();
  g.strokeStyle=purple;g.lineWidth=3.7*open;g.stroke();
  for(var i=0;i<2;i++){
    g.rotate(pi);
    g.beginPath();g.arc(0,0,r+.52*open,.16+t,2.84+t);
    g.strokeStyle=i?mist:a.big?sky:violet;g.lineWidth=1.8*open;g.stroke();
    stroke(g,-r*.75,r*.49,r*.61,r*.58,r*.56,open*3,indigo,purple);
  }
  g.restore();
}
// 10씩 빠질 때마다 금빛 조각이 하나씩 떨어진다. 마지막 조각은 남은 양만큼 짧다.
function chips(g,b,t,s,still){
  var f=sat(t/.64);
  for(var i=0;i*10<b.drain&&i<5;i++){
    var u=(i-(Math.ceil(b.drain/10)-1)*.5),z=sat(b.drain/10-i);
    place(g,b.x+u*(4+10*f)*s,b.y+12+f*f*(29+5*(i%2)),s*(.22+u*f*1.4),1-f*f);
    if(still)g.scale(1,.78);
    poly(g,ink,[-2,-4*z,2,-4*z,2,3,-2,3]);
    poly(g,gold,[-1,-3*z,1,-3*z,1,2,-1,2]);
    if(!still)poly(g,white,[-1,-3*z,0,-4-11*f,1,-3*z,-1,0]);
    g.restore();
  }
}
function shard(g,x,y,r,z,c,h){
  place(g,x,y,r,z);
  poly(g,ink,[-7,-2,4,-4,10,0,-2,4]);
  poly(g,c,[-6,-2,4,-3,8,0,-2,3]);
  poly(g,h,[-6,-2,4,-3,0,0,-2,3]);
  poly(g,white,[-6,-2,4,-3,0,-1]);
  g.restore();
}
function crack(g,a,b,t,small,still){
  var flash=1-ramp((t-.04)/.15),lift=out(t/.34),fade=1-ramp((t-.24)/.49);
  var big=a.big,s=a.s;
  if(!fade)return;
  if(!still&&b.hit){
    var n=small?6:10;
    for(var i=0;i<n;i++){
      var r=i*2*pi/n+.42,d=(12+lift*(i%2?19:35))*(big?1.19:1);
      var dx=cos(r)*d,dy=sin(r)*d*.67-11*lift+t*t*44;
      var col=i%2?blue:red,h=i%2?sky:pink;
      if(!small&&flash)stroke(g,b.x+dx*.29,b.y+dy*.29,b.x+dx*1.27,b.y+dy*1.27,7*s,5*flash,col,h);
      shard(g,b.x+dx,b.y+dy,r+s*t*4,fade*(i%2?.67:.97),big?purple:col,big?ice:h);
    }
    if(flash){
      place(g,b.x,b.y,Math.atan2(b.y-a.y,b.x-a.x),1);
      g.globalAlpha*=flash;
      var wide=(big?1.36:1)*(.73+.4*lift);
      g.scale(wide,wide);
      stroke(g,-63,0,44,0,5,12,purple,violet);
      stroke(g,-55,-2,55,0,-4,7,mist,white);
      star(g,0,0,t*3,flash*2.8,a.power>1?white:big?sky:violet);
      g.restore();
    }
  }else if(still&&b.hit)star(g,b.x,b.y,-.21,1.39,big?sky:violet);
  if(b.block&&t<.31)stroke(g,b.x-8*s,b.y-14,b.x-8*s,b.y+14,13*s,8*(1-t/.31),sky,white);
  if(b.drain)chips(g,b,t,s,still);
}
// 연쇄가 없는 적 쪽으로 미리 그리지 않는다. 첫 갈래와 다음 갈래에 차례로 빛이 흐른다.
function arcs(g,a,b,t,v){
  var fade=1-ramp((t-.26)/.31);
  if(!fade)return;
  for(var i=0;i<b.links.length;i++){
    var l=b.links[i],p=l.from,q=l.to;
    if(v.vu[p.id]&&v.vu[p.id].u.veil||v.vu[q.id]&&v.vu[q.id].u.veil)continue;
    var dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),f=ramp((t-.1*i)/.19);
    place(g,p.x,p.y-2,Math.atan2(dy,dx),1);
    var k=(i?1:-1)*a.s*8,col=i?violet:sky;
    stroke(g,0,0,d,0,k,8*fade,night,indigo);
    stroke(g,0,0,d,0,k,5*fade,col,white);
    stroke(g,0,0,d,0,k,2*fade,white,white);
    if(!v.calmN&&f>0&&f<1)star(g,d*f,2*k*(1-f)*f,.21,.68,col);
    g.restore();
    if(l.hit)star(g,q.x,q.y-2,.22,fade*(.68+.45*sin(pi*f)),col);
    if(l.block)stroke(g,q.x-7*a.s,q.y-11,q.x-7*a.s,q.y+7,11*a.s,6*fade,sky,white);
  }
}
X.kind('wi_h_merlin',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end,u=v.vu[a.target],still=v.calmN,small=M.compactCast(v);
  if(!M.visibleCaster(v,a)||u&&(u.u.veil||!b&&(u.gone||u.u.dead)))return;
  var t=still?.45:sat((v.gclk-a.at)/a.duration),age=b?v.gclk-b.at:0;
  if(b&&(b.x===undefined||age>=(still?.35:.76)))return;
  var x=b?b.x:u?u.x*16+8:a.tx,y=b?b.y:u?u.y*16+6:a.ty;
  if(p.L===0){
    if(still)return;
    if(a.big)vault(g,a,x,y,t,age,small);
    if(b&&b.hit){breach(g,a,b,age,small);hollow(g,a,b,age);}
    return;
  }
  if(!b){
    merge(g,a,x,y,t,small,still);
    return;
  }
  if(still)age=0;
  crack(g,a,b,age,small,still);
  arcs(g,a,b,age,v);
}});
// 각성하면 깨진 하늘이 네 모서리부터 차례로 접힌다.
M.solo.merlin={floor:1,delay:.11,span:.83,
  scene:function(g,p){
    var a=p.iris,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.gone||w.u.veil||a.end)return;
    var h=p.h,u=1-ramp((h-.37)/.29);
    if(!u)return;
    for(var i=-1;i<=1;i+=2){
      var y=p.y-17+i*(23-11*h);
      stroke(g,p.x-23*a.s,y,p.x+18*a.s,p.y-20,i*(9+22*h),3*u,i>0?red:blue,i>0?pink:sky);
    }
  },
  draw:function(g,p,t,v){
    var a=p.iris,b=a&&a.end;
    if(!b||!b.hit||!M.visibleCaster(v,a)||M.compactCast(v)||v.vu[b.id]&&v.vu[b.id].u.veil)return;
    var h=1-ramp((t-.13)/.87);
    for(var i=0;i<4;i++){
      var sx=i%2?1:-1,sy=i<2?-1:1;
      place(g,b.x+sx*h*47,b.y+sy*h*19,-sx*sy*t*.56,h);
      g.scale(sx,sy);
      poly(g,ink,[-28,11,-8,2,0,-13,9,-8,14,13,-9,8]);
      poly(g,indigo,[-28,11,3,1,9,-8,14,13,-9,8]);
      poly(g,i%2?sky:violet,[-28,11,8,0,0,-13,9,-8,14,13,7,3]);
      star(g,-5,3,0,.38,white);
      g.restore();
    }
  }
};
})(DS);
