// 빛나. 첫 종은 세 번 두드린 자리에 남는다. 큰 종은 주먹과 안쪽의 추가 한 번씩 울린다.
(function(D){
'use strict';
var T=D.dawnbell={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,stamp=P.stamps(true);
var ink='#1d1834',wine='#702d28',copper='#bf5627',gold='#ffbd46',light='#fff5b7',white='#fffef2';
var sea='#123f52',jade='#138b88',mint='#7affdc',red='#f54237';

T.start=function(c,big){
  var b=c.S.beats,v=c.V,first=b[0]/c.S.tempo.pieces[0];
  var a=c.bell={big:big,x:c.ux,y:c.uy,s:c.s,at:v.gclk,end:b[b.length-1],first:first,beats:b,
    n:0,punch:0,marks:[],allies:[],cancel:false,fin:false};
  // 도감에서는 위가 짧다. 종고리와 땅 사이 여백을 남기고, 맨 윗줄에서는 발 아래로 내린다.
  var room=a.y*16+8-((v.cam&&v.cam.y)||0);
  a.below=room<46;
  a.scale=Math.min((big?1.18:1.02)*(v.skillPreview?1:1.18),a.below?.86:(room-11)/48);
  a.top=a.below?17:-Math.min(room-7,44*a.scale+(v.skillPreview?27:36));
  c.dim(.4).castPose(gold).sfx('ready');
  if(!c.calm)c.pose('back',first,2,c.s,0);
  if(c.v){a.pose=c.v.skp;a.cast=c.v.cast;}
  c.fx('dawnbell',{x:a.x,y:a.y,a:a,dur:a.end+(big?1.06:.67)});
};
T.tap=function(c,last,pulse){
  var a=c.bell,v=c.V,echo=a.big&&!pulse;
  if(!echo)a.punch++;
  var h={at:v.gclk,echo:echo,s:a.punch%2?-a.s:a.s,hits:[],last:last,heavy:a.punch===a.beats.length};
  // 되울림이 시작된 자리를 고정해 다음 주먹이 종을 반대로 밀어도 앞 파문은 끌려가지 않는다.
  h.angle=tilt(a,v.gclk);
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
// 두 주먹 사이가 반 주기다. 가장 멀리 밀렸을 때 안쪽 추가 닿고 반대 주먹을 향해 돌아온다.
function tilt(a,now){
  var turn=0;
  for(var i=a.n-1;i>=0;i--){
    var m=a.marks[i],dt=now-m.at;
    if(dt>.88)break;
    if(!m.echo)turn+=m.s*(m.heavy?.69:.48)*sin(pi*dt/(a.big?2*a.first:a.first))*Math.exp(-3.7*dt);
  }
  return Math.min(.61,Math.max(-.61,turn));
}
// 넓게 벌어진 끝과 둥근 어깨. 여러 번 기울여도 같은 무늬를 쓰도록 한 번만 그린다.
function bronze(g,big){
  loop(g,0,1,5,4,ink,4);loop(g,0,1,5,4,gold,2);
  g.beginPath();g.moveTo(-26,39);g.bezierCurveTo(-12,30,-25,4,0,4);
  g.bezierCurveTo(25,4,12,30,26,39);g.closePath();
  g.fillStyle=big?sea:wine;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.lineJoin='round';g.stroke();
  poly(g,big?jade:copper,[-6,5,5,5,10,12,11,30,15,36,-16,36,-13,13]);
  poly(g,big?'#39ccae':'#f8912b',[-6,5,-1,5,-4,13,-5,33,-14,35,-12,14]);
  poly(g,big?mint:gold,[-6,6,-3,6,-7,15,-10,32,-13,34,-11,14]);
  poly(g,gold,[-14,11,14,11,15,14,-15,14]);
  rect(g,light,-12,11,14,1.1);rect(g,ink,-15,14,30,1.1);
  var n=big?4:3,i;
  for(i=0;i<n;i++){
    var x=(i-(n-1)/2)*6.5;
    oval(g,x,18,2.2,2.1,ink);oval(g,x,18,1.45,1.4,big?jade:copper);
  }
  for(i=0;i<8;i++){
    place(g,0,27,i*pi/4,1);poly(g,gold,[0,-9,-2,-6,0,-4,2,-6]);g.restore();
  }
  oval(g,0,27,6.3,6.3,ink);oval(g,0,27,5,5,gold);oval(g,0,27,3.8,3.8,big?mint:copper);
  if(big)poly(g,gold,[-18,30,-13,26,-8,31,0,27,8,31,13,26,18,30,19,33,13,30,8,34,0,30,-8,34,-13,30,-19,33]);
  poly(g,ink,[-21,32,0,34,21,32,27,38,0,42,-27,38]);
  poly(g,gold,[-20,33,0,35,20,33,25,38,-25,38]);
  oval(g,0,39.5,27.3,4.9,ink);oval(g,0,39.5,26,3.7,gold);oval(g,0,40,24,2.9,ink);
  oval(g,0,41,21,1.4,wine);
}
function bell(g,a,swing,clapper,heat){
  place(g,0,0,swing,1);
  stamp(g,a.big?'jade':'bronze',-28,-6,56,52,bronze,a.big);
  for(var i=0;i<a.punch;i++)oval(g,(i-(a.big?1.5:1))*6.5,18,1.5,1.4,light);
  if(heat){
    B.spark(g,0,27,5+heat*5,white,heat);
    oval(g,0,41,21,1.4,light);
  }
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
  stamp(g,big?'green':'amber',-27,-11,30,22,knuckles,big);
}
function knuckles(g,big){
  var w=big?mint:gold;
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
  var x=s*19*cos(swing)-26*sin(swing),y=26*cos(swing)+s*19*sin(swing);
  var reach=calm?0:pull*(last?26:20);
  place(g,x+reach*s,y+reach*sin(ang)*s,ang,last?1.37:1.1);
  g.scale(-s,1);
  g.globalAlpha*=hit?1-ramp(d/life):out(u*3);
  fist(g,pull,hit&&!calm?sin(pi*d/life):0,a.big,lite);
  if(hit&&!calm)B.spark(g,0,0,last?19:13,white,1-d/.14);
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
  stamp(g,s>0?'east':'west',-15,-22,30,13,roof,s);
  g.restore();
}
function roof(g,s){
  poly(g,ink,[-14,-14,-9,-14,-3,-21,3,-21,9,-14,14,-14,11,-10,-11,-10]);
  poly(g,s>0?'#b84032':'#385784',[-12,-14,-7,-14,-3,-20,3,-20,7,-14,12,-14,10,-12,-10,-12]);
  stroke(g,-14,-14,14,-14,4,2,gold,light);
  rect(g,light,-4,-21,8,1);
}
function rays(g){
  oval(g,0,-4,43,26,'#ff78404a');
  oval(g,0,-4,34,21,'#ff784065');
  for(var i=0;i<11;i++){
    place(g,0,0,-pi*i/10,1);
    poly(g,'#ffb14f75',[8,-2,38,0,8,2]);g.restore();
  }
}
function morning(g,a,d,calm,lite){
  var up=a.fin?(calm?1:out(d*2.2)):0;
  var y=22-a.n*1.5-4*up;
  g.save();
  g.globalAlpha*=1-ramp((d-.57)/.38);
  if(!lite){
    place(g,0,25,0,.85+.23*up);
    stamp(g,'rays',-44,-39,88,63,rays);g.restore();
  }
  oval(g,0,y,14,14,'#fd7241');oval(g,0,y,11,11,gold);oval(g,0,y,8,8,light);
  poly(g,sea,[-62,26,-47,16,-35,19,-19,11,-8,17,1,15,14,20,31,9,52,13,62,26]);
  stroke(g,-65,26,65,26,3,4,copper,gold);
  for(var j=3;j>=0;j--)house(g,a,j,d,calm,lite);
  g.restore();
}
// 종 입구의 가는 타원이 땅을 감싸며 넓어진다. 앞쪽은 두껍게, 뒤쪽은 가늘게 남긴다.
function peal(g,a,h,q,lite){
  var u=q*(2-q),c=h.echo?mint:gold,wide=h.last?(a.big?104:92):h.echo?83:74;
  var r=20+(wide-20)*u,b=4+(wide*.55-4)*u,w=(h.last?6:4)*(1-q)+1;
  var x=-40*a.scale*sin(h.angle),y=a.top+40*a.scale*cos(h.angle);
  place(g,x*(1-u),y*(1-u)+4*u,0,1);
  g.globalAlpha*=1-ramp((q-.18)/.82);
  g.beginPath();g.ellipse(0,0,r,b,0,0,pi*2);
  g.ellipse(0,-w*.4,r-w*.58,b-w*.5,0,pi*2,0,true);
  g.fillStyle=c;g.fill();
  loop(g,0,0,r,b,light,h.last?1.6:1);
  if(!lite){
    loop(g,0,0,r+1,b+1,h.echo?'#103c5280':'#6b271880',1.1);
    if(!a.big||h.last)loop(g,0,0,r*.79,b*.78,white,1.2);
  }
  g.restore();
}
// 한꺼번에 여럿이 맞을 때도 같은 불꽃을 사람마다 다시 그리지 않는다.
function chime(g,echo){
  var c=echo?mint:gold;
  B.spark(g,0,0,7,c,1);
  stroke(g,-4,5,7,-6,1,3,c,white);
}
// 8타가 한 프레임에 몰려도 앞서 울린 파문은 제 시각과 자리를 지킨다.
function waves(g,a,v,lite){
  for(var i=Math.max(0,a.n-(lite?1:3));i<a.n;i++){
    var h=a.marks[i],d=v.gclk-h.at,q=sat(d/(h.last?(a.big?.8:.65):a.big?.38:.53));
    if(q===1)continue;
    var c=h.echo?mint:gold;
    g.save();
    if(v.calmN){
      g.globalAlpha*=1-ramp(q);
      loop(g,0,4,44,30,c,1.8);
    }else{
      peal(g,a,h,q,lite);
      if(!lite&&h.last&&d>.12)peal(g,a,h,(d-.12)/(a.big?.68:.53),true);
    }
    g.globalAlpha*=1-ramp(d/.21);
    for(var j=0;d<.21&&j<h.hits.length;j++){
      var e=h.hits[j],x=e.x+h.s*6,y=e.y+3;
      if(lite)B.spark(g,x,y,h.last?10:6,c,1-q);
      else{
        place(g,x,y,0,h.last?1.4:.9);
        g.scale(h.s,1);
        stamp(g,h.echo?'echo':'tap',-8,-9,16,18,chime,h.echo);g.restore();
      }
    }
    g.restore();
  }
}
function sprout(g,big){
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,2,s*11,-8,s*6,3,jade,mint);
    B.spark(g,10*s,-10,3.6,big?gold:white,1);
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
    g.scale(1,.2+.8*q);
    stamp(g,a.big?'dawn':'dew',-14,-15,28,19,sprout,a.big);
    g.restore();
  }
}
D.skfx.kind('dawnbell',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim&&v.sim.result)return;
  var t=v.gclk-a.at,calm=v.calmN,lite=calm||v.lite||v.lowFx||v.fxK<1;
  var h=a.marks[a.n-1],age=h?v.gclk-h.at:0,d=a.fin?age:0,z=a.scale;
  var heat=h&&!calm?1-ramp(age/.15):0;
  var swing=calm?0:tilt(a,v.gclk),clapper=0;
  if(!calm&&h)clapper=a.big?-h.s*19*(h.echo?1-out(age/a.first):ramp(age/a.first)):swing*24;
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
      if(heat)oval(g,-26*sin(swing),26,27,19,a.big?'#7affdc30':'#ffbd4630');
      for(var s=-1;s<=1;s+=2){
        stroke(g,0,0,s*23,5+s*swing*9,-6*s,3,red,gold);
        stroke(g,0,0,s*17,9-s*swing*9,-3*s,2.2,jade,mint);
      }
    }
    bell(g,a,swing,clapper,heat);
    for(var i=0;i<a.beats.length;i++)strike(g,a,i,t,swing,calm,lite);
    if(h&&h.echo&&!calm){
      place(g,0,0,swing,1);
      B.spark(g,-h.s*26,42,h.last?14:9,white,heat);
      g.restore();
    }
    g.restore();
  }finally{g.restore();}
}});
// 날개 끝과 꼬리가 다른 박자로 움직이며 두 집씩 마주 보고 나는 제비.
T.flock=function(g,p,t,v){
  if(v.sim&&v.sim.result)return;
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
