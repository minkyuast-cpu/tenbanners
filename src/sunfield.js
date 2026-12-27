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
function spr(h,cache){
  var lk=h.lk&&D.hallLookOK(h.lk[0])?h.lk:[D.lookName(h.cls,h.tier,h.tk),''];
  var key=lk[0]+'|'+lk[1];
  if(!cache[key])cache[key]=D.spriteCanvas(lk[0],lk[1]||'',{hd:1});
  return cache[key];
}
// 본편과 같은 타일을 한 번만 굽는다. 위쪽 돌계단이 보스 자리, 양쪽 수풀과 물은 이동 범위 밖이다.
var ground;
function terrace(g,c){
  if(!ground){
    var rows=['ffhfwwwwwfhff','ffpfwwwwwfpff','ff#p#####p#ff','f#p_______p#f',
      'f.._______..f','f..._____...f','f.._______..f','f._________.f','f._________.f',
      'f._________.f','f._________.f','f.._______..f','f..._____...f','f.._______..f',
      'fp###===###pf','fffww===wwfff','ffwww===wwwff','fwwww===wwwwf','wwwww===wwwww'];
    var cv=D.paintMap({rows:rows,theme:'moon',seed:37,pois:[],decor:[]},0);
    ground=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;
    var m=ground.getContext('2d'),d=cv.width/13;
    m.drawImage(cv,0,0);
    var f=m.createLinearGradient(0,0,0,cv.height);
    f.addColorStop(0,'#12132aee');f.addColorStop(.21,'#10132b22');f.addColorStop(.74,'#1e173533');f.addColorStop(1,'#0c1125');
    m.fillStyle=f;m.fillRect(0,0,cv.width,cv.height);
    m.globalCompositeOperation='destination-in';f=m.createLinearGradient(0,0,0,3*d);
    f.addColorStop(0,'transparent');f.addColorStop(.65,'#0009');f.addColorStop(1,'#000');
    m.fillStyle=f;m.fillRect(0,0,cv.width,cv.height);
  }
  g.drawImage(ground,-c,0,13*c,19*c);
  g.fillStyle='#0b0e254a';g.fillRect(0,4*c,11*c,10*c);
  g.lineWidth=1;g.strokeStyle='#edc28b99';g.strokeRect(.5,4*c,11*c-1,10*c);
  g.save();g.translate(c*5.5,c*4);g.scale(1,.19);
  g.fillStyle='#09081498';g.beginPath();g.arc(0,0,1.8*c,0,tau);g.fill();g.restore();
}
function halo(g,x,y,r,color){
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00');
  g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);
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
// 시전자의 판정은 전당 엔진에서 난다. 기술 그림만 보스가 있는 네 줄에 겹쳐 경고 칸과 조작을 가리지 않는다.
function effects(fight){
  var v=new D.View(document.createElement('canvas')),last=0;
  v.setScene(fight.sim,{rows:fight.rows,theme:'moon',seed:37,pois:[],decor:[]});
  v.pace=v.spd=v.spdV=1;v.skillPreview=true;v.onScreen=function(){return true;};
  v.float=function(){return {};};
  return function(g,c,t,calm){
    var dt=Math.max(0,Math.min(.1,(t-last)/1000));last=t;
    v.W=11*c;v.H=9*c;v.k=v.k0=c/16;v.time+=dt;v.calmN=calm;v.lite=D.fxLite();v.fxK=v.lite?.55:1;
    v.skClock();
    var events=fight.drain().filter(function(e){return /^(skill|beat|ultPulse|atk|hit|buff|heal|shd|gearfx)$/.test(e.t);});
    if(events.length)v.handle(events);
    v.skFrame(dt);
    g.save();g.beginPath();g.rect(0,0,11*c,4*c);g.clip();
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
    for(i=0;i<=28;i++){
      g.beginPath();g.moveTo((i+f)*c,0);g.lineTo((i+f-15)*c,15*c);g.stroke();
    }
  }else if(k===3){
    for(i=0;i<4;i++)circle(g,5.5*c,8.5*c,c*(i*1.6+f*4),i%2?'#ffeda4':'#5b1940');
  }else{
    for(i=0;i<11;i++){x=(i+.5)*c;g.fillStyle='#4c123a';g.fillRect(x-c*.3,4*c,.6*c,c*(10-7*f));}
  }
  g.restore();
}
R.field=function(cv){
  var paintSkills=null;
  var g=cv.getContext('2d'),cache=Object.create(null),left,top,cell,w,h;
  function size(){
    w=cv.clientWidth;h=cv.clientHeight;
    if(!w||!h)return false;
    if(cv.width!==w*2||cv.height!==h*2){cv.width=w*2;cv.height=h*2;}
    g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
    cell=Math.min(w/11,h/14);left=(w-cell*11)/2;top=(h-cell*14)/2;
    return true;
  }
  function point(e){
    if(!cell)return null;
    var box=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-box.left)*w/box.width-left)/cell);
    var y=Math.floor(((e.clientY-box.top)*h/box.height-top)/cell);
    return R.inside(x,y)?{x:x,y:y}:null;
  }
  function paint(a){
    if(!size())return;
    var t=a.time/1000,p=a.p,u=a.u,c=cell,calm=a.calm,sec=calm?0:t,heroSize=c*.94;
    if(a.intro){A.intro(g,w,h,t,calm);return;}
    var warn=p&&a.time<p.hit,cast=warn?(a.time-p.at)/(p.hit-p.at):0;
    var fire=p&&!warn&&a.time-p.hit<480?1-(a.time-p.hit)/480:0;
    A.sky(g,w,top+4*c,sec);
    g.fillStyle='#0c1022';g.fillRect(0,top+4*c,w,h-top-4*c);
    g.save();g.translate(left,top);
    var bossX=c*5.5,bossY=4*c;
    terrace(g,c);
    if(a.drill)shadowKing(g,bossX,bossY,c,cast,a.hit,sec);
    else A.boss(g,bossX,bossY,4*heroSize,sec,{phase:p?p.phase:1,cast:cast,calm:calm,hit:a.hit,dead:a.fade});
    g.lineWidth=1;
    for(var y=4;y<14;y++)for(var x=0;x<11;x++){
      var hot=(warn||fire)&&p.mask[y*11+x],px=x*c,py=y*c;
      if(hot){
        g.fillStyle=fire?'#ffebb6ed':cast>.75?'#f53224dc':'#ab1024d4';
        g.fillRect(px+.5,py+.5,c-1,c-1);
        g.fillStyle='#ffd39d';g.fillRect(px+1,py+1,(c-2)*(1-cast),2);
        g.strokeStyle='#ffbb8e';g.lineWidth=1.5;g.beginPath();
        var dir=p.push?1:-1;
        g.moveTo(px+c*.3,py+c*(.5-dir*.1));g.lineTo(px+c*.5,py+c*(.5+dir*.1));g.lineTo(px+c*.7,py+c*(.5-dir*.1));g.stroke();
        if(fire&&!calm){g.fillStyle='rgba(255,127,39,'+fire+')';g.fillRect(px+c*.4,py-c*fire,c*.2,c*1.6*fire);}
      }else{
        g.strokeStyle='#18213949';g.lineWidth=.8;g.strokeRect(px,py,c,c);
        g.fillStyle='#fff7bb55';g.fillRect(px-.8,py-.8,1.6,1.6);
      }
    }
    if(a.battle){
      if(a.fight){
        if(!paintSkills)paintSkills=effects(a.fight);
        paintSkills(g,c,a.time,calm);
      }
      if(fire&&!calm)wrath(g,p,c,fire,t);
      if(warn){
        g.fillStyle='#200817';g.fillRect(0,4*c-5,c*11,5);
        g.fillStyle='#ffc369';g.fillRect(0,4*c-4,c*11*cast,3);
      }
      g.fillStyle='#49261aab';g.fillRect(0,(a.reach+1)*c-2,11*c,4);
      g.fillStyle='#ffdc73';g.fillRect(0,(a.reach+1)*c-1,11*c,2);
      if(fire&&p.push&&!calm){
        g.save();g.beginPath();g.rect(0,4*c,c*11,c*10);g.clip();
        g.globalAlpha=fire;g.lineWidth=3;
        for(var j=0;j<3;j++)circle(g,bossX,bossY-1.3*c,(1+(1-fire)*14+j*.28)*c,j?'#ff9968':'#fff9d9');
        g.restore();
      }
    }
    function player(v,own){
      var x=(v.x+.5)*c,y=(v.y+1)*c,dt=a.now-(v.shown||v.act),r=own?heroSize:heroSize*.84;
      g.save();
      if(own&&a.thrust&&!calm){
        var k=Math.min(1,(a.now-a.thrust.at)/240);
        y-=c*(a.thrust.by*(1-k)*(1-k)+.39*Math.sin(k*Math.PI));
      }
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
      var s=spr(v.hero,cache);
      if(s)g.drawImage(s,Math.round(x-r/2),Math.round(y-r),r,r);
      if(!v.dead){
        g.fillStyle='#100e20';g.fillRect(x-c*.43,y-3,c*.86,4);
        g.fillStyle=own?'#4bffdd':'#eac46e';g.fillRect(x-c*.4,y-2,c*.8*Math.min(1,v.hp/R.stats(v.hero).hp),2);
      }
      if(!a.battle&&!own)label(g,v.hero.name,x,y-c*.94,10,'#ffe2b2',c*1.9);
      g.restore();
    }
    // 같은 칸의 동료는 한 번만 그린다. 경고, 이동 표식과 나는 동료의 그림보다 앞에 놓는다.
    var cells=Object.create(null);
    a.peers.forEach(function(v){
      var k=v.y*11+v.x,dt=a.now-(v.shown||v.act);
      if(a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX+(v.x-5)*.18*c,bossY-c*1.72,c,v,dt,false);
      if(v.x===u.x&&v.y===u.y)return;
      if(!cells[k]||cells[k].dead)cells[k]=v;
    });
    Object.keys(cells).forEach(function(k){player(cells[k],false);});
    var dt=a.now-u.shown;
    if(a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX,bossY-c*1.72,c,u,dt,true);
    if(a.target){
      var tx=(a.target.x+.5)*c,ty=(a.target.y+.5)*c;
      g.lineWidth=4;circle(g,tx,ty,.31*c,'#0e1d2c');g.lineWidth=2;circle(g,tx,ty,.31*c,'#8affef');
      g.fillStyle='#aefff3';g.fillRect(tx-2,ty-2,4,4);
    }
    player(u,true);
    if(a.fight&&a.fight.me.buffs.shd){
      g.lineWidth=2;circle(g,(u.x+.5)*c,(u.y+.5)*c,c*.64,'#82cfff');
    }
    if(a.note&&a.note.until>a.now){
      label(g,a.note.msg,bossX,bossY-c*.55,16,a.note.color,10*c);
    }
    g.restore();
  }
  return {paint:paint,point:point};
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
        g.save();g.rotate((r+l)/2);label(g,b.row.hero.name,133,8,23,'#fff6df',132);g.restore();
      }
    });
    g.lineWidth=9;circle(g,0,0,218,'#efb958');g.lineWidth=3;circle(g,0,0,226,'#fff6c3');
    g.fillStyle='#1e1324';g.beginPath();g.arc(0,0,52,0,tau);g.fill();circle(g,0,0,52,'#ffcf70');
    label(g,'한 자루',0,9,24,'#ffda8b',90);
    g.beginPath();g.moveTo(-25,-235);g.lineTo(0,-181);g.lineTo(25,-235);g.closePath();
    g.fillStyle='#ffde76';g.fill();g.strokeStyle='#4f2019';g.stroke();g.restore();
    if(v<1)requestAnimationFrame(spin);else done();
  }
  requestAnimationFrame(spin);
};
})(DS);
