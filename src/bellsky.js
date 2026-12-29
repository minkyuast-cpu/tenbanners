// 첫 종이 끝나고 잠시 열리는 하늘. 전투 시각만 쓰므로 관전, 재입장, 느린 화면에서도 따로 재생되지 않는다.
(function(D){
'use strict';
var A=D.sunRaid.bell.art,pi=Math.PI,night='#05060e',warm='#fff5bc';
function clamp(n){return Math.min(1,Math.max(0,n));}
function ease(n){n=clamp(n);return n*n*(3-2*n);}
function path(g,a){
  g.beginPath();g.moveTo(a[0],a[1]);
  for(var i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
  g.closePath();
}
function fill(g,c,a){path(g,a);g.fillStyle=c;g.fill();}
function oval(g,c,x,y,w,h){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.fill();
}
function bloom(g,x,y,r,col,a){
  var f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,col);f.addColorStop(1,col+'00');
  g.save();g.globalAlpha*=a;g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);g.restore();
}
A.weather=function(ms,phase,course,p,still){
  var span=course.reveal/3,age=(ms-(phase-1)*span)/1000;
  var dt=p?(ms-p.hit)/1000:10,change=phase>1&&age<2.06;
  var rain=p&&p.rocks.length&&dt>=-1.58&&dt<.98;
  var rift=p&&[1,2,3,6,9,10].indexOf(p.move)>=0&&dt>=-.31&&dt<1.12;
  var eye=change&&phase<4?ease(age/.36)*ease((1.97-age)/.39):0;
  var depth=phase>=3?1:Math.max(change?ease((2.06-age)/.56):0,rain?ease((dt+1.58)/.64)*ease((.98-dt)/.7):0);
  if(!depth&&!rift&&!rain)return null;
  return {t:still?0:ms/1000,phase:phase,age:age,change:change,p:p,dt:dt,depth:depth,eye:eye,still:still,
    rain:!still&&!!rain,rift:!still&&!!rift};
};
// 창백한 속눈썹 사이로 호박색 홍채가 돌아온다. 양쪽이 수평으로 이어지는 동공은 끝이 각진다.
function gaze(g,s){
  var a=s.age,red=s.phase===3,light=red?'#e8340a':'#ffc332';
  g.save();
  g.globalAlpha*=s.still?.78:s.eye;
  g.scale(1,s.still?1:.12+.88*s.eye);
  var rim=[-5.9,-.46,-4.2,-.92,-1.85,-1.28,1.24,-1.32,3.8,-.94,5.9,-.36,4.4,.48,2.08,1.22,-.4,1.38,-2.4,1.16,-4.38,.54];
  fill(g,'#391322',rim);
  g.scale(.97,.87);fill(g,light,rim);g.clip();
  var iris=g.createLinearGradient(0,-1.45,0,1.4);
  ['#320d1d',red?'#801815':'#ad451a',light,red?'#ff9130':warm,red?'#b51c18':'#d35f13'].forEach(function(c,i){iris.addColorStop(i*.25,c);});
  g.fillStyle=iris;g.fillRect(-6,-2,12,4);
  g.translate(s.still?0:1.2*(1-ease((a-.2)/.49))-.22*ease((a-1.16)/.15),0);
  oval(g,'#692017',0,0,3.63,2.77);
  oval(g,iris,0,0,3.47,2.69);
  for(var i=0;i<105;i++){
    var b=i*2*pi/105,n=Math.sin(137*i),x=Math.cos(b),y=Math.sin(b);
    var v=1.78+n*.32;
    fill(g,n>.2?'#6a14167d':'#fff2a974',[x*v,y*.33,x*3.61,y*1.79,x*3.52-y*.19,y*1.56]);
  }
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    for(var j=0;j<5;j++){
      var z=3.17+j*.39;
      fill(g,'#570f16b3',[z,.12,z+.12,-.34,z+.26,.17,z+.43,-.06,z+.29,.34,z+.11,-.03]);
      fill(g,'#ffdf9166',[z,.18,z+.3,.12,z+.13,.35,z-.15,.84]);
    }
    g.restore();
  }
  g.save();g.scale(s.still?1:.9+.1*ease((a-.28)/.23),s.still?1:1.83-.93*ease((a-.37)/.19));
  fill(g,'#fe6c14',[-2.94,-.33,2.88,-.36,3.2,.06,2.54,.33,-2.73,.35,-3.15,0]);
  fill(g,'#06040c',[-3.14,-.07,-2.73,-.32,1.9,-.30,2.81,-.26,3.08,.02,2.64,.28,-1.6,.29,-2.86,.21]);
  g.restore();
  fill(g,'#ffedbbbe',[-2.48,-.86,-1.92,-.98,-1.55,-.41,-2.22,-.26]);
  oval(g,'#fffcec',-1.6,-.36,.15,.13);oval(g,'#fff4c3',2.38,.42,.38,.078);
  g.restore();
  g.save();g.globalAlpha*=s.still?.7:s.eye;
  for(i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    fill(g,'#0d080e',[0,-1.76,5.9,-2,6,-.19,4.5,-.61,4.72,-.24,3.05,-.79,3.21,-.55,1.61,-.99,0,-1.11]);
    fill(g,'#873821',[0,-1.15,1.83,-1.21,3.67,-.78,1.31,-1.07]);
    fill(g,'#281522',[1.63,1.25,4.85,.4,5.88,-.34,5.91,.84,4.8,.73,5.1,1.15,3.64,.98,4.23,1.22,3.01,1.14]);
    fill(g,'#f8822c',[1.76,1.15,3.99,.68,4.96,.2,4.04,.79]);
    g.restore();
  }
  g.restore();
}
function abyss(g,s,top){
  var t=s.t,red=s.phase===4;
  g.save();g.globalAlpha=s.depth;
  var sky=g.createLinearGradient(0,-top,0,12);
  sky.addColorStop(0,'#010208');sky.addColorStop(.26,'#06040e');
  sky.addColorStop(.35,red?'#692139':'#302453');sky.addColorStop(.54,'#08071c91');sky.addColorStop(1,'#06051b82');
  g.fillStyle=sky;g.fillRect(-17,-top,45,30);
  bloom(g,3,2.6,4,red?'#d53d22':'#443cab',.36);
  for(var i=0;i<132;i++){
    var x=(i*2.781+11+t*.035)%15-2,y=Math.sin(i*793)*2.18+1.1+.22*(x-5),r=i%12?.032:.058;
    g.fillStyle=i%5?'#bbb5d7':'#fff0bf';g.fillRect(x,y,r,r);
    if(i%21===0){g.fillRect(x-.082,y,.23,.026);g.fillRect(x,y-.081,.027,.22);}
  }
  g.save();g.translate(5.5,1.62-top*.38);
  if(s.phase>=3&&s.eye<1){
    g.save();g.globalAlpha*=1-s.eye;
    g.translate(2.17,.3);
    var glow=red?'#ff3317':'#ac67fd';
    bloom(g,0,0,3.6,glow,.68);
    g.rotate(-.24);oval(g,glow,0,0,5.71,.18);
    oval(g,warm,0,0,1.41,1.41);oval(g,night,.04,.025,1.37,1.37);
    fill(g,glow,[-7,.12,-1.5,.05,-.21,.2,1.68,.06,6,-.16,1.37,.26,.24,.48,-1.51,.23]);
    fill(g,'#ffe4c8',[-5,.16,-1.64,.12,-.46,.21,1.24,.09,3.65,-.07,1.49,.17,-.5,.29]);
    g.restore();
  }
  if(s.eye)gaze(g,s);
  g.restore();g.restore();
}
// 전장에 쓰는 타일 자체를 잘라 단층을 일으킨다. 밑면이 먼저 열리고 바위가 솟았다가 본래 좌표로 돌아온다.
function heave(g,ground,x,y,side,force,angle,ice){
  var d=ground.width/17;
  var block=[-1,-.42,-.59,-.86,.52,-.8,.91,-.44,1,.46,.32,.91,-.77,.66];
  var seed=Math.sin(91*x+y*13);
  g.save();g.translate(x,y);g.scale(side*(.81+.26*seed),.88+.2*Math.sin(y*7+x));
  g.rotate(seed*.34);
  fill(g,night,block);
  var hot=ice?'#75eafd':'#ff7934';
  fill(g,hot,[-.7,-.6,.75,-.44,.91,.24,.27,.64,-.48,.51]);
  g.translate(force*.28,-force);g.rotate(angle);
  var leg=.4+force*.54;
  fill(g,'#131028',[-1,-.6,1,.38,.73,leg+.38,-.14,leg+.72,-.83,leg+.44]);
  fill(g,ice?'#44658c':'#75313a',[-.76,.58,.32,.76,-.1,leg+.64,-.71,leg+.38]);
  fill(g,ice?'#20395d':'#44203a',[.36,.64,1,.29,.67,leg+.32,.02,leg+.7]);
  fill(g,hot,[-.79,.68,-.43,.79,-.12,leg+.51,-.53,1.07]);
  fill(g,hot,[.68,.54,.4,leg+.39,.31,leg+.53,.46,1.04]);
  g.save();g.scale(1,Math.cos(angle*1.35));path(g,block);g.clip();
  g.scale(side,1);g.drawImage(ground,(x+2)*d,(y-1)*d,2*d,2*d,-1,-1,2,2);
  g.fillStyle=ice?'#3898be7d':'#71344143';g.fillRect(-1,-1,2,2);g.restore();
  fill(g,'#26182b',[.12,.77,.49,.65,-.09,leg+.64,.22,1.12]);
  fill(g,'#251529',[-.5,.64,-.4,.76,-.54,leg+.26,-.51,1.11]);
  fill(g,ice?'#d1fdff':'#ffbe6b',[-.82,.55,.24,.82,.99,.32,.34,.91,-.57,.73]);
  g.restore();
}
function rupture(g,s,ground){
  var p=s.p,change=s.change&&s.age<1.85;
  var z=change?(s.age-.1)/1.63:s.dt,ice=change?s.phase===2:p.move===6;
  var impact=change||s.rain;
  g.save();
  // 기술의 균열은 피격 칸에서만 생긴다. 막 사이의 지각 변동은 공격이 아니다.
  if(change){
    g.beginPath();g.rect(-5,3.37,21,18);g.clip();
  }else{
    g.beginPath();
    for(var y=4;y<14;y++)for(var x=0;x<11;x++)if(p.mask[11*y+x])g.rect(x,y,1,1);
    g.clip();
  }
  var grow=ease((z+.22)*4.5)*ease((1.08-z)*2.4);
  g.globalAlpha=grow;
  if(grow===0){g.restore();return;}
  var col=ice?'#39ccff':'#fa411e';
  var ox=change?5.5:p.origin.x+.5,oy=change?7.1:p.origin.y+.51;
  for(var k=0;k<10;k++){
    g.save();g.translate(ox,oy);g.rotate(k*2.4);
    var len=(6+k%4)*grow;
    fill(g,night,[0,-.24,len*.46,.13,len*.5,-.28,len,-.12,len*.55,.06,len*.52,.62,0,.19]);
    fill(g,col,[0,-.09,len*.48,.19,len*.52,-.15,len,.02,len*.54,-.03,len*.5,.43]);
    fill(g,warm,[.07,.03,len*.48,.3,len*.52,-.1,len*.5,.37]);
    g.restore();
  }
  // 한 지점에서 바깥으로 밀고, 돌아오는 울림은 외곽부터 무너뜨린다.
  for(var i=0;i<6;i++)for(var j=0;j<6;j++){
    var bx=j*1.94+.49+.43*Math.cos(j*7+i*11),by=4.97+i*1.79+.53*Math.sin(i*3+j*2);
    if(change&&Math.sin(i*11+j*17)>.71)continue;
    if(change&&Math.abs(bx-5.5)<2.8&&by<9)continue;
    var dist=Math.hypot(bx-ox,by-oy);
    var a=z-.038*(!change&&p.move===2?8-dist:dist),v=ease(a*5.8)*ease((.79-a)*2.4);
    if(v<=0)continue;
    var sign=bx<ox?-1:1,seed=(13*i+29*j)%11/11;
    var lift=v*(.8+seed)*(impact?1.17:.86);
    heave(g,ground,bx,by,sign,lift,-v*(.21+seed*1.06),ice);
    g.save();
    var dx=bx+sign*v*seed,dy=by-1.85*lift;
    g.translate(dx,dy);g.rotate(6.2*seed+v*3.2);g.scale(.14+seed,.12+seed);dx=dy=0;
    fill(g,'#160d20',[dx-.21,dy,dx+.04,dy-.24,dx+.28,dy+.05,dx,dy+.32]);
    fill(g,ice?'#85d2ff':'#ffa254',[dx-.21,dy,dx+.04,dy-.24,dx+.12,dy]);g.restore();
  }
  g.restore();
}
A.upheaval=function(g,s,c,top,ground){
  g.save();g.scale(c,c);
  if(s.depth)abyss(g,s,top/c);
  if(!s.still&&(s.change&&s.age<1.85||s.rift||s.rain&&s.dt>0))rupture(g,s,ground);
  if(s.phase===4&&s.change&&!s.still){
    g.globalAlpha=.86*ease(s.age/.18)*ease((1.94-s.age)/.66);
    g.fillStyle=night;g.fillRect(-10,-top/c,32,28);
    if(s.age>.66)bloom(g,5.5,4.38,6,'#d92113',ease((s.age-.66)/.26));
  }
  g.restore();
};
function stone(g,f,spin){
  var l=4.6+f*2.8;
  for(var i=0;i<16;i++){
    var z=(spin*.98+22.9+i*.52)%3.65,u=(i%2?-1:1)*(.47+.69*Math.abs(Math.sin(i*33)))+Math.sin(i)*.23;
    fill(g,i%3?'#ff8427':'#fff1ad',[u,-z,u+.062,-z-.14,u+.028,-z-.27-i%5*.18]);
  }
  fill(g,'#fe390a63',[-1,.25,-1.45,-2,-.55,-l*1.14,.3,-l,.57,-l*1.52,1.52,-2,.87,.44]);
  fill(g,'#ee390f',[-1,.03,-1.16,-2.4,-.72,-2,-.64,-l,.07,-l*.62,.7,-l*1.26,.93,-2.1,1.26,-2.8,.94,.51]);
  fill(g,'#ffa818',[-1,0,-.81,-3.64,-.53,-2.27,.02,-l*.98,.49,-2.76,.79,-3.02,1,.17,.44,.98,-.39,.86]);
  fill(g,warm,[-.94,-.21,-.29,-3.78,-.12,-2,.41,-4.27,1,0,.46,1,-.55,.94]);
  g.rotate(spin);
  fill(g,'#36162a',[-.81,-.45,-.36,-.92,.44,-.72,.89,-.23,.73,.61,.06,.9,-.68,.63]);
  fill(g,'#bd3f1e',[-.78,-.42,-.36,-.9,.42,-.68,.18,-.12,-.31,.13]);
  fill(g,'#ffb33b',[-.78,-.42,-.37,-.9,.28,-.73,-.29,-.71]);
  fill(g,'#752539',[.24,-.11,.46,-.69,.88,-.23,.72,.46]);
  fill(g,'#ee5c21',[-.56,.62,-.24,.07,.34,-.15,.11,.1,.23,.53,0,.24,-.18,.22]);
  fill(g,'#f05620',[-.8,-.37,-.5,-.17,-.33,-.56,.2,-.57,-.21,-.4,-.37,-.09,-.27,.06]);
  fill(g,'#211326',[.24,.5,.51,.25,.74,.42,.58,.6,.42,.54]);
  fill(g,'#ffaf29',[.22,.5,.51,.22,.74,.4,.49,.34]);
  fill(g,'#fff5c1',[-.51,.46,-.27,.04,.23,-.07,-.18,.09]);
  fill(g,warm,[-.75,.48,-.55,.62,.14,.89,-.58,.84]);
}
A.rain=function(g,s,c){
  var p=s.p,t=s.dt;
  g.save();g.scale(c,c);
  p.rocks.forEach(function(v,i){
    var x=v.x+.5,y=v.y+.5,f=clamp(1+t/(1.46-.14*(i%3))),r=p.move===15&&i===2?1.53:p.move===11?.77:1;
    if(!f)return;
    g.save();g.translate(x,y);
    if(t<0){
      oval(g,'#39182794',0,.06,r*f*1.23,r*f*.58);
      var dist=(y+2.4)*(1-f*f);
      g.translate(dist*(x>5.5?.235:-.235),-dist);g.rotate(x>5.5?.231:-.231);
      var k=r*(.34+.66*f);
      g.scale(k,k);bloom(g,0,0,2.2,'#ff7d13',.65);
      stone(g,f,i-f*3.72);
    }else{
      g.globalAlpha=ease((.89-t)*1.8);
      var u=1-Math.pow(1-clamp(t/.75),3);
      bloom(g,0,0,r*(3+u),'#ff6218',1);
      g.lineWidth=.15*(1-u)+.04;g.strokeStyle=warm;
      g.beginPath();g.ellipse(0,0,r*(.41+u*3.7),r*(.31+1.46*u),0,0,2*pi);g.stroke();
      for(var j=-4;j<=4;j++){
        var h=(j%2?2.45:4.08)*r*Math.sin(pi*clamp((t+.06)/.81)),d=j*.64*u,w=.22+.36*(1-u);
        fill(g,j%2?'#ff6422':'#ffbe45',[d-w,0,d*1.73,-h,d+w,0]);
        fill(g,warm,[d-w*.77,0,d*1.56,-h*.69,d+w*.77,0]);
      }
      for(j=0;j<11;j++){
        var b=2.4*j+i,dx=Math.cos(b)*u*3.1,dy=Math.sin(b)*u*1.34-r*(.75+.45*(j%5))*Math.sin(pi*clamp(t/.75));
        fill(g,'#68212a',[dx-.14,dy,dx+.12,dy-.2,dx+.2,dy+.27]);
        fill(g,warm,[dx,dy,dx+.18,dy+.24,dx+.22,dy+.61]);
      }
      oval(g,warm,0,0,r*1.29*(1-u),.65*(1-u));
    }
    g.restore();
  });
  g.restore();
};
})(DS);
