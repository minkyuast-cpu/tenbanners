// 행주산성. 무거운 돌을 받친 행주치마가 펴지며 차례로 돌을 날린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#18112c',slate='#3a4162',stone='#838da6',silver='#cde1ec',ivory='#fff6d5';
var red='#d82c22',orange='#ff7518',gold='#ffce42',navy='#133b83',blue='#2084cf',ice='#8cffff';
var lead=.42;
// 예고부터 셈에 쓰는 박자표로 탄도를 잡되 착탄과 파편은 실제 사건이 올 때만 보인다.
function sling(c,big){
  if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
  var v=c.V,b=c.S.beats,t=c.S.tempo,plan=[],o=c.e.from||[c.ux,c.uy];
  for(var i=0;i<b.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,bi:i,sub:j,at:b});
    plan.push(c.e.fall+(part?part.at:b[i]));
  }
  var s=c.dx<0?-1:1,cam=v.cam,w=v.W/v.k||176,h=v.H/v.k||104;
  var x=o[0]*16+8,y=o[1]*16+8;
  var a=c.apron={big:big,s:s,plan:plan,at:v.gclk,mark:v.gclk,taps:[],def:[],slow:[],loss:[],cut:false,fin:false,
    x:Math.max(cam.x+29,Math.min(cam.x+w-29,x-17*s)),y:Math.max(cam.y+19,Math.min(cam.y+h-23,y-38)),
    tx:c.cx*16+8,ty:c.cy*16+8,top:cam.y,tiles:c.tiles};
  c.readBeat=read;
  c.dim(.39).castPose(big?gold:ice).sfx('charge');
  a.cast=c.v&&c.v.cast;
  (v.scenes||[]).forEach(function(p){if(p.qid===c.qid&&p.caster===c.u.id)p.apron=a;});
  c.fx('apronFort',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:c.e.dur+1});
  c.fx('apronStones',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:c.e.dur+1.2});
}
function tap(c,last){
  var a=c.apron;
  a.mark=c.V.gclk;a.fin=last;
  a.taps.push({at:a.mark,hits:[]});
}
function read(c,events,i){
  var a=c.apron,n=a.taps.length,tap=a.taps[n-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i],w=c.V.vu[e.id];
    if(M.beatBoundary(e.t))break;
    if(!w||w.u.veil||w.gone)continue;
    // 마지막 돌이 닿을 때 권율이 움직였다면 새 자리 둘레에서 방어가 오른 사람만 고른다.
    if(a.fin&&e.t==='buff'&&e.s==='def'&&e.p>0&&w.u.side===c.u.side)
      a.def.push({id:e.id,b:w.u.buffs.def});
    if(ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+12]);
    if(a.fin&&e.t==='status'&&e.s==='slow'&&w.u.st.slow)a.slow.push({id:e.id,b:w.u.st.slow});
    if(a.fin&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
  if(!tap.hits.length)return;
  if(a.fin)c.boom('quakeHit').light(c.cx,c.cy,33,a.big?gold:silver,.57,.3).shake(a.big?.32:.23).stop(.046);
  else if(!a.big||n%2)c.sfx('slam');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gwonyul',big),{guest:'gwonyul',own:1,tier:big?5:4,
    motion:big?'붉은 천에서 불붙은 돌 열두 개 날리기':'행주치마로 돌 여섯 개 날리기',
    cast:function(c){sling(c,big);},
    beat:function(c,i,last){tap(c,last);},pulse:function(c){tap(c,false);},
    cancel:function(c){c.apron.cut=true;M.cancelPose(c,c.apron);}
  });
});
function block(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function rock(g,x,y,r,ang,hot){
  place(g,x,y,ang,r/7);
  poly(g,ink,[-8,-1,-5,-6,1,-8,7,-4,8,2,4,7,-4,7,-7,4]);
  poly(g,slate,[-7,-1,-4,-5,1,-7,6,-4,7,2,3,6,-4,6]);
  poly(g,hot?orange:stone,[-6,-1,-4,-5,1,-7,6,-4,3,-1,1,4,-5,2]);
  poly(g,hot?gold:silver,[-6,-1,-4,-5,1,-7,4,-5,-1,-3,-2,-1]);
  if(hot)poly(g,ivory,[5,-5,1,0,4,0,0,6,1,2,-1,1]);
  g.restore();
}
// 성가퀴는 어두운 면부터 쌓아 올리고 그 뒤쪽에서 천을 펼친다.
function wall(g,big,small){
  block(g,-23,0,46,12,ink);
  var c=big?navy:slate,h=big?gold:silver;
  for(var i=-2;i<=2;i++){
    var x=i*9;
    block(g,x-4,1,8,5,stone);block(g,x-4,7,8,4,c);
    block(g,x-4,-5,8,7,ink);block(g,x-3,-4,6,5,c);block(g,x-3,-4,6,1.7,h);
    if(!small)block(g,x-1,-2,2,2,ink);
  }
  block(g,-23,3,46,1.5,h);
}
function apron(g,big,lift,fill,small,phase){
  var d=8-9*lift,c=big?red:navy,h=big?gold:ice;
  for(var j=-1;j<=1;j+=2){
    var x=j*19;
    B.line(g,x,-9,x,13,3.7,ink,1);B.line(g,x,-9,x,12,1.6,gold,1);
    stroke(g,x,-8,j*28,2+sin(phase+j)*3,j*6,6,c,h);
    oval(g,x,-9,2,2,ink);oval(g,x,-9,1.2,1.2,ivory);
  }
  g.beginPath();g.moveTo(-19,-7);g.quadraticCurveTo(0,d-10,19,-7);
  g.lineTo(13,d+5);g.quadraticCurveTo(0,d+12,-13,d+5);g.closePath();
  g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(-17,-6);g.quadraticCurveTo(0,d-9,17,-6);
  g.lineTo(12,d+4);g.quadraticCurveTo(0,d+10,-12,d+4);g.closePath();
  g.fillStyle=c;g.fill();
  for(var i=0;i<fill;i++){
    var k=i===3?0:(i-(Math.min(3,fill)-1)/2)*9;
    rock(g,k,d*.45-6-(i===3?6:0),5.4,i*.7,big);
  }
  g.beginPath();g.moveTo(-18,-7);g.quadraticCurveTo(1,d+9,18,-7);
  g.lineTo(13,d+3);g.quadraticCurveTo(-1,d+12,-13,d+3);g.closePath();
  g.fillStyle=ivory;g.fill();
  stroke(g,-18,-7,18,-7,2*(d+7)*.58,3,c,h);
  for(j=-1;j<=1;j+=2){
    stroke(g,j*16,-4,j*7,d+6,j*4,3,c,h);
    if(!small)stroke(g,j*10,1,j*4,d+6,0,1.7,c,h);
  }
}
X.kind('apronFort',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var still=v.calmN,t=v.gclk-a.at,d=v.gclk-a.mark,small=M.compact(v);
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.16)/.44);
    place(g,a.x,a.y+11+(still?0:9*(1-out(t/.28))),0,1);
    wall(g,a.big,small);g.restore();
    if(!a.taps.length)return;
    var k=still?.42:out(d/.32),r=5+11*k;
    g.globalAlpha*=1-k;
    for(var i=0;i<a.tiles.length;i++){
      var e=a.tiles[i],x=e[0]*16+8,y=e[1]*16+13;
      if(small&&i%2)continue;
      stroke(g,x-r*.43,y,x+r*.46,y-2,i%2?-3:3,3,ink,a.big?orange:silver);
    }
  }finally{g.restore();}
}});
// 얼어붙은 발과 떨어진 게이지, 방어가 오른 아군은 서로 독립이다.
function traces(g,a,v,d){
  var still=v.calmN,h=still?1:out(d/.3);
  for(var j=0;j<3;j++){
    var list=j===0?a.slow:j===1?a.loss:a.def;
    for(var i=0;i<list.length;i++){
      var q=list[i],w=v.vu[q.id];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      if(j!==1&&(!q.b||q.b.t<=0||(j?w.u.buffs.def:w.u.st.slow)!==q.b))continue;
      var named=v.sel===q.id&&!v.skillPreview;
      place(g,w.x*16+(named?18:8),w.y*16+(named?10:15),0,named?.78:1);
      if(j===0){
        for(var s=-1;s<=1;s+=2){
          place(g,s*6,0,-s*.24,1);
          poly(g,ink,[-3,3,-3,-2,1,-6,4,3]);poly(g,ice,[-2,2,-2,-1,1,-4,2,2]);g.restore();
        }
      }else if(j===1){
        g.translate(0,-2+4*h);g.scale(1,.55+.45*Math.min(1,q.n/30));
        poly(g,ink,[-6,-4,0,-1,6,-4,5,1,0,5,-5,1]);poly(g,gold,[-4,-2,0,0,4,-2,0,3]);
      }else{
        g.translate(0,2-4*h);g.scale(.34,.52);
        wall(g,true,true);
      }
      g.restore();
    }
  }
}
function flight(g,a,i,k,small){
  var s=a.s,x=a.x+s*(i%3-1)*6,y=a.y-4,tx=a.tx+s*(i%3-1)*9,ty=a.ty+4;
  var height=Math.min(28+i%3*6,Math.max(6,Math.min(y,ty)-a.top-7+Math.abs(ty-y)*.21));
  var px=x+(tx-x)*k,py=y+(ty-y)*k-4*height*k*(1-k);
  var angle=Math.atan2(ty-y-4*height*(1-2*k),tx-x);
  var r=(i===a.plan.length-1?7:4.8)+sin(pi*k)*1.25;
  place(g,px,py,angle,1);
  if(a.big){
    poly(g,red,[1,-r,-9,-r*.8,-20,-6,-14,-2,-24,1,-15,3,-17,6,2,r]);
    stroke(g,-21,0,3,1,1,8,orange,gold);
    stroke(g,-14,-3,0,2,2,4,gold,ivory);
  }else stroke(g,-18,1,2,0,-2,4,blue,ice);
  if(!small)stroke(g,-10,r+1,2,r,1,2,silver,ivory);
  rock(g,0,0,r,i+5*k*s,a.big);g.restore();
}
function debris(g,a,tap,v,small){
  var t=(v.gclk-tap.at)/.25;if(t>=1)return;
  var k=v.calmN?.28:out(t);
  for(var i=0;i<tap.hits.length;i++){
    var h=tap.hits[i];
    place(g,h[0],h[1],0,1);
    g.globalAlpha*=1-ramp(t);
    stroke(g,-9,0,9,0,3,4,ink,a.big?gold:ice);
    B.spark(g,0,-1,7*(1-k),ivory,1);
    if(!small)for(var j=-1;j<=1;j+=2)rock(g,j*(3+6*k),-8*sin(pi*t),2.5-k,j*(i+k*5),a.big);
    g.restore();
  }
}
X.kind('apronStones',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,n=a.taps.length,still=v.calmN,small=M.compact(v);
  var sent=0,lift=0,i;
  for(i=0;i<a.plan.length;i++){
    var diff=t-a.plan[i]+lead;
    if(diff>=0)sent++;
    lift=Math.max(lift,1-ramp(Math.abs(diff)/.09));
  }
  var group=a.big?4:2,fill=sent===a.plan.length?0:group-sent%group;
  g.save();
  try{
    place(g,a.x,a.y,0,1);
    if(a.fin)g.globalAlpha*=1-ramp((d-.12)/.41);
    g.scale(a.s*(still?1:.57+.43*out(t/.22)),1);
    apron(g,a.big,still?.3:lift,fill,small,still?0:t*11);g.restore();
    if(!still)for(i=n;i<sent;i++)flight(g,a,i,Math.min(.98,1+(t-a.plan[i])/lead),small);
    for(i=Math.max(0,n-(small?1:2));i<n;i++)debris(g,a,a.taps[i],v,small);
    if(a.fin){
      g.globalAlpha*=1-ramp((d-.71)/.43);
      traces(g,a,v,d);
    }
  }finally{g.restore();}
}});
// 마지막 돌을 비운 자리. 천의 두 끝이 펴지고 돌이 단마다 쌓여 산성이 된다.
M.solo.gwonyul={floor:1,delay:.19,span:1.18,
  scene:function(g,p){
    var a=p.apron;if(!a||a.cut||p.landed||a.taps.length)return;
    for(var i=-1;i<=1;i+=2)stroke(g,a.tx+10*i,a.ty+2,a.tx+i*(18-6*p.h),a.ty-4,i*4,3,ink,a.big?gold:ice);
  },
  draw:function(g,p,t){
    var a=p.apron;if(!a||a.cut||!a.fin)return;
    var k=out(t/.48),wind=sin(10*t);
    place(g,a.x,a.y-8,0,1);g.scale(a.s,1);
    for(var i=0;i<2;i++){
      var h=out((t-i*.16)/.44);
      place(g,(i?1:-1)*23*(1-h),19-i*9+8*(1-h),0,(1-i*.28)*h);
      wall(g,true,false);g.restore();
    }
    var y=10-k*21;
    B.line(g,-4,9,-4,y,3,ink,1);B.line(g,-4,9,-4,y,1.4,gold,1);
    place(g,-4,y,0,k);
    poly(g,ink,[0,-1,12,-3,26,wind*2,19,6,26,11+wind,12,8,0,11]);
    poly(g,red,[0,0,12,-2,23,wind*2,17,6,23,10+wind,12,7,0,10]);
    stroke(g,0,4,20,4+wind,-2,4,gold,ivory);
    g.restore();g.restore();
  }
};
})(DS);
