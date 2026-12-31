// 신호탄 작전. 초록 연기를 타고 날아간 탄이 터지면 실제로 합류한 병사의 칼만 뽑힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,stamp=P.stamps(true);
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#10223c',steel='#447497',pale='#b3edff',snow='#ffffec',bronze='#ad492e',gold='#ffb236',sun='#fff588';
var pine='#124754',leaf='#13a674',lime='#a5ff63',sea='#0cd9d3',rose='#ff4555';
function read(c,events,i){
  var a=c.signal,v=c.V,e=events[i],b={at:v.gclk,blade:e.i===1,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    // spawn은 아직 화면에 반영되기 전이다. 예전 시전의 병사가 섞이지 않도록 이번 사건의 번호만 쓴다.
    if(h.t==='wiSummonAt'&&h.id===a.id){
      a.call=b.at;a.x=h.x*16+8;a.y=h.y*16+8;
      for(var j=0;j<h.ids.length;j++){
        var u=v.sim.byId[h.ids[j]];
        if(u&&u.owner===a.id&&u.role==='summon'&&u.type==='m_sword'&&u.side===c.u.side)a.crew.push(u.id);
      }
      continue;
    }
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0&&(!h.series||h.series===c.qid))b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id});
    if(e.last&&h.t==='status'&&h.s==='mark'&&M.activeStatus(c,w,events,i,a.power)){
      a.marks.push({id:h.id,sign:w.u.st.mark});
      M.clasp(c,w,'st','mark',tag);
    }
  }
  if(a.call===b.at&&e.i===0&&e.t==='beat')c.boom('boom').shake(.09);
  if(!b.hits.length)return;
  if(e.last)c.boom('quakeHit').stop(a.big?.06:.043).shake(a.big?.27:.17);
  else if(b.blade)c.sfx('soroCut');
  else if(e.t==='ultPulse')c.sfx('arrow');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('odysseus',big),{guest:'odysseus',tier:big?5:4,own:1,
    motion:big?'신호탄 세 발과 네 자루 칼':'초록 신호탄에 맞춰 세 칼 뽑기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.34).castPose(big?sea:lime).sfx('arrow');
      var q=(c.V.sim.sq||[]).find(function(z){return z.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'signal',read,{big:big,power:mark.p,ox:c.ux*16+8,oy:c.uy*16+4,x:x*16+8,y:y*16+8,
        s:x===c.ux?(c.u.face<0?-1:1):x<c.ux?-1:1,plan:M.beatTimes(c.S),taps:[],crew:[],marks:[]});
      if(c.on||c.vis(x,y)){
        c.fx('signalBed',{a:a,dur:c.e.dur+.77});
        c.fx('signalFire',{a:a,dur:c.e.dur+.81});
      }
    },cancel:M.cancelCast
  });
});
function flare(g,x,y,r,c){
  place(g,x,y,0,r);stamp(g,'f'+c,-13,-10,26,20,star,c);g.restore();
}
function star(g,c){
  poly(g,c,[-12,0,-3,-1,-5,-5,-1,-2,0,-9,1,-2,5,-5,3,-1,12,0,3,1,5,5,1,2,0,9,-1,2,-5,5,-3,1]);
  poly(g,snow,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);
}
// 연기는 꼬리에서 옅게 번지고, 터질 때에는 바람을 맞은 바깥쪽부터 흰 김으로 식는다.
function cloud(g,hue){
  var hot=hue===gold,cold=hue===sea;
  var base=hot?'#994933':cold?'#314968':pine,mid=hot?'#ed9161':cold?'#53a2ba':'#69b381';
  var light=hot?'#ffdc94':cold?'#a9ece1':'#d2f794';
  g.fillStyle=base;g.beginPath();g.moveTo(-16,4);
  g.quadraticCurveTo(-10,2,-11,-3);g.quadraticCurveTo(-9,-10,-3,-8);
  g.bezierCurveTo(3,-17,11,-8,9,-5);g.quadraticCurveTo(17,-6,13,3);
  g.quadraticCurveTo(12,7,8,6);g.quadraticCurveTo(6,11,1,8);
  g.quadraticCurveTo(-5,5,-9,9);g.quadraticCurveTo(-6,3,-16,4);g.fill();
  P.oval(g,3,-3,7,7,mid);P.oval(g,-5,-2,6,5,mid);
  P.oval(g,10,0,4,4,mid);P.oval(g,3,3,5,4,mid);
  P.oval(g,-5,-4,5,4,light);P.oval(g,3,-6,6,5,light);
  P.oval(g,9,-2,4,3,light);
  stroke(g,-4,-6,9,-6,-10,3,light,snow);
  stroke(g,-14,3,-3,-5,-5,4,light,snow);
  stroke(g,1,4,9,-3,4,3,base,mid);
}
function smoke(g,x,y,r,z,hue){
  place(g,x,y,r,z);stamp(g,'c'+hue,-17,-13,33,25,cloud,hue);g.restore();
}
// 세 발의 높이와 옆바람을 다르게 잡아 짧은 거리에서도 궤적이 갈라진다.
// 도감 위쪽 여백에 맞추되 시전자가 움직여도 발사한 자리에서 날아간다.
function flight(g,a,j,t,small,still,room){
  var start=a.big?j*.043:0,span=a.plan[j]-start,hit=a.taps[j];
  var d=hit?t+a.at-hit.at:0;
  if(t<start||d>.43||still&&hit)return;
  var u=still?.58:hit?1:Math.min(.974,(t-start)/span);
  var dx=a.x-a.ox,dy=a.y-a.oy,h=room*(a.big?.57+.215*j:.94),n=small?7:12;
  var drift=a.s*(a.big?16-j*12:10),hue=a.big?(j===1?gold:sea):lime;
  var x,y,q;
  for(var i=0;i<=n;i++){
    q=u*i/n;
    var age=still?.09:t-start-q*span,k=1-ramp(age/.57);
    x=a.ox+dx*q+4*drift*q*(1-q);y=a.oy+dy*q-4*h*q*(1-q);
    if(k>0){
      g.save();g.globalAlpha*=k*(.36+.52*q);
      smoke(g,x+a.s*age*14,y-age*15,2*q-1,(.26+.5*(1-k))*(a.big?.96:1.2),hue);g.restore();
    }
  }
  // 한 줄로 이어 그려 탄 끝은 밝고 지나간 자리는 가늘다.
  q=Math.max(0,u-.54);
  var x0=a.ox+dx*q+4*drift*q*(1-q),y0=a.oy+dy*q-4*h*q*(1-q);
  g.save();g.globalAlpha*=1-ramp(d/.34);
  g.beginPath();g.moveTo(x0,y0);
  g.quadraticCurveTo(x0+(u-q)*(.5*dx+2*drift*(1-2*q)),y0+(u-q)*(.5*dy-2*h*(1-2*q)),x,y);
  g.strokeStyle=hue;g.lineWidth=a.big?3:5;g.stroke();g.strokeStyle=snow;g.lineWidth=1.35;g.stroke();g.restore();
  if(hit)return;
  place(g,x,y,Math.atan2(dy+4*h*(2*u-1),dx+4*drift*(1-2*u)),small?.83:1.05);
  poly(g,hue,[-22,0,-10,-3,-4,-2,-4,2,-10,3]);
  poly(g,snow,[-16,0,-5,-1,-5,1]);
  poly(g,ink,[-10,-4,-5,-4,-5,-3,1,-3,3,0,1,3,-5,3,-5,4,-10,4]);
  g.fillStyle=gold;g.fillRect(-9,-3,3,6);g.fillStyle=bronze;g.fillRect(-9,1,3,2);
  g.fillStyle=sun;g.fillRect(-9,-3,3,1);g.fillStyle=hue;g.fillRect(-5,-2,5,4);
  g.fillStyle=snow;g.fillRect(-4,-2,4,1);flare(g,2,0,1.16,hue);g.restore();
}
// 사선으로 벌어진 날밑, 손잡이 끝에 신호탄과 같은 색의 짧은 천.
function sword(g,big){
  var hue=big?sea:lime;
  poly(g,ink,[-9,-2,1,-2,4,-4,21,-3,30,0,21,3,4,4,1,2,-9,2]);
  poly(g,steel,[2,-1,5,-3,21,-2,28,0,21,2,5,3,2,1]);
  poly(g,snow,[3,0,5,-3,21,-2,28,0,20,-.5]);
  poly(g,pale,[3,1,18,1,27,0,20,2,5,3]);
  poly(g,ink,[-3,-2,4,-8,4,-4,2,0,4,4,4,8,-3,2]);
  poly(g,gold,[-2,-1,3,-6,1,0,3,6,-2,1]);
  g.fillStyle=gold;g.fillRect(-9,-2,2,4);
  g.fillStyle=sun;g.fillRect(-6,-1,1,2);g.fillRect(-4,-1,1,2);
  poly(g,hue,[-9,-1,-12,-6,-19,-8,-15,-4,-17,0,-12,-1,-9,1]);
}
function soldier(a,v,i){
  var w=v.vu[a.crew[i]];
  return w&&!w.gone&&!w.u.veil&&!w.u.dead&&w.u.life>0&&w.u.owner===a.id?w:null;
}
function blades(g,a,v,small){
  if(a.call==null)return;
  var age=v.gclk-a.call,last=a.end!=null,d=last?v.gclk-a.end:0;
  if(d>.47)return;
  var k=v.calmN?.28:last?1:ramp(1-(a.at+a.plan[a.plan.length-1]-v.gclk)/.17);
  var back=v.calmN?0:out(d/.44);
  for(var i=0;i<a.crew.length;i++){
    var w=soldier(a,v,i);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+8,r=Math.atan2(a.y-y,a.x-x);
    var z=small?.53:a.big?.93:.79,side=i%2?1:-1;
    var u=v.calmN?1:out((age-.018*i)/.14);
    var reach=(Math.hypot(a.y-y,a.x-x)+11+5*u)*(1-k)+k*24*z;
    var angle=side*(1-k)*(.85-.32*u)+side*.64*back;
    place(g,a.x,a.y,r,1);g.globalAlpha*=(1-ramp(d/.47))*(.25+.75*u);
    g.translate(-reach,0);g.rotate(angle);
    if(!v.calmN)stroke(g,4,0,28,-side*(12+20*k),side*16,8,a.big?sea:leaf,snow);
    g.scale(z,z);stamp(g,a.big?'s4':'s3',-20,-9,51,18,sword,a.big);
    if(!small)flare(g,18+u*3,-2,.52,snow);g.restore();
  }
}
// 병사가 닿은 때 연기가 위로 솟는다. 마지막 칼질에 양옆으로 찢어지면서 자리를 비운다.
function spray(g,a,v,small,room){
  if(a.call==null)return;
  var d=v.gclk-a.call,n=a.big?2:1,age=a.end==null?0:v.gclk-a.end;
  if(d>.87||age>.35)return;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=.83*(1-ramp(age/.35));
  for(var i=-n;i<=n;i++){
    var side=i/n,hue=a.big?(i%2?gold:sea):lime;
    var t=v.calmN?.31:d,wind=14*t+5*sin(i*4+t*7);
    var k=out((t-.018*Math.abs(i))/(.39+.08*sin(i*2)));
    var dx=side*(a.big?54:41)*k+wind*k,dy=-room*(1-side*side*.42+side*.12)*k;
    var x=dx,y=dy+(i?16:5)*k*k;
    if(!small)stroke(g,0,-4,x,y,10*side,5,hue,snow);
    var count=small?4:8;
    for(var l=0;l<count;l++){
      var f=(l+.34*sin(i*2+l*5))/count,r=3*i+l*2.17,toss=v.calmN?0:side*30*out(age/.32);
      var px=dx*f+toss+f*(1-f)*wind*3,py=dy*f+(i?16:5)*f*f*k*k;
      var z=.28+.47*f+.19*cos(r+t*5);
      g.save();g.globalAlpha*=.56+.28*cos(r);
      smoke(g,px+4*sin(r),py+2*cos(r),r+t*3,z,hue);
      g.restore();
    }
    flare(g,x,y,1.24-.45*Math.abs(side),hue);
  }
  g.restore();
}
// 양옆으로 터지는 뜨거운 공기. 밀려난 흙은 낮게 깔리고 그 위로 찢어진 김이 휘말린다.
function gust(g,hue){
  poly(g,pine,[-50,0,-17,-7,-25,-14,2,-7,16,-12,6,-5,30,-6,9,1,22,4,-2,5,-18,9,-12,4]);
  poly(g,hue,[-42,0,-10,-5,-16,-9,2,-6,11,-9,5,-4,28,-6,-5,4,-14,7,-10,3]);
  poly(g,snow,[-46,0,-7,-3,14,-3,-5,2,-2,0]);
  stroke(g,-35,6,24,2,6,3,hue,snow);
}
function streak(g){
  stroke(g,-40,-4,18,-24,-11,3.6,gold,snow);
  stroke(g,-23,-5,12,2,10,2,sun,snow);
}
function burst(g,hue){
  for(var i=0;i<12;i++){
    place(g,0,0,i*pi/6,i%2?.66:.98);
    poly(g,gold,[0,-12,15,-4,39+i%3*4,0,8,6,0,10]);
    poly(g,sun,[0,-10,9,-4,36,0,10,4,0,11]);g.restore();
  }
  P.oval(g,0,0,18,16,snow);
  stroke(g,-48,0,48,0,-7,9,snow,hue);
}
function blast(g,a,v,d){
  if(d>.72||!a.taps[a.taps.length-1].hits.length)return;
  var still=v.calmN,small=M.compact(v),hue=a.big?sea:lime;
  var k=still?.66:out(d/.49),r=(a.big?84:64)*(.14+.86*k);
  place(g,a.x,a.y+5,0,1);g.globalAlpha*=(still?.64:.95)*(1-ramp((d-.26)/.46));
  if(!still&&d<.26){
    place(g,0,-6,0,(a.big?1.38:1.06)*(.42+out(d/.21)));g.scale(1,.77);
    g.globalAlpha*=1-ramp(d/.26);stamp(g,'burst'+hue,-50,-50,100,100,burst,hue);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,.055,1);g.scale(s,1);
    // 바닥의 얇은 바람은 먼저 나아가고, 각성의 두 번째 폭압은 그 위를 사선으로 찢는다.
    var b=still?.46:ramp(d/.55);
    stroke(g,6+32*b,0,r+19,6-23*b,33,10-6*b,pine,snow);
    stroke(g,3+18*b,2,r*.9,12,20,5-3*b,bronze,sun);
    var count=small?2:a.big?4:3;
    for(var i=0;i<count;i++){
      var j=i+s*3,high=i===3,u=high?(still?.58:out((d-.105)/.38)):k;
      if(!u)continue;
      var turn=high?-.87:i===0?-.38:i===1?.03:.37;
      var len=high?u*68:r*(.87+.15*sin(4*j));
      place(g,0,0,turn+.07*sin(j*9),1);
      place(g,len*.91,0,0,.78+.18*cos(j));g.scale(1.34-.44*b,1.26-b*.5);
      stamp(g,'g'+hue,-51,-15,83,27,gust,hue);g.restore();
      for(var l=0;l<(small?3:6);l++){
        var f=l/6,rot=j*5+l*2.53,sz=(.38+.55*f+.16*cos(rot))*(.77+.57*u);
        var x=len*(.52+.45*f)+sin(rot)*5,y=-u*(8+7*sin(rot)-4*f)-b*17;
        g.save();g.globalAlpha*=.52+.44*f;
        smoke(g,x,y,rot*.4+.82*u,sz,l%3?gold:hue);
        g.restore();
      }
      if(!small){
        place(g,len,0,0,1);g.scale(.52+len/124,.68+.79*b);
        stamp(g,'streak',-41,-28,60,37,streak);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
function aim(g,hue){
  poly(g,pine,[-5,0,2,-6,2,-2,5,0,2,2,2,6]);
  poly(g,hue,[-3,0,1,-4,0,-1,3,0,1,1,1,4]);
}
function step(g,hue){
  P.oval(g,0,0,10,4,pine);P.oval(g,0,0,8,3,hue);P.oval(g,0,0,5,2,ink);
}
X.kind('signalBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var end=a.end==null?0:v.gclk-a.end;
  if(a.end!=null)blast(g,a,v,end);
  var h=v.calmN?1:a.taps.length?1:out((v.gclk-a.at)/a.plan[0]);
  var hue=a.big?sea:lime;
  place(g,a.x,a.y+4,0,1);
  g.globalAlpha*=(1-ramp(end/.68))*.78;
  for(var j=0;j<4;j++){
    place(g,0,0,j*pi/2,1);
    g.translate(26-6*h+(v.calmN?0:7*out(end/.31)),0);
    stamp(g,'a'+hue,-6,-7,12,14,aim,hue);
    g.restore();
  }
  g.restore();
  for(j=0;j<a.crew.length;j++){
    var w=soldier(a,v,j);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    g.globalAlpha*=1-ramp(end/.54);
    stamp(g,'t'+hue,-11,-5,22,10,step,hue);
    g.restore();
  }
}});
function slash(g,hue){
  stroke(g,-30,0,30,0,-4,10,ink,snow);
  stroke(g,-30,0,30,0,-3,8,hue,snow);
}
X.kind('signalFire',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i;
  var room=Math.max(28,Math.min(82,(a.oy+a.y)/2-v.cam.y-13));
  for(i=0;i<(a.big?3:1);i++)flight(g,a,i,still?a.plan[0]*.63:t,small,still,room);
  spray(g,a,v,small,Math.max(28,Math.min(82,a.y-v.cam.y-14)));blades(g,a,v,small);
  for(i=Math.max(0,a.taps.length-(small?1:2));i<a.taps.length;i++){
    var b=a.taps[i],d=v.gclk-b.at;
    if(d>.32)continue;
    var k=still?.31:out(d/.32);
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],r=(i%2?1:-1)*.72;
      place(g,h.x,h.y,r,1);g.globalAlpha*=1-ramp(d/.32);
      if(b.blade){
        var z=13+13*k+(a.end!=null&&!small?(a.big?17:9)*k:0);
        var hue=a.big?gold:lime;
        g.save();g.scale(z/30,1-.83*k);stamp(g,'b'+hue,-31,-9,62,17,slash,hue);g.restore();
        if(a.end!=null&&!small){
          g.save();g.rotate(pi/2);g.scale(z/30,1-.75*k);stamp(g,'red',-31,-9,62,17,slash,rose);g.restore();
        }
      }
      flare(g,0,0,(1.55-k)*(small?.65:1),b.blade?gold:lime);
      g.restore();
    }
  }
}});
// 같은 표식이 있는 동안만 발에 작은 신호 깃을 단다. 체력 막대와 붉은 표식은 비워 둔다.
function tag(g,a,w,v){
  if(v.sim.result)return;
  var t=v.calmN?0:sin((v.gclk-a.end)*6);
  place(g,5,-2,.14*t,.66);
  stamp(g,a.big?'flag4':'flag3',-4,-6,11,9,flag,a.big);g.restore();
}
function flag(g,big){
  poly(g,ink,[-3,-4,6,-5,4,-1,6,2,-3,1]);
  poly(g,rose,[-2,-3,5,-4,3,-1,5,1,-2,0]);
  poly(g,big?sun:lime,[-2,-3,1,-3,-1,0,-2,0]);
}
function pin(g){
  poly(g,ink,[0,0,9,-7,8,-2,15,0,8,2,9,7]);
  poly(g,rose,[1,0,8,-5,6,-1,13,0,6,1,8,5]);
  poly(g,sun,[2,0,6,-2,5,0,6,2]);
}
M.solo.odysseus={floor:0,delay:.09,span:.76,
  scene:function(g,p){
    var a=p.signal;if(!a||a.cut||a.call!=null)return;
    flare(g,a.ox,a.oy,.68,a.big?sea:lime);
  },
  draw:function(g,p,t,v){
    var a=p.signal;if(!a||a.cut||a.end==null||v.sim.result)return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==h.sign||h.sign.t<=0||h.sign.p!==a.power||!w.seam||w.seam.a!==a||!M.worn(v,w,'seam'))continue;
      var k=out(t),x=w.x*16+8,y=w.y*16+14;
      for(var s=-1;s<=1;s+=2){
        place(g,x+s*(24-17*k),y,0,1);g.scale(s,1);
        stamp(g,'pin',-1,-8,17,16,pin);g.restore();
      }
    }
  }
};
})(DS);
