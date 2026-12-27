// 순풍은 나침반 바늘을 따라 한 번에 뻗고, 폭풍은 세 번 비를 뿌린 뒤 물기둥을 일으킨다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#131537',blue='#15419c',sea='#0786c0',surf='#00decf',foam='#abfff4',white='#fcffff';
var plum='#453674',lilac='#958bff',brass='#ac4425',red='#ff4c28',gold='#ffbc37',sun='#ffffac';
// 밀려난 칸, 골드와 공격 강화는 서로 다르다. 길에 없는 아군도 가까이 있으면 힘을 얻는다.
function read(c,events,i){
  var a=c.pilot,tap=a.taps[a.taps.length-1],ids=events[i].ids||[],seen=Object.create(null);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0){
      var h=seen[e.id]={id:e.id,x:w.x*16+8,y:w.y*16+8};
      tap.hits.push(h);
    }
    if(a.end==null)continue;
    if(e.t==='knock'&&seen[e.id])seen[e.id].to=[e.x*16+8,e.y*16+8];
    if(e.t==='wiGold'&&e.id===a.id&&e.v>0)a.coins=e.n;
    if(e.t==='buff'&&e.s==='atk'&&e.p>0&&w.u.side===c.u.side)
      a.flags.push({id:e.id,b:w.u.buffs.atk});
  }
  if(!tap.hits.length)return;
  if(a.end!=null)c.boom(a.big?'thunderBig':'water').shake(a.big?.32:.14).stop(a.big?.06:.032);
  else c.sfx('water');
}
function tap(c,last){
  var a=c.pilot;
  a.taps.push({at:c.V.gclk,hits:[]});
  if(last)a.end=c.V.gclk;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('zhenghe',big),{guest:'zhenghe',tier:big?5:4,own:1,
    motion:big?'소나기 세 번 뒤 물기둥 터뜨리기':'나침반을 따라 파도 밀기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.91:.47).castPose(big?lilac:surf).sfx(big?'thunder':'swoosh');
      var o=c.e.from||[c.ux,c.uy],last=c.tiles[c.tiles.length-1]||o;
      var dx=last[0]-o[0],dy=last[1]-o[1];
      var a=M.bindCast(c,'pilot',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),len:16*Math.hypot(dx,dy),wind:c.e.dur,taps:[],coins:0,flags:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('pilotWake',{a:a,dur:a.wind+1.14});
        c.fx('pilotWind',{a:a,dur:a.wind+1.14});
      }
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});
// 네 방위는 고정하고 빨간 바늘만 겨눈 쪽으로 돈다.
function compass(g,angle,r,small){
  g.save();g.scale(r,r);
  oval(g,0,0,17,17,ink);oval(g,0,0,15,15,brass);
  oval(g,0,-1,14,14,gold);oval(g,0,0,12,12,ink);oval(g,0,0,10,10,blue);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    poly(g,gold,[-3,-6,0,-21,3,-6,0,-1]);
    poly(g,sun,[-3,-6,0,-21,0,-1]);
    if(!small)poly(g,foam,[3,0,9,-9,0,-3]);
  }
  g.rotate(angle);
  poly(g,ink,[-15,0,0,-6,22,0,0,6]);
  poly(g,white,[-13,0,0,-4,0,4]);poly(g,red,[0,-4,20,0,0,4]);
  poly(g,sun,[0,-4,20,0,1,-1]);oval(g,0,0,3,3,ink);oval(g,0,0,1.8,1.8,gold);g.restore();
}
// 물결의 폭은 판정 뒤에만 넓어진다. 좁은 지도에서는 마지막 칸에서 자른다.
X.kind('pilotWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var t=a.end==null?-1:v.gclk-a.end,d=v.calmN&&t>=0?.32:t;
  var k=out(d/.42),small=M.compact(v),z=1-ramp((t-.46)/.58);
  place(g,a.x,a.y+4,a.angle,1);
  g.globalAlpha*=z;g.scale(a.len/96,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s*(.46+.33*a.taps.length/4+.61*k));
    poly(g,ink,[0,0,7,7,28,14,53,11,81,14,96,6,96,0]);
    poly(g,a.big?plum:blue,[0,0,9,6,30,13,55,10,81,13,96,5,96,0]);
    poly(g,sea,[7,0,31,10,51,6,78,10,96,4,96,0]);
    var shift=v.calmN?0:((v.gclk-a.at)*56)%24;
    for(var i=0;i<4;i++){
      var x=i*24+shift,y=6+sin(x*.14)*3;
      place(g,x,y,0,Math.min(1,x/16,(96-x)/14));
      poly(g,surf,[0,0,-7,4,-13,2,-10,-1,-14,-4,-5,-2]);
      if(!small)poly(g,white,[0,0,-7,4,-13,2,-8,2,-6,1]);
      g.restore();
    }
    stroke(g,2,0,96,2,6,3,surf,foam);g.restore();
  }
  g.restore();
  if(t<0)return;
  var hits=a.taps[a.taps.length-1].hits;
  // 원래 칸과 목적지가 같은 막힌 적 뒤에는 물보라 꼬리가 생기지 않는다.
  for(var j=0;j<hits.length;j++){
    var h=hits[j];if(!h.to)continue;
    var dx=h.to[0]-h.x,dy=h.to[1]-h.y,len=Math.hypot(dx,dy);
    if(len<1)continue;
    place(g,h.x,h.y+6,Math.atan2(dy,dx),1);
    g.globalAlpha*=z;
    for(var side=-1;side<=1;side+=2)
      stroke(g,0,0,len,side*5,side*(12+9*k),6,surf,white);
    g.restore();
  }
}});
// 세 차례 비가 그친 뒤 구름과 물길 사이가 비틀려 하나의 기둥이 된다.
function storm(g,a,v,t,small){
  var d=v.calmN&&t>=0?.24:t,now=v.calmN?.44:v.gclk-a.at;
  var n=a.taps.length,open=out(now/.29),k=out(d/.32),twist=now*9;
  var r=a.len*(.47+.19*k),x=a.x+r*cos(a.angle),y=a.y+r*sin(a.angle);
  var h=Math.max(19,Math.min(43,y-(v.cam?v.cam.y:0)-16)),width=(.55+.45*open)*(1-.25*k);
  place(g,x,y,0,1);
  g.globalAlpha*=1-ramp((t-.28)/.42);
  if(t>=0){
    // 아래쪽은 좁고 뒤쪽 물결은 어두워 회전 방향이 읽힌다.
    poly(g,blue,[-17,-h,16,-h,4,-6,2,0,-5,0,-6,-19]);
    for(var j=0;j<5;j++){
      var b=j/5,w=5+13*b,u=sin(twist-j*1.1),lift=-h*b;
      place(g,u*3,lift,u*.23,1);
      poly(g,j%2?sea:surf,[-w-4,-7,w,-10,w+2,-4,-w,2]);
      stroke(g,-w-5,-5,w+5,-8,8,5,foam,white);g.restore();
    }
    for(var s=-1;s<=1;s+=2)
      stroke(g,0,1,s*(13+24*k),-7,-s*27,5,surf,white);
  }
  place(g,0,-h,0,width);
  // 한 덩이로 맞닿은 비구름 위쪽에만 밝은 테를 남긴다.
  g.beginPath();g.moveTo(-27,7);
  g.bezierCurveTo(-39,7,-36,-6,-26,-5);g.quadraticCurveTo(-18,-16,-10,-9);
  g.bezierCurveTo(-3,-22,13,-16,14,-10);g.quadraticCurveTo(25,-14,28,-5);
  g.bezierCurveTo(39,-4,37,8,25,7);g.quadraticCurveTo(11,12,-1,7);
  g.quadraticCurveTo(-17,12,-27,7);g.fillStyle=plum;g.fill();
  g.lineWidth=1.6;g.strokeStyle=ink;g.stroke();
  stroke(g,-12,-6,15,-6,-18,6,lilac,foam);
  stroke(g,-29,0,-10,-6,-12,4,lilac,foam);
  stroke(g,9,-5,30,0,-12,4,lilac,foam);
  stroke(g,-31,5,33,4,7,6,blue,surf);
  if(!small)stroke(g,-24,1,17,1,-6,5,ink,lilac);
  if(n>=3){
    poly(g,ink,[2,-9,-9,5,-2,5,-6,15,12,-1,5,-1,10,-9]);
    poly(g,sun,[3,-8,-7,4,-1,4,-5,14,9,0,2,0,8,-8]);
  }
  g.restore();g.restore();
  if(!n||t>=0)return;
  for(var l=Math.max(0,n-(small?1:2));l<n;l++){
    var tap=a.taps[l],f=v.calmN?.3:sat((v.gclk-tap.at)/.26);
    if(f>=1)continue;
    for(var m=0;m<tap.hits.length;m++){
      var p=tap.hits[m],bend=(l-1)*7;
      stroke(g,p.x+bend,p.y-h*(1-f),p.x,p.y+4,bend,4*(1-f),surf,white);
      B.spark(g,p.x,p.y+4,6*(1-f),foam,1);
    }
  }
}
function prizes(g,a,v,t,small){
  var d=v.calmN?.36:t,k=out(d/.51);
  g.save();g.globalAlpha*=1-ramp((t-.67)/.36);
  for(var i=0;i<a.flags.length;i++){
    var f=a.flags[i],w=v.vu[f.id];
    if(!w||w.gone||w.u.dead||w.u.veil||!f.b||f.b.t<=0||w.u.buffs.atk!==f.b)continue;
    place(g,w.x*16+8,w.y*16-2-8*k,0,.83);
    poly(g,ink,[-8,4,0,-5,8,4,0,2]);poly(g,gold,[-6,3,0,-3,6,3,0,0]);
    if(!small)poly(g,sun,[-5,2,0,-3,0,0]);g.restore();
  }
  for(var j=0;j<a.coins;j++){
    var x=15*j-7.5*(a.coins-1);
    place(g,a.x+x*k,a.y-9-26*sin(d*pi)-5*k,0,1);
    g.scale(.34+.66*Math.abs(cos(11*d+j)),1);
    oval(g,0,0,5,6,ink);oval(g,0,0,4,5,gold);oval(g,0,0,2,3,brass);
    if(!small)B.spark(g,-2,-3,3,sun,1);g.restore();
  }
  g.restore();
}
X.kind('pilotWind',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.end==null?-1:v.gclk-a.end,small=M.compact(v);
  if(a.big)storm(g,a,v,t,small);
  else{
    var k=out((v.calmN&&t>=0?.2:t)/.43);
    var turn=t<0&&!v.calmN?1-ramp((v.gclk-a.at)/a.wind):0;
    place(g,a.x,a.y-3,0,1);
    g.globalAlpha*=1-ramp((t-.25)/.41);
    g.rotate(a.angle);g.translate(Math.min(14,a.len)*(1-k)+a.len*k,0);
    for(var s=-1;s<=1;s+=2)stroke(g,-a.len*k,s*3,1,0,s*24,7,sea,foam);
    g.rotate(-a.angle);compass(g,a.angle-turn*pi,.71+.24*k,small);
    g.restore();
  }
  if(t<0)return;
  var hits=a.taps[a.taps.length-1].hits;
  var lift=v.calmN?.46:sat(t/.43);
  if(t<.43)for(var j=0;j<hits.length;j++){
    var h=hits[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    B.spark(g,w.x*16+8,w.y*16+9,9*(1-lift),a.big?sun:foam,1-lift);
  }
  prizes(g,a,v,t,small);
}});
// 비구름 아래에서 모인 바람이 마지막 박자 뒤에 양쪽으로 갈라진다.
M.solo.zhenghe={floor:0,delay:.04,span:.93,
  scene:function(g,p){
    var a=p.pilot;if(!a||a.cut||p.landed)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,0,0,a.len,0,0,2,gold,sun);
    for(var i=1;i<=3;i++){
      var x=a.len*i/4;
      poly(g,foam,[x-4,-4,x+2,0,x-4,4,x-1,0]);
    }
    g.restore();
  },
  draw:function(g,p,t){
    var a=p.pilot;if(!a||a.cut||a.end==null)return;
    var u=out(t),x=a.len*(.45+.21*u);
    place(g,a.x,a.y+5,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,a.len,0,s*(29+36*u),8,blue,foam);
      for(var j=0;j<3;j++){
        var r=x+(j-1)*16;
        stroke(g,r,0,r+8,s*(14+19*u),-12*s,4,sea,white);
      }
    }
    g.restore();
  }
};
})(DS);
