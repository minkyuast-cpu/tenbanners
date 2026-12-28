// 접시 아래에서 불을 당긴 구두가 세 번 방향을 바꾼다. 음식과 불씨가 간 자리는 판정에서 따로 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#170e26',iron='#363658',shine='#99bce4',white='#fffdec',gold='#ffc540',brass='#bd5d1d';
var red=['#841433','#ec2721','#ff8411','#ffef58'],blue=['#29167c','#1856f6','#00dfff','#acffff'];
function read(c,ev,i){
  var a=c.oven,v=c.V,e=ev[i],b={at:v.gclk,hits:[],group:e.i,n:a.taps.length};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0&&!w.u.dead)a.meals.push({id:h.id,n:h.v});
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.series===c.qid&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='status'&&h.s==='burn'){
      var st=M.activeStatus(c,w,ev,i,a.heat);
      if(st){
        M.clasp(c,w,'st','burn',cuff);
        w.cinder.full=st.t;a.burns.push(h.id);
      }
    }
  }
  if(e.t!=='beat')return;
  M.windup(c,'spin',e.last?.32:.22,e.last?5:3);
  if(!b.hits.length)return;
  if(e.last)c.boom('fireRoar').shake(a.big?.4:.28).stop(a.big?.08:.05);
  else c.sfx('kick').shake(.12);
  if(!v.calmN&&c.v)c.light(c.v.x,c.v.y,e.last?41:24,a.C[2],e.last?.78:.45,e.last?.36:.15);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sanji',big),{guest:'sanji',tier:big?5:4,own:1,
    motion:big?'푸른 불로 돌려차고 뚜껑을 열어 한 상 차리기':'불붙은 구두로 돌려차고 고기 구워 나누기',
    cast:function(c){
      var C=big?blue:red;
      D.WI_FXH.con(c);c.castPose(C[2]).dim(c.e.dur+.36).sfx('fire');
      var a=M.bindCast(c,'oven',read,{big:big,C:C,s:c.u.face<0?-1:1,owner:c.v,span:c.e.dur,
        beats:c.S.beats,count:c.S.tempo.count,heat:c.S.eff.find(function(h){return h.s==='burn';}).p,taps:[],burns:[],meals:[]});
      M.windup(c,'sink',a.beats[0],3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('ovenRange',{a:a,dur:a.span+1.2});
        c.fx('ovenKick',{a:a,dur:a.span+1.2});
      }
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 검은 가죽의 뒤축과 코를 갈라 두어 발을 접어도 금색 굽이 보인다.
// 한 번 찍은 도트는 회전할 때도 색이 번지지 않게 원래 해상도 그대로 쓴다.
function stamp(rows){
  var image=[];
  return function(g,C,x,y,z){
    var i=C===blue?1:0,cv=image[i],w=rows[0].length,h=rows.length;
    if(!cv){
      cv=image[i]=document.createElement('canvas');cv.width=w;cv.height=h;
      var ctx=cv.getContext('2d'),pal={k:ink,d:iron,s:shine,w:white,g:gold,b:brass,p:'#ff9170',
        m:'#bc3822',r:'#681623',o:'#fa6326',l:'#74d835',j:'#177440',a:C[1],f:C[2],h:C[3]};
      for(var r=0;r<h;r++)for(var j=0;j<rows[r].length;j++){
        var col=pal[rows[r][j]];if(col)box(ctx,col,j,r,1,1);
      }
    }
    g.imageSmoothingEnabled=false;g.drawImage(cv,x,y,w*z,h*z);
  };
}
var boot=stamp([
'..kkkkkkkkkkk............',
'.kssssssssdkk............',
'.kwddddkkdkk.............',
'.kddddkkbgkk.............',
'.kdddkgggggkk............',
'.kdkbgkkkwwkdk...........',
'.kkbggkddkkwwkk..kkkkkk..',
'.kbgkkdddddkkwwkksswwwkk.',
'.kggkddkkdddddkkdssdddkfk',
'kddkddkkkdddddddkddkkkfhk',
'kkkkkkkkkkkkkkkkkkkffhhhk',
'kfhfffkkkaaaaaaffhhhhhfk.',
'kaaaakk.kkfffffffaaakkk..',
'kkkkkk...kkkkkkkkkkk.....'
]);
var steak=stamp([
'.........kkkkkkkk....',
'......kkkpwwpppppkk..',
'....kkpppomgommommpk.',
'..kkpwomrgmomrmoommwk',
'.kpwomoromormomrmmmpk',
'kwpmgmrmmomrmmrrmmpbk',
'kpomrrmommrrmmoopwbrk',
'kppmomrrmmooppppbrrrk',
'krbppppppppbbrrrrrkk.',
'.krrbbbbbrrrrrkkkk...',
'..kkkkkkkkkkkk.......'
]);
var cake=stamp([
'......jjl.....',
'.....jlmlj....',
'.....kopmk....',
'....kkrrkk....',
'...kwwwppwkk..',
'..kwppwwwwwkk.',
'.kwwwwwwwwwwk.',
'kpgbgbgbgbgbk.',
'kwwwwwwwwwwpk.',
'kompmompmompk.',
'kwwwwwwwwwwpk.',
'kgbgbgbgbgbbk.',
'.kkkkkkkkkkk..'
]);
// 끝이 갈라진 불혀. 굽을 접을수록 바깥쪽 가닥이 길어진다.
function fire(g,C,x,y,r,z,k){
  place(g,x,y,r,z);g.scale(1,1+k*.32);
  poly(g,C[0],[-6,2,-8,-10,-4,-7,-2,-18-k*5,2,-9,6,-14,7,-1,4,4,-3,5]);
  poly(g,C[1],[-5,2,-7,-8,-3,-4,-2,-16-k*4,2,-6,5,-11,6,-1,3,3,-3,4]);
  poly(g,C[2],[-4,1,-1,-10-k*3,1,-4,4,-6,4,1,1,4]);
  poly(g,C[3],[-3,2,-1,-5,1,-2,3,-3,2,3,-1,4]);g.restore();
}
// 덴 자리는 발목에 남는다. 발을 옮기면 불씨가 뒤로 흩어지고 평타를 내지를 때 앞쪽으로 번진다.
function cuff(g,a,w,v,front,name,pose,step){
  var still=v.calmN,C=a.C,left=sat(w.u.st.burn.t/w.cinder.full);
  var stride=still?0:step===2?-1:step===1?1:0,walk=!still&&w.t<1?sin(pi*w.t):0;
  var kick=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,flare=still?0:sin((v.gclk-a.end.at)*17);
  for(var j=-1;j<=1;j+=2){
    var up=Math.max(0,j*stride),z=.19+.13*left+.12*kick+.06*up;
    place(g,j*(3+1.4*kick)+stride*1.3,-1-up*(1+walk)-kick,0,1);
    fire(g,C,-j,0,-.28*j-.36*walk+.6*kick,z,j*flare);
    box(g,ink,-2,-1,4,2);box(g,C[2],-2,-1,4*left,1);
    if(!M.compact(v)&&(walk||kick))box(g,C[3],kick?3+kick*3:-3-3*walk,-4+flare,1.2,1.2);
    g.restore();
  }
}
// 발밑의 무쇠 팬. 세 바퀴를 돌수록 구리 테의 통풍구가 한 칸씩 열린다.
function skillet(g,a,small){
  var C=a.C,j,n=a.count;
  place(g,0,0,-.51,1);
  box(g,ink,32,-4,30,9);box(g,brass,34,-2,25,5);box(g,gold,36,-2,22,1);
  box(g,ink,53,-1,5,3);box(g,white,39,-2,5,1);g.restore();
  oval(g,0,4,41,24,ink);
  oval(g,0,3,40,24,brass);oval(g,0,2,40,23,gold);
  oval(g,0,0,41,24,ink);oval(g,0,0,39,23,shine);oval(g,0,0,37,22,iron);
  oval(g,0,1,35,20,ink);
  if(!small)for(j=-4;j<=4;j++){
    var x=j*7,h=18*Math.sqrt(1-x*x/1150);
    box(g,iron,x-2,-h,4,2*h);box(g,C[0],x+2,-h,1,2*h);
  }
  for(j=0;j<n;j++){
    var q=.28+(j+.5)*(pi-.56)/n,hot=j<a.taps.length;
    place(g,cos(q)*40,4+sin(q)*22,Math.atan2(-.55*cos(q),sin(q)),1);
    box(g,ink,-3,-1,6,4);box(g,hot?C[2]:iron,-2,0,4,2);
    if(hot)box(g,white,-1,0,2,1);
    g.restore();
  }
}
X.kind('ovenRange',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:0,still=v.calmN,small=M.compactCast(v);
  if(d>=1.07)return;
  var t=still?.45:sat((v.gclk-a.at)/a.span),power=still?.63:out(d/.17)*(1-ramp((d-.21)/.53));
  place(g,w.x*16+8,w.y*16+12,0,still?.92:.7+.3*out(t*4)+.12*power);
  g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.4)/.67);
  var j,n=small?6:a.big?19:14;
  for(j=0;j<n;j++){
    var q=j*2*pi/n,tilt=sin(q),height=.4+.14*sin(14*t+j*4)+power*(a.big?.97:.74);
    fire(g,a.C,cos(q)*41,tilt*25,q+pi/2,height,sin(18*t+j));
  }
  skillet(g,a,small);
  g.restore();
}});
// 불이 지난 자리는 끝부터 가늘게 식는다. 신발과 꼬리의 머리는 같은 원을 따른다.
function wake(g,C,q,dir,R,L,scale,small){
  var n=small?10:22;
  for(var j=0;j<4;j++){
    var thickness=(9-2*j)*scale;
    g.fillStyle=C[j];g.beginPath();
    for(var k=-1;k<=1;k+=2)for(var i=0;i<=n;i++){
      var f=k<0?i/n:1-i/n,r=R+k*thickness*f,ang=q-dir*L*(1-f);
      g.lineTo(cos(ang)*r,sin(ang)*r*.68);
    }
    g.closePath();g.fill();
  }
  if(!small)for(i=1;i<7;i++){
    var b=q-dir*L*(i/7),rad=R+7+6*sin(i*5+q);
    place(g,cos(b)*rad,sin(b)*rad*.68,b-dir*pi/2,.82);
    box(g,C[i%2+2],0,0,3+i*.72,1.5);g.restore();
  }
}
// 불붙은 뒷굽을 감췄다가 발끝을 내밀고 다음 바퀴에서는 반대로 꺾는다.
function sweep(g,a,v,d,small){
  var still=v.calmN,C=a.C,big=a.big,t=still?0:v.gclk-a.at,B=a.beats;
  var j=t<B[0]?0:t<B[1]?1:2,u=still?.71:sat((t-(j?B[j-1]:0))/(B[j]-(j?B[j-1]:0)));
  var dir=j===1?-1:1,turn=j===2?2:1.45;
  var finish=still?0:out(d/.37),q=still?.48:(-.44+(j===1?1.45:0))*pi+dir*(turn*pi*(u*.67+u*u*.33)+finish*pi*1.52);
  var R=still?39:27+12*out(t/.22)+finish*8;
  var length=still?2.1:(1.8+1.7*u+finish*1.85)*(.5+.5*out(t/.12));
  var k=still?0:sin(t*18),z=(big?1.36:1.2)*(small?.83:1)+.25*finish;
  place(g,0,0,0,1);g.globalAlpha*=1-ramp((d-.22)/.26);
  wake(g,C,q,dir,R,length,1,small);
  if(big&&!small)wake(g,C,q+pi,dir,R+3,length*.66,.52,true);
  var x=cos(q)*R,y=sin(q)*R*.68;
  place(g,x,y,Math.atan2(.68*sin(q),cos(q))-.3*dir,z);
  g.scale(1,dir);
  // 차고 나오는 불꽃 두 갈래가 발목으로 좁아져 구두의 빛나는 밑창에 닿는다.
  fire(g,C,-7,-3,-pi*.56,.8,k);fire(g,C,-3,-8,-.99,.52,-k);
  boot(g,C,-13,-10,1);
  box(g,white,6,0,4,1);
  g.restore();g.restore();
}
// 화면을 늦게 받더라도 가장 최근에 실제로 닿은 적에만 타격의 빗금을 찍는다.
function contacts(g,a,v,small){
  var b=a.taps[a.taps.length-1];if(!b)return;
  var last=b===a.end,age=v.gclk-b.at,limit=last?.32:.15;if(age>=limit)return;
  var C=a.C,f=v.calmN?.47:out((age+.015)/limit),dir=b.group===1?-1:1;
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var x=w.u.dead?h.x:w.x*16+8,y=w.u.dead?h.y:w.y*16+7;
    place(g,x,y,Math.atan2(y-a.owner.y*16-7,x-a.owner.x*16-8),last?1.18:.8);
    g.scale(1,dir);g.globalAlpha*=1-ramp((age/limit-.36)/.64);
    var reach=6+f*(last?13:7);
    poly(g,C[1],[0,1,reach,-8,reach-4,-2,reach+3,0,reach-3,2,reach+1,5]);
    poly(g,C[3],[0,1,reach-1,-6,reach-6,-1,reach+1,0,reach-4,1,reach-2,3]);
    box(g,white,-2,-1,7,2);box(g,white,1,-4,1,7);
    if(!small){box(g,C[2],reach+2,-5,3,2);box(g,C[3],reach+5,4,2,2);}
    g.restore();
  }
}
function dish(g,C,dessert){
  oval(g,0,1,16,5,ink);oval(g,0,1,14,4,shine);oval(g,0,0,15,4,white);
  oval(g,0,0,13,3,gold);oval(g,0,0,12,2,iron);
  if(dessert)cake(g,C,-7,-12,1);
  else{
    box(g,'#177440',3,-4,8,5);box(g,'#74d835',8,-6,5,4);
    box(g,'#eb391c',8,-3,4,4);box(g,white,9,-3,1,1);
    steak(g,C,-12,-9,1);
  }
}
// 게이지가 꽉 찼거나 받지 못한 동료 앞에는 접시를 놓지 않는다. 회복량이 적으면 음식도 작다.
function serve(g,a,v,d,small){
  var still=v.calmN,t=still?1:ramp((d-.19)/.48);
  if(!t)return;
  for(var j=0;j<a.meals.length;j++){
    var m=a.meals[j],w=v.vu[m.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
    var x=a.owner.x*16+8+33*a.s,y=a.owner.y*16+38;
    x+=(w.x*16+8-x)*t;y+=(w.y*16+11-y)*t-16*sin(pi*t);
    place(g,x,y,0,(.27+.2*sat(m.n/(a.big?40:25)))*(.58+.42*t));
    g.globalAlpha*=1-ramp((d-.71)/.26);
    dish(g,a.C,a.big);
    if(!small)box(g,a.C[2],-8,5,16*sat(m.n/(a.big?40:25)),2);
    g.restore();
  }
}
X.kind('ovenKick',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  if(d>=.97)return;
  if(d<.48){
    place(g,w.x*16+8,w.y*16+7,0,1);g.scale(a.s,1);
    sweep(g,a,v,d,small);g.restore();
  }
  contacts(g,a,v,small);
  if(a.end&&a.meals.length){
    if(!a.big&&!small&&d>.14&&d<.78){
      var u=out((d-.14)/.21);
      place(g,w.x*16+8+33*a.s,w.y*16+41-12*sin(pi*u),-.22*(1-u),1.55*u);
      g.globalAlpha*=1-ramp((d-.46)/.32);dish(g,a.C,false);g.restore();
    }
    serve(g,a,v,d,small);
  }
}});
function lid(g){
  oval(g,0,-1,16,11,ink);oval(g,0,-1,15,10,iron);
  oval(g,-1,-2,14,9,shine);oval(g,-3,-3,11,8,'#cff8ff');
  box(g,white,-9,-9,5,6);box(g,white,-11,-7,2,5);
  box(g,ink,-17,-2,34,4);box(g,gold,-16,-1,32,2);box(g,white,-13,-1,9,1);
  box(g,ink,-3,-15,6,5);box(g,gold,-2,-14,4,3);box(g,white,-2,-14,2,1);
}
M.solo.sanji={floor:0,delay:.18,span:.88,
  scene:function(g,p){
    var a=p.oven,w=a&&a.owner;if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    // 기름이 튀는 높이로 불이 달궈지는 순서를 보여 준다.
    var f=sat(p.t/a.span);
    for(var j=0;j<8;j++){
      var u=(f*2+j*.31)%1,x=w.x*16+8+(j%2?-1:1)*(33+u*16),y=w.y*16+15-32*u+sin(j)*16;
      box(g,a.C[2],x,y,2,3);box(g,white,x,y,1,1);
    }
  },
  draw:function(g,p,t,v){
    var a=p.oven,w=a&&M.visibleCaster(v,a);if(!w||!a.end)return;
    var u=out(t*4),open=ramp((t-.14)*2.62),end=ramp((t-.59)/.4);
    place(g,w.x*16+8+33*a.s,w.y*16+42-8*sin(t*pi),0,1.72*(1-.34*end));
    for(var j=-1;j<=1;j+=2){
      fire(g,blue,j*13,0,j*.59,.58*u*(1-end),sin(t*14+j));
      fire(g,blue,j*7,1,j*.29,.9*u*(1-open*.85),cos(t*15+j));
    }
    if(a.meals.length){
      dish(g,blue,true);
      if(open<1){
        place(g,open*a.s*13,-4-open*16,open*a.s*.54,1-.26*open);
        g.globalAlpha*=1-open*open;lid(g);g.restore();
      }
      for(j=0;j<4;j++){
        var x=(j-1.5)*6,y=-13-open*(j%2?7:11);
        box(g,white,x-2,y,4,1);box(g,gold,x,y-2,1,5);
      }
    }else{
      place(g,0,-3,-.32+.5*open,.96);
      boot(g,blue,-13,-10,1);g.restore();
    }
    g.restore();
  }
};
})(DS);
