// 쇠붙이 걷어 가기. 볼트 여섯 개가 빠지고, 각성하면 철교까지 뽑힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161128',plum='#402346',steel='#4a5579',zinc='#94a9bd',silver='#ceebf1',hot='#fe5b57',tip='#fff0b0';
var blush='#ff98c4',field='#b542df',lilac='#f2baff',white='#fffdf6';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 쇠붙이가 맞은 곳과 실제로 방어가 깎인 갑옷을 나눠 읽는다. 먼저 밀려 사거리 밖으로 나가면 다음 타격은 없다.
function read(c,events,i){
  var e=events[i],v=c.V,a=c.forge,b={at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p)
      M.clasp(c,w,'buffs','def',rent);
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('shieldSlam').stop(a.big?.08:.05).shake(a.big?.42:.3);
    if(!c.calm)c.light(e.from[0],e.from[1],60,field,.7,.39);
  }else if(e.t==='beat')c.sfx('zap').shake(.12);
}
D.ironCast=function(c,big){
  D.WI_FXH.con(c);c.castPose(lilac).dim(c.e.dur+.42).sfx('zap');
  var a=M.bindCast(c,'forge',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,span:c.e.dur,
    hand:c.u.face<0?-1:1,taps:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('ironSpan',{a:a,dur:a.span+.78});c.fx('ironShear',{a:a,dur:a.span+.74});
  }
};
// 갑옷 옆판의 이음매가 뜯어진다. 다시 맞으면 벌어졌다가 안쪽 걸쇠에 걸린다.
function rent(g,a,w,v){
  var k=v.calmN||!w.hit?0:sin(pi*w.hit.t);
  place(g,5+2*k,-3,k*.48,.78);
  poly(g,ink,[-3,-4,3,-6,6,-3,4,1,1,0,2,5,-2,3,-3,0]);
  poly(g,zinc,[-2,-3,3,-5,5,-3,3,0,0,-2,0,2,-2,1]);
  poly(g,silver,[-2,-3,3,-5,4,-4,-1,-1]);poly(g,hot,[-2,2,1,-1,2,2,5,1,2,4]);
  g.restore();
}
function bolt(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-10,-3,-5,-3,-5,-6,1,-6,1,-3,7,-3,10,0,7,3,1,3,1,6,-5,6,-5,3,-10,3]);
  box(g,steel,-9,-2,16,4);box(g,silver,-9,-2,16,1);
  box(g,zinc,-4,-5,4,10);box(g,white,-4,-5,4,3);box(g,steel,-4,2,4,3);
  for(var i=1;i<7;i+=2)box(g,zinc,i,-1,1,2);
  box(g,hot,6,-2,2,4);box(g,tip,6,-1,3,2);g.restore();
}
// 가운데가 찢긴 두 경간. 쇠못과 위아래 보 사이로 전장의 바닥을 보인다.
function girder(g,small){
  for(var i=0;i<4;i++){
    var x=i*11;
    place(g,x,0,0,1);if(i%2)g.scale(1,-1);
    poly(g,ink,[-2,-5,2,-5,14,5,9,5]);poly(g,zinc,[0,-5,2,-5,12,5,10,5]);
    g.restore();
  }
  box(g,ink,-2,-8,50,5);box(g,steel,-1,-7,48,3);box(g,silver,-1,-7,48,1);
  box(g,ink,-3,3,50,6);box(g,steel,-2,4,48,3);box(g,zinc,-2,4,48,1);
  for(i=0;i<5;i++){
    x=11*i;
    box(g,plum,x-2,-8,4,16);box(g,i===4?hot:zinc,x-1,-8,2,15);
    box(g,white,x-1,-7,2,2);
    if(!small){box(g,ink,x-1,3,3,4);box(g,blush,x-1,3,2,2);}
  }
  // 끝에서 구부러진 철근과 낡은 보강판은 두 쪽이 갈라질 때 드러난다.
  if(!small){
    poly(g,ink,[-13,-12,-4,-9,2,-9,1,-5,-5,-6,-14,-10]);
    poly(g,silver,[-13,-11,-5,-8,1,-8,-1,-7,-5,-7]);
    poly(g,steel,[-10,9,-6,5,1,4,0,6,-5,7,-10,11]);
    box(g,ink,31,-9,12,5);box(g,hot,32,-8,10,3);
    for(var n=0;n<2;n++){
      place(g,32+5*n,-8,0,1);
      poly(g,plum,[2,0,4,0,2,3,0,3]);g.restore();
    }
    box(g,white,2,-8,24,1);box(g,silver,25,5,18,1);
  }
  poly(g,ink,[-4,-7,2,-7,0,0,3,6,-4,6,-7,0]);
  poly(g,hot,[-3,-6,1,-6,-2,0,1,5,-3,5,-5,0]);box(g,tip,-4,-2,2,4);
}
function span(g,a,t,d,small,still){
  var up=still?1:out(t/.58),open=still?0:ramp((t-.44)/.72);
  var eject=still?0:out(d/.45);
  var angle=.07+open*.87-(still?0:ramp((t-1.36)/.51)*.64)+eject*.85;
  var y=21-53*up+open*15+eject*35;
  for(var i=-1;i<=1;i+=2){
    var x=7+24*open+eject*40;
    g.save();g.scale(i,1);
    if(!small){
      stroke(g,3,4,x+3,y,11,5,plum,field);
      stroke(g,3,3,x+3,y,11,2,field,lilac);
      stroke(g,6,11,x+33,y-8,41,2,field,blush);
    }
    place(g,x,y,-angle,small?.68:1);girder(g,small);g.restore();
    g.restore();
  }
}
function orbit(g,a,t,d,small,still,front){
  var rise=still?1:out((t+.04)/.36),k=still?0:out(d/.47);
  var n=a.big?4:6;
  for(var i=0;i<n;i++){
    var r=2*pi*i/n+(still?.39:t*2.55)*a.hand;
    if((sin(r)>0)!==front)continue;
    var x=(32+9*rise+44*k)*cos(r),y=sin(r)*(22+15*k)+16-21*rise;
    var fired=!a.big&&a.taps[i],s=fired&&!still?out((t+a.at-fired.at)/.19):0;
    if(s>=1)continue;
    if(!small)stroke(g,x*.72,y*.72,x+8*sin(r)*a.hand,y-4*cos(r)*a.hand,-6,3,field,lilac);
    bolt(g,x*(1+s*.5),y*(1+s*.5),r+.9*(1-s)*a.hand,(small?.48:a.big?.57:.83)*(1-s));
  }
}
X.kind('ironSpan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.68)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((d-.18)/.49);
  var k=still?1:out((t+.02)/.43);
  for(var j=-1;j<=1;j+=2){
    var r=(a.big?33:28)*k;
    g.strokeStyle=field;g.lineWidth=1.3;
    g.beginPath();g.ellipse(j*r,3,r,r*.48,0,0,2*pi);g.stroke();
    if(!small)stroke(g,1,3,j*2*r,3,-r*(1+.25*sin(4*t)),2,field,lilac);
    if(a.big)oval(g,j*(30+12*k),15,23,2.5,'#24102966');
  }
  if(a.big)span(g,a,t,d,small,still);
  orbit(g,a,t,d,small,still,false);g.restore();
}});
function contact(g,a,v,small,still){
  for(var j=a.taps.length-1;j>=0;j--){
    var b=a.taps[j],d=v.gclk-b.at,last=b===a.end;
    if(d>(last?.52:.19))break;
    var k=still?.18:out(d/(last?.52:.19));
    for(var i=0;i<b.hits.length&&i<(small?5:10);i++){
      var h=b.hits[i],dx=h.x-a.x,dy=h.y-a.y,r=Math.atan2(dy,dx);
      place(g,h.x,h.y,r,small?.66:1);g.globalAlpha*=1-k;
      if(!small)stroke(g,-Math.sqrt(dx*dx+dy*dy),0,12*k,0,((j%2)*2-1)*11,last?7:3,field,lilac);
      if(last)bolt(g,2+19*k,0,k*2,.95*(1-k));
      for(var s=-1;s<=1;s+=2){
        stroke(g,-4,0,7+13*k,s*(last?20:9),s*3,last?6:3,hot,tip);
        if(!small)stroke(g,0,0,23+7*k,s*(last?11:5),0,3,blush,white);
      }
      g.restore();
    }
  }
}
X.kind('ironShear',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(d>.62)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((d-.08)/.46);
  orbit(g,a,t,d,small,v.calmN,true);
  if(a.end&&!a.big){
    var r=v.calmN?19:34*(1-ramp(d/.48));
    stroke(g,-r,4,r,4,19,3,field,lilac);
  }
  g.restore();
  contact(g,a,v,small,v.calmN);
}});
// 풀린 쇠못이 한 박자 늦게 땅에 닿아 두 번 튄다. 타격 판정이 없는 쇳조각은 발밑에만 남는다.
M.solo.magneto={floor:1,delay:.04,span:.74,
  scene:function(g,p){
    var a=p.forge;if(!a||a.cut||a.end)return;
    var k=out(p.t/.42);
    for(var j=-1;j<=1;j+=2)stroke(g,a.x,a.y+6,a.x+j*63*k,a.y+9,-21,3,plum,blush);
  },
  draw:function(g,p,t){
    var a=p.forge;if(!a||a.cut||!a.end)return;
    var b=t<.56?t/.56:(t-.56)/.44;
    place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.58)/.42);
    for(var j=0;j<8;j++){
      var side=j%2?1:-1,x=side*(12+(22+j*4)*out(t)),y=12+sin(j*1.5)*13;
      oval(g,x,y,4,1,plum);
      bolt(g,x,y-3-sin(pi*b)*(t<.56?19:6),side*(t*8+j),.59-.17*t);
    }
    g.restore();
  }
};
})(DS);
