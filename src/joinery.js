// 공중에서 깨진 방패를 두드려 맞춘다. 맞춘 뒤에는 방패와 수선 장갑이 서로 다른 강화에 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#231434',deep='#39316c',violet='#6050ac',wine='#9c1b62',rose='#f84796',pink='#ffaecd';
var white='#fffef0',aqua='#6dfff4',lake='#238eae',gold='#ffc04d',sun='#fff6a4',ice='#bdfaff';
function active(a,w,key){
  var b=a[key];return b&&w.u.buffs[key]===b&&b.t>0&&b.p>0;
}
function wearing(a,w){return active(a,w,'atk')||active(a,w,'def');}
// 수선한 사람의 회복량이 가리지 않도록 반대편에서 맞춘다. 화면 끝에서는 안쪽을 택한다.
function space(a,v){
  var patient=v.vu[a.patient],side=-a.s;
  if(patient&&patient.x*16+8!==a.x)side=patient.x*16+8<a.x?1:-1;
  var edge=a.x+side*71-v.cam.x;
  return edge<0||edge>v.W/v.k?-side:side;
}
function read(c,events,i){
  var a=c.joinery,v=c.V,e=events[i],tap={at:v.gclk,ids:[]},buff,w;
  if(e.last)a.end=v.gclk;
  a.taps.push(tap);
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='buff'&&(h.s==='atk'||h.s==='def')&&h.p>0){
        buff=M.selfBuff(c,events,i,h.s);if(buff)a[h.s]=buff;
      }
      if(h.t==='mend'&&!h.dark&&!h.ward)tap.mend=h.tid;
    }
    if(h.t!=='heal'||h.v<=0||h.drain)continue;
    w=v.vu[h.id];if(!w||w.u.side!==c.u.side||w.u.veil)continue;
    if(tap.mend===h.id)a.patient=h.id;
    if(tap.ids.indexOf(h.id)<0)tap.ids.push(h.id);
  }
  if(a.taps.length===1){
    a.side=space(a,v);
    if(a.atk||a.def)M.wearWhile(c,wearing,gear,null,a.atk||a.def);
    if(a.patient)c.sfx('iceBreak');
    if(tap.ids.length)c.boom('heal');
  }
  if(e.last){
    c.sfx('shieldUp');
    if(!c.calm)c.light(c.ux,c.uy,37,pink,.56,.31);
  }else if(!c.calm&&(a.lastSound==null||v.gclk-a.lastSound>.16)){
    c.sfx('punch');a.lastSound=v.gclk;
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('josuke',big),{guest:'josuke',own:1,tier:big?5:4,
    motion:big?'두 주먹으로 여덟 번 두드려 금테 방패 맞추기':'세 번 두드려 보석 방패 맞추기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(rose).dim(.31).sfx('magic');
      var a=M.bindCast(c,'joinery',read,{big:big,s:c.u.face<0?-1:1,side:c.u.face<0?1:-1,taps:[],plan:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+6});
      c.fx('joinGround',{a:a,dur:c.e.dur+.77});
      c.fx('joinShield',{a:a,dur:c.e.dur+.71});
    },cancel:M.cancelCast
  });
});
// 보석의 층마다 빛이 갈라지는 방향을 다르게 한다.
function gem(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[0,-10,8,-2,6,4,0,11,-6,4,-8,-2]);
  poly(g,wine,[0,-8,6,-2,5,3,0,9,-5,3,-6,-2]);
  poly(g,rose,[0,-8,6,-2,0,9,-4,-1]);
  poly(g,pink,[-6,-2,0,-8,-1,-2,0,9,-5,3]);
  poly(g,white,[-6,-2,0,-8,-1,-3,3,-1,-2,0]);g.restore();
}
function spark(g,x,y,z){
  place(g,x,y,0,z);
  poly(g,gold,[-6,0,-1,-2,0,-9,2,-1,6,0,1,2,0,8,-2,1]);
  poly(g,white,[-4,0,0,-6,4,0,0,6]);g.restore();
}
// 육각 방패의 여섯 쪽은 서로 맞물린다. 가운데 구멍에 마지막으로 붉은 돌을 끼운다.
function shield(g,big,gap,lock,tiny){
  for(var j=0;j<6;j++){
    var r=pi*j/3;
    place(g,cos(r)*gap,sin(r)*gap,r+(j%2?1:-1)*gap*.046,1);
    poly(g,ink,[0,0,17,-10,19,9,16,12,9,5,8,8]);
    poly(g,j%2?deep:violet,[1,0,16,-8,17,9,11,6,9,5,8,6]);
    poly(g,j%2?lake:aqua,[4,0,13,-5,13,4,10,2,9,5]);
    poly(g,j%2?aqua:ice,[5,0,13,-5,9,1,10,2]);
    poly(g,big?gold:ice,[13,-6,16,-8,17,8,13,6,15,1]);
    if(!tiny){
      poly(g,white,[14,-6,16,-8,16,-1]);oval(g,15.5,3,1,1,ink);
      poly(g,sun,[2,0,7,4,9,3,14,7,9,5,7,6]);
    }
    g.restore();
  }
  if(lock>0){
    oval(g,0,0,9.4*lock,9.4*lock,ink);oval(g,0,0,8*lock,8*lock,big?gold:ice);
    oval(g,0,0,6.7*lock,6.7*lock,deep);gem(g,0,0,lock);
  }
}
// 3마디 타격판과 손목의 돌은 시전 뒤 팔에 남는 작은 장갑에도 그린다.
function glove(g,big){
  poly(g,ink,[-14,-5,-7,-6,-3,-10,7,-8,10,-4,10,6,5,10,-2,9,-7,6,-14,6]);
  poly(g,wine,[-13,-4,-6,-5,-3,-8,5,-7,7,7,-2,8,-7,4,-13,5]);
  poly(g,rose,[-13,-4,-6,-5,-3,-8,5,-7,5,2,-5,4,-13,1]);
  poly(g,pink,[-12,-3,-6,-5,-3,-8,3,-7,-1,-5,-8,-2]);
  poly(g,big?gold:ice,[-12,-6,-8,-6,-9,6,-13,6]);
  for(var j=-1;j<=1;j++){
    place(g,7-Math.abs(j),5*j,0,1);
    poly(g,ink,[-4,-3,2,-3,5,-1,4,3,-3,3]);
    poly(g,big?pink:ice,[-3,-2,2,-2,3,0,2,2,-2,2]);
    poly(g,white,[-3,-2,2,-2,0,0,-2,0]);g.restore();
  }
  poly(g,ink,[-6,4,1,3,6,7,4,10,-3,10]);
  poly(g,pink,[-4,5,1,5,4,8,-2,8]);gem(g,-2,-1,.6);
}
function gear(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,p=l?sin(pi*sat(l.t)):0;
  var stride=still?0:step===1?1:step===2?-1:0,brace=!still&&pose==='hit'?1:0;
  var k=still?1:out((v.gclk-a.taps[0].at+.02)/.24);
  if(!front&&active(a,w,'def')){
    place(g,-6.2-.6*p+stride*.56,-7.4+stride*.6-brace,.24+stride*.13+p*.43,k*(a.big?.37:.3));
    shield(g,a.big,brace*2,1,true);g.restore();
  }
  if(front&&active(a,w,'def')){
    poly(g,ink,[-6,-7,0,-4,4,-6,3,-2,0,0,-6,-3]);
    poly(g,a.big?gold:aqua,[-6,-6,0,-3,4,-5,0,-1]);
  }
  if(!active(a,w,'atk'))return;
  var dir=front?1:-1,reach=front?p*6:-p*2,angle=l?Math.atan2(l.dy,Math.abs(l.dx)):0;
  place(g,dir*(5.8+reach+stride*.7),-4.8-dir*stride*.73-brace,
    (.3+stride*.16)*(1-p)+angle*p,k);g.scale(dir,1);
  if(front&&p&&!M.compact(v)){
    stroke(g,-12,0,4,-1,3,5*p,wine,pink);spark(g,6,0,p*.68);
  }
  place(g,1,0,0,(a.big?.46:.38)+.12*p);glove(g,a.big);g.restore();g.restore();
}
// 실제 회복이 들어간 사람에게만 작은 쪽을 보낸다. 큰 수선을 받은 이는 갈라진 발판도 맞춰진다.
X.kind('joinGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,small=M.compact(v);
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],t=v.gclk-b.at;if(t>.34)break;
    var u=still?.45:out(t/.34);
    for(var j=0;j<b.ids.length;j++){
      var w=v.vu[b.ids[j]];if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+13,0,1);g.globalAlpha*=still?.85:1-ramp((t-.15)/.19);
      for(var s=-1;s<=1;s+=2){
        place(g,0,0,0,1);g.scale(s,1);
        stroke(g,1,3,12,-1,7,4,lake,aqua);
        poly(g,white,[5,3,9,0,11,-7*u,13,0]);
        if(!small)gem(g,10,-9*u,.27);g.restore();
      }
      g.restore();
    }
    if(small)break;
  }
  var w=v.vu[a.patient];if(!w||w.u.dead||w.gone||w.u.veil)return;
  var t=v.gclk-a.taps[0].at;if(t>.68)return;
  var h=still?0:1-out(t/.52);
  place(g,w.x*16+8,w.y*16+13,0,1);g.scale(1,.44);
  g.globalAlpha*=1-ramp((t-.36)/.32);
  for(var j=0;j<6;j++){
    var r=j*pi/3;
    place(g,cos(r)*10*h,sin(r)*10*h,r+(j%2?1:-1)*h*.44,1);
    poly(g,ink,[0,0,14,-8,18,-2,15,9]);
    poly(g,'#976262',[1,0,13,-6,16,-2,14,7]);
    poly(g,'#ffbf95',[2,0,12,-6,15,-2,12,-3,7,0]);
    poly(g,aqua,[0,0,7,2,14,7,7,4]);g.restore();
  }
  g.restore();
}});
// 회복 박자마다 양옆에서 수선 장갑이 번갈아 조각을 박는다. 한꺼번에 여러 번 고치면 마지막 손만 보인다.
function tap(g,a,v,i,small){
  var b=a.taps[i],d=b?v.gclk-b.at:v.gclk-a.at-a.plan[i];
  if(d<-.14||d>.19)return;
  var side=(i%2?1:-1),q=b?out(d/.19):ramp(-d/.14),turn=(i%3-1)*.45;
  var x=17+q*23,y=-5+q*turn*24;
  place(g,0,0,turn,1);g.scale(-side,1);
  g.globalAlpha*=1-q*q;
  if(!small){
    stroke(g,-x-25,y*1.4-6,-x+4,y-2,-4,6,wine,pink);
    stroke(g,-x-31,y*1.4+2,-x+5,y+1,6,5,rose,white);
  }
  place(g,-x,y,0,(a.big?1.13:.96)*(1+.14*(1-q)));
  glove(g,a.big);g.restore();
  if(b){
    spark(g,-10,-6,1.3*(1-q));
    if(!small)spark(g,-16,-12,.77*(1-q));
  }
  g.restore();
}
X.kind('joinShield',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w||w.gone||w.u.dead||w.u.veil)return;
  var still=v.calmN,small=M.compact(v),n=a.taps.length,t=v.gclk-a.at,d=a.end==null?0:v.gclk-a.end;
  if(d>.67)return;
  var close=still?0:ramp((d-.27)/.36),k=still?1:out((t+.06)/.22);
  var x=w.x*16+8+a.side*(small?32:47)*(1-close)-a.s*6*close;
  var y=w.y*16+6-(small?15:26)*(1-close);
  var size=(small?.63:a.big?1.08:.92)*(1-close*.68);
  var done=a.end!=null,build=n/a.plan.length;
  place(g,x,y,0,size*k);g.globalAlpha*=1-ramp((d-.39)/.28);
  if(a.patient&&t<.46&&!small){
    var r=v.vu[a.patient];
    if(r&&!r.gone&&!r.u.dead&&!r.u.veil){
      var dx=(r.x*16+8-x)/(size*k),dy=(r.y*16+9-y)/(size*k);
      g.save();g.globalAlpha*=1-ramp((t-.2)/.26);
      stroke(g,0,0,dx,dy,-20*a.side,4,rose,white);spark(g,dx,dy,1);g.restore();
    }
  }
  var lock=still?1:done?out((d+.02)/.12):0;
  var spread=still?0:(1-lock)*(3+8*(1-build));
  place(g,0,0,still?0:(1-build)*.62,1);shield(g,a.big,spread,lock,small);g.restore();
  if(!still){
    if(n<a.plan.length)tap(g,a,v,n,small);
    if(n)tap(g,a,v,n-1,small);
  }
  if(done&&d<.37){
    for(var j=0;j<(small?3:6);j++){
      var a0=2*pi*j/(small?3:6),z=still?19:15+11*out(d/.37);
      spark(g,z*cos(a0),z*sin(a0),still?.7:sin(pi*d/.37));
    }
  }
  g.restore();
}});
M.solo.josuke={floor:0,delay:.18,span:.75,
  scene:function(g,p){
    var a=p.joinery;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.x,a.y+2,a.x+45*a.side,a.y-26,19*a.side,6,wine,pink);
  },
  draw:function(g,p,t,v){
    var a=p.joinery;if(!a||a.cut||a.end==null)return;
    var w=v.vu[a.id];if(!w||w.gone||w.u.dead||w.u.veil)return;
    // 각성 뒤에는 여덟 조각의 금박이 회복 수만큼 내려앉는다.
    for(var j=0;j<a.taps.length;j++){
      var u=sat(t*1.31-.04*j),x=w.x*16+8+a.side*46*(1-u)-a.s*6*u,y=w.y*16-20+28*u;
      var r=j*.78;
      place(g,x+cos(r)*22*sin(pi*u),y+sin(r)*26*sin(pi*u),r+u*pi,sin(pi*u));
      poly(g,gold,[0,-6,3,0,0,6,-3,0]);poly(g,white,[0,-6,0,4,-3,0]);g.restore();
    }
  }
};
})(DS);
