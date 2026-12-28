// 두 총의 탄창이 테이프를 감는다. 빠른 걸음이 실제로 붙어 있는 동안만 부츠와 총구가 열린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp;
var ink='#181228',steel='#3d3a61',zinc='#8682ac',pink='#ff406c',wine='#8e223f',sun='#ffdc80';
var orange='#f87c27',mint='#62ffef',blue='#127aa4',milk='#fffde0';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function read(c,ev,i){
  var a=c.reels,v=c.V,e=ev[i],b={at:v.gclk,last:e.last,hits:[],sign:a.beats.length%2?1:-1};
  a.beats.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(h.t==='buff')M.wearEvent(c,ev,i,'quick',drive);
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect'&&w.u.side!==c.u.side&&e.ids.indexOf(h.id)>=0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('hf_note').shake(a.big?.33:.19).stop(a.big?.055:.032);
  else if(b.sign<0)c.sfx('hf_laser');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('quill',big),{tier:big?5:4,own:1,guest:'quill',
    motion:big?'두 바퀴를 거꾸로 돌려 테이프 한 번에 감기':'로켓 신발로 뜨며 두 총 번갈아 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(sun).pose('rise',.18,3).sfx('chant');
      var a=M.bindCast(c,'reels',read,{big:big,x:c.u.x*16+8,y:c.u.y*16+8,s:c.u.face<0?-1:1,beats:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('tapedeck',{a:a,dur:c.e.dur+.83});
    },cancel:M.cancelCast
  });
});
// 걸음을 떼면 뒤꿈치가 열리고, 한 발을 쏘면 부츠는 반동을 받친다.
function jet(g,len,c,h){
  poly(g,c,[0,-2,-len*.64,-2,-len,0,-len*.35,2,0,2]);
  poly(g,h,[0,-1,-len*.7,0,-len*.3,1,0,1]);
}
function drive(g,a,w,v,front,spn,pose,step){
  var still=v.calmN,l=!still&&w.lunge,small=M.compact(v),k=l?sin(l.t*pi):0;
  var sign=w.u.face<0?-1:1,run=w.t<1&&!w.skid,thrust=still?0:run?sin(pi*w.t):0;
  if(!front){
    var dx=(w.tx-w.fx)*sign,dy=w.ty-w.fy,ang=thrust?Math.atan2(dy,dx):-.54;
    for(var i=-1;i<=1;i+=2){
      place(g,-2+i*3,-2+thrust*i,ang,1);
      rect(g,ink,-4,-2,6,4);rect(g,steel,-3,-1,4,2);rect(g,i<0?mint:sun,-4,-1,2,2);
      jet(g,6+3*k+thrust*(a.big&&!small?16:9),i<0?blue:orange,i<0?mint:milk);
      g.restore();
    }
    return;
  }
  place(g,5-k*2,-7-k,l?Math.atan2(l.dy,l.dx*sign):.38-thrust*.62,1);
  rect(g,ink,-2,-3,10,5);rect(g,zinc,-1,-2,8,2);rect(g,a.big?pink:orange,0,0,5,1);
  if(a.big){rect(g,steel,0,2,7,2);rect(g,mint,4,2,2,1);}
  if(k>.04){
    place(g,8,0,pi,1);jet(g,(small?7:14)*k+2,pink,sun);g.restore();
    if(!small)stroke(g,6,1,7+18*k,-1,4*k,3,mint,milk);
  }
  g.restore();
}
function spool(g,x,y,r,rot){
  place(g,x,y,rot,r/6);
  oval(g,0,0,6,6,ink);oval(g,0,0,5,5,milk);oval(g,0,0,3,3,steel);
  for(var j=0;j<4;j++){rect(g,ink,2,-1,2,2);g.rotate(pi/2);}
  g.restore();
}
// 왼쪽 릴에서 오른쪽 릴로 감기는 테이프와 총신의 맞물린 레버.
function deck(g,t,k){
  poly(g,ink,[-22,-10,-19,-13,19,-13,22,-10,22,10,19,12,-19,12,-22,9]);
  rect(g,steel,-20,-10,40,18);rect(g,orange,-18,-9,36,8);rect(g,sun,-18,-7,36,2);
  rect(g,ink,-16,-4,32,9);rect(g,pink,-3,-2,6,3);
  for(var s=-1;s<=1;s+=2){
    spool(g,s*10,0,5.8,t*s);rect(g,zinc,s*18-1,5,2,2);
  }
  poly(g,ink,[-14,12,-10,6,10,6,14,12]);rect(g,zinc,-9,8,18,2);
  rect(g,mint,-8,8,16*k,2);
}
function gun(g,hot,rot,big){
  poly(g,ink,[-9,-4,-4,-6,9,-6,11,-4,18,-4,18,3,5,3,1,8,-5,8,-3,3,-9,3]);
  rect(g,steel,-7,-3,23,5);rect(g,zinc,1,-4,8,2);rect(g,hot,2,-2,13,2);
  rect(g,ink,10,-4,2,6);rect(g,milk,13,-3,4,1);rect(g,hot,-3,4,3,3);
  if(big){rect(g,ink,5,2,11,3);rect(g,mint,6,2,8,1);}
  spool(g,-4,-1,5,rot);
}
function pop(g,x,y,r,k,big,c){
  place(g,x,y,r,k);
  poly(g,ink,[-14,-2,-4,-3,-2,-10,2,-3,10,-5,5,0,11,7,1,4,-3,9,-4,2]);
  poly(g,c,[-11,-1,-3,-2,-2,-7,2,-1,7,-3,3,0,8,5,0,2,-3,6,-2,1]);
  poly(g,milk,[-7,0,-1,-1,0,-4,1,0,4,2,0,1,-2,3]);
  if(big){rect(g,sun,5,-10,2,4);rect(g,c,-9,5,4,2);}
  g.restore();
}
X.kind('tapedeck',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.id];if(a.cut||!w||w.u.veil||w.u.dead)return;
  var t=v.gclk-a.at,n=a.beats.length,last=a.end,d=last?v.gclk-last.at:0;
  var b=a.beats[n-1],small=M.compact(v),still=v.calmN;
  var x=w.x*16+8,y=w.y*16+8,rot=still?0:t*7+n*.65;
  var start=still?1:out(t/.18),pull=still?(last?1:0):out(d/.58),open=start*(1-pull);
  var live=b&&b.hits.length,flash=live?1-ramp((v.gclk-b.at)/(last?.28:.19)):0;
  if(a.big&&open>.01){
    place(g,x-a.s*15*open,y-27*open,still?0:-.11+.06*sin(t*8),open*(small?.53:.86));
    deck(g,rot,n/8);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    var kick=live&&(s===b.sign||last)?flash:0;
    var ax=x+a.s*(3+open*(s<0?2:8)-kick*4),ay=y+open*s*(a.big?13:11);
    var aim=live&&b.hits[last&&s>0&&live>1?1:0];
    var angle=aim?Math.atan2(aim.y-ay,(aim.x-ax)*a.s):s*.75*(1-start);
    if(open>.01){
      place(g,ax,ay,0,open*(small?.51:.88));g.scale(a.s,1);g.rotate(angle);gun(g,s<0?orange:mint,rot,a.big);g.restore();
    }
    if(!small&&!last)stroke(g,x+s*4,y+5,x+s*8,y+13+4*flash,s*2,5,s<0?orange:blue,milk);
    if(!kick)continue;
    var reach=(small?9:15)*open,mx=ax+cos(angle)*a.s*reach,my=ay+sin(angle)*reach;
    if(!small){
      place(g,mx,my,0,kick);g.scale(a.s,1);g.rotate(angle);
      poly(g,s<0?pink:blue,[-3,0,7,-7,5,-2,last?26:16,0,7,2,10,7]);
      poly(g,milk,[-2,0,5,-3,4,-1,14,0,4,2]);g.restore();
    }
    for(var i=0;i<b.hits.length;i++){
      if(last&&i%2!==+(s>0))continue;
      var h=b.hits[i],c=(i+n)%2?sun:mint,tip=b.last?1.27:.82;
      g.save();g.globalAlpha*=flash;
      stroke(g,mx,my,h.x,h.y,still?0:s*(a.big?10:4),small?1.8:last?5:3.8,c,milk);
      pop(g,h.x,h.y,s*.48,tip*flash,!!last,c);g.restore();
    }
  }
  if(!last||!last.hits.length||small||d>.61)return;
  // 마지막 박자에 맞은 자리만 돌고, 피해 숫자 아래로 빠져나온다.
  g.globalAlpha*=1-ramp((d-.14)/.47);
  for(i=0;i<last.hits.length;i++){
    h=last.hits[i];
    var q=out(d/.55),side=i%2?1:-1;
    var reachX=13+q*7,sw=side*reachX;
    stroke(g,h.x-sw,h.y+6,h.x+sw,h.y+4-q*14,side*11,7*(1-q*.55),a.big?pink:blue,a.big?sun:mint);
    for(var j=0;j<3;j++){
      var dx=side*(11+j*7),dy=j*10-13;
      stroke(g,h.x+dx*q*.47,h.y+dy*q*.4,h.x+dx*q,h.y+dy*q,0,3.2,j===1?mint:pink,milk);
    }
    if(a.big){
      place(g,h.x+q*side*16,h.y+7-14*q,side*.25,1.18);
      oval(g,0,0,3.4,2.3,ink);oval(g,0,0,2.7,1.6,sun);rect(g,sun,1,-8,1.6,8);rect(g,sun,2,-8,3,2);g.restore();
    }
  }
}});
M.solo.quill={floor:0,delay:.08,span:.63,
  scene:function(g,p){
    var a=p.reels;if(!a||a.cut||a.end)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*4,a.y+5,a.x+s*12,a.y+15,s*3,4,blue,mint);
  },
  draw:function(g,p,t,v){
    var a=p.reels,w=a&&v.vu[a.id];if(!w||a.cut||!a.end||!a.end.hits.length)return;
    var x=w.x*16+8,y=w.y*16+9,k=out(t);
    for(var s=-1;s<=1;s+=2){
      var h=a.end.hits[s<0?0:a.end.hits.length-1];
      stroke(g,x,y,x+(h.x-x)*(1-k),y+(h.y-y)*(1-k),s*24*(1-k),5,wine,s>0?sun:mint);
    }
  }
};
})(DS);
