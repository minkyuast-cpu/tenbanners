// 위로 걷어 올린 철구와 아래로 돌린 손도끼. 기본은 중간에 다른 적을 겨눌 수 있고 각성은 마지막 한 타만 무겁다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out,sat=B.sat,pi=Math.PI;
var ink='#181128',steel='#495478',blue='#208ed4',ice='#97ebff',white='#ffffeb',gold='#ffbf49';
var wine='#8c1e34',red='#ec3325',fire='#ff791b',sun='#ffeb65';
// 두 타 사이에 무기를 거두는 길이만 미리 잰다. 맞는 순간과 다음 표적은 반드시 사건에서 읽는다.
function schedule(s){
  var list=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,at:s.beats,bi:i,sub:j});
    list.push(part?part.at:s.beats[i]);
  }
  return list;
}
function read(c,events,i){
  var a=c.orbit,e=events[i],last=e.last,b={id:(e.ids||[])[0],at:c.V.gclk,axe:a.taps.length%2===1,hit:false};
  a.taps.push(b);a.tid=b.id;
  if(last)a.end=b.at;
  var w=c.V.vu[b.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    if(e.id!==b.id)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'){
      b.hit=true;b.heavy=!!e.heavy;b.x=w.x*16+8;b.y=w.y*16+7;
      a.hits++;
    }
    if(!last)continue;
    if(e.t==='status'&&e.s==='burn')a.burn=w.u.st.burn;
    if(e.t==='knock'&&!e.pull&&(w.tx!==e.x||w.ty!==e.y))
      a.push={x:w.tx,y:w.ty,tx:e.x,ty:e.y};
  }
  if(!b.hit)return;
  if(last)c.boom(b.heavy?'quakeHit':'slam').shake(b.heavy?.32:.16).stop(b.heavy?.068:.036);
  else if(a.hits%4===1)c.sfx(b.axe?'slash':'hook');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gyomei',big),{guest:'gyomei',tier:big?5:4,own:1,
    motion:big?'달군 철구와 도끼로 마지막 한 번에 내리치기':'철구와 도끼로 번갈아 열 번 치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.48:.3).castPose(big?fire:ice);
      var from=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'orbit',read,{big:big,tid:M.castTarget(c),plan:schedule(c.S),taps:[],hits:0,
        x:from[0]*16+8,y:from[1]*16+7,tx:c.cx*16+8,ty:c.cy*16+7});
      c.fx('ironOrbit',{a:a,x:from[0],y:from[1],x1:c.cx,y1:c.cy,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});
// 등과 날이 다른 방향으로 뻗은 손도끼. 휘어진 날 아래 한 단을 비워 무게가 앞에 실리게 한다.
function axe(g,hot){
  var c=hot?red:blue,h=hot?sun:ice;
  poly(g,ink,[-5,-12,1,-11,-1,17,-8,22,-9,16,-6,9]);
  poly(g,wine,[-4,-10,0,-10,-2,16,-7,20,-7,16,-5,10]);
  B.line(g,-2,-9,-4,14,1.5,gold,1);
  for(var i=0;i<3;i++)B.line(g,-7,6+i*3,-2,8+i*3,1.2,h,1);
  poly(g,ink,[-11,-10,-4,-8,4,-9,12,-14,16,-6,15,5,8,13,3,7,4,1,-4,-3,-12,-2]);
  poly(g,steel,[-10,-8,-3,-6,4,-8,11,-12,14,-5,13,5,8,11,5,7,6,0,-3,-4,-10,-3]);
  poly(g,c,[-1,-5,11,-10,13,-2,11,6,6,6,8,0]);
  poly(g,h,[11,-12,15,-5,14,5,8,11,11,3,12,-5]);
  poly(g,white,[11,-12,15,-5,14,5,13,-3]);
  poly(g,gold,[-10,-8,-7,-7,-8,-4,-11,-3]);
  oval(g,-2,-5,3,3,ink);oval(g,-2,-5,1.8,1.8,gold);
}
// 철구의 여섯 쐐기와 안쪽 틈은 같은 축으로 돈다. 달군 쐐기는 끝보다 뿌리부터 밝아진다.
function weight(g,hot,spin,small){
  var c=hot?red:blue,h=hot?sun:ice;
  place(g,0,0,spin,1);
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    poly(g,ink,[6,-5,16,-1,16,1,6,5]);
    poly(g,h,[8,-3,15,0,8,2]);poly(g,c,[8,0,15,0,8,2]);
  }
  oval(g,0,0,11,11,ink);oval(g,0,0,9.5,9.5,hot?wine:steel);
  for(j=0;j<3;j++){
    g.rotate(2*pi/3);
    poly(g,c,[0,-3,8,-5,10,0,8,4,1,2]);
    poly(g,h,[0,-1,10,0,7,2,0,1]);
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,3.2,3.2,hot?sun:gold);
  g.restore();
  if(!small)stroke(g,-9,0,0,-9,-5,4,h,white);
}
// 고리의 앞면과 옆면을 번갈아 잇는다. 작은 화면에서는 바깥 테와 빛나는 마디만 남긴다.
function chain(g,x,y,bend,hot,small){
  var d=Math.hypot(x,y),n=Math.min(16,Math.ceil(d/5)),h=hot?gold:ice;
  if(d<2)return;
  place(g,0,0,Math.atan2(y,x),1);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d/2,bend,d,0);
  g.strokeStyle=ink;g.lineWidth=3.6;g.stroke();
  g.strokeStyle=hot?red:steel;g.lineWidth=1.7;g.stroke();
  if(small){
    g.setLineDash([2.6,2]);g.strokeStyle=h;g.stroke();
  }else for(var i=0;i<n;i++){
    var t=(i+.5)/n;
    place(g,t*d,2*bend*t*(1-t),Math.atan2(2*bend*(1-2*t),d),1);
    if(i%2)B.line(g,-3,0,3,0,1.8,h,1);
    else{
      oval(g,0,0,4,3,ink);oval(g,0,-.25,3.2,2.1,h);oval(g,0,0,1.9,1.1,ink);
    }
    g.restore();
  }
  g.restore();
}
function swing(g,a,d,n,f,t,lower,small,still,short){
  var last=t>=0,b=a.taps[n-1],s=lower?1:-1,wind=a.big&&n===a.plan.length-1;
  var active=b&&b.axe===lower,clash=last&&b.heavy,hot=a.big&&a.hits>=(lower?2:1);
  var q=active?1-ramp(f):ramp(f);
  if(!n)q=lower?0:ramp(f);
  if(wind)q=active?1-ramp(f*2.7)+ramp((f-.5)*2):ramp((f-.5)*2);
  if(last)q=clash||active?1-ramp((t-.07)/.28):0;
  if(still)q=last?.86:.56;
  var z=(small?.65:.82)*(clash?1.21:1),reach=Math.max(d-12*z,d*.56);
  // 짧은 기술 구경 창에서는 되돌아오는 도끼가 아래 테두리에 닿기 전에 걷는다.
  var lift=wind?(lower?26:33):23;
  if(lower&&short)lift=clash?7:wind?19:17;
  var x=reach-(1-q)*(reach*.52+4),y=s*((clash||still?12:4)*z+(1-q)*lift);
  var rot=lower?-.12-.86*(1-q):0;
  var cx=lower?x-z*(6*Math.cos(rot)+17*Math.sin(rot)):x;
  var cy=lower?y+z*(17*Math.cos(rot)-6*Math.sin(rot)):y;
  if(!small){
    var tail=s*(lift+5);
    stroke(g,reach*.34,tail,x+8*z,y,-tail*.5,5+q*4,hot?red:blue,hot?sun:ice);
  }
  // 사슬 가운데는 얼굴보다 앞쪽, 손에 걸쳐 둔다.
  place(g,6,2,0,1);
  chain(g,cx-6,cy-2,s*(4+12*(1-q)),hot,small);g.restore();
  place(g,x,y,rot,z);
  if(lower)axe(g,hot);else weight(g,hot,still?0:(n+f)*.65,small);
  g.restore();
}
function visible(w){return w&&!w.gone&&!w.u.dead&&!w.u.veil;}
function burning(w,a){return visible(w)&&a.burn&&a.burn.t>0&&w.u.st.burn===a.burn;}
function embers(g,w,t,still){
  place(g,w.x*16+8,w.y*16+11,0,1);
  for(var j=-1;j<=1;j++){
    var x=j*7,h=still?11:12+4*Math.sin(14*t+j*2);
    poly(g,wine,[x-5,2,x-3,-6,x-4,-h,x+1,-6,x+3,-9,x+5,0,x,4]);
    poly(g,fire,[x-4,1,x-2,-5,x-3,-h+2,x+2,-4,x+3,0,x,3]);
    poly(g,sun,[x-2,1,x-1,-6,x+2,1]);
  }
  g.restore();
}
// 발이 지나간 길이만큼만 두 줄로 돌이 일어난다. 다음 걸음은 따라가지 않는다.
function skid(g,p,w,t,hot){
  var dx=p.tx-p.x,dy=p.ty-p.y,len=Math.hypot(dx,dy);
  var d=16*len*sat(((w.x-p.x)*dx+(w.y-p.y)*dy)/(len*len));
  if(d<3)return;
  place(g,p.x*16+8,p.y*16+14,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((t-.19)/.21);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,2*s,d,3*s,s*3,4,ink,hot?fire:ice);
    for(var x=3;x<d;x+=8){
      var y=s*(4+(x%3));
      poly(g,ink,[x-3,y,x-1,y+s*4,x+2,y+s*2,x+1,y]);
      poly(g,hot?gold:ice,[x-2,y,x-1,y+s*3,x+1,y+s*2]);
    }
  }
  g.restore();
}
// 밀려가는 동안은 칼날도 같이 밀고 나간다. 충격이 남긴 불티만 처음 부딪힌 자리에 둔다.
X.kind('ironOrbit',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,b=a.taps[n-1],w=v.vu[a.tid],u=v.vu[a.id],small=M.compact(v),still=v.calmN;
  var x=u?u.x*16+8:a.x,y=u?u.y*16+7:a.y;
  var dt=b?v.gclk-b.at:v.gclk-a.at,t=a.end==null?-1:dt;
  var dx=(w?w.x*16+8:a.tx)-x,dy=(w?w.y*16+7:a.ty)-y;
  var r=Math.atan2(dy,dx),s=dx<0?-1:1,d=Math.hypot(dx,dy);
  if(a.push&&t<.4&&visible(w)&&!small)skid(g,a.push,w,t,b.heavy);
  if((a.tid==null||visible(w))&&t<.42){
    var span=n?a.plan[n]-a.plan[n-1]:a.plan[0],hold=n?.024:0;
    var phase=t<0?sat((dt-hold)/Math.max(.025,span-hold)):0;
    place(g,x,y,r,1);g.scale(1,s);g.globalAlpha*=1-ramp((t-.13)/.28);
    swing(g,a,d,n,phase,t,true,small,still,v.skillPreview&&v.H/v.k<112);
    swing(g,a,d,n,phase,t,false,small,still);
    g.restore();
  }
  if(b&&b.hit&&!still&&!(w&&w.u.veil)&&dt<(b.heavy?.34:.14)){
    var k=1-ramp(dt/(b.heavy?.34:.14));
    place(g,b.x,b.y,b.axe?.72:-.72,(b.heavy?1.35:small?.54:.82)*k);
    stroke(g,-22,0,22,0,0,7,a.big?fire:blue,white);
    B.spark(g,0,0,9,white,1);
    g.restore();
  }
  if(t>=0&&burning(w,a)){
    g.save();g.globalAlpha*=1-ramp((t-.43)/.28);
    embers(g,w,t,still);g.restore();
  }
}});
M.solo.gyomei={floor:1,delay:.05,span:.56,
  scene:function(g,p){
    var a=p.orbit;if(!a||a.cut||p.landed)return;
    var col=a.big&&a.hits?red:blue;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x-17,p.y+s*3,p.x+18,p.y-s*3,s*(18+p.pulse*8),3,col,a.big?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.orbit;if(!a||a.cut||a.end==null)return;
    var b=a.taps[a.taps.length-1],w=v.vu[b.id];if(!b.heavy||w&&w.u.veil)return;
    // 마지막 한 타에서만 불똥이 두 갈래로 솟았다 다시 떨어진다.
    for(var i=-3;i<=3;i++){
      var h=25+(i*7+24)%19,x=i*12*t,y=38*t-4*t*(1-t)*h;
      stroke(g,b.x+x*.6,b.y+y*.75,b.x+x,b.y+y,4,3,red,sun);
      B.spark(g,b.x+x,b.y+y,3*(1-t),gold,1);
    }
  }
};
})(DS);
