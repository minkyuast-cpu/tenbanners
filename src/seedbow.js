// 새총에서 갈라진 씨앗 다섯. 양쪽 잎이 다물린 뒤 표식이 남은 병사에게만 싹이 붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#17152c',bark='#743029',wood='#cb6e29',gold='#ffbc34',cream='#fff6ad',white='#ffffec';
var moss='#09463f',leaf='#0f9d52',lime='#9deb35',pearl='#edff87',rose='#d92152';
var coal='#831432',red='#f33422',fire='#ff851c',sun='#ffe54b';
// 같은 틱에 다시 걸린 표식은 뒤의 기술에 맡긴다. 화상도 가장 나중에 남은 것만 쓴다.
function active(c,w,events,i,power){
  var e=events[i],b=w.u.st[e.s];
  if(!b||b.p!==power||b.t<=0||c.ally&&b.by!==c.u.id||w.u.dead)return;
  while(++i<events.length){
    var h=events[i];
    if(h.id===e.id&&(h.t==='cleanse'||h.s===e.s&&(h.t==='status'||h.t==='statusEnd')))return;
  }
  return b;
}
function read(c,ev,i){
  var a=c.seedbow,v=c.V,e=ev[i],b={at:v.gclk,hits:[],last:e.last};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys')b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+6});
    if(!e.last||h.t!=='status')continue;
    if(h.s==='mark'&&active(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',shoot);a.marks.push(h.id);
      // 여럿이 모인 곳에서는 바깥쪽으로 자라야 잎이 체력 막대 아래 숨지 않는다.
      // 그 뒤 병사가 움직여도 뿌리는 따라가고 싹을 틔운 방향은 그대로 둔다.
      var dx=w.x-c.cx,dy=w.y-c.cy,r=Math.hypot(dx,dy);
      a.tilt[h.id]=r>.12&&r<2.1?Math.atan2(dx,-dy):0;
    }
    if(h.s==='burn'&&a.big){
      var burn=active(c,w,ev,i,a.heat);
      if(burn)a.coals[h.id]={b:burn,by:burn.by};
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'fireRoar':'emberPop').shake(a.big?.24:.14).stop(a.big?.05:.028);
  else c.sfx('emberPop');
}
function hot(a,w){
  var r=a.coals[w.u.id],b=w.u.st.burn;
  return !!(r&&b===r.b&&b.t>0&&b.p===a.heat&&b.by===r.by);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('usopp',big),{guest:'usopp',own:1,tier:big?5:4,
    motion:big?'불꽃 날개를 펴고 세 번 쏘기':'새총으로 씨앗을 쏴 싹 틔우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(big?gold:lime).sfx('arrow');
      if(!c.calm)c.pose('back',.24,4);
      var mark=c.S.eff.find(function(h){return h.s==='mark';});
      var burn=c.S.eff.find(function(h){return h.s==='burn';});
      var a=M.bindCast(c,'seedbow',read,{big:big,s:c.dx<0?-1:c.dx>0?1:c.u.face<0?-1:1,
        tiles:c.tiles,plan:M.beatTimes(c.S),power:mark.p,heat:burn&&burn.p,
        pull:!c.calm&&c.v&&c.v.skp,taps:[],marks:[],tilt:Object.create(null),coals:Object.create(null)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('seedSling',{a:a,dur:c.e.dur+.64});
        c.fx('seedBed',{a:a,dur:c.e.dur+1.12});
      }
    },cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.seedbow.pull&&c.v.skp===c.seedbow.pull)c.v.skp=null;
    }
  });
});
// 한쪽으로 치우친 잎맥과 가시. 불이 붙으면 잎의 끝부터 밝아진다.
function blade(g,burn,small){
  var base=burn?coal:moss,c=burn?red:leaf,h=burn?fire:lime;
  poly(g,ink,[-2,0,2,-5,10,-6,16,-10,15,-4,11,1,5,3]);
  poly(g,base,[0,0,3,-4,11,-5,15,-8,13,-3,10,0,5,2]);
  poly(g,c,[0,0,3,-4,11,-5,15,-8,12,-3,5,1]);
  poly(g,h,[1,-1,4,-5,11,-5,15,-8,11,-4,5,-3]);
  poly(g,burn?sun:pearl,[1,0,10,-3,6,-1]);
  if(!small){
    poly(g,white,[3,-4,5,-8,6,-5,8,-5,11,-9,11,-5]);
    poly(g,burn?gold:lime,[5,1,9,-2,7,1]);
  }
}
function seed(g,big,z){
  place(g,0,0,.12,z);
  oval(g,0,0,6.3,5.5,ink);oval(g,0,0,5.2,4.5,big?red:leaf);
  poly(g,big?gold:lime,[-4,-2,-2,-4,2,-4,5,-1,3,2,0,2,2,0,-2,-1,-2,2]);
  poly(g,white,[-2,-3,1,-3,2,-1,-1,-1]);g.restore();
}
// 갈라진 나뭇가지에 감은 금실. 쏘고 난 가죽 주머니가 앞으로 한 번 튀었다가 돌아온다.
function sling(g,pull,big,small){
  var x=5-pull*27,y=-11+pull*8,c=big?gold:pearl;
  // 포크의 양 끝을 서로 다른 높이에 두어 비스듬히 잡은 손잡이가 보인다.
  poly(g,ink,[-7,-1,2,0,-1,16,-5,23,-15,22,-15,17,-11,12]);
  poly(g,bark,[-6,0,0,0,-2,16,-6,21,-13,21,-13,18,-9,12]);
  poly(g,wood,[-3,1,0,1,-2,16,-6,21,-10,20,-6,16]);
  for(var k=0;k<4;k++){
    var z=4+k*4,m=-8-k*1.45;
    poly(g,k===1?cream:gold,[m,z,m+9,z+2,m+8,z+4,m-1,z+2]);
  }
  for(var i=0;i<2;i++){
    var tx=i?11:-6,ty=i?-6:-15;
    place(g,-3,0,i?1.19:-.22,1);
    poly(g,ink,[-3,4,-7,-5,-4,-12,-2,-20,6,-19,5,-10,2,-5,3,2]);
    poly(g,wood,[-2,3,-5,-5,-3,-12,0,-19,4,-18,4,-11,1,-4,2,1]);
    poly(g,bark,[-2,2,-5,-6,-3,-12,-2,-6,2,0]);
    poly(g,gold,[-4,-18,6,-17,5,-12,-5,-13]);
    poly(g,cream,[-4,-18,6,-17,6,-15,-4,-16]);
    if(!small){
      place(g,0,-16,-1.51,.64);blade(g,false,true);g.restore();
    }
    g.restore();
    g.lineWidth=3.5;g.strokeStyle=ink;g.beginPath();g.moveTo(tx,ty);g.lineTo(x,y);g.stroke();
    g.lineWidth=1.6;g.strokeStyle=c;g.stroke();
  }
  oval(g,-3,0,5,5,ink);oval(g,-3,0,4,4,gold);oval(g,-3,0,2.7,2.7,big?red:leaf);
  place(g,x,y,-.41,1);
  poly(g,ink,[-3,-7,1,-5,1,5,-3,7,-7,0]);
  poly(g,bark,[-3,-5,0,-4,0,4,-3,5,-5,0]);
  if(pull>.1){g.translate(3,0);seed(g,big,.66+.42*pull);}
  g.restore();
}
// 각 씨앗의 날개가 포물선의 접선을 따라 젖혀진다. 이미 비어 버린 칸에도 씨앗은 닿지만 싹은 나지 않는다.
function fly(g,a,i,x,y,u,big,small,still){
  var tile=a.tiles[i],dx=tile[0]*16+8-x,dy=tile[1]*16+7-y,h=12+4.3*i+(big?5:0);
  var q=still?.52:u,tail=still?.2:Math.max(0,q-.43);
  var c=big?fire:leaf;
  var px=x+q*dx,py=y+q*dy-4*h*q*(1-q);
  var tx=x+tail*dx,ty=y+tail*dy-4*h*tail*(1-tail);
  var mx=(px+tx)/2,my=(py+ty)/2-2*h*(q-tail)*(q-tail);
  g.save();g.globalAlpha*=small?.48:.72;
  g.fillStyle=c;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(mx,my-3,px,py);
  g.quadraticCurveTo(mx,my+3,tx,ty);g.fill();g.restore();
  if(q>=1)return;
  place(g,px,py,Math.atan2(dy+(2*q-1)*4*h,dx),small?.51:.71);
  if(big){
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(-1,s);g.rotate(-.42-(still?0:.32*sin(10*q)));
      blade(g,true,true);g.restore();
    }
    poly(g,sun,[-17,0,-6,-3,-2,0,-5,2]);
  }
  seed(g,big,1);g.restore();
}
X.kind('seedSling',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compact(v),still=v.calmN,big=a.big,t=v.gclk-a.at;
  var n=a.taps.length,b=a.taps[n-1],d=b?v.gclk-b.at:0;
  if(a.end!=null&&d>.55)return;
  var j=Math.min(n,a.plan.length-1),begin=j?a.plan[j]-.31:0;
  var u=Math.min(.965,sat((t-begin)/(a.plan[j]-begin)));
  var kick=n&&d<.21?.42*sin(pi*d/.21):0;
  var pull=still?.77:a.end!=null?-kick:(j?ramp((t-a.plan[j-1])/.22):1)*(1-out(u*4))-kick;
  var z=small?.7:1,x=w.x*16+8-a.s*29*z,y=w.y*16+4;
  place(g,x,y,0,z);g.scale(a.s,1);if(a.end!=null)g.globalAlpha*=1-ramp((d-.13)/.41);
  sling(g,pull,big,small);g.restore();
  x+=a.s*6*z;y-=11*z;
  if(a.end==null&&(still||u>.08)){
    for(var i=0;i<a.tiles.length;i++)fly(g,a,i,x,y,u,big,small,still);
  }
  // 첫 발은 한 틱 안에 날아갈 수 있다. 날아간 자리만 잠시 남기고 다시 쏘지 않는다.
  if(b&&d<.19&&!still&&b.hits.length){
    g.save();g.globalAlpha*=1-ramp(d/.19);
    for(i=0;i<a.tiles.length;i++)fly(g,a,i,x,y,1,big,small,false);
    g.restore();
  }
}});
// 새싹의 줄기와 두 잎은 같은 마디에서 휘어진다.
function sprout(g,x,y,sway,open,burn,small,z){
  place(g,x,y,0,z);
  var tx=5*sway,ty=-16;
  stroke(g,0,1,tx,ty,5,5,moss,leaf);
  place(g,1,-6,.18,.52);blade(g,false,true);g.restore();
  for(var s=-1;s<=1;s+=2){
    place(g,tx,ty,0,.79);g.scale(s,1);g.rotate(-1.04+open*1.11);blade(g,burn,small);g.restore();
  }
  oval(g,tx,ty,3.5,3.5,ink);oval(g,tx,ty,2.6,2.6,burn?fire:rose);
  oval(g,tx-.6,ty-1,1.2,1.2,burn?cream:white);g.restore();
}
function marked(a,v,id){
  var w=v.vu[id],r=w&&M.worn(v,w,'seam');
  if(r&&r.a===a)return w;
}
X.kind('seedBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result||!a.taps.length)return;
  var b=a.taps[a.taps.length-1],d=v.gclk-b.at,small=M.compact(v),still=v.calmN;
  if(d<.29){
    var q=still?.58:out(d/.29);
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];
      place(g,h.x,h.y+7,0,small?.66:1);g.globalAlpha*=1-q*q;
      oval(g,0,0,7+8*q,4+4*q,moss);
      oval(g,0,-1,6+7*q,3+3*q,a.big?gold:lime);
      for(var s=-1;s<=1;s+=2)stroke(g,s*3,-1,s*(9+8*q),-7-7*q,-2*s,4,leaf,cream);
      g.restore();
    }
  }
  if(!b.last||d>1)return;
  for(var i=0;i<a.marks.length;i++){
    var w=marked(a,v,a.marks[i]);if(!w)continue;
    var t=still?.39:d-i*.021;if(t<0)continue;
    var rise=out(t/.23),fold=ramp((t-.57)/.33),sway=still?0:sin(i*2+t*8);
    var bite=still?.83:1-ramp((t-.28)/.18)+.6*ramp((t-.49)/.22);
    var x=w.x*16+8,y=w.y*16+8,tilt=a.tilt[w.u.id];
    var scale=small?.71:Math.abs(tilt)>1.7?.84:1;
    if(v.skillPreview&&Math.abs(tilt)>1.7)scale=Math.min(scale,Math.max(.58,(v.H/v.k-52)/82));
    place(g,x,y,tilt*(.67+.33*rise),scale);g.globalAlpha*=1-ramp((d-.55)/.43);
    sprout(g,tilt?0:4,-5*rise,sway*.69,bite,hot(a,w),small,(.43+.76*rise)*(1-.67*fold));
    g.restore();
  }
}});
// 표식은 어깨에 붙는다. 걸으면 등 뒤로 휘고, 공격할 때 벌어졌다가 맞을 때 오므라든다.
function shoot(g,a,w,v,front){
  if(!front)return;
  var still=v.calmN,t=still?0:v.gclk-a.end,walk=!still&&w.t<1?sin(pi*w.t):0;
  var attack=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var heat=hot(a,w),sway=.35*sin(t*5)-.79*walk-.8*attack+.97*hit;
  var open=still?.76:.69+.1*sin(t*4)+.32*attack-.5*hit;
  var grow=still?1:.68+.32*ramp((t-.32)/.5);
  sprout(g,-5,-1,sway,open,heat,true,.55*grow);
}
// 불이 살아 있는 동안만 꽃받침 두 장이 날개처럼 떨어져 나간다.
M.solo.usopp={floor:1,delay:.19,span:.69,
  scene:function(g,p){
    var a=p.seedbow;if(!a||a.cut||a.end!=null)return;
    stroke(g,p.x-a.s*37,p.y+8,p.x-a.s*18,p.y-23,a.s*11,3,leaf,pearl);
  },
  draw:function(g,p,t,v){
    var a=p.seedbow;if(!a||a.cut||a.end==null)return;
    var u=out(t),k=sin(pi*t);
    for(var i=0;i<a.marks.length;i++){
      var w=marked(a,v,a.marks[i]);if(!w||!hot(a,w))continue;
      var x=w.x*16+8,y=w.y*16+11;
      for(var s=-1;s<=1;s+=2){
        place(g,x+s*(6+9*u),y-11*k+6*t,0,.47-.22*t);g.scale(s,1);
        g.rotate(-.52+t*2.8);blade(g,true,true);g.restore();
      }
    }
  }
};
})(DS);
