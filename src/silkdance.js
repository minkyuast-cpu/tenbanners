// 선녀. 두 손의 끝에서 이어지는 비단과 치맛자락이 몸보다 늦게 방향을 바꾼다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,stamp=P.stamps(true);
var ink='#351b40',red='#bb255d',pink='#ff83ae',peach='#ffd3c1',ivory='#fffce7',gold='#ffcb62',jade='#157d87',mint='#8dffe1',blue='#405695';
// 고리로 틀어 올린 머리와 비녀. 팔, 허리, 고개가 따로 기울어야 춤의 방향이 보인다.
function head(g,big){
  for(var s=-1;s<=1;s+=2){
    g.beginPath();g.ellipse(6*s,-9,4,5,.5*s,0,2*pi);
    g.strokeStyle=ink;g.lineWidth=3;g.stroke();
  }
  oval(g,0,0,8,9,ink);oval(g,0,2,6,6,peach);
  poly(g,ink,[-7,2,-5,-5,5,-5,7,1,1,-3,-2,0]);
  poly(g,gold,[-11,-7,11,-8,10,-6,-11,-6]);
  poly(g,big?gold:pink,[-4,-7,-5,-12,-2,-10,0,-14,2,-10,5,-12,4,-7]);
  oval(g,0,-8,1.5,1.5,red);
  for(s=-1;s<=1;s+=2)oval(g,2.6*s,2,1.1,.65,ink);
}
function fan(g){
  for(var j=-2;j<=2;j++){
    place(g,0,0,j*.42,1);
    poly(g,red,[0,0,-4,-16,0,-19,4,-16]);
    poly(g,pink,[0,0,-4,-14,0,-17,4,-14]);
    poly(g,ivory,[0,0,-3,-10,0,-13,3,-10]);
    poly(g,gold,[-.8,0,0,-15,.8,0]);g.restore();
  }
}
// 세 번의 잔타마다 한 폭씩 뒤로 넘긴다. 마지막에 어깨를 펴서 세 폭을 한 날개로 잇는다.
function feather(g){
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(19,-37,60,-43,81,-26);
  g.bezierCurveTo(62,-26,56,-5,37,-2);g.quadraticCurveTo(22,-1,0,4);
  g.lineWidth=3;g.strokeStyle=blue;g.stroke();g.fillStyle='#dedaff';g.fill();
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(35,-37,79,-26);
  g.bezierCurveTo(53,-26,48,-5,0,0);g.fillStyle=ivory;g.fill();
  stroke(g,4,0,65,-25,-9,2.5,pink,gold);
}
function wings(g,a,t,open,calm){
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-8,0,1);g.scale(s,1);
    for(var j=0;j<3&&j<a.n;j++){
      var h=calm?1:out((t-a.times[j])*7);
      place(g,0,0,.76-.18*j-.39*open+.45*(1-h),(.38+.12*j+.32*open)*(.5+.5*h));
      stamp(g,'wing',-3,-39,90,46,feather);g.restore();
    }
    g.restore();
  }
}
function dance(g,a,t,d,small,calm){
  var big=a.big,open=a.fin?(calm?1:out(.23+d*5)):0,turn=calm?.26:sin(7*t-1);
  var up=calm?1:out(t*6),lift=a.fin&&!calm?ramp((d-.17)*1.55):0;
  var size=(big?.78+.17*open:.68+.2*open)*(.76+.24*up);
  place(g,(big?14:9)*turn,-9-10*up-4*open-7*lift,turn*.13,size);
  if(big)wings(g,a,t,open,calm);
  var swing=calm?0:sin(t*7-2.3),w=13+13*open,c=-10*swing;
  g.beginPath();g.moveTo(-5,-2);g.quadraticCurveTo(c-8,16,c-w,22);
  g.quadraticCurveTo(c,33,c+w,21);g.quadraticCurveTo(c+7,14,5,-2);
  g.fillStyle=red;g.fill();
  poly(g,pink,[-4,0,c-w*.77,23,c,27,c+w*.8,22,4,0]);
  poly(g,peach,[-1,0,c-9,25,c+1,27,2,0]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var r=.9*(1-open)-.07+s*.54*turn+.2*lift, x=33*cos(r),y=-9+33*sin(r);
    // 곡선의 시작은 손목에 고정한다. 느리게 따라온 끝이 반대편 치마까지 한 번에 감긴다.
    var z=calm?0:sin(t*7+s),h=42+s*13+6*z+8*lift,l=30+open*36+9*z;
    g.beginPath();g.moveTo(x,y);
    g.bezierCurveTo(l+18,y-7,l+22,h+18*s,4,h);
    g.bezierCurveTo(-19,h-5*s,-l+16,h-31*s,-l,h-17*s+14*swing);
    g.lineWidth=10;g.strokeStyle=s===1?red:jade;g.stroke();
    g.lineWidth=7.5;g.strokeStyle=s===1?pink:mint;g.stroke();
    if(!small){g.translate(0,-2);g.lineWidth=1.6;g.strokeStyle=ivory;g.stroke();g.translate(0,2);}
    place(g,0,-9,r,1);
    poly(g,ivory,[1,-3,17,-6,31,-7,34,8,18,7,5,5]);
    poly(g,jade,[27,-7,31,-7,34,8,30,8]);
    if(!big){
      place(g,35,0,.84-.35*open,.7+.3*open);g.scale(.18+.82*open,1);
      stamp(g,'fan',-18,-20,36,21,fan);g.restore();
    }
    oval(g,34,0,3,2,peach);g.restore();g.restore();
  }
  poly(g,ivory,[-6,-13,6,-13,5,2,-5,2]);
  poly(g,blue,[-6,-13,0,-7,6,-13,0,-3]);
  stroke(g,-2,-4,9-11*turn,15,7,5,red,gold);
  place(g,0,-19,-.25*turn,1);stamp(g,'head'+big,-13,-17,26,27,head,big);g.restore();
  g.restore();
}
function contact(g){
  stroke(g,-11,6,10,-5,8,5,red,ivory);
  stroke(g,-7,7,13,-7,9,2,gold,ivory);
}
function contacts(g,a,d){
  g.save();g.globalAlpha*=1-ramp((d-.05)/.18);
  for(var j=0;j<a.hits.length;j++){
    var h=a.hits[j];
    place(g,h[0],h[1]+3,a.n%2?.45:-.45,a.fin?1.28:.9);
    stamp(g,'hit',-13,-10,28,21,contact);g.restore();
  }
  g.restore();
}
// 회복과 비행의 표시는 실제로 받은 동료에게만 붙인다. 같은 모양은 한 번만 그린다.
function gift(g,air){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(air){
      stroke(g,6,0,16,-10,-6,5,blue,ivory);
      stroke(g,6,0,15,-4,-4,4,gold,ivory);
    }else{
      stroke(g,0,2,10,-6,5,4,jade,mint);
      stroke(g,0,3,12,-2,6,2,mint,ivory);
    }
    g.restore();
  }
  if(!air)poly(g,mint,[-1,-2,1,-2,1,0,3,0,3,2,1,2,1,4,-1,4,-1,2,-3,2,-3,0,-1,0]);
}
function gifts(g,v,ids,d,air){
  var k=v.calmN?1:out(d*3.7);
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+(air?10-5*k:15),0,.6+.4*k);
    stamp(g,air?'air':'heal',-18,-13,36,20,gift,air);g.restore();
  }
}
X.kind('silkDance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(v.sim.result||a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,small=M.compactCast(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.67)/.45);
    place(g,a.x*16+8,a.y*16+8,0,1);
    if(M.visibleCaster(v,a))dance(g,a,t,d,small,v.calmN);
    if(a.n&&d<.23)contacts(g,a,d);
    g.restore();
    if(a.fin){gifts(g,v,a.heals,d,false);gifts(g,v,a.air,d,true);}
  }finally{g.restore();}
}});
// 거리만으로 짐작하면 체력이 가득한 동료에게도 회복 꽃이 붙는다. 마지막 박자 뒤의 사건만 읽는다.
D.silkGifts=function(c,events,i){
  var a=c.silk;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='heal'&&e.v>0&&!e.drain){
      var w=c.V.vu[e.id];
      if(w&&w.u.side===c.u.side&&a.heals.indexOf(e.id)<0)a.heals.push(e.id);
    }
    if(e.t==='wiMark'&&e.k==='aloft'&&e.id===c.u.id)a.air=e.ids.slice();
  }
};
function tap(c,last){
  var a=c.silk;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.hits=[];
  a.x=c.u.x;a.y=c.u.y;
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  c.sfx('swoosh');
  if(last){
    c.boom('heal').light(a.x,a.y,39,pink,.58,.38);
    if(!c.calm)c.shake(a.big?.2:.12).stop(.036);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seonnyeo',big),{tier:big?5:4,guest:'seonnyeo',own:1,
    motion:big?'날개옷이 펼쳐지고 동료가 날아오른다':'두 부채를 펼쳐 긴 소매로 춤추기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(big?1.24:.73).castPose(pink).sfx('chant');
      var a=M.bindCast(c,'silk',null,{big:big,x:c.ux,y:c.uy,mark:c.V.gclk,n:0,fin:false,
        cancel:false,times:[],heals:[],air:[],hits:[]});
      M.windup(c,'rise',big?.76:.35,4);
      c.fx('silkDance',{a:a,dur:c.S.beats[0]+1.23});
    },pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:function(c){
      c.silk.cancel=true;
      M.cancelCast(c);
    }
  });
});
// 날개옷을 들어 올린 뒤 두 소매가 발밑에서 큰 꽃으로 풀린다.
M.solo.seonnyeo={delay:.48,span:.96,floor:1,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-17,p.y+4,p.x+17,p.y+4,9,4,pink,ivory);
  },
  draw:function(g,p,t,v){
    var a=p.silk;if(!a||!a.fin||!M.visibleCaster(v,a))return;
    place(g,a.x*16+8,a.y*16+17,0,1);g.scale(1,.5);
    var r=72*out(t*2.5);
    for(var i=0;i<8;i++){
      place(g,0,0,pi*i/4+.38*t,r/72);
      g.beginPath();g.moveTo(0,0);g.bezierCurveTo(93,-41,93,41,0,0);
      g.lineWidth=10-5*t;g.strokeStyle=i%2?ivory:i%4?pink:mint;g.stroke();
      g.restore();
    }
    g.restore();
  }
};
})(DS);
