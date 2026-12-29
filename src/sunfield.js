// 한빛탑 앞의 돌바닥. 전투와 대기실이 같은 좌표를 쓴다.
(function(D){
'use strict';
var R=D.sunRaid,A=D.sunArt,tau=Math.PI*2;
function circle(g,x,y,r,c){
  g.beginPath();g.arc(x,y,r,0,tau);g.strokeStyle=c;g.stroke();
}
function label(g,msg,x,y,size,c,width){
  g.font='bold '+size+'px sans-serif';g.textAlign='center';
  g.lineWidth=3;g.strokeStyle='#0c0d20';g.strokeText(msg,x,y,width);
  g.fillStyle=c;g.fillText(msg,x,y,width);
}
function spr(h,cache,step,flip,pose){
  var lk=h.lk&&D.hallLookOK(h.lk[0])?h.lk:[D.lookName(h.cls,h.tier,h.tk),''];
  var key=lk[0]+'|'+lk[1]+'|'+step+'|'+flip+'|'+pose;
  if(!cache[key])cache[key]=D.spriteCanvas(lk[0],lk[1]||'',{hd:1,step:step,flip:flip,pose:pose});
  return cache[key];
}
// 전투 중 갈라지는 조각도 같은 지면에서 잘라 낸다. 두 레이드를 오가도 계절이 섞이지 않는다.
var grounds={};
function terrace(g,c,t,calm,art){
  var theme=art?'snow':'highland',ground=grounds[theme];
  if(!ground){
    var rows=['fffhhffhhhhffhhff','ffFffFfffffFfffFf','ff.Ff..rrr..fF.ff','wf.f...rrr...f.fw',
      'wff....rrr....ffw','wff...ddddd...ffw','wf....ddddd....fw','w.f..ddddddd..f.w',
      'w.f..ddddddd..f.w','wf...ddddddd...fw','wf....ddddd....fw','wff...ddddd...ffw',
      'wff....rrr....ffw','wf.f...rrr...f.fw','wfFff..rrr..ffFfw','wwwfff=====fffwww','wwwwww=====wwwwww'];
    // 설원은 이동 가능한 11×10칸에 바위 장식이 놓이지 않는 배치를 쓴다.
    if(art)rows=rows.map(function(row){return row.replace(/[rd]/g,'.');});
    var cv=D.paintMap({rows:rows,theme:theme,seed:art?2762:39,pois:[],decor:[]},0);
    ground=grounds[theme]=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;
    var m=ground.getContext('2d'),d=cv.width/17;
    m.drawImage(cv,0,0);
    var f=m.createLinearGradient(0,0,0,cv.height);
    f.addColorStop(0,'#0a0d28f5');f.addColorStop(.22,'#12143885');f.addColorStop(.57,'#18214252');f.addColorStop(1,'#080e2daf');
    m.fillStyle=f;m.fillRect(0,0,cv.width,cv.height);
    m.globalCompositeOperation='destination-in';f=m.createLinearGradient(0,0,0,3.6*d);
    f.addColorStop(0,'transparent');f.addColorStop(.56,'#ffffff33');f.addColorStop(1,'#fff');
    m.fillStyle=f;m.fillRect(0,0,cv.width,cv.height);
  }
  g.drawImage(ground,-3*c,0,17*c,17*c);
  g.save();g.translate(5.5*c,8.5*c);g.scale(c,c);
  g.strokeStyle='#fae5a342';g.lineWidth=.035;
  circle(g,0,0,3.83,g.strokeStyle);circle(g,0,0,3.68,g.strokeStyle);
  for(var i=0;i<8;i++){
    g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,3.95);g.lineTo(-.12,3.75);
    g.lineTo(0,3.39);g.lineTo(.12,3.75);g.closePath();g.stroke();
  }
  g.restore();
  for(var side=0;side<2;side++)for(i=0;i<2;i++){
    var x=(side?10.69:.31)*c,y=(i?13.78:3.87)*c;
    var pulse=calm?0:Math.sin(8*t+x)*.04;
    halo(g,x,y-.48*c,c*1.26,'#ff9c45',.55+pulse);
    g.fillStyle='#2b2333';g.fillRect(x-c*.095,y-c*.5,c*.19,c*.5);
    g.fillStyle='#b27b52';g.fillRect(x-c*.16,y-c*.5,c*.32,c*.1);
    if(art){art.lantern(g,x,y-.71*c,c*.038);continue;}
    g.fillStyle='#ff9934';g.beginPath();g.ellipse(x,y-c*.6,c*.11,c*(.22+pulse),.15,0,tau);g.fill();
    g.fillStyle='#fff4ac';g.beginPath();g.ellipse(x,y-c*.55,c*.063,c*.13,0,0,tau);g.fill();
  }
  return ground;
}
function halo(g,x,y,r,color,a){
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,a?color+Math.round(a*255).toString(16):color);f.addColorStop(1,color.slice(0,7)+'00');
  g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);
}
// 재입장 때 이미 확정된 일격을 보여 준다. 위험 칸과 내 캐릭터는 가리지 않는다.
function bolt(g,c,x,y,ms,calm){
  if(ms==null||ms<0||ms>=2050)return;
  g.save();
  g.globalAlpha=Math.min(1,(2050-ms)/450);
  if(!calm&&ms<1050){
    var f=ms/1050;
    g.save();g.translate(x,y);g.scale(c,c);g.globalAlpha=1-f*f;
    g.lineCap='round';g.lineJoin='round';
    g.beginPath();
    for(var side=-1;side<=1;side++){
      var dx=side*.65;
      g.moveTo(dx*2,-y/c-1);g.lineTo(dx-.25,-3.1);g.lineTo(dx+.23,-3.32);
      g.lineTo(-.35+dx*.6,-1.9);g.lineTo(.33+dx*.4,-2.1);g.lineTo(0,0);
    }
    g.lineWidth=.34;g.strokeStyle='#fa341899';g.stroke();
    g.lineWidth=.15;g.strokeStyle='#ffad37';g.stroke();
    g.lineWidth=.055;g.strokeStyle='#ffffdb';g.stroke();
    g.scale(1,.36);g.lineWidth=.08;circle(g,0,0,.5+1.9*f,'#ffdd7f');
    g.restore();
  }
  label(g,'전능한 신 찡규민의 불벼락',5.5*c,1.25*c,Math.round(c*.55),'#ffdf83',9.5*c);
  g.restore();
}
function shadowKing(g,x,y,c,cast,hit,t){
  var s=D.mon6.art('duskking',240,{pose:hit>.5?'hit':cast>.1?'cast':''});
  var h=c*(4.05+.06*Math.sin(t*2)),w=h*s.width/s.height;
  halo(g,x,y-c*1.95,2.6*c,cast>.1?'#b388ffbb':'#7364c7ac');
  g.drawImage(s,x-w/2,y-h+c*.07,w,h);
}
// 긴 조준선 대신 칼끝의 궤적과 짧은 명중 섬광만 보인다.
function cut(g,x,y,c,v,dt,own){
  var k=dt/480,angle=v.kind===2?1.34:v.kind===3?-.8:.66;
  g.save();g.translate(x,y);g.rotate(angle);
  var color=v.kind===3?'#49ffe5':v.kind===2?'#ff9938':'#b4d8ff';
  g.globalAlpha*=(1-k)*(own?1:.34);
  g.scale(c*(own?1.1:.6),c*(v.kind===2?1.6:1));
  for(var i=0;i<2;i++){
    g.fillStyle=i?'#ffffde':color;
    g.beginPath();g.moveTo(-1.4,.2);
    g.quadraticCurveTo(-.3,-.5,Math.min(1.6,k*8-1),.1);
    g.quadraticCurveTo(-.2,i?-.32:.02,-1.4,.2);g.fill();
  }
  if(own&&k>.18){halo(g,0,0,.64,color);g.fillStyle='#fffffa';g.fillRect(-.035,-.6,.07,1.2);}
  g.restore();
}
// 개인 전투의 표적과 시전자를 실제로 보이는 보스와 내 발밑에 맞춘다.
function locate(e,from,to){
  var out=Object.assign({},e);
  if(e.from)out.from=[from.x,from.y];
  if(e.tiles)out.tiles=e.tiles.map(function(xy){
    var ally=e.sk&&D.SKILLS[e.sk]&&D.SKILLS[e.sk].tg==='ally',dest=ally?from:to;
    return [dest.x+xy[0]-5,dest.y+xy[1]-(ally?3:2)];
  });
  return out;
}
function effects(fight,peer){
  var v=new D.View(document.createElement('canvas')),last=0;
  v.setScene(fight.sim,{rows:fight.rows,theme:'moon',seed:37,pois:[],decor:[]});
  v.pace=v.spd=v.spdV=1;v.skillPreview=true;v.onScreen=function(){return true;};
  if(peer)v.sfx=function(){};
  v.float=function(){return {};};
  return function(g,c,t,calm,from,to,warn){
    var dt=Math.max(0,Math.min(.1,(t-last)/1000));last=t;
    v.W=11*c;v.H=14*c;v.k=v.k0=c/16;v.time+=dt;v.calmN=calm;v.lite=D.fxLite();v.fxK=v.lite?.55:1;
    v.vu.fighter.x=from.x;v.vu.fighter.y=from.y;
    v.vu.sun.x=to.x;v.vu.sun.y=to.y;
    v.skClock();
    var events=fight.drain().filter(function(e){return /^(skill|beat|ultPulse|seqEnd|atk|hit|buff|heal|shd|gearfx)$/.test(e.t);});
    if(events.length)v.handle(events.map(function(e){return locate(e,from,to);}));
    v.skFrame(dt);
    g.save();g.beginPath();g.rect(0,0,11*c,14*c);g.clip();g.globalAlpha=peer?(warn?.36:.62):warn?.66:1;
    g.scale(c/16,c/16);
    v.skDraw(g,0);v.drawFx(g,dt);v.skDraw(g,1);
    g.restore();
  };
}
// 고대신의 여섯 기술. 예고와 타격 모두 실제 범위에만 그린다.
function wrath(g,p,c,fire,t){
  var f=1-fire,i,j,x,y,k=p.k;
  g.save();g.beginPath();
  for(y=4;y<14;y++)for(x=0;x<11;x++)if(p.mask[y*11+x])g.rect(x*c,y*c,c,c);
  g.clip();g.globalAlpha=fire;g.lineJoin='round';
  g.strokeStyle=k===0?'#abebff':'#ffed94';g.lineWidth=c*.13;
  if(!k){
    for(i=0;i<11;i++)if(p.mask[44+i]){
      g.beginPath();g.moveTo((i+.5)*c,4*c);
      for(j=0;j<28;j++)g.lineTo((i+.5+.37*Math.sin(j*7.6+f*21+i))*c,(4+j*.4)*c);
      g.stroke();
    }
  }else if(k===1||k===5){
    for(y=4;y<14;y++)for(x=0;x<11;x++)if(p.mask[y*11+x]){
      g.save();g.translate((x+.5)*c,(y+1)*c);g.scale(c,c);
      for(i=-1;i<=1;i++){
        g.fillStyle=i===0?'#fff9af':k===5?'#cc304d':'#ff5d17';
        g.beginPath();g.moveTo(i*.26-.21,0);g.lineTo(i*.32+.14*Math.sin(14*t+x+y+i),-.73-f*.82);
        g.lineTo(i*.26+.21,0);g.fill();
      }
      g.restore();
    }
  }else if(k===2){
    var slope=p.origin.x<5?-1:1;
    for(i=-14;i<=28;i++){
      g.beginPath();g.moveTo((i+f)*c,0);g.lineTo((i+f+15*slope)*c,15*c);g.stroke();
    }
  }else if(k===3){
    for(i=0;i<4;i++)circle(g,(p.origin.x+.5)*c,(p.origin.y+.5)*c,c*(i*1.6+f*4),i%2?'#ffeda4':'#5b1940');
  }else{
    g.fillStyle='#4c123a';g.strokeStyle='#fff8ad';g.lineWidth=c*.07;
    for(i=0;i<14;i++){
      x=(i+.5)*c;
      if(p.across){g.fillRect(0,x-c*.42,11*c,.84*c);g.strokeRect(0,x,11*c,.02*c);}
      else{g.fillRect(x-c*.42,4*c,.84*c,10*c);g.strokeRect(x,4*c,.02*c,10*c);}
    }
  }
  g.restore();
}
// 낙뢰가 떨어질 줄마다 창 하나가 굳어 간다. 미리 보이는 가는 번개도 위험 칸 밖으로 나가지 않는다.
function lances(g,p,cast){
  for(var x=0;x<11;x++){
    if(!p.mask[44+x])continue;
    var start=x;
    while(x<10&&p.mask[45+x])x++;
    var cx=(x+start+1)/2;
    g.save();g.translate(cx,4);
    var w=x-start+1,beam=g.createLinearGradient(-.5*w,0,.5*w,0);
    beam.addColorStop(0,'#47182800');beam.addColorStop(.5,'#fff3ac65');beam.addColorStop(1,'#47182800');
    g.fillStyle=beam;g.fillRect(-.5*w,0,w,10);
    g.beginPath();g.moveTo(0,0);
    for(var j=1;j<=42;j++)g.lineTo(.14*Math.sin(67*j+x+cast*11)+.09*Math.sin(17*j+cast*33),j*.24);
    g.strokeStyle='#ffe0b9bb';g.lineWidth=.038;g.stroke();
    g.translate(0,.92+cast*.83);
    g.fillStyle='#68152d';g.strokeStyle='#ffc689';g.lineWidth=.042;
    g.beginPath();g.moveTo(0,.88);g.lineTo(-.32,-.32);g.lineTo(0,-.15);g.lineTo(.32,-.32);g.closePath();g.fill();g.stroke();
    g.fillStyle='#fff9be';g.beginPath();g.moveTo(0,.88);g.lineTo(-.09,-.06);g.lineTo(0,-.9);g.lineTo(.09,-.06);g.fill();
    g.restore();
  }
}
function embers(g,cast){
  g.fillStyle='#ff9e32ac';
  for(var j=0;j<115;j++){
    var x=(j*7.31)%11,y=4+(j*3.47+20-2.5*cast)%10;
    var h=.06+.37*((j*7.13)%1);
    g.beginPath();g.moveTo(x-.06,y);g.lineTo(x+.08,y-h);g.lineTo(x+.04,y+.04);g.fill();
    g.fillStyle=j%3?'#fff6a5':'#ffa03c';
  }
}
// 위험한 칸을 한 덩어리로 묶고 실제로 건너야 하는 경계를 굵게 그린다.
function danger(g,p,c,cast,fire,still){
  var k=p.k,o=p.origin,slash=o.x<5?-1:1;
  g.save();g.scale(c,c);
  var wall=new Path2D(),tiles=new Path2D(),seams=new Path2D();
  function hot(x,y){return R.inside(x,y)&&p.mask[11*y+x];}
  function edge(x,y,x1,y1,out){
    var path=out?wall:seams;
    path.moveTo(x,y);path.lineTo(x1,y1);
  }
  for(var y=4;y<14;y++)for(var x=0;x<11;x++){
    if(!hot(x,y))continue;
    tiles.rect(x,y,1,1);
    edge(x,y,x+1,y,!hot(x,y-1));edge(x,y,x,y+1,!hot(x-1,y));
    if(!hot(x+1,y))edge(x+1,y,x+1,y+1,true);
    if(!hot(x,y+1))edge(x,y+1,x+1,y+1,true);
  }
  g.save();g.clip(tiles);
  var danger=k===4?'#8f123e':k===3?'#a10e40':'#cb162d';
  g.globalAlpha=fire?(p.move!=null?.09+.34*fire:.38+.33*fire):.47+.25*cast;
  // 몸 뒤로 이어지는 칸은 윤곽을 살리고 얼굴 위의 붉은 막만 걷는다.
  var tint=g.createRadialGradient(o.x+.5,o.y-2.1,.42,o.x+.5,o.y-2.1,2.04);
  tint.addColorStop(0,danger+'45');tint.addColorStop(1,danger);
  g.fillStyle=tint;g.fillRect(0,4,11,10);
  g.globalAlpha=1;g.lineWidth=.027;g.strokeStyle='#ffdaae65';g.stroke(seams);
  g.lineWidth=.20;g.strokeStyle='#ff4339a5';g.stroke(wall);
  // 칸 안의 날끝은 낙뢰와 넉백의 방향을, 불씨는 두 번째 공격의 경로를 가리킨다.
  var slide=still?0:cast*cast;
  if(!fire&&!still){
    if(k===0)lances(g,p,cast);
    if(k===1||k===5)embers(g,cast);
  }
  g.lineCap='round';
  if(p.move!=null){if(!fire||still)R.bell.art.tiles(g,p,cast,fire,still);}
  else for(y=4;y<14;y++)for(x=0;x<11;x++){
    if(!hot(x,y))continue;
    if(k===0&&y%3!==1||k===0&&y===4||k===2&&(y+x)%3===0||k===4&&(y+x)%2===1)continue;
    if((k===1||k===5)&&(x+y)%3!==0)continue;
    g.save();g.translate(x+.5,y+.5);
    if(Math.abs(o.x-x)<=1&&y<o.y)g.globalAlpha=.4;
    if(k===0||k===3){
      if(k===3&&(x!==o.x||y!==o.y))g.rotate(Math.atan2(o.x-x,y-o.y));
      g.translate(0,(slide-.5)*.28);
      g.fillStyle='#fff0bb';
      g.beginPath();g.moveTo(-.21,-.06);g.lineTo(0,.22);g.lineTo(.21,-.06);
      g.lineTo(0,.04);g.fill();
      if(k===0){
        g.strokeStyle='#ffe1b488';g.lineWidth=.039;g.beginPath();
        g.moveTo(0,-.11);g.lineTo(0,-.47);g.stroke();
      }
    }else if(k===2){
      g.rotate(-slash*Math.PI/4);
      g.lineWidth=.055;g.strokeStyle='#fff2c5';g.beginPath();
      g.moveTo(0,-.43);g.lineTo(0,.4);g.moveTo(.12,-.32);g.lineTo(.12,0);g.stroke();
    }else if(k===4){
      if(p.across)g.rotate(Math.PI/2);
      g.fillStyle='#ffdc9a';
      g.beginPath();g.moveTo(-.1,0);g.lineTo(0,-.32);g.lineTo(.1,0);g.lineTo(0,.32);g.fill();
    }else{
      var salt=(x*7+y*11)%13/13;
      g.translate(0,still?0:.16-.34*((slide*2+salt)%1));
      g.fillStyle='#ff933b';g.beginPath();
      g.moveTo(-.24,.24);g.bezierCurveTo(-.4,-.03,-.1,-.1,-.12,-.45);
      g.quadraticCurveTo(.12,-.3,.12,.01);g.lineTo(.25,-.15);
      g.quadraticCurveTo(.31,.16,.18,.24);g.fill();
      g.fillStyle='#ffdf87';g.beginPath();
      g.moveTo(-.16,.18);g.quadraticCurveTo(.04,.03,-.02,-.28);
      g.quadraticCurveTo(.29,.04,.12,.18);g.fill();
      g.fillStyle='#fffbe3';g.fillRect(.01,.04,.068,.14);
    }
    g.restore();
  }
  g.restore();
  if(p.safe&&p.safe.length){
    g.fillStyle='#38ffe44f';g.strokeStyle='#85fff6';g.lineWidth=.05;
    p.safe.forEach(function(v){g.fillRect(v.x,v.y,1,1);g.strokeRect(v.x+.04,v.y+.04,.92,.92);
      if((v.x===2||v.x===8)&&(v.y===7||v.y===10))R.bell.art.lamp(g,v,cast,still);
    });
  }
  g.lineWidth=.06;g.strokeStyle=fire||cast>.78?'#fff6be':'#ff9070';g.stroke(wall);
  g.restore();
}
// 신호와 남은 시간은 보스가 움직이거나 연타가 들어와도 같은 자리에 둔다.
function casting(g,p,c,cast,ms){
  var w=Math.max(c*5.8,151),x=5.5*c,y=Math.max(12,.53*c),sec=Math.ceil(ms/100)/10;
  var name=p.k===4?'일식의 틈  1/2':p.k===5?'되돌아온 불길  2/2':p.name;
  g.save();g.translate(x,y);
  g.fillStyle='#110d1eeb';g.beginPath();g.roundRect(-w/2,-11,w,23,5);g.fill();
  g.fillStyle='#602333';g.fillRect(-w/2,10,w,4);
  g.fillStyle=cast>.78?'#ff6653':'#ffcd70';g.fillRect(-w/2,10,w*(1-cast),4);
  label(g,name+'   '+sec.toFixed(1)+'초',0,5,13,'#fff1d6',w-8);
  g.restore();
}
// 날아갈 자리에 먼저 창끝이 꽂힌다. 착지 전에는 피해가 없어서 바닥을 붉게 칠하지 않는다.
function jump(g,c,boss,land,f,still){
  g.save();g.scale(c,c);g.translate(land.x+.5,land.y+.6);
  g.lineWidth=.075;g.strokeStyle='#2a1836';g.beginPath();g.ellipse(0,0,1.26,.36,0,0,tau);g.stroke();
  g.lineWidth=.039;g.strokeStyle='#ffda89';g.stroke();
  if(!still){
    var dx=boss.x-land.x,dy=boss.y-land.y;
    for(var i=-2;i<=2;i++){
      g.strokeStyle=i?'#ffc47a85':'#fff3ad';g.lineWidth=.04;
      g.beginPath();g.moveTo(0,0);
      g.quadraticCurveTo(dx*.55,dy*.5-1.8*f,dx+i*.28,dy-1.6*f-i*.16);g.stroke();
    }
    halo(g,0,0,.8,'#ffbb48cc');
  }
  g.fillStyle='#fff8bd';g.beginPath();g.moveTo(0,0);g.lineTo(-.12,-.53);g.lineTo(0,-1.55);g.lineTo(.12,-.53);g.fill();
  g.restore();
}
function answer(g,c,x,y,bx,by,a){
  var dt=a.impact?a.now-a.impact.at:Infinity,ready=a.primed||a.u.focus;
  if(ready||a.evading){
    g.save();g.translate(x,y);g.scale(c,c);
    g.lineWidth=.065;g.strokeStyle=ready?'#85fffc':'#b9fff2';
    for(var i=0;i<3;i++){
      var rad=(a.calm?0:a.time/230)+i*tau/3;
      g.beginPath();g.arc(0,0,.73,rad,rad+1.38);g.stroke();
    }
    if(ready&&!a.calm)halo(g,0,0,1.22,'#39ffff85');
    g.restore();
  }
  if(!a.impact||a.impact.kind!==3||a.calm||dt<0||dt>=410)return;
  // 실제로 반격 피해가 들어간 순간에만 두 줄기가 보스 쪽을 가른다.
  g.save();g.translate(bx,by);g.rotate(Math.atan2(y-by,x-bx));g.scale(c,c);
  var f=dt/410,d=Math.hypot(x-bx,y-by)/c;
  g.globalAlpha=1-f;
  for(var side=-1;side<=1;side+=2){
    g.fillStyle='#42ffed';
    g.beginPath();g.moveTo(d*(1-f),0);
    g.quadraticCurveTo(d*.41,side*(.83+f),-.96,0);
    g.quadraticCurveTo(d*.33,side*(.5+f),d*(1-f),0);g.fill();
  }
  halo(g,0,0,1.2,'#8fffee');
  g.fillStyle='#e5ffff';
  for(i=0;i<8;i++){
    g.rotate(Math.PI/4);g.beginPath();g.moveTo(.05,0);g.lineTo(.6,-.085);
    g.lineTo((i%2?1:1.65)+f,0);g.lineTo(.6,.085);g.fill();
  }
  g.restore();
}
function numbers(g,c,a,x,y,bx,by){
  var e=a.impact,v=a.wound,still=a.calm;
  g.save();
  if(e&&a.now-e.at<850){
    var f=(a.now-e.at)/850,strong=e.kind===3;
    g.globalAlpha=Math.min(1,4*(1-f));
    var pos=bx+(bx>5.5*c?-1:1)*1.78*c;
    label(g,(strong?'반격  ':'')+e.total.toLocaleString('ko-KR'),pos,
      Math.max(1.77*c,by-(still?2.8:2.4+f*.8)*c),strong?19:16,strong?'#8ffff3':'#ffe69b',3.7*c);
  }
  if(v&&a.now-v.at<1020){
    g.globalAlpha=1;
    label(g,v.msg,Math.max(2*c,Math.min(x,9*c)),y-c*1.04-23,15,'#ffb995',4*c);
  }
  g.restore();
}
// 동료의 전당 사양으로 연출만 재생한다. 전송된 피해와 내 전투에는 손대지 않는다.
// 한 묶음에 여러 번 시전해도 시각별로 한 번만 재생하고, 다시 들어온 순간의 지난 기술은 건너뛴다.
function party(){
  var seen=Object.create(null),live=[],started=false;
  function receive(rows,t){
    var current=Object.create(null);
    rows.forEach(function(v){
      if(!v.active||v.dead||v.stop||!v.fight)return;
      current[v.id]=v;
      var list=v.fight.casts||[],prev=seen[v.id];
      // 전 판 동료는 마지막 기술 칸과 사용 시각만 보낸다.
      if(!list.length&&v.fight.slot&&v.fight.used>0)
        list=[{i:v.fight.slot,t:v.fight.used,x:v.x,y:v.y}];
      list.forEach(function(e){
        if(e.cut){
          live.forEach(function(a){if(a.id===v.id&&a.t===e.t)a.cut=e.cut-e.t;});
          return;
        }
        if(e.t<0||e.t>t+600||t-e.t>3400||prev!=null&&e.t<=prev)return;
        seen[v.id]=prev=e.t;
        if(!started)return;
        var id=R.skillSlots(D.hallSpec(v.hero,'c:hero'))[e.i],sk=D.SKILLS[id];
        if(!sk)return;
        var self=R.selfSkill(sk);
        live.push({id:v.id,hero:v.hero,t:e.t,start:t,i:e.i,x:e.x,y:e.y,sk:sk,self:self,
          ink:self?'#7cffe4':sk.ult?'#ffda78':'#abdeff'});
      });
    });
    started=true;
    live=live.filter(function(a){return current[a.id]&&t-a.start<4000;});
    // 동시 시전은 필살기와 가장 최근 기술부터. 각 동료에게 이름표는 한 개만 붙인다.
    live.sort(function(a,b){return (+!!b.sk.ult)-(+!!a.sk.ult)||b.t-a.t;});
  }
  function paint(g,c,t,to,calm,warn){
    var names=Object.create(null),full=0,lite=calm||D.fxLite();
    live=live.filter(function(a){
      var dt=t-a.start;
      if(dt<0||dt>=4000||a.cut!=null&&dt>=a.cut)return false;
      if(dt<1300&&!names[a.id])names[a.id]=a;
      // 시전이 몰려도 적의 경고와 내 기술을 먼저 읽을 수 있게 한다.
      if(!lite&&full<3){
        if(a.paint===undefined){
          var copy={hero:a.hero,d:0,x:5,y:5,hp:R.stats(a.hero).hp,dmg:0};
          var f=R.combat(copy,0,true);
          f.me.uc=f.me.gauge=100;
          if(f.ids[a.i]&&D.SKILLS[f.ids[a.i]]===a.sk&&f.use(a.i,0)){
            a.fight=f;a.paint=effects(f,true);
          }else a.paint=false;
        }
        if(a.paint){
          full++;
          a.fight.advance(dt);
          a.paint(g,c,dt,false,a,to,warn);
        }
      }
      if(dt<720){
        var x=(a.x+.5)*c,y=(a.y+.55)*c,k=calm?0:dt/720;
        g.save();g.lineWidth=1.8;g.globalAlpha=(warn?.56:.88)*(1-k);
        circle(g,x,y,c*(.5+k*.48),a.ink);
        if(!calm&&!a.self&&!a.paint){
          var bx=(to.x+.5)*c,by=(to.y+.5)*c;
          g.strokeStyle=a.ink;g.beginPath();g.moveTo(x+(bx-x)*Math.max(0,k*2-1),y+(by-y)*Math.max(0,k*2-1));
          g.lineTo(x+(bx-x)*Math.min(1,k*2),y+(by-y)*Math.min(1,k*2));g.stroke();
        }
        g.restore();
      }
      return true;
    });
    return names;
  }
  return {receive:receive,paint:paint};
}
// 이름표는 발밑과 내 위치를 비운다. 이웃한 이름표는 옆이나 위로 옮기고 짧은 선으로 잇는다.
function tags(g,c,players,mine){
  var blocks=[],w=11*c;
  function box(x,y,r,h){return {x:x,y:y,r:r,h:h};}
  function free(b){
    return !blocks.some(function(a){return Math.abs(a.x-b.x)<a.r+b.r&&a.y<b.y+b.h&&b.y<a.y+a.h;});
  }
  blocks.push(box((mine.x+.5)*c,mine.y*c-21,.54*c+1,c+23));
  players.forEach(function(p){blocks.push(box(p.x,p.y,.42*c,c));});
  players.sort(function(a,b){return (+!!b.fx)-(+!!a.fx)||a.y-b.y;});
  players.forEach(function(p){
    var h=p.hero,fx=p.fx,lines=[];
    if(h.own)lines.push([h.own+'의','#a3d5e9',10]);
    lines.push([h.name,'#fff1c8',11]);
    if(fx)lines.push([fx.sk.name,fx.ink,11]);
    if(p.contact)lines.push([(p.contact.k===3?'반격 ':'')+p.contact.n,p.contact.k===3?'#7effed':'#ffce88',12]);
    var width=0,height=lines.length*12+3;
    lines.forEach(function(l){g.font='bold '+l[2]+'px sans-serif';width=Math.max(width,g.measureText(l[0]).width);});
    var r=Math.min(46,Math.max(14,Math.ceil(width/2)+4)),b;
    var offsets=[0,-1,1,-2,2];
    for(var j=0;j<=2&&!b;j++)for(var i=0;i<offsets.length;i++){
      var x=Math.max(r+1,Math.min(w-r-1,p.x+offsets[i]*r));
      var rect=box(x,p.y-height-2-j*14,r+1,height+1);
      if(rect.y>=27&&free(rect)){b=rect;break;}
    }
    if(!b)return;
    blocks.push(b);
    g.save();
    if(Math.abs(b.x-p.x)>5||b.y+height<p.y-7){
      g.strokeStyle='#f2d092a3';g.lineWidth=1;
      g.beginPath();g.moveTo(p.x,p.y);g.lineTo(b.x,b.y+height);g.stroke();
    }
    g.fillStyle=fx?'#10182bf0':'#101329bd';
    g.beginPath();g.roundRect(b.x-r,b.y,r*2,height,4);g.fill();
    lines.forEach(function(l,i){label(g,l[0],b.x,b.y+11+12*i,l[2],l[1],r*2-5);});
    g.restore();
  });
}
R.field=function(cv){
  // 실제 판정 칸은 바뀌는 즉시 확정한다. 그림은 전장과 같은 보폭으로 직전 위치에서 따라간다.
  var walkers=Object.create(null);
  function glide(v,own,a){
    var now=a.now,id=v.id,path=walkers[id];
    if(!path)path=walkers[id]={x:v.x,y:v.y,tx:v.x,ty:v.y,start:now,ms:0,flip:false};
    var f=path.ms?Math.max(0,Math.min(1,(now-path.start)/path.ms)):1;
    var walk=path.push?f*(2-f):f;
    var x=path.x+(path.tx-path.x)*walk,y=path.y+(path.ty-path.y)*walk;
    if(path.tx!==v.x||path.ty!==v.y){
      var push=own&&a.thrust&&now-a.thrust.at<200;
      path.x=x;path.y=y;path.tx=v.x;path.ty=v.y;path.start=now;path.push=push;
      path.ms=push?240:own?(a.battle&&a.fight?a.fight.stride():130):Math.min(540,170*Math.hypot(x-v.x,y-v.y));
      if(v.x!==x)path.flip=v.x<x;
      f=0;
    }
    return {x:x,y:y,flip:path.flip,f:f,push:path.push&&f<1};
  }
  var paintSkills=null,team=party(),stream=R.bell.stream(),soundAt=-Infinity;
  function receive(rows,t){team.receive(rows,t);stream.receive(rows,t);}
  var g=cv.getContext('2d'),cache=Object.create(null),left,top,cell,w,h;
  function size(){
    w=cv.clientWidth;h=cv.clientHeight;
    if(!w||!h)return false;
    if(cv.width!==w*2||cv.height!==h*2){cv.width=w*2;cv.height=h*2;}
    g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
    cell=Math.min(w/11,h/14);left=(w-cell*11)/2;top=(h-cell*14)/2;
    return true;
  }
  function point(e,boss){
    if(!cell)return null;
    var box=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-box.left)*w/box.width-left)/cell);
    var y=Math.floor(((e.clientY-box.top)*h/box.height-top)/cell);
    // 발밑과 겹친 칸은 회피용으로 남긴다. 몸통은 보이는 위치에서만 누를 수 있다.
    if(boss){
      var fx=((e.clientX-box.left)*w/box.width-left)/cell-boss.x-.5;
      var fy=((e.clientY-box.top)*h/box.height-top)/cell-boss.y-.5;
      if(Math.abs(fx)<=1.43&&fy<=-.38&&fy>=-3.55)return {boss:true};
    }
    return R.inside(x,y)?{x:x,y:y}:null;
  }
  function paint(a){
    if(!size())return;
    var t=a.time/1000,p=a.p,u=a.u,c=cell,calm=a.calm,sec=calm?0:t,heroSize=c*.94;
    var course=u.course,art=course&&R.bell.art,phase=course&&course.phase(a.time);
    if(a.intro){if(course)art.intro(g,w,h,t,calm,label);else A.intro(g,w,h,t,calm);return;}
    var released=course&&R.bell.broken(p,u);
    if(released)p=null;
    var warn=p&&a.time<p.hit,cast=warn?(a.time-p.at)/(p.hit-p.at):0;
    var fire=p&&!warn&&a.time-p.hit<480?1-(a.time-p.hit)/480:0;
    if(course)art.sky(g,w,top+3.5*c,Math.max(0,sec),phase===4);
    else A.sky(g,w,top+3.5*c,sec);
    g.fillStyle='#0c1022';g.fillRect(0,top+3.5*c,w,h);
    g.save();g.translate(left,top);
    var ground=terrace(g,c,sec,calm,art);
    var boss=(course||R).bossAt(u.d,a.battle?a.time:0),bossX=(boss.x+.5)*c,bossY=(boss.y+.64)*c;
    var mine=glide(u,true,a),radius=a.radius||R.stats(u.hero).radius;
    var still=calm||D.fxLite();
    var sky=course&&a.battle&&art.weather(a.time,phase,course,p,still);
    if(sky)art.upheaval(g,sky,c,top,ground);
    if(sky&&sky.rain)art.rain(g,sky,c);
    var drum=!calm?boss.stride:0,leap=calm?0:boss.leap;
    // 서막에서 손에 쥔 해가 다시 떠오르고 도약 뒤에 꺼진다.
    if(!course&&a.battle&&(warn||fire||p&&p.k===4)){
      g.save();
      var dark=p.k>=3,glow=warn?cast:fire;
      g.fillStyle=dark?'#10071e':'#200e20';g.globalAlpha=(dark?.28:.09)+.16*glow;
      g.fillRect(-left,-top,w,h);
      if(dark){
        g.globalAlpha=warn?Math.min(1,.42+2*cast):p.k===4?1:fire;
        A.eclipse(g,5.5*c,2.2*c,c*(still?.76:.41+.46*glow),p.k===3?cast*2.45:3+sec,still);
      }
      g.restore();
    }
    var slam=calm?0:Math.sin(Math.min(1,(1-fire)*2.65)*Math.PI)*fire;
    if(a.battle){
      g.save();g.beginPath();g.rect(0,4*c,11*c,10*c);g.clip();
      // 실제로 시전할 수 있는 칸을 본편 조준처럼 비춘다. 경고 장판은 항상 이 위에 그린다.
      if(a.aim&&!a.aim.self){
        for(var gy=4;gy<14;gy++)for(var gx=0;gx<11;gx++){
          if(R.inRange({x:gx,y:gy},boss,radius)){
            g.fillStyle='#6df9f534';g.fillRect(gx*c+1,gy*c+1,c-2,c-2);
          }
        }
      }
      g.lineWidth=3;circle(g,bossX,(boss.y+.5)*c,radius*c,'#2419219e');
      g.setLineDash([c*.34,c*.10]);g.lineWidth=1.65;circle(g,bossX,(boss.y+.5)*c,radius*c,'#ffe598');
      g.restore();
    }
    if(p&&p.k===4&&!warn)jump(g,c,boss,R.pattern(u.d,p.i+1).origin,leap,calm);
    g.fillStyle='#120f29a8';g.beginPath();g.ellipse(bossX,bossY,c*1.85,c*.42,0,0,tau);g.fill();
    if(Math.abs(drum)>.1)halo(g,bossX+Math.sign(drum)*.72*c,bossY,c*.72,'#edb57366');
    g.save();g.translate(bossX,bossY);g.rotate(drum*.033+(p&&p.k===2&&!calm?(p.origin.x<5?1:-1)*(.115*cast-.17*slam):0));
    var lift=(-Math.abs(drum)*.12-leap*1.48+.26*slam-(calm?0:cast*cast*.29))*c;
    var contacts=course?stream.frame(a.time):[],byId=Object.create(null),recoil=0;
    contacts.forEach(function(e){
      byId[e.id]=e;recoil=Math.max(recoil,1-(a.time-e.at)/200);
    });
    if(course){
      g.translate(0,lift);
      // 연습 결과도 전투는 멈추지만 마지막 모습은 남는다. 개전 전만 0막이다.
      art.boss(g,c,sec,a.time<0?0:phase,a.time-course.reveal,cast,slam,Math.max(recoil,a.hit),drum,still,a.fade);
    }else if(a.drill)shadowKing(g,0,lift,c,cast,a.hit,sec);
    else A.boss(g,0,lift,4*heroSize,sec,{phase:p?p.phase:1,cast:cast,calm:calm,hit:a.hit,dead:a.fade});
    g.restore();
    if(released&&a.time<a.p.hit){
      g.save();g.translate(bossX,bossY-c*1.12);
      g.lineWidth=2;circle(g,0,0,c*.58,'#89ffe5');label(g,'해제',0,4,12,'#acfff8',1.6*c);g.restore();
    }
    var skillNames=Object.create(null),names=[];
    if(a.battle){
      skillNames=team.paint(g,c,a.time,{x:boss.x,y:boss.y-1.35},calm,warn);
      bolt(g,c,bossX,bossY-c*1.4+lift,a.bolt,calm);
      if(a.fight){
        if(!paintSkills)paintSkills=effects(a.fight);
        paintSkills(g,c,a.time,calm,mine,{x:boss.x,y:boss.y-1.35},warn);
      }
      if((warn||fire)&&p.freeze)art.frost(g,c,mine,p.hit-a.time,u.slipped===p.i,still);
      else if(warn||fire)danger(g,p,c,cast,fire,still);
      if(fire&&!still&&course&&!p.freeze&&(!sky||!sky.rain&&!sky.rift))art.strike(g,c,p,fire);
      if(fire&&!calm&&!course)wrath(g,p,c,fire,t);
      if(course){
        if(a.link!=null&&u.chime)art.link(g,c,course.pattern(u.d,u.chime.i),a.link,still);
        contacts.forEach(function(e){
          var f=(a.time-e.at)/315;
          if(f<1)art.contact(g,c,(e.x+.5)*c,(e.y+.5)*c,bossX+(e.x-boss.x)*.13*c,bossY-1.56*c+lift,e.k,f,still);
        });
        if(a.impact&&a.now-a.impact.at<315)
          art.contact(g,c,(mine.x+.5)*c,(mine.y+.5)*c,bossX,bossY-1.65*c+lift,a.impact.kind,(a.now-a.impact.at)/315,still);
        if(a.now-soundAt>130&&!document.hidden&&D.Audio){
          var local=a.impact&&a.now-a.impact.at<100,remote=contacts.length&&a.time-contacts[0].at<85;
          var age=a.time-course.reveal,split=phase===4&&(still?age<120:age>=786&&age<906);
          if(!still&&phase===4&&age>=225&&age<345){D.Audio.sfx('slash');soundAt=a.now;}
          else if(local||remote||fire>.8||split){
            D.Audio.sfx(split?'bossIn':fire>.8?'boom':local?(a.impact.kind===1?'hit':'crit'):'slash');
            soundAt=a.now;
          }
        }
      }
      if(fire&&p.push&&!calm){
        g.save();g.beginPath();g.rect(0,4*c,c*11,c*10);g.clip();
        g.globalAlpha=fire;g.lineWidth=3;
        for(var j=0;j<3;j++)circle(g,bossX,bossY,c*(1+(1-fire)*14+j*.28),j?'#ff9968':'#fff9d9');
        g.restore();
      }
    }
    function player(v,own){
      var path=own?mine:glide(v,false,a),x=(path.x+.5)*c,y=(path.y+1)*c;
      var fx=skillNames[v.id],castingNow=fx&&a.time-fx.start<235;
      var dt=castingNow?a.time-fx.start:a.now-Math.max(v.shown||v.act||0,own?v.castAt||0:0),r=own?heroSize:heroSize*.91;
      if(!own&&byId[v.id])dt=a.time-byId[v.id].at;
      var walking=path.f<1&&!calm&&!path.push,fly=v.hero.cls==='fly';
      var step=walking&&!fly?(path.f<.5?1:2):0;
      var pose=calm?'':path.push?'hit':castingNow||own&&a.now-v.castAt<235?'cast':dt>=0&&dt<235?(v.kind===1?'atk':'cast'):'';
      var lift=calm?0:path.push?.4*Math.sin(path.f*Math.PI):walking?.072*Math.sin(path.f*Math.PI):0;
      g.save();
      if(v.dead)g.globalAlpha=.42;
      if(!own)g.globalAlpha*=a.battle?(warn&&R.red(p,v)?.55:.8):.92;
      g.fillStyle='#08061299';g.beginPath();g.ellipse(x,y-3,r*.49,r*.16,0,0,tau);g.fill();
      if(own){
        var unsafe=warn&&R.red(p,u);
        g.lineWidth=5;circle(g,x,y-c*.46,c*.53,'#10182a');
        g.lineWidth=2.2;circle(g,x,y-c*.46,c*.53,'#57ffec');
        g.fillStyle=unsafe?'#a30f2c':'#073039';g.strokeStyle=unsafe?'#ffc386':'#76fff3';g.lineWidth=1.4;
        g.beginPath();g.roundRect(x-13,y-c-20,26,17,5);g.fill();g.stroke();
        label(g,unsafe?'나!':'나',x,y-c-7,12,'#ffffff',23);
      }
      var s=spr(v.hero,cache,step,pose&&!path.push?x>bossX:path.flip,pose);
      if(pose&&!path.push&&dt>=0&&dt<235){
        var ang=Math.atan2(bossY-y-c,bossX-x),lunge=c*.22*Math.sin(dt/235*Math.PI);
        x+=lunge*Math.cos(ang);y+=lunge*Math.sin(ang);
      }
      if(s)g.drawImage(s,x-r/2,y-r-c*lift,r,r);
      if(!v.dead){
        g.fillStyle='#100e20';g.fillRect(x-c*.43,y-3,c*.86,4);
        g.fillStyle=own?'#4bffdd':'#eac46e';g.fillRect(x-c*.4,y-2,c*.8*Math.min(1,v.hp/R.stats(v.hero).hp),2);
      }
      if(!own&&!v.dead)names.push({hero:v.hero,x:x,y:y-r-c*lift,fx:fx,contact:byId[v.id]});
      g.restore();
    }
    // 같은 칸의 동료는 한 번만 그린다. 경고, 이동 표식과 나는 동료의 그림보다 앞에 놓는다.
    var cells=Object.create(null);
    a.peers.forEach(function(v){
      var k=v.y*11+v.x,dt=a.now-(v.shown||v.act);
      if(!course&&a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX+(v.x-5)*.18*c,bossY-c*1.72,c,v,dt,false);
      if(v.x===u.x&&v.y===u.y){glide(v,false,a);return;}
      if(!cells[k]||cells[k].dead||skillNames[v.id])cells[k]=v;
    });
    Object.keys(cells).forEach(function(k){player(cells[k],false);});
    tags(g,c,names,mine);
    var dt=a.now-u.shown;
    if(!course&&a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX,bossY-c*1.72,c,u,dt,true);
    if(a.aim&&!u.dead){
      var ax=(mine.x+.5)*c,ay=(mine.y+.54)*c;
      var bx=a.aim.self?ax:bossX,by=a.aim.self?ay:bossY-1.7*c;
      var color=a.aim.on?'#ffdf76':'#97ffff';
      g.save();
      if(!a.aim.self){
        g.strokeStyle=color;g.lineWidth=2;g.setLineDash([6,5]);
        g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.setLineDash([]);
      }
      g.lineWidth=3;circle(g,bx,by,c*.73,'#171028');g.lineWidth=1.7;circle(g,bx,by,c*.73,color);
      g.translate(bx,by);g.fillStyle=color;
      for(var k=0;k<4;k++){
        g.beginPath();g.moveTo(0,c*.54);g.lineTo(-.12*c,c*.93);g.lineTo(.12*c,c*.93);g.fill();g.rotate(tau/4);
      }
      g.restore();
    }
    if(a.target){
      var tx=(a.target.x+.5)*c,ty=(a.target.y+.5)*c;
      var dx=u.x,dy=u.y;
      g.fillStyle='#8affef';g.strokeStyle='#102233';g.lineWidth=1.25;
      for(var n=0;n<10;n++){
        dx+=Math.sign(a.target.x-dx);dy+=Math.sign(a.target.y-dy);
        if(dx===a.target.x&&dy===a.target.y)break;
        g.beginPath();g.arc((dx+.5)*c,(dy+.5)*c,c*.095,0,tau);g.fill();g.stroke();
      }
      g.lineWidth=4;circle(g,tx,ty,.31*c,'#0e1d2c');g.lineWidth=2;circle(g,tx,ty,.31*c,'#8affef');
      g.fillStyle='#aefff3';g.fillRect(tx-2,ty-2,4,4);
    }
    var hx=(mine.x+.5)*c,hy=(mine.y+.54)*c;
    if(a.battle&&!u.dead)answer(g,c,hx,hy,bossX,bossY-c*1.72,a);
    player(u,true);
    if(a.fight&&a.fight.me.buffs.shd){
      g.lineWidth=2;circle(g,(mine.x+.5)*c,(mine.y+.5)*c,c*.64,'#82cfff');
    }
    if(a.battle){
      numbers(g,c,a,hx,hy,bossX,bossY);
      if(warn)casting(g,p,c,cast,p.hit-a.time);
      if(course&&!warn&&a.time<course.reveal&&a.time>=0&&a.time%(course.reveal/3)<1850)
        label(g,['눈길 돌진','두 등불을 나눠 지켜요','붉은 매듭을 끊어요'][phase-1],5.5*c,phase===1?.83*c:15-top,14,'#e9fdff',9*c);
    }
    if(a.note&&a.note.until>a.now){
      label(g,a.note.msg,Math.max(c*3,Math.min(c*8,bossX)),Math.max(c*(warn?1.75:.65),bossY-c*4.03),16,a.note.color,6*c);
    }
    g.restore();
  }
  return {paint:paint,point:point,receive:receive};
};
var colors=['#9c354b','#235683','#88602e','#28655c','#64418a','#356a94','#9e5333','#7e4075','#376047','#494787'];
R.wheel=function(cv,a,done){
  var g=cv.getContext('2d'),t0=performance.now(),duration=D.ui.calm()?0:4600,rad=216;
  function spin(now){
    if(!cv.isConnected)return;
    var v=duration?Math.min(1,(now-t0)/duration):1;
    var angle=tau*(6-a.target)*(1-Math.pow(1-v,4))-Math.PI/2;
    g.clearRect(0,0,480,480);g.save();g.translate(240,240);
    a.parts.forEach(function(b,i){
      var l=angle+tau*b.start,r=angle+tau*b.end;
      g.beginPath();g.moveTo(0,0);g.arc(0,0,rad,l,r);g.closePath();
      g.fillStyle=colors[i%colors.length];g.fill();g.strokeStyle='#ffd784';g.lineWidth=1.5;g.stroke();
      if(r-l>.18){
        var hero=b.row.hero,owner=hero.own&&r-l>.32;
        g.save();g.rotate((r+l)/2);
        if(owner)label(g,hero.own+'의',133,-4,18,'#cdefff',126);
        label(g,hero.name,133,owner?19:8,23,'#fff6df',132);g.restore();
      }
    });
    g.lineWidth=9;circle(g,0,0,218,'#efb958');g.lineWidth=3;circle(g,0,0,226,'#fff6c3');
    g.fillStyle='#1e1324';g.beginPath();g.arc(0,0,52,0,tau);g.fill();circle(g,0,0,52,'#ffcf70');
    label(g,a.bell?'한 벌':'한 자루',0,9,24,'#ffda8b',90);
    g.beginPath();g.moveTo(-25,-235);g.lineTo(0,-181);g.lineTo(25,-235);g.closePath();
    g.fillStyle='#ffde76';g.fill();g.strokeStyle='#4f2019';g.stroke();g.restore();
    if(v<1)requestAnimationFrame(spin);else done();
  }
  requestAnimationFrame(spin);
};
})(DS);
