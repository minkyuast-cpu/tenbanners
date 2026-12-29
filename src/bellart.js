// 한빛탑 첫눈. 뿔의 결, 양털과 주둥이는 작은 원화에 그리고 전장에서는 관절별로 움직인다.
(function(D){
'use strict';
var B=D.sunRaid.bell,A=B.art={},ink='#16172c',ice='#a3d8ec',gold='#f0ae49',pale='#fff4d1',cache={};
function poly(g,col,xy){
  g.fillStyle=col;g.beginPath();g.moveTo(xy[0],xy[1]);
  for(var i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
  g.closePath();g.fill();
}
function dot(g,col,x,y,r,h){
  g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,h||r,0,0,Math.PI*2);g.fill();
}
function pair(g,fn){
  for(var i=-1;i<=1;i+=2){g.save();g.scale(i,1);fn(g,i);g.restore();}
}
function wool(g,x,y,r){
  dot(g,'#4b526e',x,y,r+1);dot(g,'#99a7be',x,y,r);
  dot(g,'#e4e5da',x,y-r*.2,r*.92,r*.8);
  dot(g,'#fff9de',x-1,y-r*.43,r*.7,r*.55);
}
function horn(g){
  var bands=['#39283b','#784239','#c77c43','#f8c870','#fff2be'];
  // 바깥에서 안으로 점점 가늘어지는 나선
  for(var ring=0;ring<2;ring++)for(var j=0;j<100;j++){
    var f=j/100,a=-2.82+f*6.98,r=18-14*f,x=28+Math.cos(a)*r,y=-4+Math.sin(a)*r,w=8-6.5*f;
    if(!ring){dot(g,ink,x,y,w+1.5);continue;}
    var seam=j%6===0&&j<80;
    dot(g,bands[seam?0:1],x,y,w);
    dot(g,bands[seam?1:2],x,y-w*.18,w*.78);
    dot(g,bands[seam?2:3],x+.25*w,y-.35*w,w*.47);
    if(!seam&&j%6<4)dot(g,bands[4],x+.36*w,y-.56*w,w*.21);
  }
}
function ram(g){
  pair(g,function(g){
    horn(g);
    poly(g,ink,[12,2,33,8,26,16,14,12]);poly(g,'#f7dfbd',[14,4,30,9,25,13,13,9]);
    poly(g,'#bc705e',[14,6,26,10,22,12,13,9]);
    dot(g,gold,25,15,2,3);
    poly(g,ink,[-1,-14,13,-14,19,-4,16,11,8,22,0,26]);
    poly(g,'#91a2b5',[-1,-13,13,-12,17,-3,14,10,6,21,-1,23]);
    poly(g,'#ffefc9',[-1,-12,11,-11,15,-1,8,10,6,19,-1,22]);
    poly(g,'#fff9df',[-1,-11,8,-9,4,7,3,18,-1,19]);
    poly(g,'#af4238',[14,-6,12,2,5,5,10,-2]);
    poly(g,ink,[16,-1,12,6,7,6,5,4]);g.fillStyle='#e59535';g.fillRect(8,4,4,1);
    poly(g,'#c95741',[13,7,9,12,10,8]);
    poly(g,'#383041',[0,19,4,16,0,16]);
    poly(g,'#a88475',[0,19,3,21,0,20]);
    wool(g,13,-13,7);wool(g,8,-18,7);
  });
  wool(g,0,-16,9);
  poly(g,'#c44331',[-3,-9,0,-4,3,-9,0,0]);
}
function beast(g){
  pair(g,function(g){
    poly(g,'#0c1228',[-1,-21,11,-20,26,-33,25,-10,31,-3,25,-4,35,13,24,10,28,21,12,13,5,21,-1,19]);
    poly(g,'#477294',[0,-19,12,-17,24,-30,22,-7,28,-4,20,-5,32,10,19,5,25,17,6,9,0,16]);
    poly(g,ice,[10,-15,24,-30,20,-21,14,-14,22,-12,25,-8,16,-10,20,-3]);
    poly(g,'#11172f',[14,-14,22,-23,19,-11]);
    poly(g,'#243455',[-1,-17,6,-17,16,-9,23,2,14,-1,21,9,6,6,0,13]);
    poly(g,'#5f9cb7',[0,-16,8,-13,10,-8,5,-12,8,-4]);
    poly(g,ink,[-1,-9,6,-1,20,-7,13,1,22,6,8,5,3,13,-1,13]);
    poly(g,'#ef4629',[3,0,18,-5,10,3,6,3]);
    poly(g,'#fff3a4',[5,0,13,-2,9,1,6,1]);
    poly(g,'#8db7c6',[4,5,19,3,12,7,21,10,12,9,11,14,5,14]);
    poly(g,'#f2eed3',[4,8,13,7,7,11,10,12,7,19,6,13,3,14]);
    poly(g,'#afc9cd',[-1,2,4,5,8,13,0,15]);
  });
  poly(g,ink,[-6,9,-3,7,4,7,6,9,0,14]);
  g.fillStyle='#7192ac';g.fillRect(-3,8,6,1);
}
function coat(g,dark){
  pair(g,function(g){
    poly(g,ink,[-1,-20,22,-14,36,6,32,32,24,19,12,36,0,31]);
    poly(g,dark?'#253656':'#6a2a3b',[-1,-20,18,-12,34,5,30,26,24,10,10,32,-1,25]);
    if(dark){
      for(var i=0;i<5;i++){
        var x=i*5,y=-1+Math.sin(i*2)*4;
        poly(g,i%2?'#304966':'#42668a',[x-6,y,x+6,y-5,x+15,y+19,x+6,y+13,x+4,y+24]);
        poly(g,'#83bcd0',[x+6,y-5,x+15,y+19,x+7,y+8]);
      }
    }else{
      wool(g,27,0,10);wool(g,31,11,8);wool(g,22,17,10);wool(g,11,21,9);
      wool(g,21,7,9);wool(g,13,10,11);wool(g,0,17,10);
    }
    poly(g,'#571f37',[0,20,29,10,22,19,3,27,0,35]);
    poly(g,'#d54530',[0,21,25,13,20,18,0,25]);
    poly(g,gold,[0,24,20,18,14,22,0,26]);
  });
}
function foot(g,dark){
  poly(g,ink,[-10,-16,9,-18,9,0,-10,0]);
  if(!dark){
    poly(g,'#b5bfca',[-8,-15,6,-17,6,-7,1,-5,-8,-7]);
    g.fillStyle=gold;g.fillRect(-8,-8,15,2);
    poly(g,'#665164',[-8,-4,6,-5,7,-2,-9,-2]);
  }else{
    poly(g,'#466188',[-10,-16,6,-17,13,-7,7,-9,8,-3,-11,-4]);
    for(var i=-7;i<=6;i+=6)poly(g,pale,[i,-6,i+4,-6,i-2,2]);
  }
}
function sprite(g,type,dark,x,y,rot){
  var key=type+Number(dark),c=cache[key];
  if(!c){
    c=cache[key]=document.createElement('canvas');c.width=112;c.height=84;
    var ctx=c.getContext('2d');ctx.translate(56,38);
    ({head:dark?beast:ram,coat:coat,foot:foot})[type](ctx,dark);
  }
  g.save();g.translate(x,y);g.rotate(rot||0);
  g.drawImage(c,-56,-38);
  g.restore();
}
function bell(g,x,y,r,a){
  g.save();g.translate(x,y);g.scale(r,r);g.rotate(a);
  dot(g,ink,0,-1,2.4);dot(g,'#ab6330',0,-1,1.4);
  dot(g,ink,0,4,6.5,6);dot(g,'#ad4c29',0,4,5.5,5);
  dot(g,gold,-.45,3,4.9,4);dot(g,pale,-2,2.2,1.5,1.2);
  poly(g,ink,[-6,5,-1,6,-1,8,1,8,1,6,6,5,4,7,0,8,-4,7]);
  dot(g,ink,0,5,1.3);g.fillStyle=ink;g.fillRect(-.6,5,1.2,4);g.restore();
}
// 가죽을 안쪽에서 잡아당긴다. 뿔과 앞섶이 함께 넘어지고 끊어진 털실은 각자 다른 쪽에 남는다.
function smooth(t){
  t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);
}
function forepaw(g,curl){
  poly(g,'#080e20',[-13,-2,-8,-10,6,-14,14,-4,10,4,13,8,4,7,2,11,-11,9]);
  poly(g,'#2e405d',[-10,-3,-4,-10,5,-12,11,-5,4,-5,9,2,0,0,-7,6]);
  poly(g,ice,[-6,-9,5,-12,9,-8,2,-10,4,-7]);
  for(var k=-1;k<=1;k++){
    g.save();g.translate(k*6,1-Math.abs(k)*1.4);g.rotate(-.29+curl*.58+k*.14);
    dot(g,'#0a1025',0,0,4.6,5.6);dot(g,'#47617f',0,-1.4,3.4,3);
    poly(g,'#0c0d1b',[-3,0,2,-1,4,7,3,11,-5,17,-2,9]);
    poly(g,'#bbd6da',[-2,1,2,0,3,7,1,11,-4,15,0,9]);
    poly(g,'#fff6cc',[1,0,2,0,3,7,1,11,-4,15,1,8]);
    g.restore();
  }
}
function maw(g,jaw,snarl){
  g.save();g.scale(1+snarl*.16,1);
  poly(g,'#0a0b19',[-13,5,13,5,10,17+jaw,0,22+jaw,-10,17+jaw]);
  poly(g,'#6d2039',[-9,9,9,9,6,15+jaw,0,19+jaw,-6,15+jaw]);
  poly(g,'#170e1c',[-7,8,7,8,4,10+jaw,-4,10+jaw]);
  poly(g,'#b93c4a',[-5,17+jaw,-3,13+jaw,2,12+jaw,6,16+jaw,0,19+jaw]);
  poly(g,'#58769d',[-10,15+jaw,0,18+jaw,10,15+jaw,6,20+jaw,0,22+jaw,-6,20+jaw]);
  pair(g,function(g){
    poly(g,pale,[5,16+jaw,8,9+jaw,8,16+jaw,3,18+jaw,1,15+jaw]);
    poly(g,ice,[1,18+jaw,9,16+jaw,3,20+jaw]);
    if(snarl>.02)poly(g,pale,[8,11,12,8,10,17,9,19+snarl*6,7,14]);
  });
  g.restore();
  sprite(g,'head',true,0,0);
  if(!snarl)return;
  pair(g,function(g){
    poly(g,'#fff8dd',[4,12,8,13,6,18+snarl*5]);
    poly(g,'#fff5bc',[9,11,12,10,11,15+snarl*4]);
    poly(g,'#151121',[2,-1,19,-7,13,2,7,5]);
    poly(g,'#ff3617',[3,0,19,-6,11,3,6,3]);
    poly(g,pale,[4,0,15,-3,10,2,7,2]);
    poly(g,'#230c1b',[8,-1,10,-3,9,3]);
    g.globalAlpha*=snarl;
    poly(g,'#fa271d',[11,1,38,-11,20,-5,56,-12,24,-4,34,-4]);
    poly(g,pale,[13,-1,31,-6,20,-2]);
  });
}
function skin(g,t,pull){
  var split=smooth((t-.19)/.28),rush=smooth((t-.67)/.27),fling=smooth((t-.84)/.57);
  pair(g,function(g,side){
    var k=side===1?1:.86,base=split*5+pull*9+34*rush+45*fling;
    g.save();
    g.translate(base,(fling*fling*60-22*Math.sin(fling*Math.PI))*k-side*pull*3);
    g.rotate(k*(.11*pull+.33*rush+fling*1.26));
    g.globalAlpha*=1-smooth((t-1.02)/.35);
    var teeth=[0,-28,3,-14,-1,-9,4,-4,0,1,2,6,-4,12,4,11,-2,22,3,29,-4,38,5,35,1,48];
    var seam=teeth.map(function(n,i){return i%2?n:n*split;});
    g.save();g.beginPath();g.moveTo(0,-40);
    for(var i=0;i<seam.length;i+=2)g.lineTo(seam[i],seam[i+1]);
    g.lineTo(0,59);g.lineTo(57,59);g.lineTo(57,-40);g.closePath();g.clip();
    sprite(g,'coat',false,0,10);sprite(g,'head',false,0,0);
    bell(g,24,22,.7,pull);
    poly(g,'#dc4c31',[15,-8,25,-10,41,21,32,17,28,24,21,-6]);
    g.restore();
    if(split){
      g.save();g.globalAlpha*=split;
      g.beginPath();g.moveTo(0,-26);
      for(i=2;i<seam.length;i+=2)g.lineTo(seam[i],seam[i+1]);
      g.lineWidth=2.3;g.strokeStyle='#462033';g.stroke();g.lineWidth=1.15;g.strokeStyle='#ffbd7c';g.stroke();
      for(i=0;i<9;i++){
        var y=i*8-21,thread=Math.sin(i*31+side)*2;
        poly(g,i%2?'#fbf1d9':'#9ba4b8',[2,y,thread-3-pull*4,y+4,3,y+4]);
        if(t<.68+i*.019){
          var cord=base*(.74+Math.sin(i*4)*.14);
          poly(g,'#fae5be',[0,y,-cord,y+3-thread,-base-2,y+thread,-cord,y+4.2-thread,1,y+1.4]);
        }
      }
      g.restore();
    }
    g.restore();
    var grip=smooth((t-.18-(side+1)*.048)/.14);
    if(grip>0&&t<1.7){
      var paw=pull*9+rush*20+split*6;
      g.save();g.translate(paw+1,5+side*4+7*pull-2*rush+15*fling);
      g.rotate(-1.32+pull*.32+rush*.88+fling*.32);
      g.scale(grip,grip);g.globalAlpha*=1-smooth((t-1.21)/.48);
      forepaw(g,split-rush);g.restore();
    }
    for(i=0;i<13&&rush>0&&t<1.54;i++){
      var f=smooth((t-.69-i*.006)/.85),dx=12+f*(32+i*5),dy=5+Math.cos(i*34)*36*f+31*f*f-16*Math.sin(f*4);
      g.save();g.translate(dx,dy);g.rotate(f*(i-5));g.globalAlpha*=1-f;
      poly(g,i%3?pale:'#b0bfca',[-2,-1,0,-2,4,-4,2,0,-2,2]);g.restore();
    }
  });
  if(t<1.37){
    g.save();g.globalAlpha*=1-fling;
    bell(g,-21*fling,30+38*fling*fling+3*pull,1.12,fling*8);g.restore();
  }
}
function reveal(g,t){
  var pull=smooth((t-.34)/.19),jump=smooth((t-.72)/.25);
  var roar=jump*(1-smooth((t-1.26)/.49)),land=smooth((t-1.26)/.66);
  var size=1+.48*smooth(t/.35)+.86*jump-.34*smooth((t-1)/.23)-1*land;
  var shiver=Math.sin(78*t)*pull*(1-jump);
  g.save();g.translate(shiver*1.8,-52+4*pull-14*roar);g.scale(size,size);
  pair(g,function(g){sprite(g,'foot',t>.73,17+5*jump,52,0);});
  if(t>.29){
    g.save();g.globalAlpha*=smooth((t-.29)/.19);
    g.save();g.globalAlpha*=jump;sprite(g,'coat',true,0,10);g.restore();
    if(t<.93){
      var z=1-jump;
      g.save();g.globalAlpha*=z;dot(g,'#070710',0,3,13+14*jump,24);
      pair(g,function(g){
        poly(g,'#a02922',[1,0,19,-8,10,5,5,4]);
        poly(g,'#ff390b',[2,0,16,-5,9,3,6,3]);poly(g,pale,[4,.5,12,-2,8,1.6]);
      });g.restore();
    }
    g.globalAlpha*=jump;g.translate(0,-5*roar);
    maw(g,2+roar*16,roar);
    g.restore();
  }
  if(t<1.7)skin(g,t,pull);
  g.restore();
}
A.boss=function(g,c,t,phase,elapsed,cast,slam,hit,walk,still,fade){
  var dark=phase===4;
  var beat=still?0:Math.sin(t*3),brace=still?0:cast*cast;
  g.save();g.scale(c/22,c/22);g.globalAlpha*=1-(fade||0)*.86;
  if(dark&&!still&&elapsed>=0&&elapsed<1920){
    reveal(g,elapsed/1000);g.restore();return;
  }
  g.translate(0,hit*(still?0:-3.6)+(fade||0)*8);
  pair(g,function(g,side){
    var lift=still?0:Math.max(0,walk*side)*6+brace*(side>0?8:0);
    sprite(g,'foot',dark,17+(dark?5:0),-lift,side*lift*.015);
    poly(g,'#852c3c',[14,-35,31,-28,38,-12+beat*3,32,-14,32,-7,23,-25]);
    poly(g,'#f06b41',[24,-30,31,-28,36,-16+beat*3]);
  });
  var y=-42+beat*1.5+brace*4+slam*5;
  sprite(g,'coat',dark,0,y,walk*.045);
  g.translate(0,y-10+brace*5+slam*3);g.rotate(beat*.023+walk*.052+(still?0:hit*.08));
  if(dark){
    maw(g,still?1:2+brace*7+slam*6,still?0:brace*.55+slam*.45);
  }else{
    sprite(g,'head',false,0,0);
    if(phase>=2)pair(g,function(g){
      // 2막부터 가면 안쪽까지 드러나는 가로 동공
      var open=(phase===3?3.45:2.86)+brace*.44;
      g.translate(10.6,3.65);g.rotate(-.19);
      poly(g,'#2b0e1b',[-6,-2.7,6,-4,5,1,2,4,-3,3]);
      dot(g,phase===3?'#fb4c19':'#ef9022',.2,0,4.5,open);
      dot(g,'#fff279',0,.22,3.8,open*.78);
      g.fillStyle='#170f1b';g.fillRect(-3.68,-.77,7.35,1.77);
      g.fillStyle=pale;g.fillRect(1.6,-1.77,1.5,1.5);
    });
  }
  if(!dark){
    bell(g,0,30,1.12,still?0:beat*.16+walk*.44+hit*.63);
    if(phase>=2)pair(g,function(g){bell(g,24,22,.7,beat*.27);});
    if(phase===3)pair(g,function(g){poly(g,'#dc4c31',[15,-8,25,-10,41,21+beat*3,32,17,28,24,21,-6]);});
  }
  g.restore();
};
A.sky=function(g,w,h,t,dark){
  var f=g.createLinearGradient(0,0,0,h);
  f.addColorStop(0,dark?'#110d23':'#11203c');f.addColorStop(1,dark?'#852442':'#ca7973');
  g.fillStyle=f;g.fillRect(0,0,w,h);
  var x=w*.76,y=h*.26;
  dot(g,dark?'#ff80602a':'#fff6da22',x,y,w*.124);
  dot(g,dark?'#f05b42':'#ffe5b8',x,y,w*.088);
  for(var i=0;i<24;i++){
    var z=i/21*w,b=h*(.53+.085*Math.cos(i*.65)+.06*Math.sin(i*7));
    poly(g,'#35334c',[z-.2*w,h,z,b,z+.2*w,h]);
    poly(g,'#958896',[z-.04*w,b+.09*h,z,b,z+.045*w,b+.1*h,z,b+.036*h]);
  }
  for(i=0;i<51;i++){
    g.fillStyle=dark?'#ffae817d':'#fff5daba';
    g.fillRect(((Math.sin(i*17)*.45+.5)*w+t*(4+i%7))%w,((Math.cos(i*31)*.45+.55)*h+t*(11+i%10))%h,i%3?1:2,2);
  }
};
A.intro=function(g,w,h,t,calm,label){
  var c=Math.min(w/11,h/14);
  A.sky(g,w,h,calm?0:t,false);
  // 뒤편 능선과 발밑의 눈밭이 따로 흐른다.
  for(var i=0;i<26;i++){
    var x=w*i/25,y=h*(.60+.048*Math.cos(i*.42)),r=c*(.42+.22*Math.sin(i*16));
    for(var j=2;j>=0;j--){
      var z=y+j*r;
      poly(g,'#1a2439',[x-r*(1+j*.28),z,x,z-3*r,x+r*(1+j*.28),z]);
      poly(g,'#9aa4b8',[x-r,z-r,x,z-3*r,x+.62*r,z-r*1.54,x,z-r*2]);
    }
  }
  poly(g,'#11192f',[0,h*.6,w,h*.6,w,h,0,h]);
  poly(g,'#a1acbf',[0,h*.57,w,h*.64,w,h*.70,0,h*.74]);
  poly(g,'#5a6785',[0,h*.65,w,h*.60,w,h*.745,0,h*.695]);
  dot(g,'#202336ad',w*.5,h*.695,3.2*c,.36*c);
  g.save();g.translate(w/2,h*.7);
  A.boss(g,c*1.54,calm?0:t,1,0,0,0,0,0,calm,0);g.restore();
  for(i=0;i<38;i++){
    g.fillStyle=i%3?'#fff8db68':'#fff8dbc4';
    g.fillRect((w*(i*.616%1)+(calm?0:t*7))%w,h*.72*((Math.sin(i*52)+1+(calm?0:t*.066))%1),2,2);
  }
  label(g,'새해 첫 종',w/2,h*.18,Math.round(c*1.05),pale,w*.9);
  label(g,'눈길에 방울 소리가 번진다.',w/2,h*.81,15,'#fff7dc',w*.9);
  label(g,'붉은 칸을 벗어나 다음 공격으로 반격하세요.',w/2,h*.89,13,'#c8f8ff',w*.95);
};
A.link=function(g,c,p,f,still){
  var left=p.safe[4],right=p.safe[13];
  if(!left||!right)return;
  g.save();g.scale(c,c);g.globalAlpha=1-f*f;
  var x=left.x+.5,y=left.y+.5,dx=right.x-left.x,dy=right.y-left.y;
  g.lineWidth=.13;g.strokeStyle='#0a526e';g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();
  g.lineWidth=.047;g.strokeStyle='#9dffe8';g.stroke();
  for(var i=0;i<2;i++){
    var k=still?i:i?1-f:f;
    dot(g,pale,x+dx*k,y+dy*k,.12);
    bell(g,x+dx*i,y+dy*i-.18,.068,still?0:Math.sin(19*f)*.3);
  }
  g.restore();
};
A.frost=function(g,c,mine,ms,broken,still){
  g.save();g.scale(c,c);
  g.fillStyle=ms>1350?'#96ddff28':'#8dddfc55';g.fillRect(0,4,11,10);
  g.strokeStyle=broken?'#ff7160':'#ccfaff';g.lineWidth=.045;
  g.translate(mine.x+.5,mine.y+.5);
  for(var i=0;i<6;i++){
    g.rotate(Math.PI/3);
    var d=still?1:Math.min(2,.9+Math.max(0,ms-1350)/830);
    g.beginPath();g.moveTo(0,.49);g.lineTo(0,d);g.moveTo(-.15,d-.34);g.lineTo(0,d-.17);g.lineTo(.15,d-.34);g.stroke();
  }
  g.restore();
};
A.lamp=function(g,v,cast,still){bell(g,v.x+.5,v.y+.35,.064,still?0:.18*Math.sin(cast*6));};
A.tiles=function(g,p,cast,fire,still){
  var f=still?0:cast;g.fillStyle='#ffdfb9';
  g.strokeStyle=fire?'#fff3d4':'#ffc28d';g.lineWidth=.06;
  for(var y=4;y<=13;y++)for(var x=0;x<=10;x++){
    if(!p.mask[11*y+x]||(x+y)%3)continue;
    g.save();g.translate(x+.5,y+.5);
    if(p.move===13||p.move===14){
      g.rotate((p.move===13?1:-1)*((p.day+Math.floor(p.i/4))%2?-1:1)*Math.PI/4);
      for(var j=-1;j<=1;j++)g.fillRect(j*.15,-.25,.053,.5);
    }else if(p.push){
      if(p.radial)g.rotate(Math.atan2(p.origin.x-x,y-p.origin.y));
      poly(g,'#ffdfb9',[-.23,-.12,0,.03,.23,-.12,0,.21]);
    }else if(p.breakable){
      g.rotate(Math.PI/4);g.strokeRect(-.17,-.17,.34,.34);
    }else{
      g.beginPath();g.arc(0,0,.08+.22*f,0,Math.PI*2);g.stroke();
    }
    g.restore();
  }
};
A.strike=function(g,c,p,fire){
  g.save();g.scale(c,c);
  var x=p.origin.x+.5,y=p.origin.y+.5;
  g.globalAlpha=fire;g.lineWidth=.095;g.strokeStyle='#ffdfbc';
  g.beginPath();
  for(var j=4;j<=13;j++)for(var i=0;i<11;i++)if(p.mask[j*11+i])g.rect(i,j,1,1);
  g.clip();
  if(p.move===13||p.move===14||p.move===12){
    var sign=((p.day+Math.floor(p.i/4))%2?1:-1)*(p.move===13?-1:1);
    for(i=-12;i<24;i++)if(i%2===0){
      var a=i+sign*(1-fire)*4;
      poly(g,'#ffbfa5',[a,4,a+.26,4,a+sign*9,14]);
    }
  }else if(p.move===0||p.move===9||p.move===10){
    for(i=0;i<11;i++)poly(g,pale,[i+.24,4,i+.58,5,i+.25,5+11*(1-fire)]);
  }else{
    for(i=0;i<4;i++){
      g.beginPath();g.arc(x,y,(1-fire)*12+i*.64,0,Math.PI*2);g.stroke();
    }
  }
  g.restore();
};
// 동료별로 출발점을 잇되 나와 보스 사이의 충돌 지점만 밝힌다.
A.contact=function(g,c,x,y,bx,by,kind,f,still){
  var col=kind===3?'#65ffed':kind===2?'#ffba5e':'#b2dbff';
  g.save();g.translate(bx,by);g.rotate(Math.atan2(y-by,x-bx));g.scale(c,c);
  g.globalAlpha=1-f;
  if(!still){
    var len=Math.hypot(y-by,x-bx)/c;
    poly(g,col+'88',[0,0,Math.max(0,len-.35),-.035,len*.45,.085]);
    for(var j=0;j<(kind===1?5:9);j++){
      g.rotate(2.41);
      var d=.09+f*(j%3*.38+.67);
      poly(g,j%2?pale:col,[d,0,d+.45*(1-f),.07,d,.1]);
    }
  }
  if(!still){
    g.rotate(.45);
    var len2=(kind===1?.72:1.21)*(1-f);
    poly(g,col,[-len2,0,0,-.17,len2,0,0,.17]);
    poly(g,pale,[0,-len2*.64,.13,0,0,len2*.64,-.13,0]);
  }
  dot(g,col,0,0,.20*(1-f)+.035);dot(g,'#fff8e0',0,0,.11);
  g.restore();
};
})(DS);
