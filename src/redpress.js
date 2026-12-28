// 한 번 내려앉은 붉은 물이 양옆으로 솟는다. 금이 간 무릎받이는 실제로 방어가 낮아진 동안만 찬다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#210e29',wine='#600c31',ruby='#b30335',red='#f81639',rose='#ff736f',blush='#ffc9a4';
var brass='#9c4726',gold='#ffb535',ivory='#fff4bb',white='#fffbe8',slate='#51405e',steel='#9bb1cf';
function compact(v){return M.compact(v)&&!D.direction.finishPreview(v);}
function visible(v,z){var w=v.vu[z.id];return w&&!w.gone&&!w.u.veil;}
// 시전한 뒤 자리가 바뀌면 실제 마지막 박자에 선 곳에서 누른다.
// 방패가 받아낸 피해, 벽에 막힌 밀기, 다른 주문이 덮어쓴 방어는 따로 가린다.
function read(c,events,i){
  var a=c.redpress,v=c.V,e=events[i];
  if(!e.last||a.end!=null)return;
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+13;a.end=v.gclk;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='buff'&&h.s==='def')M.claspLoss(c,w,events,i,knee);
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+13;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')a.hits.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.skids.push({id:h.id,x:x,y:y,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss.push({id:h.id,x:x,y:y,n:-h.v});
  }
  if(!a.hits.length){c.sfx('water');return;}
  c.sfx('water').boom('quakeHit').stop(a.big?.09:.056).shake(a.big?.43:.29);
  if(!v.calmN){
    c.light(e.from[0],e.from[1],54,red,.62,.38).flash(rose,a.big?.1:.055);
    c.pose('sink',.24,2);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rai',big),{guest:'rai',own:1,tier:big?5:4,
    motion:big?'왕관 도장으로 붉은 물을 내리찍기':'붉은 물방울로 두 갈래 파도 일으키기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(red).dim(c.e.dur+.37).sfx('dark');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'redpress',read,{big:big,span:c.e.dur,source:c.v,hits:[],skids:[],loss:[],
        x:o[0]*16+8,y:o[1]*16+13});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('pressPool',{a:a,dur:a.span+1.72});
        c.fx('pressCrest',{a:a,dur:a.span+1.24});
      }
    },cancel:M.cancelCast
  });
});
// 걸을 때 두 판이 앞뒤로, 공격할 때 앞으로, 얻어맞을 때 금을 따라 벌어진다.
function knee(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var kick=v.calmN?0:w.lunge?sin(pi*w.lunge.t):pose==='atk'?1:0;
  var hit=v.calmN?0:pose==='hit'?1:w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,2.7+1.65*walk+2*kick,-3.3-.67*walk-kick,.28*walk-.58*kick,.74);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.2+1.45*hit),.55*s*(walk+hit),s*.35*hit,1);g.scale(s,1);
    poly(g,ink,[0,-4,5,-5,5,1,1,5,-.5,5,.9,1,-1,-1]);
    poly(g,a.big?gold:steel,[.5,-3,4,-4,4,1,1,4,2,1,0,-1]);
    poly(g,ruby,[.5,-2,3,-2,3,1,1,4,2,1,0,-1]);
    poly(g,a.big?ivory:white,[0,-3,4,-4,3,-3,1,-2]);g.restore();
  }
  g.restore();
}
function drop(g,x,y,r,k,hot){
  place(g,x,y,r,k);
  g.beginPath();g.moveTo(0,-9);g.bezierCurveTo(-2,-5,-6,-2,-5,2);
  g.bezierCurveTo(-4,8,5,8,5,1);g.quadraticCurveTo(5,-2,0,-9);
  g.fillStyle=hot?gold:ruby;g.fill();g.strokeStyle=hot?brass:wine;g.lineWidth=1.4;g.stroke();
  oval(g,-.6,.5,3.8,3.7,hot?ivory:red);oval(g,-2,-.6,1.4,2,white);
  g.restore();
}
// 눌린 연못의 가장자리만 솟고 바닥은 남는다. 나뉜 바위 틈으로 붉은 물이 차오른다.
function pool(g,a,q,d,small,still){
  var done=a.end!=null,reach=done?(still?1:out(d/.32)):0;
  var r=done?37+reach*(a.big?26:20):11+26*out(q*1.6);
  var sink=done?(still?.75:ramp((d-.3)/.69)):0;
  g.save();g.scale(1,.54);
  g.globalAlpha*=.89;
  oval(g,0,0,r,r,ink);oval(g,0,-2,r-1,r-1,wine);
  oval(g,0,-2,r*.91,r*.91,ruby);oval(g,0,-2,r*.73,r*.73,wine);
  for(var i=0;i<2;i++){
    var k=done?(reach*.64+.31-i*.21):(.17+q*.65+i*.15);
    g.beginPath();g.ellipse(0,0,k*r,k*r,0,0,2*pi);
    g.lineWidth=(done?3:1.5)*(1-.75*sink);g.strokeStyle=i?red:a.big?gold:rose;g.stroke();
  }
  if(done)for(i=0;i<(small?8:12);i++){
    var t=2*pi*i/(small?8:12)+.18,b=r*(.89+i%4*.044),s=i%2?-1:1;
    place(g,0,0,t,1);
    poly(g,ink,[0,1,b*.39,-6*s,b*.68,2*s,b,-2*s,b*.69,6*s,b*.36,2*s]);
    poly(g,red,[1,0,b*.38,-4*s,b*.68,4*s,b,-2*s,b*.68,6*s,b*.38,-1*s]);
    if(!small){
      poly(g,slate,[b*.38,-7*s,b*.57,-13*s,b*.83,-8*s,b*.68,0]);
      poly(g,a.big?gold:rose,[b*.38,-7*s,b*.57,-13*s,b*.83,-8*s,b*.56,-10*s]);
    }
    g.restore();
  }
  g.restore();
}
X.kind('pressPool',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var done=a.end!=null,still=v.calmN,small=compact(v);
  var q=still?.6:sat((v.gclk-a.at)/a.span),d=done?v.gclk-a.end:0;
  var fade=1-ramp((d-.74)/.91);
  if(!fade)return;
  place(g,done?a.x:w.x*16+8,done?a.y:w.y*16+13,0,1);
  g.globalAlpha*=fade*(done&&!a.hits.length?.55:1);
  pool(g,a,q,d,small,still);g.restore();
  if(!done)return;
  for(var i=0;i<a.skids.length;i++){
    var z=a.skids[i];if(!visible(v,z))continue;
    var len=Math.sqrt(z.dx*z.dx+z.dy*z.dy)*(still?1:out(d/.23));
    place(g,z.x,z.y,Math.atan2(z.dy,z.dx),1);
    g.globalAlpha*=fade;
    stroke(g,0,0,len,0,0,7,ink,wine);
    stroke(g,0,0,len,0,0,3,red,a.big?gold:rose);
    g.restore();
  }
}});
// 돌도장의 세 귀가 모여 왕관이 된다. 바닥에 닿은 뒤에는 양옆으로 갈라져 물에 섞인다.
function seal(g,q,d,small){
  var up=out(q/.48),fall=sat((q-.63)/.37),crack=out(d/.34),open=1-ramp(q/.49);
  var y=-22-9*up+32*fall*fall+6*crack;
  place(g,0,y,0,(.57+.43*up)*(small?.86:1));
  g.scale(1+.21*crack,1-.84*crack);g.globalAlpha*=1-ramp((d-.018)/.31);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(open*10+crack*12),0,s*(.37*open+.31*crack),1);g.scale(s,1);
    poly(g,ink,[-1,3,21,1,25,-3,25,-11,18,-13,23,-27,11,-21,1,-29]);
    poly(g,brass,[0,-4,0,-25,11,-19,21,-24,16,-9,23,-8,23,-2,0,1]);
    poly(g,gold,[0,-8,0,-24,11,-17,21,-24,15,-9,23,-9,23,-5]);
    poly(g,ivory,[5,-19,11,-17,21,-24,15,-16,11,-13]);
    poly(g,wine,[0,-12,11,-11,16,-16,14,-10,0,-8]);
    poly(g,ruby,[1,0,1,-8,22,-6,22,-3]);
    poly(g,rose,[3,-7,22,-6,21,-4,8,-5]);
    poly(g,ivory,[0,-2,21,-3,21,-2,0,0]);
    if(!small){
      oval(g,20,-24,3,3,ink);oval(g,20,-24,2,2,gold);oval(g,19,-25,1,1,ivory);
      poly(g,gold,[8,-4,12,-5,13,-2,10,-1]);
    }
    g.restore();
  }
  if(crack<.96){
    place(g,0,0,0,1-crack);
    poly(g,ink,[0,-31,11,-15,0,0,-11,-15]);
    poly(g,gold,[0,-28,9,-15,0,-2,-9,-15]);
    poly(g,ruby,[0,-25,7,-15,0,-5,-7,-15]);
    poly(g,red,[0,-25,-7,-15,4,-15]);
    poly(g,rose,[0,-25,-7,-15,-3,-12]);
    poly(g,ivory,[-1,-22,-6,-15,-3,-16]);g.restore();
  }
  g.restore();
}
// 솟은 물의 끝이 둥글게 말린다. 꼭대기는 앞으로 넘치고 밑동부터 낮아진다.
function wave(g,d,big,small){
  var lift=out(d/.28),fall=ramp((d-.23)/.56),roll=out(d/.66);
  var height=(.32+.68*lift)*(1-.91*fall);
  place(g,0,0,0,1);
  g.scale((.43+.5*out(d/.34)+.12*roll)*(big?1.07:1),height*(big?1.28:1));
  g.globalAlpha*=1-ramp((d-.43)/.38);
  g.transform(1,0,-.33*roll,1,0,0);
  g.beginPath();g.moveTo(4,3);
  g.bezierCurveTo(32,3,20,-28,39,-34);
  g.bezierCurveTo(54,-40,64,-29,62,-19);
  g.bezierCurveTo(60,-26,49,-25,49,-16);
  g.quadraticCurveTo(48,-6,67,-4);
  g.bezierCurveTo(51,6,28,13,4,3);
  g.fillStyle=wine;g.fill();g.strokeStyle=ink;g.lineWidth=2.2;g.stroke();
  g.beginPath();g.moveTo(6,3);
  g.bezierCurveTo(35,3,22,-35,47,-35);
  g.quadraticCurveTo(60,-35,62,-21);
  g.bezierCurveTo(54,-29,45,-23,45,-12);
  g.quadraticCurveTo(45,-6,58,-3);
  g.quadraticCurveTo(40,6,6,3);g.fillStyle=red;g.fill();
  g.beginPath();g.moveTo(19,-2);
  g.bezierCurveTo(33,-15,24,-32,43,-36);
  g.quadraticCurveTo(58,-39,62,-21);
  g.lineTo(56,-26);g.lineTo(57,-22);g.lineTo(51,-27);
  g.quadraticCurveTo(39,-26,36,-16);
  g.lineTo(36,-22);g.quadraticCurveTo(32,-9,19,-2);g.fillStyle=big?gold:rose;g.fill();
  stroke(g,30,-23,59,-27,-19,4,big?ivory:blush,white);
  stroke(g,24,1,47,-26,-11,4,ruby,wine);
  if(!small){
    stroke(g,16,5,43,-9,9,3,rose,blush);
    stroke(g,37,-1,50,-23,-12,3,rose,blush);
    stroke(g,32,7,61,-4,5,3,big?gold:rose,white);
    oval(g,46,-32,3,1.5,white);oval(g,38,-29,1.6,1.5,white);
  }
  g.restore();
}
function spray(g,d,big,small){
  for(var i=0;i<(small?3:9);i++){
    var t=sat((d-.036*i)/(.54+.065*(i%4)));
    if(!t||t>=1)continue;
    var x=18+i*3+(30+i%3*4)*t,y=6+i%4*3-4*t*(1-t)*(34+i%3*9);
    drop(g,x,y,t*2.7-.6,sin(pi*t)*(.29+i%3*.1),big&&i%2);
  }
}
X.kind('pressCrest',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var done=a.end!=null,still=v.calmN,small=compact(v);
  var q=done?1:still?.55:sat((v.gclk-a.at)/a.span),d=done?v.gclk-a.end:0;
  place(g,done?a.x:w.x*16+8,done?a.y:w.y*16+13,0,1);
  if(!done){
    if(a.big)seal(g,q,0,small);
    else drop(g,0,-32+29*q*q,0,1.4,false);
  }else{
    if(a.big&&d<.33&&!still)seal(g,q,d,small);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      if(d<.81){
        if(still)g.globalAlpha*=1-ramp((d-.41)/.4);
        wave(g,still?.18:d,a.big,small);
      }
      if(!still)spray(g,d,a.big,small);
      g.restore();
    }
  }
  g.restore();
  if(!done||still||d>.28)return;
  for(var i=0;i<Math.min(a.hits.length,small?4:9);i++){
    var z=a.hits[i],k=1-ramp(d/.28);if(!visible(v,z))continue;
    place(g,z.x,z.y-2,0,k);
    stroke(g,0,-32,0,4,0,8,red,a.big?ivory:white);
    poly(g,white,[-11,0,-2,-2,0,-10,2,-2,11,0,0,3]);
    g.restore();
  }
}});
// 각성 때 빠져나온 힘만 황금 방울로 떠오른다. 떨어질 때엔 물로 풀려 두 번째 타격이 없다.
M.solo.rai={floor:0,delay:.06,span:1.18,
  scene:function(g,p){
    var a=p.redpress,w=a&&a.source;
    if(!w||w.u.dead||w.u.veil||w.gone||a.cut||a.end!=null)return;
    for(var s=-1;s<=1;s+=2){
      var x=p.x+s*(53-37*p.h);
      stroke(g,x,p.y-35,p.x+s*13,p.y+5,s*26,7,ruby,rose);
      drop(g,x,p.y-35,s,1-p.h*.57,a.big);
    }
  },
  draw:function(g,p,t,v){
    var a=p.redpress;
    if(!a||!M.visibleCaster(v,a)||a.end==null||compact(v))return;
    for(var i=0;i<Math.min(a.loss.length,10);i++){
      var z=a.loss[i],k=sat((t-.021*i)*1.24);if(!visible(v,z)||!k||k>=1)continue;
      var h=sin(pi*k),s=z.x===a.x?(i%2?-1:1):z.x>a.x?1:-1;
      var x=z.x+(a.x-z.x)*k+s*h*29,y=z.y+(a.y-z.y)*k-4*k*(1-k)*(33+5*(i%3));
      stroke(g,x+s*9*h,y+14*h,x,y,-s*8,h*4,brass,ivory);
      drop(g,x,y,s*(.94-2.3*k),h*(.42+.45*z.n/30),true);
    }
  }
};
})(DS);
