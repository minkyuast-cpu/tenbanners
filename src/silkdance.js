// 선녀. 속공은 쥐었던 꽃부채를 펼치고, 날개옷은 세 번 수놓은 뒤 소매를 풀어 동료를 띄운다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,oval=P.oval,stroke=P.stroke,poly=P.poly,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#472044',red='#c3376b',pink='#ff86ac',peach='#ffd3c1',ivory='#fffce7',gold='#ffcb62',jade='#169996',mint='#8dffe1',blue='#405695';
// 마디마다 다른 폭으로 접은 부채. 살 끝의 매화가 한 바퀴 돌아 발밑으로 떨어진다.
function blossom(g,x,y,r,k){
  place(g,x,y,r,k);
  for(var j=0;j<5;j++){g.rotate(2*pi/5);oval(g,0,-2,1.65,2,pink);oval(g,0,-2.9,1.1,1,peach);}
  oval(g,0,0,1.3,1.3,gold);g.restore();
}
function fan(g,q,t,small){
  var w=.09+.24*q;
  for(var j=-3;j<=3;j++){
    place(g,0,0,w*j,1);
    var b=32*Math.tan(w/2);
    poly(g,red,[0,0,-b,-30,0,-33,b,-30]);
    poly(g,j%2?pink:peach,[0,0,-b,-28,0,-31,b,-28]);
    poly(g,ivory,[0,0,-b*.63,-17,0,-20,b*.63,-17]);
    stroke(g,0,0,0,-26,.5,1.6,ink,gold);
    if(!small&&j%2)blossom(g,0,-24,t,.77);
    g.restore();
  }
  oval(g,0,0,3,3,ink);oval(g,0,0,2,2,gold);
  stroke(g,0,0,-9,17,6,2.5,red,pink);
  poly(g,red,[-8,15,-9,24,-15,21]);oval(g,-9,16,2,2,gold);
}
// 날개옷의 늘어진 끝과 금실. 소매가 방향을 바꾸고 나서 한 박자 늦게 따라온다.
function train(g,k,t,big){
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(14,-34*k,29,15*k,45,-13*k);
  g.bezierCurveTo(40,24*k,13,-17*k,0,0);
  g.fillStyle=big?jade:red;g.fill();g.lineWidth=1;g.strokeStyle=gold;g.stroke();
  stroke(g,1,0,23,-3*k,-17*k,5,big?mint:pink,ivory);
  stroke(g,21,-3*k,45,-13*k,19*k,5,big?mint:peach,ivory);
  if(t>0)blossom(g,11,-9*k,t,.69);
}
function mantle(g,a,t,d,small,calm){
  var q=calm?1:out(t*8),u=a.fin?(calm?1:out(d*4)):0;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(a.big){
      place(g,6,-6,-.7+.46*q-.55*u,.74+.26*q);
      for(var j=0;j<=Math.min(3,a.n);j++){
        var f=calm||!j?1:out((t-a.times[j-1])/.16);
        place(g,0,0,(-.94+j*.43)*f,.6+.4*f);
        var l=42+6*sin(j);
        stroke(g,0,0,l,0,-13,14,blue,ivory);
        stroke(g,1,-1,l-1,-1,-12,11,j===3?pink:j===2?gold:mint,ivory);
        if(!small)stroke(g,5,-2,l-2,-1,-10,1.8,gold,ivory);
        g.restore();
      }
      g.restore();
      place(g,6,-4,.82-.25*q-.55*u,1.16);
      train(g,calm?1:.92+.33*sin(8*t),small?0:t,true);g.restore();
    }else{
      var spin=calm?0:sin(d*6);
      place(g,8+23*u,-4-11*u-6*s*spin,.88-.49*u+s*spin*.43,.65+.35*q);
      fan(g,.08+.92*u,t,small);
      g.restore();
      if(a.fin&&!small){place(g,3,4,.35+.22*spin,1);train(g,.73,t,false);g.restore();}
    }
    g.restore();
  }
}
// 타격의 색과 비행·회복의 색을 구분한다. 체력 줄은 비워 둔다.
function contacts(g,a,d,small,calm){
  var u=calm?1:out(d/.2);
  g.save();g.globalAlpha*=1-ramp((d-.05)/.24);
  for(var j=0;j<a.hits.length;j++){
    var h=a.hits[j];
    place(g,h[0],h[1]+3,a.n%2?.45:-.45,1);
    stroke(g,-11,6,10,-5,8,5,red,ivory);
    if(!small)stroke(g,-7,7,13,-7,9,2,gold,ivory);
    blossom(g,9+4*u,-2-5*u,u,.87);g.restore();
  }
  g.restore();
}
function gifts(g,v,a,d,small){
  var k=v.calmN?1:out(d*3.7),w,i,s;
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    for(s=-1;s<=1;s+=2){
      stroke(g,0,2,10*s,-6*k,5*s,4,jade,mint);
      if(!small)stroke(g,0,3,12*s,-2*k,6*s,2,mint,ivory);
    }
    poly(g,mint,[-1,-2,1,-2,1,0,3,0,3,2,1,2,1,4,-1,4,-1,2,-3,2,-3,0,-1,0]);g.restore();
  }
  for(i=0;i<a.air.length;i++){
    w=v.vu[a.air[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    for(s=-1;s<=1;s+=2){
      place(g,w.x*16+8+s*6,w.y*16+10-5*k,0,1);g.scale(s,1);
      stroke(g,0,0,10,-10*k,-6,5,blue,ivory);
      stroke(g,0,0,9,-4*k,-4,4,gold,ivory);g.restore();
    }
  }
}
X.kind('silkDance',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,small=v.lite||v.lowFx||v.calmN||v.fxK<1;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.42)/.49);
    place(g,a.x*16+8,a.y*16+8,0,1);
    g.save();if(a.fin)g.globalAlpha*=1-ramp((d-.23)/.47);
    mantle(g,a,t,d,small,v.calmN);g.restore();
    if(!small&&a.fin)for(var i=0;i<8;i++){
      var k=ramp((d-.04*i)/.71);
      blossom(g,(i%2?1:-1)*(30+i*3+9*sin(k*6)),-26+57*k,i+5*k,(1-k)*.9);
    }
    if(a.n)contacts(g,a,d,small,v.calmN);
    g.restore();
    if(a.fin)gifts(g,v,a,d,small);
  }finally{g.restore();}
}});
// 거리만으로 짐작하면 체력이 가득한 동료에게도 회복 꽃이 붙는다. 마지막 박자 뒤의 사건만 읽는다.
D.silkGifts=function(c,events,i){
  var a=c.silk;
  while(++i<events.length){
    var e=events[i];
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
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
    motion:big?'날개옷이 펼쳐지고 동료가 날아오른다':'꽃부채 두 자루 펼치기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var a=c.silk={big:big,x:c.ux,y:c.uy,at:c.V.gclk,mark:c.V.gclk,n:0,fin:false,
        cancel:false,times:[],heals:[],air:[],hits:[]};
      c.dim(big?.87:.42).castPose(pink).sfx('chant');
      if(!c.calm){c.pose('rise',big?.76:.35,4);a.pose=c.v&&c.v.skp;}
      c.fx('silkDance',{a:a,dur:c.S.beats[0]+.96});
    },pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:function(c){
      c.silk.cancel=true;
      if(c.v&&c.v.skp===c.silk.pose)c.v.skp=null;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 큰 옷은 사람 뒤로, 작은 고름만 위로. 날개가 접히며 남긴 저고리가 하늘로 오른다.
M.solo.seonnyeo={delay:.11,span:.94,floor:1,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.x,p.y+6,0,.73);blossom(g,0,0,p.t*3,1.5);g.restore();
  },
  draw:function(g,p,t){
    var q=out(t*3),u=ramp((t-.25)/.75),b=sin(t*7);
    place(g,p.x,p.y-18-17*u,.08*b,.57+.28*q);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);g.rotate(-.12-.39*q+.25*u);
      train(g,.8+.18*s*b,t,true);
      poly(g,ivory,[2,-6,18,-7,24,-10,24,1,11,5,3,4]);
      poly(g,pink,[20,-8,24,-10,24,1,20,2]);g.restore();
    }
    poly(g,red,[-5,1,5,1,16,19,2,22,-15,18]);
    poly(g,pink,[-4,2,4,2,13,18,1,20,-12,17]);
    stroke(g,-11,17,14,18,5,2,gold,ivory);
    poly(g,ivory,[-6,-7,6,-7,5,4,-5,4]);
    poly(g,blue,[-4,-7,0,-2,5,-7,0,1]);
    stroke(g,0,0,5+4*b,14,5,4,red,pink);
    blossom(g,-2,1,t,.87);g.restore();
  }
};
})(DS);
