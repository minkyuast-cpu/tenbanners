// 달아오른 광맥이 보이는 운석 세 덩이. 각성은 떨어지기 전 지팡이 칼로 한 번씩 더 벤다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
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
      c.fx('crack',{x:c.cx,y:c.cy+.3,r:a.big?34:26,n:8,c:violet,dur:1.8});
      if(a.big)c.stop(.05).wash(ink,.1,.6);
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
        s:c.dx<-.01||Math.abs(c.dx)<.01&&c.u.face<0?-1:1,source:c.v,
        x:c.cx*16+8,y:c.cy*16+11,beats:c.S.beats,taps:[],landed:[],slow:[],mark:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('oreBasin',{a:a,dur:a.span+.94});
        c.fx('oreShower',{a:a,dur:a.span+.79});
      }
    },cancel:M.cancelCast
  });
});
// 발을 들면 반대쪽 추는 땅을 긁고, 공격할 때에는 사슬이 뒤로 당겨진다.
function weights(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var pull=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var f=sat(w.u.st.slow.t/w.snare.full),lift=still?0:1-ramp(f*6);
  for(var j=-1;j<=1;j+=2){
    var up=Math.max(0,j*walk),x=j*(4.7+2*lift)-2.3*pull;
    place(g,x,-.4-up*2.1-lift*2.5,.24*walk-.38*pull,.77+.21*f);
    box(g,ink,-2,-3,4,1);box(g,ice,-1,-3,2,1);
    poly(g,ink,[-2,-2,2,-2,3,1,0,3,-3,1]);
    poly(g,violet,[-1,-1,1,-1,2,1,0,2,-2,1]);
    box(g,lilac,-1,-1,2,1);box(g,a.big?gold:white,0,0,1,1);
    g.restore();
    if(!M.compact(v)&&!up&&(walk||pull))box(g,lilac,x-4,1.5,2+pull,1);
  }
  stroke(g,-5-2*pull,-2,5-2*pull,-2,4*lift+3,2.8,plum,lilac);
}
// 칼 표식은 둔화와 무관하게 남는다. 내리칠 때 손잡이가 젖혀지고 풀리기 직전 날이 짧아진다.
function brand(g,a,w,v,front,name,pose,step){
  var still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var f=sat(w.u.st.mark.t/w.seam.full);
  place(g,-5.3-1.6*atk,-10+walk-2*hit,-.52+.19*walk-.65*atk+.41*hit,.77+.21*f);
  box(g,ink,-1.5,-5,3,4);box(g,gold,-.5,-4,1,3);box(g,ink,-3.5,-2,7,2);
  box(g,fire,-2.5,-1.5,5,1);box(g,pale,-1.5,-1.5,2,1);
  g.scale(1,.47+.53*ramp(f*5));
  poly(g,ink,[-2,0,2,0,2,4,0,7,-2,4]);
  poly(g,lilac,[-1.1,0,1.1,0,1,4,0,5.6,-1,4]);box(g,white,-.9,0,1,4);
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
function core(g){
  if(!rock){
    rock=document.createElement('canvas');rock.width=19;rock.height=18;
    var h=rock.getContext('2d'),c={r:red,o:fire,y:pale,k:ink,b:'#543443',s:'#8b5350',t:'#d77c58'};
    for(var y=0;y<vein.length;y++)for(var x=0;x<vein[y].length;x++){
      var col=c[vein[y][x]];if(col)box(h,col,x,y,1,1);
    }
  }
  g.imageSmoothingEnabled=false;g.drawImage(rock,-9,-9);
}
function chip(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-4,0,-2,-4,3,-3,4,1,1,4,-3,2]);
  poly(g,hot?rust:violet,[-3,0,-2,-3,2,-2,3,1,1,2]);
  poly(g,hot?gold:ice,[-3,0,-2,-3,2,-2,0,-1]);g.restore();
}
function glint(g,x,y,k,c){
  place(g,x,y,0,k);poly(g,c,[-8,0,-2,-1,0,-10,2,-1,8,0,2,1,0,10,-2,1]);
  box(g,white,-1,-3,2,6);box(g,white,-3,-1,6,2);g.restore();
}
// 먼저 맞은 두 운석의 자리는 양쪽으로 비운다. 마지막 것은 가운데로 떨어져 두 구덩이를 합친다.
function spot(i){return i===0?-14:i===1?14:0;}
function ring(g,r,y,c,w,turn){
  g.strokeStyle=c;g.lineWidth=w;
  for(var j=0;j<3;j++){
    var u=turn+j*2*pi/3;
    g.beginPath();g.ellipse(0,y,r,r*.4,0,u,u+1.75);g.stroke();
  }
}
X.kind('oreBasin',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,t=still?.31:v.gclk-a.at;
  var dt=a.end?v.gclk-a.end.at:0,u=still?0:ramp(dt/.82),r=24+14*out(t/.28)-16*u;
  var b=a.big,turn=t*2;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);g.globalAlpha*=1-u;
  g.save();g.globalAlpha*=.63;oval(g,0,0,r,r*.44,ink);g.restore();
  ring(g,r,0,plum,5,turn);ring(g,r,-1,lilac,1.8,turn);
  if(!small)ring(g,r-4,-2,ice,.9,-turn);
  for(var j=0;j<(small?3:6);j++){
    var h=turn+j*2*pi/(small?3:6),q=(t*1.8+j*.37)%1;
    var x=(r+1)*cos(h),y=r*.4*sin(h)-8*sin(q*pi);
    chip(g,x,y,h,.64+.32*q,b&&j%2);
  }
  for(j=0;j<a.landed.length;j++){
    var hit=a.landed[j],last=hit===a.end,k=still?.44:sat((v.gclk-hit.at)/.59);
    var size=(last?32:19)*(1-.17*k);
    place(g,spot(hit.i),last?2:-2,0,1);
    oval(g,0,0,size,size*.39,ink);
    if(k<1){
      g.globalAlpha*=1-k;
      ring(g,size*.84,0,red,3,j);ring(g,size*.81,-1,gold,1,j);
      ring(g,4+size*1.29*out(k*2),0,last?ice:fire,3.8*(1-k),j+turn);
    }
    g.restore();
  }
  g.restore();
}});
// 비스듬히 교차하는 두 꼬리 뒤에 더 큰 돌이 수직으로 내리꽂힌다.
function fall(g,i,k,b,small){
  var d=i===0?1:i===1?-1:.26,last=i===2;
  var x=spot(i)-d*32*(1-k),y=-11-(1-k)*(last?56:49);
  var z=(last?1.67:1.26)*(b?1.16:1)*(.65+.35*k);
  place(g,x,y,-d*.53,z);
  if(b){
    ring(g,14,-5,violet,3,k*4);ring(g,14,-6,ice,1.3,k*4);
  }
  var h=13+14*k;
  poly(g,b?violet:rust,[-10,1,-13,-13,-9,-11,-9,-h,-6,-h+5,-3,-h-16,1,-h,5,-h-7,7,-15,12,-20,10,1,6,8,0,10,-7,8]);
  poly(g,red,[-9,1,-10,-12,-7,-8,-7,-h+4,-4,-14,-2,-h-8,2,-15,5,-h,6,-8,9,-13,9,2,4,7,-4,8]);
  poly(g,fire,[-9,1,-7,-15,-3,-8,-2,-h+1,2,-12,4,-18,9,0,4,9,-4,9]);
  poly(g,gold,[-8,2,-6,-12,-4,-8,0,-18,2,-11,4,-14,8,3,3,9,-4,8]);
  if(!small)for(var j=0;j<7;j++){
    var q=(k+j*.23)%1;
    box(g,j%2?gold:b?lilac:fire,(j%2?-1:1)*(12+j*.57),-q*36,1.4,2+4*q);
  }
  place(g,0,0,(i-1)*1.53+2.41*k,1);core(g);g.restore();
  if(!small)glint(g,6,6,.5,pale);
  g.restore();
}
function burst(g,b,k,big,small){
  if(k>=1)return;
  var last=b.i===2,q=out(k),r=last?39:24,z=last?1.25:1,n=small?6:12;
  place(g,spot(b.i),0,0,z);g.globalAlpha*=1-ramp((k-.52)/.48);
  for(var j=0;j<n;j++){
    var s=j%2?1:-1,x=s*q*(11+r*(.35+.65*sin(j*2.6+4)*sin(j*2.6+4)));
    var h=12+(j*23%31),y=2+q*(j%5-2)*4-4*k*(1-k)*h;
    if(k<.55)stroke(g,x*.19,1,x,y,-s*5,6*(1-k),red,gold);
    chip(g,x,y,j+k*8,.54+.22*(j%4),!big||j%3);
  }
  if(k<.4){
    var m=1-ramp(k/.4);
    place(g,0,0,0,m);
    poly(g,fire,[-25,2,-12,-4,-16,-14,-6,-6,0,-28,4,-9,19,-15,11,-4,24,2,7,4,-13,4]);g.restore();
    glint(g,0,-4,1.8*m,pale);
  }
  g.restore();
}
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
    var fly=still?.55:sat((phase-(a.big?.29:.09))/(a.big?.71:.91));
    if(!still)g.globalAlpha*=sat((phase+.02)*6);
    fall(g,i,fly*(.46+.54*fly),a.big,small);
  }
  g.restore();
}});
// 떨어진 운석의 잔해가 칼등으로 모인다. 표식이 남은 적이 없으면 칼은 나타나지 않는다.
M.solo.nelson={delay:.04,span:.76,floor:0,
  scene:function(g,p){
    var a=p.ore;
    if(!a||!a.source||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var j=0;j<3-a.landed.length;j++){
      var u=p.t*4+j*2.1;
      chip(g,p.x+13*cos(u),p.y-5+9*sin(u),u,.78,a.big);
    }
  },
  draw:function(g,p,t,v){
    var a=p.ore;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var on=a.mark.some(function(id){
      var w=v.vu[id],r=w&&M.worn(v,w,'seam');return r&&r.a===a;
    });
    if(!on)return;
    var k=out(t*2.5),q=ramp((t-.53)/.47);
    place(g,a.x,a.y-11,0,1);g.scale(a.s,1);g.rotate(-.32);
    stroke(g,-59,1,-59+118*k,1,-3,15*(1-q),plum,violet);
    stroke(g,-59,0,-59+118*k,0,-2,5*(1-q),ice,white);
    for(var j=0;j<9;j++){
      var s=j%2?1:-1;
      chip(g,(j-4)*10,s*(25*(1-k)+7+18*q),s*t*6,1.1*(1-q),j%3);
    }
    place(g,-49+25*k+60*q,0,0,1.63*(1-q));blade(g,k);glint(g,1,0,.9,pale);g.restore();
    g.restore();
  }
};
})(DS);
