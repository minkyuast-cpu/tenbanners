// 셔우드의 활과 여우 구슬. 시전마다 마지막으로 실제 맞은 사람과 시각을 따로 기억한다.
// 점수, 표적, 다음 박자는 모두 전투가 정한다. 도감, 계승 기술과 전당도 같은 붓을 쓴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,S=D.solstice={},pi=Math.PI,sin=Math.sin,cos=Math.cos;
var poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#13172c',cream='#fffce0',gold='#ffd266',fern='#105744',leaf='#82f3a2',ice='#68faff',plum='#5e2358',rose='#f04465';
function paint(k,L,draw){
  X.kind(k,{L:L,draw:function(g,p,f,time,V,x,y){
    if(p.a&&p.a.cancel)return;
    g.save();
    try{draw(g,p,f,V,x,y);}finally{g.restore();}
  }});
}
function simple(V){return V.lite||V.calmN||V.lowFx||V.fxK<1;}
function halo(g,x,y,r,c){
  var d=g.createRadialGradient(x,y,0,x,y,r);
  d.addColorStop(0,c);d.addColorStop(1,c.slice(0,7)+'00');
  g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);
}
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-r*.19,y-r*.18,x,y-r*1.38,x+r*.16,y-r*.2,x+r,y,x+r*.17,y+r*.12,x,y+r*1.23,x-r*.15,y+r*.15]);
}
function start(c,big){
  var beats=c.S.beats;
  return c.story={big:big,beats:beats,end:beats[beats.length-1],n:0,at:c.V.gclk,x:c.cx,y:c.cy};
}
S.cancel=function(c){
  if(c.story)c.story.cancel=true;
  if(c.oakDim&&c.V.ultDim===c.oakDim)c.V.ultDim=null;
};
function scene(c){
  var a=c.V.scenes||[];
  for(var i=a.length-1;i>=0;i--)
    if(a[i].qid===c.qid&&a[i].caster===c.u.id&&a[i].sk===c.e.sk)return a[i];
}
// 자동 절약으로 시전 장면이 빠진 경우에도 작게 남길 끝동작. 수동 간소화에는 붙이지 않는다.
function seal(c,x,y,angle){
  var p=scene(c),a=c.story;
  if(!a.big)return;
  if(p){p.landing=[x*16+8,y*16+6];p.axis=angle;p.chase=a.chase;}
  if(!c.calm&&!(c.V.fxK<1)){
    var m=M.solo[c.S.wi];
    c.fx('solEcho',{x:x,y:y,a:a,sid:c.S.wi,axis:angle,qid:c.qid,dur:m.span});
  }
}
paint('solEcho',1,function(g,p,f,V,x,y){
  if(!V.lowFx||V.fxK<1||V.calmN||(V.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  g.globalAlpha*=P.fade(f,.11,.65);
  M.solo[p.sid].draw(g,{landing:[x,y-2],axis:p.axis,chase:p.a.chase},f,V);
});
// 떡갈잎과 금테가 달린 활. 첫 화살 뒤의 홈을 그대로 노려 쏜다.
function oak(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,fern,[0,0,-4,-4,0,-5,-1,-11,3,-9,5,-16,7,-9,10,-9,7,-4,10,-3]);
  poly(g,leaf,[0,0,-2,-3,2,-4,1,-9,3,-7,5,-13,5,-5]);g.restore();
}
// 굵은 줄기와 양쪽으로 뻗은 가지는 사람 뒤에 둔다. 짧은 도감에서도 나무의 꼭대기가 보이게 한다.
var crown=[-32,-36,11,-24,-48,13,-10,-54,13,4,-58,14,20,-51,13,29,-42,12,37,-34,9,16,-36,12,-3,-42,13,-14,-34,10];
// 잎 무더기의 윗면만 밝히고, 아래는 가지 사이로 틈을 준다.
var tufts=[-10,-2,-7,-6,-6,-5,-4,-9,1,-9,3,-7,7,-8,7,-4,10,-2,8,2,9,5,5,6,3,9,-2,8,-4,6,-8,7,-8,4,-11,2];
var shades=['#122e29','#20543b','#51823c','#98b950'];
paint('oakTree',0,function(g,p,f,V,x,y){
  if(simple(V))return;
  var t=p.dur*f,q=out(t*8),h=Math.max(.67,Math.min(1,(y+6-V.cam.y)/74));
  g.globalAlpha*=sat(t*17)*sat((1-f)*p.dur*4);
  g.translate(x-24*p.side,y+6);g.scale(p.side*(.8+.2*q),q*h);
  oval(g,2,0,29,5,'#152725aa');
  poly(g,'#361d1b',[-22,1,-11,-6,-8,-24,-15,-31,-29,-34,-23,-39,-12,-36,-7,-32,-5,-48,6,-45,4,-30,14,-39,29,-38,14,-32,8,-23,11,-5,21,1,4,-1,-1,4,-5,-1]);
  poly(g,'#93502b',[-15,-2,-8,-8,-6,-25,-20,-35,-11,-32,-4,-25,-3,-41,2,-39,1,-27,19,-36,5,-24,8,-6,11,-2,4,-6,1,-13,-2,1,-5,-6]);
  poly(g,'#f0af50',[-12,-3,-7,-9,-5,-22,-4,-9,-7,-5,0,-13,1,-7,-1,-3,-4,-5]);
  g.translate(8+sin(t*8)*1.5,0);
  for(var j=0;j<4;j++){
    g.beginPath();
    for(var i=0;i<crown.length;i+=3){
      var u=crown[i]-j*.85,v=crown[i+1]-j*1.7,r=(crown[i+2]+2-j*j*.85)*.1;
      if(j===3){
        g.rect(u-4,v-1,r*8,2);g.rect(u-2,v-3,r*6,2);
        g.rect(u+4,v+2,2,2);continue;
      }
      for(var k=0;k<tufts.length;k+=2){
        var dx=u+tufts[k]*r,dy=v+tufts[k+1]*r;
        if(k)g.lineTo(dx,dy);else g.moveTo(dx,dy);
      }
      g.closePath();
    }
    g.fillStyle=shades[j];g.fill();
  }
});
function bow(g,pull,k,small){
  var tip=-6-6*pull,notch=-6-23*pull;
  g.save();g.scale(k,k);
  g.beginPath();g.moveTo(tip,-35);g.lineTo(notch,0);g.lineTo(tip,35);
  g.lineWidth=3;g.strokeStyle=ink;g.stroke();
  g.lineWidth=1.6;g.strokeStyle=cream;g.stroke();
  g.beginPath();g.moveTo(tip,-36);
  g.bezierCurveTo(tip+3,-25,8,-27,1,0);
  g.bezierCurveTo(8,27,tip+3,25,tip,36);
  g.lineWidth=7;g.strokeStyle=ink;g.stroke();
  g.lineWidth=4.6;g.strokeStyle=gold;g.stroke();
  g.lineWidth=1.9;g.strokeStyle='#97451c';g.stroke();
  if(!small)for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    poly(g,fern,[0,5,9,10,8,18,1,15]);oak(g,6,13,2.4,.7);
    star(g,tip,35,2.6,cream);g.restore();
  }
  star(g,1,0,4,gold);g.restore();
  return notch*k;
}
function arrow(g,x,y,r,k,second){
  place(g,x,y,r,k);
  poly(g,ink,[2,0,-11,-5,-9,-2,-25,-2,-30,-6,-38,-6,-35,0,-38,6,-30,6,-25,2,-9,2,-11,5]);
  poly(g,second?gold:'#baf044',[-24,0,-30,-4,-36,-4,-34,0,-36,4,-30,4]);
  poly(g,second?'#ff9a24':'#ae682c',[0,0,-10,4,-7,1.2,-34,1,-34,-1,-7,-1.2,-10,-4]);
  poly(g,cream,[0,0,-9,-3.5,-7,-1,-33,-1,-30,0,-9,0,-10,2]);g.restore();
}
paint('oakDraw',1,function(g,p,f,V,x,y){
  var a=p.a,i=a.n,small=simple(V),w=V.vu[a.id],done=i>=a.beats.length;
  var dx=(done?a.x:w?w.x:a.x)*16+8-x,dy=(done?a.y:w?w.y:a.y)*16+8-y;
  var r=Math.atan2(dy,dx),len=Math.sqrt(dx*dx+dy*dy),t=V.gclk-a.at;
  var q=done?1:sat(t/(a.beats[i]-(a.beats[i-1]||0))),pull=V.calmN?.8:out(q*2.6)*(1-ramp((q-.46)*5));
  var flight=V.calmN?0:ramp((q-.5)*2),k=(a.big?1:.86)*(small?.66:1),grip=15*k;
  g.translate(x,y-2);g.rotate(r);
  if(done){
    if(small)return;
    g.globalAlpha*=sat((1-f)*p.dur*5);
  }
  g.translate(grip,0);
  var notch=grip+bow(g,pull,k,small);
  if(done||i&&w&&w.u.dead)return;
  g.translate(-grip,0);
  // 당길 때는 깃의 홈이 시위에 붙고, 놓는 순간부터 촉이 표적까지 달린다.
  var first=Math.min(1.08,len/58)*(small?.74:1),scale=i?first*1.11:first;
  if(i)arrow(g,len,0,0,first,false);
  var d=notch+scale*35;d+=(len-d)*flight;
  if(!small&&flight>0){
    stroke(g,0,0,d,0,0,10,fern,leaf);
    stroke(g,0,0,d,0,0,5,gold,cream);
    halo(g,d,0,14,'#fff6739e');
  }
  arrow(g,d,0,0,scale,!!i);
});
paint('oakHit',1,function(g,p,f,V,x,y){
  var q=V.calmN?.63:out(f*2),small=simple(V),flash=sat(1-f*2.2);
  g.globalAlpha*=sat((1-f)*3);
  g.translate(x,y-2);g.rotate(p.angle);
  if(!small&&flash){
    stroke(g,-p.len,0,12,0,0,13*flash,fern,leaf);
    stroke(g,-p.len,0,28*q,0,0,7*flash,gold,cream);
    halo(g,0,0,(p.big&&p.fin?42:27)*flash,'#fdff88f0');
  }
  if(p.fin)arrow(g,4*q,0,0,(small?.72:1)*(p.big?1.29:1.08),p.big);
  if(flash)star(g,0,0,(small?5:p.big&&p.fin?20:12)*flash,cream);
  if(!p.big&&!small)for(var i=0;i<6;i++)oak(g,q*(5+i*4),(i%2?1:-1)*q*(9+i*2),i+f*5,.62);
});
paint('oakTwig',1,function(g,p,f,V,x,y){
  var dx=p.x1*16+8-x,dy=p.y1*16+8-y,len=Math.sqrt(dx*dx+dy*dy);
  g.translate(x,y-2);g.rotate(Math.atan2(dy,dx));g.globalAlpha*=1-f*f;
  stroke(g,0,0,len,0,0,3,fern,leaf);arrow(g,len,0,0,Math.min(.53,len/37),false);
  star(g,len,0,4*(1-f),cream);
});
S.bow=function(c,big){
  var a=start(c,big);
  c.who(false,function(x,y,i,u){a.id=u.id;},1);
  c.sfx('guard').pose('back',a.beats[0]*.6,3);
  if(!simple(c.V)){
    if(c.mine&&c.on){c.dim(a.end+.52);c.oakDim=c.V.ultDim;}
    c.fx('oakTree',{x:c.ux,y:c.uy,side:c.s,a:a,dur:a.end+.47});
  }
  c.fx('oakDraw',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:a.end+.32});
};
S.branch=function(c,from,to){
  c.fx('oakTwig',{x:from[0],y:from[1],x1:to[0],y1:to[1],dur:.31});
};
S.bowBeat=function(c,i,last){
  var a=c.story,id=c.ids&&c.ids[0],w=c.pos(id)||[c.cx,c.cy],dx=w[0]-c.ux,dy=w[1]-c.uy;
  var angle=Math.atan2(dy,dx);
  if(i)a.chase=id!==a.id;
  a.at=c.V.gclk;a.id=id;a.x=w[0];a.y=w[1];a.n=i+1;
  c.lunge().sfx('arrow');
  c.fx('oakHit',{x:w[0],y:w[1],angle:angle,big:a.big,len:Math.sqrt(dx*dx+dy*dy)*16,fin:last,dur:last?(a.big?.66:.45):.17,a:a});
  if(!simple(c.V))c.shake(last?(a.big?.34:.19):.12).light(w[0],w[1],last?35:20,gold,.54,.21);
  if(last){
    seal(c,w[0],w[1],angle);
    c.stop(simple(c.V)?.04:a.big?.08:.05).sfx('coinTick');
    c.ring(c.ux,c.uy,a.big?48:32,leaf,{dur:.38,rise:4});
  }else c.pose('back',.1,2);
};
// 두 번째 화살은 가운데 남는다. 첫 화살의 초록 깃과 나무 결만 양옆으로 벌어진다.
// 첫 표적이 쓰러져 다른 적을 맞혔다면 그 자리에 가를 화살이 없다.
function split(g,p,t,V){
  var pos=p.landing||[p.tx,p.ty-2],q=out(t*1.45),short=simple(V);
  place(g,pos[0],pos[1],p.axis==null?p.a:p.axis,short?.65:1);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    if(!p.chase){
      place(g,7*q,2+7*q,-.79*q,1.17);
      poly(g,ink,[2,0,-8,4,-11,2,-26,2,-31,7,-40,7,-37,-1,-18,-2,-11,-1,-10,-3]);
      poly(g,gold,[0,0,-9,3,-9,1,-32,1,-36,0,-23,-1,-17,0,-9,-1]);
      poly(g,'#baf044',[-27,1,-31,5.5,-38,5.5,-36,1]);g.restore();
      stroke(g,-6,0,-45*q,16*q,5,3*(1-t),gold,cream);
    }
    stroke(g,0,0,37*q,21*q,-10*q,5*(1-t),fern,gold);
    for(var i=0;i<(short?2:4);i++)oak(g,(17*i-19)*q,7+(i%3*9+5)*q+sin(t*5+i)*5,j*(i+5*t),.58+i*.045);
    g.restore();
  }
  g.restore();
}
// 과녁의 가운데는 비워 몸과 화살촉을 보인다. 마지막 박자 뒤에는 맞은 자리에 남긴다.
function sight(g,p){
  var r=1+(.34*(1-ramp(p.h*2)))+.12*p.pulse;
  g.translate(p.landing?p.landing[0]:p.tx,p.landing?p.landing[1]:p.ty-2);
  g.scale(r,r);
  if(p.aw){
    // 짚을 감은 과녁은 맞는 몸과 화살이 보이게 가운데를 비워 둔다.
    g.globalAlpha*=.88;
    g.scale(.93,1);
    g.beginPath();g.arc(0,0,19,0,pi*2);
    g.lineWidth=15;g.strokeStyle='#482820';g.stroke();
    g.lineWidth=12;g.strokeStyle='#e1ae62';g.stroke();
    g.lineWidth=6.7;g.strokeStyle='#c94129';g.stroke();
    g.lineWidth=1;g.strokeStyle='#ffdf9f';
    g.beginPath();g.arc(0,0,23.7,-2.97,-.4);g.stroke();
    for(var j=0;j<12;j++){
      g.rotate(pi/6);
      g.fillStyle='#8f552c';g.fillRect(22,-.5,3.8,1.1);
      g.fillStyle='#ffe0a1';g.fillRect(13,-1.7,2,1.4);
    }
    return;
  }
  for(var i=0;i<4;i++){
    g.rotate(pi/2);var d=13;
    poly(g,ink,[d-4,0,d+5,-5,d+4,0,d+5,5]);
    poly(g,gold,[d-2,0,d+3,-3,d+3,3]);
  }
}
M.solo.robinhood={scene:sight,delay:0,span:.68,draw:split,floor:0};
// 붉은 털끝을 따라 여우불이 안쪽으로 흐른다. 아홉 꼬리는 먼저 등 뒤에서 펼치고,
// 마지막에만 숲을 달리는 여우의 허리로 모아 한 몸처럼 접는다.
function plume(g,angle,r,w,s,lit){
  place(g,0,0,angle,1);g.scale(r/36,w/6);
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(15,-14,21,6+s,36,-5+s);
  g.bezierCurveTo(27,15+s,13,-1,0,3);
  g.fillStyle=lit?cream:'#cec6fa';g.strokeStyle=plum;g.lineWidth=1.6;g.stroke();g.fill();
  g.beginPath();g.moveTo(23,.1+s*.73);
  g.quadraticCurveTo(29,.5+s,36,-5+s);
  g.quadraticCurveTo(31,5+s,21,5+s*.65);
  g.lineTo(26,2+s);g.fillStyle=lit?rose:'#aa2853';g.fill();
  stroke(g,0,1,24,s*.62,-4,1.7,'#8372cc',ice);
  g.restore();
}
function pearl(g,x,y,r,small){
  if(!small)halo(g,x,y,r*3,'#3aacffcc');
  oval(g,x,y,r+1,r+1,ink);oval(g,x,y,r,r,ice);
  oval(g,x,y,r*.79,r*.79,'#3d4dac');
  oval(g,x+.15*r,y+.26*r,r*.54,r*.5,'#32cfff');
  oval(g,x-r*.3,y-r*.32,r*.31,r*.27,cream);
}
// 짧은 도감도 구슬과 실이 만나는 곳은 같다. 위로 솟는 귀와 아래로 번지는 불길만 낮춘다.
function foxHeight(V){return V.k&&V.H?Math.max(.84,Math.min(1,V.H/V.k/122)):1;}
// 등 뒤에서 가운데부터 한 쌍씩 펴고, 불꽃 끝은 양쪽으로 감는다.
// 시전 중인 꼬리는 땅에, 구슬과 여우 탈은 공중에 두어 맞는 적이 보이게 한다.
paint('foxFan',0,function(g,p,f,V,x,y){
  var a=p.a,small=simple(V),t=f*p.dur,k=(a.big?1:.83)*(small?.73:1);
  g.translate(x,y-7);g.scale(k,k*.79*foxHeight(V));g.globalAlpha*=sat(t*11);
  if(!small)halo(g,0,-8,96,'#21113def');
  g.lineJoin='round';g.lineWidth=2.8;g.strokeStyle=plum;
  for(var i=8;i>=0;i--){
    var j=Math.ceil(i/2),s=i%2?-1:1,q=V.calmN?1:out((t-j*.027)*5);
    if(!q)continue;
    var w=small?0:sin(t*6-j*.84+s*.5),tip=(j?20:9)+6*w;
    place(g,0,0,s*j*(.31+.195*q),q*(1-.025*j+.025*w));g.scale(s,1);
    g.beginPath();g.moveTo(0,0);
    g.bezierCurveTo(-6,-15,-16,-36,-13,-52);
    g.quadraticCurveTo(-10,-73,tip,-78);g.quadraticCurveTo(9,-64,10,-49);
    g.quadraticCurveTo(13,-29,0,0);
    g.stroke();g.fillStyle=j%2?'#e7deff':cream;g.fill();
    g.beginPath();g.moveTo(-13,-52);
    g.quadraticCurveTo(-10,-73,tip,-78);g.quadraticCurveTo(9,-64,10,-49);
    g.lineTo(4,-55);g.lineTo(0,-47);g.lineTo(-5,-58);g.lineTo(-10,-49);
    g.fillStyle=j%2?'#d8295b':rose;g.fill();
    if(!small){
      // 바깥 털은 뒤 꼬리에 드리운 그늘과 가는 주홍빛 결을 나눈다.
      poly(g,'#8a549559',[0,0,-6,-19,-12,-37,-12,-50,-8,-43,-9,-49,-3,-34,-3,-41,2,-27]);
      poly(g,'#ff6369',[-8,-59,-3,-68,tip-5,-76,3,-67,-4,-62,-2,-66]);
    }
    g.restore();
  }
});
// 뾰족한 귀와 눈매 사이에 붉은 불씨가 켜진다.
function foxMask(g,k,h){
  place(g,0,-20*h,0,k);g.scale(1,h);
  g.lineWidth=2.8;g.strokeStyle=plum;g.lineJoin='round';
  g.beginPath();g.moveTo(0,17);
  g.bezierCurveTo(-14,8,-29,6,-25,-26);g.lineTo(-10,-14);
  g.quadraticCurveTo(0,-17,10,-14);g.lineTo(25,-26);
  g.bezierCurveTo(29,6,14,8,0,17);g.stroke();g.fillStyle=cream;g.fill();
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,rose,[22,-20,21,-9,13,-13]);poly(g,rose,[22,1,10,6,18,5]);
    poly(g,ink,[3,0,9,-7,20,-8,14,-1,9,1]);oval(g,10,-3,2.7,2.9,ice);
    g.restore();
  }
  poly(g,rose,[0,-14,3,-8,0,-3,-3,-8]);poly(g,ink,[-3,9,3,9,0,12]);
  g.restore();
}
paint('foxGather',1,function(g,p,f,V,x,y){
  var a=p.a,small=simple(V),n=a.n,q=sat((V.gclk-a.at)/.19),r=5+n*1.12;
  g.translate(x,y-22);
  if(a.big&&(V.calmN||f*p.dur>.09))foxMask(g,(small?.76:1)*(V.calmN?1:out((f*p.dur-.09)*5)),foxHeight(V));
  pearl(g,0,0,r,small);
  for(var j=0;j<(small?2:5);j++){
    var t=j*pi*.4+(V.calmN?0:f*(a.big?9:5)),d=r+4+(V.calmN?0:3*(1-q));
    star(g,d*cos(t),d*.74*sin(t),2,j%2?ice:cream);
  }
});
paint('foxThread',1,function(g,p,f,V,x,y){
  var small=simple(V),q=V.calmN?.6:ramp(f);
  g.globalAlpha*=sat((1-f)*3);
  g.translate(x,y-1);
  var dx=(p.x1-p.x)*16,dy=(p.y1-p.y)*16-21;
  var len=Math.sqrt(dx*dx+dy*dy),bend=p.sign*(5+len*.29);
  g.rotate(Math.atan2(dy,dx));
  stroke(g,0,0,len,0,bend,small?1.5:3.3,'#6663de',ice);
  star(g,len*q,bend*2*q*(1-q),small?2:3.3,cream);
});
// 구슬이 터질 때만 여우불 아홉 송이가 퍼진다. 위쪽을 비워 돌아오는 여우가 불빛에 묻히지 않는다.
paint('foxWake',1,function(g,p,f,V,x,y){
  var q=V.calmN?.65:out(f*1.8),small=simple(V),n=small?4:9;
  g.translate(x,y-22+21*q);g.scale(1,foxHeight(V));g.globalAlpha*=sat((1-f)*2);
  var r=6+q*(p.big?62:50)*(small?.7:1);
  if(!small)halo(g,0,0,44*(1-f)+1,'#46ceffb0');
  for(var i=0;i<n;i++){
    var angle=(i+.5)*2*pi/n-pi*.5+(q-1)*.85;
    place(g,cos(angle)*r,sin(angle)*r*.61,small?0:.24*sin(i+f*9),(small?.55:1)*(1-.36*f));
    g.beginPath();g.moveTo(0,8);g.bezierCurveTo(-9,6,-10,-1,-5,-10);
    g.quadraticCurveTo(-4,-6,-2,-6);g.quadraticCurveTo(-4,-16,5,-21);
    g.bezierCurveTo(1,-9,19,2,0,8);
    g.strokeStyle='#6547c7';g.lineWidth=3;g.stroke();g.fillStyle='#4ad9ff';g.fill();
    g.beginPath();g.moveTo(0,6);g.quadraticCurveTo(-7,2,1,-9);g.quadraticCurveTo(8,3,0,6);
    g.fillStyle=cream;g.fill();g.restore();
  }
  if(!p.big)pearl(g,0,-4*q,10*(1-f),small);
});
S.fox=function(c,big){
  var a=start(c,big),dur=a.end+.1;
  c.foxFan=c.fx('foxFan',{x:c.ux,y:c.uy,dur:dur,a:a});
  c.foxPearl=c.fx('foxGather',{x:c.ux,y:c.uy,dur:dur,a:a});
  c.sfx('dark').castPose(ice).pose('rise',a.beats[0],3);
};
S.foxBeat=function(c,i,last){
  var a=c.story;a.at=c.V.gclk;a.n=i+1;
  if(last){
    if(c.foxFan)c.foxFan.t=c.foxFan.dur;
    if(c.foxPearl)c.foxPearl.t=c.foxPearl.dur;
    c.fx('foxWake',{x:c.ux,y:c.uy,big:a.big,dur:.48});
    seal(c,c.ux,c.uy,c.u.face<0?pi:0);
    c.boom('boom').stop(.04).sfx('heal');
  }else{
    c.sfx('heart');
    c.hits(function(x,y,j){
      c.fx('foxThread',{x:x,y:y,x1:c.ux,y1:c.uy,sign:(i+j)%2?1:-1,dur:a.big?.15:.24,a:a});
    },simple(c.V)?2:6);
  }
};
function run(g,p,t,V){
  var pos=p.landing||[p.x,p.y],flip=cos(p.axis||0)<0?-1:1,short=simple(V);
  place(g,pos[0],pos[1],0,short?.72:1);g.scale(flip,1);
  var k=sin(t*pi),bound=sin(2*pi*t),dx=-24+49*ramp(t*1.43),dy=-14-21*k;
  // 뛰어오를 때 뒷다리를 쭉 펴고 착지하며 머리와 구슬을 낮춘다.
  var tilt=-.28*cos(t*pi),scale=.91+.16*k;
  place(g,dx,dy,tilt,scale);
  if(!short)halo(g,0,0,31,'#6325bbaf');
  for(var j=0;j<9;j++){
    var a=(j-4)*.22;
    place(g,-10,1,pi,1);
    plume(g,a*(.6+.55*k)+.23,27+6*cos(a*2+t*7),3.2,4*sin(a*4+t*8),j%2===0);g.restore();
  }
  var front=7+8*bound,rear=-17-7*bound;
  stroke(g,6,2,10-front*.42,11,5,4,plum,'#c1b3f0');
  stroke(g,-7,0,-5,11,6,4,plum,'#c1b3f0');
  poly(g,plum,[-14,-3,-4,-5,5,-4,7,-15,13,-10,17,-14,17,-7,23,-3,17,1,12,1,9,6,front+5,7,front+2,9,7,9,2,4,-6,5,-9,8,rear,9,rear+2,6,-13,4]);
  poly(g,cream,[-13,-2,-6,-4,5,-3,8,-13,13,-8,16,-12,16,-6,22,-3,16,-1,11,0,8,5,front+4,7,7,8,2,3,-7,3,-10,7,rear+1,8,-12,4]);
  poly(g,rose,[9,-10,13,-6,10,-6]);poly(g,rose,[5,-3,9,1,10,0,9,5,4,1]);
  poly(g,ink,[12,-6,17,-4,14,-3]);poly(g,ink,[19,-4,23,-3,20,-2]);
  g.restore();
  var f=ramp((t-.58)/.39),bx=dx+22*scale*cos(tilt),by=dy+22*scale*sin(tilt);
  if(f>0)stroke(g,bx,by,0,-4,9,3*(1-f),plum,ice);
  pearl(g,bx*(1-f),by*(1-f)-4*f+8*sin(f*pi),4.7-2*f,short);
  g.restore();
}
// 바닥의 손톱 자국을 안으로 끌어당겨, 허공의 구슬과 다른 높이에 둔다.
function scent(g,p){
  g.translate(p.x,p.y+5);g.scale(1,.49);g.globalAlpha*=.78*(1-p.tail);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    place(g,0,0,p.h*2.5,1);
    var d=32-16*p.h+14*p.tail;
    stroke(g,d,-10,4,d,23,3,plum,ice);g.restore();
  }
}
M.solo.gumiho={scene:scent,delay:0,span:.86,draw:run,floor:0};
})(DS);
