// 굳은 물. 첫 낙하에 모인 물이 다음 박자마다 옆으로 갈라지고, 끝에 솟은 파도가 뒤집힌다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#112044',deep='#103d73',blue='#126baf',sea='#1398bd',reef='#22c6bc',surf='#76edeb',foam='#ebfffa';
function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],r={at:v.gclk,hits:[]};
  a.beats.push(r);
  if(e.last)a.end=r.at;
  while(++i<ev.length){
    var h=ev[i];
    if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type!=='reflect')r.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+13});
    if(!e.last||h.t!=='status'||w.u.dead||(h.s!=='wet'&&h.s!=='slow'))continue;
    var sign=w.u.st[h.s];
    if(!sign||sign.t<=0||c.ally&&sign.by!==a.id)continue;
    M.clasp(c,w,'st',h.s,h.s==='wet'?wake:ice);
  }
  if(!r.hits.length)return;
  if(e.last)c.boom('iceBreak').shake(a.big?.32:.2).stop(a.big?.068:.043);
  else if(a.beats.length===1)c.boom('water').shake(.18).stop(.028);
  else if(!a.big||a.beats.length===4)c.sfx('iceShot');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mera',big),{tier:big?5:4,guest:'mera',own:1,
    motion:big?'일곱 물창을 쏘고 파도를 방패처럼 접기':'굳은 물을 떨어뜨려 세 번 깨뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(surf).dim(c.e.dur+.1).sfx('water');
      var v=c.V,q=v.sim.sq.find(function(z){return z.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var a=M.bindCast(c,'tide',read,{big:big,x:x*16+8,y:y*16+13,ox:c.ux*16+8,oy:c.uy*16+8,
        s:x<c.ux?-1:1,beats:[],fall:c.e.fall,times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('tidalBasin',{a:a,dur:c.e.dur+.69});
        c.fx('tidalGlass',{a:a,dur:c.e.dur+.53});
      }
    },cancel:M.cancelCast
  });
});
// 표면의 밝은 면은 왼쪽 위를 향하고 아래쪽에는 해저의 남색을 남긴다.
function drop(g,x,y,k){
  oval(g,x,y,k*.83,k,deep);
  oval(g,x,y-k*.12,k*.7,k*.76,reef);
  oval(g,x-k*.27,y-k*.4,k*.37,k*.34,foam);
}
function block(g,x,y,z,r){
  place(g,x,y,r,z);
  poly(g,ink,[-12,-8,-3,-15,8,-12,14,-3,9,8,2,13,-10,8]);
  poly(g,blue,[-11,-7,-3,-14,8,-11,13,-3,8,7,2,12,-9,7]);
  poly(g,surf,[-11,-7,-3,-14,8,-11,3,-4]);
  poly(g,reef,[-11,-7,3,-4,2,10,-8,6]);
  poly(g,deep,[3,-4,12,-3,8,6,2,11]);
  poly(g,sea,[3,-4,8,-10,11,-4,5,1]);
  poly(g,foam,[-11,-7,-3,-14,6,-11,-3,-12,-7,-7,0,-5,-9,-5,-9,3]);
  poly(g,surf,[-8,5,2,9,11,-1,8,6,2,11]);
  poly(g,blue,[-6,0,-2,-2,1,-1,2,4,-4,4,-1,2]);
  poly(g,foam,[-6,0,-3,-2,3,-4,6,-3,3,-2,-1,3,-1,0]);
  g.restore();
}
function dart(g,x,y,r,k,small){
  place(g,x,y,r,k);
  poly(g,ink,[0,1,-6,-16,-3,-23,-5,-33,0,-30,5,-36,3,-24,6,-17]);
  poly(g,blue,[0,0,-5,-16,-2,-23,-4,-31,1,-28,4,-33,2,-23,5,-17]);
  poly(g,surf,[0,-1,-5,-16,-2,-23,-3,-29,0,-25,2,-19]);
  poly(g,reef,[0,-2,0,-17,4,-17]);
  poly(g,deep,[0,-5,2,-18,0,-24,4,-18]);
  poly(g,foam,[0,0,-5,-16,-1,-23,-3,-15,-1,-16,0,-21]);
  if(!small)poly(g,surf,[-4,-12,0,-18,4,-14,0,-15]);
  g.restore();
}
// 수면 아래 그리는 벽은 병사와 체력 숫자 뒤에 두고, 두 끝만 앞으로 말린다.
function curl(g,x,y,side,k,small){
  if(k<.01)return;
  g.save();g.translate(x,y);g.scale(side*(.83+.17*k),k);
  poly(g,deep,[0,3,18,-3,28,-12,31,-25,28,-36,22,-38,13,-32,16,-40,23,-44,32,-42,41,-33,45,-22,44,-10,38,-2,26,3,14,5]);
  poly(g,blue,[4,3,24,-3,34,-17,30,-34,23,-40,33,-40,40,-32,43,-21,40,-10,34,-3,24,2]);
  poly(g,sea,[8,2,23,-5,30,-16,31,-27,26,-36,34,-32,37,-21,34,-10,28,-4]);
  poly(g,reef,[28,-16,30,-27,25,-36,15,-34,19,-41,32,-40,39,-33,42,-24,35,-30,38,-17,33,-25,33,-17,27,-10]);
  poly(g,surf,[12,-30,15,-40,22,-45,32,-43,39,-37,43,-29,37,-34,40,-28,32,-35,26,-38,20,-37]);
  poly(g,foam,[10,-31,13,-39,19,-44,24,-46,34,-43,41,-35,32,-40,33,-36,27,-40,20,-39,21,-36,16,-37]);
  stroke(g,3,3,29,-18,10,2.3,reef,foam);
  if(!small){
    stroke(g,19,5,43,-18,11,3.1,sea,surf);
    stroke(g,31,-4,36,-28,8,1.1,blue,foam);
    drop(g,9,-37,1.7);drop(g,15,-46,2.2);drop(g,37,-44,1.6);
  }
  g.restore();
}
function froth(g,x,y,k,r,small){
  var n=small?6:12;
  for(var i=0;i<n;i++){
    var q=2*pi*i/n+.28,dx=r*cos(q),dy=r*.45*sin(q);
    var high=4+(i*7)%13,px=x+dx*(.47+.59*k),py=y+dy*(.47+.59*k)-high*4*k*(1-k);
    stroke(g,px-dx*.25,py+(1-2*k)*high*.8,px,py,dx*.055,2.2,sea,foam);
    drop(g,px,py,1.2+(i%3)*.45);
  }
}
X.kind('tidalBasin',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,n=a.beats.length,still=v.calmN,small=M.compact(v),last=a.beats[n-1];
  var elapsed=last?v.gclk-last.at:0,d=a.end==null?0:v.gclk-a.end;
  var k=still?.75:out(t/.48),x=a.x,y=a.y;
  var r=n?31+(still?6:9*out(elapsed/.31)):4+17*k;
  g.save();g.globalAlpha*=1-ramp(d/.67);
  g.save();g.globalAlpha*=n?.6:.36;
  oval(g,x,y,r+3,r*.5,ink);oval(g,x,y,r+1,r*.46,blue);
  oval(g,x,y-1,r-2,r*.4,reef);oval(g,x,y,r*.77,r*.34,deep);g.restore();
  if(n){
    var h=still?.64:out(elapsed/.4),b=a.big?(n<4?.55:n<7?.83:1):.47;
    for(var i=-1;i<=1;i+=2){
      if(a.big)curl(g,x,y,i,b*(still?1:.67+.33*h)*(1-ramp(d/.49)),small);
      stroke(g,x+i*r,y,x-i*2,y+6,10,3,sea,surf);
      if(!small)stroke(g,x-i*r,y+2,x+2*i,y-8,-12,2.5,reef,foam);
    }
  }
  g.restore();
}});
// 차갑게 굳은 물은 걸음에 맞춰 갈라지고 젖은 자국은 그보다 오래 남는다.
function ice(g,a,w,v,front,name,pose,step){
  var r=step&&!v.calmN?6:4;
  for(var i=-1;i<=1;i+=2){
    place(g,i*r,-1,i*.3,.85);
    poly(g,deep,[-3,0,-2,-6,1,-8,3,-1,0,1]);
    poly(g,surf,[-2,0,-1,-6,1,-7,2,-2]);
    poly(g,foam,[-2,0,-1,-6,1,-7,0,-3]);
    g.restore();
  }
}
function wake(g,a,w,v,front,name,pose,step){
  var hit=v.calmN?0:w.hit?sin(pi*sat(w.hit.t)):0;
  var k=v.calmN?.56:((v.gclk-a.end)*1.7+(w.u.x+w.u.y)*.31)%1;
  oval(g,0,.1,6+hit,1.35,deep);
  stroke(g,-6,-1,7,0,3.8,2.2,reef,foam);
  drop(g,6+2*hit,-9+7*k*k-3*hit,1.7);
  if(!M.compact(v)&&(step||w.skid||hit))drop(g,-7-2*hit,-3-(step||0)-5*hit,1.3);
}
// 첫 물줄기가 땅에서 솟아 낙하지점으로 휜다. 한 프레임에 여러 타가 와도 지나간 창은 다시 내리지 않는다.
var lanes=[-2,1,0,2,-1,.5,0];
X.kind('tidalGlass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,n=a.beats.length,head=a.times[0]+a.fall;
  var x=a.x,y=a.y,i,k,r,q;
  if(!n){
    k=still?.76:sat(t/head);
    var reach=ramp(k*1.6),px=a.ox+(x-a.ox)*reach,py=a.oy+(y-a.oy)*reach-43*out(k*1.8);
    g.save();g.globalAlpha*=1-ramp((k-.56)/.42);
    stroke(g,a.ox,a.oy,px,py,-22*a.s,6*reach,blue,surf);
    if(!small)stroke(g,a.ox-5*a.s,a.oy+6,px,py,12*a.s,4*reach,reef,foam);
    drop(g,px,py,2+4*reach);g.restore();
  }
  for(i=0;i<a.times.length;i++){
    var when=a.fall+a.times[i],impact=a.beats[i],age=impact?v.gclk-impact.at:0;
    if(age>.22)continue;
    var h=a.big?.32:.43;
    if(!impact&&t<when-h&&!still)continue;
    var tx=x+(a.big?lanes[i]*11:i===1?15:i===2?-14:0)*a.s,ty=y+(i%3-1)*6;
    var lean=a.big?(.62*lanes[i]-.12)*.57:i===1?.35:i===2?-.33:0;
    q=impact?1:still?.77:ramp((t-when+h)/h);
    if(still&&i!==Math.min(n,a.times.length-1))continue;
    var z=a.big?(i===6?1.34:1):(i?.7:1.12);
    var dx=sin(lean)*48,dy=cos(lean)*48;
    var xx=tx+dx*(1-q),yy=ty-dy*(1-q);
    g.save();g.globalAlpha*=sat(q*4)*(1-ramp(age/.22));
    if(!small&&q<1)stroke(g,tx+dx,ty-dy,xx,yy,4,4,blue,surf);
    if(a.big)dart(g,xx,yy,lean,z*(1-ramp(age/.22)),small);
    else block(g,xx,yy-6,z*(1-ramp(age/.22)),lean+(1-q)*1.5);
    g.restore();
  }
  if(!n)return;
  var b=a.beats[n-1],d=v.gclk-b.at;
  if(d>.48)return;
  k=still?.25:sat(d/.46);
  g.save();g.globalAlpha*=1-ramp(k);
  if(!small||a.end!=null)froth(g,x,y,k,a.big?40:31,small);
  for(i=0;i<b.hits.length;i++){
    var o=b.hits[i];
    r=out(k*1.45);
    place(g,o.x,o.y-1,0,1);
    for(var j=-1;j<=1;j+=2){
      stroke(g,0,1,j*(4+6*r),-9+6*r,5*j,2.6,blue,foam);
      if(!small)drop(g,j*(5+7*r),-3-10*sin(pi*k),1.5);
    }
    g.restore();
  }
  g.restore();
}});
M.solo.mera={floor:1,delay:.055,span:.84,
  scene:function(g,p){
    var a=p.tide;
    if(!a||a.cut||a.beats.length)return;
    drop(g,a.ox+a.s*4,a.oy-2,2.2);
  },
  draw:function(g,p,t,v){
    var a=p.tide;if(!a||a.cut||a.end==null)return;
    // 방패의 두 끝이 바닷가의 물거품처럼 바깥으로 부서진다.
    var k=out(t),x=a.x,y=a.y;
    for(var i=-1;i<=1;i+=2){
      stroke(g,x+i*42,y-17*(1-k),x+i*(20-18*k),y+5+11*k,-i*(24-12*k),4*(1-t),sea,surf);
      for(var j=0;j<4;j++){
        var d=sat(t*1.3-j*.09);
        drop(g,x+i*(30-6*j+24*d),y-6+(j%2)*5-(13+j*6)*4*d*(1-d),2.6*(1-.72*d));
      }
    }
  }
};
})(DS);
