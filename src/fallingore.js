// 달아오른 광맥이 보이는 운석 세 덩이. 각성은 떨어지기 전 지팡이 칼로 한 번씩 더 벤다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,stamp=P.stamps(true),poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#1d102e',plum='#482664',violet='#813cde',lilac='#c989ff',ice='#f5ddff',white='#fffff5',
  rust='#9a2e39',red='#f44921',fire='#ff8821',gold='#ffda46',pale='#fff6ae';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 한 묶음의 중간 타격에는 대상 목록이 없을 수 있다. 실제 명중과 둔화, 표식은 따로 읽는다.
function read(c,ev,i){
  var a=c.ore,v=c.V,e=ev[i],cut=e.t==='ultPulse',b={at:v.gclk,i:e.i,cut:cut,hits:[]};
  a.taps.push(b);
  if(!cut)a.landed.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys'&&(!h.series||h.series===c.qid)){
      b.hits.push(h.id);
      if(!w.u.veil&&!v.calmN)c.burst(w.x,w.y-.2,cut?[ice,lilac]:[gold,fire,rust],cut?2:4,{spd:48,up:48,life:.36,grav:175});
    }
    if(!e.last||h.t!=='status'||!(h.s==='slow'||a.big&&h.s==='mark'))continue;
    var slow=h.s==='slow',st=M.activeStatus(c,w,ev,i,slow?0:a.power);
    if(!st)continue;
    M.clasp(c,w,'st',h.s,slow?weights:brand);
    w[slow?'snare':'seam'].full=st.t;
    a[h.s].push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(cut)c.sfx('slash');
  else{
    c.boom('meteorHit').shake(e.last?(a.big?.42:.3):.18).light(c.cx,c.cy,40,fire,.59,.25);
    if(e.last){
      c.fx('crack',{x:c.cx,y:c.cy+.3,r:a.big?34:26,n:8,c:violet,dur:1.8,battleOnly:true});
      if(a.big)c.stop(.05).wash(ink,.1,.6,true);
    }
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nelson',big),{tier:big?5:4,guest:'nelson',own:1,
    motion:big?'칼로 세 번 베고 운석 조각을 표식으로 새기기':'운석 셋을 떨궈 발목에 돌추 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.69).castPose(lilac).sfx('fallWhistle').light(c.cx,c.cy,40,violet,.5,c.e.dur+.3);
      M.windup(c,'back',c.S.beats[0],3);
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'ore',read,{big:big,power:mark&&mark.p,span:c.e.dur,
        s:c.dx<-.01||Math.abs(c.dx)<.01&&c.u.face<0?-1:1,source:c.v,sim:c.V.sim,
        x:c.cx*16+8,y:c.cy*16+11,beats:c.S.beats,taps:[],landed:[],slow:[],mark:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('oreBasin',{a:a,dur:a.span+.94});
        c.fx('oreShower',{a:a,dur:a.span+.79});
      }
    },cancel:M.cancelCast
  });
});
// 발을 들면 반대쪽 추는 땅을 긁고, 공격할 때에는 사슬이 뒤로 당겨진다.
function weight(g,big){
  box(g,ink,-2,-3,4,1);box(g,ice,-1,-3,2,1);
  poly(g,ink,[-2,-2,2,-2,3,1,0,3,-3,1]);
  poly(g,violet,[-1,-1,1,-1,2,1,0,2,-2,1]);
  box(g,lilac,-1,-1,2,1);box(g,big?gold:white,0,0,1,1);
}
function chain(g){stroke(g,-5,-2,5,-2,3,2.8,plum,lilac);}
function weights(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var pull=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var f=sat(w.u.st.slow.t/w.snare.full),lift=still?0:1-ramp(f*6);
  for(var j=-1;j<=1;j+=2){
    var up=Math.max(0,j*walk),x=j*(4.7+2*lift)-2.3*pull;
    place(g,x,-.4-up*2.1-lift*2.5,.24*walk-.38*pull,.77+.21*f);
    stamp(g,a.big?'heavy':'ankle',-4,-4,8,8,weight,a.big);
    g.restore();
    if(!M.compact(v)&&!up&&(walk||pull))box(g,lilac,x-4,1.5,2+pull,1);
  }
  place(g,-2*pull,-2,0,1);g.scale(1,1+1.3*lift);g.translate(0,2);
  stamp(g,'chain',-6,-3,12,6,chain);g.restore();
}
// 칼 표식은 둔화와 무관하게 남는다. 내리칠 때 손잡이가 젖혀지고 풀리기 직전 날이 짧아진다.
function point(g){
  poly(g,ink,[-2,0,2,0,2,4,0,7,-2,4]);
  poly(g,lilac,[-1.1,0,1.1,0,1,4,0,5.6,-1,4]);box(g,white,-.9,0,1,4);
}
function brand(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var f=sat(w.u.st.mark.t/w.seam.full);
  place(g,-5.3-1.6*atk,-10+walk-2*hit,-.52+.19*walk-.65*atk+.41*hit,.77+.21*f);
  box(g,ink,-1.5,-5,3,4);box(g,gold,-.5,-4,1,3);box(g,ink,-3.5,-2,7,2);
  box(g,fire,-2.5,-1.5,5,1);box(g,pale,-1.5,-1.5,2,1);
  g.scale(1,.47+.53*ramp(f*5));
  stamp(g,'point',-3,-1,6,9,point);
  if(hit&&!M.compact(v))glint(g,0,4,.68*hit,gold);
  g.restore();
}
// 불이 새는 틈과 식은 암반은 한 번만 찍고, 회전할 때도 광맥의 픽셀을 뭉개지 않는다.
var rock,vein=[
 '......rrrooo.......',
 '....rooyyyyoorr....',
 '...royykkkkooyor...',
 '..oyykkbbsskkkyor..',
 '..oykbstttbkkbkyo..',
 '.oykbttsbkkobbbkyr.',
 '.oykssbkkoyokksbyo.',
 'oykbbkkroykbbbkkyo.',
 'oykkkrooykksstbkkyr',
 'oykbrokkokktssbbkyo',
 'rykbbkkkoyokbbkkkyy',
 '.ykbkkbkroykkkorkyo',
 '.oykkbbbkoyorookky.',
 '.oyykksbkkoyokkkyy.',
 '..oyykkkkkrokkkyyo.',
 '...oyyokkkooyyyyo..',
 '....ooyyyyyyyyo....',
 '......roooyoor.....'];
function core(g,gap){
  if(!rock){
    rock=document.createElement('canvas');rock.width=19;rock.height=18;
    var h=rock.getContext('2d'),c={r:red,o:fire,y:pale,k:ink,b:'#543443',s:'#8b5350',t:'#d77c58'};
    for(var y=0;y<vein.length;y++)for(var x=0;x<vein[y].length;x++){
      var col=c[vein[y][x]];if(col)box(h,col,x,y,1,1);
    }
  }
  g.imageSmoothingEnabled=false;
  if(!gap){g.drawImage(rock,-9,-9);return;}
  for(var s=-1;s<=1;s+=2){
    place(g,s*gap,-s*gap*.26,s*.15*gap,1);
    var left=s<0?-9:0,w=s<0?9:10;
    g.drawImage(rock,9+left,0,w,18,left,-9,w,18);
    box(g,fire,s<0?-1:0,-8,1,16);box(g,pale,s<0?0:-.6,-7,.6,14);
    g.restore();
  }
}
function chip(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  stamp(g,hot?'ember':'ore',-5,-5,10,10,shard,hot);g.restore();
}
function shard(g,hot){
  poly(g,ink,[-4,0,-2,-4,3,-3,4,1,1,4,-3,2]);
  poly(g,hot?rust:violet,[-3,0,-2,-3,2,-2,3,1,1,2]);
  poly(g,hot?gold:ice,[-3,0,-2,-3,2,-2,0,-1]);
}
function glint(g,x,y,k,c){
  place(g,x,y,0,k);poly(g,c,[-8,0,-2,-1,0,-10,2,-1,8,0,2,1,0,10,-2,1]);
  box(g,white,-1,-3,2,6);box(g,white,-3,-1,6,2);g.restore();
}
// 기술명이 뜬 쪽을 피해 먼 곳부터 찍고, 마지막에 두 구덩이 사이를 가른다.
function spot(i){return i===0?14:i===1?-14:0;}
// 빈 쪽으로 끌려드는 중력과 부딪친 뒤 솟는 지층은 서로 반대로 움직인다.
function rim(g,c){
  g.lineWidth=2;g.strokeStyle=c;g.beginPath();
  for(var j=0;j<3;j++){
    var a=j*2*pi/3;
    g.moveTo(25*cos(a),25*sin(a));g.arc(0,0,25,a,a+1.78);
  }
  g.stroke();
}
function ring(g,r,turn,c){
  place(g,0,0,0,r/25);g.scale(1,.41);g.rotate(turn);
  stamp(g,c,-27,-27,54,54,rim,c);g.restore();
}
// 막타에는 두 구덩이 위의 암반이 부채꼴로 들린다. 숫자와 몸 뒤에 놓는다.
function slab(g){
  poly(g,ink,[0,0,7,-12,9,-8,20,-23,22,-14,31,-17,29,-11,42,-12,35,-6,47,-4,36,1,14,5]);
  poly(g,rust,[3,0,8,-9,9,-4,19,-20,18,-8,29,-15,24,-6,39,-11,26,-2,39,-3,21,3]);
  poly(g,fire,[0,0,17,-14,14,-5,25,-10,19,-3,31,-6,23,1,14,3]);
  poly(g,pale,[0,1,15,-8,11,-2,23,-5,18,1,8,2]);
  poly(g,gold,[24,-10,30,-16,25,-14]);
}
X.kind('oreBasin',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,t=still?.31:v.gclk-a.at;
  var u=a.end&&!still?ramp((v.gclk-a.end.at)/.82):0,b=a.big,turn=t*2;
  var r=25+(b?21:15)*out(t/.28)-14*u;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);g.globalAlpha*=1-u;
  g.save();g.globalAlpha*=.69;oval(g,0,0,r,r*.43,ink);g.restore();
  ring(g,r,turn,lilac);
  if(!small)ring(g,r*(.8+.19*cos(6*turn)),-turn,violet);
  for(var j=0;j<(small?3:6);j++){
    var h=turn+j*2*pi/(small?3:6),q=(t*1.8+j*.37)%1;
    chip(g,r*cos(h),r*.4*sin(h)-11*sin(q*pi),h,.64+.32*q,b&&j%2);
  }
  for(j=0;j<a.landed.length;j++){
    var hit=a.landed[j],last=hit===a.end,k=still?.44:sat((v.gclk-hit.at)/(last?.77:.56));
    if(k>=1)continue;
    var size=last?(b?51:47):29,z=out(k*6);
    place(g,spot(hit.i),2,0,size/40);g.globalAlpha*=1-ramp((k-.5)*2);
    oval(g,0,0,37,15,ink);
    ring(g,34,j,red);ring(g,32,j,gold);
    ring(g,17+45*out(k*2.75),turn,last?ice:fire);
    for(var s=-1;s<=1;s+=2){
      place(g,s*7*z,0,0,1);g.scale(s*(.63+.53*z),(.4+1.1*z)*(1-.9*ramp(k)));
      stamp(g,'slab',-1,-24,49,30,slab);g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 교차하는 두 불꼬리를 따라 세 번째 운석이 수직으로 내리꽂힌다.
// 도감은 하늘이 짧아 시작 높이만 낮춘다. 각성은 실제 칼질이 닿을 때 공중에서 갈라진다.
function scale(i,b){return (i===2?2.78:2.13)*(b?1.12:1);}
function fall(g,i,k,b,small,sky,cut){
  var d=i===0?-1:i===1?1:.21;
  var x=spot(i)-d*53*(1-k),y=-13-(1-k)*sky;
  var z=scale(i,b)*(.61+.39*k);
  place(g,x,y,-Math.atan2(d*53,sky),z);
  var h=20+29*k;
  poly(g,b?violet:rust,[-10,1,-14,-22,-8,-16,-9,-h,-5,-h+8,-1,-h-20,2,-h+4,6,-h-9,7,-17,13,-23,10,1,6,8,0,10,-7,8]);
  poly(g,red,[-9,1,-11,-18,-7,-12,-7,-h+4,-4,-14,-1,-h-10,2,-15,5,-h,6,-8,9,-17,9,2,4,7,-4,8]);
  poly(g,fire,[-9,1,-7,-15,-3,-8,-1,-h,2,-12,4,-18,9,0,4,9,-4,9]);
  poly(g,gold,[-8,2,-6,-12,-4,-8,0,-23,2,-11,4,-14,8,3,3,9,-4,8]);
  if(!small)for(var j=0;j<7;j++){
    var q=(k+j*.23)%1;
    box(g,j%2?gold:b?lilac:fire,(j%2?-1:1)*(12+j*.57),-q*36,1.4,2+4*q);
  }
  place(g,0,0,(i-1)*1.53+2.41*k,1);core(g,cut);g.restore();
  if(b){
    place(g,0,-4,-.85+1.6*k,1);
    ring(g,14,k*4,violet);ring(g,13,k*4,ice);g.restore();
  }
  if(!small)glint(g,6,6,.5,pale);
  g.restore();
}
// 돌이 닿은 프레임을 건너뛰지 않는다. 두 조각이 납작해진 뒤 지면을 밀면서 벌어진다.
function burst(g,b,k,big,small){
  if(k>=1)return;
  var last=b.i===2,q=out(k),r=last?46:29,n=small?6:12;
  place(g,spot(b.i),0,0,last?1.26:1);g.globalAlpha*=1-ramp((k-.52)/.48);
  if(k<.53){
    var p=out(k*1.89);
    place(g,0,-12+14*p,0,scale(b.i,big)/(last?1.26:1));
    g.globalAlpha*=1-ramp((k-.3)/.23);
    g.scale(1-.48*p,1-.84*p);core(g,14*p);g.restore();
    place(g,0,0,0,1.25+.55*q);g.scale(1,1-ramp(k/.26));
    poly(g,fire,[-25,2,-12,-4,-16,-14,-6,-6,0,-22,4,-9,19,-15,11,-4,24,2,7,4,-13,4]);
    glint(g,0,-4,1.18,pale);g.restore();
  }
  for(var j=0;j<n;j++){
    var s=j%2?1:-1,x=s*q*(11+r*(.35+.65*sin(j*2.6+4)*sin(j*2.6+4)));
    var h=12+(j*23%31),y=2+q*(j%5-2)*4-4*k*(1-k)*h;
    if(k<.46&&!small){
      place(g,x,y,Math.atan2(y,x),1);g.scale(Math.hypot(x,y)/30,1-k*2);
      stamp(g,'trail',-31,-5,32,10,trail);g.restore();
    }
    chip(g,x,y,j+k*8,.54+.22*(j%4),!big||j%3);
  }
  g.restore();
}
function trail(g){stroke(g,-30,0,0,0,-2,6,red,gold);}
// 칼집 끝에서 별빛을 빼냈다 다시 밀어 넣는다. 같은 칼날을 표식의 끝동작에 쓴다.
function blade(g,k){
  box(g,ink,-13,-2,14,4);box(g,fire,-12,-1,12,2);
  for(var j=0;j<3;j++)box(g,plum,-10+j*3,-1,1.6,2);
  box(g,ink,-2,-5,4,10);box(g,gold,-1,-4,2,8);box(g,white,-1,-4,1,4);
  g.scale(k,1);
  poly(g,ink,[2,-3,23,-4,34,-7,30,-2,22,1,2,3]);
  poly(g,lilac,[2,-2,23,-3,32,-6,28,-2,21,0,2,2]);
  poly(g,white,[2,0,23,-1,32,-6,28,-2,21,0,2,2]);
}
function slash(g,b,k){
  if(k>=1)return;
  place(g,0,-9,b.i===1?.44:-.34,1);
  var x=108*out(k*2.6)-54;
  g.globalAlpha*=1-ramp((k-.34)/.66);
  stroke(g,-54,0,x,0,-1,11,plum,violet);
  stroke(g,-54,0,x,0,0,4,ice,white);
  glint(g,x,0,1,lilac);g.restore();
}
X.kind('oreShower',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),still=v.calmN,t=v.gclk-a.at,i=a.landed.length;
  var start=i?a.beats[i-1]:0,phase=a.end?1:still?.62:sat((t-start)/(a.beats[i]-start));
  if(!a.end){
    var x=w.x*16+8+(w.skp?w.skp.ox:0),y=w.y*16+2+(w.skp?w.skp.oy:0);
    place(g,x+6*a.s,y+5,0,.58);g.scale(a.s,1);
    var k=still?.57:ramp(phase*2);
    g.rotate(a.big?-1.32+1.8*k:.57-.97*sin(phase*pi));
    blade(g,a.big?.75-.36*k:.28);glint(g,2,-1,.65,lilac);g.restore();
  }
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  for(var j=0;j<a.taps.length;j++){
    var b=a.taps[j],age=v.gclk-b.at;
    if(b.cut){
      if(!still&&b.hits.length)slash(g,b,age/.28);
    }else if(!still)burst(g,b,age/.42,a.big,small);
  }
  if(!a.end){
    var fly=still?.55:phase*(.48+.52*phase),cut=a.taps[a.taps.length-1];
    var split=!still&&cut&&cut.cut&&cut.hits.length?1.85*out((v.gclk-cut.at)/.15):0;
    var sky=Math.max(37,Math.min(i===2?86:77,a.y-v.cam.y-31));
    if(!still)g.globalAlpha*=sat((phase+.02)*6);
    fall(g,i,fly,a.big,small,sky,split);
  }
  g.restore();
}});
// 떨어진 운석의 잔해가 칼등으로 모인다. 표식이 남은 적이 없으면 칼은 나타나지 않는다.
M.solo.nelson={delay:.04,span:.76,floor:0,
  scene:function(g,p){
    var a=p.ore;
    if(!a||!a.source||a.sim.result||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var j=0;j<3-a.landed.length;j++){
      var u=p.t*4+j*2.1;
      chip(g,p.x+13*cos(u),p.y-5+9*sin(u),u,.78,a.big);
    }
  },
  draw:function(g,p,t,v){
    var a=p.ore;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var on=a.mark.filter(function(id){
      var w=v.vu[id],r=w&&M.worn(v,w,'seam');return r&&r.a===a;
    });
    if(!on.length)return;
    var k=out(t*2.5),q=ramp((t-.53)/.47);
    place(g,a.x,a.y-11,0,1);g.scale(a.s,1);g.rotate(-.32);
    stroke(g,-77,1,-77+154*k,1,-3,15*(1-q),plum,violet);
    stroke(g,-77,0,-77+154*k,0,-2,5*(1-q),ice,white);
    place(g,-54+26*k+63*q,0,0,1.79*(1-q));blade(g,k);glint(g,1,0,.9,pale);g.restore();
    g.restore();
    // 칼날을 거둘 때 표식을 새긴 대상에게만 파편이 돌아간다. 움직인 자리와 해제를 매번 읽는다.
    for(var j=0;j<on.length;j++){
      var w=v.vu[on[j]],u=on.length===1?0:76*j/(on.length-1)-38;
      var x=a.x+a.s*u,y=a.y-11-.32*u+(j%2?1:-1)*(8+26*(1-k));
      x+=(w.x*16+8-(w.u.face<0?-5:5)-x)*q;
      y+=(w.y*16+3-y)*q-19*sin(pi*q);
      chip(g,x,y,7*q+j,1.11-.5*q,j%2);
      if(q)glint(g,x,y,.66*sin(q*pi),pale);
    }
  }
};
})(DS);
