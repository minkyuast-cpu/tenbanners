// 양탄자와 지니. 한 번에 펼친 비단과 세 번 방향을 트는 비단. 소원의 순서는 싸움이 정한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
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
// 금실로 짠 꽃과 술도 양탄자 주름을 따라 기운다.
function knot(g,big){
  poly(g,gold,[-10,0,-5,-2,0,-6,5,-2,10,0,5,2,0,6,-5,2]);
  poly(g,big?sea:wine,[-7,0,0,-4,7,0,0,4]);
  star(g,0,0,3.6,white);
}
function tassels(g){
  for(var i=-2;i<=2;i++){
    var y=i*4,x=8-Math.abs(i);
    stroke(g,0,y,x,y+2,1,2,brass,gold);
    oval(g,x,y+2,1.3,1.3,brass);oval(g,x,y+1.6,.95,.95,white);
  }
}
// 첫 타에는 펼치고, 되돌아올 때에는 뒤집어 접고, 세 번째에는 높이 솟았다 낮게 깔린다.
function carpet(g,a,t,small,calm){
  var n=a.n,big=a.big,d=t-a.last,L=a.len;
  var u=calm||a.fin?1:ramp(d/a.span),v=calm?0:a.fin?ramp((d-.06)/.5):0;
  var h=calm?0:sin(pi*u),tip=(n===1?1-u:u)*L;
  var start=-8+v*(L-2),end=n?L+3:8+L*u-5*u;
  var w=big?12:10,turn=n===1?1-.88*h:1,back=cos(a.angle)<-.5?-1:1;
  if(v>=1)return;
  function wave(x){
    if(calm)return 0;
    var k=(x-tip)/17;
    return back*((4+3*v)*sin((x-tip)*.105-1.4+v*3)-h*(n===2?32:n===1?22:12)/(1+k*k)-v*24);
  }
  function cloth(b,c){
    g.beginPath();
    for(var i=0;i<=36;i++){
      var s=i>18?1:-1,x=start+(end-start)*(1-Math.abs(i-18)/18),y=s*b;
      g.lineTo(x+y*.42,wave(x)+y*turn);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  place(g,-a.dy*8,9*(1-Math.abs(a.dy)),a.angle,1);
  g.globalAlpha*=1-v;
  cloth(w+1.5,ink);cloth(w,gold);cloth(w-1,big?sea:wine);
  cloth(w-3,white);cloth(w-4,big?jade:rose);
  for(var x=start+11;x<end-7;x+=20){
    place(g,x,wave(x),0,1);g.transform(1,(wave(x+5)-wave(x-5))*.1,.42,turn,0,0);
    stamp(g,'k'+big,-11,-7,22,14,knot,big);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    x=s>0?end:start;
    place(g,x,wave(x),0,1);g.transform(s,calm?0:sin(t*18+s)*.52,.42,turn*w/10,0,0);
    stamp(g,'tassels',-1,-9,12,22,tassels);g.restore();
  }
  if(!calm&&!a.fin){
    var y=wave(tip),dir=n===1?-1:1;
    stroke(g,tip-dir*40*u,y+back*9,tip+dir*6,y,back*11,5,gold,white);
    star(g,tip,y,small?6:10,white);
  }
  g.restore();
}
var colors={hp:jade,atk:gold,hit:rose};
// 소원을 받은 이에게서 금실이 풀리며 별이 오른다.
function spark(g,k){
  stroke(g,-4,10,0,0,6,4,colors[k],white);
  star(g,0,0,5,colors[k]);star(g,0,0,3,white);star(g,-5,6,2,gold);
}
function gifts(g,a,v,d){
  for(var i=0;i<a.gifts.length;i++){
    var r=a.gifts[i],w=v.vu[r.id],k=r.k,u=ramp((d-.07-r.i*.19)/.65);
    if(!u||u>=1||!w||w.gone||w.u.veil||w.u.dead||(r.buff&&w.rally!==r.buff))continue;
    var b=v.calmN?0:u,s=k==='atk'?-1:1;
    place(g,w.x*16+8+s*(7+3*sin(pi*b)),w.y*16+8-10*b,0,v.calmN?.65:sin(pi*u));
    g.scale(s,1);
    stamp(g,'wish'+k,-8,-6,15,18,spark,k);g.restore();
  }
}
// 연기 속에서 눈을 뜨는 지니. 눈썹 끝과 초승달 뿔이 구름으로 풀린다.
function spirit(g){
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    poly(g,ink,[0,-13,12,-10,21,-17,19,-5,15,3,9,9,0,15]);
    poly(g,sea,[0,-12,12,-9,19,-14,18,-4,10,6,0,13]);
    poly(g,jade,[0,12,8,4,14,2,12,7,7,9]);
    poly(g,ice,[0,12,8,8,13,4,10,9]);
    poly(g,ink,[0,-6,14,-8,10,2,4,6,0,8]);
    poly(g,gold,[0,-2,7,-7,15,-8,20,-15,17,-5,8,-3,3,0]);
    poly(g,white,[2,1,12,-3,8,2,4,3]);
    oval(g,6,1,.85,1.9,brass);
    poly(g,gold,[0,-8,6,-13,9,-17,9,-11,6,-7,0,-4]);
    oval(g,15,6,2,2,gold);star(g,15,9,3,white);g.restore();
  }
  poly(g,brass,[0,-18,5,-11,0,-4,-5,-11]);
  poly(g,rose,[0,-17,4,-11,0,-6,-4,-11]);star(g,-1,-12,3,white);
}
function plume(g){
  poly(g,ink,[0,5,7,-3,23,-6,36,-12,32,-3,24,3,32,1,26,8,15,10,6,8]);
  stroke(g,0,6,34,-10,6,16,sea,jade);
  stroke(g,5,5,30,3,7,9,violet,ice);
  stroke(g,7,5,34,-10,6,6,jade,white);
  star(g,26,-5,3,gold);
}
function sky(a,v,x,y){
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,W=v.W/v.k,H=v.H/v.k;
  var z=Math.min(W/125,H/130,a.big?1.25:1.13),px=x+a.mx,py=y+a.my;
  if(Math.abs(a.dy)>.7)px+=px-l<W*.5?53:-53;
  px=Math.max(l+56*z,Math.min(l+W-56*z,px));
  var below=H>185&&py-top<H-115;
  return {x:px,y:below?py+74:Math.max(top+23*z,py-51*z-9),z:z,
    lamp:below?py+116:Math.min(top+H-15,py+33)};
}
function wishes(g,a,d,small,calm,q){
  var z=calm?1:out(d/.17),b=calm?0:sin(d*8),k=calm?1:out((d-.06)/.34);
  var up=calm?0:ramp((d-(a.big?.89:.68))/.34);
  place(g,q.x,q.lamp,0,1);
  var height=(q.y-q.lamp)*(q.y<q.lamp-50?.87+.13*k:k)*(1-up*.22),sw=4*b;
  if(!small&&k){
    var bend=q.y>q.lamp-50?16:73;
    stroke(g,2,-9,sw,height,bend*k,20*k,sea,violet);
    stroke(g,2,-9,sw,height,(bend+7)*k,9*k,jade,ice);
  }
  place(g,sw,height,0,q.z*k*(1-up));
  for(var s=-1;s<=1;s+=2){
    place(g,s*9,0,s*(.84*(1-k)-.11*b),1);
    g.scale(s*(.35+.65*k),1);
    stamp(g,'wing',-1,-13,39,25,plume);g.restore();
  }
  stamp(g,'spirit',-22,-19,44,36,spirit);g.restore();
  place(g,-22,0,calm?0:-.22*(1-z),z*1.2);
  if(!small)oval(g,-1,10,15,2,ink);
  stamp(g,'lamp'+a.big,-20,-11,45,22,lamp,a.big);g.restore();
  g.restore();
}
function burst(g,big){
  for(var i=0;i<4;i++){
    place(g,0,0,i<2?(i?-.68:.68):0,[1,1,1.33,1][i]);
    g.scale(i<2?.84:2.2,1);star(g,0,0,15,[big?jade:rose,gold,gold,white][i]);g.restore();
  }
}
X.kind('lampWish',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=t-a.last,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    g.translate(x,y);
    if(!a.fin||d<.56)carpet(g,a,t,small,calm);
    if(a.n&&d<.30){
      var u=ramp(d/.30);
      for(var i=0;i<a.hits.length;i++){
        var hit=a.hits[i],r=calm?.43:a.fin&&i===a.focus?(a.big?1.95:1.57):.61;
        place(g,hit[0],hit[1],a.n%2?.12:-.12,calm?r:r*(.55+.53*sin(pi*u)));
        g.globalAlpha*=1-u*u;
        stamp(g,'pop'+a.big,-38,-21,76,42,burst,a.big);g.restore();
      }
    }
    if(!a.fin||!a.ks.length)return;
    g.translate(-x,-y);g.globalAlpha*=1-ramp((d-(a.big?.93:.72))/.30);
    wishes(g,a,d,small,calm,sky(a,v,x,y));
    gifts(g,a,v,d);
  }finally{g.restore();}
}});
// 소원은 마지막 타격에 한 번만 온다. 연습·계승도 난수를 새로 뽑지 않고 사건의 결과를 쓴다.
D.lampWishes=function(v,e){
  var c=v.skLast&&v.skLast[e.id],a=c&&c.lamp;
  if(a&&a.fin&&!a.cancel&&!a.ks.length&&e.ks)a.ks=e.ks.slice(0,a.big?2:1);
};
// 공격 소원을 실제로 받은 동료만 평타 때 손목의 수술을 휘두른다.
function cuff(g,a,w,v,front,spn,pose){
  var atk=!v.calmN&&pose==='atk';
  place(g,atk?5:3,-4,atk?-.7:.84,atk?.59:.36);
  stamp(g,'tassels',-1,-9,12,22,tassels);g.restore();
}
function read(c,es,i){
  if(!es[i].last)return;
  var start=i;
  while(++i<es.length&&!M.beatBoundary(es[i].t)){
    var e=es[i];
    if(e.t==='wiWish'&&e.id===c.u.id){
      var order=-1;
      for(var j=start+1;j<i;j++){
        var h=es[j];
        if(h.t==='say'&&h.id===c.u.id&&!h.sk){order++;continue;}
        var k=e.ks[order],buff=null;
        if(k==='atk'&&h.t==='buff'&&h.s==='atk')buff=M.bestow(c,es,j,'atk',cuff);
        if(buff||k==='hp'&&h.t==='heal'&&h.v>0&&!h.drain||k==='hit'&&h.t==='hit'&&h.v>0&&h.by===c.u.id)
          c.lamp.gifts.push({id:h.id,i:order,k:k,buff:buff});
      }
      return;
    }
  }
}
function strike(c,last){
  var a=c.lamp,near=Infinity;
  a.n++;a.last=c.V.gclk-a.at;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){
    if(u.veil)return;
    var d=Math.hypot(x-c.cx,y-c.cy);
    if(d<near){near=d;a.focus=a.hits.length;}
    a.hits.push([(x-a.x)*16,(y-a.y)*16]);
  },6);
  if(!last){c.sfx('swoosh');return;}
  c.boom('holy').light(c.cx,c.cy,30,gold,.48,.31);
  if(!c.calm&&a.hits.length)c.shake(a.big?.4:.24).stop(a.big?.065:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aladdin',big),{tier:big?5:4,guest:'aladdin',own:1,
    motion:big?'양탄자가 세 번 날고 두 소원이 빛난다':'양탄자를 펴고 소원 하나 밝히기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var s=c.S,span=s.beats[0]/s.tempo.count,from=c.e.from||[c.ux,c.uy],len=0;
      c.tiles.forEach(function(tile){len=Math.max(len,Math.hypot(tile[0]-from[0],tile[1]-from[1])*16);});
      c.dim(big?.89:.47).castPose(gold).sfx('swoosh');
      var a=M.bindCast(c,'lamp',read,{last:0,n:0,big:big,fin:false,cancel:false,ks:[],hits:[],gifts:[],span:span,
        x:from[0],y:from[1],mx:(c.cx-from[0])*16,my:(c.cy-from[1])*16,dy:c.dy,len:len||16,angle:c.ang});
      c.fx('lampWish',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,a:a,dur:s.beats[0]+1.32});
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.lamp.cancel=true;
      M.cancelCast(c);
    }
  });
});
// 각성 때에는 지니의 날개 양쪽에서 궁궐이 층층이 열린다.
function tower(g){
  poly(g,ink,[-6,0,-6,-10,-8,-12,-5,-18,0,-22,5,-18,8,-12,6,-10,6,0]);
  poly(g,jade,[-7,-12,-4,-18,0,-21,4,-18,7,-12]);
  poly(g,sea,[0,-21,4,-18,7,-12,2,-12]);
  P.rect(g,-7,-12,14,2,gold);
  for(var j=-1;j<=1;j++)oval(g,j*3.5,-5,1,2.2,gold);
  star(g,0,-22,3,white);
}
M.solo.aladdin={floor:1,delay:.1,span:1.02,
  scene:function(g,p){
    if(!p.landed&&!(p.lamp&&p.lamp.cancel))star(g,p.x-8*cos(p.a),p.y+4,4+p.h*3,gold);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cancel||v.sim.result||!a.ks.length)return;
    var q=sky(a,v,a.x*16+8,a.y*16+8);
    place(g,q.x,q.y,0,q.z);
    for(var i=-1;i<=1;i+=2){
      for(var j=0;j<2;j++){
        var h=out((t-j*.13)/.31)*(1-ramp((t-.7)/.3));
        place(g,i*(31+14*j),8-h*5,0,h*(j?.69:1.04));
        stamp(g,'tower',-9,-26,18,27,tower);g.restore();
      }
    }
    g.restore();
  }
};
})(DS);
