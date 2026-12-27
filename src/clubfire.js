// 도깨비. 첫눈을 부르는 북과 세 번 펴는 부채. 회복과 함께 울리고, 빈 박자를 미리 그리지 않는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#142041',wood='#863732',red='#ec3948',gold='#ffc14d';
var cream='#fff3cb',teal='#086b79',ice='#73edff',blue='#2054c4',snow='#f6ffff';
D.skfx.sound('snowDrum',function(tone,noise){
  noise(.054,.17,660,1.2);tone(182,73,.22,'sine',.16);tone(90,51,.28,'sine',.12,.012);
},1.1);
D.clubFire={
  start:function(c,big){
    c.readBeat=D.clubFire.read;
    var a=c.clubFire={big:big,at:c.V.gclk,mark:c.V.gclk,n:0,fin:false,cut:false,id:c.u.id,
      wait:c.S.beats[0],heals:[],shields:[]};
    c.dim(.32).castPose(big?gold:ice);
    a.cast=c.v&&c.v.cast;
    c.fx('clubfire',{a:a,dur:a.wait+1.04});
  },
  tap:function(c,last){
    var a=c.clubFire;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.heals=[];
    c.sfx(a.big?'open':'snowDrum');
    if(last)c.boom('heal').light(c.ux,c.uy,32,a.big?gold:ice,.48,.35);
  },
  // 가득 찬 동료는 방패만 받는다. 새 방패로 바뀌거나 깨지면 옛 장식은 거둔다.
  read:function(c,events,i){
    var a=c.clubFire,ids=events[i].ids||[],e,w;
    while(++i<events.length){
      e=events[i];
      if(e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='seqEnd'||e.t==='atk'||e.t==='zoneTick')break;
      if(ids.indexOf(e.id)<0)continue;
      w=c.V.vu[e.id];
      if(!w||w.u.side!==c.u.side)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain&&a.heals.indexOf(e.id)<0)a.heals.push(e.id);
      if(e.t==='buff'&&e.s==='shd'&&e.p>0&&w.u.buffs.shd)a.shields.push({id:e.id,b:w.u.buffs.shd});
    }
  },
  cancel:function(c){
    var a=c.clubFire;a.cut=true;
    if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function crystal(g,x,y,r,k){
  place(g,x,y,r,k);
  for(var i=0;i<6;i++){
    g.rotate(pi/3);
    poly(g,ice,[-1,0,-1.1,-3,-3,-6,0,-4,3,-6,1,-3,1,0]);
    poly(g,snow,[-1,0,0,-8,1,0]);
  }
  g.restore();
}
function flame(g,x,y,k,t,warm){
  place(g,x,y,sin(t)*.18,k);
  var tip=3*sin(t*1.7);
  for(var i=0;i<3;i++){
    g.fillStyle=i===2?snow:i?warm?gold:ice:warm?red:blue;
    g.beginPath();g.moveTo(0,6);
    g.bezierCurveTo(-11,4,-6,-5,-6,-9);
    g.quadraticCurveTo(-2,-4,-2,-7);
    g.quadraticCurveTo(-3,-12,tip+3,-16);
    g.bezierCurveTo(tip,-8,13,-1,0,6);g.fill();
    g.translate(0,1.5);g.scale(.64,.67);
  }
  g.restore();
}
// 북채는 손잡이 끝을 축으로 튀어 오른다. 다음 박자 직전까지만 되감는다.
function drum(g,a,t,d,still,lite){
  var up=still?.65:out(d/.32)*(a.fin?1:1-.88*ramp((t/a.wait-.74)/.26));
  var hit=still?0:1-out(d/.26),i;
  for(i=-1;i<=1;i+=2)stroke(g,-12,-23,-12+14*i,0,0,7,wood,gold);
  place(g,-13,-25,0,1+.09*hit);
  oval(g,-4,0,22,22,ink);oval(g,-4,0,20.4,20.5,red);
  oval(g,0,0,21,21,ink);oval(g,0,0,19.5,19.5,gold);oval(g,0,0,17,17,cream);
  if(!lite)for(i=0;i<16;i++)oval(g,18.2*cos(pi*i/8),18.2*sin(pi*i/8),.95,.95,wood);
  oval(g,0,0,13,13,blue);
  g.fillStyle=red;g.beginPath();g.arc(0,0,13,pi,2*pi);g.arc(6.5,0,6.5,0,pi,true);
  g.arc(-6.5,0,6.5,0,pi);g.fill();
  crystal(g,0,0,up,.95+hit*.6);g.restore();
  place(g,29,-7,-1.13+.97*up,1);
  poly(g,ink,[-3,3,-3,-18,-8,-23,-8,-42,0,-47,8,-42,8,-23,3,-18,3,3]);
  poly(g,wood,[-2,2,-2,-20,-6,-24,-6,-41,0,-45,6,-41,6,-24,2,-20,2,2]);
  for(i=0;i<3;i++){
    var y=-24-8*i;
    poly(g,gold,[-7,y-2,7,y-2,7,y+1,-7,y+1]);
    poly(g,cream,[-11,y,0,y-3,11,y,0,y+2]);
  }
  stroke(g,0,0,7,11,-4,4,red,gold);
  oval(g,0,1,3.4,3.4,gold);oval(g,0,1,2,2,teal);
  g.restore();
  if(!still)for(i=0;i<(lite?3:a.fin?12:7);i++){
    var u=(d*.91+i*.27)%1,x=-6+sin(i*7+u*3)*(a.fin?57:43);
    crystal(g,x,-61+u*65,i+u*2,(.54+.42*(i%2))*sin(u*pi));
  }
}
// 부챗살 사이로 산과 물이 이어진다. 첫 불은 가운데, 다음 불은 왼쪽, 끝불은 오른쪽에 붙는다.
function fan(g,a,d,t,still,lite){
  var step=still?1:out(d/.29),close=still?0:a.fin?ramp((d-.41)/.45):0;
  var angle=(.31+.35*(a.n-1+step))*(1-.87*close),count=lite?8:14,i;
  for(i=0;i<count;i++){
    var b=angle/count,x=sin(b),y=cos(b),h=27+5*sin(i*2.1),j=27+5*sin((i+1)*2.1);
    place(g,0,0,-angle+(2*i+1)*b,1);
    poly(g,ink,[0,0,-54*x-.7,-54*y,54*x+.7,-54*y]);
    poly(g,i%2?cream:snow,[-15*x,-15*y,-51*x,-51*y,51*x,-51*y,15*x,-15*y]);
    poly(g,red,[-50*x,-50*y,-53*x,-53*y,53*x,-53*y,50*x,-50*y]);
    poly(g,i%2?teal:blue,[-15*x,-15*y,-h*x,-h*y,j*x,-j*y,15*x,-15*y]);
    stroke(g,0,0,-18*x,-18*y,0,2.7,wood,gold);
    if(!lite)stroke(g,-17*x,-17*y,-50*x,-50*y,0,.9,wood,gold);
    g.restore();
  }
  oval(g,0,-38,8,8,red);oval(g,0,-38,5,5,gold);
  for(i=-1;i<=1;i+=2){
    place(g,0,0,i*angle,1);
    stroke(g,0,3,0,-56,0,4,wood,gold);oval(g,0,-53,2,2,gold);
    g.restore();
  }
  oval(g,0,0,6,6,ink);oval(g,0,0,4.5,4.5,gold);oval(g,0,0,2.8,2.8,red);
  for(i=0;i<a.n;i++){
    var s=i===0?0:i===1?-1:1,q=a.fin?close:0,z=s*angle*.73;
    flame(g,51*sin(z)+s*q*43,-51*cos(z)-3+q*21,(i+1===a.n?.65+.35*step:1)*(1-.67*q),t*6+i,i===2);
  }
}
function badges(g,v,a,d,lite){
  var i,m,w;
  for(i=0;i<a.shields.length;i++){
    m=a.shields[i];w=v.vu[m.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.buffs.shd!==m.b||m.b.p<=0||m.b.t<=0)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    poly(g,ink,[-9,-4,0,-1,9,-4,7,1,0,5,-7,1]);
    poly(g,a.big?gold:ice,[-8,-3,0,0,8,-3,6,1,0,4,-6,1]);
    g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var k=v.calmN?1:out(d/.38),x=w.x*16+18,y=w.y*16+14-6*k;
    if(lite)oval(g,x,y,2,2,snow);
    else if(a.big)flame(g,x,y,.37+.08*a.n,d*5,a.fin);
    else crystal(g,x,y,k,.53+.15*a.n);
  }
}
D.skfx.kind('clubfire',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w||!a.n)return;
  var still=v.calmN,lite=still||v.lite||v.lowFx||v.fxK<1,t=v.gclk-a.at,d=v.gclk-a.mark;
  var x=w.x*16+8,y=w.y*16+8,top=y-(v.cam?v.cam.y:0),room=v.H/v.k-top;
  // 긴 화면은 아래 빈 공간에, 나란히 보기에서는 체력 줄 위에 놓는다.
  var below=room>104||top<51,k=Math.max(.33,Math.min(1,(below?room-22:top-26)/72));
  var left=v.cam?v.cam.x:0,right=left+v.W/v.k;
  if(x>=left&&x<=right)x=Math.max(left+54*k,Math.min(right-54*k,x));
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.61)/.36);
    place(g,x,y+(below?20+72*k:-24),0,k);
    if(a.big)fan(g,a,d,still?0:t,still,lite);
    else drum(g,a,t,d,still,lite);
    g.restore();
    badges(g,v,a,d,lite);
  }finally{g.restore();}
}});
// 불씨가 빠져나간 뒤에는 비단 두 자락이 풀려 양옆으로 흐른다.
M.solo.dokkaebi={floor:1,delay:.32,span:.79,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*6,p.y+6,p.x+s*19,p.y,p.pulse*12*s,2,blue,ice);
  },
  draw:function(g,p,t){
    for(var s=-1;s<=1;s+=2){
      var k=out(t),x=p.x+s*(12+36*k),y=p.y+5-12*sin(pi*t);
      stroke(g,p.x+s*6,p.y+6,x,y,18*s,5*sin(pi*t),s<0?teal:red,gold);
      crystal(g,x,y,t*4,.86*sin(pi*t));
    }
  }
};
})(DS);
