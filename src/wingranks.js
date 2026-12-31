// 발키리. 하얀 말이 날개를 접고 내려온다. 양쪽에서 번갈아 날아드는 여덟 자루 창.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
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
    motion:big?'여덟 번째 창과 함께 날개 말이 내려온다':'창이 뚫은 길로 흰 날개 말이 내려온다',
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
// 어깨에 붙은 두 날개는 접을 때 뒤로 눕고, 발굽이 닿으면 앞뒤로 크게 벌어진다.
function plume(g,col){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-6,-6,-19,-3);
  g.lineTo(-16,-2);g.quadraticCurveTo(-22,-2,-29,-6);
  g.bezierCurveTo(-24,0,-19,3,-14,3);g.lineTo(-11,1);g.lineTo(-12,3);
  g.quadraticCurveTo(-3,4,0,0);g.closePath();
  g.lineWidth=1.6;g.strokeStyle=ink;g.stroke();g.fillStyle=col;g.fill();
  stroke(g,-1,0,-27,-5,-4,3.1,snow,snow);
}
function feather(g,x,y,r,z,col){
  place(g,x,y,r,z);
  stamp(g,col,-31,-8,33,14,plume,col);g.restore();
}
function wing(g,big){
  for(var i=0;i<6;i++){
    place(g,-3-i*1.9,-3-i*1.65,1.12-.19*i,1.22-.021*i);
    plume(g,i%2?ice:sky);g.restore();
  }
  for(i=0;i<5;i++){
    place(g,1-i*1.2,1-i*1.5,1.16-.22*i,.74);
    plume(g,snow);g.restore();
  }
  poly(g,ink,[-2,3,-16,-8,-8,-7,-10,-15,-3,-11,0,-17,4,-3]);
  poly(g,big?gold:sky,[-2,1,-13,-7,-7,-5,-8,-12,-2,-9,0,-14,3,-3]);
  oval(g,0,-3,3.2,3.2,ink);oval(g,0,-3,2.2,2.2,big?ruby:blue);
  oval(g,-.7,-4,1,.8,snow);
}
function body(g,big){
  // 꼬리와 갈기는 어둡게 받치고, 볼에서 콧잔등까지 가는 고삐를 건다.
  var band=big?gold:sky;
  poly(g,ink,[-11,-4,-22,-8,-35,-3,-28,-3,-40,6,-25,3,-30,9,-21,6,-17,0,-11,2]);
  poly(g,band,[-12,-3,-22,-6,-29,-4,-24,-4,-34,3,-22,.5,-26,6,-16,-1]);
  poly(g,ink,[-4,-5,-12,-10,-5,-10,-10,-14,0,-14,7,-19,13,-18,7,-7]);
  poly(g,band,[0,-6,-7,-9,0,-10,-6,-13,2,-13,7,-17,13,-16,8,-9]);
  g.beginPath();g.moveTo(9,-14);
  g.bezierCurveTo(3,0,-10,-11,-16,-5);
  g.bezierCurveTo(-26,9,-3,9,7,8);
  g.quadraticCurveTo(15,8,15,-10);
  g.lineTo(23,-6);g.lineTo(26,-7);g.lineTo(27,-11);g.lineTo(20,-19);
  g.lineTo(19,-24);g.lineTo(16,-21);g.lineTo(11,-24);g.lineTo(12,-19);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3.5;g.stroke();g.fillStyle=snow;g.fill();
  poly(g,'#93b8ea',[-18,1,-12,4,3,5,11,1,14,-8,13,2,9,7,-10,7,-16,5]);
  poly(g,indigo,[10,-15,17,-13,25,-7,23,-6,14,-12,9,-12]);
  poly(g,band,[21,-8,24,-13,26,-12,23,-7]);
  poly(g,ink,[14,-17,20,-16,17,-14]);oval(g,25,-10,.85,.7,ink);
  poly(g,band,[6,1,15,-5,13,-1,8,4]);
}
function leg(g,far){
  poly(g,ink,[-4,-2,3,-2,3,6,1,8,2,13,4,17,-2,17,-3,8,-2,5]);
  poly(g,far?'#82a9d7':snow,[-2,-2,2,-2,1,6,-.5,8,1,13,-1,13,-2,8,-.5,5]);
  poly(g,gold,[-2,12,1,12,2,14,-2,14]);
}
function dive(g,a,v){
  var big=a.big,calm=v.calmN,end=a.end!=null,t=v.gclk-a.at;
  var age=end?v.gclk-a.end:0;
  if(age>.95)return;
  // 기본기는 즉시 맞은 창을 뒤따른다. 각성 때는 일곱 창 위로 솟아 마지막 창에 착지한다.
  var last=big?a.plan[a.plan.length-1]:0;
  var fall=calm?1:big?(end?1:sat(1-(last-t)/.32)):sat(age/.31);
  var after=calm?.27:Math.max(0,age-(big?0:.31));
  var soar=calm?0:big?out(t/.3):1;
  var lift=(big?41:31)*soar*(1-fall*fall),rise=out(after/.27);
  var start=big&&!v.skillPreview?.11+.24*soar:.11;
  var length=a.len*(start+(.76-start)*ramp(fall)+.12*rise),dx=Math.cos(a.r),side=dx<-.01?-1:1;
  // 도감은 발밑부터 위쪽 테두리까지 네 칸 남짓이다. 높이 뜰수록 날개를 조금 더 눕힌다.
  var y=a.y+sin(a.r)*length-12-(v.skillPreview?lift*.66:lift)-(big||v.skillPreview?5:-3)*rise;
  var open=calm?1:(1-ramp(fall*1.4))*(.48+.45*soar)+.28*fall*fall+.72*out(after/.17);
  var lean=.28*sin(pi*fall)-(big?.16:.03)*rise-.12*soar*(1-fall);
  var z=(big?1.27:1.1)*(1-.18*soar*(1-fall));
  if(v.skillPreview){z*=.87;open*=1-.53*soar*(1-fall);}
  place(g,a.x+dx*length,y,0,z);g.scale(side,1);g.rotate(lean);
  g.globalAlpha*=1-ramp((age-.61)/.34);
  for(var j=1;j>=0;j--){
    place(g,4,-4,j?-.5+.64*open:-.45+.41*open,1);
    g.scale(j?-.78:1+.13*rise,.29+.71*open);
    if(j)g.globalAlpha*=.8;
    stamp(g,'w'+big,-49,-44,55,50,wing,big);g.restore();
    for(var s=-1;s<=1;s+=2){
      var cycle=calm?0:sin(t*18)*(1-rise);
      var angle=-s*(.21+.71*(1-fall)+.33*rise)+(j?1:-1)*(.27+.19*cycle);
      place(g,s*11+(j?-2:0),3,angle,j?.86:1);
      stamp(g,'leg'+j,-5,-3,10,21,leg,j);g.restore();
    }
    if(j)stamp(g,'b'+big,-42,-27,72,38,body,big);
  }
  g.restore();
}
// 창끝을 기준으로 한 자루씩 놓는다.
function shaft(g,big){
  var base=big?brass:indigo,col=big?gold:sky,hi=big?sun:ice;
  poly(g,ink,[-70,0,-63,-4,-57,-2,-19,-2,-19,2,-57,2,-63,4]);
  poly(g,base,[-68,0,-63,-2,-18,-1.6,-18,1,-63,2]);
  poly(g,col,[-67,0,-63,-2,-18,-1.6,-18,0]);
  for(var j=0;j<4;j++){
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
    if(k>.2&&age<.08)stroke(g,-2*x,-y,0,0,h,6,brass,sun);
    stamp(g,'gold',-71,-9,73,18,shaft,true);
    g.restore();
  }
}
X.kind('wingLances',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.len||v.sim.result)return;
  var calm=v.calmN,small=M.compact(v),t=v.gclk-a.at;
  var ended=a.end!=null,d=calm?.09:ended?v.gclk-a.end:0;
  var last=a.plan.length-1,pre=ended||last<0?1:calm?.41:ramp(1-(a.plan[last]-t)/.18);
  place(g,a.x,a.y,a.r,1);g.globalAlpha*=sat((1-f)*4);
  var col=a.big?gold:sky,hi=a.big?sun:ice;
  // 나란히 보는 작은 칸에서도 창끝은 목표에 두고 날개와 옆줄의 폭만 좁힌다.
  if(v.skillPreview)g.scale(1,.79);
  if(a.big)ranks(g,a,t,v,small);
  if(d<.68){
    var tip=ended?a.len+7*sin(pi*sat(d/.58)):Math.min(a.len,26)+(a.len-Math.min(a.len,26))*pre;
    // 말의 발굽 아래로 창을 낮춘다.
    var lift=calm?0:out(d/.32),side=Math.cos(a.r)<-.01?-1:1;
    g.save();g.globalAlpha*=1-ramp((d-.31)/.37);
    for(var s=-1;s<=1;s+=2){
      var y=s*(6+out(d*3)*11);
      stroke(g,0,0,a.len,0,y*2,small?2:5,a.big?brass:blue,hi);
      stroke(g,0,y,a.len,0,y*.63,2,col,snow);
    }
    place(g,tip,side*lift*11,-side*lift*.16,Math.min(small?.66:a.big?1.09:.94,.49+a.len/150));
    stamp(g,a.big?'gold':'silver',-71,-9,73,18,shaft,a.big);g.restore();g.restore();
  }
  if(ended&&!small){
    for(var i=0;i<10;i++){
      var q=sat((d-.12-i*.018)/.65),dir=i%2?1:-1;
      if(!q||q===1)continue;
      var px=a.len*(.31+i%5*.14)+13*sin(i+q*4),py=dir*(12+29*out(q))+q*q*12;
      feather(g,px,py,dir*(i+2*q),(.37+.13*sin(i))*sin(pi*q),i%3?ice:col);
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
function seal(g){
  poly(g,ink,[-8,-5,0,-1,8,-5,5,1,0,4,-5,1]);
  poly(g,ruby,[-7,-4,0,0,7,-4,4,1,0,3,-4,1]);
  poly(g,pink,[-6,-3,0,1,6,-3,0,2]);
}
function marked(v,m){
  var w=unit(v,m.id);return w&&w.u.st.mark===m.sign&&m.sign.t>0?w:null;
}
X.kind('wingSeals',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  if(a.len)dive(g,a,v);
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
    stamp(g,'mark',-9,-6,18,11,seal);g.restore();
  }
  // 이미 가득 찼으면 깃털을 올리지 않는다. 구출 때는 돌아온 동료의 발을 따라간다.
  for(i=0;i<a.gifts.length;i++){
    var gift=a.gifts[i];w=unit(v,gift.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,.62+gift.n*.01);
    for(s=-1;s<=1;s+=2){
      place(g,s*4,0,0,1);g.scale(-s,1);
      feather(g,0,0,.22+.66*u,small?.25:.36,mint);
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
    var a=p.ranks;if(!a||a.cut||a.end==null||v.sim.result)return;
    for(var i=0;i<a.marks.length;i++){
      var w=marked(v,a.marks[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+14,0,1);
      for(var s=-1;s<=1;s+=2){
        var k=out((t-i*.045)/.52);
        feather(g,s*(2+13*(1-k)),0,s<0?.89:pi-.89,.3*k,gold);
      }
      g.restore();
    }
  }
};
})(DS);
