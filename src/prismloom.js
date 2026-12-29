// 같은 빛을 세 고리에 통과시킨다. 각성하면 앞 고리의 네 날개가 따로 돌아 네 칸을 비춘다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#17132f',night='#332453',wine='#631566',violet='#752dd8',iris='#aa63ff',lavender='#e2b8ff',
    pearl='#fff4ff',white='#fffffb',rose='#ea397e',pink='#ff95ca',ice='#9bedff',
    bronze='#9e4c3e',gold='#ffa930',sun='#fff89b';
function read(c,ev,i){
  var a=c.prismloom,b=M.readVolley(c,ev,i,weight,clasp);
  if(!b||!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  if(a.end){
    c.boom(a.big?'starFall':'zap').shake(a.big?.33:.22).stop(a.big?.057:.031);
    if(!c.calm)c.light(c.cx,c.cy,50,iris,.57,.39);
  }else if(b.main){
    c.sfx('zap').shake(.08);
    M.windup(c,'back',a.big?.13:.085,a.big?3.6:2.5);
  }else if(a.big&&a.taps.length%a.pieces===1)c.sfx('runeTick');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('fern',big),{own:1,tier:big?5:4,guest:'fern',cancel:M.cancelCast,
    motion:big?'네 갈래로 펼친 수정 날개로 빛을 스물네 번 쏘기':'보랏빛 고리 셋으로 아홉 번 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(iris).sfx('zap');
      if(!c.calm)c.light(c.ux,c.uy-1,big?38:28,iris,.55,c.S.beats[0]);
      var a=M.bindVolley(c,'prismloom',big,read);
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      a.angle=Math.atan2(c.dy,c.dx*a.s);a.y-=6;
      M.windup(c,'back',c.S.beats[0],big?5:3);
      c.fx('prismLoom',{a:a,L:0,dur:c.e.dur+.86});
      c.fx('prismLoom',{a:a,dur:c.e.dur+.86});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,k,c){
  place(g,x,y,r,k);
  poly(g,c,[-11,0,-3,-2,0,-12,2,-3,11,0,3,2,0,12,-2,3]);
  poly(g,white,[-7,0,-1,-1,0,-8,1,-1,7,0,1,1,0,8,-1,1]);
  g.restore();
}
// 각도마다 빛깔이 다른 여섯 면의 수정. 포구, 발목의 추, 어깨의 브로치에서 같은 면이 보인다.
function jewel(g,hot){
  poly(g,ink,[-5,-2,0,-9,5,-2,5,2,0,9,-5,2]);
  poly(g,hot?rose:violet,[0,-7,4,-1,4,2,0,7,-4,2,-4,-1]);
  poly(g,hot?pink:iris,[0,-7,4,-1,0,5,-4,-1]);
  poly(g,hot?sun:ice,[0,-7,0,3,-4,-1]);
  poly(g,white,[-3,-2,0,-7,-1,-2]);
}
function walk(v,w,step){
  return v.calmN||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1);
}
function force(v,h){return !v.calmN&&h?sin(pi*sat(h.t)):0;}
// 느려진 발에는 짧은 사슬로 추를 잇는다. 앞으로 치고 나가는 순간에 뒤로 끌린다.
function weight(g,a,w,v,front,name,pose,step){
  var bend=walk(v,w,step),jab=force(v,w.lunge),hit=force(v,w.hit),q=sat(w.u.st.slow.t);
  place(g,-1+1.4*bend,-.85+.55*hit,.15*bend,.65+.14*q);
  poly(g,ink,[-6,-3,0,-1,5,-3,5,0,1,2,-6,1]);
  poly(g,iris,[-5,-2,0,0,4,-2,4,0,0,1,-5,0]);
  box(g,ice,-4,-1,2,1);
  var x=-7+2*bend-3*jab,y=1.7*bend-2*hit;
  stroke(g,-3,-1,x,y,2*jab,2.6,night,lavender);
  place(g,x,y,.65-.46*bend+.6*jab+.4*hit,.43+.09*q);
  jewel(g,false);g.restore();g.restore();
}
// 8초 표식은 둔화와 따로 풀린다. 칠 때는 뒷날개를 젖히고 맞으면 황금빛 가운데가 드러난다.
function clasp(g,a,w,v,front,name,pose,step){
  var bend=walk(v,w,step),jab=force(v,w.lunge),hit=force(v,w.hit),q=sat(w.u.st.mark.t);
  place(g,4.7+1.4*jab-hit,-3.85-.65*bend,.23*bend+.41*jab-.25*hit,.36+.11*q);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.34+.58*hit-.22*jab),1);g.scale(1,s);
    poly(g,ink,[-2,2,3,-3,9,-3,7,1,9,2,4,3]);
    poly(g,gold,[1,0,4,-2,7,-2,5,0,7,1,3,1]);g.restore();
  }
  jewel(g,true);if(hit)star(g,0,0,.42,.65*hit,sun);
  g.restore();
}
function visible(v,id){var w=v.vu[id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);}
// 고리의 앞뒷면을 나눠 포신이 안쪽을 지난다. 넷으로 쪼갠 금테 끝에 수정을 물린다.
function hoop(g,x,r,k,spin,big,small,front){
  place(g,x,0,-.095,1);
  var wide=4.4+k*1.1;
  for(var i=0;i<4;i++){
    var b=spin+i*pi*.5+.07,e=b+pi*.5-.14,m=(b+e)*.5;
    if((cos(m)>0)!==front)continue;
    g.beginPath();
    g.ellipse(0,0,wide,r,0,b,e);
    g.ellipse(0,0,wide-1.8,r-2.8,0,e,b,true);
    g.closePath();g.fillStyle=front?iris:violet;g.fill();
    g.beginPath();g.ellipse(0,0,wide,r,0,b,e);
    g.lineWidth=1;g.strokeStyle=front?white:lavender;g.stroke();
    if(small&&i%2)continue;
    place(g,wide*cos(b),r*sin(b),Math.atan2(sin(b),cos(b)*2),.25+.17*k);
    jewel(g,big);g.restore();
  }
  g.restore();
}
// 두 개의 축에서 한 쌍씩 펴지는 날개. 발사할 때 밑마디를 먼저 뒤로 젖힌다.
function wing(g,j,open,k,small){
  var top=j<2?-1:1,far=j%2;
  place(g,9+far*5-3*k,top*(8+5*open+3*far),0,1.06);g.scale(-1,top);
  g.rotate((1-open)*1.49-.26*k+(far?.86:.19));
  poly(g,ink,[-3,-2,6,-4,11,-2,9,2,4,4,-3,3]);
  poly(g,bronze,[-2,-1,6,-3,9,-2,8,1,3,3,-2,2]);
  poly(g,gold,[-2,-1,6,-3,9,-2,4,0,-2,1]);
  place(g,7,-1,.16+.55*k+(1-open)*.74,far?.88:1);
  poly(g,ink,[-4,0,5,-6,15,-6,12,-3,23,-1,12,5,14,7,4,5]);
  poly(g,wine,[-2,0,5,-5,13,-5,10,-2,20,-1,10,4,12,6,5,4]);
  poly(g,rose,[0,-1,9,-4,6,-1,19,-1,8,4,3,3]);
  poly(g,pink,[0,-1,6,-5,12,-5,6,-1,18,-1,5,2]);
  poly(g,pearl,[0,-1,7,-5,12,-5,6,-2,19,-1,4,0]);
  if(!small){
    poly(g,sun,[1,1,17,0,6,2]);
    box(g,white,9,-5,2,2);box(g,gold,5,3,2,1);
  }
  g.restore();
  place(g,2,0,pi*.4,.61);jewel(g,true);g.restore();g.restore();
}
function launcher(g,a,t,n,q,close,small,still,front,flare){
  var big=a.big,open=still?1:out(t/(big?.19:.086))*(1-close);
  var kick=still?0:q,turn=still?0:t*4.7+n*.23,active=still?1:Math.floor(Math.max(0,n-1)/a.pieces)%3;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);g.rotate(a.angle);
  // 마지막 한 발이 고리를 벌리면 포구 양옆으로 닫혀 있던 깃 모양의 빛이 휜다.
  if(front&&flare&&!small)for(var side=-1;side<=1;side+=2){
    place(g,12,side*(13+6*flare),0,1);g.scale(1,side);
    stroke(g,1,0,-11-22*flare,4+11*flare,-13,8*flare,big?rose:violet,pearl);
    stroke(g,1,0,-9-14*flare,5+15*flare,-5,5*flare,big?gold:iris,big?sun:ice);
    star(g,-11-22*flare,4+11*flare,.3,.49*flare,big?pink:ice);
    g.restore();
  }
  if(big&&front)for(var j=0;j<4;j++)wing(g,j,open,kick*(j%2?1:.51),small);
  for(var i=0;i<3;i++){
    var k=i===active?kick:0;
    hoop(g,10+i*5.6*open-k*2,6+(7+3.5*i)*open+3*k+(6+1.5*i)*flare,k,turn*(i%2?-1:1),big,small,front);
  }
  if(!front){
    place(g,8-3*kick,0,0,1);
    poly(g,ink,[-3,-3,5,-6,10,-4,18,-2,19,2,10,4,5,6,-3,3]);
    poly(g,violet,[-2,-2,5,-5,10,-3,18,-1,18,1,10,3,5,5,-2,2]);
    poly(g,iris,[0,-2,5,-5,10,-3,18,0,2,1]);
    poly(g,white,[0,-1,6,-2,20,0,6,1]);
    box(g,gold,1,-3,2,6);box(g,sun,1,-3,2,2);
    g.restore();
  }else{
    place(g,13-2*kick,0,pi*.5,.59+.33*kick);jewel(g,big);g.restore();
    if(kick)star(g,19,0,turn,.87*kick,big?pink:ice);
  }
  g.restore();
}
// 네 줄기 끝의 빛은 이번 박자에 실제 맞은 곳에서만 터진다.
function ray(g,a,h,n,q,last,small,d){
  var x=a.x+a.s*13*cos(a.angle),y=a.y+13*sin(a.angle)+(h.j-1.5)*2.7;
  var dx=h.x-x,dy=h.y-y;
  // 끝 빛은 실제 밀려난 거리에서 멈춘다. 제자리를 지킨 적은 넘지 않는다.
  if(last)for(var i=0;i<a.end.push.length;i++){
    var step=a.end.push[i];if(step.id!==h.id)continue;
    var slide=out(d/.22);dx+=step.dx*slide;dy+=step.dy*slide;break;
  }
  var len=Math.sqrt(dx*dx+dy*dy),w=(last?(a.big?8:6):3.25)*q;
  if(len<1)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  if(!small){
    if(last&&a.big){
      var rise=out(d/.16);
      stroke(g,-8,3*w,len,0,-19*rise,7*q,violet,white);
      stroke(g,-6,-3*w,len,0,19*rise,6*q,rose,sun);
    }
    g.save();g.globalAlpha*=.32;stroke(g,-5,0,len+8,0,0,6*w,iris,lavender);g.restore();
  }
  poly(g,a.big?rose:violet,[0,-w,len*.73,-w*1.17,len+5,0,len*.82,w,0,w]);
  poly(g,lavender,[0,-w*.7,len,-w,len,0,0,w*.88]);
  poly(g,white,[-2,0,len*.68,-w*.7,len+3,0,len*.73,w*.58]);
  if(!small){
    var s=(n+h.j)%2?1:-1;
    stroke(g,-4,s*w,len,s*w,7*s*q,1.8*q,a.big?pink:ice,white);
  }
  g.restore();
}
X.kind('prismLoom',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],still=v.calmN,small=M.compactCast(v),last=!!a.end;
  var t=still?.22:v.gclk-a.at,d=b?(still?.048:v.gclk-b.at):0;
  if(last&&(d>.62||!b.hits.length&&!b.blocks.length&&!b.push.length&&!a.marks.length))return;
  var fade=last?ramp((d-.12)/.49):0,q=b?1-ramp(d/(last?(a.big?.46:.36):.122)):0,i,h;
  var flare=last&&!still&&b.hits.length?(.42+.58*out(d/.11))*(1-ramp((d-.14)/.34)):0;
  g.save();g.globalAlpha*=1-fade;
  if(!p.L)launcher(g,a,t,n,q,fade,small,still,false,flare);
  if(b){
    if(!p.L){
      for(i=0;i<b.push.length;i++){
        h=b.push[i];if(!visible(v,h.id))continue;
        var z=out(d/.22);
        stroke(g,h.x,h.y,h.x+h.dx*z,h.y+h.dy*z,-8,9*(1-fade),violet,ice);
      }
      for(i=0;i<b.blocks.length;i++){
        h=b.blocks[i];if(visible(v,h.id))stroke(g,h.x,h.y-9,h.x,h.y+9,12*a.s,5*q,iris,pearl);
      }
    }
    if(q)for(i=0;i<b.hits.length;i++){
      h=b.hits[i];if(!visible(v,h.id))continue;
      if(!p.L)ray(g,a,h,still?0:n,q,last,small,d);
      else{
        star(g,h.x,h.y+2,still?.42:pi*(h.j*.13+d*1.5+n*.07),q*(last?1.15:.66),a.big?pink:ice);
        if(!small&&last)star(g,h.x+a.s*(8+8*(1-q)),h.y-4-9*(1-q),.35,.52*q,sun);
      }
    }
  }
  if(p.L)launcher(g,a,t,n,q,fade,small,still,true,flare);
  g.restore();
}});
// 네 날개에 남은 열이 새고, 마지막 섬광 뒤에는 적에게 실제 붙은 표식 수만큼 수정이 날아간다.
M.solo.fern={floor:0,delay:.1,span:.73,
  scene:function(g,p){
    var a=p.prismloom,w=a&&a.source;if(!w||a.end||a.cut||w.u.dead||w.u.veil||w.gone)return;
    for(var i=0;i<4;i++){
      var f=(p.h*2.7+i*.25)%1,k=sin(pi*f);
      g.save();g.globalAlpha*=k*.5;
      oval(g,a.x-a.s*(4+5*f+2*sin(f*9)),a.y-8-f*29,k*5,k*3,pearl);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.prismloom;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a||!visible(v,h.id))continue;
      var q=ramp(t*1.23-.07*h.j),k=sin(pi*q),s=w.u.face<0?-1:1;
      var x0=a.x+a.s*(12+h.j*3),y0=a.y+(h.j<2?-13:13);
      var x=x0+(w.x*16+8+4*s-x0)*q,y=y0+(w.y*16+8-y0)*q+(h.j<2?-16:14)*k;
      stroke(g,x-14*a.s*k,y+(h.j<2?-4:4)*k,x,y,0,5*k,rose,sun);
      place(g,x,y,pi*1.5*(1-q),.64+.27*k);jewel(g,true);g.restore();
    }
  }
};
})(DS);
