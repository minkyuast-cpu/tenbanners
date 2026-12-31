// 한 번 쓸고 접는 낮은 날개. 각성 때는 두 번 방향을 바꿔 마지막 내리치기로 아군을 띄운다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var deep='#11274b',under='#244484',blue='#267ac4',lagoon='#1fbacd',surf='#83f5e3',quill='#fff1c5';
var sea='#1454a8',fire='#29acfa',sky='#a6f6ff',gold='#ffca42',hot='#f6ffff';
// 한쪽은 무겁고 한쪽은 빛이 비치는 깃. 깃대는 끝까지 뻗지 않는다.
function feather(g,n,h,lit,small){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.25*n,-h,.62*n,-h*.54);
  g.quadraticCurveTo(.84*n,-h*.27,n,-h*.75);
  g.quadraticCurveTo(n*.78,h*.19,.63*n,h*.22);
  if(!small){g.lineTo(.67*n,-.03*h);g.lineTo(.55*n,h*.26);}
  g.quadraticCurveTo(.2*n,h*.65,0,0);g.fillStyle=lit?blue:deep;g.fill();
  stroke(g,0,0,n,-h*.75,.41*h,.56*h,lit?surf:blue,lit?quill:lagoon);
  if(!small)stroke(g,.09*n,0,n*.76,-.25*h,-.17*h,.15*h,lagoon,surf);
}
function sail(g,x,y,d,angle,len,open,small){
  place(g,x,y,angle*d,len);g.scale(d,1);
  var k=small?3:5;
  for(var i=k-1;i>=0;i--){
    var t=i/(k-1);
    place(g,2+t*1.5,-1+t*2,t*(.36+open*.92),1);
    feather(g,18-7*t,5.7-1.3*t,!i,small);g.restore();
  }
  poly(g,under,[0,1,3,-3,10,-4,6,-1,9,-1,4,2]);
  stroke(g,0,0,11,-4,-2,2,lagoon,surf);g.restore();
}
function flying(a,w,v){return w.u._wAir===a.until&&a.until>v.sim.t;}
function pinion(g,a,w,v,front,spn,pose){
  if(front)return;
  var moving=!v.calmN,attack=moving&&pose==='atk',fold=moving&&pose==='hit';
  var lift=attack?1:fold?-.3:moving?.28*Math.sin((v.gclk-a.end)*4):0;
  // 쉬는 동안에는 깃 끝을 뒤로 흘리고, 공격할 때 어깨부터 펼친다.
  var small=M.compact(v);
  for(var d=-1;d<=1;d+=2){
    sail(g,d*2,-6,d,-.42-.35*lift,.65+.15*lift,.44+lift*.35,small);
    if(!small){
      place(g,d*4,-5,d*(.38+.18*lift),.91);
      g.scale(d,1);feather(g,10,3,true,true);g.restore();
    }
  }
}
function carry(g,a,w,v){
  var q=v.calmN?0:Math.sin((v.gclk-a.end)*4);
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-2,-s*(.32+.18*q),1);g.scale(s,1);
    feather(g,9,4,true,true);
    if(!M.compact(v)){g.rotate(.53);feather(g,6,3,false,true);}
    g.restore();
  }
}
function read(c,events,i){
  var v=c.V,a=c.flight,e=events[i],b={at:v.gclk,x:c.v.x*16+8,y:c.v.y*16+8,hits:[],heal:[]};
  a.sweeps.push(b);if(e.last)a.end=b.at;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];if(!w||w.gone)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&w.u.side!==c.u.side)
      b.hits.push({x:w.x*16+8,y:w.y*16+9,id:e.id});
    if(e.t==='heal'&&w.u.side===c.u.side)b.heal.push(e.id);
    if(e.t==='wiMark'&&e.k==='aloft'&&e.id===a.id){
      a.until=c.u._wAir;a.aloft=e.ids;
      for(var j=0;j<e.ids.length;j++){
        w=v.vu[e.ids[j]];if(!w||w.gone)continue;
        if(w===c.v)M.wearWhile(c,flying,pinion);
        else w.borrowed={a:a,epoch:v.wearEpoch,keep:flying,draw:carry};
      }
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(b.hits.length){
    c.sfx('wind');
    if(!M.compactCast(v)){
      c.shake(a.end?a.big?.34:.22:.13).stop(a.end?a.big?.065:.045:.023);
      c.light(c.v.x,c.v.y,a.end?48:32,fire,.66,.36);
      if(a.end)c.boom('fireRoar').flash(sky,a.big?.075:.05);
    }
  }
  if(a.aloft||b.heal.length)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('marco',big),{guest:'marco',tier:big?5:4,own:1,
    motion:big?'세 번 날갯짓한 뒤 동료의 발에 날개 달기':'낮게 날개를 펼쳐 푸른 불로 상처 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.31:.23).castPose(surf);
      var a=M.bindCast(c,'flight',read,{big:big,sweeps:[],first:M.beatTimes(c.S)[0]});
      c.fx('bluePinion',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+1.18});
    },cancel:M.cancelCast
  });
});
// 옛 불새의 금빛 볏과 꼬리, 여섯 갈래 깃을 한 몸으로 잇는다. 어깨가 먼저 돌아도 깃 끝은 뒤늦게 휘어진다.
function plume(g,fold,wave,small){
  var count=small?4:6;
  for(var j=0;j<3;j++){
    var scale=j===0?1.07:j===1?1:.67;
    g.save();g.scale(scale,scale);g.beginPath();g.moveTo(-4,6);
    g.quadraticCurveTo(12,-29,53,-33);
    for(var i=0;i<count;i++){
      var k=i/(count-1),b=-.52+k*1.55+fold*(.22-.4*k);
      var len=77-34*k+3*Math.sin(i*2-wave),x=Math.cos(b)*len,y=Math.sin(b)*len;
      g.quadraticCurveTo(x*.7,y*.7-3,x,y-7);
      g.quadraticCurveTo(x*.87,y+7,x*.58-5,y*.58+9);
    }
    g.quadraticCurveTo(5,18,-5,12);g.fillStyle=j===0?sea:j===1?fire:sky;g.fill();g.restore();
  }
  if(!small)stroke(g,1,-1,57,-23,-8,5,hot,quill);
}
function phoenix(g,x,y,size,fold,wave,small){
  place(g,x,y,0,size);
  for(var d=-1;d<=1;d+=2){
    place(g,d*5,-2,d*(-.13+fold*1.17),1);g.scale(d,1);
    plume(g,fold,wave,small);g.restore();
    if(!small){
      var tip=d*(28+9*fold+3*Math.sin(wave)),drop=42+6*Math.cos(wave);
      stroke(g,0,8,tip,drop,d*22,6,fire,gold);
      P.oval(g,tip,drop,3,5,gold);
    }
  }
  poly(g,sea,[-11,-9,0,-18,11,-9,8,10,0,26,-8,10]);
  poly(g,fire,[-8,-9,0,-15,8,-9,6,9,0,20,-6,9]);
  poly(g,gold,[-5,1,0,6,5,1,0,18]);
  P.oval(g,0,-18,9,10,sea);P.oval(g,0,-18,7,8,fire);
  poly(g,gold,[-6,-24,-10,-34,-2,-27,0,-39,2,-27,10,-34,6,-24]);
  poly(g,gold,[-3,-17,3,-17,0,-9]);
  P.oval(g,-3,-19,1.6,1.6,hot);P.oval(g,3,-19,1.6,1.6,hot);
  g.restore();
}
// 퍼져 나간 깃이 바닥에서 불로 바뀐다. 한 색씩 모아 그려서 불꽃 수가 늘어도 붓질은 네 번이다.
function wreath(g,x,y,big,t){
  var r=(big?65:51)*(.34+.66*out(t*1.6)),count=big?14:10;
  for(var j=0;j<4;j++){
    var s=j===0?1.14:j===1?1:j===2?.71:.44;
    g.beginPath();
    for(var i=0;i<count;i++){
      var k=(i+.5)*6.2832/count,dx=Math.cos(k),xx=x+r*dx,yy=y+7+Math.sin(k)*r*.53;
      var h=(big?29:23)*s*(.86+.2*Math.sin(i*3+t*10)),w=h*.27;
      g.moveTo(xx-w,yy);
      g.quadraticCurveTo(xx-w*1.5,yy-h*.47,xx+dx*h*.6,yy-h);
      g.quadraticCurveTo(xx+dx*w*.4,yy-h*.52,xx+w,yy);
      g.quadraticCurveTo(xx,yy+w,xx-w,yy);
    }
    g.fillStyle=j===0?sea:j===1?fire:j===2?sky:gold;g.fill();
  }
}
X.kind('bluePinion',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compactCast(v),n=a.sweeps.length,b=a.sweeps[n-1],x=w.x*16+8,y=w.y*16+8;
  var t=b?v.gclk-b.at:0,still=v.calmN,dir=n===2?-1:1,u=still?.72:out(t/.38);
  var end=a.end!=null,fade=end?ramp((t-(small?.29:.68))/(small?.25:.4)):0;
  if(fade>=1)return;
  g.save();g.globalAlpha*=1-fade;
  // 기본은 한 번 낮게 감싸고, 각성은 두 번째에 날개를 걷어 올렸다가 마지막에 불을 떨치며 떠오른다.
  var open=still||b?1:ramp((v.gclk-a.at)/a.first),up=end&&!still?ramp((t-.25)/.4):0;
  var fold=still?.27:b?(dir===1?u:1-u)*(1-up):1-open;
  var size=(a.big?1.08:.86)*(small?.71:1)*(.2+.8*open);
  phoenix(g,x,y-size*(30-7*fold+(a.big?12:5)*up),size,fold,still?0:(v.gclk-a.at)*9,small);
  if(end&&!small&&t>.15)wreath(g,b.x,b.y,a.big,(t-.15)/.93);
  if(b){
    for(var i=0;t<.48&&i<b.hits.length;i++){
      var hit=b.hits[i];if(v.vu[hit.id]&&v.vu[hit.id].u.veil)continue;
      place(g,hit.x-5,hit.y+5-dir*u*5,-.6*dir,still?1:1-ramp((t-.23)/.25));feather(g,16,6,true,small);g.restore();
    }
    for(var j=0;j<b.heal.length;j++){
      var o=v.vu[b.heal[j]];if(!o||o.gone||o.u.veil)continue;
      var xx=o.x*16+8,yy=o.y*16+13;
      stroke(g,xx-10,yy,xx+10,yy-6*u,10,3,lagoon,quill);
    }
  }
  g.restore();
}});
M.solo.marco={floor:1,delay:.045,span:.73,
  scene:function(g,p){var a=p.flight;if(!a||a.cut||p.landed)return;
    stroke(g,p.x-8,p.y,p.x+8,p.y,8,2,under,surf);
  },
  draw:function(g,p,t,v){
    var a=p.flight;if(!a||a.cut||!a.aloft)return;
    for(var i=0;i<a.aloft.length;i++){
      var w=v.vu[a.aloft[i]];if(!w||w.gone||w.u.veil||!flying(a,w,v))continue;
      var dx=i%2?1:-1;
      place(g,w.x*16+8+dx*(4+7*t),w.y*16+15-19*out(t),dx*(.4-1.7*t),1-.58*t);
      g.scale(dx,1);feather(g,11,4,true,false);g.restore();
    }
  }
};
})(DS);
