// 새벽의 열 사람. 앞 동작에 등장한 물건을 받아 각자 다른 방식으로 퇴장한다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var out=P.out,ramp=P.ramp,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var gold='#ffca59',ivory='#fff6cb',ink='#161933',sea='#57e7ec',coral='#fe6455';
function solo(id,delay,span,words,draw){
  M.solo[id]={delay:delay,span:span,draw:draw};
  var a=D.SKFX[D.wiUlt(id,true)];
  if(a&&a.own&&!a.motion)a.motion=words;
}
// 발을 구른 곳에서 양쪽 성벽을 맞물린다.
solo('seongdol',.29,1.2,'팔을 걸고 발을 구르면 양쪽 성벽이 맞물린다',function(g,p,t){
  var x=p.x,y=p.y+11,latch=out((t-.39)*5);
  for(var i=0;i<9;i++){
    var j=i-4,d=Math.abs(j),f=out(t*4-(4-d)*.37),tower=d===4||!d;
    if(!f)continue;
    var a=x+j*(10+(1-latch)*1.4),b=y+3-d*d*.54,h=(tower?22:12)*f;
    place(g,a,b,0,1);
    poly(g,ink,[-6,0,-6,-h,6,-h,6,0,0,2]);
    poly(g,'#42557e',[-5,0,-5,-h,5,-h,5,0,0,1]);
    poly(g,'#8997b5',[-5,0,-5,-h,0,-h,0,1]);
    for(var k=4;k<h;k+=4)B.line(g,-5,-k,5,-k,.76,ink,.63);
    g.fillStyle=ink;g.fillRect(-1,-h+2,2,5);
    g.fillStyle=gold;g.fillRect(-6,-h,12,1.5);
    for(k=-5;k<=5;k+=5)g.fillRect(k-1.5,-h-3,3,3);
    if(tower){
      var z=out((t-.35)*4),m=-h-22*z,r=sin(14*t+j);
      B.line(g,0,-h,0,m,1.3,gold,1);
      place(g,0,m,0,z);
      poly(g,'#2d58b6',[0,0,10,r*2-2,18,2,13,6,17,10,7,7+r*2,0,10]);
      stroke(g,0,0,18,2,-4+r*3,2.5,gold,ivory);
      poly(g,ivory,[3,5,6,2,9,5,6,7]);
      g.restore();
    }
    g.restore();
  }
  if(latch){
    place(g,x,y-6,0,latch);
    poly(g,gold,[-9,-6,0,-10,9,-6,7,3,0,10,-7,3]);
    poly(g,'#294887',[-7,-5,0,-8,7,-5,5,2,0,8,-5,2]);
    B.spark(g,0,-1,7,ivory,1);g.restore();
  }
});
// 달빛은 말과 반대 방향으로 돌아가 출발점의 동료를 비춘다.
solo('dalma',.65,1.03,'달려온 길을 거슬러 동료에게 돌아가는 달빛',function(g,p,t){
  var x=p.from[0]*16+8,y=p.from[1]*16+8,d=Math.hypot(p.tx-x,p.ty-y);
  place(g,x,y,Math.atan2(p.ty-y,p.tx-x),1);
  var f=ramp(t*1.28);
  for(var i=0;i<3;i++){
    var u=ramp((t-i*.092)*1.28),a=d*(1-u),b=-sin(u*pi)*(18-7*i),r=(17-3*i)*sin(pi*u);
    if(!r)continue;
    stroke(g,Math.min(d,a+43),b*.34,a,b,-12,4-i,'#4585ff',sea);
    place(g,a,b,-.4+u*.8,1);
    B.glow(g,0,0,r*1.65,'#678eff',.66);
    g.beginPath();g.arc(0,0,r,pi*.43,pi*1.57);g.quadraticCurveTo(-r*1.02,0,r*.22,r*.98);
    g.fillStyle=i?sea:ivory;g.fill();B.spark(g,0,-r,4,ivory,1);g.restore();
  }
  g.restore();
  if(f>.65) {
    var h=out((f-.65)/.35);
    B.glow(g,x,y-10,23*h,'#79baff',.85);oval(g,x,y-10,8*h,8*h,ivory);
    for(i=0;i<7;i++)B.spark(g,x+cos(i*2.7)*h*23,y-10+sin(i*2.7)*h*14,2,sea,h);
  }
});
function swallow(g,x,y,r,s,a,c,l){
  place(g,x,y,r,s);
  poly(g,c,[3,0,-6,-2,-14,-8,-10,0,-14,6,-4,2,9,0]);
  poly(g,l,[9,0,-2,-2,-10,0,-4,2]);
  poly(g,c,[4,-1,-10,12*a,-4,-2,-9,-12*a]);
  poly(g,l,[4,-1,-9,-12*a,-3,-2]);
  g.restore();
}
// 편지를 접은 자리에 제비가 나타나 나래의 옮긴 자리를 찾는다.
solo('narae',.49,1.24,'편지가 제비로 접혀 새 자리로 날아온다',function(g,p,t){
  var n=p.targets.length||1;
  for(var i=0;i<n;i++){
    var q=p.targets[i]||{x:p.tx,y:p.ty},u=sat((t-.035*i)*1.14),k=ramp(u*5),f=ramp((u-.15)*1.22);
    var x=q.x+(p.x-q.x)*f,y=q.y-6+(p.y-q.y)*f-(18+i*3)*sin(pi*f);
    if(k<1) {
      place(g,x,y,k*.4,1-k);
      g.fillStyle=ivory;g.fillRect(-9,-6,18,12);poly(g,'#e4965c',[-9,-6,9,-6,0,2]);oval(g,0,1,2,2,coral);
      g.restore();
    }
    if(k>0)swallow(g,x,y,p.x<q.x?pi+.36*cos(f*pi):-.36*cos(f*pi),k*(1-f*.4),.35+.76*sin(23*u+i),'#ec8955',ivory);
  }
  var h=out((t-.7)*4);
  if(h)swallow(g,p.x-24*h,p.y-6-30*h,pi+.69,1.4*h,sin(t*20),'#fd915e',ivory);
});
// 키를 꺾은 방향으로 물고기 두 마리가 수면을 깨고 서로를 넘는다.
solo('haesol',.03,.8,'거꾸로 도는 물살을 뛰어넘는 물고기 한 쌍',function(g,p,t){
  for(var j=0;j<2;j++){
    var f=sat((t-.13*j)*1.23),h=36-14*j;
    place(g,p.x,p.y+6,0,.78);if(j)g.scale(-1,1);
    var x=94*f-47,y=-4*f*(1-f)*h;
    stroke(g,-47+Math.max(0,f-.55)*94,6,x,y,-25,8,j?'#307eb1':'#21668e',sea);
    for(var i=0;i<12;i++){
      var u=(f-i*.024)*2;
      if(u>0&&u<1)oval(g,(f>.61?42:-42)+i*2*u,-(9+i%4*5)*sin(u*pi),1,2,i%2?sea:ivory);
    }
    place(g,x,y,Math.atan2(4*(2*f-1)*h,94),sat(sin(pi*f)*3));
    var c=j?'#f57742':'#246ab4',l=j?gold:sea,b=sin(t*23)*4;
    poly(g,c,[-6,0,-19,-7+b,-15,b,-19,7+b]);
    poly(g,l,[-7,0,-18,-6+b,-13,b]);
    poly(g,c,[6,0,-6,-11,-5,-3]);
    oval(g,0,0,12,6,c);stroke(g,-10,0,12,0,7,3,l,ivory);
    poly(g,l,[3,0,-6,0,-10,9]);oval(g,7,-1,1.7,1.7,ink);oval(g,7,-2,.65,.65,ivory);
    g.restore();g.restore();
  }
});
// 창끝에 걸린 붉은 돛이 두 갈래로 갈라져 바람을 타고 풀린다.
solo('baram',.24,1.05,'돛을 둘로 가른 창끝에서 풀려나는 붉은 천',function(g,p,t){
  place(g,p.tx,p.ty,p.a,1);
  for(var j=-1;j<=1;j+=2){
    var f=ramp(t*1.13),r=Math.max(44,Math.min(p.len,90)),s=ramp((t-.41)*1.7);
    var top=[],bot=[],edge=[];
    for(var i=0;i<=22;i++){
      var u=i/22,a=f*u+s*(1-u),x=8-a*r,y=j*(5+14*a+10*f+sin(10*a-t*11)*8),w=(1-a*.68)*(j>0?7:10);
      top.push(x,y-w);bot.unshift(x,y+w);edge.unshift(x,y-w+1.5);
    }
    poly(g,j===1?'#c33240':'#f14635',top.concat(bot));poly(g,gold,top.concat(edge));
    for(i=0;i<7;i++){
      var b=sat(t*1.45-i*.09);
      stroke(g,4-r*b,j*(9+i*4),-r*b-7,j*(11+i*4),j*6,1.6,ivory,gold);
    }
  }
  g.restore();
});
// 일곱 불씨가 한 마리의 불새로 모여 수평선을 떠난다.
solo('nol',.72,1.37,'수평선의 불씨가 모여 날아오르는 불새',function(g,p,t){
  var f=ramp((t-.06)*2),rise=ramp((t-.41)*1.64),x=p.tx-13*rise,y=p.ty+5-18*f-34*rise;
  for(var i=-3;i<=3;i++){
    var u=ramp(t*3-Math.abs(i)*.12),a=p.tx+(1-u)*i*15,b=p.ty-4*u-10*sin(pi*u);
    if(u<1)B.spark(g,a,b,5,ivory,1-u);
  }
  if(!f)return;
  place(g,x,y,-.28*rise,f);
  B.glow(g,0,0,31,'#ff662a',.61);
  for(i=-2;i<=2;i++){
    stroke(g,0,0,i*7+sin(t*11+i)*7,45-6*Math.abs(i),cos(i*4+t*10)*13,6,i%2?'#eb3b29':'#ff8421',gold);
  }
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);g.rotate(-.88+1.1*sin((t-.35)*8));
    poly(g,'#b02c32',[0,0,16,-12,39,-11,19,9,3,8]);
    for(i=0;i<8;i++){
      var r=sin(8*t-.13*i);
      stroke(g,8,-3,50-i*4,-23+i*6+r*7,10,8,i%2?'#ff9522':'#ed4629',i%3?gold:ivory);
      stroke(g,1,1,31-i*2.5,-14+i*4,3,4,gold,ivory);
    }
    g.restore();
  }
  poly(g,'#f65028',[0,12,-7,-2,-3,-12,-6,-19,3,-15,9,-10,3,-9,6,-1]);
  poly(g,ivory,[0,8,-3,-1,0,-10,3,-1]);poly(g,gold,[1,-13,10,-10,1,-9]);
  oval(g,0,-13,1,1,ink);
  g.restore();
});
// 종소리가 한 집씩 문을 열고 지붕 위의 새들을 깨운다.
solo('bitna',.28,1.31,'차례로 문을 여는 이웃과 지붕에서 날아오르는 새들',function(g,p,t){
  for(var i=0;i<7;i++){
    var x=p.x+(i-3)*16,y=p.y-12+3*cos(i*7),f=out(5*t-.26*i),u=ramp((t-.052*i-.09)*4);
    if(!f)continue;
    place(g,x,y,0,f);
    g.fillStyle=i%2?'#5e4563':'#354671';g.fillRect(-7,-13,14,13);
    poly(g,ink,[-10,-12,-1,-21,10,-12,6,-10,-6,-10]);
    poly(g,i%2?coral:'#a95d4e',[-9,-13,0,-20,9,-13,0,-15]);
    B.line(g,-9,-13,0,-20,1,ivory,u);
    g.fillStyle=gold;g.fillRect(-4*u,-9,8*u,9);
    g.fillStyle=ivory;g.fillRect(-1.5*u,-8,3*u,8);
    if(u) {
      B.glow(g,0,-4,14,gold,u*.78);
      poly(g,'#ffd17652',[-4*u,0,4*u,0,11*u,11*u,-9*u,11*u]);
    }
    g.restore();
    var fly=sat((t-.21-i*.055)*2.1);
    if(fly>0&&fly<1)swallow(g,x+19*fly,y-21-24*fly,-.56,.38*(1-.35*fly),sin(16*fly),ink,ivory);
  }
});
function flower(g,x,y,r,t,c){
  place(g,x,y,t,r);B.glow(g,0,0,11,c,.55);
  for(var i=0;i<5;i++){
    g.rotate(2*pi/5);oval(g,0,-4,3.1,4.5,c);oval(g,0,-3.1,1.55,3.1,ivory);
  }
  oval(g,0,0,2.45,'#d27c39');oval(g,0,-.4,1.75,gold);g.restore();
}
// 동료를 향해 뻗은 줄기에서 차례로 꽃이 핀다.
solo('onyu',.64,1.39,'동료들 발밑까지 자라서 꽃을 피우는 덩굴',function(g,p,t,V){
  var n=p.targets.length||1;
  for(var i=0;i<n;i++){
    var q=p.targets[i]||p,v=V.vu[q.id];
    if(v&&(v.u.dead||v.u.side!==p.side))continue;
    var f=out(t*2.4-i*.15),s=q.x>=p.x?1:-1,x=q.x+s*12,y=q.y+2;
    var u=out((t-.28)*3.4-.18*i);
    if(!f)continue;
    stroke(g,p.x,p.y+6,p.x+(x-p.x)*f,p.y+6+(y-p.y-6)*f,s*14,3,'#198772','#b3ee71');
    place(g,x,y,0,f);
    stroke(g,-s*4,3,s*4,-16,6*s,2,'#268863','#aae575');
    for(var j=-1;j<=1;j+=2){
      stroke(g,0,-2,j*12,-7+sin(t*7)*3,4*j,5,'#47af66','#d4f880');
    }
    B.spark(g,10,-8-9*t,2,ivory,1);
    if(u)flower(g,s*4,-16,u,1-u+t*.4,['#ff99be','#a894ff','#9ce6ff'][i%3]);
    g.restore();
  }
});
// 별을 이은 선이 고래의 등으로 옮겨 붙는다. 꼬리, 지느러미, 물기둥은 한 박자씩 어긋난다.
M.whaleStars=[-20,1,-10,-1,-3,-7,5,0,12,-8,17,-7];
M.whale=function(g,t){
  g.save();
  var a=sin(t*10),l='#a4f9ff',c='#27317e';
  B.glow(g,0,0,42,'#4141dc',.73);
  place(g,-19,1,.42*a,1);
  poly(g,c,[2,-6,-12,-1,-24,-11,-23,0,-18,4,-26,10,-17,10,-11,5,5,6]);
  stroke(g,2,-6,-24,-11,-11,3,'#767afa',l);stroke(g,2,5,-26,10,5,2,'#6979ff',l);g.restore();
  g.beginPath();g.moveTo(-28,0);g.bezierCurveTo(-8,-5,-2,-22,23,-12);
  g.bezierCurveTo(37,-7,33,11,17,13);g.quadraticCurveTo(-2,16,-28,4);g.closePath();
  g.fillStyle=c;g.fill();g.strokeStyle=l;g.lineWidth=1.1;g.stroke();
  stroke(g,-23,4,31,1,15,8,'#7ecdea',l);
  for(var i=0;i<4;i++)stroke(g,1+i*4,10,28+i,3,4,1,c,'#5490df');
  oval(g,21,-2,2,2,ink);oval(g,21,-2.5,1.25,1.25,ivory);
  stroke(g,8,5,-11,18+6*a,-6,7,'#383992',l);
  var stars=M.whaleStars;
  for(i=0;i<stars.length;i+=2){
    if(i)B.line(g,stars[i-2],stars[i-1],stars[i],stars[i+1],.75,sea,.8);
    B.spark(g,stars[i],stars[i+1],i===4?5:2.7,ivory,1);
  }
  for(i=-2;i<=2;i++){
    var z=sat((t-.34-.03*Math.abs(i))*2.7);
    if(z>0&&z<1) {
      var h=17*sin(z*pi),x=8+z*i*9;
      stroke(g,8,-14,x,-14-h,-i*3,1,sea,l);
      B.spark(g,x,-14-h,2.8,ivory,1);
    }
  }
  g.restore();
};
// 마지막 별이 닿은 자리에 여섯 물줄기가 양쪽으로 퍼진다.
solo('byeol',.015,.72,'여섯 별이 고래가 되어 마지막 한 방에 뛰어든다',function(g,p,t){
  var f=out(t),h=sin(t*pi);
  for(var i=0;i<6;i++){
    var d=i%2?1:-1,j=i>>1,x=d*(16+12*j)*f,y=6*f-(32-10*j)*h;
    stroke(g,p.tx+x*.4,p.ty+3,p.tx+x,p.ty+y,-d*(9+4*j)*h,4*(1-t),'#5361d4',sea);
    B.spark(g,p.tx+x,p.ty+y,4*h,j===2?gold:ivory,1-t);
  }
});
// 손가락이 접히면 남은 해가 한 줄로 좁아지고 그 틈에서 검은 새들이 날아간다.
solo('muyeong',.33,1.17,'손 안에 갇힌 해가 갈라져 흩어지는 검은 새 떼',function(g,p,t){
  var x=p.tx,y=p.ty-13,h=out(t*4),c='#b28aff',w=sat(1-t*1.75);
  if(w) {
    B.glow(g,x,y,31,'#b83cdc',.76);
    oval(g,x,y,21*h,22*w,ivory);oval(g,x,y,21*h,20*w,'#120e2a');
    stroke(g,x-29,y,x+29,y,0,3*h,c,ivory);
  }
  for(var i=0;i<12;i++){
    var u=sat((t-.19-.029*i)*1.73),s=i%2?1:-1;
    if(!u||u===1)continue;
    var a=s*63*u,b=(i%5-2)*14*u-14*sin(pi*u),d=sin(16*u+i);
    place(g,x+a,y+b,0,(.7+i%4*.17)*sat(u*6));g.scale(s,1);
    stroke(g,-21,0,6,0,-6*d,2.2,'#492c7e',c);
    poly(g,'#130e29',[9,0,3,-3,-10,-13*d,-5,-2,-13,4,-4,1,-7,10*d,3,2]);
    B.line(g,-10,-13*d,3,-3,1,c,.86);oval(g,4,-1,.85,.85,gold);g.restore();
  }
});
})(DS);
