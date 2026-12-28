// 바람이 세 번 갈대 피리를 지나간다. 각성하면 관이 갈라져 땅속 용광로의 압력을 빼낸다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var night='#15162f',iron='#332e55',zinc='#65598a',silver='#c7bee2',mint='#66efdf',
  sea='#276386',deep='#523aa0',iris='#9d78ed',snow='#fffbed',weld='#a52c41',
  hot='#f65829',honey='#ffb132',milk='#fff394';
function read(c,ev,i){
  var a=c.reed,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='magic'&&!w.u.veil)
      b.hits.push({x:w.x*16+8,y:w.y*16+9});
    if(!e.last||h.t!=='status')continue;
    if(h.s==='slow'&&M.activeStatus(c,w,ev,i,0))M.clasp(c,w,'st','slow',weight);
    if(h.s==='mark'&&a.big&&M.activeStatus(c,w,ev,i,a.power)){
      M.clasp(c,w,'st','mark',fuse);a.marked.push(h.id);
    }
  }
  if(!e.last){c.sfx(a.big?'emberPop':'wind');return;}
  c.boom(a.big?'boom':'curse').light(a.x,a.y,54,a.big?honey:mint,.73,.39);
  if(!v.calmN&&b.hits.length)c.shake(a.big?.39:.21).stop(a.big?.067:.04);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('saruman',big),{guest:'saruman',own:1,tier:big?5:4,
    motion:big?'검은 굴뚝을 갈라 땅속 불길 쏘기':'갈대 피리를 떨며 발목에 추 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(iris).dim(c.e.dur+.31).sfx('dark');
      var first=c.e.fall+M.beatTimes(c.S)[0],mark=c.S.eff.find(function(h){return h.s==='mark';});
      var a=M.bindCast(c,'reed',read,{big:big,ox:c.ux*16+8,oy:c.uy*16+3,
        x:Math.round(c.cx),y:Math.round(c.cy),first:first,last:c.e.dur,
        taps:[],marked:[],power:mark&&mark.p});
      M.windup(c,'rise',first,big?4:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('reedBed',{a:a,dur:a.last+1.03});
        c.fx('reedPipe',{a:a,dur:a.last+.79});
      }
    },
    mark:function(c,e){
      var a=c.reed,sq=c.V.sim.sq;
      // 가장자리에서도 잘린 칸의 평균 대신 실제로 겨눈 칸을 쓴다.
      for(var i=0;i<sq.length;i++)if(sq[i].id===c.qid&&sq[i].c){
        a.x=sq[i].c[0];a.y=sq[i].c[1];break;
      }
    },cancel:M.cancelCast
  });
});
// 발이 먼저 나가고, 뒤쪽 추가 끌려오다가 디딜 때 찬다. 표식의 어깨 심지는 따로 사라진다.
function weight(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:w.t<1?sin(w.t*pi):w.lunge?sin(sat(w.lunge.t)*pi)*.53:0;
  var x=-4-4*k,y=-1.5-(step===2?k:0);
  stroke(g,x,y,-.1,-2,2.5,1.6,night,silver);
  place(g,x,y,-k*.74,1);
  poly(g,night,[-4,0,-2,-4,2,-4,3,1,0,2,-3,2]);
  poly(g,iron,[-3,0,-2,-3,1,-3,2,1,-2,1]);
  poly(g,a.big?honey:mint,[-3,0,-2,-3,1,-3,0,-2,-1,-2,-2,0]);
  oval(g,0,0,.86,.8,a.big?hot:iris);g.restore();
}
function fuse(g,a,w,v){
  var z=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,l=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-2-l*1.9,-7+z*1.4,.27-.38*l,1);
  poly(g,night,[-6,-3,-1,-1,2,-3,3,1,0,4,-4,2]);
  poly(g,weld,[-5,-2,0,0,1,-1,2,1,0,3,-3,2]);
  poly(g,honey,[-5,-2-z*3,1,1,-1,2,-3,1]);
  stroke(g,-1,2,-7-4*l,-2-5*z,-3,2,hot,milk);g.restore();
}
// 피리 한 관. 왼쪽의 은빛 모서리는 달아올라도 남는다.
function pipe(g,h,r,q,big){
  var w=r*.48;
  poly(g,night,[-r-2,1,-r+1,-h+7,-r-2,-h,r-1,-h-5,r+2,-h+1,r-1,-h+8,r+2,1]);
  poly(g,iron,[-r,0,-r+2,-h+7,-r,-h+1,r-2,-h-3,r,-h,r-2,-h+8,r,0]);
  poly(g,zinc,[-r,0,-r+2,-h+7,-r,-h+1,0,-h,0,-4]);
  poly(g,silver,[-r,0,-r+2,-h+7,-r,-h+1,-r+2,-h,-r+3,-h+7]);
  poly(g,night,[-r,-h+1,r-1,-h-3,r,-h,-r+1,-h+4]);
  poly(g,big?honey:mint,[-r,-h+1,r-1,-h-3,r-2,-h+1,-r+2,-h+3]);
  poly(g,night,[-w,-h+10,w,-h+7,w,-7,0,-3,-w,-5]);
  var top=-6-(h-15)*q;
  poly(g,big?hot:iris,[-w+1,top,w-1,top-2,w-1,-7,0,-5,-w+1,-6]);
  if(q>.3)poly(g,big?milk:mint,[0,top,2,-8,-1,-6]);
  g.fillStyle=big?weld:sea;g.fillRect(-r,-h+5,r*2,3);
  g.fillStyle=big?honey:mint;g.fillRect(-r,-h+5,r,1);
}
function waves(g,r,k,big){
  var a=big?honey:mint,c=big?weld:deep;
  stroke(g,-r,0,r,0,r*.94*k,6,c,a);
  stroke(g,-r,0,r,0,-r*1.05*k,5,c,a);
  stroke(g,-r,0,.18*r,r*.4*k,.23*r,2,a,snow);
}
X.kind('reedBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var age=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,b=a.big,on=out(age/a.first),still=v.calmN;
  place(g,a.x*16+8,a.y*16+10,0,1);
  g.globalAlpha*=(1-ramp((d-.23)/.71))*on;
  if(b&&d<.46){
    place(g,0,-6,0,1);g.globalAlpha*=1-ramp((d-.11)/.35);
    stack(g,a,age,d,still,M.compact(v));g.restore();
  }
  oval(g,0,0,33*on,17*on,b?night:iron);
  for(var i=0;i<(b?7:4);i++){
    var z=i*2*pi/(b?7:4)+.12,r=on*(25+5*(i%3))+(still?0:out(d/.27)*13);
    g.save();g.scale(1,.57);g.rotate(z);
    poly(g,b?weld:deep,[1,-3,r*.68,-6,r*.58,-2,r,0,r*.53,3,r*.57,0,0,7]);
    poly(g,b?honey:mint,[0,1,r*.71,-5,r*.61,-1,r,0,r*.53,1,r*.60,-2]);
    g.restore();
  }
  for(i=a.taps.length-1;i>=0;i--){
    var k=sat((v.gclk-a.taps[i].at)/.49);if(k>=1)break;
    g.save();g.globalAlpha*=1-k;
    waves(g,still?31:11+out(k)*(b?41:32),1,b);
    if(!b)for(var side=-1;side<=1;side+=2){
      var r0=still?24:16+out(k)*24;
      stroke(g,side*r0,-18,r0*side,13,-side*27,9,iris,snow);
      stroke(g,side*r0,-18,r0*side,13,-side*17,4,deep,mint);
    }
    g.restore();
    if(M.compact(v))break;
  }
  g.restore();
}});
// 충격은 관 끝에서 시작해 갈라진 틈으로 빠진다. 솟는 높이를 제한해 도감 윗변과 간격을 둔다.
function stack(g,a,age,d,still,lite){
  var k=out(age/a.first),pull=ramp((age-a.first)/(a.last-a.first)),fall=ramp(d/.46);
  var pos=still?0:sin(pi*sat(d/.29));
  var pulse=a.taps.length&&!still?sin(pi*sat((age+a.at-a.taps[a.taps.length-1].at)/.22)):0;
  for(var j=lite?1:3;j>=0;j--){
    for(var s=-1;s<=1;s+=2){
      if(!j&&s===1)break;
      var x=j*s*9,height=48-j*8;
      var lift=still?1:k*(1-fall*.48);
      var y=-7-Math.abs(x)*.38;
      var heat=sat((pull*1.15+.4*k)-.16*j);
      place(g,x*(1+.27*pull+.42*pos),y+3*pulse,(still?0:s*j)*(.07+pull*.1+pos*.23),1);
      g.scale(1,Math.max(.04,lift));
      pipe(g,height+1.6*pulse,Math.max(4,9-j*1.8),heat,true);
      if(!still&&a.taps.length&&!lite){
        stroke(g,-4,-height-1,6+s*5,-height-4-8*pulse,-7,3*pulse,hot,milk);
      }
      g.restore();
    }
  }
}
function plume(g,k,h,sz){
  var y=-h*k,b=sz*(1-.6*k);
  poly(g,weld,[-sz,1,-b,y*.37,-b*1.4,y*.64,-b*.45,y*.57,0,y,b,y*.34,b*1.6,y*.5,sz,1]);
  poly(g,hot,[-sz+1,0,-b*.69,y*.48,-b*.32,y*.41,0,y*.94,b*.58,y*.22,sz-1,0]);
  poly(g,honey,[-sz*.56,0,0,y*.68,b*.67,y*.18,sz*.66,0]);
  poly(g,snow,[-sz*.37,0,0,y*.38,sz*.33,0]);
}
X.kind('reedPipe',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var x=a.x*16+8,y=a.y*16+8,age=v.gclk-a.at,b=a.big,lite=M.compact(v);
  var d=a.end?v.gclk-a.end.at:0,q=sat(age/a.first),i,s;
  if(!v.calmN&&age<a.first+.24){
    // 피리 소리가 처음 선 자리에서 퍼진다. 걸어가도 가마는 놓인 곳에 남는다.
    var follow=out(q),dx=x-a.ox,dy=y-a.oy;
    for(i=0;i<(lite?1:3);i++){
      var head=Math.max(0,follow-i*.1),tail=ramp((age-.13-i*.035)/a.first);
      s=i%2?-1:1;
      stroke(g,a.ox+dx*tail,a.oy+dy*tail,x-dx*(1-head),y-dy*(1-head)-5,
        (head-tail)*s*(27+7*i),5-i,deep,b?honey:mint);
    }
  }
  if(a.end&&d<.68){
    var snap=out(d/.19),h=v.calmN?.63:snap*(1-ramp((d-.24)/.44));
    place(g,x,y,0,1);g.globalAlpha*=1-ramp((d-.22)/.46);
    if(b){
      if(!v.calmN&&d<.17){
        poly(g,iris,[-4,-68,5,-47,0,-44,12,-22,6,-19,11,1,-2,-18,3,-24,-9,-42,-4,-46]);
        poly(g,snow,[-4,-68,2,-46,-4,-43,8,-23,2,-20,10,0,0,-18,5,-24,-6,-42,-1,-46]);
      }
      for(s=-1;s<=1;s+=2){
        place(g,s*8,1,s*(.47+.59*snap),1);
        plume(g,h,55,11);g.restore();
        stroke(g,s*3,3,s*53*h,-8-31*h,-s*17,7*h,hot,milk);
      }
      plume(g,h,65,12);
    }else{
      for(s=-1;s<=1;s+=2){
        stroke(g,-43*h,-5*s,43*h,-5*s,45*s*h,9*h,deep,mint);
        stroke(g,-27*h,-5*s,27*h,-5*s,34*s*h,3*h,iris,snow);
      }
    }
    g.restore();
  }
  // 마지막 박자에 실제로 닿은 적과 앞서 맞고 벗어난 적을 나눠 찍는다.
  for(i=a.taps.length-1;i>=0;i--){
    var tap=a.taps[i],r=sat((v.gclk-tap.at)/.23);if(r>=1)break;
    for(var j=0;j<tap.hits.length;j++){
      var hit=tap.hits[j],len=v.calmN?5:6+5*out(r);
      place(g,hit.x,hit.y,i%2?-.43:.43,1);g.globalAlpha*=1-r;
      stroke(g,0,5,0,-len,4,4,b?hot:iris,snow);
      stroke(g,-len,1,len,1,-5,3,b?honey:mint,snow);g.restore();
    }
    if(lite)break;
  }
}});
// 달궈진 관의 끝이 날아가 표식이 있는 어깨에 걸린다. 지워진 표식은 뒤쫓지 않는다.
M.solo.saruman={floor:0,delay:.08,span:.73,
  scene:function(g,p){
    var a=p.reed;if(!a||a.cut||a.end)return;
    var dx=a.x*16+8-a.ox,dy=a.y*16+6-a.oy;
    var q=sin(pi*sat((p.t-(a.taps.length?a.taps[a.taps.length-1].at-a.at:0))/.19));
    // 마디마다 길이가 다른 관 세 개가 손목에서 벌어진다.
    place(g,a.ox,a.oy,Math.atan2(dy,dx),.77+.14*q);
    var k=out(p.h*3);
    for(var i=-1;i<=1;i++){
      place(g,5,i*3,pi*.5+i*(.11+.22*k+.09*q),.73);
      pipe(g,i?18:28,4,k,a.big);g.restore();
    }
    if(!a.big)for(i=0;i<2;i++){
      var x=24+8*i+6*q;
      stroke(g,x,-12,x,12,-10-6*q,4,iris,i?snow:mint);
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.reed;if(!a||a.cut||!a.end||v.sim.result)return;
    var x=a.x*16+8,y=a.y*16+8;
    for(var i=0;i<a.marked.length;i++){
      var w=v.vu[a.marked[i]],r=w&&M.worn(v,w,'seam');if(!r||r.a!==a)continue;
      var s=w.u.face<0?-1:1,q=sat(t*1.23-i*.035),u=ramp(q),h=sin(q*pi);
      if(h<.01)continue;
      var dx=(w.x*16+8-3*s-x)*u,dy=(w.y*16+4-y)*u-27*h;
      place(g,x+dx,y+dy,(i%2?1:-1)*q*4,.24+.18*h);
      g.globalAlpha*=h;pipe(g,16,6,.96,true);g.restore();
      stroke(g,x+dx,y+dy,x+dx-9*s,y+dy+8-18*q,4,3*h,hot,milk);
    }
  }};
})(DS);
