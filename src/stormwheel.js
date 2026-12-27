// 토르. 던진 망치는 적 사이만 튕긴다. 젖은 적에게서 동료에게 샌 번개는 별개의 짧은 가지다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#141633',bronze='#b65222',gold='#ffb328',ivory='#fff6bc',cyan='#65f9ff',blue='#1562ec',violet='#7327d5';
function seat(v,id){
  var w=v.vu[id];
  if(w&&!w.u.veil&&!w.gone)return {id:id,x:w.x*16+8,y:w.y*16+8};
}
function read(c,evs,i){
  var a=c.storm,v=c.V,ids=evs[i].ids||[],e;
  a.mark=v.gclk;
  // 주 대상이 사라지면 빈 땅에서 회수한다. 연쇄의 순서는 거리로 짐작하지 않는다.
  while(++i<evs.length){
    e=evs[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&ids.indexOf(e.id)>=0&&!a.route.length){
      var first=seat(v,e.id);if(first)a.route.push(first);
    }
    if(e.t!=='chain'||e.id!==a.id)continue;
    var from=seat(v,e.a),to=seat(v,e.b);
    if(!from||!to)continue;
    if(v.vu[e.b].u.side===c.u.side)a.wet.push([from,to]);
    else{
      if(!a.route.length)a.route.push(from);
      a.route.push(to);
    }
  }
  a.back=Math.max(0,a.route.length-1)*a.step+(a.big?.16:.07);
  if(a.route.length){
    c.light(c.cx,c.cy,a.big?42:27,a.big?cyan:gold,.63,.37);
    c.boom(a.big?'thunderBig':'slam').shake(a.big?.23:.11).stop(a.big?.046:.026);
    if(a.route.length>1)c.at(a.step,function(){c.sfx('zap');});
  }
  c.at(a.back,function(){c.sfx('swoosh');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('thor',big),{tier:big?5:4,guest:'thor',own:1,
    motion:big?'천둥 바퀴를 깨고 망치 회수':'튀어 오른 망치 되받기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var d=c.S.beats[0];
      c.dim(big?1.1:.58).castPose(big?cyan:gold).sfx('whirl');
      var a=M.bindCast(c,'storm',read,{big:big,wind:d,step:big?.079:.094,
        x:c.ux*16+8,y:c.uy*16+8,aim:{x:c.cx*16+8,y:c.cy*16+8},
        route:[],wet:[]});
      if(c.on||c.vis(c.cx,c.cy))c.fx('stormHammer',{a:a,dur:d+1.32});
    },
    beat:function(c){c.storm.aim={x:c.cx*16+8,y:c.cy*16+8};},
    // 기본 연쇄 그림 대신 read에서 원점과 도착점을 함께 받는다.
    chain:function(){},
    cancel:M.cancelCast
  });
});
function hammer(g,x,y,r,s,big){
  place(g,x,y,r,s);
  var h=big?cyan:ivory,c=big?blue:bronze;
  poly(g,ink,[-2,2,2,2,2,13,3,15,0,17,-3,15,-2,13]);
  g.fillStyle=bronze;g.fillRect(-1.2,2,2.4,12);
  g.fillStyle=gold;for(var j=5;j<15;j+=3)g.fillRect(-1.6,j,3.2,1);
  poly(g,ink,[-13,-6,-9,-9,-4,-7,0,-10,4,-7,9,-9,13,-6,12,4,8,7,4,5,0,7,-4,5,-8,7,-12,4]);
  for(var k=0;k<2;k++){
    g.scale(-1,1);
    poly(g,c,[0,-5,9,-7,11,-5,10,4,7,5,0,3]);
    poly(g,h,[0,-5,9,-7,11,-5,10,2,8,-4,2,-3]);
    poly(g,gold,[7,-6,9,-6,8,5,6,4]);
    poly(g,ink,[2,-2,6,-3,4,1,6,3,2,2]);
  }
  poly(g,ink,[0,-9,6,-1,0,6,-6,-1]);
  poly(g,gold,[0,-7,4,-1,0,4,-4,-1]);
  poly(g,h,[0,-6,1,0,-1,3,-2,-2]);
  g.restore();
}
// 한 경로를 따라 두 겹으로 이은 전광. 잔가지의 끝은 같은 칸에 고정한다.
function spark(g,a,b,hue,w){
  var dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
  var x=a.x+dx*.45-dy*4/l,y=a.y+dy*.45+dx*4/l;
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(x,y);g.lineTo(a.x+dx*.56+dy*3/l,a.y+dy*.56-dx*3/l);
  g.lineTo(b.x,b.y);g.lineWidth=w;g.strokeStyle=hue;g.stroke();
  g.lineWidth=w*.38;g.strokeStyle=ivory;g.stroke();
}
function flight(g,a,v){
  var big=a.big,h=big?cyan:gold,calm=v.calmN,z=seat(v,a.id)||a;
  var t=v.gclk-a.at,b=a.aim,phase=sat(t/a.wind),u=big?ramp((phase-.48)/.52):phase;
  var x,y,r;
  if(a.mark==null){
    if(calm)u=0;
    x=a.x+(b.x-a.x)*u;
    y=a.y+(b.y-a.y)*u-((calm?17:big?19+sin(pi*phase)*11:13)*(1-u));
    r=calm?-.4:(big?3.6:1.6)*pi*phase;
    if(!calm)stroke(g,a.x,a.y,x,y,-18,5,ink,h);
    hammer(g,x,y,r,big?1.17:.81,big);
    return;
  }
  var d=v.gclk-a.mark,Q=a.route,n=Q.length,last=n?Q[n-1]:b;
  var ret=sat((d-a.back)/(big?.4:.27));
  if(ret>=1){
    var fade=sat(1-(d-a.back-(big?.4:.27))/.18);
    if(fade&&z!==a)B.spark(g,z.x,z.y-9,9*fade,h,fade);
    return;
  }
  var hop=d/a.step,i;
  if(n&&d<.32&&!calm){
    var f=1-ramp(d/.32);
    g.save();g.globalAlpha*=f;
    stroke(g,a.x,a.y-3,Q[0].x,Q[0].y,-25,9*f,big?blue:bronze,h);
    spark(g,a,Q[0],big?violet:bronze,big?6:4);
    B.spark(g,Q[0].x,Q[0].y,24*f,ivory,.87);
    g.restore();
  }
  if(d<.33)for(i=0;i<a.wet.length;i++)spark(g,a.wet[i][0],a.wet[i][1],'#ff526b',2.6);
  g.save();g.globalAlpha*=.89*(1-ret);
  for(i=1;i<n;i++)if(calm||hop>=i-1)spark(g,Q[i-1],Q[i],big?blue:bronze,3);
  g.restore();
  if(calm){hammer(g,z.x,z.y-18,-.36,.78,big);return;}
  if(d>=a.back){
    u=ramp(ret);
    x=last.x+(z.x-last.x)*u;y=last.y+(z.y-last.y-8)*u-(big?30:21)*sin(pi*ret);
    stroke(g,last.x,last.y,x,y,28*ret,7*(1-ret),big?violet:bronze,h);
    r=pi*(-.4-ret*2+Math.max(0,n-1)*(1-ret));
  }else{
    i=Math.floor(hop);u=hop-i;
    var from=Q[i]||last,to=Q[i+1]||last;
    x=from.x+(to.x-from.x)*u;y=from.y+(to.y-from.y)*u-9*sin(pi*u)*(i<n-1?1:0);
    r=(Math.min(hop,Math.max(0,n-1))-.4)*pi;
    if(n)B.spark(g,from.x,from.y,11*(1-u),h,.87);
  }
  hammer(g,x,y,r,big?.97:.75,big);
}
X.kind('stormHammer',{L:1,draw:function(g,p,f,time,v){
  if(p.a.cut)return;
  g.save();try{flight(g,p.a,v);}finally{g.restore();}
}});
// 바퀴의 여섯 이가 안으로 잠겼다가 적을 잇는 번개를 따라 따로 흩어진다.
function wheel(g,x,y,t,split){
  place(g,x,y,t,1);
  var r=23+split*15;
  B.glow(g,0,0,r+17,blue,.78);
  g.beginPath();
  for(var i=0;i<6;i++){
    g.rotate(pi/3);g.moveTo(0,0);g.lineTo(r*.43,6);
    g.lineTo(r*.59,0);g.lineTo(r-1,4);g.lineTo(r,0);
    g.lineTo(r-4,-11);g.lineTo(r*.65,-13);g.lineTo(r*.5,-r*.866);
  }
  g.lineWidth=4;g.strokeStyle=blue;g.stroke();g.lineWidth=1.3;g.strokeStyle=cyan;g.stroke();
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    place(g,23+split*15,0,split*.9,1);
    poly(g,ink,[0,-16,11,-10,14,5,9,13,-2,9,2,2,-8,-5,3,-3]);
    poly(g,violet,[3,-12,10,-8,12,5,8,10,2,8,6,1,-4,-4,5,0]);
    poly(g,cyan,[3,-12,10,-8,12,5,8,-5,4,-5]);
    poly(g,ivory,[0,-4,9,0,3,8,5,2]);
    g.restore();
  }
  g.restore();
}
M.solo.thor={floor:1,delay:0,span:.9,
  scene:function(g,p){
    var a=p.storm;if(!a||a.cut)return;
    if(!p.aw){
      // 착지점 양쪽의 쇠 조각이 모였다가 망치가 닿으면 바닥을 긁으며 튄다.
      var d=p.t-p.stop,f=ramp(d/.23);
      if(d>=.23||p.landed&&!a.route.length)return;
      var b=p.landed?a.route[0]:a.aim;
      place(g,b.x,b.y,0,1);
      g.globalAlpha*=(1-f)*out(p.h*2);
      g.scale(1,.56);
      for(var i=0;i<2;i++){
        g.scale(-1,1);
        var x=6+9*(1-p.h)+13*f;
        poly(g,ink,[x+5,-9,x,0,x+5,9,x-1,7,x-5,0,x-1,-7]);
        poly(g,gold,[x+2,-7,x-1,0,x+2,7,x-4,0]);
      }
      g.restore();return;
    }
    if(p.t-p.stop>.11)return;
    if(p.landed)g.globalAlpha*=1-sat((p.t-p.stop)/.11);
    place(g,p.tx,p.ty,p.h*1.5,out(p.h*2));
    wheel(g,0,0,0,1-p.h);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.storm;if(!a||a.cut||!a.route.length)return;
    var b=a.route[0],k=ramp((t-.29)/.58);
    g.globalAlpha*=1-k;wheel(g,b.x,b.y,1.5+t*2.8,k);
  }
};
})(DS);
