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
R.field=function(cv){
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
    A.sky(g,w,h,sec);
    g.save();g.translate(left,top);
    var bossX=c*5.5,bossY=4*c;
    A.boss(g,bossX,bossY,4*heroSize,sec,{phase:p?p.phase:1,cast:cast,calm:calm,hit:a.hit,dead:a.fade});
    g.lineWidth=1;
    for(var y=4;y<14;y++)for(var x=0;x<11;x++){
      var hot=(warn||fire)&&p.mask[y*11+x],px=x*c,py=y*c;
      g.fillStyle=hot?(fire?'#fff5cf':cast>.75?'#ff4a37':'#b22d3a'):(x+y)%2?'#20263d':'#292d48';
      g.fillRect(px+.45,py+.45,c-.9,c-.9);
      g.fillStyle=hot?'#ffad66':y===a.reach&&a.battle?'#e8be75':'#41516b';
      g.fillRect(px+1,py+(hot?1:c-2),c-2,1);
      if(hot){
        g.strokeStyle=fire?'#ff4922':'#ff9060';g.beginPath();
        g.moveTo(px+c*.28,py+c*.6);g.lineTo(px+c*.5,py+c*.36);g.lineTo(px+c*.72,py+c*.6);g.stroke();
        if(fire&&!calm){g.fillStyle='rgba(255,170,59,'+fire+')';g.fillRect(px+c*.4,py-c*fire,c*.2,c*1.6*fire);}
      }else if((x+y)%3===0){g.fillStyle='#686491';g.fillRect(px+3,py+3,1.5,1.5);}
    }
    if(a.target){g.lineWidth=1.5;circle(g,(a.target.x+.5)*c,(a.target.y+.5)*c,.31*c,'#bffaff');}
    function player(v,own){
      var x=(v.x+.5)*c,y=(v.y+1)*c,dt=a.now-(v.shown||v.act);
      g.save();
      if(v.dead)g.globalAlpha=.38;
      if(own){
        g.lineWidth=2;circle(g,x,y-c*.45,c*.57,'#12102a');circle(g,x,y-c*.45,c*.52,'#71ffff');
      }else g.globalAlpha*=.88;
      if(dt>=0&&dt<480&&a.battle&&!calm){
        g.save();g.globalAlpha*=1-dt/480;
        g.beginPath();g.moveTo(x,y-c*.5);g.lineTo(bossX,bossY-c*1.83);
        g.lineWidth=v.kind===1?3:7;g.strokeStyle=v.kind===3?'#47ffe8':v.kind===2?'#ff9d48':'#99afff';g.stroke();
        g.lineWidth=1.3;g.strokeStyle='#fff9e5';g.stroke();g.restore();
      }
      var s=spr(v.hero,cache);
      if(s)g.drawImage(s,Math.round(x-heroSize/2),Math.round(y-heroSize),heroSize,heroSize);
      if(!v.dead){
        g.fillStyle='#100e20';g.fillRect(x-c*.43,y-3,c*.86,4);
        g.fillStyle=own?'#4bffdd':'#eac46e';g.fillRect(x-c*.4,y-2,c*.8*Math.min(1,v.hp/R.stats(v.hero).hp),2);
      }
      if(!a.battle||own)label(g,own?'나':v.hero.name,x,y-c*1.02,11,own?'#bffffa':'#ffe2b2',c*2.5);
      g.restore();
    }
    a.peers.forEach(function(v){player(v,false);});
    player(u,true);
    if(a.note&&a.note.until>a.now){
      label(g,a.note.msg,bossX,bossY-c*.35,16,a.note.color,10*c);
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
