// 세종. 네 글자를 찍는 도장과 스물여덟 활자를 짜 맞춘 인쇄판.
// 본문 글꼴에 없는 옛 자모도 같은 모양으로 보이도록 다섯 칸에 획을 새긴다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,pi=Math.PI,ink='#241833',lacquer='#822837',red='#ed3337',gold='#ffbb42',cream='#fff3bd';
var sea='#144666',jade='#29ced2',pale='#d7ffff',wood='#954128';
var type=[
  'f1111','f1f11','46996','f888f','f8f8f','8888f','99f9f',
  'f666f','f999f','f2269','2f269','22269','2f696','0f696',
  '06996','f1f8f','0269f','00200','000f0','22222','0222f',
  '44744','f2220','11f11','0555f','47474','f5550','1d1d1'
];
// 훈 민 정 음. 각 글자는 좌표쌍으로 이어진 획이다.
var title=[
  ['2040','1161','132242535444241413','0565','3536','171868'],
  ['0030340400','6065','161868'],
  ['0030','2004','2044','6064','4161','162545565748281716'],
  ['102040515243231210','0565','1666681816']
];
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function letter(g,i,x,y,z,c){
  // 7×9 안에서 가로획과 세로획이 만나도록 한 붓씩 옮긴다.
  place(g,x,y,0,z);g.strokeStyle=c;g.lineCap='square';g.lineWidth=1;
  g.beginPath();
  for(var j=0;j<title[i].length;j++){
    var path=title[i][j];
    g.moveTo(+path[0],+path[1]);
    for(var k=2;k<path.length;k+=2)g.lineTo(+path[k],+path[k+1]);
  }
  g.stroke();g.restore();
}
function block(g,x,y,i,big,lit){
  box(g,x-6,y-7,12,15,ink);box(g,x-5,y-6,10,13,lit?gold:wood);
  box(g,x-5,y-6,10,11,lit?cream:big?sea:lacquer);
  letter(g,i,x-3,y-4,1,lit?lacquer:cream);
}
function imprint(g,x,y,i,c){
  g.fillStyle=c;
  for(var j=0;j<5;j++){
    var row=parseInt(type[i][j],16);
    for(var k=0;k<4;k++)if(row&(8>>k))g.fillRect(x+k,y+j,1,1);
  }
}
function scroll(g,a,t,d,x,y,lite,still){
  var big=a.big,n=a.n,q=still?1:out(t/.19),w=(big?31:28)*q;
  if(w<1)return;
  place(g,x,y,0,1);
  box(g,-w,-10,2*w,21,ink);box(g,-w,-9,2*w,18,big?sea:lacquer);
  box(g,-w,-8,2*w,16,cream);box(g,-w,6,2*w,2,'#e2a94b');
  for(var s=-1;s<=1;s+=2){
    var bx=s*w;
    box(g,bx-2,-13,5,26,ink);box(g,bx-1,-12,3,24,gold);
    box(g,bx-1,-9,3,18,lacquer);box(g,bx,-8,1,16,red);
    box(g,bx-1,-11,3,1,cream);
  }
  for(var i=0;i<4;i++){
    var u=(i-1.5)*12,done=i<(big?Math.floor(n/2):n);
    if(Math.abs(u)+5>w)continue;
    if(!lite)box(g,u-5,-6,10,12,done?'#ffd879':'#eec693');
    if(done)letter(g,i,u-3,-4,1.08,big?sea:lacquer);
    else if(big&&i===Math.floor(n/2)&&n%2)box(g,u-4,3,8,1,red);
  }
  if(n&&!still&&d<.23){
    var z=out(d/.23),col=(big?Math.floor((n-1)/2):n-1);
    g.globalAlpha*=1-ramp((z-.55)/.45);
    block(g,(col-1.5)*12,-8*z,col,big,true);
  }
  g.restore();
}
// 각성은 활자판 양쪽이 한 줄씩 모인다. 빈 박자에 완성된 활자가 먼저 찍히지 않는다.
function tray(g,a,x,y,d,small,still){
  place(g,x,y,0,1);
  var z=still?0:1-out(d/.16);
  for(var s=-1;s<=1;s+=2){
    var left=s<0?-27:0;
    g.save();g.translate(s*3*z,0);
    box(g,left,-16,27,33,ink);box(g,left+1,-15,25,30,wood);box(g,left+2,-14,23,28,sea);
    for(var j=0;j<4;j++){
      var level=2*j+(s>0?2:1),b=level<=a.n;
      var x0=left+(s<0?3:5),y0=-13+j*7;
      if(!b){box(g,x0,y0+2,19,1,'#317c89');continue;}
      for(var k=0;k<(s>0?3:4);k++){
        var h=x0+k*6;
        if(small)box(g,h,y0+1,4,3,gold);
        else imprint(g,h,y0,7*j+k+(s>0?4:0),a.n===level?cream:jade);
      }
    }
    g.restore();
  }
  g.restore();
}
// 필살 게이지는 시전할 때, 공격 강화는 마지막 타격 때 들어온다. 붉은 인장은 강화가 들어간 동료만 받는다.
function read(c,events,i){
  var a=c.press;
  if(!events[i].last)return;
  for(var j=i+1;j<events.length;j++){
    var e=events[j];
    if(e.t==='beat'||e.t==='ultPulse'||e.t==='seqEnd'||e.t==='skill'||e.t==='atk')break;
    if(e.t!=='buff'||e.s!=='atk'||e.p<=0)continue;
    var w=c.V.vu[e.id];
    if(w&&w.u.side===c.u.side)a.red[e.id]=true;
  }
  a.gifts=Object.keys(a.red).slice(0,8);
}
D.printshop={
  open:function(c,big){
    var t=c.V.gclk;
    c.readBeat=read;
    var a=c.press={big:big,n:0,fin:false,cancel:false,at:t,mark:t,x:c.ux,y:c.uy,
      marks:[],red:Object.create(null),gifts:[],ink:[]};
    c.V.sim.units.forEach(function(u){
      if(u!==c.u&&u.ult&&!u.dead&&u.side===c.u.side&&a.ink.length<8)a.ink.push(u.id);
    });
    c.fx('typePress',{a:a,x:c.cx,y:c.cy,x1:a.x,y1:a.y,dur:c.S.beats[0]+1.13});
  },
  press:function(c,last){
    var a=c.press;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.marks.length=0;
    c.hits(function(x,y,i,u){if(!u.veil)a.marks.push([x*16+8,y*16+13]);});
    if(last)c.boom('holy').light(c.cx,c.cy,30,gold,.65,.25).stop(.04);
    else if(!a.big||a.n%2)c.sfx('runeTick');
  },
  stop:function(c){
    c.press.cancel=true;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function notes(g,ids,v,x,y,d,small,still,sealed){
  for(var i=0;i<ids.length;i++){
    var id=ids[i],w=v.vu[id];if(!w||w.u.dead||w.u.veil||w.gone)continue;
    var t=still?1:out((d-i*.036)/.43);if(t<=0)continue;
    var dx=w.x*16+8-x,dy=w.y*16+15-y,h=sin(pi*t),s=i%2?1:-1;
    var X=x+t*dx+18*h*s,Y=y+t*dy-13*h;
    if(!small&&h>.1)stroke(g,X,Y,X-5*s,Y+8,3*s,h*3,sea,gold);
    place(g,X,Y,s*h*.61,.7+.3*h);
    poly(g,ink,[-6,-3,7,-4,5,4,-6,3]);poly(g,cream,[-5,-2,6,-3,4,3,-5,2]);
    box(g,-4,-1,5,.8,wood);box(g,-4,1,4,.6,wood);
    box(g,2,-1,2,3,sealed?red:jade);
    g.restore();
  }
}
D.skfx.kind('typePress',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,still=v.calmN,small=still||v.lite||v.lowFx||v.fxK<1;
  var left=v.cam.x,top=v.cam.y,right=left+v.W/v.k,bottom=top+v.H/v.k;
  var cx=a.x*16+8,cy=a.y*16+8;
  var sx=Math.max(left+35,Math.min(right-35,x)),sy=bottom-y>49?y+36:y-38;
  var tx=Math.max(left+29,Math.min(right-29,cx)),ty=bottom-cy>50?cy+31:cy-36;
  if(Math.abs(tx-sx)<62&&Math.abs(ty-sy)<30){
    if(cy-top>54&&sy>cy)ty=cy-36;
    else if(bottom-cy>50&&sy<cy)ty=cy+32;
    else tx=sx-left>right-sx?sx-65:sx+65;
  }
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.58)/.38);
    if(a.big)tray(g,a,tx,ty,d,small,still);
    scroll(g,a,t,d,sx,sy,small,still);
    if(t<.59&&a.ink.length){
      g.save();g.globalAlpha*=1-ramp((t-.4)/.19);
      notes(g,a.ink,v,cx,cy,t*1.64,small,still,false);g.restore();
    }
    if(!a.n)return;
    var q=still?1:out(d/.22),dir=a.n%2?1:-1,i;
    if(!a.big&&!small&&d<.17){
      g.save();g.globalAlpha*=1-ramp((d-.085)/.085);
      for(i=0;i<7;i++){
        var xx=x+(i-3)*7,yy=y+12-14*(1-q)-sin(pi*i/6)*5;
        box(g,xx-3,yy-3,6,7,lacquer);imprint(g,xx-2,yy-2,7*(a.n-1)+i,cream);
      }
      g.restore();
    }
    if(!small&&d<.24){
      var dx=sx+((a.big?Math.floor((a.n-1)/2):a.n-1)-1.5)*12;
      stroke(g,dx,sy,x,y+6,dir*22,4*(1-q),a.big?jade:red,cream);
    }
    for(i=0;i<a.marks.length&&d<.28;i++){
      var pt=a.marks[i];
      place(g,pt[0],pt[1],0,1);
      g.globalAlpha*=1-ramp((d-.11)/.17);
      for(var s=-1;s<=1;s+=2)stroke(g,0,0,s*(4+9*q),dir*3,dir*4,3,a.big?sea:lacquer,a.big?pale:gold);
      if(a.fin){box(g,-3,-3,6,6,red);box(g,-2,-2,4,4,cream);box(g,-1,-1,2,2,lacquer);}
      g.restore();
    }
    if(a.fin&&a.gifts.length)notes(g,a.gifts,v,x,y,d,small,still,true);
  }finally{g.restore();}
}});
// 벼루에서 먹을 머금는 붓. 마지막 장은 양쪽 모서리부터 접혀 한 줄의 금빛으로 사라진다.
M.solo.sejong={delay:.1,span:.9,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx>=p.x?-1:1;
    place(g,p.x+14*s,p.y+6,-s*(.48+.3*sin(p.t*10)),1);
    box(g,-2,-27,4,23,ink);box(g,-1,-26,2,21,gold);box(g,-2,-9,4,2,red);
    poly(g,ink,[-2,-5,2,-5,3,1,0,6,-3,1]);oval(g,0,6,1.3,1.8,p.aw?jade:red);
    g.restore();
  },
  draw:function(g,p,t){
    var k=sin(pi*t),w=32*(1-out(t)),x=p.tx,y=p.ty+6;
    for(var i=-1;i<=1;i+=2){
      var tip=x+i*w;
      stroke(g,tip,y,x+i*(w+14*k),y-22*k,10*i,5*k,sea,gold);
      poly(g,cream,[tip,y,tip+i*8*k,y-5*k,tip+i*3*k,y+4*k]);
    }
  }
};
})(DS);
