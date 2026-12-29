// 한빛탑 첫눈. 뿔의 결, 양털과 주둥이는 작은 원화에 그리고 전장에서는 관절별로 움직인다.
(function(D){
'use strict';
var A=D.sunRaid.bell.art={},ink='#16172c',gold='#f0ae49',pale='#fff4d1';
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
// 몸통은 어깨로 무게를 받고, 앞발은 내디딘 자리에서 뜨지 않게 따로 단다.
// 원화 1254칸의 좌표로 관절을 자른다. 작은 그림을 만들어 두고 전투 중에는 관절만 움직인다.
// 차가운 달빛 아래의 양털과 청동, 짙은 털은 명암 단계가 다르다.
// 원화를 처음에만 읽고 뿔과 코의 작은 반사광은 각 단계 안에 남긴다.
var snow=[0x211e36,0x3a314c,0x554b67,0x7a6f8a,0xa099a9,0xbfb8bd,0xded7cc,0xeee5d2,0xfff8df];
var horn=[0x1d182c,0x332337,0x563137,0x783c34,0x9a5235,0xb97143,0xe3a257,0xffcf7c,0xffebad];
var dusk=[0x141227,0x251e36,0x3c314c,0x504463,0x666c8b,0x8691a7,0xaebfd0,0xdfdbcc,0xffefcf];
function winterInk(cv,kind){
  var w=cv.width,h=cv.height,g=cv.getContext('2d'),frame=g.getImageData(0,0,w,h),p=frame.data;
  var mask=new Uint8Array(w*h),dark=kind==='dark';
  for(var i=0;i<mask.length;i++)mask[i]=p[i*4+3]>175;
  for(i=0;i<mask.length;i++){
    var j=i*4,x=i%w,y=i/w|0;
    if(!mask[i]){p[j+3]=0;continue;}
    var sides=(x?mask[i-1]:0)+(x<w-1?mask[i+1]:0),up=mask[i-w]||0,down=mask[i+w]||0;
    if(sides+up+down<2||(kind==='ram'&&y<h*.14&&(!sides||!down))){p[j+3]=0;continue;}
    var rim=sides+up+down<4;
    var r=p[j],b=p[j+2],light=(r*3+p[j+1]*6+b)*.1;
    var brass=kind==='bronze'||(kind==='ram'&&Math.abs(x/w-.5)>.185&&r>b+12&&y<h*.83);
    var ramp=brass?horn:dark?dusk:snow;
    var value=Math.max(0,Math.min(8,light*(dark?.046:.044)-(brass?.9:dark?.23:.45)));
    if(rim&&kind!=='fleece')value=light>149?1.25:.4;
    var n=Math.floor(value),f=(value-n)*.46,c=ramp[n],d=ramp[Math.min(8,n+1)];
    for(var k=0;k<3;k++){
      var shift=16-k*8;
      p[j+k]=((c>>shift)&255)*(1-f)+((d>>shift)&255)*f;
    }
    p[j+3]=255;
  }
  g.putImageData(frame,0,0);
}
var rig;
A.warm=function(){
  if(!rig&&D.blWhen(['winterbell'],prepare))prepare();
};
function prepare(){
  if(rig)return;
  var src=D.blImg('winterbell');
  if(!src)return;
  function part(x,y,w,h,kind,outline){
    var cv=document.createElement('canvas');
    cv.width=Math.ceil(w/7);cv.height=Math.ceil(h/7);
    var pen=cv.getContext('2d');
    pen.imageSmoothingQuality='high';
    pen.scale(cv.width/w,cv.height/h);pen.translate(-x,-y);
    if(outline){
      pen.beginPath();
      for(var j=0;j<outline.length;j+=2)pen.lineTo(outline[j],outline[j+1]);
      pen.closePath();pen.clip();
    }
    pen.drawImage(src,0,0,1254,1254);
    winterInk(cv,kind);
    return cv;
  }
  rig={
    tuft:part(57,266,56,114,'snow',[57,306,74,281,111,266,97,314,80,345,66,380,67,341,60,353]),
    fleece:part(18,164,510,344,'fleece',[18,299,66,164,139,242,200,225,357,214,437,240,478,174,520,281,528,423,479,500,360,454,302,508,245,450,30,475]),
    left:part(76,402,158,206,'snow',[129,402,204,421,234,566,227,608,76,608,76,490]),
    right:part(251,396,210,212,'snow',[251,416,401,396,461,495,461,608,251,608]),
    ram:part(544,0,710,608,'ram'),
    bronze:part(264,334,58,72,'bronze',[290,334,298,334,300,354,307,359,322,397,299,396,298,406,284,406,284,396,264,396,278,359,286,354]),
    mane:part(20,612,502,512,'dark',[20,612,522,612,522,984,412,1085,358,1038,308,1056,218,1080,20,1124]),
    near:part(144,925,170,329,'dark',[144,936,193,925,256,990,302,1198,303,1254,180,1254,169,1224,152,1145]),
    far:part(295,972,156,238,'dark',[295,1044,421,972,451,1090,451,1210,295,1210]),
    rear:part(64,990,122,214,'dark',[64,990,163,1000,186,1204,64,1204]),
    snout:part(538,612,716,580,'dark',[538,612,1254,612,1254,1192,999,1192,982,1074,971,1046,947,1036,906,1041,859,1036,833,1076,803,1192,538,1192]),
    jaw:part(814,1032,202,220,'dark',[829,1042,866,1032,908,1040,955,1032,994,1048,1016,1226,910,1252,814,1216]),
    grip:part(170,1040,140,214,'dark',[176,1107,187,1057,191,1076,202,1040,209,1062,219,1043,237,1069,243,1043,251,1060,261,1052,283,1103,307,1206,310,1254,170,1254])
  };
}
function piece(g,img,x,y,w){
  g.drawImage(img,x,y,w,w*img.height/img.width);
}
function footstep(g,img,x,y,w,step,lift){
  g.save();g.translate(x+w/2,y-lift);g.rotate(step*.13);
  piece(g,img,-w/2,0,w);g.restore();
}
function legs(g,dark,walk,brace){
  var l=Math.max(0,-walk),r=Math.max(0,walk);
  if(dark){
    footstep(g,rig.rear,-34,-33,18,r,r*4);
    footstep(g,rig.far,6,-40,26,-l,l*7);
    footstep(g,rig.near,-23,-53,28,r,r*9+brace*4);
  }else{
    footstep(g,rig.left,-32,-32,24,l,l*5);
    footstep(g,rig.right,-5,-33,33,-r,r*6+brace*4);
  }
}
function chest(g,dark,y,roll){
  g.save();g.translate(0,y);g.rotate(roll);
  if(dark)piece(g,rig.mane,-43,-50,80);
  else piece(g,rig.fleece,-44,-29,86);
  g.restore();
}
function gaze(g,wolf,phase,anger){
  // 2막부터 위쪽 눈과 같은 모양의 동공이 양쪽 눈꺼풀 사이로 벌어진다.
  var bright=wolf||phase===3,r=wolf?2.8+anger*.6:phase===1?1.64:2.57;
  pair(g,function(g){
    g.translate(wolf?9.75:10,wolf?-.18:0);g.rotate(wolf?-.39:-.49);
    dot(g,bright?'#ff441535':'#ffb51b30',0,0,r*1.7,r);
    poly(g,bright?'#ff561a':'#ffb629',[-r,-.43,0,-.84,r,-.68,r*.6,.53,0,1,-r*.66,.52]);
    dot(g,pale,-.1,0,r*.66,.62);
    if(!wolf&&phase>=2){
      g.rotate(.37);g.fillStyle='#210f10';g.fillRect(-1.95,-.26,3.9,.55);
    }else if(wolf)dot(g,'#601704',-.18,0,.38,.69);
  });
}
// 탈의 다홍 끈은 양쪽 귀 뒤로, 방울은 턱을 따라 흔들린다.
function ties(g){
  pair(g,function(g){
    poly(g,ink,[2,28,11,24,20,19,17,25,10,30,3,32]);
    poly(g,'#862d3e',[3,29,12,25,18,21,16,25,9,29,3,31]);
    poly(g,'#e24c35',[3,29,11,25,16,23,9,28,3,30]);
    poly(g,gold,[14,23,15,22,16,25,15,26]);
  });
  poly(g,'#932638',[-2,29,-4,34,1,40,4,34,2,29]);
  poly(g,'#eb6233',[-2,30,1,30,1,36,-2,34]);
}
// 뿔을 감싼 비단은 머리와 같은 관절에 붙인다. 매듭 뒤의 두 자락만 한 박자 늦게 따라온다.
function wish(g,side,swing,from){
  var f=1,bow=0;
  if(from){
    f=smooth((from.t-(side>0?.48:.26))/1.42);
    bow=Math.sin(Math.PI*f);
    var span=.24+.76*f;
    g.translate(39*f+(from.edge-side*from.offset)*(1-f)+bow*20,-25*f+from.y*(1-f)-bow*39);
    g.rotate(bow*1.39);
    g.scale(span,span);
  }else g.translate(39,-25);
  var pull=(swing||0)*side;
  g.save();g.translate(3,2);g.rotate(-.25-pull*.42);
  poly(g,'#471b34',[-2,-2,3,0,7,12,6,21,10,28,5,26,3,29,1,21,2,13]);
  poly(g,'#b42a3c',[-1,-1,2,0,6,12,5,20,8,26,4,24,3,27,2,21,3,12]);
  poly(g,'#ff7748',[1,0,2,0,6,12,5,18,5,12]);
  g.restore();
  g.save();g.rotate(-.12-pull*.62);
  var end=8+pull*6+bow*6;
  poly(g,'#421930',[-3,-2,4,0,8,11,6,20,end+4,33,end,31,end-3,35,0,21,1,11]);
  poly(g,'#c62a37',[-2,-1,3,0,7,11,5,20,end+3,32,end,30,end-2,33,1,21,2,11]);
  poly(g,'#f9683b',[-2,0,0,1,4,11,2,20,end-1,31,end-2,32,1,21,2,11]);
  poly(g,'#882137',[2,11,7,11,6,14,2,12]);
  poly(g,'#ffac62',[3,3,5,8,4,7,3,6]);
  poly(g,'#872138',[3,16,5,15,5,17,4,19,3,18]);
  poly(g,gold,[end-3,26,end+1,25,end+1,27,end-2,28]);
  g.restore();
  if(f>.7){
    g.save();g.globalAlpha*=smooth((f-.7)/.3);
    poly(g,'#521736',[-9,3,-4,-4,1,-8,6,-2,2,0,-5,7]);
    poly(g,'#b42336',[-8,3,-4,-3,1,-7,5,-2,0,0,-5,6]);
    poly(g,'#ff6741',[-8,3,-4,-3,1,-7,2,-5,-4,0]);
    g.restore();
  }
  poly(g,ink,[-4,0,0,-5,5,0,0,5]);
  poly(g,gold,[-3,0,0,-4,4,0,0,4]);
  poly(g,'#ab2d30',[-1,0,0,-2,2,0,0,2]);
  g.fillStyle=pale;g.fillRect(-1,-3,1.6,1.6);
}
function ram(g,phase,swing,from){
  g.save();g.scale(.88,.88);
  ties(g);
  piece(g,rig.ram,-50.8,-44.9,100);
  poly(g,'#9a3040',[-3,-9,0,-7,3,-9,0,-3]);
  poly(g,'#ffc26e',[-1,-8,0,-10,1,-8,0,-6]);
  // 대기실(0막)에서는 아직 끈이 탑에 있다.
  if(phase)pair(g,function(g,side){wish(g,side,swing,from);});
  gaze(g,false,phase||1,0);
  g.restore();
  if(swing===null)return;
  g.save();g.translate(.9,25);g.rotate(swing);
  g.strokeStyle='#bb3429';g.lineWidth=2;g.beginPath();g.moveTo(-.6,-1);g.lineTo(-.6,7);g.stroke();
  g.translate(0,3);
  piece(g,rig.bronze,-5.3,0,10.6);
  g.restore();
}
function maw(g,open,scale){
  g.save();g.scale(scale,scale);
  // 아래턱은 귀밑에서 당긴다. 윗니와 콧등은 턱을 여닫아도 움직이지 않는다.
  var lift=(1-open)*14;
  g.save();g.translate(.55,21-lift);g.rotate(.038*(1-open));
  piece(g,rig.jaw,-13,6.5,27);g.restore();
  piece(g,rig.snout,-48.75,-28.4,94);
  gaze(g,true,4,open);g.restore();
}
function forepaw(g,curl){
  g.save();g.rotate(.34*curl-.12);
  piece(g,rig.grip,-12,-24.57,24);
  for(var k=-1;k<=1;k++){
    var x=k*5;
    poly(g,'#18131c',[x-2,7,x+1,7,x+1.8,11,x-2,16,x-1,11]);
    poly(g,'#b9a78b',[x-1.5,7,x+.4,8,x+1,11,x-2,16,x-.5,11]);
    poly(g,pale,[x,8,x+1,11,x-2,16,x+.35,11]);
  }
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
function skin(g,t,pull){
  var split=smooth((t-.19)/.28),rush=smooth((t-.67)/.27),fling=smooth((t-.84)/.57);
  pair(g,function(g,side){
    var k=side===1?1:.86,base=split*5+pull*9+34*rush+45*fling;
    g.save();
    g.translate(base,(fling*fling*60-22*Math.sin(fling*Math.PI))*k-side*pull*3);
    g.rotate(k*(.11*pull+.33*rush+fling*1.26));
    g.globalAlpha*=1-smooth((t-1.02)/.35);
    var teeth=[0,-36,-1,-32,2,-26,-1,-21,3,-14,-1,-9,3,-4,0,1,1,6,-2,12,2,11,-1,22,2,28,0,32];
    var seam=teeth.map(function(n,i){return i%2?n:n*split;});
    g.save();g.beginPath();g.moveTo(0,-48);
    for(var i=0;i<seam.length;i+=2)g.lineTo(seam[i],seam[i+1]);
    g.lineTo(0,59);g.lineTo(57,59);g.lineTo(57,-48);g.closePath();g.clip();
    chest(g,false,9,0);ram(g,3,t>.36?null:0);
    g.restore();
    if(split){
      g.save();g.globalAlpha*=split;
      g.beginPath();g.moveTo(0,-36);
      for(i=2;i<seam.length;i+=2)g.lineTo(seam[i],seam[i+1]);
      g.lineWidth=2;g.strokeStyle='#34202c';g.stroke();g.lineWidth=.65;g.strokeStyle='#cfac8b';g.stroke();
      for(i=0;i<9;i++){
        var y=i*6.9-26,thread=Math.sin(i*31+side)*2;
        g.save();g.translate(1.2,y-2);g.rotate(.75+thread*.18);piece(g,rig.tuft,-1,0,4.7);g.restore();
        if(t<.68+i*.019){
          var cord=base*(.74+Math.sin(i*4)*.14);
          g.beginPath();g.moveTo(1,y);g.quadraticCurveTo(-cord,y+6-thread,-base-3,y+thread+side*(3+base*.11)*pull);g.lineWidth=.45;g.strokeStyle='#e7cfb8';g.stroke();
        }
      }
      g.restore();
    }
    g.restore();
    // 뿔을 쥔 발목이 가죽을 따라 벌어졌다 앞다리가 바닥을 받아 낼 자리로 돌아온다.
    var down=smooth((t-1.14)/.4);
    var grip=smooth((t-.18-(side+1)*.048)/.14);
    if(grip>0&&t<1.55){
      var paw=(pull*9+rush*20+split*6)*(1-down)+(side>0?20:11)*down;
      g.save();g.translate(paw+1,(5+side*4+7*pull-2*rush+14*fling)*(1-down)+39*down);
      g.rotate(-1.32+pull*.32+rush*.88+fling*.32);
      g.scale(grip,grip);g.globalAlpha*=1-smooth((t-1.35)/.2);
      forepaw(g,split-rush);g.restore();
    }
    for(i=0;i<13&&rush>0&&t<1.54;i++){
      var f=smooth((t-.69-i*.006)/.85),dx=12+f*(32+i*5),dy=5+Math.cos(i*34)*36*f+31*f*f-16*Math.sin(f*4);
      g.save();g.translate(dx,dy);g.rotate(f*(i-5));g.globalAlpha*=1-f;
      piece(g,rig.tuft,-1,-4,2+i%4);g.restore();
    }
  });
  if(t>.36&&t<1.37){
    g.save();g.globalAlpha*=1-fling;
    g.translate(-41*fling-7*pull,29+46*fling*fling+3*pull);g.rotate(fling*8);piece(g,rig.bronze,-5,0,10);g.restore();
  }
}
function reveal(g,t){
  var pull=smooth((t-.34)/.19),jump=smooth((t-.72)/.25);
  var roar=jump*(1-smooth((t-1.26)/.49)),land=smooth((t-1.26)/.66);
  var size=1+.48*smooth(t/.35)+.86*jump-.34*smooth((t-1)/.23)-1*land;
  var shiver=Math.sin(78*t)*pull*(1-jump);
  g.save();g.translate(shiver*1.8,-51+3*pull-6*roar-2*land);g.scale(size,size);
  g.save();g.translate(0,51);
  if(t<.73){g.globalAlpha*=1-smooth((t-.51)/.22);legs(g,false,0,0);}
  else {g.globalAlpha*=smooth((t-1.34)/.2);legs(g,true,0,0);}
  g.restore();
  if(t>.29){
    g.save();g.globalAlpha*=smooth((t-.29)/.19);
    g.save();g.globalAlpha*=jump;chest(g,true,9,0);g.restore();
    if(t<.93){
      var z=1-jump;
      g.save();g.globalAlpha*=z;dot(g,'#070710',0,3,13+14*jump,29);
      g.scale(1.12,1.19);gaze(g,true,4,1);g.restore();
    }
    g.globalAlpha*=jump;g.translate(0,-5*roar);
    maw(g,.06+roar*.94,.8+roar*.22);
    g.restore();
  }
  if(t<1.7)skin(g,t,pull);
  g.restore();
}
A.boss=function(g,c,t,phase,elapsed,cast,slam,hit,walk,still,fade,from){
  if(!rig)prepare();
  var dark=phase===4;
  if(still){walk=hit=slam=0;}
  var beat=still?0:Math.sin(t*3),brace=still?0:cast*cast;
  g.save();g.imageSmoothingEnabled=false;g.scale(c/22,c/22);g.globalAlpha*=1-(fade||0)*.86;
  if(!rig){
    // 그림을 풀 수 없는 환경에서도 어느 칸을 노릴지 보인다.
    dot(g,'#17131e',0,-38,33,35);
    if(!dark)pair(g,function(g){dot(g,'#745137',27,-54,17);dot(g,ink,26,-51,10);});
    g.translate(0,-42);g.scale(1.45,1.45);gaze(g,dark,phase,0);
  }else if(dark&&!still&&elapsed>=0&&elapsed<1920){
    reveal(g,elapsed/1000);
  }else{
    g.translate(0,(fade||0)*8);
    legs(g,dark,walk,brace);
    var y=-42+beat+brace*2+slam*3-hit*2.2;
    chest(g,dark,y,walk*.044);
    g.translate(walk*1.75,y+(dark?-8:-9)+beat*.57+brace*2+slam*2-hit*2.4);
    g.rotate(beat*.013+walk*.053+hit*.086);
    if(dark)maw(g,.06+.65*brace+.28*slam+.06*hit,.8+brace*.045+slam*.10);
    else ram(g,phase,beat*.19+walk*.5+hit*.66,from);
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
// 눈밭은 화면 크기가 바뀔 때만 다시 그린다. 발 바로 아래 그늘과 떠다니는 눈발은 움직인다.
// 한빛탑 전망대의 바깥쪽에서 끈 두 가닥이 풀린다.
var pass,towerX=.37,towerBase=.51,towerH=.29;
function ridge(g,w,h){
  if(pass&&pass.width===w&&pass.height===h){g.drawImage(pass,0,0);return;}
  pass=document.createElement('canvas');pass.width=w;pass.height=h;
  var b=pass.getContext('2d');
  if(D.scene6kit)D.scene6kit.hanbit(b,w*towerX,h*towerBase,h*towerH,{
    c:['#35273f','#75607a','#edc3a4'],win:'#ffe9b4',beacon:'#ff7851'
  });
  function pine(x,y,H,far){
    var dark=far?'#32384f':'#161c31',frost=far?'#7d8199':'#b2bfd7';
    b.fillStyle=dark;b.fillRect(x-H*.021,y-H,H*.042,H);
    for(var i=0;i<8;i++){
      var m=H*(.08+i*.112),l=m*(.2+.045*cosine(x+i)),r=m*(.19+.06*cosine(x-i)),z=y-H+m;
      poly(b,dark,[x-l,z,x-1,z-H*.21,x+r,z+2,x+r*.23,z-1,x,z+3]);
      poly(b,frost,[x-l,z,x-1,z-H*.17,x+.58*r,z-H*.054,x+1,z-H*.074,x-l*.67,z-H*.018,x-l*.52,z-H*.047]);
    }
  }
  function cosine(i){return Math.cos(i*47);}
  for(var i=0;i<70;i++){
    var x=i*w/69,k=cosine(i*2.61);
    pine(x,h*(.595+.013*k),h*(.064+.041*k),true);
  }
  for(i=0;i<24;i++){
    var q=i/23;
    pine(q*w,h*(.634+.028*cosine(i)),h*(.095+.059*cosine(1.78*i)+.14*Math.abs(2*q-1)));
  }
  var drift=b.createLinearGradient(0,h*.57,0,h*.815);
  drift.addColorStop(0,'#ffe9ce');drift.addColorStop(.19,'#c5c5d5');drift.addColorStop(.5,'#6f7f9f');drift.addColorStop(1,'#11192f');
  b.fillStyle='#11192f';b.fillRect(0,h*.65,w,h);
  for(i=0;i<w;i++){
    var top=h*(.59+.03*Math.sin(i*5/w)+.008*cosine(i*.002));
    b.fillStyle=drift;b.fillRect(i,Math.round(top),1,h*.31);
    b.fillStyle='#bcd0df';b.fillRect(i,Math.round(top)+1,1,1);
  }
  for(i=0;i<530;i++){
    var f=i/530,d=cosine(i*11.51);
    b.fillStyle=i%3?'#28354f3d':'#fff0dd90';
    b.fillRect(w*(.5+.5*d),h*(.639+.132*f),1+f*f*(8+7*cosine(i)),f>.77?2:1);
  }
  g.drawImage(pass,0,0);
}
// 서막의 처마와 전장 가장자리에 같은 청사초롱을 단다.
A.lantern=function(g,x,y,u){
  g.save();g.translate(x,y);g.scale(u,u);
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
  rect(ink,-6,-8,12,16);rect(ink,-4,-10,8,20);
  rect('#9e3040',-5,-7,10,9);rect('#ef5441',-4,-7,8,8);
  rect('#ff9454',-3,-6,6,6);rect('#ffdc90',-2,-5,4,5);
  rect('#153462',-5,1,10,6);rect('#19699b',-4,1,8,6);rect('#73cadd',-2,1,4,5);
  rect('#843631',-5,0,10,1);rect(gold,-3,0,6,1);
  rect(gold,-4,-9,8,1);rect('#cc8046',-3,8,6,1);
  rect('#fcb456',-1,10,2,2);rect('#bb293a',-1,12,2,4);
  g.restore();
};
function blossom(g,x,y,r,t){
  if(t<=0||t>=1.55)return;
  g.save();g.translate(x,y);
  var rise=1-Math.exp(-3.7*t);
  g.globalAlpha*=.88*(1-smooth((t-.3)/1.25));
  for(var i=0;i<28;i++){
    var a=Math.PI*i/14,span=r*(i%2?.64:1);
    for(var j=0;j<4;j++){
      var k=Math.max(0,t-.045*j),d=span*rise*(1-j*.068);
      g.fillStyle=j===0?pale:i%2?'#ffcb72a0':'#ff6e57c0';
      g.fillRect(Math.round(Math.cos(a)*d),Math.round(Math.sin(a)*d+.46*r*k*k),j?1:2,j?1:2);
    }
  }
  g.restore();
}
A.intro=function(g,w,h,t,calm,label){
  var c=Math.min(w/11,h/14);
  A.sky(g,w,h,calm?0:t,false);
  var still=calm||D.fxLite(),u=c/13,size=c*1.54,scale=size/22;
  if(!still){
    blossom(g,w*.19,h*.345,c*1.27,t-.55);
    blossom(g,w*.628,h*.36,c*1.14,t-1.69);
    blossom(g,w*.21,h*.295,c*1.36,t-3.02);
    blossom(g,w*.56,h*.305,c*1.14,t-5.23);
    blossom(g,w*.18,h*.34,c*1.5,t-6.46);
  }
  ridge(g,Math.round(w),Math.round(h));
  var y=h*.128;
  for(var side=-1;side<=1;side+=2){
    var x=w*(.5+side*.392);
    g.fillStyle=ink;g.fillRect(x-u*.52,0,u*1.04,y);
    dot(g,'#ff983019',x,y,13*u);dot(g,'#ffc8691a',x,y,10*u);
    A.lantern(g,x,y,u);
  }
  var from=still?null:{t:t,edge:h*towerH*.105/(scale*.88),offset:w*(.5-towerX)/(scale*.88),
    y:((towerBase-towerH*.51-.7)*h/scale+51)/.88};
  dot(g,'#202336ad',w*.5,h*.695,3.2*c,.36*c);
  g.save();g.translate(w/2,h*.7);
  A.boss(g,size,t,1,0,0,0,0,0,still,0,from);g.restore();
  for(var i=0;i<38;i++){
    g.fillStyle=i%3?'#fff8db68':'#fff8dbc4';
    g.fillRect((w*(i*.616%1)+(calm?0:t*7))%w,h*.72*((Math.sin(i*52)+1+(calm?0:t*.066))%1),2,2);
  }
  label(g,'2027 · 붉은 양의 해',w/2,h*.098,Math.round(c*.49),'#ffcb8b',w*.62);
  label(g,'새해 첫 종',w/2,h*.18,Math.round(c*1.05),pale,w*.9);
  label(g,'첫 종이 울리자 새해 소원이 날아올랐다.',w/2,h*.8,15,'#fff7dc',w*.94);
  if(still||t>1.6){
    g.save();if(!still)g.globalAlpha*=smooth((t-1.6)/.5);
    label(g,'붉은 소원 끈이 양의 두 뿔에 감겼다.',w/2,h*.8+23,15,'#ffba8b',w*.94);
    g.restore();
  }
  label(g,'붉은 칸을 벗어나 다음 공격으로 반격하세요.',w/2,h*.915,13,'#c8f8ff',w*.95);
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
