// 양탄자와 지니. 한 번에 펼친 비단과 세 번 방향을 트는 비단. 소원의 순서는 싸움이 정한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#241438',wine='#86183c',rose='#e43353',sea='#124277',jade='#11b7af',ice='#91fff3';
var gold='#ffc749',brass='#b05a16',white='#fffad8',violet='#8d62e4';
function star(g,x,y,r,c){
  place(g,x,y,0,r);poly(g,c,[0,-1,.22,-.22,.83,0,.22,.22,0,1,-.22,.22,-.83,0,-.22,-.22]);g.restore();
}
function lamp(g,big){
  g.beginPath();g.moveTo(-7,1);g.bezierCurveTo(-24,-10,-18,8,-9,2);
  g.strokeStyle=ink;g.lineWidth=4;g.stroke();g.strokeStyle=gold;g.lineWidth=1.9;g.stroke();
  poly(g,ink,[-9,-3,-5,-7,3,-7,8,-3,12,-4,20,-9,23,-8,16,1,7,5,4,6,9,9,-10,9,-6,6,-12,2,-13,-3]);
  poly(g,brass,[-11,-2,8,-2,14,-4,21,-8,15,0,5,5,1,6,6,8,-7,8,-3,6,-10,3]);
  poly(g,gold,[-11,-2,8,-2,14,-4,21,-8,14,-1,4,3,-4,3,-10,1]);
  poly(g,gold,[-8,-3,-4,-6,3,-6,6,-3]);oval(g,-1,-7,1.7,1.7,gold);
  poly(g,white,[-10,-2,10,-2,1,0,-8,-.5]);oval(g,-1,0,3,3,brass);
  poly(g,big?jade:rose,[-3,0,-1,-2,1,0,-1,2]);star(g,-2,-1,1.3,white);
}
// 폴대 없이 양끝이 감기는 천. 금실, 술과 가운데 마름모가 같은 물결을 탄다.
function carpet(g,a,t,small,calm){
  var n=a.n,big=a.big,span=a.span,d=t-a.last;
  var u=calm?1:a.fin?1:ramp(d/span),v=a.fin&&!calm?ramp((d-.08)/.37):0;
  var h=calm?0:sin(pi*u),tip=n%2?1-u:u,L=a.len;
  var start=n?0:-8,end=n?L:Math.max(5,L*u),i,s,w=big?9:7;
  if(a.fin)start=v*(L-3);
  if(v>=1)return;
  function wave(x){
    if(calm)return 0;
    var k=(x/L-tip)*4;
    return 2*sin(x*.14-14*t)-h*7/(1+k*k)-v*6;
  }
  function cloth(y,z,c){
    g.beginPath();
    for(i=0;i<=12;i++){
      var x=start+(end-start)*i/12;
      g.lineTo(x+y*.24,wave(x)+y);
    }
    for(i=12;i>=0;i--){
      x=start+(end-start)*i/12;
      g.lineTo(x+z*.24,wave(x)+z);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  place(g,-a.dy*8,10*(1-Math.abs(a.dy)),a.angle,1);
  g.globalAlpha*=1-v;
  cloth(-w-1,w+2,ink);cloth(-w,w,gold);cloth(-w+1,w-1,big?sea:wine);
  cloth(-w+3,w-3,big?jade:rose);
  for(i=0;i<L;i+=16){
    var x=i+8,y=wave(x);
    if(x<start+4||x>end-4)continue;
    poly(g,gold,[x-7,y,x-1,y-4,x+7,y,x+1,y+4]);
    poly(g,big?sea:wine,[x-4,y,x,y-3,x+4,y,x,y+3]);
    if(!small)star(g,x,y,2.4,white);
  }
  for(s=-1;s<=1;s+=2){
    x=s>0?end:start;y=wave(x);
    for(i=-2;i<=2;i++){
      var yy=y+i*3,b=calm?0:sin(t*18+i)*2;
      stroke(g,x+i*.7,yy,x+7*s,yy+b,2,2.4,brass,gold);
      if(!small)oval(g,x+7*s,yy+b,.8,.8,white);
    }
  }
  if(!calm&&!a.fin){
    x=tip*L;y=wave(x);
    stroke(g,x-5,y-w,x+4,y+w,-3,5,gold,white);
    star(g,x,y-w,4,white);
  }
  g.restore();
}
var colors={hp:jade,atk:gold,hit:rose};
// 녹색 십자, 위로 겹친 두 화살, 번개. 색을 빼도 세 소원이 다르게 보인다.
function jewel(g,k){
  poly(g,ink,[-10,0,-7,-7,0,-11,7,-7,10,0,7,7,0,11,-7,7]);
  poly(g,gold,[-9,0,-6,-6,0,-10,6,-6,9,0,6,6,0,10,-6,6]);
  oval(g,0,0,7,7,k==='atk'?wine:colors[k]);
  if(k==='hp')poly(g,white,[-2,-5,2,-5,2,-2,5,-2,5,2,2,2,2,5,-2,5,-2,2,-5,2,-5,-2,-2,-2]);
  else if(k==='atk')for(var y=-2;y<=2;y+=4)poly(g,gold,[-5,y,-.2,y-4,5,y,5,y+3,0,y-1,-5,y+3]);
  else poly(g,white,[0,-6,4,-6,1,-1,5,-1,-3,7,-1,1,-5,1]);
}
function wishes(g,a,d,small,calm){
  var z=calm?1:out(d/.16),b=calm?0:sin(d*8);
  place(g,-19,0,0,z);
  if(!small)oval(g,-1,10,15,2,ink);
  lamp(g,a.big);g.restore();
  // 두 번째 연기 위에 첫 보석을 놓아 소원을 가리지 않는다.
  for(var i=a.ks.length-1;i>=0;i--){
    var t=d-i*.3;if(t<0)continue;
    var u=calm?1:out(t/.3),x=2+(13+23*i)*u,y=-8+(i?9:0)*u+u*b*2;
    var bend=(i?10:-9)*(1+b*.35);
    if(!small)stroke(g,1,-7,x,y,bend,8,sea,violet);
    stroke(g,1,-7,x,y,bend,4,jade,ice);
    if(!small)star(g,x-9,y+bend*.52,3,white);
    place(g,x,y,calm?0:(1-u)*1.4,u);jewel(g,a.ks[i]);g.restore();
  }
}
X.kind('lampWish',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=t-a.last,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(!a.fin||d<.45)carpet(g,a,t,small,calm);
    if(a.n&&d<.19){
      for(var i=0;i<a.hits.length;i++){
        var hit=a.hits[i],r=calm?6:a.fin?11:8;
        place(g,hit[0],hit[1]+6,a.n%2?.42:-.42,1);
        g.globalAlpha*=1-ramp(d/.19);
        star(g,0,0,r+2,a.big?jade:rose);star(g,0,0,r,gold);star(g,0,0,r*.55,white);g.restore();
      }
    }
    if(!a.fin||!a.ks.length)return;
    // 소원은 피해 숫자와 겹치지 않게 길 아래에, 세로 길에서는 옆에 띄운다.
    var cx=v.cam?v.cam.x:0,cy=v.cam?v.cam.y:0,W=v.W/v.k,H=v.H/v.k;
    var px=x+a.mx,py=y+a.my;
    if(Math.abs(a.dy)>.7)px+=px-cx<W*.5?45:-45;
    else py+=py-cy<H-32?31:-43;
    px=Math.max(cx+40,Math.min(cx+W-50,px));py=Math.max(cy+22,Math.min(cy+H-13,py));
    g.translate(px-x,py-y);
    g.globalAlpha*=1-ramp((d-(a.big?.78:.54))/.31);
    wishes(g,a,d,small,calm);
  }finally{g.restore();}
}});
// 소원은 마지막 타격에 한 번만 온다. 연습·계승도 난수를 새로 뽑지 않고 사건의 결과를 쓴다.
D.lampWishes=function(v,e){
  var c=v.skLast&&v.skLast[e.id],a=c&&c.lamp;
  if(a&&a.fin&&!a.cancel&&!a.ks.length&&e.ks)a.ks=e.ks.slice(0,a.big?2:1);
};
function strike(c,last){
  var a=c.lamp;
  a.n++;a.last=c.V.gclk-a.at;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},6);
  if(!last){c.sfx('swoosh');return;}
  c.boom('holy').light(c.cx,c.cy,30,gold,.48,.31);
  if(!c.calm&&a.hits.length)c.shake(a.big?.21:.12).stop(.032);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aladdin',big),{tier:big?5:4,guest:'aladdin',own:1,
    motion:big?'양탄자가 세 번 날고 두 소원이 빛난다':'양탄자를 펴고 소원 하나 밝히기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var s=c.S,span=s.beats[0]/s.tempo.count,from=c.e.from||[c.ux,c.uy],len=0;
      c.tiles.forEach(function(tile){len=Math.max(len,Math.hypot(tile[0]-from[0],tile[1]-from[1])*16);});
      var a=c.lamp={at:c.V.gclk,last:0,n:0,big:big,fin:false,cancel:false,ks:[],hits:[],span:span,
        x:from[0],y:from[1],mx:(c.cx-from[0])*16,my:(c.cy-from[1])*16,dy:c.dy,len:len||16,angle:c.ang};
      c.dim(big?.69:.37).castPose(gold).sfx('swoosh');
      c.fx('lampWish',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,a:a,dur:s.beats[0]+1.24});
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.lamp.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 마지막에 두 소원을 담은 밤 궁궐이 열린다. 금빛 지붕은 체력 줄보다 위에 둔다.
M.solo.aladdin={floor:1,delay:.15,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    star(g,p.x-8*cos(p.a),p.y+4,4+p.h*3,gold);
  },
  draw:function(g,p,t,v){
    var x=(p.x+p.tx)/2,y=(p.y+p.ty)/2-38,h=out(t/.32),u=ramp((t-.69)/.31);
    if(v.cam){
      var left=v.cam.x,right=left+v.W/v.k;
      if(Math.abs(p.ty-p.y)>Math.abs(p.tx-p.x))x+=x-left<(right-left)/2?50:-50;
      x=Math.max(left+36,Math.min(right-36,x));y=Math.max(v.cam.y+26,y);
    }
    place(g,x,y,0,1);
    for(var i=-2;i<=2;i++){
      var w=i%2?3:i?5:9,l=(i%2?14:i?6:11)*h*(1-u),b=i*12*h;
      place(g,b,0,0,1);
      poly(g,ink,[-w,0,-w,-l,w,-l,w,0]);
      for(var j=-1;j<=1;j++)oval(g,j*w*.57,-l*.48,.72,l*.18,gold);
      g.beginPath();g.moveTo(-w,-l);g.bezierCurveTo(-w*1.4,-l-w*.6,-w*.5,-l-w*.7,0,-l-w*1.3);
      g.bezierCurveTo(w*.5,-l-w*.7,w*1.4,-l-w*.6,w,-l);
      g.fillStyle=i?sea:jade;g.fill();g.strokeStyle=gold;g.lineWidth=1;g.stroke();
      star(g,0,-l-w*1.3,2.5,white);g.restore();
    }
    stroke(g,-36,0,36,0,3,4,brass,gold);g.restore();
  }
};
})(DS);
