// 빛나. 첫 종은 세 번 두드린 자리에 남는다. 큰 종은 주먹과 안쪽의 추가 한 번씩 울린다.
(function(D){
'use strict';
var T=D.dawnbell={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1d1834',wine='#702d28',copper='#bf5627',gold='#ffbd46',light='#fff5b7',white='#fffef2';
var sea='#123f52',jade='#138b88',mint='#7affdc',red='#f54237';

T.start=function(c,big){
  var b=c.S.beats,v=c.V,first=b[0]/c.S.tempo.pieces[0];
  var a=c.bell={big:big,x:c.ux,y:c.uy,s:c.s,at:v.gclk,end:b[b.length-1],first:first,beats:b,
    n:0,punch:0,marks:[],allies:[],cancel:false,fin:false};
  // 도감에서는 위가 짧다. 종고리와 땅 사이 여백을 남기고, 맨 윗줄에서는 발 아래로 내린다.
  var room=a.y*16+8-((v.cam&&v.cam.y)||0);
  a.below=room<46;
  a.scale=Math.min((big?1:.87)*(v.skillPreview?1:1.18),a.below?.8:(room-15)/49);
  a.top=a.below?17:-Math.min(room-7,44*a.scale+(v.skillPreview?27:36));
  c.dim(.4).castPose(gold).sfx('ready');
  if(!c.calm)c.pose('back',first,2,c.s,0);
  if(c.v){a.pose=c.v.skp;a.cast=c.v.cast;}
  c.fx('dawnbell',{x:a.x,y:a.y,a:a,dur:a.end+(big?1.06:.67)});
};
T.tap=function(c,last,pulse){
  var a=c.bell,v=c.V,echo=a.big&&!pulse;
  if(!echo)a.punch++;
  var h={at:v.gclk,echo:echo,s:a.punch%2?-a.s:a.s,hits:[],last:last};
  c.hits(function(x,y,i,u){
    if(!u.veil)h.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16});
  },25);
  a.n++;a.fin=last;a.marks.push(h);
  if(!echo){
    c.boom('punch');
    if(!v.calmN&&c.v){
      c.pose('hop',a.big?.16:.24,last?4:2.5,-h.s,0);
      a.pose=c.v.skp;
    }
  }
  if(!pulse)c.sfx('bitnaBell');
  if(!last)return;
  // 여진 도중 빛나가 움직이면 피해는 제자리, 정화는 지금의 빛나를 따른다.
  var r=c.S.eff.find(function(e){return e.t==='cleanse';}).r;
  Object.keys(v.vu).forEach(function(id){
    var u=v.vu[id].u;
    if(u&&!u.dead&&u.side===c.u.side&&D.fpDist(c.u,u)<=r)a.allies.push(id);
  });
  c.sfx('quakeHit');
  if(!c.calm)c.shake(a.big?.28:.18).stop(.05);
};
T.cancel=function(c){
  var a=c.bell;
  if(!a)return;
  a.cancel=true;
  if(c.v&&a.pose&&c.v.skp===a.pose)c.v.skp=null;
  if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function loop(g,x,y,w,h,c,l){
  g.beginPath();g.ellipse(x,y,w,h,0,0,2*pi);g.strokeStyle=c;g.lineWidth=l;g.stroke();
}
// 쪽머리 장식과 한 쌍인 종고리. 어깨의 구슬은 한 번 칠 때마다 하나씩 켜진다.
function bell(g,a,swing,clapper,heat,lite){
  var big=a.big,i;
  place(g,0,0,swing,1);
  loop(g,0,1,5,4,ink,4);loop(g,0,1,5,4,gold,2);
  poly(g,ink,[-6,3,6,3,14,9,16,15,18,32,22,38,22,41,17,43,-17,43,-22,41,-22,38,-18,32,-16,15,-14,9]);
  poly(g,big?sea:wine,[-6,4,6,4,13,10,15,15,17,33,21,39,-21,39,-17,33,-15,15,-13,10]);
  poly(g,big?jade:copper,[-6,5,5,5,10,12,11,30,15,36,-16,36,-13,13]);
  poly(g,big?'#39ccae':'#f8912b',[-6,5,-1,5,-4,13,-5,33,-14,35,-12,14]);
  poly(g,big?mint:gold,[-6,6,-3,6,-7,15,-10,32,-13,34,-11,14]);
  poly(g,gold,[-14,11,14,11,15,14,-15,14]);
  rect(g,light,-12,11,14,1.1);rect(g,ink,-15,14,30,1.1);
  var n=big?4:3;
  for(i=0;i<n;i++){
    var x=(i-(n-1)/2)*6.5;
    oval(g,x,18,2.2,2.1,ink);oval(g,x,18,1.45,1.4,i<a.punch?light:big?jade:copper);
  }
  if(!lite)for(i=0;i<8;i++){
    place(g,0,27,i*pi/4,1);poly(g,gold,[0,-9,-2,-6,0,-4,2,-6]);g.restore();
  }
  oval(g,0,27,6.3,6.3,ink);oval(g,0,27,5,5,gold);oval(g,0,27,3.8,3.8,big?mint:copper);
  if(heat)B.spark(g,0,27,5+heat*5,white,heat);
  poly(g,ink,[-18,33,0,35,18,33,21,38,0,39,-21,38]);
  poly(g,gold,[-17,34,0,36,17,34,20,38,-20,38]);
  oval(g,0,39.5,21,3.6,gold);oval(g,0,40,19.5,2.6,ink);
  oval(g,0,41,17,1.4,heat?light:wine);
  stroke(g,0,39,clapper,44,0,4,wine,gold);
  oval(g,clapper,44,4.6,4.2,ink);oval(g,clapper,44,3.5,3.1,gold);oval(g,clapper-1,43,1.7,1.1,light);
  g.restore();
}
// 손목 매듭의 끈은 주먹이 멈춘 다음에 앞으로 넘어온다.
function fist(g,pull,whip,big,lite){
  var w=big?mint:gold;
  if(!lite)for(var s=-1;s<=1;s+=2){
    stroke(g,-18,3*s,-35+whip*23,(12+pull*3)*s,10*s,4.4,red,gold);
    stroke(g,-19,4*s,-39,7*s,2*s,2,w,light);
  }
  poly(g,ink,[-26,-5,-18,-6,-14,-10,-3,-10,1,-6,1,6,-3,9,-13,9,-17,6,-26,5]);
  poly(g,big?jade:copper,[-25,-4,-16,-5,-14,-9,-4,-9,0,-6,0,5,-4,8,-14,7,-17,5,-25,4]);
  rect(g,ink,-20,-7,5,14);rect(g,w,-19,-6,3,12);
  for(var i=0;i<4;i++){
    var y=-8+i*4;
    poly(g,wine,[-9,y,-4,y-1,-1,y,0,y+3,-9,y+3]);
    rect(g,gold,-8,y,7,2.8);rect(g,light,-4,y,3,2);
  }
  poly(g,ink,[-16,0,-13,-3,-7,-3,-6,1,-11,5,-16,4]);
  poly(g,gold,[-15,0,-13,-2,-8,-2,-8,0,-12,3,-15,3]);
  rect(g,light,-14,-2,5,1.3);
}
// 종이 기운 각도에서 타점을 구한다. 미리 뻗는 손은 전투 신호가 오기 전에는 닿지 않는다.
function strike(g,a,i,t,swing,calm,lite){
  var j=a.big?i*2:i,h=a.marks[j],hit=!!h;
  var at=i?a.beats[i-1]:0,span=(a.beats[i]-at)/(a.big?2:1);
  var d=hit?t-(h.at-a.at):t-at-span,life=a.big?.19:.28;
  if(d>life||(!hit&&d< -span))return;
  var s=i%2?a.s:-a.s,u=sat(1+d/span),pull=hit?out(d/life):.17+.83*(1-u*u*u);
  var last=i===a.beats.length-1,ang=calm?0:s*(last?.57:.12)*pull;
  var x=s*16*cos(swing)-26*sin(swing),y=26*cos(swing)+s*16*sin(swing);
  var reach=calm?0:pull*(last?23:17);
  place(g,x+reach*s,y+reach*sin(ang)*s,ang,last?1.12:.93);
  g.scale(-s,1);
  g.globalAlpha*=hit?1-ramp(d/life):out(u*3);
  fist(g,pull,hit&&!calm?sin(pi*d/life):0,a.big,lite);
  if(hit&&!calm)B.spark(g,0,0,last?16:10,white,1-d/.14);
  g.restore();
}
// 집마다 지붕 아래 두 칸. 주먹에 한쪽, 되울림에 나머지 한쪽을 밝힌다.
function house(g,a,i,d,calm,lite){
  var s=i%2?1:-1,x=s*(i<2?32:53),y=i<2?19:24;
  place(g,x,y,0,1);
  rect(g,ink,-10,-12,20,14);rect(g,'#59375a',-9,-11,18,12);
  for(var k=0;k<2;k++){
    var lit=a.n>2*i+k,u=a.fin?(calm?1:out((d-.045*i)*5)):0;
    var w=k?2:-8;
    rect(g,ink,w,-9,6,8);rect(g,lit?gold:sea,w+.8,-8,4.4,6);
    if(lit)rect(g,light,w+2,-8,1.5,6);
    if(u){
      rect(g,light,w,-9,6*u,10);
      if(!lite)poly(g,'#ffbe4c55',[w,0,w+6,0,w+10,8,w-3,8]);
    }
  }
  poly(g,ink,[-14,-14,-9,-14,-3,-21,3,-21,9,-14,14,-14,11,-10,-11,-10]);
  poly(g,i%2?'#b84032':'#385784',[-12,-14,-7,-14,-3,-20,3,-20,7,-14,12,-14,10,-12,-10,-12]);
  stroke(g,-14,-14,14,-14,4,2,gold,light);
  if(!lite)rect(g,light,-4,-21,8,1);
  g.restore();
}
function morning(g,a,d,calm,lite){
  var up=a.fin?(calm?1:out(d*2.2)):0;
  var y=22-a.n*1.5-4*up;
  g.save();
  g.globalAlpha*=1-ramp((d-.57)/.38);
  if(!lite){
    B.glow(g,0,17,48,'#ff7244',.44+.35*up);
    for(var i=0;i<11;i++){
      place(g,0,25,-pi*i/10,1);
      poly(g,'#ffb14f5a',[8,-2,30+10*up,0,8,2]);g.restore();
    }
  }
  oval(g,0,y,14,14,'#fd7241');oval(g,0,y,11,11,gold);oval(g,0,y,8,8,light);
  poly(g,sea,[-62,26,-47,16,-35,19,-19,11,-8,17,1,15,14,20,31,9,52,13,62,26]);
  stroke(g,-65,26,65,26,3,4,copper,gold);
  for(var j=3;j>=0;j--)house(g,a,j,d,calm,lite);
  g.restore();
}
// 8타가 한 프레임에 몰려도 앞서 울린 파문은 제 시각과 자리를 지킨다.
function waves(g,a,v,lite){
  for(var i=lite?Math.max(0,a.n-1):0;i<a.n;i++){
    var h=a.marks[i],d=v.gclk-h.at,q=sat(d/(h.last?.51:.31));
    if(q===1)continue;
    var r=v.calmN?38:9+(h.last?47:39)*out(q),c=h.echo?mint:gold;
    g.save();g.globalAlpha*=1-ramp(q);
    loop(g,0,4,r,r*.76,c,h.last?2.4:1.3);
    if(!lite){
      loop(g,0,4,r-3,(r-3)*.76,light,.65);
      for(var j=0;j<8;j++){
        var z=(j+.5)*pi/4;
        B.spark(g,r*cos(z),4+r*.76*sin(z),h.last?4:2,white,.9);
      }
    }
    for(j=0;j<h.hits.length;j++){
      var e=h.hits[j],x=e.x+h.s*6,y=e.y+3;
      B.spark(g,x,y,h.last?10:6,c,1-q);
      if(!lite)stroke(g,x-h.s*4,y+5,x+h.s*(6+5*q),y-6,1,3,c,white);
    }
    g.restore();
  }
}
function cleanse(g,a,v,d){
  var q=v.calmN?1:out(d*4);
  for(var i=0;i<a.allies.length;i++){
    var u=v.vu[a.allies[i]];
    if(!u||u.gone||u.u.dead||u.u.veil)continue;
    place(g,(u.x-a.x)*16,(u.y-a.y)*16+7,0,1);
    g.globalAlpha*=1-ramp((d-.3)/.32);
    loop(g,0,0,9,3,mint,1.2);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,2,s*11,-8*q,s*6,3,jade,mint);
      B.spark(g,10*s,-10*q,3.6,a.big?gold:white,1);
    }
    g.restore();
  }
}
D.skfx.kind('dawnbell',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,calm=v.calmN,lite=calm||v.lite||v.lowFx||v.fxK<1;
  var h=a.marks[a.n-1],age=h?v.gclk-h.at:0,d=a.fin?age:0,z=a.scale;
  var heat=h&&!calm?1-ramp(age/.15):0;
  var swing=0,clapper=0;
  if(!calm)for(var i=0;i<a.n;i++){
    var m=a.marks[i],dt=v.gclk-m.at;
    if(dt>.62)continue;
    if(!m.echo)swing+=m.s*(m.last?.52:.32)*sin(18*dt)*Math.exp(-5*dt);
    if(m.echo)clapper-=m.s*14*cos(23*dt)*Math.exp(-9*dt);
    else if(a.big&&m===h)clapper-=m.s*13*ramp(dt/a.first);
  }
  g.save();
  try{
    g.translate(x,y);
    waves(g,a,v,lite);
    if(a.fin)cleanse(g,a,v,d);
    var lift=calm?1:out(t/a.first);
    place(g,0,a.top,0,z);
    g.globalAlpha*=out(t*17);
    if(a.big)morning(g,a,d,calm,lite);
    g.globalAlpha*=1-ramp((d-.16)/.36);
    g.translate(0,calm?0:13*(1-lift)-9*ramp(d*2));
    if(!lite){
      B.glow(g,0,28,26,a.big?mint:gold,.22+heat*.32);
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,0,s*23,5+s*swing*9,-6*s,3,red,gold);
        stroke(g,0,0,s*17,9-s*swing*9,-3*s,2.2,jade,mint);
      }
    }
    bell(g,a,swing,clapper,heat,lite);
    for(i=0;i<a.beats.length;i++)strike(g,a,i,t,swing,calm,lite);
    if(h&&h.echo&&!calm)B.spark(g,-h.s*17,42,h.last?17:9,white,heat);
    g.restore();
  }finally{g.restore();}
}});
// 날개 끝과 꼬리가 다른 박자로 움직이며 두 집씩 마주 보고 나는 제비.
T.flock=function(g,p,t,v){
  var top=(p.y-((v.cam&&v.cam.y)||0)<46)?28:v.skillPreview?-48:-67;
  for(var i=0;i<4;i++){
    var s=i%2?1:-1,q=sat((t-i*.064)*1.31),w=sin(q*22+i);
    if(q<=0||q>=1)continue;
    var x=s*((i<2?32:53)-q*67);
    place(g,p.x+x,p.y+top+18*q-13*sin(pi*q)+i*2,s*(.56-q),.8);
    g.scale(-s,1);
    g.globalAlpha*=P.fade(q,.11,.72);
    poly(g,ink,[-3,0,-8,-3,-6,0,-9,3,-3,1,1,3,6,0,3,-2]);
    poly(g,light,[-3,0,1,2,5,0]);
    poly(g,ink,[2,0,-1,-7*w,-8,-10*w,-4,-4*w,-4,0]);
    stroke(g,1,-1,-8,-10*w,-3*w,1.4,gold,light);
    oval(g,2,-1,1.5,1.4,ink);g.restore();
  }
};
function cuffs(g,p){
  for(var s=-1;s<=1;s+=2)stroke(g,p.x+4*s,p.y+3,p.x+s*(11+6*p.pulse),p.y-3,s*7,2.2,jade,gold);
}
M.solo.bitna={draw:T.flock,scene:cuffs,span:.94,delay:.12,floor:0};
D.SKFX.w_bitna_x.motion='한 집씩 불이 켜지고 종소리에 제비가 날아오른다';
})(DS);
