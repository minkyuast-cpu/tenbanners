// 성돌. 문고리와 방패에 같은 황동 장식을 달고, 실제 타격이 올 때마다 하나씩 맞물린다.
(function(D){
'use strict';
var T=D.gatewatch={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin,ink='#161933',deep='#22385b',blue='#427aa1',sky='#8dd9e9';
var bronze='#994c28',gold='#ffbe4d',warm='#fff1b4',chili='#d83c28',stone='#b3a48a';
var stamp=P.stamps(true);
// 마지막 발을 디딜 때 실제로 걸린 보호막만 잇는다. 뒤이어 깨지거나 바뀐 막에 옛 방패를 덧대지 않는다.
function read(c,events,i){
  if(!events[i].last)return;
  var a=c.watch,e,w;
  for(i++;i<events.length&&!M.beatBoundary(events[i].t);i++){
    e=events[i];w=c.V.vu[e.id];
    if(e.t!=='buff'||e.s!=='shd'||!w||w.u.side!==c.u.side||!M.lastBuff(events,i))continue;
    a.wards.push(e.id);a.shields.push(w.u.buffs.shd);
  }
}
T.start=function(c,big){
  var b=c.S.beats,v=c.V,end=b[b.length-1];
  c.dim(.51).castPose(gold).sfx('ready');
  var a=M.bindCast(c,'watch',read,{big:big,n:0,fin:false,cancel:false,marks:[],mark:v.gclk,end:end,first:b[0],
    x:c.ux,y:c.uy,hits:[],wards:[],shields:[],sim:v.sim});
  var py=a.y*16+8-((v.cam&&v.cam.y)||0);
  a.low=py<52;
  a.height=a.low?1.21:Math.min(1.48,(py-14)/40);
  M.windup(c,'sink',b[0],3);
  c.fx('gatewatch',{x:a.x,y:a.y,dur:end+.61,a:a});
};
T.tap=function(c,last){
  var a=c.watch,v=c.V;
  a.n++;a.fin=last;a.mark=v.gclk;a.marks.push(a.mark);a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  if(!last){
    c.sfx(a.big?'shield':'slam');
    if(!a.big&&!c.calm)c.shake(.14).stop(.03);
    return;
  }
  c.boom('slam').light(c.ux,c.uy,27,warm,.48,.24);
  if(!c.calm)c.shake(a.big?.3:.22).stop(.055);
};
T.cancel=function(c){
  if(c.watch)c.watch.cancel=true;
  M.cancelCast(c);
};
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function seal(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,ink,[-1,0,0,-1.28,1,0,0,1.28]);
  poly(g,gold,[-.84,0,0,-1.08,.84,0,0,1.08]);
  poly(g,warm,[-.84,0,0,-1.08,0,0]);
  poly(g,bronze,[0,0,.84,0,0,1.08]);
  poly(g,deep,[-.4,0,0,-.52,.4,0,0,.52]);g.restore();
}
// 문의 높이는 그대로 두고 돌쩌귀를 축으로 옆면과 앞면의 비율을 바꾼다.
function door(g,s,q,age,small){
  var open=1-q,edge=4*open;
  g.save();g.scale(s,1);g.translate(33,0);
  poly(g,ink,[0,0,4,-2,4,-34,0,-32]);
  box(g,deep,-4,-36,7,37);box(g,stone,-3,-35,3,35);box(g,warm,-4,-36,8,2);
  box(g,ink,-5,-3,10,5);box(g,blue,-4,-2,8,2);
  // 열린 문짝은 성벽 바깥에 비스듬히 서 있다가 안으로 크게 휘돈다.
  var recoil=small||age<0?0:1.8*sin(pi*sat(age/.13));
  var face=.45-1.45*q;
  if(edge)box(g,deep,33*face-edge*.5,open*6-32,edge,32);
  g.transform(face,open*.19,0,1,recoil,0);
  box(g,ink,0,-32,33,32);box(g,'#605764',1,-31,31,30);
  for(var i=0;i<5;i++){
    var y=-30+i*6,w=i%2?10:19;
    box(g,stone,2,y,w,5);box(g,'#8a8593',w+3,y,28-w,5);
    box(g,'#e6cf9d',2,y,w,1);
    if(!small)box(g,'#d4bf9b',w+3,y,28-w,1);
  }
  box(g,ink,30,-32,3,32);box(g,gold,30,-31,1,30);
  for(i=0;i<2;i++){
    y=i?-11:-27;
    poly(g,ink,[0,y,24,y,29,y+3,24,y+6,0,y+6]);
    box(g,blue,0,y+1,24,1);box(g,deep,0,y+2,24,3);
    for(var j=3;j<27;j+=7)box(g,gold,j-1,y+2,2,2);
  }
  seal(g,22,-20,4.8);
  var swing=small||age<0?0:sin(34*age)*Math.max(0,1-age*4);
  place(g,22,-20,swing*.76,1);
  oval(g,0,4,4.7,5,ink);oval(g,0,4,3.8,4.1,gold);oval(g,0,4,2.5,2.7,deep);
  box(g,warm,-2,6,4,1);g.restore();
  // 작은 쪽문 뒤에서 고양이가 눈을 뜬다.
  if(s===1){
    oval(g,9,-5,5,5,ink);box(g,ink,4,-5,10,5);
    if(age>=0){box(g,gold,6,-7,1.8,2);box(g,gold,10,-7,1.8,2);}
  }
  g.restore();
}
function gate(g,a,t,d,calm,small){
  g.save();g.translate(0,a.low?54:-8);g.scale(1.4,a.height);
  box(g,ink,-37,-35,74,4);box(g,stone,-36,-34,72,2);
  for(var j=-3;j<=3;j++){
    box(g,ink,j*10-3,-39,6,5);box(g,stone,j*10-2,-38,4,4);
    box(g,warm,j*10-2,-38,4,1);
  }
  for(var i=0;i<2;i++){
    var s=i?-1:1,age=a.n>i?t-(a.marks[i]-a.at):-1;
    var q=age>=0?1:calm?0:.93*Math.pow(sat(1+(t-(i?a.end:a.first))/.27),2);
    door(g,s,q,age,small);
    if(age>=0&&age<.24){
      B.spark(g,0,-23+i*9,8,warm,1-age/.24);
      // 문지방이 울리며 닫힌 쪽 돌 틈에서 먼지가 옆으로 터진다.
      if(!small){
        var u=out(age/.24);
        g.save();g.scale(s,1);g.globalAlpha*=1-ramp(age/.24);
        poly(g,stone,[28,1,38,-5,39,-2,41+13*u,-6*u,46,0,53+10*u,2,34,3]);
        stroke(g,25,0,52+6*u,-4*u,4,3,bronze,warm);
        g.restore();
      }
    }
  }
  if(a.fin){
    var x=calm?0:19*(1-out(d*8));
    if(!small)box(g,warm,-1,-31,2,30*(1-out(d*4)));
    box(g,ink,-18+x,-13,36,5);box(g,gold,-17+x,-12,34,3);box(g,warm,-16+x,-12,32,1);
    seal(g,x,-11,5);
  }
  g.restore();
}
function shield(g,k){stamp(g,k?'guard':'ward',-13,-12,26,25,plate,k);}
function plate(g,k){
  poly(g,ink,[-12,-7,0,-11,12,-7,11,4,6,9,0,12,-6,9,-11,4]);
  poly(g,gold,[-11,-6,0,-10,11,-6,10,4,0,11,-10,4]);
  poly(g,deep,[-9,-5,0,-8,9,-5,8,3,0,9,-8,3]);
  poly(g,blue,[-9,-5,0,-8,0,9,-8,3]);
  poly(g,sky,[-9,-5,0,-8,-6,-4,-8,3]);
  if(k)seal(g,0,0,5);
}
// 어깨 아래의 돌이 양옆으로 이어진다. 다 함께 발을 구르면 앞쪽 성벽의 이가 중앙에서 맞물린다.
function fort(g,x,y,h,w){
  if(h<.1)return;
  g.save();g.translate(x,y);g.scale(w/20,h/20);
  stamp(g,'fort',-11,-25,22,26,brick);g.restore();
}
function brick(g){
  box(g,ink,-11,-21,22,22);box(g,stone,-10,-20,20,20);
  box(g,'#7a7886',4,-20,6,20);
  for(var k=0;k<3;k++){
    var b=-18+k*6;
    box(g,deep,-10,b,20,1);box(g,'#f4dfb1',-10,b+1,14,1);
    box(g,deep,k%2?-5:1,b,1,6);
    var x0=k*8-10;
    box(g,ink,x0-1,-25,6,5);box(g,stone,x0,-24,4,5);box(g,warm,x0,-24,4,1);
  }
  box(g,ink,-2,-16,4,7);box(g,gold,-1,-15,1,5);
}
function rampart(g,a,t,d,calm){
  for(var i=0;i<5&&i<a.n;i++){
    var j=Math.ceil(i/2)*(i%2?1:-1),u=calm?1:out((t-a.marks[i]+a.at)*6);
    fort(g,j*24,(a.low?48:-17)+5*j*j,23*u,24);
  }
  for(var s=-1;s<=1;s+=2){
    if(a.n<(s>0?4:5))continue;
    var age=t-a.marks[s>0?3:4]+a.at;
    for(i=0;i<3;i++){
      var rise=calm?1:out((age-.08*i)*6);
      fort(g,s*(56-i*3),(a.low?53:2)+i*10+12*rise,(i===2?26:15)*rise,18);
    }
    if(!a.fin)continue;
    for(i=0;i<2;i++){
      var q=calm?1:out((d-.036*i)*7);
      fort(g,s*(31-20*i+(1-q)*9),(a.low?75:40)+4*i,16*q,21);
    }
  }
}
function portrait(g,index){
  var small=index>=5,i=index%5;
  var hair=['#302032','#d8d0c9','#883d27','#382634','#543024'][i];
  var c=i%2?blue:chili;
  if(i===2||i===3)oval(g,-3,-24,3,3,hair);
  oval(g,0,-19,6,6,ink);oval(g,0,-19,5.2,5.2,hair);
  poly(g,'#ffd3a4',[-4,-20,2,-21,4,-19,4,-15,0,-13,-4,-15]);
  box(g,ink,-3,-19,1.5,2);box(g,ink,1.5,-19,1.5,2);
  if(i!==1){
    box(g,c,-5,-22,10,2);
    if(!small)poly(g,c,[-4,-21,-10,-24,-8,-21,-13,-19,-5,-20]);
  }
}
// 가운데 한 명, 양쪽에 두 명씩. 각자의 발을 디딘 시각을 기록해 연속 타격도 앞사람의 동작을 덮지 않는다.
function wall(g,a,t,d,calm,small){
  rampart(g,a,t,d,calm);
  var lift=calm||a.fin?0:sin(pi*sat((t-a.end+.36)/.36));
  for(var i=0;i<5;i++){
    var side=i%2?1:-1,j=Math.ceil(i/2)*side,age=i<a.n?t-(a.marks[i]-a.at):-1;
    var y=(a.low?47:-19)+4*j*j;
    var x=j*24;
    if(age<0){
      if(!small){
        stroke(g,x-8,y,x+8,y,2,2,bronze,gold);
        var draw=out((t-i*.055)*4);
        if(draw){
          place(g,x,y-7*draw,0,draw*.72);
          g.globalAlpha*=.38;
          poly(g,deep,[-11,-5,0,-10,11,-5,9,5,0,11,-9,5]);
          stroke(g,-11,-5,0,-10,0,2,bronze,gold);stroke(g,0,-10,11,-5,0,2,bronze,gold);
          g.restore();
        }
      }
      continue;
    }
    var hit=calm?0:1-sat(age/.2),move=hit*hit,fling=a.fin&&!calm?sin(pi*sat(d*4)):0;
    place(g,x+side*move*5,y-8*lift,0,1.12);
    oval(g,0,0,10,2,ink);
    box(g,ink,-6,-6,4,6);box(g,ink,2,-6,4,6);
    g.translate(0,2*hit+2*fling);
    box(g,deep,-5,-18,10,14);box(g,blue,-11,-13,22,3);
    g.translate(0,-3+lift*2);
    stamp(g,(small?'head':'band')+i,-14,-29,22,17,portrait,small?i+5:i);
    g.translate(0,3-lift*2);
    place(g,0,-8-3*lift,side*move*.6-j*.08,.89+.08*fling);
    shield(g,true);g.restore();
    if(!small){
      box(g,warm,-10,-10,2,3);box(g,warm,8,-10,2,3);
    }
    if(hit)B.spark(g,side*8,-10,8,warm,hit);
    g.restore();
  }
}
D.skfx.kind('gatewatch',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a,t=v.gclk-a.at,d=v.gclk-a.mark,small=v.lite||v.lowFx||v.calmN||v.fxK<1;
  if(a.cancel||v.sim.result)return;
  g.save();
  try{
    g.translate(x,y);
    var u=out(d/.38),i;
    g.save();
    g.globalAlpha*=out(t*8)*(a.fin?1-ramp((d-.19)/.31):1);
    if(a.big)wall(g,a,t,d,v.calmN,small);
    else gate(g,a,t,d,v.calmN,small);
    g.restore();
    if(a.n&&d<.32){
      var r=13+(v.calmN?15:u*21);
      g.save();g.globalAlpha*=.84*(1-ramp(d/.32));
      g.beginPath();g.moveTo(-r,0);g.lineTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.closePath();
      g.lineWidth=a.fin?3:1.6;g.strokeStyle=gold;g.stroke();
      if(a.fin&&!small){
        for(i=0;i<8;i++){
          place(g,0,0,i*pi/4,1);
          poly(g,warm,[r-10,0,r,-2,r+7,0,r,2]);g.restore();
        }
      }
      g.restore();
      for(i=0;i<a.hits.length;i++){
        var h=a.hits[i];
        B.spark(g,h[0]+5,h[1]+4,a.fin?11:6,warm,1-ramp(d/.24));
      }
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.34)/.23);
    for(i=0;i<a.wards.length;i++){
      var z=v.vu[a.wards[i]];
      if(!z||z.u.dead||z.gone||z.u.veil||!a.shields[i]||z.u.buffs.shd!==a.shields[i])continue;
      var dx=(z.x-a.x)*16,dy=(z.y-a.y)*16+4;
      if(!small)stroke(g,0,2,dx*u,dy*u,6*(1-u),1.8,bronze,warm);
      place(g,dx,dy,0,v.calmN?.62:.4+.35*out(d/.13));
      shield(g,false);g.restore();
    }
  }finally{g.restore();}
}});
// 마지막 발구름이 끝난 자리에서 양 끝의 작은 깃발만 펼친다.
T.flags=function(g,p,t){
  var a=p.watch;
  if(!a||a.sim.result||a.cancel)return;
  var x=a.x*16+8,y=a.y*16+8+(a.low?48:8);
  for(var s=-1;s<=1;s+=2){
    place(g,x+s*49,y+5,0,out(t*6));
    g.scale(s,1);
    var w=sin(t*14);
    box(g,ink,-1,-26,2,24);box(g,gold,-1,-25,1,23);
    poly(g,ink,[0,-24,15,-24+w*2,11,-18,16,-12+w*3,0,-12]);
    poly(g,chili,[0,-23,13,-23+w*2,9,-18,14,-13+w*3,0,-13]);
    seal(g,5,-18,3);B.spark(g,0,-26,4,warm,1-t);g.restore();
  }
};
M.solo.seongdol.floor=0;
M.solo.seongdol.scene=function(g,p){
  if(!p.watch||p.watch.sim.result)return;
  for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y+5,p.x+s*(12+6*p.pulse),p.y-2,5,2,bronze,warm);
};
})(DS);
