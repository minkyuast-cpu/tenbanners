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
// 본편과 같은 타일을 한 번만 굽는다. 전당의 모래밭과 잔디를 두고 하단 다리와 위쪽 하늘을 연결한다.
var ground;
function terrace(g,c,t,calm){
  if(!ground){
    // 전당의 흙바닥과 나무를 같은 타일로 굽고, 다리 끝에서 한빛탑이 보이게 한다.
    var rows=['fffhhffhhhhffhhff','ffFffFfffffFfffFf','ff.Ff..rrr..fF.ff','wf.f...rrr...f.fw',
      'wff....rrr....ffw','wff...ddddd...ffw','wf....ddddd....fw','w.f..ddddddd..f.w',
      'w.f..ddddddd..f.w','wf...ddddddd...fw','wf....ddddd....fw','wff...ddddd...ffw',
      'wff....rrr....ffw','wf.f...rrr...f.fw','wfFff..rrr..ffFfw','wwwfff=====fffwww','wwwwww=====wwwwww'];
    var cv=D.paintMap({rows:rows,theme:'highland',seed:39,pois:[],decor:[]},0);
    ground=document.createElement('canvas');ground.width=cv.width;ground.height=cv.height;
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
    g.fillStyle='#ff9934';g.beginPath();g.ellipse(x,y-c*.6,c*.11,c*(.22+pulse),.15,0,tau);g.fill();
    g.fillStyle='#fff4ac';g.beginPath();g.ellipse(x,y-c*.55,c*.063,c*.13,0,0,tau);g.fill();
  }
}
function halo(g,x,y,r,color,a){
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,a?color+Math.round(a*255).toString(16):color);f.addColorStop(1,color.slice(0,7)+'00');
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
function effects(fight){
  var v=new D.View(document.createElement('canvas')),last=0;
  v.setScene(fight.sim,{rows:fight.rows,theme:'moon',seed:37,pois:[],decor:[]});
  v.pace=v.spd=v.spdV=1;v.skillPreview=true;v.onScreen=function(){return true;};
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
    g.save();g.beginPath();g.rect(0,0,11*c,14*c);g.clip();if(warn)g.globalAlpha=.66;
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
    for(i=0;i<4;i++)circle(g,(p.origin.x+.5)*c,(p.origin.y+.5)*c,c*(i*1.6+f*4),i%2?'#ffeda4':'#5b1940');
  }else{
    for(i=0;i<11;i++){x=(i+.5)*c;g.fillStyle='#4c123a';g.fillRect(x-c*.3,4*c,.6*c,c*(10-7*f));}
  }
  g.restore();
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
    A.sky(g,w,top+3.5*c,sec);
    g.fillStyle='#0c1022';g.fillRect(0,top+3.5*c,w,h);
    g.save();g.translate(left,top);
    terrace(g,c,sec,calm);
    var boss=R.bossAt(u.d,a.battle?a.time:0),bossX=(boss.x+.5)*c,bossY=(boss.y+.64)*c;
    var mine=glide(u,true,a),radius=a.radius||R.stats(u.hero).radius;
    var drum=!calm?boss.stride:0;
    if(a.battle){
      g.save();g.beginPath();g.rect(0,4*c,11*c,10*c);g.clip();
      g.lineWidth=3;circle(g,bossX,(boss.y+.5)*c,radius*c,'#2419219e');
      g.setLineDash([c*.34,c*.10]);g.lineWidth=1.65;circle(g,bossX,(boss.y+.5)*c,radius*c,'#ffe598');
      g.restore();
    }
    g.fillStyle='#120f29a8';g.beginPath();g.ellipse(bossX,bossY,c*1.85,c*.42,0,0,tau);g.fill();
    if(Math.abs(drum)>.1)halo(g,bossX+Math.sign(drum)*.72*c,bossY,c*.72,'#edb57366');
    g.save();g.translate(bossX,bossY);g.rotate(drum*.033);
    var lift=-Math.abs(drum)*.12*c;
    if(a.drill)shadowKing(g,0,lift,c,cast,a.hit,sec);
    else A.boss(g,0,lift,4*heroSize,sec,{phase:p?p.phase:1,cast:cast,calm:calm,hit:a.hit,dead:a.fade});
    g.restore();
    if(a.battle){
      if(a.fight){
        if(!paintSkills)paintSkills=effects(a.fight);
        paintSkills(g,c,a.time,calm,mine,{x:boss.x,y:boss.y-1.35},warn);
      }
      if(warn||fire){
        for(var y=4;y<14;y++)for(var x=0;x<11;x++){
          if(!p.mask[y*11+x])continue;
          var px=x*c,py=y*c;
          // 보스 상체를 통과하는 장판도 테두리와 화살표는 선명하게 유지한다.
          var behind=y<boss.y&&y>boss.y-4&&Math.abs(x-boss.x)<1.5;
          g.globalAlpha=behind?.43:1;
          g.fillStyle=fire?'#ffdc8cb0':cast>.75?'#ed271fc9':'#b70c24a8';g.fillRect(px+.5,py+.5,c-1,c-1);
          g.globalAlpha=1;g.strokeStyle=cast>.75?'#ffcc83':'#ff765f';g.lineWidth=1;g.strokeRect(px+1,py+1,c-2,c-2);
          g.strokeStyle='#fff2cb';g.lineWidth=1.5;
          g.beginPath();g.moveTo(px+c*.33,py+c*.42);g.lineTo(px+c*.5,py+c*.6);g.lineTo(px+c*.67,py+c*.42);g.stroke();
        }
      }
      if(fire&&!calm)wrath(g,p,c,fire,t);
      if(warn){
        var m=2.8*c,ax=bossX-m/2,ay=bossY-3.73*c;
        g.fillStyle='#210d17';g.fillRect(ax,ay,m,5);
        g.fillStyle='#ffbe5d';g.fillRect(ax+1,ay+1,(m-2)*(1-cast),3);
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
      var dt=a.now-(v.shown||v.act),r=own?heroSize:heroSize*.91;
      var walking=path.f<1&&!calm&&!path.push,fly=v.hero.cls==='fly';
      var step=walking&&!fly?(path.f<.5?1:2):0;
      var pose=calm?'':path.push?'hit':own&&a.now-v.castAt<235?'cast':dt>=0&&dt<235?(v.kind===1?'atk':'cast'):'';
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
      if(pose&&!path.push) {
        var ang=Math.atan2(bossY-y-c,bossX-x),lunge=c*.22*Math.sin(dt/235*Math.PI);
        x+=lunge*Math.cos(ang);y+=lunge*Math.sin(ang);
      }
      if(s)g.drawImage(s,x-r/2,y-r-c*lift,r,r);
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
      if(v.x===u.x&&v.y===u.y){glide(v,false,a);return;}
      if(!cells[k]||cells[k].dead)cells[k]=v;
    });
    Object.keys(cells).forEach(function(k){player(cells[k],false);});
    var dt=a.now-u.shown;
    if(a.battle&&!calm&&dt>=0&&dt<480)cut(g,bossX,bossY-c*1.72,c,u,dt,true);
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
    player(u,true);
    if(a.fight&&a.fight.me.buffs.shd){
      g.lineWidth=2;circle(g,(mine.x+.5)*c,(mine.y+.5)*c,c*.64,'#82cfff');
    }
    if(a.note&&a.note.until>a.now){
      label(g,a.note.msg,Math.max(c*3,Math.min(c*8,bossX)),Math.max(c*.58,bossY-c*4.03),16,a.note.color,6*c);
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
