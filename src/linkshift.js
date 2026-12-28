// 시곗바늘처럼 도는 쇠사슬. 마지막에 풀린 고리가 손목으로 돌아와 공격을 올린 동안만 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#150e25',ruby='#b90e3b',red='#ff3046',sun='#ffad34',gold='#ffe185',white='#fff9df',blue='#4a5e9e',ice='#bcf3ff';
function read(c,ev,i){
  var a=c.links,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,ev,i,'atk',dress);
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
  }
  a.blows.push(b);
  if(!e.last){
    if(b.hits.length&&a.blows.length%2)c.sfx('guard');
    if(a.big&&a.blows.length===2)c.sfx('fallWhistle');
    return;
  }
  a.end=b.at;
  if(!b.hits.length)return;
  var big=a.big;
  c.boom('slam').shake(big?.45:.3).stop(big?.09:.06).light(c.cx,c.cy,44,red,.85,.5);
  if(!v.calmN){
    c.flash(gold,big?.09:.06);
    if(big)c.wash(ruby,.1,.7);
    c.fx('crack',{x:c.cx,y:c.cy+.3,r:big?46:34,n:big?11:8,c:ruby,dur:1.8});
    if(!M.compact(v))for(var j=0;j<Math.min(6,b.hits.length);j++){
      var z=b.hits[j];c.burst((z.x-8)/16,(z.y-8)/16,[red,white,big?sun:ice],4,{spd:86,up:40,grav:180,life:.52,size:2});
    }
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('faust',big),{tier:big?5:4,guest:'faust',own:1,
    motion:big?'세 갈래 사슬로 적을 따라가며 여섯 번 치기':'시곗바늘처럼 사슬을 돌려 두 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.84:1.38).castPose(red).sfx('curse');
      var a=M.bindCast(c,'links',read,{big:big,x:c.cx*16+8,y:c.cy*16+8,times:M.beatTimes(c.S),blows:[],dur:c.e.dur});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('linkDial',{a:a,dur:a.dur+.96});
        c.fx('linkFall',{a:a,dur:a.dur+.84});
      }
    },cancel:M.cancelCast
  });
});
// 넓은 고리와 옆으로 선 고리를 번갈아 꿴다. 힘껏 당길 때는 늘어진 부분도 곧게 펴진다.
function chain(g,x,y,u,v,h,r,big){
  var dx=u-x,dy=v-y,d=Math.hypot(dx,dy);
  if(d<.1)return;
  var u0=x,v0=y,n=Math.min(21,1+2*Math.floor((d+Math.abs(h))/(9.6*r)));
  g.save();g.lineCap='round';g.beginPath();
  for(var i=1;i<=n;i++){
    var f=i/n,b=x+dx*f,c=y+dy*f+4*h*f*(1-f);
    var q=Math.atan2(c-v0,b-u0),l=Math.hypot(c-v0,b-u0)*.68;
    var m=(u0+b)*.5,k=(v0+c)*.5;
    if(i%2){g.moveTo(m+l*cos(q),k+l*sin(q));g.ellipse(m,k,l,1.65*r,q,0,tau);}
    else {g.moveTo(u0,v0);g.lineTo(b,c);}
    u0=b;v0=c;
  }
  g.strokeStyle=ink;g.lineWidth=r*2.15;g.stroke();
  g.strokeStyle=big?sun:ice;g.lineWidth=r*1.08;g.stroke();g.restore();
}
// 바깥 가시와 안쪽 축이 따로 돈다. 각성한 추는 붉은 돌을 지키는 세 날이 길게 펼쳐진다.
function weight(g,x,y,q,r,big){
  place(g,x,y,q,r);
  var c=big?gold:ice;
  for(var i=0;i<6;i++){
    var d=i===0?(big?24:20):big&&i%2===0?16:12;
    poly(g,ink,[3,-4,d,0,3,4]);
    poly(g,big?sun:blue,[4,-2,d-2,0,4,2]);
    poly(g,white,[4,-2,d-2,0,4,0]);g.rotate(pi/3);
  }
  oval(g,0,0,8,8,ink);oval(g,0,0,6.6,6.6,c);oval(g,0,0,5.3,5.3,ruby);
  poly(g,red,[-4,0,0,-5,4,0,0,4]);poly(g,white,[-4,0,0,-5,1,-2,-1,1]);
  g.restore();
}
// 몸집과 옷소매의 위치를 따라 손목에 쇠판을 채운다. 평타에는 양쪽 추가 겨눈 쪽으로 모인다.
function dress(g,a,w,v,front,name,pose,step){
  var q=M.wrist(a,name,pose),still=v.calmN,t=still?0:v.gclk-a.end,l=!still&&w.lunge;
  var stepOn=!still&&step,kick=l?sin(pi*l.t):0,bob=stepOn?(step===1?1:-1):.35*sin(5*t);
  var wind=still?1:.28+.72*out(t/.19),s=w.u.face<0?-1:1;
  if(!front){
    if(!a.big)return;
    place(g,-2,-5,0,wind*q.z);
    var x=-6.8-bob-2*kick,y=-2.4+2*bob-3*kick;
    chain(g,0,0,x,y,2.5-kick,.39,true);
    weight(g,x,y,-bob+.7*kick,.28,true);g.restore();
    return;
  }
  place(g,q.x,q.y,0,q.z*wind);
  var angle=.48+.21*bob-(stepOn?1.14:0);
  if(l)angle+=(Math.atan2(l.dy,l.dx*s)-angle)*kick-.86*sin(l.t*tau);
  var d=6.5+6.8*kick+(stepOn?1:0),dx=d*cos(angle),dy=d*sin(angle);
  if(kick&&!M.compact(v))stroke(g,dx,dy,dy,-dx,-10,3.2*kick,ruby,a.big?sun:ice);
  chain(g,0,0,dx,dy,(1-kick)*(stepOn?1:1.85),.39,a.big);
  weight(g,dx,dy,angle+kick*2,(a.big?.31:.28)+.09*kick,a.big);
  g.rotate(q.angle-.38);
  poly(g,ink,[-2.6,-2.2,2,-1.9,3,0,2,2,-2.6,2.2,-1.8,0]);
  poly(g,a.big?sun:ice,[-2,-1.7,1.6,-1.4,2.5,0,1.6,1.5,-2,1.7,-1,0]);
  poly(g,ruby,[-1,0,.5,-1.4,2,0,.5,1.4]);oval(g,0,-.3,.48,.48,white);
  g.restore();
}
function caster(a,v){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w;
}
// 여진은 처음 정한 자리에 남는다. 각성은 처음 걸린 이들만 따라가며 쓰러지거나 숨은 적을 놓는다.
function focus(a,v){
  if(!a.big||!a.blows.length)return a;
  var list=a.blows[a.blows.length-1].hits,x=0,y=0,n=0;
  for(var i=0;i<list.length;i++){
    var w=v.vu[list[i].id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    x+=w.x*16+8;y+=w.y*16+8;n++;
  }
  return n?{x:x/n,y:y/n}:a;
}
X.kind('linkDial',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?.44:v.gclk-a.at,z=focus(a,v);
  var age=a.end==null||still?0:v.gclk-a.end,h=out(t/.31),fall=ramp(age/.9);
  var r=(big?42:36)*(.28+.72*h)*(1+.25*out(age/.26));
  place(g,z.x,z.y+4,0,1);g.scale(1,.68);g.globalAlpha*=(1-fall)*.88;
  oval(g,0,0,r,r,'#2a092ba8');
  g.strokeStyle=big?red:ice;g.lineWidth=1.6;g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
  if(!small){
    g.strokeStyle=big?gold:white;g.lineWidth=.55;g.beginPath();g.arc(0,0,r-3,0,tau);g.stroke();
  }
  for(var i=0;i<12;i++){
    g.rotate(pi/6);
    poly(g,i%3?big?gold:ice:white,[r-7,0,r-1,-1,r+(i%3?1:5),0,r-1,1]);
  }
  g.rotate(tau*sat(t/a.dur)-pi/2);
  for(i=0;i<(big?3:1);i++){
    poly(g,ruby,[-8,0,3,-3,r-4,0,3,3]);poly(g,gold,[-8,0,3,-2,r-4,0]);g.rotate(tau/3);
  }
  if(age>0&&age<.56){
    var shock=out(age/.56);
    g.globalAlpha*=1-age/.56;
    g.lineWidth=4*(1-shock)+.65;g.strokeStyle=big?red:ice;
    g.beginPath();g.arc(0,0,8+shock*(big?54:43),0,tau);g.stroke();
  }
  g.restore();
}});
X.kind('linkFall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=caster(a,v);if(!w)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?.43:v.gclk-a.at;
  var z=focus(a,v),age=a.end==null||still?0:v.gclk-a.end,fade=ramp((age-.25)/.55);
  var rise=out(t/.42),fall=ramp((t-a.dur+.32)/.32),recoil=out(age/.28);
  var n=a.blows.length,b=n&&a.blows[n-1],s=w.u.face<0?-1:1;
  var x=w.x*16+8+4*s,y=w.y*16+3,reach=out(t/.25);
  // 예전 눈빛은 한 겹만, 시전이 끊어지면 시계와 함께 거둔다.
  if(!small&&t<a.dur){
    g.save();X.KINDS.kura_eyes.draw(g,{r:big?16:12.5},t/a.dur,time,v,w.x*16+8,w.y*16-(big?44:38));g.restore();
  }
  g.save();g.globalAlpha*=1-fade;
  // 양옆부터 추를 감아 올린 뒤 같은 박자에 꽂는다. 끝이 숫자와 막대를 가리지 않게 바깥에서 내린다.
  for(var j=big?-1:0;j<=(big?1:0);j++){
    var dx=j*((13+3*sin(t*7))*(1-fall)+32+10*recoil);
    var dy=-(j?27+10*sin(t*6+j):47)*rise*(1-fall)+fall*(j?9:4)-9*recoil;
    if(!big){dx=-40*cos(t*5.65)*(1-fall)+32*recoil;dy+=26*(1-sin(t*5.65))*(1-fall);}
    var tx=x+(z.x+dx-x)*reach,ty=y+(z.y+dy-y)*reach;
    var k=small?.7:1;
    if(t<a.dur-.06)chain(g,x,y,tx,ty,(j<0?-13:j>0?26:-17)*(1-fall),k,big);
    if(!still&&t>a.dur-.52){
      var lift=out((t-a.dur+.52)/.29),height=lift*(74+32*fall);
      chain(g,tx,ty,tx+j*height*.42,ty-height,0,k*1.52,big);
      if(!small)stroke(g,tx,ty,tx+j*height*.42,ty-height,10,6*(1-recoil),ruby,gold);
    }
    weight(g,tx,ty,(big?1.57+.34*j:1.57)+(pi+sin(6*t))*(1-fall)+recoil,k*(.56+.39*rise+.42*fall-.24*recoil),big);
  }
  g.restore();
  if(!b||still)return;
  var u=(v.gclk-b.at)/.23;if(u>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var hit=b.hits[i];
    place(g,hit.x,hit.y+1,(n%2?1:-1)*.72,small?.7:1);g.globalAlpha*=1-u;
    stroke(g,-10-u*6,0,10+u*6,0,0,4,ruby,big?gold:ice);
    B.spark(g,1,0,4,white,1);g.restore();
  }
}});
M.solo.faust={floor:0,delay:.22,span:.87,
  scene:function(g,p){
    var a=p.links;if(!a||a.cut||a.end!=null)return;
    for(var i=0;i<(p.aw?3:1);i++){
      var q=p.t*4+i*tau/3;
      weight(g,p.x+cos(q)*11,p.y-5+sin(q)*7,q,.29,p.aw);
    }
  },
  draw:function(g,p,t,v){
    var a=p.links,w=a&&caster(a,v);if(!w||a.end==null||!w.attire||w.attire.a!==a||!M.worn(v,w))return;
    var b=a.blows[a.blows.length-1],n=Math.min(b.hits.length,M.compact(v)?2:5);
    for(var i=0;i<n;i++){
      var hit=b.hits[i],u=ramp((t-.047*i)*1.25),x=hit.x+(p.x-hit.x)*u,y=hit.y+(p.y-hit.y)*u;
      var bend=sin(pi*u)*(12+4*i)*(i%2?1:-1);
      place(g,x,y+bend,i+u*tau,.68-.49*u);
      chain(g,-6,0,6,0,0,1.76,true);B.spark(g,4,-2,3.2,white,1);g.restore();
    }
  }
};
})(DS);
