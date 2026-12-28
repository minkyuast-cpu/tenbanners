// 꽃향기 처방과 오래 지은 약. 세 번 누르는 향수병과 네 송이의 꽃을 짜는 유리 약틀.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,ramp=P.ramp;
var ink='#31143f',rose='#eb286c',pink='#ff91ba',peach='#ffe2be',gold='#ffbb39',white='#ffffe6';
var pine='#084854',mint='#73ffc0',blue='#82ecff',violet='#8650db';
// 첫 박자에는 같은 사람이 일반 회복과 체질 회복을 함께 받기도 한다. 향은 한 줄기만 보낸다.
function read(c,events,i){
  var a=c.press,ids=events[i].ids,b={at:c.V.gclk,heals:Object.create(null)};
  a.doses.push(b);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t)||e.t==='wiFour')break;
    if(!ids||ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)b.heals[e.id]=(b.heals[e.id]||0)+e.v;
    if(a.doses.length!==1)continue;
    if(e.t==='cleanse'&&a.big)a.clean.push(e.id);
    if(e.t==='buff'&&e.p>0&&/^(def|quick|atk)$/.test(e.s))
      a.gifts.push({id:e.id,k:e.s,buff:w.u.buffs[e.s]});
  }
  if(a.doses.length===1&&a.clean.length)c.sfx('star');
  else if(Object.keys(b.heals).length)c.sfx(a.doses.length===a.count?'heal':'water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tamayo',big),{guest:'tamayo',own:1,tier:big?5:4,
    motion:big?'네 송이를 차례로 눌러 약 짜기':'향수병에서 꽃향기 세 번 뿜기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.5:.32).castPose(big?blue:pink);
      // 가운데의 회복 숫자를 피해 넓은 쪽에 놓는다.
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,top=y-v.cam.y;
      var s=left>v.W/v.k/2?-1:1,room=s<0?left:v.W/v.k-left;
      var a=M.bindCast(c,'press',read,{x:x+Math.min(58,room-25)*s,
        y:y+(top+45>v.H/v.k?-22:24),
        s:s,big:big,count:c.S.tempo.count,on:c.on,doses:[],clean:[],gifts:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('petalPress',{a:a,dur:c.e.dur+.69});
    },cancel:M.cancelCast
  });
});
// 꽃받침은 고정하고 다섯 잎의 끝을 바깥으로 벌린다.
function bloom(g,x,y,k,h,col){
  place(g,x,y,.45*h,k);
  g.beginPath();
  for(var j=0;j<5;j++){
    g.save();g.rotate((j-2)*1.257*h);g.moveTo(0,1);
    g.bezierCurveTo(-7,-5,-3,-10,0,-7);
    g.bezierCurveTo(3,-10,7,-5,0,1);g.restore();
  }
  g.strokeStyle=ink;g.lineWidth=2;g.stroke();
  g.fillStyle=col;g.fill();
  oval(g,0,0,2.7,2.7,rose);oval(g,-.6,-.5,1.8,1.8,white);
  g.restore();
}
function bottle(g,a,n,q,k,small){
  var big=a.big,col=big?blue:pink,h=big?6*q:3*q,i;
  // 향수병은 둥근 주머니를, 약틀은 넓은 누름판을 눌러 향을 내보낸다.
  if(big){
    poly(g,ink,[-14,-7,-14,12,14,12,14,-7,17,-7,17,16,-17,16,-17,-7]);
    for(i=-1;i<=1;i+=2)B.line(g,15*i,-5,15*i,14,1.8,gold,1);
  }else{
    stroke(g,1,-8,20,-4,-10,4,ink,gold);
    oval(g,17+q*2,-3,7-q*3,6+q,ink);
    oval(g,17+q*2,-4,6-q*3,4+q,rose);
    oval(g,16+q*2,-6,3-q*2,1.6,peach);
  }
  oval(g,0,5,big?14:12,12,ink);oval(g,0,5,big?12:10,10,col);
  oval(g,0,5,big?11:9,9,ink);
  // 누르는 동안 약의 수면이 한 칸씩 내려간다.
  var level=2+(n-1+P.out(k*2))*8/a.count;
  oval(g,0,level*.5+7,big?10:8,7-level*.5,big?violet:rose);
  oval(g,0,level,8,1.8,col);
  stroke(g,-9,6,-1,-4,-5,3,white,white);
  if(!small)B.spark(g,6,5,4,white,1);
  poly(g,gold,[-10,13,10,13,12,16,-12,16]);
  poly(g,ink,[-6,-3,-6,-10,6,-10,6,-3,-13,-3,-18,-1,-18,-8,-13,-6]);
  poly(g,gold,[-5,-4,-5,-10,5,-10,5,-4,-13,-4,-17,-3,-17,-7,-13,-5]);
  place(g,0,h,0,1);
  for(i=0;i<a.count;i++){
    var r=(i-(a.count-1)/2)*(big?11:13),y=-27+.42*Math.abs(r);
    var active=i===n-1,open=i<n;
    stroke(g,0,-9,r,y,r*.16,4,pine,mint);
    bloom(g,r,y,(open?.74:.53)+(active?.32*q:0),active?.12+.88*P.out(k*2):open?1:.1,
      open?i%2?peach:pink:mint);
  }
  if(big){
    oval(g,0,-13,18,4,ink);oval(g,0,-14,17,3,gold);
    oval(g,0,-15,14,2,rose);oval(g,0,-15,8,1,peach);
  }else oval(g,0,-10,7,2,peach);
  g.restore();
}
function friend(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
function herbs(g,a,v,k){
  var i,w,h;
  for(i=0;i<a.gifts.length;i++){
    h=a.gifts[i];w=friend(v,h.id);
    if(!w||!h.buff||w.u.buffs[h.k]!==h.buff||h.buff.t<=0||h.buff.p<=0)continue;
    place(g,w.x*16+8,w.y*16+16,0,.75+k*.25);
    if(h.k==='def')poly(g,blue,[-7,-3,0,0,7,-3,5,2,0,5,-5,2]);
    else if(h.k==='atk')poly(g,pink,[-7,1,0,-7,7,1,0,-2]);
    else for(var j=0;j<2;j++)stroke(g,-9,-j*4,9,-5-j*4,2,4,gold,white);
    g.restore();
  }
}
X.kind('petalPress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.doses.length;if(a.cut||!n)return;
  var b=a.doses[n-1],small=M.compact(v),k=v.calmN?.45:ramp((v.gclk-b.at)/.5);
  var q=v.calmN?.68:Math.sin(Math.PI*k),z=small?.74:1;
  g.save();g.globalAlpha*=B.sat(7*(1-f));
  if(a.on){
    place(g,a.x,a.y,0,z);g.scale(a.s,1);bottle(g,a,n,q,k,small);g.restore();
  }
  var links=0,w,x,y;
  if(k<1){
    g.save();g.globalAlpha*=1-k*k;
    for(var id in b.heals){
      w=friend(v,id);if(!w)continue;
      x=w.x*16+8;y=w.y*16+15;
      var r=2+n*.64;
      if(a.on&&!small&&Math.hypot(x-a.x,y-a.y)<125&&links++<3)
        stroke(g,a.x-17*z*a.s,a.y-5*z,x,y,-18*a.s,r*q,rose,peach);
      stroke(g,x-10,y-5,x+10,y-5,13,r,pine,mint);
      if(!small)B.spark(g,x+9,y-7*k,r,white,1);
    }
    if(n===1)for(var i=0;i<a.clean.length;i++){
      w=friend(v,a.clean[i]);if(!w)continue;
      x=w.x*16+8;y=w.y*16+14;
      for(var s=-1;s<=1;s+=2)stroke(g,x,y,x+s*13,y-18*k,s*10,5,blue,white);
    }
    g.restore();
  }
  herbs(g,a,v,q);
  g.restore();
}});
M.solo.tamayo={floor:0,delay:.08,span:.65,
  scene:function(g,p){
    var a=p.press;if(!a||a.cut)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x,a.y+17,a.x+22*s,a.y+10,8*s,6,pine,mint);
  },
  draw:function(g,p,t){
    var a=p.press;if(!a||a.cut||a.doses.length!==a.count)return;
    // 마지막 누름판이 오르면 네 잎이 서로 엇갈려 바깥으로 흩어진다.
    for(var i=0;i<4;i++){
      var s=i%2?1:-1,r=P.out(t),x=a.x+s*(10+r*(i<2?13:17)),y=a.y-10+r*(i<2?-24:19);
      stroke(g,a.x,a.y-11,x,y,s*11,4*(1-t),violet,peach);
      place(g,x,y,s*(t*4+i),1-.55*t);
      stroke(g,0,5,0,-7,4,7,i<2?blue:pink,white);
      g.restore();
    }
  }
};
})(DS);
