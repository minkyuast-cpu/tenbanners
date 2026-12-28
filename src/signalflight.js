// 신호탄 작전. 초록 연기를 타고 날아간 탄이 터지면 실제로 합류한 병사의 칼만 뽑힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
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
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hits.push({x:w.x*16+8,y:w.y*16+8,id:h.id});
    if(e.last&&h.t==='status'&&h.s==='mark'&&w.u.st.mark&&w.u.st.mark.p===a.power&&(!c.ally||w.u.st.mark.by===a.id)){
      a.marks.push({id:h.id,sign:w.u.st.mark});
      M.clasp(c,w,'st','mark',tag);
    }
  }
  if(a.call===b.at&&e.i===0&&e.t==='beat')c.boom('boom').shake(.09);
  if(!b.hits.length)return;
  if(e.last)c.boom('slash').stop(a.big?.06:.043).shake(a.big?.21:.13);
  else if(b.blade)c.sfx('soroCut');
  else if(e.t==='ultPulse')c.sfx('arrow');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('odysseus',big),{guest:'odysseus',tier:big?5:4,own:1,
    motion:big?'신호탄 세 발과 네 자루 칼':'초록 신호탄에 맞춰 세 칼 뽑기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.64:.77).castPose(big?sea:lime).sfx('arrow');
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
  place(g,x,y,0,r);
  poly(g,c,[-12,0,-3,-1,-5,-5,-1,-2,0,-9,1,-2,5,-5,3,-1,12,0,3,1,5,5,1,2,0,9,-1,2,-5,5,-3,1]);
  poly(g,snow,[-8,0,-1,-1,0,-6,1,-1,8,0,1,1,0,6,-1,1]);
  g.restore();
}
// 바람에 밀리는 연기 한 덩어리. 아래는 묵직하게, 위는 얇은 햇빛만 남긴다.
function smoke(g,x,y,z,col,hi){
  place(g,Math.round(x),Math.round(y),0,z);
  poly(g,pine,[-6,-2,-4,-2,-4,-4,-2,-4,-2,-6,3,-6,3,-4,5,-4,5,-1,7,-1,7,3,4,3,4,5,-3,5,-3,3,-6,3]);
  poly(g,col,[-6,-2,-4,-2,-4,-4,-2,-4,-2,-6,3,-6,3,-4,5,-4,5,-1,7,-1,7,2,3,2,3,3,0,3,0,1,-6,1]);
  poly(g,hi,[-4,-2,-4,-4,-2,-4,-2,-6,3,-6,3,-4,0,-4,0,-3,-2,-3,-2,-2]);
  g.restore();
}
// 세 발은 서로 높이와 속도가 다르다. 탄피의 기울기는 포물선의 접선을 따른다.
function flight(g,a,j,t,small,still){
  var start=a.big?j*.074:0,span=a.plan[j]-start,hit=a.taps[j];
  var d=hit?t+a.at-hit.at:0;
  if(t<start||d>.47||still&&hit)return;
  var u=still?.63:hit?1:Math.min(.974,(t-start)/span);
  var dx=a.x-a.ox,dy=a.y-a.oy,h=a.big?23+9*j:40,n=small?8:17,prev;
  var hue=a.big?(j===1?gold:sea):lime,shade=a.big?(j===1?bronze:steel):leaf;
  for(var i=0;i<=n;i++){
    var q=u*i/n,age=still?.07:t-start-q*span,k=1-ramp(age/.56);
    var x=a.ox+dx*q,y=a.oy+dy*q-4*h*q*(1-q);
    if(k>0){
      g.save();g.globalAlpha*=k*(.58+.42*q);
      if(i%2===0)smoke(g,x+a.s*age*8,y-age*12,.34+.77*(1-k),shade,hue);
      if(prev)stroke(g,prev[0],prev[1],x,y,0,k*(small?4.5:7),shade,hue);
      g.restore();
    }
    prev=[x,y];
  }
  if(hit)return;
  place(g,x,y,Math.atan2(dy+4*h*(2*u-1),dx),small?.68:.9);
  poly(g,hue,[-22,0,-10,-3,-4,-2,-4,2,-10,3]);
  poly(g,snow,[-16,0,-5,-1,-5,1]);
  poly(g,ink,[-10,-4,-5,-4,-5,-3,1,-3,3,0,1,3,-5,3,-5,4,-10,4]);
  g.fillStyle=gold;g.fillRect(-9,-3,3,6);g.fillStyle=bronze;g.fillRect(-9,1,3,2);
  g.fillStyle=sun;g.fillRect(-9,-3,3,1);g.fillStyle=hue;g.fillRect(-5,-2,5,4);
  g.fillStyle=snow;g.fillRect(-4,-2,4,1);flare(g,2,0,.78,hue);g.restore();
}
// 사선으로 벌어진 날밑, 손잡이 끝에 신호탄과 같은 색의 짧은 천.
function sword(g,big,k,small){
  var hue=big?sea:lime;
  poly(g,ink,[-9,-2,1,-2,4,-4,21,-3,30,0,21,3,4,4,1,2,-9,2]);
  poly(g,steel,[2,-1,5,-3,21,-2,28,0,21,2,5,3,2,1]);
  poly(g,snow,[3,0,5,-3,21,-2,28,0,20,-.5]);
  poly(g,pale,[3,1,18,1,27,0,20,2,5,3]);
  poly(g,ink,[-3,-2,4,-8,4,-4,2,0,4,4,4,8,-3,2]);
  poly(g,gold,[-2,-1,3,-6,1,0,3,6,-2,1]);
  poly(g,hue,[-9,-1,-12,-4-k,-19,-6-k,-15,-2-k,-17,0,-12,-1,-9,1]);
  g.fillStyle=gold;g.fillRect(-9,-2,2,4);
  if(!small){g.fillStyle=sun;g.fillRect(-6,-1,1,2);g.fillRect(-4,-1,1,2);flare(g,18+k,-2,.52,snow);}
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
    g.scale(z,z);sword(g,a.big,u*3,small);g.restore();
  }
}
// 터진 자리는 비우고 불똥과 연기를 부채꼴로 올린다. 떨어지는 불똥은 칼이 합쳐질 때 땅에 닿는다.
function spray(g,a,v,small){
  if(a.call==null)return;
  var d=v.gclk-a.call,k=v.calmN?.48:sat(d/.83),n=small?3:a.big?7:5;
  if(d>.83)return;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((d-.42)/.41);
  for(var i=0;i<n;i++){
    var j=i-(n-1)*.5,dx=(a.big?18:20)*j*k,dy=(-41+j*j*2.6)*4*k*(1-k);
    var hue=a.big?(i%2?gold:sea):lime;
    for(var l=small?1:4;l>=0;l--){
      var f=k*(1-l*.115),x=dx*(1-l*.115),y=(-41+j*j*2.6)*4*f*(1-f);
      g.save();g.globalAlpha*=.82-l*.155;
      smoke(g,x,y,.38+l*.11,a.big?(i%2?bronze:steel):leaf,hue);g.restore();
    }
    flare(g,dx,dy,.58+.25*cos(i),hue);
  }
  g.restore();
}
// 칼이 맞물리며 꺼진 잔디를 따라 흙이 양옆으로 솟고, 신호탄 연기가 바깥으로 휩쓸린다.
function furrow(g,a,d){
  if(d>.59||!a.taps[a.taps.length-1].hits.length)return;
  var q=out(d/.49),lift=sin(pi*sat(d/.54)),size=a.big?1:.78;
  place(g,a.x,a.y+5,0,size);g.globalAlpha*=1-ramp((d-.18)/.41);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    var len=20+q*58,tint=a.big?sea:lime;
    stroke(g,0,1,len,-8*q,14,15*(1-q)+4,pine,tint);
    stroke(g,1,0,len*.74,5,21*q,6-4*q,steel,snow);
    for(var i=0;i<4;i++){
      var x=(11+12*q)+i*(4+9*q),y=2-i*2-lift*(5+i*5);
      smoke(g,x,y,(1.3-.18*i)*(.46+lift),a.big?steel:leaf,i%2?tint:snow);
      stroke(g,x*.69,y*.56,x+4,y-(i+2)*lift,4,2.6,sun,snow);
    }
    g.restore();
  }
  g.restore();
}
X.kind('signalBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var end=a.end==null?0:v.gclk-a.end;
  if(a.end!=null&&!M.compact(v))furrow(g,a,end);
  var h=v.calmN?1:a.taps.length?1:out((v.gclk-a.at)/a.plan[0]);
  var hue=a.big?sea:lime;
  place(g,a.x,a.y+4,0,1);
  g.globalAlpha*=(1-ramp(end/.68))*.78;
  for(var j=0;j<4;j++){
    place(g,0,0,j*pi/2,1);
    var b=26-6*h+7*out(end/.31);
    poly(g,pine,[b-5,0,b+2,-6,b+2,-2,b+5,0,b+2,2,b+2,6]);
    poly(g,hue,[b-3,0,b+1,-4,b,-1,b+3,0,b,1,b+1,4]);
    g.restore();
  }
  g.restore();
  for(j=0;j<a.crew.length;j++){
    var w=soldier(a,v,j);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    g.globalAlpha*=1-ramp(end/.54);
    P.oval(g,0,0,10,4,pine);P.oval(g,0,0,8,3,hue);P.oval(g,0,0,5,2,ink);
    g.restore();
  }
}});
X.kind('signalFire',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i;
  for(i=0;i<(a.big?3:1);i++)flight(g,a,i,still?a.plan[0]*.63:t,small,still);
  spray(g,a,v,small);blades(g,a,v,small);
  for(i=Math.max(0,a.taps.length-(small?1:2));i<a.taps.length;i++){
    var b=a.taps[i],d=v.gclk-b.at;
    if(d>.32)continue;
    var k=still?.31:out(d/.32);
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],r=(i%2?1:-1)*.72;
      place(g,h.x,h.y,r,1);g.globalAlpha*=1-ramp(d/.32);
      if(b.blade){
        var z=13+15*k+(a.end!=null&&!small?(a.big?29:15)*k:0);
        stroke(g,-z,0,z,0,-6*(1-k),7*(1-k)+2,ink,snow);
        stroke(g,-z,0,z,0,-5*(1-k),5*(1-k)+1.5,a.big?gold:lime,snow);
        if(a.end!=null&&!small){
          stroke(g,0,-z,0,z,4*(1-k),7*(1-k)+3,rose,sun);
          stroke(g,2,-z*.9,1,z*.8,1,1.8,sun,snow);
        }
      }
      flare(g,0,0,(1.55-k)*(small?.65:1),b.blade?gold:lime);
      g.restore();
    }
  }
}});
// 같은 표식이 있는 동안만 발에 작은 신호 깃을 단다. 체력 막대와 붉은 표식은 비워 둔다.
function tag(g,a,w,v){
  var t=v.calmN?0:sin((v.gclk-a.end)*6);
  place(g,5,-2,.14*t,.66);
  poly(g,ink,[-3,-4,6,-5,4,-1,6,2,-3,1]);
  poly(g,rose,[-2,-3,5,-4,3,-1,5,1,-2,0]);
  poly(g,a.big?sun:lime,[-2,-3,1,-3,-1,0,-2,0]);g.restore();
}
M.solo.odysseus={floor:0,delay:.09,span:.76,
  scene:function(g,p){
    var a=p.signal;if(!a||a.cut||a.call!=null)return;
    flare(g,a.ox,a.oy,.68,a.big?sea:lime);
  },
  draw:function(g,p,t,v){
    var a=p.signal;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id];
      if(!w||w.gone||w.u.dead||w.u.veil||w.u.st.mark!==h.sign||h.sign.t<=0||h.sign.p!==a.power||!w.seam||w.seam.a!==a||!M.worn(v,w,'seam'))continue;
      var k=out(t),x=w.x*16+8,y=w.y*16+14;
      for(var s=-1;s<=1;s+=2){
        place(g,x+s*(24-17*k),y,0,1);g.scale(s,1);
        poly(g,ink,[0,0,9,-7,8,-2,15,0,8,2,9,7]);
        poly(g,rose,[1,0,8,-5,6,-1,13,0,6,1,8,5]);
        poly(g,sun,[2,0,6,-2,5,0,6,2]);g.restore();
      }
    }
  }
};
})(DS);
