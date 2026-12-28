// 발키리. 한 번에 뻗는 흰 날개와 양쪽에서 번갈아 날아드는 여덟 자루 창.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#161632',indigo='#35266d',blue='#215bd5',sky='#64dcff',ice='#bdffff',snow='#fffef4';
var brass='#994129',gold='#ffb52b',sun='#fff393',ruby='#d91b59',pink='#ff90a8',mint='#81ffd4';
// 기본은 기술 사건 뒤에 바로 맞고, 각성은 사이 타격 일곱 번 뒤에 표식과 구출이 온다.
function read(c,ev,i){
  var a=c.ranks,ids=ev[i].ids,tap={at:c.V.gclk,hits:[]},last=ev[i].t!=='ultPulse';
  a.taps.push(tap);
  if(last)a.end=tap.at;
  while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(!last)continue;
      if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gifts.push({id:e.id,n:e.v});
      if(e.id===a.id&&e.t==='leap'&&e.dash)a.land=[e.x*16+8,e.y*16+13];
      if(e.id===a.id&&e.t==='ride'&&e.kind==='save')a.saved=e.aid;
      continue;
    }
    if(ids&&ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')
      tap.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+10});
    if(last&&e.t==='status'&&e.s==='mark'&&w.u.st.mark)
      a.marks.push({id:e.id,sign:w.u.st.mark});
  }
  if(!tap.hits.length)return;
  if(last)c.boom('charge').shake(a.big?.23:.15).stop(a.big?.047:.031);
  else if(a.taps.length%3===1)c.sfx('swoosh');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('valkyrie',big),{guest:'valkyrie',tier:big?5:4,own:1,
    motion:big?'두 줄로 선 창 여덟 자루가 번갈아 날아간다':'흰 날개를 펴고 창으로 돌파하기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.31:.19).castPose(big?gold:sky).sfx('wind');
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o;
      var dx=z[0]-o[0],dy=z[1]-o[1],plan=[],wind=c.e.dur||0;
      if(big)for(var j=0;j<c.S.tempo.count;j++)
        plan.push(D.ultPart({tempo:c.S.tempo,at:c.S.beats,bi:0,sub:j}).at);
      if(!c.qid)c.readInstant=read;
      var a=M.bindCast(c,'ranks',c.qid?read:null,{big:big,x:o[0]*16+8,y:o[1]*16+8,
        r:Math.atan2(dy,dx),len:16*Math.hypot(dx,dy),plan:plan,taps:[],marks:[],gifts:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('wingLances',{a:a,dur:wind+1});
        c.fx('wingSeals',{a:a,dur:wind+1.07});
      }
    },cancel:M.cancelCast
  });
});
// 깃촉은 휘고 깃대는 곧다. 바깥쪽부터 한 장씩 포개어 접히는 관절을 감춘다.
function feather(g,x,y,r,z,col,small){
  place(g,x,y,r,z);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-6,-6,-19,-3);
  g.lineTo(-16,-2);g.quadraticCurveTo(-22,-2,-29,-6);
  g.bezierCurveTo(-24,0,-19,3,-14,3);g.lineTo(-11,1);g.lineTo(-12,3);
  g.quadraticCurveTo(-3,4,0,0);g.closePath();
  g.lineWidth=1.5;g.strokeStyle=ink;g.stroke();g.fillStyle=col;g.fill();
  stroke(g,-1,0,-27,-5,-4,3.1,snow,snow);
  if(!small)stroke(g,1,0,-22,-2,-1,1.3,blue,ice);
  g.restore();
}
function wings(g,k,big,small){
  for(var s=-1;s<=1;s+=2){
    place(g,-25,0,0,1);g.scale(1,s);
    var n=small?3:5;
    for(var i=n-1;i>=0;i--){
      var f=i/(n-1),z=(1.31-.38*f)*(big?1.18:1),r=.11+.26*k+f*(.14+.8*k);
      feather(g,-9+8*f,-2-f*7*k,r,z,i%2?ice:sky,small);
    }
    poly(g,ink,[0,-1,1,-12,-6,-10,-12,-15,-11,-9,-23,-10,-14,-2,-9,2]);
    poly(g,big?gold:sky,[0,-3,0,-10,-5,-8,-11,-13,-9,-7,-20,-9,-13,-3,-7,0]);
    poly(g,snow,[0,-9,-5,-6,-9,-10,-8,-5,-17,-8,-6,-2]);
    g.restore();
  }
}
// 창끝을 기준으로 한 자루씩 놓는다. 여덟 번째 창은 양쪽 날개가 동시에 열린다.
function lance(g,big,k,small){
  var base=big?brass:indigo,col=big?gold:sky,hi=big?sun:ice;
  if(k>0)wings(g,k,big,small);
  poly(g,ink,[-70,0,-63,-4,-57,-2,-19,-2,-19,2,-57,2,-63,4]);
  poly(g,base,[-68,0,-63,-2,-18,-1.6,-18,1,-63,2]);
  poly(g,col,[-67,0,-63,-2,-18,-1.6,-18,0]);
  if(!small)for(var j=0;j<4;j++){
    g.fillStyle=gold;g.fillRect(-59+5*j,-2,2,4);
  }
  poly(g,ink,[1,0,-22,-8,-30,-4,-26,0,-30,4,-22,8]);
  poly(g,col,[-2,0,-22,-6.6,-28,-4,-25,0,-28,4,-22,6.6]);
  poly(g,snow,[-2,0,-22,-6.6,-18,-3,-23,0]);
  poly(g,base,[-5,0,-22,5,-18,2,-23,0]);
  poly(g,hi,[-4,0,-20,-2,-23,0,-20,2]);
  poly(g,ink,[-17,0,-26,-6,-36,0,-26,6]);
  poly(g,gold,[-19,0,-26,-5,-34,0,-26,5]);
  poly(g,big?ruby:blue,[-21,0,-26,-3.5,-31,0,-26,3.5]);
  oval(g,-26,-1,1.6,1,snow);
}
// 다음 창은 자기 박자가 다가오면 줄에서 벗어나고 앞 창의 빛은 같은 길에서 사라진다.
function ranks(g,a,time,v,small){
  var n=a.taps.length,last=a.plan.length-1;
  for(var i=small?Math.max(0,n-1):0;i<last;i++){
    var age=i<n?v.gclk-a.taps[i].at:-1;
    if(age>.19||small&&i>n+1)continue;
    var s=i%2?1:-1,row=i>>1,u=sat(1-(a.plan[i]-time)/.12);
    var k=v.calmN?.08:age>=0?1:ramp(u),h=s*(43-row*8);
    var x=(13+row*11)*(1-k)+a.len*k,y=h*(1-k),dy=s*8*sin(pi*k);
    if(v.calmN&&age>=0)continue;
    place(g,x,y+dy,-s*.17*k,.51);
    if(age>=0)g.globalAlpha*=1-out(age/.2);
    else g.globalAlpha*=.78+.22*k;
    if(k>.2)stroke(g,-2*x,-y,0,0,h,6,brass,sun);
    lance(g,true,0,true);
    g.restore();
  }
}
X.kind('wingLances',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len)return;
  var calm=v.calmN,small=M.compact(v),t=v.gclk-a.at;
  var ended=a.end!=null,d=calm?.09:ended?v.gclk-a.end:0;
  var last=a.plan.length-1,pre=ended?1:calm?.41:ramp(1-(a.plan[last]-t)/.18);
  place(g,a.x,a.y,a.r,1);g.globalAlpha*=sat((1-f)*4);
  var col=a.big?gold:sky,hi=a.big?sun:ice;
  // 나란히 보는 작은 칸에서도 창끝은 목표에 두고 날개와 옆줄의 폭만 좁힌다.
  if(v.skillPreview)g.scale(1,.79);
  if(a.big)ranks(g,a,t,v,small);
  if(d<.68){
    var open=calm?.8:ended?.34+.66*sin(pi*sat(d/.5)):.8-.64*pre;
    var tip=ended?a.len+7*sin(pi*sat(d/.58)):Math.min(a.len,26)+(a.len-Math.min(a.len,26))*pre;
    // 한 번에 맞는 기본 창은 끝 칸에서 튀어 오른다. 표식이 남는 발치와 창대를 벌린다.
    var lift=a.big?0:out(d/.38),side=Math.cos(a.r)<-.01?-1:1;
    g.save();g.globalAlpha*=1-ramp((d-.31)/.37);
    for(var s=-1;s<=1;s+=2){
      var y=s*(6+out(d*3)*11);
      stroke(g,0,0,a.len,0,y*2,small?2:5,a.big?brass:blue,hi);
      stroke(g,0,y,a.len,0,y*.63,2,col,snow);
    }
    place(g,tip,-side*lift*19,side*lift*.39,Math.min(small?.66:a.big?1.09:.94,.49+a.len/150));
    lance(g,a.big,open,small);g.restore();g.restore();
  }
  if(ended&&!small){
    for(var i=0;i<10;i++){
      var q=sat((d-.12-i*.018)/.65),dir=i%2?1:-1;
      if(!q||q===1)continue;
      var px=a.len*(.31+i%5*.14)+13*sin(i+q*4),py=dir*(12+29*out(q))+q*q*12;
      feather(g,px,py,dir*(i+2*q),(.37+.13*sin(i))*sin(pi*q),i%3?ice:col,true);
    }
  }
  g.restore();
  if(!a.land)return;
  place(g,a.land[0],a.land[1],0,1);
  for(var j=-1;j<=1;j+=2)stroke(g,-11,0,11,0,j*(6+4*out(d*3)),3,col,snow);
  g.restore();
}});
function unit(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
function marked(v,m){
  var w=unit(v,m.id);return w&&w.u.st.mark===m.sign&&m.sign.t>0?w:null;
}
X.kind('wingSeals',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,small=M.compact(v),calm=v.calmN,i,w,s;
  if(!n)return;
  var b=a.taps[n-1],k=1-ramp((v.gclk-b.at)/.16);
  if(k&&!calm)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];s=n%2?1:-1;
    stroke(g,h.x-8,h.y+s*4,h.x+8,h.y-s*4,0,6*k,a.big?gold:blue,snow);
  }
  if(a.end==null)return;
  var d=calm?.22:v.gclk-a.end,u=out(d/.45);
  g.save();g.globalAlpha*=sat((1-f)*5);
  for(i=0;i<a.marks.length;i++){
    w=marked(v,a.marks[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+14,0,.68+.32*u);
    poly(g,ink,[-8,-5,0,-1,8,-5,5,1,0,4,-5,1]);
    poly(g,ruby,[-7,-4,0,0,7,-4,4,1,0,3,-4,1]);
    poly(g,pink,[-6,-3,0,1,6,-3,0,2]);g.restore();
  }
  // 이미 가득 찼으면 깃털을 올리지 않는다. 구출 때는 돌아온 동료의 발을 따라간다.
  for(i=0;i<a.gifts.length;i++){
    var gift=a.gifts[i];w=unit(v,gift.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,.62+gift.n*.01);
    for(s=-1;s<=1;s+=2){
      place(g,s*4,0,0,1);g.scale(-s,1);
      feather(g,0,0,.22+.66*u,small?.25:.36,mint,true);
      if(!small)stroke(g,0,1,-10,-8-6*u,-4,2,mint,snow);
      g.restore();
    }
    g.restore();
  }
  w=unit(v,a.saved);
  if(w&&!small)stroke(g,a.x,a.y+5,w.x*16+8,w.y*16+14,13,4,mint,snow);
  g.restore();
}});
M.solo.valkyrie={floor:1,delay:.04,span:.87,
  scene:function(g,p){
    var a=p.ranks;if(!a||a.cut)return;
    // 기본 창은 첫 화면을 그리기 전에 이미 맞는다. 창끝을 따라 흰 자국을 거둔다.
    if(a.end!=null&&a.big)return;
    var t=a.big?0:ramp(p.h);
    place(g,a.x,a.y,a.r,1);
    stroke(g,a.len*t,0,a.len,0,0,4*(1-t),blue,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.ranks;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=marked(v,a.marks[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      for(var s=-1;s<=1;s+=2){
        var k=out((t-i*.045)/.52);
        feather(g,s*(2+13*(1-k)),0,s<0?.89:pi-.89,.3*k,gold,true);
      }
      g.restore();
    }
  }
};
})(DS);
