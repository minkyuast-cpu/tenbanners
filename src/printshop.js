// 훈민정음. 기본은 책에 네 글자를 찍고, 각성은 양쪽 판에 스물여덟 활자를 조판해 한 장을 뽑는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var box=P.rect,stamp=P.stamps(true),sin=Math.sin,pi=Math.PI,ink='#21162e',wine='#891d36',red='#ed313b',
  gold='#ffbb42',cream='#ffefb9',paper='#fffce2',tan='#d28a48',sea='#103052',jade='#71fbdf',wood='#914029';
// 글꼴에 없는 옛 자모도 찍을 수 있게 초성 열일곱과 중성 열하나를 다섯 칸씩 새긴다.
var type=['f1111','f1f11','26996','f888f','f8f8f','8888f','99f9f',
  'f555f','f999f','f2269','2f269','22269','f0696','2f696',
  '06996','f1f8f','0269f','00200','000f0','22222','0222f',
  '44744','f2220','11f11','0555f','47474','f5550','17171'];
function glyph(g,i,x,y,c){
  g.fillStyle=c;
  for(var j=0;j<5;j++){
    var row=parseInt(type[i][j],16);
    for(var k=0;k<4;k++)if(row&(8>>k))g.fillRect(x+k,y+j,1,1);
  }
}
// 훈 민 정 음. ㅎ 윗획과 ㅇ, ㅜ와 ㄴ 사이를 한 칸씩 띄운다.
var title=[
  ['3050','1272','243353646556362524','0878','4849','1a1b8b'],
  ['0050550500','8087','181b8b'],
  ['0050','3155','3105','8086','5282','293868797a6b3b2a29'],
  ['112060717364241311','0787','191b7b7919']
];
function letter(g,i,x,y,z,c){
  place(g,x,y,0,z);g.strokeStyle=c;g.lineCap='square';g.lineWidth=1.13;
  g.beginPath();
  for(var j=0;j<title[i].length;j++){
    var s=title[i][j];
    g.moveTo(parseInt(s[0],16)-4,parseInt(s[1],16)-5.5);
    for(var k=2;k<s.length;k+=2)g.lineTo(parseInt(s[k],16)-4,parseInt(s[k+1],16)-5.5);
  }
  g.stroke();g.restore();
}
// 책등을 축으로 펼친다. 한 장 찍을 때마다 종이와 표지가 함께 내려앉는다.
function leaf(g,big){
  poly(g,ink,[-1,-13,9,-19,40,-17,45,16,10,17,0,21]);
  poly(g,big?sea:wine,[0,-11,10,-17,39,-15,43,15,10,15,0,19]);
  poly(g,big?'#15999b':red,[1,16,11,12,42,10,43,14,10,15,1,18]);
  poly(g,wood,[0,10,39,6,40,12,9,13,0,17]);
  poly(g,gold,[0,10,40,8,40,10,10,11,0,15]);
  poly(g,paper,[0,-12,7,-17,18,-19,37,-17,40,8,10,9,0,14]);
  poly(g,cream,[0,-12,9,-17,7,10,0,14]);
  poly(g,tan,[0,-12,4,-14,2,13,0,14]);
  poly(g,gold,[37,14,42,9,43,15]);
  if(big){
    box(g,5,-15,31,24,tan);box(g,5,-16,31,24,sea);
    for(var j=0;j<4;j++)box(g,7,-11+j*6,27,1,'#286383');
  }else{
    for(var i=-1;i<=1;i+=2)box(g,6,-4+i*10,29,.8,tan);
    box(g,34,4,3,4,red);box(g,35,5,1,2,paper);
  }
}
function book(g,a,x,y,t,d,still){
  var big=a.big,q=still?1:out(t/(big?.23:.11)),lift=sin(pi*q),i;
  var jump=still||!a.n?0:1-out(d/.17);
  place(g,x,y+jump*2,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.transform(s*(.1+.9*q),-.37*lift,0,1,0,0);
    stamp(g,big?'tray':'paper',-1,-20,47,42,leaf,big);
    g.scale(s,1);
    if(big){
      for(i=0;i<4;i++){
        var n=i*2+(s<0?1:2);
        if(a.n<n)break;
        for(var j=0;j<(s<0?4:3);j++){
          var first=s<0?0:4;
          glyph(g,i*7+first+j,(s<0?-33:11)+j*(s<0?7:8),-15+6*i,n===a.n?cream:jade);
        }
      }
    }else{
      for(i=s<0?0:2;i<(s<0?2:4)&&i<a.n;i++)
        letter(g,i,(i-1.5)*15+s*5,-4,1.23,i===a.n-1?wine:ink);
    }
    g.restore();
  }
  poly(g,ink,[-3,11,3,11,4,25,0,22,-3,25]);
  poly(g,red,[-2,11,2,11,3,23,0,21,-2,23]);box(g,-2,16,4,2,gold);
  g.restore();
}
function scroll(g,x,y,d,still){
  var w=still?42:42*out(d/.24);if(w<1)return;
  place(g,x,y,0,1);
  box(g,-w,-11,2*w,23,ink);box(g,-w,-10,2*w,20,tan);
  box(g,-w,-9,2*w,17,paper);
  for(var s=-1;s<=1;s+=2){
    var u=s*w;
    box(g,u-3,-14,6,28,ink);box(g,u-2,-13,4,26,gold);
    box(g,u-2,-10,4,20,wine);box(g,u-1,-9,2,18,red);box(g,u-1,-12,3,1,cream);
  }
  if(w>36)for(var i=0;i<4;i++)letter(g,i,(i-1.5)*18,-.5,1.16,ink);
  if(w>40){box(g,34,2,4,5,red);box(g,35,3,2,3,paper);box(g,36,4,1,1,red);}
  g.restore();
}
// 낱알의 놋쇠 테두리와 검은 옆면. 같은 활자가 내려왔다가 튀어 오른다.
function mold(g,big){
  box(g,-5,-6,10,13,ink);box(g,-4,-5,8,11,wood);box(g,-4,-5,8,9,gold);
  box(g,-3,-4,6,7,big?sea:wine);box(g,-4,-5,6,1,paper);
  box(g,3,-4,1,8,tan);box(g,-4,4,8,1,tan);box(g,-3,4,1,2,cream);box(g,2,4,1,2,cream);
}
function shower(g,a,x,y,t,d,next,small){
  var big=a.big,n=a.n-(next?0:1),end=n===a.times.length-1;
  if(n<0||n>=a.times.length||!next&&d>(end?.44:.16))return;
  var span=a.times[n]-(a.times[n-1]||0),q=next?ramp((t-a.times[n]+span)/span):0;
  var z=next?0:out(d/(end?.44:.16)),h=next?1-q*q:sin(pi*z),s=n%2?1:-1;
  var size=big?(s<0?4:3):7,first=big?7*Math.floor(n/2)+(s>0?4:0):n*7;
  place(g,x,y+9,0,1);
  g.globalAlpha*=next?out(q*4):1-z;
  for(var j=0;j<size;j++){
    var i=j-(size-1)/2;
    var dx=i*(big?14:10)*(1+.85*z)+(big?s*37*h:0),dy=-3+Math.abs(i)*1.5;
    dy-=h*(next?(big?33:41)+5*(j%3):end?33:14);
    if(!small&&next)stroke(g,dx,dy,dx+(big?s*14:0),dy-18,0,3.3*q,big?jade:gold,paper);
    place(g,dx,dy,h*(big?s*.66:i*.17),(big?1.12:.87)*(end?1.14:1));
    stamp(g,big?'blue':'red',-5,-6,10,13,mold,big);
    glyph(g,first+j,-2,-3,big?jade:paper);g.restore();
  }
  g.restore();
}
function splash(g,big){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,3,4,-7,5,-2,17,-5,10,0,14,2,6,2]);
    poly(g,big?jade:gold,[0,2,4,-5,4,0,15,-4,8,0,11,1,6,1]);
    poly(g,paper,[0,2,4,-1,10,-2,6,1]);
    box(g,9,-6,2,2,ink);box(g,13,-8,1,1,gold);g.restore();
  }
}
// 적의 표식은 옷자락에 찍힌 붉은 먹, 동료에게 건넨 종이는 공격할 때 손목에서 펴진다.
function seal(g,a,w,v,front,name,pose){
  var h=!v.calmN&&pose==='hit'?1.26:1;
  place(g,-3,-3,.18,h*.55);
  box(g,-4,-4,8,8,ink);box(g,-3,-3,6,6,red);glyph(g,6,-2,-2,cream);g.restore();
}
function slip(g,redSeal){
  box(g,-6,-4,12,8,ink);box(g,-5,-3,10,6,paper);
  box(g,-4,-2,5,1,wood);box(g,-4,0,4,1,wood);
  box(g,1,-1,3,3,redSeal?red:sea);box(g,2,0,1,1,cream);
}
function cuff(g,a,w,v,front,name,pose){
  if(!v.calmN&&v.gclk-a.mark<.45+a.gifts.indexOf(w.u.id)*.023)return;
  var q=M.wrist(w.rally,name,v.calmN?'':pose),l=!v.calmN&&w.lunge,k=l?sin(pi*l.t):0;
  place(g,q.x,q.y,q.angle-.15-.54*k,q.z*(.57+.18*k));
  if(k)stroke(g,0,0,25*k,-5,7,6,wine,gold);
  slip(g,true);g.restore();
}
function notes(g,a,v,x,y,d,still,sealed){
  var ids=sealed?a.gifts:a.ink;
  for(var i=0;i<ids.length;i++){
    var w=v.vu[ids[i]];if(!w||w.u.dead||w.u.veil||w.gone)continue;
    if(sealed){var r=M.worn(v,w,'rally');if(!r||r.a!==a)continue;}
    var t=still?1:ramp((d-i*.023)/.37);if(!t||sealed&&t>=1)continue;
    var h=sin(pi*t),s=i%2?1:-1,dx=w.x*16+8+(w.u.face<0?-4:4)-x,dy=w.y*16+5-y;
    place(g,x+t*dx+23*h*s,y+t*dy-29*h,h*s,.65+h*.6);
    slip(g,sealed);g.restore();
  }
}
// 게이지는 시전할 때, 공격 강화와 표식은 마지막 타격 때 들어온다.
function read(c,events,i){
  var a=c.press,b=events[i];
  if(!b.last)return;
  while(++i<events.length){
    var e=events[i],w=c.V.vu[e.id];
    if(M.beatBoundary(e.t))break;
    if(e.t==='buff'&&e.s==='atk'&&M.bestow(c,events,i,'atk',cuff))a.red[e.id]=true;
    if(e.t==='status'&&e.s==='mark'&&w&&b.ids.indexOf(e.id)>=0&&M.activeStatus(c,w,events,i,a.power))
      M.clasp(c,w,'st','mark',seal);
  }
  a.gifts=Object.keys(a.red).slice(0,8);
}
D.printshop={
  open:function(c,big){
    var a=M.bindCast(c,'press',read,{big:big,n:0,fin:false,cancel:false,mark:c.V.gclk,times:M.beatTimes(c.S),
      power:c.S.eff.find(function(e){return e.s==='mark';}).p,marks:[],red:Object.create(null),gifts:[],ink:[]});
    c.windup=c.v&&c.v.skp;
    c.V.sim.units.forEach(function(u){
      if(u!==c.u&&u.ult&&!u.dead&&u.side===c.u.side&&a.ink.length<8)a.ink.push(u.id);
    });
    c.fx('typePress',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:c.S.beats[0]+1.13});
  },
  press:function(c,last){
    var a=c.press;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.marks.length=0;
    c.hits(function(x,y,i,u){if(!u.veil)a.marks.push([x*16+8,y*16+13,u.id]);},13);
    if(last)c.boom('holy').light(c.cx,c.cy,42,gold,.72,.34).stop(.04);
    else if(!a.big||a.n%2)c.sfx('runeTick');
  },
  stop:function(c){c.press.cancel=true;M.cancelCast(c);}
};
D.skfx.kind('typePress',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,still=v.calmN,small=M.compactCast(v);
  var left=v.cam.x,top=v.cam.y,right=left+v.W/v.k,bottom=top+v.H/v.k;
  var cx=w.x*16+8,cy=w.y*16+8,s=x>=cx?-1:1;
  var bx=Math.max(left+46,Math.min(right-46,cx+42*s)),by=cy-top>60?cy-(v.skillPreview?Math.min(48,cy-top-21):37):cy+37;
  var sx=Math.max(left+46,Math.min(right-46,x)),sy=bottom-y>49?y+36:y-39;
  if(Math.abs(bx-sx)<88&&Math.abs(by-sy)<39)sy=by>y?Math.max(top+15,y-39):Math.min(bottom-15,y+36);
  g.save();
  if(a.fin)g.globalAlpha*=1-ramp((d-.58)/.38);
  book(g,a,bx,by,t,d,still);
  if(t<.59&&a.ink.length){
    g.save();g.globalAlpha*=1-ramp((t-.4)/.19);
    notes(g,a,v,bx,by,t*1.3,still,false);g.restore();
  }
  if(!still&&!a.fin)shower(g,a,x,y,t,d,true,small);
  if(a.n){
    if(!still)shower(g,a,x,y,t,d,false,small);
    if(d<.23){
      var q=still?1:out(d/.17);
      for(var i=0;i<a.marks.length;i++){
        var pt=a.marks[i];
        place(g,pt[0],pt[1],0,(a.fin?1.05:.63)*(.72+.36*q));
        g.globalAlpha*=1-ramp((d-.05)/.18);
        stamp(g,a.big?'wet':'dry',-18,-9,36,13,splash,a.big);g.restore();
      }
    }
  }
  if(a.big&&a.fin){
    scroll(g,sx,sy,d,still);
    notes(g,a,v,sx,sy,d-.08,still,true);
  }
  g.restore();
}});
// 손에 든 붓 끝에서 먹이 맺힌다. 마지막 인쇄 때 발밑에 활자 스물여덟 자를 박은 판이 남는다.
M.solo.sejong={delay:.04,span:.81,floor:1,
  scene:function(g,p){
    if(p.landed||!p.press||p.press.cut)return;
    var s=p.tx>=p.x?-1:1;
    place(g,p.x+10*s,p.y+3,-s*(.23+.12*sin(p.t*10)),.88);
    box(g,-2,-27,4,23,ink);box(g,-1,-26,2,21,gold);box(g,-2,-9,4,2,red);
    poly(g,paper,[-2,-6,2,-6,3,0,0,6,-3,0]);poly(g,ink,[-3,-2,0,1,3,-2,0,7]);
    P.oval(g,0,6,1.3,1.8,p.aw?jade:red);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.press;if(!a||!a.fin||!M.visibleCaster(v,a))return;
    var r=24+19*out(t*2.3)+3*t;
    place(g,p.tx,p.ty+6,0,r/43);g.scale(1,.69);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      box(g,-43,-43,86,10,sea);box(g,-43,-43,86,2,gold);box(g,-33,-34,66,1,jade);
      box(g,-41,-41,6,6,wine);box(g,-40,-40,4,4,cream);box(g,-39,-39,2,2,red);
      for(var j=0;j<7;j++)glyph(g,i*7+j,j*10-32,-40,t*36>i*7+j?cream:jade);
    }
    g.restore();
  }
};
})(DS);
