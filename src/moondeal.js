// 매화와 솔잎을 새긴 패가 번갈아 날아간다. 마지막 한 장은 뒤집히면서 그림 속의 달이 빠져나온다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#141126',night='#242345',blue='#3347ac',sky='#6fbfff',jade='#237163',mint='#89dbac';
var wine='#6b102f',ruby='#bc1435',red='#fc323c',peach='#ff8671',pink='#ffb9a5';
var brass='#b47430',gold='#ffc439',honey='#fff28f',paper='#ffebbd',white='#fffef2';
function read(c,ev,i){
  var a=c.moondeal,v=c.V,e=ev[i],b={at:v.gclk,hits:[],guards:[]},seen=Object.create(null);
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    // 밀리지 않은 적과 막아낸 적도 방어가 깎일 수 있다. 같은 묶음 뒤에 새로 걸린 가호는 거른다.
    if(e.last&&a.big&&h.t==='buff'&&h.s==='def'&&!seen[h.id]&&!w.u.dead){
      seen[h.id]=true;M.claspLoss(c,w,ev,i,shard);
      if(w.splinter&&w.splinter.a===a)a.marked.push(h.id);
    }
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.series===c.qid)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.guards.push({id:h.id,x:x,y:y});
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.skids.push({id:h.id,x:x,y:y,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){
    if(b.guards.length&&e.t==='beat')c.sfx('flip');
    return;
  }
  if(e.last){
    var p=b.hits[b.hits.length-1];
    c.boom(a.big?'boom':'slash').shake(a.big?.41:.28).stop(a.big?.079:.044);
    if(!v.calmN)c.light((p.x-8)/16,(p.y-8)/16,a.big?49:36,a.big?gold:red,.61,.36).flash(honey,a.big?.09:.052);
  }else if(e.t==='beat')c.boom('slash').shake(.115);
  else c.sfx(a.beats.length%2?'flip':'swoosh');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('goni',big),{guest:'goni',own:1,tier:big?5:4,
    motion:big?'마지막 패를 뒤집어 보름달 터뜨리기':'매화와 솔잎 패를 번갈아 날리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(gold).sfx('flip');
      var from=c.e.from||[c.ux,c.uy],x=from[0]*16+8,y=from[1]*16+8;
      var end=c.tiles[c.tiles.length-1]||from,dx=(end[0]-from[0])*16,dy=(end[1]-from[1])*16;
      var a=M.bindCast(c,'moondeal',read,{big:big,source:c.v,x:x,y:y,s:dx?Math.sign(dx):(c.u.face<0?-1:1),
        angle:Math.atan2(dy,dx),len:Math.hypot(dx,dy),tiles:c.tiles,span:c.e.dur,
        plan:M.beatTimes(c.S),beats:[],marked:[],skids:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('dealMoonRoad',{a:a,dur:a.span+1.04});
        c.fx('dealMoonFan',{a:a,dur:a.span+.89});
      }
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-10,0,-2,-2,0,-13,2,-2,10,0,2,2,0,13,-2,2]);
  poly(g,white,[-7,0,-1,-1,0,-9,1,-1,7,0,1,1,0,9,-1,1]);g.restore();
}
function plum(g,x,y,z,c){
  place(g,x,y,.31,z);
  for(var j=0;j<5;j++){g.rotate(2*pi/5);oval(g,0,-4,3.5,4.5,c);}
  oval(g,0,0,3,3,wine);oval(g,0,0,2,2,honey);g.restore();
}
// 그림패는 작게 날아다닐 때도 도안이 번지지 않게 앞뒤 네 가지를 한 번씩만 구워 둔다.
function print(g,k){
  box(g,-12,-18,24,36,ink);box(g,-11,-17,22,33,k?red:brass);
  box(g,-10,-16,20,31,k?paper:wine);
  if(!k){
    box(g,-9,-15,18,29,ruby);box(g,-8,-14,16,27,red);
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(j,j);
      poly(g,wine,[-8,-14,8,-14,8,-5,-2,-12,-8,-6]);
      poly(g,gold,[-8,-14,-2,-14,-8,-8]);box(g,4,-12,2,2,honey);g.restore();
    }
    oval(g,0,0,8,8,wine);plum(g,0,0,.81,gold);return;
  }
  if(k===1){
    poly(g,ink,[-10,11,-3,3,-5,-4,-10,-8,-4,-6,-2,1,3,-6,7,-15,6,-5,2,2,8,-1,10,0,1,6,-5,15,-10,15]);
    plum(g,-3,-8,.88,ruby);plum(g,5,-3,.68,red);
    plum(g,6,9,.47,red);oval(g,-7,2,1.5,1.5,peach);
  }else if(k===2){
    oval(g,2,-7,7,7,red);oval(g,2,-8,6,5,'#ff7144');
    poly(g,ink,[-10,7,-5,2,1,0,4,-4,5,-1,2,2,-6,8,0,4,8,2,10,2,10,5,4,6,-3,12,-4,15,-10,15]);
    for(var i=0;i<3;i++){
      place(g,i===1?4:-5,i===2?8:i===1?3:-1,i===1?.34:-.31,1);
      poly(g,jade,[-5,1,-5,-3,-2,-2,0,-6,2,-3,5,-4,6,0,3,2]);
      poly(g,mint,[-5,-2,-2,-1,0,-5,1,-2,4,-3,0,1]);g.restore();
    }
  }else{
    box(g,-10,-16,20,31,night);box(g,-10,-12,20,24,blue);
    oval(g,0,-5,9,9,gold);oval(g,0,-6,8.4,8.1,white);
    box(g,-10,-3,10,1.4,sky);box(g,3,-8,7,.9,paper);
    poly(g,ink,[-10,8,-4,3,4,1,10,3,10,15,-10,15]);
    poly(g,ruby,[-10,10,-4,5,1,4,-5,8,6,4,10,6,10,15,-10,15]);
    for(i=0;i<4;i++)stroke(g,-8+i*4,14,-4+4*i,5+i%2*4,-2,1.7,gold,honey);
    star(g,-6,-12,.1,.31,honey);
  }
  box(g,5,10,4,4,wine);box(g,6,11,2,2,gold);
}
var faces=[];
function card(g,x,y,r,z,k,turn){
  place(g,x,y,r,z);
  var scale=Math.max(.045,Math.abs(turn)),face=turn<0?0:k;
  if(scale<.35)box(g,-1.5,-17,3,35,gold);
  g.scale(scale,1);
  if(g.drawImage&&typeof document!=='undefined'){
    var cv=faces[face];
    if(!cv){
      cv=faces[face]=document.createElement('canvas');cv.width=72;cv.height=108;
      var ctx=cv.getContext('2d');ctx.translate(36,54);ctx.scale(3,3);print(ctx,face);
    }
    g.drawImage(cv,-12,-18,24,36);
  }else print(g,face);
  g.restore();
}
// 어깨의 쇠판에 끼인 달패. 걸으면 한쪽 귀부터 흔들리고 공격 때는 뒤집혀 등이 보인다.
function shard(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,l=!calm&&w.lunge,turn=l?sin(pi*sat(l.t)):0;
  var walk=calm?0:step===1?1:step===2?-1:0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4.4-1.6*turn,-5.3+.65*walk+hit,.24*walk-.46*turn,.91);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.15+1.3*hit),.35*walk*s,.17*hit*s,1);g.scale(s,1);
    poly(g,ink,[0,-4,4,-5,6,-1,4,3,0,4,.9,1,-.8,-1]);
    poly(g,night,[1,-3,3.8,-4,5,-1,3,2,.5,3,2,.5,.5,-1]);
    poly(g,sky,[1,-3,3.8,-4,5,-1,3,-2,.5,-1]);g.restore();
  }
  stroke(g,0,-2,-6-turn*5,2+walk,-2-3*turn,3,ruby,peach);
  card(g,-3-2*turn,-1+walk*.8,-.44-.27*walk+.96*turn,.26+hit*.055,3,cos(pi*turn));
  if(hit>.12)star(g,0,-2,0,.47*hit,honey);
  g.restore();
}
// 피해 숫자는 표적 머리 위로 오른다. 큰 패는 던지는 쪽 뒤에 두고, 위가 막히면 아래로 옮긴다.
function bench(v,a){
  var top=a.y-v.cam.y,W=v.W/v.k,H=v.H/v.k,below=top<58&&H>2*top;
  var z=Math.min(1,W/108,Math.max(.44,((below?H-top:top)-15)/60)),r=36*z;
  return {x:Math.max(v.cam.x+r,Math.min(v.cam.x+W-r,a.x-35*a.s)),y:a.y+(below?1:-1)*(15+26*z),z:z};
}
function fan(g,v,a,n,t,d){
  var seat=bench(v,a),still=v.calmN,small=M.compact(v),big=a.big;
  var q=still?1:out((t+.045)/.17),k=still?0:sin(pi*sat(d/.16));
  place(g,seat.x,seat.y,0,seat.z*q);g.scale(a.s,1);
  if(!big){
    for(var j=2;j>=0;j--){
      var i=(j===2?1:j===1?-1:0),start=i<0?0:i>0?2:4;
      if(n>=start+2)continue;
      var shot=n===start+1;
      place(g,0,13,i*(.64+.14*k),1);
      card(g,shot?3:0,-12-(shot?k*6:0),shot?.19:0,.87,shot?2:1,1);g.restore();
    }
  }else{
    var penult=a.plan[a.plan.length-2],u=still?1:sat((t-penult)/(a.span-penult));
    var open=still?1:ramp((u-.12)/.49),cock=sin(pi*open),fly=still?0:ramp((u-.78)/.22);
    for(var m=0;m<8;m++){
      if(n>m||small&&m%2&&m<7)continue;
      var side=m%2===0?-1:1;
      place(g,0,14,side*(1.18-m*.129+.08*k),1);
      card(g,0,-20,0,.69,0,-1);g.restore();
    }
    if(!small&&open>0){
      g.save();g.globalAlpha*=open*(1-fly)*.64;
      for(var j0=0;j0<12;j0++){
        g.rotate(pi/6);
        poly(g,j0%2?gold:white,[-2,-18,0,-25-(j0%2?3:7)*open,2,-18]);
      }
      g.restore();
    }
    var dx=(a.x-seat.x)*a.s/seat.z,dy=(a.y-seat.y-1)/seat.z;
    card(g,dx*fly+4*cock,dy*fly+1-cock*4,cock*.18-.67*fly,.89+.63*open-.77*fly,3,-cos(pi*open));
    if(!small&&open>.54&&fly<1)star(g,dx*fly-12+26*open,dy*fly-16,.3,1.1*(1-fly),gold);
  }
  g.restore();
}
// 패의 궤적은 미리 정한 여섯 칸까지. 빈 칸에도 패는 지나가지만 명중의 불꽃은 찍지 않는다.
function throwCard(g,a,n,t,small,still){
  var prev=n?a.plan[n-1]:0,gap=a.plan[n]-prev;
  var s=n%2?-1:1,final=a.big&&n===a.plan.length-1;
  var u=still?.6:final?ramp((t-prev-gap*.78)/(gap*.22)):sat((t-prev)/gap);
  if(final&&!u||!a.len)return;
  var q=still?u:Math.min(.98,u),x=7+(a.len-7)*q,y=s*(a.big?11:7)*sin(pi*q);
  var back=sat(q-.51),tx=5+(a.len-5)*back,ty=s*7*sin(pi*back);
  place(g,a.x,a.y-1,a.angle,1);
  stroke(g,tx,ty,x,y,5*s,final?11:6,a.big?gold:red,white);
  if(!small&&!still)stroke(g,tx,ty+5*s,x,y+3*s,s*5,2,a.big?sky:pink,white);
  if(!final)card(g,x,y,s*(q*4.3-.62),small?.51:.69,1+(n%2),still?1:cos(q*2*pi));
  g.restore();
}
function flashHits(g,v,a,b,d){
  var last=a.end===b,t=sat(d/(last?.39:.17));
  if(t>=1)return;
  var u=v.calmN?.42:t,q=out(u),small=M.compact(v);
  g.save();g.globalAlpha*=1-ramp((u-.41)/.59);
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],w=v.vu[z.id];if(!w||w.gone||w.u.veil)continue;
    var x=z.x,y=z.y;
    place(g,x,y,a.angle,1);
    if(last&&!small){
      for(var s=-1;s<=1;s+=2)stroke(g,-6*s*q,0,13*s*q,-s*(11+7*q),s*4,4.5,red,white);
    }
    star(g,2,-3,.32-.64*(i%2),last?1.21-.44*q:.73-.24*q,a.big?gold:peach);
    g.restore();
  }
  for(i=0;i<b.guards.length;i++){
    z=b.guards[i];w=v.vu[z.id];if(!w||w.gone||w.u.veil)continue;
    stroke(g,z.x-7,z.y+4,z.x-5,z.y-8,-7,4,sky,white);
  }
  g.restore();
}
// 그림 속 달을 위로 빼내고, 아래에는 억새와 붉은 언덕이 그대로 남는다.
function moon(g,x,y,z,u,small){
  place(g,x,y,0,z);
  if(!small){
    g.save();g.globalAlpha*=.43;oval(g,0,0,29,29,gold);g.restore();
    for(var j=0;j<12;j++){
      place(g,0,0,j*pi/6+u*.61,1);
      poly(g,j%2?red:gold,[-2,-23,0,-29-6*(j%2),2,-23]);g.restore();
    }
  }
  oval(g,0,0,24,24,ink);oval(g,0,0,22.5,22.5,gold);oval(g,0,-1,21,21,honey);
  oval(g,-1,-3,18.6,18.6,white);
  g.beginPath();g.arc(0,0,22,0,2*pi);g.clip();
  box(g,-23,-7,16,1,sky);box(g,-21,-5,21,1.7,paper);box(g,6,0,17,2,gold);
  poly(g,night,[-23,18,-17,13,-9,9,2,5,15,4,23,6,23,23,-23,23]);
  poly(g,ruby,[-23,21,-12,13,1,9,16,6,23,7,23,23,-23,23]);
  if(!small)for(var i=0;i<6;i++){
    var k=-14+i*5,h=7+i%3*2;
    stroke(g,k,24,k+5,h,-3,1.7,ink,paper);
    stroke(g,k+4,h+2,k+11,h-4,-3,2,gold,white);
  }
  g.restore();
}
function finale(g,v,a,b,d,small){
  if(!b.hits.length)return;
  var still=v.calmN,u=still?.35:sat(d/.78),q=out(u*2.8),f=1-ramp((u-.62)/.38);
  if(!f)return;
  g.save();g.globalAlpha*=f;
  if(a.big){
    var r=bench(v,a);
    moon(g,r.x,r.y+14*(1-q),r.z*(.62+.33*q),u,small);
    if(!small){
      for(var j=-1;j<=1;j+=2){
        star(g,r.x+17*j,r.y-12*j,.67*u,1.01*(1-u),gold);
        stroke(g,r.x+13*j,r.y+14*j,r.x+39*j,r.y+21*j,9*j,6*(1-u),red,gold);
      }
    }
  }
  if(!small)for(var i=0;i<(a.big?9:6);i++){
    var h=b.hits[i%b.hits.length],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var s=i%2?1:-1,t=sat((u-.022*i)*1.24),k=out(t),dx=(i%3-1)*19*k,dy=(16+7*(i%3))*k*s+21*t*t;
    place(g,h.x,h.y,a.angle,1);
    stroke(g,dx*.45,dy*.52,dx,dy,6*s,3*(1-t),red,honey);
    card(g,dx,dy,s*(.67+t*4),(.27+.16*k)*(1-.53*t),1+(i%3),cos(t*pi*2));g.restore();
  }
  g.restore();
}
X.kind('dealMoonFan',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var n=a.beats.length,t=v.gclk-a.at,b=a.beats[n-1],d=b?v.gclk-b.at:0,small=M.compact(v);
  if(!a.end&&M.visibleCaster(v,a)){
    if(v.onScreen((a.x-8)/16,(a.y-8)/16))fan(g,v,a,n,t,d);
    throwCard(g,a,n,t,small,v.calmN);
  }else if(a.end)finale(g,v,a,b,d,small);
  if(b)flashHits(g,v,a,b,d);
}});
// 명중한 자리에서만 금빛 실금이 번진다. 마지막에 밀린 거리만큼 미끄러진 두 줄을 남긴다.
X.kind('dealMoonRoad',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,n=a.beats.length,b=a.beats[n-1];
  if(a.cut||v.sim.result||!b)return;
  var d=v.gclk-b.at,still=v.calmN,u=still?.16:d,small=M.compact(v);
  if(a.end&&d>.86)return;
  g.save();g.globalAlpha*=a.end?1-ramp((u-.36)/.48):.72;
  if(b.hits.length){
    place(g,a.x,a.y+5,a.angle,1);
    var width=a.end?16-11*ramp(u/.45):6;
    stroke(g,4,0,a.len,0,0,width+4,ink,wine);
    stroke(g,6,0,a.len,0,0,width,ruby,a.big?gold:pink);
    stroke(g,7,0,a.len,0,0,2,honey,white);
    if(!small)for(var i=0;i<a.tiles.length;i++){
      var x=16*(i+1),y=4+3*sin(pi*sat(u/.25));
      poly(g,gold,[x-4,y,x,y-2,x+4,y,x,y-1]);
    }
    g.restore();
  }
  for(var j=0;j<a.skids.length;j++){
    var h=a.skids[j],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var q=out(u/.29);
    for(var s=-1;s<=1;s+=2)stroke(g,h.x,h.y+6+s*2,h.x+h.dx*q,h.y+6+s*2+h.dy*q,s*3,3,ink,gold);
  }
  g.restore();
}});
M.solo.goni={floor:1,delay:.045,span:.91,
  scene:function(g,p){
    var a=p.moondeal,w=a&&a.source;
    if(!w||a.cut||w.gone||w.u.dead||w.u.veil||a.end)return;
    var b=a.beats[a.beats.length-1];if(!b||!b.hits.length)return;
    var u=sat((p.t-p.mark)/.16);if(u>=1)return;
    place(g,a.x,a.y-2,a.angle,1);
    stroke(g,4,0,14+18*out(u),0,5,5*(1-u),red,white);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.moondeal;if(!a||a.cut||!a.end||v.sim.result||M.compact(v)&&!D.direction.finishPreview(v))return;
    for(var i=0;i<a.marked.length;i++){
      var w=v.vu[a.marked[i]],item=w&&M.worn(v,w,'splinter');
      if(!item||item.a!==a||!v.onScreen(w.x,w.y))continue;
      var u=sat(t*1.5-.053*i),r=out(u/.64),x=w.x*16+8,y=w.y*16+12;
      if(!u||u===1)continue;
      for(var s=-1;s<=1;s+=2){
        var dx=s*(6+7*r),dy=r*23;
        stroke(g,x+s*2,y,x+dx,y+dy,6*s,4*(1-u),red,gold);
        if(!M.compact(v))star(g,x+dx,y+dy,.47*s,1-u,sky);
      }
      plum(g,x,y+4+9*r,.99*sin(pi*u),red);
    }
  }
};
})(DS);
