// 세 번 감싸는 목도리와 다섯 번 눈을 내리는 구름. 이미 두른 옷은 받은 동료의 방어 시간으로만 걷는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#192049',blue='#2159aa',sky='#389edb',ice='#7aeaff',pale='#c5fbff',white='#fffffb',
  grape='#6149a3',pink='#ff9ea9',red='#ee4847',wine='#912d4b',orange='#ff8e32',gold='#ffd35b',sun='#fff3ae',mint='#79ffbb';
var gift={key:'def',draw:wrap};
function read(c,ev,i){
  M.careBeat(c,ev,i,null,gift);
  var a=c.snow,b=a.beats[a.beats.length-1];
  if(!M.visibleCaster(c.V,a))return;
  if(a.end)c.boom(a.big?'iceBreak':'heart').shake(a.big?.22:.13);
  if(b.clean.length)c.sfx('star');
  else if(b.heal.length)c.sfx(a.end?'heal':a.big?'freeze':'heart');
  if(!c.calm&&b.heal.length)c.light(c.v.x,c.v.y-1,a.end?52:31,a.big?ice:gold,.52,.32);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('olaf',big),{own:1,guest:'olaf',tier:big?5:4,
    motion:big?'눈구름을 열어 얼음깃 두르기':'햇살을 담은 목도리 감아 주기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.41).castPose(ice).sfx('frost');
      M.windup(c,'hop',.3,3);
      var a=M.bindCast(c,'snow',read,{big:big,s:c.u.face<0?-1:1,source:c.v,party:[],beats:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))c.fx('snowWrap',{a:a,dur:c.e.dur+1.74});
    },cancel:M.cancelCast
  });
});
function spark(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-1.3,.26,-.25,1,0,.26,.25,0,1.3,-.26,.25,-1,0,-.26,-.25]);
  g.restore();
}
// 어깨에 얹힌 눈의 양쪽 끝을 걸음마다 바꿔 들고, 맞으면 턱 밑까지 끌어올린다.
function wrap(g,a,w,v,front,name,pose,step){
  var still=v.calmN,b=a.big,dt=v.gclk-a.at;
  var walk=still||!step?0:(step===1?-1:1)*sin(pi*sat(w.t));
  var atk=still||!w.lunge?0:sin(pi*sat(w.lunge.t)),hit=still||!w.hit?0:sin(pi*sat(w.hit.t));
  var lean=still?0:pose==='atk'?1:pose==='hit'?-.8:0;
  var z=M.wrist(a,name,still?'':pose).z;
  g.translate(lean+.38*walk,-4-3.2*z-hit);g.scale(z,z);
  g.rotate(.09*walk-.14*atk+.12*hit);
  // 목 뒤에서 한쪽 끝이 풀려 날린다. 휘두를 때는 당겨지고 맞을 때는 아래에서 말려 올라온다.
  var x=-12-4*atk+3*hit,y=2+walk*2.3-atk*2.4-hit*4+(still?0:.6*sin(dt*5));
  poly(g,ink,[-2,1,-5,-1,x+3,y-2,x,y-2,x+.4,y+2,x+4,y+2]);
  poly(g,b?sky:red,[-3,0,x+3,y-1.4,x+.5,y-1.4,x+1,y+1.3,x+4,y+1.3]);
  g.fillStyle=b?pale:gold;g.fillRect(x+2,y-1.5,1,3);
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,j*(.14*hit+.11*walk),1);g.scale(j,1);
    if(b){
      poly(g,ink,[2,-1,6,-3,9,-2,7,0,8,1,4,3,2,2]);
      poly(g,blue,[3,-1,6,-2,8,-2,6,0,7,1,4,2]);
      poly(g,pale,[2,0,6,-2,8,-2,5,0,4,1]);
    }
    poly(g,ink,[-.3,0,4,-1.6,6,-1,5,1,2,2.5,-.3,2]);
    poly(g,b?sky:red,[0,.3,4,-1,5,-.5,4,.7,2,1.7,0,1.5]);
    poly(g,b?white:sun,[0,0,4,-1.2,5,-.8,2,.55,0,.6]);
    if(hit&&!M.compact(v))spark(g,6+3*hit,-hit,hit*2,b?ice:gold);
    g.restore();
  }
  oval(g,-1,1,1.85,1.86,ink);oval(g,-1,1,1.25,1.26,b?ice:orange);
  g.fillStyle=white;g.fillRect(-1.8,.1,1.4,1.1);
}
// 해 둘레의 긴 살과 짧은 살이 번갈아 솟는다. 마지막에는 그 한가운데서 여섯 갈래 눈송이가 핀다.
function sunshine(g,x,y,t,k,small){
  place(g,x,y,0,k);
  var n=small?8:14;
  for(var i=0;i<n;i++){
    place(g,0,0,2*pi*i/n+t*.44,1);
    var d=i%2?17:22;
    poly(g,orange,[-3,-10,0,-d,3,-10]);poly(g,sun,[0,-d+2,0,-11,2,-11]);
    g.restore();
  }
  oval(g,0,0,14,14,wine);oval(g,0,0,13,13,orange);oval(g,0,-1,11.8,11.8,gold);
  oval(g,0,-2,10,9.7,sun);stroke(g,-8,-5,3,-10,-4,2.8,white,white);
  g.restore();
}
function flake(g,x,y,t,k,b,small){
  place(g,x,y,t,k);
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    poly(g,blue,[-3,0,-3,-23,-13,-32,-12,-37,-3,-30,-3,-43,0,-49,3,-43,3,-30,12,-37,13,-32,3,-23,3,0]);
    poly(g,ice,[-2,0,-2,-24,-12,-33,-11,-35,-2,-28,-2,-42,0,-47,2,-42,2,-28,11,-35,12,-33,2,-24,2,0]);
    poly(g,white,[-1,0,-1,-25,-11,-34,-1,-27,0,-46,1,-27,11,-34,1,-25,1,0]);
    if(!small){
      poly(g,b?grape:wine,[0,-10,7,-19,12,-20,11,-14]);
      poly(g,b?ice:gold,[2,-11,8,-18,11,-19,10,-15]);
      spark(g,0,-45,3.1,white);
    }
  }
  oval(g,0,0,8.5,8.5,blue);oval(g,0,0,7,7,white);oval(g,0,0,5,5,b?ice:gold);
  spark(g,0,0,4,white);g.restore();
}
// 구름 바닥은 그늘진 푸른 층으로 모은다. 회복할 때마다 고드름이 길어졌다가 눈으로 부서진다.
function cloud(g,t,k,small){
  var edge=[-40,3,-39,-3,-34,-8,-28,-8,-24,-15,-15,-17,-10,-15,-4,-23,6,-25,14,-22,20,-14,26,-15,33,-11,35,-6,41,-4,45,3,42,8,30,10,-35,10];
  poly(g,ink,edge);
  place(g,0,0,0,.95);poly(g,grape,edge);g.restore();
  poly(g,sky,[-38,2,-33,-5,-25,-5,-23,-12,-11,-13,3,-21,16,-15,29,-10,39,-2,42,4,32,6,14,5,4,8,-13,5,-26,7,-35,5]);
  poly(g,ice,[-38,1,-33,-6,-26,-6,-22,-13,-13,-15,-9,-13,0,-21,12,-19,21,-10,30,-12,34,-4,40,-2,42,3,28,0,23,3,13,1,2,5,-7,0,-15,2,-22,0,-30,3]);
  poly(g,white,[-37,-1,-33,-6,-26,-6,-22,-14,-15,-15,-9,-13,-3,-21,6,-23,13,-20,19,-11,26,-13,32,-9,34,-4,27,-8,18,-5,10,-8,1,-2,-12,-6,-17,-2,-22,-5,-30,-3]);
  if(!small){
    stroke(g,-9,-13,12,-12,-8,4,pale,white);stroke(g,11,-2,27,-8,-4,2,sky,white);
    for(var i=-2;i<=2;i++){
      var x=i*14,h=15+4*cos(t*7+i)+6*k;
      poly(g,blue,[x-4,8,x+3,8,x,h+2]);poly(g,ice,[x-3,8,x+2,8,x,h]);
      poly(g,white,[x-3,8,x,8,x,h]);
    }
  }
}
// 두 끝을 돌려 감으며 한 올씩 휘는 줄무늬와 끝의 술을 같이 옮긴다.
function scarf(g,s,q,k,small){
  place(g,0,0,0,1);g.scale(s,1);
  var last=small?10:17,p=[],i,x,y;
  for(i=0;i<=last;i++){
    var u=i/last,z=u*(2.16+q*.97),wide=39+9*q+5*k;
    x=sin(z)*wide;y=32-31*cos(z)+k*5*u;
    p.push([x,y]);
  }
  function band(c,r,h){
    g.beginPath();
    for(i=0;i<=last;i++)g.lineTo(p[i][0]+r*sin(z*i/last),p[i][1]-r*cos(z*i/last));
    for(i=last;i>=0;i--)g.lineTo(p[i][0]+h*sin(z*i/last),p[i][1]-h*cos(z*i/last));
    g.closePath();g.fillStyle=c;g.fill();
  }
  band(ink,-6,6);band(wine,-5,5);band(red,-2,5);band(pink,3,5);
  if(!small)for(i=last-3;i>=1;i-=3){
    place(g,p[i][0],p[i][1],z*i/last-pi*.5,1);
    poly(g,pink,[-3,-2,0,0,3,-2,3,0,0,2,-3,0]);g.restore();
  }
  place(g,x,y,z-pi*.5,1);
  g.fillStyle=gold;g.fillRect(-6,-4,12,2);g.fillRect(-6,-8,12,1);
  g.fillStyle=sun;for(i=-2;i<=2;i++)g.fillRect(i*2.35,-1,1.5,4+i%2);
  g.restore();g.restore();
}
function friend(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
function aid(g,v,b,t,x,y,small){
  var i,j,w,tx,ty,u=v.calmN?.53:sat(t/.44);
  if(u>=1)return;
  var k=sin(pi*u);
  for(i=0;i<b.heal.length&&i<(small?5:10);i++){
    w=friend(v,b.heal[i].id);if(!w)continue;
    tx=w.x*16+8;ty=w.y*16+12;
    for(j=-1;j<=1;j+=2)stroke(g,tx,ty,tx+j*8,ty-16*u,j*7,k*4,mint,white);
    if(!small&&Math.abs(tx-x)<99&&Math.abs(ty-y)<96){
      var f=out(u),px=x+(tx-x)*f+(tx<x?-1:1)*k*24,py=y+(ty-y)*f;
      spark(g,px,py,5*k,white);
    }
  }
  for(i=0;i<b.clean.length&&i<8;i++){
    w=friend(v,b.clean[i]);if(!w)continue;
    for(j=-1;j<=1;j+=2)spark(g,w.x*16+8+j*10*u,w.y*16-18*u,4*k,ice);
  }
  if(!small)for(i=0;i<b.gauge.length&&i<8;i++){
    w=friend(v,b.gauge[i]);if(w)stroke(g,w.x*16,w.y*16+13,w.x*16+16,w.y*16+13,6,3*k,orange,sun);
  }
}
X.kind('snowWrap',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var big=a.big,n=a.beats.length,b=a.beats[n-1],small=M.compactCast(v),still=v.calmN;
  var t=still?.4:v.gclk-a.at,d=b?v.gclk-b.at:0,q=still?.54:sat(d/.43),k=sin(pi*q);
  var x=w.x*16+8,y=w.y*16+8,leave=a.end?ramp((d-.92)/.58):0;
  if(leave===1)return;
  if(v.onScreen(w.x,w.y)){
    var scale=(small?.77:1)*(.6+.4*out(t/.29)),fall=a.end&&!still?out(d/.36):0;
    var top=(v.cam?v.cam.y:0)+29*scale,left=x-(v.cam?v.cam.x:0);
    var side=left<v.W/v.k*.5?1:-1;
    var cy=Math.max(top,y-36+4*k);
    place(g,x,cy,0,scale);g.scale(side,1);g.globalAlpha*=1-leave;
    if(big){
      sunshine(g,26-51*fall,-9,t,.77+.09*k,small);
      place(g,-4-21*fall,3*k,0,1-.38*fall);cloud(g,t,k,small);g.restore();
      for(var i=0;i<(small?7:18);i++){
        var u=(i*.37+t*(.72+.11*(i%3)))%1;
        spark(g,(i*23%99)-48+5*sin(7*u+i),12+u*64,(i%3+1)*sin(pi*u),i%2?white:ice);
      }
    }else{
      for(var s=-1;s<=1;s+=2)scarf(g,s,still?.57:out(t/.61)*(1-.93*fall),k,small);
      sunshine(g,-17*fall,0,t,1+.14*k,small);
    }
    if(a.end){
      var unfold=still?.8:out(d/.32);
      flake(g,30*unfold,20+7*unfold,(still?.3:d*1.27),(.22+unfold*(big?.89:.77))*(1-.64*leave),big,small);
    }
    g.restore();
  }
  if(b)aid(g,v,b,d,x,y-32,small);
}});
M.solo.olaf={floor:1,delay:.42,span:1.02,
  scene:function(g,p){
    var a=p.snow;
    if(!a||a.end||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var j=-1;j<=1;j+=2)spark(g,p.x+j*9,p.y+3,2+p.h,a.big?ice:sun);
  },
  draw:function(g,p,t,v){
    var a=p.snow;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<9;i++){
      var w=friend(v,a.party[i]),r=w&&M.worn(v,w,'plate');if(!r||r.a!==a)continue;
      var q=sat(t*1.36-i*.034),lift=sin(pi*q);
      if(!lift)continue;
      for(var j=-1;j<=1;j+=2){
        var x=w.x*16+8+j*(6+19*(1-q)),y=w.y*16+6-24*(1-q)-10*lift;
        stroke(g,x,y,x-j*9*lift,y+13*lift,6*j,4*lift,blue,pale);
        spark(g,x,y,5*lift,white);
      }
    }
  }
};
})(DS);
