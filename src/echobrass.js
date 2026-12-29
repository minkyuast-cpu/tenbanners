// 동키가 부는 접이식 나팔. 도발이 남은 동안만 손에 쥐고 둔화가 풀리면 적의 발목에서 풀린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#332537',rust='#9d452e',brass='#efa340',sun='#ffdd68',cream='#fff7ca',paper='#fffcf7',
  moss='#325046',leaf='#99ca51',mint='#d1f68c';
function read(c,events,i){
  var a=c.echo,v=c.V,e=events[i],ids=e.ids||[],b={at:v.gclk,hits:[],last:e.last};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='taunt')M.readTaunt(c,h,ids,sleeve);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil)b.hits.push(h.id);
    if(e.last&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0))
      M.clasp(c,w,'st','slow',coil);
  }
  if(!b.hits.length||!M.visibleCaster(v,a))return;
  if(!e.last){
    if(!a.big||a.taps.length%3===1)c.sfx('step');
    return;
  }
  c.boom('cav_gallop').sfx('shout').shake(a.big?.34:.24).stop(.05);
  if(c.calm)return;
  for(var k=0;k<b.hits.length&&k<6;k++){
    var t=v.vu[b.hits[k]];
    c.burst(t.x,t.y,['#c8b898','#6a5a4a',sun],4,{spd:50,up:40,life:.4,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('donkey',big),{guest:'donkey',tier:big?5:4,own:1,
    motion:big?'쌍나팔로 아홉 음을 몰아치고 물러서기':'세 마디에 맞춰 나팔을 펴고 유인하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(1.6).castPose(sun).sfx('taunt');
      var a=M.bindCast(c,'echo',read,{big:big,taps:[],calls:[],ang:c.ang,
        times:M.beatTimes(c.S),x:c.ux*16+8,y:c.uy*16+6,len:Math.max(16,c.tiles.length*16),owner:c.u});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('echoHoof',{a:a,dur:c.e.dur+1.1});
      c.fx('echoBrass',{a:a,dur:c.e.dur+1.1});
    },cancel:M.cancelCast
  });
});
// 나팔관을 밀면 앞쪽 테가 벌어진다. 나팔 입술의 두께와 안쪽의 짙은 그늘은 작아져도 남긴다.
function horn(g,d,r){
  var l=5+7*d,b=4+3*d;
  poly(g,ink,[-1,-2,l-3,-3,l,-b,l+2,-b,l+2,b,l,b,l-3,3,-1,2]);
  poly(g,rust,[0,-1,l-3,-2,l,-b+1,l,b-1,l-3,2,0,1]);
  poly(g,brass,[0,-1,l-3,-2,l,-b+1,l,2,l-4,0,0,1]);
  poly(g,cream,[1,-1,l-3,-2,l,-b+1,l,-2,l-3,-.6,1,0]);
  oval(g,l+1,0,3,b+.6,ink);oval(g,l+1,0,2.4,b,sun);
  oval(g,l+1.6,0,1.7,b-1,r?moss:rust);oval(g,l+1.4,-1,1,b*.58,ink);
  g.fillStyle=cream;g.fillRect(l,-b,2,1.6);
  g.fillStyle=moss;g.fillRect(1,-2,2,4);g.fillStyle=leaf;g.fillRect(1,-1.6,2,1.6);
}
function bugle(g,big,d){
  if(big){
    place(g,2,-1,-.26*d,.86);horn(g,d,true);g.restore();
    place(g,0,1,.32*d,.9);horn(g,d,false);g.restore();
  }else horn(g,d,false);
}
// 세 음의 발굽은 서로 엇갈리며, 각성에서는 덧발을 디딘다.
X.kind('echoHoof',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var t=v.gclk-a.at,s=cos(a.ang),h=sin(a.ang),n=a.big?10:6,lean=M.compactCast(v);
  for(var j=0;j<n;j++){
    var span=(t-a.times[a.times.length-1]*(j+.35)/n)/.74;
    if(span<0||span>1||lean&&j%2)continue;
    var side=j%2?1:-1,d=(j+.5)*a.len/n;
    place(g,a.x+s*d-h*side*4,a.y+3+h*d+s*side*4,a.ang+side*.21,(1.25-.35*out(span*5))*Math.min(1,a.len/54));
    g.globalAlpha*=sat((1-span)*2.3);g.scale(1,.78);
    g.lineCap='square';g.beginPath();g.arc(0,0,3,-1.94,1.94);g.strokeStyle=ink;g.lineWidth=3.2;g.stroke();
    g.strokeStyle=span<.24?sun:'#ad8661';g.lineWidth=1.7;g.stroke();g.restore();
  }
}});
function bubble(g,dots,burst,side,shout){
  g.scale(side,1);
  var k=out(burst);
  if(burst<1){
    g.save();g.globalAlpha*=1-k;
    g.scale(1+.25*k,1-.25*k);
    var shape=shout?[-13,-2,-10,-4,-11,-9,-6,-7,-3,-11,0,-8,6,-10,7,-7,12,-7,11,-3,14,0,11,3,12,7,6,6,4,9,0,7,-9,12,-7,6,-12,5,-11,1]:[-12,-4,-8,-8,7,-8,12,-4,12,3,8,7,-3,7,-10,11,-8,6,-12,3];
    poly(g,ink,shape);g.scale(.9,.84);poly(g,'#cad8c6',shape);
    g.translate(0,-1);poly(g,paper,shape);
    for(var i=0;i<dots;i++){
      var x=(i-(dots-1)*.5)*5;
      g.fillStyle=ink;g.fillRect(x-1.5,-1,3,3);
    }
    g.restore();
  }
  if(!burst)return;
  g.globalAlpha*=1-burst;g.scale(1+.47*k,1+.47*k);
  for(var j=0;j<8;j++){
    var r=j%2?9:14;
    poly(g,rust,[1+k*6,0,8,-3,r+1,0,8,3]);poly(g,sun,[k*6,0,8,-2,r,0,8,2]);
    g.rotate(pi/4);
  }
  oval(g,0,0,8*(1-k),8*(1-k),paper);
}
X.kind('echoBrass',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,lean=M.compactCast(v),t=v.gclk-a.at,back=a.end?v.gclk-a.end.at:0;
  if(still&&a.end||back>=1.02)return;
  var n=a.taps.length,last=a.taps[n-1],kick=still||!last?0:1-out((v.gclk-last.at)/.17);
  var s=cos(a.ang),h=sin(a.ang),side=s<-.1?-1:1;
  var d=still?.6:out(t/.36)*(.94-.33*kick),z=still?.9:(.63+.72*d+.46*kick)*(1-ramp(back/.23));
  if(z>0){
    place(g,w.x*16+8+s*4,w.y*16+1+h*4,a.ang-side*(.42*(1-d)+.12*kick),z);
    bugle(g,a.big,d);g.restore();
  }
  if(still)return;
  // 세 음씩 한 마디로 묶어 말풍선을 넘긴다. 마지막 말풍선은 퇴로를 남기며 터진다.
  for(var j=0;j<3;j++){
    var tap=a.taps[j*(a.big?3:1)],full=j===2;
    if(!tap||lean&&!full)continue;
    var q=v.gclk-tap.at,b=full?ramp((back-.52)/.49):0;
    if(b>=1||!full&&back>.76)continue;
    var reach=out(q/.38),dist=a.len*(j+1)*reach/3,arc=sin(pi*reach);
    var x=a.x+s*dist+h*(26+6*j)*reach,y=a.y+h*dist-Math.abs(s)*((a.big?39:35)+8*(j%2))*reach-12*arc;
    var size=out(q/.14)*(full?(a.big?1.85:1.52):.87+.13*j);
    if(size<=0)continue;
    place(g,x,y-6-7*back,side*(arc*.34-.08),size);
    if(!full)g.globalAlpha*=1-ramp((back-.36)/.4);
    bubble(g,a.big?Math.min(3,n-3*j):j+1,b,side,full&&a.big);g.restore();
  }
  for(j=n-1;j>=0;j--){
    var beat=a.taps[j],u=(v.gclk-beat.at)/(beat.last?.31:a.big?.12:.21);
    if(u>=1||lean&&j<n-1)break;
    for(var i=0;i<beat.hits.length;i++){
      var obj=v.vu[beat.hits[i]];if(!obj||obj.gone||obj.u.veil)continue;
      var fwd=out(u)*6,x0=obj.x*16+8+s*fwd,y0=obj.y*16+3+h*fwd;
      place(g,x0,y0,a.ang,(1-u)*(beat.last?1.4:.86));
      stroke(g,2,-8,2,8,j%2?-8:8,5,brass,paper);
      if(!lean&&beat.last)stroke(g,7,-9,7,9,9,3,moss,mint);
      g.restore();
    }
  }
}});
// 둔화의 용수철은 발을 옮기면 뒤로 늘어지고 맞으면 찌그러진다.
function coil(g,a,w,v,front,name,pose,step){
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,walk=v.calmN?0:step===1?1:step===2?-1:0;
  place(g,-.8-walk,-1-hit,.18*walk,.81);
  g.scale(1+.25*hit,.95-.42*hit);
  for(var j=0;j<(a.big?3:2);j++){
    g.beginPath();g.ellipse(-2+j*3,0,2.1,3,.4,0,2*pi);
    g.lineWidth=2.2;g.strokeStyle=ink;g.stroke();g.lineWidth=1.1;g.strokeStyle=j%2?leaf:brass;g.stroke();
  }
  g.restore();
}
function sleeve(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var hand=M.wrist(a,name,pose),l=!v.calmN&&w.lunge;
  var walk=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,push=l?sin(pi*sat(l.t)):0;
  var ang=hand.angle-.48+.38*walk-hit*.85;
  if(l){
    var dir=Math.atan2(l.dy,(w.u.face<0?-1:1)*l.dx)-ang;
    ang+=Math.atan2(sin(dir),cos(dir))*push;
  }
  place(g,hand.x,hand.y,ang,hand.z*(.86+.26*push));
  bugle(g,a.big,.29+.17*walk+.67*push);
  if(push&&!M.compact(v)){
    stroke(g,15,-8,15,8,11,4*push,brass,cream);
    if(a.big)stroke(g,18,-10,18,10,14,3*push,moss,mint);
  }
  g.restore();
}
M.solo.donkey={floor:0,delay:.03,span:.65,
  scene:function(g,p){
    var a=p.echo;if(!a||a.cut||a.owner.dead||a.owner.veil||a.end)return;
    place(g,p.x,p.y,a.ang,1);
    for(var j=-1;j<=1;j+=2)
      stroke(g,-11,4*j,7,7*j,-j*10,3*(1-p.h),leaf,cream);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.echo;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a))return;
    place(g,a.x,a.y,a.ang,1);
    for(var j=-1;j<=1;j+=2){
      var d=out(t)*a.len,k=sin(pi*t);
      stroke(g,d*.4,7*j,d,15*j,22*j*k,7*k,moss,mint);
      stroke(g,d*.71,4*j,d+6,11*j,11*j*k,4*k,brass,cream);
    }
    g.restore();
  }
};
})(DS);
